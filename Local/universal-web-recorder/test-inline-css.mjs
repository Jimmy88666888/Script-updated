// 单文件保存的 CSS 内联回归测试（v1.18.1 起）
// 用法：node D:\script\Local\universal-web-recorder\test-inline-css.mjs
// 做法：从发布的 user.js 里直接截取 isFontUrl / makeAssetCtx / inlineCssText 三段源码执行，
// 所以测的就是线上那份代码，不是复制品。抓取与 FileReader 用桩替代，不联网。
import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, 'universal-web-recorder-PC.user.js');
const src = fs.readFileSync(SRC, 'utf8');

const a = src.indexOf('  function isFontUrl(url) {');
const b = src.indexOf('  function blobToDataUrl(blob) {');
if (a < 0 || b < 0 || b < a) throw new Error('截取失败：脚本结构变了，检查 isFontUrl / blobToDataUrl 位置');

const harness = `
const SAVE_LIMITS = { images: 120, imageBytes: 2.5*1024*1024, totalBytes: 32*1024*1024,
  styles: 16, styleBytes: 2*1024*1024, assetBytes: 1.5*1024*1024, fontBytes: 2*1024*1024 };
let fetchCalls = [];
async function fetchAssetBlob(url) {
  fetchCalls.push(url);
  if (url.includes('fail')) throw new Error('404');
  if (url.includes('huge')) return new Blob([new Uint8Array(3*1024*1024)], { type: 'image/png' });
  return new Blob(['x'.repeat(100)], { type: url.includes('woff2') ? 'font/woff2' : 'image/png' });
}
const blobToDataUrl = blob => Promise.resolve('data:' + (blob.type || 'x') + ';base64,STUBBBB');
async function mapLimit(items, limit, worker) {
  const out = []; let i = 0;
  const run = async () => { while (i < items.length) { const k = i++; out[k] = await worker(items[k], k); } };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return out;
}
${src.slice(a, b)}
export { makeAssetCtx, inlineCssText };
export const stats = () => ({ calls: fetchCalls.length, urls: fetchCalls });
`;

const tmp = path.join(os.tmpdir(), 'uwr-inline-css-test-' + Date.now() + '.mjs');
fs.writeFileSync(tmp, harness, 'utf8');
const mod = await import('file:///' + tmp.replace(/\\/g, '/'));
fs.unlinkSync(tmp);

const report = { images: 0, styles: 0, bytes: 0, skipped: 0, fonts: 0, assets: 0, canvas: 0 };
const ctx = mod.makeAssetCtx(report);
const base = 'https://site.com/css/main.css';
const css = [
  '.a{background:url("img/a.png")}',
  '.b{background:url(img/b.jpg) no-repeat}',
  '.c{background:url(\'data:image/png;base64,AAA\')}',
  '.d{filter:url(#blur)}',
  '.e{background:url(https://cdn.x.com/fail.png)}',
  '.f{background:url(  img/a.png  )}',
  '.g{fill:url(%23grad)}',
  '.h{background:url(/huge/bg.png)}',
  '@font-face{font-family:X;src:url(fonts/x.woff2) format("woff2")}'
].join('\n');

const out = await mod.inlineCssText(css, base, ctx);
const s = mod.stats();

const checks = [
  ['相对图 a.png 内联', /\.a\{background:url\("data:image\/png;base64,STUBBBB"\)\}/.test(out)],
  ['相对图 b.jpg 内联', /\.b\{background:url\("data:image\/png;base64,STUBBBB"\) no-repeat\}/.test(out)],
  ['data: 原样不动', out.includes("url('data:image/png;base64,AAA')")],
  ['纯锚点 #blur 不动', out.includes('url(#blur)')],
  ['抓取失败退化成绝对地址', out.includes('url("https://cdn.x.com/fail.png")')],
  ['同图重复引用（带空格）也内联', /\.f\{background:url\("data:image\/png;base64,STUBBBB"\)\}/.test(out)],
  ['%23 编码锚点不动', out.includes('url(%23grad)')],
  ['超大资源跳过并保原地址', out.includes('url("https://site.com/huge/bg.png")')],
  ['字体 woff2 内联', /src:url\("data:font\/woff2;base64,STUBBBB"\)/.test(out)],
  ['a.png 只抓一次（去重）', s.urls.filter(u => u.endsWith('/img/a.png')).length === 1],
  ['字体计数归到 fonts', report.fonts === 1],
  ['普通资源计数', report.assets === 2],
  ['跳过计数（失败+超大）', report.skipped === 2]
];

let bad = 0;
for (const [name, ok] of checks) { if (!ok) bad++; console.log((ok ? 'PASS  ' : 'FAIL  ') + name); }
console.log('\n抓取次数=' + s.calls + ' fonts=' + report.fonts + ' assets=' + report.assets + ' skipped=' + report.skipped);
console.log(bad ? '\n结果：' + bad + ' 项不符合预期' : '\n结果：全部通过');
process.exit(bad ? 1 : 0);
