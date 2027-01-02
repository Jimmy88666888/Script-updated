// ==UserScript==
// @name         📱 视频全屏显示时间（手机版）
// @name:zh-CN   📱 视频全屏显示时间（手机版）
// @name:en      📱 Fullscreen Clock (Mobile)
// @name:fr      📱 Horloge plein écran (version mobile)
// @namespace    local.edge-userscripts/video-fullscreen-clock
// @version      12.2.0.13.0
// @description  全站通用版：在任意网站的视频画面上叠加显示「日期 + 星期 + 时间」，全屏看视频也能随时知道几点几分；支持多时区并排显示（每个时区都带年份、周几和该城市实时天气；北京时间额外显示农历；页面底部还有一条常驻多时区时间条），无视频的网页上也能显示悬浮时钟。字体放大、黄字 + 白色发光虚影、整体半透明；位置/字号/颜色/透明度/时区均可在菜单「设置」里调整；节日 / 节气 / 数九数伏随天气城市，各分类可勾选，日期固定列首、时间固定列尾，中部分类按可配停留与间隔轮换，段间以 ⭐ 分隔；面板可开独立信息页，在新标签页集中展示各时区的日期、星期、农历、节日、节气、数九数伏、天气与时间。
// @description:en  Mobile build: the same overlay clock tuned for phones, with multi-timezone rows, live weather, lunar date and a persistent bottom bar.
// @description:fr  Version mobile : la meme horloge en superposition adaptee aux telephones, avec fuseaux multiples, meteo en direct, calendrier lunaire et barre inferieure persistante.
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2027-01-02 12.2.0.13.0 与电脑版同步：「炫彩渐变字」改成「逐字彩虹波 + 霓虹外发光」（每个字符单独着色并按序号错开相位，配合同色多层外发光，彩虹像一道波从字上滚过）；新增「自定义倒计日」，一行一条写「名称=YYYY-MM-DD」，自动算成「距××还有N天 / ××·今天 / ××已过N天」并作为中部分类跟农历、节日、星期一起轮换
// @changelog   2027-01-02 12.2.0.12.0 与电脑版同步：日期改成中文写法「2027年1月2日」，单位数不补 0（视频时间条 / 网页悬浮时钟 / 底部条 / 面板预览 / 独立信息页统一）
// @changelog   2027-01-02 12.2.0.11.2 与电脑版同步修复「背景色 / 背景透明度」调不动：网页悬浮时钟不再把 alpha=0 的透明背景换成内置 0.65 黑底，视频时间条开虚影时不再强制透明，底部多时区条改为跟随全局背景设置（默认仍是纯透明）；面板「颜色/透明度」新增棋盘格实时预览，棋盘格 = 完全透明
// @changelog   2026-12-24 12.2.0.11.0 云存储新增「多套配置」：地址/用户名/口令可分 3 套保存，下拉一键切换（国内、境外各一套），切换后自动写回
// @changelog   2026-12-24 12.2.0.10.0 诊断修正：目录探测不通时不再判失败，改为写入/读回定论；失败提示区分网络错误与服务器原文

// @author       Jackson Smith
// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
// @license      MIT
// @match        *://*/*
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzAiIGZpbGw9IiMxYTFhMmUiIHN0cm9rZT0iI2ZmZTEwMCIgc3Ryb2tlLXdpZHRoPSIzIi8+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjYiIGZpbGw9IiMxNjIxM2UiLz4KICA8ZyBzdHJva2U9IiNmZmUxMDAiIHN0cm9rZS13aWR0aD0iMi41IiBzdHJva2UtbGluZWNhcD0icm91bmQiPgogICAgPGxpbmUgeDE9IjMyIiB5MT0iMTAiIHgyPSIzMiIgeTI9IjE0Ii8+CiAgICA8bGluZSB4MT0iMzIiIHkxPSI1MCIgeDI9IjMyIiB5Mj0iNTQiLz4KICAgIDxsaW5lIHgxPSIxMCIgeTE9IjMyIiB4Mj0iMTQiIHkyPSIzMiIvPgogICAgPGxpbmUgeDE9IjUwIiB5MT0iMzIiIHgyPSI1NCIgeTI9IjMyIi8+CiAgPC9nPgogIDxsaW5lIHgxPSIzMiIgeTE9IjMyIiB4Mj0iMzIiIHkyPSIxOCIgc3Ryb2tlPSIjZmZlMTAwIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDxsaW5lIHgxPSIzMiIgeTE9IjMyIiB4Mj0iNDQiIHkyPSIzMiIgc3Ryb2tlPSIjZmZjYzAwIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMyIgZmlsbD0iI2ZmZTEwMCIvPgo8L3N2Zz4=
// @icon64       data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzAiIGZpbGw9IiMxYTFhMmUiIHN0cm9rZT0iI2ZmZTEwMCIgc3Ryb2tlLXdpZHRoPSIzIi8+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjYiIGZpbGw9IiMxNjIxM2UiLz4KICA8ZyBzdHJva2U9IiNmZmUxMDAiIHN0cm9rZS13aWR0aD0iMi41IiBzdHJva2UtbGluZWNhcD0icm91bmQiPgogICAgPGxpbmUgeDE9IjMyIiB5MT0iMTAiIHgyPSIzMiIgeTI9IjE0Ii8+CiAgICA8bGluZSB4MT0iMzIiIHkxPSI1MCIgeDI9IjMyIiB5Mj0iNTQiLz4KICAgIDxsaW5lIHgxPSIxMCIgeTE9IjMyIiB4Mj0iMTQiIHkyPSIzMiIvPgogICAgPGxpbmUgeDE9IjUwIiB5MT0iMzIiIHgyPSI1NCIgeTI9IjMyIi8+CiAgPC9nPgogIDxsaW5lIHgxPSIzMiIgeTE9IjMyIiB4Mj0iMzIiIHkyPSIxOCIgc3Ryb2tlPSIjZmZlMTAwIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDxsaW5lIHgxPSIzMiIgeTE9IjMyIiB4Mj0iNDQiIHkyPSIzMiIgc3Ryb2tlPSIjZmZjYzAwIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMyIgZmlsbD0iI2ZmZTEwMCIvPgo8L3N2Zz4=
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_xmlhttpRequest
// @connect      api.open-meteo.com
// @connect      geocoding-api.open-meteo.com
// @connect      photon.komoot.io
// @connect      toy1.weather.com.cn
// @connect      d1.weather.com.cn
// @connect      *
// @run-at       document-end
// @license      GPLv3
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-fullscreen-clock/video-fullscreen-clock-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-fullscreen-clock/video-fullscreen-clock-mobile.user.js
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

