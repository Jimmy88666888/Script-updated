// ==UserScript==
// @name              🖥️ CloudLink PC
// @name:en      🖥️ CloudLink PC
// @name:fr      🖥️ CloudLink PC - Liens directs (ordinateur)
// @name:zh-CN     🖥️ 国际网盘直链助手（电脑版）
// @namespace         local.edge-userscripts/CloudLink
// @version      11.3.1.1.0
// @description  国际网盘电脑直链助手：Google Drive / OneDrive / Dropbox。支持复制直链、IDM(.ef2)、Mister Download Manager(MDM)、Aria2 RPC、curl/aria2c。
// @description:en  Direct-link helper for international cloud drives: Google Drive / OneDrive / Dropbox. Copy direct links; export to IDM (.ef2), Mister Download Manager (MDM), Aria2 RPC, curl/aria2c.
// @description:fr  Assistant de liens directs pour les services cloud internationaux : Google Drive / OneDrive / Dropbox. Copie de liens directs, export IDM (.ef2), Mister Download Manager, Aria2 RPC, curl/aria2c.
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-20 11.3.1.1.0 三种语言 @name 统一加 🖥️ 前缀（原只有中文名带）
// @changelog   2026-12-20 11.3.1.0.0 中文名补 🖥️ 前缀，中文界面下与英文名一致显示为「🖥️ …」；其余不变
// @changelog   2026-12-20 11.3.0.0.0 面板文案补齐中英法三语（标题、快捷键、说明段、toast 全部走 tr()），标题栏 中 / EN / FR 语言切换；快捷键区改为 / 上滚、* 下滚并与代码一致；@name 补法文名
// @changelog   2026-12-16 11.2.0.0.0 去掉多出来的第二层面板：插件菜单「⚙️ 工具面板：开启 / 关闭」和 Ctrl+Alt+K 直接开 / 关 CloudLink 自己的总面板；插件菜单新增「悬浮按钮」开关一项（显示中 / 已隐藏，点了即切，真 display:none）；面板里的收集链接、隐藏按钮等重复项清理掉
// @changelog   2026-12-16 11.1.0.0.0 插件菜单只留「⚙️ 工具面板：开启 / 关闭」，收集本页链接等原菜单项全部并入悬浮面板；新增「隐藏 / 显示悬浮按钮」（display:none 真隐藏）；面板快捷键 Ctrl+Alt+K

// @author       Jackson Smith
// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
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
// @grant             GM_registerMenuCommand
// @grant             GM_unregisterMenuCommand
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

/* ===== 电脑端工具面板（PCP v3）：不再自带第二层窗口，全部并入脚本自己的总面板 =====
   规则：
   - 标签里带「名单 / 白名单 / 黑名单」的条目仍注册进油猴插件菜单（真正必要项）；
   - 其余条目不再占用插件菜单，改为挂进脚本自身面板底部（PCP.mount(面板根节点)）；
   - 插件菜单固定两项「⚙️ 工具面板：开启 / 关闭」，直接调用脚本自身面板的开 / 关；
   - PCP.bindHotkey('Ctrl+Alt+X') 绑的快捷键同样直接开 / 关自身面板。 */
