import fs from 'node:fs';

const PC = 'D:/script/Local/html5-video/html5-video-PC.user.js';
let raw = fs.readFileSync(PC, 'utf8');
const crlf = raw.includes('\r\n');
let s = crlf ? raw.replace(/\r\n/g, '\n') : raw;
const before = s.length;
let n = 0;

// 1) 取 14.2 的 getFSHost 原文
const oldRaw = fs.readFileSync('D:/script/Local/html5-video/archive/111.5.1.14.2.user.js', 'utf8');
const o = oldRaw.replace(/\r\n/g, '\n');
const oi = o.indexOf('const getFSHost');
const oj = o.indexOf('class FullScreen', oi);
if (oi < 0 || oj < 0) throw new Error('取旧段失败');
let oldSeg = o.slice(oi, oj);
// 去掉尾部多余空行，保持与原文件一致的「};\n\n」
oldSeg = oldSeg.replace(/\n+$/, '\n\n');

// 2) 定位当前段并整体替换
const ci = s.indexOf('const getFSHost');
const cj = s.indexOf('class FullScreen', ci);
if (ci < 0 || cj < 0) throw new Error('定位当前段失败');
let curSeg = s.slice(ci, cj);
// 保留 15.0 的逃生开关（v111.5.1.15.0 注释 + GM 检查两行），把 14.2 的判定接在后面
const hook = [
  '\t// v111.5.1.15.0：开关打开时一律对 <video> 全屏——只有全屏元素是视频本身，浏览器才会接管并显示原生控制条',
  "\ttry { if (GM_getValue('gt_fs_video_target', false) === true) return video; } catch (e) {}",
  ''
].join('\n');
if (!curSeg.includes("gt_fs_video_target")) throw new Error('当前段没有开关钩子');

let newSeg = oldSeg;
// 在「if (!parent || ...) return video;」之后插入开关钩子
const anchor = '\tif (!parent || parent === d.body || parent === d.documentElement) return video;\n';
if (!newSeg.includes(anchor)) throw new Error('旧段锚点缺失');
newSeg = newSeg.replace(anchor, anchor + hook);

s = s.slice(0, ci) + newSeg + s.slice(cj);
n++;

// 3) 版本号 + changelog
const verFrom = '// @version      111.5.1.15.1';
if (!s.includes(verFrom)) throw new Error('版本号缺失');
s = s.replace(verFrom, '// @version      111.5.1.15.2'); n++;

const clHead = '// @changelog   2026-12-26 111.5.1.15.1';
if (!s.includes(clHead)) throw new Error('changelog 锚点缺失');
s = s.replace(clHead,
`// @changelog   2026-12-26 111.5.1.15.2 回退 15.1 的全屏判定：实测 15.1（对 <video> 全屏）反而唤不出原生控制条，恢复 14.2 的容器全屏判定（播放器壳 / 站点控制条 / 同尺寸多子节点），原生条靠 15.0 的「贴边进度条全屏让位到顶部」露出来；「全屏直接对视频全屏」开关保留作可选
// @changelog   2026-12-26 111.5.1.15.1`); n++;

const out = crlf ? s.replace(/\n/g, '\r\n') : s;
fs.writeFileSync(PC, out, 'utf8');
console.log('OK', n, 'edits (crlf=' + crlf + '); bytes', before, '->', s.length);
console.log('--- 新 getFSHost 头部 ---');
console.log(s.slice(s.indexOf('const getFSHost'), s.indexOf('const getFSHost') + 700));