(function() {
    'use strict';

    // ---- 设备判断：手机/平板（iPadOS 伪装成 Mac，只能靠触点数 + 窄屏识别）----
    var IS_MOBILE = (function () {
        var ua = navigator.userAgent || "";
        if (/Android|iPhone|iPad|iPod|HarmonyOS|Mobile|Windows Phone/i.test(ua)) return true;
        var touch = (navigator.maxTouchPoints || 0) > 1;
        // iPadOS 13+ 的 UA 与桌面 Mac 相同，靠触点数识别
        if (touch && /Macintosh/i.test(ua)) return true;
        return touch && Math.min(window.innerWidth || 9999, screen.width || 9999) <= 820;
    })();
    var SAFE_TOP = "env(safe-area-inset-top, 0px)";
    var SAFE_RIGHT = "env(safe-area-inset-right, 0px)";
    var SAFE_BOTTOM = "env(safe-area-inset-bottom, 0px)";
    var SAFE_LEFT = "env(safe-area-inset-left, 0px)";

    // 初始化字体
    var css = `
      @font-face {
        font-family: "LXGW WenKai Mono TC";
        src: url(data:font/woff2;base64,d09GMgABAAAAAAmwAAoAAAAAE0AAAAlmAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAABmAAgkIKkGSNSQsaAAE2AiQDHAQgBY8bBzob1RAjEXaLkyKT/dWBbcx9qBuoTb2FZmijw9Kk7fELGV5MqGogc1qt838j24iNcMmD7SMkmT3ATbtYIcQpYlVjPKxUzSYu/kTfn7j3308omUDAwlCzSqmAUahGSvICYFL3v+TjyQTXNqhJDbNh43Zyf0uOrX2i31wi2LKz4fO5aV5H5pr8EfGKTRGRFTnELuAhZpxoYPiXSKIz2F9rr/Zv8CaO6c1EJsZFqEyU3LzLcYBpA8xChscTOGCL3FbIToWtEVW+1tTIqhvj9zJNEIkySo5cOr6ePwerp9b1G4QLAD6skAlAAPSD5gJAQoZBXmCMp2E6CPJzAeAhjOYBAAfZAAvEibkxORAKBv7V+v8IwG74WCpD5t+/DpAfuh0AbIkBYIHaOggAgEClIVFTnK05Dq/h3w1g6GZ/MXwVWUFcd4l/Mft3AD4TGqfSWAnQP8C+ffXxEgIGSXpGITDoC19OSWaxgiS9vP18fWxYa3uWc1bQdE1hGMG6oCWRzPZ27pnckKxRQ21rg5KKKBnUcl50tbV1fchAqpnjkvsuWMROB0bZ2FNbQZqFNGNFlqlfm9ZH/LmlJAqpli0OK7KOW63c07mHtLZCWoKYOFvUhFjFZitRgVgAxM14GkgBEnPdCeF/bj31/0k3S3lmOWAsqdgaodlMG0cVx0QssEmHTq+z5bC7lJLSSX36cSDWdtIo0i0Vycrm6pjDnlesV5B6FGou1h/gmgS2yOZaQ+r63e7rBsRsARxWAyk+xc/oJVNGGWIVkBIvmizFvB1Iga4DWsmrAdTi5WNeo1GiPY3QhTA7VjwnIN3Q6HXy1gsyW7Fzxx/GdiP2ZNFODnUjsUwt5ma1ZKCD/hZaYbB+UQlp0gWkJJLoyL7cqQaE+MhaYCEUOwNCqclK8idfmJfHgbUxQ9gezWQo5s3gYXv2oFHxA9JApHRC8gxFTh00oWzRkXwXn9AixJn2LCVdJThMSWWTEyVJrrhYNlb2a3sxR2+jkv64AjGvl2XlRytl72SbLZoPC/HnaCkOy0GCgz/9mBl1ppTXifmz7iJH0x7AXmGbUgLp+AF1PxRbP/061SIUMUshpg/o/8ggJX+SSUKqBEri1D19tRklUVy8LwT38+fG2Cuub9RuiRIYbCUmzpdEY1+zgSh3OuX+4bPMf4m/HUtWbNrwLy5Fhv8q2vzuVOlt1DXPnRenj6xu/rL925of6Nql/y8N9vEjn+9X5+ZW3x85aaefNhL/B9z7vOvkKccb+R6RtF1ZaU22epggu9TSf4NUncNb8KL6Q5bLbzJM96oFFTd6r7e3qrr5v3B84G0dSeapQypsjfWerLzXx+/BR3n67y4ZVjDwp1rZVR4an5pgF8k+o8lnCw47YPWXeykJ7Lii3WTSMvHerVJpX7NS5pA3O7xb1/DZm0Jot26sbGJdt/9A8hzCLGwz3rtMnisW575IOJUpeLvprKQ/vt4fyFYudNKnpMnsUuCnkCCPvKcvm9nfvsKmUMvEMP6xW1JKLk37r8ncUhtsCE7XTcgp5KMvr+WCe15ef8jspU8y5U5og1KCl7FSrtV8ASk6cvXEZQmbTFMdA+LCD7JiRsXSEcobuGcdtHIWrMA45ZSEIRCHSVM5Uf81Zr+WGeO71ZXrY7zrbUtHqShhKCHZNijZpd0ns6gwruvEwUO6B7VdaWyABWxnTiqQ6Y7xE9rbrsIjtCak5dCCAyPKPh7laQxK0Nsn64MTYv3sevA8LTBt9Nx1rpXVGaEpYxlMe5hiZiTltycXp8f26OGV5Zlu7hxsrK8Lh0YJF0JbJ92mLRExv1eQHFXmnavRFbjI0n8w+OKfTQ3nmjdflFwmdTI5H0IjXVdcsF/IESxPSx4q/b38JfBY2pBQlENLnViJi7koFzNH6h0yOnV2jFriYHrx0SRi+lhiMxz+WjOO7k+kEzlLhh8gaxE3kba3GhIbUN/y8ZEhXk3lUfCdjyj2M5X6hSsi7VvGvBFU3a2I8gCKHFk9zLvr9tXJzUFV8wNCPZtLIuMCo+MrUzLfH3YxRusdU02R8ZmwQ6LX2JR+X1/wH/xHtdl2VQpJih5KbBUTnOiHe9n785OH2UeIbOEVH5JvNOSY2ibVLvSNMeTmmLcHpNmtUhAwghF4yjkqOS+6PNUxvSK5oGtDXXBMekSYkQn3cg41RGeY7HdtcembG5IQYURwbpxLXKJveIiX8xfw3XQKUtUJNzuolAOyzUaPSA/XNN+qsIyYzEKPOd8dQigbXv7A7pIAg6UTEuOwJiUgLtqmX4PYBTUSdOJ4f3friPLhUb7r4cfpdalKq0CtslWjumfb7tMgpyLxJ33bjGi0m1HCBX4VY9gLAHD771oAgCddl20CrtPrCpYCABZQDQa7/+fAuYKDrK5ABFW077nzhYcQ9nTUXNgzsGVjV8CddgmWcRCBFE2C+5GJ+gggLE0ElMgSwNhZDTitM0DQeQ4WVMFATB6tQg5DA1CUiSK0YSEwJiIdh7O0AwcMMkkA5EJtfIBwrjBAsVUDmHCsK+DMtR0IvvUWLBimE4i5zyxCGvYHin6uJLThdWBiTxCzWOZ1Z5fdRzzOUqXzLbhTOArsPz2Xc/3CK819YyZq3FqZXT95JElo+Lsux+g2VrHzCKYR+cE44WWi7ZvCPXp+j1aV6uG5oqRxjg85kmRq+JjThGLXfQ1ne32D/s7CxWryZ2lvYBD0WkPU/5cWpWtfIrhiKEADQ1R6SVjJCgYEF8Y4seQeHfGmjqT54x9UFk8rBvv3b7Y4tonfjmdv+eFHFL7w34IHhQpDol4v/PSYzghtr+/k4g9jgscN6NUCHI93O9r7kq0uPV8y3/UK6KquS/X9PjE7DY9gAUqxweZ/igLin9YrTdmisRI1bh0MZ7/TI0lCw991OQZbUUnZTYQUTCPiZ1cZDaBZsIR2ibtcNMuJsQ5NCqBWSZhL3Sm5gtaDYy1Q158mYA5MoOChbGhjuGVkZPCCvwOhrPn9ykKTP3l3hXYfwOyoLfYfk9LQSLTkS8S0FSOtcMQIRgYmcZtfwUDGjYRxYsmgLpyjuhKo7DDTz9HpS7bEUWs2KIgwtCDyLQm858RGqdmiarCPsLzteIaE5dnfymrvmTYR250mWOTn7vYxRSIJRjUlUPIEM+obVPPEIYiZ0F436Uz+2hQliJIT5+w2MDR5KgyHq/Grr6Cb9eNhjLLn9c0tdrp/eHx6fgE=) format("woff2");
      }
      @font-face {
        font-family: "HarmonyOS Sans SC Medium";
        src: url(data:font/woff2;base64,d09GMgABAAAAAAVsAAoAAAAAC8wAAAUhAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAABmAAgkIKiACGPgsaAAE2AiQDMAQgBYh3BzobOgpRlExOl+zHQbmdzCKSDIkMCywwTRfv8LP4/q6/fzf7cyG1hKpnFajQEMRs2mCtY21XzPSJ6d8aT3wX+zN770iSICkui+Mo5gNMJU4ubRPQ68SoNdUBcpERZoPGRPkYc0FWwFji8WUNqEAyup/KOlEhK3WtquqCnoWVauYlfwCwurNLktr5fQJw2XegFzo1AFgrYJFkvtaZ5asLAID90ehAgKIcDbO/g+zNDoMAANp7ESAhAGzMXBYSAKiZUbgRQwLAKpQr5wcAlOn+8Aw7pACAVlB0qy7dU8z+DgDhcTwCRQCyAboB9MZZWIgF8SrfyDZvYF2Ew0kpqcnsWZiVUpaRhZDgDX+9xOe/RtM+Iha8gq9foeGP0LTX8q0voT1EYHiSP5QOHNT8UQrtuZcKflSo6hVMfen/CVeV9ARDx6q4HtwgHThyx4HdaI8RgAOOOKiLiBOIKDeCpG3jPfnI8Dh4vD/YnA4c/547uareOjHUTPjX5uXtIT55cgIzHgd95+FRjj0i2lE6dOMDfmJdrvOmrt1y+eu7B3kWqn6Bph2+j3/RjYbjdv/8u0e5do/4bTAaw3hoQ2HhzsqWjzohdz396nKmXREPvAQu4p/6NxQsm3x59KjJV86dn3x11Gi7/MLohdp5JpP+9y9arJ1vMurmLYE1H09kvhgUuTwAnql17V9ZfmTpLHX1AsVXQtplLg5Qhcz0ZkYboeUdRr12mC8Ej9z6FrNZHx0kNDKzG4p8AaooqBT13ljE1QQ04fK2PmabQUTdoURWTZGfKqqf4Gf0UUocVspoRgKPP+pu6d7cf7PBSfw/ot/eut4fBpzoVCv6Wxy6wYNVJvcIR4EtKPxHfxbwdpXr+dxSw57q+hqHrZdwUWcrXnzDVVYBE/aC2/sZzLqBQ9RmK/pPaAbZpH3b6tz7cses+ONGv8N3e+WN3P6eV/V+e9ztH/j899sCaWvrSxO+bnTKFHhVr4sadKrYIJndOVimjukMuui6j2ivSCINx2mDIUKLQlIR5T2z4T2+paJuH02vF1RswXv0kR3Gufzfjhz5R97weWmXuRC9PVitHWSTctvq3HtbnmnsMRd3dOvZjGVcnszLu6ZtOU/3KVhapvFLO8uSpSVrQoH+rlIAAACkf+joH791tGdef6ls9s8AfF22YL1N8RYGveeLynoHSMECAIAAe/t/B3DL9MqghVGVGmHdCXRaO42mVdN608w0iVWW9yP8pIEJAsChxAYAwIIhdag1VJCMYEAPGCCV9GBJ0Q62ap3AVFqGJISjSFbqAlIRXiNNb98gS1GSHs+WnHJsaEkDgKnogADRZgdYMvIN2IL5AqOtBUkKOgPJpF2HVAV9gjT2fpCFGrUbsnFG62ZJtftmqj2Iq7OPioxJ9LtJPsltFNSQ7pFxwYmhBGYb8VcbtJegLPMxJBMZnNbPmEibkRYJ6Tff1l6abzIA7VH6tQgFkmLjEiqCEBpCQ5Bkwpj6PYnAAkb0yWKyL5k/oc5piE+CyRBDjTNcP126jUSiUWhCtS5VGslulIgxEvohmSWM1k9MAlndI1CDSrqNFCcYbjDQQKSGJs0jQucljJAw3GgJEBW7iOEGGWKwcXwYJEbEYCPw801INkY0EWFPmD2Vcv2MMqgpYxduGtjAdDZDQrQgwXwj9Kt8FElCApIGp4TSUSpqFDWaUlVQQXP9kKzV1m+kERNlB6S+yCamdBBHU24WRcGHjS4EHBxvy5UnX4FCRYqVKFWmHAA=)) format("woff2");
      }
    `;
    var style = document.createElement('style');
    // style 元素用 textContent 塞 CSS 即可，既避开 TrustedHTML，也不需要 innerHTML
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
    // ============ 炫彩渐变字（v1.0.1） ============
    // 时间文字画成多色渐变：第一层渐变按 text 裁切只染字芯，第二层透明占位层按 border-box，
    // 这样元素自己的 backgroundColor（时间条底色）仍然铺满整条，不会被一起裁进字里。
    const RAINBOW_PALETTES = {
        // 与剧集脚本对齐：色停更密 + 18 套配色
        rainbow: { name: "七彩", stops: ["#ff1744", "#ff6d00", "#ffd600", "#00e676", "#00e5ff", "#2979ff", "#d500f9", "#ff1744"] },
        spectrum: { name: "光谱", stops: ["#e53935", "#fb8c00", "#fdd835", "#43a047", "#00acc1", "#1e88e5", "#8e24aa", "#e53935"] },
        neon: { name: "霓虹", stops: ["#00e5ff", "#00ff9d", "#c6ff00", "#ffea00", "#ff00d4", "#7c4dff", "#00e5ff"] },
        aurora: { name: "极光", stops: ["#00c6ff", "#5b8cff", "#7f5bff", "#b388ff", "#00ffc6", "#64ffda", "#00c6ff"] },
        sunset: { name: "晚霞", stops: ["#ff1744", "#ff512f", "#ff8a00", "#f09819", "#ffd194", "#ff6b9d", "#ff1744"] },
        gold: { name: "流金", stops: ["#fff8e1", "#ffe259", "#ffd86f", "#ffa751", "#c99700", "#ffb300", "#fff8e1"] },
        candy: { name: "糖果", stops: ["#ff80ab", "#ff4081", "#ea80fc", "#b388ff", "#82b1ff", "#80d8ff", "#ff80ab"] },
        ocean: { name: "深海", stops: ["#01579b", "#0277bd", "#00b0ff", "#18ffff", "#00e5a8", "#004d40", "#01579b"] },
        forest: { name: "森林", stops: ["#1b5e20", "#43a047", "#aeea00", "#c6ff00", "#69f0ae", "#00695c", "#1b5e20"] },
        fire: { name: "烈焰", stops: ["#b71c1c", "#e53935", "#ff6d00", "#ffab00", "#ffea00", "#ff3d00", "#b71c1c"] },
        ice: { name: "冰晶", stops: ["#e3f2fd", "#90caf9", "#40c4ff", "#18ffff", "#b388ff", "#e1bee7", "#e3f2fd"] },
        pastel: { name: "马卡龙", stops: ["#ffcdd2", "#f8bbd0", "#e1bee7", "#c5cae9", "#b2ebf2", "#c8e6c9", "#fff9c4", "#ffcdd2"] },
        cyber: { name: "赛博", stops: ["#00f0ff", "#00ff9f", "#bd00ff", "#ff00e5", "#00f0ff"] },
        rose: { name: "玫瑰", stops: ["#ffc1e3", "#ff80ab", "#f50057", "#c51162", "#ff8a80", "#ffc1e3"] },
        tropical: { name: "热带", stops: ["#ff6f00", "#ffab00", "#00e676", "#1de9b6", "#00b0ff", "#ea80fc", "#ff6f00"] },
        grape: { name: "葡萄", stops: ["#4a148c", "#7b1fa2", "#ce93d8", "#ea80fc", "#5c6bc0", "#4a148c"] },
        magma: { name: "岩浆", stops: ["#3e2723", "#bf360c", "#ff6f00", "#ffd600", "#ff3d00", "#3e2723"] },
        mint: { name: "薄荷", stops: ["#e0f7fa", "#80deea", "#26a69a", "#69f0ae", "#b2ff59", "#e0f7fa"] },
    };

    // v12.2.0.13.0：炫彩从「整条渐变动画」改成「逐字彩虹波 + 霓虹外发光」——
    // 每个可见字符单独成 <span class="vtc-rbc">，字符色取调色板里循环的色点，
    // 再按字符序号错开相位做 hue-rotate 动画：相邻字色相不同、随时间一起滚动，
    // 看上去就是一道彩虹从字上波过去；外发光用 currentColor 多层 text-shadow，跟着一起变色
    function vtcPaletteStops() {
        const p = RAINBOW_PALETTES[rainbowStyle] || RAINBOW_PALETTES.rainbow;
        return (p.stops && p.stops.length) ? p.stops : RAINBOW_PALETTES.rainbow.stops;
    }

    // 渐变字单独一个 style 标签：不动原来那一大段 css，改坏了也只影响这一条
    const rainbowStyleTag = document.createElement("style");
    rainbowStyleTag.textContent = [
        ".vtc-rbc {",
        "  display: inline-block;",
        "  white-space: pre;",
        "  color: inherit;",
        "  animation: vtc-wave-hue var(--vtc-wave-dur, 3.2s) linear infinite !important;",
        "  animation-delay: calc(var(--vtc-i, 0) * -0.11s) !important;",
        "  text-shadow:",
        "    0 0 2px currentColor,",
        "    0 0 6px currentColor,",
        "    0 0 12px currentColor,",
        "    0 0 22px currentColor,",
        "    0 0 36px currentColor !important;",
        "  will-change: filter;",
        "}",
        "@keyframes vtc-wave-hue {",
        "  from { filter: hue-rotate(0deg) saturate(1.3); }",
        "  to   { filter: hue-rotate(360deg) saturate(1.3); }",
        "}",
        "@media (prefers-reduced-motion: reduce) { .vtc-rbc { animation: none !important; } }",
    ].join("\n");
    (document.head || document.documentElement).appendChild(rainbowStyleTag);

    // 把元素里所有可见字符包成 .vtc-rbc（空白/换行保持原样，不参与包字）
    function vtcWaveChars(el) {
        const stops = vtcPaletteStops();
        let idx = 0;
        const walk = function (parent) {
            let child = parent.firstChild;
            while (child) {
                const next = child.nextSibling;
                if (child.nodeType === 3) {
                    const txt = child.nodeValue || "";
                    if (/\S/.test(txt)) {
                        const frag = document.createDocumentFragment();
                        for (let k = 0; k < txt.length; k++) {
                            const ch = txt.charAt(k);
                            if (!/\S/.test(ch)) {
                                frag.appendChild(document.createTextNode(ch));
                                continue;
                            }
                            const sp = document.createElement("span");
                            sp.className = "vtc-rbc";
                            sp.style.setProperty("--vtc-i", String(idx % 22));
                            sp.style.color = stops[idx % stops.length];
                            sp.textContent = ch;
                            frag.appendChild(sp);
                            idx++;
                        }
                        parent.replaceChild(frag, child);
                    }
                } else if (child.nodeType === 1 && !(child.classList && child.classList.contains("vtc-rbc"))) {
                    walk(child);
                }
                child = next;
            }
        };
        walk(el);
    }

    // 还原成纯文本（关掉炫彩 / 重新包字前先拆干净）
    function vtcUnwaveChars(el) {
        const spans = el.querySelectorAll ? el.querySelectorAll(".vtc-rbc") : [];
        for (let i = 0; i < spans.length; i++) {
            const sp = spans[i];
            if (sp.parentNode) sp.parentNode.replaceChild(document.createTextNode(sp.textContent), sp);
        }
        if (el.normalize) el.normalize();
        el.__vtcWaveOn = false;
        el.__vtcWaveSrc = "";
    }

    // 开/关渐变字：幂等——文本没变、调色板没换、谱字还在就什么都不做
    function applyRainbow(el, on) {
        if (!el) return;
        if (!on) {
            if (el.__vtcWaveOn) vtcUnwaveChars(el);
            if (el.classList && el.classList.contains("vtc-rainbow")) el.classList.remove("vtc-rainbow");
            el.__vtcWaveStyle = "";
            return;
        }
        if (el.classList && !el.classList.contains("vtc-rainbow")) el.classList.add("vtc-rainbow");
        const txt = el.textContent || "";
        const hasChars = !!(el.querySelector && el.querySelector(".vtc-rbc"));
        if (el.__vtcWaveOn && hasChars && el.__vtcWaveSrc === txt && el.__vtcWaveStyle === rainbowStyle) return;
        if (el.__vtcWaveOn) vtcUnwaveChars(el);
        vtcWaveChars(el);
        el.__vtcWaveOn = true;
        el.__vtcWaveSrc = txt;
        el.__vtcWaveStyle = rainbowStyle;
    }

    // v12.2.0.2.5：时区块树样式——日期 / 时间固定，分类段放不下时内部走马灯
    const vfcBlockStyleTag = document.createElement("style");
    vfcBlockStyleTag.textContent = [
        ".vt-timer { display: flex; flex-wrap: nowrap; align-items: baseline; column-gap: 8px; }",
        ".vt-z { display: inline-flex; flex: 0 0 auto; align-items: baseline; white-space: nowrap; }",
        ".vt-z-date, .vt-z-clock { flex: 0 0 auto; white-space: nowrap; }",
        ".vt-z-mids { display: inline-block; flex: 0 1 auto; min-width: 0; white-space: nowrap; vertical-align: baseline; }",
        ".vt-z-sep { flex: 0 0 auto; white-space: nowrap; vertical-align: baseline; }",
    ].join("\n");
    (document.head || document.documentElement).appendChild(vfcBlockStyleTag);

    // Your code here...
    // let timerInterval = 0;
    // ============ 「仅对本站生效」：按主域名给设置键加命名空间 ============
    function vtsMainHost() {
        try {
            var host = location.hostname || "";
            var parts = host.split(".");
            if (parts.length <= 2) return host || "__local__";
            var TWO_LEVEL_TLDS = ["com.cn","net.cn","org.cn","gov.cn","edu.cn","ac.cn","co.uk","gov.uk","org.uk","ac.uk","com.hk","net.hk","org.hk","co.jp","ne.jp","or.jp","co.kr","com.tw","net.tw","org.tw","com.sg","com.au","net.au","org.au","com.ca","com.de","com.fr","com.es","com.it","com.nl","co.ru","com.in","com.br"];
            var tail2 = parts.slice(-2).join(".");
            var use3 = TWO_LEVEL_TLDS.indexOf(tail2) !== -1;
            return use3 ? parts.slice(-3).join(".") : tail2;
        } catch (e) { return "__local__"; }
    }
    // 默认不勾选：旧版本若存过 true，这里一次性归零（只做一次，之后仍可手动勾选；本站已存的配置不删）
    try {
        if (GM_getValue("per_site_default_off") !== true) {
            if (GM_getValue("per_site") !== undefined) GM_setValue("per_site", false);
            GM_setValue("per_site_default_off", true);
        }
    } catch (e) {}
    var perSite = (GM_getValue("per_site") === true || GM_getValue("per_site") === "true");
    function vtsNsKey(key) { return perSite ? ("vt@" + vtsMainHost() + "::" + key) : key; }
    function vtsGet(key) { return GM_getValue(vtsNsKey(key)); }
    function vtsSet(key, val) { GM_setValue(vtsNsKey(key), val); }

    let fullShow = vtsGet("fullShow");
    let hideTimeBar = vtsGet("hideTimeBar");
    let showSecond = vtsGet("showSecond");
    let pos = vtsGet("pos");//左(0)、中(1)、右(2)
    let pos_top_space = vtsGet("pos_top");//标签和顶部的距离
    let pos_transverse_space = vtsGet("pos_transverse");//标签左右偏移
    let pos_page = vtsGet("pos_page");//非全屏(播放窗口)对齐：左0/中1/右2
    let pos_top_page = vtsGet("pos_top_page");//非全屏顶部距离
    let pos_transverse_page = vtsGet("pos_transverse_page");//非全屏左右偏移
    let bottom_pos = vtsGet("bottom_pos");//底部多时区条水平对齐：左0/中1/右2
    let topFont = vtsGet("top_font");//v12.2.0.2.7：顶端基准字号，其余四档按它等比派生
    let fontSize_min, fontSize_small, fontSize_medium, fontSize_large, fontSize_max;//由 topFont 派生（min/small/medium/large/max）
    let fontStyle = vtsGet("font_style");//字体样式
    let fontColor = vtsGet("font_color");//字体颜色
    let bgColor = vtsGet("bg_color");//背景颜色
    let pageBgCustom = vtsGet("page_bg_custom");//v12.2.0.11.2：用户是否手动改过「背景色 / 背景透明度」
    let barOpacity = vtsGet("bar_opacity");//时间标签整体透明度
    let timeOffset = vtsGet("time_offset");//时间偏移
    let showStroke = vtsGet("show_stroke");//启用字体描边，和背景色互斥
    let strokeColor = vtsGet("stroke_color");//描边颜色
    let multiZone = vtsGet("multi_zone");//多时区列表，每行：时区ID 显示名
    let webClock = vtsGet("web_clock");//网页上也显示悬浮时钟
    let inlineShow = vtsGet("inline_show");//0.6.18：网页/内嵌视频（含 Reels/Shorts、首页 feed）也显示时间条
    let pageFontSize = vtsGet("page_font");//网页悬浮时钟独立字号（无视频普通页面，0=自动）
    let pageWindowFont = vtsGet("page_window_font");//非全屏播放窗口时间条字号（0=自动）
    let bottomFontSize = vtsGet("bottom_font");//0.6.19：底部多时区条独立字号（0=自动，沿用「较小」字号并封顶）
    let bottomBarOn = vtsGet("bottom_bar");//页面底部多时区时间条
    let zoneSplit = vtsGet("zone_split");//页面/播放窗口分工：底部条只占页面，顶部条只占全屏/播放窗口
    let cycleDwell = vtsGet("cycle_dwell");//中部分类每条停留显示秒数
    let cycleGap = vtsGet("cycle_gap");//两条分类之间的空窗间隔秒数
    let countdownList = vtsGet("countdown_list");//v12.2.0.13.0：自定义倒计日，多行「名称=YYYY-MM-DD」，参与中部分类轮换
    let showPreview = vtsGet("show_preview");//独立信息页（新标签页集中展示各时区各类型）
    let rainbowText = vtsGet("rainbow_text");//炫彩渐变字（v1.0.1）
    let rainbowStyle = vtsGet("rainbow_style");//渐变配色：rainbow/neon/aurora/sunset/gold
    let weatherShow = vtsGet("show_weather");//显示实时天气
    let weatherCity = vtsGet("weather_city");//天气固定城市（留空则跟随时区城市）
    let showDate = vtsGet("show_date");//显示日期（年-月-日）
    let showWeekday = vtsGet("show_weekday");//显示星期
    let showLunar = vtsGet("show_lunar");//显示农历（北京时间）
    let showFestival = vtsGet("show_festival");//v12.2.0：节日（公历 / 农历，地区跟随天气城市）
    let showTerm = vtsGet("show_term");//v12.2.0：二十四节气
    let showFu = vtsGet("show_fu");//v12.2.0：数九 / 数伏
    let hideZoneName = vtsGet("hide_zone_name");//多时区隐藏城市/时区名称，只保留时间日期等
    let onlineFont = vtsGet("online_font");//允许联网加载在线字体
    let fontCssSource = vtsGet("font_css_source");//在线字体CSS源
    let fontCustom = vtsGet("font_custom");//自定义字体名（本机已装字体，排在字族最前）
    let fontCustomCss = vtsGet("font_custom_css");//自定义字体CSS地址
    // ===== 面板语言：中(zh) / EN / FR =====
    // 只翻译面板自有文案（设置项、按钮、提示、时区列表标签、快捷键清单）；
    // 时钟显示内容（时间、日期、农历、天气、时区名）一律不翻译。
    var VFC_LANG_KEY = "vfc-lang";
    function vfcLangLoad() {
        var v;
        try { if (typeof GM_getValue === "function") v = GM_getValue(VFC_LANG_KEY); } catch (e) {}
        if (v === undefined || v === null || v === "") {
            try { v = window.localStorage.getItem(VFC_LANG_KEY); } catch (e) {}
        }
        v = String(v || "zh").toLowerCase();
        return (v === "en" || v === "fr") ? v : "zh";
    }
    function vfcLangSave(v) {
        v = (v === "en" || v === "fr") ? v : "zh";
        try { if (typeof GM_setValue === "function") GM_setValue(VFC_LANG_KEY, v); } catch (e) {}
        try { window.localStorage.setItem(VFC_LANG_KEY, v); } catch (e) {}
        return v;
    }
    var vfcLang = vfcLangLoad();
    var VFC_I18N = {
        zh: {
            "title": "设置",
            "g.legend": "通用设置",
            "g.fullOnly": "仅全屏时显示",
            "g.perSite": "仅对本站生效💬",
            "g.perSite.t": "勾选后所有设置只在当前网站（按主域名）独立保存，不影响其他网站；不勾选则全部设置通用。勾选瞬间会把当前设置复制一份到本站，之后互不影响",
            "g.hideBar": "隐藏时间条",
            "g.seconds": "显示秒",
            "g.stroke": "显示虚影💬",
            "g.stroke.t": "给文字加白色发光虚影/描边，和背景色可以同时用（背景色按「颜色/透明度」里设的来）",
            "g.webClock": "网页时钟💬",
            "g.webClock.t": "没有视频（或视频时间条不显示）时，在网页角落显示一个悬浮时钟",
            "g.inline": "内嵌视频💬",
            "g.inline.t": "网页里的内嵌视频（首页 feed、Reels、Shorts、直播卡片等）也显示时间条；关掉后只有全屏才显示",
            "g.weather": "显示实时天气💬",
            "g.weather.t": "在每个时区后面追加实时天气（中国天气网/Open-Meteo，需联网；取不到就自动不显示）",
            "g.weatherCity": "默认天气城市💬：",
            "g.weatherCity.t": "默认天气城市：留空则各时区取各自城市；填了则所有时区都用它（时区行尾 @城市 仍优先）。支持「浙江省杭州市」「北京市朝阳区」这类全称，也认城市名/时区名；县级市/县/区可直接写（昆山市/原平市/五台县）；只写县区名（如 朝阳）同名时不会猜",
            "g.weatherCity.ph": "留空跟随时区；如 北京 / 原平市",
            "g.bottomBar": "贴底💬",
            "g.bottomBar.t": "在页面最下方固定显示一条包含全部时区的时间（「页面/播放窗口分工」打开时全屏隐藏）",
            "g.zoneSplit": "页面/播放窗口分工💬",
            "g.zoneSplit.t": "打开后两处分工：贴底条只在网页页面显示（全屏时隐藏），顶部时间条只在全屏/播放窗口显示（页面里不挂）。关掉则两处都按各自的开关来",
            "g.date": "显示日期💬",
            "g.date.t": "是否显示年-月-日",
            "g.weekday": "显示星期💬",
            "g.weekday.t": "是否显示周几",
            "g.lunar": "显示农历💬",
            "g.lunar.t": "北京时间额外显示农历日期",
            "g.festival": "显示节日💬",
            "g.festival.t": "公历 + 农历节日（春节、元宵、端午、七夕、中秋、重阳、腊八、除夕等），地区跟随「默认天气城市」/ 行尾 @城市：中国大陆 / 香港 / 台湾 / 国际",
            "g.term": "显示节气💬",
            "g.term.t": "二十四节气当天在对应时区行显示（如 冬至 / 清明）",
            "g.fu": "显示数九 / 数伏💬",
            "g.fu.t": "冬至起数九（一九…九九），夏至三庚数伏（初伏 / 中伏 / 末伏 / 出伏），当天显示当前第几天",
            "g.dwell": "停留显示时间💬：",
            "g.dwell.t": "中部分类每条在画面上停留多少秒（1–600，默认 30）；到点后轮换到下一种",
            "g.gap": "间隔时间💬：",
            "g.gap.t": "两条分类之间中部留空多少秒（0–600，默认 0 表示无缝轮换）；空窗期只保留日期与时间",
            "g.cd": "自定义倒计日💬：",
            "g.cd.t": "一行一条，写「名称=YYYY-MM-DD」（也认「名称 2027-02-06」「名称：2027年2月6日」，# 开头为注释）。每条会算成「距××还有N天 / ××·今天 / ××已过N天」，作为中部分类和农历、节日、星期等一起轮换",
            "g.hideZoneName": "隐藏时区名称💬",
            "g.hideZoneName.t": "多时区时隐藏城市/时区名称，只保留时间、日期等实际内容",
            "z.legend": "多时区",
            "z.list": "时区列表💬：",
            "z.list.t": "每行一个时区；第一行为主时区（显示完整日期和星期）。写「时区ID 显示名」，也认「显示名 时区ID」、纯城市名、UTC+8 这类写法；行尾再加「@城市」可单独指定该行的天气城市",
            "z.preview": "独立信息页💬",
            "z.preview.t": "开启后在新标签页集中展示各时区的日期、星期、农历、节日、节气、数九数伏、天气与时间；关闭即关闭该页",
            "z.previewTitle": "时钟信息",
            "z.pName": "时区",
            "z.pDate": "日期",
            "z.pWeekday": "星期",
            "z.pLunar": "农历",
            "z.pFestival": "节日",
            "z.pTerm": "节气",
            "z.pFu": "数九数伏",
            "z.pCd": "倒计日",
            "z.pWeather": "天气",
            "z.pClock": "时间",
            "z.defaultBtn": "填入常用三时区",
            "z.sample": "北京 / 纽约 / 伦敦",
            "z.hint1": "每行一个，例：",
            "z.hint2": "也可只写：纽约",
            "z.hint3": "行尾加 @城市 单独指定天气，如：Asia/Tokyo 东京 @大阪",
            "z.hint4": "县市建议写全称：浙江省杭州市 / 北京市朝阳区（只写朝阳会因同名无法确定）",
            "z.hint5": "多行不生效时，看浏览器控制台的黄色警告",
            "p.legend": "计时器位置",
            "p.left": "左",
            "p.center": "中",
            "p.right": "右",
            "p.top": "顶部距离：",
            "p.transverse": "左右偏移：",
            "p.fs": "全屏 / 页面全屏",
            "p.page": "内嵌视频",
            "p.bottomBar": "贴底",
            "p.pageTop": "顶部距离：",
            "p.pageTransverse": "左右偏移：",
            "f.legend": "计时器字体",
            "f.topfont": "顶端字号💬：",
            "f.topfont.t": "顶端（顶部时间条）基准字号；其余档位按它等比派生，随视频画幅大小自动伸缩",
            "f.min": "最小💬：",
            "f.min.t": "视频画幅很小时，显示最小字体",
            "f.small": "较小💬：",
            "f.small.t": "视频画幅小时，显示较小字体",
            "f.medium": "一般💬：",
            "f.medium.t": "视频画幅一般大小时，显示一般大小字体",
            "f.large": "较大💬：",
            "f.large.t": "视频画幅大时，显示较大字体",
            "f.max": "最大💬：",
            "f.max.t": "视频画幅很大时，显示最大字体",
            "f.page": "网页时钟字号💬：",
            "f.page.t": "网页悬浮时钟（无视频的普通页面）的字号；播放窗口未全屏的时间条字号见下方「内嵌字号」。填 0 表示按画幅自动",
            "f.pageWindow": "内嵌字号💬：",
            "f.pageWindow.t": "内嵌视频（播放窗口未全屏）时间条的字号，独立于全屏五档与网页时钟字号；填 0 表示按画幅自动",
            "f.bottom": "底部条字号💬：",
            "f.bottom.t": "页面底部多时区条的字号；填 0 表示自动（跟随「较小」字号，桌面封顶 20px、手机封顶 15px）。颜色/透明度/虚影/字体仍沿用上面与「颜色/透明度」里的通用设置",
            "f.font": "字体☁💬：",
            "f.font.t": "带 ☁ 的要联网加载（只下载当前选中这一款），拉不到自动回退系统字体",
            "f.online": "在线字体☁💬",
            "f.online.t": "关掉后完全不联网加载字体，只用内置字体和系统字体",
            "f.source": "字体源💬：",
            "f.source.t": "在线字体的CSS来源；前面不行就换下一个",
            "f.custom": "自定义字体名💬：",
            "f.custom.t": "填本机已装字体名（如 方正兰亭黑），排在所选字体之前；留空表示不用",
            "f.custom.ph": "留空不使用",
            "f.customCss": "自定义字体CSS💬：",
            "f.customCss.t": "自己托管的字体CSS地址（http/https），填了会一起加载",
            "f.hint": "影视字幕类（黄油体/思源宋体/毛笔字/预告片大字等）都在带 ☁ 的分组里；首次选用要联网下载一次，之后走浏览器缓存。加载失败会退回系统字体，不影响看时间。",
            "f.legacy": "（旧设置）",
            "c.legend": "颜色/透明度",
            "c.fg": "前景色💬：",
            "c.fg.t": "文字颜色: CSS支持的所有颜色格式(命名(如:Red、Green、Blue等),hex,rgb,hsl,lch)",
            "c.bg": "背景色💬：",
            "c.bg.t": "背景颜色: CSS支持的所有颜色格式(命名(如:Red、Green、Blue等),hex,rgb,hsl,lch)",
            "c.stroke": "虚影色💬：",
            "c.stroke.t": "虚影颜色: CSS支持的所有颜色格式(命名(如:Red、Green、Blue等),hex,rgb,hsl,lch)",
            "c.opacity": " 透明度：",
            "c.fgOp.t": "文字透明度0~255",
            "c.bgOp.t": "背景透明度0~255",
            "c.strokeOp.t": "虚影透明度0~255",
            "c.global": "全局透明度💬：",
            "c.global.t": "整体透明度(范围0-1,可以为小数)",
            "c.preview": "实时预览💬：",
            "c.preview.t": "改背景色 / 背景透明度时这里立刻跟着变；棋盘格表示完全透明",
            "c.rainbow": "炫彩渐变字(逐字彩虹波)",
            "c.rainbow.t": "逐字彩虹波 + 霓虹外发光：每个字符单独着色并按顺序错开相位，形成一道从字上滚过的彩虹，外圈带同色霓虹光晕；开启后忽略「前景色」与「虚影色」",
            "rb.rainbow": "七彩",
            "rb.neon": "霓虹",
            "rb.aurora": "极光",
            "rb.sunset": "晚霞",
            "rb.gold": "流金",
            "rb.spectrum": "光谱",
            "rb.candy": "糖果",
            "rb.ocean": "深海",
            "rb.forest": "森林",
            "rb.fire": "烈焰",
            "rb.ice": "冰晶",
            "rb.pastel": "马卡龙",
            "rb.cyber": "赛博",
            "rb.rose": "玫瑰",
            "rb.tropical": "热带",
            "rb.grape": "葡萄",
            "rb.magma": "岩浆",
            "rb.mint": "薄荷",
            "b.save": "保存",
            "b.close": "关闭",
            "b.reset": "重置",
            "b.cloudUp": "上传到云",
            "b.cloudDown": "从云恢复",
            "cloud.title": "云存储（WebDAV 直传）",
            "cloud.hint": "填一个支持读取和写入的地址，例如坚果云 WebDAV 的文件链接；口令只存本机，不会写进备份文件。",
            "cloud.urlPh": "https://dav.jianguoyun.com/dav/backup/clock.json",
            "cloud.userPh": "用户名",
            "cloud.passPh": "口令",
            "cloud.needUrl": "请先填写云存储地址",
            "cloud.uploading": "正在上传…",
            "cloud.uploaded": "已上传",
            "cloud.uploadFail": "上传失败：",
            "cloud.loading": "正在读取云端配置…",
            "cloud.loadFail": "读取失败：",
            "cloud.restored": "已恢复 {n} 项设置，页面将刷新生效",
            "cloud.bad": "云端备份无效",
            "cloud.noXhr": "脚本管理器未开放跨站请求",
            "cloud.netErr": "网络错误",
            "cloud.timeout": "超时",
"b.cloudDiag": "诊断",
"cloud.diagRunning": "诊断中…",
"cloud.diagUrlBad": "地址要以 http:// 或 https:// 开头",
"cloud.diagOk": "诊断通过，可以点「上传到云」",
"cloud.diagFail": "诊断未通过，先按上面第一条错误处理",            "b.backup": "备份配置",
            "b.restore": "恢复配置",
            "tips.default": "Tips：点击保存记住设置",
            "tips.saved": "Tips：保存成功！",
            "tips.savedAgain": "Tips：再次保存成功！",
            "tips.reset": "已重置为默认,点击“保存”记住设置！",
            "alert.noBackup": "还没有保存过任何设置，先点「保存」再备份",
            "alert.exported": "已导出 {n} 项设置，换设备后可点「恢复配置」导入",
            "alert.restored": "已恢复 {n} 项设置，页面将刷新生效",
            "alert.invalid": "备份文件无效",
            "k.title": "快捷键",
            "k.open": "打开设置面板",
            "k.up": "/ 或数字区 / 上移",
            "k.down": "* 或数字区 * 下移",
            "gh.legend": "手势与按键",
            "gh.drag": "按住标题栏拖动：移动面板（四周至少留 60px 在屏内，不会拖丢）",
            "gh.scroll": "面板内上下滑动：浏览设置项（面板比屏幕高时出现滚动条）",
            "gh.close": "点右上角 ╳ 或底部「关闭」：收起面板",
            "gh.keys": "外接键盘：/ 上移一屏、* 下移一屏（输入框里不触发）",
            "k.keyUp": "数字区 *",
            "k.up": "面板内容上移",
            "k.keyDown": "数字区 /",
            "k.down": "面板内容下移"
        },
        en: {
            "title": "Settings",
            "g.legend": "General",
            "g.fullOnly": "Only in fullscreen",
            "g.perSite": "Apply to this site only💬",
            "g.perSite.t": "When on, all settings are stored independently for the current site (by main domain) and do not affect other sites; off keeps everything global. On enabling, current settings are copied to this site, after which they stay independent",
            "g.hideBar": "Hide time bar",
            "g.seconds": "Show seconds",
            "g.stroke": "Show glow💬",
            "g.stroke.t": "Adds a white glow around the text; it works together with the background color (as set under Color / opacity)",
            "g.webClock": "Page clock💬",
            "g.webClock.t": "With no video (or no video time bar), show a floating clock in the page corner",
            "g.inline": "Embedded video💬",
            "g.inline.t": "Embedded videos (home feed, Reels, Shorts, live cards…) also get the time bar; turn it off to keep fullscreen only",
            "g.weather": "Show live weather💬",
            "g.weather.t": "Append live weather to each time zone (China Weather / Open-Meteo, needs network; hidden when unavailable)",
            "g.weatherCity": "Default weather city💬:",
            "g.weatherCity.t": "Default weather city: leave empty so each zone uses its own city; if filled, every zone uses it (an @city at the end of a zone line still wins). Full names such as 浙江省杭州市 or 北京市朝阳区 work, as do plain city and zone names; county-level cities, counties and districts can be written directly (昆山市 / 原平市 / 五台县); a bare district name (e.g. 朝阳) is never guessed",
            "g.weatherCity.ph": "Empty = follow the zone; e.g. 北京 / 原平市",
            "g.bottomBar": "Stick to bottom💬",
            "g.bottomBar.t": "Pin a bar with all time zones at the bottom of the page (hidden in fullscreen when Page / player split is on)",
            "g.zoneSplit": "Page / player split💬",
            "g.zoneSplit.t": "When on, the work splits: the stick-to-bottom bar shows on web pages only (hidden in fullscreen) and the top time bar shows in fullscreen / the player only. When off, both follow their own switches",
            "g.date": "Show date💬",
            "g.date.t": "Show year-month-day",
            "g.weekday": "Show weekday💬",
            "g.weekday.t": "Show which day of the week it is",
            "g.lunar": "Show lunar date💬",
            "g.lunar.t": "Also show the lunar date for Beijing time",
            "g.festival": "Show festivals💬",
            "g.festival.t": "Solar and lunar festivals (Spring Festival, Lantern, Dragon Boat, Qixi, Mid-Autumn, Double Ninth, Laba, New Year’s Eve…); the region follows the default weather city / @city: mainland China / Hong Kong / Taiwan / international",
            "g.term": "Show solar terms💬",
            "g.term.t": "Show the 24 solar terms (e.g. 冬至 / 清明) on the day they fall",
            "g.fu": "Show 数九 / 数伏💬",
            "g.fu.t": "Show the 数九 cold spell (from the winter solstice) and the 三伏 hot spell (from the summer solstice), with the current day number",
            "g.dwell": "Dwell time💬：",
            "g.dwell.t": "Seconds each middle category stays on screen (1–600, default 30) before rotating to the next one",
            "g.gap": "Gap time💬：",
            "g.gap.t": "Seconds the middle stays empty between two categories (0–600, default 0 = seamless); only date and time remain during the gap",
            "g.cd": "Custom countdowns💬:",
            "g.cd.t": "One per line as “Name=YYYY-MM-DD” (also “Name 2027-02-06”, “Name: 2027-02-06”; lines starting with # are comments). Each becomes “N days until X / X is today / N days since X” and rotates as a middle category together with lunar date, festivals and weekday",
            "g.hideZoneName": "Hide zone names💬",
            "g.hideZoneName.t": "With several zones, hide the city / zone name and keep only time, date and the rest",
            "z.legend": "Time zones",
            "z.list": "Zone list💬:",
            "z.list.t": "One zone per line; the first line is the main zone (full date and weekday). Write “zone ID display name”; “display name zone ID”, a plain city name or UTC+8 also work; add “@city” at the end of a line to set that row’s weather city",
            "z.preview": "Info page💬",
            "z.preview.t": "Open a new tab that lists every zone’s date, weekday, lunar date, festival, solar term, 数九/数伏, weather and time; turning it off closes that page",
            "z.previewTitle": "Clock info",
            "z.pName": "Zone",
            "z.pDate": "Date",
            "z.pWeekday": "Weekday",
            "z.pLunar": "Lunar",
            "z.pFestival": "Festival",
            "z.pTerm": "Solar term",
            "z.pFu": "Jiǔ / Fú",
            "z.pCd": "Countdowns",
            "z.pWeather": "Weather",
            "z.pClock": "Time",
            "z.defaultBtn": "Fill 3 common zones",
            "z.sample": "Beijing / New York / London",
            "z.hint1": "One per line, e.g.:",
            "z.hint2": "A bare city name works too: 纽约",
            "z.hint3": "Add @city at the end to set that row’s weather, e.g. Asia/Tokyo 东京 @大阪",
            "z.hint4": "For counties and cities write the full name: 浙江省杭州市 / 北京市朝阳区 (a bare 朝阳 is ambiguous)",
            "z.hint5": "If lines do not take effect, check the yellow warnings in the browser console",
            "p.legend": "Timer position",
            "p.left": "Left",
            "p.center": "Center",
            "p.right": "Right",
            "p.top": "Top offset:",
            "p.transverse": "Horizontal offset:",
            "p.fs": "Fullscreen / page fullscreen",
            "p.page": "Embedded video",
            "p.bottomBar": "Stick to bottom",
            "p.pageTop": "Top offset:",
            "p.pageTransverse": "Horizontal offset:",
            "f.legend": "Timer font",
            "f.topfont": "Top font size💬:",
            "f.topfont.t": "Base size for the top time bar; the other levels derive from it proportionally and scale with the video size",
            "f.min": "Min💬:",
            "f.min.t": "Smallest size, used when the video frame is tiny",
            "f.small": "Small💬:",
            "f.small.t": "Smaller size for a small frame",
            "f.medium": "Medium💬:",
            "f.medium.t": "Medium size for a normal frame",
            "f.large": "Large💬:",
            "f.large.t": "Larger size for a big frame",
            "f.max": "Max💬:",
            "f.max.t": "Largest size for a very big frame",
            "f.page": "Web clock size💬:",
            "f.page.t": "Size of the web floating clock (plain pages without video); the embedded-video time bar uses the \"Embedded size\" below. 0 = automatic frame-based size",
            "f.pageWindow": "Embedded size💬:",
            "f.pageWindow.t": "Size of the embedded-video time bar (player window not fullscreen); independent of the fullscreen steps and the web clock size; 0 keeps the automatic frame-based size",
            "f.bottom": "Bottom bar size💬:",
            "f.bottom.t": "Font size of the bottom multi-zone bar; 0 = auto (follows Small, capped at 20px on desktop and 15px on mobile). Color, opacity, glow and font still follow the settings above and under Color / opacity",
            "f.font": "Font☁💬:",
            "f.font.t": "Items with ☁ need a network load (only the selected one is downloaded); falls back to a system font if unreachable",
            "f.online": "Online fonts☁💬",
            "f.online.t": "When off, no font is loaded from the network; only built-in and system fonts are used",
            "f.source": "Font source💬:",
            "f.source.t": "CSS source for online fonts; try the next one if it fails",
            "f.custom": "Custom font name💬:",
            "f.custom.t": "A font installed on this device (e.g. 方正兰亭黑), placed before the selected font; leave empty to skip",
            "f.custom.ph": "Empty = none",
            "f.customCss": "Custom font CSS💬:",
            "f.customCss.t": "URL of your own hosted font CSS (http/https), loaded as well when filled",
            "f.hint": "Film-subtitle faces (butter type, Noto Serif, brush script, trailer headlines…) are in the ☁ groups; the first use needs one network download, then the browser cache is used. If loading fails it falls back to a system font, so the clock still works.",
            "f.legacy": "(Legacy) ",
            "c.legend": "Color / opacity",
            "c.fg": "Foreground💬:",
            "c.fg.t": "Text color: any CSS color format (named such as Red, Green, Blue; hex, rgb, hsl, lch)",
            "c.bg": "Background💬:",
            "c.bg.t": "Background color: any CSS color format (named such as Red, Green, Blue; hex, rgb, hsl, lch)",
            "c.stroke": "Glow color💬:",
            "c.stroke.t": "Glow color: any CSS color format (named such as Red, Green, Blue; hex, rgb, hsl, lch)",
            "c.opacity": " Opacity:",
            "c.fgOp.t": "Text opacity 0~255",
            "c.bgOp.t": "Background opacity 0~255",
            "c.strokeOp.t": "Glow opacity 0~255",
            "c.global": "Global opacity💬:",
            "c.global.t": "Overall opacity (0-1, decimals allowed)",
            "c.preview": "Live preview💬:",
            "c.preview.t": "Updates at once when you change the background color or opacity; the checkerboard means fully transparent",
            "c.rainbow": "Rainbow per letter (wave)",
            "c.rainbow.t": "Per-character rainbow wave with neon outer glow: every glyph gets its own hue and a phase offset, so a rainbow sweeps across the text with a matching neon halo; when on, foreground and glow colors are ignored",
            "rb.rainbow": "Rainbow",
            "rb.neon": "Neon",
            "rb.aurora": "Aurora",
            "rb.sunset": "Sunset",
            "rb.gold": "Gold",
            "rb.spectrum": "Spectrum",
            "b.save": "Save",
            "b.close": "Close",
            "b.reset": "Reset",
            "b.cloudUp": "Upload to cloud",
            "b.cloudDown": "Restore from cloud",
            "cloud.title": "Cloud storage (direct WebDAV)",
            "cloud.hint": "Enter a URL that supports reading and writing, e.g. a 坚果云 WebDAV file link; the password stays on this device and is never written into backups.",
            "cloud.urlPh": "https://dav.jianguoyun.com/dav/backup/clock.json",
            "cloud.userPh": "Username",
            "cloud.passPh": "Password",
            "cloud.needUrl": "Fill in the cloud storage URL first",
            "cloud.uploading": "Uploading…",
            "cloud.uploaded": "Uploaded",
            "cloud.uploadFail": "Upload failed: ",
            "cloud.loading": "Loading from the cloud…",
            "cloud.loadFail": "Load failed: ",
            "cloud.restored": "Restored {n} settings, reloading…",
            "cloud.bad": "The cloud backup is invalid",
            "cloud.noXhr": "This userscript manager does not allow cross-site requests",
            "cloud.netErr": "Network error",
            "cloud.timeout": "Timed out",
"b.cloudDiag": "Diagnose",
"cloud.diagRunning": "Diagnosing…",
"cloud.diagUrlBad": "The URL must start with http:// or https://",
"cloud.diagOk": "Diagnosis passed, you can upload now",
"cloud.diagFail": "Diagnosis failed, fix the first error above",            "b.backup": "Export config",
            "b.restore": "Import config",
            "tips.default": "Tips: click Save to keep your settings",
            "tips.saved": "Tips: saved!",
            "tips.savedAgain": "Tips: saved again!",
            "tips.reset": "Reset to defaults — click Save to keep them!",
            "alert.noBackup": "Nothing has been saved yet — click Save first, then export",
            "alert.exported": "Exported {n} settings; on another device use Import config",
            "alert.restored": "Restored {n} settings; the page will reload",
            "alert.invalid": "Invalid backup file",
            "k.title": "Shortcuts",
            "k.open": "open the settings panel",
            "k.up": "/ or numpad /: scroll up",
            "k.down": "* or numpad *: scroll down",
            "gh.legend": "Gestures & keys",
            "gh.drag": "Hold the title bar and drag: move the panel (at least 60px stays on screen)",
            "gh.scroll": "Swipe up/down inside the panel: browse settings (a scrollbar appears when the panel is taller than the screen)",
            "gh.close": "Tap ╳ at the top right or Close at the bottom: hide the panel",
            "gh.keys": "Hardware keyboard: / scrolls up one screen, * scrolls down (ignored while typing)",
            "k.keyUp": "Numpad *",
            "k.up": "scroll panel up",
            "k.keyDown": "Numpad /",
            "k.down": "scroll panel down"
        },
        fr: {
            "title": "Réglages",
            "g.legend": "Général",
            "g.fullOnly": "Seulement en plein écran",
            "g.perSite": "Appliquer à ce site uniquement💬",
            "g.perSite.t": "Activé : tous les réglages sont enregistrés indépendamment pour le site actuel (domaine principal) et n'affectent pas les autres sites ; désactivé, tout est global. À l'activation, les réglages actuels sont copiés vers ce site, ensuite ils restent indépendants",
            "g.hideBar": "Masquer la barre d’heure",
            "g.seconds": "Afficher les secondes",
            "g.stroke": "Afficher le halo💬",
            "g.stroke.t": "Ajoute un halo blanc au texte ; il se combine avec la couleur de fond (réglée dans Couleur / opacité)",
            "g.webClock": "Horloge de page💬",
            "g.webClock.t": "Sans vidéo (ou sans barre d’heure), afficher une horloge flottante dans un coin de la page",
            "g.inline": "Vidéo intégrée💬",
            "g.inline.t": "Les vidéos intégrées (fil d’accueil, Reels, Shorts, cartes live…) affichent aussi la barre ; désactivé, seul le plein écran l’affiche",
            "g.weather": "Météo en direct💬",
            "g.weather.t": "Ajouter la météo en direct à chaque fuseau (China Weather / Open-Meteo, réseau requis ; masquée si indisponible)",
            "g.weatherCity": "Ville météo par défaut💬 :",
            "g.weatherCity.t": "Ville météo par défaut : vide, chaque fuseau utilise sa ville ; remplie, tous les fuseaux l’utilisent (@ville en fin de ligne reste prioritaire). Les noms complets comme 浙江省杭州市 ou 北京市朝阳区 sont acceptés, ainsi que les noms de ville et de fuseau ; villes-comtés, comtés et districts s’écrivent directement (昆山市 / 原平市 / 五台县) ; un simple nom de district (ex. 朝阳) n’est jamais deviné",
            "g.weatherCity.ph": "Vide = suivre le fuseau ; ex. 北京 / 原平市",
            "g.bottomBar": "Collé en bas💬",
            "g.bottomBar.t": "Épingler en bas de page une barre avec tous les fuseaux (masquée en plein écran quand « Répartition page / lecteur » est activée)",
            "g.zoneSplit": "Répartition page / lecteur💬",
            "g.zoneSplit.t": "Activé : la barre collée en bas ne s’affiche que sur les pages (masquée en plein écran) et la barre du haut seulement en plein écran / dans le lecteur. Désactivé : chacune suit son propre réglage",
            "g.date": "Afficher la date💬",
            "g.date.t": "Afficher année-mois-jour",
            "g.weekday": "Jour de la semaine💬",
            "g.weekday.t": "Afficher le jour de la semaine",
            "g.lunar": "Calendrier lunaire💬",
            "g.lunar.t": "Ajouter la date lunaire pour l’heure de Pékin",
            "g.festival": "Afficher les fêtes💬",
            "g.festival.t": "Fêtes solaires et lunaires (Nouvel An chinois, Lanternes, Bateau-dragon, Qixi, Mi-Automne, Double Neuf, Laba, réveillon…) ; la région suit la ville météo par défaut / @ville : Chine continentale / Hong Kong / Taïwan / international",
            "g.term": "Afficher les termes solaires💬",
            "g.term.t": "Afficher les 24 termes solaires (ex. 冬至 / 清明) le jour où ils tombent",
            "g.fu": "Afficher 数九 / 数伏💬",
            "g.fu.t": "Afficher la période froide 数九 (dès le solstice d’hiver) et la période chaude 三伏 (dès le solstice d’été), avec le jour en cours",
            "g.dwell": "Durée d’affichage💬：",
            "g.dwell.t": "Secondes pendant lesquelles chaque catégorie centrale reste à l’écran (1–600, défaut 30) avant de passer à la suivante",
            "g.gap": "Intervalle💬：",
            "g.gap.t": "Secondes où la partie centrale reste vide entre deux catégories (0–600, défaut 0 = sans pause) ; il ne reste que la date et l’heure",
            "g.cd": "Comptes à rebours perso💬 :",
            "g.cd.t": "Une par ligne sous la forme « Nom=AAAA-MM-JJ » (accepte aussi « Nom 2027-02-06 » et « Nom : 2027-02-06 » ; les lignes commençant par # sont des commentaires). Chaque entrée devient « J-x avant… / c’est aujourd’hui / J+x depuis… » et défile comme catégorie centrale avec la date lunaire, les fêtes et le jour de la semaine",
            "g.hideZoneName": "Masquer les noms de fuseaux💬",
            "g.hideZoneName.t": "Avec plusieurs fuseaux, masquer la ville / le fuseau et ne garder que l’heure, la date, etc.",
            "z.legend": "Fuseaux horaires",
            "z.list": "Liste des fuseaux💬 :",
            "z.list.t": "Un fuseau par ligne ; la première ligne est le fuseau principal (date et jour complets). Écrivez « ID de fuseau nom affiché » ; « nom affiché ID », un simple nom de ville ou UTC+8 fonctionnent aussi ; ajoutez « @ville » en fin de ligne pour la météo de cette ligne",
            "z.preview": "Page d’info💬",
            "z.preview.t": "Ouvre un nouvel onglet listant pour chaque fuseau : date, jour, calendrier lunaire, fête, terme solaire, 数九/数伏, météo et heure ; la fermer la ferme",
            "z.previewTitle": "Infos horloge",
            "z.pName": "Fuseau",
            "z.pDate": "Date",
            "z.pWeekday": "Jour",
            "z.pLunar": "Lunaire",
            "z.pFestival": "Fête",
            "z.pTerm": "Terme solaire",
            "z.pFu": "Jiǔ / Fú",
            "z.pCd": "Comptes à rebours",
            "z.pWeather": "Météo",
            "z.pClock": "Heure",
            "z.defaultBtn": "Remplir 3 fuseaux courants",
            "z.sample": "Pékin / New York / Londres",
            "z.hint1": "Une par ligne, ex. :",
            "z.hint2": "Un simple nom de ville suffit : 纽约",
            "z.hint3": "Ajoutez @ville en fin de ligne pour la météo, ex. Asia/Tokyo 东京 @大阪",
            "z.hint4": "Pour les villes et comtés, écrivez le nom complet : 浙江省杭州市 / 北京市朝阳区 (un simple 朝阳 est ambigu)",
            "z.hint5": "Si des lignes ne s’appliquent pas, voir les avertissements jaunes dans la console",
            "p.legend": "Position du minuteur",
            "p.left": "Gauche",
            "p.center": "Centre",
            "p.right": "Droite",
            "p.top": "Décalage vers le haut :",
            "p.transverse": "Décalage horizontal :",
            "p.fs": "Plein écran / plein écran page",
            "p.page": "Vidéo intégrée",
            "p.bottomBar": "Collé en bas",
            "p.pageTop": "Décalage vers le haut :",
            "p.pageTransverse": "Décalage horizontal :",
            "f.legend": "Police du minuteur",
            "f.topfont": "Taille de police principale💬 :",
            "f.topfont.t": "Taille de base de la barre d’heure supérieure ; les autres niveaux en dérivent proportionnellement et s’adaptent à la taille de la vidéo",
            "f.min": "Minimal💬 :",
            "f.min.t": "Taille minimale, pour une image très petite",
            "f.small": "Petit💬 :",
            "f.small.t": "Taille réduite pour une petite image",
            "f.medium": "Moyen💬 :",
            "f.medium.t": "Taille moyenne pour une image normale",
            "f.large": "Grand💬 :",
            "f.large.t": "Grande taille pour une grande image",
            "f.max": "Maximal💬 :",
            "f.max.t": "Taille maximale pour une très grande image",
            "f.page": "Taille horloge web💬 :",
            "f.page.t": "Taille de l’horloge flottante web (pages sans vidéo) ; la barre d’heure de la vidéo intégrée utilise la « Taille intégrée » ci-dessous. 0 = taille automatique selon l’image",
            "f.pageWindow": "Taille intégrée💬 :",
            "f.pageWindow.t": "Taille de la barre d’heure de la vidéo intégrée (fenêtre de lecture hors plein écran) ; indépendante des paliers plein écran et de l’horloge web ; 0 = taille automatique selon l’image",
            "f.bottom": "Taille barre du bas💬 :",
            "f.bottom.t": "Taille de la barre multi-fuseaux ; 0 = auto (suit « Petit », plafonné à 20 px sur ordinateur et 15 px sur mobile). Couleur, opacité, halo et police suivent les réglages ci-dessus et « Couleur / opacité »",
            "f.font": "Police☁💬 :",
            "f.font.t": "Les entrées ☁ se chargent en ligne (seule la police choisie est téléchargée) ; retour à une police système si échec",
            "f.online": "Polices en ligne☁💬",
            "f.online.t": "Désactivé : aucune police chargée en ligne, seules les polices intégrées et système sont utilisées",
            "f.source": "Source des polices💬 :",
            "f.source.t": "Source CSS des polices en ligne ; passez à la suivante en cas d’échec",
            "f.custom": "Police personnalisée💬 :",
            "f.custom.t": "Une police installée sur l’appareil (ex. 方正兰亭黑), placée avant la police choisie ; vide = aucune",
            "f.custom.ph": "Vide = aucune",
            "f.customCss": "CSS de police personnalisé💬 :",
            "f.customCss.t": "URL d’un CSS de police hébergé par vous (http/https), chargé en plus si rempli",
            "f.hint": "Les polices de sous-titres (butter, Noto Serif, pinceau, gros titres de bandes-annonces…) sont dans les groupes ☁ ; le premier usage nécessite un téléchargement, puis le cache du navigateur prend le relais. En cas d’échec, retour à une police système : l’horloge reste lisible.",
            "f.legacy": "(Ancien) ",
            "c.legend": "Couleur / opacité",
            "c.fg": "Première couleur💬 :",
            "c.fg.t": "Couleur du texte : tout format CSS (nommé comme Red, Green, Blue ; hex, rgb, hsl, lch)",
            "c.bg": "Fond💬 :",
            "c.bg.t": "Couleur de fond : tout format CSS (nommé comme Red, Green, Blue ; hex, rgb, hsl, lch)",
            "c.stroke": "Couleur du halo💬 :",
            "c.stroke.t": "Couleur du halo : tout format CSS (nommé comme Red, Green, Blue ; hex, rgb, hsl, lch)",
            "c.opacity": " opacité :",
            "c.fgOp.t": "Opacité du texte 0~255",
            "c.bgOp.t": "Opacité du fond 0~255",
            "c.strokeOp.t": "Opacité du halo 0~255",
            "c.global": "Opacité globale💬 :",
            "c.global.t": "Opacité globale (0-1, décimales acceptées)",
            "c.preview": "Aperçu en direct💬 :",
            "c.preview.t": "Se met à jour dès que vous changez la couleur ou l’opacité du fond ; le damier signifie transparent",
            "c.rainbow": "Arc-en-ciel par lettre (onde)",
            "c.rainbow.t": "Onde arc-en-ciel caractère par caractère + halo néon : chaque glyphe a sa teinte et un décalage de phase, l’arc-en-ciel balaie le texte avec un halo assorti ; activé, les couleurs de texte et de halo sont ignorées",
            "rb.rainbow": "Arc-en-ciel",
            "rb.neon": "Néon",
            "rb.aurora": "Aurore",
            "rb.sunset": "Crépuscule",
            "rb.gold": "Or fondu",
            "rb.spectrum": "光谱",
            "rb.candy": "糖果",
            "rb.ocean": "深海",
            "rb.forest": "森林",
            "rb.fire": "烈焰",
            "rb.ice": "冰晶",
            "rb.pastel": "马卡龙",
            "rb.cyber": "赛博",
            "rb.rose": "玫瑰",
            "rb.tropical": "热带",
            "rb.grape": "葡萄",
            "rb.magma": "岩浆",
            "rb.mint": "薄荷",
            "b.save": "Enregistrer",
            "b.close": "Fermer",
            "b.reset": "Réinitialiser",
            "b.cloudUp": "Envoyer vers le cloud",
            "b.cloudDown": "Restaurer depuis le cloud",
            "cloud.title": "Stockage cloud (WebDAV direct)",
            "cloud.hint": "Indiquez une URL lisible et inscriptible, p. ex. un fichier WebDAV 坚果云 ; le mot de passe reste sur cet appareil et n’est jamais écrit dans les sauvegardes.",
            "cloud.urlPh": "https://dav.jianguoyun.com/dav/backup/clock.json",
            "cloud.userPh": "Utilisateur",
            "cloud.passPh": "Mot de passe",
            "cloud.needUrl": "Indiquez d’abord l’URL du stockage cloud",
            "cloud.uploading": "Envoi…",
            "cloud.uploaded": "Envoyé",
            "cloud.uploadFail": "Échec de l’envoi : ",
            "cloud.loading": "Lecture de la configuration cloud…",
            "cloud.loadFail": "Échec de la lecture : ",
            "cloud.restored": "{n} réglages restaurés, rechargement…",
            "cloud.bad": "La sauvegarde cloud est invalide",
            "cloud.noXhr": "Ce gestionnaire de scripts n’autorise pas les requêtes intersites",
            "cloud.netErr": "Erreur réseau",
            "cloud.timeout": "Délai dépassé",
"b.cloudDiag": "Diagnostic",
"cloud.diagRunning": "Diagnostic en cours…",
"cloud.diagUrlBad": "L’URL doit commencer par http:// ou https://",
"cloud.diagOk": "Diagnostic réussi, vous pouvez envoyer",
"cloud.diagFail": "Diagnostic échoué, corrigez d’abord la première erreur",            "b.backup": "Exporter la config",
            "b.restore": "Importer la config",
            "tips.default": "Astuce : cliquez sur Enregistrer pour garder vos réglages",
            "tips.saved": "Astuce : enregistré !",
            "tips.savedAgain": "Astuce : enregistré à nouveau !",
            "tips.reset": "Réinitialisé — cliquez sur Enregistrer pour garder !",
            "alert.noBackup": "Rien n’a encore été enregistré — cliquez d’abord sur Enregistrer",
            "alert.exported": "{n} réglages exportés ; sur un autre appareil, utilisez Importer la config",
            "alert.restored": "{n} réglages restaurés ; la page va se recharger",
            "alert.invalid": "Fichier de sauvegarde invalide",
            "k.title": "Raccourcis",
            "k.open": "ouvrir le panneau de réglages",
            "k.up": "/ ou pavé / : remonter",
            "k.down": "* ou pavé * : descendre",
            "gh.legend": "Gestes et touches",
            "gh.drag": "Maintenir la barre de titre et glisser : déplacer le panneau (au moins 60 px restent visibles)",
            "gh.scroll": "Balayer vers le haut/bas dans le panneau : parcourir les réglages (barre de défilement si le panneau dépasse l’écran)",
            "gh.close": "Toucher ╳ en haut à droite ou Fermer en bas : masquer le panneau",
            "gh.keys": "Clavier externe : / remonte d’un écran, * descend d’un écran (ignoré pendant la saisie)",
            "k.keyUp": "Pavé num. *",
            "k.up": "faire défiler vers le haut",
            "k.keyDown": "Pavé num. /",
            "k.down": "faire défiler vers le bas"
        }
    };
    // 字体分组 / 字体源 / 字体条目的文案键（值本身仍留在 FONT_GROUPS、FONT_CSS_SOURCES 里做中文兜底）
    var VFC_FONT_LABEL = {
        "LXGW WenKai Mono TC": { zh: "霞鹜文楷等宽（默认）", en: "LXGW WenKai Mono (default)", fr: "LXGW WenKai Mono (par défaut)" },
        "HarmonyOS Sans SC Medium": { zh: "HarmonyOS Sans", en: "HarmonyOS Sans", fr: "HarmonyOS Sans" },
        "ZCOOL QingKe HuangYou": { zh: "站酷庆科黄油体·短视频大字幕", en: "ZCOOL QingKe HuangYou · big short-video captions", fr: "ZCOOL QingKe HuangYou · gros sous-titres de vidéos courtes" },
        "ZCOOL KuaiLe": { zh: "站酷快乐体·综艺花字", en: "ZCOOL KuaiLe · variety-show captions", fr: "ZCOOL KuaiLe · lettrages d’émissions" },
        "ZCOOL XiaoWei": { zh: "站酷小薇·文艺片标题", en: "ZCOOL XiaoWei · arthouse titles", fr: "ZCOOL XiaoWei · titres de films d’auteur" },
        "Noto Serif SC": { zh: "思源宋体·片头片尾字幕", en: "Noto Serif SC · opening and end credits", fr: "Noto Serif SC · générique début et fin" },
        "Noto Sans SC": { zh: "思源黑体·新闻字幕条", en: "Noto Sans SC · news lower thirds", fr: "Noto Sans SC · bandeaux d’info" },
        "Ma Shan Zheng": { zh: "马善政毛笔楷书·古装片名", en: "Ma Shan Zheng · brush script for period dramas", fr: "Ma Shan Zheng · calligraphie pinceau, films historiques" },
        "Long Cang": { zh: "龙藏体·手写片名", en: "Long Cang · handwritten titles", fr: "Long Cang · titres manuscrits" },
        "Zhi Mang Xing": { zh: "行书手写·武侠片名", en: "Zhi Mang Xing · running script for wuxia titles", fr: "Zhi Mang Xing · écriture courante, titres wuxia" },
        "Liu Jian Mao Cao": { zh: "草书手写·书法片名", en: "Liu Jian Mao Cao · cursive calligraphy titles", fr: "Liu Jian Mao Cao · titres en calligraphie cursive" },
        "Anton": { zh: "Anton·预告片大字", en: "Anton · trailer headlines", fr: "Anton · gros titres de bandes-annonces" },
        "Bebas Neue": { zh: "Bebas Neue·片头时间码", en: "Bebas Neue · title timecode", fr: "Bebas Neue · timecode de générique" },
        "Oswald": { zh: "Oswald·下横条字幕", en: "Oswald · lower-third captions", fr: "Oswald · sous-titres en bandeau bas" },
        "Archivo Black": { zh: "Archivo Black·体育比分割幕", en: "Archivo Black · sports score captions", fr: "Archivo Black · incrustations de scores sportifs" },
        "Staatliches": { zh: "Staatliches·海报标题", en: "Staatliches · poster titles", fr: "Staatliches · titres d’affiche" },
        "Six Caps": { zh: "Six Caps·极窄片头", en: "Six Caps · ultra-condensed opener", fr: "Six Caps · générique ultra-condensé" },
        "Rubik Mono One": { zh: "Rubik Mono One·综艺大标题", en: "Rubik Mono One · variety-show headlines", fr: "Rubik Mono One · grands titres d’émissions" },
        "Alfa Slab One": { zh: "Alfa Slab One·复古slab", en: "Alfa Slab One · retro slab", fr: "Alfa Slab One · slab rétro" },
        "Bungee": { zh: "Bungee·霓虹招牌片头", en: "Bungee · neon-sign opener", fr: "Bungee · enseigne néon" },
        "Cinzel": { zh: "Cinzel·史诗奇幻片名", en: "Cinzel · epic fantasy titles", fr: "Cinzel · titres épiques et fantastiques" },
        "Playfair Display": { zh: "Playfair Display·文艺片婚礼", en: "Playfair Display · arthouse and wedding", fr: "Playfair Display · film d’auteur, mariage" },
        "Bodoni Moda": { zh: "Bodoni Moda·时尚纪录片", en: "Bodoni Moda · fashion documentaries", fr: "Bodoni Moda · documentaires mode" },
        "Marcellus": { zh: "Marcellus·古典片名", en: "Marcellus · classical titles", fr: "Marcellus · titres classiques" },
        "Rye": { zh: "Rye·西部片", en: "Rye · westerns", fr: "Rye · westerns" },
        "Black Ops One": { zh: "Black Ops One·动作片", en: "Black Ops One · action films", fr: "Black Ops One · films d’action" },
        "Orbitron": { zh: "Orbitron·科幻HUD", en: "Orbitron · sci-fi HUD", fr: "Orbitron · HUD science-fiction" },
        "Rajdhani": { zh: "Rajdhani·科技字幕条", en: "Rajdhani · tech captions", fr: "Rajdhani · bandeaux techno" },
        "Teko": { zh: "Teko·运动倒计时", en: "Teko · sports countdown", fr: "Teko · compte à rebours sportif" },
        "Share Tech Mono": { zh: "Share Tech Mono·数码仪表", en: "Share Tech Mono · digital gauges", fr: "Share Tech Mono · afficheurs numériques" },
        "VT323": { zh: "VT323·CRT荧光屏", en: "VT323 · CRT phosphor screen", fr: "VT323 · écran CRT" },
        "Press Start 2P": { zh: "Press Start 2P·像素游戏", en: "Press Start 2P · pixel games", fr: "Press Start 2P · jeux pixel" },
        "Audiowide": { zh: "Audiowide·赛车HUD", en: "Audiowide · racing HUD", fr: "Audiowide · HUD de course" },
        "Michroma": { zh: "Michroma·太空片头", en: "Michroma · space opener", fr: "Michroma · générique spatial" },
        "Electrolize": { zh: "Electrolize·电子仪表", en: "Electrolize · electronic meters", fr: "Electrolize · instruments électroniques" },
        "Russo One": { zh: "Russo One·机械军事", en: "Russo One · mechanical and military", fr: "Russo One · mécanique, militaire" },
        "Play": { zh: "Play·通用科技体", en: "Play · general tech", fr: "Play · techno générique" },
        "Microsoft YaHei": { zh: "微软雅黑", en: "Microsoft YaHei", fr: "Microsoft YaHei" },
        "SimHei": { zh: "黑体", en: "SimHei (Hei)", fr: "SimHei (Hei)" },
        "SimSun": { zh: "宋体", en: "SimSun (Song)", fr: "SimSun (Song)" },
        "KaiTi": { zh: "楷体", en: "KaiTi (Kai)", fr: "KaiTi (Kai)" },
        "FangSong": { zh: "仿宋", en: "FangSong", fr: "FangSong" },
        "LiSu": { zh: "隶书", en: "LiSu (clerical script)", fr: "LiSu (écriture des clercs)" },
        "YouYuan": { zh: "幼圆", en: "YouYuan (rounded)", fr: "YouYuan (arrondie)" },
        "STXihei": { zh: "华文细黑", en: "STXihei (light Hei)", fr: "STXihei (Hei fin)" },
        "STHeiti": { zh: "华文黑体", en: "STHeiti", fr: "STHeiti" },
        "STHupo": { zh: "华文琥珀", en: "STHupo", fr: "STHupo" },
        "STXingkai": { zh: "华文行楷", en: "STXingkai (running script)", fr: "STXingkai (cursive)" },
        "STXinwei": { zh: "华文新魏", en: "STXinwei (Wei script)", fr: "STXinwei (style Wei)" },
        "STZhongsong": { zh: "华文中宋", en: "STZhongsong (medium Song)", fr: "STZhongsong (Song moyen)" },
        "Source Han Sans SC": { zh: "思源黑体（本机版）", en: "Source Han Sans SC (local)", fr: "Source Han Sans SC (locale)" },
        "Source Han Serif SC": { zh: "思源宋体（本机版）", en: "Source Han Serif SC (local)", fr: "Source Han Serif SC (locale)" },
        "PingFang SC": { zh: "苹方（Mac）", en: "PingFang SC (Mac)", fr: "PingFang SC (Mac)" },
        "Hiragino Sans GB": { zh: "冬青黑体（Mac）", en: "Hiragino Sans GB (Mac)", fr: "Hiragino Sans GB (Mac)" },
        "Impact": { zh: "Impact·经典大字幕", en: "Impact · classic big captions", fr: "Impact · gros sous-titres classiques" },
        "Arial Black": { zh: "Arial Black·粗黑", en: "Arial Black · heavy black", fr: "Arial Black · gras noir" },
        "Bahnschrift SemiBold Condensed": { zh: "Bahnschrift·DIN窄体", en: "Bahnschrift · DIN condensed", fr: "Bahnschrift · DIN condensé" },
        "Segoe UI Black": { zh: "Segoe UI Black", en: "Segoe UI Black", fr: "Segoe UI Black" },
        "Franklin Gothic Medium": { zh: "Franklin Gothic", en: "Franklin Gothic", fr: "Franklin Gothic" },
        "Trebuchet MS": { zh: "Trebuchet MS", en: "Trebuchet MS", fr: "Trebuchet MS" },
        "Verdana": { zh: "Verdana", en: "Verdana", fr: "Verdana" },
        "Courier New": { zh: "Courier New·等宽", en: "Courier New · monospace", fr: "Courier New · chasse fixe" },
        "Menlo": { zh: "Menlo·等宽(Mac)", en: "Menlo · monospace (Mac)", fr: "Menlo · chasse fixe (Mac)" },
        "Arial": { zh: "系统默认(Arial)", en: "System default (Arial)", fr: "Par défaut (Arial)" }
    };
    var VFC_GROUP_LABEL = [
        { zh: "内置字体（离线可用）", en: "Built-in fonts (offline)", fr: "Polices intégrées (hors ligne)" },
        { zh: "影视字幕 · 中文 ☁", en: "Film subtitles · Chinese ☁", fr: "Sous-titres cinéma · chinois ☁" },
        { zh: "影视字幕 · 大片标题 ☁", en: "Film subtitles · blockbuster titles ☁", fr: "Sous-titres cinéma · titres de blockbusters ☁" },
        { zh: "科技数码（很适合显示时间）☁", en: "Tech / digital (great for time) ☁", fr: "Tech / numérique (idéal pour l’heure) ☁" },
        { zh: "系统字体 · 中文（本机装了才生效）", en: "System fonts · Chinese (only if installed)", fr: "Polices système · chinois (si installées)" },
        { zh: "系统字体 · 英文（本机装了才生效）", en: "System fonts · Latin (only if installed)", fr: "Polices système · latines (si installées)" }
    ];
    var VFC_SOURCE_LABEL = [
        { zh: "loli 镜像（国内较快）", en: "loli mirror (faster in China)", fr: "miroir loli (plus rapide en Chine)" },
        { zh: "Google 官方源", en: "Google official", fr: "Google officiel" },
        { zh: "font.im 备用镜像", en: "font.im fallback mirror", fr: "miroir de secours font.im" }
    ];
    function vfcPick(obj) {
        if (!obj) return "";
        var v = obj[vfcLang];
        if (v === undefined) v = obj.zh;
        return (v === undefined) ? "" : v;
    }
    function vfcT(key) {
        var pack = VFC_I18N[vfcLang] || VFC_I18N.zh;
        var s = pack ? pack[key] : undefined;
        if (s === undefined) s = VFC_I18N.zh[key];
        return (s === undefined) ? key : s;
    }
    function vfcTf(key, n) { return String(vfcT(key)).replace("{n}", String(n)); }

    // 面板底部 Tips 的状态（default / saved / savedAgain / reset），切语言后按状态重写，不会退回默认文案
    var vfcTipsState = "default";
    function vfcSetTips(state) {
        vfcTipsState = state || "default";
        if (!settingBox) return;
        var el = settingBox.querySelector("#vts-tips");
        if (!el) return;
        el.setAttribute("data-tips", vfcTipsState);
        el.textContent = vfcT("tips." + vfcTipsState);
    }

    // 字体/字体源下拉是按表生成的，这里就地改文案（不重建 select，当前选中项保持不变）
    function vfcBuildFontOptions() {
        if (!settingBox) return;
        var sel = settingBox.querySelector("#vts-font-style-name");
        if (sel) {
            var groups = sel.querySelectorAll("optgroup");
            for (var gi = 0; gi < groups.length; gi++) {
                if (VFC_GROUP_LABEL[gi]) groups[gi].label = vfcPick(VFC_GROUP_LABEL[gi]);
            }
            var opts = sel.querySelectorAll("option");
            for (var oi = 0; oi < opts.length; oi++) {
                var lab = VFC_FONT_LABEL[opts[oi].value];
                opts[oi].textContent = lab ? vfcPick(lab) : (vfcT("f.legacy") + opts[oi].value);
            }
        }
        var ssel = settingBox.querySelector("#vts-font-css-source");
        if (ssel) {
            var sopts = ssel.querySelectorAll("option");
            for (var si = 0; si < sopts.length; si++) {
                if (VFC_SOURCE_LABEL[si]) sopts[si].textContent = vfcPick(VFC_SOURCE_LABEL[si]);
            }
        }
    }

    // 把面板上带 data-i18n / data-i18n-title / -ph / -value / -label 的节点按当前语言重写一遍；
    // 只改文案，不动任何控件的值与状态（切语言不会丢掉没保存的改动）
    function vfcApplyLang() {
        if (!settingBox) return;
        var i, nodes;
        nodes = settingBox.querySelectorAll("[data-i18n]");
        for (i = 0; i < nodes.length; i++) nodes[i].textContent = vfcT(nodes[i].getAttribute("data-i18n"));
        nodes = settingBox.querySelectorAll("[data-i18n-title]");
        for (i = 0; i < nodes.length; i++) nodes[i].setAttribute("title", vfcT(nodes[i].getAttribute("data-i18n-title")));
        nodes = settingBox.querySelectorAll("[data-i18n-ph]");
        for (i = 0; i < nodes.length; i++) nodes[i].setAttribute("placeholder", vfcT(nodes[i].getAttribute("data-i18n-ph")));
        nodes = settingBox.querySelectorAll("[data-i18n-value]");
        for (i = 0; i < nodes.length; i++) {
            var v = vfcT(nodes[i].getAttribute("data-i18n-value"));
            nodes[i].setAttribute("value", v);
            try { nodes[i].value = v; } catch (e) {}
        }
        nodes = settingBox.querySelectorAll("[data-i18n-label]");
        for (i = 0; i < nodes.length; i++) nodes[i].setAttribute("label", vfcT(nodes[i].getAttribute("data-i18n-label")));
        nodes = settingBox.querySelectorAll(".vts-lang-btn");
        for (i = 0; i < nodes.length; i++) {
            if (nodes[i].getAttribute("data-lang") === vfcLang) nodes[i].classList.add("on");
            else nodes[i].classList.remove("on");
        }
        if (settingBox.querySelector("#vts-tips")) vfcSetTips(vfcTipsState);
    }

    // 标题栏「中 / EN / FR」：点一下立即切换并记住（切换只重写文案，不重建面板）
    function vfcBindLang() {
        if (!settingBox) return;
        var btns = settingBox.querySelectorAll(".vts-lang-btn");
        for (var i = 0; i < btns.length; i++) {
            btns[i].addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                var next = this.getAttribute("data-lang");
                if (next === vfcLang) return;
                vfcLang = vfcLangSave(next);
                vfcBuildFontOptions();
                vfcApplyLang();
            });
        }
        vfcApplyLang();
    }
