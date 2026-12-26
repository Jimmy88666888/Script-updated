// ==UserScript==
// @name         📱 HTML5视频播放工具（手机版）
// @name:zh-CN   📱 HTML5视频播放工具（手机版）
// @name:en      📱 HTML5 Video Gestures
// @name:fr      📱 Gestes vidéo HTML5 (mobile)
// @namespace    local.edge-userscripts/html5-video
// @version      112.7.4.10.8
// @description  手机浏览器触摸手势插件（含画中画增强，收紧敏感页嗅探） 排除社交信息流、短视频、音乐、社区论坛、协作文档、邮箱、支付登录与 AI 对话站等非视频主场景站点。
// @description:en  A mobile browser touch gesture plugin for video sites. (PiP enhanced, sensitive pages restricted)
// @description:fr  Extension de gestes tactiles pour navigateurs mobiles (image dans l'image renforcee), limitee aux sites video et excluant les fils sociaux, videos courtes, musique, forums, documents collaboratifs, e-mails, paiements et chats IA.
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新，本脚本因历史首位到过 100 取 112）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-26 112.7.4.10.8 全屏时音量等 toast 挂到全屏元素内显示；同步强化 forceSyncFullscreenUI 把 UI 层收进全屏根
// @changelog   2026-12-26 112.7.4.10.7 修复右侧片头/片尾弹窗「清除/保存/关闭」点了无反应（捕获阶段 stopPropagation 误伤按钮）；分秒可超量自动进位
// @changelog   2026-12-26 112.7.4.10.6 右侧竖列加入片头/片尾芯片（可点编辑时分秒）；设置面板顶栏增加关闭按钮，收起后仍可直接关掉
// @changelog   2026-12-26 112.7.4.10.5 片头/片尾分两行，各用时·分·秒三个独立输入框；自定义时间区可折叠收纳（默认展开并记住状态）
// @changelog   2026-12-26 112.7.4.10.4 YouTube Trusted Types：白名单/剧集列表 innerHTML 统一走 TT()，列表可显示；面板与输入框加深底色、提高字色对比，数字清晰可读
// @author       Jackson Smith
// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
// @license      MIT
// @icon         data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23FF6699'/%3E%3Cstop offset='100%25' stop-color='%23FF3366'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='14' fill='url(%23g)'/%3E%3Ccircle cx='32' cy='32' r='18' fill='none' stroke='white' stroke-width='3' opacity='0.9'/%3E%3Cpolygon points='28,22 28,42 44,32' fill='white'/%3E%3Cpath d='M14 50 Q20 44 28 48' fill='none' stroke='white' stroke-width='2.5' stroke-linecap='round' opacity='0.85'/%3E%3C/svg%3E
// @match        http://*/*
// @match        https://*/*
// @exclude      devtools://*
// @exclude      chrome-extension://*
// @exclude      *://*.alipay.com/*
// @exclude      *://*.alipay.net/*
// @exclude      *://*.tenpay.com/*
// @exclude      *://pay.weixin.qq.com/*
// @exclude      *://*.paypal.com/*
// @exclude      *://*.stripe.com/*
// @exclude      *://checkout.stripe.com/*
// @exclude      *://*.unionpay.com/*
// @exclude      *://*.icbc.com.cn/*
// @exclude      *://*.ccb.com/*
// @exclude      *://*.boc.cn/*
// @exclude      *://*.abchina.com/*
// @exclude      *://*.cmbchina.com/*
// @exclude      *://accounts.google.com/*
// @exclude      *://login.microsoftonline.com/*
// @exclude      *://login.live.com/*
// @exclude      *://id.apple.com/*
// @exclude      *://*.taobao.com/*/login*
// @exclude      *://login.taobao.com/*
// @exclude      *://*.tmall.com/*/login*
// @exclude      *://passport.jd.com/*
// @exclude      *://*.amazon.com/ap/signin*
// @grant        GM_addStyle
// @grant        GM_setClipboard
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_xmlhttpRequest
// @grant        GM_listValues
// @connect      *
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/html5-video/html5-video-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/html5-video/html5-video-mobile.user.js
// @exclude      *://passport.baidu.com/*
// @exclude      *://passport.weibo.com/*
// @exclude      *://login.zhihu.com/*
// @exclude      *://account.xiaomi.com/*
// @exclude      *://*.95516.com/*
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
// @exclude      *://*.fb.com/*
// @exclude      *://*.instagram.com/*
// @exclude      *://*.threads.net/*
// @exclude      *://*.reddit.com/*
// @exclude      *://*.zhihu.com/*
// @exclude      *://*.csdn.net/*
// @exclude      *://*.xiaohongshu.com/*
// @exclude      *://*.pinterest.com/*
// @exclude      *://*.weibo.com/*
// @exclude      *://*.tieba.baidu.com/*
// @exclude      *://*.douyin.com/*
// @exclude      *://*.iesdouyin.com/*
// @exclude      *://*.kuaishou.com/*
// @exclude      *://*.gifshow.com/*
// @exclude      *://*.tiktok.com/*
// @exclude      *://*.ixigua.com/*
// @exclude      *://*.weishi.qq.com/*
// @exclude      *://*.haokan.baidu.com/*
// @exclude      *://*.youtube.com/shorts*
// @exclude      *://music.youtube.com/*
// @exclude      *://*.x.com/*
// @exclude      *://*.twitter.com/*
// @exclude      *://*.spotify.com/*
// @exclude      *://music.apple.com/*
// @exclude      *://*.soundcloud.com/*
// @exclude      *://*.tidal.com/*
// @exclude      *://*.deezer.com/*
// @exclude      *://music.amazon.com/*
// @exclude      *://*.pandora.com/*
// @exclude      *://*.mixcloud.com/*
// @exclude      *://*.audiomack.com/*
// @exclude      *://music.163.com/*
// @exclude      *://y.qq.com/*
// @exclude      *://*.kugou.com/*
// @exclude      *://*.kuwo.cn/*
// @exclude      *://music.migu.cn/*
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
// @exclude      *://*.linkedin.com/*
// @exclude      *://*.tumblr.com/*
// @exclude      *://*.discord.com/*
// @exclude      *://*.discordapp.com/*
// @exclude      *://*.slack.com/*
// @exclude      *://*.whatsapp.com/*
// @exclude      *://web.whatsapp.com/*
// @exclude      *://*.telegram.org/*
// @exclude      *://web.telegram.org/*
// @exclude      *://t.me/*
// @exclude      *://*.v2ex.com/*
// @exclude      *://*.juejin.cn/*
// @exclude      *://*.segmentfault.com/*
// @exclude      *://*.jianshu.com/*
// @exclude      *://*.cnblogs.com/*
// @exclude      *://*.oschina.net/*
// @exclude      *://*.stackoverflow.com/*
// @exclude      *://*.stackexchange.com/*
// @exclude      *://*.quora.com/*
// @exclude      *://*.medium.com/*
// @exclude      *://*.sspai.com/*
// @exclude      *://*.hupu.com/*
// @exclude      *://*.ngabbs.com/*
// @exclude      *://bbs.nga.cn/*
// @exclude      *://*.huoshan.com/*
// @exclude      *://*.pipix.com/*
// @exclude      *://*.kwai.com/*
// @exclude      *://*.snackvideo.com/*
// @exclude      *://*.likee.video/*
// @exclude      *://*.capcut.com/*
// @exclude      *://*.jianying.com/*
// @exclude      *://*.yanglian.com/*
// @exclude      *://*.meipai.com/*
// @exclude      *://*.miaopai.com/*
// @exclude      *://*.pearvideo.com/*
// @exclude      *://*.acfun.cn/*/bangumi*
// @exclude      *://chat.openai.com/*
// @exclude      *://*.chatgpt.com/*
// @exclude      *://claude.ai/*
// @exclude      *://*.gemini.google.com/*
// @exclude      *://tongyi.aliyun.com/*
// @exclude      *://yiyan.baidu.com/*
// @exclude      *://*.xinghuo.xfyun.cn/*
// @exclude      *://*.kimi.moonshot.cn/*
// @exclude      *://*.doubao.com/*
// @exclude      *://*.yuanbao.tencent.com/*
// @exclude      *://*.docs.google.com/*
// @exclude      *://*.sheets.google.com/*
// @exclude      *://*.slides.google.com/*
// @exclude      *://*.drive.google.com/*
// @exclude      *://*.dropbox.com/*
// @exclude      *://*.box.com/*
// @exclude      *://*.evernote.com/*
// @exclude      *://*.yinxiang.com/*
// @exclude      *://*.wolai.com/*
// @exclude      *://*.flowus.cn/*
// @exclude      *://*.proton.me/*
// @exclude      *://*.protonmail.com/*
// @exclude      *://mail.yahoo.com/*
// @exclude      *://*.chase.com/*
// @exclude      *://*.bankofamerica.com/*
// @exclude      *://*.wellsfargo.com/*
// @exclude      *://*.capitalone.com/*
// @exclude      *://pay.google.com/*
// @exclude      *://*.apple.com/apple-pay*
// @exclude      *://*.jd.com/*/login*
// @exclude      *://*.amazon.*/ap/signin*
// @exclude      *://*.amazon.*/checkout*
// @exclude      *://*.ebay.com/signin*
// @exclude      *://*.wikipedia.org/*
// @exclude      *://*.wikimedia.org/*
// @exclude      *://*.baike.baidu.com/*
// @exclude      *://*.moegirl.org*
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
  var loc = null;        // 面板文案（语言切换时由脚本注入）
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
    hd.textContent = (loc && loc.tools) || '🧰 工具';
    hd.style.cssText = 'font-size:12px;opacity:.7;margin:0 0 8px 2px;';
    box.appendChild(hd);
    tools.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = typeof t.label === 'function' ? t.label() : t.label;
      b.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:0 0 6px;padding:11px 12px;min-height:42px;'
        + 'text-align:left;font:inherit;color:inherit;background:rgba(127,127,127,.12);border:1px solid rgba(127,127,127,.4);'
        + 'border-radius:9px;cursor:pointer;-webkit-tap-highlight-color:transparent;';
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        const lb = typeof t.label === 'function' ? String(t.label()) : String(t.label);
        if (/设置|面板|配置/.test(lb) && ad && ad.close) { try { ad.close(); } catch (_) {} }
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
  function refresh(force) {
    if (!realReg) return;
    if (!panelMenuReady || force) {
      panelMenuReady = true;
      setItem('open', (loc && loc.menuOpen) || '🧰 面板：开启', open);
      setItem('close', (loc && loc.menuClose) || '🧰 面板：关闭', close);
    }
    if (fab) {
      var h = fabHidden();
      setItem('fab', (h ? '👁 ' : '🙈 ') + (fab.label || '悬浮按钮') + (h ? '：已隐藏（点击显示）' : '：显示中（点击隐藏）'), toggleFab);
    }
  }
  /* ---------- 登记 ---------- */
  function reg(label, fn) {
    var item = { id: 'mp' + (++seq), label: label, fn: fn };
    if (isMenuBound(label)) {
      item.realId = null;
      if (realReg) {
        try { item.realId = realReg(String(item.label), fn); }
        catch (e) { try { item.realId = realReg(String(item.label), fn, ''); } catch (e2) {} }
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
  function setLocale(o) { loc = o || null; refresh(true); remountAll(); }
  return {
    reg: reg, unreg: unreg,
    open: open, close: close, toggle: toggle, isOn: isOn,
    attach: attach, attachFab: attachFab, mount: mount,
    setLocale: setLocale, remount: remountAll, refresh: function () { refresh(true); },
    list: function () { return entries.slice(); },
    tools: function () { return tools.slice(); },
    title: titleText || '面板',
    hasMenu: !!realReg
  };
}
var MP = __mkMPanel('html5vid', 'HTML5 视频面板');
(function() {
    'use strict';
    const currentProto = window.location.protocol;
    if (currentProto === 'devtools:' || currentProto === 'chrome-extension:' || currentProto === 'chrome:') {
        return;
    }
    const TT = (() => {
        let p;
        if (window.trustedTypes && window.trustedTypes.createPolicy) {
            try { p = window.trustedTypes.createPolicy('gt-ui-policy', { createHTML: s => s }); } catch (e) {}
        }
        return (html) => p ? p.createHTML(html) : html;
    })();
    const CFG = { 
        minDist: 10, longPress: 500, rateBase: 2.0, senseX: 0.25, senseY: 1.0, 
        progressBarColor: '#FF6699', uiTimeout: 2500, maxScale: 8.0, senseRate: 0.015 
    };
    const getComplementaryColor = (hex) => {
        if (!hex || hex.length < 7) return '#00FFCC';
        let r = parseInt(hex.slice(1,3), 16) / 255, g = parseInt(hex.slice(3,5), 16) / 255, b = parseInt(hex.slice(5,7), 16) / 255;
        let max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;
        if (max === min) h = s = 0; else {
            let d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch(max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        h = (h + 0.5) % 1; 
        l = Math.max(0.6, l); 
        s = Math.max(0.8, s); 
        const hue2rgb = (p, q, t) => {
            if(t < 0) t += 1; if(t > 1) t -= 1;
            if(t < 1/6) return p + (q - p) * 6 * t;
            if(t < 1/2) return q;
            if(t < 2/3) return p + (q - p) * (2/3 - t) * 6;
            return p;
        };
        let q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        let p = 2 * l - q;
        let rr = Math.round(hue2rgb(p, q, h + 1/3) * 255).toString(16).padStart(2,'0');
        let gg = Math.round(hue2rgb(p, q, h) * 255).toString(16).padStart(2,'0');
        let bb = Math.round(hue2rgb(p, q, h - 1/3) * 255).toString(16).padStart(2,'0');
        return `#${rr}${gg}${bb}`;
    };
    let isAmbientEnabled = false; 
    // ===== 面板语言：中 / EN / FR（默认中文，选择存 GM 的 h5v-lang，没有 GM 时退回 localStorage）=====
    const GT_LANG_KEY = 'h5v-lang';
    const gtNormLang = (v) => {
        const s = String(v == null ? '' : v).toLowerCase();
        if (/^zh/.test(s)) return 'zh';
        if (/^fr/.test(s)) return 'fr';
        if (/^en/.test(s)) return 'en';
        return '';
    };
    const gtReadLang = () => {
        let v = '';
        try { v = String(GM_getValue(GT_LANG_KEY, '') || ''); } catch (e) {}
        if (!v) { try { v = String(localStorage.getItem(GT_LANG_KEY) || ''); } catch (e) {} }
        return gtNormLang(v) || 'zh';
    };
    const gtSaveLang = (l) => {
        try { GM_setValue(GT_LANG_KEY, l); } catch (e) {}
        try { localStorage.setItem(GT_LANG_KEY, l); } catch (e) {}
    };
    const gtDictKey = (l) => (l === 'en' ? 'en' : l === 'fr' ? 'fr' : 'zh-cn');
    let gtLang = gtReadLang();
    const i18n = (() => {
        const dicts = {
            'zh-cn': {
                switchSec: '切换为: 按秒', switchFrame: '切换为: 按帧', step: '步进', fps: '帧率',
                jumpTitle: '跳转到时间', jumpPrompt: '输入时间 (如 1:23 或 +0:30 或 -1:00)', jumpOk: '已跳转至 ', jumpFail: '时间格式无效', jumpOut: '超出视频范围',
                skipIntro: '已跳过片头 → ', skipOutro: '已跳过片尾',
                menuSetIntro: '📌 记录片头结束点', menuSetOutro: '📌 记录片尾开始点', menuClearSkip: '🗑️ 清除本剧跳过设置',
                setIntroOk: '已记录片头结束: ', setOutroOk: '已记录片尾开始: ', clearSkipOk: '已清除本剧跳过设置', noSeries: '无法识别剧名',
                fitCover: '画面: 铺满裁切', fitFill: '画面: 暴力拉伸', fitContain: '画面: 原始比例',
                shotSaved: '截图已保存', shotFailed: '截图失败: 跨域限制', pipFailed: '小窗启动失败',
                twoFingerSpeed: '双指: 变速', twoFingerPan: '双指: 缩平移', resetSpeed: '恢复原速', resetZoom: '恢复大小',
                copySniffed: '已复制嗅探流媒体直链', noVideo: '未找到视频元素', copyVid: '已复制视频直链', copyWeb: '已复制网页源地址',
                resumedTo: '已恢复至', menuCopy: '🔗 拷贝视频源(直链/页面)', frameUnit: '帧', boostFailed: '音量增强失败: 设备或跨域限制', bufMsg: '缓冲区设为: ', 
                abA: '起点 A 已设定: ', abB: 'A-B 循环已开启', abClear: 'A-B 循环已关闭', abErr: '终点 B 必须大于 A', abPause: 'A-B 循环已暂停 (保留断点)', abResume: 'A-B 循环已恢复',
                xModeFSToggleOn: '全屏沉浸滑动: 已开启', xModeFSToggleOff: '全屏沉浸滑动: 已关闭',
                menuSettings: '⚙️ 综合控制面板', groupGlobal: '🌍 全局通用设置', groupSite: '🏠 当前网站独立设置',
                lblResume: '历史位置恢复', lblAdblock: '拦截暂停广告', lblBoost: '音量增强许可', lblBuf: '默认缓冲大小', lblAmbient: '视频沉浸氛围灯', lblXMode: '沉浸滑动 (X兼容)', lblMargin: '侧边图标边距', btnClose: '完成保存',
                lblPbSettings: '🎨 迷你进度条设置', lblPbWindowed: '半屏显示', lblPbFullscreen: '全屏显示', lblPbColor: '主题颜色', lblPbGrad: '渐变色', lblPbColor2: '渐变第二色', lblPbHeight: '进度条宽度', lblPbOpacity: '不透明度', btnBack: '返回', lblPbHistory: '历史记录与预设', lblPbSiteOnly: '仅生效当前网站', lblPbPos: '进度条位置', posTop: '顶部', posBottom: '底部',
                xOpt0: '关闭', xOpt1: '仅半屏', xOpt2: '仅全屏', xOpt3: '双屏均开启',
                lblGesSettings: '✋ 手势控制设置', lblGesDblSeek: '双击边缘: 快进/快退', lblGesDblFs: '双击中心: 切换全屏', lblGesLong: '长按画面: 变速播放', lblGesSwpSeek: '横向滑动: 调节进度', lblGesSwpVol: '右侧竖滑: 调节音量', lblGesSwpBri: '左侧竖滑: 调节亮度', lblGesPinch: '双指捏合: 缩放/调速',
                lblColL: '左侧按钮收纳', lblColR: '右侧按钮收纳', colOpt0: '不收缩 (展开)', colOpt1: '经典 (...)', colOpt2: '极简图标', colOpt3: '实时倍速', colOpt4: '剩余时间', colOpt5: '播放进度', colOpt6: '系统时间',
                lblFloatSettings: '🪟 半屏外置悬浮窗', lblFloatSiteOnly: '仅生效当前网站', lblFloatItems: '悬浮功能 (最多4项)',
                fOpt_shot: '截图', fOpt_fit: '比例', fOpt_pip: '画中画', fOpt_lock: '锁定', fOpt_mode: '手势', fOpt_copy: '复制链接',
                grpBtn: '🎯 底部按钮收纳', grpInfo: '📟 右侧竖列信息', btnLayout: '排列方式', layWrap: '多列换行', laySingle: '单行镶嵌', mLeft: '距左边距', mRight: '距右边距', mTop: '距顶边距', mInfoR: '距右边距',
                bOpt_rotate: '旋转', bOpt_seekMode: '步进模式', bOpt_seekVal: '步进值', bOpt_jump: '跳转', bOpt_fit: '比例', bOpt_intro: '片头', bOpt_resetSpeed: '重置倍速', bOpt_ab: 'A-B循环', bOpt_abc: '取消循环', bOpt_shot: '截图', bOpt_pip: '画中画', bOpt_lock: '锁定', bOpt_mode: '手势', bOpt_resetZoom: '重定位', bOpt_xmode: '沉浸', bOpt_outro: '片尾', bOpt_copy: '复制链接',
                iOpt_minimal: '极简图标', iOpt_speed: '实时倍速', iOpt_remain: '剩余时间', iOpt_progress: '播放进度', iOpt_clock: '系统时间', iOpt_intro: '片头时间', iOpt_outro: '片尾时间',
                gtLangTitle: '面板语言', gtFold: '收起/展开', gtExpand: '展开', gtCollapse: '收起', bufDefault: '默认',
                gtTools: '🧰 工具', gtMenuOpen: '🧰 面板：开启', gtMenuClose: '🧰 面板：关闭',
                wlGroup: '视频站白名单（自定义）', wlFoldCount: '内置 {a} · 自定义 {b}', wlTip: '门户/社交/电商等默认不跑；加到这里的域名强制启用（子域自动包含），可粘贴多行或用逗号分隔。',
                wlAdd: '添加域名', wlAddCur: '加入当前站点', wlExport: '导出名单', wlImport: '导入名单', wlEmpty: '还没有添加站点', wlHere: '（本站）', wlDel: '删除', wlRemoved: '已移出白名单',
                wlBad: '没有识别到有效域名', wlAdded: '已加入 {n} 个站点（刷新后生效）', wlExists: '这些站点已在名单里', wlEmptyList: '白名单为空', wlExportOk: '已导出 {n} 个站点', wlExportFail: '导出失败：{e}', wlReadFail: '读取文件失败',
                seriesGroup: '剧集片头 / 片尾记录', seriesTip: '按剧名保存的片头结束 / 片尾开始时间，可单条清除；也可以直接填时间（mm:ss / h:mm:ss / 秒数，留空即清除）。',
        timeIntro: '片头结束', timeOutro: '片尾开始', timeSave: '保存', timeH: '时', timeM: '分', timeS: '秒', seriesEditFold: '自定义片头 / 片尾时间', seriesEditCount: '当前剧可填', timeBad: '时间格式不对，请填 mm:ss、h:mm:ss 或秒数', timeOk: '已保存', timeCleared: '已清除', seriesEmpty: '还没有剧集片头 / 片尾记录', seriesDel: '清除', seriesCleared: '已清除本条记录', lblIntro: '片头', lblOutro: '片尾',
                cloudGroup: '☁️ 云存储（WebDAV）', cloudTip: '填支持 PUT 的 WebDAV 地址（坚果云 / Nextcloud 等），上传把本机设置打包推上去，从云恢复按同名键覆盖。口令只存本机，不进备份包。', cloudUrlPh: 'https://…/html5-video-mobile.json', cloudUserPh: '用户名', cloudPassPh: '口令 / 应用密码', cloudUp: '上传到云', cloudDown: '从云恢复', cloudDiag: '诊断', cloudDiagBusy: '诊断中…', cloudNeedUrl: '先填云存储地址', cloudBusy: '请求中…', cloudUpOk: '已上传 {n} 项设置', cloudDownOk: '已恢复 {n} 项，刷新页面后生效', cloudEmpty: '云端没有可恢复的设置', cloudBad: '云端不是本脚本的备份', cloudNet: '网络错误：检查地址 / 口令', cloudTimeout: '请求超时', cloudNoXhr: '当前浏览器不支持跨域请求'            },
            'en': {
                switchSec: 'Mode: Sec', switchFrame: 'Mode: Frame', step: 'Step', fps: 'FPS',
                jumpTitle: 'Jump to Time', jumpPrompt: 'Enter time (e.g. 1:23 / +0:30 / -1:00)', jumpOk: 'Jumped to ', jumpFail: 'Invalid format', jumpOut: 'Out of range',
                skipIntro: 'Skipped intro → ', skipOutro: 'Skipped outro',
                menuSetIntro: '📌 Set Intro End', menuSetOutro: '📌 Set Outro Start', menuClearSkip: '🗑️ Clear Series Skip',
                setIntroOk: 'Intro end saved: ', setOutroOk: 'Outro start saved: ', clearSkipOk: 'Series skip cleared', noSeries: 'Cannot detect series name',
                fitCover: 'Fit: Cover', fitFill: 'Fit: Fill', fitContain: 'Fit: Contain',
                shotSaved: 'Screenshot Saved', shotFailed: 'Screenshot Failed (CORS)', pipFailed: 'PiP Failed',
                twoFingerSpeed: '2-Finger: Speed', twoFingerPan: '2-Finger: Pan/Zoom', resetSpeed: 'Speed Reset', resetZoom: 'Zoom Reset',
                copySniffed: 'Copied media link', noVideo: 'Video element not found', copyVid: 'Copied video link', copyWeb: 'Copied page URL',
                resumedTo: 'Resumed to', menuCopy: '🔗 Copy Video Source', frameUnit: 'f', boostFailed: 'Volume boost failed', bufMsg: 'Buffer size set to: ', 
                abA: 'Point A set: ', abB: 'A-B Loop enabled', abClear: 'A-B Loop disabled', abErr: 'Point B must be > A', abPause: 'A-B Loop Paused', abResume: 'A-B Loop Resumed',
                xModeFSToggleOn: 'FS X-Mode: ON', xModeFSToggleOff: 'FS X-Mode: OFF',
                menuSettings: '⚙️ Control Panel', groupGlobal: '🌍 Global Settings', groupSite: '🏠 Site Settings',
                lblResume: 'Resume Playback', lblAdblock: 'Block Pause Ads', lblBoost: 'Volume Boost', lblBuf: 'Buffer Size', lblAmbient: 'Ambient Light', lblXMode: 'X-Mode', lblMargin: 'UI Margin', btnClose: 'Done',
                lblPbSettings: '🎨 Mini Progress Bar Settings', lblPbWindowed: 'Show Windowed', lblPbFullscreen: 'Show Fullscreen', lblPbColor: 'Theme Color', lblPbGrad: 'Gradient', lblPbColor2: 'Gradient Color 2', lblPbHeight: 'Bar Thickness', lblPbOpacity: 'Opacity', btnBack: 'Back', lblPbHistory: 'History & Presets', lblPbSiteOnly: 'Apply only to current site', lblPbPos: 'Bar Position', posTop: 'Top', posBottom: 'Bottom',
                xOpt0: 'OFF', xOpt1: 'Windowed Only', xOpt2: 'Fullscreen Only', xOpt3: 'Always ON',
                lblGesSettings: '✋ Gesture Settings', lblGesDblSeek: 'Double Tap: Seek', lblGesDblFs: 'Double Tap: Fullscreen', lblGesLong: 'Long Press: Speed', lblGesSwpSeek: 'Swipe X: Seek', lblGesSwpVol: 'Swipe Y (Right): Volume', lblGesSwpBri: 'Swipe Y (Left): Brightness', lblGesPinch: 'Pinch: Zoom/Speed',
                lblColL: 'Left Buttons Collapse', lblColR: 'Right Buttons Collapse', colOpt0: 'None (Expand)', colOpt1: 'Classic (...)', colOpt2: 'Minimal Icon', colOpt3: 'Real-time Speed', colOpt4: 'Time Remaining', colOpt5: 'Progress', colOpt6: 'System Clock',
                lblFloatSettings: '🪟 Floating Panel', lblFloatSiteOnly: 'Current site only', lblFloatItems: 'Functions (Max 4)',
                fOpt_shot: 'Screenshot', fOpt_fit: 'Fit', fOpt_pip: 'PiP', fOpt_lock: 'Lock', fOpt_mode: 'Gesture', fOpt_copy: 'Copy URL',
                grpBtn: '🎯 Bottom Buttons', grpInfo: '📟 Right Side Column', btnLayout: 'Layout', layWrap: 'Multi-row Wrap', laySingle: 'Single Row', mLeft: 'Left Margin', mRight: 'Right Margin', mTop: 'Top Margin', mInfoR: 'Right Margin',
                bOpt_rotate: 'Rotate', bOpt_seekMode: 'Seek Mode', bOpt_seekVal: 'Seek Value', bOpt_jump: 'Jump', bOpt_fit: 'Fit', bOpt_intro: 'Intro', bOpt_resetSpeed: 'Reset Speed', bOpt_ab: 'A-B Loop', bOpt_abc: 'Clear Loop', bOpt_shot: 'Screenshot', bOpt_pip: 'PiP', bOpt_lock: 'Lock', bOpt_mode: 'Gesture', bOpt_resetZoom: 'Reset Zoom', bOpt_xmode: 'Immersive', bOpt_outro: 'Outro', bOpt_copy: 'Copy URL',
                iOpt_minimal: 'Minimal Icon', iOpt_speed: 'Speed', iOpt_remain: 'Time Remaining', iOpt_progress: 'Progress', iOpt_clock: 'Clock', iOpt_intro: 'Intro time', iOpt_outro: 'Outro time',
                gtLangTitle: 'Panel language', gtFold: 'Collapse / expand', gtExpand: 'Expand', gtCollapse: 'Collapse', bufDefault: 'Default',
                gtTools: '🧰 Tools', gtMenuOpen: '🧰 Panel: open', gtMenuClose: '🧰 Panel: close',
                wlGroup: 'Video site whitelist (custom)', wlFoldCount: 'Built-in {a} · Custom {b}', wlTip: 'Portals, social and shopping sites are skipped by default; domains added here are force-enabled (subdomains included). Paste multiple lines or separate them with commas.',
                wlAdd: 'Add domain', wlAddCur: 'Add current site', wlExport: 'Export list', wlImport: 'Import list', wlEmpty: 'No site added yet', wlHere: ' (this site)', wlDel: 'Delete', wlRemoved: 'Removed from whitelist',
                wlBad: 'No valid domain found', wlAdded: 'Added {n} site(s) (effective after reload)', wlExists: 'These sites are already listed', wlEmptyList: 'The whitelist is empty', wlExportOk: 'Exported {n} site(s)', wlExportFail: 'Export failed: {e}', wlReadFail: 'Failed to read the file',
                seriesGroup: 'Series intro / outro records', seriesTip: 'Intro-end and outro-start times are saved per series name and can be deleted one by one; you can also type them in (mm:ss / h:mm:ss / seconds, empty clears).',
        timeIntro: 'Intro ends', timeOutro: 'Outro starts', timeSave: 'Save', timeH: 'H', timeM: 'M', timeS: 'S', seriesEditFold: 'Custom intro / outro time', seriesEditCount: 'For current series', timeBad: 'Invalid time — use mm:ss, h:mm:ss or seconds', timeOk: 'Saved', timeCleared: 'Cleared', seriesEmpty: 'No series intro / outro records yet', seriesDel: 'Clear', seriesCleared: 'Record cleared', lblIntro: 'Intro', lblOutro: 'Outro',
                cloudGroup: '☁️ Cloud storage (WebDAV)', cloudTip: 'Paste a WebDAV URL that accepts PUT (Nutstore / Nextcloud etc.). Upload pushes all local settings; Restore overwrites the same keys. The password never leaves this device.', cloudUrlPh: 'https://.../html5-video-mobile.json', cloudUserPh: 'Username', cloudPassPh: 'Password / app password', cloudUp: 'Upload', cloudDown: 'Restore', cloudDiag: 'Diagnose', cloudDiagBusy: 'Diagnosing…', cloudNeedUrl: 'Enter the cloud URL first', cloudBusy: 'Requesting...', cloudUpOk: 'Uploaded {n} settings', cloudDownOk: 'Restored {n} settings, reload to apply', cloudEmpty: 'Nothing to restore in the cloud', cloudBad: 'The cloud file is not a backup of this script', cloudNet: 'Network error: check URL / password', cloudTimeout: 'Request timed out', cloudNoXhr: 'Cross-origin requests are not supported here'            },
            'fr': {
                switchSec: 'Mode : secondes', switchFrame: 'Mode : images', step: 'Pas', fps: 'Images/s',
                jumpTitle: 'Aller à un moment', jumpPrompt: 'Saisir un temps (ex. 1:23, +0:30 ou -1:00)', jumpOk: 'Allé à ', jumpFail: 'Format invalide', jumpOut: 'Hors de la vidéo',
                skipIntro: 'Générique sauté → ', skipOutro: 'Générique de fin sauté',
                menuSetIntro: '📌 Marquer la fin du générique', menuSetOutro: '📌 Marquer le début du générique de fin', menuClearSkip: '🗑️ Effacer le saut de cette série',
                setIntroOk: 'Fin du générique enregistrée : ', setOutroOk: 'Début du générique de fin enregistré : ', clearSkipOk: 'Saut de la série effacé', noSeries: 'Nom de série introuvable',
                fitCover: 'Image : remplir (recadrer)', fitFill: 'Image : étirer', fitContain: 'Image : original',
                shotSaved: 'Capture enregistrée', shotFailed: 'Échec de la capture : restriction CORS', pipFailed: 'Échec du lancement de la PiP',
                twoFingerSpeed: '2 doigts : vitesse', twoFingerPan: '2 doigts : zoom/déplacement', resetSpeed: 'Vitesse d’origine', resetZoom: 'Taille d’origine',
                copySniffed: 'Lien direct du flux copié', noVideo: 'Aucun élément vidéo trouvé', copyVid: 'Lien direct de la vidéo copié', copyWeb: 'URL de la page copiée',
                resumedTo: 'Repris à', menuCopy: '🔗 Copier la source vidéo (direct/page)', frameUnit: 'i', boostFailed: 'Échec de l’amplification : appareil ou CORS', bufMsg: 'Tampon réglé à : ',
                abA: 'Point A défini : ', abB: 'Boucle A-B activée', abClear: 'Boucle A-B désactivée', abErr: 'Le point B doit suivre le point A', abPause: 'Boucle A-B en pause (point conservé)', abResume: 'Boucle A-B reprise',
                xModeFSToggleOn: 'Défilement immersif plein écran : activé', xModeFSToggleOff: 'Défilement immersif plein écran : désactivé',
                menuSettings: '⚙️ Panneau de contrôle', groupGlobal: '🌍 Réglages globaux', groupSite: '🏠 Réglages du site',
                lblResume: 'Reprendre la lecture', lblAdblock: 'Bloquer les pubs en pause', lblBoost: 'Autoriser l’amplification', lblBuf: 'Tampon par défaut', lblAmbient: 'Éclairage d’ambiance', lblXMode: 'Défilement immersif (compat X)', lblMargin: 'Marge des icônes latérales', btnClose: 'Terminer',
                lblPbSettings: '🎨 Barre de progression mini', lblPbWindowed: 'Afficher en fenêtre', lblPbFullscreen: 'Afficher en plein écran', lblPbColor: 'Couleur du thème', lblPbGrad: 'Dégradé', lblPbColor2: '2e couleur du dégradé', lblPbHeight: 'Épaisseur de la barre', lblPbOpacity: 'Opacité', btnBack: 'Retour', lblPbHistory: 'Historique et préréglages', lblPbSiteOnly: 'Appliquer à ce site seulement', lblPbPos: 'Position de la barre', posTop: 'Haut', posBottom: 'Bas',
                xOpt0: 'Désactivé', xOpt1: 'Fenêtre seulement', xOpt2: 'Plein écran seulement', xOpt3: 'Toujours actif',
                lblGesSettings: '✋ Réglages des gestes', lblGesDblSeek: 'Double tap : avancer/reculer', lblGesDblFs: 'Double tap : plein écran', lblGesLong: 'Appui long : vitesse', lblGesSwpSeek: 'Glissement horizontal : progression', lblGesSwpVol: 'Glissement vertical droit : volume', lblGesSwpBri: 'Glissement vertical gauche : luminosité', lblGesPinch: 'Pincement : zoom/vitesse',
                lblColL: 'Replier les boutons de gauche', lblColR: 'Replier les boutons de droite', colOpt0: 'Aucun (déployé)', colOpt1: 'Classique (...)', colOpt2: 'Icône minimaliste', colOpt3: 'Vitesse en direct', colOpt4: 'Temps restant', colOpt5: 'Progression', colOpt6: 'Heure système',
                lblFloatSettings: '🪟 Panneau flottant', lblFloatSiteOnly: 'Appliquer à ce site seulement', lblFloatItems: 'Fonctions flottantes (4 max)',
                fOpt_shot: 'Capture', fOpt_fit: 'Image', fOpt_pip: 'PiP', fOpt_lock: 'Verrou', fOpt_mode: 'Gestes', fOpt_copy: 'Copier le lien',
                grpBtn: '🎯 Boutons du bas', grpInfo: '📟 Colonne de droite', btnLayout: 'Disposition', layWrap: 'Plusieurs lignes', laySingle: 'Une seule ligne', mLeft: 'Marge gauche', mRight: 'Marge droite', mTop: 'Marge haute', mInfoR: 'Marge droite',
                bOpt_rotate: 'Rotation', bOpt_seekMode: 'Mode de pas', bOpt_seekVal: 'Valeur du pas', bOpt_jump: 'Aller à', bOpt_fit: 'Image', bOpt_intro: 'Générique', bOpt_resetSpeed: 'Vitesse d’origine', bOpt_ab: 'Boucle A-B', bOpt_abc: 'Fin de boucle', bOpt_shot: 'Capture', bOpt_pip: 'PiP', bOpt_lock: 'Verrou', bOpt_mode: 'Gestes', bOpt_resetZoom: 'Recentrer', bOpt_xmode: 'Immersif', bOpt_outro: 'Générique fin', bOpt_copy: 'Copier le lien',
                iOpt_minimal: 'Icône minimaliste', iOpt_speed: 'Vitesse', iOpt_remain: 'Temps restant', iOpt_progress: 'Progression', iOpt_clock: 'Heure', iOpt_intro: 'Générique début', iOpt_outro: 'Générique fin',
                gtLangTitle: 'Langue du panneau', gtFold: 'Replier / déplier', gtExpand: 'Déplier', gtCollapse: 'Replier', bufDefault: 'Par défaut',
                gtTools: '🧰 Outils', gtMenuOpen: '🧰 Panneau : ouvrir', gtMenuClose: '🧰 Panneau : fermer',
                wlGroup: 'Liste blanche de sites vidéo (personnalisée)', wlFoldCount: 'Intégrés {a} · Perso {b}', wlTip: 'Les portails, réseaux sociaux et boutiques sont ignorés par défaut ; les domaines ajoutés ici sont activés de force (sous-domaines inclus). Collez plusieurs lignes ou séparez par des virgules.',
                wlAdd: 'Ajouter le domaine', wlAddCur: 'Ajouter ce site', wlExport: 'Exporter la liste', wlImport: 'Importer la liste', wlEmpty: 'Aucun site ajouté', wlHere: ' (ce site)', wlDel: 'Supprimer', wlRemoved: 'Retiré de la liste blanche',
                wlBad: 'Aucun domaine valide reconnu', wlAdded: '{n} site(s) ajouté(s) (effectif après rechargement)', wlExists: 'Ces sites sont déjà dans la liste', wlEmptyList: 'La liste blanche est vide', wlExportOk: '{n} site(s) exporté(s)', wlExportFail: 'Échec de l’export : {e}', wlReadFail: 'Échec de la lecture du fichier',
                timeIntro: 'Fin du générique', timeOutro: 'Début du générique de fin', timeSave: 'Enregistrer', timeH: 'H', timeM: 'M', timeS: 'S', seriesEditFold: 'Temps générique personnalisé', seriesEditCount: 'Série en cours', timeBad: 'Temps invalide — utilisez mm:ss, h:mm:ss ou des secondes', timeOk: 'Enregistré', timeCleared: 'Effacé', seriesGroup: 'Enregistrements générique début / fin', seriesTip: 'Les temps de fin de générique et de début de générique de fin sont enregistrés par nom de série ; supprimables un par un.', seriesEmpty: 'Aucun enregistrement générique pour l’instant', seriesDel: 'Effacer', seriesCleared: 'Enregistrement effacé', lblIntro: 'Générique', lblOutro: 'Générique fin',
                cloudGroup: '☁️ Stockage cloud (WebDAV)', cloudTip: 'Collez une URL WebDAV qui accepte PUT (Nutstore / Nextcloud...). Envoyer pousse tous les réglages locaux ; Restaurer écrase les mêmes clés. Le mot de passe reste sur cet appareil.', cloudUrlPh: 'https://.../html5-video-mobile.json', cloudUserPh: 'Identifiant', cloudPassPh: 'Mot de passe / mot de passe application', cloudUp: 'Envoyer', cloudDown: 'Restaurer', cloudDiag: 'Diagnostic', cloudDiagBusy: 'Diagnostic…', cloudNeedUrl: 'Renseignez d’abord l’URL du cloud', cloudBusy: 'Requête en cours...', cloudUpOk: '{n} réglages envoyés', cloudDownOk: '{n} réglages restaurés, rechargez pour appliquer', cloudEmpty: 'Rien à restaurer dans le cloud', cloudBad: 'Le fichier cloud n’est pas une sauvegarde de ce script', cloudNet: 'Erreur réseau : vérifiez l’URL / le mot de passe', cloudTimeout: 'Délai dépassé', cloudNoXhr: 'Les requêtes cross-origin ne sont pas prises en charge ici'            }
        };
        const obj = Object.assign({}, dicts['zh-cn'], dicts[gtDictKey(gtLang)]);
        obj.__dicts = dicts;
        obj.__lang = gtDictKey(gtLang);
        // 切语言：把目标词典覆盖回同一个对象，所有 i18n.xxx 引用立即生效
        obj.__apply = (l) => {
            const k = gtDictKey(l);
            Object.keys(obj).forEach((key) => { if (key.slice(0, 2) !== '__') delete obj[key]; });
            Object.assign(obj, dicts['zh-cn'], dicts[k] || dicts['zh-cn']);
            obj.__lang = k;
            return l;
        };
        return obj;
    })();
    // 🍔 工具区与插件菜单开关的文案跟随语言切换（getter 每次取当前语言）
    try {
        MP.setLocale({
            get tools() { return i18n.gtTools; },
            get menuOpen() { return i18n.gtMenuOpen; },
            get menuClose() { return i18n.gtMenuClose; }
        });
    } catch (e) {}
    const formatTime = (t) => {
        if (!t || isNaN(t)) return '00:00';
        let h = Math.floor(t / 3600).toString().padStart(2, '0');
        let m = Math.floor((t % 3600) / 60).toString().padStart(2, '0');
        let s = Math.floor(t % 60).toString().padStart(2, '0');
        return h !== '00' ? `${h}:${m}:${s}` : `${m}:${s}`;
    };
    // 解析时间输入：支持 1:23 / 01:23 / 1:23:45 / 83 / +1:30 / -0:45 / +30
    const parseTimeInput = (str) => {
        if (!str || typeof str !== 'string') return null;
        str = str.trim().replace(/：/g, ':').replace(/．/g, '.');
        let relative = 0; // 0=绝对, 1=相对+, -1=相对-
        if (str.startsWith('+')) { relative = 1; str = str.slice(1).trim(); }
        else if (str.startsWith('-')) { relative = -1; str = str.slice(1).trim(); }
        if (!str) return null;
        // 纯数字视为秒
        if (/^\d+(\.\d+)?$/.test(str)) {
            const sec = parseFloat(str);
            if (isNaN(sec)) return null;
            return { relative, seconds: sec };
        }
        const parts = str.split(':').map(p => p.trim());
        if (parts.some(p => p === '' || isNaN(parseFloat(p)))) return null;
        let seconds = 0;
        if (parts.length === 2) { // m:s
            seconds = parseFloat(parts[0]) * 60 + parseFloat(parts[1]);
        } else if (parts.length === 3) { // h:m:s
            seconds = parseFloat(parts[0]) * 3600 + parseFloat(parts[1]) * 60 + parseFloat(parts[2]);
        } else {
            return null;
        }
        if (isNaN(seconds) || seconds < 0) return null;
        return { relative, seconds };
    };
    const VIP_SELECTORS = '.mgp_container, .playerFlvContainer, .video-js, .vjs-custom-skin, .player-container, .art-video-player, .xgplayer, .tcplayer, .prism-player, .mui-player, [data-testid="videoComponent"], [data-testid="video-container"], [data-testid="player-root"], .player-wrapper, .one-video-player_display-w, .one-video-player, vk-video-player, [aria-label="Видео плеер"], [aria-label="Video Player"], .plyr, #html5video, #movie_player, .html5-video-player, .bpx-player-container, .dplayer, .artplayer-app, .MacPlayer, .ckplayer, #playleft, iframe';
    const FS_BTN_SELECTORS = '.art-icon-fullscreenOn, .art-control-fullscreen, .dplayer-full-icon, .plyr__control[data-plyr="fullscreen"], .vjs-fullscreen-control, .xgplayer-fullscreen, .tcplayer-fullscreen-btn, .prism-fullscreen-btn, [aria-label*="全屏"], [title*="全屏"], .fullscreen-btn, .bilibili-player-video-btn-fullscreen, [data-testid="btn-fullscreen"], [aria-label="На весь экран"], .fullscreen_toggle_button, [data-testid="fullscreen-toggle-button"], .mgp_fullscreen, .mgp_expand, .ytp-fullscreen-button, .mVideoPlay-fullscreen';
    
    const IGNORE_TOUCH_SELECTORS = '#gt-settings-overlay, .gt-panel, .gt-scroll-area, .gt-btn-base, .gt-float-bar, .gt-group-lbl, .gt-btn, .gt-footer, input, textarea, select, button, .ytp-chrome-bottom, .ytp-chrome-top, .ytp-button, .dplayer-controller, .dplayer-bar-wrap, .vjs-control-bar, .art-bottom, .art-controls, .bpx-player-control-wrap, .plyr__controls, .xgplayer-controls, .tcplayer-controls, .prism-controlbar, .mui-player-controls, .wrapper-bottom, [data-testid="player_controls"], [data-testid="progress_bar"], [data-testid="volume-slider"], input[type="range"], .buttons-bar, .progress-bar-container, .controls_layer_1, .layout_top, .layout_bottom, .mgp_controls, .mgp_controlBar';
    let seekSec = GM_getValue('gt_seek_sec', 10);
    let seekMode = GM_getValue('gt_seek_mode', 'sec');
    let fpsMode = GM_getValue('gt_fps', 30);
    
    let startX, startY, initVol, initTime, initRate, initBri = 1.0, targetV, targetP, isTouch = false, action = null, lpTimer = null, lastTapTime = 0, tapCount = 0;
    let activeSeekSide = null, seekAccumulator = 0, seekSessionTimer = null, wasPlayingBeforeSequence = false;
    let initPinchDist = 0, initScale = 1.0, initPanX = 0, initPanY = 0, initSpeed = 1.0, initCenterX = 0, initCenterY = 0, originDx = 0, originDy = 0;
    let blockGestureUntil = 0; let enforceStateUntil = 0; let enforceTarget = null; let isSimulatingFS = false;
    let virtualTime = null; let lastThrottledTime = 0;
    const getVideoKey = (v, isStrict = true) => {
        let searchParams = window.location.search.replace(/&?(t|time|start)=[^&]+/ig, ''); if (searchParams === '?') searchParams = ''; 
        let hashParams = window.location.hash.replace(/&?(t|time|start)=[^&]+/ig, ''); if (hashParams === '#') hashParams = '';
        let route = window.location.host + window.location.pathname + searchParams + hashParams;
        let fp = ''; let dataStr = '';
        for (let key in v.dataset) { if (typeof v.dataset[key] === 'string' && !key.startsWith('gt')) dataStr += v.dataset[key]; }
        if (dataStr.length > 5) fp += dataStr;
        if (!fp) { let posterAttr = v.getAttribute('poster'); if (posterAttr && posterAttr.length > 2) fp += posterAttr; }
        if (!fp) { let srcAttr = v.getAttribute('src') || ''; if (srcAttr && !srcAttr.startsWith('blob:')) fp += srcAttr.replace(/(token|auth|sign|expires|timestamp|ts|key|mac)=[^&]+/ig, ''); }
        if (!fp) fp = 'stream_media'; 
        fp = fp.replace(/[^a-zA-Z0-9]/g, '').slice(-30);
        let key = route + '_' + fp;
        if (isStrict && v.duration && !isNaN(v.duration) && v.duration !== Infinity) key += '_' + Math.floor(v.duration);
        return key;
    };
    const saveProgress = (v) => {
        if (!v || isNaN(v.duration) || v.duration <= 5 || v.currentTime < 2) return;
        if (v.dataset.gtIsPreview === 'true') return; 
        const key = getVideoKey(v, true);
        let history = GM_getValue('gt_video_history', {});
        history[key] = { t: Math.floor(v.currentTime), ts: Date.now() };
        const keys = Object.keys(history);
        if (keys.length > 1000) { keys.sort((a, b) => history[b].ts - history[a].ts); let newHistory = {}; for (let i = 0; i < 1000; i++) newHistory[keys[i]] = history[keys[i]]; history = newHistory; }
        GM_setValue('gt_video_history', history);
    };
    // ========== 同名剧集自动跳过片头/片尾 ==========
    // 从页面标题提取剧集名（去掉集数、季数等）
    const getSeriesKey = () => {
        try {
            const host = (location.hostname || '').replace(/^www\./, '');
            let title = (document.title || '').trim();
            if (title) {
                // 去掉常见站点后缀
                title = title.replace(/\s*[-_|｜]\s*.+$/, '').trim();
                // 去掉集数/季数标记
                title = title
                    .replace(/第\s*\d+\s*[集话回部季]/g, '')
                    .replace(/(?:EP|Ep|ep|Episode|episode|E)\s*\.?\s*\d+/gi, '')
                    .replace(/S\d{1,2}\s*E\d{1,3}/gi, '')
                    .replace(/[Ss]eason\s*\d+/gi, '')
                    .replace(/全\d+集/g, '')
                    .replace(/\d{1,3}\s*[集话回]/g, '')
                    .replace(/[\(（]\s*\d+\s*[\)）]/g, '')
                    .replace(/\s+/g, ' ')
                    .trim();
            }
            // 标题太短时：用路径最后一段做回退键，保证面板里仍可保存片头/片尾
            if (!title || title.length < 2) {
                const path = (location.pathname || '/').replace(/\/+$/, '');
                const last = path.split('/').filter(Boolean).pop() || 'page';
                title = decodeURIComponent(last).slice(0, 80) || 'page';
            }
            if (!host) return null;
            return host + '|' + title.slice(0, 80);
        } catch (e) { return null; }
    };
    const getSeriesSkip = () => {
        const key = getSeriesKey();
        if (!key) return null;
        const all = GM_getValue('gt_series_skip', {});
        return all[key] || null;
    };
    const setSeriesSkip = (field, seconds) => {
        const key = getSeriesKey();
        if (!key) return false;
        let all = GM_getValue('gt_series_skip', {});
        if (!all[key]) all[key] = { intro: 0, outro: 0, ts: Date.now() };
        all[key][field] = Math.max(0, Math.floor(seconds));
        all[key].ts = Date.now();
        // 限制最多保存 200 部剧
        const keys = Object.keys(all);
        if (keys.length > 200) {
            keys.sort((a, b) => (all[b].ts || 0) - (all[a].ts || 0));
            const trimmed = {};
            for (let i = 0; i < 200; i++) trimmed[keys[i]] = all[keys[i]];
            all = trimmed;
        }
        GM_setValue('gt_series_skip', all);
        return true;
    };
    // 清除某剧的某一条记录（intro=片头 / outro=片尾）；两条都清完则整部剧从列表删除
    const clearSeriesSkipField = (key, field) => {
        if (!key) return false;
        const all = GM_getValue('gt_series_skip', {});
        if (!all[key]) return false;
        all[key][field] = 0;
        if (!all[key].intro && !all[key].outro) delete all[key];
        else all[key].ts = Date.now();
        GM_setValue('gt_series_skip', all);
        return true;
    };
    // 自动跳过逻辑（片头：开播附近跳过；片尾：到点跳到结尾）
    const tryAutoSkip = (video) => {
        if (!video || video.dataset.gtIsPreview === 'true') return;
        const conf = getSeriesSkip();
        if (!conf) return;
        const dur = video.duration;
        if (!dur || isNaN(dur) || dur < 60) return;
        const t = video.currentTime;
        // 片头：仅在开播前 20 秒内且尚未跳过时生效
        if (conf.intro > 5 && t < 20 && t < conf.intro - 1 && !video.dataset.gtIntroSkipped) {
            video.currentTime = conf.intro;
            video.dataset.gtIntroSkipped = '1';
            showMsg((i18n.skipIntro || '已跳过片头 → ') + formatTime(conf.intro), video);
            return;
        }
        // 片尾：到达片尾起点后跳到接近结束
        if (conf.outro > 30 && conf.outro < dur - 5 && t >= conf.outro && t < dur - 3 && !video.dataset.gtOutroSkipped) {
            video.currentTime = Math.max(conf.outro, dur - 1.5);
            video.dataset.gtOutroSkipped = '1';
            showMsg(i18n.skipOutro || '已跳过片尾', video);
        }
    };
    // ===== 自定义视频站白名单（v100.2.4）：面板可增删/导入导出，命中则无视门户黑名单，子域自动包含 =====
    const WL_KEY = 'gt_hosts_wl';
    const normHost = (v) => String(v || '').trim().toLowerCase()
        .replace(/^[a-z]+:\/\//, '').replace(/^www\./, '')
        .replace(/[\/?#].*/, '').replace(/^\*\./, '')
        .replace(/:\d+$/, '');
    const wlReadRaw = () => {
        try {
            const v = GM_getValue(WL_KEY, null);
            if (v !== null && v !== undefined) return typeof v === 'string' ? v : JSON.stringify(v);
        } catch (e) {}
        try { return localStorage.getItem('gt_hosts_wl'); } catch (e) { return null; }
    };
    let __wlCache = null;
    const wlInvalidate = () => { __wlCache = null; };
    const wlList = () => {
        if (__wlCache) return __wlCache;
        try {
            const raw = wlReadRaw();
            const v = raw ? JSON.parse(raw) : [];
            const arr = Array.isArray(v) ? v : (v && Array.isArray(v.hosts) ? v.hosts : []);
            __wlCache = arr.map(normHost).filter(Boolean);
        } catch (e) { __wlCache = []; }
        return __wlCache;
    };
    const wlWrite = (arr) => {
        const data = JSON.stringify(arr.map(normHost).filter(Boolean));
        try { GM_setValue(WL_KEY, data); } catch (e) {}
        try { localStorage.setItem('gt_hosts_wl', data); } catch (e) {}
        wlInvalidate();
    };
    // 内置视频站白名单（统一版 2026-12-25）：只读，随脚本更新；与剧集 / 字幕 / 设置守护三套脚本内容一致，
    // 含各站的分支域名（短链、移动版、海外版、镜像站），匹配时自动包含子域。面板白名单区可查看。
    const GT_BUILTIN_WL = [
        // —— 国内长视频 ——
        'bilibili.com', 'b23.tv', 'acfun.cn', 'iqiyi.com', 'iq.com', 'youku.com', 'youku.tv',
        'v.qq.com', 'video.qq.com', 'film.qq.com', 'wetv.vip', 'mgtv.com', 'sohu.com', 'tv.sohu.com',
        'le.com', '1905.com', 'pptv.com', 'miguvideo.com', 'wasu.tv', 'cntv.cn', 'cctv.com',
        'yangshipin.cn', 'fun.tv',
        // —— 短视频 / 直播 ——
        'douyin.com', 'iesdouyin.com', 'ixigua.com', 'kuaishou.com', 'haokan.baidu.com', 'douyu.com', 'huya.com',
        // —— 海外 ——
        'youtube.com', 'youtu.be', 'netflix.com', 'disneyplus.com', 'hulu.com', 'primevideo.com',
        'max.com', 'hbomax.com', 'hbo.com', 'hotstar.com', 'peacocktv.com', 'paramountplus.com',
        'twitch.tv', 'vimeo.com', 'dailymotion.com', 'crunchyroll.com', 'niconico.jp', 'nicovideo.jp',
        'abema.tv', 'viki.com', 'ted.com', 'weverse.io',
        // —— 影视聚合 / 小众站（含镜像分支域名）——
        'olevod.com', 'trvod.com', 'vs630.com', 'guotaijiu.shop', 'nbyy.cc',
        'iyf.tv', 'aiyifan.tv', 'yfsp.tv', 'yifan.tv', 'huaren.live', 'kubb.tv', 'ondemandchina.com',
        'szctv.net', 'szctv.com', 'duboku.tv', 'duboku.online', 'duboku.info', 'duboku.net', 'duboku.io',
        'dnvod.org', '7xi.tv', 'pangzisp.hi.cn', 'chinachuo.com', 'laodifang.tv', 'plex.tv',
        'tv.apple.com', 'pluto.tv', 'tubitv.com', 'tubi.tv', 'therokuchannel.roku.com',
    ];
    const hostInBuiltinWhitelist = (host) => {
        const h = normHost(host || (location.hostname || ''));
        if (!h) return false;
        return GT_BUILTIN_WL.some((e) => h === e || h.endsWith('.' + e));
    };
    const hostInWhitelist = (host) => {
        const h = normHost(host || (location.hostname || ''));
        if (!h) return false;
        if (hostInBuiltinWhitelist(h)) return true;
        return wlList().some((e) => h === e || h.endsWith('.' + e));
    };
    const addHostToWhitelist = (host) => {
        const h = normHost(host);
        if (!h) return false;
        const arr = wlList().slice();
        if (arr.indexOf(h) < 0) arr.push(h);
        wlWrite(arr);
        return true;
    };
    const wlParseHostsText = (text) => {
        const out = [];
        String(text || '').split(/[\r\n,;\s]+/).forEach((line) => {
            const t = String(line || '').trim();
            if (!t || t.charAt(0) === '#') return;
            const h = normHost(t);
            if (/^[a-z0-9][a-z0-9.\-]*\.[a-z]{2,}$/.test(h) && out.indexOf(h) < 0) out.push(h);
        });
        return out;
    };
    const wlDownloadText = (name, text) => {
        const blob = new Blob(['\ufeff' + text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = name; a.rel = 'noopener'; a.style.display = 'none';
        document.body.appendChild(a); a.click();
        setTimeout(() => { try { document.body.removeChild(a); } catch (e) {} try { URL.revokeObjectURL(url); } catch (e) {} }, 1500);
    };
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
__gtListMenus(hostInWhitelist, addHostToWhitelist, (h) => { wlWrite(wlList().filter((x) => x !== h)); });
    let sniffedUrl = ''; const mediaReg = /\.(m3u8|mpd|mp4|webm|flv)(\?|$)/i;
    // 敏感域名/路径：不挂钩 fetch/XHR，避免在登录/支付/银行页做网络嗅探
    const SENSITIVE_HOST_RE = /(?:alipay\.|tenpay\.|paypal\.|stripe\.|unionpay\.|icbc\.|ccb\.com|boc\.cn|abchina\.|cmbchina\.|bankcomm\.|spdb\.|cmbc\.|cebbank\.|psbc\.|accounts\.google|login\.microsoftonline|login\.live\.com|id\.apple\.com|passport\.|signin\.|checkout\.|pay\.weixin|facebook\.com|\.fb\.com|instagram\.com|threads\.net|reddit\.com|zhihu\.com|csdn\.net|xiaohongshu\.com|pinterest\.com|weibo\.com|tieba\.baidu\.com|douyin\.com|iesdouyin\.com|kuaishou\.com|gifshow\.com|tiktok\.com|ixigua\.com|weishi\.qq\.com|haokan\.baidu\.com|huoshan\.com|pipix\.com|kwai\.com|snackvideo\.com|likee\.video|x\.com$|twitter\.com|spotify\.com|soundcloud\.com|tidal\.com|deezer\.com|pandora\.com|mixcloud\.com|audiomack\.com|music\.youtube\.com|music\.apple\.com|music\.amazon\.com|music\.163\.com|y\.qq\.com|kugou\.com|kuwo\.cn|music\.migu\.cn|linkedin\.com|tumblr\.com|discord\.com|discordapp\.com|slack\.com|whatsapp\.com|telegram\.org|^t\.me$|v2ex\.com|juejin\.cn|segmentfault\.com|jianshu\.com|cnblogs\.com|oschina\.net|stackoverflow\.com|stackexchange\.com|quora\.com|medium\.com|sspai\.com|hupu\.com|ngabbs\.com|nga\.cn|chat\.openai\.com|chatgpt\.com|claude\.ai|gemini\.google\.com|tongyi\.aliyun\.com|yiyan\.baidu\.com|xinghuo\.xfyun\.cn|kimi\.moonshot\.cn|doubao\.com|yuanbao\.tencent\.com|docs\.google\.com|sheets\.google\.com|slides\.google\.com|drive\.google\.com|dropbox\.com|evernote\.com|yinxiang\.com|wolai\.com|flowus\.cn|notion\.so|yuque\.com|feishu\.cn|larksuite\.com|dingtalk\.com|office\.com|office365\.com|sharepoint\.com|onedrive\.com|gmail\.com|mail\.google\.com|outlook\.com|outlook\.live\.com|mail\.163\.com|mail\.126\.com|mail\.qq\.com|mail\.sina\.com\.cn|proton\.me|protonmail\.com|1password\.com|lastpass\.com|bitwarden\.com|dashlane\.com|recaptcha\.|hcaptcha\.com|geetest\.com|funcaptcha\.com|arkoselabs\.com|wikipedia\.org|wikimedia\.org|baike\.baidu\.com|gov\.cn$)/i;
    const SENSITIVE_PATH_RE = /\/(?:login|log-in|signin|sign-in|signup|register|auth|oauth|sso|passport|account|checkout|cart|payment|pay|billing|wallet|password|2fa|mfa|otp|shorts)(?:\/|$|\?|#)/i;
    const isSensitivePage = () => {
        try {
            const host = (location.hostname || '').toLowerCase();
            const path = (location.pathname || '') + (location.search || '');
            if (__gtHostInBl(host)) return true;   // 黑名单站点：整页不启用
            // 白名单站点：无视门户黑名单（登录/支付路径仍拦，避免在表单上插手势与网络嗅探）
            if (hostInWhitelist(host)) return SENSITIVE_PATH_RE.test(path);
            if (SENSITIVE_HOST_RE.test(host)) return true;
            if (SENSITIVE_PATH_RE.test(path)) return true;
            return false;
        } catch (e) { return false; }
    };
    const sniff = (url) => { try { if (url && typeof url === 'string' && mediaReg.test(url) && url.startsWith('http')) sniffedUrl = url; } catch(e){} };
    
    if (isSensitivePage()) {
        // 整页不挂 UI/手势/网络钩子；加白名单/黑名单走常驻的「名单：…」菜单
        return;
    }
    const isSafeEnv = window.location.protocol.startsWith('http') && !isSensitivePage();

    /* v112.7.4.2.2：SPA 运行时排除 —— 站内跳转进入 YouTube Shorts 等排除路径时立即停手，不必刷新 */
    let __gtOffNow = false;
    const __gtRuntimeExcluded = () => {
        try {
            const host = (location.hostname || '').toLowerCase();
            const path = (location.pathname || '') + (location.search || '');
            if (__gtHostInBl(host)) return true;
            if (/\/shorts(?:\/|$|\?|#)/i.test(path)) return true;      // 短视频流页（YouTube Shorts 等）
            if (hostInWhitelist(host)) return SENSITIVE_PATH_RE.test(path);
            if (SENSITIVE_HOST_RE.test(host)) return true;
            return SENSITIVE_PATH_RE.test(path);
        } catch (e) { return false; }
    };
    const __gtApplyRuntimeOff = (on) => {
        try { document.documentElement.classList.toggle('gt-runtime-off', on); } catch (e) {}
        try { document.querySelectorAll('#gt-fit-style, #gt-ambient-structural-css, #gt-adblock-style').forEach((el) => { el.disabled = on; }); } catch (e) {}
        try {
            document.querySelectorAll('[id^="gt-ui-"], .gt-ui-layer').forEach((el) => {
                if (on) { el.dataset.gtRto = '1'; el.style.setProperty('display', 'none', 'important'); }
                else if (el.dataset.gtRto) { delete el.dataset.gtRto; el.style.removeProperty('display'); }
            });
        } catch (e) {}
        if (!on) {
            try { if (typeof ensureActivated === 'function' && __gtHasRealPlayer()) ensureActivated('runtime-resume'); } catch (e) {}
            return;
        }
        try { const ov = document.getElementById('gt-settings-overlay'); if (ov) ov.remove(); } catch (e) {}
        try { document.querySelectorAll('.gt-toast.show').forEach((t) => t.classList.remove('show')); } catch (e) {}
    };
    const __gtSyncRuntimeOff = () => {
        const on = __gtRuntimeExcluded();
        if (on === __gtOffNow) return on;
        __gtOffNow = on;
        __gtApplyRuntimeOff(on);
        return on;
    };
    const __gtWatchRuntimeUrl = () => {
        let lastUrl = location.href;
        const check = () => {
            let href = '';
            try { href = location.href; } catch (e) {}
            if (href === lastUrl) return;
            lastUrl = href;
            try { __gtSyncRuntimeOff(); } catch (e) {}
        };
        try {
            ['pushState', 'replaceState'].forEach((fn) => {
                const orig = history[fn];
                if (typeof orig !== 'function' || orig.gtUrlWrapped) return;
                const wrapped = function (...args) { const r = orig.apply(this, args); try { check(); } catch (e) {} return r; };
                wrapped.gtUrlWrapped = true;
                history[fn] = wrapped;
            });
        } catch (e) {}
        try { window.addEventListener('popstate', check); } catch (e) {}
        try { window.addEventListener('hashchange', check); } catch (e) {}
        try { setInterval(check, 700); } catch (e) {}            // 兜底：站点走自带路由 API 时也能跟上
        try { __gtSyncRuntimeOff(); } catch (e) {}
    };
    try {
        if (typeof GM_addStyle === 'function') {
            GM_addStyle('html.gt-runtime-off [id^="gt-ui-"],html.gt-runtime-off .gt-ui-layer,html.gt-runtime-off #gt-settings-overlay,html.gt-runtime-off .gt-toast,html.gt-runtime-off .gt-float-bar{display:none!important}');
        }
    } catch (e) {}
    __gtWatchRuntimeUrl();
    // 已知视频站：可主动注入；其它站仅在检测到真实 video 后才挂钩
    const VIDEO_SITE_HOST_RE = /(?:youtube\.com|youtu\.be|bilibili\.com|b23\.tv|youku\.com|iqiyi\.com|v\.qq\.com|video\.qq\.com|mgtv\.com|pptv\.com|le\.com|sohu\.com|acfun\.cn|miguvideo\.com|ixigua\.com|douyu\.com|huya\.com|twitch\.tv|vimeo\.com|dailymotion\.com|nicovideo\.jp|netflix\.com|primevideo\.com|disneyplus\.com|hbo\.com|max\.com|hotstar\.com|iq\.com|wetv\.vip|tencentvideo\.com|fun\.tv|1905\.com|1905\.com\.cn|cctv\.com|mango\.com|yangkeduo\.com|pornhub\.com|xvideos\.com|xnxx\.com|xhamster\.com|missav\.|jable\.|hanime\.|nnyy\.|cupfox\.|dianying|ysgogo|libvio|ddys\.|zimuzu|agefans|yhdm|bangumi)/i;
    const isKnownVideoSite = () => {
        try {
            if (hostInWhitelist(location.hostname)) return true;
            return VIDEO_SITE_HOST_RE.test((location.hostname || '').toLowerCase());
        } catch (e) { return false; }
    };
    let __gtNetHooked = false;
    let __gtGestureHooked = false;
    let __gtFullyActivated = false;
    const installNetworkHooks = () => {
        if (__gtNetHooked || !isSafeEnv) return;
        __gtNetHooked = true;
        try {
            let oFetch; try { oFetch = window.fetch; } catch(e) {}
            if (oFetch) {
                window.fetch = function(...args) {
                    try {
                        let u = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url ? args[0].url : '');
                        sniff(u);
                    } catch(e){}
                    return oFetch.apply(window, args);
                };
            }
        } catch(e) {}
        try {
            let oOpen; try { oOpen = XMLHttpRequest.prototype.open; } catch(e) {}
            if (oOpen) {
                XMLHttpRequest.prototype.open = function(method, url, ...rest) {
                    try { sniff(url); } catch(e){}
                    return oOpen.call(this, method, url, ...rest);
                };
            }
        } catch(e) {}
    };
    const ensureActivated = (reason) => {
        if (__gtFullyActivated) return;
        if (__gtOffNow) return;   // 运行时排除态（如站内切到 YouTube Shorts）不接管
        __gtFullyActivated = true;
        installNetworkHooks();
        if (typeof installGestureHooks === 'function') installGestureHooks();
    };
    const broadcastMsg = (msg) => { try { window.top.postMessage(msg, '*'); } catch(e){} try { document.querySelectorAll('iframe').forEach(f => { try { f.contentWindow.postMessage(msg, '*'); } catch(e){} }); } catch(e){} };
    let _cachedTopHost = null;
    const getTopHost = () => {
        if (_cachedTopHost) return _cachedTopHost;
        try {
            if (window.top === window) return _cachedTopHost = window.location.host;
            if (window.location.ancestorOrigins && window.location.ancestorOrigins.length > 0) return _cachedTopHost = new URL(window.location.ancestorOrigins[window.location.ancestorOrigins.length - 1]).host;
            return _cachedTopHost = window.location.host; 
        } catch(e) { return _cachedTopHost = window.location.host; }
    };
    const getSiteMargin = () => { const margins = GM_getValue('gt_ui_margins', {}); return margins[getTopHost()] || 0; };
    const setSiteMargin = (val) => { const margins = GM_getValue('gt_ui_margins', {}); const host = getTopHost(); if (val === 0) delete margins[host]; else margins[host] = val; GM_setValue('gt_ui_margins', margins); };
    const getSiteXMode = () => { const modes = GM_getValue('gt_x_mode_sites', {}); const val = modes[getTopHost()]; if (val === true) return 1; if (val === false || val === undefined) return 0; return parseInt(val) || 0; };
    const setSiteXMode = (val) => { const modes = GM_getValue('gt_x_mode_sites', {}); const host = getTopHost(); if (val === 0) delete modes[host]; else modes[host] = val; GM_setValue('gt_x_mode_sites', modes); };
    const getSiteAmbient = () => { const modes = GM_getValue('gt_ambient_sites', {}); return !!modes[getTopHost()]; };
    const setSiteAmbient = (val) => { const modes = GM_getValue('gt_ambient_sites', {}); const host = getTopHost(); if (val) modes[host] = true; else delete modes[host]; GM_setValue('gt_ambient_sites', modes); };
    const getActiveGestures = () => { const sMap = GM_getValue('gt_gestures_sites', {}); if (sMap[getTopHost()]) return sMap[getTopHost()]; return GM_getValue('gt_gestures_global', { dblSeek: true, dblFs: true, long: true, swpSeek: true, swpVol: true, swpBri: true, pinch: true }); };
    
    // --- 悬浮窗控制钩子 ---
    const getActiveFloatIcons = () => { const sMap = GM_getValue('gt_float_sites', {}); if (sMap[getTopHost()]) return sMap[getTopHost()]; return GM_getValue('gt_float_global', []); };
    const floatMap = { 'shot': 'gt-shot-btn', 'fit': 'gt-fit-btn', 'pip': 'gt-pip-btn', 'lock': 'gt-lock-btn', 'mode': 'gt-mode-btn', 'copy': 'gt-copy-btn' };
    // v112.7.4：底部功能钮 / 右侧信息项 清单
    const BTN_LIST = [
        { key: 'rotate', cls: 'gt-rotate-btn' },
        { key: 'seekMode', cls: 'gt-seek-mode-btn' },
        { key: 'seekVal', cls: 'gt-seek-val-btn' },
        { key: 'jump', cls: 'gt-jump-btn' },
        { key: 'fit', cls: 'gt-fit-btn' },
        { key: 'intro', cls: 'gt-intro-btn' },
        { key: 'resetSpeed', cls: 'gt-reset-speed-btn' },
        { key: 'ab', cls: 'gt-ab-btn' },
        { key: 'abc', cls: 'gt-abc-btn' },
        { key: 'shot', cls: 'gt-shot-btn' },
        { key: 'pip', cls: 'gt-pip-btn' },
        { key: 'lock', cls: 'gt-lock-btn' },
        { key: 'mode', cls: 'gt-mode-btn' },
        { key: 'resetZoom', cls: 'gt-reset-zoom-btn' },
        { key: 'xmode', cls: 'gt-xmode-btn' },
        { key: 'outro', cls: 'gt-outro-btn' },
        { key: 'copy', cls: 'gt-copy-btn' },
    ];
    const INFO_LIST = ['minimal', 'speed', 'remain', 'progress', 'clock', 'intro', 'outro'];
    const readObj = (k, def) => { try { const v = GM_getValue(k, def); return (v && typeof v === 'object' && !Array.isArray(v)) ? v : def; } catch(e){ return def; } };
    const defaultBtnVis = () => { const o = {}; BTN_LIST.forEach(b => o[b.key] = b.key !== 'copy'); return o; };
    const defaultInfoVis = () => ({ minimal: false, speed: false, remain: false, progress: false, clock: true, intro: true, outro: true });
    const readBtnVis = () => Object.assign({}, defaultBtnVis(), readObj('gt_btn_vis', {}));
    const readInfoVis = () => Object.assign({}, defaultInfoVis(), readObj('gt_info_vis', {}));
    const readNum = (k, def) => { const v = Number(GM_getValue(k, def)); return isFinite(v) ? v : def; };
    const applyXModeCss = () => {
        const mode = getSiteXMode(); const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement || document.querySelector('.gt-fullscreen-active'));
        const allow = (mode === 3) || (mode === 1 && !isFS) || (mode === 2 && isFS);
        document.documentElement.style.setProperty('--gt-touch-action', allow ? 'pan-y' : 'none', 'important');
    };
    // v112.5：进度条自定义（渐变色 / 第二色 / 宽度）。统一走 CSS 变量，跨帧用 postMessage 同步
    const PB_HEIGHT_MIN = 1, PB_HEIGHT_MAX = 12, PB_HEIGHT_DEF = 3, PB_COLOR2_DEF = '#7C4DFF';
    const pbCssVars = (root, o) => {
        if (!root || !root.style || !o) return;
        const c1 = o.color || CFG.progressBarColor;
        const c2 = o.color2 || PB_COLOR2_DEF;
        const grad = o.grad !== false;
        let h = Number(o.height);
        if (!isFinite(h) || h <= 0) h = PB_HEIGHT_DEF;
        h = Math.max(PB_HEIGHT_MIN, Math.min(PB_HEIGHT_MAX, h));
        const set = (k, v) => root.style.setProperty(k, v, 'important');
        set('--gt-pb-color', c1);
        set('--gt-pb-color-2', c2);
        set('--gt-ab-color', getComplementaryColor(c1));
        set('--gt-pb-fill', grad ? `linear-gradient(90deg, ${c1} 0%, ${c2} 100%)` : 'none');
        set('--gt-pb-solid', grad ? 'transparent' : c1);
        set('--gt-pb-h', h + 'px');
    };
    const readPbLook = () => {
        const host = getTopHost(); const map = GM_getValue('gt_pb_sites', {});
        const s = map[host] || null;
        const pick = (k, def) => (s && s[k] !== undefined && s[k] !== '') ? s[k] : GM_getValue(k, def);
        return {
            color: pick('gt_pb_color', CFG.progressBarColor),
            color2: pick('gt_pb_color2', PB_COLOR2_DEF),
            grad: pick('gt_pb_grad', true) !== false,
            height: Number(pick('gt_pb_height', PB_HEIGHT_DEF)) || PB_HEIGHT_DEF,
            opacity: Number(pick('gt_pb_opacity', 0.9)) || 0.9,
            siteOnly: !!s,
        };
    };
    if (document.documentElement) {
        document.documentElement.style.setProperty('--gt-margin-x', getSiteMargin() + 'px', 'important'); applyXModeCss();
        const _pbLook = readPbLook();
        const initPbColor = _pbLook.color;
        const initPbOpacity = _pbLook.opacity;
        pbCssVars(document.documentElement, _pbLook);
        document.documentElement.style.setProperty('--gt-pb-opacity', initPbOpacity, 'important'); document.documentElement.style.setProperty('--gt-pb-display-w', GM_getValue('gt_pb_windowed', true) ? 'block' : 'none', 'important'); document.documentElement.style.setProperty('--gt-pb-display-f', GM_getValue('gt_pb_fullscreen', true) ? 'block' : 'none', 'important');
    }
    function applyBufferSetting() { const val = GM_getValue('gt_buffer_sec', 0); if (val === 0) return; try { if (window.Hls && window.Hls.DefaultConfig) { window.Hls.DefaultConfig.maxBufferLength = val; window.Hls.DefaultConfig.maxMaxBufferLength = val * 2; } } catch(e){} }
    applyBufferSetting();
    const checkNativeMediaPage = () => {
        if (!document.body) return null; const vids = document.querySelectorAll('video');
        if (vids.length === 1 && vids[0].parentNode === document.body) {
            let validSiblings = 0;
            for (let el of document.body.children) {
                const tag = el.tagName.toUpperCase();
                if (tag !== 'SCRIPT' && tag !== 'STYLE' && tag !== 'LINK' && tag !== 'META') { if (el.classList && el.classList.contains('gt-ui-layer')) continue; validSiblings++; }
            }
            if (validSiblings <= 3 || vids[0].getAttribute('name') === 'media') return vids[0];
        } return null;
    };
    let nativeVideoEl = checkNativeMediaPage();
    const isPreviewVideo = (v) => {
        if (!v) return false;
        if (!v.hasAttribute('controls') && (v.loop || v.hasAttribute('loop')) && (v.muted || v.hasAttribute('muted'))) return true;
        if (typeof v.className === 'string' && /(preview|thumb|related|videopv|hover-?play)/i.test(v.className)) return true;
        if (v.closest && v.closest('.singleVideo, [data-label="related_video_container"], .related_video, .videopv, .phimage, .videoThumb, .js-videoPreview, .webm-previewEl')) return true;
        const rect = v.getBoundingClientRect(); if (rect.width > 0 && rect.width < 350) return true;
        let p = v.parentNode, depth = 0;
        while (p && p !== document.body && depth < 10) {
            if (p.tagName === 'A') return true; 
            if (typeof p.className === 'string' && /(hover-?play|preview-?vid|phimage|thumb|card-?video|videopv|singlevideo|related_video)/.test(p.className.toLowerCase())) return true;
            p = p.parentNode; depth++;
        }
        const isSilentAuto = !v.hasAttribute('controls') && (v.muted || v.hasAttribute('muted')) && (v.autoplay || v.hasAttribute('autoplay'));
        if (isSilentAuto && rect.width > 0 && rect.width < 640) return true; return false;
    };
    const getDeviceScale = (containerH, isPreview, isNativeFull = false) => {
        if (isPreview) return 0.5; let logicalW = GM_getValue('gt_logical_w', 0); let innerW = window.innerWidth, screenW = Math.min(window.screen.width, window.screen.height);
        if ('ontouchstart' in window || navigator.maxTouchPoints > 0) { if (logicalW === 0 || Math.abs(logicalW - screenW) > 50) { if (screenW < 600) { logicalW = screenW; GM_setValue('gt_logical_w', logicalW); } else if (logicalW === 0) logicalW = 400; } }
        let scale = 1.0; const isMobileHW = logicalW > 0 && logicalW < 600;
        if (isMobileHW && innerW >= 800) { let fullScale = innerW / logicalW; if (containerH > 0 && !isNativeFull) { let maxAllowedScale = (containerH - 40) / 180; scale = Math.min(fullScale, Math.max(1.0, maxAllowedScale)); } else scale = fullScale; }
        return scale;
    };
    const applyFixedScale = (root, video, uiLayer, forceFixed = false) => {
        if (!uiLayer || !uiLayer.id) return;
        const containerH = (root ? root.clientHeight : 0) || video.clientHeight || window.innerHeight;
        const S = getDeviceScale(containerH, video.dataset.gtIsPreview === 'true', nativeVideoEl === video);
        let styleEl = uiLayer.querySelector('style');
        if (styleEl) {
            let newCss = getUICss(S, uiLayer.id, nativeVideoEl === video);
            if (forceFixed) newCss = newCss.replace('position: absolute !important; top: 0; left: 0; width: 100%; height: 100%;', 'position: fixed !important; top: 0; left: 0; width: 100vw; height: 100dvh;');
            styleEl.textContent = newCss;
        }
    };
    window.addEventListener('message', (e) => {
        if (e.data && e.data.type === 'gt_lock_orientation') { if (screen.orientation && screen.orientation.lock) screen.orientation.lock(e.data.dir).catch(()=>{}); } 
        else if (e.data && e.data.type === 'gt_unlock_orientation') { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } 
        else if (e.data && e.data.type === 'gt_margin_update') { if (e.data.save) setSiteMargin(e.data.val); document.documentElement.style.setProperty('--gt-margin-x', e.data.val + 'px', 'important'); } 
        else if (e.data && e.data.type === 'gt_xmode_update') {
            const mode = e.data.val, isFS = !!(document.fullscreenElement || document.webkitFullscreenElement || document.querySelector('.gt-fullscreen-active')), allow = (mode === 3) || (mode === 1 && !isFS) || (mode === 2 && isFS);
            document.documentElement.style.setProperty('--gt-touch-action', allow ? 'pan-y' : 'none', 'important');
            document.querySelectorAll('.gt-xmode-btn').forEach(btn => { const isFsXModeOn = (mode === 2 || mode === 3); btn.style.color = isFsXModeOn ? 'var(--gt-pb-color, #FF6699)' : '#ffffff'; });
        } 
        else if (e.data && e.data.type === 'gt_pb_update') {
            pbCssVars(document.documentElement, { color: e.data.color, color2: e.data.color2, grad: e.data.grad, height: e.data.height });
            document.documentElement.style.setProperty('--gt-pb-opacity', e.data.opacity, 'important'); document.documentElement.style.setProperty('--gt-pb-display-w', e.data.win ? 'block' : 'none', 'important'); document.documentElement.style.setProperty('--gt-pb-display-f', e.data.fs ? 'block' : 'none', 'important');
            document.querySelectorAll('.gt-mini-progress').forEach(b => { b.classList.toggle('gt-pos-top', e.data.pos === 'top'); });
        } 
        else if (e.data && e.data.type === 'gt_ambient_update') { document.querySelectorAll('video').forEach(v => { if (!v.paused && v.gtAmbientLoop == null && v.dispatchEvent) v.dispatchEvent(new Event('play')); }); } 
        else if (e.data && e.data.type === 'gt_col_update') { document.querySelectorAll('video').forEach(v => { if (v.gtUI && v.gtRoot) updateUIState(v.gtRoot, v); }); }
        else if (e.data && e.data.type === 'gt_force_show_ui') {
            if (e.data.show) {
                let maxArea = 0, targetEl = null;
                document.querySelectorAll('video').forEach(v => { if (v.offsetWidth > 0 && v.offsetHeight > 0) { const area = v.offsetWidth * v.offsetHeight; if (area > maxArea) { maxArea = area; targetEl = v.gtUI; } } });
                document.querySelectorAll('.gt-ui-layer').forEach(el => { if (el === targetEl) el.classList.add('gt-force-show'); else el.classList.remove('gt-force-show'); });
            } else document.querySelectorAll('.gt-ui-layer').forEach(el => el.classList.remove('gt-force-show'));
        }
    });
    const findUp = (el, selector) => { while (el && el !== document.body && el !== document.documentElement) { if (el.matches && el.matches(selector)) return el; el = el.parentNode || el.host; } return null; };
    const isExcludedZone = (e) => { const path = (typeof e.composedPath === 'function') ? e.composedPath() : []; if (path.length > 0) { for (let el of path) { if (el.matches && el.matches(IGNORE_TOUCH_SELECTORS)) return true; } return false; } return !!findUp(e.target, IGNORE_TOUCH_SELECTORS); };
    const getValidPlayerRoot = (video) => {
        let current = video.parentNode || (video.getRootNode && video.getRootNode().host) || video;
        let bestMatch = null, fallbackMatch = null, depth = 0;
        while (current && current !== document.body && current !== document.documentElement && depth < 15) {
            if (current.getBoundingClientRect) {
                const rect = current.getBoundingClientRect();
                if (rect.width > 50 && rect.height > 50) {
                    if (!fallbackMatch) fallbackMatch = current;
                    if (current.matches && current.matches(VIP_SELECTORS)) bestMatch = current; 
                    if (!bestMatch && current.querySelector && current.querySelector('.buttons-bar, .vjs-control-bar, .plyr__controls, .dplayer-controller, .art-controls, .bpx-player-control-wrap, .xgplayer-controls, .controls_vod')) bestMatch = current;
                }
            }
            current = current.parentNode || current.host; depth++;
        }
        const root = bestMatch || fallbackMatch || video.parentNode || video;
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
        if (fsEl && fsEl !== document.body && fsEl !== document.documentElement) { if (fsEl.contains(video) || fsEl === video) return fsEl; }
        return root;
    };
    const isNakedForumVideo = (video) => {
        if (findUp(video, VIP_SELECTORS.replace(', iframe', ''))) return false;
        let p = video.parentNode; if (!p || p === document.body || p === document.documentElement) return true;
        const className = (p.className || '').toLowerCase(); if (/(bbs|thread|post|article|content|message|text)/.test(className)) return true;
        const pRect = p.getBoundingClientRect(), vRect = video.getBoundingClientRect();
        if (pRect.height - vRect.height > 50 || pRect.width - vRect.width > 50) return true; return false;
    };
    const findDeepVid = (root) => {
        if (!root) return null; let v = root.querySelector ? root.querySelector('video') : null; if (v) return v;
        let els = root.querySelectorAll ? root.querySelectorAll('*') : [];
        for (let el of els) { if (el.shadowRoot) { v = findDeepVid(el.shadowRoot); if (v) return v; } } return null;
    };
    const hijackFullscreenAPI = () => {
        const fsMethods = ['requestFullscreen', 'webkitRequestFullscreen', 'mozRequestFullScreen', 'msRequestFullscreen'];
        fsMethods.forEach(method => {
            if (Element.prototype[method]) {
                const originalMethod = Element.prototype[method];
                Element.prototype[method] = function(...args) {
                    let target = this, v = target.tagName === 'VIDEO' ? target : findDeepVid(target); if (!v) v = findDeepVid(document);
                    if (target.tagName === 'VIDEO' && target.parentNode && target.parentNode.classList && target.parentNode.classList.contains('gt-video-wrapper')) { target = target.parentNode; } 
                    else if (target.tagName === 'VIDEO' && v && v.gtRoot && target !== v.gtRoot) { target = v.gtRoot; } 
                    if (target.classList && (target.classList.contains('gt-video-wrapper') || target.tagName !== 'VIDEO')) { target.classList.add('gt-fullscreen-active'); }
                    if (v && v.gtRoot && target.tagName !== 'VIDEO' && v.gtUI) { if (v.gtUI.parentNode !== target) { target.appendChild(v.gtUI); v.gtRoot = target; } }
                    const promise = originalMethod.apply(target, args);
                    if (v && screen.orientation && screen.orientation.lock) {
                        const dir = (v.videoWidth === 0 || v.videoWidth >= v.videoHeight) ? 'landscape' : 'portrait';
                        screen.orientation.lock(dir).catch(()=>{ try { window.top.postMessage({ type: 'gt_lock_orientation', dir: dir }, '*'); } catch(err){} });
                    }
                    return promise;
                };
            }
        });
    };
    hijackFullscreenAPI();
    // 引擎：悬浮窗动态排版与节点跨界回收
    const updateFloatBarPos = (video) => {
        if (!video || !video.gtFloatBar) return;
        const bar = video.gtFloatBar;
        const activeFloatKeys = getActiveFloatIcons();
        const isFS = !!getFS() || (video.gtRoot && video.gtRoot.classList.contains('gt-fullscreen-active'));
        
        if (isFS || activeFloatKeys.length === 0) {
            bar.style.display = 'none';
            return;
        }
        // 【修复2b】：参照物改为视频外部包裹容器，防止视频 transform 形变时导致胶囊错位乱跑
        const baseEl = (video.gtRoot && video.gtRoot !== document.body && video.gtRoot !== document.documentElement) ? video.gtRoot : video.parentNode || video;
        const rect = baseEl.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
            bar.style.display = 'none'; return;
        }
        bar.style.display = 'flex';
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        const barHeight = 34; // 优化胶囊高度占位计算
        const gap = 10; // 与视频的呼吸距
        
        let top = 0;
        if (spaceBelow >= (barHeight + gap)) {
            top = rect.bottom + gap; 
        } else if (spaceAbove >= (barHeight + gap)) {
            top = rect.top - barHeight - gap; 
        } else {
            top = rect.bottom - barHeight - gap; 
        }
        let rightEdge = Math.min(rect.right, window.innerWidth);
        let rightDist = window.innerWidth - rightEdge;
        rightDist = Math.max(0, rightDist) + gap;
        bar.style.top = `${top}px`;
        bar.style.right = `${rightDist}px`;
    };
    let isTrackingLayout = false;
    const syncAllFloatBars = () => {
        if (isTrackingLayout) return;
        isTrackingLayout = true;
        requestAnimationFrame(() => {
            document.querySelectorAll('video').forEach(v => {
                if (v.gtFloatBar && v.gtUI && v.gtUI.classList.contains('gt-ui-visible')) {
                    updateFloatBarPos(v);
                }
            });
            isTrackingLayout = false;
        });
    };
    window.addEventListener('scroll', syncAllFloatBars, { passive: true });
    window.addEventListener('resize', syncAllFloatBars, { passive: true });
    const forceSyncFullscreenUI = () => {
        const sync = () => {
            const fsEl = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
            if (!fsEl) { document.querySelectorAll('.gt-fullscreen-active').forEach(el => el.classList.remove('gt-fullscreen-active')); } else { fsEl.classList.add('gt-fullscreen-active'); }
            document.querySelectorAll('video').forEach(v => {
                if (v.gtUI && v.gtRoot) {
                    const trueRoot = getValidPlayerRoot(v);
                    if (v.gtUI.parentNode !== trueRoot) { trueRoot.appendChild(v.gtUI); v.gtRoot = trueRoot; }
                    if (typeof applyFixedScale === 'function') applyFixedScale(trueRoot, v, v.gtUI, nativeVideoEl === v);
                    updateUIState(trueRoot, v); 
                }
            });
            applyXModeCss();
            syncAllFloatBars();
        };
        setTimeout(sync, 150);
        setTimeout(sync, 600); 
    };
    
    document.addEventListener('fullscreenchange', forceSyncFullscreenUI); document.addEventListener('webkitfullscreenchange', forceSyncFullscreenUI); document.addEventListener('mozfullscreenchange', forceSyncFullscreenUI); document.addEventListener('MSFullscreenChange', forceSyncFullscreenUI); window.addEventListener('orientationchange', forceSyncFullscreenUI);
    // 离开页面 / 切后台时强制保存所有视频进度
    const flushAllProgress = () => {
        document.querySelectorAll('video').forEach(v => {
            if (v && v.currentTime > 2 && !v.ended && v.dataset.gtIsPreview !== 'true') {
                try { saveProgress(v); } catch (e) {}
            }
        });
    };
    window.addEventListener('pagehide', flushAllProgress);
    window.addEventListener('beforeunload', flushAllProgress);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') flushAllProgress();
    });
    const toggleNativeFullscreen = (container, video) => {
        const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement) || container.classList.contains('gt-fullscreen-active');
        const fsBtn = container.querySelector(FS_BTN_SELECTORS);
        isSimulatingFS = true;
        if (isFS) {
            if (fsBtn) { try { fsBtn.click(); } catch(e){} }
            if (document.exitFullscreen) document.exitFullscreen().catch(()=>{}); else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
            container.classList.remove('gt-fullscreen-active');
            if (screen.orientation?.unlock) { screen.orientation.unlock(); try { window.top.postMessage({ type: 'gt_unlock_orientation' }, '*'); } catch(e){} }
        } else {
            const forceLockLandscape = () => {
                let dir = 'landscape'; if (video && video.videoWidth > 0 && video.videoHeight > 0) dir = (video.videoWidth < video.videoHeight) ? 'portrait' : 'landscape';
                if (screen.orientation?.lock) { screen.orientation.lock(dir).catch(()=>{ try { window.top.postMessage({ type: 'gt_lock_orientation', dir: dir }, '*'); } catch(err){} }); } 
                else { try { window.top.postMessage({ type: 'gt_lock_orientation', dir: dir }, '*'); } catch(err){} }
            };
            container.classList.add('gt-fullscreen-active');
            if (fsBtn) { try { fsBtn.click(); } catch(e){} }
            const reqFs = container.requestFullscreen || container.webkitRequestFullscreen || container.mozRequestFullScreen;
            if (reqFs) { const p = reqFs.call(container); if (p && p.then) { p.then(() => setTimeout(forceLockLandscape, 150)).catch(()=>{ if (video.webkitEnterFullscreen) video.webkitEnterFullscreen(); setTimeout(forceLockLandscape, 150); }); } else { setTimeout(forceLockLandscape, 150); } } 
            else if (video.webkitEnterFullscreen) { video.webkitEnterFullscreen(); setTimeout(forceLockLandscape, 150); }
        }
        setTimeout(() => { isSimulatingFS = false; }, 100);
    };
    const tipHostMobile = () => {
        try {
            const fs = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
            if (fs) {
                if (fs.nodeName && fs.nodeName.toUpperCase() === 'VIDEO') {
                    const p = fs.parentElement;
                    if (p && p !== document.body && p !== document.documentElement) return p;
                    return document.documentElement || document.body;
                }
                return fs;
            }
            if (targetP && targetP.classList && targetP.classList.contains('gt-fullscreen-active')) return targetP;
        } catch (e) {}
        return document.body || document.documentElement;
    };
    const showMsg = (txt, video = null, duration = 800) => {
        let uiLayer = (video && video.gtUI) ? video.gtUI : (targetV ? targetV.gtUI : null);
        let t;
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
        const isFS = !!fsEl || (targetP && targetP.classList && targetP.classList.contains('gt-fullscreen-active'));
        // 全屏时优先把 toast 放进全屏树；uiLayer 若已在全屏根内则继续用它
        let useLayer = uiLayer;
        try {
            if (isFS && uiLayer && fsEl && !fsEl.contains(uiLayer) && fsEl !== uiLayer) useLayer = null;
        } catch (e) { useLayer = uiLayer; }
        if (useLayer) {
            t = useLayer.querySelector('.gt-toast');
            if (!t) { t = document.createElement('div'); t.className = 'gt-toast'; useLayer.appendChild(t); }
            t.style.position = 'absolute';
            t.style.zIndex = '2147483647';
        } else {
            t = document.getElementById('gt-toast-global');
            if (!t) { t = document.createElement('div'); t.id = 'gt-toast-global'; t.className = 'gt-toast'; }
            const host = tipHostMobile();
            try { if (t.parentNode !== host) host.appendChild(t); } catch (e) { try { document.documentElement.appendChild(t); } catch (e2) {} }
            t.style.position = 'fixed';
            t.style.left = '50%';
            t.style.top = '18%';
            t.style.transform = 'translateX(-50%)';
            t.style.zIndex = '2147483647';
            t.style.pointerEvents = 'none';
            const baseS = getDeviceScale(window.innerHeight, false), TS = baseS > 1.0 ? baseS * 0.75 : baseS, FS = baseS > 1.0 ? baseS * 0.5 : 1.0;
            const activeS = isFS ? FS : TS;
            t.style.padding = (4 * activeS) + 'px ' + (10 * activeS) + 'px';
            t.style.borderRadius = (4 * activeS) + 'px';
            t.style.fontSize = (14 * activeS) + 'px';
            t.style.textShadow = '0 0 ' + (2 * activeS) + 'px #000';
        }
        t.innerText = txt;
        t.classList.add('show');
        if (t.gtTimer) clearTimeout(t.gtTimer);
        t.gtTimer = setTimeout(() => t.classList.remove('show'), duration);
    };
    const applyTogglePos = (btn, side, cw, ch) => {
        const host = getTopHost();
        const posMap = GM_getValue('gt_btn_pos_sites', {});
        const sPos = posMap[host] && posMap[host][side];
        
        let pXorR = side === 'l' ? 0.01 : 0.01; 
        let py = 0.2;
        if (sPos) { 
            pXorR = sPos[0]; 
            if (side === 'r' && pXorR > 0.5) pXorR = 1.0 - pXorR; 
            py = sPos[1]; 
        }
        
        const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement || document.querySelector('.gt-fullscreen-active'));
        const S = getDeviceScale(ch, false, false);
        const bHeight = isFS ? 38 * (S > 1.0 ? S * 0.5 : 1.0) : 26 * (S > 1.0 ? S * 0.75 : S);
        const tglWidth = Math.max(bHeight, btn.getBoundingClientRect().width); 
        
        const edgeGapX = isFS ? 35 : 4;
        const edgeGapY = isFS ? 5 : 4;
        
        pXorR = Math.max(0, Math.min(pXorR, (cw - tglWidth - edgeGapX) / cw));
        py = Math.max(0, Math.min(py, (ch - bHeight - edgeGapY) / ch));
        
        let currentY = py * ch;
        const minY = edgeGapY;
        const maxY = ch - bHeight - edgeGapY;
        currentY = Math.max(minY, Math.min(maxY, currentY));
        let currentX = 0;
        let currentRight = 0;
        
        if (side === 'l') {
            currentX = pXorR * cw;
            const minX = edgeGapX;
            const maxX = cw / 2 - tglWidth;
            currentX = Math.max(minX, Math.min(maxX, currentX));
            btn.style.setProperty('left', `${currentX}px`, 'important');
            btn.style.setProperty('right', 'auto', 'important');
        } else {
            currentRight = pXorR * cw;
            const minR = edgeGapX;
            const maxR = cw / 2 - tglWidth;
            currentRight = Math.max(minR, Math.min(maxR, currentRight));
            btn.style.setProperty('right', `${currentRight}px`, 'important');
            btn.style.setProperty('left', 'auto', 'important');
        }
        
        btn.style.setProperty('top', `${currentY}px`, 'important');
        btn.style.setProperty('margin', '0', 'important');
    };
    const openSeriesTimeEditor = (video, field) => {
        try {
            const old = document.getElementById('gt-series-edit-pop');
            if (old) old.remove();
        } catch (_) {}
        const conf = getSeriesSkip() || {};
        const curSec = Math.max(0, Math.floor(Number(conf[field]) || 0));
        const h0 = Math.floor(curSec / 3600), m0 = Math.floor((curSec % 3600) / 60), s0 = curSec % 60;
        const title = field === 'intro' ? (i18n.timeIntro || '片头结束') : (i18n.timeOutro || '片尾开始');
        const pop = document.createElement('div');
        pop.id = 'gt-series-edit-pop';
        pop.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);padding:16px;box-sizing:border-box;';
        const box = document.createElement('div');
        box.style.cssText = 'width:min(320px,92vw);background:rgba(18,18,20,.96);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:14px 14px 12px;color:#f8fafc;font:14px/1.4 system-ui;box-shadow:0 12px 40px rgba(0,0,0,.5);';
        const inpCss = 'flex:1;min-width:0;box-sizing:border-box;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.22);color:#f8fafc;-webkit-text-fill-color:#f8fafc;padding:10px 6px;border-radius:8px;font-size:16px;outline:none;text-align:center;';
        const html =
            '<div style="font-weight:700;margin-bottom:10px;">' + title + '</div>' +
            '<div style="display:flex;gap:6px;align-items:center;margin-bottom:12px;">' +
            '<input type="number" data-h min="0" max="99" step="1" inputmode="numeric" style="' + inpCss + '" value="' + h0 + '">' +
            '<span style="opacity:.7;">' + (i18n.timeH || '时') + '</span>' +
            '<input type="number" data-m min="0" max="999" step="1" inputmode="numeric" style="' + inpCss + '" value="' + m0 + '">' +
            '<span style="opacity:.7;">' + (i18n.timeM || '分') + '</span>' +
            '<input type="number" data-s min="0" max="999" step="1" inputmode="numeric" style="' + inpCss + '" value="' + s0 + '">' +
            '<span style="opacity:.7;">' + (i18n.timeS || '秒') + '</span></div>' +
            '<div style="display:flex;gap:8px;">' +
            '<button type="button" data-act="clear" style="flex:1;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font-weight:600;-webkit-tap-highlight-color:transparent;">' + (i18n.seriesDel || '清除') + '</button>' +
            '<button type="button" data-act="save" style="flex:1.4;padding:10px;border-radius:10px;border:0;background:rgba(59,130,246,.85);color:#fff;font-weight:700;-webkit-tap-highlight-color:transparent;">' + (i18n.timeSave || '保存') + '</button>' +
            '<button type="button" data-act="close" style="flex:0.8;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font-weight:600;-webkit-tap-highlight-color:transparent;">✕</button>' +
            '</div>';
        try { box.innerHTML = TT(html); } catch (_) { box.innerHTML = html; }
        pop.appendChild(box);
        (document.body || document.documentElement).appendChild(pop);

        // 只挡文档级手势冒泡：不要在捕获阶段拦 box 内部，否则按钮收不到 click
        const guard = (e) => {
            try {
                if (e.target === pop) return; // 点遮罩留给关闭
                e.stopPropagation();
            } catch (_) {}
        };
        ['touchstart', 'touchmove', 'mousedown', 'pointerdown', 'click'].forEach((evt) => {
            pop.addEventListener(evt, guard, false); // bubble only
        });

        const close = () => { try { pop.remove(); } catch (_) {} };
        pop.addEventListener('click', (e) => {
            if (e.target === pop) { try { e.preventDefault(); e.stopPropagation(); } catch (_) {} close(); }
        });

        const readSec = () => {
            const hEl = box.querySelector('[data-h]');
            const mEl = box.querySelector('[data-m]');
            const sEl = box.querySelector('[data-s]');
            let h = Number(hEl && hEl.value);
            let m = Number(mEl && mEl.value);
            let s = Number(sEl && sEl.value);
            if (![h, m, s].every((n) => isFinite(n) && n >= 0)) return NaN;
            // 分/秒超量自动进位（例如 220 分 → 3 时 40 分）
            let total = Math.floor(h) * 3600 + Math.floor(m) * 60 + Math.floor(s);
            if (total < 0) total = 0;
            return total;
        };
        const normalizeInputs = () => {
            const total = readSec();
            if (isNaN(total)) return;
            const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
            const hEl = box.querySelector('[data-h]');
            const mEl = box.querySelector('[data-m]');
            const sEl = box.querySelector('[data-s]');
            if (hEl) hEl.value = String(h);
            if (mEl) mEl.value = String(m);
            if (sEl) sEl.value = String(s);
        };

        const bindAct = (act, fn) => {
            const el = box.querySelector('[data-act="' + act + '"]');
            if (!el) return;
            const run = (e) => {
                try { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); } catch (_) {}
                fn(e);
            };
            // 同时绑 click / touchend，并防双触发
            let last = 0;
            const wrapped = (e) => {
                const now = Date.now();
                if (now - last < 400) return;
                last = now;
                run(e);
            };
            el.addEventListener('click', wrapped);
            el.addEventListener('touchend', wrapped, { passive: false });
        };

        bindAct('close', () => close());
        bindAct('clear', () => {
            const key = getSeriesKey();
            if (key) clearSeriesSkipField(key, field);
            try { showMsg(i18n.timeCleared || i18n.seriesCleared, video); } catch (_) {}
            try { refreshInfoChips(video); } catch (_) {}
            close();
        });
        bindAct('save', () => {
            const sec = readSec();
            if (isNaN(sec)) { try { showMsg(i18n.timeBad, video); } catch (_) {} return; }
            normalizeInputs();
            if (sec <= 0) {
                const key = getSeriesKey();
                if (key) clearSeriesSkipField(key, field);
                try { showMsg(i18n.timeCleared || i18n.seriesCleared, video); } catch (_) {}
            } else if (!setSeriesSkip(field, sec)) {
                try { showMsg(i18n.noSeries, video); } catch (_) {}
                return;
            } else {
                try { showMsg((i18n.timeOk || '已保存') + ' ' + formatTime(sec), video); } catch (_) {}
            }
            try { refreshInfoChips(video); } catch (_) {}
            close();
        });

        // 输入框内事件不要冒到页面手势
        box.querySelectorAll('input').forEach((inp) => {
            ['touchstart', 'touchend', 'mousedown', 'mouseup', 'click', 'pointerdown', 'keydown', 'input'].forEach((evt) => {
                inp.addEventListener(evt, (e) => { try { e.stopPropagation(); } catch (_) {} });
            });
        });
        try { setTimeout(() => { const el = box.querySelector('[data-m]'); if (el) { el.focus(); try { el.select(); } catch (_) {} } }, 80); } catch (_) {}
    };
    const refreshInfoChips = (v) => {
        if (!v || !v.gtUI) return;
        const infoCol = v.gtUI.querySelector('.gt-info-col');
        if (!infoCol) return;
        let sk = {};
        try { sk = getSeriesSkip() || {}; } catch (_) { sk = {}; }
        const fmt = (k) => {
            if (k === 'minimal') return TT('<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke-width="2" stroke="currentColor"></path></svg>');
            if (k === 'speed') return TT('<span>' + (v.playbackRate || 1).toFixed(1) + 'x</span>');
            if (k === 'remain') return TT('<span>-' + formatTime(Math.max(0, (v.duration || 0) - (v.currentTime || 0))) + '</span>');
            if (k === 'progress') return TT('<span>' + formatTime(v.currentTime || 0) + ' / ' + formatTime(v.duration || 0) + '</span>');
            if (k === 'clock') { const d = new Date(); return TT('<span>' + d.getHours().toString().padStart(2,'0') + ':' + d.getMinutes().toString().padStart(2,'0') + '</span>'); }
            if (k === 'intro') {
                const t = Number(sk.intro) || 0;
                return TT('<span>' + (i18n.lblIntro || '片头') + ' ' + (t > 0 ? formatTime(t) : '--:--') + '</span>');
            }
            if (k === 'outro') {
                const t = Number(sk.outro) || 0;
                return TT('<span>' + (i18n.lblOutro || '片尾') + ' ' + (t > 0 ? formatTime(t) : '--:--') + '</span>');
            }
            return '';
        };
        INFO_LIST.forEach(k => {
            const chip = infoCol.querySelector('[data-info="' + k + '"]');
            if (!chip) return;
            try { chip.innerHTML = fmt(k); } catch (_) { try { chip.innerHTML = TT(fmt(k)); } catch (e2) {} }
            if (k === 'intro' || k === 'outro') {
                chip.style.pointerEvents = 'auto';
                chip.style.cursor = 'pointer';
                chip.style.touchAction = 'manipulation';
                if (!chip.dataset.gtBound) {
                    chip.dataset.gtBound = '1';
                    const go = (e) => {
                        try { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); } catch (_) {}
                        openSeriesTimeEditor(v, k);
                    };
                    chip.addEventListener('click', go, true);
                    chip.addEventListener('touchend', go, { capture: true, passive: false });
                }
            }
        });
    };
    setInterval(() => {
        document.querySelectorAll('video').forEach(v => {
            if (v.gtUI && v.gtRoot) refreshInfoChips(v);
        });
    }, 1000);
    const makeToggleDraggable = (btn, side) => {
        let isDragging = false, dragHasMoved = false, startX, startY, initLeft, initTop;
        const inRow = () => !!(btn.parentNode && btn.parentNode.classList && btn.parentNode.classList.contains('gt-action-row'));
        btn.addEventListener('touchstart', e => {
            if (inRow()) {
                e.stopPropagation(); e.stopImmediatePropagation();
                isDragging = false; dragHasMoved = false;
                btn.__gtSkipTap = true;
                const v0 = targetV || findDeepVid(document);
                if (v0 && v0.gtState) {
                    v0.gtState['exp' + side.toUpperCase()] = !v0.gtState['exp' + side.toUpperCase()];
                    const icon0 = btn.querySelector('svg') || btn.querySelector('span');
                    if (icon0) { icon0.classList.remove('gt-pop-anim'); void icon0.offsetWidth; icon0.classList.add('gt-pop-anim'); }
                    updateUIState(v0.gtRoot, v0); wakeUpUI(v0.gtRoot, v0);
                }
                return;
            }
            e.stopPropagation(); e.stopImmediatePropagation();
            isDragging = false; dragHasMoved = false; startX = e.touches[0].clientX; startY = e.touches[0].clientY;
            initLeft = btn.offsetLeft; initTop = btn.offsetTop;
        }, {passive: false, capture: true});
        btn.addEventListener('touchmove', e => {
            e.stopPropagation(); e.stopImmediatePropagation();
            if (inRow()) return;
            if (e.touches.length > 1) return;
            const dx = e.touches[0].clientX - startX, dy = e.touches[0].clientY - startY;
            if (Math.abs(dx) > 5 || Math.abs(dy) > 5) { isDragging = true; dragHasMoved = true; }
            if (isDragging) { e.preventDefault(); btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`; }
        }, {passive: false, capture: true});
        btn.addEventListener('touchend', e => {
            e.stopPropagation(); e.stopImmediatePropagation();
            if (btn.__gtSkipTap) { btn.__gtSkipTap = false; try { e.preventDefault(); } catch (err) {} return; }
            if (isDragging && dragHasMoved) {
                e.preventDefault(); 
                const dx = e.changedTouches[0].clientX - startX, dy = e.changedTouches[0].clientY - startY;
                const uiRect = btn.parentNode.getBoundingClientRect(), bRect = btn.getBoundingClientRect();
                
                const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement || document.querySelector('.gt-fullscreen-active'));
                const edgeGapX = isFS ? 35 : 4;
                const edgeGapY = isFS ? 5 : 4;
                
                let finalX = initLeft + dx, finalY = initTop + dy;
                const minX = side === 'l' ? edgeGapX : uiRect.width / 2;
                const maxX = side === 'l' ? uiRect.width / 2 - bRect.width : uiRect.width - bRect.width - edgeGapX;
                const minY = edgeGapY, maxY = uiRect.height - bRect.height - edgeGapY;
                
                finalX = Math.max(minX, Math.min(maxX, finalX)); finalY = Math.max(minY, Math.min(maxY, finalY));
                
                let posMap = GM_getValue('gt_btn_pos_sites', {}); if (!posMap[getTopHost()]) posMap[getTopHost()] = {};
                let pVal = side === 'l' ? (finalX / uiRect.width) : ((uiRect.width - finalX - bRect.width) / uiRect.width);
                posMap[getTopHost()][side] = [pVal, finalY / uiRect.height];
                GM_setValue('gt_btn_pos_sites', posMap);
                
                btn.style.transform = 'none'; 
                applyTogglePos(btn, side, uiRect.width, uiRect.height);
                setTimeout(() => { isDragging = false; dragHasMoved = false; }, 50);
            } else {
                e.preventDefault(); 
                const v = targetV || findDeepVid(document);
                if (v && v.gtState) {
                    v.gtState['exp' + side.toUpperCase()] = !v.gtState['exp' + side.toUpperCase()];
                    const icon = btn.querySelector('svg') || btn.querySelector('span');
                    if (icon) { icon.classList.remove('gt-pop-anim'); void icon.offsetWidth; icon.classList.add('gt-pop-anim'); }
                    updateUIState(v.gtRoot, v); wakeUpUI(v.gtRoot, v);
                }
                isDragging = false; dragHasMoved = false;
            }
        }, {passive: false, capture: true});
        ['mousedown', 'mouseup', 'pointerdown', 'pointerup', 'contextmenu', 'dblclick'].forEach(evt => {
            btn.addEventListener(evt, e => { e.stopPropagation(); e.stopImmediatePropagation(); }, { capture: true, passive: false });
        });
        btn.addEventListener('click', e => {
            e.stopPropagation(); e.stopImmediatePropagation();
            if (isDragging || dragHasMoved) { e.preventDefault(); return; }
            e.preventDefault(); 
            const v = targetV || findDeepVid(document);
            if (v && v.gtState) {
                v.gtState['exp' + side.toUpperCase()] = !v.gtState['exp' + side.toUpperCase()];
                const icon = btn.querySelector('svg') || btn.querySelector('span');
                if (icon) { icon.classList.remove('gt-pop-anim'); void icon.offsetWidth; icon.classList.add('gt-pop-anim'); }
                updateUIState(v.gtRoot, v); wakeUpUI(v.gtRoot, v);
            }
        }, {capture: true});
    };
    MP.reg(() => i18n.menuCopy, () => {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || document.querySelector('.gt-fullscreen-active');
        if (window.top !== window && !fsEl) return;
        if (window.top === window && fsEl && fsEl.tagName === 'IFRAME') return;
        if (sniffedUrl) { GM_setClipboard(sniffedUrl); showMsg(i18n.copySniffed); return; }
        let v = targetV || findDeepVid(document);
        if (!v) { showMsg(i18n.noVideo); return; }
        let src = v.src; if (!src || src.startsWith('blob:')) { const s = v.querySelector('source'); if (s && s.src) src = s.src; }
        if (src && !src.startsWith('blob:')) { GM_setClipboard(src); showMsg(i18n.copyVid); } else { GM_setClipboard(window.location.href); showMsg(i18n.copyWeb); }
    });
    const toggleAdBlockStyles = (enable) => {
        let styleEl = document.getElementById('gt-adblock-style');
        if (enable) {
            if (!styleEl) {
                styleEl = document.createElement('style');
                styleEl.id = 'gt-adblock-style';
                styleEl.textContent = `
                    /* 第一梯队：具有极高特异性的专用播放器广告类名（全局安全） */
                    .hl-player-notice, .MacPlayer-notice, 
                    .myui-player__box .tips, .tips.close-box,
                    .dplayer-pause-ad, .dplayer-notice, .dplayer-ad, 
                    .artplayer-plugin-ads, .art-ad, .art-notice, 
                    .xgplayer-prompt, .xgplayer-tips, .xgplayer-error,
                    .mui-player-notice, .prism-notice { 
                        opacity: 0 !important; pointer-events: none !important; position: absolute !important; z-index: -2147483648 !important; 
                    }
                    /* 第二梯队：泛用型易误杀的广告属性，严格限制在视频容器作用域内 */
                    .gt-player-root .play-ad, .gt-player-root .pause-ad, .gt-player-root .player-ad, .gt-player-root .ad-box, .gt-player-root .ad-mask, 
                    .gt-player-root .pause-html, .gt-player-root #pause-html, 
                    .gt-player-root [class*="pause-html"], .gt-player-root [id*="pause-html"], 
                    .gt-player-root [class*="pause-ad"], .gt-player-root [id*="pause-ad"], 
                    .gt-player-root [class*="play-ad"], .gt-player-root [id*="play-ad"], 
                    .gt-player-root [class*="ad_box"], .gt-player-root [id*="ad_box"], 
                    .gt-player-root [class*="ad-wrap"], .gt-player-root [id*="ad-wrap"], 
                    .gt-player-root [class*="player_ad"], .gt-player-root [id*="player_ad"], 
                    .gt-player-root [class*="player-notice"], .gt-player-root [id*="player-notice"],
                    .gt-player-root [class*="player_notice"], .gt-player-root [id*="player_notice"],
                    .gt-player-root [class*="video-notice"], .gt-player-root [class*="video_notice"],
                    .gt-player-root [class*="video-tips"], .gt-player-root [class*="player-tips"],
                    .gt-player-root [id*="player_pause"], .gt-player-root [class*="player_pause"], 
                    .gt-player-root [title*="关闭广告"], .gt-player-root [title*="广告"], 
                    .gt-player-root a[href*="mms0.baidu.com"], .gt-player-root img[src*="mms0.baidu.com"] { 
                        opacity: 0 !important; pointer-events: none !important; position: absolute !important; z-index: -2147483648 !important; 
                    }
                `;
                const injectSafe = () => {
                    if (document.head) document.head.appendChild(styleEl);
                    else if (document.documentElement) document.documentElement.appendChild(styleEl);
                    else setTimeout(injectSafe, 10);
                };
                injectSafe();
            }
        } else {
            if (styleEl) styleEl.remove();
        }
    };
    let hasInjectedAdblock = false;
    // 切语言重建面板时保留未保存的草稿与当前页签
    let gtKeepDraft = null;
    let gtKeepView = 'main';
    const openSettingsPanel = () => {
        if (document.getElementById('gt-settings-overlay')) return;
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || document.querySelector('.gt-fullscreen-active');
        if (window.top !== window && !fsEl) return; 
        if (window.top === window && fsEl && fsEl.tagName === 'IFRAME') return; 
        const host = getTopHost();
        const pbSites = GM_getValue('gt_pb_sites', {});
        const isPbSpec = !!pbSites[host];
        let pbHistory = GM_getValue('gt_pb_history', []);
        
        const defaultGes = { dblSeek: true, dblFs: true, long: true, swpSeek: true, swpVol: true, swpBri: true, pinch: true };
        const gGes = GM_getValue('gt_gestures_global', defaultGes);
        const sGesMap = GM_getValue('gt_gestures_sites', {});
        const isGesSpec = !!sGesMap[host];
        const activeGes = isGesSpec ? sGesMap[host] : gGes;
        const originalState = {
            resume: GM_getValue('gt_resume_playback', true),
            adblock: GM_getValue('gt_block_ads', true),
            boost: GM_getValue('gt_vol_boost', false),
            ambient: getSiteAmbient(),
            buf: GM_getValue('gt_buffer_sec', 0),
            xmode: getSiteXMode(), 
            margin: getSiteMargin(),
            pbWin: GM_getValue('gt_pb_windowed', true),
            pbFs: GM_getValue('gt_pb_fullscreen', true),
            pbPos: GM_getValue('gt_pb_pos', 'bottom'),
            pbColor: isPbSpec ? pbSites[host].color : GM_getValue('gt_pb_color', CFG.progressBarColor),
            pbOpacity: isPbSpec ? pbSites[host].opacity : GM_getValue('gt_pb_opacity', 0.9),
            pbGrad: (isPbSpec && pbSites[host].grad !== undefined) ? pbSites[host].grad !== false : GM_getValue('gt_pb_grad', true) !== false,
            pbColor2: (isPbSpec && pbSites[host].color2) ? pbSites[host].color2 : GM_getValue('gt_pb_color2', PB_COLOR2_DEF),
            pbHeight: Number((isPbSpec && pbSites[host].height) ? pbSites[host].height : GM_getValue('gt_pb_height', PB_HEIGHT_DEF)) || PB_HEIGHT_DEF,
            pbSiteOnly: isPbSpec,
            gesSiteOnly: isGesSpec,
            ges: { ...activeGes },
            btnVis: readBtnVis(),
            infoVis: readInfoVis(),
            btnLayout: readNum('gt_btn_layout', 0),
            btnML: readNum('gt_btn_ml', 4),
            btnMR: readNum('gt_btn_mr', 4),
            btnMT: readNum('gt_btn_mt', 40),
            infoMR: readNum('gt_info_mr', 10),
            infoMT: readNum('gt_info_mt', 10)
        };
        const sFloatMap = GM_getValue('gt_float_sites', {});
        const isFloatSpec = !!sFloatMap[host];
        originalState.floatSiteOnly = isFloatSpec;
        originalState.floatIcons = [...getActiveFloatIcons()];
        let draftState = { ...originalState };
        draftState.ges = { ...originalState.ges };
        draftState.btnVis = { ...originalState.btnVis };
        draftState.infoVis = { ...originalState.infoVis };
        draftState.floatIcons = [...originalState.floatIcons];
        if (gtKeepDraft) { draftState = gtKeepDraft; gtKeepDraft = null; }
        const overlay = document.createElement('div');
        overlay.id = 'gt-settings-overlay';
        overlay.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147483647;background:rgba(0,0,0,0.1);display:flex;align-items:center;justify-content:center;';
        const style = document.createElement('style');
        style.textContent = `
            .gt-panel { background: rgba(18,18,20,0.94); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); color: #f5f5f5; width: 90%; max-width: 360px; border-radius: 16px; font-family: system-ui, sans-serif; box-shadow: 0 12px 40px rgba(0,0,0,0.55); border: 1px solid rgba(255,255,255,0.18); display: flex; flex-direction: column; overflow: hidden; height: 78vh; max-height: 550px; min-height: 350px; }
            .gt-view-container { display: flex; width: 400%; transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); flex: 1; min-height: 0; }
            .gt-view { width: 25%; flex-shrink: 0; display: flex; flex-direction: column; height: 100%; min-height: 0; }
            .gt-panel.show-pb .gt-view-container { transform: translateX(-25%); }
            .gt-panel.show-ges .gt-view-container { transform: translateX(-50%); }
            .gt-panel.show-float .gt-view-container { transform: translateX(-75%); }
            .gt-head-row { display: flex; align-items: center; gap: 6px; padding: 10px 12px 2px; flex-shrink: 0; touch-action: none; }
            .gt-tabs { display: flex; gap: 6px; flex: 1; min-width: 0; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; touch-action: pan-x; }
            .gt-tabs::-webkit-scrollbar { display: none; }
            .gt-tab { flex: none; padding: 7px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.06); color: #cbd5e1; font-size: 13px; font-weight: 600; cursor: pointer; -webkit-tap-highlight-color: transparent; white-space: nowrap; }
            .gt-tab.is-active { background: rgba(59,130,246,.25); border-color: rgba(59,130,246,.65); color: #93c5fd; }
            .gt-langbox { flex: none; display: flex; gap: 2px; padding: 2px; border-radius: 10px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); }
            .gt-lang { border: 0; background: transparent; color: #cbd5e1; font-size: 12px; font-weight: 700; padding: 4px 7px; border-radius: 7px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
            .gt-lang.is-on { background: rgba(59,130,246,.5); color: #fff; }
            .gt-fold { flex: none; width: 34px; height: 34px; padding: 0; border-radius: 10px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.06); color: #cbd5e1; font-size: 17px; line-height: 1; cursor: pointer; display: flex; align-items: center; justify-content: center; -webkit-tap-highlight-color: transparent; }
            .gt-close-x { flex: none; width: 34px; height: 34px; padding: 0; border-radius: 10px; border: 1px solid rgba(255,80,80,.45); background: rgba(220,38,38,.28); color: #fecaca; font-size: 16px; line-height: 1; cursor: pointer; display: flex; align-items: center; justify-content: center; -webkit-tap-highlight-color: transparent; }
            .gt-panel.is-collapsed { height: auto; min-height: 0; max-height: none; }
            .gt-panel.is-collapsed .gt-view-container { display: none; }
            .gt-view-header { padding: 20px 20px 10px; flex-shrink: 0; }
            .gt-panel-title { font-size: 18px; font-weight: 700; text-align: center; letter-spacing: 0.5px; margin: 0; }
            .gt-scroll-area { flex: 1; overflow-y: auto; padding: 0 20px; overscroll-behavior: contain; min-height: 0; -webkit-overflow-scrolling: touch; }
            .gt-panel input[type="text"], .gt-panel input[type="password"], .gt-panel input:not([type]), .gt-panel textarea, .gt-panel select, .gt-panel .gt-select {
                pointer-events: auto !important; -webkit-user-select: text !important; user-select: text !important;
                touch-action: manipulation !important;
                color: #f8fafc !important; caret-color: #f8fafc !important;
                background: rgba(0,0,0,0.55) !important; border: 1px solid rgba(255,255,255,0.22) !important;
                -webkit-text-fill-color: #f8fafc !important;
            }
            .gt-panel input::placeholder { color: rgba(226,232,240,0.55) !important; -webkit-text-fill-color: rgba(226,232,240,0.55) !important; opacity: 1 !important; }
            .gt-panel .gt-row, .gt-panel .gt-group-lbl, .gt-panel .gt-scroll-area { color: #f1f5f9 !important; }
            #ui-wl-list, #ui-wl-builtin, #ui-series-list { color: #e2e8f0 !important; }
            #ui-wl-fold { -webkit-tap-highlight-color: transparent; }
            .gt-scroll-area::-webkit-scrollbar { width: 4px; }
            .gt-scroll-area::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }
            .gt-footer { padding: 15px 20px; flex-shrink: 0; background: rgba(0,0,0,0.2); border-top: 1px solid rgba(255,255,255,0.05); }
            .gt-group { background: rgba(0,0,0,0.25); border-radius: 12px; padding: 10px 15px; margin-bottom: 16px; }
            .gt-group-lbl { font-size: 13px; color: var(--gt-pb-color, ${CFG.progressBarColor}); font-weight: 600; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px; transition: color 0.2s; }
            .gt-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; font-size: 15px; }
            .gt-row:last-child { margin-bottom: 0; }
            
            .gt-toggle { position: relative; display: inline-block; width: 44px; height: 24px; }
            .gt-toggle input { opacity: 0; width: 0; height: 0; }
            .gt-slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.2); transition: .3s; border-radius: 24px; }
            .gt-slider:before { position: absolute; content: ""; height: 20px; width: 20px; left: 2px; bottom: 2px; background-color: white; transition: .3s; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.3); }
            .gt-toggle input:checked + .gt-slider { background-color: var(--gt-pb-color, ${CFG.progressBarColor}); }
            .gt-toggle input:checked + .gt-slider:before { transform: translateX(20px); }
            .gt-toggle input:disabled + .gt-slider { opacity: 0.4; cursor: not-allowed; }
            .gt-select { background: rgba(255,255,255,0.1); color: #fff; border: none; padding: 4px 8px; border-radius: 6px; font-size: 14px; outline: none; }
            .gt-select option { background: #333; color: #fff; }
            .gt-range { -webkit-appearance: none; width: 100px; background: transparent; }
            .gt-range::-webkit-slider-runnable-track { width: 100%; height: 4px; background: rgba(255,255,255,0.2); border-radius: 4px; }
            .gt-range::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%; background: var(--gt-pb-color, ${CFG.progressBarColor}); margin-top: -6px; }
            .gt-btn { width: 100%; padding: 12px; border-radius: 10px; color: #fff; text-align: center; font-size: 16px; font-weight: 600; cursor: pointer; transition: opacity 0.2s; user-select: none; touch-action: manipulation; }
            .gt-btn-primary { background: linear-gradient(135deg, var(--gt-pb-color, ${CFG.progressBarColor}), #ff4081); box-shadow: 0 4px 15px rgba(255,102,153,0.3); }
            .gt-btn-nav { background: rgba(255,255,255,0.1); margin-bottom: 12px; display: flex; justify-content: space-between; padding: 12px 15px; }
            .gt-btn-secondary { background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.1); }
            .gt-btn:active { opacity: 0.8; }
            .gt-color-picker { -webkit-appearance: none; border: none; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; padding: 0; background: transparent; overflow: hidden; }
            .gt-color-picker::-webkit-color-swatch-wrapper { padding: 0; }
            .gt-color-picker::-webkit-color-swatch { border: 2px solid rgba(255,255,255,0.6); border-radius: 50%; }
            .gt-swatch-container { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 6px; }
            .gt-swatch { width: 26px; height: 26px; border-radius: 50%; cursor: pointer; transition: transform 0.2s; position: relative; box-shadow: 0 2px 4px rgba(0,0,0,0.3); }
            .gt-swatch:active { transform: scale(0.85); }
            .gt-swatch.active::after { content: ""; position: absolute; top: -3px; left: -3px; right: -3px; bottom: -3px; border: 2px solid #fff; border-radius: 50%; }
        `;
        const bufOptions = [0, 30, 60, 180, 300, 600, 900, 1800];
        const bufSelectHTML = bufOptions.map(v => `<option value="${v}" ${v === draftState.buf ? 'selected' : ''}>${v === 0 ? i18n.bufDefault : v + 's'}</option>`).join('');
        const xModeOptions = [0, 1, 2, 3];
        const xModeSelectHTML = xModeOptions.map(v => `<option value="${v}" ${v === draftState.xmode ? 'selected' : ''}>${i18n['xOpt' + v]}</option>`).join('');
        const btnVisHTML = BTN_LIST.map(b => `<div class="gt-row"><span>${i18n['bOpt_'+b.key]}</span><label class="gt-toggle"><input type="checkbox" class="gt-btn-vis-cb" value="${b.key}" ${draftState.btnVis[b.key] ? 'checked' : ''}><span class="gt-slider"></span></label></div>`).join('');
        const infoVisHTML = INFO_LIST.map(k => `<div class="gt-row"><span>${i18n['iOpt_'+k]}</span><label class="gt-toggle"><input type="checkbox" class="gt-info-vis-cb" value="${k}" ${draftState.infoVis[k] ? 'checked' : ''}><span class="gt-slider"></span></label></div>`).join('');
        const renderSwatches = () => {
            const defaultPreset = { c: CFG.progressBarColor.toUpperCase(), o: 0.9 };
            const allSwatches = [defaultPreset, ...pbHistory];
            
            return allSwatches.map((h) => {
                const isActive = (h.c.toUpperCase() === draftState.pbColor.toUpperCase() && h.o === draftState.pbOpacity);
                return `<div class="gt-swatch ${isActive ? 'active' : ''}" data-color="${h.c}" data-opacity="${h.o}" style="background:${h.c}; opacity:${h.o};"></div>`;
            }).join('');
        };
        const dialog = document.createElement('div');
        dialog.className = 'gt-panel';
        const panelVer = (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || '';
        const shortLabel = (s) => String(s || '').replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0E\uFE0F]/gu, '').trim();
        dialog.innerHTML = TT(`
            <div class="gt-head-row">
                <div class="gt-tabs">
                    <button type="button" class="gt-tab is-active" data-view="main">${shortLabel(i18n.menuSettings)}</button>
                    <button type="button" class="gt-tab" data-view="pb">${shortLabel(i18n.lblPbSettings)}</button>
                    <button type="button" class="gt-tab" data-view="ges">${shortLabel(i18n.lblGesSettings)}</button>
                    <button type="button" class="gt-tab" data-view="float">${shortLabel(i18n.lblFloatSettings)}</button>
                </div>
                <div class="gt-langbox" title="${i18n.gtLangTitle}">
                    <button type="button" class="gt-lang${gtLang === 'zh' ? ' is-on' : ''}" data-lang="zh">中</button>
                    <button type="button" class="gt-lang${gtLang === 'en' ? ' is-on' : ''}" data-lang="en">EN</button>
                    <button type="button" class="gt-lang${gtLang === 'fr' ? ' is-on' : ''}" data-lang="fr">FR</button>
                </div>
                <button type="button" class="gt-fold" title="${i18n.gtFold}" aria-label="${i18n.gtFold}">⌄</button>
                <button type="button" class="gt-close-x ui-close-btn" title="${i18n.btnClose}" aria-label="${i18n.btnClose}">✕</button>
            </div>
            <div class="gt-view-container">
                <div class="gt-view" id="view-main">
                    <div class="gt-view-header"><div class="gt-panel-title">${i18n.menuSettings}${panelVer ? ` <span class="gt-ver" style="margin-left:6px;font-size:11px;font-weight:normal;opacity:.55;">v${panelVer}</span>` : ''}</div></div>
                    <div class="gt-scroll-area">
                        <div class="gt-btn gt-btn-nav" id="btn-goto-ges">
                            <span style="pointer-events:none;">${i18n.lblGesSettings}</span><span style="opacity:0.6; pointer-events:none;">›</span>
                        </div>
                        <div class="gt-btn gt-btn-nav" id="btn-goto-pb">
                            <span style="pointer-events:none;">${i18n.lblPbSettings}</span><span style="opacity:0.6; pointer-events:none;">›</span>
                        </div>
                        <div class="gt-btn gt-btn-nav" id="btn-goto-float">
                            <span style="pointer-events:none;">${i18n.lblFloatSettings}</span><span style="opacity:0.6; pointer-events:none;">›</span>
                        </div>
                        <div class="gt-group" style="margin-bottom: 10px;">
                            <div class="gt-group-lbl">${i18n.groupGlobal}</div>
                            <div class="gt-row"><span>${i18n.lblResume}</span><label class="gt-toggle"><input type="checkbox" id="ui-resume" ${draftState.resume ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblAdblock}</span><label class="gt-toggle"><input type="checkbox" id="ui-adblock" ${draftState.adblock ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblBoost}</span><label class="gt-toggle"><input type="checkbox" id="ui-boost" ${draftState.boost ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblBuf}</span><select class="gt-select" id="ui-buf">${bufSelectHTML}</select></div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 10px;">
                            <div class="gt-group-lbl">${i18n.grpBtn}</div>
                            <div class="gt-row"><span>${i18n.btnLayout}</span>
                                <select class="gt-select" id="ui-btn-layout">
                                    <option value="0" ${draftState.btnLayout === 0 ? 'selected' : ''}>${i18n.layWrap}</option>
                                    <option value="1" ${draftState.btnLayout === 1 ? 'selected' : ''}>${i18n.laySingle}</option>
                                </select>
                            </div>
                            <div class="gt-row" style="margin-bottom:0;"><span>${i18n.mLeft} (<span id="ui-btn-ml-val">${draftState.btnML}</span>px)</span><input type="range" class="gt-range" id="ui-btn-ml" min="0" max="40" value="${draftState.btnML}"></div>
                            <div class="gt-row" style="margin-bottom:0;"><span>${i18n.mRight} (<span id="ui-btn-mr-val">${draftState.btnMR}</span>px)</span><input type="range" class="gt-range" id="ui-btn-mr" min="0" max="40" value="${draftState.btnMR}"></div>
                            <div class="gt-row" style="margin-bottom:0;"><span>${i18n.mTop} (<span id="ui-btn-mt-val">${draftState.btnMT}</span>px)</span><input type="range" class="gt-range" id="ui-btn-mt" min="0" max="120" value="${draftState.btnMT}"></div>
                            ${btnVisHTML}
                        </div>
                        <div class="gt-group" style="margin-bottom: 10px;">
                            <div class="gt-group-lbl">${i18n.grpInfo}</div>
                            <div class="gt-row" style="margin-bottom:0;"><span>${i18n.mInfoR} (<span id="ui-info-mr-val">${draftState.infoMR}</span>px)</span><input type="range" class="gt-range" id="ui-info-mr" min="0" max="40" value="${draftState.infoMR}"></div>
                            <div class="gt-row" style="margin-bottom:0;"><span>${i18n.mTop} (<span id="ui-info-mt-val">${draftState.infoMT}</span>px)</span><input type="range" class="gt-range" id="ui-info-mt" min="0" max="80" value="${draftState.infoMT}"></div>
                            ${infoVisHTML}
                        </div>
                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl">${i18n.groupSite}</div>
                            <div class="gt-row"><span>${i18n.lblAmbient}</span><label class="gt-toggle"><input type="checkbox" id="ui-ambient" ${draftState.ambient ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblXMode}</span><select class="gt-select" id="ui-xmode">${xModeSelectHTML}</select></div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblMargin} (<span id="ui-margin-val">${draftState.margin}</span>px)</span><input type="range" class="gt-range" id="ui-margin" min="0" max="45" value="${draftState.margin}"></div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl" id="ui-wl-fold" style="display:flex; align-items:center; gap:6px; cursor:pointer; user-select:none; -webkit-user-select:none;">
                                <span>${i18n.wlGroup}</span>
                                <span id="ui-wl-count" style="flex:1; min-width:0; font-weight:400; font-size:11.5px; opacity:.62; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"></span>
                                <span id="ui-wl-arrow" style="flex:none; font-size:12px; opacity:.75;">▸</span>
                            </div>
                            <div id="ui-wl-body" style="display:none;">
                            <div style="font-size:12px; color:rgba(255,255,255,0.6); line-height:1.5; margin-bottom:8px;">${i18n.wlTip}</div>
                            <div id="ui-wl-builtin-head" style="font-size:12px; color:rgba(255,255,255,0.7); line-height:1.5; margin:2px 0 6px;"></div>
                            <div id="ui-wl-builtin" style="margin-bottom:10px;"></div>
                            <div id="ui-wl-custom-head" style="font-size:12px; color:rgba(255,255,255,0.7); line-height:1.5; margin:2px 0 6px;"></div>
                            <input type="text" id="ui-wl-input" placeholder="example.com" style="width:100%; box-sizing:border-box; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.22); color:#f8fafc; -webkit-text-fill-color:#f8fafc; padding:8px 10px; border-radius:8px; font-size:14px; outline:none;">
                            <div style="display:flex; gap:8px; margin-top:8px;">
                                <div class="gt-btn gt-btn-secondary" id="ui-wl-add" style="flex:1; padding:9px; font-size:14px;">${i18n.wlAdd}</div>
                                <div class="gt-btn gt-btn-secondary" id="ui-wl-addcur" style="flex:1; padding:9px; font-size:14px;">${i18n.wlAddCur}</div>
                            </div>
                            <div style="display:flex; gap:8px; margin-top:8px;">
                                <div class="gt-btn gt-btn-secondary" id="ui-wl-export" style="flex:1; padding:9px; font-size:14px;">${i18n.wlExport}</div>
                                <div class="gt-btn gt-btn-secondary" id="ui-wl-import" style="flex:1; padding:9px; font-size:14px;">${i18n.wlImport}</div>
                            </div>
                            <input type="file" id="ui-wl-file" accept=".txt,.json,text/plain,application/json" style="display:none">
                            <div id="ui-wl-list" style="margin-top:8px;"></div>
                            </div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl">${i18n.seriesGroup}</div>
                            <div style="font-size:12px; color:rgba(255,255,255,0.6); line-height:1.5; margin-bottom:8px;">${i18n.seriesTip}</div>
                            <div id="ui-series-key" style="font-size:11px; color:rgba(255,255,255,0.45); line-height:1.4; margin-bottom:6px; word-break:break-all;"></div>
                            <div class="gt-group-lbl" id="ui-series-edit-fold" style="display:flex; align-items:center; gap:6px; cursor:pointer; user-select:none; -webkit-user-select:none; min-height:32px; margin-bottom:8px;">
                                <span>${i18n.seriesEditFold}</span>
                                <span id="ui-series-edit-count" style="flex:1; min-width:0; font-weight:400; font-size:11.5px; opacity:.62;"></span>
                                <span id="ui-series-edit-arrow" style="flex:none; font-size:12px; opacity:.75;">▾</span>
                            </div>
                            <div id="ui-series-edit-body">
                            <div style="margin-bottom:10px;">
                                <div style="font-size:12px; font-weight:600; color:#e2e8f0; margin-bottom:6px;">${i18n.timeIntro}</div>
                                <div style="display:flex; gap:6px; align-items:center;">
                                    <input type="number" id="ui-series-intro-h" inputmode="numeric" min="0" max="99" step="1" placeholder="0" style="flex:1; min-width:0; box-sizing:border-box; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.22); color:#f8fafc; -webkit-text-fill-color:#f8fafc; padding:8px 6px; border-radius:8px; font-size:15px; outline:none; text-align:center; -webkit-user-select:text; user-select:text;">
                                    <span style="flex:none; font-size:12px; opacity:.7; min-width:1.2em;">${i18n.timeH}</span>
                                    <input type="number" id="ui-series-intro-m" inputmode="numeric" min="0" max="59" step="1" placeholder="0" style="flex:1; min-width:0; box-sizing:border-box; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.22); color:#f8fafc; -webkit-text-fill-color:#f8fafc; padding:8px 6px; border-radius:8px; font-size:15px; outline:none; text-align:center; -webkit-user-select:text; user-select:text;">
                                    <span style="flex:none; font-size:12px; opacity:.7; min-width:1.2em;">${i18n.timeM}</span>
                                    <input type="number" id="ui-series-intro-s" inputmode="numeric" min="0" max="59" step="1" placeholder="0" style="flex:1; min-width:0; box-sizing:border-box; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.22); color:#f8fafc; -webkit-text-fill-color:#f8fafc; padding:8px 6px; border-radius:8px; font-size:15px; outline:none; text-align:center; -webkit-user-select:text; user-select:text;">
                                    <span style="flex:none; font-size:12px; opacity:.7; min-width:1.2em;">${i18n.timeS}</span>
                                </div>
                            </div>
                            <div style="margin-bottom:10px;">
                                <div style="font-size:12px; font-weight:600; color:#e2e8f0; margin-bottom:6px;">${i18n.timeOutro}</div>
                                <div style="display:flex; gap:6px; align-items:center;">
                                    <input type="number" id="ui-series-outro-h" inputmode="numeric" min="0" max="99" step="1" placeholder="0" style="flex:1; min-width:0; box-sizing:border-box; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.22); color:#f8fafc; -webkit-text-fill-color:#f8fafc; padding:8px 6px; border-radius:8px; font-size:15px; outline:none; text-align:center; -webkit-user-select:text; user-select:text;">
                                    <span style="flex:none; font-size:12px; opacity:.7; min-width:1.2em;">${i18n.timeH}</span>
                                    <input type="number" id="ui-series-outro-m" inputmode="numeric" min="0" max="59" step="1" placeholder="0" style="flex:1; min-width:0; box-sizing:border-box; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.22); color:#f8fafc; -webkit-text-fill-color:#f8fafc; padding:8px 6px; border-radius:8px; font-size:15px; outline:none; text-align:center; -webkit-user-select:text; user-select:text;">
                                    <span style="flex:none; font-size:12px; opacity:.7; min-width:1.2em;">${i18n.timeM}</span>
                                    <input type="number" id="ui-series-outro-s" inputmode="numeric" min="0" max="59" step="1" placeholder="0" style="flex:1; min-width:0; box-sizing:border-box; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.22); color:#f8fafc; -webkit-text-fill-color:#f8fafc; padding:8px 6px; border-radius:8px; font-size:15px; outline:none; text-align:center; -webkit-user-select:text; user-select:text;">
                                    <span style="flex:none; font-size:12px; opacity:.7; min-width:1.2em;">${i18n.timeS}</span>
                                </div>
                            </div>
                                <div class="gt-btn gt-btn-secondary" id="ui-series-save" style="width:100%; padding:10px; font-size:14px; margin-bottom:4px;">${i18n.timeSave}</div>
                            </div>
                            <div id="ui-series-list" style="margin-top:8px;"></div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl">${i18n.cloudGroup}</div>
                            <div style="font-size:12px; color:rgba(255,255,255,0.6); line-height:1.5; margin-bottom:8px;">${i18n.cloudTip}</div>
                            <input type="text" id="ui-cloud-url" placeholder="${i18n.cloudUrlPh}" style="width:100%; box-sizing:border-box; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.22); color:#f8fafc; -webkit-text-fill-color:#f8fafc; padding:8px 10px; border-radius:8px; font-size:14px; outline:none; margin-bottom:8px;">
                            <input type="text" id="ui-cloud-user" placeholder="${i18n.cloudUserPh}" style="width:100%; box-sizing:border-box; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.22); color:#f8fafc; -webkit-text-fill-color:#f8fafc; padding:8px 10px; border-radius:8px; font-size:14px; outline:none; margin-bottom:8px;">
                            <input type="password" id="ui-cloud-pass" placeholder="${i18n.cloudPassPh}" style="width:100%; box-sizing:border-box; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.22); color:#f8fafc; -webkit-text-fill-color:#f8fafc; padding:8px 10px; border-radius:8px; font-size:14px; outline:none;">
                            <div style="display:flex; gap:8px; margin-top:8px;">
                                <div class="gt-btn gt-btn-secondary" id="ui-cloud-up" style="flex:1; padding:9px; font-size:14px;">${i18n.cloudUp}</div>
                                <div class="gt-btn gt-btn-secondary" id="ui-cloud-down" style="flex:1; padding:9px; font-size:14px;">${i18n.cloudDown}</div>
                                <div class="gt-btn gt-btn-secondary" id="ui-cloud-diag" style="flex:1; padding:9px; font-size:14px;">${i18n.cloudDiag}</div>
                            </div>
                            <div id="ui-cloud-status" style="margin-top:8px; font-size:12px; color:rgba(134,239,172,0.9); line-height:1.5; word-break:break-all; white-space:pre-line;"></div>
                        </div>
                    </div>
                    <div class="gt-footer"><div class="gt-btn gt-btn-primary ui-close-btn">${i18n.btnClose}</div></div>
                </div>
                <div class="gt-view" id="view-pb">
                    <div class="gt-view-header"><div class="gt-panel-title">${i18n.lblPbSettings.replace('🎨 ', '')}</div></div>
                    <div class="gt-scroll-area">
                        <div class="gt-group" style="margin-bottom: 10px;">
                            <div class="gt-group-lbl">${i18n.groupGlobal}</div>
                            <div class="gt-row"><span>${i18n.lblPbWindowed}</span><label class="gt-toggle"><input type="checkbox" id="ui-pb-win" ${draftState.pbWin ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblPbFullscreen}</span><label class="gt-toggle"><input type="checkbox" id="ui-pb-fs" ${draftState.pbFs ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 10px;">
                            <div class="gt-row"><span>${i18n.lblPbPos}</span><select class="gt-select" id="ui-pb-pos"><option value="bottom" ${draftState.pbPos === 'top' ? '' : 'selected'}>${i18n.posBottom}</option><option value="top" ${draftState.pbPos === 'top' ? 'selected' : ''}>${i18n.posTop}</option></select></div>
                            <div class="gt-row"><span>${i18n.lblPbColor}</span><input type="color" class="gt-color-picker" id="ui-pb-color" value="${draftState.pbColor}"></div>
                            <div class="gt-row"><span>${i18n.lblPbGrad}</span><label class="gt-toggle"><input type="checkbox" id="ui-pb-grad" ${draftState.pbGrad !== false ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row" id="ui-pb-color2-row"><span>${i18n.lblPbColor2}</span><input type="color" class="gt-color-picker" id="ui-pb-color2" value="${draftState.pbColor2}"></div>
                            <div class="gt-row"><span>${i18n.lblPbHeight} (<span id="ui-pb-h-val">${draftState.pbHeight}</span>px)</span><input type="range" class="gt-range" id="ui-pb-height" min="${PB_HEIGHT_MIN}" max="${PB_HEIGHT_MAX}" step="1" value="${draftState.pbHeight}"></div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblPbOpacity} (<span id="ui-pb-opa-val">${Math.round(draftState.pbOpacity * 100)}</span>%)</span><input type="range" class="gt-range" id="ui-pb-opacity" min="0.1" max="1.0" step="0.05" value="${draftState.pbOpacity}"></div>
                            <div style="font-size:12px; color:rgba(255,255,255,0.6); margin-top:12px; border-top:1px dashed rgba(255,255,255,0.1); padding-top:10px;">${i18n.lblPbHistory}</div>
                            <div class="gt-swatch-container" id="ui-pb-swatches">${renderSwatches()}</div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl">${i18n.groupSite}</div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblPbSiteOnly}</span><label class="gt-toggle"><input type="checkbox" id="ui-pb-site" ${draftState.pbSiteOnly ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                        </div>
                    </div>
                    <div class="gt-footer">
                        <div style="display:flex; gap:12px;">
                            <div class="gt-btn gt-btn-secondary btn-back-main" style="flex:1;">‹ ${i18n.btnBack}</div>
                            <div class="gt-btn gt-btn-primary ui-close-btn" style="flex:1.5;">${i18n.btnClose}</div>
                        </div>
                    </div>
                </div>
                <div class="gt-view" id="view-ges">
                    <div class="gt-view-header"><div class="gt-panel-title">${i18n.lblGesSettings.replace('✋ ', '')}</div></div>
                    <div class="gt-scroll-area">
                        <div class="gt-group" style="margin-bottom: 10px;">
                            <div class="gt-group-lbl">${i18n.groupSite}</div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblPbSiteOnly}</span><label class="gt-toggle"><input type="checkbox" id="ui-ges-site" ${draftState.gesSiteOnly ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-row"><span>${i18n.lblGesDblSeek}</span><label class="gt-toggle"><input type="checkbox" id="ui-ges-dblSeek" ${draftState.ges.dblSeek ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblGesDblFs}</span><label class="gt-toggle"><input type="checkbox" id="ui-ges-dblFs" ${draftState.ges.dblFs ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblGesLong}</span><label class="gt-toggle"><input type="checkbox" id="ui-ges-long" ${draftState.ges.long ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblGesSwpSeek}</span><label class="gt-toggle"><input type="checkbox" id="ui-ges-swpSeek" ${draftState.ges.swpSeek ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblGesSwpVol}</span><label class="gt-toggle"><input type="checkbox" id="ui-ges-swpVol" ${draftState.ges.swpVol ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblGesSwpBri}</span><label class="gt-toggle"><input type="checkbox" id="ui-ges-swpBri" ${draftState.ges.swpBri ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblGesPinch}</span><label class="gt-toggle"><input type="checkbox" id="ui-ges-pinch" ${draftState.ges.pinch ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                        </div>
                    </div>
                    <div class="gt-footer">
                        <div style="display:flex; gap:12px;">
                            <div class="gt-btn gt-btn-secondary btn-back-main" style="flex:1;">‹ ${i18n.btnBack}</div>
                            <div class="gt-btn gt-btn-primary ui-close-btn" style="flex:1.5;">${i18n.btnClose}</div>
                        </div>
                    </div>
                </div>
                <div class="gt-view" id="view-float">
                    <div class="gt-view-header"><div class="gt-panel-title">${i18n.lblFloatSettings.replace('🪟 ', '')}</div></div>
                    <div class="gt-scroll-area">
                        <div class="gt-group" style="margin-bottom: 10px;">
                            <div class="gt-group-lbl">${i18n.groupSite}</div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblFloatSiteOnly}</span><label class="gt-toggle"><input type="checkbox" id="ui-float-site" ${draftState.floatSiteOnly ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl">${i18n.lblFloatItems}</div>
                            ${['shot', 'fit', 'pip', 'lock', 'mode', 'copy'].map(k => `
                                <div class="gt-row"><span>${i18n['fOpt_'+k]}</span><label class="gt-toggle"><input type="checkbox" class="gt-float-cb" value="${k}" ${draftState.floatIcons.includes(k) ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="gt-footer">
                        <div style="display:flex; gap:12px;">
                            <div class="gt-btn gt-btn-secondary btn-back-main" style="flex:1;">‹ ${i18n.btnBack}</div>
                            <div class="gt-btn gt-btn-primary ui-close-btn" style="flex:1.5;">${i18n.btnClose}</div>
                        </div>
                    </div>
                </div>
            </div>
        `);
        overlay.style.cssText = 'position:fixed !important; top:0 !important; left:0 !important; width:100vw !important; height:100vh !important; z-index:2147483647 !important; background:rgba(0,0,0,0.4) !important; display:flex !important; align-items:center !important; justify-content:center !important; margin:0 !important; padding:0 !important;';
        
        overlay.appendChild(style);
        overlay.appendChild(dialog);
        
        // 优先挂到 body，减少被播放器容器（如 YouTube）样式/Trusted Types 连带影响
        let topEl = document.body || document.documentElement;
        try {
            const fs = document.fullscreenElement || document.webkitFullscreenElement || document.querySelector('.gt-fullscreen-active');
            if (fs && fs !== document.documentElement && fs.tagName !== 'IFRAME' && fs.contains && !fs.classList.contains('html5-video-player') && fs.id !== 'movie_player') {
                topEl = fs;
            }
        } catch (_) {}
        try { topEl.appendChild(overlay); } catch (_) { (document.documentElement || document.body).appendChild(overlay); }
        broadcastMsg({ type: 'gt_force_show_ui', show: true });
        const gtTabs = Array.from(dialog.querySelectorAll('.gt-tab'));
        const setGtView = (v) => {
            dialog.classList.toggle('show-pb', v === 'pb');
            dialog.classList.toggle('show-ges', v === 'ges');
            dialog.classList.toggle('show-float', v === 'float');
            gtTabs.forEach((t) => { t.classList.toggle('is-active', t.dataset.view === v); });
        };
        gtTabs.forEach((t) => {
            const go = (e) => { try { e.preventDefault(); e.stopPropagation(); } catch (err) {} if (Date.now() - (dialog.__gtJustDragged || 0) < 320) return; setGtView(t.dataset.view || 'main'); };
            t.addEventListener('click', go);
        });
        // 语言切换：存 h5v-lang，保留草稿与当前页签后重建面板（即时生效）
        dialog.querySelectorAll('.gt-lang').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                try { e.preventDefault(); e.stopPropagation(); } catch (err) {}
                const l = btn.getAttribute('data-lang');
                if (!l || l === gtLang) return;
                gtSaveLang(l);
                gtLang = l;
                i18n.__apply(l);
                gtKeepDraft = draftState;
                gtKeepView = dialog.classList.contains('show-pb') ? 'pb' : (dialog.classList.contains('show-ges') ? 'ges' : (dialog.classList.contains('show-float') ? 'float' : 'main'));
                overlay.remove();
                try { openSettingsPanel(); } catch (err) { console.warn('[gt] language switch failed', err); }
                try {
                    const sc = document.querySelector('#gt-settings-overlay .gt-scroll-area');
                    if (sc) MP.mount(sc);
                    MP.refresh();
                } catch (err) {}
            });
        });
        if (gtKeepView && gtKeepView !== 'main') { setGtView(gtKeepView); gtKeepView = 'main'; }
        const gtFold = dialog.querySelector('.gt-fold');
        if (gtFold) {
            gtFold.addEventListener('click', (e) => {
                try { e.preventDefault(); e.stopPropagation(); } catch (err) {}
                if (Date.now() - (dialog.__gtJustDragged || 0) < 320) return;
                const collapsed = dialog.classList.toggle('is-collapsed');
                gtFold.textContent = collapsed ? '⌃' : '⌄';
                gtFold.title = collapsed ? i18n.gtExpand : i18n.gtCollapse;
            });
        }
        // 顶栏拖动移动面板（触摸主通道；纵向手势拖面板，横向留给标签横滑）
        (() => {
            let drag = null;
            const bar = dialog.querySelector('.gt-head-row');
            if (!bar) return;
            const startAt = (x, y) => {
                const rect = dialog.getBoundingClientRect();
                drag = { x: x, y: y, bx: dialog.__gtDragX || 0, by: dialog.__gtDragY || 0, decided: false, base: { l: rect.left, t: rect.top, w: rect.width, h: rect.height } };
            };
            const moveTo = (x, y, ev) => {
                if (!drag) return;
                const mvx = x - drag.x, mvy = y - drag.y;
                if (!drag.decided) {
                    if (Math.abs(mvx) + Math.abs(mvy) < 8) return;
                    drag.decided = true;
                    if (Math.abs(mvx) > Math.abs(mvy) * 1.15) { drag = null; return; }
                }
                const b = drag.base;
                const minVis = 48;
                const r0l = b.l - drag.bx, r0t = b.t - drag.by;
                let dx = drag.bx + mvx, dy = drag.by + mvy;
                dx = Math.max(minVis - (r0l + b.w), Math.min(window.innerWidth - minVis - r0l, dx));
                dy = Math.max(minVis - (r0t + b.h), Math.min(window.innerHeight - minVis - r0t, dy));
                dialog.__gtDragX = dx; dialog.__gtDragY = dy;
                dialog.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
                dialog.__gtJustDragged = Date.now();
                if (ev && ev.cancelable) { try { ev.preventDefault(); } catch (err) {} }
            };
            const endDrag = () => {
                if (drag && drag.decided) dialog.__gtJustDragged = Date.now();
                drag = null;
            };
            bar.addEventListener('touchstart', (e) => {
                if (e.touches.length > 1) return;
                startAt(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: false });
            document.addEventListener('touchmove', (e) => {
                if (!drag || e.touches.length > 1) return;
                moveTo(e.touches[0].clientX, e.touches[0].clientY, e);
            }, { passive: false, capture: true });
            document.addEventListener('touchend', endDrag, true);
            document.addEventListener('touchcancel', endDrag, true);
            bar.addEventListener('pointerdown', (e) => {
                if (e.pointerType === 'touch') return;
                startAt(e.clientX, e.clientY);
            });
            document.addEventListener('pointermove', (e) => {
                if (!drag || e.pointerType === 'touch') return;
                moveTo(e.clientX, e.clientY, e);
            }, { passive: false });
            document.addEventListener('pointerup', () => { if (drag && drag.decided) dialog.__gtJustDragged = Date.now(); drag = null; }, true);
        })();
        const btnPb = dialog.querySelector('#btn-goto-pb');
        const btnGes = dialog.querySelector('#btn-goto-ges');
        const btnFloat = dialog.querySelector('#btn-goto-float');
        
        if (btnPb) {
            const handler = (e) => { e.preventDefault(); e.stopPropagation(); dialog.classList.add('show-pb'); dialog.classList.remove('show-ges', 'show-float'); setGtView('pb'); };
            btnPb.addEventListener('click', handler);
            btnPb.addEventListener('touchend', handler);
        }
        if (btnGes) {
            const handler = (e) => { e.preventDefault(); e.stopPropagation(); dialog.classList.add('show-ges'); dialog.classList.remove('show-pb', 'show-float'); setGtView('ges'); };
            btnGes.addEventListener('click', handler);
            btnGes.addEventListener('touchend', handler);
        }
        if (btnFloat) {
            const handler = (e) => { e.preventDefault(); e.stopPropagation(); dialog.classList.add('show-float'); dialog.classList.remove('show-pb', 'show-ges'); setGtView('float'); };
            btnFloat.addEventListener('click', handler);
            btnFloat.addEventListener('touchend', handler);
        }
        // 视频站白名单：增删 / 一键加本站 / 导入导出（txt 每行一个域名或 JSON，与剧集、字幕脚本互通）
        (() => {
            const listEl = dialog.querySelector('#ui-wl-list');
            const inputEl = dialog.querySelector('#ui-wl-input');
            const fileEl = dialog.querySelector('#ui-wl-file');
            if (!listEl) return;
            if (inputEl) {
                ['touchstart', 'touchend', 'touchmove', 'mousedown', 'mouseup', 'click', 'pointerdown', 'pointerup', 'keydown', 'keyup', 'input'].forEach((evt) => {
                    inputEl.addEventListener(evt, (e) => { try { e.stopPropagation(); } catch (_) {} }, true);
                });
            }
            const builtinEl = dialog.querySelector('#ui-wl-builtin');
            const builtinHeadEl = dialog.querySelector('#ui-wl-builtin-head');
            const customHeadEl = dialog.querySelector('#ui-wl-custom-head');
            const customOnly = () => wlList().filter((h) => !hostInBuiltinWhitelist(h));
            const setHTML = (el, html) => {
                if (!el) return;
                try { el.innerHTML = TT(html); }
                catch (e1) {
                    try { el.innerHTML = html; } catch (e2) {
                        try {
                            while (el.firstChild) el.removeChild(el.firstChild);
                            const t = document.createElement('template');
                            t.innerHTML = html;
                            el.appendChild(t.content);
                        } catch (e3) { try { el.textContent = String(html).replace(/<[^>]+>/g, ' '); } catch (_) {} }
                    }
                }
            };
            const renderBuiltin = () => {
                if (!builtinEl) return;
                const cur = normHost(location.hostname);
                const html = GT_BUILTIN_WL.map((h) => {
                    const on = (cur === h || cur.endsWith('.' + h)) ? ' <span style="color:#4ade80;">' + i18n.wlHere + '</span>' : '';
                    return '<span style="display:inline-block;padding:2px 7px;margin:3px 4px 0 0;border-radius:6px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18);font-size:11.5px;color:#e2e8f0;">' + h + on + '</span>';
                }).join('');
                setHTML(builtinEl, html);
                if (builtinHeadEl) builtinHeadEl.textContent = '内置白名单（脚本自带·只读）· ' + GT_BUILTIN_WL.length;
            };
            const render = () => {
                renderBuiltin();
                const list = customOnly();
                if (customHeadEl) customHeadEl.textContent = '自定义白名单 · ' + list.length;
                if (!list.length) { setHTML(listEl, '<div style="font-size:12px;opacity:.7;color:#cbd5e1;">' + i18n.wlEmpty + '</div>'); return; }
                const cur = normHost(location.hostname);
                const html = list.map((h) => {
                    const on = (cur === h || cur.endsWith('.' + h)) ? ' <span style="color:#4ade80;">' + i18n.wlHere + '</span>' : '';
                    return '<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed rgba(255,255,255,.12);font-size:13px;color:#e2e8f0;"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + h + on + '</span><span data-wl-del="' + h + '" style="flex:none;padding:3px 8px;border-radius:6px;background:rgba(255,255,255,.14);font-size:12px;cursor:pointer;color:#f8fafc;">' + i18n.wlDel + '</span></div>';
                }).join('');
                setHTML(listEl, html);
                listEl.querySelectorAll('[data-wl-del]').forEach((btn) => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault(); e.stopPropagation();
                        const gone = btn.getAttribute('data-wl-del');
                        const arr = wlList().slice();
                        const i = arr.indexOf(gone);
                        if (i < 0) return;
                        arr.splice(i, 1);
                        wlWrite(arr);
                        render();
                        try { showMsg(i18n.wlRemoved); } catch (err) {}
                    });
                });
            };
            // v112.7.4.10.3：白名单折叠（防 touchend+click 双触发；展开强制 block）
            const foldHead = dialog.querySelector('#ui-wl-fold');
            const foldBody = dialog.querySelector('#ui-wl-body');
            const foldArrow = dialog.querySelector('#ui-wl-arrow');
            const foldCount = dialog.querySelector('#ui-wl-count');
            let foldOpen = false;
            let foldLastToggle = 0;
            const foldRefresh = () => {
                if (!foldCount) return;
                const m = wlList().filter((h) => !hostInBuiltinWhitelist(h)).length;
                foldCount.textContent = String(i18n.wlFoldCount || '{a} / {b}').replace('{a}', GT_BUILTIN_WL.length).replace('{b}', m);
            };
            const foldSet = (open, save) => {
                foldOpen = !!open;
                if (foldBody) {
                    foldBody.style.setProperty('display', foldOpen ? 'block' : 'none', 'important');
                    foldBody.setAttribute('data-open', foldOpen ? '1' : '0');
                }
                if (foldHead) {
                    foldHead.setAttribute('data-open', foldOpen ? '1' : '0');
                    foldHead.style.opacity = '1';
                }
                if (foldArrow) foldArrow.textContent = foldOpen ? '\u25be' : '\u25b8';
                if (foldOpen) { try { render(); } catch (e) {} }
                foldRefresh();
                if (save) { try { GM_setValue('gt_wl_fold', foldOpen); } catch (e) {} }
            };
            if (foldHead && foldBody) {
                foldHead.setAttribute('role', 'button');
                foldHead.setAttribute('tabindex', '0');
                foldHead.style.cssText = (foldHead.getAttribute('style') || '') + ';min-height:36px;padding:8px 0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;';
                const onFoldToggle = (e) => {
                    try { e.preventDefault(); } catch (_) {}
                    try { e.stopPropagation(); } catch (_) {}
                    const now = Date.now();
                    // 移动端 touchend 后常再合成一次 click，两次翻转会看起来「点了没开」
                    if (now - foldLastToggle < 450) return;
                    foldLastToggle = now;
                    foldSet(!foldOpen, true);
                };
                foldHead.addEventListener('pointerup', onFoldToggle, { passive: false });
                foldHead.addEventListener('click', onFoldToggle);
                foldHead.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') onFoldToggle(e);
                });
                let foldInit = false;
                try { foldInit = GM_getValue('gt_wl_fold', false) === true; } catch (e) { foldInit = false; }
                foldSet(foldInit, false);
            }
            // 剧集片头/片尾记录列表：按剧名分组，每条可单条清除
            const seriesListEl = dialog.querySelector('#ui-series-list');
            if (seriesListEl) {
                const escHtml = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
                const renderSeries = () => {
                    const all = GM_getValue('gt_series_skip', {});
                    const keys = Object.keys(all).sort((a, b) => (all[b].ts || 0) - (all[a].ts || 0));
                    if (!keys.length) { setHTML(seriesListEl, '<div style="font-size:12px;opacity:.7;color:#cbd5e1;">' + i18n.seriesEmpty + '</div>'); return; }
                    setHTML(seriesListEl, keys.map((key) => {
                        const conf = all[key] || {};
                        const sep = key.indexOf('|');
                        const host = sep > 0 ? key.slice(0, sep) : '';
                        const title = sep > 0 ? key.slice(sep + 1) : key;
                        const recRow = (field, label, time) =>
                            '<div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px dashed rgba(255,255,255,.12);font-size:13px;">' +
                            '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + label + ' <span style="opacity:.7;">' + time + '</span></span>' +
                            '<span data-series-del="' + field + '" data-series-key="' + escHtml(key) + '" style="flex:none;padding:3px 8px;border-radius:6px;background:rgba(255,255,255,.14);font-size:12px;cursor:pointer;">' + i18n.seriesDel + '</span></div>';
                        const rows = [];
                        if (conf.intro > 0) rows.push(recRow('intro', i18n.lblIntro, formatTime(conf.intro)));
                        if (conf.outro > 0) rows.push(recRow('outro', i18n.lblOutro, formatTime(conf.outro)));
                        if (!rows.length) return '';
                        const head = '<div style="font-size:13px;font-weight:700;margin:6px 0 2px;">' + escHtml(title) + (host ? ' <span style="opacity:.5;font-weight:400;font-size:11px;">' + escHtml(host) + '</span>' : '') + '</div>';
                        return head + rows.join('');
                    }).join(''));
                    seriesListEl.querySelectorAll('[data-series-del]').forEach((btn) => {
                        btn.addEventListener('click', (e) => {
                            e.preventDefault(); e.stopPropagation();
                            const k = btn.getAttribute('data-series-key');
                            const f = btn.getAttribute('data-series-del');
                            clearSeriesSkipField(k, f);
                            renderSeries();
                            try { showMsg(i18n.seriesCleared); } catch (err) {}
                        });
                    });
                };
                renderSeries();
                // 片头 / 片尾：时·分·秒三框，两行；自定义区可折叠
                const seriesHmsFromSec = (sec) => {
                    const n = Math.max(0, Math.floor(Number(sec) || 0));
                    return { h: Math.floor(n / 3600), m: Math.floor((n % 3600) / 60), s: n % 60 };
                };
                const seriesSecFromHms = (hEl, mEl, sEl) => {
                    const read = (el) => {
                        if (!el) return 0;
                        const t = String(el.value == null ? '' : el.value).trim();
                        if (t === '') return 0;
                        const n = Number(t);
                        return isFinite(n) ? Math.max(0, Math.floor(n)) : NaN;
                    };
                    const h = read(hEl), m = read(mEl), s = read(sEl);
                    if (isNaN(h) || isNaN(m) || isNaN(s)) return NaN;
                    if (m > 59 || s > 59) return NaN;
                    return h * 3600 + m * 60 + s;
                };
                const seriesFieldsEmpty = (hEl, mEl, sEl) => {
                    const empty = (el) => !el || String(el.value == null ? '' : el.value).trim() === '';
                    return empty(hEl) && empty(mEl) && empty(sEl);
                };
                const introH = dialog.querySelector('#ui-series-intro-h');
                const introM = dialog.querySelector('#ui-series-intro-m');
                const introS = dialog.querySelector('#ui-series-intro-s');
                const outroH = dialog.querySelector('#ui-series-outro-h');
                const outroM = dialog.querySelector('#ui-series-outro-m');
                const outroS = dialog.querySelector('#ui-series-outro-s');
                const seriesKeyEl = dialog.querySelector('#ui-series-key');
                const refreshSeriesKeyHint = () => {
                    if (!seriesKeyEl) return;
                    const k = getSeriesKey();
                    if (!k) { seriesKeyEl.textContent = ''; return; }
                    const sep = k.indexOf('|');
                    const title = sep > 0 ? k.slice(sep + 1) : k;
                    seriesKeyEl.textContent = (i18n.lblIntro || '片头') + '/' + (i18n.lblOutro || '片尾') + ' → ' + title;
                };
                refreshSeriesKeyHint();
                const allHmsInputs = [introH, introM, introS, outroH, outroM, outroS].filter(Boolean);
                allHmsInputs.forEach((inp) => {
                    try {
                        inp.style.pointerEvents = 'auto';
                        inp.style.touchAction = 'manipulation';
                        inp.removeAttribute('readonly');
                        inp.removeAttribute('disabled');
                    } catch (_) {}
                    ['touchstart', 'touchend', 'touchmove', 'mousedown', 'mouseup', 'click', 'pointerdown', 'pointerup', 'keydown', 'keyup', 'keypress', 'input', 'compositionstart', 'compositionend', 'focus', 'blur'].forEach((evt) => {
                        inp.addEventListener(evt, (e) => { try { e.stopPropagation(); } catch (_) {} }, true);
                    });
                    inp.addEventListener('focus', () => {
                        try { setTimeout(() => { try { inp.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (_) {} }, 120); } catch (_) {}
                        try { inp.select(); } catch (_) {}
                    });
                });
                const fillHms = (hEl, mEl, sEl, sec) => {
                    const p = seriesHmsFromSec(sec);
                    if (hEl) hEl.value = p.h > 0 ? String(p.h) : '';
                    if (mEl) mEl.value = (p.h > 0 || p.m > 0 || p.s > 0) ? String(p.m) : '';
                    if (sEl) sEl.value = (p.h > 0 || p.m > 0 || p.s > 0) ? String(p.s) : '';
                    // 有值时分秒都显示数字，含 0
                    if (sec > 0) {
                        if (hEl) hEl.value = String(p.h);
                        if (mEl) mEl.value = String(p.m);
                        if (sEl) sEl.value = String(p.s);
                    }
                };
                const syncSeriesInputs = () => {
                    const cur = getSeriesSkip() || {};
                    fillHms(introH, introM, introS, cur.intro || 0);
                    fillHms(outroH, outroM, outroS, cur.outro || 0);
                };
                syncSeriesInputs();
                // 自定义时间区折叠
                (() => {
                    const foldHead = dialog.querySelector('#ui-series-edit-fold');
                    const foldBody = dialog.querySelector('#ui-series-edit-body');
                    const foldArrow = dialog.querySelector('#ui-series-edit-arrow');
                    const foldCount = dialog.querySelector('#ui-series-edit-count');
                    if (!foldHead || !foldBody) return;
                    let open = true;
                    let last = 0;
                    try { open = GM_getValue('gt_series_edit_fold', true) !== false; } catch (_) { open = true; }
                    const set = (v, save) => {
                        open = !!v;
                        foldBody.style.setProperty('display', open ? 'block' : 'none', 'important');
                        if (foldArrow) foldArrow.textContent = open ? '\u25be' : '\u25b8';
                        if (foldCount) foldCount.textContent = i18n.seriesEditCount || '';
                        foldHead.setAttribute('data-open', open ? '1' : '0');
                        if (save) { try { GM_setValue('gt_series_edit_fold', open); } catch (_) {} }
                    };
                    const onToggle = (e) => {
                        try { e.preventDefault(); e.stopPropagation(); } catch (_) {}
                        const now = Date.now();
                        if (now - last < 450) return;
                        last = now;
                        set(!open, true);
                    };
                    foldHead.setAttribute('role', 'button');
                    foldHead.setAttribute('tabindex', '0');
                    foldHead.addEventListener('pointerup', onToggle, { passive: false });
                    foldHead.addEventListener('click', onToggle);
                    set(open, false);
                })();
                const doSeriesSave = () => {
                    const pairs = [
                        ['intro', introH, introM, introS],
                        ['outro', outroH, outroM, outroS]
                    ];
                    let changed = false;
                    for (const [field, hEl, mEl, sEl] of pairs) {
                        if (seriesFieldsEmpty(hEl, mEl, sEl)) {
                            const key = getSeriesKey();
                            if (key) { clearSeriesSkipField(key, field); changed = true; }
                            continue;
                        }
                        const sec = seriesSecFromHms(hEl, mEl, sEl);
                        if (isNaN(sec)) { try { showMsg(i18n.timeBad); } catch (err) {} return; }
                        if (sec <= 0) {
                            const key = getSeriesKey();
                            if (key) { clearSeriesSkipField(key, field); changed = true; }
                        } else if (!setSeriesSkip(field, sec)) {
                            try { showMsg(i18n.noSeries); } catch (err) {}
                            return;
                        } else {
                            changed = true;
                        }
                    }
                    syncSeriesInputs();
                    renderSeries();
                    try { showMsg(changed ? i18n.timeOk : (i18n.timeCleared || i18n.timeOk)); } catch (err) {}
                };
                const saveBtn = dialog.querySelector('#ui-series-save');
                if (saveBtn) {
                    const onSave = (e) => { try { e.preventDefault(); e.stopPropagation(); } catch (_) {} doSeriesSave(); };
                    saveBtn.addEventListener('click', onSave);
                    saveBtn.addEventListener('touchend', onSave, { passive: false });
                }
                allHmsInputs.forEach((inp) => {
                    inp.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter') { try { e.preventDefault(); e.stopPropagation(); } catch (_) {} doSeriesSave(); }
                    });
                });
            }
            const add = (raw) => {
                const incoming = wlParseHostsText(raw);
                if (!incoming.length) { try { showMsg(i18n.wlBad); } catch (err) {} return; }
                const arr = wlList().slice();
                let added = 0;
                incoming.forEach((h) => { if (!hostInBuiltinWhitelist(h) && arr.indexOf(h) < 0) { arr.push(h); added++; } });
                wlWrite(arr);
                if (inputEl) inputEl.value = '';
                render();
                try { showMsg(added ? i18n.wlAdded.replace('{n}', added) : i18n.wlExists); } catch (err) {}
            };
            const addBtn = dialog.querySelector('#ui-wl-add');
            if (addBtn) addBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); add(inputEl ? inputEl.value : ''); });
            const curBtn = dialog.querySelector('#ui-wl-addcur');
            if (curBtn) curBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); add(location.hostname); });
            const expBtn = dialog.querySelector('#ui-wl-export');
            if (expBtn) expBtn.addEventListener('click', (e) => {
                e.preventDefault(); e.stopPropagation();
                const list = wlList().slice(); GT_BUILTIN_WL.forEach((h) => { if (list.indexOf(h) < 0) list.push(h); });
                if (!list.length) { try { showMsg(i18n.wlEmptyList); } catch (err) {} return; }
                try { wlDownloadText('video-site-whitelist.txt', '# 视频站白名单（每行一个域名，导入时 # 行会忽略）\n' + list.join('\n') + '\n'); showMsg(i18n.wlExportOk.replace('{n}', list.length)); }
                catch (err) { try { showMsg(i18n.wlExportFail.replace('{e}', err.message)); } catch (err2) {} }
            });
            const impBtn = dialog.querySelector('#ui-wl-import');
            if (impBtn) impBtn.addEventListener('click', (e) => {
                e.preventDefault(); e.stopPropagation();
                if (inputEl && inputEl.value.trim()) { add(inputEl.value); return; }
                if (fileEl) fileEl.click();
            });
            if (fileEl) fileEl.addEventListener('change', () => {
                const f = fileEl.files && fileEl.files[0];
                if (!f) return;
                const reader = new FileReader();
                reader.onload = () => {
                    const txt = String(reader.result || '');
                    let str = txt;
                    try {
                        const j = JSON.parse(txt);
                        const arr = Array.isArray(j) ? j : (j && Array.isArray(j.hosts) ? j.hosts : (j && Array.isArray(j.customHosts) ? j.customHosts : null));
                        if (arr) str = arr.join('\n');
                    } catch (err) {}
                    add(str);
                };
                reader.onerror = () => { try { showMsg(i18n.wlReadFail); } catch (err) {} };
                try { reader.readAsText(f); } catch (err) {}
                try { fileEl.value = ''; } catch (err) {}
            });
            render();
        })();

        /* ===== 云存储（WebDAV 直传）：填地址 + 用户名 + 口令，上传 / 恢复全部设置 ===== */
        (function () {
            const CLOUD_KEY = 'h5_cloud_sync';
            const APP = 'html5-video';
            const elUrl = dialog.querySelector('#ui-cloud-url');
            const elUser = dialog.querySelector('#ui-cloud-user');
            const elPass = dialog.querySelector('#ui-cloud-pass');
            const btnUp = dialog.querySelector('#ui-cloud-up');
            const btnDown = dialog.querySelector('#ui-cloud-down');
            const elSt = dialog.querySelector('#ui-cloud-status');
            if (!elUrl || !btnUp || !btnDown) return;
            const say = (t) => { if (elSt) elSt.textContent = t || ''; };
            const readCfg = () => { try { const o = JSON.parse(GM_getValue(CLOUD_KEY, '') || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; } };
            const writeCfg = (o) => { try { GM_setValue(CLOUD_KEY, JSON.stringify(o || {})); } catch (e) {} };
            const saved = readCfg();
            elUrl.value = saved.url || '';
            elUser.value = saved.user || '';
            elPass.value = saved.pass || '';
            const remember = () => { writeCfg({ url: (elUrl.value || '').trim(), user: (elUser.value || '').trim(), pass: elPass.value || '' }); };
            elUrl.addEventListener('change', remember);
            elUser.addEventListener('change', remember);
            elPass.addEventListener('change', remember);
            const keep = (k) => !!k && k !== CLOUD_KEY && (k === 'remberRate' || k.indexOf('gt_') === 0);
            const collect = () => {
                const data = {};
                let keys = [];
                try { if (typeof GM_listValues === 'function') keys = GM_listValues() || []; } catch (e) { keys = []; }
                if (!keys.length) {
                    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (keep(k)) keys.push(k); } } catch (e) {}
                }
                keys.forEach((k) => {
                    if (!keep(k)) return;
                    let v = null;
                    try { v = GM_getValue(k, null); } catch (e) { v = null; }
                    if (v !== null && v !== undefined) data[k] = v;
                });
                return { app: APP, schema: 1, exportedAt: new Date().toISOString(), platform: 'mobile', data: data };
            };
            const restore = (obj) => {
                if (!obj || typeof obj !== 'object') return -2;
                if (obj.app && obj.app !== APP) return -2;
                const data = (obj.data && typeof obj.data === 'object') ? obj.data : null;
                if (!data) return -1;
                let n = 0;
                Object.keys(data).forEach((k) => {
                    if (!keep(k)) return;
                    try { GM_setValue(k, data[k]); n++; } catch (e) {}
                });
                return n;
            };
            const b64 = (s) => { try { return btoa(unescape(encodeURIComponent(s))); } catch (e) { return ''; } };
            const headers = (cfg) => {
                const h = { 'Content-Type': 'application/json; charset=utf-8' };
                const u = (cfg.user || '').trim();
                if (u) h.Authorization = 'Basic ' + b64(u + ':' + (cfg.pass || ''));
                return h;
            };
            const req = (opts) => new Promise((resolve) => {
                if (typeof GM_xmlhttpRequest !== 'function') { resolve({ ok: false, err: i18n.cloudNoXhr }); return; }
                try {
                    GM_xmlhttpRequest({
                        method: opts.method || 'GET',
                        url: opts.url,
                        headers: opts.headers || {},
                        data: opts.data,
                        timeout: 20000,
                        onload: (r) => resolve({ ok: r.status >= 200 && r.status < 300, status: r.status, data: r.responseText || '' }),
                        onerror: () => resolve({ ok: false, err: i18n.cloudNet }),
                        ontimeout: () => resolve({ ok: false, err: i18n.cloudTimeout })
                    });
                } catch (e) { resolve({ ok: false, err: i18n.cloudNet }); }
            });
            const cfgNow = () => { remember(); return { url: (elUrl.value || '').trim(), user: (elUser.value || '').trim(), pass: elPass.value || '' }; };
            // 地址含中文 / 空格时做百分号编码（已编码的 %XX 原样保留）
            const encUrl = (u) => {
                u = String(u || '').trim();
                if (!/[^\x00-\x7F]/.test(u)) return u;
                try { return encodeURI(u); } catch (e) { return u; }
            };
            const brief = (s) => {
                s = String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
                return s.length > 90 ? s.slice(0, 90) + '…' : s;
            };
            // 失败原因：带上服务器返回的原文，便于定位 400 一类问题
            const fail = (r) => (r && r.err ? r.err : (r && r.status ? 'HTTP ' + r.status : '')) + (r && r.data ? ' · ' + brief(r.data) : '');
            const word = (code) => {
                if (code === 200 || code === 201 || code === 204 || code === 207 || code === 301 || code === 405) return 'ok';
                if (code === 401) return 'auth-fail';
                if (code === 403) return 'no-permission';
                if (code === 404) return 'missing';
                if (code === 409) return 'conflict';
                return '';
            };
            const parentOf = (u) => {
                const s = String(u || '').split('?')[0];
                const j = s.lastIndexOf('/');
                return j > 7 ? s.slice(0, j + 1) : '';
            };
            /* ---- 多套云端配置：配置 1/2/3 一键切换（各自独立保存，切换后写回主存储）---- */
            (function () {
              var K = 'h5_cloud_slots';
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
              var U = elUrl, UN = elUser, PW = elPass;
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
                try { remember(); } catch (e) {}
                try { say('已切换到配置 ' + (to + 1)); } catch (e) {}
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
            btnUp.addEventListener('click', (e) => {
                e.preventDefault(); e.stopPropagation();
                const c = cfgNow();
                if (!c.url) { say(i18n.cloudNeedUrl); return; }
                const bundle = collect();
                const n = Object.keys(bundle.data).length;
                say(i18n.cloudBusy);
                req({ method: 'PUT', url: encUrl(c.url), headers: headers(c), data: JSON.stringify(bundle, null, 2) }).then((r) => {
                    say(r.ok ? i18n.cloudUpOk.replace('{n}', n) : ('✗ ' + fail(r)));
                });
            });
            btnDown.addEventListener('click', (e) => {
                e.preventDefault(); e.stopPropagation();
                const c = cfgNow();
                if (!c.url) { say(i18n.cloudNeedUrl); return; }
                say(i18n.cloudBusy);
                req({ method: 'GET', url: encUrl(c.url), headers: headers(c) }).then((r) => {
                    if (!r.ok) { say('✗ ' + fail(r)); return; }
                    let obj = null;
                    try { obj = JSON.parse(r.data); } catch (err) { say(i18n.cloudBad); return; }
                    const n = restore(obj);
                    if (n === -2) { say(i18n.cloudBad); return; }
                    if (n <= 0) { say(i18n.cloudEmpty); return; }
                    say(i18n.cloudDownOk.replace('{n}', n));
                });
            });
            const btnDiag = dialog.querySelector('#ui-cloud-diag');
            if (btnDiag) {
                btnDiag.addEventListener('click', (e) => {
                    e.preventDefault(); e.stopPropagation();
                    const c = cfgNow();
                    if (!c.url) { say(i18n.cloudNeedUrl); return; }
                    const base = encUrl(c.url);
                    const dir = parentOf(base);
                    const lines = [i18n.cloudDiagBusy];
                    const render = () => say(lines.join('\n'));
                    render();
                    lines.push('① URL  ' + base);
                    if (!dir) { lines.push('② 地址末尾看不到目录层级'); render(); return; }
                    render();
                    let probe = '';
                    req({ method: 'PROPFIND', url: dir, headers: Object.assign({ Depth: '0' }, headers(c)) })
                        .then((r) => {
                            lines.push('② DIR  ' + dir + '  ' + (r.status || r.err) + ' ' + word(r.status) + (r.data ? '  ' + brief(r.data) : ''));
                            render();
                            if (r.ok || r.status === 405) return true;
                            if (r.status === 400 || r.status === 404 || r.status === 409) {
                                return req({ method: 'MKCOL', url: dir, headers: headers(c) }).then((r2) => {
                                    lines.push('② MKCOL  ' + (r2.status || r2.err) + ' ' + word(r2.status));
                                    render();
                                    return true;   // 目录确认没成功也不阻断，交给 ③ PUT 定论
                                });
                            }
                            lines.push('② 目录探测不通（' + (r.err || '脚本管理器没放行这个请求') + '），不阻断，直接测写入');
                            render();
                            return true;   // 目录探测只作参考，能不能写由 ③ PUT 定论
                        })
                        .then((dirOk) => {
                            if (!dirOk) { lines.push('✗ 目录不可用，先按上面这条处理'); render(); return null; }
                            probe = dir + '__diag-' + Date.now() + '.json';
                            return req({ method: 'PUT', url: probe, headers: headers(c), data: JSON.stringify({ app: 'diag', at: Date.now() }) })
                                .then((r) => {
                                    lines.push('③ PUT  ' + probe.split('/').pop() + '  ' + (r.status || r.err) + ' ' + word(r.status) + (r.data ? '  ' + brief(r.data) : ''));
                                    render();
                                    if (!r.ok) { lines.push('✗ 诊断未通过，先按上面第一条错误处理'); render(); return null; }
                                    return req({ method: 'GET', url: probe + '?t=' + Date.now(), headers: headers(c) }).then((r2) => {
                                        const same = r2.ok && String(r2.data || '').indexOf('"diag"') >= 0;
                                        lines.push('④ GET  ' + (r2.status || r2.err) + '  ' + (same ? 'match' : 'mismatch'));
                                        render();
                                        return req({ method: 'DELETE', url: probe, headers: headers(c) }).then((r3) => {
                                            lines.push('⑤ DEL  ' + (r3.status || r3.err) + ' ' + word(r3.status));
                                            lines.push(same ? '✓ 诊断通过，可以点「上传到云」' : '✗ 诊断未通过，先按上面第一条错误处理');
                                            render();
                                            return null;
                                        });
                                    });
                                });
                        })
                        .catch((err) => { lines.push('× ' + (err && err.message)); render(); });
                });
            }
        })();
        dialog.querySelectorAll('.btn-back-main').forEach(btn => {
            const handler = (e) => { e.preventDefault(); e.stopPropagation(); dialog.classList.remove('show-pb', 'show-ges', 'show-float'); setGtView('main'); };
            btn.addEventListener('click', handler);
            btn.addEventListener('touchend', handler);
        });
        const floatCbs = dialog.querySelectorAll('.gt-float-cb');
        const updateFloatCbState = () => {
            let checkedCount = Array.from(floatCbs).filter(c => c.checked).length;
            floatCbs.forEach(c => { if (!c.checked) c.disabled = (checkedCount >= 4); });
            draftState.floatIcons = Array.from(floatCbs).filter(c => c.checked).map(c => c.value);
        };
        floatCbs.forEach(cb => cb.addEventListener('change', updateFloatCbState));
        updateFloatCbState();
        dialog.querySelector('#ui-float-site').addEventListener('change', e => { draftState.floatSiteOnly = e.target.checked; });
        const pushPbState = () => {
            pbCssVars(dialog, { color: draftState.pbColor, color2: draftState.pbColor2, grad: draftState.pbGrad, height: draftState.pbHeight });
            dialog.style.setProperty('--gt-pb-color', draftState.pbColor);
            const c2Row = dialog.querySelector('#ui-pb-color2-row');
            if (c2Row) c2Row.style.opacity = draftState.pbGrad === false ? '0.4' : '1';
            dialog.querySelector('#ui-pb-swatches').innerHTML = TT(renderSwatches());
            bindSwatchEvents(); 
            broadcastMsg({ type: 'gt_pb_update', win: draftState.pbWin, fs: draftState.pbFs, color: draftState.pbColor, color2: draftState.pbColor2, grad: draftState.pbGrad, height: draftState.pbHeight, opacity: draftState.pbOpacity, pos: draftState.pbPos });
        };
        const applyArr = () => { broadcastMsg({ type: 'gt_col_update' }); };
        dialog.querySelector('#ui-btn-layout').addEventListener('change', e => { draftState.btnLayout = parseInt(e.target.value, 10) || 0; applyArr(); });
        const bindMargin = (id, valId, key) => { const el = dialog.querySelector('#' + id); const val = dialog.querySelector('#' + valId); if (!el) return; el.addEventListener('input', e => { draftState[key] = parseInt(e.target.value, 10) || 0; if (val) val.innerText = draftState[key]; applyArr(); }); };
        bindMargin('ui-btn-ml', 'ui-btn-ml-val', 'btnML');
        bindMargin('ui-btn-mr', 'ui-btn-mr-val', 'btnMR');
        bindMargin('ui-btn-mt', 'ui-btn-mt-val', 'btnMT');
        bindMargin('ui-info-mr', 'ui-info-mr-val', 'infoMR');
        bindMargin('ui-info-mt', 'ui-info-mt-val', 'infoMT');
        dialog.querySelectorAll('.gt-btn-vis-cb').forEach(cb => cb.addEventListener('change', e => { draftState.btnVis[e.target.value] = e.target.checked; applyArr(); }));
        dialog.querySelectorAll('.gt-info-vis-cb').forEach(cb => cb.addEventListener('change', e => { draftState.infoVis[e.target.value] = e.target.checked; applyArr(); }));
        dialog.querySelector('#ui-pb-win').addEventListener('change', (e) => { draftState.pbWin = e.target.checked; pushPbState(); });
        dialog.querySelector('#ui-pb-fs').addEventListener('change', (e) => { draftState.pbFs = e.target.checked; pushPbState(); });
        dialog.querySelector('#ui-pb-pos').addEventListener('change', (e) => { draftState.pbPos = e.target.value === 'top' ? 'top' : 'bottom'; pushPbState(); });
        dialog.querySelector('#ui-pb-site').addEventListener('change', (e) => { draftState.pbSiteOnly = e.target.checked; });
        
        const pbColorInput = dialog.querySelector('#ui-pb-color');
        pbColorInput.addEventListener('input', (e) => { draftState.pbColor = e.target.value; pushPbState(); });
        const pbOpaInput = dialog.querySelector('#ui-pb-opacity');
        const pbOpaVal = dialog.querySelector('#ui-pb-opa-val');
        pbOpaInput.addEventListener('input', (e) => {
            draftState.pbOpacity = parseFloat(e.target.value);
            pbOpaVal.innerText = Math.round(draftState.pbOpacity * 100);
            pushPbState();
        });
        // v112.5：渐变色开关 / 渐变第二色 / 进度条宽度
        dialog.querySelector('#ui-pb-grad').addEventListener('change', (e) => {
            draftState.pbGrad = e.target.checked;
            pushPbState();
        });
        dialog.querySelector('#ui-pb-color2').addEventListener('input', (e) => {
            draftState.pbColor2 = e.target.value;
            pushPbState();
        });
        const pbHInput = dialog.querySelector('#ui-pb-height');
        const pbHVal = dialog.querySelector('#ui-pb-h-val');
        pbHInput.addEventListener('input', (e) => {
            let v = parseInt(e.target.value, 10);
            if (!isFinite(v)) v = PB_HEIGHT_DEF;
            v = Math.max(PB_HEIGHT_MIN, Math.min(PB_HEIGHT_MAX, v));
            draftState.pbHeight = v;
            pbHVal.innerText = v;
            pushPbState();
        });
        const bindSwatchEvents = () => {
            dialog.querySelectorAll('.gt-swatch').forEach(sw => {
                sw.addEventListener('click', (e) => {
                    draftState.pbColor = e.target.dataset.color;
                    draftState.pbOpacity = parseFloat(e.target.dataset.opacity);
                    pbColorInput.value = draftState.pbColor;
                    pbOpaInput.value = draftState.pbOpacity;
                    pbOpaVal.innerText = Math.round(draftState.pbOpacity * 100);
                    pushPbState();
                });
            });
        };
        bindSwatchEvents();
        dialog.querySelector('#ui-resume').addEventListener('change', (e) => { draftState.resume = e.target.checked; });
        dialog.querySelector('#ui-adblock').addEventListener('change', (e) => { draftState.adblock = e.target.checked; toggleAdBlockStyles(draftState.adblock); });
        dialog.querySelector('#ui-boost').addEventListener('change', (e) => { draftState.boost = e.target.checked; });
        dialog.querySelector('#ui-ambient').addEventListener('change', (e) => { draftState.ambient = e.target.checked; broadcastMsg({ type: 'gt_ambient_update', val: draftState.ambient }); });
        dialog.querySelector('#ui-buf').addEventListener('change', (e) => { draftState.buf = parseInt(e.target.value); });
        dialog.querySelector('#ui-xmode').addEventListener('change', (e) => { 
            draftState.xmode = parseInt(e.target.value); 
            broadcastMsg({ type: 'gt_xmode_update', val: draftState.xmode }); 
        });
        const marginSlider = dialog.querySelector('#ui-margin');
        const marginVal = dialog.querySelector('#ui-margin-val');
        marginSlider.addEventListener('input', (e) => {
            draftState.margin = parseInt(e.target.value);
            marginVal.innerText = draftState.margin;
            document.documentElement.style.setProperty('--gt-margin-x', draftState.margin + 'px', 'important');
            broadcastMsg({ type: 'gt_margin_update', val: draftState.margin, save: false });
        });
        ['dblSeek', 'dblFs', 'long', 'swpSeek', 'swpVol', 'swpBri', 'pinch'].forEach(k => {
            dialog.querySelector(`#ui-ges-${k}`).addEventListener('change', e => { draftState.ges[k] = e.target.checked; });
        });
        dialog.querySelector('#ui-ges-site').addEventListener('change', e => { draftState.gesSiteOnly = e.target.checked; });
        const closeAndRevert = () => {
            toggleAdBlockStyles(originalState.adblock);
            broadcastMsg({ type: 'gt_xmode_update', val: originalState.xmode });
            document.documentElement.style.setProperty('--gt-margin-x', originalState.margin + 'px', 'important');
            broadcastMsg({ type: 'gt_margin_update', val: originalState.margin, save: false });
            broadcastMsg({ type: 'gt_ambient_update', val: originalState.ambient });
            
            broadcastMsg({ type: 'gt_pb_update', win: originalState.pbWin, fs: originalState.pbFs, color: originalState.pbColor, color2: originalState.pbColor2, grad: originalState.pbGrad, height: originalState.pbHeight, opacity: originalState.pbOpacity, pos: originalState.pbPos });
            GM_setValue('gt_btn_vis', originalState.btnVis);
            GM_setValue('gt_info_vis', originalState.infoVis);
            GM_setValue('gt_btn_layout', originalState.btnLayout);
            GM_setValue('gt_btn_ml', originalState.btnML);
            GM_setValue('gt_btn_mr', originalState.btnMR);
            GM_setValue('gt_btn_mt', originalState.btnMT);
            GM_setValue('gt_info_mr', originalState.infoMR);
            GM_setValue('gt_info_mt', originalState.infoMT);
            broadcastMsg({ type: 'gt_col_update' });
            
            broadcastMsg({ type: 'gt_force_show_ui', show: false });
            overlay.remove();
        };
        const saveAndClose = () => {
            GM_setValue('gt_resume_playback', draftState.resume);
            GM_setValue('gt_block_ads', draftState.adblock);
            GM_setValue('gt_vol_boost', draftState.boost);
            GM_setValue('gt_buffer_sec', draftState.buf);
            setSiteAmbient(draftState.ambient);
            setSiteXMode(draftState.xmode);
            setSiteMargin(draftState.margin);
            
            GM_setValue('gt_pb_windowed', draftState.pbWin);
            GM_setValue('gt_pb_fullscreen', draftState.pbFs);
            GM_setValue('gt_pb_pos', draftState.pbPos);
            GM_setValue('gt_btn_vis', draftState.btnVis);
            GM_setValue('gt_info_vis', draftState.infoVis);
            GM_setValue('gt_btn_layout', draftState.btnLayout);
            GM_setValue('gt_btn_ml', draftState.btnML);
            GM_setValue('gt_btn_mr', draftState.btnMR);
            GM_setValue('gt_btn_mt', draftState.btnMT);
            GM_setValue('gt_info_mr', draftState.infoMR);
            GM_setValue('gt_info_mt', draftState.infoMT);
            if (draftState.pbSiteOnly) {
                pbSites[host] = { color: draftState.pbColor, opacity: draftState.pbOpacity, grad: draftState.pbGrad !== false, color2: draftState.pbColor2, height: draftState.pbHeight };
                GM_setValue('gt_pb_sites', pbSites);
            } else {
                delete pbSites[host];
                GM_setValue('gt_pb_sites', pbSites);
                GM_setValue('gt_pb_color', draftState.pbColor);
                GM_setValue('gt_pb_opacity', draftState.pbOpacity);
                GM_setValue('gt_pb_grad', draftState.pbGrad !== false);
                GM_setValue('gt_pb_color2', draftState.pbColor2);
                GM_setValue('gt_pb_height', draftState.pbHeight);
            }
            if (draftState.gesSiteOnly) {
                sGesMap[host] = draftState.ges;
                GM_setValue('gt_gestures_sites', sGesMap);
            } else {
                delete sGesMap[host];
                GM_setValue('gt_gestures_sites', sGesMap);
                GM_setValue('gt_gestures_global', draftState.ges);
            }
            if (draftState.floatSiteOnly) {
                sFloatMap[host] = draftState.floatIcons;
                GM_setValue('gt_float_sites', sFloatMap);
            } else {
                delete sFloatMap[host];
                GM_setValue('gt_float_sites', sFloatMap);
                GM_setValue('gt_float_global', draftState.floatIcons);
            }
            const defaultPreset = { c: CFG.progressBarColor.toUpperCase(), o: 0.9 };
            let newHist = { c: draftState.pbColor.toUpperCase(), o: draftState.pbOpacity };
            
            if (!(newHist.c === defaultPreset.c && newHist.o === defaultPreset.o)) {
                pbHistory = pbHistory.filter(h => !(h.c === newHist.c && h.o === newHist.o));
                pbHistory.unshift(newHist);
                if (pbHistory.length > 7) pbHistory.pop(); 
            }
            GM_setValue('gt_pb_history', pbHistory);
            applyBufferSetting();
            isAmbientEnabled = draftState.ambient;
            applyXModeCss(); 
            broadcastMsg({ type: 'gt_margin_update', val: draftState.margin, save: true });
            
            broadcastMsg({ type: 'gt_force_show_ui', show: false });
            overlay.remove();
            
            syncAllFloatBars();
            document.querySelectorAll('video').forEach(v => { if (v.gtUI && v.gtRoot) updateUIState(v.gtRoot, v); });
            
            showMsg(i18n.btnClose, targetV);
        };
        dialog.querySelectorAll('.ui-close-btn').forEach(btn => {
            btn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); saveAndClose(); });
            btn.addEventListener('touchend', (e) => { e.preventDefault(); e.stopPropagation(); saveAndClose(); });
        });
        
        ['touchstart', 'touchmove', 'touchend', 'click', 'dblclick', 'mousedown', 'mouseup'].forEach(evt => {
            dialog.addEventListener(evt, (e) => {
                try {
                    const t = e.target;
                    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || (t.closest && t.closest('input,textarea,select')))) {
                        e.stopPropagation();
                        return;
                    }
                } catch (_) {}
                e.stopPropagation();
            });
        });
        ['touchend', 'mouseup', 'click'].forEach(evt => {
            overlay.addEventListener(evt, (e) => {
                if (e.target === overlay) { e.preventDefault(); e.stopPropagation(); closeAndRevert(); }
            }, { capture: true, passive: false });
        });
    };
    // 剧集片头/片尾菜单
    const getActiveVideoForMenu = () => {
        if (targetV && document.contains(targetV)) return targetV;
        let best = null, maxA = 0;
        document.querySelectorAll('video').forEach(v => {
            if (v.offsetWidth > 0 && v.offsetHeight > 0) {
                const a = v.offsetWidth * v.offsetHeight;
                if (a > maxA) { maxA = a; best = v; }
            }
        });
        return best;
    };
    MP.reg(() => i18n.menuSetIntro || '📌 记录片头结束点', () => {
        const v = getActiveVideoForMenu();
        if (!v) { alert(i18n.noVideo || '未找到视频'); return; }
        if (!getSeriesKey()) { showMsg(i18n.noSeries || '无法识别剧名', v); return; }
        if (setSeriesSkip('intro', v.currentTime)) {
            showMsg((i18n.setIntroOk || '已记录片头结束: ') + formatTime(v.currentTime), v);
        }
    });
    MP.reg(() => i18n.menuSetOutro || '📌 记录片尾开始点', () => {
        const v = getActiveVideoForMenu();
        if (!v) { alert(i18n.noVideo || '未找到视频'); return; }
        if (!getSeriesKey()) { showMsg(i18n.noSeries || '无法识别剧名', v); return; }
        if (setSeriesSkip('outro', v.currentTime)) {
            showMsg((i18n.setOutroOk || '已记录片尾开始: ') + formatTime(v.currentTime), v);
        }
    });
    const toggleOrientation = () => { 
        if (!screen.orientation) { showMsg('Rotation not supported', targetV); return; }
        const dir = screen.orientation.type.startsWith('landscape') ? 'portrait' : 'landscape';
        if (screen.orientation.lock) {
            screen.orientation.lock(dir).then(() => { showMsg('Rotated', targetV); }).catch(()=>{
                try { window.top.postMessage({ type: 'gt_lock_orientation', dir: dir }, '*'); showMsg('Rotate request sent', targetV); } catch(e){}
            });
        } else {
            showMsg('Lock API missing', targetV);
        }
    };
    const getUICss = (S, uid, isNativeFull = false) => {
        const TS = S > 1.0 ? S * 0.75 : S;  
        const FS = S > 1.0 ? S * 0.5 : 1.0; 
        const nativeProgStyle = isNativeFull ? `height: 6px !important; bottom: env(safe-area-inset-bottom, 2px) !important;` : ``;
        const offX = `calc(${10 * S}px + var(--gt-margin-x, 0px))`;
        const fsOffX = `calc(20px + var(--gt-margin-x, 0px))`;
        return `
        #${uid} { position: absolute !important; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none !important; z-index: 2147483647 !important; }
        #${uid} .gt-mini-progress { position: absolute; bottom: 0; left: 0; width: 100%; height: var(--gt-pb-h, 3px); background: rgba(255,255,255,0.15); z-index: 2147483640; pointer-events: auto; overflow: visible; transition: height 0.2s, opacity 0.3s; box-shadow: 0 -1px 1px rgba(0,0,0,0.2); ${nativeProgStyle} opacity: var(--gt-pb-opacity, 0.9) !important; display: var(--gt-pb-display-w, block) !important; }
        #${uid} .gt-mini-progress .gt-ab-marker-a, #${uid} .gt-mini-progress .gt-ab-marker-b { position: absolute; top: -1px; width: 3px; height: calc(100% + 2px); background: var(--gt-ab-color, #00FFCC) !important; border-radius: 2px; z-index: 30; pointer-events: none; box-shadow: 0 0 6px var(--gt-ab-color, #00FFCC) !important; transition: left 0.1s; }
        
        #${uid} .gt-mini-progress .gt-buffer { position: absolute; height: 100%; left: 0; top: 0; width: 0%; transition: width 0.2s linear; z-index: 15; background: rgba(255,255,255,0.4) !important; border-right: 1px solid rgba(255,255,255,0.9); box-shadow: 1px 0 3px rgba(0,0,0,0.5); pointer-events: none; }
        #${uid} .gt-mini-progress .gt-fill { position: relative; height: 100%; width: 0%; transition: width 0.1s linear; z-index: 20; background-image: var(--gt-pb-fill, linear-gradient(90deg, var(--gt-pb-color, ${CFG.progressBarColor}) 0%, var(--gt-pb-color-2, ${PB_COLOR2_DEF}) 100%)) !important; background-color: var(--gt-pb-solid, transparent) !important; background-size: 100vw 100% !important; background-repeat: no-repeat !important; box-shadow: 0 0 4px var(--gt-pb-color, ${CFG.progressBarColor}) !important; }
        #${uid} .gt-mini-progress .gt-seek-marker { position: absolute; top: -1px; width: 2px; height: calc(100% + 2px); background: #fff !important; z-index: 25; pointer-events: none; box-shadow: 0 0 6px #fff !important; transition: left 0.1s, opacity 0.2s; }
        #${uid} .gt-mini-progress .gt-intro-marker, #${uid} .gt-mini-progress .gt-outro-marker { position: absolute; top: -7px; width: 14px; height: calc(100% + 14px); margin-left: -6px; background: transparent !important; z-index: 26; pointer-events: none !important; display: none; } 
        #${uid} .gt-mini-progress .gt-intro-marker::after, #${uid} .gt-mini-progress .gt-outro-marker::after { content: ""; position: absolute; left: 6px; top: 0; width: 2px; height: 100%; background: #FF0000 !important; }
        :fullscreen #${uid} .gt-mini-progress, .gt-fullscreen-active #${uid} .gt-mini-progress { height: calc(var(--gt-pb-h, 3px) * 1.5) !important; display: var(--gt-pb-display-f, block) !important; }
        #${uid} .gt-mini-progress.gt-pos-top { top: 0 !important; bottom: auto !important; box-shadow: 0 1px 1px rgba(0,0,0,0.2) !important; }
        
        #${uid} .gt-lock-shield { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 2147483645; background: rgba(0,0,0,0); touch-action: none; display: none; pointer-events: auto; }
        :fullscreen #${uid} .gt-lock-shield, .gt-fullscreen-active #${uid} .gt-lock-shield { position: fixed !important; top: 0 !important; left: 0 !important; width: 100vw !important; height: 100vh !important; }
        
        #${uid} .gt-btn-base { position: absolute; width: ${26 * S}px; height: ${26 * S}px; display: flex; align-items: center; justify-content: center; z-index: 2147483647; opacity: 0; pointer-events: none; transition: opacity 0.3s ease, transform 0.15s ease; border: none; border-radius: 50%; background: rgba(0,0,0,0.45); color: #fff; filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.8)); }
        #${uid} .gt-btn-base * { pointer-events: none !important; }
        #${uid} .gt-btn-base svg { width: ${15 * S}px; height: ${15 * S}px; transition: all 0.2s ease; transform-origin: center center; fill: none !important; stroke: currentColor !important; stroke-width: 2 !important; stroke-linecap: round !important; stroke-linejoin: round !important; }
        #${uid} .gt-btn-base svg * { fill: none !important; stroke: currentColor !important; stroke-width: 2 !important; stroke-linecap: round !important; stroke-linejoin: round !important; }
        
        #${uid} .gt-btn-base span { white-space: nowrap !important; display: inline-block; padding: 0 2px; min-width: max-content; font-size: ${11 * S}px; font-weight: 800; font-family: system-ui; letter-spacing: 0.5px; transform-origin: center center; }
        
        #${uid}.gt-ui-visible .gt-btn-base { opacity: 0.65 !important; pointer-events: auto !important; }
        #${uid}.gt-ui-visible .gt-btn-base.hidden-by-state { display: none !important; pointer-events: none !important; }
        
        #${uid}:not(.gt-ui-visible) .gt-info-mode { opacity: 0.3 !important; pointer-events: auto !important; }
        #${uid} .gt-btn-base:active { opacity: 0.9 !important; color: #fff; }
        #${uid}.gt-force-show .gt-btn-base { opacity: 0.8 !important; pointer-events: none !important; }
        
        #${uid} .gt-toggle-btn { position: absolute; width: auto !important; height: ${26 * S}px; min-width: ${26 * S}px; padding: 0 ${8 * S}px; border-radius: 99px; background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.15); display: flex; align-items: center; justify-content: center; z-index: 2147483648; touch-action: none; color: #fff; pointer-events: auto !important; box-sizing: border-box; transition: opacity 0.3s; }
        #${uid} .gt-toggle-btn svg { width: ${15 * S}px; height: ${15 * S}px; }
        #${uid} .gt-action-row { position: absolute; left: var(--gt-btn-ml, 4px); right: var(--gt-btn-mr, 4px); top: var(--gt-btn-mt, 40px); display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; align-items: center; z-index: 2147483647; pointer-events: none; opacity: 0; transition: opacity 0.25s ease; }
        #${uid} .gt-action-row.gt-btn-single { flex-wrap: nowrap; overflow: hidden; justify-content: flex-start; }
        #${uid}.gt-ui-visible .gt-action-row { opacity: 1; }
        #${uid}.gt-force-show .gt-action-row { opacity: 1; }
        #${uid} .gt-action-row .gt-btn-base { position: static !important; flex: 0 0 auto; margin: 0 !important; opacity: 0.85 !important; pointer-events: auto !important; }
        #${uid} .gt-action-row .gt-toggle-btn { position: static !important; }
        #${uid} .gt-action-row .gt-btn-base.gt-col-hidden,
        #${uid} .gt-action-row .gt-btn-base.hidden-by-state { display: none !important; }
        #${uid} .gt-toggle-btn span { font-size: ${11 * S}px; font-weight: 800; font-family: system-ui; font-variant-numeric: tabular-nums; line-height: 1; white-space: nowrap !important; padding: 0 !important; }
        #${uid} .gt-info-mode { background: transparent !important; color: #fff !important; text-shadow: 0 1px 2px rgba(0,0,0,0.8); border: none !important; }
        #${uid} .gt-classic-mode { background: transparent !important; color: #fff !important; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.8)); border: none !important; }
        /* 多彩功能钮：各钮分色背景，图标保持白色 */
        #${uid} .gt-rotate-btn { background: rgba(74,144,226,.78) !important; }
        #${uid} .gt-seek-mode-btn { background: rgba(23,184,166,.78) !important; }
        #${uid} .gt-seek-val-btn { background: rgba(18,165,184,.78) !important; }
        #${uid} .gt-jump-btn { background: rgba(155,107,211,.78) !important; }
        #${uid} .gt-fit-btn { background: rgba(232,137,58,.78) !important; }
        #${uid} .gt-intro-btn { background: rgba(226,106,155,.78) !important; }
        #${uid} .gt-outro-btn { background: rgba(216,74,122,.78) !important; }
        #${uid} .gt-reset-speed-btn { background: rgba(76,175,80,.78) !important; }
        #${uid} .gt-ab-btn { background: rgba(176,122,69,.78) !important; }
        #${uid} .gt-abc-btn { background: rgba(150,110,55,.78) !important; }
        #${uid} .gt-shot-btn { background: rgba(63,167,214,.78) !important; }
        #${uid} .gt-pip-btn { background: rgba(91,124,250,.78) !important; }
        #${uid} .gt-lock-btn { background: rgba(124,111,176,.78) !important; }
        #${uid} .gt-mode-btn { background: rgba(201,162,59,.78) !important; }
        #${uid} .gt-reset-zoom-btn { background: rgba(78,141,156,.78) !important; }
        #${uid} .gt-xmode-btn { background: rgba(111,177,232,.78) !important; }
        #${uid} .gt-copy-btn { background: rgba(138,148,166,.78) !important; }
        /* 波浪排列：横排状态下功能钮上下交替错开（开关钮不参与） */
        #${uid} .gt-action-row .gt-btn-base:not(.gt-toggle-btn) { transform: none; }
        #${uid} .gt-action-row .gt-btn-base:not(.gt-toggle-btn):nth-child(odd) { transform: translateY(-5px); }
        #${uid} .gt-action-row .gt-btn-base:not(.gt-toggle-btn):nth-child(even) { transform: translateY(5px); }
        #${uid} .gt-action-row.gt-btn-single .gt-btn-base:not(.gt-toggle-btn) { transform: none !important; }
        /* 右侧信息竖列 */
        #${uid} .gt-info-col { position: absolute; top: var(--gt-info-mt, 10px); right: var(--gt-info-mr, 10px); display: flex; flex-direction: column; gap: 6px; align-items: flex-end; z-index: 2147483647; pointer-events: none; opacity: 0; transition: opacity 0.25s ease; }
        #${uid}.gt-ui-visible .gt-info-col { opacity: 1; }
        #${uid}.gt-force-show .gt-info-col { opacity: 1; }
        #${uid} .gt-info-chip { display: flex; align-items: center; justify-content: center; max-width: 46vw; padding: 3px 8px; border-radius: 99px; background: rgba(0,0,0,.45); color: #fff; font-size: 11px; font-weight: 700; font-family: system-ui; font-variant-numeric: tabular-nums; white-space: nowrap; filter: drop-shadow(0 1px 2px rgba(0,0,0,.8)); }
        #${uid} .gt-info-chip svg { width: 14px; height: 14px; }
        #${uid} .gt-info-chip.gt-col-hidden { display: none !important; }
        #${uid} .gt-info-chip[data-info="intro"], #${uid} .gt-info-chip[data-info="outro"] {
            pointer-events: auto !important; cursor: pointer; touch-action: manipulation;
            background: rgba(255,102,153,.35); border: 1px solid rgba(255,102,153,.55);
        }
        
        #${uid}:not(.gt-ui-visible) .gt-classic-mode { opacity: 0 !important; pointer-events: none !important; }
        
        #${uid} .gt-rotate-btn { top: ${10 * S}px; left: ${offX}; }
        #${uid} .gt-seek-mode-btn { top: ${10 * S}px; left: ${offX}; }
        #${uid} .gt-seek-val-btn { top: ${(10 + 28) * S}px; left: ${offX}; }
        #${uid} .gt-jump-btn { top: ${(10 + 56) * S}px; left: ${offX}; }
        #${uid} .gt-fit-btn { top: ${(10 + 84) * S}px; left: ${offX}; }
        #${uid} .gt-intro-btn { top: ${(10 + 112) * S}px; left: ${offX}; }
        
        #${uid} .gt-reset-speed-btn { top: ${(10 + 140) * S}px; left: ${offX}; width: auto !important; padding: 0 ${4 * S}px; }
        #${uid} .gt-ab-btn { top: ${10 * S}px; left: calc(${offX} + ${36 * S}px); width: ${36 * S}px !important; padding: 0 !important; }
        #${uid} .gt-abc-btn { top: ${10 * S}px; left: calc(${offX} + ${(36 + 40) * S}px); width: ${28 * S}px !important; padding: 0 !important; }
        #${uid} .gt-xmode-btn { display: none; }
        #${uid} .gt-shot-btn { top: ${10 * S}px; right: ${offX}; }
        #${uid} .gt-pip-btn { top: ${(10 + 28) * S}px; right: ${offX}; }
        #${uid} .gt-lock-btn { top: calc(50% - ${32 * S}px); right: ${offX}; transform: translateY(-50%); }
        #${uid} .gt-mode-btn { top: calc(50% + ${32 * S}px); right: ${offX}; transform: translateY(-50%); }
        #${uid} .gt-reset-zoom-btn { top: calc(50% + ${62 * S}px); right: ${offX}; transform: translateY(-50%); }
        #${uid} .gt-outro-btn { top: calc(50% + ${92 * S}px); right: ${offX}; transform: translateY(-50%); }
        
        :fullscreen #${uid} .gt-btn-base, .gt-fullscreen-active #${uid} .gt-btn-base { width: ${38 * FS}px !important; height: ${38 * FS}px !important; }
        :fullscreen #${uid}.gt-ui-visible .gt-btn-base, .gt-fullscreen-active #${uid}.gt-ui-visible .gt-btn-base { opacity: 0.5 !important; }
        :fullscreen #${uid}:not(.gt-ui-visible) .gt-info-mode, .gt-fullscreen-active #${uid}:not(.gt-ui-visible) .gt-info-mode { opacity: 0.3 !important; }
        :fullscreen #${uid} .gt-btn-base svg, .gt-fullscreen-active #${uid} .gt-btn-base svg { width: ${22 * FS}px !important; height: ${22 * FS}px !important; }
        :fullscreen #${uid} .gt-btn-base span, .gt-fullscreen-active #${uid} .gt-btn-base span { font-size: ${14 * FS}px !important; }
        :fullscreen #${uid} .gt-toggle-btn, .gt-fullscreen-active #${uid} .gt-toggle-btn { min-width: ${38 * FS}px !important; padding: 0 ${12 * FS}px !important; }
        
        :fullscreen #${uid} .gt-rotate-btn, .gt-fullscreen-active #${uid} .gt-rotate-btn { top: 20px !important; left: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-seek-mode-btn, .gt-fullscreen-active #${uid} .gt-seek-mode-btn { top: calc(20px + ${48 * FS}px) !important; left: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-seek-val-btn, .gt-fullscreen-active #${uid} .gt-seek-val-btn { top: calc(20px + ${96 * FS}px) !important; left: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-jump-btn, .gt-fullscreen-active #${uid} .gt-jump-btn { top: calc(20px + ${144 * FS}px) !important; left: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-fit-btn, .gt-fullscreen-active #${uid} .gt-fit-btn { top: calc(20px + ${192 * FS}px) !important; left: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-intro-btn, .gt-fullscreen-active #${uid} .gt-intro-btn { top: calc(20px + ${240 * FS}px) !important; left: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-copy-btn, .gt-fullscreen-active #${uid} .gt-copy-btn { top: calc(20px + ${288 * FS}px) !important; left: ${fsOffX} !important; }
        
        :fullscreen #${uid} .gt-reset-speed-btn, .gt-fullscreen-active #${uid} .gt-reset-speed-btn { top: calc(20px + ${336 * FS}px) !important; left: ${fsOffX} !important; padding: 0 8px !important; }
        :fullscreen #${uid} .gt-ab-btn, .gt-fullscreen-active #${uid} .gt-ab-btn { top: 20px !important; left: calc(${fsOffX} + ${48 * FS}px) !important; width: ${48 * FS}px !important; padding: 0 !important; }
        :fullscreen #${uid} .gt-abc-btn, .gt-fullscreen-active #${uid} .gt-abc-btn { top: 20px !important; left: calc(${fsOffX} + ${(48 + 54) * FS}px) !important; width: ${36 * FS}px !important; padding: 0 !important; }
        :fullscreen #${uid} .gt-shot-btn, .gt-fullscreen-active #${uid} .gt-shot-btn { top: 20px !important; right: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-pip-btn, .gt-fullscreen-active #${uid} .gt-pip-btn { top: calc(20px + ${48 * FS}px) !important; right: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-xmode-btn, .gt-fullscreen-active #${uid} .gt-xmode-btn { display: flex !important; top: calc(20px + ${96 * FS}px) !important; right: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-lock-btn, .gt-fullscreen-active #${uid} .gt-lock-btn { top: calc(50% - ${35 * FS}px) !important; right: ${fsOffX} !important; transform: translateY(-50%) !important; }
        :fullscreen #${uid} .gt-mode-btn, .gt-fullscreen-active #${uid} .gt-mode-btn { top: calc(50% + ${35 * FS}px) !important; right: ${fsOffX} !important; transform: translateY(-50%) !important; }
        :fullscreen #${uid} .gt-reset-zoom-btn, .gt-fullscreen-active #${uid} .gt-reset-zoom-btn { top: calc(50% + ${75 * FS}px) !important; right: ${fsOffX} !important; transform: translateY(-50%) !important; }
        :fullscreen #${uid} .gt-outro-btn, .gt-fullscreen-active #${uid} .gt-outro-btn { top: calc(50% + ${105 * FS}px) !important; right: ${fsOffX} !important; transform: translateY(-50%) !important; }
        
        #${uid} .gt-seek-msg { 
            position: absolute !important; top: 45% !important; 
            color: rgba(255, 255, 255, 0.95) !important; 
            z-index: 2147483647 !important; 
            pointer-events: none !important; opacity: 0; 
            transition: opacity 0.15s ease-out; 
            display: flex !important; 
            flex-direction: row !important; 
            align-items: center !important; 
            justify-content: center !important; 
            gap: ${6 * TS}px !important; 
            font-family: system-ui, -apple-system, sans-serif !important; 
            white-space: nowrap !important;
            text-shadow: 0 0 ${10 * TS}px rgba(0,0,0,0.8) !important;
        }
        #${uid} .gt-seek-msg.left { left: 15%; transform: translateY(-50%); }
        #${uid} .gt-seek-msg.right { right: 15%; transform: translateY(-50%); }
        #${uid} .gt-seek-msg.show { opacity: 1; }
        #${uid} .gt-seek-text { 
            display: inline-block !important; 
            font-size: ${15 * TS}px !important; 
            font-weight: 500 !important; 
            line-height: 1 !important; 
            vertical-align: middle !important;
        }
        #${uid} .gt-arrows { 
            display: flex !important; 
            align-items: center !important; 
            font-size: ${26 * TS}px !important; 
            font-weight: 400 !important; 
            line-height: ${15 * TS}px !important; 
            height: ${15 * TS}px !important;
            margin-top: ${-4 * TS}px !important; 
        }
        #${uid} .gt-arrows span { 
            display: block !important; 
            line-height: ${15 * TS}px !important; 
            height: ${15 * TS}px !important;
            vertical-align: middle !important;
        }
        #${uid} .gt-toast { position: absolute; top: 10%; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.15); color: #fff; padding: ${4 * TS}px ${10 * TS}px; border-radius: ${4 * TS}px; font: 700 ${14 * TS}px system-ui; z-index: 2147483647; pointer-events: none; opacity: 0; transition: opacity 0.2s; text-shadow: 0 0 ${2 * TS}px #000; border: 1px solid rgba(255,255,255,0.05); }
        #${uid} .gt-toast.show { opacity: 1; }
        
        :fullscreen #${uid} .gt-seek-msg, .gt-fullscreen-active #${uid} .gt-seek-msg { 
            top: 45% !important; 
            gap: ${8 * FS}px !important; 
            text-shadow: 0 0 ${10 * FS}px rgba(0,0,0,0.8), 0 0 ${4 * FS}px rgba(0,0,0,0.6), 0 ${2 * FS}px ${4 * FS}px rgba(0,0,0,0.5) !important; 
        }
        
        :fullscreen #${uid} .gt-seek-text, .gt-fullscreen-active #${uid} .gt-seek-text { 
            font-size: ${20 * FS}px !important; 
            line-height: ${20 * FS}px !important;
            vertical-align: middle !important;
        }
        :fullscreen #${uid} .gt-arrows, .gt-fullscreen-active #${uid} .gt-arrows { 
            font-size: ${30 * FS}px !important; 
            line-height: ${20 * FS}px !important; 
            height: ${20 * FS}px !important;
            margin-top: ${-5 * FS}px !important; 
        }
        :fullscreen #${uid} .gt-toast, .gt-fullscreen-active #${uid} .gt-toast { 
            padding: ${4 * FS}px ${10 * FS}px !important; 
            border-radius: ${4 * FS}px !important; 
            font-size: ${14 * FS}px !important; 
            text-shadow: 0 0 ${2 * FS}px #000 !important; 
        }
        
        #${uid} .gt-col-hidden, :fullscreen #${uid} .gt-col-hidden, .gt-fullscreen-active #${uid} .gt-col-hidden { display: none !important; opacity: 0 !important; pointer-events: none !important; transform: scale(0) !important; z-index: -999 !important; }
        `;
    };
    GM_addStyle(`
        :fullscreen { background-color: #000 !important; --gt-touch-action: none !important; }
        .gt-fullscreen-active { --gt-touch-action: none !important; }
        .gt-pop-anim { animation: gt-pop 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        @keyframes gt-pop { 0% { transform: scale(1); } 40% { transform: scale(1.35); } 100% { transform: scale(1); } }
        .gt-arrow-slide-r { animation: gt-slide-r 0.6s infinite; }
        @keyframes gt-slide-r { 0% { transform: translateX(-4px); opacity: 0; } 40% { opacity: 1; } 100% { transform: translateX(4px); opacity: 0; } }
        .gt-arrow-slide-l { animation: gt-slide-l 0.6s infinite; }
        @keyframes gt-slide-l { 0% { transform: translateX(4px); opacity: 0; } 40% { opacity: 1; } 100% { transform: translateX(-4px); opacity: 0; } }
        #gt-toast-global { position: fixed; top: 10%; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.15); color: #fff; padding: 4px 10px; border-radius: 4px; font: 700 14px system-ui; z-index: 2147483647; pointer-events: none; opacity: 0; transition: opacity 0.2s; text-shadow: 0 0 2px #000; border: 1px solid rgba(255,255,255,0.05); }
        #gt-toast-global.show { opacity: 1; }
        
        .gt-float-bar {
            position: fixed !important;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 10px !important;             /* 【缩小图标间距】减小宽度 */
            padding: 6px 14px !important;     /* 【缩小上下左右内边距】减小高度和宽度 */
            background: rgba(30, 30, 30, 0.15) !important;  /* 【增加透明度】使颜色更浅 */
            backdrop-filter: blur(5px);      /* 【增强毛玻璃效果】更接近真实玻璃质感 */
            -webkit-backdrop-filter: blur(5px);
            border-radius: 999px !important;
            z-index: 2147483647 !important;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease, top 0.2s ease, right 0.2s ease;
            box-sizing: border-box !important;
            box-shadow: 0 2px 10px rgba(0,0,0,0.15) !important;
            border: 1px solid rgba(255,255,255,0.08) !important;
        }
        .gt-float-bar.gt-ui-visible {
            opacity: 1 !important;
        }
        .gt-float-bar .gt-btn-base {
            position: relative !important;
            top: auto !important; left: auto !important; right: auto !important; bottom: auto !important;
            margin: 2px 0 0 0 !important;     /* 【图标往下掉一点】通过 top margin 微调中心偏上问题 */
            width: 22px !important;
            height: 22px !important;
            background: transparent !important;
            border: none !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            pointer-events: auto !important;
            opacity: 0.9 !important;
            display: flex !important;
            transform: none !important;
            color: rgba(255, 255, 255, 0.95) !important;
            filter: drop-shadow(0px 1px 3px rgba(0,0,0,0.6)) !important;
        }
        .gt-float-bar .gt-btn-base * { pointer-events: none !important; }
        .gt-float-bar .gt-btn-base svg {
            width: 18px !important;
            height: 18px !important;
            fill: none !important;
            stroke: currentColor !important;
            stroke-width: 2 !important;
            stroke-linecap: round !important;
            stroke-linejoin: round !important;
            transition: all 0.2s ease;
        }
        .gt-float-bar .gt-btn-base svg * {
            fill: none !important;
            stroke: currentColor !important;
            stroke-width: 2 !important;
            stroke-linecap: round !important;
            stroke-linejoin: round !important;
        }
        .gt-float-bar .gt-btn-base span {
            color: #fff !important;
            font-size: 11px !important;
            font-weight: 800 !important;
            font-family: system-ui !important;
        }
        .gt-float-bar .gt-btn-base:active {
            opacity: 1 !important;
            transform: scale(0.85) !important;
        }
    `);
    const SVG_LOCK = `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`;
    const SVG_UNLOCK = `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>`;
    const SVG_SPEED = `<svg viewBox="0 0 24 24" width="100%" height="100%"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`;
    const SVG_ZOOM = `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>`;
    const SVG_RESET_ZOOM = `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke-dasharray="4 2"></rect></svg>`;
    const SVG_SEC = `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;
    const SVG_FRAME = `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>`;
    const SVG_FIT = `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4"></path></svg>`;
    const SVG_SHOT = `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>`;
    const SVG_PIP = `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M19 7h-8v6h8V7zm2-4H3c-1.1 0-2 .9-2 2v14c0 1.1.9 1.98 2 1.98h18c1.1 0 2-.88 2-1.98V5c0-1.1-.9-2-2-2zm0 16.01H3V4.98h18v14.03z"></path></svg>`;
    const SVG_XMODE = `<svg viewBox="0 0 24 24" width="100%" height="100%"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
    const SVG_COPY = `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
    const SVG_JUMP = `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline><path d="M16 2l4 4-4 4"></path></svg>`;
    // 片头结束点（起点标记）：左竖线 + 右向三角
    const SVG_INTRO = `<svg viewBox="0 0 24 24" width="100%" height="100%"><line x1="5" y1="19" x2="5" y2="5"></line><polygon points="19 20 9 12 19 4"></polygon></svg>`;
    // 片尾开始点（终点标记）：右竖线 + 左向三角
    const SVG_OUTRO = `<svg viewBox="0 0 24 24" width="100%" height="100%"><line x1="19" y1="19" x2="19" y2="5"></line><polygon points="5 20 15 12 5 4"></polygon></svg>`;
    const getFS = () => document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
    const identify = (e) => {
        let targetVideo = null;
        let rootContainer = null;
        
        let cx = e.clientX, cy = e.clientY;
        if (e.touches && e.touches.length > 0) { cx = e.touches[0].clientX; cy = e.touches[0].clientY; }
        else if (e.changedTouches && e.changedTouches.length > 0) { cx = e.changedTouches[0].clientX; cy = e.changedTouches[0].clientY; }
        
        const path = (e.composedPath && typeof e.composedPath === 'function') ? e.composedPath() : [];
        for (let el of path) {
            if (el.tagName === 'VIDEO') { targetVideo = el; break; }
        }
        if (!targetVideo && cx !== undefined && cy !== undefined) {
            const elements = document.elementsFromPoint(cx, cy) || [];
            for (let el of elements) {
                if (el.tagName === 'VIDEO') { targetVideo = el; break; }
                if (el.shadowRoot) {
                    const shadowEls = el.shadowRoot.elementsFromPoint(cx, cy) || [];
                    for (let sel of shadowEls) { if (sel.tagName === 'VIDEO') { targetVideo = sel; break; } }
                }
            }
            if (!targetVideo) {
                const vids = document.getElementsByTagName('video');
                for (let i = 0; i < vids.length; i++) {
                    const r = vids[i].getBoundingClientRect();
                    if (r.width > 50 && cx >= r.left - 10 && cx <= r.right + 10 && cy >= r.top - 10 && cy <= r.bottom + 10) {
                        targetVideo = vids[i]; break;
                    }
                }
            }
        }
        
        if (!targetVideo) return null;
        if (targetVideo.gtRoot && document.contains(targetVideo.gtRoot)) {
            rootContainer = targetVideo.gtRoot;
        } else {
            rootContainer = getValidPlayerRoot(targetVideo);
            if (rootContainer && rootContainer !== document.body && rootContainer !== document.documentElement) {
                targetVideo.gtRoot = rootContainer;
            }
        }
        if (!rootContainer || rootContainer === document.body || rootContainer === document.documentElement) return null;
        return { root: rootContainer, video: targetVideo };
    };
    const updateUIState = (root, video) => {
        if(!video || !video.gtUI) return;
        let uiLayer = video.gtUI;
        // 【修复2a】：扩充按钮查找范围，跨视频层和悬浮层双向寻址
        const getBtn = (cls) => uiLayer.querySelector(cls) || (video.gtFloatBar ? video.gtFloatBar.querySelector(cls) : null);
        const btnLock = getBtn('.gt-lock-btn'), btnMode = getBtn('.gt-mode-btn'), btnRot = getBtn('.gt-rotate-btn'), btnRst = getBtn('.gt-reset-speed-btn'), btnZoomRst = getBtn('.gt-reset-zoom-btn'), btnSeekMode = getBtn('.gt-seek-mode-btn'), btnSeekVal = getBtn('.gt-seek-val-btn'), btnJump = getBtn('.gt-jump-btn'), btnFit = getBtn('.gt-fit-btn'), btnShot = getBtn('.gt-shot-btn'), btnCopy = getBtn('.gt-copy-btn'), btnPip = getBtn('.gt-pip-btn');
        const shield = uiLayer.querySelector('.gt-lock-shield');
        const btnAb = uiLayer.querySelector('.gt-ab-btn');
        const btnAbc = uiLayer.querySelector('.gt-abc-btn');
        const btnXMode = uiLayer.querySelector('.gt-xmode-btn'); 
        const isFS = !!getFS() || root.classList.contains('gt-fullscreen-active');
        
        const vState = video.gtState;
        if(btnLock) btnLock.innerHTML = TT(vState.isScreenLocked ? SVG_LOCK : SVG_UNLOCK);
        if(btnMode) btnMode.innerHTML = TT(vState.pinchMode === 'speed' ? SVG_SPEED : SVG_ZOOM);
        if(btnSeekMode) btnSeekMode.innerHTML = TT(seekMode === 'sec' ? SVG_SEC : SVG_FRAME);
        if(btnSeekVal) btnSeekVal.innerHTML = TT(`<span>${seekMode === 'sec' ? seekSec + 's' : fpsMode + i18n.frameUnit}</span>`);
        if(btnJump) btnJump.innerHTML = TT(SVG_JUMP);
        if(btnFit) btnFit.innerHTML = TT(SVG_FIT);
        if(btnShot) btnShot.innerHTML = TT(SVG_SHOT);
        if(btnCopy) btnCopy.innerHTML = TT(SVG_COPY);
        if(btnPip) btnPip.innerHTML = TT(SVG_PIP);
        
        if (btnAb && vState && vState.abLoop) {
            if (vState.abLoop.state === 0) {
                btnAb.innerHTML = TT(`<span>A·B</span>`);
            } else if (vState.abLoop.state === 1) {
                btnAb.innerHTML = TT(`<span style="color:var(--gt-pb-color, #FF6699);">A·</span>`);
            } else {
                btnAb.innerHTML = TT(`<span style="color:var(--gt-pb-color, #FF6699);">A↔B</span>`);
            }
        }
        
        if (btnAbc && vState && vState.abLoop) {
            if (vState.abLoop.state === 2 || vState.abLoop.state === 3) {
                btnAbc.classList.remove('hidden-by-state');
                const mainColor = 'var(--gt-pb-color, #FF6699)';
                const compColor = 'var(--gt-ab-color, #00FFCC)';
                if (vState.abLoop.state === 2) {
                    btnAbc.innerHTML = TT(`<span style="color:${mainColor}; font-weight:900; text-shadow: 0 0 2px rgba(0,0,0,0.5);">‖ C</span>`);
                } else {
                    btnAbc.innerHTML = TT(`<span style="color:${compColor}; font-weight:900; text-shadow: 0 0 2px rgba(0,0,0,0.5);">▶ C</span>`);
                }
            } else {
                btnAbc.classList.add('hidden-by-state');
            }
        }
        if (btnXMode) {
            const xMode = getSiteXMode();
            const isFsXModeOn = (xMode === 2 || xMode === 3);
            btnXMode.style.color = isFsXModeOn ? 'var(--gt-pb-color, #FF6699)' : '#ffffff';
            btnXMode.innerHTML = TT(SVG_XMODE);
        }
        
        if (vState && vState.isScreenLocked) {
            if(shield) shield.style.display = 'block';
            [btnMode, btnRot, btnRst, btnZoomRst, btnSeekMode, btnSeekVal, btnFit, btnShot, btnCopy, btnPip, btnAb, btnXMode].forEach(b => b?.classList.add('hidden-by-state'));
        } else {
            if(shield) shield.style.display = 'none';
            [btnMode, btnSeekMode, btnSeekVal, btnFit, btnShot, btnCopy, btnPip, btnAb, btnXMode].forEach(b => b?.classList.remove('hidden-by-state'));
            if(btnRot) { if(isFS) btnRot.classList.remove('hidden-by-state'); else btnRot.classList.add('hidden-by-state'); }
            if(btnRst) { if(video && Math.abs((video.playbackRate || 1.0) - 1.0) > 0.05) btnRst.classList.remove('hidden-by-state'); else btnRst.classList.add('hidden-by-state'); }
            if(btnZoomRst) { if(vState && vState.scale > 1.0) btnZoomRst.classList.remove('hidden-by-state'); else btnZoomRst.classList.add('hidden-by-state'); }
        }
        const activeFloats = getActiveFloatIcons();
        
        // 【动画闪烁修复】：精准判定是否需要转移节点，避免反复插拔 DOM 导致动画重置
        Object.keys(floatMap).forEach(key => {
            const cls = floatMap[key];
            const btn = uiLayer.querySelector('.'+cls) || (video.gtFloatBar ? video.gtFloatBar.querySelector('.'+cls) : null);
            if (!btn) return;
            
            const shouldFloat = (!isFS && activeFloats.includes(key));
            
            if (shouldFloat && video.gtFloatBar) {
                // 如果应该在悬浮窗且当前不在，才发生 DOM 转移
                if (btn.parentNode !== video.gtFloatBar) {
                    video.gtFloatBar.appendChild(btn);
                    btn.style.position = 'relative'; 
                    btn.style.display = 'flex'; 
                    btn.classList.remove('gt-col-hidden', 'hidden-by-state');
                }
            } else {
                // 如果不该悬浮且当前还在悬浮窗内，则回收至原生图层
                if (btn.parentNode !== uiLayer) {
                    uiLayer.appendChild(btn);
                    btn.style.position = 'absolute'; 
                    btn.style.display = ''; 
                }
                // 原生层专属逻辑：隐藏独立版拷贝按钮
                if (cls === 'gt-copy-btn' && btn.parentNode === uiLayer) {
                    btn.classList.add('gt-col-hidden');
                    btn.style.display = 'none'; 
                }
            }
        });
        if (!isFS && activeFloats.length > 0 && video.gtFloatBar) {
            updateFloatBarPos(video);
        }
        const row = video.gtActionRow || uiLayer.querySelector('.gt-action-row');
        const isFloated = (clsName) => (!isFS && activeFloats.some(key => floatMap[key] === clsName));
        const btnVis = readBtnVis();
        const infoVis = readInfoVis();
        const btnLayout = readNum('gt_btn_layout', 0);
        const btnML = readNum('gt_btn_ml', 4);
        const btnMR = readNum('gt_btn_mr', 4);
        const btnMT = readNum('gt_btn_mt', 40);
        const infoMR = readNum('gt_info_mr', 10);
        const infoMT = readNum('gt_info_mt', 10);
        const tglL = uiLayer.querySelector('.gt-toggle-l');
        const tglR = uiLayer.querySelector('.gt-toggle-r');
        if (tglL) tglL.style.display = 'none';
        if (tglR) tglR.style.display = 'none';
        if (row) {
            row.style.setProperty('--gt-btn-ml', btnML + 'px');
            row.style.setProperty('--gt-btn-mr', btnMR + 'px');
            row.style.setProperty('--gt-btn-mt', btnMT + 'px');
            row.classList.toggle('gt-btn-single', btnLayout === 1);
            const locked = !!vState.isScreenLocked;
            BTN_LIST.forEach(b => {
                const el = uiLayer.querySelector('.' + b.cls);
                if (!el) return;
                if (isFloated(b.cls)) return;
                if (el.parentNode !== row) row.appendChild(el);
                el.style.removeProperty('top'); el.style.removeProperty('left'); el.style.removeProperty('right');
                el.style.removeProperty('bottom'); el.style.removeProperty('margin'); el.style.removeProperty('transform');
                el.classList.toggle('gt-col-hidden', locked || !btnVis[b.key]);
                if (locked || !btnVis[b.key]) el.style.display = 'none';
                else el.style.removeProperty('display');
            });
        }
        // 右侧信息竖列
        let infoCol = uiLayer.querySelector('.gt-info-col');
        if (!infoCol) {
            infoCol = document.createElement('div');
            infoCol.className = 'gt-info-col';
            uiLayer.appendChild(infoCol);
        }
        infoCol.style.setProperty('--gt-info-mr', infoMR + 'px');
        infoCol.style.setProperty('--gt-info-mt', infoMT + 'px');
        INFO_LIST.forEach(k => {
            let chip = infoCol.querySelector('[data-info="' + k + '"]');
            if (!chip) { chip = document.createElement('div'); chip.className = 'gt-info-chip'; chip.dataset.info = k; infoCol.appendChild(chip); }
            chip.classList.toggle('gt-col-hidden', !infoVis[k]);
        });
        refreshInfoChips(video);
        try {
            const ctrlSel = '.ytp-chrome-bottom, .dplayer-controller, .vjs-control-bar, .bpx-player-control-wrap, .xgplayer-controls, .art-bottom, .plyr__controls, .prism-controlbar, .mui-player-controls, .tcplayer-controls, .controls_layer_1, .layout_bottom, .mgp_controls, .wrapper-bottom';
            let ctrl = null;
            if (video.parentElement && video.parentElement.querySelector) ctrl = video.parentElement.querySelector(ctrlSel);
            if (!ctrl) ctrl = document.querySelector(ctrlSel);
            const ctrlH = ctrl ? Math.round(ctrl.getBoundingClientRect().height) : 0;
            uiLayer.style.setProperty('--gt-ctrl-h', (ctrlH > 0 ? Math.min(ctrlH, 120) : 46) + 'px');
        } catch (e) {}
    };
    const wakeUpUI = (root, video) => {
        if (!video || !video.gtUI) return; 
        const uiLayer = video.gtUI;
        uiLayer.classList.add('gt-ui-visible');
        if (video.gtFloatBar) {
            video.gtFloatBar.classList.add('gt-ui-visible');
            updateFloatBarPos(video);
        }
        updateUIState(root, video);
        
        if (video.gtUITimer) clearTimeout(video.gtUITimer); 
        video.gtUITimer = setTimeout(() => { 
            uiLayer.classList.remove('gt-ui-visible'); 
            if (video.gtFloatBar) video.gtFloatBar.classList.remove('gt-ui-visible');
            if (video.gtState) { video.gtState.expL = false; video.gtState.expR = false; }
            updateUIState(root, video);
        }, CFG.uiTimeout);
    };
    
    const hideUI = (video) => { 
        if (video && video.gtUI) {
            video.gtUI.classList.remove('gt-ui-visible'); 
            if (video.gtFloatBar) video.gtFloatBar.classList.remove('gt-ui-visible');
            if (video.gtState) { video.gtState.expL = false; video.gtState.expR = false; updateUIState(video.gtRoot, video); }
            if (video.gtUITimer) clearTimeout(video.gtUITimer); 
        }
    };
    // ===== 画面比例（cover / fill / contain）= v100.2.1 =====
    // 普通站点：脚本已经把 video 撑满自建 wrapper，直接改 object-fit 就好。
    // YouTube 这类站点：video 元素的盒子本身就贴着画面内容的比例，object-fit 再改也看不出来，
    // 必须先把元素撑满「播放器画面区」才谈得上裁切/拉伸。
    const needsForcedFit = (video) => {
        try {
            return !!(video.closest('.html5-video-container') ||
                      video.closest('#movie_player') ||
                      video.closest('.html5-video-player'));
        } catch (e) { return false; }
    };
    const getFitContainer = (video) => {
        try {
            const hvc = video.closest('.html5-video-container');
            if (hvc) return hvc;
            const mp = video.closest('#movie_player') || video.closest('.html5-video-player');
            if (mp) return mp.querySelector('.html5-video-container') || mp;
        } catch (e) {}
        return video.parentElement || null;
    };
    // 播放器画面区（真正显示画面的那块），YouTube 用它当目标框
    const getFitTarget = (video) => {
        try {
            const mp = video.closest('#movie_player') || video.closest('.html5-video-player');
            if (mp) return mp;
        } catch (e) {}
        return getFitContainer(video);
    };
    // 我们的 transform 走样式表（带 !important），站点用 style.transform=... 覆盖不掉，
    // 数值放在自定义属性 --gt-tf 里
    try {
        if (!document.getElementById('gt-fit-style')) {
            const st = document.createElement('style');
            st.id = 'gt-fit-style';
            st.textContent = 'video[data-gt-fit]{transform:var(--gt-tf, none) !important;transform-origin:50% 50% !important;}';
            (document.head || document.documentElement).appendChild(st);
        }
    } catch (e) {}
    // 读站点自己原来的 transform（临时摘掉我们的规则，同一帧内立刻放回，不会闪）
    const readBaseTransform = (video) => {
        if (video.dataset.gtBase !== undefined) return video.dataset.gtBase || '';
        let base = '';
        try {
            const had = video.dataset.gtFit;
            if (had) delete video.dataset.gtFit;
            const cs = window.getComputedStyle(video).transform;
            if (had) video.dataset.gtFit = had;
            if (cs && cs !== 'none') base = cs;
        } catch (e) {}
        video.dataset.gtBase = base;
        return base;
    };
    // 只改 transform，不碰 width/height/position：站点自己按内容比例排版时不会互相拆台，
    // 也就不会再出现「拉伸 / 原样」来回跳。原始比例 = 不缩放，等于站点原生画面。
    const renderVideoTransform = (video, allowAdjust) => {
        if (!video || !needsForcedFit(video)) return;
        const mode = video.dataset.gtFit || 'contain';
        const st = video.gtState || {};
        const ps = (st.scale && st.scale > 1.0001) ? st.scale : 1;
        const px = ps > 1 ? (st.panX || 0) : 0;
        const py = ps > 1 ? (st.panY || 0) : 0;
        let sx = 1, sy = 1;
        let target = null, tr = null;
        if (mode === 'cover' || mode === 'fill') {
            try {
                const lw = video.clientWidth, lh = video.clientHeight;
                target = getFitTarget(video);
                tr = target ? target.getBoundingClientRect() : null;
                const vw = video.videoWidth || lw, vh = video.videoHeight || lh;
                if (lw > 0 && lh > 0 && tr && tr.width > 0 && tr.height > 0 && vw > 0 && vh > 0) {
                    // 画面以 contain 方式落在元素盒子里的实际显示尺寸
                    const k = Math.min(lw / vw, lh / vh);
                    const cw = vw * k, ch = vh * k;
                    if (cw > 0 && ch > 0) {
                        sx = tr.width / cw; sy = tr.height / ch;
                        if (mode === 'cover') { const s = Math.max(sx, sy); sx = s; sy = s; }
                    }
                }
            } catch (e) {}
        }
        const totalX = sx * ps, totalY = sy * ps;
        const parts = [];
        const base = readBaseTransform(video);
        // 有些站点把画面区放得不是正中，缩放后要整体挪回播放器中心
        let fx = 0, fy = 0;
        if (mode !== 'contain' && video.dataset.gtFix) {
            const seg = video.dataset.gtFix.split(',');
            fx = Number(seg[0]) || 0; fy = Number(seg[1]) || 0;
        }
        if (fx || fy) parts.push(`translate(${fx.toFixed(2)}px, ${fy.toFixed(2)}px)`);
        if (base) parts.push(base);
        if (px || py) parts.push(`translate(${px.toFixed(2)}px, ${py.toFixed(2)}px)`);
        const needScale = Math.abs(totalX - 1) > 0.002 || Math.abs(totalY - 1) > 0.002;
        if (needScale) parts.push(`scale(${totalX.toFixed(4)}, ${totalY.toFixed(4)})`);
        try {
            if (!video.dataset.gtFit) video.dataset.gtFit = mode;
            video.style.setProperty('--gt-tf', parts.length ? parts.join(' ') : 'none');
        } catch (e) {}
        // 量一次实际中心，没对齐就记下偏差，下一帧补一次（只在缩放状态做，最多一两轮）
        if (allowAdjust !== false && mode !== 'contain' && target && tr && ps === 1 && !video.__gtFixing) {
            video.__gtFixing = true;
            requestAnimationFrame(() => {
                video.__gtFixing = false;
                try {
                    if (video.dataset.gtFit !== mode || (video.gtState && video.gtState.scale > 1.0001)) return;
                    const r = video.getBoundingClientRect();
                    const t = getFitTarget(video);
                    if (!t) return;
                    const tr2 = t.getBoundingClientRect();
                    const dx = (tr2.left + tr2.width / 2) - (r.left + r.width / 2);
                    const dy = (tr2.top + tr2.height / 2) - (r.top + r.height / 2);
                    if (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) {
                        const seg = (video.dataset.gtFix || '0,0').split(',');
                        const nx = (Number(seg[0]) || 0) + dx, ny = (Number(seg[1]) || 0) + dy;
                        video.dataset.gtFix = `${nx.toFixed(2)},${ny.toFixed(2)}`;
                        renderVideoTransform(video, false);
                    }
                } catch (e) {}
            });
        }
        if (mode === 'contain') { try { delete video.dataset.gtFix; } catch (e) {} }
    };
    const applyVideoFit = (video, mode) => {
        if (!video) return;
        mode = (mode === 'cover' || mode === 'fill') ? mode : 'contain';
        video.dataset.gtFit = mode;
        if (!needsForcedFit(video)) {
            video.style.setProperty('object-fit', mode, 'important');
            return;
        }
        if (mode === 'contain') { try { delete video.dataset.gtFix; } catch (e) {} }
        renderVideoTransform(video);
    };
    // 站点点尺寸/进全屏后重新算一次（只在算法结果变了才会真的写，不会来回抖）
    const reapplyFit = () => {
        try {
            const vids = document.getElementsByTagName('video');
            for (let i = 0; i < vids.length; i++) {
                const v = vids[i];
                if (v.dataset && v.dataset.gtFit) renderVideoTransform(v);
            }
        } catch (e) {}
    };
    const applyTransform = (video) => {
        if(!video || !video.gtState) return;
        const vState = video.gtState;
        if (vState.scale <= 1.05) { 
            vState.scale = 1.0; vState.panX = 0; vState.panY = 0; 
        } else {
            const mX = (video.clientWidth * vState.scale - video.clientWidth) / 2, mY = (video.clientHeight * vState.scale - video.clientHeight) / 2;
            vState.panX = Math.max(-mX, Math.min(mX, vState.panX)); vState.panY = Math.max(-mY, Math.min(mY, vState.panY));
        }
        video.style.setProperty('transition', 'none', 'important');
        if (needsForcedFit(video)) {
            // 站点靠 transform 居中，走统一渲染把基准位移一起带上，避免跑位
            renderVideoTransform(video);
            return;
        }
        video.style.setProperty('will-change', 'transform', 'important');
        video.style.transform = `translate(${vState.panX}px, ${vState.panY}px) scale(${vState.scale})`;
    };
    let pendingRate = null; let lastRateUpdateTime = 0;
    const setRateThrottled = (v, rate) => { pendingRate = rate; const now = Date.now(); if (now - lastRateUpdateTime > 150) { v.playbackRate = pendingRate; lastRateUpdateTime = now; pendingRate = null; } };
    const bindTap = (btn, handler) => {
        let lastExec = 0;
        const wrap = (e) => {
            e.stopPropagation(); e.stopImmediatePropagation(); if (e.type === 'touchend' && e.cancelable) e.preventDefault();
            const now = Date.now(); if (now - lastExec < 300) return; lastExec = now; handler(e); 
            const icon = btn.querySelector('svg') || btn.querySelector('span');
            if (icon) { icon.classList.remove('gt-pop-anim'); void icon.offsetWidth; icon.classList.add('gt-pop-anim'); }
        };
        btn.addEventListener('touchend', wrap, {passive: false, capture: true}); btn.addEventListener('click', wrap, {capture: true});
        ['touchstart', 'mousedown', 'pointerdown', 'mouseup', 'pointerup', 'contextmenu', 'dblclick'].forEach(evt => { btn.addEventListener(evt, (e)=>{e.stopPropagation(); e.stopImmediatePropagation();}, { capture: true, passive: false }); });
    };
    const buildUI = (root, video) => {
        const uid = 'gt-ui-' + Math.random().toString(36).substr(2, 9);
        let uiLayer = document.createElement('div');
        uiLayer.id = uid;
        uiLayer.className = 'gt-ui-layer';
        
        const isPreview = video.dataset.gtIsPreview === 'true';
        const containerH = root.clientHeight || video.clientHeight || window.innerHeight;
        const isNativeFull = nativeVideoEl === video;
        const S = getDeviceScale(containerH, isPreview, isNativeFull);
        
        const styleEl = document.createElement('style');
        
        let initialCss = getUICss(S, uid, isNativeFull);
        if (isNativeFull) {
            initialCss = initialCss.replace('position: absolute !important; top: 0; left: 0; width: 100%; height: 100%;', 'position: fixed !important; top: 0; left: 0; width: 100vw; height: 100dvh;');
        }
        styleEl.textContent = initialCss;
        
        uiLayer.appendChild(styleEl);
        const bar = document.createElement('div'); bar.className = 'gt-mini-progress'; 
        bar.innerHTML = TT('<div class="gt-ab-marker-a" style="display:none;"></div><div class="gt-ab-marker-b" style="display:none;"></div><div class="gt-buffer"></div><div class="gt-fill"></div><div class="gt-intro-marker" style="display:none;"></div><div class="gt-outro-marker" style="display:none;"></div><div class="gt-seek-marker" style="opacity:0;"></div>');
        if (GM_getValue('gt_pb_pos', 'bottom') === 'top') bar.classList.add('gt-pos-top');
        uiLayer.appendChild(bar);
        const shield = document.createElement('div'); shield.className = 'gt-lock-shield';
        const blk = (e) => { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); wakeUpUI(root, video); };
        ['click', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'dblclick', 'touchstart', 'touchend'].forEach(evt => shield.addEventListener(evt, blk, {capture:true, passive:false}));
        uiLayer.appendChild(shield);
        const rBtn = document.createElement('div'); rBtn.className = 'gt-btn-base gt-rotate-btn'; rBtn.innerHTML = TT(`<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><polyline points="3 3 3 8 8 8"></polyline></svg>`);
        bindTap(rBtn, () => { toggleOrientation(); wakeUpUI(root, video); }); uiLayer.appendChild(rBtn);
        const smBtn = document.createElement('div'); smBtn.className = 'gt-btn-base gt-seek-mode-btn';
        bindTap(smBtn, () => { seekMode = seekMode === 'sec' ? 'frame' : 'sec'; GM_setValue('gt_seek_mode', seekMode); updateUIState(root, video); showMsg(seekMode==='sec'?i18n.switchSec:i18n.switchFrame, video); wakeUpUI(root, video); }); uiLayer.appendChild(smBtn);
        const svBtn = document.createElement('div'); svBtn.className = 'gt-btn-base gt-seek-val-btn';
        bindTap(svBtn, () => { if(seekMode==='sec'){ const a=[10,15,30,1,5]; seekSec=a[(a.indexOf(seekSec)+1)%a.length]; GM_setValue('gt_seek_sec', seekSec); showMsg(`${i18n.step}: ${seekSec}s`, video);} else { fpsMode=fpsMode===30?60:30; GM_setValue('gt_fps', fpsMode); showMsg(`${i18n.fps}: ${fpsMode}`, video); } updateUIState(root, video); wakeUpUI(root, video); }); uiLayer.appendChild(svBtn);
        // 跳转到指定时间（支持绝对 / 相对）
        const jumpBtn = document.createElement('div'); jumpBtn.className = 'gt-btn-base gt-jump-btn'; jumpBtn.innerHTML = TT(SVG_JUMP);
        bindTap(jumpBtn, () => {
            const input = prompt(i18n.jumpPrompt, '');
            if (input === null) return; // 用户取消
            const parsed = parseTimeInput(input);
            if (!parsed) {
                showMsg(i18n.jumpFail, video);
                wakeUpUI(root, video);
                return;
            }
            let target = parsed.seconds;
            if (parsed.relative === 1) target = video.currentTime + parsed.seconds;
            else if (parsed.relative === -1) target = video.currentTime - parsed.seconds;
            if (isNaN(video.duration) || video.duration <= 0) {
                showMsg(i18n.jumpFail, video);
                wakeUpUI(root, video);
                return;
            }
            target = Math.max(0, Math.min(video.duration - 0.1, target));
            if (Math.abs(target - video.currentTime) < 0.05) {
                showMsg(i18n.jumpOut, video);
            } else {
                video.currentTime = target;
                showMsg(i18n.jumpOk + formatTime(target), video);
            }
            wakeUpUI(root, video);
        });
        uiLayer.appendChild(jumpBtn);
        
        const fitBtn = document.createElement('div'); fitBtn.className = 'gt-btn-base gt-fit-btn'; fitBtn.innerHTML = TT(SVG_FIT);
        bindTap(fitBtn, () => {
            const fits = ['contain', 'cover', 'fill'];
            const current = video.dataset.gtFit || video.style.objectFit || 'contain';
            const next = fits[(fits.indexOf(current) + 1) % fits.length];
            applyVideoFit(video, next);
            try { GM_setValue('gt_fit', next); } catch (e) {}
            showMsg(next === 'cover' ? i18n.fitCover : (next === 'fill' ? i18n.fitFill : i18n.fitContain), video);
            wakeUpUI(root, video);
        });
        uiLayer.appendChild(fitBtn);
        const shotBtn = document.createElement('div'); shotBtn.className = 'gt-btn-base gt-shot-btn'; shotBtn.innerHTML = TT(SVG_SHOT);
        bindTap(shotBtn, () => {
            try {
                const canvas = document.createElement('canvas');
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataURL = canvas.toDataURL('image/png');
                const a = document.createElement('a');
                a.href = dataURL;
                a.download = `Screenshot_${Math.floor(Date.now()/1000)}.png`;
                a.click();
                showMsg(i18n.shotSaved, video);
            } catch (e) {
                showMsg(i18n.shotFailed, video);
            }
            wakeUpUI(root, video);
        });
        uiLayer.appendChild(shotBtn);
        const copyBtn = document.createElement('div'); copyBtn.className = 'gt-btn-base gt-copy-btn gt-col-hidden'; copyBtn.style.display = 'none'; copyBtn.innerHTML = TT(SVG_COPY);
        bindTap(copyBtn, () => {
            let src = video.src; if (!src || src.startsWith('blob:')) { const s = video.querySelector('source'); if (s && s.src) src = s.src; }
            if (src && !src.startsWith('blob:')) { GM_setClipboard(src); showMsg(i18n.copyVid, video); } else { GM_setClipboard(window.location.href); showMsg(i18n.copyWeb, video); }
            wakeUpUI(root, video);
        });
        uiLayer.appendChild(copyBtn);
        // 记录片头结束点按钮（左列）：把当前时间记为本剧片头结束位置
        const introBtn = document.createElement('div'); introBtn.className = 'gt-btn-base gt-intro-btn'; introBtn.innerHTML = TT(SVG_INTRO); introBtn.title = i18n.menuSetIntro || '📌 记录片头结束点';
        bindTap(introBtn, () => {
            if (!getSeriesKey()) { showMsg(i18n.noSeries || '无法识别剧名', video); return; }
            if (setSeriesSkip('intro', video.currentTime)) showMsg((i18n.setIntroOk || '已记录片头结束: ') + formatTime(video.currentTime), video);
            wakeUpUI(root, video);
        });
        uiLayer.appendChild(introBtn);
        // 记录片尾开始点按钮（右列）：把当前时间记为本剧片尾开始位置
        const outroBtn = document.createElement('div'); outroBtn.className = 'gt-btn-base gt-outro-btn'; outroBtn.innerHTML = TT(SVG_OUTRO); outroBtn.title = i18n.menuSetOutro || '📌 记录片尾开始点';
        bindTap(outroBtn, () => {
            if (!getSeriesKey()) { showMsg(i18n.noSeries || '无法识别剧名', video); return; }
            if (setSeriesSkip('outro', video.currentTime)) showMsg((i18n.setOutroOk || '已记录片尾开始: ') + formatTime(video.currentTime), video);
            wakeUpUI(root, video);
        });
        uiLayer.appendChild(outroBtn);
        const abBtn = document.createElement('div'); abBtn.className = 'gt-btn-base gt-ab-btn';
        bindTap(abBtn, () => {
            if (!video.gtState || !video.gtState.abLoop) return;
            const s = video.gtState.abLoop;
            if (s.state === 0) {
                s.a = video.currentTime; s.state = 1;
                showMsg(i18n.abA + formatTime(s.a), video);
            } else if (s.state === 1) {
                s.b = video.currentTime;
                if (s.b <= s.a + 1.0) {
                    showMsg(i18n.abErr, video);
                    s.state = 0; s.a = -1; s.b = -1;
                } else {
                    s.state = 2;
                    showMsg(i18n.abB, video);
                }
            } else {
                s.state = 0; s.a = -1; s.b = -1;
                showMsg(i18n.abClear, video);
            }
            updateUIState(root, video); wakeUpUI(root, video);
        });
        uiLayer.appendChild(abBtn);
        const abcBtn = document.createElement('div'); abcBtn.className = 'gt-btn-base gt-abc-btn hidden-by-state';
        bindTap(abcBtn, () => {
            if (!video.gtState || !video.gtState.abLoop) return;
            const s = video.gtState.abLoop;
            if (s.state === 2) {
                s.state = 3; 
                showMsg(i18n.abPause, video);
            } else if (s.state === 3) {
                s.state = 2; 
                showMsg(i18n.abResume, video);
            }
            updateUIState(root, video); wakeUpUI(root, video);
        });
        uiLayer.appendChild(abcBtn);
        const xBtn = document.createElement('div'); xBtn.className = 'gt-btn-base gt-xmode-btn';
        xBtn.innerHTML = TT(SVG_XMODE); 
        bindTap(xBtn, () => {
            const currentMode = getSiteXMode();
            const nextMode = currentMode ^ 2; 
            setSiteXMode(nextMode);
            applyXModeCss();
            broadcastMsg({ type: 'gt_xmode_update', val: nextMode });
            
            const isNowOn = (nextMode === 2 || nextMode === 3);
            showMsg(isNowOn ? i18n.xModeFSToggleOn : i18n.xModeFSToggleOff, targetV);
            
            updateUIState(root, video); 
            wakeUpUI(root, video);
        });
        uiLayer.appendChild(xBtn);
        if (document.pictureInPictureEnabled) {
            const pipBtn = document.createElement('div'); pipBtn.className = 'gt-btn-base gt-pip-btn'; pipBtn.innerHTML = TT(SVG_PIP);
            // 合并自「手机浏览器触摸手势」：去掉 disablePictureInPicture 限制，退出时恢复播放状态
            bindTap(pipBtn, () => {
                try {
                    if (document.pictureInPictureElement) {
                        const playState = document.pictureInPictureElement.paused;
                        document.exitPictureInPicture().then(() => {
                            if (!playState && video && !video.paused) { /* already playing */ }
                            else if (!playState && video) video.play().catch(() => {});
                        }).catch(() => {});
                    } else if (video) {
                        video.removeAttribute('disablePictureInPicture');
                        video.requestPictureInPicture().then(() => {
                            video.play().catch(() => {});
                        }).catch(() => showMsg(i18n.pipFailed, video));
                    }
                } catch (e) {
                    showMsg(i18n.pipFailed, video);
                }
                wakeUpUI(root, video);
            });
            uiLayer.appendChild(pipBtn);
        }
        const lBtn = document.createElement('div'); lBtn.className = 'gt-btn-base gt-lock-btn';
        bindTap(lBtn, () => { if(!video.gtState)return; video.gtState.isScreenLocked = !video.gtState.isScreenLocked; if(video.gtState.isScreenLocked){ const r=video.getBoundingClientRect(); const clk=new MouseEvent('click', {bubbles:true, cancelable:true, clientX:r.left+r.width/2, clientY:r.top+r.height/2}); video.dispatchEvent(clk); } wakeUpUI(root, video); }); uiLayer.appendChild(lBtn);
        const mBtn = document.createElement('div'); mBtn.className = 'gt-btn-base gt-mode-btn';
        bindTap(mBtn, () => { if(!video.gtState)return; video.gtState.pinchMode = video.gtState.pinchMode==='speed'?'zoom':'speed'; wakeUpUI(root, video); showMsg(video.gtState.pinchMode==='speed'? i18n.twoFingerSpeed : i18n.twoFingerPan, video); }); uiLayer.appendChild(mBtn);
        const rstBtn = document.createElement('div'); rstBtn.className = 'gt-btn-base gt-reset-speed-btn'; rstBtn.innerHTML = TT(`<span>1.0x</span>`);
        bindTap(rstBtn, () => { video.playbackRate = 1.0; showMsg(i18n.resetSpeed, video); wakeUpUI(root, video); }); uiLayer.appendChild(rstBtn);
        const zoomRstBtn = document.createElement('div'); zoomRstBtn.className = 'gt-btn-base gt-reset-zoom-btn'; zoomRstBtn.innerHTML = TT(SVG_RESET_ZOOM);
        bindTap(zoomRstBtn, () => { if(!video.gtState)return; video.gtState.scale = 1.0; video.gtState.panX = 0; video.gtState.panY = 0; if (video.parentNode && video.parentNode.dataset.gtOverflow) { video.parentNode.style.overflow = video.parentNode.dataset.gtOverflow; } if (video) video.style.transform = `translate(0px, 0px) scale(1)`; showMsg(i18n.resetZoom, video); wakeUpUI(root, video); }); uiLayer.appendChild(zoomRstBtn);
        
        const actionRow = document.createElement('div'); actionRow.className = 'gt-action-row'; uiLayer.appendChild(actionRow);
        video.gtActionRow = actionRow;
        const tglL = document.createElement('div'); tglL.className = 'gt-btn-base gt-toggle-btn gt-toggle-l hidden-by-state'; makeToggleDraggable(tglL, 'l'); actionRow.appendChild(tglL);
        const tglR = document.createElement('div'); tglR.className = 'gt-btn-base gt-toggle-btn gt-toggle-r hidden-by-state'; makeToggleDraggable(tglR, 'r'); actionRow.appendChild(tglR);
        if (root.shadowRoot) {
            root.shadowRoot.appendChild(uiLayer);
        } else {
            const style = window.getComputedStyle(root);
            if (style.position === 'static' && nativeVideoEl !== video) root.style.position = 'relative';
            root.appendChild(uiLayer);
        }
        return uiLayer;
    };
    const checkAndBuildUI = (root, video) => {
        if (!video.gtState) {
            video.gtState = { isScreenLocked: false, pinchMode: 'speed', scale: 1.0, panX: 0, panY: 0, looseKey: null, abLoop: { state: 0, a: -1, b: -1 }, expL: false, expR: false };
        }
        if (!video.gtState.abLoop) {
            video.gtState.abLoop = { state: 0, a: -1, b: -1 };
        }
        if (root && root.classList) root.classList.add('gt-player-root');
        const container = root.shadowRoot || root;
        
        Array.from(container.children).forEach(child => {
            if (child.classList && child.classList.contains('gt-ui-layer') && child !== video.gtUI) {
                child.remove();
            }
        });
        if (video.gtUI) {
            if (video.gtUI.parentNode !== container) {
                container.appendChild(video.gtUI);
                if (typeof applyFixedScale === 'function') {
                    applyFixedScale(root, video, video.gtUI, nativeVideoEl === video);
                }
            }
        } else {
            video.gtUI = buildUI(root, video);
        }
        
        return video.gtUI;
    };
    const initAmbient = (v) => {
        if (isPreviewVideo(v) || v.dataset.gtIsPreview === 'true') return;
        const isYouTube = v.parentNode && v.parentNode.classList && v.parentNode.classList.contains('html5-video-container');
        const phWrapper = v.closest ? v.closest('.mgp_videoWrapper') : null;
        const isPH = !!phWrapper;
        const targetParent = isYouTube ? v.gtRoot : (isPH ? phWrapper : v.parentNode);
        
        if (v.gtAmbient) {
            if (targetParent && v.gtAmbient.parentNode !== targetParent) {
                if (isYouTube || isPH) {
                    targetParent.insertBefore(v.gtAmbient, targetParent.firstChild);
                } else {
                    targetParent.insertBefore(v.gtAmbient, v);
                }
            }
            return;
        }
        
        const CFG_AMB = { blur: 26, opacity: 0.60, saturate: 1.2, brightness: 0.9, spread: 1.02 };
        
        if (!document.getElementById('gt-ambient-structural-css')) {
            const style = document.createElement('style');
            style.id = 'gt-ambient-structural-css';
            style.textContent = `
                html.gt-ambient-active video, 
                html.gt-ambient-active #movie_player,
                html.gt-ambient-active .html5-video-player,
                html.gt-ambient-active .html5-video-container,
                html.gt-ambient-active .plyr__video-wrapper, 
                html.gt-ambient-active .plyr__poster,
                html.gt-ambient-active .video-bg-pic,
                html.gt-ambient-active .dplayer-video-wrap,
                html.gt-ambient-active .vjs-tech,
                html.gt-ambient-active .xgplayer-video-wrap,
                html.gt-ambient-active .mgp_videoWrapper,
                html.gt-ambient-active .mgp_videoElement {
                    background: transparent !important;
                    background-color: transparent !important;
                }
                html.gt-ambient-active .mgp_videoWrapper {
                    overflow: visible !important;
                }
                .mgp_screenshot { display: none !important; opacity: 0 !important; pointer-events: none !important; }
            `;
            document.documentElement.appendChild(style);
        }
        if (!targetParent) return;
        const cvs = document.createElement('canvas');
        cvs.className = 'gt-ambient-canvas';
        
        const zIndexVal = (isYouTube || isPH) ? '0' : '-1';
        cvs.style.cssText = `position:absolute !important; top:0 !important; left:0 !important; width:100% !important; height:100% !important; pointer-events:none !important; filter:blur(${CFG_AMB.blur}px) saturate(${CFG_AMB.saturate}) brightness(${CFG_AMB.brightness}) !important; opacity:0; transition:opacity 0.5s; z-index:${zIndexVal} !important; margin:0 !important; padding:0 !important; border:none !important; max-width:none !important; max-height:none !important; box-sizing:border-box !important;`;
        
        if (isYouTube || isPH) {
            targetParent.insertBefore(cvs, targetParent.firstChild);
        } else {
            const pStyle = window.getComputedStyle(targetParent);
            if (pStyle.position === 'static') {
                targetParent.style.setProperty('position', 'relative', 'important');
            }
            targetParent.insertBefore(cvs, v);
        }
        
        v.gtAmbient = cvs;
        v.gtAmbientCtx = cvs.getContext('2d', { alpha: false, willReadFrequently: false });
        
        let lastDrawTime = 0;
        const draw = (now) => {
            if (isPreviewVideo(v)) {
                cvs.remove();
                v.gtAmbientLoop = null;
                return;
            }
            if (!document.contains(v) || !getSiteAmbient() || v.paused || v.ended || !v.videoWidth || !v.videoHeight) {
                cvs.style.opacity = '0';
                document.documentElement.classList.remove('gt-ambient-active');
                v.gtAmbientLoop = null;
                return;
            }
            
            document.documentElement.classList.add('gt-ambient-active');
            v.gtAmbientLoop = requestAnimationFrame(draw);
            
            if (now - lastDrawTime < 33) return;
            lastDrawTime = now;
            
            if (v.style.transform) {
                cvs.style.transform = v.style.transform;
            } else {
                cvs.style.transform = 'none';
            }
            const vRect = v.getBoundingClientRect();
            if (vRect.width === 0 || vRect.height === 0) return;
            cvs.style.opacity = CFG_AMB.opacity.toString();
            
            const S = 4;
            cvs.width = Math.max(1, vRect.width / S);
            cvs.height = Math.max(1, vRect.height / S);
            const ctx = v.gtAmbientCtx;
            try { 
                ctx.fillStyle = '#000';
                ctx.fillRect(0, 0, cvs.width, cvs.height);
                
                const spread = CFG_AMB.spread;
                const drawW = cvs.width * spread;
                const drawH = cvs.height * spread;
                const drawX = (cvs.width - drawW) / 2;
                const drawY = (cvs.height - drawH) / 2;
                ctx.drawImage(v, drawX, drawY, drawW, drawH); 
            } catch(e) {}
        };
        
        v.addEventListener('play', () => { if(getSiteAmbient() && !v.gtAmbientLoop) requestAnimationFrame(draw); });
        v.addEventListener('pause', () => { cvs.style.opacity = '0'; });
        v.addEventListener('seeked', () => { if(!v.paused && getSiteAmbient() && !v.gtAmbientLoop) requestAnimationFrame(draw); });
    };
    const initVideoCore = (video) => {
        if (video.clientWidth === 0 && video.clientHeight === 0 && video.videoWidth === 0) return;
        
        if (!video || video.dataset.gtCoreInit) return;
        // 首次碰到真实 video 时激活全局挂钩（非视频站此前零注入）
        try { ensureActivated('initVideoCore'); } catch (e) {}
        video.dataset.gtCoreInit = 'true';
        // v100.2.1：把上次选的画面比例套回来（YouTube 这类需要强制撑满才生效的站）
        try {
            const savedFit = GM_getValue('gt_fit', 'contain');
            if (savedFit && savedFit !== 'contain' && needsForcedFit(video)) applyVideoFit(video, savedFit);
        } catch (e) {}
        // 【按需加载】捕获到播放器组件后，才激活去广告模块
        if (!hasInjectedAdblock) {
            hasInjectedAdblock = true;
            toggleAdBlockStyles(GM_getValue('gt_block_ads', true));
        }
        if (!video.gtState) video.gtState = { isScreenLocked: false, pinchMode: 'speed', scale: 1.0, panX: 0, panY: 0, looseKey: null, abLoop: { state: 0, a: -1, b: -1 }, expL: false, expR: false };
        if (!video.gtState.abLoop) video.gtState.abLoop = { state: 0, a: -1, b: -1 };
        
        if (!video.gtFloatBar) {
            const fBar = document.createElement('div');
            fBar.className = 'gt-float-bar';
            document.body.appendChild(fBar);
            video.gtFloatBar = fBar;
        }
        if (nativeVideoEl === video) {
            video.dataset.gtIsPreview = 'false';
        } else {
            video.dataset.gtIsPreview = isPreviewVideo(video) ? 'true' : 'false';
            const root = getValidPlayerRoot(video);
            if (root) {
                video.gtRoot = root;
                checkAndBuildUI(root, video); 
            }
        }
        
        setTimeout(() => initAmbient(video), 100);
        if (video.dataset.gtIsPreview !== 'true') {
            let savedVol = GM_getValue('gt_volume', null);
            let savedMuted = GM_getValue('gt_is_muted', null);
            if (savedVol !== null && !isNaN(savedVol)) video.volume = savedVol;
            if (savedMuted === false && video.muted) video.muted = false;
            const checkAndRestore = () => {
                if (video.currentTime >= 2) return;
                
                const exactKey = getVideoKey(video, true);
                const looseKey = getVideoKey(video, false);
                const history = GM_getValue('gt_video_history', {});
                let targetT = 0;
                if (history[exactKey] && history[exactKey].t > 3) {
                    targetT = history[exactKey].t;
                } else {
                    let newestTs = 0;
                    for (let k in history) {
                        if (k.startsWith(looseKey) && history[k].ts > newestTs) {
                            newestTs = history[k].ts;
                            targetT = history[k].t;
                        }
                    }
                }
                if (targetT > 3) {
                    let hasToasted = false;
                    const formatTime = (t) => {
                        let h = Math.floor(t / 3600).toString().padStart(2, '0');
                        let m = Math.floor((t % 3600) / 60).toString().padStart(2, '0');
                        let s = Math.floor(t % 60).toString().padStart(2, '0');
                        return h !== '00' ? `${h}:${m}:${s}` : `${m}:${s}`;
                    };
                    const doRestore = () => {
                        applyFixedScale(video.gtRoot, video, video.gtUI, nativeVideoEl === video);
                        if (Math.abs(video.currentTime - targetT) > 2) {
                            video.currentTime = targetT;
                        }
                        if (!hasToasted) {
                            hasToasted = true;
                            showMsg(`${i18n.resumedTo} ${formatTime(targetT)}`, video);
                        }
                    };
                    if (video.currentTime < 2) doRestore();
                    
                    let defenseTicks = 0;
                    const defenseInterval = setInterval(() => {
                        if (video.currentTime < 2) doRestore();
                        defenseTicks++;
                        if (defenseTicks > 20) clearInterval(defenseInterval); 
                    }, 250);
                    const clearDefense = () => {
                        if (video.currentTime > 2 && video.currentTime >= targetT - 2) {
                            video.removeEventListener('timeupdate', clearDefense);
                        }
                    };
                    video.addEventListener('timeupdate', clearDefense);
                }
            };
            if (GM_getValue('gt_resume_playback', true)) {
                if (video.readyState >= 1) checkAndRestore();
                video.addEventListener('loadedmetadata', () => {
                    if (video.gtState) video.gtState.looseKey = null; 
                    applyFixedScale(video.gtRoot, video, video.gtUI, nativeVideoEl === video);
                    checkAndRestore();
                });
            }
            video.addEventListener('emptied', () => {
                if (video.currentTime > 2) saveProgress(video);
                if (video.gtState) video.gtState.looseKey = null; 
            });
            // 暂停时立即保存进度
            video.addEventListener('pause', () => {
                if (video.currentTime > 2 && !video.ended) saveProgress(video);
            });
            // 即将播完时也存一次（方便标记已看完）
            video.addEventListener('ended', () => {
                if (video.duration > 10) {
                    const key = getVideoKey(video, true);
                    let history = GM_getValue('gt_video_history', {});
                    // 看完后清除断点，下次从头（或由片头跳过接管）
                    if (history[key]) {
                        delete history[key];
                        GM_setValue('gt_video_history', history);
                    }
                }
            });
            const restoreVol = () => {
                let savedVol = GM_getValue('gt_volume', null);
                let savedMuted = GM_getValue('gt_is_muted', null);
                if (savedVol !== null && !isNaN(savedVol)) video.volume = savedVol;
                if (savedMuted === false && video.muted) video.muted = false;
                video.removeEventListener('play', restoreVol);
                video.removeEventListener('touchstart', restoreVol, {capture: true});
            };
            video.addEventListener('play', restoreVol);
            video.addEventListener('touchstart', restoreVol, {capture: true, passive: true});
        }
        const updateBufferVisual = () => {
            if (video.gtUI && video.duration > 0 && video.buffered && video.buffered.length > 0) {
                const bufBar = video.gtUI.querySelector('.gt-mini-progress .gt-buffer');
                if (bufBar) {
                    let maxBuf = 0;
                    for (let i = 0; i < video.buffered.length; i++) {
                        if (video.buffered.start(i) <= video.currentTime && video.buffered.end(i) > maxBuf) {
                            maxBuf = video.buffered.end(i);
                        }
                    }
                    if (maxBuf === 0) maxBuf = video.buffered.end(video.buffered.length - 1);
                    bufBar.style.width = `${(maxBuf / video.duration) * 100}%`;
                }
            }
        };
        video.addEventListener('progress', updateBufferVisual);
        let lastSaveTime = 0;
        video.addEventListener('timeupdate', () => {
            if (video.gtState && video.gtState.abLoop && video.gtState.abLoop.state === 2) {
                if (video.currentTime >= video.gtState.abLoop.b || video.currentTime < video.gtState.abLoop.a) {
                    video.currentTime = video.gtState.abLoop.a;
                }
            }
            // 同名剧集自动跳过片头/片尾
            tryAutoSkip(video);
            if (video.dataset.gtIsPreview !== 'true' && Math.abs(video.currentTime - lastSaveTime) > 5) {
                saveProgress(video);
                lastSaveTime = video.currentTime;
            }
            if (video.gtUI && video.duration) {
                const fill = video.gtUI.querySelector('.gt-mini-progress .gt-fill');
                if (fill) fill.style.width = `${(video.currentTime / video.duration) * 100}%`;
                const markerA = video.gtUI.querySelector('.gt-mini-progress .gt-ab-marker-a');
                const markerB = video.gtUI.querySelector('.gt-mini-progress .gt-ab-marker-b');
                if (markerA && markerB && video.gtState && video.gtState.abLoop) {
                    const s = video.gtState.abLoop;
                    if (s.state === 1) {
                        markerA.style.display = 'block';
                        markerA.style.left = `${(s.a / video.duration) * 100}%`;
                        markerB.style.display = 'none';
                    } else if (s.state === 2 || s.state === 3) { 
                        markerA.style.display = 'block';
                        markerA.style.left = `${(s.a / video.duration) * 100}%`;
                        markerB.style.display = 'block';
                        markerB.style.left = `${(s.b / video.duration) * 100}%`;
                    } else {
                        markerA.style.display = 'none';
                        markerB.style.display = 'none';
                    }
                }
                const mkI = video.gtUI.querySelector('.gt-mini-progress .gt-intro-marker');
                const mkO = video.gtUI.querySelector('.gt-mini-progress .gt-outro-marker');
                if (mkI && mkO) {
                    const sk = getSeriesSkip();
                    const putMark = (el, sec) => {
                        const t = Number(sec);
                        if (!isFinite(t) || t <= 0 || t >= video.duration) { el.style.display = 'none'; return; }
                        el.style.display = 'block';
                        el.style.left = `${Math.min(100, Math.max(0, (t / video.duration) * 100))}%`;
                    };
                    putMark(mkI, sk && sk.intro);
                    putMark(mkO, sk && sk.outro);
                }
            }
            updateBufferVisual();
            refreshInfoChips(video);
        });
        video.addEventListener('pause', () => { if (Date.now() < enforceStateUntil && enforceTarget === 'playing') video.play().catch(()=>{}); });
        video.addEventListener('play', () => {
            if (Date.now() < enforceStateUntil && enforceTarget === 'paused') video.pause();
            // 开播时尝试跳过片头
            setTimeout(() => tryAutoSkip(video), 400);
        });
        // 换集后重置跳过标记
        video.addEventListener('loadedmetadata', () => {
            delete video.dataset.gtIntroSkipped;
            delete video.dataset.gtOutroSkipped;
            setTimeout(() => tryAutoSkip(video), 600);
        });
    };
    if (nativeVideoEl) {
        nativeVideoEl.dataset.gtIsNaked = 'false';
        nativeVideoEl.gtRoot = document.body;
        document.body.style.setProperty('touch-action', 'var(--gt-touch-action, none)', 'important');
        nativeVideoEl.style.setProperty('touch-action', 'var(--gt-touch-action, none)', 'important');
        nativeVideoEl.style.setProperty('overscroll-behavior', 'none', 'important');
        let uiLayer = buildUI(document.body, nativeVideoEl);
        nativeVideoEl.gtUI = uiLayer;
        initVideoCore(nativeVideoEl);
    } else {
        const scanAndInitCore = () => {
            const vids = document.getElementsByTagName('video');
            if (vids.length > 0) {
                let needsInit = false;
                for (let i = 0; i < vids.length; i++) {
                    if (!vids[i].dataset.gtCoreInit) {
                        needsInit = true;
                        break; 
                    }
                }
                if (needsInit) {
                    Array.from(vids).forEach(initVideoCore);
                }
            }
        };
        
        // 非视频站：探测期有限；激活后或已知视频站才长期扫描
        let __gtScanTicks = 0;
        const __gtScanTimer = setInterval(() => {
            __gtScanTicks++;
            scanAndInitCore();
            reapplyFit();
            if (!__gtFullyActivated && !isKnownVideoSite() && __gtScanTicks > 20) {
                clearInterval(__gtScanTimer);
            }
        }, 1500);
        // 进/退全屏、转屏后站点会重排，基准位移与缩放都要重算
        ['fullscreenchange', 'webkitfullscreenchange', 'orientationchange', 'resize'].forEach((evt) => {
            document.addEventListener(evt, () => {
                try {
                    const vids = document.getElementsByTagName('video');
                    for (let i = 0; i < vids.length; i++) {
                        const v = vids[i];
                        if (!v.dataset || !v.dataset.gtFit) continue;
                        delete v.dataset.gtBase;
                        renderVideoTransform(v);
                    }
                } catch (e) {}
            }, { capture: true, passive: true });
        });
        ['play', 'loadedmetadata'].forEach(evt => {
            document.addEventListener(evt, (e) => {
                if (__gtOffNow) return;
                if (e.target && e.target.tagName === 'VIDEO') {
                    try { ensureActivated('media-event'); } catch (err) {}
                    initVideoCore(e.target);
                }
            }, { capture: true, passive: true });
        });
        scanAndInitCore();
    }
    const setupPlayer = (video) => {
        if (!video) return false;
        if (isPreviewVideo(video)) {
            video.dataset.gtIsPreview = 'true';
            video.dataset.gtSetupDone = 'true';
            return false;
        }
        video.dataset.gtIsPreview = 'false';
        let root = getValidPlayerRoot(video);
        if (!root || root === document.body || root === document.documentElement) return false; 
        
        video.style.setProperty('touch-action', 'var(--gt-touch-action, none)', 'important');
        video.style.setProperty('overscroll-behavior', 'none', 'important');
        video.style.setProperty('transition', 'none', 'important');
        video.style.setProperty('will-change', 'transform', 'important');
        
        const isNaked = isNakedForumVideo(video);
        video.dataset.gtIsNaked = isNaked ? 'true' : 'false';
        if (isNaked && video.parentNode && !video.parentNode.classList.contains('gt-video-wrapper')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'gt-video-wrapper';
            
            const cStyle = window.getComputedStyle(video);
            wrapper.style.position = 'relative';
            wrapper.style.display = (cStyle.display === 'inline' || cStyle.display === 'inline-block') ? 'inline-block' : 'block';
            
            let w = video.style.width || video.getAttribute('width') || cStyle.width;
            let h = video.style.height || video.getAttribute('height') || cStyle.height;
            wrapper.style.width = (!w || w === 'auto' || w === '0px') ? '100%' : w;
            wrapper.style.height = (!h || h === 'auto' || h === '0px') ? '100%' : h;
            wrapper.style.margin = cStyle.margin;
            
            wrapper.style.setProperty('touch-action', 'var(--gt-touch-action, none)', 'important');
            wrapper.style.setProperty('overscroll-behavior', 'none', 'important');
            wrapper.style.background = '#000';
            
            video.parentNode.insertBefore(wrapper, video);
            wrapper.appendChild(video);
            
            video.style.margin = '0';
            video.style.width = '100%';
            video.style.height = '100%';
            if (!video.style.objectFit) video.style.objectFit = 'contain';
            
            root = wrapper;
            video.setAttribute('controlslist', 'nofullscreen');
        }
        if (!isNaked) {
            root.style.setProperty('touch-action', 'var(--gt-touch-action, none)', 'important');
            root.style.setProperty('overscroll-behavior', 'none', 'important');
        }
        if (!video.dataset.gtSetupDone || video.gtRoot !== root) {
            video.dataset.gtSetupDone = 'true';
            video.gtRoot = root; 
            initVideoCore(video); 
        }
        checkAndBuildUI(root, video);
        return true;
    };
    const handleAccumulatedSeek = (dir, uiLayer, video) => {
        activeSeekSide = dir; const stepVal = seekMode === 'sec' ? seekSec : (1 / fpsMode); seekAccumulator += stepVal;
        
        if (video) {
            video.currentTime = dir === 'left' ? Math.max(0, video.currentTime - stepVal) : Math.min(video.duration || 0, video.currentTime + stepVal);
        }
        
        let t = uiLayer.querySelector('.gt-seek-msg');
        if (!t) { 
            t = document.createElement('div'); uiLayer.appendChild(t); 
        }
        t.className = `gt-seek-msg ${dir}`;
        
        let textNode = t.querySelector('.gt-seek-text'); 
        
        if (!textNode || t.dataset.dir !== dir) {
            t.dataset.dir = dir;
            t.innerHTML = TT(dir === 'left' 
                ? `<div class="gt-arrows"><span>‹</span><span class="gt-arrow-slide-l">‹</span></div><span class="gt-seek-text gt-pop-anim">-${seekMode==='sec'?seekAccumulator:Math.round(seekAccumulator*fpsMode)}${seekMode==='sec'?'':i18n.frameUnit}</span>` 
                : `<span class="gt-seek-text gt-pop-anim">+${seekMode==='sec'?seekAccumulator:Math.round(seekAccumulator*fpsMode)}${seekMode==='sec'?'':i18n.frameUnit}</span><div class="gt-arrows"><span class="gt-arrow-slide-r">›</span><span>›</span></div>`);
            textNode = t.querySelector('.gt-seek-text');
        } else {
            textNode.classList.remove('gt-pop-anim');
            void textNode.offsetWidth; 
            textNode.classList.add('gt-pop-anim');
            textNode.innerText = (dir === 'left' ? '-' : '+') + (seekMode === 'sec' ? seekAccumulator : Math.round(seekAccumulator * fpsMode)) + (seekMode === 'sec' ? '' : i18n.frameUnit);
        }
        t.classList.add('show'); clearTimeout(seekSessionTimer);
        
        seekSessionTimer = setTimeout(() => { 
            t.classList.remove('show'); 
            activeSeekSide = null; 
            seekAccumulator = 0; 
            setTimeout(() => { if (t && t.parentNode && !t.classList.contains('show')) t.innerHTML = ''; }, 200); 
        }, 800); 
    };
    const getPinchData = (touches) => {
        const dx = touches[0].clientX - touches[1].clientX, dy = touches[0].clientY - touches[1].clientY;
        return { dist: Math.hypot(dx, dy), cx: (touches[0].clientX + touches[1].clientX) / 2, cy: (touches[0].clientY + touches[1].clientY) / 2 };
    };
    const onStart = (e) => {
        if (__gtOffNow) return;
        const isEx = isExcludedZone(e);
        // 【修复1】：如果触摸点在悬浮窗等排除区域内(!isEx)，才允许清空 UI 显示状态
        if (!getFS() && !isEx) { document.querySelectorAll('.plyr--fullscreen-active, .jw-flag-fullscreen, .gt-fullscreen-active, .gt-ui-visible').forEach(el => { el.classList.remove('plyr--fullscreen-active', 'jw-flag-fullscreen', 'gt-fullscreen-active', 'gt-ui-visible'); el.style.cssText = ''; }); }
        
        const isFS = !!getFS() || (targetP && targetP.classList.contains('gt-fullscreen-active'));
        if (isFS && !isEx && e.touches && e.touches.length > 0) {
            const ty = e.touches[0].clientY;
            if (ty < 50 || ty > window.innerHeight - 50) return;
        }
        
        if (nativeVideoEl) {
            targetV = nativeVideoEl;
            targetP = document.body;
        } else {
            let hit = identify(e); if (!hit || !hit.video) return;
            targetV = hit.video;
            if (targetV.gtState && targetV.gtState.isScreenLocked && !isEx) {
                if (isFS || (targetP && (e.composedPath().includes(targetP) || targetP.contains(e.target)))) {
                    if (e.cancelable) e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
                    if (targetP && targetV) wakeUpUI(targetP, targetV); lastTapTime = Date.now(); return;
                }
            }
            if (isEx) { clearTimeout(lpTimer); return; }
            setupPlayer(targetV);
            targetP = targetV.gtRoot; 
        }
        if (!targetV || !targetP) return;
        if (!targetV.gtState) targetV.gtState = { isScreenLocked: false, pinchMode: 'speed', scale: 1.0, panX: 0, panY: 0, looseKey: null, abLoop: { state: 0, a: -1, b: -1 }, expL: false, expR: false };
        if (targetV.gtState.isScreenLocked && !isEx) {
            if (isFS || (targetP && (e.composedPath().includes(targetP) || targetP.contains(e.target)))) {
                if (e.cancelable) e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
                if (targetP && targetV) wakeUpUI(targetP, targetV); lastTapTime = Date.now(); return;
            }
        }
        
        let uiLayer = targetV.gtUI || (targetP.shadowRoot ? targetP.shadowRoot.querySelector('.gt-ui-layer') : targetP.querySelector('.gt-ui-layer'));
        if (!uiLayer) return;
        clearTimeout(lpTimer); 
        const now = Date.now();
        const actGes = getActiveGestures();
        const isRapid = (now - lastTapTime < 350);
        if (!isRapid) {
            tapCount = 1;
            wasPlayingBeforeSequence = targetV ? !targetV.paused : false;
            wakeUpUI(targetP, targetV);
        } else {
            tapCount++;
        }
        lastTapTime = now;
        if (e.touches && e.touches.length > 1) {
            if (e.cancelable) e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
            tapCount = 0;
            enforceTarget = wasPlayingBeforeSequence ? 'playing' : 'paused'; enforceStateUntil = now + 800;
            if (enforceTarget === 'playing' && targetV.paused) targetV.play().catch(()=>{});
            else if (enforceTarget === 'paused' && !targetV.paused) targetV.pause();
        }
        if (tapCount >= 2) {
            blockGestureUntil = now + 500; 
            if (e.cancelable) e.preventDefault(); 
            e.stopPropagation(); e.stopImmediatePropagation();
            
            const rRect = targetP.getBoundingClientRect();
            const rClientX = (e.touches ? e.touches[0].clientX : e.clientX);
            const rWidth = rRect.width || window.innerWidth;
            const rLeft = rRect.width ? rRect.left : 0;
            const r = (rClientX - rLeft) / rWidth;
            
            if (r < 0.3) { if(actGes.dblSeek) handleAccumulatedSeek('left', uiLayer, targetV); }
            else if (r > 0.7) { if(actGes.dblSeek) handleAccumulatedSeek('right', uiLayer, targetV); }
            else if (tapCount === 2 && targetV.dataset.gtIsPreview !== 'true') {
                if(actGes.dblFs) toggleNativeFullscreen(targetP, targetV);
            }
            if (r < 0.3 || r > 0.7) {
                enforceTarget = wasPlayingBeforeSequence ? 'playing' : 'paused'; enforceStateUntil = now + 800;
                if (enforceTarget === 'playing' && targetV.paused) targetV.play().catch(()=>{});
                else if (enforceTarget === 'paused' && !targetV.paused) targetV.pause();
            } else {
                const expectedState = wasPlayingBeforeSequence;
                const safeRestore = () => {
                    if (targetV) {
                        if (expectedState && targetV.paused) targetV.play().catch(()=>{});
                        else if (!expectedState && !targetV.paused) targetV.pause();
                    }
                }
                setTimeout(safeRestore, 150);
                setTimeout(safeRestore, 400);
            }
            isTouch = false;
            if (getFS()) hideUI(targetV); 
            return; 
        }
        isTouch = true; action = null; startX = e.touches[0].clientX; startY = e.touches[0].clientY;
        
        initVol = targetV.muted ? 0 : targetV.volume;
        if (GM_getValue('gt_vol_boost', false) && targetV.gtGainNode && targetV.gtGainNode.gain.value > 1.0) {
            initVol = targetV.gtGainNode.gain.value;
        }
        
        initTime = targetV.currentTime; initRate = targetV.playbackRate;
        virtualTime = null;
        const bMatch = targetV.style.filter ? targetV.style.filter.match(/brightness\(([\d.]+)\)/) : null;
        initBri = bMatch ? parseFloat(bMatch[1]) : 1.0;
        if (e.touches.length === 2) {
            if (actGes.pinch) {
                const p = getPinchData(e.touches); initPinchDist = p.dist; initCenterX = p.cx; initCenterY = p.cy;
                initScale = targetV.gtState.scale; initPanX = targetV.gtState.panX; initPanY = targetV.gtState.panY; initSpeed = targetV.playbackRate;
                const rect = targetV.getBoundingClientRect(); originDx = initCenterX - (rect.left + rect.width/2 - initPanX); originDy = initCenterY - (rect.top + rect.height/2 - initPanY);
                action = 'pinch'; if (getFS()) hideUI(targetV);
            }
        } else if (e.touches.length === 1 && targetV.gtState.scale === 1.0) {
            if (actGes.long) {
                lpTimer = setTimeout(() => { 
                    if (isTouch && targetV && (!action || action === 'rate')) { 
                        action = 'rate'; targetV.playbackRate = Math.max(0.1, initRate + CFG.rateBase - 1.0); 
                        showMsg(`${targetV.playbackRate.toFixed(1)}x`, targetV); if (getFS()) hideUI(targetV); 
                    } 
                }, CFG.longPress);
            }
        }
    };
    const onMove = (e) => {
        if (__gtOffNow) return;
        if (!targetV || !targetV.gtState) return;
        const vState = targetV.gtState;
        if (vState.isScreenLocked) {
            if (!isExcludedZone(e) && (!!getFS() || (targetP && (e.composedPath().includes(targetP) || targetP.contains(e.target))))) {
                if (e.cancelable) e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
            } return;
        }
        if (!isTouch) return;
        if (e.touches && e.touches.length > 1) clearTimeout(lpTimer);
        
        if (action === 'pinch' || action === 'rate' || action === 'seek' || action === 'vol' || action === 'bri') {
            if (e.cancelable) e.preventDefault();
            e.stopPropagation(); e.stopImmediatePropagation();
        }
        if (action === 'pinch' && e.touches.length === 2) {
            const p = getPinchData(e.touches);
            if (vState.pinchMode === 'zoom') {
                vState.scale = Math.max(1.0, Math.min(CFG.maxScale, initScale * (p.dist/initPinchDist)));
                if (vState.scale > 1.0) { const ds = vState.scale/initScale; vState.panX = (p.cx-initCenterX)+initPanX*ds+originDx*(1-ds); vState.panY = (p.cy-initCenterY)+initPanY*ds+originDy*(1-ds); }
                else { vState.panX = 0; vState.panY = 0; } applyTransform(targetV);
            } else {
                let s = initSpeed + ((p.dist-initPinchDist) * 0.005);
                let finalSpeed = s;
                if (finalSpeed > 0.95 && finalSpeed < 1.05) finalSpeed = 1.0;
                finalSpeed = Math.max(0.1, Math.min(5.0, finalSpeed));
                setRateThrottled(targetV, finalSpeed); 
                showMsg(finalSpeed === 1.0 ? '1.0x' : `${finalSpeed.toFixed(2)}x`, targetV);
            } return;
        }
        if (action === 'pinch' || action === 'pinch_wait') return; 
        const dx = e.touches[0].clientX - startX, dy = startY - e.touches[0].clientY;
        if (action === 'rate') { targetV.playbackRate = Math.max(0.1, Math.min(initRate + 5.0, initRate + (CFG.rateBase + dx * CFG.senseRate) - 1.0)); showMsg(`${targetV.playbackRate.toFixed(1)}x`, targetV); return; }
        
        const actGes = getActiveGestures();
        if (!action) { 
            if (Math.abs(dx) > CFG.minDist || Math.abs(dy) > CFG.minDist) { 
                clearTimeout(lpTimer); 
                
                const isVert = Math.abs(dy) > Math.abs(dx);
                const isFS = !!getFS() || (targetP && targetP.classList.contains('gt-fullscreen-active'));
                
                const xMode = getSiteXMode();
                const allowX = (xMode === 3) || (xMode === 1 && !isFS) || (xMode === 2 && isFS);
                
                if (isVert && allowX) {
                    action = 'scroll';
                } else {
                    let detAct = 'seek';
                    if (isVert) detAct = (startX < innerWidth/2) ? 'bri' : 'vol';
                    
                    if (detAct === 'seek' && !actGes.swpSeek) return;
                    if (detAct === 'vol' && !actGes.swpVol) return;
                    if (detAct === 'bri' && !actGes.swpBri) return;
                    action = detAct; 
                    enforceTarget = wasPlayingBeforeSequence ? 'playing' : 'paused'; 
                    enforceStateUntil = Date.now() + 800;
                    if (enforceTarget === 'playing' && targetV.paused) targetV.play().catch(()=>{});
                    else if (enforceTarget === 'paused' && !targetV.paused) targetV.pause();
                    
                    if (isFS) hideUI(targetV);
                }
            } else {
                if (e.cancelable && targetV.dataset.gtIsNaked === 'true') {
                    e.preventDefault();
                }
                return; 
            }
        }
        const now = Date.now();
        const canUpdateVisual = (now - lastThrottledTime > 32);
        if (action === 'seek') { 
            virtualTime = Math.max(0, Math.min(targetV.duration||0, initTime + dx * CFG.senseX)); 
            if (canUpdateVisual) {
                const formatTime = (t) => { let h = Math.floor(t / 3600).toString().padStart(2, '0'); let m = Math.floor((t % 3600) / 60).toString().padStart(2, '0'); let s = Math.floor(t % 60).toString().padStart(2, '0'); return h !== '00' ? `${h}:${m}:${s}` : `${m}:${s}`; };
                showMsg(`${formatTime(virtualTime)}`, targetV); 
                
                if (targetV.gtUI && targetV.duration > 0) {
                    const sm = targetV.gtUI.querySelector('.gt-seek-marker');
                    if (sm) { sm.style.opacity = '1'; sm.style.left = `${(virtualTime / targetV.duration) * 100}%`; }
                }
                
                lastThrottledTime = now;
            }
        }
        else if (action === 'vol') { 
            if (canUpdateVisual) {
                let boostActive = GM_getValue('gt_vol_boost', false);
                let sense = boostActive ? CFG.senseY * 0.5 : CFG.senseY; 
                let totalVol = initVol + dy/innerHeight * 2 * sense;
                
                const safeZero = 0.001;
                
                if (boostActive) {
                    totalVol = Math.max(safeZero, Math.min(2.0, totalVol));
                    if (totalVol > safeZero && targetV.muted) targetV.muted = false;
                    if (totalVol <= 1.0) {
                        targetV.volume = totalVol;
                        if (targetV.gtGainNode) targetV.gtGainNode.gain.value = 1.0;
                    } else {
                        targetV.volume = 1.0;
                        try {
                            if (!targetV.gtAudioInit) {
                                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                                if (AudioContextClass) {
                                    let audioCtx = new AudioContextClass();
                                    let source = audioCtx.createMediaElementSource(targetV);
                                    let gainNode = audioCtx.createGain();
                                    source.connect(gainNode);
                                    gainNode.connect(audioCtx.destination);
                                    targetV.gtAudioCtx = audioCtx;
                                    targetV.gtGainNode = gainNode;
                                    targetV.gtAudioInit = true;
                                }
                            }
                            if (targetV.gtGainNode) {
                                targetV.gtGainNode.gain.value = totalVol;
                            }
                        } catch (err) {
                            totalVol = 1.0;
                            targetV.volume = 1.0;
                            showMsg(i18n.boostFailed, targetV);
                        }
                    }
                    showMsg(`Vol: ${totalVol === safeZero ? 0 : Math.round(totalVol*100)}%`, targetV); 
                } else {
                    targetV.volume = Math.max(safeZero, Math.min(1, totalVol)); 
                    if (targetV.volume > safeZero && targetV.muted) targetV.muted = false;
                    showMsg(`Vol: ${targetV.volume === safeZero ? 0 : Math.round(targetV.volume*100)}%`, targetV); 
                }
                lastThrottledTime = now;
            }
        }
        else if (action === 'bri') { 
            if (canUpdateVisual) {
                let b = Math.max(0.1, Math.min(1.3, initBri + dy/innerHeight * 2 * CFG.senseY)); 
                
                if (b <= 1.0) {
                    targetV.style.filter = `brightness(${b})`;
                } else {
                    let c = 1.0 - ((b - 1.0) * 0.3); 
                    targetV.style.filter = `brightness(${b}) contrast(${c})`;
                }
                
                showMsg(`Bri: ${Math.round(b*100)}%`, targetV); 
                lastThrottledTime = now;
            }
        }
    };
    const onEnd = (e) => {
        if (__gtOffNow) return;
        const now = Date.now();
        const isEx = isExcludedZone(e);
        
        if (now < blockGestureUntil && !isEx) {
            e.stopPropagation(); e.stopImmediatePropagation();
            if (e.cancelable) e.preventDefault();
            isTouch = false;
            return;
        }
        if (targetV && targetV.gtState && targetV.gtState.isScreenLocked) {
            if (!isEx && (!!getFS() || (targetP && (e.composedPath().includes(targetP) || targetP.contains(e.target))))) { e.stopPropagation(); e.stopImmediatePropagation(); }
            isTouch = false; return;
        }
        if (!isTouch) return;
        if (e.touches.length > 0) { if (action === 'pinch') action = 'pinch_wait'; return; }
        
        if (pendingRate !== null && targetV) { targetV.playbackRate = pendingRate; pendingRate = null; }
        if (action === 'seek' && virtualTime !== null && targetV) {
            targetV.currentTime = virtualTime;
            virtualTime = null;
            if (targetV.gtUI) {
                const sm = targetV.gtUI.querySelector('.gt-seek-marker');
                if (sm) sm.style.opacity = '0';
            }
        }
        clearTimeout(lpTimer); 
        if (action === 'rate' && targetV) { targetV.playbackRate = initRate; showMsg('', targetV); wakeUpUI(targetP, targetV); }
        if ((action === 'pinch' || action === 'pinch_wait' || action === 'pan') && targetV) { wakeUpUI(targetP, targetV); }
        
        if (!action) { 
            if (!activeSeekSide) wakeUpUI(targetP, targetV); 
            if (tapCount >= 2) blockGestureUntil = now + 500;
        } else if (action === 'scroll') {
        } else { 
            blockGestureUntil = now + 500; 
        }
        isTouch = false; targetV = null; action = null;
    };
    const installGestureHooks = () => {
        if (__gtGestureHooked) return;
        __gtGestureHooked = true;
        const pOpt = { passive: false, capture: true };
        document.addEventListener('touchstart', onStart, pOpt);
        document.addEventListener('touchmove', onMove, pOpt);
        document.addEventListener('touchend', onEnd, pOpt);
        document.addEventListener('touchcancel', onEnd, pOpt);
        ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'click', 'dblclick'].forEach(evt => {
            document.addEventListener(evt, (e) => {
                if (__gtOffNow) return;
                const isEx = isExcludedZone(e);
                if (evt === 'pointermove' && isTouch && action) {
                    if (action !== 'scroll') {
                        if (e.cancelable) e.preventDefault();
                        e.stopPropagation();
                        e.stopImmediatePropagation();
                    }
                    return;
                }
                if (evt === 'dblclick' && !isEx && (nativeVideoEl || identify(e))) {
                    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
                    return;
                }
                if (Date.now() < blockGestureUntil) {
                    if (!isEx) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
                } else if (evt === 'click') {
                    const isL = targetV && targetV.gtState && targetV.gtState.isScreenLocked && !isEx && ((!!getFS()) || (targetP && (e.composedPath().includes(targetP) || targetP.contains(e.target))));
                    if (activeSeekSide || isL) { e.stopPropagation(); e.stopImmediatePropagation(); e.preventDefault(); if (isL && targetP && targetV) wakeUpUI(targetP, targetV); }
                }
            }, { capture: true, passive: false });
        });
    };
    // 非视频页：不立刻挂全局触摸/网络；仅轻量探测播放器
    // 已知视频站也要真的在播放器页才立即激活（首页/详情页的预览小视频不算）
    const __gtHasRealPlayer = () => {
        try {
            const vp = (window.innerWidth || 0) * (window.innerHeight || 0);
            const okBox = (el, minW, minH) => {
                if (!el) return false;
                if (el.getClientRects && el.getClientRects().length === 0) return false;
                const r = el.getBoundingClientRect();
                if (!r || r.width < minW || r.height < minH) return false;
                const cs = window.getComputedStyle ? getComputedStyle(el) : null;
                if (cs && (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0)) return false;
                if (vp && r.width * r.height < vp * 0.05) return false;   // 手机竖屏播放器占比偏低，门槛取 5%
                return true;
            };
            const vids = document.querySelectorAll('video');
            for (let i = 0; i < vids.length; i++) {
                const v = vids[i];
                if (v.muted && v.loop && !v.controls) continue;   // 背景 / 预览循环小片
                if (!okBox(v, 200, 112)) continue;
                if (v.currentSrc || v.getAttribute('src') || v.duration > 0 || v.readyState > 0) return true;
            }
            const box = document.querySelector('.html5-video-player, #movie_player, .bpx-player-container, .txp_player, .h5player, .dplayer, .artplayer, .art-video-player, .jwplayer, .video-js, .plyr, .xgplayer, .MacPlayer, #player-con');
            if (okBox(box, 200, 112)) return true;
        } catch (e) { /* ignore */ }
        return false;
    };
    if (isKnownVideoSite() && __gtHasRealPlayer()) {
        ensureActivated('known-video-site');
    } else {
        let __gtProbeTries = 0;
        const __gtMaxProbe = 40; // ~20s
        const __gtProbe = () => {
            __gtProbeTries++;
            const hasVideo = __gtHasRealPlayer();
            if (hasVideo) {
                ensureActivated('video-detected');
                return true;
            }
            if (__gtProbeTries >= __gtMaxProbe) {
                // 确认无视频：停止探测，整页保持零注入状态
                return true;
            }
            return false;
        };
        if (!__gtProbe()) {
            const __gtProbeTimer = setInterval(() => {
                if (__gtProbe()) clearInterval(__gtProbeTimer);
            }, 500);
            // DOM 变化时提前发现播放器
            try {
                const mo = new MutationObserver(() => {
                    if (__gtHasRealPlayer()) {
                        ensureActivated('video-mutation');
                        try { mo.disconnect(); } catch(e) {}
                        clearInterval(__gtProbeTimer);
                    }
                });
                const startMo = () => {
                    if (document.documentElement) mo.observe(document.documentElement, { childList: true, subtree: true });
                };
                if (document.documentElement) startMo();
                else document.addEventListener('DOMContentLoaded', startMo, { once: true });
            } catch (e) {}
        }
    }
  /* ===== MP v2 接线：面板开启/关闭直接开关脚本自带的综合控制面板；工具项挂到基本页底部 ===== */
  MP.attach({
    open: function () { try { openSettingsPanel(); } catch (e) {} },
    close: function () { var o = document.getElementById('gt-settings-overlay'); if (o) o.remove(); },
    isOpen: function () { return !!document.getElementById('gt-settings-overlay'); },
    mount: function () {
      var o = document.getElementById('gt-settings-overlay');
      return o ? o.querySelector('.gt-scroll-area') : null;
    }
  });
})();