function __mkPCPanel(key, titleText) {
  var entries = [];
  var seq = 0;
  var adapter = null;

  var realReg = (typeof GM_registerMenuCommand === 'function') ? GM_registerMenuCommand : null;
  var realUnreg = (typeof GM_unregisterMenuCommand === 'function') ? GM_unregisterMenuCommand : null;

  function isMenuBound(label) {
    return /名单|白名单|黑名单/.test(String(label));
  }
  function isSettingRow(label) {
    return /设置|面板|配置|选项/.test(String(label));
  }

  /* 把一行做成按钮，内联样式，浅色 / 深色面板都能看清 */
  function makeRow(label, fn) {
    var row = document.createElement('button');
    row.type = 'button';
    row.title = String(label);
    row.textContent = String(label);
    row.style.cssText = [
      'display:block', 'width:100%', 'box-sizing:border-box', 'text-align:left',
      'margin:0', 'padding:7px 10px', 'border-radius:8px',
      'border:1px solid rgba(127,127,127,.4)', 'background:rgba(127,127,127,.12)',
      'color:inherit', 'font:inherit', 'font-size:12px', 'line-height:1.35',
      'cursor:pointer', 'white-space:normal'
    ].join(';');
    row.addEventListener('mouseenter', function () { row.style.background = 'rgba(127,127,127,.22)'; });
    row.addEventListener('mouseleave', function () { row.style.background = 'rgba(127,127,127,.12)'; });
    row.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      try { Promise.resolve().then(fn); } catch (err) {
        try { console.warn('[PCP]', err); } catch (_) {}
      }
    });
    return row;
  }

  /* 面板底部那一块：设置组在前、操作组在后 */
  function block() {
    var box = document.createElement('div');
    box.className = 'pcp-mount';
    box.style.cssText = 'margin:10px 0 2px;padding-top:8px;border-top:1px dashed rgba(127,127,127,.45);display:flex;flex-direction:column;gap:6px';
    var head = document.createElement('div');
    head.textContent = '工具（' + (titleText || key) + '）';
    head.style.cssText = 'font-size:11px;letter-spacing:.06em;opacity:.7';
    box.appendChild(head);
    var groups = { '设置': [], '操作': [] };
    entries.forEach(function (en) {
      if (en.inMenu || en.hide) return;
      (isSettingRow(en.label) ? groups['设置'] : groups['操作']).push(en);
    });
    var any = false;
    ['设置', '操作'].forEach(function (g) {
      if (!groups[g].length) return;
      any = true;
      var sec = document.createElement('div');
      sec.textContent = g;
      sec.style.cssText = 'font-size:11px;opacity:.55;margin-top:2px';
      box.appendChild(sec);
      groups[g].forEach(function (en) { box.appendChild(makeRow(en.label, en.fn)); });
    });
    if (!any) {
      var em = document.createElement('div');
      em.textContent = '没有额外工具项。';
      em.style.cssText = 'font-size:11px;opacity:.6';
      box.appendChild(em);
    }
    return box;
  }

  /* 挂进脚本自身面板（重复调用只挂一次，且没有条目时不挂） */
  function mount(el) {
    try {
      if (!el) return null;
      var has = false;
      entries.forEach(function (en) { if (!en.inMenu && !en.hide) has = true; });
      if (!has) return null;
      if (el.querySelector && el.querySelector('.pcp-mount')) return el.querySelector('.pcp-mount');
      var b = block();
      el.appendChild(b);
      return b;
    } catch (e) {
      try { console.warn('[PCP] mount', e); } catch (_) {}
      return null;
    }
  }

  /* opt.block === false：这条只走插件菜单 / 脚本自身菜单，不进面板底部的工具区 */
  function reg(label, fn, opt) {
    var id = 'e' + (++seq);
    var en = { id: id, label: label, fn: fn, realId: null, inMenu: false, hide: !!(opt && opt.block === false) };
    entries.push(en);
    if (isMenuBound(label) && realReg) {
      try { en.realId = realReg(label, fn); en.inMenu = true; } catch (e) {}
    }
    return id;
  }
  function unreg(id) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].id === id) {
        if (entries[i].realId && realUnreg) { try { realUnreg(entries[i].realId); } catch (e) {} }
        entries.splice(i, 1);
        return;
      }
    }
  }

  /* 接管脚本自己的总面板：open / close / isOpen 三个真函数 */
  function attach(a) {
    adapter = a || null;
    return true;
  }
  function isOn() {
    try { return !!(adapter && adapter.isOpen && adapter.isOpen()); } catch (e) { return false; }
  }
  function open() {
    try {
      if (adapter && adapter.open) { adapter.open(); return true; }
    } catch (e) { try { console.warn('[PCP] open', e); } catch (_) {} }
    return false;
  }
  function close() {
    try {
      if (adapter && adapter.close) { adapter.close(); return true; }
    } catch (e) { try { console.warn('[PCP] close', e); } catch (_) {} }
    return false;
  }
  function toggle() {
    if (isOn()) close(); else open();
  }

  /* 插件菜单固定两项：直接开 / 关脚本自己的总面板 */
  if (realReg) {
    try { realReg('⚙️ 工具面板：开启', function () { open(); }); } catch (e) {}
    try { realReg('⚙️ 工具面板：关闭', function () { close(); }); } catch (e) {}
  }

  /* 快捷键：'Ctrl+Alt+H' 这类写法，同样是开 / 关自身面板 */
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

  /* 悬浮按钮显隐：菜单里固定一项，点一下切换，文案跟着状态走 */
  var fabAdapter = null;
  var fabMenuId = null;

  function fabHidden() {
    try { return !!(fabAdapter && fabAdapter.isHidden && fabAdapter.isHidden()); } catch (e) { return false; }
  }
  function refreshFabMenu() {
    if (!realReg || !fabAdapter) return;
    if (fabMenuId && realUnreg) { try { realUnreg(fabMenuId); } catch (e) {} }
    var label = fabAdapter.label || '悬浮按钮';
    var text = fabHidden() ? '👁 ' + label + '：已隐藏（点击显示）' : '🙈 ' + label + '：显示中（点击隐藏）';
    try {
      fabMenuId = realReg(text, function () {
        try { fabAdapter.setHidden(!fabHidden()); } catch (e) {
          try { console.warn('[PCP] fab', e); } catch (_) {}
        }
        refreshFabMenu();
      });
    } catch (e) {}
  }
  function attachFab(a) {
    fabAdapter = a || null;
    if (fabAdapter) refreshFabMenu();
    return true;
  }

  return {
    reg: reg, unreg: unreg, attach: attach, attachFab: attachFab, mount: mount, block: block,
    open: open, close: close, toggle: toggle, isOn: isOn,
    bindHotkey: bindHotkey, list: function () { return entries.slice(); }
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

  /* ===== 面板三语（中 / EN / FR）=====
     语言存在 GM 存储里（key: cld-lang），没有 GM_* 时退回 localStorage。
     面板内所有静态文案走 data-i18n 标记（说明段用 helpHtml），toast 走 tr()，切换后立即更新文本节点。 */
  const LANG_KEY = "cld-lang";
  const LANGS = ["zh", "en", "fr"];
  const LANG_LABEL = { zh: "中", en: "EN", fr: "FR" };
  const I18N = {
    zh: {
      hdTitle: "{n} 个文件",
      set: "设置",
      close: "关闭",
      copyAll: "复制全部直链",
      idm: "导出 IDM/MDM (.ef2)",
      mdm: "复制给 MDM (Ctrl+B)",
      mdmTxt: "导出 MDM 文本",
      aria2: "推送 Aria2",
      aria2c: "复制 aria2c",
      curl: "复制 curl",
      file: "文件",
      lbAria2Url: "Aria2 RPC 地址",
      lbAria2Token: "Aria2 Token（可空）",
      lbAria2Dir: "下载目录 dir（可空）",
      save: "保存设置",
      helpHtml: "<b>IDM</b>：导出 .ef2 → 任务 → 导入 → 从 EF2 文件导入。<br/>" +
        "<b>Mister Download Manager (MDM)</b>：<br/>" +
        "· 推荐：同一 .ef2 → 任务 → 导入 → 从 IDM 导出文件（带 referer）<br/>" +
        "· 或点「复制给 MDM」后在 MDM 按 <b>Ctrl+B</b>（从剪贴板批量添加）<br/>" +
        "· 或「导出 MDM 文本」→ 任务 → 导入 → 从文本文件",
      keysHd: "快捷键",
      keyToggleDesc: "打开 / 关闭本面板",
      keyEscDesc: "关闭本面板",
      keyNumpadMul: "NumpadMultiply（兼容 *）",
      keyUpDesc: "文件列表上滚",
      keyNumpadDiv: "NumpadDivide（兼容 /）",
      keyDownDesc: "文件列表下滚",
      noCopy: "没有可复制的内容",
      copied: "已复制到剪贴板",
      copyFail: "复制失败",
      exported: "已导出 {name}",
      aria2Done: "Aria2 推送完成：成功 {ok}，失败 {fail}",
      saved: "设置已保存",
      noLinks: "没有可处理的链接",
      mdmCopied: "已复制 URL 列表，请在 MDM 中按 Ctrl+B",
      waitRedirect: "请等待跳转到 OneDrive/SharePoint 页面后再点 CloudLink",
      noLinksParsed: "未解析到下载链接（可打开具体文件/分享页后重试）",
      fabHiddenMsg: "已隐藏悬浮按钮",
      fabShownMsg: "已显示悬浮按钮"
    },
    en: {
      hdTitle: "{n} files",
      set: "Settings",
      close: "Close",
      copyAll: "Copy all direct links",
      idm: "Export for IDM/MDM (.ef2)",
      mdm: "Copy for MDM (Ctrl+B)",
      mdmTxt: "Export MDM text",
      aria2: "Push to Aria2",
      aria2c: "Copy aria2c",
      curl: "Copy curl",
      file: "File",
      lbAria2Url: "Aria2 RPC address",
      lbAria2Token: "Aria2 token (optional)",
      lbAria2Dir: "Download dir (optional)",
      save: "Save settings",
      helpHtml: "<b>IDM</b>: export the .ef2 file → Tasks → Import → Import from EF2 file.<br/>" +
        "<b>Mister Download Manager (MDM)</b>:<br/>" +
        "· Recommended: the same .ef2 → Tasks → Import → Import from IDM exported file (with referer)<br/>" +
        "· Or click “Copy for MDM”, then press <b>Ctrl+B</b> in MDM (batch add from clipboard)<br/>" +
        "· Or “Export MDM text” → Tasks → Import → From text file",
      keysHd: "Shortcuts",
      keyToggleDesc: "Open / close this panel",
      keyEscDesc: "Close this panel",
      keyNumpadMul: "NumpadMultiply (also *)",
      keyUpDesc: "Scroll the file list up",
      keyNumpadDiv: "NumpadDivide (also /)",
      keyDownDesc: "Scroll the file list down",
      noCopy: "Nothing to copy",
      copied: "Copied to clipboard",
      copyFail: "Copy failed",
      exported: "Exported {name}",
      aria2Done: "Aria2 push finished: {ok} succeeded, {fail} failed",
      saved: "Settings saved",
      noLinks: "No links to process",
      mdmCopied: "URL list copied — press Ctrl+B in MDM",
      waitRedirect: "Wait until the OneDrive/SharePoint page loads, then click CloudLink",
      noLinksParsed: "No download links found (open a specific file or share page and retry)",
      fabHiddenMsg: "Floating button hidden",
      fabShownMsg: "Floating button shown"
    },
    fr: {
      hdTitle: "{n} fichier(s)",
      set: "Réglages",
      close: "Fermer",
      copyAll: "Copier tous les liens directs",
      idm: "Exporter pour IDM/MDM (.ef2)",
      mdm: "Copier pour MDM (Ctrl+B)",
      mdmTxt: "Exporter le texte MDM",
      aria2: "Envoyer vers Aria2",
      aria2c: "Copier la commande aria2c",
      curl: "Copier la commande curl",
      file: "Fichier",
      lbAria2Url: "Adresse RPC Aria2",
      lbAria2Token: "Jeton Aria2 (facultatif)",
      lbAria2Dir: "Répertoire de téléchargement (facultatif)",
      save: "Enregistrer",
      helpHtml: "<b>IDM</b> : exporter le fichier .ef2 → Tâches → Importer → Importer depuis un fichier EF2.<br/>" +
        "<b>Mister Download Manager (MDM)</b> :<br/>" +
        "· Recommandé : le même .ef2 → Tâches → Importer → Importer depuis un fichier exporté d’IDM (avec referer)<br/>" +
        "· Ou cliquez sur « Copier pour MDM », puis appuyez sur <b>Ctrl+B</b> dans MDM (ajout par lot depuis le presse-papiers)<br/>" +
        "· Ou « Exporter le texte MDM » → Tâches → Importer → Depuis un fichier texte",
      keysHd: "Raccourcis",
      keyToggleDesc: "Ouvrir / fermer ce panneau",
      keyEscDesc: "Fermer ce panneau",
      keyNumpadMul: "NumpadMultiply (aussi *)",
      keyUpDesc: "Faire défiler la liste vers le haut",
      keyNumpadDiv: "NumpadDivide (aussi /)",
      keyDownDesc: "Faire défiler la liste vers le bas",
      noCopy: "Rien à copier",
      copied: "Copié dans le presse-papiers",
      copyFail: "Échec de la copie",
      exported: "{name} exporté",
      aria2Done: "Envoi Aria2 terminé : {ok} réussis, {fail} échoués",
      saved: "Réglages enregistrés",
      noLinks: "Aucun lien à traiter",
      mdmCopied: "Liste d’URL copiée — appuyez sur Ctrl+B dans MDM",
      waitRedirect: "Attendez le chargement de la page OneDrive/SharePoint, puis cliquez sur CloudLink",
      noLinksParsed: "Aucun lien de téléchargement détecté (ouvrez un fichier ou une page de partage, puis réessayez)",
      fabHiddenMsg: "Bouton flottant masqué",
      fabShownMsg: "Bouton flottant affiché"
    }
  };

  function readLang() {
    let v = null;
    try { if (typeof GM_getValue === "function") v = GM_getValue(LANG_KEY, "zh"); } catch (_) {}
    if (v == null || v === "") { try { v = localStorage.getItem(LANG_KEY); } catch (_) {} }
    v = String(v || "zh").trim().toLowerCase();
    return LANGS.indexOf(v) >= 0 ? v : "zh";
  }
  let lang = readLang();

  function setLang(code) {
    lang = LANGS.indexOf(code) >= 0 ? code : "zh";
    let stored = false;
    try {
      if (typeof GM_setValue === "function") { GM_setValue(LANG_KEY, lang); stored = true; }
    } catch (_) {}
    if (!stored) { try { localStorage.setItem(LANG_KEY, lang); } catch (_) {} }
    return lang;
  }

  /* 用 tr 而不是 t：面板里多处局部变量叫 t（事件目标 / 文本），避免遮蔽 */
  function tr(key, vars) {
    const pack = I18N[lang] || I18N.zh;
    let s = pack[key];
    if (s == null) s = I18N.zh[key];
    if (s == null) s = key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split("{" + k + "}").join(String(vars[k]));
      });
    }
    return s;
  }

  /* 面板打开时按标记刷新文案；语言切换后直接再调一次即可，不用重建面板 */
  function applyLang(box) {
    const el = box || document.getElementById("cld-panel");
    if (!el) return;
    const title = el.querySelector("#cld-title");
    if (title) title.textContent = "CloudLink Desktop · " + tr("hdTitle", { n: currentItems.length });
    el.querySelectorAll("[data-i18n]").forEach(function (n) {
      n.textContent = tr(n.getAttribute("data-i18n"));
    });
    const help = el.querySelector("#cld-help");
    if (help) help.innerHTML = tr("helpHtml");
    el.querySelectorAll("#cld-lang button[data-lang]").forEach(function (b) {
      const on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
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
    if (!t) return toast(tr("noCopy"));
    try {
      GM_setClipboard(t, "text");
      toast(tr("copied"));
      return;
    } catch (_) {}
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(t).then(
        () => toast(tr("copied")),
        () => toast(tr("copyFail"))
      );
      return;
    }
    toast(tr("copyFail"));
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
    toast(tr("exported", { name: filename }));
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
      toast(tr("aria2Done", { ok: ok, fail: fail }));
    }).catch(() => {
      toast(tr("aria2Done", { ok: ok, fail: fail }));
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
    #cld-panel .hd .hd-btns{display:flex;align-items:center;gap:6px;flex:0 0 auto}
    #cld-panel .hd .lang{display:flex;align-items:center;gap:4px}
    #cld-panel .hd .lang button{
      padding:4px 7px;font-size:11px;line-height:1.2;opacity:.55;
    }
    #cld-panel .hd .lang button.on{opacity:1;background:#2563eb;color:#fff}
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
    #cld-panel .keys{
      flex:0 0 auto;padding:10px 12px 14px;border-top:1px solid #1f2937;
      font-size:12px;line-height:1.6;
    }
    #cld-panel .keys .keys-hd{font-weight:700;color:#f9fafb;margin-bottom:6px}
    #cld-panel .keys .keys-row{display:flex;gap:8px;align-items:baseline}
    #cld-panel .keys .keys-row b{flex:0 0 auto;color:#93c5fd;font-weight:600}
    #cld-panel .keys .keys-row span{color:#9ca3af}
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

    const panelVer = (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || '';
    const box = document.createElement("div");
    box.id = "cld-panel";
    box.innerHTML = `
      <div class="hd">
        <span id="cld-title"></span>${panelVer ? ` <span class="cld-ver" style="margin-left:6px;font-size:11px;font-weight:normal;opacity:.55;">v${panelVer}</span>` : ''}
        <div class="hd-btns">
          <div class="lang" id="cld-lang" role="group" aria-label="Language">
            <button type="button" data-lang="zh">中</button>
            <button type="button" data-lang="en">EN</button>
            <button type="button" data-lang="fr">FR</button>
          </div>
          <button type="button" id="cld-set" data-i18n="set">设置</button>
          <button type="button" id="cld-close" data-i18n="close">关闭</button>
        </div>
      </div>
      <div class="tools">
        <button type="button" data-act="copy-all" data-i18n="copyAll">复制全部直链</button>
        <button type="button" class="s2" data-act="idm" data-i18n="idm">导出 IDM/MDM (.ef2)</button>
        <button type="button" class="s3" data-act="mdm" data-i18n="mdm">复制给 MDM (Ctrl+B)</button>
        <button type="button" class="s3" data-act="mdm-txt" data-i18n="mdmTxt">导出 MDM 文本</button>
        <button type="button" class="s4" data-act="aria2" data-i18n="aria2">推送 Aria2</button>
        <button type="button" class="s5" data-act="aria2c" data-i18n="aria2c">复制 aria2c</button>
        <button type="button" class="s5" data-act="curl" data-i18n="curl">复制 curl</button>
      </div>
      <div class="list"></div>
      <div class="settings" id="cld-settings">
        <label data-i18n="lbAria2Url">Aria2 RPC 地址</label>
        <input id="cld-aria2-url" />
        <label data-i18n="lbAria2Token">Aria2 Token（可空）</label>
        <input id="cld-aria2-token" />
        <label data-i18n="lbAria2Dir">下载目录 dir（可空）</label>
        <input id="cld-aria2-dir" />
        <div style="margin-top:10px">
          <button type="button" id="cld-save-set" data-i18n="save" style="border:none;border-radius:8px;padding:8px 12px;background:#2563eb;color:#fff;font-weight:700;cursor:pointer">保存设置</button>
        </div>
        <p id="cld-help" style="color:#9ca3af;margin:10px 0 0;font-size:12px"></p>
      </div>
      <div class="keys" id="cld-keys">
        <div class="keys-hd" data-i18n="keysHd">快捷键</div>
        <div class="keys-row"><b>Ctrl+Alt+K</b><span data-i18n="keyToggleDesc">打开 / 关闭本面板</span></div>
        <div class="keys-row"><b>Esc</b><span data-i18n="keyEscDesc">关闭本面板</span></div>
        <div class="keys-row"><b data-i18n="keyNumpadDiv">NumpadDivide（兼容 /）</b><span data-i18n="keyUpDesc">文件列表上滚</span></div>
        <div class="keys-row"><b data-i18n="keyNumpadMul">NumpadMultiply（兼容 *）</b><span data-i18n="keyDownDesc">文件列表下滚</span></div>
      </div>
    `;
    document.documentElement.appendChild(box);
    try { PCP.mount(box); } catch (e) {}

    /* 语言：标题栏 中 / EN / FR，点一下立刻刷新整块面板文案 */
    applyLang(box);
    const langBar = box.querySelector("#cld-lang");
    if (langBar) {
      langBar.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-lang]");
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        setLang(btn.getAttribute("data-lang"));
        applyLang(box);
      });
    }

    /* 面板快捷键：Esc 关闭；数字区 * / 滚动文件列表（只在面板打开、焦点不在输入框时生效） */
    const keyList = box.querySelector(".list");
    const onPanelKey = (e) => {
      if (!document.contains(box)) {
        document.removeEventListener("keydown", onPanelKey, true);
        return;
      }
      const t = e.target;
      if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ""))) return;
      if (e.key === "Escape") {
        document.removeEventListener("keydown", onPanelKey, true);
        box.remove();
        return;
      }
      const up = e.code === "NumpadDivide" || e.key === "/";
      const down = e.code === "NumpadMultiply" || e.key === "*";
      if (!up && !down) return;
      e.preventDefault();
      if (keyList) keyList.scrollTop += up ? -80 : 80;
    };
    document.addEventListener("keydown", onPanelKey, true);

    const list = box.querySelector(".list");
    currentItems.forEach((it) => {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `<div class="name"></div><div class="url"></div>`;
      row.querySelector(".name").textContent = it.name || tr("file");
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
      toast(tr("saved"));
    };

    box.querySelector(".tools").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-act]");
      if (!btn) return;
      const act = btn.getAttribute("data-act");
      if (!currentItems.length) return toast(tr("noLinks"));
      if (act === "copy-all") copyText(currentItems.map((x) => x.url).join("\n"));
      // IDM 与 MDM 共用 .ef2（MDM 官方支持导入 IDM 导出文件）
      if (act === "idm") downloadTextFile("cloudlink-idm.ef2", toIDMEf2(currentItems));
      // Mister Download Manager：复制 URL 列表，用户在 MDM 中 Ctrl+B
      if (act === "mdm") {
        copyText(toMDMUrlList(currentItems));
        toast(tr("mdmCopied"));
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
        toast(tr("waitRedirect"));
        return;
      }
      items = collectOneDrive();
    } else if (HOST.includes("dropbox.com") || HOST.includes("dropboxusercontent.com")) {
      items = collectDropbox();
    }
    if (!items.length) {
      toast(tr("noLinksParsed"));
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
    PCP.attach({
      open: () => { try { runCollect(); } catch (e) {} },
      close: () => { const p = document.getElementById('cld-panel'); if (p) p.remove(); },
      isOpen: () => !!document.getElementById('cld-panel')
    });
    PCP.attachFab({
      label: '悬浮按钮',
      isHidden: () => { try { return localStorage.getItem(CLD_FAB_HIDDEN) === '1'; } catch (e) { return false; } },
      setHidden: (h) => {
        try { h ? localStorage.setItem(CLD_FAB_HIDDEN, '1') : localStorage.removeItem(CLD_FAB_HIDDEN); } catch (e) {}
        applyFabHidden();
        toast(h ? tr('fabHiddenMsg') : tr('fabShownMsg'));
      }
    });
    // 悬浮按钮显隐由插件菜单的「悬浮按钮」项接管（见上面的 PCP.attachFab）
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

