function stripEpisodePrefix(s) {
  let t = String(s || '').trim();
  if (!t) return '';
  const cn = '[零一二两三四五六七八九十百]{1,4}';
  for (let i = 0; i < 3; i++) {
    const before = t;
    t = t.replace(new RegExp('^\\s*(?:第\\s*(?:\\d{1,4}|' + cn + ')\\s*[集话期章季][上下]?|\\bEP\\s*0*\\d{1,3}|\\bS\\s*\\d{1,2}\\s*[Eex]\\s*0*\\d{1,3})\\s*[:：]?', ''), '');
    t = t.replace(/^\s*\d{1,2}\s*[:：]\s*/, '');
    t = t.replace(/^\s*[上下]\s*[:：]\s*/, '');
    t = t.replace(/[（(][上下一二两三四五六七八九十0-9]{1,4}[)）]/g, ' ');
    t = t.replace(new RegExp('\\s*第\\s*(?:\\d{1,4}|' + cn + ')\\s*[集话期章季][上下]?\\s*$', ''), '');
    t = t.replace(/\s+/g, ' ').trim();
    if (t === before) break;
  }
  return t;
}
const cases = [
  '02:美人首(二)村妇一笔木头成精？人头…',
  '第3期下：李诞池子吐槽合集打包看',
  '下：李诞池子吐槽合集打包看 ⁠第3期',
  '03:美人首(三)捉了么请接单，将军请捉…',
  '陈赫鹿晗上演陆地花泳',
  '07:素秋(一)一人一狐误闯纸宅，红衣纸…',
];
for (const c of cases) console.log(JSON.stringify(c), '=>', JSON.stringify(stripEpisodePrefix(c)));
