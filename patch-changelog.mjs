import fs from 'node:fs';

const jobs = [
  {
    p: 'D:/script/Local/html5-video/html5-video-mobile.user.js',
    head: '// @changelog   2026-12-25 112.7.4.10.0',
    line: '// @changelog   2026-12-26 112.7.4.10.1 白名单清单改成折叠：面板里只留一行「视频站白名单（内置 82 · 自定义 N）」标题，点一下展开内置/自定义清单与增删导入，默认收起并记住状态 —— 82 条内置清单不再把下面的「剧集片头 / 片尾记录」挤出可见区，片头/片尾输入框回到一屏内',
    keep: 5
  },
  {
    p: 'D:/script/Local/html5-video/html5-video-PC.user.js',
    head: '// @changelog   2026-12-25 111.5.1.13.0',
    line: '// @changelog   2026-12-26 111.5.1.13.1 白名单面板的「内置白名单 / 自定义白名单」各收成可点标题展开的折叠区（默认收起、记住上次状态），标题带条数，避免 82 条内置清单撑满整屏',
    keep: 5
  },
  {
    p: 'D:/script/Local/multi-engine-search/multi-engine-search.user.js',
    head: '// @changelog   2026-12-25 11.3.4.1.0',
    line: '// @changelog   2026-12-26 11.3.4.1.1 面板「站点黑白名单」的当前站状态、白名单、黑名单三行收进折叠区：默认只显示一行「展开站点名单 · 白名单 N · 黑名单 M」，点开编辑，默认收起并记住状态，避免名单越长面板越长',
    keep: 5
  },
  {
    p: 'D:/script/Local/multi-engine-search/multi-engine-search-mobile.user.js',
    head: '// @changelog   2026-12-25 12.3.4.1.0',
    line: '// @changelog   2026-12-26 12.3.4.1.1 面板「站点黑白名单」的当前站状态、白名单、黑名单三行收进折叠区：默认只显示一行「展开站点名单 · 白名单 N · 黑名单 M」，点开编辑，默认收起并记住状态，避免名单越长面板越长',
    keep: 5
  }
];

for (const j of jobs) {
  const lines = fs.readFileSync(j.p, 'utf8').split('\n');
  const i = lines.findIndex((l) => l.startsWith(j.head));
  if (i < 0) throw new Error('changelog head not found: ' + j.p);
  lines.splice(i, 0, j.line);
  // 保留最近 keep 条
  const idx = [];
  lines.forEach((l, k) => { if (l.startsWith('// @changelog   ')) idx.push(k); });
  const drop = idx.slice(j.keep);
  for (let k = drop.length - 1; k >= 0; k--) lines.splice(drop[k], 1);
  fs.writeFileSync(j.p, lines.join('\n'), 'utf8');
  console.log('changelog OK', j.p.split('/').pop(), 'now', idx.length - drop.length, 'entries');
}
