#!/usr/bin/env node
/**
 * gen-changelog.mjs —— 脚本改动记录生成器
 *
 * 作用：为 Local/ 下每个油猴脚本生成「上一旧版 → 当前版」的逐行对照记录，
 *       产物落在 changes/<日期>/<新版本>-<脚本>.md，并维护 changes/README.md 索引。
 *
 * 用法：
 *   node tools/gen-changelog.mjs            自动模式：只处理工作区相对 HEAD 有改动的主脚本（auto-push 调用）
 *   node tools/gen-changelog.mjs --init     基线模式：为所有主脚本补齐「当前版 vs 上一版」记录
 *   node tools/gen-changelog.mjs --all      强制重算所有主脚本（无论有无改动）
 *
 * 「上一旧版」的取法（按优先级）：
 *   1) git HEAD 里的同名文件（工作区已改动时，HEAD 就是真正的上一版）
 *   2) 同目录 archive/ 下版本号最大且小于当前版的归档文件
 *   3) 都没有 → 记为「首版 / 新脚本」
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const LOCAL = path.join(ROOT, 'Local');
const CHANGES = path.join(ROOT, 'changes');
const MAX_HUNK_ROWS = 60;
const MAX_DIFF_LINES = 400;

const MODE = process.argv.includes('--init') ? 'init'
  : process.argv.includes('--all') ? 'all'
    : 'auto';

/* ----------------------------- 基础工具 ----------------------------- */
function git(args, opts = {}) {
  try {
    const out = execFileSync('git', args, {
      cwd: ROOT,
      encoding: 'utf8',
      maxBuffer: 256 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
      ...opts,
    });
    return { code: 0, out };
  } catch (e) {
    return { code: e.status ?? 1, out: (e.stdout || '') + '' , err: (e.stderr || '') + '' };
  }
}

const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const readText = (p) => fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '');
const num = (n) => n.toLocaleString('en-US');
const pad = (n) => String(n).padStart(2, '0');
const stamp = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
const dayStamp = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function headOf(relPath) {
  const r = git(['show', `HEAD:${relPath}`]);
  return r.code === 0 ? r.out : null;
}

/**
 * 从 git 历史里找「版本号小于当前版」的最近一次提交的正文，
 * 用于 HEAD 已经等于工作区（即当前版本已提交）时，仍然能和真正的上一版对照。
 */
function gitPreviousText(relPath, curVer) {
  const log = git(['log', '--format=%H', '-n', '25', '--', relPath]);
  if (log.code !== 0) return null;
  const shas = log.out.split('\n').map((s) => s.trim()).filter(Boolean);
  for (let i = 0; i < shas.length; i++) {
    const sha = shas[i];
    const r = git(['show', `${sha}:${relPath}`]);
    if (r.code !== 0) continue;
    const ver = parseVersion(r.out);
    if (!ver) continue;
    if (curVer && cmpVersion(ver, curVer) >= 0) continue;
    return { text: r.out, ver, label: `git ${sha.slice(0, 8)}（${ver}）` };
  }
  return null;
}

function parseVersion(text) {
  const m = text && text.match(/^\/\/\s*@version\s+(\S+)/m);
  return m ? m[1] : '';
}

function metaField(text, key) {
  const m = text && text.match(new RegExp('^//\\s*@' + key + '\\s+(.+)$', 'm'));
  return m ? m[1].trim() : '';
}

function versionParts(v) {
  return String(v || '').split(/[.\-+_]/).map((x) => {
    const n = parseInt(x, 10);
    return Number.isFinite(n) ? n : 0;
  });
}

function cmpVersion(a, b) {
  const A = versionParts(a), B = versionParts(b);
  const n = Math.max(A.length, B.length);
  for (let i = 0; i < n; i++) {
    const x = A[i] || 0, y = B[i] || 0;
    if (x !== y) return x - y;
  }
  return 0;
}

