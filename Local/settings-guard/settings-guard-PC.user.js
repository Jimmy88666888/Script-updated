// ==UserScript==
// @name         🖥️ 站点设置守护（电脑版）
// @name:zh-CN   🖥️ 站点设置守护（电脑版）
// @name:en      🖥️ Site Settings Guard (Desktop)
// @name:fr      🖥️ Garde des réglages de site (ordinateur)
// @namespace    local.edge-userscripts/settings-guard
// @version      11.8.0.6.0
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-24 11.8.0.6.0 云存储新增「多套配置」：地址/用户名/口令可分 3 套保存，下拉一键切换（国内、境外各一套），切换后自动写回
// @changelog   2026-12-24 11.8.0.5.0 补上跨域授权 @connect（缺失会导至云存储请求一律报「网络错误」）：dav.jianguoyun.com / jianguoyun.com / 任意主机
// @changelog   2026-12-24 11.8.0.4.0 诊断修正：目录探测不通时不再判失败，改为写入/读回定论；失败提示区分网络错误与服务器原文
// @changelog    2026-12-24 11.8.0.3.0 云存储新增「诊断」：地址 → 目录 → 写入 → 读回 → 清理 五步自检，目录不存在自动补建；上传/恢复失败提示带上服务器返回原文
// @changelog   2026-12-24 11.8.0.2.0 备份页新增云存储（与多引擎脚本同一套 WebDAV 直传）：填一个支持 PUT/GET 的地址 + 用户名口令，即可「上传到云 / 从云恢复」全部站点规则与名单；口令只存本机、不写进备份文件
// @description  让站点设置项（清晰度、弹幕、倍速、自动连播等）在刷新后不被默认值覆盖：拦截 localStorage/sessionStorage/cookie 写入（保持/强制/仅观察三档）、对可见选项做回纠正、快照 diff 自动识别设置项并打分、规则按主域共享且兼容 iframe；内置国内外主流视频站白名单，黑白名单管理，悬浮齿轮 + 面板，不改站点代码。
// @description:en Keep per-site settings (video quality, danmaku, playback speed, autoplay) alive across reloads: guards storage and cookie writes in three modes, re-applies visible UI choices, auto-detects changed keys by snapshot diff, stores rules per registrable domain and works inside iframes. Ships a built-in whitelist of major video sites plus custom black/white lists.
// @description:fr Garde les réglages de chaque site (qualité, danmaku, vitesse, lecture automatique) après rechargement : protège les écritures dans localStorage/sessionStorage/cookies en trois modes, rétablit les choix visibles, détecte les clés modifiées par comparaison d'instantanés et stocke les règles par domaine principal, y compris dans les iframes. Liste blanche intégrée des principaux sites vidéo, plus listes blanche et noire personnalisées.
// @author       Jackson Smith
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230c1222%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231a2338%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22a%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322d3ee%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23a78bfa%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%224%22%20width%3D%2256%22%20height%3D%2256%22%20rx%3D%2212%22%20fill%3D%22none%22%20stroke%3D%22url(%23a)%22%20stroke-width%3D%222.5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%229.5%22%20fill%3D%22none%22%20stroke%3D%22url(%23a)%22%20stroke-width%3D%223%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%223%22%20fill%3D%22%2367e8f9%22%2F%3E%3Cpath%20d%3D%22M32%2012.5v6M32%2039.5v6M15.5%2029h6M42.5%2029h6%22%20stroke%3D%22%2367e8f9%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M20%2022l4%204M44%2022l-4%204M20%2036l4-4M44%2036l-4-4%22%20stroke%3D%22%23a78bfa%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.85%22%2F%3E%3Ctext%20x%3D%2232%22%20y%3D%2257%22%20text-anchor%3D%22middle%22%20font-size%3D%228.5%22%20font-weight%3D%22700%22%20fill%3D%22%23a8b6d4%22%20font-family%3D%22system-ui%2Csans-serif%22%3ESETTINGS%3C%2Ftext%3E%3C%2Fsvg%3E
// @match        *://*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      dav.jianguoyun.com
// @connect      jianguoyun.com
// @connect      *
// 执行时机：本脚本必须在站点初始化写入默认值之前装好拦截，故用 document-start（视觉类脚本用 document-body 是排版需要，这里不适用）。
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/settings-guard/settings-guard-PC.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/settings-guard/settings-guard-PC.user.js
// 发布版：上面两条指向本仓库 Pages 副本，管理器可自动更新到新版本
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

/* ===== 电脑端工具面板（PCP v3）：不再自带第二层窗口，全部并入脚本自己的总面板 =====
   规则：
   - 标签里带「名单 / 白名单 / 黑名单」的条目仍注册进油猴插件菜单（真正必要项）；
   - 其余条目不再占用插件菜单，改为挂进脚本自身面板底部（PCP.mount(面板根节点)）；
   - 插件菜单只在顶层帧固定两项「🧰 面板：开启 / 关闭」，直接调用脚本自身面板的开 / 关；
   - PCP.bindHotkey('Ctrl+Alt+X') 绑的快捷键同样直接开 / 关自身面板；
   - iframe 内不注册菜单（避免每帧一套），要看该帧面板就点它自己的悬浮按钮。 */