//     if(pos == undefined){
//         vtsSet("pos",2);
//         pos = 2;
//     }
//     if(pos_top_space == undefined){
//         vtsSet("pos_top",10);
//         pos_top_space = 10;
//     }
    // ---- 本版默认样式：黄字 + 白色发光虚影 + 半透明 + 大字号 ----
    const DEFAULT_FONT_COLOR   = "#ffe100ff"; // 黄色字
    const DEFAULT_STROKE_COLOR = "#ffffffff"; // 白色虚影
    const DEFAULT_BG_COLOR     = "#00000000"; // 默认不要底色，只留虚影
    const DEFAULT_OPACITY      = 0.85;        // 整体半透明
    const DEFAULT_FONT_SIZES   = {min: 18, small: 24, medium: 34, large: 44, max: 54};
    // 以 medium 档为基准字号，其余四档按基准等比派生（沿用原 18/24/34/44/54 的比例）
    function deriveFontSizes(base) {
        base = Math.max(9, Math.round(Number(base) || DEFAULT_FONT_SIZES.medium));
        return {
            min: Math.max(9, Math.round(base * DEFAULT_FONT_SIZES.min / DEFAULT_FONT_SIZES.medium)),
            small: Math.max(9, Math.round(base * DEFAULT_FONT_SIZES.small / DEFAULT_FONT_SIZES.medium)),
            medium: base,
            large: Math.max(9, Math.round(base * DEFAULT_FONT_SIZES.large / DEFAULT_FONT_SIZES.medium)),
            max: Math.max(9, Math.round(base * DEFAULT_FONT_SIZES.max / DEFAULT_FONT_SIZES.medium))
        };
    }
    // ============ 字体库（0.6.6 扩充：影视字幕类 / 科技数码类 / 系统字体） ============
    // 选项文字里的「☁」= 这款需要联网从字体源加载；只加载当前选中的那一款，拉不到就自动回退系统字体
    const DEFAULT_FONT_CSS_SOURCE = "https://fonts.loli.net/css2";
    const FONT_CSS_SOURCES = [
        ["https://fonts.loli.net/css2", "loli 镜像（国内较快）"],
        ["https://fonts.googleapis.com/css2", "Google 官方源"],
        ["https://fonts.font.im/css2", "font.im 备用镜像"],
    ];
    // 在线字体没有的中文字形（如「周几」「农历十月廿六」）靠这条兜底链补齐
    const FONT_FALLBACK = '"Microsoft YaHei", "PingFang SC", Arial, sans-serif';
    const FONT_GROUPS = [
        { name: "内置字体（离线可用）", online: false, items: [
            ["LXGW WenKai Mono TC", "霞鹜文楷等宽（默认）"],
            ["HarmonyOS Sans SC Medium", "HarmonyOS Sans"],
        ]},
        { name: "影视字幕 · 中文 ☁", online: true, items: [
            ["ZCOOL QingKe HuangYou", "站酷庆科黄油体·短视频大字幕"],
            ["ZCOOL KuaiLe", "站酷快乐体·综艺花字"],
            ["ZCOOL XiaoWei", "站酷小薇·文艺片标题"],
            ["Noto Serif SC", "思源宋体·片头片尾字幕"],
            ["Noto Sans SC", "思源黑体·新闻字幕条"],
            ["Ma Shan Zheng", "马善政毛笔楷书·古装片名"],
            ["Long Cang", "龙藏体·手写片名"],
            ["Zhi Mang Xing", "行书手写·武侠片名"],
            ["Liu Jian Mao Cao", "草书手写·书法片名"],
        ]},
        { name: "影视字幕 · 大片标题 ☁", online: true, items: [
            ["Anton", "Anton·预告片大字"],
            ["Bebas Neue", "Bebas Neue·片头时间码"],
            ["Oswald", "Oswald·下横条字幕"],
            ["Archivo Black", "Archivo Black·体育比分割幕"],
            ["Staatliches", "Staatliches·海报标题"],
            ["Six Caps", "Six Caps·极窄片头"],
            ["Rubik Mono One", "Rubik Mono One·综艺大标题"],
            ["Alfa Slab One", "Alfa Slab One·复古slab"],
            ["Bungee", "Bungee·霓虹招牌片头"],
            ["Cinzel", "Cinzel·史诗奇幻片名"],
            ["Playfair Display", "Playfair Display·文艺片婚礼"],
            ["Bodoni Moda", "Bodoni Moda·时尚纪录片"],
            ["Marcellus", "Marcellus·古典片名"],
            ["Rye", "Rye·西部片"],
            ["Black Ops One", "Black Ops One·动作片"],
        ]},
        { name: "科技数码（很适合显示时间）☁", online: true, items: [
            ["Orbitron", "Orbitron·科幻HUD"],
            ["Rajdhani", "Rajdhani·科技字幕条"],
            ["Teko", "Teko·运动倒计时"],
            ["Share Tech Mono", "Share Tech Mono·数码仪表"],
            ["VT323", "VT323·CRT荧光屏"],
            ["Press Start 2P", "Press Start 2P·像素游戏"],
            ["Audiowide", "Audiowide·赛车HUD"],
            ["Michroma", "Michroma·太空片头"],
            ["Electrolize", "Electrolize·电子仪表"],
            ["Russo One", "Russo One·机械军事"],
            ["Play", "Play·通用科技体"],
        ]},
        { name: "系统字体 · 中文（本机装了才生效）", online: false, items: [
            ["Microsoft YaHei", "微软雅黑"],
            ["SimHei", "黑体"],
            ["SimSun", "宋体"],
            ["KaiTi", "楷体"],
            ["FangSong", "仿宋"],
            ["LiSu", "隶书"],
            ["YouYuan", "幼圆"],
            ["STXihei", "华文细黑"],
            ["STHeiti", "华文黑体"],
            ["STHupo", "华文琥珀"],
            ["STXingkai", "华文行楷"],
            ["STXinwei", "华文新魏"],
            ["STZhongsong", "华文中宋"],
            ["Source Han Sans SC", "思源黑体（本机版）"],
            ["Source Han Serif SC", "思源宋体（本机版）"],
            ["PingFang SC", "苹方（Mac）"],
            ["Hiragino Sans GB", "冬青黑体（Mac）"],
        ]},
        { name: "系统字体 · 英文（本机装了才生效）", online: false, items: [
            ["Impact", "Impact·经典大字幕"],
            ["Arial Black", "Arial Black·粗黑"],
            ["Bahnschrift SemiBold Condensed", "Bahnschrift·DIN窄体"],
            ["Segoe UI Black", "Segoe UI Black"],
            ["Franklin Gothic Medium", "Franklin Gothic"],
            ["Trebuchet MS", "Trebuchet MS"],
            ["Verdana", "Verdana"],
            ["Courier New", "Courier New·等宽"],
            ["Menlo", "Menlo·等宽(Mac)"],
            ["Arial", "系统默认(Arial)"],
        ]},
    ];

    // 按 id 查字体信息（family = 实际用于 CSS 的字族名）
    function fontMeta(id) {
        for (const g of FONT_GROUPS) {
            for (const it of g.items) {
                if (it[0] === id) return { id: it[0], family: it[2] || it[0], online: g.online };
            }
        }
        return null;
    }
    // 拼出完整的 font-family 串：自定义字体名 > 选中的字体 > 中文兜底链
    function fontStack(id) {
        let stack;
        if (!id || id === "Arial") {
            stack = "Arial";
        } else {
            const m = fontMeta(id);
            stack = '"' + (m ? m.family : id) + '", ' + FONT_FALLBACK;
        }
        const custom = (fontCustom || "").trim().replace(/["\\]/g, "");
        if (custom) stack = '"' + custom + '", ' + stack;
        return stack;
    }
    // 当前选中的是在线字体时，生成对应的 @import（只拉这一款）
    function onlineFontCssText() {
        if (onlineFont === false) return "";
        const urls = [];
        const m = fontMeta(fontStyle);
        if (m && m.online) {
            let src = DEFAULT_FONT_CSS_SOURCE;
            for (const s of FONT_CSS_SOURCES) {
                if (s[0] === fontCssSource) src = fontCssSource;
            }
            urls.push(src + "?family=" + encodeURIComponent(m.family).replace(/%20/g, "+") + "&display=swap");
        }
        const extra = (fontCustomCss || "").trim();
        if (/^https?:\/\//i.test(extra)) urls.push(extra);
        let css = "";
        for (const u of urls) css += '@import url("' + u.replace(/["\\]/g, "") + '");\n';
        return css;
    }
    function applyOnlineFontStyle() {
        CreateStyleElement("vts-online-font", onlineFontCssText(), true);
    }
    // 设置界面里的「字体源」下拉
    function buildFontSourceOptions() {
        let html = "";
        for (const s of FONT_CSS_SOURCES) {
            html += '<option value="' + s[0] + '">' + s[1] + '</option>';
        }
        return html;
    }
    // 设置界面里的字体下拉
    function buildFontOptions() {
        let html = "";
        for (const g of FONT_GROUPS) {
            html += '<optgroup label="' + g.name + '">';
            for (const it of g.items) html += '<option value="' + it[0] + '">' + it[1] + '</option>';
            html += '</optgroup>';
        }
        return html;
    }

    // 默认时区：第一行是主时区（带完整日期和星期），其余每行一个附加时区
    const DEFAULT_ZONE_LIST    = "Asia/Shanghai 北京\nAmerica/New_York 纽约\nEurope/London 伦敦";

    // 初始化值
    fullShow = (fullShow == undefined)?false:fullShow;
    hideTimeBar = (hideTimeBar == undefined)?false:hideTimeBar;
    showSecond = (showSecond == undefined)?true:showSecond;
    pos = (pos == undefined)?2:pos;
    pos_top_space = (pos_top_space == undefined)?14:pos_top_space;
    pos_transverse_space = (pos_transverse_space == undefined)?0:pos_transverse_space;
    pos_page = (pos_page == undefined)? Number(pos) : Number(pos_page);
    pos_top_page = (pos_top_page == undefined)? Number(pos_top_space) : Number(pos_top_page);
    pos_transverse_page = (pos_transverse_page == undefined)? Number(pos_transverse_space) : Number(pos_transverse_page);
    bottom_pos = (bottom_pos == undefined)? 1 : Number(bottom_pos);

    // 兼容旧版：未存顶端基准时，沿用旧的 medium 档作为基准
    if (topFont == undefined || topFont === null) {
        var legacyMedium = vtsGet("medium_font");
        topFont = (legacyMedium != undefined) ? legacyMedium : DEFAULT_FONT_SIZES.medium;
    }
    topFont = Math.max(9, Math.min(99, Math.round(Number(topFont) || DEFAULT_FONT_SIZES.medium)));
    var _fs = deriveFontSizes(topFont);
    fontSize_min = _fs.min; fontSize_small = _fs.small; fontSize_medium = _fs.medium; fontSize_large = _fs.large; fontSize_max = _fs.max;

    fontColor = (fontColor == undefined)?DEFAULT_FONT_COLOR:fontColor;
    fontStyle = (fontStyle == undefined)?"LXGW WenKai Mono TC":fontStyle;
    bgColor = (bgColor == undefined)?DEFAULT_BG_COLOR:bgColor;
    barOpacity = (barOpacity == undefined)?DEFAULT_OPACITY:barOpacity;
    timeOffset = (timeOffset == undefined)?8:timeOffset;
    showStroke = (showStroke == undefined)?true:showStroke;
    strokeColor = (strokeColor == undefined)?DEFAULT_STROKE_COLOR:strokeColor;
    multiZone = (multiZone == undefined || multiZone === "")?DEFAULT_ZONE_LIST:multiZone;
    webClock = (webClock == undefined)?true:webClock;
    inlineShow = (inlineShow == undefined)?true:inlineShow;
    pageFontSize = (pageFontSize == undefined)?16:pageFontSize;
    pageWindowFont = (pageWindowFont == undefined)? 0 : Number(pageWindowFont);
    bottomFontSize = (bottomFontSize == undefined || isNaN(Number(bottomFontSize)))?0:Number(bottomFontSize);
    bottomBarOn = (bottomBarOn == undefined)?true:bottomBarOn;
    zoneSplit = (zoneSplit == undefined)?true:zoneSplit;
    cycleDwell = Math.max(1, Math.min(600, Number(cycleDwell)));
    if (cycleDwell !== cycleDwell) cycleDwell = 30; // NaN 兜底，默认停留 30 秒
    cycleGap = Math.max(0, Math.min(600, Number(cycleGap)));
    if (cycleGap !== cycleGap) cycleGap = 0; // NaN 兜底，默认无空窗
    countdownList = (countdownList == null) ? "" : String(countdownList);//v12.2.0.13.0：倒计日原文
    showPreview = (showPreview == undefined)?false:showPreview;
    rainbowText = (rainbowText == undefined)?false:rainbowText;
    if (!RAINBOW_PALETTES[rainbowStyle]) rainbowStyle = "rainbow";
    weatherShow = (weatherShow == undefined)?true:weatherShow;
    weatherCity = (weatherCity == undefined || weatherCity === null) ? "" : String(weatherCity).trim();
    showDate = (showDate == undefined)?true:showDate;
    showWeekday = (showWeekday == undefined)?true:showWeekday;
    showLunar = (showLunar == undefined)?true:showLunar;
    showFestival = (showFestival == undefined)?true:showFestival;
    showTerm = (showTerm == undefined)?true:showTerm;
    showFu = (showFu == undefined)?true:showFu;
    hideZoneName = (hideZoneName == undefined)?false:hideZoneName;
    onlineFont = (onlineFont == undefined)?true:onlineFont;
    fontCssSource = (fontCssSource == undefined || fontCssSource === "")?DEFAULT_FONT_CSS_SOURCE:fontCssSource;
    fontCustom = (fontCustom == undefined)?"":fontCustom;
    fontCustomCss = (fontCustomCss == undefined)?"":fontCustomCss;

    // 首次运行本版时，强制套用一次新的视觉方案（黄字/白虚影/大字号/半透明），之后仍可在设置里自由修改
    const STYLE_VERSION_TAG = "style_v050_applied";
    if (GM_getValue(STYLE_VERSION_TAG) != true) {
        fontColor = DEFAULT_FONT_COLOR;
        strokeColor = DEFAULT_STROKE_COLOR;
        bgColor = DEFAULT_BG_COLOR;
        barOpacity = DEFAULT_OPACITY;
        showStroke = true;
        topFont = DEFAULT_FONT_SIZES.medium;
        var _fsInit = deriveFontSizes(topFont);
        fontSize_min = _fsInit.min; fontSize_small = _fsInit.small; fontSize_medium = _fsInit.medium; fontSize_large = _fsInit.large; fontSize_max = _fsInit.max;
        vtsSet("font_color", fontColor);
        vtsSet("stroke_color", strokeColor);
        vtsSet("bg_color", bgColor);
        vtsSet("bar_opacity", barOpacity);
        vtsSet("show_stroke", showStroke);
        vtsSet("top_font", topFont);
        GM_setValue(STYLE_VERSION_TAG, true);
    }

    // 颜色统一成 #rrggbbaa：老版本可能存过命名色/"rgb()"这类写法，
    // 直接对字符串做 substring 裁剪会把取色器和透明度解析弄坏
    function normalizeColor(color, fallback) {
        if (typeof color !== "string") return fallback;
        const c = color.trim();
        if (/^#[0-9a-f]{6}$/i.test(c)) return c.toLowerCase() + "ff";
        if (/^#[0-9a-f]{8}$/i.test(c)) return c.toLowerCase();
        if (/^#[0-9a-f]{3}$/i.test(c)) {
            return "#" + c.slice(1).split("").map(function (x) { return x + x; }).join("") + "ff";
        }
        try {
            const ctx = document.createElement("canvas").getContext("2d");
            ctx.fillStyle = "#010203"; // 哨兵值：赋值失败时仍是它
            ctx.fillStyle = c;
            const v = String(ctx.fillStyle);
            if (v === "#010203") return fallback;
            if (/^#[0-9a-f]{6}$/i.test(v)) return v + "ff";
            const m = v.match(/^rgba?\(([^)]+)\)$/i);
            if (m) {
                const p = m[1].split(",").map(function (x) { return parseFloat(x); });
                const hex = function (n) {
                    const h = Math.round(n).toString(16);
                    return h.length === 1 ? "0" + h : h;
                };
                const a = p.length > 3 ? Math.round(p[3] * 255) : 255;
                return "#" + hex(p[0]) + hex(p[1]) + hex(p[2]) + hex(a);
            }
        } catch (e) {}
        return fallback;
    }
    fontColor = normalizeColor(fontColor, DEFAULT_FONT_COLOR);
    bgColor = normalizeColor(bgColor, DEFAULT_BG_COLOR);
    strokeColor = normalizeColor(strokeColor, DEFAULT_STROKE_COLOR);
    // v12.2.0.11.2：老用户若早已改过背景色（不等于默认值），也视为「自定义背景」，网页时钟不再用内置淡黑底盖掉
    pageBgCustom = !!pageBgCustom || (bgColor.toLowerCase() !== DEFAULT_BG_COLOR);

    applyOnlineFontStyle();// 按当前选中的字体挂载在线字体
    /* ===== MP v2：菜单只留「面板：开启 / 面板：关闭」，直接开关脚本自带的设置面板 ===== */
    var MP = __mkMPanel('vtclock', '全屏时钟设置');
    function closeSetting() {
        try { if (settingBox) settingBox.style.display = 'none'; } catch (e) {}
    }
    MP.attach({
        open: openSetting,
        close: closeSetting,
        isOpen: function () {
            try { return !!(settingBox && settingBox.isConnected && settingBox.style.display !== 'none'); } catch (e) { return false; }
        },
        mount: function () { return settingBox || null; }
    });
    let menu1 = null;   // 原「设置」项已并入 MP 的面板开启/关闭

    // 手机端入口悬浮按钮 ⏱ 已移除：设置面板统一从插件菜单「设置」打开
    // // 计时器位置
    // var pos = 2;
    // // 计时器字体大小
    // var fontSize = 32;
    // // 计时器字体
    // var fontStyle = "微软雅黑";

    let rootBox;
    var settingBox;
    let isBrowserDark = false;
    function openSetting() {
        // 面板本体在 shadow DOM 里，document.querySelector("#vt-setting") 永远查不到，
        // 之前每次点菜单都会叠一层新面板，这里改用宿主节点判断
        var _vtHost = document.getElementById("vt-setting-shadow");
        if (_vtHost) {           // 已建过：关闭只是隐藏，重新打开时直接显示回来
            try { if (settingBox) settingBox.style.display = 'block'; } catch (e) {}
            return;
        }
        settingBox = null;
        var settingStyle = document.createElement("style");
        settingStyle.type="text/css";
        settingStyle.id="vt-classs";
        var settingStyleInner = `
        div#vt-setting {
            ${IS_MOBILE
                ? `top: calc(8px + ${SAFE_TOP});
            left: calc(8px + ${SAFE_LEFT});
            width: calc(100vw - 16px - ${SAFE_LEFT} - ${SAFE_RIGHT});
            max-height: 76vh;`
                : `top: 40px;
            left: calc(100vw - 300px);
            width: 250px;
            max-height: 82vh;`}
            border: 1px solid gray;
            position: fixed;
            display: block;
            z-index: 100000;
            margin: 0;
            padding: 0;
            border-radius: 6px;
            font-size: ${IS_MOBILE ? "14px" : "small"};
            overflow-y: auto;
            -webkit-overflow-scrolling: touch;
            color-scheme: light dark;
        }
        #vt-setting.light {
            color: black;
            background-color: white;
            color-scheme: light;
        }
        #vt-setting.dark {
            color: black;
            background-color: #4a4a4a;
            color-scheme: dark;
        }
        #vts-title {
            background-color:gray;
            display: inline-table;
            width: 100%;
            border-top-left-radius: 5px;
            border-top-right-radius: 5px;
            padding: ${IS_MOBILE ? "8px 0px" : "3px 0px"};
            text-align: center;
            color: white;
            cursor: move;
            height: ${IS_MOBILE ? "24px" : "17px"};
            line-height: ${IS_MOBILE ? "24px" : "17px"};
            user-select:none;
            -webkit-user-select:none;
            touch-action: none; /* 手机上拖标题时不触发页面滚动 */
        }
        #vts-lang {
            position: absolute;
            left: 3px;
            top: ${IS_MOBILE ? "9px" : "3px"};
            display: inline-flex;
            gap: 2px;
            z-index: 2;
            line-height: 1;
        }
        .vts-lang-btn {
            font: inherit;
            font-size: ${IS_MOBILE ? "12px" : "10px"};
            line-height: 1;
            padding: 2px 4px;
            margin: 0;
            border: 1px solid rgba(255,255,255,0.45);
            border-radius: 3px;
            background: transparent;
            color: #fff;
            opacity: 0.6;
            cursor: pointer;
            -webkit-tap-highlight-color: transparent;
        }
        .vts-lang-btn.on {
            background: #fff;
            color: #333;
            opacity: 1;
            font-weight: 600;
        }
        #vts-close-btn {
            right: 0px;top:
            0px;font-size: 17px;
            position: absolute;
            background-color: #d77c84;
            width: 44px;
            height: 22px;
            line-height: 24px;
            border-top-right-radius: 5px;
            user-select:none;
        }
        #vts-close-btn:hover {
            background-color: #e81123;
            cursor: default;
        }
        div#vts-general {
            margin-top: 5px;
        }
        .vts-check, .vts-row {
            display: flex;
            align-items: center;
            gap: 4px;
            margin: 6px 0;
        }
        .vts-check {
            cursor: pointer;
        }
        .vts-check input, .vts-row input {
            flex: none;
            margin: 0;
        }
        #vts-pos input,#vts-general input {
            margin-right: 5px;
        }
        #vts-pos input:is(:nth-child(4),:nth-child(6)) {
            margin-left: 35px;
        }
        .vts-fieldset {
            border: 1px solid #c7c7c7;
            padding: 5px;
            margin: auto 5px 2px;
        }
        .vts-fieldset>legend {
            font-size: small;
            color: gray;
            width: auto;
            padding: 0px 5px;
        }
        .vts-subgroup { margin: 6px 0; padding: 4px 2px; border-top: 1px dashed rgba(128,128,128,.35); }
        .vts-subgroup:first-of-type { border-top: none; margin-top: 2px; }
        .vts-subgroup-title { font-size: 11px; color: gray; margin-bottom: 3px; }
        #vts-font input,#vts-pos-top,#vts-pos-transverse,#vts-pos-top-page,#vts-pos-transverse-page,#vts-page-window-font,#vts-font-style-name,#vts-color input {
            width: 110px;
            font-size: revert;
            outline: revert;
            border: revert;
            appearance: revert;
        }
        #vts-color input.vts-opacity-input-number {
            width: 42px;
        }
        #vts-color input.vts-input {
            width: 52px;
            height: 22px;
            padding: 0 2px;
        }
        /* v12.2.0.11.2：棋盘格预览底（棋盘格 = 完全透明） */
        #vts-preview-box {
            margin: 4px 0 2px;
            padding: 4px;
            border: 1px solid #c7c7c7;
            border-radius: 4px;
            overflow: hidden;
            background-color: #fff;
            background-image:
                linear-gradient(45deg, #cfcfcf 25%, transparent 25%, transparent 75%, #cfcfcf 75%),
                linear-gradient(45deg, #cfcfcf 25%, transparent 25%, transparent 75%, #cfcfcf 75%);
            background-size: 12px 12px;
            background-position: 0 0, 6px 6px;
        }
        #vts-preview-sample {
            display: inline-block;
            padding: 2px 6px;
            border-radius: 4px;
            line-height: 1.2em;
            white-space: pre;
            max-width: 100%;
            box-sizing: border-box;
        }
        .vts-input-number,.vts-input,.vts-select {
            line-height: revert;
            appearance: auto !important;
            width: 110px;
            font-size: revert;
            outline: revert;
            border: revert;
            margin-top: 1px;
        }
        .vts-select {
            margin-top: 2px;
        }
        #vts-font select {
            width: 176px;
            max-width: 100%;
        }
        #vts-font input[type=checkbox] {
            width: auto;
            margin-right: 5px;
        }
        #vts-font .vts-hint {
            margin: 2px 0 3px;
        }
        #vts-font input[type=text] {
            width: 176px;
            max-width: 100%;
            box-sizing: border-box;
        }
        #vts-general input[type=text] {
            width: 176px;
            max-width: 100%;
            box-sizing: border-box;
        }
        #vts-submit {
            margin-top: 10px;
            text-align: center;
        }
        #vts-submit>input {
            margin: 0;
            padding: 0 10px;
            appearance: auto;
            border: revert;
            border-radius: revert;
            background: revert;
            font-size: revert;
        }
        #vts-submit>input:not(:first-child) {
            margin-left: 20px;
        }
        #vts-save.disable {
            cursor: not-allowed;
            pointer-events: none;
            background-color: #c0c0c0;
            border-color: #8a8a8a;
            border-width: 1px;
            border-radius: 3px;
            color: azure;
            padding: 1px 10px;
        }
        #vts-tips {
            font-size: 13px;
            color: green;
            margin: 10px auto 5px 10px;
        }
        .vts-textarea {
            width: 100%;
            box-sizing: border-box;
            margin-top: 3px;
            font-size: 12px;
            font-family: Consolas, Menlo, monospace;
            line-height: 1.45;
            padding: 3px 4px;
            resize: vertical;
            color: inherit;
            background: rgba(255,255,255,.9);
            color: #222;
            border: 1px solid #c7c7c7;
            border-radius: 4px;
        }
        .vts-hint {
            font-size: 11px;
            color: #888;
            margin-top: 4px;
            line-height: 1.4;
        }
        /* 云存储：地址/用户名/口令各占一行，按钮与「备份配置」同款 */
        #vts-cloud input[type="text"], #vts-cloud input[type="password"] {
            display: block;
            width: 100%;
            box-sizing: border-box;
            margin: 4px 0;
            padding: 6px;
            border: 1px solid #c7c7c7;
            border-radius: 4px;
            background: rgba(255,255,255,.9);
            color: #222;
            font-size: 13px;
        }
        #vts-cloud input[type="button"] {
            margin: 6px 6px 0 0;
            padding: 0 12px;
            min-width: 96px;
            height: 32px;
            border: 1px solid #c7c7c7;
            border-radius: 4px;
            background: rgba(255,255,255,.9);
            color: #222;
            cursor: pointer;
        }
        #vts-cloud-status { word-break: break-all; }
        ${IS_MOBILE ? `
        /* 手机上：控件给足点击高度，输入框 16px 起（iOS 小于 16px 聚焦会放大整页） */
        #vts-close-btn {
            width: 44px;
            height: 32px;
            line-height: 32px;
            font-size: 18px;
        }
        #vts-title { height: 32px; line-height: 32px; }
        #vt-setting input, #vt-setting select, #vt-setting textarea,
        .vts-input-number, .vts-input, .vts-select {
            font-size: 16px !important;
            min-height: 32px;
        }
        #vt-setting input[type=checkbox], #vt-setting input[type=radio] {
            width: 20px;
            height: 20px;
            min-height: 0;
            vertical-align: middle;
        }
        #vt-setting .vts-fieldset>legend { font-size: 13px; }
        #vt-setting label, #vt-setting span { -webkit-user-select: none; user-select: none; }
        .vts-textarea { font-size: 13px !important; }
        #vts-submit>input {
            min-width: 88px;
            min-height: 36px;
            font-size: 15px !important;
            padding: 0 14px;
        }
        #vts-pos input:is(:nth-child(4),:nth-child(6)) { margin-left: 12px; }
        .vts-input-number, .vts-input, .vts-select { width: 92px; }
        #vt-setting { -webkit-tap-highlight-color: transparent; }
        ` : ''}`;
        settingStyle.textContent = settingStyleInner;
        // document.querySelector("head").appendChild(settingStyle);
        // CreateStyleElement("vt-classs", settingStyleInner, false)

        settingBox = document.createElement("div");
        settingBox.id = "vt-setting";
        var panelVer = "";
        try { panelVer = (typeof GM_info === "object" && GM_info.script && GM_info.script.version) || ""; } catch (e) {}
        var innerHtml = `<span id="vts-title"><span id="vts-lang"><button type="button" class="vts-lang-btn" data-lang="zh" title="中文">中</button><button type="button" class="vts-lang-btn" data-lang="en" title="English">EN</button><button type="button" class="vts-lang-btn" data-lang="fr" title="Français">FR</button></span><span id="vts-title-text" data-i18n="title">设置</span>${panelVer ? ` <span class="vts-ver" style="margin-left:6px;font-size:11px;font-weight:normal;opacity:.55;">v${panelVer}</span>` : ''}
        <span id="vts-close-btn">╳</span>
    </span>
    <div id="vts-general">
        <fieldset class="vts-fieldset">
            <legend data-i18n="g.legend">通用设置</legend>
            <label class="vts-check" title="勾选后所有设置只在当前网站（按主域名）独立保存，不影响其他网站；不勾选则全部设置通用。勾选瞬间会把当前设置复制一份到本站，之后互不影响" data-i18n-title="g.perSite.t"><input type="checkbox" name="per-site" id="vts-general-check16"> <span data-i18n="g.perSite">仅对本站生效💬</span></label>
            <label class="vts-check"><input type="checkbox" name="show-full-screen" id="vts-general-check0"> <span data-i18n="g.fullOnly">仅全屏时显示</span></label>
            <label class="vts-check"><input type="checkbox" name="hide-time-bar" id="vts-general-check1"> <span data-i18n="g.hideBar">隐藏时间条</span></label>
            <label class="vts-check"><input type="checkbox" name="show-second" id="vts-general-check2"> <span data-i18n="g.seconds">显示秒</span></label>
            <label class="vts-check" title="给文字加白色发光虚影/描边，和背景色可以同时用（背景色按「颜色/透明度」里设的来）" data-i18n-title="g.stroke.t"><input type="checkbox" name="show-stroke" id="vts-general-check3"> <span data-i18n="g.stroke">显示虚影💬</span></label>
            <label class="vts-check" title="没有视频（或视频时间条不显示）时，在网页角落显示一个悬浮时钟" data-i18n-title="g.webClock.t"><input type="checkbox" name="web-clock" id="vts-general-check4"> <span data-i18n="g.webClock">网页时钟💬</span></label>
            <label class="vts-check" title="网页里的内嵌视频（首页 feed、Reels、Shorts、直播卡片等）也显示时间条；关掉后只有全屏才显示" data-i18n-title="g.inline.t"><input type="checkbox" name="inline-show" id="vts-general-check11"> <span data-i18n="g.inline">内嵌视频💬</span></label>
            <label class="vts-check" title="在每个时区后面追加实时天气（中国天气网/Open-Meteo，需联网；取不到就自动不显示）" data-i18n-title="g.weather.t"><input type="checkbox" name="show-weather" id="vts-general-check6"> <span data-i18n="g.weather">显示实时天气💬</span></label>
            <div class="vts-row">
                <label title="默认天气城市：留空则各时区取各自城市；填了则所有时区都用它（时区行尾 @城市 仍优先）。支持「浙江省杭州市」「北京市朝阳区」这类全称，也认城市名/时区名；县级市/县/区可直接写（昆山市/原平市/五台县）；只写县区名（如 朝阳）同名时不会猜" data-i18n="g.weatherCity" data-i18n-title="g.weatherCity.t">默认天气城市💬：</label>
                <input type="text" id="vts-general-weathercity" class="vts-input-text" placeholder="留空跟随时区；如 北京 / 原平市" data-i18n-ph="g.weatherCity.ph" spellcheck="false">
            </div>
            <label class="vts-check" title="在页面最下方固定显示一条包含全部时区的时间（「页面/播放窗口分工」打开时全屏隐藏）" data-i18n-title="g.bottomBar.t"><input type="checkbox" name="bottom-bar" id="vts-general-check5"> <span data-i18n="g.bottomBar">贴底💬</span></label>
            <label class="vts-check" title="打开后两处分工：贴底条只在网页页面显示（全屏时隐藏），顶部时间条只在全屏/播放窗口显示（页面里不挂）。关掉则两处都按各自的开关来" data-i18n-title="g.zoneSplit.t"><input type="checkbox" name="zone-split" id="vts-general-check12"> <span data-i18n="g.zoneSplit">页面/播放窗口分工💬</span></label>
            <label class="vts-check" title="是否显示年-月-日" data-i18n-title="g.date.t"><input type="checkbox" name="show-date" id="vts-general-check7"> <span data-i18n="g.date">显示日期💬</span></label>
            <label class="vts-check" title="是否显示周几" data-i18n-title="g.weekday.t"><input type="checkbox" name="show-weekday" id="vts-general-check8"> <span data-i18n="g.weekday">显示星期💬</span></label>
            <label class="vts-check" title="北京时间额外显示农历日期" data-i18n-title="g.lunar.t"><input type="checkbox" name="show-lunar" id="vts-general-check9"> <span data-i18n="g.lunar">显示农历💬</span></label>
            <label class="vts-check" title="多时区时隐藏城市/时区名称，只保留时间、日期等实际内容" data-i18n-title="g.hideZoneName.t"><input type="checkbox" name="hide-zone-name" id="vts-general-check10"> <span data-i18n="g.hideZoneName">隐藏时区名称💬</span></label>
            <label class="vts-check" title="公历 + 农历节日（春节、元宵、端午、七夕、中秋、重阳、腊八、除夕等），地区跟随「默认天气城市」/ 行尾 @城市：中国大陆 / 香港 / 台湾 / 国际" data-i18n-title="g.festival.t"><input type="checkbox" name="show-festival" id="vts-general-check13"> <span data-i18n="g.festival">显示节日💬</span></label>
            <label class="vts-check" title="二十四节气当天在对应时区行显示（如 冬至 / 清明）" data-i18n-title="g.term.t"><input type="checkbox" name="show-term" id="vts-general-check14"> <span data-i18n="g.term">显示节气💬</span></label>
            <label class="vts-check" title="冬至起数九（一九…九九），夏至三庚数伏（初伏 / 中伏 / 末伏 / 出伏），当天显示当前第几天" data-i18n-title="g.fu.t"><input type="checkbox" name="show-fu" id="vts-general-check15"> <span data-i18n="g.fu">显示数九 / 数伏💬</span></label>
            <div class="vts-row">
                <label title="中部分类每条在画面上停留多少秒（1–600，默认 30）；到点后轮换到下一种" data-i18n="g.dwell" data-i18n-title="g.dwell.t">停留显示时间💬：</label>
                <input type="number" name="fontSize" id="vts-cycle-dwell" class="vts-input-number" min="1" max="600" value="30">
            </div>
            <div class="vts-row">
                <label title="两条分类之间中部留空多少秒（0–600，默认 0 表示无缝轮换）；空窗期只保留日期与时间" data-i18n="g.gap" data-i18n-title="g.gap.t">间隔时间💬：</label>
                <input type="number" name="fontSize" id="vts-cycle-gap" class="vts-input-number" min="0" max="600" value="0">
            </div>
            <label title="一行一条，写「名称=YYYY-MM-DD」（也认「名称 2027-02-06」「名称：2027年2月6日」，# 开头为注释）。每条会算成「距××还有N天 / ××·今天 / ××已过N天」，作为中部分类和农历、节日、星期等一起轮换" data-i18n="g.cd" data-i18n-title="g.cd.t">自定义倒计日💬：</label>
            <textarea id="vts-countdown" class="vts-textarea" rows="3" spellcheck="false" placeholder="春节=2027-02-06&#10;生日=2027-05-18"></textarea>
        </fieldset>
    </div>
    <div id="vts-zone">
        <fieldset class="vts-fieldset">
            <legend data-i18n="z.legend">多时区</legend>
            <label title="每行一个时区；第一行为主时区（显示完整日期和星期）。写「时区ID 显示名」，也认「显示名 时区ID」、纯城市名、UTC+8 这类写法；行尾再加「@城市」可单独指定该行的天气城市" data-i18n="z.list" data-i18n-title="z.list.t">时区列表💬：</label>
            <textarea id="vts-zone-list" class="vts-textarea" rows="4" spellcheck="false"></textarea>
            <br><input type="checkbox" name="show-preview" id="vts-show-preview">
            <label for="left" title="开启后在新标签页集中展示各时区的日期、星期、农历、节日、节气、数九数伏、天气与时间；关闭即关闭该页" data-i18n="z.preview" data-i18n-title="z.preview.t">独立信息页💬</label>
            <div style="margin-top:4px;display:flex;gap:6px;align-items:center;">
                <input id="vts-zone-default" type="button" value="填入常用三时区" data-i18n-value="z.defaultBtn">
                <span class="vts-hint" style="margin-top:0;" data-i18n="z.sample">北京 / 纽约 / 伦敦</span>
            </div>
            <div class="vts-hint"><span data-i18n="z.hint1">每行一个，例：</span><br>Asia/Shanghai 北京<br>America/New_York 纽约<br>Europe/London 伦敦<br><span data-i18n="z.hint2">也可只写：纽约</span><br><span data-i18n="z.hint3">行尾加 @城市 单独指定天气，如：Asia/Tokyo 东京 @大阪</span><br><span data-i18n="z.hint4">县市建议写全称：浙江省杭州市 / 北京市朝阳区（只写朝阳会因同名无法确定）</span><br><span data-i18n="z.hint5">多行不生效时，看浏览器控制台的黄色警告</span></div>
        </fieldset>
    </div>
    <div id="vts-pos">
        <fieldset class="vts-fieldset">
            <legend data-i18n="p.legend">计时器位置</legend>
            <div class="vts-subgroup">
                <div class="vts-subgroup-title" data-i18n="p.fs">全屏 / 页面全屏</div>
                <input type="radio" name="timer-position" id="vts-pos-radio0"><label for="left" data-i18n="p.left">左</label>
                <input type="radio" name="timer-position" id="vts-pos-radio1"><label for="left" data-i18n="p.center">中</label>
                <input type="radio" name="timer-position" id="vts-pos-radio2"><label for="left" data-i18n="p.right">右</label>
                <br><label for="fontSize" data-i18n="p.top">顶部距离：</label><input type="number" name="fontSize" id="vts-pos-top"
                    class="vts-input-number" min="-1000" max="1000" value="10">
                <br><label for="fontSize" data-i18n="p.transverse">左右偏移：</label><input type="number" name="fontSize" id="vts-pos-transverse"
                    class="vts-input-number" min="-2000" max="2000" value="10">
            </div>
            <div class="vts-subgroup">
                <div class="vts-subgroup-title" data-i18n="p.page">内嵌视频</div>
                <input type="radio" name="timer-position-page" id="vts-pos-page-radio0"><label for="left" data-i18n="p.left">左</label>
                <input type="radio" name="timer-position-page" id="vts-pos-page-radio1"><label for="left" data-i18n="p.center">中</label>
                <input type="radio" name="timer-position-page" id="vts-pos-page-radio2"><label for="left" data-i18n="p.right">右</label>
                <br><label for="fontSize" data-i18n="p.pageTop">顶部距离：</label><input type="number" name="fontSize" id="vts-pos-top-page"
                    class="vts-input-number" min="-1000" max="1000" value="10">
                <br><label for="fontSize" data-i18n="p.pageTransverse">左右偏移：</label><input type="number" name="fontSize" id="vts-pos-transverse-page"
                    class="vts-input-number" min="-2000" max="2000" value="10">
            </div>
            <div class="vts-subgroup">
                <div class="vts-subgroup-title" data-i18n="p.bottomBar">底部多时区条</div>
                <input type="radio" name="timer-position-bottom" id="vts-pos-bottom-radio0"><label for="left" data-i18n="p.left">左</label>
                <input type="radio" name="timer-position-bottom" id="vts-pos-bottom-radio1"><label for="left" data-i18n="p.center">中</label>
                <input type="radio" name="timer-position-bottom" id="vts-pos-bottom-radio2"><label for="left" data-i18n="p.right">右</label>
            </div>
        </fieldset>
    </div>
    <div id="vts-font">
        <fieldset class="vts-fieldset">
            <legend data-i18n="f.legend">计时器字体</legend>
            <label title="顶端（顶部时间条）基准字号；其余档位按它等比派生，随视频画幅大小自动伸缩" data-i18n="f.topfont" data-i18n-title="f.topfont.t">顶端字号💬：</label><input type="number" name="fontSize" id="vts-font-size-top"
                class="vts-input-number" min="9" max="99" value="34"><br>
            <label title="网页悬浮时钟（无视频的普通页面）的字号；播放窗口未全屏的时间条字号见下方「内嵌字号」。填 0 表示按画幅自动" data-i18n="f.page" data-i18n-title="f.page.t">网页时钟字号💬：</label><input type="number" name="fontSize" id="vts-page-font-size"
                class="vts-input-number" min="0" max="99" value="16"><br />
            <label title="页面底部多时区条的字号；填 0 表示自动（跟随「较小」字号，桌面封顶 20px、手机封顶 15px）。颜色/透明度/虚影/字体仍沿用上面与「颜色/透明度」里的通用设置" data-i18n="f.bottom" data-i18n-title="f.bottom.t">底部条字号💬：</label><input type="number" name="fontSize" id="vts-bottom-font-size"
                class="vts-input-number" min="0" max="99" value="0"><br />
            <label title="内嵌视频（播放窗口未全屏）时间条的字号，独立于全屏五档与网页时钟字号；填 0 表示按画幅自动" data-i18n="f.pageWindow" data-i18n-title="f.pageWindow.t">内嵌字号💬：</label><input type="number" name="fontSize" id="vts-page-window-font"
                class="vts-input-number" min="0" max="99" value="0"><br />
            <label title="逐字彩虹波 + 霓虹外发光：每个字符单独着色并按顺序错开相位，形成一道从字上滚过的彩虹，外圈带同色霓虹光晕；开启后忽略「前景色」与「虚影色」" data-i18n-title="c.rainbow.t"><input type="checkbox" name="rainbow" id="vts-rainbow"> <span data-i18n="c.rainbow">炫彩渐变字(逐字彩虹波)</span></label>
            <select id="vts-rainbow-style" class="vts-input"><option value="rainbow" data-i18n="rb.rainbow">七彩</option><option value="spectrum" data-i18n="rb.spectrum">光谱</option><option value="neon" data-i18n="rb.neon">霓虹</option><option value="aurora" data-i18n="rb.aurora">极光</option><option value="sunset" data-i18n="rb.sunset">晚霞</option><option value="gold" data-i18n="rb.gold">流金</option><option value="candy" data-i18n="rb.candy">糖果</option><option value="ocean" data-i18n="rb.ocean">深海</option><option value="forest" data-i18n="rb.forest">森林</option><option value="fire" data-i18n="rb.fire">烈焰</option><option value="ice" data-i18n="rb.ice">冰晶</option><option value="pastel" data-i18n="rb.pastel">马卡龙</option><option value="cyber" data-i18n="rb.cyber">赛博</option><option value="rose" data-i18n="rb.rose">玫瑰</option><option value="tropical" data-i18n="rb.tropical">热带</option><option value="grape" data-i18n="rb.grape">葡萄</option><option value="magma" data-i18n="rb.magma">岩浆</option><option value="mint" data-i18n="rb.mint">薄荷</option></select><br>
            <br style="display:none;" />
            <label title="带 ☁ 的要联网加载（只下载当前选中这一款），拉不到自动回退系统字体" for="fontStyle" data-i18n="f.font" data-i18n-title="f.font.t">字体☁💬：</label>
            <select name="fontStyle" class="vts-select" id="vts-font-style-name">${buildFontOptions()}</select><br>
            <input type="checkbox" id="vts-online-font">
            <label title="关掉后完全不联网加载字体，只用内置字体和系统字体" for="left" data-i18n="f.online" data-i18n-title="f.online.t">在线字体☁💬</label><br>
            <label title="在线字体的CSS来源；前面不行就换下一个" for="left" data-i18n="f.source" data-i18n-title="f.source.t">字体源💬：</label>
            <select id="vts-font-css-source" class="vts-select">${buildFontSourceOptions()}</select><br>
            <label title="填本机已装字体名（如 方正兰亭黑），排在所选字体之前；留空表示不用" data-i18n="f.custom" data-i18n-title="f.custom.t">自定义字体名💬：</label><input type="text" id="vts-font-custom" maxlength="60" placeholder="留空不使用" data-i18n-ph="f.custom.ph"><br>
            <label title="自己托管的字体CSS地址（http/https），填了会一起加载" data-i18n="f.customCss" data-i18n-title="f.customCss.t">自定义字体CSS💬：</label><input type="text" id="vts-font-custom-css" maxlength="300" placeholder="https://…/font.css">
            <div class="vts-hint" data-i18n="f.hint">影视字幕类（黄油体/思源宋体/毛笔字/预告片大字等）都在带 ☁ 的分组里；首次选用要联网下载一次，之后走浏览器缓存。加载失败会退回系统字体，不影响看时间。</div>
        </fieldset>
    </div>
    <div id="vts-color">
        <fieldset class="vts-fieldset">
            <legend data-i18n="c.legend">颜色/透明度</legend>
            <label title="文字颜色: CSS支持的所有颜色格式(命名(如:Red、Green、Blue等),hex,rgb,hsl,lch)" data-i18n="c.fg" data-i18n-title="c.fg.t">前景色💬：</label><input type="color" name="font-color" id="vts-font-color"
                class="vts-input" size="9" maxlength="30" value="#ffe100"><label title="文字透明度0~255" data-i18n="c.opacity" data-i18n-title="c.fgOp.t"> 透明度：</label><input type="number" name="font-opacity" id="vts-font-opacity"
                class="vts-opacity-input-number" step="1" min="0" max="255" value="255"><br>
            <label title="背景颜色: CSS支持的所有颜色格式(命名(如:Red、Green、Blue等),hex,rgb,hsl,lch)" data-i18n="c.bg" data-i18n-title="c.bg.t">背景色💬：</label><input type="color" name="bg-color" id="vts-bg-color"
                class="vts-input" size="9" maxlength="30" value="#000000"><label title="背景透明度0~255" data-i18n="c.opacity" data-i18n-title="c.bgOp.t"> 透明度：</label><input type="number" name="bg-opacity" id="vts-bg-opacity"
                class="vts-opacity-input-number" step="1" min="0" max="255" value="0"><br>
            <label title="虚影颜色: CSS支持的所有颜色格式(命名(如:Red、Green、Blue等),hex,rgb,hsl,lch)" data-i18n="c.stroke" data-i18n-title="c.stroke.t">虚影色💬：</label><input type="color" name="stroke-color" id="vts-stroke-color"
                class="vts-input" size="9" maxlength="30" value="#ffffff"><label title="虚影透明度0~255" data-i18n="c.opacity" data-i18n-title="c.strokeOp.t"> 透明度：</label><input type="number" name="stroke-opacity" id="vts-stroke-opacity"
                class="vts-opacity-input-number" step="1" min="0" max="255" value="255"><br>
            <label title="整体透明度(范围0-1,可以为小数)" data-i18n="c.global" data-i18n-title="c.global.t">全局透明度💬：</label><input type="number" name="opacity" id="vts-opacity"
                class="vts-input-number" step="0.05" min="0" max="1" value="0.85"><br>
            <label title="改背景色 / 背景透明度时这里立刻跟着变；棋盘格表示完全透明" data-i18n="c.preview" data-i18n-title="c.preview.t">实时预览💬：</label>
            <div id="vts-preview-box"><span id="vts-preview-sample">2027年1月2日 星期六 12:34:56</span></div>
        </fieldset>
    </div>
    <div id="vts-gestures">
        <fieldset class="vts-fieldset">
            <legend data-i18n="gh.legend">手势与按键</legend>
            <div class="vts-hint" data-i18n="gh.drag">按住标题栏拖动：移动面板（四周至少留 60px 在屏内，不会拖丢）</div>
            <div class="vts-hint" data-i18n="gh.scroll">面板内上下滑动：浏览设置项（面板比屏幕高时出现滚动条）</div>
            <div class="vts-hint" data-i18n="gh.close">点右上角 ╳ 或底部「关闭」：收起面板</div>
            <div class="vts-hint" data-i18n="gh.keys">外接键盘：/ 上移一屏、* 下移一屏（输入框里不触发）</div>
        </fieldset>
    </div>
    <div id="vts-cloud">
        <details class="vts-fieldset">
            <summary class="vts-fieldset-title" data-i18n="cloud.title">云存储（WebDAV 直传）</summary>
            <div class="vts-hint" data-i18n="cloud.hint">填一个支持读取和写入的地址，例如坚果云 WebDAV 的文件链接；口令只存本机，不会写进备份文件。</div>
            <input type="text" id="vts-sync-url" placeholder="https://dav.jianguoyun.com/dav/backup/clock.json" data-i18n-ph="cloud.urlPh" spellcheck="false">
            <input type="text" id="vts-sync-user" placeholder="用户名" data-i18n-ph="cloud.userPh" spellcheck="false">
            <input type="password" id="vts-sync-pass" placeholder="口令" data-i18n-ph="cloud.passPh">
            <input id="vts-cloud-up" type="button" value="上传到云" data-i18n-value="b.cloudUp">
            <input id="vts-cloud-down" type="button" value="从云恢复" data-i18n-value="b.cloudDown">
        <input id="vts-cloud-diag" type="button" value="诊断" data-i18n-value="b.cloudDiag">
            <div class="vts-hint" id="vts-cloud-status" style="min-height:1em"></div>
        </details>
    </div>
    <div id="vts-submit">
        <input id="vts-save" type="button" value="保存" data-i18n-value="b.save">
        <input id="vts-close" type="button" value="关闭" data-i18n-value="b.close">
        <input id="vts-reset" type="button" value="重置" data-i18n-value="b.reset">
        <input id="vts-backup" type="button" value="备份配置" data-i18n-value="b.backup">
        <input id="vts-restore" type="button" value="恢复配置" data-i18n-value="b.restore">
        <input id="vts-backup-input" type="file" accept=".json" style="display:none">
    </div>
    <div id="vts-tips" data-i18n="tips.default">Tips：点击保存记住设置</div>`;;

        rootBox = document.createElement('div');
        rootBox.id = "vt-setting-shadow";

        const shadowRoot = rootBox.attachShadow({mode: 'open'});
        createEscapeHtmlElement(settingBox, innerHtml);

        // 判断系统主题
        if (window.matchMedia) {
            isBrowserDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        if (isBrowserDark) {
            settingBox.classList.add('dark');
        } else {
            settingBox.classList.add('light');
        }

        shadowRoot.appendChild(settingStyle);
        shadowRoot.appendChild(settingBox);
        //const escapeHTMLPolicy = getEscapeHTMLPolicy();
        //if (escapeHTMLPolicy != undefined ) {
        //    var escaped  = getEscapeHTMLPolicy().createHTML(innerHtml);
        //    settingBox.innerHTML = escaped;
        //} else {
        //    settingBox.innerHTML = innerHtml;
        //}
        document.body.appendChild(rootBox);
        // 添加事件
        settingBox.querySelector("#vts-general-check0").addEventListener("change",function(){radioChange(this.checked,'check')});
settingBox.querySelector("#vts-general-check16").addEventListener("change",function(){radioChange(this.checked,'persite')});
        settingBox.querySelector("#vts-general-check1").addEventListener("change",function(){radioChange(this.checked,'hidetimebar')});
        settingBox.querySelector("#vts-general-check2").addEventListener("change",function(){radioChange(this.checked,'showSecond')});
        settingBox.querySelector("#vts-general-check3").addEventListener("change",function(){radioChange(this.checked,'show-stroke')});
        settingBox.querySelector("#vts-pos-radio0").addEventListener("change",function(){radioChange(0,'radio')});
        settingBox.querySelector("#vts-pos-radio1").addEventListener("change",function(){radioChange(1,'radio')});
        settingBox.querySelector("#vts-pos-radio2").addEventListener("change",function(){radioChange(2,'radio')});
        settingBox.querySelector("#vts-pos-top").addEventListener("input",function(){radioChange(this.value,'top')});
        settingBox.querySelector("#vts-pos-transverse").addEventListener("input",function(){radioChange(this.value,'transverse')});
        settingBox.querySelector("#vts-pos-page-radio0").addEventListener("change",function(){radioChange(0,'radio-page')});
        settingBox.querySelector("#vts-pos-page-radio1").addEventListener("change",function(){radioChange(1,'radio-page')});
        settingBox.querySelector("#vts-pos-page-radio2").addEventListener("change",function(){radioChange(2,'radio-page')});
        settingBox.querySelector("#vts-pos-bottom-radio0").addEventListener("change",function(){radioChange(0,'radio-bottom')});
        settingBox.querySelector("#vts-pos-bottom-radio1").addEventListener("change",function(){radioChange(1,'radio-bottom')});
        settingBox.querySelector("#vts-pos-bottom-radio2").addEventListener("change",function(){radioChange(2,'radio-bottom')});
        settingBox.querySelector("#vts-pos-top-page").addEventListener("input",function(){radioChange(this.value,'top-page')});
        settingBox.querySelector("#vts-pos-transverse-page").addEventListener("input",function(){radioChange(this.value,'transverse-page')});
        settingBox.querySelector("#vts-font-size-top").addEventListener("input",function(){radioChange(this.value,'topfont')});

        settingBox.querySelector("#vts-font-color").addEventListener("input",function(){radioChange(this.value,'font-color')});
        settingBox.querySelector("#vts-font-opacity").addEventListener("input",function(){radioChange(this.value,'font-opacity')});
        settingBox.querySelector("#vts-font-style-name").addEventListener("input",function(){radioChange(this.value,'font-style')});
        settingBox.querySelector("#vts-online-font").addEventListener("change",function(){radioChange(this.checked,'onlinefont')});
        settingBox.querySelector("#vts-font-css-source").addEventListener("change",function(){radioChange(this.value,'fontcsssource')});
        settingBox.querySelector("#vts-font-custom").addEventListener("input",function(){radioChange(this.value,'fontcustom')});
        settingBox.querySelector("#vts-font-custom-css").addEventListener("input",function(){radioChange(this.value,'fontcustomcss')});
        settingBox.querySelector("#vts-bg-color").addEventListener("input",function(){radioChange(this.value,'bg-color')});
        settingBox.querySelector("#vts-bg-opacity").addEventListener("input",function(){radioChange(this.value,'bg-opacity')});
        settingBox.querySelector("#vts-stroke-color").addEventListener("input",function(){radioChange(this.value,'stroke-color')});
        settingBox.querySelector("#vts-stroke-opacity").addEventListener("input",function(){radioChange(this.value,'stroke-opacity')});
        settingBox.querySelector("#vts-rainbow").addEventListener("change",function(){radioChange(this.checked,'rainbow')});
        settingBox.querySelector("#vts-rainbow-style").addEventListener("change",function(){radioChange(this.value,'rainbow-style')});
        settingBox.querySelector("#vts-opacity").addEventListener("input",function(){radioChange(this.value,'opacity')});

        settingBox.querySelector("#vts-general-check4").addEventListener("change",function(){radioChange(this.checked,'webclock')});
        settingBox.querySelector("#vts-general-check11").addEventListener("change",function(){radioChange(this.checked,'inlineshow')});
        settingBox.querySelector("#vts-page-font-size").addEventListener("input",function(){radioChange(this.value,'pagefont')});
        settingBox.querySelector("#vts-page-window-font").addEventListener("input",function(){radioChange(this.value,'pagewindowfont')});
        settingBox.querySelector("#vts-bottom-font-size").addEventListener("input",function(){radioChange(this.value,'bottomfont')});
        settingBox.querySelector("#vts-cycle-dwell").addEventListener("input",function(){radioChange(this.value,'cycledwell')});
        settingBox.querySelector("#vts-cycle-gap").addEventListener("input",function(){radioChange(this.value,'cyclegap')});
        settingBox.querySelector("#vts-countdown").addEventListener("input",function(){radioChange(this.value,'countdown')});
        settingBox.querySelector("#vts-general-check5").addEventListener("change",function(){radioChange(this.checked,'bottombar')});
        settingBox.querySelector("#vts-general-check12").addEventListener("change",function(){radioChange(this.checked,'zonesplit')});
        settingBox.querySelector("#vts-general-check6").addEventListener("change",function(){radioChange(this.checked,'weather')});
        settingBox.querySelector("#vts-general-weathercity").addEventListener("change",function(){setWeatherCity(this.value)});
        settingBox.querySelector("#vts-general-check7").addEventListener("change",function(){radioChange(this.checked,'showdate')});
        settingBox.querySelector("#vts-general-check8").addEventListener("change",function(){radioChange(this.checked,'showweekday')});
        settingBox.querySelector("#vts-general-check9").addEventListener("change",function(){radioChange(this.checked,'showlunar')});
        settingBox.querySelector("#vts-general-check10").addEventListener("change",function(){radioChange(this.checked,'hidezonename')});
        settingBox.querySelector("#vts-general-check13").addEventListener("change",function(){radioChange(this.checked,'showfestival')});
        settingBox.querySelector("#vts-general-check14").addEventListener("change",function(){radioChange(this.checked,'showterm')});
        settingBox.querySelector("#vts-general-check15").addEventListener("change",function(){radioChange(this.checked,'showfu')});
        settingBox.querySelector("#vts-zone-list").addEventListener("input",function(){radioChange(this.value,'zonelist')});
        settingBox.querySelector("#vts-show-preview").addEventListener("change",function(){radioChange(this.checked,'showpreview')});
        settingBox.querySelector("#vts-zone-default").addEventListener("click",function(){
            var ta = settingBox.querySelector("#vts-zone-list");
            ta.value = DEFAULT_ZONE_LIST;
            radioChange(ta.value,'zonelist');
        });

        settingBox.querySelector("#vts-save").addEventListener("click",vtsSaveSetting);
        settingBox.querySelector("#vts-close").addEventListener("click",vtsClose);
        settingBox.querySelector("#vts-close-btn").addEventListener("click",vtsClose);
        settingBox.querySelector("#vts-reset").addEventListener("click",vtsResetSetting);
        settingBox.querySelector("#vts-backup").addEventListener("click",vtsExportBackup);
        settingBox.querySelector("#vts-restore").addEventListener("click",function(){ settingBox.querySelector("#vts-backup-input").click(); });
        settingBox.querySelector("#vts-backup-input").addEventListener("change",vtsImportBackupFile);
        vtsBindCloud();
        initSetting();
        // 使设置窗口可拖动:
        // dragElement(document.getElementById("vt-setting"));
        dragElement(settingBox);
        vfcBindLang();
        bindPanelScrollKeys();
    }

    // 转换为可信元素
    // 注意：同名策略只能创建一次，重复 createPolicy 会直接抛错，所以这里必须缓存
    let escapeHTMLPolicy;
    let escapePolicyReady = false;
    function getEscapeHTMLPolicy() {
        if (escapePolicyReady) return escapeHTMLPolicy;
        escapePolicyReady = true;
        if (window.trustedTypes && window.trustedTypes.createPolicy) {
            const names = ["myEscapePolicy", "vtsEscapePolicy", "vts-escape-" + Date.now()];
            for (const name of names) {
                try {
                    escapeHTMLPolicy = window.trustedTypes.createPolicy(name, {
                        createHTML: (string) => string,
                    });
                    break;
                } catch (e) { /* 名字被占用就换下一个 */ }
            }
        }
        return escapeHTMLPolicy;
    }

    // 创建可信元素
    function createEscapeHtmlElement(boxElement, htmlText) {
        const policy = getEscapeHTMLPolicy();
        try {
            boxElement.innerHTML = policy ? policy.createHTML(htmlText) : htmlText;
        } catch (e) {
            // 页面强制 Trusted Types 且策略不可用时，退回纯文本，至少不让脚本崩掉
            boxElement.textContent = htmlText;
        }
        return boxElement;
    }

    // 初始化设置界面
    function initSetting() {
        settingBox.querySelector("#vts-general-check0").checked = fullShow;
        settingBox.querySelector("#vts-general-check16").checked = perSite;
        settingBox.querySelector("#vts-general-check1").checked = hideTimeBar;
        settingBox.querySelector("#vts-general-check2").checked = showSecond;
        settingBox.querySelector("#vts-general-check3").checked = showStroke;
        settingBox.querySelector("#vts-general-check4").checked = webClock;
        settingBox.querySelector("#vts-general-check5").checked = bottomBarOn;
        settingBox.querySelector("#vts-general-check12").checked = zoneSplit;
        settingBox.querySelector("#vts-general-check6").checked = weatherShow;
        settingBox.querySelector("#vts-general-weathercity").value = weatherCity;
        settingBox.querySelector("#vts-general-check7").checked = showDate;
        settingBox.querySelector("#vts-general-check8").checked = showWeekday;
        settingBox.querySelector("#vts-general-check9").checked = showLunar;
        settingBox.querySelector("#vts-general-check10").checked = hideZoneName;
        settingBox.querySelector("#vts-general-check13").checked = showFestival;
        settingBox.querySelector("#vts-general-check14").checked = showTerm;
        settingBox.querySelector("#vts-general-check15").checked = showFu;
        settingBox.querySelector("#vts-general-check11").checked = inlineShow;
        settingBox.querySelector("#vts-page-font-size").value = pageFontSize;
        settingBox.querySelector("#vts-page-window-font").value = pageWindowFont;
        settingBox.querySelector("#vts-bottom-font-size").value = bottomFontSize;
        settingBox.querySelector("#vts-cycle-dwell").value = cycleDwell;
        settingBox.querySelector("#vts-cycle-gap").value = cycleGap;
        settingBox.querySelector("#vts-countdown").value = countdownList;
        settingBox.querySelector("#vts-zone-list").value = multiZone;
        settingBox.querySelector("#vts-show-preview").checked = showPreview;
        switch (pos) {
            case 0:
                settingBox.querySelector("#vts-pos-radio0").checked = true;
                break;
            case 1:
                settingBox.querySelector("#vts-pos-radio1").checked = true;
                break;
            case 2:
                settingBox.querySelector("#vts-pos-radio2").checked = true;
        }
        settingBox.querySelector("#vts-pos-top").value = pos_top_space;
        settingBox.querySelector("#vts-pos-transverse").value = pos_transverse_space;
        switch (pos_page) {
            case 0:
                settingBox.querySelector("#vts-pos-page-radio0").checked = true;
                break;
            case 1:
                settingBox.querySelector("#vts-pos-page-radio1").checked = true;
                break;
            default:
                settingBox.querySelector("#vts-pos-page-radio2").checked = true;
        }
        switch (bottom_pos) {
            case 0:
                settingBox.querySelector("#vts-pos-bottom-radio0").checked = true;
                break;
            case 2:
                settingBox.querySelector("#vts-pos-bottom-radio2").checked = true;
                break;
            default:
                settingBox.querySelector("#vts-pos-bottom-radio1").checked = true;
        }
        settingBox.querySelector("#vts-pos-top-page").value = pos_top_page;
        settingBox.querySelector("#vts-pos-transverse-page").value = pos_transverse_page;
        settingBox.querySelector("#vts-font-size-top").value = topFont;
        //document.querySelector("#vts-font-size-number").value = fontSize;
        // 字体下拉：老版本存的字体名或手写自定义值不在列表里时，补一项出来，避免回落到默认
        var fontSelect = settingBox.querySelector("#vts-font-style-name");
        var fontInList = false;
        for (var fi = 0; fi < fontSelect.options.length; fi++) {
            if (fontSelect.options[fi].value === fontStyle) fontInList = true;
        }
        if (!fontInList && fontStyle) {
            var fontOption = document.createElement("option");
            fontOption.value = fontStyle;
            fontOption.textContent = vfcT("f.legacy") + fontStyle;
            fontSelect.appendChild(fontOption);
        }
        fontSelect.value = fontStyle;
        settingBox.querySelector("#vts-online-font").checked = onlineFont;
        settingBox.querySelector("#vts-font-css-source").value = fontCssSource;
        settingBox.querySelector("#vts-font-custom").value = fontCustom;
        settingBox.querySelector("#vts-font-custom-css").value = fontCustomCss;
        settingBox.querySelector("#vts-font-color").value = fontColor.substring(0,7);
        settingBox.querySelector("#vts-font-opacity").value = parseInt(fontColor.substring(7),16);
        settingBox.querySelector("#vts-bg-color").value = bgColor.substring(0,7);
        settingBox.querySelector("#vts-bg-opacity").value = parseInt(bgColor.substring(7),16);
        settingBox.querySelector("#vts-opacity").value = barOpacity;
        settingBox.querySelector("#vts-stroke-color").value = strokeColor.substring(0,7);
        settingBox.querySelector("#vts-stroke-opacity").value = parseInt(strokeColor.substring(7),16);
        updatePanelPreview();//v12.2.0.11.2：面板打开时按当前设置填好预览
        settingBox.querySelector("#vts-rainbow").checked = !!rainbowText;
                (function () {
            var sel = settingBox.querySelector("#vts-rainbow-style");
            if (!sel) return;
            var cur = RAINBOW_PALETTES[rainbowStyle] ? rainbowStyle : "rainbow";
            // 用调色板重建选项，保证与 RAINBOW_PALETTES 同步
            if (sel.options.length < Object.keys(RAINBOW_PALETTES).length) {
                sel.innerHTML = "";
                Object.keys(RAINBOW_PALETTES).forEach(function (k) {
                    var o = document.createElement("option");
                    o.value = k;
                    o.textContent = RAINBOW_PALETTES[k].name;
                    sel.appendChild(o);
                });
            }
            sel.value = cur;
        })();

    }

    function radioChange(params,type) {
        if(type=="check") {
            fullShow = params;
        }
        if(type=="hidetimebar") {
            hideTimeBar = params;
        }
        if(type=="showSecond") {
            showSecond = params;
        }
        if(type=="show-stroke"){
            showStroke = params;
        }
        if(type=="rainbow"){
            rainbowText = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="rainbow-style"){
            rainbowStyle = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="webclock"){
            webClock = params;
        }
        if(type=="bottombar"){
            bottomBarOn = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="zonesplit"){
            zoneSplit = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="weather"){
            weatherShow = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
            weatherLastCheck = 0;
            refreshWeather(true);
        }
        if(type=="showdate"){
            showDate = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="showweekday"){
            showWeekday = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="showlunar"){
            showLunar = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="hidezonename"){
            hideZoneName = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="showfestival"){
            showFestival = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="showterm"){
            showTerm = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="showfu"){
            showFu = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="zonelist"){
            multiZone = params;
            zoneCache.raw = null; // 重新解析时区
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="showpreview"){
            showPreview = params;
            if (showPreview) openPreviewPage(); else closePreviewPage();
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="radio") {
            pos = params;
        }
        if(type=="radio-page") {
            pos_page = params;
        }
        if(type=="radio-bottom") {
            bottom_pos = params;
            try { updateBottomBar(new Date()); } catch (e) {}
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="font-style") {
            fontStyle = params;
            applyOnlineFontStyle();// 换字体就按需挂载/换掉在线字体
        }
        if(type=="onlinefont") {
            onlineFont = params;
            applyOnlineFontStyle();
        }
        if(type=="fontcsssource") {
            fontCssSource = params;
            applyOnlineFontStyle();
        }
        if(type=="fontcustom") {
            fontCustom = params;
        }
        if(type=="fontcustomcss") {
            fontCustomCss = params;
            applyOnlineFontStyle();
        }
        if (type=="top") {
            if ((params < -1000 || params > 1000)) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                pos_top_space = Number(params);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="transverse") {
            if ((params < -2000 || params > 2000)) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                pos_transverse_space = Number(params);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="top-page") {
            if ((params < -1000 || params > 1000)) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                pos_top_page = Number(params);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="transverse-page") {
            if ((params < -2000 || params > 2000)) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                pos_transverse_page = Number(params);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="number") {
            if ((params < 9 || params > 99)) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="topfont") {
            var topFsVal = Number(params);
            if (isNaN(topFsVal) || topFsVal < 9 || topFsVal > 99) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                topFont = Math.round(topFsVal);
                var _fs = deriveFontSizes(topFont);
                fontSize_min = _fs.min; fontSize_small = _fs.small; fontSize_medium = _fs.medium; fontSize_large = _fs.large; fontSize_max = _fs.max;
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type.indexOf("color")>0) {
            if ( isColor(params) ) {
                switch (type) {
                    case "font-color":
                        fontColor = params + fontColor.substring(7);
                        break;
                    case "bg-color":
                        bgColor = params + bgColor.substring(7);
                        pageBgCustom = true;//v12.2.0.11.2：手动改过背景就完全按用户的来
                        break;
                    case "stroke-color":
                        strokeColor = params + strokeColor.substring(7);
                        break;
                }
                settingBox.querySelector("#vts-save").classList.remove("disable");
            } else {
                settingBox.querySelector("#vts-save").classList.add("disable");
            }
        }
        if (type.indexOf("opacity")>=0) {
            if (params < 0) {
                settingBox.querySelector("#vts-save").classList.add("disable");
                params = 0;
            } else if (params > 255) {
                settingBox.querySelector("#vts-save").classList.add("disable");
                params = 255;
            }
            switch (type) {
                case "opacity":
                    if (params < 0 || params > 1 ) {
                        if (params > 1) {
                            settingBox.querySelector("#vts-save").classList.add("disable");
                            barOpacity = 1;
                        }
                    } else {
                        barOpacity = params;
                        settingBox.querySelector("#vts-save").classList.remove("disable");
                    }
                    break;
                case "font-opacity":
                    fontColor = fontColor.substring(0,7) + (parseInt(params)<16 ? "0" + parseInt(params).toString(16) : parseInt(params).toString(16));
                    break;
                case "bg-opacity":
                    bgColor = bgColor.substring(0,7) + (parseInt(params)<16 ? "0" + parseInt(params).toString(16) : parseInt(params).toString(16));
                    pageBgCustom = true;//v12.2.0.11.2：调到 0 也要生效
                    break;
                case "stroke-opacity":
                    strokeColor = strokeColor.substring(0,7) + (parseInt(params)<16 ? "0" + parseInt(params).toString(16) : parseInt(params).toString(16));
                    break;
            }
        }
        if (type=="inlineshow") {
            inlineShow = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if (type=="persite") {
            var nextPerSite = (params === true || params === "true");
            if (nextPerSite && !perSite) {
                // 勾选瞬间：把当前通用侧真实存储的配置复制一份到本站命名空间，之后本站独立
                var nsPrefix = "vt@" + vtsMainHost() + "::";
                BACKUP_KEYS.forEach(function (k) {
                    var cur = GM_getValue(k);
                    if (cur !== undefined && cur !== null) GM_setValue(nsPrefix + k, cur);
                });
            }
            perSite = nextPerSite;
            // 开关本身存通用命名空间，跨站都能看到并切换；取消勾选时本站数据保留、不主动删除
            GM_setValue("per_site", nextPerSite);
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if (type=="pagefont") {
            var pageFsVal = Number(params);
            if (isNaN(pageFsVal) || pageFsVal < 0 || pageFsVal > 99) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                pageFontSize = Math.round(pageFsVal);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="pagewindowfont") {
            var pwFsVal = Number(params);
            if (isNaN(pwFsVal) || pwFsVal < 0 || pwFsVal > 99) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                pageWindowFont = Math.round(pwFsVal);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="bottomfont") {
            var bottomFsVal = Number(params);
            if (isNaN(bottomFsVal) || bottomFsVal < 0 || bottomFsVal > 99) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                bottomFontSize = Math.round(bottomFsVal);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="cycledwell") {
            var dwellVal = Number(params);
            if (isNaN(dwellVal) || dwellVal < 1 || dwellVal > 600) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                cycleDwell = Math.round(dwellVal);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="cyclegap") {
            var gapVal = Number(params);
            if (isNaN(gapVal) || gapVal < 0 || gapVal > 600) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                cycleGap = Math.round(gapVal);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type == "countdown") {
            // v12.2.0.13.0：倒计日原样存下来，解析失败的行只是不显示
            countdownList = String(params == null ? "" : params);
            countdownCache.raw = null;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if (type == "timeoffset") {
            if (params < -12 || params > 14 || params % 1 != 0 ) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                timeOffset = params;
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        // v12.2.0.11.2：面板里的实时预览随样式项改动刷新
        updatePanelPreview();
    }

    // v12.2.0.11.2：面板内「实时预览」（棋盘格 = 完全透明），改背景 / 颜色 / 透明度当场可见
    function updatePanelPreview() {
        if (!settingBox) return;
        var sample = settingBox.querySelector("#vts-preview-sample");
        if (!sample) return;
        var fs = Number(pageFontSize) || 0;
        var realFs = fs > 0 ? fs : Math.min(Number(fontSize_small) || 24, 22);
        var _d = new Date();
        var _p = function (n) { return ("0" + n).slice(-2); };
        sample.textContent = _d.getFullYear() + "年" + (_d.getMonth() + 1) + "月" + _d.getDate() + "日" +
            " 星期" + "日一二三四五六".charAt(_d.getDay()) + " " +
            _p(_d.getHours()) + ":" + _p(_d.getMinutes()) + ":" + _p(_d.getSeconds());
        sample.style.fontSize = Math.max(11, Math.min(26, Math.round(realFs))) + "px";
        sample.style.fontFamily = fontStack(fontStyle);
        sample.style.color = fontColor;
        sample.style.textShadow = showStroke ? buildGlow(strokeColor) : "none";
        sample.style.backgroundColor = pageBgCustom ? bgColor : (parseColor(bgColor).a > 0 ? bgColor : "rgba(0,0,0,0.65)");
        sample.style.opacity = String(barOpacity);
        sample.style.maxWidth = "100%";
        sample.style.overflow = "hidden";
        applyRainbow(sample, rainbowText);
    }

    // 保存按钮
    function vtsSaveSetting() {
        GM_setValue("per_site", perSite);
        vtsSet("fullShow",fullShow);
        vtsSet("hideTimeBar",hideTimeBar);
        vtsSet("showSecond",showSecond);
        vtsSet("show_stroke",showStroke);
        vtsSet("web_clock",webClock);
        vtsSet("inline_show",inlineShow);
        vtsSet("page_font",pageFontSize);
        vtsSet("bottom_font",bottomFontSize);
        vtsSet("bottom_bar",bottomBarOn);
        vtsSet("zone_split",zoneSplit);
        vtsSet("cycle_dwell",cycleDwell);
        vtsSet("cycle_gap",cycleGap);
        vtsSet("countdown_list",countdownList);//v12.2.0.13.0：自定义倒计日
        vtsSet("show_preview",showPreview);
        vtsSet("show_weather",weatherShow);
        vtsSet("weather_city",weatherCity);
        vtsSet("show_date",showDate);
        vtsSet("show_weekday",showWeekday);
        vtsSet("show_lunar",showLunar);
        vtsSet("show_festival",showFestival);
        vtsSet("show_term",showTerm);
        vtsSet("show_fu",showFu);
        vtsSet("hide_zone_name",hideZoneName);
        vtsSet("multi_zone",multiZone);
        vtsSet("pos",pos);
        vtsSet("pos_top",pos_top_space);
        vtsSet("pos_transverse",pos_transverse_space);
        vtsSet("pos_page",pos_page);
        vtsSet("pos_top_page",pos_top_page);
        vtsSet("pos_transverse_page",pos_transverse_page);
        vtsSet("bottom_pos",bottom_pos);
        vtsSet("page_window_font",pageWindowFont);
        vtsSet("top_font",topFont);

        vtsSet("font_color",fontColor);
        vtsSet("font_style",fontStyle);
        vtsSet("online_font",onlineFont);
        vtsSet("font_css_source",fontCssSource);
        vtsSet("font_custom",fontCustom);
        vtsSet("font_custom_css",fontCustomCss);
        vtsSet("bg_color",bgColor);
        vtsSet("page_bg_custom", pageBgCustom ? 1 : 0);//v12.2.0.11.2：记住用户是否自己调过背景
        vtsSet("bar_opacity",barOpacity);

        vtsSet("time_offset",timeOffset);
        vtsSet("stroke_color",strokeColor);
        vtsSet("rainbow_text",rainbowText);
        vtsSet("rainbow_style",rainbowStyle);

        //fontSize = document.querySelector("#vts-font-size-number").value;
        // fontStyle = document.querySelector("#vts-font-style-name").value;

        // Tips 靠状态机记录，具体文字由 vfcSetTips / vfcT 按当前语言取
        vfcSetTips(vfcTipsState === "saved" ? "savedAgain" : "saved");
    }
    // ============ 备份 / 恢复（0.6.16） ============
    // 面板此前只能逐项手动抄；这里把用户真实保存的 32 项配置整体导出成 JSON，
    // 换设备 / 重装 / 换浏览器时可原样恢复（读的是油猴存储，不是默认值）。
    var BACKUP_SCRIPT = "video-fullscreen-clock";
    var BACKUP_KEYS = ["fullShow","hideTimeBar","showSecond","pos","pos_top","pos_transverse","pos_page","pos_top_page","pos_transverse_page","top_font","font_style","font_color","bg_color","bar_opacity","time_offset","show_stroke","stroke_color","multi_zone","web_clock","inline_show","page_font","page_window_font","bottom_font","bottom_bar","bottom_pos","zone_split","show_weather","weather_city","show_date","show_weekday","show_lunar","hide_zone_name","online_font","font_css_source","font_custom","font_custom_css","rainbow_text","rainbow_style","show_festival","show_term","show_fu","cycle_dwell","cycle_gap","countdown_list","show_preview","page_bg_custom"];

    function vtsBackupEnvelope(kind, data) {
        var ver = "";
        try { ver = (typeof GM_info === "object" && GM_info.script && GM_info.script.version) || ""; } catch (e) {}
        return {
            __backup: true,
            script: BACKUP_SCRIPT,
            version: ver,
            kind: kind,
            exportedAt: new Date().toISOString(),
            data: data
        };
    }

    function vtsDownloadJson(obj, name) {
        var blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = name;
        a.click();
        setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 1500);
    }

    function vtsExportBackup() {
        var pack = vtsCollectBackupData();
        if (!pack.n) { alert(vfcT("alert.noBackup")); return; }
        vtsDownloadJson(vtsBackupEnvelope("full", pack.data), "fullscreen-clock-backup-" + Date.now() + ".json");
        alert(vfcTf("alert.exported", pack.n));
    }

    function vtsCollectBackupData() {
        var data = {};
        var n = 0;
        BACKUP_KEYS.forEach(function (k) {
            var v = vtsGet(k);
            if (v !== undefined && v !== null && v !== "") { data[k] = v; n++; }
        });
        return { data: data, n: n };
    }

    function vtsApplyBackupData(data) {
        if (!data || typeof data !== "object") throw new Error("bad");
        var n = 0;
        BACKUP_KEYS.forEach(function (k) {
            if (Object.prototype.hasOwnProperty.call(data, k)) { vtsSet(k, data[k]); n++; }
        });
        if (!n) throw new Error("empty");
        return n;
    }

    function vtsImportBackupFile(e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
            try {
                var obj = JSON.parse(ev.target.result);
                var data = (obj && obj.__backup && obj.data) ? obj.data : obj;
                var n = vtsApplyBackupData(data);
                alert(vfcTf("alert.restored", n));
                location.reload();
            } catch (err) {
                alert(vfcT("alert.invalid"));
            }
        };
        reader.readAsText(file);
        e.target.value = "";
    }

    // ============ 云存储（WebDAV 直传，v12.2.0.7.0）============
    // 与「多引擎搜索」同一套做法：只认一个支持 PUT/GET 的地址（坚果云 WebDAV 的文件链接等），
    // 用户名 / 口令走 Basic 认证；三项单独存固定键（不随「仅对本站生效」分站），口令不进备份文件。
    var CLOUD_SYNC_KEY = "vt_cloud_sync";

    function vtsCloudRead() {
        var s = { url: "", user: "", pass: "" };
        try {
            var raw = null;
            try { if (typeof GM_getValue === "function") raw = GM_getValue(CLOUD_SYNC_KEY); } catch (e) {}
            if (!raw) raw = localStorage.getItem(CLOUD_SYNC_KEY);
            var o = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : null;
            if (o && typeof o === "object") {
                s.url = String(o.url || "");
                s.user = String(o.user || "");
                s.pass = String(o.pass || "");
            }
        } catch (e) {}
        return s;
    }

    function vtsCloudWrite(url, user, pass) {
        var raw = JSON.stringify({ url: url || "", user: user || "", pass: pass || "" });
        try { if (typeof GM_setValue === "function") GM_setValue(CLOUD_SYNC_KEY, raw); } catch (e) {}
        try { localStorage.setItem(CLOUD_SYNC_KEY, raw); } catch (e) {}
    }

    function vtsCloudB64(str) {
        try { return btoa(unescape(encodeURIComponent(String(str || "")))); }
        catch (e) { try { return btoa(String(str || "")); } catch (e2) { return ""; } }
    }

    // GM_xmlhttpRequest 包一层：带超时与失败原因，绕开页面 CSP 对跨域请求的限制
    function vtsCloudReq(opts) {
        return new Promise(function (resolve) {
            if (typeof GM_xmlhttpRequest !== "function") { resolve({ ok: false, err: vfcT("cloud.noXhr") }); return; }
            try {
                GM_xmlhttpRequest({
                    method: opts.method || "GET",
                    url: opts.url,
                    headers: opts.headers || {},
                    data: opts.data,
                    timeout: 20000,
                    onload: function (r) { resolve({ ok: r.status >= 200 && r.status < 300, status: r.status, data: r.responseText || "" }); },
                    onerror: function () { resolve({ ok: false, err: vfcT("cloud.netErr") }); },
                    ontimeout: function () { resolve({ ok: false, err: vfcT("cloud.timeout") }); }
                });
            } catch (e) { resolve({ ok: false, err: vfcT("cloud.netErr") }); }
        });
    }

    function vtsCloudHeaders(user, pass) {
        var h = { "Content-Type": "application/json; charset=utf-8" };
        if (user) h.Authorization = "Basic " + vtsCloudB64(user + ":" + pass);
        return h;
    }

    // 面板里的云存储区：地址/用户名/口令三项记忆 + 上传/恢复两个按钮
    function vtsBindCloud() {
        if (!settingBox) return;
        var urlEl = settingBox.querySelector("#vts-sync-url");
        var userEl = settingBox.querySelector("#vts-sync-user");
        var passEl = settingBox.querySelector("#vts-sync-pass");
        /* ---- 多套云端配置：配置 1/2/3 一键切换（各自独立保存，切换后写回主存储）---- */
        (function () {
          var K = 'vt_cloud_slots';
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
          var U = urlEl, UN = userEl, PW = passEl;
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
            try { persist(); } catch (e) {}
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
        var upBtn = settingBox.querySelector("#vts-cloud-up");
        var downBtn = settingBox.querySelector("#vts-cloud-down");
        var diagBtn = settingBox.querySelector("#vts-cloud-diag");
        var statusEl = settingBox.querySelector("#vts-cloud-status");
        if (!urlEl || !upBtn || !downBtn) return;
        var say = function (msg) { if (statusEl) statusEl.textContent = msg || ""; };
        var saved = vtsCloudRead();
        urlEl.value = saved.url;
        if (userEl) userEl.value = saved.user;
        if (passEl) passEl.value = saved.pass;
        var fields = function () {
            return {
                url: urlEl.value.trim(),
                user: userEl ? userEl.value.trim() : "",
                pass: passEl ? passEl.value : ""
            };
        };
        var persist = function () { var f = fields(); vtsCloudWrite(f.url, f.user, f.pass); };
        [urlEl, userEl, passEl].forEach(function (inp) { if (inp) inp.addEventListener("change", persist); });

        // ---- 诊断用的小工具 ----
        function brief(s) {
            s = String(s || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
            return s.length > 90 ? s.slice(0, 90) + "…" : s;
        }
        function encUrl(u) {
            u = String(u || "").trim();
            if (!/[^\x00-\x7F]/.test(u)) return u;
            try { return encodeURI(u); } catch (e) { return u; }
        }
        function parentUrl(u) {
            var s = String(u || "").split("?")[0];
            var i = s.lastIndexOf("/");
            return i > 7 ? s.slice(0, i + 1) : "";
        }
        function statusWord(c) {
            if (c === 200 || c === 201 || c === 204 || c === 207 || c === 301 || c === 405) return "ok";
            if (c === 401) return "auth-fail";
            if (c === 403) return "no-permission";
            if (c === 404) return "missing";
            if (c === 409) return "conflict";
            return "";
        }
        function mkcol(dir, f) {
            return vtsCloudReq({ method: "MKCOL", url: dir, headers: vtsCloudHeaders(f.user, f.pass) });
        }
        function failText(r) {
            if (!r) return "";
            if (r.err) return r.err;
            return (r.status ? "HTTP " + r.status : "") + (r.data ? " · " + brief(r.data) : "");
        }

        function runDiag() {
            if (!diagBtn) return;
            persist();
            var f = fields();
            var lines = [];
            var probe = "";
            if (statusEl) statusEl.style.whiteSpace = "pre-line";
            var render = function () { say(lines.join("\n")); };
            var finish = function (ok) {
                lines.push(ok ? "✓ " + vfcT("cloud.diagOk") : "✗ " + vfcT("cloud.diagFail"));
                render();
                diagBtn.disabled = upBtn.disabled = downBtn.disabled = false;
            };
            diagBtn.disabled = upBtn.disabled = downBtn.disabled = true;
            lines.push(vfcT("cloud.diagRunning"));
            var url = encUrl(f.url);
            var dir = parentUrl(url);
            if (!/^https?:\/\//i.test(url)) { lines.push("① " + vfcT("cloud.diagUrlBad")); finish(false); return; }
            lines.push("① URL  " + url);
            if (!dir) { lines.push("② 地址末尾看不到目录层级"); finish(false); return; }
            render();
            vtsCloudReq({ method: "PROPFIND", url: dir, headers: (function () { var h = vtsCloudHeaders(f.user, f.pass); h.Depth = "0"; return h; })() })
                .then(function (r) {
                    lines.push("② DIR  " + dir + "  " + (r.status || r.err) + " " + statusWord(r.status) + (r.data ? "  " + brief(r.data) : ""));
                    render();
                    if (r.ok || r.status === 405) return true;
                    if (r.status === 400 || r.status === 404 || r.status === 409) {
                        return mkcol(dir, f).then(function (r2) {
                            lines.push("② MKCOL  " + (r2.status || r2.err) + " " + statusWord(r2.status));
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
                    probe = dir + "__diag-" + Date.now() + ".json";
                    return vtsCloudReq({ method: "PUT", url: probe, headers: vtsCloudHeaders(f.user, f.pass), data: JSON.stringify({ app: "diag", at: Date.now() }) })
                        .then(function (r) {
                            lines.push("③ PUT  " + probe.split("/").pop() + "  " + (r.status || r.err) + " " + statusWord(r.status) + (r.data ? "  " + brief(r.data) : ""));
                            render();
                            if (!r.ok) { finish(false); return null; }
                            return vtsCloudReq({ method: "GET", url: probe + "?t=" + Date.now(), headers: vtsCloudHeaders(f.user, f.pass) })
                                .then(function (r2) {
                                    var same = r2.ok && String(r2.data || "").indexOf("\"diag\"") >= 0;
                                    lines.push("④ GET  " + (r2.status || r2.err) + "  " + (same ? "match" : "mismatch"));
                                    render();
                                    return vtsCloudReq({ method: "DELETE", url: probe, headers: vtsCloudHeaders(f.user, f.pass) }).then(function (r3) {
                                        lines.push("⑤ DEL  " + (r3.status || r3.err) + " " + statusWord(r3.status));
                                        render();
                                        finish(same);
                                        return null;
                                    });
                                });
                        });
                })
                .catch(function (e) { lines.push("× " + (e && e.message)); finish(false); });
        }

        upBtn.addEventListener("click", function () {
            persist();
            var f = fields();
            if (!/^https?:\/\//i.test(f.url)) { say(vfcT("cloud.needUrl")); return; }
            var pack = vtsCollectBackupData();
            if (!pack.n) { say(vfcT("alert.noBackup")); return; }
            upBtn.disabled = true;
            say(vfcT("cloud.uploading"));
            vtsCloudReq({
                method: "PUT",
                url: f.url,
                headers: vtsCloudHeaders(f.user, f.pass),
                data: JSON.stringify(vtsBackupEnvelope("full", pack.data), null, 2)
            }).then(function (r) {
                upBtn.disabled = false;
                if (r.ok) say(vfcT("cloud.uploaded") + " " + new Date().toLocaleTimeString());
                else say(vfcT("cloud.uploadFail") + failText(r));
            });
        });

        downBtn.addEventListener("click", function () {
            persist();
            var f = fields();
            if (!/^https?:\/\//i.test(f.url)) { say(vfcT("cloud.needUrl")); return; }
            downBtn.disabled = true;
            say(vfcT("cloud.loading"));
            var bust = f.url + (f.url.indexOf("?") >= 0 ? "&" : "?") + "t=" + Date.now();
            vtsCloudReq({ method: "GET", url: bust, headers: vtsCloudHeaders(f.user, f.pass) }).then(function (r) {
                downBtn.disabled = false;
                if (!r.ok) { say(vfcT("cloud.loadFail") + (r.status ? "HTTP " + r.status : (r.err || ""))); return; }
                try {
                    var obj = JSON.parse(r.data);
                    var data = (obj && obj.__backup && obj.data) ? obj.data : obj;
                    var n = vtsApplyBackupData(data);
                    say(vfcTf("cloud.restored", n));
                    alert(vfcTf("alert.restored", n));
                    location.reload();
                } catch (err) {
                    say(vfcT("cloud.bad"));
                }
            });
        });

        if (diagBtn) diagBtn.addEventListener("click", runDiag);
    }

    // 取消按钮
    function vtsClose() {
        // 样式和面板都在 shadowRoot 内，随宿主节点一起移除即可
        if (rootBox && rootBox.parentNode) rootBox.remove();
        settingBox = null;
    }
    // 重置按钮
    function vtsResetSetting() {
        fullShow = false;
        hideTimeBar = false;
        showSecond = true;
        showStroke = true;
        pos = 2;
        pos_top_space = 14;
        pos_transverse_space = 0;
        pos_page = 2;
        pos_top_page = 14;
        pos_transverse_page = 0;
        bottom_pos = 1;
        pageWindowFont = 0;
        topFont = DEFAULT_FONT_SIZES.medium;
        var _fsReset = deriveFontSizes(topFont);
        fontSize_min = _fsReset.min; fontSize_small = _fsReset.small; fontSize_medium = _fsReset.medium; fontSize_large = _fsReset.large; fontSize_max = _fsReset.max;
        //fontSize = 32;
        fontStyle = "LXGW WenKai Mono TC";
        onlineFont = true;
        fontCssSource = DEFAULT_FONT_CSS_SOURCE;
        fontCustom = "";
        fontCustomCss = "";
        applyOnlineFontStyle();
        fontColor = DEFAULT_FONT_COLOR;//黄字
        bgColor = DEFAULT_BG_COLOR;
        pageBgCustom = false;//v12.2.0.11.2：重置也把「自定义背景」标记清掉
        barOpacity = DEFAULT_OPACITY;//半透明
        timeOffset = 8;
        showStroke = true;//虚影开关也要复位，否则重置后可能还是关着的
        strokeColor = DEFAULT_STROKE_COLOR;//白色虚影
        webClock = true;
        inlineShow = true;
        pageFontSize = 16;
        bottomFontSize = 0;
        bottomBarOn = true;
        zoneSplit = true;
        cycleDwell = 30;
        cycleGap = 0;
        countdownList = "";//v12.2.0.13.0：重置清空自定义倒计日
        countdownCache.raw = null;
        showPreview = false;
        closePreviewPage();
        rainbowText = false;
        rainbowStyle = "rainbow";
        weatherShow = true;
        weatherCity = "";
        try { vtsSet("weather_city", ""); } catch (e) {}
        showDate = true;
        showWeekday = true;
        showLunar = true;
        showFestival = true;
        showTerm = true;
        showFu = true;
        hideZoneName = false;
        multiZone = DEFAULT_ZONE_LIST;
        zoneCache.raw = null;
        // 重置也回到「默认不勾选」的全局模式（本站已存的配置保留，不主动删除）
        perSite = false;
        try { GM_setValue("per_site", false); } catch (e) {}

        initSetting();
        vfcSetTips("reset");
        //vtsClose();
    }
     /**
     * [isFullscreen 判断浏览器是否全屏]
     * @return [全屏则返回当前调用全屏的元素,不全屏返回false]
     */
    function isYoutubeHost() {
        try {
            return /(?:^|\.)youtube\.com$|(?:^|\.)youtu\.be$|(?:^|\.)youtube-nocookie\.com$/i.test(location.hostname || "");
        } catch (e) { return false; }
    }
    // 短视频/信息流站点：非全屏时不在视频上叠时间条，时间改由网页底部条承接；全屏观看仍照常显示
    function isShortVideoSite() {
        try {
            const host = location.hostname || "";
            // YouTube Shorts、Instagram Reels：长视频站里的短视频路径
            if (/youtube\.com$/i.test(host)) return /^\/shorts\//i.test(location.pathname || "");
            if (/instagram\.com$/i.test(host)) {
                // 兼容 /reel/ID、/reels/ID、/用户名/reel/ID、/tv/ID(IGTV)、/share/ID 分享链
                return /\/(reels?|tv|share)\//i.test(location.pathname || "");
            }
            return /(?:^|\.)(douyin\.com|iesdouyin\.com|tiktok\.com|kuaishou\.com|kwai\.com|gifshow\.com|xiaohongshu\.com|xhslink\.com|rednote\.com|likee\.video|likeevideo\.com|triller\.co|pinterest\.com|pinimg\.com|tumblr\.com|weishi\.qq\.com|huoshan\.com|huoshanzhibo\.com|pipix\.com|zuiyou\.com|ixigua\.com|haokan\.baidu\.com|reddit\.com|redd\.it|snapchat\.com)$/i.test(host);
        } catch (e) { return false; }
    }
    // YouTube 影院（theater）模式：播放器只是拉高铺满宽度，并非真全屏，不能算伪全屏
    function isYoutubeTheater() {
        try {
            if (!isYoutubeHost()) return false;
            return !!document.querySelector('ytd-watch[theater], ytd-watch-flexy[theater], ytd-watch-grid[theater]');
        } catch (e) { return false; }
    }
    function isFullscreen(){
        if (document.fullscreenElement    ||
            document.msFullscreenElement  ||
            document.mozFullScreenElement ||
            document.webkitFullscreenElement) return true;
        // iOS Safari 的播放器全屏不走标准 Fullscreen API
        if (document.webkitDisplayingFullscreen) return true;
        if (IS_MOBILE) {
            var vids = document.getElementsByTagName("video");
            for (var i = 0; i < vids.length; i++) {
                if (vids[i].webkitDisplayingFullscreen) return true;
            }
        }
        // YouTube：播放器 class 伪全屏
        if (isYoutubeHost()) {
            try {
                if (document.querySelector(".html5-video-player.ytp-fullscreen, .html5-main-video.ytp-fullscreen, ytd-player[fullscreen], ytd-app[fullscreen]")) return true;
            } catch (e) {}
        }
        return false;
    }
    // 时间条显示用的「全屏」：标准全屏 + 站内伪全屏（铺满视口/全屏 class）
    function clockFs() {
        try {
            if (isFullscreen()) return true;
            if (typeof isPlayerFullscreen === "function" && isPlayerFullscreen()) return true;
        } catch (e) {}
        return false;
    }
    function fullscreenRoot() {
        return document.fullscreenElement
            || document.webkitFullscreenElement
            || document.msFullscreenElement
            || document.mozFullScreenElement
            || (isYoutubeHost() && document.querySelector(".html5-video-player.ytp-fullscreen"))
            || null;
    }

    // v12.2.0.2.14：除标准全屏外，识别站内播放器的伪全屏（CSS 铺满视口 / 全屏 class），
    // 供底部多时区条判断是否在页面隐藏；顶部时间条仍以 isFullscreen() 为准。
    function isPlayerFullscreen() {
        if (isFullscreen()) return true;
        // YouTube 影院模式不是伪全屏，按普通页面处理
        if (isYoutubeTheater()) return false;
        // 短视频/信息流站点：视频铺满视口是常态，不据此判为伪全屏；非真全屏一律按页面态处理
        if (isShortVideoSite()) return false;
        try {
            const vw = window.innerWidth || document.documentElement.clientWidth || 0;
            const vh = window.innerHeight || document.documentElement.clientHeight || 0;
            if (vw < 160 || vh < 90) return false;
            const vids = document.getElementsByTagName("video");
            for (let i = 0; i < vids.length; i++) {
                const v = vids[i];
                if (v.offsetWidth < 160 || v.offsetHeight < 90) continue;
                const vmark = ((v.id || "") + " " + (typeof v.className === "string" ? v.className : "")).toLowerCase();
                if (/fullscreen|full-screen|is-fullscreen|max-screen|webplayer/.test(vmark)) return true;
                const vr = v.getBoundingClientRect();
                if (vr.width >= vw * 0.9 && vr.height >= vh * 0.7) return true;
                let p = v.parentElement;
                for (let k = 0; p && k < 5; k++) {
                    if (p === document.body || p === document.documentElement) break;
                    const mark = ((p.id || "") + " " + (typeof p.className === "string" ? p.className : "")).toLowerCase();
                    if (/fullscreen|full-screen|is-fullscreen|max-screen|webplayer|player|video|txp_|h5player|vjs/.test(mark)) {
                        const cs = getComputedStyle(p);
                        if (cs.position === "fixed" || cs.position === "absolute") {
                            const pr = p.getBoundingClientRect();
                            if (pr.width >= vw * 0.9 && pr.height >= vh * 0.7) return true;
                        }
                    }
                    p = p.parentElement;
                }
            }
        } catch (e) {}
        return false;
    }

    // 0.6.18：画中画（PiP）状态下画中画窗口只渲染 video 本身，页面里的时间条既看不到也没意义
    function isPipActive(){
        try {
            if (document.pictureInPictureElement) return true;
            if (document.webkitPictureInPictureElement) return true;
        } catch (e) {}
        return false;
    }

    // ---- 颜色工具：把 #rrggbbaa 转成 rgba()，并生成一圈柔和的白色虚影 ----
    function parseColor(color) {
        if (typeof color !== "string" || !/^#/.test(color)) {
            return { r: 255, g: 255, b: 255, a: 1 };
        }
        let h = color.slice(1);
        if (h.length === 3) { h = h.split("").map(c => c + c).join(""); }
        return {
            r: parseInt(h.substr(0, 2), 16) || 0,
            g: parseInt(h.substr(2, 2), 16) || 0,
            b: parseInt(h.substr(4, 2), 16) || 0,
            a: h.length >= 8 ? (parseInt(h.substr(6, 2), 16) / 255) : 1
        };
    }

    // 生成“白色虚影”：多层无偏移的模糊阴影，越靠内越实、越靠外越淡
    function buildGlow(color) {
        const c = parseColor(color);
        const rgba = (alpha) => `rgba(${c.r},${c.g},${c.b},${(c.a * alpha).toFixed(2)})`;
        return [
            `0 0 2px ${rgba(1)}`,
            `0 0 5px ${rgba(0.95)}`,
            `0 0 10px ${rgba(0.9)}`,
            `0 0 18px ${rgba(0.75)}`,
            `0 0 30px ${rgba(0.55)}`,
            `1px 2px 8px ${rgba(0.6)}`
        ].join(",");
    }

    // 按视频宽度决定字号
    function fontSizeFor(width) {
        if (width >= 1700) return fontSize_max;
        if (width >= 1200) return fontSize_large;
        if (width >= 720) return fontSize_medium;
        if (width <= 200) return fontSize_min;
        return fontSize_small;
    }

    // 创建时间标签
    function createTag(element) {
        let timeBar = document.createElement("div");
        // 别用「timer」这种站内常见类名：站点的 .timer 样式（比如 display:none）会误伤时间条
        timeBar.className = "vt-timer";
        timeBar.title = "点击隐藏本视频的时间条（10 分钟后自动恢复）";
        timeBar.style.cssText = [
            "z-index: 2147483646",
            // 0.6.20：未定位前先别露脸 —— 没有 left/top 的绝对定位元素会落在父容器的静态位置（播放器常居中），
            // 字号也还没套用，于是切换页面/全屏/换集时会先在画面中间闪一小段默认小字号。
            "display: none",
            "left: 0",
            "top: 0",
            "margin: 0",
            "padding: 2px 8px",
            "border-radius: 4px",
            "line-height: 1.15em",
            "user-select: none",
            "white-space: nowrap",
            "direction: ltr",
            "height: min-content",
            "letter-spacing: 0.5px",
            "position: absolute",
            "pointer-events: auto",
            "-webkit-tap-highlight-color: transparent",
            "-webkit-user-select: none",
            "touch-action: manipulation"
        ].join(";") + ";";
        return timeBar;
    }

    // 取视频相对“时间条定位基准”的位置：父容器是定位元素时用 offset，否则用实际渲染坐标换算
    function getPlacement(video, timeBar) {
        if (video.offsetParent === video.parentElement) {
            return {
                width: video.offsetWidth,
                height: video.offsetHeight,
                left: video.offsetLeft || 0,
                top: video.offsetTop || 0
            };
        }
        const cb = timeBar.offsetParent;
        if (!cb) {
            return {
                width: video.offsetWidth,
                height: video.offsetHeight,
                left: video.offsetLeft || 0,
                top: video.offsetTop || 0
            };
        }
        const vRect = video.getBoundingClientRect();
        // body/html 为 static 时，绝对定位的基准是“初始包含块”（等同文档坐标）
        const isRootStatic = (cb === document.body || cb === document.documentElement)
            && window.getComputedStyle(cb).position === "static";
        if (isRootStatic) {
            return {
                width: vRect.width || video.offsetWidth,
                height: vRect.height || video.offsetHeight,
                left: vRect.left + (window.pageXOffset || 0),
                top: vRect.top + (window.pageYOffset || 0)
            };
        }
        const cRect = cb.getBoundingClientRect();
        return {
            width: vRect.width || video.offsetWidth,
            height: vRect.height || video.offsetHeight,
            left: vRect.left - cRect.left + (cb.scrollLeft || 0),
            top: vRect.top - cRect.top + (cb.scrollTop || 0)
        };
    }

    // 统一计算并套用时间条的样式和位置
    function applyTagStyle(video, timeBar) {
        if (!video || !timeBar) return;
        const fs = !!clockFs();
        // 位置分两套：全屏/页面全屏用 pos/pos_top/pos_transverse；播放窗口非全屏用 pos_page 系列
        const effPos = fs ? Number(pos) : Number(pos_page);
        const effTop = fs ? Number(pos_top_space) : Number(pos_top_page);
        const effTr = fs ? Number(pos_transverse_space) : Number(pos_transverse_page);
        var box, width;
        // 1.0.2：全屏态贴屏幕顶端固定，按视口宽定位，不跟视频画幅/黑边走
        // 真全屏且时间条已挂在 fullscreenElement 内：用 absolute（fixed 在全屏子树里不可靠）
        if (fs) {
            const vw = window.innerWidth || document.documentElement.clientWidth || 0;
            const vh = window.innerHeight || document.documentElement.clientHeight || 0;
            width = vw;
            box = { left: 0, top: 0, width: vw, height: vh };
            if (timeBar.__vtNativeFs && timeBar.parentNode && timeBar.parentNode !== document.documentElement && timeBar.parentNode !== document.body) {
                timeBar.style.position = "absolute";
                try {
                    const host = timeBar.parentNode;
                    const cs = window.getComputedStyle(host);
                    if (cs.position === "static") {
                        host.style.position = "relative";
                    }
                } catch (e) {}
            } else {
                timeBar.style.position = "fixed";
            }
        } else {
            box = getPlacement(video, timeBar);
            width = box.width;
            timeBar.style.position = "absolute";
        }
        // 非全屏且量不到尺寸：先藏；全屏用视口宽，不必等 video 布局
        if (!(width > 0)) {
            if (fs) {
                width = window.innerWidth || document.documentElement.clientWidth || 360;
                box = { left: 0, top: 0, width: width, height: window.innerHeight || 640 };
                timeBar.style.position = "fixed";
            } else {
                timeBar.__vtPlaced = false;
                if (timeBar.style.display !== "none") timeBar.style.display = "none";
                return;
            }
        }
        const space = width <= 200 ? 6 : 10;

        // 手机上封顶 22px：窄屏按宽度算出来的字号常常偏大，多时区多行会盖住半个画面
        var tagFontSize = fontSizeFor(width);
        if (IS_MOBILE) tagFontSize = Math.min(tagFontSize, 22);
        // 非全屏播放窗口用独立的「内嵌字号」，0 表示仍按画幅自动
        if (!fs) {
            var pwFs = Number(pageWindowFont) || 0;
            tagFontSize = pwFs > 0 ? pwFs : Math.min(tagFontSize, IS_MOBILE ? 18 : 22);
        }
        if (width > 0) {
            timeBar.style.maxWidth = Math.max(0, width - space * 2) + "px";
        }
        timeBar.style.fontSize = tagFontSize + "px";
        timeBar.style.direction = "ltr";
        timeBar.style.color = fontColor;
        timeBar.style.opacity = barOpacity;
        timeBar.style.fontFamily = fontStack(fontStyle);
        timeBar.style.textAlign = (effPos === 2 ? "right" : (effPos === 1 ? "center" : "left"));
        if (showStroke) {
            timeBar.style.textShadow = buildGlow(strokeColor);
            timeBar.style.fontWeight = "500";
        } else {
            timeBar.style.textShadow = "none";
            timeBar.style.fontWeight = "400";
        }
        // v12.2.0.11.2：开虚影时不再强制透明，背景色 / 背景透明度按设置生效（默认 alpha=0 即透明，观感不变）
        timeBar.style.backgroundColor = bgColor;
        applyRainbow(timeBar, rainbowText);

        if (fs) {
            // 贴屏幕顶端（含刘海安全区），不随播放器/视频 offset 变化
            timeBar.style.top = IS_MOBILE
                ? ("calc(" + effTop + "px + " + SAFE_TOP + ")")
                : (effTop + "px");
        } else {
            timeBar.style.top = (box.top + effTop) + "px";
        }

        const tagWidth = timeBar.offsetWidth || 0;
        let leftPos;
        switch (effPos) {
            case 0: // 左
                leftPos = box.left + effTr + space;
                break;
            case 1: // 中
                leftPos = box.left + effTr + (width - tagWidth) / 2;
                break;
            default: // 右
                leftPos = box.left + effTr + width - space - tagWidth;
        }
        if (width > tagWidth) {
            leftPos = Math.max(box.left + 2, Math.min(leftPos, box.left + width - tagWidth - 2));
        }
        timeBar.style.right = "auto";
        timeBar.style.left = Math.round(leftPos) + "px";
        // 排版完成后才显示：避免未定位的节点先在静态位置（画面中间）露一下默认小字号
        timeBar.__vtPlaced = true;
        timeBar.style.display = "block";
    }

    // 改变时间标签样式
    function changeTag(element) {
        // 只用 video 自己的时间条：同一容器里有多个 video（预览小窗、列表页）时，
        // 原来退回 querySelector(".timer") 会拿到别人的时间条，位置就错位了
        const timeBar = element.__vtTimer;
        if (!timeBar) return;

        // 用户点过时间条：10 分钟内保持隐藏（到点自动恢复）
        if (timeBar.__vtHideUntil && Date.now() < timeBar.__vtHideUntil) {
            if (timeBar.style.display !== "none") timeBar.style.display = "none";
            return;
        }

        // 0.6.18：画中画状态不在页面里显示时间条
        if (isPipActive()) {
            if (timeBar.style.display !== "none") timeBar.style.display = "none";
            return;
        }
        const fs = !!clockFs();
        // 太小的视频（缩略图、预览窗等）不显示；全屏态放行（尺寸可能瞬间为 0）
        if (!fs && (element.offsetWidth < 160 || element.offsetHeight < 90)) {
            if (timeBar.style.display !== "none") timeBar.style.display = "none";
            return;
        }
        // 显示规则（与设置面板一致）：
        // - hideTimeBar：全局隐藏
        // - fullShow：勾选后仅全屏/伪全屏显示
        // - inlineShow：关闭后内嵌/非全屏播放窗口不挂顶部条
        // 不再对抖音/TikTok/Shorts 等站点单独强制隐藏，全部交由上述开关决定
        var shouldHide = hideTimeBar === true;
        if (!shouldHide && fullShow && !fs) shouldHide = true;
        if (!shouldHide && !fs && !inlineShow) shouldHide = true;
        if (shouldHide) {
            if (timeBar.style.display !== "none") timeBar.style.display = "none";
            timeBar.__vtPlaced = false;
            return;
        }

        // 状态没变就不重算位置/字号：1 秒一次的循环里再重复写十几个样式属性会很浪费
        // 1.0.2：全屏态指纹改用视口尺寸，避免视频黑边/画幅变化误触发或漏触发重排
        const sig = [fs ? ((window.innerWidth || 0) + "x" + (window.innerHeight || 0)) : (element.offsetWidth + "x" + element.offsetHeight + "x" + element.offsetLeft + "x" + element.offsetTop), fs ? 1 : 0,
            inlineShow ? 1 : 0, pageFontSize, pageWindowFont,
            pos, pos_top_space, pos_transverse_space,
            pos_page, pos_top_page, pos_transverse_page,
            fontStyle, fontCustom, onlineFont ? 1 : 0,
            fontColor, bgColor, barOpacity, showStroke ? 1 : 0, strokeColor,
            topFont,
            // v1.0.5：文本（时区数量/格式）变了也要重排，否则字号适配不更新
            String(timeBar.textContent || "").replace(/\d/g, "8")].join("|");
        // 0.6.20：指纹记在「时间条节点」上，而不是 video 上。
        // 站点换容器 / 换集 / 切全屏后时间条会被重建，而 video 上的旧指纹照样相等，
        // 旧实现直接 return，新节点就停在未排版状态（画面中间 + 默认小字号），等尺寸变化才恢复。
        if (timeBar.__vtSig === sig && timeBar.__vtPlaced) {
            if (timeBar.style.display !== "block") timeBar.style.display = "block";
            return;
        }
        timeBar.__vtSig = sig;
        applyTagStyle(element, timeBar);
    }

    // 时间条是绝对定位的兄弟节点，必须有确定的定位基准：
    // 视频父容器若为 static，offsetParent 会跑到 body 上，页面滚动/全屏时坐标就会算错。
    // 这里只把 static 容器改成 relative（不改变它的实际位置），保证坐标始终一致。
    function ensurePlacementBase(parent) {
        if (!parent || parent === document.body || parent === document.documentElement) return;
        try {
            if (window.getComputedStyle(parent).position === "static") {
                parent.style.position = "relative";
            }
        } catch (e) {}
    }

    // 为单个 video 准备好时间条（懒加载、父节点被换掉时自动补上）
    function ensureTimer(video) {
        if (!video) return null;
        const fs = (typeof clockFs === "function") ? clockFs() : false;
        // 真全屏：必须挂进 fullscreenElement（原生全屏只渲染该子树，挂到 documentElement 会完全看不见）
        // 伪全屏 / 铺满视口：挂到 documentElement + fixed 贴顶
        // 普通内嵌：挂到 video 父容器
        const fsRoot = (typeof fullscreenRoot === "function") ? fullscreenRoot() : null;
        const nativeFs = !!(fsRoot && fsRoot !== document.documentElement && fsRoot !== document.body);
        const preferRoot = fs || (video === document.fullscreenElement) || (video === document.webkitFullscreenElement);
        let host = null;
        if (nativeFs) {
            host = fsRoot;
        } else if (preferRoot) {
            host = document.documentElement || document.body;
        } else {
            if (!video.parentElement) return null;
            ensurePlacementBase(video.parentElement);
            host = video.parentElement;
        }
        let timeBar = video.__vtTimer;
        const needRemount = !timeBar || !timeBar.parentNode || !document.contains(timeBar)
            || (timeBar.parentNode !== host);
        if (needRemount) {
            if (timeBar && timeBar.parentNode) {
                try { timeBar.parentNode.removeChild(timeBar); } catch (e) {}
            }
            if (!timeBar) {
                timeBar = createTag(video);
                addElementEvent(timeBar);
            }
            try {
                if (nativeFs || preferRoot) host.appendChild(timeBar);
                else host.insertBefore(timeBar, video);
            } catch (e) {
                try { (document.body || document.documentElement).appendChild(timeBar); } catch (e2) {}
            }
            video.__vtTimer = timeBar;
            timeBar.__vtHost = host;
            timeBar.__vtNativeFs = nativeFs;
            timeBar.__vtPlaced = false;
        }
        return timeBar;
    }

    // 给元素添加事件
    function addElementEvent(element){
        element.onmouseover = function(even) {
            even.stopPropagation();
        }
        element.onmousemove = function(even) {
            even.stopPropagation();
        }
        element.onmouseenter = function(even) {
            even.stopPropagation();
        }
        // 点击时临时隐藏：只影响这一个视频的时间条，10 分钟后自动恢复，
        // 不再像以前那样打开全局 hideTimeBar、连带隐藏底部条和网页时钟
        element.onclick = function(even) {
            even.stopPropagation();
            element.__vtHideUntil = Date.now() + 10 * 60 * 1000;
            element.style.display = "none";
        }
    }

    // 时间文本：2026-11-11 周三 22:11:05
    // ---- 多时区 ----
    let zoneCache = {raw: null, list: []};

    // 常见城市名 → IANA 时区（只写“纽约”“东京”这种城市名也能识别）
    const CITY_ZONES = {
        "北京": "Asia/Shanghai", "上海": "Asia/Shanghai", "中国": "Asia/Shanghai", "广州": "Asia/Shanghai", "深圳": "Asia/Shanghai",
        "香港": "Asia/Hong_Kong", "台北": "Asia/Taipei", "东京": "Asia/Tokyo", "大阪": "Asia/Tokyo",
        "首尔": "Asia/Seoul", "新加坡": "Asia/Singapore", "曼谷": "Asia/Bangkok", "吉隆坡": "Asia/Kuala_Lumpur",
        "雅加达": "Asia/Jakarta", "马尼拉": "Asia/Manila", "河内": "Asia/Ho_Chi_Minh", "孟买": "Asia/Kolkata", "新德里": "Asia/Kolkata",
        "迪拜": "Asia/Dubai", "悉尼": "Australia/Sydney", "墨尔本": "Australia/Melbourne", "奥克兰": "Pacific/Auckland",
        "纽约": "America/New_York", "洛杉矶": "America/Los_Angeles", "旧金山": "America/Los_Angeles", "西雅图": "America/Los_Angeles",
        "芝加哥": "America/Chicago", "多伦多": "America/Toronto", "温哥华": "America/Vancouver", "圣保罗": "America/Sao_Paulo",
        "伦敦": "Europe/London", "巴黎": "Europe/Paris", "柏林": "Europe/Berlin", "罗马": "Europe/Rome", "莫斯科": "Europe/Moscow",
        "基辅": "Europe/Kyiv", "伊斯坦布尔": "Europe/Istanbul",
        "美国": "America/New_York", "英国": "Europe/London", "法国": "Europe/Paris", "德国": "Europe/Berlin",
        "日本": "Asia/Tokyo", "韩国": "Asia/Seoul", "俄罗斯": "Europe/Moscow", "澳大利亚": "Australia/Sydney",
        "加拿大": "America/Toronto", "印度": "Asia/Kolkata", "巴西": "America/Sao_Paulo", "阿联酋": "Asia/Dubai",
        "新西兰": "Pacific/Auckland",
        "utc": "UTC", "gmt": "Etc/GMT",
        "beijing": "Asia/Shanghai", "shanghai": "Asia/Shanghai", "hongkong": "Asia/Hong_Kong", "tokyo": "Asia/Tokyo",
        "seoul": "Asia/Seoul", "singapore": "Asia/Singapore", "sydney": "Australia/Sydney", "mumbai": "Asia/Kolkata",
        "newyork": "America/New_York", "losangeles": "America/Los_Angeles", "chicago": "America/Chicago",
        "toronto": "America/Toronto", "london": "Europe/London", "paris": "Europe/Paris", "berlin": "Europe/Berlin",
        "moscow": "Europe/Moscow", "dubai": "Asia/Dubai", "auckland": "Pacific/Auckland"
    };

    function makeZoneFmt(tz) {
        return new Intl.DateTimeFormat("zh-CN", {
            timeZone: tz,
            hourCycle: "h23",
            year: "numeric", month: "2-digit", day: "2-digit",
            hour: "2-digit", minute: "2-digit", second: "2-digit",
            weekday: "long"
        });
    }

    function zoneKey(text) {
        return String(text || "").replace(/[^0-9a-zA-Z\u4e00-\u9fa5]/g, "").toLowerCase();
    }

    // 把一段文字解析成 IANA 时区名：支持 IANA 名、中英文城市名、UTC±N/GMT±N
    function resolveZone(text) {
        const t = String(text || "").trim();
        if (!t) return "";
        const off = t.match(/^(?:utc|gmt)?\s*([+-])(\d{1,2})(?::?(\d{2}))?$/i);
        if (off) {
            const h = parseInt(off[2], 10);
            const m = off[3] ? parseInt(off[3], 10) : 0;
            if (m === 0 && h <= 14) {
                // IANA 的 Etc/GMT 符号是反的：UTC+8 → Etc/GMT-8
                return "Etc/GMT" + (off[1] === "+" ? "-" : "+") + h;
            }
            return ""; // 半小时类偏移暂不支持
        }
        const key = zoneKey(t);
        if (CITY_ZONES[key]) return CITY_ZONES[key];
        try {
            const f = makeZoneFmt(t);
            f.format(new Date()); // 非法时区在这里会抛错
            return t;
        } catch (e) {
            return "";
        }
    }

    // 解析“时区列表”：默认每行 “时区ID 显示名”，也兼容“显示名 时区ID”、城市名、UTC±N
    function getZones() {
        if (zoneCache.raw === multiZone) return zoneCache.list;

        let segs = String(multiZone || "").split(/[\n\r;；|｜]+/).filter(function (x) { return x.trim(); });
        // 整段写成一行、用逗号或顿号并列时，再拆一层
        if (segs.length === 1 && /[,，、]/.test(segs[0])) {
            const more = segs[0].split(/[,，、]+/).filter(function (x) { return x.trim(); });
            if (more.length > 1) segs = more;
        }

        const list = [];
        const failed = [];
        segs.forEach(function (raw) {
            let line = raw.trim().replace(/^[-*·\s]+/, "").trim();
            if (!line) return;
            // v1.0.8：行尾可写「@城市」指定该时区行的天气城市，如「Asia/Tokyo 东京 @大阪」
            let lineCity = "";
            const cityHit = line.match(/^(.*?)\s*[@＠]\s*([^\s@＠]+)\s*$/);
            if (cityHit) {
                line = cityHit[1].trim();
                lineCity = cityHit[2].trim();
            }
            if (!line) return;
            const tokens = line.replace(/[,，、]/g, " ").split(/\s+/).filter(Boolean);
            let tz = "";
            let nameParts = [];
            if (tokens.length === 1) {
                tz = resolveZone(tokens[0]);
            } else {
                // 先挑“看起来就是时区”的词：含 / 的 IANA 名，或 UTC+8 / GMT-5
                let idx = -1;
                for (let i = 0; i < tokens.length && idx < 0; i++) {
                    if (tokens[i].indexOf("/") > -1 && resolveZone(tokens[i])) idx = i;
                }
                if (idx < 0) {
                    for (let i = 0; i < tokens.length && idx < 0; i++) {
                        if (/^(?:utc|gmt)?\s*[+-]\d/i.test(tokens[i]) && resolveZone(tokens[i])) idx = i;
                    }
                }
                // 都没有时，退回“第一个能识别的词”（城市名/国家名）
                if (idx < 0) {
                    for (let i = 0; i < tokens.length && idx < 0; i++) {
                        if (resolveZone(tokens[i])) idx = i;
                    }
                }
                if (idx >= 0) {
                    tz = resolveZone(tokens[idx]);
                    nameParts = tokens.filter(function (x, i) { return i !== idx; });
                }
            }
            if (!tz) { failed.push(line); return; }

            let name = nameParts.join(" ").trim();
            if (!name) {
                // 只写了一个词时：城市名就沿用原文，IANA 名取最后一段
                const key = zoneKey(tokens[0]);
                name = (CITY_ZONES[key] && CITY_ZONES[key] === tz)
                    ? tokens[0]
                    : tz.split("/").pop().replace(/_/g, " ");
            }
            list.push({ tz: tz, name: name, fmt: makeZoneFmt(tz), primary: list.length === 0, weatherCity: lineCity });
        });

        if (!list.length) {
            // 一条都没解析出来时，退回北京时间，避免整个时间条消失
            list.push({ tz: "Asia/Shanghai", name: "北京", fmt: makeZoneFmt("Asia/Shanghai"), primary: true });
        }
        if (failed.length) {
            console.warn("[视频全屏显示时间] 以下时区无法识别，已跳过：\n" + failed.join("\n") +
                "\n正确格式：每行「时区ID 显示名」，如 Asia/Shanghai 北京");
        } else if (segs.length > 1 && list.length === 1) {
            console.warn("[视频全屏显示时间] 列表有多行但只解析出 1 个时区，请检查格式");
        }
        zoneCache = { raw: multiZone, list: list };
        return list;
    }

    // ---- 实时天气（Open-Meteo：免密钥、允许跨域）----
    const WEATHER_TTL = 10 * 60 * 1000; // 10 分钟刷新一次
    // WMO 天气代码 → 中文
    const WCODE = {
        0: "晴", 1: "少云", 2: "多云", 3: "阴",
        45: "雾", 48: "雾凇",
        51: "毛毛雨", 53: "毛毛雨", 55: "毛毛雨", 56: "冻雨", 57: "冻雨",
        61: "小雨", 63: "中雨", 65: "大雨", 66: "冻雨", 67: "冻雨",
        71: "小雪", 73: "中雪", 75: "大雪", 77: "雪粒",
        80: "阵雨", 81: "强阵雨", 82: "暴雨", 85: "阵雪", 86: "强阵雪",
        95: "雷阵雨", 96: "雷阵雨", 99: "雷阵雨"
    };
    // 时区 → [纬度, 经度]；没列到的（如 UTC+8）不显示天气
    const GEO = {
        "asia/shanghai": [31.23, 121.47], "asia/hong_kong": [22.32, 114.17], "asia/macau": [22.20, 113.54],
        "asia/taipei": [25.03, 121.57], "asia/tokyo": [35.68, 139.69], "asia/seoul": [37.57, 126.98],
        "asia/singapore": [1.35, 103.82], "asia/bangkok": [13.75, 100.50], "asia/kuala_lumpur": [3.14, 101.69],
        "asia/jakarta": [-6.21, 106.85], "asia/manila": [14.60, 120.98], "asia/ho_chi_minh": [10.82, 106.63],
        "asia/kolkata": [19.08, 72.88], "asia/calcutta": [19.08, 72.88], "asia/dhaka": [23.81, 90.41],
        "asia/karachi": [24.86, 67.01], "asia/kabul": [34.53, 69.17], "asia/colombo": [6.93, 79.86],
        "asia/kathmandu": [27.72, 85.32], "asia/yangon": [16.87, 96.20], "asia/phnom_penh": [11.56, 104.92],
        "asia/vientiane": [17.97, 102.63], "asia/ulaanbaatar": [47.89, 106.91], "asia/almaty": [43.24, 76.89],
        "asia/tashkent": [41.30, 69.24], "asia/baku": [40.41, 49.87], "asia/tbilisi": [41.72, 44.79],
        "asia/yerevan": [40.18, 44.51], "asia/jerusalem": [31.77, 35.21], "asia/beirut": [33.89, 35.50],
        "asia/amman": [31.95, 35.93], "asia/baghdad": [33.31, 44.36], "asia/kuwait": [29.37, 47.98],
        "asia/qatar": [25.29, 51.53], "asia/muscat": [23.59, 58.41], "asia/dubai": [25.20, 55.27],
        "asia/riyadh": [24.71, 46.68], "asia/tehran": [35.69, 51.39], "asia/novosibirsk": [55.01, 82.93],
        "asia/krasnoyarsk": [56.01, 92.87], "asia/irkutsk": [52.29, 104.30], "asia/yekaterinburg": [56.84, 60.61],
        "asia/vladivostok": [43.12, 131.89], "asia/makassar": [-5.14, 119.42], "asia/nairobi": [-1.29, 36.82],
        "asia/addis_ababa": [9.03, 38.74], "asia/khartoum": [15.50, 32.56],
        "australia/sydney": [-33.87, 151.21], "australia/melbourne": [-37.81, 144.96],
        "australia/brisbane": [-27.47, 153.03], "australia/perth": [-31.95, 115.86],
        "australia/adelaide": [-34.93, 138.60], "australia/darwin": [-12.46, 130.84],
        "australia/hobart": [-42.88, 147.33], "pacific/auckland": [-36.85, 174.76],
        "pacific/honolulu": [21.31, -157.86], "pacific/fiji": [-18.14, 178.44],
        "america/new_york": [40.71, -74.01], "america/los_angeles": [34.05, -118.24],
        "america/chicago": [41.88, -87.63], "america/toronto": [43.65, -79.38],
        "america/vancouver": [49.28, -123.12], "america/denver": [39.74, -104.99],
        "america/phoenix": [33.45, -112.07], "america/mexico_city": [19.43, -99.13],
        "america/sao_paulo": [-23.55, -46.63], "america/argentina/buenos_aires": [-34.60, -58.38],
        "america/santiago": [-33.45, -70.67], "america/lima": [-12.05, -77.04],
        "america/bogota": [4.71, -74.07], "america/caracas": [10.48, -66.90],
        "america/havana": [23.11, -82.37], "america/panama": [8.98, -79.52],
        "america/edmonton": [53.55, -113.49], "america/winnipeg": [49.90, -97.14],
        "america/st_johns": [47.56, -52.71], "america/anchorage": [61.22, -149.90],
        "europe/london": [51.51, -0.13], "europe/paris": [48.86, 2.35], "europe/berlin": [52.52, 13.40],
        "europe/rome": [41.90, 12.50], "europe/madrid": [40.42, -3.70], "europe/barcelona": [41.39, 2.17],
        "europe/amsterdam": [52.37, 4.90], "europe/brussels": [50.85, 4.35], "europe/zurich": [47.38, 8.54],
        "europe/vienna": [48.21, 16.37], "europe/prague": [50.08, 14.44], "europe/warsaw": [52.23, 21.01],
        "europe/budapest": [47.50, 19.04], "europe/athens": [37.98, 23.73], "europe/stockholm": [59.33, 18.07],
        "europe/oslo": [59.91, 10.75], "europe/copenhagen": [55.68, 12.57], "europe/helsinki": [60.17, 24.94],
        "europe/moscow": [55.76, 37.62], "europe/kyiv": [50.45, 30.52], "europe/kiev": [50.45, 30.52],
        "europe/istanbul": [41.01, 28.98], "europe/lisbon": [38.72, -9.14], "europe/dublin": [53.35, -6.26],
        "europe/edinburgh": [55.95, -3.19], "europe/belgrade": [44.79, 20.45], "europe/bucharest": [44.43, 26.10],
        "europe/sofia": [42.70, 23.32], "europe/riga": [56.95, 24.11],
        "africa/cairo": [30.04, 31.24], "africa/lagos": [6.52, 3.38], "africa/johannesburg": [-26.20, 28.05],
        "africa/cape_town": [-33.92, 18.42], "africa/casablanca": [33.57, -7.59], "africa/accra": [5.60, -0.19],
        "africa/kinshasa": [-4.44, 15.27], "atlantic/canary": [28.10, -15.41]
    };

    // ---- 农历（只给北京时间那一项加）----
    const LUNAR_DAY = ["", "初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十",
        "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十",
        "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"];
    // 农历月份别称兜底：不同 ICU 版本可能返回「十一月 / 十二月 / 一月」，统一改成传统别称
    // （精确匹配，闰月如「闰十一月」不会命中，保持原样）
    const LUNAR_MONTH_ALIAS = { "十一月": "冬月", "十二月": "腊月", "一月": "正月" };
    let lunarFmt = null;
    try {
        // 用浏览器内置的中国历法（ICU），不引外部库
        lunarFmt = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", {
            timeZone: "Asia/Shanghai",
            year: "numeric", month: "long", day: "numeric"
        });
    } catch (e) { lunarFmt = null; }
    const lunarCache = { key: "", text: "" };

    function isChinaZone(zone) {
        if (/^Asia\/(Shanghai|Chongqing|Harbin)$/i.test(String(zone.tz || ""))) return true;
        return /北京|中国|上海/.test(String(zone.name || ""));
    }

    // 返回“农历十月廿六”；环境不支持中国历法时返回空，绝不显示错的日期
    function lunarText(date) {
        if (!lunarFmt) return "";
        // 按分钟缓存：农历一天一变，但避免跨时区半小时偏移时同一小时取到过期结果
        const key = Math.floor(date.getTime() / 60000);
        if (lunarCache.key === key) return lunarCache.text;
        let text = "";
        try {
            const parts = lunarFmt.formatToParts(date);
            let month = "", day = "", hasYearName = false;
            for (let i = 0; i < parts.length; i++) {
                if (parts[i].type === "month") month = LUNAR_MONTH_ALIAS[parts[i].value] || parts[i].value;
                else if (parts[i].type === "day") day = parts[i].value;
                else if (parts[i].type === "yearName") hasYearName = true;
            }
            // 没有干支年份说明这个浏览器根本没应用中国历法，宁可空着
            if (month && day && hasYearName) {
                const n = parseInt(day, 10);
                // v1.0.6：阴历不再带「农历」二字，只显示「十月廿六」
                text = month + (LUNAR_DAY[n] || (n + "日"));
            }
        } catch (e) { text = ""; }
        lunarCache.key = key;
        lunarCache.text = text;
        return text;
    }

    function lunarOf(zone, date) {
        return isChinaZone(zone) ? lunarText(date) : "";
    }

    // ---- v12.2.0：节日 / 节气 / 数九 / 数伏（地区跟随天气城市）----
    // 节气用太阳视黄经求解（Meeus 低精度太阳位置公式），比“平气”分钟表准，误差约几分钟；
    // 已核对：2025 冬至 12-21、2026 芒种 06-05、2026 冬至 12-22。
    const TERM_NAMES = ["小寒", "大寒", "立春", "雨水", "惊蛰", "春分", "清明", "谷雨", "立夏", "小满", "芒种", "夏至",
        "小暑", "大暑", "立秋", "处暑", "白露", "秋分", "寒露", "霜降", "立冬", "小雪", "大雪", "冬至"];
    const VFC_MS_DAY = 86400000;
    const termYearCache = {};

    function vfcSunLongitude(jd) {
        const T = (jd - 2451545.0) / 36525.0;
        const r = Math.PI / 180;
        const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
        const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
        const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M * r) +
            (0.019993 - 0.000101 * T) * Math.sin(2 * M * r) + 0.000289 * Math.sin(3 * M * r);
        const Om = 125.04 - 1934.136 * T;
        return (L0 + C - 0.00569 - 0.00478 * Math.sin(Om * r) + 720) % 360;
    }

    function vfcJdOfDate(y, m, d) {
        let yy = y, mm = m;
        if (mm <= 2) { yy -= 1; mm += 12; }
        const A = Math.floor(yy / 100);
        const B = 2 - A + Math.floor(A / 4);
        return Math.floor(365.25 * (yy + 4716)) + Math.floor(30.6001 * (mm + 1)) + d + B - 1524.5;
    }

    // 儒略日 → 东八区民用日期
    function vfcDateOfJd(jd) {
        const x = jd + 0.5 + 8 / 24;
        const Z = Math.floor(x), F = x - Z;
        let A = Z;
        if (Z >= 2299161) {
            const al = Math.floor((Z - 1867216.25) / 36524.25);
            A = Z + 1 + al - Math.floor(al / 4);
        }
        const B = A + 1524;
        const C = Math.floor((B - 122.1) / 365.25);
        const D = Math.floor(365.25 * C);
        const E = Math.floor((B - D) / 30.6001);
        const day = Math.floor(B - D - Math.floor(30.6001 * E) + F);
        const month = E < 14 ? E - 1 : E - 13;
        return { y: month > 2 ? C - 4716 : C - 4715, m: month, d: day };
    }

    // 第 idx 个节气（0=小寒 … 23=冬至）的当日 0 点毫秒（按东八区日期）
    function vfcTermMs(year, idx) {
        const cache = termYearCache[year] || (termYearCache[year] = []);
        if (cache[idx]) return cache[idx];
        const target = (285 + 15 * idx) % 360;
        let jd = vfcJdOfDate(year, Math.floor(idx / 2) + 1, 6);
        for (let i = 0; i < 8; i++) {
            const diff = ((target - vfcSunLongitude(jd) + 540) % 360) - 180;
            jd += diff * (365.2422 / 360);
        }
        const dt = vfcDateOfJd(jd);
        cache[idx] = Date.UTC(dt.y, dt.m - 1, dt.d);
        return cache[idx];
    }

    function vfcDayMs(y, m, d) { return Date.UTC(y, m - 1, d); }

    // 某个 IANA 时区里“今天”的年月日
    function vfcDatePartsIn(tz, date) {
        const key = tz || "Asia/Shanghai";
        const cache = vfcDatePartsIn.cache || (vfcDatePartsIn.cache = {});
        let f = cache[key];
        if (!f) {
            try {
                f = new Intl.DateTimeFormat("en-CA", { timeZone: key, year: "numeric", month: "2-digit", day: "2-digit" });
            } catch (e) {
                f = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" });
            }
            cache[key] = f;
        }
        const o = {};
        const parts = f.formatToParts(date);
        for (let i = 0; i < parts.length; i++) {
            if (parts[i].type !== "literal") o[parts[i].type] = parts[i].value;
        }
        return { y: parseInt(o.year, 10), m: parseInt(o.month, 10), d: parseInt(o.day, 10) };
    }

    function vfcTermOn(y, m, d) {
        const t = vfcDayMs(y, m, d);
        for (let i = 0; i < 24; i++) {
            if (vfcTermMs(y, i) === t) return TERM_NAMES[i];
        }
        return "";
    }

    // ---- 数九（冬至起，每九天一个九）----
    const VFC_NUM_CN = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];

    function vfcSanjiu(y, m, d) {
        const t = vfcDayMs(y, m, d);
        const wsPrev = vfcTermMs(y - 1, 23);
        const wsNow = vfcTermMs(y, 23);
        const start = wsNow <= t ? wsNow : wsPrev;
        const diff = Math.round((t - start) / VFC_MS_DAY);
        if (!(diff >= 0 && diff < 81)) return "";
        const n = Math.floor(diff / 9) + 1;
        const dayN = diff % 9 + 1;
        return VFC_NUM_CN[n - 1] + "九" + "第" + dayN + "天";
    }

    // 干支纪日的庚日：儒略日编号 + 9 对 10 余 6（2025-07-20、2026-07-15 初伏已核对）
    function vfcIsGeng(ms) {
        return ((Math.floor(ms / VFC_MS_DAY) + 2440588 + 9) % 10) === 6;
    }

    // ---- 数伏（夏至三庚初伏、四庚中伏、立秋后首庚末伏）----
    function vfcSanfu(y, m, d) {
        const t = vfcDayMs(y, m, d);
        const xz = vfcTermMs(y, 11); // 夏至
        const lq = vfcTermMs(y, 14); // 立秋
        const gengs = [];
        for (let i = 1; i <= 45 && gengs.length < 5; i++) {
            const ms = xz + i * VFC_MS_DAY;
            if (vfcIsGeng(ms)) gengs.push(ms);
        }
        if (gengs.length < 4) return "";
        const chu = gengs[2], zhong = gengs[3];
        let mo = 0;
        for (let i = 0; i <= 12; i++) {
            const ms = lq + i * VFC_MS_DAY;
            if (vfcIsGeng(ms)) { mo = ms; break; }
        }
        if (!mo) return "";
        const dayOf = function (start) { return Math.round((t - start) / VFC_MS_DAY) + 1; };
        if (t >= chu && t < chu + 10 * VFC_MS_DAY) return "初伏第" + dayOf(chu) + "天";
        if (t >= zhong && t < mo) return "中伏第" + dayOf(zhong) + "天";
        if (t >= mo && t < mo + 10 * VFC_MS_DAY) return "末伏第" + dayOf(mo) + "天";
        if (t === mo + 10 * VFC_MS_DAY) return "出伏";
        return "";
    }

    // ---- 节日地区：cn 中国大陆 / hk 香港（澳门同用）/ tw 台湾 / intl 国际 ----
    function vfcCityRegion(city) {
        const s = String(city || "").trim();
        if (!s) return "";
        if (/香港|澳门|hong\s*kong|macau|macao/i.test(s)) return "hk";
        if (/台湾|台北|新北|桃园|台中|台南|高雄|基隆|新竹|嘉义|taiwan|taipei|kaohsiung/i.test(s)) return "tw";
        if (/东京|大阪|京都|首尔|釜山|新加坡|曼谷|吉隆坡|雅加达|马尼拉|河内|孟买|新德里|迪拜|悉尼|墨尔本|奥克兰|纽约|洛杉矶|旧金山|西雅图|芝加哥|多伦多|温哥华|伦敦|巴黎|柏林|罗马|莫斯科|tokyo|osaka|seoul|singapore|bangkok|london|paris|berlin|rome|moscow|new\s*york|los\s*angeles|sydney|toronto|vancouver|dubai/i.test(s)) return "intl";
        if (/中国|china|beijing|shanghai|shenzhen|guangzhou|hangzhou|chengdu|nanjing|wuhan|tianjin|chongqing|suzhou|qingdao|dalian|xiamen|changsha|zhengzhou|kunming|hefei|jinan|shenyang|harbin|urumqi/i.test(s)) return "cn";
        if (/[\u4e00-\u9fa5]/.test(s)) return "cn";
        return "intl";
    }

    function vfcRegionOf(zone) {
        const city = (zone && zone.weatherCity) || weatherCity || "";
        const byCity = vfcCityRegion(city);
        if (byCity) return byCity;
        const tz = String((zone && zone.tz) || "");
        if (/Hong_Kong/i.test(tz)) return "hk";
        if (/Taipei/i.test(tz)) return "tw";
        if (/^Asia\/(Shanghai|Chongqing|Harbin|Urumqi)$/i.test(tz)) return "cn";
        if (/北京|上海|中国|广州|深圳/.test(String((zone && zone.name) || ""))) return "cn";
        return "intl";
    }

    function vfcRegionTz(zone) {
        const reg = vfcRegionOf(zone);
        if (reg === "cn") return "Asia/Shanghai";
        if (reg === "hk") return "Asia/Hong_Kong";
        if (reg === "tw") return "Asia/Taipei";
        return String((zone && zone.tz) || "Asia/Shanghai");
    }

    // ---- 农历月日（用于节日匹配，闰月单独标记）----
    const VFC_LUNAR_MONTH = { "正月": 1, "一月": 1, "二月": 2, "三月": 3, "四月": 4, "五月": 5, "六月": 6, "七月": 7, "八月": 8, "九月": 9, "十月": 10, "冬月": 11, "十一月": 11, "腊月": 12, "十二月": 12 };
    const vfcLunarCache = {};

    function vfcLunarMd(tz, date) {
        if (!lunarFmt) return null;
        const key = (tz || "Asia/Shanghai") + "#" + Math.floor(date.getTime() / 60000);
        if (vfcLunarCache[key] !== undefined) return vfcLunarCache[key];
        let out = null;
        try {
            const cache = vfcLunarMd.fmt || (vfcLunarMd.fmt = {});
            let f = cache[tz];
            if (!f) {
                f = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", { timeZone: tz || "Asia/Shanghai", year: "numeric", month: "long", day: "numeric" });
                cache[tz] = f;
            }
            let month = "", day = "";
            const parts = f.formatToParts(date);
            for (let i = 0; i < parts.length; i++) {
                if (parts[i].type === "month") month = parts[i].value;
                else if (parts[i].type === "day") day = parts[i].value;
            }
            const leap = /^闰/.test(month);
            const mn = VFC_LUNAR_MONTH[month.replace(/^闰/, "")] || 0;
            const dn = parseInt(day, 10);
            if (mn && dn) out = { m: mn, d: dn, leap: leap };
        } catch (e) { out = null; }
        if (Object.keys(vfcLunarCache).length > 300) {
            for (const k in vfcLunarCache) delete vfcLunarCache[k];
        }
        vfcLunarCache[key] = out;
        return out;
    }

    function vfcEasterMs(y) {
        const a = y % 19, b = Math.floor(y / 100), c = y % 100;
        const d = Math.floor(b / 4), e = b % 4;
        const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
        const h = (19 * a + b - d - g + 15) % 30;
        const i = Math.floor(c / 4), k = c % 4;
        const l = (32 + 2 * e + 2 * i - h - k) % 7;
        const m = Math.floor((a + 11 * h + 22 * l) / 451);
        const month = Math.floor((h + l - 7 * m + 114) / 31);
        const day = ((h + l - 7 * m + 114) % 31) + 1;
        return Date.UTC(y, month - 1, day);
    }

    // 第 n 个周几（0=周日 … 6=周六）
    function vfcNthWeekdayMs(y, month, weekday, n) {
        const first = Date.UTC(y, month - 1, 1);
        const firstWd = new Date(first).getUTCDay();
        return first + (((weekday - firstWd + 7) % 7) + (n - 1) * 7) * VFC_MS_DAY;
    }

    const VFC_SOLAR_FEST = { "1-1": "元旦", "2-14": "情人节", "5-1": "劳动节", "10-1": "国庆节", "12-24": "平安夜", "12-25": "圣诞节", "12-31": "跨年夜" };
    const VFC_SOLAR_FEST_CN = { "3-8": "妇女节", "3-12": "植树节", "5-4": "青年节", "6-1": "儿童节", "7-1": "建党节", "8-1": "建军节", "9-10": "教师节" };
    const VFC_SOLAR_FEST_HK = { "7-1": "香港回归纪念日", "10-1": "国庆日", "12-26": "圣诞节翌日" };
    const VFC_SOLAR_FEST_TW = { "2-28": "和平纪念日", "4-4": "儿童节", "10-10": "双十节", "10-1": "国庆日" };
    const VFC_LUNAR_FEST_CN = { "1-1": "春节", "1-15": "元宵节", "2-2": "龙抬头", "5-5": "端午节", "7-7": "七夕", "7-15": "中元节", "8-15": "中秋节", "9-9": "重阳节", "10-1": "寒衣节", "12-8": "腊八节", "12-23": "小年" };
    const VFC_LUNAR_FEST_HK = { "1-1": "春节", "1-2": "农历年初二", "1-3": "农历年初三", "4-8": "佛诞", "5-5": "端午节", "8-16": "中秋节翌日", "9-9": "重阳节" };
    const VFC_LUNAR_FEST_TW = { "1-1": "春节", "1-15": "元宵节", "5-5": "端午节", "7-15": "中元节", "8-15": "中秋节", "9-9": "重阳节" };

    function vfcFestivalName(reg, ymd, date, tz) {
        const md = ymd.m + "-" + ymd.d;
        const t = vfcDayMs(ymd.y, ymd.m, ymd.d);
        if (reg === "hk") {
            if (VFC_SOLAR_FEST_HK[md]) return VFC_SOLAR_FEST_HK[md];
            const easter = vfcEasterMs(ymd.y);
            if (t === easter - 2 * VFC_MS_DAY) return "耶稣受难节";
            if (t === easter + VFC_MS_DAY) return "复活节星期一";
        } else if (reg === "tw") {
            if (VFC_SOLAR_FEST_TW[md]) return VFC_SOLAR_FEST_TW[md];
        } else if (reg === "cn") {
            if (VFC_SOLAR_FEST_CN[md]) return VFC_SOLAR_FEST_CN[md];
        } else if (reg === "intl") {
            if (md === "2-14" || md === "10-31" || md === "12-24" || md === "12-25" || md === "12-31" || md === "1-1") {
                return md === "10-31" ? "万圣节" : VFC_SOLAR_FEST[md] || "";
            }
            if (ymd.m === 5 && t === vfcNthWeekdayMs(ymd.y, 5, 0, 2)) return "母亲节";
            if (ymd.m === 6 && t === vfcNthWeekdayMs(ymd.y, 6, 0, 3)) return "父亲节";
            if (ymd.m === 11 && t === vfcNthWeekdayMs(ymd.y, 11, 4, 4)) return "感恩节";
            return "";
        }
        if (reg === "tw" && md === "10-1") return "";
        if (!VFC_SOLAR_FEST_CN[md] && VFC_SOLAR_FEST[md]) return VFC_SOLAR_FEST[md];
        // 农历节日（闰月不算）
        const lm = vfcLunarMd(tz, date);
        if (lm && !lm.leap) {
            const key = lm.m + "-" + lm.d;
            const table = reg === "hk" ? VFC_LUNAR_FEST_HK : reg === "tw" ? VFC_LUNAR_FEST_TW : VFC_LUNAR_FEST_CN;
            if (table[key]) return table[key];
        }
        // 除夕：明天是正月初一
        const next = vfcLunarMd(tz, new Date(date.getTime() + VFC_MS_DAY));
        if (next && next.m === 1 && next.d === 1 && !next.leap) return "除夕";
        return "";
    }

    // 节日 / 节气 / 数九数伏拆开各自成类，供按类型数判定滚动；数九与数伏归为同一类
    function vfcFestivalParts(zone, date, force) {
        const reg = vfcRegionOf(zone);
        const tz = vfcRegionTz(zone);
        const ymd = vfcDatePartsIn(tz, date);
        let festival = "", term = "", fu = "";
        if (force || showFestival) {
            festival = vfcFestivalName(reg, ymd, date, tz) || "";
        }
        // 节气 / 数九 / 数伏是中国历法内容，只给中国大陆 / 香港 / 台湾地区显示
        if ((force || showTerm) && reg !== "intl") {
            term = vfcTermOn(ymd.y, ymd.m, ymd.d) || "";
        }
        if ((force || showFu) && reg !== "intl") {
            const jiu = vfcSanjiu(ymd.y, ymd.m, ymd.d);
            const fu2 = vfcSanfu(ymd.y, ymd.m, ymd.d);
            fu = [jiu, fu2].filter(Boolean).join("、");
        }
        return { festival: festival, term: term, fu: fu };
    }

    const weatherState = {}; // tz -> {text, ts, pending}

    function coordOf(tz) {
        return GEO[String(tz || "").toLowerCase()] || null;
    }

    // 取城市坐标：先按 IANA 时区查表；查不到（如 UTC+8 这种只有偏移的）再按显示名反查城市
    function coordOfZone(zone) {
        const byTz = coordOf(zone.tz);
        if (byTz) return byTz;
        const tz2 = CITY_ZONES[zoneKey(zone.name)];
        if (tz2 && coordOf(tz2)) return coordOf(tz2);
        return null;
    }

    // v1.0.7：自定义天气城市。设了之后所有时区行共用同一份天气，不随时区城市变化。
    const WEATHER_CUSTOM_KEY = "@custom";

    // v1.0.8：每个时区行可以有自己的天气城市（行尾 @城市），优先于全局「默认天气城市」
    function zoneWeatherKey(zone) {
        if (zone && zone.weatherCity) return zone.tz + "#" + (zoneKey(zone.weatherCity) || zone.weatherCity);
        if (weatherCity) return WEATHER_CUSTOM_KEY;
        return zone.tz;
    }

    function weatherOf(zone) {
        if (!weatherShow) return "";
        const w = weatherState[zoneWeatherKey(zone)];
        return (w && w.text) ? w.text : "";
    }

    // v1.0.9：县市级地名解析。Open-Meteo 的中文数据几乎没有县级条目（昆山市/朝阳区 直接返回空），
    // 所以优先用 Photon（OSM，中文省/市/区齐全），按「名称 + 省市区限定」打分；同名区县分不出
    // 唯一结果时宁可不显示天气也不猜（避免「朝阳」跑到长春）。
    const cityResolveCache = {};
    const ADMIN_SUFFIX_RE = /(特别行政区|自治区|自治州|自治县|地区|盟|省|市|区|县|旗)$/;
    // 这些城市共用 Asia/Shanghai 时区，但天气要按本市坐标取，不能用「时区代表城市」的坐标
    const CITY_COORDS = {
        "北京": [39.9042, 116.4074], "上海": [31.2304, 121.4737], "广州": [23.1291, 113.2644],
        "深圳": [22.5431, 114.0579], "中国": [39.9042, 116.4074], "天津": [39.0842, 117.2009],
        "重庆": [29.5630, 106.5516], "杭州": [30.2741, 120.1551], "南京": [32.0603, 118.7969],
        "苏州": [31.2989, 120.5853], "成都": [30.5728, 104.0668], "武汉": [30.5928, 114.3055],
        "西安": [34.3416, 108.9398], "郑州": [34.7466, 113.6254], "长沙": [28.2282, 112.9388],
        "青岛": [36.0671, 120.3826], "沈阳": [41.8057, 123.4315], "厦门": [24.4798, 118.0894],
        "福州": [26.0745, 119.2965], "合肥": [31.8206, 117.2272], "昆明": [25.0389, 102.7183],
        "济南": [36.6512, 117.1201], "大连": [38.9140, 121.6147], "宁波": [29.8683, 121.5440],
        "无锡": [31.4912, 120.3119], "佛山": [23.0215, 113.1214], "东莞": [23.0207, 113.7518],
        "珠海": [22.2710, 113.5767], "哈尔滨": [45.8038, 126.5350], "长春": [43.8171, 125.3235],
        "石家庄": [38.0428, 114.5149], "太原": [37.8706, 112.5489], "南昌": [28.6820, 115.8579],
        "南宁": [22.8170, 108.3665], "贵阳": [26.6470, 106.6302], "兰州": [36.0611, 103.8343],
        "乌鲁木齐": [43.8256, 87.6168], "呼和浩特": [40.8424, 111.7490], "银川": [38.4872, 106.2309],
        "西宁": [36.6171, 101.7782], "拉萨": [29.6520, 91.1721], "海口": [20.0440, 110.1999],
        "三亚": [18.2528, 109.5119], "温州": [27.9938, 120.6994], "绍兴": [30.0303, 120.5802],
        "嘉兴": [30.7522, 120.7500], "金华": [29.0791, 119.6474], "台州": [28.6564, 121.4208],
        "徐州": [34.2044, 117.2858], "常州": [31.8112, 119.9741], "南通": [31.9802, 120.8943],
        "扬州": [32.3942, 119.4129], "泉州": [24.8741, 118.6757], "烟台": [37.4638, 121.4479],
        "潍坊": [36.7069, 119.1618], "洛阳": [34.6197, 112.4540], "襄阳": [32.0090, 112.1220],
        "宜昌": [30.6919, 111.2865], "惠州": [23.1115, 114.4161], "中山": [22.5176, 113.3927],
        "汕头": [23.3540, 116.6820], "桂林": [25.2736, 110.2900], "遵义": [27.7256, 106.9272],
        "大理": [25.6065, 100.2676], "丽江": [26.8721, 100.2299], "秦皇岛": [39.9354, 119.6005]
    };

    function cityTokens(text) {
        return String(text || "").replace(/[省市区县旗盟]/g, " ").replace(/[·、,，\/]+/g, " ")
            .split(/\s+/).filter(function (x) { return !!x; });
    }

    function normalizeCity(text) {
        let t = String(text || "").trim().replace(/\s+/g, "");
        for (let i = 0; i < 3; i++) t = t.replace(ADMIN_SUFFIX_RE, "");
        return t;
    }

    // 内置表 + 后缀归一：浙江省杭州市 → 杭州；昆山市 → 昆山（表里查不到再交给联网解析）
    function coordOfCity(name) {
        const raw = String(name || "").trim();
        if (!raw) return null;
        const tries = [];
        const push = function (s) { if (s && tries.indexOf(s) < 0) tries.push(s); };
        push(raw);
        push(normalizeCity(raw));
        const toks = cityTokens(raw);
        const last = toks.length ? toks[toks.length - 1] : "";
        push(last);
        push(normalizeCity(last));
        for (let i = 0; i < tries.length; i++) {
            const key = zoneKey(tries[i]);
            if (CITY_COORDS[key]) return CITY_COORDS[key].slice();
            const byName = CITY_ZONES[key];
            if (byName && coordOf(byName)) return coordOf(byName);
            const tz = resolveZone(tries[i]);
            if (tz && coordOf(tz)) return coordOf(tz);
        }
        return null;
    }

    function photonScore(feature, raw) {
        const p = (feature && feature.properties) || {};
        const g = feature && feature.geometry && feature.geometry.coordinates;
        if (!g || typeof g[0] !== "number" || typeof g[1] !== "number") return -1;
        const toks = cityTokens(raw);
        const last = toks.length ? toks[toks.length - 1] : "";
        const name = String(p.name || "");
        const nm = normalizeCity(name);
        let score = 0;
        if (last && nm && normalizeCity(last) === nm) score += 6;
        else if (toks.some(function (t) { return nm && normalizeCity(t) === nm; })) score += 4;
        else if (name && raw.indexOf(name) >= 0) score += 2;
        if (p.osm_key === "place" && /^(city|town|district|village|suburb|quarter)$/.test(String(p.osm_value || ""))) score += 2;
        if (p.type === "city" || p.type === "district") score += 1;
        const lvl = p.extra && p.extra.admin_level ? Number(p.extra.admin_level) : 0;
        if (lvl === 6) score += 6;        // 县级（昆山市 / 余杭区）：行政区比村庄 POI 可信得多
        else if (lvl === 4) score += 4;   // 地级市
        else if (lvl === 8) score += 1;   // 乡镇
        const adminText = [p.state, p.city, p.county, p.district].filter(Boolean).join(" ");
        toks.forEach(function (t) {
            const nt = normalizeCity(t);
            if (nt && nt.length >= 2 && nt !== nm && adminText.indexOf(nt) >= 0) score += 3;
        });
        if (p.countrycode === "CN") score += 1;
        if (normalizeCity(raw) && nm === normalizeCity(raw)) score += 3;
        return score;
    }

    function pickPhotonResult(features, raw) {
        if (!features || !features.length) return null;
        const toks = cityTokens(raw);
        let best = null, bestScore = -1, second = -1;
        features.forEach(function (f) {
            const s = photonScore(f, raw);
            if (s > bestScore) { second = bestScore; bestScore = s; best = f; }
            else if (s > second) second = s;
        });
        if (!best || bestScore < 5) return null;
        // 只写区县名时要求压倒性胜出（朝阳 / 朝阳区 同名候选一律不猜）
        if (toks.length <= 1 && second >= bestScore - 8) return "ambiguous";
        if (second >= bestScore) return "ambiguous";
        const g = best.geometry.coordinates;
        return [g[1], g[0]];
    }

    // 查询词：全称 → 末段区县名 → 去掉行政区后缀的名称；打分始终按完整输入，省/市才能起到限定作用
    function photonQueries(raw) {
        const toks = cityTokens(raw);
        const list = [String(raw || "").trim()];
        if (toks.length) {
            const last = toks[toks.length - 1];
            list.push(last);
            list.push(normalizeCity(last));
        }
        return list.filter(function (v, i) { return v && list.indexOf(v) === i; });
    }

    // v1.0.10：网络层优先走 GM_xmlhttpRequest —— 页面 CSP 的 connect-src 常把外链请求整段拦掉，
    // 之前的纯 fetch 写法在这些站点上会静默失败（县级地名解析不出来、天气一直空白）。
    function httpGetText(url, timeout, ok, fail) {
        const viaFetch = function () {
            if (typeof fetch !== "function") { fail(); return; }
            let timer = 0;
            const ctrl = (typeof AbortController === "function") ? new AbortController() : null;
            const opts = { credentials: "omit" };
            if (ctrl) opts.signal = ctrl.signal;
            if (timeout) timer = setTimeout(function () { try { if (ctrl) ctrl.abort(); } catch (e) {} }, timeout);
            fetch(url, opts)
                .then(function (r) { return r.text(); })
                .then(function (t) { clearTimeout(timer); ok(t); })
                .catch(function () { clearTimeout(timer); fail(); });
        };
        if (typeof GM_xmlhttpRequest === "function") {
            let settled = false;
            const done = function (fn) { return function (v) { if (settled) return; settled = true; fn(v); }; };
            try {
                GM_xmlhttpRequest({
                    method: "GET",
                    url: url,
                    timeout: timeout || 8000,
                    headers: { "Referer": "https://www.weather.com.cn/" },
                    onload: function (r) {
                        const text = r && r.responseText;
                        if (!settled && r && r.status >= 200 && r.status < 400 && typeof text === "string") done(ok)(text);
                        else if (!settled) { settled = true; viaFetch(); }   // 管理器拒了这个域，再试一次普通 fetch
                    },
                    onerror: function () { if (!settled) { settled = true; viaFetch(); } },
                    ontimeout: function () { if (!settled) { settled = true; viaFetch(); } },
                    onabort: function () { if (!settled) { settled = true; viaFetch(); } }
                });
                return;
            } catch (e) {}
        }
        viaFetch();
    }

    function fetchJson(url, timeout, ok, fail) {
        httpGetText(url, timeout, function (text) {
            let j = null;
            try { j = JSON.parse(String(text || "")); } catch (e) { j = null; }
            if (j) ok(j); else fail();
        }, fail);
    }
    function fetchPhoton(name, done) {
        const queries = photonQueries(name);
        let i = 0;
        const next = function () {
            if (i >= queries.length) { done(null); return; }
            const q = queries[i++];
            const url = "https://photon.komoot.io/api/?limit=6&q=" + encodeURIComponent(q);
            fetchJson(url, 7000, function (j) {
                const coord = pickPhotonResult(j && j.features, name);
                // 这条查询已经出现同名歧义就别再扩大范围去猜
                if (coord === "ambiguous") { done(null); return; }
                if (coord) done(coord); else next();
            }, function () { next(); });
        };
        next();
    }

    function pickOpenMeteoResult(results, raw) {
        if (!results || !results.length) return null;
        const toks = cityTokens(raw);
        const last = toks.length ? toks[toks.length - 1] : "";
        let best = null, bestScore = -1, second = -1;
        results.forEach(function (r) {
            if (typeof r.latitude !== "number" || typeof r.longitude !== "number") return;
            let s = 0;
            if (last && normalizeCity(r.name) === normalizeCity(last)) s += 4;
            const adminText = [r.admin1, r.admin2, r.admin3].filter(Boolean).join(" ");
            toks.forEach(function (t) {
                const nt = normalizeCity(t);
                if (nt && nt.length >= 2 && adminText.indexOf(nt) >= 0) s += 3;
            });
            if (/^PPLA/.test(String(r.feature_code || ""))) s += 2;
            if (r.country_code === "CN") s += 1;
            if (s > bestScore) { second = bestScore; bestScore = s; best = r; }
            else if (s > second) second = s;
        });
        if (!best || bestScore < 4) return null;
        if (toks.length <= 1 && second >= bestScore - 1) return null;
        return [best.latitude, best.longitude];
    }

    function fetchOpenMeteoCity(name, done) {
        const url = "https://geocoding-api.open-meteo.com/v1/search?count=6&language=zh&format=json&name=" +
            encodeURIComponent(String(name).trim());
        fetchJson(url, 7000, function (j) {
            done(pickOpenMeteoResult(j && j.results, name));
        }, function () { done(null); });
    }

    // v1.0.10：中文地名（尤其县级市/区/县）先查中国天气网站号——它按行政区收录到县，
    // Open-Meteo 的中文库几乎没有县级条目，Photon 又可能被站点 CSP 挡住，所以只作兜底。
    const CN_STATION_TTL = 7 * 24 * 3600 * 1000;
    const CN_STATION_BAD_TTL = 10 * 60 * 1000;
    const cnStationCache = {}; // 输入城市名 -> {code, ts, name}

    function hasCJK(text) {
        return /[\u4e00-\u9fa5]/.test(String(text || ""));
    }

    // 中国天气网只认不带行政区后缀的名字：昆山 ✅ / 昆山市 ❌
    function cnQueryNames(raw) {
        const list = [];
        const push = function (v) {
            const s = String(v || "").trim();
            if (s && list.indexOf(s) < 0) list.push(s);
        };
        const toks = cityTokens(raw);
        push(raw);
        if (toks.length) {
            push(toks[toks.length - 1]);
            push(normalizeCity(toks[toks.length - 1]));
        }
        push(normalizeCity(raw));
        return list;
    }

    // 检索结果是「站号~省拼音~站名~英文名~…~省名」的 ref 串
    function parseCnRef(ref) {
        const p = String(ref || "").split("~");
        return { code: p[0] || "", name: p[2] || "", province: p[9] || "" };
    }

    function pickCnStation(list, raw) {
        const toks = cityTokens(raw);
        const lastTok = toks.length ? normalizeCity(toks[toks.length - 1]) : normalizeCity(raw);
        const provinceToks = toks.slice(0, Math.max(0, toks.length - 1)).map(normalizeCity)
            .filter(function (t) { return t.length >= 2; });
        let best = null, bestScore = -1, second = -1;
        (list || []).forEach(function (item) {
            const st = parseCnRef(item && item.ref);
            if (!/^101\d{6}$/.test(st.code)) return;               // 只认国内站号（县域站号同为 9 位）
            if (!st.name) return;
            const nm = normalizeCity(st.name);
            let s = 0;
            if (lastTok && lastTok.length >= 2 && nm === lastTok) s += 6;
            // 「五台县豆村」这类：站名以地名开头、只多几个字，通常是该县唯一的站号
            else if (lastTok && lastTok.length >= 2 && nm.indexOf(lastTok) === 0 && nm.length - lastTok.length <= 4) s += 3;
            else return;                                            // 名字对不上，宁可不用
            const prov = normalizeCity(st.province);
            if (prov && provinceToks.some(function (t) { return t === prov || prov.indexOf(t) >= 0 || t.indexOf(prov) >= 0; })) s += 4;
            if (s > bestScore) { second = bestScore; bestScore = s; best = st; }
            else if (s > second) second = s;
        });
        if (!best || bestScore < 3) return null;
        if (second === bestScore) return null;                      // 同名市县（朝阳）不猜，交给面板提示
        return best;
    }

    function fetchCnStation(name, done) {
        const hit = cnStationCache[name];
        const ttl = hit ? (hit.code ? CN_STATION_TTL : CN_STATION_BAD_TTL) : 0;
        if (hit && (Date.now() - hit.ts) < ttl) { done(hit.code ? hit : null); return; }
        const queries = cnQueryNames(name);
        let i = 0;
        const next = function () {
            if (i >= queries.length) {
                cnStationCache[name] = { code: "", ts: Date.now() };
                done(null);
                return;
            }
            const q = queries[i++];
            const url = "https://toy1.weather.com.cn/search?cityname=" + encodeURIComponent(q);
            httpGetText(url, 6000, function (text) {
                let body = String(text || "").trim();
                if (body.charAt(0) === "(") body = body.slice(1).replace(/\)\s*$/, "").trim();
                if (!body) { next(); return; }
                let arr = null;
                try { arr = JSON.parse(body); } catch (e) { arr = null; }
                const st = pickCnStation(arr, name);
                if (st) { cnStationCache[name] = { code: st.code, ts: Date.now(), name: st.name }; done(st); return; }
                next();
            }, next);
        };
        next();
    }

    // 站点实况：var dataSK={...,"temp":"5.2","weather":"雾",...}
    function fetchCnWeather(code, done) {
        const url = "https://d1.weather.com.cn/sk_2d/" + code + ".html";
        httpGetText(url, 6000, function (text) {
            const body = String(text || "").replace(/^\s*var\s+dataSK\s*=\s*/, "").trim();
            let o = null;
            try { o = JSON.parse(body); } catch (e) { o = null; }
            const t = o ? parseFloat(o.temp) : NaN;
            if (!o || !isFinite(t)) { done(""); return; }
            done(String(o.weather || "天气") + " " + Math.round(t) + "°");
        }, function () { done(""); });
    }

    // 统一入口：内置表 → Photon → Open-Meteo，结果按输入缓存（命中 24 小时 / 没命中 10 分钟）
    function resolveCityCoord(name, done) {
        const byTable = coordOfCity(name);
        if (byTable) { done(byTable); return; }
        const key = zoneKey(name) || String(name);
        const hit = cityResolveCache[key];
        if (hit && (Date.now() - hit.ts) < (hit.coord ? 24 * 3600 * 1000 : 10 * 60 * 1000)) {
            done(hit.coord || null);
            return;
        }
        const finish = function (coord) {
            cityResolveCache[key] = { coord: coord || null, ts: Date.now() };
            if (!coord) {
                try { console.warn("[clock] 城市无法唯一确定：" + name + "（建议写省市全称，如 山西省忻州市原平市）"); } catch (e) {}
            }
            done(coord || null);
        };
        fetchPhoton(name, function (coord) {
            if (coord) { finish(coord); return; }
            fetchOpenMeteoCity(name, finish);
        });
    }

    // 城市 → 天气文字：中文地名先走中国天气网站号（县级有站），查不到再按经纬度取
    function resolveCityWeather(name, done) {
        const byCoord = function () {
            resolveCityCoord(name, function (coord) {
                if (!coord) { done(""); return; }
                fetchWeatherText(coord[0], coord[1], done);
            });
        };
        if (!hasCJK(name)) { byCoord(); return; }
        fetchCnStation(name, function (st) {
            if (!st) { byCoord(); return; }
            fetchCnWeather(st.code, function (text) {
                if (text) done(text); else byCoord();
            });
        });
    }
    function fetchWeatherText(lat, lon, done) {
        const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat +
            "&longitude=" + lon + "&current=temperature_2m,weather_code&timezone=auto";
        fetchJson(url, 8000, function (j) {
            const c = j && j.current;
            if (c && typeof c.temperature_2m === "number") {
                done((WCODE[c.weather_code] || "天气") + " " + Math.round(c.temperature_2m) + "°");
            } else {
                done("");
            }
        }, function () { done(""); });
    }

    function fetchWeatherInto(st, coord) {
        st.pending = true;
        fetchWeatherText(coord[0], coord[1], function (text) {
            if (text) st.text = text;
            st.ts = Date.now(); // 失败也记时间，避免每秒重试
            st.pending = false;
        });
    }

    // 拉取天气：自定义城市只发一条请求；否则每个时区一条。失败就保持空白，不打扰
    let weatherLastCheck = 0;
    const WEATHER_CHECK_GAP = 30 * 1000; // 每 30 秒才检查一次，不必每秒遍历时区
    function refreshWeather(force) {
        if ((!weatherShow && !showPreview) || typeof fetch !== "function" || !document.body) return;
        if (document.hidden) return;
        const now = Date.now();
        if (!force && weatherLastCheck && (now - weatherLastCheck) < WEATHER_CHECK_GAP) return;
        weatherLastCheck = now;
        getZones().forEach(function (zone) {
            const key = zoneWeatherKey(zone);
            const st = weatherState[key] || (weatherState[key] = {});
            if (st.pending) return;
            if (st.ts && (now - st.ts) < WEATHER_TTL) return;
            const city = zone.weatherCity || weatherCity;
            if (city) {
                const coord = coordOfCity(city);
                if (coord) { fetchWeatherInto(st, coord); return; }
                // 内置表和时区表都查不到的县级市/区/县，走站号解析，再到经纬度兜底
                st.pending = true;
                resolveCityWeather(city, function (text) {
                    if (text) st.text = text;
                    st.ts = Date.now();
                    st.pending = false;
                });
                return;
            }
            const coord = coordOfZone(zone);
            if (!coord) return; // 完全查不到城市的时区，不取天气
            fetchWeatherInto(st, coord);
        });
    }

    // 设置面板切换天气城市：清掉旧的自定义天气，立刻重取
    function setWeatherCity(value) {
        const next = String(value == null ? "" : value).trim();
        if (next === weatherCity) return;
        weatherCity = next;
        vtsSet("weather_city", weatherCity);
        delete weatherState[WEATHER_CUSTOM_KEY];
        weatherLastCheck = 0;
        refreshWeather(true);
    }

    function zoneParts(zone, date) {
        const o = {};
        const parts = zone.fmt.formatToParts(date);
        for (let i = 0; i < parts.length; i++) {
            if (parts[i].type !== "literal") o[parts[i].type] = parts[i].value;
        }
        return o;
    }

    // ---- 自定义倒计日（v12.2.0.13.0）----
    // 设置里按「名称=2027-02-06」一行一条写（也接受「名称 2027-02-06」「名称：2027年2月6日」，# 开头为注释），
    // 每条都算成「距××还有N天 / ××·今天 / ××已过N天」，按当前时区的日期求差，
    // 然后作为中部分类推进 zoneSegs().mids —— 于是自动跟上「停留 + 空窗间隔」的轮换。
    var countdownCache = { raw: null, list: [] };
    function vfcCountdownList() {
        var raw = String(countdownList == null ? "" : countdownList);
        if (countdownCache.raw === raw) return countdownCache.list;
        var list = [];
        raw.split(/\r?\n/).forEach(function (line) {
            var s = String(line || "").trim();
            if (!s || s.charAt(0) === "#" || s.slice(0, 2) === "//") return;
            var m = s.match(/^(.*?)[\s=:：,，]+(\d{4})\s*[-/.年]\s*(\d{1,2})\s*[-/.月]\s*(\d{1,2})\s*日?$/);
            if (!m) return;
            var nm = String(m[1] || "").trim();
            if (!nm) return;
            var y = Number(m[2]), mo = Number(m[3]), d = Number(m[4]);
            if (!(mo >= 1 && mo <= 12 && d >= 1 && d <= 31)) return;
            var t = Date.UTC(y, mo - 1, d);
            if (!isFinite(t)) return;
            list.push({ name: nm, time: t });
        });
        countdownCache.raw = raw;
        countdownCache.list = list;
        return list;
    }
    function vfcCountdownTexts(zone, date) {
        var list = vfcCountdownList();
        if (!list.length) return [];
        var o = zoneParts(zone, date);
        var base = Date.UTC(Number(o.year), Number(o.month) - 1, Number(o.day));
        if (!isFinite(base)) return [];
        var out = [];
        for (var i = 0; i < list.length; i++) {
            var n = Math.round((list[i].time - base) / 86400000);
            if (!isFinite(n)) continue;
            if (n === 0) out.push(list[i].name + "·今天");
            else if (n > 0) out.push("距" + list[i].name + "还有" + n + "天");
            else out.push(list[i].name + "已过" + (-n) + "天");
        }
        return out;
    }

    // 多时区时间文本：每一行都是「名称 年-月-日 周几 时:分:秒 天气」
    // 单行文本由 zoneLineText 统一生成，视频标签 / 网页时钟 / 底部条共用同一套格式
    function formatClock(date) {
        return getZones().map(function (zone) { return zoneLineText(zone, date); }).join("\n");
    }

    // ---- 网页悬浮时钟（没有视频时也能看时间）----
    let pageClock = null;
    function getPageClock() {
        if (pageClock && document.contains(pageClock)) return pageClock;
        if (!document.body) return null;
        pageClock = document.createElement("div");
        pageClock.id = "vt-page-clock";
        pageClock.style.cssText = [
            "position: fixed",
            "z-index: 2147483000",
            "pointer-events: none",
            "padding: 4px 10px",
            "border-radius: 4px",
            "line-height: 1.2em",
            "letter-spacing: 0.5px",
            "user-select: none",
            "white-space: pre"
        ].join(";") + ";";
        document.body.appendChild(pageClock);
        return pageClock;
    }

    function updatePageClock(text, videoVisible) {
        if (!document.body) return;
        // 关闭该功能、视频上已有时间条、处于全屏、用户已手动隐藏时间条、短视频站（时间走底部条）、画中画、或设置窗口打开时，都不显示网页时钟
        if (!webClock || videoVisible || isFullscreen() || hideTimeBar || isPipActive() || isShortVideoSite() || document.getElementById("vt-setting-shadow")) {
            if (pageClock) pageClock.style.display = "none";
            return;
        }
        const clock = getPageClock();
        if (!clock) return;
        if (clock.textContent !== text) clock.textContent = text;
        if (clock.style.display !== "block") clock.style.display = "block";
        const sig = [fontColor, bgColor, barOpacity, fontStyle, fontCustom, onlineFont ? 1 : 0,
            showStroke ? 1 : 0, strokeColor, pos, fontSize_small, pageFontSize,
            rainbowText ? 1 : 0, rainbowStyle].join("|");
        // v12.2.0.13.0：彩虹波要每秒重新包字（textContent 赋值会把上一步的逐字 span 冲掉），
        // 所以这一句必须放在样式签名闸门之外
        applyRainbow(clock, rainbowText);
        if (clock.__vtSig === sig) return;
        clock.__vtSig = sig;
        // 0.6.18：网页时钟也用独立的「网页字号」
        var pageClockFs = Number(pageFontSize) || 0;
        var pageRealFs = pageClockFs > 0 ? pageClockFs : Math.min(fontSize_small, IS_MOBILE ? 18 : 26);
        clock.style.fontSize = pageRealFs + "px";
        // 窄屏上长文本（含农历/天气）会顶到屏幕外，限制宽度并允许换行
        clock.style.maxWidth = IS_MOBILE ? "calc(100vw - 24px)" : "80vw";
        clock.style.whiteSpace = IS_MOBILE ? "normal" : "pre";
        clock.style.boxSizing = "border-box";
        clock.style.color = fontColor;
        clock.style.opacity = barOpacity;
        clock.style.fontFamily = fontStack(fontStyle);
        clock.style.textShadow = showStroke ? buildGlow(strokeColor) : "none";
        // v12.2.0.11.2：只要在设置里动过「背景色 / 背景透明度」就完全按用户的来（含 0 全透明），
        // 只有从没改过背景的默认状态才用内置淡黑底保证可读
        clock.style.backgroundColor = pageBgCustom ? bgColor : (parseColor(bgColor).a > 0 ? bgColor : "rgba(0,0,0,0.65)");
        clock.style.top = IS_MOBILE ? "calc(10px + " + SAFE_TOP + ")" : "12px";
        if (pos === 0) {
            clock.style.left = IS_MOBILE ? "calc(12px + " + SAFE_LEFT + ")" : "16px";
            clock.style.right = "auto"; clock.style.transform = "none"; clock.style.textAlign = "left";
        } else if (pos === 1) {
            clock.style.left = "50%"; clock.style.right = "auto"; clock.style.transform = "translateX(-50%)"; clock.style.textAlign = "center";
        } else {
            clock.style.left = "auto";
            clock.style.right = IS_MOBILE ? "calc(12px + " + SAFE_RIGHT + ")" : "16px";
            clock.style.transform = "none"; clock.style.textAlign = "right";
        }
    }

    // ---- 页面底部多时区时间条 ----
    let bottomBarEl = null;
    let fsBottomBarEl = null;
    let bottomBarStyleEl = null;
    function bottomAlign() {
        var a = Number(bottom_pos);
        if (a === 0) return { justify: "flex-start", textAlign: "left" };
        if (a === 2) return { justify: "flex-end", textAlign: "right" };
        return { justify: "center", textAlign: "center" };
    }
    // 用 stylesheet + !important 钉死贴底，避免站点全局样式把 fixed 冲掉
    function ensureBottomBarStyle() {
        if (bottomBarStyleEl && document.contains(bottomBarStyleEl)) return bottomBarStyleEl;
        bottomBarStyleEl = document.createElement("style");
        bottomBarStyleEl.id = "vt-bottom-zones-style";
        bottomBarStyleEl.textContent = [
            "#vt-bottom-zones, #vt-bottom-zones-fs {",
            "  position: fixed !important;",
            "  left: 0 !important;",
            "  right: 0 !important;",
            "  bottom: 0 !important;",
            "  top: auto !important;",
            "  margin: 0 !important;",
            "  z-index: 2147483000 !important;",
            "  pointer-events: none !important;",
            "  box-sizing: border-box !important;",
            "  transform: translate3d(0,0,0) !important;",
            "  -webkit-transform: translate3d(0,0,0) !important;",
            "  will-change: transform;",
            "  max-width: 100vw !important;",
            "}",
            "#vt-bottom-zones[data-vt-hide='1'], #vt-bottom-zones-fs[data-vt-hide='1'] {",
            "  display: none !important;",
            "}"
        ].join("\n");
        try {
            (document.documentElement || document.head || document.body).appendChild(bottomBarStyleEl);
        } catch (e) {
            try { document.head.appendChild(bottomBarStyleEl); } catch (e2) {}
        }
        return bottomBarStyleEl;
    }
    function bottomBarCssText() {
        var al = bottomAlign();
        return [
            "position: fixed",
            "left: 0",
            "right: 0",
            "bottom: 0",
            "top: auto",
            "z-index: 2147483000",
            "pointer-events: none",
            "box-sizing: border-box",
            "transform: translate3d(0,0,0)",
            "-webkit-transform: translate3d(0,0,0)",
            IS_MOBILE ? "padding: 2px 10px calc(4px + " + SAFE_BOTTOM + ")" : "padding: 2px 14px 3px",
            "display: flex",
            "flex-wrap: nowrap",
            "justify-content: " + al.justify,
            "align-items: baseline",
            IS_MOBILE ? "column-gap: 8px" : "column-gap: 14px",
            "line-height: 1.3em",
            "letter-spacing: 0.5px",
            "user-select: none",
            "text-align: " + al.textAlign,
            "max-width: 100vw"
        ].join(";") + ";";
    }
    // 按 visualViewport 把条钉在「屏幕可见区域」底边（兼容手机地址栏伸缩、部分站点 transform 破坏 fixed）
    function pinBottomBarToViewport(el) {
        if (!el) return;
        try {
            el.style.setProperty("position", "fixed", "important");
            el.style.setProperty("left", "0", "important");
            el.style.setProperty("right", "0", "important");
            el.style.setProperty("top", "auto", "important");
            el.style.setProperty("z-index", "2147483000", "important");
            el.style.setProperty("transform", "translate3d(0,0,0)", "important");
            var bottomPx = 0;
            if (window.visualViewport) {
                var vv = window.visualViewport;
                // layout 视口底到 visual 视口底的偏移；地址栏显隐时保持贴在可见底边
                bottomPx = Math.max(0, Math.round((window.innerHeight || 0) - vv.height - vv.offsetTop));
            }
            el.style.setProperty("bottom", bottomPx + "px", "important");
        } catch (e) {
            try {
                el.style.position = "fixed";
                el.style.left = "0";
                el.style.right = "0";
                el.style.bottom = "0";
            } catch (e2) {}
        }
    }
    function getBottomBarEl() {
        ensureBottomBarStyle();
        var mount = document.documentElement || document.body;
        if (!mount) return null;
        if (bottomBarEl && document.contains(bottomBarEl)) {
            // 若被站点挪走或挂回 body（易受 transform 影响），强制挂回 html
            if (bottomBarEl.parentNode !== mount) {
                try { mount.appendChild(bottomBarEl); } catch (e) {}
            }
            return bottomBarEl;
        }
        bottomBarEl = document.createElement("div");
        bottomBarEl.id = "vt-bottom-zones";
        bottomBarEl.style.cssText = bottomBarCssText();
        try { mount.appendChild(bottomBarEl); } catch (e) {
            try { document.body.appendChild(bottomBarEl); } catch (e2) { return null; }
        }
        pinBottomBarToViewport(bottomBarEl);
        return bottomBarEl;
    }
    // 1.0.2：全屏时 body 上的固定条在 element fullscreen 里不可见，挂到 fullscreenRoot 内并贴底
    function getFsBottomBarEl(host) {
        if (!host) return null;
        ensureBottomBarStyle();
        if (fsBottomBarEl && document.contains(fsBottomBarEl) && fsBottomBarEl.parentNode === host) {
            return fsBottomBarEl;
        }
        if (fsBottomBarEl && fsBottomBarEl.parentNode) {
            try { fsBottomBarEl.parentNode.removeChild(fsBottomBarEl); } catch (e) {}
        }
        fsBottomBarEl = document.createElement("div");
        fsBottomBarEl.id = "vt-bottom-zones-fs";
        fsBottomBarEl.style.cssText = bottomBarCssText();
        try {
            host.appendChild(fsBottomBarEl);
        } catch (e) {
            return null;
        }
        pinBottomBarToViewport(fsBottomBarEl);
        return fsBottomBarEl;
    }

    // 底部条里一段 = 一个时区：「名称 阳历日期 阴历 周几 时:分:秒 天气」
    // 手机端与桌面端统一使用完整通用样式；可通过设置关闭日期/星期/农历/时区名称
    // v12.2.0.2.5：单时区拆成「日期 / 分类段 / 时间」三段；日期与时间固定，分类段放不下时走马灯
    function zoneSegs(zone, date) {
        const o = zoneParts(zone, date);
        const clock = o.hour + ":" + o.minute + (showSecond ? ":" + o.second : "");
        const w = weatherShow ? weatherOf(zone) : "";
        const lu = showLunar ? lunarOf(zone, date) : "";
        // 节日 / 节气 / 数九数伏各自成类，地区跟随天气城市
        const fp = vfcFestivalParts(zone, date);
        const namePart = hideZoneName ? "" : (zone.name || "");
        const datePart = showDate ? (o.year + "年" + Number(o.month) + "月" + Number(o.day) + "日") : "";
        const mids = [];
        if (namePart) mids.push(namePart);
        if (lu) mids.push(lu);
        if (fp.festival) mids.push(fp.festival);
        if (fp.term) mids.push(fp.term);
        if (fp.fu) mids.push(fp.fu);
        // v12.2.0.13.0：自定义倒计日排在这里，和其它分类一起轮换（每条一个分类）
        const cds = vfcCountdownTexts(zone, date);
        for (let ci = 0; ci < cds.length; ci++) mids.push(cds[ci]);
        if (showWeekday) mids.push(o.weekday);
        if (w) mids.push(w);
        return { date: datePart, mids: mids, clock: clock, name: namePart, lunar: lu, festival: fp.festival, term: fp.term, fu: fp.fu, weekday: showWeekday ? o.weekday : "", weather: w };
    }

    // 整串拼接：网页悬浮时钟仍用多行静态文本；顶栏 / 底栏改用 zoneSegs 块树
    function zoneLineText(zone, date) {
        const s = zoneSegs(zone, date);
        return [s.date].concat(s.mids, [s.clock]).filter(Boolean).join(" ⭐ ");
    }

    var previewWin = null;
    function vfcEscapeHtml(str) {
        return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }
    function buildPreviewPage() {
        var now = new Date();
        var zones = getZones();
        var cardsHtml = zones.map(function (zone) {
            // 独立页不跟随主时钟勾选：日期、星期、农历、节日、节气、数九数伏、天气、时间全部无条件取值
            var o = zoneParts(zone, now);
            var lu = lunarOf(zone, now);
            var fp = vfcFestivalParts(zone, now, true);
            var st = weatherState[zoneWeatherKey(zone)];
            var w = (st && st.text) ? st.text : "";
            var datePart = o.year + "年" + Number(o.month) + "月" + Number(o.day) + "日";
            var clock = o.hour + ":" + o.minute + ":" + o.second;
            var rows = [];
            function row(key, val) {
                if (val) rows.push('<div class="row"><span class="k">' + vfcT(key) + '</span><span class="v">' + vfcEscapeHtml(val) + '</span></div>');
            }
            row("z.pDate", datePart);
            row("z.pWeekday", o.weekday);
            row("z.pLunar", lu);
            row("z.pFestival", fp.festival);
            row("z.pTerm", fp.term);
            row("z.pFu", fp.fu);
            // v12.2.0.13.0：独立信息页也把自定义倒计日列出来（多条用 · 隔开）
            var cdRows = vfcCountdownTexts(zone, now);
            row("z.pCd", cdRows.join(" · "));
            row("z.pWeather", w);
            rows.push('<div class="row"><span class="k">' + vfcT("z.pClock") + '</span><span class="v clock" data-tz="' + vfcEscapeHtml(zone.tz) + '">' + vfcEscapeHtml(clock) + '</span></div>');
            return '<div class="card"><div class="name">' + vfcEscapeHtml(zone.name || zone.tz || "") + '</div>' + rows.join("") + '</div>';
        }).join("");
        var html = [
            "<!doctype html><html lang='zh'><head><meta charset='utf-8'>",
            "<meta name='viewport' content='width=device-width,initial-scale=1'>",
            "<title>" + vfcEscapeHtml(vfcT("z.previewTitle")) + "</title>",
            "<style>",
            "body{margin:0;padding:18px;background:#111;color:#f5f5f5;font-family:system-ui,-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;}",
            "h1{font-size:18px;margin:0 0 14px;}",
            ".cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;}",
            ".card{border:1px solid #333;border-radius:10px;padding:12px 14px;background:#1c1c1c;}",
            ".name{font-size:16px;font-weight:600;margin-bottom:8px;}",
            ".row{display:flex;justify-content:space-between;gap:10px;line-height:1.7;font-size:13px;}",
            ".k{color:#999;}",
            ".v{text-align:right;}",
            ".clock{font-variant-numeric:tabular-nums;font-weight:600;}",
            "</style></head><body>",
            "<h1>" + vfcEscapeHtml(vfcT("z.previewTitle")) + "</h1>",
            "<div class='cards'>" + cardsHtml + "</div>",
            "<script>",
            "function tick(){document.querySelectorAll('.clock[data-tz]').forEach(function(el){var tz=el.getAttribute('data-tz');try{var f=new Intl.DateTimeFormat('zh-CN',{timeZone:tz,hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'});el.textContent=f.format(new Date());}catch(e){}});}",
            "setInterval(tick,1000);tick();",
            "<\/script></body></html>"
        ].join("");
        return html;
    }
    function openPreviewPage() {
        if (!document.body) return;
        if (previewWin && !previewWin.closed) {
            try { previewWin.focus(); } catch (e) {}
        } else {
            previewWin = window.open("about:blank", "vfc-preview");
        }
        if (!previewWin) return;
        var doc = previewWin.document;
        doc.open();
        doc.write(buildPreviewPage());
        doc.close();
    }
    function closePreviewPage() {
        if (previewWin && !previewWin.closed) { try { previewWin.close(); } catch (e) {} }
        previewWin = null;
    }

    // 把单个时区块（.vt-z）填成「日期 ⭐ 分类 ⭐ 时间」三段；日期固定列首、时间固定列尾，中部分类按「停留 + 空窗间隔」轮换
    var VFC_CYCLE_EPOCH = Date.now();
    function fillZoneBlock(z, s) {
        // 日期（列首）
        var dEl = z.querySelector(":scope > .vt-z-date");
        if (s.date) {
            if (!dEl) {
                dEl = document.createElement("span");
                dEl.className = "vt-z-date";
                z.insertBefore(dEl, z.querySelector(":scope > .vt-z-mids") || z.querySelector(":scope > .vt-z-clock"));
            }
            dEl.textContent = s.date;
        } else if (dEl) {
            dEl.parentNode.removeChild(dEl);
        }

        // 中部分类：每条停留 dwell 秒，之后空窗 gap 秒，再轮换到下一种
        var dwellMs = Math.max(1, cycleDwell) * 1000;
        var gapMs = Math.max(0, cycleGap) * 1000;
        var cycleMs = dwellMs + gapMs;
        var t = Date.now() - VFC_CYCLE_EPOCH;
        var phase = cycleMs > 0 ? t % cycleMs : 0;
        var ix = cycleMs > 0 ? Math.floor(t / cycleMs) % s.mids.length : 0;
        var showMid = s.mids.length <= 1 || phase < dwellMs;

        var mEl = z.querySelector(":scope > .vt-z-mids");
        if (s.mids.length) {
            if (!mEl) {
                mEl = document.createElement("span");
                mEl.className = "vt-z-mids";
                z.insertBefore(mEl, z.querySelector(":scope > .vt-z-clock"));
            }
            mEl.textContent = showMid ? (s.mids[ix] || "") : "";
            mEl.style.display = showMid ? "" : "none";
        } else if (mEl) {
            mEl.parentNode.removeChild(mEl);
        }

        // 分隔符：日期与中部之间、中部与时间之间各一个 ⭐；空窗时隐藏左侧分隔与中部，保留右侧分隔
        var sepL = z.querySelector(":scope > .vt-z-sep-l");
        var sepR = z.querySelector(":scope > .vt-z-sep-r");
        if (s.mids.length && showMid) {
            if (!sepL) {
                sepL = document.createElement("span");
                sepL.className = "vt-z-sep vt-z-sep-l";
                z.insertBefore(sepL, mEl);
            }
            sepL.textContent = "⭐"; sepL.style.display = "";
            if (!sepR) {
                sepR = document.createElement("span");
                sepR.className = "vt-z-sep vt-z-sep-r";
                z.insertBefore(sepR, z.querySelector(":scope > .vt-z-clock"));
            }
            sepR.textContent = "⭐"; sepR.style.display = "";
        } else if (s.mids.length && !showMid) {
            if (sepL) sepL.style.display = "none";
            if (!sepR) {
                sepR = document.createElement("span");
                sepR.className = "vt-z-sep vt-z-sep-r";
                z.insertBefore(sepR, z.querySelector(":scope > .vt-z-clock"));
            }
            sepR.textContent = "⭐"; sepR.style.display = "";
        } else {
            if (sepL) sepL.parentNode.removeChild(sepL);
            if (sepR) sepR.parentNode.removeChild(sepR);
        }

        // 时间（列尾）
        var cEl = z.querySelector(":scope > .vt-z-clock");
        if (!cEl) {
            cEl = document.createElement("span");
            cEl.className = "vt-z-clock";
            z.appendChild(cEl);
        }
        cEl.textContent = s.clock;
    }

    // 按时区流式横向填充容器（顶栏 / 底栏共用）；块依次后接，不折行
    function renderZoneBlocks(container, date) {
        var zones = getZones();
        while (container.childNodes.length > zones.length) container.removeChild(container.lastChild);
        zones.forEach(function (zone, i) {
            var z = container.childNodes[i];
            if (!z) {
                z = document.createElement("span");
                z.className = "vt-z";
                container.appendChild(z);
            }
            fillZoneBlock(z, zoneSegs(zone, date));
        });
    }

    function paintBottomBar(bar, date, fontHookTarget) {
        if (!bar) return;
        renderZoneBlocks(bar, date);
        if (bar.style.display !== "flex") bar.style.display = "flex";
        var al = bottomAlign();
        bar.style.justifyContent = al.justify;
        bar.style.textAlign = al.textAlign;
        // v1.0.3：底部条背景默认纯透明；v12.2.0.11.2：改为跟随「背景色 / 背景透明度」，默认 alpha=0 仍是纯透明
        const sig = [fontColor, bgColor, barOpacity, fontStyle, fontCustom, onlineFont ? 1 : 0,
            showStroke ? 1 : 0, strokeColor, fontSize_small, bottomFontSize,
            rainbowText ? 1 : 0, rainbowStyle].join("|");
        if (bar.__vtSig !== sig) {
            bar.__vtSig = sig;
            bar.__vtBaseFs = Math.max(1, Math.round(bottomFontSize > 0 ? bottomFontSize : Math.min(fontSize_small, IS_MOBILE ? 15 : 20)));
            bar.style.fontSize = bar.__vtBaseFs + "px";
            bar.style.fontFamily = fontStack(fontStyle);
            bar.style.color = fontColor;
            bar.style.opacity = barOpacity;
            bar.style.backgroundColor = bgColor;
            if (showStroke) {
                bar.style.textShadow = buildGlow(strokeColor);
            } else {
                bar.style.textShadow = "none";
            }
            applyRainbow(bar, rainbowText);
            if (document.fonts && document.fonts.ready && !bar.__vtFontHooked) {
                bar.__vtFontHooked = true;
                document.fonts.ready.then(function () {
                    if (fontHookTarget) fontHookTarget.__vtFontSig = "";
                }).catch(function () {});
            }
        }
        // v12.2.0.13.0：块树每秒重写 textContent，逐字 span 会被冲掉，所以彩虹波放到签名闸门之外重包
        applyRainbow(bar, rainbowText);
        // v12.2.0.2.5：块树布局下分类段内部走马灯兜底，不再按整串探针锁宽 / 缩字号
    }
    function updateBottomBar(date) {
        if (!document.documentElement && !document.body) return;
        // 关闭功能、隐藏时间条时不显示
        // 注意：不因设置窗口打开而隐藏，否则编辑时区时看不到实时效果
        const off = !bottomBarOn || hideTimeBar;
        const fs = !!isFullscreen();
        // v12.2.0.2.14：桌面端——标准全屏或站内伪全屏都隐藏贴底条
        // v12.2.0.6.1：手机端——仅真全屏隐藏贴底条；大视频/伪全屏仍贴底兜底
        const pfs = !!isPlayerFullscreen();
        const hidePageBottom = IS_MOBILE ? fs : pfs;
        if (off || hidePageBottom) {
            if (bottomBarEl) {
                bottomBarEl.setAttribute("data-vt-hide", "1");
                bottomBarEl.style.display = "none";
            }
        } else {
            const el = getBottomBarEl();
            if (el) {
                el.removeAttribute("data-vt-hide");
                pinBottomBarToViewport(el);
            }
            paintBottomBar(el, date, bottomBarEl);
        }
        // 1.0.2：全屏底栏贴屏幕底，挂到 fullscreenRoot（标准全屏或 YouTube ytp-fullscreen）
        if (off || !fs || zoneSplit) {
            if (fsBottomBarEl) {
                fsBottomBarEl.setAttribute("data-vt-hide", "1");
                fsBottomBarEl.style.display = "none";
            }
            return;
        }
        const host = fullscreenRoot();
        if (!host) {
            if (fsBottomBarEl) {
                fsBottomBarEl.setAttribute("data-vt-hide", "1");
                fsBottomBarEl.style.display = "none";
            }
            return;
        }
        var fsEl = getFsBottomBarEl(host);
        if (fsEl) {
            fsEl.removeAttribute("data-vt-hide");
            pinBottomBarToViewport(fsEl);
        }
        paintBottomBar(fsEl, date, fsBottomBarEl);
    }

    // 滚动/视口变化时重新钉底，保证始终贴屏幕底边、不随文档流走
    function rePinBottomBars() {
        try {
            if (bottomBarEl && bottomBarEl.getAttribute("data-vt-hide") !== "1") {
                if (bottomBarEl.parentNode !== document.documentElement && document.documentElement) {
                    try { document.documentElement.appendChild(bottomBarEl); } catch (e) {}
                }
                pinBottomBarToViewport(bottomBarEl);
            }
            if (fsBottomBarEl && fsBottomBarEl.getAttribute("data-vt-hide") !== "1") {
                pinBottomBarToViewport(fsBottomBarEl);
            }
        } catch (e) {}
    }
    window.addEventListener("scroll", rePinBottomBars, { passive: true, capture: true });
    window.addEventListener("resize", rePinBottomBars, { passive: true });
    document.addEventListener("scroll", rePinBottomBars, { passive: true, capture: true });
    try {
        if (window.visualViewport) {
            window.visualViewport.addEventListener("resize", rePinBottomBars, { passive: true });
            window.visualViewport.addEventListener("scroll", rePinBottomBars, { passive: true });
        }
    } catch (e) {}

    // 设置计时器
    var vtTick = null;
    function setTimer(){
        function tick(){
            if (!document.hidden) {
                var now = new Date();
                var text = formatClock(now);
                var anyVisible = false;
                var videoList = document.getElementsByTagName('video');
                for (var i = 0; i < videoList.length; i++) {
                    var video = videoList[i];
                    var timeBar = ensureTimer(video);
                    if (!timeBar) continue;
                    renderZoneBlocks(timeBar, now);
                    changeTag(video);
                    // v12.2.0.13.0：块树每秒重写 textContent 会把逐字 span 冲掉，排版之后无条件补一次
                    // （applyRainbow 幂等：文本、调色板没变就只查一次就返回，开销可忽略）
                    if (rainbowText) applyRainbow(timeBar, rainbowText);
                    if (timeBar.style.display !== "none") anyVisible = true;
                }
                updatePageClock(text, anyVisible);
                updateBottomBar(now);
                refreshWeather();
            }
            // 对齐到下一个整秒再跑：setInterval(1000) 会累积漂移，秒数会偶发跳一下
            vtTick = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
        }
        tick();
    }

    // 切回前台时立刻补一次，别停留在切走前的旧秒数
    document.addEventListener("visibilitychange", function () {
        if (document.hidden || vtTick === null) return;
        // 不打断原有定时器，只补一次立即刷新
        var text = formatClock(new Date());
        var videoList = document.getElementsByTagName('video');
        for (var i = 0; i < videoList.length; i++) {
            var video = videoList[i];
            if (!video.__vtTimer) continue;
            renderZoneBlocks(video.__vtTimer, new Date());
            changeTag(video);
            if (rainbowText) applyRainbow(video.__vtTimer, rainbowText);
        }
        updateBottomBar(new Date());
    });

    // 窗口尺寸/全屏状态变化时，重新计算位置和字号
    // ===== 全屏兼容：站点把 <video> 本身送进全屏时，改由它的播放器容器全屏 =====
    // 原生全屏只渲染 fullscreenElement 自身：<video> 不渲染子节点、兄弟节点也留在下层，
    // 于是挂在 body / documentElement 的剧名、时间条、字幕面板全部不可见（央视频等站点即如此）。
    const FS_REQUEST_API = ['requestFullscreen', 'webkitRequestFullscreen', 'webkitRequestFullScreen', 'mozRequestFullScreen', 'msRequestFullscreen'];
    const FS_NO_CHILD_TAGS = { VIDEO: 1, AUDIO: 1, CANVAS: 1, IMG: 1, IFRAME: 1, OBJECT: 1, EMBED: 1, INPUT: 1, BR: 1, HR: 1, SOURCE: 1, TRACK: 1, AREA: 1, COL: 1, META: 1, LINK: 1 };

    function fsHostFor(video) {
        let p = video && video.parentElement;
        let first = null;
        for (let i = 0; p && i < 5; i++) {
            if (p === document.body || p === document.documentElement) break;
            if (!FS_NO_CHILD_TAGS[p.tagName]) {
                if (!first) first = p;
                const mark = ((p.id || '') + ' ' + (typeof p.className === 'string' ? p.className : '')).toLowerCase();
                if (/player|video|txp_|h5player/.test(mark)) return p;
            }
            p = p.parentElement;
        }
        return first;
    }

    function bridgeVideoFullscreen() {
        FS_REQUEST_API.forEach(function (name) {
            let desc;
            try { desc = Object.getOwnPropertyDescriptor(Element.prototype, name); } catch (e) { return; }
            if (!desc || typeof desc.value !== 'function' || desc.value.__fsBridged) return;
            const orig = desc.value;
            function wrapped() {
                try {
                    if (this && this.tagName === 'VIDEO') {
                        const host = fsHostFor(this);
                        if (host && host !== this) return orig.apply(host, arguments);
                    }
                } catch (e) {}
                return orig.apply(this, arguments);
            }
            wrapped.__fsBridged = true;
            try { Object.defineProperty(Element.prototype, name, Object.assign({}, desc, { value: wrapped })); } catch (e) {}
        });
    }

    function refreshAll(){
        var videoList = document.getElementsByTagName('video');
        var now = new Date();
        for (var i = 0; i < videoList.length; i++) {
            var video = videoList[i];
            try {
                var tb = ensureTimer(video);
                if (tb) {
                    try { renderZoneBlocks(tb, now); } catch (e) {}
                    changeTag(video);
                }
            } catch (e) {}
        }
        try { updateBottomBar(now); } catch (e) {}
    }
    // 进入/退出全屏后连续多拍刷新，避免等整秒 tick 才出现（原先可拖到数秒～十来秒）
    function burstRefresh() {
        refreshAll();
        [30, 80, 160, 320, 600, 1200, 2400].forEach(function (d) {
            setTimeout(function () { try { refreshAll(); } catch (e) {} }, d);
        });
    }
    window.addEventListener("resize", burstRefresh);
    document.addEventListener("fullscreenchange", burstRefresh);
    document.addEventListener("webkitfullscreenchange", burstRefresh);
    document.addEventListener("mozfullscreenchange", burstRefresh);
    document.addEventListener("MSFullscreenChange", burstRefresh);
    // 伪全屏 class 变化（YouTube 等）
    try {
        var __vtFsObs = new MutationObserver(function () {
            try { burstRefresh(); } catch (e) {}
        });
        __vtFsObs.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["class", "style"] });
    } catch (e) {}
    try {
        document.addEventListener("webkitbeginfullscreen", burstRefresh, true);
        document.addEventListener("webkitendfullscreen", burstRefresh, true);
    } catch (e) {}

    bridgeVideoFullscreen();

    // 启动计时器
    setTimer();

    // 独立信息页开关为开启时，自动打开新标签页集中展示各时区信息
    if (showPreview) openPreviewPage();

    // 移动设置窗口
    // 拖动面板：Pointer Events 同时覆盖鼠标 / 触屏，配合 title 上的 touch-action:none，
    // 手机上拖标题栏不会带着页面一起滚；位置会被限制在可视区内，不会拖出屏幕找不回来
    // 外接键盘：/ 上移一屏、* 下移一屏（只在面板打开时；滚动容器就是面板自身）
    function bindPanelScrollKeys() {
        if (bindPanelScrollKeys._bound) return;
        bindPanelScrollKeys._bound = true;
        document.addEventListener("keydown", function (e) {
            if (e.ctrlKey || e.altKey || e.metaKey) return;
            var isUp = e.code === "NumpadDivide" || e.key === "/";
            var isDown = e.code === "NumpadMultiply" || e.key === "*";
            if (!isUp && !isDown) return;
            if (!settingBox || !settingBox.isConnected || settingBox.style.display === "none") return;
            var path = (typeof e.composedPath === "function") ? e.composedPath() : [e.target];
            for (var i = 0; i < path.length; i++) {
                var el = path[i];
                if (el && (el.isContentEditable || /^(input|textarea|select)$/i.test(el.tagName || ""))) return;
            }
            var step = Math.max(60, Math.round(settingBox.clientHeight * 0.6));
            settingBox.scrollTop += isDown ? step : -step;
            e.preventDefault();
        }, true);
    }

    function dragElement(elmnt) {
        var dragging = false, pointerId = null;
        var startX = 0, startY = 0, origLeft = 0, origTop = 0;
        var titleBar = elmnt.querySelector("#vts-title");
        var handle = titleBar || elmnt;
        // 防止子元素（关闭按钮）上的拖动被当成标题拖动
        if (titleBar) {
            Array.from(titleBar.children).forEach(function (child) {
                child.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
            });
        }

        handle.addEventListener("pointerdown", onDown);
        handle.addEventListener("pointermove", onMove);
        handle.addEventListener("pointerup", onUp);
        handle.addEventListener("pointercancel", onUp);

        function onDown(e) {
            if (e.target && e.target.id === "vts-close-btn") return;
            if (e.button !== undefined && e.button > 0) return;
            var rect = elmnt.getBoundingClientRect();
            // 先把 calc() 定位固化成 px，拖动时才有稳定的基准
            elmnt.style.left = rect.left + "px";
            elmnt.style.top = rect.top + "px";
            elmnt.style.right = "auto";
            origLeft = rect.left;
            origTop = rect.top;
            startX = e.clientX;
            startY = e.clientY;
            dragging = true;
            pointerId = e.pointerId;
            try { handle.setPointerCapture(e.pointerId); } catch (err) {}
            e.preventDefault();
        }

        function onMove(e) {
            if (!dragging || e.pointerId !== pointerId) return;
            e.preventDefault();
            var w = window.innerWidth, h = window.innerHeight;
            var pw = elmnt.offsetWidth, ph = elmnt.offsetHeight;
            // 至少留 60px 在屏内，避免拖丢
            var left = Math.min(Math.max(origLeft + (e.clientX - startX), 60 - pw), w - 60);
            var top = Math.min(Math.max(origTop + (e.clientY - startY), 0), Math.max(0, h - 40));
            elmnt.style.left = left + "px";
            elmnt.style.top = top + "px";
        }

        function onUp(e) {
            if (!dragging) return;
            dragging = false;
            try { handle.releasePointerCapture(pointerId); } catch (err) {}
            pointerId = null;
        }
    }

    function CreateStyleElement(id, cssText, isUpdate){
        var styleElement = document.getElementById(id);
        if (!styleElement) {
            // 创建一个新的 <style> 元素
            styleElement = document.createElement("style");
            styleElement.id = id;

            // 创建包含 CSS 规则的文本
            // var cssText = ".highlight { background-color: yellow; }"
            var cssTextNode = document.createTextNode(cssText);

            // 将文本添加到 <style> 元素中
            styleElement.appendChild(cssTextNode);

            // 将 <style> 元素添加到网页的 <head> 元素中
            document.head.appendChild(styleElement);
        } else {
            if (isUpdate) {
                styleElement.innerText = cssText;
            }
        }
    }

    function isColor(strColor) {
        const s = new Option().style;
        s.color = strColor;
        return s.color !== '';
    }
})();
//（注：内容由AI生成）
