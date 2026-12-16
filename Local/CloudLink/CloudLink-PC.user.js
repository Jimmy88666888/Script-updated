// ==UserScript==
// @name              CloudLink PC
// @name:en      CloudLink PC
// @name:zh-CN     国际网盘直链助手（电脑版）
// @namespace         local.edge-userscripts/CloudLink
// @version      11.1.0.0.0
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-16 11.1.0.0.0 插件菜单只留「⚙️ 工具面板：开启 / 关闭」，收集本页链接等原菜单项全部并入悬浮面板；新增「隐藏 / 显示悬浮按钮」（display:none 真隐藏）；面板快捷键 Ctrl+Alt+K
// @changelog   2026-12-16 11.0.0.0.0 版本号改为五段式新顺序（平台位.大变动.大变动补丁.小变动.小变动补丁），平台位取 11 便于已装脚本自动更新，仅改号功能不变
// @changelog   2026-12-16 0.1.0.7.0 版本号加第五位（同一大变动内的补丁数），仅改号，功能不变
// @changelog   2026-12-16 0.1.0.7 版本号改为四段式（平台位.大变动.小变动.补丁），仅改号，功能与上一版一致
// @changelog   2026-12-16 1.0.7 首页地址改为 CloudLink 目录（原 CloudLink-Desktop 已改名，点主页会 404）；Dropbox 只对文件/分享页加 dl=1，目录页与帮助页不再生成假直链；Aria2 推送时 GM_xmlhttpRequest 抛错会记为失败而不是让整批卡住；1drv.ms 支持 www 前缀
// @description       国际网盘电脑直链助手：Google Drive / OneDrive / Dropbox。支持复制直链、IDM(.ef2)、Mister Download Manager(MDM)、Aria2 RPC、curl/aria2c。
// @description:en Direct-link helper for international cloud drives: Google Drive / OneDrive / Dropbox. Copy direct links; export to IDM (.ef2), Mister Download Manager (MDM), Aria2 RPC, curl/aria2c.
// @description:zh-CN 国际网盘电脑直链助手：Google Drive / OneDrive / Dropbox。支持复制直链、IDM(.ef2)、Mister Download Manager(MDM)、Aria2 RPC、curl/aria2c。
// @author       Jackson Smith
// @license           MIT
// @icon             https://jimmy88666888.github.io/Script-updated/scripts/Local/CloudLink/icon.svg
// @match             *://drive.google.com/*
// @match             *://drive.usercontent.google.com/*
// @match             *://docs.google.com/*
// @match             *://onedrive.live.com/*
// @match             *://*.onedrive.live.com/*
// @match             *://1drv.ms/*
// @match             *://*.sharepoint.com/*
// @match             *://*.sharepoint.cn/*
// @match             *://www.dropbox.com/*
// @match             *://dropbox.com/*
// @match             *://www.dropboxusercontent.com/*
// @grant             GM_setClipboard
// @grant             GM_notification
// @grant             GM_addStyle
// @grant             GM_xmlhttpRequest
// @grant             GM_getValue
// @grant             GM_setValue
// @grant             GM_download
// @connect           127.0.0.1
// @connect           localhost
// @connect           *
// @run-at            document-idle
// @updateURL         https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/CloudLink/CloudLink-PC.user.js
// @downloadURL       https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/CloudLink/CloudLink-PC.user.js
// @homepageURL       https://github.com/Jimmy88666888/Script-updated/tree/main/Local/CloudLink
// @supportURL        https://github.com/Jimmy88666888/Script-updated/issues
// @exclude      *://accounts.google.com/*
// @exclude      *://login.microsoftonline.com/*
// @exclude      *://login.live.com/*
// @exclude      *://id.apple.com/*
// @exclude      *://login.taobao.com/*
// @exclude      *://passport.jd.com/*
// @exclude      *://passport.baidu.com/*
// @exclude      *://passport.weibo.com/*
// @exclude      *://login.zhihu.com/*
// @exclude      *://account.xiaomi.com/*
// @exclude      *://*.alipay.com/*
// @exclude      *://*.alipay.net/*
// @exclude      *://*.tenpay.com/*
// @exclude      *://pay.weixin.qq.com/*
// @exclude      *://*.paypal.com/*
// @exclude      *://*.stripe.com/*
// @exclude      *://checkout.stripe.com/*
// @exclude      *://*.unionpay.com/*
// @exclude      *://*.95516.com/*
// @exclude      *://*.icbc.com.cn/*
// @exclude      *://*.ccb.com/*
// @exclude      *://*.boc.cn/*
// @exclude      *://*.abchina.com/*
// @exclude      *://*.cmbchina.com/*
// @exclude      *://*.bankcomm.com/*
// @exclude      *://*.citicbank.com/*
// @exclude      *://*.spdb.com.cn/*
// @exclude      *://*.cmbc.com.cn/*
// @exclude      *://*.cebbank.com/*
// @exclude      *://*.psbc.com/*
// @exclude      *://mail.google.com/*
// @exclude      *://*.gmail.com/*
// @exclude      *://*.outlook.com/*
// @exclude      *://outlook.live.com/*
// @exclude      *://*.mail.163.com/*
// @exclude      *://*.mail.126.com/*
// @exclude      *://*.mail.qq.com/*
// @exclude      *://*.mail.sina.com.cn/*
// @exclude      *://*.gov.cn/*
// @exclude      *://*.feishu.cn/*
// @exclude      *://*.larksuite.com/*
// @exclude      *://*.dingtalk.com/*
// @exclude      *://*.office.com/*
// @exclude      *://*.office365.com/*
// @exclude      *://*.onedrive.com/*
// @exclude      *://*.notion.so/*
// @exclude      *://*.yuque.com/*
// @exclude      *://*.microsoft.com/*
// @exclude      *://*.1password.com/*
// @exclude      *://*.lastpass.com/*
// @exclude      *://*.bitwarden.com/*
// @exclude      *://*.dashlane.com/*
// @exclude      *://*.google.com/recaptcha/*
// @exclude      *://*.recaptcha.net/*
// @exclude      *://*.gstatic.com/recaptcha/*
// @exclude      *://*.google.com/sorry/*
// @exclude      *://challenges.cloudflare.com/*
// @exclude      *://*/cdn-cgi/challenge-platform/*
// @exclude      *://*.hcaptcha.com/*
// @exclude      *://*.arkoselabs.com/*
// @exclude      *://*.funcaptcha.com/*
// @exclude      *://*.geetest.com/*
// @exclude      *://*.yidun.com/*
// @exclude      *://*.dun.163.com/*
// @exclude      *://*.awswaf.com/*
// @exclude      *://*.token.awswaf.com/*
// @exclude      *://t.captcha.qq.com/*
// @exclude      *://captcha.gtimg.com/*
// @exclude      *://wappass.baidu.com/static/captcha/*
// @exclude      *://*.bing.com/turing/*
// @exclude      *://*.bing.com/challenge/*
// ==/UserScript==