/* --------------------------- 扫脚本与归档 --------------------------- */
function listMainScripts() {
  const out = [];
  if (!fs.existsSync(LOCAL)) return out;
  for (const dir of fs.readdirSync(LOCAL, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const abs = path.join(LOCAL, dir.name);
    for (const f of fs.readdirSync(abs, { withFileTypes: true })) {
      if (!f.isFile() || !f.name.endsWith('.user.js')) continue;
      out.push({ dir: dir.name, abs: path.join(abs, f.name), rel: rel(path.join(abs, f.name)) });
    }
  }
  return out.sort((a, b) => a.rel.localeCompare(b.rel));
}

function archivePrevious(dirName, currentVersion, currentRel) {
  const arc = path.join(LOCAL, dirName, 'archive');
  if (!fs.existsSync(arc)) return null;
  const cands = [];
  for (const f of fs.readdirSync(arc, { withFileTypes: true })) {
    if (!f.isFile() || !f.name.endsWith('.user.js')) continue;
    const abs = path.join(arc, f.name);
    const text = (() => { try { return readText(abs); } catch { return ''; } })();
    const ver = parseVersion(text) || (f.name.match(/(\d+(?:\.\d+)+)/) || [])[1] || '';
    if (!ver) continue;
    if (ver === currentVersion) continue;
    if (cmpVersion(ver, currentVersion) >= 0) continue;
    cands.push({ abs, rel: rel(abs), ver });
  }
  if (!cands.length) return null;
  cands.sort((a, b) => cmpVersion(a.ver, b.ver));
  return cands[cands.length - 1];
}

/* ------------------------------ diff ------------------------------ */
 function diffHunks(oldAbs, newAbs) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gtchg-'));
  const o = path.join(tmp, 'old.js');
  const n = path.join(tmp, 'new.js');
  fs.writeFileSync(o, fs.readFileSync(oldAbs));
  fs.writeFileSync(n, fs.readFileSync(newAbs));
  // --no-index 有差异时退出码为 1
  const r = git([
    'diff', '--no-index', '--no-color', '--no-ext-diff', '--text',
    '--unified=2', '--inter-hunk-context=2', '--', o, n,
  ]);
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* ignore */ }
  return r.out || '';
}

function parseHunks(diffText) {
  const lines = diffText.split('\n');
  const hunks = [];
  let cur = null;
  for (const line of lines) {
    const h = line.match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
    if (h) {
      cur = {
        oldStart: +h[1], oldLen: h[2] === undefined ? 1 : +h[2],
        newStart: +h[3], newLen: h[4] === undefined ? 1 : +h[4],
        body: [], add: 0, del: 0,
      };
      hunks.push(cur);
      continue;
    }
    if (!cur) continue;
    if (line.startsWith('+') && !line.startsWith('+++')) { cur.body.push(line); cur.add++; }
    else if (line.startsWith('-') && !line.startsWith('---')) { cur.body.push(line); cur.del++; }
    else if (line.startsWith(' ')) { cur.body.push(line); }
  }
  return hunks;
}

