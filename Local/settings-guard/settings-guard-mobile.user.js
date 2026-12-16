// ==UserScript==
// @name         站点设置守护（手机版）
// @name:en      Site Settings Guard (Mobile)
// @namespace    local.edge-userscripts/settings-guard
// @version      12.3.0.0.0
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-16 12.3.0.0.0 菜单收纳：插件菜单只留「⚙️ 工具面板」和名单项（本站加入/移出黑白名单），其余功能与「打开设置」入口全部搬进可拖动、可关闭的悬浮面板；面板按「设置 / 操作」分区，每行直接复用原菜单项的函数，脚本逻辑不变
// @changelog   2026-12-16 12.2.0.0.0 新增「备份」页：名单（白/黑）+ 规则（storage/cookie/ui）可导出为 JSON（本页 / 全部站点）、可复制到剪贴板、可从文本或文件导入并按站点合并（同项以文件为准）；支持「另存到 OneDrive 文件夹」走网盘客户端同步；新增站点索引，导出全部时按它遍历
// @changelog   2026-12-16 12.1.0.0.0 新增自定义黑白名单（参照剧集/字幕做法）：白黑互斥、按子域匹配、只在顶层注册三条菜单；内置默认白名单自动启用国内外主流视频站与小众站，名单页可增删、可一键全站启用（*）；黑名单键 gt_hosts_bl 与剧集/字幕/手势脚本共用，原「停用本站」自动并入黑名单
// @changelog   2026-12-16 12.0.0.0.0 首个版本：storage/cookie 写入拦截（保持/强制/仅观察三档）+ 可见控件回纠正 + 快照 diff 自动识别设置项并打分；规则按主域共享、同站主站与播放器 iframe 共用一份；底部抽屉面板、大号控件；记录窗口 1/3/5 分钟可选，到点只提醒不清数据
// @description  手机/平板触摸优化版：底部抽屉面板、大号控件。让站点设置项（清晰度、弹幕、倍速、自动连播等）在刷新后不被默认值覆盖：拦截 localStorage/sessionStorage/cookie 写入（保持/强制/仅观察三档）、对可见选项做回纠正、快照 diff 自动识别设置项并打分、规则按主域共享且兼容 iframe；内置国内外主流视频站白名单，黑白名单管理。
// @description:en Mobile build: bottom-sheet panel with large touch targets. Same per-site settings guard — storage/cookie write protection in three modes, UI re-apply, snapshot-diff auto-detection, per-domain rules and iframe support. Ships a built-in whitelist of major video sites plus custom black/white lists.
// @author       Jackson Smith
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230c1222%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231a2338%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22a%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322d3ee%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23a78bfa%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%224%22%20width%3D%2256%22%20height%3D%2256%22%20rx%3D%2212%22%20fill%3D%22none%22%20stroke%3D%22url(%23a)%22%20stroke-width%3D%222.5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%229.5%22%20fill%3D%22none%22%20stroke%3D%22url(%23a)%22%20stroke-width%3D%223%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%223%22%20fill%3D%22%2367e8f9%22%2F%3E%3Cpath%20d%3D%22M32%2012.5v6M32%2039.5v6M15.5%2029h6M42.5%2029h6%22%20stroke%3D%22%2367e8f9%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M20%2022l4%204M44%2022l-4%204M20%2036l4-4M44%2036l-4-4%22%20stroke%3D%22%23a78bfa%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.85%22%2F%3E%3Ctext%20x%3D%2232%22%20y%3D%2257%22%20text-anchor%3D%22middle%22%20font-size%3D%228.5%22%20font-weight%3D%22700%22%20fill%3D%22%23a8b6d4%22%20font-family%3D%22system-ui%2Csans-serif%22%3ESETTINGS%3C%2Ftext%3E%3C%2Fsvg%3E
// @match        *://*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        unsafeWindow
// 执行时机：本脚本必须在站点初始化写入默认值之前装好拦截，故用 document-start（视觉类脚本用 document-body 是排版需要，这里不适用）。
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/settings-guard/settings-guard-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/settings-guard/settings-guard-mobile.user.js
// 发布版：上面两条指向本仓库手机直链（raw），管理器可自动更新到新版本
// @exclude      *://localhost/*
// @exclude      *://127.0.0.1/*
// @exclude      *://*.local/*
// @exclude      file:///*
// @exclude      *://*.95516.com/*
// @exclude      *://*.abchina.com/*
// @exclude      *://*.alipay.com/*
// @exclude      *://*.alipay.net/*
// @exclude      *://*.bankcomm.com/*
// @exclude      *://*.boc.cn/*
// @exclude      *://*.ccb.com/*
// @exclude      *://*.cebbank.com/*
// @exclude      *://*.citicbank.com/*
// @exclude      *://*.cmbc.com.cn/*
// @exclude      *://*.cmbchina.com/*
// @exclude      *://*.icbc.com.cn/*
// @exclude      *://*.paypal.com/*
// @exclude      *://*.psbc.com/*
// @exclude      *://*.spdb.com.cn/*
// @exclude      *://*.stripe.com/*
// @exclude      *://*.tenpay.com/*
// @exclude      *://*.unionpay.com/*
// @exclude      *://checkout.stripe.com/*
// @exclude      *://pay.weixin.qq.com/*
// @exclude      *://account.xiaomi.com/*
// @exclude      *://accounts.google.com/*
// @exclude      *://id.apple.com/*
// @exclude      *://login.live.com/*
// @exclude      *://login.microsoftonline.com/*
// @exclude      *://login.taobao.com/*
// @exclude      *://passport.baidu.com/*
// @exclude      *://passport.jd.com/*
// @exclude      *://*.gmail.com/*
// @exclude      *://*.mail.163.com/*
// @exclude      *://*.outlook.com/*
// @exclude      *://mail.google.com/*
// @exclude      *://outlook.live.com/*
// @exclude      *://*.dingtalk.com/*
// @exclude      *://*.feishu.cn/*
// @exclude      *://*.larksuite.com/*
// @exclude      *://*.notion.so/*
// @exclude      *://*.office.com/*
// @exclude      *://*.office365.com/*
// @exclude      *://*.gov.cn/*
// @exclude      *://*.arkoselabs.com/*
// @exclude      *://*.awswaf.com/*
// @exclude      *://*.bing.com/challenge/*
// @exclude      *://*.bing.com/turing/*
// @exclude      *://*.dun.163.com/*
// @exclude      *://*.funcaptcha.com/*
// @exclude      *://*.geetest.com/*
// @exclude      *://*.google.com/recaptcha/*
// @exclude      *://*.gstatic.com/recaptcha/*
// @exclude      *://*.hcaptcha.com/*
// @exclude      *://*.recaptcha.net/*
// @exclude      *://*.token.awswaf.com/*
// @exclude      *://*.yidun.com/*
// @exclude      *://*/cdn-cgi/challenge-platform/*
// @exclude      *://captcha.gtimg.com/*
// @exclude      *://challenges.cloudflare.com/*
// @exclude      *://t.captcha.qq.com/*
// @exclude      *://wappass.baidu.com/static/captcha/*
// @exclude      *://*.google.com/sorry/*
// ==/UserScript==

/* ===== 移动端工具面板（MP）：把插件菜单收敛成「面板 + 名单项」，其余功能进悬浮面板 =====
   用法：脚本里的 GM_registerMenuCommand(...) 全部改成 MP.reg(...)，GM_unregisterMenuCommand(...) 改成 MP.unreg(...)。
   规则：
   - 标签里带「名单 / 白名单 / 黑名单」的条目必须留在插件菜单里，MP 直接注册到真实菜单；
   - 其余条目不再占用插件菜单，改为面板里的一行按钮（标签含「设置 / 面板 / 配置」的排进「设置」分区）；
   - 真实菜单只多出一项「⚙️ 工具面板」，点它开/关面板；面板可拖动、可关闭，位置与开关状态写 GM 存储。
   面板行直接复用原来菜单项的函数，脚本逻辑一行不动。 */
