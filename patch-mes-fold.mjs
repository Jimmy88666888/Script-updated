import fs from 'node:fs';

const files = [
  { p: 'D:/script/Local/multi-engine-search/multi-engine-search.user.js', from: '// @version      11.3.4.1.0', to: '// @version      11.3.4.1.1' },
  { p: 'D:/script/Local/multi-engine-search/multi-engine-search-mobile.user.js', from: '// @version      12.3.4.1.0', to: '// @version      12.3.4.1.1' }
];

for (const f of files) {
  let s = fs.readFileSync(f.p, 'utf8');
  const before = s.length;
  let n = 0;
  const rep = (a, b, tag) => {
    if (!s.includes(a)) throw new Error('MISS ' + tag + ' @ ' + f.p);
    const c = s.split(a).length - 1;
    if (c !== 1) throw new Error('DUP(' + c + ') ' + tag + ' @ ' + f.p);
    s = s.replace(a, b); n++;
  };

  rep(f.from, f.to, 'ver');

  // 1) 折叠包装函数（承 3 个名单行，默认收起，记住上次状态）
  rep(`    siteBtnDel.addEventListener('click', function () { sitePick(''); });
    siteStatRefresh();`,
`    siteBtnDel.addEventListener('click', function () { sitePick(''); });
    siteStatRefresh();

    /* 名单列表太长：做成点标题展开的折叠区（默认收起，记住上次状态） */
    function siteFoldWrap(children) {
      var opened = false;
      try { opened = GM_getValue('mes_site_fold', false) === true; } catch (e) {}
      var arrow = el('span', { class: 'mes-fold-arw', text: opened ? '\\u25be' : '\\u25b8' });
      var cnt = el('small', { class: 'mes-fold-cnt' });
      var countText = function () {
        cnt.textContent = L('白名单 ' + (cfg.siteWl || []).length + ' · 黑名单 ' + (cfg.siteBl || []).length,
          'allow ' + (cfg.siteWl || []).length + ' · block ' + (cfg.siteBl || []).length,
          'blanche ' + (cfg.siteWl || []).length + ' · noire ' + (cfg.siteBl || []).length);
      };
      countText();
      var head = el('div', { class: 'mes-fold-head' }, [
        arrow,
        el('span', { class: 'mes-fold-t', text: L('展开站点名单', 'Show site lists', 'Voir les listes de sites') }),
        cnt
      ]);
      var body = el('div', { class: 'mes-fold-body' }, children);
      var apply = function (open) {
        body.style.display = open ? '' : 'none';
        arrow.textContent = open ? '\\u25be' : '\\u25b8';
      };
      apply(opened);
      head.addEventListener('click', function () {
        var nx = body.style.display === 'none';
        countText();
        apply(nx);
        try { GM_setValue('mes_site_fold', nx); } catch (e) {}
      });
      return el('div', { class: 'mes-fold' }, [head, body]);
    }`, 'foldfn');

  // 2) 把「当前站点 / 白名单 / 黑名单」三行包进折叠区
  rep(`      el('div', { class: 'mes-row' }, [
        el('div', { class: 'mes-row-t', text: L('当前站点', 'Current site', 'Site actuel') }, el('small', {`,
`      siteFoldWrap([
      el('div', { class: 'mes-row' }, [
        el('div', { class: 'mes-row-t', text: L('当前站点', 'Current site', 'Site actuel') }, el('small', {`, 'row-open');

  rep(`        el('div', { class: 'mes-blk' }, [siteBlArea])
      ]),`, `        el('div', { class: 'mes-blk' }, [siteBlArea])
      ])
      ]),`, 'row-close');

  // 3) CSS
  rep(`'.mes-site-state{font-size:12px;line-height:1.7;color:#8a93a4;word-break:break-all}',`,
`'.mes-site-state{font-size:12px;line-height:1.7;color:#8a93a4;word-break:break-all}',
  '.mes-fold{margin:6px 0 2px}',
  '.mes-fold-head{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid rgba(255,255,255,.14);border-radius:8px;cursor:pointer;user-select:none;font-size:13px;color:#d7dde8}',
  '.mes-fold-head:hover{border-color:rgba(255,255,255,.28)}',
  '.mes-fold-arw{flex:none;opacity:.85;font-size:11px}',
  '.mes-fold-cnt{flex:1;min-width:0;text-align:right;opacity:.6;font-weight:400;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.mes-fold-body{margin-top:6px}',`, 'css');

  fs.writeFileSync(f.p, s, 'utf8');
  console.log('OK', f.p.split('/').pop(), n, 'edits; bytes', before, '->', s.length);
}
