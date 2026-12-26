// ==UserScript==
// @name         🖥️ 多引擎搜索（电脑版）
// @name:zh-CN   🖥️ 多引擎搜索（电脑版）
// @name:en      🖥️ Multi-Engine Search (PC)
// @name:fr      🖥️ Recherche multi-moteurs (PC)
// @namespace    https://github.com/Jimmy88666888/Script-updated
// @version      11.3.4.1.1
// @description  多引擎搜索（电脑版）：一键把关键词分发给 Google / Bing / 百度 / 搜狗 / 360 / DuckDuckGo 等主流引擎，支持自定义引擎、结果页去广告与关键词高亮、跳转链接还原、可疑域名拦截、暗黑护眼、结果多列、解除复制限制
// @description:en  Multi-engine search (PC): dispatch one keyword to Google / Bing / Baidu / Sogou / 360 / DuckDuckGo and more, with custom engines, ad blocking, keyword highlighting, redirect unwrapping, risky-domain filtering, dark mode, multi-column results and copy freedom
// @description:fr  Recherche multi-moteurs (PC) : envoie un mot-clé à Google / Bing / Baidu / Sogou / 360 / DuckDuckGo, moteurs personnalisés, blocage des publicités, surlignage des mots-clés, restauration des liens, blocage de domaines suspects, mode sombre, colonnes multiples et copie débloquée.
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-26 11.3.4.1.1 面板「站点黑白名单」的当前站状态、白名单、黑名单三行收进折叠区：默认只显示一行「展开站点名单 · 白名单 N · 黑名单 M」，点开编辑，默认收起并记住状态，避免名单越长面板越长
// @changelog   2026-12-25 11.3.4.1.0 新增「站点黑白名单」：白名单站点强制运行（跳过登录页与敏感站点闸门）、黑名单站点不做任何页面增强；面板可查看当前站状态并一键加入/移出，名单支持逗号或换行、子域与 *. 写法，随配置一起导出导入
// @changelog   2026-12-24 11.3.4.0.0 云存储新增「多套配置」：地址/用户名/口令可分 3 套保存，下拉一键切换（国内、境外各一套），切换后自动写回
// @changelog   2026-12-24 11.3.3.0.0 诊断修正：目录探测不通时不再判失败
// @changelog   2026-12-24 11.3.2.0.0 云存储新增「诊断」：地址 → 目录 → 写入 → 读回 → 清理 五步自检，目录不存在自动补建；上传/恢复失败提示带上服务器原文
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/multi-engine-search/multi-engine-search.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/multi-engine-search/multi-engine-search.user.js

// @author       Jackson Smith
// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
// @license      MIT
// @icon         https://jimmy88666888.github.io/Script-updated/scripts/Local/multi-engine-search/icon.svg
// @icon64       https://jimmy88666888.github.io/Script-updated/scripts/Local/multi-engine-search/icon.svg
// @match        *://*/*
// @exclude      *://localhost/*
// @exclude      *://127.0.0.1/*
// @exclude      *://*.local/*
// @exclude      *://*.internal/*
// @exclude      *://*.alipay.com/*
// @exclude      *://*.paypal.com/*
// @exclude      *://*.stripe.com/*
// @exclude      *://*.unionpay.com/*
// @exclude      *://*.icbc.com.cn/*
// @exclude      *://*.ccb.com/*
// @run-at       document-end
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @connect      google.com
// @connect      bing.com
// @connect      baidu.com
// @connect      sogou.com
// @connect      so.com
// @connect      duckduckgo.com
// @connect      icons.duckduckgo.com
// @connect      yahoo.com
// @connect      yandex.com
// @connect      search.brave.com
// @connect      ecosia.org
// @connect      startpage.com
// @connect      qwant.com
// @connect      so.toutiao.com
// @connect      quark.sm.cn
// @connect      m.sm.cn
// @connect      *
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

var PCP = __mkPCPanel('mesearch-pc', '多引擎搜索面板');
PCP.bindHotkey('Ctrl+Alt+S');

// 更新日志 / Changelog（仅保留最近 5 次）
// 10.9.2 2026-12-14  修掉脚本菜单不显示：补上 GM_registerMenuCommand 的 @grant 声明；
//                    不支持注销菜单项的管理器退化为固定文案，开关照样可用
// 10.9.1 2026-12-14  面板标题栏新增「⋯」快捷开关：一键开/关多引擎面板与右侧页码；
//                    设置新增「页面美化」，可粘贴自定义 CSS 美化任意网页（可随时关掉）；
//                    同样的两个开关也放进油猴「脚本菜单」，菜单文案实时显示开/关
// 10.9.0 2026-12-14  浅色面板下设置行标题改为深色正文，修掉文字几乎看不清的问题
// 10.8.1 2026-12-14  设置页新增「脚本总开关」：一键暂停后悬浮按钮、面板、翻页面板与结果页增强全部停用，
//                    只在右下角留一个「多引擎已暂停 · 点此恢复」的小按钮；恢复后自动刷新
// 10.8.0 2026-12-13  订阅解析器重写：剥掉 # 行内注释/YAML 头/@if 条件，兼容 adblock「||域名^」与 hosts
//                    写法，自动去重并限 2 万条；命中的结果标题显示「可疑/已屏蔽」醒目标志并标注来源；
//                    搜索结果页与聚合结果都能一键拉黑该站；关键词高亮颜色可自选；
//                    设置新增「配置同步」：导出/导入 JSON，或上传下载到自建 WebDAV 云端
// 10.7.0 2026-12-13  自动翻页首屏不再排队（首屏没铺满时提前预取），并支持全站通用：任意带「下一页」的页面
//                    都能续页；面板新增拖动/锁定位置、深浅主题切换，页面新增浅色主题；补齐 Alt+Shift 快捷键
//                    并在设置页列出说明；右侧面板收起按钮放大到 20px
// 10.6.0 2026-12-13  翻页面板新增页码输入（回车直达第 N 页）、自动翻页改为离底半屏即预载下一页；聚合结果新增
//                    「按引擎分区」开关，各引擎结果分块展示、块头标注引擎与条数
// 10.5.0 2026-12-13  结果页三列铺满全宽、去右栏；右侧贴边翻页面板（页数 / 暂停继续 / 上下页 / 顶底 / 收起），
//                    翻页间隔 900ms（手机 1400ms）并插入「第 N 页已载入」分隔提示，取消 5 页上限
// 10.4.1 2026-12-13  脚本名区分平台：电脑版「多引擎搜索（电脑版）」、手机版「多引擎搜索（手机版）」，中英文名与说明同步
// 10.4.0 2026-12-13  屏蔽规则覆盖自有聚合结果（命中折叠为「已屏蔽 · 域名」一行，可点显示还原，规则/订阅改动即时重算）；
//                    手机版新增「仅 WiFi 下更新订阅」，移动网络下跳过自动拉取，手动「更新订阅」仍强制刷新

