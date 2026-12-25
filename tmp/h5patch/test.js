// 冒烟测试：把 PC 脚本末尾的 iframe 桥模块单独跑一遍（顶层 / 内层两种身份）
const fs = require('fs');
const src = fs.readFileSync('D:/script/Local/html5-video/html5-video-PC.user.js', 'utf8');
const start = src.lastIndexOf('/* ===== iframe 快捷键桥');
if (start < 0) { console.log('未找到模块'); process.exit(1); }
const mod = src.slice(start);

function run(role) {
  const log = { posted: [], fired: [], prevented: 0 };
  const mkEl = (tag = 'div') => ({
    nodeType: 1, tagName: tag.toUpperCase(), classList: { _s: new Set(), add(){}, remove(){}, contains(){ return false; }, toggle(){} },
    style: {}, children: [], parentNode: null, offsetWidth: 0, allowFullscreen: true,
    appendChild() {}, setAttribute() {}, getBoundingClientRect: () => ({ width: 0, height: 0 }),
  });
  const body = mkEl('body');
  body.dispatchEvent = ev => { log.fired.push(ev); };

  const video = mkEl('video');
  let hasVid = role !== 'top';
  video.getBoundingClientRect = () => ({ width: 640, height: 360 });

  const frameEl = mkEl('iframe');
  frameEl.contentWindow = { postMessage: (m) => log.posted.push(m) };

  const doc = {
    body, documentElement: mkEl('html'), activeElement: body,
    querySelectorAll(sel) { return sel === 'video' ? (hasVid ? [video] : []) : [frameEl]; },
    querySelector() { return null; },
    addEventListener(type, fn) { (doc._l[type] = doc._l[type] || []).push(fn); },
    _l: {},
  };
  global.KeyboardEvent = class { constructor(type, init) { this.type = type; Object.assign(this, init); } };
  global.document = doc;
  const win = {
    addEventListener(type, fn) { (win._l[type] = win._l[type] || []).push(fn); },
    _l: {}, postMessage(m) { log.posted.push(m); },
  };
  win.top = role === 'top' ? win : {};
  global.window = win;
  global.GM_addStyle = () => {};
  global.goNextMV = () => { log.next = true; };
  global.FullScreen = { isFull: () => false };
  global.location = { hostname: 'www.example.com', pathname: '/' };

  new Function('window', 'document', 'GM_addStyle', 'goNextMV', 'FullScreen', 'location', mod)(window, doc, GM_addStyle, goNextMV, FullScreen, location);
  return { log, doc, win, frameEl };
}

// --- 顶层身份：按空格应当转发进 iframe，且 preventDefault ---
const A = run('top');
const ev = { target: A.doc.body, key: ' ', code: 'Space', keyCode: 32, which: 32, shiftKey: false, ctrlKey: false, altKey: false, metaKey: false, preventDefault() { A.log.prevented++; } };
// mvWin 需要先由 gm-h5-init-MVframe 建立
A.win._l.message.forEach(fn => fn({ source: A.frameEl.contentWindow, data: { id: 'gm-h5-init-MVframe' } }));
A.doc._l.keydown.forEach(fn => fn(ev));
console.log('顶层: 转发条数 =', A.log.posted.filter(m => m.id === '__GM_H5_IFRAME_KEY_BRIDGE__').length,
  '| keyCode =', (A.log.posted[0] || {}).data && A.log.posted[0].data.keyCode,
  '| preventDefault =', A.log.prevented);

// 顶层 Shift+Enter → 框架网页全屏（toggle body class）
A.doc.body.classList.contains = () => true;
const se = { target: A.doc.body, key: 'Enter', code: 'Enter', keyCode: 13, shiftKey: true, ctrlKey: false, altKey: false, metaKey: false, preventDefault() { A.log.prevented++; } };
A.doc._l.keydown.forEach(fn => fn(se));
console.log('顶层: Shift+Enter 未抛错, preventDefault =', A.log.prevented >= 2);

// 顶层 N → 下一集
const n = { target: A.doc.body, key: 'n', code: 'KeyN', keyCode: 78, shiftKey: false, ctrlKey: false, altKey: false, metaKey: false, preventDefault() {} };
A.doc._l.keydown.forEach(fn => fn(n));
console.log('顶层: N 触发下一集 =', !!A.log.next);

// --- 内层身份：收到转发消息应当合成 keydown ---
const B = run('child');
B.win._l.message.forEach(fn => fn({ data: { id: '__GM_H5_IFRAME_KEY_BRIDGE__', data: { key: ' ', code: 'Space', keyCode: 32, which: 32 } } }));
console.log('内层: 合成 keydown 次数 =', B.log.fired.length, '| keyCode =', B.log.fired[0] && B.log.fired[0].keyCode, '| 类型 =', B.log.fired[0] && B.log.fired[0].type);
