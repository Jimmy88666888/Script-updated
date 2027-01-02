// ==UserScript==
// @name         🖥️ 视频剧集信息显示（电脑版）
// @name:zh-CN   🖥️ 视频剧集信息显示（电脑版）
// @name:en      🖥️ Video Episode Info (Desktop)
// @name:fr      🖥️ Infos série et épisode (lecteur vidéo, version PC)
// @version      11.9.0.9.7
// 版本号规则：六段式 A.B.C.D.E.F —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数；F 为补丁号。之后每次改动按 B→F 顺序递进；F 段累计到 99 后进位：E 段 +1、F 归 0，避免补丁号进入三位数被脚本管理器按文本比较误判为降级。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2027-01-02 11.9.0.9.7 炫彩字锐化：收紧霓虹光晕模糊，减少发虚
// @changelog   2027-01-02 11.9.0.9.6 炫彩字改为逐字彩虹波 + 霓虹外发光（不再整段同色流动）
// @changelog   2026-12-25 11.9.0.9.4 修复 tv.cctv.com 点全屏瞬间退回：央视网（cctv/cntv）不再包装全屏 API
// @changelog   2026-12-25 11.9.0.9.3 修复央视网不启用：去掉 @exclude 对 *.cctv.com 的整站排除，tv.cctv.com 等视频/直播子站不再按资讯站拦截（news、sports 等图文子站仍不启用）
// @changelog   2026-12-25 11.9.0.9.2 加强【熱播諜戰劇】🔥 戾刃 01|：剥标签后去行首 emoji，允许 emoji 后剧名+集数

// @description:en Show series title and episode number as a floating layer on video pages (vertical or horizontal), with themes, font size and column count, hotkeys, fullscreen support and per-site memory.
// @description:fr Affiche le titre de la série et le numéro d’épisode en superposition sur les pages vidéo (vertical ou horizontal), avec thèmes, taille de police, nombre de colonnes, raccourcis clavier, plein écran et mémorisation par site.



// @author       Jackson Smith
// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
// @license      MIT
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230f172a%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231e293b%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22a%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2338bdf8%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23818cf8%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url%28%23g%29%22/%3E%3Crect%20x%3D%224%22%20y%3D%224%22%20width%3D%2256%22%20height%3D%2256%22%20rx%3D%2212%22%20fill%3D%22none%22%20stroke%3D%22url%28%23a%29%22%20stroke-width%3D%222.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2240%22%20text-anchor%3D%22middle%22%20font-size%3D%2230%22%20font-weight%3D%22800%22%20fill%3D%22%23f8fafc%22%20font-family%3D%22system-ui%2Csans-serif%22%3E%E5%89%A7%3C/text%3E%3Crect%20x%3D%2240%22%20y%3D%2210%22%20width%3D%2214%22%20height%3D%2210%22%20rx%3D%223%22%20fill%3D%22%2338bdf8%22/%3E%3Ctext%20x%3D%2247%22%20y%3D%2218%22%20text-anchor%3D%22middle%22%20font-size%3D%228%22%20font-weight%3D%22700%22%20fill%3D%22%230f172a%22%20font-family%3D%22system-ui%2Csans-serif%22%3EEP%3C/text%3E%3C/svg%3E
// @match        *://*/*
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_listValues
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      dav.jianguoyun.com
// @connect      jianguoyun.com
// @connect      *
// @run-at       document-body
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-episode-info/video-episode-info-PC.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-episode-info/video-episode-info-PC.user.js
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
// @exclude      *://*.sharepoint.com/*
// @exclude      *://*.onedrive.com/*
// @exclude      *://*.notion.so/*
// @exclude      *://*.yuque.com/*
// @exclude      *://*.microsoft.com/*
// @exclude      *://*.live.com/*
// @exclude      *://*.1password.com/*
// @exclude      *://*.lastpass.com/*
// @exclude      *://*.bitwarden.com/*
// @exclude      *://*.dashlane.com/*
// @exclude      *://*.facebook.com/*
// @exclude      *://facebook.com/*
// @exclude      *://*.fb.com/*
// @exclude      *://*.instagram.com/*
// @exclude      *://instagram.com/*
// @exclude      *://*.reddit.com/*
// @exclude      *://reddit.com/*
// @exclude      *://*.redd.it/*
// @exclude      *://*.tiktok.com/*
// @exclude      *://tiktok.com/*
// @exclude      *://*.douyin.com/*
// @exclude      *://*.iesdouyin.com/*
// @exclude      *://*.kuaishou.com/*
// @exclude      *://*.kwai.com/*
// @exclude      *://*.xiaohongshu.com/*
// @exclude      *://*.xhslink.com/*
// @exclude      *://*.snapchat.com/*
// @exclude      *://*.threads.net/*
// @exclude      *://*.pinterest.com/*
// @exclude      *://*.pinimg.com/*
// @exclude      *://*.tumblr.com/*
// @exclude      *://*.vine.co/*
// @exclude      *://*.vimeo.com/*
// @exclude      *://twitter.com/*
// @exclude      *://*.twitter.com/*
// @exclude      *://x.com/*
// @exclude      *://*.x.com/*
// @exclude      *://*.twimg.com/*
// (amazon 整域不再 exclude；Prime 播放页放行，购物由运行时拦截)
// (amazon 整域不再 exclude；Prime 播放页放行，购物由运行时拦截)
// (amazon 整域不再 exclude；Prime 播放页放行，购物由运行时拦截)
// (amazon 整域不再 exclude；Prime 播放页放行，购物由运行时拦截)
// @exclude      *://*.ebay.com/*
// @exclude      *://*.ebay.co.uk/*
// @exclude      *://*.etsy.com/*
// @exclude      *://*.shopify.com/*
// @exclude      *://*.aliexpress.com/*
// @exclude      *://*.1688.com/*
// @exclude      *://*.pinduoduo.com/*
// @exclude      *://*.yangkeduo.com/*
// @exclude      *://*.meituan.com/*
// @exclude      *://*.dianping.com/*
// @exclude      *://*.ele.me/*
// @exclude      *://*.taobao.com/*
// @exclude      *://*.tmall.com/*
// @exclude      *://*.jd.com/*
// @exclude      *://*.suning.com/*
// @exclude      *://*.apple.com/*
// @exclude      *://*.icloud.com/*
// @exclude      *://*.microsoft.com/*
// @exclude      *://*.office.com/*
// @exclude      *://*.office365.com/*
// @exclude      *://*.live.com/*
// @exclude      *://*.google.com/*
// @exclude      *://*.google.com.hk/*
// @exclude      *://*.google.co.jp/*
// @exclude      *://*.googleapis.com/*
// @exclude      *://*.gstatic.com/*
// @exclude      *://*.baidu.com/*
// @exclude      *://*.bing.com/*
// @exclude      *://*.duckduckgo.com/*
// @exclude      *://*.yahoo.com/*
// @exclude      *://*.wikipedia.org/*
// @exclude      *://*.zhihu.com/*
// @exclude      *://*.weibo.com/*
// @exclude      *://*.weixin.qq.com/*
// @exclude      *://*.qq.com/mail*
// @exclude      *://mail.qq.com/*
// @exclude      *://*.linkedin.com/*
// @exclude      *://*.github.com/*
// @exclude      *://*.github.io/*
// @exclude      *://*.gitlab.com/*
// @exclude      *://*.stackoverflow.com/*
// @exclude      *://*.stackexchange.com/*
// @exclude      *://*.medium.com/*
// @exclude      *://*.quora.com/*
// @exclude      *://*.discord.com/*
// @exclude      *://*.discord.gg/*
// @exclude      *://*.slack.com/*
// @exclude      *://*.telegram.org/*
// @exclude      *://*.whatsapp.com/*
// @exclude      *://web.whatsapp.com/*
// @exclude      *://*.zoom.us/*
// @exclude      *://*.teams.microsoft.com/*
// @exclude      *://*.webex.com/*
// @exclude      *://*.dropbox.com/*
// @exclude      *://*.box.com/*
// @exclude      *://*.drive.google.com/*
// @exclude      *://drive.google.com/*
// @exclude      *://docs.google.com/*
// @exclude      *://sheets.google.com/*
// @exclude      *://slides.google.com/*
// @exclude      *://*.figma.com/*
// @exclude      *://*.canva.com/*
// @exclude      *://*.adobe.com/*
// @exclude      *://*.chatgpt.com/*
// @exclude      *://chatgpt.com/*
// @exclude      *://*.openai.com/*
// @exclude      *://*.claude.ai/*
// @exclude      *://claude.ai/*
// @exclude      *://*.anthropic.com/*
// @exclude      *://*.perplexity.ai/*
// @exclude      *://*.copilot.microsoft.com/*
// @exclude      *://*.bing.com/chat*
// @exclude      *://*.x.ai/*
// @exclude      *://*.grok.x.ai/*
// @exclude      *://*.nytimes.com/*
// @exclude      *://*.bbc.com/*
// @exclude      *://*.bbc.co.uk/*
// @exclude      *://*.cnn.com/*
// @exclude      *://*.reuters.com/*
// @exclude      *://*.bloomberg.com/*
// @exclude      *://*.ft.com/*
// @exclude      *://*.wsj.com/*
// @exclude      *://*.theguardian.com/*
// @exclude      *://*.xinhuanet.com/*
// @exclude      *://*.people.com.cn/*
// @exclude      *://*.163.com/*
// @exclude      *://*.sina.com.cn/*
// @exclude      *://*.ifeng.com/*
// @exclude      *://*.toutiao.com/*
// @exclude      *://*.jianshu.com/*
// @exclude      *://*.csdn.net/*
// @exclude      *://*.juejin.cn/*
// @exclude      *://*.cnblogs.com/*
// @exclude      *://*.segmentfault.com/*
// @exclude      *://*.leetcode.com/*
// @exclude      *://*.leetcode.cn/*
// @exclude      *://*.codeforces.com/*
// @exclude      *://*.atlassian.com/*
// @exclude      *://*.jira.com/*
// @exclude      *://*.salesforce.com/*
// @exclude      *://*.service-now.com/*
// @exclude      *://*.oracle.com/*
// @exclude      *://*.sap.com/*
// @exclude      *://*.cloud.tencent.com/*
// @exclude      *://*.aliyun.com/*
// @exclude      *://*.huaweicloud.com/*
// @exclude      *://*.azure.com/*
// @exclude      *://*.aws.amazon.com/*
// @exclude      *://console.aws.amazon.com/*
// @exclude      *://*.cloudflare.com/*
// @exclude      *://*.vercel.com/*
// @exclude      *://*.netlify.com/*
// @exclude      *://*.booking.com/*
// @exclude      *://*.airbnb.com/*
// @exclude      *://*.tripadvisor.com/*
// @exclude      *://*.ctrip.com/*
// @exclude      *://*.trip.com/*
// @exclude      *://*.qunar.com/*
// @exclude      *://*.12306.cn/*
// @exclude      *://*.spotify.com/*
// @exclude      *://*.music.apple.com/*
// @exclude      *://music.youtube.com/*
// @exclude      *://*.soundcloud.com/*
// @exclude      *://*.steamcommunity.com/*
// @exclude      *://*.steampowered.com/*
// @exclude      *://store.steampowered.com/*
// @exclude      *://*.epicgames.com/*
// @exclude      *://*.xbox.com/*
// @exclude      *://*.playstation.com/*
// @exclude      *://*.nintendo.com/*
// @exclude      *://*.roblox.com/*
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
    bindHotkey: bindHotkey, refreshFab: refreshFabMenu, list: function () { return entries.slice(); }
  };
}

var PCP = __mkPCPanel('vep-pc', '剧集信息面板');
PCP.bindHotkey('Ctrl+Alt+I');


/*
 * ========== 改动记录（近期） ==========
 * v6.8.36  加强非视频站排除（搜索/社交/电商/办公/新闻/AI/云等 @exclude + 运行时名单）
 * v6.8.35  竖排顶距 35px；自动横排再下移 15px；YouTube 降低叠层避免挡官方 CC
 * v6.8.34  竖排单列极限：顶 40px / 底 5px
 * v6.8.33  修复竖横切换强制压透明度可能导致标题不显示；简化过渡动画
 * v6.8.32  韩/日等字符型标题保持竖排；仅拉丁单词型强制横排；加强竖横切换过渡
 * v6.8.31  超长单词触顶后缩字号尽量放全；中文夹英文单词也自动横排
 * v6.8.30  非中文标题自动横排；按完整单词换行/换列，禁止拆词
 * v6.8.29  修复 episodeFromUrl 语法损坏导致整脚本不运行（油猴设置菜单消失）
 * v6.8.28  拉近剧名与集数间距；排除 FB/IG/Reddit/TikTok/抖音/快手/小红书/X 等短视频与社交站
 * v6.8.27  爱奇艺国际站 iq.com 专属适配（.intl-play-title、URL -episode-N-、document.title Episode N）
 * v6.8.26  无具体剧名时显示完整第一句（如「花41元从中国坐火车去蒙古国」），避免半截截断
 * v6.8.25  《书名》整段保留；行首/【】「不为人知的故事 EP01」；鴻門宴（下）优先于竖线后描述句
 * v6.8.24  YT补强：潜行/Sneak 01；第五名發家 ep02；【江峰視界…第550期】节目期号
 * v6.8.21  手机设置滑杆右侧锁定防误触；YouTube 营销长标题优先取 #作品名（如生死金三角），过滤古天乐等明星名误取
 * v6.8.20  酷播 kubb.tv / m.kubb.tv 专属适配（.player-title / 标题「剧名-01-免费…-酷播」）；
 *          合并模式下两位集数（01/02…）整体压缩为 1 个汉字字位（竖排字格与横排宽度均按 1 格计）
 * v6.8.19  面板「页面悬浮」项改为「隐藏页面设置悬浮按钮」：勾选即隐藏右上角悬浮设置入口（Alt+J / 油猴菜单仍可打开）
 * v6.8.18  带符号剧名的单列优先排版：显示层去掉首尾装饰符号、合并 ——/……；竖排按真实字格估列高，
 *          剧名与集数用 WJ 绑定不拆列；长拉丁/符号串到顶也折行，仍遵循「单列先整体上移，距顶 20px 才折多列」
 * v6.8.17  页面悬浮设置按钮可拖动定位；面板增加「锁定悬浮位置」开关
 * v6.8.16  面板新增「页面悬浮设置按钮」开关：可关闭右上角悬浮头像，仍可用 Alt+J / 油猴菜单打开设置
 * v6.8.15  通用站也启用营销长标题精简 + 设置头像默认常驻；竖排稳定逻辑本就全局生效
 * v6.8.14  修复 B站/YouTube 英文标题竖排抖动：位置/字号滞后稳定、样式指纹跳过无变化重绘、拉丁字母固定列宽
 * v6.8.13  【2026最新电视剧】资本女王42 | … #中国电视剧 → 资本女王　42（正文「剧名+集数」优先于泛化#标签）
 * v6.8.12  修复 YouTube 点设置/油猴菜单打不开面板：统一 openSettingsPanel，面板被摘除时自动重建并强制挂到顶层
 * v6.8.11  YouTube/B站设置入口：头像默认常驻（不再仅全屏）；打开面板时强制挂到顶层并夹回视口，避免被播放器盖住
 * v6.8.10 【最新動作大片】… #戰狼4 → 戰狼4；【犯罪動作電影】… #亡命之徒 → 亡命之徒
 *          【】仅为类型词时不采用；#标签带数字续作优先；《书名》优先
 * v6.8.6  横排靠左/靠右收窄最大宽度（min(36vw,340px)），减少遮挡底部字幕；居中为 min(72vw,560px)
 * v6.8.5  集数以 01/02 两位显示；与剧名之间空一个全角字位（　）
 * v6.8.4  垂直位置 12%–88% 放宽单列高度（约 88vh），优先单列，放不下才折多列；贴顶/贴底仍收紧
 * v6.8.3  竖排默认从左到右换列（vertical-lr）；设置面板可切换「从左到右 / 从右到左」；横排不变
 * v6.8.2  横排一律折行，不再省略号截断
 * v6.8.1  横排多列按行估算字号
 * v6.8.0  列数模式：自动 / 单列 / 双列 / 三列
 * v6.7.11  竖排换列方向可在面板切换（从左到右 / 从右到左）
 * v6.7.10  竖排排字顺序改为从左到右换列（vertical-lr），横排不变
 * v6.7.9  位置增加「居中」；横排可左/中/右对齐
 * v6.7.8  水平像素偏移 offsetXPx；竖排贴边也可左右微调
 * v6.7.7  垂直位置 0–100%；垂直像素偏移 offsetYPx；高位置 bottom 锚定
 * v6.7.6  修复竖排垂直位置偏高时折列溢出、可见部分呈倒写
 * v6.7.x  合并显示「剧名+集数」、全站注入、按站配置、油猴存储等（见 @description）
 * =====================================
 */

(function () {
    'use strict';

    // ===== 自定义视频站白名单（v10.1.62）：门户/社交/电商默认不启动，面板里加过的域名强制启用 =====
    const KV_HOSTS_WL = 'ets.hosts.wl';
    const WL_LS_PREFIX = 'episode_title_kv_';
    // 内置视频站白名单：强制启用（含子域），不依赖用户手动添加；面板可查看，移除操作只影响用户层
    const BUILTIN_WL_HOSTS = [
        'trvod.com',       // 唐人街影院
        'vs630.com',       // VS影视
        'guotaijiu.shop',  // 大地影院
        'olevod.com',      // 欧乐影院
        'nbyy.cc',         // 泥巴影院
        'szctv.net',       // 数字潮
        'huaren.live',     // 华人直播类
        'kubb.tv',         // 酷播
        'ondemandchina.com',
        'wetv.vip',
        'yangshipin.cn',
        'plex.tv',         // Plex（含 watch.plex.tv / app.plex.tv）
    ];
    function hostInBuiltinList(host) {
        const h = normalizeHostEntry(host);
        if (!h) return false;
        for (let i = 0; i < BUILTIN_WL_HOSTS.length; i++) {
            const e = BUILTIN_WL_HOSTS[i];
            if (h === e || h.endsWith('.' + e)) return true;
        }
        return false;
    }
    function normalizeHostEntry(v) {
        return String(v || '').trim().toLowerCase()
            .replace(/^[a-z]+:\/\//, '')
            .replace(/^www\./, '')
            .replace(/[\/?#].*$/, '')
            .replace(/^\*\./, '');
    }
    function readWlRaw() {
        try {
            if (typeof GM_getValue === 'function') {
                const v = GM_getValue(KV_HOSTS_WL, null);
                if (v !== null && v !== undefined) return String(v);
            }
        } catch (e) {}
        try { return localStorage.getItem(WL_LS_PREFIX + KV_HOSTS_WL); } catch (e) { return null; }
    }
    let __etsWlCache = null;
    function etsWlInvalidate() { __etsWlCache = null; }
    const DEFAULT_VIDEO_HOSTS_WL = ["duboku.tv","duboku.online","duboku.info","dnvod.org","7xi.tv","pangzisp.hi.cn","chinachuo.com","laodifang.tv","primevideo.com","tv.apple.com","pluto.tv","tubitv.com","therokuchannel.roku.com"];
    function customHostsList() {
        if (__etsWlCache) return __etsWlCache;
        try {
            const raw = readWlRaw();
            const v = raw ? JSON.parse(raw) : [];
            let arr = Array.isArray(v) ? v : (v && Array.isArray(v.hosts) ? v.hosts : []);
            arr = arr.map(normalizeHostEntry).filter(Boolean);
            // 内置影院/流媒体默认进白名单（用户已删的不强制写回；仅补缺失）
            let changed = false;
            DEFAULT_VIDEO_HOSTS_WL.forEach((h) => {
                const n = normalizeHostEntry(h);
                if (n && arr.indexOf(n) < 0) { arr.push(n); changed = true; }
            });
            __etsWlCache = arr;
            if (changed && raw == null) {
                // 仅首次（本地无存储）落盘，避免每次覆盖用户删减
                try { writeCustomHosts(arr); } catch (e) {}
            } else if (changed) {
                // 有存储时也补缺失域名（用户删了某站则已不在 DEFAULT 逻辑？这里仍补；用户可再删）
                try { writeCustomHosts(arr); } catch (e) {}
            }
            return __etsWlCache;
        } catch (e) {
            const arr = DEFAULT_VIDEO_HOSTS_WL.map(normalizeHostEntry).filter(Boolean);
            __etsWlCache = arr;
            return arr;
        }
    }
    function writeCustomHosts(arr) {
        const data = JSON.stringify(arr.map(normalizeHostEntry).filter(Boolean));
        try { if (typeof GM_setValue === 'function') GM_setValue(KV_HOSTS_WL, data); } catch (e) {}
        try { localStorage.setItem(WL_LS_PREFIX + KV_HOSTS_WL, data); } catch (e) {}
        try { etsWlInvalidate(); } catch (e) {}
    }
    function hostInUserList(host) {
        const h = normalizeHostEntry(host);
        if (!h) return false;
        const list = customHostsList();
        for (let i = 0; i < list.length; i++) {
            const e = list[i];
            if (h === e || h.endsWith('.' + e)) return true;
        }
        return false;
    }
    function hostInCustomList(host) {
        return hostInBuiltinList(host) || hostInUserList(host);
    }
    function allWhitelistHosts() {
        const seen = Object.create(null);
        const out = [];
        BUILTIN_WL_HOSTS.forEach((h) => {
            const n = normalizeHostEntry(h);
            if (n && !seen[n]) { seen[n] = 1; out.push(n); }
        });
        customHostsList().forEach((h) => {
            const n = normalizeHostEntry(h);
            if (n && !seen[n]) { seen[n] = 1; out.push(n); }
        });
        return out;
    }
    function addHostToCustomList(host) {
        const h = normalizeHostEntry(host);
        if (!h) return false;
        const arr = customHostsList();
        if (arr.indexOf(h) < 0) arr.push(h);
        writeCustomHosts(arr);
        return true;
    }

    // ===== 白名单导入/导出（剧集脚本与字幕脚本通用格式：每行一个域名，# 开头为注释）=====
    function wlDownloadText(name, text) {
        const blob = new Blob(['\ufeff' + text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = name; a.rel = 'noopener';
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { try { document.body.removeChild(a); } catch (e) {} try { URL.revokeObjectURL(url); } catch (e) {} }, 1500);
    }
    function wlParseHostsText(text) {
        const out = [];
        String(text || '').split(/[\r\n,;\s]+/).forEach((line) => {
            const t = String(line || '').trim();
            if (!t || t.charAt(0) === '#') return;
            const h = normalizeHostEntry(t);
            if (/^[a-z0-9][a-z0-9.\-]*\.[a-z]{2,}$/.test(h) && out.indexOf(h) < 0) out.push(h);
        });
        return out;
    }

/* ==== 名单：一键加入白名单 / 黑名单（常驻菜单）====
 * 陌生站点的悬浮面板打不开、或整站被默认规则挡住时，仍可从油猴/扩展菜单一键把本站
 * 加进白名单（强制启用）或黑名单（强制不启用）；只有这三个名单菜单常驻，其余功能照旧按站点条件启动。
 * 黑名单存 gt_hosts_bl（JSON 数组），PC 版/手机版、剧集/字幕/手势三套脚本共用同一份；
 * 两份名单互斥：加白名单自动移出黑名单，反之亦然。@exclude 的站点脚本不注入，自然没有这些菜单。
 */
const __gtBlKey = 'gt_hosts_bl';
const __gtBlNorm = (v) => String(v || '').trim().toLowerCase()
    .replace(/^[a-z]+:\/\//, '')
    .replace(/^www\./, '')
    .replace(/[\/?#].*$/, '')
    .replace(/^\*\./, '')
    .replace(/:\d+$/, '');
const __gtBlRead = () => {
    let raw = null;
    try { raw = (typeof GM_getValue === 'function') ? GM_getValue(__gtBlKey, null) : null; } catch (e) {}
    if (raw == null) { try { raw = localStorage.getItem(__gtBlKey); } catch (e) {} }
    let arr = [];
    if (Array.isArray(raw)) arr = raw;
    else if (typeof raw === 'string' && raw.trim()) {
        try {
            const j = JSON.parse(raw);
            arr = Array.isArray(j) ? j : ((j && (j.hosts || j.blacklist)) || []);
        } catch (e) { arr = raw.split(/[\r\n,;\s]+/); }
    }
    return arr.map(__gtBlNorm).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i);
};
const __gtBlWrite = (arr) => {
    const list = (arr || []).map(__gtBlNorm).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).sort();
    let data = '[]';
    try { data = JSON.stringify(list); } catch (e) {}
    try { if (typeof GM_setValue === 'function') GM_setValue(__gtBlKey, data); } catch (e) {}
    try { localStorage.setItem(__gtBlKey, data); } catch (e) {}
    return list;
};
const __gtHostInBl = (host) => {
    const h = __gtBlNorm(host || (location.hostname || ''));
    if (!h) return false;
    return __gtBlRead().some((e) => h === e || h.endsWith('.' + e));
};
const __gtBlDrop = (h) => __gtBlWrite(__gtBlRead().filter((x) => x !== h));
// wlHas / wlAdd / wlDrop 由各脚本传入自己的白名单实现，黑名单统一走 gt_hosts_bl
const __gtListMenus = (wlHas, wlAdd, wlDrop) => {
    try {
        if (typeof GM_registerMenuCommand !== 'function') return;
        if (window.top !== window.self) return;         // 只在顶层页注册，iframe 里不重复
        if (window.__gtListMenusDone) return;           // SPA 反复注入只注册一次
        window.__gtListMenusDone = true;
        const here = () => __gtBlNorm(location.hostname);
        // 本站名单状态：白名单在册 → 白名单项后 ✅；黑名单在册 → 黑名单项后 ✅；都不在 → 两项 ❌
        const state = () => {
            const h = here();
            let inWl = false;
            try { inWl = !!(h && wlHas && wlHas(h)); } catch (e) {}
            return { h: h, inWl: inWl, inBl: !!(h && __gtHostInBl(h)) };
        };
        const ids = [];
        let shown = '';
        const dropAll = () => { while (ids.length) { try { PCP.unreg(ids.pop()); } catch (e) {} } };
        const sync = (force) => {
            const st = state();
            const key = (st.inWl ? 'wl' : '-') + '|' + (st.inBl ? 'bl' : '-');
            if (!force && key === shown) return;
            shown = key;
            dropAll();
            try {
                ids.push(PCP.reg('名单：一键加入白名单（本站）' + (st.inWl ? ' ✅' : ' ❌'), () => {
                    const h = here();
                    if (!h) return;
                    __gtBlDrop(h);                              // 互斥：先移出黑名单
                    try { if (wlAdd) wlAdd(h); } catch (e) {}
                    sync(true);
                    try { alert(xiT('已加入白名单：') + h + '\n' + xiT('（同时移出黑名单）刷新页面后生效')); } catch (e) {}
                }));
            } catch (e) {}
            try {
                ids.push(PCP.reg('名单：一键加入黑名单（本站）' + (st.inBl ? ' ✅' : ' ❌'), () => {
                    const h = here();
                    if (!h) return;
                    __gtBlWrite(__gtBlRead().concat([h]));
                    try { if (wlDrop) wlDrop(h); } catch (e) {}  // 互斥：移出白名单
                    sync(true);
                    try { alert(xiT('已加入黑名单：') + h + '\n' + xiT('（同时移出白名单）刷新页面后生效')); } catch (e) {}
                }));
            } catch (e) {}
            try {
                ids.push(PCP.reg('名单：本站移出白名单/黑名单', () => {
                    const h = here();
                    if (!h) return;
                    const cur = state();
                    if (!cur.inWl && !cur.inBl) { try { alert(xiT('本站不在任何名单里：') + h); } catch (e) {} return; }
                    if (cur.inBl) __gtBlDrop(h);
                    if (cur.inWl) { try { if (wlDrop) wlDrop(h); } catch (e) {} }
                    sync(true);
                    try { alert(xiT('已移出名单：') + h + '\n' + xiT('刷新页面后生效')); } catch (e) {}
                }));
            } catch (e) {}
        };
        sync(true);
        try { setInterval(timed('listSync', () => sync(false)), 1500); } catch (e) {}
        try { window.addEventListener('focus', () => sync(false)); } catch (e) {}
        try { window.addEventListener('storage', () => sync(false)); } catch (e) {}
    } catch (e) {}
};
    __gtListMenus(hostInCustomList, addHostToCustomList, (h) => { writeCustomHosts(customHostsList().filter((x) => x !== h)); });

    // 运行时再拦一层：敏感登录/支付路径（@exclude 对 hash 路由、部分 SPA 可能漏网）
    // 视频站自己的 /login 也不该挂剧集浮层，避免挡表单、抢焦点。
    function isSensitivePage() {
        try {
            const path = ((location.pathname || '') + ' ' + (location.hash || '')).toLowerCase();
            const host = (location.hostname || '').toLowerCase().replace(/^www\./, '');
            if (__gtHostInBl(host)) return true;   // 黑名单站点：整页不启用
            // 已知视频/流媒体站：永不因“门户名单”误杀（仍可因 login 路径拦截）
            const isVideoHost = /(^|\.)(youtube\.com|youtu\.be|bilibili\.com|b23\.tv|iqiyi\.com|iq\.com|youku\.com|v\.qq\.com|qq\.com|mgtv\.com|fun\.tv|sohu\.com|le\.com|pptv\.com|zhiliangguan\.com|netflix\.com|disney(plus)?\.com|hulu\.com|primevideo\.com|tv\.apple\.com|pluto\.tv|tubitv\.com|tubi\.tv|therokuchannel\.roku\.com|max\.com|hbomax\.com|twitch\.tv|niconico\.jp|nicovideo\.jp|vimeo\.com|dailymotion\.com|iyf\.tv|kubb\.tv|ondemandchina\.com|trvod\.|szctv\.|wetv\.vip|weverse\.io|spotify\.com|huaren\.live|vs630\.com|guotaijiu\.shop|olevod\.com|nbyy\.cc|duboku\.tv|duboku\.online|duboku\.info|duboku\.net|duboku\.io|dnvod\.org|7xi\.tv|pangzisp\.hi\.cn|chinachuo\.com|laodifang\.tv|plex\.tv)$/i.test(host)
                || /(^|\.)(youtube|bilibili|iqiyi|youku|netflix|disney|hulu|twitch|trvod|vs630|olevod|nbyy|guotaijiu|plex)\./i.test(host);
            // 明显非视频站（搜索/社交/电商/办公/新闻/云/AI/游戏商店等）
            const allowAmazonVideo = /(^|\.)primevideo\.com$/.test(host)
                || (/(^|\.)amazon\./.test(host) && /\/gp\/video|\/video\/detail|\/tv\/|\/movie\//i.test(location.pathname || ''));
            const allowWestStream = /(^|\.)(tv\.apple\.com|pluto\.tv|tubitv\.com|tubi\.tv|therokuchannel\.roku\.com)$/.test(host);
            if (allowAmazonVideo || allowWestStream) { /* fall through as video host */ }
            else { /* keep nonVideo */ }
            // 央视网：tv / live / v / vdn 等子站是视频页，不按资讯站口径拦（图文子站仍由 nonVideo 拦下）
            const cctvVideo = /^(tv|live|v|vdn|m|player)\.cctv\.com$/i.test(host);
            const nonVideo = /(^|\.)(google|baidu|bing|duckduckgo|yahoo|wikipedia|zhihu|weibo|twitter|x\.com|facebook|instagram|linkedin|reddit|github|gitlab|stackoverflow|stackexchange|notion|feishu|larksuite|dingtalk|taobao|tmall|jd|pinduoduo|yangkeduo|aliexpress|amazon|ebay|etsy|shopify|alipay|paypal|stripe|apple|icloud|microsoft|office|office365|sharepoint|onedrive|dropbox|box\.com|figma|canva|adobe|chatgpt|openai|claude|anthropic|perplexity|copilot|nytimes|bbc|cnn|reuters|bloomberg|theguardian|wsj|xinhuanet|people\.com\.cn|cctv|toutiao|jianshu|csdn|juejin|cnblogs|segmentfault|leetcode|atlassian|salesforce|oracle|sap|aliyun|huaweicloud|azure|cloudflare|vercel|netlify|booking|airbnb|tripadvisor|ctrip|trip\.com|qunar|12306|steamcommunity|steampowered|epicgames|xbox|playstation|nintendo|roblox|meituan|dianping|ele\.me|discord|slack|telegram|whatsapp|zoom\.us|webex|aws\.amazon|amazonaws)\b/i.test(host);
            // 面板里加过的站点：不受“门户名单/搜索结果路径”拦截（登录/支付路径仍然拦）
            const custom = hostInCustomList(host);
            if (!custom && !cctvVideo && nonVideo && !isVideoHost && !allowAmazonVideo && !allowWestStream) return true;
            // 纯搜索结果/文档/网盘路径（即使宿主含 video 子串）
            if (!custom && /\/(search|s\?|webhp|maps|translate|mail|docs?|sheets|slides|drive|calendar)\b/i.test(path) && /google|baidu|bing|yahoo/.test(host)) return true;
            return /\/(login|log-in|signin|sign-in|sign_in|signup|sign-up|sign_up|register|passport|oauth|sso|auth(?:enticate)?|account\/login|accounts\/login|user\/login|users\/sign_in|session(?:s)?\/new|cas\/login|idp\/|password\/(reset|forgot)|forgot[-_]?password|reset[-_]?password|2fa|mfa|captcha|checkout|cashier|payment|wallet)(\b|\/|$|\?|#)/i.test(path)
                || /[?#].*(login|signin|sign-in|oauth|sso|auth)=/i.test(location.href || '');
        } catch (e) {
            return false;
        }
    }
    if (isSensitivePage()) {
        // 整页不挂 UI；加白名单/黑名单走常驻的「名单：…」菜单
        return;
    }

    // ============ 主题定义 ============
    const THEMES = {
        default: {
            name: '默认暗色',
            color: '#ffffff',
            bgFrom: 'rgba(0,0,0,',
            bgTo: 'rgba(0,0,0,',
            textShadow: '2px 2px 6px rgba(0,0,0,0.8)',
            panelBg: 'rgba(20, 20, 20, 0.95)',
            panelBorder: 'rgba(255,255,255,0.15)',
            accent: '#4fc3f7',
        },
        cyberpunk: {
            name: '赛博朋克',
            color: '#00ffff',
            bgFrom: 'rgba(255,0,128,',
            bgTo: 'rgba(0,255,255,',
            textShadow: '0 0 10px #00ffff, 0 0 20px #00ffff',
            panelBg: 'rgba(10, 10, 30, 0.95)',
            panelBorder: 'rgba(0,255,255,0.3)',
            accent: '#ff0080',
        },
        minimal: {
            name: '极简白',
            color: '#333333',
            bgFrom: 'rgba(255,255,255,',
            bgTo: 'rgba(255,255,255,',
            textShadow: '1px 1px 3px rgba(0,0,0,0.2)',
            panelBg: 'rgba(255, 255, 255, 0.95)',
            panelBorder: 'rgba(0,0,0,0.1)',
            accent: '#333333',
        },
        neon: {
            name: '霓虹渐变',
            color: '#ffe066',
            bgFrom: 'rgba(138,43,226,',
            bgTo: 'rgba(255,20,147,',
            textShadow: '0 0 8px #ffe066, 0 0 16px #ff1493',
            panelBg: 'rgba(30, 0, 40, 0.95)',
            panelBorder: 'rgba(255,224,102,0.3)',
            accent: '#ffe066',
        },
    };

    // ============ 炫彩渐变字（v10.0.1 / v11.9.0.4.4.15） ============
    // 播放器页面对 background-clip:text + transparent fill 极不友好（常变成纯黑/不变色）。
    // 现改为：按所选配色表在色停之间插值，直接写 color / -webkit-text-fill-color（实色流动）。
    // 背景药丸仍用主题 background，与文字颜色分离。
    const RAINBOW_PALETTES = {
        rainbow: { name: '七彩', stops: ['#ff1744', '#ff6d00', '#ffd600', '#00e676', '#00e5ff', '#2979ff', '#d500f9', '#ff1744'] },
        spectrum: { name: '光谱', stops: ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#00acc1', '#1e88e5', '#8e24aa', '#e53935'] },
        neon: { name: '霓虹', stops: ['#00e5ff', '#00ff9d', '#c6ff00', '#ffea00', '#ff00d4', '#7c4dff', '#00e5ff'] },
        aurora: { name: '极光', stops: ['#00c6ff', '#5b8cff', '#7f5bff', '#b388ff', '#00ffc6', '#64ffda', '#00c6ff'] },
        sunset: { name: '晚霞', stops: ['#ff1744', '#ff512f', '#ff8a00', '#f09819', '#ffd194', '#ff6b9d', '#ff1744'] },
        gold: { name: '流金', stops: ['#fff8e1', '#ffe259', '#ffd86f', '#ffa751', '#c99700', '#ffb300', '#fff8e1'] },
        candy: { name: '糖果', stops: ['#ff80ab', '#ff4081', '#ea80fc', '#b388ff', '#82b1ff', '#80d8ff', '#ff80ab'] },
        ocean: { name: '深海', stops: ['#01579b', '#0277bd', '#00b0ff', '#18ffff', '#00e5a8', '#004d40', '#01579b'] },
        forest: { name: '森林', stops: ['#1b5e20', '#43a047', '#aeea00', '#c6ff00', '#69f0ae', '#00695c', '#1b5e20'] },
        fire: { name: '烈焰', stops: ['#b71c1c', '#e53935', '#ff6d00', '#ffab00', '#ffea00', '#ff3d00', '#b71c1c'] },
        ice: { name: '冰晶', stops: ['#e3f2fd', '#90caf9', '#40c4ff', '#18ffff', '#b388ff', '#e1bee7', '#e3f2fd'] },
        pastel: { name: '马卡龙', stops: ['#ffcdd2', '#f8bbd0', '#e1bee7', '#c5cae9', '#b2ebf2', '#c8e6c9', '#fff9c4', '#ffcdd2'] },
        cyber: { name: '赛博', stops: ['#00f0ff', '#00ff9f', '#bd00ff', '#ff00e5', '#00f0ff'] },
        rose: { name: '玫瑰', stops: ['#ffc1e3', '#ff80ab', '#f50057', '#c51162', '#ff8a80', '#ffc1e3'] },
        tropical: { name: '热带', stops: ['#ff6f00', '#ffab00', '#00e676', '#1de9b6', '#00b0ff', '#ea80fc', '#ff6f00'] },
        grape: { name: '葡萄', stops: ['#4a148c', '#7b1fa2', '#ce93d8', '#ea80fc', '#5c6bc0', '#4a148c'] },
        magma: { name: '岩浆', stops: ['#3e2723', '#bf360c', '#ff6f00', '#ffd600', '#ff3d00', '#3e2723'] },
        mint: { name: '薄荷', stops: ['#e0f7fa', '#80deea', '#26a69a', '#69f0ae', '#b2ff59', '#e0f7fa'] },
    };
    // 炫彩展现：整段同色流动 → 逐字相位差「彩虹波」+ 多层霓虹外发光。
    // 仍写实色 color / text-shadow（不用 background-clip:text），避免播放器页变黑。
    const RAINBOW_PERIOD = 4800;          // 一波扫完周期（略快，更有动感）
    const RAINBOW_GLYPH_STEP = 0.07;      // 相邻字相位差，约 14 字铺满一整轮配色
    const RAINBOW_TICK_MS = 50;           // 刷新间隔，更跟手

    function rainbowPalette() {
        return RAINBOW_PALETTES[config.rainbowStyle] || RAINBOW_PALETTES.rainbow;
    }

    function parseHexColor(hex) {
        let h = String(hex || '').replace('#', '').trim();
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        if (h.length !== 6) return [255, 224, 102];
        const n = parseInt(h, 16);
        if (!Number.isFinite(n)) return [255, 224, 102];
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }

    function lerpColorHex(a, b, t) {
        const A = parseHexColor(a);
        const B = parseHexColor(b);
        t = Math.max(0, Math.min(1, t));
        const r = Math.round(A[0] + (B[0] - A[0]) * t);
        const g = Math.round(A[1] + (B[1] - A[1]) * t);
        const bl = Math.round(A[2] + (B[2] - A[2]) * t);
        return '#' + [r, g, bl].map(function (x) {
            const s = x.toString(16);
            return s.length < 2 ? '0' + s : s;
        }).join('');
    }

    function rainbowColorAt(phase) {
        const stops = (rainbowPalette().stops || []).slice();
        if (stops.length < 2) return stops[0] || '#ffe066';
        const seg = stops.length - 1;
        const x = ((phase % 1) + 1) % 1 * seg;
        const i = Math.min(seg - 1, Math.floor(x));
        const t = x - i;
        return lerpColorHex(stops[i], stops[i + 1], t);
    }

    function rainbowRgba(hex, a) {
        const rgb = parseHexColor(hex);
        return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a + ')';
    }

    // 霓虹外发光（锐化版）：少层、小模糊，避免大半径光晕把字芯拖虚
    function rainbowNeonShadow(hex) {
        return [
            '0 0 0.6px rgba(0,0,0,0.9)',
            '0 1px 1px rgba(0,0,0,0.55)',
            '0 0 2px ' + rainbowRgba(hex, 0.85),
            '0 0 5px ' + rainbowRgba(hex, 0.4)
        ].join(', ');
    }

    function rainbowTargets() {
        const out = [];
        if (!titleEl) return out;
        out.push(titleEl);
        try {
            titleEl.querySelectorAll('.evt-col, .evt-title, .evt-episode, .evt-ep-digits, .evt-sym, .evt-combine').forEach(function (el) {
                out.push(el);
            });
        } catch (e) {}
        return out;
    }

    // 把可见文字拆成逐字 span.evt-rb，便于每字独立上色形成「彩虹波」
    function prepareRainbowGlyphs() {
        if (!titleEl || !config.rainbowText) return;
        try {
            if (titleEl.querySelector('.evt-rb')) return; // 已拆过，避免反复包壳
            const walk = function (node) {
                if (!node) return;
                if (node.nodeType === 3) {
                    const raw = node.nodeValue;
                    if (!raw || !/\S/.test(raw)) return;
                    const frag = document.createDocumentFragment();
                    const chars = Array.from(raw);
                    for (let i = 0; i < chars.length; i++) {
                        const ch = chars[i];
                        if (ch === ' ' || ch === '\u00a0' || ch === '\u3000' || ch === '\n' || ch === '\t') {
                            frag.appendChild(document.createTextNode(ch));
                            continue;
                        }
                        const sp = document.createElement('span');
                        sp.className = 'evt-rb';
                        sp.textContent = ch;
                        sp.style.cssText = 'display:inline;color:inherit;-webkit-text-fill-color:inherit;' +
                            '-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision;';
                        frag.appendChild(sp);
                    }
                    node.parentNode.replaceChild(frag, node);
                    return;
                }
                if (node.nodeType !== 1) return;
                // 已是单字合并格 / 符号格：整格当作一个「字」上色，不再拆内部
                const cls = node.className || '';
                if (/\bevt-combine\b|\bevt-sym\b|\bevt-ep-digits\b|\bevt-rb\b/.test(cls)) {
                    if (!/\bevt-rb\b/.test(cls)) node.classList.add('evt-rb');
                    return;
                }
                const kids = Array.prototype.slice.call(node.childNodes || []);
                for (let k = 0; k < kids.length; k++) walk(kids[k]);
            };
            walk(titleEl);
            // 按 DOM 顺序编号，决定相位差
            const glyphs = titleEl.querySelectorAll('.evt-rb');
            for (let i = 0; i < glyphs.length; i++) {
                glyphs[i].setAttribute('data-rb', String(i));
            }
        } catch (e) {}
    }

    function applyRainbowColor(color) {
        // 兼容旧调用：整段同色兜底（无 glyph 时）
        const targets = rainbowTargets();
        for (let i = 0; i < targets.length; i++) {
            const el = targets[i];
            try {
                el.style.setProperty('color', color, 'important');
                el.style.setProperty('-webkit-text-fill-color', color, 'important');
                el.style.setProperty('background-image', 'none', 'important');
                el.style.setProperty('-webkit-background-clip', 'border-box', 'important');
                el.style.setProperty('background-clip', 'border-box', 'important');
                el.style.setProperty('filter', 'none', 'important');
            } catch (e) {}
        }
    }

    function applyRainbowWave(phase) {
        if (!titleEl) return;
        prepareRainbowGlyphs();
        const glyphs = titleEl.querySelectorAll('.evt-rb');
        if (!glyphs || !glyphs.length) {
            // 还没拆出字：整段同色 + 霓虹影
            const color = rainbowColorAt(phase);
            applyRainbowColor(color);
            try {
                titleEl.style.setProperty('text-shadow', rainbowNeonShadow(color), 'important');
            } catch (e) {}
            return;
        }
        // 外层不再统一上色，避免盖住子字颜色
        try {
            titleEl.style.setProperty('color', 'inherit', 'important');
            titleEl.style.setProperty('-webkit-text-fill-color', 'inherit', 'important');
            titleEl.style.setProperty('background-image', 'none', 'important');
            titleEl.style.setProperty('filter', 'none', 'important');
        } catch (e) {}
        for (let i = 0; i < glyphs.length; i++) {
            const el = glyphs[i];
            let idx = i;
            try {
                const d = el.getAttribute('data-rb');
                if (d != null && d !== '') idx = parseInt(d, 10) || i;
            } catch (e) {}
            const color = rainbowColorAt(phase + idx * RAINBOW_GLYPH_STEP);
            try {
                el.style.setProperty('color', color, 'important');
                el.style.setProperty('-webkit-text-fill-color', color, 'important');
                el.style.setProperty('text-shadow', rainbowNeonShadow(color), 'important');
                el.style.setProperty('background-image', 'none', 'important');
                el.style.setProperty('filter', 'none', 'important');
                el.style.setProperty('-webkit-font-smoothing', 'antialiased', 'important');
                el.style.setProperty('text-rendering', 'geometricPrecision', 'important');
            } catch (e) {}
        }
    }

    // 兼容旧调用名：不再生成 clip 渐变 CSS，背景只保留主题药丸
    function rainbowGradientCss(isVertical) {
        return 'none';
    }
    function rainbowBackgroundCss(isVertical, pillStyle) {
        return '';
    }

    let rainbowTimer = null;
    let rainbowPhaseShift = 0;
    let rainbowGlyphSig = '';

    function tickRainbow() {
        if (!config.rainbowText || !titleEl) return;
        // 标题 DOM 被重绘后签名变了，需要重新拆字
        try {
            const sig = (titleEl.textContent || '') + '|' + (titleEl.childNodes ? titleEl.childNodes.length : 0);
            if (sig !== rainbowGlyphSig) {
                rainbowGlyphSig = sig;
            }
        } catch (e) {}
        const phase = ((Date.now() + rainbowPhaseShift) % RAINBOW_PERIOD) / RAINBOW_PERIOD;
        applyRainbowWave(phase);
    }

    function ensureRainbowTicker() {
        if (rainbowTimer) return;
        tickRainbow();
        rainbowTimer = setInterval(tickRainbow, RAINBOW_TICK_MS);
    }

    function stopRainbowTicker() {
        if (!rainbowTimer) return;
        clearInterval(rainbowTimer);
        rainbowTimer = null;
    }

    function resetRainbowPhase() {
        // 换配色时从当前色停重新起相，立刻能看出差别
        rainbowPhaseShift = -Date.now();
        rainbowGlyphSig = '';
        try { tickRainbow(); } catch (e) {}
    }

    // 双列/多列背景下沉：每列各自画药丸底，外层保持透明，列间距透出视频不连成黑条
    function applyColumnBackgrounds(sink, isVertical, bgStyle, rainbowOn, pos) {
        if (!titleEl) return;
        const cols = titleEl.querySelectorAll('.evt-col');
        if (!cols || !cols.length) return;
        if (!sink) {
            // 恢复：清掉列上遗留的背景样式，避免切回单列后残留
            for (let i = 0; i < cols.length; i++) {
                const c = cols[i];
                try {
                    c.style.removeProperty('background');
                    c.style.removeProperty('background-image');
                    c.style.removeProperty('background-repeat');
                    c.style.removeProperty('background-size');
                    c.style.removeProperty('background-position');
                    c.style.removeProperty('background-clip');
                    c.style.removeProperty('-webkit-background-clip');
                    c.style.removeProperty('padding');
                    c.style.removeProperty('border-radius');
                    c.style.removeProperty('color');
                    c.style.removeProperty('-webkit-text-fill-color');
                    c.style.removeProperty('filter');
                    c.style.removeProperty('text-shadow');
                } catch (e) {}
            }
            return;
        }
        const pad = isVertical ? '10px 6px 6px' : '6px 10px';
        const rad = isVertical
            ? (pos === 'center' ? '10px' : (pos === 'left' ? '0 10px 10px 0' : '10px 0 0 10px'))
            : '10px';
        for (let i = 0; i < cols.length; i++) {
            const c = cols[i];
            try {
                c.style.setProperty('padding', pad, 'important');
                c.style.setProperty('border-radius', rad, 'important');
                c.style.setProperty('box-sizing', 'border-box', 'important');
                if (rainbowOn) {
                    // 列背景用主题药丸；文字颜色交给 tickRainbow 写实色流动
                    c.style.setProperty('background', bgStyle, 'important');
                    if (!/gradient\(/i.test(String(bgStyle || ''))) {
                        c.style.setProperty('background-image', 'none', 'important');
                    }
                    c.style.setProperty('background-clip', 'border-box', 'important');
                    c.style.setProperty('-webkit-background-clip', 'border-box', 'important');
                    const colColor = rainbowColorAt(0);
                    c.style.setProperty('color', colColor, 'important');
                    c.style.setProperty('-webkit-text-fill-color', colColor, 'important');
                    c.style.setProperty('text-shadow', '0 0 2px rgba(0,0,0,0.75), 0 1px 3px rgba(0,0,0,0.55)', 'important');
                    c.style.setProperty('filter', 'none', 'important');
                } else {
                    // 主题渐变写在 background 简写里会落到 background-image；
                    // 若再强制 background-image:none 会把渐变清掉，导致两侧/多列渐变色失效。
                    c.style.setProperty('background', bgStyle, 'important');
                    if (!/gradient\(/i.test(String(bgStyle || ''))) {
                        c.style.setProperty('background-image', 'none', 'important');
                    } else {
                        try { c.style.removeProperty('background-image'); } catch (e) {}
                    }
                    c.style.removeProperty('background-clip');
                    c.style.removeProperty('-webkit-background-clip');
                    c.style.removeProperty('color');
                    c.style.removeProperty('-webkit-text-fill-color');
                    c.style.removeProperty('filter');
                    c.style.removeProperty('text-shadow');
                }
            } catch (e) {}
        }
    }


    // ============ 一键预设 ============
    // 只覆盖“显示相关”参数；左右位置、启用开关、自定义文字、快捷键属于用户习惯，预设一律不碰。
    const PRESETS = {
        pc: {
            label: '电脑',
            cfg: { layout: 'vertical', offsetY: 50, fontSize: 34, fontWeight: 900,
                   bgOpacity: 0.45, adaptiveFontSize: true, immersiveFade: 0,
                   episodeFontSize: 0, columnGap: 10 },
        },
        mobile: {
            label: '手机',
            cfg: { layout: 'vertical', offsetY: 44, fontSize: 26, fontWeight: 700,
                   bgOpacity: 0.35, adaptiveFontSize: true, immersiveFade: 10,
                   episodeFontSize: 0, columnGap: 4 },
        },
        minimal: {
            label: '极简',
            cfg: { layout: 'vertical', offsetY: 50, fontSize: 26, fontWeight: 400,
                   bgOpacity: 0, adaptiveFontSize: true, immersiveFade: 20,
                   episodeFontSize: 16, columnGap: 18 },
        },
    };

    // ============ 配置管理 ============
    const DEFAULTS = {
        enabled: true,
        position: 'left',
        layout: 'vertical',
        fontSize: 50,
        fontSizeWindow: 40, // v11.1.0.0.0：页面模式（非全屏）专用字号；0 = 跟随 fontSize
        fontWeight: 900,
        color: '#ffffff',
        bgOpacity: 0,
        displayMode: 'both',
        // v6.7：侧边默认只显示「剧名+数字集数」（红日第一集 → 红日1），单列显示；关闭后回到两列旧样式。
        compactEp: true,
        showSubtitle: true, // v11.9.0.4.2.80：显示副标题（当期小标题单独成列）；关闭时不显示小标题，只把日期/集数/期数/季数等后缀补到副标位置
        customText: '',
        customTextEnabled: false, // v10.1.7：只有本次升级后自己填的文字才算数
        offsetY: 50, // 竖排垂直位置 %（0–100）
        offsetYPx: 0, // 竖排垂直像素偏移，正数下移、负数上移；与百分比叠加
        offsetYHoriz: 50, // 横排垂直位置 %（0–100）；与竖排独立
        offsetYPxHoriz: 0, // 横排垂直像素偏移，正数下移；与竖排独立
        offsetXPx: 0, // 水平像素偏移，正数右移、负数左移；竖排相对贴边、横排相对左/中/右对齐位置
        // v11.7.3.0.0：非全屏（页面模式）单独定位。不勾「非全屏单独设置位置」时这三项不生效、跟随上面三项
        windowPos: true,
        offsetYWindow: 50,  // 非全屏竖排垂直位置 %（0–100）
        offsetYPxWindow: 0, // 非全屏竖排垂直像素偏移，正数下移
        offsetYHorizWindow: 50,  // 非全屏横排垂直位置 %
        offsetYPxHorizWindow: 0, // 非全屏横排垂直像素偏移
        offsetXPxWindow: 0, // 非全屏水平像素偏移，正数右移
        theme: 'default',
        // v10.0.1：炫彩渐变字。开启后文字用多色流动渐变，忽略「文字颜色」与主题描边
        rainbowText: true,
        rainbowStyle: 'rainbow',
        animation: true,
        // v4.1：默认关闭“全屏自动隐藏”。旧版默认 true 会让全屏必然不显示，
        // 而全屏检测又存在误判（见 isFullscreen 注释），两者叠加直接导致“全屏不显示”。
        autoHideFullscreen: false,
        touchMode: true,
        replayOnEpisodeChange: true,
        adaptiveFontSize: true,
        immersiveFade: 0, // 0=常驻显示；>0 表示切集静默 N 秒后淡到半透明
        hotkeyToggle: 'Alt+E',
        hotkeySettings: 'Alt+J',
        perSite: false,
        preset: '', // '' = 未套用预设；手动调整后变 'custom'
        uprightDigits: true, // 竖排：true=全部直立；false=仅纯符号可 mixed，文字/数字仍直立
        combineShortWords: true, // v10.1.19：竖排里 2~3 个字母/数字的短词（4K/3D/HD）合成一个汉字位
        verticalDir: 'lr', // 竖排换列方向：lr=从左到右(vertical-lr)，rl=从右到左(vertical-rl)；横排忽略
        episodeFontSize: 0, // 集数字号(px)，0 = 自动取剧名的 70%
        columnGap: 4, // 两列之间的额外间距(px)。竖排下 line-height 即列宽，用它拉开列间距
        // v6.8.0：列数模式。auto=按可用高度自动折列（旧行为）；1/2/3=固定列数，超长剧名按列数均分
        columns: 'auto',
        // v6.8.55：竖排多列走列盒；右列（含集数列）垂直对齐跟随首列，首列居中则右列居中、首列顶对齐则右列顶对齐；false=关闭列盒沿用旧的顶对齐
        centerRestCols: true,
        // v6.0：设置入口改为头像按钮。头像图片地址留空时用内置 SVG 头像；
        // 默认仅在全屏显示，避免普通页面上多出一个悬浮球。
        avatarUrl: '',
        avatarFullscreenOnly: true,
        showFloatingSettings: true, // 页面右上角悬浮设置按钮
        floatingSettingsLocked: true, // 锁定悬浮按钮位置（解锁后可拖动）
        // v6.6：只想在真正全屏看剧时看到剧名/集数，窗口/网页浏览时不想被挡着，可开启此项。
        // 与 autoHideFullscreen 互斥（同时开启等于哪都不显示），勾选一个会自动取消另一个。
        fullscreenOnly: false,
    };

    // ============ 存储层（v6.5） ============
    // 旧版全部写页面 localStorage，有两个坑：
    //   1) 浏览器「关闭时清除 Cookie 及网站数据」、站点自身清理、隐私窗口等，都会把配置一起抹掉，
    //      表现就是「面板里点保存没问题，重启浏览器后回到默认」；
    //   2) 「按站配置」关掉时，站点键与全局键同名（都是 episode_title_global），saveConfig 先写入完整配置、
    //      紧接着又用只含 3 个全局项的对象覆盖同一个键，配置当场就没了。
    // 现在：优先写油猴自身存储（GM_setValue，存在扩展里，不随页面数据被清），同时双写 localStorage 兜底；
    //       全局项与站点配置各用独立键，互不覆盖；首次运行自动迁移旧数据。
    const KV_GLOBAL = 'ets.global';        // 只存 perSite / avatarUrl / avatarFullscreenOnly
    const KV_SITE = 'ets.site.';           // 每站一份完整配置
    const KV_ALL = 'ets.site.__all__';     // 关闭「按站配置」时的统一配置
    const KV_PANEL_POS = 'ets.panelPos';
    const LS_PREFIX = 'episode_title_kv_';

    function gmStoreReady() {
        return typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
    }

    function rawGet(key) {
        if (gmStoreReady()) {
            try {
                const v = GM_getValue(key, null);
                if (v !== null && v !== undefined) return String(v);
            } catch (e) {}
        }
        try { return localStorage.getItem(LS_PREFIX + key); } catch (e) { return null; }
    }

    function rawSet(key, value) {
        const str = String(value);
        let ok = false;
        if (gmStoreReady()) {
            try { GM_setValue(key, str); ok = true; } catch (e) {}
        }
        try { localStorage.setItem(LS_PREFIX + key, str); ok = true; } catch (e) {}
        return ok;
    }

    function parseStored(str) {
        try {
            const v = JSON.parse(str || '{}');
            return (v && typeof v === 'object') ? v : {};
        } catch (e) { return {}; }
    }

    function pickGlobal(cfg) {
        return { perSite: cfg.perSite, avatarUrl: cfg.avatarUrl, avatarFullscreenOnly: cfg.avatarFullscreenOnly, showFloatingSettings: cfg.showFloatingSettings !== false, floatingSettingsLocked: cfg.floatingSettingsLocked !== false };
    }

    // 旧版 localStorage 数据一次性搬进新存储；其它站点的旧配置在各站首次访问时各自迁移
    function migrateLegacyStore() {
        if (rawGet('ets.migrated') === '1') return;
        try {
            const legacyGlobal = parseStored(localStorage.getItem('episode_title_global'));
            const legacySite = parseStored(localStorage.getItem('episode_title_' + location.hostname))
                || parseStored(localStorage.getItem('episode_title_' + siteHostKey()));
            if (Object.keys(legacyGlobal).length || Object.keys(legacySite).length) {
                const merged = Object.assign({}, DEFAULTS, legacyGlobal, legacySite);
                rawSet(siteStoreKey(merged.perSite), JSON.stringify(merged));
                rawSet(KV_GLOBAL, JSON.stringify(pickGlobal(merged)));
            }
            const legacyPos = localStorage.getItem('episode_title_panel_pos');
            if (legacyPos) rawSet(KV_PANEL_POS, legacyPos);
        } catch (e) {}
        rawSet('ets.migrated', '1');
    }

    // v10.1.4：同族域名归一。爱奇艺登录态常落在 www / vip / m 等子域，若按原始 hostname
    // 存配置，同一部剧在登录与登出状态下会读到两份不同的站点配置（旧版覆盖的剧名只命中其中一份）。
    function siteHostKey() {
        const h = (location.hostname || '').toLowerCase();
        if (/(^|\.)iqiyi\.com$/.test(h)) return 'iqiyi.com';
        return h;
    }
    function siteStoreKey(perSite) {
        return perSite === false ? KV_ALL : KV_SITE + siteHostKey();
    }

    function loadConfig() {
        migrateLegacyStore();
        const globalStored = parseStored(rawGet(KV_GLOBAL));
        const stored = parseStored(rawGet(siteStoreKey(globalStored.perSite)));
        // v10.1.4：域名归一后，把旧版按原始 hostname 存的站点配置搬到归一化键（仅当新键为空）
        if (globalStored.perSite !== false) {
            try {
                const rawHost = (location.hostname || '').toLowerCase();
                const normKey = KV_SITE + siteHostKey();
                const rawKey = KV_SITE + rawHost;
                if (rawHost && rawKey !== normKey && Object.keys(stored).length === 0) {
                    const legacy = parseStored(rawGet(rawKey));
                    if (Object.keys(legacy).length) {
                        Object.assign(stored, legacy);
                        rawSet(normKey, JSON.stringify(legacy));
                    }
                }
            } catch (e) {}
        }
        const merged = Object.assign({}, DEFAULTS, globalStored, stored);

        // v11.6：把「按网站独立配置」恢复成只认全局键（ets.global）。
        // 旧版本默认 perSite=false，会把 false 一起写进站点键；本版又把「勾选/取消」当成
        // 单一开关，于是站点键里的历史 false 会在合并时盖掉全局值 —— 表现为勾了也不生效、
        // 且改一个网站另一个网站跟着变（两边都落到统一键 ets.site.__all__）。
        // 现在开关值只从全局键取（没有就取默认），站点键里的 perSite 一律忽略。
        if (globalStored.perSite === true || globalStored.perSite === false) {
            if (merged.perSite !== globalStored.perSite) merged._needsSave = true;
            merged.perSite = globalStored.perSite;
        } else if (merged.perSite !== DEFAULTS.perSite) {
            merged.perSite = DEFAULTS.perSite;
            merged._needsSave = true;
        }

        // v11.8.5.3：悬浮按钮显隐 / 锁定位置属于全局外观项，与 perSite 一样只认全局键（ets.global），
        // 避免站点键里的历史默认值在合并时盖掉全局选择；同时归一为布尔，避免旧存档里字符串/缺值导致
        // `=== false` 失配而被当成「显示」。全局键没存过该项时，仍尊重站点键/默认值。
        if (globalStored.showFloatingSettings === true || globalStored.showFloatingSettings === false) {
            merged.showFloatingSettings = !!globalStored.showFloatingSettings;
        } else {
            merged.showFloatingSettings = merged.showFloatingSettings !== false;
        }
        if (globalStored.floatingSettingsLocked === true || globalStored.floatingSettingsLocked === false) {
            merged.floatingSettingsLocked = !!globalStored.floatingSettingsLocked;
        } else {
            merged.floatingSettingsLocked = merged.floatingSettingsLocked !== false;
        }

        // 一次性迁移：老版本（<=4.0）把 autoHideFullscreen 默认存成了 true，
        // 这些用户的 localStorage 里已经写死了 true，光改 DEFAULTS 是无效的。
        // 只迁移一次，迁移后用户手动勾选的“全屏自动隐藏”仍会被尊重。
        if (!merged.fsVisibleMigrated) {
            merged.autoHideFullscreen = false;
            merged.fsVisibleMigrated = true;
            merged._needsSave = true;
        }
        // v6.8.15：全站默认常驻设置头像（一次性迁移；用户之后可在面板改回「仅全屏」）
        try {
            if (!merged.avatarFsMigratedAll) {
                merged.avatarFullscreenOnly = false;
                merged.avatarFsMigratedAll = true;
                merged._needsSave = true;
            }
        } catch (e) {}
        // v11.9.0.4.2.84：横排垂直位置独立档 —— 旧存档没有这些键时，从竖排档复制一份，
        // 避免升级后横排突然跳到默认 50/0；之后用户可分别调节。
        try {
            if (!merged.horizPosMigrated) {
                if (merged.offsetYHoriz == null && typeof merged.offsetY === 'number') {
                    merged.offsetYHoriz = merged.offsetY;
                }
                if (merged.offsetYPxHoriz == null && typeof merged.offsetYPx === 'number') {
                    merged.offsetYPxHoriz = merged.offsetYPx;
                }
                if (merged.offsetYHorizWindow == null && typeof merged.offsetYWindow === 'number') {
                    merged.offsetYHorizWindow = merged.offsetYWindow;
                }
                if (merged.offsetYPxHorizWindow == null && typeof merged.offsetYPxWindow === 'number') {
                    merged.offsetYPxHorizWindow = merged.offsetYPxWindow;
                }
                merged.horizPosMigrated = true;
                merged._needsSave = true;
            }
        } catch (e) {}
        // v6.8.71：竖排折列改以「屏幕底部」为准后，旧版本存在站点键里的「固定列数」与
        // 「关闭合并集数」会让新引擎整段失效（老站点/老剧名看着还是旧排版）。
        // 一次性把这两项恢复成新默认；字号、位置、列间距、主题等观感设置原样保留。
        try {
            if (merged.layoutMigrated70 !== true) {
                merged.columns = 'auto';
                merged.compactEp = true;
                merged.layoutMigrated70 = true;
                merged._needsSave = true;
            }
        } catch (e) {}

        // v10.0.7：旧站（含爱奇艺/iq.com）已保存的位置会盖住新规则。
        // 一次性：①垂直像素位置上移 15px ②重新打开「其余列靠列底」③标记完成，之后用户手动改仍尊重。
        try {
            if (merged.layoutMigrated107 !== true) {
                const oyPx = Number(merged.offsetYPx);
                merged.offsetYPx = (Number.isFinite(oyPx) ? oyPx : 0) - 15;
                merged.centerRestCols = true;
                merged.layoutMigrated107 = true;
                merged._needsSave = true;
            }
        } catch (e) {}

        // v10.1.7：旧数据一律不要。旧脚本存下的「自定义文字」（带不带 origin 都一样）直接清空，
        // 面板输入框也跟着空掉，显示完全按新规则；用户之后再自己填才算数。
        // 同时把旧版迁移源（localStorage 旧键 / 按子域存的站点键）扔掉，免得下次又读回来。
        if (merged.customText && merged.customTextEnabled !== true) {
            merged.customText = '';
            merged.customTextOrigin = 'reset';
            merged._needsSave = true;
        }
        try { delete merged.legacyCustomText; } catch (e) {}
        try {
            ['episode_title_global', 'episode_title_' + location.hostname, 'episode_title_' + siteHostKey()]
                .forEach(function (k) { localStorage.removeItem(k); });
            const rawHost = (location.hostname || '').toLowerCase();
            if (rawHost && rawHost !== siteHostKey()) localStorage.removeItem('episode_title_kv_' + KV_SITE + rawHost);
        } catch (e) {}

        return merged;
    }

    // v10.1.8：把「不保留旧数据」执行到底。10.1.7 只清了当前站点键，旧值还可能藏在统一键
    // （perSite 关闭时的 ets.site.__all__）、全局键（旧版把整份配置写进 ets.global）、
    // 或按 www/vip/m 原始子域分别存的那几份里；只要有一份漏网，刷新后就被重新合并显示。
    // 这里启动时逐键扫描并回写，非「手动填写」的 customText 全部抹掉。
    function purgeStaleCustomText() {
        const rawHost = String((typeof location !== 'undefined' && location.hostname) || '').toLowerCase();
        const keys = [KV_ALL, KV_GLOBAL, KV_SITE + siteHostKey(), rawHost ? KV_SITE + rawHost : ''];
        const report = { keys: [], hit: 0 };
        keys.forEach(function (k) {
            if (!k) return;
            let obj = null;
            try { obj = parseStored(rawGet(k)); } catch (e) { return; }
            if (!obj || !Object.keys(obj).length) return;
            let dirty = false;
            if (obj.customText && obj.customTextEnabled !== true) {
                report.keys.push(k + '=' + String(obj.customText).slice(0, 20));
                obj.customText = '';
                obj.customTextOrigin = 'reset';
                dirty = true;
                report.hit++;
            }
            if ('legacyCustomText' in obj) { delete obj.legacyCustomText; dirty = true; }
            if (dirty) { try { rawSet(k, JSON.stringify(obj)); } catch (e) {} }
        });
        return report;
    }
    let purgeReport = { keys: [], hit: 0 };
    try { purgeReport = purgeStaleCustomText(); } catch (e) {}

    let config = loadConfig();

    function saveConfig() {
        const full = Object.assign({}, config);
        delete full._needsSave; // 内部标记，不落盘
        // 完整配置写站点键（或统一键）；全局项单独一个键，永远只放三项，不会再覆盖完整配置
        const okSite = rawSet(siteStoreKey(full.perSite), JSON.stringify(full));
        const okGlobal = rawSet(KV_GLOBAL, JSON.stringify(pickGlobal(full)));
        return okSite && okGlobal;
    }

    // ============ 备份 / 恢复（v6.9.0） ============
    // 旧版「导出配置」把面板内存里的 config 原样写出去：面板没点保存、或换了站点，
    // 导出的就会是合并后的默认值。现在统一从油猴存储读真实已保存值，另给一份跨站点全量备份。
    const BACKUP_SCRIPT = 'video-episode-info';
    const BACKUP_VER = (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || '';

    function storedKeys() {
        const keys = [];
        const push = (k) => { if (k && keys.indexOf(k) === -1 && k.indexOf('ets.') === 0) keys.push(k); };
        [KV_GLOBAL, KV_ALL, KV_PANEL_POS, 'ets.migrated', KV_SITE + siteHostKey(), KV_SITE + location.hostname].forEach(push);
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && k.indexOf(LS_PREFIX) === 0) push(k.slice(LS_PREFIX.length));
            }
        } catch (e) {}
        return keys;
    }

    function storedSnapshot() {
        const data = {};
        storedKeys().forEach((k) => {
            if (k === 'ets.sync') return;   // 云存储口令只留本机，任何备份包里都不带
            const v = rawGet(k);
            if (v !== null && v !== undefined && v !== '') data[k] = v;
        });
        return data;
    }

    // 只接受本脚本命名空间下的键，避免误写别的数据
    function applyStoredSnapshot(data) {
        let n = 0;
        Object.keys(data || {}).forEach((k) => {
            if (k.indexOf('ets.') !== 0) return;
            rawSet(k, data[k]);
            n++;
        });
        return n;
    }

    function downloadJsonFile(obj, name) {
        const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.click();
        setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) {} }, 1500);
    }

    function backupEnvelope(kind, data) {
        return {
            __backup: true,
            script: BACKUP_SCRIPT,
            version: BACKUP_VER,
            kind: kind,          // 'site' 当前站点一份 / 'full' 所有站点 + 全局 + 面板位置
            hostname: location.hostname,
            exportedAt: new Date().toISOString(),
            data: data,
        };
    }

    // 兼容三种输入：新格式、旧版纯 config 文件、手工拼的 {ets.xxx: "..."}
    function readBackupBox(obj) {
        if (!obj || typeof obj !== 'object') throw new Error('bad');
        if (obj.__backup && obj.data && typeof obj.data === 'object') return obj;
        const looksLikeStore = Object.keys(obj).some((k) => k.indexOf('ets.') === 0);
        if (looksLikeStore) return { __backup: true, script: BACKUP_SCRIPT, kind: 'full', data: obj };
        const merged = Object.assign({}, DEFAULTS, obj);
        const data = {};
        data[siteStoreKey(merged.perSite)] = JSON.stringify(merged);
        data[KV_GLOBAL] = JSON.stringify(pickGlobal(merged));
        return { __backup: true, script: BACKUP_SCRIPT, kind: 'site', data: data };
    }

    // ============ 云存储（网盘同步文件夹）============
    // 浏览器不提供通用「上传到云」API；用 File System Access 让用户选 OneDrive /
    // Google Drive / Dropbox 等本地同步目录，客户端会自动上传。无该 API 时回退为下载。
    function fullBackupBundle() {
        const bundle = backupEnvelope('full', storedSnapshot());
        // 云存储口令只留本机：导出 / 上传的包里一律去掉 ets.sync
        if (bundle && bundle.data) { try { delete bundle.data['ets.sync']; } catch (e) {} }
        return bundle;
    }

    function backupFileName(kind) {
        const d = new Date();
        const p = (n) => (n < 10 ? '0' : '') + n;
        const stamp = d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
        return kind === 'site'
            ? ('episode-title-config-' + location.hostname + '-' + stamp + '.json')
            : ('video-episode-info-full-' + stamp + '.json');
    }

    function copyTextFallback(text) {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text);
                return true;
            }
        } catch (e) {}
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.cssText = 'position:fixed;opacity:0;left:-9999px';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            ta.remove();
            return !!ok;
        } catch (e) { return false; }
    }

    /** 保存 JSON 到用户所选路径（可指向网盘同步文件夹）；返回 Promise<string> 说明文案 */
    function saveJsonToCloudFolder(name, obj) {
        const text = typeof obj === 'string' ? obj : JSON.stringify(obj, null, 2);
        const blob = new Blob([text], { type: 'application/json' });
        return new Promise(function (resolve) {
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
                    resolve('已下载到本机（可手动移到 OneDrive / 坚果云 / 百度网盘同步目录）');
                } catch (e) { resolve('导出失败：' + (e && e.message ? e.message : e)); }
            };
            let picker = null;
            try { picker = window.showSaveFilePicker; } catch (e) { picker = null; }
            if (typeof picker !== 'function') { fallback(); return; }
            try {
                picker.call(window, {
                    suggestedName: name,
                    types: [{ description: 'JSON 备份', accept: { 'application/json': ['.json'] } }]
                }).then(function (h) {
                    return h.createWritable().then(function (w) {
                        return w.write(blob).then(function () { return w.close(); });
                    });
                }).then(function () {
                    resolve('已保存到所选文件夹（若选的是网盘同步目录，客户端会自动上传）');
                }).catch(function (e) {
                    if (e && e.name === 'AbortError') resolve('已取消');
                    else fallback();
                });
            } catch (e) { fallback(); }
        });
    }

    /** 从用户所选文件读取文本（可从网盘同步文件夹打开） */
    function openJsonFromCloudFolder() {
        return new Promise(function (resolve, reject) {
            let opener = null;
            try { opener = window.showOpenFilePicker; } catch (e) { opener = null; }
            if (typeof opener === 'function') {
                opener.call(window, {
                    multiple: false,
                    types: [{ description: 'JSON 备份', accept: { 'application/json': ['.json'] } }]
                }).then(function (handles) {
                    const h = handles && handles[0];
                    if (!h) { reject(new Error('cancelled')); return; }
                    return h.getFile().then(function (f) { return f.text(); });
                }).then(function (text) { resolve(text); })
                  .catch(function (e) {
                      if (e && e.name === 'AbortError') reject(new Error('cancelled'));
                      else reject(e || new Error('open failed'));
                  });
                return;
            }
            const inp = document.createElement('input');
            inp.type = 'file';
            inp.accept = '.json,application/json';
            inp.style.display = 'none';
            inp.onchange = function () {
                const f = inp.files && inp.files[0];
                inp.remove();
                if (!f) { reject(new Error('cancelled')); return; }
                const reader = new FileReader();
                reader.onload = function () { resolve(String(reader.result || '')); };
                reader.onerror = function () { reject(new Error('read failed')); };
                reader.readAsText(f);
            };
            (document.body || document.documentElement).appendChild(inp);
            inp.click();
        });
    }

    function applyBackupTextAndReload(text) {
        const box = readBackupBox(JSON.parse(text));
        const n = applyStoredSnapshot(box.data);
        if (!n) throw new Error('empty');
        return n;
    }

    // ============ 云存储（WebDAV 直传，v11.9.0.4.4.17）============
    // 与「多引擎搜索」同一套做法：只认一个支持 PUT/GET 的地址（坚果云 WebDAV 的文件链接等），
    // 用户名 / 口令走 Basic 认证；三个值单独存一个键，口令只留本机、不写进导出的备份文件。
    const CLOUD_KEY = 'ets.sync';

    function cloudReadCfg() {
        const s = { url: '', user: '', pass: '' };
        try {
            const raw = rawGet(CLOUD_KEY);
            const o = raw ? JSON.parse(raw) : null;
            if (o && typeof o === 'object') {
                s.url = String(o.url || '');
                s.user = String(o.user || '');
                s.pass = String(o.pass || '');
            }
        } catch (e) {}
        return s;
    }

    function cloudWriteCfg(url, user, pass) {
        try { rawSet(CLOUD_KEY, JSON.stringify({ url: url || '', user: user || '', pass: pass || '' })); } catch (e) {}
    }

    function cloudB64(str) {
        try { return btoa(unescape(encodeURIComponent(String(str || '')))); }
        catch (e) { try { return btoa(String(str || '')); } catch (e2) { return ''; } }
    }

    // GM_xmlhttpRequest 包一层：带超时与失败原因，绕开页面 CSP 对跨域请求的限制
    function cloudReq(opts) {
        return new Promise(function (resolve) {
            if (typeof GM_xmlhttpRequest !== 'function') { resolve({ ok: false, err: '当前脚本管理器未开放跨站请求' }); return; }
            try {
                GM_xmlhttpRequest({
                    method: opts.method || 'GET',
                    url: opts.url,
                    headers: opts.headers || {},
                    data: opts.data,
                    timeout: 20000,
                    onload: function (r) { resolve({ ok: r.status >= 200 && r.status < 300, status: r.status, data: r.responseText || '' }); },
                    onerror: function () { resolve({ ok: false, err: '网络错误' }); },
                    ontimeout: function () { resolve({ ok: false, err: '超时' }); }
                });
            } catch (e) { resolve({ ok: false, err: '请求失败' }); }
        });
    }

    function cloudHeaders(user, pass) {
        const h = { 'Content-Type': 'application/json; charset=utf-8' };
        if (user) h.Authorization = 'Basic ' + cloudB64(user + ':' + pass);
        return h;
    }

    // 上传内容与「导出全部配置」完全一致（两端、各脚本的包都互相认识）
    function cloudPayload() {
        return JSON.stringify(fullBackupBundle(), null, 2);
    }

    // ============ 环境判断 ============
    function isIqiyi() {
        return /(^|\.)iqiyi\.com$/.test(location.hostname);
    }

    // 原生全屏元素（带各浏览器旧前缀）。这是唯一 100% 可靠的全屏信号。
    function getNativeFullscreenElement() {
        return document.fullscreenElement ||
            document.webkitFullscreenElement ||
            document.mozFullScreenElement ||
            document.msFullscreenElement || null;
    }

    // v4.1 关键修复 1：修正全屏误判。
    // 旧实现里的 document.querySelector('.iqp-player-fullscreen, .player-fullscreen, .iqp-fullscreen, .fullscreen')
    // 是「全站任意元素」匹配 —— 播放器控制条上的“全屏按钮”本身就常年带这类 class，
    // 于是根本没全屏也会被判成全屏，配合 autoHideFullscreen 默认 true 直接永久隐藏。
    // 现在只在真正的根容器 / 播放器容器上按完整 class token 匹配，不再扫全站按钮。
    const FS_CLASS_RE = /(^|[\s_-])(fullscreen|fullscreened|full-screen|is-fullscreen|isfullscreen|player-full-screen|fullplayer|full-player|fullscreen-wrap|fullscreen-mode|artplayer-fullscreen|art-fullscreen|web-fullscreen|page-fullscreen|dplayer-fulled|fulled|dplayer-fullscreen|xgplayer-is-fullscreen|xgplayer-fullscreen|nplayer-full|prism-fullscreen|ck-fullscreen)([\s_-]|$)/i;

    function hasFsClass(el) {
        if (!el || !el.getAttribute) return false;
        return FS_CLASS_RE.test(el.getAttribute('class') || '');
    }

    /**
     * v11.7.3.0.0：当前生效的定位参数。
     * 非全屏用窗口档（offsetYWindow…）；全屏用全局档（offsetY…）。
     * v11.9.0.4.2.84：垂直位置按排版分流 —— 竖排用 offsetY / offsetYPx（及 Window 档），
     * 横排用 offsetYHoriz / offsetYPxHoriz（及 Window 档）；水平偏移仍共用 offsetXPx。
     * 传 fs / isVertical 可复用调用方已算好的判定，避免重复检测。
     */
    function posParams(fs, isVertical) {
        // v11.8.5.6：必须用严格全屏判定，避免页面模式被当成全屏而一直吃全局 offsetY
        const inFs = typeof fs === 'boolean' ? fs : isStrictFullscreen();
        // 非全屏一律用窗口档位置（不再被 windowPos 开关挡住，避免「非全屏滑杆完全无效」）
        const useWin = !inFs;
        // 未显式传入时按 config.layout 判断（自动转横排场景由调用方传入 effective 结果）
        const vert = (typeof isVertical === 'boolean')
            ? isVertical
            : !(config && config.layout === 'horizontal');
        const gv = (k, d) => (config && config[k] != null ? config[k] : d);
        const num = (v, d, lo, hi) => {
            const n = Number(v);
            if (!isFinite(n)) return d;
            if (lo != null && n < lo) return lo;
            if (hi != null && n > hi) return hi;
            return n;
        };
        if (useWin) {
            if (vert) {
                return {
                    oy: num(gv('offsetYWindow', 50), 50, 0, 100),
                    oyPx: num(gv('offsetYPxWindow', 0), 0),
                    oxPx: num(gv('offsetXPxWindow', 0), 0),
                    win: true,
                };
            }
            return {
                oy: num(gv('offsetYHorizWindow', gv('offsetYWindow', 50)), 50, 0, 100),
                oyPx: num(gv('offsetYPxHorizWindow', gv('offsetYPxWindow', 0)), 0),
                oxPx: num(gv('offsetXPxWindow', 0), 0),
                win: true,
            };
        }
        if (vert) {
            return {
                oy: num(gv('offsetY', 50), 50, 0, 100),
                oyPx: num(gv('offsetYPx', 0), 0),
                oxPx: num(gv('offsetXPx', 0), 0),
                win: false,
            };
        }
        return {
            oy: num(gv('offsetYHoriz', gv('offsetY', 50)), 50, 0, 100),
            oyPx: num(gv('offsetYPxHoriz', gv('offsetYPx', 0)), 0),
            oxPx: num(gv('offsetXPx', 0), 0),
            win: false,
        };
    }

    /**
     * v11.8.5.6：严格全屏 —— 仅原生 Fullscreen API / 明确的网页全屏标记。
     * 字号、非全屏位置、参照系（整屏 vs 播放窗口）一律以此为准，
     * 避免「大尺寸播放器 / 带 fullscreen 字样的按钮 class / 铺满的 iframe」误判成全屏，
     * 导致非全屏字号与位置档永远不生效。
     */
    function isStrictFullscreen() {
        try {
            if (getNativeFullscreenElement()) return true;
        } catch (e) {}
        try {
            if (document.webkitIsFullScreen === true) return true;
            if (document.msFullscreenElement) return true;
        } catch (e) {}
        try { if (__etsCssFsActive) return true; } catch (e) {}
        try {
            if (document.webkitDisplayingFullscreen) return true;
            const vids = document.getElementsByTagName('video');
            for (let i = 0; i < vids.length; i++) {
                if (vids[i].webkitDisplayingFullscreen) return true;
            }
        } catch (e) {}
        // 明确的网页全屏 class（容器本身，不是按钮）
        try {
            if (document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled')) return true;
        } catch (e) {}
        try {
            const vid = document.querySelector('video');
            if (vid && vid.closest) {
                const box = vid.closest('.dplayer, .artplayer, .art-video-player, .jwplayer, .video-js, .plyr, #movie_player, .html5-video-player, .iqp-player, .bpx-player-container');
                if (box && box !== document.body && box !== document.documentElement) {
                    const cls = String(box.getAttribute('class') || '');
                    // 只认明确全屏态，不认笼统含 player 的节点
                    if (/(^|[\s_-])(isfullscreen|is-fullscreen|fullscreened|dplayer-fulled|fulled|art-fullscreen|artplayer-fullscreen|ytp-fullscreen|web-fullscreen|page-fullscreen)([\s_-]|$)/i.test(cls)) {
                        return true;
                    }
                }
            }
        } catch (e) {}
        // 原生全屏落在 iframe 上
        try {
            const fs = getNativeFullscreenElement();
            if (fs && String(fs.tagName || '').toUpperCase() === 'IFRAME') return true;
        } catch (e) {}
        return false;
    }

    // 兼容旧调用：挂载/显隐仍走 isFullscreen，但内部改为严格判定，消除误判
    function isFullscreen() {
        return isStrictFullscreen();
    }

    // v4.1 关键修复 2：overlay 必须待在全屏元素子树里。
    // 原生全屏时浏览器把 fullscreenElement 提升到 top layer，document.body 的其它子节点
    // 全部留在下层 —— 无论 z-index 开多大（哪怕 2147483647）都不可见。
    // 旧版那句“确保始终挂在 body 下，规避 transform 包含块”正好把元素钉死在错误的地方，
    // 这才是爱奇艺全屏不显示的根本原因。
    // 这些标签是替换元素 / 空内容元素，往里塞子节点不会渲染，需要回避。
    const NO_CHILD_RENDER_TAGS = new Set([
        'VIDEO', 'AUDIO', 'CANVAS', 'IMG', 'IFRAME', 'OBJECT', 'EMBED',
        'INPUT', 'BR', 'HR', 'SOURCE', 'TRACK', 'AREA', 'COL', 'META', 'LINK',
    ]);

    // ===== 全屏兼容：站点把 <video> 本身送进全屏时，改由它的播放器容器全屏 =====
    // 原生全屏只渲染 fullscreenElement 自身：<video> 不渲染子节点、兄弟节点也留在下层，
    // 于是挂在 body / documentElement 的剧名、时间条、字幕面板全部不可见（央视频等站点即如此）。
    const FS_REQUEST_API = ['requestFullscreen', 'webkitRequestFullscreen', 'webkitRequestFullScreen', 'mozRequestFullScreen', 'msRequestFullscreen'];
    const FS_NO_CHILD_TAGS = { VIDEO: 1, AUDIO: 1, CANVAS: 1, IMG: 1, IFRAME: 1, OBJECT: 1, EMBED: 1, INPUT: 1, BR: 1, HR: 1, SOURCE: 1, TRACK: 1, AREA: 1, COL: 1, META: 1, LINK: 1 };

    function fsHostFor(video) {
        if (!video) return null;
        try {
            const known = video.closest && video.closest(
                '.dplayer, .artplayer, .art-video-player, [class*="artplayer"], .jwplayer, .plyr, .video-js, .MacPlayer, .hl-player-wrap, .player-box, #player, .xgplayer, .nplayer, .ckplayer, .prism-player, .vcp-player, .tcplayer, .mui-player, .fluid_video_wrapper, .yzmplayer'
            );
            if (known && known !== document.body && known !== document.documentElement) {
                // 优先真正的 .dplayer 根（#player 可能是外壳）
                if (known.id === 'player' || known.classList.contains('w-h')) {
                    const dp = known.querySelector && known.querySelector('.dplayer');
                    if (dp) return dp;
                }
                return known;
            }
        } catch (e) {}
        let p = video.parentElement;
        let first = null;
        for (let i = 0; p && i < 8; i++) {
            if (p === document.body || p === document.documentElement) break;
            if (!FS_NO_CHILD_TAGS[p.tagName]) {
                if (!first) first = p;
                const mark = ((p.id || '') + ' ' + (typeof p.className === 'string' ? p.className : '')).toLowerCase();
                if (/dplayer|player|video|txp_|h5player|artplayer|art-video/.test(mark)) {
                    if (p.classList && p.classList.contains('dplayer')) return p;
                    const dp = p.querySelector && p.querySelector('.dplayer');
                    if (dp) return dp;
                    return p;
                }
            }
            p = p.parentElement;
        }
        return first;
    }

    // 原生全屏落在 <video> 时浮层不可见：退出后改由播放器容器全屏
    let __etsFsRecovering = false;
    function recoverVideoFullscreenHost() {
        // huaren/DPlayer：不要在 fullscreenchange 里 exit+request（会吞掉用户手势，表现为要点两次）。
        // 只在全屏落在 video 上时尝试把剧名挂到可显示的宿主；真正的容器全屏由 bridge 在点击时完成。
        const fsEl = getNativeFullscreenElement();
        if (!fsEl) return false;
        if (NO_CHILD_RENDER_TAGS.has(fsEl.tagName)) {
            // video 全屏：无法往 video 里塞节点，只能等下次用户点击时 bridge 改挂容器
            try { mountOverlays(); } catch (e) {}
            return false;
        }
        try { mountOverlays(); applyTitleStyle(true); } catch (e) {}
        return false;
    }

    // vCCTVFS：央视网（tv.cctv.com 等）播放器自己掌管全屏（video.js + canvas 镜像）。
    // 桥接把 <video> 全屏改挂到播放器容器后，站点校验 document.fullscreenElement 对不上，会立刻 exitFullscreen，
    // 表现正是「点全屏进去一瞬间又退回页面」。央视站整体放行，不包装任何全屏 API。
    function __isCctvFsHost() {
        try {
            const h = String((location.hostname || '')).toLowerCase();
            return /(^|\.)cctv\.com$/.test(h) || /(^|\.)cntv\.cn$/.test(h) || /(^|\.)cctv\.cn$/.test(h);
        } catch (e) { return false; }
    }

    function bridgeVideoFullscreen() {
        if (__isCctvFsHost()) return;
        // 华人直播 / 播放器 iframe：不要改写 requestFullscreen。
        // 桥接曾把目标改挂到其它节点，配合 demote 会导致「点了全屏马上退出 / 进不去」。
        try {
            if (typeof useIframeSafeMode === 'function' && useIframeSafeMode()) return;
            if (typeof isHuarenHost === 'function' && isHuarenHost()) return;
            if (typeof isInPlayerFrame === 'function' && isInPlayerFrame()) {
                if (/(^|\.)huaren\.live$/i.test(location.hostname || '') || /\/Player\//i.test(location.pathname || '')) return;
            }
        } catch (e) {}
        // 1) 标准 requestFullscreen：video 或 dplayer 内部节点 → 改挂到 .dplayer 根
        FS_REQUEST_API.forEach(function (name) {
            let desc;
            try { desc = Object.getOwnPropertyDescriptor(Element.prototype, name); } catch (e) { return; }
            if (!desc || typeof desc.value !== 'function' || desc.value.__etsFsBridged) return;
            const orig = desc.value;
            function wrapped() {
                try {
                    let target = this;
                    if (target && target.tagName === 'VIDEO') {
                        const host = fsHostFor(target);
                        if (host && host !== target) target = host;
                    } else if (target && target.closest) {
                        const dp = target.closest('.dplayer');
                        // 已在 dplayer 内但不是根节点时，升到根，避免全屏子层导致兄弟浮层被裁
                        if (dp && target !== dp && !target.classList.contains('dplayer')) target = dp;
                    }
                    if (target !== this) return orig.apply(target, arguments);
                } catch (e) {}
                return orig.apply(this, arguments);
            }
            wrapped.__etsFsBridged = true;
            try { Object.defineProperty(Element.prototype, name, Object.assign({}, desc, { value: wrapped })); } catch (e) {}
        });

        // 2) Safari / 旧核：video.webkitEnterFullscreen 只会全屏 video，拦下改走容器
        try {
            const proto = window.HTMLVideoElement && window.HTMLVideoElement.prototype;
            if (proto) {
                ['webkitEnterFullscreen', 'webkitEnterFullScreen'].forEach(function (name) {
                    const orig = proto[name];
                    if (typeof orig !== 'function' || orig.__etsFsBridged) return;
                    function wrappedWebkit() {
                        try {
                            const host = fsHostFor(this);
                            if (host && host !== this) {
                                const req = host.requestFullscreen || host.webkitRequestFullscreen ||
                                    host.webkitRequestFullScreen || host.mozRequestFullScreen;
                                if (req) return req.call(host);
                            }
                        } catch (e) {}
                        try { return orig.apply(this, arguments); } catch (e2) {}
                    }
                    wrappedWebkit.__etsFsBridged = true;
                    proto[name] = wrappedWebkit;
                });
            }
        } catch (e) {}
    }



    // 华人直播：大全屏时 fullscreenElement（或 CSS 铺满）是播放器 <iframe>，
    // 顶层 body 上的剧名不在 top layer。跨文档不能 move 节点，只能在 iframe 文档里建镜像。
    let __etsIframeTitle = null;
    let __etsLastTitleText = '';
    let __etsSyncingMirror = false;
    let __etsLastTitleHtml = '';
    let __etsIframeDoc = null;
    let __etsIframeStyle = null;

    function getSameOriginIframeDoc(iframe) {
        if (!iframe || String(iframe.tagName || '').toUpperCase() !== 'IFRAME') return null;
        try {
            const doc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
            if (!doc || !doc.documentElement) return null;
            return doc;
        } catch (e) {
            return null;
        }
    }

    /** 原生全屏 iframe，或 position:fixed 铺满视口的播放器 iframe */
    function getPlayerFullscreenIframe() {
        try {
            const fsEl = getNativeFullscreenElement();
            if (fsEl && String(fsEl.tagName || '').toUpperCase() === 'IFRAME') return fsEl;
        } catch (e) {}
        try {
            const list = document.querySelectorAll('iframe');
            const vw = window.innerWidth || 0;
            const vh = window.innerHeight || 0;
            for (let i = 0; i < list.length; i++) {
                const iframe = list[i];
                const src = iframe.getAttribute('src') || '';
                if (!/\/Player\//i.test(src) && !/player/i.test(src)) {
                    // 仍可能是全屏播放器：看尺寸
                }
                let r;
                try { r = iframe.getBoundingClientRect(); } catch (e) { continue; }
                if (r.width < vw * 0.9 || r.height < vh * 0.85) continue;
                let z = 0;
                try { z = parseInt(window.getComputedStyle(iframe).zIndex, 10) || 0; } catch (e) {}
                let pos = '';
                try { pos = window.getComputedStyle(iframe).position; } catch (e) {}
                if (pos === 'fixed' || z >= 100000 || /\/Player\//i.test(src)) return iframe;
            }
        } catch (e) {}
        return null;
    }

    function clearIframeTitleMirror() {
        try {
            if (__etsIframeTitle && __etsIframeTitle.parentNode) {
                __etsIframeTitle.parentNode.removeChild(__etsIframeTitle);
            }
        } catch (e) {}
        try {
            if (__etsIframeDoc) {
                const n = __etsIframeDoc.getElementById('ets-fs-title-mirror');
                if (n && n.parentNode) n.parentNode.removeChild(n);
                const g = __etsIframeDoc.getElementById('ets-fs-settings-gear');
                if (g && g.parentNode) g.parentNode.removeChild(g);
            }
        } catch (e) {}
        try {
            if (__etsIframeStyle && __etsIframeStyle.parentNode) {
                __etsIframeStyle.parentNode.removeChild(__etsIframeStyle);
            }
        } catch (e) {}
        __etsIframeTitle = null;
        __etsIframeStyle = null;
        __etsIframeDoc = null;
    }



    // ---- 华人直播：iframe 原生全屏 → 降级为 CSS 铺满，顶层剧名可盖在上面 ----
    // 站点交互：不能直接大全屏，必须先网页全屏，再从网页全屏进大全屏（全屏元素变成播放器 iframe）
    let __etsCssFsIframe = null;
    let __etsCssFsPrevStyle = '';
    let __etsCssFsActive = false;
    let __etsDemoting = false; // 正在自行 exit 原生全屏，忽略紧随其后的 fullscreenchange 清理

    function isHuarenHost() {
        try {
            if (/(^|\.)huaren\.live$/i.test(location.hostname || '')) return true;
            if (window.top && window.top !== window.self) {
                try { return /(^|\.)huaren\.live$/i.test(window.top.location.hostname || ''); } catch (e) {}
            }
        } catch (e) {}
        return false;
    }

    /** 华人站：页面是否像多集剧（有 2+ 集列表或 URL/标题证据） */
    function huarenLooksLikeMultiEp() {
        try {
            const path = location.pathname || '';
            let m = path.match(/\/(?:vod)?play\/[\w-]*?\d+[-_]\d+[-_](\d+)/i);
            if (m && parseInt(m[1], 10) > 1) return true;
            m = path.match(/-episode-(\d{1,4})(?:-|\/|$)/i);
            if (m && parseInt(m[1], 10) > 1) return true;
            // 只看标签标题 + 短页面摘要，避免侧栏/页脚「电视剧|综艺」误判成多集
            const title = String(document.title || '');
            if (/第\s*[2-9]\d*\s*[集话期章]|第\s*1\d+\s*[集话期章]|全\s*[2-9]\d*\s*[集期]|更新至\s*[2-9]|更新至\s*1\d+/.test(title)) return true;
            // 选集列表：出现两个及以上不同集号才算多集
            const links = document.querySelectorAll(
                '.stui-content__playlist a, .playlist a, .play-list a, .hl-plays-list a, ' +
                '.module-play-list a, .module-list a, [class*="playlist"] a, [class*="anthology"] a, ' +
                '.hl-list-wrap a, #playlist a, .player-list a, .playfrom a, .play_list a, ' +
                '.content__playlist a, .play-btn-group a, [class*="play-list"] a'
            );
            const nums = new Set();
            for (let i = 0; i < Math.min(links.length, 120); i++) {
                const t = String(links[i].textContent || '').replace(/\s+/g, ' ').trim();
                if (!t || t.length > 24) continue;
                let mm = t.match(/^0*(\d{1,3})$/);
                if (!mm) mm = t.match(/第\s*0*(\d{1,4})\s*[集话期]/);
                if (!mm) mm = t.match(/^(?:EP|E)\s*0*(\d{1,3})$/i);
                if (mm) {
                    const n = parseInt(mm[1], 10);
                    if (n >= 1 && n <= 2000) nums.add(n);
                }
                if (nums.size >= 2) return true;
            }
        } catch (e) {}
        return false;
    }

    function huarenIsFirstEpisodeLabel(episode) {
        const e = String(episode || '').replace(/[\u200b\u200c\u200d\u2060\ufeff]/g, '').trim();
        if (!e) return false;
        return /^第\s*0*1\s*[集话期章]?$|^EP\s*0*1$|^E\s*0*1$|^0*1$|^P\s*0*1$/i.test(e);
    }

    /** 华人站：无可靠多集证据时剥掉假「第1集/第1期」；标题写明电影/单片时即使列表噪音也剥 */
    function huarenStripBogusFirstEpisode(episode) {
        try {
            if (typeof isHuarenHost !== 'function' || !isHuarenHost()) return episode;
            if (!huarenIsFirstEpisodeLabel(episode)) return episode;
            let title = '';
            try { title = String(document.title || ''); } catch (e) {}
            // 标题明确电影/影片/完整版正片 → 直接剥（推荐区里的 01/02 不算本片多集）
            if (/(电影|影片|院线|完整版|大片)/.test(title) && !/第\s*[2-9]\d*\s*[集话期]|第\s*1\d+\s*[集话期]/.test(title)) {
                return '';
            }
            // 综艺：标题只有节目名、没有「第2期+」→ 剥掉误加第1期（有多期会在 multi 里保留）
            if (/(综艺|真人秀|脱口秀)/.test(title) && !/第\s*[2-9]\d*\s*期|第\s*1\d+\s*期/.test(title)) {
                if (!huarenLooksLikeMultiEp()) return '';
            }
            if (huarenLooksLikeMultiEp()) return episode;
            return '';
        } catch (e) { return episode; }
    }


    /** 已专项适配站点：优先父页正常挂载剧名 */
    function isAdaptedVideoSite() {
        try {
            const h = String(location.hostname || '').toLowerCase();
            return /(^|\.)(youtube\.com|youtu\.be|bilibili\.com|b23\.tv|iqiyi\.com|iq\.com|youku\.com|v\.qq\.com|wetv\.vip|wetv\.com|mgtv\.com|fun\.tv|ixigua\.com|pptv\.com|zhiliangguan\.com|tubitv\.com|ondemandchina\.com|kubb\.tv|iyf\.tv|netflix\.com|disneyplus\.com|primevideo\.com|twitch\.tv|sohu\.com|le\.com)$/i.test(h);
        } catch (e) { return false; }
    }

    /**
     * 华人式安全模式（帧内剧名 / 不 exit 全屏 / 不桥接 requestFullscreen）：
     * - 华人站：始终
     * - 已适配站：否（走正常方式）
     * - 非适配站：处于播放器 iframe、或原生全屏元素是 iframe 时启用
     */
    function useIframeSafeMode() {
        try {
            if (isHuarenHost()) return true;
            if (isAdaptedVideoSite()) return false;
            try {
                if (typeof isInPlayerFrame === 'function' && isInPlayerFrame()) return true;
            } catch (e) {}
            try {
                if (window.top !== window.self) {
                    const p = String(location.pathname || '');
                    if (/\/Player\//i.test(p) || /\/player\//i.test(p)) return true;
                }
            } catch (e) {}
            try {
                const fs = document.fullscreenElement || document.webkitFullscreenElement ||
                    document.mozFullScreenElement || document.msFullscreenElement;
                if (fs && String(fs.tagName || '').toUpperCase() === 'IFRAME') return true;
            } catch (e) {}
        } catch (e) {}
        return false;
    }

    function forceTitleOnTop() {
        try {
            if (!titleEl || !config.enabled) return;
            const text = (titleEl.textContent || '').trim();
            if (!text && !overlayHasText) return;
            // 仅 CSS 伪全屏降级时抬到顶层；普通页面必须留在 #evt-box-frame 内嵌播放器
            let cssFs = false;
            try { cssFs = !!__etsCssFsActive; } catch (e) { cssFs = false; }
            if (cssFs) {
                if (titleEl.parentElement !== document.body && document.body) {
                    try { document.body.appendChild(titleEl); } catch (e) {}
                }
                titleEl.style.setProperty('position', 'fixed', 'important');
            } else {
                try {
                    const frame = (typeof ensureBoxFrame === 'function') ? ensureBoxFrame() : null;
                    if (frame && titleEl.parentElement !== frame) frame.appendChild(titleEl);
                    titleEl.style.setProperty('position', 'absolute', 'important');
                } catch (e) { /* ignore */ }
            }
            titleEl.style.setProperty('z-index', '2147483647', 'important');
            titleEl.style.setProperty('display', 'block', 'important');
            titleEl.style.setProperty('opacity', '1', 'important');
            titleEl.style.setProperty('visibility', 'visible', 'important');
            titleEl.style.setProperty('pointer-events', 'none', 'important');
            // 仅在非炫彩模式下，把异常透明字回落为可见实色；炫彩由 tickRainbow 负责
            try {
                if (!(config && config.rainbowText)) {
                    const c = (window.getComputedStyle(titleEl).color || '').replace(/\s/g, '');
                    if (/transparent|rgba\((\d+,){3}0\)/i.test(c) || /transparent/i.test(titleEl.style.color || '')) {
                        const fallback = (config && config.color) ? config.color : '#ffe100';
                        titleEl.style.setProperty('color', fallback, 'important');
                        titleEl.style.setProperty('-webkit-text-fill-color', fallback, 'important');
                        titleEl.style.setProperty('background-image', 'none', 'important');
                        titleEl.style.setProperty('-webkit-background-clip', 'border-box', 'important');
                        titleEl.style.setProperty('background-clip', 'border-box', 'important');
                        titleEl.style.setProperty('text-shadow', '0 0 4px #000, 0 0 8px #000, 1px 1px 2px #000', 'important');
                        titleEl.style.setProperty('filter', 'none', 'important');
                    }
                }
            } catch (e) {}
        } catch (e) {}
    }

    function applyCssFullscreenIframe(iframe) {
        if (!iframe) return;
        if (__etsCssFsIframe !== iframe) {
            __etsCssFsPrevStyle = iframe.getAttribute('style') || '';
            __etsCssFsIframe = iframe;
        }
        __etsCssFsActive = true;
        try {
            iframe.setAttribute('data-ets-css-fs', '1');
            iframe.style.setProperty('position', 'fixed', 'important');
            iframe.style.setProperty('inset', '0px', 'important');
            iframe.style.setProperty('left', '0', 'important');
            iframe.style.setProperty('top', '0', 'important');
            iframe.style.setProperty('right', '0', 'important');
            iframe.style.setProperty('bottom', '0', 'important');
            iframe.style.setProperty('width', '100vw', 'important');
            iframe.style.setProperty('height', '100vh', 'important');
            iframe.style.setProperty('max-width', 'none', 'important');
            iframe.style.setProperty('max-height', 'none', 'important');
            iframe.style.setProperty('margin', '0', 'important');
            iframe.style.setProperty('border', '0', 'important');
            // 低于剧名 2147483647
            iframe.style.setProperty('z-index', '2147483645', 'important');
            iframe.style.setProperty('background', '#000', 'important');
        } catch (e) {}
        try { document.documentElement.classList.add('ets-huaren-css-fs'); } catch (e) {}
        try { document.body && document.body.classList.add('ets-huaren-css-fs'); } catch (e) {}
        forceTitleOnTop();
    }

    function clearCssFullscreenIframe() {
        if (__etsDemoting) return; // 降级过程中的 exit 不要清
        const iframe = __etsCssFsIframe;
        __etsCssFsActive = false;
        try { document.documentElement.classList.remove('ets-huaren-css-fs'); } catch (e) {}
        try { document.body && document.body.classList.remove('ets-huaren-css-fs'); } catch (e) {}
        if (!iframe) return;
        try {
            iframe.removeAttribute('data-ets-css-fs');
            if (__etsCssFsPrevStyle) iframe.setAttribute('style', __etsCssFsPrevStyle);
            else {
                // 只去掉我们加的铺满，尽量保留站点原 style
                iframe.style.removeProperty('position');
                iframe.style.removeProperty('inset');
                iframe.style.removeProperty('z-index');
            }
        } catch (e) {}
        __etsCssFsIframe = null;
        __etsCssFsPrevStyle = '';
    }

    /** 已废弃自动降级：绝不能在进全屏时 exit / 改 CSS，否则表现为进不了全屏。仅同步剧名。 */
    function demoteIframeNativeFullscreen() {
        if (!useIframeSafeMode()) return false;
        let fsEl = null;
        try { fsEl = getNativeFullscreenElement(); } catch (e) {}
        if (!fsEl || String(fsEl.tagName || '').toUpperCase() !== 'IFRAME') return false;
        try {
            if (titleEl) {
                titleEl.style.setProperty('display', 'none', 'important');
                titleEl.style.setProperty('opacity', '0', 'important');
            }
        } catch (e) {}
        try {
            if (fsEl.contentWindow) {
                fsEl.contentWindow.postMessage({ type: 'ets-paint-frame-title' }, '*');
            }
        } catch (e) {}
        return true;
    }

    // ESC：清掉 CSS 全屏
    if (!window.__etsHuarenCssFsKeyHook) {
        window.__etsHuarenCssFsKeyHook = true;
        document.addEventListener('keydown', function (e) {
            if (!__etsCssFsActive) return;
            if (e.key === 'Escape' || e.keyCode === 27) {
                __etsDemoting = false;
                clearCssFullscreenIframe();
                try { applyTitleStyle(true); } catch (err) {}
            }
        }, true);
    }

    function syncTitleIntoFullscreenIframe() {
        if (window.__etsSyncMirrorLock) return false;
        window.__etsSyncMirrorLock = true;
        try {
            return __etsDoSyncMirror();
        } catch (e) {
            return false;
        } finally {
            window.__etsSyncMirrorLock = false;
        }
    }
    function __etsDoSyncMirror() {
        // PC：挂到 iframe 内 video 旁；仅原生 iframe 全屏才镜像
        let iframe = null;
        try {
            const fs = getNativeFullscreenElement();
            if (fs && String(fs.tagName || '').toUpperCase() === 'IFRAME') iframe = fs;
        } catch (e) {}
        if (!iframe) {
            clearIframeTitleMirror();
            return false;
        }

        let doc = null;
        try { doc = getSameOriginIframeDoc(iframe); } catch (e) {}
        if (!doc) {
            clearIframeTitleMirror();
            return false;
        }

        let text = '';
        try {
            if (titleEl) {
                const t1 = (titleEl.textContent || '').trim();
                if (t1) {
                    text = t1;
                    __etsLastTitleText = t1;
                    __etsLastTitleHtml = titleEl.innerHTML || '';
                }
            }
        } catch (e) {}
        if (!text && __etsLastTitleText) text = __etsLastTitleText;
        if (!text) {
            try { text = (document.title || '').trim(); } catch (e) {}
        }
        if (!text) {
            clearIframeTitleMirror();
            return false;
        }
        __etsLastTitleText = text;

        if (__etsIframeDoc && __etsIframeDoc !== doc) clearIframeTitleMirror();
        __etsIframeDoc = doc;

        const MIRROR_ID = 'ets-fs-title-mirror';

        // 大全屏镜像必须 position:fixed 相对 iframe 视口。
        // 旧逻辑挂到 video 父级并用 absolute：父级高度未按视口撑满时，top:50%+translateY(-50%)
        // 会按内容高度计算，整块剧名被拽出屏幕顶端（用户报「居中变飞出顶部」）。
        // 挂 body/documentElement + fixed，百分比始终相对全屏视口，与顶层 applyTitleStyle 一致。
        let host = doc.body || doc.documentElement;
        let useAbsolute = false; // 保留变量名，下方固定用 fixed
        try {
            // 齿轮仍可贴播放器容器；剧名本身不依赖此 host 做定位参考
            const video = doc.querySelector('video');
            if (video && video.parentElement && video.parentElement !== doc.documentElement) {
                // no-op for title positioning
            }
        } catch (e) {}

        try {
            if (!__etsIframeStyle || !doc.contains(__etsIframeStyle)) {
                __etsIframeStyle = doc.createElement('style');
                __etsIframeStyle.id = 'ets-iframe-mirror-style';
                // 只保证可见性/层级；颜色、writing-mode、字重由下方 inline !important 按 config 写入，避免写死黄字/竖排
                __etsIframeStyle.textContent = '#' + MIRROR_ID + '{' +
                    'z-index:2147483647!important;' +
                    'visibility:visible!important;opacity:1!important;' +
                    'pointer-events:none!important;' +
                    'text-orientation:upright!important;' +
                    'text-shadow:0 0 4px #000,0 0 8px #000,2px 2px 3px #000!important;' +
                    'box-sizing:border-box!important;' +
                    '}' +
                    '#' + MIRROR_ID + ' .evt-cols{display:flex!important;flex-direction:column!important;align-items:flex-end!important;width:fit-content;}' +
                    '#' + MIRROR_ID + ' .evt-col{display:block;flex:0 0 auto;min-width:1.05em;white-space:pre;box-sizing:content-box;}' +
                    '#' + MIRROR_ID + ' .evt-combine{text-combine-upright:all;-webkit-text-combine:horizontal;}' +
                    '#' + MIRROR_ID + ' .evt-ep-digits{text-combine-upright:all;-webkit-text-combine:horizontal;}';
                (doc.head || doc.documentElement).appendChild(__etsIframeStyle);
            }
        } catch (e) {}

        try {
            const old = doc.getElementById('episode-vertical-title');
            if (old && old.getAttribute('data-ets-iframe-mirror') === '1') {
                old.parentNode && old.parentNode.removeChild(old);
            }
        } catch (e) {}

        let remote = __etsIframeTitle;
        if (remote && remote.id !== MIRROR_ID) {
            try { remote.parentNode && remote.parentNode.removeChild(remote); } catch (e) {}
            remote = null;
            __etsIframeTitle = null;
        }
        if (!remote || !doc.contains(remote)) {
            remote = doc.createElement('div');
            remote.id = MIRROR_ID;
            remote.setAttribute('data-ets-iframe-mirror', '1');
            try {
                host.appendChild(remote);
            } catch (e) {
                try { (doc.body || doc.documentElement).appendChild(remote); } catch (e2) { return false; }
            }
            __etsIframeTitle = remote;
        } else if (remote.parentNode !== host) {
            try {
                host.appendChild(remote);
            } catch (e) {}
        }

        // 同步完整 HTML（竖排多列 / evt-cols / 集数结构），不要只用 textContent 压扁
        let html = '';
        try {
            if (titleEl && (titleEl.innerHTML || '').trim()) {
                html = titleEl.innerHTML;
                __etsLastTitleHtml = html;
            } else if (__etsLastTitleHtml) {
                html = __etsLastTitleHtml;
            }
        } catch (e) {}
        try {
            if (html) {
                if (remote.innerHTML !== html) remote.innerHTML = html;
            } else {
                remote.textContent = text;
            }
        } catch (e) {
            try { remote.textContent = text; } catch (e2) { return false; }
        }

        // 按 config 重算位置/颜色（不依赖 display:none 的 titleEl 计算样式）
        const pos = (config && config.position) || 'left';
        const isVertical = !(config && config.layout === 'horizontal');
        // v11.9.0.4.2.84：垂直位置按排版分流（全屏镜像用全局档，非 window 档）
        let oy = 50, oyPx = 0;
        try {
            if (isVertical) {
                oy = (config && typeof config.offsetY === 'number') ? config.offsetY : 50;
                oyPx = (config && typeof config.offsetYPx === 'number') ? config.offsetYPx : 0;
            } else {
                oy = (config && typeof config.offsetYHoriz === 'number') ? config.offsetYHoriz
                    : ((config && typeof config.offsetY === 'number') ? config.offsetY : 50);
                oyPx = (config && typeof config.offsetYPxHoriz === 'number') ? config.offsetYPxHoriz
                    : ((config && typeof config.offsetYPx === 'number') ? config.offsetYPx : 0);
            }
        } catch (e) {}
        const oxPx = (config && typeof config.offsetXPx === 'number') ? config.offsetXPx : 0;
        const nearBottom = oy >= 85;
        const hasCols = !!(remote.querySelector && remote.querySelector('.evt-cols, .evt-col'));

        let color = '#ffe100';
        try {
            if (config && config.color) color = String(config.color);
        } catch (e) {}
        // 渐变/彩虹在 iframe 镜像里用纯色（取 config.color），避免 transparent 看不见
        try {
            if (config && config.rainbowText && config.color) color = String(config.color);
        } catch (e) {}

        let fsPx = 36;
        try {
            if (config && config.fontSize) fsPx = Math.round(Number(config.fontSize)) || 36;
        } catch (e) {}
        try {
            if (titleEl) {
                // titleEl 可能被 display:none，仍可读到已写入的 font-size
                const inlineFs = titleEl.style && titleEl.style.fontSize;
                if (inlineFs) {
                    const p = parseFloat(inlineFs);
                    if (p > 10) fsPx = Math.round(p);
                } else {
                    const cfs = parseFloat(window.getComputedStyle(titleEl).fontSize);
                    if (cfs > 10) fsPx = Math.round(cfs);
                }
            }
        } catch (e) {}

        // 与 applyTitleStyle 的 sidePin 规则对齐：贴边用 0 + margin，居中 50%+translate
        let pinLeft = '0';
        let pinRight = 'auto';
        let pinTop = '12px';
        let pinBottom = 'auto';
        let pinTransform = 'none';
        let pinMarginLeft = '0';
        let pinMarginRight = '0';
        const sidePad = '12px'; // 镜像内没有 safe-area 变量时的贴边内边距

        // v11.9.0.4.2.83：横排同样吃位置百分比与像素偏移（与主路径 hAlign/vAlign 对齐）
        if (!isVertical) {
            const nearBottomH = oy >= 78;
            if (pos === 'left') {
                pinLeft = 'calc(' + sidePad + ' + ' + (5 + oxPx) + 'px)';
                pinRight = 'auto';
                pinTransform = 'none';
            } else if (pos === 'right') {
                pinRight = 'calc(' + sidePad + ' + ' + (5 - oxPx) + 'px)';
                pinLeft = 'auto';
                pinTransform = 'none';
            } else {
                pinLeft = 'calc(50% + ' + oxPx + 'px)';
                pinRight = 'auto';
                pinTransform = 'translateX(-50%)';
            }
            pinMarginLeft = '0';
            pinMarginRight = '0';
            const oyPxH = oyPx + 10;
            if (nearBottomH) {
                pinTop = 'auto';
                pinBottom = 'calc(' + Math.max(0, 100 - oy) + '% + ' + (-oyPxH) + 'px)';
            } else {
                pinTop = 'calc(' + oy + '% + ' + oyPxH + 'px)';
                pinBottom = 'auto';
            }
        } else if (pos === 'center') {
            pinLeft = 'calc(50% + ' + oxPx + 'px)';
            pinRight = 'auto';
            pinMarginLeft = '0';
            pinMarginRight = '0';
            if (nearBottom) {
                pinTop = 'auto';
                pinBottom = (-oyPx) + 'px';
                pinTransform = 'translateX(-50%)';
            } else {
                pinTop = 'calc(' + oy + '% + ' + oyPx + 'px)';
                pinBottom = 'auto';
                pinTransform = 'translate(-50%, -50%)';
            }
        } else if (pos === 'right') {
            pinRight = '0';
            pinLeft = 'auto';
            pinMarginRight = 'calc(' + sidePad + ' + ' + (-oxPx) + 'px)';
            pinMarginLeft = '0';
            if (nearBottom) {
                pinTop = 'auto';
                pinBottom = (-oyPx) + 'px';
                pinTransform = 'none';
            } else {
                pinTop = 'calc(' + oy + '% + ' + oyPx + 'px)';
                pinBottom = 'auto';
                pinTransform = 'translateY(-50%)';
            }
        } else {
            // left（竖排）
            pinLeft = '0';
            pinRight = 'auto';
            pinMarginLeft = 'calc(' + sidePad + ' + ' + oxPx + 'px)';
            pinMarginRight = '0';
            if (nearBottom) {
                pinTop = 'auto';
                pinBottom = (-oyPx) + 'px';
                pinTransform = 'none';
            } else {
                pinTop = 'calc(' + oy + '% + ' + oyPx + 'px)';
                pinBottom = 'auto';
                pinTransform = 'translateY(-50%)';
            }
        }

        // 始终 fixed：相对 iframe 全屏视口，避免 absolute 百分比参照错误父级
        const posType = 'fixed';
        const gapPx = Math.max(0, Number((config && config.columnGap) || 0));
        try {
            const set = function (k, v) {
                if (v == null || v === '') return;
                remote.style.setProperty(k, String(v), 'important');
            };
            set('position', posType);
            set('left', pinLeft);
            set('right', pinRight);
            set('top', pinTop);
            set('bottom', pinBottom);
            set('transform', pinTransform);
            set('margin-left', pinMarginLeft);
            set('margin-right', pinMarginRight);
            set('margin-top', '0');
            set('margin-bottom', '0');
            set('inset', 'auto');
            set('z-index', '2147483647');
            set('display', hasCols ? 'flex' : 'block');
            if (hasCols) {
                set('flex-direction', 'column');
                set('align-items', 'flex-end');
                set('gap', gapPx + 'px');
            }
            set('visibility', 'visible');
            set('opacity', '1');
            set('pointer-events', 'none');
            set('writing-mode', isVertical
                ? ((config && config.verticalDir === 'rl') ? 'vertical-rl' : 'vertical-lr')
                : 'horizontal-tb');
            set('text-orientation', 'upright');
            set('font-weight', (config && config.fontWeight) ? String(config.fontWeight) : '900');
            set('font-size', fsPx + 'px');
            set('line-height', isVertical ? (fsPx + gapPx) + 'px' : Math.round(fsPx * 1.35) + 'px');
            set('letter-spacing', isVertical ? '6px' : '2px');
            set('color', color);
            set('-webkit-text-fill-color', color);
            set('background', 'transparent');
            set('background-image', 'none');
            set('-webkit-background-clip', 'border-box');
            set('background-clip', 'border-box');
            set('text-shadow', '0 0 4px #000, 0 0 8px #000, 2px 2px 3px #000');
            set('filter', 'none');
            set('max-height', isVertical ? '90%' : 'none');
            set('max-width', isVertical ? '78vw' : 'min(72vw, 560px)');
            set('width', 'fit-content');
            set('overflow', 'visible');
            set('padding', isVertical ? '20px 8px 4px' : '8px 16px');
            set('box-sizing', 'border-box');
            set('white-space', isVertical ? 'pre' : 'pre-wrap');
            set('font-family', '"Microsoft YaHei", "PingFang SC", sans-serif');
            try {
                if (titleEl) {
                    const ff = (titleEl.style && titleEl.style.fontFamily) || '';
                    if (ff) set('font-family', ff);
                }
            } catch (e) {}
            set('max-height', '90vh');
        } catch (e) { return false; }

        // 实测高度钳 top（与 clampVerticalTitleTop 同思路）
        try {
            const _oy = (config && typeof config.offsetY === 'number') ? config.offsetY : 50;
            const _oyPx = (config && typeof config.offsetYPx === 'number') ? config.offsetYPx : 0;
            const runClamp = function () { try { clampFsOverlayTop(remote, _oy, _oyPx); } catch (e) {} };
            runClamp();
            if (typeof requestAnimationFrame === 'function') {
                if (clampRafId) cancelAnimationFrame(clampRafId);
                // v11.9.0.4.2.30：原 loop 永久自递归，每一帧都读 getBoundingClientRect 写 top/transform，
                // 常驻页面 60fps 强制布局测量是 CPU 高频空转主因。改为有限帧跟进（覆盖两帧稳定 + 微调）后自停；
                // 视口/元素尺寸变化由 resize、scroll 与后续重绘触发重新钳制。
                let frames = 6;
                const loop = function () {
                    runClamp();
                    frames--;
                    if (frames > 0) clampRafId = requestAnimationFrame(loop);
                    else clampRafId = null;
                };
                clampRafId = requestAnimationFrame(loop);
            }
            setTimeout(runClamp, 120);
            setTimeout(runClamp, 400);
        } catch (e) {}

        // 大全屏可设置：在 iframe 内放一个可点击齿轮，通知父页打开设置（并降级为 CSS 全屏以便看见面板）
        try {
            let gear = doc.getElementById('ets-fs-settings-gear');
            if (!gear) {
                gear = doc.createElement('div');
                gear.id = 'ets-fs-settings-gear';
                gear.textContent = xiT('设置');
                gear.setAttribute('title', xiT('剧名设置'));
                const gstyle = [
                    'position:fixed', 'right:12px', 'top:12px',
                    'z-index:2147483647', 'pointer-events:auto', 'cursor:pointer',
                    'padding:8px 12px', 'border-radius:8px',
                    'background:rgba(0,0,0,0.65)', 'color:#fff',
                    'font-size:14px', 'font-weight:700', 'line-height:1',
                    'user-select:none',
                ].join(';');
                gear.setAttribute('style', gstyle);
                gear.addEventListener('click', function (ev) {
                    try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {}
                    try {
                        const win = doc.defaultView || iframe.contentWindow;
                        if (win && win.parent) {
                            win.parent.postMessage({ type: 'ets-open-episode-settings' }, '*');
                        }
                    } catch (e) {}
                }, true);
                try { (doc.body || doc.documentElement).appendChild(gear); } catch (e) {}
            }
        } catch (e) {}

        // 只藏旧的父页注入镜像；绝不动 data-ets-frame-local（帧内剧名）
        try {
            const nodes = doc.querySelectorAll('[data-ets-iframe-mirror], #ets-fs-title-mirror');
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                if (n === remote || n.id === MIRROR_ID) continue;
                if (n.getAttribute && n.getAttribute('data-ets-frame-local') === '1') continue;
                try {
                    n.style.setProperty('display', 'none', 'important');
                    n.style.setProperty('opacity', '0', 'important');
                    n.setAttribute('data-ets-hidden-dup', '1');
                } catch (e) {}
            }
        } catch (e) {}

return !!(remote && doc.contains(remote) && (remote.textContent || '').trim());
    }

    function isInPlayerFrame() {
        try { return window.top !== window.self; } catch (e) { return true; }
    }

    // ===== 跨域两层解析站：帧内判定 / 广播桥接 / 兜底取剧名（对齐 mobile 范式） =====

    // 本帧是否自带真实播放器表面（video / 常见播放器容器）
    function hasPlayerSurface() {
        try {
            return !!document.querySelector('video, .dplayer, .artplayer, .art-video-player, .jwplayer, .plyr, .video-js, .MacPlayer, .hl-player-wrap, .xgplayer, .nplayer, .ckplayer, .prism-player, .vcp-player, .yzmplayer, .mui-player');
        } catch (e) { return false; }
    }

    // 通用识别「本帧是不是播放器帧」：路径带 /Player/、帧内有播放器表面、或在父页里已铺得够大
    function looksLikePlayerFrame() {
        try { if (window.top === window.self) return false; } catch (e) { /* 跨域按帧内继续 */ }
        try {
            if (/\/Player\//i.test(location.pathname || '')) return true;
            if (hasPlayerSurface()) return true;
        } catch (e) {}
        try {
            const fe = window.frameElement;
            if (fe && fe.getBoundingClientRect) {
                const r = fe.getBoundingClientRect();
                let vw = 0, vh = 0;
                try { vw = (window.parent && window.parent.innerWidth) || 0; vh = (window.parent && window.parent.innerHeight) || 0; } catch (e2) {}
                if (!vw || !vh) { vw = window.innerWidth || 0; vh = window.innerHeight || 0; }
                if (vw && vh && r.width >= vw * 0.5 && r.height >= vh * 0.35) return true;
            }
        } catch (e) {}
        return false;
    }

    // 中转壳帧：自己不渲染 video（video 在更深一层解析帧里），典型两层链路 顶层 → dqplayer 壳(/player/) → 解析帧
    function isPlayerShellFrame() {
        try { if (window.top === window.self) return false; } catch (e) { /* 跨域按帧内继续 */ }
        try { if (/\/Player\//i.test(location.pathname || '')) return true; } catch (e) {}
        try { if (document.querySelectorAll('iframe').length > 0) return true; } catch (e) {}
        return false;
    }

    // 纯中转壳：帧内没有播放器表面，只把画面再套一层 iframe。这类帧只挂桥接/转发，不跑整套标题绘制。
    function isPureShellFrame() {
        try { if (window.top === window.self) return false; } catch (e) { /* 跨域按帧内继续 */ }
        if (hasPlayerSurface()) return false;
        try { if (/\/Player\//i.test(location.pathname || '')) return true; } catch (e) {}
        try { if (document.querySelectorAll('iframe').length > 0) return true; } catch (e) {}
        return false;
    }

    // 跨域帧：能否访问父文档（访问抛错即跨域）。顶层/同源返回 true。
    function parentDocAccessible() {
        if (!isInPlayerFrame() || !window.frameElement) return true;
        try { void window.parent.document; return true; } catch (e) { return false; }
    }

    // 本帧文档自身是否有 video（画面归属判定用）
    function ownDocHasVideo() {
        try { return !!document.querySelector('video'); } catch (e) { return false; }
    }

    // 本帧文档自身是否存在播放器表面（video 或常见播放器容器）
    function ownDocHasPlayerSurface() {
        return ownDocHasVideo() || hasPlayerSurface();
    }

    // 帧内：父页自己就有剧名、而且已经画出 → 帧内让位，别多画一份（同源播放器帧防双层叠加）
    function frameYieldsToParent() {
        if (!isInPlayerFrame() || !window.frameElement) return false;
        try {
            // 全屏落在本帧文档里时，父页整页不渲染，帧内必须自己画，不能让位
            if (document.fullscreenElement || document.webkitFullscreenElement) return false;
            const pd = window.parent.document;
            const pfs = pd.fullscreenElement || pd.webkitFullscreenElement;
            if (pfs && pfs === window.frameElement) return false;
            const pt = pd.getElementById('episode-vertical-title');
            if (!pt || !String(pt.textContent || '').trim()) return false;
            return true;
        } catch (e) { return false; }
    }

    // 跨域帧且非全屏：正本在顶层已画，帧内让位，避免两份叠字；只有全屏时帧内才补画镜像
    function crossOriginFrameYieldsWhenNotFullscreen() {
        return isInPlayerFrame() && !parentDocAccessible() && !frameLocalFullscreenActive();
    }

    // 本帧是否正处于父页的原生全屏（fullscreenElement === 本 iframe）
    function parentShowsFrameFullscreen() {
        try {
            if (!isInPlayerFrame() || !window.frameElement) return false;
            const pd = window.parent.document;
            const fsEl = pd.fullscreenElement || pd.webkitFullscreenElement ||
                pd.mozFullScreenElement || pd.msFullscreenElement || null;
            return !!fsEl && fsEl === window.frameElement;
        } catch (e) { return false; }
    }

    // 帧内当前是否全屏：本帧原生全屏 / 父页把本 iframe 全屏 / 顶层广播 fs。
    function frameLocalFullscreenActive() {
        if (parentShowsFrameFullscreen()) return true;
        try {
            if (document.fullscreenElement || document.webkitFullscreenElement ||
                document.mozFullScreenElement || document.msFullscreenElement) return true;
            const vids = document.getElementsByTagName('video');
            for (let i = 0; i < vids.length; i++) {
                if (vids[i].webkitDisplayingFullscreen) return true;
            }
        } catch (e) {}
        return !!(__etsBroadcastTitle && __etsBroadcastTitle.fs);
    }

    // 沿父帧链向上找带文本的剧名节点（播放器可能嵌套两层 iframe，直接 parent 里没有剧名）
    function findAncestorTitleNode() {
        try {
            let w = window.parent;
            let depth = 0;
            while (w && depth < 6) {
                try {
                    const d = w.document;
                    if (d) {
                        const n = d.getElementById('episode-vertical-title');
                        if (n && String(n.textContent || '').trim()) return n;
                    }
                } catch (e) { /* 跨域帧，继续上一层 */ }
                if (w.parent === w) break;
                w = w.parent;
                depth++;
            }
        } catch (e) {}
        return null;
    }

    // 跨域两层外链帧：顶层把识别到的剧名 postMessage 广播给帧，帧内缓存作祖先链取不到时的兜底
    let __etsBroadcastTitle = { title: '', episode: '', text: '', fs: false };
    let __etsBroadcastCount = 0;
    let __etsBridgeBound = false;

    function getBroadcastTitleText() {
        const b = __etsBroadcastTitle;
        const t = (b && b.text) || [b && b.title, b && b.episode].filter(Boolean).join(' ');
        return String(t || '').replace(/\s+/g, ' ').trim();
    }

    // 帧内兜底专用清洗：URL 参数 / document.title 这类串常带「电视剧《剧名》第01集在线观看」，
    // cleanTitle 只剥尾部类型词，开头类型前缀与末尾集数在帧内路径残留；这里再做一次剥离。
    // 帧内兜底只留剧名，集数由顶层广播带下来；「第N季」属剧名一部分，予以保留。
    function sanitizeFrameTitleText(raw) {
        if (!raw) return '';
        let t = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!t) return '';
        if (typeof cleanTitle === 'function') { const c = cleanTitle(t); if (c) t = c; }
        const LEAD_TYPE = /^(?:电视剧|電視劇|电视连续剧|连续剧|网络剧|网剧|網劇|综艺|綜藝|动漫|動畫|动画片?|纪录片|紀錄片|电影|電影|短剧|国产剧|國產劇|美剧|美劇|日剧|日劇|韩剧|韓劇|泰剧|泰劇|港剧|港劇|台剧|台劇|大陆剧|大陸劇|海外剧)\s*/;
        t = t.replace(/[《〈]([^》〉]+)[》〉]/g, '$1').trim();
        t = t.replace(LEAD_TYPE, '').trim();
        t = t.replace(/\s*第\s*[0-9零一二两三四五六七八九十百]+\s*[集话期章]\s*$/, '')
             .replace(/\s*(?:EP|Episode)\s*0*\d+\s*$/i, '')
             .replace(/\s*P\s*0*\d+\s*$/i, '')
             .trim();
        t = t.replace(/\s*(?:在线观看|在线播放|免费观看|免费在线观看|全集|完整版|高清版?|超清|蓝光|手机观看|正片|剧情介绍|预告片|片花)\s*$/i, '').trim();
        t = t.replace(LEAD_TYPE, '').trim();
        return t;
    }

    // 跨域帧拿不到顶层、又收不到广播时，从本帧自身地址的 tittle/title 参数取剧名兜底
    // （MacCMS 解析层 iframe 地址形如 analysis.php?v=...&tittle=电视剧《剧名》第01集在线观看）
    function getUrlParamTitleText() {
        try {
            var m = String(location.href || '').match(/[?&]tittle=([^&]*)/)
                || String(location.href || '').match(/[?&]title=([^&]*)/);
            if (!m) return '';
            var raw = decodeURIComponent(m[1] || '').replace(/\+/g, ' ').replace(/\s+/g, ' ').trim();
            if (!raw) return '';
            var c = sanitizeFrameTitleText(raw);
            return String(c || '').trim();
        } catch (e) { return ''; }
    }

    // 顶层当前是否处于原生全屏（跨域帧内拿不到父页全屏状态，靠广播把这个标记带下去）
    function isTopFullscreenNow() {
        try { if (getNativeFullscreenElement()) return true; } catch (e) {}
        try { if (document.webkitIsFullScreen === true) return true; } catch (e) {}
        try { if (typeof __etsCssFsActive !== 'undefined' && __etsCssFsActive) return true; } catch (e) {}
        return false;
    }

    // 顶层把识别到的剧名 + 当前全屏状态广播给所有播放器帧（含后加载帧，由定时重发覆盖）
    function broadcastTitleToFrames(title, episode, text) {
        if (isInPlayerFrame()) return;
        const msg = { __etsTitleMsg: 'v1', title: String(title || ''), episode: String(episode || ''),
            text: String(text || ''), fs: isTopFullscreenNow() };
        try {
            const frames = document.querySelectorAll('iframe');
            for (let i = 0; i < frames.length; i++) {
                try { frames[i].contentWindow.postMessage(msg, '*'); } catch (e) {}
            }
        } catch (e) {}
    }

    // 帧内桥接：广播接收/转发已由 IIFE 顶层无条件绑定的 message 监听覆盖（帧内注入即生效），
    // 这里仅标记已挂桥接，避免 start 帧内分支重复绑定。
    function installTitleBridge() {
        __etsBridgeBound = true;
    }

    // 下层帧脚本晚于顶层广播注入时，主动向上层请求重发一次剧名 / 全屏状态，避免错过首段广播
    function requestTitleBroadcast() {
        try {
            if (window.parent && window.parent !== window.self) {
                window.parent.postMessage({ __etsTitleReq: '1' }, '*');
            }
        } catch (e) {}
    }

    function getHuarenTitleText() {
        try {
            if (titleEl && (titleEl.textContent || '').trim()) return (titleEl.textContent || '').trim();
        } catch (e) {}
        try {
            if (isInPlayerFrame()) {
                // 沿父帧链向上找剧名节点（跨域层自动跳过）
                const anc = findAncestorTitleNode();
                if (anc && (anc.textContent || '').trim()) return (anc.textContent || '').trim();
                // 跨域帧读不到祖先链：先用顶层广播剧名，再用本帧 URL 参数里的剧名兜底
                const bt = getBroadcastTitleText();
                if (bt) return bt;
                const ut = getUrlParamTitleText();
                if (ut) return ut;
            }
        } catch (e) {}
        try {
            const tt = sanitizeFrameTitleText(document.title || '');
            if (tt && tt !== '视频播放器' && tt.length < 80) return tt;
        } catch (e) {}
        return '';
    }
    let __etsFrameTitleEl = null;
    function ensureFrameLocalTitle() {
        if (!isInPlayerFrame()) return null;
        if (__etsFrameTitleEl && document.contains(__etsFrameTitleEl)) return __etsFrameTitleEl;
        const el = document.createElement('div');
        el.id = 'episode-vertical-title';
        el.setAttribute('data-ets-frame-local', '1');
        (document.body || document.documentElement).appendChild(el);
        __etsFrameTitleEl = el;
        return el;
    }

    /** 大全屏/帧内：按实测高度把竖排块的 top 钳进视口，避免 translateY(-50%) 把上半截顶出屏幕 */
    function clampFsOverlayTop(el, oy, oyPx) {
        if (!el) return;
        try {
            const vw = (el.ownerDocument && el.ownerDocument.defaultView) || window;
            const vh = (vw.innerHeight || 0) || 0;
            if (!vh) return;
            const marginTop = 12;
            const marginBottom = 12;
            oy = Math.max(0, Math.min(100, Number(oy) || 50));
            oyPx = Number(oyPx) || 0;
            if (oy >= 85) {
                el.style.setProperty('top', 'auto', 'important');
                el.style.setProperty('bottom', (oyPx === 0 ? '0px' : (-oyPx) + 'px'), 'important');
                el.style.setProperty('transform', el.style.transform && /translateX/.test(el.style.transform)
                    ? 'translateX(-50%)' : 'none', 'important');
                return;
            }
            const rect = el.getBoundingClientRect();
            const h = Math.max(1, Math.ceil(rect.height || 0));
            if (!h || h < 4) return;
            const avail = Math.max(40, vh - marginTop - marginBottom);
            let top = vh * oy / 100 + oyPx - h / 2;
            if (h >= avail) {
                top = marginTop;
            } else if ((top < marginTop || h >= avail * 0.8) && oy >= 20 && oy < 85) {
                top = vh - marginBottom - h;
                if (top < marginTop) top = marginTop;
            } else {
                const maxTop = vh - marginBottom - h;
                if (top > maxTop) top = maxTop;
                if (top < marginTop) top = marginTop;
            }
            top = Math.round(top);
            el.style.setProperty('top', top + 'px', 'important');
            el.style.setProperty('bottom', 'auto', 'important');
            // 保留水平居中的 translateX，去掉垂直 translateY
            const pos = (config && config.position) || 'left';
            if (pos === 'center') {
                el.style.setProperty('transform', 'translateX(-50%)', 'important');
            } else {
                el.style.setProperty('transform', 'none', 'important');
            }
        } catch (e) {}
    }

    /** 仅原生全屏链路需要帧内剧名；网页全屏 dplayer-fulled 仍由父页显示，避免双层 */
    function needFrameLocalTitle() {
        if (!isInPlayerFrame()) return false;
        // 本帧全屏 / 父页把本 iframe 全屏 / 顶层广播 fs（跨域两层帧读不到父页状态时兜底）
        return frameLocalFullscreenActive();
    }

    function hideFrameLocalTitle() {
        try {
            const el = (typeof __etsFrameTitleEl !== 'undefined' && __etsFrameTitleEl) ||
                document.querySelector('[data-ets-frame-local]');
            if (el) {
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('opacity', '0', 'important');
                el.style.setProperty('visibility', 'hidden', 'important');
            }
        } catch (e) {}
        try {
            const m = document.getElementById('ets-fs-title-mirror');
            if (m) {
                m.style.setProperty('display', 'none', 'important');
                m.style.setProperty('opacity', '0', 'important');
            }
        } catch (e) {}
    }

    function paintFrameLocalTitle() {
        if (!isInPlayerFrame()) return;
        if (!needFrameLocalTitle()) {
            hideFrameLocalTitle();
            return;
        }
        const el = ensureFrameLocalTitle();
        if (!el) return;

        // 沿父帧链向上找剧名节点（跨域层自动跳过）；取不到时由 getHuarenTitleText 走广播/URL 兜底
        let parentEl = null;
        try { parentEl = findAncestorTitleNode(); } catch (e) {}

        const src = parentEl || titleEl;
        let text = '';
        let html = '';
        try {
            if (src) {
                text = (src.textContent || '').trim();
                html = src.innerHTML || '';
            }
        } catch (e) {}
        if (!text) text = getHuarenTitleText();
        if (!text) {
            el.style.setProperty('display', 'none', 'important');
            return;
        }

        try {
            if (html) {
                if (el.innerHTML !== html) el.innerHTML = html;
            } else if (el.textContent !== text) {
                el.textContent = text;
            }
        } catch (e) {
            el.textContent = text;
        }

        try {
            if (src && src.style && src.style.cssText) el.style.cssText = src.style.cssText;
        } catch (e) {}

        try {
            if (src) {
                // src 可能在祖先帧里：跨帧拿不到 computedStyle，置空对象走下方兜底样式
                const cs = (src.ownerDocument === document) ? window.getComputedStyle(src) : {};
                const copyProps = [
                    'fontSize', 'fontFamily', 'fontWeight', 'lineHeight', 'letterSpacing',
                    'writingMode', 'textOrientation', 'textAlign',
                    'padding', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
                    'borderRadius', 'maxHeight', 'maxWidth', 'width',
                ];
                for (let i = 0; i < copyProps.length; i++) {
                    const p = copyProps[i];
                    const v = cs[p];
                    if (v) {
                        const cssName = p.replace(/[A-Z]/g, function (m) { return '-' + m.toLowerCase(); });
                        el.style.setProperty(cssName, v, 'important');
                    }
                }
                let color = cs.color || '';
                if (/transparent|rgba\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*0\s*\)/i.test(String(color).replace(/\s/g, ''))) {
                    color = (typeof config !== 'undefined' && config.color) ? config.color : '#ffe100';
                    el.style.setProperty('background-image', 'none', 'important');
                    el.style.setProperty('-webkit-background-clip', 'border-box', 'important');
                    el.style.setProperty('background-clip', 'border-box', 'important');
                    el.style.setProperty('filter', 'none', 'important');
                    el.style.setProperty('text-shadow', '0 0 4px #000, 0 0 8px #000, 1px 1px 2px #000', 'important');
                }
                el.style.setProperty('color', color, 'important');
                el.style.setProperty('-webkit-text-fill-color', color, 'important');
            }
        } catch (e) {}

        // 跨域帧拷不到祖先 computedStyle 时，按 config 补齐布局/字号关键属性，避免退化成横排小字
        try {
            const csMissing = !(src && src.ownerDocument === document);
            const isVertical = !(config && config.layout === 'horizontal');
            if (csMissing) {
                el.style.setProperty('writing-mode', isVertical
                    ? ((config && config.verticalDir === 'rl') ? 'vertical-rl' : 'vertical-lr')
                    : 'horizontal-tb', 'important');
                el.style.setProperty('text-orientation', 'upright', 'important');
                el.style.setProperty('white-space', isVertical ? 'pre' : 'pre-wrap', 'important');
                el.style.setProperty('letter-spacing', isVertical ? '6px' : '2px', 'important');
                el.style.setProperty('max-height', isVertical ? '90%' : 'none', 'important');
                if (!el.style.fontSize) {
                    let baseFs = Math.max(10, Number(config && config.fontSize) || 50);
                    el.style.setProperty('font-size', baseFs + 'px', 'important');
                    el.style.setProperty('line-height', isVertical ? (baseFs + 6) + 'px' : Math.round(baseFs * 1.35) + 'px', 'important');
                }
            }
        } catch (e) {}

        // 按 config 重算位置（不要抄父页 computed：父页 title 可能 display:none，且 transform:none 会毁掉居中）
        try {
            const pos = (config && config.position) || 'left';
            const isVertical = !(config && config.layout === 'horizontal');
            let oy = 50, oyPx = 0;
            try {
                if (isVertical) {
                    oy = (config && typeof config.offsetY === 'number') ? config.offsetY : 50;
                    oyPx = (config && typeof config.offsetYPx === 'number') ? config.offsetYPx : 0;
                } else {
                    oy = (config && typeof config.offsetYHoriz === 'number') ? config.offsetYHoriz
                        : ((config && typeof config.offsetY === 'number') ? config.offsetY : 50);
                    oyPx = (config && typeof config.offsetYPxHoriz === 'number') ? config.offsetYPxHoriz
                        : ((config && typeof config.offsetYPx === 'number') ? config.offsetYPx : 0);
                }
            } catch (e) {}
            const oxPx = (config && typeof config.offsetXPx === 'number') ? config.offsetXPx : 0;
            const nearBottom = oy >= 85;
            let pinLeft = '0';
            let pinRight = 'auto';
            let pinTop = '12px';
            let pinBottom = 'auto';
            let pinTransform = 'none';
            let marginLeft = '0';
            let marginRight = '0';
            const sidePad = '12px';
            // v11.9.0.4.2.83：横排同样吃位置与像素偏移
            if (!isVertical) {
                const nearBottomH = oy >= 78;
                if (pos === 'left') {
                    pinLeft = 'calc(' + sidePad + ' + ' + (5 + oxPx) + 'px)';
                    pinRight = 'auto';
                    pinTransform = 'none';
                } else if (pos === 'right') {
                    pinRight = 'calc(' + sidePad + ' + ' + (5 - oxPx) + 'px)';
                    pinLeft = 'auto';
                    pinTransform = 'none';
                } else {
                    pinLeft = 'calc(50% + ' + oxPx + 'px)';
                    pinRight = 'auto';
                    pinTransform = 'translateX(-50%)';
                }
                const oyPxH = oyPx + 10;
                if (nearBottomH) {
                    pinTop = 'auto';
                    pinBottom = 'calc(' + Math.max(0, 100 - oy) + '% + ' + (-oyPxH) + 'px)';
                } else {
                    pinTop = 'calc(' + oy + '% + ' + oyPxH + 'px)';
                    pinBottom = 'auto';
                }
            } else if (pos === 'center') {
                pinLeft = 'calc(50% + ' + oxPx + 'px)';
                if (nearBottom) {
                    pinTop = 'auto';
                    pinBottom = (-oyPx) + 'px';
                    pinTransform = 'translateX(-50%)';
                } else {
                    pinTop = 'calc(' + oy + '% + ' + oyPx + 'px)';
                    pinTransform = 'translate(-50%, -50%)';
                }
            } else if (pos === 'right') {
                pinLeft = 'auto';
                pinRight = '0';
                marginRight = 'calc(' + sidePad + ' + ' + (-oxPx) + 'px)';
                if (nearBottom) {
                    pinTop = 'auto';
                    pinBottom = (-oyPx) + 'px';
                } else {
                    pinTop = 'calc(' + oy + '% + ' + oyPx + 'px)';
                    pinTransform = 'translateY(-50%)';
                }
            } else {
                pinLeft = '0';
                marginLeft = 'calc(' + sidePad + ' + ' + oxPx + 'px)';
                if (nearBottom) {
                    pinTop = 'auto';
                    pinBottom = (-oyPx) + 'px';
                } else {
                    pinTop = 'calc(' + oy + '% + ' + oyPx + 'px)';
                    pinTransform = 'translateY(-50%)';
                }
            }
            el.style.setProperty('left', pinLeft, 'important');
            el.style.setProperty('right', pinRight, 'important');
            el.style.setProperty('top', pinTop, 'important');
            el.style.setProperty('bottom', pinBottom, 'important');
            el.style.setProperty('transform', pinTransform, 'important');
            el.style.setProperty('margin-left', marginLeft, 'important');
            el.style.setProperty('margin-right', marginRight, 'important');
        } catch (e) {
            el.style.setProperty('left', '12px', 'important');
            el.style.setProperty('top', '50%', 'important');
            el.style.setProperty('transform', 'translateY(-50%)', 'important');
        }

        // 挂到帧内全屏根（.dplayer-fulled / 原生全屏节点），确保在 top layer 子树里
        try {
            let host = null;
            const fsEl = document.fullscreenElement || document.webkitFullscreenElement || null;
            if (fsEl && fsEl !== document.body && fsEl !== document.documentElement
                && fsEl.tagName !== 'VIDEO' && fsEl.tagName !== 'IFRAME') {
                host = fsEl;
            }
            if (!host) {
                host = document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled, .dplayer');
            }
            if (!host) host = document.body || document.documentElement;
            if (el.parentElement !== host) {
                try { host.appendChild(el); } catch (e2) {}
            }
        } catch (e) {}

        el.style.setProperty('position', 'fixed', 'important');
        el.style.setProperty('z-index', '2147483647', 'important');
        el.style.setProperty('display', 'block', 'important');
        el.style.setProperty('opacity', '1', 'important');
        el.style.setProperty('visibility', 'visible', 'important');
        el.style.setProperty('pointer-events', 'none', 'important');
        el.style.setProperty('inset', 'auto', 'important');
        el.style.setProperty('max-height', '90vh', 'important');
        el.style.setProperty('overflow', 'visible', 'important');
        el.removeAttribute('data-ets-hidden-dup');
        // 两帧后按实测高度钳 top，避免「两京十五」被顶出只剩「日第01集」
        try {
            const oy = (config && typeof config.offsetY === 'number') ? config.offsetY : 50;
            const oyPx = (config && typeof config.offsetYPx === 'number') ? config.offsetYPx : 0;
            const run = function () { try { clampFsOverlayTop(el, oy, oyPx); } catch (e) {} };
            run();
            if (typeof requestAnimationFrame === 'function') {
                if (clampRafId) cancelAnimationFrame(clampRafId);
                let frames = 6;
                const loop = function () {
                    run();
                    frames--;
                    if (frames > 0) clampRafId = requestAnimationFrame(loop);
                    else clampRafId = null;
                };
                clampRafId = requestAnimationFrame(loop);
            }
            setTimeout(run, 120);
            setTimeout(run, 400);
        } catch (e) {}
    }

    // v11.1.0.0.1：齿轮/面板的宿主与「剧名参照框」分开算。
    // 面板用 position:fixed，一旦被塞进带 transform / overflow:hidden 的播放器容器，
    // 定位基准变成容器、还会被裁掉——这正是「页面状态下面板显示不正常」的根因。
    function frameHostFor() {
        const b = refBox();
        if (b.fs) {
            try {
                const fsEl = getNativeFullscreenElement();
                if (fsEl && fsEl !== document.documentElement && fsEl !== document.body
                    && !NO_CHILD_RENDER_TAGS.has(fsEl.tagName)) return fsEl;
            } catch (e) { /* ignore */ }
            try {
                const dpFull = document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled');
                if (dpFull) return dpFull;
            } catch (e) { /* ignore */ }
        }
        return document.body || document.documentElement;
    }

    function uiHostFor() {
        try {
            const fsEl = getNativeFullscreenElement();
            if (fsEl && fsEl !== document.documentElement && fsEl !== document.body
                && !NO_CHILD_RENDER_TAGS.has(fsEl.tagName)) return fsEl;
        } catch (e) { /* ignore */ }
        return document.documentElement || document.body;
    }

    // 面板/齿轮专用宿主：页面模式必须挂 html（不能进 video 父节点/dplayer 容器，
    // 否则被容器 overflow/transform 裁剪、内嵌进播放窗口）；仅原生全屏时挂进全屏节点，
    // 送全屏的是 video/canvas 这类不渲染子节点的元素时，向上找播放器容器兜底。
    function findWebFullscreenHost() {
        try {
            const dp = document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled');
            if (dp) return dp;
        } catch (e) {}
        const sels = [
            '.iqp-player.iqp-fullscreen', '.iqp-player.iqp-web-fullscreen',
            '.iqp-player-container.iqp-fullscreen', '.iqp-fullscreen',
            '.iqp-player', '.iqp-player-container', '#flashbox', '#player',
            '.player-container', '.playBox-area', '.player-wrap',
            '#movie_player', '.html5-video-player', '.xgplayer', '.nplayer', '.ckplayer', '.prism-player', '.vcp-player', '.fluid_video_wrapper',
        ];
        for (let i = 0; i < sels.length; i++) {
            try {
                const el = document.querySelector(sels[i]);
                if (!el || el === document.body || el === document.documentElement) continue;
                if (typeof hasFsClass === 'function' && hasFsClass(el)) return el;
                try {
                    const r = el.getBoundingClientRect();
                    const vw = window.innerWidth || 0, vh = window.innerHeight || 0;
                    if (vw > 200 && vh > 200 && r.width >= vw * 0.92 && r.height >= vh * 0.92
                        && /iqp-player|flashbox|^player$|player-container|playBox/i.test(String(el.className || '') + ' ' + String(el.id || ''))) {
                        return el;
                    }
                } catch (e2) {}
            } catch (e) {}
        }
        return null;
    }

    function panelHostFor() {
        try {
            const fsEl = getNativeFullscreenElement();
            if (fsEl && fsEl !== document.documentElement && fsEl !== document.body) {
                if (!NO_CHILD_RENDER_TAGS.has(fsEl.tagName)) return fsEl;
                if (typeof fsHostFor === 'function') {
                    const vid = fsEl.tagName === 'VIDEO' ? fsEl : document.querySelector('video');
                    const h = fsHostFor(vid);
                    if (h) return h;
                }
                if (fsEl.parentElement && !NO_CHILD_RENDER_TAGS.has(fsEl.parentElement.tagName)) {
                    return fsEl.parentElement;
                }
            }
        } catch (e) { /* ignore */ }
        try {
            const web = findWebFullscreenHost();
            if (web) return web;
        } catch (e) {}
        return document.documentElement || document.body;
    }

    function getOverlayHost() {
        // 参照 video-fullscreen-clock：全屏只渲染 fullscreenElement 子树，
        // 时间条挂在 video 父节点上所以能显示；剧名同样优先跟 video 同层，
        // 全屏时再挂进 fullscreenRoot（.dplayer / 原生全屏节点）。
        const fsEl = getNativeFullscreenElement();
        if (fsEl && fsEl !== document.documentElement && fsEl !== document.body
            && !NO_CHILD_RENDER_TAGS.has(fsEl.tagName)) {
            return fsEl;
        }
        // DPlayer 网页全屏
        try {
            const dpFull = document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled');
            if (dpFull) return dpFull;
        } catch (e) {}
        // 与时间脚本一致：挂到 video 的父节点（dplayer-video-wrap 等），进入容器全屏后仍在子树内
        try {
            const vid = document.querySelector('video');
            if (vid && vid.parentElement
                && vid.parentElement !== document.body
                && vid.parentElement !== document.documentElement) {
                // 若全屏的是 video 本身，父节点不在 top layer —— 仍返回父节点，bridge 负责改挂容器
                return vid.parentElement;
            }
        } catch (e) {}
        try {
            const dp = document.querySelector('.dplayer');
            if (dp) return dp;
        } catch (e) {}
        if (fsEl && NO_CHILD_RENDER_TAGS.has(fsEl.tagName)) {
            const host = typeof fsHostFor === 'function'
                ? fsHostFor(fsEl.tagName === 'VIDEO' ? fsEl : document.querySelector('video'))
                : null;
            if (host) return host;
        }
        return document.body;
    }


    let gearEl = null;
    let contentChangedAt = Date.now();
    let lastFaded = false;

    // 沉浸淡出判定：剧名/集数变化会重置计时，静默超过阈值才淡出
    function shouldFadeNow() {
        const sec = Number(config.immersiveFade) || 0;
        if (sec <= 0) return false;
        return (Date.now() - contentChangedAt) > sec * 1000;
    }

    // 把标题 / 齿轮 / 设置面板统一搬到当前 overlay 宿主下；
    // 播放器重建 DOM 导致节点被摘掉时也能自动接回去。
    function mountOverlays() {
        // 仅原生 iframe 大全屏才考虑镜像；网页全屏不要往帧里再写一层
        try {
            const fs = getNativeFullscreenElement();
            if (fs && String(fs.tagName || '').toUpperCase() === 'IFRAME') {
                // 有帧内剧名则不镜像
                let hasFrame = false;
                try {
                    const idoc = fs.contentDocument;
                    const fl = idoc && idoc.querySelector('[data-ets-frame-local]');
                    if (fl && (fl.textContent || '').trim()) {
                        const d = (fl.style && fl.style.display) || '';
                        if (d !== 'none') hasFrame = true;
                    }
                } catch (e) {}
                if (!hasFrame) syncTitleIntoFullscreenIframe();
            } else {
                clearIframeTitleMirror();
            }
        } catch (e) {}
        const host = getOverlayHost();
        if (!host) return;
        // 与时间脚本 ensurePlacementBase 一致：static 父级改 relative，避免 absolute/fixed 基准跑飞
        try {
            if (host !== document.body && host !== document.documentElement) {
                const pos = window.getComputedStyle(host).position;
                if (pos === 'static') host.style.position = 'relative';
            }
        } catch (e) {}
        // 剧名层单独放进「参照框」：百分比与像素坐标都相对播放窗口（全屏时即整屏）
        try {
            const frame = ensureBoxFrame();
            if (titleEl && frame && (titleEl.parentElement !== frame || !titleEl.isConnected)) {
                frame.appendChild(titleEl);
            }
        } catch (e) {}
        // 齿轮/设置面板不进播放器容器：页面模式固定挂 html，仅全屏挂全屏节点/容器兜底，
        // 否则被容器的 transform / overflow:hidden 带偏、内嵌进播放窗口或裁掉。
        // 与 openSettingsPanel 复用 panelHostFor，避免每秒校准把全屏面板搬回页面层导致闪退。
        const uiHost = panelHostFor();
        [gearEl, panelEl].forEach(el => {
            if (!el) return;
            if (el === panelEl && !isPanelVisible()) return; // 面板关着就别来回搬
            if (el.parentElement !== uiHost || !el.isConnected) {
                try { uiHost.appendChild(el); } catch (e) {}
            }
        });
        // 全屏强制可见（时间脚本在 applyTagStyle 里 display:block + fixed）
        try {
            if (!titleEl || !titleEl.isConnected) return;
            const fsEl = getNativeFullscreenElement();
            const dpFull = document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled');
            const inFsTree = !!(fsEl && (titleEl === fsEl || (fsEl.contains && fsEl.contains(titleEl))))
                || !!(dpFull && dpFull.contains && dpFull.contains(titleEl));
            if (inFsTree || (host && host.classList && (host.classList.contains('dplayer') || host.classList.contains('dplayer-fulled')))
                || (host && host.querySelector && host.querySelector('video'))) {
                titleEl.style.setProperty('position', 'absolute', 'important');
                titleEl.style.setProperty('z-index', refBox().fs ? '2147483647' : '2147483646', 'important');
                titleEl.style.setProperty('pointer-events', 'none', 'important');
                titleEl.style.setProperty('visibility', 'visible', 'important');
                if (isTitleVisibleNow()) {
                    titleEl.style.setProperty('display', 'block', 'important');
                    titleEl.style.setProperty('opacity', '1', 'important');
                }
            }
        } catch (e) {}
    }


    // ============ 竖排标题 ============
    let titleEl = null;
    let animationPlayed = false;
    let lastFsState = null; // 上一次判定出的全屏状态，用于避免无谓重绘

    // v6.6：可见性集中一处计算（样式与入场动画共用）。
    // 否则「仅全屏显示」在窗口模式首帧会被入场动画强行淡入一次，闪一下就消失。
    function isTitleVisibleNow(fs) {
        const isFS = typeof fs === 'boolean' ? fs : isFullscreen();
        // huaren.live：全屏也显示，忽略 autoHideFullscreen
        let hideOnFs = config.autoHideFullscreen;
        try {
            if (/(^|\.)huaren\.live$/i.test(location.hostname || '') ||
                (typeof useIframeSafeMode === 'function' && useIframeSafeMode())) hideOnFs = false;
        } catch (e) {}
        return !!config.enabled && overlayHasText
            && !(isFS && hideOnFs)
            && !(config.fullscreenOnly && !isFS);
    }

    function createTitleElement() {
        // 华人站播放器帧内不自建标题节点，只保留父页镜像一份；帧内自识别常是 document.title 误猜，多画一份就叠字
        if (isInPlayerFrame() && isHuarenHost()) {
            titleEl = null;
            return;
        }
        // 帧内让位：父页已有剧名（同源播放器帧）/ 跨域帧非全屏 / 本帧无播放器表面 → 不自建标题，避免与父页双层叠加
        if (frameYieldsToParent() || (isInPlayerFrame() && !ownDocHasPlayerSurface()) || crossOriginFrameYieldsWhenNotFullscreen()) {
            titleEl = null;
            return;
        }
        if (titleEl) titleEl.remove();
        titleEl = document.createElement('div');
        titleEl.id = 'episode-vertical-title';
        // 禁止变成可编辑焦点：竖排末尾否则会闪系统输入光标
        titleEl.setAttribute('contenteditable', 'false');
        titleEl.setAttribute('spellcheck', 'false');
        titleEl.setAttribute('tabindex', '-1');
        titleEl.setAttribute('aria-readonly', 'true');
        titleEl.addEventListener('focus', function (e) {
            try { e.target.blur(); } catch (err) {}
        }, true);
        titleEl.addEventListener('mousedown', function (e) {
            // 允许拖动手势以外的场景不抢焦点
            if (e && e.detail > 0) {
                try { e.preventDefault(); } catch (err) {}
            }
        }, true);
        document.body.appendChild(titleEl);
        updateTitle();      // 先确定内容，再决定显不显示，避免空框闪一下再消失
        applyTitleStyle();
        if (config.animation && !animationPlayed && isTitleVisibleNow()) {
            playEntranceAnimation();
            animationPlayed = true;
        }
    }

    function getTheme() {
        return THEMES[config.theme] || THEMES.default;
    }

    // ============ v6.8.18：带符号剧名的单列优先排版 ============
    // 竖排的列高单位是「字格」：中文/全角符号各 1 格；直立模式（默认）拉丁与数字也 1 格，
    // 横躺模式约 0.58 格；emoji 双格，其余半角符号 0.6 格。
    // 旧代码按 code point 计数，带符号的长标题（Spider-Man、S01E01、《…》）会被多算，
    // 没到 20px 限制就提前折列。clamp 与字号估算统一改走这里，保证同一把尺。
    // v10.1.20：成对（对向）符号内只有一个字符时，整组压进一个汉字字位
    // —— 如「（上）」「《兰》」「【2】」「(A)」「{夜}」，否则竖排里要占 3 格，
    // 一个括号注记比正文还长。字格计数、切列单元、渲染三处都用这一条规则。
    const BR_OPEN_CH = '《〈「『（(【[｛{“‘';
    const BR_CLOSE_CH = '》〉」』）)】]｝}”’';
    const BR_ONE_RE = new RegExp(
        '^[' + BR_OPEN_CH.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') +
        '][^' + (BR_OPEN_CH + BR_CLOSE_CH).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s\\u0001\\u3000\\u2060]{1}[' +
        BR_CLOSE_CH.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ']');

    // 返回从 i 起的括号组长度（固定 3 个码点），不构成括号组返回 0
    function bracketRunAt(chars, i) {
        if (!chars || i < 0 || i + 2 >= chars.length) return 0;
        return BR_ONE_RE.test(chars.slice(i, i + 3).join('')) ? 3 : 0;
    }

    // v11.9.0.4.2.80：日期等长数字列整列逐字占格 —— 在布局内部文本里插入断串标记
    //（0 格、不显示），让「2~3 位合一个字位」不再作用到日期上；≥4 位数字串本身也逐字各占一格。
    const CELL_BREAK = '\u0002';
    function breakDateDigits(s) {
        return String(s == null ? '' : s).replace(
            /\d{4}\s*[-/.年]\s*\d{1,2}(?:\s*[-/.月]\s*\d{1,2}\s*日?)?/g,
            (m0) => m0.split('').join(CELL_BREAK)
        );
    }
    function stripCellBreak(s) {
        return String(s == null ? '' : s).split(CELL_BREAK).join('');
    }
    // 编号后缀去重：日期/集数/期数/季数已在副标后缀里时，不再重复补集数格
    function sameIndexSuffix(a, b) {
        const norm = (x) => String(x == null ? '' : x)
            .replace(/[\s\u200b-\u200f\u2060\u2061\ufeff]+/g, '')
            .replace(/0+(?=\d)/g, '');
        const x = norm(a), y = norm(b);
        if (!x || !y) return false;
        return x === y || x.indexOf(y) >= 0 || y.indexOf(x) >= 0;
    }

    // displayText 用 ☞/☟ 拼集数时 splitMainAndEpisode（只认 \u2060）抽不出 epRaw。
    // 从 currentParts().episode 补抽，并从主文本末尾剥掉同一份后缀，避免主列/副列各挂一份。
    function recoverEpisodeFromParts(mainText, epRaw, epKind) {
        let main = String(mainText == null ? '' : mainText);
        let ep = String(epRaw == null ? '' : epRaw).trim();
        let kind = epKind || '';
        if (!ep) {
            try {
                const p = (typeof currentParts === 'function') ? currentParts() : null;
                const cand = p && p.episode ? String(p.episode).trim() : '';
                if (cand) {
                    ep = cand;
                    kind = /^(?:EP|S\s*\d|第)/i.test(cand) ? 'tag' : 'num';
                }
            } catch (e) {}
        }
        if (!ep) return { mainText: main, epRaw: '', epKind: kind || '' };
        const esc = ep.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const numOnly = String(ep).replace(/\D+/g, '');
        const seps = '[\\s\\u2009\\u00a0　]*[\\u2060\\u21DB\\u21F3·•|｜/／\\-–—_:：][\\s\\u2009\\u00a0　]*';
        const patterns = [
            new RegExp('(?:' + seps + ')' + esc + '\\s*$', 'i'),
            new RegExp('(?:' + seps + ')?第\\s*' + (numOnly || '\\d{1,8}') + '\\s*[集话期章季][上下]?\\s*$', 'i'),
            new RegExp('(?:' + seps + ')?(?:EP\\s*)?' + (numOnly || '\\d{1,4}') + '\\s*$', 'i'),
        ];
        for (let i = 0; i < patterns.length; i++) {
            if (patterns[i].test(main)) {
                main = main.replace(patterns[i], '').replace(/[\s\u2009\u00a0　\u2060\u21DB\u21F3]+$/g, '').trim();
                break;
            }
        }
        if (!kind) kind = /^(?:EP|S\s*\d|第)/i.test(ep) ? 'tag' : 'num';
        return { mainText: main, epRaw: ep, epKind: kind };
    }

    function verticalCellCount(text) {
        // v6.8.20：合并模式下尾部两位集数（01/12…）整体按 1 字格计，与显示层压缩一致
        // v10.1.19：空白换成占位符而不是直接删 —— 否则「4K HD」会被粘成 5 个字符的长串，
        // 合成字位就判不出来，字格数也跟着算错。
        // v11.9.0.4.2.23：副标题（\u2061 之后）独立成列，不计入剧名字格；
        // 直接删标记会把副标题的字粘进剧名一起折列，必须按标记截断。
        let s = String(text == null ? '' : text);
        const subCut = s.indexOf('\u2061');
        if (subCut >= 0) s = s.slice(0, subCut);
        s = breakDateDigits(s)
            .replace(/[\u200b-\u200f\u2060\u2061\ufeff]+/g, '')
            .replace(/\s+/g, '\u0001');
        if (!s) return 0;
        // 剥离尾部「全角空格 + 纯数字集数」再单独加 1 格，避免 01 按两个数字格累加
        let epCells = 0;
        const epTail = s.match(/[\u2009\u00a0　]?(\d{1,4})$/);
        if (epTail && config.compactEp !== false) {
            s = s.slice(0, -epTail[0].length);
            // v11.9.0.4.2.80：1~3 位压成 1 格；≥4 位长数列逐字占格，不参与合一字位
            epCells = epTail[1].length >= 4 ? epTail[1].length : 1;
        }
        const upright = config.uprightDigits !== false;
        const combine = config.combineShortWords !== false;
        let cells = 0;
        const cellChars = Array.from(s);
        // v10.1.19：短的字母/数字串整体按 1 格算（与 appendVerticalOrientedText 的 .evt-combine 一致），
        // 长串（iPhone、1080P）仍按每字符计，保证折列点不被算错。
        for (let ci = 0; ci < cellChars.length; ci++) {
            const ch = cellChars[ci];
            if (ch === '\u0001' || ch === CELL_BREAK) continue; // 空白/日期断串占位：0 格
            // v10.1.20：「（上）/《兰》/【2】」这类括号单字整体按 1 格计
            if (combine && bracketRunAt(cellChars, ci)) {
                cells += 1;
                ci += 2;
                continue;
            }
            if (combine && /[A-Za-z0-9]/.test(ch)) {
                let cj = ci;
                while (cj < cellChars.length && /[A-Za-z0-9]/.test(cellChars[cj])) cj++;
                const run = cj - ci;
                // v11.9.0.4.2.80：只有 2~3 位合 1 格；≥4 位长编号/日期号逐字 1 格，不随竖立开关缩格
                cells += (run >= 2 && run <= 3) ? 1 : run;
                ci = cj - 1;
                continue;
            }
            const cp = ch.codePointAt(0) || 0;
            if (cp >= 0x2e80 && cp <= 0x9fff) cells += 1;          // 中文
            else if (cp >= 0xf900 && cp <= 0xfaff) cells += 1;       // 兼容汉字
            else if (cp >= 0xff00 && cp <= 0xffef) cells += 1;       // 全角符号 / 全角字母
            else if (cp >= 0x3000 && cp <= 0x303f) cells += 1;       // 中文标点
            else if (cp >= 0x2010 && cp <= 0x2027) cells += 1;       // — – … 等
            else if (cp >= 0x2030 && cp <= 0x205e) cells += 1;       // ‰ ※ 等
            else if (cp >= 0x1f000) cells += 2;                       // emoji
            else if (cp >= 0x2600 && cp <= 0x27bf) cells += 1.2;     // ☀ ✔ 等杂项符号
            else if (/[A-Za-z0-9]/.test(ch)) cells += upright ? 1 : 0.58; // 单字符残留（正常不会走到）
            else cells += 0.6;
        }
        return Math.max(0, Math.ceil(cells + epCells));
    }

    // 竖排沿列轴的步进：中文/全角 6px 字距，拉丁标题压到 4px（与 applyTitleStyle 的 letter-spacing 对齐）
    // v10.1.14：中文字形沿列轴的真实前进量 ≠「字号 + 字距」——53px 档实测约 74px（≈1.4×字号），
    // 按 59px 算容量会多算 2~3 格，于是 12 格的剧名被当成「一列装得下」，
    // 走单段渲染、由 CSS max-height 自动折列，第二列自然没法落底。
    // 这里先在离屏元素里量一次真实字步并缓存，容量按实测值算。
    const vstepCache = {};
    function measureVerticalStep(fs) {
        const fsz = Math.max(1, Math.round(fs));
        const gap = Math.max(0, Number(config.columnGap) || 0);
        const key = fsz + '|' + gap + '|' + String(config.fontWeight || '');
        if (vstepCache[key] != null) return vstepCache[key];
        try {
            const doc = document;
            const host = doc.body || doc.documentElement;
            if (!host) return null;
            const el = doc.createElement('span');
            el.textContent = '国国国国国';
            el.style.cssText = 'position:absolute !important;left:-99999px !important;top:0 !important;' +
                'visibility:hidden !important;pointer-events:none !important;' +
                'writing-mode:vertical-rl !important;text-orientation:upright !important;white-space:pre !important;' +
                'font-size:' + fsz + 'px !important;line-height:' + (fsz + gap) + 'px !important;' +
                'letter-spacing:6px !important;font-weight:' + (config.fontWeight || 700) + ' !important;' +
                'font-family:"Microsoft YaHei","PingFang SC",sans-serif !important;';
            host.appendChild(el);
            const h = el.getBoundingClientRect().height || 0;
            el.remove();
            if (h > 0) {
                vstepCache[key] = h / 5;
                return vstepCache[key];
            }
        } catch (e) { /* ignore */ }
        return null;
    }

    function verticalStep(fs, text) {
        const latin = isMostlyLatinTitle(text);
        if (!latin) {
            const measured = measureVerticalStep(fs);
            if (measured && measured > 0) return measured;
        }
        return Math.max(1, Math.round(fs) + (latin ? 4 : 6));
    }

    // v10.0.8：把「剧名主体 + 尾部集数（　\u2060EP02 / 第02集 / 02）」拆开。
    // 字号估算与折列渲染共用这一份，保证两处数的是同一把尺。
    // v11.9.0.4.2.23：再剥出「　\u2061副标题」（浮层右侧独立列），
    // 副标题不参与剧名折列容量，也不受「集数压成 1 格」影响；没有标记时行为与旧版一致。
    function splitMainAndEpisode(text) {
        const raw = String(text == null ? '' : text);
        let mainText = raw, epRaw = '', epKind = '', subRaw = '';
        const si = raw.indexOf('\u2061');
        if (si >= 0) {
            subRaw = raw.slice(si + 1).replace(/[\u2009\u00a0　\s]+/g, ' ').trim();
            mainText = raw.slice(0, si);
        }
        const mTag = mainText.match(/^(.*?)[\u2009\u00a0　\s]*\u2060\s*(EP\s*\d{1,4}\s*[上下]?|S\d{1,2}E\d{1,3}(?:\s*[-–]?\s*\d)?|第\s*(?:\d{1,8}|[零一二两三四五六七八九十百]{1,4})\s*[集话期章季])$/i);
        const mNum = !mTag && mainText.match(/^(.*?)[\u2009\u00a0　]?\u2060(\d{1,4})$/);
        if (mTag) { mainText = mTag[1]; epRaw = mTag[2].replace(/\s+/g, ''); epKind = 'tag'; }
        else if (mNum) { mainText = mNum[1]; epRaw = mNum[2]; epKind = 'num'; }
        mainText = (mainText || '').replace(/[\u2009\u00a0　\u2060\s]+$/, '').trim();
        return { mainText: mainText, epRaw: epRaw, epKind: epKind, subRaw: subRaw };
    }

    // v11.9.0.4.2.80：把副标题拆成「编号段」（日期 / 集数 / 季数 / 期数 / 话数 / 章数 / EP / SxxEyy）
    // 与「叙述小标题」。有副标时编号段移到剧名一侧；隐藏副标时编号段还原到副标侧补位。
    // 例：「2026-12-17梁云滔做饭顶级厨灵根」→ { indexText: '2026-12-17', narrative: '梁云滔做饭顶级厨灵根' }
    function splitSubtitleIndexParts(sub) {
        const raw = String(sub == null ? '' : sub).replace(/\s+/g, ' ').trim();
        if (!raw) return { indexText: '', narrative: '' };
        const picked = [];
        let rest = raw;
        const takeRe = (re, keepPrefix) => {
            rest = rest.replace(re, function (m0) {
                const hit = String(m0).replace(/^([^\d第EPSeps]+)/, '');
                if (hit) picked.push(hit.replace(/\s+/g, ' ').trim());
                return ' ';
            });
            void keepPrefix;
        };
        // 日期：2026-12-17 / 2026/12/17 / 2026.12.17 / 2026年12月17日 / 连续 8 位日期号
        takeRe(/\d{4}\s*[-/.年]\s*\d{1,2}\s*[-/.月]\s*\d{1,2}\s*日?/g);
        takeRe(/(?:^|[^\d])\d{8}(?!\d)/g);
        // 集/话/期/章/季 标签（第N集、第N季第M期等逐个命中）
        takeRe(/第\s*(?:\d{1,4}|[零一二两三四五六七八九十百]{1,4})\s*[集话期章季]\s*[上下]?/g);
        // EP / SxxEyy 外文标记
        takeRe(/\bEP\s*\d{1,4}\s*[上下]?(?![\d])/gi);
        takeRe(/\bS\s*\d{1,2}\s*E\s*\d{1,3}(?:\s*[-–]?\s*\d)?/gi);
        // 去掉编号段后剩下的叙述小标题：掐掉残留的分隔符号
        const narrative = rest
            .replace(/\s+/g, ' ')
            .replace(/^[\s\-—–_|·:：,，、/]+/, '')
            .replace(/[\s\-—–_|·:：,，、/]+$/, '')
            .trim();
        return { indexText: picked.join(' '), narrative: narrative };
    }

    // 按标点把长标题切成短句（标点保留句尾）；用于长标题左右均分两侧
    function splitSentences(title) {
        const raw = String(title || '').replace(/\s+/g, ' ').trim();
        if (!raw) return [];
        // 句读标点 + 两侧空格的连字符（英文标题「A - B」）都作为分段界；词内连字符（Spider-Man）两侧无空格不切
        return raw.split(/\s+[-–—]\s+|[：，！？、；。!?❗❕⁉❓]/).map((s) => s.trim()).filter(Boolean);
    }

    // 长标题按整句均分两侧：四句 2-2、三句 2-1（左 ceil(n/2)、右 floor(n/2)）；不足两句返回整段
    function splitSentencesTwoSides(title) {
        const s = splitSentences(title);
        if (s.length <= 1) return [String(title || '').replace(/\s+/g, ' ').trim()];
        const leftN = Math.ceil(s.length / 2);
        return [s.slice(0, leftN).join(''), s.slice(leftN).join('')].filter(Boolean);
    }

    // 集数占多少字格：阿拉伯数字 tag（第N集）第/数字/单位压成 3 格；中文数字 tag 逐字竖排，
    // 按「第 + 数字字数 + 单位」真实字数计（二十四 → 第/二/十/四/集 共 5 格）。
    function epCellCount(epRaw, epKind) {
        if (!epRaw) return 0;
        if (epKind !== 'tag') {
            const d = String(epRaw).replace(/\D/g, '');
            return d.length >= 4 ? d.length : 1;
        }
        const m = String(epRaw).match(/^第\s*(\d{1,8}|[零一二两三四五六七八九十百]{1,4})\s*([集话期章季])$/);
        if (m && /[零一二两三四五六七八九十百]/.test(m[1])) return 1 + m[1].length + 1;
        if (m && m[1].length >= 4) return 1 + m[1].length + 1;
        return 3;
    }

    // 整段显示文本占多少字格（剧名主体 + 集数：EP/第N集 按 2 格，纯数字按 1 格）
    function verticalPlanCells(text) {
        const p = splitMainAndEpisode(text);
        return verticalCellCount(p.mainText) + epCellCount(p.epRaw, p.epKind);
    }

    // v10.0.8：竖排「末列短尾巴合并」。
    // 前几列已经排满到屏幕底，折出来的最后一列只剩两个汉字位以内（「02集」「EP02」这种），
    // 单独占一列很扎眼 —— 自动把字号往下微缩，让这点尾巴并进前一列（整体少一列）。
    // 只微缩：最多缩到原字号的 80%（且不低于 12px），缩到下限还装不下就保留原来那一列。
    // v10.0.9：超大字号（>65px）每列只剩 9~12 格，末列 3 格已是明显短尾巴；
    // 同时合并一格要缩的相对比例也更大，所以阈值与缩幅上限单独放宽。
    const TAIL_MERGE_MAX_CELLS = 2;
    const TAIL_MERGE_MAX_CELLS_BIG = 3;
    const TAIL_MERGE_BIG_FS = 65;
    const TAIL_MERGE_MIN_RATIO = 0.8;
    const TAIL_MERGE_MIN_RATIO_BIG = 0.75;
    let tailMergeApplied = false;
    let tailMergeWas = false;
    function mergeShortTailColumn(fs, text) {
        const raw = String(text == null ? '' : text);
        // 拉丁标题按单词分列，不为了并列去缩字号（可能拆断单词 / 整块缩太多）
        if (!raw || isMostlyLatinTitle(raw)) return fs;
        const cells = verticalPlanCells(raw);
        if (cells < 2) return fs;
        const big = fs >= TAIL_MERGE_BIG_FS;
        const maxTail = big ? TAIL_MERGE_MAX_CELLS_BIG : TAIL_MERGE_MAX_CELLS;
        const minFs = Math.max(12, Math.ceil(fs * (big ? TAIL_MERGE_MIN_RATIO_BIG : TAIL_MERGE_MIN_RATIO)));
        let cur = fs;
        for (let round = 0; round < 3; round++) {
            const perCol = verticalColCapacity(cur, raw);
            const need = Math.max(1, Math.ceil(cells / perCol));
            if (need < 2) break;                        // 已经一列装下
            const tail = cells - perCol * (need - 1);   // 最后一列实际占几格
            if (tail > maxTail) break;                  // 尾巴不短，保持原折列
            const target = Math.ceil(cells / (need - 1)); // 少一列所需的单列格数
            let next = cur;
            let guard = 0;
            while (guard++ < 80 && next > minFs) {
                next -= 1;
                if (verticalColCapacity(next, raw) >= target) break;
            }
            if (next >= cur || verticalColCapacity(next, raw) < target) break; // 缩到下限也放不下，放弃
            cur = next;
        }
        return cur;
    }

    // 显示层符号规整：只处理首尾装饰与重复符号，名称里的 · :《》 原样保留。
    // 尾部的「｜ | · …」会把集数挤到下一列甚至单独占一列，先在这里去掉。
    function tidyTitleSymbols(t) {
        // 集数标记「　\u2060」（cleanTitle 归一化产物）必须保留，否则集数退化成普通文字、占两格
        const KEEP_MARK = '\uE000';
        let s = String(t == null ? '' : t)
            .replace(/\u2009\u2060/g, '\u2009' + KEEP_MARK)
            .replace(/[\u200b-\u200f\u2060\ufeff]/g, '')
            .replace(/[ \t\r\n]+/g, ' ')   // 只压半角空白，保留全角空格字格
            .trim();
        s = s.replace(/^[\s#*~_|｜/\\,，、;；:：·•．.。\-—–―]+/, '')
            .replace(/[\s#*~_|｜/\\,，、;；:：·•．.。\-—–―]+$/, '');
        // v10.1.19：连着摆的装饰符号只留一个，占一个字位（—— → —，·· → ·，|— → |）
        s = s.replace(/([—–―…·•~～\-_|｜/\\#*+])(?:[ \u3000]*(?:[—–―…·•~～\-_|｜/\\#*+]))+/g, '$1');
        s = s.replace(/([—–―])\1+/g, '$1')
            .replace(/…{2,}/g, '…')
            .replace(/\.{3,}/g, '…')
            .replace(/([·•])\s*\1+/g, '$1')
            .replace(/\s+([,，、;；:：])/g, '$1');
        return s.trim().replace(new RegExp(KEEP_MARK, 'g'), '\u2060');
    }

    /** 是否为「纯符号」码位（不含字母数字与汉字） */
    function isPureSymbolChar(ch) {
        if (!ch) return false;
        const cp = ch.codePointAt(0) || 0;
        // 汉字 / 假名 / 韩文
        if (cp >= 0x2e80 && cp <= 0x9fff) return false;
        if (cp >= 0xf900 && cp <= 0xfaff) return false;
        if (cp >= 0x3040 && cp <= 0x30ff) return false;
        if (cp >= 0xac00 && cp <= 0xd7af) return false;
        // 字母数字
        if (/[A-Za-z0-9]/.test(ch)) return false;
        // 全角字母数字
        if (cp >= 0xff10 && cp <= 0xff19) return false;
        if (cp >= 0xff21 && cp <= 0xff3a) return false;
        if (cp >= 0xff41 && cp <= 0xff5a) return false;
        // 空白不算符号横躺
        if (/\s/.test(ch) || cp === 0x3000) return false;
        return true;
    }

    /**
     * 竖排写入：文字/数字始终 upright；仅当 uprightDigits===false 时，纯符号用 mixed。
     * 符号内侧的字与数字不横躺，延续默认竖立。
     */
    function appendVerticalOrientedText(container, text) {
        const s = String(text == null ? '' : text);
        if (!s) return;
        const isVert = config.layout === 'vertical';
        if (!isVert) {
            container.appendChild(document.createTextNode(stripCellBreak(s)));
            return;
        }
        const symMixed = config.uprightDigits === false;
        const combine = config.combineShortWords !== false;
        const src = breakDateDigits(s);
        // v10.1.19：按「字母数字串 / 纯符号串 / 其它」切段。
        // 2~3 个字符的字母数字串（4K、3D、HD、S1）用 text-combine-upright 压进一个汉字位，
        // 仍留在竖排流里（不横躺、不另起列）；纯符号仍按 uprightDigits 决定是否 mixed。
        let buf = '';
        let kind = '';
        const flush = () => {
            if (!buf) return;
            if (kind === 'alnum' && combine && buf.length >= 2 && buf.length <= 3) {
                const span = document.createElement('span');
                span.className = 'evt-combine';
                span.style.cssText = 'text-combine-upright:all;-webkit-text-combine:horizontal;' +
                    'white-space:nowrap;font-weight:inherit;color:inherit;font-size:0.92em;';
                span.textContent = buf;
                container.appendChild(span);
            } else if (kind === 'sym' && symMixed) {
                const span = document.createElement('span');
                span.className = 'evt-sym';
                span.style.cssText = 'text-orientation:mixed;font-weight:inherit;color:inherit;';
                span.textContent = buf;
                container.appendChild(span);
            } else {
                container.appendChild(document.createTextNode(buf));
            }
            buf = '';
            kind = '';
        };
        const emitCombine = (txt) => {
            const span = document.createElement('span');
            span.className = 'evt-combine';
            span.style.cssText = 'text-combine-upright:all;-webkit-text-combine:horizontal;' +
                'white-space:nowrap;font-weight:inherit;color:inherit;font-size:0.92em;';
            span.textContent = txt;
            container.appendChild(span);
        };
        const chars = Array.from(src);
        for (let ci = 0; ci < chars.length; ci++) {
            const ch = chars[ci];
            // v11.9.0.4.2.80：日期断串标记 —— 断开字母数字串，本身不显示、不占格
            if (ch === CELL_BREAK) { flush(); continue; }
            // v11.9.0.4.2.23：「（上）/《兰》/【2】」整组横压进一个汉字位（与 verticalCellCount / verticalUnits 同口径）
            if (combine) {
                const blen = bracketRunAt(chars, ci);
                if (blen) {
                    flush();
                    emitCombine(chars.slice(ci, ci + blen).join(''));
                    ci += blen - 1;
                    continue;
                }
            }
            const k = /[A-Za-z0-9]/.test(ch) ? 'alnum' : (isPureSymbolChar(ch) ? 'sym' : 'text');
            if (!buf) { buf = ch; kind = k; continue; }
            if (k === kind) { buf += ch; continue; }
            flush();
            buf = ch;
            kind = k;
        }
        flush();
    }

    // v6.8.40：竖排单列极限 —— 底 0px（原 5）
    // v6.8.72：顶部上限由 45px 收到 10px（v10.0.6 再上移 15px）；列容量与单列 max-height 同源，不再各写一份
    const VERT_MARGIN_TOP = 10; // v10.0.6：相对 25 再上移 15px
    const VERT_MARGIN_BOTTOM = 0;

    // v6.8.70：「到哪儿折列」一律以屏幕底部为界（整屏可视高度），不参考播放条 / 控制条 / 选集条。
    // 列内步进只由字号 + 字距决定（与 CSS letter-spacing 一致），列宽才是 line-height（字号 + 列间距），
    // 两者混用会让每列提前折、第一列永远到不了屏幕底。
    // v10.0.11：底部内边距 20→4px，文字压到屏幕最底；常量与 CSS 同源（上 20 + 下 4）
    const VERT_PAD_Y = 24; // padding: 20px 8px 4px

    function rawViewportHeight() {
        try {
            const vv = window.visualViewport;
            if (vv && vv.height) return Math.round(vv.height);
        } catch (e) {}
        return Math.round(window.innerHeight || document.documentElement.clientHeight || 0);
    }

    function rawViewportWidth() {
        try {
            const vv = window.visualViewport;
            if (vv && vv.width) return Math.round(vv.width);
        } catch (e) {}
        return Math.round(window.innerWidth || document.documentElement.clientWidth || 0);
    }

    // ============ 画中画（PiP）参照系 ============
    function isPip() {
        try { return !!(document.pictureInPictureElement || document.webkitPictureInPictureElement); }
        catch (e) { return false; }
    }
    // PiP 浮动小窗的参照矩形：优先取 PiP 元素/当前 video 的矩形，取不到用浏览器默认小窗尺寸兜底
    function pipSizeBox() {
        let v = null;
        try {
            v = document.pictureInPictureElement || document.querySelector('video');
            if (!v) v = document.querySelectorAll('video')[0] || null;
        } catch (e) {}
        let r = null;
        if (v) { try { r = v.getBoundingClientRect(); } catch (e) {} }
        if (r && r.width >= 120 && r.height >= 80) {
            return { left: r.left, top: r.top, width: r.width, height: r.height, fs: false, pip: true };
        }
        return { left: 0, top: 0, width: 320, height: 180, fs: false, pip: true };
    }

    // ============ 参照系（v11.8.5.5.0） ============
    // 页面模式：剧名内嵌进「播放器窗口」——参照框挂在播放器根节点内 absolute 铺满，
    // 百分比/折列/贴边一律相对播放窗口，不再按整页视口算。
    // 全屏模式：挂进 fullscreenElement（或网页全屏容器），以整屏为参照。
    const SITE_BOX_SEL = '.iqp-player, .iqp-player-container, #flashbox, .txp_player, .txp_player_wrap,' +
        ' .bpx-player-container, #bilibili-player, .mgtv-player, #movie_player, .html5-video-player,' +
        ' .dplayer, .artplayer, .art-video-player, .jwplayer, .video-js, .plyr, .MacPlayer, #player-con, #mplayer,' +
        ' .player-container, .player-wrap, .playBox-area, #player, .video-player, .player-box, .hl-player-wrap';

    function findBestVideo() {
        let best = null;
        let bestArea = 0;
        try {
            const vids = document.querySelectorAll('video');
            for (let i = 0; i < vids.length; i++) {
                const v = vids[i];
                try {
                    if (v.muted && v.loop && !v.controls) continue;
                    const r = v.getBoundingClientRect();
                    if (!r || r.width < 160 || r.height < 90) continue;
                    const cs = window.getComputedStyle ? getComputedStyle(v) : null;
                    if (cs && (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0)) continue;
                    const area = r.width * r.height;
                    if (area > bestArea) { bestArea = area; best = v; }
                } catch (e) { /* ignore */ }
            }
        } catch (e) { /* ignore */ }
        return best;
    }

    function findPlayerRoot() {
        try {
            const fsEl = getNativeFullscreenElement();
            if (fsEl && fsEl !== document.documentElement && fsEl !== document.body
                && !NO_CHILD_RENDER_TAGS.has(fsEl.tagName)) {
                return fsEl;
            }
        } catch (e) { /* ignore */ }
        try {
            const dpFull = document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled');
            if (dpFull) return dpFull;
        } catch (e) { /* ignore */ }

        const vid = findBestVideo();
        if (vid) {
            try {
                const known = vid.closest && vid.closest(SITE_BOX_SEL);
                if (known && known !== document.body && known !== document.documentElement) return known;
            } catch (e) { /* ignore */ }
            let p = vid.parentElement;
            let candidate = null;
            let vr = null;
            try { vr = vid.getBoundingClientRect(); } catch (e) { vr = null; }
            for (let i = 0; p && i < 10; i++) {
                if (p === document.body || p === document.documentElement) break;
                if (NO_CHILD_RENDER_TAGS.has(p.tagName)) { p = p.parentElement; continue; }
                try {
                    const pr = p.getBoundingClientRect();
                    if (vr && pr.width >= vr.width * 0.88 && pr.height >= vr.height * 0.88
                        && pr.width > 160 && pr.height > 90) {
                        candidate = p;
                        const mark = ((p.id || '') + ' ' + (typeof p.className === 'string' ? p.className : '')).toLowerCase();
                        if (/player|video|dplayer|artplayer|bpx-|iqp-|txp_|movie_player|html5-video/.test(mark)) {
                            return p;
                        }
                    }
                } catch (e) { /* ignore */ }
                p = p.parentElement;
            }
            if (candidate) return candidate;
            if (vid.parentElement && vid.parentElement !== document.body
                && vid.parentElement !== document.documentElement
                && !NO_CHILD_RENDER_TAGS.has(vid.parentElement.tagName)) {
                return vid.parentElement;
            }
        }

        try {
            const boxes = document.querySelectorAll(SITE_BOX_SEL);
            let best = null;
            let bestArea = 0;
            for (let i = 0; i < boxes.length; i++) {
                const el = boxes[i];
                try {
                    const r = el.getBoundingClientRect();
                    if (!r || r.width < 160 || r.height < 90) continue;
                    const area = r.width * r.height;
                    if (area > bestArea) { bestArea = area; best = el; }
                } catch (e) { /* ignore */ }
            }
            if (best) return best;
        } catch (e) { /* ignore */ }
        return null;
    }

    function playerBox() {
        if (isPip()) return pipSizeBox();
        try {
            const root = findPlayerRoot();
            if (root && root !== document.body && root !== document.documentElement) {
                const r = root.getBoundingClientRect();
                if (r && r.width > 160 && r.height > 90) {
                    return { left: r.left, top: r.top, width: r.width, height: r.height, fs: false };
                }
            }
        } catch (e) { /* ignore */ }
        const vid = findBestVideo();
        if (vid) {
            try {
                const r = vid.getBoundingClientRect();
                if (r && r.width > 160 && r.height > 90) {
                    return { left: r.left, top: r.top, width: r.width, height: r.height, fs: false };
                }
            } catch (e) { /* ignore */ }
        }
        return { left: 0, top: 0, width: rawViewportWidth(), height: rawViewportHeight(), fs: false };
    }

    let refBoxCache = null;
    let refBoxAt = 0;
    function refBox() {
        const now = Date.now();
        if (refBoxCache && now - refBoxAt < 80) return refBoxCache;
        refBoxAt = now;
        // 严格全屏才用整屏；页面模式一律以播放器窗口为参照
        if (isStrictFullscreen()) {
            refBoxCache = { left: 0, top: 0, width: rawViewportWidth(), height: rawViewportHeight(), fs: true };
        } else {
            refBoxCache = playerBox();
            refBoxCache.fs = false;
        }
        return refBoxCache;
    }
    function refTop() { return Math.round(refBox().top); }
    function refLeft() { return Math.round(refBox().left); }

    function viewportHeight() {
        const b = refBox();
        return Math.round(b.height) || rawViewportHeight();
    }

    function viewportWidth() {
        const b = refBox();
        return Math.round(b.width) || rawViewportWidth();
    }

    let boxFrame = null;
    function ensureBoxFrame() {
        const b = refBox();
        let host = null;
        if (b.fs) {
            // 全屏：只挂进原生 fullscreenElement（或 DPlayer 网页全屏容器），进入 top layer；
            // 伪全屏（仅 class 切换）不挂播放器容器，避免被其内部布局/裁剪带偏。
            try {
                const fsEl = getNativeFullscreenElement();
                if (fsEl && fsEl !== document.documentElement && fsEl !== document.body
                    && !NO_CHILD_RENDER_TAGS.has(fsEl.tagName)) {
                    host = fsEl;
                }
            } catch (e) { /* ignore */ }
            if (!host) {
                try {
                    const dpFull = document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled');
                    if (dpFull) host = dpFull;
                } catch (e) { /* ignore */ }
            }
        }
        // 其余情况（非全屏 / 无原生全屏元素的伪全屏）：直接挂 body。宿主（爱奇艺 outlayer 等）
        // 内部 flex/静态布局会把 fixed 子项排到静态位置（宿主末尾、播放器框下方），祖先若带
        // transform/contain 也会劫持 fixed 定位上下文；挂 body 后 frame 是相对视口的 fixed 子元素。
        if (!host) host = (document.body || document.documentElement);

        if (!boxFrame || !boxFrame.isConnected) {
            boxFrame = document.createElement('div');
            boxFrame.id = 'evt-box-frame';
        }
        if (boxFrame.parentElement !== host) {
            try { host.appendChild(boxFrame); } catch (e) {
                try { (document.body || document.documentElement).appendChild(boxFrame); host = boxFrame.parentElement; } catch (e2) { /* ignore */ }
            }
        }

        // v11.9.0.1.5：frame 统一 fixed 定位、按参照矩形写死 left/top/宽高，不再嵌入宿主做 absolute inset0。
        // 旧 embed 分支在爱奇艺 outlayer 这类内部 flex/静态布局的容器里，absolute 子项 top:0 会失效、
        // 落到宿主静态位置（宿主末尾），frame 被推到播放器框下方，标题随之被裁掉看不见。
        const winFrame = !b.fs;
        const st = boxFrame.style;
        const L = Math.round(Number(b.left)) || 0;
        const T = Math.round(Number(b.top)) || 0;
        const W = Math.round(Number(b.width)) || 0;
        const H = Math.round(Number(b.height)) || 0;
        // 先清 inset 简写及其分解长写：removeProperty('inset') 会连带清掉 left/top/right/bottom，
        // 必须在写 left/top 之前执行，否则刚写入的 left/top 会被一并移除（表现为 inline left/top 空、定位回落到 0,0）
        st.removeProperty('inset');
        st.removeProperty('right');
        st.removeProperty('bottom');
        st.setProperty('position', 'fixed', 'important');
        st.setProperty('left', L + 'px', 'important');
        st.setProperty('top', T + 'px', 'important');
        st.setProperty('width', W + 'px', 'important');
        st.setProperty('height', H + 'px', 'important');
        st.left = L + 'px'; st.top = T + 'px';
        st.width = W + 'px'; st.height = H + 'px';
        st.setProperty('overflow', winFrame ? 'visible' : 'hidden', 'important');
        st.setProperty('pointer-events', 'none', 'important');
        st.setProperty('margin', '0', 'important');
        st.setProperty('padding', '0', 'important');
        st.setProperty('border', '0', 'important');
        st.setProperty('background', 'transparent', 'important');
        st.setProperty('z-index', b.fs ? '2147483646' : '99999', 'important');
        st.setProperty('contain', winFrame ? 'none' : 'layout paint', 'important');
        st.setProperty('transform', 'none', 'important');
        st.setProperty('box-sizing', 'border-box', 'important');
        return boxFrame;
    }

    // 单列能排多少个字：屏幕底边即折列线。shrink 是实测溢出后的回退格数
    function verticalColCapacity(fs, text, shrink) {
        const vh = viewportHeight();
        if (!vh) return 1;
        // v10.1.11：back 允许为负 —— 实测首列没排到屏幕底（字格估小了）时，每列多塞一格，
        // 由 autofitVerticalColumns 按真实渲染结果回调，不再靠猜。
        const back = shrink == null ? perColShrink : shrink;
        const content = Math.max(1, vh - VERT_MARGIN_TOP - VERT_MARGIN_BOTTOM - VERT_PAD_Y);
        const step = verticalStep(fs, text);
        return Math.max(1, Math.floor(content / step) - back);
    }

    // 屏宽内最多并排几列（列宽 = line-height = 字号 + 列间距）
    // v10.1.11：竖排折列实测自校正。
    // 字格容量是「字号 + 字距」估算出来的，字体度量、站点样式一有偏差就会提前折列：
    // 首列明明还剩一两个字的空档却已经换列。这里量首列文字的**真实底边**，
    // 还够塞一格就把每列容量 +1 重排（最多 3 次），直到列底贴近屏幕底。
    let autofitUsed = {};
    let autofitBusy = false;
    let autofitTimer = null;
    function scheduleColumnAutofit(fs, text) {
        if (autofitTimer) return;
        autofitTimer = setTimeout(function () {
            autofitTimer = null;
            autofitVerticalColumns(fs, text);
        }, 160);
    }
    // 量当前已渲染文字的真实字步：取正文里第一个汉字文本节点，用 Range 逐字取矩形，
    // 相邻两字 top 差就是真实步进（竖排沿列轴向下）。这样连站点缩放/字体替换一起算进去，
    // 不再依赖「字号 + 字距」或离屏探针的推算。
    function measureRenderedStep(host) {
        try {
            const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, null);
            let node = null;
            while (walker.nextNode()) {
                const t = walker.currentNode;
                if (t.nodeValue && /[\u4e00-\u9fff]/.test(t.nodeValue)) { node = t; break; }
            }
            if (!node || node.nodeValue.length < 2) return 0;
            const range = document.createRange();
            const tops = [];
            const lim = Math.min(3, node.nodeValue.length);
            for (let i = 0; i < lim; i++) {
                range.setStart(node, i);
                range.setEnd(node, i + 1);
                const b = range.getBoundingClientRect();
                if (b && b.height > 0) tops.push({ top: b.top, h: b.height });
            }
            if (tops.length >= 2) {
                const d = (tops[tops.length - 1].top - tops[0].top) / (tops.length - 1);
                if (d > 1) return d;
            }
            if (tops.length === 1) return tops[0].h;
        } catch (e) { /* ignore */ }
        return 0;
    }

    function autofitVerticalColumns(fs, text) {
        if (!titleEl || autofitBusy) return;
        const vh = viewportHeight();
        if (!vh) return;
        const key = String(fs) + '|' + String(text || '').slice(0, 40);
        const used = autofitUsed[key] || 0;
        if (used >= 3) return;
        const host = (titleEl._etsColWrap && titleEl._etsColWrap.isConnected) ? titleEl._etsColWrap : titleEl;
        const realStep = measureRenderedStep(host);
        if (!(realStep > 1)) return;
        const avail = Math.max(1, vh - VERT_MARGIN_TOP - VERT_PAD_Y);
        // 屏高能装几格 —— 与 verticalColCapacity 的算式同源，只把估算步进换成实测步进
        const fit = Math.max(1, Math.floor(avail / realStep));
        const cur = Math.round(layoutDbg.perCol || 0);
        layoutDbg.realStep = Math.round(realStep * 10) / 10;
        layoutDbg.fit = fit;
        if (!cur || fit === cur) return;
        // 双向校正：算多了就少排一格（否则整段会被 CSS 挤出一列），算少了就多排一格
        let next = perColShrink + (cur - fit);
        if (next > 8) next = 8;
        if (next < -6) next = -6;
        if (next === perColShrink) return;
        perColShrink = next;
        autofitUsed[key] = used + 1;
        autofitBusy = true;
        requestAnimationFrame(function () {
            autofitBusy = false;
            if (!titleEl) return;
            lastLayoutKey = '';
            applyTitleStyle(true);
        });
    }

    // v11.9.0.4.2.30：常驻定时器耗时埋点（诊断用），定位哪个 interval 回调最重。
    // 记录每个回调的调用次数、累计耗时、单次峰值；结果随 __etsDebug() 导出。
    const timerStats = {};
    function timed(name, fn) {
        return function () {
            const t0 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
            try { return fn.apply(this, arguments); }
            finally {
                const t1 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
                const ms = t1 - t0;
                let s = timerStats[name];
                if (!s) s = timerStats[name] = { count: 0, totalMs: 0, maxMs: 0 };
                s.count++; s.totalMs += Math.round(ms * 10) / 10;
                if (ms > s.maxMs) s.maxMs = Math.round(ms * 10) / 10;
            }
        };
    }

    function verticalMaxCols(fs) {
        const vw = viewportWidth();
        if (!vw) return 1;
        const colW = Math.max(1, Math.round(fs) + Math.max(0, Number(config.columnGap) || 0));
        return Math.max(1, Math.floor((vw * 0.78 - 16) / colW));
    }

    // 当前应显示的「剧名 / 集数」，与 updateTitle 同一口径（纯函数，任何重绘时机都能取到最新文本）
    function currentParts() {
        const ep = detectState ? detectState.episode : '';
        const ti = detectState ? detectState.title : '';
        return { title: ti, episode: ep, subtitle: detectState ? detectState.subtitle : '' };
    }

    // v10.1.13：把最近一次竖排布局的真实数字摊到面板上，方便一眼定位偏差
    let layoutDbg = { fs: 0, vh: 0, step: 0, perCol: 0, cells: 0, cols: 0, heights: null, top: 0, fit: 0, cells0: 0, realStep: 0, need: 0 };
    // 最近一次「整块高度逼近/超出可用高度」的快照缓存：开 DevTools 挤压视口会复现不了，
    // 缓存把抖动态留在内存，事后在诊断出口回读，不受开控制台后视口变化覆盖。
    let lastOverflowSnap = null;

    let lastLayoutKey = '';
    let layoutElRef = null;
    // 标题位置钳制的 rAF 句柄：重复进入先取消上一个，避免自递归循环叠加、每帧重复读布局
    let clampRafId = null;
    // v6.8.72：竖向定位跟着真实盒子走 —— 高度一变（字体定稿、列数变化、切集重排）就重新贴底。
    // 之前靠「定时再量一次」，手机端首帧高度偏小时会漏掉，整块偏高、列底悬空。
    let roGuard = false;
    function watchTitleSize() {
        if (!titleEl || typeof ResizeObserver !== 'function') return;
        if (titleEl.__etsRO) return;
        try {
            const ro = new ResizeObserver(function () {
                if (roGuard || !titleEl || effectiveLayout() !== 'vertical') return;
                const h = titleEl.getBoundingClientRect().height || 0;
                if (!h || Math.abs(h - lastClampHeight) <= 1) return;
                lastClampHeight = h;
                roGuard = true;
                // 用 rAF 推迟到下一帧再定位，避免在 ResizeObserver 回调里同步改样式造成循环告警
                requestAnimationFrame(function () {
                    try { if (titleEl) clampVerticalTitleTop(currentTitleFs); } finally { roGuard = false; }
                });
            });
            ro.observe(titleEl);
            titleEl.__etsRO = ro;
        } catch (e) {}
    }

    let settleTimer = null;
    let lastClampHeight = 0;
    let lastClampFs = 0;

    // 首帧量高度时，内联字位（.evt-ep-digits）与字体度量可能还没定稿，
    // 高度会比最终值少一截（表现为整块位置偏高、列底悬空）。
    // 布局稳定后再量一次：高度变了就整套重排重定位，保证列底真的贴住屏幕底。
    // 首帧量高度时，内联字位（.evt-ep-digits）与字体度量可能还在逐帧定稿，
    // 高度会比最终值少一截（表现为整块位置偏高、列底悬空在播放条上方）。
    // 这里做一小段「稳定跟踪」：每 140ms 量一次，高度还在变就重新定位，直到连续一帧不再变化。
    function scheduleClampRecheck(fs, h) {
        lastClampHeight = h;
        lastClampFs = fs;
        if (settleTimer) return;
        let tries = 0;
        const tick = function () {
            if (!titleEl) { settleTimer = null; return; }
            const h2 = titleEl.getBoundingClientRect().height || 0;
            if (Math.abs(h2 - lastClampHeight) <= 2) { settleTimer = null; return; }
            lastClampHeight = h2;
            clampVerticalTitleTop(lastClampFs);
            if (++tries >= 12) { settleTimer = null; return; }
            settleTimer = setTimeout(tick, 140);
        };
        settleTimer = setTimeout(tick, 120);
    }
    let lastLayoutBase = '';
    let perColShrink = 0;   // 实测溢出后每列再少排几格
    let verifyGuard = false;

    function verticalLayoutBaseKey(fs, text) {
        return [Math.round(fs), viewportHeight(), viewportWidth(),
            Math.max(0, Number(config.columnGap) || 0),
            String(config.columns == null ? 'auto' : config.columns),
            config.compactEp === false ? 0 : 1,
            config.showSubtitle === false ? 0 : 1,
            config.centerRestCols === false ? 0 : 1,
            config.verticalDir === 'rl' ? 'rl' : 'lr',
            config.layout,
            effectiveLayout(text) === 'vertical' ? 'v' : 'h',
            text || ''].join('|');
    }

    // 标题重排（横排/竖排共用）：字号 / 屏高 / 屏宽 / 列间距 / 列数模式 / 文本任一变化都按新参数重新切列。
    // 竖排首列始终按「屏幕底部」满列切分，所以放大字号只会多折一列，不会把字顶出屏幕。
    function relayoutTitleIfNeeded(fs, text, title, episode) {
        if (!titleEl) return;
        // 标题元素被重建（首次挂载、全屏切宿主后重挂、配置重建）时，旧的布局指纹已经失效，
        // 必须清零重排，否则新元素会一直空着 —— 表现为「以前出现过、现在不显示的剧名」。
        if (layoutElRef !== titleEl) {
            layoutElRef = titleEl;
            lastLayoutKey = '';
            lastLayoutBase = '';
            perColShrink = 0;
        }
        const base = verticalLayoutBaseKey(fs, text);
        if (base !== lastLayoutBase) {
            lastLayoutBase = base;
            perColShrink = 0;
        }
        const key = base + '|' + perColShrink;
        if (key === lastLayoutKey) return;
        lastLayoutKey = key;
        currentTitleFs = fs;
        renderTitleParts(title, episode, fs);
        lastRenderedDomText = titleEl.textContent;
    }

    // 实测兜底：字格估算与真实字体度量有偏差时，整块仍可能高过可用高度；
    // 每列少排一格（最多 3 次）重排，保证列底停在屏幕底，绝不溢出。
    // 采集标题层真实 DOM 明细：各子节点高度/文本、各文本节点长度与矩形、直接量到的真实字步，
    // 供近满快照回读，定位整块高度被哪段撑高、实测字步为何采不到。
    function dumpOverlayDbg() {
        const out = { text: '', kids: [], nodes: [], realStep: 0 };
        try {
            out.text = String(titleEl.textContent || '').replace(/\s+/g, ' ').trim();
            const walk = (el, depth) => {
                if (depth > 3) return;
                Array.from(el.children).forEach((c, i) => {
                    const r = c.getBoundingClientRect();
                    out.kids.push({ d: depth, i, cls: String(c.className || ''), text: String(c.textContent || '').slice(0, 18), h: Math.round(r.height), w: Math.round(r.width), top: Math.round(r.top), left: Math.round(r.left) });
                    walk(c, depth + 1);
                });
            };
            walk(titleEl, 0);
            const walker = document.createTreeWalker(titleEl, NodeFilter.SHOW_TEXT);
            const range = document.createRange();
            let n, k = 0;
            while ((n = walker.nextNode()) && k < 14) {
                const v = n.nodeValue || '';
                if (!v.trim()) continue;
                let h = 0, top = 0;
                try { range.selectNode(n); const r = range.getBoundingClientRect(); h = Math.round(r.height); top = Math.round(r.top); } catch (e) {}
                out.nodes.push({ v: v.slice(0, 14), len: v.length, h, top });
                k++;
            }
            out.realStep = measureRenderedStep(titleEl);
        } catch (e) { out.err = String(e); }
        return out;
    }

    function verifyVerticalFit(fs) {
        if (!titleEl || verifyGuard) return;
        const vh = viewportHeight();
        if (!vh) return;
        const avail = vh - VERT_MARGIN_TOP - VERT_MARGIN_BOTTOM;
        const h = titleEl.getBoundingClientRect().height || 0;
        // 近满（≥92% 可用高度）就把当时布局快照存进缓存，供开控制台后回读抖动态
        if (h > avail * 0.92) {
            try {
                lastOverflowSnap = {
                    at: Date.now(), h: Math.round(h), avail: Math.round(avail),
                    ratio: Math.round(h / avail * 100) / 100, vh,
                    layout: Object.assign({}, layoutDbg),
                    title: detectState ? detectState.title : '',
                    episode: detectState ? detectState.episode : '',
                    subtitle: detectState ? detectState.subtitle : '',
                    dbg: dumpOverlayDbg()
                };
            } catch (e) {}
        }
        if (!h || h <= avail + 1) return;
        if (perColShrink >= 3) return;
        perColShrink += 1;
        verifyGuard = true;
        requestAnimationFrame(function () {
            verifyGuard = false;
            if (!titleEl) return;
            applyTitleStyle(true);
        });
    }

    // 竖排按实际字数估算高度并夹紧。
    // 规则：先保证整块不越过底端 VERT_MARGIN_BOTTOM；单列放不下就向上顶到 VERT_MARGIN_TOP，
    // 仍然放不下时由 CSS max-height 自动折列；折列后整块贴住顶部边距。
    // 竖排定位：不再估算高度，直接用真实渲染高度量；整块底边永远不越过屏幕底，
    // 折列后第一列从顶部边距开始一路排到屏幕底（而不是停在播放条上方）。
    function clampVerticalTitleTop(fs) {
        if (!titleEl || effectiveLayout() !== 'vertical') return;
        const vh = viewportHeight();
        if (!vh) return;
        const marginTop = VERT_MARGIN_TOP;
        const marginBottom = VERT_MARGIN_BOTTOM;

        const pp = posParams();
        const oy = pp.oy;
        const oyPx = pp.oyPx;
        // 贴底档：交给 CSS 的 bottom，由浏览器按真实高度贴住屏幕底；offsetYPx 仍可微调
        if (oy >= 85) {
            stableTitleTop = null;
            titleEl.style.top = 'auto';
            titleEl.style.bottom = (oyPx === 0 ? '0px' : (-oyPx) + 'px');
            titleEl.style.transform = 'none';
            titleEl.dataset.epTopClamped = '1';
            lastClampHeight = 0;
            return;
        }

        // v6.8.72：高度向上取整，避免小数高度四舍五入后整块底边越过屏幕底 1~2px
        const h = Math.max(1, Math.ceil(titleEl.getBoundingClientRect().height || 0));
        const avail = Math.max(40, vh - marginTop - marginBottom);
        let top = vh * oy / 100 + oyPx - h / 2;
        if (h >= avail) {
            // 整块已经和屏幕（扣掉顶部边距）一样高：第一列直接顶到上边距
            top = marginTop;
        } else if ((top < marginTop || h >= avail * 0.8) && oy >= 20 && oy < 85) {
            // v6.8.70：多列整块比「居中」位置还高时，一律以屏幕底部为准 —— 底边贴住屏幕底，
            // 上面留多少就多少，保证列底真正排到屏幕最后（不再悬在播放条上方）。
            top = vh - marginBottom - h;
            if (top < marginTop) top = marginTop;
        } else {
            const maxTop = vh - marginBottom - h;
            if (top > maxTop) top = maxTop;
            if (top < marginTop) top = marginTop;
        }

        // v6.8.14：位置滞后，像素级抖动不写回（英文竖排测高易晃）
        top = Math.round(top);
        if (stableTitleTop != null && Math.abs(top - stableTitleTop) < 3) {
            top = stableTitleTop;
        } else {
            stableTitleTop = top;
        }
        titleEl.style.top = top + 'px';
        titleEl.style.bottom = 'auto';
        titleEl.style.transform = 'none';
        titleEl.dataset.epTopClamped = '1';
        scheduleClampRecheck(fs, h);
    }

    // v11.9.0.4.2.103：水平偏移把标题整体推出参照框左/右边界（整块不可见）时，
    // 拉回边界内贴边；只兜底完全出界，正常范围内的微调不干预。
    function clampHorizontalInFrame() {
        if (!titleEl) return;
        const br = refBox();
        if (!br || !br.width) return;
        const r = titleEl.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const bl = br.left, brr = br.left + br.width;
        if (r.right <= bl) {
            titleEl.style.left = '5px';
            titleEl.style.right = 'auto';
            titleEl.style.marginLeft = '0px';
        } else if (r.left >= brr) {
            titleEl.style.right = '5px';
            titleEl.style.left = 'auto';
            titleEl.style.marginRight = '0px';
        }
    }

    function applyTitleStyle(forcePaint) {
        try {
            if (titleEl) {
                const _tt = (titleEl.textContent || '').trim();
                if (_tt) {
                    __etsLastTitleText = _tt;
                    __etsLastTitleHtml = titleEl.innerHTML || '';
                }
            }
        } catch (e) {}

        if (!titleEl) return;
        const theme = getTheme();
        const isFS = isStrictFullscreen();
        lastFsState = isFS;
        // 设置变更后刷新镜像（节流，避免与 sync 互相调用卡死）
        try {
            if (!__etsSyncingMirror) {
                const fs = getNativeFullscreenElement();
                if (fs && String(fs.tagName || '').toUpperCase() === 'IFRAME') {
                    if (!window.__etsMirrorHookTimer) {
                        window.__etsMirrorHookTimer = setTimeout(function () {
                            window.__etsMirrorHookTimer = null;
                            try { syncTitleIntoFullscreenIframe(); } catch (e) {}
                        }, 200);
                    }
                }
            }
        } catch (e) {}


        // v4.1 关键修复 3：可见性一次算清，直接写进 cssText。
        // 旧实现是 cssText 里先写 opacity:0，再靠两层 requestAnimationFrame 补成 1；
        // 而爱奇艺每 800ms 就重新执行一次 applyTitleStyle，浏览器后台节流 / rAF 未触发时
        // 元素就长期停在 opacity:0，表现同样是“全屏不显示”。
        // v4.2：overlayHasText 为 false（剧名和集数都没识别出来）时整块隐藏，
        // 而不是留一个只有背景没有字的空框挂着。
        const visible = isTitleVisibleNow(isFS);
        // 全屏时绝不吞掉点击，否则会盖住播放器控制条
        const interactive = !!visible && !isFS && config.touchMode;

        // v4.4 字号自适应：小屏按视口等比缩小；竖排再按最长行预估高度二次收缩，
        // 避免手机上 36px 竖排顶满整屏、或长剧名溢出到屏幕外看不见。
        // v4.9：抽成 computeTitleFontSize，集数另算一档字号
        // v6.8.70：文本与布局判定统一走「当前识别结果」，纯函数、不读上一帧 DOM，避免字号/文本滞后一拍
        const partsNow = currentParts();
        const textNow = displayText(partsNow.title, partsNow.episode);
        const isVertical = effectiveLayout(textNow) === 'vertical';
        const fs = computeTitleFontSize(isVertical, textNow);
        currentTitleFs = fs;
        // v6.8.70：字号一变就按新字号重新切列（首列按屏幕底部满列），放大字号只会多折列、不会溢出屏幕
        relayoutTitleIfNeeded(fs, textNow, partsNow.title, partsNow.episode);
        applyEpisodeFontSize();

        // v6.8.41：竖排单列可用高度：顶端 45px ～ 底端 0px（max-height: 100vh-45px）。
        // 单列（含固定单列）超出后由 max-height 自动折列；多列固定布局仍按字号保证 N 列。
        const fixedColsForCss = columnCountResolved();
        const verticalAutoWrap = !fixedColsForCss || fixedColsForCss === 1 || titleWrapFallback;
        const maxHeightCSS = isVertical
            ? (layoutColsMode ? 'none' : (verticalAutoWrap ? `calc(100% - ${VERT_MARGIN_TOP}px)` : 'none'))
            : 'none';

        const faded = shouldFadeNow();
        lastFaded = faded;
        const paintOpacity = !visible ? 0 : (faded ? 0.28 : 1);
        // 兜底：入场动画遗留内联 opacity:0（后台节流、rAF 未回补）时，下一轮重绘先纠正，避免标题永久透明
        try {
            if (titleEl.style.opacity === '0' && visible) {
                titleEl.style.setProperty('opacity', String(paintOpacity || 1), 'important');
            }
        } catch (e) {}

        // v6.8.14：样式指纹，无实质变化时不重写 cssText（避免英文竖排闪/抖）
        const textLen = verticalCellCount(textNow);
        const latinMode = isMostlyLatinTitle(textNow);
        // v11.7.3.0.0：定位参数按「当前是否全屏 + 非全屏单独设置」取；指纹里放生效值，改窗口档也会立刻重绘
        // v11.9.0.4.2.84：再按当前排版（竖/横）取对应垂直位置档
        const pp = posParams(isFS, isVertical);
        const styleKey = [
            visible ? 1 : 0, paintOpacity, isFS ? 1 : 0, isVertical ? 1 : 0,
            fs, textLen, fixedColsForCss || 0, titleWrapFallback ? 1 : 0, layoutColsMode ? 1 : 0,
            config.position, config.theme, config.color, config.fontWeight,
            config.rainbowText ? 1 : 0, config.rainbowStyle || '',
            pp.oy, pp.oyPx, pp.oxPx, pp.win ? 1 : 0, config.bgOpacity,
            latinMode ? 1 : 0, config.orientation || '',
            // v11.1.0.0.0：参照框变了（窗口/全屏切换、播放器尺寸变化）必须重排，否则整块还按旧框算
            refBox().fs ? 1 : 0, refLeft(), refTop(), viewportWidth(), viewportHeight(),
        ].join('|');
        if (!forcePaint && styleKey === stableStyleKey && titleEl.dataset.epTopClamped === '1' && !latinMode) {
            try { ensureBoxFrame(); } catch (e) { /* ignore */ }
            // 宿主已变（进/出全屏）时不能跳过，否则剧名停在旧层不可见
            try {
                const hostNow = titleEl.parentElement;
                const fsNow = getNativeFullscreenElement();
                const hostOk = hostNow && (
                    hostNow === fsNow ||
                    (hostNow.classList && (hostNow.classList.contains('dplayer-fulled') || hostNow.classList.contains('dplayer')))
                );
                if (fsNow && hostNow !== fsNow) {
                    // need full repaint path
                } else {
                    // 列盒可能刚被 renderTitleParts 重建，需补回列背景（避免跳过整段 cssText 后黑条/无底）
                    try {
                        if (layoutColsMode && Number(config.bgOpacity) > 0) {
                            const theme0 = THEMES[config.theme] || THEMES.default;
                            const isGrad0 = config.theme !== 'default' && config.theme !== 'minimal';
                            const bg0 = isGrad0
                                ? `linear-gradient(${isVertical ? 'to bottom' : 'to right'}, ${theme0.bgFrom}${config.bgOpacity}) 0%, ${theme0.bgTo}${config.bgOpacity * 0.5}) 100%)`
                                : `${theme0.bgFrom}${config.bgOpacity})`;
                            const pos0 = config.position === 'right' ? 'right' : config.position === 'center' ? 'center' : 'left';
                            applyColumnBackgrounds(true, isVertical, bg0, !!config.rainbowText, pos0);
                        }
                    } catch (e) {}
                    if (isVertical) clampVerticalTitleTop(fs);
                    return;
                }
            } catch (e) {
                if (isVertical) clampVerticalTitleTop(fs);
                return;
            }
        }
        // 拉丁标题模式切换时重置稳定点，允许一次到位
        if (latinMode !== lastLatinMode) {
            stableTitleTop = null;
            stableTitleFs = 0;
            lastLatinMode = latinMode;
            // v6.8.33：仅重置稳定态，不做强制压透明度（避免异常时标题一直半透明/不显示）
        }
        stableStyleKey = styleKey;

        const isGradient = config.theme !== 'default' && config.theme !== 'minimal';
        let bgStyle;
        if (isGradient) {
            bgStyle = `linear-gradient(${isVertical ? 'to bottom' : 'to right'}, ${theme.bgFrom}${config.bgOpacity}) 0%, ${theme.bgTo}${config.bgOpacity * 0.5}) 100%)`;
        } else {
            bgStyle = `${theme.bgFrom}${config.bgOpacity})`;
        }
        const rainbowOn = !!config.rainbowText;
        // 双列/多列：背景下沉到各 .evt-col，外层透明，避免列间距被整盒不透明底连成深色黑条
        const colsBgSink = !!layoutColsMode && Number(config.bgOpacity) > 0;
        // 炫彩不再走 background-clip；背景始终用主题药丸（多列下沉时外层透明）
        const rainbowBgCSS = colsBgSink
            ? 'background: transparent !important;'
            : `background: ${bgStyle} !important;`;
        // 炫彩开启时先写配色表当前色，ticker 会持续刷新；关闭时用用户文字颜色
        const rainbowNowColor = rainbowOn ? rainbowColorAt(0) : (config.color || '#ffffff');
        const rainbowFgCSS = `color: ${rainbowNowColor} !important; -webkit-text-fill-color: ${rainbowNowColor} !important;`;
        const rainbowShadowCSS = rainbowOn
            ? 'text-shadow: 0 0 2px rgba(0,0,0,0.75), 0 1px 3px rgba(0,0,0,0.55) !important; filter: none !important;'
            : `text-shadow: ${theme.textShadow} !important; filter: none !important;`;
        if (rainbowOn) ensureRainbowTicker(); else stopRainbowTicker();

        const safeLeft = 'env(safe-area-inset-left, 0px)';
        const safeRight = 'env(safe-area-inset-right, 0px)';
        const safeTop = 'env(safe-area-inset-top, 0px)';
        const safeBottom = 'env(safe-area-inset-bottom, 0px)';

        // 横排：按位置（左/中/右）对齐；贴底时改用 bottom 锚定。
        // v6.7.7：百分比 0–100 + 像素偏移 offsetYPx（正数下移）。
        // v6.7.8：水平像素偏移 offsetXPx（正数右移）。
        // v6.7.9：横排支持靠边（left/right），不再只能居中。
        const oy = pp.oy;
        const oyPx = pp.oyPx;
        const oxPx = pp.oxPx;
        const pos = config.position === 'right' ? 'right'
            : config.position === 'center' ? 'center' : 'left';
        let extraCSS = '';
        if (!isVertical) {
            // v6.8.2 / v6.8.30：横排折行；非中文按词换行，不拆单词
            // v6.8.70：竖排被自动判定转横排（拉丁标题 / 长数字串 / 阿拉伯文 / 韩日长标题等）
            const autoH = (config.layout === 'vertical');
            const nearBottom = oy >= 78 || autoH;
            let hAlign;
            if (pos === 'left') {
                hAlign = `left: calc(${safeLeft} + ${5 + oxPx}px) !important;
                right: auto !important;
                transform: none !important;
                text-align: left !important;`;
            } else if (pos === 'right') {
                hAlign = `right: calc(${safeRight} + ${5 - oxPx}px) !important;
                left: auto !important;
                transform: none !important;
                text-align: right !important;`;
            } else {
                hAlign = `left: calc(50% + ${oxPx}px) !important;
                right: auto !important;
                transform: translateX(-50%) !important;
                text-align: center !important;`;
            }
            // v6.8.70：自动转横排不再按下移到画面中部，直接落屏幕底部左下 / 右下角（居中则底部居中）；
            // 显式横排（layout=horizontal）仍按 offsetY 百分比定位，行为不变。
            const oyPxH = oyPx + 10;
            let vAlign;
            if (autoH) {
                // v10.0.10：以屏幕底为准（不避让播放条），底距 14px→6px
                const bottomPx = Math.max(0, 6 - oyPx);
                vAlign = `top: auto !important;
                bottom: calc(${safeBottom} + ${bottomPx}px) !important;`;
            } else {
                vAlign = nearBottom
                    ? `top: auto !important;
                bottom: calc(${Math.max(0, 100 - oy)}% + ${safeBottom} + ${-oyPxH}px) !important;`
                    : `top: calc(${oy}% + ${safeTop} + ${oyPxH}px) !important;
                bottom: auto !important;`;
            }
            // v6.8.6：靠左/靠右横排收窄最大宽度，避免横条伸到画面中部挡住字幕；居中仍可用较宽区域
            const hMaxW = (pos === 'left' || pos === 'right')
                ? 'min(36%, 340px)'
                : 'min(72%, 560px)';
            extraCSS = `
                ${hAlign}
                ${vAlign}
                white-space: pre-wrap !important;
                width: auto !important;
                box-sizing: border-box !important;
                max-width: ${hMaxW} !important;
                padding: 8px 16px !important;
                letter-spacing: 2px !important;
                margin-left: 0 !important;
                margin-right: 0 !important;
                overflow: visible !important;
                text-overflow: clip !important;
                word-break: keep-all !important;
                overflow-wrap: break-word !important;
                hyphens: none !important;
                max-height: none !important;
            `;
        }

        // v6.8.35：YouTube 降低叠层，避免盖住官方 CC（.ytp-caption-window-container）
        // v10.0.10：但要压在播放条上——YouTube 页面控制条 z-index≈60，原来 45 会被压住；
        // 全屏 90→95 同样抬到控制条之上，仍低于脚本抬到 100 的官方 CC，不挡字幕。
        const isYt = /youtube\.com$|youtu\.be$/i.test(location.hostname);
        const baseZ = isYt
            ? (isFS ? 95 : 65)
            : (isFS ? 2147483647 : 99998);

        // 竖排：左/右贴边，居中则水平居中；高位置用 bottom 锚定。
        // v6.7.8：竖排也吃 offsetXPx。
        // v11.9.0.4.2.83：横排位置/偏移由上方 extraCSS（hAlign+vAlign）完整承担，此处不再写死 left:50%，
        // 避免与 left/right 靠边及 oxPx/oyPx 互相覆盖；竖排/横排均吃百分比位置与像素偏移。
        let sidePin;
        if (isVertical && layoutColsMode) {
            // 左右两端分列：容器撑满播放器宽度，剧名列贴左、集数/小标题列贴右，不再钉单侧
            sidePin = `left: 0 !important; right: 0 !important; width: auto !important; margin: 0 !important; transform: none !important;`;
        } else if (isVertical) {
            const nearBottom = oy >= 85;
            if (pos === 'center') {
                if (nearBottom) {
                    sidePin = `left: calc(50% + ${oxPx}px) !important;
            right: auto !important;
            top: auto !important;
            bottom: ${-oyPx}px !important;
            transform: translateX(-50%) !important;`;
                } else {
                    sidePin = `left: calc(50% + ${oxPx}px) !important;
            right: auto !important;
            top: calc(${oy}% + ${oyPx}px) !important;
            bottom: auto !important;
            transform: translate(-50%, -50%) !important;`;
                }
            } else if (pos === 'right') {
                const sideMargin = `calc(${safeRight} + ${-oxPx}px)`;
                if (nearBottom) {
                    sidePin = `right: 0 !important;
            left: auto !important;
            top: auto !important;
            bottom: ${-oyPx}px !important;
            transform: none !important;
            margin-right: ${sideMargin};`;
                } else {
                    sidePin = `right: 0 !important;
            left: auto !important;
            top: calc(${oy}% + ${oyPx}px) !important;
            bottom: auto !important;
            transform: translateY(-50%) !important;
            margin-right: ${sideMargin};`;
                }
            } else {
                const sideMargin = `calc(${safeLeft} + ${oxPx}px)`;
                if (nearBottom) {
                    sidePin = `left: 0 !important;
            right: auto !important;
            top: auto !important;
            bottom: ${-oyPx}px !important;
            transform: none !important;
            margin-left: ${sideMargin};`;
                } else {
                    sidePin = `left: 0 !important;
            right: auto !important;
            top: calc(${oy}% + ${oyPx}px) !important;
            bottom: auto !important;
            transform: translateY(-50%) !important;
            margin-left: ${sideMargin};`;
                }
            }
        } else {
            // 横排：定位交给 extraCSS，这里不抢 left/right/transform
            sidePin = '';
        }

        titleEl.style.cssText = `
            position: absolute !important;
            ${sidePin}
            width: ${(isVertical && layoutColsMode) ? 'auto' : (isVertical ? 'fit-content' : 'auto')};
            box-sizing: border-box !important;
            max-width: ${(isVertical && layoutColsMode) ? '100%' : (isVertical ? '78%' : ((pos === 'left' || pos === 'right') ? 'min(36%, 340px)' : 'min(72%, 560px)'))};
            writing-mode: ${isVertical ? (config.verticalDir === 'rl' ? 'vertical-rl' : 'vertical-lr') : 'horizontal-tb'} !important;
            text-orientation: upright !important; /* 文字数字默认直立；仅 .evt-sym 在关闭竖立时用 mixed */
            font-size: ${fs}px !important;
            line-height: ${isVertical ? fs + (Number(config.columnGap) || 0) : Math.round(fs * 1.35)}px;
            font-weight: ${config.fontWeight} !important;
            ${rainbowFgCSS}
            ${rainbowBgCSS}
            padding: ${colsBgSink ? '0' : (isVertical ? '20px 8px 4px' : '8px 16px')} !important;
            border-radius: ${!isVertical
                ? '10px'
                : (pos === 'center' ? '12px' : (pos === 'left' ? '0 12px 12px 0' : '12px 0 0 12px'))} !important;
            pointer-events: ${interactive ? 'auto' : 'none'};
            caret-color: transparent !important;
            -webkit-user-select: none !important;
            user-select: none !important;
            outline: none !important;
            cursor: default !important;
            z-index: ${baseZ} !important;
            letter-spacing: ${isVertical ? (latinMode ? 4 : 6) : 2}px;
            ${isVertical && latinMode ? `min-width: ${fs + 10}px;` : ''}
            white-space: ${isVertical ? (verticalAutoWrap ? 'pre-wrap' : 'pre') : 'pre-wrap'}; /* 自动/单列允许自动折列；固定多列用 pre */
            ${isVertical ? (latinMode ? 'overflow-wrap: break-word; word-break: keep-all; line-break: strict;' : 'overflow-wrap: anywhere; word-break: normal; line-break: normal;') : ''} /* v6.8.30：拉丁不拆词 */
            ${rainbowShadowCSS}
            font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
            transition: opacity 0.4s ease; /* v6.8.33：仅透明度过渡，避免 writing-mode 动画导致不显示 */
            display: ${visible ? (layoutColsMode ? 'flex' : 'block') : 'none'};
            ${layoutColsMode ? `flex-direction:column !important; align-items:flex-end !important; gap:${Math.max(0, Number(config.columnGap) || 0)}px !important;` : ''}
            opacity: ${paintOpacity};
            max-height: ${maxHeightCSS};
            overflow: visible;
            ${extraCSS}
        `;

        // 双列/多列：把背景/内边距/圆角落到每列，外层只做定位容器（避免加深透明度后列间出现连片黑条）
        try {
            if (typeof applyColumnBackgrounds === 'function') applyColumnBackgrounds(colsBgSink, isVertical, bgStyle, rainbowOn, pos);
        } catch (e) {}

        // 全屏时 overlay 必须待在 fullscreenElement 内部（top layer），
        // 退出全屏再自动搬回 body —— 旧版钉死在 body 是本次 bug 的根因。
        // 爱奇艺等站频繁重写 cssText 后，立刻按已有列盒复对齐
        if (layoutColsMode && titleEl && titleEl._etsColEls && titleEl._etsColEls.length >= 2) {
            try { alignVerticalColumnsBottom(titleEl, titleEl._etsColEls); } catch (e) {}
        }
        mountOverlays();
        // YouTube 官方 CC：抬高字幕窗，避免被本脚本标题挡住（本脚本不做黑边裁切）
        try {
            if (isYt) {
                document.querySelectorAll('.ytp-caption-window-container, .caption-window, .ytp-caption-window').forEach((el) => {
                    el.style.setProperty('z-index', '100', 'important');
                    el.style.setProperty('pointer-events', 'none', 'important');
                });
            }
        } catch (e) {}

        // 标题层始终 absolute 贴在「参照框」#evt-box-frame 里：
        // 站点宿主的 transform 不再影响定位，也不会在 fixed/absolute 之间来回切。
        titleEl.style.position = 'absolute';

        if (isVertical) {
            clampVerticalTitleTop(fs);
            // v6.8.70：实测高度兜底 —— 字格估算与真实字体度量有偏差时少排一格重切，绝不让字溢出屏幕底
            verifyVerticalFit(fs);
        } else {
            delete titleEl.dataset.epTopClamped;
            fitHorizontalTitle(fs);
        }
        // v11.9.0.4.2.103：水平偏移把标题整体推出参照框左/右边界（完全不可见）时拉回边界内
        clampHorizontalInFrame();
        // v6.8.72：盒子高度后续再变（字体/列数定稿）时也要重新贴底
        watchTitleSize();
    }

    // v6.8.51：横排到行数上限后不再往下堆行，逐步（每次 1px，最低 10px）缩小字号，
    // 直到整条标题（含集数）完整落在视口内，不再被裁掉或压到播放条以外。
    function fitHorizontalTitle(fs) {
        if (!titleEl) return;
        const vh = viewportHeight();
        if (!vh) return;
        const oy = posParams(undefined, false).oy; // 横排专用垂直位置
        // v6.8.70：自动转横排是贴屏幕底部放的，文字往上长 —— 溢出方向按「顶部」判断
        const nearBottom = oy >= 78 || config.layout === 'vertical';
        const base = Math.round(fs);
        let cur = base;
        const minFs = 10;
        for (let i = 0; i < 80; i++) {
            const r = titleEl.getBoundingClientRect();
            if (!r.height) break;
            const overBottom = !nearBottom && r.bottom > refTop() + vh - 4;
            const overTop = nearBottom && r.top < refTop() + 4;
            if ((!overBottom && !overTop) || cur <= minFs) break;
            cur -= 1;
            titleEl.style.setProperty('font-size', cur + 'px', 'important');
            titleEl.style.setProperty('line-height', Math.round(cur * 1.35) + 'px', 'important');
        }
        if (cur !== base) {
            currentTitleFs = cur;
            applyEpisodeFontSize();
        }
    }

    function playEntranceAnimation() {
        if (!titleEl) return;
        // 后台标签 requestAnimationFrame 会被节流/丢弃：此时不播动画，避免把透明度置 0 后回补不上、标题永久透明
        if (typeof document !== 'undefined' && document.hidden) return;
        // 瞬时标记：既方便外部样式钩子，也让自动化测试能稳定断言动画确实重播过
        titleEl.dataset.epFlash = '1';
        setTimeout(() => { if (titleEl) delete titleEl.dataset.epFlash; }, 700);
        titleEl.style.transition = 'none';
        titleEl.style.opacity = '0';
        const posAnim = config.position === 'right' ? 'right'
            : config.position === 'center' ? 'center' : 'left';
        const slide = posAnim === 'right' ? '20px' : posAnim === 'left' ? '-20px' : '0px';
        const oyAnim = posParams(undefined, !(config && config.layout === 'horizontal')).oy;
        const nearBottomAnim = oyAnim >= 85;
        // 根据最终定位还原动画结束时的 transform，避免把贴边/居中位置拉偏
        let endTransform = 'none';
        if (config.layout === 'vertical') {
            const topClamped = titleEl.dataset.epTopClamped === '1';
            if (posAnim === 'center') {
                endTransform = (topClamped || nearBottomAnim) ? 'translateX(-50%)' : 'translate(-50%, -50%)';
            } else {
                endTransform = (topClamped || nearBottomAnim) ? 'none' : 'translateY(-50%)';
            }
        } else {
            // 横排：居中才有 translateX(-50%)，靠边为 none
            endTransform = posAnim === 'center' ? 'translateX(-50%)' : 'none';
        }
        const startExtra = posAnim === 'center'
            ? (config.layout === 'vertical' ? ' translateY(12px)' : ' translateY(12px)')
            : ` translateX(${slide})`;
        titleEl.style.transform = endTransform === 'none'
            ? `translateX(${slide})`
            : `${endTransform}${startExtra}`;
        // 回补到可见态；动画期间若被判定为应隐藏（仅全屏等），不强行抬起
        const restoreEntrance = () => {
            if (!titleEl) return;
            if (typeof isTitleVisibleNow === 'function' && !isTitleVisibleNow()) return;
            titleEl.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            titleEl.style.opacity = '1';
            titleEl.style.transform = endTransform;
        };
        requestAnimationFrame(() => requestAnimationFrame(restoreEntrance));
        // 兜底：rAF 被节流/取消时，超时也强制回到可见态，避免卡在 opacity:0
        setTimeout(restoreEntrance, 450);
    }

    // ============ 剧集信息识别（v4.6：按真实 DOM 重写） ============
    // v4.6 用无头浏览器抓了爱奇艺真实播放页，结论推翻了过去几轮的假设：
    //   1) 爱奇艺类名是 CSS Module 哈希（webHead_title__Sm9Li / superAlbumEpisodes_contentWrapper__WnANS），
    //      之前写的 .widget-title-line h1 之类根本不存在，class 子串选择器还因大小写全部失配；
    //   2) 集数不只在 document.title，播放器上方 .webHead_title 里写着「夏日的星星 第2期 素人夫妻…」，
    //      这一处更新最及时，且综艺是「期」不是「集」；
    //   3) 期数可能是 8 位日期号（第20240303期），旧正则 \d{1,4} 直接失配 → 这就是「识别不到集数」的主因；
    //   4) 页面上有热搜榜 1-6、红包倒计时 00/29/58 这类「看着像选集」的数字列表，必须避开。
    const SITE_TITLE_SELECTORS = {
        iqiyi: [
            // 简介区作品名节点（如「王牌对王牌第7季」）优先于播放器标题栏与选集列表
            '[class*="meta_titleTextBlock" i]', '[class*="titleTextBlock" i]',
            '[class*="webHead_title" i]',
            '[class*="video-title" i]', '[class*="title" i] h1', 'h1',
        ],
        // 爱奇艺国际站 iq.com：.intl-play-title（剧名+Episode N），document.title 含 Episode N – iQIYI | iQ.com
        iq: [
            '.intl-play-title', '[class*="intl-play-title" i]',
            '[class*="play-title" i]', '[class*="PlayTitle" i]',
            '[class*="album-title" i]', '[class*="AlbumTitle" i]',
            '[class*="video-title" i]', '[class*="main-title" i]',
            '[class*="title" i] h1', 'h1',
        ],
        qq: [
            // 右侧简介标题区才是作品名：<div class="intro-title" title="2026腾讯视频星光大赏"
            // data-mvp-identifier="intro">，播放器上方 .player-play-title 写的是当期小标题
            // （「星光大赏（上）：《兰香》剧组合唱…」），旧选择器一条都命不中 .intro-title。
            'div[class*="intro-title" i][title]', '[data-mvp-identifier="intro"]',
            '[class*="video-detail-intro" i] [class*="intro-title" i]',
            'a[href*="/x/cover/"]',
            '.player-play-title', '[class*="player-play-title" i]', '[class*="play-title" i]',
            '[class*="title_text" i]', '[class*="title-label" i] h2',
            '[class*="title" i] h1', '[class*="title" i] h2', 'h1',
        ],
        youku: ['[class*="new-title-name" i]', 'div.new-title-name', 'div.title', '[class*="title-doc" i] h1', '[class*="video-title" i] h1', '[class*="title" i] h1', 'h1'],
        bilibili: [
            '[class*="mediaTitle" i]', '[class*="mediainfo_mediaTitle" i]',
            '.mediainfo_mediaTitle', '.media-title',
            '#viewbox_report h1', '.video-title', '.v-title', '.tit',
            '[class*="video-title" i]', '[class*="title" i] h1', 'h1',
        ],
        mgtv: ['[class*="info-title" i] h1', '[class*="title" i] h1', 'h1'],
        youtube: [
            'h1.ytd-watch-metadata yt-formatted-string',
            'ytd-watch-metadata h1 yt-formatted-string',
            '#title h1 yt-formatted-string',
            'ytd-watch-metadata h1',
            'h1.ytd-video-primary-info-renderer',
            'yt-formatted-string.ytd-watch-metadata',
            '#above-the-fold #title h1',
            '#title h1',
            'h1.slim-video-information-title',
            '.slim-video-information-title',
            '[class*="slim-video-information-title" i]',
            'h1 yt-formatted-string',
            'h1',
        ],
        // OnDemandChina：真实剧名在 FullScreen__Episode__title / EpisodeDetail__title（「剧名 - 第N集」），
        // 页面另有无障碍 h1「观看剧集」和错误的 JSON-LD name=「第N集」，通用选择器会先命中占位文案导致只剩集数。
        ondemandchina: [
            'h1.FullScreen__Episode__title', 'h2.EpisodeDetail__title',
            '[class*="FullScreen__Episode__title" i]', '[class*="EpisodeDetail__title" i]',
            '[class*="Episode__title" i]', '[class*="ProgramDetail" i] h1', '[class*="ProgramDetail" i] h2',
            '[class*="titleAndMeta" i] h1', '[class*="titleAndMeta" i] h2',
            'h1:not(.screen-reader-text)', 'h2:not(.screen-reader-text)',
        ],
        // 酷播 kubb.tv / m.kubb.tv：播放器标题区 .player-title / .player-title-bar（「多喜一家人01」），
        // document.title 形如「多喜一家人-01-免费在线观看-酷播」；真实剧名在 h4 剧名节点 / JSON-LD。
        // 注意：.title-text 是「开通VIP会员，享九大特权」这类会员推广按钮，不能当剧名候选。
        kubb: [
            '.player-title', '.player-title-bar',
            '[class*="player-title" i]', '[class*="player-title-bar" i]',
            'h4.d-inline', 'h4[class*="title"]', 'h2[class*="title"]',
            '[class*="video-title" i]', 'h1',
        ],
        // 华人直播 huaren.live：播内剧名在 a.player-title-link，标题区 h2.flex；推荐位 a.time-title 是噪声，不选。
        huaren: [
            'a.player-title-link', '.player-title-link',
            'h2.flex', 'h2[class*="items-center"]',
            '[class*="player-title" i]', '[class*="video-title" i]', 'h1',
        ],
        // WeTV（wetv.vip / wetv.com）：侧栏剧名节点 .play-sidebar__title 是干净作品名
        //（同 class 另一个节点是「剧名+第N集」，靠集号拆分归一）；播放器上方 h1.title--main
        // 只有「第03集」、.play-info__title 是「分享」按钮，都不是剧名候选。
        wetv: [
            'div.play-sidebar__title', '[class*="play-sidebar__title" i]',
            '[class*="play-sidebar" i] [class*="title" i]',
        ],
        // 央视频 www.yangshipin.cn：播放器信息条 .video-main-l-title 是干净剧名（「主角」），
        // 下方 .title.overflow-1 同值；标签标题只是站点口号「央视频 - 有品质的视频社交媒体」，
        // 左侧导航「推荐/电视/赛事…」和分集提要列表都是噪声，不能当剧名。
        yangshipin: [
            '.video-main-l-title', '[class*="video-main-l-title" i]',
            'div.title.overflow-1', '[class*="video-main-l" i] [class*="title" i]',
        ],
        // 搜狐视频 film.sohu.com / tv.sohu.com：播放器顶部剧名节点 .player-top-info-name 是干净作品名，
        // 备选 .player-top 信息条；标签标题带「电影-高清在线观看-搜狐视频会员」尾巴，不靠它取剧名。
        sohu: [
            '.player-top-info-name', '[class*="player-top-info-name" i]',
            '[class*="player-top-info" i] [class*="name" i]',
            '[class*="player-top" i] h2', '[class*="player-top" i] h3',
            '[class*="player-top" i]',
            '[class*="video-title" i]', '[class*="title" i] h2', 'h2', 'h3', 'h1',
        ],
        // 乐视视频 www.le.com：播放器内剧名在 div.juji_bar.j_jujiName（「盗墓笔记」），
        // 备选 div.hv_topbar（「循环恋爱中 01」，带集号）；h2 板块名（热映大片/为你推荐/猜你喜欢）由 CARD_JUNK_RE 过滤。
        letv: [
            'div.juji_bar.j_jujiName', '[class*="juji_bar" i]',
            '[class*="jujiName" i]', 'div.hv_topbar',
            '[class*="video-title" i]', 'h1', 'h2',
        ],
        // PPTV v.pptv.com：右侧简介标题 div.aside-detail-title 是干净剧名（可能带「每周六更新」尾词），
        // h1 同值；标签标题尾巴「_电视剧_高清在线观看-PP视频-原PPTV聚力视频」由站点尾巴清洗剥离。
        pptv: [
            'div.aside-detail-title', '[class*="aside-detail-title" i]',
            '[class*="video-title" i]', 'h1', 'h2',
        ],
        // v6.0 全站通用：未知站点没有专属选择器，用一组“播放页常见”的宽泛选择器兜底。
        // 误伤由 isJunkSource / cleanTitle 的噪音过滤收住；完全识别不到就整块隐藏，不留空框。
                // 唐人街影院
        trvod: [
            'span.hl-infos-title', '.hl-infos-title', 'span.hl-mob-name', '.hl-mob-name',
            'li.hl-vod-name h2', '.hl-vod-name h2', '.hl-full-title', '.hl-player-title', '.hl-ma-title',
            'h1', 'h2',
        ],
        vs630: [
            'a.re-main-title-text', '.re-main-title-text', '.media-heading a', '.media-heading', 'h1', 'h2',
        ],
        guotaijiu: [
            '.player-tips-title', '.player-tips-title.text-row-2', '.breadcrumb a[itemprop="item"]', 'h1', 'h2',
        ],
        olevod: [
            '[class*="video-title" i]', '[class*="play-title" i]', '[class*="vod-title" i]', 'h1', 'h2',
        ],
        nbyy: [
            'h1', '[class*="video-title" i]', '[class*="play-title" i]', '[class*="detail-title" i]', 'h2',
        ],
        plex: [
            'h1[data-testid="metadata-title"]', '[data-testid="metadata-title"]',
            'h2[data-testid="metadata-subtitle"]', '[data-testid="player-title"]',
            '[class*="Player-title" i]', '[class*="MetadataTitle" i]', 'h1', 'h2',
        ],
generic: [
            // MacCMS / 海螺等常见播放页标题
            '.MacPlayer .title', '#play_title', '.player-title-bar', '.hl-player-title',
            '.hl-ma-title', '.myui-player__title', '.stui-player__title',
            'span.hl-infos-title', '.hl-infos-title', 'span.hl-mob-name', '.hl-mob-name',
            'a.re-main-title-text', '.re-main-title-text', '.player-tips-title',
            'h1[data-testid="metadata-title"]', '[data-testid="metadata-title"]',
            '[class*="player__title" i]', '[class*="player-title" i]',
            // 通用
            '[itemprop="name"]', '[class*="video-main-l-title" i]',
            '[class*="video-title" i]', '[class*="videotitle" i]',
            '[class*="media-title" i]', '[class*="movie-title" i]',
            '[class*="ProgramDetail" i] h2', '.ProgramDetail__titleAndMeta h2',
            '.video-title', '.player-title', '.title h1', '[class*="title" i] h1',
            'h1', '[class*="title" i] h2',
        ],
    };

    function pickSiteKey() {
        const h = location.hostname;
        if (/iqiyi\.com/.test(h)) return 'iqiyi';
        if (/(^|\.)iq\.com$/i.test(h)) return 'iq';
        if (/(^|\.)wetv\.(vip|com)$/i.test(h)) return 'wetv';
        if (/(^|\.)yangshipin\.cn$/i.test(h)) return 'yangshipin';
        if (/v\.qq\.com/.test(h)) return 'qq';
        if (/youku\.com/.test(h)) return 'youku';
        if (/bilibili\.com/.test(h)) return 'bilibili';
        if (/mgtv\.com/.test(h)) return 'mgtv';
        if (/(^|\.)youtube\.com$|(^|\.)youtu\.be$/.test(h)) return 'youtube';
        if (/ondemandchina\.com$/i.test(h)) return 'ondemandchina';
        if (/(^|\.)kubb\.tv$/i.test(h)) return 'kubb';
        if (/huaren\.live$/i.test(h)) return 'huaren';
        if (/sohu\.com$/i.test(h)) return 'sohu';
        if (/le\.com$/i.test(h)) return 'letv';
        if (/pptv\.com$/i.test(h)) return 'pptv';
        if (/(^|\.)trvod\.com$/i.test(h)) return 'trvod';
        if (/(^|\.)vs630\.com$/i.test(h)) return 'vs630';
        if (/(^|\.)guotaijiu\.shop$/i.test(h)) return 'guotaijiu';
        if (/(^|\.)olevod\.com$/i.test(h)) return 'olevod';
        if (/(^|\.)nbyy\.cc$/i.test(h)) return 'nbyy';
        if (/(^|\.)plex\.tv$/i.test(h)) return 'plex';
        return 'generic';
    }

    // 站点名尾巴 / 段内噪音 / 整段元信息
    const SITE_TAIL_RE = /[-—|_]\s*[^-—|_]{0,28}(爱奇艺|iqiyi|腾讯视频|v\.qq|优酷|youku|哔哩哔哩|bilibili|bili|芒果\s*TV|mgtv|搜狐视频|乐视|PP视频|PPTV|聚力视频|pptv|YouTube|Netflix|NETFLIX|Anime-Complete|HDOfficial|OnDemandChina|ODC影视|爱壹帆|iyf\.tv|酷播|kubb\.tv|唐人街影院|trvod|chinatownfilm|szctv|iQIYI|iQ\.com|iq\.com|WeTV|wetv\.(?:vip|com)|央视频|央视网|VS影视|vs630|大地影院|欧乐影院|olevod|泥巴影院|nbyy|Plex|plex\.tv)[^-—|_]{0,24}$/i;
    const NOISE_WORDS = /(在线观看|全网上线|热播中|完整版|高清版?|超清|蓝光|独播|独家|免费观看|预告片?|花絮|片花|4K|HDR|VIP|会员|Anime-Complete|HDOfficial|VersionWatch\s*Online|Watch\s*Online|Full\s*Episode|更多信息|查看详情|查看更多|更多简介|简介详情)/gi;
    // 详情按钮类噪声：iq.com 标题区会把「更多信息 / 查看详情」按钮文字一并拼进 textContent。
    // 中文词不能加 \b（中文与空格之间无 \w/\W 边界，\b 会让整段失配），直接按词面全局剥离。
    const INFO_BTN_RE = /(更多信息|查看详情|查看更多|更多简介|简介详情|详情简介|more\s+info|more\s+details|see\s+more|view\s+more)/gi;
    const NOISE_SEG_EXACT = /^(央视频|央视网|爱奇艺|iqiyi|腾讯视频|v\.qq|优酷|youku|哔哩哔哩|bilibili|bili|芒果\s*tv|mgtv|搜狐视频|乐视|PP视频|PPTV|聚力视频|youtube|netflix|ondemandchina|爱壹帆|酷播|kubb|iq|iq.com|iqiyi|iQIYI|唐人街影院|trvod|szctv|在线观看|在线播放|全集|完整版|高清版?|超清|蓝光|独播|独家|免费观看|免费在线观看|手机观看|电视剧|电视连续剧|网络剧|剧场|动漫|综艺|综艺节目|综艺剧场|纪录片|电影|预告|花絮|片花|4k|hdr|vip|会员|高清完整版视频在线观看|完整版视频在线观看|高清正版视频在线观看|高清免费在线观看|更多信息|查看详情|more\s+info)$/i;
    const NOISE_SEG_SUB = /(在线观看|在线播放|完整版|高清完整版|高清正版|高清免费|高清|超清|蓝光|独播|独家|免费观看|免费在线观看|手机观看|电视剧|电视连续剧|综艺(节目)?|动漫|纪录片|花絮|预告|片花|剧场|全集|套装|视频在线观看)$/i;
    // 会员开通 / 签到 / 上传等推广按钮文案（非剧名）：命中即不进标题候选，避免被宽泛选择器误取。
    const PROMO_BTN_RE = /开通\s*(VIP|SVIP|会员)|会员特权|享[^，,。！!、：:]{0,8}特权|每日签到|日常任务|上传小视频|上传剧集|去广告·享高清|尊贵标识|畅享精彩内容|享精彩内容/;

    // v11.9.0.4.2.79：选集器里的范围/统计类 UI 标签（iq.com 选中态「播放列表 1-26」、各站「全26集」「更新至7集」）。
    // 这是列表控件文案，不是剧名、当期小标题，也不是选集项整句，整段排除。
    const NOISE_SEG_RANGE = /^(?:播放列表|播放列表范围|选集列表|剧集列表|分集列表|节目列表|选集范围|播放单)(?:\s*\d{1,4}\s*[-–—~至到]\s*\d{1,4})?$|^(?:全|共|更新至|更至|更新到|连载至)\s*\d{1,4}\s*[集话期章季]?(?:全)?$/i;

    function isNoiseSeg(s) {
        const t = String(s || '').trim();
        if (NOISE_SEG_EXACT.test(t) || NOISE_SEG_SUB.test(t) || NOISE_SEG_RANGE.test(t)) return true;
        // PPTV 尾巴残留段（「)_电视剧_高清在线观看-PP视频-原PPTV聚力视频」「原PPTV聚力视频」）：含站点标识且混营销/类型词，判噪声
        return /(PP视频|PPTV|聚力视频)/i.test(t) && /(在线观看|在线播放|高清|电视剧|电视连续剧|综艺|电影|纪录片|动漫|完整版|蓝光|超清|会员|VIP|聚力|原PPTV)/i.test(t);
    }

    // v10.1.11 / v11.9.0.4.2.95：推荐位/二创短视频板块名（非作品名）。JSON-LD 与各专用分支
    // 选择器都可能误取到这类卡片标题，统一在此过滤，避免「精彩短视频/猜你喜欢」成剧名。
    const CARD_JUNK_RE = /^(精彩短视频|精彩视频|短视频|精彩片段|精彩看点|精彩预告|预告片?|片花|花絮|精彩花絮|正片片段|相关推荐|相关视频|推荐视频|热门视频|猜你喜欢|猜你喜欢换一换|看过的人也爱看换一换|看过的人也爱看|相关明星|影评|网络暴力有害信息|高能剧透社|同系列视频|乐迷评论|更多视频|视频合集|热映大片|为你推荐|热门推荐|热播综艺|热播剧|免费专区)$/;
    // v11.9.0.4.2.97：推荐/明星/评论/合规提示类板块标题（常带「换一换」「(2)」等后缀），子串命中即判噪声，不当剧名或副标。
    const CARD_JUNK_SUB_RE = /(猜你喜欢|为你推荐|热门推荐|看过的人也爱看|相关明星|相关影片|相关作品|同系列视频|乐迷评论|网友评论|观众评论|影评|网络暴力有害信息|高能剧透社|精彩花絮|今日热搜|历史搜索|资源列表|推荐电影|更多精彩影片|精彩好剧|换一换|热门搜索)/;

    // 取标题元素文本时剔除按钮/简介/详情/时长/VIP 推广等噪声子节点，避免 textContent 把
    // 「83分钟」「免费畅看VIP片」拼进剧名（年份与时长紧贴时还会被时长正则卷走）。
    function titleTextWithoutNoise(el) {
        if (!el) return '';
        try {
            const clone = el.cloneNode(true);
            clone.querySelectorAll(
                'button, a, [class*="info" i], [class*="more" i], [class*="detail" i], [class*="synopsis" i],' +
                ' [class*="time" i], [class*="duration" i], [class*="runtime" i],' +
                ' [class*="reward" i], [class*="vip" i], [class*="anchor" i]'
            ).forEach((n) => n.remove());
            return String(clone.textContent || '').replace(/\s+/g, ' ').trim();
        } catch (e) {
            return String(el.textContent || '').replace(/\s+/g, ' ').trim();
        }
    }

    // 播放时长尾巴（狂飙第1集12秒 / 黑亚当5分钟 / 腾讯「第01集15:18」）
    const RUNTIME_TAIL_RE = /(?:\d+\s*(?:分钟|秒钟|秒|小时)|\d{1,2}:\d{2}(?::\d{2})?)\s*$/;

    // v11.9.0.4.2.23：副标题独立成右列的分隔标记。
    // 与集数标记「\u2009\u2060」同族，这里用 INVISIBLE SEPARATOR（\u2061），站点正文不会出现；
    // 取不到副标题或副标题与简介标题一致时不拼标记，显示文本与旧版逐字节一致。
    const SUB_MARK = '\u2009\u2061';

    // v10.1.3：集数不再从片名里删掉，而是归一化成「　+ 集数」标记（\u2009\u2060）：
    // 数字补 0 成两位（-03 / _3 / 空格 03 / 多喜一家人01 → 03）、第N集 → 第01集、EP2 → EP02、S1E2 → S1E02。
    // 不带分隔符、也不补零的数字（某某某3 / 白夜追凶2 / 请回答1988）仍视为片名的一部分。
    function attachEpisodeMarker(text) {
        let t = String(text || '').trim();
        if (!t || t.indexOf('\u2060') >= 0) return t;
        const cutTail = (s) => s.replace(/[\s\-—–_|、,，.·]+$/, '').trim();
        const pad = (n) => {
            const v = String(n).replace(/^0+(?=\d)/, '');
            return v.length >= 2 ? v : '0' + v;
        };
        let m = t.match(/^(.*?)[\s\-—–_|]*(第\s*0*(\d{1,6})\s*([集话期章季]))$/);
        if (m && m[1].trim()) {
            const unit = m[4];
            const num = /[集话章]/.test(unit) ? pad(m[3]) : String(parseInt(m[3], 10));
            return cutTail(m[1]) + '\u2009\u2060' + '第' + num + unit;
        }
        m = t.match(/^(.*?)[\s\-—–_|]*(?:EP|Ep|ep)\s*0*(\d{1,4})\s*([上下])?$/);
        if (m && m[1].trim()) return cutTail(m[1]) + '\u2009\u2060EP' + pad(m[2]) + (m[3] || '');
        m = t.match(/^(.*?)[\s\-—–_|]*(?:Episodes?|Episode)\s*0*(\d{1,4})$/i);
        if (m && m[1].trim()) return cutTail(m[1]) + '\u2009\u2060EP' + pad(m[2]);
        m = t.match(/^(.*?)[\s\-—–_|]*(S\s*\d{1,2}\s*E\s*0*(\d{1,3}))$/i);
        if (m && m[1].trim()) return cutTail(m[1]) + '\u2009\u2060' + m[2].replace(/\s+/g, '');
        m = t.match(/^(.*?)[\s\-—–_|]+(0*\d{1,3})$/);
        if (m && m[1].trim()) {
            const raw = m[2];
            // 分隔符后面只有一位且不补零（某某某-3）按片名看待；两位以上或 0 开头才算集数
            if (raw.length >= 2 || raw.charAt(0) === '0') return cutTail(m[1]) + '\u2009\u2060' + pad(raw);
        }
        m = t.match(/^(.*?[\u4e00-\u9fff])0(\d{1,2})$/);
        if (m) return cutTail(m[1]) + '\u2009\u2060' + '0' + m[2];
        return t;
    }

    /**
     * v11.7.4.0.0：YouTube 简介式标题
     * 「好看的抗日剧 【#五虎冲锋队】 22 | 铁血虎将临危受命，集结泼辣寡妇…（#王挺 #许瑶璇）」
     * 剧名写在【#…】里、集数紧跟其后，竖线之后整段是剧情简介 —— 旧逻辑会把简介当剧名竖排成一整列。
     * 只认「# + 剧名 + 数字」，不碰【最新电视剧】这类类型词。
     */
    function parseBracketHashTitle(raw) {
        const t = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!t) return null;
        let m = t.match(/[【\[]\s*#\s*([^】\]]{2,60}?)\s*[】\]]\s*[|｜丨·\-—–:：]?\s*(\d{1,4})(?!\d)/);
        if (m) return { name: m[1].trim(), ep: m[2] };
        m = t.match(/(?:^|[\s|｜丨])#([\u4e00-\u9fff0-9A-Za-z][^#|｜丨\n】\]]{1,40}?)\s*(\d{1,4})(?!\d)\s*[|｜丨]/);
        if (m) return { name: m[1].trim(), ep: m[2] };
        return null;
    }

    // 中文数字集数（第二十三集 / 十二话）转数字；只处理常见 1–199 写法
    function cnNumToInt(s) {
        const t = String(s || '').trim();
        if (!t) return NaN;
        if (/^\d+$/.test(t)) return parseInt(t, 10);
        const d = { 零: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
        if (/^[零一二两三四五六七八九]$/.test(t)) return d[t];
        if (/^十$/.test(t)) return 10;
        if (/^十[一二三四五六七八九]$/.test(t)) return 10 + d[t[1]];
        if (/^[一二两三四五六七八九]十$/.test(t)) return d[t[0]] * 10;
        if (/^[一二两三四五六七八九]十[一二三四五六七八九]$/.test(t)) return d[t[0]] * 10 + d[t[2]];
        if (/^一百$/.test(t)) return 100;
        if (/^一百[零一二三四五六七八九]$/.test(t)) return 100 + d[t[2]];
        return NaN;
    }

    // 1–199 阿拉伯数字转中文数字（一、二…十、十一、二十、二十一）；超出范围原样返回
    function intToCnNum(n) {
        const v = parseInt(n, 10);
        if (isNaN(v) || v < 1) return '';
        if (v > 199) return String(v);
        const dg = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
        if (v < 10) return dg[v];
        if (v === 10) return '十';
        if (v < 20) return '十' + dg[v - 10];
        const t = Math.floor(v / 10), u = v % 10;
        return dg[t] + '十' + (u ? dg[u] : '');
    }

    // 集数数字本地化：中文标题的集/期/季/话/章用中文数字；外文标题保留阿拉伯数字 + EP 等标志。
    // 日期与 ≥4 位长数列不转换。
    function localizeEpisode(episode, title) {
        const ep = String(episode || '').trim();
        if (!ep) return ep;
        if (/\d{4,}/.test(ep)) return ep; // 长数字/日期串不转
        const ttl = String(title || '');
        const isCn = /[一-鿿]/.test(ttl) && !hasForeignAlphaWords(ttl);
        if (!isCn) return ep; // 外文标题：阿拉伯数字 + EP/SE 原样保留
        let out = ep
            .replace(/第\s*(\d{1,3})\s*([集话期章季])/g, (_, n, u) => '第' + intToCnNum(n) + u)
            .replace(/EP\s*(\d{1,3})([上下])?/gi, (_, n, x) => '第' + intToCnNum(n) + '集' + (x || ''))
            .replace(/S\s*(\d{1,2})\s*E\s*(\d{1,3})/gi, (_, s, e) => '第' + intToCnNum(s) + '季第' + intToCnNum(e) + '集');
        if (/^\d{1,3}$/.test(out)) out = '第' + intToCnNum(out) + '集';
        return out;
    }

    function cleanTitle(raw) {
        const original = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!original) return '';
        // v11.7.4.0.0：先认「【#剧名】 集数 + 简介」结构，别把整段简介当剧名
        const bracket = parseBracketHashTitle(original);
        if (bracket) return attachEpisodeMarker(bracket.name + ' ' + bracket.ep);
        // v12.8：YouTube 常见「【2026最新电影】《#剧名 / English》剧情简介！…【频道】」
        let src = String(original);
        let themeName = '';
        // 书名号（《》/〈〉）里的片名最可靠；带「第N集」时留给后面的集数逻辑
        const bookM0 = src.match(/[《〈]([^》〉]{2,20})[》〉]/);
        if (bookM0) {
            const inner0 = bookM0[1].trim();
            if (inner0 && !/^\d+$/.test(inner0) && !/第\s*\d{1,4}\s*[集话期章]/.test(src)) themeName = inner0;
        }
        const tagM = src.match(/^[【\[]\s*([^】\]]{2,50})\s*[】\]]\s*([\s\S]*)$/);
        if (tagM) {
            const tag = tagM[1].trim();
            const rest = (tagM[2] || '').trim();
            const isMeta = (typeof isMarketingBracketTag === 'function')
                ? isMarketingBracketTag(tag)
                : (/(\d{4}|最新|热播|熱播|电影|電影|电视剧|電視劇|战争剧|戰爭劇|网剧|预告|花絮|合集|HD|超清|4K|VIP|ENG\s*SUB|频道|影院|字幕|FULL\s*MOV)/i.test(tag) || isEnMarketingTag(tag));
            if (isMeta) {
                src = rest || '';
                // 标签后优先「剧名 + 集数 | 简介」；不要把竖线后宣传语整段塞进剧名
                if (src) {
                    const leadEp = src.match(/^([一-鿿A-Za-z0-9·•\s“”‘’「」『』\"\'《》〈〉]{2,28}?)(?:[\s\u2600-\u27BF★☆✦✧·•・‧【】\[\]]|[\uD800-\uDBFF][\uDC00-\uDFFF])*0*(\d{1,3})\s*[|｜丨／/]/);
                    if (leadEp) {
                        const nm = leadEp[1].replace(/[\s\-—_]+$/g, '').trim();
                        const n = parseInt(leadEp[2], 10);
                        if (nm.length >= 2 && n >= 1 && n <= 800 && !(typeof isGenreOrMarketing === 'function' && isGenreOrMarketing(nm))) {
                            themeName = nm + ' 第' + (n < 10 ? '0' + n : String(n)) + '集';
                            src = themeName;
                        }
                    }
                    if (!themeName) {
                        const beforePipe = src.split(/\s*[|｜丨]\s*/)[0].trim();
                        const compact = (typeof compactPlotTitle === 'function') ? compactPlotTitle(beforePipe || src) : (beforePipe || src);
                        if (compact && compact.length >= 2) themeName = compact;
                    }
                }
            } else if (rest.length >= 4 && !/第\s*\d/.test(rest) && !/\bEP\s*\d/i.test(rest) && !/^[^\s|｜丨]{2,20}?\s*0*\d{1,3}\s*[|｜丨／/]/.test(rest)) {
                if (!isGenreOrMarketing(tag)) themeName = tag;
                else src = rest || tag;
            }
            if (!isMeta) {
                src = src.replace(/^[【\[]\s*([^】\]]{2,50})\s*[】\]]\s*/, ' $1 ');
            }
        }
        // v12.8：营销感叹词（太燃了！/必看！）不是片名
        src = src.replace(/^(?:太燃了|太爽了|太炸了|必看|强烈推荐|強烈推薦|超燃|燃爆|炸裂|震撼)[！!，,、:：\s]*/, ' ').replace(/\s+/g, ' ').trim() || src;
        // 感叹号后基本是剧情简介
        const bang = src.search(/[!！]/);
        if (bang > 1 && src.length - bang > 4) src = src.slice(0, bang).trim();
        // 竖线（|）后多为简介 / 演员表，只取前段
        let head = themeName || src.split(/\s*[|｜丨]\s*/)[0].trim();
        if (head.length < 2) head = src || original;
        if (!themeName && head && typeof isPlotSynopsis === 'function' && isPlotSynopsis(head)) {
            const compact = (typeof compactPlotTitle === 'function') ? compactPlotTitle(head) : '';
            if (compact) head = compact;
        } else if (themeName && typeof isPlotSynopsis === 'function' && isPlotSynopsis(themeName)) {
            const compact = (typeof compactPlotTitle === 'function') ? compactPlotTitle(themeName) : '';
            if (compact) head = compact;
        }
        // v12.8：【主题】+「片名+集数」正文（如【权谋探案】六扇门凶案录01 | …）——正文片名优先
        if (!themeName) {
            const rawLead = String(original).replace(/^[【\[][^】\]]{0,40}[】\]]\s*/, '');
            if (true) {
                const lm = rawLead.match(/^([一-鿿A-Za-z·•]{2,20}?)(?:[\s\u2600-\u27BF★☆✦✧·•・‧【】\[\]]|[\uD800-\uDBFF][\uDC00-\uDFFF])*0*(\d{1,3})\s*[|｜丨／/]/);
                if (lm) {
                    const lt = lm[1].replace(/[\s\-—_]+$/g, '').trim();
                    const ln = parseInt(lm[2], 10);
                    if (lt.length >= 2 && ln >= 1 && ln <= 800) head = lt + ' 第' + (ln < 10 ? '0' + ln : String(ln)) + '集';
                }
            }
        }
        head = head
            .replace(/^[【\[]\s*([^】\]]{2,80})\s*[】\]]\s*/, '$1 ')
            .replace(/\s*[【\[]\s*([^】\]]{2,40})\s*[】\]]\s*$/, ' $1')
            .replace(/^合集\s*/, '')
            .replace(/#/g, ' ')
            .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0E\uFE0F]/gu, ' ')
            .replace(/\s+/g, ' ').trim() || original;
        const flat = head.replace(/[《》〈〉]/g, '');
        // 集数可能在中段（夏日的星星 第2期 素人夫妻…），也可能在开头（第1集《黑亚当》）。
        // 取「集数两侧更干净的那一段」：优先集数之前，为空则取集数之后。
        // 旧写法是 split 之后无脑取第一段，遇到「第1集《黑亚当》」会得到空串，
        // 再回退整段，结果把「第1集」又当成剧名显示出来。
        // 先剥尾部时长，避免「第01集15:18」干扰集数切分
        // v10.1.17：时长词可能不在末尾（什么意思夫妇 106分钟 正片 / 剧名·106分钟·高清），
        // 只剥尾部会把「106」剩在中间，接着被 attachEpisodeMarker 当成集数挂到剧名后面。
        const noDuration = flat.replace(/\d{1,5}\s*(?:分钟|小时|秒钟|秒)\s*(?:钟|左右)?/g, ' ').replace(/\s+/g, ' ').trim();
        const noRuntime = (noDuration || flat).replace(RUNTIME_TAIL_RE, '').trim() || flat;
        // v12.7：集数保留成标记（第23集 / 第二十三话 / 23话 / P23），不再切掉丢集数
        let epMarker = '';
        let base = noRuntime;
        const em = noRuntime.match(/第\s*([0-9零一二两三四五六七八九十百]{1,7})\s*([集话期章])/);
        if (em) {
            const num = cnNumToInt(em[1]);
            const before = noRuntime.slice(0, em.index).replace(/[\s\-—–_|、,，.·[\]【】()（）]+/g, ' ').trim();
            const after = noRuntime.slice(em.index + em[0].length).replace(/^[\s\-—–_|、,，.·]+/, '').trim();
            base = before || after || noRuntime;
            if (Number.isFinite(num)) epMarker = '第' + String(num).padStart(2, '0') + em[2];
        } else {
            let mb = noRuntime.match(/^(.*?)[\s\-—–_|]+P\s*0*(\d{1,4})$/i);
            if (mb && mb[1].trim()) { base = mb[1].trim(); epMarker = 'P' + String(parseInt(mb[2], 10)); }
            else if ((mb = noRuntime.match(/^(.*?)[\s\-—–_|]+0*(\d{1,4})\s*([话集期])$/))) {
                base = mb[1].trim();
                epMarker = '第' + String(parseInt(mb[2], 10)).padStart(2, '0') + mb[3];
            }
        }
        // 集数不在这里剥：「重生密码_01_电视剧」只去掉类型词，01 交给末尾的 attachEpisodeMarker 归一化
        base = base.replace(SITE_TAIL_RE, '');
        // PPTV 标签尾巴：「剧名(第02集)_电视剧_高清在线观看-PP视频-原PPTV聚力视频」，先剥站点词及其后整段，类型/营销段再由分段噪声剥离
        base = base.replace(/\s*[-—|_]\s*(?:PP视频|PPTV|聚力视频|原PPTV聚力视频|原PPTV).*$/i, '').trim();
        // 详情按钮类噪声（更多信息 / 查看详情）可能留在中段或尾巴，兜底路径也统一剥一次
        base = base.replace(INFO_BTN_RE, ' ').replace(/\s+/g, ' ').trim() || base;
        // 清晰度 / 语言标记（1080p、ENG SUB）不属于剧名
        base = base.replace(/\b(?:480p|720p|1080p|1440p|2160p|4k|8k|hdr10?|60fps)\b/gi, ' ')
            .replace(/\bENG\s*SUB\b/gi, ' ')
            .replace(/^(.{2,40}?)\s*[\/／]\s*[A-Za-z][A-Za-z0-9 '!?.\-–—]*.*$/, '$1')
            .replace(/(精选)?歌单$/, '')
            .replace(/\s+/g, ' ').trim() || base;
        // 站点品牌尾巴（YouTube / 爱壹帆 / 酷播 / OnDemandChina / 唐人街…）
        base = base.replace(/\s*[-—|_]\s*(YouTube|Netflix|NETFLIX|bilibili|Bilibili|OnDemandChina|爱壹帆|酷播|唐人街影院|iyf\.tv|kubb\.tv|iQIYI|iQ\.com|iq\.com|搜狐视频|PP视频|PPTV|聚力视频)(?:会员|VIP|会员专享|高清在线观看|在线观看|高清正版|高清免费|原PPTV聚力视频|原PPTV)?\s*$/i, '').trim();
        base = base.replace(/\s*[-–—|]\s*iQIYI\s*[|｜]?\s*iQ\.com\s*$/i, '').trim();
        base = base.replace(/^Watch\s+the\s+latest\s+/i, '').replace(/\s+online\s+with\s+.*$/i, '').trim() || base;
        // 裸集数段也不提前删：「剧名-28-免费在线观看」先去掉噪声词，28 由末尾的集数标记统一保留并补 0
        // 「多喜一家人01」这类紧贴的补零集数保留，交给集数标记处理；单位数（王牌对王牌2）仍视为片名
        // 标题常见「剧名+类型词+第N集」，切掉集数后类型词会粘在剧名尾巴上
        base = base.replace(/(电视连续剧|电视剧|网络剧|综艺(节目)?|动漫|动画片?|纪录片|电影|短剧)$/,'').trim() || base;
        // 简介/详情/选集等按钮词粘在剧名尾巴上时剥掉（优酷 .new-title-name 文本常带「简介」尾词）
        base = base.replace(/(简介详情|更多简介|简介|详情|选集|相关推荐|播放列表|查看更多|查看全部)$/, '').trim();
        // PPTV 简介标题常带更新周期尾词（「慈海鹊桥会 每周六更新」），剥掉周期词只留剧名
        base = base.replace(/\s+(每周|每月|每日|每天|每周六|每周日|周一|周二|周三|周四|周五|周六|周日|星期[一二三四五六日天])?[一二三四五六七八九十0-9]?更新$/, '').trim();
        // v12.8：去掉「古装剧 / 悬疑电影 / 科幻片」这类内容修饰（含括号注记与「剧版/电影版」）
        base = base.replace(/(?:古装|古裝|悬疑|懸疑|科幻|动作|動作|犯罪|爱情|愛情|喜剧|喜劇|恐怖|战争|戰爭|武侠|武俠|历史|歷史|都市|家庭|农村|農村|年代|青春|励志|勵志|冒险|冒險|惊悚|驚悚|奇幻|魔幻|剧情|劇情|纪录|紀錄|动画|動畫|伦理|倫理|谍战|諜戰|军旅|軍旅|警匪|宫廷|宮廷|穿越|甜宠|甜寵|仙侠|仙俠|言情|偶像|校园|校園|古偶|宅斗|宅鬥|权谋|權謀|探案|刑侦|刑偵|谍报|諜報|抗战|抗戰|抗日|军政|軍政|玄幻|修真|神魔|末世|灵异|靈異|美剧|美劇|日剧|日劇|韩剧|韓劇|台剧|台劇|港剧|港劇|泰剧|泰劇|国产|國產|漫威|好莱坞|好萊塢|僵尸|殭屍|丧尸|喪屍|驱魔|驅魔|巫术|巫術|怪谈|怪談|神话|神話|传说|傳說|民间|民間|盗墓|盜墓|法医|法醫|缉毒|緝毒|卧底|臥底|反恐|黑帮|黑幫|黑道|枪战|槍戰|功夫|江湖|修仙|修真|快穿|系统|系統|无限流|無限流|密室|推理|灾难|災難|末日|求生|生存|特种兵|特種兵|军事|軍事|革命|红色|紅色|民国|民國|清宫|清宮|宫斗|宮鬥|宅院|宅门|宅門|职场|職場|商战|商戰|豪门|豪門|虐恋|虐戀|恋爱|戀愛|成长|成長|亲子|親子|儿童|兒童|特摄|特攝|机甲|機甲|竞技|競技|电竞|電競|体育|體育|篮球|籃球|足球|排球|游泳|羽球|乒乓|棋牌|美食|旅游|旅遊|真人秀|脱口秀|脫口秀|选秀|選秀|访谈|訪談|纪录片|紀錄片|传记|傳記|纪实|紀實|科教|普法|戏曲|戲曲|京剧|京劇|越剧|粵劇|粤剧|歌剧|歌劇|音乐剧|音樂劇|舞台剧|舞台劇|话剧|話劇|相声|相聲|小品|竖屏|豎屏|华语|華語|欧美|歐美|港产|港產|印度|土耳其|土耳其剧){1,3}(?:剧|劇|电影|電影|片|大片|纪录片|紀錄片|综艺|綜藝|动画|動畫)/g, ' ')
            .replace(/(?:电影版|電影版|剧版|劇版|动画版|動畫版|网剧版|網劇版|大剧|大劇|微短剧|微短劇)/g, ' ')
            .replace(/[(（](?:电视剧|電視劇|电影|電影|剧集|劇集|网剧|網劇|动画|動畫|短片)[)）]/g, ' ')
            .replace(/\s+/g, ' ').trim() || base;
        // 英文集数标记（S01E02 / EP02 / Episodes 5）也不提前删，统一交给集数标记归一化
        const segs = base.split(/[-—|_]/).map(s => s.trim()).filter(Boolean);
        while (segs.length > 1 && isNoiseSeg(segs[segs.length - 1])) {
            const last = segs[segs.length - 1];
            // 噪声段可能夹带片名自带的四位年份（如「苗寨秘事-1935 高清」），整段 pop 会把年份一起削掉；
            // 先剥噪声词，段内若残留四位年份则回填保留，其余纯噪声段照旧丢弃。
            const remnant = last
                .replace(NOISE_SEG_SUB, ' ')
                .replace(NOISE_WORDS, ' ')
                .replace(/(全集|完整版|高清版?|超清|蓝光|免费观看|免费在线观看|在线观看|在线播放|手机观看)/g, ' ')
                .replace(/[\s\-—–_|、,，.·]+/g, ' ')
                .trim();
            if (remnant && /(19|20|21)\d{2}/.test(remnant)) {
                segs[segs.length - 1] = remnant;
                break;
            }
            segs.pop();
        }
        // B站英文路径「中文名-Anime-Complete series-…」：优先保留中文段
        if (segs.length > 1) {
            const zh = segs.find(s => /[\u4e00-\u9fff]{2,}/.test(s));
            if (zh && segs.some(s => /anime|complete|official|version|watch|online|series|hd/i.test(s))) {
                segs.length = 0;
                segs.push(zh);
            }
        }
        const candidates = [
            segs.join('-').replace(NOISE_WORDS, '').replace(RUNTIME_TAIL_RE, ''),
            base.replace(NOISE_WORDS, '').replace(RUNTIME_TAIL_RE, ''),
            original,
        ];
        for (const c of candidates) {
            const t0 = c.trim();
            if (t0.length < 2) continue;
            const withEp = (epMarker && t0.indexOf(epMarker) < 0) ? (t0 + ' ' + epMarker) : t0;
            const t = attachEpisodeMarker(withEp);
            if (t.length >= 2) return t;
        }
        return '';
    }

    // 站点级兜底标题：播放页还没渲染出片名时，document.title 会是「爱奇艺-在线视频网站-海量正版…」
    // 这种门户标题，绝不能当剧名显示（真实端到端跑出来过这个笑话）。
    // 只列门户式兜底标题的特征词，宁窄勿宽：正常片名里出现的“在线观看”等不能误判
    const GENERIC_TITLE_RE = /(在线视频网站|海量正版|官网首页|免费在线观看视频|领先的视频平台|弹幕视频网站|好剧看不完|つロ 干杯|有品质的视频|视频社交媒体|正版高清影视|海量高清|热门影视推荐|免费影视大全)/;
    // v11.9.0.4.2.81：站点口号/宣传语不是剧名 —— 央视频标签标题「央视频 - 有品质的视频社交媒体」
    // 会被通用分支当成作品名，这里连同站点品牌名一起判为噪声；同类「XX视频社交媒体」口号一并收住。
    const SITE_SLOGAN_RE = /(有品质的视频社交媒体|视频社交媒体|有品质的视频|央视网|央视频|正版高清影视|海量高清影视|热门影视推荐)/;
    // 播放页无障碍/骨架占位，绝不能当剧名（ODC 的 h1.screen-reader-text「观看剧集」是典型）
    const PLACEHOLDER_TITLE_RE = /^(观看剧集|观看影片|观看视频|播放页|剧集详情|影片详情|视频详情|Watch\s*(Episode|Movie|Now|Video)?|Episode\s*Detail|Loading\.?\.?\.?)$/i;
    // 门户首页/频道聚合页口号：以站点品牌名开头，其后全是频道/营销词，没有具体作品名（如「爱奇艺 iQIYI-热门独播剧集在线观看」）
    // 前缀正则判断标题是否以品牌开头；整段正则用于剥离开头的品牌段
    const PORTAL_BRAND_EXACT_RE = /^(爱奇艺|iQIYI|iQ\.com|iq\.com|腾讯视频|优酷|youku|优酷视频|哔哩哔哩|bilibili|bili|芒果tv|mgtv|搜狐视频|乐视|乐视视频|网易视频|腾讯)$/i;
    const PORTAL_BRAND_RE = /^(爱奇艺|iQIYI|iQ\.com|iq\.com|腾讯视频|优酷|youku|优酷视频|哔哩哔哩|bilibili|bili|芒果tv|mgtv|搜狐视频|乐视|乐视视频|网易视频|腾讯)/i;
    const PORTAL_CHANNEL_RE = /^(热门|独播|热播|热播榜|推荐|剧集|电视剧|电视剧集|漫剧|动漫|综艺|纪录片|电影|电影片|在线观看|在线播放|在线|免费观看|免费在线观看|免费|高清|正版|正版高清|大片|影视|影视大全|影院|片库|片单|频道|栏目|分类|榜单|排行榜|大全|全集|更新|新片|新片大片|视频网站|在线视频网站|平台|独播剧集|热门独播|热门剧集|热门影视|热门视频|热门大片|热播剧集|热播影视|独播影视|独播大片)*$/i;
    const BARE_SITE_NAMES = new Set(['爱奇艺', 'iqiyi', '腾讯视频', 'v.qq', '优酷', 'youku', '搜狐视频',
        '哔哩哔哩', 'bilibili', 'bili', '芒果tv', 'mgtv', 'netflix', 'youtube', 'ondemandchina', 'odc影视', 'odc',
        '酷播', 'kubb', 'kubb.tv', 'iq', 'iq.com', 'iqiyi', 'iqiyi.com', 'wetv', 'wetv.vip', 'wetv.com',
        '央视频', '央视网', 'yangshipin', 'yangshipin.cn',
        '唐人街影院', 'trvod', 'vs影视', 'vs630', '大地影院', 'guotaijiu', '欧乐影院', 'olevod',
        '泥巴影院', 'nbyy', '泥巴', 'Plex', 'plex', 'plex.tv']);

    function isJunkSource(text) {
        const t = String(text || '').replace(/\s+/g, ' ').trim();
        if (!t) return true;
        if (GENERIC_TITLE_RE.test(t)) return true;
        if (SITE_SLOGAN_RE.test(t)) return true;
        if (PLACEHOLDER_TITLE_RE.test(t)) return true;
        if (PORTAL_BRAND_RE.test(t)) {
            const segs = t.split(/[-—|_|\s]+/).filter(Boolean);
            let bi = 0;
            while (bi < segs.length && PORTAL_BRAND_EXACT_RE.test(segs[bi])) bi++;
            const rest = segs.slice(bi).join('');
            if (!rest || PORTAL_CHANNEL_RE.test(rest)) return true;
        }
        const low = t.toLowerCase();
        if (BARE_SITE_NAMES.has(low)) return true;
        const cleaned = cleanTitle(t).toLowerCase();
        return cleaned.length < 2 || BARE_SITE_NAMES.has(cleaned) || PLACEHOLDER_TITLE_RE.test(cleaned);
    }

    function isPureEpisodeLike(txt) {
        const t = String(txt || '').replace(/\s+/g, ' ').trim();
        if (!t) return true;
        if (/^(第\s*[\d一二三四五六七八九十百零两]{1,8}\s*[集话期章季]|P?\d{1,4}|EP?\s*\d{1,4})$/i.test(t)) return true;
        if (/^(第\s*[\d一二三四五六七八九十百零两]{1,8}\s*[集话期章季]\s*){2,}$/i.test(t)) return true;
        return false;
    }

    // 片名是否含有效文字（中文/字母）：纯数字、时长(mm:ss)、选集编号、符号串不算片名，
    // 避免把播放器里的编号/时长数字竖排铺满整个画面。
    function hasMeaningfulTitle(s) {
        return /[一-鿿A-Za-z]/.test(String(s || ''));
    }

    // 标题区候选元信息（标签/class/是否落在播放器根内），仅供面板诊断定位选择器用
    let lastHeadCands = [];
    // 标题区候选文本（与 lastHeadCands 同序），供诊断导出核对剧名/副标来源
    let lastHeadTexts = [];
    // 详情扫描枚举结果（标签/class/href=文本），供 __etsDebug 导出定位简介标题元素
    let lastDetailScan = [];
    // 腾讯右侧简介标题区把「简介 / 语言」按钮词拼进正文
    // （<div class="intro-title" title="神奇动物：邓布利多之谜"> 的 textContent 是
    // 「神奇动物：邓布利多之谜英语简介」），title 属性才是干净作品名。
    // 仅限该区块生效：正文必须以 title 属性开头且更长（= 作品名 + 噪声尾巴）才改用属性，
    // 其它站点与截断省略号场景（属性比正文长）一律走原逻辑。
    function pickCleanerTitleAttr(el, raw) {
        if (!raw) return raw;
        try {
            const cls = typeof el.className === 'string' ? el.className : '';
            if (!/intro-title/i.test(cls) && el.getAttribute('data-mvp-identifier') !== 'intro') return raw;
        } catch (e) { return raw; }
        let attr = '';
        try { attr = String(el.getAttribute('title') || '').replace(/\s+/g, ' ').trim(); } catch (e) { return raw; }
        if (attr.length < 2 || attr.length >= raw.length) return raw;
        return raw.indexOf(attr) === 0 ? attr : raw;
    }

    // 播放器标题区原文（剧名和集数常常写在同一行）
    function readHeadTexts() {
        const sels = SITE_TITLE_SELECTORS[pickSiteKey()] || [];
        let out = [];
        const meta = [];
        let root = null;
        try { root = findPlayerRoot(); } catch (e) { root = null; }

        const collect = (doc, useRoot) => {
            if (!doc) return;
            for (const sel of sels) {
                let nodes = [];
                try { nodes = Array.from(doc.querySelectorAll(sel)).slice(0, 6); } catch (e) { continue; }
                for (const el of nodes) {
                    // 跳过无障碍/视觉隐藏占位，避免 ODC「观看剧集」之类抢占剧名；
                    // 同时跳过演员表/嘉宾/职员/角色类元素，避免把嘉宾名、口号当剧名
                    try {
                        const cls = String(el.className || '');
                        if (/screen-reader|sr-only|visually-hidden|aria-hidden|actor|cast|performer|staff|role|credit|guest|celebrity|star-name|starName|actor-name|cast-name|unfold|intro-unfold|intro-toggle/i.test(cls)) continue;
                        if (el.getAttribute('aria-hidden') === 'true') continue;
                    } catch (e) {}
                    let t = (titleTextWithoutNoise(el) || String(el.getAttribute('title') || '')).replace(/\s+/g, ' ').trim();
                    t = pickCleanerTitleAttr(el, t);
                    // 跳过纯时长（11:00）与时长节点，避免把播放器计时当成标题候选
                    if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(t)) continue;
                    if (/time\b|__time|duration|clock/i.test(String(el.className || ''))) continue;
                    // 跳过会员开通/签到/上传等推广按钮文案，避免误当剧名
                    if (PROMO_BTN_RE.test(t)) continue;
                    if (t && t.length <= 160 && !isJunkSource(t) && out.indexOf(t) < 0) {
                        out.push(t);
                        let inPlayer = false;
                        let link = false;
                        try {
                            inPlayer = !!(useRoot && root && root.contains(el));
                            if (el.tagName === 'A' && /\/x\/cover\//.test(String(el.getAttribute('href') || ''))) link = true;
                        } catch (e) {}
                        meta.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 42), inPlayer, link });
                    }
                }
            }
        };

        const collectDocs = [document];
        try {
            document.querySelectorAll('iframe').forEach((ifr) => {
                const idoc = getSameOriginIframeDoc(ifr);
                if (idoc) collectDocs.push(idoc);
            });
            const walkShDocs = (root, acc) => {
                Array.from(root.children || []).forEach((el) => {
                    if (el.shadowRoot) { acc.push(el.shadowRoot); walkShDocs(el.shadowRoot, acc); }
                    else walkShDocs(el, acc);
                });
            };
            walkShDocs(document, collectDocs);
        } catch (e) {}
        collectDocs.forEach((doc, i) => collect(doc, i === 0));

        const og = document.querySelector('meta[property="og:title"], meta[name="twitter:title"]');
        if (og) {
            const t = String(og.getAttribute('content') || '').trim();
            if (t && t.length <= 160 && !isJunkSource(t)) {
                out.push(t);
                meta.push({ tag: 'meta', cls: 'og:title', inPlayer: false, link: false });
            }
        }
        // 稳定排序：专辑链接（作品名）最前 → 播放器区外简介标题 → 播内当期小节目标题；
        // 避免综艺把「纯享版：xxx《剧目》」「嘉宾直拍：…」这类当期标题当成作品名。
        const rank = (m) => (m.link ? 0 : (m.inPlayer ? 2 : 1));
        const idx = out.map((_, i) => i);
        idx.sort((a, b) => rank(meta[a]) - rank(meta[b]));
        out = idx.map((i) => out[i]);
        lastHeadCands = idx.map((i) => meta[i]);
        lastHeadTexts = out.slice(0, 6);
        return out;
    }

    // ============ 当期副标题（浮层右侧列） ============
    // 真实渲染实测三个腾讯播放页得到的结构：
    //   动漫「仙逆」  ：h2.player-play-title__title =「仙逆 第01话」+ span.player-play-title__sub-title =「离乡」
    //   晚会「星光大赏」：只有 __title =「星光大赏（上）：《兰香》剧组合唱梦回追剧时光」，没有 sub-title 节点
    //   电影「神奇动物」：只有 __title =「神奇动物：邓布利多之谜(原声版)」
    // 所以副标题两级来源：① 标题区自带的 sub-title 子节点；② 播内主标题里去掉专辑名后的剩余段
    //（主标题不以专辑名开头时，整句当期标题即副标题）。
    // 注意不能用宽泛的 [class*="sub-title"]：播放器设置面板里「弹幕展示 / 弹幕类型 / 通用工具」
    // 也叫 .sub-title，必须锁在 player-play-title 之内。
    const SUB_TITLE_NOISE_RE = /^(简介|详情|选集|弹幕|语言|清晰度|画质|音效|倍速|字幕|更多|收藏|下载|分享|客户端|登录|会员|VIP|SVIP|观看|播放|本地记录|播放记录|历史记录|观看记录|本地收藏|我的收藏|记录)$/i;

    // 主标题前缀里与专辑名（忽略空白）逐字对齐的字符数；对不齐返回 0
    function albumPrefixLen(main, album) {
        const a = Array.from(String(album || ''));
        const m = String(main || '');
        if (!a.length) return 0;
        let ai = 0, used = 0;
        for (let i = 0; i < m.length && ai < a.length; i++) {
            if (/\s/.test(m[i])) continue;
            if (m[i] !== a[ai]) return 0;
            ai += 1;
            used = i + 1;
        }
        return ai === a.length ? used : 0;
    }

    function readSubTitleText(album) {
        const pick = (sel) => {
            try {
                const el = document.querySelector(sel);
                if (!el) return '';
                let own = '';
                for (const n of el.childNodes) { if (n.nodeType === 3) own += n.textContent; }
                if (!own) own = el.getAttribute('title') || el.textContent || '';
                return String(own).replace(/\s+/g, ' ').trim();
            } catch (e) { return ''; }
        };
        let sub = pick('[class*="player-play-title__sub-title" i]');
        if (!sub) {
            const main = pick('h2[class*="player-play-title__title" i]') ||
                pick('[class*="player-play-title" i] [class*="__title" i]');
            if (main) {
                const head = albumPrefixLen(main, album);
                // 主标题 =「专辑名 + 版本 / 当期名」→ 只取后面那段；否则整句当期标题就是副标题
                sub = head > 0 ? main.slice(head) : main;
            }
        }
        sub = String(sub || '').replace(RUNTIME_TAIL_RE, '').replace(/^[\s\-—–_|·：:，,]+/, '').replace(/[\s\-—–_|·]+$/, '').trim();
        if (sub.length < 1 || sub.length > 40) return '';
        if (SUB_TITLE_NOISE_RE.test(sub)) return '';
        if (isPureEpisodeLike(sub)) return '';
        if (isNoiseSeg(sub)) return '';
        return sub;
    }

    // 判「简介标题与副标题一致」：去空白 + 去成对/常见标点 + 忽略大小写（如「仙逆」与《仙逆》）
    function sameTitleLoose(a, b) {
        const norm = (s) => String(s || '')
            .replace(/[\s\u200b-\u200f\u2060\ufeff]/g, '')
            .replace(/[《》〈〉「」『』（）()【】\[\]｛｝{}·．.。、,，\-—–_~～!！?？:：;'"“”‘’]/g, '')
            .toLowerCase();
        const x = norm(a);
        return !!x && x === norm(b);
    }

    // v6.0 通用站兜底：结构化数据（JSON-LD）里常带 name / headline / episodeNumber，
    // 比页面标题干净，标题区识别不到时用它补。深度与数量都做限制，避免在大站上扫太多脚本。
    // updateTitle 每 2 秒跑一次，JSON-LD 没必要反复解析：8 秒内复用上次结果
    const ldCache = { at: 0, info: { name: '', episode: '' } };

    function readJsonLdInfo() {
        if (Date.now() - ldCache.at < 8000) return ldCache.info;
        const out = { name: '', episode: '' };
        let scripts = [];
        try {
            scripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).slice(0, 6);
        } catch (e) {
            ldCache.at = Date.now();
            ldCache.info = out;
            return out;
        }
        for (const s of scripts) {
            let data = null;
            try { data = JSON.parse(s.textContent || 'null'); } catch (e) { continue; }
            const nodes = [];
            const walk = (n, depth) => {
                if (!n || depth > 4 || nodes.length > 60) return;
                if (Array.isArray(n)) { n.forEach(x => walk(x, depth + 1)); return; }
                if (typeof n !== 'object') return;
                nodes.push(n);
                if (n['@graph']) walk(n['@graph'], depth + 1);
                ['itemListElement', 'episode', 'partOfSeries', 'mainEntity', 'itemList'].forEach(k => {
                    if (n[k]) walk(n[k], depth + 1);
                });
            };
            walk(data, 0);
            for (const n of nodes) {
                const nm = String(n.name || n.headline || '').replace(/\s+/g, ' ').trim();
                // ODC 等站 JSON-LD 的 name 常被写成「第1集」，不能当剧名
                if (!out.name && nm.length >= 2 && nm.length <= 60 && !isJunkSource(nm) && !isPureEpisodeLike(nm) && !CARD_JUNK_RE.test(nm)) out.name = nm;
                // partOfSeries.name 才是真正剧名
                try {
                    const series = n.partOfSeries;
                    const sn = series && String(series.name || '').replace(/\s+/g, ' ').trim();
                    if (sn && sn.length >= 2 && sn.length <= 60 && !isJunkSource(sn) && !isPureEpisodeLike(sn) && !CARD_JUNK_RE.test(sn)) {
                        if (!out.name || isPureEpisodeLike(out.name)) out.name = sn;
                    }
                } catch (e) {}
                const no = n.episodeNumber;
                if (!out.episode && no !== undefined && no !== null && /^\d{1,4}$/.test(String(no).trim())) {
                    const num = parseInt(String(no).trim(), 10);
                    if (num >= 1 && num <= 800) out.episode = `第${num}集`;
                }
            }
            if (out.name && out.episode) break;
        }
        ldCache.at = Date.now();
        ldCache.info = out;
        return out;
    }

    // 选集容器：CSS Module 下大小写混用（superAlbumEpisodes / videolist_xxx），一律加 i 忽略大小写
    const EPISODE_BOX_SEL = '[class*="episode" i],[class*="anthology" i],[class*="videolist" i],[class*="video-list" i],' +
        '[class*="album" i],[class*="series" i],[class*="catalog" i],[class*="select-list" i],' +
        '[class*="chooselist" i],[class*="choose-list" i],[class*="cap-list" i],[class*="ep-list" i],' +
        '[data-playback-navigation="episode"]';
    const ACTIVE_TOKENS = new Set(['active', 'selected', 'current', 'cur', 'playing', 'checked',
        'on', 'now', 'is-active', 'is-play', 'play-on', 'highline', 'highlight', 'playing-now']);

    function hasStateClass(el) {
        if (!el || !el.getAttribute) return false;
        if (el.getAttribute('aria-current')) return true;
        if (el.dataset && (el.dataset.active || el.dataset.current)) return true;
        return String(el.getAttribute('class') || '').split(/\s+/).some(tk => {
            const low = tk.toLowerCase();
            // 既要认精确 token（selected），也要认 CSS Module 形式（tabMenu_selected__-BAEY、playingIcon_bar__aIMgO）
            return ACTIVE_TOKENS.has(low) || /(^|[_\-\s])(active|selected|current|playing|checked)([_\-\s]|$)/.test(low);
        });
    }

    // 统一的集数提取。strict=true 用于选集列表项这类“混合文本”，只认明确格式；
    // 真实站点踩过坑：综艺选集项写成「11-17第2期…」，非严格模式会先把日期 11-17 里的
    // 11 猜成“第11期”，把正确结果压掉。
    // v6.8.49：数字补零（1→01，9→09，12→12，100→100）
    const pad2 = (v) => { const n = parseInt(v, 10); return n >= 1 && n <= 9 ? '0' + n : String(n); };

    function extractEpisode(text, unitHint, strict) {
        let t = String(text || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length > 140) return '';
        // 腾讯播放器标题常见「重生密码 第01集15:18」，先去掉尾部时长再匹配
        t = t.replace(RUNTIME_TAIL_RE, '').trim() || t;
        // v10.1.15：时长不是集数。页面上「106分钟」「1小时46分」「第01集15:18」这类时长
        // 会和剧名挤在同一行，残留的裸数字会被当成集数（什么意思夫妇 → 什么意思夫妇106）。
        t = t.replace(/\d{1,4}\s*(?:分钟|小时|秒钟|秒)\s*(?:钟|左右)?/g, ' ').replace(/\s+/g, ' ').trim() || t;
        // v6.8.49：第N季第M集/期 优先；v11.9.0.4.2.34 季号归入剧名，集数只留集号；
        // 纯季号（第N季）不再作为集数返回，避免季号被当成「第二季」又残留成副标。
        let m = t.match(/第\s*(\d{1,3})\s*季\s*第\s*(\d{1,4})\s*([集话期章])?/);
        if (m) return `第${m[2]}${m[3] || '集'}`;
        m = t.match(/第\s*(\d{1,8})\s*([集话期章])([上下]|[（(][上下一二两三四五六七八九十0-9]{1,4}[)）])?/);
        if (m) return `第${m[1]}${m[2]}${m[3] || ''}`;
        // iyf / kubb / 部分站标题：「剧名-28-免费在线观看」或「剧名 28」
        m = t.match(/(?:^|[-—|_\s])0*(\d{1,3})(?=[-—|_\s](?:免费|在线|高清|正片|全集|更新|爱壹帆|酷播|$))/);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 800) return `第${n}${unitHint || '集'}`;
        }
        // 酷播「多喜一家人01」：仅 2–3 位紧贴数字当集数；单位数（王牌对王牌2）不算集数
        m = t.match(/[\u4e00-\u9fff]{2,}0*(\d{2,3})\s*$/);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 800) return `第${n}${unitHint || '集'}`;
        }
        m = t.match(/第\s*(\d{1,8})(?![\d])(?!\s*季)/);
        if (m) return `第${m[1]}${unitHint || '集'}`;
        // 英文站常见：Episode 12 / Ep. 3 / EP 07 / S01E05 / S1E2
        m = t.match(/\b(?:Episode|Episodes?)\s*[.#:\-]?\s*(\d{1,4})\b/i);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 800) return `第${n}${unitHint || '集'}`;
        }
        m = t.match(/\b(?:EP|Ep|ep)\.?\s*(\d{1,4})\b/i);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 800) return `EP ${pad2(n)}`;
        }
        m = t.match(/\bS\s*(\d{1,2})\s*[Eex]\s*(\d{1,3})\b/i);
        if (m) {
            const se = parseInt(m[1], 10);
            const n = parseInt(m[2], 10);
            if (n >= 1 && n <= 800) return `S${pad2(se)}E${pad2(n)}`;
        }
        if (/^\d{1,4}$/.test(t)) {
            const n = parseInt(t, 10);
            return (n >= 1 && n <= 800) ? `第${n}${unitHint || '集'}` : '';
        }
        // 以下是“从整行标题里找裸编号”（如 《狂飙》01_电视剧），只用于标题/文档标题，
        // 选集项一律不走，避免把日期、年份、评分里的数字当集数
        if (strict) return '';
        m = t.match(/(?:^|[\s》)）】\-_])(\d{1,3})(?=$|[\s_\-—|《（(】])/);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 300) return `第${n}${unitHint || '集'}`;
        }
        m = t.match(/\bP\s*(\d{1,4})\b/i);
        if (m) return `P${m[1]}`;
        return '';
    }

    function unitHintOf(text) {
        const m = String(text || '').match(/第\s*\d{1,8}\s*([集话期])/);
        return m ? m[1] : '';
    }

    // 选集列表里的“当前集”。选中态必须唯一才可信：真实爱奇艺每个选集项都挂着
    // tvg-playing-icon 这类装饰节点，多项命中说明它不是“正在播放”标记，此时宁可不认，
    // 把判断让给播放器标题区和 document.title。
    function readDomEpisode(unitHint) {
        const all = Array.from(document.querySelectorAll(EPISODE_BOX_SEL));
        // 只认顶层容器：否则列表里每个 a/span（class 都带 videoListItem_）也会成为“容器”，
        // 各自内部恰好只有一个选中节点，上面的唯一性判断就被架空了——真实站点正是这样翻车的。
        const boxes = all.filter(el => !all.some(o => o !== el && o.contains(el)));
        for (const box of boxes) {
            const hits = [];
            const cand = [box, ...Array.from(box.querySelectorAll('[class],[aria-current]'))].slice(0, 400);
            for (const el of cand) {
                if (!hasStateClass(el)) continue;
                const item = (el.matches && el.matches('li,a')) ? el : ((el.closest && el.closest('li,a')) || el);
                if (hits.indexOf(item) < 0) hits.push(item);
            }
            if (hits.length !== 1) continue;
            const text = String(hits[0].textContent || '').replace(/\s+/g, ' ').trim();
            if (!text || text.length > 60) continue;
            const hit = extractEpisode(text, unitHint, true);
            if (hit) return hit;
        }
        return '';
    }

    // 选中选集项的整句文本（含当期小标题，如「第3期下 陈赫鹿晗上演陆地花泳」），
    // 供专用分支填副标题；与 readDomEpisode 共用同一套盒子/选中态识别。
    function readActiveItemText() {
        const all = Array.from(document.querySelectorAll(EPISODE_BOX_SEL));
        const boxes = all.filter(el => !all.some(o => o !== el && o.contains(el)));
        for (const box of boxes) {
            const hits = [];
            const cand = [box, ...Array.from(box.querySelectorAll('[class],[aria-current]'))].slice(0, 400);
            for (const el of cand) {
                if (!hasStateClass(el)) continue;
                const item = (el.matches && el.matches('li,a')) ? el : ((el.closest && el.closest('li,a')) || el);
                if (hits.indexOf(item) < 0) hits.push(item);
            }
            if (hits.length !== 1) continue;
            const text = String(hits[0].textContent || '').replace(/\s+/g, ' ').trim();
            if (!text || text.length > 60) continue;
            // v11.9.0.4.2.79：选中项是「播放列表 1-26」「全26集」这类列表控件标签，不是选集项整句，跳过
            if (isNoiseSeg(text) || SUB_TITLE_NOISE_RE.test(text)) continue;
            return text;
        }
        return '';
    }

    // MacCMS 播放页 URL：/play/105860-2-18.html 或 /vodplay/xxx-1-18.html，末段 nid 即集序号
    // OnDemandChina：/zh-Hans/watch/slug/ep-12 或 /movie-1
    // iq.com：/play/play-me-episode-1-xxxx
    function episodeFromUrl() {
        try {
            const path = location.pathname || '';
            // iq.com: /play/xxx-episode-1-id
            let m = path.match(/-episode-(\d{1,4})(?:-|\/|$)/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 9999) return '第' + n + '集';
            }
            m = path.match(/[\/_-](?:ep|e)(\d{1,4})(?:[\/_-]|$)/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 9999) return '第' + n + '集';
            }
            m = path.match(/\/ep-?(\d{1,4})(?:\/|$)/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 9999) return '第' + n + '集';
            }
            // 欧乐: /player/vod/{sid}-{vodId}-{ep}.html
            m = path.match(/\/player\/vod\/(\d+)[-_](\d+)[-_](\d+)(?:\.html)?/i);
            if (m) {
                const n = parseInt(m[3], 10);
                if (n >= 1 && n <= 9999) return '第' + n + '集';
            }
            m = path.match(/\/player\/vod\/(\d+)[-_](\d+)(?:\.html)?/i);
            if (m) {
                const n = parseInt(m[2], 10);
                if (n >= 1 && n <= 9999) return '第' + n + '集';
            }
            // MacCMS: /play/id-sid-ep.html | /vod-play/ | /gu-play/
            m = path.match(/\/(?:vod-)?(?:gu-)?play\/[\w-]*?(\d+)[-_](\d+)[-_](\d+)(?:\.html)?/i);
            if (m) {
                const n = parseInt(m[3], 10);
                if (n >= 1 && n <= 2000) return '第' + n + '集';
                if (n === 0) return '第1集';
            }
            m = path.match(/\/(?:ep|episode|e)[-_]?(\d{1,4})(?:\/|$|\?)/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 2000) return '第' + n + '集';
            }
            m = path.match(/\/movie[-_]?(\d{1,3})(?:\/|$|\?)/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 50) return '第' + n + '集';
            }
            m = location.search.match(/[?&](?:nid|ep|episode|n)=(\d{1,4})\b/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 2000) return '第' + n + '集';
            }
        } catch (e) {}
        return '';
    }

    // ============ Bilibili / YouTube 作品视频名特殊处理（v6.8.10） ============
    function stripSiteTails(t) {
        t = String(t || '').replace(/\s+/g, ' ').trim();
        t = t.replace(/\s*[-—|_]?\s*YouTube\s*$/i, '').trim();
        t = t.replace(/\s*[_\-—|]\s*(哔哩哔哩|bilibili|Bilibili|iQIYI|爱奇艺|悬疑社|中国电影频道|CHINA\s*MOVIE|华剧精选)(?:[_\-—|\s].*)?$/i, '').trim();
        t = t.replace(/\s*[-—|_]\s*搜狐视频(?:会员|VIP|会员专享|高清在线观看|在线观看|高清正版|高清免费)?\s*$/i, '').trim();
        t = t.replace(/【[^】]*(频道|CHINA|MOVIE|官方|studio|精选)[^】]*】\s*$/i, '').trim();
        // 通用：从右往左逐段剥掉末尾的站点名 / 类型 / 在线观看等营销尾巴段（只剥整段命中的尾段，正文中间类型词不动）
        const TAIL_SEG = /^(?:在线观看|免费在线观看|免费观看|在线播放|免费在线|高清在线|在线|电视剧|電視劇|电影|電影|大片|综艺|綜藝|动漫|動漫|美剧|美劇|日剧|日劇|韩剧|韓劇|泰剧|泰劇|港剧|港劇|台剧|台劇|国产剧|大陸劇|大陆剧|全集|完整版|高清|超清|蓝光|藍光|4K|HD|免费|VIP|会员|风行网|风行|fun\.tv)$/i;
        const SEG_SPLIT = /[-_|｜丨—–\s]+/;
        for (let guard = 0; guard < 6; guard++) {
            const parts = t.split(SEG_SPLIT).filter(Boolean);
            if (parts.length <= 1) break;
            const last = parts[parts.length - 1];
            if (TAIL_SEG.test(last)) { parts.pop(); t = parts.join(' ').trim(); }
            else break;
        }
        return t;
    }

    const GENRE_OR_MARKETING = /^(最新|爆款|热播|必看|推荐|高清|超清|蓝光|免费|在线|独家|独播|正片|完整版|全集|合集|预告|花絮|片花|剧情|战争|动作|動作|爱情|悬疑|喜剧|恐怖|科幻|纪录片|电影|電影|大片|电视剧|网剧|综艺|动漫|短剧|案|犯罪|枪战|槍戰|犯罪动作|犯罪動作|犯罪动作电影|犯罪動作電影|动作电影|動作電影|动作大片|動作大片|最新动作大片|最新動作大片|华语电影|華語電影|抗战经典剧|抗戰經典劇|经典剧|經典劇|军旅剧|軍旅劇|谍战剧|諜戰劇|年代剧|年代劇|都市剧|都市劇|古装剧|古裝劇|历史剧|歷史劇|必看推荐|必看推薦)$/i;
    // 英文营销/类型标签词：【】内整段由这些词组成时判为营销前缀（剥除标签、保留正文片名）。
    // 仅用于判断「括号内单独一段」，英文实义片名里若含这些词不影响正文提取。
    const EN_MARKETING_WORDS = new Set([
        'full', 'movie', 'moive', 'film', 'episode', 'episodes', 'ep', 'drama', 'series', 'serial',
        'complete', 'hd', '4k', '1080p', '720p', '480p', 'official', 'trailer', 'teaser', 'clip',
        'subtitled', 'eng', 'sub', 'subs', 'dubbed', 'anime', 'cartoon', 'documentary',
        'short', 'online', 'watch', 'free', 'vlog', 'new', 'latest', 'exclusive', 'premiere'
    ]);
    const EN_MARKETING_STRICT = /movie|moive|film|episode|drama|series|complete|trailer|teaser|full|hd|4k|sub|dubbed|anime|documentary|short|official|clip|cartoon|free|online|watch|premiere/i;
    const CN_GENRE_TOKEN = /^(?:谍战|諜戰|抗战|抗戰|军旅|軍旅|年代|都市|古装|古裝|历史|歷史|悬疑|爱情|愛情|喜剧|恐怖|科幻|动作|動作|战争|戰爭|犯罪|枪战|槍戰|奇幻|武侠|武俠|仙侠|仙俠|宫廷|甜宠|霸总|重生|穿越|短剧|网剧|網劇|剧情|大片|电影|電影|电视剧|電視劇|综艺|綜藝|动漫|動漫|纪录片|紀錄片|警匪|商战|商戰|家庭|青春|校园|玄幻|言情)$/;
    function isEnMarketingTag(seg) {
        const parts = String(seg || '').toLowerCase().split(/[\s\-–—_/.,()（）·•・‧]+/).filter(Boolean);
        if (!parts.length) return false;
        return parts.every(p => EN_MARKETING_WORDS.has(p)) && parts.some(p => EN_MARKETING_STRICT.test(p));
    }
    function isMixedMarketingTag(seg) {
        const raw = String(seg || '').trim();
        if (!raw) return false;
        if (isEnMarketingTag(raw)) return true;
        if (/\b(full\s*movies?|full\s*moive|complete\s*series|official\s*trailer|watch\s*online)\b/i.test(raw)) {
            const rest = raw.replace(/[A-Za-z0-9]+/g, ' ')
                .replace(/[\s\-–—_/.,()（）·•・‧|｜丨]+/g, ' ')
                .trim();
            if (!rest) return true;
            const toks = rest.split(/\s+/).filter(Boolean);
            if (toks.length && toks.every(t => CN_GENRE_TOKEN.test(t) || isGenreOrMarketing(t))) return true;
            if (toks.length <= 2 && toks.every(t => /[\u4e00-\u9fff]{1,4}/.test(t))) return true;
        }
        const parts = raw.split(/[\s\-–—_/.,()（）·•・‧|｜丨]+/).filter(Boolean);
        if (parts.length < 2) return isEnMarketingTag(raw) || CN_GENRE_TOKEN.test(raw);
        let enOrGenre = 0;
        for (let i = 0; i < parts.length; i++) {
            const p = parts[i];
            const low = p.toLowerCase();
            if (EN_MARKETING_WORDS.has(low) || EN_MARKETING_STRICT.test(low) || CN_GENRE_TOKEN.test(p) || isGenreOrMarketing(p)) {
                enOrGenre++;
            } else if (/^[A-Za-z]{1,3}$/.test(p)) {
                enOrGenre++;
            } else {
                return false;
            }
        }
        return enOrGenre >= 2 && parts.some(p => EN_MARKETING_WORDS.has(p.toLowerCase()) || EN_MARKETING_STRICT.test(p));
    }
    function isMarketingBracketTag(tag) {
        const t = String(tag || '').trim();
        if (!t) return true;
        if (isEnMarketingTag(t) || isMixedMarketingTag(t)) return true;
        if (isGenreOrMarketing(t)) return true;
        if (/(?:\d{4}|最新|必看|硬核|电影|電影|电视剧|電視劇|预告|花絮|合集|全集|完整版|高清|超清|蓝光|藍光|4K|HD|VIP|字幕|中字|频道|影院|ENG\s*SUB|FULL\s*MOV|谍战|諜戰|谍战剧|諜戰劇|权谋|權謀|TVB|tvb|港剧|港劇|韩剧|韓劇|台剧|台劇)/i.test(t)) return true;
        const letters = (t.match(/[A-Za-z]/g) || []).length;
        if (letters >= 4 && EN_MARKETING_STRICT.test(t)) return true;
        return false;
    }
    function isPlotSynopsis(s) {
        const t = String(s || '').replace(/\s+/g, ' ').trim();
        if (!t) return false;
        const cjk = (t.match(/[\u4e00-\u9fff]/g) || []).length;
        if (cjk < 16) return false;
        const commas = (t.match(/[，,、；;]/g) || []).length;
        if (/(一边.{0,12}一边|步步紧逼|身陷|重重包围|斗智斗勇|生死对决|惊险绝伦|上演|却不料|不料|竟然|为了|不得不|暗中|隐藏真实身份|特务机关|王牌特工)/.test(t)) return true;
        if (cjk >= 22 && commas >= 2) return true;
        if (cjk >= 28 && commas >= 1 && /[的了在与和是被把让他她它们]/.test(t)) return true;
        return false;
    }
    function compactPlotTitle(s) {
        // 营销标签剥除后整句保留剧情介绍，不在逗号处截成半截题
        let t = String(s || '').replace(/\s+/g, ' ').trim();
        if (!t) return '';
        for (let n = 0; n < 4; n++) {
            const mm = t.match(/^[【\[]\s*([^】\]]{1,50})\s*[】\]]\s*/);
            if (!mm) break;
            const inner = (mm[1] || '').trim();
            let strip = false;
            try {
                if (typeof isMarketingBracketTag === 'function') strip = isMarketingBracketTag(inner);
                else if (typeof isEnMarketingTag === 'function') strip = isEnMarketingTag(inner);
            } catch (e) { strip = false; }
            if (!strip) {
                strip = /(?:\d{4}|最新|电影|電影|电视剧|FULL\s*MOV|HD|4K|预告|合集|全集|频道|影院|谍战|甜宠|霸总)/i.test(inner);
            }
            if (!strip) break;
            t = t.slice(mm[0].length).trim();
        }
        t = t.replace(/^(?:full\s*movies?|full\s*moive|complete\s*series)(?:\s*[·•・‧]\s*[\u4e00-\u9fff]{1,8})?\s*/i, '').trim();
        t = t.replace(/(?:\s*[【\[][^】\]]{0,40}[】\]])+\s*$/g, '').trim();
        t = t.replace(/(?:\s*#[\w\u4e00-\u9fff]+)+\s*$/g, '').trim();
        try {
            t = t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]+/gu, ' ').replace(/\s+/g, ' ').trim();
        } catch (e) {}
        // 仅去掉句号后明显营销尾巴（关注/订阅/频道），正文整句不动
        const cut = t.search(/[。！？](?=[^。！？]{0,10}(?:关注|订阅|点赞|转发|合集|全集|高清|频道|公众号))/);
        if (cut > 8) t = t.slice(0, cut + 1).trim();
        return t.length >= 2 ? t : '';
    }
    function isGenreOrMarketing(s) {
        const t = String(s || '').trim();
        if (!t) return true;
        if (isEnMarketingTag(t)) return true;
        // v12.8：年份+最新/类型 的标签（2026最新電影 / 2026最新戰爭電影）、「最新战争电影」
        const flatT = t.replace(/\s+/g, '');
        if (/^\d{4}(?:最新|熱門|热门|热门推荐|必看)?(?:战争|戰爭|动作|動作|犯罪|悬疑|喜剧|愛情|爱情|剧情|紀錄|纪录|动画|動畫|恐怖|科幻|枪战|槍戰)?(?:电影|電影|大片|电视剧|電視劇|网剧|網劇|战争剧|戰爭劇|抗战剧|抗戰劇|连续剧|連續劇|剧|劇|综艺|綜藝|动漫|動漫)?$/.test(flatT)) return true;
        if (/^(?:\d{4})?.{0,6}(?:最新|热播|熱播).{0,8}(?:剧|劇|电影|電影)$/.test(flatT) && flatT.length <= 16) return true;
        if (/^(?:最新|爆款|热播|熱播)?(?:战争|戰爭|动作|動作|犯罪|悬疑|喜剧|愛情|爱情|剧情|紀錄|纪录)?(?:电影|電影|大片|电视剧|電視劇)$/.test(flatT)) return true;
        if (GENRE_OR_MARKETING.test(t)) return true;
        // 「必看/推荐/热播」+ 类型词 整段也算营销（必看抗战经典剧）
        if (/^(必看|推荐|熱播|热播|爆款|最新)+/.test(t) && t.length <= 14 && !/\d/.test(t)) {
            const rest = t.replace(/^(必看|推荐|熱播|热播|爆款|最新)+/, '');
            if (!rest || GENRE_OR_MARKETING.test(rest) || /经典剧|經典劇|军旅|谍战|諜戰|年代|都市|古装|古裝|历史|歷史|电视剧|電視劇/.test(rest)) return true;
        }
        if (/^(最新|爆款|热播)?(犯罪|动作|動作|爱情|悬疑|喜剧|战争|科幻|枪战|槍戰|抗战|抗戰)*(电影|電影|大片|电视剧|网剧|经典剧|經典劇)?$/i.test(t) && t.length <= 12) return true;
        if (/(电影|電影|大片|电视剧|动作|動作|犯罪|经典剧|經典劇)/.test(t) && !/\d/.test(t) && t.length <= 10 && !/[的之与和]/.test(t)) {
            const stripped = t.replace(/最新|爆款|热播|必看|推荐|犯罪|动作|動作|爱情|悬疑|喜剧|战争|枪战|槍戰|电影|電影|大片|电视剧|华语|華語|经典剧|經典劇|抗战|抗戰/g, '');
            if (!stripped || stripped.length <= 1) return true;
        }
        return false;
    }

    function titleFromBrackets(seg) {
        const s = String(seg || '').trim();
        if (!s) return '';
        const parts = s.split(/[|｜丨／/、,，]|\s+/).map(x => x.trim()).filter(Boolean);
        let best = '';
        for (const p of parts) {
            if (isGenreOrMarketing(p)) continue;
            if (/^[\d\s.]+$/.test(p)) continue;
            if (p.length < 2 || p.length > 20) continue;
            if (!/[\u4e00-\u9fffA-Za-z]/.test(p)) continue;
            if (/最新|爆款|热播|必看|全集|在线观看|高清|推荐/.test(p) && p.length > 8) continue;
            if (/[\u4e00-\u9fff].*\d/.test(p) || /\d.*[\u4e00-\u9fff]/.test(p)) return p;
            if (/^[\u4e00-\u9fffA-Za-z0-9·•\s]{2,12}$/.test(p) && /[\u4e00-\u9fff]{2,}/.test(p)) {
                if (!best || p.length <= best.length) best = p;
            } else if (!best) best = p;
        }
        if (best && isGenreOrMarketing(best)) return '';
        return best;
    }

    function titleFromHashtags(raw) {
        const tags = String(raw || '').match(/#\s*([\u4e00-\u9fffA-Za-z0-9·•]{2,16})/g) || [];
        // 明星/类型标签不当片名；作品名标签（生死金三角、战狼2）优先
        const badTag = /^(古天乐|古天樂|张柏芝|張柏芝|刘德华|劉德華|刘亦菲|劉亦菲|杨洋|楊洋|吴彦祖|吳彥祖|吴京|吳京|甄子丹|安志杰|安志傑|谢霆锋|謝霆鋒|梁朝伟|梁朝偉|周润发|周潤發|周星驰|周星馳|成龙|成龍|李连杰|李連杰|黄晓明|黃曉明|赵薇|趙薇|范冰冰|章子怡|巩俐|鞏俐|周迅|汤唯|湯唯|彭于晏|胡歌|霍建华|霍建華|林心如|林志玲|王力宏|周杰伦|周杰倫|邓超|鄧超|孙俪|孫儷|赵丽颖|趙麗穎|杨幂|楊冪|迪丽热巴|迪麗熱巴|杨紫|楊紫|肖战|肖戰|王一博|易烊千玺|易烊千璽|约翰拉达尔斯基|約翰拉達爾斯基|拉达尔斯基|拉達爾斯基|movie|drama|电影|電影|大片|电视剧|電視劇|中国电视剧|中國電視劇|华语电影|華語電影|香港动作电影|香港動作電影|华语|華語|香港|预告|花絮|合集|正片|高清|解说|解說|剪辑|剪輯|枪战|槍戰|犯罪|动作|動作|反恐|特战|特戰)$/i;
        let best = '';
        let bestScore = -1;
        for (const tag of tags) {
            const p = tag.replace(/^#\s*/, '').trim();
            if (badTag.test(p)) continue;
            if (isGenreOrMarketing(p)) continue;
            if (!/^[\u4e00-\u9fffA-Za-z0-9·•]{2,12}$/.test(p)) continue;
            if (!/[\u4e00-\u9fff]/.test(p)) continue;
            // 评分：带数字续作（戰狼4）优先；片名感词加分；纯人名已在 badTag 过滤
            let score = p.length;
            if (/\d/.test(p)) score += 20;
            if (/^[\u4e00-\u9fff]{2,8}\d{0,2}$/.test(p)) score += 5;
            if (/(金三角|战狼|戰狼|行动|行動|风云|風雲|风声|風聲|无间道|無間道|毒战|毒戰|寒战|寒戰|红海|紅海|流浪地球|狂飙|狂飆|繁花|长相思|長相思)/.test(p)) score += 25;
            if (score > bestScore) { bestScore = score; best = p; }
        }
        return best;
    }


    // v6.8.25：YT 再修
    // - 《书名》整段保留（含冒号副标，如《赵云传：遥遥云汉》）
    // - 行首「剧名 ▶EP01」/「【剧名 English】EP01」（不为人知的故事）
    // - 「鴻門宴（下）| 一席之間…」优先取首段剧名，不取竖线后描述句
    function extractYtMarketTitle(raw) {
        let t = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length < 4) return null;

        t = t.replace(/\s*[#＃]\s*4K\b/ig, ' ')
             .replace(/\s*(粵語中字|粤语中字|中英雙字|中英双字|中字|简中|繁中)\s*/g, ' ')
             .replace(/\s+/g, ' ').trim();

        let episode = '';
        const setEp = (n, unit) => {
            const x = parseInt(n, 10);
            if (x >= 1 && x <= 9999) episode = '第' + x + (unit || '集');
        };

        // v6.8.49：第N季第M集/期 优先识别，并把季集从标题里剥离，避免季号并进剧名
        let seM = t.match(/第\s*(\d{1,3})\s*季\s*第\s*0*(\d{1,4})\s*([集话期章])?/);
        if (seM) {
            episode = '第' + seM[1] + '季第' + parseInt(seM[2], 10) + (seM[3] || '集');
            t = t.replace(seM[0], ' ').replace(/\s+/g, ' ').trim();
        }
        let epM = t.match(/第\s*0*(\d{1,8})\s*([集话期章])\s*([上下])?/);
        if (!episode && epM) episode = '第' + parseInt(epM[1], 10) + epM[2] + (epM[3] || '');
        if (!episode) {
            // v6.8.65：EP7上 / EP7下 等综艺半集标记，保留「上/下」
            epM = t.match(/(?:▶\s*)?(?:EP|Ep)\s*[.#:\-]?\s*0*(\d{1,3})\s*([上下])?/i);
            if (epM) episode = 'EP' + parseInt(epM[1], 10) + (epM[2] || '');
            if (!episode) {
                const seM2 = t.match(/\bS\s*(\d{1,2})\s*[Eex]\s*(\d{1,3})(?:\s*[-–]?\s*(\d))?\b/i);
                if (seM2) {
                    episode = 'S' + pad2(seM2[1]) + 'E' + pad2(seM2[2]);
                    if (seM2[3]) episode += '-' + seM2[3];
                }
            }
        }
        // 01/20 先于「| 前裸数字」
        if (!episode) {
            epM = t.match(/(?:^|[|\s｜丨#＃])0*(\d{1,3})\s*[\/／]\s*\d{1,3}\b/);
            if (epM) setEp(epM[1]);
        }
        if (!episode) {
            epM = t.match(/(?:^|[\s\/|｜丨])(?:ep|e)\s*0*(\d{1,3})(?=\s*[▶|]|\s|$)/i)
                || t.match(/[A-Za-z]\s*ep\s*0*(\d{1,3})\b/i)
                || t.match(/(?<![\/／\d])\b0*(\d{1,3})\s*(?=[▶✨⭐️]|[|｜丨])/);
            if (epM) setEp(epM[1]);
        }
        if (!episode) {
            epM = t.match(/[》】]\s*0*(\d{1,3})(?=\D|$)/);
            if (epM) setEp(epM[1]);
        }

        const junkPrefix = /^(香港|台湾|台灣)?(警匪|动作|動作|爱情|悬疑|喜剧|犯罪|谍战|諜戰)?(电视剧|電視劇|电影|電影|剧)?(線上看|线上看|在线看|在線看|免费看|免費看)?$/;
        const isJunkName = (s) => {
            const x = String(s || '').trim();
            if (!x || isGenreOrMarketing(x)) return true;
            if (junkPrefix.test(x)) return true;
            // 站点/频道营销前缀（香港警匪電視劇線上看）
            if (/(線上|线上|在线|在線|免费看|免費看|電視劇|电视剧|电影|電影).{0,4}(看|播)/.test(x)) return true;
            if (/(線上看|线上看|在线观看|在線觀看|免费在线|免費在線|電視劇線上|电视剧线上|警匪電視劇|警匪电视剧)/.test(x)) return true;
            if (/^(ENGSUB|MULTI\s*SUB|HARD\s*SUB|4K|HD|FHD|YOUKU|Mini\s*Drama)$/i.test(x)) return true;
            if (/[，,。！!？?]/.test(x)) return true;
            // v6.8.46：长叙述句不再因「的/了」直接当垃圾名（交给显示层控制长度）
            // if (x.length > 14 && /的|了|在|与|和|如何|之間|之间/.test(x)) return true;
            if (/(警匪|動作|动作|最新|热播|熱播).*(劇|剧|電影|电影)/.test(x) && x.length >= 8) return true;
            return false;
        };
        // 演员名常见 2–3 字，单独出现时不作为剧名（有更长片名时）
        const likelyPerson = (s) => /^[\u4e00-\u9fff]{2,3}$/.test(s) && /[余金黄轩乐晨译伟华强丽颖幂凯洋芝乐]/.test(s);

        // 0) 《书名》整段（含：副标）
        // v6.8.65：综艺常见「《现在就出发 第4季》EP7上：长描述...」→ 标题取书名，集数取 EP7上，截掉冒号后营销文
        let m = t.match(/《\s*([^》]{2,40}?)\s*》/);
        if (m) {
            let title = m[1].replace(/\s+/g, ' ').trim();
            // 去掉书名里夹的纯英文副标尾（可选保留中文）
            const cnOnly = title.match(/^([\u4e00-\u9fff：:·•\-—\d]{2,30})/);
            if (cnOnly) title = cnOnly[1].replace(/[：:]+$/g, '').trim();
            if (!episode) {
                const after = t.slice(t.indexOf(m[0]) + m[0].length);
                // EP7上 / EP7下 / EP07 / 第7期上 …
                let em = after.match(/^\s*(?:EP|Ep)\s*[.#:\-]?\s*0*(\d{1,3})\s*([上下])?/i);
                if (em) {
                    episode = 'EP' + parseInt(em[1], 10) + (em[2] || '');
                } else {
                    em = after.match(/^\s*第\s*0*(\d{1,8})\s*([集话期章])?\s*([上下])?/);
                    if (em) episode = '第' + parseInt(em[1], 10) + (em[2] || '集') + (em[3] || '');
                    else {
                        em = after.match(/^(?:[\s\u2600-\u27BF★☆✦✧·•・‧]|[\uD800-\uDBFF][\uDC00-\uDFFF])*0*(\d{1,3})\b/);
                        if (em) setEp(em[1]);
                    }
                }
            }
            if (title.length >= 2 && !isJunkName(title)) return { title, episode };
        }

        // 0b) 【节目名…第N期】
        m = t.match(/【\s*([\u4e00-\u9fff]{2,12})[^\】]{0,24}第\s*0*(\d{1,4})\s*([集话期章])\s*】/);
        if (m) {
            const title = m[1].trim();
            if (!isJunkName(title)) {
                return { title, episode: episode || ('第' + parseInt(m[2], 10) + m[3]) };
            }
        }

        // 1) 【中文名 English】后紧跟 EP01 / 01
        // 【不为人知的故事 The Story Untold】EP01
        m = t.match(/【\s*([\u4e00-\u9fff]{2,20})(?:\s+[A-Za-z][^】]*)?】\s*(?:▶\s*)?(?:EP|Ep|E)?\s*0*(\d{1,3})\b/i);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }
        // 【类型/节目壳】若后面还有「中文剧名+集数」，不要把括号内当剧名提前返回
        m = t.match(/【\s*([\u4e00-\u9fff]{2,20})(?:\s+[A-Za-z][^】]*)?】/);
        if (m) {
            const title = m[1].trim();
            const after = t.slice(m.index + m[0].length);
            const afterTitleEp = after.match(/^\s*([\u4e00-\u9fff]{2,16})(?:\s*(?:EP|Ep|E))?(?:[\s\u2600-\u27BF★☆✦✧·•・‧【】\[\]]|[\uD800-\uDBFF][\uDC00-\uDFFF])*0*(\d{1,3})\b/i)
                || after.match(/^\s*([\u4e00-\u9fff]{2,16})(?:[\s\u2600-\u27BF★☆✦✧·•・‧【】\[\]]|[\uD800-\uDBFF][\uDC00-\uDFFF])*0*(\d{1,3})(?=\D|$)/);
            if (afterTitleEp) {
                const tn = afterTitleEp[1].trim();
                const n = parseInt(afterTitleEp[2], 10);
                if (tn.length >= 2 && n >= 1 && n <= 800 && !isJunkName(tn) && !isGenreOrMarketing(tn)) {
                    return { title: tn, episode: episode || ('第' + n + '集') };
                }
            }
            if (title.length >= 2 && !isJunkName(title) && !isGenreOrMarketing(title) && !/最新|爆款|热播|超好看|电视剧|電視劇|军旅|谍战|諜戰|首播|犯罪|悬疑|经典剧|經典劇|抗战|抗戰/.test(title)) {
                return { title, episode };
            }
        }




        // 🔥 戾刃 01| / 剧名 01| 描述
        m = t.match(/^(?:[\s\u2600-\u27BF★☆✦✧·•・‧]|[\uD800-\uDBFF][\uDC00-\uDFFF])*([\u4e00-\u9fffA-Za-z·•“”‘’「」『』]{2,20})\s*0*(\d{1,3})\s*[|｜丨／/]/);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title) && !isGenreOrMarketing(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }

        // 带引号剧名 + 集数：谋变“苍龙” 01| / 名「副题」01 |
        m = t.match(/(?:^|[】\]])\s*([\u4e00-\u9fff]{1,16}[“”‘’「」『』\"].{1,20}?[””‘’「」『』\"])\s*0*(\d{1,3})\s*(?:[|｜丨／/]|$)/);
        if (m) {
            const title = m[1].replace(/\s+/g, '').trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }
        m = t.match(/^([\u4e00-\u9fff]{1,16}[“”‘’「」『』\"].{1,20}?[””‘’「」『』\"])\s*0*(\d{1,3})\s*(?:[|｜丨／/]|$)/);
        if (m) {
            const title = m[1].replace(/\s+/g, '').trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }

        // TVB/港剧等营销长标题：【标签】中文名(粵語版)English▶EP01 描述…
        // 例：【2025TVB最新港劇】獨身女王(粵語版)Lady Liberty▶EP01 佘詩曼…
        m = t.match(/(?:^|[】\]])\s*([\u4e00-\u9fff]{2,16})(?:\s*[（(][^）)]{0,20}[）)])?\s*(?:[A-Za-z][A-Za-z0-9\s:'\-\.]{0,48})?\s*[▶►·•･]?\s*(?:EP|Ep|E)\s*[.#:\-]?\s*0*(\d{1,3})\b/i);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title) && !isGenreOrMarketing(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }
        // 无三角符：中文名(版本) English EP01
        m = t.match(/(?:^|[】\]])\s*([\u4e00-\u9fff]{2,16})(?:\s*[（(][^）)]{0,20}[）)])?\s+[A-Za-z][A-Za-z0-9\s:'\-\.]{1,48}?\s+(?:EP|Ep|E)\s*[.#:\-]?\s*0*(\d{1,3})\b/i);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title) && !isGenreOrMarketing(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }

        // 2) 行首：剧名 ▶EP01 / 剧名 EP01 The English
        // 不为人知的故事 ▶EP01 The Story Untold |
        m = t.match(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}🔥⭐️]*([\u4e00-\u9fff]{2,20})\s*[▶►]?\s*(?:EP|Ep|E)\s*0*(\d{1,3})\b/iu);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }

        // 3) 】后：中文名 + 可选 /英文 + 集数（支持「川军铁誓01」无空格粘连）
        m = t.match(/】\s*([\u4e00-\u9fff]{2,16})(?:\s*[\/／]\s*[A-Za-z][A-Za-z0-9\s:\-]{0,28})?(?:\s+(?:The\s+)?[A-Za-z][A-Za-z0-9:\s]{0,36})?(?:[\s\u2600-\u27BF★☆✦✧·•・‧【】\[\]]|[\uD800-\uDBFF][\uDC00-\uDFFF])*0*(\d{1,3})(?=\D|$)/);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }
        m = t.match(/】\s*([\u4e00-\u9fff]{2,16})(?:\s*[\/／]\s*[A-Za-z][A-Za-z0-9\s:\-]{0,28})?(?:\s+(?:The\s+)?[A-Za-z][A-Za-z0-9:\s]{0,36})?(?=\s*[|｜丨／/\s0-9]|$)/);
        if (m) {
            const title = m[1].trim();
            if (title.length >= 2 && !isJunkName(title)) return { title, episode };
        }

        // 4) 行首中文 + 英文 + epNN
        m = t.match(/^([\u4e00-\u9fff]{2,16})\s+(?:[A-Za-z][A-Za-z0-9\s:\-]{0,40}?)?\s*(?:ep|e)\s*0*(\d{1,3})\b/i);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }

        // 5) 竖线分段：优先首段「鴻門宴（下）」，跳过描述句
        const pipeParts = t.split(/[|｜丨]/).map(s => s.trim()).filter(Boolean);
        if (pipeParts.length >= 1) {
            const trySeg = (seg) => {
                let s = seg.replace(/#[\u4e00-\u9fffA-Za-z0-9·•]{1,16}/g, ' ').replace(/\s+/g, ' ').trim();
                if (!s) return '';
                // 鴻門宴（下）/ 鸿门宴(下)
                let sm = s.match(/^([\u4e00-\u9fff]{2,16})\s*[（(][上中下][)）]/);
                if (sm && !isJunkName(sm[1])) {
                    const full = s.match(/^([\u4e00-\u9fff]{2,16}\s*[（(][上中下][)）])/);
                    return (full ? full[1] : sm[1]).replace(/\s+/g, '');
                }
                // v6.8.46：整段是中文长句（无短剧名特征）→ 保留整段/第一句，禁止 {2,12} 硬截
                const pureLong = s.length > 14 && /^[\u4e00-\u9fffA-Za-z0-9·•\s（）()：:\-—–？?！!，,。、]{8,}$/.test(s);
                const looksShortDrama = /^[\u4e00-\u9fff]{2,16}(?:\s*[\/／]\s*[A-Za-z]|\s+0*\d{1,3}\b|$)/.test(s)
                    && s.length <= 20;
                if (pureLong && !looksShortDrama) {
                    // 去掉末尾裸集数再取句
                    const noEp = s.replace(/\s+0*\d{1,3}\s*$/, '').replace(/([\u4e00-\u9fff])0*(\d{2,3})\s*$/, '$1').trim() || s;
                    const sent = (typeof firstSentenceTitle === 'function' ? firstSentenceTitle(noEp) : '') || noEp.slice(0, 72);
                    if (sent && sent.length >= 4) return sent.trim();
                }
                // 短剧名：仅当整段较短，或后面明确跟着英文/集数
                sm = s.match(/^([\u4e00-\u9fff]{2,16})(?:\s*[\/／]\s*[A-Za-z][A-Za-z0-9\s:\-]{0,20})?(?:\s+0*\d{1,3}(?:\s*[\/／]\s*\d{1,3})?)?(?=\s*$|[|｜丨])/);
                if (sm && sm[1].length <= 16 && s.length <= sm[1].length + 24 && !isJunkName(sm[1]) && !likelyPerson(sm[1])) {
                    return sm[1].trim();
                }
                // 仍偏长：整段第一句
                if (s.length > 14) {
                    const sent = (typeof firstSentenceTitle === 'function' ? firstSentenceTitle(s) : '') || s.slice(0, 72);
                    if (sent && sent.length >= 4) return sent.trim();
                }
                return '';
            };
            // 先试第一段（剧名常在最前）
            let title = trySeg(pipeParts[0]);
            if (title) {
                if (!episode && pipeParts.length > 1) {
                    const em = pipeParts.slice(1).join(' ').match(/\b0*(\d{1,3})\s*[\/／]\s*\d{1,3}\b/)
                        || pipeParts.slice(1).join(' ').match(/(?:EP|Ep|E)\s*0*(\d{1,3})\b/i);
                    if (em) setEp(em[1]);
                }
                // v6.8.46：若首段已是长叙述（>10字），用全文第一句拼更多内容，避免停在 12 字
                if (title.length > 10 && pipeParts.length >= 2) {
                    const wider = firstSentenceTitle(t);
                    if (wider && wider.length > title.length) title = wider;
                }
                return { title, episode };
            }
            for (let i = 1; i < pipeParts.length; i++) {
                title = trySeg(pipeParts[i]);
                if (title) {
                    if (!episode) {
                        const em = pipeParts[i].match(/\b0*(\d{1,3})\s*[\/／]\s*\d{1,3}\b/) || pipeParts[i].match(/\b0*(\d{1,3})\b/);
                        if (em) setEp(em[1]);
                    }
                    return { title, episode };
                }
            }
        }

        // 6) 【English 中文名】兜底
        const brackets = t.match(/【([^】]{2,50})】/g) || [];
        for (const b of brackets) {
            const inner = b.slice(1, -1).trim();
            if (isGenreOrMarketing(inner)) continue;
            const cn = inner.match(/[\u4e00-\u9fff]{2,20}/g) || [];
            const cnPick = cn.find(x => !isJunkName(x) && !likelyPerson(x) && !/最新|爆款|热播|超好看|电视剧|電視劇|军旅剧|谍战|諜戰|年代|首播|犯罪|悬疑/.test(x));
            if (cnPick) {
                if (!episode) {
                    const after = t.slice(t.indexOf(b) + b.length);
                    const em = after.match(/(?:▶\s*)?(?:EP|Ep|E|ep)\s*[.#:\-]?\s*0*(\d{1,3})\b/i)
                        || after.match(/^\s*0*(\d{1,3})\b/);
                    if (em) setEp(em[1]);
                }
                return { title: cnPick, episode };
            }
        }

        // 7) 行末 | 好六26
        m = t.match(/[|｜丨]\s*([\u4e00-\u9fff]{2,16})0*(\d{1,3})\s*$/);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }

        // v6.8.46：营销长标题兜底 —— 竖线前 / 第一句，避免上层再走 12 字 head 截断
        {
            const sent = (typeof firstSentenceTitle === 'function' ? firstSentenceTitle(t) : '') || '';
            if (sent && sent.length >= 6) {
                const cjk = (sent.match(/[\u4e00-\u9fff]/g) || []).length;
                if (cjk >= 6) return { title: sent, episode };
            }
        }

        return null;
    }


    // v6.8.26：找不到具体剧名时，取完整第一句（到逗号/句号前），避免「花41元从中国坐火车去蒙」被截断
    // v11.8.5.5：纯剧情简介走 compactPlotTitle，避免竖排一整篇
    function firstSentenceTitle(raw) {
        let s = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!s) return '';
        s = s.replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}🔥⭐️✨]+/u, '').trim();
        try {
            const stripped = s.replace(/^[【\[][^】\]]{0,50}[】\]]\s*/, '').trim();
            if (typeof isPlotSynopsis === 'function' && isPlotSynopsis(stripped)) {
                const c = (typeof compactPlotTitle === 'function') ? compactPlotTitle(stripped) : '';
                if (c) return c;
            }
        } catch (e) {}
        // 去掉常见频道尾巴与话题标签
        s = s.replace(/\s*[-—|_]?\s*YouTube\s*$/i, '').trim();
        s = s.replace(/[#＃]\s*[\u4e00-\u9fffA-Za-z0-9_·•]{1,24}/g, ' ').replace(/\s+/g, ' ').trim();
        // v6.8.46：竖排约 3 列，上限约 72 字；竖线前若已是长叙述则继续拼后段
        const MAX_SENT = 72;
        if (s.includes('|') || s.includes('｜') || s.includes('丨')) {
            const parts = s.split(/[|｜丨]/).map(x => x.trim()).filter(Boolean);
            const pre = parts[0] || '';
            const preCjk = (pre.match(/[\u4e00-\u9fff]/g) || []).length;
            // 前段很短且像剧名 → 只取前段
            if (preCjk >= 2 && preCjk <= 10 && pre.length <= 12 && !/[的了在与和是被把让]/.test(pre)) {
                return pre;
            }
            // 否则拼接前几段
            let acc = '';
            for (const p of parts) {
                const next = acc ? (acc + ' ' + p) : p;
                if (next.length > MAX_SENT) {
                    if (!acc) acc = p.slice(0, MAX_SENT);
                    break;
                }
                acc = next;
                if (acc.length >= 40) break;
            }
            s = acc || s;
        }
        let m = s.match(/^(.{4,72}?)[。！？!?；;]/);
        if (m) return m[1].trim();
        m = s.match(/^(.{4,72}?)[？?]/);
        if (m) return m[1].trim();
        m = s.match(/^(.{16,56}?)[，,]/);
        if (m && m[1].length >= 16) return m[1].trim();
        if (s.length <= MAX_SENT) return s;
        return s.slice(0, MAX_SENT).trim();
    }

    
    function extractShortDramaInfo(raw) {
        if (!raw) return null;
        let s = String(raw).replace(/\s+/g, ' ').trim();
        if (!s) return null;
        s = s.replace(/^(?:Watch\s+the\s+latest|Watch\s+now|Streaming\s+now|ENG\s*SUB|English\s*Sub(?:titles)?)\s*[:\-–]?\s*/i, '').trim();
        s = s.replace(/^(?:Mini\s*Drama|Short\s*Drama|Vertical\s*Drama)\s*[:\-–]?\s*/i, '').trim();
        // 勿用 /g 的 .test()：会推进 lastIndex，随后 replace 可能漏剥首个标签
        const TYPE_RE = /[【\[]?\s*(?:短剧|微短剧|竖屏短剧|漫剧|动态漫|短篇|Mini\s*Drama|Short\s*Drama)\s*[】\]]?/i;
        const hadType = TYPE_RE.test(s);
        s = s.replace(/[【\[]?\s*(?:短剧|微短剧|竖屏短剧|漫剧|动态漫|短篇|Mini\s*Drama|Short\s*Drama)\s*[】\]]?/gi, ' ').replace(/\s+/g, ' ').trim();
        let ep = null, title = s;
        let m = s.match(/^(.*?)[\s\-–—_:：]*第\s*([0-9]{1,4}|[一二三四五六七八九十百千两零〇]+)\s*集\s*$/);
        if (m) { title = m[1].trim(); ep = m[2]; }
        else {
            m = s.match(/^(.*?)[\s\-–—_:：]*(?:EP|Ep|ep|E)\s*\.?\s*([0-9]{1,4})\s*$/);
            if (m) { title = m[1].trim(); ep = m[2]; }
            else if (hadType) {
                m = s.match(/^(.*?)[\s\-–—_:：]*([0-9]{1,4})\s*集\s*$/);
                if (m) { title = m[1].trim(); ep = m[2]; }
            }
        }
        title = title.replace(/[\s\-–—_:：]+$/g, '').trim();
        if (!title || title.length < 1) return null;
        if (ep != null) {
            const n = parseInt(String(ep).replace(/[^\d]/g, ''), 10);
            if (n > 2000) return null;
        }
        // 无短剧类型标签且未解析出集数 → 不把整段当短剧（避免抢 YouTube 营销剥离）
        if (!hadType && (ep == null || ep === '')) return null;
        if (!hadType && /[|｜丨]/.test(title) && title.length > 24) return null;
        if (!hadType && /【[^】]{2,40}】/.test(title) && /最新|爆款|热播|抗战|战争剧|电视剧/.test(title)) return null;
        return { title: title, episode: ep };
    }

    function extractWorkTitleAndEpisode(raw) {
        let t = stripSiteTails(raw);
        if (!t) return { title: '', episode: '' };

        // 短剧/漫剧优先：【短剧】名第N集 / EP / 英文壳
        try {
            const sd = extractShortDramaInfo(t);
            if (sd && sd.title) {
                return {
                    title: sd.title,
                    episode: sd.episode != null && sd.episode !== '' ? String(sd.episode) : '',
                };
            }
        } catch (e) { /* ignore */ }

        // v6.8.50：中文剧名里拼了日期等长数字串（如《王牌对王牌》第2期20160205）→ 保留完整标题，整段横排
        if (/\d{5,}/.test(t) && (/《[^》]{2,20}》/.test(t) || /第\s*\d{1,4}\s*[集话期章]/.test(t))) {
            const keep = t.replace(/[《》【】]/g, ' ').replace(/[|｜]/g, ' ').replace(/\s+/g, ' ').trim();
            if (keep.length >= 6 && keep.length <= 80) return { title: keep, episode: '' };
        }

        // v12.8：先剥「【2026最新電影】」这类年份+类型标签（营销规则别把它当片名），营销感叹词也别当片名
        t = t
            .replace(/[【\[][^】\]]{0,36}(?:\d{4}|最新|必看|硬核|热播|熱播|高清|超清|藍光|蓝光|4K|HD|中字|字幕|完整版|全集|合集|预告|花絮|解說|解说|推薦|推荐|战争剧|戰爭劇|抗战剧|抗戰劇|谍战|諜戰|谍战剧|諜戰劇|军旅|軍旅|权谋|權謀|网剧|電視劇|电视剧|电影|電影|劇|剧)[^】\]]{0,36}[】\]]/g, ' ')
            .replace(/[【\[]\s*(?:full|movie|moive|film|episode|episodes|drama|series|complete|hd|4k|1080p|720p|480p|official|trailer|teaser|clip|subtitled|eng\s*sub|dubbed|anime|cartoon|documentary|short|online|watch|free)(?:\s+(?:full|movie|moive|film|episode|hd|4k|1080p|720p|complete|series|official|trailer|sub|subtitled|dubbed|anime|short|clip|online|watch|free))*(?:\s*[·•・‧/\-]\s*[\u4e00-\u9fff]{1,8})?\s*[】\]]/gi, ' ')
            .replace(/[【\[]\s*(?:full\s*movies?|full\s*moive|complete\s*series|official\s*trailer)[^】\]]{0,20}[】\]]/gi, ' ')
            .replace(/[【\[]\s*[^】\]]{0,40}[】\]]/g, function (m) {
                const inner = m.replace(/^[【\[]\s*|\s*[】\]]$/g, '');
                try {
                    if (typeof isMarketingBracketTag === 'function' && isMarketingBracketTag(inner)) return ' ';
                } catch (e) {}
                return m;
            })
            .replace(/^(?:太燃了|太爽了|太炸了|必看|强烈推荐|強烈推薦|超燃|燃爆|炸裂|震撼)[！!，,、:：\s]*/, ' ')
            .replace(/\s+/g, ' ').trim() || t;
        // 正文开头就是「片名+集数」（如 六扇门凶案录01 | …）时优先正文，别让【主题】抢走片名
        if (!/[《〈]/.test(t)) {
            const lead = t
                .replace(/^[【\[][^】\]]{0,40}[】\]]\s*/, '')
                .replace(/^(?:[\s\u2600-\u27BF★☆✦✧·•・‧【】\[\]]|[\uD800-\uDBFF][\uDC00-\uDFFF])+/g, '')
                .trim();
            const leadM = lead.match(/^(?:[\s\u2600-\u27BF★☆✦✧·•・‧]|[\uD800-\uDBFF][\uDC00-\uDFFF])*([\u4e00-\u9fffA-Za-z·•“”‘’「」『』\"\'《》〈〉]{2,28}?)(?:[\s\u2600-\u27BF★☆✦✧·•・‧【】\[\]]|[\uD800-\uDBFF][\uDC00-\uDFFF])*0*(\d{1,3})\s*[|｜丨／/]/);
            if (leadM) {
                const lt = leadM[1].replace(/[\s\-—_]+$/g, '').trim();
                const ln = parseInt(leadM[2], 10);
                if (lt.length >= 2 && ln >= 1 && ln <= 800 && !isGenreOrMarketing(lt)) {
                    return { title: lt, episode: '第' + ln + '集' };
                }
            }
        }
        // 书名号（《》/〈〉）里的片名最可靠，优先于营销长标题规则
        let bookTitle = '';
        const book = t.match(/[《〈]([^》〉]{2,20})[》〉]/);
        if (book) {
            const inner = book[1].trim();
            if (inner && !isGenreOrMarketing(inner) && !/最新|爆款|热播|全集/.test(inner)) bookTitle = inner;
        }
        if (!bookTitle) {
            // YouTube/解说频道营销长标题：先走专用规则
            try {
                const yt = extractYtMarketTitle(t);
                if (yt && yt.title && yt.title.length >= 2) return yt;
            } catch (e) {}
        }

        let bracketTitle = '';
        const allBrackets = t.match(/【[^】]{1,40}】/g) || [];
        for (const b of allBrackets) {
            const cand = titleFromBrackets(b.slice(1, -1));
            if (cand && !isGenreOrMarketing(cand)) { bracketTitle = cand; break; }
        }

        const hashTitle = titleFromHashtags(t);

        let body = t
            .replace(/《[^》]{1,20}》/g, ' ')
            .replace(/【[^】]{0,40}】/g, ' ')
            .replace(/\[[^\]]{0,40}\]/g, ' ')
            .replace(/#\s*[\u4e00-\u9fffA-Za-z0-9·•]{1,16}/g, ' ');
        try { body = body.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' '); } catch (e) {}
        body = body.replace(/\s+/g, ' ').trim();

        let episode = '';
        // v6.8.49：第N季第M集/期 优先识别；v11.9.0.4.2.34 季号归入剧名（如「王牌对王牌第7季」），
        // episode 只保留集号，季号片段不从正文剥离，避免剧名丢季、集数变成「第七季第四期」。
        let seBody = body.match(/第\s*(\d{1,3})\s*季\s*第\s*0*(\d{1,4})\s*([集话期章])?/);
        if (seBody) {
            const seasonNo = seBody[1];
            episode = '第' + parseInt(seBody[2], 10) + (seBody[3] || '集');
            body = body.replace(seBody[0], '第' + seasonNo + '季').replace(/\s+/g, ' ').trim();
        }
        let epM = body.match(/(?:^|[\s|｜丨])第\s*0*(\d{1,4})\s*([集话期章])/);
        if (!episode && epM) episode = '第' + parseInt(epM[1], 10) + epM[2];
        if (!episode) {
            epM = body.match(/(?:^|[\s|｜丨\-—_])(?:EP|Ep)\.?\s*0*(\d{1,3})\b/i);
            if (epM) episode = 'EP ' + pad2(epM[1]);
        }
        if (!episode) {
            const seM = body.match(/\bS\s*(\d{1,2})\s*[Eex]\s*0*(\d{1,3})\b/i);
            if (seM) episode = 'S' + pad2(seM[1]) + 'E' + pad2(seM[2]);
        }


        if (bookTitle && !episode) {
            try {
                const bIdx = t.search(/[《〈][^》〉]{2,20}[》〉]/);
                if (bIdx >= 0) {
                    const bm = t.slice(bIdx).match(/[《〈][^》〉]{2,20}[》〉]/);
                    if (bm) {
                        const after = t.slice(bIdx + bm[0].length);
                        // 《功夫姊妹》01 |  / 《名》 EP01 / 《名》第01集
                        let em = after.match(/^(?:[\s\u2600-\u27BF★☆✦✧·•・‧【】\[\]]|[\uD800-\uDBFF][\uDC00-\uDFFF])*(?:EP|Ep|E)?\s*[.#:\-]?\s*0*(\d{1,3})\b/i);
                        if (!em) em = after.match(/^(?:[\s\u2600-\u27BF★☆✦✧·•・‧]|[\uD800-\uDBFF][\uDC00-\uDFFF])*第\s*0*(\d{1,4})\s*([集话期章])?/);
                        if (em) {
                            const n = parseInt(em[1], 10);
                            if (n >= 1 && n <= 800) episode = em[2] ? ('第' + n + em[2]) : ('第' + n + '集');
                        }
                    }
                }
            } catch (e) {}
        }
        if (bookTitle) return { title: bookTitle, episode };
        if (bracketTitle) return { title: bracketTitle, episode };

        // 正文优先：资本女王42 | 描述  /  资本女王 42 | 描述（紧贴数字，无空格）
        let m = body.match(/^([\u4e00-\u9fffA-Za-z·•“”‘’「」『』\"\'《》〈〉]{2,28}?)(?:[\s\u2600-\u27BF★☆✦✧·•・‧【】\[\]]|[\uD800-\uDBFF][\uDC00-\uDFFF])*0*(\d{1,3})\s*[|｜丨／/]/);
        if (m) {
            const title = m[1].replace(/[\s\-—_]+$/g, '').trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isGenreOrMarketing(title) && !/打响|以血|瓜分|全球|最新/.test(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }
        m = body.match(/^(.{2,24}?)\s*[\-—_]?\s*0*(\d{1,3})\s*[|｜丨／/]\s*/);
        if (m) {
            const title = m[1].replace(/[\s\-—_]+$/g, '').trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isGenreOrMarketing(title) && !/打响|以血|瓜分|全球|最新/.test(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }
        // 无竖线：资本女王42 描述
        m = body.match(/^([\u4e00-\u9fffA-Za-z·•]{2,16})0*(\d{1,3})(?=\s|[，,。！!：:？?]|$)/);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 200 && !(n >= 1900 && n <= 2099) && !isGenreOrMarketing(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }
        m = body.match(/^(.{2,24}?)\s*第\s*0*(\d{1,4})\s*([集话期章])/);
        if (m) {
            const title = m[1].replace(/[\s\-—_]+$/g, '').trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isGenreOrMarketing(title)) {
                return { title, episode: '第' + n + m[3] };
            }
        }
        m = body.match(/^(.{2,40}?)\s+\bS\s*\d{1,2}\s*[Eex]\s*0*(\d{1,3})\b/i);
        if (m) {
            const title = m[1].replace(/[\s\-—_|]+$/g, '').trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800) return { title, episode: episode || ('第' + n + '集') };
        }
        m = body.match(/^([\u4e00-\u9fffA-Za-z0-9·•]{2,16})\s+0*(\d{1,3})(?=\s|[|｜丨，,。！!：:？?]|$)/);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (n >= 1 && n <= 200 && !(n >= 1900 && n <= 2099) && !isGenreOrMarketing(title) && !/打响|瓜分|全球/.test(title)) {
                return { title, episode: episode || ('第' + n + '集') };
            }
        }

        let base = body.split(/[|｜丨]/)[0].trim();
        base = base.split(/[？?！!]/)[0].trim();
        base = base.replace(/\s*(剧情|战争|动作|動作|爱情|悬疑|喜剧|恐怖|科幻|纪录片|电影|電影|大片)(\s+|$)/g, ' ').replace(/\s+/g, ' ').trim();
        // v12.8：去掉「古装剧 / 悬疑电影 / 科幻片」这类内容修饰（含括号注记与「剧版/电影版」）
        base = base.replace(/(?:古装|古裝|悬疑|懸疑|科幻|动作|動作|犯罪|爱情|愛情|喜剧|喜劇|恐怖|战争|戰爭|武侠|武俠|历史|歷史|都市|家庭|农村|農村|年代|青春|励志|勵志|冒险|冒險|惊悚|驚悚|奇幻|魔幻|剧情|劇情|纪录|紀錄|动画|動畫|伦理|倫理|谍战|諜戰|军旅|軍旅|警匪|宫廷|宮廷|穿越|甜宠|甜寵|仙侠|仙俠|言情|偶像|校园|校園|古偶|宅斗|宅鬥|权谋|權謀|探案|刑侦|刑偵|谍报|諜報|抗战|抗戰|抗日|军政|軍政|玄幻|修真|神魔|末世|灵异|靈異|美剧|美劇|日剧|日劇|韩剧|韓劇|台剧|台劇|港剧|港劇|泰剧|泰劇|国产|國產|漫威|好莱坞|好萊塢|僵尸|殭屍|丧尸|喪屍|驱魔|驅魔|巫术|巫術|怪谈|怪談|神话|神話|传说|傳說|民间|民間|盗墓|盜墓|法医|法醫|缉毒|緝毒|卧底|臥底|反恐|黑帮|黑幫|黑道|枪战|槍戰|功夫|江湖|修仙|修真|快穿|系统|系統|无限流|無限流|密室|推理|灾难|災難|末日|求生|生存|特种兵|特種兵|军事|軍事|革命|红色|紅色|民国|民國|清宫|清宮|宫斗|宮鬥|宅院|宅门|宅門|职场|職場|商战|商戰|豪门|豪門|虐恋|虐戀|恋爱|戀愛|成长|成長|亲子|親子|儿童|兒童|特摄|特攝|机甲|機甲|竞技|競技|电竞|電競|体育|體育|篮球|籃球|足球|排球|游泳|羽球|乒乓|棋牌|美食|旅游|旅遊|真人秀|脱口秀|脫口秀|选秀|選秀|访谈|訪談|纪录片|紀錄片|传记|傳記|纪实|紀實|科教|普法|戏曲|戲曲|京剧|京劇|越剧|粵劇|粤剧|歌剧|歌劇|音乐剧|音樂劇|舞台剧|舞台劇|话剧|話劇|相声|相聲|小品|竖屏|豎屏|华语|華語|欧美|歐美|港产|港產|印度|土耳其|土耳其剧){1,3}(?:剧|劇|电影|電影|片|大片|纪录片|紀錄片|综艺|綜藝|动画|動畫)/g, ' ')
            .replace(/(?:电影版|電影版|剧版|劇版|动画版|動畫版|网剧版|網劇版|大剧|大劇|微短剧|微短劇)/g, ' ')
            .replace(/[(（](?:电视剧|電視劇|电影|電影|剧集|劇集|网剧|網劇|动画|動畫|短片)[)）]/g, ' ')
            .replace(/\s+/g, ' ').trim() || base;
        if (/化身|卧底|臥底|深入|揭开|揭開|讲述|講述|一場|一场|引爆|联手|聯手|反击|反擊|曝光|火拼|對決|对决|震撼上演/.test(base)) {
            // 营销长文案：优先用 #作品名 标签，避免取到开头明星名（古天乐、张柏芝…）
            if (hashTitle) return { title: hashTitle, episode };
            const personRe = /古天乐|古天樂|张柏芝|張柏芝|刘德华|劉德華|刘亦菲|劉亦菲|杨洋|楊洋|吴彦祖|吳彥祖|吴京|吳京|甄子丹|安志杰|安志傑|谢霆锋|謝霆鋒|梁朝伟|梁朝偉|周润发|周潤發|周星驰|周星馳|成龙|成龍|李连杰|李連杰|黄晓明|黃曉明|赵薇|趙薇|范冰冰|章子怡|巩俐|鞏俐|周迅|汤唯|湯唯|彭于晏|胡歌|霍建华|霍建華|林心如|林志玲|王力宏|周杰伦|周杰倫|邓超|鄧超|孙俪|孫儷|赵丽颖|趙麗穎|杨幂|楊冪|迪丽热巴|迪麗熱巴|杨紫|楊紫|肖战|肖戰|王一博|易烊千玺|易烊千璽|约翰拉达尔斯基|約翰拉達爾斯基|拉达尔斯基|拉達爾斯基/;
            const cn = base.match(/[\u4e00-\u9fff]{2,8}/g) || [];
            const pick = cn.find(x => !isGenreOrMarketing(x) && !personRe.test(x) && !/化身|卧底|臥底|深入|揭开|揭開|刘德|劉德|吴彦|吳彦|吴京|吳京|甄子|安志|幕后|幕後|毒枭|毒梟|毒窟|交易|帝国|帝國|人性|黑暗|恐怖|份子|致命|危机|危機|特種|特种|战车|戰車|直升|防线|防線|决战|決戰|联手|聯手|曝光|火拼/.test(x));
            if (pick) return { title: pick, episode };
        }
        if (base.length > 16) {
            // 长营销文：有可靠 #片名 时直接用，避免 head 截到明星名
            if (hashTitle) return { title: hashTitle, episode };
            // 描述性长标题（旅行/解说 vlog）：取完整第一句，勿截成 12 字半截
            const descriptive = /从.{0,6}(坐|去|到|来|來)|怎么样|怎么样了|怎么样了|如何|真实生活|亲身体验|花\d+元|花费|带你|探访|探秘|实测|挑战/.test(base)
                || (/[，,]/.test(base) && base.length > 20);
            if (descriptive) {
                const sent = firstSentenceTitle(base) || firstSentenceTitle(t) || firstSentenceTitle(raw);
                if (sent && sent.length >= 4) return { title: sent, episode };
            }
            // 全英文长标题（无中文叙述词）通常是完整片名，保留整段，不按首词截断
            if (!/[\u4e00-\u9fff]/.test(base)) {
                return { title: base, episode };
            }
            const personRe = /古天乐|古天樂|张柏芝|張柏芝|刘德华|劉德華|刘亦菲|劉亦菲|杨洋|楊洋|吴彦祖|吳彥祖|吴京|吳京|甄子丹|安志杰|安志傑|谢霆锋|謝霆鋒|梁朝伟|梁朝偉|周润发|周潤發|周星驰|周星馳|成龙|成龍|李连杰|李連杰|黄晓明|黃曉明|赵薇|趙薇|范冰冰|章子怡|巩俐|鞏俐|周迅|汤唯|湯唯|彭于晏|胡歌|霍建华|霍建華|林心如|林志玲|王力宏|周杰伦|周杰倫|邓超|鄧超|孙俪|孫儷|赵丽颖|趙麗穎|杨幂|楊冪|迪丽热巴|迪麗熱巴|杨紫|楊紫|肖战|肖戰|王一博|易烊千玺|易烊千璽|约翰拉达尔斯基|約翰拉達爾斯基|拉达尔斯基|拉達爾斯基/;
            const head = base.match(/^[\u4e00-\u9fffA-Za-z0-9·•]{2,12}/);
            if (head && !isGenreOrMarketing(head[0]) && !personRe.test(head[0]) && !/最新|爆款|打响|以血|守护|瓜分/.test(head[0])) {
                base = head[0];
            } else {
                const cn = base.match(/[\u4e00-\u9fff]{2,12}/g) || [];
                const pick = cn.find(x => !isGenreOrMarketing(x) && !personRe.test(x) && !/最新|爆款|热播|全球|一夜|瓜分|打响|中国|抗日|第一枪|血肉|守护|东北|山河|剧情|战争/.test(x));
                if (pick) base = pick;
            }
        }
        // v6.8.68：单位数紧贴剧名（王牌对王牌2）保留；仅空白后的集数或 2 位及以上紧贴数字才剥
        base = base.replace(/\s+0*\d{1,3}\s*$/, '').replace(/([\u4e00-\u9fff])0*(\d{2,3})\s*$/, '$1').trim() || base;
        if (base.length >= 2 && base.length <= 16 && !isGenreOrMarketing(base)) {
            // 原文很长却只剩短截断：改为第一句
            const rawFlat = String(raw || '').replace(/\s+/g, ' ').trim();
            if (rawFlat.length > 24 && base.length <= 12 && !/第\d|[Ee][Pp]\d|集/.test(rawFlat)) {
                const sent = firstSentenceTitle(rawFlat);
                if (sent && sent.length > base.length) return { title: sent, episode };
            }
            return { title: base, episode };
        }
        if (hashTitle) return { title: hashTitle, episode };
        // 仍无短剧名：描述类完整第一句
        {
            const sent = firstSentenceTitle(raw) || firstSentenceTitle(t);
            if (sent && sent.length >= 4) return { title: sent, episode };
        }

        const c = cleanTitle(stripSiteTails(raw));
        if (c && c.length > 16) {
            const b2 = String(raw || '').match(/《([^》]{2,20})》/);
            if (b2 && !isGenreOrMarketing(b2[1])) return { title: b2[1].trim(), episode: episode || extractEpisode(raw, '集', false) || '' };
            const h2 = titleFromHashtags(raw);
            if (h2) return { title: h2, episode: episode || extractEpisode(raw, '集', false) || '' };
            const head = c.match(/^[\u4e00-\u9fffA-Za-z0-9·•]{2,72}/);
            if (head && !isGenreOrMarketing(head[0])) return { title: head[0], episode: episode || extractEpisode(raw, '集', false) || '' };
        }
        return { title: (c && !isGenreOrMarketing(c) ? c : (hashTitle || '')), episode: episode || extractEpisode(raw, '集', false) || '' };
    }

    function getBilibiliSpecialInfo() {
        let title = '';
        let episode = '';
        let subtitle = '';
        try {
            const st = (typeof window !== 'undefined') ? (window.__INITIAL_STATE__ || null) : null;
            if (st) {
                const mi = st.mediaInfo || st.media_info || null;
                if (mi && mi.title) {
                    const x = cleanTitle(String(mi.title));
                    if (x.length >= 2) title = x;
                }
                const epInfo = st.epInfo || st.ep_info || null;
                if (epInfo) {
                    // 优先取含数字的字段：index/i 通常是集序号，title 常是当期小标题（无数字）。
                    const numSrc = [epInfo.index, epInfo.i, epInfo.title]
                        .map(x => String(x || ''))
                        .find(x => /\d/.test(x)) || String(epInfo.title || '');
                    const num = numSrc.replace(/[^\d]/g, '');
                    if (num) {
                        const unit = /期/.test(String(epInfo.title || '')) ? '期' : '集';
                        episode = '第' + parseInt(num, 10) + unit;
                    }
                }
                const vd = st.videoData || st.video_data || null;
                if (vd && vd.title && !title) {
                    const parsed = parseBilibiliTitle(String(vd.title));
                    if (parsed.title) {
                        title = parsed.title;
                        if (parsed.episode) episode = parsed.episode;
                        if (parsed.subtitle) subtitle = parsed.subtitle;
                    }
                }
                if (vd && Array.isArray(vd.pages) && vd.pages.length > 1 && !episode) {
                    let p = 1;
                    try {
                        const pm = (location.search || '').match(/[?&]p=(\d+)/i);
                        if (pm) p = Math.max(1, parseInt(pm[1], 10) || 1);
                    } catch (e) {}
                    episode = '第' + p + '集';
                }
            }
        } catch (e) {}
        if (!title) {
            const sels = [
                '[class*="mediaTitle" i]', '[class*="mediainfo_mediaTitle" i]',
                '.mediainfo_mediaTitle', '.media-title',
                '#viewbox_report h1', '.video-title', '.v-title', 'h1',
            ];
            for (const sel of sels) {
                try {
                    const el = document.querySelector(sel);
                    if (!el) continue;
                    const parsed = parseBilibiliTitle(String(el.textContent || '').replace(/\s+/g, ' ').trim());
                    if (parsed.title && parsed.title.length <= 24 && !isPureEpisodeLike(parsed.title) && !isJunkSource(parsed.title)) {
                        title = parsed.title;
                        if (parsed.episode && !episode) episode = parsed.episode;
                        if (parsed.subtitle) subtitle = parsed.subtitle;
                        break;
                    }
                } catch (e) {}
            }
        }
        if (!episode) {
            try {
                const active = document.querySelector(
                    '.video-section-list .on, .video-section-list .active, ' +
                    '[class*="multipage" i] .on, [class*="multi-page" i] .on, ' +
                    '[class*="page-list" i] .on, [class*="page-list" i] .active'
                );
                if (active) {
                    const txt = String(active.textContent || '').replace(/\s+/g, ' ').trim();
                    const mm = txt.match(/P\s*(\d{1,3})/i) || txt.match(/^(\d{1,3})\s*[、.\s]/) || txt.match(/第\s*(\d{1,3})\s*[集P]/);
                    if (mm) {
                        const n = parseInt(mm[1], 10);
                        if (n >= 1 && n <= 500) episode = '第' + n + '集';
                    }
                }
            } catch (e) {}
        }
        if (!episode) {
            try {
                const pm = (location.search || '').match(/[?&]p=(\d+)/i);
                if (pm) {
                    const n = parseInt(pm[1], 10);
                    if (n >= 1 && n <= 500) episode = '第' + n + '集';
                }
            } catch (e) {}
        }
        // 回退：播放器顶部当期标题（.bpx-player-top-title）与 document.title 里的「第N集」。
        // 剧名节点（a.mediainfo_mediaTitle）本身不带集数，集数常只出现在播内标题/标签标题。
        if (!episode) {
            try {
                const topTitle = document.querySelector('.bpx-player-top-title, [class*="player-top-title" i]');
                const topText = topTitle ? String(topTitle.textContent || '').replace(/\s+/g, ' ').trim() : '';
                const epUnit = unitHintOf(document.title) || '集';
                for (const s of [topText, String(document.title || '')]) {
                    if (!s) continue;
                    const e = extractEpisode(s, epUnit, true);
                    if (e) { episode = e; break; }
                }
                // 播内当期标题去掉集数标记后的叙述句，补为副标（如「第51集 百年孤独」→「百年孤独」）
                if (topText && !subtitle) {
                    const rest = topText.replace(/第\s*(?:\d{1,4}|[零一二两三四五六七八九十百]{1,4})\s*[集话期章][上下]?/g, '').trim();
                    if (rest && rest.replace(/[？?！!。\s]/g, '').length >= 4) subtitle = rest;
                }
            } catch (e) {}
        }
        return { title, episode, subtitle };
    }

    // B站 UGC 标题解析：整句常是「系列名+裸编号：当期小标题」。
    // 冒号前为主标题，尾部紧贴的 1~3 位裸编号提为集数（系列期号），冒号后叙述句整段保留为副标；
    // 与影视站「书名号/营销长标题」截头规则不同，不在此处截断后半句。
    function parseBilibiliTitle(raw) {
        const t = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!t) return { title: '', episode: '', subtitle: '' };
        let head = t, tail = '';
        const ci = t.search(/[：:]/);
        if (ci >= 0) { head = t.slice(0, ci); tail = t.slice(ci + 1).trim(); }
        let episode = '';
        let title = head;
        const m = head.match(/^(.*?)\s*0*(\d{1,3})(?=\s*$)/);
        if (m && parseInt(m[2], 10) >= 1 && parseInt(m[2], 10) <= 500) {
            title = m[1].trim();
            episode = '第' + parseInt(m[2], 10) + '集';
        }
        let subtitle = '';
        if (tail && tail.replace(/[？?！!。\s]/g, '').length >= 4) subtitle = tail;
        return { title, episode, subtitle };
    }


    function getIqSpecialInfo() {
        // 爱奇艺国际站 www.iq.com
        // v6.8.66：页面常见「魅影神捕 > 第1集」，需同时取出剧名与集数，避免只剩「第1集」
        let raw = '';
        // v11.9.0.4.2.95：去掉 episode-title / EpisodeTitle 这类驼峰宽子串——它们会命中
        // 二创/推荐卡片的 episodeTitleBox（板块名「精彩短视频」），不是作品名。只留播放器头部类。
        const sels = [
            '.intl-play-title', '[class*="intl-play-title" i]',
            '[class*="play-title" i]', '[class*="PlayTitle" i]',
            '[class*="album-title" i]', '[class*="AlbumTitle" i]',
            '[class*="video-title" i]', '[class*="main-title" i]',
            '[class*="title" i] h1', 'h1',
        ];
        for (const sel of sels) {
            try {
                const el = document.querySelector(sel);
                if (!el) continue;
                const x = titleTextWithoutNoise(el) || String(el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
                if (x.length >= 2 && x.length <= 200 && !isJunkSource(x) && !CARD_JUNK_RE.test(x)) { raw = x; break; }
            } catch (e) {}
        }
        // 再尝试从可能拆开的剧名节点取专辑名（有的布局剧名与集数不在同一节点）
        let albumHint = '';
        const albumSels = [
            '[class*="album-title" i]', '[class*="AlbumTitle" i]',
            '[class*="series-title" i]', '[class*="drama-title" i]',
            '[class*="play-album" i]', '[class*="video-album" i]',
            '.intl-play-title [class*="name" i]', '.intl-play-title a',
        ];
        for (const sel of albumSels) {
            try {
                const el = document.querySelector(sel);
                if (!el) continue;
                const x = titleTextWithoutNoise(el) || String(el.textContent || '').replace(/\s+/g, ' ').trim();
                if (x.length >= 2 && x.length <= 40 && !/^第?\s*\d+\s*[集话期章]/.test(x) && !isJunkSource(x) && !CARD_JUNK_RE.test(x)) {
                    albumHint = x;
                    break;
                }
            } catch (e) {}
        }
        if (!raw) {
            let page = String(document.title || '').replace(/\s+/g, ' ').trim();
            // Watch the latest XXX Episode N online with English subtitle for free – iQIYI | iQ.com
            page = page.replace(/\s*[-–—|]\s*iQIYI\s*[|｜]?\s*iQ\.com\s*$/i, '').trim();
            page = page.replace(/\s*[-–—|]\s*iQ\.com\s*$/i, '').trim();
            page = page.replace(/^Watch\s+the\s+latest\s+/i, '').trim();
            page = page.replace(/\s+online\s+with\s+English\s+subtitle.*$/i, '').trim();
            page = page.replace(/\s+online\s+with\s+.*subtitle.*$/i, '').trim();
            page = page.replace(/\s+for\s+free\s*$/i, '').trim();
            if (!isJunkSource(page)) raw = page;
        }
        let title = '';
        let episode = '';
        // iq.com 标题区会把「更多信息 / 查看详情」按钮文字一并拼进 textContent，先整段剥掉
        raw = raw.replace(INFO_BTN_RE, ' ').replace(/\s+/g, ' ').trim();
        // v10.1.17：先把「106分钟 / 1小时46分」这类时长词整段剥掉，再说是不是集数
        raw = raw.replace(/\d{1,5}\s*(?:分钟|小时|秒钟|秒)\s*(?:钟|左右)?/g, ' ').replace(/\s+/g, ' ').trim();

        // v6.8.66：优先匹配「剧名 > 第1集」/「剧名 › 第1集」/「剧名 → 第1集」
        let m = raw.match(/^(.+?)\s*[>›»→\-–—|｜]\s*第\s*0*(\d{1,4})\s*([集话期章])?/);
        if (m) {
            title = m[1].replace(INFO_BTN_RE, ' ').replace(/\s+/g, ' ').trim();
            episode = '第' + parseInt(m[2], 10) + (m[3] || '集');
        }
        // 「剧名 > Episode 1」
        if (!title) {
            m = raw.match(/^(.+?)\s*[>›»→\-–—|｜]\s*Episode\s*0*(\d{1,4})\b/i);
            if (m) {
                title = m[1].replace(INFO_BTN_RE, ' ').replace(/\s+/g, ' ').trim();
                episode = '第' + parseInt(m[2], 10) + '集';
            }
        }
        // 「剧名 Episode 1」或「剧名 more info Episode 1」
        if (!title) {
            m = raw.match(/^(.+?)\s+Episode\s*0*(\d{1,4})\b/i);
            if (m) {
                title = m[1].replace(INFO_BTN_RE, ' ').replace(/\s+/g, ' ').trim();
                episode = '第' + parseInt(m[2], 10) + '集';
            }
        }
        if (!title) {
            m = raw.match(/^(.+?)\s+第\s*0*(\d{1,4})\s*([集话期章])/);
            if (m) {
                title = m[1].trim();
                episode = '第' + parseInt(m[2], 10) + m[3];
            }
        }
        // 若 raw 本身就是「第1集」，用 albumHint 补剧名
        if ((!title || /^第?\s*\d+\s*[集话期章]/.test(title)) && albumHint) {
            title = albumHint;
            if (!episode) {
                const em = raw.match(/第\s*0*(\d{1,4})\s*([集话期章])/) || raw.match(/\bEpisode\s*0*(\d{1,4})\b/i);
                if (em) episode = '第' + parseInt(em[1], 10) + (em[2] || '集');
            }
        }
        if (!title) {
            title = cleanTitle(raw);
        }
        // 去掉 Season N 尾巴可选保留在剧名；剥离 Episode / 第N集 尾巴（避免剧名里残留集数）
        title = title.replace(/\s+Episode\s*\d+\s*$/i, '').trim();
        title = title.replace(/\s*[>›»→]\s*$/, '').trim();
        title = title.replace(/\s+第\s*\d+\s*[集话期章]\s*$/, '').trim();
        title = title.replace(INFO_BTN_RE, ' ').replace(/\s+/g, ' ').trim();
        if (!episode) {
            episode = episodeFromUrl() || '';
            if (!episode) {
                const em = raw.match(/\bEpisode\s*0*(\d{1,4})\b/i) || String(document.title || '').match(/\bEpisode\s*0*(\d{1,4})\b/i);
                if (em) episode = '第' + parseInt(em[1], 10) + '集';
            }
            if (!episode) {
                const em2 = raw.match(/第\s*0*(\d{1,4})\s*([集话期章])/);
                if (em2) episode = '第' + parseInt(em2[1], 10) + em2[2];
            }
        }
        // URL 常见 ...-episode-1-... 再兜底一次
        if (!episode) {
            const um = String(location.pathname || '').match(/[-_/](?:episode|ep)[-_/]?0*(\d{1,4})\b/i)
                || String(location.href || '').match(/[?&](?:episode|ep)=0*(\d{1,4})\b/i);
            if (um) episode = '第' + parseInt(um[1], 10) + '集';
        }
        if (title.length < 2 || CARD_JUNK_RE.test(title)) title = '';
        // 最终若仍无剧名但有 albumHint，用它（albumHint 同样排除板块名）
        if (!title && albumHint && !CARD_JUNK_RE.test(albumHint)) title = albumHint;
        return { title, episode };
    }

    // v11.9.0.4.2.78：WeTV（wetv.vip / wetv.com）专用识别。
    // 真实页面（用户诊断）：
    //   div.play-sidebar__title =「舟寒知婳意」（专辑名）与「舟寒知婳意第03集」（当前集）
    //   h1.title--main =「第03集」；标签标题 =「舟寒知婳意_03 | 舟寒知婳意」
    //   服务端 og:title =「舟寒知婳意 第1集 免费观看 中文字幕 | WeTV」（集号固定写死成第1集，尾巴是营销文案）
    // 通用路径会把 og:title 尾巴当副标 → 副标含拉丁 WeTV → hasForeignAlphaWords 命中 → 整块转横排并被裁切。
    // 这里只认侧栏剧名/集号、h1 与标签标题，不读 og:title；WeTV 播放页没有当期小标题，副标留空。
    function getWetvSpecialInfo() {
        const txt = (el) => String(titleTextWithoutNoise(el) || el.textContent || '').replace(/\s+/g, ' ').trim();
        const epTail = /\s*第\s*0*(\d{1,4})\s*([集话期章])\s*$/;
        const validNum = (n) => parseInt(n, 10) >= 1 && parseInt(n, 10) <= 800;
        let album = '';
        let epSide = '';
        try {
            document.querySelectorAll('div.play-sidebar__title, [class*="play-sidebar__title" i]').forEach((el) => {
                const x = txt(el);
                if (!x || x.length > 60) return;
                const m = x.match(epTail);
                if (m) {
                    if (!epSide && validNum(m[1])) epSide = '第' + pad2(m[1]) + m[2];
                    const base = x.replace(epTail, '').trim();
                    if (!album && base.length >= 2 && !isPureEpisodeLike(base) && !isJunkSource(base)) album = base;
                } else if (!album && x.length >= 2 && !isPureEpisodeLike(x) && !isJunkSource(x)) {
                    album = x;
                }
            });
        } catch (e) {}
        // 播放器上方当期集号 h1.title--main =「第03集」
        let epH1 = '';
        try {
            const h1 = document.querySelector('h1.title--main, [class*="title--main" i]');
            if (h1) {
                const x = txt(h1);
                const m = x.match(/^第\s*0*(\d{1,4})\s*([集话期章])$/) || x.match(/^0*(\d{1,4})$/);
                if (m && validNum(m[1])) epH1 = '第' + pad2(m[1]) + (m[2] || '集');
            }
        } catch (e) {}
        // 标签标题「剧名_03 | 剧名」/ URL 末段「…-剧名_03」：末尾 _数字 即当期集号
        let epPage = '';
        let albumPage = '';
        const page = String(document.title || '').replace(/\s+/g, ' ').trim();
        if (page) {
            for (const seg of page.split(/\s*[|｜]\s*/).map((s) => s.trim()).filter(Boolean)) {
                const m = seg.match(/^(.*?)[\s_\-]+0*(\d{1,4})$/);
                if (m && validNum(m[2])) {
                    if (!epPage && m[1].trim().length >= 1) epPage = '第' + pad2(m[2]) + '集';
                } else if (!albumPage && seg.length >= 2 && !isJunkSource(seg)) {
                    albumPage = seg;
                }
            }
        }
        if (!epPage) {
            try {
                const seg = decodeURIComponent(String((location.pathname || '').split('/').pop() || ''));
                const m = seg.match(/[\s_\-]0*(\d{1,4})$/);
                if (m && validNum(m[1])) epPage = '第' + pad2(m[1]) + '集';
            } catch (e) {}
        }
        let title = album || albumPage;
        if (title) {
            title = cleanTitle(title).replace(/\s*第\s*\d{1,4}\s*[集话期章]\s*$/, '').trim();
        }
        const episode = epH1 || epSide || epPage || episodeFromUrl() || '';
        return { title, episode, subtitle: '' };
    }

    // v11.9.0.4.2.81：央视频（www.yangshipin.cn）专用识别。
    // 真实页面（用户诊断）：
    //   标签标题 =「央视频 - 有品质的视频社交媒体」（站点口号，不是剧名）
    //   div.video-main-l-title / div.title.overflow-1 =「主角」（播放器信息条，干净剧名）
    //   提示条 div.volume-muted-tip =「下一集 《主角》第2集」→ 当前集为第1集
    //   分集列表 .listD-item-a-t1 =「《主角》第1集提要」等，只有选中项可当集号
    // 通用分支把口号当剧名、集号全空，这里只读信息条与集号来源；提要是截断文本，副标留空。
    function getYangshipinSpecialInfo() {
        const txt = (el) => String(titleTextWithoutNoise(el) || el.textContent || '').replace(/\s+/g, ' ').trim();
        const cleanName = (x) => String(x || '')
            .replace(/^《\s*([^》]{1,40})\s*》\s*/, '$1 ')
            .replace(/[《》]/g, '')
            .replace(/\s*第\s*0*\d{1,4}\s*[集话期章季](?:\s*[上下])?\s*(?:提要|预告|看点|cut)?\s*$/i, '')
            .replace(/\s+/g, ' ').trim();
        let title = '';
        const sels = ['.video-main-l-title', '[class*="video-main-l-title" i]', 'div.title.overflow-1'];
        for (const sel of sels) {
            try {
                const el = document.querySelector(sel);
                if (!el) continue;
                const x = cleanName(txt(el));
                if (x.length >= 2 && x.length <= 60 && !isPureEpisodeLike(x) && !isJunkSource(x)) { title = x; break; }
            } catch (e) {}
        }
        let episode = '';
        // 集号 1：选集列表选中项（切集后最可靠）
        try {
            const activeText = readActiveItemText();
            const m = activeText && activeText.match(/第\s*0*(\d{1,4})\s*([集话期章])/);
            if (m) {
                const n1 = parseInt(m[1], 10);
                if (n1 >= 1 && n1 <= 800) episode = '第' + pad2(n1) + m[2];
            }
        } catch (e) {}
        // 集号 2：「下一集 《剧名》第N集」→ 当前为 N-1 集；剧名对不上就不猜
        if (!episode) {
            try {
                const tips = Array.from(document.querySelectorAll('.volume-muted-tip, [class*="volume-muted-tip" i]'));
                for (const el of tips) {
                    const x = txt(el);
                    const m = x.match(/(?:下一集|下一期)\s*[《〈]?\s*([^》〉\s]{0,30}?)\s*[》〉]?\s*第\s*0*(\d{1,4})\s*([集期话章])/);
                    if (!m) continue;
                    const nextName = cleanName(m[1]);
                    if (title && nextName && nextName.replace(/\s+/g, '') !== title.replace(/\s+/g, '')) continue;
                    const n = parseInt(m[2], 10) - 1;
                    if (n >= 1 && n <= 800) { episode = '第' + pad2(n) + m[3]; break; }
                }
            } catch (e) {}
        }
        // 集号 3：信息条/标题旁的元信息。诊断里 .video-main-l-time =「8.8万次观看 1987…」，
        // 该文本被 CSS 截断但 textContent 完整，可能带「1987版 第1集」；有就取，没有再留空。
        if (!episode) {
            const metas = ['.video-main-l-time', '[class*="video-main-l-time" i]',
                '.video-main-l-title', '[class*="video-main-l-title" i]', 'div.title.overflow-1'];
            for (const sel of metas) {
                try {
                    const el = document.querySelector(sel);
                    if (!el) continue;
                    const m = txt(el).match(/第\s*0*(\d{1,4})\s*([集话期章季])/);
                    if (!m) continue;
                    const n3 = parseInt(m[1], 10);
                    if (n3 >= 1 && n3 <= 800) { episode = '第' + pad2(n3) + m[2]; break; }
                } catch (e) {}
            }
        }
        if (!episode) episode = episodeFromUrl();
        return { title, episode, subtitle: '' };
    }

    // v12.7.2：YouTube 的「更多」详情视图会把页面 h1 换成描述/演员名（出现过只剩「沈腾」），
    // 所以优先读播放器静态数据（videoDetails / ytInitialData），实时 h1 次之，og:meta 最后兜底。
    function readYtVideoTitle() {
        // SPA 切视频后，首屏注入的 ytInitialPlayerResponse / ytplayer.config 不会刷新，
        // 仍指向上一部视频；校验静态数据 videoId 与当前 URL 的 v= 一致才采用，过期则回退实时 DOM/og。
        let curVid = '';
        try {
            const m = String(location.href || '').match(/[?&]v=([\w-]{6,})/);
            if (m) curVid = m[1];
        } catch (e) {}
        const sameVid = (pid) => !curVid || !pid || pid === curVid;
        try {
            const r = window.ytInitialPlayerResponse;
            if (r && r.videoDetails && r.videoDetails.title && sameVid(r.videoDetails.videoId)) return String(r.videoDetails.title);
        } catch (e) {}
        try {
            const p = window.ytplayer && window.ytplayer.config && window.ytplayer.config.args;
            if (p && p.title && sameVid(p.videoId)) return String(p.title);
        } catch (e) {}
        if (!curVid) {
            try {
                const d = window.ytInitialData;
                const res = d && d.contents && d.contents.twoColumnWatchNextResults && d.contents.twoColumnWatchNextResults.results;
                const arr = res && res.results && res.results.contents;
                if (Array.isArray(arr)) {
                    for (const c of arr) {
                        const v = c && c.videoPrimaryInfoRenderer && c.videoPrimaryInfoRenderer.title;
                        if (!v) continue;
                        const str = v.simpleText || (v.runs || []).map((x) => (x && x.text) || '').join('');
                        if (str) return String(str);
                    }
                }
            } catch (e) {}
        }
        // 注意：不在此处读 og:title / twitter:title。它们是服务端注入的静态 meta，
        // SPA 站内换集不会刷新，仍指向上一部视频；实时标题交给 getYoutubeSpecialInfo 里的 DOM h1 先取。
        return '';
    }

    function getPlexSpecialInfo() {
        const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim()
            .replace(/\s*[-—|_]?\s*Plex(\.tv)?\s*$/i, '')
            .replace(/\s*\|\s*Plex.*$/i, '')
            .trim();
        let title = '';
        let episode = '';
        const sels = [
            'h1[data-testid="metadata-title"]',
            '[data-testid="metadata-title"]',
            '[data-testid="player-title"]',
            '[data-testid*="metadata-title" i]',
            '[class*="Player-title" i]',
            '[class*="MetadataTitle" i]',
        ];
        for (const sel of sels) {
            try {
                const el = document.querySelector(sel);
                if (!el) continue;
                const x = clean(el.textContent || el.getAttribute('title') || '');
                if (x.length >= 2 && x.length <= 120 && !isJunkSource(x) && !isPureEpisodeLike(x)
                    && !/^(watch|live|home|plex)$/i.test(x)) {
                    title = x; break;
                }
            } catch (e) {}
        }
        // 副标题常带 S01E02 / Season 1 Episode 2
        try {
            const sub = document.querySelector('h2[data-testid="metadata-subtitle"], [data-testid="metadata-subtitle"]');
            if (sub) {
                const st = clean(sub.textContent || '');
                let m = st.match(/S\s*(\d{1,2})\s*E\s*(\d{1,3})/i);
                if (m) episode = '第' + parseInt(m[2], 10) + '集';
                else {
                    m = st.match(/(?:Episode|Ep\.?)\s*(\d{1,3})/i);
                    if (m) episode = '第' + parseInt(m[1], 10) + '集';
                    else {
                        m = st.match(/第\s*(\d{1,4})\s*集/);
                        if (m) episode = '第' + parseInt(m[1], 10) + '集';
                    }
                }
                // 副标题若是剧名一部分且主标题空
                if (!title && st.length >= 2 && !isPureEpisodeLike(st)) title = st;
            }
        } catch (e) {}

        // URL: /zh/watch/movie/the-bishops-wife-1947 或 /watch/show/... / episode/...
        try {
            const path = location.pathname || '';
            const um = path.match(/\/watch\/(movie|show|episode|season|live)\/([^/?#]+)/i);
            if (um) {
                const kind = um[1].toLowerCase();
                let slug = decodeURIComponent(um[2] || '');
                // SxxExx in slug
                let em = slug.match(/[_\-]s(\d{1,2})e(\d{1,3})(?:[_\-]|$)/i);
                if (em && !episode) {
                    episode = '第' + parseInt(em[2], 10) + '集';
                    slug = slug.replace(/[_\-]s\d{1,2}e\d{1,3}(?:[_\-]|$)/i, ' ').trim();
                }
                // trailing year -1947
                let year = '';
                const ym = slug.match(/-(\d{4})$/);
                if (ym) {
                    year = ym[1];
                    slug = slug.slice(0, -5);
                }
                if (!title && slug) {
                    // slug → Title Case words
                    title = slug.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()
                        .replace(/\b([a-z])/g, (_, c) => c.toUpperCase());
                }
                // 电影无集数
                if (kind === 'movie') episode = episode || '';
            }
        } catch (e) {}

        // document.title / og 兜底（常为站点口号，需过滤）
        if (!title) {
            let page = clean(document.title || '');
            if (/watch live tv|movies, and tv shows|free online/i.test(page)) page = '';
            try {
                const og = document.querySelector('meta[property="og:title"]');
                const ot = og && clean(og.getAttribute('content') || '');
                if (ot && !/watch live tv|movies, and tv shows|free online/i.test(ot)) page = ot || page;
            } catch (e) {}
            if (page && !isJunkSource(page) && page.length >= 2 && page.length <= 80) title = page;
        }
        if (title) title = title.replace(/\s+/g, ' ').trim();
        if (!title) return { title: '', episode: '' };
        return { title, episode: episode || '' };
    }

    function getMaccmsSpecialInfo() {
        const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim()
            .replace(SITE_TAIL_RE, '')
            .replace(/[-—|_]\s*(在线观看|免费观看|高清|完整版|全集).*$/i, '')
            .replace(/^(正在播放\s*[:：]?\s*)/i, '')
            .replace(/^(大陆剧|港台剧|韩剧|美剧|日剧|泰剧|电影|电视剧|综艺|动漫|短剧)\s*/i, '')
            .trim();
        // 从文案抽集数（阿拉伯 / 中文数字）
        const pullEp = (s) => {
            const src = String(s || '');
            let m = src.match(/第\s*(\d{1,4})\s*([集话期章])/);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 9999) return '第' + (n < 10 ? '0' + n : String(n)) + m[2];
            }
            m = src.match(/第\s*([一二三四五六七八九十百零两]{1,6})\s*([集话期章])/);
            if (m) {
                let n = NaN;
                try { n = cnNumToInt(m[1]); } catch (e) { n = NaN; }
                if (n >= 1 && n <= 9999) return '第' + (n < 10 ? '0' + n : String(n)) + m[2];
            }
            return '';
        };
        const stripEp = (s) => String(s || '')
            .replace(/\s*第\s*[\d一二三四五六七八九十百零两]{1,8}\s*[集话期章].*$/i, '')
            .replace(/\s*[-—|_]?\s*0*\d{1,4}\s*$/, '')
            .replace(/[《》]/g, '')
            .trim();

        let raw = '';
        let episode = '';
        const sels = SITE_TITLE_SELECTORS[pickSiteKey()] || SITE_TITLE_SELECTORS.generic || [];
        for (const sel of sels) {
            try {
                const el = document.querySelector(sel);
                if (!el) continue;
                // 避免把选集列表容器整段 textContent（一堆「第一集」）当剧名
                const tag = String(el.tagName || '').toLowerCase();
                const cls = String(el.className || '');
                if (/list|playlist|episode|anthology|play-list|hl-plays/i.test(cls)) continue;
                let x = clean(el.textContent || el.getAttribute('title') || el.getAttribute('data-name') || '');
                if (!x || isPureEpisodeLike(x)) continue;
                // 节点内若拼了多段相同集数，丢掉
                if (/^(第\s*[\d一二三四五六七八九十百零两]+\s*[集话期章]\s*){2,}$/i.test(x)) continue;
                if (!episode) episode = pullEp(x);
                x = stripEp(x);
                if (x.length >= 2 && x.length <= 60 && !isJunkSource(x) && !isPureEpisodeLike(x)) {
                    raw = x; break;
                }
            } catch (e) {}
        }

        let page = clean(document.title || '');
        try {
            const og = document.querySelector('meta[property="og:title"]');
            const ot = og && og.getAttribute('content');
            if (ot) page = clean(ot) || page;
        } catch (e) {}

        let title = raw;
        const src = page || raw;
        if (!episode) episode = pullEp(src);
        let m = src.match(/《\s*([^》]{1,40})\s*》/);
        if (m && (!title || isPureEpisodeLike(title))) title = m[1].trim();
        if ((!title || isPureEpisodeLike(title)) && src) {
            let t = stripEp(src)
                .replace(/[-—|_].*$/, '')
                .replace(/在线观看.*$/i, '')
                .replace(/欧乐影院|olevod/ig, '')
                .trim();
            // 去掉重复集数噪声
            t = t.replace(/(第\s*[\d一二三四五六七八九十百零两]+\s*[集话期章]\s*)+/g, ' ').trim();
            if (t.length >= 2 && t.length <= 40 && !isJunkSource(t) && !isPureEpisodeLike(t)) title = t;
        }
        // 短剧常见：选中项只有「第一集」，剧名在其它节点或 title
        if (!title || isPureEpisodeLike(title)) {
            try {
                // 播放页常见：data-name / 面包屑末级
                const cands = document.querySelectorAll(
                    '[data-name], .breadcrumb a, .hl-crumb-item, .player-tips-title, h1, h2'
                );
                for (const el of Array.from(cands).slice(0, 30)) {
                    let x = clean(el.getAttribute('data-name') || el.textContent || '');
                    if (!episode) episode = pullEp(x);
                    x = stripEp(x);
                    if (x.length >= 2 && x.length <= 40 && !isJunkSource(x) && !isPureEpisodeLike(x)
                        && !/^(短剧|连续剧|电影|综艺|动漫|首页)$/i.test(x)) {
                        title = x; break;
                    }
                }
            } catch (e) {}
        }
        if (!episode) {
            try { episode = episodeFromUrl() || ''; } catch (e) {}
        }
        // 欧乐等 SPA：页面 title 无集数，URL 末位即集号，再强制补一次
        if (!episode && /olevod\.com$/i.test(location.hostname || '')) {
            try {
                const path = location.pathname || '';
                let pm = path.match(/\/player\/vod\/(\d+)[-_](\d+)[-_](\d+)(?:\.html)?/i);
                if (pm) {
                    const n = parseInt(pm[3], 10);
                    if (n >= 1 && n <= 9999) episode = '第' + (n < 10 ? '0' + n : String(n)) + '集';
                } else {
                    pm = path.match(/\/player\/vod\/(\d+)[-_](\d+)(?:\.html)?/i);
                    if (pm) {
                        const n = parseInt(pm[2], 10);
                        if (n >= 1 && n <= 9999) episode = '第' + (n < 10 ? '0' + n : String(n)) + '集';
                    }
                }
            } catch (e) {}
        }
        // vs630 0 基 URL 兜底
        if (!episode) {
            try {
                const path = location.pathname || '';
                const pm = path.match(/\/(?:vod-)?(?:gu-)?play\/[\w-]*?\d+[-_]\d+[-_](\d+)(?:\.html)?/i);
                if (pm && /vs630/i.test(location.hostname)) {
                    const n = parseInt(pm[1], 10) + 1;
                    if (n >= 1 && n <= 2000) episode = '第' + (n < 10 ? '0' + n : String(n)) + '集';
                }
            } catch (e) {}
        }
        // 剧名不能是纯集数；否则只保留集数
        if (title && isPureEpisodeLike(title)) title = '';
        if (!title) return { title: '', episode: episode || '' };
        // 标题里若还夹着与 episode 相同的集数文案，去掉避免「第一集 01」叠字观感
        if (episode && title) {
            title = title.replace(new RegExp(episode.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), '').trim();
            title = stripEp(title);
        }
        if (title && isPureEpisodeLike(title)) title = '';
        return { title: title || '', episode: episode || '' };
    }

    function getYoutubeSpecialInfo() {
        let raw = '';
        // 1) 播放器静态数据（readYtVideoTitle 已按 videoId 校验，过期返回空）；优先于 h1，
        //    避免「更多」展开描述时 h1 被换成描述/演员名
        try {
            const fixed = String(readYtVideoTitle() || '').replace(/\s+/g, ' ').trim().replace(/\s*[-—|_]?\s*YouTube\s*$/i, '').trim();
            if (fixed.length >= 2 && fixed.length <= 240 && !isJunkSource(fixed)) raw = fixed;
        } catch (e) {}
        // 2) 实时页面 h1：SPA 站内换集会更新；旧静态 og:meta 不刷新，不能压过它
        const sels = [
            'h1.ytd-watch-metadata yt-formatted-string',
            'ytd-watch-metadata h1 yt-formatted-string',
            '#title h1 yt-formatted-string',
            'ytd-watch-metadata h1',
            '#above-the-fold #title h1',
            '#title h1',
            'h1.slim-video-information-title',
            '.slim-video-information-title',
            '[class*="slim-video-information-title" i]',
            'h1 yt-formatted-string',
        ];
        if (!raw) {
            for (const sel of sels) {
                try {
                    const el = document.querySelector(sel);
                    if (!el) continue;
                    const x = String(el.textContent || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
                    if (x.length >= 2 && x.length <= 240 && !isJunkSource(x)) { raw = x; break; }
                } catch (e) {}
            }
        }
        // 3) og:title 静态 meta 兜底：SPA 跳转后可能滞后于上一部，仅在 DOM 也取不到时用
        if (!raw) {
            try {
                const og = document.querySelector('meta[property="og:title"], meta[name="twitter:title"]');
                const t = og && og.getAttribute('content');
                if (t) raw = String(t).replace(/\s+/g, ' ').trim().replace(/\s*[-—|_]?\s*YouTube\s*$/i, '').trim();
            } catch (e) {}
        }
        if (!raw) {
            let page = String(document.title || '').replace(/\s+/g, ' ').trim();
            page = page.replace(/\s*[-—|_]?\s*YouTube\s*$/i, '').trim();
            if (!isJunkSource(page)) raw = page;
        }
        return extractWorkTitleAndEpisode(raw);
    }

    // v10.1.6：自定义文字必须「显式启用」才算数。旧存储里的残留剧名（哪怕被标成用户设置）
    // 不会因为某次写入又自己复活——面板上的开关是唯一入口。
    function activeCustomText() {
        if (config.customTextEnabled !== true) return '';
        return String(config.customText || '').trim();
    }

    // v11.9.0.4.2.37：全站排除短剧/竖屏短视频类型页（正片大站内的短剧专区、短视频内容页），不挂剧集标题。
    // 仅依据 URL 专区路径段 或 详情页类型/分类标签判定；导航、推荐位里的短剧/短视频链接不计入，避免误伤正片。
    // v11.9.0.4.3.1：收紧标签判定——播放器/推荐/相关/简介/详情/选集/列表/评论/排行/卡片/页脚等区块内的标签一律不计；
    // 标签所在祖先含链接即视为导航/推荐入口；命中元素记入 shortVideoHit 供诊断导出，避免正片被角落「短剧」标签误判隐藏。
    let shortVideoHit = null;
    function isShortVideoPage() {
        shortVideoHit = null;
        try {
            const u = String(location.href || '');
            if (/\/(short|shorts|duanju|micro-?drama|vertical)\//i.test(u)) { shortVideoHit = { via: 'url' }; return true; }
            // 排除区块关键词：这些容器里出现的「短剧/短视频」是推荐入口或信息标签，不是页面类型标识
            const BLOCK_ANC_RE = /(player|video-?layer|recommend|related|suggest|intro|detail|episode|playlist|list|comment|search|rank|hot|card|footer|sidebar|aside|reco|star|actor|album|tag-?panel|genre-?panel)/i;
            const tagSel = '[class*="genre" i],[class*="category" i],[class*="tag" i]';
            const nodes = document.querySelectorAll(tagSel);
            for (let i = 0; i < nodes.length && i < 30; i++) {
                const el = nodes[i];
                const t = (el.textContent || '').replace(/\s+/g, '').trim();
                if (!/^(微?短剧|短视频)$/.test(t)) continue;
                // 向上四层：命中排除区块，或祖先内存在链接（导航/推荐入口），都不算页面类型标识
                let anc = el;
                let blocked = false;
                let linkCount = 0;
                for (let j = 0; j < 4 && anc; j++) {
                    const cls = String(anc.className || '');
                    const id = String(anc.id || '');
                    if (BLOCK_ANC_RE.test(cls) || BLOCK_ANC_RE.test(id)) { blocked = true; break; }
                    try { linkCount += (anc.querySelectorAll ? anc.querySelectorAll('a').length : 0); } catch (e) {}
                    anc = anc.parentElement;
                }
                if (blocked || linkCount > 0) continue;
                shortVideoHit = { via: 'tag', tag: el.tagName, cls: String(el.className || '').slice(0, 60), text: t };
                return true;
            }
        } catch (e) {}
        return false;
    }

    function getEpisodeInfo() {
        // v10.1.4：自定义文字只覆盖「剧名」，集数仍按页面识别并保留排版所需的集数标记。
        // 旧写法（非空即整体返回、episode 置空）会让竖排折列、集数补零等新规则整段失效。
        const info = getEpisodeInfoAuto();
        // v11.9.0.4.2.37：短剧/短视频类型页直接不显示剧集标题。
        // v11.9.0.4.3.1：先跑自动识别，若已取到有效正片剧名，说明是正片播放页——页面角落的类型标签/推荐入口
        // 不应把正片名隐藏（修复爱奇艺电视剧页被误判成短剧、全屏剧名与齿轮一起消失）。
        if (isShortVideoPage() && !info.title) return { title: '', episode: '', subtitle: '' };
        const custom = activeCustomText();
        if (!custom) return info;
        return { title: custom, episode: info.episode || '', subtitle: info.subtitle || '' };
    }

    // v10.1.17：统一出口。爱奇艺/国际站走 getIqSpecialInfo 是**提前 return** 的，
    // 之前只把时长过滤塞在通用路径尾部，等于对爱奇艺完全没生效 —— 这就是「分钟数还在」的原因。
    // v10.1.18：iQiyi 电影页的时长「84分钟」常被拆成两个节点（剧名+84 / 分钟），
    // 拼回来的标题就成了「火线狙击84」，只剩数字挂在剧名尾巴上 —— 单靠「数字+分钟」正则抓不到。
    // 兜底：标题尾部是 2-4 位数字，且标题区里同一串数字确实紧跟「分钟/小时/秒」→ 认定它是时长，剥掉。
    function dropDurationTailNumber(t) {
        const s = String(t || '').trim();
        const m = s.match(/(\d{1,4})$/);
        if (!m) return s;
        const n = m[1];
        let ctx = '';
        try {
            ctx = readHeadTexts().join(' ');
        } catch (e) { ctx = ''; }
        if (!ctx) ctx = String(document.title || '');
        let hit = false;
        try {
            hit = new RegExp('(?:^|[^0-9])' + n + '\\s*(?:分钟|小时|秒钟|秒)').test(ctx);
        } catch (e) { hit = false; }
        if (!hit) return s;
        if (!/电影|影片|完整版|正片/.test(String(document.title || '') + ' ' + ctx)) return s;
        return s.slice(0, s.length - n.length).replace(/[\s·|｜,，\-—]+$/, '').trim();
    }


    // 全局通用规则（所有站点、含 B 站/YouTube/爱奇艺专用分支都走这一套）：
    // 1) 集数归一化：混进剧名/符号/重复编号的集数串（如「01集 第01集 第」）按严格模式
    //    重提规范集号，提不到规范格式则置空；
    // 2) 剧名只保留作品名：episode 非空时剥掉剧名尾部残留的集数标记，集数由独立集数列承载；
    //    episode 为空（集数唯一来源就是标题）时不剥，避免把集数一起丢掉。
    function normalizeTitleEpisode(title, episode, unit) {
        title = String(title || '');
        episode = String(episode || '');
        try {
            if (episode) {
                const epNorm = extractEpisode(episode, unit, true);
                if (epNorm) episode = epNorm;
                else if (!/^(第\s*\d{1,4}\s*[集话期章]|第\s*\d{1,3}\s*季(第\s*\d{1,4}\s*[集话期章])?|EP\s*\d{1,4}([上下])?|S\d{1,2}E\d{1,3}|[一-鿿]{2,8}\d{1,3}|\d{1,4})$/.test(episode.trim())) {
                    episode = '';
                }
            }
            if (title && episode) {
                let t = title
                    .replace(/\s*第\s*[0-9零一二两三四五六七八九十百]{1,7}\s*[集话期章]\s*$/, '')
                    .replace(/\s*S\d{1,2}\s*E\d{1,3}\s*$/i, '')
                    .replace(/\s*EP\s*\d{1,4}([上下])?\s*$/i, '')
                    .replace(/\s*P\s*0*\d{1,4}\s*$/i, '')
                    .trim();
                if (hasMeaningfulTitle(t) && t.length >= 2) title = t;
            }
        } catch (e) {}
        return { title, episode };
    }

    function sanitizeDetect(info) {
        const out = { title: (info && info.title) || '', episode: (info && info.episode) || '', subtitle: (info && info.subtitle) || '' };
        try {
            let page = String(document.title || '');
            // 剧名里残留的时长词一并剔掉
            out.title = out.title.replace(/[\s·|｜,，]*\d{1,5}\s*(?:分钟|小时|秒钟|秒)\s*(?:钟|左右)?/g, ' ').replace(/\s+/g, ' ').trim();
            out.title = dropDurationTailNumber(out.title);
            if (/^\d{1,4}$/.test(String(out.episode).trim())) {
                const ctx = page + ' ' + String(out.title || '');
                const durNear = /\d{1,5}\s*(?:分钟|小时|秒钟|秒)/.test(ctx);
                const isMovie = /电影|影片|完整版/.test(page) && !/(综艺|第\s*\d+\s*期)/.test(page);
                // 裸数字 + 时长线索 / 电影页 → 不是集数；综艺期数保留
                if (durNear || isMovie) out.episode = '';
            }
            // 华人站：电影/综艺单片 URL 常带 nid=1，误成「第1集」
            try {
                if (typeof huarenStripBogusFirstEpisode === 'function') {
                    out.episode = huarenStripBogusFirstEpisode(out.episode);
                }
            } catch (e) {}
            // 再扫一遍去掉零宽字符后的「第1集」
            try {
                if (out.episode && typeof huarenStripBogusFirstEpisode === 'function') {
                    const cleaned = String(out.episode).replace(/[\u200b\u200c\u200d\u2060\ufeff]/g, '');
                    const stripped = huarenStripBogusFirstEpisode(cleaned);
                    if (!stripped) out.episode = '';
                }
            } catch (e) {}
        } catch (e) {}
        // 全局通用：集数归一化 + 剧名剥尾部集数标记（专用分支与通用分支统一覆盖）
        try {
            const unit = unitHintOf(document.title) || unitHintOf(out.title) || '集';
            const norm = normalizeTitleEpisode(out.title, out.episode, unit);
            out.title = norm.title;
            out.episode = norm.episode;
            out.episode = localizeEpisode(out.episode, out.title);
        } catch (e) {}
        // 纯季号（第N季）不归集数、也不当当期小标题，季号只留在剧名里
        const soloSeasonRe = /^\s*第\s*[0-9零一二两三四五六七八九十百]+\s*季\s*$/;
        if (out.episode && soloSeasonRe.test(out.episode.trim())) out.episode = '';
        if (out.subtitle && soloSeasonRe.test(out.subtitle.trim())) out.subtitle = '';
        // 主副标题去重：副标题与主标题相同、或以主标题开头时，剥掉重复部分，以主标题为准
        try {
            // 先剥副标开头残留的集号段（腾讯「02:美人首(二)村妇…」「第3期下：李诞…」），
            // 只留当期小标题；集号/上下集标记归到左侧集数列。
            if (out.subtitle) {
                let t = String(out.subtitle).trim();
                const cn = '[零一二两三四五六七八九十百]{1,4}';
                for (let i = 0; i < 3; i++) {
                    const before = t;
                    t = t.replace(new RegExp('^\\s*(?:第\\s*(?:\\d{1,4}|' + cn + ')\\s*[集话期章季][上下]?|\\bEP\\s*0*\\d{1,3}|\\bS\\s*\\d{1,2}\\s*[Eex]\\s*0*\\d{1,3})\\s*[:：]?', ''), '');
                    t = t.replace(/^\s*\d{1,2}\s*[:：]\s*/, '');
                    t = t.replace(/^\s*[上下]\s*[:：]\s*/, '');
                    t = t.replace(/[（(][上下一二两三四五六七八九十0-9]{1,4}[)）]/g, '');
                    t = t.replace(new RegExp('\\s*第\\s*(?:\\d{1,4}|' + cn + ')\\s*[集话期章季][上下]?\\s*$', ''), '');
                    t = t.replace(/\s+/g, ' ').trim();
                    if (t === before) break;
                }
                if (t && t.length >= 2) out.subtitle = t;
            }
            if (out.subtitle && out.title) {
                const a = String(out.subtitle).replace(/\s+/g, '');
                const b = String(out.title).replace(/\s+/g, '');
                if (!b || a === b) out.subtitle = '';
                else if (a.indexOf(b) === 0) {
                    out.subtitle = String(out.subtitle).slice(String(out.title).length)
                        .replace(/^[\s:：·|｜\-—–]+/, '').trim();
                }
            }
        } catch (e) {}
        return out;
    }

    // v11.9.0.4.2.29：识别结果按「URL + 标签标题」指纹缓存。播放页静止时（标题、集数不变）
    // 每 2s 轮询仍要跑 readHeadTexts / readDomEpisode / 专用分支查询，是周期性 CPU 锯齿主因；
    // 指纹未变直接复用上一轮识别结果，跳过整段 DOM 扫描。URL 或标签标题一变（切集/切页）指纹自动失效。
    // v11.9.0.4.2.37：SPA 换集时播放器头部文字先变、URL/标签标题可能滞后刷新，仅靠前两者会命中旧副标；
    // 补一段轻量标题摘要参与指纹，头部整句一变即失效重扫。
    function quickHeadDigest() {
        try {
            // 复用各站标题节点扫描：覆盖腾讯 player-play-title/intro-title、爱奇艺 webHead_titleView
            // 等播放器内标题，换集/换页只要头部整句一变，摘要即失效重扫。
            const heads = readHeadTexts();
            return heads.slice(0, 8).join('|').slice(0, 300);
        } catch (e) { return ''; }
    }
    let detectCache = { key: '', info: null };
    // 进页早期识别时间线：保留最近若干拍的三字段 + 是否缓存命中，供真机回放定位集数/副标是哪一拍补上、缓存是否把结果占住
    let detectHistory = [];
    function pushDetectHistory(info, cached) {
        try {
            detectHistory.push({
                t: Math.round(Date.now() / 1000),
                title: String(info && info.title || ''),
                episode: String(info && info.episode || ''),
                subtitle: String(info && info.subtitle || ''),
                cached: !!cached,
            });
            if (detectHistory.length > 40) detectHistory.shift();
        } catch (e) {}
    }
    function getEpisodeInfoAuto() {
        const detectKey = String(location.href || '') + '||' + String(document.title || '') + '||' + quickHeadDigest();
        if (detectCache.info && detectCache.key === detectKey) { pushDetectHistory(detectCache.info, true); return detectCache.info; }
        const info = sanitizeDetect(getEpisodeInfoAutoRaw());
        // 进页早期 heads 未到齐（只有剧名、缺集数与副标）时不缓存，避免不完整结果占住；
        // 播放器标题/选集 DOM 渲染后，下一轮轮询重扫补全，不必刷新页面。
        // 全空结果（剧名/集数都取不到）不缓存：避免某一拍采空后空值占住缓存，
        // 导致后续轮询一直复用空识别、标题层持续隐藏。
        const empty = !info.title && !info.episode;
        const incomplete = info.title && !info.episode && !info.subtitle;
        if (!empty && !incomplete) detectCache = { key: detectKey, info: info };
        pushDetectHistory(info, false);
        return info;
    }
    function getEpisodeInfoAutoRaw() {

        // v6.8.15：B站 / YouTube 专用源；其它站在通用路径末尾同样精简营销长标题
        // 专用分支降级链：本站专用优先，取不到标题再依次尝试其余专用分支；全部落空才走通用兜底
        const siteKey = pickSiteKey();
        // v11.9.0.4.2.95：每个专用分支只在本站域名下生效。跨站时分支内部常拿 document.title
        // 兜底返回整句营销标题，会抢先跳过通用兜底的「标题区干净剧名优先」。非本站直接判空，
        // 让降级链落到通用兜底。
        const SPECIAL_SOURCES = [
            { key: 'bilibili', fn: getBilibiliSpecialInfo, hostRe: /(^|\.)bilibili\.com$/ },
            { key: 'youtube', fn: getYoutubeSpecialInfo, hostRe: /(^|\.)youtube\.com$|(^|\.)youtu\.be$/ },
            { key: 'wetv', fn: getWetvSpecialInfo, hostRe: /(^|\.)wetv\.(vip|com)$/ },
            { key: 'yangshipin', fn: getYangshipinSpecialInfo, hostRe: /yangshipin\.cn$/ },
            { key: 'iq', fn: getIqSpecialInfo, hostRe: /(^|\.)iq\.com$/i },
            { key: 'trvod', fn: getMaccmsSpecialInfo, hostRe: /(^|\.)trvod\.com$/i },
            { key: 'vs630', fn: getMaccmsSpecialInfo, hostRe: /(^|\.)vs630\.com$/i },
            { key: 'guotaijiu', fn: getMaccmsSpecialInfo, hostRe: /(^|\.)guotaijiu\.shop$/i },
            { key: 'olevod', fn: getMaccmsSpecialInfo, hostRe: /(^|\.)olevod\.com$/i },
            { key: 'nbyy', fn: getMaccmsSpecialInfo, hostRe: /(^|\.)nbyy\.cc$/i },
            { key: 'plex', fn: getPlexSpecialInfo, hostRe: /(^|\.)plex\.tv$/i },
        ];
        const tryOrder = [siteKey, ...SPECIAL_SOURCES.map(s => s.key).filter(k => k !== siteKey)];
        for (const key of tryOrder) {
            const cfg = SPECIAL_SOURCES.find(s => s.key === key);
            if (!cfg) continue;
            let sp = null;
            try { sp = cfg.fn(); } catch (e) { sp = null; }
            // 非本站域名：专用分支结果作废，继续降级链
            if (cfg.hostRe && sp && sp.title && !cfg.hostRe.test(location.hostname || '')) sp = null;
            if (!sp || !sp.title) continue;
            if (!sp.episode) {
                const unit = unitHintOf(document.title) || '集';
                sp.episode = readDomEpisode(unit) || episodeFromUrl() || '';
            }
            if (key === 'iq') {
                // 当期整句小标题：取选中选集项整句（如「第3期下 陈赫鹿晗上演陆地花泳」）；
                // 去掉集数片段后若只剩空（选项只有期号），则不填副标题。
                const activeText = readActiveItemText();
                if (activeText) {
                    const rest = activeText
                        .replace(/第\s*(?:\d{1,4}|[零一二两三四五六七八九十百]{1,4})\s*[集话期章][上下]?/g, '')
                        .replace(/EP\s*\d{1,4}([上下])?/gi, '')
                        .trim();
                    if (rest && activeText !== sp.title && !isNoiseSeg(activeText) && !SUB_TITLE_NOISE_RE.test(activeText)) sp.subtitle = activeText;
                }
            }
            return sp;
        }

        const page = document.title || '';
        const heads = readHeadTexts();
        const joined = heads.join(' ');
        const unit = unitHintOf(page) || unitHintOf(joined) || '集';

        // 当期小节目标题特征：纯享版/完整版/《剧目》/解说/预告/花絮/片段等；
        // 命中这类的播内标题不是作品名，应让位于标题首段解析出的作品名。
        const CUR_TITLE_RE = /纯享版|纯享|完整版|全集|抢先|会员专享|剧情解说|解说|reaction|纯cut|预告|花絮|片段|看点|彩蛋|加更|抢先看|上集|下集|《[^》]{2,20}》/;

        // 标题区干净候选提前算：带日期的整串标题截胡前，先看标题区有没有干净作品名
        const headsClean = heads.map(cleanTitle).filter((c) => c.length >= 2 && c.length <= 60 && !isPureEpisodeLike(c) && !PLACEHOLDER_TITLE_RE.test(c) && !CARD_JUNK_RE.test(c) && !CARD_JUNK_SUB_RE.test(c));
        const headTitleEarly = headsClean[0] || '';

        // v6.8.50：document.title 里拼了日期等长数字串（如《王牌对王牌》第2期20160205 完整版）
        // → 不做营销精简，保留完整标题交给横排，避免竖排把日期拉成一长列。
        // v11.9.0.4.2.107：标题区已有干净作品名（非当期小标题/占位/卡片噪声）时不让日期整串截胡，
        // 落到下面「播放器标题区 > document.title」的正常优先流程；仅标题区取不到干净名才保留日期整串。
        try {
            const dateTitle = String(page || '').replace(/\s+/g, ' ').trim();
            if (/\d{5,}/.test(dateTitle) && (/《[^》]{2,20}》/.test(dateTitle) || /第\s*\d{1,4}\s*[集话期章]/.test(dateTitle))) {
                const keep = dateTitle.replace(/[《》【】]/g, ' ').replace(/[|｜]/g, ' ').replace(/\s+/g, ' ').trim();
                const headIsWork = headTitleEarly && !CUR_TITLE_RE.test(headTitleEarly) && !isPureEpisodeLike(headTitleEarly) && !PLACEHOLDER_TITLE_RE.test(headTitleEarly);
                if (!headIsWork && keep.length >= 6 && keep.length <= 80) return { title: keep, episode: '' };
            }
        } catch (e) {}
        // 兜底标题里没有集数，unit 猜不出来就用默认“集”，不影响后续降级

        // 剧名：播放器标题区 > document.title。但标题区常常是「剧名 第2期 本集副标题」，
        // 若副标题前没有集数可切（head 未渲染期号），document.title 解析出的更短剧名
        // 且正好是它的前缀时，说明标题区被副标题污染，取更干净的那个。
        const pageOk = !isJunkSource(page);
        // 腾讯/优酷等标题用 _ 拼接：作品名_当期小标题_平台；先取首段，再剥尾部集号（季号归入剧名，不切）
        // 注意：「·」是中文剧名内部间隔号（扫黑·决不放弃），不能当分段符切掉后半段
        const pageSeg = String(page).split(/[-_|｜丨—–]/)[0] || '';
        const fromPageRaw = pageSeg.split(/第\s*[\d一二三四五六七八九十百零两]{1,8}\s*[集话期章]/)[0] || pageSeg;
        const fromPage = pageOk ? cleanTitle(stripSiteTails(fromPageRaw)) : '';
        const ld = readJsonLdInfo(); // v6.0 通用站结构化数据兜底

        let title = '';
        let subtitle = '';
        let headTitle = headTitleEarly;
        // 播内当期小标题候选：heads 中命中当期特征、且不与作品名重复的条目
        const currentHead = headsClean.find((c) => CUR_TITLE_RE.test(c) && c !== headTitle) || '';
        const pageIsWork = fromPage.length >= 2 && !isPureEpisodeLike(fromPage) && !PLACEHOLDER_TITLE_RE.test(fromPage) && !CUR_TITLE_RE.test(fromPage);
        const headIsCurrent = !!headTitle && CUR_TITLE_RE.test(headTitle);
        // 作品名优先：标题首段是干净作品名、而播内首条是当期小标题时，取作品名；播内标题落为副标题
        if (pageIsWork && headIsCurrent) { title = fromPage; subtitle = headTitle; }
        else title = headTitle;
        // 副标题优先：播放器窗口内 player-play-title 容器的完整当期标题整句（保留集号前缀与整句，不拆段）；
        // 排除 __title / __sub-title 子节点，避免只取到后半段营销语。
        if (!subtitle) {
            for (let i = 0; i < heads.length; i++) {
                const c = cleanTitle(heads[i]);
                const cls = String(((lastHeadCands[i] || {}).cls) || '');
                if (!c || c.length > 120) continue;
                if (/player-play-title/i.test(cls) && !/__title|__sub-title/i.test(cls)) { subtitle = c; break; }
            }
        }
        // 回退：heads 中命中当期特征、非作品名的条目
        if (!subtitle && currentHead) subtitle = currentHead;
        // 回退：选中选集项整句（含当期小标题，如「第4期(一) 沈腾岳云鹏遭淋雨惩罚暴击」）
        if (!subtitle) {
            const activeText = readActiveItemText();
            if (activeText && !SUB_TITLE_NOISE_RE.test(activeText) && !isPureEpisodeLike(activeText) && !isNoiseSeg(activeText)) {
                const rest = activeText
                    .replace(/第\s*(?:\d{1,4}|[零一二两三四五六七八九十百]{1,4})\s*[集话期章][上下]?/g, '')
                    .trim();
                if (rest) subtitle = activeText;
            }
        }
        if (!title && ld.name) {
            const c = cleanTitle(ld.name);
            if (c.length >= 2 && c.length <= 60 && !isPureEpisodeLike(c) && !PLACEHOLDER_TITLE_RE.test(c)) title = c;
        }
        if (!title && pageIsWork) title = fromPage;
        // 标题区被副标题/占位污染时，document.title 解析出的更短剧名更干净
        if (title && fromPage.length >= 2 && fromPage.length < title.length && title.indexOf(fromPage) === 0) {
            title = fromPage;
        }
        // 标题区多条命中时，取互为前缀的最短干净剧名：播内整句小标题（剧名+日期+当期名）让位于区外短剧名
        if (title) {
            for (const c of headsClean) {
                if (c && c.length >= 2 && c.length < title.length && title.indexOf(c) === 0) { title = c; break; }
            }
        }
        // ODC 等：head 命中「观看剧集」类占位时，强制回退到 document.title 解析
        if (title && PLACEHOLDER_TITLE_RE.test(title) && fromPage.length >= 2) title = fromPage;

        // 集数：选集“正在播放”项 > 播放器标题区 > JSON-LD > document.title。
        // 选集高亮/playing 图标是播放器运行时写上去的，切集时最可靠；
        // 标题区和 document.title 都可能是服务端渲染的初始值，会滞后。
        let episode = readDomEpisode(unit);
        if (!episode) {
            // 标题区同样按严格模式：它常带着「33分钟」这类时长数字，不能瞎猜裸编号
            for (const h of heads) {
                const e = extractEpisode(h, unit, true);
                if (e) { episode = e; break; }
            }
        }
        if (!episode && ld.episode) episode = ld.episode;
        // 只有 document.title 允许非严格（《狂飙》01_电视剧 这种裸编号格式只出现在标题里）
        if (!episode && pageOk) episode = extractEpisode(page, unit);
        // v11.9.0.4.2.47：标签标题「名称+数字」编号段（如《五哈游戏特辑》游戏特辑18-综艺...）：
        // 只取书名号之后、营销尾巴之前的「中文+数字」段，避免把片名尾数字（战狼2）当集数。
        if (!episode && pageOk) {
            const afterBook = String(page).split(/[》〉]/).pop() || '';
            const cleanedNum = afterBook
                .replace(/[-—|_\s]*(?:免费|在线|高清|超清|蓝光|正片|全集|更新|完整版|综艺节目?|电视剧|电影|大片|在线观看|在线播放|手机观看|完整版视频在线观看.*|爱奇艺|iQIYI|iQ\.com|iq\.com|iQiyi.*)$/g, '');
            const nm = cleanedNum.match(/([一-鿿]{2,8})(\d{1,3})(?!\d|年|分钟|小时|秒)/);
            if (nm) {
                const nn = parseInt(nm[2], 10);
                if (nn >= 1 && nn <= 800 && !/^(19|20|21)\d{2}$/.test(nm[2])) episode = nm[1] + nn;
            }
        }
        // MacCMS / 第三方站：URL 里的集序号往往比标题更准
        if (!episode) episode = episodeFromUrl();

        // v6.8.15：通用站也做营销长标题精简（与 YT/B站同一套 extractWorkTitleAndEpisode）
        // 仅当标题偏长或带【】《》# 等营销特征时启用，避免误伤干净短剧名
        try {
            const rawForWork = (title && title.length >= 8) ? title : (pageOk ? page : title);
            const looksMarket = !!(rawForWork && (
                rawForWork.length > 18 ||
                /【[^】]{1,40}】/.test(rawForWork) ||
                /《[^》]{1,20}》/.test(rawForWork) ||
                /#\s*[一-鿿A-Za-z]{2,}/.test(rawForWork) ||
                /\|\s*.{8,}/.test(rawForWork)
            ));
            if (looksMarket && typeof extractWorkTitleAndEpisode === 'function') {
                const parsed = extractWorkTitleAndEpisode(rawForWork);
                if (parsed && parsed.title && parsed.title.length >= 2) {
                    // 精简后明显更短才采用，防止把正常长剧名截断
                    if (!title || parsed.title.length <= title.length) {
                        title = parsed.title;
                    }
                    if (parsed.episode && !episode) episode = parsed.episode;
                }
            }
        } catch (e) {}

        // v11.9.0.4.2.36：整句标题「剧名 第5期(一) 当期小标题」（如爱奇艺 webHead_titleView）：
        // 直接遍历原始 heads（cleanTitle 会把集数后的小标题当尾巴丢掉）。以最后一个季/集号标记为界，
        // 取其后的文本作小标题（不依赖剧名精确匹配，避免零宽/空格导致剧名前缀残留）；再剥上下集括号与剧名残留前缀。
        // v11.9.0.4.2.47：无「第N期」界标时（如「五哈游戏特辑 游戏特辑17 邓超战犬…！」），剥剧名前缀后按段取最后一个叙述句。
        {
            const epRe = /第\s*(?:\d{1,8}|[零一二两三四五六七八九十百]{1,4})\s*[集话期章季][上下]?/g;
            const stripZero = (s) => String(s || '').replace(/[\u200B\u200C\u200D\u2060\u2009\u00A0\u3000\s]/g, '');
            const isNarrSeg = (s) => {
                s = String(s || '').trim();
                if (s.length < 4) return false;
                if (isPureEpisodeLike(s) || PLACEHOLDER_TITLE_RE.test(s)) return false;
                // 纯数字/日期号段、营销词段、站点名段（免费在线观看 / 酷播 / 20261118）不是叙述小标题
                if (/^\d{1,8}$/.test(s)) return false;
                if (isNoiseSeg(s)) return false;
                if (/[！!？?]/.test(s)) return true;
                const flat = s.replace(/\s+/g, '');
                // 「名称+数字」编号段（如 游戏特辑17）：无叙述标点、末尾纯数字，不算小标题
                if (/^\S{1,8}\d{1,3}$/.test(flat)) return false;
                return s.length >= 6;
            };
            let picked = '';
            for (const h of heads) {
                const raw = String(h || '').replace(/\s+/g, ' ').trim();
                if (!raw || raw.length > 120) continue;
                let m, last = null;
                epRe.lastIndex = 0;
                while ((m = epRe.exec(raw)) !== null) last = m;
                let tail = '';
                if (last) {
                    tail = raw.slice(last.index + last[0].length)
                        .replace(/[（(][上下一二两三四五六七八九十0-9]{1,4}[)）]/g, ' ')
                        .replace(/\bEP\s*0*\d{1,3}\b/gi, ' ')
                        .replace(/\bS\s*\d{1,2}\s*[Eex]\s*0*\d{1,3}\b/gi, ' ')
                        .replace(/\s+/g, ' ').trim();
                } else {
                    // 回退：剥剧名前缀，按空白分段，取最后一个叙述句
                    let rest = raw;
                    if (title) {
                        const tn = stripZero(title);
                        const rn0 = stripZero(rest);
                        if (tn && rn0.indexOf(tn) === 0) rest = rest.slice(title.length).trim();
                    }
                    const segs = rest.split(/[\s\-—–_|｜丨]/).filter(Boolean);
                    for (let i = segs.length - 1; i >= 0; i--) {
                        if (isNarrSeg(segs[i])) { tail = segs[i]; break; }
                    }
                }
                // 双保险：容错剥掉仍残留的剧名前缀（忽略零宽/空格差异）
                if (title && tail) {
                    const tn = stripZero(title);
                    const rn = stripZero(tail);
                    if (tn && rn.indexOf(tn) === 0) {
                        tail = tail.slice(tail.length - (rn.length - tn.length)).trim();
                    }
                }
                if (tail && tail.length >= 2 && !isPureEpisodeLike(tail) && !PLACEHOLDER_TITLE_RE.test(tail) && !SUB_TITLE_NOISE_RE.test(tail) && !isNoiseSeg(tail)) {
                    picked = tail;
                    break;
                }
            }
            // 窗口整句切出的叙述小标题最可靠：缺副标时补上；现有副标若是编号残留（非叙述句）则覆盖
            if (picked && (!subtitle || !isNarrSeg(subtitle))) subtitle = picked;
        }

        // v10.1.10：续集编号别丢。爱奇艺刷新后播放器标题区先挂系列名/上一部（辣警狂花），
        // 标签标题却仍是「辣警狂花3-电影-完整版视频在线观看」，于是刷新前后显示不同（尾数字 3 被吃掉，
        // 正是 10.1.2 修过的那个老问题在另一条取数路径上复发）。
        // 规则：没有识别到集数时，若标签标题或其它标题区文本以当前剧名开头、紧跟 1~3 位数字，补回编号；
        // 已有集数时不补，避免把「剧名01」里的集数当成续集编号。
        try {
            if (title && !episode) {
                const tight = String(title).replace(/\s+/g, '');
                const escRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                for (const src of [page].concat(heads)) {
                    const s = String(src || '').replace(/\s+/g, '');
                    if (!s || s.length <= tight.length) continue;
                    const m = s.match(new RegExp('^' + escRe(tight) + '(\\d{1,3})(?!\\d)'));
                    if (m) { title = String(title).replace(/\s+$/, '') + m[1]; break; }
                }
            }
        } catch (e) {}

        // v10.1.15：单位以标签标题为准 —— 爱奇艺综艺另一条取数路径会把「第6期」写成「第6集」，
        // 再经补零就成了「第06集」。同一集号在标签标题里带「期/话/章」时，按标签标题的单位改回来。
        try {
            const em = String(episode || '').match(/^第\s*(\d{1,4})\s*([集话章])$/);
            if (em && page) {
                const qi = String(page).match(/第\s*0*(\d{1,4})\s*([集话期章])/);
                if (qi && parseInt(qi[1], 10) === parseInt(em[1], 10) && qi[2] !== '集') {
                    episode = '第' + parseInt(em[1], 10) + qi[2];
                }
            }
        } catch (e) {}

        // v10.1.15：时长不是集数。播放器标题区常把「106分钟」「1小时46分」摆在同一行，
        // 裸数字一旦被当成集数就会变成「什么意思夫妇 106」。电影页面的裸数字一律不认。
        try {
            const pureNum = /^\d{1,4}$/.test(String(episode || '').trim());
            if (pureNum) {
                const ctx = String(document.title || '') + ' ' + String(page || '') + ' ' + heads.join(' ') + ' ' + String(title || '');
                const durNear = /\d{1,4}\s*(?:分钟|小时|秒钟|秒)/.test(ctx);
                const isMovie = /电影|影片/.test(String(document.title || '') + ' ' + String(page || ''));
                if (durNear || isMovie) episode = '';
            }
        } catch (e) {}

        // 兜底：纯按钮/噪声词（简介/详情/选集/画质…）或纯集数串，不当副标题（优酷简介区「简介」展开按钮曾被当成副标）
        try {
            const subClean = String(subtitle || '').trim();
            if (!subClean || SUB_TITLE_NOISE_RE.test(subClean) || isPureEpisodeLike(subClean) || isNoiseSeg(subClean) || CARD_JUNK_RE.test(subClean) || CARD_JUNK_SUB_RE.test(subClean)) subtitle = '';
        } catch (e) {}

        return { title, episode, subtitle };
    }

    // SPA 换集：统一清缓存 + 立刻去掉上一部标题，避免必须手动刷新
    function pageIdentityKey() {
        try {
            const href = String(location.href || '');
            let m = href.match(/[?&]v=([\w-]{6,})/);
            if (m) return 'yt:' + m[1];
            m = href.match(/\/shorts\/([\w-]{6,})/);
            if (m) return 'yts:' + m[1];
            m = href.match(/\/embed\/([\w-]{6,})/);
            if (m) return 'yte:' + m[1];
            // 爱奇艺 / 腾讯等：路径 + 关键集数参数
            const u = new URL(href);
            let q = '';
            try {
                ['id', 'vid', 'cid', 'tvid', 'aid', 'bvid', 'ep', 'episode', 'play', 'url'].forEach(function (k) {
                    if (u.searchParams.has(k)) q += '&' + k + '=' + u.searchParams.get(k);
                });
            } catch (e) {}
            return u.origin + u.pathname + q;
        } catch (e) {
            return String(location.href || '');
        }
    }
    let lastPageIdentity = '';
    let staleTitleAfterNav = ''; // SPA 切视频后上一集标题残留封锁
    let navForceAcceptUntil = 0; // 切页后短时间内直接接受新标题，不再等两拍
    function clearTitleCachesOnNavigate(reason) {
        try {
            // 记住上一集已显示/识别的标题：换页后若探测仍吐出同一串，视为 SPA 残留，丢弃
            try {
                const prevT = (typeof lastRenderedText === 'string' && lastRenderedText) ? lastRenderedText
                    : ((typeof detectState !== 'undefined' && detectState && detectState.title) ? String(detectState.title) : '');
                if (prevT && prevT.trim()) staleTitleAfterNav = prevT.replace(/\s+/g, ' ').trim();
            } catch (e) {}
            lastRenderedText = null;
            lastRenderedDomText = null;
            pendingText = '';
            pendingHits = 0;
            overlayHasText = false;
            detectState = { title: '', episode: '', source: '' };
            try {
                __etsBroadcastTitle = { title: '', episode: '', text: '', fs: false };
            } catch (e) {}
            try {
                if (titleEl) {
                    titleEl.textContent = '';
                    titleEl.style.opacity = '0';
                }
            } catch (e) {}
            try {
                if (typeof broadcastTitleToFrames === 'function') broadcastTitleToFrames('', '', '');
            } catch (e) {}
        } catch (e) {}
        try { boostDetect(6000); } catch (e) {}
        try { setTimeout(function () { try { updateTitle(); } catch (e) {} }, 80); } catch (e) {}
        try { setTimeout(function () { try { updateTitle(); } catch (e) {} }, 320); } catch (e) {}
        try { setTimeout(function () { try { updateTitle(); } catch (e) {} }, 900); } catch (e) {}
    }
    function checkPageIdentity(force) {
        const id = pageIdentityKey();
        if (!force && id && id === lastPageIdentity) return false;
        if (id !== lastPageIdentity) {
            const prev = lastPageIdentity;
            lastPageIdentity = id;
            lastSeenUrl = String(location.href || '');
            if (prev) clearTitleCachesOnNavigate('spa:' + prev + '->' + id);
            return true;
        }
        return false;
    }
    function installSpaNavHooks() {
        if (window.__etsSpaNavHooks) return;
        window.__etsSpaNavHooks = true;
        try {
            const wrap = function (type) {
                const raw = history[type];
                if (typeof raw !== 'function') return;
                history[type] = function () {
                    const ret = raw.apply(this, arguments);
                    try { setTimeout(function () { checkPageIdentity(false); }, 0); } catch (e) {}
                    return ret;
                };
            };
            wrap('pushState');
            wrap('replaceState');
        } catch (e) {}
        try {
            window.addEventListener('popstate', function () { try { checkPageIdentity(false); } catch (e) {} });
            window.addEventListener('hashchange', function () { try { checkPageIdentity(false); } catch (e) {} });
        } catch (e) {}
        // YouTube 移动/桌面 SPA 事件
        try {
            document.addEventListener('yt-navigate-start', function () { try { lastPageIdentity = ''; clearTitleCachesOnNavigate('yt-start'); boostDetect(8000); } catch (e) {} }, true);
            document.addEventListener('yt-navigate-finish', function () {
                try { lastPageIdentity = ''; checkPageIdentity(true); boostDetect(8000); } catch (e) {}
            }, true);
            document.addEventListener('yt-page-data-updated', function () {
                try { lastPageIdentity = ''; checkPageIdentity(true); boostDetect(8000); } catch (e) {}
            }, true);
            // 移动端/桌面端播放器数据切换（相关推荐点进新视频时有时只派这个）
            // 仅在真正可能换片的事件上检查身份；禁止监听高频 yt-action（会不断清空标题导致“不显示”）
            ['yt-player-updated', 'ytd-watch-player-data-changed'].forEach(function (ev) {
                try {
                    document.addEventListener(ev, function () {
                        try { checkPageIdentity(false); } catch (e) {}
                    }, true);
                } catch (e) {}
            });
        } catch (e) {}
        // 轮询兜底（部分站只改内部状态不触发 history）
        try {
            setInterval(function () { try { checkPageIdentity(false); } catch (e) {} }, 500);
        } catch (e) {}
    }


    let lastRenderedText = null;
    let lastRenderedDomText = null;
    // v6.8.69：列盒渲染后的 DOM 文本快照，用于判断“文本未变”，避免每 2 秒重排列盒
    // v11.9.0.4.2.50：切页抖动闸门状态 —— 记住刚被替换的那一版与切换时刻。
    // 爱奇艺切页/切集时标题区与简介区先后更新，会形成 A→B→A 反复覆盖：
    // 每拍都重排列盒（左右两列重新定位）+ 重播入场动画，看起来就是两侧标题来回抖。
    let prevRenderedText = null;
    let prevTextChangeAt = 0;
    let lastTextChangeAt = 0;
    let lastSeenUrl = ''; // v12.7.3：记录上次识别时的 URL，SPA 切视频/切页面时重置稳定度缓存，避免旧标题残留
    // v6.8.73：初值改 false —— 挂载时还没有文本，按「有内容」渲染会在画面中间闪一个空框
    let overlayHasText = false;
    let lastHasTextAt = Date.now(); // v6.8.60：最近一次识别到文本的时间，空结果宽限内不隐藏，防整条闪没
    let detectState = { title: '', episode: '', subtitle: '', source: '' };

    // 识别状态回显：爱奇艺改版导致选择器失配时，用户在面板上能直接看到“未识别到”，
    // 而不是对着一个空白框猜是脚本坏了还是网站变了。
    // v10.1.9：面板内诊断。控制台信息会被爱奇艺自己的日志冲掉，这里直接把「剧名是从哪读到的」
    // 摊在设置面板底部：标签标题 / 标题区候选 / JSON-LD / 爱奇艺专用解析 / 旧覆盖清扫结果。
    // 诊断扫描结果缓存：全文档 querySelectorAll('*') 较重，URL/标题不变就复用，避免面板开着时每 2 秒重扫一遍大页面
    let diagCache = { key: '', text: '' };
    function buildDiagText() {
        const diagKey = String(location.href || '') + '|' + String(document.title || '') +
            '|' + (detectState.title || '') + '|' + (detectState.episode || '') + '|' + (detectState.subtitle || '');
        if (diagCache.key === diagKey && diagCache.text) return diagCache.text;
        const clip = (s, n) => {
            s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
            return s.length > n ? s.slice(0, n) + '…' : s;
        };
        const out = [];
        out.push('诊断 v' + (function(){ try { return (GM_info && GM_info.script && GM_info.script.version) || '10.1.18'; } catch (e) { return '10.1.18'; } })() + '｜标签标题：' + clip(document.title, 38));
        let heads = [];
        try {
            const raw = readHeadTexts().slice(0, 6);
            heads = raw.map((h, i) => {
                const m = lastHeadCands[i] || {};
                const tag = m.tag ? (m.tag + (m.cls ? '.' + m.cls : '')) : '';
                const zone = m.inPlayer === true ? '播内' : '区外';
                return clip(h, 40) + (tag ? '〔' + tag + '·' + zone + '〕' : '');
            }).filter(Boolean);
        } catch (e) {}
        out.push('标题区：' + (heads.length ? heads.join(' / ') : '—'));
        let ld = '';
        let iq = '';
        try { const j = readJsonLdInfo(); ld = j && j.name ? clip(j.name, 22) : ''; } catch (e) {}
        try {
            if (pickSiteKey() === 'iq' || pickSiteKey() === 'iqiyi') {
                const s = getIqSpecialInfo();
                iq = (s && s.title) ? clip(String(s.title) + ' ' + String(s.episode || ''), 22) : '';
            }
        } catch (e) {}
        out.push('JSON-LD：' + (ld || '—') + '　爱奇艺专用：' + (iq || '—'));
        try {
            out.push('识别结果：剧名：' + clip(detectState.title, 20) + '　集数：' + clip(detectState.episode, 12) + '　副标：' + clip(detectState.subtitle, 20));
        } catch (e) {}
        // 诊断：枚举简介区短中文标题元素（不依赖 class 关键词），补出未被选择器覆盖的候选及其标签/class/href
        try {
            const root = (typeof findPlayerRoot === 'function') ? findPlayerRoot() : null;
            const directText = (el) => {
                let s = '';
                for (const n of el.childNodes) { if (n.nodeType === 3) s += n.textContent; }
                return s.replace(/\s+/g, ' ').trim();
            };
            const docs = [{ doc: document, tag: '页' }];
            try {
                document.querySelectorAll('iframe').forEach((ifr, i) => {
                    const idoc = getSameOriginIframeDoc(ifr);
                    if (idoc) docs.push({ doc: idoc, tag: '帧' + i });
                });
                const walkShDocs = (r, acc) => {
                    Array.from(r.children || []).forEach((el) => {
                        if (el.shadowRoot) { acc.push({ doc: el.shadowRoot, tag: '影' }); walkShDocs(el.shadowRoot, acc); }
                        else walkShDocs(el, acc);
                    });
                };
                walkShDocs(document, docs);
            } catch (e) {}
            const NAV_CLS = /nav|channel|menu|header|breadcrumb|sidebar|sub-nav|all-text|logo|quick_pop|quick_item|quick_app|app_item|create_pop|mod_quick|quick_link|quick_text|create_pop_mid|mod_search|search-wrap|rank-icon/i;
            const stripBtn = (s) => String(s || '').replace(/简介|详情|选集|相关推荐|播放列表|关注|加追|收藏|下载|客户端播放|客户端|立即体验|查看更多|查看全部/g, '').replace(/\s+/g, ' ').trim();
            const NOISE = /登录|特权|推荐|礼包|历史|多端|个性|互动|游戏|下一个|弹幕|高清|准高清|SDR|字幕|语言|体育|生活|资讯|娱乐|美食|影视|综艺|短剧|动漫|少儿|纪录片|新闻|电影|剧集|电视剧|喜剧|剧情|内地|首页|会员|频道|宠物|20\d{2}|人已评|已评|SVIP|VIP|开通|抢先看|中视频|播客|全网搜|热搜|快捷|创作|桌面|添加|特惠|助力|变现|收益|激励|浏览器|搜狗|应用|扶持|作者|全\d+期|更新至/;
            const seenTxt = new Set();
            const collected = [];
            for (const entry of docs) {
                const doc = entry.doc;
                let nodes;
                try { nodes = doc.querySelectorAll('*'); } catch (e) { continue; }
                for (const el of nodes) {
                    const tag = el.tagName.toLowerCase();
                    if (/svg|script|style|noscript|iframe|path|g|img|br|meta|link/.test(tag)) continue;
                    if (entry.doc === document && root && root.contains(el)) continue;
                    const cls0 = String(el.className || '');
                    if (NAV_CLS.test(cls0)) continue;
                    const dt = directText(el);
                    let txt = stripBtn(dt || String(el.textContent || ''));
                    if (txt.length > 16) txt = txt.slice(0, 16);
                    if (txt.length < 2) continue;
                    if (!/[一-鿿]/.test(txt)) continue;
                    if (/^\d{1,2}:\d{2}/.test(txt)) continue;
                    if (NOISE.test(txt)) continue;
                    if (seenTxt.has(txt)) continue;
                    seenTxt.add(txt);
                    const cls = cls0.slice(0, 26);
                    const href = tag === 'A' ? String(el.getAttribute('href') || '').slice(0, 24) : '';
                    const score = (txt.length <= 12) ? 0 : 1;
                    collected.push({ score, line: '[' + entry.tag + ']' + tag + '.' + cls + (href ? '@' + href : '') + '=' + clip(txt, 12) });
                }
            }
            collected.sort((a, b) => a.score - b.score);
            const cand = collected.slice(0, 30).map((x) => x.line);
            lastDetailScan = cand;
            out.push('详情扫描：' + (cand.length ? cand.join(' / ') : '—'));
            // 标题容器专项：h1-h6 / class 含 title/head/name/album/cover/series 的元素，单列避免被导航 header 黑名单误杀
            try {
                const headCands = []; const hcSeen = new Set();
                document.querySelectorAll('h1,h2,h3,h4,[class*="title" i],[class*="album" i],[class*="cover" i],[class*="series" i],[class*="head" i]').forEach((el) => {
                    const tag = el.tagName.toLowerCase();
                    const cls0 = String(el.className || '');
                    const t = stripBtn(el.textContent);
                    if (!t || t.length > 20 || !/[一-鿿]/.test(t)) return;
                    const key = tag + '.' + cls0 + '=' + t;
                    if (hcSeen.has(key)) return; hcSeen.add(key);
                    headCands.push(tag + '.' + cls0.slice(0, 22) + '=' + clip(t, 12));
                });
                if (headCands.length) out.push('标题容器：' + headCands.slice(0, 20).join(' / '));
            } catch (e) {}
            // 简介标题专项：直接核验右侧简介区选择器命中情况与取到的文本
            // （详情扫描的 NOISE 含 20\d{2}，会把「2026腾讯视频星光大赏」这类带年份专辑名整行误杀）
            try {
                const intro = [];
                document.querySelectorAll('div[class*="intro-title" i][title], [data-mvp-identifier="intro"]').forEach((el) => {
                    const attr = String(el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
                    const body = String(el.textContent || '').replace(/\s+/g, ' ').trim();
                    intro.push(clip(attr || body, 16) + '←attr' + (attr && body.indexOf(attr) === 0 && body.length > attr.length ? '+尾' + clip(body.slice(attr.length), 8) : ''));
                });
                out.push('简介标题：' + (intro.length ? intro.slice(0, 6).join(' / ') : '未命中'));
            } catch (e) {}
            // 内嵌数据专项：枚举全局数据对象里的中文字段，定位未渲染进 DOM 的作品名
            try {
                const arr = [];
                const seenObj = new Set();
                const walk = (o, depth) => {
                    if (!o || typeof o !== 'object' || depth > 3) return;
                    if (seenObj.has(o)) return; seenObj.add(o);
                    if (Array.isArray(o)) { o.slice(0, 8).forEach((x) => walk(x, depth + 1)); return; }
                    for (const kk in o) {
                        let v; try { v = o[kk]; } catch (e) { continue; }
                        if (typeof v === 'string') { if (/[一-鿿]/.test(v) && v.length <= 16) arr.push(kk + '=' + v); }
                        else if (v && typeof v === 'object') walk(v, depth + 1);
                    }
                };
                const roots = [];
                ['__VINFO_DATA__', '__INITIAL_STATE__', '__INJECT_HEAD_DATA__', '__STARTUP_CONFIG__'].forEach((k) => { try { if (window[k]) roots.push(window[k]); } catch (e) {} });
                for (const k in window) {
                    if (!/data|state|info|cover|album|play|meta|vinfo/i.test(k)) continue;
                    try { const v = window[k]; if (v && typeof v === 'object' && !Array.isArray(v)) roots.push(v); } catch (e) {}
                }
                roots.forEach((r) => walk(r, 0));
                const uniq = [...new Set(arr)].slice(0, 12);
                if (uniq.length) out.push('内嵌数据：' + uniq.join(' / '));
            } catch (e) {}
            // 可见文本兜底：直接读页面已渲染文本块，暴露 class 探测不到的简介标题
            try {
                const findEl = (txt) => {
                    const core = txt.replace(/第\s*\d+\s*[季期集]|\d+\s*季/g, '').trim();
                    const needle = core || txt;
                    const HRE = /title|head|album|name|series|cover/i;
                    let best = null, bestTitle = null;
                    document.querySelectorAll('*').forEach((el) => {
                        if (/svg|script|style|iframe|path|g|img|br|meta|link/.test(el.tagName.toLowerCase())) return;
                        const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
                        if (!t || t.length > 24 || !t.includes(needle)) return;
                        const cls = String(el.className || '');
                        const tlen = t.length;
                        if (HRE.test(cls)) {
                            if (!bestTitle || tlen < (bestTitle.textContent || '').replace(/\s+/g, ' ').trim().length) bestTitle = el;
                        } else if (!best || tlen < (best.textContent || '').replace(/\s+/g, ' ').trim().length) best = el;
                    });
                    return bestTitle || best;
                };
                const lines = String(document.body.innerText || '').split(/\n/).map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
                const seen2 = new Set(); const vis = [];
                for (const ln of lines) {
                    const txt = stripBtn(ln);
                    if (txt.length < 2 || txt.length > 20) continue;
                    if (!/[一-鿿]/.test(txt)) continue;
                    if (NOISE.test(txt)) continue;
                    if (seen2.has(txt)) continue;
                    seen2.add(txt);
                    const el = findEl(ln);
                    const cls = el ? (el.tagName.toLowerCase() + '.' + String(el.className || '').slice(0, 22)) : '—';
                    vis.push(clip(txt, 12) + '〔' + cls + '〕');
                    if (vis.length >= 12) break;
                }
                if (vis.length) out.push('可见文本：' + vis.join(' / '));
            } catch (e) {}
        } catch (e) { out.push('详情扫描：err'); }
        try {
            const ifrs = Array.from(document.querySelectorAll('iframe'));
            let same = 0, cross = 0;
            const frames = ifrs.map((f, i) => {
                let ok = false;
                try { ok = !!(f.contentDocument || (f.contentWindow && f.contentWindow.document)); } catch (e) { ok = false; }
                if (ok) same++; else cross++;
                const src = (f.getAttribute('src') || '').replace(/^https?:\/\//, '').slice(0, 22);
                return '#' + i + (ok ? '同' : '跨') + ':' + src;
            });
            let shadows = 0;
            const walkSh = (root) => { Array.from(root.children || []).forEach((el) => { if (el.shadowRoot) { shadows++; walkSh(el.shadowRoot); } else walkSh(el); }); };
            walkSh(document);
            out.push('环境：iframe ' + ifrs.length + '（同域' + same + '/跨域' + cross + '） 阴影节点 ' + shadows);
            if (frames.length) out.push('帧地址：' + frames.join('  '));
        } catch (e) { out.push('环境：err'); }
        out.push('旧覆盖：' + (purgeReport && purgeReport.hit ? ('已清 ' + purgeReport.hit + ' 条') : '无'));
        // 显示链路快照：定位「识别到剧名但浮层不显示」是配置关闭 / presence 误判 / 标题层宿主或样式问题
        try {
            let vis = '?', en = '?', fso = '?', ah = '?', oht = '?';
            try { en = config.enabled; fso = config.fullscreenOnly; ah = config.autoHideFullscreen; oht = overlayHasText; vis = isTitleVisibleNow(); } catch (e) { en = 'err:' + e; }
            let np = '?', hp = '?', vInfo = '?';
            try { np = document.documentElement.classList.contains('ets-no-player'); } catch (e) { np = 'err'; }
            try {
                hp = hasRealPlayer();
                const vlist = document.querySelectorAll('video');
                vInfo = vlist.length + ' 个' + (vlist[0] ? '(' + Math.round(vlist[0].getBoundingClientRect().width) + '×' + Math.round(vlist[0].getBoundingClientRect().height) + ',r' + vlist[0].readyState + ',m' + (vlist[0].muted ? 1 : 0) + ')' : '');
            } catch (e) { vInfo = 'err'; }
            let fInfo = '无参照框';
            try {
                if (boxFrame) {
                    const fr = boxFrame.getBoundingClientRect();
                    const fcs = getComputedStyle(boxFrame);
                    fInfo = [Math.round(fr.left) + ',' + Math.round(fr.top), Math.round(fr.width) + '×' + Math.round(fr.height), 'pos=' + fcs.position, 'z=' + fcs.zIndex].join(' ');
                }
            } catch (e) { fInfo = 'err:' + e; }
            let cInfo = '?';
            try {
                cInfo = ['pos=' + config.position, 'lay=' + config.layout, 'ox=' + config.offsetXPx, 'oxW=' + config.offsetXPxWindow,
                    'isFS=' + isStrictFullscreen(), 'fFs=' + refBox().fs].join(' ');
            } catch (e) { cInfo = 'err:' + e; }
            let tInfo = '无标题层';
            try {
                if (titleEl) {
                    const r = titleEl.getBoundingClientRect();
                    const cs = getComputedStyle(titleEl);
                    const bg = (cs.backgroundImage && cs.backgroundImage !== 'none') ? cs.backgroundImage : cs.backgroundColor;
                    tInfo = [titleEl.isConnected ? '已连' : '未连', titleEl.parentElement ? (titleEl.parentElement.tagName + '#' + titleEl.parentElement.id) : '?',
                        Math.round(r.width) + '×' + Math.round(r.height), 'rect=' + Math.round(r.left) + ',' + Math.round(r.top),
                        'pos=' + cs.position, 'op=' + cs.opacity, 'dp=' + cs.display, 'vis=' + cs.visibility,
                        'il=' + titleEl.style.left, 'ir=' + titleEl.style.right, 'ml=' + titleEl.style.marginLeft, 'mr=' + titleEl.style.marginRight,
                        'cml=' + cs.marginLeft, 'cw=' + cs.width, 'wm=' + cs.writingMode,
                        'color=' + cs.color, 'fill=' + cs.webkitTextFillColor, 'bg=' + String(bg).slice(0, 18),
                        'z=' + cs.zIndex, 'tf=' + String(cs.transform).slice(0, 16), '文本=' + clip(titleEl.textContent, 12)].join(' ');
                }
            } catch (e) { tInfo = 'err:' + e; }
            out.push('显示链路：可见=' + vis + ' 开关=' + en + ' 仅全屏=' + fso + ' 全屏隐藏=' + ah + ' 有文本=' + oht + ' 无播放器class=' + np + ' 播放器判定=' + hp + ' 视频=' + vInfo + ' ｜配置：' + cInfo + ' ｜参照框：' + fInfo + ' ｜标题层：' + tInfo);
        } catch (e) {}
        const d = layoutDbg || {};
        out.push('布局：字号' + (d.fs || '—') + ' 屏高' + (d.vh || '—') + ' 估算步进' + (d.step || '—') +
            ' 实步' + (d.realStep || '—') + ' 单列' + (d.perCol || '—') + '格 可排' + (d.fit || '—') + '格' +
            ' 共' + (d.cells || '—') + '格 ' + (d.cols || 0) + '列' +
            (d.heights && d.heights.length ? (' 列高' + d.heights.join('/')) : '') +
            (d.colRects && d.colRects.length ? (' 列矩' + d.colRects.map(r => r ? (r.l + '×' + r.w) : '—').join('/')) : '') +
            (d.top ? (' 顶' + d.top) : '') + (d.flex ? ' FLEX' : ' 非FLEX'));
        diagCache = { key: diagKey, text: out.join('\n') };
        return diagCache.text;
    }

    function refreshDetectState() {
        if (!panelEl) return;
        const box = panelEl.querySelector('#ets-detectState');
        if (!box) return;
        const t = detectState.title || xiT('未识别');
        const e = detectState.episode || xiT('未识别');
        const src = xiT(activeCustomText() ? '自定义文字' : '自动识别');
        box.textContent = xiTf('识别结果 → 剧名：{0}　集数：{1}　来源：{2}', [t, e, src]);
        box.style.color = (detectState.title && detectState.episode) ? '' : themeWarnColor();
        const dg = panelEl.querySelector('#ets-diagBox');
        if (dg) { try { dg.textContent = buildDiagText(); } catch (e) {} }
    }

    function themeWarnColor() {
        const theme = getTheme();
        return (THEMES[config.theme] && config.theme === 'minimal') ? '#c62828' : theme.accent;
    }

    // 剧名与集数各自独立字号：集数默认自动取剧名的 70%，也可手动指定（仍跟随屏幕缩放）
    let currentTitleFs = 0;

    // v6.8.0：列数控制。auto=交给 max-height 自动折列（旧行为）；1/2/3=固定列数
    function columnCountResolved() {
        const v = String(config.columns == null ? 'auto' : config.columns);
        if (v === 'auto' || v === '') return 0;
        const n = parseInt(v, 10);
        const maxC = (config.layout === 'horizontal') ? 6 : 4;
        return n >= 1 && n <= maxC ? n : 0;
    }

    /** 自动折列时的硬上限：竖排 4 列、横排 6 列 */
    function maxAutoColumns() {
        return (config.layout === 'horizontal') ? 6 : 4;
    }

    /**
     * 竖排多列落底对齐（writing-mode:vertical 下 margin/align-self 不可靠）
     * - 用物理坐标 getBoundingClientRect + translateY
     * - 首列垂直居中，第 2 列及之后贴底
     * - 双 rAF + 短延迟复测，等字体/字号落地后再量
     */
    function alignVerticalColumnsBottom(host, colEls) {
        if (!host || !colEls || !colEls.length) return;
        // 记下当前列，供 applyTitleStyle / ResizeObserver 复用
        try { host._etsColEls = colEls.slice(); } catch (e) {}

        // 收敛门控状态：各列当前高度签名一致时保留现状、不再清零重写；
        // RO 重入 guard 与上轮 host 高度，阻断「写 min-height → 尺寸变 → RO 回调 → 再对齐」自激。
        let lastStateSig = '';
        let alignRoGuard = false;
        let lastAlignHostH = 0;

        const measureAndAlign = timed('alignMeasure', () => {
            try {
                if (!host.isConnected) return;
                const cols = (host._etsColEls || colEls).filter(function (c) {
                    return c && c.isConnected;
                });
                if (cols.length < 2) return;

                // v10.1.14：优先看自建列容器的 display —— 它的样式由我们全权掌控，
                // 不会像宿主那样被站点 CSS 改成 block，导致 align-items/align-self 全部失效。
                let alignOwner = host;
                try {
                    if (host._etsColWrap && host._etsColWrap.isConnected) alignOwner = host._etsColWrap;
                } catch (e) {}
                let hostIsFlex = false;
                try { hostIsFlex = /flex/.test(String(getComputedStyle(alignOwner).display || '')); } catch (e) {}

                // 量当前各列高度（不清零、保留上轮补偿）做状态签名；布局没动过就直接保留现状，
                // 既不清零擦掉补偿，也不回流重写，切断 RO 自激与切换期反复补 padding 的抖动。
                const measureHeights = function () {
                    return cols.map(function (c) {
                        const inner = c.firstElementChild && c.classList.contains('evt-col-wrap')
                            ? c.firstElementChild : c;
                        try { return Math.round(inner.getBoundingClientRect().height); }
                        catch (e) { return inner.offsetHeight || 0; }
                    });
                };
                // v11.9.0.4.2.50：签名带上 host 的内联 min-height。站点（爱奇艺定时重写样式）或本站
                // applyTitleStyle 整体重写 cssText 后，落底用的 min-height 会被清掉、列高却不变，
                // 只看列高就会误判「已对齐」直接返回，右侧副列随即失底上窜；带上它即可重贴一次后收敛。
                const stateSig = measureHeights().join(',') + '|' + (hostIsFlex ? 1 : 0) + '|' + String(host.style.minHeight || '');
                if (stateSig === lastStateSig) return;

                // 布局变了：先清推底样式，按自然高度测量
                cols.forEach(function (c) {
                    // v10.1.11：父级若是 flex 且 stretch，各列会被拉成等高，测出来的 maxH - h 恒为 0，
                    // 于是第二列永远不落底。测高前先让每列按自身内容高度排版。
                    c.style.alignSelf = 'flex-start';
                    c.style.paddingTop = '0';
                    c.style.marginTop = '0';
                    c.style.marginBottom = '0';
                    c.style.transform = 'none';
                    c.style.height = 'auto';
                    c.style.minHeight = '0';
                });
                void host.offsetHeight;

                let maxH = 0;
                const rects = [];
                const heights = cols.map(function (c) {
                    // 优先量内部文字盒，避免外层被站点样式撑开
                    let h = 0;
                    const inner = c.firstElementChild && c.classList.contains('evt-col-wrap')
                        ? c.firstElementChild
                        : c;
                    try {
                        const r = inner.getBoundingClientRect();
                        h = Math.round(r.height);
                        rects.push({ l: Math.round(r.left), w: Math.round(r.width), t: Math.round(r.top) });
                    } catch (e) {
                        h = inner.offsetHeight || 0;
                        rects.push(null);
                    }
                    if (h > maxH) maxH = h;
                    return h;
                });
                layoutDbg.colRects = rects.slice();
                if (maxH < 8) return;
                layoutDbg.heights = heights.slice();
                try { layoutDbg.top = Math.round(host.getBoundingClientRect().top); } catch (e) {}

                host.style.setProperty('min-height', maxH + 'px', 'important');
                // 爱奇艺等站会改写父级 height，再钉一次
                host.style.setProperty('height', 'auto', 'important');

                layoutDbg.flex = hostIsFlex;
                layoutDbg.wrap = alignOwner !== host;
                cols.forEach(function (c, i) {
                    const h = heights[i] || 0;
                    const gap = Math.max(0, maxH - h);
                    c.style.boxSizing = 'content-box';
                    if (hostIsFlex) {
                        // 右列对齐方式跟随首列，不单独落底：首列居中则右列居中，首列顶对齐则右列顶对齐
                        c.style.alignSelf = i === 0 ? 'center' : cols[0].style.alignSelf;
                        c.style.paddingTop = '0';
                    } else if (i === 0) {
                        c.style.paddingTop = Math.floor(gap / 2) + 'px';
                    } else {
                        // 右列垂直位置跟随首列（同一份 padding-top），左右对齐规则一致
                        c.style.paddingTop = cols[0].style.paddingTop || Math.floor(gap / 2) + 'px';
                    }
                });

                // 写完补偿后记录当前状态签名，供下轮快速比对
                lastStateSig = measureHeights().join(',') + '|' + (hostIsFlex ? 1 : 0) + '|' + String(host.style.minHeight || '');
            } catch (e) { /* ignore */ }
        });

        requestAnimationFrame(function () {
            requestAnimationFrame(measureAndAlign);
            setTimeout(measureAndAlign, 32);
            setTimeout(measureAndAlign, 100);
            setTimeout(measureAndAlign, 240);
            setTimeout(measureAndAlign, 500);
        });

        // 尺寸变化（全屏切换、字号变）再对齐一次
        try {
            if (typeof ResizeObserver !== 'undefined') {
                if (host._etsColRO) {
                    try { host._etsColRO.disconnect(); } catch (e) {}
                }
                const ro = new ResizeObserver(function () {
                    // guard 阻断回调内写样式再次触发本 RO；高度差 ≤1px 视为未变，跳过对齐
                    if (alignRoGuard || !host.isConnected) return;
                    let h = 0;
                    try { h = Math.round(host.getBoundingClientRect().height); } catch (e) {}
                    if (!h || Math.abs(h - lastAlignHostH) <= 1) return;
                    lastAlignHostH = h;
                    alignRoGuard = true;
                    requestAnimationFrame(function () {
                        try { measureAndAlign(); } finally { alignRoGuard = false; }
                    });
                });
                ro.observe(host);
                host._etsColRO = ro;
            }
        } catch (e) {}
    }

    // v10.1.19：把竖排文本切成「字格单元」。2~3 个字母数字的短词算 1 格（与渲染的
    // .evt-combine 一一对应），其余每个字符各 1 格；空白直接吃掉（与 verticalCellCount 一致）。
    function verticalUnits(text) {
        // v11.9.0.4.2.23：副标题段（\u2061 之后）独立成列，不参与剧名切列
        let src = String(text || '');
        const subCut = src.indexOf('\u2061');
        if (subCut >= 0) src = src.slice(0, subCut);
        const flat = breakDateDigits(src)
            .replace(/[\u200b-\u200f\u2060\u2061\ufeff]+/g, '')
            .replace(/\s+/g, '');
        const chars = Array.from(flat);
        const out = [];
        const merge = config.combineShortWords !== false;
        for (let i = 0; i < chars.length; i++) {
            const ch = chars[i];
            // v11.9.0.4.2.80：日期断串标记保留 0 格单元，跨列后仍不把 2~3 位并成一格
            if (ch === CELL_BREAK) { out.push({ text: CELL_BREAK, cells: 0 }); continue; }
            // v10.1.20：括号单字整组当一个字格单元，禁止把「（上）」切到两列
            if (merge && bracketRunAt(chars, i)) {
                out.push({ text: chars.slice(i, i + 3).join(''), cells: 1, bracket: true });
                i += 2;
                continue;
            }
            if (merge && /[A-Za-z0-9]/.test(ch)) {
                let j = i;
                while (j < chars.length && /[A-Za-z0-9]/.test(chars[j])) j++;
                const run = j - i;
                if (run >= 2 && run <= 3) {
                    out.push({ text: chars.slice(i, j).join(''), cells: 1 });
                    i = j - 1;
                    continue;
                }
                for (let k = i; k < j; k++) out.push({ text: chars[k], cells: 1 });
                i = j - 1;
                continue;
            }
            out.push({ text: ch, cells: 1 });
        }
        return out;
    }

    function splitTextIntoColumns(text, cols, perCol) {
        const flat = String(text || '').replace(/\s*\n\s*/g, ' ').replace(/\s+/g, ' ').trim();
        if (!flat || cols <= 1) return String(text || '').replace(/\s*\n\s*/g, '').trim() || flat;
        // v6.8.30：非中文按「单词」分列，禁止把一个单词拆到两列
        if (isMostlyLatinTitle(flat)) {
            const words = flat.split(/(\s+)/).filter(w => w.length);
            // 按目标列数均分词（保留空格词）
            const tokens = [];
            for (let i = 0; i < words.length; i++) {
                if (/^\s+$/.test(words[i])) {
                    if (tokens.length) tokens[tokens.length - 1] += words[i];
                } else {
                    tokens.push(words[i]);
                }
            }
            if (!tokens.length) return flat;
            const per = Math.max(1, Math.ceil(tokens.length / cols));
            const out = [];
            for (let i = 0; i < tokens.length; i += per) {
                out.push(tokens.slice(i, i + per).join(' ').replace(/\s+/g, ' ').trim());
            }
            return out.filter(Boolean).join('\n');
        }
        // v10.1.19：切列按「字格」走，不按字符数 —— 2~3 个字母数字合成 1 格后，
        // 按字符数切会把比容量多一格的文字塞进同一列，又变成跨列溢出。
        const units = verticalUnits(flat);
        const per = (perCol && perCol > 0) ? perCol : Math.ceil(units.length / cols);
        const out = [];
        let buf = '', used = 0;
        for (const u of units) {
            if (used > 0 && used + u.cells > per) { out.push(buf); buf = ''; used = 0; }
            buf += u.text;
            used += u.cells;
        }
        if (buf) out.push(buf);
        return out.join('\n');
    }

    // v6.8.2：竖排固定列数放不下时，自动退回「折列」显示，避免一列长到屏幕外
    let titleWrapFallback = false;
    // v6.8.53：当前是否处于「固定多列 + 非首列居中」的列盒渲染模式（供样式层读）
    let layoutColsMode = false;
    // v6.8.14：稳定竖排定位/字号，避免英文标题每帧微抖
    let stableTitleFs = 0;
    let stableTitleTop = null;
    let stableStyleKey = '';
    let stableWrapFallback = false;
    let lastLatinMode = false;

    // v6.8.32：仅「拉丁单词型」标题强制横排。
    // 汉字 / 假名 / 韩文等「逐字书写」体系与中文一样可竖排，不因非拉丁就改横排。
    function isCharScriptTitle(s) {
        const t = String(s || '').replace(/\s+/g, '');
        if (!t) return false;
        // CJK 统一表意 + 假名 + 韩文音节/字母 + 全角标点
        const chars = (t.match(/[\u4e00-\u9fff\u3040-\u30ff\u31f0-\u31ff\u3400-\u4dbf\uf900-\ufaff\uac00-\ud7af\u1100-\u11ff\u3130-\u318f]/g) || []).length;
        return chars > 0 && chars >= t.length * 0.4;
    }

    // 外文脚本：阿拉伯 / 希腊 / 斯拉夫(西里尔) / 希伯来 —— 竖排会拆断连字或阅读顺序，需横排
    const ARABIC_SCRIPT_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
    const GREEK_SCRIPT_RE = /[\u0370-\u03FF\u1F00-\u1FFF]/;
    const CYRILLIC_SCRIPT_RE = /[\u0400-\u04FF\u0500-\u052F\u2DE0-\u2DFF\uA640-\uA69F]/;
    const HEBREW_SCRIPT_RE = /[\u0590-\u05FF\uFB1D-\uFB4F]/;

    // 标题里是否出现「外文单词」：拉丁（EP/ep 集数标记除外）/ 阿拉伯 / 希腊 / 斯拉夫 / 希伯来
    // 仅此条件触发自动转横排；中文综艺「第N期/第N季」等纯中文+数字保持竖排。
    function hasForeignAlphaWords(s) {
        const raw = String(s || '');
        if (!raw) return false;
        if (ARABIC_SCRIPT_RE.test(raw) || GREEK_SCRIPT_RE.test(raw) ||
            CYRILLIC_SCRIPT_RE.test(raw) || HEBREW_SCRIPT_RE.test(raw)) {
            return true;
        }
        // 拉丁字母：先剥 EP / S01E02 这类集数标记，再按「英文单词长度」判断是否触发横排。
        // 口径：少于 3 个字母的短词（up/pv/op/TV/Op 等）不算外文，不拖成横排；
        // 出现 ≥3 字母的英文单词才判横排（如「Spider-Man 02」「潜行 Sneak 01」）。
        const strippedEp = raw
            .replace(/\b[Ee][Pp]\s*\d{0,4}\b/g, ' ')
            .replace(/\b[Ee][Pp]\b/g, ' ')
            .replace(/\bS\s*\d{1,2}\s*[Eex]\s*0*\d{1,3}\b/gi, ' ')
            .replace(/Part\s*\d+/gi, ' '); // 续集编号 Part 2 与 EP/季号同类，不算外文单词，不拖成横排
        if (/[A-Za-z]{3,}/.test(strippedEp)) return true;
        // 阿拉伯数字（含 ≥4 位长编号、日期号 20260905）一律竖排：不触发整段横排。
        // 压格规则见 appendVerticalOrientedText：1~3 位合一个字位，≥4 位逐字竖列、单个数字一个字位。
        return false;
    }

    // 兼容旧名：拉丁/外文单词型标题 → 自动横排
    function isMostlyLatinTitle(s) {
        return hasForeignAlphaWords(s);
    }

    function longestLatinWordLen(s) {
        let max = 0;
        // 跳过纯 EP## 标记，不把它当超长单词去压字号
        const re = /[A-Za-z0-9][A-Za-z0-9'’\-]{1,}/g;
        let m;
        while ((m = re.exec(String(s || ''))) !== null) {
            if (/^[Ee][Pp]\d{0,4}$/.test(m[0])) continue;
            if (m[0].length > max) max = m[0].length;
        }
        return max;
    }

    // 集数标签本身不再强制整段横排（综艺「第2期」「第3季第1期」恢复竖排）。
    // 仅当集数标签里已经带外文（S01E02 / EP01 以外的拉丁等）时仍可提示，但最终由 hasForeignAlphaWords 决定。
    function episodeForcesHorizontal(ep) {
        const label = String(ep || '').trim();
        if (!label) return false;
        // 纯中文期/季/集 + 数字：不强制横排
        if (/^第?\s*\d{1,8}\s*[集话期章季]/.test(label) || /^\d{1,4}\s*[集话期章]?$/.test(label)) return false;
        if (/^第\s*\d{1,3}\s*季(\s*第\s*\d{1,4}\s*[集话期章]?)?$/.test(label)) return false;
        // 其余交给 hasForeignAlphaWords（S01E02 含拉丁会横排；超长无外文标签也不再因长度强制横排）
        return hasForeignAlphaWords(label);
    }

    function effectiveLayout(titleText) {
        const sample = titleText != null ? titleText : (titleEl && titleEl.textContent);
        // v10.1.1：自动横排条件——仅外文（拉丁单词 / 阿拉伯、希腊、斯拉夫、希伯来等外文脚本）；
        // 阿拉伯数字（含 ≥4 位长编号、日期号）一律竖排，不触发整段横排。
        // v11.9.0.4.2.64：主列（剧名+集数）与副列（小标题）用同一套判定，左右一致。
        // v11.9.0.4.2.67：集数标签（第N期/集/季）单独判横排，纯中文期号保持竖排。
        let namePart = String(sample || '');
        let epPart = '';
        let subPart = '';
        try {
            if (detectState && detectState.title) namePart = String(detectState.title);
            if (detectState && detectState.episode) epPart = String(detectState.episode);
            if (detectState && detectState.subtitle && config.showSubtitle !== false) subPart = String(detectState.subtitle);
        } catch (e) {}
        // 剧名文本若混了末尾集数标签，剥掉再判，避免期号日期号触发整块横排
        namePart = namePart
            .replace(/\s*第\s*\d{1,8}\s*[集话期章季][上下]?\s*$/, '')
            .replace(/\s*EP\s*\d{1,4}([上下])?\s*$/i, '')
            .replace(/\s*S\d{1,2}\s*E\d{1,3}(?:\s*[-–—]?\s*\d)?\s*$/i, '')
            .trim();
        if (hasForeignAlphaWords(namePart) || episodeForcesHorizontal(epPart) || hasForeignAlphaWords(subPart)) return 'horizontal';
        return config.layout === 'horizontal' ? 'horizontal' : 'vertical';
    }

    function computeTitleFontSize(isVertical, textOverride) {
        // v10.0.8：末列合并标志每帧复位（竖排命中时置位，末尾绕过字号滞后）
        tailMergeApplied = false;
        // 不每帧清零 wrap 状态：英文长标题在临界高度上会在 1/2 列间来回跳
        // titleWrapFallback 仅在字符数明显变短时复位
        const prevWrap = titleWrapFallback;
        // v11.1.0.0.0：字号分两类 —— 全屏用「字号」，页面模式用「非全屏字号」（0 = 跟随）
        const baseFs = (!isStrictFullscreen() && Number(config.fontSizeWindow) > 0)
            ? Math.max(10, Number(config.fontSizeWindow))
            : Math.max(10, Number(config.fontSize) || 36);
        const viewportScale = config.adaptiveFontSize
            ? (isPip() ? 1 : Math.min(1, viewportWidth() / 1200, viewportHeight() / 720))
            : 1;
        let fs = Math.max(14, Math.round(baseFs * viewportScale));
        if (isVertical) {
            const raw = String(textOverride != null ? textOverride : ((titleEl && titleEl.textContent) || ''));
            // v6.8.40：字号估算与单列极限对齐（顶 45 + 底 0 + padding 40）
            const avail = Math.max(80, viewportHeight() - VERT_MARGIN_TOP - VERT_MARGIN_BOTTOM - VERT_PAD_Y);
            const fixedCols = columnCountResolved();
            if (fixedCols >= 2) {
                // v6.8.0：固定列数时按「最高那一列」的字数与总宽反推字号，保证正好 N 列不折行
                const gapFixed = Math.max(0, Number(config.columnGap) || 0);
                const flatLen = Math.max(1, verticalCellCount(raw));
                const perCol = Math.ceil(flatLen / fixedCols);
                const maxByH = Math.floor(avail / perCol) - gapFixed;
                const maxByW = Math.floor((viewportWidth() * 0.78 - 16) / fixedCols) - gapFixed;
                // v6.8.2：先按可用高度收缩字号；压到 12px 还放不下（超长剧名挤成 1 列会超出屏幕），
                // 就退回自动折列，宁可多一列也不让文字跑到屏幕外。
                const minFs = Math.max(16, Math.round(fs * 0.7));
                if (maxByH >= minFs) {
                    fs = Math.min(fs, maxByH, maxByW);
                } else if (maxByH >= 12) {
                    fs = Math.max(12, Math.min(maxByH, maxByW));
                } else {
                    titleWrapFallback = true;
                    const len2 = flatLen;
                    const perCol2 = verticalColCapacity(fs, raw, 0);
                    const widthCols2 = verticalMaxCols(fs);
                    const need2 = Math.ceil(len2 / perCol2);
                    if (need2 > widthCols2) {
                        const factor = Math.max(0.7, Math.sqrt(widthCols2 / need2));
                        fs = Math.max(14, Math.round(fs * factor));
                    }
                }
            } else if (fixedCols === 1 || config.compactEp !== false) {
                // v6.8.70：字号优先。先按用户字号铺开，装不下就继续多折列（第一列按屏幕底部满列切分）；
                // 只有列数真正超出屏宽 78vw 时才逐轮缩字号，直到整块放得下——不会再出现「放大字号就溢出屏幕」。
                const len = verticalCellCount(raw);
                if (len > 0) {
                    let guard = 0;
                    while (guard++ < 16) {
                        const perCol = verticalColCapacity(fs, raw, 0);
                        const need = Math.max(1, Math.ceil(len / perCol));
                        const widthCols = verticalMaxCols(fs);
                        if (need <= widthCols || fs <= 12) break;
                        const ratio = Math.max(0.4, Math.sqrt(widthCols / need));
                        const next = Math.max(12, Math.floor(fs * Math.min(0.94, ratio)));
                        if (next >= fs) break;
                        fs = next;
                    }
                }
                // v10.0.8：末列只剩两个汉字位时略缩字号，把这几个字并进前一列
                const tailMerged = mergeShortTailColumn(fs, raw);
                if (tailMerged !== fs) { fs = tailMerged; tailMergeApplied = true; }
            } else {
                const longest = Math.max(1, raw.split('\n').reduce((m, line) => Math.max(m, verticalCellCount(line)), 0));
                const stepNow = verticalStep(fs, raw);
                if (longest * stepNow > avail) fs = Math.max(14, Math.floor(avail / longest - (stepNow - fs)));
            }
        } else {
            // v6.8.1：横排不再靠省略号收场。自动/双列/三列都按「每行可放多少字」估行数，
            // 字太多就折行并把字号收到能放下为止；只有「单列」才保持单行+省略号。
            const fixedColsX = columnCountResolved();
            {
                const rawX = String(titleEl.textContent || '');
                const flatLenX = rawX.replace(/\s+/g, '').length || 1;
                // v6.8.6：靠左/靠右与样式 max-width 对齐，避免字号仍按全宽估算
                const sideNarrow = config.position === 'left' || config.position === 'right';
                const maxWX = (sideNarrow
                    ? Math.min(viewportWidth() * 0.36, 340)
                    : Math.min(viewportWidth() * 0.72, 560)) - 36;
                const linesX = fixedColsX >= 2
                    ? fixedColsX
                    : Math.max(1, Math.ceil((flatLenX * fs) / Math.max(1, maxWX)));
                const perLineX = Math.ceil(flatLenX / linesX);
                const byWX = Math.floor(maxWX / Math.max(1, perLineX));
                const byHX = Math.floor((viewportHeight() * 0.65) / Math.max(1, linesX) / 1.35);
                // v6.8.31：超长单词以「整词不拆」为先，字号压到单列能放下该词
                const longWord = longestLatinWordLen(rawX);
                const byWord = longWord > 0 ? Math.floor(maxWX / longWord) : fs;
                // 下限再放宽到 12，尽量放全标题（含超长单词）
                const minFxX = Math.max(12, Math.min(14, Math.round(fs * 0.55)));
                fs = Math.max(minFxX, Math.min(fs, byWX, byHX, byWord || fs));
            }
        }

        // v6.8.14：wrap 与字号滞后，避免英文在临界点来回切换
        if (titleWrapFallback) stableWrapFallback = true;
        if (stableWrapFallback && !titleWrapFallback) {
            const lenNow = Array.from(String((titleEl && titleEl.textContent) || '').replace(/\s+/g, '')).length;
            if (lenNow > 8) titleWrapFallback = true;
            else stableWrapFallback = false;
        }
        if (tailMergeApplied || tailMergeWas) {
            // v10.0.8：末列合并带来的小幅缩字直接生效，不被「差<2px 回拉」吃掉；恢复时也即时刷新稳定值
            stableTitleFs = fs;
        } else if (typeof stableTitleFs === 'number' && stableTitleFs > 0 && Math.abs(fs - stableTitleFs) < 2) {
            fs = stableTitleFs;
        } else {
            stableTitleFs = fs;
        }
        tailMergeWas = tailMergeApplied;
        return fs;
    }

    function computeEpisodeFontSize(fs) {
        const manual = Number(config.episodeFontSize) || 0;
        if (manual > 0) {
            // 手动值同样按当前缩放比例折算，小屏上不会比剧名还大
            const mainFs = (!isStrictFullscreen() && Number(config.fontSizeWindow) > 0)
                ? Math.max(10, Number(config.fontSizeWindow))
                : Math.max(1, Number(config.fontSize) || 36);
            const ratio = fs / mainFs;
            return Math.max(10, Math.round(manual * ratio));
        }
        return Math.max(12, Math.round(fs * 0.7));
    }

    // v6.7.1 / v6.8.5：集数归一为数字后统一两位显示（1→01，12→12，100→100）；
    // 没有任何阿拉伯数字时（如「上」「下」「预告」）原样返回，不硬造数字。

    function preferCnEpisodeLabels() {
        try {
            if (config && config.forceArabicEp) return false;
        } catch (e) {}
        return true;
    }

    function episodeNumberText(ep) {
        const raw = String(ep || '').trim();
        if (!raw) return '';
        // 日期 / 长数字串（≥5 位）原样保留，不转中文
        if (/\d{5,}/.test(raw) || /\d{4}\s*[-/.年]\s*\d{1,2}/.test(raw)) return raw;

        const useCn = preferCnEpisodeLabels() && typeof intToCnNum === 'function';
        const num = (x) => {
            const n = parseInt(x, 10);
            if (!Number.isFinite(n)) return String(x);
            return useCn ? intToCnNum(n) : String(n);
        };
        const numEp = (x) => {
            const n = parseInt(x, 10);
            if (!Number.isFinite(n)) return String(x);
            if (useCn) return intToCnNum(n);
            return pad2(n);
        };

        const seTag = raw.match(/第\s*(\d{1,3})\s*季\s*第\s*(\d{1,4})\s*([集话章])?/);
        if (seTag) return '第' + num(seTag[1]) + '季第' + numEp(seTag[2]) + (seTag[3] || '集');

        const seQi = raw.match(/第\s*(\d{1,3})\s*季\s*第\s*(\d{1,4})\s*期/);
        if (seQi) return '第' + num(seQi[1]) + '季第' + num(seQi[2]) + '期';

        const soloSeason = raw.match(/^第\s*(\d{1,3})\s*季$/);
        if (soloSeason) return '第' + num(soloSeason[1]) + '季';

        const qiTag = raw.match(/^第\s*(\d{1,4})\s*期$/);
        if (qiTag) return '第' + num(qiTag[1]) + '期';

        const jiTag = raw.match(/^第\s*(\d{1,4})\s*([集话章])$/);
        if (jiTag) return '第' + numEp(jiTag[1]) + jiTag[2];

        const epTag = raw.match(/^EP\s*(\d{1,4})\s*([上下])?$/i);
        if (epTag) {
            if (useCn) return '第' + numEp(epTag[1]) + '集' + (epTag[2] || '');
            return 'EP' + pad2(epTag[1]) + (epTag[2] || '');
        }

        const seTag2 = raw.match(/^S\s*(\d{1,2})\s*E\s*(\d{1,3})(?:\s*[-–]?\s*(\d))?$/i);
        if (seTag2) {
            if (useCn) {
                let s = '第' + num(seTag2[1]) + '季第' + numEp(seTag2[2]) + '集';
                if (seTag2[3]) s += '-' + num(seTag2[3]);
                return s;
            }
            let s = 'S' + pad2(seTag2[1]) + 'E' + pad2(seTag2[2]);
            if (seTag2[3]) s += '-' + seTag2[3];
            return s;
        }

        const pure = raw.match(/^0*(\d{1,4})$/);
        if (pure) return numEp(pure[1]);

        const cnMap = { 一: '1', 二: '2', 三: '3', 四: '4', 五: '5', 六: '6', 七: '7', 八: '8', 九: '9', 十: '10' };
        const plain = raw.replace(/^第\s*/, '').replace(/\s*(集|话|期|章)\s*$/, '').trim();
        if (cnMap[plain]) {
            if (/期\s*$/.test(raw)) return '第' + (useCn ? plain : cnMap[plain]) + '期';
            if (/[集话章]\s*$/.test(raw)) {
                const u = raw.match(/[集话章]/)[0];
                return '第' + (useCn ? plain : pad2(cnMap[plain])) + u;
            }
            return useCn ? plain : pad2(cnMap[plain]);
        }
        if (/^第\s*[零一二三四五六七八九十百千两〇]+/.test(raw)) {
            return raw.replace(/\s+/g, '');
        }

        return raw;
    }

    function titleEpisodeSep() {
        return config.layout === 'vertical' ? '\u21F3' : '\u21DB'; // ☟ : ☞
    }
    function titleHasSepNearEnd(t) {
        // 末尾一段里已有常见分隔符
        return /[\u21DB\u21F3·•\|｜/／\-–—_:：]\s*[^ \u21DB\u21F3·•\|｜/／\-–—_:：]{0,12}$/.test(String(t || ''));
    }
    function displayText(title, episode) {
        const t = config.displayMode !== 'episode' && title ? tidyTitleSymbols(title) : '';
        const e = config.displayMode !== 'title' && episode ? String(episode).trim() : '';
        if (config.compactEp !== false) {
            const num = episodeNumberText(e);
            if (t && num) {
                const tail = t.match(/(\d+)\s*$/);
                const norm = (s) => String(s).replace(/^0+(?=\d)/, '');
                if (tail && norm(tail[1]) === norm(num)) return t;
                const tagTail = t.match(/(?:第|EP|S\d{1,2}E)\s*0*(\d{1,4})\s*[集话期章季]?\s*$/i);
                if (tagTail && norm(tagTail[1]) === norm(num)) return t;
                // 标题末尾已带分隔符（用户/站点自带），直接拼数字，不重复插入 ☞/☟
                if (titleHasSepNearEnd(t)) {
                    if (/[\u21DB\u21F3·•\|｜/／\-–—_:：]\s*$/.test(t)) return t + num;
                    return t; // 分隔后已有内容且集号已在其中时上面已 return；此处保守不叠
                }
                return t + titleEpisodeSep() + num;
            }
            return t || num || '';
        }
        if (t && e) {
            if (titleHasSepNearEnd(t)) {
                if (/[\u21DB\u21F3·•\|｜/／\-–—_:：]\s*$/.test(t)) return t + e;
                return t;
            }
            // 非合并模式：同侧仍用方向分隔符；若布局把集数另列则 join 换行由渲染层处理
            return t + titleEpisodeSep() + e;
        }
        return t || e || '';
    }

    // v6.8.60：把两位集数压成约 1 个汉字字位，追加到给定容器（列盒或单 span）
    function appendEpCell(container, raw, kind) {
        const isVert = effectiveLayout(raw) === 'vertical';
        const cellBase = [
            'display:inline-block', 'width:1.05em', 'max-width:1.05em', 'box-sizing:border-box',
            'text-align:center', 'white-space:nowrap', 'vertical-align:baseline',
            'letter-spacing:-0.08em', 'padding-right:0.08em',
        ];
        if (isVert) {
            cellBase.push('text-orientation:upright', 'writing-mode:horizontal-tb');
        }
        if (kind === 'num') {
            // 1~3 位数字整体压成约 1 个汉字字位；≥4 位长编号/日期号逐字竖列、单个数字一个字位
            const digits = String(raw).replace(/\D/g, '');
            // v11.9.0.4.2.80：≥4 位长编号/日期号逐字各占一格（横竖排一致），1~3 位仍压成一格
            if (digits.length >= 4) {
                digits.split('').forEach((d) => {
                    const cell = document.createElement('span');
                    cell.className = 'evt-ep-digits';
                    cell.textContent = d;
                    cell.style.cssText = cellBase.join(';');
                    container.appendChild(cell);
                });
            } else {
                const epSpan = document.createElement('span');
                epSpan.className = 'evt-ep-digits';
                epSpan.textContent = raw;
                epSpan.style.cssText = cellBase.join(';');
                container.appendChild(epSpan);
            }
        } else if (kind === 'tag') {
            // v6.8.67：EP 合一字 + 数字合一字；第N集/期/季 完整显示，其中集数数字（集/话/章）补零并合一字位，季/期数字不补零也合一字位
            const epMatch = String(raw).match(/^EP\s*(\d{1,4})\s*([上下])?$/i);
            const sMatch = String(raw).match(/^S\s*(\d{1,2})\s*E\s*(\d{1,3})(?:\s*[-–]?\s*(\d))?$/i);
            const diMatch = String(raw).match(/^第\s*(\d{1,8}|[零一二两三四五六七八九十百]{1,4})\s*([集话期章季])$/);
            if (isVert && epMatch) {
                const epCell = document.createElement('span');
                epCell.className = 'evt-ep-digits evt-ep-prefix';
                epCell.textContent = 'EP';
                epCell.style.cssText = cellBase.concat([
                    'font-size:0.85em',
                    'width:1.1em', 'max-width:1.1em', 'letter-spacing:-0.05em',
                ]).join(';');
                container.appendChild(epCell);
                const epNumText = pad2(epMatch[1]) + (epMatch[2] || '');
                if (String(epMatch[1]).length >= 4) {
                    // ≥4 位长编号逐字各占一格（与长日期列同口径）
                    epNumText.split('').forEach((d) => {
                        const c = document.createElement('span');
                        c.className = 'evt-ep-digits';
                        c.textContent = d;
                        c.style.cssText = cellBase.join(';');
                        container.appendChild(c);
                    });
                } else {
                    const numCell = document.createElement('span');
                    numCell.className = 'evt-ep-digits';
                    numCell.textContent = epNumText;
                    numCell.style.cssText = cellBase.join(';');
                    container.appendChild(numCell);
                }
            } else if (isVert && sMatch) {
                const sCell = document.createElement('span');
                sCell.className = 'evt-ep-digits';
                sCell.textContent = 'S' + pad2(sMatch[1]) + 'E' + pad2(sMatch[2]) + (sMatch[3] ? '-' + sMatch[3] : '');
                sCell.style.cssText = cellBase.concat([
                    'width:1.6em', 'max-width:1.6em', 'letter-spacing:-0.12em', 'font-size:0.9em',
                ]).join(';');
                container.appendChild(sCell);
            } else if (isVert && diMatch) {
                // 第 + 数字(合一字位) + 单位
                container.appendChild(document.createTextNode('第'));
                const unit = diMatch[2];
                const numStr = diMatch[1];
                if (/[零一二两三四五六七八九十百]/.test(numStr)) {
                    // 中文数字逐字竖排，不压进横排合并格（二十四 → 第/二/十/四/集 自上而下竖排）
                    container.appendChild(document.createTextNode(numStr));
                } else if (numStr.length >= 4) {
                    // ≥4 位长编号逐字竖列、单个数字一个字位
                    numStr.split('').forEach((d) => {
                        const c = document.createElement('span');
                        c.className = 'evt-ep-digits';
                        c.textContent = d;
                        c.style.cssText = cellBase.join(';');
                        container.appendChild(c);
                    });
                } else {
                    const numCell = document.createElement('span');
                    numCell.className = 'evt-ep-digits';
                    // 集/话/章补零；季/期不补零；阿拉伯数字合一字位横压
                    numCell.textContent = numStr;
                    numCell.style.cssText = cellBase.join(';');
                    container.appendChild(numCell);
                }
                container.appendChild(document.createTextNode(unit));
            } else {
                container.appendChild(document.createTextNode(raw));
            }
        } else {
            container.appendChild(document.createTextNode(raw));
        }
    }

    // 渲染：合并模式下整块只有一个 span（单列；超长剧名由 max-height 自动折成多列）；
    // 关闭合并则保留旧行为：剧名 span + 换行 + 集数 span，各用各的字号。
    // v6.8.20：合并模式下两位集数用 .evt-ep-digits 包住，CSS 压成 1 个汉字字位。
    function renderTitleParts(title, episode, fsOverride) {
        if (!titleEl) return;
        while (titleEl.firstChild) titleEl.removeChild(titleEl.firstChild);
        layoutColsMode = false;
        // 主/副列共用同一份有效布局判定（含副标），长数字/日期号/外文命中即整段横排，左右一致
        const isVert = effectiveLayout(displayText(title, episode)) === 'vertical';
        if (config.compactEp !== false) {
            const text = displayText(title, episode);
            // v6.8.0：固定列数时按列数均分；单列会把多余换行去掉
            const colsFixed = columnCountResolved();
            const fsNow = Math.round(fsOverride || currentTitleFs || 24);
            // v6.8.70：单列容量以「屏幕底部」为折列线算，每列都排满到屏幕底再折下一列。
            // 旧写法把列宽（字号 + 列间距）当字格步进，列间距越大每列越短，折列点就落在播放条上方。
            const perColNow = verticalColCapacity(fsNow, text);
            layoutDbg = { fs: fsNow, vh: viewportHeight(), step: verticalStep(fsNow, text), perCol: perColNow, cells: verticalPlanCells(text), cols: 0, heights: null, top: 0, fit: 0, cells0: 0, realStep: 0, need: 0 };

            // v6.8.60：集数独立成列；剧名主体按列容量装满到底再换列，集数两位压成一个汉字字位
            // v10.0.8：与字号估算共用同一份拆分，保证「字格」口径一致（末列合并才靠得住）
            const titleParts = splitMainAndEpisode(text);
            let mainText = titleParts.mainText, epRaw = titleParts.epRaw, epKind = titleParts.epKind;
            // displayText 的 ☞/☟ 拼集数抽不出 epRaw → 补抽并剥离，隐藏副标时才能把集数移到对向侧
            try {
                const recovered = recoverEpisodeFromParts(mainText, epRaw, epKind);
                mainText = recovered.mainText;
                epRaw = recovered.epRaw;
                epKind = recovered.epKind;
            } catch (e) {}

            let mainCols;
            if (colsFixed) {
                mainCols = splitTextIntoColumns(mainText, colsFixed, perColNow);
            } else if (isVert) {
                const cells = verticalPlanCells(text);
                const need = Math.min(maxAutoColumns(), Math.max(1, Math.ceil(cells / perColNow)));
                layoutDbg.need = need;
                mainCols = need > 1 ? splitTextIntoColumns(mainText, need, perColNow) : mainText;
            } else {
                mainCols = mainText;
            }
            // 长标题（YouTube/B站等）按整句均分两侧：四句 2-2、三句 2-1；均分布局两端分列，不跟随位置钉单边
            // v11.9.0.4.2.80 / v11.9.0.4.4.16：
            // 显示副标：对向侧放叙述小标题，编号段+集数放主侧；
            // 隐藏副标：叙述不显示，编号段+集数强制放到对向侧（副标位置）。
            const showSub = config.showSubtitle !== false;
            const rawSub = (typeof currentParts === 'function') ? (currentParts().subtitle || '') : '';
            const subParts = rawSub ? splitSubtitleIndexParts(rawSub) : { indexText: '', narrative: '' };
            const subtitle = showSub ? (subParts.narrative || '') : '';
            // 隐藏副标时：副标里的日期/期号等编号 + 主集数，都落到对向侧
            let suffixText = showSub ? '' : String(subParts.indexText || '').trim();
            if (!showSub && epRaw && suffixText && sameIndexSuffix(suffixText, epRaw)) {
                // 编号与集数重复时，后缀列只保留一份（后面 appendEpCell 再挂规范化集数格）
                suffixText = '';
            }
            const sentParts = splitSentences(mainText);
            // 无剧名的长标题按符号均分两侧；隐藏副标后，标题本身占满两侧时不再要求 10 格门槛
            const longMulti = sentParts.length >= 2 && verticalCellCount(mainText) >= (subtitle ? 10 : 4);
            const splitOneSegment = (seg) => String(splitTextIntoColumns(seg, maxAutoColumns(), perColNow) || '')
                .split('\n').map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
            // 长标题按句末符号均匀分两侧：无真实副标时左段进主组、右段进右侧副组；有真实副标时沿用归属规则，两段都进主组
            let restSeg = '';
            let colTexts;
            if (longMulti) {
                const sides = splitSentencesTwoSides(mainText);
                if (subtitle) {
                    colTexts = sides.flatMap(splitOneSegment);
                } else {
                    colTexts = splitOneSegment(sides[0] || '');
                    restSeg = sides[1] || '';
                }
            } else {
                colTexts = String(mainCols || '').split('\n')
                    .map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
            }

            // v10.1.12：末列要给集数格留位置。56px 那张图里「第01集」被挤掉最后那个「集」，
            // 单独跑到第二列顶上——就是末列排满后集数格再撑出去。这里先算一遍，
            // 末列字数 + 集数格数超过单列容量时，多切一列重排。
            if (epRaw && colTexts.length && !longMulti) {
                const epCells = epCellCount(epRaw, epKind);
                const lastCells = verticalCellCount(colTexts[colTexts.length - 1]);
                if (lastCells + epCells > perColNow) {
                    const cols2 = Math.min(maxAutoColumns(), colTexts.length + 1);
                    const retry = String(splitTextIntoColumns(mainText, cols2, perColNow) || '')
                        .split('\n').map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
                    if (retry.length > colTexts.length) {
                        colTexts.length = 0;
                        retry.forEach((s) => colTexts.push(s));
                    }
                }
            }

            layoutDbg.cols = colTexts.length;

            const effSubtitle = subtitle || restSeg;
            // 竖排/横排都按主侧/副侧两端分列；组内文本方向各自跟随有效布局（竖排折列 / 横排单行）
            const restColAlign = config.centerRestCols !== false;
            // 竖排：剧名多列，或带集数/小标题时都走列盒；集数/小标题独立成副列，不挤在剧名列里。
            if (restColAlign && colTexts.length >= 1 && (epRaw || subtitle || restSeg || suffixText || colTexts.length >= 2)) {
                // 多列竖排：列盒 + padding-top 物理落底（爱奇艺/iq.com 会定时重写样式，transform 易被冲掉）
                layoutColsMode = true;
                const colEls = [];
                const mainCols = [];
                // 竖排组内纵向堆叠列；横排组内横向并排。主/副两端分列规则两侧一致
                const colDir = isVert ? 'column' : 'row';
                // v10.1.14：列盒统一塞进自建 flex 容器，靠 CSS 交叉轴对齐落底。
                // 原来靠「宿主是否 flex + padding 量高度差」，宿主一旦是 block 或被站点改写，
                // align-items/align-self 全部失效，第二列就永远顶在最上面。
                const colWrap = document.createElement('span');
                colWrap.className = 'evt-cols';
                // 两端分列：竖排剧名/集数/小标题沿纵向分上下列，横排沿横向分左右；靠右位置整体镜像
                colWrap.style.cssText = 'display:flex !important;flex-direction:' + colDir + ' !important;justify-content:space-between !important;align-items:center !important;gap:' +
                    Math.max(0, Number(config.columnGap) || 0) + 'px !important;width:100%;';
                colTexts.forEach((ct) => {
                    const col = document.createElement('span');
                    col.className = 'evt-col evt-col-first';
                    col.style.cssText = [
                        'display:block',
                        'flex:0 0 auto',
                        'min-width:1.05em',
                        'white-space:pre',
                        'text-align:inherit',
                        'box-sizing:content-box',
                    ].join(';');
                    if (isVert) appendVerticalOrientedText(col, ct); else col.textContent = stripCellBreak(ct);
                    mainCols.push(col);
                });
                const hasSub = !!effSubtitle;
                // v11.9.0.4.2.80：副标位置承载编号后缀 —— 隐藏副标时把日期/集数/期数/季数补到副标处；
                // 显示副标时整句照旧进副侧，集数并入主列首列（与剧名同侧，避免被两端分列顶到中央）。
                let suffixCol = null;
                if (!subtitle && (suffixText || epRaw)) {
                    suffixCol = document.createElement('span');
                    suffixCol.className = 'evt-col evt-col-rest';
                    suffixCol.style.cssText = [
                        'display:block',
                        'flex:0 0 auto',
                        'min-width:1.05em',
                        'white-space:pre',
                        'text-align:inherit',
                        'box-sizing:content-box',
                    ].join(';');
                    if (suffixText) {
                        if (isVert) appendVerticalOrientedText(suffixCol, suffixText);
                        else suffixCol.textContent = suffixText;
                    }
                    if (epRaw && !sameIndexSuffix(suffixText, epRaw)) appendEpCell(suffixCol, epRaw, epKind);
                }
                // 副标题整句独立成副侧列；长副标按单列容量自动折第二列，不允许单列长句撑出窗口。
                let subCols = [];
                if (effSubtitle) {
                    const subLines = (isVert
                        ? String(splitTextIntoColumns(effSubtitle, maxAutoColumns(), perColNow) || '')
                        : effSubtitle)
                        .split('\n').map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
                    subLines.forEach((s) => {
                        const col = document.createElement('span');
                        col.className = 'evt-col evt-col-rest';
                        col.style.cssText = [
                            'display:block',
                            'flex:0 0 auto',
                            'min-width:1.05em',
                            'white-space:pre',
                            'text-align:inherit',
                            'box-sizing:content-box',
                        ].join(';');
                        if (isVert) appendVerticalOrientedText(col, s);
                        else col.textContent = stripCellBreak(s);
                        subCols.push(col);
                    });
                }
                // 显示副标时：编号段 + 集数并入主列首列（与剧名同侧）；隐藏副标时由 suffixCol 承接
                // 集数前补回方向分隔符（☞/☟），避免关/开副标题后分隔符丢失
                if (showSub && mainCols[0]) {
                    if (subParts.indexText && !sameIndexSuffix(subParts.indexText, epRaw)) {
                        try {
                            if (isVert) appendVerticalOrientedText(mainCols[0], subParts.indexText);
                            else mainCols[0].appendChild(document.createTextNode(subParts.indexText));
                        } catch (e) {}
                    }
                    if (epRaw) {
                        try {
                            const sep = (typeof titleEpisodeSep === 'function') ? titleEpisodeSep() : (isVert ? '\u21F3' : '\u21DB');
                            // 末尾还没有分隔符时才插入
                            const tail = String(mainCols[0].textContent || '');
                            if (!/[\u21DB\u21F3·•|｜/／\-–—_:：]\s*$/.test(tail)) {
                                mainCols[0].appendChild(document.createTextNode(sep));
                            }
                        } catch (e) {}
                        appendEpCell(mainCols[0], epRaw, epKind);
                    }
                }
                // 归属规则：有独立副标题时，剧名+集数在主侧、播内整句在对侧；
                // 主副一致（无独立副标）时，集数移到对侧。靠右位置整体镜像。
                // 主列（剧名折列）与副列（集数/小标题）分组：
                // space-between 只拉开「主组 ↔ 副组」，组内多列仅用 columnGap，避免折列后被拉满整宽。
                const gapPx = Math.max(0, Number(config.columnGap) || 0);
                const groupStyle = 'display:flex !important;flex-direction:' + colDir + ' !important;justify-content:flex-start !important;align-items:center !important;gap:' +
                    gapPx + 'px !important;flex:0 0 auto !important;';
                const mainGroupEl = document.createElement('span');
                mainGroupEl.className = 'evt-cols-main';
                mainGroupEl.style.cssText = groupStyle;
                mainCols.forEach((c) => { mainGroupEl.appendChild(c); colEls.push(c); });
                const restGroup = [];
                if (hasSub) subCols.forEach((c) => restGroup.push(c));
                if (suffixCol) restGroup.push(suffixCol);
                let restGroupEl = null;
                if (restGroup.length) {
                    restGroupEl = document.createElement('span');
                    restGroupEl.className = 'evt-cols-rest';
                    restGroupEl.style.cssText = groupStyle;
                    restGroup.forEach((c) => { restGroupEl.appendChild(c); colEls.push(c); });
                }
                // 外层：有副组时两端分列；仅主组时靠位置贴边，不再 width:100% + space-between 拉大列距
                const mirror = config.position === 'right';
                if (restGroupEl) {
                    colWrap.style.cssText = 'display:flex !important;flex-direction:' + colDir + ' !important;justify-content:space-between !important;align-items:center !important;gap:0 !important;width:100%;';
                    if (mirror) { colWrap.appendChild(restGroupEl); colWrap.appendChild(mainGroupEl); }
                    else { colWrap.appendChild(mainGroupEl); colWrap.appendChild(restGroupEl); }
                } else {
                    colWrap.style.cssText = 'display:flex !important;flex-direction:' + colDir + ' !important;justify-content:flex-start !important;align-items:center !important;gap:' +
                        gapPx + 'px !important;width:auto;max-width:100%;';
                    colWrap.appendChild(mainGroupEl);
                }
                titleEl.appendChild(colWrap);
                try { titleEl._etsColWrap = colWrap; } catch (e) {}
                if (isVert) {
                    alignVerticalColumnsBottom(titleEl, colEls);
                    scheduleColumnAutofit(fsNow, text);
                    applyEpisodeFontSize();
                    try {
                        // 字号落地后再对齐；爱奇艺约 800ms 一轮刷新，500ms 内多测几次
                        requestAnimationFrame(function () { alignVerticalColumnsBottom(titleEl, colEls); });
                        setTimeout(function () { alignVerticalColumnsBottom(titleEl, colEls); }, 350);
                    } catch (e) {}
                } else {
                    applyEpisodeFontSize();
                }
                return;
            }
            layoutColsMode = false;
            const outText = text;
            if (outText) {
                const span = document.createElement('span');
                span.className = 'evt-title';
                // 尾部「　\u2060 + 数字」拆出，数字单独占 1em 字位
                // v6.8.50：EP 01 这类标签的「EP」两个字母合用一个汉字符宽，集数数字各占一个字位
                const mTag = outText.match(/^(.*?)[\u2009\u00a0　\s]*\u2060\s*(EP\s*\d{1,4}\s*[上下]?|S\d{1,2}E\d{1,3}(?:\s*[-–]?\s*\d)?|第\s*(?:\d{1,4}|[零一二两三四五六七八九十百]{1,4})\s*[集话期章季])$/i);
                if (mTag) {
                    if (mTag[1]) span.appendChild(document.createTextNode(mTag[1]));
                    span.appendChild(document.createTextNode('\u2009\u2060'));
                    const tag = mTag[2].replace(/\s+/g, '');
                    const isVertTag = isVert;
                    // v6.8.67：EP / 第N集/期/季 完整显示与压缩
                    const epDigits = tag.match(/^EP\s*(\d{1,4})\s*([上下])?$/i);
                    const diMatch = tag.match(/^第\s*(\d{1,4}|[零一二两三四五六七八九十百]{1,4})\s*([集话期章季])$/);
                    const cellBase = [
                        'display:inline-block',
                        'width:1.05em',
                        'max-width:1.05em',
                        'box-sizing:border-box',
                        'text-align:center',
                        'white-space:nowrap',
                        'vertical-align:baseline',
                    ];
                    if (isVertTag && epDigits) {
                        const epCell = document.createElement('span');
                        epCell.className = 'evt-ep-digits evt-ep-prefix';
                        epCell.textContent = 'EP';
                        epCell.style.cssText = cellBase.concat([
                            'writing-mode:horizontal-tb',
                            'text-orientation:upright',
                            'font-size:0.85em',
                            'width:1.1em',
                            'max-width:1.1em',
                            'letter-spacing:-0.05em',
                        ]).join(';');
                        span.appendChild(epCell);
                        const epNumText = pad2(epDigits[1]) + (epDigits[2] || '');
                        const epNumStyle = cellBase.concat([
                            'writing-mode:horizontal-tb',
                            'text-orientation:upright',
                            'letter-spacing:-0.08em',
                        ]).join(';');
                        if (String(epDigits[1]).length >= 4) {
                            // ≥4 位长编号逐字各占一格
                            epNumText.split('').forEach((d) => {
                                const c = document.createElement('span');
                                c.className = 'evt-ep-digits';
                                c.textContent = d;
                                c.style.cssText = epNumStyle;
                                span.appendChild(c);
                            });
                        } else {
                            const numCell = document.createElement('span');
                            numCell.className = 'evt-ep-digits';
                            numCell.textContent = epNumText;
                            numCell.style.cssText = epNumStyle;
                            span.appendChild(numCell);
                        }
                    } else if (isVertTag && diMatch) {
                        span.appendChild(document.createTextNode('第'));
                        const unit = diMatch[2];
                        const numStr = diMatch[1];
                        if (/[零一二两三四五六七八九十百]/.test(numStr)) {
                            // 中文数字逐字竖排，不压进横排合并格
                            span.appendChild(document.createTextNode(numStr));
                        } else if (/^\d{4,}$/.test(numStr)) {
                            // ≥4 位长编号逐字各占一格
                            const numStyle = cellBase.concat([
                                'writing-mode:horizontal-tb',
                                'text-orientation:upright',
                                'letter-spacing:-0.08em',
                            ]).join(';');
                            numStr.split('').forEach((d) => {
                                const c = document.createElement('span');
                                c.className = 'evt-ep-digits';
                                c.textContent = d;
                                c.style.cssText = numStyle;
                                span.appendChild(c);
                            });
                        } else {
                            const numCell = document.createElement('span');
                            numCell.className = 'evt-ep-digits';
                            numCell.textContent = /[集话章]/.test(unit) ? pad2(numStr) : numStr;
                            numCell.style.cssText = cellBase.concat([
                                'writing-mode:horizontal-tb',
                                'text-orientation:upright',
                                'letter-spacing:-0.08em',
                            ]).join(';');
                            span.appendChild(numCell);
                        }
                        span.appendChild(document.createTextNode(unit));
                    } else {
                        span.appendChild(document.createTextNode(tag));
                    }
                    titleEl.appendChild(span);
                    applyEpisodeFontSize();
                    return;
                }
                const m = outText.match(/^(.*?)[\u2009\u00a0　]?\u2060(\d{1,4})$/);
                if (m) {
                    if (m[1]) span.appendChild(document.createTextNode(m[1]));
                    span.appendChild(document.createTextNode('\u2009\u2060'));
                    const numTxt = m[2];
                    // 两位（及三位）集数整体压成约 1 个汉字字位：固定宽 1em + 负字距；
                    // v11.9.0.4.2.80：≥4 位长编号/日期号逐字各占一格，不参与合一字位
                    const epCellStyle = [
                        'display:inline-block',
                        'width:1.05em',
                        'max-width:1.05em',
                        'box-sizing:border-box',
                        'text-align:center',
                        'white-space:nowrap',
                        'letter-spacing:-0.08em;margin-inline-start:0.15em',
                        'padding-right:0.08em',
                        'vertical-align:baseline',
                        isVert ? 'text-orientation:upright' : '',
                        isVert ? 'writing-mode:horizontal-tb' : '',
                    ].filter(Boolean).join(';');
                    if (numTxt.length >= 4) {
                        numTxt.split('').forEach((d) => {
                            const c = document.createElement('span');
                            c.className = 'evt-ep-digits';
                            c.textContent = d;
                            c.style.cssText = epCellStyle;
                            span.appendChild(c);
                        });
                    } else {
                        const epSpan = document.createElement('span');
                        epSpan.className = 'evt-ep-digits';
                        epSpan.textContent = numTxt;
                        epSpan.style.cssText = epCellStyle;
                        span.appendChild(epSpan);
                    }
                } else {
                    if (isVert) appendVerticalOrientedText(span, outText); else span.textContent = outText;
                }
                titleEl.appendChild(span);
                // v10.1.16：单段也跑一次自校正 —— 就是这条路径的字数估计偏大，
                // 才让整段被 max-height 挤成两列、第二列无从落底。
                scheduleColumnAutofit(fsNow, text);
            }
            applyEpisodeFontSize();
            return;
        }
        const showTitle = config.displayMode !== 'episode' && !!title;
        const showEp = config.displayMode !== 'title' && !!episode;
        if (showTitle) {
            const t = document.createElement('span');
            t.className = 'evt-title';
            const titleStr = tidyTitleSymbols(title);
            if (isVert) appendVerticalOrientedText(t, titleStr);
            else t.textContent = titleStr;
            titleEl.appendChild(t);
        }
        // 竖排用换行分两列；横排单行，用间隔符，避免 nowrap 把集数裁掉
        if (showTitle && showEp) {
            // v6.8.0：竖排单列时不另起一列，用一个空格接在剧名后面
            // v6.8.1：横排双列/三列改用换行分隔（折行显示），其余仍用间隔符
            const colsNow = columnCountResolved();
            const sep = !isVert
                ? (colsNow >= 2 ? '\n' : ' · ')
                : (colsNow === 1 ? ' ' : '\n');
            titleEl.appendChild(document.createTextNode(sep));
        }
        if (showEp) {
            const e = document.createElement('span');
            e.className = 'evt-episode';
            e.textContent = episode;
            titleEl.appendChild(e);
        }
        applyEpisodeFontSize();
    }

    function applyEpisodeFontSize() {
        if (!titleEl) return;
        const ep = titleEl.querySelector('.evt-episode');
        if (ep) ep.style.fontSize = computeEpisodeFontSize(currentTitleFs || 24) + 'px';
    }

    // v6.8.49：集数已含季号时，剧名里的「第N季」去掉，避免季号重复显示
    function cleanTitleSeason(title, episode) {
        if (!title || !episode || !/^第\s*[0-9零一二两三四五六七八九十百]+\s*季/.test(episode)) return title;
        const cleaned = title.replace(/第\s*[0-9零一二两三四五六七八九十百]+\s*季\s*/g, ' ').replace(/\s+/g, ' ').trim();
        return cleaned || title;
    }

    // v6.8.73：识别结果「稳定度门控」—— 切页面 / 切全屏 / 换集的瞬间，站点 DOM 常先给出
    // 只含站点名、半截剧名、或带日期数字的临时标题；这类临时标题又短又常被判成横排，
    // 直接渲染就会先在画面中间闪一段小字号，过一会才跳回正确位置和字号。
    // 规则：
    //   1) 同一部剧（共同前缀 ≥ 60%）或文本变长（半截 → 全名）→ 立刻应用，换集不延迟；
    //   2) 只有「可疑的收缩 / 换站文本」需要连续两次识别一致（两个探测周期）才应用；
    //   3) 首屏第一次出文字同样要稳定两拍，避免先闪临时状态。
    let pendingText = '';
    let pendingHits = 0;
    let fastDetectUntil = 0;
    let fastDetectTimer = null;

    function acceptDetectedText(text) {
        const prev = lastRenderedText;
        // 刚切页：只要不是上一集残留标题，立刻接受，避免一直钉着旧标题
        if (navForceAcceptUntil && Date.now() < navForceAcceptUntil) {
            try {
                const norm = String(text || '').replace(/\s+/g, ' ').trim();
                const stale = String(staleTitleAfterNav || '').replace(/\s+/g, ' ').trim();
                if (norm && (!stale || norm !== stale)) {
                    navForceAcceptUntil = 0;
                    return true;
                }
            } catch (e) {}
        }
        if (!prev) return pendingHits >= 2;
        if (text === prev) return true;
        const a = String(prev).replace(/\s+/g, '');
        const b = String(text).replace(/\s+/g, '');
        if (!b) return true;                       // 空结果交给 1.5s 宽限逻辑
        // v11.9.0.4.2.50：来回翻闸门。新文本正是「上一版」且刚被替换不到 3 秒 → 判为两个来源互相覆盖，
        // 连稳三拍（切页期间 260ms 一拍，约 0.8s）才切回，避免 A→B→A 每拍重排、两侧标题上下/左右跳。
        if (prevRenderedText && b === String(prevRenderedText).replace(/\s+/g, '') && (Date.now() - prevTextChangeAt) < 3000) {
            return pendingHits >= 3;
        }
        let k = 0;
        while (k < a.length && k < b.length && a[k] === b[k]) k++;
        const common = k / Math.max(1, Math.min(a.length, b.length));
        // v11.7.1：b 是 a 的纯前缀且明显更短时，完整剧名被截掉了尾部（年份/续集编号/副标题）。
        // 普通换集两边等长、去英文尾巴丢的是字母，不受影响；只有「丢掉数字编号或非英文尾巴」的收缩
        // 才收紧到两拍一致，避免完整标题被播放器里更短的半截剧名瞬时覆盖。
        if (k === b.length && b.length > 0 && a.length - b.length >= 2) {
            const tail = a.slice(b.length);
            const droppedNumber = /\d/.test(tail);
            const droppedLetters = /^[A-Za-z\s\-–—_·.]+$/.test(tail);
            // 丢掉数字编号 / 非英文尾巴 → 可疑收缩，两拍一致再切；纯英文尾巴属于去英文尾巴，放行
            if (droppedNumber || !droppedLetters) return pendingHits >= 2;
            return true;
        } else if (common >= 0.6) {
            return true;                            // 同一部剧：换集 / 去掉英文尾巴
        }
        if (b.length > a.length) return true;      // 补全：半截 → 全名
        return pendingHits >= 2;                   // 可疑收缩 / 换站文本：稳定两拍再切
    }

    // 切换后的 4 秒内把探测节奏压到 260ms（平时 2s），让「稳定两拍」的等待只有 ~0.5s
    function boostDetect(ms) {
        fastDetectUntil = Math.max(fastDetectUntil, Date.now() + (ms || 4000));
        if (fastDetectTimer) return;
        fastDetectTimer = setInterval(timed('fastDetect', function () {
            if (!titleEl) return;
            if (Date.now() > fastDetectUntil) {
                clearInterval(fastDetectTimer);
                fastDetectTimer = null;
                return;
            }
            updateTitle();
        }), 260);
    }

    let purgeLogged = false;
    function updateTitle() {
        // 帧内让位收口：父页已有剧名 / 跨域帧非全屏 / 本帧无播放器表面 → 隐藏本帧标题，避免与父页双层叠加
        if (isInPlayerFrame() && (isHuarenHost() || frameYieldsToParent() || !ownDocHasPlayerSurface() || crossOriginFrameYieldsWhenNotFullscreen())) {
            if (titleEl) {
                try { titleEl.style.setProperty('display', 'none', 'important'); titleEl.style.setProperty('opacity', '0', 'important'); } catch (e) {}
            }
            return;
        }
        if (!titleEl) return;
        // SPA 切视频 / 切页面：清掉上一部的稳定度门控缓存，避免旧标题停在画面上不更新
        const curUrl = String(location.href || '');
        try { checkPageIdentity(false); } catch (e) {}
        if (curUrl !== lastSeenUrl) {
            lastSeenUrl = curUrl;
            lastRenderedText = null;
            lastRenderedDomText = null;
            pendingText = '';
            pendingHits = 0;
            overlayHasText = false;
            lastHasTextAt = Date.now();
            try {
                if (titleEl && titleEl.textContent) {
                    // 身份已变但浮层还挂着旧字 → 先清空，等新识别
                    titleEl.textContent = '';
                }
            } catch (e) {}
        }
        if (!purgeLogged) {
            purgeLogged = true;
            try {
                console.info('[剧集脚本] 启动诊断', {
                    key: siteStoreKey(config.perSite),
                    customText: config.customText,
                    enabled: config.customTextEnabled,
                    purged: purgeReport,
                });
            } catch (e) {}
        }
        const info = getEpisodeInfo();
        // 季号归入剧名：不再把剧名里的「第N季」剥掉（旧 cleanTitleSeason 与该口径冲突，停用）。
        const title = info.title;
        const episode = info.episode;
        const subtitle = info.subtitle || '';

        // 降级链：两个都有 → 剧名+集数；只有一个 → 只显示那一个；都没有 → 整块隐藏
        const parts = [];
        if (config.displayMode !== 'episode' && title) parts.push(title);
        if (config.displayMode !== 'title' && episode) parts.push(episode);
        const text = displayText(title, episode);

        detectState.title = title;
        detectState.episode = episode;
        detectState.subtitle = subtitle;

        const nowHasText = !!text.trim();
        if (nowHasText) {
            lastHasTextAt = Date.now();
            if (!overlayHasText) { overlayHasText = true; applyTitleStyle(); }
        } else if (overlayHasText && Date.now() - lastHasTextAt > 1500) {
            // 识别瞬时为空不立刻隐藏，宽限 1.5s，避免标题整条闪一下又恢复
            overlayHasText = false;
            applyTitleStyle();
        }
        if (!nowHasText) {
            refreshDetectState();
            return;
        }

        // v6.8.73：稳定度门控（见 acceptDetectedText 注释）：临时标题先不画，稳定后再换
        // SPA 换集：仅在切页后数秒内丢弃「与上一集完全相同」的残留结果，避免误伤正常识别
        try {
            if (staleTitleAfterNav) {
                const norm = String(text || '').replace(/\s+/g, ' ').trim();
                const stale = String(staleTitleAfterNav).replace(/\s+/g, ' ').trim();
                const ageOk = (typeof staleTitleAfterNavAt === 'number')
                    ? (Date.now() - staleTitleAfterNavAt < 4000) : true;
                if (ageOk && norm && stale && norm === stale) {
                    pendingText = '';
                    pendingHits = 0;
                    boostDetect(3000);
                    refreshDetectState();
                    return;
                }
                if (norm && stale && norm !== stale) { staleTitleAfterNav = ''; }
                if (!ageOk) staleTitleAfterNav = '';
            }
        } catch (e) {}
        if (text !== lastRenderedText && text !== pendingText) {
            pendingText = text;
            pendingHits = 1;
            boostDetect();
        } else if (text === pendingText) {
            pendingHits = Math.min(9, pendingHits + 1);
        }
        if (text === lastRenderedText && titleEl.textContent === lastRenderedDomText) {
            refreshDetectState();
            return; // 文本没变就不重排
        }
        if (!acceptDetectedText(text)) {
            refreshDetectState();
            return; // 临时文本：不覆盖已显示的标题，避免画面中间先闪一个小字号横排
        }
        pendingText = '';
        pendingHits = 0;
        const hadRealText = !!(lastRenderedText && lastRenderedText.trim());
        // v11.9.0.4.2.50：记录「被替换的那一版」与本次切换时刻：前者给来回翻闸门，后者给入场动画节流
        const msSinceLastChange = Date.now() - lastTextChangeAt;
        if (hadRealText && lastRenderedText !== text) {
            prevRenderedText = lastRenderedText;
            prevTextChangeAt = Date.now();
        }
        lastRenderedText = text;
        lastTextChangeAt = Date.now();
        // 文案变化时允许重新定位/字号（否则滞后会粘住旧高度）
        stableTitleTop = null;
        stableStyleKey = '';
        if (Array.from(String(text).replace(/\s+/g, '')).length <= 8) {
            stableWrapFallback = false;
            titleWrapFallback = false;
        }
        // v6.8.70：文本切列与样式在 applyTitleStyle 内按「最终字号」一次完成
        // （字号变化也会触发重新切列，放大字号不再溢出屏幕）
        lastRenderedDomText = null;
        applyTitleStyle();
        lastRenderedDomText = titleEl.textContent;
        contentChangedAt = Date.now(); // 沉浸淡出重新计时
        // 只在“原本已有内容 → 换成新内容”时重播，避免首次识别出来也闪一下
        // v11.9.0.4.2.50：同一轮切页里 1.2 秒内的连续改写不再重播入场动画。
        // 原本每次文案变化都从侧边滑入 20px + 透明度 0→1，切页时集数/小标题分两拍到达就滑两次，看着像抖动。
        if (hadRealText && nowHasText && config.replayOnEpisodeChange && msSinceLastChange > 1200) playEntranceAnimation();
        refreshDetectState();
    }

    // ============ 全屏检测 ============

    // DPlayer（huaren.live）：网页全屏只改 class，不触发 fullscreenchange
    function watchDplayerFullscreen() {
        let bound = new WeakSet();
        // v11.9.0.4.2.29：scan 与重排回调做 rAF 节流。页面弹幕/推荐流高频变动 DOM 时，
        // 文档级 observer 每批 childList 都同步 querySelectorAll，播放器 class 抖动又触发 mountOverlays
        // + applyTitleStyle 强制布局，是隐性 CPU/重排热点；合并到每帧最多跑一次。
        let scanScheduled = false;
        const scheduleScan = () => {
            if (scanScheduled) return;
            scanScheduled = true;
            requestAnimationFrame(() => { scanScheduled = false; scan(); });
        };
        let layoutScheduled = false;
        const scheduleLayout = () => {
            if (layoutScheduled) return;
            layoutScheduled = true;
            requestAnimationFrame(() => { layoutScheduled = false; try { mountOverlays(); applyTitleStyle(true); } catch (e) {} });
        };
        const bind = (el) => {
            if (!el || bound.has(el)) return;
            bound.add(el);
            try {
                const obs = new MutationObserver(scheduleLayout);
                obs.observe(el, { attributes: true, attributeFilter: ['class'] });
            } catch (e) {}
        };
        const scan = () => {
            try {
                document.querySelectorAll('.dplayer, #player').forEach(bind);
            } catch (e) {}
        };
        scan();
        setInterval(timed('dplayerScan', scheduleScan), 2000);
        try {
            const mo = new MutationObserver(scheduleScan);
            mo.observe(document.documentElement, { childList: true, subtree: true });
        } catch (e) {}
    }

    function checkFullscreen() {
        try { recoverVideoFullscreenHost(); } catch (e) {}
        // 不再 demote/exit：只同步剧名显示
        try {
            if (typeof useIframeSafeMode === 'function' && useIframeSafeMode()) {
                const fsEl = getNativeFullscreenElement();
                if (fsEl && String(fsEl.tagName || '').toUpperCase() === 'IFRAME') {
                    try {
                        if (titleEl) {
                            titleEl.style.setProperty('display', 'none', 'important');
                            titleEl.style.setProperty('opacity', '0', 'important');
                        }
                    } catch (e) {}
                    try {
                        if (fsEl.contentWindow) {
                            fsEl.contentWindow.postMessage({ type: 'ets-paint-frame-title' }, '*');
                        }
                    } catch (e) {}
                } else {
                    try {
                        if (titleEl) {
                            titleEl.style.removeProperty('display');
                            titleEl.style.removeProperty('opacity');
                        }
                    } catch (e) {}
                    try { clearIframeTitleMirror(); } catch (e) {}
                }
            }
        } catch (e) {}
        boostDetect();   // v6.8.73：切全屏/换宿主后短时间内加快探测，稳定两拍即生效
        mountOverlays();
        applyTitleStyle(true); // 全屏切换必须强制重绘，避免样式指纹跳过导致「全屏不显示」
        try { syncTitleIntoFullscreenIframe(); } catch (e) {}
        try { paintFrameLocalTitle(); } catch (e) {}
        try {
            requestAnimationFrame(function () {
                try { syncTitleIntoFullscreenIframe(); } catch (e) {}
                try { paintFrameLocalTitle(); } catch (e) {}
                setTimeout(function () {
                    try { syncTitleIntoFullscreenIframe(); } catch (e) {}
                    try { paintFrameLocalTitle(); } catch (e) {}
                }, 200);
            });
        } catch (e) {}
        applyAvatarStyle();   // v6.0：头像按钮默认只跟随全屏显隐
        updateTitle();
        // v6.6：窗口模式被隐藏、进全屏才首次露面时，把入场动画补上（只播一次）
        if (config.animation && !animationPlayed && isTitleVisibleNow()) {
            playEntranceAnimation();
            animationPlayed = true;
        }
    }

    // 轻量校准：只在「宿主变了 / 全屏状态变了 / 节点被播放器重建摘掉」时才重绘，
    // 避免高频重写 cssText 造成闪烁。
    let lastBoxSig = '';
    function syncOverlay(force) {
        if (!titleEl) return;
        const fsChanged = isFullscreen() !== lastFsState;
        // v11.1.0.0.1：分别核对「框挂在参照框宿主」与「齿轮/面板挂在 uiHost」，
        // 不能拿 getOverlayHost() 跟框的父节点比（页面模式下二者本来就不同，会每秒重绘）
        const frameOk = !!(boxFrame && boxFrame.isConnected
            && titleEl.parentElement === boxFrame
            && boxFrame.parentElement === frameHostFor());
        const uiOk = !!(gearEl && gearEl.isConnected && gearEl.parentElement === panelHostFor())
            && (!isPanelVisible() || !panelEl || panelEl.parentElement === panelHostFor());
        const hostChanged = !titleEl.isConnected || !frameOk || !uiOk;
        const fadeChanged = shouldFadeNow() !== lastFaded;
        // v11.1.0.0.1：参照框挪了（页面滚动、播放窗口改尺寸）也要重排，否则剧名停在旧位置
        const b = refBox();
        const sig = (b.fs ? 1 : 0) + ':' + Math.round(b.left) + ':' + Math.round(b.top)
            + ':' + Math.round(b.width) + ':' + Math.round(b.height);
        const boxMoved = sig !== lastBoxSig;
        lastBoxSig = sig;
        if (force || fsChanged || hostChanged || fadeChanged || boxMoved) checkFullscreen();
        // 顶层定时把剧名 + 全屏状态广播给播放器帧（含后加载帧）；帧内再向下转发到最内层
        try { broadcastTitleToFrames(detectState.title, detectState.episode, lastRenderedText || ''); } catch (e) {}
    }

    ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange']
        .forEach(evt => document.addEventListener(evt, checkFullscreen));
    // 画中画（PiP）进入/退出：按小窗参照系重排剧名与字号（含 Safari webkit 模式切换）
    ['enterpictureinpicture', 'leavepictureinpicture', 'webkitpresentationmodechanged']
        .forEach(evt => document.addEventListener(evt, checkFullscreen));
    // 部分站点进入/退出伪全屏只触发 fullscreenerror 或不触发事件，靠下面的轮询兜底
    window.addEventListener('resize', timed('resizeSync', () => syncOverlay(true)));
    // 页面滚动时播放器可能随内容移动：只把「参照框」挪到位（剧名是框内的 absolute 子元素，
    // 框一动就跟着走），不重写字号/排版，滚动过程不会有额外开销
    let scrollTick = false;
    window.addEventListener('scroll', () => {
        if (scrollTick) return;
        scrollTick = true;
        requestAnimationFrame(() => { scrollTick = false; try { ensureBoxFrame(); } catch (e) {} });
    }, true);

    // ============ 爱奇艺伪全屏监听 ============
    const IQIYI_FS_SELECTORS = [
        '.iqp-player', '.iqp-player-container', '#flashbox',
        '#player', '.player-container', '.playBox-area', '.player-wrap',
    ];

    function watchIqiyiFullscreen() {
        let throttled = false;
        const onMutate = timed('iqiyiMo', () => {
            if (throttled) return;
            throttled = true;
            requestAnimationFrame(() => {
                throttled = false;
                syncOverlay(true);
            });
        });

        const obs = new MutationObserver(onMutate);
        const bindTargets = () => {
            const targets = IQIYI_FS_SELECTORS
                .map(sel => document.querySelector(sel))
                .filter(el => el && (!el.__etsObserved || el.__etsObserved !== obs));
            targets.forEach(t => {
                t.__etsObserved = obs;
                obs.observe(t, { attributes: true, attributeFilter: ['class', 'style'] });
            });
            return targets.length;
        };

        bindTargets();
        // 爱奇艺是 SPA，播放器容器可能晚于脚本初始化才出现，补绑几次
        let retries = 0;
        const bindTimer = setInterval(() => {
            if (bindTargets() > 0 || ++retries > 30) clearInterval(bindTimer);
        }, 1000);
    }

    // ============ 设置面板 ============
    let panelEl = null;
    let waitingForKey = null;


    /* ===== i18n zh/en/fr：面板三语 + 面板内语言切换（中 / EN / FR） =====
     * 只作用于脚本自己创建的面板/浮层根节点，页面正文、剧名、域名、数值、诊断数据一律不译。
     * 文案原文仍是中文（模板里照旧写中文），xiApply 按字典就地换成 en/fr；切回中文从 WeakMap 还原。 */
    var XI_KEY = 'vei-lang';
    var XI_LANG = 'zh';
    try {
        var _xiV = (typeof GM_getValue === 'function') ? GM_getValue(XI_KEY, '') : '';
        if (_xiV === 'en' || _xiV === 'fr' || _xiV === 'zh') XI_LANG = _xiV;
    } catch (e) {}
    if (XI_LANG === 'zh') {
        try {
            var _xiL = localStorage.getItem(XI_KEY);
            if (_xiL === 'en' || _xiL === 'fr' || _xiL === 'zh') XI_LANG = _xiL;
        } catch (e) {}
    }

    // 字典：键 = 中文原文（trim 后完全一致），值 = { en, fr }；{0}/{1} 为运行时拼接占位
    var XI_DICT = {
        "📺 显示设置": { en: "📺 Display settings", fr: "📺 Réglages d’affichage" },
        "① 总开关 · 预设": { en: "① Master switch · Presets", fr: "① Interrupteur général · Préréglages" },
        "电脑": { en: "Desktop", fr: "Ordinateur" },
        "手机": { en: "Mobile", fr: "Mobile" },
        "极简": { en: "Minimal", fr: "Minimal" },
        "启用显示": { en: "Show overlay", fr: "Afficher la superposition" },
        "按网站独立配置": { en: "Separate settings per site", fr: "Réglages distincts par site" },
        "② 布局与内容": { en: "② Layout & content", fr: "② Mise en page et contenu" },
        "位置": { en: "Position", fr: "Position" },
        "左侧": { en: "Left", fr: "Gauche" },
        "居中": { en: "Center", fr: "Centré" },
        "右侧": { en: "Right", fr: "Droite" },
        "排列方向": { en: "Flow direction", fr: "Sens de la disposition" },
        "竖排": { en: "Vertical", fr: "Vertical" },
        "横排": { en: "Horizontal", fr: "Horizontal" },
        "显示内容": { en: "Content shown", fr: "Contenu affiché" },
        "剧名 + 集数": { en: "Title + episode", fr: "Titre + épisode" },
        "仅剧名": { en: "Title only", fr: "Titre seulement" },
        "仅集数": { en: "Episode only", fr: "Épisode seulement" },
        "剧名+集数合并显示（红日 01；长剧名自动分列）": { en: "Merge title and episode (Red Sun 01; long titles split into columns)", fr: "Fusionner titre et épisode (Red Sun 01 ; les titres longs passent en colonnes)" },
        "显示副标题（当期小标题单独成列）": { en: "Show the subtitle (current-episode caption in its own column)", fr: "Afficher le sous-titre (légende de l’épisode en cours dans sa colonne)" },
        "自定义文字（留空自动识别）": { en: "Custom text (empty = auto-detect)", fr: "Texte personnalisé (vide = détection automatique)" },
        "留空自动识别（旧的覆盖值已清空）": { en: "Leave empty to auto-detect (old override cleared)", fr: "Laisser vide pour la détection automatique (ancienne valeur effacée)" },
        "③ 外观 · 字号": { en: "③ Look · Font size", fr: "③ Apparence · Taille" },
        "主题": { en: "Theme", fr: "Thème" },
        "默认暗色": { en: "Default dark", fr: "Sombre par défaut" },
        "赛博朋克": { en: "Cyberpunk", fr: "Cyberpunk" },
        "极简白": { en: "Minimal white", fr: "Blanc épuré" },
        "霓虹渐变": { en: "Neon gradient", fr: "Dégradé néon" },
        "字体大小:": { en: "Font size:", fr: "Taille de police :" },
        "px（全屏）": { en: "px (fullscreen)", fr: "px (plein écran)" },
        "非全屏字体大小:": { en: "Windowed font size:", fr: "Taille hors plein écran :" },
        "px（0 = 跟随上面的字号）": { en: "px (0 = follow the size above)", fr: "px (0 = suivre la taille ci-dessus)" },
        "字体粗细": { en: "Font weight", fr: "Graisse" },
        "普通": { en: "Normal", fr: "Normal" },
        "粗体": { en: "Bold", fr: "Gras" },
        "特粗": { en: "Extra bold", fr: "Très gras" },
        "文字颜色": { en: "Text color", fr: "Couleur du texte" },
        "炫彩渐变字（多色流动，覆盖文字颜色）": { en: "Rainbow gradient text (animated colors, overrides text color)", fr: "Texte en dégradé arc-en-ciel (couleurs animées, remplace la couleur du texte)" },
        "渐变配色": { en: "Gradient palette", fr: "Palette du dégradé" },
        "七彩": { en: "Rainbow", fr: "Arc-en-ciel" },
        "霓虹": { en: "Neon", fr: "Néon" },
        "极光": { en: "Aurora", fr: "Aurore" },
        "晚霞": { en: "Sunset", fr: "Coucher de soleil" },
        "流金": { en: "Molten gold", fr: "Or liquide" },
        "背景透明度:": { en: "Background opacity:", fr: "Opacité du fond :" },
        "字号随播放窗口比例自动调整": { en: "Scale font size with the player window", fr: "Adapter la taille de police à la fenêtre" },
        "④ 排版 · 列": { en: "④ Typography · Columns", fr: "④ Composition · Colonnes" },
        "列间距:": { en: "Column gap:", fr: "Écart entre colonnes :" },
        "列数": { en: "Columns", fr: "Colonnes" },
        "自动（放不下就折行，竖排自动分列）": { en: "Auto (wrap as needed; vertical adds columns)", fr: "Auto (retour à la ligne si besoin ; le vertical ajoute des colonnes)" },
        "单列（横排不分列，超长自动折行）": { en: "Single column (horizontal keeps one column, wraps when long)", fr: "Une colonne (l’horizontal reste sur une colonne, retour à la ligne si long)" },
        "双列（横排折成 2 行）": { en: "Two columns (horizontal wraps into 2 lines)", fr: "Deux colonnes (l’horizontal se replie en 2 lignes)" },
        "三列（横排折成 3 行）": { en: "Three columns (horizontal wraps into 3 lines)", fr: "Trois colonnes (l’horizontal se replie en 3 lignes)" },
        "集数字号:": { en: "Episode font size:", fr: "Taille de l’épisode :" },
        "（0=自动≈剧名70%）": { en: " (0 = auto ≈ 70% of the title)", fr: " (0 = auto ≈ 70 % du titre)" },
        "竖排换列方向": { en: "Vertical column order", fr: "Ordre des colonnes verticales" },
        "从左到右": { en: "Left to right", fr: "De gauche à droite" },
        "从右到左": { en: "Right to left", fr: "De droite à gauche" },
        "数字/字母竖立（关闭时仅符号可横躺，文字数字仍直立）": { en: "Upright digits/letters (off: only symbols lie down)", fr: "Chiffres et lettres debout (désactivé : seuls les symboles se couchent)" },
        "右列对齐跟随首列（左右一致）": { en: "Rest columns follow first column alignment", fr: "Les colonnes suivantes suivent l'alignement de la première" },
        "⑤ 位置 · 定位": { en: "⑤ Position · Placement", fr: "⑤ Position · Placement" },
        "垂直位置:": { en: "Vertical position:", fr: "Position verticale :" },
        "垂直偏移:": { en: "Vertical offset:", fr: "Décalage vertical :" },
        "px（正数下移）": { en: "px (positive = down)", fr: "px (positif = vers le bas)" },
        "水平偏移:": { en: "Horizontal offset:", fr: "Décalage horizontal :" },
        "px（正数右移）": { en: "px (positive = right)", fr: "px (positif = vers la droite)" },
        "非全屏（页面模式）": { en: "Windowed (page mode)", fr: "Hors plein écran (mode page)" },
        "非全屏单独设置位置（不勾选则跟随上面三项）": { en: "Separate windowed position (unchecked = follow the three above)", fr: "Position hors plein écran distincte (décoché = suivre les trois réglages ci-dessus)" },
        "非全屏垂直位置:": { en: "Windowed vertical position:", fr: "Position verticale hors plein écran :" },
        "非全屏垂直偏移:": { en: "Windowed vertical offset:", fr: "Décalage vertical hors plein écran :" },
        "非全屏水平偏移:": { en: "Windowed horizontal offset:", fr: "Décalage horizontal hors plein écran :" },
        "⑥ 显示行为": { en: "⑥ Behavior", fr: "⑥ Comportement" },
        "启用入场动画": { en: "Entrance animation", fr: "Animation d’entrée" },
        "切集时重播入场动画": { en: "Replay animation on episode change", fr: "Rejouer l’animation au changement d’épisode" },
        "全屏时隐藏标题（默认关闭 = 全屏也显示）": { en: "Hide overlay in fullscreen (off by default = keep showing)", fr: "Masquer la superposition en plein écran (désactivé par défaut = affichage conservé)" },
        "仅全屏时显示标题（窗口模式隐藏）": { en: "Show only in fullscreen (hidden when windowed)", fr: "Afficher seulement en plein écran (masqué en fenêtre)" },
        "启用触摸手势": { en: "Touch gestures", fr: "Gestes tactiles" },
        "沉浸淡出:": { en: "Idle fade-out:", fr: "Effacement après inactivité :" },
        "s（0=常显）": { en: "s (0 = always visible)", fr: "s (0 = toujours visible)" },
        "⑦ 快捷键": { en: "⑦ Hotkeys", fr: "⑦ Raccourcis" },
        "切换显示:": { en: "Toggle overlay:", fr: "Afficher/masquer :" },
        "修改": { en: "Change", fr: "Modifier" },
        "打开设置:": { en: "Open settings:", fr: "Ouvrir les réglages :" },
        "面板滚动：": { en: "Panel scrolling: ", fr: "Défilement du panneau : " },
        "上移": { en: "scroll up", fr: "vers le haut" },
        "下移": { en: "scroll down", fr: "vers le bas" },
        "⑧ 悬浮入口 · 头像": { en: "⑧ Floating entry · Avatar", fr: "⑧ Entrée flottante · Avatar" },
        "头像图片地址（留空 = 内置头像）": { en: "Avatar image URL (empty = built-in)", fr: "URL de l’avatar (vide = avatar intégré)" },
        "https://… 图片地址": { en: "https://… image URL", fr: "https://… URL de l’image" },
        "上传图片": { en: "Upload image", fr: "Téléverser une image" },
        "清除头像": { en: "Clear avatar", fr: "Effacer l’avatar" },
        "隐藏页面设置悬浮按钮": { en: "Hide the floating settings button", fr: "Masquer le bouton de réglages flottant" },
        "锁定悬浮设置位置（解锁后可拖动）": { en: "Lock the floating button position (unlock to drag)", fr: "Verrouiller la position du bouton flottant (déverrouiller pour déplacer)" },
        "重置悬浮位置": { en: "Reset floating position", fr: "Réinitialiser la position" },
        "头像仅在全屏显示": { en: "Avatar in fullscreen only", fr: "Avatar en plein écran seulement" },
        "头像按钮即设置入口；隐藏时可用快捷键 {0} 打开本面板。": { en: "The avatar button opens settings; if it is hidden, press {0} to open this panel.", fr: "Le bouton avatar ouvre les réglages ; s’il est masqué, appuyez sur {0} pour ouvrir ce panneau." },
        "⑨ 站点白名单": { en: "⑨ Site allowlist", fr: "⑨ Liste blanche de sites" },
        "门户/社交/电商等默认不启动；加入的域名强制启用（含子域）。": { en: "Portals, social and shopping sites stay off by default; listed domains are always enabled (subdomains included).", fr: "Portails, réseaux sociaux et sites marchands restent désactivés par défaut ; les domaines listés sont toujours activés (sous-domaines compris)." },
        "example.com（可粘贴多行/逗号分隔）": { en: "example.com (paste several lines or comma-separated)", fr: "example.com (plusieurs lignes ou séparés par des virgules)" },
        "添加域名": { en: "Add domain", fr: "Ajouter un domaine" },
        "加入当前站点": { en: "Add current site", fr: "Ajouter le site actuel" },
        "导出名单": { en: "Export list", fr: "Exporter la liste" },
        "导入名单": { en: "Import list", fr: "Importer la liste" },
        "⑩ 备份": { en: "⑩ Backup", fr: "⑩ Sauvegarde" },
        "⑪ 诊断": { en: "⑪ Diagnostics", fr: "⑪ Diagnostic" },
        "导出当前配置": { en: "Export config", fr: "Exporter la configuration" },
        "导入配置": { en: "Import config", fr: "Importer la configuration" },
        "改动即时保存；跨站备份见面板底部「备份 / 导入设置」。": { en: "Changes save instantly; cross-site backup is in “Backup / Import” at the panel bottom.", fr: "Les modifications sont enregistrées aussitôt ; la sauvegarde multi-sites se trouve dans « Sauvegarde / Import » en bas du panneau." },
        "重置默认": { en: "Reset defaults", fr: "Réinitialiser" },
        "识别结果 → 剧名：—　集数：—": { en: "Detected → Title: —　Episode: —", fr: "Détecté → Titre : —　Épisode : —" },
        "识别结果 → 剧名：{0}　集数：{1}　来源：{2}": { en: "Detected → Title: {0}　Episode: {1}　Source: {2}", fr: "Détecté → Titre : {0}　Épisode : {1}　Source : {2}" },
        "未识别": { en: "not detected", fr: "non détecté" },
        "自定义文字": { en: "Custom text", fr: "Texte personnalisé" },
        "自动识别": { en: "Auto-detect", fr: "Détection auto" },
        "当前站点: {0}　存储: {1}": { en: "Current site: {0}　Storage: {1}", fr: "Site actuel : {0}　Stockage : {1}" },
        "油猴存储": { en: "Userscript storage", fr: "Stockage du gestionnaire" },
        "YouTube Trusted Types 拦截了完整面板写入。这是精简兜底版，基础开关仍可用。": { en: "YouTube Trusted Types blocked the full panel. This is the minimal fallback; the basic switches still work.", fr: "YouTube Trusted Types a bloqué l’écriture du panneau complet. Voici la version minimale ; les interrupteurs de base fonctionnent." },
        "保存设置": { en: "Save settings", fr: "Enregistrer les réglages" },
        "完整面板需脚本更新后才能恢复。可先用此兜底版开关显示。": { en: "The full panel returns after the script is updated. You can still toggle the overlay here.", fr: "Le panneau complet reviendra après une mise à jour du script. Vous pouvez déjà activer ou masquer ici." },
        "显示页面悬浮设置按钮": { en: "Show the floating settings button", fr: "Afficher le bouton de réglages flottant" },
        "已保存": { en: "Saved", fr: "Enregistré" },
        "保存失败": { en: "Save failed", fr: "Échec de l’enregistrement" },
        "创建设置面板失败: {0}": { en: "Failed to create the settings panel: {0}", fr: "Impossible de créer le panneau de réglages : {0}" },
        "设置面板内容写入失败（Trusted Types）": { en: "Panel content could not be written (Trusted Types)", fr: "Contenu du panneau non écrit (Trusted Types)" },
        "打开设置失败，请刷新后重试": { en: "Failed to open settings, refresh and retry", fr: "Impossible d’ouvrir les réglages, actualisez la page puis réessayez" },
        "已开启：各网站分别保存配置": { en: "On: each site keeps its own settings", fr: "Activé : chaque site conserve ses réglages" },
        "已关闭：所有网站共用一份配置": { en: "Off: all sites share one configuration", fr: "Désactivé : tous les sites partagent une configuration" },
        "已移出白名单：{0}": { en: "Removed from allowlist: {0}", fr: "Retiré de la liste blanche : {0}" },
        "没有识别到有效域名": { en: "No valid domain found", fr: "Aucun domaine valide trouvé" },
        "已加入 {0} 个站点（刷新后生效）": { en: "Added {0} site(s) (effective after refresh)", fr: "{0} site(s) ajouté(s) (effectif après actualisation)" },
        "这些站点已在名单里": { en: "Those sites are already listed", fr: "Ces sites sont déjà dans la liste" },
        "白名单为空": { en: "The allowlist is empty", fr: "La liste blanche est vide" },
        "已导出 {0} 个站点": { en: "Exported {0} site(s)", fr: "{0} site(s) exporté(s)" },
        "导出失败：{0}": { en: "Export failed: {0}", fr: "Échec de l’export : {0}" },
        "读取文件失败": { en: "Could not read the file", fr: "Lecture du fichier impossible" },
        "设置已保存（重启浏览器后依然生效）": { en: "Settings saved (kept after a restart)", fr: "Réglages enregistrés (conservés après redémarrage)" },
        "保存失败：浏览器或扩展拒绝写入存储": { en: "Save failed: the browser or the extension refused storage access", fr: "Échec : le navigateur ou l’extension a refusé l’écriture" },
        "头像地址已更新": { en: "Avatar URL updated", fr: "URL de l’avatar mise à jour" },
        "已恢复内置头像": { en: "Built-in avatar restored", fr: "Avatar intégré restauré" },
        "已显示页面悬浮设置": { en: "Floating settings button shown", fr: "Bouton de réglages flottant affiché" },
        "已隐藏页面悬浮设置，可用 Alt+J 或油猴菜单打开设置": { en: "Floating button hidden; use Alt+J or the userscript menu to open settings", fr: "Bouton masqué ; utilisez Alt+J ou le menu du gestionnaire pour ouvrir les réglages" },
        "悬浮位置已锁定": { en: "Floating position locked", fr: "Position du bouton verrouillée" },
        "已解锁，可拖动悬浮按钮": { en: "Unlocked, you can drag the floating button", fr: "Déverrouillé, vous pouvez déplacer le bouton" },
        "已重置到右上角": { en: "Reset to the top-right corner", fr: "Réinitialisé en haut à droite" },
        "头像已更新": { en: "Avatar updated", fr: "Avatar mis à jour" },
        "图片读取失败": { en: "Could not load the image", fr: "Chargement de l’image impossible" },
        "悬浮位置已保存": { en: "Floating position saved", fr: "Position du bouton enregistrée" },
        "打开设置失败，请用油猴菜单或 Alt+J": { en: "Failed to open settings; use the userscript menu or Alt+J", fr: "Impossible d’ouvrir les réglages ; utilisez le menu du gestionnaire ou Alt+J" },
        "打开设置失败: {0}": { en: "Failed to open settings: {0}", fr: "Impossible d’ouvrir les réglages : {0}" },
        "已打开设置": { en: "Settings opened", fr: "Réglages ouverts" },
        "打开设置失败，请刷新页面重试": { en: "Failed to open settings, refresh the page", fr: "Impossible d’ouvrir les réglages, actualisez la page" },
        "已隐藏悬浮设置按钮，面板仍可从菜单打开": { en: "Floating button hidden; the panel is still available from the menu", fr: "Bouton masqué ; le panneau reste accessible par le menu" },
        "已显示悬浮设置按钮": { en: "Floating settings button shown", fr: "Bouton de réglages affiché" },
        "已开启显示": { en: "Overlay shown", fr: "Superposition affichée" },
        "已关闭显示": { en: "Overlay hidden", fr: "Superposition masquée" },
        "已应用手机预设": { en: "Mobile preset applied", fr: "Préréglage mobile appliqué" },
        "头像常驻显示": { en: "Avatar always visible", fr: "Avatar toujours visible" },
        "触摸手势已开": { en: "Touch gestures on", fr: "Gestes tactiles activés" },
        "触摸手势已关": { en: "Touch gestures off", fr: "Gestes tactiles désactivés" },
        "显示设置（点击打开）": { en: "Display settings (click to open)", fr: "Réglages d’affichage (cliquer pour ouvrir)" },
        "确认重置为默认配置？": { en: "Reset all settings to defaults?", fr: "Réinitialiser tous les réglages ?" },
        "配置文件无效！": { en: "Invalid configuration file!", fr: "Fichier de configuration invalide !" },
        "按下组合键...": { en: "Press a key combo…", fr: "Appuyez sur une combinaison…" },
        "已加入白名单：": { en: "Added to allowlist: ", fr: "Ajouté à la liste blanche : " },
        "已加入黑名单：": { en: "Added to blocklist: ", fr: "Ajouté à la liste noire : " },
        "（同时移出黑名单）刷新页面后生效": { en: "(also removed from the blocklist) effective after refresh", fr: "(également retiré de la liste noire) effectif après actualisation" },
        "（同时移出白名单）刷新页面后生效": { en: "(also removed from the allowlist) effective after refresh", fr: "(également retiré de la liste blanche) effectif après actualisation" },
        "本站不在任何名单里：": { en: "This site is in neither list: ", fr: "Ce site n’est dans aucune liste : " },
        "已移出名单：": { en: "Removed from the list: ", fr: "Retiré de la liste : " },
        "刷新页面后生效": { en: "effective after refresh", fr: "effectif après actualisation" },
        "切换标题显示（可在 ⑦ 修改）": { en: "Toggle the overlay (editable in ⑦)", fr: "Afficher/masquer la superposition (modifiable en ⑦)" },
        "打开 / 关闭设置面板（可在 ⑦ 修改）": { en: "Open / close the settings panel (editable in ⑦)", fr: "Ouvrir / fermer le panneau de réglages (modifiable en ⑦)" },
        "打开 / 关闭本工具面板": { en: "Open / close this tool panel", fr: "Ouvrir / fermer ce panneau d’outils" },
        "关闭面板；CSS 全屏时退出全屏": { en: "Close the panel; leaves CSS fullscreen", fr: "Fermer le panneau ; quitte le plein écran CSS" },
        "面板上移一屏": { en: "Scroll the panel up one screen", fr: "Faire défiler le panneau vers le haut" },
        "面板下移一屏": { en: "Scroll the panel down one screen", fr: "Faire défiler le panneau vers le bas" },
        "拖动": { en: "Drag", fr: "Glisser" },
        "设置": { en: "Settings", fr: "Réglages" },
        "剧名设置": { en: "Title settings", fr: "Réglages du titre" },
        "自动": { en: "Auto", fr: "Auto" },
        "操作": { en: "Actions", fr: "Actions" },
        "已导入 {0} 项配置，页面将刷新生效": { en: "Imported {0} settings; the page will now refresh", fr: "{0} réglages importés ; la page va s’actualiser" },
        "拖动标题栏移动面板": { en: "Drag the title bar to move the panel", fr: "Faire glisser la barre de titre pour déplacer le panneau" }
    };

    var XI_SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };
    var XI_ATTRS = ['title', 'placeholder', 'aria-label', 'alt'];
    var XI_CJK = /[\u3400-\u9fff]/;
    var xiTextOrig = (typeof WeakMap === 'function') ? new WeakMap() : null;
    var xiAttrOrig = (typeof WeakMap === 'function') ? new WeakMap() : null;

    // 取词：中文原文 -> 当前语言；未命中原样返回
    function xiT(s) {
        if (XI_LANG === 'zh' || s == null) return s;
        var hit = XI_DICT[String(s).trim()];
        return (hit && hit[XI_LANG]) ? hit[XI_LANG] : s;
    }
    // 带占位符的整句模板（{0}/{1}/{2}），用于「标签 + 动态数据」这种一行
    function xiTf(s, subs) {
        if (s == null) return s;
        var tpl = String(s);
        if (XI_LANG !== 'zh') {
            var hit = XI_DICT[tpl.trim()];
            if (hit && hit[XI_LANG]) tpl = hit[XI_LANG];
        }
        if (subs && subs.length) {
            tpl = tpl.replace(/\{(\d+)\}/g, function (m, i) {
                var v = subs[Number(i)];
                return (v === undefined || v === null) ? m : String(v);
            });
        }
        return tpl;
    }

    // 就地翻译：文本节点按 trim 后整串匹配（保留首尾空白），属性只认 title/placeholder/aria-label/alt
    function xiApply(root) {
        if (!root || !root.nodeType) return;
        try {
            var doc = root.ownerDocument || document;
            var walker = doc.createTreeWalker(root, 4, null, false);
            var nodes = [], n;
            while ((n = walker.nextNode())) nodes.push(n);
            for (var i = 0; i < nodes.length; i++) {
                var t = nodes[i];
                var par = t.parentNode;
                if (!par || XI_SKIP[par.nodeName]) continue;
                var cur = t.nodeValue;
                if (cur == null) continue;
                var orig = xiTextOrig ? xiTextOrig.get(t) : undefined;
                if (orig === undefined) {
                    if (!XI_CJK.test(cur)) continue;
                    if (xiTextOrig) xiTextOrig.set(t, cur);
                    orig = cur;
                }
                var trimmed = orig.replace(/^\s+|\s+$/g, '');
                var next = orig;
                if (trimmed && XI_CJK.test(trimmed)) {
                    var hit = XI_DICT[trimmed];
                    var val = (XI_LANG !== 'zh' && hit) ? hit[XI_LANG] : '';
                    if (val) next = (orig.match(/^\s*/) || [''])[0] + val + (orig.match(/\s*$/) || [''])[0];
                }
                if (t.nodeValue !== next) t.nodeValue = next;
            }
            var els = root.querySelectorAll ? root.querySelectorAll('[title],[placeholder],[aria-label],[alt]') : [];
            for (var j = 0; j < els.length; j++) {
                var el = els[j];
                var store = xiAttrOrig ? xiAttrOrig.get(el) : null;
                if (!store) { store = {}; if (xiAttrOrig) xiAttrOrig.set(el, store); }
                for (var k = 0; k < XI_ATTRS.length; k++) {
                    var attr = XI_ATTRS[k];
                    if (!el.hasAttribute(attr)) continue;
                    var v = el.getAttribute(attr);
                    if (!v || !XI_CJK.test(v)) continue;
                    if (!(attr in store)) store[attr] = v;
                    var o = store[attr];
                    var trimmedA = o.replace(/^\s+|\s+$/g, '');
                    var hitA = XI_DICT[trimmedA];
                    var valA = (XI_LANG !== 'zh' && hitA) ? hitA[XI_LANG] : '';
                    var nextA = valA ? ((o.match(/^\s*/) || [''])[0] + valA + (o.match(/\s*$/) || [''])[0]) : o;
                    if (v !== nextA) el.setAttribute(attr, nextA);
                }
            }
        } catch (e) {
            try { console.warn('[ets] xiApply', e); } catch (e2) {}
        }
    }

    // 语言按钮的 on 态跟随当前语言
    function xiSyncLangButtons(root) {
        if (!root || !root.querySelectorAll) return;
        var btns = root.querySelectorAll('.ets-lang-btn');
        for (var i = 0; i < btns.length; i++) {
            var on = btns[i].getAttribute('data-lang') === XI_LANG;
            if (on) btns[i].classList.add('on'); else btns[i].classList.remove('on');
        }
    }

    // 面板标题栏插入 中 / EN / FR（沿用面板药丸风格，不引外部依赖）
    function xiMountLangButtons(root) {
        if (!root) return;
        try {
            var header = root.querySelector('.ets-header');
            if (!header) return;
            var box = header.querySelector('.ets-lang');
            if (!box) {
                box = document.createElement('span');
                box.className = 'ets-lang';
                box.setAttribute('role', 'group');
                box.setAttribute('aria-label', 'Language');
                var items = [['zh', '中', '中文'], ['en', 'EN', 'English'], ['fr', 'FR', 'Français']];
                for (var i = 0; i < items.length; i++) {
                    var b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'ets-lang-btn';
                    b.setAttribute('data-lang', items[i][0]);
                    b.title = items[i][2];
                    b.textContent = items[i][1];
                    b.onclick = (function (code) {
                        return function (ev) {
                            try { if (ev) { ev.preventDefault(); ev.stopPropagation(); } } catch (e) {}
                            xiSwitchLang(code);
                        };
                    })(items[i][0]);
                    b.addEventListener('mousedown', function (ev) { try { ev.stopPropagation(); } catch (e) {} });
                    b.addEventListener('touchstart', function (ev) { try { ev.stopPropagation(); } catch (e) {} }, { passive: true });
                    box.appendChild(b);
                }
                var close = header.querySelector('.ets-close');
                if (close && close.parentNode === header) header.insertBefore(box, close);
                else header.appendChild(box);
            }
            xiSyncLangButtons(root);
        } catch (e) {}
    }

    var xiObserver = null;
    var xiObserverRoot = null;
    // 动态插入的内容（白名单列表、识别结果、录入提示…）用 MutationObserver 补译，rAF 去抖
    function xiObserve(root) {
        try { if (xiObserver) { xiObserver.disconnect(); xiObserver = null; } } catch (e) {}
        if (!root || typeof MutationObserver !== 'function') return;
        xiObserverRoot = root;
        var pend = false;
        var raf = (typeof window.requestAnimationFrame === 'function')
            ? function (f) { window.requestAnimationFrame(f); }
            : function (f) { setTimeout(f, 16); };
        xiObserver = new MutationObserver(function () {
            if (pend) return;
            pend = true;
            raf(function () {
                pend = false;
                if (!xiObserverRoot || !xiObserverRoot.isConnected) return;
                xiApply(xiObserverRoot);
            });
        });
        try { xiObserver.observe(root, { childList: true, characterData: true, subtree: true }); } catch (e) {}
    }

    function xiSetLang(l) {
        var lang = (l === 'en' || l === 'fr') ? l : 'zh';
        XI_LANG = lang;
        try { if (typeof GM_setValue === 'function') GM_setValue(XI_KEY, lang); } catch (e) {}
        try { localStorage.setItem(XI_KEY, lang); } catch (e) {}
        return lang;
    }

    function xiApplyAll() {
        try {
            if (typeof panelEl !== 'undefined' && panelEl) {
                xiMountLangButtons(panelEl);
                xiApply(panelEl);
                xiSyncLangButtons(panelEl);
            }
        } catch (e) {}
    }

    // 切语言：写偏好 -> 重建面板（模板里 xiTf 拼的整句才能按新语序重排）-> 就地补译
    function xiSwitchLang(code) {
        var lang = (code === 'en' || code === 'fr') ? code : 'zh';
        if (lang === XI_LANG) { xiApplyAll(); return; }
        var wasVisible = false;
        try { wasVisible = (typeof isPanelVisible === 'function') ? isPanelVisible() : true; } catch (e) { wasVisible = true; }
        xiSetLang(lang);
        try {
            var rebuilt = false;
            try { createPanel(); rebuilt = true; } catch (e1) {
                try { etsBuildEmergencyPanel(); rebuilt = true; } catch (e2) {}
            }
            if (rebuilt && panelEl) {
                if (wasVisible) {
                    panelEl.style.display = 'block';
                    try { clampPanelIntoView(); } catch (e) {}
                } else {
                    try { setPanelVisible(false); } catch (e) {}
                }
            }
            xiApplyAll();
        } catch (e) {
            try { console.warn('[ets] xiSwitchLang', e); } catch (e2) {}
        }
    }

    function buildPanelCSS() {
        const theme = getTheme();
        return `
            #episode-title-settings-panel {
                position: fixed;
                top: 80px;
                right: 20px;
                width: 280px;
                max-width: calc(100vw - 24px);
                max-height: calc(100vh - 24px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
                background: ${theme.panelBg};
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                border: 1px solid ${theme.panelBorder};
                border-radius: 12px;
                color: ${(/255\s*,\s*255\s*,\s*255/.test(String(theme.panelBg||'')) ? '#1a1a1a' : '#eee')};
                font-size: 13px;
                font-family: "Microsoft YaHei", sans-serif;
                z-index: 2147483647;
                box-shadow: 0 8px 32px rgba(0,0,0,0.5);
                display: none;
                box-sizing: border-box;
                overflow: hidden;
                /* 防止被页面 transform/滚动容器裁切 */
                -webkit-transform: translateZ(0);
                transform: translateZ(0);
            }
            @media (max-width: 480px) {
                #episode-title-settings-panel {
                    top: max(8px, env(safe-area-inset-top, 0px));
                    left: 12px !important;
                    right: 12px !important;
                    width: auto;
                    max-width: none;
                    border-radius: 14px;
                }
            }
            #episode-title-settings-panel .ets-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 12px 16px;
                border-bottom: 1px solid ${theme.panelBorder};
                cursor: move;
                touch-action: none;
                font-weight: bold;
                font-size: 14px;
            }
            #episode-title-settings-panel .ets-close {
                cursor: pointer;
                opacity: 0.6;
                font-size: 16px;
            }
            #episode-title-settings-panel .ets-close:hover { opacity: 1; }
            /* 面板内语言切换（中 / EN / FR）：沿用面板药丸风格，盖掉站点全局 button 样式 */
            #episode-title-settings-panel .ets-lang {
                display: flex;
                align-items: center;
                gap: 4px;
                margin: 0 10px 0 auto;
                flex: 0 0 auto;
            }
            #episode-title-settings-panel .ets-lang-btn {
                width: auto !important;
                min-width: 30px !important;
                margin: 0 !important;
                padding: 3px 7px !important;
                min-height: 0 !important;
                border-radius: 999px !important;
                font-size: 11px !important;
                line-height: 1.2 !important;
                background: rgba(255,255,255,0.06) !important;
                color: #ccc !important;
                border: 1px solid ${theme.panelBorder} !important;
                cursor: pointer !important;
                white-space: nowrap !important;
            }
            #episode-title-settings-panel .ets-lang-btn.on {
                color: #fff !important;
                border-color: ${theme.accent} !important;
                background: rgba(255,255,255,0.16) !important;
                box-shadow: inset 0 0 0 1px ${theme.accent} !important;
            }
            /* 快捷键一览：键位 + 说明两列 */
            #episode-title-settings-panel .ets-kbd-list {
                display: grid;
                grid-template-columns: auto 1fr;
                gap: 4px 8px;
                font-size: 11.5px;
                line-height: 1.45;
                opacity: 0.92;
                align-items: baseline;
            }
            #episode-title-settings-panel .ets-kbd-list b {
                font-weight: 700;
                color: ${theme.accent};
                white-space: nowrap;
            }
            #episode-title-settings-panel .ets-body {
                padding: 12px 16px;
                max-height: min(70vh, calc(100vh - 120px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)));
                overflow-y: auto;
                -webkit-overflow-scrolling: touch;
                overscroll-behavior: contain;
            }
            @media (max-width: 480px) {
                #episode-title-settings-panel .ets-body {
                    max-height: min(78vh, calc(100vh - 100px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)));
                    padding: 10px 14px 16px;
                }
            }
            #episode-title-settings-panel .ets-body::-webkit-scrollbar { width: 6px; }
            #episode-title-settings-panel .ets-body::-webkit-scrollbar-thumb { background: ${theme.accent}; border-radius: 3px; }
            #episode-title-settings-panel .ets-section {
                margin: 0 0 12px;
                padding: 10px 12px 8px;
                border: 1px solid ${theme.panelBorder};
                border-radius: 10px;
                background: rgba(255,255,255,0.03);
            }
            #episode-title-settings-panel .ets-section-title {
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.04em;
                margin: 0 0 8px;
                padding: 4px 4px 6px 0;
                border-bottom: 1px dashed ${theme.panelBorder};
                color: ${theme.accent};
                opacity: 0.95;
                cursor: pointer;
                list-style: none;
                display: flex;
                align-items: center;
                justify-content: space-between;
                user-select: none;
                -webkit-user-select: none;
            }
            #episode-title-settings-panel .ets-section-title::-webkit-details-marker { display: none; }
            #episode-title-settings-panel .ets-section-title::marker { content: ''; }
            #episode-title-settings-panel .ets-section-title::after {
                content: '▾';
                font-size: 11px;
                opacity: 0.75;
                transition: transform 0.15s ease;
                margin-left: 8px;
                flex-shrink: 0;
            }
            #episode-title-settings-panel details.ets-section:not([open]) > .ets-section-title {
                margin-bottom: 0;
                border-bottom-color: transparent;
            }
            #episode-title-settings-panel details.ets-section:not([open]) > .ets-section-title::after {
                transform: rotate(-90deg);
            }
            #episode-title-settings-panel .ets-section-body {
                padding-top: 2px;
            }
            #episode-title-settings-panel .ets-subhead {
                font-size: 11px;
                font-weight: 600;
                margin: 10px 0 4px;
                opacity: 0.7;
                letter-spacing: 0.03em;
            }
            #episode-title-settings-panel .ets-section label:first-of-type {
                margin-top: 4px;
            }
            #episode-title-settings-panel label {
                display: block;
                margin: 8px 0 4px;
                font-size: 12px;
                opacity: 0.9;
            }
            #episode-title-settings-panel input[type="range"] {
                width: 100%;
                accent-color: ${theme.accent};
            }
            #episode-title-settings-panel input[type="text"],
            #episode-title-settings-panel input[type="color"],
            /* —— 抗站点全局表单样式（iq.com / wetv / youku / bilibili 等常会藏 input、改 appearance）—— */
            #episode-title-settings-panel input,
            #episode-title-settings-panel select,
            #episode-title-settings-panel button,
            #episode-title-settings-panel textarea,
            #episode-title-settings-panel label {
                font-family: "Microsoft YaHei", system-ui, sans-serif !important;
                pointer-events: auto !important;
                visibility: visible !important;
                opacity: 1 !important;
                clip: auto !important;
                clip-path: none !important;
                transform: none !important;
                filter: none !important;
                max-height: none !important;
            }
            #episode-title-settings-panel select {
                width: 100% !important;
                min-height: 32px !important;
                height: auto !important;
                background: rgba(255,255,255,0.1) !important;
                border: 1px solid ${theme.panelBorder} !important;
                border-radius: 6px !important;
                color: #fff !important;
                padding: 6px 8px !important;
                font-size: 12px !important;
                box-sizing: border-box !important;
                display: block !important;
                -webkit-appearance: menulist !important;
                appearance: menulist !important;
                cursor: pointer !important;
            }
            #episode-title-settings-panel select option {
                color: #111 !important;
                background: #fff !important;
            }
            #episode-title-settings-panel input[type="color"] {
                height: 32px !important;
                width: 100% !important;
                min-height: 32px !important;
                cursor: pointer !important;
                display: block !important;
                -webkit-appearance: auto !important;
                appearance: auto !important;
                background: transparent !important;
                border: 1px solid ${theme.panelBorder} !important;
                border-radius: 6px !important;
                padding: 2px !important;
            }
            #episode-title-settings-panel input[type="range"] {
                width: 100% !important;
                height: 24px !important;
                min-height: 24px !important;
                display: block !important;
                -webkit-appearance: auto !important;
                appearance: auto !important;
                background: transparent !important;
                cursor: pointer !important;
                margin: 4px 0 !important;
            }
            #episode-title-settings-panel input[type="text"],
            #episode-title-settings-panel input[type="number"],
            #episode-title-settings-panel input:not([type]) {
                width: 100% !important;
                min-height: 30px !important;
                display: block !important;
                box-sizing: border-box !important;
                background: rgba(255,255,255,0.1) !important;
                border: 1px solid ${theme.panelBorder} !important;
                border-radius: 6px !important;
                color: #fff !important;
                padding: 6px 8px !important;
                font-size: 12px !important;
                -webkit-appearance: none !important;
                appearance: none !important;
            }
            #episode-title-settings-panel button {
                width: 100% !important;
                margin-top: 12px !important;
                padding: 8px !important;
                min-height: 34px !important;
                background: rgba(255,255,255,0.1) !important;
                border: 1px solid ${theme.panelBorder} !important;
                border-radius: 6px !important;
                color: ${theme.accent} !important;
                cursor: pointer !important;
                font-size: 12px !important;
                display: inline-block !important;
                -webkit-appearance: none !important;
                appearance: none !important;
            }
            #episode-title-settings-panel button:hover { background: rgba(255,255,255,0.2) !important; }
            /* 白名单行：域名 + 删除按钮并排；覆盖全局 button{width:100%}，否则域名被挤成 0 宽只剩「删除」 */
            #episode-title-settings-panel #ets-hostList {
                margin-top: 8px;
                max-height: 220px;
                overflow-y: auto;
            }
            #episode-title-settings-panel #ets-hostList .ets-wl-row {
                display: flex !important;
                flex-direction: row !important;
                align-items: center !important;
                gap: 8px !important;
                width: 100% !important;
                box-sizing: border-box !important;
                padding: 6px 0 !important;
                border-bottom: 1px dashed rgba(127,127,127,.35) !important;
            }
            #episode-title-settings-panel #ets-hostList .ets-wl-host {
                flex: 1 1 auto !important;
                min-width: 0 !important;
                max-width: none !important;
                overflow: hidden !important;
                text-overflow: ellipsis !important;
                white-space: nowrap !important;
                font-size: 12px !important;
                font-weight: 600 !important;
                line-height: 1.4 !important;
                opacity: 1 !important;
                visibility: visible !important;
                color: inherit !important;
            }
            #episode-title-settings-panel #ets-hostList button.ets-wl-del,
            #episode-title-settings-panel #ets-hostList button.ets-wl-builtin {
                width: auto !important;
                min-width: 52px !important;
                max-width: 72px !important;
                flex: 0 0 auto !important;
                margin-top: 0 !important;
                margin-left: 0 !important;
                padding: 4px 10px !important;
                min-height: 28px !important;
                display: inline-block !important;
                font-size: 11px !important;
            }

            #episode-title-settings-panel input[type="checkbox"],
            #episode-title-settings-panel input[type="radio"] {
                margin-right: 8px !important;
                margin-left: 0 !important;
                width: 16px !important;
                height: 16px !important;
                min-width: 16px !important;
                min-height: 16px !important;
                max-width: 18px !important;
                max-height: 18px !important;
                display: inline-block !important;
                visibility: visible !important;
                opacity: 1 !important;
                position: static !important;
                left: auto !important;
                top: auto !important;
                right: auto !important;
                bottom: auto !important;
                clip: auto !important;
                clip-path: none !important;
                transform: none !important;
                -webkit-appearance: checkbox !important;
                appearance: checkbox !important;
                accent-color: ${theme.accent} !important;
                background: #fff !important;
                border: 1px solid rgba(255,255,255,0.55) !important;
                border-radius: 3px !important;
                vertical-align: -3px !important;
                pointer-events: auto !important;
                flex-shrink: 0 !important;
                box-sizing: border-box !important;
                float: none !important;
                scale: 1 !important;
            }
            #episode-title-settings-panel input[type="radio"] {
                -webkit-appearance: radio !important;
                appearance: radio !important;
                border-radius: 50% !important;
            }
            #episode-title-settings-panel label {
                display: flex !important;
                align-items: center !important;
                flex-wrap: wrap !important;
                gap: 6px !important;
                cursor: pointer !important;
                line-height: 1.45 !important;
                color: #eee !important;
                margin: 6px 0 !important;
                padding: 0 !important;
                width: auto !important;
                height: auto !important;
                position: static !important;
            }
            #episode-title-settings-panel label input[type="checkbox"],
            #episode-title-settings-panel label input[type="radio"] {
                flex: 0 0 16px !important;
                order: 0 !important;
            }
            #episode-title-settings-panel .ets-divider {
                border-top: 1px solid ${theme.panelBorder};
                margin: 12px 0 4px;
                padding-top: 8px;
                font-weight: bold;
                color: ${theme.accent};
            }
            #episode-title-settings-panel .ets-row {
                display: flex;
                gap: 8px;
            }
            /* 云存储一行里的两个输入框平分宽度，避免长地址把面板撑开 */
            #episode-title-settings-panel .ets-row > input {
                flex: 1 1 0;
                min-width: 0;
            }
            #episode-title-settings-panel .ets-preset-on {
                background: rgba(255,255,255,0.22);
                border-color: ${theme.accent};
                box-shadow: inset 0 0 0 1px ${theme.accent};
            }
            #episode-title-settings-panel .ets-half-btn {
                flex: 1;
                margin-top: 0;
                font-size: 11px;
                padding: 6px;
            }
            #episode-title-settings-panel .ets-mini-btn {
                width: auto;
                margin: 0 0 0 6px;
                padding: 2px 8px;
                font-size: 10px;
                display: inline-block;
            }
            #episode-title-settings-panel .ets-kbd {
                background: rgba(255,255,255,0.15);
                padding: 1px 6px;
                border-radius: 3px;
                font-family: monospace;
                font-size: 11px;
            }
            #episode-title-settings-panel .ets-site-info {
                margin-top: 12px;
                font-size: 10px;
                opacity: 0.5;
                text-align: center;
            }
            #episode-title-settings-panel #ets-detectState {
                text-align: left;
                opacity: 0.85;
                line-height: 1.6;
                word-break: break-all;
            }
            #episode-title-settings-panel .ets-avatar-preview {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                object-fit: cover;
                display: block;
                margin: 6px 0 2px;
                background: rgba(255,255,255,0.1);
                border: 1px solid ${theme.panelBorder};
            }
            #episode-title-settings-panel .ets-hint {
                font-size: 10px;
                opacity: 0.55;
                line-height: 1.5;
                margin-top: 2px;
            }
            #ets-toast {
                position: fixed;
                left: 50%;
                bottom: 12%;
                transform: translateX(-50%);
                padding: 8px 18px;
                border-radius: 999px;
                background: rgba(20,20,20,0.92);
                color: #fff;
                font-size: 13px;
                font-family: "Microsoft YaHei", sans-serif;
                border: 1px solid rgba(255,255,255,0.2);
                box-shadow: 0 6px 20px rgba(0,0,0,0.45);
                z-index: 2147483647;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.25s ease;
            }
            #ets-toast.ets-toast-on { opacity: 1; }
        `;
    }

    // 手动调过任何一项，就退出“预设态”，按钮不再高亮。
    // 头像相关控件不属于观感预设，带 data-nonpreset 的控件改动不触发退出预设。
    function markCustomPreset(e) {
        if (e && e.target && e.target.closest && e.target.closest('[data-nonpreset]')) return;
        if (config.preset === 'custom') return;
        config.preset = 'custom';
        saveConfig();
        refreshPresetButtons();
    }

    function refreshPresetButtons() {
        if (!panelEl) return;
        ['pc', 'mobile', 'minimal'].forEach(k => {
            const b = panelEl.querySelector('#ets-preset-' + k);
            if (b) b.classList.toggle('ets-preset-on', config.preset === k);
        });
    }

    function applyPreset(key) {
        const p = PRESETS[key];
        if (!p) return;
        Object.assign(config, p.cfg);
        config.columns = 'auto'; // v6.8.0：套用预设后回到自动折列，避免残留固定列数
        config.preset = key;
        saveConfig();
        applyTitleStyle();
        updateTitle();
        createPanel();            // 重建面板，让所有滑杆/下拉同步到新值
        panelEl.style.display = 'block';
    }

    // 面板 HTML 用模板串拼装，用户可控的字符串（头像地址、自定义文字）必须先转义
    function escapeAttr(v) {
        return String(v == null ? '' : v)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    // 面板显隐：初始 display 来自样式表（none），只看内联 style 会判错，
    // 首次点击头像/快捷键时统一按计算样式判断，避免“点一下没反应、要点两下”。

    /** YouTube Trusted Types / CSP 会拦截直接 innerHTML，导致「创建设置面板失败」 */
    function etsSetHTML(el, html) {
        if (!el) return false;
        // 先清空，避免半写入状态
        try { while (el.firstChild) el.removeChild(el.firstChild); } catch (e0) {}

        // 1) 直接 innerHTML（多数站点可用）
        try {
            el.innerHTML = html;
            if (el.childNodes.length > 0) return true;
        } catch (e1) { /* Trusted Types */ }

        // 2) Trusted Types 策略
        try {
            if (window.trustedTypes && typeof trustedTypes.createPolicy === 'function') {
                let policy = null;
                const tryNames = ['ets_' + Math.random().toString(36).slice(2, 8), 'ets_html', 'default'];
                for (let ni = 0; ni < tryNames.length && !policy; ni++) {
                    try {
                        policy = trustedTypes.createPolicy(tryNames[ni], { createHTML: (s) => s });
                    } catch (eName) { /* 名字冲突或策略被拒 */ }
                }
                if (policy) {
                    el.innerHTML = policy.createHTML(html);
                    if (el.childNodes.length > 0) return true;
                }
            }
        } catch (e2) { /* ignore */ }

        // 3) DOMParser + importNode（不触碰 live document 的 innerHTML）
        try {
            const doc = new DOMParser().parseFromString('<div id="ets-parse-root">' + html + '</div>', 'text/html');
            const root = doc.getElementById('ets-parse-root') || doc.body;
            const nodes = root ? Array.from(root.childNodes) : [];
            for (let i = 0; i < nodes.length; i++) {
                el.appendChild(document.importNode(nodes[i], true));
            }
            if (el.childNodes.length > 0) return true;
        } catch (e3) {
            try { console.error('[ets] etsSetHTML DOMParser', e3); } catch (e4) {}
        }

        // 4) Range.createContextualFragment（部分环境比 innerHTML 宽松）
        try {
            const range = document.createRange();
            range.selectNodeContents(el);
            const frag = range.createContextualFragment(html);
            el.appendChild(frag);
            if (el.childNodes.length > 0) return true;
        } catch (e5) { /* ignore */ }

        try { console.warn('[ets] etsSetHTML: 所有写入方式均失败（Trusted Types 过严）'); } catch (e6) {}
        return false;
    }

    function isPanelVisible() {
        if (!panelEl) return false;
        if (panelEl.style.display === 'block') return true;
        if (panelEl.style.display === 'none') return false;
        try {
            return getComputedStyle(panelEl).display !== 'none';
        } catch (e) {
            return false;
        }
    }

    function clampPanelIntoView() {
        if (!panelEl) return;
        // 先显示再量尺寸；手机上曾保存的桌面坐标常整块飞出屏外，表现为「设置菜单不显示」
        const vw = window.innerWidth || document.documentElement.clientWidth || 360;
        const vh = window.innerHeight || document.documentElement.clientHeight || 640;
        const isNarrow = vw <= 480;
        if (isNarrow) {
            // 小屏强制左右贴边居中，避免 left 记忆值把面板推到屏外
            panelEl.style.left = '12px';
            panelEl.style.right = '12px';
            panelEl.style.width = 'auto';
            const rect = panelEl.getBoundingClientRect();
            const h = rect.height || 360;
            let top = parseFloat(panelEl.style.top);
            if (!Number.isFinite(top)) top = 8;
            top = Math.max(8, Math.min(top, Math.max(8, vh - h - 8)));
            panelEl.style.top = top + 'px';
            return;
        }
        const rect = panelEl.getBoundingClientRect();
        const w = rect.width || 280;
        const h = rect.height || 360;
        let left = rect.left;
        let top = rect.top;
        // 几乎不可见（宽高过小或完全在屏外）时重置到右上默认位
        if (w < 40 || h < 40 || left > vw - 40 || top > vh - 40 || left + w < 40 || top + h < 40) {
            left = Math.max(8, vw - w - 20);
            top = 80;
        }
        left = Math.max(4, Math.min(left, vw - Math.min(w, vw - 8)));
        top = Math.max(4, Math.min(top, vh - Math.min(h, vh - 8)));
        panelEl.style.left = left + 'px';
        panelEl.style.top = top + 'px';
        panelEl.style.right = 'auto';
    }


    PCP.attach({
        open: function () { try { openSettingsPanel(true); } catch (e) {} },
        close: function () { try { setPanelVisible(false); } catch (e) { if (panelEl) panelEl.style.display = 'none'; } },
        isOpen: function () { return !!(panelEl && panelEl.isConnected && panelEl.style.display === 'block'); }
    });
    PCP.attachFab({
        label: '悬浮设置按钮',
        isHidden: function () { try { return config.showFloatingSettings === false; } catch (e) { return false; } },
        setHidden: function (h) {
            try { config.showFloatingSettings = !h; saveConfig(); } catch (e) {}
            try { if (h) { if (gearEl) gearEl.remove(); } else { createGearButton(); } } catch (e) {}
            try {
                var hcb = document.querySelector('#ets-hideFloatSettings');
                if (hcb) hcb.checked = h;
                var scb = document.querySelector('#ets-showFloatingSettings');
                if (scb) scb.checked = !h;
                PCP.refreshFab();
            } catch (e) {}
        }
    });

    // v6.8.12：统一、抗干扰的打开设置入口（YouTube 会摘 DOM / 盖 z-index）
    function openSettingsPanel(forceShow) {
        try {
            if (!started) {
                try { start(); } catch (e) {}
            }
            // v11.8.5.3：用户显式隐藏悬浮入口是持久选择，菜单 / 快捷键打开面板时不再把它改回显示并落盘
            // （否则「隐藏悬浮按钮」只能当前页生效，一开菜单或刷新就失效）。
            // 节点被页面摘掉，或内容被 Trusted Types 清空时必须重建
            if (!panelEl || !panelEl.isConnected || panelEl.childElementCount === 0) {
                try { createPanel(); } catch (e1) {
                    try { showToast(xiTf('创建设置面板失败: {0}', [e1 && e1.message])); } catch (e2) {}
                    // 最后兜底：纯 DOM 最小面板
                    try { etsBuildEmergencyPanel(); } catch (e3) {}
                    if (!panelEl || panelEl.childElementCount === 0) return false;
                }
            }
            // 二次校验：createPanel 成功返回但内容仍为空（TT 静默清空）
            if (panelEl && panelEl.childElementCount === 0) {
                try { etsBuildEmergencyPanel(); } catch (e4) {}
                if (!panelEl || panelEl.childElementCount === 0) {
                    try { showToast('设置面板内容写入失败（Trusted Types）'); } catch (e5) {}
                    return false;
                }
            }
            try { PCP.mount(panelEl); } catch (e) {}
            const show = forceShow !== false;
            if (show) {
                // 确保头像入口也在
                try {
                    if (!gearEl || !gearEl.isConnected) createGearButton();
                    else applyAvatarStyle();
                } catch (e) {}
                // 尽量挂到 html，规避 player 容器 overflow/transform
                let host = document.documentElement || document.body;
                try {
                    // 页面模式挂 html；仅原生全屏挂全屏节点/容器兜底，避免面板内嵌进播放窗口。
                    const oh = typeof panelHostFor === 'function' ? panelHostFor() : null;
                    if (oh && oh !== document.documentElement && oh !== document.body) host = oh;
                } catch (e) {}
                try { host.appendChild(panelEl); } catch (e) {
                    try { document.body.appendChild(panelEl); } catch (e2) {}
                }
                panelEl.style.cssText = [
                    'position:fixed',
                    'display:block',
                    'visibility:visible',
                    'opacity:1',
                    'z-index:2147483647',
                    'pointer-events:auto',
                    'top:80px',
                    'right:20px',
                    'left:auto',
                    'width:280px',
                    'min-height:120px',
                    'max-width:calc(100vw - 24px)',
                    'max-height:calc(100vh - 24px)',
                    'background:rgba(20,20,20,0.96)',
                    'color:#eee',
                    'border:1px solid rgba(255,255,255,0.15)',
                    'border-radius:12px',
                    'box-shadow:0 8px 32px rgba(0,0,0,0.5)',
                    'font-size:13px',
                    'font-family:"Microsoft YaHei",sans-serif',
                    'box-sizing:border-box',
                    'overflow:auto',
                    'transform:translateZ(0)',
                ].map(s => s + ' !important').join(';');
                if (gearEl) {
                    try {
                        host.appendChild(gearEl);
                    } catch (e) {
                        (document.documentElement || document.body).appendChild(gearEl);
                    }
                    gearEl.style.setProperty('display', 'flex', 'important');
                    gearEl.style.setProperty('z-index', '2147483646', 'important');
                    gearEl.style.setProperty('position', 'fixed', 'important');
                    gearEl.style.setProperty('top', '12px', 'important');
                    gearEl.style.setProperty('right', '12px', 'important');
                }
                requestAnimationFrame(() => {
                    try { clampPanelIntoView(); } catch (e) {}
                    setTimeout(() => { try { clampPanelIntoView(); } catch (e) {} }, 100);
                });
            } else {
                setPanelVisible(false);
            }
            return true;
        } catch (err) {
            try { console.warn('[ets] openSettingsPanel', err); } catch (e) {}
            try { showToast('打开设置失败，请刷新后重试'); } catch (e) {}
            return false;
        }
    }

    function setPanelVisible(show) {
        if (!panelEl) return;
        if (show) {
            openSettingsPanel(true);
        } else {
            panelEl.style.display = 'none';
            try { applyAvatarStyle(); } catch (e) {}
        }
    }

    /** Trusted Types 过严时的纯 DOM 兜底面板（不使用 innerHTML） */
    function etsBuildEmergencyPanel() {
        try {
            if (panelEl && panelEl.parentNode) panelEl.remove();
        } catch (e) {}
        panelEl = document.createElement('div');
        panelEl.id = 'episode-title-settings-panel';

        const header = document.createElement('div');
        header.className = 'ets-header';
        header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.15);font-weight:bold;';
        const titleSpan = document.createElement('span');
        titleSpan.textContent = '📺 显示设置';
        const panelVer = (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || '';
        if (panelVer) {
            const verSpan = document.createElement('span');
            verSpan.className = 'ets-ver';
            verSpan.style.cssText = 'margin-left:6px;font-size:11px;font-weight:normal;opacity:.55;';
            verSpan.textContent = 'v' + panelVer;
            titleSpan.appendChild(verSpan);
        }
        const closeSpan = document.createElement('span');
        closeSpan.className = 'ets-close';
        closeSpan.textContent = '✕';
        closeSpan.style.cssText = 'cursor:pointer;opacity:0.7;';
        closeSpan.onclick = function () { try { setPanelVisible(false); } catch (e) { panelEl.style.display = 'none'; } };
        header.appendChild(titleSpan);
        header.appendChild(closeSpan);

        const body = document.createElement('div');
        body.className = 'ets-body';
        body.style.cssText = 'padding:14px 16px;font-size:13px;line-height:1.55;';

        const tip = document.createElement('div');
        tip.style.cssText = 'margin-bottom:12px;opacity:0.85;font-size:12px;';
        tip.textContent = 'YouTube Trusted Types 拦截了完整面板写入。这是精简兜底版，基础开关仍可用。';
        body.appendChild(tip);

        function addCheck(id, label, checked, onChange) {
            const lab = document.createElement('label');
            lab.style.cssText = 'display:block;margin:10px 0;';
            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.id = id;
            cb.checked = !!checked;
            cb.onchange = onChange;
            lab.appendChild(cb);
            lab.appendChild(document.createTextNode(' ' + label));
            body.appendChild(lab);
            return cb;
        }

        addCheck('ets-enabled', '启用显示', config.enabled !== false, function () {
            config.enabled = this.checked;
            try { saveConfig(); applyTitleStyle(); updateTitle(); } catch (e) {}
        });
        addCheck('ets-perSite', '按网站独立配置', !!config.perSite, function () {
            config.perSite = this.checked;
            try { saveConfig(); } catch (e) {}
        });
        addCheck('ets-showFloatingSettings', '显示页面悬浮设置按钮', config.showFloatingSettings !== false, function () {
            config.showFloatingSettings = this.checked;
            try { saveConfig(); applyAvatarStyle(); } catch (e) {}
            try {
                // 与主面板「隐藏悬浮按钮」勾选双向同步，菜单文案一并刷新
                var hcb = document.querySelector('#ets-hideFloatSettings');
                if (hcb) hcb.checked = !this.checked;
                PCP.refreshFab();
            } catch (e) {}
        });
        addCheck('ets-showSubtitle', '显示副标题（当期小标题单独成列）', config.showSubtitle !== false, function () {
            config.showSubtitle = this.checked;
            try { saveConfig(); updateTitle(); applyTitleStyle(); } catch (e) {}
        });

        const saveBtn = document.createElement('button');
        saveBtn.textContent = '保存设置';
        saveBtn.style.cssText = 'width:100%;margin-top:14px;padding:10px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);border-radius:8px;color:#eee;cursor:pointer;';
        saveBtn.onclick = function () {
            try { saveConfig(); showToast('已保存'); } catch (e) { alert(xiT('保存失败')); }
        };
        body.appendChild(saveBtn);

        const foot = document.createElement('div');
        foot.style.cssText = 'margin-top:10px;font-size:11px;opacity:0.55;';
        foot.textContent = '完整面板需脚本更新后才能恢复。可先用此兜底版开关显示。';
        body.appendChild(foot);

        panelEl.appendChild(header);
        panelEl.appendChild(body);

        try {
            (document.documentElement || document.body).appendChild(panelEl);
        } catch (e) {
            try { document.body.appendChild(panelEl); } catch (e2) {}
        }
        try { xiMountLangButtons(panelEl); xiApply(panelEl); xiObserve(panelEl); } catch (e) {}
        return panelEl.childElementCount > 0;
    }

    function createPanel() {
        // 特殊播放层（iframe 帧）不重复建设置面板，配置入口只保留顶层那份，避免两层解析站出现两套悬浮控件
        if (isInPlayerFrame()) return;
        if (panelEl) panelEl.remove();
        const theme = getTheme();
        const panelVer = (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || '';

        panelEl = document.createElement('div');
        panelEl.id = 'episode-title-settings-panel';
        const panelHTML = `
            <div class="ets-header">
                <span>📺 显示设置${panelVer ? ` <span class="ets-ver" style="margin-left:6px;font-size:11px;font-weight:normal;opacity:.55;">v${panelVer}</span>` : ''}</span>
                <span class="ets-close">✕</span>
            </div>
            <div class="ets-body">

                <details class="ets-section">
                    <summary class="ets-section-title">① 总开关 · 预设</summary>
                    <div class="ets-section-body">
<div class="ets-row">
                        <button id="ets-preset-pc" class="ets-half-btn">电脑</button>
                        <button id="ets-preset-mobile" class="ets-half-btn">手机</button>
                        <button id="ets-preset-minimal" class="ets-half-btn">极简</button>
                    </div>
                    <label><input type="checkbox" id="ets-enabled"> 启用显示</label>
                    <label><input type="checkbox" id="ets-perSite"> 按网站独立配置</label>
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">② 布局与内容</summary>
                    <div class="ets-section-body">
<label>位置</label>
                    <select id="ets-position">
                        <option value="left">左侧</option>
                        <option value="center">居中</option>
                        <option value="right">右侧</option>
                    </select>
                    <label>排列方向</label>
                    <select id="ets-layout">
                        <option value="vertical">竖排</option>
                        <option value="horizontal">横排</option>
                    </select>
                    <label>显示内容</label>
                    <select id="ets-displayMode">
                        <option value="both">剧名 + 集数</option>
                        <option value="title">仅剧名</option>
                        <option value="episode">仅集数</option>
                    </select>
                    <label><input type="checkbox" id="ets-compactEp"> 剧名+集数合并显示（红日 01；长剧名自动分列）</label>
                    <label><input type="checkbox" id="ets-showSubtitle"> 显示副标题（当期小标题单独成列）</label>
                    <label>自定义文字（留空自动识别）</label>
                    <input type="text" id="ets-customText" placeholder="留空自动识别（旧的覆盖值已清空）" value="${escapeAttr(config.customText)}">
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">③ 外观 · 字号</summary>
                    <div class="ets-section-body">
<label>主题</label>
                    <select id="ets-theme">
                        ${Object.entries(THEMES).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}
                    </select>
                    <label>字体大小: <span id="ets-fontSize-val">${config.fontSize}</span>px（全屏）</label>
                    <input type="range" id="ets-fontSize" min="16" max="80" value="${config.fontSize}">
                    <label>非全屏字体大小: <span id="ets-fontSizeWindow-val">${config.fontSizeWindow || 0}</span>px（0 = 跟随上面的字号）</label>
                    <input type="range" id="ets-fontSizeWindow" min="0" max="80" value="${config.fontSizeWindow || 0}">
                    <label>字体粗细</label>
                    <select id="ets-fontWeight">
                        <option value="400">普通</option>
                        <option value="700">粗体</option>
                        <option value="900">特粗</option>
                    </select>
                    <label>文字颜色</label>
                    <input type="color" id="ets-color" value="${config.color}">
                    <label><input type="checkbox" id="ets-rainbow"> 炫彩渐变字（多色流动，覆盖文字颜色）</label>
                    <label>渐变配色</label>
                    <select id="ets-rainbowStyle">
                        ${Object.entries(RAINBOW_PALETTES).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}
                    </select>
                    <label>背景透明度: <span id="ets-bgOpacity-val">${config.bgOpacity}</span></label>
                    <input type="range" id="ets-bgOpacity" min="0" max="1" step="0.05" value="${config.bgOpacity}">
                    <label><input type="checkbox" id="ets-adaptive"> 字号随播放窗口比例自动调整</label>
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">④ 排版 · 列</summary>
                    <div class="ets-section-body">
<label>列间距: <span id="ets-colGap-val">${config.columnGap}</span>px</label>
                    <input type="range" id="ets-colGap" min="0" max="40" step="2" value="${config.columnGap}">
                    <label>列数</label>
                    <select id="ets-columns">
                        <option value="auto">自动（放不下就折行，竖排自动分列）</option>
                        <option value="1">单列（横排不分列，超长自动折行）</option>
                        <option value="2">双列（横排折成 2 行）</option>
                        <option value="3">三列（横排折成 3 行）</option>
                    </select>
                    <label>集数字号: <span id="ets-epSize-val">${config.episodeFontSize || '自动'}</span>${config.episodeFontSize ? 'px' : '（0=自动≈剧名70%）'}</label>
                    <input type="range" id="ets-epSize" min="0" max="60" step="2" value="${config.episodeFontSize}">
                    <label>竖排换列方向</label>
                    <select id="ets-verticalDir">
                        <option value="lr">从左到右</option>
                        <option value="rl">从右到左</option>
                    </select>
                    <label><input type="checkbox" id="ets-uprightDigits"> 数字/字母竖立（关闭时仅符号可横躺，文字数字仍直立）</label>
                    <label><input type="checkbox" id="ets-centerRestCols"> 右列对齐跟随首列（左右一致）</label>
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">⑤ 位置 · 定位</summary>
                    <div class="ets-section-body">
<div class="ets-subhead">竖排垂直位置</div>
                    <label>竖排垂直位置: <span id="ets-offsetY-val">${config.offsetY}</span>%</label>
                    <input type="range" id="ets-offsetY" min="0" max="100" value="${config.offsetY}">
                    <label>竖排垂直偏移: <span id="ets-offsetYPx-val">${config.offsetYPx || 0}</span>px（正数下移）</label>
                    <input type="range" id="ets-offsetYPx" min="-120" max="120" step="2" value="${config.offsetYPx || 0}">
                    <div class="ets-subhead">横排垂直位置（与竖排独立）</div>
                    <label>横排垂直位置: <span id="ets-offsetYHoriz-val">${config.offsetYHoriz != null ? config.offsetYHoriz : 50}</span>%</label>
                    <input type="range" id="ets-offsetYHoriz" min="0" max="100" value="${config.offsetYHoriz != null ? config.offsetYHoriz : 50}">
                    <label>横排垂直偏移: <span id="ets-offsetYPxHoriz-val">${config.offsetYPxHoriz || 0}</span>px（正数下移）</label>
                    <input type="range" id="ets-offsetYPxHoriz" min="-120" max="120" step="2" value="${config.offsetYPxHoriz || 0}">
                    <label>水平偏移: <span id="ets-offsetXPx-val">${config.offsetXPx || 0}</span>px（正数右移，竖排/横排共用）</label>
                    <input type="range" id="ets-offsetXPx" min="-200" max="200" step="2" value="${config.offsetXPx || 0}">
                    <div class="ets-subhead">非全屏（页面模式）</div>
                    <label><input type="checkbox" id="ets-windowPos"> 非全屏单独设置位置（不勾选则跟随上面各项）</label>
                    <label>非全屏竖排垂直位置: <span id="ets-offsetYWindow-val">${config.offsetYWindow}</span>%</label>
                    <input type="range" id="ets-offsetYWindow" min="0" max="100" value="${config.offsetYWindow}">
                    <label>非全屏竖排垂直偏移: <span id="ets-offsetYPxWindow-val">${config.offsetYPxWindow || 0}</span>px（正数下移）</label>
                    <input type="range" id="ets-offsetYPxWindow" min="-120" max="120" step="2" value="${config.offsetYPxWindow || 0}">
                    <label>非全屏横排垂直位置: <span id="ets-offsetYHorizWindow-val">${config.offsetYHorizWindow != null ? config.offsetYHorizWindow : 50}</span>%</label>
                    <input type="range" id="ets-offsetYHorizWindow" min="0" max="100" value="${config.offsetYHorizWindow != null ? config.offsetYHorizWindow : 50}">
                    <label>非全屏横排垂直偏移: <span id="ets-offsetYPxHorizWindow-val">${config.offsetYPxHorizWindow || 0}</span>px（正数下移）</label>
                    <input type="range" id="ets-offsetYPxHorizWindow" min="-120" max="120" step="2" value="${config.offsetYPxHorizWindow || 0}">
                    <label>非全屏水平偏移: <span id="ets-offsetXPxWindow-val">${config.offsetXPxWindow || 0}</span>px（正数右移）</label>
                    <input type="range" id="ets-offsetXPxWindow" min="-200" max="200" step="2" value="${config.offsetXPxWindow || 0}">
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">⑥ 显示行为</summary>
                    <div class="ets-section-body">
<label><input type="checkbox" id="ets-animation"> 启用入场动画</label>
                    <label><input type="checkbox" id="ets-replayAnim"> 切集时重播入场动画</label>
                    <label><input type="checkbox" id="ets-autoHideFullscreen"> 全屏时隐藏标题（默认关闭 = 全屏也显示）</label>
                    <label><input type="checkbox" id="ets-fullscreenOnly"> 仅全屏时显示标题（窗口模式隐藏）</label>
                    <label><input type="checkbox" id="ets-touchMode"> 启用触摸手势</label>
                    <label>沉浸淡出: <span id="ets-immersiveFade-val">${config.immersiveFade}</span>s（0=常显）</label>
                    <input type="range" id="ets-immersiveFade" min="0" max="60" step="5" value="${config.immersiveFade}">
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">⑦ 快捷键</summary>
                    <div class="ets-section-body">
<label>切换显示: <span id="ets-hotkeyToggle" class="ets-kbd">${config.hotkeyToggle}</span> <button id="ets-setToggleKey" class="ets-mini-btn">修改</button></label>
                    <label>打开设置: <span id="ets-hotkeySettings" class="ets-kbd">${config.hotkeySettings}</span> <button id="ets-setSettingsKey" class="ets-mini-btn">修改</button></label>
                    <div class="ets-hint">面板滚动：<span class="ets-kbd">/</span> 上移　<span class="ets-kbd">*</span> 下移</div>
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">⑧ 悬浮入口 · 头像</summary>
                    <div class="ets-section-body">
<label>头像图片地址（留空 = 内置头像）</label>
                    <img class="ets-avatar-preview" id="ets-avatarPreview" alt="">
                    <input type="text" id="ets-avatarUrl" data-nonpreset placeholder="https://… 图片地址" value="${escapeAttr(config.avatarUrl)}">
                    <div class="ets-row">
                        <button id="ets-avatarUpload" class="ets-half-btn">上传图片</button>
                        <button id="ets-avatarClear" class="ets-half-btn">清除头像</button>
                    </div>
                    <input type="file" id="ets-avatarFile" data-nonpreset accept="image/*" style="display:none">
                    <label data-nonpreset><input type="checkbox" id="ets-hideFloatSettings"> 隐藏页面设置悬浮按钮</label>
                    <label data-nonpreset><input type="checkbox" id="ets-floatLocked"> 锁定悬浮设置位置（解锁后可拖动）</label>
                    <div class="ets-row" data-nonpreset style="margin-top:4px">
                        <button id="ets-floatResetPos" class="ets-half-btn">重置悬浮位置</button>
                    </div>
                    <label data-nonpreset><input type="checkbox" id="ets-avatarFsOnly"> 头像仅在全屏显示</label>
                    <div class="ets-hint">${xiTf('头像按钮即设置入口；隐藏时可用快捷键 {0} 打开本面板。', [config.hotkeySettings])}</div>
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">⑨ 站点白名单</summary>
                    <div class="ets-section-body">
<div class="ets-hint">门户/社交/电商等默认不启动；加入的域名强制启用（含子域）。</div>
                    <input type="text" id="ets-hostInput" data-nonpreset placeholder="example.com（可粘贴多行/逗号分隔）">
                    <div class="ets-row" data-nonpreset>
                        <button id="ets-hostAdd" class="ets-half-btn">添加域名</button>
                        <button id="ets-hostAddCur" class="ets-half-btn">加入当前站点</button>
                    </div>
                    <div class="ets-row" data-nonpreset>
                        <button id="ets-hostExport" class="ets-half-btn">导出名单</button>
                        <button id="ets-hostImport" class="ets-half-btn">导入名单</button>
                    </div>
                    <input type="file" id="ets-hostFile" data-nonpreset accept=".txt,.json,text/plain,application/json" style="display:none">
                    <div id="ets-hostList" data-nonpreset></div>
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">⑩ 备份</summary>
                    <div class="ets-section-body">
                    <div class="ets-subhead">本站配置</div>
                    <div class="ets-row">
                        <button id="ets-export" class="ets-half-btn">导出当前配置</button>
                        <button id="ets-import" class="ets-half-btn">导入配置</button>
                    </div>
                    <input type="file" id="ets-fileInput" accept=".json" style="display:none">
                    <div class="ets-subhead">全部配置 · 云存储</div>
                    <div class="ets-hint">保存到 OneDrive / Google Drive / 坚果云 / 百度网盘等「同步文件夹」，客户端会自动上传；换电脑后从同一文件夹导入即可。</div>
                    <div class="ets-row">
                        <button id="ets-exportFull" class="ets-half-btn">导出全部配置</button>
                        <button id="ets-copyFull" class="ets-half-btn">复制全部 JSON</button>
                    </div>
                    <div class="ets-row">
                        <button id="ets-cloudSave" class="ets-half-btn">保存到网盘文件夹…</button>
                        <button id="ets-cloudOpen" class="ets-half-btn">从网盘文件夹导入…</button>
                    </div>
                    <div id="ets-cloudStatus" class="ets-hint" style="min-height:1.2em"></div>
                    <div class="ets-subhead">云存储（WebDAV 直传）</div>
                    <div class="ets-hint">填一个支持读取和写入的地址，例如坚果云 WebDAV 的文件链接；口令只存本机，不会写进备份文件。</div>
                    <input type="text" id="ets-syncUrl" data-nonpreset placeholder="https://dav.jianguoyun.com/dav/backup/episode.json" spellcheck="false">
                    <div class="ets-row" data-nonpreset>
                        <input type="text" id="ets-syncUser" data-nonpreset placeholder="用户名" spellcheck="false">
                        <input type="password" id="ets-syncPass" data-nonpreset placeholder="口令">
                    </div>
                    <div class="ets-row" data-nonpreset>
                        <button id="ets-cloudUp" class="ets-half-btn">上传到云</button>
                        <button id="ets-cloudDown" class="ets-half-btn">从云恢复</button>
                        <button id="ets-cloudDiag" class="ets-half-btn">诊断</button>
                    </div>
                    <button id="ets-reset">重置默认</button>
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">⑪ 诊断</summary>
                    <div class="ets-section-body">
                    <div id="ets-detectState" class="ets-site-info">识别结果 → 剧名：—　集数：—</div>
                    <div id="ets-diagBox" class="ets-site-info" style="white-space:pre-line"></div>
                    <div class="ets-site-info">${xiTf('当前站点: {0}　存储: {1}', [location.hostname, gmStoreReady() ? xiT('油猴存储') : 'localStorage'])}</div>
                                    </div>
                </details>

                <details class="ets-section">
                    <summary class="ets-section-title">快捷键 / Shortcuts / Raccourcis</summary>
                    <div class="ets-section-body">
<div class="ets-kbd-list">
                        <b>${config.hotkeyToggle}</b><span>切换标题显示（可在 ⑦ 修改）</span>
                        <b>${config.hotkeySettings}</b><span>打开 / 关闭设置面板（可在 ⑦ 修改）</span>
                        <b>Ctrl+Alt+I</b><span>打开 / 关闭本工具面板</span>
                        <b>Esc</b><span>关闭面板；CSS 全屏时退出全屏</span>
                        <b>/</b><span>面板上移一屏</span>
                        <b>*</b><span>面板下移一屏</span>
                        <b>拖动</b><span>拖动标题栏移动面板</span>
                    </div>
                                    </div>
                </details>

            </div>
        `;
        if (!etsSetHTML(panelEl, panelHTML)) {
            throw new Error('写入设置面板 DOM 失败（站点可能限制了 innerHTML）');
        }

        // 移除旧样式
        const oldStyle = document.getElementById('episode-title-panel-style');
        if (oldStyle) oldStyle.remove();

        const panelStyle = document.createElement('style');
        panelStyle.id = 'episode-title-panel-style';
        panelStyle.textContent = buildPanelCSS();
        document.head.appendChild(panelStyle);
        document.body.appendChild(panelEl);

        bindPanelEvents();
        enablePanelDrag();
        applyPanelPos();      // 恢复上次拖动位置，并夹回当前视口内
        refreshPresetButtons();
        refreshDetectState(); // 面板一打开就是最新识别状态
        // 三语：标题栏语言按钮 + 就地翻译 + 监听动态插入内容（白名单列表、识别结果、录入提示）
        try { xiMountLangButtons(panelEl); xiApply(panelEl); xiObserve(panelEl); } catch (e) {}
    }

    function bindPanelEvents() {
        panelEl.querySelector('.ets-close').onclick = () => { setPanelVisible(false); };

        const enabledEl = panelEl.querySelector('#ets-enabled');
        enabledEl.checked = config.enabled;
        enabledEl.onchange = () => { config.enabled = enabledEl.checked; saveConfig(); applyTitleStyle(); };

        const perSiteEl = panelEl.querySelector('#ets-perSite');
        perSiteEl.checked = config.perSite;
        perSiteEl.onchange = () => {
            config.perSite = perSiteEl.checked;
            // v11.6：开关值只写全局键（saveConfig 里已同步），切到新键后立即把当前配置落一份，
            // 保证切换瞬间画面不变；随后刷新让 loadConfig 按新区间重读。
            try { saveConfig(); } catch (e) {}
            showToast(perSiteEl.checked ? '已开启：各网站分别保存配置' : '已关闭：所有网站共用一份配置');
            setTimeout(() => location.reload(), 400);
        };

        // 视频站白名单：可手动加/粘贴多行，可导入导出（txt/json，每行一个域名），改完刷新页面完全生效
        const wlListEl = panelEl.querySelector('#ets-hostList');
        const wlInputEl = panelEl.querySelector('#ets-hostInput');
        const wlFileEl = panelEl.querySelector('#ets-hostFile');
        
        const renderWlList = () => {
            if (!wlListEl) return;
            const list = allWhitelistHosts();
            // 清空后用 DOM 重建，避免 HTML 字符串在部分站点被剥文本
            try { while (wlListEl.firstChild) wlListEl.removeChild(wlListEl.firstChild); } catch (e) {}
            if (!list.length) {
                const empty = document.createElement('div');
                empty.className = 'ets-hint';
                empty.style.cssText = 'opacity:.65;padding:4px 0;';
                empty.textContent = '还没有添加站点';
                wlListEl.appendChild(empty);
                return;
            }
            const cur = normalizeHostEntry(location.hostname);
            let themeFg = '#e8e8e8';
            let themeMuted = 'rgba(255,255,255,.12)';
            let btnBg = '#333';
            let btnFg = '#eee';
            try {
                const th = (typeof getTheme === 'function') ? getTheme() : null;
                const bg = String((th && th.panelBg) || '');
                const isLight = /255\s*,\s*255\s*,\s*255/.test(bg) || (th && th.color && /^#[0-4]/.test(String(th.color)));
                if (isLight) {
                    themeFg = '#1a1a1a';
                    themeMuted = 'rgba(0,0,0,.12)';
                    btnBg = '#444';
                    btnFg = '#fff';
                } else if (th && th.color) {
                    themeFg = String(th.color);
                }
            } catch (e) {}
            const userSet = Object.create(null);
            try { customHostsList().forEach(function (h) { userSet[h] = 1; }); } catch (e) {}
            list.forEach(function (h) {
                const row = document.createElement('div');
                row.className = 'ets-wl-row';
                row.style.cssText = 'color:' + themeFg + ';';
                const name = document.createElement('span');
                name.className = 'ets-wl-host';
                name.style.cssText = 'color:' + themeFg + ' !important;';
                name.textContent = h;
                name.title = h;
                if (cur === h || (cur && cur.endsWith('.' + h))) {
                    const tag = document.createElement('span');
                    tag.style.cssText = 'color:#16a34a;margin-left:4px;font-weight:600;';
                    tag.textContent = '（本站）';
                    name.appendChild(tag);
                }
                row.appendChild(name);
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.setAttribute('data-wl-host', h);
                btn.style.cssText = 'background:' + btnBg + ' !important;color:' + btnFg + ' !important;border:0 !important;border-radius:6px !important;cursor:pointer;';
                if (!userSet[h]) {
                    btn.className = 'ets-wl-builtin';
                    btn.textContent = '内置';
                    btn.disabled = true;
                    btn.style.opacity = '0.55';
                    btn.style.cursor = 'default';
                    btn.title = '内置站点，无需删除';
                } else {
                    btn.className = 'ets-wl-del';
                    btn.textContent = '删除';
                    btn.onclick = function () {
                        const host = btn.getAttribute('data-wl-host');
                        const arr = customHostsList().filter(function (x) { return x !== host; });
                        writeCustomHosts(arr);
                        renderWlList();
                        try { showToast(xiTf('已移出白名单：{0}', [host])); } catch (e) {}
                    };
                }
                row.appendChild(btn);
                wlListEl.appendChild(row);
            });
        };
        const addWlHosts = (raw, quiet) => {
            const incoming = wlParseHostsText(raw);
            if (!incoming.length) { if (!quiet) { try { showToast('没有识别到有效域名'); } catch (e) {} } return 0; }
            const arr = customHostsList();
            let added = 0;
            incoming.forEach((h) => { if (arr.indexOf(h) < 0) { arr.push(h); added++; } });
            writeCustomHosts(arr);
            renderWlList();
            if (wlInputEl) wlInputEl.value = '';
            if (!quiet) { try { showToast(added ? xiTf('已加入 {0} 个站点（刷新后生效）', [added]) : '这些站点已在名单里'); } catch (e) {} }
            return added;
        };
        const wlAddBtn = panelEl.querySelector('#ets-hostAdd');
        if (wlAddBtn) wlAddBtn.onclick = () => addWlHosts(wlInputEl ? wlInputEl.value : '');
        const wlAddCurBtn = panelEl.querySelector('#ets-hostAddCur');
        if (wlAddCurBtn) wlAddCurBtn.onclick = () => addWlHosts(location.hostname);
        const wlExportBtn = panelEl.querySelector('#ets-hostExport');
        if (wlExportBtn) wlExportBtn.onclick = () => {
            const list = customHostsList();
            if (!list.length) { try { showToast('白名单为空'); } catch (e) {} return; }
            const text = '# 视频站白名单（每行一个域名，导入时 # 行会忽略）\n' + list.join('\n') + '\n';
            try { wlDownloadText('video-episode-whitelist.txt', text); showToast(xiTf('已导出 {0} 个站点', [list.length])); }
            catch (e) { try { showToast(xiTf('导出失败：{0}', [e.message])); } catch (e2) {} }
        };
        const wlImportBtn = panelEl.querySelector('#ets-hostImport');
        if (wlImportBtn) wlImportBtn.onclick = () => {
            // 输入框里有内容就先按内容导入（免选文件），否则弹文件选择
            if (wlInputEl && wlInputEl.value.trim()) { addWlHosts(wlInputEl.value); return; }
            if (wlFileEl) wlFileEl.click();
        };
        if (wlFileEl) wlFileEl.onchange = () => {
            const f = wlFileEl.files && wlFileEl.files[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = () => {
                const txt = String(reader.result || '');
                let str = txt;
                try {
                    const j = JSON.parse(txt);
                    const arr = Array.isArray(j) ? j : (j && Array.isArray(j.hosts) ? j.hosts : (j && Array.isArray(j.customHosts) ? j.customHosts : null));
                    if (arr) str = arr.join('\n');
                } catch (e) {}
                addWlHosts(str);
            };
            reader.onerror = () => { try { showToast('读取文件失败'); } catch (e) {} };
            try { reader.readAsText(f); } catch (e) { try { showToast('读取文件失败'); } catch (e2) {} }
            try { wlFileEl.value = ''; } catch (e) {}
        };
        renderWlList();

        const posEl = panelEl.querySelector('#ets-position');
        posEl.value = config.position;
        posEl.onchange = () => { config.position = posEl.value; saveConfig(); applyTitleStyle(); };

        const layoutEl = panelEl.querySelector('#ets-layout');
        layoutEl.value = config.layout;
        layoutEl.onchange = () => { config.layout = layoutEl.value; saveConfig(); applyTitleStyle(); };

        const dispEl = panelEl.querySelector('#ets-displayMode');
        dispEl.value = config.displayMode;
        dispEl.onchange = () => { config.displayMode = dispEl.value; saveConfig(); updateTitle(); };

        const themeEl = panelEl.querySelector('#ets-theme');
        themeEl.value = config.theme;
        themeEl.onchange = () => {
            config.theme = themeEl.value;
            const t = getTheme();
            config.color = t.color;
            saveConfig();
            applyTitleStyle();
            const wasVisible = isPanelVisible();
            createPanel();
            mountOverlays(); // 重建后的面板要搬回当前全屏宿主
            if (wasVisible) panelEl.style.display = 'block';
        };

        const fsEl = panelEl.querySelector('#ets-fontSize');
        const fsVal = panelEl.querySelector('#ets-fontSize-val');

        fsEl.oninput = () => { config.fontSize = parseInt(fsEl.value); fsVal.textContent = config.fontSize; saveConfig(); applyTitleStyle(); };

        const fsWinEl = panelEl.querySelector('#ets-fontSizeWindow');
        const fsWinVal = panelEl.querySelector('#ets-fontSizeWindow-val');
        if (fsWinEl) {
            fsWinEl.oninput = () => {
                config.fontSizeWindow = parseInt(fsWinEl.value) || 0;
                if (fsWinVal) fsWinVal.textContent = config.fontSizeWindow;
                saveConfig();
                applyTitleStyle();
            };
        }

        const fwEl = panelEl.querySelector('#ets-fontWeight');
        fwEl.value = config.fontWeight;
        fwEl.onchange = () => { config.fontWeight = fwEl.value; saveConfig(); applyTitleStyle(); };

        const colorEl = panelEl.querySelector('#ets-color');

        colorEl.onchange = () => { config.color = colorEl.value; saveConfig(); applyTitleStyle(); };
        const rbEl = panelEl.querySelector('#ets-rainbow');
        const rbStyleEl = panelEl.querySelector('#ets-rainbowStyle');
        if (rbEl) {
            rbEl.checked = !!config.rainbowText;
            if (rbStyleEl) rbStyleEl.disabled = !rbEl.checked;
            if (colorEl) colorEl.disabled = rbEl.checked;
            rbEl.onchange = () => {
                config.rainbowText = rbEl.checked;
                if (rbStyleEl) rbStyleEl.disabled = !rbEl.checked;
                if (colorEl) colorEl.disabled = rbEl.checked;
                saveConfig();
                try { stopRainbowTicker(); } catch (e) {}
                try { stableStyleKey = ''; } catch (e) {}
                applyTitleStyle(true);
                if (config.rainbowText) {
                    try { resetRainbowPhase(); ensureRainbowTicker(); } catch (e) {}
                }
            };
        }
        if (rbStyleEl) {
            rbStyleEl.value = RAINBOW_PALETTES[config.rainbowStyle] ? config.rainbowStyle : 'rainbow';
            rbStyleEl.onchange = () => {
                config.rainbowStyle = rbStyleEl.value;
                saveConfig();
                try { stableStyleKey = ''; } catch (e) {}
                applyTitleStyle(true);
                if (config.rainbowText) {
                    try { resetRainbowPhase(); ensureRainbowTicker(); } catch (e) {}
                }
            };
        }

        const bgEl = panelEl.querySelector('#ets-bgOpacity');
        const bgVal = panelEl.querySelector('#ets-bgOpacity-val');
        bgEl.oninput = () => { config.bgOpacity = parseFloat(bgEl.value); bgVal.textContent = config.bgOpacity; saveConfig(); applyTitleStyle(); };

        const gapEl = panelEl.querySelector('#ets-colGap');
        const gapValEl = panelEl.querySelector('#ets-colGap-val');
        gapEl.oninput = () => {
            config.columnGap = parseInt(gapEl.value, 10);
            gapValEl.textContent = config.columnGap;
            saveConfig();
            applyTitleStyle();
        };

        const colEl = panelEl.querySelector('#ets-columns');
        if (colEl) {
            colEl.value = String(config.columns == null ? 'auto' : config.columns);
            colEl.onchange = () => {
                config.columns = colEl.value;
                saveConfig();
                updateTitle();
                applyTitleStyle();
            };
        }

        const epEl = panelEl.querySelector('#ets-epSize');
        const epValEl = panelEl.querySelector('#ets-epSize-val');
        epEl.oninput = () => {
            config.episodeFontSize = parseInt(epEl.value, 10);
            epValEl.textContent = config.episodeFontSize || '自动';
            saveConfig();
            applyEpisodeFontSize();
        };

        const oyEl = panelEl.querySelector('#ets-offsetY');
        const oyVal = panelEl.querySelector('#ets-offsetY-val');
        oyEl.oninput = () => { config.offsetY = parseInt(oyEl.value, 10); oyVal.textContent = config.offsetY; saveConfig(); applyTitleStyle(); };

        const oyPxEl = panelEl.querySelector('#ets-offsetYPx');
        const oyPxVal = panelEl.querySelector('#ets-offsetYPx-val');
        if (oyPxEl && oyPxVal) {
            oyPxEl.oninput = () => {
                config.offsetYPx = parseInt(oyPxEl.value, 10) || 0;
                oyPxVal.textContent = config.offsetYPx;
                saveConfig();
                applyTitleStyle();
            };
        }

        // v11.9.0.4.2.84：横排垂直位置独立调节
        const oyHEl = panelEl.querySelector('#ets-offsetYHoriz');
        const oyHVal = panelEl.querySelector('#ets-offsetYHoriz-val');
        if (oyHEl && oyHVal) {
            oyHEl.oninput = () => {
                config.offsetYHoriz = parseInt(oyHEl.value, 10);
                if (!isFinite(config.offsetYHoriz)) config.offsetYHoriz = 50;
                oyHVal.textContent = config.offsetYHoriz;
                saveConfig();
                applyTitleStyle();
            };
        }
        const oyPxHEl = panelEl.querySelector('#ets-offsetYPxHoriz');
        const oyPxHVal = panelEl.querySelector('#ets-offsetYPxHoriz-val');
        if (oyPxHEl && oyPxHVal) {
            oyPxHEl.oninput = () => {
                config.offsetYPxHoriz = parseInt(oyPxHEl.value, 10) || 0;
                oyPxHVal.textContent = config.offsetYPxHoriz;
                saveConfig();
                applyTitleStyle();
            };
        }

        const oxPxEl = panelEl.querySelector('#ets-offsetXPx');
        const oxPxVal = panelEl.querySelector('#ets-offsetXPx-val');
        if (oxPxEl && oxPxVal) {
            oxPxEl.oninput = () => {
                config.offsetXPx = parseInt(oxPxEl.value, 10) || 0;
                oxPxVal.textContent = config.offsetXPx;
                saveConfig();
                applyTitleStyle();
            };
        }

        // v11.7.3.0.0：非全屏（页面模式）单独定位 —— 三条调节条 + 一个开关，逻辑同「非全屏字体大小」
        const winPosEl = panelEl.querySelector('#ets-windowPos');
        if (winPosEl) {
            winPosEl.checked = config.windowPos === true;
            winPosEl.onchange = () => {
                config.windowPos = !!winPosEl.checked;
                saveConfig();
                applyTitleStyle();
            };
        }
        const wOyEl = panelEl.querySelector('#ets-offsetYWindow');
        const wOyVal = panelEl.querySelector('#ets-offsetYWindow-val');
        if (wOyEl && wOyVal) {
            wOyEl.oninput = () => {
                config.offsetYWindow = parseInt(wOyEl.value, 10);
                if (!isFinite(config.offsetYWindow)) config.offsetYWindow = 50;
                wOyVal.textContent = config.offsetYWindow;
                saveConfig();
                applyTitleStyle();
            };
        }
        const wOyPxEl = panelEl.querySelector('#ets-offsetYPxWindow');
        const wOyPxVal = panelEl.querySelector('#ets-offsetYPxWindow-val');
        if (wOyPxEl && wOyPxVal) {
            wOyPxEl.oninput = () => {
                config.offsetYPxWindow = parseInt(wOyPxEl.value, 10) || 0;
                wOyPxVal.textContent = config.offsetYPxWindow;
                saveConfig();
                applyTitleStyle();
            };
        }
        const wOyHEl = panelEl.querySelector('#ets-offsetYHorizWindow');
        const wOyHVal = panelEl.querySelector('#ets-offsetYHorizWindow-val');
        if (wOyHEl && wOyHVal) {
            wOyHEl.oninput = () => {
                config.offsetYHorizWindow = parseInt(wOyHEl.value, 10);
                if (!isFinite(config.offsetYHorizWindow)) config.offsetYHorizWindow = 50;
                wOyHVal.textContent = config.offsetYHorizWindow;
                saveConfig();
                applyTitleStyle();
            };
        }
        const wOyPxHEl = panelEl.querySelector('#ets-offsetYPxHorizWindow');
        const wOyPxHVal = panelEl.querySelector('#ets-offsetYPxHorizWindow-val');
        if (wOyPxHEl && wOyPxHVal) {
            wOyPxHEl.oninput = () => {
                config.offsetYPxHorizWindow = parseInt(wOyPxHEl.value, 10) || 0;
                wOyPxHVal.textContent = config.offsetYPxHorizWindow;
                saveConfig();
                applyTitleStyle();
            };
        }
        const wOxPxEl = panelEl.querySelector('#ets-offsetXPxWindow');
        const wOxPxVal = panelEl.querySelector('#ets-offsetXPxWindow-val');
        if (wOxPxEl && wOxPxVal) {
            wOxPxEl.oninput = () => {
                config.offsetXPxWindow = parseInt(wOxPxEl.value, 10) || 0;
                wOxPxVal.textContent = config.offsetXPxWindow;
                saveConfig();
                applyTitleStyle();
            };
        }

        const ctEl = panelEl.querySelector('#ets-customText');
        ctEl.value = config.customText;
        ctEl.onchange = () => {
            const text = String(ctEl.value || '').trim();
            config.customText = text;
            config.customTextEnabled = !!text;
            config.customTextOrigin = 'user';
            saveConfig();
            updateTitle();
        };

        const animEl = panelEl.querySelector('#ets-animation');
        animEl.checked = config.animation;
        animEl.onchange = () => { config.animation = animEl.checked; saveConfig(); };

        const fsHideEl = panelEl.querySelector('#ets-autoHideFullscreen');
        const fsOnlyEl = panelEl.querySelector('#ets-fullscreenOnly');
        fsHideEl.checked = config.autoHideFullscreen;
        fsOnlyEl.checked = config.fullscreenOnly === true;

        // v6.6：两项互斥 —— 都开就等于窗口和全屏都不显示（永久隐身），勾一个自动关另一个
        fsHideEl.onchange = () => {
            config.autoHideFullscreen = fsHideEl.checked;
            if (config.autoHideFullscreen) {
                config.fullscreenOnly = false;
                fsOnlyEl.checked = false;
            }
            saveConfig();
            checkFullscreen();
        };
        fsOnlyEl.onchange = () => {
            config.fullscreenOnly = fsOnlyEl.checked;
            if (config.fullscreenOnly) {
                config.autoHideFullscreen = false;
                fsHideEl.checked = false;
            }
            saveConfig();
            checkFullscreen();
        };

        const touchEl = panelEl.querySelector('#ets-touchMode');
        touchEl.checked = config.touchMode;
        touchEl.onchange = () => { config.touchMode = touchEl.checked; saveConfig(); };

        const presetPc = panelEl.querySelector('#ets-preset-pc');
        if (presetPc) presetPc.onclick = () => applyPreset('pc');
        const presetMobile = panelEl.querySelector('#ets-preset-mobile');
        if (presetMobile) presetMobile.onclick = () => applyPreset('mobile');
        const presetMinimal = panelEl.querySelector('#ets-preset-minimal');
        if (presetMinimal) presetMinimal.onclick = () => applyPreset('minimal');
        // 任何滑杆/开关/下拉被手动改动，即视为自定义配置
        panelEl.addEventListener('input', markCustomPreset);
        panelEl.addEventListener('change', markCustomPreset);

        const uprightEl = panelEl.querySelector('#ets-uprightDigits');
        uprightEl.checked = config.uprightDigits !== false;
        uprightEl.onchange = () => { config.uprightDigits = uprightEl.checked; saveConfig(); applyTitleStyle(); };

        const restColsEl = panelEl.querySelector('#ets-centerRestCols');
        restColsEl.checked = config.centerRestCols !== false;
        restColsEl.onchange = () => {
            config.centerRestCols = restColsEl.checked;
            saveConfig();
            lastRenderedText = null; // 强制重排列盒，不能沿用上一次的 DOM 缓存
            updateTitle();
            applyTitleStyle();
        };

        const vdirEl = panelEl.querySelector('#ets-verticalDir');
        if (vdirEl) {
            vdirEl.value = config.verticalDir === 'rl' ? 'rl' : 'lr';
            vdirEl.onchange = () => { config.verticalDir = vdirEl.value === 'rl' ? 'rl' : 'lr'; saveConfig(); applyTitleStyle(); };
        }

        const compactEl = panelEl.querySelector('#ets-compactEp');
        if (compactEl) {
            compactEl.checked = config.compactEp !== false;
            compactEl.onchange = () => {
                config.compactEp = compactEl.checked;
                saveConfig();
                updateTitle();
                applyTitleStyle();
            };
        }

        // v11.9.0.4.2.80：副标题显示开关。关闭后当期小标题不再占副侧，
        // 只把日期/集数/期数/季数等编号后缀补到副标位置；横竖排同一套重排逻辑。
        const showSubEl = panelEl.querySelector('#ets-showSubtitle');
        if (showSubEl) {
            showSubEl.checked = config.showSubtitle !== false;
            showSubEl.onchange = () => {
                config.showSubtitle = showSubEl.checked;
                saveConfig();
                lastRenderedText = null;
                lastRenderedDomText = null;
                try { lastLayoutKey = ''; lastLayoutBase = ''; } catch (e) {}
                updateTitle();
                applyTitleStyle(true);
            };
        }

        const replayEl = panelEl.querySelector('#ets-replayAnim');
        replayEl.checked = config.replayOnEpisodeChange;
        replayEl.onchange = () => { config.replayOnEpisodeChange = replayEl.checked; saveConfig(); };

        const adaptEl = panelEl.querySelector('#ets-adaptive');
        adaptEl.checked = config.adaptiveFontSize;
        adaptEl.onchange = () => { config.adaptiveFontSize = adaptEl.checked; saveConfig(); applyTitleStyle(); };

        const fadeEl = panelEl.querySelector('#ets-immersiveFade');
        const fadeValEl = panelEl.querySelector('#ets-immersiveFade-val');
        fadeEl.oninput = () => {
            config.immersiveFade = parseInt(fadeEl.value, 10);
            fadeValEl.textContent = config.immersiveFade;
            saveConfig();
            applyTitleStyle();
        };

        // v11.6：「保存设置」按钮已移除（改动即时落盘），保留原逻辑给可能的外部调用
        function saveNow(showTip) {
            const ok = saveConfig();
            applyTitleStyle();
            applyAvatarStyle();
            updateTitle();
            if (showTip !== false) showToast(ok ? '设置已保存（重启浏览器后依然生效）' : '保存失败：浏览器或扩展拒绝写入存储');
            return ok;
        }

        // v6.0 设置头像
        const avUrlEl = panelEl.querySelector('#ets-avatarUrl');
        if (avUrlEl) {
            avUrlEl.onchange = () => {
                const v = sanitizeAvatarUrl(avUrlEl.value.trim());
                config.avatarUrl = v;
                avUrlEl.value = v;
                saveConfig();
                applyAvatarStyle();
                refreshAvatarPreview();
                showToast(v ? '头像地址已更新' : '已恢复内置头像');
            };
        }

        const floatEl = panelEl.querySelector('#ets-hideFloatSettings');
        if (floatEl) {
            // v6.8.19：勾选 = 隐藏；配置键沿用 showFloatingSettings，旧存档不用迁移
            floatEl.checked = config.showFloatingSettings === false;
            floatEl.onchange = () => {
                config.showFloatingSettings = !floatEl.checked;
                saveConfig();
                applyAvatarStyle();
                try {
                    var scb = document.querySelector('#ets-showFloatingSettings');
                    if (scb) scb.checked = !floatEl.checked;
                    PCP.refreshFab();
                } catch (e) {}
                try { showToast(config.showFloatingSettings ? '已显示页面悬浮设置' : '已隐藏页面悬浮设置，可用快捷键或油猴菜单打开设置'); } catch (e) {}
            };
        }
        const floatLockEl = panelEl.querySelector('#ets-floatLocked');
        if (floatLockEl) {
            floatLockEl.checked = config.floatingSettingsLocked !== false;
            floatLockEl.onchange = () => {
                config.floatingSettingsLocked = floatLockEl.checked;
                saveConfig();
                applyAvatarStyle();
                try { showToast(floatLockEl.checked ? '悬浮位置已锁定' : '已解锁，可拖动悬浮按钮'); } catch (e) {}
            };
        }
        const floatResetBtn = panelEl.querySelector('#ets-floatResetPos');
        if (floatResetBtn) {
            floatResetBtn.onclick = () => {
                try { rawSet(KV_GEAR_POS, ''); } catch (e) {}
                try { applyGearPosition(); } catch (e) {}
                try { showToast('已重置到右上角'); } catch (e) {}
            };
        }
        const avFsEl = panelEl.querySelector('#ets-avatarFsOnly');
        if (avFsEl) {
            avFsEl.checked = config.avatarFullscreenOnly !== false;
            avFsEl.onchange = () => {
                config.avatarFullscreenOnly = avFsEl.checked;
                saveConfig();
                applyAvatarStyle();
            };
        }

        const avFileEl = panelEl.querySelector('#ets-avatarFile');
        const avUploadBtn = panelEl.querySelector('#ets-avatarUpload');
        if (avUploadBtn && avFileEl) {
            avUploadBtn.onclick = () => avFileEl.click();
            avFileEl.onchange = (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                // dataURL 要进 localStorage，先压成 128×128 再存，避免大图撑爆配额
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const dataUrl = String(ev.target.result || '');
                    const img = new Image();
                    img.onload = () => {
                        try {
                            const size = 128;
                            const canvas = document.createElement('canvas');
                            canvas.width = size;
                            canvas.height = size;
                            const ctx = canvas.getContext('2d');
                            const s = Math.min(img.width, img.height) || size;
                            ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
                            config.avatarUrl = canvas.toDataURL('image/jpeg', 0.85);
                        } catch (err) {
                            config.avatarUrl = dataUrl; // canvas 不可用时退回原图 dataURL
                        }
                        saveConfig();
                        applyAvatarStyle();
                        if (panelEl) {
                            const u = panelEl.querySelector('#ets-avatarUrl');
                            if (u) u.value = config.avatarUrl;
                        }
                        refreshAvatarPreview();
                        showToast('头像已更新');
                    };
                    img.onerror = () => showToast('图片读取失败');
                    img.src = dataUrl;
                };
                reader.readAsDataURL(file);
                avFileEl.value = '';
            };
        }

        const avClearBtn = panelEl.querySelector('#ets-avatarClear');
        if (avClearBtn) {
            avClearBtn.onclick = () => {
                config.avatarUrl = '';
                saveConfig();
                applyAvatarStyle();
                if (avUrlEl) avUrlEl.value = '';
                refreshAvatarPreview();
                showToast('已恢复内置头像');
            };
        }

        refreshAvatarPreview();

        panelEl.querySelector('#ets-setToggleKey').onclick = () => {
            waitingForKey = 'toggle';
            panelEl.querySelector('#ets-hotkeyToggle').textContent = '按下组合键...';
        };
        panelEl.querySelector('#ets-setSettingsKey').onclick = () => {
            waitingForKey = 'settings';
            panelEl.querySelector('#ets-hotkeySettings').textContent = '按下组合键...';
        };

        // 导出当前站点：以油猴存储里的真实值为准（旧版直接写内存 config，没点保存时会落成默认值）
        panelEl.querySelector('#ets-export').onclick = () => {
            const siteKey = siteStoreKey(config.perSite);
            const data = {};
            data[siteKey] = rawGet(siteKey) || JSON.stringify(config);
            data[KV_GLOBAL] = rawGet(KV_GLOBAL) || JSON.stringify(pickGlobal(config));
            downloadJsonFile(backupEnvelope('site', data), backupFileName('site'));
        };

        const fileInput = panelEl.querySelector('#ets-fileInput');
        panelEl.querySelector('#ets-import').onclick = () => fileInput.click();
        fileInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const n = applyBackupTextAndReload(ev.target.result);
                    alert(xiTf('已导入 {0} 项配置，页面将刷新生效', [n]));
                    location.reload();
                } catch (err) {
                    alert(xiT('配置文件无效！'));
                }
            };
            reader.readAsText(file);
            fileInput.value = '';
        };

        // 全部配置 + 云存储（网盘同步文件夹）
        const cloudStatus = panelEl.querySelector('#ets-cloudStatus');
        const sayCloud = (msg) => { if (cloudStatus) cloudStatus.textContent = msg || ''; };
        const exportFullBtn = panelEl.querySelector('#ets-exportFull');
        if (exportFullBtn) {
            exportFullBtn.onclick = () => {
                const bundle = fullBackupBundle();
                const n = Object.keys(bundle.data || {}).length;
                downloadJsonFile(bundle, backupFileName('full'));
                sayCloud('已导出全部 ' + n + ' 项配置');
            };
        }
        const copyFullBtn = panelEl.querySelector('#ets-copyFull');
        if (copyFullBtn) {
            copyFullBtn.onclick = () => {
                const text = JSON.stringify(fullBackupBundle(), null, 2);
                const ok = copyTextFallback(text);
                sayCloud(ok ? ('已复制全部 JSON（' + text.length + ' 字符）') : '复制失败，请改用导出');
            };
        }
        const cloudSaveBtn = panelEl.querySelector('#ets-cloudSave');
        if (cloudSaveBtn) {
            cloudSaveBtn.onclick = () => {
                const bundle = fullBackupBundle();
                const n = Object.keys(bundle.data || {}).length;
                sayCloud('请在弹出框中选择网盘同步文件夹…');
                saveJsonToCloudFolder(backupFileName('full'), bundle).then(function (msg) {
                    sayCloud(msg + (n ? '（' + n + ' 项）' : ''));
                });
            };
        }
        const cloudOpenBtn = panelEl.querySelector('#ets-cloudOpen');
        if (cloudOpenBtn) {
            cloudOpenBtn.onclick = () => {
                sayCloud('请选择备份 JSON…');
                openJsonFromCloudFolder().then(function (text) {
                    try {
                        const n = applyBackupTextAndReload(text);
                        sayCloud('已导入 ' + n + ' 项，即将刷新…');
                        alert(xiTf('已导入 {0} 项配置，页面将刷新生效', [n]));
                        location.reload();
                    } catch (err) {
                        sayCloud('配置文件无效');
                        alert(xiT('配置文件无效！'));
                    }
                }).catch(function (e) {
                    if (e && String(e.message) === 'cancelled') sayCloud('已取消');
                    else sayCloud('打开失败');
                });
            };
        }

        panelEl.querySelector('#ets-reset').onclick = () => {
            if (confirm(xiT('确认重置为默认配置？'))) {
                config = Object.assign({}, DEFAULTS);
                saveConfig();
                location.reload();
            }
        };

        // 云存储（WebDAV）：地址 + 用户名 + 口令，上传 / 恢复都用整份「全部配置」包
        const syncUrlEl = panelEl.querySelector('#ets-syncUrl');
        const syncUserEl = panelEl.querySelector('#ets-syncUser');
        const syncPassEl = panelEl.querySelector('#ets-syncPass');
        const syncSaved = cloudReadCfg();
        if (syncUrlEl) syncUrlEl.value = syncSaved.url;
        if (syncUserEl) syncUserEl.value = syncSaved.user;
        if (syncPassEl) syncPassEl.value = syncSaved.pass;
        const syncFields = () => ({
            url: syncUrlEl ? syncUrlEl.value.trim() : '',
            user: syncUserEl ? syncUserEl.value.trim() : '',
            pass: syncPassEl ? syncPassEl.value : ''
        });
        const saveSyncCfg = () => {
            const f = syncFields();
            cloudWriteCfg(f.url, f.user, f.pass);
        };
        [syncUrlEl, syncUserEl, syncPassEl].forEach((inp) => {
            if (inp) inp.addEventListener('change', saveSyncCfg);
        });

        /* ---- 多套云端配置：配置 1/2/3 一键切换（各自独立保存，切换后写回主存储）---- */
        (function () {
          var K = 'ets_cloud_slots';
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
          var U = syncUrlEl, UN = syncUserEl, PW = syncPassEl;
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
            try { saveSyncCfg(); } catch (e) {}
            try { sayCloud('已切换到配置 ' + (to + 1) + (o.slots[to].url ? '' : '（这个槽还空着，填好地址会自动保存）')); } catch (e) {}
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
        const cloudUpBtn = panelEl.querySelector('#ets-cloudUp');
        if (cloudUpBtn) {
            cloudUpBtn.onclick = () => {
                saveSyncCfg();
                const f = syncFields();
                if (!/^https?:\/\//i.test(f.url)) { sayCloud('请先填写云存储地址'); return; }
                cloudUpBtn.disabled = true;
                sayCloud('正在上传…');
                cloudReq({ method: 'PUT', url: f.url, headers: cloudHeaders(f.user, f.pass), data: cloudPayload() }).then(function (r) {
                    cloudUpBtn.disabled = false;
                    if (r.ok) sayCloud('已上传 ' + new Date().toLocaleTimeString());
                    else sayCloud('上传失败：' + cloudFailText(r));
                });
            };
        }
        const cloudDownBtn = panelEl.querySelector('#ets-cloudDown');
        if (cloudDownBtn) {
            cloudDownBtn.onclick = () => {
                saveSyncCfg();
                const f = syncFields();
                if (!/^https?:\/\//i.test(f.url)) { sayCloud('请先填写云存储地址'); return; }
                cloudDownBtn.disabled = true;
                sayCloud('正在读取云端配置…');
                const bust = f.url + (f.url.indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now();
                cloudReq({ method: 'GET', url: bust, headers: cloudHeaders(f.user, f.pass) }).then(function (r) {
                    cloudDownBtn.disabled = false;
                    if (!r.ok) { sayCloud('读取失败：' + cloudFailText(r)); return; }
                    try {
                        const n = applyBackupTextAndReload(r.data);
                        sayCloud('已恢复 ' + n + ' 项，即将刷新…');
                        alert(xiTf('已导入 {0} 项配置，页面将刷新生效', [n]));
                        location.reload();
                    } catch (err) {
                        sayCloud('云端备份无效');
                    }
                });
            };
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
            const s = String(u || '').split('?')[0];
            const i = s.lastIndexOf('/');
            return i > 7 ? s.slice(0, i + 1) : '';
        }
        function cloudStatusWord(c) {
            if (c === 200 || c === 201 || c === 204 || c === 207 || c === 301 || c === 405) return 'ok';
            if (c === 401) return 'auth-fail';
            if (c === 403) return 'no-permission';
            if (c === 404) return 'missing';
            if (c === 409) return 'conflict';
            return '';
        }
        const cloudDiagBtn = panelEl.querySelector('#ets-cloudDiag');
        if (cloudDiagBtn) {
            cloudDiagBtn.onclick = () => {
                saveSyncCfg();
                const f = syncFields();
                const lines = [];
                let probe = '';
                if (cloudStatus) cloudStatus.style.whiteSpace = 'pre-line';
                const render = () => sayCloud(lines.join('\n'));
                const finish = (ok) => {
                    lines.push(ok ? '✓ 诊断通过，可以点「上传到云」' : '✗ 诊断未通过，先按上面第一条错误处理');
                    render();
                    cloudDiagBtn.disabled = false;
                    if (cloudUpBtn) cloudUpBtn.disabled = false;
                    if (cloudDownBtn) cloudDownBtn.disabled = false;
                };
                cloudDiagBtn.disabled = true;
                if (cloudUpBtn) cloudUpBtn.disabled = true;
                if (cloudDownBtn) cloudDownBtn.disabled = true;
                lines.push('诊断中…');
                const url = cloudEncUrl(f.url);
                const dir = cloudParentUrl(url);
                if (!/^https?:\/\//i.test(url)) { lines.push('① 地址要以 http:// 或 https:// 开头'); finish(false); return; }
                lines.push('① URL  ' + url);
                if (!dir) { lines.push('② 地址末尾看不到目录层级'); finish(false); return; }
                render();
                cloudReq({ method: 'PROPFIND', url: dir, headers: Object.assign({ Depth: '0' }, cloudHeaders(f.user, f.pass)) })
                    .then((r) => {
                        lines.push('② DIR  ' + dir + '  ' + (r.status || r.err) + ' ' + cloudStatusWord(r.status) + (r.data ? '  ' + cloudBrief(r.data) : ''));
                        render();
                        if (r.ok || r.status === 405) return true;
                        if (r.status === 400 || r.status === 404 || r.status === 409) {
                            return cloudReq({ method: 'MKCOL', url: dir, headers: cloudHeaders(f.user, f.pass) }).then((r2) => {
                                lines.push('② MKCOL  ' + (r2.status || r2.err) + ' ' + cloudStatusWord(r2.status));
                                render();
                                return true;   // 目录确认没成功也不阻断，交给 ③ PUT 定论
                            });
                        }
                        lines.push('② 目录探测不通（' + (r.err || '脚本管理器没放行这个请求') + '），不阻断，直接测写入');
                        render();
                        return true;   // 目录探测只作参考，能不能写由 ③ PUT 定论
                    })
                    .then((dirOk) => {
                        if (!dirOk) { finish(false); return null; }
                        probe = dir + '__diag-' + Date.now() + '.json';
                        return cloudReq({ method: 'PUT', url: probe, headers: cloudHeaders(f.user, f.pass), data: JSON.stringify({ app: 'diag', at: Date.now() }) })
                            .then((r) => {
                                lines.push('③ PUT  ' + probe.split('/').pop() + '  ' + (r.status || r.err) + ' ' + cloudStatusWord(r.status) + (r.data ? '  ' + cloudBrief(r.data) : ''));
                                render();
                                if (!r.ok) { finish(false); return null; }
                                return cloudReq({ method: 'GET', url: probe + '?t=' + Date.now(), headers: cloudHeaders(f.user, f.pass) }).then((r2) => {
                                    const same = r2.ok && String(r2.data || '').indexOf('"diag"') >= 0;
                                    lines.push('④ GET  ' + (r2.status || r2.err) + '  ' + (same ? 'match' : 'mismatch'));
                                    render();
                                    return cloudReq({ method: 'DELETE', url: probe, headers: cloudHeaders(f.user, f.pass) }).then((r3) => {
                                        lines.push('⑤ DEL  ' + (r3.status || r3.err) + ' ' + cloudStatusWord(r3.status));
                                        render();
                                        finish(same);
                                        return null;
                                    });
                                });
                            });
                    })
                    .catch((e) => { lines.push('× ' + (e && e.message)); finish(false); });
            };
        }
    }

    // 面板拖拽（鼠标 + 触摸）+ 位置记忆（同样走 GM 存储，避免被清理站点数据带走）
    function savePanelPos(x, y) {
        rawSet(KV_PANEL_POS, JSON.stringify({ x: Math.round(x), y: Math.round(y) }));
    }

    // 窗口可能比上次更小，恢复时夹回可视范围，避免面板被挪出屏外找不回来
    function applyPanelPos() {
        if (!panelEl) return;
        const vw = window.innerWidth || 360;
        const vh = window.innerHeight || 640;
        // 手机端不恢复桌面坐标，统一走 clamp 的居中贴边策略，避免「打开了但看不见」
        if (vw <= 480) {
            panelEl.style.left = '12px';
            panelEl.style.right = '12px';
            panelEl.style.top = '8px';
            return;
        }
        let pos = null;
        try { pos = JSON.parse(rawGet(KV_PANEL_POS) || 'null'); } catch (e) { return; }
        if (!pos || typeof pos.x !== 'number' || typeof pos.y !== 'number') return;
        panelEl.style.left = Math.max(4, Math.min(vw - 80, pos.x)) + 'px';
        panelEl.style.top = Math.max(4, Math.min(vh - 80, pos.y)) + 'px';
        panelEl.style.right = 'auto';
    }

    function enablePanelDrag() {
        const header = panelEl.querySelector('.ets-header');
        let dragging = false, sx, sy, ox, oy;
        let lastX = null, lastY = null;

        const start = (x, y) => {
            dragging = true;
            const rect = panelEl.getBoundingClientRect();
            sx = x; sy = y; ox = rect.left; oy = rect.top;
        };
        const move = (x, y) => {
            if (!dragging) return;
            lastX = ox + x - sx;
            lastY = oy + y - sy;
            panelEl.style.left = lastX + 'px';
            panelEl.style.top = lastY + 'px';
            panelEl.style.right = 'auto';
        };
        const end = () => {
            if (dragging && lastX !== null) savePanelPos(lastX, lastY);
            dragging = false;
        };

        header.addEventListener('mousedown', e => start(e.clientX, e.clientY));
        document.addEventListener('mousemove', e => move(e.clientX, e.clientY));
        document.addEventListener('mouseup', end);

        header.addEventListener('touchstart', e => {
            const t = e.touches[0];
            start(t.clientX, t.clientY);
        }, { passive: true });
        header.addEventListener('touchmove', e => {
            const t = e.touches[0];
            move(t.clientX, t.clientY);
        }, { passive: true });
        header.addEventListener('touchend', end);
    }

    // 快捷键捕获（捕获阶段；爱奇艺会在冒泡阶段吞键，必须 capture）
    const __etsOnKeydown = (e) => {
        if (e.key === 'Escape') {
            if (waitingForKey) { // Esc 取消录入，把文案还原成原快捷键
                const which = waitingForKey;
                const span = panelEl && panelEl.querySelector(which === 'toggle' ? '#ets-hotkeyToggle' : '#ets-hotkeySettings');
                if (span) span.textContent = which === 'toggle' ? config.hotkeyToggle : config.hotkeySettings;
                waitingForKey = null;
                return;
            }
            if (isPanelVisible()) setPanelVisible(false);
            return;
        }

        if (waitingForKey) {
            e.preventDefault();
            const parts = [];
            if (e.ctrlKey) parts.push('Ctrl');
            if (e.altKey) parts.push('Alt');
            if (e.shiftKey) parts.push('Shift');
            if (e.metaKey) parts.push('Meta');
            if (!['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) {
                parts.push(e.key.toUpperCase());
                const combo = parts.join('+');
                if (waitingForKey === 'toggle') {
                    config.hotkeyToggle = combo;
                    panelEl.querySelector('#ets-hotkeyToggle').textContent = combo;
                } else {
                    config.hotkeySettings = combo;
                    panelEl.querySelector('#ets-hotkeySettings').textContent = combo;
                }
                saveConfig();
                waitingForKey = null;
            }
            return;
        }

        const toggleParts = config.hotkeyToggle.split('+');
        const setParts = config.hotkeySettings.split('+');

        function matchCombo(parts) {
            if (!parts || !parts.length) return false;
            const needCtrl = parts.includes('Ctrl');
            const needAlt = parts.includes('Alt');
            const needShift = parts.includes('Shift');
            const needMeta = parts.includes('Meta');
            if (!!e.ctrlKey !== needCtrl || !!e.altKey !== needAlt ||
                !!e.shiftKey !== needShift || !!e.metaKey !== needMeta) return false;
            const keyPart = String(parts[parts.length - 1] || '').toUpperCase();
            if (!keyPart) return false;
            const code = String(e.code || '');
            // 爱奇艺等站按住 Alt 时 e.key 常被改成特殊字符，优先用 e.code（KeyJ / Digit1）
            if (/^Key[A-Z]$/i.test(code) && code.slice(3).toUpperCase() === keyPart) return true;
            if (/^Digit[0-9]$/.test(code) && code.slice(5) === keyPart) return true;
            if (/^Numpad[0-9]$/.test(code) && code.slice(6) === keyPart) return true;
            const ek = String(e.key || '');
            if (ek && ek.toUpperCase() === keyPart) return true;
            if (ek.length === 1 && ek.toUpperCase() === keyPart) return true;
            // 部分浏览器 Alt+J 给出 key='∆' 等，用 keyCode 兜底（J=74）
            try {
                const kc = e.keyCode || e.which || 0;
                if (kc >= 65 && kc <= 90 && String.fromCharCode(kc) === keyPart) return true;
                if (kc >= 48 && kc <= 57 && String.fromCharCode(kc) === keyPart) return true;
            } catch (err) {}
            return false;
        }

        if (matchCombo(toggleParts)) {
            e.preventDefault();
            try { e.stopPropagation(); e.stopImmediatePropagation(); } catch (err) {}
            config.enabled = !config.enabled;
            saveConfig();
            applyTitleStyle();
            return;
        }
        if (matchCombo(setParts)) {
            e.preventDefault();
            try { e.stopPropagation(); e.stopImmediatePropagation(); } catch (err) {}
            if (isPanelVisible()) setPanelVisible(false);
            else openSettingsPanel(true);
            return;
        }

        // v11.9.0.0.0：面板滚动 —— / 上移、* 下移（含数字小键盘 * 与 Shift+8 打出的 *），一次约 0.6 屏
        // 条件：面板打开、焦点不在输入控件、无 Ctrl/Meta/Alt、事件未被别处处理
        if (typeof isPanelVisible === 'function' && isPanelVisible() && !e.defaultPrevented) {
            const t = e.target;
            const typing = t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ''));
            if (!typing && !e.ctrlKey && !e.altKey && !e.metaKey) {
                const code = e.code || '';
                const key = e.key || '';
                // * = 上移；/ = 下移（数字小键盘优先，主键盘兼容）
                const isUp = code === 'NumpadMultiply' || key === '*' || key === 'Multiply';
                const isDown = code === 'NumpadDivide' || code === 'Slash' || key === '/' || key === 'Divide';
                if (isUp || isDown) {
                    const body = panelEl && panelEl.querySelector('.ets-body');
                    if (body) {
                        e.preventDefault();
                        e.stopPropagation();
                        const step = Math.max(60, Math.round((body.clientHeight || 240) * 0.6));
                        try {
                            if (typeof body.scrollBy === 'function') {
                                body.scrollBy({ top: (isUp ? -1 : 1) * step, left: 0, behavior: 'smooth' });
                            } else {
                                body.scrollTop += (isUp ? -1 : 1) * step;
                            }
                        } catch (err) {
                            body.scrollTop += (isUp ? -1 : 1) * step;
                        }
                    }
                }
            }
        }
    };
    document.addEventListener('keydown', __etsOnKeydown, true);
    try { window.addEventListener('keydown', __etsOnKeydown, true); } catch (e) {}

    // ============ 设置头像按钮（v6.0 取代齿轮） ============
    // 头像图片：用户填的 http(s) / data:image 地址优先，留空或非法时用内置 SVG 头像。
    const AVATAR_FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
        '<circle cx="32" cy="32" r="32" fill="#1a1a1a"/>' +
        '<text x="32" y="42" text-anchor="middle" font-size="34" font-weight="700" ' +
        'fill="#f0f0f0" font-family="system-ui,-apple-system,sans-serif">剧</text>' +
        '</svg>'
    );

    function sanitizeAvatarUrl(v) {
        const s = String(v || '').trim();
        if (!s) return '';
        if (/^https?:\/\//i.test(s) || /^data:image\//i.test(s) || /^blob:/i.test(s)) return s;
        return '';
    }

    function resolveAvatarSrc() {
        return sanitizeAvatarUrl(config.avatarUrl) || AVATAR_FALLBACK;
    }

    function refreshAvatarPreview() {
        if (!panelEl) return;
        const img = panelEl.querySelector('#ets-avatarPreview');
        if (img) img.src = resolveAvatarSrc();
    }


    const KV_GEAR_POS = 'ets.gearPos';

    function loadGearPos() {
        try {
            const pos = JSON.parse(rawGet(KV_GEAR_POS) || 'null');
            if (pos && typeof pos.x === 'number' && typeof pos.y === 'number') return pos;
        } catch (e) {}
        return null;
    }

    function saveGearPos(x, y) {
        rawSet(KV_GEAR_POS, JSON.stringify({ x: Math.round(x), y: Math.round(y) }));
    }

    function applyGearPosition() {
        if (!gearEl) return;
        const pos = loadGearPos();
        const vw = window.innerWidth || 360;
        const vh = window.innerHeight || 640;
        const size = 40;
        if (pos) {
            const left = Math.max(4, Math.min(vw - size - 4, pos.x));
            const top = Math.max(4, Math.min(vh - size - 4, pos.y));
            gearEl.style.left = left + 'px';
            gearEl.style.top = top + 'px';
            gearEl.style.right = 'auto';
            gearEl.style.bottom = 'auto';
        } else {
            gearEl.style.top = '12px';
            gearEl.style.right = '12px';
            gearEl.style.left = 'auto';
            gearEl.style.bottom = 'auto';
        }
        const locked = config.floatingSettingsLocked !== false;
        gearEl.style.cursor = locked ? 'pointer' : 'move';
        gearEl.title = locked
            ? '显示设置（已锁定位置，点击打开）'
            : '显示设置（可拖动；面板中可锁定位置）';
    }

    function enableGearDrag() {
        if (!gearEl || gearEl.dataset.etsDragBound === '1') return;
        gearEl.dataset.etsDragBound = '1';
        let dragging = false;
        let moved = false;
        let sx = 0, sy = 0, ox = 0, oy = 0;

        const onDown = (clientX, clientY) => {
            if (config.floatingSettingsLocked !== false) return false;
            if (config.showFloatingSettings === false) return false;
            dragging = true;
            moved = false;
            const rect = gearEl.getBoundingClientRect();
            sx = clientX;
            sy = clientY;
            ox = rect.left;
            oy = rect.top;
            gearEl.style.transition = 'none';
            return true;
        };
        const onMove = (clientX, clientY) => {
            if (!dragging) return;
            const dx = clientX - sx;
            const dy = clientY - sy;
            if (!moved && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) moved = true;
            if (!moved) return;
            const vw = window.innerWidth || 360;
            const vh = window.innerHeight || 640;
            const size = gearEl.offsetWidth || 40;
            let left = ox + dx;
            let top = oy + dy;
            left = Math.max(4, Math.min(vw - size - 4, left));
            top = Math.max(4, Math.min(vh - size - 4, top));
            gearEl.style.left = left + 'px';
            gearEl.style.top = top + 'px';
            gearEl.style.right = 'auto';
            gearEl.style.bottom = 'auto';
        };
        const onUp = () => {
            if (!dragging) return;
            dragging = false;
            gearEl.style.transition = 'transform 0.2s ease';
            if (moved) {
                const rect = gearEl.getBoundingClientRect();
                saveGearPos(rect.left, rect.top);
                try { showToast('悬浮位置已保存'); } catch (e) {}
            }
            // 若发生过拖动，短暂标记，避免 mouseup 后的 click 误开面板
            if (moved) {
                gearEl.dataset.etsJustDragged = '1';
                setTimeout(() => { if (gearEl) delete gearEl.dataset.etsJustDragged; }, 280);
            }
        };

        gearEl.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            if (onDown(e.clientX, e.clientY)) {
                e.preventDefault();
                e.stopPropagation();
            }
        }, true);
        document.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY), true);
        document.addEventListener('mouseup', onUp, true);

        gearEl.addEventListener('touchstart', (e) => {
            const t = e.touches[0];
            if (!t) return;
            if (onDown(t.clientX, t.clientY)) {
                // 不 preventDefault，避免影响滚动；真正拖动时在 touchmove 里处理
            }
        }, { passive: true, capture: true });
        document.addEventListener('touchmove', (e) => {
            if (!dragging) return;
            const t = e.touches[0];
            if (!t) return;
            onMove(t.clientX, t.clientY);
            if (moved && e.cancelable) e.preventDefault();
        }, { passive: false, capture: true });
        document.addEventListener('touchend', onUp, true);
        document.addEventListener('touchcancel', onUp, true);

        window.addEventListener('resize', () => {
            try { applyGearPosition(); } catch (e) {}
        });
    }

    // 头像按钮的显隐：默认只跟全屏；关掉“仅全屏显示”后常驻
    function applyAvatarStyle() {
        if (!gearEl) return;
        // v6.8.16：总开关关闭则完全隐藏悬浮按钮
        if (config.showFloatingSettings === false) {
            gearEl.style.display = 'none';
            return;
        }
        const show = config.avatarFullscreenOnly === false ? true : isFullscreen();
        gearEl.style.display = show ? 'flex' : 'none';
        const img = gearEl.querySelector('img');
        if (img) {
            const src = resolveAvatarSrc();
            if (img.getAttribute('src') !== src) img.src = src;
        }
        try { applyGearPosition(); } catch (e) {}
    }

    let toastTimer = null;
    function showToast(msg) {
        const host = getOverlayHost() || document.body;
        let el = document.getElementById('ets-toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'ets-toast';
        }
        if (el.parentElement !== host) host.appendChild(el);
        el.textContent = xiT(msg);
        el.classList.add('ets-toast-on');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('ets-toast-on'), 1400);
    }

    function createGearButton() {
        // 帧内不重复建悬浮齿轮，避免两层解析站出现两套控件；入口只留顶层那份
        if (isInPlayerFrame()) return;
        const btn = document.createElement('div');
        gearEl = btn;
        btn.id = 'episode-title-gear';
        btn.title = xiT('显示设置（点击打开）');
        btn.style.cssText = `
            position: fixed;
            top: 12px;
            right: 12px;
            width: 40px;
            height: 40px;
            background: rgba(0,0,0,0.45);
            border: 1px solid rgba(255,255,255,0.45);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            cursor: pointer;
            z-index: 2147483646;
            color: #fff;
            box-shadow: 0 2px 10px rgba(0,0,0,0.45);
            transition: transform 0.2s ease;
        `;
        const img = document.createElement('img');
        img.alt = '';
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;';
        btn.appendChild(img);
        btn.onmouseenter = () => btn.style.transform = 'scale(1.08)';
        btn.onmouseleave = () => btn.style.transform = 'scale(1)';
        const openPanel = (e) => {
            try { if (e) { e.preventDefault(); e.stopPropagation(); } } catch (err) {}
            // 刚拖完松手触发的 click 不打开面板
            if (gearEl && gearEl.dataset.etsJustDragged === '1') return;
            try {
                if (isPanelVisible()) setPanelVisible(false);
                else openSettingsPanel(true);
            } catch (err) {
                try { showToast('打开设置失败，请用油猴菜单或 Alt+J'); } catch (e2) {}
            }
        };
        btn.addEventListener('click', openPanel, true);
        btn.addEventListener('mousedown', (e) => { try { e.stopPropagation(); } catch (err) {} }, true);
        // 挂到 html，减少被 YouTube #player 容器裁剪的概率
        try {
            (document.documentElement || document.body).appendChild(btn);
        } catch (e) {
            document.body.appendChild(btn);
        }
        try { enableGearDrag(); } catch (e) {}
        applyAvatarStyle();
    }

    // ============ 标题触摸手势 ============
    function bindTitleTouch() {
        if (!config.touchMode) return;
        let startX = 0, startY = 0, startT = 0;

        document.addEventListener('touchstart', (e) => {
            const t = e.touches[0];
            startX = t.clientX;
            startY = t.clientY;
            startT = Date.now();
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            const t = e.changedTouches[0];
            const dx = t.clientX - startX;
            const dy = t.clientY - startY;
            const dt = Date.now() - startT;

            // 左侧边缘右滑：切换显示
            if (startX < 40 && dx > 60 && Math.abs(dy) < 40 && dt < 400) {
                config.enabled = !config.enabled;
                saveConfig();
                applyTitleStyle();
            }
        }, { passive: true });

        // 双击标题隐藏（pointer-events 统一由 applyTitleStyle 计算，避免被 cssText 覆盖）
        let lastTap = 0;
        titleEl.addEventListener('touchend', () => {
            const now = Date.now();
            if (now - lastTap < 300) {
                config.enabled = false;
                saveConfig();
                applyTitleStyle();
            }
            lastTap = now;
        });
    }

    // ============ 油猴菜单（手机端主入口） ============
    // 手机上快捷键不可用、头像默认仅全屏显示，用户常找不到设置入口。
    // 通过 Tampermonkey / Violentmonkey 的脚本菜单暴露常用操作。
    let menuIds = [];
    let menusRegisteredOnce = false;
    function refreshMenuCommands() {
        // 菜单管理器不支持注销时（部分版本/浏览器），二次调用会把条目翻倍 → 只注册一次
        if (typeof GM_unregisterMenuCommand !== 'function' && menusRegisteredOnce) return;
        menusRegisteredOnce = true;
        try {
            if (typeof GM_unregisterMenuCommand === 'function') {
                menuIds.forEach(id => { try { PCP.unreg(id); } catch (e) {} });
            }
        } catch (e) {}
        menuIds = [];
        if (typeof GM_registerMenuCommand !== 'function') return;

        const add = (label, fn) => {
            try {
                const id = PCP.reg(label, fn);
                if (id != null) menuIds.push(id);
            } catch (e) {}
        };

        add('📺 打开设置面板', () => {
            let ok = false;
            try { ok = openSettingsPanel(true); } catch (err) {
                try { showToast(xiTf('打开设置失败: {0}', [err && err.message ? err.message : err])); } catch (e) {}
                return;
            }
            try { showToast(ok ? '已打开设置' : '打开设置失败，请刷新页面重试'); } catch (e) {}
        });
        // 悬浮按钮显隐统一由 PCP.attachFab 动态菜单项管理（文案随当前状态切换），
        // 不再在此注册写死的「隐藏/显示」两项，避免菜单与面板勾选状态不一致。

        add(config.enabled ? '⏸ 关闭剧集显示' : '▶️ 开启剧集显示', () => {
            config.enabled = !config.enabled;
            saveConfig();
            applyTitleStyle();
            showToast(config.enabled ? '已开启显示' : '已关闭显示');
            refreshMenuCommands();
        });

        add('📱 应用手机预设', () => {
            if (typeof applyPreset === 'function') {
                applyPreset('mobile');
            } else {
                // 兜底：直接写入手机预设参数
                Object.assign(config, {
                    layout: 'vertical', offsetY: 44, fontSize: 26, fontWeight: 700,
                    bgOpacity: 0.35, adaptiveFontSize: true, immersiveFade: 10,
                    episodeFontSize: 0, columnGap: 4, preset: 'mobile',
                });
                saveConfig();
                applyTitleStyle();
                if (panelEl) createPanel();
            }
            showToast('已应用手机预设');
            refreshMenuCommands();
        });

        add(config.avatarFullscreenOnly !== false ? '👁 头像改为常驻显示' : '👁 头像仅全屏显示', () => {
            config.avatarFullscreenOnly = !(config.avatarFullscreenOnly !== false);
            saveConfig();
            applyAvatarStyle();
            showToast(config.avatarFullscreenOnly ? '头像仅全屏显示' : '头像常驻显示');
            refreshMenuCommands();
        });

        add(config.touchMode ? '✋ 关闭触摸手势' : '✋ 开启触摸手势', () => {
            config.touchMode = !config.touchMode;
            saveConfig();
            showToast(config.touchMode ? '触摸手势已开' : '触摸手势已关');
            refreshMenuCommands();
        });

        add('🔍 诊断：精简状态', () => {
            try {
                let fn = (typeof window !== 'undefined' && typeof window.__etsDiag === 'function') ? window.__etsDiag : null;
                if (!fn && typeof unsafeWindow !== 'undefined' && unsafeWindow && typeof unsafeWindow.__etsDiag === 'function') fn = unsafeWindow.__etsDiag;
                const d = (typeof fn === 'function') ? fn() : null;
                alert(JSON.stringify(d, null, 1));
            } catch (e) { alert('诊断失败: ' + String(e)); }
        });
        try { PCP.refreshFab(); } catch (e) {}
    }

    // ============ 初始化 ============
    // v11.8.5.3：只读诊断出口，控制台调用 __etsDebug() 回传配置与悬浮钮状态，便于定位「隐藏后刷新复现」
    // v11.8.5.4：补充显示层快照（参照框/宿主/标题几何与可见性），用于定位「全屏显示、非全屏不显示」
    try {
        const diagWin = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
        diagWin.__etsDebug = function () {
            try {
                let hostEl = null;
                try { hostEl = (typeof frameHostFor === 'function') ? frameHostFor() : null; } catch (e) {}
                let hostRect = null;
                try { if (hostEl) { const hr = hostEl.getBoundingClientRect(); hostRect = { left: Math.round(hr.left), top: Math.round(hr.top), width: Math.round(hr.width), height: Math.round(hr.height) }; } } catch (e) {}
                let hostMark = null;
                try { if (hostEl) hostMark = (hostEl.tagName || '') + '#' + (hostEl.id || '') + '.' + (typeof hostEl.className === 'string' ? hostEl.className : ''); } catch (e) {}
                let tRect = null;
                try { if (titleEl) { const tr = titleEl.getBoundingClientRect(); tRect = { left: Math.round(tr.left), top: Math.round(tr.top), width: Math.round(tr.width), height: Math.round(tr.height) }; } } catch (e) {}
                let tStyle = null;
                try { if (titleEl) { const cs = getComputedStyle(titleEl); tStyle = { display: cs.display, visibility: cs.visibility, opacity: cs.opacity, position: cs.position, top: cs.top, left: cs.left, zIndex: cs.zIndex, maxHeight: cs.maxHeight, overflow: cs.overflow, background: cs.background.slice(0,60), backgroundColor: cs.backgroundColor, backdropFilter: cs.backdropFilter, padding: cs.padding }; } } catch (e) {}
                let hostPos = null;
                try { if (hostEl) hostPos = getComputedStyle(hostEl).position; } catch (e) {}
                let vCount = 0, vids = [];
                try { const all = document.querySelectorAll('video'); vCount = all.length; for (const v of all) { const vr = v.getBoundingClientRect(); vids.push({ left: Math.round(vr.left), top: Math.round(vr.top), width: Math.round(vr.width), height: Math.round(vr.height), muted: v.muted, loop: v.loop, controls: v.controls }); } } catch (e) {}
                let fRect = null, fPos = null, fBlockers = null, fInline = null, fCount = 0;
                try { if (typeof boxFrame !== 'undefined' && boxFrame) { const fr = boxFrame.getBoundingClientRect(); fRect = { left: Math.round(fr.left), top: Math.round(fr.top), width: Math.round(fr.width), height: Math.round(fr.height) }; fPos = getComputedStyle(boxFrame).position; fInline = { attr: boxFrame.getAttribute('style'), left: boxFrame.style.left, top: boxFrame.style.top, width: boxFrame.style.width, height: boxFrame.style.height, cLeft: getComputedStyle(boxFrame).left, cTop: getComputedStyle(boxFrame).top, contain: boxFrame.style.contain, overflow: boxFrame.style.overflow }; fCount = document.querySelectorAll('#evt-box-frame').length; } } catch (e) {}
                // 扫描祖先链：transform/filter/perspective/backdrop-filter/contain/will-change 会让 fixed 脱离视口、相对该祖先定位
                try {
                    if (typeof boxFrame !== 'undefined' && boxFrame) {
                        fBlockers = [];
                        let cur = boxFrame.parentElement;
                        while (cur && cur !== document.documentElement) {
                            const cs = getComputedStyle(cur);
                            const bad = [];
                            if (cs.transform && cs.transform !== 'none') bad.push('transform=' + cs.transform.slice(0, 30));
                            if (cs.filter && cs.filter !== 'none') bad.push('filter=' + cs.filter.slice(0, 30));
                            if (cs.perspective && cs.perspective !== 'none') bad.push('perspective=' + cs.perspective);
                            if (cs.backdropFilter && cs.backdropFilter !== 'none') bad.push('backdropFilter=' + cs.backdropFilter.slice(0, 30));
                            if (cs.contain && cs.contain !== 'none') bad.push('contain=' + cs.contain);
                            if (cs.willChange && cs.willChange !== 'auto') bad.push('willChange=' + cs.willChange);
                            if (bad.length) fBlockers.push((cur.tagName || '') + '#' + (cur.id || '') + '.' + String(cur.className || '').slice(0, 40) + ' :: ' + bad.join(','));
                            cur = cur.parentElement;
                        }
                    }
                } catch (e) { fBlockers = ['err:' + String(e)]; }
                let tOff = null;
                try { if (titleEl && titleEl.offsetParent) { const o = titleEl.offsetParent; tOff = (o.tagName || '') + '#' + (o.id || '') + '.' + String(o.className || '').slice(0, 60); } } catch (e) {}
                let box = null;
                try { box = refBox(); box = { left: Math.round(box.left), top: Math.round(box.top), width: Math.round(box.width), height: Math.round(box.height), fs: box.fs }; } catch (e) {}
                return {
                    version: (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || '',
                    url: String(location.href || ''),
                    config: {
                        perSite: config.perSite,
                        enabled: config.enabled,
                        fullscreenOnly: config.fullscreenOnly,
                        autoHideFullscreen: config.autoHideFullscreen,
                        showFloatingSettings: config.showFloatingSettings,
                        floatingSettingsLocked: config.floatingSettingsLocked
                    },
                    globalRaw: rawGet(KV_GLOBAL),
                    siteRaw: rawGet(siteStoreKey(config.perSite)),
                    visible: isTitleVisibleNow(),
                    isFs: isFullscreen(),
                    overlayHasText: overlayHasText,
                    shortVideo: (typeof isShortVideoPage === 'function') ? (function(){ try { return isShortVideoPage(); } catch (e) { return 'err'; } })() : null,
                    shortVideoHit: (typeof shortVideoHit !== 'undefined') ? shortVideoHit : null,
                    hasPlayer: (typeof hasRealPlayer === 'function') ? (function(){ try { return hasRealPlayer(); } catch (e) { return 'err'; } })() : null,
                    cacheKey: (typeof detectCache !== 'undefined') ? detectCache.key : null,
                    cacheInfo: (typeof detectCache !== 'undefined') ? detectCache.info : null,
                    inBlocklist: (typeof __gtHostInBl === 'function') ? (function(){ try { return __gtHostInBl((location.hostname || '').toLowerCase().replace(/^www\./, '')); } catch (e) { return 'err'; } })() : null,
                    detect: (typeof detectState !== 'undefined') ? { title: detectState.title, episode: detectState.episode, subtitle: detectState.subtitle, source: detectState.source } : null,
                    detectHistory: (typeof detectHistory !== 'undefined') ? detectHistory.slice(-40) : null,
                    layout: (typeof layoutDbg !== 'undefined') ? { fs: layoutDbg.fs, vh: layoutDbg.vh, step: layoutDbg.step, perCol: layoutDbg.perCol, cells: layoutDbg.cells, cols: layoutDbg.cols, top: layoutDbg.top, fit: layoutDbg.fit, heights: layoutDbg.heights, colRects: layoutDbg.colRects, realStep: layoutDbg.realStep, need: layoutDbg.need } : null,
                    lastOverflow: lastOverflowSnap,
                    heads: (typeof lastHeadCands !== 'undefined') ? lastHeadCands.slice(0, 5).map((m, i) => ({ tag: m.tag, cls: m.cls, inPlayer: m.inPlayer, text: (typeof lastHeadTexts !== 'undefined' ? lastHeadTexts[i] : '') })) : null,
                    detailScan: (typeof lastDetailScan !== 'undefined') ? lastDetailScan.slice(0, 12) : null,
                    iframes: Array.from(document.querySelectorAll('iframe')).slice(0, 8).map((f) => {
                        let same = false;
                        try { same = !!(f.contentDocument || (f.contentWindow && f.contentWindow.document)); } catch (e) { same = false; }
                        return { src: (f.getAttribute('src') || '').slice(0, 50), sameOrigin: same };
                    }),
                    box: box,
                    host: { mark: hostMark, position: hostPos, rect: hostRect },
                    frame: (typeof boxFrame !== 'undefined' && boxFrame) ? { connected: boxFrame.isConnected, count: fCount, parent: boxFrame.parentElement ? (boxFrame.parentElement.tagName + '#' + boxFrame.parentElement.id) : null, position: fPos, rect: fRect, inline: fInline, blockers: fBlockers } : null,
                    title: titleEl ? { text: (titleEl.textContent || '').trim().slice(0, 60), connected: titleEl.isConnected, parent: titleEl.parentElement ? (titleEl.parentElement.tagName + '#' + titleEl.parentElement.id) : null, offsetParent: tOff, rect: tRect, style: tStyle } : null,
                    video: { count: vCount, items: vids },
                    gear: {
                        connected: !!(gearEl && gearEl.isConnected),
                        display: gearEl ? gearEl.style.display : null,
                        parent: gearEl && gearEl.parentElement ? (gearEl.parentElement.tagName + '#' + gearEl.parentElement.id + '.' + String(gearEl.parentElement.className || '').slice(0, 40)) : null,
                        bg: gearEl ? (getComputedStyle(gearEl).backgroundColor || '') : null
                    },
                    panel: (typeof panelEl !== 'undefined' && panelEl) ? {
                        connected: panelEl.isConnected,
                        visible: isPanelVisible(),
                        parent: panelEl.parentElement ? (panelEl.parentElement.tagName + '#' + panelEl.parentElement.id) : null,
                        bg: (getComputedStyle(panelEl).backgroundColor || ''),
                        bgImage: (getComputedStyle(panelEl).backgroundImage || '').slice(0, 40)
                    } : null,
                    timers: Object.keys(timerStats).map(function (n) {
                        var s = timerStats[n];
                        return { name: n, count: s.count, totalMs: s.totalMs, maxMs: s.maxMs, avgMs: s.count ? Math.round(s.totalMs / s.count * 10) / 10 : 0 };
                    }).sort(function (a, b) { return b.totalMs - a.totalMs; })
                };
            } catch (e) { return { error: String(e) }; }
        };
        try { window.__etsDebug = diagWin.__etsDebug; } catch (e) {}
        // 精简诊断：剔除 globalRaw/siteRaw 等超长配置串与中段调试快照，只保留识别结果、标题/齿轮/宿主状态，便于弹窗一眼定位全屏不显示问题
        try {
            diagWin.__etsDiag = function () {
                try {
                    const d = (typeof diagWin.__etsDebug === 'function') ? diagWin.__etsDebug() : null;
                    if (!d || d.error) return d;
                    const { globalRaw, siteRaw, layout, detailScan, timers, detectHistory, ...rest } = d;
                    return rest;
                } catch (e) { return { error: String(e) }; }
            };
            try { window.__etsDiag = diagWin.__etsDiag; } catch (e) {}
        } catch (e) {}
    } catch (e) {}

    function init() {
        if (config._needsSave) saveConfig(); // 写入一次性迁移结果

        // 面板/头像优先创建，避免标题识别异常导致设置入口永远出不来
        try { createPanel(); } catch (e) { try { console.warn('[ets] createPanel', e); } catch (e2) {} }
        try { createGearButton(); } catch (e) { try { console.warn('[ets] createGear', e); } catch (e2) {} }
        try { createTitleElement(); } catch (e) { try { console.warn('[ets] createTitle', e); } catch (e2) {} }
        try { installSpaNavHooks(); lastPageIdentity = pageIdentityKey(); lastSeenUrl = String(location.href || ''); } catch (e) {}
        boostDetect(5000);   // v6.8.73：首屏 5 秒内快速探测，稳定两拍再显示，不闪临时标题
        try { bindTitleTouch(); } catch (e) {}
        try { mountOverlays(); } catch (e) {}
        try { bridgeVideoFullscreen(); } catch (e) {}


    // ===== PC 华人直播大全屏：父页强写镜像；失败才 CSS 降级 =====
    (function huarenPcFsBoost() {
        try {
            if (!useIframeSafeMode() && !isHuarenHost() && !(typeof isInPlayerFrame === 'function' && isInPlayerFrame())) return;
        } catch (e) { return; }
        if (window.__etsHuarenPcBoost) return;
        window.__etsHuarenPcBoost = true;

        // 清掉历史版本留下的 CSS 伪全屏（iframe 被 fixed 铺满会干扰真正全屏）
        try {
            if (typeof clearCssFullscreenIframe === 'function') clearCssFullscreenIframe();
        } catch (e) {}
        try {
            document.querySelectorAll('iframe[data-ets-css-fs], iframe').forEach(function (ifr) {
                try {
                    if (ifr.getAttribute('data-ets-css-fs') === '1') {
                        ifr.removeAttribute('data-ets-css-fs');
                        ['position','inset','left','top','right','bottom','width','height','max-width','max-height','z-index','margin','border','background'].forEach(function (p) {
                            try { ifr.style.removeProperty(p); } catch (e) {}
                        });
                    }
                } catch (e) {}
            });
            document.documentElement.classList.remove('ets-huaren-css-fs');
            if (document.body) document.body.classList.remove('ets-huaren-css-fs');
        } catch (e) {}

        let __etsLastFs = false;

        function handleFs() {
            // 帧内：只在 needFrameLocalTitle 时绘制，否则隐藏（避免网页全屏双层）
            try { if (typeof paintFrameLocalTitle === 'function') paintFrameLocalTitle(); } catch (e) {}

            if (typeof isInPlayerFrame === 'function' && isInPlayerFrame()) {
                try { if (typeof paintFrameLocalTitle === 'function') paintFrameLocalTitle(); } catch (e) {}
                return;
            }

            let fsEl = null;
            try { fsEl = getNativeFullscreenElement(); } catch (e) {}
            const isIframeFs = !!(fsEl && String(fsEl.tagName || '').toUpperCase() === 'IFRAME');

            if (isIframeFs) {
                __etsLastFs = true;
                // 原生 iframe 大全屏：只保留帧内一层，藏父页剧名，不写镜像、不 CSS 降级叠第二层
                try {
                    if (titleEl) {
                        titleEl.style.setProperty('display', 'none', 'important');
                        titleEl.style.setProperty('opacity', '0', 'important');
                    }
                } catch (e) {}
                try { clearIframeTitleMirror(); } catch (e) {}
                // 立刻把剧名 + 全屏状态广播给帧（不等 1 秒周期），跨域两层帧靠这份缓存补画镜像
                try { broadcastTitleToFrames(detectState.title, detectState.episode, lastRenderedText || ''); } catch (e) {}
                try {
                    if (fsEl && fsEl.contentWindow) {
                        fsEl.contentWindow.postMessage({ type: 'ets-paint-frame-title' }, '*');
                    }
                } catch (e) {}
                // 兜底：若帧内脚本未跑，父页仍可注入一份镜像（仅此一层）
                setTimeout(function () {
                    try {
                        const stillFs = getNativeFullscreenElement();
                        if (!(stillFs && String(stillFs.tagName || '').toUpperCase() === 'IFRAME')) return;
                        let hasFrame = false;
                        try {
                            const idoc = stillFs.contentDocument;
                            if (idoc) {
                                const fl = idoc.querySelector('[data-ets-frame-local]');
                                if (fl && (fl.textContent || '').trim() &&
                                    (fl.style.display || '') !== 'none' &&
                                    getComputedStyle(fl).display !== 'none') {
                                    hasFrame = true;
                                }
                            }
                        } catch (e) {}
                        if (!hasFrame) {
                            try { syncTitleIntoFullscreenIframe(); } catch (e) {}
                        }
                    } catch (e) {}
                }, 200);
            } else {
                // 网页全屏 / 普通：只保留父页一层；清镜像并通知帧内隐藏
                try { clearIframeTitleMirror(); } catch (e) {}
                try { broadcastTitleToFrames(detectState.title, detectState.episode, lastRenderedText || ''); } catch (e) {}
                try {
                    document.querySelectorAll('iframe').forEach(function (ifr) {
                        try {
                            if (ifr.contentWindow) {
                                ifr.contentWindow.postMessage({ type: 'ets-hide-frame-title' }, '*');
                            }
                        } catch (e) {}
                    });
                } catch (e) {}
                // 顶层只留一个剧名节点
                try {
                    const all = document.querySelectorAll('#episode-vertical-title');
                    for (let i = 0; i < all.length; i++) {
                        if (titleEl && all[i] === titleEl) continue;
                        if (all[i].getAttribute('data-ets-iframe-mirror') || all[i].id === 'ets-fs-title-mirror') {
                            try { all[i].parentNode && all[i].parentNode.removeChild(all[i]); } catch (e) {}
                            continue;
                        }
                        // 多余副本隐藏
                        if (titleEl && all[i] !== titleEl) {
                            try {
                                all[i].style.setProperty('display', 'none', 'important');
                            } catch (e) {}
                        }
                    }
                    if (titleEl) {
                        titleEl.style.removeProperty('display');
                        titleEl.style.removeProperty('opacity');
                    }
                } catch (e) {}
                if (__etsLastFs) {
                    __etsLastFs = false;
                    try { applyTitleStyle(true); } catch (e) {}
                    try {
                        document.querySelectorAll('iframe').forEach(function (ifr) {
                            try {
                                const idoc = ifr.contentDocument;
                                if (!idoc) return;
                                idoc.querySelectorAll('[data-ets-hidden-dup]').forEach(function (n) {
                                    n.style.removeProperty('display');
                                    n.style.removeProperty('opacity');
                                    n.removeAttribute('data-ets-hidden-dup');
                                });
                            } catch (e) {}
                        });
                    } catch (e) {}
                }
            }
        }

        ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange'].forEach(function (ev) {
            document.addEventListener(ev, function () {
                if (window.__etsHandleFsBusy) return;
                handleFs();
                setTimeout(function () { try { handleFs(); } catch (e) {} }, 200);
            }, true);
        });

        document.addEventListener('click', function () {
            setTimeout(function () { try { handleFs(); } catch (e) {} }, 300);
        }, true);

        // 全屏期间持续刷新镜像（防止播放器重绘清掉节点）
        setInterval(timed('mirrorFsWatch', function () {
            try {
                if (__etsSyncingMirror) return;
                const fs = getNativeFullscreenElement();
                if (fs && String(fs.tagName || '').toUpperCase() === 'IFRAME') {
                    if (window.__etsHandleFsBusy) return;
                    window.__etsHandleFsBusy = true;
                    try { handleFs(); } catch (e) {}
                    window.__etsHandleFsBusy = false;
                }
            } catch (e) { window.__etsHandleFsBusy = false; }
        }), 1500);
    })();

    // 大全屏 iframe「设置」按钮 → 父页打开设置
    // 父页通知帧内：立刻重绘剧名（大全屏）
    if (!window.__etsPaintFrameMsg) {
        window.__etsPaintFrameMsg = true;
        window.addEventListener('message', function (ev) {
            try {
                const data = ev && ev.data;
                if (!data || typeof data !== 'object') return;
                // 下层帧主动请求重发：顶层用最新识别结果广播；中转壳帧把缓存广播再向下转发一层
                if (data.__etsTitleReq === '1') {
                    try {
                        if (typeof detectState !== 'undefined' && detectState.title) {
                            broadcastTitleToFrames(detectState.title, detectState.episode, lastRenderedText || '');
                        } else if (typeof __etsBroadcastCount !== 'undefined' && __etsBroadcastCount > 0) {
                            const b = __etsBroadcastTitle;
                            const rep = { __etsTitleMsg: 'v1', title: String(b.title || ''), episode: String(b.episode || ''), text: String(b.text || ''), fs: !!b.fs };
                            const frames = document.querySelectorAll('iframe');
                            for (let i = 0; i < frames.length; i++) {
                                try { frames[i].contentWindow.postMessage(rep, '*'); } catch (e) {}
                            }
                        }
                    } catch (e) {}
                    return;
                }
                // 顶层广播的剧名 + 全屏状态：缓存并转发给下一层帧，穿透两层嵌套到放 video 的那一层
                if (data.__etsTitleMsg === 'v1') {
                    __etsBroadcastTitle = {
                        title: String(data.title || ''),
                        episode: String(data.episode || ''),
                        text: String(data.text || ''),
                        fs: !!data.fs
                    };
                    __etsBroadcastCount++;
                    try {
                        const frames = document.querySelectorAll('iframe');
                        for (let i = 0; i < frames.length; i++) {
                            try { frames[i].contentWindow.postMessage(data, '*'); } catch (e) {}
                        }
                    } catch (e) {}
                    return;
                }
                if (!data.type) return;
                if (data.type === 'ets-hide-frame-title') {
                    if (typeof hideFrameLocalTitle === 'function') hideFrameLocalTitle();
                    return;
                }
                if (data.type === 'ets-paint-frame-title') {
                    if (typeof paintFrameLocalTitle === 'function') paintFrameLocalTitle();
                }
            } catch (e) {}
        });
    }

    if (!window.__etsFsSettingsMsg) {
        window.__etsFsSettingsMsg = true;
        window.addEventListener('message', function (ev) {
            try {
                const data = ev && ev.data;
                if (!data || data.type !== 'ets-open-episode-settings') return;
                try {
                    if (window.top !== window.self) return;
                } catch (e) {}

                const open = function () {
                    try {
                        if (typeof openSettingsPanel === 'function') openSettingsPanel(true);
                        else if (gearEl) gearEl.click();
                    } catch (e) {}
                };

                try {
                    const fs = getNativeFullscreenElement();
                    if (fs && String(fs.tagName || '').toUpperCase() === 'IFRAME') {
                        applyCssFullscreenIframe(fs);
                        __etsDemoting = true;
                        const exitFn = document.exitFullscreen || document.webkitExitFullscreen ||
                            document.mozCancelFullScreen || document.msExitFullscreen;
                        if (exitFn) {
                            try {
                                const p = exitFn.call(document);
                                if (p && p.catch) p.catch(function () {});
                            } catch (e) {}
                        }
                        setTimeout(function () {
                            try { applyCssFullscreenIframe(fs); } catch (e) {}
                            try { forceTitleOnTop(); } catch (e) {}
                            __etsDemoting = false;
                            open();
                        }, 120);
                        return;
                    }
                } catch (e) {}
                open();
            } catch (e) {}
        });
    }



        try { refreshMenuCommands(); } catch (e) {}

        if (isIqiyi()) watchIqiyiFullscreen();

        // 观察 head：SPA 可能整体替换 <title>，只盯旧节点会漏更新
        const observer = new MutationObserver(updateTitle);
        if (document.head) {
            observer.observe(document.head, { subtree: true, childList: true, characterData: true });
        }

        setInterval(timed('updateTitle', updateTitle), 2000);
        // 全屏 / 伪全屏兜底校准：事件丢失、播放器重建容器、iframe 抢焦点时都能自愈
        setInterval(timed('syncOverlay', () => syncOverlay(false)), 1000);
        if (!window.__etsFramePaintWatch) {
            window.__etsFramePaintWatch = setInterval(timed('framePaintWatch', function () {
                try {
                    if (typeof isInPlayerFrame === 'function' && isInPlayerFrame()) {
                        if (typeof paintFrameLocalTitle === 'function') paintFrameLocalTitle();
                    }
                } catch (e) {}
            }), 1000);
        }
        if (!window.__etsIframeMirrorWatch) {
            window.__etsIframeMirrorWatch = setInterval(timed('iframeMirrorWatch', () => {
                try { syncTitleIntoFullscreenIframe(); } catch (e) {}
            }), 1000);
        }
        // YouTube SPA 可能摘掉悬浮头像：每 2 秒补回
        if (!window.__etsGearWatch) {
            window.__etsGearWatch = setInterval(timed('gearWatch', () => {
                try {
                    if (config.showFloatingSettings === false) return;
                    if (!gearEl || !gearEl.isConnected) createGearButton();
                } catch (e) { /* ignore */ }
            }), 2000);
        }
    }

    // ============ 启动闸门：全站注入，但只在真的有视频的页面启用 ============
    // v6.0 改成 @match *://*/* 后，绝大多数页面没有任何播放器。
    // 先等 <video>（或已知站点的播放器容器）出现，再初始化整套 DOM，
    // 普通网页上不挂悬浮球、不跑定时器，避免影响无关页面。
    let started = false;
    let gateObserver = null;
    let gateTimer = null;

    // 元素是否「真的占据屏幕」：有尺寸、可见、且没有滚出可视区太远。
    // 首页/详情页常有一个隐藏的播放器壳子（display:none 或 0×0），只按选择器命中会误判。
    function isElemUsable(el, minW, minH) {
        if (!el) return false;
        try {
            if (el.getClientRects && el.getClientRects().length === 0) return false;
            const r = el.getBoundingClientRect();
            if (!r || r.width < minW || r.height < minH) return false;
            const cs = window.getComputedStyle ? getComputedStyle(el) : null;
            if (cs) {
                if (cs.display === 'none' || cs.visibility === 'hidden') return false;
                if (parseFloat(cs.opacity) === 0) return false;
            }
            return true;
        } catch (e) { return false; }
    }

    /* 还要够大：列表页/首页的悬停预览小视频、卡片封面视频都只有一两百像素，
       按「占视口 8% 以上」把它们挡掉，真正的播放器基本都在 15% 以上。 */
    function bigEnough(el, minW, minH) {
        if (!isElemUsable(el, minW, minH)) return false;
        try {
            const r = el.getBoundingClientRect();
            const vp = (window.innerWidth || 0) * (window.innerHeight || 0);
            if (!vp) return true;
            return (r.width * r.height) >= vp * 0.08;
        } catch (e) { return true; }
    }

    // 真正的播放器：可见的 video 且已经装载媒体，或够大的播放器容器
    const REAL_PLAYER_BOX_SEL = '.MacPlayer, #player-con, #playleft, .dplayer, .jwplayer, .artplayer, .art-video-player, .plyr, .video-js, #m-player, .player-box, .hl-player-wrap, .bpx-player-container, #bilibili-player, .txp_player, .h5player, .iqp-player, .mgtv-player, #movie_player, .xgplayer, .nplayer, .ckplayer, .prism-player, .vcp-player, .yzmplayer, .mui-player, .fluid_video_wrapper';

    function realPlayerInDoc(doc) {
        if (!doc) return false;
        const vids = doc.querySelectorAll('video');
        for (let i = 0; i < vids.length; i++) {
            const v = vids[i];
            if (v.muted && v.loop && !v.controls) continue;   // 背景 / 预览循环小片
            if (!bigEnough(v, 240, 120)) continue;
            if (v.currentSrc || v.getAttribute('src') || (v.duration > 0) || v.readyState > 0) return true;
        }
        const boxes = doc.querySelectorAll(REAL_PLAYER_BOX_SEL);
        for (let i = 0; i < boxes.length; i++) {
            if (bigEnough(boxes[i], 240, 120)) return true;
        }
        return false;
    }

    function hasRealPlayer() {
        try { if (realPlayerInDoc(document)) return true; } catch (e) {}
        // 同源播放器壳帧（如爱奇艺 javascript:void(0) 承载的播放器）：顶层探测不到时，
        // 进同源 iframe 再查一次；跨域帧读不到 contentDocument，自动跳过。
        try {
            const ifrs = document.querySelectorAll('iframe');
            for (let i = 0; i < ifrs.length; i++) {
                const idoc = getSameOriginIframeDoc(ifrs[i]);
                if (idoc && realPlayerInDoc(idoc)) return true;
            }
        } catch (e) {}
        return false;
    }

    function pageHasVideo() {
        return hasRealPlayer();
    }

    /* ---------- 在场守卫：首页 / 介绍页没有播放器时收起齿轮和剧名层 ---------- */

    function ensureNoPlayerStyle() {
        if (document.getElementById('ets-no-player-style')) return;
        const s = document.createElement('style');
        s.id = 'ets-no-player-style';
        s.textContent = 'html.ets-no-player #episode-title-gear,' +
            'html.ets-no-player #ets-fs-settings-gear,' +
            'html.ets-no-player #episode-vertical-title,' +
            'html.ets-no-player #evt-box-frame{display:none!important}';
        try { (document.head || document.documentElement).appendChild(s); } catch (e) {}
    }

    function setChromeVisible(v, closePanel) {
        try { document.documentElement.classList.toggle('ets-no-player', !v); } catch (e) {}
        if (!v && closePanel) {
            try { if (isPanelVisible() && setPanelVisible) setPanelVisible(false); } catch (e) {}
        }
    }

    let presenceTimer = null;
    let presenceMiss = 0;
    let presenceChromeOn = true;
    let presenceHadPlayer = false;

    function installPresenceGuard() {
        ensureNoPlayerStyle();
        if (presenceTimer) return;
        // 全屏里 video 一定在，不重复判；切走页面（SPA 回首页）后两拍内收起 UI。
        presenceTimer = setInterval(timed('presenceTimer', function () {
            if (document.fullscreenElement) { presenceMiss = 0; return; }
            if (hasRealPlayer()) {
                presenceMiss = 0;
                presenceHadPlayer = true;
                if (!presenceChromeOn) { presenceChromeOn = true; setChromeVisible(true, false); }
                return;
            }
            presenceMiss++;
            if (presenceMiss >= 2 && presenceChromeOn) {
                presenceChromeOn = false;
                // 从播放页跳走时顺手收起面板；在无播放器页面用菜单手动打开的则保留，别抢用户的操作
                setChromeVisible(false, presenceHadPlayer);
                presenceHadPlayer = false;
            }
        }), 1500);
    }

    function start() {
        if (started) return;
        if (window.top !== window.self && !looksLikePlayerFrame() && !isPlayerShellFrame()) return;
        started = true;
        if (gateObserver) { try { gateObserver.disconnect(); } catch (e) {} gateObserver = null; }
        if (gateTimer) { clearInterval(gateTimer); gateTimer = null; }

        // 纯中转壳 / 跨域帧：读不到父页、也没有自己的画面，只挂消息桥接（监听+向下转发）
        // + 周期帧内镜像补画；不跑整套 init 自建标题，避免空壳上反复建节点、与镜像互相覆盖成两份。
        const crossOriginFrame = isInPlayerFrame() && !parentDocAccessible();
        if (isPureShellFrame() || crossOriginFrame) {
            try { installTitleBridge(); } catch (e) {}
            try {
                requestTitleBroadcast();
                paintFrameLocalTitle();
                let reqRounds = 0;
                if (!window.__etsMirrorTimer) {
                    window.__etsMirrorTimer = setInterval(function () {
                        try {
                            paintFrameLocalTitle();
                            if (++reqRounds % 4 === 0) requestTitleBroadcast();
                        } catch (e) {}
                    }, 1500);
                }
            } catch (e) {}
            return;
        }
        init();
        try { installPresenceGuard(); } catch (e) {}
    }

    function watchForVideo() {
        // 播放器 iframe 里没有剧名信息，且会重复注入；只有播放器帧 / 中转壳帧才在帧内工作
        if (window.top !== window.self && !looksLikePlayerFrame() && !isPlayerShellFrame()) return;
        if (pageHasVideo() || isPlayerShellFrame()) { start(); return; }

        let queued = false;
        const gateStartAt = Date.now();
        try {
            gateObserver = new MutationObserver(() => {
                if (queued || started) return;
                queued = true;
                setTimeout(() => {
                    queued = false;
                    if (!started && (pageHasVideo() || isPlayerShellFrame())) start();
                }, 800);
            });
            gateObserver.observe(document.documentElement, { childList: true, subtree: true });
        } catch (e) {}

        // 兜底轮询：SPA 换页、视频晚注入、observer 漏报时也能等到。
        // 90 秒还没出现视频（多半是普通网页），卸掉 observer、轮询降到 5 秒，
        // 全站注入也不至于给无关页面持续增加负担。
        gateTimer = setInterval(() => {
            if (started) return;
            if (Date.now() - gateStartAt > 90000) {
                if (gateObserver) {
                    try { gateObserver.disconnect(); } catch (e) {}
                    gateObserver = null;
                }
                clearInterval(gateTimer);
                gateTimer = setInterval(() => {
                    if (!started && (pageHasVideo() || isPlayerShellFrame())) start();
                }, 5000);
                return;
            }
            if (pageHasVideo() || isPlayerShellFrame()) start();
        }, 1500);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', watchForVideo);
    } else {
        watchForVideo();
    }

    // 脚本一加载就挂油猴菜单（不必等 video），方便手机端随时打开设置
    try { refreshMenuCommands(); } catch (e) {}
})();

/* ===== 备份 / 导入（导出全部设置、剪贴板、文件、OneDrive 文件夹同步） =====
   自带一套 Shadow DOM 小面板，不改动脚本原有面板；只在电脑版出现，入口是油猴菜单。
   导出：把本脚本存储里命中的键值打包成 JSON（含白/黑名单），可下载、可复制。
   导入：按「同名键以文件为准」合并，只接受符合前缀的键，不会写入陌生数据。 */
(function () {
  'use strict';

  const APP = "video-episode-info";
  const TITLE = "剧集信息";
  const PREFIXES = ["ets."];
  const SCAN = ["ets."];            // 没有 GM_listValues 时，按这些前缀扫 localStorage 镜像
  const EXTRA = ["gt_hosts_bl"];
  const LS_PREFIX = "episode_title_kv_";   // 原脚本在 localStorage 里的镜像前缀（无镜像则为空串）

  function matchKey(k) {
    if (!k || typeof k !== 'string') return false;
    if (EXTRA.indexOf(k) !== -1) return true;
    for (let i = 0; i < PREFIXES.length; i++) {
      if (k.indexOf(PREFIXES[i]) === 0) return true;
    }
    return false;
  }

  function lsKey(k) { return LS_PREFIX ? LS_PREFIX + k : k; }

  /* 导入白名单：前缀匹配；「全量导出」型脚本（PREFIXES 里有空串）只认已存在的键或符合扫描前缀的键，
     避免一份陌生 JSON 把不相干的 GM 键写进来。 */
  function importable(k) {
    if (EXTRA.indexOf(k) !== -1) return true;
    if (PREFIXES.indexOf('') !== -1) {
      if (readKey(k) !== null) return true;
      for (let i = 0; i < SCAN.length; i++) {
        if (SCAN[i] && k.indexOf(SCAN[i]) === 0) return true;
      }
      return false;
    }
    return matchKey(k);
  }

  function readKey(k) {
    let v = null;
    try { v = GM_getValue(k, null); } catch (e) { v = null; }
    if (v === null || v === undefined) {
      try { v = localStorage.getItem(lsKey(k)); } catch (e) { v = null; }
    }
    return (v === null || v === undefined) ? null : v;
  }

  function writeKey(k, v) {
    try { GM_setValue(k, v); } catch (e) {}
    try {
      localStorage.setItem(lsKey(k), typeof v === 'string' ? v : JSON.stringify(v));
    } catch (e) {}
  }

  function allKeys() {
    let keys = [];
    try { if (typeof GM_listValues === 'function') keys = GM_listValues() || []; } catch (e) { keys = []; }
    if (!keys.length) {
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const raw = localStorage.key(i);
          if (!raw) continue;
          let k = raw;
          if (LS_PREFIX) {
            if (raw.indexOf(LS_PREFIX) !== 0) continue;
            k = raw.slice(LS_PREFIX.length);
          }
          for (let j = 0; j < SCAN.length; j++) {
            if (SCAN[j] && k.indexOf(SCAN[j]) === 0) { keys.push(k); break; }
          }
        }
      } catch (e) {}
    }
    const out = [];
    (keys || []).forEach(function (k) {
      if (matchKey(k) && out.indexOf(k) === -1) out.push(k);
    });
    EXTRA.forEach(function (k) {
      if (out.indexOf(k) === -1 && readKey(k) !== null) out.push(k);
    });
    return out.sort();
  }

  function collect() {
    const data = {};
    allKeys().forEach(function (k) {
      const v = readKey(k);
      if (v === null) return;
      data[k] = v;
    });
    return {
      app: APP,
      schema: 1,
      exportedAt: new Date().toISOString(),
      platform: 'pc',
      data: data
    };
  }

  function stamp() {
    const d = new Date();
    const p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }

  /* 写文件：优先系统保存框（可选中 OneDrive 同步目录），不支持时退回普通下载 */
  function saveJson(name, text) {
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
          resolve('已下载（可手动移到网盘同步目录）');
        } catch (e) { resolve('导出失败：' + e.message); }
      };
      let picker = null;
      try { picker = window.showSaveFilePicker; } catch (e) { picker = null; }
      if (typeof picker !== 'function') { fallback(); return; }
      try {
        picker({
          suggestedName: name,
          types: [{ description: 'JSON 备份', accept: { 'application/json': ['.json'] } }]
        }).then(function (h) {
          return h.createWritable().then(function (w) {
            return w.write(blob).then(function () { return w.close(); });
          });
        }).then(function () { resolve('已保存到所选文件夹'); })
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

  function merge(obj) {
    const res = { added: 0, replaced: 0, same: 0, skipped: 0, keys: 0, err: '' };
    if (!obj || typeof obj !== 'object') { res.err = '不是有效的 JSON 对象'; return res; }
    if (obj.app && obj.app !== APP) { res.err = '这份备份来自「' + obj.app + '」，不是本脚本的'; return res; }
    const data = (obj.data && typeof obj.data === 'object') ? obj.data : null;
    if (!data) { res.err = '备份里没有 data 字段'; return res; }
    Object.keys(data).forEach(function (k) {
      if (!importable(k)) { res.skipped++; return; }
      const v = data[k];
      const old = readKey(k);
      if (old === null) { writeKey(k, v); res.added++; }
      else if (String(old) !== String(v)) { writeKey(k, v); res.replaced++; }
      else res.same++;
      res.keys++;
    });
    return res;
  }

  /* ---------- 面板 ---------- */

  const HOST_ID = 'sg-backup-host-' + APP;

  function open() {
    let host = document.getElementById(HOST_ID);
    if (host) { host.remove(); return; }
    host = document.createElement('div');
    host.id = HOST_ID;
    host.style.cssText = 'all:initial;position:fixed;z-index:2147483647;right:18px;bottom:18px;';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = [
      '<style>',
      ':host{all:initial}',
      '.m{width:332px;max-width:92vw;border-radius:14px;overflow:hidden;color:#e6ecff;',
      'background:linear-gradient(180deg,#151d31,#0c1222);border:1px solid rgba(120,180,255,.26);',
      'box-shadow:0 18px 48px rgba(0,0,0,.5);font:12px/1.5 system-ui,-apple-system,"Microsoft YaHei",sans-serif}',
      '.h{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;',
      'background:linear-gradient(140deg,rgba(34,211,238,.16),rgba(167,139,250,.16));',
      'border-bottom:1px solid rgba(120,180,255,.18);font-weight:700;font-size:12.5px}',
      '.x{cursor:pointer;padding:0 4px;color:#9fb0cc;font-size:15px;line-height:1}',
      '.b{padding:10px 12px 12px}',
      '.tip{color:#8fa1c0;font-size:11px;line-height:1.6;margin-bottom:8px}',
      '.row{display:flex;gap:6px;margin-bottom:7px}',
      'button{flex:1;padding:7px 8px;border-radius:9px;cursor:pointer;font:600 11.5px/1.2 system-ui,sans-serif;',
      'border:1px solid rgba(140,180,255,.26);background:transparent;color:#a9bade}',
      'button.p{background:linear-gradient(140deg,#22d3ee,#a78bfa);color:#06121f;border:0}',
      'button:hover{filter:brightness(1.1)}',
      'textarea{width:100%;box-sizing:border-box;min-height:74px;resize:vertical;border-radius:9px;',
      'border:1px solid rgba(140,180,255,.24);background:rgba(4,10,22,.7);color:#e6ecff;padding:7px 9px;',
      'font:11px/1.5 ui-monospace,Consolas,monospace;outline:none}',
      '.st{margin-top:6px;font-size:11px;color:#86efac;min-height:15px;word-break:break-all}',
      '</style>',
      '<div class="m"><div class="h"><span>' + TITLE + ' · 备份 / 云存储</span><span class="x">×</span></div>',
      '<div class="b">',
      '<div class="tip">导出全部设置（含白/黑名单）为 JSON。云存储：在保存框里选 OneDrive / Google Drive / 坚果云等同步文件夹，客户端会自动上传；换机后用「从网盘导入」选同一文件即可。</div>',
      '<div class="row"><button class="p" data-a="exp">导出到文件…</button><button data-a="cpy">复制 JSON</button></div>',
      '<div class="row"><button data-a="one">保存到网盘文件夹…</button><button data-a="open">从网盘导入…</button></div>',
      '<textarea placeholder="粘贴备份 JSON 后点导入"></textarea>',
      '<div class="row"><button data-a="imp">导入粘贴内容</button></div>',
      '<div class="st"></div>',
      '</div></div>'
    ].join('');

    const st = root.querySelector('.st');
    const ta = root.querySelector('textarea');
    const say = function (msg) { st.textContent = msg; };

    root.querySelector('.x').addEventListener('click', function () { host.remove(); });

    root.addEventListener('click', function (ev) {
      const btn = ev.target.closest ? ev.target.closest('button[data-a]') : null;
      if (!btn) return;
      const act = btn.getAttribute('data-a');

      if (act === 'exp' || act === 'one') {
        const bundle = collect();
        const n = Object.keys(bundle.data).length;
        const name = APP + '-' + stamp() + '.json';
        if (act === 'one') say('在弹出的保存框里选网盘同步文件夹，客户端会自动上传');
        saveJson(name, JSON.stringify(bundle, null, 2)).then(function (how) {
          say(how + '：' + n + ' 项设置');
        });
        return;
      }

      if (act === 'open') {
        say('请选择备份 JSON…');
        openFromCloud().then(function (text) {
          let obj = null;
          try { obj = JSON.parse(text); } catch (e) { say('JSON 解析失败：' + e.message); return; }
          const r = merge(obj);
          if (r.err) { say(r.err); return; }
          say('导入完成：新增 ' + r.added + ' / 覆盖 ' + r.replaced + ' / 相同 ' + r.same +
            (r.skipped ? ' / 忽略 ' + r.skipped + ' 个无关键' : '') + '，刷新页面后生效');
        }).catch(function (e) {
          if (e && e.message === 'cancelled') say('已取消');
          else say('打开失败');
        });
        return;
      }

      if (act === 'cpy') {
        const text = JSON.stringify(collect(), null, 2);
        say(copyText(text) ? '已复制 ' + Object.keys(collect().data).length + ' 项设置（' + text.length + ' 字符）' : '复制失败，请改用导出');
        return;
      }

      if (act === 'imp') {
        const text = (ta.value || '').trim();
        if (!text) { say('先粘贴 JSON'); return; }
        let obj = null;
        try { obj = JSON.parse(text); } catch (e) { say('JSON 解析失败：' + e.message); return; }
        const r = merge(obj);
        if (r.err) { say(r.err); return; }
        say('导入完成：新增 ' + r.added + ' / 覆盖 ' + r.replaced + ' / 相同 ' + r.same +
          (r.skipped ? ' / 忽略 ' + r.skipped + ' 个无关键' : '') + '，刷新页面后生效');
        ta.value = '';
      }
    });

    (document.body || document.documentElement).appendChild(host);
  }

  function openFromCloud() {
    return new Promise(function (resolve, reject) {
      let opener = null;
      try { opener = window.showOpenFilePicker; } catch (e) { opener = null; }
      if (typeof opener === 'function') {
        opener.call(window, {
          multiple: false,
          types: [{ description: 'JSON 备份', accept: { 'application/json': ['.json'] } }]
        }).then(function (handles) {
          const h = handles && handles[0];
          if (!h) { reject(new Error('cancelled')); return; }
          return h.getFile().then(function (f) { return f.text(); });
        }).then(function (text) { resolve(text); })
          .catch(function (e) {
            if (e && e.name === 'AbortError') reject(new Error('cancelled'));
            else reject(e || new Error('open failed'));
          });
        return;
      }
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = '.json,application/json';
      inp.style.display = 'none';
      inp.onchange = function () {
        const f = inp.files && inp.files[0];
        inp.remove();
        if (!f) { reject(new Error('cancelled')); return; }
        const reader = new FileReader();
        reader.onload = function () { resolve(String(reader.result || '')); };
        reader.onerror = function () { reject(new Error('read failed')); };
        reader.readAsText(f);
      };
      (document.body || document.documentElement).appendChild(inp);
      inp.click();
    });
  }

  try {
    PCP.reg('💾 ' + TITLE + '：备份 / 云存储', open);
  } catch (e) {}
})();