/* ===== 电脑端工具面板（PCP）：插件菜单只留必要项 + 面板开启/关闭，其余功能进可拖动悬浮面板 =====
   用法：脚本里原本的 GM_registerMenuCommand(...) 改走 PCP.reg(...)，GM_unregisterMenuCommand(...) 改走 PCP.unreg(...)。
   规则：
   - 标签里带「名单 / 白名单 / 黑名单」的条目仍留在插件菜单；
   - 其余条目不再占用插件菜单，改为面板里的一行按钮（含「设置 / 面板 / 配置」的排进「设置」分区）；
   - 插件菜单固定多出「⚙️ 工具面板：开启 / 关闭」两项；
   - 面板可拖动、可关闭，开关与位置写 GM 存储；PCP.bindHotkey('Ctrl+Alt+X') 绑开关快捷键。 */
function __mkPCPanel(key, titleText) {
  var ST = 'pcp:' + key + ':';
  var entries = [];
  var host = null, shadow = null, listEl = null;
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
  function isSettingRow(label) {
    return /设置|面板|配置|选项/.test(String(label));
  }

  function ensurePanel() {
    if (host && document.documentElement.contains(host)) return;
    host = document.createElement('div');
    host.id = 'pcpanel-host-' + key;
    host.style.cssText = 'all:initial;position:fixed;z-index:2147483000;left:0;top:0;width:0;height:0;';
    (document.body || document.documentElement).appendChild(host);
    shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

    var style = document.createElement('style');
    style.textContent = [
      '.wrap{position:fixed;right:14px;top:84px;width:342px;max-width:calc(100vw - 24px);',
      'max-height:min(76vh,720px);display:none;flex-direction:column;border-radius:12px;',
      'background:rgba(24,26,30,.97);color:#e7ebf2;border:1px solid rgba(255,255,255,.11);',
      'box-shadow:0 16px 44px rgba(0,0,0,.52);overflow:hidden;',
      'font:13px/1.55 system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif}',
      '.wrap.on{display:flex}',
      '.hd{display:flex;align-items:center;gap:6px;padding:9px 10px;cursor:move;touch-action:none;',
      'background:rgba(255,255,255,.06);border-bottom:1px solid rgba(255,255,255,.08)}',
      '.tt{flex:1;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.x{width:26px;height:26px;line-height:24px;text-align:center;border-radius:7px;',
      'background:rgba(255,255,255,.1);font-size:15px;cursor:pointer}',
      '.x:hover{background:rgba(255,255,255,.2)}',
      '.bd{padding:8px 10px 12px;overflow:auto;overscroll-behavior:contain}',
      '.sec{margin:8px 0 5px;font-size:11.5px;color:#8b95a7;letter-spacing:.04em}',
      '.row{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;margin:4px 0;',
      'padding:8px 10px;border:1px solid rgba(255,255,255,.09);border-radius:9px;',
      'background:rgba(255,255,255,.05);color:#e7ebf2;font:inherit;text-align:left;cursor:pointer}',
      '.row:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.2)}',
      '.ht{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.hs{font-size:11px;color:#93a0b4;margin-left:6px}',
      '.empty{color:#8b95a7;font-size:12px;padding:10px 2px}',
      '.fab{display:none;position:fixed;right:14px;bottom:80px;width:40px;height:40px;border-radius:50%;',
      'align-items:center;justify-content:center;font-size:18px;cursor:pointer;color:#fff;',
      'background:linear-gradient(135deg,#3b82f6,#8b5cf6);box-shadow:0 8px 20px rgba(0,0,0,.42)}',
      '.fab.on{display:flex}'
    ].join('');
    shadow.appendChild(style);

    var wrap = document.createElement('div');
    wrap.className = 'wrap';

    var hd = document.createElement('div');
    hd.className = 'hd';
    var tt = document.createElement('div');
    tt.className = 'tt';
    tt.textContent = titleText || '工具面板';
    var x = document.createElement('div');
    x.className = 'x';
    x.textContent = '×';
    hd.appendChild(tt); hd.appendChild(x);

    var bd = document.createElement('div');
    bd.className = 'bd';
    listEl = bd;

    wrap.appendChild(hd); wrap.appendChild(bd);
    shadow.appendChild(wrap);

    var fab = document.createElement('div');
    fab.className = 'fab';
    fab.textContent = '⚙';
    shadow.appendChild(fab);

    x.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); close(); });
    fab.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
    host.__wrap = wrap; host.__tt = tt; host.__fab = fab;

    var drag = null;
    function onDown(e) {
      if (e.target === x || (x.contains && x.contains(e.target))) { if (e.cancelable) e.preventDefault(); close(); return; }
      var p = (e.touches && e.touches[0]) || e;
      var r = wrap.getBoundingClientRect();
      drag = { dx: p.clientX - r.left, dy: p.clientY - r.top, moved: false };
      wrap.style.left = r.left + 'px';
      wrap.style.top = r.top + 'px';
      wrap.style.right = 'auto';
      if (e.cancelable) e.preventDefault();
    }
    function onMove(e) {
      if (!drag) return;
      var p = (e.touches && e.touches[0]) || e;
      var w = wrap.offsetWidth, h = wrap.offsetHeight;
      wrap.style.left = Math.max(4, Math.min(p.clientX - drag.dx, innerWidth - w - 4)) + 'px';
      wrap.style.top = Math.max(4, Math.min(p.clientY - drag.dy, innerHeight - 44)) + 'px';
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

    var pos = gget(ST + 'pos', null);
    if (pos && typeof pos.left === 'number') {
      wrap.style.left = Math.max(4, Math.min(pos.left, innerWidth - 60)) + 'px';
      wrap.style.top = Math.max(4, Math.min(pos.top, innerHeight - 44)) + 'px';
      wrap.style.right = 'auto';
    }
  }

  function makeRow(label, fn) {
    var row = document.createElement('button');
    row.type = 'button';
    row.className = 'row';
    var m = String(label).match(/^(.*?)[：:]\s*(\S[^：:]{0,26})$/);
    var ht = document.createElement('span');
    ht.className = 'ht';
    ht.textContent = m ? m[1] : String(label);
    row.appendChild(ht);
    if (m) {
      var hs = document.createElement('span');
      hs.className = 'hs';
      hs.textContent = m[2];
      row.appendChild(hs);
    }
    row.title = String(label);
    row.addEventListener('click', function () {
      try {
        if (isSettingRow(label)) close();
        Promise.resolve().then(fn);
      } catch (e) {
        try { console.warn('[PCP]', e); } catch (_) {}
      }
      setTimeout(render, 80);
    });
    return row;
  }

  function render() {
    if (!listEl) return;
    while (listEl.firstChild) listEl.removeChild(listEl.firstChild);
    var groups = { '设置': [], '操作': [] };
    entries.forEach(function (en) {
      (isSettingRow(en.label) ? groups['设置'] : groups['操作']).push(en);
    });
    var any = false;
    ['设置', '操作'].forEach(function (g) {
      if (!groups[g].length) return;
      any = true;
      var sec = document.createElement('div');
      sec.className = 'sec';
      sec.textContent = g;
      listEl.appendChild(sec);
      groups[g].forEach(function (en) { listEl.appendChild(makeRow(en.label, en.fn)); });
    });
    if (!any) {
      var em = document.createElement('div');
      em.className = 'empty';
      em.textContent = '这个脚本没有面板项，直接在页面上用。';
      listEl.appendChild(em);
    }
  }

  function reg(label, fn) {
    var id = 'e' + (++seq);
    var en = { id: id, label: label, fn: fn, realId: null, inMenu: false };
    entries.push(en);
    if (isMenuBound(label) && realReg) {
      en.realId = realReg(label, fn);
      en.inMenu = true;
    } else {
      render();
    }
    return id;
  }
  function unreg(id) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].id === id) {
        if (entries[i].realId && realUnreg) { try { realUnreg(entries[i].realId); } catch (e) {} }
        entries.splice(i, 1);
        render();
        return;
      }
    }
  }

  function open() {
    ensurePanel();
    render();
    host.__wrap.classList.add('on');
    gset(ST + 'on', true);
  }
  function close() {
    if (host) host.__wrap.classList.remove('on');
    gset(ST + 'on', false);
  }
  function toggle() {
    ensurePanel();
    if (host.__wrap.classList.contains('on')) close(); else open();
  }

  /* 面板开启/关闭：插件菜单固定两项（有 GM 菜单时） */
  var openId = realReg ? realReg('⚙️ 工具面板：开启', function () { open(); }) : null;
  var closeId = realReg ? realReg('⚙️ 工具面板：关闭', function () { close(); }) : null;
  if (!realReg) {
    setTimeout(function () {
      ensurePanel();
      host.__fab.classList.add('on');
    }, 1200);
  }

  /* 快捷键：'Ctrl+Alt+H' 这类写法 */
  function bindHotkey(combo) {
    if (!combo) return;
    var parts = String(combo).split('+').map(function (s) { return s.trim().toLowerCase(); });
    var needCtrl = parts.indexOf('ctrl') >= 0;
    var needAlt = parts.indexOf('alt') >= 0;
    var needShift = parts.indexOf('shift') >= 0;
    var needMeta = parts.indexOf('meta') >= 0;
    var key = parts.filter(function (p) { return ['ctrl', 'alt', 'shift', 'meta'].indexOf(p) < 0; })[0];
    if (!key) return;
    document.addEventListener('keydown', function (e) {
      if (e.repeat) return;
      var t = e.target;
      if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ''))) return;
      if (!!e.ctrlKey !== needCtrl || !!e.altKey !== needAlt || !!e.shiftKey !== needShift || !!e.metaKey !== needMeta) return;
      if (String(e.key || '').toLowerCase() !== key) return;
      e.preventDefault();
      e.stopPropagation();
      toggle();
    }, true);
  }

  return {
    reg: reg, unreg: unreg, open: open, close: close, toggle: toggle,
    render: render, bindHotkey: bindHotkey, list: function () { return entries.slice(); }
  };
}