function __mkPCPanel(key, titleText) {
  var entries = [];
  var seq = 0;
  var adapter = null;

  var realReg = (typeof GM_registerMenuCommand === 'function') ? GM_registerMenuCommand : null;
  var realUnreg = (typeof GM_unregisterMenuCommand === 'function') ? GM_unregisterMenuCommand : null;

  // 判断菜单标签是否名单类（名单/白名单/黑名单）：这类走油猴菜单命令注册
  function isMenuBound(label) {
    return /名单|白名单|黑名单/.test(String(label));
  }
  // 判断菜单标签是否设置类（设置/面板/配置/选项）：归入面板工具区的「设置」分组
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
  // 面板当前是否已打开（经 adapter.isOpen 判断）
  function isOn() {
    try { return !!(adapter && adapter.isOpen && adapter.isOpen()); } catch (e) { return false; }
  }
  // 打开面板（经 adapter.open），成功返回 true
  function open() {
    try {
      if (adapter && adapter.open) { adapter.open(); return true; }
    } catch (e) { try { console.warn('[PCP] open', e); } catch (_) {} }
    return false;
  }
  // 关闭面板（经 adapter.close），成功返回 true
  function close() {
    try {
      if (adapter && adapter.close) { adapter.close(); return true; }
    } catch (e) { try { console.warn('[PCP] close', e); } catch (_) {} }
    return false;
  }
  // 切换面板：开着就关，关着就开
  function toggle() {
    if (isOn()) close(); else open();
  }

  /* 面板开关：只在顶层帧注册插件菜单。iframe 里每帧各注册一套会让菜单翻倍，
     帧内要看面板，点那一帧自己的悬浮按钮即可。 */
  var IS_TOP_FRAME = (function () { try { return window.top === window.self; } catch (e) { return false; } })();

  if (realReg && IS_TOP_FRAME) {
    try { realReg('🧰 面板：开启', function () { open(); }); } catch (e) {}
    try { realReg('🧰 面板：关闭', function () { close(); }); } catch (e) {}
  }

  /* 快捷键：'Ctrl+Alt+H' 这类写法，同样是开 / 关自身面板 */
  // 注册快捷键：combo 如 'Ctrl+Alt+G'，解析修饰键(ctrl/alt/shift/meta)与主键，命中且不在输入框内时切换面板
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

  // 悬浮按钮当前是否隐藏（经 adapter.isHidden）
  function fabHidden() {
    try { return !!(fabAdapter && fabAdapter.isHidden && fabAdapter.isHidden()); } catch (e) { return false; }
  }
  // 刷新悬浮按钮显隐菜单项：注销旧项、按当前隐藏态重建文案（已隐藏/显示中），点击切换隐藏状态
  function refreshFabMenu() {
    if (!realReg || !fabAdapter || !IS_TOP_FRAME) return;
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
  // 接入悬浮按钮适配器 a（含 label/isHidden/setHidden），接入后刷新显隐菜单项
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

var PCP = __mkPCPanel('setguard-pc', '设置守护面板');
PCP.bindHotkey('Ctrl+Alt+G');


(function () {
  'use strict';

  /* ===================== 基础 ===================== */

  const IS_MOBILE = false;  // 是否手机版（电脑端恒为 false）
  const W = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;  // 页面真实窗口对象（油猴沙箱外）
  const SEP = '\u0001';     // 存储键内部分隔符：scope + SEP + key，避免与站点自身键名冲突

  const IS_TOP = (function () { try { return window.top === window.self; } catch (e) { return false; } })();  // 是否顶层页（非 iframe）
  const RAW_HOST = (location.hostname || '').toLowerCase();  // 当前完整主机名（小写）
  const HOST = RAW_HOST.replace(/^www\./, '');  // 去掉 www. 后的主机名

  // 多级公共后缀：这些后缀需再往上取一级（如 www.xxx.com.cn 归到 xxx.com.cn）
  const MULTI_SUFFIX = [
    'com.cn', 'net.cn', 'org.cn', 'gov.cn', 'edu.cn',
    'com.hk', 'com.tw', 'com.mo', 'co.jp', 'co.uk',
    'com.au', 'com.kr', 'com.sg', 'co.nz', 'com.br'
  ];

  function baseDomain(host) {  // 取可注册主域（IP 与单段名原样返回）
    if (!host) return '';
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return host;
    if (host.indexOf('.') === -1) return host;
    const p = host.split('.');
    if (p.length <= 2) return host;
    const last2 = p.slice(-2).join('.');
    if (MULTI_SUFFIX.indexOf(last2) !== -1) return p.slice(-3).join('.');
    return last2;
  }

  const SITE = baseDomain(HOST) || HOST || 'unknown';  // 本站主域，规则按它分组存储
  const K_RULES = 'sg:rules:' + SITE;   // 本站规则存储键（storage / cookie / ui 规则）
  const K_WIN = 'sg:window';           // 记录窗口时长（毫秒）设置键
  const K_POS = 'sg:pos:' + SITE;      // 悬浮按钮位置键（本站）
  const K_PANEL_POS = 'sg:panelPos:' + SITE; // 面板悬浮位置键（本站）
  const K_OLD = 'kms:rules:' + SITE;    // 早期原型版本留下的键，读一次做迁移
  const K_WL = 'sg.hosts.wl';           // 本脚本自己的白名单
  const K_BL = 'gt_hosts_bl';           // 与剧集 / 字幕 / 手势三套脚本共用的黑名单
  const K_LEGACY_OFF = 'sg:off';        // 旧版「停用本站」，启动时并入黑名单
  const K_SITES = 'sg.sites';           // 有规则的站点索引，导出「全部」时按它遍历

  /* ===================== 界面语言：中 / EN / FR =====================
     语言偏好存 GM 存储（键 sg-lang），GM 读写不可用时回落 localStorage；默认中文。
     字典以中文原文为键：T() 取译文，TF() 再替换 {占位} 里的动态值；
     规则里保存的类别、模式仍是中文内部值，只在显示时翻译；站点域名、规则 key、时间戳、
     用户输入与状态数据等动态内容不进字典，始终原样显示。 */
  const K_LANG = 'sg-lang';              // 面板语言偏好键（zh / en / fr）
  const LANGS = ['zh', 'en', 'fr'];      // 支持的语言，首个为默认中文
  const LANG_LABEL = { zh: '中', en: 'EN', fr: 'FR' };  // 切换控件上的三段标签

  // 读语言偏好：GM 存储优先，其次 localStorage；空值或非法值回落 zh
  function readLang() {
    let v = '';
    try { v = String(GM_getValue(K_LANG, '') || ''); } catch (e) { v = ''; }
    if (!v) { try { v = String(localStorage.getItem(K_LANG) || ''); } catch (e) { v = ''; } }
    v = String(v).trim().toLowerCase().slice(0, 2);
    return LANGS.indexOf(v) === -1 ? 'zh' : v;
  }

  // 写语言偏好：GM 与 localStorage 双写，任一处失败不影响另一处
  function saveLang(v) {
    LANG = LANGS.indexOf(v) === -1 ? 'zh' : v;
    try { GM_setValue(K_LANG, LANG); } catch (e) {}
    // 写 localStorage 也算脚本自身写入：临时置 bypass，免得被记录页当成站点改动的设置项
    try {
      const prev = bypass;
      bypass = true;
      try { localStorage.setItem(K_LANG, LANG); } catch (e2) {} finally { bypass = prev; }
    } catch (e) {}
  }

  let LANG = readLang();                 // 当前界面语言（zh / en / fr）

  const I18N = {
    en: {
      "站点设置守护": "Settings Guard",
      "未知站点": "Unknown site",
      "规则": "Rules",
      "记录": "Record",
      "名单": "Lists",
      "备份": "Backup",
      "说明": "About",
      "中文": "Chinese",
      "英文": "English",
      "法文": "French",
      "未知": "Unknown",
      "(空)": "(empty)",
      "（空）": "(empty)",
      "其他": "Other",
      "其他设置": "Other settings",
      "开": "On",
      "关": "Off",
      "已静音": "Muted",
      "有声": "Sound on",
      "自动": "Auto",
      "最高": "Highest",
      "杜比视界": "Dolby Vision",
      "简体中文": "Simplified Chinese",
      "繁体中文": "Traditional Chinese",
      "日文": "Japanese",
      "韩文": "Korean",
      "关闭": "Off",
      "隐藏": "Hidden",
      "铺满": "Fill",
      "适应": "Fit",
      "拉伸": "Stretch",
      "默认": "Default",
      "宽屏": "Wide",
      "标准": "Normal",
      "高": "High",
      "中": "Medium",
      "低": "Low",
      "已启用": "Enabled",
      "（cookie）": " (cookie)",
      "、": ", ",
      "；": "; ",
      "黑名单": "Blacklist",
      "整页不启用，脚本不装任何拦截": "Whole page disabled, no guards installed",
      "白名单（自定义）": "Whitelist (custom)",
      "白名单（内置默认）": "Whitelist (built-in)",
      "未列入": "Not listed",
      "不启用，可从下方一键加入白名单": "Disabled; add it to the whitelist below",
      "保持": "Hold",
      "强制": "Force",
      "仅观察": "Observe",
      "点击切换：保持（站点写不进来）/ 强制（替它改写）/ 仅观察": "Click to cycle: Hold (site cannot write) / Force (rewrite with yours) / Observe",
      "自动识别": "Auto-detect",
      "保存": "Save",
      "取消": "Cancel",
      "改": "Edit",
      "改这一项的值": "Edit this value",
      "删": "Del",
      "已删除": "Deleted",
      "已改值，刷新后完整生效": "Value changed; reload to apply fully",
      "原始值：{v}": "Raw value: {v}",
      "模式：{m}{c}": "Mode: {m}{c}",
      "类别：未识别": "Category: unrecognized",
      "原始 key：{k}": "Raw key: {k}",
      "页面回纠正": "UI fix",
      "JSON 数组 · {n} 项": "JSON array · {n} items",
      "JSON 对象 · {n} 项": "JSON object · {n} keys",
      "1 倍（正常）": "1x (normal)",
      "{n} 倍": "{n}x",
      "{n}（秒）": "{n} s",
      "已保存的设置 · {n}": "Saved settings · {n}",
      "storage 规则 · {n}": "storage rules · {n}",
      "cookie 规则 · {n}": "cookie rules · {n}",
      "ui 回纠正 · {n}": "UI fixes · {n}",
      "{cat}（页面回纠正）": "{cat} · UI fix",
      " ｜应为 {v}": " | expected {v}",
      " ｜不应含 {v}": " | must not contain {v}",
      "点 {q}{d}": "Click {q}{d}",
      "限 {v}": "Only {v}",
      "读属性 {v}": "Read attr {v}",
      "{n} 天": "{n} days",
      "手动添加 storage 规则": "Add a storage rule manually",
      "key，例如 player_quality": "key, e.g. player_quality",
      "value（可留空），例如 1080": "value (optional), e.g. 1080",
      "添加": "Add",
      "key 不能为空": "Key cannot be empty",
      "刷新页面": "Reload page",
      "已添加": "Added",
      "手动添加 cookie 规则": "Add a cookie rule manually",
      "cookie 名，例如 quality": "cookie name, e.g. quality",
      "值（可留空），例如 1080p": "value (optional), e.g. 1080p",
      "path，默认 /": "path, default /",
      "有效天数，默认 365": "days valid, default 365",
      "添加 cookie 规则": "Add cookie rule",
      "cookie 名不能为空": "Cookie name cannot be empty",
      "已添加 cookie 规则，刷新后生效": "Cookie rule added; reload to apply",
      "手动添加 ui 回纠正": "Add a UI fix manually",
      "检测选择器，例如 .quality-btn": "check selector, e.g. .quality-btn",
      "要点的选择器，例如 .quality-list li[data-q=\"1080\"]": "click selector, e.g. .quality-list li[data-q=\"1080\"]",
      "期望文本（检测元素里应含），可留空": "expected text (must appear in the checked element), optional",
      "不应含的文本，可留空（填了优先按它判断）": "text that must not appear, optional (takes priority)",
      "限定页面正则，可留空": "page URL regex, optional",
      "添加 ui 规则": "Add UI rule",
      "检测选择器和点击选择器都要填": "Both check and click selectors are required",
      "检测选择器写法不合法": "Invalid check selector",
      "点击选择器写法不合法": "Invalid click selector",
      "限定页面正则不合法": "Invalid page regex",
      "已添加 ui 规则，刷新后生效": "UI rule added; reload to apply",
      "清空": "Clear",
      "清空本站全部规则": "Clear all rules for this site",
      "再点一次确认清空": "Click again to confirm",
      "已清空本站规则（storage / cookie / ui）": "Cleared all rules for this site (storage / cookie / ui)",
      "规则按主域保存（{site}），同主域的页面与 iframe 共用一份。「保持」= 站点怎么写都无效；「强制」= 替它改写成你的值；「仅观察」= 只记录不干预。": "Rules are saved per main domain ({site}); pages and iframes of that domain share them. Hold = the site cannot write new values; Force = rewrite with your value; Observe = record only, never interfere.",
      "想停用本站或加进名单，去「名单」页。": "To disable this site or list it, open the Lists tab.",
      "记录窗口已到，数据仍在，点「结束并分析」": "Recording window closed; data is kept — click Finish & analyze",
      "已记录 {u} 秒（窗口还剩 {l} 秒，到时只是提醒，不会丢数据）": "Recorded {u} s (window left: {l} s; it is only a reminder, no data is lost)",
      "已记录 {u} 秒（窗口已到，数据保留中）": "Recorded {u} s (window reached; data is kept)",
      "第一步 · 抓取": "Step 1 · Capture",
      "正在记录「{h}」。现在去把要记住的设置改一遍，改完回来点结束。": "Recording on \"{h}\". Change the settings you want kept, then come back and click Finish.",
      "结束并分析": "Finish & analyze",
      "放弃": "Discard",
      "开始记录": "Start recording",
      "记录窗口": "Record window",
      "{n} 秒": "{n} s",
      "窗口：{n} 秒": "Window: {n} s",
      "本次改动 · {n} 项（点 chip 勾选 / 取消）": "Changes · {n} (tap a chip to toggle)",
      "本次改动 · 0": "Changes · 0",
      "结束记录后，这里只列出识别为主要设置的项；日志、设备指纹、播放统计等运行态数据已自动排除。\n分数 = 变没变 + 写入次数 + 值形态。": "After recording, only items detected as main settings are listed; runtime data such as logs, device fingerprints and playback stats is excluded automatically.\nScore = changed or not + write count + value shape.",
      "{cat} · {n} 项": "{cat} · {n}",
      "分数 {n}（{lv}）": "Score {n} ({lv})",
      "类别：{cat}": "Category: {cat}",
      "记录前没有这一项": "Absent before recording",
      "原值：{v}": "Before: {v}",
      "写入 {n} 次": "Writes: {n}",
      "取值 {n} 种": "Distinct values: {n}",
      "应用选中": "Apply selected",
      "全选": "Select all",
      "全不选": "Select none",
      "还没勾选任何项：勾好再点「应用选中」": "Nothing is ticked yet: tick some items, then click Apply selected",
      "已启用 {n} 条规则（强制写回，稍后还会自动再刷几次）": "Enabled {n} rules (forced write-back; will re-apply a few more times)",
      "值相对记录前确实变了": "Value really changed since baseline",
      "记录期间新出现": "Appeared during recording",
      "key 名像设置项": "Key name looks like a setting",
      "站点下发配置参数，不是你的设置": "Player-pushed config, not your setting",
      "key 名像运行态数据（日志/指纹/统计等）": "Key name looks like runtime data (logs/fingerprint/stats)",
      "取值 {n} 种，像枚举": "{n} distinct values, looks enumerable",
      "取值 {n} 种，过于发散": "{n} distinct values, too scattered",
      "写入 {n} 次，像进度/心跳": "{n} writes, looks like progress/heartbeat",
      "值像 UUID/时间戳/缓存": "Value looks like UUID/timestamp/cache",
      "还没有保存任何设置。\n在「记录」页改一次设置，或在下面手动添加。": "Nothing saved yet.\nChange a setting on the Record tab, or add a rule manually below.",
      "还没有 storage 规则。\n切到「记录」页，改一次设置让脚本自己找。": "No storage rules yet.\nSwitch to the Record tab and change a setting so the script can find it.",
      "还没有 cookie 规则。\n站点把设置写进 cookie 时才用得上，也可以在下面手动加。": "No cookie rules yet.\nNeeded only when a site stores settings in cookies; you can also add one below.",
      "还没有 ui 规则。\n给「接口下发、存储里看不到」的设置用：检测到选项不对就替它点一下。": "No UI fixes yet.\nFor settings pushed by an API and invisible in storage: if the option looks wrong, the script clicks it for you.",
      "抓不到东西，通常是三种情况：设置写进 IndexedDB；设置由接口参数下发；设置写在本页的另一个 iframe 里——那种情况要打开那个帧的菜单（带 ·域名）单独记录一次。": "If nothing is captured, it is usually one of three cases: the setting is written to IndexedDB; it is pushed via API params; it lives in another iframe of this page — then open that frame's panel (labelled ·domain) and record there separately.",
      "已自动排除日志、指纹、统计等运行态项；列出的主要设置默认已勾（亮边）。点 chip 勾选 / 取消，或先「全选」，勾好后点「应用选中」；悬停 / 长按 chip 看原始 key。": "Runtime items (logs, fingerprints, stats) are excluded automatically; listed main settings are pre-ticked (bright border). Tap a chip to toggle, or Select all, then Apply selected; hover / long-press a chip for the raw key.",
      "已在白名单": "In whitelist",
      "加入白名单": "Add to whitelist",
      "已在黑名单": "In blacklist",
      "加入黑名单": "Add to blacklist",
      "移出名单": "Remove from lists",
      "已加入白名单，同时移出黑名单；刷新后生效": "Added to whitelist and removed from blacklist; reload to apply",
      "已加入黑名单，同时移出白名单；刷新后生效": "Added to blacklist and removed from whitelist; reload to apply",
      "已移出名单；刷新后生效": "Removed from lists; reload to apply",
      "手动添加域名": "Add a domain manually",
      "域名，例如 example.com（带子域会自动归一到主域）": "domain, e.g. example.com (subdomains collapse to the main domain)",
      "把该域名加入白名单": "Add domain to whitelist",
      "把该域名加入黑名单": "Add domain to blacklist",
      "先填域名": "Enter a domain first",
      "已加入白名单：{h}（刷新后生效）": "Added to whitelist: {h} (reload to apply)",
      "已加入黑名单：{h}（刷新后生效）": "Added to blacklist: {h} (reload to apply)",
      "自定义白名单 · {n}": "Custom whitelist · {n}",
      "还没有自定义白名单。\n内置默认白名单已覆盖主流视频站，陌生站用上面的「加入白名单」。": "No custom whitelist entries yet.\nThe built-in list covers major video sites; for an unfamiliar site use Add to whitelist above.",
      "通配：所有站点都启用": "Wildcard: enabled on all sites",
      "已移出白名单": "Removed from whitelist",
      "所有站点启用（*）": "Enable on all sites (*)",
      "取消全站启用": "Disable on all sites",
      "已更新，刷新后生效": "Updated; reload to apply",
      "黑名单 · {n}": "Blacklist · {n}",
      "黑名单为空。\n黑名单优先于白名单，命中的站点整页不启用。": "Blacklist is empty.\nThe blacklist overrides the whitelist: a matching site stays fully disabled.",
      "已移出黑名单": "Removed from blacklist",
      "内置默认白名单 · {n}": "Built-in whitelist · {n}",
      "导出": "Export",
      "导出本页": "Export this page",
      "{how}：{n} 个站点规则 + 名单 {m} 条": "{how}: {n} site rule set(s) + {m} list entries",
      "{how}：{n} 个站点{l}": "{how}: {n} site(s){l}",
      "（{list}…）": " ({list}…)",
      "导出全部站点": "Export all sites",
      "复制全部到剪贴板": "Copy all to clipboard",
      "已复制 {n} 字符": "Copied {n} characters",
      "复制失败，改用导出": "Copy failed; use export instead",
      "导入": "Import",
      "把备份 JSON 粘到这里，或点下面的「选择文件」": "Paste backup JSON here, or choose a file below",
      "选择文件…": "Choose file…",
      "已读入 {f}，点「导入」确认": "Loaded {f}; click Import to confirm",
      "读取文件失败": "Failed to read file",
      "先粘贴 JSON 或选择文件": "Paste JSON or choose a file first",
      "JSON 解析失败：{e}": "JSON parse failed: {e}",
      "不是有效的 JSON 对象": "Not a valid JSON object",
      "不是本脚本的备份（app = {a}）": "Not a backup from this script (app = {a})",
      "备份里既没有 sites 也没有 hosts": "Backup has neither sites nor hosts",
      "导入完成：{s} 站，新增 {a} 项 / 覆盖 {r} 项，名单 +{n} 条（刷新后生效）": "Import done: {s} site(s), {a} added / {r} replaced, {n} list entries added (reload to apply)",
      "云存储不可用（脚本管理器未开放跨站请求）": "Cloud storage unavailable (this userscript manager blocks cross-site requests)",
      "网络错误": "Network error",
      "超时": "Timed out",
      "云存储（WebDAV 直传）": "Cloud storage (direct WebDAV)",
      "填一个支持读取和写入的地址，例如坚果云 WebDAV 的文件链接；口令只存本机，不会写进备份文件。": "Enter a URL that supports reading and writing, e.g. a 坚果云 WebDAV file link; the password stays on this device and is never written into backups.",
      "上传到云": "Upload to cloud",
      "从云恢复": "Restore from cloud",
      "诊断": "Diagnose",
      "诊断中…": "Diagnosing…",
      "地址要以 http:// 或 https:// 开头": "The URL must start with http:// or https://",
      "诊断通过，可以点「上传到云」": "Diagnosis passed, you can upload now",
      "诊断未通过，先按上面第一条错误处理": "Diagnosis failed, fix the first error above",      "请先填写云存储地址": "Fill in the cloud storage URL first",
      "正在上传…": "Uploading…",
      "已上传": "Uploaded",
      "上传失败：": "Upload failed: ",
      "正在读取云端配置…": "Loading from the cloud…",
      "读取失败：": "Load failed: ",
      "云端备份无效": "The cloud backup is invalid",
      "已恢复 {s} 站，刷新后生效": "Restored {s} site(s); reload to apply",
      "用户名": "Username",
      "口令": "Password",
      "云盘同步": "Cloud sync",
      "另存到 OneDrive 文件夹…": "Save into a OneDrive folder…",
      "已取消": "Cancelled",
      "已下载，请手动移到 OneDrive 同步文件夹": "Downloaded; move it to your OneDrive sync folder",
      "已保存到所选文件夹（选 OneDrive 目录即自动同步）": "Saved to the chosen folder (pick a OneDrive folder to sync automatically)",
      "下载": "Downloaded",
      "失败": "Failed",
      "已保存": "Saved",
      "JSON 备份": "JSON backup",
      "快捷键": "Shortcuts",
      "打开 / 关闭本面板": "Open / close this panel",
      "关闭本面板（改值输入框里为取消本次修改）": "Close panel (in the value box: cancel the edit)",
      "改值输入框里保存新值": "Save the new value in the value box",
      "NumpadMultiply（兼容 *）": "NumpadMultiply (or *)",
      "NumpadDivide（兼容 /）": "NumpadDivide (or /)",
      "面板内容上滚": "Scroll panel up",
      "面板内容下滚": "Scroll panel down",
      "当前帧": "Current frame",
      "完整主机名": "Full hostname",
      "主域": "Main domain",
      "规则存储键": "Rules storage key",
      "规则数": "Rules count",
      "本站状态": "Site status",
      "白名单键": "Whitelist key",
      "黑名单键": "Blacklist key",
      "运行平台": "Platform",
      " · 顶层": " · top frame",
      " · iframe": " · iframe",
      "（共用）": " (shared)",
      "手机版": "Mobile",
      "电脑版": "Desktop",
      "storage {s} ／ cookie {c} ／ ui {u}": "storage {s} / cookie {c} / ui {u}",
      "三步用法": "Three steps",
      "能管什么": "What it covers",
      "启用范围": "Where it runs",
      "备份与迁移": "Backup & migration",
      "注意": "Notes",
      "切换为全高": "Switch to full height",
      "切换为半高": "Switch to half height",
      "🧰 工具": "🧰 Tools",
      "⏺ 开始记录设置变化": "⏺ Start recording changes",
      "✅ 结束并分析": "✅ Finish & analyze",
      "💾 备份 / 导入设置": "💾 Backup / import settings",
      "开始记录，改完设置回面板点「结束并分析」": "Recording started; change settings, then click Finish & analyze in the panel",
      "已加入白名单并移出黑名单，刷新生效": "Added to whitelist and removed from blacklist; reload to apply",
      "已加入黑名单并移出白名单，刷新生效": "Added to blacklist and removed from whitelist; reload to apply",
      "已移出名单，刷新生效": "Removed from lists; reload to apply",
      "清晰度": "Quality",
      "音量": "Volume",
      "静音": "Mute",
      "倍速": "Speed",
      "弹幕开关": "Danmaku on/off",
      "弹幕透明度": "Danmaku opacity",
      "弹幕速度": "Danmaku speed",
      "弹幕字号": "Danmaku font size",
      "弹幕区域": "Danmaku area",
      "弹幕屏蔽": "Danmaku filter",
      "弹幕": "Danmaku",
      "字幕开关": "Subtitles on/off",
      "字幕": "Subtitles",
      "画面比例": "Aspect ratio",
      "镜像翻转": "Mirror/flip",
      "自动连播": "Autoplay next",
      "记忆播放": "Resume position",
      "循环": "Loop",
      "画中画": "Picture-in-picture",
      "音轨": "Audio track",
      "亮度": "Brightness",
      "对比度": "Contrast",
      "HDR": "HDR",
      "跳过片头": "Skip intro",
      "全屏": "Fullscreen",
      "音量增强": "Volume boost",
      "存储变更记录": "Storage change log",
      "日志记录": "Log records",
      "站点配置": "Site config",
      "播放器下发配置": "Player-pushed config",
      "偏好开关": "Preference flags",
      "播放器设置": "Player settings",
      "还没有开始记录": "Recording has not started",
      "本站未启用（{s}）：没装任何拦截，规则改了也不生效；去「名单」页加入白名单，刷新后生效。": "Not enabled on this site ({s}): no guards installed, rule changes do nothing. Add the site to the whitelist on the Lists tab, then reload.",
      "模式：{m}": "Mode: {m}",
      "1. 打开站点，点「记录」→「开始记录」；\n2. 把要记住的设置改一遍（清晰度、弹幕、倍速……），别刷新页面；\n3. 点「结束并分析」，勾选候选 →「应用选中」→ 刷新验证。": "1. Open the site, go to Record → Start recording;\n2. Change the settings you want kept (quality, danmaku, speed…); do not reload the page;\n3. Click Finish & analyze, tick the candidates → Apply selected → reload to verify.",
      "能管：localStorage / sessionStorage / cookie 里的设置项，以及页面上可见的选项控件。\n管不了：IndexedDB、请求参数下发的设置（这类改用 ui 回纠正，每次进页面点回去）。\n规则按主域存，同主域的主站、移动站、播放器 iframe 共用一份。": "Covers: settings in localStorage / sessionStorage / cookies, plus visible option controls on the page.\nCannot cover: IndexedDB, or settings pushed via request params (use a UI fix instead, re-clicked on each page load).\nRules are stored per main domain and shared by the desktop site, mobile site and player iframes of that domain.",
      "只在白名单站点运行，内置默认白名单已覆盖国内外主流视频站。\n陌生站点从油猴菜单「名单：一键加入白名单」启用，或在「名单」页操作。\n黑名单优先于白名单，键 gt_hosts_bl 与剧集 / 字幕 / 手势三套脚本共用。": "Runs only on whitelisted sites; the built-in list already covers major video sites worldwide.\nFor other sites, enable it from the userscript menu (Lists: add this site to whitelist) or on the Lists tab.\nThe blacklist overrides the whitelist; its key gt_hosts_bl is shared with the episodes / subtitles / gestures scripts.",
      "「备份」页可以把名单和规则导出成 JSON，或把别处的备份合并进来。\n云同步走「导出到网盘文件夹」，脚本不内置网盘登录：自动同步 OneDrive 需要 Azure 应用注册和 OAuth，浏览器脚本做不成免配置的静默同步。": "The Backup tab exports lists and rules as JSON, or merges a backup made elsewhere.\nFor cloud sync, export into a cloud-drive folder; the script has no built-in account login: silent OneDrive sync needs an Azure app registration and OAuth, which a browser script cannot do without configuration.",
      "「保持」模式下站点永远写不进新值，换清晰度可能无效——那正是要的效果，不接受就切「仅观察」。\n记录期间不要刷新页面，基线快照在内存里。": "In Hold mode the site can never write a new value, so changing quality may do nothing — that is the point; switch to Observe if you do not want it.\nDo not reload while recording: the baseline snapshot lives in memory.",
      "自动同步到 OneDrive 需要你先在 Azure 注册应用、拿 client_id 走 OAuth 授权，浏览器脚本做不到「免配置静默同步」，所以脚本不内置账号登录。\n能用的做法是「导出文件 + 网盘客户端同步」：点「导出」时把保存位置选到 OneDrive 同步文件夹（如 C:\\Users\\你\\OneDrive\\Backup），文件就会被 OneDrive 自动传上去；换机器后从那个文件夹选文件导入即可。\n手机会直接走浏览器下载，把文件放进 OneDrive / 坚果云 / 微云 的同步目录也行。": "Silent OneDrive sync needs an Azure app registration, a client_id and OAuth consent; a browser script cannot do zero-config silent sync, so there is no built-in account login.\nWhat works is export file + drive client sync: save into your OneDrive sync folder (e.g. C:\\Users\\you\\OneDrive\\Backup) and OneDrive uploads it automatically; on another machine, import from that folder.\nOn mobile the file is downloaded by the browser; putting it into OneDrive / Nutstore / Weiyun sync folders works too.",
      "导出会把「名单（白/黑）+ 规则（storage / cookie / ui）」打包成一个 JSON。导入是合并：同站同项以文件里的为准，其余保留，不会清空你现有的东西。": "Export packs the lists (white/black) and rules (storage / cookie / ui) into one JSON. Import merges: for the same site and item the file wins, everything else is kept — nothing is wiped.",
      "内置清单只读，随脚本更新；想强制启用内置站以外的站点，用「加入白名单」。黑名单键与剧集 / 字幕 / 手势三套脚本共用（gt_hosts_bl），在任一处拉黑都会同步生效。": "The built-in list is read-only and ships with the script; to force-enable any other site, use Add to whitelist. The blacklist key gt_hosts_bl is shared with the episodes / subtitles / gestures scripts, so blocking in any of them applies everywhere.",
      "工具（设置守护面板）": "Tools (Settings Guard panel)",
      "设置": "Settings",
      "操作": "Actions",
      "没有额外工具项。": "No extra tools.",
      "设置守护面板": "Settings Guard panel",
      "打开 / 关闭面板": "Open / close the panel",
      "面板上移一屏": "Scroll the panel up one screen",
      "面板下移一屏": "Scroll the panel down one screen",
      "改值输入框内：回车保存，Esc 取消": "In the value editor: Enter saves, Esc cancels",
      "滚动快捷键只在面板打开、焦点不在输入框、未按 Ctrl / Alt 时生效": "Scroll keys work only while the panel is open, focus is outside an input, and Ctrl / Alt are not held",
      "语言": "Language",
      "手势与按钮": "Gestures & buttons",
      "拖动悬浮按钮": "Drag the floating button",
      "改变位置，位置按站点记忆": "Moves it; the position is remembered per site",
      "点按悬浮按钮": "Tap the floating button",
      "打开或关闭面板": "Opens or closes the panel",
      "切换半高 / 全高（标题栏按钮）": "Toggles half / full height (header button)",
      "关闭面板": "Closes the panel",
      "页签": "Tabs",
      "切换规则 / 记录 / 名单 / 备份 / 说明": "Switches between Rules / Record / Lists / Backup / About",
      "候选 chip": "Candidate chip",
      "点按勾选或取消": "Tap to select or clear",
      "面板本身不响应滑动手势：关闭请点 × 按钮": "The panel has no swipe gesture: use the × button to close it",
      "JSON 数组 · 1 项": "JSON array · 1 item",
      "JSON 对象 · 1 项": "JSON object · 1 key",
      "1 天": "1 day",
      "本次改动 · 1 项（点 chip 勾选 / 取消）": "This session · 1 change (tap a chip to select / clear)",
      "{cat} · 1 项": "{cat} · 1 item",
      "已启用 1 条规则（强制写回，稍后还会自动再刷几次）": "Enabled 1 rule (forced write-back; it is re-applied a few more times)",
      "按钮操作": "Buttons",
      "手势": "Gestures"
    },
    fr: {
      "站点设置守护": "Garde des réglages",
      "未知站点": "Site inconnu",
      "规则": "Règles",
      "记录": "Capture",
      "名单": "Listes",
      "备份": "Sauvegarde",
      "说明": "À propos",
      "中文": "Chinois",
      "英文": "Anglais",
      "法文": "Français",
      "未知": "Inconnu",
      "(空)": "(vide)",
      "（空）": "(vide)",
      "其他": "Autre",
      "其他设置": "Autres réglages",
      "开": "Activé",
      "关": "Désactivé",
      "已静音": "En sourdine",
      "有声": "Son actif",
      "自动": "Auto",
      "最高": "Max",
      "杜比视界": "Dolby Vision",
      "简体中文": "Chinois simplifié",
      "繁体中文": "Chinois traditionnel",
      "日文": "Japonais",
      "韩文": "Coréen",
      "关闭": "Désactivé",
      "隐藏": "Masqué",
      "铺满": "Remplir",
      "适应": "Ajuster",
      "拉伸": "Étirer",
      "默认": "Par défaut",
      "宽屏": "Large",
      "标准": "Normal",
      "高": "Élevé",
      "中": "Moyen",
      "低": "Faible",
      "已启用": "Activé",
      "（cookie）": " (cookie)",
      "、": ", ",
      "；": " ; ",
      "黑名单": "Liste noire",
      "整页不启用，脚本不装任何拦截": "Page entière désactivée, aucun garde installé",
      "白名单（自定义）": "Liste blanche (perso)",
      "白名单（内置默认）": "Liste blanche (intégrée)",
      "未列入": "Non listée",
      "不启用，可从下方一键加入白名单": "Désactivé ; ajoutez-le à la liste blanche ci-dessous",
      "保持": "Conserver",
      "强制": "Forcer",
      "仅观察": "Observer",
      "点击切换：保持（站点写不进来）/ 强制（替它改写）/ 仅观察": "Cliquer pour changer : Conserver (le site ne peut pas écrire) / Forcer (réécrit avec la vôtre) / Observer",
      "自动识别": "Détection auto",
      "保存": "Enregistrer",
      "取消": "Annuler",
      "改": "Modif.",
      "改这一项的值": "Modifier cette valeur",
      "删": "Suppr.",
      "已删除": "Supprimé",
      "已改值，刷新后完整生效": "Valeur modifiée ; rechargez pour appliquer",
      "原始值：{v}": "Valeur brute : {v}",
      "模式：{m}{c}": "Mode : {m}{c}",
      "类别：未识别": "Catégorie : non reconnue",
      "原始 key：{k}": "Clé brute : {k}",
      "页面回纠正": "Correc. UI",
      "JSON 数组 · {n} 项": "Tableau JSON · {n} éléments",
      "JSON 对象 · {n} 项": "Objet JSON · {n} clés",
      "1 倍（正常）": "1x (normal)",
      "{n} 倍": "{n}x",
      "{n}（秒）": "{n} s",
      "已保存的设置 · {n}": "Réglages enregistrés · {n}",
      "storage 规则 · {n}": "règles storage · {n}",
      "cookie 规则 · {n}": "règles cookie · {n}",
      "ui 回纠正 · {n}": "correc. UI · {n}",
      "{cat}（页面回纠正）": "{cat} · correc. UI",
      " ｜应为 {v}": " | attendu {v}",
      " ｜不应含 {v}": " | ne doit pas contenir {v}",
      "点 {q}{d}": "Cliquer {q}{d}",
      "限 {v}": "Limite {v}",
      "读属性 {v}": "Lit attribut {v}",
      "{n} 天": "{n} jours",
      "手动添加 storage 规则": "Ajouter une règle storage",
      "key，例如 player_quality": "clé, p. ex. player_quality",
      "value（可留空），例如 1080": "valeur (facultatif), p. ex. 1080",
      "添加": "Ajouter",
      "key 不能为空": "La clé ne peut pas être vide",
      "刷新页面": "Recharger la page",
      "已添加": "Ajouté",
      "手动添加 cookie 规则": "Ajouter une règle cookie",
      "cookie 名，例如 quality": "nom du cookie, p. ex. quality",
      "值（可留空），例如 1080p": "valeur (facultatif), p. ex. 1080p",
      "path，默认 /": "path, par défaut /",
      "有效天数，默认 365": "jours de validité, par défaut 365",
      "添加 cookie 规则": "Ajouter la règle cookie",
      "cookie 名不能为空": "Le nom du cookie ne peut pas être vide",
      "已添加 cookie 规则，刷新后生效": "Règle cookie ajoutée ; rechargez pour appliquer",
      "手动添加 ui 回纠正": "Ajouter une correc. UI",
      "检测选择器，例如 .quality-btn": "sélecteur de vérification, p. ex. .quality-btn",
      "要点的选择器，例如 .quality-list li[data-q=\"1080\"]": "sélecteur à cliquer, p. ex. .quality-list li[data-q=\"1080\"]",
      "期望文本（检测元素里应含），可留空": "texte attendu (présent dans l'élément vérifié), facultatif",
      "不应含的文本，可留空（填了优先按它判断）": "texte interdit, facultatif (prioritaire)",
      "限定页面正则，可留空": "regex d'URL, facultatif",
      "添加 ui 规则": "Ajouter la règle UI",
      "检测选择器和点击选择器都要填": "Les deux sélecteurs sont obligatoires",
      "检测选择器写法不合法": "Sélecteur de vérification invalide",
      "点击选择器写法不合法": "Sélecteur de clic invalide",
      "限定页面正则不合法": "Regex d'URL invalide",
      "已添加 ui 规则，刷新后生效": "Règle UI ajoutée ; rechargez pour appliquer",
      "清空": "Vider",
      "清空本站全部规则": "Effacer toutes les règles du site",
      "再点一次确认清空": "Cliquez encore pour confirmer",
      "已清空本站规则（storage / cookie / ui）": "Règles du site effacées (storage / cookie / ui)",
      "规则按主域保存（{site}），同主域的页面与 iframe 共用一份。「保持」= 站点怎么写都无效；「强制」= 替它改写成你的值；「仅观察」= 只记录不干预。": "Règles enregistrées par domaine principal ({site}) ; les pages et iframes de ce domaine les partagent. Conserver = le site ne peut rien écrire ; Forcer = réécrit avec votre valeur ; Observer = enregistre sans intervenir.",
      "想停用本站或加进名单，去「名单」页。": "Pour désactiver ce site ou l'ajouter à une liste, ouvrez l'onglet Listes.",
      "记录窗口已到，数据仍在，点「结束并分析」": "Fenêtre terminée ; les données restent — cliquez sur Terminer et analyser",
      "已记录 {u} 秒（窗口还剩 {l} 秒，到时只是提醒，不会丢数据）": "Enregistré {u} s (reste {l} s ; simple rappel, aucune donnée perdue)",
      "已记录 {u} 秒（窗口已到，数据保留中）": "Enregistré {u} s (fenêtre atteinte ; données conservées)",
      "第一步 · 抓取": "Étape 1 · Capture",
      "正在记录「{h}」。现在去把要记住的设置改一遍，改完回来点结束。": "Enregistrement sur « {h} ». Modifiez les réglages à conserver, puis revenez cliquer sur Terminer.",
      "结束并分析": "Terminer et analyser",
      "放弃": "Abandonner",
      "开始记录": "Démarrer l'enregistrement",
      "记录窗口": "Fenêtre d'enregistrement",
      "{n} 秒": "{n} s",
      "窗口：{n} 秒": "Fenêtre : {n} s",
      "本次改动 · {n} 项（点 chip 勾选 / 取消）": "Changements · {n} (touchez une puce)",
      "本次改动 · 0": "Changements · 0",
      "结束记录后，这里只列出识别为主要设置的项；日志、设备指纹、播放统计等运行态数据已自动排除。\n分数 = 变没变 + 写入次数 + 值形态。": "Après l'enregistrement, seuls les éléments détectés comme réglages principaux sont listés ; les données d'exécution (journaux, empreintes, statistiques) sont exclues.\nScore = changement + nombre d'écritures + forme de la valeur.",
      "{cat} · {n} 项": "{cat} · {n}",
      "分数 {n}（{lv}）": "Score {n} ({lv})",
      "类别：{cat}": "Catégorie : {cat}",
      "记录前没有这一项": "Absent avant l'enregistrement",
      "原值：{v}": "Avant : {v}",
      "写入 {n} 次": "Écritures : {n}",
      "取值 {n} 种": "Valeurs distinctes : {n}",
      "应用选中": "Appliquer la sélection",
      "全选": "Tout sélectionner",
      "全不选": "Tout désélectionner",
      "还没勾选任何项：勾好再点「应用选中」": "Aucun élément coché : cochez-en, puis Appliquer la sélection",
      "已启用 {n} 条规则（强制写回，稍后还会自动再刷几次）": "{n} règles activées (réécriture forcée ; quelques réapplications suivront)",
      "值相对记录前确实变了": "La valeur a bien changé depuis la référence",
      "记录期间新出现": "Apparu pendant l'enregistrement",
      "key 名像设置项": "Le nom de clé ressemble à un réglage",
      "站点下发配置参数，不是你的设置": "Config poussée par le site, pas votre réglage",
      "key 名像运行态数据（日志/指纹/统计等）": "Le nom de clé ressemble à des données d'exécution (journaux/empreinte/stats)",
      "取值 {n} 种，像枚举": "{n} valeurs distinctes, semble énumérable",
      "取值 {n} 种，过于发散": "{n} valeurs distinctes, trop dispersées",
      "写入 {n} 次，像进度/心跳": "{n} écritures, ressemble à une progression/un heartbeat",
      "值像 UUID/时间戳/缓存": "Valeur type UUID/horodatage/cache",
      "还没有保存任何设置。\n在「记录」页改一次设置，或在下面手动添加。": "Rien d'enregistré.\nModifiez un réglage dans l'onglet Capture, ou ajoutez une règle ci-dessous.",
      "还没有 storage 规则。\n切到「记录」页，改一次设置让脚本自己找。": "Aucune règle storage.\nOuvrez l'onglet Capture et modifiez un réglage pour que le script le détecte.",
      "还没有 cookie 规则。\n站点把设置写进 cookie 时才用得上，也可以在下面手动加。": "Aucune règle cookie.\nUtile seulement si le site stocke ses réglages en cookie ; vous pouvez aussi en ajouter ci-dessous.",
      "还没有 ui 规则。\n给「接口下发、存储里看不到」的设置用：检测到选项不对就替它点一下。": "Aucune correction UI.\nPour les réglages poussés par une API et invisibles dans le stockage : si l'option est fausse, le script clique à votre place.",
      "抓不到东西，通常是三种情况：设置写进 IndexedDB；设置由接口参数下发；设置写在本页的另一个 iframe 里——那种情况要打开那个帧的菜单（带 ·域名）单独记录一次。": "Si rien n'est capturé, c'est en général l'un de ces trois cas : le réglage est écrit dans IndexedDB ; il est poussé via des paramètres d'API ; il vit dans une autre iframe de la page — ouvrez alors le panneau de cette frame (marquée ·domaine) et enregistrez séparément.",
      "已自动排除日志、指纹、统计等运行态项；列出的主要设置默认已勾（亮边）。点 chip 勾选 / 取消，或先「全选」，勾好后点「应用选中」；悬停 / 长按 chip 看原始 key。": "Les éléments d'exécution (journaux, empreintes, stats) sont exclus automatiquement ; les réglages principaux sont cochés d'office (bordure vive). Touchez une puce pour basculer, ou Tout sélectionner, puis Appliquer la sélection ; survolez / appuyez longuement pour la clé brute.",
      "已在白名单": "En liste blanche",
      "加入白名单": "Ajouter à la liste blanche",
      "已在黑名单": "En liste noire",
      "加入黑名单": "Ajouter à la liste noire",
      "移出名单": "Retirer des listes",
      "已加入白名单，同时移出黑名单；刷新后生效": "Ajouté à la liste blanche, retiré de la liste noire ; rechargez pour appliquer",
      "已加入黑名单，同时移出白名单；刷新后生效": "Ajouté à la liste noire, retiré de la liste blanche ; rechargez pour appliquer",
      "已移出名单；刷新后生效": "Retiré des listes ; rechargez pour appliquer",
      "手动添加域名": "Ajouter un domaine",
      "域名，例如 example.com（带子域会自动归一到主域）": "domaine, p. ex. example.com (les sous-domaines sont ramenés au domaine principal)",
      "把该域名加入白名单": "Ajouter ce domaine à la liste blanche",
      "把该域名加入黑名单": "Ajouter ce domaine à la liste noire",
      "先填域名": "Renseignez d'abord un domaine",
      "已加入白名单：{h}（刷新后生效）": "Ajouté à la liste blanche : {h} (rechargez pour appliquer)",
      "已加入黑名单：{h}（刷新后生效）": "Ajouté à la liste noire : {h} (rechargez pour appliquer)",
      "自定义白名单 · {n}": "Liste blanche perso · {n}",
      "还没有自定义白名单。\n内置默认白名单已覆盖主流视频站，陌生站用上面的「加入白名单」。": "Aucune entrée perso.\nLa liste intégrée couvre les principaux sites vidéo ; pour un site inconnu, utilisez Ajouter à la liste blanche ci-dessus.",
      "通配：所有站点都启用": "Joker : activé sur tous les sites",
      "已移出白名单": "Retiré de la liste blanche",
      "所有站点启用（*）": "Activer sur tous les sites (*)",
      "取消全站启用": "Désactiver partout",
      "已更新，刷新后生效": "Mis à jour ; rechargez pour appliquer",
      "黑名单 · {n}": "Liste noire · {n}",
      "黑名单为空。\n黑名单优先于白名单，命中的站点整页不启用。": "Liste noire vide.\nLa liste noire prime sur la liste blanche : un site correspondant reste désactivé.",
      "已移出黑名单": "Retiré de la liste noire",
      "内置默认白名单 · {n}": "Liste blanche intégrée · {n}",
      "导出": "Exporter",
      "导出本页": "Exporter cette page",
      "{how}：{n} 个站点规则 + 名单 {m} 条": "{how} : {n} jeu(x) de règles + {m} entrées de liste",
      "{how}：{n} 个站点{l}": "{how} : {n} site(s){l}",
      "（{list}…）": " ({list}…)",
      "导出全部站点": "Exporter tous les sites",
      "复制全部到剪贴板": "Tout copier",
      "已复制 {n} 字符": "{n} caractères copiés",
      "复制失败，改用导出": "Copie impossible ; utilisez l'export",
      "导入": "Importer",
      "把备份 JSON 粘到这里，或点下面的「选择文件」": "Collez le JSON ici, ou choisissez un fichier ci-dessous",
      "选择文件…": "Choisir un fichier…",
      "已读入 {f}，点「导入」确认": "{f} chargé ; cliquez sur Importer pour confirmer",
      "读取文件失败": "Lecture du fichier impossible",
      "先粘贴 JSON 或选择文件": "Collez un JSON ou choisissez un fichier",
      "JSON 解析失败：{e}": "Échec d'analyse JSON : {e}",
      "不是有效的 JSON 对象": "Objet JSON invalide",
      "不是本脚本的备份（app = {a}）": "Sauvegarde d'un autre script (app = {a})",
      "备份里既没有 sites 也没有 hosts": "La sauvegarde n'a ni sites ni hosts",
      "导入完成：{s} 站，新增 {a} 项 / 覆盖 {r} 项，名单 +{n} 条（刷新后生效）": "Import terminé : {s} site(s), {a} ajout(s) / {r} remplacement(s), {n} entrées de liste (rechargez pour appliquer)",
      "云存储不可用（脚本管理器未开放跨站请求）": "Stockage cloud indisponible (ce gestionnaire bloque les requêtes intersites)",
      "网络错误": "Erreur réseau",
      "超时": "Délai dépassé",
      "云存储（WebDAV 直传）": "Stockage cloud (WebDAV direct)",
      "填一个支持读取和写入的地址，例如坚果云 WebDAV 的文件链接；口令只存本机，不会写进备份文件。": "Indiquez une URL lisible et inscriptible, p. ex. un fichier WebDAV 坚果云 ; le mot de passe reste sur cet appareil et n'est jamais écrit dans les sauvegardes.",
      "上传到云": "Envoyer vers le cloud",
      "从云恢复": "Restaurer depuis le cloud",
      "诊断": "Diagnostic",
      "诊断中…": "Diagnostic en cours…",
      "地址要以 http:// 或 https:// 开头": "L’URL doit commencer par http:// ou https://",
      "诊断通过，可以点「上传到云」": "Diagnostic réussi, vous pouvez envoyer",
      "诊断未通过，先按上面第一条错误处理": "Diagnostic échoué, corrigez d’abord la première erreur",      "请先填写云存储地址": "Indiquez d'abord l'URL du stockage cloud",
      "正在上传…": "Envoi…",
      "已上传": "Envoyé",
      "上传失败：": "Échec de l'envoi : ",
      "正在读取云端配置…": "Lecture de la configuration cloud…",
      "读取失败：": "Échec de la lecture : ",
      "云端备份无效": "La sauvegarde cloud est invalide",
      "已恢复 {s} 站，刷新后生效": "{s} site(s) restauré(s) ; rechargez pour appliquer",
      "用户名": "Utilisateur",
      "口令": "Mot de passe",
      "云盘同步": "Synchro cloud",
      "另存到 OneDrive 文件夹…": "Enregistrer dans un dossier OneDrive…",
      "已取消": "Annulé",
      "已下载，请手动移到 OneDrive 同步文件夹": "Téléchargé ; déplacez-le dans votre dossier OneDrive",
      "已保存到所选文件夹（选 OneDrive 目录即自动同步）": "Enregistré dans le dossier choisi (choisissez OneDrive pour une synchro auto)",
      "下载": "Téléchargé",
      "失败": "Échec",
      "已保存": "Enregistré",
      "JSON 备份": "Sauvegarde JSON",
      "快捷键": "Raccourcis",
      "打开 / 关闭本面板": "Ouvrir / fermer le panneau",
      "关闭本面板（改值输入框里为取消本次修改）": "Fermer le panneau (dans la zone de valeur : annuler)",
      "改值输入框里保存新值": "Enregistrer la nouvelle valeur",
      "NumpadMultiply（兼容 *）": "NumpadMultiply (ou *)",
      "NumpadDivide（兼容 /）": "NumpadDivide (ou /)",
      "面板内容上滚": "Défiler le panneau vers le haut",
      "面板内容下滚": "Défiler le panneau vers le bas",
      "当前帧": "Frame actuelle",
      "完整主机名": "Hôte complet",
      "主域": "Domaine principal",
      "规则存储键": "Clé de stockage des règles",
      "规则数": "Nombre de règles",
      "本站状态": "État du site",
      "白名单键": "Clé liste blanche",
      "黑名单键": "Clé liste noire",
      "运行平台": "Plateforme",
      " · 顶层": " · frame principale",
      " · iframe": " · iframe",
      "（共用）": " (partagée)",
      "手机版": "Mobile",
      "电脑版": "Bureau",
      "storage {s} ／ cookie {c} ／ ui {u}": "storage {s} / cookie {c} / ui {u}",
      "三步用法": "Trois étapes",
      "能管什么": "Ce qu'il gère",
      "启用范围": "Où il s'exécute",
      "备份与迁移": "Sauvegarde et migration",
      "注意": "Remarques",
      "切换为全高": "Passer en pleine hauteur",
      "切换为半高": "Passer en demi-hauteur",
      "🧰 工具": "🧰 Outils",
      "⏺ 开始记录设置变化": "⏺ Démarrer la capture",
      "✅ 结束并分析": "✅ Terminer et analyser",
      "💾 备份 / 导入设置": "💾 Sauvegarde / import",
      "开始记录，改完设置回面板点「结束并分析」": "Capture lancée ; modifiez les réglages puis cliquez sur Terminer et analyser",
      "已加入白名单并移出黑名单，刷新生效": "Ajouté à la liste blanche, retiré de la liste noire ; rechargez",
      "已加入黑名单并移出白名单，刷新生效": "Ajouté à la liste noire, retiré de la liste blanche ; rechargez",
      "已移出名单，刷新生效": "Retiré des listes ; rechargez",
      "清晰度": "Qualité",
      "音量": "Volume",
      "静音": "Muet",
      "倍速": "Vitesse",
      "弹幕开关": "Danmaku on/off",
      "弹幕透明度": "Opacité danmaku",
      "弹幕速度": "Vitesse danmaku",
      "弹幕字号": "Taille danmaku",
      "弹幕区域": "Zone danmaku",
      "弹幕屏蔽": "Filtre danmaku",
      "弹幕": "Danmaku",
      "字幕开关": "Sous-titres on/off",
      "字幕": "Sous-titres",
      "画面比例": "Format d'image",
      "镜像翻转": "Miroir/inverser",
      "自动连播": "Lecture auto",
      "记忆播放": "Reprise",
      "循环": "Boucle",
      "画中画": "Image dans l'image",
      "音轨": "Piste audio",
      "亮度": "Luminosité",
      "对比度": "Contraste",
      "HDR": "HDR",
      "跳过片头": "Sauter l'intro",
      "全屏": "Plein écran",
      "音量增强": "Boost volume",
      "存储变更记录": "Journal de stockage",
      "日志记录": "Journaux",
      "站点配置": "Config du site",
      "播放器下发配置": "Config poussée",
      "偏好开关": "Indicateurs de préférence",
      "播放器设置": "Réglages du lecteur",
      "还没有开始记录": "Aucun enregistrement en cours",
      "本站未启用（{s}）：没装任何拦截，规则改了也不生效；去「名单」页加入白名单，刷新后生效。": "Non activé sur ce site ({s}) : aucun garde installé, les règles ne s'appliquent pas. Ajoutez le site à la liste blanche (onglet Listes), puis rechargez.",
      "模式：{m}": "Mode : {m}",
      "1. 打开站点，点「记录」→「开始记录」；\n2. 把要记住的设置改一遍（清晰度、弹幕、倍速……），别刷新页面；\n3. 点「结束并分析」，勾选候选 →「应用选中」→ 刷新验证。": "1. Ouvrez le site, onglet Capture → Démarrer l'enregistrement ;\n2. Modifiez les réglages à conserver (qualité, danmaku, vitesse…) sans recharger la page ;\n3. Cliquez sur Terminer et analyser, cochez les candidats → Appliquer la sélection → rechargez pour vérifier.",
      "能管：localStorage / sessionStorage / cookie 里的设置项，以及页面上可见的选项控件。\n管不了：IndexedDB、请求参数下发的设置（这类改用 ui 回纠正，每次进页面点回去）。\n规则按主域存，同主域的主站、移动站、播放器 iframe 共用一份。": "Couvre : les réglages dans localStorage / sessionStorage / cookies, et les contrôles d'options visibles.\nNe couvre pas : IndexedDB ni les réglages poussés via des paramètres de requête (utilisez une correction UI, recliquée à chaque chargement).\nLes règles sont stockées par domaine principal et partagées par le site principal, le site mobile et les iframes du lecteur.",
      "只在白名单站点运行，内置默认白名单已覆盖国内外主流视频站。\n陌生站点从油猴菜单「名单：一键加入白名单」启用，或在「名单」页操作。\n黑名单优先于白名单，键 gt_hosts_bl 与剧集 / 字幕 / 手势三套脚本共用。": "Ne s'exécute que sur les sites en liste blanche ; la liste intégrée couvre déjà les principaux sites vidéo.\nPour un autre site, activez-le depuis le menu du gestionnaire (Listes : ajouter ce site à la liste blanche) ou dans l'onglet Listes.\nLa liste noire prime ; sa clé gt_hosts_bl est partagée avec les scripts épisodes / sous-titres / gestes.",
      "「备份」页可以把名单和规则导出成 JSON，或把别处的备份合并进来。\n云同步走「导出到网盘文件夹」，脚本不内置网盘登录：自动同步 OneDrive 需要 Azure 应用注册和 OAuth，浏览器脚本做不成免配置的静默同步。": "L'onglet Sauvegarde exporte listes et règles en JSON, ou fusionne une sauvegarde externe.\nPour la synchro cloud, exportez dans un dossier de drive ; le script n'intègre aucun compte : la synchro silencieuse OneDrive exige une app Azure et OAuth, impossible sans configuration dans un script navigateur.",
      "「保持」模式下站点永远写不进新值，换清晰度可能无效——那正是要的效果，不接受就切「仅观察」。\n记录期间不要刷新页面，基线快照在内存里。": "En mode Conserver, le site ne peut jamais écrire de nouvelle valeur : changer la qualité peut rester sans effet — c'est voulu ; passez en Observer sinon.\nNe rechargez pas la page pendant l'enregistrement : l'instantané de référence est en mémoire.",
      "自动同步到 OneDrive 需要你先在 Azure 注册应用、拿 client_id 走 OAuth 授权，浏览器脚本做不到「免配置静默同步」，所以脚本不内置账号登录。\n能用的做法是「导出文件 + 网盘客户端同步」：点「导出」时把保存位置选到 OneDrive 同步文件夹（如 C:\\Users\\你\\OneDrive\\Backup），文件就会被 OneDrive 自动传上去；换机器后从那个文件夹选文件导入即可。\n手机会直接走浏览器下载，把文件放进 OneDrive / 坚果云 / 微云 的同步目录也行。": "La synchro silencieuse OneDrive exige une app Azure, un client_id et un consentement OAuth ; un script navigateur ne peut pas faire de synchro silencieuse sans configuration, d'où l'absence de compte intégré.\nLa solution qui marche : exporter un fichier + laisser le client du drive le synchroniser. À l'export, choisissez votre dossier OneDrive (p. ex. C:\\Users\\vous\\OneDrive\\Backup) : OneDrive l'envoie automatiquement ; sur une autre machine, importez depuis ce dossier.\nSur mobile, le fichier est téléchargé par le navigateur ; le placer dans un dossier synchronisé OneDrive / Nutstore / Weiyun fonctionne aussi.",
      "导出会把「名单（白/黑）+ 规则（storage / cookie / ui）」打包成一个 JSON。导入是合并：同站同项以文件里的为准，其余保留，不会清空你现有的东西。": "L'export regroupe les listes (blanche/noire) et les règles (storage / cookie / ui) dans un seul JSON. L'import fusionne : pour un même site et un même élément, le fichier gagne, le reste est conservé — rien n'est effacé.",
      "内置清单只读，随脚本更新；想强制启用内置站以外的站点，用「加入白名单」。黑名单键与剧集 / 字幕 / 手势三套脚本共用（gt_hosts_bl），在任一处拉黑都会同步生效。": "La liste intégrée est en lecture seule et suit les mises à jour ; pour forcer un autre site, utilisez Ajouter à la liste blanche. La clé gt_hosts_bl est partagée avec les scripts épisodes / sous-titres / gestes : un blocage dans l'un s'applique partout.",
      "工具（设置守护面板）": "Outils (panneau du garde de réglages)",
      "设置": "Paramètres",
      "操作": "Actions",
      "没有额外工具项。": "Aucun outil supplémentaire.",
      "设置守护面板": "Panneau du garde de réglages",
      "打开 / 关闭面板": "Ouvrir / fermer le panneau",
      "面板上移一屏": "Défiler le panneau d'un écran vers le haut",
      "面板下移一屏": "Défiler le panneau d'un écran vers le bas",
      "改值输入框内：回车保存，Esc 取消": "Dans l'éditeur de valeur : Entrée enregistre, Échap annule",
      "滚动快捷键只在面板打开、焦点不在输入框、未按 Ctrl / Alt 时生效": "Les touches de défilement n'agissent que si le panneau est ouvert, que le focus n'est pas dans un champ et que Ctrl / Alt ne sont pas enfoncés",
      "语言": "Langue",
      "手势与按钮": "Gestes et boutons",
      "拖动悬浮按钮": "Faire glisser le bouton flottant",
      "改变位置，位置按站点记忆": "Le déplace ; la position est mémorisée par site",
      "点按悬浮按钮": "Toucher le bouton flottant",
      "打开或关闭面板": "Ouvre ou ferme le panneau",
      "切换半高 / 全高（标题栏按钮）": "Bascule demi-hauteur / pleine hauteur (bouton d'en-tête)",
      "关闭面板": "Ferme le panneau",
      "页签": "Onglets",
      "切换规则 / 记录 / 名单 / 备份 / 说明": "Passe entre Règles / Enregistrement / Listes / Sauvegarde / À propos",
      "候选 chip": "Puce candidate",
      "点按勾选或取消": "Toucher pour cocher ou décocher",
      "面板本身不响应滑动手势：关闭请点 × 按钮": "Le panneau ne réagit pas au balayage : utilisez le bouton × pour le fermer",
      "JSON 数组 · 1 项": "Tableau JSON · 1 élément",
      "JSON 对象 · 1 项": "Objet JSON · 1 clé",
      "1 天": "1 jour",
      "本次改动 · 1 项（点 chip 勾选 / 取消）": "Cette capture · 1 changement (touchez une puce pour cocher / décocher)",
      "{cat} · 1 项": "{cat} · 1 élément",
      "已启用 1 条规则（强制写回，稍后还会自动再刷几次）": "1 règle activée (écriture forcée ; elle est réappliquée plusieurs fois)",
      "按钮操作": "Boutons",
      "手势": "Gestes"
    }
  };

  // 取译文：中文直接返回原文；未收录的字符串回落中文，避免出现空白
  function T(s) {
    const text = String(s == null ? '' : s);
    if (LANG === 'zh') return text;
    const d = I18N[LANG];
    return (d && Object.prototype.hasOwnProperty.call(d, text)) ? d[text] : text;
  }

  // 取译文并替换 {name} 占位（域名、计数、类别等动态部分）
  function TF(s, vars) {
    let out = T(s);
    if (vars) Object.keys(vars).forEach(function (k) {
      out = out.split('{' + k + '}').join(String(vars[k]));
    });
    return out;
  }

  // 计数文案：n === 1 时改用单数词条（字典里把 {n} 换成 1 的那条），避免英文 / 法文出现「1 items」
  function TCount(zhKey, n, vars) {
    if (n === 1 && String(zhKey).indexOf('{n}') !== -1) return TF(String(zhKey).split('{n}').join('1'), vars);
    return TF(zhKey, vars);
  }

  /* ---------- 补译：面板重建后兜底翻译漏网文本与属性 ----------
     面板文案在建造时已由 T()/TF() 译好，这里只补两类：动态插入 / 重建后的节点，以及
     title、placeholder、aria-label、alt 等属性。原文与上次写入的译文一起记进 WeakMap：
     切回中文时按原文还原；节点被别处改过（倒计时、状态行这类动态文本）就丢掉旧记录，
     绝不用旧值覆盖新内容。 */
  const i18nTextOrig = new WeakMap();    // 文本节点 -> { orig: 中文原文, out: 上次写入的译文 }
  const i18nAttrOrig = new WeakMap();    // 元素 -> { 属性名: { orig, out } }
  const I18N_ATTRS = ['title', 'placeholder', 'aria-label', 'alt'];
  let i18nBusy = false;                  // 正在改写的标记，避免 observer 自激

  // 当前语言下 core 的译文；没有对应词条时返回 null（表示这段文案不归字典管）
  function i18nHit(core) {
    if (LANG === 'zh') return null;
    const d = I18N[LANG];
    return (d && Object.prototype.hasOwnProperty.call(d, core)) ? d[core] : null;
  }

  // 文本节点：整段精确命中字典才替换，首尾空白原样保留
  function i18nTextNode(node) {
    const cur = node.nodeValue;
    if (!cur || !String(cur).trim()) return;
    const rec = i18nTextOrig.get(node);
    if (rec && rec.out === cur) {
      // 上次写入的译文还在：切回中文就还原原文，其它情况不动
      if (LANG === 'zh') node.nodeValue = rec.orig;
      return;
    }
    // 节点被别处改过（动态文本）：旧记录作废，按当前内容重新判定
    const core = String(cur).trim();
    const hit = i18nHit(core);
    if (hit == null) { i18nTextOrig.delete(node); return; }
    const at = String(cur).indexOf(core);
    const out = String(cur).slice(0, at) + hit + String(cur).slice(at + core.length);
    i18nTextOrig.set(node, { orig: cur, out: out });
    node.nodeValue = out;
  }

  // 元素属性：title / placeholder / aria-label / alt 整段精确命中才替换
  function i18nAttrs(el) {
    if (!el || el.nodeType !== 1 || !el.getAttribute) return;
    let rec = i18nAttrOrig.get(el);
    for (let i = 0; i < I18N_ATTRS.length; i++) {
      const name = I18N_ATTRS[i];
      const val = el.getAttribute(name);
      if (val == null || !String(val).trim()) continue;
      if (!rec) { rec = {}; i18nAttrOrig.set(el, rec); }
      const saved = rec[name];
      if (saved && saved.out === val) {
        if (LANG === 'zh') el.setAttribute(name, saved.orig);
        continue;
      }
      const hit = i18nHit(String(val).trim());
      if (hit == null) { if (saved) delete rec[name]; continue; }
      rec[name] = { orig: val, out: hit };
      el.setAttribute(name, hit);
    }
  }

  // 深度遍历 root 的文本节点与属性；不增删节点、不改结构，跳过脚本 / 样式 / 输入框 / 代码块
  function i18nApply(root) {
    if (!root || !root.childNodes) return;
    i18nBusy = true;
    try {
      const walk = function (node) {
        if (!node) return;
        if (node.nodeType === 3) { i18nTextNode(node); return; }
        if (node.nodeType !== 1) return;
        const tag = String(node.nodeName || '').toUpperCase();
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'CODE' || tag === 'PRE') return;
        i18nAttrs(node);
        const kids = node.childNodes;
        if (!kids) return;
        for (let i = 0; i < kids.length; i++) walk(kids[i]);
      };
      const kids = root.childNodes;
      for (let i = 0; i < kids.length; i++) walk(kids[i]);
    } finally { i18nBusy = false; }
  }

  // 语言按钮选中态：按当前 LANG 给 data-lang 对应的按钮加 .on，其余去掉
  function i18nSyncLangBtns() {
    try {
      if (!state.ui || !state.ui.shadow) return;
      const btns = state.ui.shadow.querySelectorAll('[data-lang]');
      for (let i = 0; i < btns.length; i++) {
        const on = btns[i].getAttribute('data-lang') === LANG;
        if (on) btns[i].classList.add('on'); else btns[i].classList.remove('on');
      }
    } catch (e) {}
  }

  // 补译脚本自己的 UI（阴影根里的面板 / 悬浮按钮 / 提示），并同步语言按钮状态
  function i18nApplyAll() {
    try { if (state.ui && state.ui.shadow) i18nApply(state.ui.shadow); } catch (e) {}
    i18nSyncLangBtns();
  }

  /* MutationObserver 兜底：面板重建或动态插入节点后自动补译；
     childList + characterData + 属性，rAF 去抖，回调只改文本 / 属性，不改结构。 */
  let i18nObs = null;
  let i18nRaf = 0;
  function i18nObserve(root) {
    if (!root || i18nObs || typeof MutationObserver !== 'function') return;
    const raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
    i18nObs = new MutationObserver(function () {
      if (i18nBusy || i18nRaf) return;   // 自己改写触发的回调直接跳过，避免自激
      i18nRaf = raf(function () { i18nRaf = 0; i18nApplyAll(); });
    });
    try {
      i18nObs.observe(root, {
        childList: true, characterData: true, subtree: true,
        attributes: true, attributeFilter: I18N_ATTRS
      });
    } catch (e) {}
  }


  /* 内置默认白名单：国内外主流视频站 + 小众站，命中即启用，不需要手动维护。
     条目写裸域即可，匹配时自动包含子域（m.iyf.tv 命中 iyf.tv）。 */
  const DEFAULT_WL = [
    // —— 国内 ——
    'bilibili.com',      // 哔哩哔哩
    'b23.tv',            // 哔哩哔哩短链
    'acfun.cn',          // A 站（AcFun）
    'iqiyi.com',         // 爱奇艺
    'iq.com',            // 爱奇艺（短域）
    'youku.com',         // 优酷
    'v.qq.com',          // 腾讯视频
    'film.qq.com',       // 腾讯视频影视频道
    'mgtv.com',          // 芒果 TV
    'sohu.com',          // 搜狐视频
    'tv.sohu.com',       // 搜狐视频频道
    'le.com',            // 乐视视频
    '1905.com',          // 电影网（1905）
    'pptv.com',          // PP 视频（聚力）
    'douyin.com',        // 抖音
    'iesdouyin.com',     // 抖音分享页
    'ixigua.com',        // 西瓜视频
    'kuaishou.com',      // 快手
    'haokan.baidu.com',  // 百度好看视频
    'miguvideo.com',     // 咪咕视频
    'wasu.tv',           // 华数 TV
    'cntv.cn',           // 央视网（CNTV）
    'cctv.com',          // 央视网
    'yangshipin.cn',     // 央视频
    // —— 海外 ——
    'youtube.com',       // YouTube
    'youtu.be',          // YouTube 短链
    'netflix.com',       // 网飞（Netflix）
    'disneyplus.com',    // 迪士尼+（Disney+）
    'hulu.com',          // Hulu
    'primevideo.com',    // 亚马逊 Prime Video
    'max.com',           // Max（原 HBO Max）
    'hbomax.com',        // HBO Max
    'peacocktv.com',     // 孔雀（Peacock）
    'paramountplus.com', // 派拉蒙+（Paramount+）
    'twitch.tv',         // Twitch 直播
    'vimeo.com',         // Vimeo
    'dailymotion.com',   // Dailymotion
    'crunchyroll.com',   // Crunchyroll 动漫
    'niconico.jp',       // Niconico（日站）
    'nicovideo.jp',      // Niconico 动画
    'abema.tv',          // Abema（日站）
    'viki.com',          // Viki 海外剧
    'wetv.vip',          // 腾讯视频海外版（WeTV）
    'bilibili.tv',       // 哔哩哔哩海外站
    'ted.com',           // TED 演讲
    'weverse.io',        // Weverse 韩团社区
    // —— 小众（按需补充）——
    'olevod.com',        // 欧乐影视
    'iyf.tv',            // 我爱影视
    'huaren.live',       // 华人直播
    'kubb.tv',           // KUBB 影视
    'szctv.com',         // 长城影视
    'ondemandchina.com'  // 华语点播
  ];

  const WIN_OPTS = [60000, 180000, 300000];  // 记录窗口可选时长（毫秒）：1 分钟 / 3 分钟 / 5 分钟

  // 归一化域名：去协议、去 www.、去路径查询、去通配 *.、去端口，统一小写
  function normHost(v) {
    return String(v || '').trim().toLowerCase()
      .replace(/^[a-z]+:\/\//, '')
      .replace(/^www\./, '')
      .replace(/[\/?#].*$/, '')
      .replace(/^\*\./, '')
      .replace(/:\d+$/, '');
  }

  // 读取 JSON 配置键（GM 存储），解析失败或缺省返回 dflt
  function jget(key, dflt) {
    try {
      const raw = GM_getValue(key, '');
      if (!raw) return dflt;
      const v = JSON.parse(raw);
      return (v === null || v === undefined) ? dflt : v;
    } catch (e) { return dflt; }
  }

  // 写入 JSON 配置键（GM 存储），序列化为字符串
  function jset(key, val) {
    try { GM_setValue(key, JSON.stringify(val)); } catch (e) {}
  }

  /* 名单读写：localStorage 与 GM 存储双写。读取以 localStorage 为准（两份脚本都写它，
     电脑版 / 手机版才能读到同一份名单），GM 只作兜底（站点禁用 localStorage 时）。
     删除会同时写两侧，所以不会出现「一边删了另一边又读回来」。 */
  function readList(key) {
    const parse = function (raw) {
      if (Array.isArray(raw)) return raw;
      if (typeof raw === 'string' && raw.trim()) {
        try {
          const j = JSON.parse(raw);
          if (Array.isArray(j)) return j;
        } catch (e) { return raw.split(/[\r\n,;\s]+/); }
      }
      return [];
    };
    let ls = null, gm = null;
    try { ls = localStorage.getItem(key); } catch (e) {}
    try { gm = GM_getValue(key, ''); } catch (e) {}
    const arr = parse(ls).length ? parse(ls) : parse(gm);
    return arr.map(normHost).filter(Boolean)
      .filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
  }

  // 写名单：归一化、去重、排序后双写 GM 存储与 localStorage（bypass 标记避免被自身拦截回环）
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

  // 判断域名是否在名单内：含通配 * 视为全站命中；支持子域匹配（h 以 .e 结尾）
  function listHas(list, host) {
    const h = normHost(host || HOST);
    if (!h) return false;
    if (list.indexOf('*') !== -1) return true;
    return list.some(function (e) { return h === e || h.slice(-(e.length + 1)) === ('.' + e); });
  }

  // 自定义白名单 / 黑名单读取
  function wlCustom() { return readList(K_WL); }
  function blCustom() { return readList(K_BL); }
  // 是否在内置默认白名单 / 自定义白名单 / 黑名单
  function inBuiltinWl(h) { return listHas(DEFAULT_WL, h); }
  function inCustomWl(h) { return listHas(wlCustom(), h); }
  function inBl(h) { return listHas(blCustom(), h); }
  // 把域名加入 / 移出 白名单、黑名单
  function wlAdd(h) { writeList(K_WL, wlCustom().concat([normHost(h)])); }
  function wlDrop(h) { const n = normHost(h); writeList(K_WL, wlCustom().filter(function (x) { return x !== n; })); }
  function blAdd(h) { writeList(K_BL, blCustom().concat([normHost(h)])); }
  function blDrop(h) { const n = normHost(h); writeList(K_BL, blCustom().filter(function (x) { return x !== n; })); }

  // 本站是否启用：黑名单优先，命中即不启用；否则需在自定义或内置白名单内
  function enabled() {
    const h = normHost(HOST);
    if (!h) return false;
    if (inBl(h)) return false;
    return inCustomWl(h) || inBuiltinWl(h);
  }

  // 本站状态说明：返回标签 t、说明 d、配色档 cls（low 灰 / mid 中 / hi 高亮）
  function stateInfo() {
    const h = normHost(HOST);
    if (inBl(h)) return { t: '黑名单', d: '整页不启用，脚本不装任何拦截', cls: 'low' };
    if (inCustomWl(h)) return { t: '白名单（自定义）', d: '已启用', cls: 'hi' };
    if (inBuiltinWl(h)) return { t: '白名单（内置默认）', d: '已启用', cls: 'hi' };
    return { t: '未列入', d: '不启用，可从下方一键加入白名单', cls: 'mid' };
  }

  // 运行时状态：cfg 本站规则 / rec 本次记录快照 / cands 候选改动 / tab 当前面板页 / ui 面板元素 / toastTimer 提示计时 / recTimer 记录倒计时
  const state = {
    cfg: null,
    rec: null,
    cands: [],
    tab: 'rules',
    ui: null,
    toastTimer: null,
    recTimer: null
  };

  let WIN_MS = Number(GM_getValue(K_WIN, 60000));  // 记录窗口时长（毫秒），非法值回落 60 秒
  if (!WIN_MS || WIN_OPTS.indexOf(WIN_MS) === -1) WIN_MS = 60000;

  // 旧版迁移：把「停用本站」旧键并入共用黑名单，随后清空旧键
  function offListMigrate() {
    const old = jget(K_LEGACY_OFF, []);
    if (Array.isArray(old) && old.length) {
      writeList(K_BL, blCustom().concat(old));
      jset(K_LEGACY_OFF, []);
    }
  }

  /* ===================== 规则存取 ===================== */

  // 规范化规则：只保留带键名的 storage/cookie 项与带选择器的 ui 项，其余丢弃
  function normalize(cfg) {
    const o = (cfg && typeof cfg === 'object') ? cfg : {};
    o.storage = Array.isArray(o.storage) ? o.storage.filter(function (x) { return x && x.key; }) : [];
    o.cookie = Array.isArray(o.cookie) ? o.cookie.filter(function (x) { return x && x.name; }) : [];
    o.ui = Array.isArray(o.ui) ? o.ui.filter(function (x) { return x && x.check && x.click; }) : [];
    return o;
  }

  // 载入本站规则；新键缺失时回退读取早期原型旧键并迁移
  function loadCfg() {
    let cfg = jget(K_RULES, null);
    if (!cfg) {
      const old = jget(K_OLD, null);
      if (old) { cfg = old; jset(K_RULES, cfg); }
    }
    return normalize(cfg);
  }

  // 保存规则：写回存储、刷新站点索引与映射表，并把已存规则应用到当前页面
  function saveCfg() {
    jset(K_RULES, state.cfg);
    touchSiteIndex();
    rebuildMaps();
    applyStorage();
    applyCookie();
    scheduleReapply();  // 站点常在播放器初始化后延迟写默认值，分时再刷一次
  }

  // 分时回写：应用/刷新后多次把规则写回存储，避免「保存了但播放器稍后又盖回默认」
  let __sgReapplyTimer = null;
  function scheduleReapply() {
    try { if (__sgReapplyTimer) clearTimeout(__sgReapplyTimer); } catch (e) {}
    const delays = [0, 300, 900, 2000, 4500];
    let i = 0;
    const tick = function () {
      try { applyStorage(); applyCookie(); } catch (e) {}
      i++;
      if (i < delays.length) {
        __sgReapplyTimer = setTimeout(tick, delays[i] - delays[i - 1]);
      } else {
        __sgReapplyTimer = null;
      }
    };
    __sgReapplyTimer = setTimeout(tick, delays[0]);
  }

  // 读取有规则的站点索引（导出「全部」时遍历用）
  function readSiteIndex() {
    const a = jget(K_SITES, []);
    return Array.isArray(a) ? a.filter(Boolean) : [];
  }

  // 把本站登记进站点索引（本站已有规则时才写入）
  function touchSiteIndex() {
    const list = readSiteIndex();
    const n = (state.cfg.storage || []).length + (state.cfg.cookie || []).length + (state.cfg.ui || []).length;
    if (!n) return;
    if (list.indexOf(SITE) === -1) {
      list.push(SITE);
      jset(K_SITES, list.sort());
    }
  }

  // 规则快速查表：storageMap 键 = scope+SEP+key；cookieMap 键 = cookie 名
  const storageMap = new Map();
  const cookieMap = new Map();

  // scope 归一：规则里存 local/session，拦截/回写用 localStorage/sessionStorage
  function normScope(s) {
    const x = String(s || '');
    if (x === 'session' || x === 'sessionStorage') return 'session';
    return 'local';
  }
  function scopeStoreName(s) {
    return normScope(s) === 'session' ? 'sessionStorage' : 'localStorage';
  }

  // 由当前规则重建两张查表，供拦截写入时 O(1) 命中
  function rebuildMaps() {
    storageMap.clear();
    cookieMap.clear();
    (state.cfg.storage || []).forEach(function (it) {
      const scope = scopeStoreName(it.scope);
      storageMap.set(scope + SEP + it.key, it);
    });
    (state.cfg.cookie || []).forEach(function (it) { cookieMap.set(it.name, it); });
  }

  /* ===================== 存储工具 ===================== */

  // 按名字取页面存储对象（localStorage / sessionStorage），取不到返回 null
  function storeOf(name) { try { return W[name]; } catch (e) { return null; } }

  // 判断存储对象属于 sessionStorage 还是 localStorage
  function scopeOf(store) {
    try { return store === W.sessionStorage ? 'sessionStorage' : 'localStorage'; }
    catch (e) { return 'localStorage'; }
  }

  // 按 scope 取目标存储对象（兼容 local/session/localStorage/sessionStorage）
  function targetOf(scope) { return storeOf(scopeStoreName(scope)); }

  // 抓取当前存储快照：返回 { scope+SEP+key: value }，供记录前后 diff 对比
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

  // 抓取当前 cookie 快照：返回 { cookie名: 值 }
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

  let bypass = false;  // 回环标记：为 true 时写入不经过自身拦截（脚本主动回填规则用）

  // 把已存规则回填到存储：passive 仅观察跳过；only 指定时只写对应存储对象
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

  // 安装 storage 拦截：改写 setItem/removeItem/clear；已存规则按模式保持或强制，其余写入记录进候选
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
        if (rule.mode === 'force') return rawSet.call(this, k, rule.value);  // 强制：替站点改写为规则值
        return undefined;  // 保持：站点写不进来
      }
      noteWrite('storage', scope, k, value);
      return rawSet.call(this, key, value);
    };
    setItem.__sg = true;

    const removeItem = function (key) {
      if (!bypass && storageMap.has(scopeOf(this) + SEP + String(key))) return undefined;  // 受保护键不允许删除
      return rawRemove.call(this, key);
    };
    removeItem.__sg = true;

    const clear = function () {
      const r = rawClear.call(this);
      if (!bypass) applyStorage(this);  // 清空后把规则回填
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

  // 按规则拼 cookie 字符串：name=value; path=；可选 expires(天数)/domain/SameSite
  function buildCookie(rule) {
    let s = rule.name + '=' + rule.value + '; path=' + (rule.path || '/');
    if (rule.days) s += '; expires=' + new Date(Date.now() + rule.days * 864e5).toUTCString();
    if (rule.domain) s += '; domain=' + rule.domain;
    if (rule.sameSite) s += '; SameSite=' + rule.sameSite;
    return s;
  }

  // 取 document.cookie 的存取描述符（get/set 访问器），取不到返回 null
  function cookieAccessor() {
    try { return Object.getOwnPropertyDescriptor(W.Document.prototype, 'cookie'); }
    catch (e) { return null; }
  }

  // 把已存 cookie 规则回填到页面（passive 跳过；走描述符 set 或直接赋值）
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

  // 安装 cookie 拦截：改写 cookie 存取器 set；受保护规则按强制/保持处理，其余写入记录进候选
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
        if (rule.mode === 'force') return rawSet.call(this, buildCookie(rule));  // 强制：替站点改写为规则值
        return undefined;  // 保持：站点写不进来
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

  // 界面回纠正：定时检查可见选项是否偏离规则；偏离且在冷却期外，点击对应选择器纠正（url 限定页面、expect/expectNot 判文案、cooldown 冷却毫秒）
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

  // 记录一次写入：累加次数、留存取值（最多 12 个、截 200 字）；脚本自身名单键不计入候选
  function noteWrite(type, scope, key, value) {
    if (!state.rec) return;
    if (key === K_WL || key === K_BL || key === K_LEGACY_OFF) return;  // 脚本自己的名单键，不算站点设置
    const id = type + SEP + scope + SEP + key;
    const c = state.rec.counts[id] || (state.rec.counts[id] = { count: 0, vals: [] });
    c.count++;
    const v = String(value).slice(0, 200);
    if (c.vals.indexOf(v) === -1 && c.vals.length < 12) c.vals.push(v);
  }

  // 设置项关键词（英文）：quality 清晰度 / definition 清晰度 / resolution 分辨率 / clarity 清晰度 / volume 音量 / mute 静音 / speed 倍速 / rate 速率 / playback 播放 / danmaku·danmu·barrage 弹幕 / subtitle·caption 字幕 / autoplay 自动播放 / theme 主题 / dark 深色 / lang 语言 / locale 区域 / font 字体 / zoom 缩放 / layout 布局 / filter 筛选 / sort 排序 / order 顺序 / mode 模式 / pref 偏好 / flag 本地开关 / setting 设置 / config 配置 / option 选项
  const HINT_SETTING = /(quality|definition|resolution|clarity|\bqn\b|bitrate|codec|volume|mute|silent|speed|rate|playback|danmaku|danmu|barrage|dm_?|subtitle|caption|\bcc\b|autoplay|auto_?play|auto_?next|next_?play|aspect|ratio|fill_?mode|screen_?mode|theme|dark|lang|locale|font|zoom|layout|filter|sort|order|mode|pref|flag|setting|config|option|mirror|flip|skip|intro|outro|pip|loop|repeat|abr|hdr|dolby|brightness|contrast|audio_?track)/i;
  // 运行态/噪声关键词（英文）：timestamp·_ts 时间戳 / nonce 随机数 / rand·random 随机 / cache 缓存 / token 令牌 / sign 签名 / trace 追踪 / uuid·guid 唯一标识 / seq 序号 / progress 进度 / cur·currentTime 当前位置 / lastTime·lastCheckAt·checkAt·lastVisit 上次时间 / view 浏览 / browse 浏览 / history 历史 / ver·version 版本 / build 构建号 / debug 调试 / _t 时间戳 / storage-changed 存储变更 / qp/qc 站点下发配置编号 / logger 日志 / dfp·fingerprint 设备指纹 / device 设备 / abtest 实验分组 / cupid·platform 平台 / probe 探测 / initialdata 初始数据 / component 组件 / dogs·cats_·xplayer·tvg·xfind·liquid 播放器下发配置 / record·nps·duration·visit 统计 / frequence 频次 / played·playbackstate 播放记录 / reward 奖励 / login·auth·account 登录 / mars 心跳 / metric·frame·mse 播放指标 / lowdevice 设备性能 / stream·useragent 网络环境 / agreement 协议 / indexdb·cleanup 本地库清理 / firstUseTime 首次使用时间
  const HINT_NOISE = /(timestamp|_ts\b|nonce|rand|random|cache|token|sign|trace|uuid|guid|\bseq\b|progress|\bcur\b|currentTime|lastTime|lastcheck|checkat|lastvisit|view|browse|history|\bver\b|version|build|debug|_t\b|storage[-_]?changed|^qp\d{2,}$|^qc\d{3,}$|logger|phmlog|logkey|playerlog|dfp|fingerprint|device|deviceid|abtest|experiment|cupid|platform|probe|substantive|initialdata|component|dogs|cats_|xplayer|tvg|xfind|liquid|record|nps|duration|visit|frequence|freq|played|playbackstate|reward|login|auth|account|mars|metric|frame|mse|lowdevice|stream|useragent|agreement|indexdb|cleanup|firstuse)/i;

  function looksNoisyValue(v) {
    if (typeof v !== 'string') return false;
    if (v.length > 120) return true;
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}/i.test(v)) return true;
    if (/^[0-9a-f]{24,}$/i.test(v)) return true;
    if (/^[0-9a-f]{16,}@\d+$/i.test(v)) return true;   // 设备指纹：hex 串 + @时间戳
    if (/^\d{10,}$/.test(v)) return true;
    if (/\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(v)) return true;
    if (/mozilla\/|applewebkit|win64|win32|x64|useragent/i.test(v)) return true; // UA 环境串
    if (/^[A-Za-z0-9+/=]{80,}$/.test(v)) return true;
    return false;
  }

  function scoreCandidate(c) {
    let s = 0;
    const why = [];
    const isNoise = HINT_NOISE.test(c.key);                 // 是否运行态/噪声键
    const isProbe = /^(qp|qc)\d{2,}$/i.test(c.key);         // 站点下发配置编号（QP/QC 开头）

    // why 存「模板键 + 参数」，显示时才译（buildRecord 里 TF），切换语言后旧记录也跟得上
    if (c.changedFromBaseline) { s += 4; why.push(['值相对记录前确实变了']); }
    else { s += 1; why.push(['记录期间新出现']); }

    if (HINT_SETTING.test(c.key) && !isNoise) { s += 2; why.push(['key 名像设置项']); }
    if (isProbe) { s -= 3; why.push(['站点下发配置参数，不是你的设置']); }
    else if (isNoise) { s -= 3; why.push(['key 名像运行态数据（日志/指纹/统计等）']); }

    // 噪声键不按「取值枚举 / 写入次数 / 值长短」加分，避免运行态数据被误判成设置项
    if (!isNoise) {
      if (c.distinct >= 2 && c.distinct <= 6) { s += 2; why.push(['取值 {n} 种，像枚举', { n: c.distinct }]); }
      else if (c.distinct > 6) { s -= 1; why.push(['取值 {n} 种，过于发散', { n: c.distinct }]); }

      if (c.count >= 1 && c.count <= 10) s += 1;
      else if (c.count > 20) { s -= 3; why.push(['写入 {n} 次，像进度/心跳', { n: c.count }]); }

      if (typeof c.value === 'string' && c.value.length > 0 && c.value.length <= 40) s += 1;
    }

    if (looksNoisyValue(c.value)) { s -= 4; why.push(['值像 UUID/时间戳/缓存']); }

    return { score: s, why: why };
  }

  // 是否直接排除、不进记录：噪声/运行态键、站点下发配置编号（QP/QC）、值像 UUID/时间戳/缓存，或分数未达主要设置阈值（<4）；这些项属无用干扰，不展示也不参与勾选
  function isExcluded(c, score) {
    if (HINT_NOISE.test(c.key)) return true;
    if (/^(qp|qc)\d{2,}$/i.test(c.key)) return true;
    if (looksNoisyValue(c.value)) return true;
    if (score < 4) return true;
    return false;
  }

  // 分数分档：≥7 高(hi) / ≥4 中(mid) / 其余低(low)，返回档位名 t 与样式类 c
  function levelOf(score) {
    if (score >= 7) return { t: '高', c: 'hi' };
    if (score >= 4) return { t: '中', c: 'mid' };
    return { t: '低', c: 'low' };
  }

  // 开始记录：清旧计时，存起始/截止时间与基线快照（storage+cookie），清空候选并启动倒计时刷新
  function startRecord() {
    stopRecordTimer();
    state.rec = {
      startedAt: Date.now(),
      deadline: Date.now() + WIN_MS,
      warned: false,
      baseline: { storage: snapshotStorage(), cookie: snapshotCookie() },
      counts: {}
    };
    state.cands = [];
    renderPanel();
    if (state.ui) {
      state.ui.recTimer = setInterval(function () { paintRecTime(); }, 500);
    }
  }

  // 停止记录倒计时（清除 interval，释放计时句柄）
  function stopRecordTimer() {
    if (state.ui && state.ui.recTimer) { clearInterval(state.ui.recTimer); state.ui.recTimer = null; }
  }

  // 取消本次记录：停计时、清空记录与候选，回到面板
  function cancelRecord() {
    stopRecordTimer();
    state.rec = null;
    state.cands = [];
    renderPanel();
  }

  // 结束分析：把当前快照与基线 diff，逐项打分生成候选（storage/cookie 两类），按分数降序返回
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
        before: before === undefined ? null : String(before),
        changedFromBaseline: before !== undefined,
        distinct: Math.max(meta.vals.length, 1),
        count: meta.count
      };
      const sc = scoreCandidate(c);
      c.score = sc.score;
      c.why = sc.why;
      if (isExcluded(c, sc.score)) return;   // 噪声/运行态与低置信项直接排除，不进记录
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
        before: before === undefined ? null : String(before),
        changedFromBaseline: before !== undefined,
        distinct: Math.max(meta.vals.length, 1),
        count: meta.count
      };
      const sc = scoreCandidate(c);
      c.score = sc.score;
      c.why = sc.why;
      if (isExcluded(c, sc.score)) return;   // 噪声/运行态与低置信项直接排除，不进记录
      c.pick = c.score >= 4;
      out.push(c);
    });

    out.sort(function (a, b) { return b.score - a.score; });
    return out;
  }

  // 结束记录：分析出候选、停计时、切到记录页展示
  function finishRecord() {
    const list = analyzeRecord();
    stopRecordTimer();
    state.rec = null;
    state.cands = list;
    state.tab = 'record';
    renderPanel();
  }

  // 应用勾选候选：默认「强制」模式立即写回存储，站点后续改写会被改回你的值；可在规则页改回「保持/仅观察」
  function applyCands() {
    let added = 0;
    state.cands.forEach(function (c) {
      if (!c.pick) return;
      if (c.type === 'storage') {
        const sc = normScope(c.scope);
        const idx = state.cfg.storage.findIndex(function (x) {
          return x.key === c.key && normScope(x.scope) === sc;
        });
        const item = {
          scope: sc,
          key: c.key,
          value: c.value == null ? '' : String(c.value),
          mode: 'force',
          cat: c.cat || friendlyOf(c.key) || ''
        };
        if (idx === -1) state.cfg.storage.push(item); else state.cfg.storage[idx] = item;
      } else {
        const idx = state.cfg.cookie.findIndex(function (x) { return x.name === c.key; });
        const item = {
          name: c.key,
          value: c.value == null ? '' : String(c.value),
          days: 365,
          mode: 'force',
          cat: c.cat || friendlyOf(c.key) || ''
        };
        if (idx === -1) state.cfg.cookie.push(item); else state.cfg.cookie[idx] = item;
      }
      added++;
    });
    if (!added) {
      toast(T('还没勾选任何项：勾好再点「应用选中」'));
      return;
    }
    saveCfg();
    try { applyStorage(); applyCookie(); } catch (e) {}
    state.cands = [];
    state.tab = 'rules';
    renderPanel();
    toast(TCount('已启用 {n} 条规则（强制写回，稍后还会自动再刷几次）', added, { n: added }));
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
  background:linear-gradient(180deg,rgba(34,211,238,.1),transparent);border-bottom:1px solid rgba(120,180,255,.14);
  cursor:move;user-select:none;-webkit-user-select:none;touch-action:none}
