// ==UserScript==
// @name         📱 Markdown（手机版）
// @name:zh-CN   📱 Markdown（手机版）
// @name:en      📱 Post to Markdown (Mobile)
// @name:fr      📱 Publication vers Markdown (mobile)
// @namespace    local.edge-userscripts/universal-post-to-markdown
// @version      12.3.0.1.1
// @description  全站帖子导出 Markdown+图片/视频（X/Threads/Reddit/IG/FB/Pinterest/DM/TikTok/TG/微博/小红书/CSDN/知乎）。手机端帖旁悬浮/总开关；分站视频挖掘与多视频合并；Reddit 优先音画一体；文件名「作者 - 标题」；浏览器直下 + 可选 1DM/1DM+。
// @description:en  Mobile build: floating export button on each post plus a master switch; per-site video mining and multi-video merge; Reddit keeps audio and video together.
// @description:fr  Version mobile : bouton d'export flottant sur chaque publication et interrupteur principal ; extraction vidéo par site et fusion de plusieurs vidéos ; Reddit conserve l'audio et la vidéo ensemble ; nom de fichier « auteur - titre » ; téléchargement direct et 1DM/1DM+ en option.
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-20 12.3.0.1.0 三种语言 @name 统一加 📱 前缀，补 @name:zh-CN
// @changelog   2026-12-20 12.3.0.0.0 面板文案中英法三语 + 面板内语言切换（中 / EN / FR，键 upm-lang，改完立即生效）；新增面板内手势清单（帖旁 ⬇ 按钮轻点打开、总开关轻点 / 拖动 / 长按锁定、点面板外关闭）；面板内容可上下滑动；@name 平台 Emoji
// @changelog   2026-12-17 12.2.0.0.0 面板合一（不再多套一层）：菜单只留「🧰 面板：开启 / 关闭」+「🙈 总开关按钮」显隐，面板开关直接打开帖子旁的导出菜单（悬浮开启/关闭、锁定、重置位置都在该菜单里，不再重复注册菜单项）
// @changelog   2026-12-16 12.1.1.0.0 面板关闭键修复：手机端点「×」不再被标题栏拖动吃掉（按下即关），触屏取点做兜底
// @changelog   2026-12-16 12.1.0.0.0 菜单收纳：插件菜单只留「⚙️ 工具面板」和名单项（本站加入/移出黑白名单），其余功能与「打开设置」入口全部搬进可拖动、可关闭的悬浮面板；面板按「设置 / 操作」分区，每行直接复用原菜单项的函数，脚本逻辑不变

// @author       Jackson Smith
// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
// @license      MIT
// @icon         data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%230ea5e9'/%3E%3Cstop offset='100%25' stop-color='%236366f1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx='32' cy='32' r='30' fill='url(%23g)'/%3E%3Cpath fill='%23fff' d='M18 16h10.5c5.2 0 8.5 2.8 8.5 7.2 0 3.2-1.7 5.5-4.4 6.6L38 48h-7.2l-4.6-16.2H24.5V48H18V16zm6.5 6.2v9.2h3.3c2.8 0 4.4-1.4 4.4-3.6s-1.6-3.6-4.4-3.6h-3.3z'/%3E%3Cpath fill='%23fff' opacity='.9' d='M42 28v8h-3.5l4.5 8 4.5-8H44v-8h-2z'/%3E%3C/svg%3E
// @match        *://x.com/*
// @match        *://*.x.com/*
// @match        *://twitter.com/*
// @match        *://*.twitter.com/*
// @match        *://www.threads.com/*
// @match        *://threads.com/*
// @match        *://*.threads.com/*
// @match        *://www.threads.net/*
// @match        *://threads.net/*
// @match        *://*.threads.net/*
// @match        *://reddit.com/*
// @match        *://*.reddit.com/*
// @match        *://instagram.com/*
// @match        *://*.instagram.com/*
// @match        *://www.instagram.com/*
// @match        *://facebook.com/*
// @match        *://*.facebook.com/*
// @match        *://www.facebook.com/*
// @match        *://m.facebook.com/*
// @match        *://touch.facebook.com/*
// @match        *://mbasic.facebook.com/*
// @match        *://fb.com/*
// @match        *://*.fb.com/*
// @match        *://fb.watch/*
// @match        *://www.fb.watch/*
// @match        *://pinterest.com/*
// @match        *://*.pinterest.com/*
// @match        *://www.pinterest.com/*
// @match        *://pin.it/*
// @match        *://dailymotion.com/*
// @match        *://*.dailymotion.com/*
// @match        *://www.dailymotion.com/*
// @match        *://dai.ly/*
// @match        *://tiktok.com/*
// @match        *://*.tiktok.com/*
// @match        *://www.tiktok.com/*
// @match        *://vm.tiktok.com/*
// @match        *://vt.tiktok.com/*
// @match        *://t.me/*
// @match        *://telegram.me/*
// @match        *://weibo.com/*
// @match        *://*.weibo.com/*
// @match        *://m.weibo.cn/*
// @match        *://weibo.cn/*
// @match        *://*.weibo.cn/*
// @match        *://s.weibo.com/*
// @match        *://media.weibo.cn/*
// @match        *://xiaohongshu.com/*
// @match        *://*.xiaohongshu.com/*
// @match        *://www.xiaohongshu.com/*
// @match        *://m.xiaohongshu.com/*
// @match        *://xhslink.com/*
// @match        *://*.xhslink.com/*
// @match        *://csdn.net/*
// @match        *://*.csdn.net/*
// @match        *://blog.csdn.net/*
// @match        *://m.csdn.net/*
// @match        *://www.csdn.net/*
// @match        *://zhihu.com/*
// @match        *://*.zhihu.com/*
// @match        *://www.zhihu.com/*
// @match        *://m.zhihu.com/*
// @match        *://zhuanlan.zhihu.com/*
// @match        *://m.reddit.com/*
// @match        *://old.reddit.com/*
// @match        *://m.tiktok.com/*
// @match        *://m.instagram.com/*
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @grant        GM_setClipboard
// @grant        GM_download
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @connect      *
// @run-at       document-idle
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/universal-post-to-markdown/universal-post-to-markdown-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/universal-post-to-markdown/universal-post-to-markdown-mobile.user.js
// @exclude      *://accounts.google.com/*
// @exclude      *://login.microsoftonline.com/*
// @exclude      *://login.live.com/*
// @exclude      *://id.apple.com/*
// @exclude      *://login.taobao.com/*
// @exclude      *://passport.jd.com/*
// @exclude      *://passport.baidu.com/*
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
    list: function () { return entries.slice(); },
    tools: function () { return tools.slice(); },
    title: titleText || '面板',
    hasMenu: !!realReg
  };
}

var MP = __mkMPanel('upmd', 'Markdown 面板');

/* =============================================================================
 * 脚本简介
 *   手机浏览器（油猴）下一键导出当前帖为 Markdown，并下载图片/视频。
 *   支持 X/Threads/Reddit/IG/FB/Pinterest/TikTok/TG/微博/小红书/CSDN/知乎等；
 *   分站视频识别、多视频合并、Reddit 防卡顿、作者-标题命名；
 *   默认浏览器直下；可选外部工具 1DM / 1DM+（仅媒体 CDN 直链，不推帖子网页）。
 *
 * 版本号规则（主.次.修订，每位 0–9，单循环，满 10 向前进位）
 *   · 修订位 0→1→…→9，下一档进位到次版本并清零修订（如 3.1.9 → 3.2.0）
 *   · 次版本同理，满 10 进位主版本（如 3.9.9 → 4.0.0）
 *   · 功能/兼容性变化升次版本；小修复升修订；重大架构升主版本
 * 近几期：见上方 @changelog
 * =========================================================================== */
/* ==== 本地化内嵌依赖（开始） ==== */
/* JSZip 3.10.1（MIT License, (c) Stuart Knightley）内嵌，去 CDN 依赖 */
/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/

!function(e){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=e();else if("function"==typeof define&&define.amd)define([],e);else{("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).JSZip=e()}}(function(){return function s(a,o,h){function u(r,e){if(!o[r]){if(!a[r]){var t="function"==typeof require&&require;if(!e&&t)return t(r,!0);if(l)return l(r,!0);var n=new Error("Cannot find module '"+r+"'");throw n.code="MODULE_NOT_FOUND",n}var i=o[r]={exports:{}};a[r][0].call(i.exports,function(e){var t=a[r][1][e];return u(t||e)},i,i.exports,s,a,o,h)}return o[r].exports}for(var l="function"==typeof require&&require,e=0;e<h.length;e++)u(h[e]);return u}({1:[function(e,t,r){"use strict";var d=e("./utils"),c=e("./support"),p="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";r.encode=function(e){for(var t,r,n,i,s,a,o,h=[],u=0,l=e.length,f=l,c="string"!==d.getTypeOf(e);u<e.length;)f=l-u,n=c?(t=e[u++],r=u<l?e[u++]:0,u<l?e[u++]:0):(t=e.charCodeAt(u++),r=u<l?e.charCodeAt(u++):0,u<l?e.charCodeAt(u++):0),i=t>>2,s=(3&t)<<4|r>>4,a=1<f?(15&r)<<2|n>>6:64,o=2<f?63&n:64,h.push(p.charAt(i)+p.charAt(s)+p.charAt(a)+p.charAt(o));return h.join("")},r.decode=function(e){var t,r,n,i,s,a,o=0,h=0,u="data:";if(e.substr(0,u.length)===u)throw new Error("Invalid base64 input, it looks like a data url.");var l,f=3*(e=e.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(e.charAt(e.length-1)===p.charAt(64)&&f--,e.charAt(e.length-2)===p.charAt(64)&&f--,f%1!=0)throw new Error("Invalid base64 input, bad content length.");for(l=c.uint8array?new Uint8Array(0|f):new Array(0|f);o<e.length;)t=p.indexOf(e.charAt(o++))<<2|(i=p.indexOf(e.charAt(o++)))>>4,r=(15&i)<<4|(s=p.indexOf(e.charAt(o++)))>>2,n=(3&s)<<6|(a=p.indexOf(e.charAt(o++))),l[h++]=t,64!==s&&(l[h++]=r),64!==a&&(l[h++]=n);return l}},{"./support":30,"./utils":32}],2:[function(e,t,r){"use strict";var n=e("./external"),i=e("./stream/DataWorker"),s=e("./stream/Crc32Probe"),a=e("./stream/DataLengthProbe");function o(e,t,r,n,i){this.compressedSize=e,this.uncompressedSize=t,this.crc32=r,this.compression=n,this.compressedContent=i}o.prototype={getContentWorker:function(){var e=new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")),t=this;return e.on("end",function(){if(this.streamInfo.data_length!==t.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),e},getCompressedWorker:function(){return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},o.createWorkerFrom=function(e,t,r){return e.pipe(new s).pipe(new a("uncompressedSize")).pipe(t.compressWorker(r)).pipe(new a("compressedSize")).withStreamInfo("compression",t)},t.exports=o},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,r){"use strict";var n=e("./stream/GenericWorker");r.STORE={magic:"\0\0",compressWorker:function(){return new n("STORE compression")},uncompressWorker:function(){return new n("STORE decompression")}},r.DEFLATE=e("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,r){"use strict";var n=e("./utils");var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t){return void 0!==e&&e.length?"string"!==n.getTypeOf(e)?function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}(0|t,e,e.length,0):function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t.charCodeAt(a))];return-1^e}(0|t,e,e.length,0):0}},{"./utils":32}],5:[function(e,t,r){"use strict";r.base64=!1,r.binary=!1,r.dir=!1,r.createFolders=!0,r.date=null,r.compression=null,r.compressionOptions=null,r.comment=null,r.unixPermissions=null,r.dosPermissions=null},{}],6:[function(e,t,r){"use strict";var n=null;n="undefined"!=typeof Promise?Promise:e("lie"),t.exports={Promise:n}},{lie:37}],7:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Uint32Array,i=e("pako"),s=e("./utils"),a=e("./stream/GenericWorker"),o=n?"uint8array":"array";function h(e,t){a.call(this,"FlateWorker/"+e),this._pako=null,this._pakoAction=e,this._pakoOptions=t,this.meta={}}r.magic="\b\0",s.inherits(h,a),h.prototype.processChunk=function(e){this.meta=e.meta,null===this._pako&&this._createPako(),this._pako.push(s.transformTo(o,e.data),!1)},h.prototype.flush=function(){a.prototype.flush.call(this),null===this._pako&&this._createPako(),this._pako.push([],!0)},h.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this._pako=null},h.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var t=this;this._pako.onData=function(e){t.push({data:e,meta:t.meta})}},r.compressWorker=function(e){return new h("Deflate",e)},r.uncompressWorker=function(){return new h("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,r){"use strict";function A(e,t){var r,n="";for(r=0;r<t;r++)n+=String.fromCharCode(255&e),e>>>=8;return n}function n(e,t,r,n,i,s){var a,o,h=e.file,u=e.compression,l=s!==O.utf8encode,f=I.transformTo("string",s(h.name)),c=I.transformTo("string",O.utf8encode(h.name)),d=h.comment,p=I.transformTo("string",s(d)),m=I.transformTo("string",O.utf8encode(d)),_=c.length!==h.name.length,g=m.length!==d.length,b="",v="",y="",w=h.dir,k=h.date,x={crc32:0,compressedSize:0,uncompressedSize:0};t&&!r||(x.crc32=e.crc32,x.compressedSize=e.compressedSize,x.uncompressedSize=e.uncompressedSize);var S=0;t&&(S|=8),l||!_&&!g||(S|=2048);var z=0,C=0;w&&(z|=16),"UNIX"===i?(C=798,z|=function(e,t){var r=e;return e||(r=t?16893:33204),(65535&r)<<16}(h.unixPermissions,w)):(C=20,z|=function(e){return 63&(e||0)}(h.dosPermissions)),a=k.getUTCHours(),a<<=6,a|=k.getUTCMinutes(),a<<=5,a|=k.getUTCSeconds()/2,o=k.getUTCFullYear()-1980,o<<=4,o|=k.getUTCMonth()+1,o<<=5,o|=k.getUTCDate(),_&&(v=A(1,1)+A(B(f),4)+c,b+="up"+A(v.length,2)+v),g&&(y=A(1,1)+A(B(p),4)+m,b+="uc"+A(y.length,2)+y);var E="";return E+="\n\0",E+=A(S,2),E+=u.magic,E+=A(a,2),E+=A(o,2),E+=A(x.crc32,4),E+=A(x.compressedSize,4),E+=A(x.uncompressedSize,4),E+=A(f.length,2),E+=A(b.length,2),{fileRecord:R.LOCAL_FILE_HEADER+E+f+b,dirRecord:R.CENTRAL_FILE_HEADER+A(C,2)+E+A(p.length,2)+"\0\0\0\0"+A(z,4)+A(n,4)+f+b+p}}var I=e("../utils"),i=e("../stream/GenericWorker"),O=e("../utf8"),B=e("../crc32"),R=e("../signature");function s(e,t,r,n){i.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=t,this.zipPlatform=r,this.encodeFileName=n,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}I.inherits(s,i),s.prototype.push=function(e){var t=e.meta.percent||0,r=this.entriesCount,n=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,i.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:r?(t+100*(r-n-1))/r:100}}))},s.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var t=this.streamFiles&&!e.file.dir;if(t){var r=n(e,t,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:r.fileRecord,meta:{percent:0}})}else this.accumulate=!0},s.prototype.closedSource=function(e){this.accumulate=!1;var t=this.streamFiles&&!e.file.dir,r=n(e,t,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(r.dirRecord),t)this.push({data:function(e){return R.DATA_DESCRIPTOR+A(e.crc32,4)+A(e.compressedSize,4)+A(e.uncompressedSize,4)}(e),meta:{percent:100}});else for(this.push({data:r.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},s.prototype.flush=function(){for(var e=this.bytesWritten,t=0;t<this.dirRecords.length;t++)this.push({data:this.dirRecords[t],meta:{percent:100}});var r=this.bytesWritten-e,n=function(e,t,r,n,i){var s=I.transformTo("string",i(n));return R.CENTRAL_DIRECTORY_END+"\0\0\0\0"+A(e,2)+A(e,2)+A(t,4)+A(r,4)+A(s.length,2)+s}(this.dirRecords.length,r,e,this.zipComment,this.encodeFileName);this.push({data:n,meta:{percent:100}})},s.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},s.prototype.registerPrevious=function(e){this._sources.push(e);var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.closedSource(t.previous.streamInfo),t._sources.length?t.prepareNextSource():t.end()}),e.on("error",function(e){t.error(e)}),this},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},s.prototype.error=function(e){var t=this._sources;if(!i.prototype.error.call(this,e))return!1;for(var r=0;r<t.length;r++)try{t[r].error(e)}catch(e){}return!0},s.prototype.lock=function(){i.prototype.lock.call(this);for(var e=this._sources,t=0;t<e.length;t++)e[t].lock()},t.exports=s},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,r){"use strict";var u=e("../compressions"),n=e("./ZipFileWorker");r.generateWorker=function(e,a,t){var o=new n(a.streamFiles,t,a.platform,a.encodeFileName),h=0;try{e.forEach(function(e,t){h++;var r=function(e,t){var r=e||t,n=u[r];if(!n)throw new Error(r+" is not a valid compression method !");return n}(t.options.compression,a.compression),n=t.options.compressionOptions||a.compressionOptions||{},i=t.dir,s=t.date;t._compressWorker(r,n).withStreamInfo("file",{name:e,dir:i,date:s,comment:t.comment||"",unixPermissions:t.unixPermissions,dosPermissions:t.dosPermissions}).pipe(o)}),o.entriesCount=h}catch(e){o.error(e)}return o}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,r){"use strict";function n(){if(!(this instanceof n))return new n;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var e=new n;for(var t in this)"function"!=typeof this[t]&&(e[t]=this[t]);return e}}(n.prototype=e("./object")).loadAsync=e("./load"),n.support=e("./support"),n.defaults=e("./defaults"),n.version="3.10.1",n.loadAsync=function(e,t){return(new n).loadAsync(e,t)},n.external=e("./external"),t.exports=n},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,r){"use strict";var u=e("./utils"),i=e("./external"),n=e("./utf8"),s=e("./zipEntries"),a=e("./stream/Crc32Probe"),l=e("./nodejsUtils");function f(n){return new i.Promise(function(e,t){var r=n.decompressed.getContentWorker().pipe(new a);r.on("error",function(e){t(e)}).on("end",function(){r.streamInfo.crc32!==n.decompressed.crc32?t(new Error("Corrupted zip : CRC32 mismatch")):e()}).resume()})}t.exports=function(e,o){var h=this;return o=u.extend(o||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:n.utf8decode}),l.isNode&&l.isStream(e)?i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):u.prepareContent("the loaded zip file",e,!0,o.optimizedBinaryString,o.base64).then(function(e){var t=new s(o);return t.load(e),t}).then(function(e){var t=[i.Promise.resolve(e)],r=e.files;if(o.checkCRC32)for(var n=0;n<r.length;n++)t.push(f(r[n]));return i.Promise.all(t)}).then(function(e){for(var t=e.shift(),r=t.files,n=0;n<r.length;n++){var i=r[n],s=i.fileNameStr,a=u.resolve(i.fileNameStr);h.file(a,i.decompressed,{binary:!0,optimizedBinaryString:!0,date:i.date,dir:i.dir,comment:i.fileCommentStr.length?i.fileCommentStr:null,unixPermissions:i.unixPermissions,dosPermissions:i.dosPermissions,createFolders:o.createFolders}),i.dir||(h.file(a).unsafeOriginalName=s)}return t.zipComment.length&&(h.comment=t.zipComment),h})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../stream/GenericWorker");function s(e,t){i.call(this,"Nodejs stream input adapter for "+e),this._upstreamEnded=!1,this._bindStream(t)}n.inherits(s,i),s.prototype._bindStream=function(e){var t=this;(this._stream=e).pause(),e.on("data",function(e){t.push({data:e,meta:{percent:0}})}).on("error",function(e){t.isPaused?this.generatedError=e:t.error(e)}).on("end",function(){t.isPaused?t._upstreamEnded=!0:t.end()})},s.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,r){"use strict";var i=e("readable-stream").Readable;function n(e,t,r){i.call(this,t),this._helper=e;var n=this;e.on("data",function(e,t){n.push(e)||n._helper.pause(),r&&r(t)}).on("error",function(e){n.emit("error",e)}).on("end",function(){n.push(null)})}e("../utils").inherits(n,i),n.prototype._read=function(){this._helper.resume()},t.exports=n},{"../utils":32,"readable-stream":16}],14:[function(e,t,r){"use strict";t.exports={isNode:"undefined"!=typeof Buffer,newBufferFrom:function(e,t){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,t);if("number"==typeof e)throw new Error('The "data" argument must not be a number');return new Buffer(e,t)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var t=new Buffer(e);return t.fill(0),t},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&"function"==typeof e.on&&"function"==typeof e.pause&&"function"==typeof e.resume}}},{}],15:[function(e,t,r){"use strict";function s(e,t,r){var n,i=u.getTypeOf(t),s=u.extend(r||{},f);s.date=s.date||new Date,null!==s.compression&&(s.compression=s.compression.toUpperCase()),"string"==typeof s.unixPermissions&&(s.unixPermissions=parseInt(s.unixPermissions,8)),s.unixPermissions&&16384&s.unixPermissions&&(s.dir=!0),s.dosPermissions&&16&s.dosPermissions&&(s.dir=!0),s.dir&&(e=g(e)),s.createFolders&&(n=_(e))&&b.call(this,n,!0);var a="string"===i&&!1===s.binary&&!1===s.base64;r&&void 0!==r.binary||(s.binary=!a),(t instanceof c&&0===t.uncompressedSize||s.dir||!t||0===t.length)&&(s.base64=!1,s.binary=!0,t="",s.compression="STORE",i="string");var o=null;o=t instanceof c||t instanceof l?t:p.isNode&&p.isStream(t)?new m(e,t):u.prepareContent(e,t,s.binary,s.optimizedBinaryString,s.base64);var h=new d(e,o,s);this.files[e]=h}var i=e("./utf8"),u=e("./utils"),l=e("./stream/GenericWorker"),a=e("./stream/StreamHelper"),f=e("./defaults"),c=e("./compressedObject"),d=e("./zipObject"),o=e("./generate"),p=e("./nodejsUtils"),m=e("./nodejs/NodejsStreamInputAdapter"),_=function(e){"/"===e.slice(-1)&&(e=e.substring(0,e.length-1));var t=e.lastIndexOf("/");return 0<t?e.substring(0,t):""},g=function(e){return"/"!==e.slice(-1)&&(e+="/"),e},b=function(e,t){return t=void 0!==t?t:f.createFolders,e=g(e),this.files[e]||s.call(this,e,null,{dir:!0,createFolders:t}),this.files[e]};function h(e){return"[object RegExp]"===Object.prototype.toString.call(e)}var n={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(e){var t,r,n;for(t in this.files)n=this.files[t],(r=t.slice(this.root.length,t.length))&&t.slice(0,this.root.length)===this.root&&e(r,n)},filter:function(r){var n=[];return this.forEach(function(e,t){r(e,t)&&n.push(t)}),n},file:function(e,t,r){if(1!==arguments.length)return e=this.root+e,s.call(this,e,t,r),this;if(h(e)){var n=e;return this.filter(function(e,t){return!t.dir&&n.test(e)})}var i=this.files[this.root+e];return i&&!i.dir?i:null},folder:function(r){if(!r)return this;if(h(r))return this.filter(function(e,t){return t.dir&&r.test(e)});var e=this.root+r,t=b.call(this,e),n=this.clone();return n.root=t.name,n},remove:function(r){r=this.root+r;var e=this.files[r];if(e||("/"!==r.slice(-1)&&(r+="/"),e=this.files[r]),e&&!e.dir)delete this.files[r];else for(var t=this.filter(function(e,t){return t.name.slice(0,r.length)===r}),n=0;n<t.length;n++)delete this.files[t[n].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(e){var t,r={};try{if((r=u.extend(e||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:i.utf8encode})).type=r.type.toLowerCase(),r.compression=r.compression.toUpperCase(),"binarystring"===r.type&&(r.type="string"),!r.type)throw new Error("No output type specified.");u.checkSupport(r.type),"darwin"!==r.platform&&"freebsd"!==r.platform&&"linux"!==r.platform&&"sunos"!==r.platform||(r.platform="UNIX"),"win32"===r.platform&&(r.platform="DOS");var n=r.comment||this.comment||"";t=o.generateWorker(this,r,n)}catch(e){(t=new l("error")).error(e)}return new a(t,r.type||"string",r.mimeType)},generateAsync:function(e,t){return this.generateInternalStream(e).accumulate(t)},generateNodeStream:function(e,t){return(e=e||{}).type||(e.type="nodebuffer"),this.generateInternalStream(e).toNodejsStream(t)}};t.exports=n},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,r){"use strict";t.exports=e("stream")},{stream:void 0}],17:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e);for(var t=0;t<this.data.length;t++)e[t]=255&e[t]}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data[this.zero+e]},i.prototype.lastIndexOfSignature=function(e){for(var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.length-4;0<=s;--s)if(this.data[s]===t&&this.data[s+1]===r&&this.data[s+2]===n&&this.data[s+3]===i)return s-this.zero;return-1},i.prototype.readAndCheckSignature=function(e){var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.readData(4);return t===s[0]&&r===s[1]&&n===s[2]&&i===s[3]},i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return[];var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,r){"use strict";var n=e("../utils");function i(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+e+"). Corrupted zip ?")},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var t,r=0;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)r=(r<<8)+this.byteAt(t);return this.index+=e,r},readString:function(e){return n.transformTo("string",this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC(1980+(e>>25&127),(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(31&e)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,r){"use strict";var n=e("./Uint8ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)},i.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero},i.prototype.readAndCheckSignature=function(e){return e===this.readData(4)},i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,r){"use strict";var n=e("./ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return new Uint8Array(0);var t=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../support"),s=e("./ArrayReader"),a=e("./StringReader"),o=e("./NodeBufferReader"),h=e("./Uint8ArrayReader");t.exports=function(e){var t=n.getTypeOf(e);return n.checkSupport(t),"string"!==t||i.uint8array?"nodebuffer"===t?new o(e):i.uint8array?new h(n.transformTo("uint8array",e)):new s(n.transformTo("array",e)):new a(e)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,r){"use strict";r.LOCAL_FILE_HEADER="PK",r.CENTRAL_FILE_HEADER="PK",r.CENTRAL_DIRECTORY_END="PK",r.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK",r.ZIP64_CENTRAL_DIRECTORY_END="PK",r.DATA_DESCRIPTOR="PK\b"},{}],24:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../utils");function s(e){n.call(this,"ConvertWorker to "+e),this.destType=e}i.inherits(s,n),s.prototype.processChunk=function(e){this.push({data:i.transformTo(this.destType,e.data),meta:e.meta})},t.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../crc32");function s(){n.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}e("../utils").inherits(s,n),s.prototype.processChunk=function(e){this.streamInfo.crc32=i(e.data,this.streamInfo.crc32||0),this.push(e)},t.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataLengthProbe for "+e),this.propName=e,this.withStreamInfo(e,0)}n.inherits(s,i),s.prototype.processChunk=function(e){if(e){var t=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=t+e.data.length}i.prototype.processChunk.call(this,e)},t.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataWorker");var t=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,e.then(function(e){t.dataIsReady=!0,t.data=e,t.max=e&&e.length||0,t.type=n.getTypeOf(e),t.isPaused||t._tickAndRepeat()},function(e){t.error(e)})}n.inherits(s,i),s.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,n.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(n.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=null,t=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":e=this.data.substring(this.index,t);break;case"uint8array":e=this.data.subarray(this.index,t);break;case"array":case"nodebuffer":e=this.data.slice(this.index,t)}return this.index=t,this.push({data:e,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,r){"use strict";function n(e){this.name=e||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}n.prototype={push:function(e){this.emit("data",e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(e){this.emit("error",e)}return!0},error:function(e){return!this.isFinished&&(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit("error",e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,t){return this._listeners[e].push(t),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,t){if(this._listeners[e])for(var r=0;r<this._listeners[e].length;r++)this._listeners[e][r].call(this,t)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.end()}),e.on("error",function(e){t.error(e)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var e=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,t){return this.extraStreamInfo[e]=t,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e="Worker "+this.name;return this.previous?this.previous+" -> "+e:e}},t.exports=n},{}],29:[function(e,t,r){"use strict";var h=e("../utils"),i=e("./ConvertWorker"),s=e("./GenericWorker"),u=e("../base64"),n=e("../support"),a=e("../external"),o=null;if(n.nodestream)try{o=e("../nodejs/NodejsStreamOutputAdapter")}catch(e){}function l(e,o){return new a.Promise(function(t,r){var n=[],i=e._internalType,s=e._outputType,a=e._mimeType;e.on("data",function(e,t){n.push(e),o&&o(t)}).on("error",function(e){n=[],r(e)}).on("end",function(){try{var e=function(e,t,r){switch(e){case"blob":return h.newBlob(h.transformTo("arraybuffer",t),r);case"base64":return u.encode(t);default:return h.transformTo(e,t)}}(s,function(e,t){var r,n=0,i=null,s=0;for(r=0;r<t.length;r++)s+=t[r].length;switch(e){case"string":return t.join("");case"array":return Array.prototype.concat.apply([],t);case"uint8array":for(i=new Uint8Array(s),r=0;r<t.length;r++)i.set(t[r],n),n+=t[r].length;return i;case"nodebuffer":return Buffer.concat(t);default:throw new Error("concat : unsupported type '"+e+"'")}}(i,n),a);t(e)}catch(e){r(e)}n=[]}).resume()})}function f(e,t,r){var n=t;switch(t){case"blob":case"arraybuffer":n="uint8array";break;case"base64":n="string"}try{this._internalType=n,this._outputType=t,this._mimeType=r,h.checkSupport(n),this._worker=e.pipe(new i(n)),e.lock()}catch(e){this._worker=new s("error"),this._worker.error(e)}}f.prototype={accumulate:function(e){return l(this,e)},on:function(e,t){var r=this;return"data"===e?this._worker.on(e,function(e){t.call(r,e.data,e.meta)}):this._worker.on(e,function(){h.delay(t,arguments,r)}),this},resume:function(){return h.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(h.checkSupport("nodestream"),"nodebuffer"!==this._outputType)throw new Error(this._outputType+" is not supported by this method");return new o(this,{objectMode:"nodebuffer"!==this._outputType},e)}},t.exports=f},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,r){"use strict";if(r.base64=!0,r.array=!0,r.string=!0,r.arraybuffer="undefined"!=typeof ArrayBuffer&&"undefined"!=typeof Uint8Array,r.nodebuffer="undefined"!=typeof Buffer,r.uint8array="undefined"!=typeof Uint8Array,"undefined"==typeof ArrayBuffer)r.blob=!1;else{var n=new ArrayBuffer(0);try{r.blob=0===new Blob([n],{type:"application/zip"}).size}catch(e){try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(n),r.blob=0===i.getBlob("application/zip").size}catch(e){r.blob=!1}}}try{r.nodestream=!!e("readable-stream").Readable}catch(e){r.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,s){"use strict";for(var o=e("./utils"),h=e("./support"),r=e("./nodejsUtils"),n=e("./stream/GenericWorker"),u=new Array(256),i=0;i<256;i++)u[i]=252<=i?6:248<=i?5:240<=i?4:224<=i?3:192<=i?2:1;u[254]=u[254]=1;function a(){n.call(this,"utf-8 decode"),this.leftOver=null}function l(){n.call(this,"utf-8 encode")}s.utf8encode=function(e){return h.nodebuffer?r.newBufferFrom(e,"utf-8"):function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=h.uint8array?new Uint8Array(o):new Array(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t}(e)},s.utf8decode=function(e){return h.nodebuffer?o.transformTo("nodebuffer",e).toString("utf-8"):function(e){var t,r,n,i,s=e.length,a=new Array(2*s);for(t=r=0;t<s;)if((n=e[t++])<128)a[r++]=n;else if(4<(i=u[n]))a[r++]=65533,t+=i-1;else{for(n&=2===i?31:3===i?15:7;1<i&&t<s;)n=n<<6|63&e[t++],i--;1<i?a[r++]=65533:n<65536?a[r++]=n:(n-=65536,a[r++]=55296|n>>10&1023,a[r++]=56320|1023&n)}return a.length!==r&&(a.subarray?a=a.subarray(0,r):a.length=r),o.applyFromCharCode(a)}(e=o.transformTo(h.uint8array?"uint8array":"array",e))},o.inherits(a,n),a.prototype.processChunk=function(e){var t=o.transformTo(h.uint8array?"uint8array":"array",e.data);if(this.leftOver&&this.leftOver.length){if(h.uint8array){var r=t;(t=new Uint8Array(r.length+this.leftOver.length)).set(this.leftOver,0),t.set(r,this.leftOver.length)}else t=this.leftOver.concat(t);this.leftOver=null}var n=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}(t),i=t;n!==t.length&&(h.uint8array?(i=t.subarray(0,n),this.leftOver=t.subarray(n,t.length)):(i=t.slice(0,n),this.leftOver=t.slice(n,t.length))),this.push({data:s.utf8decode(i),meta:e.meta})},a.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:s.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},s.Utf8DecodeWorker=a,o.inherits(l,n),l.prototype.processChunk=function(e){this.push({data:s.utf8encode(e.data),meta:e.meta})},s.Utf8EncodeWorker=l},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,a){"use strict";var o=e("./support"),h=e("./base64"),r=e("./nodejsUtils"),u=e("./external");function n(e){return e}function l(e,t){for(var r=0;r<e.length;++r)t[r]=255&e.charCodeAt(r);return t}e("setimmediate"),a.newBlob=function(t,r){a.checkSupport("blob");try{return new Blob([t],{type:r})}catch(e){try{var n=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return n.append(t),n.getBlob(r)}catch(e){throw new Error("Bug : can't construct the Blob.")}}};var i={stringifyByChunk:function(e,t,r){var n=[],i=0,s=e.length;if(s<=r)return String.fromCharCode.apply(null,e);for(;i<s;)"array"===t||"nodebuffer"===t?n.push(String.fromCharCode.apply(null,e.slice(i,Math.min(i+r,s)))):n.push(String.fromCharCode.apply(null,e.subarray(i,Math.min(i+r,s)))),i+=r;return n.join("")},stringifyByChar:function(e){for(var t="",r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return t},applyCanBeUsed:{uint8array:function(){try{return o.uint8array&&1===String.fromCharCode.apply(null,new Uint8Array(1)).length}catch(e){return!1}}(),nodebuffer:function(){try{return o.nodebuffer&&1===String.fromCharCode.apply(null,r.allocBuffer(1)).length}catch(e){return!1}}()}};function s(e){var t=65536,r=a.getTypeOf(e),n=!0;if("uint8array"===r?n=i.applyCanBeUsed.uint8array:"nodebuffer"===r&&(n=i.applyCanBeUsed.nodebuffer),n)for(;1<t;)try{return i.stringifyByChunk(e,r,t)}catch(e){t=Math.floor(t/2)}return i.stringifyByChar(e)}function f(e,t){for(var r=0;r<e.length;r++)t[r]=e[r];return t}a.applyFromCharCode=s;var c={};c.string={string:n,array:function(e){return l(e,new Array(e.length))},arraybuffer:function(e){return c.string.uint8array(e).buffer},uint8array:function(e){return l(e,new Uint8Array(e.length))},nodebuffer:function(e){return l(e,r.allocBuffer(e.length))}},c.array={string:s,array:n,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(e)}},c.arraybuffer={string:function(e){return s(new Uint8Array(e))},array:function(e){return f(new Uint8Array(e),new Array(e.byteLength))},arraybuffer:n,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(new Uint8Array(e))}},c.uint8array={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:n,nodebuffer:function(e){return r.newBufferFrom(e)}},c.nodebuffer={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return c.nodebuffer.uint8array(e).buffer},uint8array:function(e){return f(e,new Uint8Array(e.length))},nodebuffer:n},a.transformTo=function(e,t){if(t=t||"",!e)return t;a.checkSupport(e);var r=a.getTypeOf(t);return c[r][e](t)},a.resolve=function(e){for(var t=e.split("/"),r=[],n=0;n<t.length;n++){var i=t[n];"."===i||""===i&&0!==n&&n!==t.length-1||(".."===i?r.pop():r.push(i))}return r.join("/")},a.getTypeOf=function(e){return"string"==typeof e?"string":"[object Array]"===Object.prototype.toString.call(e)?"array":o.nodebuffer&&r.isBuffer(e)?"nodebuffer":o.uint8array&&e instanceof Uint8Array?"uint8array":o.arraybuffer&&e instanceof ArrayBuffer?"arraybuffer":void 0},a.checkSupport=function(e){if(!o[e.toLowerCase()])throw new Error(e+" is not supported by this platform")},a.MAX_VALUE_16BITS=65535,a.MAX_VALUE_32BITS=-1,a.pretty=function(e){var t,r,n="";for(r=0;r<(e||"").length;r++)n+="\\x"+((t=e.charCodeAt(r))<16?"0":"")+t.toString(16).toUpperCase();return n},a.delay=function(e,t,r){setImmediate(function(){e.apply(r||null,t||[])})},a.inherits=function(e,t){function r(){}r.prototype=t.prototype,e.prototype=new r},a.extend=function(){var e,t,r={};for(e=0;e<arguments.length;e++)for(t in arguments[e])Object.prototype.hasOwnProperty.call(arguments[e],t)&&void 0===r[t]&&(r[t]=arguments[e][t]);return r},a.prepareContent=function(r,e,n,i,s){return u.Promise.resolve(e).then(function(n){return o.blob&&(n instanceof Blob||-1!==["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(n)))&&"undefined"!=typeof FileReader?new u.Promise(function(t,r){var e=new FileReader;e.onload=function(e){t(e.target.result)},e.onerror=function(e){r(e.target.error)},e.readAsArrayBuffer(n)}):n}).then(function(e){var t=a.getTypeOf(e);return t?("arraybuffer"===t?e=a.transformTo("uint8array",e):"string"===t&&(s?e=h.decode(e):n&&!0!==i&&(e=function(e){return l(e,o.uint8array?new Uint8Array(e.length):new Array(e.length))}(e))),e):u.Promise.reject(new Error("Can't read the data of '"+r+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),i=e("./utils"),s=e("./signature"),a=e("./zipEntry"),o=e("./support");function h(e){this.files=[],this.loadOptions=e}h.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var t=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+i.pretty(t)+", expected "+i.pretty(e)+")")}},isSignature:function(e,t){var r=this.reader.index;this.reader.setIndex(e);var n=this.reader.readString(4)===t;return this.reader.setIndex(r),n},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),t=o.uint8array?"uint8array":"array",r=i.transformTo(t,e);this.zipComment=this.loadOptions.decodeFileName(r)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e,t,r,n=this.zip64EndOfCentralSize-44;0<n;)e=this.reader.readInt(2),t=this.reader.readInt(4),r=this.reader.readData(t),this.zip64ExtensibleData[e]={id:e,length:t,value:r}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var e,t;for(e=0;e<this.files.length;e++)t=this.files[e],this.reader.setIndex(t.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),t.readLocalPart(this.reader),t.handleUTF8(),t.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(e=new a({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&0!==this.centralDirRecords&&0===this.files.length)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(e<0)throw!this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html"):new Error("Corrupted zip: can't find end of central directory");this.reader.setIndex(e);var t=e;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(e=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(e),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var r=this.centralDirOffset+this.centralDirSize;this.zip64&&(r+=20,r+=12+this.zip64EndOfCentralSize);var n=t-r;if(0<n)this.isSignature(t,s.CENTRAL_FILE_HEADER)||(this.reader.zero=n);else if(n<0)throw new Error("Corrupted zip: missing "+Math.abs(n)+" bytes.")},prepareReader:function(e){this.reader=n(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=h},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),s=e("./utils"),i=e("./compressedObject"),a=e("./crc32"),o=e("./utf8"),h=e("./compressions"),u=e("./support");function l(e,t){this.options=e,this.loadOptions=t}l.prototype={isEncrypted:function(){return 1==(1&this.bitFlag)},useUTF8:function(){return 2048==(2048&this.bitFlag)},readLocalPart:function(e){var t,r;if(e.skip(22),this.fileNameLength=e.readInt(2),r=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(r),-1===this.compressedSize||-1===this.uncompressedSize)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if(null===(t=function(e){for(var t in h)if(Object.prototype.hasOwnProperty.call(h,t)&&h[t].magic===e)return h[t];return null}(this.compressionMethod)))throw new Error("Corrupted zip : compression "+s.pretty(this.compressionMethod)+" unknown (inner file : "+s.transformTo("string",this.fileName)+")");this.decompressed=new i(this.compressedSize,this.uncompressedSize,this.crc32,t,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var t=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");e.skip(t),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),0==e&&(this.dosPermissions=63&this.externalFileAttributes),3==e&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||"/"!==this.fileNameStr.slice(-1)||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=n(this.extraFields[1].value);this.uncompressedSize===s.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===s.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===s.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===s.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var t,r,n,i=e.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});e.index+4<i;)t=e.readInt(2),r=e.readInt(2),n=e.readData(r),this.extraFields[t]={id:t,length:r,value:n};e.setIndex(i)},handleUTF8:function(){var e=u.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=o.utf8decode(this.fileName),this.fileCommentStr=o.utf8decode(this.fileComment);else{var t=this.findExtraFieldUnicodePath();if(null!==t)this.fileNameStr=t;else{var r=s.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(r)}var n=this.findExtraFieldUnicodeComment();if(null!==n)this.fileCommentStr=n;else{var i=s.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(i)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileName)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileComment)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null}},t.exports=l},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,r){"use strict";function n(e,t,r){this.name=e,this.dir=r.dir,this.date=r.date,this.comment=r.comment,this.unixPermissions=r.unixPermissions,this.dosPermissions=r.dosPermissions,this._data=t,this._dataBinary=r.binary,this.options={compression:r.compression,compressionOptions:r.compressionOptions}}var s=e("./stream/StreamHelper"),i=e("./stream/DataWorker"),a=e("./utf8"),o=e("./compressedObject"),h=e("./stream/GenericWorker");n.prototype={internalStream:function(e){var t=null,r="string";try{if(!e)throw new Error("No output type specified.");var n="string"===(r=e.toLowerCase())||"text"===r;"binarystring"!==r&&"text"!==r||(r="string"),t=this._decompressWorker();var i=!this._dataBinary;i&&!n&&(t=t.pipe(new a.Utf8EncodeWorker)),!i&&n&&(t=t.pipe(new a.Utf8DecodeWorker))}catch(e){(t=new h("error")).error(e)}return new s(t,r,"")},async:function(e,t){return this.internalStream(e).accumulate(t)},nodeStream:function(e,t){return this.internalStream(e||"nodebuffer").toNodejsStream(t)},_compressWorker:function(e,t){if(this._data instanceof o&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var r=this._decompressWorker();return this._dataBinary||(r=r.pipe(new a.Utf8EncodeWorker)),o.createWorkerFrom(r,e,t)},_decompressWorker:function(){return this._data instanceof o?this._data.getContentWorker():this._data instanceof h?this._data:new i(this._data)}};for(var u=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],l=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},f=0;f<u.length;f++)n.prototype[u[f]]=l;t.exports=n},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,l,t){(function(t){"use strict";var r,n,e=t.MutationObserver||t.WebKitMutationObserver;if(e){var i=0,s=new e(u),a=t.document.createTextNode("");s.observe(a,{characterData:!0}),r=function(){a.data=i=++i%2}}else if(t.setImmediate||void 0===t.MessageChannel)r="document"in t&&"onreadystatechange"in t.document.createElement("script")?function(){var e=t.document.createElement("script");e.onreadystatechange=function(){u(),e.onreadystatechange=null,e.parentNode.removeChild(e),e=null},t.document.documentElement.appendChild(e)}:function(){setTimeout(u,0)};else{var o=new t.MessageChannel;o.port1.onmessage=u,r=function(){o.port2.postMessage(0)}}var h=[];function u(){var e,t;n=!0;for(var r=h.length;r;){for(t=h,h=[],e=-1;++e<r;)t[e]();r=h.length}n=!1}l.exports=function(e){1!==h.push(e)||n||r()}}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}],37:[function(e,t,r){"use strict";var i=e("immediate");function u(){}var l={},s=["REJECTED"],a=["FULFILLED"],n=["PENDING"];function o(e){if("function"!=typeof e)throw new TypeError("resolver must be a function");this.state=n,this.queue=[],this.outcome=void 0,e!==u&&d(this,e)}function h(e,t,r){this.promise=e,"function"==typeof t&&(this.onFulfilled=t,this.callFulfilled=this.otherCallFulfilled),"function"==typeof r&&(this.onRejected=r,this.callRejected=this.otherCallRejected)}function f(t,r,n){i(function(){var e;try{e=r(n)}catch(e){return l.reject(t,e)}e===t?l.reject(t,new TypeError("Cannot resolve promise with itself")):l.resolve(t,e)})}function c(e){var t=e&&e.then;if(e&&("object"==typeof e||"function"==typeof e)&&"function"==typeof t)return function(){t.apply(e,arguments)}}function d(t,e){var r=!1;function n(e){r||(r=!0,l.reject(t,e))}function i(e){r||(r=!0,l.resolve(t,e))}var s=p(function(){e(i,n)});"error"===s.status&&n(s.value)}function p(e,t){var r={};try{r.value=e(t),r.status="success"}catch(e){r.status="error",r.value=e}return r}(t.exports=o).prototype.finally=function(t){if("function"!=typeof t)return this;var r=this.constructor;return this.then(function(e){return r.resolve(t()).then(function(){return e})},function(e){return r.resolve(t()).then(function(){throw e})})},o.prototype.catch=function(e){return this.then(null,e)},o.prototype.then=function(e,t){if("function"!=typeof e&&this.state===a||"function"!=typeof t&&this.state===s)return this;var r=new this.constructor(u);this.state!==n?f(r,this.state===a?e:t,this.outcome):this.queue.push(new h(r,e,t));return r},h.prototype.callFulfilled=function(e){l.resolve(this.promise,e)},h.prototype.otherCallFulfilled=function(e){f(this.promise,this.onFulfilled,e)},h.prototype.callRejected=function(e){l.reject(this.promise,e)},h.prototype.otherCallRejected=function(e){f(this.promise,this.onRejected,e)},l.resolve=function(e,t){var r=p(c,t);if("error"===r.status)return l.reject(e,r.value);var n=r.value;if(n)d(e,n);else{e.state=a,e.outcome=t;for(var i=-1,s=e.queue.length;++i<s;)e.queue[i].callFulfilled(t)}return e},l.reject=function(e,t){e.state=s,e.outcome=t;for(var r=-1,n=e.queue.length;++r<n;)e.queue[r].callRejected(t);return e},o.resolve=function(e){if(e instanceof this)return e;return l.resolve(new this(u),e)},o.reject=function(e){var t=new this(u);return l.reject(t,e)},o.all=function(e){var r=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var n=e.length,i=!1;if(!n)return this.resolve([]);var s=new Array(n),a=0,t=-1,o=new this(u);for(;++t<n;)h(e[t],t);return o;function h(e,t){r.resolve(e).then(function(e){s[t]=e,++a!==n||i||(i=!0,l.resolve(o,s))},function(e){i||(i=!0,l.reject(o,e))})}},o.race=function(e){var t=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var r=e.length,n=!1;if(!r)return this.resolve([]);var i=-1,s=new this(u);for(;++i<r;)a=e[i],t.resolve(a).then(function(e){n||(n=!0,l.resolve(s,e))},function(e){n||(n=!0,l.reject(s,e))});var a;return s}},{immediate:36}],38:[function(e,t,r){"use strict";var n={};(0,e("./lib/utils/common").assign)(n,e("./lib/deflate"),e("./lib/inflate"),e("./lib/zlib/constants")),t.exports=n},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,r){"use strict";var a=e("./zlib/deflate"),o=e("./utils/common"),h=e("./utils/strings"),i=e("./zlib/messages"),s=e("./zlib/zstream"),u=Object.prototype.toString,l=0,f=-1,c=0,d=8;function p(e){if(!(this instanceof p))return new p(e);this.options=o.assign({level:f,method:d,chunkSize:16384,windowBits:15,memLevel:8,strategy:c,to:""},e||{});var t=this.options;t.raw&&0<t.windowBits?t.windowBits=-t.windowBits:t.gzip&&0<t.windowBits&&t.windowBits<16&&(t.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new s,this.strm.avail_out=0;var r=a.deflateInit2(this.strm,t.level,t.method,t.windowBits,t.memLevel,t.strategy);if(r!==l)throw new Error(i[r]);if(t.header&&a.deflateSetHeader(this.strm,t.header),t.dictionary){var n;if(n="string"==typeof t.dictionary?h.string2buf(t.dictionary):"[object ArrayBuffer]"===u.call(t.dictionary)?new Uint8Array(t.dictionary):t.dictionary,(r=a.deflateSetDictionary(this.strm,n))!==l)throw new Error(i[r]);this._dict_set=!0}}function n(e,t){var r=new p(t);if(r.push(e,!0),r.err)throw r.msg||i[r.err];return r.result}p.prototype.push=function(e,t){var r,n,i=this.strm,s=this.options.chunkSize;if(this.ended)return!1;n=t===~~t?t:!0===t?4:0,"string"==typeof e?i.input=h.string2buf(e):"[object ArrayBuffer]"===u.call(e)?i.input=new Uint8Array(e):i.input=e,i.next_in=0,i.avail_in=i.input.length;do{if(0===i.avail_out&&(i.output=new o.Buf8(s),i.next_out=0,i.avail_out=s),1!==(r=a.deflate(i,n))&&r!==l)return this.onEnd(r),!(this.ended=!0);0!==i.avail_out&&(0!==i.avail_in||4!==n&&2!==n)||("string"===this.options.to?this.onData(h.buf2binstring(o.shrinkBuf(i.output,i.next_out))):this.onData(o.shrinkBuf(i.output,i.next_out)))}while((0<i.avail_in||0===i.avail_out)&&1!==r);return 4===n?(r=a.deflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===l):2!==n||(this.onEnd(l),!(i.avail_out=0))},p.prototype.onData=function(e){this.chunks.push(e)},p.prototype.onEnd=function(e){e===l&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=o.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Deflate=p,r.deflate=n,r.deflateRaw=function(e,t){return(t=t||{}).raw=!0,n(e,t)},r.gzip=function(e,t){return(t=t||{}).gzip=!0,n(e,t)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,r){"use strict";var c=e("./zlib/inflate"),d=e("./utils/common"),p=e("./utils/strings"),m=e("./zlib/constants"),n=e("./zlib/messages"),i=e("./zlib/zstream"),s=e("./zlib/gzheader"),_=Object.prototype.toString;function a(e){if(!(this instanceof a))return new a(e);this.options=d.assign({chunkSize:16384,windowBits:0,to:""},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,0===t.windowBits&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&0==(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new i,this.strm.avail_out=0;var r=c.inflateInit2(this.strm,t.windowBits);if(r!==m.Z_OK)throw new Error(n[r]);this.header=new s,c.inflateGetHeader(this.strm,this.header)}function o(e,t){var r=new a(t);if(r.push(e,!0),r.err)throw r.msg||n[r.err];return r.result}a.prototype.push=function(e,t){var r,n,i,s,a,o,h=this.strm,u=this.options.chunkSize,l=this.options.dictionary,f=!1;if(this.ended)return!1;n=t===~~t?t:!0===t?m.Z_FINISH:m.Z_NO_FLUSH,"string"==typeof e?h.input=p.binstring2buf(e):"[object ArrayBuffer]"===_.call(e)?h.input=new Uint8Array(e):h.input=e,h.next_in=0,h.avail_in=h.input.length;do{if(0===h.avail_out&&(h.output=new d.Buf8(u),h.next_out=0,h.avail_out=u),(r=c.inflate(h,m.Z_NO_FLUSH))===m.Z_NEED_DICT&&l&&(o="string"==typeof l?p.string2buf(l):"[object ArrayBuffer]"===_.call(l)?new Uint8Array(l):l,r=c.inflateSetDictionary(this.strm,o)),r===m.Z_BUF_ERROR&&!0===f&&(r=m.Z_OK,f=!1),r!==m.Z_STREAM_END&&r!==m.Z_OK)return this.onEnd(r),!(this.ended=!0);h.next_out&&(0!==h.avail_out&&r!==m.Z_STREAM_END&&(0!==h.avail_in||n!==m.Z_FINISH&&n!==m.Z_SYNC_FLUSH)||("string"===this.options.to?(i=p.utf8border(h.output,h.next_out),s=h.next_out-i,a=p.buf2string(h.output,i),h.next_out=s,h.avail_out=u-s,s&&d.arraySet(h.output,h.output,i,s,0),this.onData(a)):this.onData(d.shrinkBuf(h.output,h.next_out)))),0===h.avail_in&&0===h.avail_out&&(f=!0)}while((0<h.avail_in||0===h.avail_out)&&r!==m.Z_STREAM_END);return r===m.Z_STREAM_END&&(n=m.Z_FINISH),n===m.Z_FINISH?(r=c.inflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===m.Z_OK):n!==m.Z_SYNC_FLUSH||(this.onEnd(m.Z_OK),!(h.avail_out=0))},a.prototype.onData=function(e){this.chunks.push(e)},a.prototype.onEnd=function(e){e===m.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Inflate=a,r.inflate=o,r.inflateRaw=function(e,t){return(t=t||{}).raw=!0,o(e,t)},r.ungzip=o},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;r.assign=function(e){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var r=t.shift();if(r){if("object"!=typeof r)throw new TypeError(r+"must be non-object");for(var n in r)r.hasOwnProperty(n)&&(e[n]=r[n])}}return e},r.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var i={arraySet:function(e,t,r,n,i){if(t.subarray&&e.subarray)e.set(t.subarray(r,r+n),i);else for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){var t,r,n,i,s,a;for(t=n=0,r=e.length;t<r;t++)n+=e[t].length;for(a=new Uint8Array(n),t=i=0,r=e.length;t<r;t++)s=e[t],a.set(s,i),i+=s.length;return a}},s={arraySet:function(e,t,r,n,i){for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){return[].concat.apply([],e)}};r.setTyped=function(e){e?(r.Buf8=Uint8Array,r.Buf16=Uint16Array,r.Buf32=Int32Array,r.assign(r,i)):(r.Buf8=Array,r.Buf16=Array,r.Buf32=Array,r.assign(r,s))},r.setTyped(n)},{}],42:[function(e,t,r){"use strict";var h=e("./common"),i=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch(e){i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(e){s=!1}for(var u=new h.Buf8(256),n=0;n<256;n++)u[n]=252<=n?6:248<=n?5:240<=n?4:224<=n?3:192<=n?2:1;function l(e,t){if(t<65537&&(e.subarray&&s||!e.subarray&&i))return String.fromCharCode.apply(null,h.shrinkBuf(e,t));for(var r="",n=0;n<t;n++)r+=String.fromCharCode(e[n]);return r}u[254]=u[254]=1,r.string2buf=function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=new h.Buf8(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t},r.buf2binstring=function(e){return l(e,e.length)},r.binstring2buf=function(e){for(var t=new h.Buf8(e.length),r=0,n=t.length;r<n;r++)t[r]=e.charCodeAt(r);return t},r.buf2string=function(e,t){var r,n,i,s,a=t||e.length,o=new Array(2*a);for(r=n=0;r<a;)if((i=e[r++])<128)o[n++]=i;else if(4<(s=u[i]))o[n++]=65533,r+=s-1;else{for(i&=2===s?31:3===s?15:7;1<s&&r<a;)i=i<<6|63&e[r++],s--;1<s?o[n++]=65533:i<65536?o[n++]=i:(i-=65536,o[n++]=55296|i>>10&1023,o[n++]=56320|1023&i)}return l(o,n)},r.utf8border=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}},{"./common":41}],43:[function(e,t,r){"use strict";t.exports=function(e,t,r,n){for(var i=65535&e|0,s=e>>>16&65535|0,a=0;0!==r;){for(r-=a=2e3<r?2e3:r;s=s+(i=i+t[n++]|0)|0,--a;);i%=65521,s%=65521}return i|s<<16|0}},{}],44:[function(e,t,r){"use strict";t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,r){"use strict";var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}},{}],46:[function(e,t,r){"use strict";var h,c=e("../utils/common"),u=e("./trees"),d=e("./adler32"),p=e("./crc32"),n=e("./messages"),l=0,f=4,m=0,_=-2,g=-1,b=4,i=2,v=8,y=9,s=286,a=30,o=19,w=2*s+1,k=15,x=3,S=258,z=S+x+1,C=42,E=113,A=1,I=2,O=3,B=4;function R(e,t){return e.msg=n[t],t}function T(e){return(e<<1)-(4<e?9:0)}function D(e){for(var t=e.length;0<=--t;)e[t]=0}function F(e){var t=e.state,r=t.pending;r>e.avail_out&&(r=e.avail_out),0!==r&&(c.arraySet(e.output,t.pending_buf,t.pending_out,r,e.next_out),e.next_out+=r,t.pending_out+=r,e.total_out+=r,e.avail_out-=r,t.pending-=r,0===t.pending&&(t.pending_out=0))}function N(e,t){u._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,t),e.block_start=e.strstart,F(e.strm)}function U(e,t){e.pending_buf[e.pending++]=t}function P(e,t){e.pending_buf[e.pending++]=t>>>8&255,e.pending_buf[e.pending++]=255&t}function L(e,t){var r,n,i=e.max_chain_length,s=e.strstart,a=e.prev_length,o=e.nice_match,h=e.strstart>e.w_size-z?e.strstart-(e.w_size-z):0,u=e.window,l=e.w_mask,f=e.prev,c=e.strstart+S,d=u[s+a-1],p=u[s+a];e.prev_length>=e.good_match&&(i>>=2),o>e.lookahead&&(o=e.lookahead);do{if(u[(r=t)+a]===p&&u[r+a-1]===d&&u[r]===u[s]&&u[++r]===u[s+1]){s+=2,r++;do{}while(u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&s<c);if(n=S-(c-s),s=c-S,a<n){if(e.match_start=t,o<=(a=n))break;d=u[s+a-1],p=u[s+a]}}}while((t=f[t&l])>h&&0!=--i);return a<=e.lookahead?a:e.lookahead}function j(e){var t,r,n,i,s,a,o,h,u,l,f=e.w_size;do{if(i=e.window_size-e.lookahead-e.strstart,e.strstart>=f+(f-z)){for(c.arraySet(e.window,e.window,f,f,0),e.match_start-=f,e.strstart-=f,e.block_start-=f,t=r=e.hash_size;n=e.head[--t],e.head[t]=f<=n?n-f:0,--r;);for(t=r=f;n=e.prev[--t],e.prev[t]=f<=n?n-f:0,--r;);i+=f}if(0===e.strm.avail_in)break;if(a=e.strm,o=e.window,h=e.strstart+e.lookahead,u=i,l=void 0,l=a.avail_in,u<l&&(l=u),r=0===l?0:(a.avail_in-=l,c.arraySet(o,a.input,a.next_in,l,h),1===a.state.wrap?a.adler=d(a.adler,o,l,h):2===a.state.wrap&&(a.adler=p(a.adler,o,l,h)),a.next_in+=l,a.total_in+=l,l),e.lookahead+=r,e.lookahead+e.insert>=x)for(s=e.strstart-e.insert,e.ins_h=e.window[s],e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+x-1])&e.hash_mask,e.prev[s&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=s,s++,e.insert--,!(e.lookahead+e.insert<x)););}while(e.lookahead<z&&0!==e.strm.avail_in)}function Z(e,t){for(var r,n;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!==r&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r)),e.match_length>=x)if(n=u._tr_tally(e,e.strstart-e.match_start,e.match_length-x),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=x){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,0!=--e.match_length;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else n=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(n&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function W(e,t){for(var r,n,i;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=x-1,0!==r&&e.prev_length<e.max_lazy_match&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r),e.match_length<=5&&(1===e.strategy||e.match_length===x&&4096<e.strstart-e.match_start)&&(e.match_length=x-1)),e.prev_length>=x&&e.match_length<=e.prev_length){for(i=e.strstart+e.lookahead-x,n=u._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-x),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=i&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!=--e.prev_length;);if(e.match_available=0,e.match_length=x-1,e.strstart++,n&&(N(e,!1),0===e.strm.avail_out))return A}else if(e.match_available){if((n=u._tr_tally(e,0,e.window[e.strstart-1]))&&N(e,!1),e.strstart++,e.lookahead--,0===e.strm.avail_out)return A}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(n=u._tr_tally(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function M(e,t,r,n,i){this.good_length=e,this.max_lazy=t,this.nice_length=r,this.max_chain=n,this.func=i}function H(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=v,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new c.Buf16(2*w),this.dyn_dtree=new c.Buf16(2*(2*a+1)),this.bl_tree=new c.Buf16(2*(2*o+1)),D(this.dyn_ltree),D(this.dyn_dtree),D(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new c.Buf16(k+1),this.heap=new c.Buf16(2*s+1),D(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new c.Buf16(2*s+1),D(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function G(e){var t;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=i,(t=e.state).pending=0,t.pending_out=0,t.wrap<0&&(t.wrap=-t.wrap),t.status=t.wrap?C:E,e.adler=2===t.wrap?0:1,t.last_flush=l,u._tr_init(t),m):R(e,_)}function K(e){var t=G(e);return t===m&&function(e){e.window_size=2*e.w_size,D(e.head),e.max_lazy_match=h[e.level].max_lazy,e.good_match=h[e.level].good_length,e.nice_match=h[e.level].nice_length,e.max_chain_length=h[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=x-1,e.match_available=0,e.ins_h=0}(e.state),t}function Y(e,t,r,n,i,s){if(!e)return _;var a=1;if(t===g&&(t=6),n<0?(a=0,n=-n):15<n&&(a=2,n-=16),i<1||y<i||r!==v||n<8||15<n||t<0||9<t||s<0||b<s)return R(e,_);8===n&&(n=9);var o=new H;return(e.state=o).strm=e,o.wrap=a,o.gzhead=null,o.w_bits=n,o.w_size=1<<o.w_bits,o.w_mask=o.w_size-1,o.hash_bits=i+7,o.hash_size=1<<o.hash_bits,o.hash_mask=o.hash_size-1,o.hash_shift=~~((o.hash_bits+x-1)/x),o.window=new c.Buf8(2*o.w_size),o.head=new c.Buf16(o.hash_size),o.prev=new c.Buf16(o.w_size),o.lit_bufsize=1<<i+6,o.pending_buf_size=4*o.lit_bufsize,o.pending_buf=new c.Buf8(o.pending_buf_size),o.d_buf=1*o.lit_bufsize,o.l_buf=3*o.lit_bufsize,o.level=t,o.strategy=s,o.method=r,K(e)}h=[new M(0,0,0,0,function(e,t){var r=65535;for(r>e.pending_buf_size-5&&(r=e.pending_buf_size-5);;){if(e.lookahead<=1){if(j(e),0===e.lookahead&&t===l)return A;if(0===e.lookahead)break}e.strstart+=e.lookahead,e.lookahead=0;var n=e.block_start+r;if((0===e.strstart||e.strstart>=n)&&(e.lookahead=e.strstart-n,e.strstart=n,N(e,!1),0===e.strm.avail_out))return A;if(e.strstart-e.block_start>=e.w_size-z&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):(e.strstart>e.block_start&&(N(e,!1),e.strm.avail_out),A)}),new M(4,4,8,4,Z),new M(4,5,16,8,Z),new M(4,6,32,32,Z),new M(4,4,16,16,W),new M(8,16,32,32,W),new M(8,16,128,128,W),new M(8,32,128,256,W),new M(32,128,258,1024,W),new M(32,258,258,4096,W)],r.deflateInit=function(e,t){return Y(e,t,v,15,8,0)},r.deflateInit2=Y,r.deflateReset=K,r.deflateResetKeep=G,r.deflateSetHeader=function(e,t){return e&&e.state?2!==e.state.wrap?_:(e.state.gzhead=t,m):_},r.deflate=function(e,t){var r,n,i,s;if(!e||!e.state||5<t||t<0)return e?R(e,_):_;if(n=e.state,!e.output||!e.input&&0!==e.avail_in||666===n.status&&t!==f)return R(e,0===e.avail_out?-5:_);if(n.strm=e,r=n.last_flush,n.last_flush=t,n.status===C)if(2===n.wrap)e.adler=0,U(n,31),U(n,139),U(n,8),n.gzhead?(U(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),U(n,255&n.gzhead.time),U(n,n.gzhead.time>>8&255),U(n,n.gzhead.time>>16&255),U(n,n.gzhead.time>>24&255),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,255&n.gzhead.os),n.gzhead.extra&&n.gzhead.extra.length&&(U(n,255&n.gzhead.extra.length),U(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(e.adler=p(e.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=69):(U(n,0),U(n,0),U(n,0),U(n,0),U(n,0),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,3),n.status=E);else{var a=v+(n.w_bits-8<<4)<<8;a|=(2<=n.strategy||n.level<2?0:n.level<6?1:6===n.level?2:3)<<6,0!==n.strstart&&(a|=32),a+=31-a%31,n.status=E,P(n,a),0!==n.strstart&&(P(n,e.adler>>>16),P(n,65535&e.adler)),e.adler=1}if(69===n.status)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(65535&n.gzhead.extra.length)&&(n.pending!==n.pending_buf_size||(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending!==n.pending_buf_size));)U(n,255&n.gzhead.extra[n.gzindex]),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=73)}else n.status=73;if(73===n.status)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.name.length?255&n.gzhead.name.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.gzindex=0,n.status=91)}else n.status=91;if(91===n.status)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.comment.length?255&n.gzhead.comment.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.status=103)}else n.status=103;if(103===n.status&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&F(e),n.pending+2<=n.pending_buf_size&&(U(n,255&e.adler),U(n,e.adler>>8&255),e.adler=0,n.status=E)):n.status=E),0!==n.pending){if(F(e),0===e.avail_out)return n.last_flush=-1,m}else if(0===e.avail_in&&T(t)<=T(r)&&t!==f)return R(e,-5);if(666===n.status&&0!==e.avail_in)return R(e,-5);if(0!==e.avail_in||0!==n.lookahead||t!==l&&666!==n.status){var o=2===n.strategy?function(e,t){for(var r;;){if(0===e.lookahead&&(j(e),0===e.lookahead)){if(t===l)return A;break}if(e.match_length=0,r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):3===n.strategy?function(e,t){for(var r,n,i,s,a=e.window;;){if(e.lookahead<=S){if(j(e),e.lookahead<=S&&t===l)return A;if(0===e.lookahead)break}if(e.match_length=0,e.lookahead>=x&&0<e.strstart&&(n=a[i=e.strstart-1])===a[++i]&&n===a[++i]&&n===a[++i]){s=e.strstart+S;do{}while(n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&i<s);e.match_length=S-(s-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=x?(r=u._tr_tally(e,1,e.match_length-x),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):h[n.level].func(n,t);if(o!==O&&o!==B||(n.status=666),o===A||o===O)return 0===e.avail_out&&(n.last_flush=-1),m;if(o===I&&(1===t?u._tr_align(n):5!==t&&(u._tr_stored_block(n,0,0,!1),3===t&&(D(n.head),0===n.lookahead&&(n.strstart=0,n.block_start=0,n.insert=0))),F(e),0===e.avail_out))return n.last_flush=-1,m}return t!==f?m:n.wrap<=0?1:(2===n.wrap?(U(n,255&e.adler),U(n,e.adler>>8&255),U(n,e.adler>>16&255),U(n,e.adler>>24&255),U(n,255&e.total_in),U(n,e.total_in>>8&255),U(n,e.total_in>>16&255),U(n,e.total_in>>24&255)):(P(n,e.adler>>>16),P(n,65535&e.adler)),F(e),0<n.wrap&&(n.wrap=-n.wrap),0!==n.pending?m:1)},r.deflateEnd=function(e){var t;return e&&e.state?(t=e.state.status)!==C&&69!==t&&73!==t&&91!==t&&103!==t&&t!==E&&666!==t?R(e,_):(e.state=null,t===E?R(e,-3):m):_},r.deflateSetDictionary=function(e,t){var r,n,i,s,a,o,h,u,l=t.length;if(!e||!e.state)return _;if(2===(s=(r=e.state).wrap)||1===s&&r.status!==C||r.lookahead)return _;for(1===s&&(e.adler=d(e.adler,t,l,0)),r.wrap=0,l>=r.w_size&&(0===s&&(D(r.head),r.strstart=0,r.block_start=0,r.insert=0),u=new c.Buf8(r.w_size),c.arraySet(u,t,l-r.w_size,r.w_size,0),t=u,l=r.w_size),a=e.avail_in,o=e.next_in,h=e.input,e.avail_in=l,e.next_in=0,e.input=t,j(r);r.lookahead>=x;){for(n=r.strstart,i=r.lookahead-(x-1);r.ins_h=(r.ins_h<<r.hash_shift^r.window[n+x-1])&r.hash_mask,r.prev[n&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=n,n++,--i;);r.strstart=n,r.lookahead=x-1,j(r)}return r.strstart+=r.lookahead,r.block_start=r.strstart,r.insert=r.lookahead,r.lookahead=0,r.match_length=r.prev_length=x-1,r.match_available=0,e.next_in=o,e.input=h,e.avail_in=a,r.wrap=s,m},r.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,r){"use strict";t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(e,t,r){"use strict";t.exports=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C;r=e.state,n=e.next_in,z=e.input,i=n+(e.avail_in-5),s=e.next_out,C=e.output,a=s-(t-e.avail_out),o=s+(e.avail_out-257),h=r.dmax,u=r.wsize,l=r.whave,f=r.wnext,c=r.window,d=r.hold,p=r.bits,m=r.lencode,_=r.distcode,g=(1<<r.lenbits)-1,b=(1<<r.distbits)-1;e:do{p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=m[d&g];t:for(;;){if(d>>>=y=v>>>24,p-=y,0===(y=v>>>16&255))C[s++]=65535&v;else{if(!(16&y)){if(0==(64&y)){v=m[(65535&v)+(d&(1<<y)-1)];continue t}if(32&y){r.mode=12;break e}e.msg="invalid literal/length code",r.mode=30;break e}w=65535&v,(y&=15)&&(p<y&&(d+=z[n++]<<p,p+=8),w+=d&(1<<y)-1,d>>>=y,p-=y),p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=_[d&b];r:for(;;){if(d>>>=y=v>>>24,p-=y,!(16&(y=v>>>16&255))){if(0==(64&y)){v=_[(65535&v)+(d&(1<<y)-1)];continue r}e.msg="invalid distance code",r.mode=30;break e}if(k=65535&v,p<(y&=15)&&(d+=z[n++]<<p,(p+=8)<y&&(d+=z[n++]<<p,p+=8)),h<(k+=d&(1<<y)-1)){e.msg="invalid distance too far back",r.mode=30;break e}if(d>>>=y,p-=y,(y=s-a)<k){if(l<(y=k-y)&&r.sane){e.msg="invalid distance too far back",r.mode=30;break e}if(S=c,(x=0)===f){if(x+=u-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}}else if(f<y){if(x+=u+f-y,(y-=f)<w){for(w-=y;C[s++]=c[x++],--y;);if(x=0,f<w){for(w-=y=f;C[s++]=c[x++],--y;);x=s-k,S=C}}}else if(x+=f-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}for(;2<w;)C[s++]=S[x++],C[s++]=S[x++],C[s++]=S[x++],w-=3;w&&(C[s++]=S[x++],1<w&&(C[s++]=S[x++]))}else{for(x=s-k;C[s++]=C[x++],C[s++]=C[x++],C[s++]=C[x++],2<(w-=3););w&&(C[s++]=C[x++],1<w&&(C[s++]=C[x++]))}break}}break}}while(n<i&&s<o);n-=w=p>>3,d&=(1<<(p-=w<<3))-1,e.next_in=n,e.next_out=s,e.avail_in=n<i?i-n+5:5-(n-i),e.avail_out=s<o?o-s+257:257-(s-o),r.hold=d,r.bits=p}},{}],49:[function(e,t,r){"use strict";var I=e("../utils/common"),O=e("./adler32"),B=e("./crc32"),R=e("./inffast"),T=e("./inftrees"),D=1,F=2,N=0,U=-2,P=1,n=852,i=592;function L(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function s(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new I.Buf16(320),this.work=new I.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function a(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg="",t.wrap&&(e.adler=1&t.wrap),t.mode=P,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new I.Buf32(n),t.distcode=t.distdyn=new I.Buf32(i),t.sane=1,t.back=-1,N):U}function o(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,a(e)):U}function h(e,t){var r,n;return e&&e.state?(n=e.state,t<0?(r=0,t=-t):(r=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?U:(null!==n.window&&n.wbits!==t&&(n.window=null),n.wrap=r,n.wbits=t,o(e))):U}function u(e,t){var r,n;return e?(n=new s,(e.state=n).window=null,(r=h(e,t))!==N&&(e.state=null),r):U}var l,f,c=!0;function j(e){if(c){var t;for(l=new I.Buf32(512),f=new I.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(T(D,e.lens,0,288,l,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;T(F,e.lens,0,32,f,0,e.work,{bits:5}),c=!1}e.lencode=l,e.lenbits=9,e.distcode=f,e.distbits=5}function Z(e,t,r,n){var i,s=e.state;return null===s.window&&(s.wsize=1<<s.wbits,s.wnext=0,s.whave=0,s.window=new I.Buf8(s.wsize)),n>=s.wsize?(I.arraySet(s.window,t,r-s.wsize,s.wsize,0),s.wnext=0,s.whave=s.wsize):(n<(i=s.wsize-s.wnext)&&(i=n),I.arraySet(s.window,t,r-n,i,s.wnext),(n-=i)?(I.arraySet(s.window,t,r-n,n,0),s.wnext=n,s.whave=s.wsize):(s.wnext+=i,s.wnext===s.wsize&&(s.wnext=0),s.whave<s.wsize&&(s.whave+=i))),0}r.inflateReset=o,r.inflateReset2=h,r.inflateResetKeep=a,r.inflateInit=function(e){return u(e,15)},r.inflateInit2=u,r.inflate=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C=0,E=new I.Buf8(4),A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&0!==e.avail_in)return U;12===(r=e.state).mode&&(r.mode=13),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,f=o,c=h,x=N;e:for(;;)switch(r.mode){case P:if(0===r.wrap){r.mode=13;break}for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(2&r.wrap&&35615===u){E[r.check=0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0),l=u=0,r.mode=2;break}if(r.flags=0,r.head&&(r.head.done=!1),!(1&r.wrap)||(((255&u)<<8)+(u>>8))%31){e.msg="incorrect header check",r.mode=30;break}if(8!=(15&u)){e.msg="unknown compression method",r.mode=30;break}if(l-=4,k=8+(15&(u>>>=4)),0===r.wbits)r.wbits=k;else if(k>r.wbits){e.msg="invalid window size",r.mode=30;break}r.dmax=1<<k,e.adler=r.check=1,r.mode=512&u?10:12,l=u=0;break;case 2:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.flags=u,8!=(255&r.flags)){e.msg="unknown compression method",r.mode=30;break}if(57344&r.flags){e.msg="unknown header flags set",r.mode=30;break}r.head&&(r.head.text=u>>8&1),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=3;case 3:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.time=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,E[2]=u>>>16&255,E[3]=u>>>24&255,r.check=B(r.check,E,4,0)),l=u=0,r.mode=4;case 4:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.xflags=255&u,r.head.os=u>>8),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=5;case 5:if(1024&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length=u,r.head&&(r.head.extra_len=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0}else r.head&&(r.head.extra=null);r.mode=6;case 6:if(1024&r.flags&&(o<(d=r.length)&&(d=o),d&&(r.head&&(k=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),I.arraySet(r.head.extra,n,s,d,k)),512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,r.length-=d),r.length))break e;r.length=0,r.mode=7;case 7:if(2048&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.name+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=8;case 8:if(4096&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.comment+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.comment=null);r.mode=9;case 9:if(512&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(65535&r.check)){e.msg="header crc mismatch",r.mode=30;break}l=u=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),e.adler=r.check=0,r.mode=12;break;case 10:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}e.adler=r.check=L(u),l=u=0,r.mode=11;case 11:if(0===r.havedict)return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,2;e.adler=r.check=1,r.mode=12;case 12:if(5===t||6===t)break e;case 13:if(r.last){u>>>=7&l,l-=7&l,r.mode=27;break}for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}switch(r.last=1&u,l-=1,3&(u>>>=1)){case 0:r.mode=14;break;case 1:if(j(r),r.mode=20,6!==t)break;u>>>=2,l-=2;break e;case 2:r.mode=17;break;case 3:e.msg="invalid block type",r.mode=30}u>>>=2,l-=2;break;case 14:for(u>>>=7&l,l-=7&l;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if((65535&u)!=(u>>>16^65535)){e.msg="invalid stored block lengths",r.mode=30;break}if(r.length=65535&u,l=u=0,r.mode=15,6===t)break e;case 15:r.mode=16;case 16:if(d=r.length){if(o<d&&(d=o),h<d&&(d=h),0===d)break e;I.arraySet(i,n,s,d,a),o-=d,s+=d,h-=d,a+=d,r.length-=d;break}r.mode=12;break;case 17:for(;l<14;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.nlen=257+(31&u),u>>>=5,l-=5,r.ndist=1+(31&u),u>>>=5,l-=5,r.ncode=4+(15&u),u>>>=4,l-=4,286<r.nlen||30<r.ndist){e.msg="too many length or distance symbols",r.mode=30;break}r.have=0,r.mode=18;case 18:for(;r.have<r.ncode;){for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.lens[A[r.have++]]=7&u,u>>>=3,l-=3}for(;r.have<19;)r.lens[A[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,S={bits:r.lenbits},x=T(0,r.lens,0,19,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid code lengths set",r.mode=30;break}r.have=0,r.mode=19;case 19:for(;r.have<r.nlen+r.ndist;){for(;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(b<16)u>>>=_,l-=_,r.lens[r.have++]=b;else{if(16===b){for(z=_+2;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u>>>=_,l-=_,0===r.have){e.msg="invalid bit length repeat",r.mode=30;break}k=r.lens[r.have-1],d=3+(3&u),u>>>=2,l-=2}else if(17===b){for(z=_+3;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=3+(7&(u>>>=_)),u>>>=3,l-=3}else{for(z=_+7;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=11+(127&(u>>>=_)),u>>>=7,l-=7}if(r.have+d>r.nlen+r.ndist){e.msg="invalid bit length repeat",r.mode=30;break}for(;d--;)r.lens[r.have++]=k}}if(30===r.mode)break;if(0===r.lens[256]){e.msg="invalid code -- missing end-of-block",r.mode=30;break}if(r.lenbits=9,S={bits:r.lenbits},x=T(D,r.lens,0,r.nlen,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid literal/lengths set",r.mode=30;break}if(r.distbits=6,r.distcode=r.distdyn,S={bits:r.distbits},x=T(F,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,S),r.distbits=S.bits,x){e.msg="invalid distances set",r.mode=30;break}if(r.mode=20,6===t)break e;case 20:r.mode=21;case 21:if(6<=o&&258<=h){e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,R(e,c),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,12===r.mode&&(r.back=-1);break}for(r.back=0;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(g&&0==(240&g)){for(v=_,y=g,w=b;g=(C=r.lencode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,r.length=b,0===g){r.mode=26;break}if(32&g){r.back=-1,r.mode=12;break}if(64&g){e.msg="invalid literal/length code",r.mode=30;break}r.extra=15&g,r.mode=22;case 22:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=23;case 23:for(;g=(C=r.distcode[u&(1<<r.distbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(0==(240&g)){for(v=_,y=g,w=b;g=(C=r.distcode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,64&g){e.msg="invalid distance code",r.mode=30;break}r.offset=b,r.extra=15&g,r.mode=24;case 24:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.offset+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){e.msg="invalid distance too far back",r.mode=30;break}r.mode=25;case 25:if(0===h)break e;if(d=c-h,r.offset>d){if((d=r.offset-d)>r.whave&&r.sane){e.msg="invalid distance too far back",r.mode=30;break}p=d>r.wnext?(d-=r.wnext,r.wsize-d):r.wnext-d,d>r.length&&(d=r.length),m=r.window}else m=i,p=a-r.offset,d=r.length;for(h<d&&(d=h),h-=d,r.length-=d;i[a++]=m[p++],--d;);0===r.length&&(r.mode=21);break;case 26:if(0===h)break e;i[a++]=r.length,h--,r.mode=21;break;case 27:if(r.wrap){for(;l<32;){if(0===o)break e;o--,u|=n[s++]<<l,l+=8}if(c-=h,e.total_out+=c,r.total+=c,c&&(e.adler=r.check=r.flags?B(r.check,i,c,a-c):O(r.check,i,c,a-c)),c=h,(r.flags?u:L(u))!==r.check){e.msg="incorrect data check",r.mode=30;break}l=u=0}r.mode=28;case 28:if(r.wrap&&r.flags){for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(4294967295&r.total)){e.msg="incorrect length check",r.mode=30;break}l=u=0}r.mode=29;case 29:x=1;break e;case 30:x=-3;break e;case 31:return-4;case 32:default:return U}return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,(r.wsize||c!==e.avail_out&&r.mode<30&&(r.mode<27||4!==t))&&Z(e,e.output,e.next_out,c-e.avail_out)?(r.mode=31,-4):(f-=e.avail_in,c-=e.avail_out,e.total_in+=f,e.total_out+=c,r.total+=c,r.wrap&&c&&(e.adler=r.check=r.flags?B(r.check,i,c,e.next_out-c):O(r.check,i,c,e.next_out-c)),e.data_type=r.bits+(r.last?64:0)+(12===r.mode?128:0)+(20===r.mode||15===r.mode?256:0),(0==f&&0===c||4===t)&&x===N&&(x=-5),x)},r.inflateEnd=function(e){if(!e||!e.state)return U;var t=e.state;return t.window&&(t.window=null),e.state=null,N},r.inflateGetHeader=function(e,t){var r;return e&&e.state?0==(2&(r=e.state).wrap)?U:((r.head=t).done=!1,N):U},r.inflateSetDictionary=function(e,t){var r,n=t.length;return e&&e.state?0!==(r=e.state).wrap&&11!==r.mode?U:11===r.mode&&O(1,t,n,0)!==r.check?-3:Z(e,t,n,n)?(r.mode=31,-4):(r.havedict=1,N):U},r.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,r){"use strict";var D=e("../utils/common"),F=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],N=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],U=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],P=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,r,n,i,s,a,o){var h,u,l,f,c,d,p,m,_,g=o.bits,b=0,v=0,y=0,w=0,k=0,x=0,S=0,z=0,C=0,E=0,A=null,I=0,O=new D.Buf16(16),B=new D.Buf16(16),R=null,T=0;for(b=0;b<=15;b++)O[b]=0;for(v=0;v<n;v++)O[t[r+v]]++;for(k=g,w=15;1<=w&&0===O[w];w--);if(w<k&&(k=w),0===w)return i[s++]=20971520,i[s++]=20971520,o.bits=1,0;for(y=1;y<w&&0===O[y];y++);for(k<y&&(k=y),b=z=1;b<=15;b++)if(z<<=1,(z-=O[b])<0)return-1;if(0<z&&(0===e||1!==w))return-1;for(B[1]=0,b=1;b<15;b++)B[b+1]=B[b]+O[b];for(v=0;v<n;v++)0!==t[r+v]&&(a[B[t[r+v]]++]=v);if(d=0===e?(A=R=a,19):1===e?(A=F,I-=257,R=N,T-=257,256):(A=U,R=P,-1),b=y,c=s,S=v=E=0,l=-1,f=(C=1<<(x=k))-1,1===e&&852<C||2===e&&592<C)return 1;for(;;){for(p=b-S,_=a[v]<d?(m=0,a[v]):a[v]>d?(m=R[T+a[v]],A[I+a[v]]):(m=96,0),h=1<<b-S,y=u=1<<x;i[c+(E>>S)+(u-=h)]=p<<24|m<<16|_|0,0!==u;);for(h=1<<b-1;E&h;)h>>=1;if(0!==h?(E&=h-1,E+=h):E=0,v++,0==--O[b]){if(b===w)break;b=t[r+a[v]]}if(k<b&&(E&f)!==l){for(0===S&&(S=k),c+=y,z=1<<(x=b-S);x+S<w&&!((z-=O[x+S])<=0);)x++,z<<=1;if(C+=1<<x,1===e&&852<C||2===e&&592<C)return 1;i[l=E&f]=k<<24|x<<16|c-s|0}}return 0!==E&&(i[c+E]=b-S<<24|64<<16|0),o.bits=k,0}},{"../utils/common":41}],51:[function(e,t,r){"use strict";t.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(e,t,r){"use strict";var i=e("../utils/common"),o=0,h=1;function n(e){for(var t=e.length;0<=--t;)e[t]=0}var s=0,a=29,u=256,l=u+1+a,f=30,c=19,_=2*l+1,g=15,d=16,p=7,m=256,b=16,v=17,y=18,w=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],k=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],x=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],S=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],z=new Array(2*(l+2));n(z);var C=new Array(2*f);n(C);var E=new Array(512);n(E);var A=new Array(256);n(A);var I=new Array(a);n(I);var O,B,R,T=new Array(f);function D(e,t,r,n,i){this.static_tree=e,this.extra_bits=t,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=e&&e.length}function F(e,t){this.dyn_tree=e,this.max_code=0,this.stat_desc=t}function N(e){return e<256?E[e]:E[256+(e>>>7)]}function U(e,t){e.pending_buf[e.pending++]=255&t,e.pending_buf[e.pending++]=t>>>8&255}function P(e,t,r){e.bi_valid>d-r?(e.bi_buf|=t<<e.bi_valid&65535,U(e,e.bi_buf),e.bi_buf=t>>d-e.bi_valid,e.bi_valid+=r-d):(e.bi_buf|=t<<e.bi_valid&65535,e.bi_valid+=r)}function L(e,t,r){P(e,r[2*t],r[2*t+1])}function j(e,t){for(var r=0;r|=1&e,e>>>=1,r<<=1,0<--t;);return r>>>1}function Z(e,t,r){var n,i,s=new Array(g+1),a=0;for(n=1;n<=g;n++)s[n]=a=a+r[n-1]<<1;for(i=0;i<=t;i++){var o=e[2*i+1];0!==o&&(e[2*i]=j(s[o]++,o))}}function W(e){var t;for(t=0;t<l;t++)e.dyn_ltree[2*t]=0;for(t=0;t<f;t++)e.dyn_dtree[2*t]=0;for(t=0;t<c;t++)e.bl_tree[2*t]=0;e.dyn_ltree[2*m]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function M(e){8<e.bi_valid?U(e,e.bi_buf):0<e.bi_valid&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function H(e,t,r,n){var i=2*t,s=2*r;return e[i]<e[s]||e[i]===e[s]&&n[t]<=n[r]}function G(e,t,r){for(var n=e.heap[r],i=r<<1;i<=e.heap_len&&(i<e.heap_len&&H(t,e.heap[i+1],e.heap[i],e.depth)&&i++,!H(t,n,e.heap[i],e.depth));)e.heap[r]=e.heap[i],r=i,i<<=1;e.heap[r]=n}function K(e,t,r){var n,i,s,a,o=0;if(0!==e.last_lit)for(;n=e.pending_buf[e.d_buf+2*o]<<8|e.pending_buf[e.d_buf+2*o+1],i=e.pending_buf[e.l_buf+o],o++,0===n?L(e,i,t):(L(e,(s=A[i])+u+1,t),0!==(a=w[s])&&P(e,i-=I[s],a),L(e,s=N(--n),r),0!==(a=k[s])&&P(e,n-=T[s],a)),o<e.last_lit;);L(e,m,t)}function Y(e,t){var r,n,i,s=t.dyn_tree,a=t.stat_desc.static_tree,o=t.stat_desc.has_stree,h=t.stat_desc.elems,u=-1;for(e.heap_len=0,e.heap_max=_,r=0;r<h;r++)0!==s[2*r]?(e.heap[++e.heap_len]=u=r,e.depth[r]=0):s[2*r+1]=0;for(;e.heap_len<2;)s[2*(i=e.heap[++e.heap_len]=u<2?++u:0)]=1,e.depth[i]=0,e.opt_len--,o&&(e.static_len-=a[2*i+1]);for(t.max_code=u,r=e.heap_len>>1;1<=r;r--)G(e,s,r);for(i=h;r=e.heap[1],e.heap[1]=e.heap[e.heap_len--],G(e,s,1),n=e.heap[1],e.heap[--e.heap_max]=r,e.heap[--e.heap_max]=n,s[2*i]=s[2*r]+s[2*n],e.depth[i]=(e.depth[r]>=e.depth[n]?e.depth[r]:e.depth[n])+1,s[2*r+1]=s[2*n+1]=i,e.heap[1]=i++,G(e,s,1),2<=e.heap_len;);e.heap[--e.heap_max]=e.heap[1],function(e,t){var r,n,i,s,a,o,h=t.dyn_tree,u=t.max_code,l=t.stat_desc.static_tree,f=t.stat_desc.has_stree,c=t.stat_desc.extra_bits,d=t.stat_desc.extra_base,p=t.stat_desc.max_length,m=0;for(s=0;s<=g;s++)e.bl_count[s]=0;for(h[2*e.heap[e.heap_max]+1]=0,r=e.heap_max+1;r<_;r++)p<(s=h[2*h[2*(n=e.heap[r])+1]+1]+1)&&(s=p,m++),h[2*n+1]=s,u<n||(e.bl_count[s]++,a=0,d<=n&&(a=c[n-d]),o=h[2*n],e.opt_len+=o*(s+a),f&&(e.static_len+=o*(l[2*n+1]+a)));if(0!==m){do{for(s=p-1;0===e.bl_count[s];)s--;e.bl_count[s]--,e.bl_count[s+1]+=2,e.bl_count[p]--,m-=2}while(0<m);for(s=p;0!==s;s--)for(n=e.bl_count[s];0!==n;)u<(i=e.heap[--r])||(h[2*i+1]!==s&&(e.opt_len+=(s-h[2*i+1])*h[2*i],h[2*i+1]=s),n--)}}(e,t),Z(s,u,e.bl_count)}function X(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),t[2*(r+1)+1]=65535,n=0;n<=r;n++)i=a,a=t[2*(n+1)+1],++o<h&&i===a||(o<u?e.bl_tree[2*i]+=o:0!==i?(i!==s&&e.bl_tree[2*i]++,e.bl_tree[2*b]++):o<=10?e.bl_tree[2*v]++:e.bl_tree[2*y]++,s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4))}function V(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),n=0;n<=r;n++)if(i=a,a=t[2*(n+1)+1],!(++o<h&&i===a)){if(o<u)for(;L(e,i,e.bl_tree),0!=--o;);else 0!==i?(i!==s&&(L(e,i,e.bl_tree),o--),L(e,b,e.bl_tree),P(e,o-3,2)):o<=10?(L(e,v,e.bl_tree),P(e,o-3,3)):(L(e,y,e.bl_tree),P(e,o-11,7));s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4)}}n(T);var q=!1;function J(e,t,r,n){P(e,(s<<1)+(n?1:0),3),function(e,t,r,n){M(e),n&&(U(e,r),U(e,~r)),i.arraySet(e.pending_buf,e.window,t,r,e.pending),e.pending+=r}(e,t,r,!0)}r._tr_init=function(e){q||(function(){var e,t,r,n,i,s=new Array(g+1);for(n=r=0;n<a-1;n++)for(I[n]=r,e=0;e<1<<w[n];e++)A[r++]=n;for(A[r-1]=n,n=i=0;n<16;n++)for(T[n]=i,e=0;e<1<<k[n];e++)E[i++]=n;for(i>>=7;n<f;n++)for(T[n]=i<<7,e=0;e<1<<k[n]-7;e++)E[256+i++]=n;for(t=0;t<=g;t++)s[t]=0;for(e=0;e<=143;)z[2*e+1]=8,e++,s[8]++;for(;e<=255;)z[2*e+1]=9,e++,s[9]++;for(;e<=279;)z[2*e+1]=7,e++,s[7]++;for(;e<=287;)z[2*e+1]=8,e++,s[8]++;for(Z(z,l+1,s),e=0;e<f;e++)C[2*e+1]=5,C[2*e]=j(e,5);O=new D(z,w,u+1,l,g),B=new D(C,k,0,f,g),R=new D(new Array(0),x,0,c,p)}(),q=!0),e.l_desc=new F(e.dyn_ltree,O),e.d_desc=new F(e.dyn_dtree,B),e.bl_desc=new F(e.bl_tree,R),e.bi_buf=0,e.bi_valid=0,W(e)},r._tr_stored_block=J,r._tr_flush_block=function(e,t,r,n){var i,s,a=0;0<e.level?(2===e.strm.data_type&&(e.strm.data_type=function(e){var t,r=4093624447;for(t=0;t<=31;t++,r>>>=1)if(1&r&&0!==e.dyn_ltree[2*t])return o;if(0!==e.dyn_ltree[18]||0!==e.dyn_ltree[20]||0!==e.dyn_ltree[26])return h;for(t=32;t<u;t++)if(0!==e.dyn_ltree[2*t])return h;return o}(e)),Y(e,e.l_desc),Y(e,e.d_desc),a=function(e){var t;for(X(e,e.dyn_ltree,e.l_desc.max_code),X(e,e.dyn_dtree,e.d_desc.max_code),Y(e,e.bl_desc),t=c-1;3<=t&&0===e.bl_tree[2*S[t]+1];t--);return e.opt_len+=3*(t+1)+5+5+4,t}(e),i=e.opt_len+3+7>>>3,(s=e.static_len+3+7>>>3)<=i&&(i=s)):i=s=r+5,r+4<=i&&-1!==t?J(e,t,r,n):4===e.strategy||s===i?(P(e,2+(n?1:0),3),K(e,z,C)):(P(e,4+(n?1:0),3),function(e,t,r,n){var i;for(P(e,t-257,5),P(e,r-1,5),P(e,n-4,4),i=0;i<n;i++)P(e,e.bl_tree[2*S[i]+1],3);V(e,e.dyn_ltree,t-1),V(e,e.dyn_dtree,r-1)}(e,e.l_desc.max_code+1,e.d_desc.max_code+1,a+1),K(e,e.dyn_ltree,e.dyn_dtree)),W(e),n&&M(e)},r._tr_tally=function(e,t,r){return e.pending_buf[e.d_buf+2*e.last_lit]=t>>>8&255,e.pending_buf[e.d_buf+2*e.last_lit+1]=255&t,e.pending_buf[e.l_buf+e.last_lit]=255&r,e.last_lit++,0===t?e.dyn_ltree[2*r]++:(e.matches++,t--,e.dyn_ltree[2*(A[r]+u+1)]++,e.dyn_dtree[2*N(t)]++),e.last_lit===e.lit_bufsize-1},r._tr_align=function(e){P(e,2,3),L(e,m,z),function(e){16===e.bi_valid?(U(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}(e)}},{"../utils/common":41}],53:[function(e,t,r){"use strict";t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,r){(function(e){!function(r,n){"use strict";if(!r.setImmediate){var i,s,t,a,o=1,h={},u=!1,l=r.document,e=Object.getPrototypeOf&&Object.getPrototypeOf(r);e=e&&e.setTimeout?e:r,i="[object process]"==={}.toString.call(r.process)?function(e){process.nextTick(function(){c(e)})}:function(){if(r.postMessage&&!r.importScripts){var e=!0,t=r.onmessage;return r.onmessage=function(){e=!1},r.postMessage("","*"),r.onmessage=t,e}}()?(a="setImmediate$"+Math.random()+"$",r.addEventListener?r.addEventListener("message",d,!1):r.attachEvent("onmessage",d),function(e){r.postMessage(a+e,"*")}):r.MessageChannel?((t=new MessageChannel).port1.onmessage=function(e){c(e.data)},function(e){t.port2.postMessage(e)}):l&&"onreadystatechange"in l.createElement("script")?(s=l.documentElement,function(e){var t=l.createElement("script");t.onreadystatechange=function(){c(e),t.onreadystatechange=null,s.removeChild(t),t=null},s.appendChild(t)}):function(e){setTimeout(c,0,e)},e.setImmediate=function(e){"function"!=typeof e&&(e=new Function(""+e));for(var t=new Array(arguments.length-1),r=0;r<t.length;r++)t[r]=arguments[r+1];var n={callback:e,args:t};return h[o]=n,i(o),o++},e.clearImmediate=f}function f(e){delete h[e]}function c(e){if(u)setTimeout(c,0,e);else{var t=h[e];if(t){u=!0;try{!function(e){var t=e.callback,r=e.args;switch(r.length){case 0:t();break;case 1:t(r[0]);break;case 2:t(r[0],r[1]);break;case 3:t(r[0],r[1],r[2]);break;default:t.apply(n,r)}}(t)}finally{f(e),u=!1}}}}function d(e){e.source===r&&"string"==typeof e.data&&0===e.data.indexOf(a)&&c(+e.data.slice(a.length))}}("undefined"==typeof self?void 0===e?this:e:self)}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}]},{},[10])(10)});
/* ==== 本地化内嵌依赖（结束） ==== */

(function () {
    "use strict";

    const host = location.hostname.replace(/^www\./, "");
    let platform = "generic";
    if (/(^|\.)x\.com$|(^|\.)twitter\.com$/i.test(host)) platform = "x";
    else if (/(^|\.)threads\.(com|net)$/i.test(host)) platform = "threads";
    else if (/(^|\.)reddit\.com$/i.test(host)) platform = "reddit";
    else if (/(^|\.)instagram\.com$/i.test(host)) platform = "instagram";
    else if (/(^|\.)facebook\.com$|(^|\.)fb\.com$|^fb\.watch$|(^|\.)fb\.me$/i.test(host)) platform = "facebook";
    else if (/(^|\.)pinterest\.com$|^pin\.it$/i.test(host)) platform = "pinterest";
    else if (/(^|\.)dailymotion\.com$|^dai\.ly$/i.test(host)) platform = "dailymotion";
    else if (/(^|\.)tiktok\.com$/i.test(host)) platform = "tiktok";
    else if (/^(t\.me|telegram\.me)$/i.test(host)) platform = "telegram";
    else if (/(^|\.)weibo\.com$|(^|\.)weibo\.cn$|^s\.weibo\.com$/i.test(host)) platform = "weibo";
    else if (/(^|\.)xiaohongshu\.com$|(^|\.)xhslink\.com$/i.test(host)) platform = "xiaohongshu";
    else if (/(^|\.)csdn\.net$/i.test(host)) platform = "csdn";
    else if (/(^|\.)zhihu\.com$/i.test(host)) platform = "zhihu";

    console.log("[UPMD] v3.0.19 boot", { host, platform, href: location.href, JSZip: typeof JSZip });

    GM_addStyle(`
        /* 内联悬浮按钮（帖子旁）—— 默认可见；关闭时由 body.upmd-fab-off 隐藏 */
        .upmd-inline-btn {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            width: 28px; height: 28px; min-width: 28px;
            border-radius: 50%;
            background: linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%) !important;
            color: #fff !important;
            border: 1px solid rgba(255,255,255,.3) !important;
            box-shadow: 0 2px 8px rgba(99,102,241,.5) !important;
            cursor: pointer !important;
            font-size: 14px !important;
            line-height: 1 !important;
            margin: 0 6px 0 0 !important;
            flex-shrink: 0 !important;
            padding: 0 !important;
            z-index: 2147483000 !important;
            position: relative;
            visibility: visible !important;
            pointer-events: auto !important;
            opacity: 1 !important;
            vertical-align: middle;
        }
        /* 仅隐藏头像旁内联按钮；总开关位置/锁定/显隐由脚本控制 */
        body.upmd-fab-off .upmd-inline-btn {
            display: none !important;
            visibility: hidden !important;
            pointer-events: none !important;
        }
        #upmd-fab {
            position: fixed !important;
            right: 16px;
            bottom: 92px;
            left: auto;
            top: auto;
            width: 54px !important;
            height: 54px !important;
            min-width: 54px !important;
            border-radius: 50% !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            background: linear-gradient(145deg, #f97316 0%, #ef4444 45%, #db2777 100%) !important;
            color: #fff !important;
            border: 2px solid rgba(255,255,255,.55) !important;
            box-shadow: 0 6px 22px rgba(239,68,68,.55), 0 0 0 3px rgba(249,115,22,.25) !important;
            cursor: grab !important;
            font-size: 26px !important;
            line-height: 1 !important;
            margin: 0 !important;
            padding: 0 !important;
            z-index: 2147483640 !important;
            visibility: visible !important;
            pointer-events: auto !important;
            opacity: 1 !important;
            user-select: none !important;
            -webkit-user-select: none !important;
            -webkit-tap-highlight-color: transparent;
            touch-action: none;
            transition: box-shadow .2s ease, filter .2s ease, background .2s ease !important;
        }
        #upmd-fab.upmd-locked { cursor: pointer !important; }
        #upmd-fab.upmd-dragging { cursor: grabbing !important; transition: none !important; }
        #upmd-fab:hover {
            box-shadow: 0 8px 28px rgba(239,68,68,.7), 0 0 0 4px rgba(249,115,22,.35) !important;
        }
        #upmd-fab:active { transform: scale(0.96) !important; }
        /* 总开关自身被隐藏 */
        body.upmd-master-hidden #upmd-fab {
            display: none !important;
            visibility: hidden !important;
            pointer-events: none !important;
        }
        /* 关闭内联时：总开关改为冷色并轻微呼吸，提示可点恢复 */
        body.upmd-fab-off #upmd-fab {
            background: linear-gradient(145deg, #64748b 0%, #475569 50%, #334155 100%) !important;
            box-shadow: 0 4px 16px rgba(15,23,42,.45), 0 0 0 3px rgba(148,163,184,.35) !important;
            animation: upmd-fab-pulse 1.8s ease-in-out infinite;
        }
        @keyframes upmd-fab-pulse {
            0%, 100% { box-shadow: 0 4px 16px rgba(15,23,42,.45), 0 0 0 3px rgba(148,163,184,.3); }
            50% { box-shadow: 0 4px 20px rgba(15,23,42,.55), 0 0 0 6px rgba(148,163,184,.45); }
        }
        #upmd-toast {
            position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%);
            background: #0f172a; color: #f8fafc; padding: 10px 16px; border-radius: 10px;
            z-index: 2147483647; font-size: 13px; opacity: 0; transition: opacity .25s;
            pointer-events: none; box-shadow: 0 4px 20px rgba(0,0,0,.45);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            max-width: 92vw; text-align: center;
        }
        #upmd-toast.show { opacity: 1; }
        #upmd-menu {
            position: fixed; z-index: 2147483646; background: #0f172a; color: #e2e8f0;
            border-radius: 12px; box-shadow: 0 8px 28px rgba(0,0,0,.55); padding: 6px;
            min-width: 230px; display: none; flex-direction: column; gap: 2px;
            max-height: calc(100vh - 24px); overflow-y: auto; overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 13px;
        }
        #upmd-menu.show { display: flex; }
        #upmd-menu button {
            background: transparent; border: none; color: #e2e8f0; text-align: left;
            padding: 11px 12px; border-radius: 8px; cursor: pointer;
            display: flex; align-items: center; gap: 8px;
        }
        #upmd-menu button:hover { background: #1e293b; }
        #upmd-menu button:disabled { opacity: 0.55; cursor: wait; }
        #upmd-menu .upmd-lang-bar {
            display: flex; align-items: center; gap: 4px; flex: 0 0 auto;
            padding: 2px 6px 6px 12px; margin-bottom: 2px;
            border-bottom: 1px solid #1e293b; user-select: none;
        }
        #upmd-menu .upmd-lang-cap { font-size: 11px; color: #94a3b8; margin-right: auto; }
        #upmd-menu .upmd-lang-btn {
            display: inline-flex; align-items: center; justify-content: center;
            min-width: 40px; min-height: 28px; padding: 3px 8px; border-radius: 999px;
            background: #1e293b; border: 1px solid #334155; color: #cbd5e1;
            font-size: 11.5px; line-height: 1.2; white-space: nowrap;
        }
        #upmd-menu .upmd-lang-btn:hover { background: #27364b; border-color: #6366f1; }
        #upmd-menu .upmd-lang-btn.on {
            background: linear-gradient(135deg,#0ea5e9,#6366f1); border-color: transparent;
            color: #fff; font-weight: 600; box-shadow: 0 2px 8px rgba(99,102,241,.45);
        }
        .upmd-sec { padding: 8px 12px 4px; font-size: 11px; color: #94a3b8; user-select: none;
            border-top: 1px solid #1e293b; margin-top: 4px; }
        .upmd-sec.first { padding: 6px 12px 4px; border-top: 0; margin-top: 0; }
    `);

    const toast = document.createElement("div");
    toast.id = "upmd-toast";
    document.body.appendChild(toast);

    // —— 面板语言（中 / EN / FR）——
    // 只翻译面板自有文案（菜单项 / 设置项 / 按钮 / 提示）；导出内容（Markdown、文件名）保持原样。
    const LANG_KEY = "upm-lang";            // 主键：GM_setValue + localStorage 双写
    const LANG_KEY_LEGACY = "upmd-lang";    // 旧键：读到就迁移，用户不必重选
    const UPMD_LANGS = ["zh", "en", "fr"];
    const LANG_BTN = { zh: "中", en: "EN", fr: "FR" };

    let upmdLang = "";
    function normLang(v) {
        var s = String(v === null || v === undefined ? "" : v).trim().toLowerCase();
        return UPMD_LANGS.indexOf(s) >= 0 ? s : "";
    }
    function persistLang(lang) {
        try {
            if (typeof GM_setValue === "function") GM_setValue(LANG_KEY, lang);
        } catch (_) {}
        try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    }
    function langStored() {
        var v = null;
        try {
            if (typeof GM_getValue === "function") v = GM_getValue(LANG_KEY, null);
        } catch (_) { v = null; }
        if (v === null || v === undefined || v === "") {
            try { v = localStorage.getItem(LANG_KEY); } catch (_) {}
        }
        var hit = normLang(v);
        if (hit) return hit;
        // 兼容旧键 upmd-lang
        try {
            if (typeof GM_getValue === "function") v = GM_getValue(LANG_KEY_LEGACY, null);
        } catch (_) { v = null; }
        if (v === null || v === undefined || v === "") {
            try { v = localStorage.getItem(LANG_KEY_LEGACY); } catch (_) {}
        }
        hit = normLang(v);
        if (hit) { persistLang(hit); return hit; }
        return "zh";
    }
    function getLang() {
        if (!upmdLang) upmdLang = langStored();
        return upmdLang;
    }
    function setLang(lang) {
        var hit = normLang(lang);
        if (!hit) return;
        upmdLang = hit;
        persistLang(hit);
    }

    const UPMD_TEXT = {
        zh: {
            "lang.label": "语言",
            "lang.aria": "面板语言",
            "h.local": "本地",
            "h.extMobile": "外部工具（可选）",
            "h.web": "网站（更稳 / 可出 ZIP）",
            "h.fab": "设置 · 帖子旁悬浮",
            "h.master": "设置 · 总开关",
            "m.zip": "下载 MD + 图片/视频",
            "m.md": "仅下载 Markdown",
            "m.imgs": "只下载图片/视频",
            "m.copy": "复制 Markdown",
            "m.pdf": "打印 / 存 PDF",
            "m.1dm": "1DM / 1DM+ 下载媒体直链",
            "m.ytdlnis": "YTDLnis App 下载（通用）",
            "m.fabOn": "开启帖子旁悬浮",
            "m.fabOff": "关闭帖子旁悬浮",
            "m.masterLock": "锁定总开关位置",
            "m.masterUnlock": "解锁总开关位置",
            "m.masterHide": "隐藏总开关按钮",
            "m.masterShow": "显示总开关按钮",
            "m.masterReset": "重置总开关位置",
            "w.xtracticle": "Xtracticle（ZIP+图）",
            "w.anypost": "AnyPost → Markdown",
            "w.threadsdl": "ThreadsDownloader",
            "w.imagetools": "ImageTools 下图 ZIP",
            "w.redditmd": "Reddit MD Exporter",
            "w.igdl": "打开 IG 下载站",
            "w.fbdl": "打开 FB 媒体下载站",
            "w.saverpin": "SaverPin 下图/视频",
            "w.pinsuite": "PinSuite 下 Pin",
            "w.dmpage": "本页视频直链/下载",
            "w.anypostIf": "AnyPost（若支持）",
            "w.anypostPublic": "AnyPost（公开帖）",
            "toast.fabOn": "已开启帖子旁悬浮按钮",
            "toast.fabOff": "已关闭帖子旁悬浮按钮",
            "toast.fabOffRecover": "已关闭帖子旁悬浮按钮（再点总开关可恢复）",
            "toast.locked": "已锁定总开关位置",
            "toast.unlocked": "已解锁，可拖动总开关",
            "toast.masterHidden": "已隐藏总开关（油猴菜单可再显示）",
            "toast.masterShown": "已显示总开关",
            "toast.masterReset": "已恢复总开关默认位置",
            "tip.clickOn": "点击：开启帖子旁悬浮",
            "tip.clickOff": "点击：关闭帖子旁悬浮",
            "tip.locked": "已锁定位置",
            "tip.unlocked": "未锁定，可拖动",
            "tip.longPress": "长按可切换锁定",
            "btn.inline": "导出 Markdown",
            "h.gestures": "手势",
            "g.inline": "轻点帖子旁的 ⬇ 按钮：打开本面板",
            "g.masterTap": "轻点总开关 ⚡ / 🚫：开 / 关帖子旁悬浮按钮",
            "g.masterDrag": "拖动总开关：移动位置（锁定时不可拖动）",
            "g.masterLong": "长按总开关约 0.65 秒：锁定 / 解锁位置",
            "g.outside": "点面板外的空白处：关闭本面板",
            "g.scroll": "上下滑动面板内容：查看更多项",
            "p.media": "媒体"
        },
        en: {
            "lang.label": "Language",
            "lang.aria": "Panel language",
            "h.local": "Local",
            "h.extMobile": "External tools (optional)",
            "h.web": "Web tools (more reliable / can export ZIP)",
            "h.fab": "Settings · inline button by posts",
            "h.master": "Settings · master switch",
            "m.zip": "Download MD + images/videos",
            "m.md": "Download Markdown only",
            "m.imgs": "Images/videos only",
            "m.copy": "Copy Markdown",
            "m.pdf": "Print / save as PDF",
            "m.1dm": "1DM / 1DM+ — download direct media links",
            "m.ytdlnis": "YTDLnis app download (generic)",
            "m.fabOn": "Turn on the inline button by posts",
            "m.fabOff": "Turn off the inline button by posts",
            "m.masterLock": "Lock master switch position",
            "m.masterUnlock": "Unlock master switch position",
            "m.masterHide": "Hide master switch button",
            "m.masterShow": "Show master switch button",
            "m.masterReset": "Reset master switch position",
            "w.xtracticle": "Xtracticle (ZIP + images)",
            "w.anypost": "AnyPost → Markdown",
            "w.threadsdl": "ThreadsDownloader",
            "w.imagetools": "ImageTools — image ZIP",
            "w.redditmd": "Reddit MD Exporter",
            "w.igdl": "Open an IG download site",
            "w.fbdl": "Open an FB media download site",
            "w.saverpin": "SaverPin — images/videos",
            "w.pinsuite": "PinSuite — download pins",
            "w.dmpage": "Direct video link / download on this page",
            "w.anypostIf": "AnyPost (if supported)",
            "w.anypostPublic": "AnyPost (public posts)",
            "toast.fabOn": "Inline button by posts enabled",
            "toast.fabOff": "Inline button by posts disabled",
            "toast.fabOffRecover": "Inline button by posts disabled (tap the master switch to restore)",
            "toast.locked": "Master switch position locked",
            "toast.unlocked": "Unlocked — you can drag the master switch",
            "toast.masterHidden": "Master switch hidden (re-show it from the userscript menu)",
            "toast.masterShown": "Master switch shown",
            "toast.masterReset": "Master switch position reset",
            "tip.clickOn": "Click: turn on the inline button by posts",
            "tip.clickOff": "Click: turn off the inline button by posts",
            "tip.locked": "Position locked",
            "tip.unlocked": "Not locked — draggable",
            "tip.longPress": "Long press to toggle lock",
            "btn.inline": "Export Markdown",
            "h.gestures": "Gestures",
            "g.inline": "Tap the ⬇ button next to a post: opens this panel",
            "g.masterTap": "Tap the master switch ⚡ / 🚫: turns the inline button by posts on / off",
            "g.masterDrag": "Drag the master switch: moves it (locked = it stays put)",
            "g.masterLong": "Long-press the master switch for ~0.65 s: locks / unlocks its position",
            "g.outside": "Tap outside the panel: closes it",
            "g.scroll": "Swipe up / down inside the panel: see more items",
            "p.media": "media"
        },
        fr: {
            "lang.label": "Langue",
            "lang.aria": "Langue du panneau",
            "h.local": "Local",
            "h.extMobile": "Outils externes (facultatif)",
            "h.web": "Outils web (plus stables / export ZIP)",
            "h.fab": "Réglages · bouton à côté des posts",
            "h.master": "Réglages · bouton principal",
            "m.zip": "Télécharger MD + images/vidéos",
            "m.md": "Télécharger uniquement le Markdown",
            "m.imgs": "Images/vidéos uniquement",
            "m.copy": "Copier le Markdown",
            "m.pdf": "Imprimer / enregistrer en PDF",
            "m.1dm": "1DM / 1DM+ — télécharger les liens médias directs",
            "m.ytdlnis": "Téléchargement via l'app YTDLnis (générique)",
            "m.fabOn": "Activer le bouton à côté des posts",
            "m.fabOff": "Désactiver le bouton à côté des posts",
            "m.masterLock": "Verrouiller la position du bouton principal",
            "m.masterUnlock": "Déverrouiller la position du bouton principal",
            "m.masterHide": "Masquer le bouton principal",
            "m.masterShow": "Afficher le bouton principal",
            "m.masterReset": "Réinitialiser la position du bouton principal",
            "w.xtracticle": "Xtracticle (ZIP + images)",
            "w.anypost": "AnyPost → Markdown",
            "w.threadsdl": "ThreadsDownloader",
            "w.imagetools": "ImageTools — ZIP des images",
            "w.redditmd": "Reddit MD Exporter",
            "w.igdl": "Ouvrir un site de téléchargement IG",
            "w.fbdl": "Ouvrir un site de téléchargement FB",
            "w.saverpin": "SaverPin — images/vidéos",
            "w.pinsuite": "PinSuite — télécharger les pins",
            "w.dmpage": "Lien direct / téléchargement de la vidéo de cette page",
            "w.anypostIf": "AnyPost (si pris en charge)",
            "w.anypostPublic": "AnyPost (posts publics)",
            "toast.fabOn": "Bouton à côté des posts activé",
            "toast.fabOff": "Bouton à côté des posts désactivé",
            "toast.fabOffRecover": "Bouton à côté des posts désactivé (toucher le bouton principal pour le rétablir)",
            "toast.locked": "Position du bouton principal verrouillée",
            "toast.unlocked": "Déverrouillé — le bouton principal est déplaçable",
            "toast.masterHidden": "Bouton principal masqué (réaffichable via le menu du userscript)",
            "toast.masterShown": "Bouton principal affiché",
            "toast.masterReset": "Position du bouton principal réinitialisée",
            "tip.clickOn": "Clic : activer le bouton à côté des posts",
            "tip.clickOff": "Clic : désactiver le bouton à côté des posts",
            "tip.locked": "Position verrouillée",
            "tip.unlocked": "Non verrouillé, déplaçable",
            "tip.longPress": "Appui long pour verrouiller/déverrouiller",
            "btn.inline": "Exporter en Markdown",
            "h.gestures": "Gestes",
            "g.inline": "Toucher le bouton ⬇ à côté d'une publication : ouvre ce panneau",
            "g.masterTap": "Toucher l'interrupteur principal ⚡ / 🚫 : active / désactive le bouton à côté des posts",
            "g.masterDrag": "Faire glisser l'interrupteur principal : le déplace (verrouillé = immobile)",
            "g.masterLong": "Appui long (~0,65 s) sur l'interrupteur principal : verrouille / déverrouille sa position",
            "g.outside": "Toucher en dehors du panneau : le ferme",
            "g.scroll": "Faire glisser le contenu du panneau : voir plus d'éléments",
            "p.media": "média"
        }
    };

    function upmdT(key) {
        const d = UPMD_TEXT[getLang()] || UPMD_TEXT.zh;
        const v = d ? d[key] : undefined;
        if (typeof v === "string") return v;
        const fb = UPMD_TEXT.zh[key];
        return typeof fb === "string" ? fb : String(key);
    }

    /* ===== 面板提示（toast）三语 =====
       键 = 中文原文（整句完全一致）或锚定正则（动态数字 / 文件名 / 计数用 $1..$n 保留）；
       只翻面板与提示，不碰帖子正文、文件名、作者名、站点名、导出内容。 */
    const UPMD_MSG = [
        // —— 开关 / 悬浮 ——
        ["已保存总开关位置", "Master switch position saved", "Position du bouton principal enregistrée"],
        ["已关闭悬浮按钮", "Inline button turned off", "Bouton flottant désactivé"],
        ["已锁定位置", "Position locked", "Position verrouillée"],
        ["已解锁，可拖动", "Unlocked — draggable", "Déverrouillé — déplaçable"],
        ["已恢复默认位置", "Default position restored", "Position par défaut rétablie"],
        // —— 外部网站 / 复制链接 ——
        ["已打开外部网站，请在新标签完成下载", "External site opened — finish the download in the new tab", "Site externe ouvert — terminez le téléchargement dans le nouvel onglet"],
        ["链接已复制，若网站未自动填入请粘贴", "Link copied — paste it in if the site doesn't fill it automatically", "Lien copié — collez-le si le site ne le remplit pas automatiquement"],
        ["帖子链接已复制，请在网站粘贴", "Post link copied — paste it on the site", "Lien de la publication copié — collez-le sur le site"],
        ["链接已复制，请粘贴到下载站", "Link copied — paste it into the download site", "Lien copié — collez-le sur le site de téléchargement"],
        ["链接已复制，若未自动填入请粘贴", "Link copied — paste it if it isn't filled in automatically", "Lien copié — collez-le s'il n'est pas rempli automatiquement"],
        ["链接已复制，请粘贴到 PinSuite", "Link copied — paste it into PinSuite", "Lien copié — collez-le dans PinSuite"],
        ["链接已复制。请打开 YTDLnis 从剪贴板下载", "Link copied — open YTDLnis and download from the clipboard", "Lien copié — ouvrez YTDLnis et téléchargez depuis le presse-papiers"],
        ["未解析到媒体，已复制页面链接", "No media detected — page link copied", "Aucun média détecté — lien de la page copié"],
        // —— 解析 ——
        ["正在解析…", "Parsing…", "Analyse en cours…"],
        ["解析失败", "Parsing failed", "Échec de l'analyse"],
        ["解析轮播图片…", "Parsing the image carousel…", "Analyse du carrousel d'images…"],
        ["提取失败：请打开单条帖子详情再试", "Extraction failed — open the single post page and try again", "Échec de l'extraction — ouvrez la page de la publication seule et réessayez"],
        // —— 导出 / 复制 ——
        ["✅ 已复制", "✅ Copied", "✅ Copié"],
        ["复制失败，请用仅下载 Markdown", "Copy failed — use “Markdown only” instead", "Échec de la copie — utilisez plutôt « Markdown seulement »"],
        ["已触发 MD 下载…", "Markdown download started…", "Téléchargement du Markdown lancé…"],
        // —— 1DM / YTDLnis ——
        ["1DM 仅支持 Android。直链已复制到剪贴板", "1DM runs on Android only — the direct link is in the clipboard", "1DM n'existe que sur Android — le lien direct est dans le presse-papiers"],
        ["没有媒体直链可给 1DM（不会发送帖子网页，以免报错）", "No direct media link to hand to 1DM (the post page isn't sent, to avoid errors)", "Aucun lien média direct à donner à 1DM (la page de la publication n'est pas envoyée, pour éviter les erreurs)"],
        ["没有可交给 1DM 的媒体直链", "No direct media link for 1DM", "Aucun lien média direct pour 1DM"],
        ["请在分享列表中选择 YTDLnis", "Pick YTDLnis in the share sheet", "Choisissez YTDLnis dans la feuille de partage"],
        ["请在系统分享中选择 YTDLnis", "Choose YTDLnis in the system share sheet", "Choisissez YTDLnis dans le partage système"],
        ["已取消分享（链接仍在剪贴板）", "Share cancelled (the link is still in the clipboard)", "Partage annulé (le lien reste dans le presse-papiers)"],
        // —— 顺序导出（① ~ ④）——
        ["① 已复制 Markdown，媒体后再保存文件…", "① Markdown copied — the file is saved after the media…", "① Markdown copié — le fichier sera enregistré après les médias…"],
        ["① 下载 Markdown…", "① Downloading the Markdown…", "① Téléchargement du Markdown…"],
        ["MD 触发失败，将继续下媒体（可点「复制 Markdown」）", "Couldn't save the MD file — the media download continues (try “Copy Markdown”)", "Échec de l'enregistrement du MD — le téléchargement des médias continue (essayez « Copier le Markdown »)"],
        ["视频为 blob，无法直接保存", "This video is a blob and can't be saved directly", "Cette vidéo est un blob et ne peut pas être enregistrée directement"],
        ["Reddit 视频过小/非完整文件，已跳过", "The Reddit video was too small or incomplete — skipped", "La vidéo Reddit était trop petite ou incomplète — ignorée"],
        ["④ 尝试生成 ZIP（可选）…", "④ Trying to build a ZIP (optional)…", "④ Tentative de création d'un ZIP (facultatif)…"],
        ["保存 Markdown 文件…", "Saving the Markdown file…", "Enregistrement du fichier Markdown…"],
        ["MD 文件可能未写入，请用「复制 Markdown」", "The MD file may not have been written — use “Copy Markdown”", "Le fichier MD n'a peut-être pas été écrit — utilisez « Copier le Markdown »"],
        ["✅ 已下载 MD（无媒体）", "✅ Markdown downloaded (no media)", "✅ Markdown téléchargé (sans média)"],
        ["没有检测到图片或视频", "No images or videos detected", "Aucune image ni vidéo détectée"],
        // —— 兜底提示 ——
        ["请允许弹出窗口", "Please allow pop-ups", "Veuillez autoriser les fenêtres surgissantes"],
        ["Reddit 视频被 CDN 拒绝（需 Referer）。请在已登录的帖子页重试，或检查控制台", "The Reddit CDN refused this video (a Referer is required). Retry on the post page while signed in, or check the console", "Le CDN de Reddit a refusé cette vidéo (un Referer est requis). Réessayez sur la page de la publication en étant connecté, ou vérifiez la console"],
        // —— 动态部分 ——
        [/^失败: (.+)$/, "Failed: $1", "Échec : $1"],
        [/^✅ Markdown 已触发（\.md \+ 一份\.txt）\+ 已复制剪贴板：(.+)$/, "✅ Markdown saved (.md + one .txt) and copied to the clipboard: $1", "✅ Markdown enregistré (.md + un .txt) et copié dans le presse-papiers : $1"],
        [/^✅ Markdown 已触发（\.md）\+ 已复制剪贴板：(.+)$/, "✅ Markdown saved (.md) and copied to the clipboard: $1", "✅ Markdown enregistré (.md) et copié dans le presse-papiers : $1"],
        [/^没有媒体直链可给 1DM（多为网页链接，已跳过 (\d+) 条）$/, "No direct media link for 1DM ($1 web-page links were skipped)", "Aucun lien média direct pour 1DM ($1 liens de pages ignorés)"],
        [/^1DM 媒体直链 (\d+)\/(\d+)…$/, "1DM direct media link $1/$2…", "Lien média direct 1DM $1/$2…"],
        [/^已向 1DM 发送 (\d+)\/(\d+) 条媒体直链（跳过网页 (\d+)）$/, "Sent $1/$2 direct media links to 1DM ($3 web pages skipped)", "$1/$2 liens médias directs envoyés à 1DM ($3 pages ignorées)"],
        [/^已向 1DM 发送 (\d+)\/(\d+) 条媒体直链$/, "Sent $1/$2 direct media links to 1DM", "$1/$2 liens médias directs envoyés à 1DM"],
        [/^② 下载图片 (\d+)\/(\d+)…$/, "② Downloading images $1/$2…", "② Téléchargement des images $1/$2…"],
        [/^③ 下载视频 (\d+)\/(\d+)…$/, "③ Downloading videos $1/$2…", "③ Téléchargement des vidéos $1/$2…"],
        [/^下载图片 (\d+)\/(\d+)…$/, "Downloading images $1/$2…", "Téléchargement des images $1/$2…"],
        [/^下载视频 (\d+)\/(\d+)…$/, "Downloading videos $1/$2…", "Téléchargement des vidéos $1/$2…"],
        [/^✅ 完成：(.+) \+ (.+)；内容已在剪贴板$/, "✅ Done: $1 + $2; everything is in the clipboard", "✅ Terminé : $1 + $2 ; le contenu est dans le presse-papiers"],
        [/^✅ (.+) 已浏览器直下$/, "✅ Downloaded in the browser: $1", "✅ Téléchargé via le navigateur : $1"]
    ];

    /* 整句里残留的中文碎片（媒体计数、清单尾巴等固定模式）二次替换 */
    const UPMD_PART = [
        [/图片：/g, "image: ", "image : "],
        [/视频：/g, "video: ", "vidéo : "],
        [/图片 (\d+)\/(\d+)/g, "images $1/$2", "images $1/$2"],
        [/视频 (\d+)\/(\d+)/g, "videos $1/$2", "vidéos $1/$2"],
        [/图片 (\d+)/g, "images $1", "images $1"],
        [/视频 (\d+)/g, "videos $1", "vidéos $1"],
        [/MD（\.md \+ 一份\.txt）/g, "MD (.md + one .txt)", "MD (.md + un .txt)"],
        [/MD（\.md）/g, "MD (.md)", "MD (.md)"],
        [/无媒体/g, "no media", "aucun média"]
    ];

    /** 把中文提示换成当前语言；未登记的原文原样返回（宁可留中文，也不乱译） */
    function upmdMsg(s) {
        var lang = getLang();
        if (lang === "zh" || s === null || s === undefined) return s;
        var src = String(s);
        var out = null;
        for (var i = 0; i < UPMD_MSG.length; i++) {
            var row = UPMD_MSG[i];
            var tpl = (lang === "fr") ? row[2] : row[1];
            if (!tpl) continue;
            var k = row[0];
            if (typeof k === "string") {
                if (src === k) { out = tpl; break; }
            } else {
                k.lastIndex = 0;
                if (k.test(src)) { k.lastIndex = 0; out = src.replace(k, tpl); break; }
            }
        }
        if (out === null) out = src;
        for (var j = 0; j < UPMD_PART.length; j++) {
            var p = UPMD_PART[j];
            p[0].lastIndex = 0;
            if (p[0].test(out)) {
                p[0].lastIndex = 0;
                out = out.replace(p[0], (lang === "fr") ? p[2] : p[1]);
            }
        }
        return out;
    }

    /* ===== 兜底补译：面板局部重建 / 后插入的节点漏译时补上；切回中文用 WeakMap 还原原文 ===== */
    var xiZhIndexCache = null;
    var xiTextOrig = new WeakMap();   // Text -> 原文
    var xiAttrOrig = new WeakMap();   // Element -> { attr: 原文 }
    var XI_ATTRS = ["title", "placeholder", "aria-label"];

    function xiZhIndex() {
        if (!xiZhIndexCache) {
            xiZhIndexCache = {};
            var zh = UPMD_TEXT.zh;
            Object.keys(zh).forEach(function (k) {
                var v = zh[k];
                if (typeof v === "string") xiZhIndexCache[v.trim()] = k;
            });
        }
        return xiZhIndexCache;
    }
    function xiKeyOf(str) {
        var hit = xiZhIndex()[String(str === null || str === undefined ? "" : str).trim()];
        return hit || "";
    }
    function xiText(node) {
        var raw = node.nodeValue;
        if (raw === null || raw === undefined) return;
        var lead = raw.match(/^\s*/)[0];
        var trail = raw.match(/\s*$/)[0];
        var core = raw.slice(lead.length, raw.length - trail.length);
        if (!core) return;
        var key = xiKeyOf(core);
        if (!key) return;
        if (getLang() === "zh") {
            var orig = xiTextOrig.get(node);
            if (typeof orig === "string" && orig !== raw) node.nodeValue = orig;
            return;
        }
        if (!xiTextOrig.has(node)) xiTextOrig.set(node, raw);
        var t = upmdT(key);
        if (t !== core) node.nodeValue = lead + t + trail;
    }
    function xiAttr(el) {
        if (!el || !el.getAttribute) return;
        for (var i = 0; i < XI_ATTRS.length; i++) {
            var a = XI_ATTRS[i];
            if (!el.hasAttribute(a)) continue;
            var cur = el.getAttribute(a);
            if (!cur) continue;
            var key = xiKeyOf(cur);
            if (!key) continue;
            var store = xiAttrOrig.get(el);
            if (!store) { store = {}; xiAttrOrig.set(el, store); }
            if (store[a] === undefined) store[a] = cur;
            el.setAttribute(a, (getLang() === "zh") ? (store[a] || cur) : upmdT(key));
        }
    }
    function xiApply(root) {
        if (!root) return;
        try {
            var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
            var n;
            while ((n = walker.nextNode())) {
                var p = n.parentNode;
                var tag = (p && p.nodeType === 1 && p.tagName) ? p.tagName : "";
                if (/^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(tag)) continue;
                xiText(n);
            }
            var els = root.querySelectorAll ? root.querySelectorAll("[title],[placeholder],[aria-label]") : [];
            for (var i = 0; i < els.length; i++) xiAttr(els[i]);
            if (root.getAttribute) xiAttr(root);
        } catch (_) {}
    }
    function xiObserve(root) {
        if (!root || typeof MutationObserver !== "function") return;
        try { if (root.__upmdXiObs) return; } catch (_) { return; }
        var raf = 0;
        var ob = new MutationObserver(function () {
            if (raf) return;
            var run = function () { raf = 0; xiApply(root); };
            raf = (typeof window.requestAnimationFrame === "function") ? window.requestAnimationFrame(run) : setTimeout(run, 16);
        });
        try {
            ob.observe(root, { childList: true, characterData: true, subtree: true });
            root.__upmdXiObs = ob;
        } catch (_) {}
    }
    function xiApplyAll() {
        try { xiApply(menu); } catch (_) {}
    }

    function secHTML(key, first) {
        return '<div class="upmd-sec' + (first ? ' first' : '') + '">' + upmdT(key) + '</div>';
    }

    function langBarHTML(withCaption) {
        const cur = getLang();
        const cap = withCaption ? '<span class="upmd-lang-cap">' + upmdT("lang.label") + '</span>' : '';
        const pills = UPMD_LANGS.map(function (l) {
            const on = l === cur;
            return '<button type="button" class="upmd-lang-btn' + (on ? ' on' : '') + '" data-lang="' + l +
                '" aria-pressed="' + (on ? 'true' : 'false') + '" title="' + esc(upmdT("lang.aria")) + '">' + LANG_BTN[l] + '</button>';
        }).join('');
        return '<div class="upmd-lang-bar" role="group" aria-label="' + esc(upmdT("lang.aria")) + '">' + cap + pills + '</div>';
    }

    function bindLangBar(root) {
        if (!root) return;
        root.querySelectorAll(".upmd-lang-btn").forEach(function (btn) {
            btn.addEventListener("click", function (ev) {
                try { ev.preventDefault(); ev.stopPropagation(); } catch (_) {}
                const lang = btn.getAttribute("data-lang");
                if (!lang || lang === getLang()) return;
                setLang(lang);
                applyLang();
            });
        });
    }

    /** 切换语言后立即重绘面板（菜单保持展开） */
    function applyLang() {
        try { syncMasterFab(isFabVisible()); } catch (_) {}
        try {
            document.querySelectorAll(".upmd-inline-btn").forEach(function (b) { b.title = upmdT("btn.inline"); });
        } catch (_) {}
        try { rebuildMenu(); } catch (_) {}
        try { xiApplyAll(); } catch (_) {}
    }

    const menu = document.createElement("div");
    menu.id = "upmd-menu";
    function rebuildMenu() {
        const panelVer = (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || '';
        const webBtns = {
            x: [["w.xtracticle", "web-xtracticle"], ["w.anypost", "web-anypost"]],
            threads: [["w.threadsdl", "web-threads-dl"], ["w.anypost", "web-anypost"]],
            reddit: [["w.anypost", "web-anypost"], ["w.imagetools", "web-imagetools"], ["w.redditmd", "web-reddit-md"]],
            instagram: [["w.anypost", "web-anypost"], ["w.igdl", "web-ig-dl"]],
            facebook: [["w.anypost", "web-anypost"], ["w.fbdl", "web-fb-dl"]],
            pinterest: [["w.anypost", "web-anypost"], ["w.saverpin", "web-saverpin"], ["w.pinsuite", "web-pinsuite"]],
            dailymotion: [["w.dmpage", "web-dm-page"], ["w.anypostIf", "web-anypost"]],
            tiktok: [["w.anypost", "web-anypost"]],
            telegram: [["w.anypostPublic", "web-anypost"]],
            weibo: [["w.anypost", "web-anypost"]],
            xiaohongshu: [["w.anypost", "web-anypost"]],
            csdn: [["w.anypost", "web-anypost"]],
            zhihu: [["w.anypost", "web-anypost"]],
            generic: [["w.anypost", "web-anypost"]]
        };
        const webHTML = (webBtns[platform] || webBtns.generic)
            .map(it => '        <button data-action="' + it[1] + '">🌐 ' + upmdT(it[0]) + '</button>')
            .join("\n");
        const masterLocked = (typeof isMasterLocked === "function" && (() => { try { return isMasterLocked(); } catch (_) { return false; } })());
        const masterHidden = (typeof isMasterHidden === "function" && (() => { try { return isMasterHidden(); } catch (_) { return false; } })());
        menu.innerHTML = `
        ${panelVer ? `<div style="padding:4px 12px 0;font-size:11px;opacity:.6">v${panelVer}</div>` : ''}
        ${langBarHTML(true)}
        ${secHTML("h.local", true)}
        <button data-action="zip">📦 ${upmdT("m.zip")}</button>
        <button data-action="md">📝 ${upmdT("m.md")}</button>
        <button data-action="imgs">🖼️ ${upmdT("m.imgs")}</button>
        <button data-action="copy">📋 ${upmdT("m.copy")}</button>
        <button data-action="pdf">🖨️ ${upmdT("m.pdf")}</button>
        ${secHTML("h.extMobile")}
        <button data-action="web-1dm">📲 ${upmdT("m.1dm")}</button>
        <button data-action="web-ytdlnis">📲 ${upmdT("m.ytdlnis")}</button>
        ${secHTML("h.web")}
${webHTML}
        ${secHTML("h.fab")}
        <button data-action="fab-on">👁️ ${upmdT("m.fabOn")}</button>
        <button data-action="fab-off">🙈 ${upmdT("m.fabOff")}</button>
        ${secHTML("h.master")}
        <button data-action="master-lock">${masterLocked ? "🔓 " + upmdT("m.masterUnlock") : "🔒 " + upmdT("m.masterLock")}</button>
        <button data-action="master-hide">${masterHidden ? "📌 " + upmdT("m.masterShow") : "👻 " + upmdT("m.masterHide")}</button>
        <button data-action="master-reset-pos">↺ ${upmdT("m.masterReset")}</button>
        ${secHTML("h.gestures")}
        <div style="padding:2px 12px 10px;font-size:11.5px;line-height:1.7;color:#cbd5e1;user-select:none">
            <div><b style="color:#f8fafc">⬇</b> ${upmdT("g.inline")}</div>
            <div><b style="color:#f8fafc">⚡ / 🚫</b> ${upmdT("g.masterTap")}</div>
            <div><b style="color:#f8fafc">↕</b> ${upmdT("g.masterDrag")}</div>
            <div><b style="color:#f8fafc">⏱ 0.65s</b> ${upmdT("g.masterLong")}</div>
            <div><b style="color:#f8fafc">✕</b> ${upmdT("g.outside")}</div>
            <div><b style="color:#f8fafc">⇅</b> ${upmdT("g.scroll")}</div>
        </div>
    `;
        menu.querySelectorAll("button[data-action]").forEach(bindMenuButton);
        bindLangBar(menu);
        try { xiApply(menu); } catch (_) {}
        try { xiObserve(menu); } catch (_) {}
    }

    // 注意：不可在 MASTER_* / isMasterLocked 初始化前调用 rebuildMenu（会 TDZ 崩掉整脚本）
    document.body.appendChild(menu);

    // 总开关 FAB：控制头像旁内联按钮；支持拖动 / 锁定位置 / 隐藏
    // 面板设置与油猴菜单共用同一套 GM 存储
    const FAB_KEY = "upmd_fab_visible";
    const MASTER_POS_KEY = "upmd_master_pos";
    const MASTER_LOCK_KEY = "upmd_master_locked";
    const MASTER_HIDE_KEY = "upmd_master_hidden";

    function gmGet(key, def) {
        try {
            if (typeof GM_getValue === "function") {
                const v = GM_getValue(key, def);
                return v === undefined ? def : v;
            }
        } catch (_) {}
        return def;
    }
    function gmSet(key, val) {
        try {
            if (typeof GM_setValue === "function") GM_setValue(key, val);
        } catch (_) {}
    }

    function isFabVisible() {
        return gmGet(FAB_KEY, true) !== false;
    }
    function isMasterLocked() {
        return !!gmGet(MASTER_LOCK_KEY, false);
    }
    function isMasterHidden() {
        return !!gmGet(MASTER_HIDE_KEY, false);
    }

    function loadMasterPos() {
        const raw = gmGet(MASTER_POS_KEY, null);
        if (!raw) return null;
        try {
            const p = typeof raw === "string" ? JSON.parse(raw) : raw;
            if (p && typeof p.left === "number" && typeof p.top === "number") return p;
        } catch (_) {}
        return null;
    }
    function saveMasterPos(left, top) {
        gmSet(MASTER_POS_KEY, { left: Math.round(left), top: Math.round(top) });
    }

    function applyMasterPosition(el) {
        if (!el) return;
        const pos = loadMasterPos();
        if (pos) {
            const maxL = Math.max(0, (window.innerWidth || 360) - 54);
            const maxT = Math.max(0, (window.innerHeight || 640) - 54);
            const left = Math.min(maxL, Math.max(0, pos.left));
            const top = Math.min(maxT, Math.max(0, pos.top));
            el.style.setProperty("left", left + "px", "important");
            el.style.setProperty("top", top + "px", "important");
            el.style.setProperty("right", "auto", "important");
            el.style.setProperty("bottom", "auto", "important");
        } else {
            el.style.removeProperty("left");
            el.style.removeProperty("top");
            el.style.setProperty("right", "16px", "important");
            el.style.setProperty("bottom", "92px", "important");
        }
    }

    function syncMasterFab(on) {
        const el = document.getElementById("upmd-fab");
        if (!el) return;
        const locked = isMasterLocked();
        el.textContent = on ? "⚡" : "🚫";
        const tip = [];
        tip.push(on ? upmdT("tip.clickOff") : upmdT("tip.clickOn"));
        tip.push(locked ? upmdT("tip.locked") : upmdT("tip.unlocked"));
        tip.push(upmdT("tip.longPress"));
        el.title = tip.join(" · ");
        el.setAttribute("aria-label", el.title);
        el.setAttribute("aria-pressed", on ? "true" : "false");
        el.classList.toggle("upmd-locked", locked);
    }

    function setFabVisible(on) {
        gmSet(FAB_KEY, !!on);
        applyFabVisibility(!!on);
        try { rebuildMenu(); } catch (_) {}
        if (on) {
            try { injectAll(); } catch (_) {}
        }
    }

    function setMasterLocked(locked) {
        gmSet(MASTER_LOCK_KEY, !!locked);
        const el = document.getElementById("upmd-fab");
        if (el) el.classList.toggle("upmd-locked", !!locked);
        syncMasterFab(isFabVisible());
        try { rebuildMenu(); } catch (_) {}
    }

    function setMasterHidden(hidden) {
        gmSet(MASTER_HIDE_KEY, !!hidden);
        try {
            if (hidden) document.body.classList.add("upmd-master-hidden");
            else document.body.classList.remove("upmd-master-hidden");
        } catch (_) {}
        try { rebuildMenu(); } catch (_) {}
    }

    function applyFabVisibility(forced) {
        const on = (typeof forced === "boolean") ? forced : isFabVisible();
        try {
            if (on) document.body.classList.remove("upmd-fab-off");
            else document.body.classList.add("upmd-fab-off");
        } catch (_) {}
        document.querySelectorAll(".upmd-inline-btn").forEach(btn => {
            try { btn.style.removeProperty("display"); } catch (_) {}
        });
        // 总开关自身显隐
        try {
            if (isMasterHidden()) document.body.classList.add("upmd-master-hidden");
            else document.body.classList.remove("upmd-master-hidden");
        } catch (_) {}
        syncMasterFab(on);
    }

    let fab = document.getElementById("upmd-fab");
    if (!fab) {
        fab = document.createElement("button");
        fab.type = "button";
        fab.id = "upmd-fab";
        fab.textContent = "⚡";
        document.body.appendChild(fab);
    }
    applyMasterPosition(fab);

    // —— 拖动 / 点击区分 ——
    let dragState = null; // { pointerId, startX, startY, origLeft, origTop, moved }
    let suppressClick = false;
    let longPressTimer = null;

    function getFabRect() {
        const r = fab.getBoundingClientRect();
        return { left: r.left, top: r.top, width: r.width, height: r.height };
    }

    function onPointerDown(e) {
        try { e.stopPropagation(); } catch (_) {}
        // 仅主键 / 单指
        if (e.type === "mousedown" && e.button !== 0) return;
        const locked = isMasterLocked();
        const rect = getFabRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        dragState = {
            startX: clientX,
            startY: clientY,
            origLeft: rect.left,
            origTop: rect.top,
            moved: false,
            locked
        };
        suppressClick = false;
        // 长按切换锁定（约 650ms，且未拖动）
        clearTimeout(longPressTimer);
        longPressTimer = setTimeout(() => {
            if (!dragState || dragState.moved) return;
            const next = !isMasterLocked();
            setMasterLocked(next);
            showToast(next ? upmdT("toast.locked") : upmdT("toast.unlocked"), 2200);
            suppressClick = true;
            dragState = null;
            fab.classList.remove("upmd-dragging");
        }, 650);
        if (!locked) {
            fab.classList.add("upmd-dragging");
        }
    }

    function onPointerMove(e) {
        if (!dragState) return;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        const dx = clientX - dragState.startX;
        const dy = clientY - dragState.startY;
        if (!dragState.moved && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
            dragState.moved = true;
            clearTimeout(longPressTimer);
            if (dragState.locked) {
                // 锁定时不允许移动
                return;
            }
        }
        if (dragState.locked || !dragState.moved) return;
        try { e.preventDefault(); } catch (_) {}
        const maxL = Math.max(0, (window.innerWidth || 360) - 54);
        const maxT = Math.max(0, (window.innerHeight || 640) - 54);
        let left = dragState.origLeft + dx;
        let top = dragState.origTop + dy;
        left = Math.min(maxL, Math.max(0, left));
        top = Math.min(maxT, Math.max(0, top));
        fab.style.setProperty("left", left + "px", "important");
        fab.style.setProperty("top", top + "px", "important");
        fab.style.setProperty("right", "auto", "important");
        fab.style.setProperty("bottom", "auto", "important");
    }

    function onPointerUp(e) {
        clearTimeout(longPressTimer);
        if (!dragState) return;
        const moved = dragState.moved && !dragState.locked;
        if (moved) {
            const r = getFabRect();
            saveMasterPos(r.left, r.top);
            suppressClick = true;
            showToast("已保存总开关位置", 1500);
        }
        fab.classList.remove("upmd-dragging");
        dragState = null;
        // 非拖动的轻点：切换内联悬浮
        if (!moved && !suppressClick) {
            const next = !isFabVisible();
            setFabVisible(next);
            showToast(next ? upmdT("toast.fabOn") : upmdT("toast.fabOffRecover"), 2800);
        }
        suppressClick = false;
    }

    fab.addEventListener("mousedown", onPointerDown, true);
    fab.addEventListener("touchstart", onPointerDown, { capture: true, passive: true });
    window.addEventListener("mousemove", onPointerMove, true);
    window.addEventListener("touchmove", onPointerMove, { capture: true, passive: false });
    window.addEventListener("mouseup", onPointerUp, true);
    window.addEventListener("touchend", onPointerUp, true);
    // 阻止 click 冒泡到页面（真正逻辑在 pointerup）
    fab.addEventListener("click", (e) => {
        try { e.preventDefault(); e.stopPropagation(); } catch (_) {}
    }, true);

    window.addEventListener("resize", () => {
        try { applyMasterPosition(fab); } catch (_) {}
    });

    applyFabVisibility();
    // 函数已就绪，刷新菜单文案
    rebuildMenu();

    // 油猴插件面板
    try {
        if (typeof GM_registerMenuCommand === "function") {
        }
    } catch (_) {}

    function showToast(msg, ms = 3000) {
        toast.textContent = upmdMsg(msg);
        toast.classList.add("show");
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => toast.classList.remove("show"), ms);
    }

    let currentPostEl = null;
    let currentData = null;

    let menuOpenedAt = 0;
    function openMenuNear(el) {
        const r = el.getBoundingClientRect();
        const menuW = 250;
        const menuH = 320;
        let left = Math.max(8, Math.min(r.left, window.innerWidth - menuW - 8));
        let top = r.bottom + 6;
        if (top + menuH > window.innerHeight - 8) {
            top = Math.max(8, r.top - menuH - 6);
        }
        menu.style.left = left + "px";
        menu.style.top = top + "px";
        menu.classList.add("show");
        menuOpenedAt = Date.now();
    }

    function makeInlineBtn(postEl) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "upmd-inline-btn";
        btn.title = upmdT("btn.inline");
        btn.textContent = "⬇";

        const open = (e) => {
            if (e) {
                try { e.preventDefault(); } catch (_) {}
                try { e.stopPropagation(); } catch (_) {}
            }
            currentPostEl = postEl;
            currentData = null;
            openMenuNear(btn);
        };

        // 仅 stopPropagation，不要在 touchstart 上 preventDefault（否则手机不会触发 click）
        const stopBubble = (e) => { try { e.stopPropagation(); } catch (_) {} };
        ["mousedown", "pointerdown", "touchstart"].forEach(type => {
            btn.addEventListener(type, stopBubble, true);
        });

        btn.addEventListener("click", open, true);

        // 手机：用 touchend 打开（并 preventDefault 避免随后的合成 click 进链接 / 立刻关菜单）
        let touchMoved = false;
        btn.addEventListener("touchstart", () => { touchMoved = false; }, true);
        btn.addEventListener("touchmove", () => { touchMoved = true; }, true);
        btn.addEventListener("touchend", (e) => {
            if (touchMoved) return;
            open(e);
        }, true);

        return btn;
    }

    // 独立 FAB 已移除；菜单通过帖子旁内联按钮或快捷键打开

    function findBestPost() {
        if (platform === "x") {
            const list = [...document.querySelectorAll('article[data-testid="tweet"], article, div[data-testid="cellInnerDiv"]')];
            // prefer one near viewport center
            const cy = window.innerHeight / 2;
            let best = null, bestDist = 1e9;
            for (const el of list) {
                const r = el.getBoundingClientRect();
                if (r.height < 40 || r.bottom < 0 || r.top > window.innerHeight) continue;
                const dist = Math.abs((r.top + r.bottom) / 2 - cy);
                if (dist < bestDist) { bestDist = dist; best = el; }
            }
            return best || list[0] || null;
        }
        if (platform === "threads") {
            const list = [...document.querySelectorAll('[data-pressable-container="true"], div[role="article"], div[class*="x1a2a7pz"]')];
            const cy = window.innerHeight / 2;
            let best = null, bestDist = 1e9;
            for (const el of list) {
                const r = el.getBoundingClientRect();
                if (r.height < 60 || r.width < 150) continue;
                if (r.bottom < 0 || r.top > window.innerHeight) continue;
                const dist = Math.abs((r.top + r.bottom) / 2 - cy);
                if (dist < bestDist) { bestDist = dist; best = el; }
            }
            return best || list[0] || null;
        }
        if (platform === "reddit") {
            return document.querySelector("shreddit-post") ||
                document.querySelector('[data-testid="post-container"]') ||
                document.querySelector("article");
        }
        if (platform === "instagram") {
            return document.querySelector('article') ||
                document.querySelector('main') ||
                document.querySelector('[role="dialog"]') ||
                document.body;
        }
        if (platform === "facebook") {
            const list = [...document.querySelectorAll('div[role="article"], div[data-pagelet*="FeedUnit"], div[data-ad-preview="message"]')];
            const cy = window.innerHeight / 2;
            let best = null, bestDist = 1e9;
            for (const el of list) {
                const r = el.getBoundingClientRect();
                if (r.height < 80 || r.bottom < 0 || r.top > window.innerHeight) continue;
                const dist = Math.abs((r.top + r.bottom) / 2 - cy);
                if (dist < bestDist) { bestDist = dist; best = el; }
            }
            return best || list[0] || document.querySelector('[role="main"]') || document.body;
        }
        if (platform === "pinterest") {
            return document.querySelector('[data-test-id="pin"]') ||
                document.querySelector('[data-test-id="pin-closeup-image"]') ||
                document.querySelector('div[data-test-id="closeup-body"]') ||
                document.querySelector('main') ||
                document.body;
        }
        if (platform === "dailymotion") {
            return document.querySelector('main') ||
                document.querySelector('#player-wrapper') ||
                document.querySelector('article') ||
                document.body;
        }
        if (platform === "tiktok") {
            return document.querySelector('article') ||
                document.querySelector('[data-e2e="browse-video"]') ||
                document.querySelector('[class*="VideoPlayer"]') ||
                document.querySelector('main') ||
                document.body;
        }
        if (platform === "telegram") {
            return document.querySelector('.tgme_page') ||
                document.querySelector('.tgme_widget_message') ||
                document.querySelector('main') ||
                document.body;
        }
        if (platform === "weibo") {
            return document.querySelector('.Feed_body') ||
                document.querySelector('[class*="Feed_body"]') ||
                document.querySelector('.woo-panel-main') ||
                document.querySelector('article') ||
                document.querySelector('.main-page') ||
                document.body;
        }
        if (platform === "xiaohongshu") {
            return document.querySelector('#detail-desc') ||
                document.querySelector('.note-container') ||
                document.querySelector('[class*="note-detail"]') ||
                document.querySelector('article') ||
                document.querySelector('main') ||
                document.body;
        }
        if (platform === "csdn") {
            return document.querySelector('#content_views') ||
                document.querySelector('.blog-content-box') ||
                document.querySelector('article') ||
                document.querySelector('main') ||
                document.body;
        }
        if (platform === "zhihu") {
            return document.querySelector('.Post-RichTextContainer') ||
                document.querySelector('.RichContent') ||
                document.querySelector('.QuestionAnswer-content') ||
                document.querySelector('article') ||
                document.querySelector('main') ||
                document.body;
        }
        return null;
    }

    // ---------- inject inline ----------
    function injectX() {
        const nodes = document.querySelectorAll('article[data-testid="tweet"], article');
        nodes.forEach(article => {
            if (article.querySelector(".upmd-inline-btn")) return;
            if (article.getBoundingClientRect().height < 30) return;
            const userName = article.querySelector('[data-testid="User-Name"]');
            const btn = makeInlineBtn(article);
            if (userName && userName.parentElement) {
                userName.parentElement.insertBefore(btn, userName);
            } else {
                // absolute corner
                article.style.position = article.style.position || "relative";
                btn.style.position = "absolute";
                btn.style.top = "8px";
                btn.style.right = "8px";
                btn.style.left = "auto";
                btn.style.zIndex = "50";
                article.appendChild(btn);
            }
        });
        // mobile sometimes nests without article testid
        document.querySelectorAll('div[data-testid="cellInnerDiv"]').forEach(cell => {
            if (cell.querySelector(".upmd-inline-btn")) return;
            const tweet = cell.querySelector('[data-testid="tweetText"]');
            if (!tweet) return;
            const hostEl = cell;
            if (hostEl.getBoundingClientRect().height < 40) return;
            const btn = makeInlineBtn(hostEl);
            hostEl.style.position = hostEl.style.position || "relative";
            btn.style.position = "absolute";
            btn.style.top = "6px";
            btn.style.right = "6px";
            btn.style.left = "auto";
            btn.style.zIndex = "50";
            hostEl.appendChild(btn);
        });
    }

    function injectThreads() {
        // Broad set — Threads class names change often
        const candidates = new Set();
        document.querySelectorAll('[data-pressable-container="true"], div[role="article"]').forEach(n => candidates.add(n));
        // any block that has a /@ profile link and substantial height
        document.querySelectorAll('a[href*="/@"]').forEach(a => {
            let p = a.parentElement;
            for (let i = 0; i < 8 && p; i++) {
                const r = p.getBoundingClientRect();
                if (r.height > 100 && r.width > 200) {
                    candidates.add(p);
                    break;
                }
                p = p.parentElement;
            }
        });
        candidates.forEach(card => {
            if (card.querySelector(".upmd-inline-btn")) return;
            const r = card.getBoundingClientRect();
            if (r.height < 80 || r.width < 150) return;
            const btn = makeInlineBtn(card);
            const userLink = card.querySelector('a[href*="/@"]');
            if (userLink && userLink.parentElement) {
                userLink.parentElement.insertBefore(btn, userLink);
            } else {
                card.style.position = card.style.position || "relative";
                btn.style.position = "absolute";
                btn.style.top = "8px";
                btn.style.left = "8px";
                btn.style.zIndex = "50";
                card.appendChild(btn);
            }
        });
    }

    function injectReddit() {
        document.querySelectorAll("shreddit-post").forEach(post => {
            if (post.querySelector(".upmd-inline-btn")) return;
            const btn = makeInlineBtn(post);
            post.style.position = post.style.position || "relative";
            btn.style.position = "absolute";
            btn.style.top = "10px";
            btn.style.left = "8px";
            btn.style.zIndex = "30";
            post.appendChild(btn);
        });
        document.querySelectorAll('[data-testid="post-container"], article').forEach(post => {
            if (post.querySelector(".upmd-inline-btn")) return;
            if (post.closest("shreddit-post")) return;
            if (post.getBoundingClientRect().height < 60) return;
            const btn = makeInlineBtn(post);
            post.style.position = post.style.position || "relative";
            btn.style.position = "absolute";
            btn.style.top = "8px";
            btn.style.left = "8px";
            btn.style.zIndex = "30";
            post.appendChild(btn);
        });
    }

    // Instagram: inject next to author avatar / header as posts scroll
    function injectInstagram() {
        const cards = new Set();

        // Feed posts & profile grid open often use <article>
        document.querySelectorAll("article").forEach(a => cards.add(a));

        // Modal / reel / single post dialog
        document.querySelectorAll('[role="dialog"]').forEach(dlg => {
            const art = dlg.querySelector("article");
            if (art) cards.add(art);
            else cards.add(dlg);
        });

        // Section-based feed items (IG sometimes skips article)
        document.querySelectorAll('main[role="main"] section').forEach(sec => {
            const r = sec.getBoundingClientRect();
            if (r.height > 180 && r.width > 200) cards.add(sec);
        });

        cards.forEach(card => {
            if (!card || card.querySelector(".upmd-inline-btn")) return;
            const r = card.getBoundingClientRect();
            // skip tiny stubs
            if (r.height < 60 && card.tagName !== "ARTICLE") return;

            const btn = makeInlineBtn(card);

            // Prefer header row / avatar area
            // 1) header with profile link
            let header =
                card.querySelector("header") ||
                card.querySelector('div[class] > a[href^="/"][role="link"]') &&
                    card.querySelector('div[class] > a[href^="/"][role="link"]').closest("div");

            // 2) first profile avatar image near top of card
            let avatarImg = null;
            card.querySelectorAll('img').forEach(img => {
                if (avatarImg) return;
                const src = img.src || "";
                const alt = (img.alt || "").toLowerCase();
                const br = img.getBoundingClientRect();
                // profile pics are small circular; skip large post media
                if (br.width > 20 && br.width < 90 && br.height < 90) {
                    if (/profile|user|avatar/i.test(alt) || /s150x150|s320x320|s40x40|s60x60|s80x80/i.test(src) || br.top < r.top + 120) {
                        avatarImg = img;
                    }
                }
            });

            // 3) username link in header area
            let userLink = null;
            card.querySelectorAll('a[href^="/"]').forEach(a => {
                if (userLink) return;
                const href = (a.getAttribute("href") || "").split("?")[0];
                if (!/^\/[A-Za-z0-9._]+\/?$/.test(href)) return;
                const name = href.replace(/\//g, "");
                if (["p", "reel", "reels", "stories", "explore", "accounts", "direct", "stories"].includes(name)) return;
                // prefer links near top
                const ar = a.getBoundingClientRect();
                if (ar.top >= r.top - 10 && ar.top < r.top + 140) userLink = a;
            });

            let placed = false;

            if (userLink && userLink.parentElement) {
                try {
                    userLink.parentElement.insertBefore(btn, userLink);
                    btn.style.marginRight = "8px";
                    placed = true;
                } catch (_) {}
            }

            if (!placed && avatarImg) {
                const wrap = avatarImg.closest("a") || avatarImg.parentElement;
                if (wrap && wrap.parentElement) {
                    try {
                        wrap.parentElement.insertBefore(btn, wrap);
                        btn.style.marginRight = "8px";
                        placed = true;
                    } catch (_) {}
                }
            }

            if (!placed && header) {
                try {
                    header.insertBefore(btn, header.firstChild);
                    btn.style.margin = "0 8px 0 0";
                    placed = true;
                } catch (_) {}
            }

            if (!placed) {
                // absolute top-left on card
                const host = card;
                try {
                    const cs = getComputedStyle(host);
                    if (cs.position === "static") host.style.position = "relative";
                } catch (_) {
                    host.style.position = "relative";
                }
                btn.style.position = "absolute";
                btn.style.top = "12px";
                btn.style.left = "12px";
                btn.style.right = "auto";
                btn.style.zIndex = "50";
                try { host.appendChild(btn); } catch (_) {}
            }
        });
    }

    // Facebook: desktop + mobile (m/touch/mbasic/responsive www)
    function injectFacebook() {
        const isMobileHost = /^(m|touch|mbasic)\.facebook\.com$/i.test(location.hostname.replace(/^www\./, ""));
        const isNarrow = window.innerWidth < 720;
        const mobile = isMobileHost || isNarrow;
        const cards = new Set();

        function addCard(n) {
            if (!n || n === document.body || n === document.documentElement) return;
            if (n.querySelector && n.querySelector(".upmd-inline-btn")) return;
            let r;
            try { r = n.getBoundingClientRect(); } catch (_) { return; }
            const minH = mobile ? 70 : 90;
            const minW = mobile ? 140 : 200;
            if (r.height < minH || r.width < minW) return;
            // skip ultra-tall page shells
            if (r.height > window.innerHeight * 4) return;
            cards.add(n);
        }

        // Desktop-ish
        document.querySelectorAll('[role="article"]').forEach(addCard);
        document.querySelectorAll('[data-pagelet*="FeedUnit"], [data-pagelet*="Feed"]').forEach(addCard);
        document.querySelectorAll('[aria-posinset]').forEach(addCard);
        document.querySelectorAll('[role="feed"] > div').forEach(div => {
            const art = div.querySelector('[role="article"]');
            addCard(art || div);
        });
        document.querySelectorAll('[role="dialog"]').forEach(dlg => {
            const art = dlg.querySelector('[role="article"]');
            if (art) addCard(art);
            else addCard(dlg);
        });

        // Mobile / m.facebook / mbasic markers
        document.querySelectorAll("article").forEach(addCard);
        document.querySelectorAll("[data-ft]").forEach(n => {
            // data-ft often on story root on m.facebook
            if (n.querySelector && (n.querySelector("img") || n.querySelector("video"))) addCard(n);
        });
        document.querySelectorAll(
            '#m_news_feed_stream > div, #root [data-tracking-duration-id], section > article, div[id^="u_0_"] > div'
        ).forEach(addCard);
        // story containers with action bar text
        document.querySelectorAll("div, section, article").forEach(n => {
            if (cards.has(n)) return;
            const t = (n.innerText || "").slice(0, 200);
            if (!t) return;
            if (!/(赞|Like|讚|Comment|评论|留言|Share|分享)/.test(t)) return;
            if (!n.querySelector("img, image, video")) return;
            const r = n.getBoundingClientRect();
            if (r.height < (mobile ? 100 : 140) || r.height > 2500) return;
            if (r.width < (mobile ? 140 : 200)) return;
            // prefer mid-level nodes: not whole feed
            if (n.querySelectorAll('[role="article"], article, [data-ft]').length > 3) return;
            addCard(n);
        });

        // Walk up from avatars (img + svg image)
        document.querySelectorAll(
            'a img, a image, svg image, img[src*="scontent"], img[src*="fbcdn"]'
        ).forEach(img => {
            let br;
            try { br = img.getBoundingClientRect(); } catch (_) { return; }
            // mobile avatars often 36–48px
            if (br.width < 18 || br.width > 96 || br.height > 96) return;
            if (br.bottom < -80 || br.top > window.innerHeight + 80) return;
            let p = img.parentElement;
            for (let i = 0; i < 16 && p; i++) {
                const pr = p.getBoundingClientRect();
                if (pr.height > (mobile ? 100 : 160) && pr.width > (mobile ? 140 : 260) &&
                    pr.height < window.innerHeight * 3.5) {
                    addCard(p);
                    break;
                }
                p = p.parentElement;
            }
        });

        cards.forEach(card => {
            if (!card || card.querySelector(".upmd-inline-btn")) return;
            const r = card.getBoundingClientRect();
            if (r.height < (mobile ? 70 : 90)) return;

            const btn = makeInlineBtn(card);
            btn.setAttribute("data-upmd-fb", mobile ? "m" : "d");
            btn.title = upmdT("btn.inline");
            if (mobile) {
                btn.style.width = "28px";
                btn.style.height = "28px";
                btn.style.minWidth = "28px";
                btn.style.fontSize = "13px";
            }

            // 必须挂在卡片上且不在任何 <a> 内，否则点按钮会进主页
            try {
                const cs = getComputedStyle(card);
                if (!cs.position || cs.position === "static") card.style.position = "relative";
            } catch (_) {
                card.style.position = "relative";
            }

            const timeRe = /(\d+\s*(小时|小時|分钟|分鐘|天|周|週|秒|h|m|d|hr|min|sec|hour|day|week)|昨天|剛剛|刚刚|Just now|ago)/i;
            let timeEl = null;
            card.querySelectorAll("a, span, abbr, time").forEach(el => {
                if (timeEl) return;
                const t = (el.getAttribute("aria-label") || el.getAttribute("title") || textOf(el) || "").trim();
                if (!t || t.length > 48) return;
                if (!timeRe.test(t) && el.tagName !== "TIME" && !el.getAttribute("data-utime")) return;
                const br = el.getBoundingClientRect();
                if (br.top < r.top - 5 || br.top > r.top + 130 || br.width < 1) return;
                timeEl = el;
            });

            btn.style.position = "absolute";
            btn.style.zIndex = "2147483000";
            btn.style.margin = "0";
            btn.style.pointerEvents = "auto";

            if (timeEl) {
                const tr = timeEl.getBoundingClientRect();
                const top = Math.max(0, tr.top - r.top + (tr.height - (mobile ? 28 : 28)) / 2);
                const left = Math.max(0, tr.right - r.left + 6);
                btn.style.top = top + "px";
                btn.style.left = left + "px";
                btn.style.right = "auto";
            } else {
                // 时间行大概高度，避开右上角 ⋯
                btn.style.top = mobile ? "34px" : "38px";
                btn.style.right = mobile ? "48px" : "52px";
                btn.style.left = "auto";
            }

            try { card.appendChild(btn); } catch (_) {}
        });
    }

    // Generic floating corner buttons for Pinterest / Dailymotion

    /** 给卡片右上角挂导出按钮（与 X/Threads 一致） */
    function pinInlineBtn(card, preferLeft) {
        if (!card || card.querySelector(".upmd-inline-btn")) return;
        const r = card.getBoundingClientRect();
        if (r.height < 60) return;
        const btn = makeInlineBtn(card);
        try {
            const cs = window.getComputedStyle(card);
            if (cs.position === "static") card.style.position = "relative";
        } catch (_) {
            card.style.position = card.style.position || "relative";
        }
        btn.style.position = "absolute";
        btn.style.top = "8px";
        btn.style.zIndex = "50";
        if (preferLeft) {
            btn.style.left = "8px";
            btn.style.right = "auto";
        } else {
            btn.style.right = "8px";
            btn.style.left = "auto";
        }
        try { card.appendChild(btn); } catch (_) {}
    }

    function injectWeibo() {
        const sels = [
            '[class*="Feed_main"]',
            '[class*="Feed_body"]',
            '.woo-panel-main',
            'article',
            '[class*="card-wrap"]',
            '[class*="card-list"] > div',
            '.WB_cardwrap',
            '.WB_feed_detail',
            '[node-type="feed_list_item"]',
            '.vue-recycle-scroller__item-view > div'
        ];
        const seen = new Set();
        sels.forEach(sel => {
            document.querySelectorAll(sel).forEach(n => {
                if (seen.has(n)) return;
                const r = n.getBoundingClientRect();
                if (r.height < 100 || r.width < 180) return;
                // 需像一条微博：有图或有文字块
                if (!n.querySelector("img, video, [class*='wbtext'], [class*='detail'], [node-type='feed_list_content']") &&
                    textOf(n).length < 20) return;
                seen.add(n);
                pinInlineBtn(n, false);
            });
        });
        // 详情页单条
        const detail = document.querySelector('[class*="Detail_box"], [class*="detail_feed"], .main-page');
        if (detail && !detail.querySelector(".upmd-inline-btn")) pinInlineBtn(detail, false);
    }

    function injectXiaohongshu() {
        const sels = [
            '.note-item',
            '[class*="note-item"]',
            '[class*="NoteItem"]',
            '.feeds-container section',
            '[class*="note-container"]',
            '[class*="note-detail"]',
            '#detail-desc',
            'section.note',
            'a.cover[href*="/explore/"]',
            '[data-v-] section'
        ];
        const seen = new Set();
        function addCard(n) {
            if (!n || seen.has(n)) return;
            let card = n;
            // 从封面 a 往上找到卡片
            if (n.tagName === "A") {
                for (let i = 0; i < 6 && card; i++) {
                    const r = card.getBoundingClientRect();
                    if (r.height > 120 && r.width > 100) break;
                    card = card.parentElement;
                }
            }
            if (!card) return;
            const r = card.getBoundingClientRect();
            if (r.height < 100 || r.width < 100) return;
            seen.add(card);
            pinInlineBtn(card, false);
        }
        sels.forEach(sel => {
            try { document.querySelectorAll(sel).forEach(addCard); } catch (_) {}
        });
        // 详情页
        const detail = document.querySelector('.note-container, [class*="note-detail"], #noteContainer, main');
        if (detail && detail.getBoundingClientRect().height > 200) pinInlineBtn(detail, false);
    }

    function injectCsdn() {
        // 列表文章卡
        const listSels = [
            '.article-item-box',
            '.blog-list-box article',
            '.list-item',
            '.community-item',
            '.feedlist_item',
            '#feedlist_id li',
            '.blog-unit',
            'article.clearfix'
        ];
        listSels.forEach(sel => {
            document.querySelectorAll(sel).forEach(n => {
                const r = n.getBoundingClientRect();
                if (r.height < 60 || r.width < 150) return;
                pinInlineBtn(n, false);
            });
        });
        // 正文页：标题旁 / 正文容器
        const title = document.querySelector("h1.title-article, #articleContentId, h1");
        if (title && title.parentElement && !title.parentElement.querySelector(".upmd-inline-btn")) {
            const btn = makeInlineBtn(document.querySelector("#content_views, .blog-content-box, article") || document.body);
            try {
                title.parentElement.insertBefore(btn, title);
            } catch (_) {
                pinInlineBtn(document.querySelector(".blog-content-box") || document.body, false);
            }
        } else {
            const body = document.querySelector("#content_views, .blog-content-box, article");
            if (body) pinInlineBtn(body, false);
        }
    }

    function injectZhihu() {
        const sels = [
            '.List-item',
            '.Card.TopstoryItem',
            '.TopstoryItem',
            '.ContentItem',
            '.AnswerItem',
            '.ArticleItem',
            '.Post-content',
            '.QuestionAnswer-content',
            '.RichContent',
            'div[itemprop="articleBody"]',
            '.Post-RichTextContainer'
        ];
        const seen = new Set();
        sels.forEach(sel => {
            document.querySelectorAll(sel).forEach(n => {
                if (seen.has(n)) return;
                // 避免给内部 RichContent 再挂一遍：优先外层 List-item / ContentItem
                if (n.classList.contains("RichContent") && n.closest(".ContentItem, .List-item, .TopstoryItem, .AnswerItem")) {
                    return;
                }
                const r = n.getBoundingClientRect();
                if (r.height < 80 || r.width < 180) return;
                if (!n.querySelector("img, .RichText, .RichContent, .ContentItem-title, h2, h1") && textOf(n).length < 30) return;
                seen.add(n);
                pinInlineBtn(n, false);
            });
        });
        // 专栏正文页
        const post = document.querySelector('.Post-Main, .Post-content, article');
        if (post && post.getBoundingClientRect().height > 150) pinInlineBtn(post, false);
    }

    function injectSimple(kind) {
        const roots = [];
        if (kind === "pinterest") {
            document.querySelectorAll('[data-test-id="pin"], [data-test-id="closeup-body"], main, [data-test-id="pin-closeup-image"]').forEach(n => roots.push(n));
        } else if (kind === "dailymotion") {
            document.querySelectorAll('main, #player-wrapper, article, body').forEach(n => roots.push(n));
        }
        // always ensure FAB exists (already global); add one absolute btn on first large container
        const host = roots.find(r => r && r.getBoundingClientRect && r.getBoundingClientRect().height > 120) || document.body;
        if (host.querySelector && host.querySelector(".upmd-inline-btn")) return;
        if (host === document.body && document.querySelector(".upmd-inline-btn.upmd-simple")) return;
        const btn = makeInlineBtn(host === document.body ? (findBestPost() || document.body) : host);
        btn.classList.add("upmd-simple");
        if (host === document.body || host.tagName === "BODY") {
            // rely on FAB only
            return;
        }
        host.style.position = host.style.position || "relative";
        btn.style.position = "absolute";
        btn.style.top = "10px";
        btn.style.right = "10px";
        btn.style.left = "auto";
        btn.style.zIndex = "50";
        try { host.appendChild(btn); } catch (_) {}
    }

    function injectAll() {
        // 关闭悬浮时不再注入，并确保已有按钮保持隐藏
        if (!isFabVisible()) {
            try { document.body.classList.add("upmd-fab-off"); } catch (_) {}
            return;
        }
        try {
            if (platform === "x") injectX();
            else if (platform === "threads") injectThreads();
            else if (platform === "reddit") injectReddit();
            else if (platform === "instagram") injectInstagram();
            else if (platform === "facebook") injectFacebook();
            else if (platform === "pinterest") injectSimple("pinterest");
            else if (platform === "dailymotion") injectSimple("dailymotion");
            else if (platform === "tiktok") injectSimple("tiktok");
            else if (platform === "telegram") injectSimple("telegram");
            else if (platform === "weibo") injectWeibo();
            else if (platform === "xiaohongshu") injectXiaohongshu();
            else if (platform === "csdn") injectCsdn();
            else if (platform === "zhihu") injectZhihu();
        } catch (e) {
            console.warn("[UPMD] inject", e);
        }
    }

    const obs = new MutationObserver(() => {
        clearTimeout(injectAll._t);
        injectAll._t = setTimeout(injectAll, platform === "facebook" ? 250 : 400);
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    injectAll();
    setTimeout(injectAll, 800);
    setTimeout(injectAll, 2000);
    setTimeout(injectAll, 4000);
    // 兜底轮询：新内容已由上面的 MutationObserver 兜住，这里只防漏，
    // 从 1.5~2.5 秒放到 8 秒，并且在页签隐藏时直接跳过，避免后台空转扫 DOM
    setInterval(() => { if (document.hidden) return; injectAll(); }, 8000);

    document.addEventListener("click", () => {
        // 刚打开时忽略（避免同一手势里 touchend 开菜单、随后 click 又关掉）
        if (Date.now() - menuOpenedAt < 500) return;
        menu.classList.remove("show");
    });
    document.addEventListener("touchend", () => {
        if (Date.now() - menuOpenedAt < 500) return;
        // 点空白处关闭；不在 capture，让按钮自己的 touchend 先跑完
    }, false);
    menu.addEventListener("click", (e) => e.stopPropagation());
    menu.addEventListener("touchend", (e) => e.stopPropagation());

    function isHomeLikeUrl(u) {
        if (!u) return true;
        try {
            const x = new URL(u, location.href);
            let p = x.pathname.replace(/\/+$/, "") || "/";
            if (p === "/" || p === "") return true;
            // bare site roots / feeds without post id
            if (/^\/(home|feed|watch|reels|explore|friends|notifications|marketplace|gaming)?$/i.test(p)) return true;
            if (/instagram\.com$/i.test(x.hostname) && /^\/([A-Za-z0-9._]+)\/?$/.test(p) && !/\/(p|reel|reels|tv)\//i.test(p)) {
                // profile root only — not a post
                return true;
            }
            if (/facebook\.com$/i.test(x.hostname) && /^\/(watch|reel|reels)?$/i.test(p)) return true;
            return false;
        } catch {
            return true;
        }
    }

    function pickPermalinkFromEl(root) {
        if (!root || !root.querySelectorAll) return "";
        const tryHref = (href, keepQuery) => {
            if (!href) return "";
            if (!keepQuery) href = href.split("?")[0].split("#")[0];
            else href = href.split("#")[0];
            if (!href || href === "#" || href.startsWith("javascript:")) return "";
            const full = absUrl(href);
            if (isHomeLikeUrl(full.split("?")[0])) return "";
            return full;
        };

        // canonical / og:url inside scoped root first when available
        const metaUrl = () => {
            const og = document.querySelector('meta[property="og:url"]');
            if (og && og.content) {
                const u = tryHref(og.content);
                if (u && !isHomeLikeUrl(u)) return u;
            }
            const can = document.querySelector('link[rel="canonical"]');
            if (can && can.href) {
                const u = tryHref(can.href);
                if (u && !isHomeLikeUrl(u)) return u;
            }
            return "";
        };

        if (platform === "x") {
            for (const a of root.querySelectorAll('a[href*="/status/"]')) {
                const u = tryHref(a.getAttribute("href"));
                if (u && /\/status\/\d+/.test(u)) return u;
            }
            // time element often wraps status link
            const timeA = root.querySelector('time') && root.querySelector('time').closest("a");
            if (timeA) {
                const u = tryHref(timeA.getAttribute("href"));
                if (u && /\/status\/\d+/.test(u)) return u;
            }
        }
        if (platform === "threads") {
            for (const a of root.querySelectorAll('a[href*="/post/"], a[href*="/t/"], a[href*="/@"]')) {
                const href = a.getAttribute("href") || "";
                if (/\/(post|t)\//.test(href)) {
                    const u = tryHref(href);
                    if (u) return u;
                }
            }
            // Threads short path: /@user/post/xxx
            for (const a of root.querySelectorAll("a[href]")) {
                const href = a.getAttribute("href") || "";
                const m = href.match(/\/@[^/]+\/(post|t)\/([A-Za-z0-9_-]+)/);
                if (m) {
                    const u = tryHref(href);
                    if (u) return u;
                }
            }
        }
        if (platform === "reddit") {
            if (root.tagName === "SHREDDIT-POST" && root.getAttribute("permalink")) {
                const u = tryHref(root.getAttribute("permalink"));
                if (u) return u;
            }
            for (const a of root.querySelectorAll('a[href*="/comments/"]')) {
                const u = tryHref(a.getAttribute("href"));
                if (u && /\/comments\//.test(u)) return u;
            }
            // data-permalink attributes
            const dp = root.getAttribute && (root.getAttribute("data-permalink") || root.getAttribute("permalink"));
            if (dp) {
                const u = tryHref(dp);
                if (u) return u;
            }
        }
        if (platform === "instagram") {
            for (const a of root.querySelectorAll('a[href*="/p/"], a[href*="/reel/"], a[href*="/reels/"], a[href*="/tv/"]')) {
                const u = tryHref(a.getAttribute("href"));
                if (u && /\/(p|reel|reels|tv)\//.test(u)) return u;
            }
            // share / embed links sometimes hold shortcode
            for (const a of root.querySelectorAll("a[href]")) {
                const href = a.getAttribute("href") || "";
                const m = href.match(/\/(p|reel|reels|tv)\/([A-Za-z0-9_-]+)/);
                if (m) {
                    const u = tryHref("/" + m[1] + "/" + m[2] + "/");
                    if (u) return u;
                }
            }
            const mu = metaUrl();
            if (mu && /instagram\.com\/(p|reel|reels|tv)\//i.test(mu)) return mu;
        }
        if (platform === "facebook") {
            const sels = [
                'a[href*="/posts/"]',
                'a[href*="story_fbid="]',
                'a[href*="/permalink.php"]',
                'a[href*="permalink"]',
                'a[href*="/videos/"]',
                'a[href*="/reel/"]',
                'a[href*="/watch/"]',
                'a[href*="/photo"]',
                'a[href*="multi_permalinks"]',
                'a[href*="/share/"]',
                'a[href*="pfbid"]'
            ];
            for (const sel of sels) {
                for (const a of root.querySelectorAll(sel)) {
                    let href = a.getAttribute("href") || "";
                    // keep identifying query params
                    if (/story_fbid=|multi_permalinks=|pfbid|id=/i.test(href)) {
                        const full = absUrl(href.split("#")[0]);
                        if (!isHomeLikeUrl(full.split("?")[0]) || /story_fbid=|permalink\.php|pfbid/i.test(full)) {
                            return full;
                        }
                    }
                    const u = tryHref(href);
                    if (u && /\/(posts|videos|reel|watch|photo|permalink|share)/i.test(u)) return u;
                }
            }
            // time / aria-label links often are the permalink on FB
            for (const a of root.querySelectorAll("a[href]")) {
                const href = a.getAttribute("href") || "";
                if (/\/posts\/|story_fbid=|\/videos\/|\/reel\/|permalink\.php|pfbid|\/share\//i.test(href)) {
                    const full = absUrl(href.split("#")[0]);
                    if (!isHomeLikeUrl(full.split("?")[0]) || /story_fbid=|permalink\.php|pfbid/i.test(full)) {
                        return full;
                    }
                }
            }
            // data-lynx-uri / data-href
            for (const el of root.querySelectorAll("[data-lynx-uri], [data-href], [data-uri]")) {
                const raw = el.getAttribute("data-lynx-uri") || el.getAttribute("data-href") || el.getAttribute("data-uri") || "";
                if (/facebook\.com|fb\.com|fb\.watch/i.test(raw) && /posts|videos|reel|story_fbid|permalink|pfbid/i.test(raw)) {
                    const u = tryHref(raw, true);
                    if (u) return u;
                }
            }
            const mu = metaUrl();
            if (mu && /facebook\.com|fb\.com|fb\.watch/i.test(mu)) return mu;
        }
        if (platform === "pinterest") {
            for (const a of root.querySelectorAll('a[href*="/pin/"]')) {
                const u = tryHref(a.getAttribute("href"));
                if (u && /\/pin\//.test(u)) return u;
            }
            const mu = metaUrl();
            if (mu && /\/pin\//.test(mu)) return mu;
        }
        if (platform === "dailymotion") {
            for (const a of root.querySelectorAll('a[href*="/video/"]')) {
                const u = tryHref(a.getAttribute("href"));
                if (u && /\/video\//.test(u)) return u;
            }
            const mu = metaUrl();
            if (mu && /dailymotion|dai\.ly/i.test(mu)) return mu;
        }
        if (platform === "tiktok") {
            for (const a of root.querySelectorAll('a[href*="/video/"]')) {
                const u = tryHref(a.getAttribute("href"));
                if (u && /\/@[^/]+\/video\/\d+/.test(u)) return u;
            }
            const mu = metaUrl();
            if (mu && /tiktok\.com\/@.*\/video\//i.test(mu)) return mu;
            if (/\/@[^/]+\/video\/\d+/.test(location.pathname)) return location.href.split("?")[0];
        }
        if (platform === "telegram") {
            // 公开频道帖：t.me/channel/123
            if (/^\/[^/]+\/\d+/.test(location.pathname)) return location.href.split("?")[0];
            const mu = metaUrl();
            if (mu && /t\.me|telegram\.me/i.test(mu)) return mu;
        }
        // generic fallback: og/canonical when scoped root is document-like
        return metaUrl();
    }

    function getPostUrl(data) {
        // prefer extracted url if it looks like a real post
        if (data && data.url && !isHomeLikeUrl(data.url)) {
            return data.url.split("#")[0];
        }
        const fromEl = pickPermalinkFromEl(currentPostEl || document.body);
        if (fromEl) return fromEl;

        // og:url / canonical
        const og = document.querySelector('meta[property="og:url"]');
        if (og && og.content) {
            const u = absUrl(og.content.split("#")[0]);
            if (u && !isHomeLikeUrl(u)) return u;
        }
        const can = document.querySelector('link[rel="canonical"]');
        if (can && can.href) {
            const u = absUrl(can.href.split("#")[0]);
            if (u && !isHomeLikeUrl(u)) return u;
        }

        // last resort: page url only if not a bare home/feed
        const loc = location.href.split("#")[0];
        if (!isHomeLikeUrl(loc)) return loc.split("?")[0] || loc;

        // still home — try page-wide search near current post
        if (currentPostEl && currentPostEl.querySelector) {
            const again = pickPermalinkFromEl(currentPostEl);
            if (again) return again;
        }
        return loc.split("?")[0] || loc;
    }

    function openExternal(url) {
        window.open(url, "_blank", "noopener,noreferrer");
        showToast("已打开外部网站，请在新标签完成下载", 3200);
    }

    function toAnyPostUrl(postUrl) {
        try {
            const u = new URL(postUrl);
            const host = u.hostname.replace(/^www\./, "");
            let path = u.pathname.replace(/\/$/, "");
            if (/(^|\.)x\.com$|(^|\.)twitter\.com$/i.test(host)) {
                // anypost.md/x/user/status/id
                return "https://anypost.md/x" + path;
            }
            if (/(^|\.)threads\.(com|net)$/i.test(host)) {
                return "https://anypost.md/threads" + path;
            }
            if (/(^|\.)reddit\.com$/i.test(host)) {
                return "https://anypost.md/reddit" + path;
            }
            if (/(^|\.)instagram\.com$/i.test(host)) {
                return "https://anypost.md/instagram" + path;
            }
            if (/(^|\.)facebook\.com$|(^|\.)fb\.com$/i.test(host) || host === "fb.watch") {
                return "https://anypost.md/facebook" + path;
            }
            if (/(^|\.)pinterest\.com$/i.test(host) || host === "pin.it") {
                return "https://anypost.md/pinterest" + path;
            }
            if (/(^|\.)dailymotion\.com$/i.test(host) || host === "dai.ly") {
                return "https://anypost.md/dailymotion" + path;
            }
            return "https://anypost.md/";
        } catch {
            return "https://anypost.md/";
        }
    }

    function toXtracticleUrl(postUrl) {
        // xtracticle: replace x.com with xtracticle.com
        try {
            const u = new URL(postUrl);
            if (/twitter\.com$/i.test(u.hostname)) u.hostname = "xtracticle.com";
            else if (/x\.com$/i.test(u.hostname)) u.hostname = "xtracticle.com";
            else return "https://xtracticle.com/?url=" + encodeURIComponent(postUrl);
            u.search = "";
            u.hash = "";
            return u.href;
        } catch {
            return "https://xtracticle.com/?url=" + encodeURIComponent(postUrl);
        }
    }

    function toThreadsDownloaderUrl(postUrl) {
        return "https://threadsdownloader.org/en/tools?url=" + encodeURIComponent(postUrl);
    }

    function toImageToolsUrl(postUrl) {
        // site may just need paste; open with hash or query if supported
        return "https://www.imagetools.org/reddit-image-downloader?url=" + encodeURIComponent(postUrl);
    }

    function toRedditMdExporterUrl(postUrl) {
        return "https://grigorkh.github.io/reddit-markdown-exporter/?url=" + encodeURIComponent(postUrl);
    }

    async function ensureData() {
        if (!currentPostEl) currentPostEl = findBestPost() || document.body;
        if (!currentData) {
            showToast("正在解析…");
            currentData = await extractFromElement(currentPostEl);
            if (platform === "reddit") currentData = enrichReddit(currentData, currentPostEl);
        }
        return currentData;
    }

    function bindMenuButton(b) {
        b.addEventListener("click", async () => {
            const action = b.dataset.action;
            menu.classList.remove("show");
            // 设置类动作：不禁用按钮、不走解析流程
            if (action === "fab-on" || action === "toggle-fab-on") {
                setFabVisible(true);
                showToast(upmdT("toast.fabOn"), 2500);
                return;
            }
            if (action === "fab-off" || action === "toggle-fab-off") {
                setFabVisible(false);
                showToast(upmdT("toast.fabOff"), 2500);
                return;
            }
            if (action === "toggle-fab") {
                const next = !isFabVisible();
                setFabVisible(next);
                showToast(next ? upmdT("toast.fabOn") : upmdT("toast.fabOff"), 2500);
                return;
            }
            if (action === "master-lock") {
                const next = !isMasterLocked();
                setMasterLocked(next);
                showToast(next ? upmdT("toast.locked") : upmdT("toast.unlocked"), 2200);
                return;
            }
            if (action === "master-hide") {
                const next = !isMasterHidden();
                setMasterHidden(next);
                showToast(next ? upmdT("toast.masterHidden") : upmdT("toast.masterShown"), 2500);
                return;
            }
            if (action === "master-reset-pos") {
                gmSet(MASTER_POS_KEY, null);
                const el = document.getElementById("upmd-fab");
                if (el) applyMasterPosition(el);
                showToast(upmdT("toast.masterReset"), 2000);
                return;
            }
            b.disabled = true;
            try {
                // ---- external sites ----
                if (action && action.startsWith("web-")) {
                    let data = null;
                    try { data = await ensureData(); } catch (_) {}
                    const postUrl = getPostUrl(data);
                    if (action === "web-anypost") {
                        openExternal(toAnyPostUrl(postUrl));
                        // also copy URL for paste if site ignores query
                        try {
                            const ap = toAnyPostUrl(postUrl);
                            if (typeof GM_setClipboard === "function") GM_setClipboard(ap);
                        } catch (_) {}
                        return;
                    }
                    if (action === "web-xtracticle") {
                        openExternal(toXtracticleUrl(postUrl));
                        return;
                    }
                    if (action === "web-threads-dl") {
                        openExternal(toThreadsDownloaderUrl(postUrl));
                        try {
                            if (typeof GM_setClipboard === "function") GM_setClipboard(postUrl);
                            else await navigator.clipboard.writeText(postUrl);
                            showToast("链接已复制，若网站未自动填入请粘贴", 3500);
                        } catch (_) {}
                        return;
                    }
                    if (action === "web-imagetools") {
                        openExternal(toImageToolsUrl(postUrl));
                        try {
                            if (typeof GM_setClipboard === "function") GM_setClipboard(postUrl);
                            else await navigator.clipboard.writeText(postUrl);
                            showToast("帖子链接已复制，请在网站粘贴", 3500);
                        } catch (_) {}
                        return;
                    }
                    if (action === "web-reddit-md") {
                        openExternal(toRedditMdExporterUrl(postUrl));
                        try {
                            if (typeof GM_setClipboard === "function") GM_setClipboard(postUrl);
                        } catch (_) {}
                        return;
                    }
                    if (action === "web-ig-dl") {
                        // generic IG download portals – copy link for paste
                        openExternal("https://snapinsta.app/");
                        try {
                            if (typeof GM_setClipboard === "function") GM_setClipboard(postUrl);
                            else await navigator.clipboard.writeText(postUrl);
                            showToast("链接已复制，请粘贴到下载站", 3500);
                        } catch (_) {}
                        return;
                    }
                    if (action === "web-fb-dl") {
                        openExternal("https://fdown.net/");
                        try {
                            if (typeof GM_setClipboard === "function") GM_setClipboard(postUrl);
                            else await navigator.clipboard.writeText(postUrl);
                            showToast("链接已复制，请粘贴到下载站", 3500);
                        } catch (_) {}
                        return;
                    }
                    if (action === "web-1dm") {
                        // 只推「媒体 CDN 直链」给 1DM，绝不推帖子网页（避免「已接收网页」）
                        // 同时本地下载 MD（本地文件名 + 外链）
                        const data = await ensureData();
                        if (!data) {
                            showToast("解析失败");
                            return;
                        }
                        const workName = buildWorkName(data, 80);
                        try {
                            const localNames = (data.images || []).map((src, i) => {
                                const ext = ((src.match(/\.(png|jpe?g|webp|gif)(?:\?|$)/i) || [])[1] || "jpg")
                                    .toLowerCase().replace("jpeg", "jpg");
                                return (data.images.length === 1 ? workName : workName + "_" + pad2(i + 1)) + "." + ext;
                            });
                            const md = buildMarkdown(data, localNames);
                            triggerDownload(
                                new Blob(["\ufeff" + md], { type: "text/markdown;charset=utf-8" }),
                                workName + ".md"
                            );
                            showToast("已触发 MD 下载…");
                            await sleep(1000);
                        } catch (e) {
                            console.warn("[UPMD] md for 1dm", e);
                        }
                        const mediaUrls = [];
                        (data.images || []).forEach(u => {
                            if (isDirectMediaUrl(u)) mediaUrls.push(u);
                        });
                        (data.videos || []).forEach(v => {
                            if (v && isDirectMediaUrl(v.url)) mediaUrls.push(v.url);
                            if (v && isDirectMediaUrl(v.poster) && !mediaUrls.includes(v.poster)) {
                                mediaUrls.push(v.poster);
                            }
                        });
                        if (!mediaUrls.length) {
                            showToast("没有媒体直链可给 1DM（不会发送帖子网页，以免报错）", 4500);
                            // 把直链列表复制方便手动粘贴
                            try {
                                const all = [].concat(data.images || [], (data.videos || []).map(v => v && v.url).filter(Boolean));
                                if (all.length && typeof GM_setClipboard === "function") GM_setClipboard(all.join("\n"));
                            } catch (_) {}
                            return;
                        }
                        await sendMediaListTo1DM(mediaUrls, workName);
                        return;
                    }
                    if (action === "web-ytdlnis") {
                        // 系统分享面板唤起 YTDLnis（用户自选 App），并复制链接兜底
                        try {
                            if (typeof GM_setClipboard === "function") GM_setClipboard(postUrl);
                            else await navigator.clipboard.writeText(postUrl);
                        } catch (_) {}

                        let shared = false;
                        // 1) Web Share API → 系统分享菜单
                        if (navigator.share) {
                            try {
                                await navigator.share({
                                    title: "YTDLnis",
                                    text: postUrl,
                                    url: postUrl
                                });
                                shared = true;
                                showToast("请在分享列表中选择 YTDLnis", 3500);
                            } catch (e) {
                                // 用户取消 share 不视为失败
                                if (e && (e.name === "AbortError" || /abort|cancel/i.test(String(e.message || e)))) {
                                    showToast("已取消分享（链接仍在剪贴板）", 2500);
                                    return;
                                }
                            }
                        }

                        // 2) Android：不指定 package，弹出系统分享 sheet
                        if (!shared && /Android/i.test(navigator.userAgent)) {
                            const encoded = encodeURIComponent(postUrl);
                            const intentSheet =
                                "intent://#Intent;action=android.intent.action.SEND;type=text/plain;" +
                                "S.android.intent.extra.TEXT=" + encoded + ";" +
                                "S.android.intent.extra.SUBJECT=" + encodeURIComponent("Download") + ";" +
                                "end";
                            try {
                                location.href = intentSheet;
                                shared = true;
                                showToast("请在系统分享中选择 YTDLnis", 3500);
                            } catch (_) {}
                        }

                        if (!shared) {
                            showToast("链接已复制。请打开 YTDLnis 从剪贴板下载", 4000);
                            if (!/Android/i.test(navigator.userAgent)) {
                                try { openExternal("https://ytdlnis.org/"); } catch (_) {}
                            }
                        }
                        return;
                    }
                    if (action === "web-saverpin") {
                        openExternal("https://saverpin.com/?url=" + encodeURIComponent(postUrl));
                        try {
                            if (typeof GM_setClipboard === "function") GM_setClipboard(postUrl);
                            else await navigator.clipboard.writeText(postUrl);
                            showToast("链接已复制，若未自动填入请粘贴", 3500);
                        } catch (_) {}
                        return;
                    }
                    if (action === "web-pinsuite") {
                        openExternal("https://pinsuite.app/pinterest-pin-downloader");
                        try {
                            if (typeof GM_setClipboard === "function") GM_setClipboard(postUrl);
                            else await navigator.clipboard.writeText(postUrl);
                            showToast("链接已复制，请粘贴到 PinSuite", 3500);
                        } catch (_) {}
                        return;
                    }
                    if (action === "web-dm-page") {
                        // try local extract + download video/poster
                        const data = await ensureData();
                        if (data && (data.images || []).length) {
                            await downloadImagesOnly(data);
                        } else {
                            showToast("未解析到媒体，已复制页面链接");
                            try {
                                if (typeof GM_setClipboard === "function") GM_setClipboard(postUrl);
                                else await navigator.clipboard.writeText(postUrl);
                            } catch (_) {}
                        }
                        return;
                    }
                }

                // ---- local actions (original) ----

                if (!currentPostEl) currentPostEl = findBestPost() || document.body;
                showToast("正在解析…");
                currentData = await extractFromElement(currentPostEl);
                if (platform === "reddit") currentData = enrichReddit(currentData, currentPostEl);
                if ((!currentData.images || !currentData.images.length) && (!currentData.text || currentData.text.length < 5)) {
                    const fallback = await extractFromElement(document.body);
                    if (fallback && ((fallback.images || []).length || (fallback.text || "").length > (currentData.text || "").length)) {
                        currentData = Object.assign({}, currentData, {
                            text: currentData.text || fallback.text,
                            images: (currentData.images && currentData.images.length) ? currentData.images : fallback.images,
                            title: currentData.title || fallback.title,
                            author: currentData.author || fallback.author,
                            handle: currentData.handle || fallback.handle
                        });
                    }
                }
                console.log("[UPMD] extracted", currentData);

                if (!currentData || (!currentData.title && !currentData.text && !(currentData.images || []).length)) {
                    showToast("提取失败：请打开单条帖子详情再试");
                    return;
                }

                if (action === "zip") await downloadZip(currentData);
                else if (action === "md") {
                    const mdName = sanitizeFilename(currentData.title || currentData.folderName || "post", 80);
                    const wantTxt = isAndroid() || platform === "facebook";
                    saveMarkdownFile("\ufeff" + buildMarkdown(currentData, null), mdName, { withTxt: wantTxt });
                    showToast("✅ Markdown 已触发（.md" + (wantTxt ? " + 一份.txt" : "") + "）+ 已复制剪贴板：" + mdName, 4000);
                } else if (action === "imgs") await downloadImagesOnly(currentData);
                else if (action === "copy") {
                    const md = buildMarkdown(currentData, false);
                    try {
                        if (typeof GM_setClipboard === "function") GM_setClipboard(md);
                        else await navigator.clipboard.writeText(md);
                        showToast("✅ 已复制");
                    } catch (_) { showToast("复制失败，请用仅下载 Markdown"); }
                } else if (action === "pdf") openPrintView(currentData);
            } catch (err) {
                console.error("[UPMD]", err);
                showToast("失败: " + (err && err.message ? err.message : String(err)), 4500);
            } finally {
                b.disabled = false;
            }
        });
    }

    // ---------- helpers ----------
    function textOf(el) {
        if (!el) return "";
        return (el.innerText || el.textContent || "").trim();
    }
    function absUrl(u) {
        if (!u) return "";
        try { return new URL(u, location.href).href; } catch { return u; }
    }
    function sanitizeFilename(name, max = 60) {
        return String(name || "post")
            .replace(/[\\/:*?"<>|\x00-\x1f]/g, "_")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, max) || "post";
    }
    function pad2(n) { return String(n).padStart(2, "0"); }
    function todayStr() {
        const d = new Date();
        return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
    }
    function formatCNDate(iso) {
        if (!iso) return "";
        try {
            const d = new Date(iso);
            if (isNaN(d.getTime())) return iso;
            return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日 " +
                pad2(d.getHours()) + ":" + pad2(d.getMinutes());
        } catch { return iso; }
    }

    function isAndroid() {
        return /Android/i.test(navigator.userAgent || "");
    }

    /** 规范化媒体 URL 用于去重（去掉 name= / :large 等尺寸参数） */
    function mediaDedupeKey(url) {
        if (!url || typeof url !== "string") return "";
        try {
            const u = new URL(url);
            // pbs.twimg.com/media/xxx?format=jpg&name=large → 按 pathname 去重
            if (/pbs\.twimg\.com/i.test(u.hostname)) {
                return u.hostname + u.pathname.replace(/:(large|orig|small|medium|thumb|360x360)$/i, "");
            }
            return u.hostname + u.pathname;
        } catch {
            return url.split("?")[0].replace(/:(large|orig|small|medium|thumb)$/i, "");
        }
    }

    /** 字符串 URL 列表去重（保持顺序） */
    function dedupeUrls(list) {
        const out = [];
        const seen = new Set();
        (list || []).forEach(u => {
            if (!u || typeof u !== "string") return;
            const key = mediaDedupeKey(u) || u.split("?")[0];
            if (seen.has(key)) return;
            seen.add(key);
            out.push(u);
        });
        return out;
    }

        /** 是否 Reddit 低清/预览 DASH（1fps 小图类） */
    function isRedditLowQualityUrl(u) {
        const s = String(u || "");
        if (/DASH_(24|36|48|96|150|220|240)(\.mp4)?/i.test(s)) return true;
        if (/\/DASH_96|\/DASH_240|\/DASH_220/i.test(s)) return true;
        const m = s.match(/DASH_(\d+)/i);
        if (m && parseInt(m[1], 10) > 0 && parseInt(m[1], 10) < 360) return true;
        return false;
    }

    /** Reddit v.redd.it 质量分：越高越好；fallback 优先 */
    function redditUrlQualityScore(u) {
        const s = String(u || "");
        if (isRedditLowQualityUrl(s)) return -100;
        if (/source=fallback/i.test(s) || /fallback/i.test(s)) {
            const mm = s.match(/DASH_(\d+)/i);
            const h = mm ? (parseInt(mm[1], 10) || 720) : 720;
            return 200 + h;
        }
        const mm = s.match(/DASH_(\d+)/i);
        if (mm) {
            const h = parseInt(mm[1], 10) || 0;
            if (h >= 1080) return 100;
            if (h >= 720) return 90;
            if (h >= 480) return 70;
            if (h >= 360) return 50;
            return -50;
        }
        if (/v\.redd\.it/i.test(s) && /\.mp4/i.test(s)) return 60;
        return 10;
    }

    /** 视频对象列表去重：普通按 url；Reddit 同一 v.redd.it id 只留最高清，并合并候选 */
    function dedupeVideos(list) {
        const out = [];
        const seen = new Set();
        const byRedditId = new Map();
        (list || []).forEach(v => {
            if (!v || !v.url) return;
            const url = String(v.url);
            if (/^blob:/i.test(url) || isRedditLowQualityUrl(url)) {
                return;
            }
            const idm = url.match(/v\.redd\.it\/([A-Za-z0-9]+)/i);
            if (idm) {
                const id = idm[1];
                const score = redditUrlQualityScore(url);
                const prev = byRedditId.get(id);
                const cands = new Set([...(v._redditCandidates || []), url]);
                if (prev) {
                    (prev._redditCandidates || []).forEach(x => cands.add(x));
                    cands.add(prev.url);
                }
                if (!prev || score > redditUrlQualityScore(prev.url)) {
                    const nv = Object.assign({}, v, { url: url });
                    nv._redditCandidates = Array.from(cands).filter(u => !isRedditLowQualityUrl(u))
                        .sort((a, b) => redditUrlQualityScore(b) - redditUrlQualityScore(a));
                    if (!nv.audioUrl) nv.audioUrl = "https://v.redd.it/" + id + "/DASH_audio.mp4";
                    byRedditId.set(id, nv);
                } else {
                    prev._redditCandidates = Array.from(cands).filter(u => !isRedditLowQualityUrl(u))
                        .sort((a, b) => redditUrlQualityScore(b) - redditUrlQualityScore(a));
                }
                return;
            }
            const key = url.split("?")[0];
            if (seen.has(key)) return;
            seen.add(key);
            out.push(v);
        });
        if (!byRedditId.size && !out.length) {
            (list || []).forEach(v => {
                if (!v || !v.url || /^blob:/i.test(v.url)) return;
                const key = String(v.url).split("?")[0];
                if (seen.has(key)) return;
                seen.add(key);
                out.push(v);
            });
            return out;
        }
        byRedditId.forEach(v => out.push(v));
        return out;
    }

    /** 是否为可直接下载的媒体 CDN 链接（排除帖子网页） */
    function isDirectMediaUrl(url) {
        if (!url || typeof url !== "string") return false;
        if (!/^https?:\/\//i.test(url)) return false;
        if (/^blob:/i.test(url)) return false;
        let host = "", path = "", search = "";
        try {
            const u = new URL(url);
            host = u.hostname.replace(/^www\./, "").toLowerCase();
            path = u.pathname || "";
            search = u.search || "";
        } catch {
            return false;
        }
        const tail = path + search;
        // 社交站点「帖子页」一律不给 1DM（否则会报「已接收网页」）
        if (/^(threads\.(com|net)|instagram\.com|facebook\.com|fb\.com|fb\.watch|x\.com|twitter\.com|reddit\.com|pinterest\.com|pin\.it|dailymotion\.com|dai\.ly)$/i.test(host)) {
            if (!/\.(jpe?g|png|webp|gif|mp4|webm|mov|m4v)(\?|$)/i.test(tail)) return false;
        }
        // 明确的 CDN / 媒体域名
        if (/cdninstagram|scontent|fbcdn|fbsbx|twimg|video\.twimg|pinimg|i\.redd\.it|preview\.redd\.it|v\.redd\.it|external-preview\.redd\.it|dmcdn|cloudfront|akamai|tiktokcdn|musical\.ly|byteoversea|ibytedtos|tgur|telegram\.org|sinaimg|weibocdn|xhscdn|sns-webpic|xiaohongshu|zhimg|hdslb|bilivideo|ytimg|googlevideo|csdnimg|byteimg/i.test(host)) {
            return true;
        }
        if (/\.(jpe?g|png|webp|gif|mp4|webm|mov|m4v)(\?|$)/i.test(tail)) return true;
        return false;
    }

    /**
     * 调用 1DM+ 优先，失败再试 1DM。仅适用于媒体直链。
     */
    function sendTo1DM(url, filename) {
        if (!isDirectMediaUrl(url)) {
            console.warn("[UPMD] 1DM skip non-media url", (url || "").slice(0, 120));
            return false;
        }
        if (!isAndroid()) return false;
        const name = filename ? String(filename) : "";
        const pkgs = [
            "idm.internet.download.manager.plus",
            "idm.internet.download.manager"
        ];
        try {
            let path = url.replace(/^https?:\/\//i, "").split("#")[0];
            const scheme = /^https:/i.test(url) ? "https" : "http";
            for (const pkg of pkgs) {
                const intent =
                    "intent://" + path +
                    "#Intent;scheme=" + scheme +
                    ";action=android.intent.action.VIEW" +
                    ";package=" + pkg +
                    ";S.browser_fallback_url=" + encodeURIComponent(url) +
                    ";end";
                try {
                    const ifr = document.createElement("iframe");
                    ifr.style.cssText = "display:none;width:0;height:0;border:0";
                    ifr.src = intent;
                    document.body.appendChild(ifr);
                    setTimeout(() => { try { ifr.remove(); } catch (_) {} }, 2500);
                    console.log("[UPMD] 1DM intent", pkg, name || url.slice(0, 80));
                    return true;
                } catch (e) {
                    console.warn("[UPMD] 1DM intent fail", pkg, e);
                }
            }
            try {
                location.href =
                    "intent://" + path +
                    "#Intent;scheme=" + scheme +
                    ";action=android.intent.action.VIEW" +
                    ";package=" + pkgs[0] +
                    ";end";
                return true;
            } catch (_) {}
        } catch (e) {
            console.warn("[UPMD] sendTo1DM", e);
        }
        return false;
    }

    /** 批量把「媒体直链」交给 1DM；非直链自动跳过 */
    async function sendMediaListTo1DM(urls, nameBase) {
        const list = (urls || []).filter(isDirectMediaUrl);
        const skipped = (urls || []).length - list.length;
        if (!list.length) {
            showToast(
                skipped
                    ? "没有媒体直链可给 1DM（多为网页链接，已跳过 " + skipped + " 条）"
                    : "没有可交给 1DM 的媒体直链",
                4000
            );
            return 0;
        }
        if (!isAndroid()) {
            showToast("1DM 仅支持 Android。直链已复制到剪贴板", 3500);
            try {
                const text = list.join("\n");
                if (typeof GM_setClipboard === "function") GM_setClipboard(text);
                else await navigator.clipboard.writeText(text);
            } catch (_) {}
            return 0;
        }
        let n = 0;
        for (let i = 0; i < list.length; i++) {
            const u = list[i];
            const fn = nameBase
                ? (list.length === 1 ? nameBase : nameBase + "_" + pad2(i + 1))
                : "";
            showToast(`1DM 媒体直链 ${i + 1}/${list.length}…`);
            if (sendTo1DM(u, fn)) n++;
            await sleep(1000);
        }
        showToast(`已向 1DM 发送 ${n}/${list.length} 条媒体直链` + (skipped ? `（跳过网页 ${skipped}）` : ""), 4000);
        return n;
    }

    /**
     * 本地下载（浏览器 / GM_download）。一律浏览器直下，不推 1DM。
     */
    function triggerDownload(blobOrUrl, filename, opts) {
        opts = opts || {};
        const isBlob = typeof blobOrUrl !== "string";
        // 1DM 已停用：忽略 opts.also1DM
        const url = isBlob ? URL.createObjectURL(blobOrUrl) : blobOrUrl;
        if (typeof GM_download === "function") {
            try {
                GM_download({
                    url, name: filename, saveAs: false,
                    onload: () => console.log("[UPMD] GM_download ok", filename),
                    onerror: (e) => { console.warn("[UPMD] GM_download err", e); fallbackAnchor(url, filename, isBlob); },
                    ontimeout: () => fallbackAnchor(url, filename, isBlob)
                });
                if (isBlob) setTimeout(() => URL.revokeObjectURL(url), 180000);
                return;
            } catch (e) { console.warn("[UPMD] GM_download throw", e); }
        }
        fallbackAnchor(url, filename, isBlob);
    }
    function fallbackAnchor(url, filename, isBlob) {
        const a = document.createElement("a");
        a.href = url;
        a.download = filename || "download";
        a.target = "_blank";
        a.rel = "noopener";
        a.style.display = "none";
        document.body.appendChild(a);
        try { a.click(); } catch (_) {}
        // 只点一次，避免浏览器弹出多次确认 / 重复落盘
        setTimeout(() => {
            try { a.remove(); } catch (_) {}
            if (isBlob) {
                setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 60000);
            }
        }, 8000);
    }

    /**
     * 专门保存 Markdown：Edge/Android/Facebook 上 .md 易被吞。
     * - 剪贴板必写
     * - 默认只下 .md；opts.withTxt 时才额外下 .txt（避免重复多份）
     * - 与视频下载错开调用
     * @param {object} [opts]
     * @param {boolean} [opts.withTxt=false] 是否额外触发 .txt
     * @param {boolean} [opts.clipboardOnly=false] 只写剪贴板，不触发文件下载
     */
    function saveMarkdownFile(mdText, baseName, opts) {
        opts = opts || {};
        const body = String(mdText || "");
        const plain = body.replace(/^\ufeff/, "");
        const withBom = body.startsWith("\ufeff") ? body : ("\ufeff" + body);
        const name = sanitizeFilename(baseName || "post", 80);
        // 1) 剪贴板（最稳）
        try {
            if (typeof GM_setClipboard === "function") GM_setClipboard(plain);
            else if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(plain).catch(() => {});
            }
        } catch (_) {}
        if (opts.clipboardOnly) return;
        // 2) .md
        try {
            triggerDownload(
                new Blob([withBom], { type: "text/markdown;charset=utf-8" }),
                name + ".md"
            );
        } catch (e) {
            console.warn("[UPMD] save md", e);
        }
        // 3) 仅在明确要求时再下 .txt（Edge Android 部分环境 .md 会被吞）
        //    默认不再每次都下，避免出现两份 txt
        if (opts.withTxt && (isAndroid() || platform === "facebook")) {
            try {
                setTimeout(() => {
                    triggerDownload(
                        new Blob([withBom], { type: "text/plain;charset=utf-8" }),
                        name + ".txt"
                    );
                }, 500);
            } catch (_) {}
        }
    }

    // ---------- extract ----------
    /** Collect playable video URLs + posters from a scope. Skips blob: (not downloadable). */
    function collectVideos(scope) {
        const videos = [];
        const seen = new Set();
        const root = (scope && scope.querySelectorAll) ? scope : document;

        // 1) DOM <video> / <source> (non-blob)
        root.querySelectorAll("video").forEach(v => {
            let src = v.currentSrc || v.src || "";
            if (!src) {
                const s = v.querySelector("source");
                if (s) src = s.src || s.getAttribute("src") || "";
            }
            const poster = v.poster || v.getAttribute("poster") || "";
            if (src && !/^blob:/i.test(src) && !seen.has(src)) {
                seen.add(src);
                videos.push({ url: absUrl(src), poster: poster ? absUrl(poster) : "" });
            }
        });

        // 2) meta og:video —— 仅单帖详情页使用，信息流禁用（防止整页 og 串到相邻帖）
        const allowPageMeta = (typeof isSinglePostContext === "function" && isSinglePostContext());
        if (allowPageMeta) {
            document.querySelectorAll(
                'meta[property="og:video"], meta[property="og:video:url"], meta[property="og:video:secure_url"], meta[name="twitter:player:stream"]'
            ).forEach(m => {
                const u = (m.content || m.getAttribute("content") || "").trim();
                if (u && !/^blob:/i.test(u)) {
                    const posterMeta = document.querySelector('meta[property="og:image"], meta[name="twitter:image"]');
                    if (typeof pushVideo === "function") pushVideo(u, posterMeta && posterMeta.content ? posterMeta.content : "");
                    else if (!seen.has(u)) {
                        seen.add(u);
                        videos.push({ url: absUrl(u), poster: posterMeta && posterMeta.content ? absUrl(posterMeta.content) : "" });
                    }
                }
            });
        }

        // 3) 分站视频挖掘
        function pushVideo(raw, poster) {
            if (!raw) return;
            let u = decodeJsUrl(String(raw).trim()).split(/["'\s<>]/)[0];
            if (!u) return;
            if (!/^blob:/i.test(u) && !/^https?:/i.test(u)) {
                try { u = absUrl(u); } catch (_) { return; }
            }
            if (seen.has(u)) return;
            if (/\.mpd|m3u8|playlist/i.test(u)) return;
            seen.add(u);
            videos.push({ url: /^blob:/i.test(u) ? u : absUrl(u), poster: poster ? absUrl(poster) : "" });
        }
        // 允许收集 blob（后续可提示无法保存）
        root.querySelectorAll("video").forEach(v => {
            const src = v.currentSrc || v.src || "";
            if (src && /^blob:/i.test(src) && !seen.has(src)) {
                seen.add(src);
                videos.push({ url: src, poster: v.poster ? absUrl(v.poster) : "" });
            }
        });
        if (platform === "x") collectXVideoUrls(scope, videos, seen);
        else if (platform === "facebook") collectFacebookVideoUrls(scope, videos, seen, pushVideo);
        else if (platform === "reddit") collectRedditVideoUrls(scope, videos, seen, pushVideo);
        else if (platform === "instagram") collectInstagramVideoUrls(scope, videos, seen, pushVideo);
        else if (platform === "threads") collectThreadsVideoUrls(scope, videos, seen, pushVideo);
        else if (platform === "tiktok") collectTikTokVideoUrls(scope, videos, seen, pushVideo);
        else if (platform === "weibo") collectWeiboVideoUrls(scope, videos, seen, pushVideo);
        else if (platform === "xiaohongshu") collectXhsVideoUrls(scope, videos, seen, pushVideo);
        else if (platform === "telegram") collectTelegramVideoUrls(scope, videos, seen, pushVideo);
        else if (platform === "pinterest") collectPinterestVideoUrls(scope, videos, seen, pushVideo);
        else if (platform === "zhihu") collectZhihuVideoUrls(scope, videos, seen, pushVideo);
        else if (platform === "dailymotion") collectDailymotionVideoUrls(scope, videos, seen, pushVideo);

        return videos;
    }

    /**
     * X.com 专用：从页面 HTML / script 文本中提取 video.twimg.com 直链 MP4，
     * 并尽量挑最高分辨率。解决 <video> 只有 blob: 导致「只识别到图片」的问题。
     */
    function collectXVideoUrls(scope, videos, seen) {
        const candidates = []; // { url, width, height, score }

        function addCandidate(raw) {
            if (!raw || typeof raw !== "string") return;
            let u = raw
                .replace(/\\u002F/g, "/")
                .replace(/\\\//g, "/")
                .replace(/\\/g, "")
                .split(/["'\s<>]/)[0]
                .trim();
            if (!u || !/^https?:\/\//i.test(u)) return;
            // only progressive MP4 we can download
            if (!/video\.twimg\.com/i.test(u) && !/\/(ext_tw_video|amplify_video|tweet_video)\//i.test(u)) return;
            if (!/\.mp4(\?|$)/i.test(u)) return;
            if (seen.has(u) || candidates.some(c => c.url === u)) return;

            let width = 0, height = 0;
            const dim = u.match(/\/(\d+)x(\d+)\//);
            if (dim) {
                width = parseInt(dim[1], 10) || 0;
                height = parseInt(dim[2], 10) || 0;
            }
            // prefer higher resolution; slight bias to larger area
            const score = width * height || 1;
            candidates.push({ url: u, width, height, score });
        }

        // A) Full page HTML scan (covers React-serialized data & script tags)
        try {
            const html = document.documentElement ? document.documentElement.innerHTML : "";
            const patterns = [
                /https:\/\/video\.twimg\.com\/[^"'\\\s<>]+\.mp4[^"'\\\s<>]*/gi,
                /https:\\\/\\\/video\.twimg\.com\\\/[^"'\\\s<>]+\.mp4[^"'\\\s<>]*/gi,
                /https:\/\/[^"'\\\s<>]*\/(ext_tw_video|amplify_video|tweet_video)\/[^"'\\\s<>]+\.mp4[^"'\\\s<>]*/gi
            ];
            patterns.forEach(re => {
                const matches = html.match(re) || [];
                matches.forEach(addCandidate);
            });
        } catch (e) {
            console.warn("[UPMD] X video HTML scan fail", e);
        }

        // B) Also scan <script> texts that may hold entities / video_info
        try {
            document.querySelectorAll('script').forEach(sc => {
                const t = sc.textContent || sc.innerText || "";
                if (t.length < 80 || t.length > 2e6) return;
                if (!/video\.twimg\.com|ext_tw_video|amplify_video|video_info|variants/i.test(t)) return;
                const re = /https:\\\/\\\/video\.twimg\.com\\\/[^"']+\.mp4[^"']*|https:\/\/video\.twimg\.com\/[^"'\s]+\.mp4[^"'\s]*/gi;
                const m = t.match(re) || [];
                m.forEach(addCandidate);
            });
        } catch (e) { /* ignore */ }

        // C) Optional: walk React fiber on the article to find video_info.variants (more precise for one tweet)
        try {
            const rootEl = (scope && scope.nodeType === 1) ? scope : null;
            if (rootEl) {
                const fiberKey = Object.keys(rootEl).find(k =>
                    k.startsWith("__reactFiber$") || k.startsWith("__reactInternalInstance$")
                );
                if (fiberKey) {
                    const queue = [rootEl[fiberKey]];
                    const visited = new Set();
                    let steps = 0;
                    while (queue.length && steps < 120) {
                        const fiber = queue.shift();
                        steps++;
                        if (!fiber || visited.has(fiber)) continue;
                        visited.add(fiber);
                        const props = fiber.memoizedProps || fiber.pendingProps;
                        if (props) {
                            const tryMedia = (list) => {
                                if (!Array.isArray(list)) return;
                                list.forEach(item => {
                                    if (!item || (item.type !== "video" && item.type !== "animated_gif")) return;
                                    const variants = (item.video_info && item.video_info.variants) || item.variants || [];
                                    variants.forEach(v => {
                                        if (v && v.content_type === "video/mp4" && v.url) addCandidate(v.url);
                                    });
                                });
                            };
                            tryMedia(props.media);
                            tryMedia(props.entities && props.entities.media);
                            tryMedia(props.extended_entities && props.extended_entities.media);
                            if (props.legacy) {
                                tryMedia(props.legacy.extended_entities && props.legacy.extended_entities.media);
                                tryMedia(props.legacy.entities && props.legacy.entities.media);
                            }
                            if (props.video_info && Array.isArray(props.video_info.variants)) {
                                props.video_info.variants.forEach(v => {
                                    if (v && v.content_type === "video/mp4" && v.url) addCandidate(v.url);
                                });
                            }
                        }
                        if (fiber.child) queue.push(fiber.child);
                        if (fiber.sibling) queue.push(fiber.sibling);
                        if (fiber.return && steps < 30) queue.push(fiber.return); // limited upward
                    }
                }
            }
        } catch (e) {
            // React internals change often; ignore
        }

        // D) Prefer highest resolution; keep a small set (multi-video tweets rare, but possible)
        candidates.sort((a, b) => b.score - a.score);

        // Try to attach poster from nearby video thumbs inside the article/scope
        let poster = "";
        try {
            const root = (scope && scope.querySelectorAll) ? scope : document;
            const thumb = root.querySelector(
                'img[src*="ext_tw_video_thumb"], img[src*="amplify_video_thumb"], img[src*="tweet_video_thumb"], video[poster]'
            );
            if (thumb) {
                poster = (thumb.poster || thumb.src || thumb.currentSrc || "").trim();
                if (poster && /^blob:/i.test(poster)) poster = "";
                if (poster) poster = absUrl(poster);
            }
        } catch (e) { /* ignore */ }

        // 按「媒体 ID」去重：同一条视频的 720p/480p/360p 只保留最高分辨率
        // 路径形如 /ext_tw_video/1234567890/pu/vid/1280x720/xxx.mp4 或 /amplify_video/123/...
        function mediaKey(url) {
            try {
                const path = new URL(url).pathname;
                // 取 video 类型 + 数字 id 作为同一视频的 key
                const m = path.match(/\/(ext_tw_video|amplify_video|tweet_video)\/(\d+)/i);
                if (m) return m[1].toLowerCase() + ":" + m[2];
                // 回退：去掉分辨率段后的路径主干
                return path.replace(/\/\d+x\d+\//, "/").replace(/\/[^/]+\.mp4$/i, "");
            } catch {
                return url;
            }
        }
        const byMedia = new Map();
        candidates.forEach(c => {
            const key = mediaKey(c.url);
            const prev = byMedia.get(key);
            if (!prev || c.score > prev.score) byMedia.set(key, c);
        });
        // 同一推文通常只有 1 个视频（偶尔 2）；只取最高质量的前 2 个不同 media
        const best = Array.from(byMedia.values()).sort((a, b) => b.score - a.score).slice(0, 6);

        best.forEach(c => {
            if (seen.has(c.url)) return;
            seen.add(c.url);
            videos.push({
                url: absUrl(c.url),
                poster: poster || "",
                quality: c.width && c.height ? (c.width + "x" + c.height) : ""
            });
        });

        if (best.length) {
            console.log("[UPMD] X videos found (deduped):", best.map(b => (b.quality || "") + " " + b.url.slice(0, 70)));
        }
    }

    function decodeJsUrl(v) {
        return String(v || "")
            .replace(/\\u0026/gi, "&")
            .replace(/\\u003D/gi, "=")
            .replace(/\\u002F/gi, "/")
            .replace(/\\\//g, "/")
            .replace(/&amp;/g, "&");
    }

    function pickVideoUrlFromText(text) {
        if (!text) return "";
        const pats = [
            /"fallback_url"\s*:\s*"(https[^"]+)"/i,
            /"playable_url_quality_hd"\s*:\s*"(https[^"]+)"/i,
            /"browser_native_hd_url"\s*:\s*"(https[^"]+)"/i,
            /"playable_url"\s*:\s*"(https[^"]+)"/i,
            /"video_url"\s*:\s*"(https[^"]+)"/i
        ];
        for (const re of pats) {
            const m = text.match(re);
            if (m && m[1]) {
                const u = decodeJsUrl(m[1]);
                if (/^https?:\/\//i.test(u) && !/\.mpd|m3u8/i.test(u)) return u;
            }
        }
        const decoded = decodeJsUrl(text);
        const mp4s = decoded.match(/https?:\/\/[^\s"'<>\\)]+\.mp4(?:[^\s"'<>\\)]{0,400})?/gi) || [];
        const cdn = mp4s.find(x => /cdninstagram|scontent|fbcdn|v\.redd\.it|video\.twimg|tiktokcdn|xhscdn|weibocdn/i.test(x));
        return cdn || mp4s[0] || "";
    }

    function pickAllVideoUrlsFromText(text, limit) {
        limit = Math.max(1, Math.min(12, limit || 6));
        if (!text) return [];
        const out = [];
        const seen = new Set();
        const push = (raw) => {
            if (!raw) return;
            let u = decodeJsUrl(String(raw)).split(/["'\s<>]/)[0];
            if (!/^https?:\/\//i.test(u)) return;
            if (/dash_mpd|\.mpd|m3u8|segment|init\.mp4/i.test(u)) return;
            const k = u.split("?")[0];
            if (seen.has(k)) return;
            seen.add(k);
            out.push(u);
        };
        try {
            (text.match(/"video_versions"\s*:\s*\[[^\]]{0,4000}\]/gi) || []).forEach(block => {
                const urls = [];
                const re = /"url"\s*:\s*"(https[^"]+)"/gi;
                let m;
                while ((m = re.exec(block))) urls.push(decodeJsUrl(m[1]));
                urls.sort((a, b) => b.length - a.length);
                if (urls[0]) push(urls[0]);
            });
        } catch (_) {}
        const fieldRe = /"(?:fallback_url|playable_url_quality_hd|browser_native_hd_url|playable_url|video_url)"\s*:\s*"(https[^"]+)"/gi;
        let m;
        while ((m = fieldRe.exec(text)) && out.length < limit) push(m[1]);
        const mp4s = decodeJsUrl(text).match(/https?:\/\/[^\s"'<>\\)]+\.mp4(?:[^\s"'<>\\)]{0,400})?/gi) || [];
        for (const x of mp4s) {
            if (out.length >= limit) break;
            if (!/dash|init|segment|\.mpd/i.test(x)) push(x);
        }
        return out.slice(0, limit);
    }

    function collectCdnVideosInScope(scope, videos, seen, pushVideo, hostRe, maxN) {
        const root = (scope && scope.querySelectorAll) ? scope : document;
        maxN = maxN || 6;
        const found = [];
        const add = (raw, score) => {
            if (!raw || typeof raw !== "string") return;
            let u = decodeJsUrl(String(raw).trim()).split(/["'\s<>]/)[0];
            if (!u || !/^https?:\/\//i.test(u)) return;
            if (/\.mpd|m3u8|playlist/i.test(u)) return;
            if (hostRe && !hostRe.test(u)) return;
            if (seen.has(u) || found.some(x => x.url === u)) return;
            found.push({ url: u, score: score || 1 });
        };
        try {
            root.querySelectorAll("video").forEach(v => {
                const src = v.currentSrc || v.src || "";
                if (src && !/^blob:/i.test(src)) add(src, 8);
                v.querySelectorAll("source").forEach(s => {
                    const ssrc = s.src || s.getAttribute("src") || "";
                    if (ssrc && !/^blob:/i.test(ssrc)) add(ssrc, 7);
                });
            });
            const html = (root.outerHTML || root.innerHTML || "").slice(0, 500000);
            (html.match(/https?:\/\/[^"'\\\s<>]{10,320}\.mp4(?:\?[^"'\\\s<>]*)?/gi) || []).forEach(x => add(x, 4));
        } catch (_) {}
        found.sort((a, b) => b.score - a.score);
        const pathSeen = new Set();
        let n = 0;
        found.forEach(c => {
            if (n >= maxN) return;
            let key = c.url.split("?")[0];
            try { key = new URL(c.url).pathname; } catch (_) {}
            if (pathSeen.has(key)) return;
            pathSeen.add(key);
            if (typeof pushVideo === "function") pushVideo(c.url, "");
            else if (!seen.has(c.url)) {
                seen.add(c.url);
                videos.push({ url: absUrl(c.url), poster: "" });
            }
            n++;
        });
        return n;
    }

    function collectFacebookVideoUrls(scope, videos, seen, pushVideo) {
        const root = (scope && scope.querySelectorAll) ? scope : document;
        try {
            root.querySelectorAll("[data-store],[data-video-url],[data-video]").forEach(nd => {
                for (const a of nd.getAttributeNames()) {
                    const v = nd.getAttribute(a) || "";
                    if (v.length > 40 && /playable_url|browser_native|\.mp4/i.test(v)) {
                        pickAllVideoUrlsFromText(v, 4).forEach(u => {
                            if (typeof pushVideo === "function") pushVideo(u, "");
                        });
                    }
                }
            });
            const html = (root.outerHTML || "").slice(0, 600000);
            pickAllVideoUrlsFromText(html, 6).forEach(u => {
                if (/fbcdn|scontent|\.mp4/i.test(u) && typeof pushVideo === "function") pushVideo(u, "");
            });
        } catch (e) { console.warn("[UPMD] FB mobile videos", e); }
    }

    function collectRedditVideoUrls(scope, videos, seen, pushVideo) {
        // 严格只扫当前 scope；拒绝 DASH_96/240 等预览流（1fps 小图）
        const root = (scope && scope.querySelectorAll) ? scope : null;
        if (!root || root === document.body || root === document.documentElement) {
            console.log("[UPMD] Reddit videos: skip unbound scope");
            return;
        }
        const cands = [];

        function qualityScore(u) {
            const m = String(u).match(/DASH_(\d+)/i);
            if (m) {
                const h = parseInt(m[1], 10) || 0;
                if (h > 0 && h < 360) return -100; // 预览垃圾
                if (h >= 1080) return 100;
                if (h >= 720) return 90;
                if (h >= 480) return 70;
                if (h >= 360) return 50;
                return -50;
            }
            if (/fallback/i.test(u)) return 95;
            if (/v\.redd\.it/i.test(u) && /\.mp4/i.test(u)) return 60;
            return 10;
        }

        function add(raw, bonus) {
            if (!raw || typeof raw !== "string") return;
            let u = String(raw).trim();
            try { if (typeof decodeJsUrl === "function") u = decodeJsUrl(u); } catch (_) {}
            u = u.replace(/&amp;/g, "&").split(/["'\s<>]/)[0];
            if (!/^https?:\/\//i.test(u)) return;
            if (/\.(mpd|m3u8)(\?|$)|HLSPlaylist|DASHPlaylist/i.test(u)) return;
            if (/preview\.redd\.it|external-preview|thumbs\./i.test(u)) return;
            // 明确拒绝低清预览轨
            if (/DASH_(24|36|48|96|150|220|240)(\.mp4)?/i.test(u)) return;
            if (/\/DASH_96|\/DASH_240|\/DASH_220/i.test(u)) return;
            const qs = qualityScore(u) + (bonus || 0);
            if (qs < 0) return;
            if (cands.some(c => c.url.split("?")[0] === u.split("?")[0])) return;
            cands.push({ url: u, score: qs });
        }

        let html = "";
        try { html = (root.outerHTML || "").slice(0, 900000); } catch (_) {}
        // 详情页：仅补充含本帖 id 的 script
        try {
            const postId = (root.getAttribute && (root.getAttribute("id") || root.getAttribute("post-id") || "")) || "";
            const pid = String(postId).replace(/^t3_/, "");
            if (pid || /\/comments\//i.test(location.pathname)) {
                document.querySelectorAll("script").forEach(sc => {
                    const t = sc.textContent || "";
                    if (t.length < 80 || t.length > 1200000) return;
                    if (pid && t.indexOf(pid) < 0 && !/"reddit_video"/i.test(t)) return;
                    if (!/reddit_video|fallback_url|v\.redd\.it/i.test(t)) return;
                    html += "\n" + t.slice(0, 350000);
                });
            }
        } catch (_) {}

        try {
            for (const m of html.matchAll(/"fallback_url"\s*:\s*"(https:[^"]+)"/gi)) add(m[1], 20);
            for (const m of html.matchAll(/"height"\s*:\s*(\d+)[\s\S]{0,80}"fallback_url"\s*:\s*"(https:[^"]+)"/gi)) {
                const h = parseInt(m[1], 10) || 0;
                add(m[2], h >= 720 ? 30 : 0);
            }
            for (const m of html.matchAll(/https:\/\/v\.redd\.it\/[A-Za-z0-9]+\/DASH_\d+\.mp4[^"'\\\s]*/gi)) add(m[0], 0);

            const ids = new Set();
            (html.match(/https?:\/\/v\.redd\.it\/([A-Za-z0-9]+)/gi) || []).forEach(x => {
                const id = (x.match(/v\.redd\.it\/([A-Za-z0-9]+)/i) || [])[1];
                if (id) ids.add(id);
            });
            root.querySelectorAll("shreddit-player, source, video, a[href*='v.redd.it']").forEach(el => {
                ["src", "href"].forEach(a => {
                    const v = el[a] || (el.getAttribute && el.getAttribute(a)) || "";
                    if (/v\.redd\.it/i.test(v)) {
                        const id = (v.match(/v\.redd\.it\/([A-Za-z0-9]+)/i) || [])[1];
                        if (id) ids.add(id);
                        add(v, 0);
                    }
                });
                const pj = el.getAttribute && el.getAttribute("packaged-media-json");
                if (pj) {
                    try {
                        const j = JSON.parse(pj);
                        const walk = (o, d) => {
                            if (!o || d > 8) return;
                            if (typeof o === "string") add(o, 0);
                            else if (Array.isArray(o)) o.forEach(x => walk(x, d + 1));
                            else if (typeof o === "object") {
                                if (o.fallback_url) add(o.fallback_url, 25);
                                for (const k in o) walk(o[k], d + 1);
                            }
                        };
                        walk(j, 0);
                    } catch (_) {}
                }
            });
            // 主动构造高清地址（不构造 96/240）
            ids.forEach(id => {
                const b = "https://v.redd.it/" + id;
                add(b + "/DASH_1080.mp4?source=fallback", 15);
                add(b + "/DASH_720.mp4?source=fallback", 15);
                add(b + "/DASH_480.mp4?source=fallback", 5);
                add(b + "/DASH_1080.mp4", 10);
                add(b + "/DASH_720.mp4", 10);
            });
        } catch (e) { console.warn("[UPMD] reddit collect", e); }

        cands.sort((a, b) => b.score - a.score);
        const used = new Set();
        let kept = 0;
        cands.forEach(c => {
            if (kept >= 2) return;
            if (/audio/i.test(c.url) && !/fallback/i.test(c.url)) return;
            const idm = c.url.match(/v\.redd\.it\/([A-Za-z0-9]+)/i);
            const id = idm ? idm[1] : c.url.split("?")[0];
            if (used.has(id)) return;
            used.add(id);
            const audioUrl2 = idm ? ("https://v.redd.it/" + idm[1] + "/DASH_audio.mp4") : "";
            if (typeof pushVideo === "function") {
                pushVideo(c.url, "");
                if (videos.length) {
                    const last = videos[videos.length - 1];
                    if (last) {
                        last.audioUrl = audioUrl2;
                        last._redditCandidates = cands
                            .filter(x => {
                                const m = x.url.match(/v\.redd\.it\/([A-Za-z0-9]+)/i);
                                return m && m[1] === id && x.score >= 50;
                            })
                            .map(x => x.url);
                    }
                }
            }
            kept++;
        });
        if (kept) console.log("[UPMD] Reddit HQ videos", kept, cands.slice(0, 4).map(c => c.score + " " + c.url.slice(0, 70)));
    }

    function collectInstagramVideoUrls(scope, videos, seen, pushVideo) {
        collectCdnVideosInScope(scope, videos, seen, pushVideo, /cdninstagram|scontent|fbcdn/i, 6);
        try {
            pickAllVideoUrlsFromText(((scope && scope.outerHTML) || "").slice(0, 400000), 6).forEach(u => {
                if (/cdninstagram|scontent|fbcdn/i.test(u) && typeof pushVideo === "function") pushVideo(u, "");
            });
        } catch (_) {}
    }

    function collectThreadsVideoUrls(scope, videos, seen, pushVideo) {
        collectCdnVideosInScope(scope, videos, seen, pushVideo, /cdninstagram|scontent|fbcdn|threads/i, 6);
    }

    function collectTikTokVideoUrls(scope, videos, seen, pushVideo) {
        collectCdnVideosInScope(scope, videos, seen, pushVideo, /tiktokcdn|byteoversea|ibytedtos|tiktok/i, 4);
    }

    function collectWeiboVideoUrls(scope, videos, seen, pushVideo) {
        collectCdnVideosInScope(scope, videos, seen, pushVideo, /sinaimg|weibocdn|video\.weibo|miaopai/i, 6);
        try {
            pickAllVideoUrlsFromText(((scope && scope.outerHTML) || "").slice(0, 400000), 6).forEach(u => {
                if (/sina|weibo|miaopai/i.test(u) && typeof pushVideo === "function") pushVideo(u, "");
            });
        } catch (_) {}
    }

    function collectXhsVideoUrls(scope, videos, seen, pushVideo) {
        collectCdnVideosInScope(scope, videos, seen, pushVideo, /xhscdn|xiaohongshu|sns-video/i, 6);
    }

    function collectTelegramVideoUrls(scope, videos, seen, pushVideo) {
        collectCdnVideosInScope(scope, videos, seen, pushVideo, /telegram|telesco\.pe/i, 6);
    }

    function collectPinterestVideoUrls(scope, videos, seen, pushVideo) {
        collectCdnVideosInScope(scope, videos, seen, pushVideo, /pinimg|pinterest/i, 4);
        try {
            document.querySelectorAll('meta[property="og:video"]').forEach(m => {
                if (m.content && typeof pushVideo === "function") pushVideo(m.content, "");
            });
        } catch (_) {}
    }

    function collectZhihuVideoUrls(scope, videos, seen, pushVideo) {
        collectCdnVideosInScope(scope, videos, seen, pushVideo, /zhimg|zhihu/i, 6);
    }

    function collectDailymotionVideoUrls(scope, videos, seen, pushVideo) {
        collectCdnVideosInScope(scope, videos, seen, pushVideo, /dmcdn|dailymotion/i, 3);
    }

    async function findAllRealVideosForPage() {
        const list = [];
        const seen = new Set();
        const push = (u) => {
            if (!u) return;
            u = decodeJsUrl(u).split(/["'\s]/)[0];
            if (!/^https?:\/\//i.test(u) || !/\.mp4|v\.redd\.it|video\.twimg/i.test(u)) return;
            if (/\.mpd|m3u8/i.test(u)) return;
            const k = u.split("?")[0];
            if (seen.has(k)) return;
            seen.add(k);
            list.push(u);
        };
        try {
            let scanHtml = "";
            if (isSinglePostContext()) scanHtml = (document.documentElement.innerHTML || "").slice(0, 2000000);
            if (scanHtml) pickAllVideoUrlsFromText(scanHtml, 12).forEach(push);
        } catch (_) {}
        if (/instagram\.com/i.test(location.hostname)) {
            const sc = (location.pathname.match(/\/(?:p|reel|reels|tv)\/([A-Za-z0-9_-]+)/) || [])[1];
            if (sc) {
                try {
                    const w = (typeof unsafeWindow !== "undefined" && unsafeWindow) ? unsafeWindow : window;
                    const r = await w.fetch("https://www.instagram.com/p/" + sc + "/?__a=1&__d=dis", {
                        credentials: "include", cache: "no-store",
                        headers: { "x-ig-app-id": "936619743392459", "Accept": "application/json" }
                    });
                    if (r.ok) {
                        const j = await r.json();
                        const walk = (o, d) => {
                            if (!o || d > 10) return;
                            if (Array.isArray(o)) return o.forEach(x => walk(x, d + 1));
                            if (typeof o !== "object") return;
                            if (Array.isArray(o.video_versions)) {
                                let best = null, bw = 0;
                                o.video_versions.forEach(x => {
                                    if (x && x.url && (x.width || 0) >= bw) { bw = x.width || 0; best = x.url; }
                                });
                                if (best) push(best);
                            }
                            if (Array.isArray(o.carousel_media)) o.carousel_media.forEach(cm => walk(cm, d + 1));
                            for (const k in o) {
                                if (k === "video_versions" || k === "carousel_media") continue;
                                walk(o[k], d + 1);
                            }
                        };
                        walk(j, 0);
                    }
                } catch (_) {}
            }
        }
        if (list.length) console.log("[UPMD] findAllRealVideos mobile:", list.length);
        return list;
    }

    function pruneNeighborMedia(data, scopeEl) {
        // 仅信息流裁剪「明确属于相邻帖」的媒体；拿不准则保留，避免同帖收录不全
        if (!data || isSinglePostContext()) return data;
        const root = (scopeEl && scopeEl.querySelectorAll) ? scopeEl : null;
        if (!root || root === document.body || root === document.documentElement) return data;

        let selfHtml = "";
        try { selfHtml = (root.outerHTML || "").slice(0, 900000); } catch (_) {}
        const selfLow = selfHtml.toLowerCase();

        // 相邻卡片 HTML（同级 article / post）
        let neighborHtml = "";
        try {
            const parent = root.parentElement;
            if (parent && parent.querySelectorAll) {
                const nodes = parent.querySelectorAll(
                    'article, [role="article"], shreddit-post, [data-testid="cellInnerDiv"], [data-pressable-container="true"]'
                );
                nodes.forEach(n => {
                    if (!n || n === root) return;
                    if (root.contains(n) || n.contains(root)) return;
                    try { neighborHtml += (n.outerHTML || "").slice(0, 200000); } catch (_) {}
                });
            }
        } catch (_) {}
        const neiLow = neighborHtml.toLowerCase();

        function urlHits(u, htmlLow, htmlRaw) {
            if (!u || !htmlLow) return false;
            try {
                const path = new URL(u, location.href).pathname;
                const parts = path.split("/").filter(Boolean);
                const tail = parts.slice(-2).join("/");
                const file = parts[parts.length - 1] || "";
                if (file.length > 10 && htmlLow.indexOf(file.toLowerCase()) >= 0) return true;
                if (tail && htmlLow.indexOf(tail.toLowerCase()) >= 0) return true;
                if (path.length > 12 && htmlLow.indexOf(path.toLowerCase()) >= 0) return true;
            } catch (_) {}
            return htmlRaw && htmlRaw.indexOf(String(u).slice(0, 64)) >= 0;
        }

        // 视频：blob / 已从 blob 升级 / 仅在本卡出现 → 保留；仅在相邻卡出现 → 丢弃；两边都没有 → 保留（多为本帖真链）
        if (Array.isArray(data.videos) && data.videos.length) {
            const keep = [];
            data.videos.forEach(v => {
                if (!v || !v.url) return;
                const u = String(v.url);
                if (/^blob:/i.test(u) || v.blobUrl || v.unresolved === false && v.blobUrl) {
                    keep.push(v);
                    return;
                }
                if (v.blobUrl) { keep.push(v); return; }
                const inSelf = urlHits(u, selfLow, selfHtml);
                const inNei = neighborHtml ? urlHits(u, neiLow, neighborHtml) : false;
                if (inNei && !inSelf) return; // 明确相邻帖
                keep.push(v);
            });
            // 仅当异常膨胀（>8）时截断，避免误伤同帖多视频
            data.videos = keep.slice(0, 8);
            if (data.videos.length !== (data.videos && keep.length)) {
                /* no-op */
            }
            console.log("[UPMD] prune videos keep", data.videos.length, "/ in", keep.length);
        }

        // 图片：仅丢「在相邻卡且不在本卡」的；本卡轮播图全部保留
        if (Array.isArray(data.images) && data.images.length > 2 && neighborHtml) {
            const imgs = data.images.filter(u => {
                if (!u) return false;
                const inSelf = urlHits(u, selfLow, selfHtml);
                const inNei = urlHits(u, neiLow, neighborHtml);
                if (inNei && !inSelf) return false;
                return true;
            });
            if (imgs.length) data.images = imgs.slice(0, 30);
        }
        return data;
    }

    async function mergeAllPageVideos(data, scopeEl) {
        if (!data) return data;
        if (!Array.isArray(data.videos)) data.videos = [];
        try {
            // Reddit 即使在 /comments/ 详情页也不能扫整页（侧栏/相关帖会污染）
            const single = isSinglePostContext() && platform !== "reddit";
            let more = [];
            if (single) {
                more = await findAllRealVideosForPage(null);
            } else {
                const root = (scopeEl && scopeEl.outerHTML && scopeEl !== document.body) ? scopeEl : null;
                const html = root ? (root.outerHTML || "").slice(0, 600000) : "";
                if (html && typeof pickAllVideoUrlsFromText === "function") {
                    more = pickAllVideoUrlsFromText(html, platform === "reddit" ? 4 : 8);
                }
            }
            more.forEach(u => {
                if (!u) return;
                const key = String(u).split("?")[0];
                if (data.videos.some(v => v && v.url && String(v.url).split("?")[0] === key)) return;
                data.videos.push({ url: u, poster: "" });
            });
            if (typeof dedupeVideos === "function") data.videos = dedupeVideos(data.videos).slice(0, 10);
            else data.videos = data.videos.slice(0, 10);
        } catch (e) {
            console.warn("[UPMD] mergeAllPageVideos", e);
        }
        try { pruneNeighborMedia(data, scopeEl); } catch (_) {}
        return data;
    }

    function buildWorkName(data, max) {
        max = max || 80;
        if (!data) return "post";
        const author = String(data.author || data.handle || "").replace(/^@/, "").replace(/\s+/g, " ").trim();
        let title = String(data.title || "").replace(/\s+/g, " ").trim();
        if (!title) {
            const t2 = String(data.text || "").replace(/\s+/g, " ").trim();
            title = t2 ? t2.slice(0, 40) : "";
        }
        let name = (author && title) ? (author + " - " + title) : (author || title || data.folderName || "post");
        return sanitizeFilename(name, max) || "post";
    }

    /** Ensure posters of videos also appear in images list. */
    function mergeVideoPosters(images, videos) {
        const out = Array.isArray(images) ? images.slice() : [];
        (videos || []).forEach(v => {
            if (v && v.poster && !out.includes(v.poster)) out.push(v.poster);
        });
        return out;
    }

    /**
     * 将点击元素收束到「单帖卡片」根节点，避免信息流相邻帖的图/视频被一并收录。
     */
    function resolvePostRoot(el) {
        const body = document.body;
        if (!el || el === body || el === document.documentElement) {
            // 无点击目标时：单帖页用主内容，信息流用视口内最佳帖
            try {
                const best = (typeof findBestPost === "function") ? findBestPost() : null;
                if (best && best !== body) return best;
            } catch (_) {}
            el = body;
        }
        try {
            if (platform === "x") {
                const a = el.closest && el.closest('article[data-testid="tweet"]');
                if (a) return a;
                const art = el.closest && el.closest("article");
                if (art) return art;
            } else if (platform === "threads") {
                const a = el.closest && (el.closest('[data-pressable-container="true"]') || el.closest('div[role="article"]'));
                if (a) return a;
            } else if (platform === "reddit") {
                const a = el.closest && (el.closest("shreddit-post") || el.closest("[data-testid='post-container']") || el.closest(".Post") || el.closest("article"));
                if (a) return a;
            } else if (platform === "instagram") {
                const dlg = el.closest && el.closest('[role="dialog"]');
                if (dlg) {
                    const art = dlg.querySelector("article");
                    return art || dlg;
                }
                const a = el.closest && el.closest("article");
                if (a) return a;
            } else if (platform === "facebook") {
                const dlg = el.closest && el.closest('[role="dialog"]');
                if (dlg) {
                    const art = dlg.querySelector('div[role="article"]');
                    return art || dlg;
                }
                const a = el.closest && el.closest('div[role="article"]');
                if (a) return a;
            } else if (platform === "tiktok") {
                const a = el.closest && (el.closest('[data-e2e="recommend-list-item-container"]') || el.closest('div[class*="DivItemContainer"]') || el.closest("article"));
                if (a) return a;
            } else if (platform === "weibo") {
                const a = el.closest && (el.closest(".vue-recycle-scroller__item-view") || el.closest(".wb-item") || el.closest(".card-wrap") || el.closest("article") || el.closest(".Feed_body"));
                if (a) return a;
            } else if (platform === "xiaohongshu") {
                const a = el.closest && (el.closest("section.note-item") || el.closest(".note-item") || el.closest(".feed-card") || el.closest("article"));
                if (a) return a;
            } else if (platform === "telegram") {
                const a = el.closest && (el.closest(".tgme_widget_message") || el.closest(".message") || el.closest("article"));
                if (a) return a;
            } else if (platform === "zhihu") {
                const a = el.closest && (el.closest(".List-item") || el.closest(".Card") || el.closest("article") || el.closest(".ContentItem"));
                if (a) return a;
            } else if (platform === "pinterest") {
                const a = el.closest && (el.closest("[data-test-id='pin']") || el.closest("div[data-grid-item]") || el.closest("article"));
                if (a) return a;
            } else if (platform === "csdn") {
                const a = el.closest && (el.closest("#content_views") || el.closest(".blog-content-box") || el.closest("article"));
                if (a) return a;
            }
        } catch (_) {}
        // 通用：最近的 article / role=article
        try {
            const g = el.closest && (el.closest('div[role="article"]') || el.closest("article") || el.closest("li") || el.closest("section"));
            if (g && g !== body && (g.querySelector("video, img, [data-testid]") || g.innerText.length > 20)) return g;
        } catch (_) {}
        return el;
    }

    /** 是否像「单帖详情页」（可用 og:video / 全页 JSON）；信息流则禁止扫整页 */
    function isSinglePostContext() {
        const p = location.pathname || "";
        const h = location.href || "";
        if (platform === "x") return /\/status\/\d+/i.test(p);
        if (platform === "threads") return /\/post\//i.test(p);
        if (platform === "reddit") return /\/comments\//i.test(p);
        if (platform === "instagram") return /\/(p|reel|reels|tv)\//i.test(p);
        if (platform === "facebook") {
            return /\/(posts|videos|watch|reel|reels|photo|permalink)\//i.test(p)
                || /story_fbid=|pfbid|permalink\.php|\/fbid=/i.test(h)
                || !!document.querySelector('[role="dialog"] article, [role="dialog"] [role="article"]');
        }
        if (platform === "tiktok") return /\/video\/\d+/i.test(p) || /\/@[^/]+\/video\//i.test(p);
        if (platform === "weibo") return /\/detail\/|weibo\.com\/\d+\/[A-Za-z0-9]+|m\.weibo\.cn\/(status|detail|comment)\//i.test(h);
        if (platform === "xiaohongshu") return /\/explore\/|\/discovery\/item\/|\/item\//i.test(p);
        if (platform === "zhihu") return /\/question\/|\/p\/|\/answer\/|\/zvideo\//i.test(p);
        if (platform === "pinterest") return /\/pin\//i.test(p);
        if (platform === "dailymotion") return /\/video\//i.test(p);
        if (platform === "telegram") return /\/s\//i.test(p) || /t\.me\/[^/]+\/\d+/i.test(h);
        if (platform === "csdn") return /\/article\/details\//i.test(p);
        // 有主内容对话框时也当详情
        try {
            if (document.querySelector('[role="dialog"] article, [role="dialog"] [data-testid="tweet"]')) return true;
        } catch (_) {}
        return false;
    }

    async function extractFromElement(el) {
        el = resolvePostRoot(el);
        let data;
        if (platform === "x") data = extractX(el);
        else if (platform === "threads") data = extractThreads(el);
        else if (platform === "reddit") data = extractReddit(el);
        else if (platform === "instagram") data = await extractInstagram(el);
        else if (platform === "facebook") data = extractFacebook(el);
        else if (platform === "pinterest") data = extractPinterest(el);
        else if (platform === "dailymotion") data = extractDailymotion(el);
        else if (platform === "tiktok") data = extractTikTok(el);
        else if (platform === "telegram") data = extractTelegram(el);
        else if (platform === "weibo") data = extractWeibo(el);
        else if (platform === "xiaohongshu") data = extractXiaohongshu(el);
        else if (platform === "csdn") data = extractCsdn(el);
        else if (platform === "zhihu") data = extractZhihu(el);
        else data = extractGeneric(el);
        try { await mergeAllPageVideos(data, el); } catch (e) { console.warn("[UPMD] merge", e); }
        try { pruneNeighborMedia(data, el); } catch (e) { console.warn("[UPMD] prune", e); }
        return data;
    }

    function extractX(article) {
        article = (article && article.closest && article.closest('article[data-testid="tweet"]')) || article || document.body;
        let author = "", handle = "", userUrl = "";
        const userNameEl = article.querySelector && article.querySelector('[data-testid="User-Name"]');
        if (userNameEl) {
            for (const a of userNameEl.querySelectorAll("a[href^='/']")) {
                const href = a.getAttribute("href") || "";
                if (/^\/[A-Za-z0-9_]+\/?$/.test(href) && !href.includes("/status/")) {
                    handle = href.replace(/\//g, "");
                    userUrl = "https://x.com/" + handle;
                    author = textOf(a.querySelector("span")) || textOf(a);
                    break;
                }
            }
        }
        if (!handle) {
            const m = location.pathname.match(/^\/([A-Za-z0-9_]+)\//);
            if (m && m[1] !== "i" && m[1] !== "home") handle = m[1];
        }
        const timeEl = article.querySelector && article.querySelector("time");
        const datetime = timeEl ? (timeEl.getAttribute("datetime") || "") : "";
        let text = "";
        if (article.querySelectorAll) {
            text = Array.from(article.querySelectorAll('[data-testid="tweetText"]')).map(textOf).filter(Boolean).join("\n\n");
        }
        if (!text && article.querySelector) {
            const t = article.querySelector('[data-testid="tweetText"]');
            text = textOf(t);
        }
        const images = [];
        const scope = article.querySelectorAll ? article : document;
        (article.querySelectorAll ? article : document).querySelectorAll("img").forEach(img => {
            let src = img.src || img.currentSrc || "";
            if (/pbs\.twimg\.com\/(media|ext_tw_video_thumb|amplify_video_thumb)/i.test(src)) {
                src = src.replace(/name=\w+/, "name=large");
                if (!src.includes("name=")) src += (src.includes("?") ? "&" : "?") + "name=large";
                if (!images.includes(src)) images.push(src);
            }
        });
        // page-wide fallback
        /* no page-wide image fallback */
        const links = [];
        (article.querySelectorAll ? article : document).querySelectorAll('a[href^="http"]').forEach(a => {
            if (!/x\.com|twitter\.com|t\.co\//i.test(a.href) && a.href.length > 12 && !links.includes(a.href)) links.push(a.href);
        });
        const videos = collectVideos(article);
        // also keep video poster thumbs already matched by pbs.twimg patterns
        const images2 = mergeVideoPosters(images, videos);
        let url = location.href.split("?")[0], statusId = "";
        const statusLink = article.querySelector && article.querySelector('a[href*="/status/"]');
        if (statusLink) {
            const m = (statusLink.getAttribute("href") || "").match(/\/status\/(\d+)/);
            if (m) { statusId = m[1]; url = absUrl((statusLink.getAttribute("href") || "").split("?")[0]); }
        }
        if (!statusId) {
            const m = location.pathname.match(/\/status\/(\d+)/);
            if (m) statusId = m[1];
        }
        // og:url fallback for real permalink
        if (!statusId || isHomeLikeUrl(url)) {
            const og = document.querySelector('meta[property="og:url"]');
            if (og && og.content && /\/status\/\d+/.test(og.content)) {
                url = og.content.split("?")[0];
                const mm = url.match(/\/status\/(\d+)/);
                if (mm) statusId = mm[1];
            }
        }
        const title = text ? text.split("\n")[0].slice(0, 80) : (author || handle || "推文");
        return {
            platform: "X", author, handle: handle ? "@" + handle.replace(/^@/, "") : "", userUrl,
            datetime, text, images: images2, links, videos, url, statusId,
            folderName: (handle || "user") + (statusId ? "-" + statusId : ""),
            title
        };
    }

    function extractThreads(el) {
        el = el || document.body;
        let author = "", handle = "", userUrl = "";
        const linksA = (el.querySelectorAll ? el : document).querySelectorAll('a[href*="/@"]');
        for (const a of linksA) {
            const m = (a.getAttribute("href") || "").match(/\/@([A-Za-z0-9._]+)/);
            if (m) {
                handle = "@" + m[1];
                userUrl = absUrl("/@" + m[1]);
                author = textOf(a) || m[1];
                break;
            }
        }
        const timeEl = (el.querySelector && el.querySelector("time")) || document.querySelector("time");
        const datetime = timeEl ? (timeEl.getAttribute("datetime") || textOf(timeEl)) : "";
        const texts = [];
        (el.querySelectorAll ? el : document).querySelectorAll('span[dir="auto"], div[dir="auto"]').forEach(node => {
            const t = textOf(node);
            if (t.length > 8 && !/^(关注|Follow|回复|Reply|分享|Share|赞|Like)/i.test(t)) {
                if (!texts.some(x => x.includes(t) || t.includes(x))) texts.push(t);
            }
        });
        texts.sort((a, b) => b.length - a.length);
        const text = texts.slice(0, 8).join("\n\n");
        const images = [];
        (el.querySelectorAll ? el : document).querySelectorAll("img").forEach(img => {
            const src = img.src || img.currentSrc;
            if (src && /cdninstagram|scontent|threads|fbcdn/i.test(src) && (img.naturalWidth > 40 || img.width > 40 || img.getBoundingClientRect().width > 40)) {
                if (!images.includes(src)) images.push(src);
            }
        });
        /* no page-wide image fallback */
        const links = [];
        (el.querySelectorAll ? el : document).querySelectorAll('a[href^="http"]').forEach(a => {
            if (!/threads\.(com|net)|instagram\.com|facebook\.com/i.test(a.href) && !links.includes(a.href)) links.push(a.href);
        });
        const videos = collectVideos(el);
        const images2 = mergeVideoPosters(images, videos);
        let url = location.href.split("?")[0];
        let statusId = "";
        const m = url.match(/\/post\/([A-Za-z0-9_-]+)/) || url.match(/\/t\/([A-Za-z0-9_-]+)/) ||
            url.match(/\/@[^/]+\/(post|t)\/([A-Za-z0-9_-]+)/);
        if (m) statusId = m[2] || m[1];
        // prefer permalink from element
        const fromEl = pickPermalinkFromEl(el);
        if (fromEl && !isHomeLikeUrl(fromEl)) {
            url = fromEl.split("?")[0];
            const mm = url.match(/\/(post|t)\/([A-Za-z0-9_-]+)/);
            if (mm) statusId = mm[2];
        } else {
            const og = document.querySelector('meta[property="og:url"]');
            if (og && og.content && /threads\.(com|net)/i.test(og.content)) {
                url = og.content.split("?")[0];
                const mm = url.match(/\/(post|t)\/([A-Za-z0-9_-]+)/);
                if (mm) statusId = mm[2];
            }
        }
        return {
            platform: "Threads", author, handle, userUrl, datetime, text, images: images2, links, videos, url, statusId,
            folderName: (handle || "user").replace("@", "") + (statusId ? "-" + statusId : "-" + Date.now()),
            title: text ? text.split("\n")[0].slice(0, 80) : (author || "Threads 帖子")
        };
    }

    function extractReddit(el) {
        const root = (el && el.closest && (el.closest("shreddit-post") || el.closest("[data-testid='post-container']"))) || el || document.body;
        let title = "";
        if (root.tagName === "SHREDDIT-POST") title = root.getAttribute("post-title") || root.getAttribute("title") || "";
        if (!title) {
            for (const sel of ["h1", "[slot='title']", "a[slot='title']", "h3", "[id*='post-title']", "a.title"]) {
                const t = root.querySelector && root.querySelector(sel);
                if (t && textOf(t).length > 2) { title = textOf(t); break; }
            }
        }
        if (!title) title = textOf(document.querySelector("h1")) || "";

        let author = "", handle = "", userUrl = "";
        if (root.tagName === "SHREDDIT-POST") {
            author = root.getAttribute("author") || "";
            if (author) handle = "u/" + author;
        }
        if (!author && root.querySelector) {
            for (const sel of ['a[href*="/user/"]', 'a[href*="/u/"]', "[data-testid='post_author_link']", "a.author"]) {
                const a = root.querySelector(sel);
                if (a) {
                    author = textOf(a);
                    const m = (a.getAttribute("href") || "").match(/\/(u|user)\/([^/?#]+)/);
                    if (m) { handle = "u/" + m[2]; userUrl = absUrl(a.getAttribute("href")); }
                    break;
                }
            }
        }

        let subreddit = "";
        if (root.tagName === "SHREDDIT-POST") {
            subreddit = root.getAttribute("subreddit-prefixed-name") || root.getAttribute("subreddit-name") || "";
            if (subreddit && !subreddit.startsWith("r/")) subreddit = "r/" + subreddit;
        }
        if (!subreddit && root.querySelector) {
            const subEl = root.querySelector('a[href*="/r/"]');
            if (subEl) {
                const m = (subEl.getAttribute("href") || textOf(subEl)).match(/r\/([^/\s]+)/);
                if (m) subreddit = "r/" + m[1];
            }
        }

        let datetime = "";
        if (root.tagName === "SHREDDIT-POST") datetime = root.getAttribute("created-timestamp") || "";
        const timeEl = root.querySelector && root.querySelector("time, faceplate-timeago time");
        if (!datetime && timeEl) datetime = timeEl.getAttribute("datetime") || textOf(timeEl);

        let text = "";
        if (root.querySelector) {
            for (const sel of ['[slot="text-body"]', ".usertext-body .md", "[data-testid='post-content'] .md", "div[data-click-id='text']"]) {
                const b = root.querySelector(sel);
                if (b && textOf(b).length > 5) { text = textOf(b); break; }
            }
        }
        if (!text) text = title;

        const images = [];
        function addImg(src) {
            if (!src || src.startsWith("data:")) return;
            src = String(src).replace(/&amp;/g, "&");
            if (/external-preview\.redd\.it/i.test(src)) return;
            if (/i\.redd\.it|preview\.redd\.it|i\.imgur\.com/i.test(src)) {
                if (!images.includes(src)) images.push(src);
            }
        }
        if (root.querySelectorAll) {
            root.querySelectorAll("img").forEach(img => addImg(img.src || img.currentSrc));
            root.querySelectorAll('a[href*="i.redd.it"], a[href*="preview.redd.it"]').forEach(a => addImg(a.href));
        }
        // 禁止扫整页 img，避免相邻帖图片

        const links = [];
        if (root.querySelectorAll) {
            root.querySelectorAll('a[href^="http"]').forEach(a => {
                if (!/reddit\.com|redd\.it/i.test(a.href) && a.href.length > 12 && !links.includes(a.href)) links.push(a.href);
            });
        }
        const videos = collectVideos(root);
        // v.redd.it poster via video
        const images2 = mergeVideoPosters(images, videos);

        let url = location.href.split("?")[0], statusId = "";
        if (root.tagName === "SHREDDIT-POST") {
            statusId = (root.getAttribute("id") || root.getAttribute("post-id") || "").replace(/^t3_/, "");
            const pl = root.getAttribute("permalink");
            if (pl) url = absUrl(pl);
        }
        if (!statusId) {
            const m = url.match(/\/comments\/([a-z0-9]+)/i);
            if (m) statusId = m[1];
        }
        if (!statusId || isHomeLikeUrl(url)) {
            const fromEl = pickPermalinkFromEl(root);
            if (fromEl) {
                url = fromEl.split("?")[0];
                const mm = url.match(/\/comments\/([a-z0-9]+)/i);
                if (mm) statusId = mm[1];
            }
        }

        const folderName = (handle || subreddit || "reddit").replace(/^u\//, "").replace(/^r\//, "") +
            (statusId ? "-" + statusId : "-" + Date.now());

        return {
            platform: "Reddit", author, handle, userUrl, subreddit, datetime,
            text, images: images2, links, videos, url, statusId, folderName,
            title: title || text.slice(0, 80) || "Reddit Post"
        };
    }

    function enrichReddit(data, el) {
        if (!data) return data;
        if (!(data.images || []).length) {
            const scope = (el && el.closest && el.closest("shreddit-post")) || el || null;
        if (!scope || !scope.querySelectorAll) return data;
            const more = [];
            if (scope.querySelectorAll) {
                scope.querySelectorAll("img").forEach(img => {
                    const src = img.src || img.currentSrc;
                    if (src && /redd\.it|imgur/i.test(src) && (img.naturalWidth > 40 || img.width > 40)) {
                        if (!more.includes(src)) more.push(src);
                    }
                });
            }
            if (more.length) data.images = more;
        }
        return data;
    }

    async function extractInstagram(el) {
        // Scope strictly to the clicked post card — never whole page
        let root = el;
        if (!root || root === document.body || root === document.documentElement) {
            root = document.querySelector('[role="dialog"] article') ||
                document.querySelector('[role="dialog"]') ||
                document.querySelector("article") ||
                document.body;
        }
        if (el && el.closest) {
            const art = el.closest("article") || el.closest('[role="dialog"]');
            if (art) root = art;
        }

        let author = "", handle = "", userUrl = "";
        const userA =
            root.querySelector("header a[href^='/']") ||
            root.querySelector('a[role="link"][href^="/"]');
        if (userA) {
            const href = (userA.getAttribute("href") || "").split("?")[0];
            const m = href.match(/^\/([A-Za-z0-9._]+)\/?$/);
            if (m && !["p", "reel", "reels", "stories", "explore", "accounts", "direct"].includes(m[1])) {
                handle = "@" + m[1];
                userUrl = absUrl("/" + m[1] + "/");
                author = textOf(userA) || m[1];
            }
        }
        if (!handle) {
            const m = location.pathname.match(/^\/([A-Za-z0-9._]+)\//);
            if (m && !["p", "reel", "reels", "stories", "explore"].includes(m[1])) handle = "@" + m[1];
        }

        // Caption only inside this post
        let text = "";
        const texts = [];
        root.querySelectorAll('h1, span[dir="auto"], div[dir="auto"], li[role="menuitem"] span').forEach(n => {
            const t = textOf(n);
            if (t.length > 12 && !/^(关注|Follow|分享|Share|赞|Like|评论|Comment|·)/i.test(t)) {
                if (!texts.some(x => x.includes(t) || t.includes(x))) texts.push(t);
            }
        });
        texts.sort((a, b) => b.length - a.length);
        text = texts.slice(0, 3).join("\n\n");
        if (!text && /\/(p|reel|reels)\//i.test(location.pathname)) {
            const ogDesc = document.querySelector('meta[property="og:description"]');
            if (ogDesc) text = ogDesc.content || "";
        }

        const images = [];
        // key: normalized identity (path without size tokens); value: best URL
        const bestByKey = new Map();

        function igKey(src) {
            try {
                const u = new URL(src, location.href);
                // path often encodes size; strip common size segments for identity
                let path = u.pathname
                    .replace(/\/s\d+x\d+\//g, "/")
                    .replace(/\/p\d+x\d+\//g, "/")
                    .replace(/\/\d+x\d+\//g, "/")
                    .replace(/\/v\/t[\d.]+-\d+\//, "/v/");
                // keep last meaningful filename segment
                const base = path.split("/").filter(Boolean).pop() || path;
                return base.split("?")[0];
            } catch {
                return String(src).split("?")[0];
            }
        }
        function igScore(src) {
            let s = 0;
            if (/\/1080|1080x|e35|s1080|s2048|s1440/i.test(src)) s += 5;
            if (/\/720|720x|s720/i.test(src)) s += 3;
            if (/\/640|640x|s640/i.test(src)) s += 2;
            if (/stp=|p\d+x\d+/i.test(src)) s -= 2;
            if (/s150x150|s320x320|s40x40|s50x50|s60x60|s64x64|s80x80|s100x100/i.test(src)) s -= 10;
            // longer query often = higher res params on IG CDN
            s += Math.min(3, Math.floor((src.length || 0) / 120));
            return s;
        }
        function isAvatarLike(img, src) {
            const alt = ((img && img.alt) || "").toLowerCase();
            if (/profile|user|avatar|的头像|profile picture/i.test(alt)) return true;
            if (/s150x150|s320x320|s40x40|s50x50|s60x60|s64x64|s80x80|s100x100/i.test(src)) return true;
            if (img) {
                const r = img.getBoundingClientRect();
                // only treat *visible* tiny squares as avatars; hidden carousel slides may be 0×0
                if (r.width > 0 && r.width < 96 && r.height > 0 && r.height < 96) return true;
            }
            return false;
        }
        function preferHigherRes(src) {
            if (!src) return src;
            // try bump common size tokens toward larger
            return src
                .replace(/\/s150x150\//g, "/s1080x1080/")
                .replace(/\/s320x320\//g, "/s1080x1080/")
                .replace(/\/s640x640\//g, "/s1080x1080/")
                .replace(/\/s750x750\//g, "/s1080x1080/");
        }
        function add(src, img) {
            if (!src || src.startsWith("data:")) return;
            if (!/cdninstagram|fbcdn|scontent|instagram\.com/i.test(src)) return;
            if (img && isAvatarLike(img, src)) return;
            // skip only clearly-visible tiny non-media (icons); allow 0-size (off-screen slides)
            if (img) {
                const r = img.getBoundingClientRect();
                if (r.width > 0 && r.width < 80 && r.height > 0 && r.height < 80) return;
            }
            src = preferHigherRes(src);
            const key = igKey(src);
            if (!key) return;
            const prev = bestByKey.get(key);
            if (!prev || igScore(src) > igScore(prev)) bestByKey.set(key, src);
        }
        function harvest(scope) {
            if (!scope || !scope.querySelectorAll) return;
            scope.querySelectorAll("img").forEach(img => {
                const src = img.currentSrc || img.src || "";
                add(src, img);
                const ss = img.getAttribute("srcset");
                if (ss) {
                    const parts = ss.split(",").map(s => s.trim().split(/\s+/)[0]).filter(Boolean);
                    // take several largest candidates from srcset, not only last
                    parts.slice(-4).forEach(p => add(p, img));
                }
            });
            scope.querySelectorAll("video").forEach(v => {
                if (v.poster) add(v.poster, null);
                const src = v.currentSrc || v.src;
                if (src && /cdninstagram|fbcdn|scontent/i.test(src)) {
                    // keep video URL in links later; poster already added
                }
            });
            // background-image on carousel tiles
            scope.querySelectorAll("[style*='background']").forEach(node => {
                const st = node.getAttribute("style") || "";
                const m = st.match(/url\(["']?([^"')]+)["']?\)/i);
                if (m) add(m[1], null);
            });
        }

        harvest(root);

        // Single-post page: og:image as seed if empty
        if (!bestByKey.size && /\/(p|reel|reels)\//i.test(location.pathname)) {
            const ogImage = document.querySelector('meta[property="og:image"]');
            if (ogImage && ogImage.content) add(ogImage.content, null);
        }

        // --- Carousel: IG only mounts ~1–3 slides in DOM. Click "Next" and re-harvest. ---
        async function collectCarousel() {
            const nextSel = [
                'button[aria-label="Next"]',
                'button[aria-label="下一步"]',
                'button[aria-label="次へ"]',
                'button[aria-label*="Next"]',
                'button[aria-label*="下一"]',
                '[aria-label="Next"]',
                '[aria-label="下一步"]'
            ].join(",");

            let nextBtn = root.querySelector(nextSel);
            if (!nextBtn) {
                // sometimes controls sit just outside article inside dialog
                const dlg = root.closest('[role="dialog"]') || document.querySelector('[role="dialog"]');
                if (dlg) nextBtn = dlg.querySelector(nextSel);
            }
            if (!nextBtn) return;

            // no hard image cap; stop when Next gone / hidden, or 2 steps with no new images
            // safetyCeil only prevents infinite loop if DOM never settles
            const safetyCeil = 80;
            let stable = 0;
            let lastCount = bestByKey.size;
            for (let i = 0; i < safetyCeil; i++) {
                nextBtn = (root.closest('[role="dialog"]') || root).querySelector(nextSel) ||
                    document.querySelector(nextSel);
                if (!nextBtn || nextBtn.disabled) break;
                // if button is hidden, stop
                const br = nextBtn.getBoundingClientRect();
                if (br.width < 1 && br.height < 1) break;

                try {
                    nextBtn.click();
                } catch (_) {
                    break;
                }
                await sleep(1300);
                harvest(root);
                const dlg = root.closest('[role="dialog"]');
                if (dlg) harvest(dlg);

                if (bestByKey.size === lastCount) {
                    stable++;
                    if (stable >= 2) break; // no new images for 2 steps
                } else {
                    stable = 0;
                    lastCount = bestByKey.size;
                }
            }
        }

        // Only walk carousel when we already see media (post open) or on /p/|/reel/
        const looksLikePost = /\/(p|reel|reels)\//i.test(location.pathname) ||
            !!root.querySelector('img[src*="cdninstagram"], img[src*="scontent"], video');
        if (looksLikePost) {
            try {
                showToast("解析轮播图片…");
                await collectCarousel();
            } catch (e) {
                console.warn("[UPMD] carousel", e);
            }
        }

        // rebuild images array sorted by quality
        const sorted = [...bestByKey.values()].sort((a, b) => igScore(b) - igScore(a));
        images.push(...sorted);

        // video + external links
        const videos = collectVideos(root);
        const images2 = mergeVideoPosters(images, videos);
        const links = [];
        videos.forEach(v => {
            if (v.url && !links.includes(v.url)) links.push(v.url);
        });
        root.querySelectorAll('a[href^="http"]').forEach(a => {
            if (!/instagram\.com|facebook\.com|meta\.com/i.test(a.href) && a.href.length > 12 && !links.includes(a.href)) {
                links.push(a.href);
            }
        });

        let statusId = "";
        const pm = location.pathname.match(/\/(p|reel|reels|tv)\/([A-Za-z0-9_-]+)/);
        if (pm) statusId = pm[2];
        if (!statusId) {
            const postA = root.querySelector('a[href*="/p/"], a[href*="/reel/"], a[href*="/tv/"]');
            if (postA) {
                const mm = (postA.getAttribute("href") || "").match(/\/(p|reel|reels|tv)\/([A-Za-z0-9_-]+)/);
                if (mm) statusId = mm[2];
            }
        }

        let postUrl = (function () {
            const postA = root.querySelector('a[href*="/p/"], a[href*="/reel/"], a[href*="/reels/"], a[href*="/tv/"]');
            if (postA) {
                const href = (postA.getAttribute("href") || "").split("?")[0];
                if (href && /\/(p|reel|reels|tv)\//.test(href)) return absUrl(href);
            }
            if (/\/(p|reel|reels|tv)\//i.test(location.pathname)) return location.href.split("?")[0];
            const fromEl = pickPermalinkFromEl(root);
            if (fromEl) return fromEl;
            const og = document.querySelector('meta[property="og:url"]');
            if (og && og.content && /instagram\.com\/(p|reel|reels|tv)\//i.test(og.content)) {
                return og.content.split("?")[0];
            }
            return location.href.split("?")[0];
        })();
        if (!statusId && postUrl) {
            const mm = postUrl.match(/\/(p|reel|reels|tv)\/([A-Za-z0-9_-]+)/);
            if (mm) statusId = mm[2];
        }

        const title = text ? text.split("\n")[0].slice(0, 80) : (author || handle || "Instagram");
        return {
            platform: "Instagram", author, handle, userUrl, datetime: "",
            text, images: images2, links, videos,
            url: postUrl,
            statusId,
            folderName: (handle || "ig").replace("@", "") + (statusId ? "-" + statusId : "-" + Date.now()),
            title
        };
    }

    function extractFacebook(el) {
        let root = el;
        if (!root || root === document.body || root === document.documentElement) {
            root = document.querySelector('[role="dialog"] div[role="article"]') ||
                document.querySelector('div[role="article"]') ||
                document.querySelector('[role="main"]') ||
                document.body;
        }
        if (el && el.closest) {
            const art = el.closest('div[role="article"]') || el.closest('[role="dialog"]');
            if (art) root = art;
        }

        let author = "", handle = "", userUrl = "";
        const nameA = root.querySelector('h2 a[role="link"], strong a[role="link"], a[role="link"][href*="facebook.com/"]');
        if (nameA) {
            author = textOf(nameA).split("\n")[0].trim();
            const href = nameA.getAttribute("href") || "";
            userUrl = absUrl(href.split("?")[0]);
            try {
                const u = new URL(userUrl);
                const seg = u.pathname.split("/").filter(Boolean)[0] || "";
                if (seg && !/^(posts|photos|videos|watch|reel|permalink|story|groups)$/i.test(seg)) {
                    handle = seg;
                }
            } catch (_) {}
        }

        let text = "";
        const message =
            root.querySelector('[data-ad-preview="message"]') ||
            root.querySelector('[data-ad-comet-preview="message"]') ||
            root.querySelector('div[dir="auto"][style*="text-align"]');
        if (message) text = textOf(message);
        if (!text) {
            const blocks = [];
            root.querySelectorAll('div[dir="auto"]').forEach(n => {
                const t = textOf(n);
                if (t.length > 15 && !/^(赞|Like|评论|Comment|分享|Share|关注|Follow)/i.test(t)) {
                    if (!blocks.some(x => x.includes(t) || t.includes(x))) blocks.push(t);
                }
            });
            blocks.sort((a, b) => b.length - a.length);
            text = blocks.slice(0, 4).join("\n\n");
        }
        if (!text && /facebook\.com|fb\.watch/i.test(location.hostname)) {
            const og = document.querySelector('meta[property="og:description"]');
            if (og) text = og.content || "";
        }
        // 展开后的全文（部分帖「查看更多」后有 data-ad-preview）
        if (!text || text.length < 20) {
            const expanded = root.querySelector('[data-ad-comet-preview="message"], [data-ad-preview="message"], div[data-testid="post_message"]');
            if (expanded) {
                const t = textOf(expanded);
                if (t.length > text.length) text = t;
            }
        }

        const images = [];
        const seen = new Set();
        function add(src) {
            if (!src || src.startsWith("data:") || seen.has(src)) return;
            if (!/scontent|fbcdn|facebook\.com\/.*\/t\d|fbsbx|fbcdn\.net/i.test(src)) return;
            // skip tiny emoji / icons
            seen.add(src);
            images.push(src);
        }
        root.querySelectorAll("img").forEach(img => {
            const r = img.getBoundingClientRect();
            const src = img.currentSrc || img.src || "";
            // skip avatars
            if (r.width > 0 && r.width < 90 && r.height < 90) return;
            add(src);
            const ss = img.getAttribute("srcset");
            if (ss) {
                const parts = ss.split(",").map(s => s.trim().split(/\s+/)[0]).filter(Boolean);
                if (parts.length) add(parts[parts.length - 1]);
            }
        });
        // background images in photo grid
        root.querySelectorAll("[style*='background']").forEach(node => {
            const st = node.getAttribute("style") || "";
            const m = st.match(/url\(["']?([^"')]+)["']?\)/i);
            if (m) add(m[1]);
        });
        if (!images.length) {
            const ogImage = document.querySelector('meta[property="og:image"]');
            if (ogImage && ogImage.content) add(ogImage.content);
        }

        let datetime = "";
        const timeA = root.querySelector('a[href*="/posts/"] abbr, a[href*="permalink"] abbr, span[id] a abbr');
        if (timeA) datetime = timeA.getAttribute("data-utime")
            ? new Date(parseInt(timeA.getAttribute("data-utime"), 10) * 1000).toISOString()
            : (timeA.getAttribute("title") || textOf(timeA));

        const videos = collectVideos(root);
        const images2 = mergeVideoPosters(images, videos);
        const links = [];
        videos.forEach(v => { if (v.url && !links.includes(v.url)) links.push(v.url); });

        let url = location.href.split("?")[0], statusId = "";
        const fromEl = pickPermalinkFromEl(root);
        if (fromEl) {
            url = fromEl;
        } else {
            const permalink = root.querySelector('a[href*="/posts/"], a[href*="permalink"], a[href*="/videos/"], a[href*="/reel/"], a[href*="pfbid"]');
            if (permalink) {
                const href = permalink.getAttribute("href") || "";
                url = /story_fbid=|pfbid|permalink\.php/i.test(href) ? absUrl(href.split("#")[0]) : absUrl(href.split("?")[0]);
            }
        }
        const idm = url.match(/\/posts\/(\d+)/) || url.match(/story_fbid=(\d+)/) || url.match(/\/videos\/(\d+)/) ||
            url.match(/\/reel\/(\d+)/) || url.match(/pfbid0([A-Za-z0-9]+)/);
        if (idm) statusId = idm[1];
        if (!statusId) {
            const og = document.querySelector('meta[property="og:url"]');
            if (og && og.content) {
                url = og.content.split("#")[0];
                const mm = url.match(/\/posts\/(\d+)/) || url.match(/story_fbid=(\d+)/) || url.match(/\/videos\/(\d+)/);
                if (mm) statusId = mm[1];
            }
        }

        // 标题：优先 og:title，再正文首行，再作者（保证 MD 文件名有意义）
        let title = "";
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle && ogTitle.content) title = ogTitle.content.split("|")[0].trim();
        if (!title && text) title = text.split("\n")[0].slice(0, 80);
        if (!title) title = author || handle || "Facebook Post";
        title = title.slice(0, 80);
        const folderName = (handle || author || "facebook").replace(/\s+/g, "_").slice(0, 40) +
            (statusId ? "-" + statusId : "-" + Date.now());

        return {
            platform: "Facebook", author, handle, userUrl, datetime,
            text, images: images2, links, videos, url, statusId, folderName, title
        };
    }

    function extractPinterest(el) {
        el = el || document.body;
        let title = "";
        const h1 = document.querySelector("h1");
        title = textOf(h1);
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (!title && ogTitle) title = ogTitle.content || "";
        let text = "";
        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) text = ogDesc.content || "";
        if (!text) {
            const desc = document.querySelector('[data-test-id="pin-description"], [data-test-id="truncated-description"]');
            text = textOf(desc);
        }
        let author = "";
        const auth = document.querySelector('[data-test-id="creator-profile-name"], a[href*="/"][data-test-id]');
        author = textOf(auth);
        const images = [];
        function add(src) {
            if (!src || src.startsWith("data:")) return;
            // prefer originals
            src = src.replace(/\/\d+x\//, "/originals/").replace(/\/\d+x\d+\//, "/originals/");
            if (/pinimg\.com/i.test(src) && !images.includes(src)) images.push(src);
        }
        const ogImage = document.querySelector('meta[property="og:image"]');
        if (ogImage && ogImage.content) add(ogImage.content);
        document.querySelectorAll('img[src*="pinimg"]').forEach(img => {
            const r = img.getBoundingClientRect();
            if (r.width > 60) add(img.src || img.currentSrc);
        });
        // closeup image
        const closeup = document.querySelector('[data-test-id="pin-closeup-image"] img, [data-test-id="closeup-image"] img');
        if (closeup) add(closeup.src || closeup.currentSrc);
        const videos = collectVideos(el);
        const images2 = mergeVideoPosters(images, videos);
        let statusId = "";
        let pinUrl = location.href.split("?")[0];
        const m = location.pathname.match(/\/pin\/(\d+)/);
        if (m) statusId = m[1];
        const fromEl = pickPermalinkFromEl(el);
        if (fromEl && /\/pin\//.test(fromEl)) {
            pinUrl = fromEl.split("?")[0];
            const mm = pinUrl.match(/\/pin\/(\d+)/);
            if (mm) statusId = mm[1];
        } else {
            const og = document.querySelector('meta[property="og:url"]');
            if (og && og.content && /\/pin\//.test(og.content)) {
                pinUrl = og.content.split("?")[0];
                const mm = pinUrl.match(/\/pin\/(\d+)/);
                if (mm) statusId = mm[1];
            }
        }
        return {
            platform: "Pinterest", author, handle: "", userUrl: "", datetime: "",
            text: text || title, images: images2, links: videos.map(v => v.url).filter(Boolean), videos,
            url: pinUrl, statusId,
            folderName: "pinterest" + (statusId ? "-" + statusId : "-" + Date.now()),
            title: title || text.slice(0, 80) || "Pinterest Pin"
        };
    }

    function extractDailymotion(el) {
        el = el || document.body;
        let title = document.title.replace(/\s*[-|].*$/, "").trim();
        const h1 = document.querySelector("h1");
        if (h1) title = textOf(h1) || title;
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle && ogTitle.content) title = ogTitle.content;
        let text = "";
        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) text = ogDesc.content || "";
        let author = "";
        const ch = document.querySelector('a[href*="/channel/"], [class*="Channel"] a');
        if (ch) author = textOf(ch);
        const images = [];
        const ogImage = document.querySelector('meta[property="og:image"]');
        if (ogImage && ogImage.content) images.push(ogImage.content);
        document.querySelectorAll("video").forEach(v => {
            if (v.poster && !images.includes(v.poster)) images.push(v.poster);
        });
        // poster images on page
        document.querySelectorAll('img[src*="dmcdn"], img[src*="dailymotion"]').forEach(img => {
            if (img.getBoundingClientRect().width > 100) {
                const s = img.src || img.currentSrc;
                if (s && !images.includes(s)) images.push(s);
            }
        });
        let statusId = "";
        const m = location.pathname.match(/\/video\/([a-zA-Z0-9]+)/) || location.pathname.match(/\/([a-zA-Z0-9]+)\/?$/);
        if (m) statusId = m[1];
        const videos = collectVideos(el);
        const images2 = mergeVideoPosters(images, videos);
        const links = videos.map(v => v.url).filter(Boolean);
        let dmUrl = location.href.split("?")[0];
        const og = document.querySelector('meta[property="og:url"]');
        if (og && og.content) dmUrl = og.content.split("?")[0];
        return {
            platform: "Dailymotion", author, handle: "", userUrl: "", datetime: "",
            text: text || title, images: images2, links, videos, url: dmUrl, statusId,
            folderName: "dailymotion" + (statusId ? "-" + statusId : "-" + Date.now()),
            title: title || "Dailymotion Video"
        };
    }

    function extractTikTok(el) {
        el = el || document.body;
        let author = "", handle = "", userUrl = "", text = "", title = "", statusId = "";
        let images = [];
        const videos = [];

        // 1) 内嵌 JSON：__UNIVERSAL_DATA_FOR_REHYDRATION__ / SIGI_STATE
        function tryParseJson(raw) {
            try { return JSON.parse(raw); } catch { return null; }
        }
        function walkFindItem(obj, depth) {
            if (!obj || depth > 12) return null;
            if (Array.isArray(obj)) {
                for (const x of obj) {
                    const f = walkFindItem(x, depth + 1);
                    if (f) return f;
                }
                return null;
            }
            if (typeof obj === "object") {
                if (obj.id && (obj.desc != null || obj.video || obj.author) && (obj.video || obj.music || obj.createTime)) {
                    return obj;
                }
                if (obj.itemInfo && obj.itemInfo.itemStruct) return obj.itemInfo.itemStruct;
                if (obj.itemStruct) return obj.itemStruct;
                for (const k of Object.keys(obj)) {
                    const f = walkFindItem(obj[k], depth + 1);
                    if (f) return f;
                }
            }
            return null;
        }

        let item = null;
        document.querySelectorAll('script#__UNIVERSAL_DATA_FOR_REHYDRATION__, script#SIGI_STATE, script[id*="SIGI"], script[type="application/json"]').forEach(s => {
            if (item) return;
            const j = tryParseJson(s.textContent || "");
            if (!j) return;
            item = walkFindItem(j, 0);
        });
        // 也扫普通 script 文本里的 itemStruct
        if (!item) {
            for (const s of document.querySelectorAll("script:not([src])")) {
                const t = s.textContent || "";
                if (t.length < 200 || t.length > 5e6) continue;
                if (!/itemStruct|"desc"/.test(t)) continue;
                const m = t.match(/\{"itemStruct":(\{.+?\})\s*,\s*"shareMeta"/);
                if (m) {
                    try {
                        item = JSON.parse(m[1]);
                        break;
                    } catch (_) {}
                }
            }
        }

        if (item) {
            text = (item.desc || "").trim();
            title = text ? text.split("\n")[0].slice(0, 80) : "";
            statusId = String(item.id || item.awemeId || "");
            if (item.author) {
                handle = item.author.uniqueId || item.author.unique_id || "";
                author = item.author.nickname || handle;
                if (handle) userUrl = "https://www.tiktok.com/@" + handle;
            }
            const cover = item.video && (item.video.cover || item.video.originCover || item.video.dynamicCover);
            if (cover && !images.includes(cover)) images.push(cover);
            const play = item.video && (item.video.playAddr || item.video.downloadAddr);
            const playUrl = typeof play === "string" ? play
                : (play && play.url_list && play.url_list[0]) || "";
            if (playUrl && !/^blob:/i.test(playUrl)) {
                videos.push({ url: playUrl, poster: cover || "" });
            }
        }

        // 2) meta / DOM 兜底
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const ogDesc = document.querySelector('meta[property="og:description"]');
        const ogImage = document.querySelector('meta[property="og:image"]');
        const ogVideo = document.querySelector('meta[property="og:video"]') ||
            document.querySelector('meta[property="og:video:url"]') ||
            document.querySelector('meta[property="og:video:secure_url"]');
        if (!title && ogTitle) title = (ogTitle.content || "").split("|")[0].trim();
        if (!text && ogDesc) text = ogDesc.content || "";
        if (!text) {
            const cap = document.querySelector('[data-e2e="browse-video-desc"], [data-e2e="video-desc"], [class*="Description"]');
            if (cap) text = textOf(cap);
        }
        if (!handle) {
            const m = location.pathname.match(/\/@([^/]+)/);
            if (m) {
                handle = m[1];
                userUrl = "https://www.tiktok.com/@" + handle;
                author = author || handle;
            }
        }
        if (!statusId) {
            const m = location.pathname.match(/\/video\/(\d+)/);
            if (m) statusId = m[1];
        }
        if (ogImage && ogImage.content && !images.includes(ogImage.content)) images.push(ogImage.content);
        document.querySelectorAll("video").forEach(v => {
            if (v.poster && !images.includes(v.poster)) images.push(v.poster);
            const src = v.currentSrc || v.src;
            if (src && !/^blob:/i.test(src) && !videos.some(x => x.url === src)) {
                videos.push({ url: absUrl(src), poster: v.poster || "" });
            }
        });
        if (ogVideo && ogVideo.content && !videos.some(x => x.url === ogVideo.content)) {
            videos.push({ url: ogVideo.content, poster: (ogImage && ogImage.content) || "" });
        }
        const images2 = mergeVideoPosters(images, videos);
        const pageUrl = (function () {
            const fromEl = pickPermalinkFromEl(el);
            if (fromEl) return fromEl;
            const og = document.querySelector('meta[property="og:url"]');
            if (og && og.content) return og.content.split("?")[0];
            if (/\/@[^/]+\/video\/\d+/.test(location.pathname)) return location.href.split("?")[0];
            return location.href.split("?")[0];
        })();
        if (!title) title = text ? text.split("\n")[0].slice(0, 80) : (author || handle || "TikTok");
        return {
            platform: "TikTok", author, handle: handle ? "@" + handle.replace(/^@/, "") : "", userUrl,
            datetime: "", text: text || title, images: images2,
            links: videos.map(v => v.url).filter(Boolean), videos, url: pageUrl, statusId,
            folderName: (handle || "tiktok").replace("@", "") + (statusId ? "-" + statusId : "-" + Date.now()),
            title: title.slice(0, 80)
        };
    }

    function extractTelegram(el) {
        // 仅公开页 t.me / telegram.me（非 web.telegram.org 客户端）
        el = el || document.body;
        let title = "", text = "", author = "", statusId = "";
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const ogDesc = document.querySelector('meta[property="og:description"]');
        const ogImage = document.querySelector('meta[property="og:image"]');
        const ogVideo = document.querySelector('meta[property="og:video"]') ||
            document.querySelector('meta[property="og:video:url"]');
        if (ogTitle) title = (ogTitle.content || "").trim();
        if (ogDesc) text = (ogDesc.content || "").trim();

        const msg = document.querySelector(".tgme_widget_message_text, .tgme_page_description, .js-message_text");
        if (msg && textOf(msg).length > text.length) text = textOf(msg);
        if (!title) title = textOf(document.querySelector(".tgme_page_title, .tgme_channel_info_header_title")) || document.title;

        const authorEl = document.querySelector(".tgme_page_title, .tgme_channel_info_header_title, .tgme_widget_message_owner_name");
        if (authorEl) author = textOf(authorEl).split("\n")[0];

        const images = [];
        function add(src) {
            if (!src || src.startsWith("data:") || images.includes(src)) return;
            images.push(absUrl(src));
        }
        if (ogImage && ogImage.content) add(ogImage.content);
        document.querySelectorAll(".tgme_widget_message_photo_wrap, a.tgme_widget_message_photo_wrap").forEach(a => {
            const st = a.getAttribute("style") || "";
            const m = st.match(/url\(['"]?([^'")]+)['"]?\)/);
            if (m) add(m[1]);
        });
        document.querySelectorAll("img").forEach(img => {
            const r = img.getBoundingClientRect();
            if (r.width > 80) add(img.currentSrc || img.src);
        });

        const videos = collectVideos(el);
        if (ogVideo && ogVideo.content && !videos.some(v => v.url === ogVideo.content)) {
            videos.push({ url: ogVideo.content, poster: (ogImage && ogImage.content) || "" });
        }
        // 公开页上的 video poster
        document.querySelectorAll(".tgme_widget_message_video_thumb, video").forEach(n => {
            const st = n.getAttribute("style") || "";
            const m = st.match(/url\(['"]?([^'")]+)['"]?\)/);
            if (m) add(m[1]);
            if (n.poster) add(n.poster);
        });

        const images2 = mergeVideoPosters(images, videos);
        let pageUrl = location.href.split("?")[0];
        const m = location.pathname.match(/^\/([^/]+)\/(\d+)/);
        if (m) {
            statusId = m[2];
            pageUrl = "https://t.me/" + m[1] + "/" + m[2];
            if (!author) author = m[1];
        }
        if (!title) title = text ? text.split("\n")[0].slice(0, 80) : (author || "Telegram");
        return {
            platform: "Telegram", author, handle: author ? "@" + String(author).replace(/\s+/g, "") : "",
            userUrl: author ? "https://t.me/" + String(author).replace(/^@/, "").split(/\s/)[0] : "",
            datetime: "", text: text || title, images: images2,
            links: videos.map(v => v.url).filter(Boolean), videos, url: pageUrl, statusId,
            folderName: (author || "telegram").replace(/\s+/g, "_").slice(0, 40) +
                (statusId ? "-" + statusId : "-" + Date.now()),
            title: String(title).slice(0, 80)
        };
    }

    // ---------- 微博 / 小红书 / CSDN / 知乎 ----------
    function extractWeibo(el) {
        el = el || document.body;
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const ogDesc = document.querySelector('meta[property="og:description"]');
        const ogImage = document.querySelector('meta[property="og:image"]');
        let author = "", text = "", title = "", statusId = "";
        const nick = document.querySelector('[class*="head_name"], .username, a[class*="name"], .woo-font');
        if (nick) author = textOf(nick).split("\n")[0];
        const detail = document.querySelector('[class*="detail_wbtext"], [class*="wbpro-feed-content"], [class*="Feed_body"], [node-type="feed_list_content"]');
        if (detail) text = textOf(detail);
        if (!text && ogDesc) text = ogDesc.content || "";
        if (ogTitle) title = (ogTitle.content || "").trim();
        let m = location.href.match(/weibo\.com\/\d+\/([A-Za-z0-9]+)/) ||
            location.pathname.match(/\/detail\/(\d+)/) ||
            location.pathname.match(/\/status\/(\d+)/) ||
            location.pathname.match(/\/(\d{10,})/);
        if (m) statusId = m[1];
        const images = [];
        function add(src) {
            if (!src || /^data:/.test(src) || images.includes(src)) return;
            if (/avatar|face|icon|emoji|sprite|logo|sinaimg\.cn\/default/i.test(src)) return;
            src = String(src).replace(/\/orj360\//, "/large/").replace(/\/thumb\d+\//, "/large/")
                .replace(/\/bmiddle\//, "/large/").replace(/\/mw\d+\//, "/large/");
            if (!images.includes(src)) images.push(absUrl(src));
        }
        if (ogImage && ogImage.content) add(ogImage.content);
        (el.querySelectorAll ? el : document).querySelectorAll("img").forEach(img => {
            const r = img.getBoundingClientRect();
            if (r.width > 0 && r.width < 60) return;
            add(img.currentSrc || img.src || img.getAttribute("data-src"));
        });
        const videos = collectVideos(el);
        document.querySelectorAll('meta[property="og:video"], meta[property="og:video:url"]').forEach(n => {
            const u = (n.content || "").trim();
            if (u && !/^blob:/i.test(u) && !videos.some(v => v.url === u)) {
                videos.push({ url: absUrl(u), poster: (ogImage && ogImage.content) || "" });
            }
        });
        const images2 = mergeVideoPosters(images, videos);
        if (!title) title = text ? text.split("\n")[0].slice(0, 80) : (author || "微博");
        if (!author && title) author = title.split(/[-_|]/)[0].trim();
        return {
            platform: "Weibo", author, handle: "", userUrl: "",
            datetime: "", text: text || title, images: images2, links: [], videos,
            url: location.href.split("?")[0], statusId,
            folderName: "weibo" + (statusId ? "-" + statusId : "-" + Date.now()),
            title: String(title).slice(0, 80)
        };
    }

    function extractXiaohongshu(el) {
        el = el || document.body;
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const ogDesc = document.querySelector('meta[property="og:description"]');
        const ogImage = document.querySelector('meta[property="og:image"]');
        let title = (ogTitle && ogTitle.content) || document.title || "";
        title = String(title).replace(/\s*-\s*小红书.*/, "").trim();
        let text = (ogDesc && ogDesc.content) || "";
        let author = "";
        const authorEl = document.querySelector('.author-wrapper .username, .user-name, [class*="author"] .name, a.name, .username');
        if (authorEl) author = textOf(authorEl).split("\n")[0];
        const desc = document.querySelector('#detail-desc, .desc, [class*="NoteContent"], [class*="note-text"], .title');
        if (desc && textOf(desc).length > text.length) text = textOf(desc);
        let statusId = "";
        const m = location.pathname.match(/\/explore\/([a-zA-Z0-9]+)/) ||
            location.pathname.match(/\/discovery\/item\/([a-zA-Z0-9]+)/) ||
            location.pathname.match(/\/([a-f0-9]{16,24})/);
        if (m) statusId = m[1];
        const images = [];
        function add(src) {
            if (!src || /^data:/.test(src) || images.includes(src)) return;
            if (/avatar|icon|logo|emoji|sprite/i.test(src)) return;
            images.push(absUrl(src));
        }
        if (ogImage && ogImage.content) add(ogImage.content);
        document.querySelectorAll('meta[property="og:image"]').forEach(meta => add(meta.content));
        (el.querySelectorAll ? el : document).querySelectorAll("img").forEach(img => {
            const r = img.getBoundingClientRect();
            if (r.width > 0 && r.width < 80) return;
            const s = img.currentSrc || img.src || img.getAttribute("data-src") || "";
            if (/xhscdn|sns-webpic|xiaohongshu|ci\.xiaohongshu/i.test(s) || r.width > 120) add(s);
        });
        const videos = collectVideos(el);
        document.querySelectorAll('meta[property="og:video"], meta[property="og:video:url"]').forEach(meta => {
            const u = (meta.content || "").trim();
            if (u && !/^blob:/i.test(u) && !videos.some(v => v.url === u)) {
                videos.push({ url: absUrl(u), poster: (ogImage && ogImage.content) || "" });
            }
        });
        const images2 = mergeVideoPosters(images, videos);
        if (!title) title = text ? text.split("\n")[0].slice(0, 80) : "小红书笔记";
        return {
            platform: "Xiaohongshu", author, handle: "", userUrl: "",
            datetime: "", text: text || title, images: images2, links: [], videos,
            url: location.href.split("?")[0], statusId,
            folderName: "xhs" + (statusId ? "-" + statusId.slice(0, 16) : "-" + Date.now()),
            title: String(title).slice(0, 80)
        };
    }

    function extractCsdn(el) {
        el = el || document.body;
        const titleEl = document.querySelector("#articleContentId, h1.title-article, h1");
        let title = textOf(titleEl) || document.title || "CSDN";
        title = title.replace(/\s*-\s*CSDN.*/, "").replace(/\s*-\s*博客.*/, "").trim();
        let author = "";
        const au = document.querySelector(".follow-nickName, a.follow-nickName, #uid, .user-info .name, .article-info-box .name");
        if (au) author = textOf(au).split("\n")[0];
        const timeEl = document.querySelector(".time, .blog-postTime, span.time");
        const datetime = timeEl ? textOf(timeEl) : "";
        let text = "";
        const content = document.querySelector("#content_views, #article_content, .blog-content-box, article .markdown_views");
        if (content) text = textOf(content).slice(0, 12000);
        if (!text) {
            const ogDesc = document.querySelector('meta[property="og:description"]');
            if (ogDesc) text = ogDesc.content || "";
        }
        const images = [];
        function add(src) {
            if (!src || /^data:/.test(src) || images.includes(src)) return;
            if (/avatar|icon|logo|emoji|badge|csdnimg\.cn\/release/i.test(src)) return;
            images.push(absUrl(src));
        }
        const ogImage = document.querySelector('meta[property="og:image"]');
        if (ogImage && ogImage.content) add(ogImage.content);
        const scope = content || el;
        (scope.querySelectorAll ? scope : document).querySelectorAll("img").forEach(img => {
            const r = img.getBoundingClientRect();
            if (r.width > 0 && r.width < 50) return;
            add(img.currentSrc || img.src || img.getAttribute("data-src"));
        });
        const videos = collectVideos(scope);
        let statusId = "";
        const m = location.pathname.match(/\/article\/details\/(\d+)/) || location.pathname.match(/\/(\d{6,})/);
        if (m) statusId = m[1];
        const images2 = mergeVideoPosters(images, videos);
        return {
            platform: "CSDN", author, handle: "", userUrl: author ? "" : "",
            datetime, text: text || title, images: images2, links: [], videos,
            url: location.href.split("?")[0], statusId,
            folderName: "csdn" + (statusId ? "-" + statusId : "-" + Date.now()),
            title: String(title).slice(0, 80)
        };
    }

    function extractZhihu(el) {
        el = el || document.body;
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const ogDesc = document.querySelector('meta[property="og:description"]');
        const ogImage = document.querySelector('meta[property="og:image"]');
        let title = (ogTitle && ogTitle.content) || document.title || "";
        title = String(title).replace(/\s*-\s*知乎.*/, "").trim();
        let author = "";
        const au = document.querySelector('.AuthorInfo-name, .UserLink-link, meta[itemprop="name"]');
        if (au) author = (au.content || textOf(au)).split("\n")[0];
        let text = "";
        const rich = document.querySelector('.Post-RichText, .RichContent-inner, .RichText, .QuestionRichText, article .RichText');
        if (rich) text = textOf(rich).slice(0, 12000);
        if (!text && ogDesc) text = ogDesc.content || "";
        let statusId = "";
        let m = location.pathname.match(/\/p\/(\d+)/) ||
            location.pathname.match(/\/question\/(\d+)/) ||
            location.pathname.match(/\/answer\/(\d+)/);
        if (m) statusId = m[1];
        const images = [];
        function add(src) {
            if (!src || /^data:/.test(src) || images.includes(src)) return;
            if (/avatar|icon|logo|emoji|sprite|zhimg\.com\/default/i.test(src)) return;
            // prefer origin
            src = String(src).replace(/_r\.jpg/, ".jpg").replace(/\/\d+\/v2-/, "/v2-");
            if (!images.includes(src)) images.push(absUrl(src));
        }
        if (ogImage && ogImage.content) add(ogImage.content);
        const scope = rich || el;
        (scope.querySelectorAll ? scope : document).querySelectorAll("img").forEach(img => {
            const r = img.getBoundingClientRect();
            if (r.width > 0 && r.width < 60) return;
            add(img.currentSrc || img.src || img.getAttribute("data-actualsrc") || img.getAttribute("data-src"));
        });
        const videos = collectVideos(scope);
        document.querySelectorAll('meta[property="og:video"]').forEach(n => {
            const u = (n.content || "").trim();
            if (u && !videos.some(v => v.url === u)) videos.push({ url: absUrl(u), poster: "" });
        });
        const images2 = mergeVideoPosters(images, videos);
        const timeEl = document.querySelector('time, .ContentItem-time, meta[itemprop="dateModified"]');
        const datetime = timeEl ? (timeEl.getAttribute("datetime") || timeEl.content || textOf(timeEl)) : "";
        return {
            platform: "Zhihu", author, handle: "", userUrl: "",
            datetime, text: text || title, images: images2, links: [], videos,
            url: location.href.split("?")[0], statusId,
            folderName: "zhihu" + (statusId ? "-" + statusId : "-" + Date.now()),
            title: String(title).slice(0, 80)
        };
    }

    function extractGeneric(el) {
        const scope = (el && el.querySelectorAll) ? el : document.body;
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const ogDesc = document.querySelector('meta[property="og:description"]');
        const ogImage = document.querySelector('meta[property="og:image"]');
        const title = (ogTitle && ogTitle.content) || document.title || "post";
        let text = "";
        if (ogDesc && ogDesc.content) text = ogDesc.content;
        if (!text || text.length < 20) {
            const main = document.querySelector("article") || document.querySelector("main") || scope;
            text = textOf(main).slice(0, 5000);
        }
        const images = [];
        const seen = new Set();
        function add(src) {
            if (!src || src.startsWith("data:") || seen.has(src)) return;
            if (/avatar|sprite|emoji|icon|logo|pixel|1x1/i.test(src)) return;
            seen.add(src);
            images.push(absUrl(src));
        }
        if (ogImage && ogImage.content) add(ogImage.content);
        document.querySelectorAll('meta[property="og:image"]').forEach(m => add(m.content));
        scope.querySelectorAll("img").forEach(img => {
            const r = img.getBoundingClientRect();
            if (r.width > 0 && r.width < 100) return;
            add(img.currentSrc || img.src);
        });
        const videos = collectVideos(scope);
        const images2 = mergeVideoPosters(images, videos);
        let pageUrl = location.href.split("?")[0];
        const ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl && ogUrl.content) pageUrl = ogUrl.content.split("?")[0];
        else {
            const can = document.querySelector('link[rel="canonical"]');
            if (can && can.href) pageUrl = can.href.split("?")[0];
        }
        return {
            platform: "Web", author: "", handle: "", userUrl: "", datetime: "",
            text, images: images2, links: videos.map(v => v.url).filter(Boolean), videos,
            url: pageUrl, statusId: "",
            folderName: "web-" + Date.now(), title: (title || "post").slice(0, 80)
        };
    }

    function buildMarkdown(data, localImages) {
        const lines = [];
        const authorLine = data.author
            ? (data.handle ? `${data.author} (${data.handle})` : data.author)
            : (data.handle || "");
        lines.push("---");
        lines.push(`title: "${(data.title || "").replace(/"/g, '\\"')}"`);
        if (authorLine) lines.push(`author: "${authorLine.replace(/"/g, '\\"')}"`);
        lines.push(`source: "${data.url}"`);
        if (data.datetime) {
            try {
                const d = new Date(data.datetime);
                if (!isNaN(d.getTime())) lines.push(`published: ${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`);
                else lines.push(`published: ${data.datetime}`);
            } catch { lines.push(`published: ${data.datetime}`); }
        }
        lines.push(`saved: ${todayStr()}`);
        lines.push(`type: post`);
        lines.push(`tags: [${(data.platform || "web").toLowerCase()}, post]`);
        if (data.subreddit) lines.push(`subreddit: ${data.subreddit}`);
        lines.push("---");
        lines.push("");
        lines.push(`# ${data.title || "Post"}`);
        lines.push("");
        if (authorLine) {
            lines.push(data.userUrl
                ? `**作者：** ${data.author || ""} ([${data.handle}](${data.userUrl}))`
                : `**作者：** ${authorLine}`);
        }
        if (data.datetime) lines.push(`**日期：** ${formatCNDate(data.datetime) || data.datetime}`);
        if (data.subreddit) lines.push(`**版块：** ${data.subreddit}`);
        lines.push(`**来源：** ${data.url}`);
        lines.push("");
        lines.push("---");
        lines.push("");
        if (data.text && data.text !== data.title) {
            lines.push(data.text);
            lines.push("");
        }
        if (data.images && data.images.length) {
            lines.push("## 图片");
            lines.push("");
            data.images.forEach((src, i) => {
                const remote = src || "";
                // 预测/实际本地文件名：优先 localImages，否则按作品名生成（方便与下载文件对齐）
                let localBase = "";
                if (Array.isArray(localImages) && localImages[i]) {
                    localBase = String(localImages[i]).replace(/^\.\//, "").split("/").pop();
                } else if (localImages === true || localImages == null) {
                    // 与下载逻辑一致的命名：单图=作品名，多图=作品名_01
                    const work = buildWorkName(data, 80);
                    const ext = (remote.match(/\.(png|jpe?g|webp|gif)(?:\?|$)/i) || [, "jpg"])[1]
                        .toLowerCase().replace("jpeg", "jpg");
                    localBase = data.images.length === 1
                        ? work + "." + ext
                        : work + "_" + pad2(i + 1) + "." + ext;
                }
                // Obsidian 嵌入 + 标准 MD 本地 + 外链备份（三者并存）
                if (localBase) {
                    lines.push(`![[${localBase}]]`);
                    lines.push(`![图片 ${i + 1}](${localBase})`);
                }
                if (remote) {
                    lines.push(`![图片 ${i + 1} 外链](${remote})`);
                }
                lines.push("");
            });
        }
        if (data.videos && data.videos.length) {
            lines.push("## 视频");
            lines.push("");
            data.videos.forEach((v, i) => {
                const n = i + 1;
                const work = buildWorkName(data, 80);
                const vlabel = data.videos.length === 1 ? work : work + "_视频" + pad2(n);
                // 本地文件名约定 + 外链
                if (v.poster) {
                    const pExt = (v.poster.match(/\.(png|jpe?g|webp|gif)(?:\?|$)/i) || [, "jpg"])[1]
                        .toLowerCase().replace("jpeg", "jpg");
                    const pLocal = vlabel + "_预览." + pExt;
                    lines.push(`![[${pLocal}]]`);
                    lines.push(`![视频预览 ${n}](${pLocal})`);
                    lines.push(`![视频预览 ${n} 外链](${v.poster})`);
                }
                if (v.url) {
                    lines.push(`[视频 ${n} 本地约定](${vlabel}.mp4)`);
                    lines.push(`[视频 ${n} 外链](${v.url})`);
                }
                lines.push("");
            });
        }
        if (data.links && data.links.length) {
            lines.push("## 链接");
            lines.push("");
            data.links.forEach(l => lines.push(`- ${l}`));
            lines.push("");
        }
        return lines.join("\n");
    }

    function fetchBlob(url, timeoutMs = 12000) {
        const budget = Math.max(12000, Number(timeoutMs) || 0);
        return new Promise((resolve, reject) => {
            let done = false;
            const timer = setTimeout(() => { if (!done) { done = true; reject(new Error("超时")); } }, budget);
            const finish = (fn) => (arg) => { if (done) return; done = true; clearTimeout(timer); fn(arg); };

            const isRedditCdn = /v\.redd\.it/i.test(url);
            const headers = isRedditCdn
                ? { "Referer": "https://www.reddit.com/", "Origin": "https://www.reddit.com", "Accept": "*/*" }
                : { "Referer": (typeof location !== "undefined" ? location.href : "https://www.reddit.com/"), "Accept": "*/*" };

            const tryGm = () => new Promise((res, rej) => {
                if (typeof GM_xmlhttpRequest !== "function") {
                    rej(new Error("无 GM_xmlhttpRequest"));
                    return;
                }
                GM_xmlhttpRequest({
                    method: "GET",
                    url,
                    responseType: "blob",
                    timeout: budget,
                    headers,
                    onload: (r) => {
                        if (!(r.status >= 200 && r.status < 300 && r.response)) {
                            rej(new Error("HTTP " + r.status));
                            return;
                        }
                        const blob = r.response;
                        const ct = String(blob.type || "").toLowerCase();
                        if ((ct.indexOf("xml") >= 0 || ct.indexOf("text/") >= 0) && blob.size < 50000) {
                            rej(new Error("非媒体 " + ct + " " + blob.size));
                            return;
                        }
                        // AccessDenied XML 有时 type 为空
                        if (blob.size < 8000 && isRedditCdn) {
                            const fr = new FileReader();
                            fr.onload = () => {
                                const s = String(fr.result || "");
                                if (/AccessDenied|Access Denied/i.test(s)) rej(new Error("AccessDenied"));
                                else res(blob);
                            };
                            fr.onerror = () => res(blob);
                            try { fr.readAsText(blob.slice(0, 4000)); } catch (_) { res(blob); }
                            return;
                        }
                        res(blob);
                    },
                    onerror: () => rej(new Error("网络错误")),
                    ontimeout: () => rej(new Error("超时"))
                });
            });

            const tryFetch = () => {
                if (isRedditCdn) return Promise.reject(new Error("reddit skip page fetch"));
                return fetch(url, { credentials: "omit" })
                    .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.blob(); });
            };

            tryGm()
                .catch((e1) => {
                    // 再试一次页面 referer
                    if (isRedditCdn && typeof GM_xmlhttpRequest === "function") {
                        return new Promise((res, rej) => {
                            GM_xmlhttpRequest({
                                method: "GET", url, responseType: "blob", timeout: budget,
                                headers: { "Referer": "https://www.reddit.com/", "Accept": "*/*" },
                                onload: (r) => {
                                    if (r.status >= 200 && r.status < 300 && r.response && r.response.size > 50000) res(r.response);
                                    else rej(e1);
                                },
                                onerror: () => rej(e1),
                                ontimeout: () => rej(e1)
                            });
                        });
                    }
                    return tryFetch();
                })
                .then(finish(resolve))
                .catch(finish(reject));
        });
    }

    function extFromBlob(blob, url) {
        const t = (blob && blob.type) || "";
        if (t.includes("mp4") || t.includes("mpeg4")) return "mp4";
        if (t.includes("webm")) return "webm";
        if (t.includes("quicktime") || t.includes("mov")) return "mov";
        if (t.includes("png")) return "png";
        if (t.includes("webp")) return "webp";
        if (t.includes("gif")) return "gif";
        if (t.includes("jpeg") || t.includes("jpg")) return "jpg";
        const m = (url || "").match(/\.(mp4|webm|mov|m4v|png|jpe?g|webp|gif)(?:\?|$)/i);
        if (m) return m[1].toLowerCase().replace("jpeg", "jpg").replace("m4v", "mp4");
        return "jpg";
    }

    async function downloadZip(data) {
        try { data = await ensureVideosForDownload(data); } catch (_) {}
        // 顺序：先写好「本地+外链」MD → 浏览器本地下载全部媒体
        // 一律浏览器本地下载，不经 1DM
        const workName = buildWorkName(data, 80);
        const base = buildWorkName(data, 80);
        // 图片 / 视频 URL 去重，避免同一文件触发多次下载确认
        const imgs = dedupeUrls(data.images || []);
        const vids = dedupeVideos(data.videos || []);
        const localNames = new Array(imgs.length).fill(null);
        const also1DM = false; // 一律浏览器直下，不推 1DM

        let ok = 0, fail = 0, vok = 0, vfail = 0;

        // 预先生成本地文件名（与实际下载一致），写入 MD
        for (let i = 0; i < imgs.length; i++) {
            const extGuess = ((imgs[i].match(/\.(png|jpe?g|webp|gif)(?:\?|$)/i) || [])[1] || "jpg")
                .toLowerCase().replace("jpeg", "jpg");
            localNames[i] = imgs.length === 1
                ? workName + "." + extGuess
                : workName + "_" + pad2(i + 1) + "." + extGuess;
        }

        // ① MD：开头只写剪贴板（或轻量落盘一次），真正带 .txt 的落盘统一放到媒体结束后，避免多份 txt
        const hasVideo = (vids || []).some(v => v && v.url && !/^blob:/i.test(v.url));
        const deferMdFile = isAndroid() || platform === "facebook" || platform === "instagram";
        showToast(deferMdFile ? "① 已复制 Markdown，媒体后再保存文件…" : "① 下载 Markdown…");
        let mdBody = "";
        try {
            mdBody = "\ufeff" + buildMarkdown(data, localNames);
            if (deferMdFile) {
                // 仅剪贴板，避免和视频抢下载槽、避免重复 txt
                saveMarkdownFile(mdBody, workName, { clipboardOnly: true });
                await sleep(300);
            } else {
                // 桌面：只下 .md，不附带 .txt
                saveMarkdownFile(mdBody, workName, { withTxt: false });
                await sleep(700);
            }
        } catch (e) {
            console.warn("[UPMD] md first", e);
            showToast("MD 触发失败，将继续下媒体（可点「复制 Markdown」）", 3000);
        }

        // ② 图片：始终浏览器本地下载；直链额外推 1DM
        for (let i = 0; i < imgs.length; i++) {
            showToast(`② 下载图片 ${i + 1}/${imgs.length}…`);
            try {
                const blob = await fetchBlob(imgs[i], 20000);
                const ext = extFromBlob(blob, imgs[i]);
                const name = imgs.length === 1
                    ? workName + "." + ext
                    : workName + "_" + pad2(i + 1) + "." + ext;
                localNames[i] = name;
                // 浏览器直下
                triggerDownload(blob, name, { also1DM: also1DM && isDirectMediaUrl(imgs[i]) });
                ok++;
                await sleep(isAndroid() ? 900 : 600);
            } catch (e) {
                console.warn("[UPMD] img", e);
                // fetch 失败时：直链改走 GM_download / 锚点
                if (isDirectMediaUrl(imgs[i])) {
                    try {
                        triggerDownload(imgs[i], localNames[i] || (workName + "_" + pad2(i + 1) + ".jpg"), { also1DM: also1DM });
                        ok++;
                    } catch (_) { fail++; }
                } else {
                    fail++;
                }
            }
        }

        // ③ 视频：直链优先直接交给浏览器/GM_download（不必先整文件 fetch，X 视频会快很多）
        for (let i = 0; i < vids.length; i++) {
            const v = vids[i];
            if (!v || !v.url) continue;
            const vlabel = vids.length === 1 ? workName : workName + "_视频" + pad2(i + 1);
            showToast(`③ 下载视频 ${i + 1}/${vids.length}…`);
            if (/^blob:/i.test(v.url)) {
                vfail++;
                showToast("视频为 blob，无法直接保存", 2000);
                continue;
            }
            try {
                if (platform === "reddit" || /v\.redd\.it/i.test(String(v.url || ""))) {
                    const got = await fetchRedditVideoBlob(v, 180000, data);
                    if (got && got.blob && got.blob.size >= 300000) {
                        const ext = extFromBlob(got.blob, got.url || v.url) || "mp4";
                        triggerDownload(got.blob, vlabel + "." + ext);
                        vok++;
                        if (v.audioUrl) {
                            try {
                                const ab = await fetchBlob(v.audioUrl, 60000);
                                if (ab && ab.size > 5000) triggerDownload(ab, vlabel + "_音频.mp4", { also1DM: also1DM });
                            } catch (_) {}
                        }
                    } else {
                        console.warn("[UPMD] reddit video too small or missing", got && got.blob && got.blob.size);
                        vfail++;
                        showToast("Reddit 视频过小/非完整文件，已跳过", 2500);
                    }
                    await sleep(isAndroid() ? 700 : 400);
                } else if (isDirectMediaUrl(v.url)) {
                    triggerDownload(v.url, vlabel + ".mp4", { also1DM: also1DM });
                    vok++;
                    await sleep(isAndroid() ? 600 : 400);
                } else {
                    try {
                        const blob = await fetchBlob(v.url, 90000);
                        const ext = extFromBlob(blob, v.url) || "mp4";
                        triggerDownload(blob, vlabel + "." + ext);
                        vok++;
                    } catch (_) {
                        vfail++;
                    }
                }
            } catch (e) {
                console.warn("[UPMD] video", e);
                vfail++;
            }
            // 封面已在 images 列表里下过则跳过，避免重复预览图
            if (v.poster && isDirectMediaUrl(v.poster) && !(imgs || []).includes(v.poster)) {
                // 再按 path 去重一次（pbs 可能 name= 不同）
                const posterKey = String(v.poster).split("?")[0].replace(/:large|:orig|:small|:thumb/gi, "");
                const already = (imgs || []).some(u => String(u).split("?")[0].replace(/:large|:orig|:small|:thumb/gi, "") === posterKey);
                if (!already) {
                    try {
                        const pblob = await fetchBlob(v.poster, 12000);
                        const pext = extFromBlob(pblob, v.poster);
                        triggerDownload(pblob, vlabel + "_预览." + pext, { also1DM: also1DM });
                        await sleep(400);
                    } catch (_) {}
                }
            }
        }

        // Optional ZIP desktop
        if (typeof JSZip !== "undefined" && (imgs.length > 0 || vids.length > 0) && (ok + vok) > 0 && (imgs.length + vids.length) <= 12) {
            try {
                if (!isAndroid() && !/iPhone|iPad|Mobile/i.test(navigator.userAgent)) {
                    showToast("④ 尝试生成 ZIP（可选）…");
                    const zip = new JSZip();
                    const root = zip.folder(base);
                    const imgFolder = root.folder("images");
                    const vidFolder = vids.length ? root.folder("videos") : null;
                    const zipLocals = [];
                    for (let i = 0; i < imgs.length; i++) {
                        try {
                            const blob = await fetchBlob(imgs[i], 10000);
                            const ext = extFromBlob(blob, imgs[i]);
                            const fn = pad2(i + 1) + "." + ext;
                            imgFolder.file(fn, blob, { compression: "STORE" });
                            zipLocals[i] = "images/" + fn;
                        } catch (_) {
                            zipLocals[i] = localNames[i] || null;
                        }
                    }
                    for (let i = 0; i < vids.length; i++) {
                        const v = vids[i];
                        if (!v || !v.url || !vidFolder || !isDirectMediaUrl(v.url)) continue;
                        try {
                            const blob = await fetchBlob(v.url, 45000);
                            const ext = extFromBlob(blob, v.url) || "mp4";
                            const fn = (vids.length === 1 ? workName : workName + "_" + pad2(i + 1)) + "." + ext;
                            vidFolder.file(fn, blob, { compression: "STORE" });
                        } catch (_) {}
                    }
                    root.file(workName + ".md", "\ufeff" + buildMarkdown(data, zipLocals), { compression: "STORE" });
                    const content = await Promise.race([
                        zip.generateAsync({ type: "blob", compression: "STORE" }),
                        new Promise((_, rej) => setTimeout(() => rej(new Error("zip timeout")), 45000))
                    ]);
                    triggerDownload(content, workName + ".zip");
                }
            } catch (e) {
                console.warn("[UPMD] optional zip skipped", e);
            }
        }

        // 媒体全部结束后统一落盘 MD（仅一次；Android/FB 才附带一份 .txt）
        try {
            showToast("保存 Markdown 文件…");
            await sleep(deferMdFile ? 900 : 200);
            const md2 = "\ufeff" + buildMarkdown(data, localNames);
            saveMarkdownFile(md2, workName, {
                withTxt: isAndroid() || platform === "facebook"
            });
            await sleep(isAndroid() ? 600 : 300);
        } catch (e) {
            console.warn("[UPMD] md final", e);
            showToast("MD 文件可能未写入，请用「复制 Markdown」", 4000);
        }

        const parts = [];
        if (imgs.length) parts.push(`图片 ${ok}` + (fail ? `/${imgs.length}` : ""));
        if (vids.length) parts.push(`视频 ${vok}` + (vfail ? `/${vids.length}` : ""));
        if (!imgs.length && !vids.length) {
            showToast("✅ 已下载 MD（无媒体）", 3500);
        } else {
            const mdHint = (isAndroid() || platform === "facebook") ? "MD（.md + 一份.txt）" : "MD（.md）";
            showToast(
                `✅ 完成：${parts.join(" · ") || upmdT("p.media")} + ${mdHint}；内容已在剪贴板` +
                "",
                5500
            );
        }
        console.log("[UPMD] sequential done", { ok, fail, vok, vfail, base, workName, localNames, platform, hasVideo, deferMdFile });
    }

    function sleep(ms) {
        return new Promise(r => setTimeout(r, ms));
    }

    
    /** Reddit：尝试多条候选链，拒绝过小文件（预览/错误页常 < 300KB） */
/** 从帖子 JSON 取官方 reddit_video（高清 fallback），最可靠 */
    async function resolveRedditVideoFromApi(data, videoObj) {
        const urls = [];
        const push = (u) => {
            if (!u || typeof u !== "string") return;
            u = String(u).split("?")[0] + (String(u).indexOf("?") >= 0 ? String(u).slice(String(u).indexOf("?")) : "");
            if (!/^https?:\/\//i.test(u)) return;
            if (/DASH_(24|36|48|96|150|220|240)/i.test(u)) return;
            if (urls.indexOf(u) >= 0) return;
            urls.push(u);
        };
        const candidates = [];
        try {
            let postId = "";
            if (data && data.statusId) postId = String(data.statusId).replace(/^t3_/, "");
            if (!postId && data && data.url) {
                const m = String(data.url).match(/\/comments\/([a-z0-9]+)/i);
                if (m) postId = m[1];
            }
            if (!postId) {
                const m = (location.pathname || "").match(/\/comments\/([a-z0-9]+)/i);
                if (m) postId = m[1];
            }
            if (!postId && videoObj && videoObj.url) {
                // 无 id 时仍用 v.redd.it 构造
            }
            const apiUrls = [];
            if (postId) {
                apiUrls.push("https://www.reddit.com/comments/" + postId + ".json?raw_json=1");
                apiUrls.push("https://old.reddit.com/comments/" + postId + ".json?raw_json=1");
            }
            if (data && data.url && /reddit\.com/i.test(data.url)) {
                let u = String(data.url).split("?")[0].replace(/\/$/, "") + ".json?raw_json=1";
                apiUrls.push(u);
            }
            for (const api of apiUrls) {
                try {
                    const text = await new Promise((resolve, reject) => {
                        if (typeof GM_xmlhttpRequest === "function") {
                            GM_xmlhttpRequest({
                                method: "GET",
                                url: api,
                                headers: {
                                    "Accept": "application/json",
                                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
                                },
                                timeout: 20000,
                                onload: (res) => {
                                    if (res.status >= 200 && res.status < 300) resolve(res.responseText || "");
                                    else reject(new Error("HTTP " + res.status));
                                },
                                onerror: () => reject(new Error("net")),
                                ontimeout: () => reject(new Error("timeout"))
                            });
                        } else {
                            fetch(api, { credentials: "include", headers: { "Accept": "application/json" } })
                                .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
                                .then(resolve).catch(reject);
                        }
                    });
                    if (!text || text.length < 20) continue;
                    let j;
                    try { j = JSON.parse(text); } catch (_) { continue; }
                    const found = [];
                    const pushRv = (rv) => {
                        if (!rv || !rv.fallback_url) return;
                        const url = String(rv.fallback_url).replace(/&amp;/g, "&");
                        if (!/v\.redd\.it/i.test(url)) return;
                        if ((rv.height || 0) && rv.height < 360) return;
                        found.push({
                            url,
                            height: rv.height || 0,
                            width: rv.width || 0,
                            duration: rv.duration || 0,
                            isGif: !!rv.is_gif
                        });
                    };
                    // 主帖优先（listing[0].children[0]）
                    try {
                        const post = j[0].data.children[0].data;
                        pushRv(post.media && post.media.reddit_video);
                        pushRv(post.secure_media && post.secure_media.reddit_video);
                        pushRv(post.preview && post.preview.reddit_video_preview);
                        // gallery / reddit_video in media_metadata 不走此路径
                        if (post.crosspost_parent_list && post.crosspost_parent_list[0]) {
                            const cp = post.crosspost_parent_list[0];
                            pushRv(cp.media && cp.media.reddit_video);
                            pushRv(cp.secure_media && cp.secure_media.reddit_video);
                        }
                    } catch (_) {}
                    // 主帖没有再浅扫（不进 replies）
                    if (!found.length) {
                        const walk = (o, d) => {
                            if (!o || d > 8) return;
                            if (Array.isArray(o)) return o.slice(0, 20).forEach(x => walk(x, d + 1));
                            if (typeof o !== "object") return;
                            if (o.reddit_video) pushRv(o.reddit_video);
                            if (o.fallback_url && o.height) pushRv(o);
                            for (const k in o) {
                                if (k === "replies" || k === "comments") continue;
                                walk(o[k], d + 1);
                            }
                        };
                        walk(j, 0);
                    }
                    found.sort((a, b) => (b.height || 0) - (a.height || 0));
                    found.forEach(f => {
                        if (f.height && f.height < 360) return;
                        push(f.url);
                        candidates.push(f);
                    });
                    if (urls.length) {
                        console.log("[UPMD] reddit API videos", found.map(f => f.height + "p " + f.url.slice(0, 70)));
                        break;
                    }
                } catch (e) {
                    console.warn("[UPMD] reddit api", api.slice(0, 60), e && e.message);
                }
            }
        } catch (e) {
            console.warn("[UPMD] resolveRedditVideoFromApi", e);
        }
        // 补充构造高清（fallback 音画一体优先；绝不构造 96/240）
        const idm = (videoObj && videoObj.url && String(videoObj.url).match(/v\.redd\.it\/([A-Za-z0-9]+)/i))
            || (urls[0] && String(urls[0]).match(/v\.redd\.it\/([A-Za-z0-9]+)/i));
        if (idm) {
            const b = "https://v.redd.it/" + idm[1];
            [
                "DASH_1080.mp4?source=fallback",
                "DASH_720.mp4?source=fallback",
                "DASH_480.mp4?source=fallback",
                "DASH_360.mp4?source=fallback",
                "DASH_1080.mp4",
                "DASH_720.mp4",
                "DASH_480.mp4"
            ].forEach(p => push(b + "/" + p));
        }
        (videoObj && videoObj._redditCandidates || []).forEach(push);
        if (videoObj && videoObj.url && !isRedditLowQualityUrl(videoObj.url)) push(videoObj.url);
        urls.sort((a, b) => redditUrlQualityScore(b) - redditUrlQualityScore(a));
        return { urls, meta: candidates[0] || null };
    }

    async function fetchRedditVideoBlob(videoObj, timeoutMs, data) {
        timeoutMs = timeoutMs || 180000;
        const resolved = await resolveRedditVideoFromApi(data || null, videoObj);
        let urls = (resolved && resolved.urls) || [];
        const extra = [];
        if (videoObj && videoObj.url) extra.push(videoObj.url);
        (videoObj && videoObj._redditCandidates || []).forEach(u => extra.push(u));
        extra.forEach(u => {
            if (!u || typeof u !== "string") return;
            if (isRedditLowQualityUrl(u)) return;
            if (urls.indexOf(u) < 0) urls.push(u);
        });
        urls = urls.filter(u => u && !isRedditLowQualityUrl(u));
        urls.sort((a, b) => redditUrlQualityScore(b) - redditUrlQualityScore(a));
        const seenU = new Set();
        urls = urls.filter(u => {
            const k = String(u).split("?")[0];
            if (seenU.has(k)) return false;
            seenU.add(k);
            return true;
        });
        console.log("[UPMD] reddit try urls", urls.map(u => redditUrlQualityScore(u) + " " + u.slice(0, 80)));

        let best = null;
        for (const u of urls) {
            try {
                const blob = await fetchBlob(u, timeoutMs);
                if (!blob || !blob.size) continue;
                const t = (blob.type || "").toLowerCase();
                if (t.indexOf("text/") === 0 || t.indexOf("html") >= 0 || t.indexOf("json") >= 0 || t.indexOf("xml") >= 0) continue;
                if (blob.size < 400000) {
                    console.warn("[UPMD] reddit skip small", blob.size, u.slice(0, 90));
                    if (!best || blob.size > best.blob.size) best = { blob, url: u };
                    continue;
                }
                console.log("[UPMD] reddit HQ saved", (blob.size / 1024 / 1024).toFixed(2) + "MB", u.slice(0, 90));
                return { blob, url: u };
            } catch (e) {
                console.warn("[UPMD] reddit fetch fail", u.slice(0, 70), e && e.message);
            }
        }
        if (best && best.blob && best.blob.size >= 150000 && !isRedditLowQualityUrl(best.url)) {
            console.warn("[UPMD] reddit using best-effort", best.blob.size, String(best.url).slice(0, 80));
            return best;
        }
        return null;
    }

    /** 下载前若没有可用视频 URL，按当前帖再收集一次 */
async function ensureVideosForDownload(data) {
        if (!data) return data;
        if (!Array.isArray(data.videos)) data.videos = [];
        const usable = data.videos.filter(v => v && v.url && !/^blob:/i.test(v.url));
        if (usable.length) return data;
        try {
            const el = (typeof currentPostEl !== "undefined" && currentPostEl)
                || (typeof resolvePostRoot === "function" ? resolvePostRoot(null) : null);
            const root = (typeof resolvePostRoot === "function") ? resolvePostRoot(el) : el;
            if (root && typeof collectVideos === "function") {
                const more = collectVideos(root) || [];
                more.forEach(v => {
                    if (!v || !v.url) return;
                    if (!data.videos.some(x => x && x.url === v.url)) data.videos.push(v);
                });
            }
            if (typeof mergeAllPageVideos === "function") {
                await mergeAllPageVideos(data, root || el);
            }
            if (typeof upgradeBlobVideos === "function") {
                await upgradeBlobVideos(data);
            }
            if (Array.isArray(data.videos) && data.videos.length) {
                data.videos = dedupeVideos(data.videos);
            }
        } catch (e) {
            console.warn("[UPMD] ensureVideosForDownload", e);
        }
        return data;
    }

    async function downloadImagesOnly(data) {
        try { data = await ensureVideosForDownload(data); } catch (_) {}
        function isLikelyMediaBlob(blob, kind) {
            if (!blob || !blob.size) return false;
            const t = (blob.type || "").toLowerCase();
            if (kind === "video") {
                if (t.indexOf("video/") === 0 || t.indexOf("mp4") >= 0 || t.indexOf("webm") >= 0) return true;
                if (t.indexOf("text/") === 0 || t.indexOf("json") >= 0 || t.indexOf("html") >= 0) return false;
                return blob.size > 80000;
            }
            if (t.indexOf("image/") === 0) return true;
            if (t.indexOf("text/") === 0 || t.indexOf("html") >= 0) return false;
            return blob.size > 2000;
        }
        let fail = 0;

        const workName = buildWorkName(data, 80);
        const imgs = dedupeUrls(data.images || []);
        const vids = dedupeVideos(data.videos || []);
        if (!imgs.length && !vids.length) { showToast("没有检测到图片或视频"); return; }
        const also1DM = false; // 一律浏览器直下，不推 1DM
        let ok = 0, vok = 0;
        for (let i = 0; i < imgs.length; i++) {
            showToast(`下载图片 ${i + 1}/${imgs.length}…`);
            const nameHint = imgs.length === 1 ? workName : workName + "_" + pad2(i + 1);
            try {
                const blob = await fetchBlob(imgs[i], 20000);
                const ext = extFromBlob(blob, imgs[i]);
                const name = nameHint + "." + ext;
                // 浏览器直下
                triggerDownload(blob, name, { also1DM: also1DM && isDirectMediaUrl(imgs[i]) });
                ok++;
                await sleep(isAndroid() ? 800 : 500);
            } catch (e) {
                console.warn("[UPMD] img only", e);
                if (isDirectMediaUrl(imgs[i])) {
                    try {
                        triggerDownload(imgs[i], nameHint + ".jpg", { also1DM: also1DM });
                        ok++;
                    } catch (_) {}
                }
            }
        }
        for (let i = 0; i < vids.length; i++) {
            const v = vids[i];
            if (!v || !v.url || /^blob:/i.test(v.url)) continue;
            
            const vlabel = vids.length === 1 ? workName : workName + "_视频" + pad2(i + 1);
            showToast("下载视频 " + (i + 1) + "/" + vids.length + "…");
            let saved = false;
            const tryUrls = [];
            const pushU = (u) => {
                if (!u || typeof u !== "string" || /^blob:/i.test(u)) return;
                if (tryUrls.indexOf(u) < 0) tryUrls.push(u);
            };
            pushU(v.url);
            (v._redditCandidates || []).forEach(pushU);
            // 去掉预览级 DASH，禁止后续 GM_download 再存 96p
            for (let ti = tryUrls.length - 1; ti >= 0; ti--) {
                if (/DASH_(24|36|48|96|150|220|240)/i.test(tryUrls[ti])) tryUrls.splice(ti, 1);
            }

            // 1) 尝试取字节（Reddit 多候选）
            try {
                let blob = null;
                let fromUrl = v.url;
                if (platform === "reddit" || /v\.redd\.it/i.test(String(v.url || ""))) {
                    const got = await fetchRedditVideoBlob(v, 180000, data);
                    if (got && got.blob) {
                        blob = got.blob;
                        fromUrl = got.url || v.url;
                        if (got.url) pushU(got.url);
                    }
                }
                if (!blob && v.url && !/^blob:/i.test(v.url)) {
                    try { blob = await fetchBlob(v.url, 90000); } catch (_) {}
                }
                const okBlob = blob && isLikelyMediaBlob(blob, "video") &&
                    !( /v\.redd\.it/i.test(String(fromUrl)) && blob.size < 500000 );
                if (okBlob) {
                    let ext = extFromBlob(blob, fromUrl) || "mp4";
                    if (ext === "jpg" || ext === "png" || ext === "txt" || ext === "html") ext = "mp4";
                    triggerDownload(blob, vlabel + "." + ext);
                    saved = true;
                    vok++;
                    if (v.audioUrl && !/^blob:/i.test(v.audioUrl)) {
                        try {
                            const ab = await fetchBlob(v.audioUrl, 60000);
                            if (ab && ab.size > 5000 && (ab.type || "").indexOf("text") < 0) {
                                triggerDownload(ab, vlabel + "_音频.mp4");
                            }
                        } catch (_) {}
                    }
                }
            } catch (e) {
                console.warn("[UPMD] video fetch", e);
            }

            // 2) 取字节失败：对每条候选走 GM_download / 直链（不要 preferAnchor，跨域锚点常下不了文件）
            if (!saved) {
                for (const u of tryUrls) {
                    if (/DASH_(24|36|48|96|150|220|240)/i.test(u)) continue;
                    if (/v\.redd\.it/i.test(u)) {
                        // 禁止对 v.redd.it 裸链 GM_download/锚点：无 Referer 会 AccessDenied
                        continue;
                    }
                    try {
                        triggerDownload(u, vlabel + ".mp4", { preferAnchor: false });
                        saved = true;
                        vok++;
                        console.log("[UPMD] video URL download triggered", u.slice(0, 80));
                        break;
                    } catch (_) {}
                }
            }
            if (!saved && v.url && !/^blob:/i.test(v.url) && !/v\.redd\.it/i.test(String(v.url))) {
                try {
                    triggerDownload(v.url, vlabel + ".mp4", { preferAnchor: true });
                    saved = true;
                    vok++;
                } catch (_) { fail++; }
            } else if (!saved) {
                fail++;
                console.warn("[UPMD] video give up", v.url && String(v.url).slice(0, 80));
                if (platform === "reddit" || /v\.redd\.it/i.test(String(v && v.url || ""))) {
                    try { showToast("Reddit 视频被 CDN 拒绝（需 Referer）。请在已登录的帖子页重试，或检查控制台", 4500); } catch (_) {}
                }
            }
            await sleep(isAndroid() ? 900 : 500);
            // 封面已在 images 中则跳过，避免重复预览图
            if (v.poster && isDirectMediaUrl(v.poster)) {
                const posterKey = mediaDedupeKey(v.poster);
                const already = (imgs || []).some(u => mediaDedupeKey(u) === posterKey);
                if (!already) {
                    try {
                        const pblob = await fetchBlob(v.poster, 10000);
                        const pext = extFromBlob(pblob, v.poster);
                        triggerDownload(pblob, vlabel + "_预览." + pext, { also1DM: also1DM });
                        await sleep(400);
                    } catch (_) {}
                }
            }
        }
        const msg = [];
        if (imgs.length) msg.push(`图片 ${ok}/${imgs.length}`);
        if (vids.length) msg.push(`视频 ${vok}/${vids.length}`);
        showToast(`✅ ${msg.join(" · ")} 已浏览器直下`, 3500);
    }

    function openPrintView(data) {
        const w = window.open("", "_blank");
        if (!w) { showToast("请允许弹出窗口"); return; }
        const imgs = (data.images || []).map(src =>
            `<p style="margin:12px 0"><img src="${esc(src)}" style="max-width:100%;border-radius:8px" /></p>`
        ).join("");
        const links = (data.links || []).map(l => `<li><a href="${esc(l)}">${esc(l)}</a></li>`).join("");
        w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(data.title || "Post")}</title>
<style>
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;max-width:720px;margin:40px auto;padding:0 20px;line-height:1.65;color:#111}
h1{font-size:1.35rem;margin-bottom:6px}.meta{color:#555;font-size:.9rem;margin-bottom:22px}
.body{white-space:pre-wrap;margin-bottom:22px}a{color:#2563eb}@media print{body{margin:0}}
</style></head><body>
<h1>${esc(data.title || "")}</h1>
<div class="meta">${esc(data.author || "")} ${esc(data.handle || "")}<br>
${esc(formatCNDate(data.datetime) || data.datetime || "")} · ${esc(data.platform || "")}<br>
<a href="${esc(data.url)}">${esc(data.url)}</a></div>
<div class="body">${esc(data.text || "")}</div>
${imgs}
${links ? `<h3>链接</h3><ul>${links}</ul>` : ""}
<script>setTimeout(function(){window.print()},400)<\/script>
</body></html>`);
        w.document.close();
    }

    function esc(s) {
        return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
  /* ===== MP v2 接线：面板开启/关闭直接开关帖子旁的功能菜单；菜单只留总开关按钮显隐项 ===== */
  MP.attach({
    open: function () {
      try { rebuildMenu(); } catch (e) {}
      try {
        var anchor = document.getElementById('upmd-fab') || {
          getBoundingClientRect: function () { return { left: 10, right: 10, top: 60, bottom: 60 }; }
        };
        openMenuNear(anchor);
      } catch (e) {}
    },
    close: function () { try { menu.classList.remove('show'); } catch (e) {} },
    isOpen: function () { return !!(menu && menu.classList.contains('show')); }
  });
  MP.attachFab({
    label: '总开关按钮',
    isHidden: function () { try { return !!isMasterHidden(); } catch (e) { return false; } },
    setHidden: function (h) { try { setMasterHidden(!!h); } catch (e) {} }
  });
})();
