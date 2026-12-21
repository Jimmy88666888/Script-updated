const epRe = /第\s*(?:\d{1,4}|[零一二两三四五六七八九十百]{1,4})\s*[集话期章季][上下]?/g;
const stripZero = (s) => String(s || '').replace(/[​‌‍⁠  　\s]/g, '');
function tail(raw, title) {
  let m, last = null;
  epRe.lastIndex = 0;
  while ((m = epRe.exec(raw)) !== null) last = m;
  if (!last) return '(none)';
  let t = raw.slice(last.index + last[0].length)
    .replace(/[（(][上下一二两三四五六七八九十0-9]{1,4}[)）]/g, ' ')
    .replace(/\bEP\s*0*\d{1,3}\b/gi, ' ')
    .replace(/\bS\s*\d{1,2}\s*[Eex]\s*0*\d{1,3}\b/gi, ' ')
    .replace(/\s+/g, ' ').trim();
  if (title && t) {
    const tn = stripZero(title), rn = stripZero(t);
    if (tn && rn.indexOf(tn) === 0) t = t.slice(t.length - (rn.length - tn.length)).trim();
  }
  return t;
}
console.log('1:', tail('王牌对王牌第7季 第5期(一) 沈腾贾玲搞笑方言演白蛇传', '王牌对王牌第7季'));
console.log('2:', tail('哈哈哈哈哈特别篇 第3期下 陈赫鹿晗上演陆地花泳', '哈哈哈哈哈特别篇'));
console.log('3:', tail('王牌对王牌第7季 第4期(二) 贾玲黄景…', '王牌对王牌第7季'));
console.log('4:', tail('第3期(二)沈腾贾玲喝苦茶演技炸裂？', ''));
