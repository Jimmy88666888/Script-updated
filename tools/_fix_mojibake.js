// 一次性修复脚本：把 archive 里因编码错误变成乱码的历史版本，按 git 历史里的干净副本还原
const { execFileSync } = require('child_process');
const fs = require('fs');

const files = [
  ...Array.from({ length: 12 }, (_, i) => `Local/video-episode-info/archive/6.8.${51 + i}-mobile.user.js`),
  'Local/video-subtitle-adjust/archive/1.3.36-mobile.user.js',
  'Local/video-subtitle-adjust/archive/1.3.37-mobile.user.js',
  'Local/video-subtitle-adjust/archive/1.3.38-mobile.user.js',
  'Local/video-subtitle-adjust/archive/1.3.39-mobile.user.js',
  'Local/video-subtitle-adjust/archive/1.3.40-mobile.user.js',
  'Local/video-subtitle-adjust/archive/1.3.41-mobile.user.js',
  'Local/video-subtitle-adjust/archive/1.3.42-mobile.user.js',
  'Local/video-subtitle-adjust/archive/1.3.44-mobile.user.js',
  'Local/video-subtitle-adjust/archive/1.3.45-mobile.user.js',
  'Local/video-subtitle-adjust/archive/1.4.1-mobile.user.js'
];

function walk(d, out) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = d + '/' + e.name;
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.user.js')) out.push(p);
  }
}
const lives = [];
walk('Local', lives);
walk('Author', lives);

const badChars = '锛銆鍚鏂鐨勬锟鈥鍦鏄浣鍒樻湀璇鍥缃';
function dirt(s) {
  let n = 0;
  for (const c of s) if (badChars.includes(c)) n++;
  return n;
}

const cache = new Map();
function hist(p) {
  if (cache.has(p)) return cache.get(p);
  const map = new Map();
  let revs = [];
  try {
    revs = execFileSync('git', ['log', '--format=%H', '--', p], { maxBuffer: 2e8 })
      .toString().trim().split('\n').filter(Boolean);
  } catch (e) {}
  for (const r of revs) {
    let buf;
    try {
      buf = execFileSync('git', ['cat-file', 'blob', r + ':' + p], { maxBuffer: 2e8 });
    } catch (e) { continue; }
    const s = buf.toString('utf8');
    const v = (s.match(/^\/\/ @version\s+(\S+)/m) || [])[1];
    if (!v) continue;
    const d = dirt(s);
    const cur = map.get(v);
    if (!cur || cur.dirt > d) map.set(v, { dirt: d, buf, rev: r.slice(0, 8), path: p });
  }
  cache.set(p, map);
  return map;
}

let fixed = 0;
const missed = [];
for (const rel of files) {
  if (!fs.existsSync(rel)) { missed.push(rel + '（文件不存在）'); continue; }
  const stem = rel.split('/').pop().replace(/\.user\.js$/, '');
  const ver = stem.replace(/-mobile$/, '');
  const base = rel.split('/')[1];
  const isMobile = /-mobile$/.test(stem);

  const cands = lives.filter(p => p.split('/')[1] === base || p.split('/')[1].startsWith(base));
  const ordered = isMobile
    ? [...cands.filter(p => /-mobile\.user\.js$/.test(p)), ...cands.filter(p => !/-mobile\.user\.js$/.test(p))]
    : cands;

  let hit = null;
  for (const p of ordered) {
    const h = hist(p).get(ver);
    if (h && h.dirt === 0) { hit = h; break; }
  }
  if (hit) {
    fs.writeFileSync(rel, hit.buf);
    fixed++;
    console.log('修复', rel, hit.buf.length, '字节 ←', hit.rev, hit.path);
  } else {
    missed.push(rel + ' v' + ver);
  }
}
console.log('已修复', fixed, '个；未找到干净历史副本', missed.length, '个');
missed.forEach(m => console.log('  缺', m));