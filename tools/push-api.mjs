#!/usr/bin/env node
/**
 * push-api.mjs — 通过 GitHub Git Data API 推送本地 HEAD 快照到远端分支
 *
 * 适用：git push 走 https://github.com 被重置（网络受限），但 api.github.com 可达。
 * 做法：读取远端分支 head -> 递归 tree 与本地 HEAD 全量对比 -> 上传差异 blob
 *       -> create tree(base_tree) -> create commit(parent=远端 head) -> fast-forward 更新 ref。
 * 不 force，不改写远端历史；删除项以 sha:null 表达。
 *
 * 用法：node tools/push-api.mjs [--dry-run] [--message "commit message"]
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OWNER = 'Jimmy88666888';
const REPO = 'Script-updated';
const BRANCH = process.env.PUSH_BRANCH || 'main';
// 令牌解析顺序：环境变量 GH_TOKEN → 环境变量 GH_TOKEN_FILE 指向的文件 → 本地令牌文件。
// 本地文件首个「非空且不以 # 开头」的行即为令牌；这些文件都在 .gitignore 里，不会被提交。
const TOKEN_FILES = [
  path.join(ROOT, '.gh-token'),
  path.join(os.homedir(), '.gh-token'),
  process.env.APPDATA ? path.join(process.env.APPDATA, 'dumate', 'gh-token') : '',
].filter(Boolean);

function readTokenFile(file) {
  try {
    if (!file || !fs.existsSync(file)) return '';
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const v = line.trim();
      if (!v || v.startsWith('#')) continue;
      return v;
    }
  } catch (e) {}
  return '';
}

function resolveToken() {
  const env = (process.env.GH_TOKEN || '').trim();
  if (env) return { token: env, from: 'env GH_TOKEN' };
  const fileEnv = (process.env.GH_TOKEN_FILE || '').trim();
  if (fileEnv) {
    const t = readTokenFile(fileEnv);
    if (t) return { token: t, from: fileEnv };
  }
  for (const f of TOKEN_FILES) {
    const t = readTokenFile(f);
    if (t) return { token: t, from: f };
  }
  return { token: '', from: '' };
}

const RESOLVED_TOKEN = resolveToken();
const TOKEN = RESOLVED_TOKEN.token;
const API = 'https://api.github.com';
const DRY = process.argv.includes('--dry-run');
const MSG_IDX = process.argv.indexOf('--message');
const MESSAGE =
  MSG_IDX > 0 && process.argv[MSG_IDX + 1]
    ? process.argv[MSG_IDX + 1]
    : `auto: sync local snapshot ${new Date().toISOString().replace('T', ' ').slice(0, 19)}`;

if (!TOKEN) {
  console.error('缺少 GitHub 令牌。请任选其一：');
  console.error('  1) 设置环境变量 GH_TOKEN');
  console.error('  2) 在下列任一文件里写入 PAT（首个非 # 开头的行，文件不会被提交）：');
  for (const f of TOKEN_FILES) console.error('     ' + f);
  process.exit(1);
}
if (process.env.PUSH_DEBUG) console.error('令牌来源：' + RESOLVED_TOKEN.from);

const headers = {
  Authorization: `Bearer ${TOKEN}`,
  Accept: 'application/vnd.github+json',
  'User-Agent': 'dumate-push-api',
  'X-GitHub-Api-Version': '2022-11-28',
};

async function api(pathname, opts = {}) {
  const res = await fetch(API + pathname, { headers, ...opts });
  const text = await res.text();
  let body;
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { raw: text };
  }
  if (!res.ok) {
    throw new Error(`${opts.method || 'GET'} ${pathname} -> ${res.status} ${text.slice(0, 400)}`);
  }
  return body;
}

function git(args, opts = {}) {
  return execFileSync('git', ['-C', ROOT, ...args], { maxBuffer: 512 * 1024 * 1024, ...opts });
}

function localTree() {
  const raw = git(['ls-tree', '-r', '-z', '--full-tree', 'HEAD']).toString('utf8');
  const map = new Map();
  for (const entry of raw.split('\0')) {
    if (!entry) continue;
    const tab = entry.indexOf('\t');
    const meta = entry.slice(0, tab).split(' ');
    const file = entry.slice(tab + 1);
    map.set(file, { mode: meta[0], type: meta[1], sha: meta[2] });
  }
  return map;
}

async function remoteTree(treeSha) {
  const map = new Map();
  let truncated = false;
  const data = await api(`/repos/${OWNER}/${REPO}/git/trees/${treeSha}?recursive=1`);
  truncated = Boolean(data.truncated);
  for (const item of data.tree || []) {
    if (item.type !== 'blob') continue;
    map.set(item.path, { mode: item.mode, type: 'blob', sha: item.sha });
  }
  if (truncated) throw new Error('远端 tree 递归结果被截断，无法安全对比');
  return map;
}

async function main() {
  const ref = await api(`/repos/${OWNER}/${REPO}/git/ref/heads/${BRANCH}`);
  const remoteHead = ref.object.sha;
  const remoteCommit = await api(`/repos/${OWNER}/${REPO}/git/commits/${remoteHead}`);
  const remoteTreeSha = remoteCommit.tree.sha;
  console.log(`远端 ${BRANCH}: ${remoteHead} tree ${remoteTreeSha}`);

  const local = localTree();
  const remote = await remoteTree(remoteTreeSha);

  const changed = [];
  const deleted = [];
  for (const [file, info] of local) {
    const r = remote.get(file);
    if (!r || r.sha !== info.sha) changed.push({ file, ...info });
  }
  for (const file of remote.keys()) {
    if (!local.has(file)) deleted.push(file);
  }
  console.log(`新增/修改 ${changed.length}，删除 ${deleted.length}`);
  for (const c of changed.slice(0, 60)) console.log(`  M ${c.file} (${c.mode})`);
  for (const d of deleted.slice(0, 60)) console.log(`  D ${d}`);
  if (deleted.length > 60) console.log(`  ... 另有 ${deleted.length - 60} 项删除`);

  if (!changed.length && !deleted.length) {
    console.log('本地 HEAD 与远端内容一致，无需推送');
    return;
  }
  if (DRY) {
    console.log('dry-run：不做写入');
    return;
  }

  const entries = [];
  let uploaded = 0;
  for (const c of changed) {
    const buf = git(['cat-file', 'blob', `${c.sha}`], { encoding: 'buffer' });
    const blob = await api(`/repos/${OWNER}/${REPO}/git/blobs`, {
      method: 'POST',
      body: JSON.stringify({ content: buf.toString('base64'), encoding: 'base64' }),
    });
    entries.push({ path: c.file, mode: c.mode === '100755' ? '100755' : '100644', type: 'blob', sha: blob.sha });
    uploaded += 1;
    if (uploaded % 10 === 0) process.stdout.write(`  已上传 ${uploaded} 个 blob\n`);
  }
  for (const d of deleted) entries.push({ path: d, mode: '100644', type: 'blob', sha: null });

  const tree = await api(`/repos/${OWNER}/${REPO}/git/trees`, {
    method: 'POST',
    body: JSON.stringify({ base_tree: remoteTreeSha, tree: entries }),
  });
  const commit = await api(`/repos/${OWNER}/${REPO}/git/commits`, {
    method: 'POST',
    body: JSON.stringify({ message: MESSAGE, tree: tree.sha, parents: [remoteHead] }),
  });
  console.log(`新 commit: ${commit.sha}`);

  const updated = await api(`/repos/${OWNER}/${REPO}/git/refs/heads/${BRANCH}`, {
    method: 'PATCH',
    body: JSON.stringify({ sha: commit.sha, force: false }),
  });
  console.log(`已更新 ${BRANCH} -> ${updated.object.sha}`);
  const sameTree = tree.sha === git(['rev-parse', 'HEAD^{tree}']).toString('utf8').trim();
  console.log(`本地 HEAD tree ${sameTree ? '与远端新 tree 一致（内容完全同步）' : '与远端新 tree 不一致，需复核'}`);
}

main().catch((err) => {
  console.error('失败:', err.message);
  process.exit(1);
});