var PCP = __mkPCPanel('cloudlink-pc', 'CloudLink 工具面板');
PCP.bindHotkey('Ctrl+Alt+K');


(function () {
  "use strict";

  const HOST = location.hostname;
  const PATH = location.pathname;
  const HREF = location.href;

  const DEFAULTS = {
    aria2Url: "http://127.0.0.1:6800/jsonrpc",
    aria2Token: "",
    aria2Dir: "",
  };

  function cfg(key) {
    const v = GM_getValue(key, DEFAULTS[key]);
    return v == null ? DEFAULTS[key] : v;
  }
  function setCfg(key, val) {
    GM_setValue(key, val);
  }

  function toast(msg) {
    try {
      GM_notification({ title: "CloudLink Desktop", text: String(msg), timeout: 2800 });
    } catch (_) {}
    let el = document.getElementById("cld-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "cld-toast";
      document.documentElement.appendChild(el);
    }
    el.textContent = String(msg);
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function copyText(text) {
    const t = String(text || "").trim();
    if (!t) return toast("没有可复制的内容");
    try {
      GM_setClipboard(t, "text");
      toast("已复制到剪贴板");
      return;
    } catch (_) {}
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(t).then(
        () => toast("已复制到剪贴板"),
        () => toast("复制失败")
      );
      return;
    }
    toast("复制失败");
  }

  function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 1000);
    toast("已导出 " + filename);
  }

  /** IDM 批量导入格式 .ef2 */
  function toIDMEf2(items) {
    // 每条：<url>\r\n  可选 referer / filename 用 IDM 扩展语法
    return items
      .map((it) => {
        const lines = [`<${it.url}>`];
        if (it.referer) lines.push(`referer: ${it.referer}`);
        if (it.name) lines.push(`filename: ${it.name}`);
        return lines.join("\r\n");
      })
      .join("\r\n\r\n");
  }

  /**
   * Mister Download Manager (MDM)
   * - 官方支持：任务 → 导入 → 从 IDM 导出文件（.ef2，含 referer）
   * - 剪贴板批量：任务 → 从剪贴板批量添加下载 (Ctrl+B)，识别 http(s) 与 <url>
   * - 文本导入：任务 → 导入 → 从文本文件（一行一个 URL）
   * 这里同时提供：纯 URL 列表（Ctrl+B / 文本导入）以及带文件名的 Markdown 列表
   */
  function toMDMUrlList(items) {
    return items.map((it) => it.url).join("\n");
  }

  function toMDMMarkdown(items) {
    return items
      .map((it) => {
        const name = (it.name || "file").replace(/[\[\]]/g, "");
        return `[${name}](${it.url})`;
      })
      .join("\n");
  }

  function toMDMAngle(items) {
    // MDM 也识别尖括号中的地址
    return items.map((it) => `<${it.url}>`).join("\n");
  }

  function toAria2cLines(items) {
    return items
      .map((it) => {
        const parts = [`aria2c "${it.url}"`];
        if (it.name) parts.push(`-o "${String(it.name).replace(/"/g, "")}"`);
        if (it.referer) parts.push(`--referer="${it.referer}"`);
        parts.push(`--user-agent="${navigator.userAgent}"`);
        return parts.join(" ");
      })
      .join("\n");
  }

  function toCurlLines(items) {
    return items
      .map((it) => {
        const parts = [`curl -L -O`];
        if (it.referer) parts.push(`-e "${it.referer}"`);
        parts.push(`-A "${navigator.userAgent}"`);
        if (it.name) parts.push(`-o "${String(it.name).replace(/"/g, "")}"`);
        parts.push(`"${it.url}"`);
        return parts.join(" ");
      })
      .join("\n");
  }

  function pushAria2(items) {
    const url = cfg("aria2Url") || DEFAULTS.aria2Url;
    const token = cfg("aria2Token") || "";
    const dir = cfg("aria2Dir") || "";
    let ok = 0;
    let fail = 0;
    const jobs = items.map((it) => {
      const opts = {
        out: it.name || undefined,
        referer: it.referer || location.origin + "/",
        "user-agent": navigator.userAgent,
      };
      if (dir) opts.dir = dir;
      const params = [[it.url], opts];
      if (token) params.unshift(`token:${token}`);
      return new Promise((resolve) => {
        try {
          GM_xmlhttpRequest({
          method: "POST",
          url,
          headers: { "Content-Type": "application/json" },
          data: JSON.stringify({
            jsonrpc: "2.0",
            id: "cld-" + Date.now() + Math.random(),
            method: "aria2.addUri",
            params,
          }),
          onload(res) {
            try {
              const j = JSON.parse(res.responseText);
              if (j.result) ok++;
              else fail++;
            } catch (_) {
              fail++;
            }
            resolve();
          },
          onerror() {
            fail++;
            resolve();
          },
          });
        } catch (_) {
          // GM_xmlhttpRequest 本身抛错（权限/参数异常）时别让 Promise.all 一直挂着
          fail++;
          resolve();
        }
      });
    });
    Promise.all(jobs).then(() => {
      toast(`Aria2 推送完成：成功 ${ok}，失败 ${fail}`);
    }).catch(() => {
      toast(`Aria2 推送完成：成功 ${ok}，失败 ${fail}`);
    });
  }

  // ---------- UI ----------
  GM_addStyle(`
    #cld-fab{
      position:fixed;right:18px;bottom:22px;z-index:2147483646;
      height:44px;padding:0 16px;border:none;border-radius:999px;
      background:#1d4ed8;color:#fff;font:700 13px/44px system-ui,sans-serif;
      box-shadow:0 10px 28px rgba(29,78,216,.4);cursor:pointer;
    }
    #cld-fab:hover{filter:brightness(1.08)}
    #cld-panel{
      position:fixed;right:18px;bottom:78px;width:min(440px,94vw);max-height:72vh;
      z-index:2147483647;background:#0b1220;color:#e5e7eb;border-radius:14px;
      box-shadow:0 18px 50px rgba(0,0,0,.4);display:flex;flex-direction:column;
      font:13px/1.45 system-ui,sans-serif;overflow:hidden;
    }
    #cld-panel .hd{
      display:flex;align-items:center;justify-content:space-between;gap:8px;
      padding:12px 14px;border-bottom:1px solid #1f2937;font-weight:700;
    }
    #cld-panel .hd button{
      border:none;background:#111827;color:#e5e7eb;border-radius:8px;
      padding:6px 10px;cursor:pointer;font-weight:600;
    }
    #cld-panel .tools{
      display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px;border-bottom:1px solid #1f2937;
    }
    #cld-panel .tools button{
      border:none;border-radius:8px;padding:7px 10px;cursor:pointer;font-weight:700;color:#fff;
      background:#2563eb;
    }
    #cld-panel .tools button.s2{background:#0f766e}
    #cld-panel .tools button.s3{background:#7c3aed}
    #cld-panel .tools button.s4{background:#b45309}
    #cld-panel .tools button.s5{background:#334155}
    #cld-panel .list{overflow:auto;padding:8px 12px 14px;flex:1}
    #cld-panel .row{
      padding:8px 0;border-bottom:1px solid #1f2937;
    }
    #cld-panel .row:last-child{border-bottom:0}
    #cld-panel .name{font-weight:600;color:#f9fafb;word-break:break-all;margin-bottom:4px}
    #cld-panel .url{color:#93c5fd;font-size:12px;word-break:break-all;opacity:.9}
    #cld-panel .settings{padding:10px 12px 14px;border-top:1px solid #1f2937;display:none}
    #cld-panel .settings.show{display:block}
    #cld-panel .settings label{display:block;margin:8px 0 4px;color:#9ca3af}
    #cld-panel .settings input{
      width:100%;box-sizing:border-box;border:1px solid #374151;border-radius:8px;
      background:#111827;color:#e5e7eb;padding:8px 10px;
    }
    #cld-toast{
      position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);
      z-index:2147483647;background:#111827;color:#fff;padding:10px 16px;border-radius:10px;
      opacity:0;pointer-events:none;transition:.2s;max-width:90vw;text-align:center;
      box-shadow:0 8px 24px rgba(0,0,0,.3);
    }
    #cld-toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
  `);

  let currentItems = [];

  function showPanel(items) {
    currentItems = (items || []).filter((x) => x && x.url);
    const old = document.getElementById("cld-panel");
    if (old) old.remove();

    const box = document.createElement("div");
    box.id = "cld-panel";
    box.innerHTML = `
      <div class="hd">
        <span>CloudLink Desktop · ${currentItems.length} 个文件</span>
        <div>
          <button type="button" id="cld-set">设置</button>
          <button type="button" id="cld-close">关闭</button>
        </div>
      </div>
      <div class="tools">
        <button type="button" data-act="copy-all">复制全部直链</button>
        <button type="button" class="s2" data-act="idm">导出 IDM/MDM (.ef2)</button>
        <button type="button" class="s3" data-act="mdm">复制给 MDM (Ctrl+B)</button>
        <button type="button" class="s3" data-act="mdm-txt">导出 MDM 文本</button>
        <button type="button" class="s4" data-act="aria2">推送 Aria2</button>
        <button type="button" class="s5" data-act="aria2c">复制 aria2c</button>
        <button type="button" class="s5" data-act="curl">复制 curl</button>
      </div>
      <div class="list"></div>
      <div class="settings" id="cld-settings">
        <label>Aria2 RPC 地址</label>
        <input id="cld-aria2-url" />
        <label>Aria2 Token（可空）</label>
        <input id="cld-aria2-token" />
        <label>下载目录 dir（可空）</label>
        <input id="cld-aria2-dir" />
        <div style="margin-top:10px">
          <button type="button" id="cld-save-set" style="border:none;border-radius:8px;padding:8px 12px;background:#2563eb;color:#fff;font-weight:700;cursor:pointer">保存设置</button>
        </div>
        <p style="color:#9ca3af;margin:10px 0 0;font-size:12px">
          <b>IDM</b>：导出 .ef2 → 任务 → 导入 → 从 EF2 文件导入。<br/>
          <b>Mister Download Manager (MDM)</b>：<br/>
          · 推荐：同一 .ef2 → 任务 → 导入 → 从 IDM 导出文件（带 referer）<br/>
          · 或点「复制给 MDM」后在 MDM 按 <b>Ctrl+B</b>（从剪贴板批量添加）<br/>
          · 或「导出 MDM 文本」→ 任务 → 导入 → 从文本文件
        </p>
      </div>
    `;
    document.documentElement.appendChild(box);

    const list = box.querySelector(".list");
    currentItems.forEach((it) => {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `<div class="name"></div><div class="url"></div>`;
      row.querySelector(".name").textContent = it.name || "file";
      row.querySelector(".url").textContent = it.url;
      list.appendChild(row);
    });

    box.querySelector("#cld-close").onclick = () => box.remove();
    box.querySelector("#cld-set").onclick = () => {
      box.querySelector("#cld-settings").classList.toggle("show");
    };
    box.querySelector("#cld-aria2-url").value = cfg("aria2Url");
    box.querySelector("#cld-aria2-token").value = cfg("aria2Token");
    box.querySelector("#cld-aria2-dir").value = cfg("aria2Dir");
    box.querySelector("#cld-save-set").onclick = () => {
      setCfg("aria2Url", box.querySelector("#cld-aria2-url").value.trim());
      setCfg("aria2Token", box.querySelector("#cld-aria2-token").value.trim());
      setCfg("aria2Dir", box.querySelector("#cld-aria2-dir").value.trim());
      toast("设置已保存");
    };

    box.querySelector(".tools").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-act]");
      if (!btn) return;
      const act = btn.getAttribute("data-act");
      if (!currentItems.length) return toast("没有可处理的链接");
      if (act === "copy-all") copyText(currentItems.map((x) => x.url).join("\n"));
      // IDM 与 MDM 共用 .ef2（MDM 官方支持导入 IDM 导出文件）
      if (act === "idm") downloadTextFile("cloudlink-idm.ef2", toIDMEf2(currentItems));
      // Mister Download Manager：复制 URL 列表，用户在 MDM 中 Ctrl+B
      if (act === "mdm") {
        copyText(toMDMUrlList(currentItems));
        toast("已复制 URL 列表，请在 MDM 中按 Ctrl+B");
      }
      // 导出纯文本 / Markdown，便于 MDM「导入 → 从文本文件」
      if (act === "mdm-txt") {
        const body =
          toMDMUrlList(currentItems) +
          "\n\n# markdown\n" +
          toMDMMarkdown(currentItems) +
          "\n\n# angle-brackets\n" +
          toMDMAngle(currentItems);
        downloadTextFile("cloudlink-mdm.txt", body);
        copyText(toMDMUrlList(currentItems));
      }
      if (act === "aria2") pushAria2(currentItems);
      if (act === "aria2c") copyText(toAria2cLines(currentItems));
      if (act === "curl") copyText(toCurlLines(currentItems));
    });
  }

  function fab(onClick) {
    if (document.getElementById("cld-fab")) return;
    const btn = document.createElement("button");
    btn.id = "cld-fab";
    btn.type = "button";
    btn.textContent = "CloudLink";
    btn.onclick = onClick;
    document.documentElement.appendChild(btn);
  }

  // ---------- Google Drive ----------
  function gdriveId(url) {
    const u = url || HREF;
    let m = u.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (m) return m[1];
    m = u.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (m) return m[1];
    m = u.match(/\/d\/([a-zA-Z0-9_-]+)/);
    return m ? m[1] : null;
  }
  function gdriveUrl(id) {
    return `https://drive.usercontent.google.com/download?id=${id}&export=download&authuser=0&confirm=t`;
  }

  function collectGoogle() {
    const items = [];
    const id = gdriveId();
    if (id && /\/file\/d\//.test(PATH)) {
      let name = document.title.replace(/\s*-\s*Google Drive\s*$/i, "").trim() || id;
      items.push({
        name,
        url: gdriveUrl(id),
        referer: "https://drive.google.com/",
      });
      return items;
    }
    const seen = new Set();
    document.querySelectorAll("[data-id]").forEach((n) => {
      const fid = n.getAttribute("data-id");
      if (!fid || fid.length < 10 || seen.has(fid)) return;
      const label = (n.getAttribute("aria-label") || n.textContent || "").trim();
      if (/folder|文件夹/i.test(label) && !/\.\w{1,8}\b/.test(label)) return;
      seen.add(fid);
      const name =
        (n.querySelector(".Q5txwe, .KL4NAf, .DNoYtb") || {}).textContent ||
        label.split(",")[0] ||
        fid;
      items.push({
        name: String(name).trim().slice(0, 180),
        url: gdriveUrl(fid),
        referer: "https://drive.google.com/",
      });
    });
    return items;
  }

  // ---------- OneDrive / SharePoint ----------
  function collectOneDrive() {
    const items = [];
    const page = HREF.split("#")[0];
    try {
      const u = new URL(page);
      if (u.hostname.includes("onedrive.live.com")) {
        if (u.pathname.includes("/redir")) {
          u.pathname = u.pathname.replace("/redir", "/download");
          items.push({
            name: document.title || "onedrive-file",
            url: u.toString(),
            referer: location.origin + "/",
          });
        } else if (u.searchParams.has("resid") || u.searchParams.has("cid")) {
          u.searchParams.set("download", "1");
          items.push({
            name: document.title || "onedrive-file",
            url: u.toString(),
            referer: location.origin + "/",
          });
        }
      }
      if (u.hostname.includes("sharepoint.com") || u.hostname.includes("sharepoint.cn")) {
        const u2 = new URL(page);
        u2.searchParams.set("download", "1");
        items.push({
          name: document.title || "sharepoint-file",
          url: u2.toString(),
          referer: location.origin + "/",
        });
      }
    } catch (_) {}

    document.querySelectorAll("a[href]").forEach((a) => {
      const href = a.href || "";
      if (!/download/i.test(href) && !/download\.aspx/i.test(href)) return;
      const name = (a.textContent || a.getAttribute("aria-label") || "file").trim().slice(0, 180);
      items.push({ name, url: href, referer: location.origin + "/" });
    });

    // 去重
    const map = new Map();
    items.forEach((it) => {
      if (it.url && !map.has(it.url)) map.set(it.url, it);
    });
    return [...map.values()];
  }

  // ---------- Dropbox ----------
  function dropboxDirect(url) {
    try {
      const u = new URL(url);
      if (!u.hostname.includes("dropbox.com")) return url;
      // 只有文件/分享页加 dl=1 才是直链；对首页、目录页、helpcenter 之类硬加 dl=1
      // 只会拿到一段错误页 HTML，点了反而更迷糊
      const isFile =
        /^\/(s|sh|scl\/fi|scl\/aj)\//i.test(u.pathname) ||
        /\/(?:s|sh)\/[A-Za-z0-9_-]{6,}/.test(u.pathname);
      if (!isFile) return url;
      u.searchParams.set("dl", "1");
      return u.toString();
    } catch (_) {}
    return url;
  }

  function collectDropbox() {
    const items = [];
    const page = HREF.split("#")[0];
    let name = document.title.replace(/\s*-\s*Dropbox\s*$/i, "").trim() || "dropbox-file";
    items.push({
      name,
      url: dropboxDirect(page),
      referer: "https://www.dropbox.com/",
    });
    document.querySelectorAll("a[href*='dropbox.com'], a[href*='dropboxusercontent.com']").forEach((a) => {
      if (!a.href || a.href === page) return;
      items.push({
        name: (a.textContent || "file").trim().slice(0, 120),
        url: dropboxDirect(a.href),
        referer: "https://www.dropbox.com/",
      });
    });
    const map = new Map();
    items.forEach((it) => {
      if (it.url && !map.has(it.url)) map.set(it.url, it);
    });
    return [...map.values()];
  }

  // ---------- boot ----------
  function runCollect() {
    let items = [];
    if (HOST.includes("google.com") || HOST.includes("drive.usercontent.google.com")) {
      items = collectGoogle();
    } else if (
      HOST.includes("onedrive.live.com") ||
      HOST.includes("sharepoint.com") ||
      HOST.includes("sharepoint.cn") ||
      /^www\.1drv\.ms$|^1drv\.ms$/.test(HOST)
    ) {
      if (/^www\.1drv\.ms$|^1drv\.ms$/.test(HOST)) {
        toast("请等待跳转到 OneDrive/SharePoint 页面后再点 CloudLink");
        return;
      }
      items = collectOneDrive();
    } else if (HOST.includes("dropbox.com") || HOST.includes("dropboxusercontent.com")) {
      items = collectDropbox();
    }
    if (!items.length) {
      toast("未解析到下载链接（可打开具体文件/分享页后重试）");
      return;
    }
    showPanel(items);
  }

  function boot() {
    // Google 下载确认页自动点
    if (HOST.includes("drive.usercontent.google.com")) {
      setTimeout(() => {
        const form = document.getElementById("download-form");
        if (form) form.submit();
        else document.getElementById("uc-download-link")?.click();
      }, 400);
    }
    fab(runCollect);
    // 悬浮按钮真隐藏（display:none），状态记在本地
    const CLD_FAB_HIDDEN = 'cld.fabHidden';
    const applyFabHidden = () => {
      const btn = document.getElementById("cld-fab");
      if (!btn) return;
      let hid = false;
      try { hid = localStorage.getItem(CLD_FAB_HIDDEN) === '1'; } catch (e) {}
      btn.style.display = hid ? 'none' : '';
    };
    applyFabHidden();
    PCP.reg('收集本页链接（打开面板）', () => { try { runCollect(); } catch (e) {} });
    PCP.reg('🙈 隐藏悬浮按钮', () => {
      try { localStorage.setItem(CLD_FAB_HIDDEN, '1'); } catch (e) {}
      applyFabHidden();
      toast('已隐藏悬浮按钮，面板里可随时恢复');
    });
    PCP.reg('👁 显示悬浮按钮', () => {
      try { localStorage.removeItem(CLD_FAB_HIDDEN); } catch (e) {}
      applyFabHidden();
      toast('已显示悬浮按钮');
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
