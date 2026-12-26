// ==UserScript==
// @name         📱 视频字幕外挂调节（手机版）
// @name:zh-CN   📱 视频字幕外挂调节（手机版）
// @name:en      📱 Subtitle Adjuster (Mobile)
// @name:fr      📱 Réglage des sous-titres vidéo (version mobile)
// @namespace    local.edge-userscripts/video-subtitle-adjust
// @version      12.7.0.4.3
// @description  手机/平板触摸优化版：底部抽屉面板、大号控件。调节视频字幕字号/颜色/描边/背景/位置/透明度；自动排除弹幕、屏幕弹窗与菜单占位，仅识别真字幕层；仅在有效长视频页启用。
// @description:en  Mobile build: bottom-sheet panel with large touch targets; same subtitle size/color/outline/background/position/opacity controls; ignores danmaku and overlays.
// @description:fr  Version mobile/tablette : panneau en tiroir inférieur et grands contrôles ; mêmes réglages de taille, couleur, contour, fond, position et opacité des sous-titres ; ignore les danmaku et les superpositions.
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-25 12.7.0.4.3 修复 tv.cctv.com 点全屏瞬间退回：央视网（cctv/cntv）不再包装全屏 API
// @changelog   2026-12-25 12.7.0.4.2 修复央视网不启用：去掉 @exclude 对 *.cctv.com 的整站排除，改为只放行 tv / live / v / vdn / m / player 子站（图文子站按资讯站继续不启用，手动加白名单可强制开启）
// @changelog   2026-12-24 12.7.0.4.0 云存储新增「多套配置」：地址/用户名/口令可分 3 套保存，下拉一键切换（国内、境外各一套），切换后自动写回
// @changelog   2026-12-24 12.7.0.3.0 诊断修正：目录探测不通时不再判失败，改为写入/读回定论；失败提示区分网络错误与服务器原文
// @changelog   2026-12-24 12.7.0.2.0 云存储新增「诊断」：地址 → 目录 → 写入 → 读回 → 清理 五步自检，目录不存在自动补建；上传/恢复失败提示带上服务器返回原文
// @changelog   2026-12-24 12.7.0.1.18 备份区新增云存储（与多引擎脚本同一套 WebDAV 直传）：填一个支持 PUT/GET 的地址 + 用户名口令，即可「上传到云 / 从云恢复」全部配置；口令单独存本机键，不随白/黑名单一起导出

// @author       Jackson Smith
// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
// @license      MIT
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%20%3Cdefs%3E%20%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230c1222%22/%3E%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231a2338%22/%3E%20%3C/linearGradient%3E%20%3ClinearGradient%20id%3D%22ring%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2322d3ee%22/%3E%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23a78bfa%22/%3E%20%3C/linearGradient%3E%20%3ClinearGradient%20id%3D%22bar%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%220%22%3E%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2367e8f9%22/%3E%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23c4b5fd%22/%3E%20%3C/linearGradient%3E%20%3C/defs%3E%20%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22url%28%23bg%29%22/%3E%20%3Crect%20x%3D%223.5%22%20y%3D%223.5%22%20width%3D%2257%22%20height%3D%2257%22%20rx%3D%2212%22%20fill%3D%22none%22%20stroke%3D%22url%28%23ring%29%22%20stroke-width%3D%222.2%22/%3E%20%3C%21--%20subtitle%20bars%20--%3E%20%3Crect%20x%3D%2214%22%20y%3D%2216%22%20width%3D%2236%22%20height%3D%225%22%20rx%3D%222.5%22%20fill%3D%22url%28%23bar%29%22%20opacity%3D%220.95%22/%3E%20%3Crect%20x%3D%2218%22%20y%3D%2225%22%20width%3D%2228%22%20height%3D%224%22%20rx%3D%222%22%20fill%3D%22url%28%23bar%29%22%20opacity%3D%220.7%22/%3E%20%3C%21--%20big%20%E5%AD%97%20--%3E%20%3Ctext%20x%3D%2232%22%20y%3D%2250%22%20text-anchor%3D%22middle%22%20font-size%3D%2222%22%20font-weight%3D%22800%22%20fill%3D%22%23f8fafc%22%20font-family%3D%22system-ui%2Csans-serif%22%3E%E5%AD%97%3C/text%3E%20%3C/svg%3E
// @match        *://*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @connect      *
// @run-at       document-body
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-subtitle-adjust/video-subtitle-adjust-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-subtitle-adjust/video-subtitle-adjust-mobile.user.js
// 发布版：上面两条指向本仓库手机直链（raw），管理器可自动更新到新版本
// ---------- 搜索 / 门户（非视频） ----------
// @exclude      *://*.google.com/*
// @exclude      *://google.com/*
// @exclude      *://*.baidu.com/*
// @exclude      *://baidu.com/*
// @exclude      *://*.bing.com/*
// @exclude      *://*.sogou.com/*
// @exclude      *://*.so.com/*
// @exclude      *://*.yahoo.com/*
// @exclude      *://*.duckduckgo.com/*
// ---------- 登录 / 账号 ----------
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
// @exclude      *://*.facebook.com/*
// @exclude      *://facebook.com/*
// @exclude      *://*.fb.com/*
// @exclude      *://fb.com/*
// @exclude      *://*.instagram.com/*
// @exclude      *://instagram.com/*
// @exclude      *://*.threads.net/*
// @exclude      *://threads.net/*
// @exclude      *://*.twitter.com/*
// @exclude      *://twitter.com/*
// @exclude      *://x.com/*
// @exclude      *://*.x.com/*
// @exclude      *://*.linkedin.com/*
// @exclude      *://linkedin.com/*
// ---------- 短视频 / 信息流（不跑字幕调节） ----------
// @exclude      *://*.tiktok.com/*
// @exclude      *://tiktok.com/*
// @exclude      *://*.douyin.com/*
// @exclude      *://douyin.com/*
// @exclude      *://*.iesdouyin.com/*
// @exclude      *://*.reddit.com/*
// @exclude      *://reddit.com/*
// @exclude      *://*.redd.it/*
// @exclude      *://*.snapchat.com/*
// @exclude      *://snapchat.com/*
// @exclude      *://*.kwai.com/*
// @exclude      *://kwai.com/*
// @exclude      *://*.kuaishou.com/*
// @exclude      *://kuaishou.com/*
// @exclude      *://*.gifshow.com/*
// @exclude      *://*.xiaohongshu.com/*
// @exclude      *://xiaohongshu.com/*
// @exclude      *://*.xhslink.com/*
// @exclude      *://*.xiaohongshu.com/*
// @exclude      *://*.rednote.com/*
// @exclude      *://*.likee.video/*
// @exclude      *://likee.video/*
// @exclude      *://*.likeevideo.com/*
// @exclude      *://*.triller.co/*
// @exclude      *://*.pinterest.com/*
// @exclude      *://pinterest.com/*
// @exclude      *://*.pinimg.com/*
// @exclude      *://*.tumblr.com/*
// @exclude      *://tumblr.com/*
// @exclude      *://*.weishi.qq.com/*
// @exclude      *://weishi.qq.com/*
// @exclude      *://*.huoshan.com/*
// @exclude      *://*.huoshanzhibo.com/*
// @exclude      *://*.pipix.com/*
// @exclude      *://*.zuiyou.com/*
// @exclude      *://*.ixigua.com/*
// @exclude      *://ixigua.com/*
// @exclude      *://*.haokan.baidu.com/*
// @exclude      *://haokan.baidu.com/*
// @exclude      *://*.pearvideo.com/*
// @exclude      *://*.band.us/*
// @exclude      *://*.v.qq.com/short*
// ---------- 支付 / 网银 ----------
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
// ---------- 邮箱 / 办公 ----------
// @exclude      *://mail.google.com/*
// @exclude      *://*.gmail.com/*
// @exclude      *://*.outlook.com/*
// @exclude      *://outlook.live.com/*
// @exclude      *://*.mail.163.com/*
// @exclude      *://mail.qq.com/*
// @exclude      *://*.office.com/*
// @exclude      *://*.office365.com/*
// @exclude      *://*.sharepoint.com/*
// @exclude      *://docs.google.com/*
// @exclude      *://drive.google.com/*
// @exclude      *://*.notion.so/*
// @exclude      *://*.feishu.cn/*
// @exclude      *://*.larksuite.com/*
// @exclude      *://*.dingtalk.com/*
// ---------- 开发 / 文档 / 知识 ----------
// @exclude      *://*.github.com/*
// @exclude      *://github.com/*
// @exclude      *://*.gitlab.com/*
// @exclude      *://*.stackoverflow.com/*
// @exclude      *://*.stackexchange.com/*
// @exclude      *://*.wikipedia.org/*
// @exclude      *://*.wikihow.com/*
// @exclude      *://*.zhihu.com/*
// @exclude      *://zhihu.com/*
// @exclude      *://*.csdn.net/*
// @exclude      *://*.juejin.cn/*
// @exclude      *://*.jianshu.com/*
// @exclude      *://*.segmentfault.com/*
// @exclude      *://*.medium.com/*
// @exclude      *://*.quora.com/*
// ---------- 购物 / 电商 ----------
// @exclude      *://*.taobao.com/*
// @exclude      *://*.tmall.com/*
// @exclude      *://*.jd.com/*
// @exclude      *://*.jd.hk/*
// (amazon 不整域 exclude，Prime /gp/video 放行)
// (amazon 不整域 exclude，Prime /gp/video 放行)
// (amazon 不整域 exclude，Prime /gp/video 放行)
// (amazon 不整域 exclude，Prime /gp/video 放行)
// @exclude      *://*.ebay.com/*
// @exclude      *://*.ebay.cn/*
// @exclude      *://*.aliexpress.com/*
// @exclude      *://*.alibaba.com/*
// @exclude      *://*.1688.com/*
// @exclude      *://*.pinduoduo.com/*
// @exclude      *://*.yangkeduo.com/*
// @exclude      *://*.suning.com/*
// @exclude      *://*.douban.com/*
// @exclude      *://*.smzdm.com/*
// @exclude      *://*.dangdang.com/*
// @exclude      *://*.apple.com/shop*
// @exclude      *://*.apple.com.cn/shop*
// ---------- 新闻 / 门户 / 资讯 ----------
// @exclude      *://*.news.yahoo.com/*
// @exclude      *://*.cnn.com/*
// @exclude      *://*.bbc.com/*
// @exclude      *://*.bbc.co.uk/*
// @exclude      *://*.nytimes.com/*
// @exclude      *://*.reuters.com/*
// @exclude      *://*.bloomberg.com/*
// @exclude      *://*.theguardian.com/*
// @exclude      *://*.forbes.com/*
// @exclude      *://*.wsj.com/*
// @exclude      *://*.people.com.cn/*
// @exclude      *://*.xinhuanet.com/*
// @exclude      *://*.china.com/*
// @exclude      *://*.china.com.cn/*
// @exclude      *://*.sina.com.cn/*
// @exclude      *://*.sina.cn/*
// @exclude      *://news.qq.com/*
// @exclude      *://new.qq.com/*
// @exclude      *://sports.qq.com/*
// @exclude      *://ent.qq.com/*
// @exclude      *://tech.qq.com/*
// @exclude      *://finance.qq.com/*
// @exclude      *://auto.qq.com/*
// @exclude      *://house.qq.com/*
// @exclude      *://games.qq.com/*
// @exclude      *://edu.qq.com/*
// @exclude      *://t.qq.com/*
// 注意：这里不能再写 *://*.qq.com/* —— 腾讯视频在 v.qq.com，整域 exclude 会把视频页一起挡在脚本之外；
// 其余非视频子域由运行时 isBlockedHost 拦截，不会误注入
// @exclude      *://*.163.com/*
// @exclude      *://*.ifeng.com/*
// @exclude      *://*.thepaper.cn/*
// @exclude      *://*.jiemian.com/*
// @exclude      *://*.caixin.com/*
// @exclude      *://*.36kr.com/*
// @exclude      *://*.huxiu.com/*
// @exclude      *://news.google.com/*
// ---------- 社交 / 社区 / 即时通讯 ----------
// @exclude      *://*.weibo.com/*
// @exclude      *://weibo.com/*
// @exclude      *://*.weibo.cn/*
// @exclude      *://*.discord.com/*
// @exclude      *://*.discord.gg/*
// @exclude      *://*.slack.com/*
// @exclude      *://*.telegram.org/*
// @exclude      *://*.t.me/*
// @exclude      *://web.telegram.org/*
// @exclude      *://*.whatsapp.com/*
// @exclude      *://web.whatsapp.com/*
// @exclude      *://*.messenger.com/*
// @exclude      *://*.line.me/*
// @exclude      *://*.teams.microsoft.com/*
// @exclude      *://teams.microsoft.com/*
// @exclude      *://*.webex.com/*
// @exclude      *://*.zoom.us/*
// @exclude      *://*.meetup.com/*
// ---------- 地图 / 出行 / 本地 ----------
// @exclude      *://*.maps.google.com/*
// @exclude      *://maps.google.com/*
// @exclude      *://*.google.com/maps*
// @exclude      *://*.amap.com/*
// @exclude      *://*.gaode.com/*
// @exclude      *://*.map.baidu.com/*
// @exclude      *://map.baidu.com/*
// @exclude      *://*.mapbox.com/*
// @exclude      *://*.openstreetmap.org/*
// @exclude      *://*.ctrip.com/*
// @exclude      *://*.trip.com/*
// @exclude      *://*.qunar.com/*
// @exclude      *://*.ly.com/*
// @exclude      *://*.booking.com/*
// @exclude      *://*.airbnb.com/*
// @exclude      *://*.expedia.com/*
// ---------- 云盘 / 网盘 / 存储 ----------
// @exclude      *://*.dropbox.com/*
// @exclude      *://*.box.com/*
// @exclude      *://*.onedrive.live.com/*
// @exclude      *://onedrive.live.com/*
// @exclude      *://*.sharepoint.com/*
// @exclude      *://*.pan.baidu.com/*
// @exclude      *://pan.baidu.com/*
// @exclude      *://*.aliyundrive.com/*
// @exclude      *://*.alipan.com/*
// @exclude      *://*.jianguoyun.com/*
// @exclude      *://*.icloud.com/*
// ---------- AI / 工具站 ----------
// @exclude      *://*.openai.com/*
// @exclude      *://chatgpt.com/*
// @exclude      *://*.chatgpt.com/*
// @exclude      *://*.claude.ai/*
// @exclude      *://claude.ai/*
// @exclude      *://*.anthropic.com/*
// @exclude      *://*.gemini.google.com/*
// @exclude      *://gemini.google.com/*
// @exclude      *://*.bard.google.com/*
// @exclude      *://*.perplexity.ai/*
// @exclude      *://*.poe.com/*
// @exclude      *://*.character.ai/*
// @exclude      *://*.midjourney.com/*
// @exclude      *://*.notion.ai/*
// @exclude      *://*.canva.com/*
// @exclude      *://*.figma.com/*
// @exclude      *://*.adobe.com/*
// @exclude      *://*.microsoft.com/*
// @exclude      *://*.office.com/*
// ---------- 应用商店 / 系统 ----------
// @exclude      *://*.apps.apple.com/*
// @exclude      *://apps.apple.com/*
// @exclude      *://*.play.google.com/*
// @exclude      *://play.google.com/*
// @exclude      *://*.microsoft.com/store*
// @exclude      *://*.appstore.com/*
// ---------- 政府 / 教育登录 ----------
// @exclude      *://*.gov.cn/*
// @exclude      *://*.gov/*
// @exclude      *://*.edu.cn/login*
// ---------- 通用敏感路径 ----------
// @exclude      *://*/login*
// @exclude      *://*/signin*
// @exclude      *://*/signup*
// @exclude      *://*/passport*
// @exclude      *://*/oauth*
// @exclude      *://*/account/login*
// @exclude      *://*/reset*password*
// @exclude      *://*/2fa*
// @exclude      *://*/mfa*
// @exclude      *://*/captcha*
// @exclude      *://*/pay/*
// @exclude      *://*/payment*
// @exclude      *://*/checkout*
// @exclude      *://*/cashier*
// @exclude      *://*/wallet*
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

var MP = __mkMPanel('vsadj', '字幕调节面板');

/*
 * ========== 改动记录 ==========
 * v1.3.32  加强非视频站排除：扩充电商/新闻/社交IM/地图/网盘/AI/知识社区 @exclude；
 *         运行时 isBlockedHost 黑名单 + 长视频站白名单；hasVideo 要求有效尺寸，忽略装饰小视频
 * v1.0.0  初版：字号/颜色/描边/背景/垂直位置/透明度；面板+快捷键；覆盖 video::cue 与常见字幕 DOM
 * v1.1.0  主流站实测修复：B站 bpx/bili-subtitle-x、YouTube caption-window 行内样式、爱奇艺 iqp-subtitle、
 *         优酷 subtitle-container、腾讯/西瓜/通用播放器；去掉易误伤按钮的宽泛选择器；全屏/SPA 定时回刷
 * v1.2.0  新增「仅全屏时启用」：开启后只在网页全屏/原生全屏时应用字幕样式
 * v1.3.0  收紧权限：扩大 @exclude（搜索/社交/邮箱/网银/办公/登录），运行时无 video 不注入，登录路径短路
 * v1.3.1  修复爱奇艺字幕不显示：文本样式与几何定位分离，不再对整棵 iqp-subtitle 子树统一设 bottom/opacity
 *         （父子层偏移叠加、逐行透明度被强制为 1 导致多行重叠互相遮挡）；改为只对最外层字幕层按 px 精确施加，
 *         并排除控制栏按钮/字幕菜单/设置面板等 UI；全屏时面板与悬浮按钮移入全屏容器，避免原生全屏下不显示
 * v1.3.2  面板顶部新增开启状态徽标（开/关 + 仅全屏提示，随勾选框与 Alt+V 实时刷新）；
 *         悬浮入口改到右上角（距顶 20px）并换成橙→粉→紫渐变图标；面板改为贴右上角展开；字号上限 48 → 70
 * v1.3.3  字号上限 70 → 100（面板滑块与样式生成两处同步夹紧），以用户粘贴的 1.3.2 全文为基准合入，未删改其它逻辑
 * v1.3.4  悬浮图标再下移 20px（top 20 → 40），面板跟随移到 92px；后加的状态显示并入原有「启用样式覆盖」设置行，
 *         作为行内状态 pill，不再单独占一条，其它设置项顺序不变
 * v1.3.5  新增「本地外挂字幕」：面板里选本地 .srt/.vtt/.ass/.ssa 即叠加显示，样式与站点字幕同一口径
 *         （字号/颜色/描边/背景/位置/透明度全部复用），自动识别 UTF-8 与 GBK；可一键清除，切集/全屏跟随
 * v1.3.6  面板新增「在线字幕」：按页面标题识别当前剧名/集数，一键打开字幕库·SubHD·OpenSubtitles 搜索页；
 *         支持粘贴字幕直链（.srt/.vtt/.ass，或 .zip/.gz 自动解包）跨站拉取并直接挂载，需 GM_xmlhttpRequest
 * v1.3.7  接入 OpenSubtitles 官方 API：面板内填 API Key（只存本机，不写进脚本），搜索后列出可选字幕条目，
 *         点「下载」直接拉取挂载；请求固定带自定义 User-Agent（缺 UA 会被 Kong 拦成 403 blocked）
 * v1.3.8  新增「字幕放进底部黑条」：按 videoWidth/videoHeight 与实际显示框算出画面下方的黑边高度，
 *         有黑边时把爱奇艺原生字幕层与外挂字幕（本地/在线）压进黑条里居中显示，不再盖住影片画面；
 *         无黑边（或 object-fit: cover）时维持原「距底部 %」定位，面板可随时开关
 * v1.3.9  实测后修复（本机版）：
 *         [P1] 修复「启用样式覆盖」时本地/在线外挂字幕层 CSS 整块没输出——字幕此前会掉到页面底部变成
 *              普通文字、字号/描边/位置全部不跟随；现在三种分支都会带上 #vsa-local-sub 样式
 *         [性能] 样式内容不变时不再重写 <style>；MutationObserver 增加 250ms 最小间隔（弹幕页不再每帧重建 CSS）
 *         [体验] 面板关键词优先用当前页面标题识别，不再被上一部剧的关键词顶掉；「恢复默认」不再重复堆积面板样式；
 *               悬浮按钮支持拖动并记住位置，面板自动贴到按钮下方；OpenSubtitles 列表客户端截断为 12 条；Key 输入框改密码型
 *         [兼容] 全屏判定增加「贴边」校验，避免小窗口播放器比视口还大时被误判成已全屏；多 video 页面优先取正在播放/面积最大的
 * v1.3.10 新增「去黑边·裁切铺满」：2.35:1 电影在 16:9 播放器里上下留黑时，勾选后把 video 改成 object-fit: cover，
 *         画面填满播放器（代价是左右两侧被裁掉）；关闭开关或离开全屏立即还原原来的 object-fit。
 *         同时把「字幕放进底部黑条」扩展到站点字幕层与原生 ::cue：黑边存在时按 px 底距放到黑条中心，
 *         字号放不进黑条时贴黑条下沿，不再退回画面中部
 * v1.3.16 去黑边扩展为上下/左右黑边都生效：4:3 等内容会裁切铺满全屏，竖屏保持原样；
 *         无黑边不裁切，切到无黑边片源自动还原
 * v1.3.15 去黑边仅在检测到上下黑边时裁切：cover/fill/none 或只有左右黑边的页面保持原样，
 *         无黑边时勾选会提示「去黑边不生效」，裁切中切到无黑边视频也会自动还原
 * v1.3.11 「启用样式覆盖」这行加显式状态文字：开启显示「（开）」、关闭显示「（关）」，
 *         勾选框、Alt+V 快捷键、恢复默认都会同步刷新（旁边原有的状态 pill 保留）
 * v1.3.17 YouTube 实测强化：
 *         [选择器] 补充 .ytp-caption-window / .caption-window span，容器强制居中（left:50% + translateX）
 *         [行内样式] 轮询从「只删 font-size」升级为对 segment 强制写回字号/字重/颜色/描边/背景/透明度/行高
 *                   （YouTube 会持续重写 inline，纯 CSS !important 在部分场景会输）
 *         [间隔] 纠正间隔 1500ms → 1200ms，响应更快且仍轻量
 * v1.3.18 去上下黑边重点优化：
 *         [检测] naturalBar → analyzeBars：精确区分 letterbox（上下）/ pillarbox（左右），按源比例与容器比例计算
 *         [应用] cover 后强制 object-position:center，并在 video 未铺满时补 width/height:100%；已生效时仍反复写回防站点覆盖
 *         [还原] 完整恢复 object-fit / object-position / 我们加过的宽高
 *         [体验] 面板文案与 toast 区分「已去除上下黑边」与「已去除左右黑边」
 * v1.3.19 B站实测适配：
 *         [定位] 新版真正控制 bottom 的是 .bpx-player-subtitle-panel-position，已补全并覆盖 data-screen=web/full
 *         [文字] 强制样式覆盖 panel-text / bili-subtitle-x，与 YouTube 同级轮询写回
 *         [防回弹] 轮询同步写回定位层 bottom，避免站点 inline 把字幕顶回原位
 * v1.3.20 面板新增「页面悬浮」设置：
 *         [显示] 可开关页面悬浮按钮（关闭后仍可用菜单打开面板）
 *         [锁定] 可锁定悬浮按钮位置，锁定后不可拖动；解锁后恢复拖动并记住位置
 * v1.3.21 面板「页面悬浮」新增「隐藏页面设置悬浮按钮」：勾选即隐藏页面悬浮入口，快捷键 / 管理器菜单仍可打开面板；
 *         手机版抽屉开合不再把已隐藏的悬浮按钮强制显示回来
 * v1.3.22  适配 Tubi / OnDemandChina / 酷播(kubb.tv) 等非主流站，并加强通用字幕选择器：
 *         [Tubi] #captionsComponent 及常见 caption 容器
 *         [通用] .caption / [class*="subtitle-text"] / jwplayer / mediaelement 等常见节点
 *         [站点] isKnownPlayerPage 增加 tubitv.com、ondemandchina.com、kubb.tv / m.kubb.tv
 * v1.3.23  去黑边强化（四周）：
 *         [检测] 内圈 object-fit 黑边 + 外圈相对播放器宿主空隙一并识别；阈值 6→4px
 *         [应用] 强制 width/height/min-* 100%、宿主 overflow:hidden；object-fit 被压时 transform:scale 兜底
 *         [还原] 完整恢复 transform / min-width / min-height / 宿主 overflow
 * v1.3.37 新增「字幕类型判断」：
 *         [判断] 软字幕 = 可分离的字幕数据（原生 textTrack / 站点 DOM 字幕层 / 本脚本外挂）；
 *                硬字幕 = 烧进画面的文字。结构层命中即判软字幕，否则用画面底部采样辅助判断
 *                （跨域/DRM 视频画布读不到时给出倾向性结论，并注明依据）
 *         [显示] 面板顶部常驻状态 pill + 依据说明，可点「重判」重新检测；可选在画面左上角标显示
 * ==============================
 */

(function () {
    'use strict';

    // 帧内运行：数字潮 szctv、华人直播这类站点播放器在 iframe 里，字幕只在帧内才够得着
    // 白名单键与缓存提前声明：帧判定(IN_FRAME)阶段就会用到 hostInCustomList，晚声明会踩 TDZ 直接 return
    const CFG_KEY_EARLY = 'video_subtitle_adjust_cfg_v1';
    let __vsaWlCache = null;

    var __vsaInFrame = false;
    try { __vsaInFrame = window.top !== window.self; } catch (e) { __vsaInFrame = true; }
    var IN_FRAME = __vsaInFrame;
    if (IN_FRAME) {
        try {
            var __fh = String(location.hostname || '').toLowerCase();
            var __fp = String(location.pathname || '');
            var __adapted = /(^|\.)(youtube\.com|youtu\.be|bilibili\.com|bilibili\.tv|b23\.tv|iqiyi\.com|iq\.com|youku\.com|youku\.tv|v\.qq\.com|wetv\.vip|wetv\.com|m\.wetv\.vip|mgtv\.com|ixigua\.com|pptv\.com|tubitv\.com|ondemandchina\.com|kubb\.tv|iyf\.tv|aiyifan\.tv|yfsp\.tv|yifan\.tv|netflix\.com|disneyplus\.com|primevideo\.com|twitch\.tv|huaren\.live|szctv\.net|szctv\.com|duboku\.tv|duboku\.online|duboku\.info|duboku\.net|duboku\.io|dnvod\.org|7xi\.tv|pangzisp\.hi\.cn|chinachuo\.com|laodifang\.tv|tv\.apple\.com|pluto\.tv|tubitv\.com|tubi\.tv|therokuchannel\.roku\.com|primevideo\.com)$/i.test(__fh);
            var __playerFrame = /(^|\.)(huaren\.live|szctv\.net|szctv\.com|duboku\.tv|duboku\.online|duboku\.info|duboku\.net|duboku\.io|dnvod\.org|7xi\.tv|pangzisp\.hi\.cn|chinachuo\.com|laodifang\.tv|tv\.apple\.com|pluto\.tv|tubitv\.com|tubi\.tv|therokuchannel\.roku\.com|primevideo\.com)$/i.test(__fh) &&
                (/\/Player\//i.test(__fp) || /player/i.test(__fp) || /\/play/i.test(__fp));
            var __playerPath = /\/Player\//i.test(__fp) || /\/player\//i.test(__fp) || /play\./i.test(__fp);
            // 已适配大站的广告/嵌套 iframe 不跑；但本帧自带播放器表面或在父页铺得够大（跨域解析帧）仍放行
            var __looksPlayer = (typeof vsaLooksLikePlayerFrame === 'function') && vsaLooksLikePlayerFrame();
            if (hostInCustomList(__fh)) { /* 自定义白名单站：帧内也允许 */ }
            else if (__adapted && !__playerFrame && !__looksPlayer) return;
            if (!__playerFrame && !__playerPath && !__looksPlayer) {
                // 非播放器路径先放行，后面 hasVideo() 会再挡一次（避免广告/统计帧空转）
            }
        } catch (e) { return; }
    }

    // 自定义白名单（面板里可增删）：命中就强制当作视频站启用，子域自动包含
    function normalizeHostEntry(v) {
        return String(v || '').trim().toLowerCase()
            .replace(/^[a-z]+:\/\//, '')
            .replace(/^www\./, '')
            .replace(/[\/?#].*$/, '')
            .replace(/^\*\./, '');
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
    // 内置视频站白名单（统一版 2026-12-25）：强制当作视频站启用（含子域），与剧集 / HTML5 播放器 / 设置守护
    // 三套脚本的内置清单内容一致，含各站的分支域名（短链、移动版、海外版、镜像站）。面板里只读显示。
    const BUILTIN_WL_HOSTS = [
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
    function hostInBuiltinList(host) {
        const h = normalizeHostEntry(host);
        if (!h) return false;
        for (let i = 0; i < BUILTIN_WL_HOSTS.length; i++) {
            const e = BUILTIN_WL_HOSTS[i];
            if (h === e || h.endsWith('.' + e)) return true;
        }
        return false;
    }

    function vsaWlInvalidate() { __vsaWlCache = null; }
    function customHostsRaw() {
        if (__vsaWlCache) return __vsaWlCache;
        try {
            let raw = null;
            try { if (typeof GM_getValue === 'function') raw = GM_getValue(CFG_KEY_EARLY, null); } catch (e) { /* ignore */ }
            if (!raw) { try { raw = localStorage.getItem(CFG_KEY_EARLY); } catch (e) { /* ignore */ } }
            const obj = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : null;
            const arr = obj && Array.isArray(obj.customHosts) ? obj.customHosts : [];
            __vsaWlCache = arr.map(normalizeHostEntry).filter(Boolean);
            return __vsaWlCache;
        } catch (e) { return []; }
    }
    function hostInCustomList(host) {
        const h = normalizeHostEntry(host);
        if (!h) return false;
        if (hostInBuiltinList(h)) return true;
        const list = customHostsRaw();
        for (let i = 0; i < list.length; i++) {
            const e = list[i];
            if (h === e || h.endsWith('.' + e)) return true;
        }
        return false;
    }
    function addHostToCustomList(host) {
        const h = normalizeHostEntry(host);
        if (!h) return false;
        let obj = {};
        try {
            let raw = null;
            try { if (typeof GM_getValue === 'function') raw = GM_getValue(CFG_KEY_EARLY, null); } catch (e) { /* ignore */ }
            if (!raw) { try { raw = localStorage.getItem(CFG_KEY_EARLY); } catch (e) { /* ignore */ } }
            obj = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : {};
            if (!obj || typeof obj !== 'object') obj = {};
        } catch (e) { obj = {}; }
        const arr = Array.isArray(obj.customHosts) ? obj.customHosts.map(normalizeHostEntry).filter(Boolean) : [];
        if (arr.indexOf(h) < 0) arr.push(h);
        obj.customHosts = arr;
        const data = JSON.stringify(obj);
        try { if (typeof GM_setValue === 'function') GM_setValue(CFG_KEY_EARLY, data); } catch (e) { /* ignore */ }
        try { localStorage.setItem(CFG_KEY_EARLY, data); } catch (e) { /* ignore */ }
        try { vsaWlInvalidate(); } catch (e) { /* ignore */ }
        return true;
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
};    // 从面板配置里摘掉一个域名（白名单移除共用）
    function vsaWlRemove(h) {
        try {
            let raw = null;
            try { if (typeof GM_getValue === 'function') raw = GM_getValue(CFG_KEY_EARLY, null); } catch (e) {}
            if (!raw) { try { raw = localStorage.getItem(CFG_KEY_EARLY); } catch (e) {} }
            const obj = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : {};
            if (!obj || typeof obj !== 'object') return;
            obj.customHosts = (Array.isArray(obj.customHosts) ? obj.customHosts : []).map(normalizeHostEntry).filter(Boolean).filter((x) => x !== h);
            const data = JSON.stringify(obj);
            try { if (typeof GM_setValue === 'function') GM_setValue(CFG_KEY_EARLY, data); } catch (e) {}
            try { localStorage.setItem(CFG_KEY_EARLY, data); } catch (e) {}
            vsaWlInvalidate();
        } catch (e) {}
    }
    __gtListMenus(hostInCustomList, addHostToCustomList, vsaWlRemove);

    // 非视频站 / 敏感路径：运行时再挡一层（@exclude 漏网或 SPA 动态路由）
    function isSensitivePath() {
        const p = (location.pathname + location.search).toLowerCase();
        return /\/(login|signin|signup|register|passport|oauth|authorize|checkout|payment|pay\b|cashier|wallet|2fa|mfa|captcha|reset[-_]?password|cart\b|shoppingcart)/.test(p);
    }
    /** 主机级黑名单：新闻/电商/社交/办公/AI 等，即使页面里有小 video 也不启动 */
    function isBlockedHost() {
        try {
            const __h = String(location.hostname || '').toLowerCase();
            const __p = String(location.pathname || '');
            if (/(^|\.)(duboku\.tv|duboku\.online|duboku\.info|duboku\.net|duboku\.io|dnvod\.org|7xi\.tv|pangzisp\.hi\.cn|chinachuo\.com|laodifang\.tv|tv\.apple\.com|pluto\.tv|tubitv\.com|tubi\.tv|therokuchannel\.roku\.com|primevideo\.com)$/.test(__h)) return false;
            if (/(^|\.)amazon\./.test(__h) && /\/gp\/video|\/video\/detail|\/tv\/|\/movie\//i.test(__p)) return false;
        } catch (e) {}
        const h = (location.hostname || '').toLowerCase();
        if (!h) return true;
        if (__gtHostInBl(h)) return true;   // 黑名单站点：整页不启用
        // 央视网：只放行视频/直播子站（tv / live / v / vdn / m / player），图文子站（news、sports 等）仍按资讯站不启用
        if (/(^|\.)cctv\.com$/.test(h) && !/^(tv|live|v|vdn|m|player)\.cctv\.com$/.test(h)) {
            const userHosts = customHostsRaw();
            let userOk = false;
            for (let i = 0; i < userHosts.length; i++) {
                if (h === userHosts[i] || h.endsWith('.' + userHosts[i])) { userOk = true; break; }
            }
            if (!userOk) return true;
        }
        if (hostInCustomList(h)) return false;   // 面板里加过的视频站直接放行
        // 明显视频站白名单：命中则不拦（避免误伤子域）
        if (/(^|\.)(youtube\.com|youtu\.be|bilibili\.com|bilibili\.tv|b23\.tv|iqiyi\.com|iq\.com|youku\.com|youku\.tv|mgtv\.com|sohu\.com|v\.qq\.com|wetv\.vip|wetv\.com|m\.wetv\.vip|pptv\.com|tubitv\.com|ondemandchina\.com|kubb\.tv|iyf\.tv|aiyifan\.tv|yfsp\.tv|yifan\.tv|huaren\.live|szctv\.net|szctv\.com|duboku\.tv|duboku\.online|duboku\.info|duboku\.net|duboku\.io|dnvod\.org|7xi\.tv|pangzisp\.hi\.cn|chinachuo\.com|laodifang\.tv|tv\.apple\.com|pluto\.tv|tubitv\.com|tubi\.tv|therokuchannel\.roku\.com|primevideo\.com|netflix\.com|disneyplus\.com|primevideo\.com|twitch\.tv|hulu\.com|max\.com|hbomax\.com|vimeo\.com|dailymotion\.com)$/.test(h)) {
            return false;
        }
        return (
            /(^|\.)(google\.|baidu\.|bing\.|sogou\.|so\.com|duckduckgo\.|yahoo\.)/.test(h) ||
            /(^|\.)(facebook\.|fb\.com|instagram\.|threads\.net|twitter\.|x\.com|linkedin\.|tiktok\.|douyin\.|kuaishou\.|kwai\.|reddit\.|snapchat\.|pinterest\.|tumblr\.|weibo\.|xiaohongshu\.|xhslink\.|likee\.)/.test(h) ||
            /(^|\.)(taobao\.|tmall\.|jd\.com|jd\.hk|amazon\.|ebay\.|aliexpress\.|alibaba\.|1688\.|pinduoduo\.|yangkeduo\.|suning\.|smzdm\.)/.test(h) ||
            /(^|\.)(github\.|gitlab\.|stackoverflow\.|stackexchange\.|wikipedia\.|zhihu\.|csdn\.net|juejin\.|jianshu\.|segmentfault\.|medium\.|quora\.)/.test(h) ||
            /(^|\.)(sina\.com|sina\.cn|163\.com|ifeng\.com|thepaper\.cn|jiemian\.|caixin\.|36kr\.|huxiu\.|people\.com\.cn|xinhuanet\.|cctv\.com)/.test(h) ||
            /(^|\.)(qq\.com)$/.test(h) || // 腾讯主域资讯/社交；视频在 v.qq.com 已白名单
            /(^|\.)(discord\.|slack\.|telegram\.|whatsapp\.|messenger\.|zoom\.us|webex\.|teams\.microsoft\.)/.test(h) ||
            /(^|\.)(amap\.|gaode\.|map\.baidu|mapbox\.|openstreetmap\.|ctrip\.|trip\.com|qunar\.|booking\.|airbnb\.)/.test(h) ||
            /(^|\.)(dropbox\.|box\.com|onedrive\.|pan\.baidu|aliyundrive\.|alipan\.|jianguoyun\.|icloud\.)/.test(h) ||
            /(^|\.)(openai\.|chatgpt\.|claude\.ai|anthropic\.|perplexity\.|poe\.com|character\.ai|gemini\.google|canva\.|figma\.|adobe\.)/.test(h) ||
            /(^|\.)(alipay\.|paypal\.|stripe\.|unionpay\.|tenpay\.)/.test(h) ||
            /(^|\.)(office\.com|office365\.|sharepoint\.|notion\.so|feishu\.|larksuite\.|dingtalk\.)/.test(h) ||
            /(^|\.)(gov\.cn|gov$)/.test(h)
        );
    }
    if (isSensitivePath()) return;
    if (isBlockedHost()) {
        // 整页不挂 UI；加白名单/黑名单走常驻的「名单：…」菜单
        return;
    }

    const STORAGE_KEY = 'video_subtitle_adjust_cfg_v1';
    const STYLE_ID = 'vsa-subtitle-style';
    const PANEL_ID = 'vsa-settings-panel';
    const FAB_ID = 'vsa-fab';

    // 手机版：触摸优先。UA 之外，窄屏（<=820px）也按手机布局，方便平板/窄窗
    const IS_MOBILE = /Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent) ||
        (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
        (window.innerWidth <= 820 && window.innerHeight <= 1000);
    const FAB_SIZE = IS_MOBILE ? 56 : 46;

    const DEFAULTS = {
        schema: 3,             // 配置结构版本：老配置（无此字段或更小）用于迁移判断
        enabled: true,
        fontSize: 22,
        adaptiveFontSize: true, // 字号随视口缩放：小屏按 min(1, 视宽/1200, 视高/720) 收缩，大屏不放大
        fontSizeWindow: 0,     // px：非全屏（页面模式）专用字号；0 = 跟随上面的 fontSize
        fontWeight: 600,
        color: '#ffffff',
        strokeColor: '#000000',
        strokeWidth: 1.5,      // px 描边强度（text-shadow 层数）
        bgColor: '#000000',
        bgOpacity: 0.45,
        bottom: 12,            // % 距底部
        bottomOffset: 0,       // px：位置微调，正值 = 继续下移（最多 150，可越过播放条），负值 = 上移（最多 30）
        iqBelowBar: 'auto',    // 字幕搬到进度条下方（独立覆盖层）：'auto' = 按站点档案默认（爱奇艺默认开，其余默认关）；true/false = 用户显式指定
        customHosts: ["duboku.tv","duboku.online","duboku.info","dnvod.org","7xi.tv","pangzisp.hi.cn","chinachuo.com","laodifang.tv","primevideo.com","tv.apple.com","pluto.tv","tubitv.com","therokuchannel.roku.com"], // 默认视频站白名单（可面板增删；子域自动包含）
        perSite: false,        // 按站单独配置：外观设置只记到当前站点，未配置站点沿用全局
        letterbox: true,       // 有底部黑边时把字幕压进黑条里（无黑边仍按 bottom%）
        cropBars: false,       // 去四周黑边：letterbox 裁左右、pillarbox 裁上下，外圈空隙一并压掉
        cnOnly: false,           // 只保留中文字幕：多语言同时显示时藏掉非中文行
        exportMirror: false,     // 镜像字幕 → 本地字幕：勾选后随播放记录当前这句，可导出 .srt
        opacity: 1,
        letterSpacing: 0,
        lineHeight: 1.35,
        maxWidth: 90,          // %
        fullscreenOnly: false, // 仅全屏时应用字幕样式
        fabVisible: true,      // 是否显示页面悬浮入口按钮
        fabLocked: false,      // 锁定悬浮按钮位置，锁定后不可拖动
        hotkeyPanel: 'Alt+C',
        hotkeyToggle: 'Alt+V',
        subQuery: '',          // 上次搜索用的剧名；面板优先用当前页面标题识别
        searchSite: 'subhd',   // zimuku / subhd / a4k / assrt / subtitlecat / opensubtitles / osorg（字幕库现挂验证码墙，默认改 SubHD）
        autoSearch: true,      // 打开面板时自动搜索在线字幕；同剧同站只搜一次
        osApiKey: '',          // OpenSubtitles API Key：只存本机（GM/本地存储），不写进脚本
        fabPos: null,          // 悬浮按钮拖动后的位置 { left, top }；null 用默认右上角
        subStatePos: null,     // 外挂状态角标位置 { left, top }；null 用默认右下角
        subStateLocked: false, // 锁定外挂状态角标位置，锁定后不可拖动
        subStateVisible: true, // 是否显示外挂状态角标（仅全屏）；false=隐藏
        rangeLocks: {},        // 滑块锁定 { fontSize:true, maxWidth:true, ... }，防误触
    };

    const SITE_STORAGE_KEY = 'video_subtitle_adjust_site_v1';
    const SITE_KEYS = ['fontSize', 'adaptiveFontSize', 'fontSizeWindow', 'fontWeight', 'color', 'strokeColor', 'strokeWidth', 'bgColor', 'bgOpacity', 'bottom', 'bottomOffset', 'iqBelowBar', 'letterbox', 'cropBars', 'opacity', 'letterSpacing', 'lineHeight', 'maxWidth', 'fullscreenOnly'];
    let siteOverrides = {};
    let globalConfig = null;

    const DEFAULT_VIDEO_HOSTS_WL = ["duboku.tv","duboku.online","duboku.info","dnvod.org","7xi.tv","pangzisp.hi.cn","chinachuo.com","laodifang.tv","primevideo.com","tv.apple.com","pluto.tv","tubitv.com","therokuchannel.roku.com"];
    function ensureDefaultHosts() {
        try {
            if (!Array.isArray(config.customHosts)) config.customHosts = [];
            let ch = false;
            DEFAULT_VIDEO_HOSTS_WL.forEach((h) => {
                const n = typeof normalizeHostEntry === 'function' ? normalizeHostEntry(h) : String(h || '').toLowerCase();
                if (n && config.customHosts.indexOf(n) < 0) { config.customHosts.push(n); ch = true; }
            });
            if (ch && typeof saveConfig === 'function') try { saveConfig(); } catch (e) {}
        } catch (e) {}
    }
    let config = loadConfig();
    ensureDefaultHosts();

    let panelEl = null;
    let fabEl = null;
    let styleEl = null;
    let styleCss = '';
    let cropState = null; // { video, prevFit, prevPos, prevW, prevH }：去黑边时改过的视频与原始样式，用来还原
    let panelStyleEl = null;
    let observed = false;

    function siteKey() {
        try { return String(location.hostname || '').toLowerCase().replace(/^www\./, ''); } catch (e) { return ''; }
    }

    function readSiteOverrides() {
        try {
            const raw = (typeof GM_getValue === 'function' ? GM_getValue(SITE_STORAGE_KEY, null) : null)
                || localStorage.getItem(SITE_STORAGE_KEY);
            if (!raw) return {};
            const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
            return (parsed && typeof parsed === 'object') ? parsed : {};
        } catch (e) {
            return {};
        }
    }

    function writeSiteOverrides(data) {
        const s = JSON.stringify(data || {});
        try { if (typeof GM_setValue === 'function') GM_setValue(SITE_STORAGE_KEY, s); } catch (e) { /* ignore */ }
        try { localStorage.setItem(SITE_STORAGE_KEY, s); } catch (e) { /* ignore */ }
    }

    function loadConfig() {
        let base = Object.assign({}, DEFAULTS);
        try {
            const raw = (typeof GM_getValue === 'function' ? GM_getValue(STORAGE_KEY, null) : null)
                || localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
                base = Object.assign({}, DEFAULTS, parsed || {});
                // 位置微调换过方向：schema < 3 时负值是「下移」，从 3 起正值才是「下移」。
                // 迁移时取反，保留老配置的视觉效果
                if (parsed && (parsed.schema === undefined || Number(parsed.schema) < 3) && typeof parsed.bottomOffset === 'number') {
                    base.bottomOffset = -parsed.bottomOffset;
                }
            }
        } catch (e) { /* ignore */ }
        globalConfig = Object.assign({}, base);
        siteOverrides = readSiteOverrides();
        const merged = Object.assign({}, base);
        if (merged.perSite) {
            const ov = siteOverrides[siteKey()];
            if (ov && typeof ov === 'object') {
                SITE_KEYS.forEach((k) => { if (k in ov) merged[k] = ov[k]; });
            }
        }
        return merged;
    }

    function saveConfig() {
        if (!globalConfig) globalConfig = Object.assign({}, DEFAULTS);
        if (config.perSite) {
            const key = siteKey();
            const ov = Object.assign({}, siteOverrides[key] || {});
            SITE_KEYS.forEach((k) => { ov[k] = config[k]; });
            siteOverrides[key] = ov;
            writeSiteOverrides(siteOverrides);
            Object.keys(config).forEach((k) => { if (SITE_KEYS.indexOf(k) === -1) globalConfig[k] = config[k]; });
        } else {
            globalConfig = Object.assign({}, config);
        }
        const data = JSON.stringify(globalConfig);
        try {
            if (typeof GM_setValue === 'function') GM_setValue(STORAGE_KEY, data);
        } catch (e) { /* ignore */ }
        try {
            localStorage.setItem(STORAGE_KEY, data);
        } catch (e) { /* ignore */ }
    }

    // ==================== 面板多语言（中 / EN / FR） ====================
    // 只翻译面板自有文案：标题、分区、选项、按钮、提示、状态；字幕内容、站点名、文件名等一律不动。
    // 语言是界面偏好，与字幕配置分开存（key: sub-lang，电脑版同名），恢复默认 / 按站配置都不会重置它。
    const LANG_STORAGE_KEY = 'sub-lang';
    const LANG_LEGACY_KEY = 'vsa-lang';   // 旧键：读过一次就迁到 sub-lang
    const LANGS = ['zh', 'en', 'fr'];
    const LANG_TAGS = { zh: '中', en: 'EN', fr: 'FR' };
    const I18N = {
        zh: {
            panelTitle: '字幕调节', langTitle: '界面语言',
            foldTitle: '收起/展开', foldAria: '收起或展开', closeTitle: '关闭',
            foldExpand: '展开', foldCollapse: '收起',
            secBasic: '基础', secHosts: '视频站白名单（自定义）', secOnline: '在线字幕',
            secOs: 'OpenSubtitles API', secMirror: '镜像字幕 → 本地字幕', secLocal: '本地外挂字幕',
            badgeOn: '开', badgeOff: '关', badgeOverlay: '外挂', badgeSubs: '字幕',
            badgeNoSoft: '无软字幕', badgeHard: '硬字幕',
            badgeTitleLocked: '外挂字幕状态（位置已锁定，面板内可解锁）',
            badgeTitleFree: '外挂字幕状态（可拖动，面板内可锁定）',
            secGestures: '手势',
            gTapFab: '点悬浮按钮', gTapFabDesc: '打开 / 关闭面板',
            gDragHead: '拖标题栏', gDragHeadDesc: '移动面板（任意方向，至少留 48px 在屏幕内）',
            gFold: '点 ⌄ / ⌃', gFoldDesc: '收起 / 展开面板（只留标题栏）',
            gTab: '横滑顶栏标签', gTabDesc: '切换分区（标签栏本身可左右滑）',
            gDragFab: '拖悬浮按钮', gDragFabDesc: '换位置（面板里锁定后不可拖）',
            gDragBadge: '拖状态角标', gDragBadgeDesc: '换位置（仅全屏显示，锁定后不可拖）',
            gLock: '点 🔓 / 🔒', gLockDesc: '锁定 / 解锁滑块，防止误触',
            gScroll: '面板内上下滑', gScrollDesc: '滚动当前分区的设置项',
            lockAriaSize: '锁定字号', lockAriaSizeWindow: '锁定非全屏字号',
            lockAriaBottom: '锁定距底部', lockAriaBottomOffset: '锁定位置微调',
            lockAriaOpacity: '锁定透明度', lockAriaStroke: '锁定描边粗细',
            lockAriaBgOpacity: '锁定背景透明度', lockAriaMaxWidth: '锁定最大宽度',
            enableOverride: '启用样式覆盖', onSuffix: '（开）', offSuffix: '（关）', btnRedetect: '重判',
            fsOnly: '仅全屏时启用',
            cropBars: '去四周黑边·裁切铺满（上下/左右黑边均生效，外圈空隙一并压掉）',
            fabHidden: '隐藏页面设置悬浮按钮',
            fabLocked: '锁定悬浮按钮位置（锁定后不可拖动）',
            subStateHidden: '隐藏外挂状态角标（仅全屏时本会显示）',
            subStateLocked: '锁定外挂状态角标位置（仅全屏显示，可拖动）',
            perSite: '当前站点单独配置', perSiteHint: '勾选后，本站在面板里改的外观只记在本站；未单独配置的站点仍用全局设置。',
            thisSite: '当前站点',
            hostHint: '黑名单站点（新闻/社交/电商等）默认不跑；加到这里的域名会被强制启用，子域自动包含。',
            hostPh: 'example.com（可粘贴多行/逗号分隔）',
            btnHostAdd: '添加域名', btnHostAddCur: '加入当前站点', btnHostExport: '导出名单', btnHostImport: '导入名单',
            hostEmpty: '还没有添加站点', btnDelete: '删除', thisHost: '（本站）',
            lblFontSize: '字号', unitPx: 'px', lblFontSizeWindow: '非全屏字号',
            unitPxFollow: 'px（0 = 跟随上面的字号）',
            lblBottom: '距底部', unitPercent: '%', lblBottomOffset: '位置微调',
            unitBottomOffset: 'px（正值下移，最多 150px；负值上移，最多 30px）',
            letterbox: '字幕优先放进底部黑条',
            cnOnly: '只保留中文字幕（同一画面多语言叠字时，藏掉英文 / 日文 / 韩文行）',
            cnOnlyHint: '双语字幕（中文 + 英文两行）、播放器同时开了多条字幕轨时生效：只留含汉字的那一行；整段没有汉字就原样显示，不会把字幕弄没。',
            belowBar: '字幕移到进度条下方（独立覆盖层）', belowBarWith: '：{name}{auto}', autoOn: '默认开',
            lblOpacity: '透明度', lblColor: '文字颜色', lblStrokeColor: '描边颜色', lblStrokeWidth: '描边粗细',
            lblBgColor: '背景色', lblBgOpacity: '背景透明度', lblMaxWidth: '最大宽度', lblFontWeight: '字重',
            weightNormal: '常规', weightMedium: '中等', weightBold: '粗体', weightBlack: '特粗',
            lockTitle: '锁定滑块防误触', lockTitleLocked: '已锁定，点按解锁',
            lblQuery: '关键词', queryPh: '剧名，可自行修改',
            siteZimuku: '字幕库', siteA4k: 'A4k字幕网', siteAssrt: '伪射手网', siteOsOrg: 'OpenSubtitles 中文',
            autoSearch: '打开面板时自动搜索（每部剧一次）', btnOpenSearch: '打开字幕站搜索',
            lblSubUrl: '字幕直链', subUrlPh: '粘贴 .srt / .ass / .zip 地址', btnFetchSub: '获取直链字幕',
            lblOsKey: 'API Key', osKeyPh: '粘贴 API Key，只存本机', btnOsSearch: '搜索字幕列表',
            osSaved: '已保存', osEmpty: '未填', btnDownload: '下载', unnamed: '(未命名)', dlTimes: '{n} 次下载',
            mirrorExport: '把镜像字幕整理导出为本地字幕（.srt）',
            mirrorHint: '勾选后边播边记录当前这句镜像字幕（同一句连续显示只算一条，闪断 1.6 秒内续接）；换视频会重新开始。播完点「导出 .srt」得到标准字幕文件，可再挂回本脚本或播放器。',
            lblMirrorStat: '已记录', mirrorStat: '{n} 句', btnMirrorSave: '导出 .srt', btnMirrorClear: '清空记录',
            lblSubFile: '字幕文件', notLoaded: '未加载', btnSubClear: '清除本地字幕', cues: '{n} 条',
            btnReset: '恢复默认', btnSave: '保存', btnBackup: '备份配置', btnRestore: '恢复配置',
            footMobile: '手机操作：点悬浮按钮打开面板，拖动按钮可换位置。',
            footPc: '快捷键：{panel} 面板 · {toggle} 开关样式',
            footSites: '已适配：B站 / YouTube / 爱奇艺 / 优酷 / 腾讯 / 芒果 / 西瓜 / Tubi / OnDemandChina / 酷播；开源壳 DPlayer·ArtPlayer·xgplayer·NPlayer·CKPlayer·Ali·TCPlayer·Video.js 等。',
            footHard: '硬字幕是烧进画面的文字，CSS 调不到；面板顶部会标出当前是硬字幕还是软字幕。',
            stOff: '已关闭', stOn: '已开启', stOnFs: '已开启 · 仅全屏',
            typeSoft: '软字幕', typeHard: '硬字幕', typeNone: '无字幕', typeUnknown: '待判断',
            detailAuto: '打开面板后自动判断', detailNoVideo: '页面里还没找到视频', detailJudging: '判断中…',
            detailHardSampled: '画面底部采样到烧录文字（{n}/8 帧），CSS 改不到',
            detailHardBlocked: '没有可分离的字幕轨/字幕层，画面受跨域或 DRM 保护无法采样（硬字幕常见）',
            detailPaused: '视频暂停中，播放几秒后再点「重判」更准',
            detailOneFrame: '仅 1 帧采样到疑似文字，可点「重判」再确认',
            detailNoSub: '没有字幕轨/字幕层，画面底部也没检测到文字',
            detailGone: '字幕轨/字幕层已消失，可点「重判」确认',
            sigLocal: '脚本外挂 {n} 条', sigTrackLoaded: '原生字幕轨 {n} 条已加载',
            sigTrack: '原生字幕轨 {n} 条', sigDom: '站点字幕层「{t}」', qstatEp: '标题里识别到第 {n} 集',
        },
        en: {
            panelTitle: 'Subtitles', langTitle: 'Language',
            foldTitle: 'Collapse / expand', foldAria: 'Collapse or expand', closeTitle: 'Close',
            foldExpand: 'Expand', foldCollapse: 'Collapse',
            secBasic: 'Basic', secHosts: 'Video whitelist (custom)', secOnline: 'Online subtitles',
            secOs: 'OpenSubtitles API', secMirror: 'Mirror → local subtitles', secLocal: 'Local subtitle file',
            badgeOn: 'On', badgeOff: 'Off', badgeOverlay: 'Overlay', badgeSubs: 'Subs',
            badgeNoSoft: 'no soft subs', badgeHard: 'hard subs',
            badgeTitleLocked: 'Overlay subtitle status (position locked — unlock it in the panel)',
            badgeTitleFree: 'Overlay subtitle status (draggable — lock it in the panel)',
            secGestures: 'Gestures',
            gTapFab: 'Tap the floating button', gTapFabDesc: 'Open / close the panel',
            gDragHead: 'Drag the title bar', gDragHeadDesc: 'Move the panel (any direction, at least 48px stays on screen)',
            gFold: 'Tap ⌄ / ⌃', gFoldDesc: 'Collapse / expand the panel (title bar only)',
            gTab: 'Swipe the top tabs', gTabDesc: 'Switch sections (the tab bar itself scrolls sideways)',
            gDragFab: 'Drag the floating button', gDragFabDesc: 'Move it (not draggable once locked in the panel)',
            gDragBadge: 'Drag the status badge', gDragBadgeDesc: 'Move it (fullscreen only; not draggable once locked)',
            gLock: 'Tap 🔓 / 🔒', gLockDesc: 'Lock / unlock a slider to prevent accidental changes',
            gScroll: 'Swipe inside the panel', gScrollDesc: 'Scroll the settings of the current section',
            lockAriaSize: 'Lock the size slider', lockAriaSizeWindow: 'Lock the windowed-size slider',
            lockAriaBottom: 'Lock the bottom-distance slider', lockAriaBottomOffset: 'Lock the position fine-tune slider',
            lockAriaOpacity: 'Lock the opacity slider', lockAriaStroke: 'Lock the outline-width slider',
            lockAriaBgOpacity: 'Lock the background-opacity slider', lockAriaMaxWidth: 'Lock the max-width slider',
            enableOverride: 'Enable style override', onSuffix: ' (on)', offSuffix: ' (off)', btnRedetect: 'Re-check',
            fsOnly: 'Only when fullscreen',
            cropBars: 'Crop black bars to fill (top/bottom and left/right bars, outer gaps included)',
            fabHidden: 'Hide the floating button',
            fabLocked: 'Lock floating button position (no dragging)',
            subStateHidden: 'Hide the status badge (normally shown in fullscreen)',
            subStateLocked: 'Lock badge position (fullscreen only, draggable)',
            perSite: 'Per-site settings for', perSiteHint: 'When checked, appearance changes apply only to this site; other sites keep the global settings.',
            thisSite: 'this site',
            hostHint: 'Blocklisted sites (news / social / shopping) are skipped by default; domains added here are forced on, subdomains included.',
            hostPh: 'example.com (multiple lines or commas allowed)',
            btnHostAdd: 'Add domain', btnHostAddCur: 'Add this site', btnHostExport: 'Export list', btnHostImport: 'Import list',
            hostEmpty: 'No sites added yet', btnDelete: 'Delete', thisHost: ' (this site)',
            lblFontSize: 'Size', unitPx: 'px', lblFontSizeWindow: 'Windowed size',
            unitPxFollow: 'px (0 = follow the size above)',
            lblBottom: 'Distance from bottom', unitPercent: '%', lblBottomOffset: 'Fine-tune position',
            unitBottomOffset: 'px (positive = down, max 150px; negative = up, max 30px)',
            letterbox: 'Prefer the bottom black bar',
            cnOnly: 'Keep Chinese subtitles only (hide English / Japanese / Korean lines)',
            cnOnlyHint: 'For bilingual subtitles (Chinese + English) and multiple tracks: only the line with Chinese characters stays; if a block has none, it shows as-is.',
            belowBar: 'Move subtitles below the progress bar (separate layer)', belowBarWith: ': {name}{auto}', autoOn: ' · default on',
            lblOpacity: 'Opacity', lblColor: 'Text color', lblStrokeColor: 'Outline color', lblStrokeWidth: 'Outline width',
            lblBgColor: 'Background color', lblBgOpacity: 'Background opacity', lblMaxWidth: 'Max width', lblFontWeight: 'Weight',
            weightNormal: 'Normal', weightMedium: 'Medium', weightBold: 'Bold', weightBlack: 'Black',
            lockTitle: 'Lock slider (prevent accidental changes)', lockTitleLocked: 'Locked — tap to unlock',
            lblQuery: 'Keyword', queryPh: 'Title — editable',
            siteZimuku: 'Zimuku', siteA4k: 'A4k subtitles', siteAssrt: 'Assrt', siteOsOrg: 'OpenSubtitles (Chinese)',
            autoSearch: 'Auto search on open (once per title)', btnOpenSearch: 'Open subtitle search',
            lblSubUrl: 'Direct subtitle link', subUrlPh: 'Paste a .srt / .ass / .zip URL', btnFetchSub: 'Fetch subtitle',
            lblOsKey: 'API Key', osKeyPh: 'Paste API key (stored locally only)', btnOsSearch: 'Search subtitles',
            osSaved: 'Saved', osEmpty: 'Not set', btnDownload: 'Get', unnamed: '(unnamed)', dlTimes: '{n} downloads',
            mirrorExport: 'Export mirrored subtitles as a local .srt',
            mirrorHint: 'When checked, the current mirrored line is recorded as it plays (one entry per continuous cue; gaps under 1.6s merge); changing video restarts. Export .srt at the end and load it here or in the player.',
            lblMirrorStat: 'Recorded', mirrorStat: '{n} lines', btnMirrorSave: 'Export .srt', btnMirrorClear: 'Clear',
            lblSubFile: 'Subtitle file', notLoaded: 'Not loaded', btnSubClear: 'Clear local subtitle', cues: '{n} cues',
            btnReset: 'Reset', btnSave: 'Save', btnBackup: 'Back up config', btnRestore: 'Restore config',
            footMobile: 'Mobile: tap the floating button to open the panel; drag it to move.',
            footPc: 'Hotkeys: {panel} panel · {toggle} style on/off',
            footSites: 'Works on Bilibili / YouTube / iQIYI / Youku / Tencent / Mango / Xigua / Tubi / OnDemandChina / Kupu, plus DPlayer · Video.js.',
            footHard: 'Burned-in subtitles cannot be styled with CSS; the badge at the top shows hard or soft.',
            stOff: 'Off', stOn: 'On', stOnFs: 'On · fullscreen only',
            typeSoft: 'Soft subtitles', typeHard: 'Hard subtitles', typeNone: 'No subtitles', typeUnknown: 'Detecting',
            detailAuto: 'Detected automatically after opening the panel', detailNoVideo: 'No video found on this page yet', detailJudging: 'Checking…',
            detailHardSampled: 'Burned-in text sampled at the bottom ({n}/8 frames); CSS cannot reach it',
            detailHardBlocked: 'No separable subtitle track or layer, and frames are blocked by CORS/DRM (typical of hard subtitles)',
            detailPaused: 'Video paused — play a few seconds, then tap Re-check',
            detailOneFrame: 'Only 1 frame looked like text; tap Re-check to confirm',
            detailNoSub: 'No subtitle track or layer, and no text detected at the bottom',
            detailGone: 'Subtitle track or layer disappeared; tap Re-check',
            sigLocal: 'Script layer: {n} cues', sigTrackLoaded: 'Native tracks: {n} loaded',
            sigTrack: 'Native tracks: {n}', sigDom: 'Site caption layer “{t}”', qstatEp: 'Detected episode {n} in the title',
        },
        fr: {
            panelTitle: 'Sous-titres', langTitle: 'Langue de l’interface',
            foldTitle: 'Réduire / développer', foldAria: 'Réduire ou développer', closeTitle: 'Fermer',
            foldExpand: 'Développer', foldCollapse: 'Réduire',
            secBasic: 'Général', secHosts: 'Liste blanche de sites (perso.)', secOnline: 'Sous-titres en ligne',
            secOs: 'OpenSubtitles API', secMirror: 'Miroir → sous-titres locaux', secLocal: 'Sous-titres locaux',
            badgeOn: 'Oui', badgeOff: 'Non', badgeOverlay: 'Calque', badgeSubs: 'S.-titres',
            badgeNoSoft: 'aucun ST souple', badgeHard: 'ST incrustés',
            badgeTitleLocked: 'État des sous-titres superposés (position verrouillée — à déverrouiller dans le panneau)',
            badgeTitleFree: 'État des sous-titres superposés (déplaçable — à verrouiller dans le panneau)',
            secGestures: 'Gestes',
            gTapFab: 'Touchez le bouton flottant', gTapFabDesc: 'Ouvrir / fermer le panneau',
            gDragHead: 'Faites glisser la barre de titre', gDragHeadDesc: 'Déplacer le panneau (toutes directions, au moins 48 px restent visibles)',
            gFold: 'Touchez ⌄ / ⌃', gFoldDesc: 'Réduire / développer le panneau (barre de titre seule)',
            gTab: 'Balayez les onglets du haut', gTabDesc: 'Changer de section (la barre d’onglets défile horizontalement)',
            gDragFab: 'Faites glisser le bouton flottant', gDragFabDesc: 'Le déplacer (immobile une fois verrouillé dans le panneau)',
            gDragBadge: 'Faites glisser le badge d’état', gDragBadgeDesc: 'Le déplacer (plein écran uniquement ; immobile une fois verrouillé)',
            gLock: 'Touchez 🔓 / 🔒', gLockDesc: 'Verrouiller / déverrouiller un curseur contre les fausses manipulations',
            gScroll: 'Balayez dans le panneau', gScrollDesc: 'Faire défiler les réglages de la section courante',
            lockAriaSize: 'Verrouiller le curseur de taille', lockAriaSizeWindow: 'Verrouiller le curseur de taille hors plein écran',
            lockAriaBottom: 'Verrouiller le curseur de distance depuis le bas', lockAriaBottomOffset: 'Verrouiller le curseur d’ajustement fin',
            lockAriaOpacity: 'Verrouiller le curseur d’opacité', lockAriaStroke: 'Verrouiller le curseur d’épaisseur du contour',
            lockAriaBgOpacity: 'Verrouiller le curseur d’opacité du fond', lockAriaMaxWidth: 'Verrouiller le curseur de largeur max',
            enableOverride: 'Activer le remplacement de style', onSuffix: ' (activé)', offSuffix: ' (désactivé)', btnRedetect: 'Revérifier',
            fsOnly: 'Uniquement en plein écran',
            cropBars: 'Rogner les bandes noires (haut/bas et gauche/droite, marges comprises)',
            fabHidden: 'Masquer le bouton flottant',
            fabLocked: 'Verrouiller la position du bouton flottant (non déplaçable)',
            subStateHidden: 'Masquer le badge d’état (affiché en plein écran)',
            subStateLocked: 'Verrouiller la position du badge (plein écran, déplaçable)',
            perSite: 'Réglages propres au site', perSiteHint: 'Une fois coché, les réglages visuels ne s’appliquent qu’à ce site ; les autres gardent les réglages globaux.',
            thisSite: 'ce site',
            hostHint: 'Les sites bloqués (actualités / réseaux sociaux / e-commerce) sont ignorés par défaut ; les domaines ajoutés ici sont forcés, sous-domaines compris.',
            hostPh: 'example.com (plusieurs lignes ou virgules acceptées)',
            btnHostAdd: 'Ajouter le domaine', btnHostAddCur: 'Ajouter ce site', btnHostExport: 'Exporter la liste', btnHostImport: 'Importer la liste',
            hostEmpty: 'Aucun site ajouté', btnDelete: 'Supprimer', thisHost: ' (ce site)',
            lblFontSize: 'Taille', unitPx: 'px', lblFontSizeWindow: 'Taille hors plein écran',
            unitPxFollow: 'px (0 = suivre la taille ci-dessus)',
            lblBottom: 'Distance depuis le bas', unitPercent: '%', lblBottomOffset: 'Ajustement fin',
            unitBottomOffset: 'px (positif = vers le bas, max 150 px ; négatif = vers le haut, max 30 px)',
            letterbox: 'Placer de préférence dans la bande noire du bas',
            cnOnly: 'Garder uniquement les sous-titres chinois (masquer les lignes anglaises / japonaises / coréennes)',
            cnOnlyHint: 'Pour les sous-titres bilingues (chinois + anglais) et les pistes multiples : seule la ligne avec des caractères chinois est gardée ; sinon tout reste affiché.',
            belowBar: 'Placer les sous-titres sous la barre de progression (calque séparé)', belowBarWith: ' : {name}{auto}', autoOn: ' · par défaut',
            lblOpacity: 'Opacité', lblColor: 'Couleur du texte', lblStrokeColor: 'Couleur du contour', lblStrokeWidth: 'Épaisseur du contour',
            lblBgColor: 'Couleur du fond', lblBgOpacity: 'Opacité du fond', lblMaxWidth: 'Largeur max', lblFontWeight: 'Graisse',
            weightNormal: 'Normal', weightMedium: 'Moyen', weightBold: 'Gras', weightBlack: 'Très gras',
            lockTitle: 'Verrouiller le curseur (anti-fausse manip)', lockTitleLocked: 'Verrouillé — appuyez pour déverrouiller',
            lblQuery: 'Mot-clé', queryPh: 'Titre — modifiable',
            siteZimuku: 'Zimuku', siteA4k: 'A4k sous-titres', siteAssrt: 'Assrt', siteOsOrg: 'OpenSubtitles (chinois)',
            autoSearch: 'Recherche auto à l’ouverture (une fois par titre)', btnOpenSearch: 'Ouvrir la recherche',
            lblSubUrl: 'Lien direct', subUrlPh: 'Collez une URL .srt / .ass / .zip', btnFetchSub: 'Télécharger le sous-titre',
            lblOsKey: 'API Key', osKeyPh: 'Collez la clé API (stockée en local)', btnOsSearch: 'Rechercher des sous-titres',
            osSaved: 'Enregistrée', osEmpty: 'Non renseignée', btnDownload: 'Prendre', unnamed: '(sans nom)', dlTimes: '{n} téléchargements',
            mirrorExport: 'Exporter les sous-titres miroir en .srt local',
            mirrorHint: 'Une fois coché, la ligne miroir en cours est enregistrée pendant la lecture (une entrée par affichage continu, interruptions < 1,6 s fusionnées) ; changer de vidéo relance. Exportez en .srt à la fin.',
            lblMirrorStat: 'Enregistré', mirrorStat: '{n} lignes', btnMirrorSave: 'Exporter .srt', btnMirrorClear: 'Effacer',
            lblSubFile: 'Fichier de sous-titres', notLoaded: 'Non chargé', btnSubClear: 'Retirer le sous-titre local', cues: '{n} entrées',
            btnReset: 'Réinitialiser', btnSave: 'Enregistrer', btnBackup: 'Sauvegarder la config', btnRestore: 'Restaurer la config',
            footMobile: 'Mobile : touchez le bouton flottant pour ouvrir le panneau ; faites-le glisser pour le déplacer.',
            footPc: 'Raccourcis : {panel} panneau · {toggle} style on/off',
            footSites: 'Compatible : Bilibili / YouTube / iQIYI / Youku / Tencent / Mango / Xigua / Tubi / OnDemandChina / Kupu, ainsi que DPlayer · Video.js.',
            footHard: 'Les sous-titres incrustés ne peuvent pas être stylés en CSS ; le badge en haut indique le type.',
            stOff: 'Désactivé', stOn: 'Activé', stOnFs: 'Activé · plein écran uniquement',
            typeSoft: 'Sous-titres souples', typeHard: 'Sous-titres incrustés', typeNone: 'Aucun sous-titre', typeUnknown: 'En cours',
            detailAuto: 'Détecté automatiquement à l’ouverture du panneau', detailNoVideo: 'Aucune vidéo trouvée sur la page', detailJudging: 'Vérification…',
            detailHardSampled: 'Texte incrusté détecté en bas ({n}/8 images) ; le CSS n’y accède pas',
            detailHardBlocked: 'Aucune piste ni calque séparable, et l’image est bloquée par CORS/DRM (typique des sous-titres incrustés)',
            detailPaused: 'Vidéo en pause — lisez quelques secondes puis « Revérifier »',
            detailOneFrame: 'Une seule image ressemble à du texte ; relancez « Revérifier »',
            detailNoSub: 'Ni piste ni calque de sous-titres, et aucun texte détecté en bas',
            detailGone: 'Piste ou calque disparu ; appuyez sur « Revérifier »',
            sigLocal: 'Calque du script : {n} entrées', sigTrackLoaded: 'Pistes natives : {n} chargées',
            sigTrack: 'Pistes natives : {n}', sigDom: 'Calque du site « {t} »', qstatEp: 'Épisode {n} détecté dans le titre',
        },
    };

    function loadLang() {
        let raw = null;
        try { raw = (typeof GM_getValue === 'function') ? GM_getValue(LANG_STORAGE_KEY, null) : null; } catch (e) { raw = null; }
        if (!raw) { try { raw = localStorage.getItem(LANG_STORAGE_KEY); } catch (e) { raw = null; } }
        if (!raw) {
            // 兼容旧键 vsa-lang（老版本存过语言偏好）
            try { raw = (typeof GM_getValue === 'function') ? GM_getValue(LANG_LEGACY_KEY, null) : null; } catch (e) { raw = null; }
            if (!raw) { try { raw = localStorage.getItem(LANG_LEGACY_KEY); } catch (e) { raw = null; } }
        }
        const code = String(raw || '').trim().toLowerCase();
        return LANGS.indexOf(code) >= 0 ? code : 'zh';
    }

    function saveLang(code) {
        try { if (typeof GM_setValue === 'function') GM_setValue(LANG_STORAGE_KEY, code); } catch (e) { /* ignore */ }
        try { localStorage.setItem(LANG_STORAGE_KEY, code); } catch (e) { /* ignore */ }
    }

    let uiLang = loadLang();

    /** 取面板文案：缺词回退中文，再缺回退 key；{name} 形式按 vars 替换 */
    function t(key, vars) {
        const pack = I18N[uiLang] || I18N.zh;
        let s = (pack && pack[key] !== undefined) ? pack[key] : I18N.zh[key];
        if (s === undefined || s === null) return key;
        if (vars) {
            s = String(s).replace(/\{(\w+)\}/g, (m, k) => (vars[k] === undefined ? m : String(vars[k])));
        }
        return s;
    }

    /** 词典串贴进 innerHTML 前转义（词典只有纯文本，属于保险措施） */
    function escHtml(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    /** 反向表：面板中文原文 → 词典 key。面板模板里的静态中文按原文查表翻译，模板本身不必逐句改写。 */
    const ZH_TO_KEY = (() => {
        const map = Object.create(null);
        Object.keys(I18N.zh).forEach((k) => {
            const v = I18N.zh[k];
            if (v && map[v] === undefined) map[v] = k;
        });
        return map;
    })();

    /** 中文原文 → 当前语言；查不到就原样返回（站点名、文件名、字幕内容都不参与翻译）。首尾空白原样保留。
     *  被 span 切开的括号碎片（如「当前站点单独配置（」）先拆边缘括号再查词，非中文时括号转半角。 */
    function trText(raw) {
        const v = String(raw);
        const core = v.trim();
        if (!core) return v;
        const key = ZH_TO_KEY[core];
        if (key) return v.replace(core, () => t(key));
        const m = core.match(/^([（(]?)([\s\S]*?)([）)]?)$/);
        if (m && m[2] && ZH_TO_KEY[m[2]]) {
            const out = t(ZH_TO_KEY[m[2]]);
            const pre = m[1] ? (uiLang === 'zh' ? m[1] : ' (') : '';
            const post = m[3] ? (uiLang === 'zh' ? m[3] : ')') : '';
            return v.replace(core, () => pre + out + post);
        }
        // 片段以左括号收尾（「当前站点单独配置（」+ 站点名 + 「）」），括号归前一段
        const mEnd = core.match(/^(.*?)([（(])$/);
        if (mEnd && mEnd[1] && ZH_TO_KEY[mEnd[1]]) {
            const out = t(ZH_TO_KEY[mEnd[1]]);
            return v.replace(core, () => out + (uiLang === 'zh' ? mEnd[2] : ' ('));
        }
        // 只剩一个收尾括号：非中文统一转半角
        if (uiLang !== 'zh' && /^[）)]$/.test(core)) return v.replace(core, () => ')');
        return v;
    }

    // 面板静态文案：首次渲染时记下中文原文，切语言时按原文重翻（否则翻过一次就找不到原文了）
    let panelZhTexts = [];
    let panelZhAttrs = [];
    const panelTextOrig = new WeakMap();   // textNode -> 中文原文
    const panelAttrOrig = new WeakMap();   // element -> { attr: 中文原文 }
    // 这些节点的文字由刷新函数按 t() 现取，值会随状态变，不能走原文缓存
    const PANEL_DYN_SEL = '#vsa-onoff, .vsa-status-text, .vsa-subtype-pill, #vsa-subtypedetail, #vsa-mirrorstat, #vsa-substat, #vsa-osstat, #vsa-querystat, #vsa-host-list, #vsa-oslist, #vsa-sitekey, #vsa-belowbar-label';
    const PANEL_ATTRS = ['title', 'placeholder', 'aria-label'];

    /** 收集面板静态文案（中文原文）并立即翻成当前语言；同一份 DOM 只做一次 */
    function applyPanelLang(root) {
        if (!root) return;
        panelZhTexts = [];
        panelZhAttrs = [];
        const WHAT = (typeof NodeFilter !== 'undefined' && NodeFilter.SHOW_TEXT) ? NodeFilter.SHOW_TEXT : 4;
        let walker = null;
        try { walker = document.createTreeWalker(root, WHAT, null); } catch (e) { walker = null; }
        const pushText = (node) => {
            const raw = node.nodeValue;
            if (!raw || !/\S/.test(raw)) return;
            panelZhTexts.push({ node: node, zh: raw });
            try { panelTextOrig.set(node, raw); } catch (e) { /* ignore */ }
            const out = trText(raw);
            if (out !== raw) { try { node.nodeValue = out; } catch (e) { /* ignore */ } }
        };
        if (walker) {
            let n = walker.nextNode();
            while (n) {
                const holder = n.parentElement;
                if (holder && !holder.closest(PANEL_DYN_SEL)) pushText(n);
                n = walker.nextNode();
            }
        }
        root.querySelectorAll('*').forEach((el) => {
            if (el.closest(PANEL_DYN_SEL) || el.closest('.vsa-fold')) return;
            PANEL_ATTRS.forEach((attr) => {
                const val = el.getAttribute ? el.getAttribute(attr) : '';
                if (!val || !/\S/.test(val)) return;
                panelZhAttrs.push({ el: el, attr: attr, zh: val });
                try {
                    const bag = panelAttrOrig.get(el) || {};
                    bag[attr] = val;
                    panelAttrOrig.set(el, bag);
                } catch (e) { /* ignore */ }
                const out = trText(val);
                if (out !== val) { try { el.setAttribute(attr, out); } catch (e) { /* ignore */ } }
            });
        });
    }

    /** 切语言后不重建面板：静态文案按缓存原文重翻，动态文案交给各刷新函数按 t() 重取 */
    function refreshPanelLangUi() {
        if (!panelEl || !panelEl.isConnected) return;
        // 原文一律从 WeakMap 取（DOM 里当前是上一个语言的译文）
        panelZhTexts.forEach((it) => {
            const zh = panelTextOrig.get(it.node) || it.zh;
            try { it.node.nodeValue = trText(zh); } catch (e) { /* ignore */ }
        });
        panelZhAttrs.forEach((it) => {
            const bag = panelAttrOrig.get(it.el) || {};
            const zh = bag[it.attr] || it.zh;
            try { it.el.setAttribute(it.attr, trText(zh)); } catch (e) { /* ignore */ }
        });
        try { refreshPanelStatus(); } catch (e) { /* ignore */ }
        try { refreshPanelSubType(); } catch (e) { /* ignore */ }
        try { refreshPanelSubstatus(); } catch (e) { /* ignore */ }
        try { mirrorRefreshStat(); } catch (e) { /* ignore */ }
        try { refreshSubStateBadge(); } catch (e) { /* ignore */ }
        const osStat = panelEl.querySelector('#vsa-osstat');
        if (osStat) osStat.textContent = t(config.osApiKey ? 'osSaved' : 'osEmpty');
        const below = panelEl.querySelector('#vsa-belowbar-label');
        if (below) below.textContent = belowBarLabelText();
        if (typeof panelEl.__vsaRenderHosts === 'function') { try { panelEl.__vsaRenderHosts(); } catch (e) { /* ignore */ } }
        if (Array.isArray(panelEl.__vsaOsRows)) { try { renderOsList(panelEl, panelEl.__vsaOsRows); } catch (e) { /* ignore */ } }
        panelEl.querySelectorAll('.vsa-lang [data-lang]').forEach((b) => {
            const on = b.getAttribute('data-lang') === uiLang;
            b.classList.toggle('is-active', on);
            b.classList.toggle('on', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
            b.title = t('langTitle');
        });
        // 锁头 title 随锁定状态变化：原文缓存恢复后按当前状态重刷
        try {
            panelEl.querySelectorAll('.vsa-lock[data-lock]').forEach((b) => {
                b.title = b.classList.contains('is-locked') ? t('lockTitleLocked') : t('lockTitle');
            });
        } catch (e) { /* ignore */ }
        const foldBtn = panelEl.querySelector('.vsa-fold');
        if (foldBtn) {
            foldBtn.title = panelEl.classList.contains('is-collapsed') ? t('foldExpand') : t('foldTitle');
            foldBtn.setAttribute('aria-label', t('foldAria'));
        }
    }

    /** 「字幕移到进度条下方」标签的整句（带站点档案名、是否默认开），打开面板和切语言共用 */
    function belowBarLabelText() {
        const base = t('belowBar');
        let prof = null;
        try { prof = currentSubProfile(); } catch (e) { prof = null; }
        if (!prof) return base;
        return base + t('belowBarWith', { name: prof.name, auto: prof.auto ? t('autoOn') : '' });
    }

    // 面板操作反馈（toast）按整句中文原样匹配换语言；带变量的用 $1 回填。
    // 只影响提示文字，不改任何判定逻辑；匹配不上的原文照旧显示。
    const TOAST_I18N = {
        en: [
            [/^已导出当前配置$/, 'Backup exported'],
            [/^已恢复配置，页面将刷新生效$/, 'Config restored; the page will refresh'],
            [/^已换视频，镜像字幕记录重新开始（上一集 (\d+) 句已清空，切集前请先导出）$/, 'Video changed — mirror recording restarted ($1 lines from the previous video cleared; export before switching)'],
            [/^还没记录到可用字幕：先勾选并播放一段，再导出$/, 'Nothing recorded yet — enable it, play a while, then export'],
            [/^导出失败：(.*)$/, 'Export failed: $1'],
            [/^已导出 (\d+) 句字幕：(.*)$/, 'Exported $1 lines: $2'],
            [/^自动搜索需要先在面板填 OpenSubtitles API Key$/, 'Auto search needs an OpenSubtitles API key in the panel'],
            [/^已自动打开(.*)搜索$/, 'Opened $1 search'],
            [/^浏览器拦截了自动打开，请点“打开字幕站搜索”$/, 'The browser blocked the new tab — tap “Open subtitle search”'],
            [/^当前管理器未开放跨站请求，请改用「本地外挂字幕」选文件$/, 'This userscript manager blocks cross-site requests — use “Local subtitle file” instead'],
            [/^当前管理器未开放跨站请求$/, 'This userscript manager blocks cross-site requests'],
            [/^正在获取字幕…$/, 'Fetching subtitles…'],
            [/^下载失败：HTTP (\d+)$/, 'Download failed: HTTP $1'],
            [/^压缩包里没找到字幕文件$/, 'No subtitle file inside the archive'],
            [/^没解析到字幕条目$/, 'No subtitle cues parsed'],
            [/^已加载 (\d+) 条字幕$/, 'Loaded $1 cues'],
            [/^字幕解析失败$/, 'Subtitle parsing failed'],
            [/^下载失败：网络或站点限制$/, 'Download failed: network or site restriction'],
            [/^下载超时$/, 'Download timed out'],
            [/^先在面板里填 OpenSubtitles API Key$/, 'Fill in the OpenSubtitles API key in the panel first'],
            [/^正在搜索 OpenSubtitles…$/, 'Searching OpenSubtitles…'],
            [/^搜索失败：(.*)$/, 'Search failed: $1'],
            [/^申请下载链接…$/, 'Requesting download link…'],
            [/^没拿到下载地址$/, 'No download link returned'],
            [/^已加载，今日剩余 (\d+) 次$/, 'Loaded — $1 downloads left today'],
            [/^下载失败：(.*)$/, 'Download failed: $1'],
            [/^已清除本地字幕$/, 'Local subtitle cleared'],
            [/^角标已锁定：面板里点「锁定角标」解锁后可拖动$/, 'Badge locked — unlock it in the panel to drag'],
            [/^打开面板失败：(.*)$/, 'Failed to open the panel: $1'],
            [/^先填剧名$/, 'Enter a title first'],
            [/^请填 http\(s\) 直链$/, 'Enter an http(s) direct link'],
            [/^读取文件失败$/, 'Failed to read the file'],
            [/^开始记录镜像字幕，播完点「导出 \.srt」$/, 'Recording mirrored subtitles — tap “Export .srt” when done'],
            [/^已停止记录镜像字幕（已有记录仍可导出）$/, 'Stopped recording (existing entries can still be exported)'],
            [/^还没有记录$/, 'Nothing recorded yet'],
            [/^已清空镜像字幕记录$/, 'Mirror records cleared'],
            [/^已锁定，滑动无效$/, 'Locked — slider disabled'],
            [/^已解锁，可调节$/, 'Unlocked — adjustable'],
            [/^字幕将压进底部黑条（无黑边时仍按距底部 %）$/, 'Subtitles will sit in the bottom bar (no bars: bottom % still applies)'],
            [/^只保留中文字幕：其它语言的行已隐藏$/, 'Chinese only — other languages hidden'],
            [/^已恢复显示全部语言的字幕$/, 'All languages shown again'],
            [/^字幕已改到进度条下方显示（(.*)），可用「位置微调」继续上下挪$/, 'Subtitles moved below the progress bar ($1); use “Fine-tune position” to shift them'],
            [/^已恢复播放器内定位$/, 'Back inside the player'],
            [/^已还原原始画面比例（黑边回来）$/, 'Original aspect ratio restored (bars are back)'],
            [/^当前没有可去除的黑边，去黑边不生效$/, 'No black bars to crop — nothing changes'],
            [/^已去除上下黑边：画面铺满，左右两侧会被裁掉$/, 'Top/bottom bars cropped — the sides get cut'],
            [/^已去除左右黑边：画面铺满，上下两侧会被裁掉$/, 'Left/right bars cropped — top/bottom get cut'],
            [/^已裁切黑边：画面铺满全屏$/, 'Bars cropped — the frame fills the screen'],
            [/^已显示页面悬浮按钮$/, 'Floating button shown'],
            [/^已隐藏页面悬浮按钮（仍可用菜单打开面板）$/, 'Floating button hidden (the menu still opens the panel)'],
            [/^悬浮按钮位置已锁定$/, 'Floating button locked'],
            [/^悬浮按钮已解锁，可拖动调整位置$/, 'Floating button unlocked — drag to move'],
            [/^已显示外挂状态角标（全屏时）$/, 'Status badge shown (fullscreen)'],
            [/^已隐藏外挂状态角标$/, 'Status badge hidden'],
            [/^外挂状态角标已锁定$/, 'Badge locked'],
            [/^外挂状态角标已解锁，全屏时可拖动$/, 'Badge unlocked — draggable in fullscreen'],
            [/^已启用按站配置：(.*)$/, 'Per-site settings on: $1'],
            [/^已关闭按站配置，本站在用全局设置$/, 'Per-site settings off — this site uses the global config'],
            [/^已移出白名单：(.*)$/, 'Removed from the whitelist: $1'],
            [/^没有识别到有效域名$/, 'No valid domain found'],
            [/^已加入 (\d+) 个站点（刷新后对已打开的页面完全生效）$/, 'Added $1 site(s) — refresh open pages to apply'],
            [/^已导入 (\d+) 个站点（刷新后生效）$/, 'Imported $1 site(s) — refresh to apply'],
            [/^这些站点已在名单里$/, 'Those sites are already in the list'],
            [/^白名单为空$/, 'The whitelist is empty'],
            [/^已导出 (\d+) 个站点$/, 'Exported $1 site(s)'],
            [/^已保存$/, 'Saved'],
            [/^已恢复默认$/, 'Defaults restored'],
        ],
        fr: [
            [/^已导出当前配置$/, 'Sauvegarde exportée'],
            [/^已恢复配置，页面将刷新生效$/, 'Configuration restaurée ; la page va se rafraîchir'],
            [/^已换视频，镜像字幕记录重新开始（上一集 (\d+) 句已清空，切集前请先导出）$/, 'Vidéo changée — enregistrement miroir relancé ($1 lignes de la vidéo précédente effacées ; exportez avant de changer)'],
            [/^还没记录到可用字幕：先勾选并播放一段，再导出$/, 'Rien d’enregistré — activez, lisez un moment, puis exportez'],
            [/^导出失败：(.*)$/, 'Échec de l’export : $1'],
            [/^已导出 (\d+) 句字幕：(.*)$/, '$1 lignes exportées : $2'],
            [/^自动搜索需要先在面板填 OpenSubtitles API Key$/, 'La recherche auto nécessite une clé API OpenSubtitles dans le panneau'],
            [/^已自动打开(.*)搜索$/, 'Recherche $1 ouverte'],
            [/^浏览器拦截了自动打开，请点“打开字幕站搜索”$/, 'Le navigateur a bloqué l’ouverture — touchez « Ouvrir la recherche »'],
            [/^当前管理器未开放跨站请求，请改用「本地外挂字幕」选文件$/, 'Ce gestionnaire bloque les requêtes inter-sites — utilisez « Sous-titres locaux »'],
            [/^当前管理器未开放跨站请求$/, 'Ce gestionnaire bloque les requêtes inter-sites'],
            [/^正在获取字幕…$/, 'Récupération des sous-titres…'],
            [/^下载失败：HTTP (\d+)$/, 'Échec du téléchargement : HTTP $1'],
            [/^压缩包里没找到字幕文件$/, 'Aucun fichier de sous-titres dans l’archive'],
            [/^没解析到字幕条目$/, 'Aucune entrée de sous-titres analysée'],
            [/^已加载 (\d+) 条字幕$/, '$1 entrées chargées'],
            [/^字幕解析失败$/, 'Échec de l’analyse des sous-titres'],
            [/^下载失败：网络或站点限制$/, 'Échec du téléchargement : réseau ou restriction du site'],
            [/^下载超时$/, 'Délai de téléchargement dépassé'],
            [/^先在面板里填 OpenSubtitles API Key$/, 'Renseignez d’abord la clé API OpenSubtitles dans le panneau'],
            [/^正在搜索 OpenSubtitles…$/, 'Recherche sur OpenSubtitles…'],
            [/^搜索失败：(.*)$/, 'Échec de la recherche : $1'],
            [/^申请下载链接…$/, 'Demande du lien de téléchargement…'],
            [/^没拿到下载地址$/, 'Aucun lien de téléchargement reçu'],
            [/^已加载，今日剩余 (\d+) 次$/, 'Chargé — $1 téléchargements restants aujourd’hui'],
            [/^下载失败：(.*)$/, 'Échec du téléchargement : $1'],
            [/^已清除本地字幕$/, 'Sous-titre local retiré'],
            [/^角标已锁定：面板里点「锁定角标」解锁后可拖动$/, 'Badge verrouillé — déverrouillez-le dans le panneau pour le déplacer'],
            [/^打开面板失败：(.*)$/, 'Échec de l’ouverture du panneau : $1'],
            [/^先填剧名$/, 'Saisissez d’abord un titre'],
            [/^请填 http\(s\) 直链$/, 'Saisissez un lien direct http(s)'],
            [/^读取文件失败$/, 'Échec de lecture du fichier'],
            [/^开始记录镜像字幕，播完点「导出 \.srt」$/, 'Enregistrement miroir démarré — touchez « Exporter .srt » à la fin'],
            [/^已停止记录镜像字幕（已有记录仍可导出）$/, 'Enregistrement arrêté (les entrées existantes restent exportables)'],
            [/^还没有记录$/, 'Rien d’enregistré'],
            [/^已清空镜像字幕记录$/, 'Enregistrements miroir effacés'],
            [/^已锁定，滑动无效$/, 'Verrouillé — curseur inactif'],
            [/^已解锁，可调节$/, 'Déverrouillé — réglable'],
            [/^字幕将压进底部黑条（无黑边时仍按距底部 %）$/, 'Les sous-titres iront dans la bande noire (sans bande : le % depuis le bas s’applique)'],
            [/^只保留中文字幕：其它语言的行已隐藏$/, 'Chinois uniquement — autres langues masquées'],
            [/^已恢复显示全部语言的字幕$/, 'Toutes les langues sont réaffichées'],
            [/^字幕已改到进度条下方显示（(.*)），可用「位置微调」继续上下挪$/, 'Sous-titres déplacés sous la barre de progression ($1) ; utilisez « Ajustement fin » pour les décaler'],
            [/^已恢复播放器内定位$/, 'Retour dans le lecteur'],
            [/^已还原原始画面比例（黑边回来）$/, 'Format d’origine restauré (bandes de retour)'],
            [/^当前没有可去除的黑边，去黑边不生效$/, 'Aucune bande noire à rogner — rien ne change'],
            [/^已去除上下黑边：画面铺满，左右两侧会被裁掉$/, 'Bandes haut/bas rognées — les côtés sont coupés'],
            [/^已去除左右黑边：画面铺满，上下两侧会被裁掉$/, 'Bandes gauche/droite rognées — le haut/bas est coupé'],
            [/^已裁切黑边：画面铺满全屏$/, 'Bandes rognées — l’image remplit l’écran'],
            [/^已显示页面悬浮按钮$/, 'Bouton flottant affiché'],
            [/^已隐藏页面悬浮按钮（仍可用菜单打开面板）$/, 'Bouton flottant masqué (le menu ouvre toujours le panneau)'],
            [/^悬浮按钮位置已锁定$/, 'Position du bouton flottant verrouillée'],
            [/^悬浮按钮已解锁，可拖动调整位置$/, 'Bouton flottant déverrouillé — faites-le glisser'],
            [/^已显示外挂状态角标（全屏时）$/, 'Badge d’état affiché (plein écran)'],
            [/^已隐藏外挂状态角标$/, 'Badge d’état masqué'],
            [/^外挂状态角标已锁定$/, 'Badge verrouillé'],
            [/^外挂状态角标已解锁，全屏时可拖动$/, 'Badge déverrouillé — déplaçable en plein écran'],
            [/^已启用按站配置：(.*)$/, 'Réglages par site activés : $1'],
            [/^已关闭按站配置，本站在用全局设置$/, 'Réglages par site désactivés — ce site utilise les réglages globaux'],
            [/^已移出白名单：(.*)$/, 'Retiré de la liste blanche : $1'],
            [/^没有识别到有效域名$/, 'Aucun domaine valide reconnu'],
            [/^已加入 (\d+) 个站点（刷新后对已打开的页面完全生效）$/, '$1 site(s) ajouté(s) — rafraîchissez les pages ouvertes'],
            [/^已导入 (\d+) 个站点（刷新后生效）$/, '$1 site(s) importé(s) — rafraîchissez pour appliquer'],
            [/^这些站点已在名单里$/, 'Ces sites sont déjà dans la liste'],
            [/^白名单为空$/, 'La liste blanche est vide'],
            [/^已导出 (\d+) 个站点$/, '$1 site(s) exporté(s)'],
            [/^已保存$/, 'Enregistré'],
            [/^已恢复默认$/, 'Réglages par défaut restaurés'],
        ],
    };

    function localizeToast(msg) {
        if (!msg || uiLang === 'zh') return msg;
        const rules = TOAST_I18N[uiLang];
        if (!rules) return msg;
        const text = String(msg);
        for (let i = 0; i < rules.length; i++) {
            const re = rules[i][0];
            if (re.test(text)) return text.replace(re, rules[i][1]);
        }
        return text;
    }

    /** 切语言：先存偏好，再原地重刷面板文案（不重建 DOM、不动字幕配置；面板没开就下次打开生效） */
    function setLang(code) {
        const next = LANGS.indexOf(code) >= 0 ? code : 'zh';
        if (next === uiLang) return;
        uiLang = next;
        saveLang(next);
        try { refreshPanelLangUi(); } catch (e) { /* ignore */ }
    }

    // ============ 备份 / 恢复（v1.3.35） ============
    // 配置是单键 JSON，直接连值一起导出；导入整份覆盖后刷新页面生效。
    const BACKUP_SCRIPT = 'video-subtitle-adjust';

    function vsaBackupVersion() {
        try { return (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || ''; } catch (e) { return ''; }
    }

    // 打包当前真实已保存的配置（读油猴存储，不是面板默认值）；云存储上传也用它
    function vsaBackupPayload() {
        let raw = null;
        try { raw = (typeof GM_getValue === 'function' ? GM_getValue(STORAGE_KEY, null) : null) || localStorage.getItem(STORAGE_KEY); } catch (e) {}
        let cfg = null;
        try { cfg = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : null; } catch (e) { cfg = null; }
        if (!cfg) cfg = Object.assign({}, config);
        return {
            __backup: true,
            script: BACKUP_SCRIPT,
            version: vsaBackupVersion(),
            exportedAt: new Date().toISOString(),
            data: cfg,
            sites: siteOverrides || {},
        };
    }

    // 应用一份备份文本（文件导入与云恢复共用）：整份覆盖配置后刷新页面
    function vsaApplyBackupText(text) {
        const obj = JSON.parse(text);
        const data = (obj && obj.__backup && obj.data) ? obj.data : obj;
        if (!data || typeof data !== 'object') throw new Error('bad');
        config = Object.assign({}, DEFAULTS, data, { perSite: config.perSite });
        if (obj && obj.sites && typeof obj.sites === 'object') {
            siteOverrides = obj.sites;
            writeSiteOverrides(siteOverrides);
        }
        saveConfig();
        return true;
    }

    function vsaExportBackup() {
        const blob = new Blob([JSON.stringify(vsaBackupPayload(), null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `subtitle-adjust-backup-${Date.now()}.json`;
        a.click();
        setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) {} }, 1500);
        toast('已导出当前配置');
    }

    function vsaImportBackupFile(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                vsaApplyBackupText(ev.target.result);
                toast('已恢复配置，页面将刷新生效');
                setTimeout(() => location.reload(), 600);
            } catch (err) {
                alert('备份文件无效');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    }

    // ============ 云存储（WebDAV 直传，v12.7.0.1.18）============
    // 与「多引擎搜索」同一套做法：只认一个支持 PUT/GET 的地址（坚果云 WebDAV 的文件链接等），
    // 用户名 / 口令走 Basic 认证；键名特意不带 video_subtitle_adjust 前缀，口令不会被顺手导出。
    const CLOUD_SYNC_KEY = 'vsa_cloud_sync';

    function vsaCloudRead() {
        const s = { url: '', user: '', pass: '' };
        try {
            let raw = null;
            try { raw = (typeof GM_getValue === 'function' ? GM_getValue(CLOUD_SYNC_KEY, null) : null); } catch (e) {}
            if (!raw) raw = localStorage.getItem(CLOUD_SYNC_KEY);
            const o = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : null;
            if (o && typeof o === 'object') {
                s.url = String(o.url || '');
                s.user = String(o.user || '');
                s.pass = String(o.pass || '');
            }
        } catch (e) {}
        return s;
    }

    function vsaCloudWrite(url, user, pass) {
        const raw = JSON.stringify({ url: url || '', user: user || '', pass: pass || '' });
        try { if (typeof GM_setValue === 'function') GM_setValue(CLOUD_SYNC_KEY, raw); } catch (e) {}
        try { localStorage.setItem(CLOUD_SYNC_KEY, raw); } catch (e) {}
    }

    function vsaCloudB64(str) {
        try { return btoa(unescape(encodeURIComponent(String(str || '')))); }
        catch (e) { try { return btoa(String(str || '')); } catch (e2) { return ''; } }
    }

    // GM_xmlhttpRequest 包一层：带超时与失败原因，绕开页面 CSP 对跨域请求的限制
    function vsaCloudReq(opts) {
        return new Promise(function (resolve) {
            if (typeof GM_xmlhttpRequest !== 'function') { resolve({ ok: false, err: '当前管理器未开放跨站请求' }); return; }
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

    function vsaCloudHeaders(user, pass) {
        const h = { 'Content-Type': 'application/json; charset=utf-8' };
        if (user) h.Authorization = 'Basic ' + vsaCloudB64(user + ':' + pass);
        return h;
    }


    function vsaVisible(el) {
        if (!el) return false;
        try {
            if (el.getClientRects && el.getClientRects().length === 0) return false;
            const cs = window.getComputedStyle ? getComputedStyle(el) : null;
            if (cs && (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0)) return false;
            return true;
        } catch (e) { return true; }
    }

    function vsaBigEnough(el, minW, minH, ratio) {
        if (!vsaVisible(el)) return false;
        try {
            const r = el.getBoundingClientRect();
            if (r.width < minW || r.height < minH) return false;
            const vp = (window.innerWidth || 0) * (window.innerHeight || 0);
            if (!vp) return true;
            return (r.width * r.height) >= vp * (ratio || 0.05);
        } catch (e) { return true; }
    }

    // ===== 帧内判定（对齐剧集脚本：两层解析站 / 跨域帧 / 壳帧识别） =====
    function vsaIsInPlayerFrame() {
        try { return window.top !== window.self; } catch (e) { return true; }
    }

    // 本帧是否自带真实播放器表面（video / 常见播放器容器）
    function vsaHasPlayerSurface() {
        try {
            return !!document.querySelector('video, .dplayer, .artplayer, .art-video-player, .jwplayer, .plyr, .video-js, .MacPlayer, .hl-player-wrap, .xgplayer, .yzmplayer, .player-box, #movie_player, .html5-video-player, .iqp-player, .iqp-player-container, #flashbox, .txp-player, [class*="txp-player"], [class*="iqp-player"], .nplayer, .ckplayer, .prism-player, .vcp-player, .tcplayer, .mui-player, .fluid_video_wrapper');
        } catch (e) { return false; }
    }

    // 通用识别「本帧是不是播放器帧」：路径带 /Player/、帧内有播放器表面、或在父页里铺得够大
    function vsaLooksLikePlayerFrame() {
        try { if (window.top === window.self) return false; } catch (e) { /* 跨域按帧内继续 */ }
        try {
            if (/\/Player\//i.test(location.pathname || '')) return true;
            if (vsaHasPlayerSurface()) return true;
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

    // 纯中转壳帧：自己不渲染 video（video 在更深一层解析帧里）
    function vsaIsPureShellFrame() {
        try { if (window.top === window.self) return false; } catch (e) { /* 跨域按帧内继续 */ }
        if (vsaHasPlayerSurface()) return false;
        try { if (/\/Player\//i.test(location.pathname || '')) return true; } catch (e) {}
        try { if (document.querySelectorAll('iframe').length > 0) return true; } catch (e) {}
        return false;
    }

    // 跨域帧：能否访问父文档（抛错即跨域）。顶层/同源返回 true。
    function vsaParentDocAccessible() {
        if (!vsaIsInPlayerFrame() || !window.frameElement) return true;
        try { void window.parent.document; return true; } catch (e) { return false; }
    }

    // 本帧文档自身是否有 video
    function vsaOwnDocHasVideo() {
        try { return !!document.querySelector('video'); } catch (e) { return false; }
    }

    function vsaOwnDocHasPlayerSurface() {
        return vsaOwnDocHasVideo() || vsaHasPlayerSurface();
    }

    // 本帧是否正处于父页原生全屏（fullscreenElement === 本 iframe）
    function vsaParentShowsFrameFullscreen() {
        try {
            if (!vsaIsInPlayerFrame() || !window.frameElement) return false;
            const pd = window.parent.document;
            const fsEl = pd.fullscreenElement || pd.webkitFullscreenElement ||
                pd.mozFullScreenElement || pd.msFullscreenElement || null;
            return !!fsEl && fsEl === window.frameElement;
        } catch (e) { return false; }
    }

    // 帧内当前是否全屏：本帧原生全屏 / 父页把本 iframe 全屏 / video webkit 全屏。
    function vsaFrameLocalFullscreenActive() {
        if (vsaParentShowsFrameFullscreen()) return true;
        try {
            if (document.fullscreenElement || document.webkitFullscreenElement ||
                document.mozFullScreenElement || document.msFullscreenElement) return true;
            const vids = document.getElementsByTagName('video');
            for (let i = 0; i < vids.length; i++) {
                if (vids[i].webkitDisplayingFullscreen) return true;
            }
        } catch (e) {}
        return false;
    }

    function hasVideo() {
        // 只看「真的在用的播放器」：可见、有尺寸、已装载媒体。
        // 首页 / 详情页的隐藏壳子、卡片上的悬停预览小视频都不再算命中。
        try {
            const list = document.querySelectorAll('video');
            for (let i = 0; i < list.length; i++) {
                const v = list[i];
                if (v.muted && v.loop && !v.controls) continue;
                let okSize = vsaBigEnough(v, 200, 112, 0.08);
                if (!okSize) {
                    try {
                        const r = v.getBoundingClientRect();
                        if (r.height >= 220 && r.width >= 120 && r.height > r.width * 1.15) okSize = true;
                    } catch (e) {}
                }
                if (!okSize) continue;
                if (v.currentSrc || v.getAttribute('src') || (v.duration > 0) || v.readyState > 0) return true;
            }
        } catch (e) { /* ignore */ }
        // 播放器容器兜底：<video> 还没注入时也能认出来，但必须可见且够大
        try {
            const box = document.querySelector('.artplayer, .art-video-player, .dplayer, .jwplayer, .plyr, .video-js, .vjs-tech, .xgplayer, .yzmplayer, #movie_player, .html5-video-player, .MacPlayer, #player-con, #playleft, .hl-player-wrap, #m-player, .player-box, .iqp-player, .iqp-player-container, #flashbox, .txp-player, [class*="txp-player"], .nplayer, .ckplayer, .prism-player, .vcp-player, .tcplayer, .mui-player, .fluid_video_wrapper');
            if (vsaBigEnough(box, 240, 130, 0.08)) return true;
        } catch (e) { /* ignore */ }
        return false;
    }

    /* ---------- 在场守卫：没有播放器时收起悬浮钮与设置面板 ---------- */

    function ensureNoPlayerStyle() {
        if (document.getElementById('vsa-no-player-style')) return;
        const s = document.createElement('style');
        s.id = 'vsa-no-player-style';
        s.textContent = 'html.vsa-no-player #' + FAB_ID + ',html.vsa-no-player #' + PANEL_ID + '{display:none!important}';
        try { (document.head || document.documentElement).appendChild(s); } catch (e) {}
    }

    function installPresenceGuard() {
        ensureNoPlayerStyle();
        if (window.__vsaPresenceTimer) return;
        let miss = 0;
        let on = true;
        let had = false;
        window.__vsaPresenceTimer = setInterval(() => {
            if (document.fullscreenElement) { miss = 0; return; }
            if (hasVideo()) {
                miss = 0; had = true;
                if (!on) { on = true; try { document.documentElement.classList.remove('vsa-no-player'); } catch (e) {} }
                return;
            }
            miss++;
            if (miss >= 2 && on) {
                on = false;
                try { document.documentElement.classList.add('vsa-no-player'); } catch (e) {}
                if (had) { try { if (isPanelOpen() && closePanel) closePanel(); } catch (e) {} }
                had = false;
            }
        }, 1500);
    }

    /**
     * 多 video 页面（聚合页、带预览的播放页）里挑真正该挂字幕的那个：
     * 优先正在播放的，其次可见面积最大的；都没有再退回列表第一个。
     */
    function pickVideo() {
        const list = Array.from(document.querySelectorAll('video'));
        if (!list.length) return null;
        const rectOf = (v) => { try { return v.getBoundingClientRect(); } catch (e) { return { width: 0, height: 0 }; } };
        const visible = list.filter((v) => { const r = rectOf(v); return r.width > 40 && r.height > 40; });
        const pool = visible.length ? visible : list;
        const playing = pool.find((v) => !v.paused && !v.ended && v.readyState > 2);
        if (playing) return playing;
        return pool.slice().sort((a, b) => {
            const ra = rectOf(a); const rb = rectOf(b);
            return (rb.width * rb.height) - (ra.width * ra.height);
        })[0];
    }

    function isFullscreen() {
        // 本帧原生全屏 / 父页把本 iframe 全屏 / video webkit 全屏（对齐剧集脚本帧内判定）
        if (typeof vsaFrameLocalFullscreenActive === 'function' && vsaFrameLocalFullscreenActive()) return true;
        if (document.fullscreenElement || document.webkitFullscreenElement) return true;
        try {
            if (document.webkitIsFullScreen === true || document.msFullscreenElement) return true;
        } catch (e) {}
        // video 本身 webkit 全屏（移动端 / 部分站点）
        try {
            const vids = document.getElementsByTagName('video');
            for (let i = 0; i < vids.length; i++) {
                if (vids[i].webkitDisplayingFullscreen) return true;
            }
        } catch (e) {}
        // 部分站「网页全屏」（伪全屏）
        const cls = (document.documentElement.className + ' ' + (document.body && document.body.className || '')).toLowerCase();
        if (/player-full|is-fullscreen|bpx-player-full|web-fullscreen|page-fullscreen|full-mode|isfullscreen|ytp-fullscreen|dplayer-fulled|art-fullscreen|iqp-fullscreen|iqp-web-fullscreen|txp-fullscreen|xgplayer-is-fullscreen|xgplayer-fullscreen|nplayer-full|prism-fullscreen|ck-fullscreen/.test(cls)) return true;
        // 播放器容器占满视口（且贴边）才算全屏；只比视口大但偏移的不算
        const v = pickVideo();
        if (v) {
            const r = v.getBoundingClientRect();
            const flush = Math.abs(r.left) <= 2 && Math.abs(r.top) <= 2;
            if (flush && r.width >= window.innerWidth * 0.95 && r.height >= window.innerHeight * 0.9) return true;
        }
        return false;
    }

    // ===== 全屏兼容：站点把 <video> 本身送进全屏时，改由它的播放器容器全屏 =====
    // 原生全屏只渲染 fullscreenElement 自身：<video> 不渲染子节点、兄弟节点也留在下层，
    // 于是挂在 body / documentElement 的剧名、时间条、字幕面板全部不可见（央视频等站点即如此）。
    const FS_REQUEST_API = ['requestFullscreen', 'webkitRequestFullscreen', 'webkitRequestFullScreen', 'mozRequestFullScreen', 'msRequestFullscreen'];
    const FS_NO_CHILD_TAGS = { VIDEO: 1, AUDIO: 1, CANVAS: 1, IMG: 1, IFRAME: 1, OBJECT: 1, EMBED: 1, INPUT: 1, BR: 1, HR: 1, SOURCE: 1, TRACK: 1, AREA: 1, COL: 1, META: 1, LINK: 1 };

    function fsHostFor(video) {
        if (!video) return null;
        try {
            const known = video.closest && video.closest(
                '.artplayer, .art-video-player, [class*="artplayer"], .dplayer, .jwplayer, .plyr, .video-js, .yzmplayer, .MacPlayer, .hl-player-wrap, .player-box, .iqp-player, .iqp-player-container, #flashbox, .txp-player, [class*="txp-player"], .nplayer, .ckplayer, .prism-player, .vcp-player, .xgplayer, .mui-player, .fluid_video_wrapper'
            );
            if (known && known !== document.body && known !== document.documentElement) return known;
        } catch (e) {}
        let p = video.parentElement;
        let first = null;
        for (let i = 0; p && i < 8; i++) {
            if (p === document.body || p === document.documentElement) break;
            if (!FS_NO_CHILD_TAGS[p.tagName]) {
                if (!first) first = p;
                const mark = ((p.id || '') + ' ' + (typeof p.className === 'string' ? p.className : '')).toLowerCase();
                if (/player|video|txp_|h5player|artplayer|art-video/.test(mark)) return p;
            }
            p = p.parentElement;
        }
        return first;
    }

    // 原生全屏落在 <video> 时浮层/外挂字幕看不见：退出后改由 ArtPlayer 等容器全屏
    let __vsaFsRecovering = false;
    function recoverVideoFullscreenHost() {
        if (__vsaFsRecovering) return false;
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement ||
            document.mozFullScreenElement || document.msFullscreenElement || null;
        if (!fsEl || !FS_NO_CHILD_TAGS[fsEl.tagName]) return false;
        const video = fsEl.tagName === 'VIDEO' ? fsEl : document.querySelector('video');
        const host = fsHostFor(video);
        if (!host || host === fsEl) return false;
        __vsaFsRecovering = true;
        const exitFn = document.exitFullscreen || document.webkitExitFullscreen ||
            document.mozCancelFullScreen || document.msExitFullscreen;
        const reqFn = host.requestFullscreen || host.webkitRequestFullscreen ||
            host.webkitRequestFullScreen || host.mozRequestFullScreen || host.msRequestFullscreen;
        const done = () => { setTimeout(() => { __vsaFsRecovering = false; }, 900); };
        try {
            const p = exitFn ? exitFn.call(document) : null;
            const go = () => {
                try { if (reqFn) reqFn.call(host); } catch (e) {}
                done();
            };
            if (p && typeof p.then === 'function') p.then(go).catch(go);
            else setTimeout(go, 30);
            return true;
        } catch (e) {
            done();
            return false;
        }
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

    // 全屏元素存在时，面板 / 悬浮入口 / toast 必须搬进 top layer 的那棵子树，否则不可见

    function findWebFullscreenHost() {
        try {
            const dp = document.querySelector('.dplayer.dplayer-fulled, .dplayer-fulled');
            if (dp) return dp;
        } catch (e) {}
        const sels = [
            '.iqp-player.iqp-fullscreen', '.iqp-player.iqp-web-fullscreen',
            '.iqp-player-container.iqp-fullscreen', '.iqp-fullscreen',
            '.iqp-player', '.iqp-player-container', '#flashbox',
            '.txp-player', '[class*="txp-player"]',
            '#player', '.player-container', '.playBox-area', '.player-wrap',
            '#movie_player', '.html5-video-player',
            '.xgplayer', '.nplayer', '.ckplayer', '.prism-player', '.vcp-player', '.fluid_video_wrapper',
        ];
        for (let i = 0; i < sels.length; i++) {
            try {
                const el = document.querySelector(sels[i]);
                if (!el || el === document.body || el === document.documentElement) continue;
                const cls = String(el.className || '') + ' ' + String(el.id || '');
                if (/(^|[\s_-])(fullscreen|fullscreened|full-screen|is-fullscreen|web-fullscreen|page-fullscreen|iqp-fullscreen|iqp-web-fullscreen)([\s_-]|$)/i.test(cls)) return el;
                try {
                    const r = el.getBoundingClientRect();
                    const vw = window.innerWidth || 0, vh = window.innerHeight || 0;
                    if (vw > 200 && vh > 200 && r.width >= vw * 0.92 && r.height >= vh * 0.92
                        && /iqp-player|flashbox|txp-player|player-container|playBox|html5-video-player|xgplayer|nplayer/i.test(cls)) return el;
                } catch (e2) {}
            } catch (e) {}
        }
        return null;
    }

    function getUiHost() {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement
            || document.mozFullScreenElement || document.msFullscreenElement;
        if (fsEl && fsEl !== document.documentElement && fsEl !== document.body
            && !FS_NO_CHILD_TAGS[fsEl.tagName]) return fsEl;
        try {
            const web = findWebFullscreenHost();
            if (web) return web;
        } catch (e) {}
        return document.documentElement;
    }

    function mountUiChrome() {
        if (IN_FRAME) return;
        const host = getUiHost();
        [panelEl, fabEl, document.getElementById('vsa-toast'), document.getElementById('vsa-sub-state')].forEach(function (el) {
            if (!el) return;
            // 已在顶层层（popover 打开）的状态徽标不需要搬家：搬了反而会掉回全屏子树里
            try { if (el.matches(':popover-open')) return; } catch (e) { /* ignore */ }
            if (el.parentElement !== host || !el.isConnected) {
                try { host.appendChild(el); } catch (e) {}
            }
        });
    }

    /**
     * 全屏时把面板 / 悬浮钮搬进 top layer 那棵子树。
     * 原先 applyStyle 里调用的 syncToFullscreen() 根本没有定义，异常被外层 try/catch 吞掉，
     * 于是「进全屏后站点又重建了一次播放器 DOM」就没人再搬一次 —— 悬浮钮留在被丢弃的节点里，全屏下看不见。
     */
    function syncToFullscreen() {
        if (IN_FRAME) return;
        const host = getUiHost();
        try { mountUiChrome(); } catch (e) { /* ignore */ }
        if (!fabEl || !fabEl.isConnected) return;
        try {
            if (fabEl.parentElement !== host) host.appendChild(fabEl);
            // 站点常给全屏容器加 transform/overflow，fixed 的参照系会换成它，位置可能被算出界
            if (host && host !== document.documentElement) {
                const box = host.getBoundingClientRect();
                if (box.width > 0 && box.height > 0) {
                    const now = fabEl.getBoundingClientRect();
                    const outY = now.top < box.top - 1 || now.bottom > box.bottom + 1;
                    const outX = now.left < box.left - 1 || now.right > box.right + 1;
                    if (outY) {
                        fabEl.style.setProperty('top', Math.round(box.height / 2 - 23) + 'px', 'important');
                        fabEl.style.setProperty('bottom', 'auto', 'important');
                    }
                    if (outX) {
                        fabEl.style.setProperty('right', '12px', 'important');
                        fabEl.style.removeProperty('left');
                    }
                }
            }
        } catch (e) { /* ignore */ }
    }

    /** 位置微调：正值 = 继续下移（0..150），负值 = 上移（0..-30）。统一在这里取，别在各处再算一遍符号 */
    function bottomOffsetPx() {
        return Math.max(-30, Math.min(150, Math.round(Number(config.bottomOffset) || 0)));
    }

    /** 参照视口宽/高：读不到时兜底文档尺寸，再不行用 1200×720 基准，避免除零 */
    function viewportWidth() {
        return window.innerWidth || document.documentElement.clientWidth || 1200;
    }
    function viewportHeight() {
        return window.innerHeight || document.documentElement.clientHeight || 720;
    }

    /** 当前生效字号：非全屏且单独设了「非全屏字号」时用它，否则用主字号；自适应开启时按视口收缩 */
    function effectiveFontSize() {
        const main = Math.max(10, Math.min(100, Number(config.fontSize) || 22));
        const win = Number(config.fontSizeWindow) || 0;
        let base = (win > 0 && !isFullscreen()) ? Math.max(10, Math.min(100, win)) : main;
        if (config.adaptiveFontSize) {
            const scale = Math.min(1, viewportWidth() / 1200, viewportHeight() / 720);
            base = Math.max(10, Math.round(base * scale));
        }
        return base;
    }

    /** 把面板配置折算成一组样式值：站点字幕与本地外挂字幕共用同一套口径 */
    function styleVars() {
        const fs = effectiveFontSize();
        const fw = config.fontWeight || 600;
        const color = config.color || '#ffffff';
        const stroke = config.strokeColor || '#000000';
        const sw = Math.max(0, Number(config.strokeWidth) || 0);
        const bgA = Math.max(0, Math.min(1, Number(config.bgOpacity) || 0));
        const bg = hexToRgba(config.bgColor || '#000000', bgA);
        const bottom = Math.max(0, Math.min(40, Number(config.bottom) || 12));
        const op = Math.max(0.2, Math.min(1, Number(config.opacity) || 1));
        const ls = Number(config.letterSpacing) || 0;
        const lh = Number(config.lineHeight) || 1.35;
        const maxW = Math.max(40, Math.min(100, Number(config.maxWidth) || 90));

        const shadows = [];
        if (sw > 0) {
            const steps = [
                [sw, 0], [-sw, 0], [0, sw], [0, -sw],
                [sw, sw], [sw, -sw], [-sw, sw], [-sw, -sw],
            ];
            for (const [x, y] of steps) shadows.push(`${x}px ${y}px 0 ${stroke}`);
            shadows.push(`0 0 ${Math.max(2, sw * 2)}px ${stroke}`);
        }
        const textShadow = shadows.length ? shadows.join(', ') : 'none';
        return { fs, fw, color, bg, bottom, op, ls, lh, maxW, textShadow };
    }

    /** 生成同时覆盖 ::cue 与常见播放器字幕节点的 CSS（分站点，避免误伤控件） */
    function buildCSS() {
        const { fs, fw, color, textShadow, bg, bottom, op, ls, lh, maxW } = styleVars();
        // 外挂在用时加深不透明度，便于盖住硬字幕；无外挂时仍用面板设定值
        const localOp = (typeof localCues !== 'undefined' && localCues && localCues.length)
            ? Math.max(op, 0.95)
            : op;

        // 本地外挂字幕覆盖层：独立于站点字幕，样式与本脚本同一口径；关闭样式覆盖时也保留可读
        // 使用外挂时通过 [data-vsa-localhide] / html.vsa-local-on 隐藏站点软字幕与原生 cue
        const localSub = `
#vsa-local-sub {
    position: fixed; z-index: 2147483644; pointer-events: none; display: none;
}
#vsa-local-sub .vsa-sub-line {
    position: absolute; left: 50%; bottom: ${bottom}%; transform: translateX(-50%);
    width: max-content; max-width: ${maxW}%;
    text-align: center; white-space: pre-line;
    font-size: ${fs}px !important;
    font-weight: ${fw} !important;
    color: ${color} !important;
    text-shadow: ${textShadow} !important;
    opacity: ${localOp} !important;
    line-height: ${lh} !important;
    letter-spacing: ${ls}px !important;
    background: ${bg} !important;
    border-radius: 4px !important;
    padding: 2px 8px !important;
}
[data-vsa-localhide="1"] {
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
    display: none !important;
}
[data-vsa-iqhide="1"] {
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
    display: none !important;
}
html.vsa-local-on video::-webkit-media-text-track-display,
html.vsa-local-on video::-webkit-media-text-track-container {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
}
html.vsa-local-on video::cue {
    opacity: 0 !important;
    color: transparent !important;
}
/* YouTube / m.youtube：外挂时整棵 caption 树隐藏（含电影页 IMSC、滚动字幕） */
html.vsa-local-on .ytp-caption-window-container,
html.vsa-local-on .ytp-caption-window,
html.vsa-local-on .ytp-caption-window-bottom,
html.vsa-local-on .ytp-caption-window-top,
html.vsa-local-on .ytp-caption-window-rollup,
html.vsa-local-on .ytp-caption-window-scroll,
html.vsa-local-on .ytp-caption-window-imsc,
html.vsa-local-on .caption-window,
html.vsa-local-on .caption-window-imsc,
html.vsa-local-on .caption-window-container,
html.vsa-local-on .ytp-caption-segment,
html.vsa-local-on .caption-visual-line,
html.vsa-local-on .captions-text,
html.vsa-local-on .html5-video-player .ytp-caption-window-container,
html.vsa-local-on .html5-video-player .ytp-caption-window,
html.vsa-local-on .html5-video-player .caption-window {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
}
`.trim();

        // 「进度条下方」覆盖层：挂在 body 上，绕开播放器的 overflow/层级裁剪
        const iqMirrorCss = `
#vsa-iq-mirror {
    position: fixed; z-index: 2147483643; pointer-events: none; display: none;
    box-sizing: border-box; text-align: center;
}
#vsa-iq-mirror .vsa-iq-line {
    display: inline-block; max-width: 96%;
    white-space: pre-line; text-align: center;
    font-size: ${fs}px !important;
    font-weight: ${fw} !important;
    color: ${color} !important;
    text-shadow: ${textShadow} !important;
    opacity: ${op} !important;
    line-height: ${lh} !important;
    letter-spacing: ${ls}px !important;
    background: ${bg} !important;
    border-radius: 4px !important;
    padding: 2px 10px !important;
    /* 多行片头/标签墙最多显示约两行，避免覆盖层顶到画面中央 */
    max-height: calc(${fs}px * ${lh} * 2.35 + 8px) !important;
    overflow: hidden !important;
}
`.trim();

        if (!config.enabled) {
            return `/* vsa disabled */\n\n${localSub}\n\n${iqMirrorCss}`;
        }
        if (config.fullscreenOnly && !isFullscreen()) {
            return `/* vsa idle: fullscreen only */\n\n${localSub}\n\n${iqMirrorCss}`;
        }

        const textProps = `
    font-size: ${fs}px !important;
    font-weight: ${fw} !important;
    color: ${color} !important;
    text-shadow: ${textShadow} !important;
    opacity: ${op} !important;
    line-height: ${lh} !important;
    letter-spacing: ${ls}px !important;
`.trim();

        // 底部黑条内定位：有黑边时给字幕容器算 px 底距（放不下就退回「距底部 %」）
        const curVideo = pickVideo();
        const barPx = config.letterbox ? barHeight(curVideo, curVideo) : 0;
        const estLineH = fs * (Number(lh) || 1.35) * 1.15 + 6;
        const inBarPx = barPx > 8 ? Math.max(2, Math.round((barPx - estLineH) / 2)) : 0; // 放不进就贴黑条下沿，别退回画面中央
        // 位置微调：正值下移 → 底距减小
        const bottomOffPx = bottomOffsetPx();
        const subBottom = inBarPx
            ? Math.max(-150, inBarPx - bottomOffPx) + 'px'
            : (bottomOffPx ? `calc(${bottom}% ${bottomOffPx > 0 ? '-' : '+'} ${Math.abs(bottomOffPx)}px)` : bottom + '%');

        // 文本排版（不含 opacity：逐行透明度由播放器自己控制，强制覆盖会让多行同时显示/互相遮挡）
        const textTypo = `
    font-size: ${fs}px !important;
    font-weight: ${fw} !important;
    color: ${color} !important;
    text-shadow: ${textShadow} !important;
    line-height: ${lh} !important;
    letter-spacing: ${ls}px !important;
`.trim();

        const boxBg = `
    background: ${bg} !important;
    border-radius: 4px !important;
    padding: 2px 8px !important;
`.trim();

        // —— 原生 WebVTT ——
        const nativeCue = `
video::cue {
    ${textProps}
    background: ${bg} !important;
}
video::-webkit-media-text-track-display {
    font-size: ${fs}px !important;
    max-width: ${maxW}% !important;
}
video::-webkit-media-text-track-container {
    bottom: ${subBottom} !important;
}
`.trim();

        // —— Bilibili（2024–2026 bpx + bili-subtitle-x；定位层已拆到 panel-position）——
        const bilibili = `
/* B站字幕定位层（新版真正控制 bottom 的是 panel-position） */
.bpx-player-subtitle-panel-position,
.bpx-player-subtitle-panel-position[data-position="bottom"],
.bpx-player-container .bpx-player-subtitle-panel-position,
.bpx-player-subtitle-wrap,
.bpx-player-subtitle-area,
.bpx-player-subtitle-panel,
.bilibili-player-video-subtitle,
.bili-subtitle-x-subtitle-panel,
.subtitle-position {
    bottom: ${subBottom} !important;
    margin-bottom: 0 !important;
    max-width: ${maxW}% !important;
    left: 50% !important;
    right: auto !important;
    transform: translateX(-50%) !important;
    width: auto !important;
}
/* 网页全屏 / 原生全屏下同样生效 */
.bpx-player-container[data-screen="web"] .bpx-player-subtitle-panel-position,
.bpx-player-container[data-screen="full"] .bpx-player-subtitle-panel-position,
.bpx-player-container[data-screen="web"] .bpx-player-subtitle-panel,
.bpx-player-container[data-screen="full"] .bpx-player-subtitle-panel {
    bottom: ${subBottom} !important;
    margin-bottom: 0 !important;
}
/* B站字幕文字（国内 bilibili.com + 国际 bilibili.tv 同系 bpx） */
.bpx-player-subtitle-panel-text,
.bpx-player-subtitle-panel-text span,
.bilibili-player-video-subtitle span,
span.bili-subtitle-x-subtitle-panel-text,
.bili-subtitle-x-subtitle-panel-text,
.bpx-player-subtitle-wrap span,
.bpx-player-subtitle-panel span,
.bpx-player-subtitle-track span,
.bpx-player-subtitle-panel-text-wrap,
.bpx-player-subtitle-panel-text-wrap span {
    ${textProps}
    ${boxBg}
    white-space: pre-wrap !important;
}
`.trim();

        // —— YouTube ——
        // 只动文字样式 + 可选 bottom；不要改 left/width/transform。
        // YT 用行内 width + margin/transform 定位窗口，强行 translateX(-50%)/width:auto 会把 CC 挤出画面（表现为「不显示」）。
        // bottom 仍用 !important 覆盖，并在 1200ms 轮询里同步写回（YT 控制栏显隐会改 inline bottom）。
        const youtube = `
.html5-video-player .ytp-caption-window-container,
.ytp-caption-window-container,
.html5-video-player .caption-window-container {
    pointer-events: none !important;
    visibility: visible !important;
    opacity: 1 !important;
}
.html5-video-player .ytp-caption-window-bottom,
.html5-video-player .ytp-caption-window-top,
.html5-video-player .ytp-caption-window-rollup,
.html5-video-player .ytp-caption-window-scroll,
.html5-video-player .ytp-caption-window,
.html5-video-player .ytp-caption-window-imsc,
.html5-video-player .caption-window,
.html5-video-player .caption-window-imsc,
.ytp-caption-window-bottom,
.ytp-caption-window,
.ytp-caption-window-imsc,
.caption-window {
    bottom: ${subBottom} !important;
    margin-bottom: 0 !important;
    max-width: ${maxW}% !important;
    visibility: visible !important;
    opacity: 1 !important;
    /* 保留 YT 自己的 left / transform / width，避免字幕飞出可视区 */
}
.html5-video-player .ytp-caption-segment,
.html5-video-player .caption-visual-line,
.html5-video-player .captions-text,
.html5-video-player .captions-text span,
.html5-video-player .caption-window span,
.html5-video-player .ytp-caption-window span,
.html5-video-player .ytp-caption-window-imsc span,
.html5-video-player .caption-window-imsc span,
.ytp-caption-segment,
.caption-visual-line,
.ytp-caption-window-imsc .ytp-caption-segment {
    ${textTypo}
    ${boxBg}
    white-space: pre-wrap !important;
    visibility: visible !important;
    /* 不强制 opacity：留给 YT 逐行淡入，强制 1 易导致叠字或整段被站点回写藏掉 */
    /* 不强制 border-radius：多段 ytp-caption-segment 相邻时 YT 自己拼圆角，强写会拆成一截一截 */
}
`.trim();

        // —— 爱奇艺 ——
        // 定位与整体透明度由 tuneIqiyi() 按「最外层字幕层」用内联样式施加：旧写法对整棵 iqp-subtitle
        // 子树统一设 bottom/opacity，父子层偏移会叠加、逐行 opacity 被强制为 1 导致多行叠在一起互相
        // 遮挡（表现为字幕看不见/不显示），还会误伤控制栏里的字幕按钮。这里只做文本排版，且只命中文本节点。
        const iqGuard = ':not(button):not([class*="btn"]):not([class*="menu"]):not([class*="panel"]):not([class*="setting"])';
        const iqiyi = `
/* 爱奇艺国内 iqiyi.com + 国际 iq.com：iqp 同系；intl 偶发 subtitleContainer / data-player-hook */
[data-vsa-iq],
[data-vsa-iq] span,
[data-vsa-iq] p,
[data-vsa-iq] strong,
[data-vsa-iq] em,
.iqp-subtitle-text,
.iqp-subtitle-text span,
.iqp-subtitle-text p,
.iqp-subtitle${iqGuard} span,
.iqp-subtitle${iqGuard} p,
#subtitleContainer,
#subtitleContainer span,
#subtitleContainer p,
[data-player-hook="subtitles"],
[data-player-hook="subtitles"] span,
[data-player-hook="subtitles"] p,
.intl-subtitle,
.intl-subtitle span {
    ${textTypo}
}
[data-vsa-iq] span,
[data-vsa-iq] p,
.iqp-subtitle-text,
.iqp-subtitle-text span,
.iqp-subtitle${iqGuard} span,
#subtitleContainer span,
[data-player-hook="subtitles"] span,
.intl-subtitle span {
    ${boxBg}
}
/* 定位容器：避免只改文字层 bottom 无效 */
.iqp-subtitle,
#subtitleContainer,
[data-player-hook="subtitles"] {
    bottom: ${subBottom} !important;
    margin-bottom: 0 !important;
    max-width: ${maxW}% !important;
}
`.trim();

        // —— 优酷 / 腾讯 / 芒果 / 西瓜 ——
        const cnVideo = `
/* 优酷国内 youku.com + 国际 youku.tv */
.subtitle-container,
.subtitle-container span,
.youku-subtitle,
.youku-subtitle span,
.yk-subtitle,
.yk-subtitle span,
[class*="youku-subtitle"],
[class*="youku-subtitle"] span,
.h5-subtitle,
.h5-subtitle span {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
    ${textProps}
}
.subtitle-container span,
.youku-subtitle span,
.yk-subtitle span,
[class*="youku-subtitle"] span,
.h5-subtitle span { ${boxBg} }
.subtitle-container,
.youku-subtitle,
.yk-subtitle,
.h5-subtitle {
    bottom: ${subBottom} !important;
    margin-bottom: 0 !important;
    max-width: ${maxW}% !important;
}

/* 腾讯视频 / WeTV（txplayer：txp- 与 txp_；国际版另有 .intl-subtitle）
 * 定位只给容器；文字排版给叶子节点。背景只打在有字的 span/p，避免多行时整列糊成一块黑底 */
.txp-subtitles,
.txp-subtitles-container,
.txp-subtitle-container,
.txp_subtitles,
.txp_subtitles_container,
.txp_subtitle_container,
.txp-subtitle-wrap,
.txp_subtitle_wrap,
.intl-subtitle {
    bottom: ${subBottom} !important;
    margin-bottom: 0 !important;
    max-width: ${maxW}% !important;
    left: 50% !important;
    right: auto !important;
    transform: translateX(-50%) !important;
    text-align: center !important;
    background: transparent !important;
    background-color: transparent !important;
}
.txp-subtitles .txp-subtitle-text,
.txp_subtitles .txp_subtitle_text,
.txp-subtitle-text,
.txp_subtitle_text,
.intl-subtitle,
.txp-subtitles span:not([class*="btn"]):not([class*="menu"]):not([class*="control"]):not(:empty),
.txp-subtitles p:not(:empty),
.txp_subtitles span:not([class*="btn"]):not([class*="menu"]):not([class*="control"]):not(:empty),
.txp_subtitles p:not(:empty),
.intl-subtitle span:not(:empty),
.intl-subtitle p:not(:empty) {
    ${textTypo}
}
.txp-subtitles .txp-subtitle-text,
.txp_subtitles .txp_subtitle_text,
.txp-subtitle-text,
.txp_subtitle_text,
.txp-subtitles > span:not([class*="btn"]):not([class*="menu"]):not([class*="control"]):not(:empty),
.txp-subtitles > p:not(:empty),
.txp_subtitles > span:not([class*="btn"]):not([class*="menu"]):not([class*="control"]):not(:empty),
.txp_subtitles > p:not(:empty),
.intl-subtitle > span:not(:empty),
.intl-subtitle > p:not(:empty) {
    ${boxBg}
    display: inline-block !important;
}
/* WeTV 无英文字幕时挂着的 No Subtitle 占位，直接藏掉，避免盖住中文行 */
.txp-subtitles span[data-vsa-ph="1"],
.txp_subtitles span[data-vsa-ph="1"],
.txp-subtitles p[data-vsa-ph="1"],
.txp_subtitles p[data-vsa-ph="1"] {
    display: none !important;
    font-size: 0 !important;
    opacity: 0 !important;
    visibility: hidden !important;
    height: 0 !important;
    max-height: 0 !important;
    overflow: hidden !important;
    padding: 0 !important;
    margin: 0 !important;
}
/* 全站：字幕设置菜单 / 语言列表保持播放器原样，不被字幕字号/描边覆盖 */
[class*="txp-menu"] span, [class*="txp_menu"] span,
[class*="txp-panel"] span, [class*="txp_panel"] span,
[class*="txp-setting"] span, [class*="txp_setting"] span,
[class*="bpx-player-ctrl"] span, [class*="bpx-player-setting"] span,
[class*="bpx-player-panel"] span, [class*="bui-select"] span,
[class*="iqp-menu"] span, [class*="iqp-panel"] span, [class*="iqp-setting"] span,
[class*="vjs-menu"] span, [class*="vjs-menu-item"],
[class*="subtitle-menu"] span, [class*="caption-menu"] span,
[class*="lang-list"] span, [class*="language-list"] span,
[class*="setting-panel"] span, [class*="settings-panel"] span,
[role="menu"] span, [role="listbox"] span, [role="listitem"] {
    font-size: revert !important;
    font-weight: revert !important;
    color: revert !important;
    text-shadow: none !important;
    background: transparent !important;
    -webkit-text-stroke: unset !important;
    padding: revert !important;
    border-radius: revert !important;
    line-height: revert !important;
    max-width: none !important;
    bottom: auto !important;
}

/* 芒果 */
.mgtv-student-player .subtitle,
[class*="mgtv"][class*="subtitle"] span {
    ${textProps}
    ${boxBg}
}

/* 西瓜 / xgplayer */
.xgplayer-subtitle,
.xgplayer-subtitle span,
.xgplayer-texttrack,
.xgplayer-texttrack span {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
    ${textProps}
}
.xgplayer-subtitle span,
.xgplayer-texttrack span { ${boxBg} }
`.trim();

        // —— 通用开源播放器（收窄，不用 [class*=subtitle] 扫全站）——
        const players = `
/* 通用开源 / 常见播放器 */
.dplayer-subtitle,
.dplayer-subtitle span,
.vjs-text-track-display,
.vjs-text-track-display .vjs-text-track-cue,
.vjs-text-track-cue > div,
.art-subtitle,
.art-subtitle span,
.artplayer .art-subtitle,
.artplayer .art-subtitle span,
.art-video-player .art-subtitle,
.art-video-player .art-subtitle span,
[class*="artplayer"] .art-subtitle,
[class*="artplayer"] .art-subtitle span,
.yzmplayer-subtitle,
.yzmplayer-subtitle span,
.yzmplayer-subtitle div,
.plyr__captions,
.plyr__caption {
    ${textProps}
}
.dplayer-subtitle,
.vjs-text-track-display,
.art-subtitle,
.artplayer .art-subtitle,
.art-video-player .art-subtitle,
[class*="artplayer"] .art-subtitle,
.yzmplayer-subtitle,
.plyr__captions {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.dplayer-subtitle span,
.vjs-text-track-cue > div,
.yzmplayer-subtitle span,
.yzmplayer-subtitle div,
.art-subtitle span,
.artplayer .art-subtitle span,
.art-video-player .art-subtitle span,
[class*="artplayer"] .art-subtitle span,
.plyr__caption {
    ${boxBg}
}


/* —— 补充未适配播放器分支：NPlayer / CKPlayer / Ali·Prism / TCPlayer / MuiPlayer / Chimee / Fluid / Vidstack —— */
.nplayer-subtitle,
.nplayer-subtitle-text,
.nplayer-subtitle-text span,
.nplayer .nplayer-subtitle,
[class*="nplayer-subtitle"] {
    ${textProps}
}
.nplayer-subtitle,
.nplayer-subtitle-text {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.nplayer-subtitle-text span,
.nplayer-subtitle span { ${boxBg} }

.ck-subtitle,
.ckplayer-subtitle,
#ckplayer_subtitle,
.ckplayer .ck-subtitle,
[class*="ckplayer"] [class*="subtitle"] {
    ${textProps}
}
.ck-subtitle,
.ckplayer-subtitle,
#ckplayer_subtitle {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.ck-subtitle span,
.ckplayer-subtitle span { ${boxBg} }

.prism-caption,
.prism-caption-text,
.prism-player .prism-caption,
.prism-player .prism-caption-text,
[class*="prism-caption"] {
    ${textProps}
}
.prism-caption,
.prism-caption-text {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.prism-caption-text,
.prism-caption span { ${boxBg} }

.vcp-player [class*="subtitle"],
.vcp-player [class*="caption"],
.tcp-text-track,
.tcp-text-track-cue,
[class*="tcplayer"] [class*="subtitle"],
[class*="tcplayer"] [class*="caption"] {
    ${textProps}
}
.vcp-player [class*="subtitle"],
.tcp-text-track {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}

.mplayer-subtitle,
.mplayer-subtitle-text,
.mui-player [class*="subtitle"],
[class*="mui-player"] [class*="subtitle"] {
    ${textProps}
}
.mplayer-subtitle,
.mplayer-subtitle-text {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.mplayer-subtitle-text span,
.mplayer-subtitle span { ${boxBg} }

.chimee-subtitle,
.chimee-subtitle-text,
[class*="chimee-subtitle"] {
    ${textProps}
}
.chimee-subtitle {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}

.fluid_subtitles_container,
.fluid_subtitles,
.fluid_subtitles span {
    ${textProps}
}
.fluid_subtitles_container,
.fluid_subtitles {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.fluid_subtitles span { ${boxBg} }

media-captions,
[data-part="captions"],
[data-part="captions-cue"],
.vds-captions,
.vds-captions-cue {
    ${textProps}
}
media-captions,
[data-part="captions"],
.vds-captions {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}

/* xgplayer 扩展（text-track 插件层） */
.xgplayer-texttrack-span,
.xgplayer .xgplayer-texttrack,
.xgplayer-texttrack-active,
.xgplayer-subtitle-text {
    ${textProps}
}
.xgplayer-texttrack-span,
.xgplayer-subtitle-text { ${boxBg} }

/* Tubi */
#captionsComponent,
#captionsComponent span,
[id*="captionsComponent"] span,
.captions-component,
.captions-component span {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
    ${textProps}
}
#captionsComponent span,
.captions-component span { ${boxBg} }

/* 通用字幕节点（非主流站 / Angular 等）——收窄到文本层，避免误伤按钮 */
.caption:not(button):not([class*="btn"]):not([class*="menu"]),
.caption span,
.caption.ng-star-inserted,
[class*="subtitle-text"],
[class*="subtitle-text"] span,
[class*="sub-text"],
[class*="cc-text"],
.jw-text-track-cue,
.mejs__captions-text,
.mejs-captions-text,
.fp-captions,
.fp-captions span {
    ${textProps}
}
.caption:not(button):not([class*="btn"]),
[class*="subtitle-text"],
.jw-text-track-cue,
.mejs__captions-text,
.fp-captions {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.caption span,
[class*="subtitle-text"] span,
.fp-captions span { ${boxBg} }
`.trim();

        // localSub 必须始终在：1.3.8 漏拼这一块，导致开了「启用样式覆盖」后外挂字幕层没有定位/字体样式
        
        // —— iyf.tv / 爱壹帆系 / 酷播 kubb / OnDemandChina ——
        const asiaStream = `
vg-player .vjs-text-track-display,
vg-player .vjs-text-track-cue,
vg-player .vjs-text-track-cue > div,
aa-videoplayer .vjs-text-track-display,
aa-videoplayer .vjs-text-track-cue,
aa-videoplayer .vjs-text-track-cue > div,
.video-player .vjs-text-track-display,
.video-player .vjs-text-track-cue > div,
.player-box [class*="subtitle"],
.player-box [class*="caption"],
.hl-player-wrap [class*="subtitle"],
#player-con [class*="subtitle"],
#playleft [class*="subtitle"],
[class*="MacPlayer"] [class*="subtitle"] {
    ${textProps}
}
vg-player .vjs-text-track-display,
aa-videoplayer .vjs-text-track-display,
.video-player .vjs-text-track-display,
.player-box [class*="subtitle"],
.hl-player-wrap [class*="subtitle"] {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
vg-player .vjs-text-track-cue > div,
aa-videoplayer .vjs-text-track-cue > div,
.video-player .vjs-text-track-cue > div,
.player-box [class*="subtitle"] span,
.player-box [class*="caption"] span {
    ${boxBg}
}
.ondemandchina-player [class*="subtitle"],
.ondemandchina-player [class*="caption"],
[class*="odc"][class*="subtitle"],
[class*="odc"][class*="caption"],
.vjs-text-track-display .vjs-text-track-cue {
    ${textProps}
}
.ondemandchina-player [class*="subtitle"],
[class*="odc"][class*="subtitle"],
.vjs-text-track-display {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.ondemandchina-player [class*="subtitle"] span,
[class*="odc"][class*="subtitle"] span,
.vjs-text-track-cue > div {
    ${boxBg}
}
`.trim();

        return [localSub, iqMirrorCss, nativeCue, bilibili, youtube, iqiyi, cnVideo, players, asiaStream].join('\n\n');
    }

    function hexToRgba(hex, a) {
        let h = String(hex || '#000000').replace('#', '');
        if (h.length === 3) h = h.split('').map((c) => c + c).join('');
        const n = parseInt(h, 16);
        if (Number.isNaN(n)) return `rgba(0,0,0,${a})`;
        const r = (n >> 16) & 255;
        const g = (n >> 8) & 255;
        const b = n & 255;
        return `rgba(${r},${g},${b},${a})`;
    }

    // ---------- 爱奇艺字幕层精细适配 ----------
    // UI 控件前缀：含 iqp-pop（语言/格式设置弹层）、subtitle-lang 等，绝不能当台词层
    const IQ_UI_RE = /(btn|button|menu|setting|switch|select|slider|icon|logo|tip|toast|notice|alert|popup|pop-|list|control|feedback|lang|modal|dialog|tooltip|notify)/i;
    // 非字幕语义：标题 / 推荐流 / 简介 / 评论 / 作者等，播放器外命中即重罚，避免被当成字幕层
    const NON_SUB_RE = /(feed|ellipsis|recommend|related|rank|hot-list|comment|danmu|danmaku|barrage|bullet|dm-|dmitem|video-title|play-title|drama-name|episode-title|desc|description|intro|summary|author|nickname|nick|avatar|share|toast|notice|alert|tip-layer|floating|mask|overlay-tip|screen-tip|preplay|kui-layer|poster|cover-layer|slider-container|vipentrance|member-subtitle|vip-entry|member-entry)/i;
    // 弹幕 / 评论 / 聊天 / 消息层：即使落在播放器画面内也一律排除，不参与字幕打分与接管
    const DANMU_RE = /(danmu|danmaku|barrage|bullet|bpx-player-row-dm|comment|comments|chat|reply|message|dm-|dmitem|say-|toast|notice|alert|tooltip|notify|tip-layer|floating-msg|preplay|kui-layer|poster)/i;
    // 爱奇艺「字幕设置」弹层：没台词时/点控制栏「字幕」会弹出，整页语言列表带 subtitle 类名，必须整枝排除
    const IQ_POP_RE = /iqp-pop|pop-subtitle|subtitle-lang|subtitle-setting|subtitle-format|subtitle-font|danmaku|danmu|barrage|bpx-player-row-dm|bilibili-player-video-danmaku/i;

    /** 当前 video 的播放器宿主（找不到返回 null）；合格字幕层必须落在它内部 */
    function currentPlayerHost() {
        const v = pickVideo();
        return v ? findPlayerHost(v) : null;
    }

    function iqiyiCandidates(selector) {
        const out = [];
        document.querySelectorAll(selector).forEach((el) => {
            const cls = String(el.className || '');
            const id = String(el.id || '');
            const sig = cls + ' ' + id;
            if (!cls || IQ_UI_RE.test(sig) || IQ_POP_RE.test(sig)) return;
            if (DANMU_RE.test(sig)) return;
            if (isSubUiChrome(el)) return;
            // 落在字幕语言/格式设置弹层内部的节点也一律跳过
            if (el.closest && el.closest('[class*="iqp-pop"], [class*="pop-subtitle"], [class*="subtitle-lang"]')) return;
            if (el.tagName === 'BUTTON') return;
            if (el.matches('button, a[href], [role="button"]')) return; // 只排除自身就是控件；字幕层常被包在 <a href> 封面链接里，用 closest 会全被误杀
            out.push(el);
        });
        // 只保留最外层：父子层各设一次 bottom 会让位置叠加偏移
        return out.filter((el) => !out.some((o) => o !== el && o.contains(el)));
    }

    /* ---------- 站点档案：同一套「覆盖层搬到进度条下方」的引擎，各站只提供选择器 ----------
       auto: 该站默认就启用覆盖层（其余站点要用户在面板里勾选才启用） */
    const SUB_PROFILES = [
        {
            id: 'iqiyi', name: '爱奇艺', auto: true,
            // 国内 iqiyi.com + 国际版 iq.com（播放器同为 iqp，字幕层类名一致）
            host: /(^|\.)(iqiyi\.com|iq\.com)$/i,
            layer: '[data-player-hook="subtitles"], #subtitleContainer, [class*="iqp-subtitle"], [class*="subtitle"]',
            mark: /iqp-subtitle|subtitleContainer|player-hook/i,
            bar: '[class*="iqp-control"],[class*="control-bar"],[class*="iqp-progress"],[class*="iqp-playbar"]',
        },
        {
            id: 'tencent', name: '腾讯视频/WeTV', auto: true,
            // 国内 v.qq.com + 国际版 WeTV（wetv.vip / m.wetv.vip）；播放器同系 txp，类名前缀有 txp- / txp_
            host: /(^|\.)(v\.qq\.com|wetv\.vip|wetv\.com|m\.wetv\.vip)$/i,
            layer: '.txp-subtitles, .txp-subtitles-container, .txp_subtitles, .txp_subtitles_container, .txp-subtitle-wrap, .txp_subtitle_wrap, .intl-subtitle, [class*="txp-subtitle"], [class*="txp_subtitle"]',
            mark: /txp[-_]?subtitle|intl-subtitle|subtitle-text/i,
            bar: '[class*="txp-control"],[class*="txp_control"],[class*="control-bar"],[class*="txp-progress"],[class*="txp_progress"],[class*="player-ctrl"]',
        },
        {
            id: 'youku', name: '优酷', auto: true,
            host: /(^|\.)(youku\.com|youku\.tv)$/i,
            layer: '.subtitle-container, .youku-subtitle, .yk-subtitle, .h5-subtitle, [class*="youku-subtitle"], [class*="yk-subtitle"], [class*="h5-subtitle"]',
            mark: /youku-subtitle|yk-subtitle|h5-subtitle|subtitle-container/i,
            bar: '[class*="control"],[class*="progress"]',
        },
        {
            id: 'mgtv', name: '芒果TV', auto: true,
            host: /(^|\.)mgtv\.com$/i,
            layer: '[class*="mgtv"][class*="subtitle"], [class*="subtitle"]',
            mark: /mgtv.*subtitle|subtitle/i,
            bar: '[class*="control"],[class*="progress"]',
        },
        {
            id: 'bilibili', name: '哔哩哔哩', auto: true,
            host: /(^|\.)(bilibili\.com|bilibili\.tv|b23\.tv)$/i,
            layer: '.bpx-player-subtitle-panel-text, .bpx-player-subtitle-wrap, .bpx-player-subtitle-panel-position, [class*="subtitle"]',
            mark: /bpx-player-subtitle|bili-subtitle|subtitle/i,
            bar: '.bpx-player-control-bottom, [class*="control-bottom"], [class*="control"]',
        },
        {
            id: 'youtube', name: 'YouTube', auto: true,
            // youtube.com / youtu.be / m.youtube.com；字幕层为 caption-window + ytp-caption-segment
            host: /(^|\.)(youtube\.com|youtu\.be)$/i,
            layer: '.ytp-caption-window-container, .ytp-caption-window, .caption-window, .ytp-caption-segment, [class*="caption"]',
            mark: /ytp-caption|caption-window|caption-segment/i,
            bar: '.ytp-chrome-bottom, .ytp-progress-bar-container, [class*="control"]',
        },
        {
            id: 'pptv', name: 'PP视频', auto: false,
            host: /(^|\.)pptv\.com$/i,
            layer: '[class*="subtitle"]',
            mark: /subtitle/i,
            bar: '[class*="control"],[class*="progress"]',
        },
                {
            id: 'iyf', name: '爱壹帆/酷播', auto: false,
            host: /(^|\.)(iyf\.tv|aiyifan\.tv|yfsp\.tv|yifan\.tv|kubb\.tv)$/i,
            layer: 'vg-player .vjs-text-track-display, aa-videoplayer .vjs-text-track-display, .vjs-text-track-cue, .player-box [class*="subtitle"], [class*="subtitle"]',
            mark: /vjs-text-track|subtitle|caption/i,
            bar: '[class*="control"],[class*="progress"],.vjs-control-bar',
        },
        {
            id: 'ondemandchina', name: 'OnDemandChina', auto: false,
            host: /(^|\.)ondemandchina\.com$/i,
            layer: '.vjs-text-track-display, [class*="subtitle"], [class*="caption"]',
            mark: /subtitle|caption|text-track/i,
            bar: '.vjs-control-bar,[class*="control"]',
        },

        {
            id: 'primevideo', name: 'Prime Video', auto: true,
            host: /(^|\.)(primevideo\.com|amazon\.(com|co\.jp|co\.uk|de|fr|ca|com\.au|in))$/i,
            layer: '.atvwebplayersdk-captions-text, [class*="atvwebplayersdk-captions"]',
            mark: /atvwebplayersdk-captions/i,
            bar: '[class*="atvwebplayersdk-controls"], [class*="progress"]',
        },
        {
            id: 'appletv', name: 'Apple TV+', auto: true,
            host: /(^|\.)tv\.apple\.com$/i,
            layer: '[class*="closed-caption"], [class*="closedCaption"], [data-testid*="caption"]',
            mark: /closed-caption|closedCaption|caption/i,
            bar: '[class*="control"], [class*="scrubber"]',
        },
        {
            id: 'plutotv', name: 'Pluto TV', auto: true,
            host: /(^|\.)pluto\.tv$/i,
            layer: '[class*="captions-module"], .bitmovinplayer-subtitle, .bmpui-ui-subtitle-overlay, .bmpui-ui-subtitle-label',
            mark: /captions-module|bitmovinplayer-subtitle|bmpui-ui-subtitle/i,
            bar: '[class*="control"], [class*="progress"]',
        },
        {
            id: 'rokuchannel', name: 'Roku Channel', auto: true,
            host: /(^|\.)(therokuchannel\.roku\.com|roku\.com)$/i,
            layer: '[class*="caption"], [class*="subtitle"], [data-testid*="caption"]',
            mark: /caption|subtitle/i,
            bar: '[class*="control"], [class*="progress"]',
        },
        {
            id: 'tubi', name: 'Tubi', auto: true,
            host: /(^|\.)(tubitv\.com|tubi\.tv)$/i,
            layer: '#captionsComponent, .captions-component, [id*="captionsComponent"]',
            mark: /captionsComponent|captions-component/i,
            bar: '[class*="control"], [class*="progress"]',
        },
        {
            id: 'maccms', name: '苹果CMS影院', auto: false,
            host: /(^|\.)(duboku\.(tv|online|info|net|io)|dnvod\.org|7xi\.tv|pangzisp\.hi\.cn|chinachuo\.com|laodifang\.tv)$/i,
            layer: '.dplayer-subtitle, .art-subtitle, .yzmplayer-subtitle, .xgplayer-texttrack, [class*="subtitle"]',
            mark: /dplayer-subtitle|art-subtitle|xgplayer|subtitle/i,
            bar: '[class*="control"],[class*="progress"],.dplayer-controller',
        },
{
            id: 'sohu', name: '搜狐视频', auto: false,
            host: /(^|\.)sohu\.com$/i,
            layer: '[class*="subtitle"], [class*="caption"], .x-player-subtitle',
            mark: /subtitle|caption/i,
            bar: '[class*="control"],[class*="progress"]',
        },
        {
            id: 'le', name: '乐视', auto: false,
            host: /(^|\.)le\.com$/i,
            layer: '[class*="subtitle"], [class*="caption"]',
            mark: /subtitle|caption/i,
            bar: '[class*="control"],[class*="progress"]',
        },
        {
            // 兜底：任何视频页都能用，但必须用户手动勾选，避免在陌生站点乱盖
            id: 'generic', name: '通用', auto: false,
            host: /./,
            layer: '[class*="subtitle"], [id*="subtitle"]',
            mark: /subtitle/i,
            bar: '[class*="control"],[class*="progress"],[class*="playbar"]',
        },
    ];

    function currentSubProfile() {
        const h = String(location.hostname || '').toLowerCase();
        return SUB_PROFILES.find((p) => p.host.test(h)) || null;
    }

    let __vsaBelowAutoCache = { t: 0, key: '', on: false };
    function belowBarOn(profile) {
        const v = config.iqBelowBar;
        if (v === true) return true;
        if (v === false) return false;
        if (!profile || profile.id === 'generic') return false;
        if (profile.auto) return true;
        try {
            const key = String(location.hostname || '') + '|' + profile.id;
            const now = Date.now();
            if (__vsaBelowAutoCache.key === key && (now - __vsaBelowAutoCache.t) < 600) return __vsaBelowAutoCache.on;
            let on = false;
            try { on = !!(typeof findSubLayer === 'function' && findSubLayer(profile)); } catch (e) { on = false; }
            __vsaBelowAutoCache = { t: now, key: key, on: on };
            return on;
        } catch (e) { return false; }
    }

    /** 找当前站点「真的有字幕文字」的那一层（空壳遮罩永远排在有文字的层后面） */
    function findSubLayer(profile) {
        if (!profile) return null;
        const pool = [];
        const add = (el) => { if (el && pool.indexOf(el) < 0) pool.push(el); };
        iqiyiCandidates(profile.layer).forEach(add);
        iqiyiCandidates('[class*="subtitle"]').forEach(add);
        if (!pool.length) return null;
        const outer = pool.filter((el) => !pool.some((o) => o !== el && o.contains(el)));
        const host = currentPlayerHost();
        // 无播放器（首页/频道聚合/推荐流）时宿主不存在，页面普通节点一律不当字幕层
        if (!host) return null;
        const score = (el) => {
            let s = 0;
            const sig = String(el.className || '') + ' ' + String(el.id || '');
            // 语言/格式设置弹层：即使漏过 candidates 过滤，这里也直接打成负分
            if (IQ_POP_RE.test(sig) || IQ_UI_RE.test(sig)) return -999;
            // 弹幕层 / 屏幕弹窗即使落在播放器内也直接排除
            if (DANMU_RE.test(sig)) return -999;
            // 滑块面板 / VIP 入口 / 控件弹层等（含父链前缀）直接排除
            if (isSubUiChrome(el)) return -999;
            if (String(el.textContent || '').trim()) s += 200;
            if (/[\u4e00-\u9fff]/.test(String(el.textContent || ''))) s += 35;
            if (profile.mark && profile.mark.test(sig)) s += 40;
            // 精确台词层前缀优先；注意不要把 iqp-pop-subtitle 当成 iqp-subtitle
            if (/subtitle-text|txp[-_]?subtitle|youku-subtitle|bpx-player-subtitle|text-track|caption|cue/i.test(sig)) s += 30;
            else if (/\biqp-subtitle\b/i.test(sig) && !/iqp-pop|pop-subtitle/i.test(sig)) s += 30;
            if (host) {
                if (host.contains(el)) s += 60;
                else {
                    s -= 200; // 播放器外的标题/推荐/简介不是字幕层
                    if (NON_SUB_RE.test(sig)) s -= 100;
                }
            }
            return s;
        };
        const ranked = outer.slice().sort((a, b) => score(b) - score(a));
        const top = ranked[0];
        // 宿主明确存在时，首选也必须落在播放器内且分数达标；否则视为没有合格软字幕层（不启用覆盖层）
        if (host && top && score(top) < 60) return null;
        return top || outer[0];
    }

    /** 当前显示字幕的所有层（新旧播放器可能同时存在空壳与真实文字层） */
    function subTextSources(fallback, profile) {
        const hostSel = [
            '[class*="iqp-player"]', '[id*="player"]', '[class*="player-wrap"]', '[class*="player-container"]',
            '[class*="video-wrap"]', '[class*="video-box"]', '[class*="media-box"]',
            '[class*="txp-"]', '[class*="h5player"]', '[class*="bpx-player"]', '[class*="bilibili-player"]',
            '[class*="xgplayer"]', '[class*="dplayer"]', '[class*="artplayer"]', '[class*="vjs-"]',
            '[class*="youku-"]', '[class*="yk-"]', '[class*="wetv"]', '[class*="vg-player"]',
            'video'
        ].join(', ');
        const list = iqiyiCandidates((profile ? profile.layer : '') + ', [class*="subtitle"], [class*="caption"], [class*="text-track"], [class*="cue"]')
            .filter((el) => {
                try {
                    if (el.closest(hostSel)) return true;
                    // 兜底：与当前 video 重叠的层也算播放器内
                    const v = pickVideo();
                    if (!v) return false;
                    const vr = v.getBoundingClientRect();
                    const er = el.getBoundingClientRect();
                    if (er.width < 8 || er.height < 4) return false;
                    const overlap = !(er.right < vr.left || er.left > vr.right || er.bottom < vr.top || er.top > vr.bottom);
                    return overlap;
                } catch (e) { return false; }
            })
            // 排除菜单/设置里的「中文」「English」选项
            .filter((el) => !isSubUiChrome(el))
            .filter((el) => !DANMU_RE.test(String(el.className || '') + ' ' + String(el.id || '')));
        const outer = list.filter((el) => !list.some((o) => o !== el && o.contains(el)));
        const withText = outer.filter((el) => {
            const t = String(el.textContent || '').trim();
            if (!t) return false;
            // 纯菜单短标签 / 轨名 / 类型标签不要当字幕轨（WeTV 的「中文(简体)」「玄幻」等）
            if (typeof isTrackLabelLine === 'function' && isTrackLabelLine(t)) return false;
            if (t.length <= 16 && /^(no\s*subtitle|english|中文|繁体|简体|off)$/i.test(t)) return false;
            // 整层只有轨名行时也不要
            if (typeof cleanSubLines === 'function' && !cleanSubLines(t)) return false;
            return true;
        });
        return withText.length ? withText : (fallback ? [fallback] : []);
    }

    /** 字幕下移到播放器外时，临时放开祖先容器的 overflow，避免被裁掉 */
    function restoreIqOverflow() {
        document.querySelectorAll('[data-vsa-ovf]').forEach((el) => {
            el.style.removeProperty('overflow');
            el.removeAttribute('data-vsa-ovf');
        });
    }

    function revealIqOverflow(fromEl, on) {
        let n = fromEl;
        let depth = 0;
        while (n && n !== document.body && depth < 6) {
            if (on) {
                const ov = getComputedStyle(n).overflow;
                if (ov === 'hidden' || ov === 'clip') {
                    if (!n.hasAttribute('data-vsa-ovf')) {
                        n.setAttribute('data-vsa-ovf', ov);
                        n.style.setProperty('overflow', 'visible', 'important');
                    }
                }
            }
            n = n.parentElement;
            depth++;
        }
    }

    function clearIqiyi() {
        document.querySelectorAll('[data-vsa-iq]').forEach((el) => {
            el.removeAttribute('data-vsa-iq');
            ['bottom', 'top', 'max-width', 'opacity', 'visibility', 'height', 'pointer-events'].forEach((p) => el.style.removeProperty(p));
        });
        restoreIqOverflow();
        clearIqMirror();
    }

    // ---------- 通用：把字幕搬到进度条下方 ----------
    // 原生字幕层被播放器裁掉、或被控制栏压住时，单靠负 bottom 搬不出去：
    // 把当前这句字幕复制到挂在 body 上的独立覆盖层，按控制栏下沿定位，层级与裁剪都与播放器无关。
    const IQ_BAR_SEL = '[class*="iqp-control"],[class*="control-bar"],[class*="control-bottom"],[class*="player-control"],[class*="iqp-playbar"],[class*="iqp-progress"]';

    /** 控制栏下沿（视口坐标）；找不到就退回播放器底边 */
    function iqBarBottom(rect, barSel) {
        let best = 0;
        document.querySelectorAll(barSel || IQ_BAR_SEL).forEach((el) => {
            if (el.closest('#vsa-iq-mirror') || el.closest('#' + PANEL_ID) || el.id === FAB_ID) return;
            const r = el.getBoundingClientRect();
            if (r.height < 6 || r.height > 220) return;
            if (r.width < Math.max(120, rect.width * 0.25)) return;
            if (r.bottom < rect.bottom - Math.max(60, rect.height * 0.6)) return;
            if (r.bottom > rect.bottom + 120) return;
            best = Math.max(best, r.bottom);
        });
        return best || rect.bottom;
    }

    /** 字幕层里真正的文字块：优先命名带 text 的节点，退化为第一个含文字的元素 */
    function iqTextBlock(layer) {
        const pref = layer.querySelector('[class*="subtitle-text"], [class*="text-wrap"]');
        if (pref && pref !== layer && String(pref.textContent || '').trim()) return pref;
        let walker = null;
        try { walker = document.createTreeWalker(layer, NodeFilter.SHOW_TEXT); } catch (e) { return null; }
        let n = null;
        while ((n = walker.nextNode())) {
            if (n.nodeValue && n.nodeValue.trim() && n.parentElement && n.parentElement !== layer) return n.parentElement;
        }
        return null;
    }

    let iqMirrorEl = null;
    let iqMirrorMo = null;
    let iqMirrorMoLayer = null;
    let iqMirrorRaf = 0;
    let iqObsSeq = 0;             // 给每个被监听的字幕层发唯一号：站点换节点时 class 可能一模一样，只认节点身份
    let iqHideEls = [];
    let iqMirrorWorks = false;   // 覆盖层真的取到过文字，才敢藏原生层
    let iqMirrorLiveLayer = null; // 当前这轮真正在用的主字幕层（观察器回调一律读它，避免闭包里抓着已被丢弃的旧节点）

    /**
     * 轻量自诊断：状态切换时打一行**字符串**日志。
     * 控制台里 return 出来的对象在导出日志时只剩一句回显、抓不到值，所以统一 JSON.stringify 成文本。
     */
    const vsaTraceBuf = [];
    const vsaThrottleAt = {};
    function vsaLog(tag, extra) {
        let line = '[' + new Date().toTimeString().slice(0, 8) + '][vsa] ' + tag;
        if (extra !== undefined) {
            try { line += ' ' + JSON.stringify(extra); } catch (e) { line += ' ' + String(extra); }
        }
        vsaTraceBuf.push(line);
        if (vsaTraceBuf.length > 80) vsaTraceBuf.shift();
        try { console.log(line); } catch (e) { /* ignore */ }
    }
    function vsaLogT(key, ms, tag, extra) {
        const now = Date.now();
        if (now - (vsaThrottleAt[key] || 0) < ms) return;
        vsaThrottleAt[key] = now;
        vsaLog(tag, extra);
    }

    function ensureIqMirror() {
        const root = document.fullscreenElement || document.webkitFullscreenElement;
        const host = (root && root.tagName !== 'VIDEO') ? root : (document.documentElement || document.body);
        if (!iqMirrorEl || !iqMirrorEl.isConnected) {
            iqMirrorEl = document.createElement('div');
            iqMirrorEl.id = 'vsa-iq-mirror';
            iqMirrorEl.innerHTML = '<div class="vsa-iq-line"></div>';
            host.appendChild(iqMirrorEl);
        }
        if (iqMirrorEl.parentElement !== host) {
            try { host.appendChild(iqMirrorEl); } catch (e) { /* ignore */ }
        }
        return iqMirrorEl;
    }

    function iqHideSources(shown) {
        iqHideEls.forEach((el) => {
            if (!el || !el.isConnected) return;
            if (shown) {
                el.setAttribute('data-vsa-iqhide', '1');
                // WeTV/腾讯会把 visibility 写回 visible，必须连同 display/opacity/字体一起压
                el.style.setProperty('visibility', 'hidden', 'important');
                el.style.setProperty('opacity', '0', 'important');
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('pointer-events', 'none', 'important');
                el.style.setProperty('font-size', '0', 'important');
                el.style.setProperty('color', 'transparent', 'important');
                el.style.setProperty('line-height', '0', 'important');
                // 子节点也压一层，防止站点只改父级被盖住后子级仍画出字
                try {
                    el.querySelectorAll('span, p, div').forEach((ch) => {
                        ch.style.setProperty('visibility', 'hidden', 'important');
                        ch.style.setProperty('opacity', '0', 'important');
                        ch.style.setProperty('font-size', '0', 'important');
                        ch.style.setProperty('color', 'transparent', 'important');
                    });
                } catch (e2) { /* ignore */ }
            } else if (el.getAttribute('data-vsa-iqhide') === '1') {
                el.style.removeProperty('visibility');
                el.style.removeProperty('opacity');
                el.style.removeProperty('display');
                el.style.removeProperty('pointer-events');
                el.style.removeProperty('font-size');
                el.style.removeProperty('color');
                el.style.removeProperty('line-height');
                try {
                    el.querySelectorAll('span, p, div').forEach((ch) => {
                        ch.style.removeProperty('visibility');
                        ch.style.removeProperty('opacity');
                        ch.style.removeProperty('font-size');
                        ch.style.removeProperty('color');
                    });
                } catch (e2) { /* ignore */ }
                el.removeAttribute('data-vsa-iqhide');
            }
        });
    }

    function clearIqMirror() {
        if (iqMirrorRaf) { cancelAnimationFrame(iqMirrorRaf); iqMirrorRaf = 0; }
        if (iqMirrorMo) { try { iqMirrorMo.disconnect(); } catch (e) { /* ignore */ } iqMirrorMo = null; }
        iqMirrorMoLayer = null;
        iqMirrorWorks = false;
        iqHideEls = [];
        if (iqMirrorEl) {
            iqMirrorEl.style.display = 'none';
            const line = iqMirrorEl.firstElementChild;
            if (line) line.textContent = '';
        }
        // 还原被覆盖层顶掉的原生字幕（含子节点！）
        // 之前只还原了字幕层本身，iqHideSources 压在内部 span/p/div 上的
        // font-size:0 / color:transparent / visibility:hidden 全留着，
        // 于是「关掉接管 / 退出全屏」后站点原生字幕被永久涂黑 —— 表现就是页面模式下字幕不显示。
        document.querySelectorAll('[data-vsa-iqhide]').forEach((el) => {
            ['visibility', 'opacity', 'display', 'pointer-events', 'font-size', 'color', 'line-height'].forEach((p) => {
                try { el.style.removeProperty(p); } catch (e) { /* ignore */ }
            });
            try {
                el.querySelectorAll('span, p, div').forEach((ch) => {
                    ['visibility', 'opacity', 'font-size', 'color'].forEach((p) => {
                        try { ch.style.removeProperty(p); } catch (e) { /* ignore */ }
                    });
                });
            } catch (e) { /* ignore */ }
            el.removeAttribute('data-vsa-iqhide');
        });
    }

    /** 按 <br> 与块级结束标签还原换行，多行字幕不会被拼成一行 */
    function iqLayerText(layer) {
        let html = '';
        try { html = String(layer.innerHTML || ''); } catch (e) { return ''; }
        html = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li)>/gi, '\n');
        const box = document.createElement('div');
        try { box.innerHTML = html; } catch (e) { return ''; }
        return String(box.textContent || '');
    }

    /**
     * 只抄页面上真正看得见的那几行字：站点双语容器里常有一个 display:none 的备用语言块，
     * 直接抄 innerHTML 会把没显示的那条也抄进来；更糟的是主层整体铺满时，
     * 猜出来的「文字块」可能正是那个隐藏块，于是被判定成「没有字幕」→ 覆盖层永远不显示。
     */
    function iqVisibleText(root) {
        if (!root || !root.isConnected) return '';
        const parts = [];
        const seen = new Set();
        const collect = (el, depth) => {
            if (depth > 6) return;
            const kids = el.children;
            if (!kids || !kids.length) return;
            for (let i = 0; i < kids.length; i++) {
                const ch = kids[i];
                let cs = null;
                try { cs = getComputedStyle(ch); } catch (e) { continue; }
                if (!cs) continue;
                if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.02) continue;
                const t = String(ch.textContent || '').replace(/\u00a0/g, ' ').trim();
                if (t) {
                    const key = t.replace(/\s+/g, ' ');
                    if (!seen.has(key)) { seen.add(key); parts.push(t); }
                } else {
                    collect(ch, depth + 1);
                }
            }
        };
        collect(root, 0);
        if (!parts.length) {
            const t = String(root.textContent || '').replace(/\u00a0/g, ' ').trim();
            if (t) parts.push(t);
        }
        return parts.join('\n');
    }

    /** 合并多条字幕层文案（中英双语常分两层；只读一层会丢中文） */
    function iqLayersText(layers) {
        const seen = new Set();
        const parts = [];
        (layers || []).forEach((layer) => {
            if (!layer || !layer.isConnected) return;
            let t = iqVisibleText(layer);
            if (!t) t = iqLayerText(layer);   // 结构特殊（文字直接挂在层上）时退回整层文本
            t = t.replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n').trim();
            if (!t) return;
            const key = t.replace(/\s+/g, ' ');
            if (seen.has(key)) return;
            seen.add(key);
            parts.push(t);
        });
        // 含汉字的行排前面，观感更接近「中文在上、英文在下」
        parts.sort((a, b) => {
            const ac = /[\u4e00-\u9fff]/.test(a) ? 0 : 1;
            const bc = /[\u4e00-\u9fff]/.test(b) ? 0 : 1;
            return ac - bc;
        });
        return parts.join('\n');
    }

    /** 把原生字幕当前这句同步到覆盖层；站点淡出或清空时一起隐藏 */
    function syncIqMirror(layer) {
        if (!iqMirrorEl || !iqMirrorEl.isConnected) return;
        // 主层被站点换掉（新建节点 / 切集）时立刻找回当前层，避免对着已脱离文档的旧节点读空文字
        if (layer && !layer.isConnected) {
            const prof0 = currentSubProfile();
            const again = prof0 ? findSubLayer(prof0) : null;
            if (again) { layer = again; iqMirrorLiveLayer = again; }
        } else if (!layer) {
            layer = iqMirrorLiveLayer;
        }
        const line = iqMirrorEl.firstElementChild;
        if (!line) return;
        // 每帧重扫：B站/腾讯/优酷/爱奇艺双语常分多轨，且中英文不同步出现
        try {
            const prof = currentSubProfile();
            const scanned = subTextSources(layer, prof);
            if (scanned && scanned.length) {
                iqHideEls = scanned.slice();
                if (layer && iqHideEls.indexOf(layer) < 0) iqHideEls.push(layer);
            }
        } catch (e) { /* ignore */ }
        // 合并所有有文字层（双语），再回退到当前主层
        const layers = (iqHideEls && iqHideEls.length) ? iqHideEls.slice() : (layer ? [layer] : []);
        if (layer && layers.indexOf(layer) < 0) layers.unshift(layer);
        let text = iqLayersText(layers);
        if (!text && layer) {
            // 兜底也走「只抄可见字」：整层抄法会把隐藏的备用语言块一起抄进来，页面上并没有这些字
            text = iqVisibleText(layer) || iqLayerText(layer);
            text = text.replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n').trim();
        }
        // WeTV/腾讯：先滤掉轨名/类型标签，再限制最多 2 行（片头标签墙）
        text = cleanSubLines(text);
        // 只要中文字幕：覆盖层里同样只留中文行（一行中文都没有就原样显示，别让字幕整段消失）
        if (config && config.cnOnly) {
            const cnText = cnOnlyText(text);
            if (cnText) text = cnText;
        }
        let shown = !!text;
        let why = '';
        // 本脚本自己盖住源层时会写 opacity:0 / display:none / visibility:hidden。
        // 不排除这一种，「覆盖层→盖住源层→下一轮读到自己的隐藏→判成站点淡出→收起覆盖层」
        // 就成了死循环：字幕只闪一次，之后永远不显示。
        const selfHid = (el) => !!(el && el.getAttribute && el.getAttribute('data-vsa-iqhide') === '1');
        const otherText = () => cleanSubLines(iqLayersText(layers.filter((x) => x !== layer)));
        if (shown && layer) {
            // 站点逐句淡入淡出常用三种手段：整层 opacity、文字块内联 opacity、display:none。
            // 文字块的 computed opacity 会被本脚本的 !important 样式顶成 1，所以内联值要单独读。
            if (!selfHid(layer)) {
                try {
                    const lcs = getComputedStyle(layer);
                    // 阈值压到 0.02：淡出过渡的中间值不应被当成「已消失」
                    if (lcs.display === 'none' || lcs.visibility === 'hidden' || parseFloat(lcs.opacity) < 0.02) {
                        // 主层淡出时仍尝试其它层
                        if (!otherText()) { shown = false; why = '主层淡出 opacity=' + lcs.opacity + ' display=' + lcs.display; }
                    }
                } catch (e) { /* ignore */ }
            }
        }
        // 「猜文字块」的淡出判定已移除：可见性由 iqVisibleText 在取字阶段就过滤掉了，
        // 再按 iqTextBlock 的结果判一次，只会在双语容器上误判成「没字幕」而把覆盖层收起。
        if (!shown) {
            vsaLogT('mirror-hide', 2000, '镜像隐藏', {
                layer: layer ? (layer.id || layer.className || layer.tagName) : null,
                层数: layers.length,
                取到的字: String(text || '').slice(0, 24),
                收起原因: why || '无文字',
                自己盖住: selfHid(layer),
                主层可见: (() => { try { return !!layer && layer.isConnected ? getComputedStyle(layer).display : 'detached'; } catch (e) { return '?'; } })()
            });
            iqMirrorEl.style.display = 'none';
            iqHideSources(iqMirrorWorks);
            return;
        }
        // 覆盖层支持多行（中文一行、英文一行）
        if (line.tagName === 'DIV' || line.tagName === 'SPAN') {
            if (line.textContent !== text) {
                // 用 <br> 保留换行，避免 textContent 把 \n 变成空格后观感挤在一行
                try {
                    line.textContent = '';
                    const parts = String(text).split('\n');
                    parts.forEach((p, i) => {
                        if (i) line.appendChild(document.createElement('br'));
                        line.appendChild(document.createTextNode(p));
                    });
                } catch (e) {
                    line.textContent = text;
                }
            }
        } else if (line.textContent !== text) {
            line.textContent = text;
        }
        iqMirrorEl.style.display = 'block';
        vsaLogT('mirror-show', 2000, '镜像显示', { 层数: layers.length, 文字: String(text).slice(0, 24) });
        markSubLive(text);             // 覆盖层真取到台词了，同样是「有外挂字幕可显示」的硬证据
        // 只有抄到「像真台词」的内容才永久藏原生层；仅轨名/标签时绝不藏，避免字幕整段消失
        if (isRealDialogueText(text)) {
            iqMirrorWorks = true;
            iqHideSources(true);
        } else {
            iqHideSources(false);
        }
    }

    /**
     * 按视口坐标给覆盖层落位，再量一次实际位置做自校正。
     * 祖先带 transform / 全屏子树缩放时，position:fixed 的参照系会偏，单靠算出来的 top 会悬在半空、
     * 永远够不到屏幕底——这里用真实 rect 反推一次，保证「算在哪就显示在哪」。
     */
    function placeIqMirror(el, left, width, top) {
        const l = Math.round(left);
        const w = Math.max(80, Math.round(width));
        el.style.position = 'fixed';
        el.style.left = l + 'px';
        el.style.width = w + 'px';
        el.style.top = top + 'px';
        let r = null;
        try { r = el.getBoundingClientRect(); } catch (e) { return; }
        if (!r || !r.height) return;
        const dy = Math.round(r.top - top);
        if (Math.abs(dy) > 3) el.style.top = (top - dy) + 'px';
        const dx = Math.round(r.left - l);
        if (Math.abs(dx) > 3) el.style.left = (l - dx) + 'px';
    }

    // ---------- 镜像字幕 → 本地字幕（.srt） ----------
    // 勾选「把镜像字幕整理导出为本地字幕」后，按与镜像层同一口径读当前这句字幕，
    // 随播放时间轴整理成 [{ s, e, text }]，可导出标准 SRT。
    // 规则：同一句连续显示只记一条；闪断不超过 1.6 秒视为抖动、续接同一条；
    // 换句时上一条结束定格在本句开始；拖进度条 / 换视频时收束，避免出现横跨几分钟的长字幕。
    let mirrorRecTimer = 0;
    let mirrorRecVideo = null;      // 当前采样的 video：换对象说明切集/换页，时间轴重新开始
    const mirrorRec = { cues: [], cur: null };

    /** 规范化一句字幕：去 NBSP、压行内空白、去掉首尾空行 */
    function mirrorNormText(raw) {
        const lines = String(raw || '')
            .replace(/\u00a0/g, ' ')
            .replace(/\r\n?/g, '\n')
            .split('\n')
            .map((l) => l.replace(/[ \t]+/g, ' ').replace(/[ \t]+$/, ''));
        while (lines.length && !lines[0].trim()) lines.shift();
        while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
        return lines.join('\n').trim();
    }

    /** 当前这句「镜像字幕」：镜像层在出字就直接抄它，没跑就按同一口径读站点字幕层 */
    function mirrorSampleText() {
        if (iqMirrorEl && iqMirrorEl.isConnected && iqMirrorEl.style.display !== 'none') {
            const line = iqMirrorEl.firstElementChild;
            let t = '';
            try { t = line ? String(line.innerText || line.textContent || '') : ''; } catch (e) {
                t = line ? String(line.textContent || '') : '';
            }
            t = mirrorNormText(t);
            if (t && isRealDialogueText(t)) return t;
        }
        let prof = null;
        try { prof = currentSubProfile(); } catch (e) { prof = null; }
        let layer = null;
        try { layer = prof ? findSubLayer(prof) : null; } catch (e) { layer = null; }
        if (!layer) return '';
        let layers = [];
        try { layers = subTextSources(layer, prof) || []; } catch (e) { layers = []; }
        if (layers.indexOf(layer) < 0) layers.unshift(layer);
        let text = '';
        try { text = iqLayersText(layers); } catch (e) { text = ''; }
        if (!text) {
            try { text = iqVisibleText(layer) || iqLayerText(layer); } catch (e) { text = ''; }
        }
        try { text = cleanSubLines(String(text || '').replace(/\u00a0/g, ' ')); } catch (e) { /* ignore */ }
        if (config && config.cnOnly) {
            try {
                const cn = cnOnlyText(text);
                if (cn) text = cn;
            } catch (e) { /* ignore */ }
        }
        text = mirrorNormText(text);
        if (!text || !isRealDialogueText(text)) return '';
        return text;
    }

    /** 把一次采样并入时间轴（纯逻辑，便于单测）：空文本 = 这句结束，重复文本 = 延续同一条 */
    function mirrorRecPush(rec, t, rawText, now) {
        const text = mirrorNormText(rawText);
        const at = now || Date.now();
        const time = Math.max(0, Number(t) || 0);
        if (!text) {
            // 字幕闪断（句间淡出、双轨不同步）不算断句：超过 1.6 秒还没回来才收束
            if (rec.cur && at - rec.cur.hitAt > 1600) {
                rec.cur.e = Math.max(rec.cur.s + 0.4, rec.cur.lastSeen + 0.6);
                rec.cues.push(rec.cur);
                rec.cur = null;
            }
            return;
        }
        if (rec.cur && text === rec.cur.text) {
            rec.cur.lastSeen = Math.max(rec.cur.lastSeen, time);
            rec.cur.e = Math.max(rec.cur.e, rec.cur.lastSeen + 0.8);
            rec.cur.hitAt = at;
            return;
        }
        if (rec.cur) {
            // 换句：上一条结束定格在本句开始前；中间隔了很久（拖进度条）就只留 0.8 秒尾巴
            const end = (time - rec.cur.lastSeen > 4)
                ? rec.cur.lastSeen + 0.8
                : Math.max(rec.cur.s + 0.4, time - 0.02);
            rec.cur.e = Math.max(rec.cur.s + 0.3, end);
            rec.cues.push(rec.cur);
            rec.cur = null;
        }
        rec.cur = { text: text, s: time, e: time + 0.8, lastSeen: time, hitAt: at };
    }

    /** 收束当前这一条（关闭记录 / 导出前调用） */
    function mirrorRecFlush(rec) {
        if (!rec || !rec.cur) return;
        rec.cur.e = Math.max(rec.cur.s + 0.4, rec.cur.lastSeen + 0.6);
        rec.cues.push(rec.cur);
        rec.cur = null;
    }

    /** 导出前整理：滤掉轨名/标签行，按时间排序，合并被闪断切开的同句，消除时间重叠 */
    function mirrorCleanCues(cues) {
        const list = [];
        (cues || []).forEach((c) => {
            const text = mirrorNormText(c.text);
            if (!text) return;
            try { if (isTrackLabelLine(text.replace(/\n/g, ' '))) return; } catch (e) { /* ignore */ }
            list.push({ s: Math.max(0, Number(c.s) || 0), e: Math.max(0, Number(c.e) || 0), text: text });
        });
        list.sort((a, b) => (a.s - b.s) || (a.e - b.e));
        const out = [];
        list.forEach((c) => {
            if (c.e <= c.s) c.e = c.s + 0.8;
            const prev = out[out.length - 1];
            if (prev && prev.text === c.text && c.s - prev.e <= 1.0) {
                prev.e = Math.max(prev.e, c.e);            // 同句被闪断切成两条 → 合回去
                return;
            }
            if (prev && c.s < prev.e) c.s = prev.e + 0.01; // 拖回前面重看：让开上一句，保持时间递增
            if (c.e <= c.s) c.e = c.s + 0.4;
            out.push(c);
        });
        return out;
    }

    /** 秒 → SRT 时间码 00:00:01,234（先转整毫秒，避免 999.6ms 进位成 1000） */
    function mirrorSrtTime(sec) {
        const ms = Math.max(0, Math.round((Number(sec) || 0) * 1000));
        const pad = (n, w) => String(n).padStart(w || 2, '0');
        return pad(Math.floor(ms / 3600000)) + ':' + pad(Math.floor((ms % 3600000) / 60000)) + ':' +
            pad(Math.floor((ms % 60000) / 1000)) + ',' + pad(ms % 1000, 3);
    }

    function mirrorCuesToSrt(cues) {
        return (cues || []).map((c, i) => (i + 1) + '\n' + mirrorSrtTime(c.s) + ' --> ' +
            mirrorSrtTime(c.e) + '\n' + c.text + '\n').join('\n');
    }

    /** 文件名：页面标题去掉站点后缀与非法字符 + 「-镜像字幕」 */
    function mirrorSrtName() {
        let title = '';
        try { title = String(document.title || '').trim(); } catch (e) { title = ''; }
        title = title
            .replace(/\s*[-_|·—]\s*(哔哩哔哩|bilibili|YouTube|爱奇艺|iQIYI|优酷|Youku|腾讯视频|WeTV|芒果TV|西瓜视频|Netflix|Tubi).*$/i, '')
            .replace(/[\\/:*?"<>|\x00-\x1f]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 60);
        return (title || 'subtitle') + '-镜像字幕';
    }

    function mirrorRecCount() {
        return mirrorRec.cues.length + (mirrorRec.cur ? 1 : 0);
    }

    function mirrorRefreshStat() {
        if (!panelEl || !panelEl.isConnected) return;
        const stat = panelEl.querySelector('#vsa-mirrorstat');
        if (stat) stat.textContent = t('mirrorStat', { n: mirrorRecCount() });
        const btn = panelEl.querySelector('#vsa-mirrorsave');
        if (btn) btn.disabled = !mirrorRecCount();
    }

    function mirrorRecClear() {
        mirrorRec.cues = [];
        mirrorRec.cur = null;
        mirrorRecVideo = null;
        mirrorRefreshStat();
    }

    function mirrorSampleTick() {
        if (!config || !config.exportMirror) return;
        let video = null;
        try { video = pickVideo(); } catch (e) { video = null; }
        if (!video) return;
        // 切集/换页换了 video：时间轴从头算，别把两集拼进一个文件
        if (mirrorRecVideo && mirrorRecVideo !== video) {
            mirrorRecFlush(mirrorRec);
            const had = mirrorRec.cues.length;
            mirrorRecClear();
            if (had) toast('已换视频，镜像字幕记录重新开始（上一集 ' + had + ' 句已清空，切集前请先导出）');
        }
        mirrorRecVideo = video;
        let text = '';
        try { text = mirrorSampleText(); } catch (e) { text = ''; }
        try { mirrorRecPush(mirrorRec, video.currentTime, text, Date.now()); } catch (e) { /* ignore */ }
        mirrorRefreshStat();
    }

    function mirrorRecStart() {
        if (mirrorRecTimer) return;
        mirrorRecTimer = setInterval(() => { try { mirrorSampleTick(); } catch (e) { /* ignore */ } }, 500);
    }

    function mirrorRecStop() {
        if (!mirrorRecTimer) return;
        try { clearInterval(mirrorRecTimer); } catch (e) { /* ignore */ }
        mirrorRecTimer = 0;
    }

    function mirrorExportSrt() {
        mirrorRecFlush(mirrorRec);
        const cues = mirrorCleanCues(mirrorRec.cues);
        if (!cues.length) { toast('还没记录到可用字幕：先勾选并播放一段，再导出'); return; }
        const name = mirrorSrtName() + '.srt';
        try {
            const blob = new Blob(['\ufeff' + mirrorCuesToSrt(cues)], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = name;
            a.rel = 'noopener';
            a.style.display = 'none';
            (document.body || document.documentElement).appendChild(a);
            a.click();
            setTimeout(() => {
                try { a.remove(); } catch (e) { /* ignore */ }
                try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ }
            }, 1500);
        } catch (e) {
            toast('导出失败：' + (e && e.message ? e.message : e));
            return;
        }
        toast('已导出 ' + cues.length + ' 句字幕：' + name);
        mirrorRefreshStat();
    }

    /** 配置变更（恢复默认 / 重新载入）后让记录器跟上勾选状态 */
    function mirrorSyncOnConfig() {
        try {
            if (config && config.exportMirror) mirrorRecStart();
            else mirrorRecStop();
        } catch (e) { /* ignore */ }
    }

    /** 「字幕放到进度条下方」：隐藏原生层，用 body 级覆盖层贴在控制栏下沿 */
    /** 原生 CC / 站点字幕层此刻是否真的在出字（有台词、看得见） */
    function nativeCcOn(layer) {
        // 1) 原生字幕轨（软 CC）正在显示且有 cue
        try {
            const vids = document.querySelectorAll('video');
            for (let i = 0; i < vids.length; i++) {
                const tracks = vids[i].textTracks;
                if (!tracks) continue;
                for (let j = 0; j < tracks.length; j++) {
                    const t = tracks[j];
                    if (!t || t.mode !== 'showing') continue;
                    if (t.kind !== 'captions' && t.kind !== 'subtitles') continue;
                    const cues = t.activeCues;
                    if (cues && cues.length) return true;
                }
            }
        } catch (e) { /* ignore */ }
        // 2) 站点自己的字幕层（就是页面上那层 DOM）已经有一句真台词
        try {
            const el = layer || (currentSubProfile() ? findSubLayer(currentSubProfile()) : null);
            if (!el) return false;
            let cs = null;
            try { cs = getComputedStyle(el); } catch (e) { return false; }
            if (!cs) return false;
            if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
            const r = el.getBoundingClientRect();
            if (r.width < 8 || r.height < 8) return false;
            const txt = String(el.textContent || '').trim();
            if (!txt) return false;
            return true;
        } catch (e) { return false; }
    }

    /**
     * 页面上是否已经有别的字幕在放：原生 CC/字幕轨（正在出字），或者翻译/双语插件自己的字幕层。
     * 命中就不再启用脚本自己的外挂字幕层（镜像/接管），免得两层叠在一起或把别人的字幕藏掉。
     * primary 是被本脚本接管的那个站点字幕层，它本身不算「别人的字幕」。
     */
    function externalSubActive(primary) {
        try {
            const vids = document.querySelectorAll('video');
            for (let i = 0; i < vids.length; i++) {
                const tracks = vids[i].textTracks;
                if (!tracks) continue;
                for (let j = 0; j < tracks.length; j++) {
                    const t = tracks[j];
                    if (!t || t.mode !== 'showing') continue;
                    if (t.kind !== 'captions' && t.kind !== 'subtitles') continue;
                    const cues = t.activeCues;
                    if (cues && cues.length) return true;
                }
            }
        } catch (e) { /* ignore */ }
        try {
            const SEL = '[class*="immersive-translate"], [id*="immersive-translate"], ' +
                '[class*="translate-subtitle"], [class*="subtitle-translate"], ' +
                '[class*="bilingual-subtitle"], [class*="dual-subtitle"], ' +
                '[class*="vsf-subtitle"], [class*="subtitle-plugin"], ' +
                '.ytp-caption-window-container';
            const list = document.querySelectorAll(SEL);
            for (let i = 0; i < list.length; i++) {
                const el = list[i];
                if (!el) continue;
                try {
                    if (el.closest('#' + PANEL_ID) || el.closest('#' + FAB_ID)) continue;
                    if (primary && (el === primary || primary.contains(el) || el.contains(primary))) continue;
                } catch (e) { /* ignore */ }
                let cs = null;
                try { cs = getComputedStyle(el); } catch (e) { continue; }
                if (!cs) continue;
                if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
                if (String(el.textContent || '').trim()) return true;
            }
        } catch (e) { /* ignore */ }
        return false;
    }

    function applyBelowBar(layer, profile) {
        iqMirrorLiveLayer = layer || iqMirrorLiveLayer;
        // 原生 CC / 站点字幕本身就在正常出字（或翻译插件在出字），且用户没自己挂外挂字幕 → 不另起脚本这一层
        // 例外：用户显式把「字幕搬到进度条下方」设成开（iqBelowBar === true）才照旧接管
        try {
            const hasLocal = (typeof localCues !== 'undefined' && localCues && localCues.length);
            const forced = (config.iqBelowBar === true);
            if (!hasLocal && !forced && (nativeCcOn(layer) || externalSubActive(layer))) { clearIqMirror(); return; }
        } catch (e) { /* ignore */ }
        const video = pickVideo();
        const vr = video ? video.getBoundingClientRect() : null;
        const at = (layer.offsetParent && layer.offsetParent !== document.body)
            ? layer.offsetParent.getBoundingClientRect() : null;
        const rect = (vr && vr.width > 160 && vr.height > 90) ? vr : (at && at.width > 160 ? at : vr);
        if (!rect || !rect.width) { clearIqMirror(); return; }
        document.querySelectorAll('[data-vsa-iq]').forEach((el) => {
            if (el === layer) return;
            el.removeAttribute('data-vsa-iq');
            ['bottom', 'top', 'max-width', 'opacity', 'visibility', 'height', 'pointer-events'].forEach((p) => el.style.removeProperty(p));
        });
        layer.setAttribute('data-vsa-iq', '1');
        restoreIqOverflow();
        const el = ensureIqMirror();
        iqHideSources(false);
        iqHideEls = subTextSources(layer, profile);
        if (layer && iqHideEls.indexOf(layer) < 0) iqHideEls.push(layer);
        // 监听所有字幕层（不只主层），双语第二轨更新时也要刷新覆盖层
        const observeTargets = [];
        iqHideEls.forEach((el) => { if (el && observeTargets.indexOf(el) < 0) observeTargets.push(el); });
        if (layer && observeTargets.indexOf(layer) < 0) observeTargets.push(layer);
        // 去重键必须带节点身份：爱奇艺/B站换句或切集时会新建一个 class 完全相同的字幕层，
        // 旧键（class 名）看起来没变，观察器就一直挂在已经被丢弃的旧节点上，镜像层从此不再刷新 → 「闪一下就不显示」
        const moKey = observeTargets.map((el) => {
            try {
                if (!el.__vsaObsUid) el.__vsaObsUid = ++iqObsSeq;
                return el.id || el.className || el.tagName;
            } catch (e) { return '?'; }
        }).join('|') + '#' + observeTargets.length + '@' +
            observeTargets.map((el) => String(el.__vsaObsUid || 0)).join(',');
        if (iqMirrorMoLayer !== moKey) {
            if (iqMirrorMo) { try { iqMirrorMo.disconnect(); } catch (e) { /* ignore */ } }
            iqMirrorMoLayer = moKey;
            iqMirrorMo = new MutationObserver(() => {
                if (iqMirrorRaf) return;
                iqMirrorRaf = requestAnimationFrame(() => {
                    iqMirrorRaf = 0;
                    try { syncIqMirror(iqMirrorLiveLayer); } catch (e) { /* ignore */ }
                });
            });
            observeTargets.forEach((el) => {
                try {
                    iqMirrorMo.observe(el, {
                        childList: true, subtree: true, characterData: true,
                        attributes: true, attributeFilter: ['style', 'class', 'hidden']
                    });
                } catch (e) { /* ignore */ }
            });
            vsaLog('镜像重绑观察', { 层数: observeTargets.length, 主层: layer ? (layer.id || layer.className || layer.tagName) : null });
        }
        syncIqMirror(layer);
        if (iqMirrorWorks) {
            iqHideEls = subTextSources(layer, profile);
            // 兜底：文本层本身也要盖住，否则站点层没被识别时会出现上下两份字幕
            if (layer && iqHideEls.indexOf(layer) < 0) iqHideEls.push(layer);
            iqHideSources(true);
        }
        const off = bottomOffsetPx();
        const lineEl = el.firstElementChild;
        const lineH = lineEl ? lineEl.getBoundingClientRect().height : 0;
        const fs0 = effectiveFontSize();
        const lh0 = Number(config.lineHeight) || 1.35;
        // 高度按最多两行估算，多行片头不会把 top 顶到画面中部
        const maxNeed = Math.round(fs0 * lh0 * 2.35 + 12);
        const estH = lineH || Math.round(fs0 * lh0) + 8;
        const need = Math.min(maxNeed, estH + 4);
        // 「进度条下方」：按控制栏/进度条下沿定位（功能名本意），挂 body fixed 层避免被播放器裁切。
        // 不贴整页/视口底——手机 YouTube 播放器只占上半，贴视口底会压在推荐流上。
        // 控制栏隐藏时回退到播放器底边；用户 bottomOffset 仍可微调。
        const vp = window.innerHeight || 0;
        const barSel = (profile && profile.bar) ? profile.bar : null;
        const barBot = iqBarBottom(rect, barSel);
        const hostEl = video ? findPlayerHost(video) : null;
        const hr = hostEl ? hostEl.getBoundingClientRect() : rect;
        const pic = pictureBox(video) || { left: rect.left, width: rect.width, bottom: rect.bottom, top: rect.top, height: rect.height };
        // 宽度：优先播放器宿主（竖屏片源塞进横屏框时不挤成一列）
        let boxLeft = Math.round(pic.left);
        let boxWidth = Math.round(pic.width);
        if (pic.height > pic.width * 1.1 && hr.width > pic.width * 1.2 && hr.width > 160) {
            boxLeft = Math.max(0, Math.round(Math.max(hr.left, 0)));
            boxWidth = Math.min(Math.round(hr.width), Math.max(0, (window.innerWidth || 0) - boxLeft));
        }
        // 顶边 = 控制栏下沿 + 小间隙 + 用户偏移；限制在「画面底 ~ 播放器底+字幕高」区间，绝不落到页面推荐区
        const gap = 4;
        let top = Math.round(barBot + gap + (Number(off) || 0));
        const minTop = Math.round(pic.bottom - need);           // 允许略压进画面底部
        const maxTop = Math.round(Math.min(
            Math.max(hr.bottom, pic.bottom) + 8,                // 最多略超出播放器底
            vp - need - 2
        ));
        top = Math.max(minTop, Math.min(maxTop, top));
        // 若控制栏下沿算出来反而跑到播放器很下方（异常），压回播放器底
        if (top > hr.bottom + need + 20) {
            top = Math.round(Math.max(pic.bottom, hr.bottom) - need - 6 + (Number(off) || 0));
            top = Math.max(0, Math.min(vp - need - 2, top));
        }
        placeIqMirror(el, boxLeft, boxWidth, top);
    }

    /**
     * 画面下方的黑边高度（px）：电影常见 2.35:1 放进 16:9 播放器，上下各留一条黑边。
     * 用 videoWidth/videoHeight 与实际显示框推算「画面底边」，再减去 host 底边得到黑条厚度。
     * 无黑边（比例吻合 / 缺元数据 / 已裁切铺满）返回 0，调用方回落到「距底部 %」。
     */
    function barHeight(hostEl, videoEl) {
        if (!hostEl || !videoEl) return 0;
        const vw = Number(videoEl.videoWidth) || 0;
        const vh = Number(videoEl.videoHeight) || 0;
        if (!vw || !vh) return 0;
        const hr = hostEl.getBoundingClientRect();
        const vr = videoEl.getBoundingClientRect();
        if (!hr.height || !vr.height || !vr.width) return 0;
        let fit = 'contain';
        try { fit = String(getComputedStyle(videoEl).objectFit || 'contain').toLowerCase(); } catch (e) { /* ignore */ }
        // 画面在 video 元素内真正显示的高度：cover 裁掉两侧、fill 拉伸 → 元素高度就是画面高度
        const picH = (fit === 'cover' || fit === 'fill')
            ? vr.height
            : Math.min(vr.height, vr.width / (vw / vh));
        const gap = hr.bottom - (vr.bottom - (vr.height - picH) / 2);
        const bar = Math.round(gap);
        return bar > 4 ? bar : 0;
    }

    /**
     * 画面真正占的矩形（视口坐标）：按 object-fit 还原，不看 video 元素框。
     * 爱奇艺/腾讯把 <video> 拉满整个播放器再 contain，元素框比画面大得多，
     * 用元素框算「底部」会差出一条黑边的高度，字幕就永远进不了画面外的黑条。
     */
    function pictureBox(video) {
        if (!video) return null;
        const vr = video.getBoundingClientRect();
        const vw = Number(video.videoWidth) || 0;
        const vh = Number(video.videoHeight) || 0;
        let fit = 'contain';
        try { fit = String(getComputedStyle(video).objectFit || 'contain').toLowerCase(); } catch (e) { /* ignore */ }
        if (!vw || !vh || fit === 'fill' || fit === 'none' || fit === 'cover') {
            return { left: vr.left, right: vr.right, top: vr.top, bottom: vr.bottom, width: vr.width, height: vr.height };
        }
        const s = Math.min(vr.width / vw, vr.height / vh) || 0;
        const w = vw * s;
        const h = vh * s;
        if (!w || !h) return { left: vr.left, right: vr.right, top: vr.top, bottom: vr.bottom, width: vr.width, height: vr.height };
        return {
            left: vr.left + (vr.width - w) / 2, right: vr.left + (vr.width + w) / 2,
            top: vr.top + (vr.height - h) / 2, bottom: vr.top + (vr.height + h) / 2,
            width: w, height: h,
        };
    }

    /**
     * 非全屏兜底：站点把自己的字幕层挂在「整页级」容器里，我们写的 bottom:12% 是按整页高度算的，
     * 于是字幕跑到页面最底、视口之外（「字幕以页面为底 跳出窗口外」）。
     * 实测该层已经远在画面下方或整个出了视口时，钉回视频画面底：
     * - 绝对定位层：按 offsetParent 换算 px（跟着页面滚动也不会漂）
     * - fixed 层：按视口换算
     * 全屏不介入（全屏容器本身就是屏幕，画面底≈屏幕底）。
     * YouTube 同一口径：非全屏停在播放器/画面底，不落整窗/整页底；全屏才落屏幕底。
     */
    function clampPageAnchoredSub(el, video) {
        try {
            if (!el || !el.style || !video) return;
            const fsRoot = document.fullscreenElement || document.webkitFullscreenElement;
            if (fsRoot) {
                // 进全屏：撤掉非全屏时的兜底内联值，交回站点/播放器自己定位
                if (el.getAttribute && el.getAttribute('data-vsa-clamp') === '1') {
                    let saved = null;
                    try { saved = JSON.parse(el.getAttribute('data-vsa-clamp-saved') || 'null'); } catch (e) { saved = null; }
                    try {
                        if (saved) Object.keys(saved).forEach((k) => {
                            if (saved[k]) el.style.setProperty(k, saved[k], 'important');
                            else el.style.removeProperty(k);
                        });
                    } catch (e) { /* ignore */ }
                    if (el.removeAttribute) el.removeAttribute('data-vsa-clamp');
                    if (el.removeAttribute) el.removeAttribute('data-vsa-clamp-saved');
                }
                return;
            }
            if (el.id === 'vsa-local-sub' || el.id === 'vsa-iq-mirror') return;
            if (el.closest && el.closest('#vsa-local-sub, #vsa-iq-mirror, #' + PANEL_ID + ', #' + FAB_ID + ', #vsa-substate')) return;
            const pic = pictureBox(video);
            if (!pic || !pic.height) return;
            const r = el.getBoundingClientRect();
            if (!r || r.height < 4 || r.width < 60) return;
            const vpH = window.innerHeight || 0;
            if (!vpH) return;
            const hostEl = findPlayerHost(video);
            const hr = hostEl ? hostEl.getBoundingClientRect() : pic;
            const baseBottom = Math.min(vpH, Math.max(pic.bottom, hr.bottom));
            const tol = Math.max(28, Math.round(pic.height * 0.25));
            const outOfView = r.top > vpH - 2 || r.bottom > vpH + 2;
            const tooLow = r.top > baseBottom + tol;
            if (!outOfView && !tooLow) return;
            if (el.getAttribute && el.getAttribute('data-vsa-clamp') !== '1') {
                try {
                    el.setAttribute('data-vsa-clamp-saved', JSON.stringify({
                        position: el.style.getPropertyValue('position'),
                        left: el.style.getPropertyValue('left'),
                        right: el.style.getPropertyValue('right'),
                        top: el.style.getPropertyValue('top'),
                        width: el.style.getPropertyValue('width'),
                        bottom: el.style.getPropertyValue('bottom'),
                    }));
                } catch (e) { /* ignore */ }
            }
            let cs = null;
            try { cs = getComputedStyle(el); } catch (e) { cs = null; }
            const pos = cs ? String(cs.position || '') : '';
            const gap = Math.max(6, Math.round(pic.height * 0.06));
            if (pos === 'fixed') {
                el.style.setProperty('position', 'fixed', 'important');
                el.style.setProperty('left', Math.round(Math.max(0, pic.left)) + 'px', 'important');
                el.style.setProperty('width', Math.round(pic.width) + 'px', 'important');
                el.style.setProperty('right', 'auto', 'important');
                el.style.setProperty('top', 'auto', 'important');
                el.style.setProperty('bottom', Math.max(0, Math.round(vpH - pic.bottom + gap)) + 'px', 'important');
            } else {
                const cb = el.offsetParent || el.parentElement || document.body;
                const cbR = cb ? cb.getBoundingClientRect() : null;
                const cbBottom = cbR ? cbR.bottom : vpH;
                const cbLeft = cbR ? cbR.left : 0;
                el.style.setProperty('position', 'absolute', 'important');
                el.style.setProperty('left', Math.round(pic.left - cbLeft) + 'px', 'important');
                el.style.setProperty('width', Math.round(pic.width) + 'px', 'important');
                el.style.setProperty('right', 'auto', 'important');
                el.style.setProperty('top', 'auto', 'important');
                el.style.setProperty('bottom', Math.round(cbBottom - (pic.bottom - gap)) + 'px', 'important');
            }
            el.style.setProperty('margin-bottom', '0', 'important');
            el.setAttribute('data-vsa-clamp', '1');
        } catch (e) { /* ignore */ }
    }

    /** 这块里有没有真正给人看的内容（文字/图/视频），还是只是个背景填充层 */
    function hasVisibleContent(el) {
        if (!el || !el.querySelector) return false;
        try {
            if (el.querySelector('img, video, canvas, picture')) return true;
            const t = String(el.innerText || el.textContent || '').trim();
            return t.length > 0;
        } catch (e) { return false; }
    }

    /** 判一段命中的元素算不算「真的挡路的页面内容」：文档流里、且有内容才认，浮层和纯背景层不认 */
    function blockTopAt(el, host, picBottom) {
        let node = el;
        for (let i = 0; i < 5 && node && node !== document.body && node !== document.documentElement; i += 1) {
            if (host && host.contains(node)) return null;
            let cs = null;
            try { cs = getComputedStyle(node); } catch (e) { return null; }
            // 跳过广告 / 意见反馈 / 小窗播放这类浮层，正是它们把字幕顶回画面里的
            if (cs && (cs.position === 'fixed' || cs.position === 'absolute')) return null;
            const r = node.getBoundingClientRect();
            const wideEnough = r.width >= Math.max(160, (window.innerWidth || 0) * 0.25);
            if (r.height > 24 && wideEnough && r.top >= picBottom - 1 && hasVisibleContent(node)) {
                return Math.round(r.top);
            }
            node = node.parentElement;
        }
        return null;
    }

    /** 画面下方真正挡路的页面内容上沿（推荐流、剧集列表、简介）；找不到返回 null */
    function pageContentTop(pic, host) {
        const vp = window.innerHeight || 0;
        if (!pic || pic.bottom >= vp - 1) return null;
        const x = Math.round(Math.min(Math.max(pic.left + pic.width / 2, 1), Math.max(1, (window.innerWidth || 1) - 1)));
        const step = Math.max(10, Math.round(pic.height * 0.12));
        let top = null;
        for (let y = Math.round(pic.bottom) + 3; y < vp; y += step) {
            let list = [];
            try { list = document.elementsFromPoint ? document.elementsFromPoint(x, Math.min(vp - 1, y)) : []; } catch (e) { list = []; }
            for (let i = 0; i < list.length; i += 1) {
                const el = list[i];
                if (!el || el === document.body || el === document.documentElement) continue;
                if (host && host.contains(el)) continue;
                const t = blockTopAt(el, host, pic.bottom);
                if (t !== null) { top = top === null ? t : Math.min(top, t); break; }
            }
        }
        return top;
    }

    /**
     * 画面外可用黑区（视口坐标）：从画面底边一路到「播放器底 / 视口底」。
     * 播放器下方是空着的（黑条、背景、什么都没铺）就一路贴到屏幕底；
     * 只有下方真的排着正文（简介、选集、推荐流）才收在正文上沿，不压内容。
     */
    function outerBlackBand(video) {
        const pic = pictureBox(video);
        if (!pic) return null;
        const vp = window.innerHeight || 0;
        const host = findPlayerHost(video);
        const hr = host ? host.getBoundingClientRect() : pic;
        let bottom = Math.min(vp, Math.max(hr.bottom, pic.bottom));
        const cut = pageContentTop(pic, host);
        if (cut !== null && cut > pic.bottom) bottom = Math.min(bottom, cut);
        // 找不到正文时也停在播放器底，不要默认甩到视口底（手机站播放器只占上半）
        // 仅当播放器几乎铺满视口（全屏/沉浸）时，才允许贴到屏幕底
        else if (hr.bottom >= vp - 24 || pic.bottom >= vp - 24) bottom = vp;
        else bottom = Math.min(vp, Math.max(hr.bottom, pic.bottom));
        if (bottom < pic.bottom) bottom = Math.min(vp, Math.max(pic.bottom, hr.bottom));
        // 竖屏片源被塞进横向播放器时，画面两侧全是黑条；字幕按播放器宽度排，别被画面宽度挤成一列
        let box = null;
        if (pic.height > pic.width * 1.1 && hr.width > pic.width * 1.2 && hr.width > 160) {
            const left = Math.max(0, Math.round(Math.max(hr.left, 0)));
            const width = Math.min(Math.round(hr.width), Math.max(0, (window.innerWidth || 0) - left));
            if (width > pic.width + 60) box = { left, width };
        }
        return { top: Math.max(0, pic.bottom), bottom: Math.min(vp, Math.max(bottom, pic.bottom)), pic, box };
    }

    /**
     * 把 need 高的一行放进黑区：默认贴黑区下沿（留 6px，此时就是屏幕/播放器底），
     * 微调正值继续往下（最多压到黑区下沿 2px），负值往上挪进黑条甚至画面里。
     */
    function bandTop(band, need, off) {
        if (!band) return null;
        const vp = window.innerHeight || 0;
        let top = band.bottom - need - 6 + (Number(off) || 0);
        top = Math.min(top, band.bottom - need - 2);
        top = Math.min(top, vp - need - 2);
        top = Math.max(0, top);
        return Math.round(top);
    }

    /**
     * 找播放器宿主：优先带 player/video 语义的祖先。仅用于识别外圈黑边，不改宿主样式。
     */
    function findPlayerHost(videoEl) {
        if (!videoEl) return null;
        let el = videoEl.parentElement;
        let best = el;
        let steps = 0;
        while (el && el !== document.body && el !== document.documentElement && steps < 8) {
            const cls = String(el.className || '').toLowerCase();
            const id = String(el.id || '').toLowerCase();
            if (/player|video-wrap|video-box|media-box|player-container|player-wrapper|vjs-|html5-video|html5-video-player|html5-video-container|ytp-|bpx-player|txp-|iqp-|xgplayer|dplayer|artplayer|flashbox/.test(cls + ' ' + id)) {
                best = el;
                if (/iqp-player|flashbox|iqp-player-container/.test(cls + ' ' + id)) break;
                // YouTube：优先落到 .html5-video-player（电影页/剧场模式也在这一层）
                if (/html5-video-player|ytp-player/.test(cls + ' ' + id)) break;
                if (!/iqiyi|iq\.com/i.test(location.hostname || '')) break;
            }
            const r = el.getBoundingClientRect();
            const vr = videoEl.getBoundingClientRect();
            if (r.width > vr.width + 8 || r.height > vr.height + 8) best = el;
            el = el.parentElement;
            steps += 1;
        }
        return best || videoEl.parentElement;
    }

    /**
     * 分析黑边：以 video 元素内 object-fit:contain 的 letterbox / pillarbox 为主。
     * 外圈空隙只作参考，不单独驱动大幅缩放，避免裁切过度导致字幕被裁掉。
     * 返回 { barX, barY, letterbox, pillarbox, maxBar }；竖屏或已 cover 时 maxBar=0。
     */
    function analyzeBars(videoEl) {
        const empty = { barX: 0, barY: 0, letterbox: false, pillarbox: false, maxBar: 0 };
        if (!videoEl) return empty;
        const vw = Number(videoEl.videoWidth) || 0;
        const vh = Number(videoEl.videoHeight) || 0;
        const vr = videoEl.getBoundingClientRect();
        if (!vw || !vh || !vr.height || !vr.width) return empty;
        // 竖屏不自动裁：铺满横向会砍掉大半画面
        if (vw < vh) return empty;

        let fit = 'contain';
        try {
            const raw = (cropState && cropState.video === videoEl)
                ? (cropState.prevFit || 'contain')
                : (getComputedStyle(videoEl).objectFit || 'contain');
            fit = String(raw).toLowerCase();
        } catch (e) { /* ignore */ }
        // 已是 cover/fill（站点自带或我们裁过且不再用 prevFit 重算时）视为无黑边
        // 自己裁切时上面已改用 prevFit，仍可算出真实黑边以便保持 cover
        if (fit === 'cover' || fit === 'fill' || fit === 'none') return empty;

        const srcRatio = vw / vh;
        const boxRatio = vr.width / vr.height || 1;
        let picW, picH;
        if (srcRatio > boxRatio) {
            // 源更宽 → 上下留黑（letterbox）
            picW = vr.width;
            picH = vr.width / srcRatio;
        } else {
            // 源更窄 → 左右留黑（pillarbox）
            picH = vr.height;
            picW = vr.height * srcRatio;
        }
        let barX = Math.max(0, Math.round((vr.width - picW) / 2));
        let barY = Math.max(0, Math.round((vr.height - picH) / 2));

        // 外圈：宿主明显大于 video 时，把空隙折算进 bar（仅增强检测，不放大 scale）
        try {
            const host = findPlayerHost(videoEl);
            if (host && host !== videoEl) {
                const hr = host.getBoundingClientRect();
                if (hr.width > 40 && hr.height > 40) {
                    const outerX = Math.max(0, Math.round((hr.width - vr.width) / 2));
                    const outerY = Math.max(0, Math.round((hr.height - vr.height) / 2));
                    // 只把「真正空出一截」的外圈算进去，避免把控件栏/标题栏当成黑边
                    if (outerY >= 8 && outerY < hr.height * 0.25) barY = Math.max(barY, outerY);
                    if (outerX >= 8 && outerX < hr.width * 0.25) barX = Math.max(barX, outerX);
                }
            }
        } catch (e) { /* ignore */ }

        // 阈值恢复到 6px，减少误触发
        const letterbox = barY >= 6;
        const pillarbox = barX >= 6;
        const maxBar = Math.max(letterbox ? barY : 0, pillarbox ? barX : 0);
        return { barX, barY, letterbox, pillarbox, maxBar };
    }

    /**
     * 分析黑边（内圈 + 外圈）：
     * 1) 内圈：video 元素内 object-fit:contain 造成的 letterbox / pillarbox
     * 2) 外圈：video 元素相对播放器宿主未铺满时四周的空隙
     * 返回 { barX, barY, letterbox, pillarbox, maxBar, outerX, outerY, scale }；
     * 竖屏或已 cover/fill 时 maxBar=0。自己已裁切时用 cropState.prevFit 还原再算。
     */
    function analyzeBars(videoEl) {
        const empty = { barX: 0, barY: 0, letterbox: false, pillarbox: false, maxBar: 0, outerX: 0, outerY: 0, scale: 1 };
        if (!videoEl) return empty;
        const vw = Number(videoEl.videoWidth) || 0;
        const vh = Number(videoEl.videoHeight) || 0;
        const vr = videoEl.getBoundingClientRect();
        if (!vw || !vh || !vr.height || !vr.width) return empty;
        // 竖屏不自动裁：铺满横向会砍掉大半画面
        if (vw < vh) return empty;

        let fit = 'contain';
        try {
            const raw = (cropState && cropState.video === videoEl)
                ? (cropState.prevFit || 'contain')
                : (getComputedStyle(videoEl).objectFit || 'contain');
            fit = String(raw).toLowerCase();
        } catch (e) { /* ignore */ }
        // 已在 cover/fill 且我们自己裁过 → 认为无黑边；站点自己 cover 也视为无黑边
        if ((fit === 'cover' || fit === 'fill' || fit === 'none') && !(cropState && cropState.video === videoEl && config.cropBars)) {
            return empty;
        }

        const srcRatio = vw / vh;
        const boxRatio = vr.width / vr.height || 1;
        let picW, picH;
        if (srcRatio > boxRatio) {
            // 源更宽 → 上下留黑（letterbox）
            picW = vr.width;
            picH = vr.width / srcRatio;
        } else {
            // 源更窄 → 左右留黑（pillarbox）
            picH = vr.height;
            picW = vr.height * srcRatio;
        }
        let barX = Math.max(0, Math.round((vr.width - picW) / 2));
        let barY = Math.max(0, Math.round((vr.height - picH) / 2));

        // 外圈黑边：播放器宿主比 video 元素大（黑边在容器上）
        let outerX = 0, outerY = 0;
        try {
            const host = findPlayerHost(videoEl);
            if (host && host !== videoEl) {
                const hr = host.getBoundingClientRect();
                if (hr.width > 40 && hr.height > 40) {
                    outerX = Math.max(0, Math.round((hr.width - vr.width) / 2));
                    outerY = Math.max(0, Math.round((hr.height - vr.height) / 2));
                    // 宿主更大时，按宿主尺寸重算内圈，避免只看到 video 自身比例
                    const hostRatio = hr.width / hr.height;
                    let hPicW, hPicH;
                    if (srcRatio > hostRatio) {
                        hPicW = hr.width;
                        hPicH = hr.width / srcRatio;
                    } else {
                        hPicH = hr.height;
                        hPicW = hr.height * srcRatio;
                    }
                    const hostBarX = Math.max(0, Math.round((hr.width - hPicW) / 2));
                    const hostBarY = Math.max(0, Math.round((hr.height - hPicH) / 2));
                    // 取更显著的一侧，兼顾「元素内黑边」与「相对宿主黑边」
                    barX = Math.max(barX, hostBarX, outerX > 4 ? outerX : 0);
                    barY = Math.max(barY, hostBarY, outerY > 4 ? outerY : 0);
                }
            }
        } catch (e) { /* ignore */ }

        // 阈值：小余量忽略，避免 16:9 精确匹配时的浮点误差
        const letterbox = barY >= 4;
        const pillarbox = barX >= 4;
        const maxBar = Math.max(letterbox ? barY : 0, pillarbox ? barX : 0);
        // 铺满所需缩放：按「较短一边顶满」估算，供 transform 兜底
        let scale = 1;
        if (maxBar > 0 && vr.width > 0 && vr.height > 0) {
            const needW = vr.width / Math.max(1, picW);
            const needH = vr.height / Math.max(1, picH);
            scale = Math.max(needW, needH, 1);
            if (scale > 1.01 && scale < 1.02) scale = 1; // 噪声
        }
        return { barX, barY, letterbox, pillarbox, maxBar, outerX, outerY, scale };
    }

    /** 兼容旧调用：返回最大有效黑边 px */
    function naturalBar(videoEl) {
        return analyzeBars(videoEl).maxBar;
    }

    function letterboxBottom(hostEl, videoEl) {
        if (!config.letterbox) return 0;
        return barHeight(hostEl, videoEl);
    }

    /** 只给「字幕文本层」定位（px）；铺满播放器的遮罩层不动；透明度只在用户调低时才施加，保留播放器自身的逐行淡入淡出 */
    function tuneSubLayer() {
        const profile = currentSubProfile();
        if (!profile) return;
        if (!belowBarOn(profile) && profile.id !== 'iqiyi') {
            if (document.querySelector('[data-vsa-iq]')) clearIqiyi();
            return;
        }
        const layer = findSubLayer(profile);
        if (!layer) { clearIqMirror(); return; }
        markSubLive(layer);   // 接管到字幕层就记一笔，右上角徽标据此认「有外挂字幕可显示」
        if (belowBarOn(profile)) { applyBelowBar(layer, profile); return; }
        clearIqMirror();
        const cs = getComputedStyle(layer);
        if (cs.position !== 'absolute' && cs.position !== 'fixed') return; // 非定位层不硬改，交给 CSS 排版
        const host = layer.offsetParent || layer.parentElement || document.body;
        const hostH = Math.round(host.getBoundingClientRect().height) || window.innerHeight;
        const layerH = layer.getBoundingClientRect().height || parseFloat(cs.height) || 0;
        if (layerH > hostH * 0.5) return; // 全屏遮罩层：不直接定位，交给其内部文本元素
        // 换层（切集/进出全屏重建 DOM）时清掉旧层残留的内联样式
        document.querySelectorAll('[data-vsa-iq]').forEach((el) => {
            if (el === layer) return;
            el.removeAttribute('data-vsa-iq');
            ['bottom', 'top', 'max-width', 'opacity'].forEach((p) => el.style.removeProperty(p));
        });
        layer.setAttribute('data-vsa-iq', '1');
        const bottom = Math.max(0, Math.min(40, Number(config.bottom) || 0));
        const maxW = Math.max(40, Math.min(100, Number(config.maxWidth) || 90));
        const op = Math.max(0.2, Math.min(1, Number(config.opacity) || 1));
        // 默认按「距底部 %」定位；有黑条时改为在黑条里垂直居中（底边距 = (黑条 - 字幕层高) / 2）
        let bottomPx = Math.round((hostH * bottom) / 100);
        const bar = letterboxBottom(host, pickVideo());
        if (bar > 0) bottomPx = Math.max(2, Math.round((bar - layerH) / 2));
        const iqOffPx = bottomOffsetPx();
        bottomPx = Math.max(-150, bottomPx - iqOffPx);   // 正值下移 → 底距减小
        // 下移到播放器外时放开祖先 overflow，否则会被容器裁掉（回到非负值时立即还原）
        if (bottomPx < 0) revealIqOverflow(layer.parentElement, true);
        else restoreIqOverflow();
        layer.style.setProperty('bottom', bottomPx + 'px', 'important');
        layer.style.setProperty('max-width', maxW + '%', 'important');
        if (op < 1) layer.style.setProperty('opacity', String(op), 'important');
        else layer.style.removeProperty('opacity');
        if (cs.top !== 'auto') layer.style.setProperty('top', 'auto', 'important');
    }

    /** WeTV/腾讯偶发占位文案（无英文字幕轨时仍挂一个 "No Subtitle" 节点），不要被强制样式放大 */
    const SUB_PLACEHOLDER_RE = /^\s*(no\s*subtitle|no\s*captions?|暂无字幕|无字幕|none)\s*$/i;
    /**
     * WeTV 等会把轨名/类型标签写进字幕层：中文(简体)、玄幻、English…
     * 覆盖层抄字时必须滤掉，否则要么叠在台词中间，要么被当成「有字」后把真字幕藏掉只剩标签。
     */
    const SUB_TRACK_LABEL_RE = /^\s*(?:no\s*subtitle|no\s*captions?|暂无字幕|无字幕|none|off|closed\s*captions?|cc|english|eng|chinese|chs|cht|simplified|traditional|中文(?:\s*[（(]?[简繁]体?[）)]?)?|简体(?:中文)?|繁体(?:中文)?|繁體(?:中文)?|英文|英语|日文|日语|韩文|韩语|韓文|韓語|泰文|泰语|越南文|越南语|印尼文|印尼语|马来文|馬來文|马来语|葡萄牙文|西班牙文|法文|法语|德文|德语|俄文|俄语|阿拉伯文|玄幻|仙侠|武侠|都市|言情|古装|现代|喜剧|爱情|悬疑|犯罪|动作|科幻|奇幻|剧情|综艺|纪录片|电影|电视剧|动漫)\s*$/i;
    /** 类型串：爱情·奇幻·古装 / 都市 · 家庭（允许分隔符两侧空格） */
    const SUB_GENRE_CHAIN_RE = /^(?:[\u4e00-\u9fff]{1,8}\s*[·•‧・\/\|、]\s*){1,}[\u4e00-\u9fff]{1,8}$/;
    /** 节目标题+版本号：xxx4.0 / 第x季（整行且无对白语气才当元数据） */
    const SUB_SHOW_META_RE = /(?:\d+\.\d+|第\s*[0-9一二三四五六七八九十]+[季部集])\s*$/;
    /** 剧名后缀：（未剪辑版）等 */
    const SUB_SHOW_SUFFIX_RE = /[（(]\s*(?:未?剪辑|完整|院线|网络|特别|纪念|导演|加长|剧场|电视|番外|精编|修复)\s*版\s*[）)]\s*$/;
    /**
     * 仅过滤「一眼就是轨名/类型/剧名」的行。
     * 短对白（如「走」「好」「什么」）绝不能当标签丢掉——漏句优先于多滤一条元数据。
     */
    function isTrackLabelLine(s) {
        const t = String(s || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
        if (!t) return true;
        if (SUB_PLACEHOLDER_RE.test(t)) return true;
        if (SUB_TRACK_LABEL_RE.test(t)) return true;
        // 类型链整行：爱情·奇幻·古装 / 都市 · 家庭
        if (SUB_GENRE_CHAIN_RE.test(t)) return true;
        // 去掉空格后再判一次类型链
        const compact = t.replace(/\s+/g, '');
        if (compact !== t && /^(?:[\u4e00-\u9fff]{1,8}[·•‧・\/\|、]){1,}[\u4e00-\u9fff]{1,8}$/.test(compact)) return true;
        // 剧名后缀整行：分手代理（未剪辑版）
        if (SUB_SHOW_SUFFIX_RE.test(t)) return true;
        // 轨名：中文(简体)
        if (t.length <= 12 && /^(中文|English|ENG|CHS|CHT)/i.test(t) && /[（(简繁体體)）]/.test(t)) return true;
        // 版本号结尾且整行像标题（较长、无对白语气）——短句不走这条，避免误杀
        if (t.length >= 8 && SUB_SHOW_META_RE.test(t) && !/[吗呢吧啊呀了嘛，。！？我你他]/.test(t)) return true;
        // 热播列表常见纯类型词（2～4 字、无语气）：都市/家庭/战斗 等，仅当整行只有这些时丢
        if (t.length <= 4 && /^[\u4e00-\u9fff]+$/.test(t) && /^(玄幻|奇幻|仙侠|武侠|都市|言情|古装|现代|喜剧|爱情|悬疑|犯罪|动作|科幻|剧情|综艺|家庭|战斗|穿越|重生|甜宠|虐恋|谍战|军旅|年代|青春|校园)$/.test(t)) return true;
        // 弹幕设置面板标题：屏蔽弹幕类型 / 弹幕开关 / 弹幕速度 等（整行短句、无对白语气）
        if (t.length <= 12 && /弹幕/.test(t) && /(类型|屏蔽|设置|开关|显示|隐藏|速度|字号|颜色|透明度|位置|条数|滚动|样式|时段|层级)/.test(t)) return true;
        return false;
    }
    function dialogueScore(s) {
        const t = String(s || '').trim();
        if (!t) return -999;
        if (isTrackLabelLine(t)) return -100;
        // 基础分：有字就给分，短对白也保留
        let sc = 20 + Math.min(t.length, 40);
        if (/[，。！？…—,.!?]/.test(t)) sc += 20;
        if (/[吗呢吧啊呀了嘛]$/.test(t)) sc += 25;
        if (/[\u4e00-\u9fff]/.test(t)) sc += 10;
        if (/[我你他她它们在是有会能要叫让被给]/.test(t)) sc += 10;
        // 元数据降权（已被 isTrackLabelLine 的多数情况直接剔除）
        if (SUB_SHOW_META_RE.test(t)) sc -= 40;
        if (SUB_SHOW_SUFFIX_RE.test(t)) sc -= 50;
        if (SUB_GENRE_CHAIN_RE.test(t)) sc -= 50;
        if (/[·•‧・]/.test(t) && t.length <= 28) sc -= 30;
        return sc;
    }
    /** 去重 + 去掉明确元数据行；有多行时优先对白，但不因「短」丢弃唯一一行 */
    function cleanSubLines(text) {
        if (!text) return '';
        let t = String(text).replace(/\u00a0/g, ' ');
        t = t.replace(/(?:^|\s)(?:中文\s*[（(]?\s*[简繁]体?\s*[）)]?|English|No\s*Subtitle)\s*$/gim, '');
        const lines = t.split(/\n+/).map((s) => s.replace(/[ \t]+/g, ' ').trim()).filter(Boolean);
        const seen = new Set();
        const uniq = [];
        lines.forEach((s) => {
            const key = s.replace(/\s+/g, '');
            if (seen.has(key)) return;
            seen.add(key);
            uniq.push(s);
        });
        let kept = uniq.filter((s) => !isTrackLabelLine(s));
        // 全被滤掉时：回退最长「非标签」行；若只剩轨名则保持空白（让原生层自己显示，避免盖成空）
        if (!kept.length && uniq.length) {
            const candidates = uniq.filter((s) =>
                !SUB_PLACEHOLDER_RE.test(s) &&
                !SUB_GENRE_CHAIN_RE.test(s) &&
                !SUB_SHOW_SUFFIX_RE.test(s) &&
                !(s.length <= 12 && /^(中文|English|ENG|CHS|CHT)/i.test(s))
            ).sort((a, b) => b.length - a.length);
            if (candidates.length) kept = [candidates[0]];
        }
        if (kept.length > 1) {
            const scored = kept.map((s) => ({ s, sc: dialogueScore(s) }));
            scored.sort((a, b) => b.sc - a.sc);
            const best = scored[0].sc;
            // 保留高分行；中英双语可能两行都是对白
            const good = scored.filter((x) => x.sc >= best - 25 && x.sc >= 15);
            kept = (good.length ? good : scored.slice(0, 1)).slice(0, 2).map((x) => x.s);
        }
        return kept.join('\n');
    }
    /** 有可显示文本即可藏原生（短对白也算） */
    function isRealDialogueText(text) {
        const t = cleanSubLines(text);
        if (!t) return false;
        const compact = t.replace(/\s+/g, '');
        // 至少 1 个汉字或 2 个字母数字，即视为有效字幕
        if (/[\u4e00-\u9fff]/.test(compact)) return true;
        if (compact.length >= 2) return true;
        return false;
    }
    /**
     * 全站：字幕「设置菜单 / 语言列表」与真正的字幕显示层严格分开。
     * 覆盖 WeTV、B站国际、优酷国际、爱奇艺 iq.com、iyf 等播放器的菜单壳。
     */
    function isSubUiChrome(el) {
        if (!el || !el.closest) return false;
        try {
            if (el.closest(
                // 腾讯 / WeTV
                '[class*="txp-menu"], [class*="txp_menu"], ' +
                '[class*="txp-panel"], [class*="txp_panel"], ' +
                '[class*="txp-setting"], [class*="txp_setting"], ' +
                '[class*="txp-control"], [class*="txp_control"], ' +
                '[class*="txp-player-ctrl"], [class*="player-ctrl"], ' +
                // B站 bpx / 弹幕
                '[class*="bpx-player-ctrl"], [class*="bpx-player-setting"], ' +
                '[class*="bpx-player-panel"], [class*="bui-select"], ' +
                '[class*="bpx-player-ctrl-subtitle"], ' +
                '[class*="bpx-player-row-dm"], [class*="bilibili-player-video-danmaku"], ' +
                '[class*="danmaku"], [class*="danmu"], [class*="barrage"], [class*="bullet-screen"], ' +
                // 爱奇艺 iqp / intl
                '[class*="iqp-menu"], [class*="iqp-panel"], [class*="iqp-setting"], ' +
                '[class*="iqp-ctrl"], [class*="iqp-mb-c-"], ' +
                // 优酷
                '[class*="yk-ctrl"], [class*="controlbar"], [class*="h5-ctrl"], ' +
                // 滑块设置面板（音量/亮度/弹幕类型滑块）与 VIP 入口/会员推荐副标题
                '[class*="slider-container"], [class*="slider-wrap"], [class*="slider-panel"], ' +
                '[class*="vipentrance"], [class*="vip-entrance"], [class*="member-entry"], ' +
                '[class*="member-subtitle"], [class*="vip-subtitle"], ' +
                // 片头预热 / 海报遮罩 / 站点弹层（preplay-layer、kui-layer、poster）
                '[class*="preplay"], [class*="kui-layer"], [class*="poster"], [class*="cover-layer"], ' +
                // 通用弹窗 / Toast / 提示
                '[class*="toast"], [class*="notice"], [class*="alert"], [class*="tooltip"], ' +
                '[class*="notify"], [class*="tip-layer"], [class*="floating-msg"], ' +
                // 通用 / iyf / video.js
                '[class*="subtitle-menu"], [class*="subtitle_menu"], ' +
                '[class*="caption-menu"], [class*="vjs-menu"], [class*="vjs-menu-item"], ' +
                '[class*="lang-list"], [class*="language-list"], [class*="language-item"], ' +
                '[class*="setting-panel"], [class*="settings-panel"], ' +
                '[role="menu"], [role="listbox"], [role="dialog"], [role="listitem"], [role="alert"]'
            )) return true;
            const cls = String(el.className || '') + ' ' + String((el.parentElement && el.parentElement.className) || '');
            // 明确是菜单项/选项，且不是字幕文本层
            if (/menu|panel|setting|control|listbox|dropdown|select|btn|button|tab|item-label|menu-item|vjs-menu|danmu|danmaku|barrage|toast|notice|alert|tooltip|notify/i.test(cls) &&
                !/subtitle-text|subtitles-container|caption-window|caption-segment|text-track-cue|bpx-player-subtitle-panel-text|iqp-subtitle-text/i.test(cls)) {
                if (/item|option|label|menu|panel|setting|ctrl/i.test(cls)) return true;
            }
        } catch (e) { /* ignore */ }
        return false;
    }
    // 兼容旧名
    function isTxUiChrome(el) { return isSubUiChrome(el); }
    function isSubPlaceholderText(el) {
        if (!el) return false;
        try {
            if (isSubUiChrome(el)) return true; // 菜单里的 No Subtitle / 中文 / English 一律不当字幕
            const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
            if (!t) return false;
            if (SUB_PLACEHOLDER_RE.test(t)) return true;
            // WeTV 轨名/类型标签（中文简体、玄幻…）也不当字幕强写
            if (isTrackLabelLine(t)) return true;
            // 纯占位短英文，不含汉字
            if (t.length <= 24 && /no\s*subtitle/i.test(t) && !/[\u4e00-\u9fff\u3400-\u4dbf]/.test(t)) return true;
        } catch (e) { /* ignore */ }
        return false;
    }

    // ---------- 腾讯视频（v.qq.com）/ WeTV（wetv.vip）字幕层适配 ----------
    // txplayer 的字幕容器带 txp-subtitle* / txp_subtitle* 类名；控制栏里同前缀的是「字幕」按钮/菜单，按类名剔除。
    function findTxLayer() {
        if (!/(^|\.)(v\.qq\.com|wetv\.vip|wetv\.com|m\.wetv\.vip)$/i.test(location.hostname)) return null;
        const out = [];
        document.querySelectorAll(
            '.txp-subtitles, .txp-subtitles-container, .txp-subtitle-container, .txp-subtitle-wrap, ' +
            '.txp_subtitles, .txp_subtitles_container, .txp_subtitle_container, .txp_subtitle_wrap, ' +
            '.intl-subtitle, [class*="txp-subtitle"], [class*="txp_subtitle"], [class*="intl-subtitle"]'
        ).forEach((el) => {
            const cls = String(el.className || '');
            if (!cls || IQ_UI_RE.test(cls)) return;                    // btn/menu/control/setting 等 UI 前缀
            if (el.tagName === 'BUTTON' || el.matches('button, a[href], [role="button"]')) return;
            if (isSubUiChrome(el)) return;
            if (el.closest('[class*="txp-control"], [class*="txp_control"], [class*="txp-menu"], [class*="txp_menu"], [class*="txp-setting"], [class*="txp_setting"], [class*="txp-panel"], [class*="txp_panel"], [role="menu"], [role="listbox"]')) return;
            out.push(el);
        });
        // 只留最外层：父子层各设一次 bottom 会叠加偏移
        return out.filter((el) => !out.some((o) => o !== el && o.contains(el)))[0] || null;
    }

    function clearTx() {
        document.querySelectorAll('[data-vsa-tx]').forEach((el) => {
            el.removeAttribute('data-vsa-tx');
            ['bottom', 'top', 'max-width', 'opacity', 'position', 'left', 'right', 'pointer-events'].forEach((p) => el.style.removeProperty(p));
        });
    }

    /** 腾讯视频字幕层：定位用内联样式精确施加，只作用于最外层容器，逐行文字交给 CSS 排版 */
    function tuneTx() {
        const layer = findTxLayer();
        if (!layer) return;
        document.querySelectorAll('[data-vsa-tx]').forEach((el) => {
            if (el === layer) return;
            el.removeAttribute('data-vsa-tx');
            ['bottom', 'top', 'max-width', 'opacity', 'position', 'left', 'right', 'pointer-events'].forEach((p) => el.style.removeProperty(p));
        });
        layer.setAttribute('data-vsa-tx', '1');
        const cs = getComputedStyle(layer);
        const host0 = layer.offsetParent || layer.parentElement || document.body;
        const hostH0 = Math.round(host0.getBoundingClientRect().height) || window.innerHeight;
        const layerH0 = layer.getBoundingClientRect().height || 0;
        // WeTV 开场多行软字幕可占半屏以上；仅拦截几乎全屏的遮罩/菜单面板
        if (layerH0 > hostH0 * 0.88) return;
        if (cs.position === 'static') {
            // 只有确认在播放器内部才改为绝对定位，否则宁可不动（避免顶乱页面排版）
            if (!layer.closest('[class*="txp-player"], [class*="txp-video"], [class*="txp_"], [id*="player"]')) return;
            layer.style.setProperty('position', 'absolute', 'important');
            layer.style.setProperty('left', '0', 'important');
            layer.style.setProperty('right', '0', 'important');
            layer.style.setProperty('pointer-events', 'none', 'important');
        }
        const host = layer.offsetParent || host0;
        const hostH = Math.round(host.getBoundingClientRect().height) || window.innerHeight;
        const layerH = layer.getBoundingClientRect().height || 0;
        const bottom = Math.max(0, Math.min(40, Number(config.bottom) || 0));
        const maxW = Math.max(40, Math.min(100, Number(config.maxWidth) || 90));
        const op = Math.max(0.2, Math.min(1, Number(config.opacity) || 1));
        let bottomPx = Math.round((hostH * bottom) / 100);
        const bar = letterboxBottom(host, pickVideo());
        if (bar > 0) bottomPx = Math.max(2, Math.round((bar - layerH) / 2));
        const off = bottomOffsetPx();
        bottomPx = Math.max(-150, bottomPx - off);   // 正值下移 → 底距减小
        if (bottomPx < 0) revealIqOverflow(layer.parentElement, true);
        else restoreIqOverflow();
        layer.style.setProperty('bottom', bottomPx + 'px', 'important');
        layer.style.setProperty('max-width', maxW + '%', 'important');
        if (op < 1) layer.style.setProperty('opacity', String(op), 'important');
        else layer.style.removeProperty('opacity');
        if (getComputedStyle(layer).top !== 'auto') layer.style.setProperty('top', 'auto', 'important');
    }

    /**
     * 去掉黑边：仅用 object-fit:cover 铺满，居中裁切。
     * 不写 transform:scale、不改宿主 overflow —— 这两项会把字幕层一起裁掉或放大过度。
     * 宽银幕 letterbox 裁左右；4:3 pillarbox 裁上下。竖屏不处理。
     */
    function restoreCrop() {
        if (!cropState) return;
        const { video, prevFit, prevPos, prevW, prevH, prevMinW, prevMinH } = cropState;
        cropState = null;
        if (!video || !video.isConnected) return;
        try {
            if (prevFit) video.style.setProperty('object-fit', prevFit);
            else video.style.removeProperty('object-fit');
            if (prevPos) video.style.setProperty('object-position', prevPos);
            else video.style.removeProperty('object-position');
            if (prevW === '') video.style.removeProperty('width');
            if (prevH === '') video.style.removeProperty('height');
            if (prevMinW === '') video.style.removeProperty('min-width');
            if (prevMinH === '') video.style.removeProperty('min-height');
            // 清除可能残留的 scale 兜底
            video.style.removeProperty('transform');
            video.style.removeProperty('transform-origin');
        } catch (e) { /* ignore */ }
    }

    function applyCrop() {
        const active = config.enabled && config.cropBars && !(config.fullscreenOnly && !isFullscreen());
        const video = pickVideo();
        if (!active || !video) { restoreCrop(); return; }

        const bars = analyzeBars(video);
        // 需有明显黑边才裁，避免比例接近时误 cover
        if (bars.maxBar < 6) { restoreCrop(); return; }

        const already = cropState && cropState.video === video;
        if (!already) {
            restoreCrop();
            cropState = {
                video,
                prevFit: video.style.objectFit || '',
                prevPos: video.style.objectPosition || '',
                prevW: video.style.width || '',
                prevH: video.style.height || '',
                prevMinW: video.style.minWidth || '',
                prevMinH: video.style.minHeight || '',
            };
        }
        try {
            video.style.setProperty('object-fit', 'cover', 'important');
            video.style.setProperty('object-position', 'center center', 'important');
            // 仅在尺寸明显未铺满时补 100%，避免打乱站点布局与字幕层定位
            const cs = getComputedStyle(video);
            const w = parseFloat(cs.width) || 0;
            const h = parseFloat(cs.height) || 0;
            const parent = video.parentElement;
            const pr = parent ? parent.getBoundingClientRect() : null;
            if (cs.width === 'auto' || (pr && w > 0 && w < pr.width * 0.85)) {
                video.style.setProperty('width', '100%', 'important');
            }
            if (cs.height === 'auto' || (pr && h > 0 && h < pr.height * 0.85)) {
                video.style.setProperty('height', '100%', 'important');
            }
            // 不设置 host overflow:hidden，不设置 transform:scale —— 防止字幕被裁没
            video.style.removeProperty('transform');
            video.style.removeProperty('transform-origin');
        } catch (e) { /* ignore */ }
    }
    /* ================= 只保留中文字幕（多语言同时显示时） =================
       一个播放窗口里同时挂着中文 + 英文 / 日文 / 韩文（双语字幕、双 textTrack、站点叠行）时，
       只留下含汉字的那一行，其余按行藏掉。三类来源都管：
       1) 原生 textTracks：多轨同时 showing 时只留中文轨，其余轨关掉；
       2) 脚本自己渲染的外挂字幕 / 爱奇艺覆盖层：出字前先按行过滤；
       3) 站点 DOM 字幕层：整行外语的行元素藏掉，整块多行（\n 或 <br> 分行）的改写文本。
       判不准时一律保留原文——宁可多留一行，也不让整句消失。 */
    const CN_ONLY_ATTR = 'data-vsa-cn';
    const CN_SKIP_SEL = '#vsa-local-sub,#vsa-iq-mirror,#vsa-settings-panel,#vsa-fab,#vsa-substate';

    /** 各语种字符计数 */
    function vsaScriptStats(s) {
        const t = String(s == null ? '' : s);
        const g = (re) => (t.match(re) || []).length;
        return {
            cjk: g(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u3005\u3007]/g),
            kana: g(/[\u3040-\u30ff\u31f0-\u31ff]/g),
            hangul: g(/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/g),
            latin: g(/[A-Za-z\u00c0-\u024f]/g),
            cyr: g(/[\u0400-\u04ff]/g),
            thai: g(/[\u0e00-\u0e7f]/g),
        };
    }

    /** 这一行算不算中文行 */
    function isChineseLine(s) {
        const st = vsaScriptStats(s);
        const foreign = st.kana + st.hangul + st.cyr + st.thai;
        if (!st.cjk) {
            // 没有汉字：纯符号 / 数字 / ♪ 不算外语，留着；出现字母才算外语
            return !(foreign || st.latin);
        }
        // 假名 / 谚文比汉字还多 → 日文 / 韩文行
        if (foreign > st.cjk) return false;
        return true;
    }

    /** 多行文本 → 只留中文行；一行中文都没有时返回空串（调用方自己决定回退） */
    function cnOnlyText(text) {
        const raw = String(text == null ? '' : text);
        if (!raw.trim()) return raw;
        const lines = raw.split(/\r?\n/);
        if (lines.length < 2) return isChineseLine(raw) ? raw : '';
        const kept = lines.filter((l) => !l.trim() || isChineseLine(l));
        return kept.some((l) => l.trim()) ? kept.join('\n') : '';
    }

    /** 过滤要不要生效：配置开关 + 启用 + 全屏限定 */
    function cnStrictOn() {
        if (!config || !config.cnOnly) return false;
        if (config.enabled === false) return false;
        try { if (config.fullscreenOnly && typeof isFullscreen === 'function' && !isFullscreen()) return false; } catch (e) { /* ignore */ }
        try { if (typeof effectsActive === 'function' && !effectsActive()) return false; } catch (e) { /* ignore */ }
        return true;
    }

    /** 轨是不是中文轨 */
    function isChineseTrack(t) {
        if (!t) return false;
        const lang = String(t.language || t.srclang || '').toLowerCase();
        const label = String(t.label || '');
        if (/^(zh|cmn|chi|zho|yue)/.test(lang)) return true;
        return /中文|中字|简中|繁中|简体|繁体|繁體|汉语|漢語|汉化|chinese|chs|cht/i.test(label);
    }

    /** 这个元素自己就占了整行（父层除了它没别的字），藏它不会把中文行切碎 */
    function cnIsWholeLine(el) {
        try {
            if (!el || el.nodeType !== 1) return false;
            const own = (el.textContent || '').replace(/\s+/g, '');
            if (!own) return false;
            const p = el.parentElement;
            if (!p) return true;
            return (p.textContent || '').replace(/\s+/g, '') === own;
        } catch (e) { return false; }
    }

    function cnHideLine(el) {
        try {
            if (el.getAttribute(CN_ONLY_ATTR) === 'hide') return;
            if (el.__vsaCnDisplay === undefined) el.__vsaCnDisplay = el.style.display || '';
            el.setAttribute(CN_ONLY_ATTR, 'hide');
            el.style.setProperty('display', 'none', 'important');
        } catch (e) { /* ignore */ }
    }

    function cnShowLine(el) {
        try {
            if (el.getAttribute(CN_ONLY_ATTR) !== 'hide') return;
            el.removeAttribute(CN_ONLY_ATTR);
            const prev = el.__vsaCnDisplay || '';
            if (prev) el.style.setProperty('display', prev);
            else el.style.removeProperty('display');
        } catch (e) { /* ignore */ }
    }

    /** 开关关掉 / 离开播放器时把藏过、改过的行还原 */
    function cnRestoreIn(docObj) {
        const d = docObj || document;
        try {
            d.querySelectorAll('[' + CN_ONLY_ATTR + ']').forEach((el) => {
                const mode = el.getAttribute(CN_ONLY_ATTR);
                if (mode === 'hide') { cnShowLine(el); return; }
                if (mode === 'trim' && el.__vsaCnOrig != null && (el.textContent || '') === (el.__vsaCnWrote || '')) {
                    try { el.innerHTML = el.__vsaCnOrig; } catch (e) { /* ignore */ }
                }
                el.removeAttribute(CN_ONLY_ATTR);
            });
        } catch (e) { /* ignore */ }
    }

    function cnRestoreLines() {
        cnRestoreIn(document);
        // 同源播放器 iframe（华人站等）
        try {
            document.querySelectorAll('iframe').forEach((ifr) => {
                const doc = getSameOriginDoc(ifr);
                if (doc) cnRestoreIn(doc);
            });
        } catch (e) { /* ignore */ }
    }

    /** 取元素文字，<br> 当换行（textContent 会把 <br> 两侧直接粘起来） */
    function cnElementText(el) {
        let out = '';
        try {
            const walk = (node) => {
                for (let n = node.firstChild; n; n = n.nextSibling) {
                    if (n.nodeType === 3) out += n.nodeValue;
                    else if (n.nodeType === 1) {
                        if (n.tagName === 'BR') out += '\n';
                        else walk(n);
                    }
                }
            };
            walk(el);
        } catch (e) { /* ignore */ }
        return out;
    }

    /** 这个外语片段是不是单独占一行（跟含中文的兄弟不在同一水平线） */
    function cnOnOwnLine(el) {
        try {
            const p = el.parentElement;
            if (!p) return true;
            const r = el.getBoundingClientRect ? el.getBoundingClientRect() : null;
            if (!r || !r.height) return false;
            for (let i = 0; i < p.children.length; i++) {
                const sib = p.children[i];
                if (sib === el) continue;
                if (!isChineseLine(cnElementText(sib))) continue;
                const sr = sib.getBoundingClientRect ? sib.getBoundingClientRect() : null;
                if (!sr) continue;
                if (Math.abs(sr.top - r.top) >= Math.max(6, r.height * 0.5)) return true;
            }
            return false;
        } catch (e) { return false; }
    }

    /** 一个字幕层里按行过滤 */
    function cnFilterLayer(layer) {
        if (!layer || !layer.isConnected) return;
        try {
            if (layer.closest && layer.closest(CN_SKIP_SEL)) return;
            // 带控件 / 链接 / 菜单项的块是播放器 UI，不是字幕显示层
            if (layer.querySelector && layer.querySelector('button,select,input,a[href],[role="menuitem"],[role="option"],[role="button"]')) return;
            if (typeof isSubUiChrome === 'function' && isSubUiChrome(layer)) return;
        } catch (e) { /* ignore */ }
        const leaves = [];
        try {
            const all = layer.querySelectorAll('*');
            for (let i = 0; i < all.length; i++) {
                const el = all[i];
                if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue;
                if (el.closest && el.closest(CN_SKIP_SEL)) continue;
                if (el.childElementCount === 0) { leaves.push(el); continue; }
                // 只由 <br> 分行的块也算「行容器」
                let onlyBr = true;
                for (let j = 0; j < el.children.length; j++) {
                    if (el.children[j].tagName !== 'BR') { onlyBr = false; break; }
                }
                if (onlyBr) leaves.push(el);
            }
        } catch (e) { /* ignore */ }
        if (!leaves.length && layer.childElementCount === 0) leaves.push(layer);
        for (let i = 0; i < leaves.length; i++) {
            const el = leaves[i];
            try {
                const raw = cnElementText(el).replace(/\u00a0/g, ' ');
                // 规范化后再比：行尾空白、连续空行都不算「内容变了」，否则每轮都会重写一遍
                const norm = raw.replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n').replace(/^\n+|\n+$/g, '');
                if (!norm.trim()) continue;
                if (norm.indexOf('\n') >= 0) {
                    const kept = cnOnlyText(norm);
                    if (kept === norm) continue;              // 本来就纯中文（或判不出外语），不动
                    if (!kept) { cnHideLine(el); continue; }  // 整块没中文：这就是外语字幕
                    if (el.__vsaCnOrig == null) el.__vsaCnOrig = el.innerHTML;
                    el.textContent = '';
                    kept.split('\n').forEach((p, k) => {
                        if (k) el.appendChild(el.ownerDocument.createElement('br'));
                        el.appendChild(el.ownerDocument.createTextNode(p));
                    });
                    el.__vsaCnWrote = cnElementText(el);
                    el.setAttribute(CN_ONLY_ATTR, 'trim');
                    continue;
                }
                if (isChineseLine(norm)) { cnShowLine(el); continue; }
                // 外语行：整行独占，或与中文兄弟不在同一水平线，才藏；长行里的英文片段不动，免得把中文行切碎
                if (!cnIsWholeLine(el) && !cnOnOwnLine(el)) continue;
                cnHideLine(el);
            } catch (e) { /* ignore */ }
        }
    }

    /** 常见字幕层选择器（含同源 iframe 里的播放器） */
    const CN_LAYER_SEL = [
        '.bpx-player-subtitle-panel-text', '.bpx-player-subtitle-panel', '.bpx-player-subtitle-area',
        '.ytp-caption-segment', '.caption-visual-line', '.ytp-caption-window span',
        '.vjs-text-track-cue', '.vjs-text-track-display',
        '.art-subtitle', '.dplayer-subtitle', '.xgplayer-subtitle', '.yzmplayer-subtitle',
        '.jw-text-track-display', '.plyr__captions', '.shaka-text-container',
        '.txp-subtitles', '.iqp-subtitle-text', '.youku-subtitle', '#subtitleContainer',
        '[class*="subtitle-text"]', '[class*="caption-line"]', '[class*="caption-window"]'
    ].join(',');

    function cnDocTargets(docObj) {
        const out = [];
        try {
            docObj.querySelectorAll(CN_LAYER_SEL).forEach((el) => { if (out.indexOf(el) < 0) out.push(el); });
        } catch (e) { /* ignore */ }
        return out;
    }

    /** 主入口：每轮样式刷新后调一次 */
    function cnOnlyTick() {
        if (!cnStrictOn()) { cnRestoreLines(); return; }
        // 1) 原生 textTracks：多轨同时开着时只留中文轨
        try {
            document.querySelectorAll('video').forEach((v) => {
                const tracks = v.textTracks;
                if (!tracks || tracks.length < 2) return;
                const showing = [];
                for (let i = 0; i < tracks.length; i++) {
                    const t = tracks[i];
                    if (t && t.mode === 'showing') showing.push(t);
                }
                if (showing.length < 2) return;
                const cn = showing.filter(isChineseTrack);
                if (!cn.length) return;   // 没有中文轨就别动，免得字幕全关
                showing.forEach((t) => {
                    if (cn.indexOf(t) < 0) { try { t.mode = 'disabled'; } catch (e) { /* ignore */ } }
                });
            });
        } catch (e) { /* ignore */ }
        // 2) 站点 DOM 字幕层：按行过滤
        const layers = [];
        const push = (el) => { if (el && layers.indexOf(el) < 0) layers.push(el); };
        try {
            const prof = currentSubProfile();
            if (prof) push(findSubLayer(prof));
        } catch (e) { /* ignore */ }
        try { push(findTxLayer()); } catch (e) { /* ignore */ }
        cnDocTargets(document).forEach(push);
        try {
            document.querySelectorAll('iframe').forEach((ifr) => {
                const doc = getSameOriginDoc(ifr);
                if (doc) cnDocTargets(doc).forEach(push);
            });
        } catch (e) { /* ignore */ }
        layers.forEach((el) => { try { cnFilterLayer(el); } catch (e) { /* ignore */ } });
    }

    function applyStyle() {
        if (!styleEl) {
            styleEl = document.getElementById(STYLE_ID);
            if (!styleEl) {
                styleEl = document.createElement('style');
                styleEl.id = STYLE_ID;
                (document.head || document.documentElement).appendChild(styleEl);
            }
        }
        const css = buildCSS();
        if (css !== styleCss) { // 内容没变就不写，避免弹幕页每帧触发全站样式重算
            styleEl.textContent = css;
            styleCss = css;
        }
        // 多语言字幕：只留中文（原生轨 / 站点字幕层 / 同源 iframe 一起处理）
        try { cnOnlyTick(); } catch (e) { /* ignore */ }
        // 字幕层定位/覆盖层：按当前站点档案分发；关闭或非全屏时清掉，避免残留覆盖
        try {
            if (config.enabled && !(config.fullscreenOnly && !isFullscreen())) tuneSubLayer();
            else { clearIqiyi(); clearIqMirror(); }
        } catch (e) { /* ignore */ }
        // 腾讯视频：txp 字幕容器单独用内联样式定位；覆盖层接管时不再动它，免得两套定位互相顶
        try {
            const pTx = currentSubProfile();
            const mirrorOwns = !!(pTx && belowBarOn(pTx));
            if (config.enabled && !(config.fullscreenOnly && !isFullscreen()) && !mirrorOwns) tuneTx();
            else clearTx();
        } catch (e) { /* ignore */ }
        // 电影黑边：按开关决定是否裁切铺满（关掉/离开全屏立即还原原始 object-fit）
        try { applyCrop(); } catch (e) { /* ignore */ }
        // 外挂在用：持续隐藏站点软字幕 / textTracks；无外挂时再按 CC 优先规则打开轨
        if (typeof localCues !== 'undefined' && localCues && localCues.length) {
            try { syncLocalOverSiteSoft(); } catch (e) { /* ignore */ }
        } else {
            // 全局规则：优先 CC（kind=captions），再回退原生 subtitles 轨
            document.querySelectorAll('video').forEach((v) => {
                try {
                    const tracks = v.textTracks;
                    if (!tracks) return;
                    const captions = [];
                    const subs = [];
                    for (let i = 0; i < tracks.length; i++) {
                        const t = tracks[i];
                        if (!t) continue;
                        if (t.kind === 'captions') captions.push(t);
                        else if (t.kind === 'subtitles') subs.push(t);
                    }
                    const ordered = captions.length ? captions.concat(subs) : subs;
                    // 只要中文字幕：多轨并存时只开中文轨，其余轨关掉（否则中英日韩会叠在一起）
                    if (config.cnOnly) {
                        const cn = ordered.filter(isChineseTrack);
                        if (cn.length) {
                            ordered.forEach((t) => {
                                if (cn.indexOf(t) < 0 && t.mode === 'showing') { try { t.mode = 'disabled'; } catch (e) { /* ignore */ } }
                            });
                            if (config.enabled && cn[0].mode === 'disabled') cn[0].mode = 'showing';
                            return;
                        }
                    }
                    for (let i = 0; i < ordered.length; i++) {
                        const t = ordered[i];
                        if (config.enabled && t.mode === 'disabled') t.mode = 'showing';
                    }
                } catch (e) { /* ignore */ }
            });
            if (typeof localHideSoftActive !== 'undefined' && localHideSoftActive) {
                try { applyLocalHideSoft(false); } catch (e) { /* ignore */ }
            }
        }
        // 播放器重绘可能搬走注入的按钮/面板：兜底重建，并跟随全屏容器
        try { ensureFab(); syncToFullscreen(); } catch (e) { /* ignore */ }
        // 本地外挂字幕覆盖层跟随视频位置（切集 / 进出全屏 / resize 都会走这里）
        try { repositionLocal(); } catch (e) { /* ignore */ }
        // 外挂字幕状态徽标跟随视频（无视频时自动隐藏）
        try { refreshSubStateBadge(); } catch (e) { /* ignore */ }
    }

    function ensureObserver() {
        if (observed) return;
        observed = true;
        let scheduled = false;
        let lastRun = 0;
        const MIN_GAP = 250; // 弹幕/进度条这类高频 DOM 变化下，最多 4 次/秒
        const mo = new MutationObserver(() => {
            if (scheduled) return;
            scheduled = true;
            const run = () => {
                scheduled = false;
                lastRun = Date.now();
                if (hasVideo()) applyStyle();
            };
            const wait = Math.max(0, MIN_GAP - (Date.now() - lastRun));
            requestAnimationFrame(() => {
                if (wait > 16) setTimeout(run, wait - 16);
                else run();
            });
        });
        mo.observe(document.documentElement, { childList: true, subtree: true });
        document.addEventListener('fullscreenchange', () => {
            try { recoverVideoFullscreenHost(); } catch (e) {}
            try { mountUiChrome(); } catch (e) {}
            try { refreshSubStateBadge(); } catch (e) {}
            setTimeout(applyStyle, 80);
        });
        document.addEventListener('webkitfullscreenchange', () => {
            try { recoverVideoFullscreenHost(); } catch (e) {}
            try { mountUiChrome(); } catch (e) {}
            try { refreshSubStateBadge(); } catch (e) {}
            setTimeout(applyStyle, 80);
        });
        window.addEventListener('resize', () => {
            try { applyCrop(); } catch (e) { /* ignore */ }
            if (config.fullscreenOnly) setTimeout(applyStyle, 120);
        });
        // 滚动时角标跟着视频走：applyStyle 只在 DOM 变动时触发，滚动不一定有变动
        window.addEventListener('scroll', () => {
            try { refreshSubStateBadge(); } catch (e) { /* ignore */ }
        }, true);
        // 同一个 video 切集/换片时重新判断比例：无上下黑边立即还原，别把 cover 留在铺满的视频上
        ['loadedmetadata', 'emptied', 'durationchange'].forEach((ev) => {
            document.addEventListener(ev, () => {
                try { applyCrop(); } catch (e) { /* ignore */ }
            }, true);
        });
        // SPA 切集 / 站点重绘字幕层时回刷
        setInterval(() => {
            if (hasVideo()) {
                // 帧内运行：父页面板改了配置，这里重新读一次才能跟上
                if (IN_FRAME) { try { config = loadConfig(); } catch (e) { /* ignore */ } }
                applyStyle();
                try { syncSubTypeSoft(); } catch (e) { /* ignore */ }
            }
        }, 4000);
        // YouTube / B站 会写行内 font-size/color 等，纯 CSS !important 偶发输；轮询强制写回本脚本口径
        setInterval(() => {
            if (!config.enabled || (config.fullscreenOnly && !isFullscreen())) return;
            // 外挂在用：不要再给站点 CC/软字幕强制写 visibility:visible / 字号，否则会抵消 hide
            if (typeof localCues !== 'undefined' && localCues && localCues.length) {
                try { syncLocalOverSiteSoft(); } catch (e) { /* ignore */ }
                return;
            }
            const { fs, fw, color, textShadow, bg, op, lh } = styleVars();
            const forceStyle = (el) => {
                try {
                    if (isSubUiChrome(el)) return;
                    if (el.getAttribute && el.getAttribute('data-vsa-localhide') === '1') return;
                    if (el.closest && el.closest('[data-vsa-localhide="1"]')) return;
                    if (isSubPlaceholderText(el)) {
                        try {
                            el.setAttribute('data-vsa-ph', '1');
                            el.style.setProperty('display', 'none', 'important');
                        } catch (e0) { /* ignore */ }
                        return;
                    }
                    const s = el.style;
                    if (!s) return;
                    s.setProperty('font-size', fs + 'px', 'important');
                    s.setProperty('font-weight', String(fw), 'important');
                    s.setProperty('color', color, 'important');
                    s.setProperty('text-shadow', textShadow, 'important');
                    s.setProperty('background', bg, 'important');
                    s.setProperty('opacity', String(op), 'important');
                    s.setProperty('line-height', String(lh), 'important');
                    s.setProperty('border-radius', '4px', 'important');
                    s.setProperty('padding', '2px 8px', 'important');
                } catch (e) { /* ignore */ }
            };
            // YouTube：只强制字号/颜色/描边/背景，不动 opacity / transform / width（避免 CC 消失）
            // 也不强写 border-radius：多段 segment 相邻时 YT 用圆角拼接成一条，强写会拆开
            // 电影页/IMSC 等额外覆盖 .ytp-caption-window-imsc / .caption-window-imsc
            document.querySelectorAll(
                '.ytp-caption-segment, .caption-visual-line, .captions-text span, ' +
                '.ytp-caption-window span, .ytp-caption-window-imsc span, ' +
                '.caption-window span, .caption-window-imsc span, ' +
                '.html5-video-player .ytp-caption-segment, .html5-video-player .caption-visual-line'
            ).forEach((el) => {
                try {
                    const s = el.style;
                    if (!s) return;
                    s.setProperty('font-size', fs + 'px', 'important');
                    s.setProperty('font-weight', String(fw), 'important');
                    s.setProperty('color', color, 'important');
                    s.setProperty('text-shadow', textShadow, 'important');
                    s.setProperty('background', bg, 'important');
                    s.setProperty('line-height', String(lh), 'important');
                    s.setProperty('padding', '2px 8px', 'important');
                    s.setProperty('visibility', 'visible', 'important');
                    s.setProperty('white-space', 'pre-wrap', 'important');
                } catch (e) { /* ignore */ }
            });
            // B站（含 bili-subtitle-x 与 panel-text；国际站同系）
            document.querySelectorAll(
                '.bpx-player-subtitle-panel-text, .bpx-player-subtitle-panel-text span, ' +
                'span.bili-subtitle-x-subtitle-panel-text, .bili-subtitle-x-subtitle-panel-text, ' +
                '.bpx-player-subtitle-panel span, .bpx-player-subtitle-panel-text-wrap span'
            ).forEach(forceStyle);
            // 优酷 / 腾讯 WeTV / 爱奇艺（WeTV 占位 No Subtitle 跳过并标记隐藏）
            document.querySelectorAll(
                '.youku-subtitle span, .subtitle-container span, .yk-subtitle span, .h5-subtitle span, ' +
                '.txp-subtitles .txp-subtitle-text, .txp_subtitles .txp_subtitle_text, ' +
                '.txp-subtitle-text, .txp_subtitle_text, ' +
                '.txp-subtitles span, .txp-subtitles p, .txp_subtitles span, .txp_subtitles p, ' +
                '.intl-subtitle, .intl-subtitle span, .intl-subtitle p, ' +
                '.txp-subtitle-wrap span, .txp_subtitle_wrap span, ' +
                '.iqp-subtitle-text, .iqp-subtitle-text span, #subtitleContainer span, ' +
                '[data-player-hook="subtitles"] span'
            ).forEach((el) => {
                try {
                    if (isSubUiChrome(el)) return; // 菜单/面板里的项一律不动
                    if (isSubPlaceholderText(el)) {
                        el.setAttribute('data-vsa-ph', '1');
                        el.style.setProperty('display', 'none', 'important');
                        el.style.setProperty('font-size', '0', 'important');
                        el.style.setProperty('opacity', '0', 'important');
                        return;
                    }
                    if (el.getAttribute('data-vsa-ph') === '1') {
                        if (!isSubPlaceholderText(el)) el.removeAttribute('data-vsa-ph');
                        else return;
                    }
                } catch (e) { /* ignore */ }
                forceStyle(el);
            });
            // iyf / kubb / OnDemandChina / video.js
            document.querySelectorAll(
                'vg-player .vjs-text-track-cue > div, aa-videoplayer .vjs-text-track-cue > div, ' +
                '.vjs-text-track-cue > div, .player-box [class*="subtitle"] span, ' +
                '[class*="odc"][class*="subtitle"] span'
            ).forEach(forceStyle);
            // Tubi + 通用 caption 文本（非主流站常写行内样式）
            document.querySelectorAll(
                '#captionsComponent span, .captions-component span, ' +
                '.caption span, [class*="subtitle-text"], [class*="subtitle-text"] span'
            ).forEach(forceStyle);
            // 定位层：防止站点用 inline bottom 把字幕顶回去（与 buildCSS 的 subBottom 保持一致）
            // B站 panel-position + YouTube caption-window（控制栏显隐会改 bottom）
            const v = pickVideo();
            const barPx = config.letterbox ? barHeight(v, v) : 0;
            const estLineH = fs * (Number(lh) || 1.35) * 1.15 + 6;
            const inBarPx = barPx > 8 ? Math.max(2, Math.round((barPx - estLineH) / 2)) : 0;
            const bottomOffPx = bottomOffsetPx();
            const posBottom = inBarPx
                ? (Math.max(-150, inBarPx - bottomOffPx) + 'px')
                : (bottomOffPx
                    ? `calc(${Math.max(0, Math.min(40, Number(config.bottom) || 12))}% ${bottomOffPx > 0 ? '-' : '+'} ${Math.abs(bottomOffPx)}px)`
                    : (Math.max(0, Math.min(40, Number(config.bottom) || 12)) + '%'));
            document.querySelectorAll(
                '.bpx-player-subtitle-panel-position, .bpx-player-subtitle-panel-position[data-position="bottom"], ' +
                '.html5-video-player .ytp-caption-window-bottom, .html5-video-player .ytp-caption-window, ' +
                '.html5-video-player .ytp-caption-window-imsc, .html5-video-player .caption-window, ' +
                '.html5-video-player .caption-window-imsc, .ytp-caption-window-bottom, .ytp-caption-window, ' +
                '.ytp-caption-window-imsc, .caption-window, ' +
                '.subtitle-container, .youku-subtitle, .yk-subtitle, .h5-subtitle, ' +
                '.txp-subtitles, .txp-subtitles-container, .txp_subtitles, .txp_subtitles_container, ' +
                '.txp-subtitle-container, .txp_subtitle_container, .txp-subtitle-wrap, .txp_subtitle_wrap, ' +
                '.intl-subtitle, ' +
                '.iqp-subtitle, #subtitleContainer, [data-player-hook="subtitles"], ' +
                'vg-player .vjs-text-track-display, aa-videoplayer .vjs-text-track-display, .vjs-text-track-display'
            ).forEach((el) => {
                try {
                    if (el.getAttribute && el.getAttribute('data-vsa-localhide') === '1') return;
                    if (el.closest && el.closest('[data-vsa-localhide="1"]')) return;
                    el.style.setProperty('bottom', posBottom, 'important');
                    el.style.setProperty('margin-bottom', '0', 'important');
                    el.style.setProperty('visibility', 'visible', 'important');
                    clampPageAnchoredSub(el, v);
                } catch (e) { /* ignore */ }
            });
        }, 1200);
    }

    function isKnownPlayerPage() {
        const h = location.hostname;
        if (hostInCustomList(h)) return true;
        return /youtube\.com|bilibili\.com|bilibili\.tv|iqiyi\.com|iq\.com|youku\.com|youku\.tv|v\.qq\.com|wetv\.vip|wetv\.com|m\.wetv\.vip|mgtv\.com|ixigua\.com|pptv\.com|tubitv\.com|ondemandchina\.com|kubb\.tv|iyf\.tv|aiyifan\.tv|yfsp\.tv|yifan\.tv|huaren\.live|szctv\.net|szctv\.com/.test(h);
    }

    // ---------- 在线字幕 ----------
    // 字幕站没有公开无门槛 API，跨站搜索页只能由浏览器打开；脚本负责「识别剧名 → 打开搜索 → 直链拉取并挂载」
    const SUB_SITES = {
        zimuku: { name: '字幕库', url: (q) => 'https://www.zimuku.org/search?q=' + encodeURIComponent(q) },
        subhd: { name: 'SubHD', url: (q) => 'https://subhd.tv/search/' + encodeURIComponent(q) },
        a4k: { name: 'A4k字幕网', url: (q) => 'https://www.a4k.net/search?keyword=' + encodeURIComponent(q) },
        assrt: { name: '伪射手网', url: (q) => 'https://assrt.net/sub/?searchword=' + encodeURIComponent(q) },
        subtitlecat: { name: 'SubtitleCat', url: (q) => 'https://subtitlecat.com/index.php?search=' + encodeURIComponent(q) },
        opensubtitles: { name: 'OpenSubtitles', url: (q) => 'https://www.opensubtitles.com/zh-CN/search?q=' + encodeURIComponent(q) },
        osorg: { name: 'OpenSubtitles 中文', url: (q) => 'https://www.opensubtitles.org/zh/search/sublanguageid-chi/moviename-' + encodeURIComponent(q) },
    };

    /** 从页面标题、OG、媒体会话等猜剧名与集数；识别不到返回空串 */
    function detectEpisodeQuery() {
        const SITE_WORDS = /^(爱奇艺|iQIYI|腾讯视频|Tencent Video|WeTV|优酷|芒果TV|哔哩哔哩|bilibili|西瓜视频|搜狐视频|百度视频|咪咕视频|PPTV|乐视|Netflix|YouTube|Disney\+|HBO|Amazon|Prime Video)$/i;
        const JUNK = /^(在线观看|高清|免费|完整版|全集|电视剧|电影|综艺|动漫|首页|视频|播放|正在播放|立即观看|下载|字幕|相关推荐|相关视频|猜你喜欢|热门推荐|播放列表|选集|评论|详情|介绍)$/;
        const EP_RE = /第\s*(\d+)\s*[集话話期]|S\d{1,2}E(\d{1,3})|\bE(?:P)?\s*(\d{1,4})\b|(?:^|[\s\-–—])(\d{1,3})\s*$/i;
        const isJunk = (s) => JUNK.test(s);
        const meta = (sel) => {
            try {
                const el = document.querySelector(sel);
                return el ? String(el.content || el.textContent || '') : '';
            } catch (e) { return ''; }
        };
        const candidates = [];
        const add = (raw, weight) => {
            const s = String(raw || '').replace(/\s+/g, ' ').trim();
            if (s && s.length <= 120) candidates.push({ raw: s, weight });
        };
        add(document.title, 6);
        add(meta('meta[property="og:title"]'), 8);
        add(meta('meta[name="twitter:title"]'), 7);
        try {
            const ms = navigator.mediaSession && navigator.mediaSession.metadata;
            if (ms) add(ms.title, 7);
        } catch (e) { /* ignore */ }
        try {
            const h1 = document.querySelector('h1');
            if (h1) add(h1.textContent, 2);
        } catch (e) { /* ignore */ }
        try {
            const v = document.querySelector('video[title],video[aria-label]');
            if (v) add(v.getAttribute('title') || v.getAttribute('aria-label'), 3);
        } catch (e) { /* ignore */ }
        try {
            document.querySelectorAll('script[type="application/ld+json"]').forEach((el) => {
                try {
                    const data = JSON.parse(el.textContent || '');
                    (Array.isArray(data) ? data : [data]).forEach((it) => {
                        if (!it) return;
                        const type = String(it['@type'] || '');
                        if (/Movie|TVEpisode|TVSeries|VideoObject/i.test(type)) add(it.name || it.headline, 5);
                    });
                } catch (e) { /* ignore */ }
            });
        } catch (e) { /* ignore */ }

        const parse = (raw) => {
            let name = '';
            const book = raw.match(/《([^》]{1,40})》/);
            if (book) name = book[1];
            if (!name) {
                const parts = raw.split(/\s*[-_|｜·]\s*|\s{2,}/).map((s) => s.trim()).filter(Boolean);
                const useful = parts.filter((p) => !SITE_WORDS.test(p) && !isJunk(p));
                if (useful.length) {
                    const withEp = useful.find((p) => EP_RE.test(p));
                    name = withEp || useful.slice().sort((a, b) => b.length - a.length)[0];
                }
            }
            if (!name) {
                const whole = raw.replace(/[《》]/g, '').trim();
                if (!SITE_WORDS.test(whole) && !isJunk(whole)) name = whole;
            }
            name = name.replace(/^[\s\-_|｜·]+|[\s\-_|｜·]+$/g, '')
                .replace(/^(在线观看|高清|免费|完整版|全集|电视剧|电影|综艺|动漫|视频)\s*[·:：\-—]?\s*/, '')
                .replace(/\s*(第\s*\d+\s*[集话話期]|S\d{1,2}E\d{1,3}|\bE(?:P)?\s*\d{1,4}\b|[·\-–—]\s*\d{1,3}).*$/i, '')
                .replace(/\s*(在线观看|全集|高清|免费|完整版|电视剧|电影|综艺|动漫).*$/, '')
                .replace(/\s+/g, ' ')
                .trim();
            if (!name || name.length > 40 || SITE_WORDS.test(name) || isJunk(name)) return null;
            const m = raw.match(EP_RE);
            return { name, ep: m ? (m[1] || m[2] || m[3] || m[4] || '') : '' };
        };

        let best = null;
        const seen = new Set();
        for (const c of candidates) {
            if (seen.has(c.raw)) continue;
            seen.add(c.raw);
            const p = parse(c.raw);
            if (!p) continue;
            const score = c.weight + (p.ep ? 12 : 0) + Math.min(p.name.length, 12);
            if (!best || score > best.score) best = { name: p.name, ep: p.ep, score };
        }
        return best ? { name: best.name, ep: best.ep } : { name: '', ep: '' };
    }

    let autoSearchDone = '';
    /** 打开面板时自动搜一次；同一部剧 + 同一个站不重复开标签 */
    function maybeAutoSearch() {
        if (!config.autoSearch || !panelEl || !panelEl.isConnected) return;
        const input = panelEl.querySelector('#vsa-subquery');
        const q = input ? String(input.value || '').trim() : '';
        if (!q) return;
        const siteKey = SUB_SITES[config.searchSite] ? config.searchSite : 'subhd';
        const key = siteKey + '|' + q;
        if (autoSearchDone === key) return;
        const site = SUB_SITES[siteKey];
        if (siteKey === 'opensubtitles') {
            if (!String(config.osApiKey || '').trim()) { toast('自动搜索需要先在面板填 OpenSubtitles API Key'); return; }
            autoSearchDone = key;
            osSearch(panelEl, q);
            return;
        }
        autoSearchDone = key;
        const url = site.url(q);
        if (typeof GM_openInTab === 'function') {
            try { GM_openInTab(url, { active: false, insert: true }); toast('已自动打开' + site.name + '搜索'); return; } catch (e) { /* 回退 */ }
        }
        const w = window.open(url, '_blank', 'noopener');
        toast(w ? '已自动打开' + site.name + '搜索' : '浏览器拦截了自动打开，请点“打开字幕站搜索”');
    }

    /** 从 zip 里取体积最大的字幕文件（正片字幕通常最大，可避开说明/广告 txt） */
    async function unzipSubtitle(buf) {
        const u8 = new Uint8Array(buf);
        if (!(u8[0] === 0x50 && u8[1] === 0x4b)) return null;
        const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
        // 从尾部往前找 EOCD，兼容压缩包注释字段
        let eocd = -1;
        for (let i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--) {
            if (u8[i] === 0x50 && u8[i + 1] === 0x4b && u8[i + 2] === 0x05 && u8[i + 3] === 0x06) { eocd = i; break; }
        }
        if (eocd < 0) return null;
        const total = dv.getUint16(eocd + 10, true);
        let off = dv.getUint32(eocd + 16, true);
        const entries = [];
        for (let i = 0; i < total; i++) {
            if (dv.getUint32(off, true) !== 0x02014b50) break;
            const method = dv.getUint16(off + 10, true);
            const compSize = dv.getUint32(off + 20, true);
            const nameLen = dv.getUint16(off + 28, true);
            const extraLen = dv.getUint16(off + 30, true);
            const commentLen = dv.getUint16(off + 32, true);
            const localOff = dv.getUint32(off + 42, true);
            const name = new TextDecoder('utf-8').decode(u8.subarray(off + 46, off + 46 + nameLen));
            entries.push({ name, method, compSize, localOff });
            off += 46 + nameLen + extraLen + commentLen;
        }
        const subs = entries.filter((e) => /\.(srt|ass|ssa|vtt)$/i.test(e.name) && e.compSize > 0);
        if (!subs.length) return null;
        subs.sort((a, b) => b.compSize - a.compSize);
        const hit = subs[0];
        const lh = hit.localOff;
        const start = lh + 30 + dv.getUint16(lh + 26, true) + dv.getUint16(lh + 28, true);
        const data = u8.subarray(start, start + hit.compSize);
        if (hit.method === 0) return { name: hit.name, buffer: data };
        if (hit.method !== 8) return null; // 只处理 store / deflate，其它压缩算法不支持
        const plain = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        const out = new Uint8Array(await new Response(plain).arrayBuffer());
        return { name: hit.name, buffer: out };
    }

    /** 直链拉取：纯文本 / gzip / zip 都能处理，成功后直接挂载到当前视频 */
    function fetchSubtitleFromUrl(url, hintName, done) {
        if (typeof GM_xmlhttpRequest !== 'function') {
            toast('当前管理器未开放跨站请求，请改用「本地外挂字幕」选文件');
            if (done) done();
            return;
        }
        toast('正在获取字幕…');
        GM_xmlhttpRequest({
            method: 'GET',
            url,
            responseType: 'arraybuffer',
            timeout: 20000,
            onload: async (res) => {
                try {
                    if (res.status >= 400) { toast('下载失败：HTTP ' + res.status); return; }
                    let data = res.response;
                    let name = hintName || decodeURIComponent((url.split('/').pop() || '在线字幕').split('?')[0]);
                    const u8 = new Uint8Array(data);
                    if (u8[0] === 0x50 && u8[1] === 0x4b) {
                        const z = await unzipSubtitle(data);
                        if (!z) { toast('压缩包里没找到字幕文件'); return; }
                        data = z.buffer;
                        name = (z.name.split('/').pop() || name);
                    } else if (u8[0] === 0x1f && u8[1] === 0x8b) {
                        const plain = new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'));
                        data = await new Response(plain).arrayBuffer();
                    }
                    const cues = parseSubtitle(decodeSubtitleBuffer(data));
                    if (!cues.length) { toast('没解析到字幕条目'); return; }
                    setLocalCues(cues, name);
                    toast('已加载 ' + cues.length + ' 条字幕');
                } catch (e) {
                    toast('字幕解析失败');
                } finally {
                    if (done) done();
                }
            },
            onerror: () => { toast('下载失败：网络或站点限制'); if (done) done(); },
            ontimeout: () => { toast('下载超时'); if (done) done(); },
        });
    }

    // ---------- OpenSubtitles 官方 API ----------
    const OS_API = 'https://api.opensubtitles.com/api/v1';
    const OS_UA = 'SubtitleAdjust v1.3.20';

    function osReady() {
        if (typeof GM_xmlhttpRequest !== 'function') { toast('当前管理器未开放跨站请求'); return false; }
        if (!String(config.osApiKey || '').trim()) { toast('先在面板里填 OpenSubtitles API Key'); return false; }
        return true;
    }

    /** 统一走 GM_xmlhttpRequest：必须带 Api-Key，且必须带自定义 User-Agent（缺 UA 会被 Kong 拦成 403 blocked） */
    function osRequest(method, path, body, onOk, onFail) {
        GM_xmlhttpRequest({
            method,
            url: OS_API + path,
            timeout: 20000,
            headers: {
                'User-Agent': OS_UA,
                'Api-Key': String(config.osApiKey || '').trim(),
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            data: body ? JSON.stringify(body) : undefined,
            onload: (res) => {
                let json = null;
                try { json = JSON.parse(res.responseText || '{}'); } catch (e) { json = null; }
                if (res.status >= 200 && res.status < 300) { onOk(json || {}, res); return; }
                const msg = (json && json.message) || ('HTTP ' + res.status);
                onFail(msg, res, json);
            },
            onerror: () => onFail('网络错误或被站点拦截'),
            ontimeout: () => onFail('请求超时'),
        });
    }

    function osSearch(panel, query) {
        if (!osReady()) return;
        toast('正在搜索 OpenSubtitles…');
        const q = '/subtitles?query=' + encodeURIComponent(query)
            + '&languages=zh-cn,zh-tw,en&order_by=download_count&order_direction=desc&limit=12';
        osRequest('GET', q, null, (json) => {
            const rows = [];
            (json.data || []).forEach((it) => {
                const a = it.attributes || {};
                const f = (a.files && a.files[0]) || {};
                if (!f.file_id) return;
                rows.push({
                    fileId: f.file_id,
                    name: f.file_name || t('unnamed'),
                    lang: a.language || '',
                    dl: a.download_count || 0,
                    release: a.release || (a.feature_details && a.feature_details.title) || '',
                });
            });
            // API 的 limit 参数实际不生效（会返回 50 条），客户端截断到 12 条
            const shown = rows.slice(0, 12);
            renderOsList(panel, shown);
            toast(shown.length ? '找到 ' + shown.length + ' 条字幕' : '没有搜到字幕');
        }, (msg) => toast('搜索失败：' + msg));
    }

    /** 只渲染文本用 textContent，避免文件名里的尖括号被当 HTML 解析 */
    function renderOsList(panel, rows) {
        if (!panel || !panel.isConnected) return;
        const box = panel.querySelector('#vsa-oslist');
        if (!box) return;
        panel.__vsaOsRows = rows;   // 切语言时可按这批数据原样重渲染（按钮/下载次数文案跟着换）
        box.textContent = '';
        box.style.display = rows.length ? 'block' : 'none';
        rows.forEach((r, i) => {
            const item = document.createElement('div');
            item.className = 'vsa-ositem';
            const line = document.createElement('div');
            line.className = 'vsa-osline';
            const label = document.createElement('span');
            label.className = 'vsa-osname';
            label.textContent = (i + 1) + '. ' + r.name;
            label.title = r.release;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = t('btnDownload');
            btn.onclick = () => {
                btn.disabled = true;
                btn.textContent = '…';
                osDownload(panel, r, () => { btn.disabled = false; btn.textContent = t('btnDownload'); });
            };
            line.appendChild(label);
            line.appendChild(btn);
            const meta = document.createElement('span');
            meta.className = 'vsa-osmeta';
            meta.textContent = r.lang + ' · ' + t('dlTimes', { n: r.dl }) + (r.release ? ' · ' + r.release : '');
            item.appendChild(line);
            item.appendChild(meta);
            box.appendChild(item);
        });
    }

    function osDownload(panel, row, done) {
        toast('申请下载链接…');
        osRequest('POST', '/download', { file_id: row.fileId }, (json) => {
            const link = json.link || (json.data && json.data.link);
            if (!link) { toast('没拿到下载地址'); if (done) done(); return; }
            const remain = json.remaining;
            fetchSubtitleFromUrl(link, row.name, () => {
                if (typeof remain === 'number') toast('已加载，今日剩余 ' + remain + ' 次');
                if (done) done();
            });
        }, (msg) => { toast('下载失败：' + msg); if (done) done(); });
    }

    // ---------- 本地外挂字幕 ----------
    // 字幕由脚本自己渲染，不写进 <track>，因此不受站点字幕开关、DRM 限制
    let localCues = [];   // [{ s, e, t }]
    let localName = '';
    let localEl = null;
    let localRaf = 0;
    let localTimer = 0;
    /** 外挂字幕刷新循环：用定时器而不是 rAF 链，暂停/换 video/站点重建 DOM 都不会让字幕卡死 */
    function startLocalLoop() {
        if (localTimer) return;
        localTimer = setInterval(() => { try { localTick(); } catch (e) { /* ignore */ } }, 200);
    }
    function stopLocalLoop() {
        if (!localTimer) return;
        try { clearInterval(localTimer); } catch (e) { /* ignore */ }
        localTimer = 0;
    }
    let localKey = '';

    /** 优先 UTF-8；出现替换字符说明多是 GBK/GB18030 字幕，再回退一次 */
    function decodeSubtitleBuffer(buf) {
        let txt = '';
        try {
            txt = new TextDecoder('utf-8', { fatal: false }).decode(buf);
        } catch (e) { txt = ''; }
        if (!txt || txt.indexOf('\uFFFD') >= 0) {
            try { txt = new TextDecoder('gbk').decode(buf); } catch (e) { /* ignore */ }
        }
        return (txt || '').replace(/^\uFEFF/, '');
    }

    /** 00:00:01,000 / 00:00:01.000 / 0:00:01.00 / 00:00:01 / 00:01,5 → 秒 */
    function parseCueTime(v) {
        const s = String(v || '').trim();
        let m = s.match(/^(\d+):(\d{1,2}):(\d{1,2})[.,](\d{1,3})$/);
        if (m) return (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) + Number('0.' + m[4]);
        m = s.match(/^(\d+):(\d{1,2}):(\d{1,2})$/); // 缺毫秒
        if (m) return (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]);
        m = s.match(/^(\d{1,3}):(\d{1,2})[.,](\d{1,3})$/); // mm:ss,fff
        if (m) return (+m[1]) * 60 + (+m[2]) + Number('0.' + m[3]);
        return NaN;
    }

    /** 解析 SRT / WebVTT / ASS(SSA) → [{s,e,t}]，按开始时间排序 */
    function parseSubtitle(text) {
        const src = String(text || '').replace(/\r\n?/g, '\n');
        const cues = [];
        if (/\[Events\]/i.test(src) && /^Dialogue:/mi.test(src)) {
            // —— ASS / SSA ——
            let idx = { start: 1, end: 2, text: 9 };
            const fmt = src.match(/^Format:\s*(.+)$/mi);
            if (fmt) {
                const names = fmt[1].split(',').map((s) => s.trim().toLowerCase());
                const i1 = names.indexOf('start');
                const i2 = names.indexOf('end');
                const i3 = names.indexOf('text');
                if (i1 >= 0 && i2 >= 0 && i3 >= 0) idx = { start: i1, end: i2, text: i3 };
            }
            src.split('\n').forEach((line) => {
                const m = line.match(/^Dialogue:\s*(.*)$/i);
                if (!m) return;
                const parts = m[1].split(',');
                if (parts.length <= idx.text) return;
                const s = parseCueTime(parts[idx.start]);
                const e = parseCueTime(parts[idx.end]);
                const body = parts.slice(idx.text).join(',')
                    .replace(/\{[^}]*\}/g, '')
                    .replace(/\\N/gi, '\n')
                    .replace(/\\n/gi, '\n')
                    .trim();
                if (!body || Number.isNaN(s) || Number.isNaN(e)) return;
                cues.push({ s, e, t: body });
            });
        } else {
            // —— SRT / WebVTT（按空行分块，块内找 --> 行）——
            src.split(/\n{2,}/).forEach((block) => {
                const lines = block.split('\n').filter((l) => l.trim() !== '');
                if (!lines.length) return;
                const ti = lines.findIndex((l) => l.indexOf('-->') >= 0);
                if (ti < 0) return;
                const m = lines[ti].match(/(\d+:\d{1,2}:\d{1,2}[.,]\d{1,3})\s*-->\s*(\d+:\d{1,2}:\d{1,2}[.,]\d{1,3})/);
                if (!m) return;
                const s = parseCueTime(m[1]);
                const e = parseCueTime(m[2]);
                const body = lines.slice(ti + 1).join('\n')
                    .replace(/<\/?[^>]+>/g, '')
                    .replace(/&nbsp;/gi, ' ')
                    .replace(/&lt;/gi, '<')
                    .replace(/&gt;/gi, '>')
                    .replace(/&amp;/gi, '&')
                    .trim();
                if (!body || Number.isNaN(s) || Number.isNaN(e)) return;
                cues.push({ s, e, t: body });
            });
        }
        cues.sort((a, b) => a.s - b.s);
        return cues;
    }

    function hideLocal() {
        if (localEl) localEl.style.display = 'none';
        localKey = '';
    }

    /** 覆盖层对齐视频画面；原生全屏时挂进全屏容器，否则那层不会渲染 */
    function ensureLocalLayer(video) {
        const root = document.fullscreenElement || document.webkitFullscreenElement;
        const host = (root && root.tagName !== 'VIDEO') ? root : document.body;
        if (!localEl || !localEl.isConnected) {
            localEl = document.createElement('div');
            localEl.id = 'vsa-local-sub';
            localEl.innerHTML = '<div class="vsa-sub-line"></div>';
        }
        if (localEl.parentElement !== host) host.appendChild(localEl);
        const r = video.getBoundingClientRect();
        localEl.style.left = Math.round(r.left) + 'px';
        localEl.style.top = Math.round(r.top) + 'px';
        localEl.style.width = Math.round(r.width) + 'px';
        localEl.style.height = Math.round(r.height) + 'px';
        return localEl;
    }

    /** 有底部黑条时把外挂字幕行压进黑条里居中；没有黑条就退回 CSS 的「距底部 %」 */
    function placeLocalLine(line, video) {
        // 覆盖层已对齐视频框，这里直接以 video 自身为基准，避免取整误差
        const vr = video.getBoundingClientRect();
        // YouTube 专用：外挂字幕一律贴底，不走「距底部 %」的通用口径（那里离底一截，看着就是「落不了底」）
        // 全屏 → 屏幕底；非全屏 → 播放器/画面底（不落到窗口最底，也不压到下方推荐流）
        try {
            const ytHostName = (location.hostname || '').toLowerCase();
            if (/(^|\.)(youtube\.com|youtu\.be)$/.test(ytHostName) && vr.height > 0) {
                const offYt = bottomOffsetPx();
                const lhYt = line.getBoundingClientRect().height || 0;
                const estHYt = lhYt || Math.round(effectiveFontSize() * (Number(config.lineHeight) || 1.35)) + 8;
                const needYt = estHYt + 4;
                const vpYt = window.innerHeight || 0;
                const fsYt = !!(document.fullscreenElement || document.webkitFullscreenElement);
                const hostYt = findPlayerHost(video);
                const hrYt = hostYt ? hostYt.getBoundingClientRect() : vr;
                const picYt = pictureBox(video) || { bottom: vr.bottom };
                const baseYt = fsYt ? vpYt : Math.min(vpYt, Math.max(hrYt.bottom, picYt.bottom));
                let topYt = Math.round(baseYt - needYt - 6 + (Number(offYt) || 0));
                topYt = Math.min(topYt, vpYt - needYt - 2);
                topYt = Math.max(0, topYt);
                line.style.removeProperty('bottom');
                line.style.setProperty('top', (topYt - vr.top) + 'px', 'important');
                return;
            }
        } catch (e) { /* ignore */ }
        // 字幕搬到进度条下方时，外挂字幕同样跟到控制栏下沿（没有空档就压到屏幕最底一行）
        const prof = currentSubProfile();
        if (prof && belowBarOn(prof) && vr.height > 0) {
            const off = bottomOffsetPx();
            const lh = line.getBoundingClientRect().height || 0;
            const estH = lh || Math.round(effectiveFontSize() * (Number(config.lineHeight) || 1.35)) + 8;
            const need = estH + 4;
            // 与站点字幕覆盖层同一口径：贴控制栏下沿，不甩到整页底
            const barSel = prof.bar || null;
            const barBot = iqBarBottom(vr, barSel);
            const hostEl = findPlayerHost(video);
            const hr = hostEl ? hostEl.getBoundingClientRect() : vr;
            const pic = pictureBox(video) || { bottom: vr.bottom };
            const vp = window.innerHeight || 0;
            let top = Math.round(barBot + 4 + (Number(off) || 0));
            const minTop = Math.round(pic.bottom - need);
            const maxTop = Math.round(Math.min(Math.max(hr.bottom, pic.bottom) + 8, vp - need - 2));
            top = Math.max(minTop, Math.min(maxTop, top));
            if (top > hr.bottom + need + 20) {
                top = Math.round(Math.max(pic.bottom, hr.bottom) - need - 6 + (Number(off) || 0));
                top = Math.max(0, Math.min(vp - need - 2, top));
            }
            top = Math.min(Math.max(0, Math.round(top)), Math.max(0, vp - need));
            line.style.removeProperty('bottom');
            line.style.setProperty('top', (top - vr.top) + 'px', 'important');
            return;
        }
        const bar = letterboxBottom(video, video);
        if (!bar) { line.style.removeProperty('bottom'); line.style.removeProperty('top'); return; }
        line.style.removeProperty('top');
        const lh = line.getBoundingClientRect().height || 0;
        const px = lh > 0
            ? Math.max(2, Math.round((bar - lh) / 2))
            : Math.max(2, Math.round(bar * 0.45));
        line.style.setProperty('bottom', px + 'px', 'important');
    }

    function localTick() {
        localRaf = 0;
        const video = pickVideo();
        if (!localCues.length) { hideLocal(); stopLocalLoop(); return; }
        if (!video) { vsaLogT('local-novideo', 3000, '外挂在用但找不到播放器', { 条数: localCues.length }); return; }
        // SPA / YouTube 可能重建字幕层或重新打开 CC，外挂在用时周期性再藏一次
        // YouTube 更勤（约每 400ms 一轮），其它站仍约 1.5s
        try {
            const host = (location.hostname || '').toLowerCase();
            const isYt = /(^|\.)(youtube\.com|youtu\.be)$/.test(host);
            const isWetv = /(^|\.)(wetv\.vip|wetv\.com|v\.qq\.com)$/.test(host);
            const period = (isYt || isWetv) ? 400 : 1500;
            if (!localHideSoftActive || (Date.now() % period < 50)) {
                syncLocalOverSiteSoft();
            }
        } catch (e) { /* ignore */ }
        try { bindLocalVideo(video); } catch (e) { /* ignore */ }
        const layer = ensureLocalLayer(video);
        const line = layer.querySelector('.vsa-sub-line');
        const t = video.currentTime;
        let active = null;
        for (let i = 0; i < localCues.length; i++) {
            const c = localCues[i];
            if (c.s > t) break;
            if (t <= c.e) { active = c; break; }
        }
        if (active) {
            // 只要中文字幕：外挂里的双语条目出字前先按行过滤
            let showText = active.t;
            if (config && config.cnOnly) {
                const cnText = cnOnlyText(active.t);
                if (cnText) showText = cnText;
            }
            const key = active.s + '|' + active.e + '|' + showText + (config && config.cnOnly ? '|cn' : '');
            if (key !== localKey) {
                line.textContent = showText;
                localKey = key;
            }
            layer.style.display = 'block';
            // 先显示再定位：line 隐藏时量不到高度
            placeLocalLine(line, video);
        } else {
            // 只在「外挂有这个时间的字幕、却没显示」时才值得报警；纯空档不打
            const inRange = localCues.length && t >= localCues[0].s && t <= localCues[localCues.length - 1].e;
            if (inRange) {
                vsaLogT('local-miss', 1500, '外挂区间内未命中', {
                    t: +t.toFixed(2), 条数: localCues.length,
                    首句: localCues[0].s, 末句: localCues[localCues.length - 1].e,
                    display: layer.style.display
                });
            }
            hideLocal();
        }
        // 循环由 startLocalLoop 的定时器驱动：不再依赖「正在播放」才续命
    }

    function bindLocalVideo(video) {
        if (!video || video.__vsaLocalBound) return;
        video.__vsaLocalBound = true;
        ['play', 'seeked', 'timeupdate', 'loadedmetadata'].forEach((ev) => {
            video.addEventListener(ev, () => {
                if (localCues.length) startLocalLoop();
            });
        });
    }

    function repositionLocal() {
        if (!localCues.length) return;
        const video = pickVideo();
        if (!video) { hideLocal(); return; }
        bindLocalVideo(video);
        ensureLocalLayer(video);
        startLocalLoop();
        localTick();
    }

    // ---------- 外挂优先：隐藏站点软字幕 / 插件 CC / 原生 textTracks ----------
    // 规则：加载外挂后隐藏所有可分离软字幕；硬字幕无法隐藏时靠加深外挂不透明度盖住；
    // 仅原生硬字幕且无 CC/站点软字幕时不改动画面（无外挂时本来就不会走这里）。
    const SITE_SOFT_LAYER_SEL = [
        '.ytp-caption-window-container', '.ytp-caption-window', '.caption-window',
        '.ytp-caption-window-bottom', '.ytp-caption-window-top', '.ytp-caption-window-rollup',
        '.ytp-caption-window-scroll', '.ytp-caption-segment', '.caption-visual-line', '.captions-text',
        '.ytp-caption-window-imsc', '.caption-window-imsc', '.caption-window-container',
        '.bpx-player-subtitle-panel', '.bpx-player-subtitle-panel-position',
        '.bpx-player-subtitle-wrap', '.bpx-player-subtitle-area',
        '.bilibili-player-video-subtitle', '.bili-subtitle-x-subtitle-panel',
        '.iqp-subtitle', '#subtitleContainer', '[data-player-hook="subtitles"]',
        '.intl-subtitle',
        '.txp-subtitles', '.txp-subtitles-container', '.txp_subtitles', '.txp_subtitles_container',
        '.txp-subtitle-container', '.txp_subtitle_container',
        '.subtitle-container', '.youku-subtitle', '.yk-subtitle', '.h5-subtitle',
        '.vjs-text-track-display', '.jw-text-track-container', '.jw-text-track-display',
        '.dplayer-subtitle', '.xgplayer-subtitle', '.art-subtitle', '.yzmplayer-subtitle',
        '#captionsComponent', '.captions-component',
        '.plyr__captions', '.mejs__captions-layer', '.mejs-captions-layer',
        '.fp-captions', '.shaka-text-container',
    ].join(',');

    let localHideSoftActive = false;

    /** YouTube：外挂在用时真正关掉站点 CC，避免 DOM 隐藏被播放器立刻写回 */
    function ytDisableNativeCaptions() {
        try {
            const h = (location.hostname || '').toLowerCase();
            if (!/(^|\.)(youtube\.com|youtu\.be|m\.youtube\.com)$/.test(h) && h !== 'youtu.be') return;
        } catch (e) { return; }
        // 1) 播放器 API：卸 captions 模块 / 清空 track
        try {
            const players = [];
            const mp = document.getElementById('movie_player');
            if (mp) players.push(mp);
            document.querySelectorAll('.html5-video-player, .ytp-player').forEach((el) => {
                if (el && players.indexOf(el) < 0) players.push(el);
            });
            players.forEach((p) => {
                try {
                    if (typeof p.unloadModule === 'function') p.unloadModule('captions');
                } catch (e1) { /* ignore */ }
                try {
                    if (typeof p.setOption === 'function') {
                        p.setOption('captions', 'track', {});
                    }
                } catch (e2) { /* ignore */ }
                try {
                    // 部分移动端/嵌入播放器
                    if (p.player && typeof p.player.setOption === 'function') {
                        p.player.setOption('captions', 'track', {});
                    }
                } catch (e3) { /* ignore */ }
            });
        } catch (e) { /* ignore */ }
        // 2) UI 按钮：若 CC 处于按下状态则点一次关掉（桌面 .ytp-subtitles-button）
        try {
            document.querySelectorAll(
                '.ytp-subtitles-button, button.ytp-subtitles-button, ' +
                '[aria-label*="字幕"], [aria-label*="Captions"], [aria-label*="Subtitles"], ' +
                'button[aria-keyshortcuts*="c" i]'
            ).forEach((btn) => {
                try {
                    const pressed = btn.getAttribute('aria-pressed');
                    if (pressed === 'true') btn.click();
                } catch (e2) { /* ignore */ }
            });
        } catch (e) { /* ignore */ }
    }

    // YouTube（尤其手机站）每句字幕都会新建 caption 节点，周期性扫描会漏一瞬，站点重建后又会盖回来 → 与外挂叠字。
    // 外挂在用时挂 childList 观察器，新建的 caption 节点立刻藏掉；关掉外挂时撤观察器并交回站点。
    let ytCapMo = null;
    let ytCapRaf = 0;
    const YT_CAP_SEL = '.ytp-caption-window-container, .caption-window, .caption-window-container, ' +
        '.ytp-caption-window, .ytp-caption-window-bottom, .ytp-caption-window-top, ' +
        '.ytp-caption-window-rollup, .ytp-caption-window-scroll, .ytp-caption-window-imsc, ' +
        '.caption-window-imsc, .ytp-caption-segment, .caption-visual-line, .captions-text';

    function hideYtCaptionNodes() {
        let list = [];
        try { list = Array.prototype.slice.call(document.querySelectorAll(YT_CAP_SEL)); } catch (e) { return; }
        list.forEach((n) => {
            try {
                if (!n || !n.isConnected) return;
                if (n.closest && (n.closest('#vsa-local-sub') || n.closest('#vsa-iq-mirror'))) return;
                n.setAttribute('data-vsa-localhide', '1');
                n.style.setProperty('display', 'none', 'important');
                n.style.setProperty('visibility', 'hidden', 'important');
                n.style.setProperty('opacity', '0', 'important');
            } catch (e) { /* ignore */ }
        });
    }

    function ytCaptionWatch(on) {
        if (!on) {
            if (ytCapMo) { try { ytCapMo.disconnect(); } catch (e) { /* ignore */ } ytCapMo = null; }
            if (ytCapRaf) { try { cancelAnimationFrame(ytCapRaf); } catch (e) { /* ignore */ } ytCapRaf = 0; }
            return;
        }
        let host = null;
        try {
            if (/(^|\.)(youtube\.com|youtu\.be)$/i.test(location.hostname || '')) {
                host = document.getElementById('movie_player') || document.querySelector('.html5-video-player') || document.body;
            }
        } catch (e) { host = null; }
        if (!host) return;
        hideYtCaptionNodes();
        if (ytCapMo) return;
        try {
            ytCapMo = new MutationObserver(() => {
                if (ytCapRaf) return;
                ytCapRaf = requestAnimationFrame(() => { ytCapRaf = 0; hideYtCaptionNodes(); });
            });
            ytCapMo.observe(host, { childList: true, subtree: true });
        } catch (e) { ytCapMo = null; }
    }

    function applyLocalHideSoft(on) {
        on = !!on;
        localHideSoftActive = on;
        try {
            document.documentElement.classList.toggle('vsa-local-on', on);
        } catch (e) { /* ignore */ }
        if (on) {
            try { ytDisableNativeCaptions(); } catch (e) { /* ignore */ }
        }
        try { ytCaptionWatch(!!on); } catch (e) { /* ignore */ }
        try {
            document.querySelectorAll(SITE_SOFT_LAYER_SEL).forEach((el) => {
                if (!el || !el.isConnected) return;
                if (el.id === 'vsa-local-sub' || el.id === 'vsa-iq-mirror') return;
                if (el.closest && (el.closest('#vsa-local-sub') || el.closest('#vsa-iq-mirror'))) return;
                if (typeof isSubUiChrome === 'function' && isSubUiChrome(el)) return;
                if (on) {
                    el.setAttribute('data-vsa-localhide', '1');
                    el.style.setProperty('visibility', 'hidden', 'important');
                    el.style.setProperty('opacity', '0', 'important');
                    el.style.setProperty('display', 'none', 'important');
                } else if (el.getAttribute('data-vsa-localhide') === '1') {
                    el.style.removeProperty('visibility');
                    el.style.removeProperty('opacity');
                    el.style.removeProperty('display');
                    el.removeAttribute('data-vsa-localhide');
                }
            });
        } catch (e) { /* ignore */ }
        document.querySelectorAll('video').forEach((v) => {
            try {
                const tracks = v.textTracks;
                if (!tracks) return;
                for (let i = 0; i < tracks.length; i++) {
                    const t = tracks[i];
                    if (!t || (t.kind !== 'subtitles' && t.kind !== 'captions')) continue;
                    if (on) {
                        if (t.mode !== 'disabled' && t.mode !== 'hidden') t.__vsaPrevMode = t.mode;
                        // disabled 比 hidden 更稳：部分播放器仍会渲染 mode=hidden 的 cue
                        try { t.mode = 'disabled'; } catch (e2) { try { t.mode = 'hidden'; } catch (e3) {} }
                    } else {
                        const prev = t.__vsaPrevMode || 'showing';
                        try {
                            if (t.mode === 'hidden' || t.mode === 'disabled') t.mode = prev;
                        } catch (e2) { /* ignore */ }
                        try { delete t.__vsaPrevMode; } catch (e3) {}
                    }
                }
            } catch (e) { /* ignore */ }
        });
        if (on) {
            try { clearIqMirror(); } catch (e) { /* ignore */ }
        }
    }

    function syncLocalOverSiteSoft() {
        applyLocalHideSoft(!!(localCues && localCues.length));
    }

    function setLocalCues(cues, name) {
        localCues = cues || [];
        localName = name || '';
        localKey = '';
        if (localRaf) { cancelAnimationFrame(localRaf); localRaf = 0; }
        if (!localCues.length) {
            hideLocal();
            applyLocalHideSoft(false);
            try { applyStyle(); } catch (e) { /* ignore */ }
            refreshPanelSubstatus();
            return;
        }
        const video = pickVideo();
        if (video) bindLocalVideo(video);
        applyLocalHideSoft(true);
        try { applyStyle(); } catch (e) { /* ignore */ }
        startLocalLoop();
        localTick();
        refreshPanelSubstatus();
    }

    function clearLocalSub() {
        localCues = [];
        localName = '';
        localKey = '';
        stopLocalLoop();
        if (localRaf) { cancelAnimationFrame(localRaf); localRaf = 0; }
        if (localEl) { localEl.remove(); localEl = null; }
        applyLocalHideSoft(false);
        try { applyStyle(); } catch (e) { /* ignore */ }
        refreshPanelSubstatus();
        toast('已清除本地字幕');
    }

    // 排查用：控制台执行 __vsaLocalDebug() 打印外挂字幕当前状态
    try {
        window.__vsaLocalDebug = () => {
            let v = null;
            try {
                const vv = pickVideo();
                if (vv) { const r = vv.getBoundingClientRect(); v = { t: +vv.currentTime.toFixed(2), paused: vv.paused, w: Math.round(r.width), h: Math.round(r.height) }; }
            } catch (e) { /* ignore */ }
            let disp = null;
            try { disp = localEl ? getComputedStyle(localEl).display : null; } catch (e) { /* ignore */ }
            return { 字幕条数: localCues.length, 文件名: localName, 元素在页面上: !!(localEl && localEl.isConnected), 元素display: disp, 定时器: !!localTimer, 已隐藏站点字幕: localHideSoftActive, 播放器: v, 开关: config.enabled };
        };
    } catch (e) { /* ignore */ }

    // 排查用：控制台执行 __vsaMirrorDebug() 打印站点字幕镜像覆盖层当前几何与 fixed 参照系
    try {
        window.__vsaMirrorDebug = () => {
            const geo = (el) => {
                if (!el) return null;
                const r = el.getBoundingClientRect();
                const cs = getComputedStyle(el);
                return {
                    connected: el.isConnected,
                    id: el.id, tag: el.tagName, cls: String(el.className).slice(0, 80),
                    display: cs.display, position: cs.position,
                    top: cs.top, bottom: cs.bottom, left: cs.left,
                    rect: { t: +r.top.toFixed(1), b: +r.bottom.toFixed(1), l: +r.left.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
                    offsetParent: el.offsetParent ? (el.offsetParent.id || el.offsetParent.tagName) : null,
                    parent: el.parentElement ? (el.parentElement.id || el.parentElement.tagName) : null
                };
            };
            const v = pickVideo();
            const vr = v ? v.getBoundingClientRect() : null;
            const broken = [];
            let n = iqMirrorEl;
            while (n && n !== document.documentElement) {
                const cs = getComputedStyle(n);
                const bad = ['transform', 'filter', 'perspective', 'contain', 'will-change', 'backdrop-filter']
                    .filter((k) => cs[k] && cs[k] !== 'none');
                if (bad.length) broken.push({ tag: n.tagName, id: n.id, props: bad });
                n = n.parentElement;
            }
            const out = {
                innerW: window.innerWidth, innerH: window.innerHeight, dpr: window.devicePixelRatio,
                url: location.href,
                config: { enabled: config.enabled, iqBelowBar: config.iqBelowBar, cnOnly: config.cnOnly },
                mirrorWorks: !!iqMirrorWorks,
                mirrorLiveLayer: iqMirrorLiveLayer ? (iqMirrorLiveLayer.id || iqMirrorLiveLayer.className || iqMirrorLiveLayer.tagName) : null,
                mirrorHideCount: iqHideEls ? iqHideEls.length : 0,
                mirror: geo(iqMirrorEl),
                local: geo(localEl),
                video: vr ? { t: +vr.top.toFixed(1), b: +vr.bottom.toFixed(1), w: +vr.width.toFixed(1), h: +vr.height.toFixed(1), vw: v.videoWidth, vh: v.videoHeight } : null,
                brokenAncestors: broken,
                trace: vsaTraceBuf.slice(-12)
            };
            window.__vsaMirrorLast = out;
            console.log('[vsa镜像诊断] ' + JSON.stringify(out, null, 2));
            return out;
        };
    } catch (e) { /* ignore */ }

    function refreshPanelSubstatus() {
        if (!panelEl || !panelEl.isConnected) return;
        const el = panelEl.querySelector('#vsa-substat');
        if (!el) return;
        el.textContent = localCues.length ? localName + ' · ' + t('cues', { n: localCues.length }) : t('notLoaded');
    }

    // ---------- 面板 ----------
    function statusText() {
        if (!config.enabled) return t('stOff');
        return config.fullscreenOnly ? t('stOnFs') : t('stOn');
    }

    /** 面板顶部状态徽标随配置实时刷新（勾选框、Alt+V、恢复默认都会走到这里） */
    function refreshPanelStatus() {
        if (!panelEl || !panelEl.isConnected) return;
        const box = panelEl.querySelector('#vsa-status');
        if (!box) return;
        box.classList.toggle('is-off', !config.enabled);
        const enabled = panelEl.querySelector('#vsa-enabled');
        if (enabled) enabled.checked = !!config.enabled;
        const onoff = box.querySelector('#vsa-onoff');
        if (onoff) onoff.textContent = t(config.enabled ? 'onSuffix' : 'offSuffix');
        const txt = box.querySelector('.vsa-status-text');
        if (txt) txt.textContent = statusText();
    }

    // ==================== 字幕类型判断：硬字幕 / 软字幕（v1.3.37） ====================
    // 软字幕 = 可分离的字幕数据：原生 textTrack、站点 DOM 字幕层、本脚本外挂/本地字幕；
    // 硬字幕 = 烧录进画面的文字，CSS 改不到。判断分两层：
    //   1) 结构层（可靠）：页面里有字幕轨/字幕层节点 → 软字幕；
    //   2) 画面层（辅助）：把当前帧缩到小画布，看底部一段有没有「细、亮、横跨画面中段」的文字像素。
    //      跨域或 DRM 视频画布会被污染（getImageData 抛 SecurityError），这时只能给倾向性结论并写明依据。
    const SUB_DOM_SELECTORS = [
        // B站
        '.bpx-player-subtitle-panel-text', '.bpx-player-subtitle-panel span',
        'span.bili-subtitle-x-subtitle-panel-text', '.bili-subtitle-x-subtitle-panel-text',
        '.subtitle-item-text', '.bpx-player-subtitle-wrap',
        // YouTube
        '.html5-video-player .ytp-caption-segment', '.html5-video-player .caption-window span',
        '.html5-video-player .ytp-caption-window-imsc span', '.ytp-caption-window-imsc span',
        '.caption-window-imsc span', '.ytp-caption-segment', '.caption-window span',
        // 通用播放器
        '.vjs-text-track-cue', '.vjs-text-track-display > div',
        '.jw-text-track-cue', '.jw-text-track-container',
        '.dplayer-subtitle', '.xgplayer-subtitle', '.yzmplayer-subtitle',
        '.art-subtitle', '.artplayer-subtitle', '.art-danmuku',
        '.plyr__captions', '.plyr__caption', '.mejs-captions-text', '.mejs-captions-layer',
        '.shaka-text-container', '.shaka-text-container span',
        '.fp-captions', '.fp-caption',
        // 爱奇艺 / 腾讯 / 优酷 / 芒果
        '.iqp-subtitle-text', '.iqp-player-subtitle', '[class*="iqp-subtitle"]',
        '.txp-subtitles', '.txp-subtitle', '[class*="txp-sub"]',
        '.youku-subtitle', '.yk-subtitle', '[class*="youku-sub"]',
        '.mgtv-subtitle', '[class*="mgtv-sub"]',
        // 国际站 / 其它
        '.intl-subtitle', '[class*="subtitle-text"]', '[class*="SubtitleText"]',
        '[class*="caption-text"]', '[class*="CaptionText"]',
        '#captionsComponent span', '[class*="subtitle-text"] span',
        // NPlayer / CK / Ali / TC / Mui / Chimee / Fluid / Vidstack
        '.nplayer-subtitle', '.nplayer-subtitle-item', '[class*="nplayer-subtitle"]',
        '.ckplayer-subtitle', '.ck-subtitle',
        '.prism-subtitle', '.aliplayer-subtitle', '[class*="prism-cue"]',
        '.tcp-subtitle', '.vcp-player .vcp-videotexttrack',
        '.mui-player-subtitle', '.chimee-subtitle',
        '.fluid_video_wrapper .fluid_subtitles_container',
        'media-theme-video [part~="cue"]', 'video::cue',
        // 常见 CMS / 海螺
        '.dplayer-subtitle-item', '.player-subtitle', '.video-subtitle',
        '[class*="subtitle"] [class*="text"]',
        '[class*="subtitles"] span', '[class*="captions"] span',
        // 语义化
        '[role="caption"]', '[aria-label*="字幕"]', '[aria-label*="subtitle" i]',
    ];


    // text 改成 key：语言切换后徽标按当前语言现取，不存死中文
    const SUB_KIND_META = {
        soft: { key: 'typeSoft', cls: 'is-soft', color: '#4ade80' },
        hard: { key: 'typeHard', cls: 'is-hard', color: '#fbbf24' },
        none: { key: 'typeNone', cls: 'is-none', color: '#cbd5e1' },
        unknown: { key: 'typeUnknown', cls: 'is-none', color: '#cbd5e1' },
    };

    let subType = { kind: 'unknown', detailKey: 'detailAuto', vars: null, parts: null, at: 0 };
    let subTypeBusy = false;

    /** detailKey + vars = 可翻译的说明句；parts = 多条软字幕证据（各自一条 key），拼接后再按当前语言渲染 */
    function setSubType(kind, detailKey, vars, parts) {
        subType = { kind: kind, detailKey: detailKey || '', vars: vars || null, parts: parts || null, at: Date.now() };
        refreshPanelSubType();
    }

    function subTypeDetailText() {
        if (subType.parts && subType.parts.length) {
            return subType.parts.map((p) => t(p.key, p.vars || null)).join(' · ');
        }
        if (subType.detailKey) return t(subType.detailKey, subType.vars || null);
        return subType.detail || '';
    }


    /** 站点字幕层：节点要有可见文字，且位置压在视频画面范围内，避免把正文/弹幕当字幕 */
    function visibleDomSubLayer() {
        const v = pickVideo();
        const vr = v ? v.getBoundingClientRect() : null;
        const tryEl = (el) => {
            if (!el || el.nodeType !== 1) return null;
            if (el.closest && el.closest('#vsa-local-sub, #vsa-host, .vsa-panel, .vsa-fab')) return null;
            if (typeof isSubUiChrome === 'function' && isSubUiChrome(el)) return null;
            const sig = String(el.className || '') + ' ' + String(el.id || '');
            if (/danmu|danmaku|barrage|bullet|toast|notice|alert|tooltip|notify|comment|评论/i.test(sig)) return null;
            const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
            if (!txt || txt.length < 1) return null;
            // 过长更像简介/评论
            if (txt.length > 120) return null;
            const r = el.getBoundingClientRect();
            if (r.width < 6 || r.height < 3) return null;
            if (vr && vr.width > 0) {
                // 允许字幕层略超出画面（进度条下方独立层）
                const near = r.left < vr.right + 80 && r.right > vr.left - 80
                    && r.top < vr.bottom + 120 && r.bottom > vr.top - 40;
                if (!near) return null;
                // 顶部导航/标题区排除
                if (r.bottom < vr.top + vr.height * 0.18 && r.height < 40) return null;
            }
            return { text: txt, el: el };
        };
        for (let i = 0; i < SUB_DOM_SELECTORS.length; i++) {
            let list;
            try { list = document.querySelectorAll(SUB_DOM_SELECTORS[i]); } catch (e) { continue; }
            for (let j = 0; j < list.length; j++) {
                const hit = tryEl(list[j]);
                if (hit) return hit;
            }
        }
        // 兜底：视频容器内带 subtitle/caption 语义的可见短文本
        try {
            const root = (v && (v.parentElement || v.closest('.player, .video, [class*="player"]'))) || document;
            const cands = root.querySelectorAll('[class*="subtitle" i], [class*="caption" i], [id*="subtitle" i], [id*="caption" i]');
            for (let k = 0; k < Math.min(cands.length, 40); k++) {
                const hit = tryEl(cands[k]);
                if (hit) return hit;
            }
        } catch (e) {}
        return null;
    }

    /** 结构层：所有能证明「字幕是可分离数据」的迹象（软字幕） */
    function softSubSignals() {
        const out = [];
        if (localCues.length) out.push({ key: 'sigLocal', vars: { n: localCues.length } });
        const v = pickVideo();
        if (v) {
            let loaded = 0;
            let declared = 0;
            let showing = 0;
            try {
                const tr = v.textTracks;
                for (let i = 0; tr && i < tr.length; i++) {
                    const tt = tr[i];
                    if (!tt) continue;
                    const kind = String(tt.kind || '').toLowerCase();
                    // 部分站用 metadata 传字幕，或 kind 为空
                    if (kind && kind !== 'subtitles' && kind !== 'captions' && kind !== 'metadata') continue;
                    try {
                        if (tt.mode === 'showing' || tt.mode === 'hidden') showing++;
                    } catch (e) {}
                    if (tt.cues && tt.cues.length) loaded++;
                    else declared++;
                }
                const tags = v.querySelectorAll('track').length;
                if (tags > declared + loaded) declared = Math.max(declared, tags);
            } catch (e) { /* ignore */ }
            // 页面级 <track> 可能挂在 video 外的模板里
            try {
                const allTracks = document.querySelectorAll('track[kind="subtitles"],track[kind="captions"],track[src*=".vtt"],track[src*=".srt"]');
                if (allTracks.length) declared = Math.max(declared, allTracks.length);
            } catch (e) {}
            if (loaded) out.push({ key: 'sigTrackLoaded', vars: { n: loaded } });
            else if (showing) out.push({ key: 'sigTrack', vars: { n: showing } });
            else if (declared) out.push({ key: 'sigTrack', vars: { n: declared } });
        }
        const dom = visibleDomSubLayer();
        if (dom) out.push({ key: 'sigDom', vars: { t: (dom.text.length > 14 ? dom.text.slice(0, 14) + '…' : dom.text) } });
        // 空壳但明确的软字幕容器（尚未出字）也算结构迹象，避免误判硬字幕
        try {
            const shells = document.querySelectorAll(
                '.ytp-caption-window-container, .bpx-player-subtitle-wrap, .bpx-player-subtitle-panel,'
                + '.vjs-text-track-display, .jw-text-track-container, .dplayer-subtitle,'
                + '.xgplayer-subtitle, .art-subtitle, .iqp-player-subtitle, .txp-subtitles,'
                + '.nplayer-subtitle, .prism-subtitle, [class*="subtitle-panel"], [class*="caption-window"]'
            );
            for (let i = 0; i < shells.length; i++) {
                const el = shells[i];
                if (!el || (el.closest && el.closest('#vsa-local-sub'))) continue;
                const r = el.getBoundingClientRect();
                if (r.width < 4 || r.height < 2) continue;
                if (v) {
                    const vr = v.getBoundingClientRect();
                    if (vr.width > 0) {
                        const near = r.left < vr.right + 80 && r.right > vr.left - 80
                            && r.top < vr.bottom + 120 && r.bottom > vr.top - 40;
                        if (!near) continue;
                    }
                }
                out.push({ key: 'sigDom', vars: { t: '(layer)' } });
                break;
            }
        } catch (e) {}
        return out;
    }


    /** 连续采样：软字幕迹象优先；画面烧录仅在无任何软迹象时才判硬字幕 */
    function detectSubType() {
        if (subTypeBusy) return;
        const v = pickVideo();
        if (!v) { setSubType('unknown', 'detailNoVideo'); return; }
        subTypeBusy = true;
        setSubType('unknown', 'detailJudging');
        const hits = { text: 0, clear: 0, blocked: 0, pending: 0 };
        let round = 0;
        const finish = () => {
            subTypeBusy = false;
            // 结束前再扫一次软迹象（字幕层可能晚加载）
            const late = softSubSignals();
            if (late.length) {
                setSubType('soft', '', null, late);
                return;
            }
            const cur = pickVideo();
            // 有 textTracks/track 声明但 cues 未到：仍倾向软字幕，不因 DRM 画布 blocked 判硬
            try {
                const tr = cur && cur.textTracks;
                if (tr && tr.length) {
                    setSubType('soft', 'sigTrack', { n: tr.length });
                    return;
                }
            } catch (e) {}
            if (hits.text >= 3) {
                setSubType('hard', 'detailHardSampled', { n: hits.text });
                return;
            }
            // blocked 单独不足以定硬字幕（很多软字幕站也跨域）
            if (hits.blocked >= 4 && hits.clear === 0 && hits.text === 0) {
                setSubType('unknown', 'detailHardBlocked');
                return;
            }
            if (cur && cur.paused) {
                setSubType('unknown', 'detailPaused');
                return;
            }
            if (hits.text === 1 || hits.text === 2) {
                setSubType('unknown', 'detailOneFrame');
                return;
            }
            setSubType('none', 'detailNoSub');
        };
        const tick = () => {
            round++;
            const sig = softSubSignals();
            if (sig.length) {
                subTypeBusy = false;
                setSubType('soft', '', null, sig);
                return;
            }
            const r = sampleBurnedText();
            if (hits[r] !== undefined) hits[r]++;
            if (round >= 10) { finish(); return; }
            setTimeout(tick, 400);
        };
        tick();
    }

    /** 只做结构层同步（轻量）：字幕轨/字幕层后出现或被关掉时跟着改口 */
    function syncSubTypeSoft() {
        if (subTypeBusy) return;
        const sig = softSubSignals();
        if (sig.length) {
            if (subType.kind !== 'soft') setSubType('soft', '', null, sig);
            return;
        }
        // 软迹象消失：不要立刻改口硬字幕，回到 unknown 等完整 detect
        if (subType.kind === 'soft') setSubType('unknown', 'detailGone');
    }

    function refreshPanelSubType() {
        if (!panelEl || !panelEl.isConnected) return;
        const pill = panelEl.querySelector('.vsa-subtype-pill');
        if (!pill) return;
        const meta = SUB_KIND_META[subType.kind] || SUB_KIND_META.unknown;
        pill.textContent = t(meta.key);
        pill.classList.remove('is-soft', 'is-hard', 'is-none');
        pill.classList.add(meta.cls);
        const d = panelEl.querySelector('#vsa-subtypedetail');
        if (d) d.textContent = subTypeDetailText();
    }

    // ==================== 外挂字幕状态角标（v2.0.13） ====================
    // 透明竖式双列；可拖动 / 锁定；仅全屏（原生全屏 + 页面全屏）显示。
    let subStateBadgeEl = null;
    let subStateLastFs = null;
    let subStateTimer = null;
    let subStateSoft = null;
    let subStateSoftAt = 0;
    let subLiveAt = 0;
    let subStateDragBound = false;

    function markSubLive(elOrText) {
        let txt = '';
        try {
            txt = (elOrText && typeof elOrText === 'object') ? (elOrText.textContent || '') : String(elOrText || '');
        } catch (e) { txt = ''; }
        if (txt.trim()) subLiveAt = Date.now();
    }

    function subStateSoftNow(now) {
        if (subStateSoft !== null && now - subStateSoftAt < 1500) return subStateSoft;
        let sig = [];
        try { sig = softSubSignals() || []; } catch (e) { sig = []; }
        const justLive = !!subLiveAt && (now - subLiveAt < 12000);
        subStateSoft = !!((sig && sig.length) || justLive);
        subStateSoftAt = now;
        return subStateSoft;
    }

    function subStateInfo() {
        if (!config.enabled) return { on: false, reason: '' };
        if (config.fullscreenOnly && !isFullscreen()) return { on: false, reason: '' };
        if (!subStateSoftNow(Date.now())) {
            return { on: false, reason: subType.kind === 'hard' ? '硬字幕' : '无软字幕' };
        }
        return { on: true, reason: '' };
    }

    function applySubStatePos(el) {
        if (!el) return;
        const saved = config.subStatePos;
        if (saved && typeof saved === 'object' && Number.isFinite(Number(saved.left)) && Number.isFinite(Number(saved.top))) {
            const w = el.offsetWidth || 56;
            const h = el.offsetHeight || 56;
            const pad = 4;
            const left = Math.min(Math.max(pad, Number(saved.left)), Math.max(pad, window.innerWidth - w - pad));
            const top = Math.min(Math.max(pad, Number(saved.top)), Math.max(pad, window.innerHeight - h - pad));
            el.style.left = Math.round(left) + 'px';
            el.style.top = Math.round(top) + 'px';
            el.style.right = 'auto';
            el.style.bottom = 'auto';
        } else {
            el.style.left = 'auto';
            el.style.top = 'auto';
            el.style.right = '12px';
            el.style.bottom = 'calc(12px + env(safe-area-inset-bottom,0px))';
        }
    }

    function syncSubStateChrome() {
        const el = subStateBadgeEl;
        if (!el || !el.isConnected) return;
        const locked = !!config.subStateLocked;
        el.style.cursor = locked ? 'default' : 'grab';
        el.style.pointerEvents = 'auto';
        el.title = t(locked ? 'badgeTitleLocked' : 'badgeTitleFree');
    }

    function bindSubStateDrag(el) {
        if (!el || el.__vsaSubDragBound) return;
        el.__vsaSubDragBound = true;
        let dragging = false;
        let dragged = false;
        let grabX = 0, grabY = 0, startX = 0, startY = 0;
        let activePointer = null;
        // 爱奇艺等站点的播放器会在全屏容器 / document 的捕获阶段处理 pointerdown、mousedown，
        // 一旦它 stopPropagation，挂在角标自身上的监听就收不到事件——表现为「角标拖不动」。
        // 改成在 window 捕获阶段接管（window 比 document 更早），站点拦不住；同时把事件截住，
        // 免得拖角标时触发播放器的显示控件 / 暂停。
        const inBadge = (e) => {
            try {
                if (typeof e.composedPath === 'function') return e.composedPath().indexOf(el) >= 0;
            } catch (err) { /* ignore */ }
            try { return e.target === el || el.contains(e.target); } catch (err) { return false; }
        };
        const onDown = (e) => {
            if (!inBadge(e)) return;
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            if (config.subStateLocked) {
                toast('角标已锁定：面板里点「锁定角标」解锁后可拖动');
                return;
            }
            dragging = true;
            dragged = false;
            activePointer = (typeof e.pointerId === 'number') ? e.pointerId : null;
            startX = e.clientX;
            startY = e.clientY;
            const r = el.getBoundingClientRect();
            grabX = e.clientX - r.left;
            grabY = e.clientY - r.top;
            try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
            try { e.preventDefault(); } catch (err) { /* ignore */ }
            try { e.stopPropagation(); } catch (err) { /* ignore */ }
        };
        const onMove = (e) => {
            if (!dragging) return;
            if (activePointer !== null && e.pointerId !== activePointer) return;
            if (config.subStateLocked) return;
            if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 3) dragged = true;
            const w = el.offsetWidth || 56;
            const h = el.offsetHeight || 56;
            const left = Math.min(Math.max(4, e.clientX - grabX), window.innerWidth - w - 4);
            const top = Math.min(Math.max(4, e.clientY - grabY), window.innerHeight - h - 4);
            el.style.left = Math.round(left) + 'px';
            el.style.top = Math.round(top) + 'px';
            el.style.right = 'auto';
            el.style.bottom = 'auto';
            try { e.preventDefault(); } catch (err) { /* ignore */ }
            try { e.stopPropagation(); } catch (err) { /* ignore */ }
        };
        const endDrag = (e) => {
            if (!dragging) return;
            if (activePointer !== null && e.pointerId !== activePointer) return;
            dragging = false;
            activePointer = null;
            try { el.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
            if (dragged && !config.subStateLocked) {
                const r = el.getBoundingClientRect();
                config.subStatePos = { left: Math.round(r.left), top: Math.round(r.top) };
                saveConfig();
            }
            try { e.stopPropagation(); } catch (err) { /* ignore */ }
        };
        const opts = { capture: true, passive: false };
        window.addEventListener('pointerdown', onDown, opts);
        window.addEventListener('pointermove', onMove, opts);
        window.addEventListener('pointerup', endDrag, opts);
        window.addEventListener('pointercancel', endDrag, opts);
        // 点击角标不应当被播放器当成「点画面」：捕获阶段先吞掉
        window.addEventListener('click', (e) => {
            if (!inBadge(e)) return;
            try { e.stopPropagation(); } catch (err) { /* ignore */ }
            try { e.preventDefault(); } catch (err) { /* ignore */ }
        }, opts);
        ['touchstart', 'touchend', 'mousedown'].forEach((type) => {
            window.addEventListener(type, (e) => {
                if (!inBadge(e)) return;
                try { e.stopPropagation(); } catch (err) { /* ignore */ }
            }, opts);
        });
    }

    function ensureSubStateBadgeEl() {
        if (subStateBadgeEl && subStateBadgeEl.isConnected) return subStateBadgeEl;
        let el = document.getElementById('vsa-sub-state');
        if (!el) {
            el = document.createElement('div');
            el.id = 'vsa-sub-state';
            el.setAttribute('popover', 'manual');
            // 透明竖式双列：左列「外挂/字幕」，右列状态
            el.style.cssText = [
                'position:fixed', 'right:12px', 'bottom:calc(12px + env(safe-area-inset-bottom,0px))',
                'left:auto', 'top:auto',
                'margin:0', 'z-index:2147483647',
                'box-sizing:border-box',
                'display:none',
                'flex-direction:row', 'align-items:stretch', 'gap:0',
                'padding:0', 'border-radius:10px',
                'font:600 11px/1.25 system-ui,-apple-system,"Segoe UI",sans-serif',
                'letter-spacing:.04em',
                'color:rgba(248,250,252,.92)',
                'background:rgba(8,12,20,.28)',
                'border:1px solid rgba(255,255,255,.18)',
                'box-shadow:none',
                'backdrop-filter:blur(8px)', '-webkit-backdrop-filter:blur(8px)',
                'overflow:hidden', 'user-select:none', '-webkit-user-select:none',
                'touch-action:none',
            ].join(';');
            document.documentElement.appendChild(el);
        }
        subStateBadgeEl = el;
        bindSubStateDrag(el);
        syncSubStateChrome();
        applySubStatePos(el);
        if (!subStateTimer) {
            subStateTimer = setInterval(() => {
                try { refreshSubStateBadge(); } catch (e) { /* ignore */ }
            }, 1000);
        }
        return el;
    }

    function bringSubStateToTop(el) {
        try {
            if (typeof el.showPopover !== 'function') return false;
            if (el.matches(':popover-open')) el.hidePopover();
            el.showPopover();
            return true;
        } catch (e) { /* ignore */ }
        return false;
    }

    function showSubStateBar(el) {
        try {
            if (typeof el.showPopover === 'function') {
                if (!el.matches(':popover-open')) el.showPopover();
                return true;
            }
        } catch (e) { /* ignore */ }
        return false;
    }

    function hideSubStateBar(el) {
        try {
            if (typeof el.hidePopover === 'function' && el.matches(':popover-open')) el.hidePopover();
        } catch (e) { /* ignore */ }
        try { el.style.display = 'none'; } catch (e2) { /* ignore */ }
    }

    function refreshSubStateBadge() {
        const fs = isFullscreen();
        // 用户隐藏，或非全屏：不显示
        if (config.subStateVisible === false || !fs) {
            if (subStateBadgeEl) hideSubStateBar(subStateBadgeEl);
            subStateLastFs = fs;
            return;
        }
        const el = ensureSubStateBadgeEl();
        const info = subStateInfo();
        const on = info.on;
        const reason = info.reason || '';
        const statusMain = t(on ? 'badgeOn' : 'badgeOff');
        const statusSub = (!on && reason) ? (reason === '硬字幕' ? t('badgeHard') : t('badgeNoSoft')) : '';
        const key = statusMain + '|' + statusSub + '|' + (on ? '1' : '0');
        if (el.__vsaLabel !== key) {
            el.__vsaLabel = key;
            const dotColor = on ? '#4ade80' : '#94a3b8';
            const dotGlow = on ? '0 0 6px rgba(74,222,128,.75)' : 'none';
            const html = ''
                + '<div style="display:flex;flex-direction:column;justify-content:center;align-items:center;'
                + 'padding:6px 7px;min-width:28px;border-right:1px solid rgba(255,255,255,.14);'
                + 'background:rgba(255,255,255,.04);line-height:1.2">'
                + '<span style="opacity:.9">' + t('badgeOverlay') + '</span>'
                + '<span style="opacity:.9">' + t('badgeSubs') + '</span>'
                + '</div>'
                + '<div style="display:flex;flex-direction:column;justify-content:center;align-items:center;'
                + 'padding:6px 8px;min-width:34px;gap:2px">'
                + '<span style="display:inline-flex;align-items:center;gap:4px">'
                + '<i style="display:inline-block;width:6px;height:6px;border-radius:50%;background:' + dotColor
                + ';box-shadow:' + dotGlow + ';flex:none"></i>'
                + '<b style="font-weight:800;letter-spacing:.06em">' + statusMain + '</b>'
                + '</span>'
                + (statusSub
                    ? '<span style="font-size:10px;font-weight:600;opacity:.75;max-width:4.5em;'
                      + 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'
                      + statusSub.replace(/</g, '&lt;') + '</span>'
                    : '')
                + '</div>';
            try { el.innerHTML = html; } catch (e) {
                el.textContent = t('badgeOverlay') + ' ' + t('badgeSubs') + ' ' + statusMain + (statusSub ? ' ' + statusSub : '');
            }
        }
        // 透明风格：开/关只改点颜色与微弱描边，不换实心底
        el.style.color = on ? 'rgba(209,250,229,.95)' : 'rgba(226,232,240,.88)';
        el.style.borderColor = on ? 'rgba(74,222,128,.35)' : 'rgba(255,255,255,.18)';
        el.style.background = on ? 'rgba(6,40,28,.30)' : 'rgba(8,12,20,.28)';
        el.style.boxShadow = 'none';
        el.style.display = 'inline-flex';
        applySubStatePos(el);
        syncSubStateChrome();

        const justEntered = (fs !== subStateLastFs && fs);
        subStateLastFs = fs;
        const top = justEntered ? bringSubStateToTop(el) : showSubStateBar(el);
        if (!top) {
            try { mountUiChrome(); } catch (e) { /* ignore */ }
        }
    }

    /** 手机版专用外观：底部抽屉 + 大号触控控件；电脑版完全不走这里 */
    function ensureMobilePanelStyle() {
        if (!IS_MOBILE) return;
        if (document.getElementById('vsa-mobile-style')) return;
        const st = document.createElement('style');
        st.id = 'vsa-mobile-style';
        st.textContent = `
#vsa-settings-panel {
    left: max(8px, env(safe-area-inset-left));
    right: max(8px, env(safe-area-inset-right));
    top: auto;
    bottom: calc(8px + env(safe-area-inset-bottom));
    width: auto;
    max-height: 72vh;
    border-radius: 18px 18px 14px 14px;
    font-size: 15px;
    line-height: 1.45;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
}
#vsa-settings-panel::-webkit-scrollbar { width: 4px; }
#vsa-settings-panel .vsa-hd {
    padding: 14px 14px 10px;
    font-size: 16px;
    border-radius: 18px 18px 0 0;
}
#vsa-settings-panel .vsa-hd::before {
    content: '';
    position: absolute; left: 50%; top: 5px; width: 38px; height: 4px;
    margin-left: -19px; border-radius: 999px; background: rgba(255,255,255,.28);
}
#vsa-settings-panel .vsa-close {
    width: 44px; height: 44px; margin: -8px -8px -6px 0;
    font-size: 26px; display: flex; align-items: center; justify-content: center;
}
#vsa-settings-panel .vsa-bd {
    padding: 8px 14px calc(16px + env(safe-area-inset-bottom));
    gap: 10px;
}
#vsa-settings-panel label { min-height: 38px; font-size: 15px; }
#vsa-settings-panel input[type="checkbox"] { width: 22px; height: 22px; flex: none; accent-color: #3b82f6; }
#vsa-settings-panel input[type="range"] { height: 34px; flex: 1; min-width: 0; }
#vsa-settings-panel .vsa-range-row {
    display: flex; align-items: center; gap: 8px; width: 100%;
}
#vsa-settings-panel .vsa-lock {
    flex: none; width: 40px; height: 40px; padding: 0; margin: 0;
    border: 1px solid rgba(255,255,255,.18); border-radius: 10px;
    background: rgba(255,255,255,.06); color: #c8c8c8;
    font-size: 18px; line-height: 1; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    -webkit-tap-highlight-color: transparent; user-select: none;
}
#vsa-settings-panel .vsa-lock.is-locked {
    background: rgba(59,130,246,.22); border-color: rgba(59,130,246,.55);
    color: #93c5fd;
}
#vsa-settings-panel .vsa-range-row input[type="range"]:disabled {
    opacity: 0.45; pointer-events: none;
}
#vsa-settings-panel input[type="color"] { height: 44px; border-radius: 8px; }
#vsa-settings-panel select { padding: 10px; font-size: 16px; }
#vsa-settings-panel input[type="text"], #vsa-settings-panel input[type="password"] {
    padding: 10px 12px; font-size: 16px;
}
#vsa-settings-panel input[type="file"] { font-size: 13px; }
#vsa-settings-panel .vsa-actions { gap: 10px; margin-top: 10px; }
#vsa-settings-panel .vsa-actions button { min-height: 46px; font-size: 15px; border-radius: 10px; }
#vsa-settings-panel .vsa-ositem button { min-height: 36px; font-size: 13px; }
#vsa-settings-panel #vsa-oslist { max-height: 28vh; }
#vsa-settings-panel .vsa-hint { font-size: 12px; line-height: 1.6; }
#vsa-settings-panel .vsa-sep { margin-top: 12px; padding-top: 12px; }
#vsa-settings-panel .vsa-pill { padding: 3px 9px; font-size: 12px; }
#vsa-settings-panel .vsa-onoff { font-size: 13px; }
/* 字幕类型判断行：手机上 pill 与「重判」同一行，依据说明换到下一行，按钮留足触控高度 */
#vsa-settings-panel .vsa-subtype { gap: 8px; row-gap: 8px; }
#vsa-settings-panel .vsa-mini { min-height: 40px; padding: 8px 16px; font-size: 14px; border-radius: 10px; }
#vsa-settings-panel #vsa-subtypedetail { order: 3; flex: 1 1 100%; font-size: 12px; }
/* 顶栏分区标签：一个标签一列分区内容，横滑切换（参照剧集移动端） */
#vsa-settings-panel .vsa-hd { cursor: move; touch-action: none; padding-right: 6px; }
#vsa-settings-panel .vsa-hd-btns { display: flex; align-items: center; gap: 4px; }
#vsa-settings-panel .vsa-hd-btns .vsa-close { margin: 0 -4px 0 0; }
/* 标题栏语言切换：中 / EN / FR，当前语言高亮 */
#vsa-settings-panel .vsa-lang { display: flex; align-items: center; gap: 3px; margin-right: 4px; }
#vsa-settings-panel .vsa-lang button {
    min-width: 38px; height: 34px; padding: 0 8px; margin: 0;
    border: 1px solid rgba(255,255,255,.16); border-radius: 9px;
    background: rgba(255,255,255,.05); color: #cbd5e1;
    font-size: 13px; font-weight: 700; line-height: 1; cursor: pointer;
    -webkit-tap-highlight-color: transparent; user-select: none;
}
#vsa-settings-panel .vsa-lang button.is-active {
    background: rgba(59,130,246,.22); border-color: rgba(59,130,246,.6); color: #93c5fd;
}
#vsa-settings-panel .vsa-fold {
    width: 40px; height: 40px; padding: 0; margin: 0;
    border: 1px solid rgba(255,255,255,.16); border-radius: 10px;
    background: rgba(255,255,255,.05); color: #cbd5e1; font-size: 20px; line-height: 1;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; -webkit-tap-highlight-color: transparent; user-select: none;
}
#vsa-settings-panel .vsa-tabs {
    display: flex; gap: 6px; padding: 2px 10px 8px;
    overflow-x: auto; overflow-y: hidden; white-space: nowrap;
    border-bottom: 1px solid rgba(255,255,255,.08);
    -webkit-overflow-scrolling: touch; scrollbar-width: none;
}
#vsa-settings-panel .vsa-tabs::-webkit-scrollbar { display: none; }
#vsa-settings-panel .vsa-tab {
    flex: none; padding: 8px 13px; font-size: 14px; font-weight: 600;
    border-radius: 10px; border: 1px solid rgba(255,255,255,.14);
    background: rgba(255,255,255,.05); color: #cbd5e1; cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}
#vsa-settings-panel .vsa-tab.is-active {
    background: rgba(59,130,246,.22); border-color: rgba(59,130,246,.6); color: #93c5fd;
}
#vsa-settings-panel .vsa-pane { display: flex; flex-direction: column; gap: 10px; }
#vsa-settings-panel .vsa-pane[hidden] { display: none; }
/* 「手势」分区：左边手势名、右边说明，窄屏也可换行 */
#vsa-settings-panel .vsa-gesture-list { list-style: none; margin: 2px 0 0; padding: 0; }
#vsa-settings-panel .vsa-gesture-list li {
    display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px;
    padding: 7px 0; border-bottom: 1px dashed rgba(255,255,255,.08);
    font-size: 13px; line-height: 1.45;
}
#vsa-settings-panel .vsa-gesture-list li:last-child { border-bottom: 0; }
#vsa-settings-panel .vsa-gesture-list li b { flex: none; color: #93c5fd; font-weight: 700; }
#vsa-settings-panel .vsa-gesture-list li span { flex: 1 1 auto; min-width: 0; color: #ddd; }
#vsa-settings-panel.is-collapsed .vsa-bd,
#vsa-settings-panel.is-collapsed .vsa-tabs { display: none; }
`;
        document.head.appendChild(st);
    }
    /** 手机版面板分区：顶栏标签 + 一列一分区；头部可拖动移动面板，可收起只剩标题栏 */
    function buildPaneTabs(panelEl) {
        if (!IS_MOBILE || !panelEl || panelEl.dataset.panes === '1') return;
        const bd = panelEl.querySelector('.vsa-bd');
        const hd = panelEl.querySelector('.vsa-hd');
        if (!bd || !hd) return;
        panelEl.dataset.panes = '1';
        // 按 .vsa-sep 切分区：第一个 sep 之前是「基础」
        const groups = [[]];
        // 标签文案留中文原文，交给 applyPanelLang 按词典翻（这样切语言时才找得到原文）
        const titles = ['基础'];
        const shortNames = ['基础'];
        Array.from(bd.childNodes).forEach((node) => {
            if (node.nodeType === 1 && node.classList.contains('vsa-sep')) {
                const raw = (node.textContent || '').trim();
                titles.push(raw);
                // 短名去掉括号说明；短名不在词典里（切语言翻不到）时退回全名，保证标签也能跟着换语言
                const short = raw.replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '').trim() || raw;
                shortNames.push(ZH_TO_KEY[short] ? short : raw);
                groups.push([]);
                try { bd.removeChild(node); } catch (e) { /* ignore */ }
                return;
            }
            groups[groups.length - 1].push(node);
        });
        // 每个分区包成一列 pane（隐藏的仍留在 DOM 里，控件 id 与事件不变）
        const panes = groups.map((nodes, i) => {
            const pane = document.createElement('div');
            pane.className = 'vsa-pane';
            pane.dataset.pane = String(i);
            if (i !== 0) pane.hidden = true;
            nodes.forEach((n) => { try { pane.appendChild(n); } catch (e) { /* ignore */ } });
            bd.appendChild(pane);
            return pane;
        });
        // 顶栏标签（横滑）
        const tabs = document.createElement('div');
        tabs.className = 'vsa-tabs';
        const tabEls = shortNames.map((name, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'vsa-tab' + (i === 0 ? ' is-active' : '');
            b.dataset.tab = String(i);
            b.textContent = name;
            b.title = titles[i] || name;
            b.addEventListener('click', (e) => {
                try { e.preventDefault(); e.stopPropagation(); } catch (err) { /* ignore */ }
                panes.forEach((p, k) => { p.hidden = k !== i; });
                tabEls.forEach((t, k) => { t.classList.toggle('is-active', k === i); });
                try { panelEl.scrollTop = 0; } catch (err) { /* ignore */ }
            });
            tabs.appendChild(b);
            return b;
        });
        hd.insertAdjacentElement('afterend', tabs);
        // 收起/展开（只留标题栏）
        const fold = panelEl.querySelector('.vsa-fold');
        if (fold) {
            fold.addEventListener('click', (e) => {
                try { e.preventDefault(); e.stopPropagation(); } catch (err) { /* ignore */ }
                const collapsed = panelEl.classList.toggle('is-collapsed');
                fold.textContent = collapsed ? '⌃' : '⌄';
                fold.title = collapsed ? t('foldExpand') : t('foldCollapse');
                try { panelEl.scrollTop = 0; } catch (err) { /* ignore */ }
            });
        }
        // 头部拖动移动面板（拖的是 translate 偏移，不动抽屉原位）
        let drag = null;
        const onDown = (e) => {
            if (e.target && e.target.closest && e.target.closest('button')) return;
            const pt = e.touches ? e.touches[0] : e;
            if (!pt) return;
            if (e.cancelable) { try { e.preventDefault(); } catch (err) { /* ignore */ } }
            const rect = panelEl.getBoundingClientRect();
            drag = { x: pt.clientX, y: pt.clientY, bx: panelEl.__vsaDragX || 0, by: panelEl.__vsaDragY || 0, moved: false, base: { l: rect.left, t: rect.top, w: rect.width, h: rect.height } };
        };
        const onMove = (e) => {
            if (!drag) return;
            const pt = e.touches ? e.touches[0] : e;
            if (!pt) return;
            let dx = drag.bx + (pt.clientX - drag.x);
            let dy = drag.by + (pt.clientY - drag.y);
            if (!drag.moved && Math.abs(dx - drag.bx) + Math.abs(dy - drag.by) < 4) return;
            drag.moved = true;
            // 允许拖出屏幕减少遮挡：任何方向至少保留 48px 可见，仍能抓回来
            const minVis = 48;
            const base = drag.base || { l: 0, t: 0, w: panelEl.offsetWidth, h: panelEl.offsetHeight };
            const r0l = base.l - drag.bx;
            const r0t = base.t - drag.by;
            const minDX = minVis - (r0l + (base.w || panelEl.offsetWidth));
            const maxDX = window.innerWidth - minVis - r0l;
            const minDY = minVis - (r0t + (base.h || panelEl.offsetHeight));
            const maxDY = window.innerHeight - minVis - r0t;
            dx = Math.max(minDX, Math.min(maxDX, dx));
            dy = Math.max(minDY, Math.min(maxDY, dy));
            panelEl.__vsaDragX = dx;
            panelEl.__vsaDragY = dy;
            panelEl.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
            if (e.cancelable) { try { e.preventDefault(); } catch (err) { /* ignore */ } }
        };
        const onUp = () => { drag = null; };
        // v12.6.0.2：move/up 挂到 document —— 手指滑出标题栏也不会中断（原来只挂 hd 上，移出就停，表现是「只能挪一点」）
        hd.addEventListener('pointerdown', onDown, { passive: false });
        document.addEventListener('pointermove', onMove, { passive: false });
        document.addEventListener('pointerup', onUp, true);
        document.addEventListener('pointercancel', onUp, true);
    }

    /** 面板贴在悬浮按钮下方展开（按钮被拖走后面板也跟着走）；下方放不下时自动翻到按钮上方 */
    function positionPanelToFab() {
        if (IS_MOBILE) return; // 手机版固定在底部抽屉，不跟随悬浮按钮
        if (!panelEl || !panelEl.isConnected) return;
        if (!fabEl || !fabEl.isConnected) return;
        const r = fabEl.getBoundingClientRect();
        if (!r.width) return;
        const vh = window.innerHeight || 900;
        const ph = panelEl.offsetHeight || 0;
        const below = Math.round(r.bottom + 8);
        panelEl.style.right = Math.round(Math.max(8, window.innerWidth - r.right)) + 'px';
        panelEl.style.top = (ph && below + ph > vh - 8)
            ? Math.round(Math.max(8, r.top - ph - 8)) + 'px'
            : below + 'px';
    }

    /** 面板已在屏幕上：每次展开都按当前标题刷新剧名，避免换剧后仍显示上一部（panel 是单例复用，不会重建） */
    function refreshPanelKeyword() {
        if (!panelEl || !panelEl.isConnected) return;
        const input = panelEl.querySelector('#vsa-subquery');
        if (!input) return;
        const det = detectEpisodeQuery();
        if (!det.name) return;
        if (input.value.trim() !== det.name) {
            input.value = det.name;
            config.subQuery = det.name;
            saveConfig();
        }
        const qstat = panelEl.querySelector('#vsa-querystat');
        if (qstat) qstat.textContent = det.ep ? t('qstatEp', { n: det.ep }) : '';
    }

    /** YouTube 等站启用 Trusted Types 时直接赋 innerHTML 会抛错，导致「打开面板失败」 */
    function vsaSetHTML(el, html) {
        if (!el) return false;
        try {
            el.innerHTML = html;
            return true;
        } catch (e1) { /* Trusted Types / CSP */ }
        try {
            if (window.trustedTypes && typeof trustedTypes.createPolicy === 'function') {
                const name = 'vsa_' + Math.random().toString(36).slice(2, 8);
                const policy = trustedTypes.createPolicy(name, {
                    createHTML: (s) => s,
                });
                el.innerHTML = policy.createHTML(html);
                return true;
            }
        } catch (e2) { /* policy name clash or blocked */ }
        try {
            const doc = new DOMParser().parseFromString('<div id="vsa-parse-root">' + html + '</div>', 'text/html');
            const root = doc.getElementById('vsa-parse-root') || doc.body;
            while (el.firstChild) el.removeChild(el.firstChild);
            const nodes = root ? Array.from(root.childNodes) : [];
            for (let i = 0; i < nodes.length; i++) {
                el.appendChild(document.importNode(nodes[i], true));
            }
            return el.childNodes.length > 0;
        } catch (e3) {
            try { console.error('[vsa] vsaSetHTML', e3); } catch (e4) {}
            return false;
        }
    }

    function isPanelOpen() {
        if (!panelEl || !panelEl.isConnected) return false;
        if (panelEl.style.display === 'none') return false;
        try {
            const cs = getComputedStyle(panelEl);
            if (cs.display === 'none' || cs.visibility === 'hidden') return false;
        } catch (e) { /* ignore */ }
        return true;
    }

    function closePanel() {
        if (!panelEl) return;
        try { panelEl.style.display = 'none'; } catch (e) { /* ignore */ }
        if (typeof IS_MOBILE !== 'undefined' && IS_MOBILE && fabEl && config.fabVisible) {
            try { fabEl.style.display = 'flex'; } catch (e) { /* ignore */ }
        }
    }

    /** force=true：菜单/快捷键强制打开（不 toggle）；默认点击悬浮钮仍可 toggle */
    function openPanel(force) {
        // 帧内不创建设置面板：面板只挂顶层，避免嵌套帧里多出一套关不掉的副本
        if (IN_FRAME) return;
        try {
            // 隐藏悬浮按钮是用户显式选择，菜单/快捷键打开面板时不要强制写回并保存
            // （否则「隐藏悬浮按钮」只能当前页生效，一开菜单或刷新就失效）
            try { ensureFab(); } catch (e) { /* ignore */ }

            // 已被站点摘掉的旧节点：丢掉引用，走新建
            if (panelEl && !panelEl.isConnected) panelEl = null;
            if (panelEl && panelEl.isConnected) {
                if (!force && isPanelOpen()) { closePanel(); return; }
                panelEl.style.display = 'block';
                panelEl.style.visibility = 'visible';
                panelEl.style.opacity = '1';
                try { mountUiChrome(); } catch (e) { /* ignore */ }
                // 挂到当前顶层（全屏时尤其重要）
                try {
                    const host = getUiHost();
                    if (panelEl.parentElement !== host) host.appendChild(panelEl);
                } catch (e) { /* ignore */ }
                refreshPanelKeyword();
                positionPanelToFab();
                if (typeof IS_MOBILE !== 'undefined' && IS_MOBILE) {
                    panelEl.scrollTop = 0;
                    panelEl.style.transform = '';
                    panelEl.__vsaDragX = 0;
                    panelEl.__vsaDragY = 0;
                    if (fabEl) fabEl.style.display = 'none';
                }
                maybeAutoSearch();
                try { refreshPanelSubType(); detectSubType(); } catch (e) { /* ignore */ }
                return;
            }
            panelEl = document.createElement('div');
            panelEl.id = PANEL_ID;
            panelEl.style.display = 'block';
        } catch (err) {
            try { toast('打开面板失败：' + (err && err.message ? err.message : err)); } catch (e2) {}
            try { console.error('[vsa] openPanel', err); } catch (e3) {}
            return;
        }
        // 下面继续原有的建面板逻辑（innerHTML …）
        try {
        const panelHTML = `
            <div class="vsa-hd">
                <span class="vsa-hd-title">字幕调节${vsaBackupVersion() ? ` <span class="vsa-ver" style="margin-left:6px;font-size:11px;font-weight:normal;opacity:.55;">v${vsaBackupVersion()}</span>` : ''}</span>
                <div class="vsa-hd-btns">
                    <div class="vsa-lang" role="group" aria-label="界面语言"></div>
                    <button type="button" class="vsa-fold" title="收起/展开" aria-label="收起或展开">⌄</button>
                    <button type="button" class="vsa-close" title="关闭">×</button>
                </div>
            </div>
            <div class="vsa-bd">
                <label class="vsa-row${config.enabled ? '' : ' is-off'}" id="vsa-status"><input type="checkbox" id="vsa-enabled"> 启用样式覆盖<span id="vsa-onoff" class="vsa-onoff">${config.enabled ? '（开）' : '（关）'}</span><span class="vsa-pill vsa-status-text">${statusText()}</span></label>
                <div class="vsa-row vsa-subtype">
                    <span class="vsa-pill vsa-subtype-pill is-none">待判断</span>
                    <span id="vsa-subtypedetail">${subType.detail || ''}</span>
                    <button type="button" class="vsa-mini" id="vsa-subtypedetect">重判</button>
                </div>
                <label><input type="checkbox" id="vsa-fullscreenOnly"> 仅全屏时启用</label>
                <label><input type="checkbox" id="vsa-cropbars"> 去四周黑边·裁切铺满（上下/左右黑边均生效，外圈空隙一并压掉）</label>
                <label><input type="checkbox" id="vsa-fabhidden"> 隐藏页面设置悬浮按钮</label>
                <label><input type="checkbox" id="vsa-fablocked"> 锁定悬浮按钮位置（锁定后不可拖动）</label>
                <label><input type="checkbox" id="vsa-substatehidden"> 隐藏外挂状态角标（仅全屏时本会显示）</label>
                <label><input type="checkbox" id="vsa-substatelocked"> 锁定外挂状态角标位置（仅全屏显示，可拖动）</label>
                <label><input type="checkbox" id="vsa-persit"> 当前站点单独配置（<span id="vsa-sitekey"></span>）</label>
                <label class="vsa-hint" style="opacity:.75">勾选后，本站在面板里改的外观只记在本站；未单独配置的站点仍用全局设置。</label>

                <details class="vsa-wlsec" id="vsa-wlsec" style="margin:8px 0 8px;border:1px solid rgba(255,255,255,.12);border-radius:9px;background:rgba(255,255,255,.03)">
                    <summary style="padding:8px 10px;cursor:pointer;font-size:13px;font-weight:600;list-style:none;display:flex;align-items:center;gap:6px">
                        <span id="vsa-wlsec-title">视频站白名单</span>
                        <span id="vsa-wl-count" style="font-weight:400;font-size:11.5px;opacity:.6"></span>
                        <span style="margin-left:auto;opacity:.5;font-size:11px">展开 / 收起</span>
                    </summary>
                    <div style="padding:0 10px 10px">
                    <div class="vsa-hint" style="opacity:.8" id="vsa-host-builtin-head">内置白名单（脚本自带·只读）</div>
                    <div id="vsa-host-builtin"></div>
                    <div class="vsa-hint" style="opacity:.8;margin-top:8px" id="vsa-host-custom-head">自定义白名单</div>
                    <label class="vsa-hint" style="opacity:.7">黑名单站点（新闻/社交/电商等）默认不跑；加到这里的域名会被强制启用，子域自动包含。</label>
                    <input type="text" id="vsa-host-input" placeholder="example.com（可粘贴多行/逗号分隔）">
                    <div class="vsa-actions">
                        <button type="button" id="vsa-host-add">添加域名</button>
                        <button type="button" id="vsa-host-addcur">加入当前站点</button>
                    </div>
                    <div class="vsa-actions">
                        <button type="button" id="vsa-host-export">导出名单</button>
                        <button type="button" id="vsa-host-import">导入名单</button>
                    </div>
                    <input type="file" id="vsa-host-file" accept=".txt,.json,text/plain,application/json" style="display:none">
                    <div id="vsa-host-list"></div>
                    </div>
                </details>

                <div class="vsa-sep">字幕样式（字号 / 位置 / 颜色 / 背景）</div>

                <label>字号 <span id="vsa-fontSize-val">${config.fontSize}</span>px</label>
                <div class="vsa-range-row">
                    <input type="range" id="vsa-fontSize" min="12" max="100" step="1" value="${config.fontSize}">
                    <button type="button" class="vsa-lock" data-lock="fontSize" title="锁定滑块防误触" aria-label="锁定字号">🔓</button>
                </div>
                <label>非全屏字号 <span id="vsa-fontSizeWindow-val">${config.fontSizeWindow || 0}</span>px（0 = 跟随上面的字号）</label>
                <div class="vsa-range-row">
                    <input type="range" id="vsa-fontSizeWindow" min="0" max="100" step="1" value="${config.fontSizeWindow || 0}">
                    <button type="button" class="vsa-lock" data-lock="fontSizeWindow" title="锁定滑块防误触" aria-label="锁定非全屏字号">🔓</button>
                </div>
                <label><input type="checkbox" id="vsa-adaptive"> 字号随视口自适应（小屏自动缩小，关闭后固定为上面的字号）</label>

                <label>距底部 <span id="vsa-bottom-val">${config.bottom}</span>%</label>
                <div class="vsa-range-row">
                    <input type="range" id="vsa-bottom" min="0" max="35" step="1" value="${config.bottom}">
                    <button type="button" class="vsa-lock" data-lock="bottom" title="锁定滑块防误触" aria-label="锁定距底部">🔓</button>
                </div>
                <label>位置微调 <span id="vsa-bottomOffset-val">${config.bottomOffset}</span>px（正值下移，最多 150px；负值上移，最多 30px）</label>
                <div class="vsa-range-row">
                    <input type="range" id="vsa-bottomOffset" min="-30" max="150" step="1" value="${config.bottomOffset}">
                    <button type="button" class="vsa-lock" data-lock="bottomOffset" title="锁定滑块防误触" aria-label="锁定位置微调">🔓</button>
                </div>
                <label><input type="checkbox" id="vsa-letterbox"> 字幕优先放进底部黑条</label>
                <label><input type="checkbox" id="vsa-cnonly"> 只保留中文字幕（同一画面多语言叠字时，藏掉英文 / 日文 / 韩文行）</label>
                <label class="vsa-hint" style="opacity:.75">双语字幕（中文 + 英文两行）、播放器同时开了多条字幕轨时生效：只留含汉字的那一行；整段没有汉字就原样显示，不会把字幕弄没。</label>
                <label><input type="checkbox" id="vsa-iqbelowbar"> <span id="vsa-belowbar-label">字幕移到进度条下方（独立覆盖层）</span></label>

                <label>透明度 <span id="vsa-opacity-val">${config.opacity}</span></label>
                <div class="vsa-range-row">
                    <input type="range" id="vsa-opacity" min="0.3" max="1" step="0.05" value="${config.opacity}">
                    <button type="button" class="vsa-lock" data-lock="opacity" title="锁定滑块防误触" aria-label="锁定透明度">🔓</button>
                </div>

                <label>文字颜色</label>
                <input type="color" id="vsa-color" value="${config.color}">

                <label>描边颜色</label>
                <input type="color" id="vsa-strokeColor" value="${config.strokeColor}">

                <label>描边粗细 <span id="vsa-strokeWidth-val">${config.strokeWidth}</span></label>
                <div class="vsa-range-row">
                    <input type="range" id="vsa-strokeWidth" min="0" max="4" step="0.5" value="${config.strokeWidth}">
                    <button type="button" class="vsa-lock" data-lock="strokeWidth" title="锁定滑块防误触" aria-label="锁定描边粗细">🔓</button>
                </div>

                <label>背景色</label>
                <input type="color" id="vsa-bgColor" value="${config.bgColor}">

                <label>背景透明度 <span id="vsa-bgOpacity-val">${config.bgOpacity}</span></label>
                <div class="vsa-range-row">
                    <input type="range" id="vsa-bgOpacity" min="0" max="0.9" step="0.05" value="${config.bgOpacity}">
                    <button type="button" class="vsa-lock" data-lock="bgOpacity" title="锁定滑块防误触" aria-label="锁定背景透明度">🔓</button>
                </div>

                <label>最大宽度 <span id="vsa-maxWidth-val">${config.maxWidth}</span>%</label>
                <div class="vsa-range-row">
                    <input type="range" id="vsa-maxWidth" min="40" max="100" step="2" value="${config.maxWidth}">
                    <button type="button" class="vsa-lock" data-lock="maxWidth" title="锁定滑块防误触" aria-label="锁定最大宽度">🔓</button>
                </div>

                <label>字重</label>
                <select id="vsa-fontWeight">
                    <option value="400">常规</option>
                    <option value="600">中等</option>
                    <option value="700">粗体</option>
                    <option value="900">特粗</option>
                </select>

                <div class="vsa-sep">在线字幕</div>
                <label>关键词 <span id="vsa-querystat"></span></label>
                <input type="text" id="vsa-subquery" placeholder="剧名，可自行修改">
                <select id="vsa-subsite">
                    <option value="zimuku">字幕库</option>
                    <option value="subhd">SubHD</option>
                    <option value="a4k">A4k字幕网</option>
                    <option value="assrt">伪射手网</option>
                    <option value="subtitlecat">SubtitleCat</option>
                    <option value="opensubtitles">OpenSubtitles</option>
                    <option value="osorg">OpenSubtitles 中文</option>
                </select>
                <label><input type="checkbox" id="vsa-autosearch"> 打开面板时自动搜索（每部剧一次）</label>
                <div class="vsa-actions">
                    <button type="button" id="vsa-subopen">打开字幕站搜索</button>
                </div>
                <label>字幕直链</label>
                <input type="text" id="vsa-suburl" placeholder="粘贴 .srt / .ass / .zip 地址">
                <div class="vsa-actions">
                    <button type="button" id="vsa-subfetch">获取直链字幕</button>
                </div>

                <div class="vsa-sep">OpenSubtitles API</div>
                <label>API Key <span id="vsa-osstat"></span></label>
                <input type="password" id="vsa-oskey" autocomplete="off" spellcheck="false" placeholder="粘贴 API Key，只存本机">
                <div class="vsa-actions">
                    <button type="button" id="vsa-ossearch">搜索字幕列表</button>
                </div>
                <div id="vsa-oslist"></div>

                <div class="vsa-sep">镜像字幕 → 本地字幕</div>
                <label><input type="checkbox" id="vsa-exportmirror"> 把镜像字幕整理导出为本地字幕（.srt）</label>
                <label class="vsa-hint" style="opacity:.75">勾选后边播边记录当前这句镜像字幕（同一句连续显示只算一条，闪断 1.6 秒内续接）；换视频会重新开始。播完点「导出 .srt」得到标准字幕文件，可再挂回本脚本或播放器。</label>
                <label>已记录 <span id="vsa-mirrorstat">0 句</span></label>
                <div class="vsa-actions">
                    <button type="button" id="vsa-mirrorsave">导出 .srt</button>
                    <button type="button" id="vsa-mirrorclear">清空记录</button>
                </div>

                <div class="vsa-sep">本地外挂字幕</div>
                <label>字幕文件 <span id="vsa-substat">未加载</span></label>
                <input type="file" id="vsa-subfile" accept=".srt,.vtt,.ass,.ssa,.txt">
                <div class="vsa-actions">
                    <button type="button" id="vsa-subclear">清除本地字幕</button>
                </div>

                <div class="vsa-actions">
                    <button type="button" id="vsa-reset">恢复默认</button>
                    <button type="button" id="vsa-save">保存</button>
                </div>
                <div class="vsa-actions">
                    <button type="button" id="vsa-backup">备份配置</button>
                    <button type="button" id="vsa-restore">恢复配置</button>
                </div>
                <input type="file" id="vsa-backup-input" accept=".json" style="display:none">
                <div class="vsa-subhead" style="margin-top:10px">云存储（WebDAV 直传）</div>
                <p class="vsa-hint">填一个支持读取和写入的地址，例如坚果云 WebDAV 的文件链接；口令只存本机，不会写进备份文件。</p>
                <input type="text" id="vsa-sync-url" placeholder="https://dav.jianguoyun.com/dav/backup/subtitle.json" spellcheck="false">
                <div class="vsa-actions">
                    <input type="text" id="vsa-sync-user" placeholder="用户名" spellcheck="false">
                    <input type="password" id="vsa-sync-pass" placeholder="口令">
                </div>
                <div class="vsa-actions">
                    <button type="button" id="vsa-cloud-up">上传到云</button>
                    <button type="button" id="vsa-cloud-down">从云恢复</button>
                    <button type="button" id="vsa-cloud-diag">诊断</button>
                </div>
                <p class="vsa-hint" id="vsa-cloud-status" style="min-height:1.2em"></p>
                <p class="vsa-hint">${IS_MOBILE ? '手机操作：点悬浮按钮打开面板，拖动按钮可换位置。' : '快捷键：' + config.hotkeyPanel + ' 面板 · ' + config.hotkeyToggle + ' 开关样式'}<br>
                已适配：B站 / YouTube / 爱奇艺 / 优酷 / 腾讯 / 芒果 / 西瓜 / Tubi / OnDemandChina / 酷播及 DPlayer·Video.js 等。<br>硬字幕是烧进画面的文字，CSS 调不到；面板顶部会标出当前是硬字幕还是软字幕。</p>

                <div class="vsa-sep">手势</div>
                <ul class="vsa-gesture-list">
                    <li><b>点悬浮按钮</b><span>打开 / 关闭面板</span></li>
                    <li><b>拖标题栏</b><span>移动面板（任意方向，至少留 48px 在屏幕内）</span></li>
                    <li><b>点 ⌄ / ⌃</b><span>收起 / 展开面板（只留标题栏）</span></li>
                    <li><b>横滑顶栏标签</b><span>切换分区（标签栏本身可左右滑）</span></li>
                    <li><b>拖悬浮按钮</b><span>换位置（面板里锁定后不可拖）</span></li>
                    <li><b>拖状态角标</b><span>换位置（仅全屏显示，锁定后不可拖）</span></li>
                    <li><b>点 🔓 / 🔒</b><span>锁定 / 解锁滑块，防止误触</span></li>
                    <li><b>面板内上下滑</b><span>滚动当前分区的设置项</span></li>
                </ul>
            </div>
        `;
        if (!vsaSetHTML(panelEl, panelHTML)) {
            throw new Error('写入面板 DOM 失败（站点可能限制了 innerHTML）');
        }
        document.documentElement.appendChild(panelEl);
        try { mountUiChrome(); } catch (e) {}
        try { buildPaneTabs(panelEl); } catch (e) { try { console.warn('[vsa] 分区标签', e); } catch (e2) {} }
        // 语言切换按钮 + 面板自有文案落地：模板里保留中文原文，这里按词典翻成当前语言（不重建 DOM）
        try {
            const langBox = panelEl.querySelector('.vsa-lang');
            if (langBox) {
                langBox.textContent = '';
                LANGS.forEach((code) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'vsa-lang-btn' + (code === uiLang ? ' is-active on' : '');
                    b.setAttribute('data-lang', code);
                    b.setAttribute('aria-pressed', code === uiLang ? 'true' : 'false');
                    b.title = t('langTitle');
                    b.textContent = LANG_TAGS[code];
                    b.onclick = (e) => {
                        try { e.preventDefault(); e.stopPropagation(); } catch (err) { /* ignore */ }
                        setLang(code);
                    };
                    langBox.appendChild(b);
                });
            }
            const foldBtn = panelEl.querySelector('.vsa-fold');
            if (foldBtn && !panelEl.classList.contains('is-collapsed')) foldBtn.title = t('foldTitle');
            applyPanelLang(panelEl);
        } catch (e) { try { console.warn('[vsa] 面板语言', e); } catch (e2) {} }
        try { panelEl.style.transform = ''; panelEl.__vsaDragX = 0; panelEl.__vsaDragY = 0; } catch (e) {}

        // 面板样式只建一次：原来每次「恢复默认」都重新 append，重复点几次会堆出一串 <style>
        let st = (panelStyleEl && panelStyleEl.isConnected) ? panelStyleEl : document.getElementById('vsa-panel-style');
        if (!st) {
        st = document.createElement('style');
        st.id = 'vsa-panel-style';
        st.textContent = `
#${PANEL_ID} {
    /* 贴右上角：与悬浮入口同侧，按钮下沿约 86px，面板从 92px 处向下展开 */
    position: fixed; z-index: 2147483646; right: 16px; top: 92px;
    width: min(320px, calc(100vw - 24px));
    max-height: min(78vh, calc(100vh - 108px)); overflow: auto;
    background: rgba(22,22,24,0.96); color: #f2f2f2;
    border: 1px solid rgba(255,255,255,0.12); border-radius: 12px;
    box-shadow: 0 12px 40px rgba(0,0,0,0.45);
    font: 13px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif;
    pointer-events: auto !important;
    isolation: isolate;
}
#${PANEL_ID} .vsa-hd {
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 12px; border-bottom: 1px solid rgba(255,255,255,0.08);
    font-weight: 700; position: sticky; top: 0; background: inherit;
}
#${PANEL_ID} .vsa-close {
    border: 0; background: transparent; color: #aaa; font-size: 20px; cursor: pointer; line-height: 1;
}
#${PANEL_ID} .vsa-lang { display: flex; align-items: center; gap: 2px; margin-right: 4px; }
#${PANEL_ID} .vsa-lang button {
    min-width: 30px; height: 26px; padding: 0 6px; margin: 0;
    border: 1px solid rgba(255,255,255,.15); border-radius: 6px;
    background: rgba(255,255,255,.06); color: #cbd5e1;
    font-size: 11px; font-weight: 700; line-height: 1; cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}
#${PANEL_ID} .vsa-lang button.is-active {
    background: rgba(59,130,246,.22); border-color: rgba(59,130,246,.6); color: #93c5fd;
}

#${PANEL_ID} .vsa-bd { padding: 10px 12px 14px; display: flex; flex-direction: column; gap: 6px; }
/* 状态显示并入「启用样式覆盖」这一设置行，作为行内 pill，不再单独占一条 */
#${PANEL_ID} .vsa-row { justify-content: flex-start; }
#${PANEL_ID} .vsa-row.is-off { color: #9aa8bb; }
#${PANEL_ID} .vsa-onoff { font-weight: 800; font-size: 12px; color: #4ade80; letter-spacing: 0; }
#${PANEL_ID} .is-off .vsa-onoff { color: #f08a8a; }
#${PANEL_ID} .vsa-pill {
    margin-left: auto; display: inline-flex; align-items: center; gap: 5px;
    padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700;
    background: rgba(34,197,94,.16); color: #4ade80;
    border: 1px solid rgba(34,197,94,.4); white-space: nowrap;
}
#${PANEL_ID} .vsa-pill::before {
    content: ''; width: 6px; height: 6px; border-radius: 50%;
    background: currentColor; box-shadow: 0 0 6px currentColor;
}
#${PANEL_ID} .is-off .vsa-pill {
    background: rgba(148,163,184,.16); color: #9aa8bb;
    border-color: rgba(148,163,184,.4);
}
#${PANEL_ID} .is-off .vsa-pill::before { box-shadow: none; }
/* 字幕类型判断行：pill + 依据 + 重判按钮，窄面板里允许换行 */
#${PANEL_ID} .vsa-subtype { flex-wrap: wrap; row-gap: 4px; }
#${PANEL_ID} .vsa-subtype .vsa-pill { margin-left: 0; flex: none; }
#${PANEL_ID} .vsa-pill.is-soft { background: rgba(34,197,94,.16); color: #4ade80; border-color: rgba(34,197,94,.4); }
#${PANEL_ID} .vsa-pill.is-hard { background: rgba(251,191,36,.16); color: #fbbf24; border-color: rgba(251,191,36,.42); }
#${PANEL_ID} .vsa-pill.is-none { background: rgba(148,163,184,.16); color: #9aa8bb; border-color: rgba(148,163,184,.4); }
#${PANEL_ID} #vsa-subtypedetail { flex: 1 1 58%; min-width: 0; font-size: 11px; line-height: 1.35; color: #9aa8bb; }
#${PANEL_ID} .vsa-mini {
    flex: none; margin-left: auto; padding: 3px 8px; border-radius: 6px; border: 0;
    background: #333; color: #eee; font-size: 11px; font-weight: 600; cursor: pointer;
}
#${PANEL_ID} .vsa-mini:hover { background: #3f3f46; }
#${PANEL_ID} .vsa-host-row {
    display: flex; align-items: center; gap: 8px; padding: 5px 0;
    border-bottom: 1px dashed rgba(255,255,255,.08); font-size: 12px; color: #ddd;
}
#${PANEL_ID} .vsa-host-row > span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#${PANEL_ID} label { display: flex; align-items: center; gap: 6px; color: #ddd; cursor: pointer; }
/* 勾选框：国际站（iq.com / wetv.vip 等）常把原生 checkbox 做成 appearance:none 或透明，自绘方框+勾 */
#${PANEL_ID} input[type="checkbox"] {
    -webkit-appearance: none !important;
    appearance: none !important;
    width: 16px !important; height: 16px !important; min-width: 16px !important; min-height: 16px !important;
    margin: 0 4px 0 0 !important; padding: 0 !important;
    flex: none !important; opacity: 1 !important; visibility: visible !important; display: inline-block !important;
    position: static !important; left: auto !important; top: auto !important; right: auto !important; bottom: auto !important;
    transform: none !important; clip: auto !important; clip-path: none !important;
    background: #1a1a1e !important; border: 1.5px solid #8b8b95 !important; border-radius: 3px !important;
    cursor: pointer !important; pointer-events: auto !important;
    filter: none !important; box-shadow: none !important;
    background-image: none !important; background-size: auto !important;
    vertical-align: middle !important; box-sizing: border-box !important;
}
#${PANEL_ID} input[type="checkbox"]:checked {
    background-color: #3b82f6 !important; border-color: #3b82f6 !important;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' d='M3.5 8.5l3 3 6-6'/%3E%3C/svg%3E") !important;
    background-size: 12px 12px !important; background-position: center !important; background-repeat: no-repeat !important;
}
#${PANEL_ID} input[type="checkbox"]:focus {
    outline: 2px solid rgba(59,130,246,.45) !important; outline-offset: 1px !important;
}
#${PANEL_ID} input[type="range"] { width: 100%; }
#${PANEL_ID} .vsa-range-row { display: flex; align-items: center; gap: 6px; width: 100%; }
#${PANEL_ID} .vsa-range-row input[type="range"] { flex: 1; min-width: 0; width: auto; }
#${PANEL_ID} .vsa-lock {
    flex: none; width: 32px; height: 32px; padding: 0; border-radius: 8px;
    border: 1px solid rgba(255,255,255,.15); background: rgba(255,255,255,.06);
    color: #bbb; font-size: 15px; cursor: pointer; line-height: 1;
    display: flex; align-items: center; justify-content: center;
}
#${PANEL_ID} .vsa-lock.is-locked {
    background: rgba(59,130,246,.2); border-color: rgba(59,130,246,.5); color: #93c5fd;
}
#${PANEL_ID} .vsa-range-row input[type="range"]:disabled { opacity: 0.45; pointer-events: none; }
#${PANEL_ID} input[type="color"] { width: 100%; height: 32px; border: 0; background: transparent; }
#${PANEL_ID} select { width: 100%; padding: 6px; border-radius: 6px; border: 1px solid #444; background: #111; color: #eee; }
#${PANEL_ID} .vsa-actions { display: flex; gap: 8px; margin-top: 8px; }
#${PANEL_ID} .vsa-actions button {
    flex: 1; padding: 8px; border-radius: 8px; border: 0; cursor: pointer; font-weight: 600;
}
#${PANEL_ID} #vsa-save { background: #3b82f6; color: #fff; }
#${PANEL_ID} #vsa-reset { background: #333; color: #eee; }
#${PANEL_ID} .vsa-hint { margin: 8px 0 0; color: #888; font-size: 11px; }
#${PANEL_ID} .vsa-sep {
    margin: 10px 0 0; padding-top: 10px; border-top: 1px solid rgba(255,255,255,.08);
    font-size: 11px; font-weight: 700; letter-spacing: .04em; color: #8d8d8d;
}
#${PANEL_ID} #vsa-substat {
    margin-left: auto; font-size: 11px; color: #8d8d8d; max-width: 62%;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
#${PANEL_ID} input[type="file"] { width: 100%; font-size: 11px; color: #bbb; cursor: pointer; }
#${PANEL_ID} input[type="file"]::file-selector-button {
    margin-right: 8px; padding: 5px 10px; border-radius: 6px; border: 1px solid #444;
    background: #222; color: #eee; font-size: 11px; cursor: pointer;
}
#${PANEL_ID} #vsa-subclear { background: #333; color: #eee; }
#${PANEL_ID} .vsa-actions button { background: #333; color: #eee; }
#${PANEL_ID} input[type="text"], #${PANEL_ID} input[type="password"] {
    width: 100%; padding: 6px 8px; border-radius: 6px; border: 1px solid #444;
    background: #111; color: #eee; font-size: 12px;
}
/* 云存储那一行里的两个输入框平分宽度，长地址不把面板撑开 */
#${PANEL_ID} .vsa-actions > input[type="text"], #${PANEL_ID} .vsa-actions > input[type="password"] {
    flex: 1 1 0; min-width: 0; width: auto;
}
#${PANEL_ID} #vsa-querystat { margin-left: auto; font-size: 11px; color: #8d8d8d; }
#${PANEL_ID} #vsa-oslist {
    display: none; max-height: 220px; overflow: auto; padding: 4px;
    border-radius: 8px; background: rgba(255,255,255,.04);
}
#${PANEL_ID} .vsa-ositem { padding: 6px 4px; border-bottom: 1px solid rgba(255,255,255,.06); }
#${PANEL_ID} .vsa-ositem:last-child { border-bottom: 0; }
#${PANEL_ID} .vsa-osline { display: flex; align-items: center; gap: 6px; }
#${PANEL_ID} .vsa-osname {
    flex: 1; font-size: 11px; color: #e8e8e8;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
#${PANEL_ID} .vsa-ositem button {
    flex: none; padding: 3px 8px; font-size: 11px; border-radius: 6px;
    border: 0; background: #3b82f6; color: #fff; cursor: pointer;
}
#${PANEL_ID} .vsa-osmeta { display: block; margin-top: 2px; font-size: 10px; color: #8d8d8d; }
`;
        document.head.appendChild(st);
        panelStyleEl = st;
        }

        ensureMobilePanelStyle(); // 必须晚于基础样式插入，否则同优先级会被基础规则盖回去
        positionPanelToFab();
        if (IS_MOBILE && fabEl) fabEl.style.display = 'none'; // 抽屉展开时收起悬浮按钮，避免压住设置项

        const bindClose = (el) => {
            if (!el) return;
            const go = (e) => {
                try { e.preventDefault(); e.stopPropagation(); } catch (err) { /* ignore */ }
                closePanel();
            };
            el.addEventListener('click', go, true);
            el.addEventListener('pointerdown', go, true);
        };
        bindClose(panelEl.querySelector('.vsa-close'));
        // YouTube 等站会在 document 上抢 click：面板内事件不外泄，避免点选项时面板被误关或焦点被扯走。
        // 必须挂在冒泡阶段：捕获阶段 stopPropagation 会让事件根本到不了按钮/滑块本身，
        // 表现为「点保存没反应、进度条拖不动」（2.0.8 修复）
        ['touchstart', 'pointerdown', 'mousedown', 'click'].forEach((type) => {
            panelEl.addEventListener(type, (e) => { try { e.stopPropagation(); } catch (err) {} }, false);
        });
        const enEl = panelEl.querySelector('#vsa-enabled');
        if (enEl) enEl.checked = !!config.enabled;
        const fwEl = panelEl.querySelector('#vsa-fontWeight');
        if (fwEl) fwEl.value = String(config.fontWeight || 600);
        refreshPanelStatus();
        refreshPanelSubType();

        // 字幕类型：手动重判 / 角标开关
        const stDetect = panelEl.querySelector('#vsa-subtypedetect');
        if (stDetect) stDetect.onclick = () => { detectSubType(); };

        // 本地外挂字幕：选文件 → 解码（UTF-8/GBK）→ 解析 → 叠加到当前视频
        // 在线字幕：自动识别剧名 → 打开字幕站搜索 / 直链拉取
        const subQuery = panelEl.querySelector('#vsa-subquery');
        const subSite = panelEl.querySelector('#vsa-subsite');
        if (subQuery && subSite) {
            const det = detectEpisodeQuery();
            // 先用当前页面标题识别出的剧名；识别不到才回退到上次保存的关键词
            // （原来 config 优先，换剧后还是上一部剧的名字，自动识别等于只用了一次）
            subQuery.value = det.name || config.subQuery || '';
            subSite.value = SUB_SITES[config.searchSite] ? config.searchSite : 'zimuku';
            const qstat = panelEl.querySelector('#vsa-querystat');
            if (qstat && det.ep) qstat.textContent = t('qstatEp', { n: det.ep });
            subQuery.onchange = () => { config.subQuery = subQuery.value.trim(); saveConfig(); };
            subSite.onchange = () => { config.searchSite = subSite.value; saveConfig(); };
            const autoSearchBox = panelEl.querySelector('#vsa-autosearch');
            if (autoSearchBox) {
                autoSearchBox.checked = !!config.autoSearch;
                autoSearchBox.onchange = () => { config.autoSearch = autoSearchBox.checked; saveConfig(); };
            }
            const subOpen = panelEl.querySelector('#vsa-subopen');
            if (subOpen) {
                subOpen.onclick = () => {
                    const q = (subQuery.value || '').trim();
                    if (!q) { toast('先填剧名'); return; }
                    const site = SUB_SITES[subSite.value] || SUB_SITES.zimuku;
                    window.open(site.url(q), '_blank', 'noopener');
                };
            }
            const subFetch = panelEl.querySelector('#vsa-subfetch');
            if (subFetch) {
                subFetch.onclick = () => {
                    const u = (panelEl.querySelector('#vsa-suburl').value || '').trim();
                    if (!/^https?:\/\//i.test(u)) { toast('请填 http(s) 直链'); return; }
                    fetchSubtitleFromUrl(u);
                };
            }
        }

        // OpenSubtitles：Key 只存本机，搜索 → 列表 → 点选下载
        const osKey = panelEl.querySelector('#vsa-oskey');
        if (osKey) {
            osKey.value = String(config.osApiKey || '');
            const osStat = () => {
                const s = panelEl.querySelector('#vsa-osstat');
                if (s) s.textContent = t(config.osApiKey ? 'osSaved' : 'osEmpty');
            };
            osStat();
            osKey.onchange = () => {
                config.osApiKey = osKey.value.trim();
                saveConfig();
                osStat();
            };
        }
        const osSearchBtn = panelEl.querySelector('#vsa-ossearch');
        if (osSearchBtn) {
            osSearchBtn.onclick = () => {
                const q = (panelEl.querySelector('#vsa-subquery').value || '').trim();
                if (!q) { toast('先填剧名'); return; }
                osSearch(panelEl, q);
            };
        }

        const subFile = panelEl.querySelector('#vsa-subfile');
        if (subFile) {
            subFile.onchange = (e) => {
                const f = e.target.files && e.target.files[0];
                if (!f) return;
                const reader = new FileReader();
                reader.onload = () => {
                    try {
                        const cues = parseSubtitle(decodeSubtitleBuffer(reader.result));
                        if (!cues.length) { toast('没解析到字幕条目'); return; }
                        setLocalCues(cues, f.name);
                        toast('已加载 ' + cues.length + ' 条字幕');
                    } catch (err) {
                        toast('字幕解析失败');
                    }
                };
                reader.onerror = () => toast('读取文件失败');
                reader.readAsArrayBuffer(f);
            };
        }
        const subClear = panelEl.querySelector('#vsa-subclear');
        if (subClear) subClear.onclick = () => clearLocalSub();
        refreshPanelSubstatus();

        if (!config.rangeLocks || typeof config.rangeLocks !== 'object') config.rangeLocks = {};
        const syncRangeLock = (key) => {
            const locked = !!(config.rangeLocks && config.rangeLocks[key]);
            const range = panelEl.querySelector('#vsa-' + key);
            const btn = panelEl.querySelector('.vsa-lock[data-lock="' + key + '"]');
            if (range) {
                range.disabled = locked;
                range.setAttribute('aria-disabled', locked ? 'true' : 'false');
            }
            if (btn) {
                btn.classList.toggle('is-locked', locked);
                btn.textContent = locked ? '🔒' : '🔓';
                btn.title = locked ? t('lockTitleLocked') : t('lockTitle');
            }
        };
        const bindRange = (id, key, parse = (v) => parseFloat(v)) => {
            const el = panelEl.querySelector('#' + id);
            const val = panelEl.querySelector('#' + id + '-val');
            if (!el) return;
            el.oninput = () => {
                if (config.rangeLocks && config.rangeLocks[key]) return; // 锁定时忽略
                config[key] = parse(el.value);
                if (val) val.textContent = config[key];
                applyStyle();
            };
            syncRangeLock(key);
        };
        bindRange('vsa-fontSize', 'fontSize', (v) => parseInt(v, 10));
        bindRange('vsa-fontSizeWindow', 'fontSizeWindow', (v) => parseInt(v, 10));
        bindRange('vsa-bottom', 'bottom', (v) => parseInt(v, 10));
        bindRange('vsa-bottomOffset', 'bottomOffset', (v) => parseInt(v, 10));
        bindRange('vsa-opacity', 'opacity');
        bindRange('vsa-strokeWidth', 'strokeWidth');
        bindRange('vsa-bgOpacity', 'bgOpacity');
        bindRange('vsa-maxWidth', 'maxWidth', (v) => parseInt(v, 10));
        panelEl.querySelectorAll('.vsa-lock[data-lock]').forEach((btn) => {
            btn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                const key = btn.getAttribute('data-lock');
                if (!key) return;
                if (!config.rangeLocks || typeof config.rangeLocks !== 'object') config.rangeLocks = {};
                config.rangeLocks[key] = !config.rangeLocks[key];
                saveConfig();
                syncRangeLock(key);
                toast(config.rangeLocks[key] ? '已锁定，滑动无效' : '已解锁，可调节');
            };
        });

        panelEl.querySelector('#vsa-enabled').onchange = (e) => {
            config.enabled = e.target.checked;
            applyStyle();
            refreshPanelStatus();
        };
        const fsOnly = panelEl.querySelector('#vsa-fullscreenOnly');
        if (fsOnly) {
            fsOnly.checked = !!config.fullscreenOnly;
            fsOnly.onchange = (e) => {
                config.fullscreenOnly = e.target.checked;
                applyStyle();
                refreshPanelStatus();
            };
        }
        const adaptBox = panelEl.querySelector('#vsa-adaptive');
        if (adaptBox) {
            adaptBox.checked = config.adaptiveFontSize !== false;
            adaptBox.onchange = (e) => {
                config.adaptiveFontSize = !!e.target.checked;
                saveConfig();
                applyStyle();
                toast(config.adaptiveFontSize ? '字号随视口自适应：小屏自动缩小' : '已关闭自适应：字号固定为设定值');
            };
        }
        const lbBox = panelEl.querySelector('#vsa-letterbox');
        if (lbBox) {
            lbBox.checked = !!config.letterbox;
            lbBox.onchange = (e) => {
                config.letterbox = e.target.checked;
                applyStyle();
                toast(config.letterbox ? '字幕将压进底部黑条（无黑边时仍按距底部 %）' : '已恢复按距底部 % 定位');
            };
        }
        const cnBox = panelEl.querySelector('#vsa-cnonly');
        if (cnBox) {
            cnBox.checked = !!config.cnOnly;
            cnBox.onchange = (e) => {
                config.cnOnly = !!e.target.checked;
                saveConfig();
                localKey = '';
                try { if (!config.cnOnly) cnRestoreLines(); } catch (err) { /* ignore */ }
                applyStyle();
                try { repositionLocal(); } catch (err) { /* ignore */ }
                toast(config.cnOnly ? '只保留中文字幕：其它语言的行已隐藏' : '已恢复显示全部语言的字幕');
            };
        }
        // 镜像字幕 → 本地字幕：勾选即开始记录，可随时导出 SRT / 清空
        const expMirror = panelEl.querySelector('#vsa-exportmirror');
        if (expMirror) {
            expMirror.checked = !!config.exportMirror;
            expMirror.onchange = (e) => {
                config.exportMirror = !!e.target.checked;
                saveConfig();
                if (config.exportMirror) {
                    mirrorRecStart();
                    toast('开始记录镜像字幕，播完点「导出 .srt」');
                } else {
                    try { mirrorSampleTick(); } catch (err) { /* ignore */ }
                    mirrorRecFlush(mirrorRec);
                    mirrorRecStop();
                    toast('已停止记录镜像字幕（已有记录仍可导出）');
                }
                mirrorRefreshStat();
            };
        }
        const mirrorSaveBtn = panelEl.querySelector('#vsa-mirrorsave');
        if (mirrorSaveBtn) mirrorSaveBtn.onclick = () => {
            try { mirrorExportSrt(); } catch (err) { toast('导出失败：' + (err && err.message ? err.message : err)); }
        };
        const mirrorClearBtn = panelEl.querySelector('#vsa-mirrorclear');
        if (mirrorClearBtn) mirrorClearBtn.onclick = () => {
            if (!mirrorRecCount()) { toast('还没有记录'); return; }
            mirrorRecClear();
            toast('已清空镜像字幕记录');
        };
        mirrorRefreshStat();
        const belowBox = panelEl.querySelector('#vsa-iqbelowbar');
        const belowLabel = panelEl.querySelector('#vsa-belowbar-label');
        const profNow = currentSubProfile();
        if (belowLabel) belowLabel.textContent = belowBarLabelText();
        if (belowBox) {
            belowBox.checked = belowBarOn(profNow);
            belowBox.onchange = (e) => {
                config.iqBelowBar = e.target.checked ? 'auto' : false;
                try { __vsaBelowAutoCache = { t: 0, key: '', on: false }; } catch (err) {}
                applyStyle();
                toast(config.iqBelowBar
                    ? '字幕已改到进度条下方显示（' + ((profNow && profNow.name) || '本页') + '），可用「位置微调」继续上下挪'
                    : '已恢复播放器内定位');
            };
        }
        const cropBox = panelEl.querySelector('#vsa-cropbars');
        if (cropBox) {
            cropBox.checked = !!config.cropBars;
            cropBox.onchange = (e) => {
                config.cropBars = e.target.checked;
                applyStyle();
                if (!config.cropBars) {
                    toast('已还原原始画面比例（黑边回来）');
                    return;
                }
                const bars = analyzeBars(pickVideo());
                if (bars.maxBar < 6) {
                    toast('当前没有可去除的黑边，去黑边不生效');
                } else if (bars.letterbox) {
                    toast('已去除上下黑边：画面铺满，左右两侧会被裁掉');
                } else if (bars.pillarbox) {
                    toast('已去除左右黑边：画面铺满，上下两侧会被裁掉');
                } else {
                    toast('已裁切黑边：画面铺满全屏');
                }
            };
        }
        const fabVis = panelEl.querySelector('#vsa-fabhidden');
        if (fabVis) {
            // v1.3.21：勾选 = 隐藏；配置键沿用 fabVisible，旧存档不用迁移
            fabVis.checked = config.fabVisible === false;
            fabVis.onchange = (e) => {
                config.fabVisible = !e.target.checked;
                saveConfig();
                ensureFab();
                MP.refreshFab();
                toast(config.fabVisible ? '已显示页面悬浮按钮' : '已隐藏页面悬浮按钮（仍可用菜单打开面板）');
            };
        }
        const fabLock = panelEl.querySelector('#vsa-fablocked');
        if (fabLock) {
            fabLock.checked = !!config.fabLocked;
            fabLock.onchange = (e) => {
                config.fabLocked = e.target.checked;
                saveConfig();
                syncFabChrome();
                toast(config.fabLocked ? '悬浮按钮位置已锁定' : '悬浮按钮已解锁，可拖动调整位置');
            };
        }
        const subStateHide = panelEl.querySelector('#vsa-substatehidden');
        if (subStateHide) {
            subStateHide.checked = config.subStateVisible === false;
            subStateHide.onchange = (e) => {
                config.subStateVisible = !e.target.checked;
                saveConfig();
                try { refreshSubStateBadge(); } catch (err) { /* ignore */ }
                toast(config.subStateVisible ? '已显示外挂状态角标（全屏时）' : '已隐藏外挂状态角标');
            };
        }
        const subStateLock = panelEl.querySelector('#vsa-substatelocked');
        if (subStateLock) {
            subStateLock.checked = !!config.subStateLocked;
            subStateLock.onchange = (e) => {
                config.subStateLocked = !!e.target.checked;
                saveConfig();
                try { syncSubStateChrome(); } catch (err) { /* ignore */ }
                toast(config.subStateLocked ? '外挂状态角标已锁定' : '外挂状态角标已解锁，全屏时可拖动');
            };
        }
        const colorEl = panelEl.querySelector('#vsa-color');
        if (colorEl) colorEl.oninput = (e) => { config.color = e.target.value; applyStyle(); };
        const strokeEl = panelEl.querySelector('#vsa-strokeColor');
        if (strokeEl) strokeEl.oninput = (e) => { config.strokeColor = e.target.value; applyStyle(); };
        const bgEl = panelEl.querySelector('#vsa-bgColor');
        if (bgEl) bgEl.oninput = (e) => { config.bgColor = e.target.value; applyStyle(); };
        const fwChange = panelEl.querySelector('#vsa-fontWeight');
        if (fwChange) fwChange.onchange = (e) => {
            config.fontWeight = parseInt(e.target.value, 10);
            applyStyle();
        };
        const perSiteEl = panelEl.querySelector('#vsa-persit');
        if (perSiteEl) {
            perSiteEl.checked = !!config.perSite;
            perSiteEl.onchange = (e) => {
                config.perSite = !!e.target.checked;
                saveConfig();
                toast(config.perSite ? '已启用按站配置：' + siteKey() : '已关闭按站配置，本站在用全局设置');
            };
        }
        const siteKeyEl = panelEl.querySelector('#vsa-sitekey');
        if (siteKeyEl) siteKeyEl.textContent = siteKey() || t('thisSite');

        // 自定义视频站白名单：可手动加域名，也可一键把当前站点加进来
        const hostListEl = panelEl.querySelector('#vsa-host-list');
        const hostBuiltinEl = panelEl.querySelector('#vsa-host-builtin');
        const hostBuiltinHeadEl = panelEl.querySelector('#vsa-host-builtin-head');
        const hostCustomHeadEl = panelEl.querySelector('#vsa-host-custom-head');
        const wlCountEl = panelEl.querySelector('#vsa-wl-count');
        const hostInput = panelEl.querySelector('#vsa-host-input');
        // 自定义里若还留着历史默认项（现已并入内置），列表里不重复显示
        const customHostsOnly = () => (Array.isArray(config.customHosts) ? config.customHosts : []).filter((h) => !hostInBuiltinList(h));
        const renderHostBuiltin = () => {
            if (!hostBuiltinEl) return;
            const cur = normalizeHostEntry(location.hostname);
            const rows = BUILTIN_WL_HOSTS.map((h) => {
                const on = (cur === h || cur.endsWith('.' + h)) ? ' <span style="color:#4ade80">' + escHtml(t('thisHost')) + '</span>' : '';
                return '<span style="display:inline-block;padding:2px 7px;margin:3px 4px 0 0;border-radius:6px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);font-size:11.5px;color:#ccc">' + h + on + '</span>';
            }).join('');
            vsaSetHTML(hostBuiltinEl, '<div style="padding:2px 0 4px;line-height:1.9">' + rows + '</div>');
            if (hostBuiltinHeadEl) hostBuiltinHeadEl.textContent = '内置白名单（脚本自带·只读）· ' + BUILTIN_WL_HOSTS.length;
        };
        const renderHostList = () => {
            renderHostBuiltin();
            if (!hostListEl) return;
            const list = customHostsOnly();
            if (hostCustomHeadEl) hostCustomHeadEl.textContent = '自定义白名单 · ' + list.length;
            if (wlCountEl) wlCountEl.textContent = '· 内置 ' + BUILTIN_WL_HOSTS.length + ' / 自定义 ' + list.length;
            if (!list.length) {
                vsaSetHTML(hostListEl, '<div class="vsa-hint" style="opacity:.6">' + escHtml(t('hostEmpty')) + '</div>');
                return;
            }
            const cur = normalizeHostEntry(location.hostname);
            const html = list.map((h) => {
                const on = (cur === h || cur.endsWith('.' + h)) ? ' <span style="color:#4ade80">' + escHtml(t('thisHost')) + '</span>' : '';
                return '<div class="vsa-host-row"><span>' + h + on + '</span>' +
                    '<button type="button" class="vsa-mini" data-host-del="' + h + '">' + escHtml(t('btnDelete')) + '</button></div>';
            }).join('');
            if (!vsaSetHTML(hostListEl, html)) return;
            hostListEl.querySelectorAll('[data-host-del]').forEach((btn) => {
                btn.onclick = () => {
                    const gone = btn.getAttribute('data-host-del');
                    if (!Array.isArray(config.customHosts)) config.customHosts = [];
                    const i = config.customHosts.indexOf(gone);
                    if (i < 0) return;
                    config.customHosts.splice(i, 1);
                    saveConfig();
                    renderHostList();
                    toast('已移出白名单：' + gone);
                };
            });
        };
        panelEl.__vsaRenderHosts = renderHostList;   // 切语言时重渲染名单（「删除」按钮跟着换）
        const addHost = (raw) => {
            const incoming = wlParseHostsText(raw);
            if (!incoming.length) { toast('没有识别到有效域名'); return; }
            if (!Array.isArray(config.customHosts)) config.customHosts = [];
            let added = 0;
            incoming.forEach((h) => { if (config.customHosts.indexOf(h) < 0) { config.customHosts.push(h); added++; } });
            saveConfig();
            renderHostList();
            if (hostInput) hostInput.value = '';
            toast(added ? ('已加入 ' + added + ' 个站点（刷新后对已打开的页面完全生效）') : '这些站点已在名单里');
        };
        const hostAddBtn = panelEl.querySelector('#vsa-host-add');
        if (hostAddBtn) hostAddBtn.onclick = () => addHost(hostInput ? hostInput.value : '');
        const hostAddCurBtn = panelEl.querySelector('#vsa-host-addcur');
        if (hostAddCurBtn) hostAddCurBtn.onclick = () => addHost(location.hostname);
        renderHostList();
        // 白名单导入/导出：txt 每行一个域名（也吃 JSON），与剧集脚本互通
        const wlFileEl = panelEl.querySelector('#vsa-host-file');
        const wlExportBtn = panelEl.querySelector('#vsa-host-export');
        const wlImportBtn = panelEl.querySelector('#vsa-host-import');
        const refreshHostList = () => { if (typeof renderHostList === 'function') renderHostList(); };
        const importHostsText = (text) => {
            const incoming = wlParseHostsText(text);
            if (!incoming.length) { toast('没有识别到有效域名'); return 0; }
            if (!Array.isArray(config.customHosts)) config.customHosts = [];
            let added = 0;
            incoming.forEach((h) => { if (config.customHosts.indexOf(h) < 0) { config.customHosts.push(h); added++; } });
            saveConfig();
            refreshHostList();
            toast(added ? ('已导入 ' + added + ' 个站点（刷新后生效）') : '这些站点已在名单里');
            return added;
        };
        if (wlExportBtn) wlExportBtn.onclick = () => {
            const list = (Array.isArray(config.customHosts) ? config.customHosts.filter(Boolean) : []).slice();
            BUILTIN_WL_HOSTS.forEach((h) => { if (list.indexOf(h) < 0) list.push(h); });
            if (!list.length) { toast('白名单为空'); return; }
            const text = '# 视频站白名单（每行一个域名，导入时 # 行会忽略）\n' + list.join('\n') + '\n';
            try { wlDownloadText('video-site-whitelist.txt', text); toast('已导出 ' + list.length + ' 个站点'); }
            catch (e) { toast('导出失败：' + e.message); }
        };
        if (wlImportBtn) wlImportBtn.onclick = () => {
            if (hostInput && hostInput.value.trim()) { importHostsText(hostInput.value); if (hostInput) hostInput.value = ''; return; }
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
                importHostsText(str);
            };
            reader.onerror = () => toast('读取文件失败');
            try { reader.readAsText(f); } catch (e) { toast('读取文件失败'); }
            try { wlFileEl.value = ''; } catch (e) {}
        };

        const saveBtn = panelEl.querySelector('#vsa-save');
        if (saveBtn) saveBtn.onclick = () => {
            saveConfig();
            toast('已保存');
        };
        const resetBtn = panelEl.querySelector('#vsa-reset');
        if (resetBtn) resetBtn.onclick = () => {
            config = Object.assign({}, DEFAULTS, { perSite: config.perSite });
            saveConfig();
            panelEl.remove();
            panelEl = null;
            try { mirrorSyncOnConfig(); } catch (e2) { /* ignore */ }
            applyStyle();
            openPanel(true);
            toast('已恢复默认');
        };
        const backupBtn = panelEl.querySelector('#vsa-backup');
        if (backupBtn) backupBtn.onclick = () => vsaExportBackup();
        const restoreBtn = panelEl.querySelector('#vsa-restore');
        const backupInput = panelEl.querySelector('#vsa-backup-input');
        if (restoreBtn && backupInput) restoreBtn.onclick = () => backupInput.click();
        if (backupInput) backupInput.onchange = (e) => vsaImportBackupFile(e);

        // 云存储（WebDAV）：地址 + 用户名 + 口令，上传 / 恢复都用整份备份包
        const cloudStatusEl = panelEl.querySelector('#vsa-cloud-status');
        const sayCloud = (msg) => { if (cloudStatusEl) cloudStatusEl.textContent = msg || ''; };
        const syncUrlEl = panelEl.querySelector('#vsa-sync-url');
        const syncUserEl = panelEl.querySelector('#vsa-sync-user');
        const syncPassEl = panelEl.querySelector('#vsa-sync-pass');
        const syncSaved = vsaCloudRead();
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
            vsaCloudWrite(f.url, f.user, f.pass);
        };
        [syncUrlEl, syncUserEl, syncPassEl].forEach((inp) => {
            if (inp) inp.addEventListener('change', saveSyncCfg);
        });

        /* ---- 多套云端配置：配置 1/2/3 一键切换（各自独立保存，切换后写回主存储）---- */
        (function () {
          var K = 'vsa_cloud_slots';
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
        const cloudUpBtn = panelEl.querySelector('#vsa-cloud-up');
        if (cloudUpBtn) {
            cloudUpBtn.onclick = () => {
                saveSyncCfg();
                const f = syncFields();
                if (!/^https?:\/\//i.test(f.url)) { sayCloud('请先填写云存储地址'); return; }
                cloudUpBtn.disabled = true;
                sayCloud('正在上传…');
                vsaCloudReq({ method: 'PUT', url: f.url, headers: vsaCloudHeaders(f.user, f.pass), data: JSON.stringify(vsaBackupPayload(), null, 2) }).then(function (r) {
                    cloudUpBtn.disabled = false;
                    if (r.ok) sayCloud('已上传 ' + new Date().toLocaleTimeString());
                    else sayCloud('上传失败：' + cloudFailText(r));
                });
            };
        }
        const cloudDownBtn = panelEl.querySelector('#vsa-cloud-down');
        if (cloudDownBtn) {
            cloudDownBtn.onclick = () => {
                saveSyncCfg();
                const f = syncFields();
                if (!/^https?:\/\//i.test(f.url)) { sayCloud('请先填写云存储地址'); return; }
                cloudDownBtn.disabled = true;
                sayCloud('正在读取云端配置…');
                const bust = f.url + (f.url.indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now();
                vsaCloudReq({ method: 'GET', url: bust, headers: vsaCloudHeaders(f.user, f.pass) }).then(function (r) {
                    cloudDownBtn.disabled = false;
                    if (!r.ok) { sayCloud('读取失败：' + cloudFailText(r)); return; }
                    try {
                        vsaApplyBackupText(r.data);
                        sayCloud('已恢复，即将刷新…');
                        toast('已从云恢复配置，页面将刷新生效');
                        setTimeout(() => location.reload(), 600);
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
        const cloudDiagBtn = panelEl.querySelector('#vsa-cloud-diag');
        if (cloudDiagBtn) {
            cloudDiagBtn.addEventListener('click', () => {
                saveSyncCfg();
                const f = syncFields();
                const lines = [];
                let probe = '';
                if (cloudStatusEl) cloudStatusEl.style.whiteSpace = 'pre-line';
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
                vsaCloudReq({ method: 'PROPFIND', url: dir, headers: Object.assign({ Depth: '0' }, vsaCloudHeaders(f.user, f.pass)) })
                    .then((r) => {
                        lines.push('② DIR  ' + dir + '  ' + (r.status || r.err) + ' ' + cloudStatusWord(r.status) + (r.data ? '  ' + cloudBrief(r.data) : ''));
                        render();
                        if (r.ok || r.status === 405) return true;
                        if (r.status === 400 || r.status === 404 || r.status === 409) {
                            return vsaCloudReq({ method: 'MKCOL', url: dir, headers: vsaCloudHeaders(f.user, f.pass) }).then((r2) => {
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
                        return vsaCloudReq({ method: 'PUT', url: probe, headers: vsaCloudHeaders(f.user, f.pass), data: JSON.stringify({ app: 'diag', at: Date.now() }) })
                            .then((r) => {
                                lines.push('③ PUT  ' + probe.split('/').pop() + '  ' + (r.status || r.err) + ' ' + cloudStatusWord(r.status) + (r.data ? '  ' + cloudBrief(r.data) : ''));
                                render();
                                if (!r.ok) { finish(false); return null; }
                                return vsaCloudReq({ method: 'GET', url: probe + '?t=' + Date.now(), headers: vsaCloudHeaders(f.user, f.pass) }).then((r2) => {
                                    const same = r2.ok && String(r2.data || '').indexOf('"diag"') >= 0;
                                    lines.push('④ GET  ' + (r2.status || r2.err) + '  ' + (same ? 'match' : 'mismatch'));
                                    render();
                                    return vsaCloudReq({ method: 'DELETE', url: probe, headers: vsaCloudHeaders(f.user, f.pass) }).then((r3) => {
                                        lines.push('⑤ DEL  ' + (r3.status || r3.err) + ' ' + cloudStatusWord(r3.status));
                                        render();
                                        finish(same);
                                        return null;
                                    });
                                });
                            });
                    })
                    .catch((e) => { lines.push('× ' + (e && e.message)); finish(false); });
            });
        }
        maybeAutoSearch();
        // 面板建好后立刻判一次（异步采样，不挡面板展开）
        detectSubType();
        } catch (err) {
            const msg = (err && err.message) ? err.message : String(err);
            try { console.error('[vsa] openPanel build', err); } catch (e3) {}
            // 面板若已挂上，至少让用户看得到壳子，不要整段白做
            try {
                if (panelEl && !panelEl.isConnected) {
                    document.documentElement.appendChild(panelEl);
                }
                if (panelEl) {
                    panelEl.style.display = 'block';
                    panelEl.style.visibility = 'visible';
                    panelEl.style.zIndex = '2147483646';
                }
            } catch (e4) { /* ignore */ }
            try { toast('打开面板失败：' + msg); } catch (e2) {
                try { alert('打开面板失败：' + msg); } catch (e5) {}
            }
        }
    }

    function toast(msg) {
        let t = document.getElementById('vsa-toast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'vsa-toast';
            t.style.cssText = 'position:fixed;left:50%;bottom:24%;transform:translateX(-50%);z-index:2147483647;background:rgba(0,0,0,.8);color:#fff;padding:8px 14px;border-radius:8px;font:13px system-ui;pointer-events:none;';
            document.documentElement.appendChild(t);
            try { mountUiChrome(); } catch (e) {}
        }
        msg = localizeToast(msg);
        t.textContent = msg;
        t.style.opacity = '1';
        clearTimeout(t._tm);
        t._tm = setTimeout(() => { t.style.opacity = '0'; }, 1200);
    }

    function removeFab() {
        if (fabEl) {
            try { fabEl.remove(); } catch (e) { /* ignore */ }
            fabEl = null;
        }
    }

    function syncFabChrome() {
        if (!fabEl || !fabEl.isConnected) return;
        const locked = !!config.fabLocked;
        fabEl.title = locked
            ? '字幕调节（位置已锁定，面板内可解锁）'
            : '字幕调节（可拖动，面板内可锁定）';
        fabEl.style.cursor = locked ? 'pointer' : 'grab';
        fabEl.style.opacity = locked ? '0.92' : '1';
    }

    function ensureFab() {
        if (IN_FRAME) return;   // 播放器 iframe 内只做字幕样式，入口按钮留在父页
        if (!config.fabVisible) {
            removeFab();
            return;
        }
        // 站点（尤其 YouTube SPA）可能把悬浮钮从 DOM 摘掉，引用还在但 isConnected=false
        if (fabEl && !fabEl.isConnected) fabEl = null;
        if (fabEl && fabEl.isConnected) {
            try {
                // 用 !important 压：全屏态站点常给自己容器里的元素写 display:none 一类的规则
                fabEl.style.setProperty('display', 'flex', 'important');
                fabEl.style.setProperty('visibility', 'visible', 'important');
                if (!fabEl.style.opacity) fabEl.style.opacity = '1';
                const host = getUiHost();
                if (fabEl.parentElement !== host) host.appendChild(fabEl);
            } catch (e) { /* ignore */ }
            syncFabChrome();
            return;
        }
        // 页面上残留的同 id 节点（热更新/重复注入）先清掉
        try {
            const orphan = document.getElementById(FAB_ID);
            if (orphan && orphan !== fabEl) orphan.remove();
        } catch (e) { /* ignore */ }
        fabEl = document.createElement('button');
        fabEl.id = FAB_ID;
        fabEl.type = 'button';
        fabEl.textContent = '字';
        // 电脑版贴右侧垂直居中；手机版放大到 56px 并停在下半屏，避开系统手势条
        fabEl.style.cssText = [
            'position:fixed', IS_MOBILE ? 'right:10px' : 'right:12px',
            IS_MOBILE ? 'bottom:calc(20vh + env(safe-area-inset-bottom))' : 'top:calc(50% - 23px)',
            'z-index:2147483647',
            'width:' + FAB_SIZE + 'px', 'height:' + FAB_SIZE + 'px', 'padding:0', 'border-radius:50%',
            'border:2px solid rgba(255,255,255,.62)',
            'background:linear-gradient(135deg,#ff8a1f 0%,#ff3d7f 52%,#8b5cf6 100%)',
            'color:#fff', 'font-weight:800', 'font-size:' + (IS_MOBILE ? 24 : 20) + 'px', 'line-height:1',
            'font-family:system-ui,-apple-system,"Segoe UI",sans-serif',
            'display:flex', 'align-items:center', 'justify-content:center',
            'cursor:pointer', 'opacity:1', 'text-shadow:0 1px 2px rgba(0,0,0,.35)',
            'box-shadow:0 6px 18px rgba(255,61,127,.5),0 0 0 4px rgba(255,138,31,.18)',
            'transition:transform .15s ease,box-shadow .15s ease',
        ].join(';');
        const saved = config.fabPos;
        if (saved && typeof saved === 'object') {
            const size = FAB_SIZE, pad = 4;
            const left = Math.min(Math.max(pad, Number(saved.left) || 0), Math.max(pad, window.innerWidth - size - pad));
            const top = Math.min(Math.max(pad, Number(saved.top) || 0), Math.max(pad, window.innerHeight - size - pad));
            fabEl.style.left = Math.round(left) + 'px';
            fabEl.style.top = Math.round(top) + 'px';
            fabEl.style.right = 'auto';
        }
        syncFabChrome();
        fabEl.onmouseenter = () => {
            fabEl.style.transform = 'scale(1.08)';
            fabEl.style.boxShadow = '0 8px 24px rgba(255,61,127,.65),0 0 0 6px rgba(255,138,31,.25)';
        };
        fabEl.onmouseleave = () => {
            fabEl.style.transform = 'scale(1)';
            fabEl.style.boxShadow = '0 6px 18px rgba(255,61,127,.5),0 0 0 4px rgba(255,138,31,.18)';
        };
        // 悬浮按钮可拖动；锁定后 pointerdown 直接忽略拖动逻辑
        let dragging = false;
        let dragged = false;
        let grabX = 0;
        let grabY = 0;
        let startX = 0;
        let startY = 0;
        fabEl.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            if (config.fabLocked) return; // 锁定：不进入拖动，仅响应点击打开面板
            dragging = true;
            dragged = false;
            startX = e.clientX;
            startY = e.clientY;
            const r = fabEl.getBoundingClientRect();
            grabX = e.clientX - r.left;
            grabY = e.clientY - r.top;
            try { fabEl.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
            e.preventDefault();
        });
        fabEl.addEventListener('pointermove', (e) => {
            if (!dragging || config.fabLocked) return;
            // 触摸设备的 PointerEvent 里 movementX/Y 常为 0，用起点的绝对位移判断更可靠
            if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 3) dragged = true;
            const size = FAB_SIZE;
            const left = Math.min(Math.max(4, e.clientX - grabX), window.innerWidth - size - 4);
            const top = Math.min(Math.max(4, e.clientY - grabY), window.innerHeight - size - 4);
            fabEl.style.left = Math.round(left) + 'px';
            fabEl.style.top = Math.round(top) + 'px';
            fabEl.style.right = 'auto';
        });
        const endDrag = (e) => {
            if (!dragging) return;
            dragging = false;
            try { fabEl.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
            if (dragged && !config.fabLocked) {
                const r = fabEl.getBoundingClientRect();
                config.fabPos = { left: Math.round(r.left), top: Math.round(r.top) };
                saveConfig();
                positionPanelToFab();
            }
        };
        fabEl.addEventListener('pointerup', endDrag);
        fabEl.addEventListener('pointercancel', endDrag);
        fabEl.onclick = () => {
            if (dragged) { dragged = false; return; } // 刚拖过，别顺手把面板点开
            openPanel();
        };
        document.documentElement.appendChild(fabEl);
        try { mountUiChrome(); } catch (e) {}
    }

    function parseHotkey(e) {
        const parts = [];
        if (e.ctrlKey) parts.push('Ctrl');
        if (e.altKey) parts.push('Alt');
        if (e.shiftKey) parts.push('Shift');
        const k = e.key.length === 1 ? e.key.toUpperCase() : e.key;
        if (!['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) parts.push(k);
        return parts.join('+');
    }

    function onKey(e) {
        // Esc：优先关面板（YouTube 全屏/剧场下也要能退出设置）
        if (e.key === 'Escape' || e.key === 'Esc') {
            if (isPanelOpen()) {
                e.preventDefault();
                e.stopPropagation();
                closePanel();
                return;
            }
        }
        if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
        const combo = parseHotkey(e);
        if (combo === config.hotkeyPanel) {
            e.preventDefault();
            e.stopPropagation();
            // 快捷键：已打开则关，未打开则强制开
            if (isPanelOpen()) closePanel();
            else openPanel(true);
        } else if (combo === config.hotkeyToggle) {
            e.preventDefault();
            e.stopPropagation();
            config.enabled = !config.enabled;
            saveConfig();
            applyStyle();
            refreshPanelStatus();
            toast(config.enabled ? '字幕样式已开启' : '字幕样式已关闭');
        }
    }

    // 点面板外部关闭（捕获阶段，躲过 YouTube 对冒泡的拦截）
    function onDocPointerDown(e) {
        if (!isPanelOpen()) return;
        const t = e.target;
        if (!t) return;
        if (panelEl && (panelEl === t || panelEl.contains(t))) return;
        if (fabEl && (fabEl === t || fabEl.contains(t))) return;
        closePanel();
    }

    function bootWhenVideo() {
        window.__vsaBooted = true;
        try { installPresenceGuard(); } catch (e) {}
        try { bridgeVideoFullscreen(); } catch (e) {}
        applyStyle();
        ensureObserver();
        try { mirrorSyncOnConfig(); } catch (e) { /* ignore */ }
        // 悬浮按钮、面板与快捷键入口只在顶层文档挂载；帧内只做字幕样式覆盖
        if (!IN_FRAME) {
            ensureFab();
            document.addEventListener('keydown', onKey, true);
            document.addEventListener('pointerdown', onDocPointerDown, true);
        }
        if (typeof GM_registerMenuCommand === 'function' && !IN_FRAME && !window.__vsaMenusDone) {
            window.__vsaMenusDone = true;   // SPA 反复重进只注册一次，避免菜单条目翻倍
            // 菜单一律 force 打开，避免「看不见的面板被当成已打开 → 点菜单反而关掉」看起来像没反应
            MP.reg('开关字幕样式', () => {
                config.enabled = !config.enabled;
                saveConfig();
                applyStyle();
            });
        }
        setTimeout(applyStyle, 1000);
        setTimeout(applyStyle, 3000);
        // YouTube / SPA：节点被摘掉后自动补回悬浮钮（每 2s，很轻）；帧内不补按钮
        if (!IN_FRAME && !window.__vsaFabWatch) {
            window.__vsaFabWatch = setInterval(() => {
                try {
                    if (!config.fabVisible) return;
                    if (!fabEl || !fabEl.isConnected) ensureFab();
                } catch (e) { /* ignore */ }
            }, 2000);
        }
    }

    // 无 video 的页面不注入；已知视频站或稍后出现 video 再启用
    function tryBoot() {
        if (isSensitivePath()) return;
        // 只认真的播放器；首页 / 详情页即便在已知视频站也不再启动
        if (hasVideo()) {
            bootWhenVideo();
            return true;
        }
        return false;
    }

    function start() {
        if (tryBoot()) return;
        let tries = 0;
        const t = setInterval(() => {
            tries += 1;
            if (tryBoot() || tries > 60) clearInterval(t); // 约 60s 内等到播放器（含点击播放后才注入的站）
        }, 1000);
        // 兜底：SPA 站 60 秒后才进播放页也还能起来（每 5 秒看一次，成本可忽略）
        if (!window.__vsaLateBoot) {
            window.__vsaLateBoot = setInterval(() => {
                if (window.__vsaBooted) { clearInterval(window.__vsaLateBoot); return; }
                if (hasVideo()) { bootWhenVideo(); }
            }, 5000);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
  /* ===== MP v2 接线：面板开启/关闭直接开关字幕调节面板；工具项挂到面板底部 ===== */
  MP.attach({
    open: function () { try { openPanel(true); } catch (e) {} },
    close: function () { try { closePanel(); } catch (e) {} },
    isOpen: function () { try { return isPanelOpen(); } catch (e) { return false; } },
    mount: function () { return panelEl || null; }
  });
  MP.attachFab({
    label: '悬浮按钮',
    isHidden: function () { return config.fabVisible === false; },
    setHidden: function (h) {
      config.fabVisible = !h;
      try { if (h) removeFab(); else ensureFab(); } catch (e) {}
      try {
        var cb = panelEl && panelEl.querySelector && panelEl.querySelector('#vsa-fabhidden');
        if (cb) cb.checked = h;
        MP.refreshFab();
      } catch (e) {}
    }
  });
})();