function __mkMPanel(key, titleText) {
  var ST = 'mp:' + key + ':';
  var entries = [];          // {id, label, fn, realId, inMenu}
  var host = null, shadow = null, listEl = null, secEls = {};
  var seq = 0;

  var realReg = (typeof GM_registerMenuCommand === 'function') ? GM_registerMenuCommand : null;
  var realUnreg = (typeof GM_unregisterMenuCommand === 'function') ? GM_unregisterMenuCommand : null;

  function gget(k, d) {
    try { if (typeof GM_getValue === 'function') { var v = GM_getValue(k, null); if (v !== null && v !== undefined) return v; } } catch (e) {}
    try { var s = localStorage.getItem(k); if (s !== null) return JSON.parse(s); } catch (e) {}
    return d;
  }
  function gset(k, v) {
    try { if (typeof GM_setValue === 'function') { GM_setValue(k, v); return; } } catch (e) {}
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function isMenuBound(label) {
    return /名单|白名单|黑名单/.test(String(label));
  }

  /* ---------- 面板骨架 ---------- */
  function ensurePanel() {
    if (host && document.documentElement.contains(host)) return;
    host = document.createElement('div');
    host.id = 'mpanel-host-' + key;
    host.style.cssText = 'all:initial;position:fixed;z-index:2147483000;left:0;top:0;width:0;height:0;';
    (document.body || document.documentElement).appendChild(host);
    shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

    var style = document.createElement('style');
    style.textContent = [
      ':host{all:initial}',
      '.wrap{position:fixed;left:10px;right:10px;top:calc(12px + env(safe-area-inset-top,0px));',
      'max-width:420px;margin:0 auto;max-height:78vh;display:none;flex-direction:column;',
      'background:rgba(28,30,34,.96);color:#f2f3f5;border:1px solid rgba(255,255,255,.16);',
      'border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.45);overflow:hidden;',
      'font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;}',
      '.wrap.on{display:flex}',
      '.hd{display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(255,255,255,.07);',
      'cursor:move;touch-action:none;user-select:none;-webkit-user-select:none}',
      '.tt{flex:1;font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.x{width:30px;height:30px;line-height:28px;text-align:center;border-radius:8px;',
      'background:rgba(255,255,255,.1);font-size:17px;cursor:pointer}',
      '.bk{display:none;width:30px;height:30px;line-height:28px;text-align:center;border-radius:8px;',
      'background:rgba(255,255,255,.1);font-size:19px;cursor:pointer;margin-right:2px}',
      '.wrap.view .bk{display:block}',
      '.bd iframe{max-width:100%}',
      '.bd{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:8px 10px 12px}',
      '.sec{font-size:12px;color:#9aa4b2;margin:10px 2px 6px}',
      '.row{display:flex;flex-direction:column;gap:2px;width:100%;box-sizing:border-box;margin:0 0 6px;',
      'padding:10px 12px;min-height:44px;justify-content:center;text-align:left;',
      'background:rgba(255,255,255,.08);color:inherit;border:0;border-radius:9px;font:inherit;cursor:pointer}',
      '.row:active{background:rgba(255,255,255,.18)}',
      '.row .lb{font-size:14px}',
      '.row .ht{font-size:11px;color:#9aa4b2}',
      '.empty{padding:14px 4px;color:#9aa4b2;font-size:13px}',
      '.fab{position:fixed;right:12px;bottom:calc(96px + env(safe-area-inset-bottom,0px));width:44px;height:44px;',
      'border-radius:50%;background:rgba(0,0,0,.5);color:#fff;display:none;align-items:center;',
      'justify-content:center;font-size:20px;box-shadow:0 3px 10px rgba(0,0,0,.35);cursor:pointer;',
      'touch-action:manipulation;-webkit-tap-highlight-color:transparent}',
      '.fab.on{display:flex}',
    ].join('');
    shadow.appendChild(style);

    var wrap = document.createElement('div');
    wrap.className = 'wrap';
    var hd = document.createElement('div');
    hd.className = 'hd';
    var bk = document.createElement('div');
    bk.className = 'bk';
    bk.textContent = '‹';
    bk.title = '返回';
    var tt = document.createElement('div');
    tt.className = 'tt';
    tt.textContent = titleText || '工具面板';
    var x = document.createElement('div');
    x.className = 'x';
    x.textContent = '×';
    hd.appendChild(bk); hd.appendChild(tt); hd.appendChild(x);
    var bd = document.createElement('div');
    bd.className = 'bd';
    listEl = bd;
    wrap.appendChild(hd); wrap.appendChild(bd);
    shadow.appendChild(wrap);

    var fab = document.createElement('div');
    fab.className = 'fab';
    fab.textContent = '⚙️';
    shadow.appendChild(fab);

    x.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); close(); });
    bk.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); backToList(); });
    fab.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
    host.__wrap = wrap; host.__fab = fab; host.__tt = tt; host.__bk = bk;

    // 拖动：只认标题栏，松手写回位置
    var drag = null;
    function onDown(e) {
      var p = e.touches ? e.touches[0] : e;
      var r = wrap.getBoundingClientRect();
      drag = { dx: p.clientX - r.left, dy: p.clientY - r.top, moved: false };
      wrap.style.left = r.left + 'px';
      wrap.style.top = r.top + 'px';
      wrap.style.right = 'auto';
      wrap.style.margin = '0';
      if (e.cancelable) e.preventDefault();
    }
    function onMove(e) {
      if (!drag) return;
      var p = e.touches ? e.touches[0] : e;
      var w = wrap.offsetWidth, h = wrap.offsetHeight;
      var l = Math.max(4, Math.min(p.clientX - drag.dx, innerWidth - w - 4));
      var t = Math.max(4, Math.min(p.clientY - drag.dy, innerHeight - h - 4));
      wrap.style.left = l + 'px';
      wrap.style.top = t + 'px';
      drag.moved = true;
      if (e.cancelable) e.preventDefault();
    }
    function onUp() {
      if (!drag) return;
      if (drag.moved) gset(ST + 'pos', { left: parseFloat(wrap.style.left) || 0, top: parseFloat(wrap.style.top) || 0 });
      drag = null;
    }
    hd.addEventListener('mousedown', onDown);
    hd.addEventListener('touchstart', onDown, { passive: false });
    document.addEventListener('mousemove', onMove, true);
    document.addEventListener('touchmove', onMove, { capture: true, passive: false });
    document.addEventListener('mouseup', onUp, true);
    document.addEventListener('touchend', onUp, true);

    applyPos();
  }

  function applyPos() {
    if (!host) return;
    var wrap = host.__wrap;
    if (!wrap) return;
    var pos = gget(ST + 'pos', null);
    if (pos && typeof pos.left === 'number' && typeof pos.top === 'number') {
      wrap.style.left = Math.max(4, pos.left) + 'px';
      wrap.style.top = Math.max(4, pos.top) + 'px';
      wrap.style.right = 'auto';
      wrap.style.margin = '0';
    }
  }

  /* ---------- 渲染 ---------- */
  function render() {
    if (!host || !listEl) return;
    while (listEl.firstChild) listEl.removeChild(listEl.firstChild);
    var groups = [{ name: '设置', re: /设置|面板|配置|选项/ }, { name: '操作', re: null }];
    var shown = 0;
    for (var g = 0; g < groups.length; g++) {
      var rows = [];
      for (var i = 0; i < entries.length; i++) {
        var e = entries[i];
        if (e.inMenu) continue;                       // 留在菜单里的名单项不重复进面板
        var hit = groups[g].re ? groups[g].re.test(e.label) : !groups[0].re.test(e.label);
        if (hit) rows.push(e);
      }
      if (!rows.length) continue;
      var sec = document.createElement('div');
      sec.className = 'sec';
      sec.textContent = groups[g].name;
      listEl.appendChild(sec);
      for (var j = 0; j < rows.length; j++) {
        listEl.appendChild(makeRow(rows[j]));
        shown++;
      }
    }
    if (!shown) {
      var em = document.createElement('div');
      em.className = 'empty';
      em.textContent = '这个脚本没有需要放进面板的功能';
      listEl.appendChild(em);
    }
  }

  function makeRow(e) {
    var b = document.createElement('button');
    b.className = 'row';
    b.type = 'button';
    var raw = String(e.label).trim();
    var main = raw, hint = '';
    var m = raw.match(/^(.*?)[：:]\s*(\S[^：:]{0,24})$/);
    if (m) { main = m[1].trim() || raw; hint = m[2].trim(); }
    var lb = document.createElement('span');
    lb.className = 'lb';
    lb.textContent = main;
    b.appendChild(lb);
    // 标签里的状态尾巴（如「切换本站接管状态：已接管」）单独一行显示，便于看状态
    if (hint) {
      var ht = document.createElement('span');
      ht.className = 'ht';
      ht.textContent = hint;
      b.appendChild(ht);
    }
    b.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      Promise.resolve().then(function () { return e.fn(); }).catch(function (err) { try { console.warn('[MP]', e.label, err); } catch (_) {} });
      setTimeout(render, 60);                        // 动作可能改了状态文案，稍后刷新
    });
    return b;
  }

  /* ---------- 内嵌视图：把脚本自己的设置面板整块搬进本面板 ---------- */
  var viewEl = null;

  /** 把外部面板元素挂进面板主体（重置定位/尺寸/边框，隐藏它自己的标题与关闭键） */
  function view(title, el, opts) {
    ensurePanel();
    if (!el) return false;
    opts = opts || {};
    try {
      (opts.hide || []).forEach(function (sel) {
        var nodes = el.querySelectorAll(sel);
        for (var i = 0; i < nodes.length; i++) nodes[i].style.setProperty('display', 'none', 'important');
      });
      [['position', 'static'], ['max-height', 'none'], ['min-height', '0'], ['height', 'auto'],
       ['width', '100%'], ['max-width', '100%'], ['min-width', '0'], ['margin', '0'],
       ['border', '0'], ['border-radius', '0'], ['box-shadow', 'none'], ['background', 'transparent'],
       ['color', 'inherit'], ['z-index', 'auto'], ['overflow', 'visible'], ['display', 'block'],
       ['left', 'auto'], ['right', 'auto'], ['top', 'auto'], ['bottom', 'auto'], ['inset', 'auto'],
       ['transform', 'none'], ['backdrop-filter', 'none'], ['flex', 'none']
      ].forEach(function (p) { try { el.style.setProperty(p[0], p[1], 'important'); } catch (e) {} });
      while (listEl.firstChild) listEl.removeChild(listEl.firstChild);
      listEl.appendChild(el);
    } catch (e) {
      try { console.warn('[MP] view', e); } catch (_) {}
      return false;
    }
    viewEl = el;
    host.__tt.textContent = title || '设置';
    host.__wrap.classList.add('view', 'on');
    host.__fab.classList.remove('on');
    gset(ST + 'on', true);
    return true;
  }

  function backToList() {
    viewEl = null;
    if (host && host.__tt) host.__tt.textContent = titleText || '工具面板';
    if (host && host.__wrap) host.__wrap.classList.remove('view');
    render();
  }

  /* ---------- 开关 ---------- */
  function open() {
    ensurePanel();
    render();
    host.__wrap.classList.add('on');
    host.__fab.classList.remove('on');
    gset(ST + 'on', true);
  }
  function close() {
    if (host) { host.__wrap.classList.remove('on'); }
    gset(ST + 'on', false);
    if (viewEl) backToList();
  }
  function toggle() {
    if (host && host.__wrap.classList.contains('on')) close(); else open();
  }

  /* ---------- 菜单接管 ---------- */
  function reg(label, fn) {
    var id = 'mp' + (++seq);
    var inMenu = isMenuBound(label);
    var realId = null;
    if (inMenu && realReg) {
      try { realId = realReg(label, fn); } catch (e) { try { realId = realReg(label, fn, ''); } catch (e2) {} }
    }
    entries.push({ id: id, label: String(label), fn: fn, realId: realId, inMenu: inMenu });
    if (host && host.__wrap && host.__wrap.classList.contains('on')) render();
    return id;
  }

  function unreg(id) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].id !== id) continue;
      var e = entries[i];
      if (e.realId !== null && realUnreg) { try { realUnreg(e.realId); } catch (_) {} }
      entries.splice(i, 1);
      if (host && host.__wrap && host.__wrap.classList.contains('on')) render();
      return true;
    }
    return false;
  }

  // 真实菜单里的唯一入口：「⚙️ 工具面板」
  if (realReg) {
    try { realReg('⚙️ 工具面板', function () { toggle(); }); } catch (e) {}
  }

  var api = {
    reg: reg, unreg: unreg, open: open, close: close, toggle: toggle, render: render,
    view: view, back: backToList, isView: function () { return !!viewEl; },
    list: function () { return entries.slice(); },
    hasMenu: !!realReg
  };

  // 没有插件菜单可用时给个悬浮入口，保证面板还能打开（有菜单就不加，避免遮挡页面）
  if (!realReg) {
    var boot = function () {
      ensurePanel();
      host.__fab.classList.add('on');
      if (gget(ST + 'on', false)) open();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
    else boot();
  } else if (gget(ST + 'on', false)) {
    var boot2 = function () { open(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot2, { once: true });
    else boot2();
  }

  return api;
}

var MP = __mkMPanel('setguard', '设置守护面板');


(function () {
  'use strict';

  /* ===================== 基础 ===================== */

  const IS_MOBILE = true;
  const W = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
  const SEP = '\u0001';

  const IS_TOP = (function () { try { return window.top === window.self; } catch (e) { return false; } })();
  const RAW_HOST = (location.hostname || '').toLowerCase();
  const HOST = RAW_HOST.replace(/^www\./, '');

  const MULTI_SUFFIX = [
    'com.cn', 'net.cn', 'org.cn', 'gov.cn', 'edu.cn',
    'com.hk', 'com.tw', 'com.mo', 'co.jp', 'co.uk',
    'com.au', 'com.kr', 'com.sg', 'co.nz', 'com.br'
  ];

  function baseDomain(host) {
    if (!host) return '';
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return host;
    if (host.indexOf('.') === -1) return host;
    const p = host.split('.');
    if (p.length <= 2) return host;
    const last2 = p.slice(-2).join('.');
    if (MULTI_SUFFIX.indexOf(last2) !== -1) return p.slice(-3).join('.');
    return last2;
  }

  const SITE = baseDomain(HOST) || HOST || 'unknown';
  const K_RULES = 'sg:rules:' + SITE;
  const K_WIN = 'sg:window';
  const K_POS = 'sg:pos:' + SITE;
  const K_OLD = 'kms:rules:' + SITE;    // 早期原型版本留下的键，读一次做迁移
  const K_WL = 'sg.hosts.wl';           // 本脚本自己的白名单
  const K_BL = 'gt_hosts_bl';           // 与剧集 / 字幕 / 手势三套脚本共用的黑名单
  const K_LEGACY_OFF = 'sg:off';        // 旧版「停用本站」，启动时并入黑名单
  const K_SITES = 'sg.sites';           // 有规则的站点索引，导出「全部」时按它遍历

  /* 内置默认白名单：国内外主流视频站 + 小众站，命中即启用，不需要手动维护。
     条目写裸域即可，匹配时自动包含子域（m.iyf.tv 命中 iyf.tv）。 */
  const DEFAULT_WL = [
    // —— 国内 ——
    'bilibili.com', 'b23.tv', 'acfun.cn',
    'iqiyi.com', 'iq.com', 'youku.com', 'v.qq.com', 'film.qq.com',
    'mgtv.com', 'sohu.com', 'tv.sohu.com', 'le.com', '1905.com', 'pptv.com',
    'douyin.com', 'iesdouyin.com', 'ixigua.com', 'kuaishou.com', 'haokan.baidu.com',
    'miguvideo.com', 'wasu.tv', 'cntv.cn', 'cctv.com', 'yangshipin.cn',
    // —— 海外 ——
    'youtube.com', 'youtu.be', 'netflix.com', 'disneyplus.com', 'hulu.com',
    'primevideo.com', 'max.com', 'hbomax.com', 'peacocktv.com', 'paramountplus.com',
    'twitch.tv', 'vimeo.com', 'dailymotion.com', 'crunchyroll.com',
    'niconico.jp', 'nicovideo.jp', 'abema.tv', 'viki.com', 'wetv.vip', 'bilibili.tv',
    'ted.com', 'weverse.io',
    // —— 小众（按需补充）——
    'olevod.com', 'iyf.tv', 'huaren.live', 'kubb.tv', 'szctv.com', 'ondemandchina.com'
  ];

  const WIN_OPTS = [60000, 180000, 300000];

  function normHost(v) {
    return String(v || '').trim().toLowerCase()
      .replace(/^[a-z]+:\/\//, '')
      .replace(/^www\./, '')
      .replace(/[\/?#].*$/, '')
      .replace(/^\*\./, '')
      .replace(/:\d+$/, '');
  }

  function jget(key, dflt) {
    try {
      const raw = GM_getValue(key, '');
      if (!raw) return dflt;
      const v = JSON.parse(raw);
      return (v === null || v === undefined) ? dflt : v;
    } catch (e) { return dflt; }
  }

  function jset(key, val) {
    try { GM_setValue(key, JSON.stringify(val)); } catch (e) {}
  }

  /* 名单读写：GM 存储 + localStorage 双写。双写是为了让电脑版/手机版两个独立脚本
     （油猴按脚本隔离 GM 存储）在同一域名下读到同一份名单。 */
  function readList(key) {
    let raw = null;
    try { raw = GM_getValue(key, ''); } catch (e) {}
    if (!raw) { try { raw = localStorage.getItem(key); } catch (e) {} }
    let arr = [];
    if (Array.isArray(raw)) arr = raw;
    else if (typeof raw === 'string' && raw.trim()) {
      try {
        const j = JSON.parse(raw);
        arr = Array.isArray(j) ? j : [];
      } catch (e) { arr = raw.split(/[\r\n,;\s]+/); }
    }
    return arr.map(normHost).filter(Boolean)
      .filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
  }

  function writeList(key, arr) {
    const list = (arr || []).map(normHost).filter(Boolean)
      .filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
    const data = JSON.stringify(list);
    try { GM_setValue(key, data); } catch (e) {}
    const prev = bypass;
    bypass = true;
    try { localStorage.setItem(key, data); } catch (e) {} finally { bypass = prev; }
    return list;
  }

  function listHas(list, host) {
    const h = normHost(host || HOST);
    if (!h) return false;
    if (list.indexOf('*') !== -1) return true;
    return list.some(function (e) { return h === e || h.slice(-(e.length + 1)) === ('.' + e); });
  }

  function wlCustom() { return readList(K_WL); }
  function blCustom() { return readList(K_BL); }
  function inBuiltinWl(h) { return listHas(DEFAULT_WL, h); }
  function inCustomWl(h) { return listHas(wlCustom(), h); }
  function inBl(h) { return listHas(blCustom(), h); }
  function wlAdd(h) { writeList(K_WL, wlCustom().concat([normHost(h)])); }
  function wlDrop(h) { const n = normHost(h); writeList(K_WL, wlCustom().filter(function (x) { return x !== n; })); }
  function blAdd(h) { writeList(K_BL, blCustom().concat([normHost(h)])); }
  function blDrop(h) { const n = normHost(h); writeList(K_BL, blCustom().filter(function (x) { return x !== n; })); }

  function enabled() {
    const h = normHost(HOST);
    if (!h) return false;
    if (inBl(h)) return false;
    return inCustomWl(h) || inBuiltinWl(h);
  }

  function stateInfo() {
    const h = normHost(HOST);
    if (inBl(h)) return { t: '黑名单', d: '整页不启用，脚本不装任何拦截', cls: 'low' };
    if (inCustomWl(h)) return { t: '白名单（自定义）', d: '已启用', cls: 'hi' };
    if (inBuiltinWl(h)) return { t: '白名单（内置默认）', d: '已启用', cls: 'hi' };
    return { t: '未列入', d: '不启用，可从下方一键加入白名单', cls: 'mid' };
  }

  const state = {
    cfg: null,
    rec: null,
    cands: [],
    tab: 'rules',
    ui: null,
    toastTimer: null,
    recTimer: null
  };

  let WIN_MS = Number(GM_getValue(K_WIN, 60000));
  if (!WIN_MS || WIN_OPTS.indexOf(WIN_MS) === -1) WIN_MS = 60000;

  function offListMigrate() {
    const old = jget(K_LEGACY_OFF, []);
    if (Array.isArray(old) && old.length) {
      writeList(K_BL, blCustom().concat(old));
      jset(K_LEGACY_OFF, []);
    }
  }

  /* ===================== 规则存取 ===================== */

  function normalize(cfg) {
    const o = (cfg && typeof cfg === 'object') ? cfg : {};
    o.storage = Array.isArray(o.storage) ? o.storage.filter(function (x) { return x && x.key; }) : [];
    o.cookie = Array.isArray(o.cookie) ? o.cookie.filter(function (x) { return x && x.name; }) : [];
    o.ui = Array.isArray(o.ui) ? o.ui.filter(function (x) { return x && x.check && x.click; }) : [];
    return o;
  }

  function loadCfg() {
    let cfg = jget(K_RULES, null);
    if (!cfg) {
      const old = jget(K_OLD, null);
      if (old) { cfg = old; jset(K_RULES, cfg); }
    }
    return normalize(cfg);
  }

  function saveCfg() {
    jset(K_RULES, state.cfg);
    touchSiteIndex();
    rebuildMaps();
    applyStorage();
    applyCookie();
  }

  function readSiteIndex() {
    const a = jget(K_SITES, []);
    return Array.isArray(a) ? a.filter(Boolean) : [];
  }

  function touchSiteIndex() {
    const list = readSiteIndex();
    const n = (state.cfg.storage || []).length + (state.cfg.cookie || []).length + (state.cfg.ui || []).length;
    if (!n) return;
    if (list.indexOf(SITE) === -1) {
      list.push(SITE);
      jset(K_SITES, list.sort());
    }
  }

  const storageMap = new Map();
  const cookieMap = new Map();

  function rebuildMaps() {
    storageMap.clear();
    cookieMap.clear();
    (state.cfg.storage || []).forEach(function (it) {
      const scope = it.scope === 'session' ? 'sessionStorage' : 'localStorage';
      storageMap.set(scope + SEP + it.key, it);
    });
    (state.cfg.cookie || []).forEach(function (it) { cookieMap.set(it.name, it); });
  }

  /* ===================== 存储工具 ===================== */

  function storeOf(name) { try { return W[name]; } catch (e) { return null; } }

  function scopeOf(store) {
    try { return store === W.sessionStorage ? 'sessionStorage' : 'localStorage'; }
    catch (e) { return 'localStorage'; }
  }

  function targetOf(scope) { return storeOf(scope === 'sessionStorage' ? 'sessionStorage' : 'localStorage'); }

  function snapshotStorage() {
    const out = {};
    ['localStorage', 'sessionStorage'].forEach(function (name) {
      const store = storeOf(name);
      if (!store) return;
      try {
        for (let i = 0; i < store.length; i++) {
          const k = store.key(i);
          if (k == null) continue;
          out[name + SEP + k] = store.getItem(k);
        }
      } catch (e) {}
    });
    return out;
  }

  function snapshotCookie() {
    const out = {};
    try {
      String(W.document.cookie || '').split(';').forEach(function (p) {
        const i = p.indexOf('=');
        if (i < 0) return;
        const k = p.slice(0, i).trim();
        if (k) out[k] = p.slice(i + 1).trim();
      });
    } catch (e) {}
    return out;
  }

  /* ===================== 守护一：storage ===================== */

  let bypass = false;

  function applyStorage(only) {
    bypass = true;
    try {
      storageMap.forEach(function (rule, id) {
        const i = id.indexOf(SEP);
        const scope = id.slice(0, i);
        const key = id.slice(i + 1);
        if (rule.mode === 'passive') return;
        const store = targetOf(scope);
        if (!store) return;
        if (only && store !== only) return;
        try { store.setItem(key, rule.value); } catch (e) {}
      });
    } finally { bypass = false; }
  }

  function installStorageGuard() {
    let proto = null;
    try { proto = W.Storage && W.Storage.prototype; } catch (e) { proto = null; }
    if (!proto || !proto.setItem || proto.setItem.__sg) return;

    const rawSet = proto.setItem;
    const rawRemove = proto.removeItem;
    const rawClear = proto.clear;

    const setItem = function (key, value) {
      if (bypass) return rawSet.call(this, key, value);
      const k = String(key);
      const scope = scopeOf(this);
      const rule = storageMap.get(scope + SEP + k);
      if (rule && rule.mode !== 'passive') {
        if (rule.mode === 'force') return rawSet.call(this, k, rule.value);
        return undefined;
      }
      noteWrite('storage', scope, k, value);
      return rawSet.call(this, key, value);
    };
    setItem.__sg = true;

    const removeItem = function (key) {
      if (!bypass && storageMap.has(scopeOf(this) + SEP + String(key))) return undefined;
      return rawRemove.call(this, key);
    };
    removeItem.__sg = true;

    const clear = function () {
      const r = rawClear.call(this);
      if (!bypass) applyStorage(this);
      return r;
    };
    clear.__sg = true;

    try {
      proto.setItem = setItem;
      proto.removeItem = removeItem;
      proto.clear = clear;
    } catch (e) { console.warn('[SG] storage 拦截安装失败：', e); }
  }

  /* ===================== 守护二：cookie ===================== */

  function buildCookie(rule) {
    let s = rule.name + '=' + rule.value + '; path=' + (rule.path || '/');
    if (rule.days) s += '; expires=' + new Date(Date.now() + rule.days * 864e5).toUTCString();
    if (rule.domain) s += '; domain=' + rule.domain;
    if (rule.sameSite) s += '; SameSite=' + rule.sameSite;
    return s;
  }

  function cookieAccessor() {
    try { return Object.getOwnPropertyDescriptor(W.Document.prototype, 'cookie'); }
    catch (e) { return null; }
  }

  function applyCookie() {
    if (!cookieMap.size) return;
    const acc = cookieAccessor();
    bypass = true;
    try {
      cookieMap.forEach(function (rule) {
        if (rule.mode === 'passive') return;
        try {
          if (acc && acc.set) acc.set.call(W.document, buildCookie(rule));
          else W.document.cookie = buildCookie(rule);
        } catch (e) {}
      });
    } finally { bypass = false; }
  }

  function installCookieGuard() {
    const acc = cookieAccessor();
    if (!acc || !acc.set || acc.set.__sg) return;
    const rawSet = acc.set;
    const rawGet = acc.get;

    const setter = function (val) {
      if (bypass) return rawSet.call(this, val);
      const name = String(val).split('=')[0].trim();
      const rule = cookieMap.get(name);
      if (rule && rule.mode !== 'passive') {
        if (rule.mode === 'force') return rawSet.call(this, buildCookie(rule));
        return undefined;
      }
      noteWrite('cookie', '-', name, String(val).slice(0, 200));
      return rawSet.call(this, val);
    };
    setter.__sg = true;

    try {
      Object.defineProperty(W.Document.prototype, 'cookie', {
        configurable: true,
        enumerable: acc.enumerable,
        get: rawGet,
        set: setter
      });
    } catch (e) { console.warn('[SG] cookie 拦截安装失败：', e); }
  }

  /* ===================== 守护三：界面回纠正 ===================== */

  function installUIGuard() {
    const list = state.cfg.ui || [];
    if (!list.length) return;

    const last = new WeakMap();

    function tick() {
      const now = Date.now();
      list.forEach(function (it) {
        try {
          if (it.url && !new RegExp(it.url).test(location.href)) return;
          const probe = document.querySelector(it.check);
          if (!probe) return;

          const text = ((it.attr ? probe.getAttribute(it.attr) : probe.textContent) || '').trim();
          let ok = true;
          if (it.expect) ok = text.indexOf(it.expect) !== -1;
          else if (it.expectNot) ok = text.indexOf(it.expectNot) === -1;
          if (ok) return;

          if (now - (last.get(it) || 0) < (it.cooldown || 2000)) return;
          const target = document.querySelector(it.click);
          if (!target) return;

          last.set(it, now);
          target.click();
        } catch (e) {}
      });
    }

    function start() { tick(); setInterval(tick, 1500); }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
  }

  /* ===================== 记录与打分 ===================== */

  function noteWrite(type, scope, key, value) {
    if (!state.rec) return;
    if (key === K_WL || key === K_BL || key === K_LEGACY_OFF) return;  // 脚本自己的名单键，不算站点设置
    const id = type + SEP + scope + SEP + key;
    const c = state.rec.counts[id] || (state.rec.counts[id] = { count: 0, vals: [] });
    c.count++;
    const v = String(value).slice(0, 200);
    if (c.vals.indexOf(v) === -1 && c.vals.length < 12) c.vals.push(v);
  }

  const HINT_SETTING = /(quality|definition|resolution|clarity|volume|mute|speed|rate|playback|danmaku|danmu|barrage|subtitle|caption|autoplay|auto_?play|theme|dark|lang|locale|font|zoom|layout|filter|sort|order|mode|pref|setting|config|option)/i;
  const HINT_NOISE = /(timestamp|_ts\b|nonce|rand|random|cache|token|sign|trace|uuid|guid|\bseq\b|progress|\bcur\b|currentTime|lastTime|view|browse|history|\bver\b|version|build|debug|_t\b)/i;

  function looksNoisyValue(v) {
    if (typeof v !== 'string') return false;
    if (v.length > 120) return true;
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}/i.test(v)) return true;
    if (/^[0-9a-f]{24,}$/i.test(v)) return true;
    if (/^\d{10,}$/.test(v)) return true;
    if (/\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(v)) return true;
    if (/^[A-Za-z0-9+/=]{80,}$/.test(v)) return true;
    return false;
  }

  function scoreCandidate(c) {
    let s = 0;
    const why = [];

    if (c.changedFromBaseline) { s += 4; why.push('值相对记录前确实变了'); }
    else { s += 1; why.push('记录期间新出现'); }

    if (HINT_SETTING.test(c.key)) { s += 2; why.push('key 名像设置项'); }
    if (HINT_NOISE.test(c.key)) { s -= 2; why.push('key 名像运行态数据'); }

    if (c.distinct >= 2 && c.distinct <= 6) { s += 2; why.push('取值 ' + c.distinct + ' 种，像枚举'); }
    else if (c.distinct > 6) { s -= 1; why.push('取值 ' + c.distinct + ' 种，过于发散'); }

    if (c.count >= 1 && c.count <= 10) s += 1;
    else if (c.count > 20) { s -= 3; why.push('写入 ' + c.count + ' 次，像进度/心跳'); }

    if (looksNoisyValue(c.value)) { s -= 4; why.push('值像 UUID/时间戳/缓存'); }
    if (typeof c.value === 'string' && c.value.length > 0 && c.value.length <= 40) s += 1;

    return { score: s, why: why };
  }

  function levelOf(score) {
    if (score >= 7) return { t: '高', c: 'hi' };
    if (score >= 4) return { t: '中', c: 'mid' };
    return { t: '低', c: 'low' };
  }

  function startRecord() {
    stopRecordTimer();
    state.rec = {
      startedAt: Date.now(),
      deadline: Date.now() + WIN_MS,
      baseline: { storage: snapshotStorage(), cookie: snapshotCookie() },
      counts: {}
    };
    state.cands = [];
    renderPanel();
    stopRecordTimer();
    if (state.ui) {
      state.ui.recTimer = setInterval(function () { paintRecTime(); }, 500);
    }
  }

  function stopRecordTimer() {
    if (state.ui && state.ui.recTimer) { clearInterval(state.ui.recTimer); state.ui.recTimer = null; }
  }

  function cancelRecord() {
    stopRecordTimer();
    state.rec = null;
    state.cands = [];
    renderPanel();
  }

  function analyzeRecord() {
    if (!state.rec) return [];
    const nowStore = snapshotStorage();
    const nowCookie = snapshotCookie();
    const baseStore = state.rec.baseline.storage;
    const baseCookie = state.rec.baseline.cookie;
    const out = [];

    Object.keys(nowStore).forEach(function (id) {
      const value = nowStore[id];
      const before = baseStore[id];
      if (before === value) return;

      const i = id.indexOf(SEP);
      const scope = id.slice(0, i);
      const key = id.slice(i + 1);
      const meta = state.rec.counts['storage' + SEP + scope + SEP + key] || { count: 0, vals: [String(value)] };

      const c = {
        type: 'storage',
        scope: scope === 'sessionStorage' ? 'session' : 'local',
        key: key,
        value: value,
        changedFromBaseline: before !== undefined,
        distinct: Math.max(meta.vals.length, 1),
        count: meta.count
      };
      const sc = scoreCandidate(c);
      c.score = sc.score;
      c.why = sc.why;
      c.pick = c.score >= 4;
      out.push(c);
    });

    Object.keys(nowCookie).forEach(function (name) {
      const value = nowCookie[name];
      const before = baseCookie[name];
      if (before === value) return;

      const meta = state.rec.counts['cookie' + SEP + '-' + SEP + name] || { count: 0, vals: [String(value)] };
      const c = {
        type: 'cookie',
        scope: '-',
        key: name,
        value: value,
        changedFromBaseline: before !== undefined,
        distinct: Math.max(meta.vals.length, 1),
        count: meta.count
      };
      const sc = scoreCandidate(c);
      c.score = sc.score;
      c.why = sc.why;
      c.pick = c.score >= 4;
      out.push(c);
    });

    out.sort(function (a, b) { return b.score - a.score; });
    return out;
  }

  function finishRecord() {
    const list = analyzeRecord();
    stopRecordTimer();
    state.rec = null;
    state.cands = list;
    state.tab = 'record';
    renderPanel();
  }

  function applyCands() {
    let added = 0;
    state.cands.forEach(function (c) {
      if (!c.pick) return;
      if (c.type === 'storage') {
        const idx = state.cfg.storage.findIndex(function (x) {
          return x.key === c.key && (x.scope === 'session' ? 'session' : 'local') === c.scope;
        });
        const item = { scope: c.scope, key: c.key, value: c.value, mode: 'hold' };
        if (idx === -1) state.cfg.storage.push(item); else state.cfg.storage[idx] = item;
      } else {
        const idx = state.cfg.cookie.findIndex(function (x) { return x.name === c.key; });
        const item = { name: c.key, value: c.value, days: 365, mode: 'hold' };
        if (idx === -1) state.cfg.cookie.push(item); else state.cfg.cookie[idx] = item;
      }
      added++;
    });
    saveCfg();
    state.cands = [];
    state.tab = 'rules';
    renderPanel();
    toast('已写入 ' + added + ' 条规则，刷新页面后完整生效');
  }

  /* ===================== 面板 ===================== */

  const CSS = `
:host{all:initial}
*{box-sizing:border-box;margin:0;padding:0}
.wrap{position:fixed;inset:0;pointer-events:none;z-index:2147483600;
  font:13px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  -webkit-tap-highlight-color:transparent}
.fab{pointer-events:auto;position:fixed;z-index:2147483601;
  width:${IS_MOBILE ? '46px' : '38px'};height:${IS_MOBILE ? '46px' : '38px'};
  border-radius:50%;display:flex;align-items:center;justify-content:center;
  background:linear-gradient(140deg,#22d3ee,#a78bfa);color:#06121f;
  box-shadow:0 6px 22px rgba(34,211,238,.32),0 2px 8px rgba(0,0,0,.4);
  cursor:pointer;user-select:none;touch-action:none;font-weight:800;font-size:${IS_MOBILE ? '18px' : '16px'};
  border:1px solid rgba(255,255,255,.35)}
.fab.off{background:linear-gradient(140deg,#64748b,#94a3b8);box-shadow:0 4px 14px rgba(0,0,0,.35)}
.panel{pointer-events:auto;position:fixed;z-index:2147483602;display:flex;flex-direction:column;
  ${IS_MOBILE
    ? 'left:0;right:0;bottom:0;width:auto;max-height:82vh;border-radius:18px 18px 0 0;padding-bottom:calc(8px + env(safe-area-inset-bottom))'
    : 'right:16px;bottom:16px;width:404px;max-height:74vh;border-radius:14px'};
  background:linear-gradient(180deg,#0c1222 0%,#141c2f 100%);
  color:#e6ecff;border:1px solid rgba(120,180,255,.2);
  box-shadow:0 20px 64px rgba(0,0,0,.6);overflow:hidden}
.hd{display:flex;align-items:center;gap:8px;padding:${IS_MOBILE ? '12px 14px 10px' : '11px 12px 9px'};
  background:linear-gradient(180deg,rgba(34,211,238,.1),transparent);border-bottom:1px solid rgba(120,180,255,.14)}
.title{flex:1;font-size:${IS_MOBILE ? '15px' : '13px'};font-weight:700;color:#eaf3ff;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sub{font-size:11px;color:#7f90b0;font-weight:400;margin-left:6px}
.x{width:${IS_MOBILE ? '32px' : '26px'};height:${IS_MOBILE ? '32px' : '26px'};border:0;border-radius:8px;
  background:rgba(255,255,255,.07);color:#c8d4ee;font-size:15px;cursor:pointer;line-height:1}
.tabs{display:flex;gap:5px;padding:10px 12px 8px}
.tab{flex:1;text-align:center;padding:${IS_MOBILE ? '10px 2px' : '7px 2px'};border-radius:9px;cursor:pointer;
  background:rgba(255,255,255,.05);color:#93a3c2;font-size:${IS_MOBILE ? '12px' : '11.5px'};font-weight:600;
  white-space:nowrap;border:1px solid transparent;user-select:none}
.tab.on{background:linear-gradient(140deg,rgba(34,211,238,.2),rgba(167,139,250,.2));
  color:#e9f4ff;border-color:rgba(120,180,255,.3)}
.bd{flex:1;overflow-y:auto;padding:2px 12px 12px;overscroll-behavior:contain}
.bd::-webkit-scrollbar{width:6px}
.bd::-webkit-scrollbar-thumb{background:rgba(140,180,255,.22);border-radius:3px}
.sec{font-size:11px;color:#7688a8;margin:12px 0 6px;letter-spacing:.4px;text-transform:uppercase}
.sec:first-child{margin-top:2px}
.row{display:flex;align-items:flex-start;gap:8px;padding:${IS_MOBILE ? '10px' : '8px'};
  border-radius:10px;background:rgba(255,255,255,.045);margin-bottom:6px;
  border:1px solid rgba(120,180,255,.1)}
.row.sel{background:rgba(34,211,238,.09);border-color:rgba(34,211,238,.3)}
.col{flex:1;min-width:0}
.k{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;
  color:#9fe8ff;word-break:break-all;line-height:1.4}
.v{font-size:12px;color:#c3cfe8;word-break:break-all;line-height:1.45;margin-top:2px}
.meta{font-size:11px;color:#7d8fae;margin-top:3px;line-height:1.4}
.chk{width:${IS_MOBILE ? '20px' : '16px'};height:${IS_MOBILE ? '20px' : '16px'};margin-top:2px;
  accent-color:#22d3ee;cursor:pointer;flex:0 0 auto}
.btn{border:0;border-radius:9px;padding:${IS_MOBILE ? '11px 14px' : '8px 11px'};
  background:rgba(255,255,255,.08);color:#dfe9ff;font-size:${IS_MOBILE ? '14px' : '12px'};
  cursor:pointer;font-weight:600;white-space:nowrap}
.btn:active{transform:translateY(1px)}
.btn.pri{background:linear-gradient(140deg,#22d3ee,#818cf8);color:#06121f;font-weight:800}
.btn.gho{background:transparent;border:1px solid rgba(140,180,255,.28);color:#a9bade}
.btn.dan{background:rgba(248,113,113,.16);color:#fca5a5}
.btn.sm{padding:${IS_MOBILE ? '9px 10px' : '5px 8px'};font-size:11px;border-radius:7px}
.btn:disabled{opacity:.45;cursor:default}
.bar{display:flex;gap:8px;margin-top:10px}
.bar .btn{flex:1}
.inp{width:100%;padding:${IS_MOBILE ? '11px 12px' : '8px 10px'};border-radius:9px;
  border:1px solid rgba(140,180,255,.24);background:rgba(4,10,22,.7);color:#e6ecff;
  font-size:${IS_MOBILE ? '14px' : '12px'};font-family:inherit;outline:none}
.inp:focus{border-color:rgba(34,211,238,.6)}
.inp.ta{min-height:96px;resize:vertical;line-height:1.5;word-break:break-all;
  font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}
.field{margin-bottom:7px}
.field label{display:block;font-size:11px;color:#7d8fae;margin-bottom:4px}
.badge{display:inline-block;font-size:10px;padding:1px 6px;border-radius:5px;
  background:rgba(255,255,255,.09);color:#9fb0cc;margin-right:5px;vertical-align:middle}
.badge.hi{background:rgba(34,197,94,.2);color:#86efac}
.badge.mid{background:rgba(250,204,21,.18);color:#fde68a}
.badge.low{background:rgba(148,163,184,.18);color:#a8b6d4}
.empty{text-align:center;color:#7080a0;font-size:12px;padding:22px 10px;line-height:1.7}
.toast{position:absolute;left:12px;right:12px;bottom:12px;padding:9px 12px;border-radius:9px;
  background:rgba(34,197,94,.92);color:#04121a;font-size:12px;font-weight:700;text-align:center;
  opacity:0;transition:opacity .18s;pointer-events:none}
.toast.on{opacity:1}
.hint{font-size:11px;color:#7d8fae;line-height:1.65;margin-top:6px}
.pill{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.kv{display:flex;justify-content:space-between;gap:10px;font-size:12px;padding:6px 0;
  border-bottom:1px dashed rgba(120,180,255,.12)}
.kv b{font-weight:600;color:#c3cfe8}
.warn{background:rgba(250,204,21,.1);border:1px solid rgba(250,204,21,.25);border-radius:9px;
  padding:9px 10px;font-size:11px;color:#fde68a;line-height:1.6;margin-top:8px}
`;

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function toast(msg) {
    const t = state.ui && state.ui.toast;
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  function ensureUI() {
    if (state.ui) return state.ui;
    const root = document.documentElement || document.body;
    if (!root) return null;

    const host = document.createElement('div');
    host.id = 'sg-host';
    host.style.cssText = 'all:initial;position:static';
    const shadow = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = CSS;
    shadow.appendChild(style);

    const wrap = el('div', 'wrap');
    shadow.appendChild(wrap);

    const fab = el('div', 'fab', '设');
    fab.title = '站点设置守护';
    wrap.appendChild(fab);

    const toastEl = el('div', 'toast');
    wrap.appendChild(toastEl);

    root.appendChild(host);

    state.ui = { host: host, shadow: shadow, wrap: wrap, fab: fab, panel: null, toast: toastEl, recTimer: null };

    /* 齿轮拖动 + 位置记忆 */
    const pos = jget(K_POS, null);
    const place = function (x, y) {
      fab.style.left = x + 'px';
      fab.style.top = y + 'px';
      fab.style.right = 'auto';
      fab.style.bottom = 'auto';
    };
    if (pos && typeof pos.x === 'number') {
      place(Math.max(0, Math.min(window.innerWidth - 50, pos.x)), Math.max(0, Math.min(window.innerHeight - 50, pos.y)));
    } else {
      fab.style.right = IS_MOBILE ? '12px' : '18px';
      fab.style.bottom = IS_MOBILE ? 'calc(78px + env(safe-area-inset-bottom))' : '18px';
    }

    let dragging = false, moved = false, sx = 0, sy = 0, ox = 0, oy = 0;

    fab.addEventListener('pointerdown', function (e) {
      dragging = true; moved = false;
      const r = fab.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
      try { fab.setPointerCapture(e.pointerId); } catch (err) {}
    });

    fab.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      if (!moved) return;
      place(
        Math.max(0, Math.min(window.innerWidth - fab.offsetWidth, ox + dx)),
        Math.max(0, Math.min(window.innerHeight - fab.offsetHeight, oy + dy))
      );
    });

    fab.addEventListener('pointerup', function (e) {
      if (!dragging) return;
      dragging = false;
      try { fab.releasePointerCapture(e.pointerId); } catch (err) {}
      if (moved) {
        const r = fab.getBoundingClientRect();
        jset(K_POS, { x: Math.round(r.left), y: Math.round(r.top) });
      } else {
        togglePanel();
      }
    });

    fab.addEventListener('pointercancel', function () { dragging = false; });

    window.addEventListener('resize', function () {
      if (!state.ui || !state.ui.panel) return;
      renderPanel();
    });

    renderFab();
    return state.ui;
  }

  function renderFab() {
    if (!state.ui) return;
    state.ui.fab.classList.remove('off');
    state.ui.fab.textContent = '设';
    state.ui.fab.title = '站点设置守护';
  }

  function togglePanel() {
    if (state.ui && state.ui.panel) { closePanel(); return; }
    openPanel();
  }

  function openPanel() {
    ensureUI();
    if (!state.ui || state.ui.panel) return;
    state.tab = 'rules';
    renderPanel();
  }

  function closePanel() {
    if (!state.ui) return;
    if (state.ui.panel) {
      state.ui.panel.remove();
      state.ui.panel = null;
    }
  }

  function renderPanel() {
    ensureUI();
    if (!state.ui) return;
    const { wrap } = state.ui;

    if (state.ui.panel) { state.ui.panel.remove(); state.ui.panel = null; }

    const panel = el('div', 'panel');

    /* 头部 */
    const hd = el('div', 'hd');
    const title = el('div', 'title', '站点设置守护');
    const sub = el('span', 'sub', HOST || '未知站点');
    title.appendChild(sub);
    hd.appendChild(title);
    const btnX = el('button', 'x', '×');
    btnX.addEventListener('click', closePanel);
    hd.appendChild(btnX);
    panel.appendChild(hd);

    /* 标签 */
    const tabs = el('div', 'tabs');
    [['rules', '规则'], ['record', '记录'], ['list', '名单'], ['backup', '备份'], ['about', '说明']].forEach(function (t) {
      const b = el('div', 'tab' + (state.tab === t[0] ? ' on' : ''), t[1]);
      b.addEventListener('click', function () {
        state.tab = t[0];
        renderPanel();
      });
      tabs.appendChild(b);
    });
    panel.appendChild(tabs);

    const bd = el('div', 'bd');
    if (state.tab === 'rules') buildRules(bd);
    else if (state.tab === 'record') buildRecord(bd);
    else if (state.tab === 'list') buildList(bd);
    else if (state.tab === 'backup') buildBackup(bd);
    else buildAbout(bd);
    panel.appendChild(bd);

    const toastEl = el('div', 'toast');
    state.ui.toast = toastEl;
    panel.appendChild(toastEl);

    wrap.appendChild(panel);
    state.ui.panel = panel;

    if (state.tab === 'record' && state.rec) paintRecTime();

    renderFab();
  }

  /* ---------- 规则页 ---------- */

  function modeBtn(rule, isCookie) {
    const order = ['hold', 'force', 'passive'];
    const label = { hold: '保持', force: '强制', passive: '仅观察' };
    const b = el('button', 'btn sm gho', label[rule.mode || 'hold']);
    b.title = '点击切换：保持（站点写不进来）/ 强制（替它改写）/ 仅观察';
    b.addEventListener('click', function () {
      const cur = order.indexOf(rule.mode || 'hold');
      rule.mode = order[(cur + 1) % order.length];
      saveCfg();
      renderPanel();
      toast('模式：' + label[rule.mode]);
    });
    return b;
  }

  function buildRules(bd) {
    const st = state.cfg.storage || [];
    const ck = state.cfg.cookie || [];
    const ui = state.cfg.ui || [];

    bd.appendChild(el('div', 'sec', 'storage 规则 · ' + st.length));
    if (!st.length) {
      bd.appendChild(el('div', 'empty', '还没有 storage 规则。\n切到「记录」页，改一次设置让脚本自己找。'));
    }
    st.forEach(function (rule, idx) {
      const row = el('div', 'row');
      const col = el('div', 'col');
      col.appendChild(el('div', 'k', (rule.scope === 'session' ? '[session] ' : '[local] ') + rule.key));
      col.appendChild(el('div', 'v', '= ' + String(rule.value).slice(0, 120)));
      row.appendChild(col);

      row.appendChild(modeBtn(rule));
      const del = el('button', 'btn sm dan', '删');
      del.addEventListener('click', function () {
        state.cfg.storage.splice(idx, 1);
        saveCfg();
        renderPanel();
        toast('已删除');
      });
      row.appendChild(del);
      bd.appendChild(row);
    });

    bd.appendChild(el('div', 'sec', 'cookie 规则 · ' + ck.length));
    if (!ck.length) bd.appendChild(el('div', 'empty', '还没有 cookie 规则。'));
    ck.forEach(function (rule, idx) {
      const row = el('div', 'row');
      const col = el('div', 'col');
      col.appendChild(el('div', 'k', '[cookie] ' + rule.name));
      col.appendChild(el('div', 'v', '= ' + String(rule.value).slice(0, 120)));
      row.appendChild(col);

      row.appendChild(modeBtn(rule, true));
      const del = el('button', 'btn sm dan', '删');
      del.addEventListener('click', function () {
        state.cfg.cookie.splice(idx, 1);
        saveCfg();
        renderPanel();
        toast('已删除');
      });
      row.appendChild(del);
      bd.appendChild(row);
    });

    bd.appendChild(el('div', 'sec', 'ui 回纠正 · ' + ui.length));
    if (!ui.length) {
      bd.appendChild(el('div', 'empty', '还没有 ui 规则。\n这项要手填选择器，给「接口下发、存储里看不到」的设置用。'));
    }
    ui.forEach(function (rule, idx) {
      const row = el('div', 'row');
      const col = el('div', 'col');
      col.appendChild(el('div', 'k', rule.check));
      col.appendChild(el('div', 'v', '点 ' + rule.click + (rule.expect ? ' ｜应为 ' + rule.expect : '')));
      row.appendChild(col);
      const del = el('button', 'btn sm dan', '删');
      del.addEventListener('click', function () {
        state.cfg.ui.splice(idx, 1);
        saveCfg();
        renderPanel();
        toast('已删除');
      });
      row.appendChild(del);
      bd.appendChild(row);
    });

    /* 手动添加 */
    bd.appendChild(el('div', 'sec', '手动添加 storage 规则'));
    const fType = el('select', 'inp');
    [['local', 'localStorage'], ['session', 'sessionStorage']].forEach(function (o) {
      const op = document.createElement('option');
      op.value = o[0];
      op.textContent = o[1];
      fType.appendChild(op);
    });
    const fKey = el('input', 'inp');
    fKey.placeholder = 'key，例如 player_quality';
    const fVal = el('input', 'inp');
    fVal.placeholder = 'value，例如 1080';

    const f1 = el('div', 'field'); f1.appendChild(fType);
    const f2 = el('div', 'field'); f2.appendChild(fKey);
    const f3 = el('div', 'field'); f3.appendChild(fVal);
    bd.appendChild(f1); bd.appendChild(f2); bd.appendChild(f3);

    const bar = el('div', 'bar');
    const add = el('button', 'btn pri', '添加');
    add.addEventListener('click', function () {
      const k = fKey.value.trim();
      if (!k) { toast('key 不能为空'); return; }
      state.cfg.storage.push({ scope: fType.value, key: k, value: fVal.value, mode: 'hold' });
      saveCfg();
      renderPanel();
      toast('已添加');
    });
    const reload = el('button', 'btn gho', '刷新页面');
    reload.addEventListener('click', function () { location.reload(); });
    bar.appendChild(add);
    bar.appendChild(reload);
    bd.appendChild(bar);

    const tip = el('div', 'hint',
      '规则按主域保存（' + SITE + '），同主域的页面与 iframe 共用一份。' +
      '「保持」= 站点怎么写都无效；「强制」= 替它改写成你的值；「仅观察」= 只记录不干预。');
    bd.appendChild(tip);

    const listTip = el('div', 'hint', '想停用本站或加进名单，去「名单」页。');
    bd.appendChild(listTip);
  }

  /* ---------- 记录页 ---------- */

  function paintRecTime() {
    const node = state.ui && state.ui.panel ? state.ui.panel.querySelector('[data-sg="rectime"]') : null;
    if (!node) return;
    if (!state.rec) { node.textContent = ''; return; }
    const left = Math.max(0, Math.round((state.rec.deadline - Date.now()) / 1000));
    const used = Math.round((Date.now() - state.rec.startedAt) / 1000);
    node.textContent = '已记录 ' + used + ' 秒' + (left > 0 ? '（窗口还剩 ' + left + ' 秒，到时只是提醒，不会丢数据）' : '（窗口已到，数据保留中）');
  }

  function buildRecord(bd) {
    bd.appendChild(el('div', 'sec', '第一步 · 抓取'));

    if (state.rec) {
      const info = el('div', 'hint');
      info.textContent = '正在记录「' + (HOST || '未知') + '」。现在去把要记住的设置改一遍，改完回来点结束。';
      bd.appendChild(info);

      const t = el('div', 'meta');
      t.setAttribute('data-sg', 'rectime');
      bd.appendChild(t);

      const bar = el('div', 'bar');
      const done = el('button', 'btn pri', '结束并分析');
      done.addEventListener('click', finishRecord);
      const cancel = el('button', 'btn gho', '放弃');
      cancel.addEventListener('click', cancelRecord);
      bar.appendChild(done);
      bar.appendChild(cancel);
      bd.appendChild(bar);

      paintRecTime();
    } else {
      const bar = el('div', 'bar');
      const start = el('button', 'btn pri', '开始记录');
      start.addEventListener('click', startRecord);
      bar.appendChild(start);
      bd.appendChild(bar);
    }

    /* 窗口 */
    const wsec = el('div', 'sec', '记录窗口');
    bd.appendChild(wsec);
    const wrow = el('div', 'bar');
    WIN_OPTS.forEach(function (ms) {
      const b = el('button', 'btn gho' + (WIN_MS === ms ? ' pri' : ''), (ms / 1000) + ' 秒');
      b.addEventListener('click', function () {
        WIN_MS = ms;
        GM_setValue(K_WIN, String(ms));
        renderPanel();
        toast('窗口：' + (ms / 1000) + ' 秒');
      });
      wrow.appendChild(b);
    });
    bd.appendChild(wrow);

    /* 候选 */
    const sec = el('div', 'sec', '候选（' + state.cands.length + '）');
    bd.appendChild(sec);

    if (!state.cands.length) {
      bd.appendChild(el('div', 'empty',
        '结束记录后，这里会列出所有发生变化的存储项，并按可信度打分。\n分数 = 变没变 + 写入次数 + 值形态。'));
    } else {
      state.cands.forEach(function (c) {
        const row = el('div', 'row' + (c.pick ? ' sel' : ''));
        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.className = 'chk';
        chk.checked = c.pick;
        chk.addEventListener('change', function () { c.pick = chk.checked; });
        row.appendChild(chk);

        const col = el('div', 'col');
        const lv = levelOf(c.score);
        const badge = el('span', 'badge ' + lv.c, lv.t + ' ' + c.score);
        col.appendChild(badge);
        col.appendChild(el('div', 'k', (c.type === 'cookie' ? '[cookie] ' : '[' + c.scope + '] ') + c.key));
        col.appendChild(el('div', 'v', '= ' + String(c.value).slice(0, 90)));
        col.appendChild(el('div', 'meta', '写入 ' + c.count + ' 次 ｜ 取值 ' + c.distinct + ' 种 ｜ ' + c.why.join('；')));
        row.appendChild(col);
        bd.appendChild(row);
      });

      const bar = el('div', 'bar');
      const apply = el('button', 'btn pri', '应用选中');
      apply.addEventListener('click', applyCands);
      bar.appendChild(apply);
      bd.appendChild(bar);
    }

    const tip = el('div', 'hint',
      '抓不到东西，通常是三种情况：设置写进 IndexedDB；设置由接口参数下发；设置写在本页的另一个 iframe 里——那种情况要打开那个帧的菜单（带 ·域名）单独记录一次。');
    bd.appendChild(tip);
  }

  /* ---------- 名单页 ---------- */

  function buildList(bd) {
    const h = normHost(HOST);
    const info = stateInfo();

    const card = el('div', 'row sel');
    const col = el('div', 'col');
    const badge = el('span', 'badge ' + info.cls, info.t);
    col.appendChild(badge);
    col.appendChild(el('div', 'k', h || '(空)'));
    col.appendChild(el('div', 'v', info.d));
    card.appendChild(col);
    bd.appendChild(card);

    /* 操作 */
    const bar = el('div', 'bar');
    const inW = inCustomWl(h);
    const inB = inBl(h);

    const bW = el('button', 'btn' + (inW || inB || !inBuiltinWl(h) ? ' pri' : ' gho'), inW ? '刷新白名单记录' : '加入白名单');
    bW.addEventListener('click', function () {
      blDrop(h);
      wlAdd(h);
      renderPanel();
      toast('已加入白名单，同时移出黑名单；刷新后生效');
    });
    bar.appendChild(bW);

    const bB = el('button', 'btn' + (inB ? ' dan' : ' gho'), inB ? '已在黑名单' : '加入黑名单');
    bB.addEventListener('click', function () {
      wlDrop(h);
      blAdd(h);
      renderPanel();
      toast('已加入黑名单，同时移出白名单；刷新后生效');
    });
    bar.appendChild(bB);
    bd.appendChild(bar);

    const bar2 = el('div', 'bar');
    const bOut = el('button', 'btn gho', '移出名单');
    bOut.addEventListener('click', function () {
      wlDrop(h);
      blDrop(h);
      renderPanel();
      toast('已移出名单；刷新后生效');
    });
    bar2.appendChild(bOut);
    const reload = el('button', 'btn gho', '刷新页面');
    reload.addEventListener('click', function () { location.reload(); });
    bar2.appendChild(reload);
    bd.appendChild(bar2);

    /* 自定义白名单 */
    const wl = wlCustom();
    bd.appendChild(el('div', 'sec', '自定义白名单 · ' + wl.length));
    if (!wl.length) {
      bd.appendChild(el('div', 'empty', '还没有自定义白名单。\n内置默认白名单已覆盖主流视频站，陌生站用上面的「加入白名单」。'));
    }
    wl.forEach(function (host) {
      const row = el('div', 'row');
      const c = el('div', 'col');
      c.appendChild(el('div', 'k', host));
      if (host === '*') c.appendChild(el('div', 'v', '通配：所有站点都启用'));
      row.appendChild(c);
      const del = el('button', 'btn sm dan', '删');
      del.addEventListener('click', function () {
        wlDrop(host);
        renderPanel();
        toast('已移出白名单');
      });
      row.appendChild(del);
      bd.appendChild(row);
    });

    const bar3 = el('div', 'bar');
    const allBtn = el('button', 'btn gho', wl.indexOf('*') === -1 ? '所有站点启用（*）' : '取消全站启用');
    allBtn.addEventListener('click', function () {
      if (wl.indexOf('*') === -1) wlAdd('*'); else wlDrop('*');
      renderPanel();
      toast('已更新，刷新后生效');
    });
    bar3.appendChild(allBtn);
    bd.appendChild(bar3);

    /* 黑名单 */
    const bl = blCustom();
    bd.appendChild(el('div', 'sec', '黑名单 · ' + bl.length));
    if (!bl.length) {
      bd.appendChild(el('div', 'empty', '黑名单为空。\n黑名单优先于白名单，命中的站点整页不启用。'));
    }
    bl.forEach(function (host) {
      const row = el('div', 'row');
      const c = el('div', 'col');
      c.appendChild(el('div', 'k', host));
      row.appendChild(c);
      const del = el('button', 'btn sm dan', '删');
      del.addEventListener('click', function () {
        blDrop(host);
        renderPanel();
        toast('已移出黑名单');
      });
      row.appendChild(del);
      bd.appendChild(row);
    });

    /* 内置清单 */
    bd.appendChild(el('div', 'sec', '内置默认白名单 · ' + DEFAULT_WL.length));
    const box = el('div', 'hint');
    box.style.maxHeight = '132px';
    box.style.overflowY = 'auto';
    box.textContent = DEFAULT_WL.join('、');
    bd.appendChild(box);

    const note = el('div', 'hint',
      '内置清单只读，随脚本更新；想强制启用内置站以外的站点，用「加入白名单」。' +
      '黑名单键与剧集 / 字幕 / 手势三套脚本共用（gt_hosts_bl），在任一处拉黑都会同步生效。');
    bd.appendChild(note);
  }

  /* ---------- 备份页：导入 / 导出 ---------- */

  const BK_APP = 'settings-guard';

  function buildBundle(all) {
    const sites = {};
    const add = function (site) {
      if (!site || sites[site]) return;
      let raw = null;
      if (site === SITE && state.cfg) raw = state.cfg;
      else raw = jget('sg:rules:' + site, null);
      if (!raw) return;
      const c = normalize(JSON.parse(JSON.stringify(raw)));
      if (!c.storage.length && !c.cookie.length && !c.ui.length) return;
      sites[site] = c;
    };
    if (all) readSiteIndex().forEach(add);
    add(SITE);
    return {
      app: BK_APP,
      schema: 1,
      exportedAt: new Date().toISOString(),
      platform: IS_MOBILE ? 'mobile' : 'pc',
      hosts: { wl: wlCustom(), bl: blCustom() },
      sites: sites
    };
  }

  function stamp() {
    const d = new Date();
    const p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }

  function saveText(name, text) {
    return new Promise(function (resolve) {
      const blob = new Blob([text], { type: 'application/json' });
      const fallback = function () {
        try {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = name;
          a.style.display = 'none';
          (document.body || document.documentElement).appendChild(a);
          a.click();
          setTimeout(function () { try { URL.revokeObjectURL(url); a.remove(); } catch (e) {} }, 5000);
          resolve('下载');
        } catch (e) { resolve('失败'); }
      };
      let picker = null;
      try { picker = W.showSaveFilePicker; } catch (e) { picker = null; }
      if (typeof picker !== 'function') { fallback(); return; }
      try {
        W.showSaveFilePicker({
          suggestedName: name,
          types: [{ description: 'JSON 备份', accept: { 'application/json': ['.json'] } }]
        }).then(function (handle) {
          return handle.createWritable().then(function (w) {
            return w.write(blob).then(function () { return w.close(); });
          });
        }).then(function () { resolve('已保存'); })
          .catch(function (e) {
            if (e && e.name === 'AbortError') resolve('已取消');
            else fallback();
          });
      } catch (e) { fallback(); }
    });
  }

  function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }

  function mergeCfg(cur, inc, res) {
    const out = normalize(JSON.parse(JSON.stringify(cur || {})));
    const sk = function (it) { return (it.scope === 'session' ? 'session' : 'local') + '|' + it.key; };
    inc.storage.forEach(function (it) {
      const i = out.storage.findIndex(function (x) { return sk(x) === sk(it); });
      if (i === -1) { out.storage.push(it); res.added++; }
      else if (JSON.stringify(out.storage[i]) !== JSON.stringify(it)) { out.storage[i] = it; res.replaced++; }
    });
    inc.cookie.forEach(function (it) {
      const i = out.cookie.findIndex(function (x) { return x.name === it.name; });
      if (i === -1) { out.cookie.push(it); res.added++; }
      else if (JSON.stringify(out.cookie[i]) !== JSON.stringify(it)) { out.cookie[i] = it; res.replaced++; }
    });
    inc.ui.forEach(function (it) {
      const i = out.ui.findIndex(function (x) { return x.check === it.check && x.click === it.click; });
      if (i === -1) { out.ui.push(it); res.added++; }
    });
    return out;
  }

  function mergeImport(obj) {
    const res = { sites: 0, added: 0, replaced: 0, wl: 0, bl: 0, err: '' };
    if (!obj || typeof obj !== 'object') { res.err = '不是有效的 JSON 对象'; return res; }
    if (obj.app && obj.app !== BK_APP) { res.err = '不是本脚本的备份（app = ' + obj.app + '）'; return res; }
    if (!obj.sites && !obj.hosts) { res.err = '备份里既没有 sites 也没有 hosts'; return res; }

    const hosts = obj.hosts || {};
    if (Array.isArray(hosts.wl)) {
      const before = wlCustom().length;
      writeList(K_WL, wlCustom().concat(hosts.wl));
      res.wl = wlCustom().length - before;
    }
    if (Array.isArray(hosts.bl)) {
      const before = blCustom().length;
      writeList(K_BL, blCustom().concat(hosts.bl));
      res.bl = blCustom().length - before;
    }

    const sites = obj.sites || {};
    const index = readSiteIndex();
    let touchedSelf = false;
    Object.keys(sites).forEach(function (site) {
      const inc = normalize(sites[site]);
      const key = 'sg:rules:' + site;
      const cur = (site === SITE && state.cfg) ? state.cfg : normalize(jget(key, null));
      const out = mergeCfg(cur, inc, res);
      if (site === SITE) { state.cfg = out; touchedSelf = true; }
      else jset(key, out);
      if (index.indexOf(site) === -1) index.push(site);
      res.sites++;
    });
    jset(K_SITES, index.sort());
    if (touchedSelf) saveCfg();
    return res;
  }

  function buildBackup(bd) {
    const tip0 = el('div', 'hint',
      '导出会把「名单（白/黑）+ 规则（storage / cookie / ui）」打包成一个 JSON。' +
      '导入是合并：同站同项以文件里的为准，其余保留，不会清空你现有的东西。');
    bd.appendChild(tip0);

    /* 导出 */
    bd.appendChild(el('div', 'sec', '导出'));

    const b1 = el('div', 'bar');
    const expCur = el('button', 'btn pri', '导出本页');
    expCur.addEventListener('click', function () {
      const bd2 = buildBundle(false);
      const name = 'settings-guard-' + normHost(HOST) + '-' + stamp() + '.json';
      const n = Object.keys(bd2.sites).length;
      saveText(name, JSON.stringify(bd2, null, 2)).then(function (how) {
        toast(how + '：' + n + ' 个站点规则 + 名单 ' + (bd2.hosts.wl.length + bd2.hosts.bl.length) + ' 条');
      });
    });
    b1.appendChild(expCur);

    const expAll = el('button', 'btn gho', '导出全部站点');
    expAll.addEventListener('click', function () {
      const bd2 = buildBundle(true);
      const name = 'settings-guard-all-' + stamp() + '.json';
      const keys = Object.keys(bd2.sites);
      saveText(name, JSON.stringify(bd2, null, 2)).then(function (how) {
        toast(how + '：' + keys.length + ' 个站点' + (keys.length ? '（' + keys.join('、').slice(0, 40) + '…）' : ''));
      });
    });
    b1.appendChild(expAll);
    bd.appendChild(b1);

    const b2 = el('div', 'bar');
    const cp = el('button', 'btn gho', '复制全部到剪贴板');
    cp.addEventListener('click', function () {
      const text = JSON.stringify(buildBundle(true), null, 2);
      toast(copyText(text) ? '已复制 ' + text.length + ' 字符' : '复制失败，改用导出');
    });
    b2.appendChild(cp);
    bd.appendChild(b2);

    /* 导入 */
    bd.appendChild(el('div', 'sec', '导入'));
    const ta = el('textarea', 'inp ta');
    ta.placeholder = '把备份 JSON 粘到这里，或点下面的「选择文件」';
    ta.spellcheck = false;
    bd.appendChild(ta);

    const fileRow = el('div', 'bar');
    const pick = el('button', 'btn gho', '选择文件…');
    const fi = document.createElement('input');
    fi.type = 'file';
    fi.accept = '.json,application/json';
    fi.style.display = 'none';
    fi.addEventListener('change', function () {
      const f = fi.files && fi.files[0];
      if (!f) return;
      const fr = new FileReader();
      fr.onload = function () { ta.value = String(fr.result || ''); toast('已读入 ' + f.name + '，点「导入」确认'); };
      fr.onerror = function () { toast('读取文件失败'); };
      fr.readAsText(f);
      fi.value = '';
    });
    pick.addEventListener('click', function () { fi.click(); });
    fileRow.appendChild(pick);

    const doImport = el('button', 'btn pri', '导入');
    doImport.addEventListener('click', function () {
      const text = (ta.value || '').trim();
      if (!text) { toast('先粘贴 JSON 或选择文件'); return; }
      let obj = null;
      try { obj = JSON.parse(text); } catch (e) { toast('JSON 解析失败：' + e.message); return; }
      const r = mergeImport(obj);
      if (r.err) { toast(r.err); return; }
      ta.value = '';
      renderPanel();
      toast('导入完成：' + r.sites + ' 站，新增 ' + r.added + ' 项 / 覆盖 ' + r.replaced +
        ' 项，名单 +' + (r.wl + r.bl) + ' 条（刷新后生效）');
    });
    fileRow.appendChild(doImport);
    bd.appendChild(fileRow);
    bd.appendChild(fi);

    /* 云盘 */
    bd.appendChild(el('div', 'sec', '云盘同步'));
    const cloud = el('div', 'hint');
    cloud.textContent =
      '自动同步到 OneDrive 需要你先在 Azure 注册应用、拿 client_id 走 OAuth 授权，' +
      '浏览器脚本做不到「免配置静默同步」，所以脚本不内置账号登录。\n' +
      '能用的做法是「导出文件 + 网盘客户端同步」：点「导出」时把保存位置选到 OneDrive 同步文件夹' +
      '（如 C:\\Users\\你\\OneDrive\\Backup），文件就会被 OneDrive 自动传上去；换机器后从那个文件夹' +
      '选文件导入即可。\n' +
      '手机会直接走浏览器下载，把文件放进 OneDrive / 坚果云 / 微云 的同步目录也行。';
    bd.appendChild(cloud);

    const b3 = el('div', 'bar');
    const toCloud = el('button', 'btn gho', '另存到 OneDrive 文件夹…');
    toCloud.addEventListener('click', function () {
      const bd2 = buildBundle(true);
      saveText('settings-guard-all-' + stamp() + '.json', JSON.stringify(bd2, null, 2)).then(function (how) {
        if (how === '已取消') { toast('已取消'); return; }
        toast(how === '下载' ? '已下载，请手动移到 OneDrive 同步文件夹' : '已保存到所选文件夹（选 OneDrive 目录即自动同步）');
      });
    });
    b3.appendChild(toCloud);
    bd.appendChild(b3);
  }

  /* ---------- 说明页 ---------- */

  function buildAbout(bd) {
    const rows = [
      ['当前帧', (HOST || '(空)') + (IS_TOP ? ' · 顶层' : ' · iframe')],
      ['完整主机名', RAW_HOST || '(空)'],
      ['主域', SITE],
      ['规则存储键', K_RULES],
      ['规则数', 'storage ' + (state.cfg.storage || []).length +
        ' ／ cookie ' + (state.cfg.cookie || []).length +
        ' ／ ui ' + (state.cfg.ui || []).length],
      ['本站状态', stateInfo().t + ' · ' + stateInfo().d],
      ['白名单键', K_WL],
      ['黑名单键', K_BL + '（共用）'],
      ['运行平台', IS_MOBILE ? '手机版' : '电脑版']
    ];
    rows.forEach(function (r) {
      const kv = el('div', 'kv');
      kv.appendChild(el('span', '', r[0]));
      const b = el('b', '', r[1]);
      kv.appendChild(b);
      bd.appendChild(kv);
    });

    bd.appendChild(el('div', 'sec', '三步用法'));
    const steps = el('div', 'hint');
    steps.textContent =
      '1. 打开站点，点「记录」→「开始记录」；\n' +
      '2. 把要记住的设置改一遍（清晰度、弹幕、倍速……），别刷新页面；\n' +
      '3. 点「结束并分析」，勾选候选 →「应用选中」→ 刷新验证。';
    bd.appendChild(steps);

    bd.appendChild(el('div', 'sec', '能管什么'));
    const scope = el('div', 'hint');
    scope.textContent =
      '能管：localStorage / sessionStorage / cookie 里的设置项，以及页面上可见的选项控件。\n' +
      '管不了：IndexedDB、请求参数下发的设置（这类改用 ui 回纠正，每次进页面点回去）。\n' +
      '规则按主域存，同主域的主站、移动站、播放器 iframe 共用一份。';
    bd.appendChild(scope);

    bd.appendChild(el('div', 'sec', '启用范围'));
    const wlNote = el('div', 'hint');
    wlNote.textContent =
      '只在白名单站点运行，内置默认白名单已覆盖国内外主流视频站。\n' +
      '陌生站点从油猴菜单「名单：一键加入白名单」启用，或在「名单」页操作。\n' +
      '黑名单优先于白名单，键 gt_hosts_bl 与剧集 / 字幕 / 手势三套脚本共用。';
    bd.appendChild(wlNote);

    bd.appendChild(el('div', 'sec', '备份与迁移'));
    const bkNote = el('div', 'hint');
    bkNote.textContent =
      '「备份」页可以把名单和规则导出成 JSON，或把别处的备份合并进来。\n' +
      '云同步走「导出到网盘文件夹」，脚本不内置网盘登录：自动同步 OneDrive 需要 Azure 应用注册和 OAuth，' +
      '浏览器脚本做不成免配置的静默同步。';
    bd.appendChild(bkNote);

    bd.appendChild(el('div', 'sec', '注意'));
    const note = el('div', 'hint');
    note.textContent =
      '「保持」模式下站点永远写不进新值，换清晰度可能无效——那正是要的效果，不接受就切「仅观察」。\n' +
      '记录期间不要刷新页面，基线快照在内存里。';
    bd.appendChild(note);
  }

  /* ===================== 菜单 ===================== */

  /* 名单菜单：常驻且只在顶层页注册（iframe 里注册会在每个键盘出重复项）。
     白黑互斥：加白自动移出黑，加黑自动移出白。 */
  function registerListMenus() {
    if (window.top !== window.self) return;
    if (window.__sgListMenusDone) return;
    window.__sgListMenusDone = true;
    const h = normHost(HOST);

    MP.reg('⬜ 名单：一键加入白名单（本站）', function () {
      blDrop(h); wlAdd(h);
      toast('已加入白名单并移出黑名单，刷新生效');
    });

    MP.reg('⬛ 名单：一键加入黑名单（本站）', function () {
      wlDrop(h); blAdd(h);
      toast('已加入黑名单并移出白名单，刷新生效');
    });

    MP.reg('↩️ 名单：本站移出黑白名单', function () {
      wlDrop(h); blDrop(h);
      toast('已移出名单，刷新生效');
    });
  }

  function registerMainMenus() {
    MP.reg('⚙️ 打开设置守护面板', function () {
      if (state.ui && state.ui.panel) closePanel(); else openPanel();
    });

    MP.reg('⏺ 开始记录设置变化', function () {
      startRecord();
      toast('开始记录，改完设置回面板点「结束并分析」');
    });

    MP.reg('✅ 结束并分析', function () {
      if (!state.rec) { toast('还没有开始记录'); return; }
      finishRecord();
      if (state.ui && !state.ui.panel) openPanel();
    });

    MP.reg('💾 备份 / 导入设置', function () {
      if (!state.ui || !state.ui.panel) openPanel();
      state.tab = 'backup';
      renderPanel();
    });
  }

  /* ===================== 启动 ===================== */

  function boot() {
    if (!HOST) return;
    offListMigrate();      // 旧版 sg:off 并入共用黑名单
    registerListMenus();

    if (!enabled()) {
      // 黑名单命中或未列入白名单：整页不注入，只在控制台留一行说明
      try {
        console.info('[SG] 本站未启用：' + normHost(HOST) +
          (inBl(normHost(HOST)) ? '（在黑名单）' : '（不在白名单，可从油猴菜单一键加入）'));
      } catch (e) {}
      return;
    }

    registerMainMenus();

    state.cfg = loadCfg();
    rebuildMaps();

    try {
      installStorageGuard();
      applyStorage();
      installCookieGuard();
      applyCookie();
      installUIGuard();
    } catch (e) {
      console.warn('[SG] 初始化异常：', e);
    }

    const mount = function () {
      if (document.body || document.documentElement) ensureUI();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
    else mount();
  }

  boot();
})();