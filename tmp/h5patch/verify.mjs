const tok = process.env.T;
const h = { Authorization: 'token ' + tok, 'User-Agent': 'node', Accept: 'application/vnd.github.raw' };
const r = await fetch('https://api.github.com/repos/Jimmy88666888/Script-updated/contents/Local/html5-video/html5-video-PC.user.js?ref=main', { headers: h });
const t = await r.text();
console.log('远端字节:', Buffer.byteLength(t, 'utf8'));
console.log('版本行:', (t.match(/^\/\/ @version.*$/m) || [''])[0].trim());
console.log('含 gmH5IframeBridge:', t.includes('gmH5IframeBridge'));
console.log('含 KEY_MSG:', t.includes('__GM_H5_IFRAME_KEY_BRIDGE__'));
console.log('@all-frames:', /^\/\/ @all-frames/m.test(t));