(function () {
  'use strict';

  var VERSION = '11.3.1.0.2';
  var FORCE_MOBILE = false;
  var CFG_KEY = 'mes_cfg_v1';
  var MAX_RULES = 20000;   // 单次编译的规则上限，超大订阅只取前 2 万条
  var CUSTOM_COLORS = ['#b39ddb', '#ffab91', '#80cbc4', '#f48fb1', '#c5e1a5', '#90caf9', '#ffe082', '#ce93d8'];

  var DEFAULTS = {
    enabled: true,       // 脚本总开关；关闭后只留一个恢复按钮
    active: ['google', 'bing', 'baidu', 'sogou', 'so360', 'ddg'],
    openMode: 'bg',      // bg=后台标签 | front=前台标签 | current=当前页
    showFab: 'all',      // all | serp | none
    hotkeyOn: true,
    hotkey: 'Alt+S',
    aggLimit: 10,
    adsFilter: true,
    highlight: true,
    hlColor: '#ffd666',
    blkColor: '#e0857d',
    protectRedirect: true, // 拦截可疑跨站强制跳转
    protectHijack: true,   // 防护透明层点击劫持
    protectLog: false,     // 控制台输出拦截日志  // 关键词高亮底色
    unredirect: true,
    clean: true,
    theme: 'none',       // none | dark | warm | light（页面主题）
    panelTheme: 'dark',  // dark | light（面板主题）
    panelLock: false,    // 面板位置锁定
    panelOn: true,       // 多引擎面板总开关（关掉后悬浮按钮隐藏，快捷键仍可临时唤起）
    userCssOn: true,     // 是否启用自定义页面 CSS
    userCss: '',         // 自定义页面 CSS
    panelPos: null,      // { x, y } 面板左上角，null=默认右下角
    pagerAll: true,      // 自动翻页在任意带“下一页”的页面生效
    cols: 2,             // 聚合结果列数 1~3
    serpCols: 2,         // 搜索结果页列数 0=关闭 | 2 | 3
    riskFilter: true,    // 拦截可疑域名结果
    riskDomains: [],     // 自定义黑名单
    riskAllow: [],       // 白名单放行
    siteWl: [],          // 站点白名单：这些站点强制运行（跳过登录页/敏感站点闸门）
    siteBl: [],          // 站点黑名单：这些站点不注入任何页面增强，只留面板与菜单入口
    freeCopy: true,      // 解除复制限制
    lang: 'zh',          // zh | en | fr（真源是 mes-lang，这里只同步一下）
    favicon: true,       // 结果前显示网站图标
    counter: true,       // 结果自动编号
    keywordFilterOn: true,
    keywordFilter: [],   // 屏蔽词（命中标题或摘要即隐藏）
    blockOn: true,       // uBlacklist 兼容的结果屏蔽
    blockRules: '',      // 手动规则，每行一条
    blockSubs: [],       // uBlacklist 订阅 [{ url, on }]
    subsWifiOnly: true,  // 手机端仅在 WiFi 下自动更新订阅（手动更新不受限）
    autoPager: true,     // 滚动到底自动加载下一页
    aggGroup: false,     // 聚合结果按引擎分区展示
    railOn: true,        // 右侧贴边翻页面板
    directJump: true,    // 外链中继页直达
    syncUrl: '',         // 云同步地址（WebDAV / 支持 PUT+GET 的地址）
    syncUser: '',        // 云同步用户名
    syncPass: '',        // 云同步口令
    custom: [],
    lastQuery: ''
  };

  var IS_MOBILE = FORCE_MOBILE;
  if (!IS_MOBILE) {
    try {
      IS_MOBILE = /Android|iPhone|iPad|iPod|Mobile|HarmonyOS|OpenHarmony/i.test(String(navigator.userAgent || '')) ||
        (window.innerWidth <= 820);
    } catch (e) {
      IS_MOBILE = false;
    }
  }

  /* ------------------------------------------------------------------ *
   * 界面语言：中文 / English / Français
   *   面板静态文案走字典（localizeDom 把原中文换成目标语言），
   *   动态文案走 L(zh, en, fr)，带数字 / 名称的用 T(zh, vars) 模板；
   *   当前语言存在 mes-lang，优先 GM_getValue/GM_setValue，没有就走 localStorage
   * ------------------------------------------------------------------ */

  var LANG_KEY = 'mes-lang';
  var LANGS = ['zh', 'en', 'fr'];

  function storeGet(key) {
    var v = null;
    try {
      if (typeof GM_getValue === 'function') v = GM_getValue(key, null);
    } catch (e) {
      v = null;
    }
    if (v === null || v === undefined || v === '') {
      try {
        v = window.localStorage ? window.localStorage.getItem(key) : null;
      } catch (e2) {
        v = null;
      }
    }
    return v === null || v === undefined ? '' : String(v);
  }

  function storeSet(key, val) {
    var ok = false;
    try {
      if (typeof GM_setValue === 'function') {
        GM_setValue(key, val);
        ok = true;
      }
    } catch (e) {
      ok = false;
    }
    try {
      if (window.localStorage) window.localStorage.setItem(key, val);
    } catch (e2) {
      /* 隐私模式等写不进去，忽略 */
    }
    return ok;
  }

  function normalizeLang(v) {
    var s = String(v == null ? '' : v).toLowerCase();
    if (/^zh/.test(s) || s === 'cn') return 'zh';
    if (/^en/.test(s)) return 'en';
    if (/^fr/.test(s)) return 'fr';
    return '';
  }

  var CUR_LANG = normalizeLang(storeGet(LANG_KEY)) || 'zh';   // 默认中文

  function getLang() {
    return CUR_LANG;
  }

  function setLang(v) {
    var lang = normalizeLang(v) || 'zh';
    CUR_LANG = lang;
    storeSet(LANG_KEY, lang);
    try {
      if (cfg) {
        cfg.lang = lang;
        saveCfg();
      }
    } catch (e) {
      /* cfg 还没建好时忽略 */
    }
    return lang;
  }

  /* 文案表：[中文原文, English, Français]，键统一用中文原文 */
  var I18N_PAIRS = [
    ['多引擎搜索', 'Multi-Engine Search', 'Recherche multi-moteurs'],
    ['多引擎', 'Multi', 'Multi'],
    ['设置', 'Settings', 'Réglages'],
    ['返回搜索', 'Back to search', 'Retour à la recherche'],
    ['关闭面板', 'Close', 'Fermer'],
    ['输入关键词…', 'Type keywords…', 'Saisir des mots-clés…'],
    ['并行搜索', 'Search all', 'Rechercher partout'],
    ['聚合查询', 'Aggregate', 'Agrégation'],
    ['当前', 'Here', 'Ici'],
    ['通用', 'General', 'Général'],
    ['外观', 'Appearance', 'Apparence'],
    ['结果页增强', 'Results page', 'Page de résultats'],
    ['页面工具', 'Page tools', 'Outils de page'],
    ['自定义引擎', 'Custom engines', 'Moteurs personnalisés'],
    ['操作', 'Actions', 'Actions'],
    ['多引擎搜索面板', 'Multi-engine panel', 'Panneau multi-moteurs'],
    ['工具（多引擎搜索面板）', 'Tools (Multi-engine panel)', 'Outils (panneau multi-moteurs)'],
    ['没有额外工具项。', 'No extra tools.', 'Aucun outil supplémentaire.'],
    ['🧰 工具', '🧰 Tools', '🧰 Outils'],
    ['面板', 'Panel', 'Panneau'],
    ['第 1 / 1 页', 'Page 1 of 1', 'Page 1 sur 1'],
    ['打开或关闭面板', 'Open / close panel', 'Ouvrir / fermer le panneau'],
    ['回到顶部 / 底部', 'Top / bottom', 'Haut / bas de page'],
    ['面板回到右下角', 'Reset panel position', 'Réinitialiser la position du panneau'],
    ['IP 直连', 'Direct IP', 'IP directe'],
    ['Punycode 域名', 'Punycode domain', 'Domaine Punycode'],
    [' 高风险后缀', ' risky TLD', ' extension à risque'],
    ['多引擎搜索已拦截：', 'Multi-Engine Search blocked: ', 'Recherche multi-moteurs a bloqué : '],
    ['语言', 'Language', 'Langue'],
    ['界面语言', 'UI language', 'Langue de l’interface'],
    ['界面语言，默认中文', 'UI language, Chinese by default', 'Langue de l’interface (chinois par défaut)'],
    ['跟随系统', 'Auto', 'Automatique'],
    ['中文', 'Chinese', 'Chinois'],
    ['打开方式', 'Open mode', 'Mode d’ouverture'],
    ['并行搜索时各引擎打开的位置', 'Where engines open when searching all', 'Où s’ouvrent les moteurs lors d’une recherche multiple'],
    ['后台标签', 'Background tab', 'Onglet en arrière-plan'],
    ['前台标签', 'Foreground tab', 'Onglet au premier plan'],
    ['当前页打开', 'Current tab', 'Onglet courant'],
    ['悬浮按钮', 'Floating button', 'Bouton flottant'],
    ['页面右下角的“多引擎”按钮', 'The “Multi” button at bottom-right', 'Le bouton « Multi » en bas à droite'],
    ['所有页面', 'All pages', 'Toutes les pages'],
    ['仅搜索页', 'Search pages only', 'Pages de recherche uniquement'],
    ['隐藏（只用快捷键）', 'Hidden (hotkey only)', 'Masqué (raccourci seulement)'],
    ['快捷键开关', 'Hotkey switch', 'Raccourci'],
    ['关闭后只用悬浮按钮', 'Turn off to use the button only', 'Désactivez pour n’utiliser que le bouton'],
    ['快捷键组合', 'Hotkey combo', 'Combinaison de touches'],
    ['点一下后按组合键即可改写', 'Click, then press a combo to change', 'Cliquez puis appuyez sur une combinaison'],
    ['请按组合键…', 'Press a combo…', 'Appuyez sur une combinaison…'],
    ['聚合条数', 'Results per engine', 'Résultats par moteur'],
    ['每个引擎最多取多少条', 'Max results kept from each engine', 'Nombre maximal de résultats par moteur'],
    ['恢复默认', 'Reset', 'Réinitialiser'],
    ['重置设置（保留自定义引擎）', 'Reset settings (custom engines kept)', 'Réinitialiser les réglages (moteurs personnalisés conservés)'],
    ['暗黑护眼', 'Dark mode', 'Mode sombre'],
    ['仅作用于搜索结果页，可叠加暖色', 'Search pages only, optional warm tint', 'Pages de résultats uniquement, teinte chaude en option'],
    ['暗黑模式', 'Dark', 'Sombre'],
    ['暗黑护眼（暖色）', 'Dark (warm)', 'Sombre (chaud)'],
    ['关闭', 'Off', 'Désactivé'],
    ['页面主题', 'Page theme', 'Thème des pages'],
    ['暗黑/暖色/浅色，仅作用于搜索结果页', 'Dark / warm / light, search results only', 'Sombre / chaud / clair, pages de résultats uniquement'],
    ['面板主题', 'Panel theme', 'Thème du panneau'],
    ['多引擎面板的深浅配色，标题栏 ◐ 也能切', 'Panel light/dark colors; the ◐ button also toggles', 'Couleurs clair/sombre du panneau ; le bouton ◐ le fait aussi'],
    ['深色', 'Dark', 'Sombre'],
    ['浅色', 'Light', 'Clair'],
    ['浅色模式', 'Light', 'Clair'],
    ['切换面板主题（浅色/深色）', 'Toggle panel theme (light/dark)', 'Changer le thème du panneau (clair/sombre)'],
    ['已锁定位置（点击解锁）', 'Position locked (click to unlock)', 'Position verrouillée (cliquer pour déverrouiller)'],
    ['锁定面板位置', 'Lock panel position', 'Verrouiller la position du panneau'],
    ['结果列数', 'Result columns', 'Colonnes de résultats'],
    ['聚合结果每行显示几列（窄屏自动单列）', 'Columns per row in the panel (single column on narrow screens)', 'Colonnes par ligne dans le panneau (une seule sur écran étroit)'],
    ['1 列', '1 column', '1 colonne'],
    ['2 列', '2 columns', '2 colonnes'],
    ['3 列', '3 columns', '3 colonnes'],
    ['结果页列数', 'SERP columns', 'Colonnes de la page de résultats'],
    ['把搜索结果列表改成多列（窄屏自动单列）', 'Turn the result list into columns (single on narrow screens)', 'Afficher la liste de résultats en colonnes (une seule sur écran étroit)'],
    ['隐藏搜索广告', 'Hide ads', 'Masquer les publicités'],
    ['按引擎屏蔽推广与广告块', 'Block ad blocks per engine', 'Bloquer les blocs sponsorisés par moteur'],
    ['关键词高亮', 'Highlight keywords', 'Surligner les mots-clés'],
    ['在结果标题和摘要里标出搜索词', 'Mark query terms in titles and snippets', 'Marquer les termes recherchés dans les titres et extraits'],
    ['还原跳转链接', 'Unwrap redirects', 'Restaurer les liens de redirection'],
    ['Google/Bing/百度等跳转还原为真实地址', 'Resolve Google/Bing/Baidu redirects to real URLs', 'Rétablir les vraies adresses derrière les redirections Google/Bing/Baidu'],
    ['清爽模式', 'Clean mode', 'Mode épuré'],
    ['去掉链接下划线，悬停才显示', 'Remove underlines until hover', 'Supprimer le soulignement (affiché au survol)'],
    ['危险域名拦截', 'Block risky domains', 'Bloquer les domaines à risque'],
    ['隐藏可疑结果，顶部提示条可展开', 'Hide risky results with an expandable notice', 'Masquer les résultats suspects (bandeau dépliable en haut)'],
    ['自定义黑名单', 'Custom blocklist', 'Liste de blocage personnalisée'],
    ['逗号分隔，支持子域与 *. 写法', 'Comma separated, subdomains and *. supported', 'Séparés par des virgules, sous-domaines et *. acceptés'],
    ['白名单放行', 'Allowlist', 'Liste d’autorisation'],
    ['命中的域名不拦截', 'Domains here are never blocked', 'Ces domaines ne sont jamais bloqués'],
    ['解除复制限制', 'Free copy', 'Copie libre'],
    ['放开选中，放行复制/剪切/右键', 'Allow selection, copy, cut and right-click', 'Autoriser la sélection, la copie, le couper et le clic droit'],
    ['名称', 'Name', 'Nom'],
    ['添加', 'Add', 'Ajouter'],
    ['删除', 'Delete', 'Supprimer'],
    ['启动', 'On', 'Activé'],
    ['启用', 'On', 'Activé'],
    ['禁用', 'Off', 'Désactivé'],
    ['清空', 'Clear', 'Effacer'],
    ['应用', 'Apply', 'Appliquer'],
    ['默认', 'Default', 'Par défaut'],
    ['还没有自定义引擎，按上面的格式添加一个试试。', 'No custom engines yet — add one above.', 'Aucun moteur personnalisé — ajoutez-en un ci-dessus.'],
    ['地址模板用 {q} 占位，例如 https://www.qwant.com/?q={q}；已内置的引擎不必重复添加。自定义引擎的聚合结果按通用规则抓取，版面复杂时可能只取到部分结果。',
      'Use {q} as the keyword placeholder, e.g. https://www.qwant.com/?q={q}. Built-in engines need no duplicate entry. Custom engines are parsed generically, so complex layouts may only yield partial results.',
      'Utilisez {q} comme espace réservé, p. ex. https://www.qwant.com/?q={q} ; inutile d’ajouter les moteurs intégrés. Les résultats des moteurs personnalisés sont extraits par une règle générique : les mises en page complexes peuvent ne donner que des résultats partiels.'],
    ['提示：聚合查询由脚本后台直接请求各引擎，可能遇到验证或限流，单个引擎失败不影响其他引擎。',
      'Note: aggregation requests each engine in the background; verification or rate limits may occur, and one failing engine does not affect the others.',
      'Remarque : l’agrégation interroge chaque moteur en arrière-plan ; des vérifications ou limites de débit peuvent survenir, et l’échec d’un moteur n’affecte pas les autres.'],
    ['网站图标', 'Favicons', 'Favicons'],
    ['在每条结果前显示网站图标', 'Show a site icon before each result', 'Afficher l’icône du site avant chaque résultat'],
    ['结果编号', 'Numbering', 'Numérotation'],
    ['给结果加序号，翻页后自动续号', 'Number results, continuing after auto-paging', 'Numéroter les résultats, en continu après la pagination'],
    ['关键词过滤', 'Keyword filter', 'Filtre par mots-clés'],
    ['标题或摘要命中屏蔽词时隐藏', 'Hide results whose title or snippet matches a blocked word', 'Masquer les résultats dont le titre ou l’extrait contient un mot bloqué'],
    ['屏蔽词', 'Blocked words', 'Mots bloqués'],
    ['逗号分隔，命中标题或摘要即隐藏', 'Comma separated; matching titles or snippets are hidden', 'Séparés par des virgules ; un titre ou un extrait correspondant est masqué'],
    ['自动翻页', 'Auto-pager', 'Pagination automatique'],
    ['滚动到底自动加载下一页', 'Load the next page on scroll', 'Charger la page suivante au défilement'],
    ['滚动到底自动加载下一页（Google/Bing/百度/DDG）', 'Load the next page on scroll (Google/Bing/Baidu/DDG)', 'Charger la page suivante au défilement (Google/Bing/Baidu/DDG)'],
    ['全站通用翻页', 'Pager on every site', 'Pagination sur tout le site'],
    ['任意带“下一页”的页面都自动续页，不只搜索页', 'Continue on any page with a “next” link, not just search pages', 'Continuer sur toute page avec un lien « suivant », pas seulement sur les pages de résultats'],
    ['翻页面板', 'Pager panel', 'Panneau de pagination'],
    ['右侧贴边翻页按钮，可暂停/上下页/回顶回底', 'Edge pager: pause, prev/next, top/bottom', 'Pagination latérale : pause, préc./suiv., haut/bas'],
    ['搜索结果页右侧的贴边翻页按钮，可暂停/上下页/回顶回底', 'Edge-docked pager on search pages: pause, prev/next page, top/bottom', 'Pagination latérale sur les pages de résultats : pause, page préc./suiv., haut/bas'],
    ['聚合结果按引擎分区', 'Group aggregated results by engine', 'Grouper les résultats agrégés par moteur'],
    ['聚合时把各引擎结果分块展示，块头标注引擎与条数', 'Show each engine in its own section with a header and count', 'Afficher chaque moteur dans sa propre section (en-tête et nombre)'],
    ['扫码, 广告', 'scan, ads', 'scan, pubs'],
    ['拦截可疑跳转', 'Block suspicious redirects', 'Bloquer les redirections suspectes'],
    ['无点击时的跨站 location/open/meta 跳转先拦下', 'Block cross-site location/open/meta jumps without a recent click', 'Bloquer les sauts intersites sans clic récent'],
    ['防点击劫持', 'Anti click-jacking', 'Anti-détournement de clic'],
    ['大面积透明浮层自动禁用点击，保护图片与正文', 'Disable large transparent overlays covering text/images', 'Désactiver les calques transparents couvrant texte/images'],
    ['已拦截可疑跳转', 'Blocked suspicious redirect', 'Redirection suspecte bloquée'],
    ['已解除可疑点击层', 'Neutralized click-jack layer', 'Couche de détournement neutralisée'],
    ['外链直达', 'Direct jump', 'Accès direct aux liens'],
    ['知乎/CSDN/掘金/微博等中继页直接跳转', 'Jump through 知乎/CSDN/掘金/微博 redirect pages straight to the target', 'Sauter les pages intermédiaires 知乎/CSDN/掘金/微博'],
    ['结果屏蔽（uBlacklist 规则）', 'Result blocking (uBlacklist rules)', 'Blocage de résultats (règles uBlacklist)'],
    ['按 uBlacklist 兼容规则折叠命中的结果', 'Collapse matching results using uBlacklist-compatible rules', 'Replier les résultats correspondant aux règles compatibles uBlacklist'],
    ['屏蔽规则', 'Block rules', 'Règles de blocage'],
    ['每行一条：*://*.站点/* 或 /正则/ 或裸域名', 'One per line: *://*.site/*, /regex/ or a bare domain', 'Une par ligne : *://*.site/*, /regex/ ou domaine nu'],
    ['订阅列表', 'Subscriptions', 'Abonnements'],
    ['uBlacklist 订阅地址，一行一个', 'uBlacklist subscription URLs, one per line', 'URL d’abonnement uBlacklist, une par ligne'],
    ['更新订阅', 'Refresh subs', 'Mettre à jour'],
    ['已屏蔽', 'Blocked', 'Bloqué'],
    ['展开', 'Show', 'Afficher'],
    ['收起', 'Hide', 'Masquer'],
    ['仅 WiFi 下更新订阅', 'Refresh subs on Wi-Fi only', 'Mettre à jour en Wi-Fi uniquement'],
    ['移动网络下不自动拉取规则，手动「更新订阅」仍可强制刷新', 'Skip automatic rule refresh on mobile data; the Refresh button still works', 'Pas de mise à jour automatique en données mobiles ; le bouton reste actif'],
    ['显示', 'Show', 'Afficher'],
    ['关键词高亮颜色', 'Highlight color', 'Couleur de surlignage'],
    ['高亮底色，点右侧色块自选', 'Pick any highlight color', 'Choisissez la couleur de fond'],
    ['可疑', 'Risky', 'Suspect'],
    ['拉黑本站', 'Block site', 'Bloquer ce site'],
    ['拉黑本站颜色', 'Block button color', 'Couleur du bouton bloquer'],
    ['结果页与聚合的拉黑图标主色', 'Color for block-site buttons', 'Couleur des boutons de blocage'],
    ['恢复默认拉黑色', 'Reset block color', 'Réinitialiser la couleur'],
    ['来源', 'from', 'source'],
    ['手动规则', 'Manual rules', 'Règles manuelles'],
    ['配置同步', 'Config sync', 'Synchro de configuration'],
    ['导出配置', 'Export config', 'Exporter la configuration'],
    ['导入配置', 'Import config', 'Importer la configuration'],
    ['复制', 'Copy', 'Copier'],
    ['下载', 'Download', 'Télécharger'],
    ['导入这段', 'Import pasted', 'Importer le texte collé'],
    ['选择文件', 'Choose file', 'Choisir un fichier'],
    ['粘贴配置 JSON…', 'Paste config JSON…', 'Coller la configuration JSON…'],
    ['同步地址', 'Sync URL', 'URL de synchro'],
    ['用户名', 'User', 'Utilisateur'],
    ['口令', 'Password', 'Mot de passe'],
    ['上传到云', 'Upload', 'Envoyer'],
    ['从云恢复', 'Download', 'Récupérer'],
    ['导出/导入设置、订阅地址、黑名单与自定义引擎；云同步需填一个支持读取和写入的地址（如坚果云 WebDAV 的文件链接），口令只存在本机、不会写进导出的文件。',
      'Export/import settings, subscriptions, blocklists and custom engines. Cloud sync needs a readable+writable URL (e.g. a WebDAV file, like 坚果云); the password stays local and is stripped from exports.',
      'Exporter/importer les réglages, abonnements, listes de blocage et moteurs personnalisés. La synchro cloud demande une URL lisible et inscriptible (p. ex. un fichier WebDAV 坚果云) ; le mot de passe reste local et n’est pas inclus dans l’export.'],
    ['已复制到剪贴板', 'Copied', 'Copié'],
    ['已生成配置，可手动复制', 'Config generated', 'Configuration générée'],
    ['已下载配置文件', 'Config file downloaded', 'Configuration téléchargée'],
    ['当前环境不支持下载', 'Download unavailable', 'Téléchargement indisponible'],
    ['配置已导入，面板已刷新', 'Config imported', 'Configuration importée'],
    ['请先粘贴配置 JSON', 'Paste config JSON first', 'Collez d’abord la configuration JSON'],
    ['读取文件失败', 'Failed to read file', 'Échec de la lecture du fichier'],
    ['上传成功', 'Uploaded', 'Envoi réussi'],
    ['已从云端恢复配置', 'Restored from cloud', 'Configuration restaurée depuis le cloud'],
    ['请先填写同步地址', 'Fill in the sync URL first', 'Renseignez d’abord l’URL de synchro'],
    ['JSON 解析失败，请检查内容', 'Invalid JSON', 'JSON invalide'],
    ['填支持 PUT/GET 的地址，例如坚果云 WebDAV 的文件链接', 'A URL accepting PUT and GET, e.g. a 坚果云 WebDAV file link', 'Une URL acceptant PUT et GET, p. ex. un lien WebDAV 坚果云'],
    ['正在上传…', 'Uploading…', 'Envoi en cours…'],
    ['已上传 ', 'Uploaded ', 'Envoyé '],
    ['上传失败：', 'Upload failed: ', 'Échec de l’envoi : '],
    ['上传失败', 'Upload failed', 'Échec de l’envoi'],
    ['正在读取云端配置…', 'Loading from cloud…', 'Chargement depuis le cloud…'],
    ['读取失败：', 'Load failed: ', 'Échec du chargement : '],
    ['读取失败', 'Load failed', 'Échec du chargement'],
    ['脚本总开关', 'Master switch', 'Interrupteur principal'],
    ['关闭后悬浮按钮、面板和结果页增强全部停用，只留右下角一个恢复按钮', 'When off, the button, panel and all page tweaks stop; only a restore button stays at bottom-right', 'Une fois désactivé, le bouton, le panneau et les améliorations de page s’arrêtent ; seul un bouton de reprise reste en bas à droite'],
    ['暂停', 'Pause', 'Suspendre'],
    ['恢复', 'Resume', 'Reprendre'],
    ['已暂停，正在刷新…', 'Paused, reloading…', 'Suspendu, rechargement…'],
    ['多引擎已暂停 · 点此恢复', 'Multi-search paused · resume', 'Recherche suspendue · reprendre'],
    ['脚本总开关已关闭：悬浮按钮、面板与结果页增强都不会生效', 'Master switch is off: no button, panel or page tweaks', 'Interrupteur principal désactivé : ni bouton, ni panneau, ni améliorations de page'],
    ['快捷开关', 'Quick toggles', 'Réglages rapides'],
    ['多引擎面板', 'Multi panel', 'Panneau multi'],
    ['侧边页码', 'Side pager', 'Pagination latérale'],
    ['开', 'On', 'Activé'],
    ['关', 'Off', 'Désactivé'],
    ['页面美化', 'Page styling', 'Style des pages'],
    ['自定义 CSS', 'Custom CSS', 'CSS personnalisé'],
    ['关掉后已保存的样式不再注入，随时可再开', 'Turn off to stop injecting the saved CSS; can be re-enabled anytime', 'Désactivez pour ne plus injecter le CSS enregistré ; réactivable à tout moment'],
    ['给浏览的页面加点自己的样式，留空即不生效；只作用于网页，不影响面板本身',
      'Add your own styles to pages you browse; empty means off. Web pages only, the panel is untouched.',
      'Ajoutez vos propres styles aux pages visitées ; vide = désactivé. Pages web uniquement, le panneau n’est pas modifié.'],
    ['页面 CSS', 'Page CSS', 'CSS de la page'],
    ['已应用 CSS', 'CSS applied', 'CSS appliqué'],
    ['已清空 CSS', 'CSS cleared', 'CSS effacé'],
    ['多引擎面板：', 'Multi panel: ', 'Panneau multi : '],
    ['侧边页码：', 'Side pager: ', 'Pagination latérale : '],
    ['（点击切换）', ' (toggle)', ' (basculer)'],
    ['多引擎面板已开启', 'Panel enabled', 'Panneau multi activé'],
    ['多引擎面板已关闭，快捷键可临时唤起', 'Panel disabled, hotkey still works', 'Panneau désactivé, le raccourci reste actif'],
    ['侧边页码已开启', 'Side pager enabled', 'Pagination latérale activée'],
    ['侧边页码已关闭', 'Side pager disabled', 'Pagination latérale désactivée'],
    ['显示 / 隐藏多引擎面板', 'Show / hide multi panel', 'Afficher / masquer le panneau multi'],
    ['显示 / 隐藏侧边页码', 'Show / hide side pager', 'Afficher / masquer la pagination latérale'],
    ['恢复多引擎（重新启用）', 'Re-enable multi-engine search', 'Réactiver la recherche multi-moteurs'],
    ['快捷键', 'Shortcuts', 'Raccourcis'],
    ['打开 / 关闭面板（「快捷键开关」关掉后不生效）', 'Open / close panel (needs hotkey switch on)', 'Ouvrir / fermer le panneau (si le raccourci est activé)'],
    ['搜索 / 设置视图互换', 'Toggle search & settings', 'Basculer recherche / réglages'],
    ['暂停或继续自动翻页', 'Pause / resume auto-paging', 'Suspendre / reprendre la pagination auto'],
    ['上一页 / 下一页', 'Previous / next page', 'Page précédente / suivante'],
    ['回到页面顶部 / 底部', 'Top / bottom', 'Haut / bas de page'],
    ['面板深浅主题互换', 'Toggle panel theme', 'Basculer le thème du panneau'],
    ['面板位置复位（回右下角）', 'Reset panel position', 'Réinitialiser la position du panneau'],
    ['面板内容上移（约 0.6 屏；小键盘 / 同效）', 'Scroll panel up (≈0.6 screen; numpad / works too)', 'Faire défiler le panneau vers le haut (≈0,6 écran ; pavé num. / aussi)'],
    ['面板内容下移（约 0.6 屏；小键盘 * 与 Shift+8 同效）', 'Scroll panel down (≈0.6 screen; numpad * and Shift+8 work too)', 'Faire défiler le panneau vers le bas (≈0,6 écran ; pavé num. * et Maj+8 aussi)'],
    ['工具面板开关（PCP）', 'Tool panel toggle (PCP)', 'Ouvrir / fermer le panneau d’outils (PCP)'],
    ['光标在搜索框里：直接搜索', 'In the query box: search', 'Dans le champ de recherche : lancer la recherche'],
    ['光标在搜索框里：聚合搜索', 'In the query box: aggregate search', 'Dans le champ de recherche : agrégation'],
    ['光标在翻页面板页码框里：跳到该页', 'In the pager page box: jump to that page', 'Dans le champ de page du panneau : aller à cette page'],
    ['Alt+Shift 的方向键 / Home / End 在输入框里打字时不触发；/ 与 * 只在面板打开且有可滚动内容时生效，焦点在输入框里时照常输入。',
      'Arrow / Home / End combos are muted while typing in a field; / and * scroll the panel only while it is open and scrollable, and type normally when a field has focus.',
      'Les combinaisons avec flèches / Home / End sont inactives pendant la saisie ; / et * ne font défiler le panneau que s’il est ouvert et défilable, et s’écrivent normalement quand un champ a le focus.'],
    ['请输入关键词', 'Enter keywords', 'Saisissez des mots-clés'],
    ['请先选择至少一个引擎', 'Select at least one engine', 'Choisissez au moins un moteur'],
    ['请填写引擎名称', 'Enter a name', 'Saisissez un nom'],
    ['地址需以 http(s):// 开头，并用 {q} 或 %s 作关键词占位', 'URL must start with http(s):// and use {q} or %s as the keyword placeholder', 'L’URL doit commencer par http(s):// et utiliser {q} ou %s comme espace réservé'],
    ['地址格式不正确', 'Invalid URL', 'URL invalide'],
    ['结果', 'Result', 'Résultat'],
    ['失败', 'failed', 'échec'],
    ['请求失败', 'Request failed', 'Requête échouée'],
    ['解析失败', 'Parse failed', 'Analyse échouée'],
    ['被验证拦截', 'Blocked by verification', 'Bloqué par une vérification'],
    ['无结果', 'No results', 'Aucun résultat'],
    ['没有取到结果', 'No results', 'Aucun résultat obtenu'],
    ['当前环境不支持跨域请求', 'Cross-origin requests unavailable', 'Requêtes cross-origin indisponibles'],
    ['网络错误', 'Network error', 'Erreur réseau'],
    ['请求超时', 'Request timeout', 'Délai dépassé'],
    ['请求异常', 'Request failed', 'Requête en échec'],
    ['可疑域名', 'Risky domain', 'Domaine à risque'],
    ['命中屏蔽规则', 'Matched block rule', 'Règle de blocage atteinte'],
    ['自动翻页失败', 'Auto-pager failed', 'Échec de la pagination auto'],
    ['没有更多结果', 'No more results', 'Plus de résultats'],
    ['暂停自动翻页', 'Pause auto-paging', 'Suspendre la pagination'],
    ['继续自动翻页', 'Resume auto-paging', 'Reprendre la pagination'],
    ['收起贴边', 'Collapse to edge', 'Réduire sur le bord'],
    ['翻页', 'Pager', 'Pages'],
    ['展开翻页面板', 'Expand pager', 'Déplier la pagination'],
    ['页码', 'Page', 'Page'],
    ['输入页码后回车，可直接跳到第 N 页', 'Type a page number and press Enter', 'Saisissez un numéro de page puis Entrée'],
    ['上一页', 'Previous page', 'Page précédente'],
    ['下一页', 'Next page', 'Page suivante'],
    ['回到顶部', 'Back to top', 'Retour en haut'],
    ['回到底部', 'Go to bottom', 'Aller en bas'],
    /* 带变量的模板：由 T() 用 vars 填 {n} / {q} / {h} 等 */
    ['已选 {n} 个引擎 · 打开方式：{m} · 聚合上限 {k} 条/引擎', '{n} engines selected · {m} · {k} results/engine', '{n} moteurs sélectionnés · {m} · {k} résultats/moteur'],
    ['已向 {n} 个引擎分发「{q}」', 'Dispatched “{q}” to {n} engines', '« {q} » envoyé à {n} moteurs'],
    ['正在向 {n} 个引擎取结果…', 'Fetching results from {n} engines…', 'Récupération des résultats de {n} moteurs…'],
    ['已添加「{n}」', 'Added “{n}”', '« {n} » ajouté'],
    ['已拉黑 {h}', 'Blocked {h}', '{h} bloqué'],
    ['（规则已存在）', ' (already listed)', ' (déjà présent)'],
    ['把 {h} 加进屏蔽规则', 'Add {h} to block rules', 'Ajouter {h} aux règles de blocage'],
    ['规则 {a} 条（订阅 {b} 个）· 本页已折叠 {c} 条结果', '{a} rules ({b} subs) · {c} results collapsed here', '{a} règles ({b} abonnements) · {c} résultats repliés ici'],
    [' · 跳过 {n} 条不支持的规则', ' · {n} unsupported skipped', ' · {n} non prises en charge ignorées'],
    [' · 超过上限仅取 {n} 条', ' · capped at {n}', ' · limité à {n}'],
    ['共 {n} 条（去重后）', '{n} results (deduped)', '{n} résultats (dédoublonnés)'],
    [' · 标记可疑 {n} 条', ' · {n} marked risky', ' · {n} marqués suspects'],
    ['{n} 条', '{n} results', '{n} résultats'],
    ['已按屏蔽规则折叠 {n} 条聚合结果', 'Folded by block rules: {n} aggregated results', 'Repliés par les règles de blocage : {n} résultats agrégés'],
    ['已拦截 {n} 条可疑结果 · 点击显示', 'Blocked {n} risky results · click to show', '{n} résultats suspects bloqués · cliquer pour afficher'],
    ['已显示 {n} 条可疑结果 · 点击重新隐藏', 'Showing {n} risky results · click to hide', '{n} résultats suspects affichés · cliquer pour masquer'],
    ['已拦截 {n} 条可疑结果（IP 直连 / 高风险后缀 / 自定义黑名单）· 点击显示', 'Blocked {n} risky results (IP / risky TLD / blocklist) · click to show', '{n} résultats suspects bloqués (IP directe / extension à risque / liste noire) · cliquer pour afficher'],
    ['已过滤 {n} 条含屏蔽词的结果 · 点击显示', 'Filtered {n} results by keyword · click to show', '{n} résultats filtrés par mot-clé · cliquer pour afficher'],
    ['已显示 {n} 条被过滤结果 · 点击重新隐藏', 'Showing {n} filtered results · click to hide', '{n} résultats filtrés affichés · cliquer pour masquer'],
    ['已自动翻页 {n} 页', 'Auto-loaded {n} page(s)', '{n} page(s) chargée(s) automatiquement'],
    ['↑ 第 {n} 页已载入 · 间隔后继续 ↓', '↑ page {n} loaded · continuing in a moment ↓', '↑ page {n} chargée · reprise dans un instant ↓'],
    ['已到底部，共翻页 {n} 页', 'Reached the end after {n} page(s)', 'Fin atteinte après {n} page(s)'],
    ['已暂停自动翻页 · 共 {n} 页', 'Auto-pager paused · {n} page(s)', 'Pagination suspendue · {n} page(s)'],
    ['已继续自动翻页 · 共 {n} 页', 'Auto-pager resumed · {n} page(s)', 'Pagination reprise · {n} page(s)'],
    ['第 {c} / {t} 页', 'Page {c} of {t}', 'Page {c} sur {t}'],
    ['多引擎搜索（{k}）', 'Multi-Engine Search ({k})', 'Recherche multi-moteurs ({k})'],
    ['输入关键词，或先在页面选中文字后按 {k}', 'Type keywords, or select text on the page then press {k}', 'Saisissez des mots-clés, ou sélectionnez du texte puis appuyez sur {k}'],
    ['body{background:#f7f8fb!important}', 'body{background:#f7f8fb!important}', 'body{background:#f7f8fb!important}']
  ];

  /* 引擎名：内置引擎里中英法写法不同的几个（其余与 id 同名，直接用 label） */
  var ENGINE_NAMES = {
    baidu: ['百度', 'Baidu', 'Baidu'],
    sogou: ['搜狗', 'Sogou', 'Sogou'],
    toutiao: ['头条搜索', 'Toutiao Search', 'Toutiao Search'],
    quark: ['夸克', 'Quark', 'Quark'],
    shenma: ['神马', 'Shenma', 'Shenma']
  };

  function eName(e) {
    if (!e) return '';
    var n = ENGINE_NAMES[e.id];
    if (!n) return e.label;
    if (CUR_LANG === 'en') return n[1];
    if (CUR_LANG === 'fr') return n[2];
    return n[0];
  }

  /* 结果前的单字徽标：中文引擎在英 / 法界面换成拉丁缩写（保留原尺寸） */
  var ENGINE_SHORTS = {
    baidu: 'Bd',
    sogou: 'Sg',
    toutiao: 'TT',
    quark: 'Qk',
    shenma: 'Sm'
  };

  function eShort(e) {
    if (!e) return '?';
    var s = ENGINE_SHORTS[e.id];
    if (!s || CUR_LANG === 'zh') return e.short || '?';
    return s;
  }

  var I18N_EN = {};
  var I18N_FR = {};
  I18N_PAIRS.forEach(function (p) {
    if (!p[0]) return;
    if (p[1]) I18N_EN[p[0]] = p[1];
    if (p[2]) I18N_FR[p[0]] = p[2];
  });

  function tr(zh, en, fr, vars) {
    var out;
    if (CUR_LANG === 'en') out = en || I18N_EN[zh] || zh;
    else if (CUR_LANG === 'fr') out = fr || I18N_FR[zh] || en || I18N_EN[zh] || zh;
    else out = zh;
    if (vars) {
      out = out.replace(/\{([a-z0-9_]+)\}/gi, function (m, k) {
        var v = vars[k];
        return v === undefined || v === null ? m : String(v);
      });
    }
    return out;
  }

  function L(zh, en, fr) {
    return tr(zh, en, fr, null);
  }

  /* 带变量的文案：T('{n} 条', { n: 12 }) */
  function T(zh, vars) {
    return tr(zh, I18N_EN[zh], I18N_FR[zh], vars);
  }

  // 把影子树里的中文静态文案换成当前语言（placeholder / title / aria-label 一并处理）
  function localizeDom(root) {
    if (!root || CUR_LANG === 'zh') return;
    var map = CUR_LANG === 'fr' ? I18N_FR : I18N_EN;
    var alt = CUR_LANG === 'fr' ? I18N_EN : null;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var raw = node.nodeValue;
      var key = String(raw || '').trim();
      if (!key) return;
      var out = map[key] || (alt && alt[key]);
      if (out && out !== key) node.nodeValue = raw.replace(key, out);
    });
    var attrs = root.querySelectorAll('[placeholder], [title], [aria-label]');
    var names = ['placeholder', 'title', 'aria-label'];
    for (var i = 0; i < attrs.length; i++) {
      for (var j = 0; j < names.length; j++) {
        var v = attrs[i].getAttribute(names[j]);
        if (!v) continue;
        var out2 = map[v] || (alt && alt[v]);
        if (out2 && out2 !== v) attrs[i].setAttribute(names[j], out2);
      }
    }
  }

  /* 面板里动态插入的内容（快捷菜单、工具区、状态行）补译：
     只处理变更节点，rAF 去抖；回调只改文本/属性，不动结构 */
  function watchPanelI18n(panel) {
    if (!panel || typeof MutationObserver !== 'function') return null;
    var queue = [];
    var ticking = false;
    function flush() {
      ticking = false;
      var list = queue;
      queue = [];
      for (var i = 0; i < list.length; i++) {
        var n = list[i];
        if (n && n.nodeType === 1 && n.isConnected) localizeDom(n);
      }
    }
    var mo = new MutationObserver(function (recs) {
      if (CUR_LANG === 'zh') return;
      for (var i = 0; i < recs.length; i++) {
        var r = recs[i];
        if (r.type === 'characterData') {
          if (r.target && r.target.parentNode) queue.push(r.target.parentNode);
        } else if (r.addedNodes) {
          for (var j = 0; j < r.addedNodes.length; j++) {
            var add = r.addedNodes[j];
            if (add && add.nodeType === 1) queue.push(add);
          }
        }
      }
      if (!queue.length || ticking) return;
      ticking = true;
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(flush);
      else setTimeout(flush, 32);
    });
    mo.observe(panel, { childList: true, characterData: true, subtree: true });
    return mo;
  }

  /* ------------------------------------------------------------------ *
   * 基础工具
   * ------------------------------------------------------------------ */

  function enc(s) {
    return encodeURIComponent(String(s == null ? '' : s));
  }

  function text(node) {
    if (!node || !node.textContent) return '';
    return node.textContent.replace(/\s+/g, ' ').trim();
  }

  function q1(root, sels) {
    for (var i = 0; i < sels.length; i++) {
      var n = root.querySelector(sels[i]);
      if (n) return n;
    }
    return null;
  }

  function abs(href, base) {
    if (!href) return '';
    try {
      return new URL(href, base).href;
    } catch (e) {
      return '';
    }
  }

  function originOf(url) {
    try {
      return new URL(url).origin;
    } catch (e) {
      return '';
    }
  }

  function trimText(s, max) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    return s.length > max ? s.slice(0, max) + '…' : s;
  }

  function safeDecode(s) {
    try {
      return decodeURIComponent(s);
    } catch (e) {
      return String(s || '');
    }
  }

  function escapeReg(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // 去掉锚点、www 与常见跟踪参数，用于跨引擎去重
  function normUrl(raw) {
    try {
      var u = new URL(raw);
      u.hash = '';
      var junk = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
        'spm', 'from', 'sa', 'ved', 'usg', 'ei', 'gs_lcp', 'sxsrf', 'oq', 'aqs',
        'sourceid', 'ie', 'rsv_spt', 'rsv_iqid', 'issp', 'rsv_t', 'fr', 'sca_esv'];
      for (var i = 0; i < junk.length; i++) u.searchParams.delete(junk[i]);
      var host = u.hostname.toLowerCase().replace(/^www\./, '');
      var path = u.pathname.replace(/\/+$/, '') || '/';
      var query = u.searchParams.toString();
      return host + path + (query ? '?' + query : '');
    } catch (e) {
      return String(raw || '').toLowerCase();
    }
  }

  // 多组结果按引擎轮转合并，同 URL 只留一条
  function mergeResults(groups, limit) {
    var seen = Object.create(null);
    var cursor = [];
    var out = [];
    var i;
    for (i = 0; i < groups.length; i++) cursor.push(0);
    limit = limit || 60;

    while (out.length < limit) {
      var progressed = false;
      for (i = 0; i < groups.length; i++) {
        var g = groups[i] || [];
        while (cursor[i] < g.length && seen[normUrl(g[cursor[i]].url)]) cursor[i]++;
        if (cursor[i] < g.length) {
          var item = g[cursor[i]++];
          seen[normUrl(item.url)] = true;
          out.push(item);
          progressed = true;
          if (out.length >= limit) break;
        }
      }
      if (!progressed) break;
    }
    return out;
  }

  // 未知版面：从 h2/h3 里的链接、或标题较长的链接里抽结果
  function genericParse(doc, base) {
    var out = [];
    var seen = Object.create(null);
    var anchors = doc.querySelectorAll('h2 a[href], h3 a[href], a[href]');
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      var url = abs(a.getAttribute('href'), base || location.href);
      if (!/^https?:/i.test(url)) continue;
      var t = text(a);
      if (!t || t.length < 6) continue;
      var k = normUrl(url);
      if (seen[k]) continue;
      seen[k] = true;
      var sn = '';
      var box = a.closest('li, article, div, section');
      var p = box ? q1(box, ['p', '.desc', '.text', '.abstract', '.snippet', '.summary', 'span']) : null;
      if (p) {
        var pt = text(p);
        if (pt && pt !== t) sn = pt;
      }
      out.push({ title: t, url: url, snippet: sn });
      if (out.length >= 40) break;
    }
    return out;
  }

  /* ------------------------------------------------------------------ *
   * 跳转链接还原
   * ------------------------------------------------------------------ */

  // 外链中继直达：只保留几家主流站点的中继格式
  var DIRECT_RULES = [
    { host: /(^|\.)link\.zhihu\.com$/, path: null, params: ['target'] },
    { host: /(^|\.)link\.csdn\.net$/, path: null, params: ['target'] },
    { host: /(^|\.)juejin\.cn$/, path: /^\/redirect\/?$/, params: ['target'] },
    { host: /(^|\.)weibo\.(cn|com)$/, path: /sinaurl|\/t/, params: ['u', 'url', 'target'] },
    { host: /(^|\.)jianshu\.com$/, path: /go-wild|\/go/, params: ['url', 'to'] },
    { host: /(^|\.)gitee\.com$/, path: /^\/link\/?$/, params: ['target'] },
    { host: /(^|\.)youtube\.com$/, path: /^\/redirect\/?$/, params: ['q'] },
    { host: /(^|\.)bilibili\.com$/, path: /link|\/link/, params: ['url', 'target'] },
    { host: /(^|\.)link\.bilibili\.com$/, path: null, params: ['url', 'target'] },
    { host: /(^|\.)douban\.com$/, path: /link2|\/link/, params: ['url', 'target'] },
    { host: /(^|\.)sspai\.com$/, path: /link|redirect/, params: ['target', 'url'] },
    { host: /(^|\.)afdian\.net$/, path: /link/, params: ['target', 'url'] },
    { host: /(^|\.)tencent\.com$/, path: /link|\/cp\/|jump/, params: ['url', 'target', 'u'] },
    { host: /(^|\.)qq\.com$/, path: /jump|\/link/, params: ['url', 'target', 'u', 'to'] },
    { host: /(^|\.)weixin\.qq\.com$/, path: null, params: ['url', 'target'] },
    { host: /(^|\.)mp\.weixin\.qq\.com$/, path: null, params: ['url'] },
    { host: /(^|\.)link\.juejin\.cn$/, path: null, params: ['target', 'url'] },
    { host: /(^|\.)developers\.google\.com$/, path: /url/, params: ['q', 'url'] },
    { host: /(^|\.)t\.co$/, path: null, params: [] },  // twitter short — resolve via request
    { host: /(^|\.)t\.cn$/, path: null, params: [] },
    { host: /(^|\.)url\.cn$/, path: null, params: [] },
    { host: /(^|\.)sohu\.com$/, path: /link/, params: ['url', 'target'] },
    { host: /(^|\.)163\.com$/, path: /link|\/j/, params: ['url', 'target'] },
    { host: /(^|\.)linkedin\.com$/, path: /redir|\/slink/, params: ['url', 'redirectUrl'] },
    { host: /(^|\.)facebook\.com$/, path: /l\.php/, params: ['u'] },
    { host: /(^|\.)l\.facebook\.com$/, path: null, params: ['u'] },
  ];

  function directTarget(url) {
    var u;
    try {
      u = new URL(url);
    } catch (e) {
      return '';
    }
    var h = u.hostname.toLowerCase();
    for (var i = 0; i < DIRECT_RULES.length; i++) {
      var r = DIRECT_RULES[i];
      if (!r.host.test(h)) continue;
      if (r.path && !r.path.test(u.pathname)) continue;
      for (var j = 0; j < r.params.length; j++) {
        var v = u.searchParams.get(r.params[j]);
        if (!v) continue;
        v = safeDecode(v);
        if (/^https?:\/\//i.test(v)) return v;
        if (v.charAt(0) === '/') return 'https://' + h + v;
      }
    }
    return '';
  }

  // 能直接解参的跳转：Google /url?q=、Bing /ck/a?u=、Yahoo RU=、DDG uddg=
  function unwrapKnown(url) {
    var direct = directTarget(url);
    if (direct) return direct;
    var u;
    try {
      u = new URL(url);
    } catch (e) {
      return url;
    }
    var h = u.hostname.toLowerCase();
    var v;

    if (/(^|\.)google\.[a-z.]+$/.test(h) && /^\/url\/?$/.test(u.pathname)) {
      v = u.searchParams.get('q') || u.searchParams.get('url');
      if (v) {
        v = safeDecode(v);
        if (/^https?:\/\//i.test(v)) return v;
        if (v.charAt(0) === '/') return 'https://' + u.hostname + v;
      }
    }

    if (/(^|\.)bing\.com$/.test(h) && /^\/ck\/a\/?$/.test(u.pathname)) {
      var b = u.searchParams.get('u');
      if (b) {
        var s = b.replace(/^a1/, '').replace(/-/g, '+').replace(/_/g, '/');
        while (s.length % 4) s += '=';
        try {
          var dec = atob(s);
          if (/^https?:\/\//i.test(dec)) return dec;
        } catch (e) {
          /* 忽略 */
        }
      }
    }

    if (/(^|\.)yahoo\.com$/.test(h) && /\/RU=/.test(u.pathname)) {
      var m = u.pathname.match(/RU=([^/]+)/);
      if (m) {
        v = safeDecode(m[1]);
        if (/^https?:\/\//i.test(v)) return v;
      }
    }

    if (/(^|\.)duckduckgo\.com$/.test(h)) {
      v = u.searchParams.get('uddg') || u.searchParams.get('u');
      if (v) {
        v = safeDecode(v);
        if (/^https?:\/\//i.test(v)) return v;
      }
    }

    // Yandex /rsearch / clck
    if (/(^|\.)yandex\.[a-z.]+$/.test(h)) {
      v = u.searchParams.get('url') || u.searchParams.get('u');
      if (v) {
        v = safeDecode(v);
        if (/^https?:\/\//i.test(v)) return v;
      }
    }

    // Brave /search?q= 外链有时走 /redirect
    if (/(^|\.)search\.brave\.com$/.test(h) && /redirect|\/url/.test(u.pathname + u.search)) {
      v = u.searchParams.get('url') || u.searchParams.get('q');
      if (v) {
        v = safeDecode(v);
        if (/^https?:\/\//i.test(v)) return v;
      }
    }

    // Startpage
    if (/(^|\.)startpage\.com$/.test(h)) {
      v = u.searchParams.get('url') || u.searchParams.get('u');
      if (v) {
        v = safeDecode(v);
        if (/^https?:\/\//i.test(v)) return v;
      }
    }

    // 百度有时带 url= 参数的中间页（非 /link）
    if (/(^|\.)baidu\.com$/.test(h)) {
      v = u.searchParams.get('url') || u.searchParams.get('u') || u.searchParams.get('f');
      if (v) {
        v = safeDecode(v);
        if (/^https?:\/\//i.test(v)) return v;
      }
    }

    // 搜狗 / 360 带 url 参数
    if (/(^|\.)(sogou|so)\.com$/.test(h)) {
      v = u.searchParams.get('url') || u.searchParams.get('u') || u.searchParams.get('target');
      if (v) {
        v = safeDecode(v);
        if (/^https?:\/\//i.test(v)) return v;
      }
    }

    // 通用：任意 ?url= / ?target= / ?to= 且值是完整 http(s)
    ['url', 'target', 'to', 'u', 'link', 'redirect', 'redirect_url', 'redirectUrl'].forEach(function (k) {
      if (v) return;
      try {
        var raw = u.searchParams.get(k);
        if (!raw) return;
        raw = safeDecode(raw);
        if (/^https?:\/\//i.test(raw) && raw.indexOf(h) < 0) v = raw;
      } catch (e) {}
    });
    if (v && /^https?:\/\//i.test(v)) return v;

    return url;
  }

  // 多级解包：最多 5 层，直到不再变化
  function unwrapDeep(url) {
    var cur = String(url || '');
    var seen = Object.create(null);
    for (var i = 0; i < 5; i++) {
      if (!cur || seen[cur]) break;
      seen[cur] = true;
      var next = unwrapKnown(cur);
      if (!next || next === cur) break;
      cur = next;
    }
    return cur || url;
  }

  // 需要发请求才能拿到真实地址的跳转
  function isRedirect(url) {
    try {
      var u = new URL(url);
      var h = u.hostname.toLowerCase();
      var p = u.pathname;
      if (/(^|\.)baidu\.com$/.test(h) && (/^\/link\/?$/.test(p) || /\/s\?/.test(p + u.search) && /url=/.test(u.search))) return true;
      if (/(^|\.)sogou\.com$/.test(h) && (/^\/link\/?$/.test(p) || /\/bill_download/.test(p))) return true;
      if (/(^|\.)so\.com$/.test(h) && /^\/link\/?$/.test(p)) return true;
      if (/(^|\.)(quark\.sm\.cn|quark\.cn|m\.sm\.cn)$/.test(h) && /\/(link|jump)/.test(p)) return true;
      if (/(^|\.)toutiao\.com$/.test(h) && /\/jump/.test(p)) return true;
      if (/(^|\.)(t\.co|t\.cn|url\.cn|dwz\.cn|suo\.im|mrw\.so)$/.test(h)) return true;
      if (/(^|\.)weixin\.qq\.com$/.test(h) && /\/link/.test(p)) return true;
      // 仍是中继但参数解不出来的
      if (directTarget(url)) return false;
      for (var i = 0; i < DIRECT_RULES.length; i++) {
        var r = DIRECT_RULES[i];
        if (r.host.test(h) && (!r.path || r.path.test(p)) && (!r.params || !r.params.length)) return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  var redirectCache = Object.create(null);
  var redirectQueue = [];
  var redirectBusy = 0;

  function fetchFinal(url, cb) {
    if (typeof GM_xmlhttpRequest !== 'function') {
      cb('');
      return;
    }
    var done = false;
    function finish(v) {
      if (done) return;
      done = true;
      cb(v || '');
    }
    try {
      GM_xmlhttpRequest({
        method: 'GET',
        url: url,
        timeout: 8000,
        onload: function (r) {
          var finalUrl = r.finalUrl || r.responseURL || '';
          if (finalUrl && finalUrl !== url && /^https?:/i.test(finalUrl)) {
            finish(finalUrl);
            return;
          }
          var body = String(r.responseText || '');
          var patterns = [
            /(?:URL|url)=['"]?(https?:\/\/[^'"\s>]+)/i,
            /location\.(?:href|replace)\s*[=(]\s*['"](https?:\/\/[^'"]+)/i,
            /window\.location\s*=\s*['"](https?:\/\/[^'"]+)/i,
            /content=["']0;\s*url=(https?:\/\/[^"']+)/i,
            /"replaceUrl"\s*:\s*"(https?:\/\/[^"]+)"/i,
            /"targetUrl"\s*:\s*"(https?:\/\/[^"]+)"/i,
            /href=["'](https?:\/\/[^"']+)["'][^>]*>\s*(?:点击访问|继续访问|跳转)/i
          ];
          for (var pi = 0; pi < patterns.length; pi++) {
            var m = body.match(patterns[pi]);
            if (m && m[1] && /^https?:/i.test(m[1])) {
              finish(safeDecode(m[1]));
              return;
            }
          }
          finish('');
        },
        onerror: function () {
          finish('');
        },
        ontimeout: function () {
          finish('');
        }
      });
    } catch (e) {
      finish('');
    }
  }

  function pumpRedirects() {
    while (redirectBusy < 3 && redirectQueue.length) {
      (function (job) {
        redirectBusy++;
        fetchFinal(job.url, function (real) {
          redirectBusy--;
          if (real) redirectCache[job.url] = real;
          try {
            job.cb(real);
          } catch (e) {
            /* 忽略 */
          }
          pumpRedirects();
        });
      })(redirectQueue.shift());
    }
  }

  function resolveRedirect(url, cb) {
    if (redirectCache[url]) {
      cb(redirectCache[url]);
      return;
    }
    redirectQueue.push({ url: url, cb: cb });
    pumpRedirects();
  }

  /* ------------------------------------------------------------------ *
   * 内置引擎：搜索地址、聚合地址、结果解析（无 parse 的走 genericParse）
   * ------------------------------------------------------------------ */

  var BUILTINS = [
    {
      id: 'google',
      label: 'Google',
      short: 'G',
      color: '#8ab4f8',
      builtin: true,
      match: function (host) {
        return /(^|\.)google\.[a-z.]+$/i.test(host);
      },
      search: function (q) {
        return 'https://www.google.com/search?q=' + enc(q);
      },
      agg: function (q, n) {
        return 'https://www.google.com/search?hl=zh-CN&num=' + (n + 10) + '&q=' + enc(q);
      },
      parse: function (doc, base) {
        var out = [];
        var h3s = doc.querySelectorAll('#rso a h3, #search a h3, #main a h3');
        for (var i = 0; i < h3s.length; i++) {
          var h3 = h3s[i];
          var a = h3.closest('a[href]');
          if (!a) continue;
          var url = abs(a.getAttribute('href'), base || 'https://www.google.com');
          if (!/^https?:/i.test(url)) continue;
          var box = h3.closest('div.g') || h3.closest('div[data-hveid]') || h3.parentElement;
          var sn = box ? q1(box, ['.VwiC3b', '.IsZvec', '.aCOpRe', 'span']) : null;
          out.push({ title: text(h3), url: url, snippet: sn ? text(sn) : '' });
        }
        return out;
      }
    },
    {
      id: 'bing',
      label: 'Bing',
      short: 'B',
      color: '#7fd4a0',
      builtin: true,
      match: function (host) {
        return /(^|\.)bing\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.bing.com/search?q=' + enc(q);
      },
      agg: function (q, n) {
        return 'https://www.bing.com/search?count=' + (n + 10) + '&setlang=zh-Hans&q=' + enc(q);
      },
      parse: function (doc, base) {
        var out = [];
        var blocks = doc.querySelectorAll('li.b_algo');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h2 a[href]', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), base || 'https://www.bing.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.b_caption p', '.b_algoSlug', '.b_lineclamp2', '.b_lineclamp3', '.b_lineclamp4']);
          out.push({ title: text(a), url: url, snippet: sn ? text(sn) : '' });
        }
        return out;
      }
    },
    {
      id: 'baidu',
      label: '百度',
      short: '百',
      color: '#7aa7ff',
      builtin: true,
      match: function (host) {
        return /(^|\.)baidu\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.baidu.com/s?wd=' + enc(q);
      },
      agg: function (q, n) {
        return 'https://www.baidu.com/s?ie=utf-8&rn=' + (n + 10) + '&wd=' + enc(q);
      },
      parse: function (doc, base) {
        var out = [];
        var blocks = doc.querySelectorAll('#content_left > div.result, #content_left > div.result-op, #content_left > div.c-container');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h3 a[href]', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), base || 'https://www.baidu.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.c-abstract', '.c-span-last', '.content-right_8Zs40', '.c-color-text', '.c-font-normal']);
          out.push({
            title: text(q1(box, ['h3', 'h3 a'])) || text(a),
            url: url,
            snippet: sn ? text(sn) : ''
          });
        }
        return out;
      }
    },
    {
      id: 'sogou',
      label: '搜狗',
      short: '搜',
      color: '#ff9f5a',
      builtin: true,
      match: function (host) {
        return /(^|\.)sogou\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.sogou.com/web?query=' + enc(q);
      },
      agg: function (q, n) {
        return 'https://www.sogou.com/web?num=' + (n + 10) + '&query=' + enc(q);
      },
      parse: function (doc, base) {
        var out = [];
        var blocks = doc.querySelectorAll('div.vrwrap, div.rb, div.result');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h3 a[href]', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), base || 'https://www.sogou.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.text-layout', '.str_info', '.ft', 'div.str-text']);
          out.push({
            title: text(q1(box, ['h3', 'h3 a'])) || text(a),
            url: url,
            snippet: sn ? text(sn) : ''
          });
        }
        return out;
      }
    },
    {
      id: 'so360',
      label: '360',
      short: '3',
      color: '#62d2b8',
      builtin: true,
      match: function (host) {
        return /(^|\.)so\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.so.com/s?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://www.so.com/s?pn=1&q=' + enc(q);
      },
      parse: function (doc, base) {
        var out = [];
        var blocks = doc.querySelectorAll('li.res-list, div.res-list');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h3 a[href]', 'h3 a']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), base || 'https://www.so.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.res-desc', '.res-rich', '.content']);
          out.push({
            title: text(q1(box, ['h3', 'h3 a'])) || text(a),
            url: url,
            snippet: sn ? text(sn) : ''
          });
        }
        return out;
      }
    },
    {
      id: 'ddg',
      label: 'DuckDuckGo',
      short: 'D',
      color: '#f2a48c',
      builtin: true,
      match: function (host) {
        return /(^|\.)duckduckgo\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://duckduckgo.com/?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://html.duckduckgo.com/html/?q=' + enc(q);
      },
      parse: function (doc, base) {
        var out = [];
        var blocks = doc.querySelectorAll('div.result');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['a.result__a', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), base || 'https://duckduckgo.com');
          url = unwrapDeep(url);
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.result__snippet']);
          out.push({ title: text(a), url: url, snippet: sn ? text(sn) : '' });
        }
        return out;
      }
    },
    {
      id: 'yahoo',
      label: 'Yahoo',
      short: 'Y',
      color: '#b39ddb',
      builtin: true,
      match: function (host) {
        return /(^|\.)yahoo\.(com|co\.jp|com\.tw|com\.hk|de|fr|co\.uk)$/i.test(host);
      },
      search: function (q) {
        return 'https://search.yahoo.com/search?p=' + enc(q);
      },
      agg: function (q) {
        return 'https://search.yahoo.com/search?p=' + enc(q);
      },
      parse: function (doc, base) {
        var out = [];
        var blocks = doc.querySelectorAll('div.algo, div.dd.algo, li div.algo');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h3 a[href]', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), base || 'https://search.yahoo.com');
          url = unwrapDeep(url);
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.compText', '.aAbs', 'p']);
          out.push({
            title: text(q1(box, ['h3'])) || text(a),
            url: url,
            snippet: sn ? text(sn) : ''
          });
        }
        return out;
      }
    },
    {
      id: 'yandex',
      label: 'Yandex',
      short: 'Yx',
      color: '#ff8a80',
      builtin: true,
      match: function (host) {
        return /(^|\.)yandex\.(com|ru|com\.tr|kz|by|com\.ua|uz|com\.ge)$/i.test(host);
      },
      search: function (q) {
        return 'https://yandex.com/search/?text=' + enc(q);
      },
      agg: function (q) {
        return 'https://yandex.com/search/?text=' + enc(q);
      },
      parse: function (doc, base) {
        var out = [];
        var blocks = doc.querySelectorAll('li.serp-item, div.serp-item');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h2 a[href]', 'a.OrganicTitle-Link', 'a.Link_theme_normal', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), base || 'https://yandex.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.OrganicTextContentSpan', '.TextContainer', '.OrganicSubtitle', 'span']);
          out.push({
            title: text(q1(box, ['h2', 'a.OrganicTitle-Link'])) || text(a),
            url: url,
            snippet: sn ? text(sn) : ''
          });
        }
        return out;
      }
    },
    {
      id: 'brave',
      label: 'Brave',
      short: 'Br',
      color: '#fb8c78',
      builtin: true,
      match: function (host) {
        return /(^|\.)search\.brave\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://search.brave.com/search?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://search.brave.com/search?q=' + enc(q);
      }
    },
    {
      id: 'ecosia',
      label: 'Ecosia',
      short: 'Ec',
      color: '#7ee0a1',
      builtin: true,
      match: function (host) {
        return /(^|\.)ecosia\.org$/i.test(host);
      },
      search: function (q) {
        return 'https://www.ecosia.org/search?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://www.ecosia.org/search?q=' + enc(q);
      }
    },
    {
      id: 'startpage',
      label: 'Startpage',
      short: 'Sp',
      color: '#9aa7ff',
      builtin: true,
      match: function (host) {
        return /(^|\.)startpage\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.startpage.com/sp/search?query=' + enc(q);
      },
      agg: function (q) {
        return 'https://www.startpage.com/sp/search?query=' + enc(q);
      }
    },
    {
      id: 'qwant',
      label: 'Qwant',
      short: 'Q',
      color: '#8bd0ff',
      builtin: true,
      match: function (host) {
        return /(^|\.)qwant\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.qwant.com/?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://www.qwant.com/?q=' + enc(q);
      }
    },
    {
      id: 'toutiao',
      label: '头条搜索',
      short: '头',
      color: '#ff7b7b',
      builtin: true,
      match: function (host) {
        return /(^|\.)so\.toutiao\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://so.toutiao.com/search?keyword=' + enc(q);
      },
      agg: function (q) {
        return 'https://so.toutiao.com/search?keyword=' + enc(q);
      }
    },
    {
      id: 'quark',
      label: '夸克',
      short: '夸',
      color: '#a0b4ff',
      builtin: true,
      match: function (host) {
        return /(^|\.)(quark\.sm\.cn|quark\.cn)$/i.test(host);
      },
      search: function (q) {
        return 'https://quark.sm.cn/s?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://quark.sm.cn/s?q=' + enc(q);
      }
    },
    {
      id: 'shenma',
      label: '神马',
      short: '神',
      color: '#ffd180',
      builtin: true,
      match: function (host) {
        return /(^|\.)m\.sm\.cn$/i.test(host);
      },
      search: function (q) {
        return 'https://m.sm.cn/s?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://m.sm.cn/s?q=' + enc(q);
      }
    }
  ];

  /* ------------------------------------------------------------------ *
   * 自定义引擎
   * ------------------------------------------------------------------ */

  function applyTemplate(tpl, q) {
    var s = enc(q);
    if (/\{q\}|%s/.test(tpl)) {
      return tpl.replace(/\{q\}|%s/g, function () {
        return s;
      });
    }
    return tpl + s;
  }

  function customSanitize(list) {
    var out = [];
    if (!Array.isArray(list)) return out;
    list.forEach(function (c) {
      if (!c || typeof c !== 'object') return;
      var label = String(c.label || '').trim();
      var tpl = String(c.template || '').trim();
      if (!label || !/^https?:\/\//i.test(tpl)) return;
      out.push({
        id: String(c.id || 'c' + Math.random().toString(36).slice(2, 9)),
        label: label.slice(0, 16),
        template: tpl,
        color: /^#[0-9a-f]{3,8}$/i.test(String(c.color || '')) ? c.color : CUSTOM_COLORS[out.length % CUSTOM_COLORS.length]
      });
    });
    return out;
  }

  function customEngine(c) {
    return {
      id: c.id,
      label: c.label,
      short: c.label.slice(0, 1),
      color: c.color,
      builtin: false,
      customTemplate: c.template,
      match: function () {
        return false;
      },
      search: function (q) {
        return applyTemplate(c.template, q);
      },
      agg: function (q) {
        return applyTemplate(c.template, q);
      }
    };
  }

  function allEngines() {
    var list = BUILTINS.slice();
    (cfg.custom || []).forEach(function (c) {
      list.push(customEngine(c));
    });
    return list;
  }

  function allIds(customList) {
    var ids = BUILTINS.map(function (e) {
      return e.id;
    });
    (customList || []).forEach(function (c) {
      ids.push(c.id);
    });
    return ids;
  }

  // 自定义引擎：用模板的 {q} 前后缀反推当前搜索词
  function matchCustom(tpl, href) {
    var m = String(tpl || '').match(/\{q\}|%s/);
    if (!m) return null;
    var prefix = tpl.slice(0, m.index);
    var suffix = tpl.slice(m.index + m[0].length);
    if (!href || href.slice(0, prefix.length) !== prefix) return null;
    var rest = href.slice(prefix.length);
    if (suffix) {
      var at = rest.indexOf(suffix);
      if (at < 0) return null;
      rest = rest.slice(0, at);
    } else {
      var cut = rest.search(/[&#]/);
      if (cut >= 0) rest = rest.slice(0, cut);
    }
    var q = '';
    try {
      q = decodeURIComponent(rest.replace(/\+/g, ' '));
    } catch (e) {
      q = rest;
    }
    q = q.trim();
    return q || null;
  }

  // 从结果页 URL 反推引擎与关键词；非搜索页返回 null
  function detectSerp(href) {
    var u;
    try {
      u = new URL(href);
    } catch (e) {
      return null;
    }
    var host = u.hostname.toLowerCase();
    var i;
    for (i = 0; i < BUILTINS.length; i++) {
      var e = BUILTINS[i];
      if (!e.match(host)) continue;
      var keys = ['q', 'wd', 'word', 'query', 'keyword', 'p', 'text'];
      for (var j = 0; j < keys.length; j++) {
        var v = u.searchParams.get(keys[j]);
        if (v && v.trim()) return { id: e.id, engine: e, query: v.trim() };
      }
      return null;
    }
    for (i = 0; i < (cfg.custom || []).length; i++) {
      var ce = customEngine(cfg.custom[i]);
      var cq = matchCustom(ce.customTemplate, href);
      if (cq) return { id: ce.id, engine: ce, query: cq };
    }
    return null;
  }

  // 搜索词拆成高亮词条：按空白/标点切开、去重、长词优先
  function queryTokens(q) {
    var parts = String(q || '').split(/[\s,，、|+\/]+/).filter(function (t) {
      return t.length >= 1;
    });
    var seen = Object.create(null);
    parts = parts.filter(function (t) {
      var k = t.toLowerCase();
      if (seen[k]) return false;
      seen[k] = true;
      return true;
    });
    parts.sort(function (a, b) {
      return b.length - a.length;
    });
    return parts.slice(0, 8);
  }

  // 屏蔽词列表解析（逗号/空格/顿号/分号分隔）
  function parseWordInput(s) {
    return String(s || '').split(/[,，、;；\s]+/).map(function (t) {
      return t.trim();
    }).filter(function (t) {
      return !!t;
    }).slice(0, 20);
  }

  function matchKeyword(text, list) {
    var s = String(text || '').toLowerCase();
    var arr = list || [];
    for (var i = 0; i < arr.length; i++) {
      var k = String(arr[i] || '').trim().toLowerCase();
      if (k && s.indexOf(k) >= 0) return k;
    }
    return '';
  }

  /* ------------------------------------------------------------------ *
   * 可疑域名判断
   * ------------------------------------------------------------------ */

  // 黑产常用的高风险后缀（可被白名单覆盖）
  var RISKY_TLDS = ['tk', 'ml', 'ga', 'cf', 'gq', 'top', 'xyz', 'buzz', 'click', 'icu', 'cyou',
    'rest', 'monster', 'quest', 'sbs', 'loan', 'bid', 'work', 'men', 'gdn', 'date', 'party', 'racing', 'win', 'stream'];

  // 用户输入的域名列表：逗号/空格/顿号/分号分隔，允许 *.example.com 写法
  function parseDomainInput(s) {
    return String(s || '').split(/[\s,，、;；]+/).map(function (d) {
      return d.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^\*?\./, '');
    }).filter(function (d) {
      return /^[a-z0-9.-]+\.[a-z]{2,}$/.test(d);
    });
  }

  function inDomainList(host, list) {
    var arr = list || [];
    for (var i = 0; i < arr.length; i++) {
      var d = String(arr[i] || '').toLowerCase();
      if (!d) continue;
      if (host === d || host.slice(-(d.length + 1)) === '.' + d) return true;
    }
    return false;
  }

  /* ------------------------------------------------------------------ *
   * 站点黑白名单：决定脚本在哪些站点运行
   *   白名单 → 强制运行（跳过敏感站点 / 登录页闸门）
   *   黑名单 → 不注入任何页面增强，只保留面板与脚本菜单，便于随时移出
   *   两者都不命中 → 走原来的默认判定
   * ------------------------------------------------------------------ */
  function siteHost() {
    try {
      return String(location.hostname || '').toLowerCase();
    } catch (e) {
      return '';
    }
  }

  // 站点名单输入：在域名规则之外，额外允许 IP 直连与 localhost
  function parseSiteInput(s) {
    var out = parseDomainInput(s);
    String(s || '').split(/[\s,，、;；]+/).forEach(function (d) {
      var h = d.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^\*?\./, '').replace(/:\d+$/, '');
      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h) || h === 'localhost') out.push(h);
    });
    var seen = {};
    return out.filter(function (d) {
      if (!d || seen[d]) return false;
      seen[d] = 1;
      return true;
    });
  }

  function inSiteWhite() {
    try { return !!cfg && inDomainList(siteHost(), cfg.siteWl); } catch (e) { return false; }
  }
  function inSiteBlack() {
    try { return !!cfg && inDomainList(siteHost(), cfg.siteBl); } catch (e) { return false; }
  }
  function siteListState() {
    if (inSiteBlack()) return 'bl';
    if (inSiteWhite()) return 'wl';
    return '';
  }
  function setSiteList(which) {
    var h = siteHost();
    if (!h) return false;
    if (!Array.isArray(cfg.siteWl)) cfg.siteWl = [];
    if (!Array.isArray(cfg.siteBl)) cfg.siteBl = [];
    cfg.siteWl = cfg.siteWl.filter(function (d) { return d !== h; });
    cfg.siteBl = cfg.siteBl.filter(function (d) { return d !== h; });
    if (which === 'wl') cfg.siteWl.push(h);
    if (which === 'bl') cfg.siteBl.push(h);
    saveCfg();
    return true;
  }
  // 菜单 / 面板共用：同一名单再点一次即移出
  function siteToggle(which) {
    var cur = siteListState();
    setSiteList(cur === which ? '' : which);
    var st = siteListState();
    toast(st === 'wl' ? L('本站已加入白名单，刷新后生效', 'Allowlisted — refresh to apply', 'Liste blanche — actualiser pour appliquer')
      : st === 'bl' ? L('本站已加入黑名单，刷新后生效', 'Blocklisted — refresh to apply', 'Liste noire — actualiser pour appliquer')
        : L('本站已移出名单，刷新后生效', 'Removed from lists — refresh to apply', 'Retiré des listes — actualiser pour appliquer'));
  }

  // 返回拦截原因；空字符串表示放行
  function assessRisk(url) {
    var host = '';
    try {
      host = new URL(url).hostname.toLowerCase();
    } catch (e) {
      return '';
    }
    if (!host) return '';
    if (inDomainList(host, cfg.riskAllow)) return '';
    if (inDomainList(host, cfg.riskDomains)) return '自定义黑名单';
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return L('IP 直连', 'Direct IP', 'IP directe');
    if (/(^|\.)xn--/.test(host)) return L('Punycode 域名', 'Punycode domain', 'Domaine Punycode');
    var tld = host.split('.').pop();
    if (RISKY_TLDS.indexOf(tld) >= 0) return '.' + tld + L(' 高风险后缀', ' risky TLD', ' extension à risque');
    return '';
  }

  /* ------------------------------------------------------------------ *
   * 配置
   * ------------------------------------------------------------------ */

  function loadCfg() {
    var raw = null;
    try {
      raw = typeof GM_getValue === 'function' ? GM_getValue(CFG_KEY, null) : null;
    } catch (e) {
      raw = null;
    }
    if (typeof raw === 'string') {
      try {
        raw = JSON.parse(raw);
      } catch (e) {
        raw = null;
      }
    }
    var cfg = {};
    var k;
    for (k in DEFAULTS) {
      if (Object.prototype.hasOwnProperty.call(DEFAULTS, k)) cfg[k] = DEFAULTS[k];
    }
    if (raw && typeof raw === 'object') {
      for (k in DEFAULTS) {
        if (Object.prototype.hasOwnProperty.call(DEFAULTS, k) && raw[k] !== undefined && raw[k] !== null) {
          cfg[k] = raw[k];
        }
      }
    }
    if (!Array.isArray(cfg.active)) cfg.active = DEFAULTS.active.slice();
    cfg.custom = customSanitize(cfg.custom);
    var ids = allIds(cfg.custom);
    cfg.active = cfg.active.filter(function (id) {
      return ids.indexOf(id) >= 0;
    });
    if (['bg', 'front', 'current'].indexOf(cfg.openMode) < 0) cfg.openMode = 'bg';
    if (['all', 'serp', 'none'].indexOf(cfg.showFab) < 0) cfg.showFab = 'all';
    cfg.aggLimit = Math.min(30, Math.max(5, parseInt(cfg.aggLimit, 10) || 10));
    if (!/^[A-Za-z0-9+]+$/.test(String(cfg.hotkey))) cfg.hotkey = DEFAULTS.hotkey;
    cfg.lang = CUR_LANG;   // 语言以 mes-lang 存的那份为准
    ['adsFilter', 'highlight', 'unredirect', 'clean', 'hotkeyOn', 'riskFilter', 'freeCopy', 'protectRedirect', 'protectHijack',
      'favicon', 'counter', 'keywordFilterOn', 'autoPager', 'railOn', 'aggGroup', 'directJump', 'blockOn', 'subsWifiOnly',
      'pagerAll'].forEach(function (key) {
      cfg[key] = !(cfg[key] === false || cfg[key] === '0' || cfg[key] === 0 || cfg[key] === 'false');
    });
    if (['none', 'dark', 'warm', 'light'].indexOf(cfg.theme) < 0) cfg.theme = 'none';
    if (['dark', 'light'].indexOf(cfg.panelTheme) < 0) cfg.panelTheme = 'dark';
    if (!cfg.panelPos || typeof cfg.panelPos !== 'object' ||
      !isFinite(cfg.panelPos.x) || !isFinite(cfg.panelPos.y)) cfg.panelPos = null;
    else cfg.panelPos = { x: Math.round(cfg.panelPos.x), y: Math.round(cfg.panelPos.y) };
    cfg.blockRules = typeof cfg.blockRules === 'string' ? cfg.blockRules : '';
    cfg.blockSubs = (Array.isArray(cfg.blockSubs) ? cfg.blockSubs : []).map(function (s) {
      var url = '';
      if (typeof s === 'string') url = s;
      else if (s && typeof s === 'object') url = String(s.url || '');
      url = url.trim();
      return { url: url, on: !(s && typeof s === 'object' && (s.on === false || s.on === '0')) };
    }).filter(function (s) {
      return /^https?:\/\//i.test(s.url) && s.url.length < 2000;
    }).slice(0, 20);
    cfg.keywordFilter = parseWordInput(Array.isArray(cfg.keywordFilter) ? cfg.keywordFilter.join(',') : cfg.keywordFilter);
    if (!Array.isArray(cfg.riskDomains)) cfg.riskDomains = [];
    if (!Array.isArray(cfg.riskAllow)) cfg.riskAllow = [];
    cfg.riskDomains = parseDomainInput(cfg.riskDomains.join(','));
    cfg.riskAllow = parseDomainInput(cfg.riskAllow.join(','));
    return cfg;
  }

  function saveCfg() {
    try {
      if (typeof GM_setValue === 'function') GM_setValue(CFG_KEY, JSON.stringify(cfg));
    } catch (e) {
      /* 忽略存储失败 */
    }
  }

  var cfg = loadCfg();
  var serp = null;
  var busy = false;
  var ui = null;
  var lastRender = null;   // 最近一次聚合结果，供规则变化后重新套用

  /* ------------------------------------------------------------------ *
   * 打开标签页 / 请求
   * ------------------------------------------------------------------ */

  function openTab(url, active) {
    try {
      if (typeof GM_openInTab === 'function') {
        GM_openInTab(url, { active: !!active, insert: true, setParent: true });
        return true;
      }
    } catch (e) {
      /* 回退 window.open */
    }
    var w = window.open(url, '_blank');
    if (w) {
      try {
        w.opener = null;
      } catch (e) {
        /* 忽略 */
      }
    }
    return !!w;
  }

  function fetchText(url, timeout) {
    return new Promise(function (resolve) {
      var done = false;
      function finish(ok, data, err) {
        if (done) return;
        done = true;
        resolve({ ok: ok, data: data || '', err: err || '' });
      }
      if (typeof GM_xmlhttpRequest !== 'function') {
        finish(false, '', L('当前环境不支持跨域请求', 'Cross-origin requests unavailable'));
        return;
      }
      try {
        GM_xmlhttpRequest({
          method: 'GET',
          url: url,
          timeout: timeout || 12000,
          headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
          },
          onload: function (r) {
            if (r.status >= 200 && r.status < 400) finish(true, r.responseText, '');
            else finish(false, r.responseText, 'HTTP ' + r.status);
          },
          onerror: function () {
            finish(false, '', L('网络错误', 'Network error'));
          },
          ontimeout: function () {
            finish(false, '', L('请求超时', 'Request timeout'));
          }
        });
      } catch (e) {
        finish(false, '', L('请求异常', 'Request failed'));
      }
    });
  }

  // 搜索引擎返回验证页时给出更准确的状态
  function looksBlocked(html) {
    return /百度安全验证|请输入验证码|访问异常|安全验证|unusual traffic|verify you are human|captcha/i.test(html || '');
  }

  /* ------------------------------------------------------------------ *
   * 结果页增强：广告隐藏 / 关键词高亮 / 链接还原
   * ------------------------------------------------------------------ */

  var SERP_RULES = {
    google: {
      ads: ['#tads', '#tadsb', '#bottomads', '.commercial-unit-desktop-top', '.commercial-unit-desktop-rhs',
        '.ads-ad', 'div[data-text-ad]', '.uEierd', '#rhs .cu-container'],
      scope: ['#search', '#rso', '#main']
    },
    bing: {
      ads: ['li.b_ad', '#bads', '.b_ad', '#ads', '.b_adLastChild'],
      scope: ['#b_results', '#b_content']
    },
    baidu: {
      ads: ['#content_left [data-tuiguang]', '#content_left .ec_wise_ad', '#content_left .ec-tuiguang',
        '#content_left .ec_result', '.ec-tuiguang', '[class*="ec_tuiguang"]'],
      scope: ['#content_left', '#content_right']
    },
    sogou: {
      ads: ['[data-ad]', '.ec_ad', '.sogou_ad', '#adblock', '.rb.ec'],
      scope: ['#main', '#results']
    },
    so360: {
      ads: ['.res-list.ec_ad', '.res-ad', '[data-ad]', '#e_idea_pp', '.so-ad'],
      scope: ['#main', '#result']
    },
    ddg: {
      ads: ['.result--ad', '.result--ad--small', '.result--sponsored'],
      scope: ['#links', '.results']
    },
    yahoo: {
      ads: ['.dd.algo .adt', '.algo .adt', '.Ads', '#right'],
      scope: ['#web', '#left']
    },
    yandex: {
      ads: ['.serp-adv', '.serp-item[data-bem*="adv"]', '.AdvProductGallery', '#adv_top'],
      scope: ['.content__main', '#search-result']
    },
    toutiao: {
      ads: ['[data-ad]', '.cs-view-ad', '[class*="ad-"]'],
      scope: ['#root', 'main']
    },
    brave: {
      ads: ['.snippet[data-type="ad"]', '.ad-snippet'],
      scope: ['#results', 'main']
    },
    ecosia: {
      ads: ['.result--ad', '[data-test-id="ad"]'],
      scope: ['main']
    },
    startpage: {
      ads: ['.w-gl__result--ad', '.result--ad'],
      scope: ['#main', 'main']
    },
    qwant: {
      ads: ['.result--ad'],
      scope: ['main']
    },
    quark: {
      ads: ['.result-ad', '[class*="ad-"]'],
      scope: ['#app', 'main']
    },
    shenma: {
      ads: ['.result-ad'],
      scope: ['#app', 'main']
    }
  };

  var pageStyle = null;

  function injectPageCss() {
    if (pageStyle || !document.documentElement) return;
    var style = document.createElement('style');
    style.id = 'mes-page-style';
    style.textContent = [
      'mark.mes-hl{background:var(--mes-hl-bg,rgba(255,214,102,.55));color:var(--mes-hl-fg,inherit);border-radius:2px;padding:0 1px;box-shadow:0 0 0 1px var(--mes-hl-ring,rgba(255,214,102,.28))}',
      'mark.mes-hl:first-letter{text-transform:none}',
      // 命中规则 / 可疑结果的标题标志
      '.mes-flag{display:inline-block;flex:0 0 auto;margin-right:5px;padding:0 5px;border-radius:4px;font:10px/16px -apple-system,"Microsoft YaHei",sans-serif;font-weight:700;letter-spacing:.3px;vertical-align:1px;white-space:nowrap;cursor:help}',
      '.mes-flag-risk{background:#ff4d4f;color:#fff;box-shadow:0 0 0 2px rgba(255,77,79,.25)}',
      '.mes-flag-block{background:rgba(150,150,150,.9);color:#fff}',
      // 每条结果右下角的「拉黑本站」
      '.mes-blk-add{display:inline-block;float:right;margin:6px 0 0 8px;padding:1px 7px;border:1px solid var(--mes-blk-border,rgba(255,120,120,.45));border-radius:6px;background:var(--mes-blk-bg,rgba(255,120,120,.10));color:var(--mes-blk-fg,#d4574f);font:11px/16px -apple-system,"Microsoft YaHei",sans-serif;cursor:pointer;opacity:.34;transition:opacity .12s,color .12s,background .12s}',
      '[data-mes-blk-btn]:hover>.mes-blk-add,.mes-blk-add:hover,.mes-blk-add:focus{opacity:1}',
      '.mes-blk-add:hover{background:var(--mes-blk-bg-hover,rgba(255,120,120,.22));color:var(--mes-blk-fg-hover,#c0392b)}',
      'html.mes-dark .mes-blk-add{color:var(--mes-blk-fg,#ffb3a8);border-color:var(--mes-blk-border,rgba(255,120,120,.5));background:var(--mes-blk-bg,rgba(255,120,120,.14))}',

      /* 拉黑按钮色：全主题强制吃 CSS 变量，压过 html.mes-dark body button / a 的主题色 */
      '.mes-blk-add,.mes-blk-add-mini{color:var(--mes-blk-fg,#e0857d)!important;border-color:var(--mes-blk-border,rgba(255,120,120,.45))!important;background:var(--mes-blk-bg,rgba(255,120,120,.12))!important}',
      'html.mes-dark .mes-blk-add,html.mes-dark .mes-blk-add-mini,html.mes-light-page .mes-blk-add,html.mes-light-page .mes-blk-add-mini,html.mes-warm .mes-blk-add,html.mes-warm .mes-blk-add-mini{color:var(--mes-blk-fg,#e0857d)!important;border-color:var(--mes-blk-border,rgba(255,120,120,.45))!important;background:var(--mes-blk-bg,rgba(255,120,120,.12))!important}',
      'html.mes-dark body .mes-blk-add,html.mes-dark body .mes-blk-add-mini,html.mes-light-page body .mes-blk-add,html.mes-light-page body .mes-blk-add-mini{color:var(--mes-blk-fg,#e0857d)!important;border-color:var(--mes-blk-border,rgba(255,120,120,.45))!important;background:var(--mes-blk-bg,rgba(255,120,120,.12))!important}',
      '.mes-blk-add:hover,.mes-blk-add:focus,.mes-blk-add-mini:hover,.mes-blk-add-mini:focus{color:var(--mes-blk-fg-hover,var(--mes-blk-fg,#c0392b))!important;background:var(--mes-blk-bg-hover,rgba(255,120,120,.26))!important}',

      '#mes-toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,10px);z-index:2147483600;max-width:80vw;padding:8px 14px;border-radius:10px;background:rgba(28,32,40,.94);color:#f0f3f8;font:12px/1.5 -apple-system,"Microsoft YaHei",sans-serif;box-shadow:0 8px 26px rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .18s,transform .18s}',
      '#mes-toast.on{opacity:1;transform:translate(-50%,0)}',
      'body[data-mes-clean] a[href]{text-decoration:none!important}',
      'body[data-mes-clean] a[href]:hover{text-decoration:underline!important}',
      'body[data-mes-clean] ::selection{background:rgba(76,141,255,.35)}',
      'html.mes-dark{background:#0f1216!important;color-scheme:dark}',
      'html.mes-dark body{background:#0f1216!important;color:#d6dbe4!important}',
      'html.mes-dark body div,html.mes-dark body section,html.mes-dark body article,html.mes-dark body main,html.mes-dark body aside,html.mes-dark body header,html.mes-dark body footer,html.mes-dark body nav,html.mes-dark body ul,html.mes-dark body ol,html.mes-dark body li,html.mes-dark body table,html.mes-dark body tr,html.mes-dark body td,html.mes-dark body form,html.mes-dark body dl,html.mes-dark body dd{background-color:transparent!important}',
      'html.mes-dark body p,html.mes-dark body span,html.mes-dark body div,html.mes-dark body li,html.mes-dark body td,html.mes-dark body h1,html.mes-dark body h2,html.mes-dark body h3,html.mes-dark body h4,html.mes-dark body strong,html.mes-dark body b,html.mes-dark body em,html.mes-dark body label,html.mes-dark body cite{color:#d6dbe4!important}',
      'html.mes-dark body a,html.mes-dark body a *{color:#8fb6ff!important}',
      'html.mes-dark body a:visited,html.mes-dark body a:visited *{color:#b39ddb!important}',
      'html.mes-dark body input,html.mes-dark body textarea,html.mes-dark body select,html.mes-dark body button{background:#171c24!important;color:#d6dbe4!important;border-color:#2a313d!important}',
      'html.mes-dark body img,html.mes-dark body video,html.mes-dark body canvas{opacity:.92}',
      'html.mes-dark body hr{border-color:#242a35!important}',
      // 页面浅色主题：把常被站点做成深色的结果页统一压成白底深字
      'html.mes-light-page{background:#fff!important;color-scheme:light}',
      'html.mes-light-page body{background:#fff!important;color:#202124!important}',
      'html.mes-light-page body div,html.mes-light-page body section,html.mes-light-page body article,html.mes-light-page body main,html.mes-light-page body aside,html.mes-light-page body header,html.mes-light-page body footer,html.mes-light-page body nav,html.mes-light-page body ul,html.mes-light-page body ol,html.mes-light-page body li,html.mes-light-page body table,html.mes-light-page body tr,html.mes-light-page body td,html.mes-light-page body form{background-color:transparent!important}',
      'html.mes-light-page body p,html.mes-light-page body span,html.mes-light-page body div,html.mes-light-page body li,html.mes-light-page body td,html.mes-light-page body h1,html.mes-light-page body h2,html.mes-light-page body h3,html.mes-light-page body h4,html.mes-light-page body strong,html.mes-light-page body b,html.mes-light-page body em,html.mes-light-page body label,html.mes-light-page body cite{color:#202124!important}',
      'html.mes-light-page body a,html.mes-light-page body a *{color:#1a0dab!important}',
      'html.mes-light-page body a:visited,html.mes-light-page body a:visited *{color:#681da8!important}',
      'html.mes-light-page body input,html.mes-light-page body textarea,html.mes-light-page body select,html.mes-light-page body button{background:#fff!important;color:#202124!important;border-color:#d2d5da!important}',
      'html.mes-light-page #mes-pager-note{color:#5f6368}',
      'html.mes-ser-cols #rso,html.mes-ser-cols #b_results,html.mes-ser-cols #content_left,html.mes-ser-cols #links,html.mes-ser-cols #web,html.mes-ser-cols .searchCenterMiddle,html.mes-ser-cols .serp-list,html.mes-ser-cols #results,html.mes-ser-cols #result{display:grid!important;grid-template-columns:repeat(var(--mes-scols,2),minmax(0,1fr))!important;column-gap:16px!important;row-gap:14px!important;align-items:start!important}',
      'html.mes-ser-cols #rso>*,html.mes-ser-cols #b_results>*,html.mes-ser-cols #content_left>*,html.mes-ser-cols #links>*,html.mes-ser-cols #web>*,html.mes-ser-cols .searchCenterMiddle>*,html.mes-ser-cols .serp-list>*,html.mes-ser-cols #results>*,html.mes-ser-cols #result>*{width:auto!important;max-width:100%!important;min-width:0!important;float:none!important;margin-left:0!important;margin-right:0!important;overflow-wrap:anywhere!important}',
      'html.mes-ser-cols #b_results>.b_pag,html.mes-ser-cols #b_results>.b_no,html.mes-ser-cols #content_left>.page{grid-column:1/-1!important}',
      // 多列时把结果容器撑到整页宽，否则引擎原有的 600~700px 窄容器会把三列挤成一团
      'html.mes-ser-wide #b_content,html.mes-ser-wide .b_content,html.mes-ser-wide #rcnt,html.mes-ser-wide #center_col,html.mes-ser-wide #container,html.mes-ser-wide #main,html.mes-ser-wide #page,html.mes-ser-wide .results{max-width:none!important;width:100%!important;box-sizing:border-box!important}',
      'html.mes-ser-wide #b_content{padding-left:20px!important;padding-right:20px!important}',
      'html.mes-ser-wide #b_results,html.mes-ser-wide #rso,html.mes-ser-wide #content_left,html.mes-ser-wide #links,html.mes-ser-wide #web,html.mes-ser-wide #results,html.mes-ser-wide #result,html.mes-ser-wide .searchCenterMiddle,html.mes-ser-wide .serp-list{width:100%!important;max-width:none!important}',
      'html.mes-ser-wide #content_right,html.mes-ser-wide #rhs,html.mes-ser-wide .b_sideBleed{display:none!important}',
      'html.mes-freecopy,html.mes-freecopy body,html.mes-freecopy body *{-webkit-user-select:text!important;user-select:text!important}',
      'html.mes-freecopy input,html.mes-freecopy textarea,html.mes-freecopy select{-webkit-user-select:auto!important;user-select:auto!important}',
      '#mes-risk-note{grid-column:1/-1;margin:0 0 12px;padding:8px 12px;border-radius:8px;border:1px dashed rgba(255,110,110,.55);background:rgba(255,110,110,.12);color:#c0392b;font:12px/1.5 -apple-system,"Microsoft YaHei",sans-serif;cursor:pointer}',
      'html.mes-dark #mes-risk-note{color:#ffb3a8;background:rgba(255,110,110,.16);border-color:rgba(255,110,110,.45)}',
      '.mes-fav{width:16px;height:16px;border-radius:4px;margin-right:6px;vertical-align:-3px;object-fit:contain}',
      '.mes-idx{display:inline-block;min-width:18px;height:18px;line-height:18px;padding:0 4px;margin-right:6px;border-radius:5px;background:rgba(76,141,255,.15);color:#4c8dff;font:11px/18px -apple-system,"Microsoft YaHei",sans-serif;text-align:center;vertical-align:1px}',
      '#mes-kw-note{grid-column:1/-1;margin:0 0 12px;padding:8px 12px;border-radius:8px;border:1px dashed rgba(150,150,150,.5);background:rgba(150,150,150,.12);color:#666;font:12px/1.5 -apple-system,"Microsoft YaHei",sans-serif;cursor:pointer}',
      'html.mes-dark #mes-kw-note{color:#c3cad6;background:rgba(150,160,180,.14)}',
      '#mes-pager-note{grid-column:1/-1;margin:8px 0;padding:8px;text-align:center;font:12px/1.5 -apple-system,"Microsoft YaHei",sans-serif;color:#7f8899}',
      '.mes-pager-gap{grid-column:1/-1;display:flex;align-items:center;gap:10px;margin:16px 0 10px;color:#8b93a3;font:12px/1.4 -apple-system,"Microsoft YaHei",sans-serif;user-select:none;pointer-events:none}',
      '.mes-pager-gap:before,.mes-pager-gap:after{content:"";flex:1 1 auto;height:1px;background:currentColor;opacity:.22}',
      'html.mes-dark .mes-pager-gap{color:#98a2b3}',
      '[data-mes-blk="1"]:not([data-mes-blk-open="1"])>*{display:none!important}',
      '[data-mes-blk="1"]>[data-mes-blk-row]{display:flex!important;align-items:center;gap:8px;margin:0;padding:8px 12px;border:1px dashed rgba(150,150,150,.5);border-radius:8px;background:rgba(150,150,150,.10);color:#6b7280;font:12px/1.5 -apple-system,"Microsoft YaHei",sans-serif}',
      '[data-mes-blk="1"]>[data-mes-blk-row] b{font-weight:600;color:#b4534b}',
      '[data-mes-blk="1"]>[data-mes-blk-row] span{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '[data-mes-blk="1"]>[data-mes-blk-row] button{flex:0 0 auto;border:0;background:transparent;color:#7f8899;font:12px/1 -apple-system,"Microsoft YaHei",sans-serif;cursor:pointer;padding:2px 4px}',
      'html.mes-dark [data-mes-blk="1"]>[data-mes-blk-row]{color:#a8b1c0;background:rgba(160,170,190,.12);border-color:rgba(160,170,190,.4)}',
      'html.mes-dark [data-mes-blk="1"]>[data-mes-blk-row] b{color:#ffb3a8}',
      // 右侧贴边翻页面板
      '.mes-rail{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:2147483000;display:flex;flex-direction:column;gap:4px;width:62px;padding:6px 6px;box-sizing:border-box;background:rgba(22,24,30,.94);border:1px solid rgba(255,255,255,.14);border-right:0;border-radius:10px 0 0 10px;box-shadow:0 8px 24px rgba(0,0,0,.28);color:#e6e8ee;font:12px/1.2 -apple-system,"Microsoft YaHei",sans-serif;transition:width .18s ease,padding .18s ease;contain:layout style paint}',
      '.mes-rail *{box-sizing:border-box}',
      '.mes-rail-hd{display:flex;align-items:center;justify-content:flex-end;gap:3px;padding:0 1px;height:18px;color:#9aa3b2;font-size:10px;line-height:1}',
      '.mes-rail-page{text-align:center;font-weight:600;font-size:12px;letter-spacing:.5px;color:#cfe0ff;white-space:nowrap;overflow:hidden;cursor:text;border-radius:5px;padding:2px 0}',
  '.mes-rail-page:hover{background:rgba(76,141,255,.18)}',
      '.mes-rail-b{display:block;width:100%;height:28px;border:0;border-radius:7px;background:rgba(255,255,255,.06);color:#dfe4ee;font:13px/1 -apple-system,"Microsoft YaHei",sans-serif;cursor:pointer;transition:background .12s}',
      '.mes-rail-b:hover{background:rgba(76,141,255,.35);color:#fff}',
      '.mes-rail-b:active{background:rgba(76,141,255,.55)}',
      '.mes-rail-mini{width:20px;height:20px;font-size:13px;padding:0;background:rgba(255,255,255,.08);border-radius:6px;color:#c3cad8}',
      '.mes-rail-jump{width:100%;height:24px;border:0;border-radius:6px;background:rgba(255,255,255,.08);color:#dfe4ee;font:11px/1 -apple-system,"Microsoft YaHei",sans-serif;text-align:center;padding:0 2px;outline:none;-moz-appearance:textfield}',
      '.mes-rail-jump::-webkit-outer-spin-button,.mes-rail-jump::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}',
      '.mes-rail-jump::placeholder{color:#7d8595}',
      '.mes-rail-jump:focus{background:rgba(76,141,255,.25)}',
      '.mes-rail-gripbar{display:none;cursor:pointer;writing-mode:vertical-rl;letter-spacing:1px;text-align:center;color:#9aa3b2;font-size:12px;padding:8px 0}',
      '.mes-rail.mes-rail-min{width:28px;padding:10px 5px;gap:0;overflow:hidden}',
      '.mes-rail.mes-rail-min:hover{width:62px;padding:6px 6px}',
      '.mes-rail.mes-rail-min .mes-rail-hd,.mes-rail.mes-rail-min .mes-rail-page,.mes-rail.mes-rail-min .mes-rail-jump,.mes-rail.mes-rail-min .mes-rail-b{display:none}',
      '.mes-rail.mes-rail-min .mes-rail-gripbar{display:flex;align-items:center;justify-content:center;height:120px;padding:0;line-height:1.15}',
      '.mes-rail.mes-rail-min:hover .mes-rail-gripbar{display:none}',
      '.mes-rail.mes-rail-min:hover .mes-rail-hd,.mes-rail.mes-rail-min:hover .mes-rail-page,.mes-rail.mes-rail-min:hover .mes-rail-jump,.mes-rail.mes-rail-min:hover .mes-rail-b{display:block}',
      'html.mes-dark .mes-rail{background:rgba(16,18,23,.94);border-color:rgba(255,255,255,.12)}',
      'html.mes-light-page .mes-rail{background:rgba(255,255,255,.96);border-color:rgba(0,0,0,.12);box-shadow:0 8px 24px rgba(0,0,0,.14);color:#3c4043}',
      'html.mes-light-page .mes-rail-page{color:#1a56d6}',
      'html.mes-light-page .mes-rail-b{background:rgba(0,0,0,.05);color:#3c4043}',
      'html.mes-light-page .mes-rail-b:hover{background:rgba(76,141,255,.18);color:#0b57d0}',
      'html.mes-light-page .mes-rail-mini{background:rgba(0,0,0,.06);color:#5f6368}',
      'html.mes-light-page .mes-rail-jump{background:rgba(0,0,0,.05);color:#3c4043}',
      'html.mes-light-page .mes-rail-jump::placeholder{color:#80868b}',
      'html.mes-light-page .mes-rail-gripbar{color:#5f6368}',
      '@media (max-width:520px){.mes-rail{width:44px;padding:5px 4px;gap:3px}.mes-rail-b{height:26px}.mes-rail.mes-rail-min{width:16px}.mes-rail.mes-rail-min:hover{width:44px;padding:5px 4px}}',
      '@media print{.mes-rail{display:none!important}}'
    ].join('');
    (document.head || document.documentElement).appendChild(style);
    pageStyle = style;
  }

  function serpScope(rules) {
    var sels = (rules && rules.scope) || ['main', '#main', '#content'];
    for (var i = 0; i < sels.length; i++) {
      var n = document.querySelector(sels[i]);
      if (n) return n;
    }
    return document.body;
  }

  function hideAds(rules) {
    if (!rules || !document.body) return 0;
    var count = 0;
    rules.ads.forEach(function (sel) {
      var list;
      try {
        list = document.querySelectorAll(sel);
      } catch (e) {
        return;
      }
      for (var i = 0; i < list.length; i++) {
        var node = list[i];
        if (node.getAttribute('data-mes-ad') === '1') continue;
        if (node.closest && node.closest('#mes-host')) continue;
        node.setAttribute('data-mes-ad', '1');
        node.style.setProperty('display', 'none', 'important');
        count++;
      }
    });
    return count;
  }

  var anchorSeen = typeof WeakMap === 'function' ? new WeakMap() : null;

  function unwrapSerpLinks(rules) {
    if (!document.body) return 0;
    var scope = serpScope(rules);
    if (!scope) return 0;
    var anchors;
    try {
      anchors = scope.querySelectorAll('a[href]');
    } catch (e) {
      return 0;
    }
    var count = 0;
    var budget = 80;
    for (var i = 0; i < anchors.length && i < 600; i++) {
      var a = anchors[i];
      if (a.getAttribute('data-mes-unwrapped') === '1') continue;
      var href = a.getAttribute('href') || '';
      if (!/^https?:\/\//i.test(href)) continue;
      // 同一个链接只解析一次，页面反复变动时不重复构造 URL
      if (anchorSeen && anchorSeen.get(a) === href) continue;
      if (anchorSeen) anchorSeen.set(a, href);
      var now = unwrapDeep(href);
      if (now !== href) {
        a.href = now;
        a.title = now;
        a.setAttribute('data-mes-unwrapped', '1');
        count++;
        continue;
      }
      if (budget > 0 && isRedirect(href)) {
        a.setAttribute('data-mes-unwrapped', '1');
        budget--;
        (function (anchor, raw) {
          resolveRedirect(raw, function (real) {
            if (!real) return;
            anchor.href = real;
            anchor.title = real;
            anchor.setAttribute('data-mes-resolved', '1');
          });
        })(a, href);
      }
    }
    return count;
  }

  // 在单个结果块内标词；返回标记数量
  function highlightIn(root, re, budget) {
    var walker;
    try {
      walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var p = node.parentNode;
          if (!p) return NodeFilter.FILTER_REJECT;
          var tag = p.nodeName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'BUTTON') {
            return NodeFilter.FILTER_REJECT;
          }
          if (p.closest && (p.closest('.mes-hl') || p.closest('#mes-host') || p.closest('.mes-idx') ||
            p.closest('#mes-risk-note') || p.closest('#mes-kw-note') || p.closest('#mes-pager-note'))) {
            return NodeFilter.FILTER_REJECT;
          }
          if (p.isContentEditable) return NodeFilter.FILTER_REJECT;
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          if (node.nodeValue.length > 800) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
    } catch (e) {
      return 0;
    }

    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      nodes.push(n);
      if (nodes.length >= 1200) break;
    }

    var marks = 0;
    nodes.forEach(function (textNode) {
      if (marks >= budget) return;
      if (!textNode.parentNode) return;
      var src = textNode.nodeValue;
      re.lastIndex = 0;
      if (!re.test(src)) return;
      re.lastIndex = 0;
      var frag = document.createDocumentFragment();
      var last = 0;
      var m;
      while ((m = re.exec(src)) && marks < budget) {
        if (m.index > last) frag.appendChild(document.createTextNode(src.slice(last, m.index)));
        var mark = document.createElement('mark');
        mark.className = 'mes-hl';
        mark.textContent = m[0];
        frag.appendChild(mark);
        marks++;
        last = m.index + m[0].length;
      }
      if (last < src.length) frag.appendChild(document.createTextNode(src.slice(last)));
      try {
        textNode.parentNode.replaceChild(frag, textNode);
      } catch (e) {
        /* 节点已被站点改掉，跳过 */
      }
    });
    return marks;
  }

  function runHighlight(rules) {
    if (!document.body) return 0;
    var scope = serpScope(rules);
    if (!scope) return 0;
    var tokens = queryTokens(serp && serp.query);
    if (!tokens.length) return 0;
    var key = tokens.join('|');
    var re = new RegExp('(' + tokens.map(escapeReg).join('|') + ')', 'gi');
    var blocks = serpBlocks();
    var targets = blocks.length ? blocks : [scope];
    var marks = 0;
    for (var i = 0; i < targets.length && marks < 200; i++) {
      var root = targets[i];
      // 每个块只处理一次；新出现的结果块会被后续轮次补标
      if (root.getAttribute('data-mes-hl-done') === key) continue;
      root.setAttribute('data-mes-hl-done', key);
      marks += highlightIn(root, re, 200 - marks);
    }
    return marks;
  }

  function applySerpFeatures(light) {
    if (!serp || !document.body) return;
    var rules = SERP_RULES[serp.id] || { ads: [], scope: ['main', '#main', '#content'] };
    injectPageCss();
    if (cfg.clean) {
      if (!document.body.hasAttribute('data-mes-clean')) document.body.setAttribute('data-mes-clean', '1');
    } else if (document.body.hasAttribute('data-mes-clean')) {
      document.body.removeAttribute('data-mes-clean');
    }
    if (cfg.adsFilter) hideAds(rules);
    if (cfg.unredirect) unwrapSerpLinks(rules);
    markRisky();
    markKeywords();
    markBlocked();
    markFavicons();
    markCounter();
    markBlockButtons();
    if (cfg.highlight) runHighlight(rules);
  }

  var moHandle = null;
  var moTimer = null;
  var moRuns = 0;

  function watchSerp() {
    if (moHandle || !document.body || !serp) return;
    try {
      moHandle = new MutationObserver(function () {
        if (moTimer || moRuns >= 40) return;
        moTimer = setTimeout(function () {
          moTimer = null;
          moRuns++;
          // 达到上限后断开，避免页面持续变动时空转
          if (moRuns >= 40) {
            try {
              if (moHandle) moHandle.disconnect();
            } catch (e) {
              /* 忽略 */
            }
            moHandle = null;
            return;
          }
          applySerpFeatures(true);
        }, 900);
      });
      moHandle.observe(document.body, { childList: true, subtree: true });
    } catch (e) {
      /* 忽略 */
    }
  }

  /* 可疑结果拦截 */

  var RISK_BLOCKS = {
    google: '#rso > div',
    bing: '#b_results > li.b_algo',
    baidu: '#content_left > div.result, #content_left > div.result-op, #content_left > div.c-container',
    sogou: '#main .vrwrap, #main .rb',
    so360: '#main li.res-list',
    ddg: '#links .result',
    yahoo: '#web div.algo',
    yandex: '.serp-list .serp-item'
  };

  // 通用结果块定位：给没有固定选择器的引擎用（Brave / Ecosia / Startpage / Qwant / 头条 / 夸克 / 神马）
  function genericBlocksIn(doc) {
    var out = [];
    var anchors = doc.querySelectorAll('h2 a[href], h3 a[href]');
    for (var i = 0; i < anchors.length && out.length < 60; i++) {
      var a = anchors[i];
      if (!/^https?:\/\//i.test(a.getAttribute('href') || '')) continue;
      var box = a.closest('li, article, [class*="result"], [class*="snippet"]');
      if (!box || out.indexOf(box) >= 0) continue;
      out.push(box);
    }
    return out;
  }

  function serpBlocks() {
    if (!serp) return [];
    var sels = RISK_BLOCKS[serp.id];
    if (sels) {
      try {
        return Array.prototype.slice.call(document.querySelectorAll(sels));
      } catch (e) {
        return [];
      }
    }
    return genericBlocksIn(document);
  }

  var riskNodes = [];

  function riskNoteEl() {
    return document.getElementById('mes-risk-note');
  }

  function clearRiskMarks() {
    riskNodes.forEach(function (n) {
      try {
        n.style.removeProperty('display');
      } catch (e) {
        /* 忽略 */
      }
      n.removeAttribute('data-mes-risk');
      n.removeAttribute('data-mes-risk-checked');
      var rf = n.querySelector ? n.querySelector('.mes-flag-risk') : null;
      if (rf && rf.parentNode) rf.parentNode.removeChild(rf);
      if (n.getAttribute('data-mes-risk-title')) {
        n.removeAttribute('title');
        n.removeAttribute('data-mes-risk-title');
      }
    });
    riskNodes = [];
    var note = riskNoteEl();
    if (note && note.parentNode) note.parentNode.removeChild(note);
  }

  function showRiskNote(count, scope) {
    var note = riskNoteEl();
    if (!count) {
      if (note && note.parentNode) note.parentNode.removeChild(note);
      return;
    }
    if (!scope) return;
    if (!note) {
      note = document.createElement('div');
      note.id = 'mes-risk-note';
      note.addEventListener('click', function (ev) {
        ev.preventDefault();
        var open = note.getAttribute('data-open') === '1';
        note.setAttribute('data-open', open ? '0' : '1');
        riskNodes.forEach(function (n) {
          if (open) n.style.setProperty('display', 'none', 'important');
          else n.style.removeProperty('display');
        });
        note.textContent = open
          ? T('已拦截 {n} 条可疑结果 · 点击显示', { n: riskNodes.length })
          : T('已显示 {n} 条可疑结果 · 点击重新隐藏', { n: riskNodes.length });
      });
    }
    if (!note.parentNode) {
      if (scope.firstChild) scope.insertBefore(note, scope.firstChild);
      else scope.appendChild(note);
    }
    if (note.getAttribute('data-open') !== '1') {
      note.setAttribute('data-open', '0');
      note.textContent = T('已拦截 {n} 条可疑结果（IP 直连 / 高风险后缀 / 自定义黑名单）· 点击显示', { n: count });
    }
  }

  // 只检查每条结果的主链接，避免误杀引用了可疑站点的正常结果
  function markRisky() {
    if (!document.body) return 0;
    if (!cfg.riskFilter || !serp) {
      clearRiskMarks();
      return 0;
    }
    var blocks = serpBlocks();
    if (!blocks.length) return 0;
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (b.getAttribute('data-mes-risk-checked') === '1') continue;
      b.setAttribute('data-mes-risk-checked', '1');
      var a = b.querySelector('h3 a[href], h2 a[href], a[href]');
      if (!a) continue;
      var href = a.getAttribute('href') || '';
      if (!/^https?:\/\//i.test(href)) continue;
      var reason = assessRisk(unwrapDeep(href));
      if (!reason) continue;
      b.setAttribute('data-mes-risk', reason);
      b.setAttribute('data-mes-risk-title', '1');
      b.title = L('多引擎搜索已拦截：', 'Multi-Engine Search blocked: ', 'Recherche multi-moteurs a bloqué : ') + reason;
      markTitleFlag(b, 'risk', L('可疑域名', 'Risky domain') + '：' + reason);
      b.style.setProperty('display', 'none', 'important');
      riskNodes.push(b);
    }
    showRiskNote(riskNodes.length, serpScope(SERP_RULES[serp.id] || null));
    return riskNodes.length;
  }

  /* 结果页：网站图标 / 编号 / 关键词过滤 / 自动翻页 */

  var kwNodes = [];

  var SERP_CONTAINERS = {
    google: { list: '#rso', item: '#rso > div' },
    bing: { list: '#b_results', item: 'li.b_algo' },
    baidu: {
      list: '#content_left',
      item: '#content_left > div.result, #content_left > div.result-op, #content_left > div.c-container'
    },
    ddg: { list: '#links', item: '.result' }
  };

  function primaryAnchorOf(block) {
    return block ? block.querySelector('h3 a[href], h2 a[href], a[href]') : null;
  }

  function blockHost(block) {
    var a = primaryAnchorOf(block);
    if (!a) return '';
    var href = a.getAttribute('href') || '';
    if (!/^https?:\/\//i.test(href)) return '';
    try {
      return new URL(unwrapDeep(href)).hostname.toLowerCase();
    } catch (e) {
      return '';
    }
  }

  // 翻页去重用的结果指纹：优先用还原后的主链接
  function resultKey(block) {
    var a = primaryAnchorOf(block);
    if (!a) return '';
    var href = a.getAttribute('href') || '';
    if (!href) return '';
    try {
      return unwrapDeep(abs(href, location.href));
    } catch (e) {
      return href;
    }
  }

  function markFavicons() {
    if (!cfg.favicon || !serp) return 0;
    var blocks = serpBlocks();
    if (!blocks.length) return 0;
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (b.getAttribute('data-mes-fav') === '1') continue;
      var host = blockHost(b);
      if (!host) continue;
      b.setAttribute('data-mes-fav', '1');
      var img = document.createElement('img');
      img.className = 'mes-fav';
      img.width = 16;
      img.height = 16;
      img.alt = '';
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      // 先用站点自己的 favicon（国内可直连），失败再回退到图标服务
      img.src = 'https://' + host + '/favicon.ico';
      var fallback = false;
      img.addEventListener('error', function () {
        if (!fallback) {
          fallback = true;
          img.src = 'https://icons.duckduckgo.com/ip3/' + host + '.ico';
          return;
        }
        if (img.parentNode) img.parentNode.removeChild(img);
      });
      var h = b.querySelector('h3, h2');
      if (h) h.insertBefore(img, h.firstChild);
      else {
        var a = primaryAnchorOf(b);
        if (a) a.insertBefore(img, a.firstChild);
      }
    }
    return 0;
  }

  function markCounter() {
    if (!cfg.counter || !serp) return 0;
    var blocks = serpBlocks();
    if (!blocks.length) return 0;
    var n = 0;
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (b.getAttribute('data-mes-ad') === '1' || b.style.display === 'none') continue;
      n++;
      var idx = b.querySelector('.mes-idx');
      if (!idx) {
        idx = document.createElement('span');
        idx.className = 'mes-idx';
        var h = b.querySelector('h3, h2');
        if (h) h.insertBefore(idx, h.firstChild);
        else b.insertBefore(idx, b.firstChild);
      }
      idx.textContent = String(n);
    }
    return n;
  }

  function clearKeywordMarks() {
    kwNodes.forEach(function (n) {
      try {
        n.style.removeProperty('display');
      } catch (e) {
        /* 忽略 */
      }
      n.removeAttribute('data-mes-kw');
      n.removeAttribute('data-mes-kw-checked');
    });
    kwNodes = [];
    var note = document.getElementById('mes-kw-note');
    if (note && note.parentNode) note.parentNode.removeChild(note);
  }

  function showKwNote(count, scope) {
    var note = document.getElementById('mes-kw-note');
    if (!count) {
      if (note && note.parentNode) note.parentNode.removeChild(note);
      return;
    }
    if (!scope) return;
    if (!note) {
      note = document.createElement('div');
      note.id = 'mes-kw-note';
      note.addEventListener('click', function (ev) {
        ev.preventDefault();
        var open = note.getAttribute('data-open') === '1';
        note.setAttribute('data-open', open ? '0' : '1');
        kwNodes.forEach(function (n) {
          if (open) n.style.setProperty('display', 'none', 'important');
          else n.style.removeProperty('display');
        });
        note.textContent = open
          ? T('已过滤 {n} 条含屏蔽词的结果 · 点击显示', { n: kwNodes.length })
          : T('已显示 {n} 条被过滤结果 · 点击重新隐藏', { n: kwNodes.length });
      });
    }
    if (!note.parentNode) {
      if (scope.firstChild) scope.insertBefore(note, scope.firstChild);
      else scope.appendChild(note);
    }
    if (note.getAttribute('data-open') !== '1') {
      note.setAttribute('data-open', '0');
      note.textContent = T('已过滤 {n} 条含屏蔽词的结果 · 点击显示', { n: count });
    }
  }

  function markKeywords() {
    if (!document.body) return 0;
    var words = cfg.keywordFilter || [];
    if (!cfg.keywordFilterOn || !words.length || !serp) {
      clearKeywordMarks();
      return 0;
    }
    var blocks = serpBlocks();
    if (!blocks.length) return 0;
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (b.getAttribute('data-mes-kw-checked') === '1') continue;
      if (b.getAttribute('data-mes-risk')) continue;
      b.setAttribute('data-mes-kw-checked', '1');
      if (matchKeyword(b.textContent, words)) {
        b.setAttribute('data-mes-kw', '1');
        b.style.setProperty('display', 'none', 'important');
        kwNodes.push(b);
      }
    }
    showKwNote(kwNodes.length, serpScope(SERP_RULES[serp.id] || null));
    return kwNodes.length;
  }

  /* ------------------------------------------------------------------ *
   * 结果屏蔽（uBlacklist 兼容规则）
   * ------------------------------------------------------------------ */

  var BLK_CACHE_KEY = 'mes_block_cache_v1';
  var BLK_TTL = 24 * 3600 * 1000;

  function loadBlockCache() {
    var raw = null;
    try {
      raw = typeof GM_getValue === 'function' ? GM_getValue(BLK_CACHE_KEY, null) : null;
    } catch (e) {
      raw = null;
    }
    if (typeof raw === 'string') {
      try {
        raw = JSON.parse(raw);
      } catch (e) {
        raw = null;
      }
    }
    return raw && typeof raw === 'object' ? raw : {};
  }

  function saveBlockCache() {
    try {
      if (typeof GM_setValue === 'function') GM_setValue(BLK_CACHE_KEY, JSON.stringify(blkCache));
    } catch (e) {
      /* 忽略存储失败 */
    }
  }

  var blkCache = loadBlockCache();
  var blkCompiled = { version: '', list: [], bad: 0 };
  var blkApplied = '';
  var blkNodes = [];

  // 把各种订阅写法归一成一条可编译的规则；注释/表头/不支持的条件规则返回空串
  function normalizeRuleLine(line) {
    var s = String(line || '').replace(/^\uFEFF/, '').trim();
    if (!s) return '';
    var c0 = s.charAt(0);
    if (c0 === '#' || c0 === '!' || c0 === ';' || c0 === '[') return '';
    if (s === '---') return '';
    if (/^(name|description|homepage|licence|license|expires|version|title):/i.test(s)) return '';
    if (s.indexOf('@if(') >= 0) return '';           // 带条件的规则（按分类生效）地址层面无法判断
    if (/^title[/*]/.test(s)) return '';             // 标题类规则暂不支持，按地址匹配会误伤
    var m;
    if (c0 === '/') {
      // 正则可带行内注释 /re/  # 说明
      m = s.match(/^\/(.+)\/([gimsuy]*)\s*(?:#.*)?$/);
      return m ? '/' + m[1] + '/' + m[2] : '';
    }
    m = s.match(/^(?:0\.0\.0\.0|127\.0\.0\.1)\s+(\S+)/);   // hosts 写法
    if (m) s = m[1];
    if (s.indexOf('||') === 0) {                     // adblock：||example.com^
      s = s.slice(2).split('^')[0].split('$')[0].replace(/\/.*$/, '');
      if (s) s = '*://*.' + s + '/*';
    }
    var cut = s.search(/\s#/);
    if (cut > 0) s = s.slice(0, cut);
    cut = s.search(/\t#/);
    if (cut > 0) s = s.slice(0, cut);
    s = s.replace(/\s+$/, '');
    // 单条规则里混进了多个域名（空格分隔）时只认第一个
    if (/\s/.test(s) && !/[:/]/.test(s)) s = s.split(/\s+/)[0];
    return s;
  }

  // 单条规则 -> RegExp；注释/空行/写错返回 null
  function ruleToReg(line) {
    var s = normalizeRuleLine(line);
    if (!s) return null;
    var r = s.match(/^\/(.+)\/([gimsuy]*)$/);
    if (r) {
      try {
        return new RegExp(r[1], r[2].replace(/g/g, ''));
      } catch (e) {
        return null;
      }
    }
    if (!/^[a-z*]+:\/\//i.test(s)) {
      s = s.replace(/^\/+/, '');
      if (s.indexOf('/') < 0) s += '/*';
      s = '*://*.' + s;
    }
    var m = s.match(/^([a-z*]+):\/\/([^/]*)(\/.*)?$/i);
    if (!m) return null;
    var scheme = m[1].toLowerCase();
    var host = m[2].toLowerCase();
    var path = m[3] || '/*';
    var schemeRe = scheme === '*' ? 'https?' : escapeReg(scheme);
    var hostRe;
    if (host === '*') hostRe = '[^/]+';
    else if (host.indexOf('*.') === 0) {
      // uBlacklist 语义：*.example.com 同时命中 example.com 本身
      hostRe = '(?:[^/]+\\.)?' + escapeReg(host.slice(2)).split('\\*').join('[^/]*');
    } else {
      hostRe = escapeReg(host).split('\\*').join('[^/]*');
    }
    var pathRe = escapeReg(path).split('\\*').join('.*');
    try {
      return new RegExp('^' + schemeRe + '://(?:[^/?#]*@)?' + hostRe + '(?::\\d+)?' + pathRe + '$', 'i');
    } catch (e) {
      return null;
    }
  }

  function compileRules(text, label) {
    var list = [];
    var bad = 0;
    var seen = Object.create(null);
    var lines = String(text || '').split(/\r?\n/);
    for (var i = 0; i < lines.length && list.length < MAX_RULES; i++) {
      var s = normalizeRuleLine(lines[i]);
      if (!s) continue;
      if (seen[s]) continue;
      seen[s] = 1;
      var re = ruleToReg(s);
      if (!re) {
        bad++;
        continue;
      }
      list.push({ re: re, rule: s, src: label || '' });
    }
    return { list: list, bad: bad };
  }

  function subLabel(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch (e) {
      return String(url || '').replace(/^https?:\/\//i, '').slice(0, 32);
    }
  }

  // 每条规则带上来源，命中时能把「手动规则 / 哪个订阅」告诉用户
  function activeBlockSegments() {
    var segs = [{ label: L('手动规则', 'Manual rules'), text: String(cfg.blockRules || '') }];
    (cfg.blockSubs || []).forEach(function (s) {
      if (!s || s.on === false) return;
      var c = blkCache[s.url];
      if (c && c.rules) segs.push({ label: subLabel(s.url), text: c.rules });
    });
    return segs;
  }

  function blockVersion() {
    var v = String(cfg.blockRules || '').length + ':' + (cfg.blockOn ? 1 : 0);
    (cfg.blockSubs || []).forEach(function (s) {
      var c = blkCache[s.url] || {};
      v += '|' + (s.on === false ? 0 : 1) + ',' + (c.ts || 0) + ',' + (c.rules ? c.rules.length : 0);
    });
    return v;
  }

  function ensureCompiled() {
    var v = blockVersion();
    if (blkCompiled.version === v) return blkCompiled;
    var list = [];
    var bad = 0;
    var truncated = false;
    activeBlockSegments().forEach(function (seg) {
      if (list.length >= MAX_RULES) {
        truncated = true;
        return;
      }
      var built = compileRules(seg.text, seg.label);
      bad += built.bad;
      list = list.concat(built.list);
      if (list.length > MAX_RULES) {
        list = list.slice(0, MAX_RULES);
        truncated = true;
      }
    });
    blkCompiled = { version: v, list: list, bad: bad, truncated: truncated };
    return blkCompiled;
  }

  // 命中时返回 { rule, src }，未命中返回 null
  function matchBlock(url) {
    if (!url) return null;
    var list = ensureCompiled().list || [];
    for (var i = 0; i < list.length; i++) {
      try {
        if (list[i].re.test(url)) return { rule: list[i].rule, src: list[i].src };
      } catch (e) {
        /* 坏正则跳过 */
      }
    }
    return null;
  }

  function blockHit(url) {
    return !!matchBlock(url);
  }

  // 轻量提示条（页面级，2 秒后淡出）
  function toast(text) {
    if (!document.body) return;
    var t = document.getElementById('mes-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'mes-toast';
      document.body.appendChild(t);
    }
    t.textContent = text;
    t.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      t.classList.remove('on');
    }, 2000);
  }

  function hostOfBlock(block) {
    var urls = blockUrls(block);
    for (var i = 0; i < urls.length; i++) {
      try {
        return new URL(urls[i]).hostname.toLowerCase().replace(/^www\./, '');
      } catch (e) {
        /* 试下一个 */
      }
    }
    return '';
  }

  // 一键拉黑：域名写进「屏蔽规则」，并立刻在当前页生效
  function addBlockHost(host) {
    var h = String(host || '').toLowerCase().replace(/^www\./, '').trim();
    if (!h) return false;
    var rule = '*://*.' + h + '/*';
    var lines = String(cfg.blockRules || '').split(/\r?\n/);
    var exists = lines.some(function (l) {
      var s = l.trim().toLowerCase();
      return s && (s.indexOf(h) >= 0 || h.indexOf(s.replace(/^[a-z*]+:\/\/(\*\.)?/i, '').replace(/\/\*$/, '')) >= 0);
    });
    if (!exists) {
      while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
      lines.push(rule);
    }
    cfg.blockRules = lines.join('\n');
    cfg.blockOn = true;
    saveCfg();
    applySerpFeatures();
    rescoreAgg();
    syncBlockUi();
    toast(T('已拉黑 {h}', { h: h }) + (exists ? L('（规则已存在）') : ''));
    return true;
  }

  // 设置页里的规则框/说明跟着更新
  function syncBlockUi() {
    if (ui && ui.blkRulesInput) ui.blkRulesInput.value = cfg.blockRules || '';
    if (ui && ui.syncBlkNote) ui.syncBlkNote();
  }

  // 搜索结果页：每条结果右下角一个「拉黑本站」
  function markBlockButtons() {
    if (!serp || !document.body) return 0;
    var blocks = serpBlocks();
    var added = 0;
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (b.getAttribute('data-mes-blk-btn') === '1') continue;
      var host = hostOfBlock(b);
      if (!host) continue;
      b.setAttribute('data-mes-blk-btn', '1');
      (function (block, h) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mes-blk-add';
        btn.textContent = L('拉黑本站', 'Block site');
        btn.title = T('把 {h} 加进屏蔽规则', { h: h });
        btn.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          addBlockHost(h);
        });
        block.appendChild(btn);
        added++;
      })(b, host);
    }
    return added;
  }

  // 一条结果可能暴露多个地址：主链接、还原后的目标、以及站点写在块上的真实地址（百度 mu、360 data-url 等）
  function blockUrls(block) {
    var urls = [];
    var a = primaryAnchorOf(block);
    var href = a ? a.getAttribute('href') || '' : '';
    if (href) {
      var full = abs(href, location.href);
      if (full) {
        urls.push(full);
        var un = unwrapDeep(full);
        if (un && un !== full) urls.push(un);
      }
    }
    ['mu', 'data-mu', 'data-url', 'data-mdurl'].forEach(function (name) {
      var v = block.getAttribute(name);
      if (v && /^https?:\/\//i.test(v)) urls.push(v);
    });
    return urls.filter(function (u, i) {
      return urls.indexOf(u) === i;
    });
  }

  function blkRowOf(block) {
    var kids = block ? block.children : null;
    if (!kids) return null;
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].hasAttribute && kids[i].hasAttribute('data-mes-blk-row')) return kids[i];
    }
    return null;
  }

  // 标题前的醒目标志：risk=可疑（橙红），block=已屏蔽（灰红），host=拉黑（深灰）
  function markTitleFlag(block, kind, tip) {
    var a = primaryAnchorOf(block);
    if (!a) return;
    var old = a.querySelector('.mes-flag');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    if (!kind) return;
    var flag = document.createElement('span');
    flag.className = 'mes-flag mes-flag-' + kind;
    flag.textContent = kind === 'risk' ? L('可疑', 'Risky') : L('已屏蔽', 'Blocked');
    flag.title = tip || '';
    a.insertBefore(flag, a.firstChild);
  }

  function blockTitleOf(block) {
    var a = primaryAnchorOf(block);
    if (!a) return '';
    return String(a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  }

  function collapseBlock(block, host, src) {
    if (block.getAttribute('data-mes-blk') === '1') return;
    block.setAttribute('data-mes-blk', '1');
    block.setAttribute('data-mes-blk-open', '0');
    markTitleFlag(block, 'block', L('命中屏蔽规则', 'Matched block rule') + (src ? '：' + src : ''));
    if (blkRowOf(block)) return;
    var btn = el('button', { type: 'button', text: L('展开', 'Show') });
    var tip = host || '';
    if (src) tip += ' · ' + L('来源', 'from') + ' ' + src;
    var row = el('div', { 'data-mes-blk-row': '1', class: 'mes-blk-row' }, [
      el('b', { text: L('已屏蔽', 'Blocked') }),
      el('span', { text: tip }),
      btn
    ]);
    row.title = blockTitleOf(block);
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var open = block.getAttribute('data-mes-blk-open') === '1';
      block.setAttribute('data-mes-blk-open', open ? '0' : '1');
      btn.textContent = open ? L('展开', 'Show') : L('收起', 'Hide');
    });
    block.appendChild(row);
  }

  function clearBlocked() {
    blkNodes.forEach(function (block) {
      block.removeAttribute('data-mes-blk');
      block.removeAttribute('data-mes-blk-open');
      var row = blkRowOf(block);
      if (row && row.parentNode) row.parentNode.removeChild(row);
      markTitleFlag(block, '');
    });
    blkNodes = [];
  }

  function markBlocked() {
    if (!document.body) return 0;
    if (!cfg.blockOn || !serp) {
      clearBlocked();
      blkApplied = '';
      return 0;
    }
    var compiled = ensureCompiled();
    if (blkApplied !== compiled.version) {
      clearBlocked();
      blkApplied = compiled.version;
    }
    if (!compiled.list.length) return 0;
    var blocks = serpBlocks();
    for (var i = 0; i < blocks.length; i++) {
      var block = blocks[i];
      if (block.getAttribute('data-mes-blk') === '1') continue;
      if (block.getAttribute('data-mes-risk')) continue;
      var urls = blockUrls(block);
      if (!urls.length) continue;
      var hit = '';
      var src = '';
      for (var j = 0; j < urls.length; j++) {
        var m = matchBlock(urls[j]);
        if (m) {
          hit = urls[j];
          src = m.src;
          break;
        }
      }
      if (!hit) continue;
      var host = '';
      try {
        host = new URL(hit).hostname.toLowerCase();
      } catch (e) {
        host = '';
      }
      collapseBlock(block, host, src);
      blkNodes.push(block);
    }
    return blkNodes.length;
  }

  // 订阅正文：TSV 索引（名称 + 列表地址）或纯规则列表都支持
  // 兼容 YAML 头（--- name: ... ---）、# / ! 注释、列之间用 Tab 的索引文件
  function parseSubContent(text) {
    var rules = [];
    var children = [];
    var seen = Object.create(null);
    var inHead = false;
    var headDone = false;
    String(text || '').split(/\r?\n/).forEach(function (line) {
      var s = line.trim();
      if (!s) return;
      if (!headDone && s === '---') {
        inHead = !inHead;
        if (!inHead) headDone = true;
        return;
      }
      if (inHead) return;
      var cols = s.split('\t');
      if (cols.length >= 2 && /^https?:\/\//i.test(cols[1].trim())) {
        children.push(cols[1].trim());
        return;
      }
      if (!normalizeRuleLine(s)) return;
      if (seen[s]) return;
      seen[s] = 1;
      rules.push(s);
    });
    return { rules: rules, children: children };
  }

  // 网络类型：桌面浏览器拿不到网络类型时按 WiFi 处理，不拦自动更新
  function netIsWifi() {
    try {
      var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (!c) return true;
      var t = String(c.type || '').toLowerCase();
      if (!t) return true;
      return t === 'wifi' || t === 'ethernet';
    } catch (e) {
      return true;
    }
  }

  function refreshBlockSubs(force, cb) {
    if (!force && IS_MOBILE && cfg.subsWifiOnly && !netIsWifi()) {
      if (cb) cb();
      return;
    }
    var subs = (cfg.blockSubs || []).filter(function (s) {
      return s && s.url && s.on !== false;
    });
    if (!subs.length) {
      if (cb) cb();
      return;
    }
    var now = Date.now();
    var queue = [];
    subs.forEach(function (s) {
      var c = blkCache[s.url];
      if (!force && c && now - (c.ts || 0) < BLK_TTL) return;
      queue.push(s.url);
    });
    if (!queue.length) {
      if (cb) cb();
      return;
    }
    var idx = 0;
    function step() {
      if (idx >= queue.length) {
        saveBlockCache();
        ensureCompiled();
        if (cb) cb();
        applySerpFeatures();
        return;
      }
      var url = queue[idx++];
      fetchText(url, 15000).then(function (r) {
        if (!r.ok) {
          blkCache[url] = { ts: now, rules: (blkCache[url] && blkCache[url].rules) || '', err: r.err || 'HTTP' };
          step();
          return;
        }
        var parsed = parseSubContent(r.data);
        if (parsed.children.length && !parsed.rules.length) {
          var kids = parsed.children.slice(0, 8);
          var all = [];
          var k = 0;
          (function nextKid() {
            if (k >= kids.length) {
              blkCache[url] = { ts: now, rules: all.join('\n') };
              step();
              return;
            }
            fetchText(kids[k++], 15000).then(function (r2) {
              if (r2.ok) all = all.concat(parseSubContent(r2.data).rules);
              nextKid();
            });
          })();
          return;
        }
        blkCache[url] = { ts: now, rules: parsed.rules.join('\n') };
        step();
      });
    }
    step();
  }

  /* 自动翻页 */

  var pagerState = {
    started: false, loading: false, pages: 0, nextUrl: '', io: null,
    seen: Object.create(null), anchors: [], stopped: false, done: false, seenReady: false,
    gapTimer: null, jumpTo: 0
  };
  // 每页自动加载之间的间隔，避免连续狂拉把站点打疼
  var PAGER_GAP_MS = IS_MOBILE ? 1400 : 900;

  function findNextInDoc(doc) {
    var sels = ['#pnnext', 'a.sb_pagN', '#page a.n', '#pagebar_container a#sogou_next', 'a.next', 'a.pg_next',
      '.pager__next', '.PagerNext-Button', '.result--more a', '#links .nav-link', 'a[rel="next"]'];
    for (var i = 0; i < sels.length; i++) {
      var a = doc.querySelector(sels[i]);
      if (a && a.getAttribute('href')) return abs(a.getAttribute('href'), location.href);
    }
    var lk = doc.querySelector('link[rel="next"][href]');
    if (lk) return abs(lk.getAttribute('href'), location.href);
    var as = doc.querySelectorAll('a[href]');
    for (var j = 0; j < as.length; j++) {
      var t = (as[j].textContent || '').replace(/\s+/g, ' ').trim();
      if (t && /^(下一页|下頁|Next|次へ|»|›)$/i.test(t)) return abs(as[j].getAttribute('href'), location.href);
    }
    return '';
  }

  function pagerNote(text) {
    var n = document.getElementById('mes-pager-note');
    if (!n) {
      n = document.createElement('div');
      n.id = 'mes-pager-note';
      document.body.appendChild(n);
    }
    n.textContent = text || '';
    updateRail();
  }

  function pagerDetach() {
    if (pagerState.gapTimer) {
      clearTimeout(pagerState.gapTimer);
      pagerState.gapTimer = null;
    }
    if (pagerState.io) {
      try {
        pagerState.io.disconnect();
      } catch (e) {
        /* 忽略 */
      }
    }
    var s = document.getElementById('mes-pager-sentinel');
    if (s && s.parentNode) s.parentNode.removeChild(s);
  }

  function pagerStop(msg) {
    pagerDetach();
    pagerState.done = true;
    pagerNote(msg || T('已自动翻页 {n} 页', { n: pagerState.pages }));
  }

  // 记住每一页的第一条结果，供“上一页/下一页”跳转
  function pagerAddAnchor(page, node) {
    if (!node || !node.nodeType) return;
    pagerState.anchors.push({ page: page, el: node });
  }

  function pagerPageCount() {
    return 1 + pagerState.pages;
  }

  function pagerCurrentPage() {
    var anchors = pagerState.anchors;
    var cur = 1;
    for (var i = 0; i < anchors.length; i++) {
      var el = anchors[i].el;
      if (!el || !el.isConnected) continue;
      if (el.getBoundingClientRect().top <= 140) cur = anchors[i].page;
      else break;
    }
    return cur;
  }

  // 自动翻页的容器：已知引擎用固定选择器，其余用首条结果块的父节点承接
  function pagerTarget() {
    var conf = serp ? SERP_CONTAINERS[serp.id] : null;
    if (conf) {
      var list = document.querySelector(conf.list);
      if (list) return { list: list, item: conf.item, generic: false };
    }
    var blocks = serp ? serpBlocks() : genericBlocksIn(document);
    if (blocks.length < (serp ? 1 : 3)) return null;
    var parent = blocks[0].parentElement;
    if (!parent || parent === document.body || parent === document.documentElement) return null;
    return { list: parent, item: '', generic: true };
  }

  function loadNextPage() {
    if ((!serp && !cfg.pagerAll) || pagerState.loading || !pagerState.nextUrl || pagerState.stopped || pagerState.done) return;
    // 两页之间强制留出间隔：观察器和按钮都不会把请求连成串（首屏不排队，启动更快）
    var since = Date.now() - (pagerState.lastLoad || 0);
    if (pagerState.pages > 0 && since < PAGER_GAP_MS) {
      scheduleAutoNext(PAGER_GAP_MS - since);
      return;
    }
    var target = pagerTarget();
    if (!target) return;
    pagerState.loading = true;
    pagerState.lastLoad = Date.now();
    var url = pagerState.nextUrl;
    fetchText(url, 15000).then(function (r) {
      pagerState.loading = false;
      // 手动暂停/停止后，丢弃还在路上的这一页
      if (pagerState.stopped || pagerState.done) return;
      if (!r.ok) {
        pagerStop(L('自动翻页失败', 'Auto-pager failed'));
        return;
      }
      var doc;
      try {
        doc = new DOMParser().parseFromString(r.data, 'text/html');
      } catch (e) {
        pagerStop(L('自动翻页失败', 'Auto-pager failed'));
        return;
      }
      var items = target.generic ? genericBlocksIn(doc) : doc.querySelectorAll(target.item);
      if (!items.length) {
        pagerStop(L('没有更多结果', 'No more results'));
        return;
      }
      var added = 0;
      var firstNode = null;
      for (var i = 0; i < items.length; i++) {
        var key = resultKey(items[i]);
        if (key && pagerState.seen[key]) continue;
        var node = document.importNode(items[i], true);
        node.setAttribute('data-mes-paged', '1');
        target.list.appendChild(node);
        if (!firstNode) firstNode = node;
        if (key) pagerState.seen[key] = 1;
        added++;
      }
      pagerState.pages++;
      if (firstNode) {
        // 页与页之间留一条分隔提示，顺手给“上一页/下一页”一个视觉落点
        var gap = document.createElement('div');
        gap.className = 'mes-pager-gap';
        gap.setAttribute('data-mes-gap', '1');
        gap.textContent = T('↑ 第 {n} 页已载入 · 间隔后继续 ↓', { n: pagerState.pages });
        if (firstNode.parentNode) firstNode.parentNode.insertBefore(gap, firstNode);
        pagerAddAnchor(pagerState.pages + 1, gap);
      }
      pagerState.nextUrl = findNextInDoc(doc);
      pagerNote(T('已自动翻页 {n} 页', { n: pagerState.pages }));
      if (!added) {
        pagerStop(L('没有更多结果', 'No more results'));
        return;
      }
      if (serp) {
        var scope = serpScope(SERP_RULES[serp.id] || null);
        if (scope) scope.removeAttribute('data-mes-hl');
        applySerpFeatures(true);
        applySerpFeatures(false);
      }
      // 跳页目标已到位就滚过去
      if (pagerState.jumpTo && pagerPageCount() >= pagerState.jumpTo) {
        var jumpTarget = pagerState.jumpTo;
        pagerState.jumpTo = 0;
        pagerScrollToPage(jumpTarget, true);
      }
      if (!pagerState.nextUrl) {
        pagerState.jumpTo = 0;
        pagerStop(T('已到底部，共翻页 {n} 页', { n: pagerState.pages }));
        return;
      }
      // 续页内容不满一屏时哨兵仍在可视区，隔一段时间再拉一页，避免连发
      scheduleAutoNext();
    });
  }

  function scheduleAutoNext(delay) {
    if (!cfg.autoPager || pagerState.stopped || pagerState.done) return;
    if (pagerState.gapTimer) clearTimeout(pagerState.gapTimer);
    pagerState.gapTimer = setTimeout(function () {
      pagerState.gapTimer = null;
      if (pagerState.stopped || pagerState.done || pagerState.jumpHold) return;
      if (pagerState.loading) {
        scheduleAutoNext();
        return;
      }
      // 离底 0.5 屏就预加载；跳页未到位时也继续拉
      var half = pagerPreloadGap();
      var nearBottom = document.documentElement.scrollHeight - ((window.pageYOffset || 0) + window.innerHeight) < half;
      var s = document.getElementById('mes-pager-sentinel');
      var top = s ? s.getBoundingClientRect().top : 0;
      var needJump = pagerState.jumpTo && pagerPageCount() < pagerState.jumpTo;
      if (nearBottom || needJump || (s && top < window.innerHeight + half)) loadNextPage();
    }, Math.max(100, delay || (pagerState.pages ? PAGER_GAP_MS : 250)));
  }

  // 预加载距离：视口的 0.5 倍
  function pagerPreloadGap() {
    return Math.max(200, Math.round((window.innerHeight || 800) * 0.5));
  }

  function ensurePagerObserver(sentinel) {
    if (typeof IntersectionObserver !== 'function') return false;
    if (!pagerState.io) {
      try {
        pagerState.io = new IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) loadNextPage();
          }
        }, { rootMargin: pagerPreloadGap() + 'px' });
      } catch (e) {
        pagerState.io = null;
        return false;
      }
    }
    pagerState.io.observe(sentinel);
    return true;
  }

  function pagerSentinel() {
    var s = document.getElementById('mes-pager-sentinel');
    if (!s) {
      s = document.createElement('div');
      s.id = 'mes-pager-sentinel';
      s.style.cssText = 'height:1px';
      document.body.appendChild(s);
    }
    return s;
  }

  function pagerBlocks() {
    return serp ? serpBlocks() : genericBlocksIn(document);
  }

  function pagerPrepare() {
    if (pagerState.seenReady) return;
    pagerState.seenReady = true;
    pagerState.seen = Object.create(null);
    var blocks = pagerBlocks();
    blocks.forEach(function (b) {
      var k = resultKey(b);
      if (k) pagerState.seen[k] = 1;
    });
    if (blocks.length) pagerAddAnchor(1, blocks[0]);
    pagerState.nextUrl = findNextInDoc(document);
  }

  function initAutoPager() {
    if (!cfg.autoPager || !document.body) return;
    if (!serp && !cfg.pagerAll) return;
    if (pagerState.started || pagerState.done) return;
    if (!pagerTarget()) return;
    pagerPrepare();
    pagerState.started = true;
    if (!pagerState.nextUrl) return;
    if (!ensurePagerObserver(pagerSentinel())) return;
    // 首屏没铺满时先预取一页，避免用户滑到底才开始等
    try {
      var short = (document.documentElement.scrollHeight || 0) < (window.innerHeight || 800) * 1.6;
      if (short) scheduleAutoNext(220);
    } catch (e) {
      /* 忽略 */
    }
  }

  // 手动暂停 / 继续
  function pagerPause() {
    if (!pagerState.started || pagerState.stopped || pagerState.done) return false;
    pagerDetach();
    pagerState.stopped = true;
    pagerNote(T('已暂停自动翻页 · 共 {n} 页', { n: pagerPageCount() }));
    return true;
  }

  function pagerResume() {
    if (pagerState.started && !pagerState.stopped && !pagerState.done) return false;
    if (pagerState.done) pagerState.done = false;
    pagerState.stopped = false;
    if (!pagerState.started) {
      initAutoPager();
      if (!pagerState.started) return false;
    } else {
      if (!pagerState.nextUrl) pagerState.nextUrl = findNextInDoc(document);
      if (!pagerState.nextUrl) return false;
      if (!ensurePagerObserver(pagerSentinel())) return false;
    }
    pagerNote(T('已继续自动翻页 · 共 {n} 页', { n: pagerPageCount() }));
    return true;
  }

  function scrollToY(y) {
    try {
      window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: 'smooth' });
    } catch (e) {
      window.scrollTo(0, Math.max(0, Math.round(y)));
    }
  }

  // 页间跳转：-1 上一页，+1 下一页；下一页未加载时先拉取
  function pagerGoto(delta) {
    var want = pagerCurrentPage() + delta;
    var total = pagerPageCount();
    if (want <= 0) {
      scrollToY(0);
      return;
    }
    if (want > total) {
      if (pagerState.stopped || pagerState.done || pagerState.loading) return;
      pagerPrepare();
      if (pagerState.nextUrl) loadNextPage();
      return;
    }
    pagerScrollToPage(want);
  }

  function pagerScrollToPage(want, instant) {
    var anchors = pagerState.anchors;
    for (var i = 0; i < anchors.length; i++) {
      if (anchors[i].page !== want) continue;
      var el = anchors[i].el;
      if (!el || !el.isConnected) return false;
      var top = el.getBoundingClientRect().top + (window.pageYOffset || 0) - 8;
      if (instant) {
        window.scrollTo(0, Math.max(0, Math.round(top)));
        pagerState.jumpLabel = want;
        pagerState.jumpLabelUntil = Date.now() + 2500;
        pagerState.jumpHold = true;
        setTimeout(function () { pagerState.jumpHold = false; }, 700);
      } else {
        scrollToY(top);
      }
      return true;
    }
    return false;
  }

  // 跳到指定页：已加载的直接滚过去，未加载的连续拉取直到到位或到底
  function pagerGotoPage(n) {
    n = parseInt(n, 10);
    if (!n || n < 1) return false;
    pagerPrepare();
    pagerState.jumpTo = n;
    if (n <= pagerPageCount()) {
      pagerState.jumpTo = 0;
      return pagerScrollToPage(n);
    }
    if (pagerState.done) {
      pagerState.done = false;
      pagerState.stopped = false;
      if (!pagerState.nextUrl) pagerState.nextUrl = findNextInDoc(document);
      if (!pagerState.nextUrl) return false;
      ensurePagerObserver(pagerSentinel());
    }
    pagerState.lastLoad = 0;   // 手动跳页不等间隔
    loadNextPage();
    return true;
  }

  /* --------------------------------------------------------------- *
   * 右侧贴边翻页面板
   * --------------------------------------------------------------- */

  var railState = { el: null, page: null, pause: null, min: false, bound: false };

  function railBtn(label, title, onClick, extra) {
    var b = el('button', {
      class: 'mes-rail-b' + (extra ? ' ' + extra : ''),
      type: 'button',
      title: title,
      text: label
    });
    b.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      onClick(ev);
    });
    return b;
  }

  function updateRail() {
    var r = railState;
    if (!r.el || !r.el.isConnected) return;
    var cur = pagerCurrentPage();
    var total = pagerPageCount();
    if (pagerState.jumpLabel && Date.now() < pagerState.jumpLabelUntil) cur = pagerState.jumpLabel;
    r.page.textContent = cur + ' / ' + total;
    r.page.title = T('第 {c} / {t} 页', { c: cur, t: total });
    var running = pagerState.started && !pagerState.stopped && !pagerState.done;
    r.pause.textContent = running ? '⏸' : '▶';
    r.pause.title = running ? L('暂停自动翻页', 'Pause auto-paging') : L('继续自动翻页', 'Resume auto-paging');
  }

  function toggleRail(min) {
    railState.min = min === undefined ? !railState.min : !!min;
    if (railState.el) railState.el.classList.toggle('mes-rail-min', railState.min);
  }

  function removeRail() {
    if (railState.el && railState.el.parentNode) railState.el.parentNode.removeChild(railState.el);
    railState.el = null;
  }

  function initPagerRail() {
    if (!document.body || (!serp && !(cfg.pagerAll && pagerState.started))) {
      removeRail();
      return;
    }
    if (!cfg.railOn) {
      removeRail();
      return;
    }
    if (railState.el && railState.el.isConnected) {
      updateRail();
      return;
    }
    var wrap = el('div', { class: 'mes-rail' + (railState.min ? ' mes-rail-min' : ''), id: 'mes-rail' });
    wrap.addEventListener('mouseenter', function () {
      if (railState.min) wrap.classList.remove('mes-rail-min');
    });
    wrap.addEventListener('mouseleave', function () {
      if (railState.min) wrap.classList.add('mes-rail-min');
    });
    var head = el('div', { class: 'mes-rail-hd' }, [
      railBtn('»', L('收起贴边', 'Collapse to edge'), function () { toggleRail(true); }, 'mes-rail-mini')
    ]);
    var page = el('div', { class: 'mes-rail-page', text: '1 / 1', title: L('第 1 / 1 页', 'Page 1 of 1') });
    var jump = el('input', {
      class: 'mes-rail-jump',
      type: 'number',
      min: '1',
      step: '1',
      placeholder: L('页码', 'Page'),
      title: L('输入页码后回车，可直接跳到第 N 页', 'Type a page number and press Enter')
    });
    jump.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter') return;
      ev.preventDefault();
      ev.stopPropagation();
      var n = parseInt(jump.value, 10);
      if (!pagerGotoPage(n)) {
        jump.value = '';
        return;
      }
      jump.value = '';
      updateRail();
    });
    jump.addEventListener('click', function (ev) { ev.stopPropagation(); });
    page.addEventListener('click', function (ev) {
      ev.stopPropagation();
      jump.focus();
      jump.select();
    });
    var pause = railBtn('⏸', L('暂停自动翻页', 'Pause auto-paging'), function () {
      if (pagerState.started && !pagerState.stopped && !pagerState.done) pagerPause();
      else pagerResume();
      updateRail();
    });
    var prev = railBtn('▲', L('上一页', 'Previous page'), function () { pagerGoto(-1); updateRail(); });
    var next = railBtn('▼', L('下一页', 'Next page'), function () {
      if (pagerState.gapTimer) {
        clearTimeout(pagerState.gapTimer);
        pagerState.gapTimer = null;
      }
      pagerState.lastLoad = 0;   // 手动点按不等间隔
      pagerGoto(1);
      updateRail();
    });
    var top = railBtn('⤒', L('回到顶部', 'Back to top'), function () { scrollToY(0); });
    var bottom = railBtn('⤓', L('回到底部', 'Go to bottom'), function () {
      scrollToY((document.documentElement.scrollHeight || 0));
    });
    var grip = el('div', { class: 'mes-rail-gripbar', text: '翻页', title: L('展开翻页面板', 'Expand pager') });
    grip.addEventListener('click', function () { toggleRail(false); });
    [head, page, jump, pause, prev, next, top, bottom, grip].forEach(function (n) { wrap.appendChild(n); });
    document.body.appendChild(wrap);
    railState.el = wrap;
    railState.page = page;
    railState.pause = pause;
    if (!railState.bound) {
      railState.bound = true;
      var tick = null;
      window.addEventListener('scroll', function () {
        if (!railState.el) return;
        if (tick) return;
        tick = setTimeout(function () {
          tick = null;
          updateRail();
        }, 120);
      }, { passive: true });
    }
    updateRail();
  }

  /* 解除复制限制 */

  function applyCopyFreedom() {
    var root = document.documentElement;
    if (!root) return;
    if (cfg.freeCopy) {
      injectPageCss();
      if (!root.classList.contains('mes-freecopy')) root.classList.add('mes-freecopy');
    } else if (root.classList.contains('mes-freecopy')) {
      root.classList.remove('mes-freecopy');
    }
  }

  // 站点常用复制/剪切/右键/选中的监听来阻断，这里在 window 捕获阶段截断，默认行为保留
  function installCopyGuard() {
    ['copy', 'cut', 'contextmenu', 'selectstart'].forEach(function (type) {
      window.addEventListener(type, function (ev) {
        if (!cfg.freeCopy) return;
        ev.stopPropagation();
      }, true);
    });
    window.addEventListener('keydown', function (ev) {
      if (!cfg.freeCopy) return;
      var k = String(ev.key || '').toLowerCase();
      if ((ev.ctrlKey || ev.metaKey) && (k === 'c' || k === 'x' || k === 'a')) ev.stopPropagation();
    }, true);
  }

  /* 配置导入导出 / 云同步 */

  function b64(str) {
    try {
      return btoa(unescape(encodeURIComponent(String(str || ''))));
    } catch (e) {
      try {
        return btoa(String(str || ''));
      } catch (e2) {
        return '';
      }
    }
  }

  function httpReq(opts) {
    return new Promise(function (resolve) {
      if (typeof GM_xmlhttpRequest !== 'function') {
        resolve({ ok: false, err: 'unsupported' });
        return;
      }
      try {
        GM_xmlhttpRequest({
          method: opts.method || 'GET',
          url: opts.url,
          headers: opts.headers || {},
          data: opts.data,
          timeout: opts.timeout || 15000,
          onload: function (r) {
            resolve({ ok: r.status >= 200 && r.status < 300, status: r.status, data: r.responseText || '' });
          },
          onerror: function () {
            resolve({ ok: false, err: 'network' });
          },
          ontimeout: function () {
            resolve({ ok: false, err: 'timeout' });
          }
        });
      } catch (e) {
        resolve({ ok: false, err: 'xhr' });
      }
    });
  }

  function exportConfigText() {
    var out = {};
    for (var k in DEFAULTS) {
      if (Object.prototype.hasOwnProperty.call(DEFAULTS, k)) out[k] = cfg[k];
    }
    out.syncPass = '';   // 口令只留在本机，不进导出文件
    out.syncUser = '';
    return JSON.stringify({
      app: 'multi-engine-search',
      version: VERSION,
      exportedAt: new Date().toISOString(),
      cfg: out
    }, null, 2);
  }

  // 成功返回空串，失败返回提示文案
  function importConfigText(text) {
    var data = null;
    try {
      data = JSON.parse(String(text || ''));
    } catch (e) {
      return L('JSON 解析失败，请检查内容', 'Invalid JSON');
    }
    var src = data && data.cfg && typeof data.cfg === 'object' ? data.cfg : (data && typeof data === 'object' ? data : null);
    if (!src) return L('JSON 解析失败，请检查内容', 'Invalid JSON');
    var keepPass = cfg.syncPass;
    var keepUser = cfg.syncUser;
    for (var k in DEFAULTS) {
      if (!Object.prototype.hasOwnProperty.call(DEFAULTS, k)) continue;
      if (src[k] === undefined || src[k] === null) continue;
      cfg[k] = src[k];
    }
    cfg.syncPass = keepPass;
    cfg.syncUser = keepUser;
    if (!Array.isArray(cfg.blockSubs)) cfg.blockSubs = [];
    if (!Array.isArray(cfg.siteWl)) cfg.siteWl = [];
    if (!Array.isArray(cfg.siteBl)) cfg.siteBl = [];
    if (!Array.isArray(cfg.custom)) cfg.custom = [];
    if (!Array.isArray(cfg.active)) cfg.active = DEFAULTS.active.slice();
    if (normalizeLang(cfg.lang)) setLang(cfg.lang);
    saveCfg();
    ensureCompiled();
    if (ui) rebuildUI();
    applySerpFeatures();
    return '';
  }

  function downloadText(name, text) {
    try {
      var blob = new Blob([text], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 5000);
      return true;
    } catch (e) {
      return false;
    }
  }

  function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {
      /* 回退 */
    }
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      return true;
    } catch (e) {
      return false;
    }
  }

  function hexToRgba(hex, alpha) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h.replace(/(.)/g, '$1$1');
    if (!/^[0-9a-f]{6}$/i.test(h)) return '';
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + alpha + ')';
  }

  function hlIsLight(hex) {
    var h = String(hex || '').replace('#', '');
    if (!/^[0-9a-f]{6}$/i.test(h)) return true;
    var n = parseInt(h, 16);
    var r = (n >> 16) & 255;
    var g = (n >> 8) & 255;
    var b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150;
  }

  function applyHlColor() {
    var c = /^#[0-9a-f]{6}$/i.test(cfg.hlColor || '') ? cfg.hlColor : DEFAULTS.hlColor;
    var bg = hexToRgba(c, 0.62) || c;
    var ring = hexToRgba(c, 0.32) || c;
    var fg = hlIsLight(c) ? '#202124' : '#ffffff';
    var targets = [document.documentElement];
    if (ui && ui.host) targets.push(ui.host);
    for (var i = 0; i < targets.length; i++) {
      try {
        targets[i].style.setProperty('--mes-hl-bg', bg);
        targets[i].style.setProperty('--mes-hl-fg', fg);
        targets[i].style.setProperty('--mes-hl-ring', ring);
      } catch (e) {
        /* 忽略 */
      }
    }
  }

  // 面板主题：只切换 Shadow DOM 里的配色，不影响宿主页面
  function hexToRgb(hex) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (h.length !== 6) return null;
    var n = parseInt(h, 16);
    if (isNaN(n)) return null;
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function applyBlkColor() {
    var c = /^#[0-9a-f]{6}$/i.test(cfg.blkColor || '') ? cfg.blkColor : (DEFAULTS.blkColor || '#e0857d');
    var rgb = hexToRgb(c) || { r: 224, g: 133, b: 125 };
    var fg = c;
    var bg = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',.12)';
    var bgHover = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',.26)';
    var border = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',.48)';
    var fgHover = c;
    var targets = [];
    try { if (document.documentElement) targets.push(document.documentElement); } catch (e) {}
    try { if (document.body) targets.push(document.body); } catch (e) {}
    try { if (ui && ui.root) targets.push(ui.root); } catch (e) {}
    try { if (ui && ui.panel) targets.push(ui.panel); } catch (e) {}
    try { if (ui && ui.host) targets.push(ui.host); } catch (e) {}
    // 已插入的拉黑按钮直接写内联，彻底压过主题
    try {
      var btns = document.querySelectorAll('.mes-blk-add, .mes-blk-add-mini');
      for (var bi = 0; bi < btns.length; bi++) {
        btns[bi].style.setProperty('color', fg, 'important');
        btns[bi].style.setProperty('border-color', border, 'important');
        btns[bi].style.setProperty('background', bg, 'important');
      }
    } catch (e) {}
    for (var i = 0; i < targets.length; i++) {
      try {
        targets[i].style.setProperty('--mes-blk-fg', fg);
        targets[i].style.setProperty('--mes-blk-fg-hover', fgHover);
        targets[i].style.setProperty('--mes-blk-bg', bg);
        targets[i].style.setProperty('--mes-blk-bg-hover', bgHover);
        targets[i].style.setProperty('--mes-blk-border', border);
      } catch (e) {}
    }
  }

  function applyPanelTheme() {
    if (!ui || !ui.host) return;
    ui.host.classList.toggle('mes-light', cfg.panelTheme === 'light');
  }

  // 面板位置：记住拖动后的左上角，窗口变化时拉回可视区
  function clampPanelPos(x, y) {
    var w = ui && ui.panel ? ui.panel.offsetWidth || 380 : 380;
    var h = ui && ui.panel ? ui.panel.offsetHeight || 460 : 460;
    var vw = window.innerWidth || 1024, vh = window.innerHeight || 768;
    var EDGE = 24;
    var minX = Math.min(EDGE, vw - EDGE) - w;
    var maxX = Math.max(EDGE, vw - EDGE);
    var minY = Math.min(EDGE, vh - EDGE) - h;
    var maxY = Math.max(EDGE, vh - EDGE);
    return { x: Math.min(Math.max(Math.round(x), minX), maxX), y: Math.min(Math.max(Math.round(y), minY), maxY) };
  }

  function applyPanelPos() {
    if (!ui || !ui.panel) return;
    var pos = cfg.panelPos;
    if (!pos) {
      ui.panel.classList.remove('mes-moved');
      ui.panel.style.left = '';
      ui.panel.style.top = '';
      return;
    }
    var p = clampPanelPos(pos.x, pos.y);
    ui.panel.classList.add('mes-moved');
    // 手机版面板是底部抽屉，固定位置会和它冲突
    if (IS_MOBILE) {
      ui.panel.classList.remove('mes-moved');
      ui.panel.style.left = '';
      ui.panel.style.top = '';
      return;
    }
    ui.panel.style.left = p.x + 'px';
    ui.panel.style.top = p.y + 'px';
  }

  function setPanelLock(on) {
    cfg.panelLock = !!on;
    saveCfg();
    if (ui && ui.panel) {
      ui.panel.classList.toggle('mes-locked', cfg.panelLock);
      if (ui.lockBtn) {
        ui.lockBtn.classList.toggle('on', cfg.panelLock);
        ui.lockBtn.title = cfg.panelLock ? L('已锁定位置（点击解锁）', 'Position locked (click to unlock)') : L('锁定面板位置', 'Lock panel position');
        ui.lockBtn.textContent = cfg.panelLock ? '🔒' : '🔓';
      }
    }
  }

  // 拖拽面板：按住标题栏空白处移动，松开后记住位置（鼠标 / 触摸通用）
  function installPanelDrag(panel, head, gear, close) {
    var drag = null;
    head.classList.add('mes-drag');
    head.style.touchAction = 'none';
    head.addEventListener('pointerdown', function (ev) {
      if (cfg.panelLock || IS_MOBILE) return;
      if (ev.button !== undefined && ev.button !== 0) return;
      var t = ev.target;
      while (t && t !== head) {
        if (t === gear || t === close || (t.tagName && /^(BUTTON|INPUT|SELECT|A|KBD)$/.test(t.tagName))) return;
        t = t.parentNode;
      }
      var r = panel.getBoundingClientRect();
      drag = { dx: ev.clientX - r.left, dy: ev.clientY - r.top, id: ev.pointerId };
      try { if (head.setPointerCapture) head.setPointerCapture(ev.pointerId); } catch (e) {}
      panel.classList.add('mes-moved');
      panel.style.left = r.left + 'px';
      panel.style.top = r.top + 'px';
      ev.preventDefault();
    });
    head.addEventListener('pointermove', function (ev) {
      if (!drag || (ev.pointerId !== undefined && ev.pointerId !== drag.id)) return;
      var p = clampPanelPos(ev.clientX - drag.dx, ev.clientY - drag.dy);
      panel.style.left = p.x + 'px';
      panel.style.top = p.y + 'px';
    });
    var endDrag = function (ev) {
      if (!drag) return;
      if (ev.pointerId !== undefined && ev.pointerId !== drag.id) return;
      drag = null;
      var r = panel.getBoundingClientRect();
      cfg.panelPos = clampPanelPos(r.left, r.top);
      saveCfg();
    };
    head.addEventListener('pointerup', endDrag);
    head.addEventListener('pointercancel', endDrag);
  }

  function clampCols(v) {
    var n = parseInt(v, 10);
    if (!n || n < 1) return 1;
    return n > 3 ? 3 : n;
  }

  // 页面主题只作用在搜索结果页：暗黑/暖色挂 mes-dark，浅色挂 mes-light-page
  function applyTheme() {
    try { if (typeof applyBlkColor === "function") setTimeout(applyBlkColor, 0); } catch (e) {}
    var root = document.documentElement;
    if (!root || !document.body) return;
    var isLight = cfg.theme === 'light';
    var on = !!serp && (cfg.theme === 'dark' || cfg.theme === 'warm' || isLight);
    if (on) {
      injectPageCss();
      if (!root.classList.contains('mes-dark')) root.classList.add('mes-dark');
    } else if (root.classList.contains('mes-dark')) {
      root.classList.remove('mes-dark');
    }
    if (on && isLight) {
      root.classList.remove('mes-dark');
      if (!root.classList.contains('mes-light-page')) root.classList.add('mes-light-page');
    } else if (root.classList.contains('mes-light-page')) {
      root.classList.remove('mes-light-page');
    }
    var warm = on && cfg.theme === 'warm';
    var layer = document.getElementById('mes-warm');
    if (warm) {
      if (!layer) {
        layer = document.createElement('div');
        layer.id = 'mes-warm';
        layer.style.cssText = 'position:fixed;inset:0;background:rgba(255,176,72,.12);pointer-events:none;z-index:2147483645';
        document.body.appendChild(layer);
      }
    } else if (layer && layer.parentNode) {
      layer.parentNode.removeChild(layer);
    }
    applyHlColor();
    applyBlkColor();
  }

  // 聚合结果列数：窄屏回落单列，多列时同步加宽面板
  function applyCols() {
    if (!ui) return;
    var n = clampCols(cfg.cols);
    var eff = (IS_MOBILE || window.innerWidth < 600) ? 1 : n;
    ui.list.style.gridTemplateColumns = 'repeat(' + eff + ',minmax(0,1fr))';
    if (eff > 1) {
      ui.panel.style.width = eff >= 3 ? 'min(980px,calc(100vw - 32px))' : 'min(760px,calc(100vw - 32px))';
    } else {
      ui.panel.style.width = '';
    }
    if (ui.colsSel) ui.colsSel.value = String(n);
  }

  // 结果页列数：0=关闭，2~3 生效；窗口过窄时回落单列
  function clampSerpCols(v) {
    var n = parseInt(v, 10);
    if (!n || n < 2) return 0;
    return n > 3 ? 3 : n;
  }

  function applySerpCols() {
    var root = document.documentElement;
    if (!root) return;
    var want = serp ? clampSerpCols(cfg.serpCols) : 0;
    if (want >= 2 && (IS_MOBILE || window.innerWidth < 900)) want = 1;
    var on = want >= 2;
    root.style.setProperty('--mes-scols', String(on ? want : 2));
    if (on) {
      injectPageCss();
      if (!root.classList.contains('mes-ser-cols')) root.classList.add('mes-ser-cols');
      if (!root.classList.contains('mes-ser-wide')) root.classList.add('mes-ser-wide');
    } else {
      root.classList.remove('mes-ser-cols');
      root.classList.remove('mes-ser-wide');
    }
  }

  /* ------------------------------------------------------------------ *
   * 界面
   * ------------------------------------------------------------------ */

  var CSS = [
    ':host{all:initial}',
    '.mes-fab{position:fixed;right:16px;bottom:16px;z-index:2147483646;display:flex;align-items:center;gap:7px;padding:9px 14px;border:1px solid rgba(255,255,255,.14);border-radius:999px;background:rgba(22,24,30,.92);color:#e8eaef;font:600 13px/1 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;cursor:pointer;box-shadow:0 6px 22px rgba(0,0,0,.38);backdrop-filter:blur(10px)}',
    '.mes-fab:hover{background:rgba(36,40,52,.96)}',
    '.mes-fab.on{background:rgba(48,62,96,.96);border-color:rgba(122,167,255,.55)}',
    '.mes-dot{width:8px;height:8px;border-radius:50%;background:linear-gradient(135deg,#4c8dff,#25d0c2);box-shadow:0 0 8px rgba(76,141,255,.85)}',
    '.mes-panel{position:fixed;right:16px;bottom:68px;z-index:2147483647;display:none;flex-direction:column;width:min(600px,calc(100vw - 32px));max-height:min(78vh,680px);border:1px solid rgba(255,255,255,.12);border-radius:14px;background:rgba(18,20,26,.97);color:#e6e9ef;font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.55);backdrop-filter:blur(14px);overflow:hidden}',
    '.mes-panel.open{display:flex}',
    '.mes-menu{position:absolute;top:42px;right:12px;z-index:30;display:none;flex-direction:column;min-width:196px;padding:6px;border:1px solid rgba(255,255,255,.14);border-radius:10px;background:rgba(24,27,34,.99);box-shadow:0 14px 34px rgba(0,0,0,.5)}',
    '.mes-menu.open{display:flex}',
    '.mes-mrow{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:7px 9px;border:0;border-radius:7px;background:transparent;color:#dfe4ee;font:12px/1.4 inherit;font-family:inherit;cursor:pointer;text-align:left}',
    '.mes-mrow:hover{background:rgba(255,255,255,.09)}',
    '.mes-mval{font-style:normal;font-size:11px;color:#7d8595;flex:0 0 auto}',
    '.mes-mval.on{color:#8fd0ff}',
    '.mes-msep{height:1px;margin:4px 2px;background:rgba(255,255,255,.1)}',
    '.mes-css{width:100%;box-sizing:border-box;min-height:96px;resize:vertical;font-family:ui-monospace,Consolas,monospace;font-size:12px;line-height:1.5}',
    '.mes-head{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.08);flex:0 0 auto}',
    '.mes-title{font-weight:700;font-size:13px;letter-spacing:.3px}',
    '.mes-sub{font-size:11px;color:#8b93a5;margin-right:auto}',
    '.mes-ibtn{width:26px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid transparent;border-radius:8px;background:transparent;color:#aab2c3;font:13px/1 sans-serif;cursor:pointer}',
    '.mes-ibtn:hover{background:rgba(255,255,255,.08);color:#fff}',
    '.mes-lang{display:flex;align-items:center;gap:2px;flex:0 0 auto;margin-left:2px;padding:2px;border-radius:8px;background:rgba(255,255,255,.07)}',
    '.mes-lang-b{appearance:none;border:0;border-radius:6px;background:transparent;color:#98a1b2;font:600 11px/1 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;letter-spacing:.3px;padding:5px 7px;cursor:pointer}',
    '.mes-lang-b:hover{color:#e6e9ef}',
    '.mes-lang-b.on{background:rgba(122,167,255,.34);color:#fff}',
    '.mes-view{display:none;flex-direction:column;min-height:0;flex:1 1 auto}',
    '.mes-view.on{display:flex}',
    '.mes-qrow{display:flex;gap:8px;padding:10px 12px 6px;flex:0 0 auto}',
    '.mes-input{flex:1 1 auto;min-width:0;height:32px;padding:0 10px;border:1px solid rgba(255,255,255,.14);border-radius:9px;background:rgba(255,255,255,.06);color:#eef1f6;font:13px/1.2 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;outline:none}',
    '.mes-input:focus{border-color:rgba(122,167,255,.65);background:rgba(255,255,255,.09)}',
    '.mes-chips{display:flex;flex-wrap:wrap;gap:6px;padding:4px 12px 8px;flex:0 0 auto;max-height:104px;overflow:auto}',
    '.mes-chip{display:flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px;background:rgba(255,255,255,.04);color:#949cad;font:12px/1 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;cursor:pointer;transition:all .12s}',
    '.mes-chip:hover{color:#dfe4ee}',
    '.mes-chip.on{color:#f2f5fb;border-color:rgba(122,167,255,.5);background:rgba(76,141,255,.18)}',
    '.mes-chip i{width:7px;height:7px;border-radius:50%;display:block;opacity:.35}',
    '.mes-chip.on i{opacity:1}',
    '.mes-cur{font-size:10px;color:#8fd0ff;border:1px solid rgba(143,208,255,.45);border-radius:6px;padding:0 4px;margin-left:2px}',
    '.mes-actions{display:flex;gap:8px;padding:2px 12px 8px;flex:0 0 auto}',
    '.mes-btn{height:30px;padding:0 14px;border:1px solid rgba(255,255,255,.14);border-radius:9px;background:rgba(255,255,255,.06);color:#dde3ee;font:600 12px/1 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;cursor:pointer}',
    '.mes-btn:hover{background:rgba(255,255,255,.11)}',
    '.mes-btn.primary{background:linear-gradient(135deg,#3d7bf5,#2bb6a8);border-color:transparent;color:#fff}',
    '.mes-btn.primary:hover{filter:brightness(1.08)}',
    '.mes-btn[disabled]{opacity:.5;cursor:default}',
    '.mes-status{padding:0 12px 6px;font-size:11px;color:#8b93a5;flex:0 0 auto}',
    '.mes-status.err{color:#ff9a8a}',
    '.mes-pills{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px;flex:0 0 auto}',
    '.mes-pill{display:flex;align-items:center;gap:5px;font-size:11px;line-height:1.5;padding:2px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.14);color:#aeb6c6}',
    '.mes-pill i{width:6px;height:6px;border-radius:50%;display:block}',
    '.mes-pill.muted{color:#7d8595;border-style:dashed}',
    '.mes-list{flex:1 1 auto;min-height:0;overflow:auto;padding:0 6px 8px;display:grid;grid-template-columns:1fr;gap:8px;align-content:start}',
    '.mes-item{display:block;padding:9px 10px;border-radius:10px;border:1px solid transparent;background:rgba(255,255,255,.035);text-decoration:none;color:inherit;transition:background .12s,border-color .12s,transform .12s}',
    '.mes-item:hover{background:rgba(255,255,255,.075);border-color:rgba(122,167,255,.32);transform:translateY(-1px)}',
    '.mes-ititle{display:flex;align-items:flex-start;gap:7px;font-size:13px;color:#dfe9ff;line-height:1.4}',
    '.mes-ititle b{flex:0 0 auto;font-weight:700;font-size:10px;line-height:16px;height:16px;min-width:16px;text-align:center;border-radius:5px;margin-top:1px}',
    '.mes-ititle span{flex:1 1 auto;min-width:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal}',
    '.mes-url{font-size:11px;color:#7f8899;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.mes-snip{font-size:12px;color:#9aa3b4;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.mes-settings{padding:6px 12px 12px;overflow:auto}',
    '.mes-sec{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;color:#7d8798;letter-spacing:.5px;padding:10px 0 2px}',
    '.mes-sec::after{content:"";flex:1 1 auto;height:1px;background:rgba(255,255,255,.08)}',
    '.mes-row{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06)}',
    '.mes-row:last-child{border-bottom:0}',
    '.mes-row-t{flex:1 1 auto;font-size:12px;color:#c8cfdc}',
    '.mes-row-t small{display:block;font-size:11px;color:#79818f;font-weight:400}',
    '.mes-sel,.mes-num{height:28px;border:1px solid rgba(255,255,255,.14);border-radius:8px;background:rgba(255,255,255,.06);color:#e6e9ef;font:12px/1 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;padding:0 8px;outline:none}',
    '.mes-num{width:64px}',
    '.mes-key{height:28px;min-width:104px;border:1px solid rgba(255,255,255,.14);border-radius:8px;background:rgba(255,255,255,.06);color:#e6e9ef;font:12px/1 ui-monospace,Consolas,monospace;padding:0 8px;text-align:center;outline:none;cursor:pointer}',
    '.mes-key.cap{border-color:rgba(122,167,255,.7);color:#9db9ff}',
    '.mes-form{display:flex;flex-wrap:wrap;gap:6px;padding:6px 0 8px}',
    '.mes-form .mes-input{height:28px;font-size:12px}',
    '.mes-form .mes-name{flex:0 0 96px}',
    '.mes-form .mes-url-in{flex:1 1 180px}',
    '.mes-clist{display:flex;flex-direction:column;gap:2px;padding-bottom:4px}',
    '.mes-crow{display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px dashed rgba(255,255,255,.07)}',
    '.mes-crow i{width:7px;height:7px;border-radius:50%;flex:0 0 auto}',
    '.mes-crow b{font-weight:600;font-size:12px;color:#dde3ee;flex:0 0 auto;max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.mes-crow small{flex:1 1 auto;min-width:0;font-size:11px;color:#727b8b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.mes-del{border:0;background:transparent;color:#8892a3;font-size:11px;cursor:pointer;padding:2px 6px;border-radius:6px}',
    '.mes-del:hover{background:rgba(255,120,120,.15);color:#ff9a8a}',
    '.mes-note{font-size:11px;color:#6f7787;padding:8px 2px 0;line-height:1.6}',
    '.mes-note.err{color:#ff9a8a}',
    '.mes-blk{display:flex;flex-direction:column;gap:6px;flex:1 1 220px;min-width:0}',
    '.mes-blk .mes-input{width:100%;height:auto;min-height:62px;padding:8px 10px;font:12px/1.6 ui-monospace,Consolas,"Microsoft YaHei",monospace;resize:vertical;box-sizing:border-box}',
    '.mes-blk .mes-btn{align-self:flex-start;height:26px;font-size:11px;padding:0 10px}',
    '.mes-btnrow{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
    '.mes-site-list{width:100%;box-sizing:border-box;min-height:58px;resize:vertical;font-family:ui-monospace,Consolas,monospace;font-size:12px;line-height:1.5}',
    '.mes-site-state{font-size:12px;line-height:1.7;color:#8a93a4;word-break:break-all}',
  '.mes-fold{margin:6px 0 2px}',
  '.mes-fold-head{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid rgba(255,255,255,.14);border-radius:8px;cursor:pointer;user-select:none;font-size:13px;color:#d7dde8}',
  '.mes-fold-head:hover{border-color:rgba(255,255,255,.28)}',
  '.mes-fold-arw{flex:none;opacity:.85;font-size:11px}',
  '.mes-fold-cnt{flex:1;min-width:0;text-align:right;opacity:.6;font-weight:400;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.mes-fold-body{margin-top:6px}',
    '.mes-site-state b{color:#d7dde8;font-weight:600}',
    '.mes-btn-mini{height:26px;padding:0 10px;font-size:11px}',
    '.mes-file{max-width:100%;font-size:11px;color:#8b93a5}',
    '.mes-hl-pick{display:flex;align-items:center;gap:6px}',
    '.mes-color{width:44px;height:26px;padding:0;border:1px solid rgba(255,255,255,.16);border-radius:6px;background:transparent;cursor:pointer}',
    '.mes-row-col{flex-direction:column;align-items:stretch;gap:6px}',
    '.mes-row-col .mes-blk{flex:1 1 auto;width:100%}',
    '.mes-cloud{display:flex;flex-direction:column;gap:6px}',
    '.mes-cloud .mes-input{height:28px;font-size:12px}',
    '.mes-blk-item{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.018)!important;border:1px dashed rgba(255,255,255,.12);padding:6px 10px;cursor:default}',
    '.mes-blk-item:hover{transform:none;border-color:rgba(255,255,255,.12)}',
    '.mes-blk-item .mes-blk-t{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#8b93a5;font-size:12px}',
    '.mes-blk-item .mes-blk-show{flex:0 0 auto;height:22px;padding:0 8px;border-radius:6px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#c8cfdc;font-size:11px;cursor:pointer}',
    '.mes-blk-item .mes-blk-show:hover{background:rgba(255,255,255,.12);color:#fff}',
    '.mes-blk-col{flex:1 1 auto;min-width:0}',
    '.mes-blk-head{display:flex;align-items:center;gap:6px;min-width:0}',
    '.mes-blk-head .mes-blk-t{flex:0 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.mes-blk-name{margin-top:2px;font-size:12px;color:#6f7787;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-decoration:line-through}',
    '.mes-flag{display:inline-block;flex:0 0 auto;padding:0 5px;border-radius:4px;font:10px/16px -apple-system,"Microsoft YaHei",sans-serif;font-weight:700;letter-spacing:.3px;white-space:nowrap;cursor:help}',
    '.mes-flag-risk{background:#ff4d4f;color:#fff}',
    '.mes-flag-block{background:rgba(150,150,150,.75);color:#fff}',
    '.mes-item-risky{box-shadow:inset 3px 0 0 rgba(255,77,79,.85)}',
    '.mes-blk-add-mini{flex:0 0 auto;width:20px;height:20px;margin-top:1px;border:1px solid var(--mes-blk-border,rgba(255,120,120,.4));border-radius:6px;background:var(--mes-blk-bg,rgba(255,120,120,.10));color:var(--mes-blk-fg,#e0857d);font:12px/1 -apple-system,"Microsoft YaHei",sans-serif;cursor:pointer;padding:0;opacity:.55;transition:opacity .12s,color .12s,background .12s}',
    '.mes-blk-add-mini:hover,.mes-blk-add-mini:focus{opacity:1;background:var(--mes-blk-bg-hover,rgba(255,120,120,.24));color:var(--mes-blk-fg-hover,#ff9a8a)}',
    '.mes-hl,.mes-item .mes-hl{background:var(--mes-hl-bg,rgba(255,214,102,.5));color:var(--mes-hl-fg,inherit);border-radius:2px;padding:0 1px}',
    '.mes-agg-blk-note{grid-column:1/-1;margin:0 0 2px}',
    '.mes-agg-sec{grid-column:1/-1;display:flex;align-items:center;gap:8px;margin:16px 0 4px;padding:0 2px;font:12px/1.4 -apple-system,"Microsoft YaHei",sans-serif;color:#9aa3b4}',
    '.mes-agg-sec:after{content:"";flex:1 1 auto;height:1px;background:currentColor;opacity:.18}',
    '.mes-agg-sec b{display:inline-block;min-width:22px;height:18px;line-height:18px;padding:0 5px;border-radius:5px;font-size:11px;text-align:center}',
    '.mes-agg-sec .mes-agg-sec-t{font-weight:600;color:#c8d3e6}',
    '.mes-agg-sec em{font-style:normal;font-size:11px;color:#7f8899}',
    ':host(.mes-light) .mes-panel{background:rgba(255,255,255,.985);color:#202124;border-color:rgba(0,0,0,.12);box-shadow:0 18px 50px rgba(0,0,0,.22)}',
    ':host(.mes-light) .mes-menu{background:#fff;border-color:rgba(0,0,0,.12);box-shadow:0 14px 34px rgba(0,0,0,.18)}',
    ':host(.mes-light) .mes-row-t{color:#23262b}',
    ':host(.mes-light) .mes-row-t small{color:#6b7178}',
    ':host(.mes-light) .mes-sub{color:#7a8089}',
    ':host(.mes-light) .mes-mrow{color:#202124}',
    ':host(.mes-light) .mes-mrow:hover{background:rgba(0,0,0,.06)}',
    ':host(.mes-light) .mes-mval{color:#7a8089}',
    ':host(.mes-light) .mes-mval.on{color:#1677d2}',
    ':host(.mes-light) .mes-msep{background:rgba(0,0,0,.1)}',
    ':host(.mes-light) .mes-head{border-bottom-color:rgba(0,0,0,.08)}',
    ':host(.mes-light) .mes-sub{color:#80868b}',
    ':host(.mes-light) .mes-ibtn{color:#5f6368}',
    ':host(.mes-light) .mes-ibtn:hover{background:rgba(0,0,0,.06);color:#202124}',
    ':host(.mes-light) .mes-input{background:#f1f3f4;border-color:#dadce0;color:#202124}',
    ':host(.mes-light) .mes-input:focus{background:#fff;border-color:#7aa7ff}',
    ':host(.mes-light) .mes-chip{background:rgba(0,0,0,.03);border-color:rgba(0,0,0,.12);color:#5f6368}',
    ':host(.mes-light) .mes-chip.on{color:#0b57d0;border-color:rgba(26,86,214,.5);background:rgba(26,86,214,.10)}',
    ':host(.mes-light) .mes-btn{background:rgba(0,0,0,.05);border-color:rgba(0,0,0,.12);color:#202124}',
    ':host(.mes-light) .mes-btn:hover{background:rgba(0,0,0,.09)}',
    ':host(.mes-light) .mes-status,:host(.mes-light) .mes-note{color:#5f6368}',
    ':host(.mes-light) .mes-site-state{color:#6b7280}',
    ':host(.mes-light) .mes-site-state b{color:#1f2430}',
    ':host(.mes-light) .mes-pill{color:#5f6368;border-color:rgba(0,0,0,.14)}',
    ':host(.mes-light) .mes-item{background:rgba(0,0,0,.035)}',
    ':host(.mes-light) .mes-item:hover{background:rgba(0,0,0,.06);border-color:rgba(26,86,214,.3)}',
    ':host(.mes-light) .mes-ititle{color:#0b3ea8}',
    ':host(.mes-light) .mes-url{color:#5f6368}',
    ':host(.mes-light) .mes-snip{color:#3c4043}',
    ':host(.mes-light) .mes-lang{background:rgba(0,0,0,.06)}',
    ':host(.mes-light) .mes-lang-b{color:#5f6672}',
    ':host(.mes-light) .mes-lang-b:hover{color:#202124}',
    ':host(.mes-light) .mes-lang-b.on{background:#fff;color:#1a1c20;box-shadow:0 1px 3px rgba(0,0,0,.18)}',
    ':host(.mes-light) .mes-sec{color:#80868b}',
    ':host(.mes-light) .mes-sec::after{background:rgba(0,0,0,.08)}',
    ':host(.mes-light) .mes-row{border-bottom-color:rgba(0,0,0,.06)}',
    ':host(.mes-light) .mes-sel,:host(.mes-light) .mes-num{background:#f1f3f4;color:#202124;border-color:#dadce0}',
    ':host(.mes-light) .mes-fab{background:rgba(255,255,255,.96);border-color:rgba(0,0,0,.12);color:#202124;box-shadow:0 6px 22px rgba(0,0,0,.18)}',
    ':host(.mes-light) .mes-agg-sec .mes-agg-sec-t{color:#3c4043}',
    ':host(.mes-light) .mes-blk-item{background:rgba(0,0,0,.02)!important;border-color:rgba(0,0,0,.12)}',
    ':host(.mes-light) .mes-blk-item .mes-blk-t{color:#5f6368}',
    ':host(.mes-light) .mes-blk-name{color:#80868b}',
    ':host(.mes-light) .mes-flag-block{background:rgba(95,99,104,.75);color:#fff}',
    ':host(.mes-light) .mes-blk-add-mini{border-color:var(--mes-blk-border,rgba(200,60,50,.35))!important;background:var(--mes-blk-bg,rgba(200,60,50,.06))!important;color:var(--mes-blk-fg,#c0392b)!important}',
    ':host(.mes-light) .mes-crow b{color:#202124}',
    ':host(.mes-light) .mes-file{color:#5f6368}',
    ':host(.mes-light) .mes-color{border-color:#dadce0}',
    '.mes-panel.mes-moved{right:auto;bottom:auto}',
    '.mes-head.mes-drag{cursor:move;user-select:none;-webkit-user-select:none}',
    '.mes-panel.mes-locked .mes-head.mes-drag{cursor:default}',
    '.mes-ibtn.on{background:rgba(122,167,255,.28);color:#fff}',
    ':host(.mes-light) .mes-ibtn.on{background:rgba(26,86,214,.16);color:#0b57d0}',
    '.mes-keys{display:flex;flex-direction:column;gap:4px;padding:4px 0 2px}',
    '.mes-key-row{display:flex;align-items:center;gap:8px;font-size:11px;color:#8b93a5}',
    '.mes-key-row kbd{flex:0 0 auto;min-width:64px;text-align:center;padding:2px 6px;border-radius:5px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#c8d3e6;font:11px/1.4 ui-monospace,Consolas,monospace}',
    ':host(.mes-light) .mes-key-row{color:#5f6368}',
    ':host(.mes-light) .mes-key-row kbd{background:#f1f3f4;border-color:#dadce0;color:#202124}',
    ':host(.mes-mobile) .mes-panel{left:0;right:0;bottom:0;width:100%!important;max-height:86vh;border-radius:16px 16px 0 0;border-bottom:0}',
    ':host(.mes-mobile) .mes-fab{right:12px;bottom:12px;padding:11px 16px;font-size:14px}',
    ':host(.mes-mobile) .mes-qrow{padding:12px 14px 8px}',
    ':host(.mes-mobile) .mes-input{height:42px;font-size:16px}',
    ':host(.mes-mobile) .mes-btn{height:38px;font-size:13px}',
    ':host(.mes-mobile) .mes-chip{padding:8px 12px;font-size:13px}',
    ':host(.mes-mobile) .mes-chips{max-height:132px}',
    ':host(.mes-mobile) .mes-row{padding:10px 0}',
    ':host(.mes-mobile) .mes-sel,:host(.mes-mobile) .mes-num{height:34px}',
    ':host(.mes-mobile) .mes-status{font-size:12px}',
    ':host(.mes-mobile) .mes-item{padding:11px 12px}',
    '@media (max-width:520px){.mes-panel{right:8px;left:8px;bottom:62px;width:auto;max-height:80vh}.mes-fab{right:10px;bottom:10px;padding:8px 12px}.mes-form .mes-name{flex:0 0 80px}.mes-row{flex-wrap:wrap}.mes-blk{flex:1 1 100%}}'
  ].join('');

  function el(tag, props, kids) {
    var n = document.createElement(tag);
    if (props) {
      for (var k in props) {
        if (!Object.prototype.hasOwnProperty.call(props, k)) continue;
        var v = props[k];
        if (v === undefined || v === null) continue;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = String(v);
        else if (k === 'style') n.style.cssText = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v);
      }
    }
    if (kids) {
      if (!Array.isArray(kids)) kids = [kids];
      for (var i = 0; i < kids.length; i++) {
        if (kids[i]) n.appendChild(kids[i]);
      }
    }
    return n;
  }

  function selectedEngines() {
    return allEngines().filter(function (e) {
      return cfg.active.indexOf(e.id) >= 0;
    });
  }

  function setStatus(msg, isErr) {
    if (!ui) return;
    ui.status.textContent = msg || '';
    ui.status.className = 'mes-status' + (isErr ? ' err' : '');
  }

  function buildChips() {
    if (!ui) return;
    ui.chips.textContent = '';
    ui.chipMap = {};
    allEngines().forEach(function (e) {
      var nm = eName(e);
      var chip = el('button', { class: 'mes-chip', type: 'button', title: nm }, [
        el('i', { style: 'background:' + e.color }),
        el('span', { text: nm })
      ]);
      chip.addEventListener('click', function () {
        var idx = cfg.active.indexOf(e.id);
        if (idx >= 0) cfg.active.splice(idx, 1);
        else cfg.active.push(e.id);
        saveCfg();
        syncChips();
        setStatus(statusLine());
      });
      ui.chipMap[e.id] = chip;
      ui.chips.appendChild(chip);
    });
    syncChips();
  }

  function syncChips() {
    if (!ui) return;
    allEngines().forEach(function (e) {
      var chip = ui.chipMap[e.id];
      if (!chip) return;
      chip.classList.toggle('on', cfg.active.indexOf(e.id) >= 0);
      var cur = chip.querySelector('.mes-cur');
      if (serp && serp.id === e.id) {
        if (!cur) chip.appendChild(el('span', { class: 'mes-cur', text: L('当前', 'Here') }));
      } else if (cur) {
        cur.parentNode.removeChild(cur);
      }
    });
  }

  function syncHotkeyUi() {
    if (!ui) return;
    ui.fab.title = T('多引擎搜索（{k}）', { k: cfg.hotkey });
    ui.input.placeholder = T('输入关键词，或先在页面选中文字后按 {k}', { k: cfg.hotkey });
    ui.keyInput.value = cfg.hotkey;
    ui.hotkeyOn.value = cfg.hotkeyOn ? '1' : '0';
  }

  function applyFab() {
    if (!ui) return;
    var show = cfg.panelOn !== false && !inSiteBlack() &&
      (cfg.showFab === 'all' || (cfg.showFab === 'serp' && !!serp));
    ui.fab.style.display = show ? 'flex' : 'none';
  }

  // 面板开关：关掉后隐藏悬浮按钮并收起面板，快捷键仍可临时唤起
  function setPanelOn(on) {
    cfg.panelOn = !!on;
    saveCfg();
    applyFab();
    if (!cfg.panelOn) closePanel();
  }

  // 侧边页码开关（右侧翻页面板）
  function setRailOn(on) {
    cfg.railOn = !!on;
    saveCfg();
    if (cfg.railOn) initPagerRail();
    else removeRail();
  }

  /* 油猴「脚本菜单」里的开关项：每次状态变化后重新注册，菜单文案与面板保持一致 */
  var menuCmdIds = {};

  function setMenuCommand(key, label, fn) {
    if (typeof GM_registerMenuCommand !== 'function') return;
    var canUnreg = typeof GM_unregisterMenuCommand === 'function';
    if (key in menuCmdIds) {
      // 老版本管理器不支持注销：只注册一次，之后靠闭包读最新状态
      if (!canUnreg) return;
      try {
        PCP.unreg(menuCmdIds[key]);
      } catch (e) {
        /* 忽略 */
      }
    }
    try {
      menuCmdIds[key] = PCP.reg(label, fn, { block: false });
    } catch (e) {
      menuCmdIds[key] = null;
    }
  }

  // 面板里的「⋯」菜单也能同步刷新（语言切换/菜单命令改动后）
  function syncPanelMenu() {
    if (ui && typeof ui.syncMenu === 'function') ui.syncMenu();
  }

  function installMenuCommands() {
    var panelOn = cfg.panelOn !== false;
    var stateLabel = typeof GM_unregisterMenuCommand === 'function';
    setMenuCommand(
      'mes-panel',
      stateLabel
        ? L('多引擎面板：', 'Multi panel: ') + (panelOn ? L('开', 'on') : L('关', 'off')) + L('（点击切换）', ' (toggle)')
        : L('显示 / 隐藏多引擎面板', 'Show / hide multi panel'),
      function () {
        setPanelOn(cfg.panelOn === false);
        installMenuCommands();
        syncPanelMenu();
        toast(cfg.panelOn !== false ? L('多引擎面板已开启', 'Panel enabled') : L('多引擎面板已关闭，快捷键可临时唤起', 'Panel disabled, hotkey still works'));
      }
    );
    setMenuCommand(
      'mes-rail',
      stateLabel
        ? L('侧边页码：', 'Side pager: ') + (cfg.railOn ? L('开', 'on') : L('关', 'off')) + L('（点击切换）', ' (toggle)')
        : L('显示 / 隐藏侧边页码', 'Show / hide side pager'),
      function () {
        setRailOn(!cfg.railOn);
        installMenuCommands();
        syncPanelMenu();
        toast(cfg.railOn ? L('侧边页码已开启', 'Side pager enabled') : L('侧边页码已关闭', 'Side pager disabled'));
      }
    );
    var siteSt = siteListState();
    setMenuCommand(
      'mes-site-wl',
      siteSt === 'wl'
        ? L('本站移出白名单', 'Remove site from allowlist', 'Retirer ce site de la liste blanche')
        : L('本站加入白名单', 'Add site to allowlist', 'Ajouter ce site à la liste blanche'),
      function () { siteToggle('wl'); installMenuCommands(); syncPanelMenu(); }
    );
    setMenuCommand(
      'mes-site-bl',
      siteSt === 'bl'
        ? L('本站移出黑名单', 'Remove site from blocklist', 'Retirer ce site de la liste noire')
        : L('本站加入黑名单', 'Add site to blocklist', 'Ajouter ce site à la liste noire'),
      function () { siteToggle('bl'); installMenuCommands(); syncPanelMenu(); }
    );
  }

  // 自定义页面 CSS：写进一个 style#mes-user-css，关掉或清空即移除
  function applyUserCss() {    if (!document.documentElement) return;
    var old = document.getElementById('mes-user-css');
    var text = String(cfg.userCss || '');
    if (!cfg.userCssOn || !text.trim()) {
      if (old && old.parentNode) old.parentNode.removeChild(old);
      return;
    }
    var st = old;
    if (!st) {
      st = document.createElement('style');
      st.id = 'mes-user-css';
      (document.head || document.documentElement).appendChild(st);
    }
    st.textContent = text;
  }

  function statusLine() {
    var n = selectedEngines().length;
    var mode = L(
      { bg: '后台标签', front: '前台标签', current: '当前页' }[cfg.openMode] || '后台标签',
      { bg: 'background tab', front: 'foreground tab', current: 'current tab' }[cfg.openMode] || 'background tab',
      { bg: 'onglet en arrière-plan', front: 'onglet au premier plan', current: 'onglet courant' }[cfg.openMode] || 'onglet en arrière-plan'
    );
    return T('已选 {n} 个引擎 · 打开方式：{m} · 聚合上限 {k} 条/引擎',
      { n: n, m: mode, k: cfg.aggLimit });
  }

  function renderCustomList() {
    if (!ui) return;
    var box = ui.customList;
    box.textContent = '';
    if (!cfg.custom.length) {
      box.appendChild(el('div', { class: 'mes-note', text: L('还没有自定义引擎，按上面的格式添加一个试试。', 'No custom engines yet — add one above.') }));
      return;
    }
    cfg.custom.forEach(function (c) {
      var row = el('div', { class: 'mes-crow' }, [
        el('i', { style: 'background:' + c.color }),
        el('b', { text: c.label }),
        el('small', { text: c.template })
      ]);
      var del = el('button', { class: 'mes-del', type: 'button', text: '删除' });
      del.addEventListener('click', function () {
        cfg.custom = cfg.custom.filter(function (x) {
          return x.id !== c.id;
        });
        cfg.active = cfg.active.filter(function (id) {
          return id !== c.id;
        });
        saveCfg();
        renderCustomList();
        buildChips();
        setStatus(statusLine());
      });
      row.appendChild(del);
      box.appendChild(row);
    });
  }

  function buildUI() {
    if (document.getElementById('mes-host') || !document.documentElement) return false;

    var host = document.createElement('div');
    host.id = 'mes-host';
    var root = host.attachShadow({ mode: 'open' });
    if (IS_MOBILE) host.classList.add('mes-mobile');

    var style = document.createElement('style');
    style.textContent = CSS;
    root.appendChild(style);

    var fab = el('button', { class: 'mes-fab', type: 'button' }, [
      el('span', { class: 'mes-dot' }),
      el('span', { text: '多引擎' })
    ]);

    var title = el('span', { class: 'mes-title', text: '多引擎搜索' });
    var sub = el('span', { class: 'mes-sub', text: 'v' + VERSION });
    // 标题栏语言切换：中 / EN / FR，当前语言高亮
    var langBox = el('div', { class: 'mes-lang', title: '界面语言' });
    [['zh', '中'], ['en', 'EN'], ['fr', 'FR']].forEach(function (pair) {
      var lb = el('button', {
        class: 'mes-lang-b' + (CUR_LANG === pair[0] ? ' on' : ''),
        type: 'button',
        'data-lang': pair[0],
        'aria-pressed': CUR_LANG === pair[0] ? 'true' : 'false',
        text: pair[1]
      });
      lb.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        if (CUR_LANG === pair[0]) return;
        setLang(pair[0]);
        rebuildUI();   // 整块重建，面板文案立即生效
      });
      langBox.appendChild(lb);
    });
    var gear = el('button', { class: 'mes-ibtn', type: 'button', title: '设置', text: '⚙' });
    var themeBtn = el('button', {
      class: 'mes-ibtn' + (cfg.panelTheme === 'light' ? ' on' : ''),
      type: 'button',
      title: L('切换面板主题（浅色/深色）', 'Toggle panel theme (light/dark)'),
      text: '◐'
    });
    var lockBtn = el('button', {
      class: 'mes-ibtn' + (cfg.panelLock ? ' on' : ''),
      type: 'button',
      title: cfg.panelLock ? L('已锁定位置（点击解锁）', 'Position locked (click to unlock)') : L('锁定面板位置', 'Lock panel position'),
      text: cfg.panelLock ? '🔒' : '🔓'
    });
    var close = el('button', { class: 'mes-ibtn', type: 'button', title: '关闭面板', text: '✕' });
    var menuBtn = el('button', { class: 'mes-ibtn mes-menu-btn', id: 'mes-menu-btn', type: 'button', title: '快捷开关', text: '⋯' });
    var menu = el('div', { class: 'mes-menu', id: 'mes-menu' });
    var head = el('div', { class: 'mes-head' }, [title, sub, langBox, menuBtn, themeBtn, lockBtn, gear, close]);

    function menuRow(labelText, isOn, onToggle) {
      var b = el('button', { class: 'mes-mrow', type: 'button' }, [
        el('span', { text: labelText }),
        el('em', { class: 'mes-mval' + (isOn ? ' on' : ''), text: isOn ? '开' : '关' })
      ]);
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        onToggle();
        syncMenu();
      });
      return b;
    }

    function syncMenu() {
      menu.textContent = '';
      menu.appendChild(menuRow(L('多引擎面板'), cfg.panelOn !== false, function () {
        setPanelOn(!cfg.panelOn);
      }));
      menu.appendChild(menuRow(L('侧边页码'), cfg.railOn, function () {
        setRailOn(!cfg.railOn);
      }));
      menu.appendChild(el('div', { class: 'mes-msep' }));
      var setb = el('button', { class: 'mes-mrow', type: 'button' }, [
        el('span', { text: L('设置') }),
        el('em', { class: 'mes-mval', text: '⚙' })
      ]);
      setb.addEventListener('click', function (ev) {
        ev.preventDefault();
        menu.classList.remove('open');
        toggleSettingsView(true);
      });
      menu.appendChild(setb);
      localizeDom(menu);
    }

    function hideMenu() {
      menu.classList.remove('open');
    }

    menuBtn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      syncMenu();
      menu.classList.toggle('open');
    });
    root.addEventListener('pointerdown', function (ev) {
      if (!menu.classList.contains('open')) return;
      var p = ev.composedPath ? ev.composedPath() : [];
      if (p.indexOf(menu) >= 0 || p.indexOf(menuBtn) >= 0) return;
      hideMenu();
    });

    var input = el('input', {
      class: 'mes-input',
      type: 'text',
      placeholder: '输入关键词…',
      spellcheck: 'false'
    });
    var qrow = el('div', { class: 'mes-qrow' }, [input]);

    var chips = el('div', { class: 'mes-chips' });

    var go = el('button', { class: 'mes-btn primary', type: 'button', text: '并行搜索' });
    var agg = el('button', { class: 'mes-btn', type: 'button', text: '聚合查询' });
    var actions = el('div', { class: 'mes-actions' }, [go, agg]);

    var status = el('div', { class: 'mes-status' });
    var pills = el('div', { class: 'mes-pills' });
    var list = el('div', { class: 'mes-list' });
    var searchView = el('div', { class: 'mes-view on' }, [qrow, chips, actions, status, pills, list]);

    // --- 设置视图 ---
    var openMode = el('select', { class: 'mes-sel' }, [
      el('option', { value: 'bg', text: '后台标签' }),
      el('option', { value: 'front', text: '前台标签' }),
      el('option', { value: 'current', text: '当前页打开' })
    ]);
    openMode.value = cfg.openMode;
    openMode.addEventListener('change', function () {
      cfg.openMode = openMode.value;
      saveCfg();
    });

    var showFab = el('select', { class: 'mes-sel' }, [
      el('option', { value: 'all', text: '所有页面' }),
      el('option', { value: 'serp', text: '仅搜索页' }),
      el('option', { value: 'none', text: '隐藏（只用快捷键）' })
    ]);
    showFab.value = cfg.showFab;
    showFab.addEventListener('change', function () {
      cfg.showFab = showFab.value;
      saveCfg();
      applyFab();
    });

    var keyInput = el('input', { class: 'mes-key', id: 'mes-hotkey-input', type: 'text' });
    keyInput.value = cfg.hotkey;
    keyInput.addEventListener('focus', function () {
      keyInput.classList.add('cap');
      keyInput.value = '请按组合键…';
    });
    keyInput.addEventListener('blur', function () {
      keyInput.classList.remove('cap');
      keyInput.value = cfg.hotkey;
    });
    keyInput.addEventListener('keydown', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.key === 'Escape') {
        keyInput.blur();
        return;
      }
      var combo = comboFromEvent(ev);
      if (!combo) return;
      cfg.hotkey = combo;
      cfg.hotkeyOn = true;
      saveCfg();
      keyInput.value = combo;
      keyInput.blur();
      syncHotkeyUi();
    });

    var hotkeyOn = el('select', { class: 'mes-sel' }, [
      el('option', { value: '1', text: '启用' }),
      el('option', { value: '0', text: '禁用' })
    ]);
    hotkeyOn.value = cfg.hotkeyOn ? '1' : '0';
    hotkeyOn.addEventListener('change', function () {
      cfg.hotkeyOn = hotkeyOn.value === '1';
      saveCfg();
    });

    var limit = el('input', { class: 'mes-num', type: 'number', min: '5', max: '30', step: '1' });
    limit.value = String(cfg.aggLimit);
    limit.addEventListener('change', function () {
      cfg.aggLimit = Math.min(30, Math.max(5, parseInt(limit.value, 10) || 10));
      limit.value = String(cfg.aggLimit);
      saveCfg();
      setStatus(statusLine());
    });

    var masterSel = el('select', { class: 'mes-sel' }, [
      el('option', { value: '1', text: '启用' }),
      el('option', { value: '0', text: '暂停' })
    ]);
    masterSel.value = cfg.enabled ? '1' : '0';
    masterSel.addEventListener('change', function () {
      var on = masterSel.value === '1';
      cfg.enabled = on;
      saveCfg();
      if (!on) {
        toast(L('已暂停，正在刷新…', 'Paused, reloading…'));
        setTimeout(function () {
          location.reload();
        }, 600);
      }
    });

    var langSel = el('select', { class: 'mes-sel' }, [
      el('option', { value: 'zh', text: '中文' }),
      el('option', { value: 'en', text: 'English' }),
      el('option', { value: 'fr', text: 'Français' })
    ]);
    langSel.value = CUR_LANG;
    langSel.addEventListener('change', function () {
      setLang(langSel.value);
      rebuildUI();
    });

    function row(labelText, hint, ctrl) {
      var t = el('div', { class: 'mes-row-t', text: labelText }, hint ? el('small', { text: hint }) : null);
      return el('div', { class: 'mes-row' }, [t, ctrl]);
    }

    function keyRow(keys, desc) {
      return el('div', { class: 'mes-key-row' }, [
        el('kbd', { text: keys }),
        el('span', { text: desc })
      ]);
    }

    var toggleRefs = {};

    function toggleRow(labelText, hint, key) {
      var sel = el('select', { class: 'mes-sel' }, [
        el('option', { value: '1', text: '启用' }),
        el('option', { value: '0', text: '禁用' })
      ]);
      sel.value = cfg[key] ? '1' : '0';
      sel.addEventListener('change', function () {
        cfg[key] = sel.value === '1';
        saveCfg();
        applySerpFeatures();
        applyCopyFreedom();
        rescoreAgg();
        if (key === 'railOn' || key === 'autoPager') initPagerRail();
        if (key === 'railOn' && !cfg.railOn) removeRail();
        if (key === 'userCssOn') applyUserCss();
        if (key === 'pagerAll') {
          if (cfg.pagerAll) initAutoPager();
          else if (!serp) {
            pagerDetach();
            pagerState.started = false;
            removeRail();
          }
          initPagerRail();
        }
      });
      toggleRefs[key] = sel;
      return row(labelText, hint, sel);
    }

    var themeSel = el('select', { class: 'mes-sel' }, [
      el('option', { value: 'none', text: '关闭' }),
      el('option', { value: 'dark', text: '暗黑模式' }),
      el('option', { value: 'warm', text: '暗黑护眼（暖色）' }),
      el('option', { value: 'light', text: '浅色模式' })
    ]);
    themeSel.value = cfg.theme;
    themeSel.addEventListener('change', function () {
      cfg.theme = themeSel.value;
      saveCfg();
      applyTheme();
    });

    var panelThemeSel = el('select', { class: 'mes-sel' }, [
      el('option', { value: 'dark', text: '深色' }),
      el('option', { value: 'light', text: '浅色' })
    ]);
    panelThemeSel.value = cfg.panelTheme;
    panelThemeSel.addEventListener('change', function () {
      cfg.panelTheme = panelThemeSel.value;
      saveCfg();
      applyPanelTheme();
      if (themeBtn) themeBtn.classList.toggle('on', cfg.panelTheme === 'light');
    });

    var colsSel = el('select', { class: 'mes-sel' }, [
      el('option', { value: '1', text: '1 列' }),
      el('option', { value: '2', text: '2 列' }),
      el('option', { value: '3', text: '3 列' })
    ]);
    colsSel.value = String(clampCols(cfg.cols));
    colsSel.addEventListener('change', function () {
      cfg.cols = clampCols(colsSel.value);
      saveCfg();
      applyCols();
    });

    var serpColsSel = el('select', { class: 'mes-sel' }, [
      el('option', { value: '0', text: '关闭' }),
      el('option', { value: '2', text: '2 列' }),
      el('option', { value: '3', text: '3 列' })
    ]);
    serpColsSel.value = String(clampSerpCols(cfg.serpCols));
    serpColsSel.addEventListener('change', function () {
      cfg.serpCols = clampSerpCols(serpColsSel.value);
      saveCfg();
      applySerpCols();
    });

    var riskInput = el('input', {
      class: 'mes-input mes-url-in',
      type: 'text',
      placeholder: 'evil.com, *.bad.top',
      spellcheck: 'false'
    });
    riskInput.value = (cfg.riskDomains || []).join(', ');
    riskInput.addEventListener('change', function () {
      cfg.riskDomains = parseDomainInput(riskInput.value);
      riskInput.value = cfg.riskDomains.join(', ');
      saveCfg();
      applySerpFeatures();
    });

    var allowInput = el('input', {
      class: 'mes-input mes-url-in',
      type: 'text',
      placeholder: 'trusted.xyz',
      spellcheck: 'false'
    });
    allowInput.value = (cfg.riskAllow || []).join(', ');
    allowInput.addEventListener('change', function () {
      cfg.riskAllow = parseDomainInput(allowInput.value);
      allowInput.value = cfg.riskAllow.join(', ');
      saveCfg();
      applySerpFeatures();
    });

    /* ---------------- 站点黑白名单（决定脚本在哪些站点运行） ---------------- */
    var siteWlArea = el('textarea', {
      class: 'mes-input mes-site-list',
      rows: '3',
      spellcheck: 'false',
      placeholder: 'www.baidu.com\n*.zhihu.com'
    });
    siteWlArea.value = (cfg.siteWl || []).join('\n');
    siteWlArea.addEventListener('change', function () {
      cfg.siteWl = parseSiteInput(siteWlArea.value);
      siteWlArea.value = cfg.siteWl.join('\n');
      saveCfg();
      siteStatRefresh();
    });

    var siteBlArea = el('textarea', {
      class: 'mes-input mes-site-list',
      rows: '3',
      spellcheck: 'false',
      placeholder: 'example.com\n*.ads-site.net'
    });
    siteBlArea.value = (cfg.siteBl || []).join('\n');
    siteBlArea.addEventListener('change', function () {
      cfg.siteBl = parseSiteInput(siteBlArea.value);
      siteBlArea.value = cfg.siteBl.join('\n');
      saveCfg();
      siteStatRefresh();
    });

    var siteStat = el('div', { class: 'mes-site-state' });
    var siteBtnWl = el('button', { class: 'mes-btn', type: 'button', text: L('加入白名单', 'Allowlist', 'Liste blanche') });
    var siteBtnBl = el('button', { class: 'mes-btn', type: 'button', text: L('加入黑名单', 'Blocklist', 'Liste noire') });
    var siteBtnDel = el('button', { class: 'mes-btn', type: 'button', text: L('移出名单', 'Remove', 'Retirer') });

    function siteStatRefresh() {
      siteStat.textContent = '';
      var st = siteListState();
      siteStat.appendChild(el('b', { text: siteHost() || L('未知站点', 'unknown host', 'hôte inconnu') }));
      siteStat.appendChild(el('span', {
        text: ' · ' + (st === 'wl' ? L('白名单 · 强制运行', 'allowlist · forced on', 'liste blanche · forcé')
          : st === 'bl' ? L('黑名单 · 增强已停用', 'blocklist · enhancements off', 'liste noire · améliorations coupées')
            : L('未列入 · 按默认规则', 'not listed · default rules', 'non listé · règles par défaut')) +
          ' · ' + L('白名单 ', 'allowlisted ', 'blanche ') + (cfg.siteWl || []).length +
          ' / ' + L('黑名单 ', 'blocklisted ', 'noire ') + (cfg.siteBl || []).length
      }));
      siteBtnDel.style.display = st ? '' : 'none';
    }

    function sitePick(which) {
      var before = siteListState();
      siteToggle(which);
      siteStatRefresh();
      var after = siteListState();
      // 当前页的生效状态变了才刷新，否则只更新面板
      if (before !== after) setTimeout(function () { try { location.reload(); } catch (e) {} }, 700);
    }
    siteBtnWl.addEventListener('click', function () { sitePick('wl'); });
    siteBtnBl.addEventListener('click', function () { sitePick('bl'); });
    siteBtnDel.addEventListener('click', function () { sitePick(''); });
    siteStatRefresh();

    /* 名单列表太长：做成点标题展开的折叠区（默认收起，记住上次状态） */
    function siteFoldWrap(children) {
      var opened = false;
      try { opened = GM_getValue('mes_site_fold', false) === true; } catch (e) {}
      var arrow = el('span', { class: 'mes-fold-arw', text: opened ? '\u25be' : '\u25b8' });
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
        arrow.textContent = open ? '\u25be' : '\u25b8';
      };
      apply(opened);
      head.addEventListener('click', function () {
        var nx = body.style.display === 'none';
        countText();
        apply(nx);
        try { GM_setValue('mes_site_fold', nx); } catch (e) {}
      });
      return el('div', { class: 'mes-fold' }, [head, body]);
    }

    var kwInput = el('input', {
      class: 'mes-input mes-url-in',
      type: 'text',
      placeholder: '扫码, 广告',
      spellcheck: 'false'
    });
    kwInput.value = (cfg.keywordFilter || []).join(', ');
    kwInput.addEventListener('change', function () {
      cfg.keywordFilter = parseWordInput(kwInput.value);
      kwInput.value = cfg.keywordFilter.join(', ');
      saveCfg();
      applySerpFeatures();
    });

    var hlColor = el('input', {
      class: 'mes-color',
      type: 'color',
      title: '关键词高亮颜色'
    });
    hlColor.value = /^#[0-9a-f]{6}$/i.test(cfg.hlColor || '') ? cfg.hlColor : DEFAULTS.hlColor;
    var hlReset = el('button', { class: 'mes-btn mes-btn-mini', type: 'button', text: '默认' });
    hlColor.addEventListener('input', function () {
      cfg.hlColor = hlColor.value;
      saveCfg();
      applyHlColor();
      if (cfg.highlight) applySerpFeatures(true);
    });
    hlReset.addEventListener('click', function () {
      cfg.hlColor = DEFAULTS.hlColor;
      cfg.blkColor = DEFAULTS.blkColor || '#e0857d';
      hlColor.value = cfg.hlColor;
      try { blkColor.value = /^#[0-9a-f]{6}$/i.test(cfg.blkColor||'') ? cfg.blkColor : (DEFAULTS.blkColor||'#e0857d'); } catch(e) {}
      saveCfg();
      applyHlColor();
      if (cfg.highlight) applySerpFeatures(true);
    });
    var hlPick = el('div', { class: 'mes-hl-pick' }, [hlColor, hlReset]);

    var blkColor = el('input', {
      type: 'color',
      id: 'mes-blk-color',
      title: L('拉黑本站按钮颜色', 'Block-site button color')
    });
    blkColor.value = /^#[0-9a-f]{6}$/i.test(cfg.blkColor || '') ? cfg.blkColor : (DEFAULTS.blkColor || '#e0857d');
    blkColor.addEventListener('input', function () {
      cfg.blkColor = blkColor.value;
      saveCfg();
      applyBlkColor();
    });
    var blkReset = el('button', { type: 'button', class: 'mes-btn', text: L('重置', 'Reset'), title: L('恢复默认拉黑色', 'Reset block color') });
    blkReset.addEventListener('click', function () {
      cfg.blkColor = DEFAULTS.blkColor || '#e0857d';
      blkColor.value = cfg.blkColor;
      saveCfg();
      applyBlkColor();
    });
    var blkPick = el('div', { class: 'mes-hl-pick' }, [blkColor, blkReset]);


    var blkRulesInput = el('textarea', {
      class: 'mes-input',
      rows: '4',
      spellcheck: 'false',
      placeholder: '*://*.example.com/*\n/^https?:\\/\\/ads\\./'
    });
    blkRulesInput.value = cfg.blockRules || '';
    var blkNote = el('div', { class: 'mes-note' });

    var subsInput = el('textarea', {
      class: 'mes-input',
      rows: '3',
      spellcheck: 'false',
      placeholder: 'https://example.com/ublacklist.txt'
    });
    subsInput.value = (cfg.blockSubs || []).map(function (s) {
      return s.url;
    }).join('\n');

    function syncBlkNote() {
      var c = ensureCompiled();
      var onSubs = (cfg.blockSubs || []).filter(function (s) {
        return s.on !== false;
      }).length;
      var extra = '';
      if (c.bad) extra += T(' · 跳过 {n} 条不支持的规则', { n: c.bad });
      if (c.truncated) extra += T(' · 超过上限仅取 {n} 条', { n: MAX_RULES });
      blkNote.textContent = T('规则 {a} 条（订阅 {b} 个）· 本页已折叠 {c} 条结果',
        { a: c.list.length, b: onSubs, c: blkNodes.length }) + extra;
    }

    blkRulesInput.addEventListener('change', function () {
      cfg.blockRules = blkRulesInput.value;
      saveCfg();
      applySerpFeatures();
      syncBlkNote();
      rescoreAgg();
    });

    subsInput.addEventListener('change', function () {
      var prev = {};
      (cfg.blockSubs || []).forEach(function (s) {
        prev[s.url] = s;
      });
      var urls = String(subsInput.value || '').split(/\r?\n/).map(function (u) {
        return u.trim();
      }).filter(function (u) {
        return /^https?:\/\//i.test(u);
      });
      var seen = {};
      cfg.blockSubs = urls.filter(function (u) {
        if (seen[u]) return false;
        seen[u] = 1;
        return true;
      }).slice(0, 20).map(function (u) {
        return { url: u, on: prev[u] ? prev[u].on !== false : true };
      });
      subsInput.value = cfg.blockSubs.map(function (s) {
        return s.url;
      }).join('\n');
      saveCfg();
      refreshBlockSubs(true, function () {
        syncBlkNote();
        rescoreAgg();
      });
      syncBlkNote();
    });

    var blkRefresh = el('button', { class: 'mes-btn', type: 'button', text: '更新订阅' });
    blkRefresh.addEventListener('click', function () {
      blkRefresh.disabled = true;
      refreshBlockSubs(true, function () {
        blkRefresh.disabled = false;
        syncBlkNote();
        rescoreAgg();
      });
    });
    syncBlkNote();

    // 配置同步：本地导入导出 + 自建云端（WebDAV 之类支持 PUT/GET 的地址）
    var exportArea = el('textarea', {
      class: 'mes-input',
      rows: '5',
      spellcheck: 'false',
      placeholder: '粘贴配置 JSON…'
    });
    var btnExport = el('button', { class: 'mes-btn mes-btn-mini', type: 'button', text: '导出配置' });
    var btnDownload = el('button', { class: 'mes-btn mes-btn-mini', type: 'button', text: '下载' });
    var btnImport = el('button', { class: 'mes-btn mes-btn-mini', type: 'button', text: '导入这段' });
    var filePick = el('input', { class: 'mes-file', type: 'file', accept: '.json,application/json' });

    var syncUrl = el('input', {
      class: 'mes-input mes-url-in',
      type: 'text',
      placeholder: 'https://dav.example.com/mes/config.json',
      spellcheck: 'false'
    });
    syncUrl.value = cfg.syncUrl || '';
    var syncUser = el('input', { class: 'mes-input', type: 'text', placeholder: '用户名', spellcheck: 'false' });
    syncUser.value = cfg.syncUser || '';
    var syncPass = el('input', { class: 'mes-input', type: 'password', placeholder: '口令' });
    syncPass.value = cfg.syncPass || '';
    var btnUp = el('button', { class: 'mes-btn mes-btn-mini', type: 'button', text: '上传到云' });
    var btnDown = el('button', { class: 'mes-btn mes-btn-mini', type: 'button', text: '从云恢复' });
    var btnDiag = el('button', { class: 'mes-btn mes-btn-mini', type: 'button', text: '诊断' });
    var syncNote = el('div', { class: 'mes-note', style: 'white-space:pre-line' });

    [syncUrl, syncUser, syncPass].forEach(function (inp) {
      inp.addEventListener('change', function () {
        cfg.syncUrl = syncUrl.value.trim();
        cfg.syncUser = syncUser.value.trim();
        cfg.syncPass = syncPass.value;
        saveCfg();
      });
    });

    btnExport.addEventListener('click', function () {
      var text = exportConfigText();
      exportArea.value = text;
      toast(copyText(text) ? L('已复制到剪贴板', 'Copied') : L('已生成配置，可手动复制', 'Config generated'));
      try {
        exportArea.focus();
        exportArea.select();
      } catch (e) {
        /* 忽略 */
      }
    });

    btnDownload.addEventListener('click', function () {
      var ok = downloadText('multi-engine-search-config.json', exportConfigText());
      toast(ok ? L('已下载配置文件', 'Config file downloaded') : L('当前环境不支持下载', 'Download unavailable'));
    });

    btnImport.addEventListener('click', function () {
      var txt = String(exportArea.value || '').trim();
      if (!txt) {
        toast(L('请先粘贴配置 JSON', 'Paste config JSON first'));
        return;
      }
      var err = importConfigText(txt);
      toast(err || L('配置已导入，面板已刷新', 'Config imported'));
    });

    filePick.addEventListener('change', function () {
      var f = filePick.files && filePick.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        var err = importConfigText(String(fr.result || ''));
        toast(err || L('配置已导入，面板已刷新', 'Config imported'));
      };
      fr.onerror = function () {
        toast(L('读取文件失败', 'Failed to read file'));
      };
      fr.readAsText(f);
      filePick.value = '';
    });

    function cloudHeaders() {
      var h = { 'Content-Type': 'application/json; charset=utf-8' };
      if (cfg.syncUser) h.Authorization = 'Basic ' + b64(cfg.syncUser + ':' + cfg.syncPass);
      return h;
    }
    /* ---- 云存储诊断：地址 → 目录 → 写入 → 读回 → 清理 ---- */
    function cloudBrief(s) {
      s = String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      return s.length > 90 ? s.slice(0, 90) + '…' : s;
    }
    function cloudFailText(r) {
      if (!r) return '';
      if (r.err) return r.err;
      return (r.status ? 'HTTP ' + r.status : '') + (r.data ? ' · ' + cloudBrief(r.data) : '');
    }
    function cloudEncUrl(u) {
      u = String(u || '').trim();
      if (!/[^\x00-\x7F]/.test(u)) return u;
      try { return encodeURI(u); } catch (e) { return u; }
    }
    function cloudParentUrl(u) {
      var s = String(u || '').split('?')[0];
      var k = s.lastIndexOf('/');
      return k > 7 ? s.slice(0, k + 1) : '';
    }
    function cloudStatusWord(c) {
      if (c === 200 || c === 201 || c === 204 || c === 207 || c === 301 || c === 405) return 'ok';
      if (c === 401) return 'auth-fail';
      if (c === 403) return 'no-permission';
      if (c === 404) return 'missing';
      if (c === 409) return 'conflict';
      return '';
    }

    /* ---- 多套云端配置：配置 1/2/3 一键切换（各自独立保存，切换后写回主存储）---- */
    (function () {
      var K = 'mes_cloud_slots';
      var g = function () {
        try { if (typeof GM_getValue === 'function') { var v = GM_getValue(K, null); if (v) return typeof v === 'string' ? v : JSON.stringify(v); } } catch (e) {}
        try { return localStorage.getItem(K); } catch (e) { return null; }
      };
      var s = function (v) {
        try { if (typeof GM_setValue === 'function') GM_setValue(K, v); } catch (e) {}
        try { localStorage.setItem(K, v); } catch (e) {}
      };
      var norm = function (o) {
        o = o || {};
        var arr = Array.isArray(o.slots) ? o.slots.slice(0, 3) : [];
        while (arr.length < 3) arr.push({ url: '', user: '', pass: '' });
        var a = (typeof o.active === 'number' && o.active >= 0 && o.active < 3) ? o.active : 0;
        return { active: a, slots: arr };
      };
      var read = function () { try { return norm(JSON.parse(g() || 'null')); } catch (e) { return norm(null); } };
      var U = syncUrl, UN = syncUser, PW = syncPass;
      if (!U) return;
      var grab = function () { return { url: (U.value || '').trim(), user: UN ? UN.value.trim() : '', pass: PW ? PW.value : '' }; };
      var apply = function (c) {
        c = c || {};
        U.value = c.url || '';
        if (UN) UN.value = c.user || '';
        if (PW) PW.value = c.pass || '';
      };
      var st = read();
      var sel = document.createElement('select');
      sel.title = '云端配置';
      sel.style.cssText = 'margin:0 0 6px;padding:4px 8px;border-radius:6px;font-size:12px;background:rgba(127,127,127,.18);color:inherit;border:1px solid rgba(127,127,127,.35)';
      for (var i = 0; i < 3; i++) {
        var op = document.createElement('option');
        op.value = String(i);
        op.textContent = '配置 ' + (i + 1);
        sel.appendChild(op);
      }
      sel.value = String(st.active);
      if (U.parentNode) U.parentNode.insertBefore(sel, U);
      var cur = grab();
      if (cur.url && !st.slots[st.active].url) { st.slots[st.active] = cur; s(JSON.stringify(st)); }
      sel.addEventListener('change', function () {
        var to = Number(sel.value) || 0;
        var o = read();
        o.slots[o.active] = grab();
        o.active = to;
        s(JSON.stringify(o));
        apply(o.slots[to]);
        try { cfg.syncUrl = (syncUrl.value || '').trim(); cfg.syncUser = (syncUser.value || '').trim(); cfg.syncPass = syncPass.value || ''; saveCfg(); } catch (e) {}
        try { toast('已切换到配置 ' + (to + 1)); } catch (e) {}
      });
      [U, UN, PW].forEach(function (el) {
        if (!el) return;
        el.addEventListener('change', function () {
          var o = read();
          o.slots[o.active] = grab();
          s(JSON.stringify(o));
        });
      });
    })();
    btnUp.addEventListener('click', function () {
      var url = String(syncUrl.value || '').trim();
      if (!/^https?:\/\//i.test(url)) {
        toast(L('请先填写同步地址', 'Fill in the sync URL first'));
        return;
      }
      cfg.syncUrl = url;
      saveCfg();
      btnUp.disabled = true;
      syncNote.textContent = L('正在上传…', 'Uploading…');
      httpReq({ method: 'PUT', url: cloudEncUrl(url), headers: cloudHeaders(), data: exportConfigText() }).then(function (r) {
        btnUp.disabled = false;
        if (r.ok) {
          syncNote.textContent = L('已上传 ', 'Uploaded ') + new Date().toLocaleTimeString();
          toast(L('上传成功', 'Uploaded'));
        } else {
          syncNote.textContent = L('上传失败：', 'Upload failed: ') + cloudFailText(r);
          toast(L('上传失败', 'Upload failed'));
        }
      });
    });

    btnDown.addEventListener('click', function () {
      var url = String(syncUrl.value || '').trim();
      if (!/^https?:\/\//i.test(url)) {
        toast(L('请先填写同步地址', 'Fill in the sync URL first'));
        return;
      }
      cfg.syncUrl = url;
      saveCfg();
      btnDown.disabled = true;
      syncNote.textContent = L('正在读取云端配置…', 'Loading from cloud…');
      var bust = cloudEncUrl(url) + (url.indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now();
      httpReq({ method: 'GET', url: bust, headers: cloudHeaders() }).then(function (r) {
        btnDown.disabled = false;
        if (!r.ok) {
          syncNote.textContent = L('读取失败：', 'Load failed: ') + cloudFailText(r);
          toast(L('读取失败', 'Load failed'));
          return;
        }
        var err = importConfigText(r.data);
        if (err) {
          syncNote.textContent = err;
          toast(err);
          return;
        }
        toast(L('已从云端恢复配置', 'Restored from cloud'));
      });
    });

    btnDiag.addEventListener('click', function () {
      var url = String(syncUrl.value || '').trim();
      if (!/^https?:\/\//i.test(url)) {
        toast(L('请先填写同步地址', 'Fill in the sync URL first'));
        return;
      }
      cfg.syncUrl = url;
      saveCfg();
      var base = cloudEncUrl(url);
      var dir = cloudParentUrl(base);
      var lines = [];
      var render = function () { syncNote.textContent = lines.join('\n'); };
      var done = function (ok) {
        lines.push(ok ? '✓ 诊断通过，可以点「上传到云」' : '✗ 诊断未通过，先按上面第一条错误处理');
        render();
        btnDiag.disabled = false;
        btnUp.disabled = false;
        btnDown.disabled = false;
      };
      btnDiag.disabled = true;
      btnUp.disabled = true;
      btnDown.disabled = true;
      lines.push('诊断中…');
      lines.push('① URL  ' + base);
      if (!dir) {
        lines.push('② 地址末尾看不到目录层级');
        done(false);
        return;
      }
      render();
      var probe = '';
      httpReq({ method: 'PROPFIND', url: dir, headers: Object.assign({ Depth: '0' }, cloudHeaders()) })
        .then(function (r) {
          lines.push('② DIR  ' + dir + '  ' + (r.status || r.err) + ' ' + cloudStatusWord(r.status) + (r.data ? '  ' + cloudBrief(r.data) : ''));
          render();
          if (r.ok || r.status === 405) return true;
          if (r.status === 400 || r.status === 404 || r.status === 409) {
            return httpReq({ method: 'MKCOL', url: dir, headers: cloudHeaders() }).then(function (r2) {
              lines.push('② MKCOL  ' + (r2.status || r2.err) + ' ' + cloudStatusWord(r2.status));
              render();
              return true;   // 目录确认没成功也不阻断，交给 ③ PUT 定论
            });
          }
          lines.push('② 目录探测不通（' + (r.err || '脚本管理器没放行这个请求') + '），不阻断，直接测写入');
          render();
          return true;   // 目录探测只作参考，能不能写由 ③ PUT 定论
        })
        .then(function (dirOk) {
          if (!dirOk) { done(false); return null; }
          probe = dir + '__diag-' + Date.now() + '.json';
          return httpReq({ method: 'PUT', url: probe, headers: cloudHeaders(), data: JSON.stringify({ app: 'diag', at: Date.now() }) })
            .then(function (r) {
              lines.push('③ PUT  ' + probe.split('/').pop() + '  ' + (r.status || r.err) + ' ' + cloudStatusWord(r.status) + (r.data ? '  ' + cloudBrief(r.data) : ''));
              render();
              if (!r.ok) { done(false); return null; }
              return httpReq({ method: 'GET', url: probe + '?t=' + Date.now(), headers: cloudHeaders() }).then(function (r2) {
                var same = r2.ok && String(r2.data || '').indexOf('"diag"') >= 0;
                lines.push('④ GET  ' + (r2.status || r2.err) + '  ' + (same ? 'match' : 'mismatch'));
                render();
                return httpReq({ method: 'DELETE', url: probe, headers: cloudHeaders() }).then(function (r3) {
                  lines.push('⑤ DEL  ' + (r3.status || r3.err) + ' ' + cloudStatusWord(r3.status));
                  render();
                  done(same);
                  return null;
                });
              });
            });
        })
        .catch(function (e) { lines.push('× ' + (e && e.message)); done(false); });
    });

    var syncBtns = el('div', { class: 'mes-btnrow' }, [btnExport, btnDownload, btnImport, filePick]);
    var cloudBtns = el('div', { class: 'mes-btnrow' }, [btnUp, btnDown, btnDiag]);
    var cloudBox = el('div', { class: 'mes-cloud' }, [
      syncUrl,
      el('div', { class: 'mes-btnrow' }, [syncUser, syncPass])
    ]);

    var reset = el('button', { class: 'mes-btn', type: 'button', text: '恢复默认' });
    reset.addEventListener('click', function () {
      var prevLang = CUR_LANG;
      cfg.enabled = true;
      cfg.active = DEFAULTS.active.slice();
      cfg.openMode = DEFAULTS.openMode;
      cfg.showFab = DEFAULTS.showFab;
      cfg.hotkeyOn = DEFAULTS.hotkeyOn;
      cfg.hotkey = DEFAULTS.hotkey;
      cfg.aggLimit = DEFAULTS.aggLimit;
      cfg.adsFilter = DEFAULTS.adsFilter;
      cfg.highlight = DEFAULTS.highlight;
      cfg.hlColor = DEFAULTS.hlColor;
      cfg.unredirect = DEFAULTS.unredirect;
      cfg.clean = DEFAULTS.clean;
      cfg.theme = DEFAULTS.theme;
      cfg.panelTheme = DEFAULTS.panelTheme;
      cfg.panelLock = DEFAULTS.panelLock;
      cfg.panelOn = DEFAULTS.panelOn;
      cfg.userCssOn = DEFAULTS.userCssOn;
      cfg.userCss = DEFAULTS.userCss;
      cfg.panelPos = null;
      cfg.pagerAll = DEFAULTS.pagerAll;
      cfg.cols = DEFAULTS.cols;
      cfg.serpCols = DEFAULTS.serpCols;
      cfg.riskFilter = DEFAULTS.riskFilter;
      cfg.riskDomains = [];
      cfg.riskAllow = [];
      cfg.freeCopy = DEFAULTS.freeCopy;
      cfg.lang = DEFAULTS.lang;
      setLang(DEFAULTS.lang);   // 一并写回 mes-lang，下面的判断才不会错位
      cfg.favicon = DEFAULTS.favicon;
      cfg.counter = DEFAULTS.counter;
      cfg.keywordFilterOn = DEFAULTS.keywordFilterOn;
      cfg.keywordFilter = [];
      cfg.blockOn = DEFAULTS.blockOn;
      cfg.blockRules = '';
      cfg.blockSubs = [];
      cfg.subsWifiOnly = DEFAULTS.subsWifiOnly;
      cfg.autoPager = DEFAULTS.autoPager;
      cfg.railOn = DEFAULTS.railOn;
      cfg.aggGroup = DEFAULTS.aggGroup;
      cfg.directJump = DEFAULTS.directJump;
      saveCfg();
      openMode.value = cfg.openMode;
      showFab.value = cfg.showFab;
      hotkeyOn.value = cfg.hotkeyOn ? '1' : '0';
      keyInput.value = cfg.hotkey;
      limit.value = String(cfg.aggLimit);
      toggleRefs.adsFilter.value = cfg.adsFilter ? '1' : '0';
      toggleRefs.highlight.value = cfg.highlight ? '1' : '0';
      toggleRefs.unredirect.value = cfg.unredirect ? '1' : '0';
      toggleRefs.clean.value = cfg.clean ? '1' : '0';
      toggleRefs.riskFilter.value = cfg.riskFilter ? '1' : '0';
      toggleRefs.freeCopy.value = cfg.freeCopy ? '1' : '0';
      toggleRefs.favicon.value = cfg.favicon ? '1' : '0';
      toggleRefs.counter.value = cfg.counter ? '1' : '0';
      toggleRefs.keywordFilterOn.value = cfg.keywordFilterOn ? '1' : '0';
      toggleRefs.blockOn.value = cfg.blockOn ? '1' : '0';
      toggleRefs.autoPager.value = cfg.autoPager ? '1' : '0';
      toggleRefs.railOn.value = cfg.railOn ? '1' : '0';
      toggleRefs.aggGroup.value = cfg.aggGroup ? '1' : '0';
      if (toggleRefs.pagerAll) toggleRefs.pagerAll.value = cfg.pagerAll ? '1' : '0';
      toggleRefs.directJump.value = cfg.directJump ? '1' : '0';
      themeSel.value = cfg.theme;
      hlColor.value = cfg.hlColor;
      applyHlColor();
      if (panelThemeSel) panelThemeSel.value = cfg.panelTheme;
      setPanelLock(cfg.panelLock);
      applyPanelPos();
      langSel.value = CUR_LANG;
      masterSel.value = cfg.enabled ? '1' : '0';
      colsSel.value = String(clampCols(cfg.cols));
      serpColsSel.value = String(clampSerpCols(cfg.serpCols));
      riskInput.value = '';
      allowInput.value = '';
      kwInput.value = '';
      blkRulesInput.value = '';
      subsInput.value = '';
      if (toggleRefs.subsWifiOnly) toggleRefs.subsWifiOnly.value = cfg.subsWifiOnly ? '1' : '0';
      syncBlkNote();
      rescoreAgg();
      buildChips();
      syncHotkeyUi();
      applyFab();
      applySerpFeatures();
      applyTheme();
      applyCols();
      applySerpCols();
      applyCopyFreedom();
      initPagerRail();
      setStatus(statusLine());
      if (prevLang !== CUR_LANG) rebuildUI();
    });

    // 自定义引擎
    var cName = el('input', { class: 'mes-input mes-name', type: 'text', placeholder: '名称', spellcheck: 'false' });
    var cUrl = el('input', { class: 'mes-input mes-url-in', type: 'text', placeholder: 'https://example.com/search?q={q}', spellcheck: 'false' });
    var cAdd = el('button', { class: 'mes-btn', type: 'button', text: '添加' });
    var formHint = el('div', { class: 'mes-note' });
    var customList = el('div', { class: 'mes-clist' });

    cAdd.addEventListener('click', function () {
      var label = cName.value.trim();
      var tpl = cUrl.value.trim();
      if (!label) {
        formHint.textContent = L('请填写引擎名称', 'Enter a name');
        formHint.className = 'mes-note err';
        return;
      }
      if (!/^https?:\/\//i.test(tpl) || !/\{q\}|%s/.test(tpl)) {
        formHint.textContent = L('地址需以 http(s):// 开头，并用 {q} 或 %s 作关键词占位',
          'URL must start with http(s):// and contain {q} or %s');
        formHint.className = 'mes-note err';
        return;
      }
      try {
        new URL(applyTemplate(tpl, 'test'));
      } catch (e) {
        formHint.textContent = L('地址格式不正确', 'Invalid URL');
        formHint.className = 'mes-note err';
        return;
      }
      var id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
      cfg.custom.push({
        id: id,
        label: label.slice(0, 16),
        template: tpl,
        color: CUSTOM_COLORS[cfg.custom.length % CUSTOM_COLORS.length]
      });
      cfg.active.push(id);
      saveCfg();
      cName.value = '';
      cUrl.value = '';
      formHint.textContent = T('已添加「{n}」', { n: label.slice(0, 16) });
      formHint.className = 'mes-note';
      renderCustomList();
      buildChips();
      setStatus(statusLine());
    });

    var userCssArea = el('textarea', {
      class: 'mes-input mes-css',
      id: 'mes-user-css-input',
      rows: '5',
      placeholder: 'body{background:#f7f8fb}\n#side{display:none}'
    });
    userCssArea.value = cfg.userCss || '';
    var userCssApply = el('button', { class: 'mes-btn', type: 'button', text: '应用' });
    var userCssClear = el('button', { class: 'mes-btn', type: 'button', text: '清空' });
    userCssApply.addEventListener('click', function () {
      cfg.userCss = userCssArea.value;
      cfg.userCssOn = true;
      saveCfg();
      applyUserCss();
      syncCssUi();
      toast(L('已应用 CSS', 'CSS applied'));
    });
    userCssClear.addEventListener('click', function () {
      userCssArea.value = '';
      cfg.userCss = '';
      saveCfg();
      applyUserCss();
      toast(L('已清空 CSS', 'CSS cleared'));
    });

    var cssToggle = toggleRow('自定义 CSS', '关掉后已保存的样式不再注入，随时可再开', 'userCssOn');

    function syncCssUi() {
      if (cssToggle) cssToggle.value = cfg.userCssOn ? '1' : '0';
      if (userCssArea) userCssArea.value = cfg.userCss || '';
    }

    var settingsView = el('div', { class: 'mes-view mes-settings' }, [
      el('div', { class: 'mes-sec', text: '通用' }),
      row('脚本总开关', '关闭后悬浮按钮、面板和结果页增强全部停用，只留右下角一个恢复按钮', masterSel),
      row('语言', '界面语言，默认中文', langSel),
      row('打开方式', '并行搜索时各引擎打开的位置', openMode),
      row('悬浮按钮', '页面右下角的“多引擎”按钮', showFab),
      row('快捷键开关', '关闭后只用悬浮按钮', hotkeyOn),
      row('快捷键组合', '点一下后按组合键即可改写', keyInput),
      row('聚合条数', '每个引擎最多取多少条', limit),
      row('恢复默认', '重置设置（保留自定义引擎）', reset),
      el('div', { class: 'mes-sec', text: L('站点黑白名单', 'Site allow / block list', 'Listes de sites') }),
      siteFoldWrap([
      el('div', { class: 'mes-row' }, [
        el('div', { class: 'mes-row-t', text: L('当前站点', 'Current site', 'Site actuel') }, el('small', {
          text: L('白名单=强制运行（登录页/敏感站点闸门也跳过）；黑名单=页面增强全停，只留菜单入口',
            'Allowlist forces the script here (login & sensitive gates skipped); blocklist turns every page enhancement off, menu entries stay',
            'Liste blanche : exécution forcée (portails de connexion ignorés) ; liste noire : améliorations coupées, menu conservé')
        })),
        el('div', { class: 'mes-blk' }, [
          siteStat,
          el('div', { class: 'mes-btnrow' }, [siteBtnWl, siteBtnBl, siteBtnDel])
        ])
      ]),
      el('div', { class: 'mes-row' }, [
        el('div', { class: 'mes-row-t', text: L('白名单', 'Allowlist', 'Liste blanche') }, el('small', {
          text: L('逗号或换行分隔，支持子域与 *. 写法；命中的站点无论是否有登录框都运行',
            'Comma or newline separated, subdomains and *. supported; listed sites always run',
            'Séparés par virgule ou retour à la ligne, sous-domaines et *. acceptés')
        })),
        el('div', { class: 'mes-blk' }, [siteWlArea])
      ]),
      el('div', { class: 'mes-row' }, [
        el('div', { class: 'mes-row-t', text: L('黑名单', 'Blocklist', 'Liste noire') }, el('small', {
          text: L('命中的站点不做任何页面增强，悬浮按钮隐藏；快捷键与脚本菜单仍可唤起面板移出',
            'Listed sites get no page enhancement and the floating button hides; hotkey and script menu still open the panel',
            'Aucune amélioration, bouton flottant masqué ; raccourci et menu ouvrent encore le panneau')
        })),
        el('div', { class: 'mes-blk' }, [siteBlArea])
      ])
      ]),
      el('div', { class: 'mes-sec', text: '外观' }),
      row('页面主题', '暗黑/暖色/浅色，仅作用于搜索结果页', themeSel),
      row('面板主题', '多引擎面板的深浅配色，标题栏 ◐ 也能切', panelThemeSel),
      row('结果列数', '聚合结果每行显示几列（窄屏自动单列）', colsSel),
      row('结果页列数', '把搜索结果列表改成多列（窄屏自动单列）', serpColsSel),
      el('div', { class: 'mes-sec', text: '页面美化' }),
      cssToggle,
      el('div', { class: 'mes-row mes-row-col' }, [
        el('div', { class: 'mes-row-t', text: '页面 CSS' }, el('small', {
          text: '给浏览的页面加点自己的样式，留空即不生效；只作用于网页，不影响面板本身'
        })),
        el('div', { class: 'mes-blk' }, [
          userCssArea,
          el('div', { class: 'mes-btnrow' }, [userCssApply, userCssClear])
        ])
      ]),
      el('div', { class: 'mes-sec', text: '结果页增强' }),
      toggleRow('隐藏搜索广告', '按引擎屏蔽推广与广告块', 'adsFilter'),
      toggleRow('关键词高亮', '在结果标题和摘要里标出搜索词', 'highlight'),
      row('关键词高亮颜色', '高亮底色，点右侧色块自选', hlPick),
      row('拉黑本站颜色', '搜索结果与聚合里「拉黑本站」按钮的主色', blkPick),
      toggleRow('还原跳转链接', 'Google/Bing/百度等跳转还原为真实地址', 'unredirect'),
      toggleRow('清爽模式', '去掉链接下划线，悬停才显示', 'clean'),
      /* 拉黑色设置行在下方 blockColorRow */
      toggleRow('危险域名拦截', '隐藏可疑结果，顶部提示条可展开', 'riskFilter'),
      row('自定义黑名单', '逗号分隔，支持子域与 *. 写法', riskInput),
      row('白名单放行', '命中的域名不拦截', allowInput),
      toggleRow('网站图标', '在每条结果前显示网站图标', 'favicon'),
      toggleRow('结果编号', '给结果加序号，翻页后自动续号', 'counter'),
      toggleRow('关键词过滤', '标题或摘要命中屏蔽词时隐藏', 'keywordFilterOn'),
      row('屏蔽词', '逗号分隔，命中标题或摘要即隐藏', kwInput),
      toggleRow('结果屏蔽（uBlacklist 规则）', '按 uBlacklist 兼容规则折叠命中的结果', 'blockOn'),
      el('div', { class: 'mes-row' }, [
        el('div', { class: 'mes-row-t', text: '屏蔽规则' }, el('small', { text: '每行一条：*://*.站点/* 或 /正则/ 或裸域名' })),
        el('div', { class: 'mes-blk' }, [blkRulesInput, blkNote])
      ]),
      IS_MOBILE ? toggleRow('仅 WiFi 下更新订阅', '移动网络下不自动拉取规则，手动「更新订阅」仍可强制刷新', 'subsWifiOnly') : null,
      el('div', { class: 'mes-row' }, [
        el('div', { class: 'mes-row-t', text: '订阅列表' }, el('small', { text: 'uBlacklist 订阅地址，一行一个' })),
        el('div', { class: 'mes-blk' }, [subsInput, blkRefresh])
      ]),
      el('div', { class: 'mes-sec', text: '配置同步' }),
      el('div', { class: 'mes-row mes-row-col' }, [
        el('div', { class: 'mes-row-t', text: '导出配置' }, el('small', {
          text: '导出/导入设置、订阅地址、黑名单与自定义引擎；云同步需填一个支持读取和写入的地址（如坚果云 WebDAV 的文件链接），口令只存在本机、不会写进导出的文件。'
        })),
        el('div', { class: 'mes-blk' }, [syncBtns, exportArea])
      ]),
      el('div', { class: 'mes-row mes-row-col' }, [
        el('div', { class: 'mes-row-t', text: '同步地址' }, el('small', {
          text: '填支持 PUT/GET 的地址，例如坚果云 WebDAV 的文件链接'
        })),
        el('div', { class: 'mes-blk' }, [cloudBox, cloudBtns, syncNote])
      ]),
      toggleRow('自动翻页', '滚动到底自动加载下一页', 'autoPager'),
      toggleRow('全站通用翻页', '任意带“下一页”的页面都自动续页，不只搜索页', 'pagerAll'),
      toggleRow('翻页面板', '右侧贴边翻页按钮，可暂停/上下页/回顶回底', 'railOn'),
      toggleRow('聚合结果按引擎分区', '聚合时把各引擎结果分块展示，块头标注引擎与条数', 'aggGroup'),
      el('div', { class: 'mes-sec', text: '页面工具' }),
      toggleRow('外链直达', '知乎/CSDN/掘金/微博等中继页直接跳转', 'directJump'),
      toggleRow('拦截可疑跳转', '无点击时的跨站 location/open/meta 跳转先拦下', 'protectRedirect'),
      toggleRow('防点击劫持', '大面积透明浮层自动禁用点击，保护图片与正文', 'protectHijack'),
      toggleRow('解除复制限制', '放开选中，放行复制/剪切/右键', 'freeCopy'),
      el('div', { class: 'mes-sec', text: '自定义引擎' }),
      el('div', { class: 'mes-form' }, [cName, cUrl, cAdd]),
      formHint,
      customList,
      el('div', {
        class: 'mes-note',
        text: '地址模板用 {q} 占位，例如 https://www.qwant.com/?q={q}；已内置的引擎不必重复添加。自定义引擎的聚合结果按通用规则抓取，版面复杂时可能只取到部分结果。'
      }),
      el('div', { class: 'mes-sec', text: '快捷键' }),
      el('div', { class: 'mes-keys' }, [
        keyRow(cfg.hotkey, L('打开 / 关闭面板（「快捷键开关」关掉后不生效）', 'Open / close panel (needs hotkey switch on)')),
        keyRow('Esc', L('关闭面板', 'Close panel')),
        keyRow('Alt+Shift+G', L('搜索 / 设置视图互换', 'Toggle search & settings')),
        keyRow('Alt+Shift+P', L('暂停或继续自动翻页', 'Pause / resume auto-paging')),
        keyRow('Alt+Shift+↑ / ↓', L('上一页 / 下一页', 'Previous / next page')),
        keyRow('Alt+Shift+Home / End', L('回到页面顶部 / 底部', 'Top / bottom')),
        keyRow('Alt+Shift+L', L('面板深浅主题互换', 'Toggle panel theme')),
        keyRow('Alt+Shift+0', L('面板位置复位（回右下角）', 'Reset panel position')),
        keyRow('/', L('面板内容上移（约 0.6 屏；小键盘 / 同效）', 'Scroll panel up (≈0.6 screen; numpad / works too)')),
        keyRow('*', L('面板内容下移（约 0.6 屏；小键盘 * 与 Shift+8 同效）', 'Scroll panel down (≈0.6 screen; numpad * and Shift+8 work too)')),
        keyRow('Ctrl+Alt+S', L('工具面板开关（PCP）', 'Tool panel toggle (PCP)')),
        keyRow('Enter', L('光标在搜索框里：直接搜索', 'In the query box: search')),
        keyRow('Ctrl+Enter', L('光标在搜索框里：聚合搜索', 'In the query box: aggregate search')),
        keyRow('Enter', L('光标在翻页面板页码框里：跳到该页', 'In the pager page box: jump to that page'))
      ]),
      el('div', {
        class: 'mes-note',
        text: L('Alt+Shift 的方向键 / Home / End 在输入框里打字时不触发；/ 与 * 只在面板打开且有可滚动内容时生效，焦点在输入框里时照常输入。',
          'Arrow / Home / End combos are muted while typing in a field; / and * scroll the panel only while it is open and scrollable, and type normally when a field has focus.')
      })
    ]);

    var panel = el('div', { class: 'mes-panel' }, [head, searchView, settingsView, menu]);

    root.appendChild(fab);
    root.appendChild(panel);
    document.documentElement.appendChild(host);

    ui = {
      host: host,
      root: root,
      fab: fab,
      menu: menu,
      menuBtn: menuBtn,
      syncMenu: syncMenu,
      panel: panel,
      input: input,
      chips: chips,
      chipMap: {},
      searchView: searchView,
      settingsView: settingsView,
      status: status,
      pills: pills,
      list: list,
      go: go,
      agg: agg,
      gear: gear,
      close: close,
      themeBtn: themeBtn,
      lockBtn: lockBtn,
      panelThemeSel: panelThemeSel,
      hotkeyOn: hotkeyOn,
      keyInput: keyInput,
      themeSel: themeSel,
      colsSel: colsSel,
      serpColsSel: serpColsSel,
      langSel: langSel,
      riskInput: riskInput,
      allowInput: allowInput,
      kwInput: kwInput,
      blkRulesInput: blkRulesInput,
      syncBlkNote: syncBlkNote,
      hlColor: hlColor,
      customList: customList
    };

    fab.addEventListener('click', togglePanel);
    close.addEventListener('click', closePanel);
    themeBtn.addEventListener('click', function () {
      togglePanelTheme();
    });
    lockBtn.addEventListener('click', function () {
      setPanelLock(!cfg.panelLock);
    });
    installPanelDrag(panel, head, gear, close);
    if (cfg.panelLock) panel.classList.add('mes-locked');
    gear.addEventListener('click', function () {
      toggleSettingsView();
    });

    go.addEventListener('click', function () {
      runSearch(selectedEngines(), input.value, cfg.openMode);
    });
    agg.addEventListener('click', function () {
      runAggregate(selectedEngines(), input.value);
    });

    input.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter') return;
      ev.preventDefault();
      if (ev.ctrlKey || ev.metaKey) runAggregate(selectedEngines(), input.value);
      else runSearch(selectedEngines(), input.value, cfg.openMode);
    });

    buildChips();
    renderCustomList();
    syncHotkeyUi();
    applyFab();
    applyTheme();
    applyPanelTheme();
    applyPanelPos();
    applyCols();
    applySerpCols();
    applyCopyFreedom();
    setStatus(statusLine());
    localizeDom(root);
    ui.mo = watchPanelI18n(panel);   // 面板内动态内容兜底补译
    return true;
  }

  /* ------------------------------------------------------------------ *
   * 面板开关
   * ------------------------------------------------------------------ */

  // 语言切换后整体重建面板（避免逐个改文案）
  function rebuildUI() {
    var wasOpen = !!(ui && ui.panel && ui.panel.classList.contains('open'));
    var wasSettings = !!(ui && ui.settingsView && ui.settingsView.classList.contains('on'));
    if (ui && ui.mo) { try { ui.mo.disconnect(); } catch (e) {} }
    if (ui && ui.host && ui.host.parentNode) ui.host.parentNode.removeChild(ui.host);
    ui = null;
    if (!buildUI()) return;
    if (wasOpen) openPanel();
    if (wasSettings) toggleSettingsView(true);
    refreshSerp();
  }

  PCP.attach({
    open: function () { try { openPanel(); } catch (e) {} },
    close: function () { try { closePanel(); } catch (e) {} },
    isOpen: function () { return !!(ui && ui.panel && ui.panel.classList.contains('open')); }
  });
  PCP.attachFab({
    label: '悬浮按钮',
    isHidden: function () { return !!(cfg && cfg.showFab === 'none'); },
    setHidden: function (h) { cfg.showFab = h ? 'none' : 'all'; saveCfg(); applyFab(); }
  });

  function openPanel(prefill) {
    if (!ui) return;
    ui.panel.classList.add('open');
    try { PCP.mount(ui.panel); } catch (e) {}
    localizeDom(ui.panel);   // 工具区 / 快捷菜单里的中文按当前语言回填
    ui.fab.classList.add('on');
    if (prefill) ui.input.value = prefill;
    if (!ui.input.value && serp && serp.query) ui.input.value = serp.query;
    try {
      ui.input.focus();
      ui.input.select();
    } catch (e) {
      /* 忽略 */
    }
  }

  function closePanel() {
    if (!ui) return;
    ui.panel.classList.remove('open');
    ui.fab.classList.remove('on');
  }

  function toggleSettingsView(force) {
    if (!ui) return;
    var show = force === undefined ? !ui.settingsView.classList.contains('on') : !!force;
    ui.settingsView.classList.toggle('on', show);
    ui.searchView.classList.toggle('on', !show);
    ui.gear.title = show ? L('返回搜索', 'Back to search') : L('设置', 'Settings');
    ui.gear.textContent = show ? '←' : '⚙';
  }

  function togglePanelTheme() {
    cfg.panelTheme = cfg.panelTheme === 'light' ? 'dark' : 'light';
    saveCfg();
    applyPanelTheme();
    if (ui) {
      if (ui.themeBtn) ui.themeBtn.classList.toggle('on', cfg.panelTheme === 'light');
      if (ui.panelThemeSel) ui.panelThemeSel.value = cfg.panelTheme;
    }
  }

  function togglePagerByKey() {
    if (pagerState.started && !pagerState.stopped && !pagerState.done) pagerPause();
    else pagerResume();
    updateRail();
  }

  function togglePanel() {
    if (!ui) return;
    if (ui.panel.classList.contains('open')) closePanel();
    else openPanel(pickQuery());
  }

  function pickQuery() {
    var sel = '';
    try {
      sel = String(window.getSelection ? window.getSelection() : '').replace(/\s+/g, ' ').trim();
    } catch (e) {
      sel = '';
    }
    if (sel) return sel.slice(0, 200);
    if (serp && serp.query) return serp.query;
    if (cfg.lastQuery) return cfg.lastQuery;
    return '';
  }

  /* ------------------------------------------------------------------ *
   * 并行搜索
   * ------------------------------------------------------------------ */

  function runSearch(engines, q, mode) {
    q = String(q || '').replace(/\s+/g, ' ').trim();
    if (!q) {
      setStatus(L('请输入关键词', 'Enter keywords'), true);
      if (ui) ui.input.focus();
      return;
    }
    if (!engines.length) {
      setStatus(L('请先选择至少一个引擎', 'Select at least one engine'), true);
      return;
    }
    cfg.lastQuery = q;
    saveCfg();

    var urls = engines.map(function (e) {
      return { engine: e, url: e.search(q) };
    });

    if (mode === 'current') {
      openTab(urls[0].url, true);
      for (var i = 1; i < urls.length; i++) openTab(urls[i].url, false);
    } else {
      var front = mode === 'front';
      for (var j = 0; j < urls.length; j++) openTab(urls[j].url, front && j === 0);
    }
    setStatus(T('已向 {n} 个引擎分发「{q}」', { n: engines.length, q: trimText(q, 24) }));
  }

  /* ------------------------------------------------------------------ *
   * 聚合查询
   * ------------------------------------------------------------------ */

  function renderPills(groups) {
    if (!ui) return;
    var box = ui.pills;
    box.textContent = '';
    groups.forEach(function (g) {
      var muted = !g.items.length;
      var c = g.engine.color || '#8b93a5';
      var pill = el('span', {
        class: 'mes-pill' + (muted ? ' muted' : ''),
        style: 'border-color:' + (muted ? 'rgba(255,255,255,.14)' : c + '66') + ';color:' + (muted ? '#7d8595' : c)
      }, [
        el('i', { style: 'background:' + c }),
        el('span', { text: eName(g.engine) + ' ' + (g.items.length || g.note || '0') })
      ]);
      box.appendChild(pill);
    });
  }

  function runAggregate(engines, q) {
    q = String(q || '').replace(/\s+/g, ' ').trim();
    if (!q) {
      setStatus(L('请输入关键词', 'Enter keywords'), true);
      if (ui) ui.input.focus();
      return;
    }
    if (!engines.length) {
      setStatus(L('请先选择至少一个引擎', 'Select at least one engine'), true);
      return;
    }
    if (busy) return;
    busy = true;
    ui.go.disabled = true;
    ui.agg.disabled = true;
    ui.list.textContent = '';
    ui.pills.textContent = '';
    setStatus(T('正在向 {n} 个引擎取结果…', { n: engines.length }));

    var limit = cfg.aggLimit;
    var jobs = engines.map(function (e) {
      return fetchText(e.agg(q, limit), 14000).then(function (r) {
        if (!r.ok) return { engine: e, items: [], note: r.err || '请求失败' };
        var items = [];
        try {
          var doc = new DOMParser().parseFromString(r.data, 'text/html');
          var parse = e.parse || genericParse;
          items = parse(doc, originOf(e.agg(q, limit))) || [];
        } catch (err) {
          return { engine: e, items: [], note: L('解析失败', 'Parse failed') };
        }
        var seen = Object.create(null);
        items = items.filter(function (it) {
          if (!it.url || !it.title) return false;
          var k = normUrl(it.url);
          if (seen[k]) return false;
          seen[k] = true;
          return true;
        }).slice(0, limit).map(function (it) {
          it.url = unwrapDeep(it.url);
          it.engine = e;
          return it;
        });
        var dropped = 0;
        if (cfg.riskFilter) {
          // 可疑结果不再直接丢弃，保留并在标题前打「可疑」标志，避免误伤时看不到东西
          items.forEach(function (it) {
            if (assessRisk(it.url)) dropped++;
          });
        }
        if (!items.length) {
          return { engine: e, items: [], note: looksBlocked(r.data) ? L('被验证拦截', 'Blocked by verification') : L('无结果', 'No results'), dropped: dropped };
        }
        return { engine: e, items: items, note: '', dropped: dropped };
      });
    });

    Promise.all(jobs).then(function (groups) {
      busy = false;
      ui.go.disabled = false;
      ui.agg.disabled = false;

      var okGroups = [];
      var parts = [];
      var total = 0;
      var droppedTotal = 0;
      groups.forEach(function (g) {
        droppedTotal += g.dropped || 0;
        if (g.items.length) {
          okGroups.push(g.items);
          total += g.items.length;
          parts.push(eName(g.engine) + ' ' + g.items.length);
        } else {
          parts.push(eName(g.engine) + ' ' + (g.note || L('失败', 'failed')));
        }
      });

      var merged = mergeResults(okGroups, Math.min(80, limit * Math.max(1, okGroups.length)));
      renderPills(groups);
      renderResults(merged, queryTokens(q));
      setStatus((merged.length ? T('共 {n} 条（去重后）', { n: merged.length }) : L('没有取到结果')) +
        ' · ' + parts.join(' / ') + (droppedTotal ? T(' · 标记可疑 {n} 条', { n: droppedTotal }) : ''),
        !merged.length);
    });
  }

  // 在自有结果里高亮关键词（不走 innerHTML）
  function fillHighlight(parent, str, tokens) {
    var s = String(str || '');
    if (!tokens || !tokens.length) {
      parent.textContent = s;
      return;
    }
    var re = new RegExp('(' + tokens.map(escapeReg).join('|') + ')', 'gi');
    var last = 0;
    var m;
    var guard = 0;
    while ((m = re.exec(s)) && guard++ < 40) {
      if (m.index > last) parent.appendChild(document.createTextNode(s.slice(last, m.index)));
      var mark = document.createElement('mark');
      mark.className = 'mes-hl';
      mark.textContent = m[0];
      parent.appendChild(mark);
      last = m.index + m[0].length;
      if (m[0].length === 0) re.lastIndex++;
    }
    if (last < s.length) parent.appendChild(document.createTextNode(s.slice(last)));
  }

  /* ------------------------------------------------------------------ *
   * 聚合结果的屏蔽
   * ------------------------------------------------------------------ */

  // 命中规则时返回 { host, src }，未命中返回 null
  function blockInfoFor(url) {
    var u = String(url || '');
    if (!u || !cfg.blockOn) return null;
    var m;
    try {
      m = matchBlock(u);
    } catch (e) {
      return null;
    }
    if (!m) return null;
    var host = '';
    try {
      host = new URL(u, location.href).hostname;
    } catch (e) {
      host = '';
    }
    return { host: host, src: m.src || '', rule: m.rule || '' };
  }

  // 命中规则时返回域名，用于提示行；未命中返回空串
  function blockedHostFor(url) {
    var info = blockInfoFor(url);
    return info ? info.host : '';
  }

  function blockedItemRow(it, info, realRow) {
    var btn = el('button', { type: 'button', class: 'mes-blk-show', text: L('显示', 'Show') });
    var col = el('div', { class: 'mes-blk-col' }, [
      el('div', { class: 'mes-blk-head' }, [
        el('span', { class: 'mes-flag mes-flag-block', text: L('已屏蔽', 'Blocked') }),
        el('span', { class: 'mes-blk-t', text: info.host + (info.src ? ' · ' + L('来源', 'from') + ' ' + info.src : '') })
      ]),
      el('div', { class: 'mes-blk-name', text: it.title || '' })
    ]);
    var wrap = el('div', { class: 'mes-item mes-blk-item' }, [col, btn]);
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (wrap.parentNode) wrap.parentNode.replaceChild(realRow, wrap);
    });
    return wrap;
  }

  function aggBlockButton(it) {
    var btn = el('button', {
      class: 'mes-blk-add-mini',
      type: 'button',
      text: '⊘',
      title: L('拉黑本站', 'Block site')
    });
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var host = '';
      try {
        host = new URL(it.url, location.href).hostname;
      } catch (e) {
        host = '';
      }
      if (host) addBlockHost(host);
    });
    return btn;
  }

  function buildAggRow(it, tokens) {
    var eng = it.engine || null;
    var titleSpan = el('span', {});
    fillHighlight(titleSpan, it.title, tokens);
    var titleRow = el('div', { class: 'mes-ititle' }, [
      el('b', {
        style: 'background:' + (eng ? eng.color : '#8b93a5') + ';color:#111418',
        text: eShort(eng),
        title: eng ? eName(eng) : L('结果')
      }),
      titleSpan
    ]);
    var risky = cfg.riskFilter ? assessRisk(it.url) : '';
    if (risky) {
      titleRow.appendChild(el('span', { class: 'mes-flag mes-flag-risk', text: L('可疑', 'Risky'), title: risky }));
    }
    titleRow.appendChild(aggBlockButton(it));
    var row = el('a', { class: 'mes-item' + (risky ? ' mes-item-risky' : ''), href: it.url, target: '_blank', rel: 'noopener noreferrer' }, [
      titleRow,
      el('div', { class: 'mes-url', text: it.url })
    ]);
    if (it.snippet) {
      var sn = el('div', { class: 'mes-snip' });
      fillHighlight(sn, trimText(it.snippet, 180), tokens);
      row.appendChild(sn);
    }
    row.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (isRedirect(it.url)) {
        resolveRedirect(it.url, function (real) {
          openTab(real || it.url, true);
        });
      } else {
        openTab(it.url, true);
      }
    });
    var info = blockInfoFor(it.url);
    if (info) return { node: blockedItemRow(it, info, row), blocked: true };
    return { node: row, blocked: false };
  }

  function renderResults(items, tokens) {
    if (!ui) return;
    lastRender = { items: items, tokens: tokens };
    var list = ui.list;
    list.textContent = '';
    if (!items.length) return;
    var blocked = 0;
    var groups = [];
    if (cfg.aggGroup) {
      // 按引擎分区：同一引擎的结果归到一块，块内保持原有顺序
      var index = Object.create(null);
      items.forEach(function (it) {
        var key = it.engine ? it.engine.id : '_';
        if (index[key] === undefined) {
          index[key] = groups.length;
          groups.push({ engine: it.engine || null, items: [] });
        }
        groups[index[key]].items.push(it);
      });
    } else {
      groups.push({ engine: null, items: items });
    }
    groups.forEach(function (g) {
      if (g.engine) {
        list.appendChild(el('div', { class: 'mes-agg-sec' }, [
          el('b', {
            style: 'background:' + g.engine.color + ';color:#111418',
            text: eShort(g.engine),
            title: eName(g.engine)
          }),
          el('span', { class: 'mes-agg-sec-t', text: eName(g.engine) }),
          el('em', { text: T('{n} 条', { n: g.items.length }) })
        ]));
      }
      g.items.forEach(function (it) {
        var r = buildAggRow(it, tokens);
        if (r.blocked) blocked += 1;
        list.appendChild(r.node);
      });
    });
    if (blocked && list.firstChild) {
      var tip = el('div', { class: 'mes-note mes-agg-blk-note', text:
        T('已按屏蔽规则折叠 {n} 条聚合结果', { n: blocked })
      });
      list.insertBefore(tip, list.firstChild);
    }
  }

  // 规则/订阅变化后，重新给已展示的聚合结果套用屏蔽
  function rescoreAgg() {
    if (lastRender && ui && ui.list) renderResults(lastRender.items, lastRender.tokens);
  }

  /* ------------------------------------------------------------------ *
   * 快捷键
   * ------------------------------------------------------------------ */

  function comboFromEvent(ev) {
    var key = ev.key;
    if (!key || /^(Control|Alt|Shift|Meta|OS|AltGraph)$/i.test(key)) return '';
    var parts = [];
    if (ev.ctrlKey) parts.push('Ctrl');
    if (ev.altKey) parts.push('Alt');
    if (ev.shiftKey) parts.push('Shift');
    if (ev.metaKey) parts.push('Meta');

    if (key.length === 1) {
      if (/[a-zA-Z]/.test(key)) key = key.toUpperCase();
      else if (!/[0-9]/.test(key)) {
        key = key === ' ' ? 'Space' : '';
      }
    } else if (key === ' ') {
      key = 'Space';
    }
    if (!key) return '';
    if (!parts.length) return '';   // 单键不设快捷键，避免影响正常输入
    parts.push(key);
    return parts.join('+');
  }

  function matchesCombo(ev, combo) {
    if (!combo) return false;
    var parts = combo.split('+');
    var key = String(parts.pop() || '').toLowerCase();
    var needCtrl = parts.indexOf('Ctrl') >= 0;
    var needAlt = parts.indexOf('Alt') >= 0;
    var needShift = parts.indexOf('Shift') >= 0;
    var needMeta = parts.indexOf('Meta') >= 0;
    if (!!ev.ctrlKey !== needCtrl) return false;
    if (!!ev.altKey !== needAlt) return false;
    if (!!ev.shiftKey !== needShift) return false;
    if (!!ev.metaKey !== needMeta) return false;

    var typed = String(ev.key || '').toLowerCase();
    if (/^[a-z]$/.test(key)) return ev.code === 'Key' + key.toUpperCase() || typed === key;
    if (/^[0-9]$/.test(key)) return ev.code === 'Digit' + key || typed === key;
    return String(ev.key || '').toLowerCase() === key;
  }

  /* 面板里可滚动的容器：设置视图（.mes-settings，overflow:auto）或搜索结果列表（.mes-list，overflow:auto） */
  function panelScrollBox() {
    if (!ui || !ui.panel || !ui.panel.classList.contains('open')) return null;
    var box = null;
    if (ui.settingsView && ui.settingsView.classList.contains('on')) box = ui.settingsView;
    else if (ui.list && ui.list.isConnected) box = ui.list;
    if (!box) return null;
    try { if (box.scrollHeight - box.clientHeight <= 1) return null; } catch (e) { return null; }
    return box;
  }

  /* '/ 与 * 的滚动量：约 0.6 屏、平滑；旧内核不支持 scrollBy 时直接改 scrollTop */
  function scrollPanelBy(box, dir) {
    var delta = Math.max(48, Math.round((box.clientHeight || 240) * 0.6));
    try {
      if (typeof box.scrollBy === 'function') {
        box.scrollBy({ top: dir * delta, left: 0, behavior: 'smooth' });
      } else {
        box.scrollTop = Math.max(0, (box.scrollTop || 0) + dir * delta);
      }
    } catch (e) {
      box.scrollTop = Math.max(0, (box.scrollTop || 0) + dir * delta);
    }
  }

  function onKeydown(ev) {
    if (!ui) return;
    var path = ev.composedPath ? ev.composedPath() : [];
    var top = path[0];
    if (top && top.id === 'mes-hotkey-input') return;   // 正在录制快捷键

    if (ev.key === 'Escape' && ui.panel.classList.contains('open')) {
      closePanel();
      return;
    }
    // 面板内滚动：'/' 上移、'*' 下移（含数字小键盘 / * 与主键盘 Shift+8）
    // 只在面板打开且有可滚动内容时接管；输入框里打字、带 Ctrl / Meta / Alt、或已被别处处理时不拦
    var scrollUp = ev.key === '/' || ev.code === 'NumpadDivide' || ev.key === 'Divide';
    var scrollDown = ev.key === '*' || ev.code === 'NumpadMultiply' || ev.key === 'Multiply';
    if (scrollUp || scrollDown) {
      var typingHere = top && (top.isContentEditable || (top.tagName && /^(INPUT|TEXTAREA|SELECT)$/.test(top.tagName)));
      var canScroll = !typingHere && !ev.ctrlKey && !ev.metaKey && !ev.altKey && !ev.defaultPrevented;
      var box = canScroll ? panelScrollBox() : null;
      if (box) {
        ev.preventDefault();
        ev.stopPropagation();
        scrollPanelBy(box, scrollUp ? -1 : 1);
        return;
      }
    }
    // Alt+Shift 组合：面板/翻页快捷操作（输入框内不拦截方向键）
    if (ev.altKey && ev.shiftKey && !ev.ctrlKey && !ev.metaKey) {
      var k = String(ev.key || '').toLowerCase();
      var typing = top && top.tagName && /^(INPUT|TEXTAREA|SELECT)$/.test(top.tagName);
      var hit = true;
      if (k === 'p') togglePagerByKey();
      else if (k === 'g') toggleSettingsView();
      else if (k === 'l') togglePanelTheme();
      else if (k === '0') {
        cfg.panelPos = null;
        saveCfg();
        applyPanelPos();
      } else if (typing) hit = false;
      else if (k === 'arrowup') {
        pagerGoto(-1);
        updateRail();
      } else if (k === 'arrowdown') {
        pagerGoto(1);
        updateRail();
      } else if (k === 'home') scrollToY(0);
      else if (k === 'end') scrollToY(document.documentElement.scrollHeight || 0);
      else hit = false;
      if (hit) {
        ev.preventDefault();
        ev.stopPropagation();
        return;
      }
    }
    if (!cfg.hotkeyOn) return;
    if (matchesCombo(ev, cfg.hotkey)) {
      ev.preventDefault();
      ev.stopPropagation();
      if (ui.panel.classList.contains('open')) closePanel();
      else openPanel(pickQuery());
    }
  }

  /* ------------------------------------------------------------------ *
   * 敏感页保护：本机/内网/支付与网银域名、登录与支付路径、含密码框的页面一律不注入
   * ------------------------------------------------------------------ */

  var SENSITIVE_HOST_RE = /(^|\.)(alipay|paypal|stripe|unionpay|icbc|ccb|abchina|boc|bankofchina|cmbchina|spdb|cebbank|psbc|cib|bankcomm|hsbc|citibank|chase|wellsfargo|bankofamerica)\.(com|cn|net|com\.cn)$/i;
  var SENSITIVE_PATH_RE = /\/(login|sign-?in|signup|oauth|authorize|password|reset|checkout|payment|pay|secure|verify)(\/|$)/i;

  function isSensitiveHost(host) {
    host = String(host || '').toLowerCase();
    if (!host) return true;
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true;
    if (host === 'localhost') return true;
    if (/(^|\.)(local|internal|lan|localdomain)$/.test(host)) return true;
    return SENSITIVE_HOST_RE.test(host);
  }


  /* ------------------------------------------------------------------ *
   * 安全防护：恶意重定向拦截 + 图片/文字点击劫持防护
   * ------------------------------------------------------------------ */

  var REDIR_GUARD = {
    armed: false,
    lastAllow: 0,
    hits: 0,
    noteEl: null
  };
  var HIJACK_GUARD = {
    timer: null,
    observer: null,
    marked: 0
  };

  function protectOn() {
    return !!(cfg && cfg.enabled && cfg.protectRedirect !== false);
  }
  function hijackOn() {
    return !!(cfg && cfg.enabled && cfg.protectHijack !== false);
  }

  function showProtectToast(msg) {
    try {
      if (typeof toast === 'function') toast(msg);
      else if (typeof console !== 'undefined') console.info('[MES protect]', msg);
    } catch (e) {}
  }

  function isUserGestureRecent() {
    // 用户点击/按键后短时间内的跳转视为主动行为
    return (Date.now() - (REDIR_GUARD.lastAllow || 0)) < 2500;
  }

  function markUserGesture() {
    REDIR_GUARD.lastAllow = Date.now();
  }

  function isSameSiteNav(url) {
    try {
      var u = new URL(url, location.href);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return true; // 非 http 交给浏览器
      if (u.hostname === location.hostname) return true;
      // 同注册域粗判（简单后缀）
      var a = location.hostname.replace(/^www\./, '').split('.');
      var b = u.hostname.replace(/^www\./, '').split('.');
      if (a.length >= 2 && b.length >= 2 && a.slice(-2).join('.') === b.slice(-2).join('.')) return true;
    } catch (e) {
      return false;
    }
    return false;
  }

  function isSuspiciousRedirect(url) {
    if (!url) return false;
    try {
      var u = new URL(url, location.href);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
      if (isSameSiteNav(u.href)) return false;
      // 与当前页完全不同源且非用户手势 → 可疑
      if (isUserGestureRecent()) return false;
      // 风险后缀 / IP / punycode
      var host = u.hostname.toLowerCase();
      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true;
      if (/(^|\.)xn--/.test(host)) return true;
      try {
        if (typeof assessRisk === 'function') {
          var r = assessRisk(u.href);
          if (r) return true;
        }
      } catch (e) {}
      return true; // 跨站且无近期手势：一律先拦，避免强制跳走
    } catch (e) {
      return false;
    }
  }

  function blockRedirect(url, via) {
    REDIR_GUARD.hits++;
    var tip = L('已拦截可疑跳转', 'Blocked suspicious redirect', 'Redirection suspecte bloquée');
    if (url) tip += '：' + String(url).slice(0, 120);
    if (via) tip += ' (' + via + ')';
    showProtectToast(tip);
    try {
      if (cfg && cfg.protectLog !== false) {
        console.warn('[MES] redirect blocked via', via, url);
      }
    } catch (e) {}
    return false;
  }

  function installRedirectGuard() {
    if (REDIR_GUARD.armed || !protectOn()) return;
    REDIR_GUARD.armed = true;

    // 记录用户手势
    ['pointerdown', 'click', 'keydown', 'touchstart'].forEach(function (ev) {
      document.addEventListener(ev, markUserGesture, true);
    });

    // 拦截 location.assign / replace
    try {
      var loc = window.location;
      var rawAssign = loc.assign.bind(loc);
      var rawReplace = loc.replace.bind(loc);
      loc.assign = function (url) {
        if (protectOn() && isSuspiciousRedirect(url)) return blockRedirect(url, 'location.assign');
        return rawAssign(url);
      };
      loc.replace = function (url) {
        if (protectOn() && isSuspiciousRedirect(url)) return blockRedirect(url, 'location.replace');
        return rawReplace(url);
      };
    } catch (e) { /* 部分浏览器 location 方法不可覆写 */ }

    // 拦截 window.open 跨站（无手势）
    try {
      var rawOpen = window.open;
      if (typeof rawOpen === 'function') {
        window.open = function (url, name, specs) {
          if (protectOn() && url && isSuspiciousRedirect(url)) {
            blockRedirect(url, 'window.open');
            return null;
          }
          return rawOpen.apply(window, arguments);
        };
      }
    } catch (e) {}

    // meta refresh 监控
    function scrubMetaRefresh(root) {
      if (!protectOn()) return;
      var list = (root || document).querySelectorAll('meta[http-equiv="refresh"], meta[http-equiv="Refresh"]');
      for (var i = 0; i < list.length; i++) {
        var content = list[i].getAttribute('content') || '';
        var m = content.match(/url\s*=\s*['"]?([^'"]+)/i);
        var target = m ? m[1].trim() : '';
        if (target && isSuspiciousRedirect(target)) {
          try { list[i].parentNode && list[i].parentNode.removeChild(list[i]); } catch (e) {}
          blockRedirect(target, 'meta-refresh');
        }
      }
    }
    scrubMetaRefresh(document);
    try {
      var mo = new MutationObserver(function (muts) {
        if (!protectOn()) return;
        for (var i = 0; i < muts.length; i++) {
          var nodes = muts[i].addedNodes;
          for (var j = 0; j < nodes.length; j++) {
            var n = nodes[j];
            if (n && n.nodeType === 1) {
              if (n.tagName === 'META') scrubMetaRefresh(n.parentNode || document);
              else if (n.querySelectorAll) scrubMetaRefresh(n);
            }
          }
        }
      });
      mo.observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}

    // beforeunload 不强制拦（体验差），只记日志
  }

  /* ---- 点击劫持：大面积透明可点层盖住正文/图片 ---- */

  function isTransparentish(el) {
    try {
      var st = window.getComputedStyle(el);
      if (!st) return false;
      if (st.pointerEvents === 'none') return false;
      if (st.visibility === 'hidden' || st.display === 'none') return false;
      var op = parseFloat(st.opacity);
      if (!isNaN(op) && op < 0.12) return true;
      var bg = st.backgroundColor || '';
      var m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (m) {
        var a = m[4] !== undefined ? parseFloat(m[4]) : 1;
        if (a < 0.08) return true;
      }
      // 自身无文字、子节点几乎无可见文本
      var t = (el.innerText || '').replace(/\s+/g, '');
      if (t.length <= 1 && (op < 0.35 || (m && parseFloat(m[4] || '1') < 0.2))) return true;
    } catch (e) {}
    return false;
  }

  function coversViewport(el) {
    try {
      var r = el.getBoundingClientRect();
      var vw = window.innerWidth || document.documentElement.clientWidth || 0;
      var vh = window.innerHeight || document.documentElement.clientHeight || 0;
      if (vw < 100 || vh < 100) return false;
      var area = Math.max(0, r.width) * Math.max(0, r.height);
      var vp = vw * vh;
      // 覆盖超过视口 35%，或几乎铺满宽且高度过半
      if (area >= vp * 0.35) return true;
      if (r.width >= vw * 0.85 && r.height >= vh * 0.45) return true;
      return false;
    } catch (e) {
      return false;
    }
  }

  function isMesOwn(el) {
    try {
      if (!el || !el.closest) return false;
      if (el.closest('#mes-host, .mes-panel, .mes-fab, .mes-rail, #mes-paused, .pcp-mount, .mp-tools')) return true;
      if (el.id && String(el.id).indexOf('mes-') === 0) return true;
    } catch (e) {}
    return false;
  }

  /* 播放器/视频控件层：防点击劫持扫描不得把这类层误判为透明劫持层，
     否则会断其 pointer-events，导致视频站原生控制条悬停不出现、点不动。 */
  function isPlayerLayer(el) {
    try {
      if (!el || !el.closest) return false;
      if (el.closest('video, audio')) return true;
      var pl = el.closest(
        '[class*="player"],[class*="video-player"],[class*="movie-player"],[class*="media-player"],' +
        '[class*="controls"],[class*="control-bar"],[class*="danmaku"],[class*="barrage"],' +
        '[class*="subtitle"],[class*="caption"],[class*="vjs"],[class*="dplayer"],' +
        '[class*="xgplayer"],[class*="art-player"],[class*="pcplayer"],[class*="bilibili-player"]'
      );
      if (pl && !isMesOwn(pl)) return true;
    } catch (e) {}
    return false;
  }

  /* 页面是否存在主播放器（video/audio）。播放器页不跑透明层中性化，
     既避免误伤原生控制条，也减少弹幕/进度高频变更下的重复扫描开销。 */
  function hasPlayer() {
    try { return !!document.querySelector('video, audio'); } catch (e) { return false; }
  }

  /* 恢复此前被误标为劫持层的播放器控件：解绑断点击并清掉标记。 */
  function revertPlayerLayers() {
    var marked = document.querySelectorAll('[data-mes-hijack="1"]');
    for (var i = 0; i < marked.length; i++) {
      var el = marked[i];
      if (isPlayerLayer(el)) {
        el.removeAttribute('data-mes-hijack');
        el.removeAttribute('data-mes-hijack-why');
        try { el.style.removeProperty('pointer-events'); } catch (e) {}
      }
    }
  }

  function neutralizeHijack(el, reason) {
    if (!el || el.getAttribute('data-mes-hijack') === '1') return;
    if (isPlayerLayer(el)) return; // 播放器控件层不参与中性化
    try {
      el.setAttribute('data-mes-hijack', '1');
      el.setAttribute('data-mes-hijack-why', reason || '');
      el.style.setProperty('pointer-events', 'none', 'important');
      // 不强制隐藏，避免误伤真实半透明 UI；仅断点击
      HIJACK_GUARD.marked++;
      if (HIJACK_GUARD.marked <= 3) {
        showProtectToast(L('已解除可疑点击层', 'Neutralized click-jack layer', 'Couche de détournement neutralisée'));
      }
    } catch (e) {}
  }

  function scanClickjack() {
    if (!hijackOn() || !document.body) return 0;
    revertPlayerLayers(); // 先归还此前被误标的播放器控件
    if (hasPlayer()) return 0; // 播放器页不做透明层中性化
    var found = 0;
    var nodes = document.body.querySelectorAll('a, button, div, span, section, aside, overlay, .mask, .modal, [class*="mask"], [class*="overlay"], [class*="popup"]');
    var limit = Math.min(nodes.length, 400);
    for (var i = 0; i < limit; i++) {
      var el = nodes[i];
      if (isMesOwn(el) || isPlayerLayer(el)) continue;
      if (el.getAttribute('data-mes-hijack') === '1') continue;
      // 固定/绝对定位的大层更可疑
      var st;
      try { st = window.getComputedStyle(el); } catch (e) { continue; }
      if (!st) continue;
      var pos = st.position;
      if (pos !== 'fixed' && pos !== 'absolute' && pos !== 'sticky') continue;
      if (!coversViewport(el)) continue;
      // 透明或近透明、或空壳大链接
      var tag = (el.tagName || '').toLowerCase();
      var href = tag === 'a' ? (el.getAttribute('href') || '') : '';
      var suspicious = isTransparentish(el);
      if (!suspicious && tag === 'a' && coversViewport(el)) {
        // 全屏大链接即使不透明也高度可疑
        suspicious = true;
      }
      if (!suspicious) continue;
      // 若盖在图片或正文上
      neutralizeHijack(el, href || pos);
      found++;
      if (found >= 12) break;
    }
    // 单独检查：嵌在图上的空 <a> 铺满
    var imgs = document.body.querySelectorAll('img');
    var imax = Math.min(imgs.length, 80);
    for (var j = 0; j < imax; j++) {
      var img = imgs[j];
      if (isMesOwn(img)) continue;
      var p = img.parentElement;
      if (!p || (p.tagName || '').toLowerCase() !== 'a') continue;
      if (p.getAttribute('data-mes-hijack') === '1') continue;
      try {
        var ir = img.getBoundingClientRect();
        var ar = p.getBoundingClientRect();
        if (ir.width < 80 || ir.height < 80) continue;
        // 父链接几乎只有这张图且链接指向外部
        var href2 = p.getAttribute('href') || '';
        if (!href2 || href2 === '#' || href2.indexOf('javascript:') === 0) {
          // 空/伪链接盖图
          if (Math.abs(ar.width - ir.width) < 8 && Math.abs(ar.height - ir.height) < 8) {
            // 可能是正常图片链接，不处理
            continue;
          }
        }
      } catch (e) {}
    }
    return found;
  }

  function installHijackGuard() {
    if (!hijackOn()) return;
    scanClickjack();
    if (HIJACK_GUARD.timer) return;
    HIJACK_GUARD.timer = setInterval(function () {
      if (!hijackOn()) return;
      scanClickjack();
    }, 2200);
    try {
      if (!HIJACK_GUARD.observer) {
        HIJACK_GUARD.observer = new MutationObserver(function () {
          if (!hijackOn()) return;
          if (HIJACK_GUARD._defer) return;
          HIJACK_GUARD._defer = setTimeout(function () {
            HIJACK_GUARD._defer = null;
            scanClickjack();
          }, 400);
        });
        HIJACK_GUARD.observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
      }
    } catch (e) {}
  }

  function installProtections() {
    try { installRedirectGuard(); } catch (e) {}
    try { installHijackGuard(); } catch (e) {}
  }


  function shouldSkipPage() {
    try {
      if (!/^https?:$/.test(location.protocol)) return true;
      if (inSiteWhite()) return false;   // 白名单：强制运行，跳过下面所有闸门
      if (inSiteBlack()) return false;   // 黑名单：不整页退出，留着面板与菜单（增强在 init 里跳过）
      if (isSensitiveHost(location.hostname)) return true;
      if (SENSITIVE_PATH_RE.test(location.pathname)) return true;
      if (document.querySelector('input[type="password"]')) return true;
    } catch (e) {
      return false;
    }
    return false;
  }

  // 当前页本身就是外链中继页时直接跳到目标地址
  function autoDirectJump() {
    if (!cfg.directJump) return false;
    var target = directTarget(location.href);
    if (!target || !/^https?:\/\//i.test(target)) return false;
    if (target === location.href) return false;
    try {
      location.replace(target);
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ------------------------------------------------------------------ *
   * 初始化
   * ------------------------------------------------------------------ */

  function refreshSerp() {
    serp = detectSerp(location.href);
    // 站内跳转到新的结果页时，重置自动翻页状态
    if (pagerState.href && pagerState.href !== location.href) {
      try {
        if (pagerState.io) pagerState.io.disconnect();
      } catch (e) {
        /* 忽略 */
      }
      var oldSentinel = document.getElementById('mes-pager-sentinel');
      if (oldSentinel && oldSentinel.parentNode) oldSentinel.parentNode.removeChild(oldSentinel);
      pagerState = {
        started: false, loading: false, pages: 0, nextUrl: '', io: null,
        seen: Object.create(null), anchors: [], stopped: false, done: false,
        seenReady: false, gapTimer: null, jumpTo: 0, href: location.href
      };
      railState.min = false;
    }
    if (!pagerState.href) pagerState.href = location.href;
    syncChips();
    applyFab();
    if (serp && ui && !ui.input.value) ui.input.value = serp.query;
    applyTheme();
    applySerpCols();
    applySerpFeatures();
    watchSerp();
    initAutoPager();
    initPagerRail();
  }

  /* 脚本总开关：暂停后只留一个恢复按钮 */

  var PAUSED_ID = 'mes-paused';

  function hidePausedChip() {
    var n = document.getElementById(PAUSED_ID);
    if (n && n.parentNode) n.parentNode.removeChild(n);
  }

  function showPausedChip() {
    if (!document.body || document.getElementById(PAUSED_ID)) return;
    var b = document.createElement('button');
    b.id = PAUSED_ID;
    b.type = 'button';
    b.textContent = L('多引擎已暂停 · 点此恢复', 'Multi-search paused · resume');
    b.title = L('脚本总开关已关闭：悬浮按钮、面板与结果页增强都不会生效', 'Master switch is off: no button, panel or page tweaks');
    b.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:2147483000;height:28px;padding:0 12px;' +
      'border:1px solid rgba(0,0,0,.14);border-radius:999px;background:rgba(255,255,255,.94);color:#5f6368;' +
      'font:12px/26px -apple-system,"Microsoft YaHei",sans-serif;cursor:pointer;' +
      'box-shadow:0 4px 14px rgba(0,0,0,.16);opacity:.72;transition:opacity .15s';
    b.addEventListener('mouseenter', function () {
      b.style.opacity = '1';
    });
    b.addEventListener('mouseleave', function () {
      b.style.opacity = '.72';
    });
    b.addEventListener('click', function () {
      cfg.enabled = true;
      saveCfg();
      location.reload();
    });
    document.body.appendChild(b);
  }

  function init() {
    if (!document.documentElement) return;
    if (!cfg.enabled) {
      // 总开关关闭：不建面板、不注入样式、不做任何页面增强
      showPausedChip();
      setMenuCommand('mes-enable', L('恢复多引擎（重新启用）', 'Re-enable multi-engine search'), function () {
        cfg.enabled = true;
        saveCfg();
        location.reload();
      });
      return;
    }
    hidePausedChip();
    if (shouldSkipPage()) return;
    var siteBlocked = inSiteBlack();
    if (!siteBlocked) {
      try { installProtections(); } catch (e) {}
      if (autoDirectJump()) return;
    }
    if (!buildUI()) return;
    installMenuCommands();
    if (siteBlocked) {
      // 黑名单站点：只留面板与菜单（快捷键可唤起），页面增强一律不做
      document.addEventListener('keydown', onKeydown, true);
      setStatus(L('本站已列入黑名单：页面增强全部停用，仅保留面板与菜单',
        'Site is blocklisted: all page enhancements off, panel & menu only',
        'Site en liste noire : améliorations désactivées, panneau et menu seuls'));
      return;
    }
    injectPageCss();
    applyUserCss();
    installCopyGuard();
    applyCopyFreedom();
    refreshSerp();
    // 订阅规则过期时后台补拉，拉完自动重新应用一次
    refreshBlockSubs(false);
    document.addEventListener('keydown', onKeydown, true);
    window.addEventListener('popstate', refreshSerp);
    window.addEventListener('hashchange', refreshSerp);
    var rsTimer = null;
    window.addEventListener('resize', function () {
      if (rsTimer) clearTimeout(rsTimer);
      rsTimer = setTimeout(function () {
        applyCols();
        applySerpCols();
        if (cfg.panelPos) applyPanelPos();
      }, 150);
    });
    // 页面脚本常在加载后才补内容，稍后再补两轮
    setTimeout(function () {
      if (serp) applySerpFeatures();
    }, 1600);
    setTimeout(function () {
      if (serp) applySerpFeatures();
    }, 4000);
  }

  /* 供离线逻辑测试使用：不触碰 DOM，直接返回纯函数 */
  if (typeof globalThis === 'object' && globalThis && globalThis.__MES_TEST__) {
    globalThis.__MES_TEST__.api = {
      DEFAULTS: DEFAULTS,
      BUILTINS: BUILTINS,
      SERP_RULES: SERP_RULES,
      detectSerp: detectSerp,
      matchCustom: matchCustom,
      applyTemplate: applyTemplate,
      normUrl: normUrl,
      mergeResults: mergeResults,
      genericParse: genericParse,
      unwrapKnown: unwrapKnown,
      isRedirect: isRedirect,
      queryTokens: queryTokens,
      escapeReg: escapeReg,
      clampCols: clampCols,
      clampSerpCols: clampSerpCols,
      assessRisk: assessRisk,
      parseDomainInput: parseDomainInput,
      parseWordInput: parseWordInput,
      matchKeyword: matchKeyword,
      ruleToReg: ruleToReg,
      normalizeRuleLine: normalizeRuleLine,
      compileRules: compileRules,
      parseSubContent: parseSubContent,
      exportConfigText: exportConfigText,
      importConfigText: importConfigText,
      matchBlock: matchBlock,
      directTarget: directTarget,
      inDomainList: inDomainList,
      parseSiteInput: parseSiteInput,
      siteListState: siteListState,
      config: cfg,
      I18N: I18N,
      I18N_PAIRS: I18N_PAIRS,
      isEn: isEn,
      L: L,
      isSensitiveHost: isSensitiveHost,
      IS_MOBILE: IS_MOBILE,
      comboFromEvent: comboFromEvent,
      matchesCombo: matchesCombo,
      trimText: trimText
    };
    return;
  }

  try {
    init();
  } catch (e) {
    /* 静默失败，不影响宿主页面 */
  }
})();