.hd .x{cursor:pointer}
.title{flex:1;font-size:${IS_MOBILE ? '15px' : '13px'};font-weight:700;color:#eaf3ff;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sub{font-size:11px;color:#7f90b0;font-weight:400;margin-left:6px}
.lang{display:flex;gap:2px;flex:0 0 auto;background:rgba(255,255,255,.06);
  border-radius:8px;padding:2px;margin-right:2px}
.lang button{border:0;background:transparent;color:#93a3c2;font-size:11px;font-weight:700;
  padding:3px 6px;min-width:24px;border-radius:6px;cursor:pointer;line-height:1.2;font-family:inherit}
.lang button:hover{color:#dfe9ff}
.lang button.on{background:linear-gradient(140deg,#22d3ee,#818cf8);color:#06121f}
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
.bar .inp{flex:1;min-width:0;width:auto}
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
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}
.chip{display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:999px;max-width:100%;
  background:rgba(34,211,238,.12);border:1px solid rgba(34,211,238,.28);font-size:12px;color:#dff4ff}
.chip b{font-weight:700;color:#9fe8ff;white-space:nowrap}
.chip span{color:#e6ecff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:168px}
.chip.ui{background:rgba(167,139,250,.12);border-color:rgba(167,139,250,.3)}
.chip.pick{cursor:pointer;user-select:none}
.chip.pick.on{background:rgba(34,211,238,.3);border-color:rgba(34,211,238,.7);box-shadow:0 0 0 1px rgba(34,211,238,.35) inset}
.chip.pick.hi{border-color:rgba(52,211,153,.55)}
.chip.pick.mid{border-color:rgba(250,204,21,.5)}
.chip.pick.low{border-color:rgba(148,163,184,.45)}
.chip.pick.on.hi{border-color:rgba(52,211,153,.9)}
.chip.pick.on.mid{border-color:rgba(250,204,21,.9)}
.chip.pick.on.low{border-color:rgba(203,213,225,.85)}
.cat{font-size:12px;font-weight:600;color:#cfe6ff;margin-bottom:2px}
.edit{margin-top:6px}
.edit .inp{margin-bottom:6px}
.edit .bar{margin-top:6px}
.warn{background:rgba(250,204,21,.1);border:1px solid rgba(250,204,21,.25);border-radius:9px;
  padding:9px 10px;font-size:11px;color:#fde68a;line-height:1.6;margin-top:8px}
`;

  // 建 DOM 元素：tag 标签名、cls 类名、text 文本内容，返回节点
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = T(text);
    return n;
  }

  // 弹出浮动提示 msg：面板开着挂面板内，否则挂根节点；2.2 秒后自动消失，重复触发刷新计时
  function toast(msg) {
    const ui = state.ui;
    if (!ui) return;
    // 面板开着就弹面板里的，面板关着就弹根节点上的：菜单 / 工具区收起面板后的提示也要看得见
    const t = (ui.panel && ui.toast) ? ui.toast : ui.toastRoot;
    if (!t) return;
    t.textContent = T(msg);
    t.classList.add('on');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  // 面板位置边界：允许部分移出屏幕，四周留 24px 一条方便拖回
  function clampPanelPos(panel, x, y) {
    const w = (panel && panel.offsetWidth) || 404;
    const h = (panel && panel.offsetHeight) || 300;
    const vw = window.innerWidth || 1024, vh = window.innerHeight || 768;
    const EDGE = 24;
    const minX = Math.min(EDGE, vw - EDGE) - w, maxX = Math.max(EDGE, vw - EDGE);
    const minY = Math.min(EDGE, vh - EDGE) - h, maxY = Math.max(EDGE, vh - EDGE);
    return { x: Math.min(Math.max(Math.round(x), minX), maxX), y: Math.min(Math.max(Math.round(y), minY), maxY) };
  }

  // 确保面板 DOM 已建：已存在直接返回 state.ui；否则创建根容器/面板/提示节点并缓存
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
    // 悬浮按钮显隐（真隐藏 display:none，不是贴边缩起）
    try { if (jget('sg.fabHidden', false) || !enabled()) fab.style.display = 'none'; } catch (e) {}
    fab.title = T('站点设置守护');
    wrap.appendChild(fab);

    const toastEl = el('div', 'toast');
    wrap.appendChild(toastEl);

    root.appendChild(host);

    state.ui = { host: host, shadow: shadow, wrap: wrap, fab: fab, panel: null, toast: toastEl, toastRoot: toastEl, recTimer: null };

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
      if (!state.ui) return;
      // 视口变化（手机弹键盘也算）只把悬浮按钮/面板拉回可视区，不重建面板，免得清空正在输入的文本
      try {
        if (state.ui.fab) {
          const r = state.ui.fab.getBoundingClientRect();
          const maxX = Math.max(0, window.innerWidth - state.ui.fab.offsetWidth);
          const maxY = Math.max(0, window.innerHeight - state.ui.fab.offsetHeight);
          if (r.left > maxX || r.top > maxY || r.left < 0 || r.top < 0) {
            place(Math.min(maxX, Math.max(0, r.left)), Math.min(maxY, Math.max(0, r.top)));
          }
        }
        if (state.ui.panel) {
          const p = state.ui.panel;
          const r = p.getBoundingClientRect();
          const q = clampPanelPos(p, r.left, r.top);
          if (Math.round(q.x) !== Math.round(r.left) || Math.round(q.y) !== Math.round(r.top)) {
            p.style.left = q.x + 'px';
            p.style.top = q.y + 'px';
          }
        }
      } catch (e) {}
    });

    renderFab();
    i18nObserve(shadow);   // 面板反复重建 / 动态插入节点时自动补译
    return state.ui;
  }

  // 渲染悬浮按钮(FAB)：去掉隐藏态、显示「设」字与提示标题
  function renderFab() {
    if (!state.ui) return;
    state.ui.fab.classList.remove('off');
    state.ui.fab.textContent = LANG === 'zh' ? '设' : 'SG';
    state.ui.fab.title = T('站点设置守护');
  }

  PCP.attach({
    open: function () { try { openPanel(); } catch (e) {} },
    close: function () { try { closePanel(); } catch (e) {} },
    isOpen: function () { return !!(state.ui && state.ui.panel); }
  });
  PCP.attachFab({
    label: '悬浮按钮',
    isHidden: function () { try { return !!jget('sg.fabHidden', false); } catch (e) { return false; } },
    setHidden: function (h) {
      try { jset('sg.fabHidden', !!h); } catch (e) {}
      if (state.ui && state.ui.fab) state.ui.fab.style.display = h ? 'none' : '';
    }
  });

  /* ---------- 面板滚动快捷键：'/' 上移一屏、'*' 下移一屏 ----------
     只在面板打开时挂 document 上的捕获监听，面板关闭即摘掉，不留副作用。
     生效条件：焦点不在输入框 / 可编辑区域、没按 Ctrl / Meta / Alt、事件未被别处 preventDefault；
     滚动量约 0.6 倍可视高度，优先 behavior:'smooth'，旧内核不支持时直接改 scrollTop。 */
  const PANEL_SCROLL_RATIO = 0.6;   // 滚动量占内容区可视高度的比例
  let panelScrollKey = null;        // 当前挂在 document 上的 keydown 处理函数

  // 是否可用滚动快捷键：面板在、目标不是输入框、没按修饰键
  function panelScrollAllowed(e) {
    if (!state.ui || !state.ui.panel) return false;
    if (e.defaultPrevented) return false;
    if (e.ctrlKey || e.metaKey || e.altKey) return false;
    const t = e.target;
    if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ''))) return false;
    return true;
  }

  // 按键判定：'/' 上移；'*'（Shift+8 或小键盘乘号）下移；返回 -1 / 1 / 0
  function panelScrollDir(e) {
    const k = String(e.key || '');
    if (k === '/' || e.code === 'Slash') return -1;
    if (k === '*' || e.code === 'NumpadMultiply') return 1;
    return 0;
  }

  // 让面板内容区（.bd）滚一屏：dir<0 上移，dir>0 下移
  function panelScrollBy(dir) {
    const bd = state.ui && state.ui.panel ? state.ui.panel.querySelector('.bd') : null;
    if (!bd) return false;
    const visible = bd.clientHeight || 0;
    const step = Math.max(80, Math.round(visible * PANEL_SCROLL_RATIO));
    const to = Math.max(0, (bd.scrollTop || 0) + dir * step);
    try { bd.scrollTo({ top: to, behavior: 'smooth' }); }
    catch (e) { bd.scrollTop = to; }   // 旧内核不支持 scrollTo 选项时退回直接赋值
    return true;
  }

  // 挂上滚动快捷键（重复调用只挂一次）
  function bindPanelScrollKeys() {
    if (panelScrollKey) return;
    panelScrollKey = function (e) {
      if (!panelScrollAllowed(e)) return;
      const dir = panelScrollDir(e);
      if (!dir) return;
      if (!panelScrollBy(dir)) return;
      e.preventDefault();
    };
    document.addEventListener('keydown', panelScrollKey, true);
  }

  // 摘掉滚动快捷键监听（面板关闭 / 销毁时调用）
  function unbindPanelScrollKeys() {
    if (!panelScrollKey) return;
    try { document.removeEventListener('keydown', panelScrollKey, true); } catch (e) {}
    panelScrollKey = null;
  }

  // 切换面板：开着就关，关着就开
  function togglePanel() {
    if (state.ui && state.ui.panel) { closePanel(); return; }
    openPanel();
  }

  // 打开面板：确保 DOM 就绪，已存在则不重复建，强制按当前页渲染
  function openPanel() {
    ensureUI();
    if (!state.ui || state.ui.panel) return;
    // 不再强制回到「规则」页：上次看的是哪页就开哪页；面板已关时只有这里能把它叫回来
    renderPanel(true);
  }

  // 关闭面板：移除面板节点，提示位回落到根节点
  function closePanel() {
    if (!state.ui) return;
    if (state.ui.panel) {
      state.ui.panel.remove();
      state.ui.panel = null;
    }
    unbindPanelScrollKeys();   // 面板没了就别留着 keydown 监听
    state.ui.toast = state.ui.toastRoot;
  }

  // 渲染面板主体：force 仅在主动打开时给；后台刷新（记录/保存）不把已关面板叫回来
  function renderPanel(force) {
    ensureUI();
    if (!state.ui) return;
    // force 只在真正要打开面板时给；面板已关时别让后台刷新（开始记录、应用规则等）把它叫回来
    if (!force && !state.ui.panel) return;
    const { wrap } = state.ui;

    if (state.ui.panel) { state.ui.panel.remove(); state.ui.panel = null; }

    const panel = el('div', 'panel');

    /* 头部 */
    const hd = el('div', 'hd');
    const title = el('div', 'title', '站点设置守护');
    const sub = el('span', 'sub', HOST || '未知站点');
    title.appendChild(sub);
    const panelVer = (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || '';
    if (panelVer) {
        const ver = document.createElement('span');
        ver.className = 'ver';
        ver.style.cssText = 'margin-left:6px;font-size:11px;font-weight:normal;opacity:.55;';
        ver.textContent = 'v' + panelVer;
        title.appendChild(ver);
    }
    hd.appendChild(title);

    /* 语言切换：中 / EN / FR，点一下立即按该语言重绘面板并持久化（键 sg-lang） */
    const langBox = el('div', 'lang');
    langBox.setAttribute('aria-label', T('语言'));
    LANGS.forEach(function (code) {
      const lb = el('button', LANG === code ? 'on' : '');
      lb.type = 'button';
      lb.setAttribute('data-lang', code);
      lb.textContent = LANG_LABEL[code];   // 按钮写固定标签，不经过 T()
      lb.title = T(code === 'zh' ? '中文' : (code === 'en' ? '英文' : '法文'));
      lb.addEventListener('click', function () {
        if (LANG === code) return;
        saveLang(code);
        renderPanel(true);       // 按新语言重建面板（模板里的动态值也一起换语言）
        i18nApplyAll();          // 兜底补译属性 / 工具区等非本文件模板生成的文本
        renderFab();
      });
      langBox.appendChild(lb);
    });
    hd.appendChild(langBox);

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
    if (!enabled()) {
      bd.appendChild(el('div', 'warn',
        TF('本站未启用（{s}）：没装任何拦截，规则改了也不生效；去「名单」页加入白名单，刷新后生效。',
          { s: T(stateInfo().t) })));
    }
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

    /* 面板拖拽：按住标题栏移动，位置记忆（鼠标 / 触摸通用） */
    (function () {
      let saved = null;
      try { saved = jget(K_PANEL_POS, null); } catch (e) {}
      if (saved && isFinite(saved.x) && isFinite(saved.y)) {
        const sp = clampPanelPos(panel, saved.x, saved.y);
        panel.style.left = sp.x + 'px';
        panel.style.top = sp.y + 'px';
        panel.style.right = 'auto';
        panel.style.bottom = 'auto';
      }
      let drag = null;
      hd.style.touchAction = 'none';
      hd.addEventListener('pointerdown', function (ev) {
        if (ev.button !== undefined && ev.button !== 0) return;
        let t = ev.target;
        while (t && t !== hd) {
          if (t === btnX || (t.tagName && /^(BUTTON|INPUT|SELECT|A|KBD)$/.test(t.tagName))) return;
          t = t.parentNode;
        }
        const r = panel.getBoundingClientRect();
        drag = { dx: ev.clientX - r.left, dy: ev.clientY - r.top, id: ev.pointerId };
        try { if (hd.setPointerCapture) hd.setPointerCapture(ev.pointerId); } catch (e) {}
        panel.style.left = r.left + 'px';
        panel.style.top = r.top + 'px';
        panel.style.right = 'auto';
        panel.style.bottom = 'auto';
        ev.preventDefault();
      });
      hd.addEventListener('pointermove', function (ev) {
        if (!drag || (ev.pointerId !== undefined && ev.pointerId !== drag.id)) return;
        const p = clampPanelPos(panel, ev.clientX - drag.dx, ev.clientY - drag.dy);
        panel.style.left = p.x + 'px';
        panel.style.top = p.y + 'px';
      });
      const endDrag = function (ev) {
        if (!drag) return;
        if (ev.pointerId !== undefined && ev.pointerId !== drag.id) return;
        drag = null;
        const r = panel.getBoundingClientRect();
        try { jset(K_PANEL_POS, { x: Math.round(r.left), y: Math.round(r.top) }); } catch (e) {}
      };
      hd.addEventListener('pointerup', endDrag);
      hd.addEventListener('pointercancel', endDrag);
    })();

    try { PCP.mount(bd); } catch (e) {}
    if (state.tab === 'record' && state.rec) paintRecTime();

    bindPanelScrollKeys();   // 面板在就绑 / 与 * 滚动键；关面板时摘掉
    i18nApplyAll();          // 面板重建后补译一遍（属性、工具区文案等）
    renderFab();
  }

  /* ===================== 直白名称与值 ===================== */

  /* key -> 设置类别（音量、清晰度、画面比例、字幕……）；认不出就返回空 */
  function friendlyOf(key) {
    const k = String(key || '');
    const rules = [
      // —— 播放器核心（尽量细）——
      ['清晰度', /quality|definition|resolution|clarity|video_?qn|(^|[^a-z])qn([^a-z]|$)|bitrate|码率|清晰度/i],
      ['音量', /volume|(^|[^a-z])vol([^a-z]|$)|sound_?level|音量(?!增强)/i],
      ['静音', /mute|silent|静音/i],
      ['倍速', /playback_?rate|play_?rate|(^|[^a-z])speed([^a-z]|$)|倍速|播放速度/i],
      ['弹幕开关', /danmaku_?(?:switch|enable|show|visible|open|on)|danmu_?(?:switch|enable|show)|barrage_?(?:switch|enable)|弹幕开关|弹幕显示/i],
      ['弹幕透明度', /danmaku_?opacit|danmu_?opacit|barrage_?opacit|弹幕透明|弹幕浓度/i],
      ['弹幕速度', /danmaku_?speed|danmu_?speed|barrage_?speed|弹幕速度|弹幕滚速/i],
      ['弹幕字号', /danmaku_?(?:font|size|fs)|danmu_?(?:font|size)|barrage_?(?:font|size)|弹幕字号|弹幕大小/i],
      ['弹幕区域', /danmaku_?(?:area|region|percent|limit)|danmu_?(?:area|region)|弹幕区域|弹幕范围/i],
      ['弹幕屏蔽', /danmaku_?(?:block|filter|shield)|danmu_?(?:block|filter)|block_?danmu|弹幕屏蔽|屏蔽弹幕/i],
      ['弹幕', /danmaku|danmu|barrage|弹幕/i],
      ['字幕开关', /subtitle_?(?:switch|enable|show|visible)|caption_?(?:switch|enable)|字幕开关|显示字幕/i],
      ['字幕', /subtitle|caption|sub_?lang|(^|[^a-z])cc([^a-z]|$)|playercc|字幕/i],
      ['画面比例', /aspect|screen_?mode|display_?mode|fill_?mode|player_?ratio|画面比例|自适应|拉伸|裁剪/i],
      ['镜像翻转', /mirror|flip|horizontal_?flip|镜像|翻转/i],
      ['自动连播', /autoplay|auto_?next|next_?play|连续播放|连播|播完/i],
      ['记忆播放', /resume|remember|playback_?progress|watched|last_?time|续播|记忆/i],
      ['循环', /(^|[^a-z])loop([^a-z]|$)|repeat|循环/i],
      ['画中画', /(^|[^a-z])pip([^a-z]|$)|picture_?in_?picture|画中画/i],
      ['音轨', /audio_?track|track_?id|audio_?lang|音轨/i],
      ['亮度', /brightness|亮度/i],
      ['对比度', /contrast|对比度/i],
      ['HDR', /hdr|dolby|杜比/i],
      ['跳过片头', /(^|[^a-z])skip([^a-z]|$)|intro|outro|片头|片尾/i],
      ['全屏', /fullscreen|full_?screen|全屏/i],
      // boost/gain 音量增强
      ['音量增强', /boost|(^|[^a-z])gain([^a-z]|$)|增强/i],
      // storage-changed 存储变更记录
      ['存储变更记录', /storage[-_]?changed|storage[-_]?event|storage[-_]?notice/i],
      // logger/phmlog/logkey 日志记录（先于播放器设置，避免日志被当成设置项）
      ['日志记录', /logger|phmlog|logkey|playerlog/i],
      // QP/QC 开头编号：站点下发配置参数
      ['站点配置', /^(qp|qc)\d{2,}$/i],
      // xplayer/cats_/tvg/xfind/dogs/liquid：播放器下发配置（非用户设置，置于播放器设置前避免被吞）
      ['播放器下发配置', /xplayer|cats_|tvg|xfind|dogs|liquid/i],
      // flag/flags：本地偏好开关集合（兼容驼峰后缀 localFlags）
      ['偏好开关', /flags?/i],
      // player/player_config/setting/prefer 播放器设置
      ['播放器设置', /player|player_?config|setting|prefer/i]
    ];
    for (const item of rules) if (item[1].test(k)) return item[0];
    return '';
  }

  // 手动可选类别（面向用户的设置类；不含日志记录/站点配置/播放器下发配置等噪声类别）
  const CUSTOM_CATS = ['清晰度', '音量', '静音', '倍速', '弹幕', '字幕', '画面比例', '自动连播', '记忆播放', '循环', '画中画', '音轨', '亮度', 'HDR', '跳过片头', '全屏', '音量增强', '偏好开关', '播放器设置'];

  // 生成类别下拉：首项空值「自动识别」（留空则按 key 自动归类），返回 select 元素
  function catSelect() {
    const sel = el('select', 'inp');
    const auto = document.createElement('option');
    auto.value = '';
    auto.textContent = T('自动识别');
    sel.appendChild(auto);
    CUSTOM_CATS.forEach(function (cat) {
      const op = document.createElement('option');
      op.value = cat;
      op.textContent = T(cat);
      sel.appendChild(op);
    });
    sel.value = '';   // 显式选中首项，别指望浏览器默认值
    return sel;
  }

  /* 认不出类别时用 key 本身当标签：别只写「其他」，不然分不清是哪一项 */
  function shortKey(key) {
    const s = String(key || '').replace(/^(?:sg[:.])/, '');
    if (!s) return T('其他');
    return s.length > 16 ? s.slice(0, 15) + '…' : s;
  }

  // 守护模式枚举：force 强制（替站点改写）/ passive 仅观察（只记录不干预）/ 其余为 hold 保持（站点写不进来）
  function modeLabel(m) {
    return m === 'force' ? '强制' : (m === 'passive' ? '仅观察' : '保持');
  }

  // 真值判断：把 1 / true / on / yes / open 视为「开」，其余视为「关」
  function truthyVal(v) {
    const s = String(v == null ? '' : v).trim().toLowerCase();
    return s === '1' || s === 'true' || s === 'on' || s === 'yes' || s === 'open';
  }

  // 清晰度代号对照表：键为站点下发的清晰度编号/英文缩写，值为展示用分辨率名
  // 数字编号：16=360P 32=480P 64=720P 74=720P60帧 80=1080P 112=1080P+ 116=1080P60帧 120=4K 125=HDR 126=杜比视界
  // 英文缩写：uhd/4k/2160=4K  fhd/1080=1080P  hd/720=720P  sd/480=480P  360=360P  auto=自动  highest=最高
  const QUALITY_NAMES = {
    '16': '360P', '32': '480P', '64': '720P', '74': '720P60', '80': '1080P',
    '112': '1080P+', '116': '1080P60', '120': '4K', '125': 'HDR', '126': '杜比视界',
    'uhd': '4K', '4k': '4K', '2160': '4K', '2160p': '4K',
    'fhd': '1080P', '1080': '1080P', '1080p': '1080P',
    'hd': '720P', '720': '720P', '720p': '720P',
    'sd': '480P', '480': '480P', '480p': '480P',
    '360': '360P', '360p': '360P', 'auto': '自动', 'highest': '最高'
  };

  /* 值 -> 人话：清晰度映射到 P 数、音量/倍速转百分比、开关转开/关、JSON 只报项数 */
  function prettyValue(key, value) {
    const k = String(key || '');
    const v = value == null ? '' : String(value);
    const low = v.trim().toLowerCase();
    const num = Number(v);
    const numeric = v.trim() !== '' && isFinite(num);

    if (!v) return '（空）';
    if (/^\s*[\[{]/.test(v)) {
      try {
        const j = JSON.parse(v);
        const n = Array.isArray(j) ? j.length : Object.keys(j).length;
        return TCount(Array.isArray(j) ? 'JSON 数组 · {n} 项' : 'JSON 对象 · {n} 项', n, { n: n });
      } catch (e) { return v.slice(0, 40) + '…'; }
    }
    if (/volume|(^|[^a-z])vol([^a-z]|$)|sound_?level|音量/i.test(k) && numeric) {
      return (num <= 1 ? Math.round(num * 100) : Math.round(num)) + '%';
    }
    if (/mute|silent|静音/i.test(k) && /^(0|1|true|false|on|off)$/i.test(low)) return truthyVal(v) ? T('已静音') : T('有声');
    if (/quality|definition|resolution|clarity|video_?qn|(^|[^a-z])qn([^a-z]|$)|清晰度/i.test(k) && QUALITY_NAMES[low]) {
      return QUALITY_NAMES[low];
    }
    if (/playback_?rate|(^|[^a-z])speed([^a-z]|$)|倍速|播放速度/i.test(k) && numeric && num > 0) {
      return num === 1 ? T('1 倍（正常）') : TF('{n} 倍', { n: num });
    }
    if (/aspect|screen_?mode|display_?mode|fill_?mode|player_?ratio|画面比例/i.test(k)) {
      // 画面比例对照：0/auto=自动 1/cover=铺满 2/contain=适应 3/fill=拉伸 4=16:9 5=4:3 default=默认 wide=宽屏 normal=标准 fit=适应
      const ASPECT = {
        '0': '自动', '1': '铺满', '2': '适应', '3': '拉伸', '4': '16:9', '5': '4:3',
        'auto': '自动', 'cover': '铺满', 'contain': '适应', 'fill': '拉伸',
        'default': '默认', 'wide': '宽屏', 'normal': '标准', 'fit': '适应'
      };
      if (ASPECT[low]) return ASPECT[low];
    }
    if (/subtitle|caption|sub_?lang|字幕/i.test(k)) {
      // 字幕语言对照：zh=中文 zh-cn/zh-hans=简体中文 zh-tw=繁体中文 en=英文 ja=日文 ko=韩文 off/none/hidden=关闭/隐藏
      const SUBLANG = {
        'zh': '中文', 'zh-cn': '简体中文', 'zh-tw': '繁体中文', 'zh-hans': '简体中文',
        'en': '英文', 'ja': '日文', 'ko': '韩文', 'off': '关闭', 'none': '隐藏', 'hidden': '隐藏',
        '0': '关闭', '1': '中文'
      };
      if (SUBLANG[low]) return T(SUBLANG[low]);
    }
    if (/danmaku|danmu|barrage|弹幕|autoplay|auto_?next|next_?play|连播|loop|repeat|循环|pip|画中画|fullscreen|全屏|mute|静音/i.test(k)
      && /^(0|1|true|false|on|off)$/i.test(low)) {
      return truthyVal(v) ? '开' : '关';
    }
    if (/resume|remember|playback_?progress|watched|last_?time|记忆/i.test(k) && numeric) {
      return TF('{n}（秒）', { n: Math.round(num) });
    }
    return v.length > 40 ? v.slice(0, 40) + '…' : v;
  }

  /* 直白一览：chip 里是类别 + 人话值，悬停（手机长按）看原始 key 与模式 */
  // items：规则/候选项数组，每项含 cat 类别、key 键、value 值、mode 模式、kind(ui 标记)；返回 chip 容器
  function chipList(items) {
    const box = el('div', 'chips');
    items.forEach(function (it) {
      const chip = el('span', 'chip' + (it.kind === 'ui' ? ' ui' : ''));
      chip.appendChild(el('b', '', it.cat || shortKey(it.key)));
      chip.appendChild(el('span', '', prettyValue(it.key, it.value)));
      const bits = [];
      if (!it.cat) bits.push(T('类别：未识别'));
      if (it.key) bits.push(TF('原始 key：{k}', { k: it.key }));
      if (it.mode) bits.push(TF('模式：{m}', { m: T(modeLabel(it.mode)) }));
      if (it.note) bits.push(it.note);
      chip.title = bits.join(' ｜ ');
      box.appendChild(chip);
    });
    return box;
  }

  /* ---------- 规则页 ---------- */

  // 模式切换按钮：三态循环 hold 保持 / force 强制 / passive 仅观察；点击切换后保存规则并刷新按钮文案
  function modeBtn(rule, isCookie) {
    const order = ['hold', 'force', 'passive'];
    const label = { hold: '保持', force: '强制', passive: '仅观察' };
    const b = el('button', 'btn sm gho', label[rule.mode || 'hold']);
    b.title = T('点击切换：保持（站点写不进来）/ 强制（替它改写）/ 仅观察');
    b.addEventListener('click', function () {
      const cur = order.indexOf(rule.mode || 'hold');
      rule.mode = order[(cur + 1) % order.length];
      saveCfg();
      b.textContent = T(label[rule.mode]);
      toast(TF('模式：{m}{c}', { m: T(label[rule.mode]), c: isCookie ? T('（cookie）') : '' }));
    });
    return b;
  }

  /* 行内改值：点「改」把值就地换成输入框，回车 / 保存写回，Esc / 取消复原 */
  function editValue(rule, field, done) {
    const box = el('div', 'edit');
    const inp = el('input', 'inp');
    inp.value = rule[field] == null ? '' : String(rule[field]);
    inp.spellcheck = false;
    const finish = function (ok) {
      if (ok) {
        rule[field] = inp.value;
        saveCfg();
        toast('已改值，刷新后完整生效');
      }
      done(ok);
    };
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); finish(true); }
      else if (e.key === 'Escape') { e.preventDefault(); finish(false); }
    });
    const bar = el('div', 'bar');
    const save = el('button', 'btn sm pri', '保存');
    save.addEventListener('click', function () { finish(true); });
    const cancel = el('button', 'btn sm gho', '取消');
    cancel.addEventListener('click', function () { finish(false); });
    bar.appendChild(save);
    bar.appendChild(cancel);
    box.appendChild(inp);
    box.appendChild(bar);
    return box;
  }

  /* 一条 storage / cookie 规则：键、值、模式、改值、删除 */
  function ruleRow(rule, opts) {
    const row = el('div', 'row');
    const col = el('div', 'col');
    const cat = rule.cat || friendlyOf(rule[opts.keyField]);
    if (cat) col.appendChild(el('div', 'cat', cat));
    col.appendChild(el('div', 'k', opts.prefix + rule[opts.keyField]));
    const shown = prettyValue(rule[opts.keyField], rule.value);
    const v = el('div', 'v', shown);
    col.appendChild(v);
    if (opts.meta) col.appendChild(el('div', 'meta', opts.meta(rule)));
    if (shown !== String(rule.value == null ? '' : rule.value)) {
      col.appendChild(el('div', 'meta', TF('原始值：{v}', { v: String(rule.value == null ? '' : rule.value).slice(0, 80) })));
    }
    row.appendChild(col);

    row.appendChild(modeBtn(rule, opts.isCookie));
    let editing = false;
    const ed = el('button', 'btn sm gho', '改');
    ed.title = T('改这一项的值');
    ed.addEventListener('click', function () {
      if (editing) return;
      editing = true;
      ed.disabled = true;
      col.replaceChild(editValue(rule, 'value', function () { renderPanel(); }), v);
    });
    row.appendChild(ed);
    const del = el('button', 'btn sm dan', '删');
    del.addEventListener('click', function () {
      opts.remove();
      saveCfg();
      renderPanel();
      toast('已删除');
    });
    row.appendChild(del);
    return row;
  }

  // 规则页：在 bd 主体节点列出本站已保存的 storage/cookie/ui 规则行（类别、人话值、模式、改值、删除）
  function buildRules(bd) {
    const st = state.cfg.storage || [];
    const ck = state.cfg.cookie || [];
    const ui = state.cfg.ui || [];

    /* 直白一览：先看类别与人话值，下面才是原始规则 */
    bd.appendChild(el('div', 'sec', TF('已保存的设置 · {n}', { n: st.length + ck.length + ui.length })));
    if (!st.length && !ck.length && !ui.length) {
      bd.appendChild(el('div', 'empty', '还没有保存任何设置。\n在「记录」页改一次设置，或在下面手动添加。'));
    } else {
      const chips = [];
      st.forEach(function (r) { chips.push({ cat: r.cat || friendlyOf(r.key), key: r.key, value: r.value, mode: r.mode }); });
      ck.forEach(function (r) { chips.push({ cat: r.cat || friendlyOf(r.name), key: r.name, value: r.value, mode: r.mode }); });
      ui.forEach(function (r) { chips.push({ cat: r.cat || friendlyOf(r.check + ' ' + r.click), key: r.check, value: T('页面回纠正'), kind: 'ui' }); });
      bd.appendChild(chipList(chips));
    }

    bd.appendChild(el('div', 'sec', TF('storage 规则 · {n}', { n: st.length })));
    if (!st.length) {
      bd.appendChild(el('div', 'empty', '还没有 storage 规则。\n切到「记录」页，改一次设置让脚本自己找。'));
    }
    st.forEach(function (rule, idx) {
      bd.appendChild(ruleRow(rule, {
        prefix: rule.scope === 'session' ? '[session] ' : '[local] ',
        keyField: 'key',
        remove: function () { state.cfg.storage.splice(idx, 1); }
      }));
    });

    bd.appendChild(el('div', 'sec', TF('cookie 规则 · {n}', { n: ck.length })));
    if (!ck.length) {
      bd.appendChild(el('div', 'empty', '还没有 cookie 规则。\n站点把设置写进 cookie 时才用得上，也可以在下面手动加。'));
    }
    ck.forEach(function (rule, idx) {
      bd.appendChild(ruleRow(rule, {
        prefix: '[cookie] ',
        keyField: 'name',
        isCookie: true,
        meta: function (r) {
          const bits = ['path ' + (r.path || '/')];
          if (r.domain) bits.push('domain ' + r.domain);
          if (r.days) bits.push(TCount('{n} 天', r.days, { n: r.days }));
          return bits.join(' ｜ ');
        },
        remove: function () { state.cfg.cookie.splice(idx, 1); }
      }));
    });

    bd.appendChild(el('div', 'sec', TF('ui 回纠正 · {n}', { n: ui.length })));
    if (!ui.length) {
      bd.appendChild(el('div', 'empty', '还没有 ui 规则。\n给「接口下发、存储里看不到」的设置用：检测到选项不对就替它点一下。'));
    }
    ui.forEach(function (rule, idx) {
      const row = el('div', 'row');
      const col = el('div', 'col');
      const ucat = rule.cat || friendlyOf(rule.check + ' ' + rule.click);
      if (ucat) col.appendChild(el('div', 'cat', TF('{cat}（页面回纠正）', { cat: T(ucat) })));
      col.appendChild(el('div', 'k', rule.check));
      const d = rule.expect ? TF(' ｜应为 {v}', { v: rule.expect }) : (rule.expectNot ? TF(' ｜不应含 {v}', { v: rule.expectNot }) : '');
      col.appendChild(el('div', 'v', TF('点 {q}{d}', { q: rule.click, d: d })));
      const meta = [];
      if (rule.url) meta.push(TF('限 {v}', { v: rule.url }));
      if (rule.attr) meta.push(TF('读属性 {v}', { v: rule.attr }));
      if (meta.length) col.appendChild(el('div', 'meta', meta.join(' ｜ ')));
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

    /* 手动添加 storage */
    bd.appendChild(el('div', 'sec', '手动添加 storage 规则'));
    const fType = el('select', 'inp');
    [['local', 'localStorage'], ['session', 'sessionStorage']].forEach(function (o) {
      const op = document.createElement('option');
      op.value = o[0];
      op.textContent = o[1];
      fType.appendChild(op);
    });
    fType.value = 'local';   // 显式选中第一项，别指望浏览器默认值
    const fCat = catSelect();
    const fKey = el('input', 'inp');
    fKey.placeholder = T("key，例如 player_quality");
    const fVal = el('input', 'inp');
    fVal.placeholder = T("value（可留空），例如 1080");

    [fType, fCat, fKey, fVal].forEach(function (f) {
      const w = el('div', 'field');
      w.appendChild(f);
      bd.appendChild(w);
    });

    const bar = el('div', 'bar');
    const add = el('button', 'btn pri', '添加');
    add.addEventListener('click', function () {
      const k = fKey.value.trim();
      if (!k) { toast('key 不能为空'); return; }
      const idx = state.cfg.storage.findIndex(function (x) {
        return x.key === k && (x.scope === 'session' ? 'session' : 'local') === fType.value;
      });
      const item = { scope: fType.value, key: k, value: fVal.value, mode: 'hold' };
      if (fCat.value) item.cat = fCat.value;
      if (idx === -1) state.cfg.storage.push(item); else state.cfg.storage[idx] = item;
      saveCfg();
      renderPanel();
      toast('已添加');
    });
    const reload = el('button', 'btn gho', '刷新页面');
    reload.addEventListener('click', function () { location.reload(); });
    bar.appendChild(add);
    bar.appendChild(reload);
    bd.appendChild(bar);

    /* 手动添加 cookie */
    bd.appendChild(el('div', 'sec', '手动添加 cookie 规则'));
    const cName = el('input', 'inp');
    cName.placeholder = T("cookie 名，例如 quality");
    const cCat = catSelect();
    const cVal = el('input', 'inp');
    cVal.placeholder = T("值（可留空），例如 1080p");
    const cPath = el('input', 'inp');
    cPath.placeholder = T("path，默认 /");
    const cDays = el('input', 'inp');
    cDays.placeholder = T("有效天数，默认 365");

    [cName, cCat, cVal, cPath, cDays].forEach(function (f) {
      const w = el('div', 'field');
      w.appendChild(f);
      bd.appendChild(w);
    });

    const cBar = el('div', 'bar');
    const cAdd = el('button', 'btn pri', '添加 cookie 规则');
    cAdd.addEventListener('click', function () {
      const n = cName.value.trim();
      if (!n) { toast('cookie 名不能为空'); return; }
      const idx = state.cfg.cookie.findIndex(function (x) { return x.name === n; });
      const days = Number(cDays.value);
      const item = {
        name: n,
        value: cVal.value,
        mode: 'hold',
        path: cPath.value.trim() || '/',
        days: days > 0 ? Math.round(days) : 365
      };
      if (cCat.value) item.cat = cCat.value;
      if (idx === -1) state.cfg.cookie.push(item); else state.cfg.cookie[idx] = item;
      saveCfg();
      renderPanel();
      toast('已添加 cookie 规则，刷新后生效');
    });
    cBar.appendChild(cAdd);
    bd.appendChild(cBar);

    /* 手动添加 ui 回纠正 */
    bd.appendChild(el('div', 'sec', '手动添加 ui 回纠正'));
    const uCheck = el('input', 'inp');
    uCheck.placeholder = T("检测选择器，例如 .quality-btn");
    const uCat = catSelect();
    const uClick = el('input', 'inp');
    uClick.placeholder = T("要点的选择器，例如 .quality-list li[data-q=\"1080\"]");
    const uExpect = el('input', 'inp');
    uExpect.placeholder = T("期望文本（检测元素里应含），可留空");
    const uNot = el('input', 'inp');
    uNot.placeholder = T("不应含的文本，可留空（填了优先按它判断）");
    const uUrl = el('input', 'inp');
    uUrl.placeholder = T("限定页面正则，可留空");

    [uCheck, uCat, uClick, uExpect, uNot, uUrl].forEach(function (f) {
      const w = el('div', 'field');
      w.appendChild(f);
      bd.appendChild(w);
    });

    const uBar = el('div', 'bar');
    const uAdd = el('button', 'btn pri', '添加 ui 规则');
    uAdd.addEventListener('click', function () {
      const q1 = uCheck.value.trim();
      const q2 = uClick.value.trim();
      if (!q1 || !q2) { toast('检测选择器和点击选择器都要填'); return; }
      try { document.querySelector(q1); } catch (e) { toast('检测选择器写法不合法'); return; }
      try { document.querySelector(q2); } catch (e) { toast('点击选择器写法不合法'); return; }
      const re = uUrl.value.trim();
      if (re) { try { new RegExp(re); } catch (e) { toast('限定页面正则不合法'); return; } }
      const item = { check: q1, click: q2 };
      if (uCat.value) item.cat = uCat.value;
      const ex = uExpect.value.trim();
      const no = uNot.value.trim();
      if (no) item.expectNot = no; else if (ex) item.expect = ex;
      if (re) item.url = re;
      state.cfg.ui.push(item);
      saveCfg();
      renderPanel();
      toast('已添加 ui 规则，刷新后生效');
    });
    uBar.appendChild(uAdd);
    bd.appendChild(uBar);

    /* 清空本站 */
    bd.appendChild(el('div', 'sec', '清空'));
    const clearBar = el('div', 'bar');
    const clear = el('button', 'btn dan', '清空本站全部规则');
    let armed = false;
    let armTimer = null;
    clear.addEventListener('click', function () {
      if (!armed) {
        armed = true;
        clear.textContent = T('再点一次确认清空');
        armTimer = setTimeout(function () {
          armed = false;
          clear.textContent = T('清空本站全部规则');
        }, 4000);
        return;
      }
      clearTimeout(armTimer);
      state.cfg = normalize(null);
      jset(K_RULES, state.cfg);
      jset(K_SITES, readSiteIndex().filter(function (x) { return x !== SITE; }));
      rebuildMaps();
      renderPanel();
      toast('已清空本站规则（storage / cookie / ui）');
    });
    clearBar.appendChild(clear);
    bd.appendChild(clearBar);

    const tip = el('div', 'hint',
      TF('规则按主域保存（{site}），同主域的页面与 iframe 共用一份。「保持」= 站点怎么写都无效；「强制」= 替它改写成你的值；「仅观察」= 只记录不干预。', { site: SITE }));
    bd.appendChild(tip);

    const listTip = el('div', 'hint', '想停用本站或加进名单，去「名单」页。');
    bd.appendChild(listTip);
  }

  /* ---------- 记录页 ---------- */

  // 刷新记录倒计时：显示剩余秒数与已用时长；无记录时清空
  function paintRecTime() {
    const node = state.ui && state.ui.panel ? state.ui.panel.querySelector('[data-sg="rectime"]') : null;
    if (!node) return;
    if (!state.rec) { node.textContent = ''; return; }
    const left = Math.max(0, Math.round((state.rec.deadline - Date.now()) / 1000));
    const used = Math.round((Date.now() - state.rec.startedAt) / 1000);
    node.textContent = left > 0
      ? TF('已记录 {u} 秒（窗口还剩 {l} 秒，到时只是提醒，不会丢数据）', { u: used, l: left })
      : TF('已记录 {u} 秒（窗口已到，数据保留中）', { u: used });
    if (left <= 0 && !state.rec.warned) {
      state.rec.warned = true;
      toast(T('记录窗口已到，数据仍在，点「结束并分析」'));
    }
  }

  // 记录页：在 bd 主体节点渲染记录倒计时、本次改动候选 chip、全选/全不选与「应用选中」按钮
  function buildRecord(bd) {
    bd.appendChild(el('div', 'sec', '第一步 · 抓取'));

    if (state.rec) {
      const info = el('div', 'hint');
      info.textContent = TF('正在记录「{h}」。现在去把要记住的设置改一遍，改完回来点结束。', { h: HOST || T('未知') });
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
      const b = el('button', 'btn gho' + (WIN_MS === ms ? ' pri' : ''), TF('{n} 秒', { n: ms / 1000 }));
      b.addEventListener('click', function () {
        WIN_MS = ms;
        GM_setValue(K_WIN, String(ms));
        renderPanel();
        toast(TF('窗口：{n} 秒', { n: ms / 1000 }));
      });
      wrow.appendChild(b);
    });
    bd.appendChild(wrow);

    /* 候选 */
    const sec = el('div', 'sec', state.cands.length
      ? TCount('本次改动 · {n} 项（点 chip 勾选 / 取消）', state.cands.length, { n: state.cands.length })
      : T('本次改动 · 0'));
    bd.appendChild(sec);

    if (!state.cands.length) {
      bd.appendChild(el('div', 'empty',
        '结束记录后，这里只列出识别为主要设置的项；日志、设备指纹、播放统计等运行态数据已自动排除。\n分数 = 变没变 + 写入次数 + 值形态。'));
    } else {
      // 按类别分组展示，播放器相关更直白
      const groups = {};
      const order = [];
      state.cands.forEach(function (c) {
        const cat = c.cat || friendlyOf(c.key) || '其他设置';
        c.cat = cat;
        if (!groups[cat]) { groups[cat] = []; order.push(cat); }
        groups[cat].push(c);
      });
      // 播放器常用类别置顶
      const prefer = ['清晰度','倍速','音量','静音','弹幕开关','弹幕','弹幕透明度','弹幕速度','弹幕字号','弹幕区域','弹幕屏蔽','字幕开关','字幕','画面比例','镜像翻转','自动连播','记忆播放','循环','画中画','音轨','亮度','对比度','HDR','跳过片头','全屏'];
      order.sort(function (a, b) {
        const ia = prefer.indexOf(a); const ib = prefer.indexOf(b);
        if (ia === -1 && ib === -1) return a.localeCompare(b, 'zh');
        if (ia === -1) return 1;
        if (ib === -1) return -1;
        return ia - ib;
      });
      order.forEach(function (cat) {
        const list = groups[cat] || [];
        if (!list.length) return;
        bd.appendChild(el('div', 'meta', TCount('{cat} · {n} 项', list.length, { cat: T(cat), n: list.length })));
        const chips = el('div', 'chips pick');
        list.forEach(function (c) {
          const lv = levelOf(c.score);
          const chip = el('span', 'chip pick ' + lv.c + (c.pick ? ' on' : ''));
          chip.appendChild(el('b', '', cat));
          chip.appendChild(el('span', '', prettyValue(c.key, c.value)));
          const bits = [TF('分数 {n}（{lv}）', { n: c.score, lv: T(lv.t) }), TF('类别：{cat}', { cat: T(cat) }), TF('原始 key：{k}', { k: c.key }),
            c.before == null ? T('记录前没有这一项') : TF('原值：{v}', { v: prettyValue(c.key, c.before) }),
            TF('写入 {n} 次', { n: c.count }), TF('取值 {n} 种', { n: c.distinct }),
            (c.why || []).map(function (w) { return Array.isArray(w) ? TF(w[0], w[1]) : T(w); }).join(T('；'))];
          chip.title = bits.join(' ｜ ');
          chip.addEventListener('click', function () {
            c.pick = !c.pick;
            if (c.pick) chip.classList.add('on'); else chip.classList.remove('on');
          });
          chips.appendChild(chip);
        });
        bd.appendChild(chips);
      });

      const bar = el('div', 'bar');
      const apply = el('button', 'btn pri', '应用选中');
      apply.addEventListener('click', applyCands);
      const all = el('button', 'btn gho', '全选');
      all.addEventListener('click', function () {
        state.cands.forEach(function (c) { c.pick = true; });
        renderPanel();
      });
      const none = el('button', 'btn gho', '全不选');
      none.addEventListener('click', function () {
        state.cands.forEach(function (c) { c.pick = false; });
        renderPanel();
      });
      bar.appendChild(apply);
      bar.appendChild(all);
      bar.appendChild(none);
      bd.appendChild(bar);

      const pickTip = el('div', 'meta', '已自动排除日志、指纹、统计等运行态项；列出的主要设置默认已勾（亮边）。点 chip 勾选 / 取消，或先「全选」，勾好后点「应用选中」；悬停 / 长按 chip 看原始 key。');
      bd.appendChild(pickTip);
    }

    const tip = el('div', 'hint',
      '抓不到东西，通常是三种情况：设置写进 IndexedDB；设置由接口参数下发；设置写在本页的另一个 iframe 里——那种情况要打开那个帧的菜单（带 ·域名）单独记录一次。');
    bd.appendChild(tip);
  }

  /* ---------- 名单页 ---------- */

  // 名单页：在 bd 主体节点管理内置/自定义白名单与共用黑名单，支持加入、移出与本站状态展示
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

    /* 本站操作 */
    const bar = el('div', 'bar');
    const inW = inCustomWl(h);
    const inB = inBl(h);

    const bW = el('button', 'btn' + (inW ? ' gho' : ' pri'), inW ? '已在白名单' : '加入白名单');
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

    /* 手动添加任意域名 */
    bd.appendChild(el('div', 'sec', '手动添加域名'));
    const fHost = el('input', 'inp');
    fHost.placeholder = T('域名，例如 example.com（带子域会自动归一到主域）');
    const fWrap = el('div', 'field');
    fWrap.appendChild(fHost);
    bd.appendChild(fWrap);

    const addBar = el('div', 'bar');
    const addW = el('button', 'btn pri', '把该域名加入白名单');
    addW.addEventListener('click', function () {
      const h2 = normHost(fHost.value);
      if (!h2) { toast('先填域名'); return; }
      blDrop(h2);
      wlAdd(h2);
      fHost.value = '';
      renderPanel();
      toast(TF('已加入白名单：{h}（刷新后生效）', { h: h2 }));
    });
    addBar.appendChild(addW);

    const addB = el('button', 'btn gho', '把该域名加入黑名单');
    addB.addEventListener('click', function () {
      const h2 = normHost(fHost.value);
      if (!h2) { toast('先填域名'); return; }
      wlDrop(h2);
      blAdd(h2);
      fHost.value = '';
      renderPanel();
      toast(TF('已加入黑名单：{h}（刷新后生效）', { h: h2 }));
    });
    addBar.appendChild(addB);
    bd.appendChild(addBar);

    /* 自定义白名单 */
    const wl = wlCustom();
    bd.appendChild(el('div', 'sec', TF('自定义白名单 · {n}', { n: wl.length })));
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
    bd.appendChild(el('div', 'sec', TF('黑名单 · {n}', { n: bl.length })));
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
    bd.appendChild(el('div', 'sec', TF('内置默认白名单 · {n}', { n: DEFAULT_WL.length })));
    const box = el('div', 'hint');
    box.style.maxHeight = '132px';
    box.style.overflowY = 'auto';
    box.textContent = DEFAULT_WL.join('、');
    bd.appendChild(box);

    const note = el('div', 'hint',T(
      '内置清单只读，随脚本更新；想强制启用内置站以外的站点，用「加入白名单」。' +
      '黑名单键与剧集 / 字幕 / 手势三套脚本共用（gt_hosts_bl），在任一处拉黑都会同步生效。'));
    bd.appendChild(note);
  }

  /* ---------- 备份页：导入 / 导出 ---------- */

  // 备份包标识(app)：导入时据此判断是否为本脚本生成的备份
  const BK_APP = 'settings-guard';

  // 组装导出备份包：all=true 遍历站点索引合并各站规则，否则只收本站；含 app/schema/导出时间/平台/黑白名单/各站规则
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

  // 生成时间戳文件名串：YYYYMMDD-HHmm（本地时区，月/日/时/分补零）
  function stamp() {
    const d = new Date();
    const p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }

  // 把文本存成文件下载：优先 showSaveFilePicker 系统选择器，不支持则用 <a download> 兜底；resolve 出结果（已保存/下载/失败/已取消）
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
          types: [{ description: T('JSON 备份'), accept: { 'application/json': ['.json'] } }]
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

  // 复制文本到剪贴板：优先 navigator.clipboard，不支持则用隐藏 textarea + execCommand 兜底；resolve 是否成功
  function copyText(text) {
    return new Promise(function (resolve) {
      const fallback = function () {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          (document.body || document.documentElement).appendChild(ta);
          ta.select();
          const ok = document.execCommand('copy');
          ta.remove();
          resolve(!!ok);
        } catch (e) { resolve(false); }
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { resolve(true); }, fallback);
          return;
        }
      } catch (e) {}
      fallback();
    });
  }

  // 合并规则：把增量 inc 并入当前 cur；storage 按 scope+key、cookie 按 name、ui 按 check+click 去重，新增记 added、不同记 replaced，返回合并后规则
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

  // 导入备份：校验对象类型与 app 标识，合并黑白名单与各站规则，返回统计（站点数/新增/替换/名单增减/错误信息）
  function mergeImport(obj) {
    const res = { sites: 0, added: 0, replaced: 0, wl: 0, bl: 0, err: '' };
    if (!obj || typeof obj !== 'object') { res.err = T('不是有效的 JSON 对象'); return res; }
    if (obj.app && obj.app !== BK_APP) { res.err = TF('不是本脚本的备份（app = {a}）', { a: obj.app }); return res; }
    if (!obj.sites && !obj.hosts) { res.err = T('备份里既没有 sites 也没有 hosts'); return res; }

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

  // 备份页：在 bd 主体节点提供导出（本站/全部）、复制、下载与导入合并，展示导入结果统计
  function buildBackup(bd) {
    const tip0 = el('div', 'hint',T(
      '导出会把「名单（白/黑）+ 规则（storage / cookie / ui）」打包成一个 JSON。' +
      '导入是合并：同站同项以文件里的为准，其余保留，不会清空你现有的东西。'));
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
        toast(TF('{how}：{n} 个站点规则 + 名单 {m} 条',
          { how: T(how), n: n, m: bd2.hosts.wl.length + bd2.hosts.bl.length }));
      });
    });
    b1.appendChild(expCur);

    const expAll = el('button', 'btn gho', '导出全部站点');
    expAll.addEventListener('click', function () {
      const bd2 = buildBundle(true);
      const name = 'settings-guard-all-' + stamp() + '.json';
      const keys = Object.keys(bd2.sites);
      saveText(name, JSON.stringify(bd2, null, 2)).then(function (how) {
        toast(TF('{how}：{n} 个站点{l}', {
          how: T(how), n: keys.length,
          l: keys.length ? TF('（{list}…）', { list: keys.join(T('、')).slice(0, 40) }) : ''
        }));
      });
    });
    b1.appendChild(expAll);
    bd.appendChild(b1);

    const b2 = el('div', 'bar');
    const cp = el('button', 'btn gho', '复制全部到剪贴板');
    cp.addEventListener('click', function () {
      const text = JSON.stringify(buildBundle(true), null, 2);
      copyText(text).then(function (ok) {
        toast(ok ? TF('已复制 {n} 字符', { n: text.length }) : T('复制失败，改用导出'));
      });
    });
    b2.appendChild(cp);
    bd.appendChild(b2);

    /* 导入 */
    bd.appendChild(el('div', 'sec', '导入'));
    const ta = el('textarea', 'inp ta');
    ta.placeholder = T("把备份 JSON 粘到这里，或点下面的「选择文件」");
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
      fr.onload = function () { ta.value = String(fr.result || ''); toast(TF('已读入 {f}，点「导入」确认', { f: f.name })); };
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
      try { obj = JSON.parse(text); } catch (e) { toast(TF('JSON 解析失败：{e}', { e: e.message })); return; }
      const r = mergeImport(obj);
      if (r.err) { toast(r.err); return; }
      ta.value = '';
      renderPanel();
      toast(TF('导入完成：{s} 站，新增 {a} 项 / 覆盖 {r} 项，名单 +{n} 条（刷新后生效）', {
        s: r.sites, a: r.added, r: r.replaced, n: r.wl + r.bl
      }));
    });
    fileRow.appendChild(doImport);
    bd.appendChild(fileRow);
    bd.appendChild(fi);

    /* 云盘 */
    bd.appendChild(el('div', 'sec', '云盘同步'));
    const cloud = el('div', 'hint');
    cloud.textContent = T(
      '自动同步到 OneDrive 需要你先在 Azure 注册应用、拿 client_id 走 OAuth 授权，' +
      '浏览器脚本做不到「免配置静默同步」，所以脚本不内置账号登录。\n' +
      '能用的做法是「导出文件 + 网盘客户端同步」：点「导出」时把保存位置选到 OneDrive 同步文件夹' +
      '（如 C:\\Users\\你\\OneDrive\\Backup），文件就会被 OneDrive 自动传上去；换机器后从那个文件夹' +
      '选文件导入即可。\n' +
      '手机会直接走浏览器下载，把文件放进 OneDrive / 坚果云 / 微云 的同步目录也行。');
    bd.appendChild(cloud);

    const b3 = el('div', 'bar');
    const toCloud = el('button', 'btn gho', '另存到 OneDrive 文件夹…');
    toCloud.addEventListener('click', function () {
      const bd2 = buildBundle(true);
      saveText('settings-guard-all-' + stamp() + '.json', JSON.stringify(bd2, null, 2)).then(function (how) {
        if (how === '已取消') { toast(T('已取消')); return; }
        toast(how === '下载' ? T('已下载，请手动移到 OneDrive 同步文件夹') : T('已保存到所选文件夹（选 OneDrive 目录即自动同步）'));
      });
    });
    b3.appendChild(toCloud);
    bd.appendChild(b3);

    /* 云存储（WebDAV 直传）：只认一个支持 PUT/GET 的地址，用户名/口令走 Basic 认证，口令只留本机 */
    bd.appendChild(el('div', 'sec', '云存储（WebDAV 直传）'));
    bd.appendChild(el('div', 'hint', T(
      '填一个支持读取和写入的地址，例如坚果云 WebDAV 的文件链接；口令只存本机，不会写进备份文件。')));

    const syncCfg = jget('sg-cloud-sync', null) || {};
    const sUrl = el('input', 'inp');
    sUrl.type = 'text';
    sUrl.spellcheck = false;
    sUrl.placeholder = 'https://dav.jianguoyun.com/dav/backup/settings-guard.json';
    sUrl.value = syncCfg.url || '';
    bd.appendChild(sUrl);

    const sRow = el('div', 'bar');
    const sUser = el('input', 'inp');
    sUser.type = 'text';
    sUser.spellcheck = false;
    sUser.placeholder = T('用户名');
    sUser.value = syncCfg.user || '';
    const sPass = el('input', 'inp');
    sPass.type = 'password';
    sPass.placeholder = T('口令');
    sPass.value = syncCfg.pass || '';
    sRow.appendChild(sUser);
    sRow.appendChild(sPass);
    bd.appendChild(sRow);

    const cBar = el('div', 'bar');
    /* ---- 多套云端配置：配置 1/2/3 一键切换（各自独立保存，切换后写回主存储）---- */
    (function () {
      var K = 'sg-cloud-slots';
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
      var U = sUrl, UN = sUser, PW = sPass;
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
        try { saveCloudCfg(); } catch (e) {}
        try { cStatus.textContent = '已切换到配置 ' + (to + 1); } catch (e) {}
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
    const upBtn = el('button', 'btn pri', '上传到云');
    const downBtn = el('button', 'btn gho', '从云恢复');
    const diagBtn = el('button', 'btn gho', '诊断');
    cBar.appendChild(upBtn);
    cBar.appendChild(downBtn);
    cBar.appendChild(diagBtn);
    bd.appendChild(cBar);
    const cStatus = el('div', 'hint');
    cStatus.style.minHeight = '1.2em';
    bd.appendChild(cStatus);

    function cloudFields() {
      return { url: (sUrl.value || '').trim(), user: (sUser.value || '').trim(), pass: sPass.value || '' };
    }
    function saveCloudCfg() {
      try { jset('sg-cloud-sync', cloudFields()); } catch (e) {}
    }
    function cloudHeaders(f) {
      const h = { 'Content-Type': 'application/json; charset=utf-8' };
      if (f.user) {
        let b64 = '';
        try { b64 = btoa(unescape(encodeURIComponent(f.user + ':' + f.pass))); } catch (e) { b64 = ''; }
        if (b64) h.Authorization = 'Basic ' + b64;
      }
      return h;
    }
    // GM_xmlhttpRequest 包一层：带超时与失败原因，绕开页面 CSP 对跨域请求的限制
    function cloudReq(opts) {
      return new Promise(function (resolve) {
        if (typeof GM_xmlhttpRequest !== 'function') { resolve({ ok: false, err: T('云存储不可用（脚本管理器未开放跨站请求）') }); return; }
        try {
          GM_xmlhttpRequest({
            method: opts.method || 'GET',
            url: opts.url,
            headers: opts.headers || {},
            data: opts.data,
            timeout: 20000,
            onload: function (r) { resolve({ ok: r.status >= 200 && r.status < 300, status: r.status, data: r.responseText || '' }); },
            onerror: function () { resolve({ ok: false, err: T('网络错误') }); },
            ontimeout: function () { resolve({ ok: false, err: T('超时') }); }
          });
        } catch (e) { resolve({ ok: false, err: T('网络错误') }); }
      });
    }
    [sUrl, sUser, sPass].forEach(function (inp) { inp.addEventListener('change', saveCloudCfg); });

    /* ---- 云存储诊断：地址 → 目录 → 写入 → 读回 → 清理 ---- */
    function brief(s) {
      s = String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      return s.length > 90 ? s.slice(0, 90) + '…' : s;
    }
    function encUrl(u) {
      u = String(u || '').trim();
      if (!/[^\x00-\x7F]/.test(u)) return u;
      try { return encodeURI(u); } catch (e) { return u; }
    }
    function parentUrl(u) {
      const s = String(u || '').split('?')[0];
      const i = s.lastIndexOf('/');
      return i > 7 ? s.slice(0, i + 1) : '';
    }
    function statusWord(c) {
      if (c === 200 || c === 201 || c === 204 || c === 207 || c === 301 || c === 405) return 'ok';
      if (c === 401) return 'auth-fail';
      if (c === 403) return 'no-permission';
      if (c === 404) return 'missing';
      if (c === 409) return 'conflict';
      return '';
    }
    function failText(r) {
      if (!r) return '';
      if (r.err) return r.err;
      return (r.status ? 'HTTP ' + r.status : '') + (r.data ? ' · ' + brief(r.data) : '');
    }
    function runDiag() {
      saveCloudCfg();
      const f = cloudFields();
      const lines = [];
      let probe = '';
      cStatus.style.whiteSpace = 'pre-line';
      const render = function () { cStatus.textContent = lines.join('\n'); };
      const finish = function (ok) {
        lines.push(ok ? '✓ ' + T('诊断通过，可以点「上传到云」') : '✗ ' + T('诊断未通过，先按上面第一条错误处理'));
        render();
        diagBtn.disabled = upBtn.disabled = downBtn.disabled = false;
      };
      diagBtn.disabled = upBtn.disabled = downBtn.disabled = true;
      lines.push(T('诊断中…'));
      const url = encUrl(f.url);
      const dir = parentUrl(url);
      if (!/^https?:\/\//i.test(url)) { lines.push('① ' + T('地址要以 http:// 或 https:// 开头')); finish(false); return; }
      lines.push('① URL  ' + url);
      if (!dir) { lines.push('② 地址末尾看不到目录层级'); finish(false); return; }
      render();
      cloudReq({ method: 'PROPFIND', url: dir, headers: Object.assign({ Depth: '0' }, cloudHeaders(f)) })
        .then(function (r) {
          lines.push('② DIR  ' + dir + '  ' + (r.status || r.err) + ' ' + statusWord(r.status) + (r.data ? '  ' + brief(r.data) : ''));
          render();
          if (r.ok || r.status === 405) return true;
          if (r.status === 400 || r.status === 404 || r.status === 409) {
            return cloudReq({ method: 'MKCOL', url: dir, headers: cloudHeaders(f) }).then(function (r2) {
              lines.push('② MKCOL  ' + (r2.status || r2.err) + ' ' + statusWord(r2.status));
              render();
              return true;   // 目录确认没成功也不阻断，交给 ③ PUT 定论
            });
          }
          lines.push('② 目录探测不通（' + (r.err || '脚本管理器没放行这个请求') + '），不阻断，直接测写入');
          render();
          return true;   // 目录探测只作参考，能不能写由 ③ PUT 定论
        })
        .then(function (dirOk) {
          if (!dirOk) { finish(false); return null; }
          probe = dir + '__diag-' + Date.now() + '.json';
          return cloudReq({ method: 'PUT', url: probe, headers: cloudHeaders(f), data: JSON.stringify({ app: 'diag', at: Date.now() }) })
            .then(function (r) {
              lines.push('③ PUT  ' + probe.split('/').pop() + '  ' + (r.status || r.err) + ' ' + statusWord(r.status) + (r.data ? '  ' + brief(r.data) : ''));
              render();
              if (!r.ok) { finish(false); return null; }
              return cloudReq({ method: 'GET', url: probe + '?t=' + Date.now(), headers: cloudHeaders(f) }).then(function (r2) {
                const same = r2.ok && String(r2.data || '').indexOf('"diag"') >= 0;
                lines.push('④ GET  ' + (r2.status || r2.err) + '  ' + (same ? 'match' : 'mismatch'));
                render();
                return cloudReq({ method: 'DELETE', url: probe, headers: cloudHeaders(f) }).then(function (r3) {
                  lines.push('⑤ DEL  ' + (r3.status || r3.err) + ' ' + statusWord(r3.status));
                  render();
                  finish(same);
                  return null;
                });
              });
            });
        })
        .catch(function (e) { lines.push('× ' + (e && e.message)); finish(false); });
    }

    upBtn.addEventListener('click', function () {
      saveCloudCfg();
      const f = cloudFields();
      if (!/^https?:\/\//i.test(f.url)) { cStatus.textContent = T('请先填写云存储地址'); return; }
      upBtn.disabled = true;
      cStatus.textContent = T('正在上传…');
      cloudReq({
        method: 'PUT',
        url: f.url,
        headers: cloudHeaders(f),
        data: JSON.stringify(buildBundle(true), null, 2)
      }).then(function (r) {
        upBtn.disabled = false;
        cStatus.textContent = r.ok
          ? (T('已上传') + ' ' + new Date().toLocaleTimeString())
          : (T('上传失败：') + failText(r));
      });
    });

    downBtn.addEventListener('click', function () {
      saveCloudCfg();
      const f = cloudFields();
      if (!/^https?:\/\//i.test(f.url)) { cStatus.textContent = T('请先填写云存储地址'); return; }
      downBtn.disabled = true;
      cStatus.textContent = T('正在读取云端配置…');
      const bust = f.url + (f.url.indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now();
      cloudReq({ method: 'GET', url: bust, headers: cloudHeaders(f) }).then(function (r) {
        downBtn.disabled = false;
        if (!r.ok) { cStatus.textContent = T('读取失败：') + failText(r); return; }
        let obj = null;
        try { obj = JSON.parse(r.data); } catch (e) { cStatus.textContent = T('云端备份无效'); return; }
        const res = mergeImport(obj);
        if (res.err) { cStatus.textContent = res.err; return; }
        cStatus.textContent = TF('已恢复 {s} 站，刷新后生效', { s: res.sites });
        renderPanel();
        toast(TF('已恢复 {s} 站，刷新后生效', { s: res.sites }));
      });
    });

    diagBtn.addEventListener('click', runDiag);
  }

  /* ---------- 说明页 ---------- */

  // 说明页：在 bd 主体节点展示脚本用途、三档模式含义、数据存储与名单规则等说明文字
  function buildAbout(bd) {
    const rows = [
      ['当前帧', TF('{h}{f}', { h: HOST || T('(空)'), f: IS_TOP ? T(' · 顶层') : T(' · iframe') })],
      ['完整主机名', RAW_HOST || '(空)'],
      ['主域', SITE],
      ['规则存储键', K_RULES],
      ['规则数', TF('storage {s} ／ cookie {c} ／ ui {u}', {
        s: (state.cfg.storage || []).length,
        c: (state.cfg.cookie || []).length,
        u: (state.cfg.ui || []).length
      })],
      ['本站状态', T(stateInfo().t) + ' · ' + T(stateInfo().d)],
      ['白名单键', K_WL],
      ['黑名单键', K_BL + T('（共用）')],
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
    steps.textContent = T(
      '1. 打开站点，点「记录」→「开始记录」；\n' +
      '2. 把要记住的设置改一遍（清晰度、弹幕、倍速……），别刷新页面；\n' +
      '3. 点「结束并分析」，勾选候选 →「应用选中」→ 刷新验证。');
    bd.appendChild(steps);

    bd.appendChild(el('div', 'sec', '能管什么'));
    const scope = el('div', 'hint');
    scope.textContent = T(
      '能管：localStorage / sessionStorage / cookie 里的设置项，以及页面上可见的选项控件。\n' +
      '管不了：IndexedDB、请求参数下发的设置（这类改用 ui 回纠正，每次进页面点回去）。\n' +
      '规则按主域存，同主域的主站、移动站、播放器 iframe 共用一份。');
    bd.appendChild(scope);

    bd.appendChild(el('div', 'sec', '启用范围'));
    const wlNote = el('div', 'hint');
    wlNote.textContent = T(
      '只在白名单站点运行，内置默认白名单已覆盖国内外主流视频站。\n' +
      '陌生站点从油猴菜单「名单：一键加入白名单」启用，或在「名单」页操作。\n' +
      '黑名单优先于白名单，键 gt_hosts_bl 与剧集 / 字幕 / 手势三套脚本共用。');
    bd.appendChild(wlNote);

    bd.appendChild(el('div', 'sec', '备份与迁移'));
    const bkNote = el('div', 'hint');
    bkNote.textContent = T(
      '「备份」页可以把名单和规则导出成 JSON，或把别处的备份合并进来。\n' +
      '云同步走「导出到网盘文件夹」，脚本不内置网盘登录：自动同步 OneDrive 需要 Azure 应用注册和 OAuth，' +
      '浏览器脚本做不成免配置的静默同步。');
    bd.appendChild(bkNote);

    bd.appendChild(el('div', 'sec', '注意'));
    const note = el('div', 'hint');
    note.textContent = T(
      '「保持」模式下站点永远写不进新值，换清晰度可能无效——那正是要的效果，不接受就切「仅观察」。\n' +
      '记录期间不要刷新页面，基线快照在内存里。');
    bd.appendChild(note);

    /* 快捷键清单：逐条对应代码里真实绑定的监听（面板滚动键 / 面板开关 / 改值输入框） */
    bd.appendChild(el('div', 'sec', '快捷键'));
    const keyRows = [
      ['Ctrl + Alt + G', '打开 / 关闭面板'],
      ['/', '面板上移一屏'],
      ['*', '面板下移一屏'],
      ['Enter / Esc', '改值输入框内：回车保存，Esc 取消']
    ];
    keyRows.forEach(function (k) {
      const kv = el('div', 'kv');
      kv.appendChild(el('b', '', k[0]));
      kv.appendChild(el('span', '', k[1]));
      bd.appendChild(kv);
    });
    bd.appendChild(el('div', 'hint', '滚动快捷键只在面板打开、焦点不在输入框、未按 Ctrl / Alt 时生效'));
  }


  /* ===================== 菜单 ===================== */

  /* 名单菜单：常驻且只在顶层页注册（iframe 里注册会在每个键盘出重复项）。
     白黑互斥：加白自动移出黑，加黑自动移出白。 */
  function registerListMenus() {
    if (window.top !== window.self) return;
    if (window.__sgListMenusDone) return;
    window.__sgListMenusDone = true;
    const h = normHost(HOST);
    /* 菜单文字后实时显示本站名单状态：白名单在册 → 白名单 ✅、黑名单在册 → 黑名单 ✅、都不在 → 两项 ❌ */
    const ids = [];
    let shown = '';
    const dropAll = function () { while (ids.length) { try { PCP.unreg(ids.pop()); } catch (e) {} } };
    const sync = function (force) {
      const inWlState = !!(inCustomWl(h) || inBuiltinWl(h));
      const inBlState = !!inBl(h);
      const key = (inWlState ? 'wl' : '-') + '|' + (inBlState ? 'bl' : '-');
      if (!force && key === shown) return;
      shown = key;
      dropAll();
      ids.push(PCP.reg('⬜ 名单：一键加入白名单（本站）' + (inWlState ? ' ✅' : ' ❌'), function () {
        blDrop(h); wlAdd(h); sync(true);
        toast('已加入白名单并移出黑名单，刷新生效');
      }));
      ids.push(PCP.reg('⬛ 名单：一键加入黑名单（本站）' + (inBlState ? ' ✅' : ' ❌'), function () {
        wlDrop(h); blAdd(h); sync(true);
        toast('已加入黑名单并移出白名单，刷新生效');
      }));
      ids.push(PCP.reg('↩️ 名单：本站移出黑白名单', function () {
        wlDrop(h); blDrop(h); sync(true);
        toast('已移出名单，刷新生效');
      }));
    };
    sync(true);
    try { setInterval(function () { sync(false); }, 1500); } catch (e) {}
    try { window.addEventListener('focus', function () { sync(false); }); } catch (e) {}
  }

  /* 打开面板 / 悬浮按钮显隐 / 记录 / 备份 全部由面板自身和插件菜单承担，这里不再重复挂菜单项 */
  function registerMainMenus() {}

  /* ===================== 启动 ===================== */

  // 启动入口：迁移旧名单 → 注册菜单 → 载入规则重建查表 → 未启用则只提示不装拦截；启用则安装 storage/cookie/UI 三道守护并初始化面板
  function boot() {
    if (!HOST) return;
    offListMigrate();      // 旧版 sg:off 并入共用黑名单
    registerListMenus();

    // 先载入规则再判断启用：未启用的站点也要能打开面板（名单页加入白名单、备份照常可用），
    // 否则面板读 state.cfg 会直接报错。
    state.cfg = loadCfg();
    rebuildMaps();

    if (!enabled()) {
      // 黑名单命中或未列入白名单：不装任何拦截，只在控制台留一行说明
      try {
        console.info('[SG] 本站未启用（' + stateInfo().t + '）：' + normHost(HOST) +
          '，未安装拦截；可从面板「名单」页或油猴菜单加入白名单');
      } catch (e) {}
      return;
    }

    registerMainMenus();

    try {
      installStorageGuard();
      applyStorage();
      installCookieGuard();
      applyCookie();
      installUIGuard();
      scheduleReapply();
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