/** 从文件里 hunk 起点向上找最近的「区块/函数」名，用于标明改动位置 */
function sectionLabel(lines, startLine) {
  const from = Math.max(0, startLine - 1);
  const limit = Math.max(0, from - 600);
  for (let i = from; i >= limit; i--) {
    const t = (lines[i] || '').trim();
    if (!t) continue;
    let m;
    if ((m = t.match(/^\/\/\s*[=\-*#]{3,}\s*(.*)$/))) {
      const name = m[1].replace(/[=\-*#\s]+$/, '').trim();
      if (name) return name.slice(0, 40);
      continue;
    }
    if ((m = t.match(/^(?:export\s+)?(?:async\s+)?function\s+([\w$]+)/))) return `${m[1]}()`;
    if ((m = t.match(/^(?:export\s+)?class\s+([\w$]+)/))) return `class ${m[1]}`;
    if ((m = t.match(/^(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s*)?(?:\(|function)/))) return `${m[1]}()`;
    if ((m = t.match(/^(?:const|let|var)\s+([\w$]+)\s*=\s*\{/))) return `${m[1]} {…}`;
    if ((m = t.match(/^([\w$]+)\s*[:(]\s*(?:async\s*)?(?:function|\()/))) return `${m[1]}()`;
  }
  return '（文件顶部 / 全局）';
}

/** 从增删行里提取被新增 / 削掉的符号名，判断是「新增」还是「修改」 */
function symbolsFrom(hunkBody, sign) {
  const out = [];
  for (const raw of hunkBody) {
    if (!raw.startsWith(sign)) continue;
    const t = raw.slice(1).trim();
    let m;
    if ((m = t.match(/^(?:async\s+)?function\s+([\w$]+)/))) out.push({ k: 'function', n: m[1] + '()' });
    else if ((m = t.match(/^class\s+([\w$]+)/))) out.push({ k: 'class', n: m[1] });
    else if ((m = t.match(/^(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s*)?(?:\(|function)/))) out.push({ k: 'function', n: m[1] + '()' });
    else if ((m = t.match(/^(?:const|let|var)\s+([\w$]+)\s*=\s*\{/))) out.push({ k: 'object', n: m[1] });
    else if ((m = t.match(/^(?:const|let|var)\s+([\w$]+)\s*=/))) out.push({ k: 'const', n: m[1] });
  }
  return out;
}

/* --------------------------- 记录生成 --------------------------- */
function buildRecord({ scriptName, fileRel, oldText, newText, oldLabel, oldIsHead }) {
  const oldVer = parseVersion(oldText) || '（无版本）';
  const newVer = parseVersion(newText) || '（无版本）';
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gtchgrec-'));
  const oPath = path.join(tmp, 'old.js');
  const nPath = path.join(tmp, 'new.js');
  fs.writeFileSync(oPath, oldText);
  fs.writeFileSync(nPath, newText);

  const diffText = diffHunks(oPath, nPath);
  const hunks = parseHunks(diffText);
  const oldLines = oldText.split('\n');
  const newLines = newText.split('\n');

  let added = 0, removed = 0;
  const rows = [];
  const newSyms = [];
  const goneSyms = [];
  for (const h of hunks) {
    added += h.add; removed += h.del;
    const label = sectionLabel(h.del ? oldLines : newLines, (h.del ? h.oldStart : h.newStart));
    rows.push({
      start: h.del ? h.oldStart : h.newStart,
      label,
      kind: h.del && h.add ? '改写' : h.add ? '新增' : '删除',
      add: h.add, del: h.del,
    });
    for (const s of symbolsFrom(h.body, '+')) newSyms.push(s);
    for (const s of symbolsFrom(h.body, '-')) goneSyms.push(s);
  }

  // 「新增」= 新文件里有、旧文件里没有；否则就是「改写」
  const uniq = (arr) => {
    const map = new Map();
    for (const s of arr) map.set(s.k + ':' + s.n, s);
    return [...map.values()];
  };
  const pick = (list, sign) => {
    const seen = [];
    for (const s of uniq(list)) {
      const token = s.n.replace(/\(\)$/, '');
      const re = new RegExp('(?:function\\s+|class\\s+|const\\s+|let\\s+|var\\s+|^\\s*)' + token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'm');
      const exists = sign === '+' ? re.test(oldText) : re.test(newText);
      if (!exists) seen.push(s);
    }
    return seen;
  };
  const freshSyms = pick(newSyms, '+');
  const droppedSyms = pick(goneSyms, '-');

  const oldBytes = Buffer.byteLength(oldText, 'utf8');
  const newBytes = Buffer.byteLength(newText, 'utf8');
  const now = new Date();
  const meta = {
    time: stamp(now),
    script: scriptName,
    file: fileRel,
    old: oldVer,
    new: newVer,
    oldFrom: oldLabel,
    added, removed,
    oldBytes, newBytes,
    hunks: hunks.length,
  };

  const fmtSym = (s) => `\`${s.n}\`（${s.k}）`;
  const lines = [];
  lines.push(`<!-- meta: ${JSON.stringify(meta)} -->`);
  lines.push(`# ${scriptName}：${oldVer} → ${newVer}`);
  lines.push('');
  lines.push('| 项目 | 内容 |');
  lines.push('| --- | --- |');
  lines.push(`| 脚本文件 | \`${fileRel}\` |`);
  lines.push(`| 版本 | \`${oldVer}\` → \`${newVer}\` |`);
  lines.push(`| 体积 | ${num(oldBytes)} B → ${num(newBytes)} B（${newBytes - oldBytes >= 0 ? '+' : ''}${num(newBytes - oldBytes)} B） |`);
  lines.push(`| 行数 | +${num(added)} / −${num(removed)}（净 ${added - removed >= 0 ? '+' : ''}${num(added - removed)}） |`);
  lines.push(`| 对照来源 | ${oldIsHead ? '`HEAD`（上一次提交的版本）' : '`' + oldLabel + '`'} |`);
  lines.push(`| 记录时间 | ${meta.time} |`);
  lines.push('');

  lines.push('## 新增 / 削减 一览');
  lines.push('');
  if (freshSyms.length) lines.push(`- 新增：${freshSyms.map(fmtSym).join('、')}`);
  else lines.push('- 新增：无新的顶层函数 / 常量');
  if (droppedSyms.length) lines.push(`- 削减：${droppedSyms.map(fmtSym).join('、')}`);
  else lines.push('- 削减：无被移除的顶层函数 / 常量');
  lines.push(`- 改动块：${num(hunks.length)} 处，累计 +${num(added)} 行 / −${num(removed)} 行`);
  lines.push('');

  lines.push('## 变动位置');
  lines.push('');
  lines.push('| # | 起始行 | 区块 / 函数 | 类型 | + | − |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  rows.slice(0, MAX_HUNK_ROWS).forEach((r, i) => {
    lines.push(`| ${i + 1} | ${r.start} | ${r.label} | ${r.kind} | ${r.add} | ${r.del} |`);
  });
  if (rows.length > MAX_HUNK_ROWS) lines.push(`| … | | 另有 ${rows.length - MAX_HUNK_ROWS} 处改动未列出 | | | |`);
  lines.push('');

  lines.push('## 对照片段');
  lines.push('');
  lines.push('```diff');
  const body = diffText.split('\n')
    .filter((l) => !/^(diff --git|--- |\+\+\+ |index )/.test(l))
    // 压缩 base64 图标之类的超长行，避免片段可读性被一行几千字符毁掉
    .map((l) => (l.length > 260 ? l.slice(0, 1) + `…（超长行已省略，共 ${num(l.length)} 字符）` : l));
  lines.push(body.slice(0, MAX_DIFF_LINES).join('\n'));
  if (body.length > MAX_DIFF_LINES) lines.push(`… 余下 ${num(body.length - MAX_DIFF_LINES)} 行见 ` + '`' + fileRel + '`');
  lines.push('```');
  lines.push('');
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* ignore */ }

  return { meta, md: lines.join('\n') };
}

function safeName(s) {
  return String(s).replace(/[\\/:*?"<>|]/g, '_').replace(/\s+/g, '');
}

function writeRecord(meta, md) {
  const dayDir = path.join(CHANGES, meta.time.slice(0, 10));
  fs.mkdirSync(dayDir, { recursive: true });
  const stem = meta.file.split('/').pop().replace(/\.user\.js$/, '');
  let base = `${safeName(meta.new)}-${stem}`;
  let target = path.join(dayDir, base + '.md');
  // 同名记录已存在：同对照则覆盖，不同对照则加序号，避免丢历史
  if (fs.existsSync(target)) {
    const prev = fs.readFileSync(target, 'utf8').match(/<!-- meta: (\{.*?\}) -->/);
    const pm = prev ? JSON.parse(prev[1]) : null;
    if (!pm || pm.old !== meta.old) {
      let i = 2;
      while (fs.existsSync(path.join(dayDir, `${base}-${i}.md`))) i++;
      target = path.join(dayDir, `${base}-${i}.md`);
    }
  }
  const old = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : null;
  if (old === md) return { target, changed: false };
  fs.writeFileSync(target, md, 'utf8');
  return { target, changed: true };
}

function rebuildIndex() {
  fs.mkdirSync(CHANGES, { recursive: true });
  const items = [];
  for (const d of fs.readdirSync(CHANGES, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    for (const f of fs.readdirSync(path.join(CHANGES, d.name), { withFileTypes: true })) {
      if (!f.isFile() || !f.name.endsWith('.md')) continue;
      const abs = path.join(CHANGES, d.name, f.name);
      const txt = fs.readFileSync(abs, 'utf8');
      const m = txt.match(/<!-- meta: (\{.*?\}) -->/);
      if (!m) continue;
      let meta;
      try { meta = JSON.parse(m[1]); } catch { continue; }
      items.push({ meta, link: rel(abs), shortLink: `${d.name}/${f.name}`, title: txt.split('\n')[1]?.replace(/^#\s*/, '') || f.name });
    }
  }
  items.sort((a, b) => (a.meta.time < b.meta.time ? 1 : a.meta.time > b.meta.time ? -1 : 0));
  const out = [];
  out.push('# 脚本改动记录');
  out.push('');
  out.push('每个脚本每次提交，都会与「上一旧版」做逐行对照，记录新增 / 削减 / 改写了哪些内容、落在哪个函数或区块。');
  out.push('生成器：`tools/gen-changelog.mjs`（`auto-push.ps1` 每次提交前自动调用；也可手动 `node tools/gen-changelog.mjs --init` 回填）。');
  out.push('');
  out.push(`共 ${items.length} 条记录，按时间倒序：`);
  out.push('');
  out.push('| 时间 | 脚本 | 版本 | + 行 | − 行 | 改动块 | 详情 |');
  out.push('| --- | --- | --- | --- | --- | --- | --- |');
  for (const it of items) {
    const { meta } = it;
    out.push(`| ${meta.time} | ${meta.script} | \`${meta.old}\` → \`${meta.new}\` | ${meta.added} | ${meta.removed} | ${meta.hunks} | [查看](${encodeURI(it.shortLink)}) |`);
  }
  out.push('');
  const file = path.join(CHANGES, 'README.md');
  const body = out.join('\n');
  const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (old !== body) fs.writeFileSync(file, body, 'utf8');
  return items.length;
}

/* ------------------------------ 主流程 ------------------------------ */
function changedPaths() {
  const r = git(['status', '--porcelain', '--', 'Local']);
  if (r.code !== 0) return new Set();
  const set = new Set();
  for (const line of r.out.split('\n')) {
    if (!line.trim()) continue;
    let p = line.slice(3).trim();
    if (p.includes(' -> ')) p = p.split(' -> ').pop();
    p = p.replace(/^"|"$/g, '');
    set.add(p);
  }
  return set;
}

function main() {
  const scripts = listMainScripts();
  const dirty = MODE === 'auto' ? changedPaths() : null;
  let made = 0, skipped = 0;

  for (const s of scripts) {
    const newText = readText(s.abs);
    const newVer = parseVersion(newText);
    if (!newVer) { skipped++; continue; }

    if (MODE === 'auto' && !dirty.has(s.rel)) { skipped++; continue; }

    let oldText = null, oldLabel = '', oldIsHead = false;
    const head = headOf(s.rel);
    if (head !== null && head !== newText) {
      oldText = head;
      oldLabel = 'HEAD（上次提交）';
      oldIsHead = true;
    } else {
      // HEAD 与工作区一致（当前版已提交）→ 回溯 git 历史里的上一版，再退回 archive
      const prevGit = gitPreviousText(s.rel, newVer);
      if (prevGit) {
        oldText = prevGit.text;
        oldLabel = prevGit.label;
      } else {
        const prev = archivePrevious(s.dir, newVer, s.rel);
        if (prev) {
          oldText = readText(prev.abs);
          oldLabel = prev.rel;
        }
      }
    }
    if (oldText === null) { skipped++; continue; }

    const oldVer = parseVersion(oldText);
    if (oldVer && cmpVersion(oldVer, newVer) === 0 && oldText === newText) { skipped++; continue; }

    const stem = s.rel.split('/').pop().replace(/\.user\.js$/, '');
    const { meta, md } = buildRecord({
      scriptName: stem,
      fileRel: s.rel,
      oldText, newText, oldLabel, oldIsHead,
    });
    const res = writeRecord(meta, md);
    made++;
    console.log(`[改动记录] ${s.rel}: ${meta.old} -> ${meta.new} (+${meta.added}/-${meta.removed}) -> ${rel(res.target)}`);
  }

  const total = rebuildIndex();
  console.log(`说明文件：changes/README.md 已更新（共 ${total} 条记录，本轮新增/更新 ${made} 条，跳过 ${skipped} 个）`);
  if (MODE === 'auto' && made === 0) console.log('本次提交没有需要记录的脚本改动');
}

main();
