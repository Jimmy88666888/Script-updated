const raw = '周游记 第四季 第20261219期 从茶园古韵到科创浪潮，解锁杭州的“双面魅力”！';
const epRe = /第\s*(?:\d{1,8}|[零一二两三四五六七八九十百]{1,4})\s*[集话期章季][上下]?/g;
let m, last = null;
while ((m = epRe.exec(raw)) !== null) last = m;
console.log('match:', last && last[0]);
console.log('tail:', last && raw.slice(last.index + last[0].length));
