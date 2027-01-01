// ==UserScript==
// @name         📱 视频剧集信息显示（手机版）
// @name:zh-CN   📱 视频剧集信息显示（手机版）
// @name:en      📱 Video Episode Info (Mobile)
// @name:fr      📱 Infos série et épisode (version mobile)
// @version      12.9.1.5.8
// @description  视频页浮层显示剧名+集数（支持竖排/横排），主题美化、字号列数、快捷键、全屏适配、按站记忆；详见 @changelog
// @description:en  Mobile build: the same floating title/episode layer tuned for touch screens, with themes, font size and column count, fullscreen support and per-site memory.
// @description:fr  Version mobile : la même superposition titre/épisode, adaptée aux écrans tactiles, avec thèmes, taille de police, nombre de colonnes, adaptation au plein écran et mémorisation par site.
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-31 12.9.1.5.8 开启滚动时完整显示剧名+集数+副标题（不因轮换被滤掉）
// @changelog   2026-12-31 12.9.1.5.7 识别【营销】剧名24；集数进入轮换，避免只剩主标题
// @changelog   2026-12-31 12.9.1.5.6 滚动去重影：单份正文循环，竖排不再复制第二列
// @changelog   2026-12-31 12.9.1.5.5 滚动：开开关即单列自上而下循环，周期固定10秒，不限列数/字数
// @changelog   2026-12-31 12.9.1.5.4 专修手机 YouTube 切页：优先 document.title / 移动端标题节点
// @changelog   2026-12-31 12.9.1.5.3 放宽切页封锁：只拦旧标题全文，新标题尽快显示避免一直空白
// @changelog   2026-12-31 12.9.1.5.2 切页后旧标题封锁直到真正换片；禁止中途误清 stale
// @changelog   2026-12-31 12.9.1.5.1 彻底修 SPA 切页：finish 必清缓存、换页期优先 DOM 标题、等 h1 变了再显示
// @changelog   2026-12-28 12.9.1.1.0 移动端补上副标题：同侧分列显示（不拆到对侧）；设置面板在 desktop-video-mobile-fit 缩放/吸顶后自动反缩放并抬高可点区域，修复面板缩小、按钮点不到

// @author       Jackson Smith
// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
// @license      MIT
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230f172a%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231e293b%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22a%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2338bdf8%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23818cf8%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url%28%23g%29%22/%3E%3Crect%20x%3D%224%22%20y%3D%224%22%20width%3D%2256%22%20height%3D%2256%22%20rx%3D%2212%22%20fill%3D%22none%22%20stroke%3D%22url%28%23a%29%22%20stroke-width%3D%222.5%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2240%22%20text-anchor%3D%22middle%22%20font-size%3D%2230%22%20font-weight%3D%22800%22%20fill%3D%22%23f8fafc%22%20font-family%3D%22system-ui%2Csans-serif%22%3E%E5%89%A7%3C/text%3E%3Crect%20x%3D%2240%22%20y%3D%2210%22%20width%3D%2214%22%20height%3D%2210%22%20rx%3D%223%22%20fill%3D%22%2338bdf8%22/%3E%3Ctext%20x%3D%2247%22%20y%3D%2218%22%20text-anchor%3D%22middle%22%20font-size%3D%228%22%20font-weight%3D%22700%22%20fill%3D%22%230f172a%22%20font-family%3D%22system-ui%2Csans-serif%22%3EEP%3C/text%3E%3C/svg%3E
// @match        *://*/*
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @connect      dav.jianguoyun.com
// @connect      jianguoyun.com
// @connect      *
// @run-at       document-body
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-episode-info/video-episode-info-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-episode-info/video-episode-info-mobile.user.js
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

/* ===== 移动端工具面板（MP v2）：只做路由，不再自带窗口 =====
   规则：
   - 标签含「名单 / 白名单 / 黑名单」的项照旧注册到真实插件菜单（脚本必要项，必须独立可点）；
   - 其余 MP.reg 项不占插件菜单，统一进脚本自身面板底部的「🧰 工具」区（挂载点由 MP.attach 的 mount 提供）；
   - 真实菜单固定两项：「🧰 面板：开启」「🧰 面板：关闭」，直接开/关脚本自己的面板（不再多套一层）；
   - 登记了 MP.attachFab 时，菜单再多一项悬浮按钮显隐开关，文案随状态变化（🙈 显示中 / 👁 已隐藏），真隐藏为 display:none 由脚本自身实现。
   面板行直接复用原来菜单项的同一函数，脚本业务逻辑一行不动。 */
function __mkMPanel(key, titleText) {
  var entries = [];      // 全部登记项
  var tools = [];        // 需要进面板「工具」区的项
  var surf = [];         // 已挂载过的容器（容器重建后靠 open() 时的 mount 回调补挂）
  var seq = 0;
  var ad = null;         // 面板适配器 {open, close, isOpen, mount}
  var fab = null;        // 悬浮按钮适配器 {label, isHidden, setHidden}
  var ids = {};          // 固定菜单项 id

  var realReg = (typeof GM_registerMenuCommand === 'function') ? GM_registerMenuCommand : null;
  var realUnreg = (typeof GM_unregisterMenuCommand === 'function') ? GM_unregisterMenuCommand : null;

  function isMenuBound(label) { return /名单|白名单|黑名单/.test(String(label)); }
  function later(fn) {
    try { Promise.resolve().then(fn).catch(function (e) { try { console.warn('[MP]', e); } catch (_) {} }); } catch (e) {}
  }

  /* ---------- 工具区 ---------- */
  function buildBox() {
    var box = document.createElement('div');
    box.className = 'mp-tools';
    box.style.cssText = 'margin:14px 0 4px;padding-top:10px;border-top:1px dashed rgba(127,127,127,.45);'
      + 'font:13px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;';
    var hd = document.createElement('div');
    hd.textContent = '🧰 工具';
    hd.style.cssText = 'font-size:12px;opacity:.7;margin:0 0 8px 2px;';
    box.appendChild(hd);
    tools.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = t.label;
      b.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:0 0 6px;padding:11px 12px;min-height:42px;'
        + 'text-align:left;font:inherit;color:inherit;background:rgba(127,127,127,.12);border:1px solid rgba(127,127,127,.4);'
        + 'border-radius:9px;cursor:pointer;-webkit-tap-highlight-color:transparent;';
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (/设置|面板|配置/.test(String(t.label)) && ad && ad.close) { try { ad.close(); } catch (_) {} }
        later(t.fn);
      });
      box.appendChild(b);
    });
    return box;
  }

  function mount(el) {
    if (!el || !tools.length) return;
    if (el.__mpTools && el.__mpTools.parentNode === el) return;
    var box = buildBox();
    el.appendChild(box);
    el.__mpTools = box;
    if (surf.indexOf(el) < 0) surf.push(el);
  }

  function remountAll() {
    surf.forEach(function (el) {
      if (!el || !el.isConnected) return;
      var old = el.__mpTools;
      if (old && old.parentNode) old.parentNode.removeChild(old);
      el.__mpTools = null;
      mount(el);
    });
  }

  /* ---------- 面板开关（委派给脚本自己的面板） ---------- */
  function isOn() {
    if (!ad) return false;
    try { return !!(ad.isOpen && ad.isOpen()); } catch (e) { return false; }
  }
  function open() {
    if (!ad) return;
    try { if (ad.open) ad.open(); } catch (e) { try { console.warn('[MP]', e); } catch (_) {} }
    var finder = ad.mount;
    if (finder) {
      [0, 80, 240, 600, 1200].forEach(function (d) {
        setTimeout(function () { try { mount(finder()); } catch (e) {} }, d);
      });
    }
    setTimeout(refresh, 300);
  }
  function close() {
    if (!ad) return;
    try { if (ad.close) ad.close(); } catch (e) {}
    setTimeout(refresh, 300);
  }
  function toggle() { if (isOn()) close(); else open(); }

  function attach(a) { ad = a || {}; refresh(); }
  function attachFab(o) {
    fab = o || null;
    refresh();
    // 部分脚本的悬浮按钮是异步建出来的（或页面加载后才出现），过一会儿按真实状态校正一次菜单文案
    [80, 600, 2000].forEach(function (d) { setTimeout(refresh, d); });
  }

  function fabHidden() {
    if (!fab) return false;
    try { return !!fab.isHidden(); } catch (e) { return false; }
  }
  function toggleFab() {
    if (!fab) return;
    var h = !fabHidden();
    try { fab.setHidden(h); } catch (e) {}
    setTimeout(refresh, 60);
    refresh();
  }

  /* ---------- 菜单 ---------- */
  function setItem(name, label, fn) {
    if (!realReg) return;
    if (ids[name] !== undefined && ids[name] !== null && realUnreg) { try { realUnreg(ids[name]); } catch (e) {} }
    var id = null;
    try { id = realReg(label, fn); } catch (e) { try { id = realReg(label, fn, ''); } catch (e2) {} }
    ids[name] = id;
  }

  var panelMenuReady = false;
  function refresh() {
    if (!realReg) return;
    if (!panelMenuReady) {
      panelMenuReady = true;
      setItem('open', '🧰 面板：开启', open);
      setItem('close', '🧰 面板：关闭', close);
    }
    if (fab) {
      var h = fabHidden();
      setItem('fab', (h ? '👁 ' : '🙈 ') + (fab.label || '悬浮按钮') + (h ? '：已隐藏（点击显示）' : '：显示中（点击隐藏）'), toggleFab);
    }
  }

  /* ---------- 登记 ---------- */
  function reg(label, fn) {
    var item = { id: 'mp' + (++seq), label: String(label), fn: fn };
    if (isMenuBound(label)) {
      item.realId = null;
      if (realReg) {
        try { item.realId = realReg(item.label, fn); }
        catch (e) { try { item.realId = realReg(item.label, fn, ''); } catch (e2) {} }
      }
    } else {
      tools.push(item);
      if (surf.length) remountAll();
    }
    entries.push(item);
    return item.id;
  }

  function unreg(id) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].id !== id) continue;
      var e = entries[i];
      if (e.realId !== null && e.realId !== undefined && realUnreg) { try { realUnreg(e.realId); } catch (_) {} }
      var ti = tools.indexOf(e);
      if (ti >= 0) tools.splice(ti, 1);
      entries.splice(i, 1);
      if (ti >= 0 && surf.length) remountAll();
      return true;
    }
    return false;
  }

  refresh();

  return {
    reg: reg, unreg: unreg,
    open: open, close: close, toggle: toggle, isOn: isOn,
    attach: attach, attachFab: attachFab, mount: mount,
    refreshFab: refresh,
    list: function () { return entries.slice(); },
    tools: function () { return tools.slice(); },
    title: titleText || '面板',
    hasMenu: !!realReg
  };
}

var MP = __mkMPanel('vepinfo', '剧集信息面板');

/*
 * ============================================================================
 * v10.2.16 通盘优化：iframe 播放器帧改通用识别（路径/播放器容器/尺寸，不再只认 huaren·szctv·/Player/，
 *          广告小帧不跑）；油猴菜单不再重复注册；白名单读取缓存 + 名单归一化（大小写/www/端口/路径）。
 * v10.2.15 白名单支持导入导出（txt/json，每行一个域名，与字幕脚本互通）、多行粘贴添加。
 * v10.2.14 设置面板新增「视频站白名单（自定义）」：门户/社交/电商等默认不启动的站点，
 *          填域名（或一键「加入当前站点」）即强制启用，子域自动包含；被挡页面只留一个
 *          油猴菜单「把当前站点加入视频站白名单」，不再整页空跑。
 * 站点适配总则（v10.2.10 整理）
 * ----------------------------------------------------------------------------
 * 通用站点走默认逻辑就够；一旦出现「叠字 / 全屏无字 / 位置跑到播放器外 / 一直闪 /
 * 全屏转不了横屏」，按下面五条顺序排查，命中哪条就补哪条，不要一次改多处。
 *
 * 一、画面归属：画面在哪个文档里，就由哪个文档画字
 *     父页永远是「正本」——哪怕 video 在 iframe 里，父页标题铺在最上层照样能看。
 *     帧内只在「全屏真的落在本帧文档里」时才自绘，并且文字沿用父页的。
 *     相关：frameYieldsToParent() / parentShouldYieldToFrame()
 *     反例：曾让父页「让位」给 iframe，结果两边都不画，全屏直接空白。
 *
 * 二、全屏镜像按需注入
 *     只有原生全屏真的落在播放器 iframe 上（父页整页不渲染）才往帧里塞镜像；
 *     容器全屏 / 网页全屏一律不注入，否则会多出一层贴在左上角的竖排 ghost 字。
 *     相关：syncTitleIntoFullscreenIframe()
 *
 * 三、帧内不自建、不自猜标题
 *     帧内别拿自己的 document.title（通常是「视频播放器」）或 h1 猜剧名，
 *     一律沿用父页识别结果；父页没认出来就不画，宁可空着也别凭空造一层。
 *     相关：adoptParentTitleText() / createTitleElement()
 *
 * 四、节点唯一 + 节点自愈
 *     同一文档只留一份标题节点；清理重复时脚本自己那份永不删。
 *     站点重渲染把节点摘掉时只做「静默重挂」，不重算样式、不重放入场动画——重绘才是闪的根源。
 *     相关：sweepFrameTitleNodes() / ensureTitleNodeAlive()
 *
 * 五、不拦站点原生全屏行为
 *     会自己管全屏与转屏的站（如 bilibili.tv）放行 requestFullscreen / webkitEnterFullscreen。
 *     为叠字把全屏改到容器上，浏览器就不再自动转横屏，表现为卡竖屏。
 *     另外别做「自动位移校正」——它会把原本正常的位置带偏。
 *     相关：bridgeVideoFullscreen()
 *
 * ----------------------------------------------------------------------------
 * 分站结果（实测通过）
 *   huaren.live  播放器 iframe + 原生全屏落在 iframe 上。
 *                页面态父页画；全屏态父页隐藏、帧内镜像；网页全屏不注入。
 *                普通 / 网页全屏 / iframe 原生全屏三态均只有一份字，坐标一致不漂。
 *   szctv.net    （数字潮）播放器 iframe，全屏发生在 iframe 内部的 div 上。
 *                页面态父页画、帧内让位；全屏态父页不渲染，帧内用父页文字自绘。
 *                另治两处：帧内 2 秒镜像清扫会误删自己那份（闪）；节点被重渲染摘掉（无字）。
 *   bilibili.tv  脚本接管全屏导致无法转横屏 → 放行全屏请求，交回站点自己处理。
 *
 * 新增站点时的顺序：先确认画面在哪个文档（定画字方）→ 再看全屏落在哪个元素
 * （定要不要注入镜像）→ 最后看是否需要放弃接管（会改方向的站一律不拦）。
 * 三步都不命中就走原有逻辑，别叠加任何「自动纠偏」。
 *
 * ----------------------------------------------------------------------------
 * 上面五条已内置成自动兜底，不需要手动开关：
 *   compatWatch() 每 1.5 秒检查本页是否「认到了字却看不见 / 出现两份」，连续 3 次
 *   不正常（且出字超过 4 秒）就 enableCompat() 按站把兼容方式记下来并立刻 repairOverlay()，
 *   下次进同一个站直接生效。设置面板「诊断」里会显示「兼容兜底：已启用/未启用」。
 *   iframe 类播放器（huaren.live、szctv.net 这种）走的就是这条路，普通站点不受影响。
 * ============================================================================
 */


(function () {
    'use strict';

    // ===== 自定义视频站白名单（v10.2.14）：门户/社交/电商默认不启动，面板里加过的域名强制启用 =====
    const KV_HOSTS_WL = 'ets.hosts.wl';
    const WL_LS_PREFIX = 'episode_title_kv_';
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
    function hostInCustomList(host) {
        const h = normalizeHostEntry(host);
        if (!h) return false;
        const list = customHostsList();
        for (let i = 0; i < list.length; i++) {
            const e = list[i];
            if (h === e || h.endsWith('.' + e)) return true;
        }
        return false;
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
        const dropAll = () => { while (ids.length) { try { MP.unreg(ids.pop()); } catch (e) {} } };
        const sync = (force) => {
            const st = state();
            const key = (st.inWl ? 'wl' : '-') + '|' + (st.inBl ? 'bl' : '-');
            if (!force && key === shown) return;
            shown = key;
            dropAll();
            try {
                ids.push(MP.reg('名单：一键加入白名单（本站）' + (st.inWl ? ' ✅' : ' ❌'), () => {
                    const h = here();
                    if (!h) return;
                    __gtBlDrop(h);                              // 互斥：先移出黑名单
                    try { if (wlAdd) wlAdd(h); } catch (e) {}
                    sync(true);
                    try { alert('已加入白名单：' + h + '\n（同时移出黑名单）刷新页面后生效'); } catch (e) {}
                }));
            } catch (e) {}
            try {
                ids.push(MP.reg('名单：一键加入黑名单（本站）' + (st.inBl ? ' ✅' : ' ❌'), () => {
                    const h = here();
                    if (!h) return;
                    __gtBlWrite(__gtBlRead().concat([h]));
                    try { if (wlDrop) wlDrop(h); } catch (e) {}  // 互斥：移出白名单
                    sync(true);
                    try { alert('已加入黑名单：' + h + '\n（同时移出白名单）刷新页面后生效'); } catch (e) {}
                }));
            } catch (e) {}
            try {
                ids.push(MP.reg('名单：本站移出白名单/黑名单', () => {
                    const h = here();
                    if (!h) return;
                    const cur = state();
                    if (!cur.inWl && !cur.inBl) { try { alert('本站不在任何名单里：' + h); } catch (e) {} return; }
                    if (cur.inBl) __gtBlDrop(h);
                    if (cur.inWl) { try { if (wlDrop) wlDrop(h); } catch (e) {} }
                    sync(true);
                    try { alert('已移出名单：' + h + '\n刷新页面后生效'); } catch (e) {}
                }));
            } catch (e) {}
        };
        sync(true);
        try { setInterval(() => sync(false), 1500); } catch (e) {}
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
            const isVideoHost = /(^|\.)(youtube\.com|youtu\.be|bilibili\.com|b23\.tv|iqiyi\.com|iq\.com|youku\.com|v\.qq\.com|qq\.com|mgtv\.com|fun\.tv|sohu\.com|le\.com|pptv\.com|zhiliangguan\.com|netflix\.com|disney(plus)?\.com|hulu\.com|primevideo\.com|tv\.apple\.com|pluto\.tv|tubitv\.com|tubi\.tv|therokuchannel\.roku\.com|max\.com|hbomax\.com|twitch\.tv|niconico\.jp|nicovideo\.jp|vimeo\.com|dailymotion\.com|iyf\.tv|kubb\.tv|ondemandchina\.com|trvod\.|szctv\.|wetv\.vip|weverse\.io|spotify\.com|huaren\.live|vs630\.com|guotaijiu\.shop|olevod\.com|nbyy\.cc|duboku\.tv|duboku\.online|duboku\.info|duboku\.net|duboku\.io|dnvod\.org|7xi\.tv|pangzisp\.hi\.cn|chinachuo\.com|laodifang\.tv)$/i.test(host)
                || /(^|\.)(youtube|bilibili|iqiyi|youku|netflix|disney|hulu|twitch|trvod|vs630|olevod|nbyy|duboku|dnvod|7xi|laodifang|chinachuo)\./i.test(host);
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

    // ============ 炫彩渐变字（v10.0.1） ============
    // 文字本身画成多色渐变：渐变层铺满标题盒、用 background-clip:text 只染字形，
    // 药丸底作为第二层按 border-box 裁切 —— 两层写在同一个 background 里，互不抢位。
    const RAINBOW_PALETTES = {
        // 色停更密、跨色更完整；首尾同色保证流动无缝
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
    const RAINBOW_PERIOD = 7200; // 色停更多，略放慢流动以免闪

    function rainbowPalette() {
        return RAINBOW_PALETTES[config.rainbowStyle] || RAINBOW_PALETTES.rainbow;
    }

    // 竖排走 180°（自上而下），横排走 90°（自左而右）
    function rainbowGradientCss(isVertical) {
        const p = rainbowPalette();
        const n = Math.max(2, p.stops.length);
        const stops = p.stops.map((c, i) => `${c} ${Math.round((i / (n - 1)) * 100)}%`).join(', ');
        return `linear-gradient(${isVertical ? '180deg' : '90deg'}, ${stops})`;
    }

    // 一段完整 background 声明：渐变层在上（裁到文字），药丸层在下（裁到盒子）。
    // 药丸可能是渐变（霓虹/赛博朋克这类主题）也可能是纯色（默认/极简），分开处理。
    function rainbowBackgroundCss(isVertical, pillStyle) {
        const grad = rainbowGradientCss(isVertical);
        const size = isVertical ? '100% 300%' : '300% 100%';
        // 纯色药丸也包成一层渐变：background-clip 对 background-color 同样生效，
        // 只把颜色写在 background-color 上会被裁进字芯，药丸底就丢了。
        const pill = /gradient\(/i.test(pillStyle) ? pillStyle : `linear-gradient(${pillStyle}, ${pillStyle})`;
        return `background-image: ${grad}, ${pill};
            background-repeat: no-repeat, no-repeat;
            background-size: ${size}, 100% 100%;
            background-position: 0% 0%, 0% 0%;
            background-clip: text, border-box;
            -webkit-background-clip: text, border-box;`;
    }

    // 让渐变缓慢流动：只改 background-position，不重写整段样式
    let rainbowTimer = null;
    function tickRainbow() {
        if (!config.rainbowText || !titleEl) return;
        const phase = (Date.now() % RAINBOW_PERIOD) / RAINBOW_PERIOD;
        const p = (phase * 100).toFixed(1) + '%';
        const isVert = /^vertical/.test(String(titleEl.style.writingMode || ''));
        const pos = isVert ? `0% ${p}, 0% 0%` : `${p} 0%, 0% 0%`;
        // 双列模式下背景在各列上，需同步滚动渐变；单列仍刷外层
        const cols = titleEl.querySelectorAll('.evt-col');
        if (cols && cols.length) {
            for (let i = 0; i < cols.length; i++) {
                try { cols[i].style.setProperty('background-position', pos, 'important'); } catch (e) {}
            }
        } else {
            titleEl.style.setProperty('background-position', pos, 'important');
            // 滚动内层也要同步炫彩位移，否则滚动时渐变「卡住」像没滚
            try {
                const inns = titleEl.querySelectorAll('.evt-scroll-inner, .evt-title, .evt-scroll-inner .evt-title');
                for (let i = 0; i < inns.length; i++) {
                    try { inns[i].style.setProperty('background-position', pos, 'important'); } catch (e) {}
                }
            } catch (e) {}
        }
    }
    function ensureRainbowTicker() {
        if (rainbowTimer) return;
        rainbowTimer = setInterval(tickRainbow, 120);
    }
    function stopRainbowTicker() {
        if (!rainbowTimer) return;
        clearInterval(rainbowTimer);
        rainbowTimer = null;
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
                    // 与外层同口径：渐变字 + 药丸底叠在同一元素
                    const css = rainbowBackgroundCss(isVertical, bgStyle);
                    // css 是多行声明，拆开写入
                    css.split(';').forEach(function (decl) {
                        const t = decl.trim();
                        if (!t) return;
                        const idx = t.indexOf(':');
                        if (idx < 0) return;
                        const prop = t.slice(0, idx).trim();
                        const val = t.slice(idx + 1).trim();
                        if (prop) c.style.setProperty(prop, val, 'important');
                    });
                    c.style.setProperty('color', 'transparent', 'important');
                    c.style.setProperty('-webkit-text-fill-color', 'transparent', 'important');
                    c.style.setProperty('text-shadow', 'none', 'important');
                    c.style.setProperty('filter', 'drop-shadow(0 2px 4px rgba(0,0,0,0.75))', 'important');
                } else {
                    c.style.setProperty('background', bgStyle, 'important');
                    c.style.setProperty('background-image', 'none', 'important');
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
        fontSizeWindow: 40, // v12.1.0.0.0：页面模式（非全屏）专用字号；0 = 跟随 fontSize
        fontWeight: 900,
        color: '#ffffff',
        bgOpacity: 0,
        displayMode: 'both',
        showSubtitle: true, // 移动端：识别并显示副标题，与剧名同侧分列（不拆到对侧）
        // v12.9.1.2.0：剧名与副标题/集数轮换显示
        rotateDisplay: true,  // 开启后剧名与（副标题/集数）每隔 rotateInterval 秒切换显示
        rotateInterval: 30,   // 轮换间隔（秒）
        // v12.9.1.3.0：副标题/集数/期数等过长时，单列从上到下滚动，不再硬折多列挤爆屏幕
        scrollLongTitle: true,

        // v6.7：侧边默认只显示「剧名+数字集数」（红日第一集 → 红日1），单列显示；关闭后回到两列旧样式。
        compactEp: true,
        customText: '',
        customTextEnabled: false, // v10.1.7：只有本次升级后自己填的文字才算数
        offsetY: 50, // 竖排垂直位置 %（0–100）
        offsetYPx: 0, // 竖排垂直像素偏移，正数下移、负数上移
        offsetYHoriz: 50, // 横排垂直位置 %；与竖排独立
        offsetYPxHoriz: 0, // 横排垂直像素偏移；与竖排独立
        offsetXPx: 0, // 水平像素偏移，正数右移、负数左移；竖排/横排共用
        // v12.6.11：页面模式始终用窗口档；全屏用全局档
        windowPos: true,
        offsetYWindow: 50,  // 非全屏竖排垂直位置 %：0%=贴顶，100%=贴底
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
        hotkeySettings: 'Alt+S',
        perSite: false,
        preset: '', // '' = 未套用预设；手动调整后变 'custom'
        uprightDigits: true, // 竖排：true=全部直立；false=仅纯符号可 mixed，文字/数字仍直立
        sliderLocks: {}, // 设置面板滑杆锁定（防误触）
        verticalDir: 'lr', // 竖排换列方向：lr=从左到右(vertical-lr)，rl=从右到左(vertical-rl)；横排忽略
        episodeFontSize: 0, // 集数字号(px)，0 = 自动取剧名的 70%
        columnGap: 4, // 两列之间的额外间距(px)。竖排下 line-height 即列宽，用它拉开列间距
        // v6.8.0：列数模式。auto=按可用高度自动折列（旧行为）；1/2/3=固定列数，超长剧名按列数均分
        columns: 'auto',
        // v6.8.55：竖排多列时，首列垂直居中，其余列（含集数列）靠列底对齐、与首列末字平行；false=全部沿用旧的顶对齐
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

        // 一次性迁移：老版本（<=4.0）把 autoHideFullscreen 默认存成了 true，
        // 这些用户的 localStorage 里已经写死了 true，光改 DEFAULTS 是无效的。
        // 只迁移一次，迁移后用户手动勾选的“全屏自动隐藏”仍会被尊重。
        if (!merged.fsVisibleMigrated) {
            merged.autoHideFullscreen = false;
            merged.fsVisibleMigrated = true;
            merged._needsSave = true;
        }
        // v12.8.0.2.0：横排垂直位置独立档 —— 旧存档从竖排档复制，避免升级后横排跳位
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
        // v6.8.15：全站默认常驻设置头像（一次性迁移；用户之后可在面板改回「仅全屏」）
        try {
            if (!merged.avatarFsMigratedAll) {
                merged.avatarFullscreenOnly = false;
                merged.avatarFsMigratedAll = true;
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

    // ============ 云存储（WebDAV 直传，v12.8.0.2.46）============
    // 与「多引擎搜索」同一套做法：只认一个支持 PUT/GET 的地址（坚果云 WebDAV 的文件链接等），
    // 用户名 / 口令走 Basic 认证；三个值单独存一个键，口令只留本机、不写进备份文件。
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
            if (typeof GM_xmlhttpRequest !== 'function') { resolve({ ok: false, err: tr('cloudNoXhr') }); return; }
            try {
                GM_xmlhttpRequest({
                    method: opts.method || 'GET',
                    url: opts.url,
                    headers: opts.headers || {},
                    data: opts.data,
                    timeout: 20000,
                    onload: function (r) { resolve({ ok: r.status >= 200 && r.status < 300, status: r.status, data: r.responseText || '' }); },
                    onerror: function () { resolve({ ok: false, err: tr('cloudNetErr') }); },
                    ontimeout: function () { resolve({ ok: false, err: tr('cloudTimeout') }); }
                });
            } catch (e) { resolve({ ok: false, err: tr('cloudNetErr') }); }
        });
    }

    function cloudHeaders(user, pass) {
        const h = { 'Content-Type': 'application/json; charset=utf-8' };
        if (user) h.Authorization = 'Basic ' + cloudB64(user + ':' + pass);
        return h;
    }

    // 上传内容与「备份全部」一致，只是去掉云存储口令键
    function cloudPayload() {
        const data = storedSnapshot();
        try { delete data[CLOUD_KEY]; } catch (e) {}
        return JSON.stringify(backupEnvelope('full', data), null, 2);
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
     * v12.6.11：当前生效的定位参数。
     * 非全屏（页面模式）始终用 offsetYWindow / offsetYPxWindow / offsetXPxWindow；
     * 全屏用 offsetY / offsetYPx / offsetXPx。两套互不跟随。
     * 传 fs 可复用调用方已经算好的全屏判定，避免重复检测。
     */
    // 定位专用：只认原生全屏 / 明确 CSS 全屏标记，不用 class 启发式（避免 YouTube 等站误判成全屏而走播放器参照）
    function isPosFullscreen() {
        try {
            if (getNativeFullscreenElement()) return true;
        } catch (e) {}
        try {
            if (document.webkitIsFullScreen === true || document.msFullscreenElement) return true;
        } catch (e) {}
        try { if (__etsCssFsActive) return true; } catch (e) {}
        try {
            if (document.webkitDisplayingFullscreen) return true;
            const vids = document.getElementsByTagName('video');
            for (let i = 0; i < vids.length; i++) {
                if (vids[i].webkitDisplayingFullscreen) return true;
            }
        } catch (e) {}
        try {
            if (document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled')) return true;
        } catch (e) {}
        return false;
    }

    /**
     * 当前生效定位参数。
     * 非全屏用窗口档；全屏用全局档。
     * v12.8.0.2.0：垂直位置按排版分流 —— 竖排 offsetY/offsetYPx，横排 offsetYHoriz/offsetYPxHoriz。
     */
    function posParams(fs, isVertical) {
        const inFs = typeof fs === 'boolean' ? fs : isPosFullscreen();
        const useWin = !inFs;
        const vert = (typeof isVertical === 'boolean')
            ? isVertical
            : !(config && config.layout === 'horizontal');
        // gv：null/undefined 走默认值（直接 Number(null) 会变成 0，把「没配过」误当成「贴顶」）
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

    function isFullscreen() {
        if (getNativeFullscreenElement()) return true;
        if (document.webkitIsFullScreen === true || document.msFullscreenElement) return true;
        // 播放器 iframe 大全屏（原生或 CSS 铺满）
        try { if (getPlayerFullscreenIframe()) return true; } catch (e) {}
        try { if (__etsCssFsActive) return true; } catch (e) {}
        // 与时间脚本一致：iOS / 部分内核的 video 全屏标志
        try {
            if (document.webkitDisplayingFullscreen) return true;
            const vids = document.getElementsByTagName('video');
            for (let i = 0; i < vids.length; i++) {
                if (vids[i].webkitDisplayingFullscreen) return true;
            }
        } catch (e) {}

        // DPlayer 网页全屏：容器带 dplayer-fulled（huaren.live 等）
        try {
            if (document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled')) return true;
        } catch (e) {}

        // v6.0 通用站兜底：伪全屏只看 <video> 自己所在的播放器容器，
        // 依旧不扫全站按钮，不会重现 v4.1 那种“控制条上的全屏按钮把全站判成全屏”的误判。
        const vid = document.querySelector('video');
        if (vid && vid.closest) {
            const box = vid.closest('.dplayer, [class*="player" i],[id*="player" i],[class*="video" i]');
            if (box && box !== document.body && box !== document.documentElement && hasFsClass(box)) return true;
        }

        // 伪全屏（CSS 全屏 / 网页全屏）：只看根容器和播放器容器，不看按钮
        const roots = [
            document.documentElement,
            document.body,
            document.querySelector('.iqp-player'),
            document.querySelector('.iqp-player-container'),
            document.querySelector('#flashbox'),
            document.querySelector('#player'),
            document.querySelector('.dplayer'),
            document.querySelector('.player-container'),
            document.querySelector('.playBox-area'),
            document.querySelector('.player-wrap'),
            document.querySelector('#movie_player'),
            document.querySelector('.html5-video-player'),
            document.querySelector('ytd-watch-flexy'),
        ];
        return roots.some(hasFsClass);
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

    let __etsFsRecovering = false;

    // v10.2.1：父页能否给本帧画镜像（同源 + 父页有标题节点 + 华人站）
    function canFrameMirrorTitle() {
        try {
            if (!isInPlayerFrame() || !window.frameElement) return false;
            if (typeof isHuarenHost === 'function' && !isHuarenHost()) return false;
            const pd = window.parent.document;
            return !!(pd && pd.getElementById && pd.getElementById('episode-vertical-title'));
        } catch (e) { return false; }
    }

    // v10.2.1：播放器帧内的全屏请求 → 改为全屏父页的 <iframe>。
    // 全屏落在帧内 <video> 上时浏览器会弹系统播放器独占屏幕，脚本没有地方画剧名；
    // 全屏 iframe 则画面一样铺满，父页还能在帧内镜像出剧名。
    let __etsFrameFsForwarding = 0;
    // 移动版约定：不拦截大全屏（见 demoteIframeNativeFullscreen 注释）。
    // 把帧内 requestFullscreen 改挂到父页 <iframe> 后，很多站会先进入竖全屏，
    // 站点自己的横屏/二次全屏被打断，表现为「要点两次才横全屏」。
    function forwardFrameFullscreen() {
        return false;
    }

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
        FS_REQUEST_API.forEach(function (name) {
            let desc;
            try { desc = Object.getOwnPropertyDescriptor(Element.prototype, name); } catch (e) { return; }
            if (!desc || typeof desc.value !== 'function' || desc.value.__etsFsBridged) return;
            const orig = desc.value;
            function wrapped() {
                // v10.2.6：b 站国际版（bilibili.tv）自己处理全屏与转屏，转成容器全屏会卡在竖屏
                try { if (/(^|\.)bilibili\.tv$/i.test(location.hostname || '')) return orig.apply(this, arguments); } catch (e) {}
                // v12.6.4/5 移动版：绝不 forward 到父页 iframe（会先竖全屏再要点一次横屏）
                try { if (forwardFrameFullscreen()) return; } catch (e) {}
                // 仅把 VIDEO 全屏改挂到播放器容器：容器可挂标题子节点，且一般仍一次进横屏
                try {
                    let target = this;
                    if (target && target.tagName === 'VIDEO') {
                        const host = fsHostFor(target);
                        if (host && host !== target) target = host;
                    } else if (target && target.tagName !== 'IFRAME' && target.closest) {
                        const dp = target.closest('.dplayer');
                        if (dp && target !== dp && !target.classList.contains('dplayer')) target = dp;
                    }
                    if (target !== this) {
                        const self = this, args = arguments;
                        let r;
                        try { r = orig.apply(target, args); } catch (e3) { r = null; }
                        // v12.8.0.7.4：容器全屏被浏览器拒绝（缺手势 / 站点策略）时退回原元素，
                        // 否则桥接一旦失败就是「点了全屏毫无反应」，比不桥接更糟。
                        if (r && typeof r.catch === 'function') {
                            return r.catch(function () { try { return orig.apply(self, args); } catch (e4) {} });
                        }
                        if (r !== undefined) return r;
                    }
                } catch (e) {}
                return orig.apply(this, arguments);
            }
            wrapped.__etsFsBridged = true;
            try { Object.defineProperty(Element.prototype, name, Object.assign({}, desc, { value: wrapped })); } catch (e) {}
        });
        try {
            const proto = window.HTMLVideoElement && window.HTMLVideoElement.prototype;
            if (proto) {
                ['webkitEnterFullscreen', 'webkitEnterFullScreen'].forEach(function (name) {
                    const orig = proto[name];
                    if (typeof orig !== 'function' || orig.__etsFsBridged) return;
                    function wrappedWebkit() {
                        try { if (/(^|\.)bilibili\.tv$/i.test(location.hostname || '')) return orig.apply(this, arguments); } catch (e) {}
                        // iOS 系统播放器无法叠字；移动版也不 forward 父页 iframe（避免破坏转屏）
                        // 若容器支持标准 Fullscreen API，优先容器全屏以便挂标题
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
            // 播放器 iframe 同源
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

    function forceTitleOnTop() {
        try {
            if (!titleEl || !config.enabled) return;
            const text = (titleEl.textContent || '').trim();
            if (!text && !overlayHasText) return;
            // 确保挂在顶层 body
            if (titleEl.parentElement !== document.body && document.body) {
                try { document.body.appendChild(titleEl); } catch (e) {}
            }
            titleEl.style.setProperty('position', 'fixed', 'important');
            titleEl.style.setProperty('z-index', '2147483647', 'important');
            titleEl.style.setProperty('display', 'block', 'important');
            titleEl.style.setProperty('opacity', '1', 'important');
            titleEl.style.setProperty('visibility', 'visible', 'important');
            titleEl.style.setProperty('pointer-events', 'none', 'important');
            // 透明彩虹字在遮罩场景下容易看不见，CSS 全屏时回落可见色
            try {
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

    /** 若原生全屏的是播放器 iframe：退出原生全屏，改 CSS 铺满 */
    function demoteIframeNativeFullscreen() {
        // 移动版：不 exit 原生全屏、不拦截大全屏，只做「顶层隐藏 + iframe 镜像」避免重复且可全屏
        if (!isHuarenHost()) return false;
        let fsEl = null;
        try { fsEl = getNativeFullscreenElement(); } catch (e) {}
        if (!fsEl || String(fsEl.tagName || '').toUpperCase() !== 'IFRAME') {
            // 非 iframe 全屏：确保顶层可见、清镜像
            try {
                if (titleEl && !getPlayerFullscreenIframe()) {
                    titleEl.style.removeProperty('display');
                    titleEl.style.removeProperty('opacity');
                }
            } catch (e) {}
            return false;
        }
        // 顶层剧名隐藏，只留 iframe 镜像一份
        try {
            if (titleEl) {
                titleEl.style.setProperty('display', 'none', 'important');
                titleEl.style.setProperty('opacity', '0', 'important');
            }
        } catch (e) {}
        try { syncTitleIntoFullscreenIframe(); } catch (e) {}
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
        const fsNow = getNativeFullscreenElement();
        const fsIsIframe = !!fsNow && String(fsNow.tagName || '').toUpperCase() === 'IFRAME';
        // v10.2.3：只有「原生全屏真的落在 iframe 上」才需要往帧里塞镜像 ——
        // 这时父页整页不渲染，帧内是唯一能画的地方。
        // 网页全屏/容器全屏（.dplayer-fulled 之类）时父页照样渲染、标题就在最上层，
        // 再塞一份就是截图里那层贴在左上角的竖排 ghost 字。
        if (!fsIsIframe && isHuarenHost()) {
            clearIframeTitleMirror();
            return false;
        }
        const iframe = fsIsIframe ? fsNow : getPlayerFullscreenIframe();
        if (!iframe) {
            clearIframeTitleMirror();
            return false;
        }
        const doc = getSameOriginIframeDoc(iframe);
        if (!doc) {
            clearIframeTitleMirror();
            return false;
        }
        // v10.2.1：帧内脚本自己在画（huaren 播放器帧）时，父页不要再往里塞一份。
        // 旧版父页塞一份、帧内自己画一份、帧内自识别再画一份，三份错位 = 横排来回横跳。
        try {
            const fw = iframe.contentWindow;
            if (fw && fw.__etsHuarenMobileBoost) {
                clearIframeTitleMirror();
                return false;
            }
        } catch (e) {}
        if (!titleEl || !config.enabled) {
            clearIframeTitleMirror();
            return false;
        }
        // 取顶层文本（即使顶层被隐藏）
        let html = titleEl.innerHTML || '';
        let text = (titleEl.textContent || '').trim();
        if (!text) {
            clearIframeTitleMirror();
            return false;
        }

        if (__etsIframeDoc && __etsIframeDoc !== doc) clearIframeTitleMirror();
        __etsIframeDoc = doc;

        try {
            if (!__etsIframeStyle || !doc.contains(__etsIframeStyle)) {
                __etsIframeStyle = doc.createElement('style');
                __etsIframeStyle.id = 'ets-iframe-mirror-style';
                __etsIframeStyle.textContent = [
                    '#episode-vertical-title[data-ets-iframe-mirror]{',
                    'position:fixed!important;',
                    'z-index:2147483647!important;display:block!important;',
                    'visibility:visible!important;opacity:1!important;',
                    'pointer-events:none!important;transition:none!important;',
                    '}',
                ].join('');
                (doc.head || doc.documentElement).appendChild(__etsIframeStyle);
            }
        } catch (e) {}

        let remote = __etsIframeTitle;
        const mountHost = doc.body || doc.documentElement;
        if (!remote || !doc.contains(remote)) {
            remote = doc.createElement('div');
            remote.id = 'episode-vertical-title';
            remote.setAttribute('data-ets-iframe-mirror', '1');
            try { mountHost.appendChild(remote); } catch (e) { return false; }
            __etsIframeTitle = remote;
        } else if (remote.parentElement !== mountHost) {
            try { mountHost.appendChild(remote); } catch (e) {}
        }

        try {
            if (html && remote.innerHTML !== html) remote.innerHTML = html;
            else if (!html) remote.textContent = text;

            remote.style.cssText = titleEl.style.cssText || '';
            remote.style.setProperty('position', 'fixed', 'important');
            remote.style.setProperty('z-index', '2147483647', 'important');
            remote.style.setProperty('display', 'block', 'important');
            remote.style.setProperty('visibility', 'visible', 'important');
            remote.style.setProperty('opacity', '1', 'important');
            remote.style.setProperty('pointer-events', 'none', 'important');
            remote.style.setProperty('transition', 'none', 'important');
            try {
                const cs = window.getComputedStyle(titleEl);
                const copy = ['fontSize', 'fontFamily', 'fontWeight', 'lineHeight', 'letterSpacing',
                    'writingMode', 'textOrientation', 'textAlign', 'color', 'textShadow',
                    'WebkitTextFillColor', 'padding', 'borderRadius', 'maxWidth', 'maxHeight',
                    'whiteSpace', 'width', 'boxSizing', 'wordBreak', 'overflowWrap'];
                for (let i = 0; i < copy.length; i++) {
                    const p = copy[i];
                    const v = cs[p];
                    if (!v) continue;
                    const cssName = p.replace(/[A-Z]/g, function (m) { return '-' + m.toLowerCase(); });
                    remote.style.setProperty(cssName, v, 'important');
                }
            } catch (e) {}
        } catch (e) { return false; }

        return !!(remote && doc.contains(remote) && (remote.textContent || '').trim());
    }

    // 播放器 iframe 内：从父页同步剧名并本地绘制（原生全屏时唯一可见路径）
    function isInPlayerFrame() {
        try { return window.top !== window.self; } catch (e) { return true; }
    }

    // v10.2.16 / v12.6.3：通用识别「本帧是不是播放器帧」。
    // watchForVideo 在 iframe 里会先问这一句；函数缺失时整段启动逻辑抛 ReferenceError，
    // 帧内 bridge / paintFrameLocalTitle 都不会挂上，huaren 全屏就只剩父页被藏掉的那份字。
    function looksLikePlayerFrame() {
        try {
            if (window.top === window.self) return false;
        } catch (e) {
            // 跨域访问 top 失败时仍按「可能在帧内」继续往下判断
        }
        try {
            const path = String(location.pathname || '');
            // huaren / 多数苹果 CMS：播放器路径带 /Player/
            if (/\/Player\//i.test(path)) return true;
            // 帧内已有真实播放器表面
            if (document.querySelector('video, .dplayer, .artplayer, .art-video-player, .jwplayer, .plyr, .video-js, .MacPlayer, .hl-player-wrap, .xgplayer, .nplayer, .ckplayer, .prism-player, .vcp-player, .yzmplayer, .mui-player')) {
                return true;
            }
        } catch (e) {}
        // 尺寸兜底：本 iframe 在父页里已经铺得够大，按播放器帧对待
        try {
            const fe = window.frameElement;
            if (fe && fe.getBoundingClientRect) {
                const r = fe.getBoundingClientRect();
                let vw = 0, vh = 0;
                try {
                    vw = (window.parent && window.parent.innerWidth) || 0;
                    vh = (window.parent && window.parent.innerHeight) || 0;
                } catch (e2) {}
                if (!vw || !vh) {
                    vw = window.innerWidth || 0;
                    vh = window.innerHeight || 0;
                }
                if (vw && vh && r.width >= vw * 0.5 && r.height >= vh * 0.35) return true;
            }
        } catch (e) {}
        return false;
    }

    // 中转壳帧：播放器壳自己不渲染 video（video 在更深一层解析帧里），
    // 典型两层链路 顶层 → dqplayer 壳(/player/) → analysis.php 解析帧。
    // 壳帧内始终没有 video，若只等 video 才启动，桥接监听/转发就挂不上，
    // 广播剧名传不到最内层。这类帧不等 video，直接启动挂桥接。
    function isPlayerShellFrame() {
        try {
            if (window.top === window.self) return false;
        } catch (e) { /* 跨域按帧内继续 */ }
        try {
            if (/\/Player\//i.test(location.pathname || '')) return true;
        } catch (e) {}
        try {
            if (document.querySelectorAll('iframe').length > 0) return true;
        } catch (e) {}
        return false;
    }

    // 本帧是否自带真实播放器表面（video / 常见播放器容器）
    function hasPlayerSurface() {
        try {
            return !!document.querySelector('video, .dplayer, .artplayer, .art-video-player, .jwplayer, .plyr, .video-js, .MacPlayer, .hl-player-wrap, .xgplayer, .nplayer, .ckplayer, .prism-player, .vcp-player, .yzmplayer, .mui-player');
        } catch (e) { return false; }
    }

    // 纯中转壳：帧内没有任何播放器表面，只是把画面再套一层 iframe（或 /player/ 壳页）。
    // 这类帧只承担桥接监听/转发，不能跑整套 init 的标题绘制与重绘定时器，
    // 否则空壳上反复建节点、和顶层/最内层帧叠加，标题来回横跳抖动。
    function isPureShellFrame() {
        try {
            if (window.top === window.self) return false;
        } catch (e) { /* 跨域按帧内继续 */ }
        if (hasPlayerSurface()) return false;
        try {
            if (/\/Player\//i.test(location.pathname || '')) return true;
        } catch (e) {}
        try {
            if (document.querySelectorAll('iframe').length > 0) return true;
        } catch (e) {}
        return false;
    }

    // v10.2.2：父页发现 iframe 被原生全屏后，主动敲一下帧内，让它立刻重画镜像。
    // 帧自己的文档没有 fullscreenchange（全屏元素在父页），否则要等 2 秒轮询、先空一拍。
    function nudgeFrameMirror() {
        let fsEl = null;
        try { fsEl = getNativeFullscreenElement(); } catch (e) {}
        if (!fsEl || String(fsEl.tagName || '').toUpperCase() !== 'IFRAME') return;
        let w = null;
        try { w = fsEl.contentWindow; } catch (e) { return; }
        if (!w) return;
        [0, 120, 400].forEach(function (d) {
            setTimeout(function () {
                try { w.dispatchEvent(new w.Event('ets-frame-fs')); } catch (e) {}
            }, d);
        });
    }
    function getHuarenTitleText() {
        try {
            if (titleEl && (titleEl.textContent || '').trim()) return (titleEl.textContent || '').trim();
        } catch (e) {}
        try {
            if (isInPlayerFrame()) {
                const pel = findAncestorTitleNode();
                if (pel && (pel.textContent || '').trim()) return (pel.textContent || '').trim();
                const bt = getBroadcastTitleText();
                if (bt) return bt;
                const ut = getUrlParamTitleText();
                if (ut) return ut;
            }
        } catch (e) {}
        try {
            const t = document.title || '';
            if (t && t !== '视频播放器' && t.length < 80) return t;
        } catch (e) {}
        return '';
    }

    let __etsFrameTitleEl = null;
    let __etsFrameMirrorOn = false;
    // 跨域两层外链帧：顶层把识别到的剧名 postMessage 广播给帧，帧内缓存作祖先链取不到时的兜底
    let __etsBroadcastTitle = { title: '', episode: '', text: '', fs: false };
    let __etsBroadcastCount = 0;
    let __etsBridgeBound = false;

    /** 本帧是否正处于父页的原生全屏（fullscreenElement === 本 iframe）：只有这时父页看不见，才需要帧内镜像 */
    function parentShowsFrameFullscreen() {
        try {
            if (!isInPlayerFrame() || !window.frameElement) return false;
            const pd = window.parent.document;
            const fsEl = pd.fullscreenElement || pd.webkitFullscreenElement ||
                pd.mozFullScreenElement || pd.msFullscreenElement || null;
            return !!fsEl && fsEl === window.frameElement;
        } catch (e) { return false; }
    }

    function frameLocalMountHost() {
        // 全屏层只渲染 fullscreenElement 子树；标题必须挂进该子树才看得见
        try {
            const fs = document.fullscreenElement || document.webkitFullscreenElement ||
                document.mozFullScreenElement || document.msFullscreenElement || null;
            if (fs && fs.nodeType === 1) {
                const tag = String(fs.tagName || '').toUpperCase();
                if (tag && !NO_CHILD_RENDER_TAGS.has(tag) && tag !== 'IFRAME') return fs;
                if (tag === 'VIDEO') {
                    try {
                        const host = fsHostFor(fs);
                        if (host && host !== fs && host.nodeType === 1) return host;
                    } catch (e) {}
                }
            }
        } catch (e) {}
        try {
            const dp = document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled, .dplayer');
            if (dp) return dp;
        } catch (e) {}
        return document.body || document.documentElement;
    }

    function ensureFrameLocalTitle() {
        if (!isInPlayerFrame()) return null;
        // v10.2.1：复用帧内已有的标题节点。旧版另建一个同 id 的节点，
        // 于是 iframe 里同时存在「自己识别的标题（视频播放器）」和「父页镜像」两份，错位叠加就是来回横跳。
        if (titleEl && titleEl.isConnected) { __etsFrameTitleEl = titleEl; }
        else if (__etsFrameTitleEl && document.contains(__etsFrameTitleEl)) { /* keep */ }
        else {
            const el = document.createElement('div');
            el.id = 'episode-vertical-title';
            el.setAttribute('data-ets-frame-local', '1');
            __etsFrameTitleEl = el;
        }
        const node = (titleEl && titleEl.isConnected) ? titleEl : __etsFrameTitleEl;
        if (!node) return null;
        const host = frameLocalMountHost();
        try {
            if (host && node.parentElement !== host) host.appendChild(node);
        } catch (e) {
            try { (document.body || document.documentElement).appendChild(node); } catch (e2) {}
        }
        __etsFrameTitleEl = node;
        return node;
    }

    /** 从父页剧名节点抄内容+样式，使全屏与页面一致（非独立简化条） */
    // v10.2.2：帧内只允许存在一份标题节点。旧版按需新建，createTitleElement 重建、
    // 节点暂时离树等时机都会留下一个「旧的镜像」，于是全屏里出现一层正常字 + 一层幽灵镜像。
    const FRAME_TITLE_NODE_RE = '#episode-vertical-title, [data-ets-frame-local], [data-ets-iframe-mirror]';
    function sweepFrameTitleNodes(keep) {
        try {
            const nodes = document.querySelectorAll(FRAME_TITLE_NODE_RE);
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                if (n === keep) continue;
                // v10.2.9：脚本自己的那份标题永远不删（删了会闪一下再挂回来）
                if (n === titleEl) continue;
                try { n.parentNode && n.parentNode.removeChild(n); } catch (e) {}
            }
        } catch (e) {}
    }

    function paintFrameLocalTitle() {
        if (!isInPlayerFrame()) return;
        // v10.2.9：帧内镜像只在全屏（父页看不见本帧 / 帧内自身全屏）时补画，
        // 非全屏由 applyTitleStyle 画帧内标题，避免反复删挂导致闪烁。
        // v12.x：不再按站点挡——嵌套两层 iframe 的播放器帧，全屏时父页剧名层留在下层看不见，
        // 必须由本帧本地补画；文本仍取自顶层剧名节点，取不到就不画（见下方 !text 分支）。
        // 先清掉任何遗留的重复标题节点（只保留当前这一个）
        const keep = (__etsFrameTitleEl && document.contains(__etsFrameTitleEl)) ? __etsFrameTitleEl : null;
        sweepFrameTitleNodes(keep);
        const el = ensureFrameLocalTitle();
        if (!el) return;
        sweepFrameTitleNodes(el);

        // v10.2.1：只有「父页看不见本帧」时才在帧内画。
        // v12.6.4：移动版放行原生全屏后，全屏元素常在帧内 document（video/dplayer），
        // 不单是父页 fullscreenElement === iframe；帧内自身全屏时父页同样看不见，也必须画。
        var localFs = false;
        try {
            localFs = !!(document.fullscreenElement || document.webkitFullscreenElement ||
                document.mozFullScreenElement || document.msFullscreenElement ||
                document.webkitDisplayingFullscreen);
            if (!localFs) {
                var vids = document.getElementsByTagName('video');
                for (var vi = 0; vi < vids.length; vi++) {
                    if (vids[vi].webkitDisplayingFullscreen) { localFs = true; break; }
                }
            }
        } catch (e) {}
        // 跨域两层帧：帧内读不到父页全屏状态，localFs 也可能判不到；父页是否全屏由顶层广播 fs 带下来兜底
        var broadcastFs = !!__etsBroadcastTitle.fs;
        if (!parentShowsFrameFullscreen() && !localFs && !broadcastFs) {
            if (__etsFrameMirrorOn || el.style.display !== 'none') {
                __etsFrameMirrorOn = false;
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('opacity', '0', 'important');
            }
            return;
        }
        __etsFrameMirrorOn = true;
        // 每次绘制都确认挂在全屏元素子树内（站点可能重挂 video/容器）
        try {
            const host = frameLocalMountHost();
            if (host && el.parentElement !== host) host.appendChild(el);
        } catch (e) {}

        let parentEl = null;
        try { parentEl = findAncestorTitleNode(); } catch (e) {}

        // 本地 titleEl（帧内若完整跑了脚本也可能有）
        const src = (parentEl && parentEl !== el) ? parentEl : (titleEl && titleEl !== el ? titleEl : null);
        let text = '';
        let html = '';
        try {
            if (src) {
                text = (src.textContent || '').trim();
                html = src.innerHTML || '';
            }
        } catch (e) {}
        // 跨域帧读不到顶层节点：先用顶层广播剧名，再用本帧 URL 参数里的剧名兜底
        if (!text) {
            text = getBroadcastTitleText();
        }
        if (!text) {
            text = getUrlParamTitleText();
        }
        // v10.2.2：只画「父页本来就会显示的那一份」。父页没识别到（或关掉了脚本）时，
        // 帧内也不许自己从 h1/document.title 猜一段出来 —— 那就是凭空多出的一层「镜像文字」。
        if (typeof config !== 'undefined' && config && config.enabled === false) {
            el.style.setProperty('display', 'none', 'important');
            return;
        }
        if (!text) {
            el.style.setProperty('display', 'none', 'important');
            return;
        }

        try {
            if (html && html.length > 0) {
                if (el.innerHTML !== html) el.innerHTML = html;
            } else if (el.textContent !== text) {
                el.textContent = text;
            }
        } catch (e) {
            el.textContent = text;
        }

        // 先抄父页 cssText，再强制全屏可见关键项
        try {
            if (src && src.style && src.style.cssText) {
                el.style.cssText = src.style.cssText;
            }
        } catch (e) {}

        try {
            if (src) {
                // src 可能在祖先帧里：跨帧拿不到 computedStyle，置 null 走下方兜底样式
                const cs = (src.ownerDocument === document) ? window.getComputedStyle(src) : null;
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
                // 颜色：父页若是彩虹透明字，回落为可读纯色，避免帧内看不见
                let color = cs.color || '';
                if (/transparent|rgba\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*0\s*\)/i.test(color.replace(/\s/g, ''))) {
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

        // v10.2.2：父页节点还没上样式（或压根找不到）时，别让镜像退化成 16px 纯文字。
        // 帧内 config 与父页同键同值，可以直接兜一套。
        try {
            if (!el.style.fontSize) {
                const cfgF = (typeof config !== 'undefined' && config) ? config : {};
                let baseFs = Math.max(10, Number(cfgF.fontSize) || 36);
                // 与顶层同款视口缩放：横屏全屏视口小，字号等比收缩，避免镜像字顶满整屏
                const vwScale = cfgF.adaptiveFontSize ? Math.min(1, viewportWidth() / 1200, viewportHeight() / 720) : 1;
                let fsF = Math.max(14, Math.round(baseFs * vwScale));
                const rawTxt = String(text || el.textContent || '').trim();
                const isVertF = String(cfgF.layout || 'vertical') !== 'horizontal'
                    && !/horizontal-tb/i.test(el.style.writingMode || '');
                // 竖排按可用高度与字数逐轮收缩，列数超屏宽时继续缩字号，和顶层竖排口径一致
                if (isVertF && rawTxt) {
                    let guard = 0;
                    while (guard++ < 16) {
                        const perCol = verticalColCapacity(fsF, rawTxt, 0);
                        const need = Math.max(1, Math.ceil(verticalCellCount(rawTxt) / perCol));
                        const widthCols = verticalMaxCols(fsF);
                        if (need <= widthCols || fsF <= 12) break;
                        const ratio = Math.max(0.4, Math.sqrt(widthCols / need));
                        const next = Math.max(12, Math.floor(fsF * Math.min(0.94, ratio)));
                        if (next >= fsF) break;
                        fsF = next;
                    }
                }
                const colF = cfgF.color || '#ffffff';
                el.style.setProperty('font-size', fsF + 'px', 'important');
                el.style.setProperty('line-height', Math.round(fsF * 1.35) + 'px', 'important');
                el.style.setProperty('font-weight', String(cfgF.fontWeight || 900), 'important');
                el.style.setProperty('color', colF, 'important');
                el.style.setProperty('-webkit-text-fill-color', colF, 'important');
                el.style.setProperty('background', 'transparent', 'important');
                el.style.setProperty('background-image', 'none', 'important');
                el.style.setProperty('text-shadow', '0 0 4px #000, 0 0 8px #000, 1px 1px 2px #000', 'important');
                el.style.setProperty('white-space', 'pre-wrap', 'important');
                el.style.setProperty('border-radius', '999px', 'important');
            }
        } catch (e) {}

        // 位置：按本页 config 重算，禁止抄父页 left/right/transform
        // （父页与 iframe 视口不同，抄 computed left 会在全屏横排下来回横跳）
        try {
            const cfg = (typeof config !== 'undefined' && config) ? config : {};
            const isVert = String(cfg.layout || 'vertical') !== 'horizontal'
                && !(el.style && /horizontal-tb/i.test(el.style.writingMode || ''));
            // 以实际 writing-mode 为准
            let writing = '';
            try { writing = (el.style && el.style.writingMode) || ''; } catch (e) {}
            const horizontal = /horizontal/i.test(writing) || String(cfg.layout || '') === 'horizontal';
            const pos = cfg.position === 'right' ? 'right'
                : cfg.position === 'center' ? 'center' : 'left';
            const oy = Math.max(0, Math.min(100, Number(cfg.offsetY) || 50));
            const oyPx = Number(cfg.offsetYPx) || 0;
            const oxPx = Number(cfg.offsetXPx) || 0;
            // 取整，避免 subpixel + 安全区抖动
            const ox = Math.round(oxPx);
            const oyy = Math.round(oyPx);

            el.style.setProperty('position', 'fixed', 'important');
            el.style.setProperty('inset', 'auto', 'important');
            el.style.setProperty('margin', '0', 'important');

            if (horizontal) {
                // 横排：左/中/右固定公式，与 applyTitleStyle 一致且不依赖父页。
                // v10.2.1：左侧留白 5px、垂直 +10px、最大宽度 28/52vw 全部与父页同源，
                // 进出全屏切换那一份时不会左右/上下跳一下。
                if (pos === 'left') {
                    el.style.setProperty('left', 'calc(env(safe-area-inset-left, 0px) + ' + (5 + ox) + 'px)', 'important');
                    el.style.setProperty('right', 'auto', 'important');
                    el.style.setProperty('transform', 'none', 'important');
                    el.style.setProperty('text-align', 'left', 'important');
                } else if (pos === 'right') {
                    el.style.setProperty('right', 'calc(env(safe-area-inset-right, 0px) + ' + (5 - ox) + 'px)', 'important');
                    el.style.setProperty('left', 'auto', 'important');
                    el.style.setProperty('transform', 'none', 'important');
                    el.style.setProperty('text-align', 'right', 'important');
                } else {
                    el.style.setProperty('left', 'calc(50% + ' + ox + 'px)', 'important');
                    el.style.setProperty('right', 'auto', 'important');
                    el.style.setProperty('transform', 'translateX(-50%)', 'important');
                    el.style.setProperty('text-align', 'center', 'important');
                }
                // 垂直：与父页同一套（显式横排按 offsetY；自动转横排贴屏幕底；偏底改 bottom 锚定）
                const autoH = String(cfg.layout || 'vertical') === 'vertical';
                if (autoH) {
                    el.style.setProperty('top', 'auto', 'important');
                    el.style.setProperty('bottom', 'calc(env(safe-area-inset-bottom, 0px) + ' + Math.max(0, 6 - oyy) + 'px)', 'important');
                } else if (oy >= 78) {
                    el.style.setProperty('top', 'auto', 'important');
                    el.style.setProperty('bottom', 'calc(' + (100 - oy) + '% + env(safe-area-inset-bottom, 0px) + ' + (-(oyy + 10)) + 'px)', 'important');
                } else {
                    el.style.setProperty('top', 'calc(' + oy + '% + env(safe-area-inset-top, 0px) + ' + (oyy + 10) + 'px)', 'important');
                    el.style.setProperty('bottom', 'auto', 'important');
                }
                el.style.setProperty('max-width', pos === 'center' ? 'min(52vw, 400px)' : 'min(28vw, 260px)', 'important');
                el.style.setProperty('writing-mode', 'horizontal-tb', 'important');
            } else {
                // 竖排：贴边 + 垂直居中百分比，稳定不抖
                // 必须显式写竖排 writing-mode，否则节点退回默认 horizontal-tb，全屏就成横排一行
                el.style.setProperty('writing-mode', (cfg.verticalDir === 'rl' ? 'vertical-rl' : 'vertical-lr'), 'important');
                el.style.setProperty('text-orientation', 'upright', 'important');
                if (pos === 'right') {
                    el.style.setProperty('right', '0px', 'important');
                    el.style.setProperty('left', 'auto', 'important');
                    el.style.setProperty('margin-right', 'calc(env(safe-area-inset-right, 0px) + ' + ox + 'px)', 'important');
                } else if (pos === 'center') {
                    el.style.setProperty('left', 'calc(50% + ' + ox + 'px)', 'important');
                    el.style.setProperty('right', 'auto', 'important');
                    el.style.setProperty('transform', 'translate(-50%, -50%)', 'important');
                } else {
                    el.style.setProperty('left', '0px', 'important');
                    el.style.setProperty('right', 'auto', 'important');
                    el.style.setProperty('margin-left', 'calc(env(safe-area-inset-left, 0px) + ' + ox + 'px)', 'important');
                }
                if (pos !== 'center') {
                    el.style.setProperty('transform', 'translateY(-50%)', 'important');
                }
                if (oy >= 85) {
                    // 与父页一致：贴底档改用 bottom 锚定，不再按百分比居中
                    el.style.setProperty('top', 'auto', 'important');
                    el.style.setProperty('bottom', (-oyy) + 'px', 'important');
                    el.style.setProperty('transform', pos === 'center' ? 'translateX(-50%)' : 'none', 'important');
                } else {
                    el.style.setProperty('top', 'calc(' + oy + '% + ' + oyy + 'px)', 'important');
                    el.style.setProperty('bottom', 'auto', 'important');
                }
            }
        } catch (e) {
            // v10.2.3：定位算错时宁可不画，也不要甩一个 8px/12% 的幽灵字在左上角
            try {
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('opacity', '0', 'important');
            } catch (e2) {}
            return;
        }

        el.style.setProperty('position', 'fixed', 'important');
        el.style.setProperty('z-index', '2147483647', 'important');
        el.style.setProperty('display', 'block', 'important');
        el.style.setProperty('opacity', '1', 'important');
        el.style.setProperty('visibility', 'visible', 'important');
        el.style.setProperty('pointer-events', 'none', 'important');
        // 禁止父页 cssText 里的 transition 带动画横移
        el.style.setProperty('transition', 'none', 'important');
    }

    // v11.1.0.0.1：齿轮/面板的宿主与「剧名参照框」分开算。
    // 面板用 position:fixed，一旦被塞进带 transform / overflow:hidden 的播放器容器，
    // 定位基准变成容器、还会被裁掉——这正是「页面状态下面板显示不正常」的根因。
    function frameHostFor() {
        try {
            const fsEl = getNativeFullscreenElement();
            if (fsEl && fsEl !== document.documentElement && fsEl !== document.body
                && !NO_CHILD_RENDER_TAGS.has(fsEl.tagName)) return fsEl;
        } catch (e) { /* ignore */ }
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
        try {
            const vid = document.querySelector('video');
            if (vid && vid.closest) {
                const box = vid.closest('.dplayer, .iqp-player, [class*="player" i], [id*="player" i]');
                if (box && box !== document.body && box !== document.documentElement
                    && typeof hasFsClass === 'function' && hasFsClass(box)) return box;
            }
        } catch (e) {}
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
        } catch (e) {}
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
            const vid = queryVideoAny();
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
        try { syncTitleIntoFullscreenIframe(); } catch (e) {}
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
        // v12.9.0.0.0：站点（如央视网 video.js + 画布镜像）全屏时会往 fullscreenElement 里追加新图层，
        // 标题框若排在这些图层之前就会被整个盖住 —— 看着像「全屏没有剧名」。这里始终把标题框挪到末尾。
        try {
            const fsNow = getNativeFullscreenElement();
            if (boxFrame && fsNow && fsNow !== document.body && fsNow !== document.documentElement
                && !NO_CHILD_RENDER_TAGS.has(fsNow.tagName)
                && boxFrame.parentElement === fsNow && fsNow.lastElementChild !== boxFrame) {
                fsNow.appendChild(boxFrame);
            }
        } catch (e) {}
        // 齿轮/设置面板：原生/网页全屏挂进对应宿主，否则挂 html
        const uiHost = (typeof panelHostFor === 'function') ? panelHostFor() : uiHostFor();
        [gearEl, panelEl].forEach(el => {
            if (!el) return;
            if (el === panelEl && !isPanelVisible()) return;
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
            if (/(^|\.)huaren\.live$/i.test(location.hostname || '')) hideOnFs = false;
        } catch (e) {}
        return !!config.enabled && overlayHasText
            && !(isFS && hideOnFs)
            && !(config.fullscreenOnly && !isFS)
            && !iframeOwnsFullscreen();
    }

    // v10.2.2：原生全屏落在播放器 iframe 上时，父页这份标题一律不画（只有帧内镜像该出现）。
    // 否则 applyTitleStyle 每 2 秒会把父页标题重新设成 display:block，和镜像叠成两层字。
    function iframeOwnsFullscreen() {
        try {
            const fsEl = getNativeFullscreenElement();
            return !!fsEl && String(fsEl.tagName || '').toUpperCase() === 'IFRAME';
        } catch (e) { return false; }
    }

    // v10.2.5：谁是「画面所在的那个文档」，谁负责画字。
    // 数字潮（szctv）这类站把 video 放在同源播放器 iframe 里：父页也会认出一个剧名画在页面上，
    // 帧内自己再画一份，就成了「一层正常、一层镜像」。这里按画面归属二选一。
    // v12.9.0.0.0：有些站（央视频 ys-player）把 <video> 放在**开放阴影根**里，document.querySelector('video')
    // 一个也查不到，脚本就当成「没有播放器」直接收工 —— 表现就是整页完全不显示。这里补一层穿透查询。
    let __etsShadowVidCache = { at: 0, v: null };
    // v12.9.1.0.1：旧实现找不到 <video> 时会 document.querySelectorAll('*') 全量遍历再扫阴影根。
    // 手机端大页面（腾讯/爱奇艺/优酷 DOM 动辄两三万节点）一次几十万次访问，叠加 1.5 秒轮询，
    // 直接把主线程拖死 —— 表现就是「所有主流移动版都不能正常使用」。现在只扫有限候选，
    // 命中失败也放慢到 4 秒再试，绝不遍历整棵 DOM。
    function queryVideoAny() {
        try { const v = document.querySelector('video'); if (v) return v; } catch (e) {}
        const now = Date.now();
        const c = __etsShadowVidCache;
        const alive = !!(c.v && c.v.isConnected);
        if (now - c.at < (alive ? 1500 : 4000)) return alive ? c.v : null;
        let found = null;
        try {
            const hosts = document.querySelectorAll('ys-player, video-player, [class*="player" i]');
            const lim = Math.min(hosts.length, 200);
            for (let i = 0; i < lim && !found; i++) {
                const sr = hosts[i].shadowRoot;
                if (!sr) continue;
                const v = sr.querySelector('video');
                if (v) found = v;
            }
            if (!found) {
                // 浅层兜底：从 body 的直接子节点往下找两层，节点预算 600，仍不做全量遍历
                const roots = Array.from((document.body && document.body.children) || []).slice(0, 120);
                let budget = 600;
                const walk = (el, depth) => {
                    if (found || !el || depth > 2 || budget <= 0) return;
                    budget--;
                    try {
                        if (el.shadowRoot) {
                            const v = el.shadowRoot.querySelector('video');
                            if (v) { found = v; return; }
                        }
                    } catch (e) {}
                    const kids = el.children;
                    for (let i = 0; i < kids.length && !found; i++) walk(kids[i], depth + 1);
                };
                for (let i = 0; i < roots.length && !found; i++) walk(roots[i], 0);
            }
        } catch (e) {}
        __etsShadowVidCache = { at: now, v: found };
        return found;
    }

    function ownDocHasVideo() {
        try { return !!queryVideoAny(); } catch (e) { return false; }
    }

    // 本帧文档自身是否存在播放器表面（video 或常见播放器容器）。
    // 跨域帧读不到 parent.document，frameYieldsToParent 恒 false；此时若本帧连播放器表面都没有，
    // 说明画面在更深一层，本帧只是中转壳，不应在壳上自建可见标题。
    function ownDocHasPlayerSurface() {
        return ownDocHasVideo() || hasPlayerSurface();
    }

    // 父页里有没有「跑着本脚本的同源播放器帧」
    function scriptedPlayerFrame() {
        try {
            const list = document.querySelectorAll('iframe');
            for (let i = 0; i < list.length; i++) {
                let w = null;
                try { w = list[i].contentWindow; } catch (e) { continue; }
                if (!w) continue;
                try { if (w.__etsHuarenMobileBoost) return list[i]; } catch (e) {}
            }
        } catch (e) {}
        return null;
    }

    // 跨域帧：能否访问父文档（访问抛错即跨域）。顶层/同源返回 true。
    function parentDocAccessible() {
        if (!isInPlayerFrame() || !window.frameElement) return true;
        try { void window.parent.document; return true; } catch (e) { return false; }
    }

    // 帧内当前是否处于全屏：本帧原生全屏 / 父页把本 iframe 全屏 / 顶层广播 fs。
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

    // 跨域帧且非全屏：正本在顶层竖屏已画，帧内一律让位，避免两份叠字；只有全屏时帧内才补画。
    function crossOriginFrameYieldsWhenNotFullscreen() {
        return isInPlayerFrame() && !parentDocAccessible() && !frameLocalFullscreenActive();
    }

    // 帧内：父页自己就有 video、而且已经画出剧名 → 帧内让位，别多画一份
    function frameYieldsToParent() {
        if (!isInPlayerFrame() || !window.frameElement) return false;
        try {
            // v10.2.8：全屏落在本帧文档里（帧内 document.fullscreenElement 有值）时，
            // 父页整页不渲染，帧内必须自己画，不能让位。
            if (document.fullscreenElement || document.webkitFullscreenElement) return false;
            const pd = window.parent.document;
            const pfs = pd.fullscreenElement || pd.webkitFullscreenElement;
            if (pfs && pfs === window.frameElement) return false;
            const pt = pd.getElementById('episode-vertical-title');
            if (!pt || !String(pt.textContent || '').trim()) return false;
            return true;
        } catch (e) { return false; }
    }

    // v10.2.8：节点被站点重渲染摘掉、或重建后没挂上时，标题会「存在但 0×0、宿主为空」。
    // 定时自检：没挂上就挂回去再重画一次。
    function ensureTitleNodeAlive() {
        try {
            if (!config || config.enabled === false) return;
            // 顶层定时把剧名重发一遍：覆盖晚加载的播放器帧，跨域帧靠这份兜底
            try { broadcastTitleToFrames(detectState.title, detectState.episode, lastRenderedText || ''); } catch (e) {}
            if (frameYieldsToParent() || parentShouldYieldToFrame() || (isInPlayerFrame() && !ownDocHasPlayerSurface()) || crossOriginFrameYieldsWhenNotFullscreen()) return;
            if (!titleEl) { try { createTitleElement(); } catch (e) {} }
            if (!titleEl) return;
            if (titleEl.isConnected) {
                // 挂着但从来没上过样式（极少见）才补一次，其余情况一律不动，免得反复重绘闪
                if (!titleEl.style.display) { try { applyTitleStyle(true); } catch (e) {} }
                return;
            }
            // 只做「静默重挂」：把同一份节点放回宿主，不重算样式、不重放入场动画 —— 重绘才是闪的根源
            const host = getOverlayHost();
            if (host) { try { host.appendChild(titleEl); } catch (e) {} }
        } catch (e) {}
    }

    // 父页：自己文档里没有画面、画面在同源播放器帧里 → 父页不画（画了也会飘到播放器外面）
    function parentShouldYieldToFrame() {
        // v10.2.8：父页永远是「正本」——就算画面在 iframe 里，父页的标题也铺在最上层能看。
        // 之前让父页让位，数字潮直接变成哪儿都没字。
        return false;
    }

    // v10.2.5：画面在帧里、父页没画面时，帧内直接沿用父页识别出来的剧名，
    // 免得帧内对着「视频播放器」这种 document.title 瞎猜（猜不到就是全屏没字）。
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

    function adoptParentTitleText() {
        try {
            if (!isInPlayerFrame() || !window.frameElement) return;
            const pt = findAncestorTitleNode();
            const txt = pt && String(pt.textContent || '').replace(/\s+/g, ' ').trim();
            if (!txt) return;
            Object.defineProperty(document, 'title', {
                configurable: true,
                get: function () { return txt; },
                set: function () {}
            });
        } catch (e) {}
    }

    // 顶层当前是否处于原生/CSS 全屏（跨域帧内拿不到父页全屏状态，靠广播把这个标记带下去）
    function isTopFullscreenNow() {
        try { if (getNativeFullscreenElement()) return true; } catch (e) {}
        try { if (document.webkitIsFullScreen === true) return true; } catch (e) {}
        try { if (__etsCssFsActive) return true; } catch (e) {}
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

    // 帧内：接收顶层广播并缓存；再转发给下一层帧，穿透两层嵌套到放 video 的那一层
    function installTitleBridge() {
        if (__etsBridgeBound) return;
        __etsBridgeBound = true;
        try {
            window.addEventListener('message', function (ev) {
                const d = ev.data;
                if (!d || typeof d !== 'object' || d.__etsTitleMsg !== 'v1') return;
                __etsBroadcastTitle = {
                    title: String(d.title || ''),
                    episode: String(d.episode || ''),
                    text: String(d.text || ''),
                    fs: !!d.fs
                };
                __etsBroadcastCount++;
                try {
                    const frames = document.querySelectorAll('iframe');
                    for (let i = 0; i < frames.length; i++) {
                        try { frames[i].contentWindow.postMessage(d, '*'); } catch (e) {}
                    }
                } catch (e) {}
            }, true);
        } catch (e) {}
    }

    // 广播缓存的剧名文本（祖先链 / 帧内自识别都取不到时的兜底）
    function getBroadcastTitleText() {
        const b = __etsBroadcastTitle;
        const t = b.text || [b.title, b.episode].filter(Boolean).join(' ');
        return String(t || '').replace(/\s+/g, ' ').trim();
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
            var c = (typeof cleanTitle === 'function') ? cleanTitle(raw) : raw;
            return String(c || '').trim();
        } catch (e) { return ''; }
    }

    // ==========================================================================
    // v10.2.11 兼容兜底（iframe 类播放器的自动降级）
    // 通用逻辑在这些站上失效时（认到剧名却看不见 / 出现两份 / 全屏没字），
    // 自动切到「兼容方式」：本帧沿用父页文字、只留一份节点、按需注入镜像，
    // 并按站记住，下次进入直接用。不需要用户去手动开开关。
    // ==========================================================================
    let __etsCompat = { on: false, reason: '', fails: 0, lastRepairAt: 0 };
    let __etsTextSince = 0;

    function compatStoreKey() {
        try { return 'ets.compat.' + String(location.hostname || '').toLowerCase(); } catch (e) { return 'ets.compat'; }
    }

    function loadCompatFlag() {
        try { __etsCompat.on = rawGet(compatStoreKey()) === '1'; } catch (e) {}
    }

    // 本页此刻「正常显示」吗：认到了文字，就别出现 不可见 / 零尺寸 / 两份
    function compatOverlayOk() {
        try {
            if (frameYieldsToParent()) return true;      // 轮到父页负责，帧内不参与判定
            if (!overlayHasText) return true;            // 还没认到，不算失败
            // 原生全屏落在 iframe 上时父页整页不渲染，父页不发字是正常的，字由帧内画
            const fsNow = getNativeFullscreenElement();
            if (fsNow && String(fsNow.tagName || '').toUpperCase() === 'IFRAME') return true;
            const t = titleEl;
            if (!t || !t.isConnected) return false;
            const r = t.getBoundingClientRect();
            if (!r.width || !r.height) return false;
            const cs = window.getComputedStyle(t);
            if (cs.display === 'none' && !(isInPlayerFrame() && (document.fullscreenElement || document.webkitFullscreenElement))) return false;
            if (Number(cs.opacity) < 0.05) return false;
            let n = 0;
            try { n = document.querySelectorAll(FRAME_TITLE_NODE_RE).length; } catch (e) {}
            if (n > 1) return false;
            return true;
        } catch (e) { return true; }
    }

    // 兼容修复：把五条总则重新走一遍
    function repairOverlay() {
        try {
            if (frameYieldsToParent() || parentShouldYieldToFrame() || (isInPlayerFrame() && !ownDocHasPlayerSurface()) || crossOriginFrameYieldsWhenNotFullscreen()) return;
            if (isInPlayerFrame()) { try { adoptParentTitleText(); } catch (e) {} }
            if (!titleEl) { try { createTitleElement(); } catch (e) {} }
            if (titleEl) { try { sweepFrameTitleNodes(titleEl); } catch (e) {} }
            try { mountOverlays(); } catch (e) {}
            try { applyTitleStyle(true); } catch (e) {}
            try { if (isInPlayerFrame()) paintFrameLocalTitle(); } catch (e) {}
            let fsEl = null;
            try { fsEl = getNativeFullscreenElement(); } catch (e) {}
            if (fsEl && String(fsEl.tagName || '').toUpperCase() === 'IFRAME') {
                try { syncTitleIntoFullscreenIframe(); } catch (e) {}
            }
        } catch (e) {}
    }

    function enableCompat(reason) {
        __etsCompat.on = true;
        __etsCompat.reason = reason || '';
        __etsCompat.fails = 0;
        __etsCompat.lastRepairAt = Date.now();
        try { rawSet(compatStoreKey(), '1'); } catch (e) {}
        repairOverlay();
    }

    function compatWatch() {
        try {
            if (!config || config.enabled === false) return;
            const ok = compatOverlayOk();
            if (__etsCompat.on) {
                // 已开兼容：只在不正常时修，且 6 秒最多修一次，避免反复重绘
                if (!ok && Date.now() - __etsCompat.lastRepairAt > 6000) {
                    __etsCompat.lastRepairAt = Date.now();
                    repairOverlay();
                }
                return;
            }
            if (ok) { __etsCompat.fails = 0; return; }
            // 刚开始出字的那几秒本来就可能在排版/进全屏，别急着判死刑
            if (!__etsTextSince || Date.now() - __etsTextSince < 4000) return;
            __etsCompat.fails++;
            if (__etsCompat.fails >= 3) enableCompat('标题未正常显示');
        } catch (e) {}
    }

    function createTitleElement() {
        // v10.2.2：华人站播放器帧内不自建标题节点，只保留父页镜像一份。
        // 帧内自识别的名字是 iframe 的 document.title（「视频播放器」），画出来就是多出来的一层。
        if (isInPlayerFrame() && isHuarenHost()) { titleEl = null; return; }
        // v10.2.5：父页自己就是播放器（有自己的 video）且已经画好了 → 帧内让位
        // 跨域帧读不到父页、且本帧也没有播放器表面（画面在更深层）→ 帧内不自建标题
        if (frameYieldsToParent() || (isInPlayerFrame() && !ownDocHasPlayerSurface()) || crossOriginFrameYieldsWhenNotFullscreen()) { titleEl = null; return; }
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
    function verticalCellCount(text) {
        // v6.8.20：合并模式下尾部两位集数（01/12…）整体按 1 字格计，与显示层压缩一致
        let s = String(text == null ? '' : text).replace(/[\s\u200b-\u200f\u2060\ufeff]+/g, '');
        if (!s) return 0;
        // 剥离尾部「全角空格 + 纯数字集数」再单独加 1 格，避免 01 按两个数字格累加
        let epCells = 0;
        const epTail = s.match(/[\u2009\u00a0　]?(\d{1,4})$/);
        if (epTail && config.compactEp !== false) {
            s = s.slice(0, -epTail[0].length);
            epCells = 1;
        }
        const upright = config.uprightDigits !== false;
        let cells = 0;
        for (const ch of Array.from(s)) {
            const cp = ch.codePointAt(0) || 0;
            if (cp >= 0x2e80 && cp <= 0x9fff) cells += 1;          // 中文
            else if (cp >= 0xf900 && cp <= 0xfaff) cells += 1;       // 兼容汉字
            else if (cp >= 0xff00 && cp <= 0xffef) cells += 1;       // 全角符号 / 全角字母
            else if (cp >= 0x3000 && cp <= 0x303f) cells += 1;       // 中文标点
            else if (cp >= 0x2010 && cp <= 0x2027) cells += 1;       // — – … 等
            else if (cp >= 0x2030 && cp <= 0x205e) cells += 1;       // ‰ ※ 等
            else if (cp >= 0x1f000) cells += 2;                       // emoji
            else if (cp >= 0x2600 && cp <= 0x27bf) cells += 1.2;     // ☀ ✔ 等杂项符号
            else if (/[A-Za-z0-9]/.test(ch)) cells += upright ? 1 : 0.58;
            else cells += 0.6;
        }
        return Math.max(0, Math.ceil(cells + epCells));
    }

    // 竖排沿列轴的步进：中文/全角 6px 字距，拉丁标题压到 4px（与 applyTitleStyle 的 letter-spacing 对齐）
    function verticalStep(fs, text) {
        return Math.max(1, Math.round(fs) + (isMostlyLatinTitle(text) ? 4 : 6));
    }

    // v10.0.2：把「剧名主体 + 尾部集数（　\u2060EP02 / 第02集 / 02）」拆开。
    // 字号估算与折列渲染共用这一份，保证两处数的是同一把尺。
    function splitMainAndEpisode(text) {
        const raw = String(text == null ? '' : text);
        let mainText = raw, epRaw = '', epKind = '';
        const mTag = raw.match(/^(.*?)[\u2009\u00a0　\s]*\u2060\s*(EP\s*\d{1,4}\s*[上下]?|S\d{1,2}E\d{1,3}(?:\s*[-–]?\s*\d)?|第\s*\d{1,4}\s*[集话期章季])$/i);
        const mNum = !mTag && raw.match(/^(.*?)[\u2009\u00a0　]?\u2060(\d{1,4})$/);
        if (mTag) { mainText = mTag[1]; epRaw = mTag[2].replace(/\s+/g, ''); epKind = 'tag'; }
        else if (mNum) { mainText = mNum[1]; epRaw = mNum[2]; epKind = 'num'; }
        mainText = (mainText || '').replace(/[\u2009\u00a0　\u2060\s]+$/, '').trim();
        return { mainText: mainText, epRaw: epRaw, epKind: epKind };
    }

    // 整段显示文本占多少字格（剧名主体 + 集数：EP/第N集 按 2 格，纯数字按 1 格）
    function verticalPlanCells(text) {
        const p = splitMainAndEpisode(text);
        return verticalCellCount(p.mainText) + (p.epRaw ? (p.epKind === 'tag' ? 2 : 1) : 0);
    }

    // v10.0.2：竖排「末列短尾巴合并」。
    // 前几列已经排满到屏幕底，折出来的最后一列只剩两个汉字位以内（「02集」「EP02」这种），
    // 单独占一列很扎眼 —— 自动把字号往下微缩，让这点尾巴并进前一列（整体少一列）。
    // 只微缩：最多缩到原字号的 80%（且不低于 12px），缩到下限还装不下就保留原来那一列。
    // v10.0.3：超大字号（>65px）每列只剩 9~12 格，末列 3 格已是明显短尾巴；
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
        const symMixed = config.layout === 'vertical' && config.uprightDigits === false;
        if (!symMixed) {
            container.appendChild(document.createTextNode(s));
            return;
        }
        let buf = '';
        let bufSym = null; // null | true | false
        const flush = () => {
            if (!buf) return;
            if (bufSym) {
                const span = document.createElement('span');
                span.className = 'evt-sym';
                span.style.cssText = 'text-orientation:mixed;font-weight:inherit;color:inherit;';
                span.textContent = buf;
                container.appendChild(span);
            } else {
                const span = document.createElement('span');
                span.className = 'evt-text';
                span.style.cssText = 'text-orientation:upright;font-weight:inherit;color:inherit;';
                span.textContent = buf;
                container.appendChild(span);
            }
            buf = '';
            bufSym = null;
        };
        for (const ch of Array.from(s)) {
            const sym = isPureSymbolChar(ch);
            if (bufSym === null) { bufSym = sym; buf = ch; }
            else if (bufSym === sym) { buf += ch; }
            else { flush(); bufSym = sym; buf = ch; }
        }
        flush();
    }

    // v6.8.40：竖排单列极限 —— 底 0px（原 5）
    // v6.8.72：顶部上限由 45px 收到 25px（再上提 20px）；列容量与单列 max-height 同源，不再各写一份
    const VERT_MARGIN_TOP = 25;
    const VERT_MARGIN_BOTTOM = 0;

    // v6.8.70：「到哪儿折列」一律以屏幕底部为界（整屏可视高度），不参考播放条 / 控制条 / 选集条。
    // 列内步进只由字号 + 字距决定（与 CSS letter-spacing 一致），列宽才是 line-height（字号 + 列间距），
    // 两者混用会让每列提前折、第一列永远到不了屏幕底。
    // v10.0.5：底部内边距 20→4px，文字压到屏幕最底；常量与 CSS 同源（上 20 + 下 4）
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

    // 可视窗口原点（手机地址栏伸缩 / 页面滚动时 visualViewport.offset* 可能非 0）
    function rawViewportOffset() {
        try {
            const vv = window.visualViewport;
            if (vv) {
                return {
                    left: Math.round(vv.offsetLeft || 0),
                    top: Math.round(vv.offsetTop || 0),
                    width: Math.round(vv.width || rawViewportWidth()),
                    height: Math.round(vv.height || rawViewportHeight()),
                };
            }
        } catch (e) {}
        return { left: 0, top: 0, width: rawViewportWidth(), height: rawViewportHeight() };
    }

    // ============ 参照系（v12.1.0.0.0） ============
    // 页面模式：尺寸/位置以「播放窗口」为准，整块剧名必须留在窗口内；
    // 全屏模式：以整个屏幕（视口）为准。
    const SITE_BOX_SEL = '.iqp-player, .iqp-player-container, #flashbox, .txp_player, .txp_player_wrap,' +
        ' .bpx-player-container, #bilibili-player, .mgtv-player, #movie_player, .html5-video-player,' +
        ' .dplayer, .artplayer, .art-video-player, .jwplayer, .video-js, .plyr, .MacPlayer, #player-con, #mplayer,' +
        ' ys-player, [class*="videoPlayer" i], [class*="video-player" i], .p-video-left';

    function playerBox() {
        let r = null;
        try {
            const vids = Array.from(document.querySelectorAll('video'));
            try { const sv = queryVideoAny(); if (sv && vids.indexOf(sv) < 0) vids.push(sv); } catch (e) {}
            for (let i = 0; i < vids.length; i++) {
                const v = vids[i];
                if (v.paused && v.readyState < 2) continue;
                const b = v.getBoundingClientRect();
                if (b && b.width > 120 && b.height > 80) { r = b; break; }
            }
            if (!r) {
                for (let i = 0; i < vids.length; i++) {
                    const b = vids[i].getBoundingClientRect();
                    if (b && b.width > 120 && b.height > 80) { r = b; break; }
                }
            }
            if (!r) {
                const box = document.querySelector(SITE_BOX_SEL);
                if (box) {
                    const b = box.getBoundingClientRect();
                    if (b && b.width > 120 && b.height > 80) r = b;
                }
            }
        } catch (e) { /* ignore */ }
        if (!r) return { left: 0, top: 0, width: rawViewportWidth(), height: rawViewportHeight(), fs: false };
        return { left: r.left, top: r.top, width: r.width, height: r.height, fs: false };
    }

    let refBoxCache = null;
    let refBoxAt = 0;
    function refBox() {
        const now = Date.now();
        if (refBoxCache && now - refBoxAt < 100) return refBoxCache;
        refBoxAt = now;
        if (isFullscreen()) {
            refBoxCache = { left: 0, top: 0, width: rawViewportWidth(), height: rawViewportHeight(), fs: true };
        } else {
            refBoxCache = playerBox();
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

    // ---------- 标题层容器：尺寸与参照系一致，超出即裁掉 ----------
    let boxFrame = null;
    function ensureBoxFrame() {
        const b = refBox();
        const host = frameHostFor();
        if (!boxFrame || !boxFrame.isConnected) {
            boxFrame = document.createElement('div');
            boxFrame.id = 'evt-box-frame';
            host.appendChild(boxFrame);
        }
        if (boxFrame.parentElement !== host) {
            try { host.appendChild(boxFrame); } catch (e) { /* ignore */ }
        }
        const st = boxFrame.style;
        st.setProperty('position', 'fixed', 'important');
        // v12.6.14：非全屏以播放窗口为准（playerBox），全屏以整屏为准；标题竖排用 fixed 贴播放器矩形
        const winFrame = !isPosFullscreen();
        if (winFrame) {
            // 播放器矩形作为裁剪/参照；标题本身 fixed，纵向不逃出此框语义
            st.setProperty('left', Math.round(b.left) + 'px', 'important');
            st.setProperty('top', Math.round(b.top) + 'px', 'important');
            st.setProperty('width', Math.round(b.width) + 'px', 'important');
            st.setProperty('height', Math.round(b.height) + 'px', 'important');
            st.setProperty('contain', 'none', 'important');
            st.setProperty('overflow', 'visible', 'important');
        } else {
            st.setProperty('left', Math.round(b.left) + 'px', 'important');
            st.setProperty('top', Math.round(b.top) + 'px', 'important');
            st.setProperty('width', Math.round(b.width) + 'px', 'important');
            st.setProperty('height', Math.round(b.height) + 'px', 'important');
            st.setProperty('contain', 'layout paint', 'important');
            st.setProperty('overflow', 'hidden', 'important');
        }
        st.setProperty('pointer-events', 'none', 'important');
        st.setProperty('margin', '0', 'important');
        st.setProperty('padding', '0', 'important');
        st.setProperty('border', '0', 'important');
        st.setProperty('background', 'transparent', 'important');
        st.setProperty('z-index', winFrame ? '99999' : '2147483646', 'important');
        return boxFrame;
    }

    // 单列能排多少个字：折列线 = 参照底边。shrink 是实测溢出后的回退格数
    // v12.6.17：全屏/非全屏满高排字（顶 0 + 底 0），与 0% 贴顶 / 100% 贴底一致
    function verticalColCapacity(fs, text, shrink) {
        const vh = viewportHeight();
        if (!vh) return 1;
        // v10.1.11：back 允许为负 —— 实测首列没排到屏幕底（字格估小了）时可以多塞一格
        const back = shrink == null ? perColShrink : shrink;
        const content = Math.max(1, vh - VERT_MARGIN_BOTTOM);
        const step = verticalStep(fs, text);
        return Math.max(1, Math.floor(content / step) - back);
    }

    // 屏宽内最多并排几列（列宽 = line-height = 字号 + 列间距）
    function verticalMaxCols(fs) {
        const vw = viewportWidth();
        if (!vw) return 1;
        const colW = Math.max(1, Math.round(fs) + Math.max(0, Number(config.columnGap) || 0));
        // 手机端竖排最多 3 列，避免挤占过多画面
        return Math.max(1, Math.min(3, Math.floor((vw * 0.78 - 16) / colW)));
    }

    // 当前应显示的「剧名 / 集数」，与 updateTitle 同一口径（纯函数，任何重绘时机都能取到最新文本）
    // v12.9.1.2.0：轮换开启时按 rotatePhase 过滤——0 只出剧名，1 只出集数/副标题
    function currentParts() {
        let ep = detectState ? detectState.episode : '';
        let ti = detectState ? detectState.title : '';
        let sub = detectState ? (detectState.subtitle || '') : '';
        // 标题里仍粘着「剧名24 / 剧名第24集」时拆出集数，避免轮换只有主标题
        try {
            if ((!ep || !String(ep).trim()) && ti) {
                let m = String(ti).match(/^([\u4e00-\u9fff·•．.]{2,24}?)\s*第\s*0*(\d{1,4})\s*([集话期章])\s*$/);
                if (!m) m = String(ti).match(/^([\u4e00-\u9fff·•．.]{2,24}?)\s*0*(\d{1,4})\s*$/);
                if (m) {
                    const nm = m[1].replace(/[·•．.\s]+$/g, '').trim();
                    const n = parseInt(m[2], 10);
                    const unit = m[3] || '集';
                    if (nm.length >= 2 && n >= 1 && n <= 9999) {
                        ti = nm;
                        ep = '第' + n + unit;
                    }
                }
            }
        } catch (e) {}
        try {
            // 滚动开启时展示完整文案（剧名+集数+副标题），不按轮换相位过滤
            const scrolling = config && config.scrollLongTitle !== false;
            if (!scrolling && config && config.rotateDisplay && (config.displayMode === 'both' || !config.displayMode)) {
                const hasTitle = !!(ti && String(ti).trim());
                const hasSec = !!( (ep && String(ep).trim()) || (sub && String(sub).trim()) );
                if (hasTitle && hasSec) {
                    if (rotatePhase === 0) {
                        ep = '';
                        sub = '';
                    } else {
                        ti = '';
                    }
                }
            }
        } catch (e) {}
        return { title: cleanTitleSeason(ti, ep), episode: ep, subtitle: sub };
    }

    let lastLayoutKey = '';
    let lastLayoutBase = '';
    let layoutElRef = null;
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

    let perColShrink = 0;   // 实测溢出后每列再少排几格
    let verifyGuard = false;
    let settleTimer = null;
    let lastClampHeight = 0;
    let lastClampFs = 0;

    function verticalLayoutBaseKey(fs, text) {
        return [Math.round(fs), viewportHeight(), viewportWidth(),
            Math.max(0, Number(config.columnGap) || 0),
            String(config.columns == null ? 'auto' : config.columns),
            config.compactEp === false ? 0 : 1,
            config.centerRestCols === false ? 0 : 1,
            config.verticalDir === 'rl' ? 'rl' : 'lr',
            config.layout,
            effectiveLayout(text) === 'vertical' ? 'v' : 'h',
            text || ''].join('|');
    }

    // 标题重排（横排/竖排共用）：字号 / 屏高 / 屏宽 / 列间距 / 列数模式 / 文本任一变化都按新参数重新切列。
    // 竖排首列始终按「屏幕底部」满列切分，所以放大字号只会多折一列，不会把字顶出屏幕。
    function relayoutTitleIfNeeded(fs, text, title, episode, subtitle) {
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
        renderTitleParts(title, episode, fs, subtitle);
        lastRenderedDomText = titleEl.textContent;
    }

    // 实测兜底：字格估算与真实字体度量有偏差时，整块仍可能高过可用高度；
    // 每列少排一格（最多 3 次）重排，保证列底停在参照底，绝不溢出。
    // v12.6.17：可用高 = 满高 vh
    function verifyVerticalFit(fs) {
        if (!titleEl || verifyGuard) return;
        const vh = viewportHeight();
        if (!vh) return;
        const avail = Math.max(40, vh);
        const h = titleEl.getBoundingClientRect().height || 0;
        if (!h || h <= avail + 2) return;
        if (perColShrink >= 3) return;
        perColShrink += 1;
        verifyGuard = true;
        requestAnimationFrame(function () {
            verifyGuard = false;
            if (!titleEl) return;
            applyTitleStyle(true);
        });
    }

    // 首帧量高度时，内联字位（.evt-ep-digits）与字体度量可能还没定稿，
    // 高度会比最终值少一截（表现为整块位置偏高、列底悬空）。
    // 布局稳定后再量一次：高度变了就整套重排重定位，保证列底真的贴住屏幕底。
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

    // 竖排定位：不再估算高度，直接用真实渲染高度量；整块底边永远不越过屏幕底，
    // 折列后第一列从顶部边距开始一路排到屏幕底（而不是停在播放条上方）。
    function clampVerticalTitleTop(fs) {
        if (!titleEl || effectiveLayout() !== 'vertical') return;
        // v12.6.16：全屏/非全屏统一贴顶→贴底线性映射（取消 85% 提前钉底、居中估算）
        // 非全屏参照播放窗口；全屏参照整屏（boxFrame）
        const winMode = !isPosFullscreen();
        const pb = winMode ? playerBox() : null;
        const boxTop = winMode ? Math.round((pb && pb.top) || 0) : 0;
        const boxH = winMode
            ? Math.max(1, Math.round((pb && pb.height) || viewportHeight() || rawViewportHeight()))
            : Math.max(1, viewportHeight() || rawViewportHeight());
        if (!boxH) return;

        const pp = posParams();
        const oy = pp.oy;
        const oyPx = pp.oyPx;

        // v6.8.72：高度向上取整，避免小数高度四舍五入后整块底边越过底边 1~2px
        const h = Math.max(1, Math.ceil(titleEl.getBoundingClientRect().height || 0));
        // v12.6.17：0% = 紧贴顶（minTop=boxTop），100% = 紧贴底（top = boxTop + boxH - h）
        const minTop = boxTop;
        const maxTop = Math.max(minTop, boxTop + boxH - h);
        const range = maxTop - minTop;
        let absTop = Math.round(minTop + range * Math.max(0, Math.min(100, oy)) / 100 + oyPx);
        if (absTop > maxTop) absTop = maxTop;
        if (absTop < minTop) absTop = minTop;

        // 非全屏 fixed 用视口坐标；全屏 absolute 相对 boxFrame（top 从 0 起）
        if (winMode) {
            titleEl.style.setProperty('position', 'fixed', 'important');
            titleEl.style.setProperty('top', absTop + 'px', 'important');
        } else {
            // 全屏：boxFrame 已铺满全屏，top 用相对框内坐标
            const localTop = Math.max(0, absTop - boxTop);
            titleEl.style.setProperty('position', 'absolute', 'important');
            titleEl.style.setProperty('top', localTop + 'px', 'important');
        }
        titleEl.style.setProperty('bottom', 'auto', 'important');
        titleEl.style.setProperty('transform', 'none', 'important');
        titleEl.dataset.epTopClamped = '1';
        stableTitleTop = absTop;
        lastClampHeight = 0;
        scheduleClampRecheck(fs, h);
    }

    function applyTitleStyle(forcePaint) {
        if (!titleEl) return;
        // v10.2.1：华人站播放器帧内不再自行上样式/定位。
        // 帧内统一由父页镜像绘制（paintFrameLocalTitle），否则同一文档会出现第二份标题与父页叠字。
        if (isInPlayerFrame() && isHuarenHost()) return;
        // v10.2.5：画面在谁手里，谁画。另一种文档一律不画，避免「一层正常 + 一层镜像」。
        // 跨域帧读不到父页、且本帧也无播放器表面（画面在更深层）→ 帧内隐藏
        if (frameYieldsToParent() || parentShouldYieldToFrame() || (isInPlayerFrame() && !ownDocHasPlayerSurface()) || crossOriginFrameYieldsWhenNotFullscreen()) {
            try {
                titleEl.style.setProperty('display', 'none', 'important');
                titleEl.style.setProperty('opacity', '0', 'important');
            } catch (e) {}
            return;
        }
        const theme = getTheme();
        const isFS = isFullscreen();
        lastFsState = isFS;

        // v4.1 关键修复 3：可见性一次算清，直接写进 cssText。
        // 旧实现是 cssText 里先写 opacity:0，再靠两层 requestAnimationFrame 补成 1；
        // 而爱奇艺每 800ms 就重新执行一次 applyTitleStyle，浏览器后台节流 / rAF 未触发时
        // 元素就长期停在 opacity:0，表现同样是“全屏不显示”。
        // v4.2：overlayHasText 为 false（剧名和集数都没识别出来）时整块隐藏，
        // 而不是留一个只有背景没有字的空框挂着。
        const visible = isTitleVisibleNow(isFS);
        // 切页时曾 visibility:hidden，有字且应显示时恢复
        try {
            if (visible && titleEl && overlayHasText) {
                titleEl.style.removeProperty('visibility');
            }
        } catch (e) {}
        // v12.8.0.7.4：标题层不再抢任何指针事件。
        // 旧逻辑在「非全屏 + 触摸手势」时给标题 pointer-events:auto，竖排队列贴右缘且底边留白为 0，
        // 正好压住播放器右下角控制条（全屏按钮所在位置）—— tv.cctv.com 这类 video.js 播放器上
        // 表现为「点全屏没反应、进不了全屏」。双击隐藏改由 bindTitleTouch 在 document 层按矩形命中判断。
        const interactive = false;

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
        relayoutTitleIfNeeded(fs, textNow, partsNow.title, partsNow.episode, partsNow.subtitle);
        applyEpisodeFontSize();

        // v6.8.41：竖排单列可用高度：顶端 45px ～ 底端 0px（max-height: 100vh-45px）。
        // 单列（含固定单列）超出后由 max-height 自动折列；多列固定布局仍按字号保证 N 列。
        const fixedColsForCss = columnCountResolved();
        const verticalAutoWrap = !fixedColsForCss || fixedColsForCss === 1 || titleWrapFallback;
        // v12.6.17：max-height 满高，与 0% 贴顶 / 100% 贴底一致
        const maxHeightCSS = isVertical
            ? (layoutColsMode ? 'none' : (verticalAutoWrap
                ? Math.max(40, viewportHeight()) + 'px'
                : 'none'))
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

        const textLen = verticalCellCount(textNow);
        const latinMode = isMostlyLatinTitle(textNow);
        // v12.6.6.0.0：定位参数按「当前是否全屏 + 非全屏单独设置」取；指纹里放生效值，改窗口档也会立刻重绘
        // v12.8.0.2.0：再按当前排版（竖/横）取对应垂直位置档
        const pp = posParams(isFS, isVertical);
        const styleKey = [
            visible ? 1 : 0, paintOpacity, isFS ? 1 : 0, isVertical ? 1 : 0,
            fs, textLen, fixedColsForCss || 0, titleWrapFallback ? 1 : 0, layoutColsMode ? 1 : 0,
            config.position, config.theme, config.color, config.fontWeight,
            config.rainbowText ? 1 : 0, config.rainbowStyle || '',
            pp.oy, pp.oyPx, pp.oxPx, pp.win ? 1 : 0, config.bgOpacity,
            latinMode ? 1 : 0, config.orientation || '',
            // v12.1.0.0.0：参照框变了（进/出全屏、播放窗口尺寸变化）必须重排
            refBox().fs ? 1 : 0, refLeft(), refTop(), viewportWidth(), viewportHeight(),
        ].join('|');
        if (!forcePaint && styleKey === stableStyleKey && titleEl.dataset.epTopClamped === '1' && !latinMode) {
            try { ensureBoxFrame(); } catch (e) { /* ignore */ }
            try {
                const hostNow = titleEl.parentElement;
                const fsNow = getNativeFullscreenElement();
                if (fsNow && hostNow !== fsNow) {
                    // 宿主不在全屏树内，继续完整重绘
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
        const rainbowBgCSS = colsBgSink
            ? (rainbowOn
                ? 'background-image: none !important; background: transparent !important; -webkit-background-clip: border-box !important; background-clip: border-box !important;'
                : 'background: transparent !important;')
            : (rainbowOn ? rainbowBackgroundCss(isVertical, bgStyle) : `background: ${bgStyle} !important;`);
        const rainbowFgCSS = rainbowOn
            ? 'color: transparent !important; -webkit-text-fill-color: transparent !important;'
            : `color: ${config.color} !important;`;
        const rainbowShadowCSS = rainbowOn
            ? 'text-shadow: none !important; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.75)) !important;'
            : `text-shadow: ${theme.textShadow} !important;`;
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
                // v10.0.4：以屏幕底为准（不避让播放条），底距 14px→6px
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
                ? 'min(28vw, 260px)'
                : 'min(52vw, 400px)';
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
        const isYt = /youtube\.com$|youtu\.be$/i.test(location.hostname);
        // v10.0.4：压到播放条上——YouTube 页面控制条 z-index≈60，45 会被压住；全屏 90→95，仍低于官方 CC 100
        const baseZ = isYt
            ? (isFS ? 95 : 65)
            : (isFS ? 2147483647 : 99998);

        // 竖排：左/右贴边，居中则水平居中；高位置用 bottom 锚定。
        // v6.7.8：竖排也吃 offsetXPx。
        // v12.6.13：非全屏竖排只写水平，纵向交给 clampVerticalTitleTop（fixed + 窗口坐标）
        let sidePin;
        const winPosMode = !isPosFullscreen();
        if (isVertical) {
            // v12.6.16：纵向一律由 clamp 负责（贴顶→贴底），sidePin 只管水平
            const nearBottom = false;
            if (pos === 'center') {
                if (winPosMode) {
                    sidePin = `left: calc(50% + ${oxPx}px) !important;
            right: auto !important;
            transform: translateX(-50%) !important;`;
                } else if (nearBottom) {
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
                if (winPosMode) {
                    sidePin = `right: 0 !important;
            left: auto !important;
            margin-right: ${sideMargin};`;
                } else if (nearBottom) {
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
                if (winPosMode) {
                    sidePin = `left: 0 !important;
            right: auto !important;
            margin-left: ${sideMargin};`;
                } else if (nearBottom) {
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
            // 横排：定位交给 extraCSS（hAlign+vAlign），不写死 left:50%，避免与靠边/偏移互相覆盖
            sidePin = '';
        }

        titleEl.style.cssText = `
            position: absolute !important;
            ${sidePin}
            width: ${isVertical ? 'fit-content' : 'auto'};
            box-sizing: border-box !important;
            max-width: ${isVertical ? '78%' : ((pos === 'left' || pos === 'right') ? 'min(28%, 260px)' : 'min(52%, 400px)')};
            writing-mode: ${isVertical ? (config.verticalDir === 'rl' ? 'vertical-rl' : 'vertical-lr') : 'horizontal-tb'} !important;
            text-orientation: upright !important; /* 文字数字默认直立；仅 .evt-sym 在关闭竖立时用 mixed */
            font-size: ${fs}px !important;
            line-height: ${isVertical ? fs + (Number(config.columnGap) || 0) : Math.round(fs * 1.35)}px;
            font-weight: ${config.fontWeight} !important;
            ${rainbowFgCSS}
            ${rainbowBgCSS}
            padding: ${colsBgSink ? '0' : (isVertical ? '20px 8px 4px' : '8px 16px')} !important;
            border-radius: ${!isVertical
                ? '0'
                : (pos === 'center' ? '999px' : (pos === 'left' ? '0 12px 12px 0' : '12px 0 0 12px'))} !important;
            pointer-events: none !important; /* v12.8.0.7.4：永不遮挡站点控制条 */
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
            transition: opacity 0.55s ease, writing-mode 0.45s ease, letter-spacing 0.45s ease, padding 0.45s ease, max-width 0.45s ease, border-radius 0.45s ease;
            display: ${visible ? (layoutColsMode ? 'flex' : 'block') : 'none'};
            ${layoutColsMode ? `flex-direction:column !important; align-items:flex-start !important; gap:${Math.max(0, Number(config.columnGap) || 0)}px !important;` : ''}
            opacity: ${paintOpacity};
            max-height: ${maxHeightCSS};
            overflow: ${isVertical ? 'visible' : 'hidden'};
            ${extraCSS}
        `;

        // 双列/多列：把背景/内边距/圆角落到每列，外层只做定位容器（避免加深透明度后列间出现连片黑条）
        try {
            if (typeof applyColumnBackgrounds === 'function') applyColumnBackgrounds(colsBgSink, isVertical, bgStyle, rainbowOn, pos);
        } catch (e) {}

        // 全屏时 overlay 必须待在 fullscreenElement 内部（top layer），
        // 退出全屏再自动搬回 body —— 旧版钉死在 body 是本次 bug 的根因。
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

        // v12.6.13：非全屏竖排由 clamp 写成 fixed 贴窗口；全屏仍 absolute 相对 boxFrame
        if (!isPosFullscreen() && isVertical) {
            titleEl.style.setProperty('position', 'fixed', 'important');
        } else {
            titleEl.style.setProperty('position', 'absolute', 'important');
        }

        if (isVertical) {
            clampVerticalTitleTop(fs);
            // v6.8.70：实测高度兜底 —— 字格估算与真实字体度量有偏差时少排一格重切，绝不让字溢出屏幕底
            verifyVerticalFit(fs);
        } else {
            delete titleEl.dataset.epTopClamped;
            fitHorizontalTitle(fs);
        }
        // v12.9.1.3.0：长副标题/集数/期数等 → 单列从上到下滚动
        try { applyLongTitleScroll(); } catch (e) {}
        // v6.8.72：盒子高度后续再变（字体/列数定稿）时也要重新贴底
        watchTitleSize();
    }

    // v6.8.51：横排到行数上限后不再往下堆行，逐步（每次 1px，最低 10px）缩小字号，
    // 直到整条标题（含集数）完整落在视口内，不再被裁掉或压到播放条以外。
    function fitHorizontalTitle(fs) {
        if (!titleEl) return;
        const vh = viewportHeight();
        if (!vh) return;
        const oy = posParams().oy;
        // v6.8.70：自动转横排是贴屏幕底部放的，文字往上长 —— 溢出方向按「顶部」判断
        const nearBottom = oy >= 78 || config.layout === 'vertical';
        const base = Math.round(fs);
        let cur = base;
        const minFs = 10;
        for (let i = 0; i < 80; i++) {
            const r = titleEl.getBoundingClientRect();
            if (!r.height) break;
            const overBottom = !nearBottom && r.bottom > refTop() + vh - 4;
            const overTop = nearBottom && r.top < 4;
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
        const oyAnim = posParams().oy;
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
            '[class*="webHead_title" i]', '[class*="webLongHead" i]',
            '[class*="videoListItem_title" i]', '[class*="main-title" i]',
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
            '.player-play-title', '[class*="player-play-title" i]', '[class*="play-title" i]',
            '[class*="title_text" i]', '[class*="title-label" i] h2',
            '[class*="title" i] h1', '[class*="title" i] h2', 'h1',
        ],
        youku: ['[class*="title-doc" i] h1', '[class*="video-title" i] h1', '[class*="title" i] h1', 'h1'],
        bilibili: [
            '[class*="mediaTitle" i]', '[class*="mediainfo_mediaTitle" i]',
            '.mediainfo_mediaTitle', '.media-title',
            '#viewbox_report h1', '.video-title', '.v-title', '.tit',
            '[class*="video-title" i]', '[class*="title" i] h1', 'h1',
        ],
        mgtv: ['[class*="info-title" i] h1', '[class*="title" i] h1', 'h1'],
        youtube: [
            // Shorts 竖滑流标题
            'ytd-reel-video-renderer[is-active] h2.ytShortsVideoTitleViewModelShortsVideoTitle',
            'ytd-reel-video-renderer[is-active] h2',
            'yt-shorts-video-title-view-model h2',
            'h2.ytShortsVideoTitleViewModelShortsVideoTitle',
            'ytd-reel-player-header-renderer h2',
            '[class*="ShortsVideoTitle" i]',
            // 普通 watch 页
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
        // document.title 形如「多喜一家人-01-免费在线观看-酷播」
        kubb: [
            '.player-title', '.player-title-bar',
            '[class*="player-title" i]', '[class*="player-title-bar" i]',
            '.title-text', '[class*="video-title" i]', 'h1',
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
        // 乐视：PC 版 www.le.com 剧名在 div.juji_bar.j_jujiName；
        // 移动版 lefun.le.com（Vue SPA）剧名在播放器顶部条 .playerContainer .playerTop .playerTitle。
        letv: [
            '.playerContainer .playerTop .playerTitle',
            '.playerTitle', '[class*="playerTitle" i]',
            'div.juji_bar.j_jujiName', '[class*="juji_bar" i]',
            '[class*="jujiName" i]', '.firstTitleBox', 'div.hv_topbar',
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
        // WeTV：侧栏剧名 / 播放区标题；避免带营销尾巴的 og:title
        wetv: [
            '[class*="play-title" i]', '[class*="PlayTitle" i]',
            '[class*="album-title" i]', '[class*="video-title" i]',
            '[class*="title" i] h1', 'h1',
        ],
        // 央视频：电脑版播放器信息条剧名 + 移动版（w./m.yangshipin.cn）播放页简介区剧名
        yangshipin: [
            'div.p-video-intro-program', '.p-video-intro-program',
            '[class*="p-video-intro" i] [class*="program" i]',
            '[class*="p-video-intro-title" i]', 'div.p-video-intro',
            '.video-main-l-title', '[class*="video-main-l-title" i]',
            'div.title.overflow-1', '[class*="video-main-l" i] [class*="title" i]',
            'span.p-video-card-item-title-text',
        ],
        // 唐人街影院 trvod.com（海螺 conch / hl-*）
        trvod: [
            'span.hl-infos-title', '.hl-infos-title',
            'span.hl-mob-name', '.hl-mob-name',
            'li.hl-vod-name h2', '.hl-vod-name h2',
            '.hl-full-title', '.hl-player-title', '.hl-ma-title',
            '[class*="hl-infos-title" i]', '[class*="hl-mob-name" i]',
            'h1', 'h2',
        ],
        // VS影视 vs630.com（FeiFeiCMS）
        vs630: [
            'a.re-main-title-text', '.re-main-title-text',
            '.media-heading a', '.media-heading',
            '[class*="re-main-title" i]',
            'h1', 'h2',
        ],
        // 大地影院 guotaijiu.shop（eWave MacCMS）
        guotaijiu: [
            '.player-tips-title', '.player-tips-title.text-row-2',
            '.ewave-player-footer a[data-name]',
            '.breadcrumb a[itemprop="item"]',
            '.vod-player', '[class*="player-tips-title" i]',
            'h1', 'h2',
        ],
        // 欧乐影院 olevod.com（SPA，优先页面标题/og）
        olevod: [
            '[class*="video-title" i]', '[class*="play-title" i]',
            '[class*="vod-title" i]', '[class*="detail-title" i]',
            'h1', 'h2',
        ],
        // 泥巴影院 nbyy.cc
        nbyy: [
            'h1', '[class*="video-title" i]', '[class*="play-title" i]',
            '[class*="detail-title" i]', '[class*="mod-title" i]',
            'h2',
        ],
        generic: [
            // MacCMS / 海螺等常见播放页标题
            '.MacPlayer .title', '#play_title', '.player-title-bar', '.hl-player-title',
            '.hl-ma-title', '.myui-player__title', '.stui-player__title',
            'span.hl-infos-title', '.hl-infos-title', 'span.hl-mob-name', '.hl-mob-name',
            'a.re-main-title-text', '.re-main-title-text', '.player-tips-title',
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
        if (/sohu\.com$/i.test(h)) return 'sohu';
        if (/le\.com$/i.test(h)) return 'letv';
        if (/pptv\.com$/i.test(h)) return 'pptv';
        // 聚合 MacCMS / 海螺系：唐人街、VS影视、大地、欧乐、泥巴等
        if (/(^|\.)trvod\.com$/i.test(h)) return 'trvod';
        if (/(^|\.)vs630\.com$/i.test(h)) return 'vs630';
        if (/(^|\.)guotaijiu\.shop$/i.test(h)) return 'guotaijiu';
        if (/(^|\.)olevod\.com$/i.test(h)) return 'olevod';
        if (/(^|\.)nbyy\.cc$/i.test(h)) return 'nbyy';
        return 'generic';
    }

    // 站点名尾巴 / 段内噪音 / 整段元信息
    const SITE_TAIL_RE = /[-—|_]\s*[^-—|_]{0,28}(爱奇艺|iqiyi|腾讯视频|v\.qq|优酷|youku|哔哩哔哩|bilibili|bili|芒果\s*TV|mgtv|搜狐视频|乐视|PP视频|PPTV|聚力视频|pptv|YouTube|Netflix|NETFLIX|Anime-Complete|HDOfficial|OnDemandChina|ODC影视|爱壹帆|iyf\.tv|酷播|kubb\.tv|唐人街影院|trvod|chinatownfilm|szctv|iQIYI|iQ\.com|iq\.com|VS影视|vs630|大地影院|欧乐影院|olevod|泥巴影院|nbyy)[^-—|_]{0,24}$/i;
    const NOISE_WORDS = /(在线观看|全网上线|热播中|完整版|高清版?|超清|蓝光|独播|独家|免费观看|预告片?|花絮|片花|4K|HDR|VIP|会员|Anime-Complete|HDOfficial|VersionWatch\s*Online|Watch\s*Online|Full\s*Episode|更多信息|查看详情|查看更多|更多简介|简介详情)/gi;
    // 详情按钮类噪声：iq.com 标题区会把「更多信息 / 查看详情」按钮文字一并拼进 textContent。
    // 中文词不能加 \b（中文与空格之间无 \w/\W 边界，\b 会让整段失配），直接按词面全局剥离。
    const INFO_BTN_RE = /(更多信息|查看详情|查看更多|更多简介|简介详情|详情简介|more\s+info|more\s+details|see\s+more|view\s+more)/gi;
    const NOISE_SEG_EXACT = /^(爱奇艺|iqiyi|腾讯视频|v\.qq|优酷|youku|哔哩哔哩|bilibili|bili|芒果\s*tv|mgtv|搜狐视频|乐视|PP视频|PPTV|聚力视频|youtube|netflix|ondemandchina|爱壹帆|酷播|kubb|iq|iq.com|iqiyi|iQIYI|唐人街影院|trvod|szctv|在线观看|在线播放|全集|完整版|高清版?|超清|蓝光|独播|独家|免费观看|免费在线观看|手机观看|电视剧|电视连续剧|网络剧|剧场|动漫|综艺|综艺节目|综艺剧场|纪录片|电影|预告|花絮|片花|4k|hdr|vip|会员|高清完整版视频在线观看|完整版视频在线观看|高清正版视频在线观看|高清免费在线观看|更多信息|查看详情|more\s+info)$/i;
    const NOISE_SEG_SUB = /(在线观看|在线播放|完整版|高清完整版|高清正版|高清免费|高清|超清|蓝光|独播|独家|免费观看|免费在线观看|手机观看|电视剧|电视连续剧|综艺(节目)?|动漫|纪录片|花絮|预告|片花|剧场|全集|套装|视频在线观看)$/i;

    // 选集器范围/统计类 UI 标签（「播放列表 1-26」「全26集」），不是剧名/副标/选集项
    const NOISE_SEG_RANGE = /^(?:播放列表|播放列表范围|选集列表|剧集列表|分集列表|节目列表|选集范围|播放单)(?:\s*\d{1,4}\s*[-–—~至到]\s*\d{1,4})?$|^(?:全|共|更新至|更至|更新到|连载至)\s*\d{1,4}\s*[集话期章季]?(?:全)?$/i;
    const SUB_TITLE_NOISE_RE = /^(简介|详情|选集|弹幕|语言|清晰度|画质|音效|倍速|字幕|更多|收藏|下载|分享|客户端|登录|会员|VIP|SVIP|观看|播放|本地记录|播放记录|历史记录|观看记录|本地收藏|我的收藏|记录)$/i;

    function isNoiseSeg(s) {
        const t = String(s || '').trim();
        if (NOISE_SEG_EXACT.test(t) || NOISE_SEG_SUB.test(t) || NOISE_SEG_RANGE.test(t)) return true;
        // PPTV 尾巴残留段（「)_电视剧_高清在线观看-PP视频-原PPTV聚力视频」「原PPTV聚力视频」）：含站点标识且混营销/类型词，判噪声
        return /(PP视频|PPTV|聚力视频)/i.test(t) && /(在线观看|在线播放|高清|电视剧|电视连续剧|综艺|电影|纪录片|动漫|完整版|蓝光|超清|会员|VIP|聚力|原PPTV)/i.test(t);
    }

    // v11.9.0.4.2.95 / v12.8.0.2.7：推荐位/二创短视频板块名（非作品名）。JSON-LD 与各专用分支
    // 选择器都可能误取到这类卡片标题，统一在此过滤，避免「精彩短视频/猜你喜欢」成剧名。
    const CARD_JUNK_RE = /^(精彩短视频|精彩视频|短视频|精彩片段|精彩看点|精彩预告|预告片?|片花|花絮|精彩花絮|正片片段|相关推荐|相关视频|推荐视频|热门视频|猜你喜欢|猜你喜欢换一换|看过的人也爱看换一换|看过的人也爱看|相关明星|影评|网络暴力有害信息|高能剧透社|同系列视频|乐迷评论|更多视频|视频合集|热映大片|为你推荐|热门推荐|热播综艺|热播剧|免费专区)$/;
    // v11.9.0.4.2.97 / v12.8.0.2.11：推荐/明星/评论/合规提示类板块标题（常带「换一换」「(2)」等后缀），子串命中即判噪声，不当剧名或副标。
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
     * v12.6.9.0.0：YouTube 简介式标题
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

    function cleanTitle(raw) {
        const original = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!original) return '';
        // v12.6.20.0.0：先认「【#剧名】 集数 + 简介」结构，别把整段简介当剧名
        const bracket = parseBracketHashTitle(original);
        if (bracket) return attachEpisodeMarker(bracket.name + ' ' + bracket.ep);
        // v12.8：YouTube 常见「【2026最新电影】《#剧名 / English》剧情简介！…【频道】」
        let src = String(original);
        let themeName = '';
        // 书名号（《》/〈〉）里的片名最可靠（含「第N集」时也取书名，集数另析）
        // v12.9.1.4.0：【谍战】《风声 The Message》第01集—— → themeName=风声
        const bookM0 = src.match(/[《〈]([^》〉]{2,48})[》〉]/);
        if (bookM0) {
            let inner0 = bookM0[1].trim();
            if (inner0 && !/^\d+$/.test(inner0)) {
                const cn0 = inner0.match(/^[\u4e00-\u9fff·•．.]{2,24}/);
                if (cn0) inner0 = cn0[0].replace(/[·•．.]+$/g, '').trim();
                if (inner0.length >= 2) themeName = inner0;
            }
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
        const noRuntime = flat.replace(RUNTIME_TAIL_RE, '').trim() || flat;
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
    // 站点口号/宣传语不是剧名（央视频「有品质的视频社交媒体」等）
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
        '酷播', 'kubb', 'kubb.tv', 'iq', 'iq.com', 'iqiyi', 'iqiyi.com',
        '央视频', '央视网', 'yangshipin', 'yangshipin.cn', 'wetv', 'wetv.vip', 'wetv.com',
        '唐人街影院', 'trvod', 'vs影视', 'vs630', '大地影院', 'guotaijiu', '欧乐影院', 'olevod',
        '泥巴影院', 'nbyy', '泥巴']);

    function isJunkSource(text) {
        const t = String(text || '').replace(/\s+/g, ' ').trim();
        if (!t) return true;
        if (GENERIC_TITLE_RE.test(t)) return true;
        if (typeof SITE_SLOGAN_RE !== 'undefined' && SITE_SLOGAN_RE.test(t)) return true;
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
        return /^(第\s*\d{1,8}\s*[集话期]|P?\d{1,4})$/i.test(String(txt || '').trim());
    }

    function hasMeaningfulTitle(s) {
        return /[一-鿿A-Za-z]/.test(String(s || ''));
    }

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



    // 播放器标题区原文（剧名和集数常常写在同一行）
    function readHeadTexts() {
        const sels = SITE_TITLE_SELECTORS[pickSiteKey()] || [];
        const out = [];
        for (const sel of sels) {
            let nodes = [];
            try { nodes = Array.from(document.querySelectorAll(sel)).slice(0, 6); } catch (e) { continue; }
            for (const el of nodes) {
                // 跳过无障碍/视觉隐藏占位，避免 ODC「观看剧集」之类抢占剧名
                try {
                    const cls = String(el.className || '');
                    if (/screen-reader|sr-only|visually-hidden|aria-hidden/i.test(cls)) continue;
                    if (el.getAttribute('aria-hidden') === 'true') continue;
                } catch (e) {}
                const t = (titleTextWithoutNoise(el) || String(el.getAttribute('title') || '')).replace(/\s+/g, ' ').trim();
                if (t && t.length <= 160 && !isJunkSource(t) && out.indexOf(t) < 0) out.push(t);
            }
        }
        // v12.9.0.0.0：选择器全落空时用 document.title 兜底（乐视 fefun 等改版站点最常见）。
        // 站名尾巴由 cleanTitle 统一剥，噪声由 isJunkSource 挡，绝不会把「分类推荐」这类列表页当剧名常驻。
        try {
            const dt = String(document.title || '').replace(/\s+/g, ' ').trim();
            if (dt && dt.length <= 120 && !isJunkSource(dt) && out.indexOf(dt) < 0) out.push(dt);
        } catch (e) {}
        const og = document.querySelector('meta[property="og:title"], meta[name="twitter:title"]');
        if (og) {
            const t = String(og.getAttribute('content') || '').trim();
            if (t && t.length <= 160 && !isJunkSource(t)) out.push(t);
        }
        return out;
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
        // v6.8.49：第N季第M集/期 优先；单独的季号
        let m = t.match(/第\s*(\d{1,3})\s*季\s*第\s*(\d{1,4})\s*([集话期章])?/);
        if (m) return `第${m[1]}季第${m[2]}${m[3] || '集'}`;
        m = t.match(/第\s*(\d{1,3})\s*季(?!\s*第)/);
        if (m && !/第\s*\d+\s*[集话期章]/.test(t)) return `第${m[1]}季`;
        m = t.match(/第\s*(\d{1,8})\s*([集话期章])/);
        if (m) return `第${m[1]}${m[2]}`;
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
        m = t.match(/第\s*(\d{1,8})(?![\d])/);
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
            // MacCMS: /play/id-sid-ep.html | /vod-play/ | /gu-play/
            // 注意：部分站（如 vs630）末位为 0 基（17→第18集）；优先用标题里的「第N集」，URL 仅兜底
            m = path.match(/\/(?:vod-)?(?:gu-)?play\/[\w-]*?(\d+)[-_](\d+)[-_](\d+)(?:\.html)?/i);
            if (m) {
                const n = parseInt(m[3], 10);
                if (n >= 1 && n <= 2000) return '第' + n + '集';
                // 0 基：末位为 0 也合法（第1集）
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
            const rest = raw.replace(/[A-Za-z0-9]+/g, ' ').replace(/[\s\-–—_/.,()（）·•・‧|｜丨]+/g, ' ').trim();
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
            if (EN_MARKETING_WORDS.has(low) || EN_MARKETING_STRICT.test(low) || CN_GENRE_TOKEN.test(p) || isGenreOrMarketing(p)) enOrGenre++;
            else if (/^[A-Za-z]{1,3}$/.test(p)) enOrGenre++;
            else return false;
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
    // 营销标签剥除后：剧情简介整句保留，不在逗号处断句（避免「日军特务机关」半截题）
    function compactPlotTitle(s) {
        let t = String(s || '').replace(/\s+/g, ' ').trim();
        if (!t) return '';
        // 连续剥除前导营销/类型【】标签
        for (let i = 0; i < 4; i++) {
            const mm = t.match(/^[【\[]\s*([^】\]]{1,50})\s*[】\]]\s*/);
            if (!mm) break;
            const inner = (mm[1] || '').trim();
            let strip = false;
            try {
                if (typeof isMarketingBracketTag === 'function') strip = isMarketingBracketTag(inner);
                else if (typeof isEnMarketingTag === 'function') strip = isEnMarketingTag(inner);
            } catch (e) { strip = false; }
            if (!strip) {
                strip = /(?:\d{4}|最新|电影|電影|电视剧|FULL\s*MOV|HD|4K|预告|合集|全集|频道|影院)/i.test(inner);
            }
            if (!strip) break;
            t = t.slice(mm[0].length).trim();
        }
        t = t.replace(/^(?:full\s*movies?|full\s*moive|complete\s*series)(?:\s*[·•・‧]\s*[\u4e00-\u9fff]{1,8})?\s*/i, '').trim();
        // 尾部频道/合集标签、话题标签去掉，正文整句不动
        t = t.replace(/(?:\s*[【\[][^】\]]{0,40}[】\]])+\s*$/g, '').trim();
        t = t.replace(/(?:\s*#[\w\u4e00-\u9fff]+)+\s*$/g, '').trim();
        t = t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]+/gu, ' ').replace(/\s+/g, ' ').trim();
        // 不按逗号/顿号截断；仅当存在明确第二句（句号后仍是营销尾）时去掉尾句
        // 例：……生死对决。关注频道领会员 → 保留到句号
        const cut = t.search(/[。！？](?=[^。！？]{0,8}(?:关注|订阅|点赞|转发|合集|全集|高清|频道|公众号))/);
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
        if (/^(最新|爆款|热播)?(犯罪|动作|動作|爱情|悬疑|喜剧|战争|科幻|枪战|槍戰)*(电影|電影|大片|电视剧|网剧)?$/i.test(t) && t.length <= 12) return true;
        if (/(电影|電影|大片|电视剧|动作|動作|犯罪)/.test(t) && !/\d/.test(t) && t.length <= 10 && !/[的之与和]/.test(t)) {
            const stripped = t.replace(/最新|爆款|热播|犯罪|动作|動作|爱情|悬疑|喜剧|战争|枪战|槍戰|电影|電影|大片|电视剧|华语|華語/g, '');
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
        if (!episode) {
            const soloSeason = t.match(/第\s*(\d{1,3})\s*季(?!\s*第)/);
            if (soloSeason && !/第\s*\d+\s*[集话期章]/.test(t)) {
                episode = '第' + soloSeason[1] + '季';
                t = t.replace(soloSeason[0], ' ').replace(/\s+/g, ' ').trim();
            }
        }
        let epM = t.match(/第\s*0*(\d{1,4})\s*([集话期章])\s*([上下])?/);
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
        let m = t.match(/《\s*([^》]{2,48}?)\s*》/);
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
                    em = after.match(/^\s*第\s*0*(\d{1,4})\s*([集话期章])?\s*([上下])?/);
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
        m = t.match(/【\s*([\u4e00-\u9fff]{2,20})(?:\s+[A-Za-z][^】]*)?】/);
        if (m) {
            const title = m[1].trim();
            if (title.length >= 2 && !isJunkName(title) && !isGenreOrMarketing(title) && !/最新|爆款|热播|超好看|电视剧|電視劇|军旅|谍战|諜戰|首播|犯罪|悬疑/.test(title)) {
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

        // 3) 】后：中文名 + 可选 /英文 + 集数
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

    
    /** 短剧/漫剧标题：【短剧】名第N集 / 名-第N集 / Skip a Beat EP2 / Mini Drama */
    function extractShortDramaInfo(raw) {
        if (!raw) return null;
        let s = String(raw).replace(/\s+/g, ' ').trim();
        if (!s) return null;
        // 英文壳
        s = s.replace(/^(?:Watch\s+the\s+latest|Watch\s+now|Streaming\s+now|ENG\s*SUB|English\s*Sub(?:titles)?)\s*[:\-–]?\s*/i, '').trim();
        s = s.replace(/^(?:Mini\s*Drama|Short\s*Drama|Vertical\s*Drama)\s*[:\-–]?\s*/i, '').trim();
        // 类型标签
        // 勿用 /g 的 .test()：会推进 lastIndex，随后 replace 可能漏剥首个标签
        const TYPE_RE = /[【\[]?\s*(?:短剧|微短剧|竖屏短剧|漫剧|动态漫|短篇|Mini\s*Drama|Short\s*Drama)\s*[】\]]?/i;
        const hadType = TYPE_RE.test(s);
        s = s.replace(/[【\[]?\s*(?:短剧|微短剧|竖屏短剧|漫剧|动态漫|短篇|Mini\s*Drama|Short\s*Drama)\s*[】\]]?/gi, ' ').replace(/\s+/g, ' ').trim();
        // 第N集 / EP N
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
        t = String(t).replace(/[—–-]{2,}\s*$/g, '').replace(/\s+/g, ' ').trim();

        // v12.9.1.4.0：【类型】《中文 English》第01集—— → 剧名取书名号中文，集数取第N集
        try {
            let mTagBook = t.match(/^[【\[]\s*[^】\]]{1,24}\s*[】\]]\s*[《〈]\s*([^》〉]{2,48}?)\s*[》〉]\s*第\s*0*(\d{1,4})\s*([集话期章])?/);
            if (!mTagBook) mTagBook = t.match(/[《〈]\s*([^》〉]{2,48}?)\s*[》〉]\s*第\s*0*(\d{1,4})\s*([集话期章])?/);
            if (mTagBook) {
                let nm = mTagBook[1].replace(/\s+/g, ' ').trim();
                const cn = nm.match(/^[\u4e00-\u9fff·•．.]{2,24}/);
                if (cn) nm = cn[0].replace(/[·•．.]+$/g, '').trim();
                const n = parseInt(mTagBook[2], 10);
                const unit = mTagBook[3] || '集';
                if (nm.length >= 2 && n >= 1 && n <= 9999 && !isGenreOrMarketing(nm)) {
                    return { title: nm, episode: '第' + n + unit };
                }
            }
        } catch (e) {}

        // v12.9.1.5.7：【2026超好看电视剧】女亨爷24 | #赵丽颖 → 女亨爷 + 第24集
        try {
            let mTrail = t.match(/^[【\[]\s*[^】\]]{1,30}\s*[】\]]\s*([\u4e00-\u9fff·•．.]{2,24}?)\s*0*(\d{1,4})(?:\s*[|｜丨／/].*)?$/);
            if (!mTrail) mTrail = t.match(/^[【\[]\s*[^】\]]{1,30}\s*[】\]]\s*([\u4e00-\u9fff·•．.]{2,24}?)\s*第\s*0*(\d{1,4})\s*([集话期章])?/);
            if (!mTrail) mTrail = t.match(/(?:^|[\s】\]])([\u4e00-\u9fff]{2,16})\s*0*(\d{1,4})\s*(?:[|｜丨／/]|$)(?!\d)/);
            if (mTrail) {
                let nm = mTrail[1].replace(/\s+/g, ' ').trim();
                const cn = nm.match(/^[\u4e00-\u9fff·•．.]{2,24}/);
                if (cn) nm = cn[0].replace(/[·•．.]+$/g, '').trim();
                const n = parseInt(mTrail[2], 10);
                const unit = mTrail[3] || '集';
                if (nm.length >= 2 && n >= 1 && n <= 9999 && !isGenreOrMarketing(nm) && !/最新|超好看|电视剧|電視劇|电影|電影/.test(nm)) {
                    return { title: nm, episode: '第' + n + unit };
                }
            }
        } catch (e) {}

        // v12.9.1.5.0：2026最新電視劇[逐風客]▶ 05|二十年前 → 逐風客 + 第5集
        try {
            let mSq = t.match(/(?:^|[\s】\]])(?:\d{4})?\s*最新\s*(?:電視劇|电视剧|電影|电影|網劇|网剧)?\s*[【\[]\s*([^】\]]{2,24}?)\s*[】\]]\s*[▶►>]?\s*0*(\d{1,4})\b/);
            if (!mSq) mSq = t.match(/[【\[]\s*([\u4e00-\u9fffA-Za-z·•．.]{2,20}?)\s*[】\]]\s*[▶►>]?\s*0*(\d{1,4})\s*(?:[|｜丨／/]|$)/);
            if (!mSq) mSq = t.match(/[【\[]\s*([\u4e00-\u9fff]{2,16})\s*[】\]]\s*[▶►>]?\s*第?\s*0*(\d{1,4})\s*([集话期章])?/);
            if (mSq) {
                let nm = mSq[1].replace(/\s+/g, ' ').trim();
                const cn = nm.match(/^[\u4e00-\u9fff·•．.]{2,24}/);
                if (cn) nm = cn[0].replace(/[·•．.]+$/g, '').trim();
                const n = parseInt(mSq[2], 10);
                const unit = mSq[3] || '集';
                if (nm.length >= 2 && n >= 1 && n <= 9999 && !isGenreOrMarketing(nm)) {
                    return { title: nm, episode: '第' + n + unit };
                }
            }
        } catch (e) {}

        // 剥行首「2026最新電視劇」类营销前缀（无括号时）
        try {
            t = t.replace(/^(?:\d{4}\s*)?最新\s*(?:電視劇|电视剧|電影|电影|網劇|网剧|短劇|短剧)\s*/i, '').trim() || t;
        } catch (e) {}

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
            .replace(/[【\[]\s*(?:full|movie|moive|film|episode|episodes|drama|series|complete|hd|4k|1080p|720p|480p|official|trailer|teaser|clip|subtitled|eng\s*sub|dubbed|anime|cartoon|documentary|short|online|watch|free)(?:\s+(?:full|movie|moive|film|episode|hd|4k|1080p|720p|complete|series|official|trailer|sub|subtitled|dubbed|anime|short|clip|online|watch|free))*\s*[】\]]/gi, ' ')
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
        const book = t.match(/[《〈]([^》〉]{2,48})[》〉]/);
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
        // v6.8.49：第N季第M集/期 优先识别，并从正文剥离季集，避免季号并进剧名
        let seBody = body.match(/第\s*(\d{1,3})\s*季\s*第\s*0*(\d{1,4})\s*([集话期章])?/);
        if (seBody) {
            episode = '第' + seBody[1] + '季第' + parseInt(seBody[2], 10) + (seBody[3] || '集');
            body = body.replace(seBody[0], ' ').replace(/\s+/g, ' ').trim();
        }
        if (!episode) {
            const soloS = body.match(/第\s*(\d{1,3})\s*季(?!\s*第)/);
            if (soloS && !/第\s*\d+\s*[集话期章]/.test(body)) {
                episode = '第' + soloS[1] + '季';
                body = body.replace(soloS[0], ' ').replace(/\s+/g, ' ').trim();
            }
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
        if (bookTitle) {
            // v12.9.1.4.0：书名号内「中文 English」优先取中文段，避免竖排塞满英文
            let bt = bookTitle;
            const cnBt = bt.match(/^[\u4e00-\u9fff·•．.]{2,24}/);
            if (cnBt && /[A-Za-z]{3,}/.test(bt)) bt = cnBt[0].replace(/[·•．.]+$/g, '').trim();
            return { title: bt, episode };
        }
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
                    const n = epInfo.title || epInfo.index || epInfo.i || '';
                    const num = String(n).replace(/[^\d]/g, '');
                    if (num) {
                        const unit = /期/.test(String(epInfo.title || '')) ? '期' : '集';
                        episode = '第' + parseInt(num, 10) + unit;
                    }
                }
                const vd = st.videoData || st.video_data || null;
                if (vd && vd.title && !title) {
                    const parsed = extractWorkTitleAndEpisode(String(vd.title));
                    if (parsed.title) {
                        title = parsed.title;
                        if (parsed.episode) episode = parsed.episode;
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
                    const parsed = extractWorkTitleAndEpisode(String(el.textContent || '').replace(/\s+/g, ' ').trim());
                    if (parsed.title && parsed.title.length <= 24 && !isPureEpisodeLike(parsed.title) && !isJunkSource(parsed.title)) {
                        title = parsed.title;
                        if (parsed.episode && !episode) episode = parsed.episode;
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
        return { title, episode };
    }

    function getIqSpecialInfo() {
        // 爱奇艺国际站 www.iq.com
        // v6.8.66：页面常见「魅影神捕 > 第1集」，需同时取出剧名与集数，避免只剩「第1集」
        let raw = '';
        // v12.8.0.2.7：去掉 episode-title / EpisodeTitle 驼峰宽子串——会命中二创/推荐卡片的
        // episodeTitleBox（板块名「精彩短视频」），不是作品名。只留播放器头部类。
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

    // v12.7.2：YouTube 的「更多」详情视图会把页面 h1 换成描述/演员名（出现过只剩「沈腾」），
    // 所以优先读播放器静态数据（videoDetails / ytInitialData），实时 h1 次之，og:meta 最后兜底。
    function readYtVideoTitle() {
        // SPA 切视频后，首屏注入的 ytInitialPlayerResponse / ytplayer.config 不会刷新，
        // 仍指向上一部视频；校验静态数据 videoId 与当前 URL 的 v= /shorts/ 一致才采用，过期则回退实时 DOM/og。
        let curVid = '';
        try {
            const href = String(location.href || '');
            let m = href.match(/[?&]v=([\w-]{6,})/);
            if (!m) m = href.match(/\/shorts\/([\w-]{6,})/);
            if (!m) m = href.match(/\/embed\/([\w-]{6,})/);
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

    
    /** MacCMS / 海螺系聚合站：从 document.title + DOM 取剧名与集数 */
    function getMaccmsSpecialInfo() {
        const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim()
            .replace(SITE_TAIL_RE, '')
            .replace(/[-—|_]\s*(在线观看|免费观看|高清|完整版|全集).*$/i, '')
            .replace(/^(正在播放\s*[:：]?\s*)/i, '')
            .replace(/^(大陆剧|港台剧|韩剧|美剧|日剧|泰剧|电影|电视剧|综艺|动漫)\s*/i, '')
            .trim();
        let raw = '';
        // DOM 优先
        const sels = SITE_TITLE_SELECTORS[pickSiteKey()] || SITE_TITLE_SELECTORS.generic || [];
        for (const sel of sels) {
            try {
                const el = document.querySelector(sel);
                if (!el) continue;
                let x = clean(el.textContent || el.getAttribute('title') || el.getAttribute('data-name') || '');
                // 去掉集数尾巴留给 episode 字段
                x = x.replace(/\s*第\s*0*\d{1,4}\s*[集话期章].*$/i, '')
                    .replace(/\s*[-—|_]?\s*0*\d{1,4}\s*$/,'')
                    .replace(/[《》]/g, '').trim();
                if (x.length >= 2 && x.length <= 60 && !isJunkSource(x) && !isPureEpisodeLike(x)) {
                    raw = x; break;
                }
            } catch (e) {}
        }
        // document.title / og
        let page = clean(document.title || '');
        try {
            const og = document.querySelector('meta[property="og:title"]');
            const ot = og && og.getAttribute('content');
            if (ot) page = clean(ot) || page;
        } catch (e) {}
        // 从标题抽剧名《…》或「剧名第N集」
        let title = raw;
        let episode = '';
        const src = page || raw;
        let m = src.match(/《\s*([^》]{1,40})\s*》/);
        if (m && !title) title = m[1].trim();
        m = src.match(/第\s*0*(\d{1,4})\s*([集话期章])/);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 9999) episode = '第' + (n < 10 ? '0' + n : String(n)) + m[2];
        }
        // 标题形如「火场追凶」1 或 剧名-01
        if (!episode) {
            m = src.match(/[》\s]\s*0*(\d{1,4})\s*(?:集)?(?:在线|免费|$)/);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 9999) episode = '第' + (n < 10 ? '0' + n : String(n)) + '集';
            }
        }
        if (!title && src) {
            let t = src.replace(/第\s*0*\d{1,4}\s*[集话期章].*$/i, '')
                .replace(/[-—|_].*$/, '')
                .replace(/[《》]/g, '')
                .replace(/在线观看.*$/i, '')
                .trim();
            if (t.length >= 2 && t.length <= 40 && !isJunkSource(t)) title = t;
        }
        if (!episode) {
            try { episode = episodeFromUrl() || ''; } catch (e) {}
        }
        // vs630 等 0 基：URL 末位 17 且标题写第18集 → 已用标题；若只有 URL 且为 0 基，用 path+1
        if (!episode || episode === '第1集') {
            try {
                const path = location.pathname || '';
                const pm = path.match(/\/(?:vod-)?(?:gu-)?play\/[\w-]*?\d+[-_]\d+[-_](\d+)(?:\.html)?/i);
                if (pm) {
                    const idx = parseInt(pm[1], 10);
                    // 若标题已有更大集数则尊重标题；仅 URL 时：vs630 常见 0 基
                    if (!episode && /vs630/i.test(location.hostname) && idx >= 0 && idx <= 2000) {
                        const n = idx + 1;
                        episode = '第' + (n < 10 ? '0' + n : String(n)) + '集';
                    }
                }
            } catch (e) {}
        }
        if (!title) return { title: '', episode: '' };
        return { title, episode: episode || '' };
    }


    function getYoutubeSpecialInfo() {
        let raw = '';
        const href = String(location.href || '');
        const isShorts = /\/shorts\//i.test(String(location.pathname || '')) || /\/shorts\//i.test(href);
        const isMobileYt = /m\.youtube\.com/i.test(location.hostname || '')
            || /Mobile|Android|iPhone|iPad/i.test(String(navigator.userAgent || ''));
        const preferDom = (typeof navForceAcceptUntil === 'number' && Date.now() < navForceAcceptUntil)
            || (typeof navDomOnlyUntil === 'number' && Date.now() < navDomOnlyUntil);

        const cleanYt = function (s) {
            return String(s || '').replace(/\s+/g, ' ').trim()
                .replace(/\s*[-—|_]?\s*YouTube\s*$/i, '').trim();
        };
        const pickIfGood = function (s) {
            const x = cleanYt(s);
            if (x.length >= 2 && x.length <= 240 && !isJunkSource(x)) return x;
            return '';
        };

        // —— 手机 YouTube：document.title 往往随 SPA 最先更新，优先于滞后的 h1/静态 ——
        // 例：2026最新電視劇[逐風客]▶ 05|二十年前 - YouTube
        if (preferDom || isMobileYt) {
            try {
                const page = pickIfGood(document.title);
                if (page) {
                    const prevDoc = (typeof navPrevDocTitle === 'string') ? cleanYt(navPrevDocTitle) : '';
                    // 切页后 title 已变，或非切页期直接用
                    if (!preferDom || !prevDoc || page !== prevDoc) raw = page;
                }
            } catch (e) {}
        }

        // 播放器静态（切页期跳过）
        if (!raw && !preferDom) {
            try {
                const fixed = pickIfGood(readYtVideoTitle());
                if (fixed) raw = fixed;
            } catch (e) {}
        }

        // Shorts
        if (!raw && isShorts) {
            const shortSels = [
                'ytd-reel-video-renderer[is-active] h2',
                'yt-shorts-video-title-view-model h2',
                'h2.ytShortsVideoTitleViewModelShortsVideoTitle',
                '#shorts-player-overlay h2',
                'ytd-reel-player-header-renderer h2',
                '[class*="ShortsVideoTitle" i]',
                '[class*="shorts-video-title" i]',
            ];
            for (let i = 0; i < shortSels.length; i++) {
                try {
                    const el = document.querySelector(shortSels[i]);
                    if (!el) continue;
                    const x = pickIfGood(el.textContent || el.getAttribute('title') || el.getAttribute('aria-label') || '');
                    if (x && !/^shorts$/i.test(x)) { raw = x; break; }
                } catch (e) {}
            }
        }

        // 移动端专用标题节点（优先于桌面 ytd-watch-metadata）
        if (!raw) {
            const mobileSels = [
                'h1.slim-video-information-title',
                '.slim-video-information-title',
                '[class*="slim-video-information-title" i]',
                'ytm-slim-video-metadata-renderer h1',
                'ytm-slim-video-metadata-renderer .title',
                'ytm-video-metadata-renderer .title',
                'ytm-video-metadata-renderer h1',
                '.watch-main-col h1',
                '#watch-headline-title',
                'h1[class*="title" i]',
                '#video-title',
                'a#video-title',
            ];
            for (let i = 0; i < mobileSels.length; i++) {
                try {
                    const el = document.querySelector(mobileSels[i]);
                    if (!el) continue;
                    const x = pickIfGood(el.textContent || el.getAttribute('title') || '');
                    if (x) { raw = x; break; }
                } catch (e) {}
            }
        }

        // 桌面 / 通用 h1
        if (!raw) {
            const sels = [
                'h1.ytd-watch-metadata yt-formatted-string',
                'ytd-watch-metadata h1 yt-formatted-string',
                '#title h1 yt-formatted-string',
                'ytd-watch-metadata h1',
                '#above-the-fold #title h1',
                '#title h1',
                'h1 yt-formatted-string',
            ];
            for (let i = 0; i < sels.length; i++) {
                try {
                    const el = document.querySelector(sels[i]);
                    if (!el) continue;
                    const x = pickIfGood(el.textContent || el.getAttribute('title') || '');
                    if (x) { raw = x; break; }
                } catch (e) {}
            }
        }

        // 静态 meta / document.title 兜底（非切页期；切页期 document.title 已在前面试过）
        if (!raw) {
            try {
                const og = document.querySelector('meta[property="og:title"], meta[name="twitter:title"]');
                const t = og && og.getAttribute('content');
                if (t) raw = pickIfGood(t);
            } catch (e) {}
        }
        if (!raw) {
            try { raw = pickIfGood(document.title); } catch (e) {}
        }

        // 仅当「原始串与切页前完全相同」才丢弃；一旦 document.title 已变则保留
        try {
            if (raw && typeof navPrevRawTitle === 'string' && navPrevRawTitle) {
                const a = cleanYt(raw);
                const b = cleanYt(navPrevRawTitle);
                if (a && b && a === b && typeof navDomOnlyUntil === 'number' && Date.now() < navDomOnlyUntil) {
                    // document.title 若已不同，用 title
                    try {
                        const page = pickIfGood(document.title);
                        const prevDoc = cleanYt(navPrevDocTitle || '');
                        if (page && page !== b && page !== prevDoc) raw = page;
                        else return { title: '', episode: '' };
                    } catch (e) {
                        return { title: '', episode: '' };
                    }
                }
            }
        } catch (e) {}

        return extractWorkTitleAndEpisode(raw);
    }


    // v10.1.6：自定义文字必须「显式启用」才算数。旧存储里的残留剧名（哪怕被标成用户设置）
    // 不会因为某次写入又自己复活——面板上的开关是唯一入口。
    function activeCustomText() {
        if (config.customTextEnabled !== true) return '';
        return String(config.customText || '').trim();
    }

    function getEpisodeInfo() {
        // v10.1.4：自定义文字只覆盖「剧名」，集数仍按页面识别并保留排版所需的集数标记。
        // 旧写法（非空即整体返回、episode 置空）会让竖排折列、集数补零等新规则整段失效。
        const info = getEpisodeInfoAuto();
        const custom = activeCustomText();
        if (!custom) return info;
        return { title: custom, episode: info.episode || '', subtitle: info.subtitle || '' };
    }

    // v10.1.17：统一出口。爱奇艺/国际站走 getIqSpecialInfo 是**提前 return** 的，
    // 时长过滤只塞在通用路径尾部对它们等于没生效 —— 这就是「分钟数还在」的原因。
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
        if (!out.subtitle) {
            try { out.subtitle = extractSubtitle(out.title, out.episode); } catch (e) { out.subtitle = ''; }
        }
        // v12.9.1.3.1：统一再过一遍无用内容过滤；剧名若粘上弹幕尾巴也剥掉
        try {
            if (out.subtitle && typeof isJunkSubtitleText === 'function' && isJunkSubtitleText(out.subtitle)) {
                out.subtitle = '';
            } else if (out.subtitle) {
                out.subtitle = String(out.subtitle).replace(/\s+/g, ' ').trim().slice(0, 36);
            }
            if (out.title) {
                let t = String(out.title).replace(/\s+/g, ' ').trim();
                // 去掉 @用户 及之后
                t = t.replace(/\s*@\S.*$/, '').trim();
                // 去掉明显弹幕/互动碎片尾巴
                t = t.replace(/\s+(?:赞|踩|投币|弹幕|看前|看后|倍速)(?:\s|$).*$/u, '').trim();
                // 连续拉丁碎片尾巴（如 "zac hnh1"）
                t = t.replace(/\s+[A-Za-z][A-Za-z\d\s]{2,}$/, function (m) {
                    const letters = (m.match(/[A-Za-z]/g) || []).length;
                    return letters >= 3 ? '' : m;
                }).trim();
                if (t) out.title = t;
            }
        } catch (e) {}
        return out;
    }

    
    // v12.9.1.1.0：副标题提取（移动端同侧分列用）
    // v12.9.1.3.1：精简副标题，排除弹幕/评论/乱码/控件文案
    function isJunkSubtitleText(t) {
        const s = String(t || '').replace(/\s+/g, ' ').trim();
        if (!s) return true;
        if (s.length < 2 || s.length > 36) return true;
        // @用户 / 弹幕口令 / 纯数字
        if (/@/.test(s)) return true;
        if (/^\d+$/.test(s)) return true;
        // 控件/互动词（赞、看前、更多…）单独或拼在碎片里
        if (/(?:^|[^\u4e00-\u9fff])(?:赞|踩|收藏|关注|转发|分享|投币|弹幕|评论|看前|看后|倍速|清晰度|画质|弹幕开启|打开弹幕)(?:$|[^\u4e00-\u9fff])/u.test(s)) return true;
        if (/^(简介|详情|选集|弹幕|语言|清晰度|画质|音效|倍速|字幕|更多|收藏|下载|分享|客户端|登录|会员|VIP|SVIP|观看|播放|推荐|热播|相关|评论|讨论区|剧情|演员|导演|编剧|过|万|次|个|多|更)$/i.test(s)) return true;
        // 拉丁字母占比过高（弹幕用户名/乱码）
        const letters = (s.match(/[A-Za-z]/g) || []).length;
        const hans = (s.match(/[\u4e00-\u9fff]/g) || []).length;
        if (letters >= 3 && letters >= hans) return true;
        if (letters >= 6) return true;
        // 单字拉丁夹杂（如 "z a c" / "hnh1"）
        if (/(?:^|[^A-Za-z])[A-Za-z](?:\s+[A-Za-z]){2,}(?:$|[^A-Za-z])/.test(s)) return true;
        if (/[A-Za-z]{2,}\d|\d[A-Za-z]{2,}/.test(s) && hans <= 2) return true;
        // 过多孤立符号
        if ((s.match(/[·•|_／/\\~`^]/g) || []).length >= 3) return true;
        return false;
    }
    function extractSubtitle(mainTitle, episode) {
        try {
            if (config && config.showSubtitle === false) return '';
        } catch (e) {}
        const candidates = [];
        // 避免 [class*="subtitle"] 扫到弹幕层；只用明确的播放器副标题节点
        const sels = [
            '.player-title-sub', '.play-title-sub', '.title-sub', '.episode-sub',
            '.playerTop .subTitle', '.iqp-title-sub', '.p-video-intro .desc',
            '.video-subtitle:not([class*="danmu"]):not([class*="danmaku"]):not([class*="comment"])',
            '.sub-title:not([class*="danmu"]):not([class*="danmaku"])',
            '[class="subTitle"]', '[class="subtitle"]', '[class="sub-title"]',
        ];
        for (let i = 0; i < sels.length; i++) {
            let list = [];
            try { list = Array.from(document.querySelectorAll(sels[i])).slice(0, 6); } catch (e) { continue; }
            for (const el of list) {
                let t = '';
                try {
                    // 跳过弹幕/评论容器内的节点
                    if (el.closest && el.closest('[class*="danmu" i],[class*="danmaku" i],[class*="comment" i],[class*="chat" i],[id*="danmu" i],[id*="danmaku" i]')) continue;
                    t = String(el.textContent || '').replace(/\s+/g, ' ').trim();
                } catch (e) { continue; }
                if (isJunkSubtitleText(t)) continue;
                if (mainTitle && (t === mainTitle || mainTitle.indexOf(t) >= 0 || t.indexOf(mainTitle) >= 0)) continue;
                if (episode && (t === String(episode) || t === ('第' + episode + '集') || t === ('第' + episode + '期'))) continue;
                // 只要像「本集短说明 / 期数主题」的干净中文
                candidates.push(t);
            }
            if (candidates.length) break;
        }
        if (!candidates.length) {
            try {
                let page = String(document.title || '');
                page = page.split(/[\|\-–—_·]/)[0].replace(/\s+/g, ' ').trim();
                if (mainTitle) {
                    const esc = mainTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    page = page.replace(new RegExp(esc, 'i'), ' ').trim();
                }
                if (episode) {
                    page = page.replace(new RegExp('第?\\s*' + String(episode).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*[集期话回部季]?'), ' ').trim();
                    page = page.replace(/\bS\d{1,2}E\d{1,3}\b/i, ' ').trim();
                }
                page = page.replace(/^[\s·|｜,，\-—:：]+|[\s·|｜,，\-—:：]+$/g, '').trim();
                // document.title 兜底更容易脏，更严
                if (page && !isJunkSubtitleText(page) && page.length <= 24) {
                    candidates.push(page);
                }
            } catch (e) {}
        }
        // 取最短干净候选（长串更易混进营销/弹幕）
        candidates.sort((a, b) => a.length - b.length);
        return candidates[0] || '';
    }

function getEpisodeInfoAuto() {
        return sanitizeDetect(getEpisodeInfoAutoRaw());
    }

    function getEpisodeInfoAutoRaw() {

        // v6.8.15：B站 / YouTube 专用源；其它站在通用路径末尾同样精简营销长标题
        // 专用分支降级链：本站专用优先，取不到标题再依次尝试其余专用分支；全部落空才走通用兜底
        const siteKey = pickSiteKey();
        // v12.8.0.2.7：每个专用分支只在本站域名下生效。跨站时分支内部常拿 document.title
        // 兜底返回整句营销标题，会抢先跳过通用兜底的「标题区干净剧名优先」。非本站直接判空，
        // 让降级链落到通用兜底。
        const SPECIAL_SOURCES = [
            { key: 'bilibili', fn: getBilibiliSpecialInfo, hostRe: /(^|\.)bilibili\.com$/ },
            { key: 'youtube', fn: getYoutubeSpecialInfo, hostRe: /(^|\.)youtube\.com$|(^|\.)youtu\.be$/ },
            { key: 'iq', fn: getIqSpecialInfo, hostRe: /(^|\.)iq\.com$/i },
            { key: 'wetv', fn: getWetvSpecialInfo, hostRe: /(^|\.)wetv\.(vip|com)$/ },
            { key: 'yangshipin', fn: getYangshipinSpecialInfo, hostRe: /yangshipin\.cn$/ },
            // MacCMS / 海螺聚合站
            { key: 'trvod', fn: getMaccmsSpecialInfo, hostRe: /(^|\.)trvod\.com$/i },
            { key: 'vs630', fn: getMaccmsSpecialInfo, hostRe: /(^|\.)vs630\.com$/i },
            { key: 'guotaijiu', fn: getMaccmsSpecialInfo, hostRe: /(^|\.)guotaijiu\.shop$/i },
            { key: 'olevod', fn: getMaccmsSpecialInfo, hostRe: /(^|\.)olevod\.com$/i },
            { key: 'nbyy', fn: getMaccmsSpecialInfo, hostRe: /(^|\.)nbyy\.cc$/i },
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
            return sp;
        }

        const page = document.title || '';
        const heads = readHeadTexts();
        const joined = heads.join(' ');
        const unit = unitHintOf(page) || unitHintOf(joined) || '集';

        // 标题区干净候选提前算：带日期的整串标题截胡前，先看标题区有没有干净作品名
        const headsCleanEarly = heads.map(cleanTitle).filter((c) => c.length >= 2 && c.length <= 60 && !isPureEpisodeLike(c) && !PLACEHOLDER_TITLE_RE.test(c) && !CARD_JUNK_RE.test(c) && !CARD_JUNK_SUB_RE.test(c));
        const headTitleEarly = headsCleanEarly[0] || '';

        // v6.8.50：document.title 里拼了日期等长数字串（如《王牌对王牌》第2期20160205 完整版）
        // → 不做营销精简，保留完整标题交给横排，避免竖排把日期拉成一长列。
        // v12.8.0.2.13：标题区已有干净作品名时不让日期整串截胡，落到下面正常优先流程；仅标题区取不到干净名才保留日期整串。
        try {
            const dateTitle = String(page || '').replace(/\s+/g, ' ').trim();
            if (/\d{5,}/.test(dateTitle) && (/《[^》]{2,20}》/.test(dateTitle) || /第\s*\d{1,4}\s*[集话期章]/.test(dateTitle))) {
                const keep = dateTitle.replace(/[《》【】]/g, ' ').replace(/[|｜]/g, ' ').replace(/\s+/g, ' ').trim();
                if (!headTitleEarly && keep.length >= 6 && keep.length <= 80) return { title: keep, episode: '' };
            }
        } catch (e) {}
        // 兜底标题里没有集数，unit 猜不出来就用默认“集”，不影响后续降级

        // 剧名：播放器标题区 > document.title。但标题区常常是「剧名 第2期 本集副标题」，
        // 若副标题前没有集数可切（head 未渲染期号），document.title 解析出的更短剧名
        // 且正好是它的前缀时，说明标题区被副标题污染，取更干净的那个。
        const pageOk = !isJunkSource(page);
        // 「·」是中文剧名内部间隔号（扫黑·决不放弃），不能当分段符切掉后半段
        const pageSeg = String(page).split(/[-_|｜丨—–]/)[0] || '';
        const fromPageRaw = pageSeg.split(/第\s*\d{1,8}\s*[集话期章]/)[0] || pageSeg;
        const fromPage = pageOk ? cleanTitle(stripSiteTails(fromPageRaw)) : '';
        const ld = readJsonLdInfo(); // v6.0 通用站结构化数据兜底

        let title = '';
        for (const h of heads) {
            const c = cleanTitle(h);
            if (c.length >= 2 && c.length <= 60 && !isPureEpisodeLike(c) && !PLACEHOLDER_TITLE_RE.test(c) && !CARD_JUNK_RE.test(c) && !CARD_JUNK_SUB_RE.test(c)) { title = c; break; }
        }
        if (!title && ld.name) {
            const c = cleanTitle(ld.name);
            if (c.length >= 2 && c.length <= 60 && !isPureEpisodeLike(c) && !PLACEHOLDER_TITLE_RE.test(c)) title = c;
        }
        if (!title && fromPage.length >= 2 && !isPureEpisodeLike(fromPage) && !PLACEHOLDER_TITLE_RE.test(fromPage)) title = fromPage;
        // 标题区被副标题/占位污染时，document.title 解析出的更短剧名更干净
        if (title && fromPage.length >= 2 && fromPage.length < title.length && title.indexOf(fromPage) === 0) {
            title = fromPage;
        }
        // 标题区多条命中时，取互为前缀的最短干净剧名：播内整句小标题（剧名+日期+当期名）让位于区外短剧名
        if (title) {
            const headsClean = heads.map(cleanTitle).filter((c) => c.length >= 2 && c.length <= 60 && !isPureEpisodeLike(c) && !PLACEHOLDER_TITLE_RE.test(c) && !CARD_JUNK_RE.test(c) && !CARD_JUNK_SUB_RE.test(c));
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

        return { title, episode };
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
    let staleTitleAfterNavAt = 0;
    let navForceAcceptUntil = 0; // 切页后短时间内加快接受新标题
    let navDomOnlyUntil = 0;     // 切页后只信 DOM，不信播放器静态缓存
    let navPrevRawTitle = '';    // 切页瞬间记下的旧原始标题，用于丢弃残留
    let navPrevDocTitle = '';    // 切页瞬间 document.title
    let navH1Observer = null;
    function snapshotNavPrevRawTitle() {
        try {
            let raw = '';
            const sels = [
                'h1.slim-video-information-title',
                '.slim-video-information-title',
                'ytm-slim-video-metadata-renderer h1',
                'ytm-slim-video-metadata-renderer .title',
                'h1.ytd-watch-metadata yt-formatted-string',
                'ytd-watch-metadata h1 yt-formatted-string',
                '#title h1 yt-formatted-string',
                'ytd-watch-metadata h1',
                'h1 yt-formatted-string',
                '#video-title',
            ];
            for (let i = 0; i < sels.length; i++) {
                try {
                    const el = document.querySelector(sels[i]);
                    if (!el) continue;
                    const x = String(el.textContent || '').replace(/\s+/g, ' ').trim();
                    if (x.length >= 2) { raw = x; break; }
                } catch (e) {}
            }
            try {
                navPrevDocTitle = String(document.title || '').replace(/\s+/g, ' ').trim();
            } catch (e) { navPrevDocTitle = ''; }
            if (!raw) raw = navPrevDocTitle;
            navPrevRawTitle = raw;
        } catch (e) { navPrevRawTitle = ''; navPrevDocTitle = ''; }
    }
    function watchNavH1UntilChange() {
        try {
            if (navH1Observer) {
                try { navH1Observer.disconnect(); } catch (e) {}
                navH1Observer = null;
            }
            const roots = [
                document.querySelector('ytd-watch-metadata'),
                document.querySelector('#above-the-fold'),
                document.querySelector('h1.slim-video-information-title'),
                document.querySelector('#title'),
                document.body,
            ].filter(Boolean);
            if (!roots.length) return;
            const prev = navPrevRawTitle;
            navH1Observer = new MutationObserver(function () {
                try {
                    snapshotNavPrevRawTitle();
                    // snapshot overwrites — compare against locked prev
                    let now = '';
                    try {
                        const el = document.querySelector('h1.ytd-watch-metadata yt-formatted-string, ytd-watch-metadata h1 yt-formatted-string, h1.slim-video-information-title, .slim-video-information-title, #title h1 yt-formatted-string');
                        if (el) now = String(el.textContent || '').replace(/\s+/g, ' ').trim();
                    } catch (e) {}
                    if (now && prev && now !== prev) {
                        try { navH1Observer.disconnect(); } catch (e) {}
                        navH1Observer = null;
                        // h1 已换成新片：允许接受，并立刻重探
                        try { navPrevRawTitle = prev; } catch (e) {}
                        try { boostDetect(6000); updateTitle(); } catch (e) {}
                    }
                } catch (e) {}
            });
            roots.slice(0, 3).forEach(function (r) {
                try { navH1Observer.observe(r, { childList: true, subtree: true, characterData: true }); } catch (e) {}
            });
            // 12 秒后停观察
            setTimeout(function () {
                try { if (navH1Observer) navH1Observer.disconnect(); } catch (e) {}
                navH1Observer = null;
            }, 12000);
        } catch (e) {}
    }
    function clearTitleCachesOnNavigate(reason) {
        try {
            try { snapshotNavPrevRawTitle(); } catch (e) {}
            // 记住上一集已显示/识别的标题：换页后若探测仍吐出同一串，视为 SPA 残留，丢弃
            try {
                const prevT = (typeof lastRenderedText === 'string' && lastRenderedText) ? lastRenderedText
                    : ((typeof detectState !== 'undefined' && detectState && detectState.title) ? String(detectState.title) : '');
                if (prevT && prevT.trim()) staleTitleAfterNav = prevT.replace(/\s+/g, ' ').trim();
                try { staleTitleAfterNavAt = Date.now(); } catch (e2) {}
            } catch (e) {}
            lastRenderedText = null;
            lastRenderedDomText = null;
            pendingText = '';
            pendingHits = 0;
            overlayHasText = false;
            detectState = { title: '', episode: '', source: '' };
            // 切页后：12s 内优先 DOM；加快接受；观察 h1 变化
            try { navForceAcceptUntil = Date.now() + 12000; } catch (e) {}
            try { navDomOnlyUntil = Date.now() + 12000; } catch (e) {}
            try { rotatePhase = 0; } catch (e) {}
            try {
                __etsBroadcastTitle = { title: '', episode: '', text: '', fs: false };
            } catch (e) {}
            try {
                if (titleEl) {
                    titleEl.textContent = '';
                    titleEl.style.setProperty('opacity', '0', 'important');
                    titleEl.style.removeProperty('visibility');
                }
            } catch (e) {}
            try {
                if (typeof broadcastTitleToFrames === 'function') broadcastTitleToFrames('', '', '');
            } catch (e) {}
            try { watchNavH1UntilChange(); } catch (e) {}
        } catch (e) {}
        try { boostDetect(12000); } catch (e) {}
        // 更密的补探测：覆盖移动端 SPA 标题晚到
        [80, 200, 400, 700, 1100, 1800, 2800, 4000, 6000].forEach(function (ms) {
            try { setTimeout(function () { try { updateTitle(); } catch (e) {} }, ms); } catch (e) {}
        });
    }
    function checkPageIdentity(force) {
        const id = pageIdentityKey();
        if (!force && id && id === lastPageIdentity) return false;
        if (id !== lastPageIdentity) {
            const prev = lastPageIdentity;
            lastPageIdentity = id;
            lastSeenUrl = String(location.href || '');
            // prev 为空（被置空过）也要清：否则 yt-finish 先 blank 后 check 会跳过清缓存
            clearTitleCachesOnNavigate('spa:' + (prev || '?') + '->' + id);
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
            document.addEventListener('yt-navigate-start', function () {
                try {
                    clearTitleCachesOnNavigate('yt-start');
                    lastPageIdentity = pageIdentityKey();
                    boostDetect(12000);
                } catch (e) {}
            }, true);
            document.addEventListener('yt-navigate-finish', function () {
                try {
                    // 必须清缓存：不能先把 lastPageIdentity 置空导致 checkPageIdentity 跳过 clear
                    clearTitleCachesOnNavigate('yt-finish');
                    lastPageIdentity = pageIdentityKey();
                    boostDetect(12000);
                    updateTitle();
                } catch (e) {}
            }, true);
            document.addEventListener('yt-page-data-updated', function () {
                try {
                    const id = pageIdentityKey();
                    if (id !== lastPageIdentity) {
                        clearTitleCachesOnNavigate('yt-page-data');
                        lastPageIdentity = id;
                    }
                    boostDetect(8000);
                    updateTitle();
                } catch (e) {}
            }, true);
            // 移动端/桌面端播放器数据切换（相关推荐点进新视频时有时只派这个）
            // 仅在真正可能换片的事件上检查身份；禁止监听高频 yt-action（会不断清空标题导致“不显示”）
            ['yt-player-updated', 'ytd-watch-player-data-changed', 'yt-service-request-completed'].forEach(function (ev) {
                try {
                    document.addEventListener(ev, function () {
                        try {
                            checkPageIdentity(false);
                            if (navForceAcceptUntil && Date.now() < navForceAcceptUntil) {
                                boostDetect(4000);
                                updateTitle();
                            }
                        } catch (e) {}
                    }, true);
                } catch (e) {}
            });
            // 手机 YouTube：相关推荐点进后有时只改 title / 无 navigate 事件
            try {
                let __etsLastDocTitle = String(document.title || '');
                setInterval(function () {
                    try {
                        const t = String(document.title || '');
                        if (t && t !== __etsLastDocTitle) {
                            __etsLastDocTitle = t;
                            const id = pageIdentityKey();
                            if (id !== lastPageIdentity) {
                                clearTitleCachesOnNavigate('doc-title');
                                lastPageIdentity = id;
                            }
                            boostDetect(6000);
                            updateTitle();
                        }
                    } catch (e) {}
                }, 600);
            } catch (e) {}
        } catch (e) {}
        // 轮询兜底（部分站只改内部状态不触发 history）
        try {
            setInterval(function () { try { checkPageIdentity(false); } catch (e) {} }, 500);
        } catch (e) {}
    }


    let lastRenderedText = null;
    let lastRenderedDomText = null;
    // v6.8.69：列盒渲染后的 DOM 文本快照，用于判断“文本未变”，避免每 2 秒重排列盒
    let lastSeenUrl = ''; // v12.7.3：记录上次识别时的 URL，SPA 切视频/切页面时重置稳定度缓存，避免旧标题残留
    // v6.8.73：初值改 false —— 挂载时还没有文本，按「有内容」渲染会在画面中间闪一个空框
    let overlayHasText = false;
    let lastHasTextAt = Date.now(); // v6.8.60：最近一次识别到文本的时间，空结果宽限内不隐藏，防整条闪没
    let detectState = { title: '', episode: '', source: '' };

    // v12.9.1.2.0：剧名 ↔ 副标题/集数 轮换
    let rotatePhase = 0;      // 0=显示剧名，1=显示副标题/集数
    let rotateTimer = null;

    function stopRotateTimer() {
        if (rotateTimer) {
            try { clearInterval(rotateTimer); } catch (e) {}
            rotateTimer = null;
        }
    }
    function startRotateTimer() {
        stopRotateTimer();
        try {
            if (!config || !config.rotateDisplay) return;
            const sec = Math.max(5, Math.min(300, Number(config.rotateInterval) || 30));
            rotateTimer = setInterval(function () {
                try {
                    // 两侧都有内容才轮换，否则停在有内容的一侧
                    const t = (detectState && detectState.title) ? String(detectState.title).trim() : '';
                    const e = (detectState && detectState.episode) ? String(detectState.episode).trim() : '';
                    const s = (detectState && detectState.subtitle) ? String(detectState.subtitle).trim() : '';
                    if (!t || (!e && !s)) return;
                    rotatePhase = rotatePhase === 0 ? 1 : 0;
                    // 只重绘，不把 lastRenderedText 清空——否则下一次 updateTitle 会当成「新内容」
                    // 把 rotatePhase 重置回 0，副标题侧只能闪一下
                    try {
                        applyTitleStyle(true);
                        if (titleEl) lastRenderedDomText = titleEl.textContent;
                    } catch (err) {}
                } catch (err) {}
            }, sec * 1000);
        } catch (e) {}
    }
    function ensureRotateTimer() {
        try {
            // 滚动开启时展示完整文案，暂停轮换相位切换
            if (config && config.rotateDisplay && config.scrollLongTitle === false) {
                if (!rotateTimer) startRotateTimer();
            } else {
                stopRotateTimer();
                rotatePhase = 0;
            }
        } catch (e) {}
    }

    // v12.9.1.4.2：满一列即滚 — JS 驱动，避免 CSS 变量/writing-mode 导致动画不生效
    let __etsScrollRaf = 0;
    let __etsScrollToken = 0;

    function stopJsTitleScroll() {
        try {
            if (__etsScrollRaf) {
                cancelAnimationFrame(__etsScrollRaf);
                __etsScrollRaf = 0;
            }
            __etsScrollToken++;
        } catch (e) {}
    }

    function clearLongTitleScroll() {
        try {
            stopJsTitleScroll();
            if (!titleEl) return;
            titleEl.classList.remove('ets-scrolling', 'ets-vert', 'ets-horiz');
            titleEl.style.removeProperty('--ets-scroll-dist');
            titleEl.style.removeProperty('--ets-scroll-dur');
            try {
                titleEl.style.removeProperty('max-height');
                titleEl.style.removeProperty('height');
                titleEl.style.removeProperty('max-width');
                titleEl.style.removeProperty('overflow');
            } catch (e) {}
            const inner = titleEl.querySelector('.evt-scroll-inner');
            if (inner) {
                try { inner.style.transform = ''; } catch (e) {}
                // 只保留第一份正文，去掉循环副本
                const kids = Array.from(inner.children || []);
                kids.forEach(function (k, i) {
                    if (i === 0) {
                        try { titleEl.insertBefore(k, inner); } catch (e) {}
                    } else {
                        try { k.remove(); } catch (e) {}
                    }
                });
                try { inner.remove(); } catch (e) {}
            }
        } catch (e) {}
    }

    function oneColCapacity(isVert, fs) {
        const f = Math.max(12, fs || 24);
        if (isVert) {
            const vh = Math.max(160, (window.innerHeight || 600) - 48);
            return Math.max(4, Math.floor(vh / (f * 1.15)));
        }
        const vw = Math.max(160, (window.innerWidth || 400) - 48);
        return Math.max(6, Math.floor(vw / (f * 0.95)));
    }

    function startJsTitleScroll(inner, dist, isVert, durMs) {
        stopJsTitleScroll();
        if (!inner || !(dist > 0)) return;
        const token = __etsScrollToken;
        // 固定 10 秒一轮循环（用户要求循环间隔 10″）
        const dur = Math.max(1000, (typeof durMs === 'number' && durMs > 0) ? durMs : 10000);
        let start = 0;
        function frame(ts) {
            if (token !== __etsScrollToken) return;
            if (!inner || !inner.isConnected) return;
            if (!start) start = ts;
            // 匀速滚动整段，到头瞬间回到起点形成循环
            const cycle = (ts - start) % dur;
            const t = cycle / dur;
            const d = dist * t;
            try {
                inner.style.transform = isVert
                    ? ('translateY(' + (-d) + 'px)')
                    : ('translateX(' + (-d) + 'px)');
            } catch (e) {}
            __etsScrollRaf = requestAnimationFrame(frame);
        }
        __etsScrollRaf = requestAnimationFrame(frame);
    }

    function applyLongTitleScroll() {
        try {
            if (!titleEl || !config || config.scrollLongTitle === false) {
                clearLongTitleScroll();
                return;
            }
            clearLongTitleScroll();

            // 用完整识别结果拼滚动文案（含集数/副标题），避免只滚主标题
            let raw = '';
            try {
                let ti = detectState ? String(detectState.title || '') : '';
                let ep = detectState ? String(detectState.episode || '') : '';
                let sub = detectState ? String(detectState.subtitle || '') : '';
                // 标题粘集数时再拆一次
                if ((!ep || !ep.trim()) && ti) {
                    let m = ti.match(/^([\u4e00-\u9fff·•．.]{2,24}?)\s*第\s*0*(\d{1,4})\s*([集话期章])\s*$/);
                    if (!m) m = ti.match(/^([\u4e00-\u9fff·•．.]{2,24}?)\s*0*(\d{1,4})\s*$/);
                    if (m && m[1]) {
                        ti = m[1].replace(/[·•．.\s]+$/g, '').trim();
                        ep = '第' + parseInt(m[2], 10) + (m[3] || '集');
                    }
                }
                const bits = [];
                if (ti && ti.trim()) bits.push(ti.trim());
                if (ep && ep.trim()) bits.push(ep.trim());
                if (sub && sub.trim()) bits.push(sub.trim());
                raw = bits.join(' ').replace(/\s+/g, ' ').trim();
            } catch (e) {}
            if (!raw) raw = String(titleEl.textContent || '').replace(/\s+/g, ' ').trim();
            if (!raw) return;

            // 开启即滚：强制单列竖排，由上而下；不复制第二份（竖排 writing-mode 下复制会变成并排重影）
            const fs = Math.max(12, currentTitleFs || 24);
            const charCount = Array.from(raw.replace(/\s/g, '')).length;

            while (titleEl.firstChild) titleEl.removeChild(titleEl.firstChild);
            layoutColsMode = false;
            const span = document.createElement('span');
            span.className = 'evt-title';
            try { appendVerticalOrientedText(span, raw); } catch (e) { span.textContent = raw; }

            const inner = document.createElement('div');
            inner.className = 'evt-scroll-inner';
            // 竖排：子元素必须是同一列流，不能再挂第二份
            inner.style.cssText = 'display:block;will-change:transform;transform:translateY(0);writing-mode:vertical-lr;';
            inner.appendChild(span);
            titleEl.appendChild(inner);

            // 炫彩沉到内层
            try {
                if (config.rainbowText) {
                    const bgCss = (typeof rainbowBackgroundCss === 'function')
                        ? rainbowBackgroundCss(true, 'transparent') : '';
                    if (bgCss) {
                        const parts = bgCss.split(';').map(function (s) { return s.trim(); }).filter(Boolean);
                        parts.forEach(function (p) {
                            const kv = p.split(':');
                            if (kv.length >= 2) {
                                const k = kv[0].trim();
                                const v = kv.slice(1).join(':').trim();
                                try { inner.style.setProperty(k, v, 'important'); } catch (e) {}
                            }
                        });
                    }
                    try {
                        inner.style.setProperty('-webkit-background-clip', 'text', 'important');
                        inner.style.setProperty('background-clip', 'text', 'important');
                        inner.style.setProperty('-webkit-text-fill-color', 'transparent', 'important');
                        inner.style.setProperty('color', 'transparent', 'important');
                    } catch (e) {}
                }
            } catch (e) {}

            titleEl.classList.add('ets-scrolling', 'ets-vert');
            titleEl.style.setProperty('overflow', 'hidden', 'important');
            titleEl.style.setProperty('writing-mode', 'vertical-lr', 'important');
            const vh = Math.max(160, (window.innerHeight || 600) - 48);
            // 视口高度约 70% 屏，露出滚动差；单列宽
            const viewH = Math.max(fs * 6, Math.min(Math.round(vh * 0.7), Math.round(charCount * fs * 0.55) || fs * 8));
            titleEl.style.setProperty('max-height', viewH + 'px', 'important');
            titleEl.style.setProperty('height', viewH + 'px', 'important');
            titleEl.style.setProperty('max-width', Math.round(fs * 1.5) + 'px', 'important');

            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    try {
                        if (!titleEl || !inner.isConnected) return;
                        let sh = inner.scrollHeight || inner.offsetHeight || 0;
                        let ch = titleEl.clientHeight || viewH;
                        // vertical-lr 下 scrollHeight 有时不准，按字数估算整列高度
                        const est = Math.round(Math.max(charCount, 2) * fs * 1.15);
                        if (sh < est * 0.6) sh = est;
                        // 滚动距离：整段高度，保证由上到下走完一轮（可大于视口）
                        let dist = Math.max(fs * 2, sh);
                        // 若内容比视口高，至少滚出溢出部分；短标题也滚自身高度
                        if (sh > ch) dist = Math.max(dist, sh);
                        startJsTitleScroll(inner, dist, true, 10000);
                    } catch (e) {}
                });
            });
        } catch (e) {}
    }

    function buildDiagText() {
        const clip = (s, n) => {
            s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
            return s.length > n ? s.slice(0, n) + '…' : s;
        };
        const out = [];
        out.push(tr('diagTabTitle') + tr('colon') + clip(document.title, 38));
        let heads = [];
        try { heads = readHeadTexts().slice(0, 3).map((h) => clip(h, 22)).filter(Boolean); } catch (e) {}
        out.push(tr('diagHeadArea') + tr('colon') + (heads.length ? heads.join(' / ') : '—'));
        let ld = '';
        let iq = '';
        try { const j = readJsonLdInfo(); ld = j && j.name ? clip(j.name, 22) : ''; } catch (e) {}
        try {
            const s = getIqSpecialInfo();
            iq = (s && s.title) ? clip(String(s.title) + ' ' + String(s.episode || ''), 22) : '';
        } catch (e) {}
        out.push(tr('diagJsonLd') + tr('colon') + (ld || '—') + tr('space') + tr('diagIq') + tr('colon') + (iq || '—'));
        out.push(tr('diagOldCover') + tr('colon') + (purgeReport && purgeReport.hit ? tr('diagPurged', { n: purgeReport.hit }) : tr('diagNone')));
        // v10.2.7：全屏没字时不用开控制台，这里直接摊出标题节点自己的状态
        try {
            const tn = titleEl;
            let line = tr('diagNode') + tr('colon');
            if (!tn) line += tr('diagNone');
            else {
                const cs = window.getComputedStyle(tn);
                const r = tn.getBoundingClientRect();
                line += 'disp=' + cs.display + ' op=' + cs.opacity + ' '
                    + Math.round(r.width) + '×' + Math.round(r.height)
                    + ' @' + Math.round(r.left) + ',' + Math.round(r.top);
            }
            let hostTag = '—';
            try {
                const h = tn && tn.parentElement;
                if (h) {
                    const cls = typeof h.className === 'string' ? h.className : '';
                    hostTag = h.tagName.toLowerCase() + (h.id ? '#' + h.id : '') + (cls ? '.' + cls.trim().split(/\s+/)[0] : '');
                }
            } catch (e) {}
            let fsTag = tr('diagNone');
            try {
                const f = getNativeFullscreenElement();
                if (f) fsTag = f.tagName.toLowerCase() + (f.id ? '#' + f.id : '');
            } catch (e) {}
            out.push(line + tr('space') + tr('diagHost') + tr('colon') + hostTag + tr('space') + tr('diagFs') + tr('colon') + fsTag + tr('space') + tr('diagRole') + tr('colon') + (isInPlayerFrame() ? tr('diagInFrame') : tr('diagParent')));
            out.push(tr('diagCompat') + tr('colon') + (__etsCompat.on ? (tr('diagCompatOn') + tr('parenOpen') + (__etsCompat.reason || tr('diagCompatBySite')) + tr('parenClose')) : tr('diagCompatOff')));
        } catch (e) {}
        return out.join('\n');
    }

    function refreshDetectState() {
        if (!panelEl) return;
        const box = panelEl.querySelector('#ets-detectState');
        if (!box) return;
        const dTitle = detectState.title || tr('detectNone');
        const dEp = detectState.episode || tr('detectNone');
        const dSrc = activeCustomText() ? tr('srcCustom') : tr('srcAuto');
        box.textContent = tr('detectPrefix') + dTitle + tr('space') + tr('detectEpisode') + dEp + tr('space') + tr('detectSource') + dSrc;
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
        return n >= 1 && n <= 4 ? n : 0;
    }

    // 把整段文字按目标列数均分，用换行强制分列（竖排 vertical-rl 下 \n 即换列）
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
        const chars = Array.from(flat.replace(/\s+/g, ''));
        // v6.8.50：优先按「单列容量 perCol」切，每列填满到底再换下一列（各列起点一致）
        const per = (perCol && perCol > 0) ? perCol : Math.ceil(chars.length / cols);
        const out = [];
        for (let i = 0; i < chars.length; i += per) out.push(chars.slice(i, i + per).join(''));
        return out.join('\n');
    }

    // v6.8.2：竖排固定列数放不下时，自动退回「折列」显示，避免一列长到屏幕外
    let titleWrapFallback = false;
    // v6.8.53：当前是否处于「固定多列 + 非首列居中」的列盒渲染模式（供样式层读）
    let layoutColsMode = false;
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
        // 拉丁字母：去掉 EP/ep + 数字 这类集数标记后再判断是否还有真正的拉丁单词
        // 例：「不为人知的故事 EP01」→ 去掉 EP01 后无拉丁 → 竖排
        // 例：「Spider-Man 02」「潜行 Sneak 01」→ 仍有拉丁单词 → 横排
        const stripped = raw
            .replace(/\b[Ee][Pp]\s*\d{0,4}\b/g, ' ')
            .replace(/\b[Ee][Pp]\b/g, ' ')
            .replace(/Part\s*\d+/gi, ' '); // 续集编号 Part 2 与 EP/季号同类，不算外文单词，不拖成横排
        // 至少 2 个连续拉丁字母视为「单词」（避免单字母噪声）；含连字符/撇号的英文词也算
        if (/[A-Za-z]{2,}/.test(stripped)) return true;
        // 长数字（超过三位数，即 ≥4 位连续数字）→ 横排（含第20240303期、日期串 20160205）
        if (/\d{4,}/.test(raw)) return true;
        // 日期形态：2024-03-03 / 2024.3.3 / 2024/03/03 / 2024年3月3日 / 11-17 / 03.15 等
        // 不用 \b：中文紧邻时（如「11-17第2期」）词边界会失效
        if (/(?:^|[^\d])\d{1,4}[.\/\-年]\d{1,2}(?:[.\/\-月]\d{1,2}日?)?(?=[^\d]|$)/.test(raw)) return true;
        if (/(?:^|[^\d])\d{1,2}[.\/\-]\d{1,2}(?:[.\/\-]\d{2,4})?(?=[^\d]|$)/.test(raw)) return true;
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
        // v10.1.1：自动横排条件——拉丁（EP除外）/阿拉伯/希腊/斯拉夫/希伯来，或超过三位数的长数字/日期；
        // 综艺「第N期/第N季」等普通短集数仍竖排。
        const combined = String(sample || '');
        let epPart = '';
        try { if (detectState && detectState.episode) epPart = String(detectState.episode); } catch (e) {}
        if (hasForeignAlphaWords(combined) || hasForeignAlphaWords(epPart)) return 'horizontal';
        return config.layout === 'horizontal' ? 'horizontal' : 'vertical';
    }

    function computeTitleFontSize(isVertical, textOverride) {
        // v10.0.2：末列合并标志每帧复位（竖排命中时置位，末尾绕过字号滞后）
        tailMergeApplied = false;
        const prevWrap = titleWrapFallback;
        // v12.1.0.0.0：字号分两类 —— 全屏用「字号」，页面模式用「非全屏字号」（0 = 跟随）
        const baseFs = (!isFullscreen() && Number(config.fontSizeWindow) > 0)
            ? Math.max(10, Number(config.fontSizeWindow))
            : Math.max(10, Number(config.fontSize) || 36);
        const viewportScale = config.adaptiveFontSize
            ? Math.min(1, viewportWidth() / 1200, viewportHeight() / 720)
            : 1;
        let fs = Math.max(14, Math.round(baseFs * viewportScale));
        if (isVertical) {
            const raw = String(textOverride != null ? textOverride : ((titleEl && titleEl.textContent) || ''));
            // v6.8.40：字号估算与单列极限对齐（顶 45 + 底 0 + padding 40）
            const avail = Math.max(80, viewportHeight());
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
                // v10.0.2：末列只剩两个汉字位时略缩字号，把这几个字并进前一列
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
                    ? Math.min(viewportWidth() * 0.28, 260)
                    : Math.min(viewportWidth() * 0.52, 400)) - 36;
                // 手机端横排最多 4 行
                const linesX = fixedColsX >= 2
                    ? Math.min(4, fixedColsX)
                    : Math.min(4, Math.max(1, Math.ceil((flatLenX * fs) / Math.max(1, maxWX))));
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
            // v10.0.2：末列合并带来的小幅缩字直接生效，不被「差<2px 回拉」吃掉；恢复时也即时刷新稳定值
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
            const ratio = fs / Math.max(1, config.fontSize || 1);
            return Math.max(10, Math.round(manual * ratio));
        }
        return Math.max(12, Math.round(fs * 0.7));
    }

    // v6.7.1 / v6.8.5：集数归一为数字后统一两位显示（1→01，12→12，100→100）；
    // 没有任何阿拉伯数字时（如「上」「下」「预告」）原样返回，不硬造数字。

    // 阿拉伯数字 → 中文数字（集/季/期后缀用）；超过常见范围或日期/长串仍保留阿拉伯
    function intToCnNum(n) {
        n = parseInt(n, 10);
        if (!Number.isFinite(n) || n < 0) return String(n);
        if (n === 0) return '零';
        if (n > 9999) return String(n); // 长数列/年份级数字不转
        const dig = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
        if (n < 10) return dig[n];
        if (n === 10) return '十';
        if (n < 20) return '十' + dig[n % 10];
        if (n < 100) {
            const t = Math.floor(n / 10), o = n % 10;
            return dig[t] + '十' + (o ? dig[o] : '');
        }
        if (n < 1000) {
            const h = Math.floor(n / 100), rest = n % 100;
            let s = dig[h] + '百';
            if (!rest) return s;
            if (rest < 10) return s + '零' + dig[rest];
            return s + intToCnNum(rest);
        }
        const th = Math.floor(n / 1000), rest = n % 1000;
        let s = dig[th] + '千';
        if (!rest) return s;
        if (rest < 100) return s + '零' + intToCnNum(rest);
        return s + intToCnNum(rest);
    }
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
        const isVert = config.layout === 'vertical';
        const cellBase = [
            'display:inline-block', 'width:1.05em', 'max-width:1.05em', 'box-sizing:border-box',
            'text-align:center', 'white-space:nowrap', 'vertical-align:baseline',
            'letter-spacing:-0.08em', 'padding-right:0.08em',
        ];
        if (isVert) {
            cellBase.push('text-orientation:upright', 'writing-mode:horizontal-tb');
        }
        if (kind === 'num') {
            // 三位数以下（含三位）数字整体压成约 1 个汉字字位
            const epSpan = document.createElement('span');
            epSpan.className = 'evt-ep-digits';
            epSpan.textContent = raw;
            epSpan.style.cssText = cellBase.join(';');
            container.appendChild(epSpan);
        } else if (kind === 'tag') {
            // v6.8.67：EP 合一字 + 数字合一字；第N集/期/季 完整显示，其中集数数字（集/话/章）补零并合一字位，季/期数字不补零也合一字位
            const epMatch = String(raw).match(/^EP\s*(\d{1,4})\s*([上下])?$/i);
            const sMatch = String(raw).match(/^S\s*(\d{1,2})\s*E\s*(\d{1,3})(?:\s*[-–]?\s*(\d))?$/i);
            const diMatch = String(raw).match(/^第\s*(\d{1,4})\s*([集话期章季])$/);
            if (isVert && epMatch) {
                const epCell = document.createElement('span');
                epCell.className = 'evt-ep-digits evt-ep-prefix';
                epCell.textContent = 'EP';
                epCell.style.cssText = cellBase.concat([
                    'font-size:0.85em',
                    'width:1.1em', 'max-width:1.1em', 'letter-spacing:-0.05em',
                ]).join(';');
                container.appendChild(epCell);
                const numCell = document.createElement('span');
                numCell.className = 'evt-ep-digits';
                numCell.textContent = pad2(epMatch[1]) + (epMatch[2] || '');
                numCell.style.cssText = cellBase.join(';');
                container.appendChild(numCell);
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
                const numCell = document.createElement('span');
                numCell.className = 'evt-ep-digits';
                // 集/话/章补零；季/期不补零
                const unit = diMatch[2];
                const numStr = /[集话章]/.test(unit) ? pad2(diMatch[1]) : String(parseInt(diMatch[1], 10));
                numCell.textContent = numStr;
                numCell.style.cssText = cellBase.join(';');
                container.appendChild(numCell);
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
    
    // v12.9.1.1.0：副标题同侧分列（竖排追加列；横排追加次行）
    function appendSubtitleColumns(subText, isVert) {
        const sub = String(subText || '').replace(/\s+/g, ' ').trim();
        if (!sub || !titleEl) return;
        try {
            if (config && config.showSubtitle === false) return;
        } catch (e) {}
        if (isVert) {
            // 按与剧名相近的列容量拆列，但字号略小
            const fsSub = Math.max(12, Math.round((currentTitleFs || 24) * 0.72));
            const per = Math.max(4, Math.floor((window.innerHeight || 600) / (fsSub * 1.15)) - 2);
            let cols = [];
            if (sub.length <= per) cols = [sub];
            else {
                for (let i = 0; i < sub.length; i += per) cols.push(sub.slice(i, i + per));
            }
            cols.forEach((ct, i) => {
                const col = document.createElement('span');
                col.className = 'evt-col evt-col-sub' + (i === 0 ? ' evt-col-sub-first' : '');
                col.style.cssText = [
                    'display:block',
                    'flex:0 0 auto',
                    'min-width:1.05em',
                    'white-space:pre',
                    'text-align:inherit',
                    'align-self:flex-end',
                    'margin-top:auto',
                    'opacity:0.88',
                    'font-size:' + fsSub + 'px',
                    'font-weight:600',
                ].join(';');
                try {
                    if (config.layout === 'vertical') appendVerticalOrientedText(col, ct);
                    else col.textContent = ct;
                } catch (e) { col.textContent = ct; }
                titleEl.appendChild(col);
            });
            layoutColsMode = true;
        } else {
            const row = document.createElement('span');
            row.className = 'evt-subtitle';
            row.style.cssText = 'display:block;opacity:0.88;font-size:0.78em;font-weight:600;margin-top:0.15em;';
            row.textContent = sub;
            titleEl.appendChild(row);
        }
    }

function renderTitleParts(title, episode, fsOverride, subtitle) {
        if (!titleEl) return;
        while (titleEl.firstChild) titleEl.removeChild(titleEl.firstChild);
        layoutColsMode = false;
        if (config.compactEp !== false) {
            const text = displayText(title, episode);
            // v6.8.0：固定列数时按列数均分；单列会把多余换行去掉
            const colsFixed = columnCountResolved();
            const isVert = effectiveLayout(text) === 'vertical';
            const fsNow = Math.round(fsOverride || currentTitleFs || 24);
            // v6.8.70：单列容量以「屏幕底部」为折列线算，每列都排满到屏幕底再折下一列。
            // 旧写法把列宽（字号 + 列间距）当字格步进，列间距越大每列越短，折列点就落在播放条上方。
            const perColNow = verticalColCapacity(fsNow, text);

            // v6.8.60：集数独立成列；剧名主体按列容量装满到底再换列，集数两位压成一个汉字字位
            // v10.0.2：与字号估算共用同一份拆分，保证「字格」口径一致（末列合并才靠得住）
            const titleParts = splitMainAndEpisode(text);
            const mainText = titleParts.mainText, epRaw = titleParts.epRaw, epKind = titleParts.epKind;

            let mainCols;
            if (colsFixed) {
                mainCols = splitTextIntoColumns(mainText, colsFixed, perColNow);
            } else if (isVert) {
                const cells = verticalPlanCells(text);
                const need = Math.max(1, Math.ceil(cells / perColNow));
                mainCols = need > 1 ? splitTextIntoColumns(mainText, need, perColNow) : mainText;
            } else {
                mainCols = mainText;
            }
            const colTexts = String(mainCols || '').split('\n')
                .map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);

            const restColAlign = config.centerRestCols !== false && isVert;
            // v6.8.64：集数不再单独起列。仅当剧名本身需要多列时才走列盒；
            // 压缩后的 EP/数字追加到最后一列，避免集数独自占一列。
            if (restColAlign && colTexts.length >= 2) {
                // 多列竖排拆成独立列盒——首列垂直居中，其余列靠列底对齐。
                // 列内字序保持从上到下不颠倒；固定列与自动折列统一走列盒。
                layoutColsMode = true;
                colTexts.forEach((ct, i) => {
                    const col = document.createElement('span');
                    col.className = 'evt-col' + (i === 0 ? ' evt-col-first' : ' evt-col-rest');
                    col.style.cssText = [
                        'display:block',
                        'flex:0 0 auto',
                        'min-width:1.05em',
                        'white-space:pre',
                        'text-align:inherit',
                        // 用 margin auto 强化交叉轴对齐，避免部分剧名在 writing-mode:vertical 下 align-self 未把短列推到底
                        i === 0 ? 'align-self:center;margin-top:auto;margin-bottom:auto' : 'align-self:flex-end;margin-top:auto',
                    ].join(';');
                    // 最后一列：先放剧名文字，再追加压缩后的集数，避免集数单起一列
                    if (i === colTexts.length - 1 && epRaw) {
                        if (ct) col.appendChild(document.createTextNode(ct));
                        appendEpCell(col, epRaw, epKind);
                    } else {
                        if (config.layout === 'vertical') appendVerticalOrientedText(col, ct); else col.textContent = ct;
                    }
                    titleEl.appendChild(col);
                });
                try { appendSubtitleColumns(subtitle, true); } catch (e) {}
                applyEpisodeFontSize();
                return;
            }
            layoutColsMode = false;
            const outText = text;
            if (outText) {
                const span = document.createElement('span');
                span.className = 'evt-title';
                // 尾部「　\u2060 + 数字」拆出，数字单独占 1em 字位
                // v6.8.50：EP 01 这类标签的「EP」两个字母合用一个汉字符宽，集数数字各占一个字位
                const mTag = outText.match(/^(.*?)[\u2009\u00a0　\s]*\u2060\s*(EP\s*\d{1,4}\s*[上下]?|S\d{1,2}E\d{1,3}(?:\s*[-–]?\s*\d)?|第\s*\d{1,4}\s*[集话期章季])$/i);
                if (mTag) {
                    if (mTag[1]) span.appendChild(document.createTextNode(mTag[1]));
                    span.appendChild(document.createTextNode('\u2009\u2060'));
                    const tag = mTag[2].replace(/\s+/g, '');
                    const isVertTag = config.layout === 'vertical';
                    // v6.8.67：EP / 第N集/期/季 完整显示与压缩
                    const epDigits = tag.match(/^EP\s*(\d{1,4})\s*([上下])?$/i);
                    const diMatch = tag.match(/^第\s*(\d{1,4})\s*([集话期章季])$/);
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
                        const numCell = document.createElement('span');
                        numCell.className = 'evt-ep-digits';
                        numCell.textContent = pad2(epDigits[1]) + (epDigits[2] || '');
                        numCell.style.cssText = cellBase.concat([
                            'writing-mode:horizontal-tb',
                            'text-orientation:upright',
                            'letter-spacing:-0.08em',
                        ]).join(';');
                        span.appendChild(numCell);
                    } else if (isVertTag && diMatch) {
                        span.appendChild(document.createTextNode('第'));
                        const numCell = document.createElement('span');
                        numCell.className = 'evt-ep-digits';
                        const unit = diMatch[2];
                        numCell.textContent = /[集话章]/.test(unit) ? pad2(diMatch[1]) : String(parseInt(diMatch[1], 10));
                        numCell.style.cssText = cellBase.concat([
                            'writing-mode:horizontal-tb',
                            'text-orientation:upright',
                            'letter-spacing:-0.08em',
                        ]).join(';');
                        span.appendChild(numCell);
                        span.appendChild(document.createTextNode(unit));
                    } else {
                        span.appendChild(document.createTextNode(tag));
                    }
                    titleEl.appendChild(span);
                    try { appendSubtitleColumns(subtitle, effectiveLayout(displayText(title, episode)) === 'vertical'); } catch (e) {}
                    applyEpisodeFontSize();
                    return;
                }
                const m = outText.match(/^(.*?)[\u2009\u00a0　]?\u2060(\d{1,4})$/);
                if (m) {
                    if (m[1]) span.appendChild(document.createTextNode(m[1]));
                    span.appendChild(document.createTextNode('\u2009\u2060'));
                    const epSpan = document.createElement('span');
                    epSpan.className = 'evt-ep-digits';
                    epSpan.textContent = m[2];
                    // 两位（及三位）集数整体压成约 1 个汉字字位：固定宽 1em + 负字距
                    const isVert = config.layout === 'vertical';
                    epSpan.style.cssText = [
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
                    span.appendChild(epSpan);
                } else {
                    if (config.layout === 'vertical') appendVerticalOrientedText(span, outText); else span.textContent = outText;
                }
                titleEl.appendChild(span);
            }
            try { appendSubtitleColumns(subtitle, effectiveLayout(displayText(title, episode)) === 'vertical'); } catch (e) {}
            applyEpisodeFontSize();
            return;
        }
        const showTitle = config.displayMode !== 'episode' && !!title;
        const showEp = config.displayMode !== 'title' && !!episode;
        if (showTitle) {
            const t = document.createElement('span');
            t.className = 'evt-title';
            const titleStr = tidyTitleSymbols(title);
            if (config.layout === 'vertical') appendVerticalOrientedText(t, titleStr);
            else t.textContent = titleStr;
            titleEl.appendChild(t);
        }
        // 竖排用换行分两列；横排单行，用间隔符，避免 nowrap 把集数裁掉
        if (showTitle && showEp) {
            // v6.8.0：竖排单列时不另起一列，用一个空格接在剧名后面
            // v6.8.1：横排双列/三列改用换行分隔（折行显示），其余仍用间隔符
            const colsNow = columnCountResolved();
            const sep = config.layout === 'horizontal'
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
        try { appendSubtitleColumns(subtitle, config.layout === 'vertical'); } catch (e) {}
        applyEpisodeFontSize();
    }

    function applyEpisodeFontSize() {
        if (!titleEl) return;
        const ep = titleEl.querySelector('.evt-episode');
        if (ep) ep.style.fontSize = computeEpisodeFontSize(currentTitleFs || 24) + 'px';
    }

    // v6.8.49：集数已含季号时，剧名里的「第N季」去掉，避免季号重复显示
    function cleanTitleSeason(title, episode) {
        if (!title || !episode || !/^第\s*\d+\s*季/.test(episode)) return title;
        const cleaned = title.replace(/第\s*\d+\s*季\s*/g, ' ').replace(/\s+/g, ' ').trim();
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
        if ((navForceAcceptUntil && Date.now() < navForceAcceptUntil)
            || (navDomOnlyUntil && Date.now() < navDomOnlyUntil)) {
            try {
                const norm = String(text || '').replace(/\s+/g, ' ').trim();
                const stale = String(staleTitleAfterNav || '').replace(/\s+/g, ' ').trim();
                if (norm && stale && norm === stale) return false;
                if (norm && (!stale || norm !== stale)) {
                    // 切页窗口：第一拍即可接受（pendingHits 在调用前已 +1）
                    return pendingHits >= 1;
                }
            } catch (e) {}
        }
        if (!prev) return pendingHits >= 2;
        if (text === prev) return true;
        const a = String(prev).replace(/\s+/g, '');
        const b = String(text).replace(/\s+/g, '');
        if (!b) return true;                       // 空结果交给 1.5s 宽限逻辑
        let k = 0;
        while (k < a.length && k < b.length && a[k] === b[k]) k++;
        const common = k / Math.max(1, Math.min(a.length, b.length));
        // v12.6.1：b 是 a 的纯前缀且明显更短时，完整剧名被截掉了尾部（年份/续集编号/副标题）。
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
        fastDetectTimer = setInterval(function () {
            if (!titleEl) return;
            if (Date.now() > fastDetectUntil) {
                clearInterval(fastDetectTimer);
                fastDetectTimer = null;
                return;
            }
            updateTitle();
        }, 260);
    }

    let purgeLogged = false;
    function updateTitle() {
        if (!titleEl) return;
        // 切页窗口已过仍无字：解除封锁，允许正常识别（避免一直空白）
        try {
            if (navDomOnlyUntil && Date.now() >= navDomOnlyUntil) {
                navDomOnlyUntil = 0;
                navForceAcceptUntil = 0;
                navPrevRawTitle = '';
            }
            if (staleTitleAfterNavAt && Date.now() - staleTitleAfterNavAt > 12000) {
                staleTitleAfterNav = '';
                staleTitleAfterNavAt = 0;
            }
        } catch (e) {}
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
        const title = cleanTitleSeason(info.title, info.episode);
        const episode = info.episode;
        const subtitle = (info && info.subtitle) ? String(info.subtitle).trim() : '';

        // 降级链：两个都有 → 剧名+集数；只有一个 → 只显示那一个；都没有 → 整块隐藏
        const parts = [];
        if (config.displayMode !== 'episode' && title) parts.push(title);
        if (config.displayMode !== 'title' && episode) parts.push(episode);
        const text = displayText(title, episode);

        detectState.title = title;
        detectState.episode = episode;
        detectState.subtitle = subtitle;
        try { ensureRotateTimer(); } catch (e) {}

        const nowHasText = !!text.trim();
        if (nowHasText) {
            lastHasTextAt = Date.now();
            if (!overlayHasText) { overlayHasText = true; __etsTextSince = Date.now(); applyTitleStyle(); }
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
            // 只拦截「与切页前显示的标题全文完全相同」——避免一直空白
            if (staleTitleAfterNav) {
                const norm = String(text || '').replace(/\s+/g, ' ').trim();
                const stale = String(staleTitleAfterNav).replace(/\s+/g, ' ').trim();
                const ageOk = (typeof staleTitleAfterNavAt === 'number')
                    ? (Date.now() - staleTitleAfterNavAt < 10000) : false;
                if (ageOk && norm && stale && norm === stale) {
                    pendingText = '';
                    pendingHits = 0;
                    boostDetect(2500);
                    refreshDetectState();
                    return;
                }
                // 已拿到不同文本：可进入接受流程（成功上屏后再清 stale）
            }
        } catch (e) {}
        if (text !== lastRenderedText && text !== pendingText) {
            pendingText = text;
            pendingHits = 1;
            boostDetect();
        } else if (text === pendingText) {
            pendingHits = Math.min(9, pendingHits + 1);
        }
        // 轮换开启时：完整识别文本未变就绝不重走「接受新内容」路径（否则会把 phase 打回 0）
        if (text === lastRenderedText) {
            if (!config.rotateDisplay || (titleEl && titleEl.textContent === lastRenderedDomText)) {
                refreshDetectState();
                return; // 文本没变就不重排
            }
            // 轮换改写了 DOM，但识别结果没变 → 只同步快照，不重置 phase
            try { if (titleEl) lastRenderedDomText = titleEl.textContent; } catch (e) {}
            refreshDetectState();
            return;
        }
        if (!acceptDetectedText(text)) {
            refreshDetectState();
            return; // 临时文本：不覆盖已显示的标题，避免画面中间先闪一个小字号横排
        }
        pendingText = '';
        pendingHits = 0;
        const hadRealText = !!(lastRenderedText && lastRenderedText.trim());
        // 仅在完整识别文本真正变化时，才从剧名侧重新开始轮换
        const contentReallyChanged = text !== lastRenderedText;
        lastRenderedText = text;
        // 成功上屏新标题：解除切页封锁
        try {
            staleTitleAfterNav = '';
            staleTitleAfterNavAt = 0;
            navPrevRawTitle = '';
            navPrevDocTitle = '';
            navForceAcceptUntil = 0;
            navDomOnlyUntil = 0;
        } catch (e) {}
        try {
            if (contentReallyChanged && config && config.rotateDisplay) rotatePhase = 0;
        } catch (e) {}
        stableTitleTop = null;
        stableStyleKey = '';
        if (Array.from(String(text).replace(/\s+/g, '')).length <= 8) {
            stableWrapFallback = false;
            titleWrapFallback = false;
        }
        // v6.8.70：文本切列与样式在 applyTitleStyle 内按「最终字号」一次完成
        // （字号变化也会触发重新切列，放大字号不再溢出屏幕）
        lastRenderedDomText = null;
        try {
            if (titleEl) {
                titleEl.style.removeProperty('visibility');
            }
        } catch (e) {}
        applyTitleStyle();
        lastRenderedDomText = titleEl.textContent;
        contentChangedAt = Date.now(); // 沉浸淡出重新计时
        // 跨域两层外链帧：把稳定剧名广播给播放器帧，帧内全屏补画时兜底取用
        try { broadcastTitleToFrames(title, episode, text); } catch (e) {}
        // 只在“原本已有内容 → 换成新内容”时重播，避免首次识别出来也闪一下
        if (hadRealText && nowHasText && config.replayOnEpisodeChange) playEntranceAnimation();
        refreshDetectState();
    }

    // ============ 全屏检测 ============

    // DPlayer（huaren.live）：网页全屏只改 class，不触发 fullscreenchange
    function watchDplayerFullscreen() {
        let bound = new WeakSet();
        const bind = (el) => {
            if (!el || bound.has(el)) return;
            bound.add(el);
            try {
                const obs = new MutationObserver(() => {
                    try { mountOverlays(); applyTitleStyle(true); } catch (e) {}
                });
                obs.observe(el, { attributes: true, attributeFilter: ['class'] });
            } catch (e) {}
        };
        const scan = () => {
            try {
                document.querySelectorAll('.dplayer, #player').forEach(bind);
            } catch (e) {}
        };
        scan();
        setInterval(scan, 2000);
        try {
            const mo = new MutationObserver(scan);
            mo.observe(document.documentElement, { childList: true, subtree: true });
        } catch (e) {}
    }

    function checkFullscreen() {
        try { recoverVideoFullscreenHost(); } catch (e) {}
        // 华人直播：iframe 原生大全屏 → CSS 铺满，剧名留在顶层
        try { demoteIframeNativeFullscreen(); } catch (e) {}
        // 通知帧内立刻重画镜像（帧自己的 fullscreenchange 不会触发，靠 2 秒轮询会先空一拍）
        try { nudgeFrameMirror(); } catch (e) {}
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
        // v12.6.7.0.0：全屏/窗口切换时同步面板高度档（非全屏减半）
        try { syncPanelWindowClass(); } catch (e) { /* ignore */ }
    }

    // 轻量校准：只在「宿主变了 / 全屏状态变了 / 节点被播放器重建摘掉」时才重绘，
    // 避免高频重写 cssText 造成闪烁。
    let lastBoxSig = '';
    function syncOverlay(force) {
        if (!titleEl) return;
        const host = getOverlayHost();
        const fsChanged = isFullscreen() !== lastFsState;
        // v12.1.0.0.1：分别核对「框挂在参照框宿主」与「齿轮/面板挂在 uiHost」
        const frameOk = !!(boxFrame && boxFrame.isConnected
            && titleEl.parentElement === boxFrame
            && boxFrame.parentElement === frameHostFor());
        const uiOk = !!(gearEl && gearEl.isConnected && gearEl.parentElement === (typeof panelHostFor === 'function' ? panelHostFor() : uiHostFor()))
            && (!isPanelVisible() || !panelEl || panelEl.parentElement === (typeof panelHostFor === 'function' ? panelHostFor() : uiHostFor()));
        const hostChanged = !titleEl.isConnected || !frameOk || !uiOk;
        const fadeChanged = shouldFadeNow() !== lastFaded;
        // v12.1.0.0.1：参照框挪了（页面滚动、播放窗口改尺寸）也要重排，否则剧名停在旧位置
        const b = refBox();
        const sig = (b.fs ? 1 : 0) + ':' + Math.round(b.left) + ':' + Math.round(b.top)
            + ':' + Math.round(b.width) + ':' + Math.round(b.height);
        const boxMoved = sig !== lastBoxSig;
        lastBoxSig = sig;
        if (force || fsChanged || hostChanged || fadeChanged || boxMoved) checkFullscreen();
    }

    ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange']
        .forEach(evt => document.addEventListener(evt, checkFullscreen));
    // 部分站点进入/退出伪全屏只触发 fullscreenerror 或不触发事件，靠下面的轮询兜底
    window.addEventListener('resize', () => syncOverlay(true));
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
        const onMutate = () => {
            if (throttled) return;
            throttled = true;
            requestAnimationFrame(() => {
                throttled = false;
                syncOverlay(true);
            });
        };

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

    /**
     * v12.6.7.0.0：非全屏（页面模式）时把设置面板的竖向占屏减半（只改高度，宽度/左右位置不动）。
     * 用 html 上的标记类切换 CSS；进出全屏、打开面板、重创面板时都会同步一次。
     */
    function syncPanelWindowClass() {
        try {
            document.documentElement.classList.toggle('ets-panel-window', !isFullscreen());
        } catch (e) { /* ignore */ }
    }


    // ============ 界面语言：设置面板文案（中 / EN / FR） ============
    // 只翻「设置面板自己的文案」：标题栏、分区标题、选项、按钮、提示、面板内识别状态与诊断行、面板操作提示条。
    // 不翻：剧名浮层内容（标题/集数来自站点）、油猴扩展菜单项（「名单」类菜单的路由判断依赖中文关键词）、白名单导出文件格式。
    const KV_LANG = 'vei-lang';
    const KV_LANG_LEGACY = 'evi-lang'; // 旧键，仅用于读取兜底
    const I18N = {
        zh: {
            colon: "：", space: "　", parenOpen: "（", parenClose: "）",
            panelTitle: "显示设置",
            tabMain: "总开关", tabLayout: "布局", tabStyle: "外观", tabPosFs: "全屏位置",
            tabPosWin: "非全屏", tabBehavior: "行为", tabHotkey: "快捷键", tabFloat: "悬浮",
            tabHost: "白名单", tabData: "数据",
            secMain: "总开关",
            lblEnabled: "启用显示",
            lblPerSite: "按网站独立配置",
            presetPc: "电脑", presetMobile: "手机", presetMinimal: "极简",
            secLayout: "布局与内容",
            lblPosition: "水平位置",
            optLeft: "左侧", optCenter: "居中", optRight: "右侧",
            lblLayout: "排列方向",
            optVertical: "竖排", optHorizontal: "横排",
            lblVerticalDir: "竖排换列方向",
            optLr: "从左到右", optRl: "从右到左",
            lblDisplayMode: "显示内容",
            optBoth: "剧名 + 集数", optTitleOnly: "仅剧名", optEpisodeOnly: "仅集数",
            lblCompactEp: "剧名+集数合并显示",
            lblShowSubtitle: "显示副标题",
            lblRotateDisplay: "剧名与副标题/集数轮换（30秒）",
            lblScrollLongTitle: "长标题上下滚动",
            lblColumns: "列数",
            optColumnsAuto: "自动（放不下再折列）",
            optCol1: "单列", optCol2: "双列", optCol3: "三列",
            lblColGap: "列间距",
            lblUprightDigits: "数字/字母竖立",
            lblCenterRestCols: "首列居中，其余列靠底",
            lblCustomText: "自定义文字（留空自动识别）",
            phCustomText: "留空自动识别",
            secStyle: "外观样式",
            lblTheme: "主题",
            theme_default: "默认暗色", theme_cyberpunk: "赛博朋克", theme_minimal: "极简白", theme_neon: "霓虹渐变",
            lblFontSize: "全屏字号",
            lblFontSizeWindow: "非全屏字号",
            lblFollowFullscreen: "（0=跟随全屏）",
            lblEpSize: "集数字号",
            valAuto: "自动",
            lblEpAuto: "（0=自动）",
            lblFontWeight: "字体粗细",
            optWeightNormal: "普通", optWeightBold: "粗体", optWeightBlack: "特粗",
            lblColor: "文字颜色",
            lblRainbow: "炫彩渐变字",
            lblRainbowStyle: "渐变配色",
            pal_rainbow: "七彩", pal_spectrum: "光谱", pal_neon: "霓虹", pal_aurora: "极光", pal_sunset: "晚霞", pal_gold: "流金", pal_candy: "糖果", pal_ocean: "深海", pal_forest: "森林", pal_fire: "烈焰", pal_ice: "冰晶", pal_pastel: "马卡龙", pal_cyber: "赛博", pal_rose: "玫瑰", pal_tropical: "热带", pal_grape: "葡萄", pal_magma: "岩浆", pal_mint: "薄荷",
            lblBgOpacity: "背景透明度",
            secPosFs: "全屏位置",
            lblOffsetY: "垂直位置",
            lblOffsetYHint: "（0%=贴顶，100%=贴底）",
            lblOffsetYPx: "垂直偏移",
            lblOffsetXPx: "水平偏移",
            subPosVert: "竖排垂直位置",
            subPosHoriz: "横排垂直位置（与竖排独立）",
            lblOffsetYVert: "竖排垂直位置",
            lblOffsetYPxVert: "竖排垂直偏移",
            lblOffsetYHoriz: "横排垂直位置",
            lblOffsetYPxHoriz: "横排垂直偏移",
            secPosWin: "非全屏位置（页面模式）",
            secBehavior: "显示行为",
            lblAnimation: "启用入场动画",
            lblReplayAnim: "切集时重播入场动画",
            lblAdaptive: "小屏自动缩小字号",
            lblAutoHideFs: "全屏时隐藏标题",
            lblOnlyFs: "仅全屏时显示标题",
            lblTouchMode: "启用触摸手势",
            lblImmersiveFade: "沉浸淡出",
            lblFadeHint: "（0=常显）",
            secHotkey: "快捷键",
            lblHotkeyToggle: "切换显示",
            lblHotkeySettings: "打开设置",
            btnEdit: "修改",
            waitKey: "按下组合键...",
            secFloat: "悬浮按钮",
            lblAvatarUrl: "头像图片地址（留空 = 内置）",
            phAvatarUrl: "https://… 图片地址",
            btnUpload: "上传图片",
            btnClearAvatar: "清除头像",
            lblHideFloat: "隐藏悬浮按钮",
            lblFloatLocked: "锁定悬浮位置",
            lblAvatarFsOnly: "头像仅全屏显示",
            btnResetFloat: "重置悬浮位置",
            hintFloat: "点悬浮按钮打开本面板；隐藏时可用快捷键 {key}。",
            secHost: "站点白名单",
            hintHost: "门户/社交等默认不启动；加入后强制启用（含子域）。",
            phHostInput: "example.com（可多行/逗号分隔）",
            btnHostAdd: "添加域名",
            btnHostAddCur: "加入当前站点",
            btnHostExport: "导出名单",
            btnHostImport: "导入名单",
            wlEmpty: "还没有添加站点",
            wlThisSite: "（本站）",
            lblDelete: "删除",
            secData: "数据管理",
            btnSave: "保存设置",
            hintSave: "调整后即时生效；保存写入油猴存储（localStorage 兜底）。",
            btnExportCur: "导出当前",
            btnImportCfg: "导入配置",
            btnBackup: "备份全部",
            btnRestore: "恢复备份",
            secCloud: "云存储（WebDAV 直传）",
            hintCloud: "填一个支持读取和写入的地址，例如坚果云 WebDAV 的文件链接；口令只存本机，不会写进备份文件。",
            phCloudUser: "用户名",
            phCloudPass: "口令",
            btnCloudUp: "上传到云",
            btnCloudDown: "从云恢复",
            btnCloudDiag: "诊断",
            cloudNeedUrl: "请先填写云存储地址",
            cloudUploading: "正在上传…",
            cloudUploaded: "已上传 {t}",
            cloudUploadFail: "上传失败：{e}",
            cloudLoading: "正在读取云端配置…",
            cloudLoadFail: "读取失败：{e}",
            cloudRestored: "已恢复 {n} 项，即将刷新…",
            cloudBad: "云端备份无效",
            cloudDiagRunning: "诊断中…",
            cloudNoXhr: "脚本管理器未开放跨站请求",
            cloudNetErr: "网络错误",
            cloudTimeout: "超时",
            btnReset: "重置默认",
            lblSiteInfo: "当前站点",
            lblStorage: "存储",
            storeGM: "油猴存储",
            lblLock: "锁定防误触",
            lblUnlock: "已锁定（点按解锁）",
            detectPrefix: "识别结果 → 剧名：",
            detectEpisode: "集数：",
            detectSource: "来源：",
            srcCustom: "自定义文字",
            srcAuto: "自动识别",
            detectNone: "未识别",
            diagTabTitle: "诊断｜标签标题",
            diagHeadArea: "标题区",
            diagJsonLd: "JSON-LD",
            diagIq: "爱奇艺专用",
            diagOldCover: "旧覆盖",
            diagPurged: "已清 {n} 条",
            diagNone: "无",
            diagNode: "标题节点",
            diagHost: "宿主",
            diagFs: "全屏",
            diagRole: "角色",
            diagInFrame: "帧内",
            diagParent: "父页",
            diagCompat: "兼容兜底",
            diagCompatOn: "已启用",
            diagCompatOff: "未启用",
            diagCompatBySite: "按站记忆",
            toastSaved: "设置已保存（重启浏览器后依然生效）",
            toastSaveFail: "保存失败：浏览器或扩展拒绝写入存储",
            toastAvatarUrl: "头像地址已更新",
            toastAvatarBuiltin: "已恢复内置头像",
            toastFloatOn: "已显示页面悬浮设置",
            toastFloatOff: "已隐藏页面悬浮设置，可用快捷键或油猴菜单打开设置",
            toastFloatLocked: "悬浮位置已锁定",
            toastFloatUnlocked: "已解锁，可拖动悬浮按钮",
            toastFloatReset: "已重置到右上角",
            toastAvatarUpdated: "头像已更新",
            toastImgFail: "图片读取失败",
            toastOpenFail: "打开设置失败，请刷新后重试",
            toastOpenFailMenu: "打开设置失败，请用油猴菜单或 Alt+S",
            toastCreatePanelFail: "创建设置面板失败: ",
            toastPosSaved: "悬浮位置已保存",
            toastWlRemoved: "已移出白名单：{h}",
            toastWlNoHost: "没有识别到有效域名",
            toastWlAdded: "已加入 {n} 个站点（刷新后生效）",
            toastWlExists: "这些站点已在名单里",
            toastWlEmpty: "白名单为空",
            toastWlExported: "已导出 {n} 个站点",
            toastWlExportFail: "导出失败：{msg}",
            toastReadFail: "读取文件失败",
            alertImportOk: "已导入 {n} 项配置，页面将刷新生效",
            alertImportBad: "配置文件无效！",
            alertNoConfig: "没有读到任何已保存配置",
            alertBackupOk: "已导出 {n} 项配置（含所有站点），重装后可点「恢复备份」导入",
            alertRestoreOk: "已恢复 {n} 项配置，页面将刷新生效",
            alertRestoreBad: "备份文件无效！",
            alertForeignBackup: "这份备份来自 {script}，仍要导入吗？",
            confirmReset: "确认重置为默认配置？",
            gearTitle: "显示设置（点击打开）",
            gearTitleLocked: "显示设置（已锁定位置，点击打开）",
            gearTitleFree: "显示设置（可拖动；面板中可锁定位置）"
            ,gestTap: "点击", gestDrag: "拖动", gestDbl: "双击", gestSwipe: "边缘右滑",
            gestTapGear: "头像按钮：打开 / 关闭设置面板",
            gestDragGear: "拖动头像按钮：移动悬浮按钮位置（位置自动记忆）",
            gestDragHeader: "拖动面板标题栏：移动面板位置",
            gestDblTitle: "双击标题：隐藏标题（需开启触摸手势）",
            gestEdgeSwipe: "左侧边缘右滑：切换标题显示（需开启触摸手势）",
            toastEnabledOn: "已开启显示", toastEnabledOff: "已关闭显示",
            toastPresetMobileApplied: "已应用手机预设",
            toastAvatarFsOnly: "头像仅全屏显示", toastAvatarAlways: "头像常驻显示",
            toastTouchGesturesOn: "触摸手势已开", toastTouchGesturesOff: "触摸手势已关"
        },
        en: {
            colon: ": ", space: " ", parenOpen: "(", parenClose: ")",
            panelTitle: "Display settings",
            tabMain: "Master", tabLayout: "Layout", tabStyle: "Look", tabPosFs: "Fullscreen",
            tabPosWin: "Window", tabBehavior: "Behavior", tabHotkey: "Hotkeys", tabFloat: "Floating",
            tabHost: "Whitelist", tabData: "Data",
            secMain: "Master switch",
            lblEnabled: "Show the overlay",
            lblPerSite: "Per-site settings",
            presetPc: "Desktop", presetMobile: "Phone", presetMinimal: "Minimal",
            secLayout: "Layout and content",
            lblPosition: "Horizontal position",
            optLeft: "Left", optCenter: "Center", optRight: "Right",
            lblLayout: "Orientation",
            optVertical: "Vertical", optHorizontal: "Horizontal",
            lblVerticalDir: "Column order",
            optLr: "Left to right", optRl: "Right to left",
            lblDisplayMode: "Content",
            optBoth: "Title + episode", optTitleOnly: "Title only", optEpisodeOnly: "Episode only",
            lblCompactEp: "Merge title and episode",
            lblShowSubtitle: "Show subtitle",
            lblRotateDisplay: "Rotate title ↔ subtitle/ep (30s)",
            lblScrollLongTitle: "Scroll long titles vertically",
            lblColumns: "Columns",
            optColumnsAuto: "Auto (wrap when full)",
            optCol1: "One column", optCol2: "Two columns", optCol3: "Three columns",
            lblColGap: "Column gap",
            lblUprightDigits: "Upright digits and letters",
            lblCenterRestCols: "First column centered, others bottom-aligned",
            lblCustomText: "Custom text (empty = auto)",
            phCustomText: "Leave empty for auto",
            secStyle: "Appearance",
            lblTheme: "Theme",
            theme_default: "Default dark", theme_cyberpunk: "Cyberpunk", theme_minimal: "Minimal light", theme_neon: "Neon gradient",
            lblFontSize: "Fullscreen size",
            lblFontSizeWindow: "Window size",
            lblFollowFullscreen: " (0 = follow fullscreen)",
            lblEpSize: "Episode size",
            valAuto: "Auto",
            lblEpAuto: " (0 = auto)",
            lblFontWeight: "Weight",
            optWeightNormal: "Normal", optWeightBold: "Bold", optWeightBlack: "Extra bold",
            lblColor: "Text color",
            lblRainbow: "Rainbow gradient text",
            lblRainbowStyle: "Gradient palette",
            pal_rainbow: "Rainbow", pal_spectrum: "Spectrum", pal_neon: "Neon", pal_aurora: "Aurora", pal_sunset: "Sunset", pal_gold: "Gold", pal_candy: "Candy", pal_ocean: "Ocean", pal_forest: "Forest", pal_fire: "Flame", pal_ice: "Ice", pal_pastel: "Pastel", pal_cyber: "Cyber", pal_rose: "Rose", pal_tropical: "Tropical", pal_grape: "Grape", pal_magma: "Magma", pal_mint: "Mint",
            lblBgOpacity: "Background opacity",
            secPosFs: "Fullscreen position",
            lblOffsetY: "Vertical position",
            lblOffsetYHint: " (0% = top, 100% = bottom)",
            lblOffsetYPx: "Vertical offset",
            lblOffsetXPx: "Horizontal offset",
            subPosVert: "Vertical layout",
            subPosHoriz: "Horizontal layout (independent)",
            lblOffsetYVert: "Vertical layout position",
            lblOffsetYPxVert: "Vertical layout offset",
            lblOffsetYHoriz: "Horizontal layout position",
            lblOffsetYPxHoriz: "Horizontal layout offset",
            secPosWin: "Window position (page mode)",
            secBehavior: "Behavior",
            lblAnimation: "Entrance animation",
            lblReplayAnim: "Replay the animation on episode change",
            lblAdaptive: "Shrink the font on small screens",
            lblAutoHideFs: "Hide the title in fullscreen",
            lblOnlyFs: "Show the title in fullscreen only",
            lblTouchMode: "Touch gestures",
            lblImmersiveFade: "Immersive fade",
            lblFadeHint: " (0 = always visible)",
            secHotkey: "Hotkeys",
            lblHotkeyToggle: "Toggle overlay",
            lblHotkeySettings: "Open settings",
            btnEdit: "Change",
            waitKey: "Press a key combo...",
            secFloat: "Floating button",
            lblAvatarUrl: "Avatar image URL (empty = built-in)",
            phAvatarUrl: "https://… image URL",
            btnUpload: "Upload image",
            btnClearAvatar: "Clear avatar",
            lblHideFloat: "Hide the floating button",
            lblFloatLocked: "Lock the floating position",
            lblAvatarFsOnly: "Show the avatar in fullscreen only",
            btnResetFloat: "Reset the floating position",
            hintFloat: "Tap the floating button to open this panel; if it is hidden, use the hotkey {key}.",
            secHost: "Site whitelist",
            hintHost: "Portal and social sites are off by default; adding one forces it on (subdomains included).",
            phHostInput: "example.com (multiple lines or commas)",
            btnHostAdd: "Add domain",
            btnHostAddCur: "Add current site",
            btnHostExport: "Export list",
            btnHostImport: "Import list",
            wlEmpty: "No sites added yet",
            wlThisSite: "(this site)",
            lblDelete: "Delete",
            secData: "Data",
            btnSave: "Save settings",
            hintSave: "Changes apply instantly; saving writes to userscript storage (localStorage fallback).",
            btnExportCur: "Export current",
            btnImportCfg: "Import config",
            btnBackup: "Back up all",
            btnRestore: "Restore backup",
            secCloud: "Cloud storage (direct WebDAV)",
            hintCloud: "Enter a URL that supports reading and writing, e.g. a 坚果云 WebDAV file link; the password stays on this device and is never written into backups.",
            phCloudUser: "Username",
            phCloudPass: "Password",
            btnCloudUp: "Upload to cloud",
            btnCloudDown: "Restore from cloud",
            btnCloudDiag: "Diagnose",
            cloudNeedUrl: "Fill in the cloud storage URL first",
            cloudUploading: "Uploading…",
            cloudUploaded: "Uploaded {t}",
            cloudUploadFail: "Upload failed: {e}",
            cloudLoading: "Loading from the cloud…",
            cloudLoadFail: "Load failed: {e}",
            cloudRestored: "Restored {n} items, reloading…",
            cloudBad: "The cloud backup is invalid",
            cloudDiagRunning: "Diagnosing…",
            cloudNoXhr: "This userscript manager does not allow cross-site requests",
            cloudNetErr: "Network error",
            cloudTimeout: "Timed out",
            btnReset: "Reset defaults",
            lblSiteInfo: "Current site",
            lblStorage: "Storage",
            storeGM: "Userscript storage",
            lblLock: "Lock to avoid mis-taps",
            lblUnlock: "Locked (tap to unlock)",
            detectPrefix: "Detected → title: ",
            detectEpisode: "Episode: ",
            detectSource: "Source: ",
            srcCustom: "custom text",
            srcAuto: "auto-detected",
            detectNone: "not detected",
            diagTabTitle: "Diagnostic | tab title",
            diagHeadArea: "Heading area",
            diagJsonLd: "JSON-LD",
            diagIq: "iQIYI-specific",
            diagOldCover: "Old overlay",
            diagPurged: "{n} cleaned",
            diagNone: "none",
            diagNode: "Title node",
            diagHost: "Host",
            diagFs: "Fullscreen",
            diagRole: "Role",
            diagInFrame: "in frame",
            diagParent: "parent page",
            diagCompat: "Compat fallback",
            diagCompatOn: "enabled",
            diagCompatOff: "disabled",
            diagCompatBySite: "remembered per site",
            toastSaved: "Settings saved (still active after a browser restart)",
            toastSaveFail: "Save failed: the browser or extension refused the storage write",
            toastAvatarUrl: "Avatar URL updated",
            toastAvatarBuiltin: "Built-in avatar restored",
            toastFloatOn: "Floating settings shown",
            toastFloatOff: "Floating button hidden; open settings with the hotkey or the userscript menu",
            toastFloatLocked: "Floating position locked",
            toastFloatUnlocked: "Unlocked; you can drag the floating button",
            toastFloatReset: "Moved back to the top-right corner",
            toastAvatarUpdated: "Avatar updated",
            toastImgFail: "Failed to read the image",
            toastOpenFail: "Failed to open settings, please refresh and try again",
            toastOpenFailMenu: "Failed to open settings, use the userscript menu or Alt+S",
            toastCreatePanelFail: "Failed to create the settings panel: ",
            toastPosSaved: "Floating position saved",
            toastWlRemoved: "Removed from the whitelist: {h}",
            toastWlNoHost: "No valid domain found",
            toastWlAdded: "Added {n} site(s), refresh to apply",
            toastWlExists: "Those sites are already in the list",
            toastWlEmpty: "The whitelist is empty",
            toastWlExported: "Exported {n} site(s)",
            toastWlExportFail: "Export failed: {msg}",
            toastReadFail: "Failed to read the file",
            alertImportOk: "Imported {n} settings, the page will refresh",
            alertImportBad: "Invalid config file!",
            alertNoConfig: "No saved settings found",
            alertBackupOk: "Exported {n} settings (all sites); use \"Restore backup\" after reinstalling",
            alertRestoreOk: "Restored {n} settings, the page will refresh",
            alertRestoreBad: "Invalid backup file!",
            alertForeignBackup: "This backup comes from {script}. Import it anyway?",
            confirmReset: "Reset to the default settings?",
            gearTitle: "Display settings (tap to open)",
            gearTitleLocked: "Display settings (position locked, tap to open)",
            gearTitleFree: "Display settings (draggable; lock the position in the panel)"
            ,gestTap: "Tap", gestDrag: "Drag", gestDbl: "Double-tap", gestSwipe: "Edge swipe",
            gestTapGear: "Avatar button: open / close the settings panel",
            gestDragGear: "Drag the avatar button: move the floating button (position remembered)",
            gestDragHeader: "Drag the panel title bar: move the panel",
            gestDblTitle: "Double-tap the title: hide the overlay (touch gestures on)",
            gestEdgeSwipe: "Swipe right from the left edge: toggle the overlay (touch gestures on)",
            toastEnabledOn: "Overlay shown", toastEnabledOff: "Overlay hidden",
            toastPresetMobileApplied: "Mobile preset applied",
            toastAvatarFsOnly: "Avatar shown in fullscreen only", toastAvatarAlways: "Avatar always visible",
            toastTouchGesturesOn: "Touch gestures on", toastTouchGesturesOff: "Touch gestures off"
        },
        fr: {
            colon: " : ", space: " ", parenOpen: " (", parenClose: ")",
            panelTitle: "Réglages d'affichage",
            tabMain: "Général", tabLayout: "Mise en page", tabStyle: "Apparence", tabPosFs: "Plein écran",
            tabPosWin: "Fenêtre", tabBehavior: "Comportement", tabHotkey: "Raccourcis", tabFloat: "Flottant",
            tabHost: "Liste blanche", tabData: "Données",
            secMain: "Interrupteur principal",
            lblEnabled: "Afficher la superposition",
            lblPerSite: "Réglages par site",
            presetPc: "Ordinateur", presetMobile: "Téléphone", presetMinimal: "Minimal",
            secLayout: "Mise en page et contenu",
            lblPosition: "Position horizontale",
            optLeft: "Gauche", optCenter: "Centre", optRight: "Droite",
            lblLayout: "Orientation",
            optVertical: "Vertical", optHorizontal: "Horizontal",
            lblVerticalDir: "Sens des colonnes",
            optLr: "De gauche à droite", optRl: "De droite à gauche",
            lblDisplayMode: "Contenu affiché",
            optBoth: "Titre + épisode", optTitleOnly: "Titre seul", optEpisodeOnly: "Épisode seul",
            lblCompactEp: "Fusionner titre et épisode",
            lblShowSubtitle: "Afficher le sous-titre",
            lblRotateDisplay: "Alterner titre ↔ sous-titre/épisode (30s)",
            lblScrollLongTitle: "Défilement vertical des longs titres",
            lblColumns: "Colonnes",
            optColumnsAuto: "Auto (retour à la ligne si besoin)",
            optCol1: "Une colonne", optCol2: "Deux colonnes", optCol3: "Trois colonnes",
            lblColGap: "Espacement des colonnes",
            lblUprightDigits: "Chiffres et lettres debout",
            lblCenterRestCols: "1re colonne centrée, autres alignées en bas",
            lblCustomText: "Texte personnalisé (vide = auto)",
            phCustomText: "Laisser vide pour auto",
            secStyle: "Apparence",
            lblTheme: "Thème",
            theme_default: "Sombre par défaut", theme_cyberpunk: "Cyberpunk", theme_minimal: "Clair minimal", theme_neon: "Dégradé néon",
            lblFontSize: "Taille en plein écran",
            lblFontSizeWindow: "Taille en fenêtre",
            lblFollowFullscreen: " (0 = suivre le plein écran)",
            lblEpSize: "Taille de l'épisode",
            valAuto: "Auto",
            lblEpAuto: " (0 = auto)",
            lblFontWeight: "Graisse",
            optWeightNormal: "Normal", optWeightBold: "Gras", optWeightBlack: "Très gras",
            lblColor: "Couleur du texte",
            lblRainbow: "Texte dégradé arc-en-ciel",
            lblRainbowStyle: "Palette du dégradé",
            pal_rainbow: "Arc-en-ciel", pal_neon: "Néon", pal_aurora: "Aurore", pal_sunset: "Coucher de soleil", pal_gold: "Or",
            lblBgOpacity: "Opacité du fond",
            secPosFs: "Position en plein écran",
            lblOffsetY: "Position verticale",
            lblOffsetYHint: " (0 % = haut, 100 % = bas)",
            lblOffsetYPx: "Décalage vertical",
            subPosVert: "Disposition verticale",
            subPosHoriz: "Disposition horizontale (indépendante)",
            lblOffsetYVert: "Position verticale (vertical)",
            lblOffsetYPxVert: "Décalage vertical (vertical)",
            lblOffsetYHoriz: "Position verticale (horizontal)",
            lblOffsetYPxHoriz: "Décalage vertical (horizontal)",
            lblOffsetXPx: "Décalage horizontal",
            secPosWin: "Position en fenêtre (mode page)",
            secBehavior: "Comportement",
            lblAnimation: "Animation d'entrée",
            lblReplayAnim: "Rejouer l'animation au changement d'épisode",
            lblAdaptive: "Réduire la police sur petit écran",
            lblAutoHideFs: "Masquer le titre en plein écran",
            lblOnlyFs: "Afficher le titre seulement en plein écran",
            lblTouchMode: "Gestes tactiles",
            lblImmersiveFade: "Fondu immersif",
            lblFadeHint: " (0 = toujours visible)",
            secHotkey: "Raccourcis",
            lblHotkeyToggle: "Basculer l'affichage",
            lblHotkeySettings: "Ouvrir les réglages",
            btnEdit: "Modifier",
            waitKey: "Appuyez sur une combinaison...",
            secFloat: "Bouton flottant",
            lblAvatarUrl: "URL de l'avatar (vide = intégré)",
            phAvatarUrl: "https://… URL de l'image",
            btnUpload: "Téléverser une image",
            btnClearAvatar: "Effacer l'avatar",
            lblHideFloat: "Masquer le bouton flottant",
            lblFloatLocked: "Verrouiller la position flottante",
            lblAvatarFsOnly: "Avatar seulement en plein écran",
            btnResetFloat: "Réinitialiser la position flottante",
            hintFloat: "Touchez le bouton flottant pour ouvrir ce panneau ; s'il est masqué, utilisez le raccourci {key}.",
            secHost: "Liste blanche de sites",
            hintHost: "Les portails et réseaux sociaux sont désactivés par défaut ; un site ajouté est forcé (sous-domaines inclus).",
            phHostInput: "example.com (plusieurs lignes ou virgules)",
            btnHostAdd: "Ajouter un domaine",
            btnHostAddCur: "Ajouter le site actuel",
            btnHostExport: "Exporter la liste",
            btnHostImport: "Importer la liste",
            wlEmpty: "Aucun site ajouté",
            wlThisSite: "(ce site)",
            lblDelete: "Supprimer",
            secData: "Données",
            btnSave: "Enregistrer",
            hintSave: "Les changements s'appliquent immédiatement ; l'enregistrement écrit dans le stockage du gestionnaire (localStorage en secours).",
            btnExportCur: "Exporter l'actuel",
            btnImportCfg: "Importer la config",
            btnBackup: "Sauvegarder tout",
            btnRestore: "Restaurer la sauvegarde",
            secCloud: "Stockage cloud (WebDAV direct)",
            hintCloud: "Indiquez une URL lisible et inscriptible, p. ex. un fichier WebDAV 坚果云 ; le mot de passe reste sur cet appareil et n’est jamais écrit dans les sauvegardes.",
            phCloudUser: "Utilisateur",
            phCloudPass: "Mot de passe",
            btnCloudUp: "Envoyer vers le cloud",
            btnCloudDown: "Restaurer depuis le cloud",
            btnCloudDiag: "Diagnostic",
            cloudNeedUrl: "Indiquez d’abord l’URL du stockage cloud",
            cloudUploading: "Envoi…",
            cloudUploaded: "Envoyé {t}",
            cloudUploadFail: "Échec de l’envoi : {e}",
            cloudLoading: "Lecture de la configuration cloud…",
            cloudLoadFail: "Échec de la lecture : {e}",
            cloudRestored: "{n} éléments restaurés, rechargement…",
            cloudBad: "La sauvegarde cloud est invalide",
            cloudDiagRunning: "Diagnostic…",
            cloudNoXhr: "Ce gestionnaire de scripts n’autorise pas les requêtes intersites",
            cloudNetErr: "Erreur réseau",
            cloudTimeout: "Délai dépassé",
            btnReset: "Réinitialiser",
            lblSiteInfo: "Site actuel",
            lblStorage: "Stockage",
            storeGM: "Stockage du gestionnaire",
            lblLock: "Verrouiller (anti-fausse manip)",
            lblUnlock: "Verrouillé (toucher pour déverrouiller)",
            detectPrefix: "Détection → titre : ",
            detectEpisode: "Épisode : ",
            detectSource: "Source : ",
            srcCustom: "texte personnalisé",
            srcAuto: "détection auto",
            detectNone: "non détecté",
            diagTabTitle: "Diagnostic | titre de l'onglet",
            diagHeadArea: "Zone du titre",
            diagJsonLd: "JSON-LD",
            diagIq: "Spécifique iQIYI",
            diagOldCover: "Ancienne superposition",
            diagPurged: "{n} supprimés",
            diagNone: "aucun",
            diagNode: "Nœud du titre",
            diagHost: "Hôte",
            diagFs: "Plein écran",
            diagRole: "Rôle",
            diagInFrame: "dans le cadre",
            diagParent: "page parente",
            diagCompat: "Repli de compatibilité",
            diagCompatOn: "activé",
            diagCompatOff: "désactivé",
            diagCompatBySite: "mémorisé par site",
            toastSaved: "Réglages enregistrés (conservés après redémarrage)",
            toastSaveFail: "Échec de l'enregistrement : le navigateur ou l'extension refuse l'écriture",
            toastAvatarUrl: "URL de l'avatar mise à jour",
            toastAvatarBuiltin: "Avatar intégré restauré",
            toastFloatOn: "Réglages flottants affichés",
            toastFloatOff: "Bouton flottant masqué ; ouvrez les réglages par le raccourci ou le menu du gestionnaire",
            toastFloatLocked: "Position flottante verrouillée",
            toastFloatUnlocked: "Déverrouillé ; vous pouvez déplacer le bouton flottant",
            toastFloatReset: "Replacé en haut à droite",
            toastAvatarUpdated: "Avatar mis à jour",
            toastImgFail: "Échec de lecture de l'image",
            toastOpenFail: "Impossible d'ouvrir les réglages, actualisez la page et réessayez",
            toastOpenFailMenu: "Impossible d'ouvrir les réglages, utilisez le menu du gestionnaire ou Alt+S",
            toastCreatePanelFail: "Échec de création du panneau de réglages : ",
            toastPosSaved: "Position flottante enregistrée",
            toastWlRemoved: "Retiré de la liste blanche : {h}",
            toastWlNoHost: "Aucun domaine valide trouvé",
            toastWlAdded: "{n} site(s) ajouté(s), actualisez pour appliquer",
            toastWlExists: "Ces sites sont déjà dans la liste",
            toastWlEmpty: "La liste blanche est vide",
            toastWlExported: "{n} site(s) exporté(s)",
            toastWlExportFail: "Échec de l'export : {msg}",
            toastReadFail: "Échec de lecture du fichier",
            alertImportOk: "{n} réglages importés, la page va s'actualiser",
            alertImportBad: "Fichier de configuration invalide !",
            alertNoConfig: "Aucun réglage enregistré trouvé",
            alertBackupOk: "{n} réglages exportés (tous les sites) ; utilisez « Restaurer la sauvegarde » après réinstallation",
            alertRestoreOk: "{n} réglages restaurés, la page va s'actualiser",
            alertRestoreBad: "Fichier de sauvegarde invalide !",
            alertForeignBackup: "Cette sauvegarde provient de {script}. L'importer quand même ?",
            confirmReset: "Réinitialiser aux valeurs par défaut ?",
            gearTitle: "Réglages d'affichage (toucher pour ouvrir)",
            gearTitleLocked: "Réglages d'affichage (position verrouillée, toucher pour ouvrir)",
            gearTitleFree: "Réglages d'affichage (déplaçable ; verrouillage dans le panneau)"
            ,gestTap: "Toucher", gestDrag: "Glisser", gestDbl: "Double toucher", gestSwipe: "Glissement au bord",
            gestTapGear: "Bouton avatar : ouvrir / fermer les réglages",
            gestDragGear: "Faire glisser le bouton avatar : déplacer le bouton flottant (position mémorisée)",
            gestDragHeader: "Faire glisser la barre de titre : déplacer le panneau",
            gestDblTitle: "Double toucher le titre : masquer la superposition (gestes tactiles activés)",
            gestEdgeSwipe: "Glisser vers la droite au bord gauche : afficher ou masquer (gestes tactiles activés)",
            toastEnabledOn: "Superposition affichée", toastEnabledOff: "Superposition masquée",
            toastPresetMobileApplied: "Préréglage mobile appliqué",
            toastAvatarFsOnly: "Avatar affiché en plein écran uniquement", toastAvatarAlways: "Avatar toujours visible",
            toastTouchGesturesOn: "Gestes tactiles activés", toastTouchGesturesOff: "Gestes tactiles désactivés"
        }
    };

    // 语言偏好单独存一个键（不进站点配置，也不参与预设/导入导出/重置），默认中文。
    // 优先油猴存储 GM_getValue/GM_setValue；管理器不给存储时退回 localStorage，键名都是 evi-lang。
    let __eviLangCache = null;
    function readLang() {
        if (__eviLangCache) return __eviLangCache;
        let v = null;
        try {
            if (typeof GM_getValue === 'function') {
                const g = GM_getValue(KV_LANG, null);
                if (g !== null && g !== undefined && g !== '') v = String(g);
            }
        } catch (e) {}
        if (v === null) {
            try { v = localStorage.getItem(KV_LANG); } catch (e) { v = null; }
        }
        if (v === null || v === '') { // 兼容旧版 evi-lang
            try {
                if (typeof GM_getValue === 'function') {
                    const g2 = GM_getValue(KV_LANG_LEGACY, null);
                    if (g2 !== null && g2 !== undefined && g2 !== '') v = String(g2);
                }
            } catch (e) {}
            if (v === null || v === '') { try { v = localStorage.getItem(KV_LANG_LEGACY); } catch (e) { v = null; } }
        }
        v = String(v || '').trim().toLowerCase().slice(0, 2);
        __eviLangCache = (v === 'en' || v === 'fr') ? v : 'zh';
        return __eviLangCache;
    }
    function writeLang(v) {
        const lang = (v === 'en' || v === 'fr') ? v : 'zh';
        __eviLangCache = lang;
        try { if (typeof GM_setValue === 'function') GM_setValue(KV_LANG, lang); } catch (e) {}
        try { localStorage.setItem(KV_LANG, lang); } catch (e) {}
        return lang;
    }
    // 取字典文案；缺键回退中文，再缺回退键名。{name} 形式的占位符按 subs 替换。
    function tr(key, subs) {
        const pack = I18N[readLang()] || I18N.zh;
        let s = pack[key];
        if (s === undefined || s === null) s = I18N.zh[key];
        if (s === undefined || s === null) return String(key);
        s = String(s);
        if (subs) {
            s = s.replace(/\{(\w+)\}/g, function (m, k) {
                return (subs[k] === undefined || subs[k] === null) ? m : String(subs[k]);
            });
        }
        return s;
    }
    function themeLabel(k) {
        const s = I18N[readLang()] ? I18N[readLang()]['theme_' + k] : null;
        return s || (THEMES[k] && THEMES[k].name) || String(k);
    }
    function paletteLabel(k) {
        const s = I18N[readLang()] ? I18N[readLang()]['pal_' + k] : null;
        return s || (RAINBOW_PALETTES[k] && RAINBOW_PALETTES[k].name) || String(k);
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
                pointer-events: auto !important;
                -webkit-user-select: none;
                user-select: none;
                touch-action: manipulation;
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
            #episode-title-settings-panel .ets-header-title {
                flex: 1 1 auto;
                min-width: 0;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            /* 中 / EN / FR：与分区标签同一套药丸样式，必须盖掉全局 button{width:100%} */
            #episode-title-settings-panel .ets-lang {
                display: flex !important;
                align-items: center;
                gap: 4px;
                margin: 0 10px 0 8px;
                flex: 0 0 auto;
            }
            #episode-title-settings-panel .ets-lang-btn {
                width: auto !important;
                min-width: 30px !important;
                margin: 0 !important;
                margin-top: 0 !important;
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
                -webkit-tap-highlight-color: transparent !important;
            }
            #episode-title-settings-panel .ets-lang-btn.on {
                color: #fff !important;
                border-color: ${theme.accent} !important;
                background: rgba(255,255,255,0.16) !important;
                box-shadow: inset 0 0 0 1px ${theme.accent} !important;
            }
            /* 手势一览：动作 + 说明两列 */
            #episode-title-settings-panel .ets-kbd-list {
                display: grid;
                grid-template-columns: auto 1fr;
                gap: 4px 8px;
                font-size: 12px;
                line-height: 1.5;
                color: #ddd;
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
            /* v12.6.7.0.0：非全屏（页面模式）竖向占屏减半 —— 70vh→35vh、窄屏 78vh→39vh；
               面板整体上限也压到 50vh。全屏不加这个类，仍用上面的原高度。宽度与左右位置不变。 */
            html.ets-panel-window #episode-title-settings-panel {
                max-height: min(50vh, calc(100vh - 24px));
            }
            html.ets-panel-window #episode-title-settings-panel .ets-body {
                max-height: min(35vh, calc(50vh - 60px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)));
            }
            @media (max-width: 480px) {
                html.ets-panel-window #episode-title-settings-panel .ets-body {
                    max-height: min(39vh, calc(50vh - 50px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)));
                }
            }
            #episode-title-settings-panel .ets-body::-webkit-scrollbar { width: 6px; }
            #episode-title-settings-panel .ets-body::-webkit-scrollbar-thumb { background: ${theme.accent}; border-radius: 3px; }
            #episode-title-settings-panel label {
                display: block;
                margin: 8px 0 4px;
                font-size: 12px;
                opacity: 0.9;
            }
            #episode-title-settings-panel input[type="range"] {
                width: 100%;
                accent-color: ${theme.accent};
                flex: 1;
                min-width: 0;
            }
            #episode-title-settings-panel .ets-range-row {
                display: flex;
                align-items: center;
                gap: 8px;
                width: 100%;
            }
            #episode-title-settings-panel .ets-lock-btn {
                flex: 0 0 auto;
                width: 36px !important;
                min-width: 36px;
                height: 36px;
                margin-top: 0 !important;
                padding: 0 !important;
                border-radius: 8px !important;
                font-size: 16px !important;
                line-height: 1;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                user-select: none;
                -webkit-user-select: none;
                touch-action: manipulation;
            }
            #episode-title-settings-panel .ets-lock-btn.ets-locked {
                background: rgba(255, 80, 80, 0.25) !important;
                border-color: rgba(255, 120, 120, 0.5) !important;
            }
            #episode-title-settings-panel input[type="range"]:disabled {
                opacity: 0.45 !important;
                pointer-events: none !important;
            }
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
            #episode-title-settings-panel .ets-tabs {
                display: flex !important;
                flex-wrap: nowrap !important;
                gap: 6px !important;
                padding: 8px 12px 6px !important;
                overflow-x: auto !important;
                overflow-y: hidden !important;
                -webkit-overflow-scrolling: touch !important;
                border-bottom: 1px solid ${theme.panelBorder} !important;
                scrollbar-width: thin !important;
                max-width: 100% !important;
                box-sizing: border-box !important;
            }
            /* 覆盖全局 button{width:100%}，否则每个标签占满一行，只能看到「总开关」 */
            #episode-title-settings-panel .ets-tab {
                flex: 0 0 auto !important;
                width: auto !important;
                min-width: 0 !important;
                max-width: none !important;
                margin: 0 !important;
                margin-top: 0 !important;
                padding: 5px 10px !important;
                border-radius: 999px !important;
                border: 1px solid ${theme.panelBorder} !important;
                background: rgba(255,255,255,0.06) !important;
                color: #ccc !important;
                font-size: 12px !important;
                line-height: 1.2 !important;
                cursor: pointer !important;
                white-space: nowrap !important;
                user-select: none !important;
                -webkit-tap-highlight-color: transparent !important;
                display: inline-block !important;
            }
            #episode-title-settings-panel .ets-tab.ets-tab-on {
                color: #fff !important;
                border-color: ${theme.accent} !important;
                background: rgba(255,255,255,0.16) !important;
                box-shadow: inset 0 0 0 1px ${theme.accent} !important;
            }
            #episode-title-settings-panel .ets-half-btn {
                width: auto !important;
                margin-top: 0 !important;
                flex: 1 1 0 !important;
            }
            #episode-title-settings-panel .ets-mini-btn {
                width: auto !important;
                margin-top: 0 !important;
                display: inline-block !important;
                padding: 2px 8px !important;
                min-height: 0 !important;
            }
            #episode-title-settings-panel .ets-sec {
                display: none !important;
            }
            #episode-title-settings-panel .ets-sec.ets-sec-on {
                display: block !important;
            }
            #episode-title-settings-panel .ets-sec > .ets-divider {
                border-top: none !important;
                margin-top: 0 !important;
                padding-top: 0 !important;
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
        try {
            el.innerHTML = html;
            return true;
        } catch (e1) { /* Trusted Types */ }
        try {
            if (window.trustedTypes && typeof trustedTypes.createPolicy === 'function') {
                const name = 'ets_' + Math.random().toString(36).slice(2, 8);
                const policy = trustedTypes.createPolicy(name, { createHTML: (s) => s });
                el.innerHTML = policy.createHTML(html);
                return true;
            }
        } catch (e2) { /* ignore */ }
        try {
            const doc = new DOMParser().parseFromString('<div id="ets-parse-root">' + html + '</div>', 'text/html');
            const root = doc.getElementById('ets-parse-root') || doc.body;
            while (el.firstChild) el.removeChild(el.firstChild);
            const nodes = root ? Array.from(root.childNodes) : [];
            for (let i = 0; i < nodes.length; i++) {
                el.appendChild(document.importNode(nodes[i], true));
            }
            return el.childNodes.length > 0;
        } catch (e3) {
            try { console.error('[ets] etsSetHTML', e3); } catch (e4) {}
            return false;
        }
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

    // v12.6.10：display 为 block 但实际不可见（屏外 / 0 尺寸 / 被摘除）时视为未打开
    function isPanelReallyVisible() {
        if (!panelEl || !panelEl.isConnected) return false;
        if (!isPanelVisible()) return false;
        try {
            const r = panelEl.getBoundingClientRect();
            const vw = window.innerWidth || document.documentElement.clientWidth || 360;
            const vh = window.innerHeight || document.documentElement.clientHeight || 640;
            if (!r || r.width < 40 || r.height < 40) return false;
            if (r.bottom < 8 || r.top > vh - 8) return false;
            if (r.right < 8 || r.left > vw - 8) return false;
            const cs = getComputedStyle(panelEl);
            if (cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return false;
            return true;
        } catch (e) {
            return isPanelVisible();
        }
    }

    function clampPanelIntoView() {
        if (!panelEl) return;
        // v12.6.10：一律 setProperty(..., important)，才能盖住 openSettingsPanel 的 !important 桌面坐标
        const vw = window.innerWidth || document.documentElement.clientWidth || 360;
        const vh = window.innerHeight || document.documentElement.clientHeight || 640;
        const isNarrow = vw <= 480;
        const set = (k, v) => { try { panelEl.style.setProperty(k, v, 'important'); } catch (e) {} };
        if (isNarrow) {
            set('left', '12px');
            set('right', '12px');
            set('width', 'auto');
            set('max-width', 'none');
            const rect = panelEl.getBoundingClientRect();
            const h = rect.height || 280;
            let top = parseFloat(panelEl.style.top);
            if (!Number.isFinite(top)) top = 8;
            const safeTop = 8;
            top = Math.max(safeTop, Math.min(top, Math.max(safeTop, vh - h - 8)));
            set('top', top + 'px');
            set('bottom', 'auto');
            return;
        }
        const rect = panelEl.getBoundingClientRect();
        const w = rect.width || 280;
        const h = rect.height || 360;
        let left = rect.left;
        let top = rect.top;
        if (w < 40 || h < 40 || left > vw - 40 || top > vh - 40 || left + w < 40 || top + h < 40) {
            left = Math.max(8, vw - w - 20);
            top = 80;
        }
        left = Math.max(4, Math.min(left, vw - Math.min(w, vw - 8)));
        top = Math.max(4, Math.min(top, vh - Math.min(h, vh - 8)));
        set('left', left + 'px');
        set('top', top + 'px');
        set('right', 'auto');
        set('bottom', 'auto');
    }

    // v6.8.12 / v12.6.10：统一打开设置（YouTube 摘 DOM；手机窄屏一次写对坐标）
    
    // v12.9.1.1.0：desktop-video-mobile-fit 会在 <html> 上设 zoom，导致 fixed 设置面板视觉缩小、难点。
    // 对面板与齿轮按钮做反缩放，并保证最小可点尺寸与顶层 z-index。
    function compensateDvmfZoom(el) {
        if (!el) return;
        try {
            let z = 1;
            const inline = String(document.documentElement.style.zoom || '').trim();
            if (inline) {
                const n = parseFloat(inline);
                if (n > 0.1 && n < 3) z = n;
            } else {
                try {
                    const cs = getComputedStyle(document.documentElement);
                    const cz = parseFloat(cs && cs.zoom);
                    if (cz > 0.1 && cz < 3) z = cz;
                } catch (e2) {}
            }
            if (Math.abs(z - 1) < 0.02) {
                el.style.removeProperty('zoom');
                el.style.removeProperty('transform');
                el.style.removeProperty('transform-origin');
                el.style.removeProperty('min-width');
                el.style.removeProperty('min-height');
                return;
            }
            const inv = 1 / z;
            el.style.setProperty('zoom', String(inv), 'important');
            el.style.setProperty('transform-origin', 'top right', 'important');
            el.style.setProperty('min-width', '280px', 'important');
            el.style.setProperty('min-height', '120px', 'important');
            el.style.setProperty('z-index', '2147483647', 'important');
            el.style.setProperty('pointer-events', 'auto', 'important');
        } catch (e) {}
    }

function openSettingsPanel(forceShow) {
        try {
            if (!started) {
                try { start(); } catch (e) {}
            }
            if (forceShow && config.showFloatingSettings === false) {
                config.showFloatingSettings = true;
                try { saveConfig(); } catch (e) {}
            }
            if (!panelEl || !panelEl.isConnected) {
                try { createPanel(); } catch (e1) {
                    try { showToast(tr('toastCreatePanelFail') + (e1 && e1.message)); } catch (e2) {}
                    return false;
                }
            }
            const show = forceShow !== false;
            if (show) {
                try { syncPanelWindowClass(); } catch (e) { /* ignore */ }
                try {
                    if (!gearEl || !gearEl.isConnected) createGearButton();
                    else applyAvatarStyle();
                } catch (e) {}
                let host = document.documentElement || document.body;
                try {
                    const oh = typeof panelHostFor === 'function' ? panelHostFor() : null;
                    if (oh) host = oh;
                } catch (e) {}
                try { host.appendChild(panelEl); } catch (e) {
                    try { document.body.appendChild(panelEl); } catch (e2) {}
                }
                try { compensateDvmfZoom(panelEl); } catch (e) {}
                try { if (gearEl) compensateDvmfZoom(gearEl); } catch (e) {}
                const vw = window.innerWidth || document.documentElement.clientWidth || 360;
                const isNarrow = vw <= 480;
                const posBits = isNarrow
                    ? [
                        'top:max(8px, env(safe-area-inset-top, 0px))',
                        'left:12px',
                        'right:12px',
                        'width:auto',
                        'max-width:none',
                    ]
                    : [
                        'top:80px',
                        'right:20px',
                        'left:auto',
                        'width:280px',
                        'max-width:calc(100vw - 24px)',
                    ];
                panelEl.style.cssText = [
                    'position:fixed',
                    'display:block',
                    'visibility:visible',
                    'opacity:1',
                    'z-index:2147483647',
                    'pointer-events:auto',
                ].concat(posBits).concat([
                    'max-height:calc(100vh - 24px)',
                    'background:rgba(20,20,20,0.96)',
                    'color:#eee',
                    'border:1px solid rgba(255,255,255,0.15)',
                    'border-radius:12px',
                    'box-shadow:0 8px 32px rgba(0,0,0,0.5)',
                    'font-size:13px',
                    'font-family:"Microsoft YaHei",sans-serif',
                    'box-sizing:border-box',
                    'overflow:hidden',
                    'transform:translateZ(0)',
                ]).map(function (s) { return s + ' !important'; }).join(';');
                try {
                    panelEl.style.setProperty('display', 'block', 'important');
                    panelEl.style.setProperty('visibility', 'visible', 'important');
                    panelEl.style.setProperty('opacity', '1', 'important');
                    panelEl.style.setProperty('pointer-events', 'auto', 'important');
                    panelEl.style.setProperty('z-index', '2147483647', 'important');
                } catch (e) {}
                if (gearEl) {
                    try {
                        host.appendChild(gearEl);
                    } catch (e) {
                        try { (document.documentElement || document.body).appendChild(gearEl); } catch (e2) {}
                    }
                    gearEl.style.setProperty('display', 'flex', 'important');
                    gearEl.style.setProperty('z-index', '2147483646', 'important');
                    gearEl.style.setProperty('position', 'fixed', 'important');
                }
                try { clampPanelIntoView(); } catch (e) {}
                requestAnimationFrame(function () {
                    try { clampPanelIntoView(); } catch (e) {}
                    setTimeout(function () { try { clampPanelIntoView(); } catch (e) {} }, 80);
                    setTimeout(function () { try { clampPanelIntoView(); } catch (e) {} }, 240);
                });
                try {
                    const body = panelEl.querySelector('.ets-body');
                    if (body) body.scrollTop = 0;
                } catch (e) {}
            } else {
                setPanelVisible(false);
            }
            return true;
        } catch (err) {
            try { console.warn('[ets] openSettingsPanel', err); } catch (e) {}
            try { showToast(tr('toastOpenFail')); } catch (e) {}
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
                <span class="ets-header-title">📺 ${tr('panelTitle')}${panelVer ? ` <span class="ets-ver" style="margin-left:6px;font-size:11px;font-weight:normal;opacity:.55;">v${panelVer}</span>` : ''}</span>
                <span class="ets-lang" role="group" aria-label="Language">
                    <button type="button" class="ets-lang-btn${readLang() === 'zh' ? ' on' : ''}" data-lang="zh" title="中文">中</button>
                    <button type="button" class="ets-lang-btn${readLang() === 'en' ? ' on' : ''}" data-lang="en" title="English">EN</button>
                    <button type="button" class="ets-lang-btn${readLang() === 'fr' ? ' on' : ''}" data-lang="fr" title="Français">FR</button>
                </span>
                <span class="ets-close">✕</span>
            </div>
            <div class="ets-tabs" role="tablist">
                <button type="button" class="ets-tab ets-tab-on" data-ets-tab="main">${tr('tabMain')}</button>
                <button type="button" class="ets-tab" data-ets-tab="layout">${tr('tabLayout')}</button>
                <button type="button" class="ets-tab" data-ets-tab="style">${tr('tabStyle')}</button>
                <button type="button" class="ets-tab" data-ets-tab="posFs">${tr('tabPosFs')}</button>
                <button type="button" class="ets-tab" data-ets-tab="posWin">${tr('tabPosWin')}</button>
                <button type="button" class="ets-tab" data-ets-tab="behavior">${tr('tabBehavior')}</button>
                <button type="button" class="ets-tab" data-ets-tab="hotkey">${tr('tabHotkey')}</button>
                <button type="button" class="ets-tab" data-ets-tab="float">${tr('tabFloat')}</button>
                <button type="button" class="ets-tab" data-ets-tab="host">${tr('tabHost')}</button>
                <button type="button" class="ets-tab" data-ets-tab="data">${tr('tabData')}</button>
            </div>
            <div class="ets-body">

                <div class="ets-sec ets-sec-on" data-ets-sec="main">
                <div class="ets-divider">${tr('secMain')}</div>
                <label><input type="checkbox" id="ets-enabled"> ${tr('lblEnabled')}</label>
                <label><input type="checkbox" id="ets-perSite"> ${tr('lblPerSite')}</label>
                <div class="ets-row">
                    <button id="ets-preset-pc" class="ets-half-btn">${tr('presetPc')}</button>
                    <button id="ets-preset-mobile" class="ets-half-btn">${tr('presetMobile')}</button>
                    <button id="ets-preset-minimal" class="ets-half-btn">${tr('presetMinimal')}</button>
                </div>
                </div>

                <div class="ets-sec" data-ets-sec="layout">
                <div class="ets-divider">${tr('secLayout')}</div>
                <label>${tr('lblPosition')}</label>
                <select id="ets-position">
                    <option value="left">${tr('optLeft')}</option>
                    <option value="center">${tr('optCenter')}</option>
                    <option value="right">${tr('optRight')}</option>
                </select>
                <label>${tr('lblLayout')}</label>
                <select id="ets-layout">
                    <option value="vertical">${tr('optVertical')}</option>
                    <option value="horizontal">${tr('optHorizontal')}</option>
                </select>
                <label>${tr('lblVerticalDir')}</label>
                <select id="ets-verticalDir">
                    <option value="lr">${tr('optLr')}</option>
                    <option value="rl">${tr('optRl')}</option>
                </select>
                <label>${tr('lblDisplayMode')}</label>
                <select id="ets-displayMode">
                    <option value="both">${tr('optBoth')}</option>
                    <option value="title">${tr('optTitleOnly')}</option>
                    <option value="episode">${tr('optEpisodeOnly')}</option>
                </select>
                <label><input type="checkbox" id="ets-compactEp"> ${tr('lblCompactEp')}</label>
                <label><input type="checkbox" id="ets-showSubtitle"> ${tr('lblShowSubtitle')}</label>
                <label><input type="checkbox" id="ets-rotateDisplay"> ${tr('lblRotateDisplay')}</label>
                <label><input type="checkbox" id="ets-scrollLongTitle"> ${tr('lblScrollLongTitle')}</label>
                <label>${tr('lblColumns')}</label>
                <select id="ets-columns">
                    <option value="auto">${tr('optColumnsAuto')}</option>
                    <option value="1">${tr('optCol1')}</option>
                    <option value="2">${tr('optCol2')}</option>
                    <option value="3">${tr('optCol3')}</option>
                </select>
                <label>${tr('lblColGap')}${tr('colon')}<span id="ets-colGap-val">${config.columnGap}</span>px</label>
                <div class="ets-range-row"><input type="range" id="ets-colGap" min="0" max="40" step="2" value="${config.columnGap}"><button type="button" class="ets-lock-btn" data-lock-for="ets-colGap" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <label><input type="checkbox" id="ets-uprightDigits"> ${tr('lblUprightDigits')}</label>
                <label><input type="checkbox" id="ets-centerRestCols"> ${tr('lblCenterRestCols')}</label>
                <label>${tr('lblCustomText')}</label>
                <input type="text" id="ets-customText" placeholder="${tr('phCustomText')}" value="${escapeAttr(config.customText)}">
                </div>

                <div class="ets-sec" data-ets-sec="style">
                <div class="ets-divider">${tr('secStyle')}</div>
                <label>${tr('lblTheme')}</label>
                <select id="ets-theme">
                    ${Object.keys(THEMES).map((k) => '<option value="' + k + '">' + themeLabel(k) + '</option>').join('')}
                </select>
                <label>${tr('lblFontSize')}${tr('colon')}<span id="ets-fontSize-val">${config.fontSize}</span>px</label>
                <div class="ets-range-row"><input type="range" id="ets-fontSize" min="16" max="80" value="${config.fontSize}"><button type="button" class="ets-lock-btn" data-lock-for="ets-fontSize" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <label>${tr('lblFontSizeWindow')}${tr('colon')}<span id="ets-fontSizeWindow-val">${config.fontSizeWindow || 0}</span>px${tr('lblFollowFullscreen')}</label>
                <div class="ets-range-row"><input type="range" id="ets-fontSizeWindow" min="0" max="80" value="${config.fontSizeWindow || 0}"><button type="button" class="ets-lock-btn" data-lock-for="ets-fontSizeWindow" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <label>${tr('lblEpSize')}${tr('colon')}<span id="ets-epSize-val">${config.episodeFontSize || tr('valAuto')}</span>${config.episodeFontSize ? 'px' : tr('lblEpAuto')}</label>
                <div class="ets-range-row"><input type="range" id="ets-epSize" min="0" max="60" step="2" value="${config.episodeFontSize}"><button type="button" class="ets-lock-btn" data-lock-for="ets-epSize" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <label>${tr('lblFontWeight')}</label>
                <select id="ets-fontWeight">
                    <option value="400">${tr('optWeightNormal')}</option>
                    <option value="700">${tr('optWeightBold')}</option>
                    <option value="900">${tr('optWeightBlack')}</option>
                </select>
                <label>${tr('lblColor')}</label>
                <input type="color" id="ets-color" value="${config.color}">
                <label><input type="checkbox" id="ets-rainbow"> ${tr('lblRainbow')}</label>
                <label>${tr('lblRainbowStyle')}</label>
                <select id="ets-rainbowStyle">
                    ${Object.keys(RAINBOW_PALETTES).map((k) => '<option value="' + k + '">' + paletteLabel(k) + '</option>').join('')}
                </select>
                <label>${tr('lblBgOpacity')}${tr('colon')}<span id="ets-bgOpacity-val">${config.bgOpacity}</span></label>
                <div class="ets-range-row"><input type="range" id="ets-bgOpacity" min="0" max="1" step="0.05" value="${config.bgOpacity}"><button type="button" class="ets-lock-btn" data-lock-for="ets-bgOpacity" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                </div>

                <div class="ets-sec" data-ets-sec="posFs">
                <div class="ets-divider">${tr('secPosFs')}</div>
                <div class="ets-subhead">${tr('subPosVert')}</div>
                <label>${tr('lblOffsetYVert')}${tr('colon')}<span id="ets-offsetY-val">${config.offsetY}</span>$${tr('lblOffsetYHint')}</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetY" min="0" max="100" value="${config.offsetY}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetY" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <label>${tr('lblOffsetYPxVert')}${tr('colon')}<span id="ets-offsetYPx-val">${config.offsetYPx || 0}</span>px</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetYPx" min="-120" max="120" step="2" value="${config.offsetYPx || 0}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetYPx" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <div class="ets-subhead">${tr('subPosHoriz')}</div>
                <label>${tr('lblOffsetYHoriz')}${tr('colon')}<span id="ets-offsetYHoriz-val">${config.offsetYHoriz != null ? config.offsetYHoriz : 50}</span>$${tr('lblOffsetYHint')}</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetYHoriz" min="0" max="100" value="${config.offsetYHoriz != null ? config.offsetYHoriz : 50}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetYHoriz" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <label>${tr('lblOffsetYPxHoriz')}${tr('colon')}<span id="ets-offsetYPxHoriz-val">${config.offsetYPxHoriz || 0}</span>px</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetYPxHoriz" min="-120" max="120" step="2" value="${config.offsetYPxHoriz || 0}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetYPxHoriz" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <label>${tr('lblOffsetXPx')}${tr('colon')}<span id="ets-offsetXPx-val">${config.offsetXPx || 0}</span>px</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetXPx" min="-200" max="200" step="2" value="${config.offsetXPx || 0}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetXPx" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                </div>

                <div class="ets-sec" data-ets-sec="posWin">
                <div class="ets-divider">${tr('secPosWin')}</div>
                <div class="ets-subhead">${tr('subPosVert')}</div>
                <label>${tr('lblOffsetYVert')}${tr('colon')}<span id="ets-offsetYWindow-val">${config.offsetYWindow}</span>$${tr('lblOffsetYHint')}</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetYWindow" min="0" max="100" value="${config.offsetYWindow}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetYWindow" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <label>${tr('lblOffsetYPxVert')}${tr('colon')}<span id="ets-offsetYPxWindow-val">${config.offsetYPxWindow || 0}</span>px</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetYPxWindow" min="-120" max="120" step="2" value="${config.offsetYPxWindow || 0}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetYPxWindow" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <div class="ets-subhead">${tr('subPosHoriz')}</div>
                <label>${tr('lblOffsetYHoriz')}${tr('colon')}<span id="ets-offsetYHorizWindow-val">${config.offsetYHorizWindow != null ? config.offsetYHorizWindow : 50}</span>$${tr('lblOffsetYHint')}</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetYHorizWindow" min="0" max="100" value="${config.offsetYHorizWindow != null ? config.offsetYHorizWindow : 50}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetYHorizWindow" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <label>${tr('lblOffsetYPxHoriz')}${tr('colon')}<span id="ets-offsetYPxHorizWindow-val">${config.offsetYPxHorizWindow || 0}</span>px</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetYPxHorizWindow" min="-120" max="120" step="2" value="${config.offsetYPxHorizWindow || 0}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetYPxHorizWindow" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                <label>${tr('lblOffsetXPx')}${tr('colon')}<span id="ets-offsetXPxWindow-val">${config.offsetXPxWindow || 0}</span>px</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetXPxWindow" min="-200" max="200" step="2" value="${config.offsetXPxWindow || 0}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetXPxWindow" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                </div>

                <div class="ets-sec" data-ets-sec="behavior">
                <div class="ets-divider">${tr('secBehavior')}</div>
                <label><input type="checkbox" id="ets-animation"> ${tr('lblAnimation')}</label>
                <label><input type="checkbox" id="ets-replayAnim"> ${tr('lblReplayAnim')}</label>
                <label><input type="checkbox" id="ets-adaptive"> ${tr('lblAdaptive')}</label>
                <label><input type="checkbox" id="ets-autoHideFullscreen"> ${tr('lblAutoHideFs')}</label>
                <label><input type="checkbox" id="ets-fullscreenOnly"> ${tr('lblOnlyFs')}</label>
                <label><input type="checkbox" id="ets-touchMode"> ${tr('lblTouchMode')}</label>
                <label>${tr('lblImmersiveFade')}${tr('colon')}<span id="ets-immersiveFade-val">${config.immersiveFade}</span>s${tr('lblFadeHint')}</label>
                <div class="ets-range-row"><input type="range" id="ets-immersiveFade" min="0" max="60" step="5" value="${config.immersiveFade}"><button type="button" class="ets-lock-btn" data-lock-for="ets-immersiveFade" title="${tr('lblLock')}" aria-label="${tr('lblLock')}">🔓</button></div>
                </div>

                <div class="ets-sec" data-ets-sec="hotkey">
                <div class="ets-divider">${tr('secHotkey')}</div>
                <label>${tr('lblHotkeyToggle')}${tr('colon')}<span id="ets-hotkeyToggle" class="ets-kbd">${config.hotkeyToggle}</span> <button id="ets-setToggleKey" class="ets-mini-btn">${tr('btnEdit')}</button></label>
                <label>${tr('lblHotkeySettings')}${tr('colon')}<span id="ets-hotkeySettings" class="ets-kbd">${config.hotkeySettings}</span> <button id="ets-setSettingsKey" class="ets-mini-btn">${tr('btnEdit')}</button></label>
                </div>

                <div class="ets-sec" data-ets-sec="float">
                <div class="ets-divider">${tr('secFloat')}</div>
                <label>${tr('lblAvatarUrl')}</label>
                <img class="ets-avatar-preview" id="ets-avatarPreview" alt="">
                <input type="text" id="ets-avatarUrl" data-nonpreset placeholder="${tr('phAvatarUrl')}" value="${escapeAttr(config.avatarUrl)}">
                <div class="ets-row">
                    <button id="ets-avatarUpload" class="ets-half-btn">${tr('btnUpload')}</button>
                    <button id="ets-avatarClear" class="ets-half-btn">${tr('btnClearAvatar')}</button>
                </div>
                <input type="file" id="ets-avatarFile" data-nonpreset accept="image/*" style="display:none">
                <label data-nonpreset><input type="checkbox" id="ets-hideFloatSettings"> ${tr('lblHideFloat')}</label>
                <label data-nonpreset><input type="checkbox" id="ets-floatLocked"> ${tr('lblFloatLocked')}</label>
                <label data-nonpreset><input type="checkbox" id="ets-avatarFsOnly"> ${tr('lblAvatarFsOnly')}</label>
                <div class="ets-row" data-nonpreset style="margin-top:4px">
                    <button id="ets-floatResetPos" class="ets-half-btn">${tr('btnResetFloat')}</button>
                </div>
                <div class="ets-hint">${tr('hintFloat', { key: config.hotkeySettings })}</div>
                </div>

                <div class="ets-sec" data-ets-sec="host">
                <div class="ets-divider">${tr('secHost')}</div>
                <div class="ets-hint">${tr('hintHost')}</div>
                <input type="text" id="ets-hostInput" data-nonpreset placeholder="${tr('phHostInput')}">
                <div class="ets-row" data-nonpreset>
                    <button id="ets-hostAdd" class="ets-half-btn">${tr('btnHostAdd')}</button>
                    <button id="ets-hostAddCur" class="ets-half-btn">${tr('btnHostAddCur')}</button>
                </div>
                <div class="ets-row" data-nonpreset>
                    <button id="ets-hostExport" class="ets-half-btn">${tr('btnHostExport')}</button>
                    <button id="ets-hostImport" class="ets-half-btn">${tr('btnHostImport')}</button>
                </div>
                <input type="file" id="ets-hostFile" data-nonpreset accept=".txt,.json,text/plain,application/json" style="display:none">
                <div id="ets-hostList" data-nonpreset></div>
                </div>

                <div class="ets-sec" data-ets-sec="data">
                <div class="ets-divider">${tr('secData')}</div>
                <button id="ets-save">${tr('btnSave')}</button>
                <div class="ets-hint">${tr('hintSave')}</div>
                <div class="ets-row">
                    <button id="ets-export" class="ets-half-btn">${tr('btnExportCur')}</button>
                    <button id="ets-import" class="ets-half-btn">${tr('btnImportCfg')}</button>
                </div>
                <input type="file" id="ets-fileInput" accept=".json" style="display:none">
                <div class="ets-row">
                    <button id="ets-backup" class="ets-half-btn">${tr('btnBackup')}</button>
                    <button id="ets-restore" class="ets-half-btn">${tr('btnRestore')}</button>
                </div>
                <input type="file" id="ets-backupInput" accept=".json" style="display:none">
                <div class="ets-divider">${tr('secCloud')}</div>
                <div class="ets-hint">${tr('hintCloud')}</div>
                <input type="text" id="ets-syncUrl" data-nonpreset placeholder="https://dav.jianguoyun.com/dav/backup/episode.json" spellcheck="false">
                <div class="ets-row" data-nonpreset>
                    <input type="text" id="ets-syncUser" data-nonpreset placeholder="${tr('phCloudUser')}" spellcheck="false">
                    <input type="password" id="ets-syncPass" data-nonpreset placeholder="${tr('phCloudPass')}">
                </div>
                <div class="ets-row" data-nonpreset>
                    <button id="ets-cloudUp" class="ets-half-btn">${tr('btnCloudUp')}</button>
                    <button id="ets-cloudDown" class="ets-half-btn">${tr('btnCloudDown')}</button>
                    <button id="ets-cloudDiag" class="ets-half-btn">${tr('btnCloudDiag')}</button>
                </div>
                <div id="ets-cloudStatus" class="ets-hint" style="min-height:1.2em"></div>
                <button id="ets-reset">${tr('btnReset')}</button>
                <div id="ets-detectState" class="ets-site-info">${tr('detectPrefix')}—${tr('space')}${tr('detectEpisode')}—</div>
                <div id="ets-diagBox" class="ets-site-info" style="white-space:pre-line"></div>
                <div class="ets-site-info">${tr('lblSiteInfo')}${tr('colon')}${location.hostname}${tr('space')}${tr('lblStorage')}${tr('colon')}${gmStoreReady() ? tr('storeGM') : 'localStorage'}</div>
                <div class="ets-divider">手势 / Gestures / Gestes</div>
                <div class="ets-kbd-list">
                    <b>${tr('gestTap')}</b><span>${tr('gestTapGear')}</span>
                    <b>${tr('gestDrag')}</b><span>${tr('gestDragGear')}</span>
                    <b>${tr('gestDrag')}</b><span>${tr('gestDragHeader')}</span>
                    <b>${tr('gestDbl')}</b><span>${tr('gestDblTitle')}</span>
                    <b>${tr('gestSwipe')}</b><span>${tr('gestEdgeSwipe')}</span>
                </div>
                </div>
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
        try { syncPanelWindowClass(); } catch (e) { /* ignore */ } // v12.6.7.0.0：非全屏减半
    }

    // 切语言后整块重建面板：模板里的文案全部取自字典，重建即全部刷新；
    // 保留当前所在分区与显示状态，避免切语言时跳回「总开关」或被收起。
    function rebuildPanelKeepTab() {
        let tabKey = 'main';
        let wasVisible = false;
        try {
            wasVisible = !!isPanelVisible();
            const on = panelEl && panelEl.querySelector('.ets-tab.ets-tab-on');
            if (on) tabKey = on.getAttribute('data-ets-tab') || 'main';
        } catch (e) {}
        createPanel();
        try { mountOverlays(); } catch (e) {}
        try { MP.mount(panelEl); } catch (e) {}
        if (wasVisible && panelEl) {
            panelEl.style.display = 'block';
            // 重建后补回 openSettingsPanel 写在行内的那几项，避免被站点高层浮层盖住
            try {
                panelEl.style.setProperty('visibility', 'visible', 'important');
                panelEl.style.setProperty('opacity', '1', 'important');
                panelEl.style.setProperty('pointer-events', 'auto', 'important');
                panelEl.style.setProperty('z-index', '2147483647', 'important');
            } catch (e) {}
        }
        try {
            const tab = panelEl && panelEl.querySelector('.ets-tab[data-ets-tab="' + tabKey + '"]');
            if (tab) tab.click();
        } catch (e) {}
        try { clampPanelIntoView(); } catch (e) {}
        try { if (gearEl) applyGearPosition(); } catch (e) {}
    }

    function bindPanelEvents() {
        panelEl.querySelector('.ets-close').onclick = () => { setPanelVisible(false); };

        // 一列一分区：顶栏标签切换
        const switchSec = (key) => {
            if (!key) return;
            panelEl.querySelectorAll('.ets-tab').forEach(t => {
                t.classList.toggle('ets-tab-on', t.getAttribute('data-ets-tab') === key);
            });
            panelEl.querySelectorAll('.ets-sec').forEach(s => {
                s.classList.toggle('ets-sec-on', s.getAttribute('data-ets-sec') === key);
            });
            try {
                const on = panelEl.querySelector('.ets-tab.ets-tab-on');
                if (on && on.scrollIntoView) on.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
            } catch (e) {}
        };
        panelEl.querySelectorAll('.ets-tab').forEach(tab => {
            tab.onclick = (e) => {
                try { e.preventDefault(); e.stopPropagation(); } catch (err) {}
                switchSec(tab.getAttribute('data-ets-tab'));
            };
        });

        // 语言切换（中 / EN / FR）：高亮当前语言，写入 evi-lang 后立刻按新语言重建面板
        panelEl.querySelectorAll('.ets-lang-btn').forEach(btn => {
            const code = btn.getAttribute('data-lang');
            btn.classList.toggle('on', code === readLang());
            btn.addEventListener('mousedown', (e) => { try { e.stopPropagation(); } catch (err) {} });
            btn.addEventListener('touchstart', (e) => { try { e.stopPropagation(); } catch (err) {} }, { passive: true });
            btn.onclick = (e) => {
                try { e.preventDefault(); e.stopPropagation(); } catch (err) {}
                if (!code || code === readLang()) return;
                writeLang(code);
                try {
                    rebuildPanelKeepTab();
                } catch (err) {
                    try { console.warn('[ets] lang', err); } catch (e2) {}
                }
            };
        });

        const enabledEl = panelEl.querySelector('#ets-enabled');
        enabledEl.checked = config.enabled;
        enabledEl.onchange = () => { config.enabled = enabledEl.checked; saveConfig(); applyTitleStyle(); };

        const perSiteEl = panelEl.querySelector('#ets-perSite');
        perSiteEl.checked = config.perSite;
        perSiteEl.onchange = () => {
            config.perSite = perSiteEl.checked;
            saveConfig();
            location.reload();
        };

        // 视频站白名单：可手动加/粘贴多行，可导入导出（txt/json，每行一个域名），改完刷新页面完全生效
        const wlListEl = panelEl.querySelector('#ets-hostList');
        const wlInputEl = panelEl.querySelector('#ets-hostInput');
        const wlFileEl = panelEl.querySelector('#ets-hostFile');
        
        const renderWlList = () => {
            if (!wlListEl) return;
            const list = (typeof allWhitelistHosts === 'function') ? allWhitelistHosts() : customHostsList();
            try { while (wlListEl.firstChild) wlListEl.removeChild(wlListEl.firstChild); } catch (e) {}
            if (!list.length) {
                const empty = document.createElement('div');
                empty.className = 'ets-hint';
                empty.style.cssText = 'opacity:.65;padding:4px 0;';
                empty.textContent = tr('wlEmpty');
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
                    tag.textContent = tr('wlThisSite');
                    name.appendChild(tag);
                }
                row.appendChild(name);
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.setAttribute('data-wl-host', h);
                btn.style.cssText = 'background:' + btnBg + ' !important;color:' + btnFg + ' !important;border:0 !important;border-radius:6px !important;cursor:pointer;';
                if (!userSet[h] && typeof allWhitelistHosts === 'function') {
                    btn.className = 'ets-wl-builtin';
                    btn.textContent = tr('lblBuiltin') || '内置';
                    btn.disabled = true;
                    btn.style.opacity = '0.55';
                    btn.style.cursor = 'default';
                } else {
                    btn.className = 'ets-wl-del';
                    btn.textContent = tr('lblDelete');
                    btn.onclick = function () {
                        const host = btn.getAttribute('data-wl-host');
                        const arr = customHostsList().filter(function (x) { return x !== host; });
                        writeCustomHosts(arr);
                        renderWlList();
                        try { showToast(tr('toastWlRemoved', { h: host })); } catch (e) {}
                    };
                }
                row.appendChild(btn);
                wlListEl.appendChild(row);
            });
        };
        const addWlHosts = (raw, quiet) => {
            const incoming = wlParseHostsText(raw);
            if (!incoming.length) { if (!quiet) { try { showToast(tr('toastWlNoHost')); } catch (e) {} } return 0; }
            const arr = customHostsList();
            let added = 0;
            incoming.forEach((h) => { if (arr.indexOf(h) < 0) { arr.push(h); added++; } });
            writeCustomHosts(arr);
            renderWlList();
            if (wlInputEl) wlInputEl.value = '';
            if (!quiet) { try { showToast(added ? tr('toastWlAdded', { n: added }) : tr('toastWlExists')); } catch (e) {} }
            return added;
        };
        const wlAddBtn = panelEl.querySelector('#ets-hostAdd');
        if (wlAddBtn) wlAddBtn.onclick = () => addWlHosts(wlInputEl ? wlInputEl.value : '');
        const wlAddCurBtn = panelEl.querySelector('#ets-hostAddCur');
        if (wlAddCurBtn) wlAddCurBtn.onclick = () => addWlHosts(location.hostname);
        const wlExportBtn = panelEl.querySelector('#ets-hostExport');
        if (wlExportBtn) wlExportBtn.onclick = () => {
            const list = customHostsList();
            if (!list.length) { try { showToast(tr('toastWlEmpty')); } catch (e) {} return; }
            const text = '# 视频站白名单（每行一个域名，导入时 # 行会忽略）\n' + list.join('\n') + '\n';
            try { wlDownloadText('video-episode-whitelist.txt', text); showToast(tr('toastWlExported', { n: list.length })); }
            catch (e) { try { showToast(tr('toastWlExportFail', { msg: e.message })); } catch (e2) {} }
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
            reader.onerror = () => { try { showToast(tr('toastReadFail')); } catch (e) {} };
            try { reader.readAsText(f); } catch (e) { try { showToast(tr('toastReadFail')); } catch (e2) {} }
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
                applyTitleStyle();
            };
        }
        if (rbStyleEl) {
            rbStyleEl.value = RAINBOW_PALETTES[config.rainbowStyle] ? config.rainbowStyle : 'rainbow';
            rbStyleEl.onchange = () => {
                config.rainbowStyle = rbStyleEl.value;
                saveConfig();
                applyTitleStyle();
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
            epValEl.textContent = config.episodeFontSize || tr('valAuto');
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

        // 横排垂直位置独立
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
        // v12.6.11：页面模式始终用非全屏三项，开关已移除；保留字段兼容旧存档
        config.windowPos = true;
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

        // 滑杆锁定：🔒 防误触（状态写入 config.sliderLocks）
        if (!config.sliderLocks || typeof config.sliderLocks !== 'object') config.sliderLocks = {};
        function applySliderLock(rid, locked) {
            const input = panelEl.querySelector('#' + rid);
            const btn = panelEl.querySelector('.ets-lock-btn[data-lock-for="' + rid + '"]');
            if (!input || !btn) return;
            input.disabled = !!locked;
            btn.textContent = locked ? '🔒' : '🔓';
            btn.classList.toggle('ets-locked', !!locked);
            btn.title = locked ? tr('lblUnlock') : tr('lblLock');
            config.sliderLocks[rid] = !!locked;
        }
        panelEl.querySelectorAll('.ets-lock-btn').forEach(btn => {
            const rid = btn.getAttribute('data-lock-for');
            applySliderLock(rid, !!config.sliderLocks[rid]);
            btn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                const next = !config.sliderLocks[rid];
                applySliderLock(rid, next);
                saveConfig();
            };
        });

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

        const subEl = panelEl.querySelector('#ets-showSubtitle');
        if (subEl) {
            subEl.checked = config.showSubtitle !== false;
            subEl.onchange = () => {
                config.showSubtitle = subEl.checked;
                saveConfig();
                updateTitle();
                applyTitleStyle();
            };
        }

        const rotEl = panelEl.querySelector('#ets-rotateDisplay');
        if (rotEl) {
            rotEl.checked = config.rotateDisplay !== false;
            rotEl.onchange = () => {
                config.rotateDisplay = rotEl.checked;
                if (!config.rotateDisplay) {
                    rotatePhase = 0;
                    stopRotateTimer();
                } else {
                    startRotateTimer();
                }
                saveConfig();
                lastRenderedText = null;
                lastRenderedDomText = null;
                applyTitleStyle(true);
            };
        }

        const scrollEl = panelEl.querySelector('#ets-scrollLongTitle');
        if (scrollEl) {
            scrollEl.checked = config.scrollLongTitle !== false;
            scrollEl.onchange = () => {
                config.scrollLongTitle = scrollEl.checked;
                saveConfig();
                lastRenderedText = null;
                lastRenderedDomText = null;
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

        // v6.0 保存选项：显式落盘 + 立即重绘 + 轻提示，避免用户不确定有没有存上
        panelEl.querySelector('#ets-save').onclick = () => {
            const ok = saveConfig();
            applyTitleStyle();
            applyAvatarStyle();
            updateTitle();
            showToast(ok ? tr('toastSaved') : tr('toastSaveFail'));
        };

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
                showToast(v ? tr('toastAvatarUrl') : tr('toastAvatarBuiltin'));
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
                try { MP.refreshFab(); } catch (e) {}
                try { showToast(config.showFloatingSettings ? tr('toastFloatOn') : tr('toastFloatOff')); } catch (e) {}
            };
        }
        const floatLockEl = panelEl.querySelector('#ets-floatLocked');
        if (floatLockEl) {
            floatLockEl.checked = config.floatingSettingsLocked !== false;
            floatLockEl.onchange = () => {
                config.floatingSettingsLocked = floatLockEl.checked;
                saveConfig();
                applyAvatarStyle();
                try { showToast(floatLockEl.checked ? tr('toastFloatLocked') : tr('toastFloatUnlocked')); } catch (e) {}
            };
        }
        const floatResetBtn = panelEl.querySelector('#ets-floatResetPos');
        if (floatResetBtn) {
            floatResetBtn.onclick = () => {
                try { rawSet(KV_GEAR_POS, ''); } catch (e) {}
                try { applyGearPosition(); } catch (e) {}
                try { showToast(tr('toastFloatReset')); } catch (e) {}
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
                        showToast(tr('toastAvatarUpdated'));
                    };
                    img.onerror = () => showToast(tr('toastImgFail'));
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
                showToast(tr('toastAvatarBuiltin'));
            };
        }

        refreshAvatarPreview();

        panelEl.querySelector('#ets-setToggleKey').onclick = () => {
            waitingForKey = 'toggle';
            panelEl.querySelector('#ets-hotkeyToggle').textContent = tr('waitKey');
        };
        panelEl.querySelector('#ets-setSettingsKey').onclick = () => {
            waitingForKey = 'settings';
            panelEl.querySelector('#ets-hotkeySettings').textContent = tr('waitKey');
        };

        // 导出当前站点：以油猴存储里的真实值为准（旧版直接写内存 config，没点保存时会落成默认值）
        panelEl.querySelector('#ets-export').onclick = () => {
            const siteKey = siteStoreKey(config.perSite);
            const data = {};
            data[siteKey] = rawGet(siteKey) || JSON.stringify(config);
            data[KV_GLOBAL] = rawGet(KV_GLOBAL) || JSON.stringify(pickGlobal(config));
            downloadJsonFile(backupEnvelope('site', data), `episode-title-config-${location.hostname}-${Date.now()}.json`);
        };

        const fileInput = panelEl.querySelector('#ets-fileInput');
        panelEl.querySelector('#ets-import').onclick = () => fileInput.click();
        fileInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const box = readBackupBox(JSON.parse(ev.target.result));
                    const n = applyStoredSnapshot(box.data);
                    if (!n) throw new Error('empty');
                    alert(tr('alertImportOk', { n: n }));
                    location.reload();
                } catch (err) {
                    alert(tr('alertImportBad'));
                }
            };
            reader.readAsText(file);
            fileInput.value = '';
        };

        // 备份 / 恢复：跨站点全量（换设备、重装、换浏览器时用）
        const backupInput = panelEl.querySelector('#ets-backupInput');
        panelEl.querySelector('#ets-backup').onclick = () => {
            const data = storedSnapshot();
            const n = Object.keys(data).length;
            if (!n) { alert(tr('alertNoConfig')); return; }
            downloadJsonFile(backupEnvelope('full', data), `episode-title-backup-${Date.now()}.json`);
            alert(tr('alertBackupOk', { n: n }));
        };
        panelEl.querySelector('#ets-restore').onclick = () => backupInput.click();
        backupInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const box = readBackupBox(JSON.parse(ev.target.result));
                    if (box.script && box.script !== BACKUP_SCRIPT && !confirm(tr('alertForeignBackup', { script: box.script }))) return;
                    const n = applyStoredSnapshot(box.data);
                    if (!n) throw new Error('empty');
                    alert(tr('alertRestoreOk', { n: n }));
                    location.reload();
                } catch (err) {
                    alert(tr('alertRestoreBad'));
                }
            };
            reader.readAsText(file);
            backupInput.value = '';
        };

        panelEl.querySelector('#ets-reset').onclick = () => {
            if (confirm(tr('confirmReset'))) {
                config = Object.assign({}, DEFAULTS);
                saveConfig();
                location.reload();
            }
        };

        // 云存储（WebDAV）：地址 + 用户名 + 口令，上传 / 恢复都用「备份全部」那份包
        const cloudStatus = panelEl.querySelector('#ets-cloudStatus');
        const sayCloud = (msg) => { if (cloudStatus) cloudStatus.textContent = msg || ''; };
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
                if (!/^https?:\/\//i.test(f.url)) { sayCloud(tr('cloudNeedUrl')); return; }
                cloudUpBtn.disabled = true;
                sayCloud(tr('cloudUploading'));
                cloudReq({ method: 'PUT', url: f.url, headers: cloudHeaders(f.user, f.pass), data: cloudPayload() }).then(function (r) {
                    cloudUpBtn.disabled = false;
                    if (r.ok) sayCloud(tr('cloudUploaded', { t: new Date().toLocaleTimeString() }));
                    else sayCloud(tr('cloudUploadFail', { e: cloudFailText(r) }));
                });
            };
        }
        const cloudDownBtn = panelEl.querySelector('#ets-cloudDown');
        if (cloudDownBtn) {
            cloudDownBtn.onclick = () => {
                saveSyncCfg();
                const f = syncFields();
                if (!/^https?:\/\//i.test(f.url)) { sayCloud(tr('cloudNeedUrl')); return; }
                cloudDownBtn.disabled = true;
                sayCloud(tr('cloudLoading'));
                const bust = f.url + (f.url.indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now();
                cloudReq({ method: 'GET', url: bust, headers: cloudHeaders(f.user, f.pass) }).then(function (r) {
                    cloudDownBtn.disabled = false;
                    if (!r.ok) { sayCloud(tr('cloudLoadFail', { e: cloudFailText(r) })); return; }
                    try {
                        const box = readBackupBox(JSON.parse(r.data));
                        const n = applyStoredSnapshot(box.data);
                        if (!n) throw new Error('empty');
                        sayCloud(tr('cloudRestored', { n: n }));
                        alert(tr('alertRestoreOk', { n: n }));
                        location.reload();
                    } catch (err) {
                        sayCloud(tr('cloudBad'));
                    }
                });
            };
        }        /* ---- 云存储诊断：地址 → 目录 → 写入 → 读回 → 清理 ---- */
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
                lines.push(tr('cloudDiagRunning'));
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
        }    }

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

    // 快捷键捕获
    document.addEventListener('keydown', (e) => {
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
            return parts.includes('Ctrl') === e.ctrlKey &&
                parts.includes('Alt') === e.altKey &&
                parts.includes('Shift') === e.shiftKey &&
                parts.includes('Meta') === e.metaKey &&
                parts[parts.length - 1] === e.key.toUpperCase();
        }

        if (matchCombo(toggleParts)) {
            e.preventDefault();
            config.enabled = !config.enabled;
            saveConfig();
            applyTitleStyle();
        }
        if (matchCombo(setParts)) {
            e.preventDefault();
            if (typeof isPanelReallyVisible === 'function' ? isPanelReallyVisible() : isPanelVisible()) setPanelVisible(false);
            else openSettingsPanel(true);
        }
    });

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
        gearEl.title = locked ? tr('gearTitleLocked') : tr('gearTitleFree');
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
            // v12.6.10：阈值 4→12px，减少手机轻触被当成拖动
            if (!moved && (Math.abs(dx) > 12 || Math.abs(dy) > 12)) {
                moved = true;
                try { if (gearEl) gearEl.dataset.etsTouchMoved = '1'; } catch (e) {}
            }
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
                try { showToast(tr('toastPosSaved')); } catch (e) {}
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
        el.textContent = msg;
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
        btn.title = tr('gearTitle');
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
            if (gearEl && gearEl.dataset.etsJustDragged === '1') return;
            // touchend 与合成 click 间隔常 300~400ms，450ms 内只响应一次
            const now = Date.now();
            if (gearEl && gearEl._etsOpenAt && now - gearEl._etsOpenAt < 450) return;
            if (gearEl) gearEl._etsOpenAt = now;
            try {
                if (typeof isPanelReallyVisible === 'function' ? isPanelReallyVisible() : isPanelVisible()) {
                    setPanelVisible(false);
                } else {
                    openSettingsPanel(true);
                }
            } catch (err) {
                try { showToast(tr('toastOpenFailMenu')); } catch (e2) {}
            }
        };
        btn.addEventListener('click', openPanel, true);
        btn.addEventListener('touchend', (e) => {
            if (gearEl && gearEl.dataset.etsJustDragged === '1') return;
            if (gearEl && gearEl.dataset.etsTouchMoved === '1') return;
            openPanel(e);
        }, { capture: true, passive: false });
        btn.addEventListener('touchstart', () => {
            if (gearEl) delete gearEl.dataset.etsTouchMoved;
        }, { capture: true, passive: true });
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

        // 双击标题隐藏（v12.8.0.7.4：标题层 pointer-events 恒为 none，改在 document 层按坐标命中标题矩形，
        // 这样既能双击隐藏，又不会挡住站点自己的控制条 —— 央视网全屏按钮被吃掉的根因就在这里）
        let lastTap = 0;
        document.addEventListener('touchend', (e) => {
            if (!titleEl || !titleEl.isConnected || !config.enabled) return;
            const t = e.changedTouches && e.changedTouches[0];
            if (!t) return;
            let r;
            try { r = titleEl.getBoundingClientRect(); } catch (err) { return; }
            if (!r || !r.width || !r.height) return;
            if (t.clientX < r.left || t.clientX > r.right || t.clientY < r.top || t.clientY > r.bottom) return;
            const now = Date.now();
            if (now - lastTap < 300) {
                config.enabled = false;
                saveConfig();
                applyTitleStyle();
            }
            lastTap = now;
        }, { passive: true });
    }

    // ============ 油猴菜单（手机端主入口） ============
    // 手机上快捷键不可用、头像默认仅全屏显示，用户常找不到设置入口。
    // 通过 Tampermonkey / Violentmonkey 的脚本菜单暴露常用操作。
    let menuIds = [];
    let menusRegisteredOnce = false;
    function refreshMenuCommands() {
        // 菜单管理器不支持注销时（部分版本/浏览器），二次调用会把条目翻倍 → 只注册一次
        if (false && menusRegisteredOnce) return; // 面板接管后菜单总能重建
        menusRegisteredOnce = true;
        try {
            if (typeof GM_unregisterMenuCommand === 'function') {
                menuIds.forEach(id => { try { MP.unreg(id); } catch (e) {} });
            }
        } catch (e) {}
        menuIds = [];
        if (typeof GM_registerMenuCommand !== 'function') return;

        const add = (label, fn) => {
            try {
                const id = MP.reg(label, fn);
                if (id != null) menuIds.push(id);
            } catch (e) {}
        };

        add(config.enabled ? '⏸ 关闭剧集显示' : '▶️ 开启剧集显示', () => {
            config.enabled = !config.enabled;
            saveConfig();
            applyTitleStyle();
            showToast(config.enabled ? tr('toastEnabledOn') : tr('toastEnabledOff'));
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
            showToast(tr('toastPresetMobileApplied'));
            refreshMenuCommands();
        });

        add(config.avatarFullscreenOnly !== false ? '👁 头像改为常驻显示' : '👁 头像仅全屏显示', () => {
            config.avatarFullscreenOnly = !(config.avatarFullscreenOnly !== false);
            saveConfig();
            applyAvatarStyle();
            showToast(config.avatarFullscreenOnly ? tr('toastAvatarFsOnly') : tr('toastAvatarAlways'));
            refreshMenuCommands();
        });

        add(config.touchMode ? '✋ 关闭触摸手势' : '✋ 开启触摸手势', () => {
            config.touchMode = !config.touchMode;
            saveConfig();
            showToast(config.touchMode ? tr('toastTouchGesturesOn') : tr('toastTouchGesturesOff'));
            refreshMenuCommands();
        });
        try { MP.refreshFab(); } catch (e) {}
    }

    // ============ 初始化 ============
    function init() {
        if (config._needsSave) saveConfig(); // 写入一次性迁移结果

        // 面板/头像优先创建，避免标题识别异常导致设置入口永远出不来
        try { adoptParentTitleText(); } catch (e) {}
        try { createPanel(); } catch (e) { try { console.warn('[ets] createPanel', e); } catch (e2) {} }
        try { createGearButton(); } catch (e) { try { console.warn('[ets] createGear', e); } catch (e2) {} }
        try { createTitleElement(); } catch (e) { try { console.warn('[ets] createTitle', e); } catch (e2) {} }
        try { installSpaNavHooks(); lastPageIdentity = pageIdentityKey(); lastSeenUrl = String(location.href || ''); } catch (e) {}
        boostDetect(5000);   // v6.8.73：首屏 5 秒内快速探测，稳定两拍再显示，不闪临时标题
        try { ensureRotateTimer(); } catch (e) {}
        // v10.2.8：兜底自检，防止标题节点被站点重渲染摘掉后再也回不来
        if (!window.__etsEnsureTitleTimer) {
            window.__etsEnsureTitleTimer = setInterval(function () { try { ensureTitleNodeAlive(); } catch (e) {} }, 1500);
        }
        // v10.2.11：兼容兜底——这几个站的播放器都在 iframe 里，通用逻辑失效时自动换方式
        try { loadCompatFlag(); } catch (e) {}
        if (!window.__etsCompatTimer) {
            window.__etsCompatTimer = setInterval(function () { try { compatWatch(); } catch (e) {} }, 1500);
        }
        try { bindTitleTouch(); } catch (e) {}
        try { mountOverlays(); } catch (e) {}
        try { bridgeVideoFullscreen(); } catch (e) {}
        try { installTitleBridge(); } catch (e) {}
        try { if (typeof clearCssFullscreenIframe === 'function') clearCssFullscreenIframe(); } catch (e) {}

    // ===== 移动版华人直播：帧内画字 + 父页防重复 =====
    (function huarenMobileFsBoost() {
        try { if (!isHuarenHost() && !isInPlayerFrame()) return; } catch (e) { return; }
        if (window.__etsHuarenMobileBoost) return;
        window.__etsHuarenMobileBoost = true;

        function tick() {
            try { paintFrameLocalTitle(); } catch (e) {}
            // 父页：若子帧在全屏，藏顶层防重复
            try {
                if (!isInPlayerFrame()) {
                    const fs = getNativeFullscreenElement();
                    if (fs && String(fs.tagName || '').toUpperCase() === 'IFRAME') {
                        if (titleEl) {
                            titleEl.style.setProperty('display', 'none', 'important');
                            titleEl.style.setProperty('opacity', '0', 'important');
                        }
                        try { syncTitleIntoFullscreenIframe(); } catch (e) {}
                    } else if (titleEl && !__etsCssFsActive) {
                        titleEl.style.removeProperty('display');
                        titleEl.style.removeProperty('opacity');
                    }
                }
            } catch (e) {}
        }

        ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange'].forEach(function (ev) {
            document.addEventListener(ev, function () {
                tick();
                setTimeout(tick, 50);
                setTimeout(tick, 200);
            }, true);
        });
        document.addEventListener('webkitbeginfullscreen', function () {
            setTimeout(tick, 0);
            setTimeout(tick, 100);
        }, true);
        document.addEventListener('touchend', function () { setTimeout(tick, 100); setTimeout(tick, 400); }, true);

        // v10.2.2：父页敲一下（或帧视口变了）就立刻重画，别等 2 秒轮询
        window.addEventListener('ets-frame-fs', function () { try { paintFrameLocalTitle(); } catch (e) {} }, true);
        window.addEventListener('resize', function () {
            setTimeout(function () { try { paintFrameLocalTitle(); } catch (e) {} }, 60);
            setTimeout(function () { try { paintFrameLocalTitle(); } catch (e) {} }, 320);
        }, true);

        // 横排全屏时降低刷新频率，避免反复写 left 造成横跳感
        setInterval(function () {
            try {
                if (typeof config !== 'undefined' && config && String(config.layout) === 'horizontal') {
                    // 仍同步文案，但 paint 内部已固定定位公式
                }
                tick();
            } catch (e) { tick(); }
        }, 2000);
        setTimeout(tick, 300);
    })();

        try { refreshMenuCommands(); } catch (e) {}

        if (isIqiyi()) watchIqiyiFullscreen();

        // 观察 head：SPA 可能整体替换 <title>，只盯旧节点会漏更新
        const observer = new MutationObserver(updateTitle);
        if (document.head) {
            observer.observe(document.head, { subtree: true, childList: true, characterData: true });
        }

        setInterval(updateTitle, 2000);
        // 全屏 / 伪全屏兜底校准：事件丢失、播放器重建容器、iframe 抢焦点时都能自愈
        setInterval(() => syncOverlay(false), 1000);
        if (!window.__etsIframeMirrorWatch) {
            window.__etsIframeMirrorWatch = setInterval(() => {
                try { syncTitleIntoFullscreenIframe(); } catch (e) {}
            }, 1000);
        }
        // YouTube SPA 可能摘掉悬浮头像：每 2 秒补回
        if (!window.__etsGearWatch) {
            window.__etsGearWatch = setInterval(() => {
                try {
                    if (config.showFloatingSettings === false) return;
                    if (!gearEl || !gearEl.isConnected) createGearButton();
                } catch (e) { /* ignore */ }
            }, 2000);
        }
    }

    // ============ 启动闸门：全站注入，但只在真的有视频的页面启用 ============
    // v6.0 改成 @match *://*/* 后，绝大多数页面没有任何播放器。
    // 先等 <video>（或已知站点的播放器容器）出现，再初始化整套 DOM，
    // 普通网页上不挂悬浮球、不跑定时器，避免影响无关页面。
    let started = false;
    let gateObserver = null;
    let gateTimer = null;

    // 元素是否「真的占据屏幕」：有尺寸、可见。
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
    function bigEnough(el, minW, minH, ratio) {
        if (!isElemUsable(el, minW, minH)) return false;
        try {
            const r = el.getBoundingClientRect();
            const vp = (window.innerWidth || 0) * (window.innerHeight || 0);
            if (!vp) return true;
            return (r.width * r.height) >= vp * (ratio || 0.08);
        } catch (e) { return true; }
    }

    // 真正的播放器：可见的 video 且已经装载媒体，或够大的播放器容器
    function hasRealPlayer() {
        try {
            const vids = Array.from(document.querySelectorAll('video'));
            try { const sv = queryVideoAny(); if (sv && vids.indexOf(sv) < 0) vids.push(sv); } catch (e) {}
            for (let i = 0; i < vids.length; i++) {
                const v = vids[i];
                if (v.muted && v.loop && !v.controls) continue;   // 背景 / 预览循环小片
                if (!bigEnough(v, 200, 112, 0.08)) continue;
                if (v.currentSrc || v.getAttribute('src') || (v.duration > 0) || v.readyState > 0) return true;
            }
            const sel = '.MacPlayer, #player-con, #playleft, .dplayer, .jwplayer, .artplayer, .art-video-player, .plyr, .video-js, #m-player, .player-box, .hl-player-wrap, .bpx-player-container, #bilibili-player, .txp_player, .h5player, .iqp-player, .mgtv-player, #movie_player, .xgplayer, .nplayer, .ckplayer, .prism-player, .vcp-player, .yzmplayer, .mui-player, .fluid_video_wrapper';
            const boxes = document.querySelectorAll(sel);
            for (let i = 0; i < boxes.length; i++) {
                if (bigEnough(boxes[i], 240, 130, 0.08)) return true;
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
        presenceTimer = setInterval(function () {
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
        }, 1500);
    }

    function start() {
        if (started) return;
        if (window.top !== window.self) {
            var ok = false;
            try {
                ok = /\/Player\//i.test(location.pathname || '')
                    || !!document.querySelector('video, .dplayer')
                    || isPlayerShellFrame();
            } catch (e) {}
            if (!ok) return;
        }
        started = true;
        if (gateObserver) { try { gateObserver.disconnect(); } catch (e) {} gateObserver = null; }
        if (gateTimer) { clearInterval(gateTimer); gateTimer = null; }
        // 纯中转壳：只挂消息桥接（监听+向下转发），不跑标题绘制/面板/重绘定时器，避免空壳上反复建节点造成抖动
        // 跨域帧同理：读不到父页、旧让位判定恒失效，帧内不跑整套 init 自建标题（会与镜像互相覆盖成两份、字序错乱），
        // 只保留桥接监听/转发 + 周期镜像补画，标题始终只有镜像这一份。
        const crossOriginFrame = isInPlayerFrame() && !parentDocAccessible();
        if (isPureShellFrame() || crossOriginFrame) {
            try { installTitleBridge(); } catch (e) {}
            try {
                paintFrameLocalTitle();
                if (!window.__etsMirrorTimer) {
                    window.__etsMirrorTimer = setInterval(function () { try { paintFrameLocalTitle(); } catch (e) {} }, 1500);
                }
            } catch (e) {}
                return;
        }
        init();
        try { installPresenceGuard(); } catch (e) {}
    }

    function watchForVideo() {
        // 播放器 iframe 里没有剧名信息，且会重复注入，直接不在框架内工作
        // 播放器帧才在帧内工作（通用识别，不再只认华人站/Player 路径）
        if (window.top !== window.self && !looksLikePlayerFrame()) return;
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
  /* ===== MP v2 接线：面板开启/关闭直接开关剧集设置面板；工具项挂到面板底部 ===== */
  MP.attach({
    open: function () { try { openSettingsPanel(true); } catch (e) {} },
    close: function () { try { setPanelVisible(false); } catch (e) {} },
    isOpen: function () { try { return (typeof isPanelReallyVisible === 'function' ? isPanelReallyVisible() : isPanelVisible()); } catch (e) { return false; } },
    mount: function () { return panelEl || null; }
  });
  MP.attachFab({
    label: '悬浮设置按钮',
    isHidden: function () { return config.showFloatingSettings === false; },
    setHidden: function (h) {
      config.showFloatingSettings = !h;
      try { saveConfig(); } catch (e) {}
      try {
        if (h) { if (gearEl && gearEl.isConnected) gearEl.remove(); gearEl = null; }
        else if (!gearEl || !gearEl.isConnected) createGearButton();
        else applyAvatarStyle();
      } catch (e) {}
      try {
        var cb = document.querySelector('#ets-hideFloatSettings');
        if (cb) cb.checked = h;
        MP.refreshFab();
      } catch (e) {}
    }
  });
})();
