#!/usr/bin/env node
/**
 * apply-excludes.mjs — 把 tools/excludes/common-excludes.txt 里的通用 @exclude 基线补进指定用户脚本。
 *
 * 用法：
 *   node tools/apply-excludes.mjs --all --dry-run      # 全量检查，只报告不改文件
 *   node tools/apply-excludes.mjs --all                 # 全量补齐（仅补缺失项，幂等）
 *   node tools/apply-excludes.mjs Local/xxx/xxx.user.js # 只处理指定脚本
 *
 * 行为：
 *   1. 逐条比对，只追加清单里有、脚本里没有的规则，不删除、不改顺序；
 *   2. 插入位置在最后一条 @exclude 之后（缩进沿用该行）；脚本没有 @exclude 时插到最后一条 @grant/@match 之后；
 *   3. 只有确实新增了规则才升 patch 版本（x.y.z → x.y.z+1，两段版本 y+1），否则文件原样不动；
 *   4. 不做任何域名/路径推断，规则全部来自清单文件。
 */
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const ROOT = path.resolve(HERE, '..');
const MANIFEST = path.join(HERE, 'excludes', 'common-excludes.txt');

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const ALL = args.includes('--all');
const targets = args.filter((a) => !a.startsWith('--'));

const EXCLUDE_RE = /^\/\/ @exclude(\s+)(\S.*?)\s*$/;
const VERSION_RE = /^(\/\/ @version)(\s+)(\d+)\.(\d+)(?:\.(\d+))?(.*)$/;

function bumpVersion(line) {
    const m = line.match(VERSION_RE);
    if (!m) return { line, from: null, to: null };
    const [, k, sp, a, b, c, tail] = m;
    const from = `${a}.${b}${c ? '.' + c : ''}${tail}`;
    const next = c ? `${a}.${b}.${Number(c) + 1}${tail}` : `${a}.${Number(b) + 1}${tail}`;
    return { line: `${k}${sp}${next}`, from, to: next };
}

async function loadManifest() {
    const raw = await readFile(MANIFEST, 'utf8');
    return raw
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith('#'))
        .map((l) => (l.startsWith('// @exclude') ? l.replace(EXCLUDE_RE, '$2') : l));
}

async function collectScripts() {
    const out = [];
    for (const name of (await readdir(path.join(ROOT, 'Local'))).sort()) {
        const dir = path.join(ROOT, 'Local', name);
        if (!(await stat(dir)).isDirectory()) continue;
        for (const f of (await readdir(dir)).sort()) {
            if (f.endsWith('.user.js')) out.push(path.join(dir, f));
        }
    }
    return out;
}

async function processFile(file, manifest) {
    const text = await readFile(file, 'utf8');
    const lines = text.split('\n');
    const existing = new Set();
    for (const l of lines) {
        const m = l.match(EXCLUDE_RE);
        if (m) existing.add(m[2]);
    }
    const missing = manifest.filter((r) => !existing.has(r));
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    if (!missing.length) {
        return { rel, added: 0, changed: false };
    }

    const out = lines.slice();
    const idx = out.map((l, i) => (l.startsWith('// @exclude') ? i : -1)).filter((i) => i >= 0);
    let at;
    let pad;
    if (idx.length) {
        const last = out[idx[idx.length - 1]];
        at = idx[idx.length - 1] + 1;
        pad = last.match(EXCLUDE_RE)[1];
    } else {
        const anchors = out.map((l, i) => (/^\/\/ @(grant|match|include|run-at)/.test(l) ? i : -1)).filter((i) => i >= 0);
        at = anchors.length ? anchors[anchors.length - 1] + 1 : 1;
        pad = '      ';
    }
    out.splice(at, 0, ...missing.map((r) => `// @exclude${pad}${r}`));

    let from = null;
    let to = null;
    for (let i = 0; i < out.length; i++) {
        if (out[i].startsWith('// @version')) {
            const r = bumpVersion(out[i]);
            if (r.from) {
                out[i] = r.line;
                from = r.from;
                to = r.to;
            }
            break;
        }
    }

    if (!DRY) await writeFile(file, out.join('\n'), 'utf8');
    return { rel, added: missing.length, changed: true, from, to };
}

const manifest = await loadManifest();
const files = ALL ? await collectScripts() : targets.map((t) => path.resolve(ROOT, t));
if (!files.length) {
    console.error('没有目标脚本：加 --all，或直接给出脚本路径');
    process.exit(2);
}

console.log(`清单规则 ${manifest.length} 条；处理 ${files.length} 个脚本${DRY ? '（dry-run，不写盘）' : ''}`);
let total = 0;
let touched = 0;
for (const f of files) {
    const r = await processFile(f, manifest);
    if (r.added) {
        total += r.added;
        touched += 1;
        console.log(`  +${String(r.added).padStart(2)}  ${r.rel}${r.from ? `  ${r.from} → ${r.to}` : ''}`);
    }
}
console.log(touched ? `共 ${touched} 个脚本补 ${total} 条规则` : '全部脚本已含完整基线，无需改动');