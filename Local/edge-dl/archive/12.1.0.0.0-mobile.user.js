// ==UserScript==
// @name         EdgeDL 下载接管（手机版）
// @name:en      EdgeDL Download Handler (Mobile)
// @namespace    local.edge-userscripts/edge-dl
// @version      12.1.0.0.0
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-16 12.1.0.0.0 菜单收纳：插件菜单只留「⚙️ 工具面板」和名单项（本站加入/移出黑白名单），其余功能与「打开设置」入口全部搬进可拖动、可关闭的悬浮面板；面板按「设置 / 操作」分区，每行直接复用原菜单项的函数，脚本逻辑不变
// @changelog   2026-12-16 12.0.0.0.0 版本号改为五段式新顺序（平台位.大变动.大变动补丁.小变动.小变动补丁），平台位取 12 便于已装脚本自动更新，仅改号功能不变
// @changelog   2026-12-16 1.3.1.4.0 版本号加第五位（同一大变动内的补丁数），仅改号，功能不变
// @changelog   2026-12-16 1.3.1.4 版本号改为四段式（平台位.大变动.小变动.补丁），仅改号，功能与上一版一致
// @changelog   2026-12-13 3.1.4 统一双端版本号，与电脑版对齐
// @description  让 Android Edge 支持调用外部下载器接管下载任务（1DM/1DM+/ADM/ABDM/FDM/BitComet/YTDLnis + 标题/图片/VLC + 敏感页排除 + 复制链接）+ 图片悬浮下载。3.0.0 起更名「EdgeDL 下载接管（手机版）」，与电脑版共用 3.x 版本线。
// @description:en Let Android Edge hand downloads to external downloaders (1DM / 1DM+ / ADM / ABDM / FDM / BitComet / YTDLnis, with title/image/VLC + sensitive-page exclusion + copy link) plus floating image download.
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAALfklEQVR4nNRbe3BUVxn/3bubd0OgAQIJJTBtgBKmDUhDtVNra4Wpj9AZFarUihVRpuPUOk7t2AKRkZmO/+g4HeUPIbQORW2pQ8dStbZFWhkZ5ZGQWIggAUrC5v3abB6793ju+95zz7mP3TBOD2zO3vOdx/f6ne87Z3fjCFP2934aGfJZ+q4eRKkEpAoopESjEQK7lkDbtUqruXSFVtKNoCfp3wStO2mHE1Ayb2DnsncRUCQhpZHEUd27BQTb6avSWoyAYcrBnC8dBi2IbswxPXSqDPwY6NyHxvvTCKWARiKjemADSGYXJddQiyOcZf9vltdrbX0hvZ0q5TnsWvoq7UTgKDLYsrD/y0BmH31X47KsuYhrcniZENJ9mBeOD0tH0Pgl9LUfO843gCluBezv+yKd5WU6YVHuTIWhO5WCG0A311eNiGLa9hqe/fdGOIoNgRf776Abxz904R2TfbQwH0wnSFGl3IPna0/bCvg9iWG0t4U+Lp8OzM8ujOEzC/Jx55w83FGeh7o5+bC5CCiObqcTkzjbPYEztH7rUhJ9KSUs5gPoUiv+01qHVzZkdAU09XyHLvyrYMsbf3wsu+G2IjTWz8DMApkvVUjh2TIwnsGOv/Xh0LnkNHiGSpO2US/YI2FvTym15EXaOCcXy88ukPDCfTPxycqC8FJl0e2dS2N48i896EtmOPwhpGdodTeKCmuoAno3U2qT1SlLzP9u3c241yH8uYEpNLWNoqVnCs09k7aQESynQujOigJ8q24Gbp2VZ8197PIYHjl0PUvL6x0lzQnIN2Jo+MH3qMbqLM2QAMtz6JuXleDx5UZiSP/ta0ti61v9OE2FT2iWkmzLcJnj09WxzYkJHGwdQWmehJXzCzVS9cw8JEbTaKE0j+VFwjv417rRmoI0IdOnRRCGLHgnYeiLSmPYUV8Ks/y6NYntx4cwqQiYgEjJYvp4mmYxR/uw99SQtU7jp8qxoDQebX6jVoXXdUGWyXTXX5QNU2b9SE0RCmP6XnphMI3dJ4Yc9OmN87vf70fHoA6n4riEjbU3OeN8IP+Sq1YthHlUAZgn3PA8THjrmpk2NlXMT6flWfr4lIKm08NW+5Ly/NDjDYvTmpjCq7WmgAKu8CEzuJqyGAwCxfzkNFkeQvqpzhTMsnR2QTjLS7bbO/vR57K4ezCEk4iEuE3zAL39TPekhy4ej6xy+5NdEzDLkvI8//kZzDPCGxuhhykECu1qdwXw8J5TURTDzx8s114VJbHonoEAOgfzuvsbwkOv4y7mIlje1c4yE8LyT9WX4cm7yrRHFdvPvNsX3jPYwlnHjXm3Jzjb5aiY99A9zCBgvF7Vzsm3hixX30fdE1jhFZ7wECgF1sYYF03iZSaEEqJi3hIi4ni2RMC8JLk9Qs4tRNmnaT4zITBtjYPP+pw4b5aImLeVaHlADu4v2gPCKpEtIswrAeMUMebBaXcqS85OaCnAHSNYHgJ6aM/xjfN2bSjJtDxRtIzNuBKbLiUIhJhBw7V6orulNOYWiqOEapqabFlZhtJ8ObTn+G94BGbm5/QEyTgYxb1CGbevQqEZusUFGLot1DuPLsDH5hWgP1WOe5qu4Fx/Grzd/PbZ+fj7N6sxq0jG1tUzUb+nA4EboSWMYnuC5MC8Ok5/Y1jeFl6tZL6QfpZHpFNjORVm1Tw9276Zvj/y1Srt8oQVYnZxDG9sWqAJr5bVlYX0Vknir+8oXgt7Le+Bg3cPiLIRgi+8JYyb3jeWwUstIxZ5MU2dj2yqguzQgfr+TSr8YselR9OpQQyOK+GVTvhxnsW89Uz05zhfyLCWZ6QX0Lcd6UYtde/Vxo3RXdS6CfNKS32uKsLckpj1fKpzHNte70Jw1IFXeCbOO0OhR0kkMA8IcapjC2d8il5oPHTgQ3qWtz+dqnAI7BT+8uAU1u2/gsm0V+mujQ6M8II4TzzP7vxAzu3U5mVGNL6XXmmrShiZVCAqqsuvpZtkbzLtGe/GNrtseMw7lcg/DYa1fFBayhl/rncSDS9fQ5qjA7Wt4TdX0d47wYwXxHnHelEwDzgzReSSB8AnD4BHCLM+2jGGzX/oAlsee/Ua3utIctcRCo/gOC9xxtvPCusBWUQDVwnyHF0pB1qGsfPtXmvUzrd7cLB5yKKb/UW5vWsBwsO8jXEW86blzTQ5LmJSrATkcB8Ai77raK92vbWgLA97TvR7+otye8k1EVz9/WrXeEMJanvctqw3g7NrHzpbfCzPjv/j+VGGDjfmjWe2nV3QsrQz4zOFdD1LLjgYp0Fkb3mWmVyjiQjzhInzjhIU593zKY52olVy6N1eRGcLV2jJ3zMczPMwz4/zxrCAOG/OQwhvHTMTvGF5AMKNj3qed5QwmHd7BIE7E8zK8sgqD+DTSeTzPLOgb5wnhL8x+keBQMvDTWeFD2t5D0Y5mPdEAXYPQATMC0+DCI95UR6QjeVdtQDzltuzub3RGhDnRZbnR4FAy0f0DB/Liy3MwTyrLEfJ1vI+nwsgQGgB3SwhLR/23h6c3J5dMJrl/TLBbC2LAHoUzIc4z7PFL87zNkBnvxzzAC437jrHe3tenHev5x/nCUfJzucc8wD4C+8YL8I8EALzQg8ggXGexTzbT84a86HzAJLTvT04cd7JWFCc9/cQYR4AjxC+dAiURLxMgmGSG+cJfM/zFgMEISwPruWzzAMQcB+AaYrzjn6cOM/y5xfng6KC7C9ksGe0JuxvbKyYm+9ZPNd7ezbOr5hfbPHR2pnUVenY1d2YZ6OCt596H6BKUMA7r3uUwqG3UQWsqNCvu2vnFqC1a9z3PL+KXoGvWVgM7Ytlkj1PJqPgn1eTOHll1MK8a08wzvO1qgKM0taVZJQNQ2jvuZ9w+lEGhtRPh6/T1mpLSJ7wPp7RmhjHRszQHrfWz8Khs8P0glMRYv6nn69EVZn55Qg3jq4NTmLtLz+AKLfPlwm2fGKerYBrSQTFedHeYEx8neYBynUXL1yhxZ7xWuswhsf1Dzlun1uIH9432xfzLfQaLKMQj/Bq29muMd/z/NNrb8HSCt0DBlNpvN7SExnzDF/X4/TvGSrkGq7wHMyz9UAqg+f+nMAv1us/K3ri4+UopH71k78mMJnx3tZ+//BVwLkBEuJ65lk+Tneq7Q9VY/PdtvV3HP4vBpNTDOaD8wHnvFQZZ2J44Ik0iPRoWMy76frzBz0TWDW/EItv1l17VVUx1i0t1bVO/3ePpvU4r69q7+7OZwbzqqXqqm7Cg8vK8LMv3YoHlsyyhD/aPoDn/3TZ5e5++QALC2s9gqfU3ULCrvaTdN2VLssbzIssr9Pseg79dPeFh6tw76IS2MXt5uGLONS+f2EQ3z14HgNjaZflbf4IOFjntJPmVFNDnaydPugttXejg2MwwNsInRrtHZ3CVw504EdvdmJsSsF0C5+czODZwxexaW+bQ/jImIeZUUpEalTJRmpNvWAH9QKQlWEtrx3atNrUrt1eQPcANdTdvbAEa6pLUFdZTNskRBF+gn44eubDEZy4NExfQ/hXxwgmpjIOYbO2vPq/ObW/oU5tMr5vTtmW2x9HhhyH+qMpzySIdG8/QQ107MII3rs4YmHQwjxhME/ccZ7fjqzivLvdmjclK3jMVLn9w57GJTQa4Otc4Zk6+DzP7v6KYGPy7MqBuzi/nxKw21u1Qp39a8mX1rd4FaCW3cteoZM/TN+NBWE+l/N8lHv7HOO8hXnV8pIkrU+92HDIKTIfmM+0raSq+S20X1zCLSSDeQv7JiaJLaz+TLjPYIR0Y5TnYblgnrTLsrwhue8Lzayo3p/OqkX9UWF+dy0d+2366pzu83zY+A2rH8nW8p3UYNtSi2bU8oRXS5itGXi69X6arH6OdqYZI6mks1dQqJdwo4DLO5yYJ1lZNILlk7ROUGNdo8o4TiRyZHzv+mNBov0PAAD//4AuU4AAAAAGSURBVAMAscXUy20qDRkAAAAASUVORK5CYII=
// @author       Jackson Smith
// @match        *://*/*
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_setClipboard
// @grant        unsafeWindow
// @license      Apache-2.0
// @run-at       document-start
// @supportURL   https://github.com/Jimmy88666888/Script-updated/issues
// @early-start
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/edge-dl/edge-dl-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/edge-dl/edge-dl-mobile.user.js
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
// @exclude      *://x.com/*
// @exclude      *://*.x.com/*
// @exclude      *://twitter.com/*
// @exclude      *://*.twitter.com/*
// @exclude      *://threads.com/*
// @exclude      *://*.threads.com/*
// @exclude      *://threads.net/*
// @exclude      *://*.threads.net/*
// @exclude      *://reddit.com/*
// @exclude      *://*.reddit.com/*
// @exclude      *://instagram.com/*
// @exclude      *://*.instagram.com/*
// @exclude      *://facebook.com/*
// @exclude      *://*.facebook.com/*
// @exclude      *://fb.com/*
// @exclude      *://*.fb.com/*
// @exclude      *://fb.watch/*
// @exclude      *://*.fb.watch/*
// @exclude      *://pinterest.com/*
// @exclude      *://*.pinterest.com/*
// @exclude      *://pin.it/*
// @exclude      *://*.pin.it/*
// @exclude      *://dailymotion.com/*
// @exclude      *://*.dailymotion.com/*
// @exclude      *://dai.ly/*
// @exclude      *://*.dai.ly/*
// @exclude      *://tiktok.com/*
// @exclude      *://*.tiktok.com/*
// @exclude      *://t.me/*
// @exclude      *://*.t.me/*
// @exclude      *://telegram.me/*
// @exclude      *://*.telegram.me/*
// @exclude      *://weibo.com/*
// @exclude      *://*.weibo.com/*
// @exclude      *://weibo.cn/*
// @exclude      *://*.weibo.cn/*
// @exclude      *://xiaohongshu.com/*
// @exclude      *://*.xiaohongshu.com/*
// @exclude      *://xhslink.com/*
// @exclude      *://*.xhslink.com/*
// @exclude      *://csdn.net/*
// @exclude      *://*.csdn.net/*
// @exclude      *://zhihu.com/*
// @exclude      *://*.zhihu.com/*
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

/* ===== 移动端工具面板（MP）：把插件菜单收敛成「面板 + 名单项」，其余功能进悬浮面板 =====
   用法：脚本里的 GM_registerMenuCommand(...) 全部改成 MP.reg(...)，GM_unregisterMenuCommand(...) 改成 MP.unreg(...)。
   规则：
   - 标签里带「名单 / 白名单 / 黑名单」的条目必须留在插件菜单里，MP 直接注册到真实菜单；
   - 其余条目不再占用插件菜单，改为面板里的一行按钮（标签含「设置 / 面板 / 配置」的排进「设置」分区）；
   - 真实菜单只多出一项「⚙️ 工具面板」，点它开/关面板；面板可拖动、可关闭，位置与开关状态写 GM 存储。
   面板行直接复用原来菜单项的函数，脚本逻辑一行不动。 */
function __mkMPanel(key, titleText) {
  var ST = 'mp:' + key + ':';
  var entries = [];          // {id, label, fn, realId, inMenu}
  var host = null, shadow = null, listEl = null, secEls = {};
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

  /* ---------- 面板骨架 ---------- */
  function ensurePanel() {
    if (host && document.documentElement.contains(host)) return;
    host = document.createElement('div');
    host.id = 'mpanel-host-' + key;
    host.style.cssText = 'all:initial;position:fixed;z-index:2147483000;left:0;top:0;width:0;height:0;';
    (document.body || document.documentElement).appendChild(host);
    shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

    var style = document.createElement('style');
    style.textContent = [
      ':host{all:initial}',
      '.wrap{position:fixed;left:10px;right:10px;top:calc(12px + env(safe-area-inset-top,0px));',
      'max-width:420px;margin:0 auto;max-height:78vh;display:none;flex-direction:column;',
      'background:rgba(28,30,34,.96);color:#f2f3f5;border:1px solid rgba(255,255,255,.16);',
      'border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.45);overflow:hidden;',
      'font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;}',
      '.wrap.on{display:flex}',
      '.hd{display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(255,255,255,.07);',
      'cursor:move;touch-action:none;user-select:none;-webkit-user-select:none}',
      '.tt{flex:1;font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.x{width:30px;height:30px;line-height:28px;text-align:center;border-radius:8px;',
      'background:rgba(255,255,255,.1);font-size:17px;cursor:pointer}',
      '.bk{display:none;width:30px;height:30px;line-height:28px;text-align:center;border-radius:8px;',
      'background:rgba(255,255,255,.1);font-size:19px;cursor:pointer;margin-right:2px}',
      '.wrap.view .bk{display:block}',
      '.bd iframe{max-width:100%}',
      '.bd{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:8px 10px 12px}',
      '.sec{font-size:12px;color:#9aa4b2;margin:10px 2px 6px}',
      '.row{display:flex;flex-direction:column;gap:2px;width:100%;box-sizing:border-box;margin:0 0 6px;',
      'padding:10px 12px;min-height:44px;justify-content:center;text-align:left;',
      'background:rgba(255,255,255,.08);color:inherit;border:0;border-radius:9px;font:inherit;cursor:pointer}',
      '.row:active{background:rgba(255,255,255,.18)}',
      '.row .lb{font-size:14px}',
      '.row .ht{font-size:11px;color:#9aa4b2}',
      '.empty{padding:14px 4px;color:#9aa4b2;font-size:13px}',
      '.fab{position:fixed;right:12px;bottom:calc(96px + env(safe-area-inset-bottom,0px));width:44px;height:44px;',
      'border-radius:50%;background:rgba(0,0,0,.5);color:#fff;display:none;align-items:center;',
      'justify-content:center;font-size:20px;box-shadow:0 3px 10px rgba(0,0,0,.35);cursor:pointer;',
      'touch-action:manipulation;-webkit-tap-highlight-color:transparent}',
      '.fab.on{display:flex}',
    ].join('');
    shadow.appendChild(style);

    var wrap = document.createElement('div');
    wrap.className = 'wrap';
    var hd = document.createElement('div');
    hd.className = 'hd';
    var bk = document.createElement('div');
    bk.className = 'bk';
    bk.textContent = '‹';
    bk.title = '返回';
    var tt = document.createElement('div');
    tt.className = 'tt';
    tt.textContent = titleText || '工具面板';
    var x = document.createElement('div');
    x.className = 'x';
    x.textContent = '×';
    hd.appendChild(bk); hd.appendChild(tt); hd.appendChild(x);
    var bd = document.createElement('div');
    bd.className = 'bd';
    listEl = bd;
    wrap.appendChild(hd); wrap.appendChild(bd);
    shadow.appendChild(wrap);

    var fab = document.createElement('div');
    fab.className = 'fab';
    fab.textContent = '⚙️';
    shadow.appendChild(fab);

    x.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); close(); });
    bk.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); backToList(); });
    fab.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
    host.__wrap = wrap; host.__fab = fab; host.__tt = tt; host.__bk = bk;

    // 拖动：只认标题栏，松手写回位置
    var drag = null;
    function onDown(e) {
      var p = e.touches ? e.touches[0] : e;
      var r = wrap.getBoundingClientRect();
      drag = { dx: p.clientX - r.left, dy: p.clientY - r.top, moved: false };
      wrap.style.left = r.left + 'px';
      wrap.style.top = r.top + 'px';
      wrap.style.right = 'auto';
      wrap.style.margin = '0';
      if (e.cancelable) e.preventDefault();
    }
    function onMove(e) {
      if (!drag) return;
      var p = e.touches ? e.touches[0] : e;
      var w = wrap.offsetWidth, h = wrap.offsetHeight;
      var l = Math.max(4, Math.min(p.clientX - drag.dx, innerWidth - w - 4));
      var t = Math.max(4, Math.min(p.clientY - drag.dy, innerHeight - h - 4));
      wrap.style.left = l + 'px';
      wrap.style.top = t + 'px';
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

    applyPos();
  }

  function applyPos() {
    if (!host) return;
    var wrap = host.__wrap;
    if (!wrap) return;
    var pos = gget(ST + 'pos', null);
    if (pos && typeof pos.left === 'number' && typeof pos.top === 'number') {
      wrap.style.left = Math.max(4, pos.left) + 'px';
      wrap.style.top = Math.max(4, pos.top) + 'px';
      wrap.style.right = 'auto';
      wrap.style.margin = '0';
    }
  }

  /* ---------- 渲染 ---------- */
  function render() {
    if (!host || !listEl) return;
    while (listEl.firstChild) listEl.removeChild(listEl.firstChild);
    var groups = [{ name: '设置', re: /设置|面板|配置|选项/ }, { name: '操作', re: null }];
    var shown = 0;
    for (var g = 0; g < groups.length; g++) {
      var rows = [];
      for (var i = 0; i < entries.length; i++) {
        var e = entries[i];
        if (e.inMenu) continue;                       // 留在菜单里的名单项不重复进面板
        var hit = groups[g].re ? groups[g].re.test(e.label) : !groups[0].re.test(e.label);
        if (hit) rows.push(e);
      }
      if (!rows.length) continue;
      var sec = document.createElement('div');
      sec.className = 'sec';
      sec.textContent = groups[g].name;
      listEl.appendChild(sec);
      for (var j = 0; j < rows.length; j++) {
        listEl.appendChild(makeRow(rows[j]));
        shown++;
      }
    }
    if (!shown) {
      var em = document.createElement('div');
      em.className = 'empty';
      em.textContent = '这个脚本没有需要放进面板的功能';
      listEl.appendChild(em);
    }
  }

  function makeRow(e) {
    var b = document.createElement('button');
    b.className = 'row';
    b.type = 'button';
    var raw = String(e.label).trim();
    var main = raw, hint = '';
    var m = raw.match(/^(.*?)[：:]\s*(\S[^：:]{0,24})$/);
    if (m) { main = m[1].trim() || raw; hint = m[2].trim(); }
    var lb = document.createElement('span');
    lb.className = 'lb';
    lb.textContent = main;
    b.appendChild(lb);
    // 标签里的状态尾巴（如「切换本站接管状态：已接管」）单独一行显示，便于看状态
    if (hint) {
      var ht = document.createElement('span');
      ht.className = 'ht';
      ht.textContent = hint;
      b.appendChild(ht);
    }
    b.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      Promise.resolve().then(function () { return e.fn(); }).catch(function (err) { try { console.warn('[MP]', e.label, err); } catch (_) {} });
      setTimeout(render, 60);                        // 动作可能改了状态文案，稍后刷新
    });
    return b;
  }

  /* ---------- 内嵌视图：把脚本自己的设置面板整块搬进本面板 ---------- */
  var viewEl = null;

  /** 把外部面板元素挂进面板主体（重置定位/尺寸/边框，隐藏它自己的标题与关闭键） */
  function view(title, el, opts) {
    ensurePanel();
    if (!el) return false;
    opts = opts || {};
    try {
      (opts.hide || []).forEach(function (sel) {
        var nodes = el.querySelectorAll(sel);
        for (var i = 0; i < nodes.length; i++) nodes[i].style.setProperty('display', 'none', 'important');
      });
      [['position', 'static'], ['max-height', 'none'], ['min-height', '0'], ['height', 'auto'],
       ['width', '100%'], ['max-width', '100%'], ['min-width', '0'], ['margin', '0'],
       ['border', '0'], ['border-radius', '0'], ['box-shadow', 'none'], ['background', 'transparent'],
       ['color', 'inherit'], ['z-index', 'auto'], ['overflow', 'visible'], ['display', 'block'],
       ['left', 'auto'], ['right', 'auto'], ['top', 'auto'], ['bottom', 'auto'], ['inset', 'auto'],
       ['transform', 'none'], ['backdrop-filter', 'none'], ['flex', 'none']
      ].forEach(function (p) { try { el.style.setProperty(p[0], p[1], 'important'); } catch (e) {} });
      while (listEl.firstChild) listEl.removeChild(listEl.firstChild);
      listEl.appendChild(el);
    } catch (e) {
      try { console.warn('[MP] view', e); } catch (_) {}
      return false;
    }
    viewEl = el;
    host.__tt.textContent = title || '设置';
    host.__wrap.classList.add('view', 'on');
    host.__fab.classList.remove('on');
    gset(ST + 'on', true);
    return true;
  }

  function backToList() {
    viewEl = null;
    if (host && host.__tt) host.__tt.textContent = titleText || '工具面板';
    if (host && host.__wrap) host.__wrap.classList.remove('view');
    render();
  }

  /* ---------- 开关 ---------- */
  function open() {
    ensurePanel();
    render();
    host.__wrap.classList.add('on');
    host.__fab.classList.remove('on');
    gset(ST + 'on', true);
  }
  function close() {
    if (host) { host.__wrap.classList.remove('on'); }
    gset(ST + 'on', false);
    if (viewEl) backToList();
  }
  function toggle() {
    if (host && host.__wrap.classList.contains('on')) close(); else open();
  }

  /* ---------- 菜单接管 ---------- */
  function reg(label, fn) {
    var id = 'mp' + (++seq);
    var inMenu = isMenuBound(label);
    var realId = null;
    if (inMenu && realReg) {
      try { realId = realReg(label, fn); } catch (e) { try { realId = realReg(label, fn, ''); } catch (e2) {} }
    }
    entries.push({ id: id, label: String(label), fn: fn, realId: realId, inMenu: inMenu });
    if (host && host.__wrap && host.__wrap.classList.contains('on')) render();
    return id;
  }

  function unreg(id) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].id !== id) continue;
      var e = entries[i];
      if (e.realId !== null && realUnreg) { try { realUnreg(e.realId); } catch (_) {} }
      entries.splice(i, 1);
      if (host && host.__wrap && host.__wrap.classList.contains('on')) render();
      return true;
    }
    return false;
  }

  // 真实菜单里的唯一入口：「⚙️ 工具面板」
  if (realReg) {
    try { realReg('⚙️ 工具面板', function () { toggle(); }); } catch (e) {}
  }

  var api = {
    reg: reg, unreg: unreg, open: open, close: close, toggle: toggle, render: render,
    view: view, back: backToList, isView: function () { return !!viewEl; },
    list: function () { return entries.slice(); },
    hasMenu: !!realReg
  };

  // 没有插件菜单可用时给个悬浮入口，保证面板还能打开（有菜单就不加，避免遮挡页面）
  if (!realReg) {
    var boot = function () {
      ensurePanel();
      host.__fab.classList.add('on');
      if (gget(ST + 'on', false)) open();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
    else boot();
  } else if (gget(ST + 'on', false)) {
    var boot2 = function () { open(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot2, { once: true });
    else boot2();
  }

  return api;
}

var MP = __mkMPanel('edgedl', 'EdgeDL 工具面板');


/* ==== 本地化内嵌依赖（开始） ==== */
/* 下载器图标：原 @resource 指向原作者仓库，现改为内嵌 data URI，零外部请求 */
const INLINE_ICONS = {
    icon_idm: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz48IS0tIFVwbG9hZGVkIHRvOi' +
      'BTVkcgUmVwbywgd3d3LnN2Z3JlcG8uY29tLCBHZW5lcmF0b3I6IFNWRyBSZXBvIE1peGVyIFRvb2xzIC0tPg0KPHN2ZyB3aWR0aD' +
      '0iNjRweCIgaGVpZ2h0PSI2NHB4IiB2aWV3Qm94PSIwIDAgMTkyIDE5MiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3' +
      'ZnIiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCAxOTIgMTkyIiB4bWw6c3BhY2U9InByZXNlcnZlIj48cGF0aCBkPS' +
      'JNNDUuOSA4OC4yYzAgMS4yLS43IDIuMS0xLjkgMi4zLTEzLjIgMi45LTIyLjUgMTQuOC0yMiAyOCAuMyA3LjQgMy44IDE0LjQgOS' +
      '4zIDE5LjQgNS44IDUuMiAxMi44IDcgMjAuNCA2LjkgMTAtLjEgMjAuMiAwIDMwLjQgMGg1OC4zYzguNyAwIDE2LjEtMi4zIDIyLj' +
      'EtOC44IDUuNC01LjggOC40LTE0IDcuMy0yMS45LTEuNC0xMC41LTkuNS0xOS42LTIwLjQtMjIuNi0xLjItLjMtMS45LTEuNS0xLj' +
      'ctMi41LjYtNC41IDEuMi0xNC4yLTQuNS0yMy45LTguMy0xNC0yMi43LTE2LjktMjUtMTcuMy0xMi45LTIuMy0yMi42IDMtMjUgNC' +
      '4zLTkuNCA1LjUtMTMuOCAxMy41LTE1LjcgMTgtLjUgMS40LTIuMSAxLjktMy40IDEuMi01LjQtMy4zLTEyLjEtMy43LTE3LjctMS' +
      '4yLTYuNiAzLTEwLjggMTAuMy0xMC41IDE4LjF6bTU1LjgtNy43djI5LjNMMTE0IDk3LjVsLTEyLjMgMTIuMy0xMi4zLTEyLjNtLT' +
      'UuMiAyNy43aDM1IiBzdHlsZT0iZmlsbDpub25lO3N0cm9rZTojMDAwMDAwO3N0cm9rZS13aWR0aDoxMjtzdHJva2UtbGluZWNhcD' +
      'pyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6MTAiLz48L3N2Zz4=',
    icon_idm_plus: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz48IS0tIFVwbG9hZGVkIHRvOi' +
      'BTVkcgUmVwbywgd3d3LnN2Z3JlcG8uY29tLCBHZW5lcmF0b3I6IFNWRyBSZXBvIE1peGVyIFRvb2xzIC0tPg0KPHN2ZyB3aWR0aD' +
      '0iNjRweCIgaGVpZ2h0PSI2NHB4IiB2aWV3Qm94PSIwIDAgMTkyIDE5MiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3' +
      'ZnIiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCAxOTIgMTkyIiB4bWw6c3BhY2U9InByZXNlcnZlIj48cGF0aCBkPS' +
      'JNNDQuNyAxMDAuM2MwIDEuMS0uNyAyLTEuOCAyLjItMTIuNSAyLjctMjEuNCAxNC4xLTIwLjkgMjYuNi4zIDcgMy42IDEzLjcgOC' +
      '44IDE4LjQgNS41IDQuOSAxMi4xIDYuNiAxOS40IDYuNSA5LjUtLjEgMTkuMiAwIDI4LjggMGg1NS4zYzguMiAwIDE1LjMtMi4yID' +
      'IxLTguMyA1LjEtNS41IDcuOS0xMy4zIDYuOS0yMC44LTEuMy05LjktOS0xOC42LTE5LjQtMjEuNS0xLjEtLjMtMS44LTEuNC0xLj' +
      'YtMi40LjYtNC4zIDEuMS0xMy41LTQuMy0yMi43LTcuOC0xMy4zLTIxLjYtMTYuMS0yMy43LTE2LjUtMTIuMi0yLjEtMjEuNCAyLj' +
      'ktMjMuNiA0LjItOC45IDUuMi0xMy4xIDEyLjgtMTQuOSAxNy4xLS41IDEuMy0yIDEuOC0zLjIgMS4xLTUuMS0zLjEtMTEuNC0zLj' +
      'UtMTYuOC0xLjEtNi4zIDMtMTAuMyA5LjktMTAgMTcuMnpNMTU0LjkgMzh2MzAuMW0tMTUtMTVIMTcwTTk3LjYgOTN2MjcuOWwxMS' +
      '44LTExLjctMTEuOCAxMS43TDg2IDEwOS4ybS00LjQgMjYuM2gzMiIgc3R5bGU9ImZpbGw6bm9uZTtzdHJva2U6IzAwMDAwMDtzdH' +
      'Jva2Utd2lkdGg6MTI7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0Oj' +
      'EwIi8+PC9zdmc+',
    icon_adm: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz48IS0tIFVwbG9hZGVkIHRvOi' +
      'BTVkcgUmVwbywgd3d3LnN2Z3JlcG8uY29tLCBHZW5lcmF0b3I6IFNWRyBSZXBvIE1peGVyIFRvb2xzIC0tPg0KPHN2ZyB3aWR0aD' +
      '0iNjRweCIgaGVpZ2h0PSI2NHB4IiB2aWV3Qm94PSIwIDAgNDggNDgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zy' +
      'I+PGRlZnM+PHN0eWxlPi5he2ZpbGw6bm9uZTtzdHJva2U6IzAwMDAwMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZW' +
      'pvaW46cm91bmQ7fTwvc3R5bGU+PC9kZWZzPjxwb2x5bGluZSBjbGFzcz0iYSIgcG9pbnRzPSIyOS4zNCAzMy4wNCAzNC41OSAzOS' +
      '43NSA0My41IDI4LjM3IDM4LjI2IDI4LjM3IDM4LjI2IDE3LjIxIDMwLjkyIDE3LjIxIDMwLjkyIDIzLjg0Ii8+PHBvbHlsaW5lIG' +
      'NsYXNzPSJhIiBwb2ludHM9IjE4Ljk1IDIxLjU1IDE3LjA4IDIxLjU1IDE3LjA4IDEwLjM5IDkuNzQgMTAuMzkgOS43NCAyMS41NS' +
      'A0LjUgMjEuNTUgMTMuNDEgMzIuOTMgMTYuMDggMjkuNTIiLz48cG9seWdvbiBjbGFzcz0iYSIgcG9pbnRzPSIyOS4yMiAyMy44NC' +
      'AyOS4yMiA4LjI1IDE4Ljk1IDguMjUgMTguOTUgMjMuODQgMTEuNjMgMjMuODQgMjQuMDkgMzkuNzUgMzYuNTQgMjMuODQgMjkuMj' +
      'IgMjMuODQiLz48L3N2Zz4=',
    icon_abdm: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCAyMjggMjI4IiBmaWxsPS' +
      'Jub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogICAgPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbG' +
      'lwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMjcuNzI4IDQuMjM3MDRDMTI3LjcyOCAxLjg5Njk5IDEyNS45MiAwIDEyMy42OSAwSDEwNC' +
      '4zMUMxMDIuMDggMCAxMDAuMjcyIDEuODk2OTkgMTAwLjI3MiA0LjIzNzA0Vjg0Ljc0MDhDMTAwLjI3MiA4Ny4wODA4IDk4LjQ2ND' +
      'MgODguOTc3OCA5Ni4yMzQ0IDg4Ljk3NzhIODkuNTQ0OEM4Ni4yNjA3IDg4Ljk3NzggODQuMzUwMyA5Mi44NzMyIDg2LjI1OTIgOT' +
      'UuNjc3NkwxMTAuNzE0IDEzMS42MDZDMTEyLjMyNSAxMzMuOTcxIDExNS42NzUgMTMzLjk3MSAxMTcuMjg2IDEzMS42MDZMMTQxLj' +
      'c0MSA5NS42Nzc2QzE0My42NSA5Mi44NzMyIDE0MS43MzkgODguOTc3OCAxMzguNDU1IDg4Ljk3NzhIMTMxLjc2NkMxMjkuNTM2ID' +
      'g4Ljk3NzggMTI3LjcyOCA4Ny4wODA4IDEyNy43MjggODQuNzQwOFY0LjIzNzA0Wk04LjY3NzY5IDE1Ny42MjZDMi45NDg2OSAxND' +
      'MuNzk1IDAgMTI4Ljk3MSAwIDExNEgzNC4yMDYzQzQ2LjU2ODQgMTE0IDU2LjE5OCAxMjQuMzkyIDYwLjkyODcgMTM1LjgxM0M2My' +
      '43OTMyIDE0Mi43MjggNjcuOTkxOSAxNDkuMDEyIDczLjI4NDcgMTU0LjMwNUM3OC41Nzc4IDE1OS41OTggODQuODYxNSAxNjMuNz' +
      'k3IDkxLjc3NyAxNjYuNjYxQzk4LjY5MjYgMTY5LjUyNiAxMDYuMTA1IDE3MSAxMTMuNTkgMTcxQzEyMS4wNzUgMTcxIDEyOC40OD' +
      'cgMTY5LjUyNiAxMzUuNDAzIDE2Ni42NjFDMTQyLjMxOCAxNjMuNzk3IDE0OC42MDIgMTU5LjU5OCAxNTMuODk1IDE1NC4zMDVDMT' +
      'U5LjE4OCAxNDkuMDEyIDE2My4zODcgMTQyLjcyOCAxNjYuMjUxIDEzNS44MTNDMTcwLjk4MiAxMjQuMzkyIDE4MC42MTEgMTE0ID' +
      'E5Mi45NzQgMTE0SDIyOEMyMjggMTI4Ljk3MSAyMjUuMDUxIDE0My43OTUgMjE5LjMyMiAxNTcuNjI2QzIxMy41OTMgMTcxLjQ1Ny' +
      'AyMDUuMTk2IDE4NC4wMjQgMTk0LjYxIDE5NC42MUMxODQuMDI0IDIwNS4xOTYgMTcxLjQ1NyAyMTMuNTkzIDE1Ny42MjYgMjE5Lj' +
      'MyMkMxNDMuNzk1IDIyNS4wNTEgMTI4Ljk3MSAyMjggMTE0IDIyOEM5OS4wMjk0IDIyOCA4NC4yMDUzIDIyNS4wNTEgNzAuMzc0Mi' +
      'AyMTkuMzIyQzU2LjU0MzEgMjEzLjU5MyA0My45NzU2IDIwNS4xOTYgMzMuMzg5OCAxOTQuNjFDMjIuODA0IDE4NC4wMjQgMTQuND' +
      'A2OCAxNzEuNDU3IDguNjc3NjkgMTU3LjYyNlpNNTUuOTE2MSAyNC43NTM3QzUyLjg0OTkgMjcuMjIyNSA1Mi4zMjU5IDMxLjc1OT' +
      'kgNTQuNzQ1OSAzNC44ODgyQzU3LjE2NTggMzguMDE2NSA2MS42MTMzIDM4LjU1MSA2NC42Nzk2IDM2LjA4MjJMNzUuMDg5NSAyNy' +
      '43MDAzQzc4LjE1NTggMjUuMjMxNCA3OC42Nzk3IDIwLjY5NCA3Ni4yNTk4IDE3LjU2NThDNzMuODM5OCAxNC40Mzc1IDY5LjM5Mj' +
      'QgMTMuOTAyOSA2Ni4zMjYxIDE2LjM3MThMNTUuOTE2MSAyNC43NTM3Wk0xNzMuMjI0IDI0Ljc1MzdDMTc2LjI5IDI3LjIyMjUgMT' +
      'c2LjgxNCAzMS43NTk5IDE3NC4zOTQgMzQuODg4MkMxNzEuOTc0IDM4LjAxNjUgMTY3LjUyNyAzOC41NTEgMTY0LjQ2IDM2LjA4Mj' +
      'JMMTU0LjA1IDI3LjcwMDNDMTUwLjk4NCAyNS4yMzE0IDE1MC40NiAyMC42OTQgMTUyLjg4IDE3LjU2NThDMTU1LjMgMTQuNDM3NS' +
      'AxNTkuNzQ4IDEzLjkwMjkgMTYyLjgxNCAxNi4zNzE4TDE3My4yMjQgMjQuNzUzN1pNMjEuNTgwMSA4My44NTVDMTcuOTQ2MyA4Mi' +
      '4zOTMxIDE2LjE2MiA3OC4yMDI2IDE3LjU5NSA3NC40OTUzTDIyLjQ1OTcgNjEuOTA4OUMyMy44OTI2IDU4LjIwMTYgMjguMDAwMS' +
      'A1Ni4zODEzIDMxLjYzMzkgNTcuODQzMkMzNS4yNjc4IDU5LjMwNTEgMzcuMDUyIDYzLjQ5NTYgMzUuNjE5MSA2Ny4yMDI5TDMwLj' +
      'c1NDMgNzkuNzg5M0MyOS4zMjE0IDgzLjQ5NjYgMjUuMjE0IDg1LjMxNjkgMjEuNTgwMSA4My44NTVaTTIxMS41NDUgNzQuNDk1M0' +
      'MyMTIuOTc4IDc4LjIwMjYgMjExLjE5NCA4Mi4zOTMxIDIwNy41NiA4My44NTVDMjAzLjkyNiA4NS4zMTY5IDE5OS44MTkgODMuND' +
      'k2NiAxOTguMzg2IDc5Ljc4OTNMMTkzLjUyMSA2Ny4yMDI5QzE5Mi4wODggNjMuNDk1NiAxOTMuODcyIDU5LjMwNTEgMTk3LjUwNi' +
      'A1Ny44NDMyQzIwMS4xNCA1Ni4zODEzIDIwNS4yNDcgNTguMjAxNiAyMDYuNjggNjEuOTA4OUwyMTEuNTQ1IDc0LjQ5NTNaIiBmaW' +
      'xsPSJ1cmwoI3BhaW50MF9saW5lYXJfOV84OCkiLz4KICAgIDxwYXRoIGQ9Ik0xOTQuNjEgMTk0LjYxQzE3My4yMzEgMjE1Ljk4OS' +
      'AxNDQuMjM0IDIyOCAxMTQgMjI4QzgzLjc2NTEgMjI4IDU0Ljc2ODggMjE1Ljk4OSAzMy4zODk2IDE5NC42MUM0NS40MDI1IDE4Mi' +
      '41OTcgNjQuODMzNiAxODMuMjgzIDgwLjM3NDYgMTkwLjE0NUM5MC44NjggMTk0Ljc3OSAxMDIuMzA3IDE5Ny4yMzkgMTE0IDE5Ny' +
      '4yMzlDMTI1LjY5MyAxOTcuMjM5IDEzNy4xMzIgMTk0Ljc3OSAxNDcuNjI1IDE5MC4xNDVDMTYzLjE2NiAxODMuMjgzIDE4Mi41OT' +
      'cgMTgyLjU5NyAxOTQuNjEgMTk0LjYxWiIgZmlsbD0iYmxhY2siIGZpbGwtb3BhY2l0eT0iMC4yNSIvPgogICAgPGRlZnM+CiAgIC' +
      'AgICAgPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzlfODgiIHgxPSIyMzcuNzkyIiB5MT0iMTA5LjMxNSIgeDI9Ii' +
      '03Ljk4NjA2IiB5Mj0iMTA5LjMxNSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICAgICAgICA8c3RvcCBzdG' +
      '9wLWNvbG9yPSIjQzYzMUZGIi8+CiAgICAgICAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzREQzRGRSIvPgogIC' +
      'AgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+Cjwvc3ZnPgo=',
    icon_fdm: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjIxOCAxOTIgMTEwMSAxMTU1Ii' +
      'BmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHJvbGU9ImltZyIgYXJpYS1sYWJlbD0iSWNvbi' +
      'I+CiAgPHBhdGggZD0iTSA4ODYgMjQwIEwgODQ4IDIyNCBMIDgxOCAyMTcgTCA4MDIgMjE2IEwgMjQyIDIxNyBMIDI0MiA4MDYgTC' +
      'AyNDYgODQwIEwgMjUzIDg2MyBMIDI2NiA4OTIgTCAyOTcgOTQwIEwgMzQ1IDk5NCBMIDQxNSAxMDYxIEwgNDE4IDEwNjEgTCA0MT' +
      'ggMTA1OSBMIDQwMCAxMDMzIEwgMzg2IDEwMDMgTCAzNzQgOTU5IEwgMzc0IDM1NSBMIDM3NiAzNTMgTCA5MzkgMzU0IEwgOTY4ID' +
      'M2MSBMIDEwMDMgMzc3IEwgMTAzOCAzOTkgTCAxMDc4IDQzMSBMIDEwNjggNDE3IEwgMTAwMSAzNDEgTCA5NTMgMjkxIEwgOTE1ID' +
      'I1OSBaIiBmaWxsPSIjMDk0NTU3IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4KICA8cGF0aCBkPSJNIDM3OCAzNTkgTCAzNzggOTUwIE' +
      'wgMzgyIDk4MSBMIDM4NSA5ODQgTCAzOTIgMTAwNyBMIDQwMSAxMDIxIEwgNDAxIDEwMjUgTCA0MDQgMTAyNyBMIDQwNSAxMDMyIE' +
      'wgNDE3IDEwNTEgTCA0MjAgMTA1MiBMIDQyNCAxMDYxIEwgNDMwIDEwNjcgTCA0MzAgMTA3MCBMIDQzNiAxMDc3IEwgNDM2IDEwOD' +
      'IgTCA0NDggMTA5NyBMIDUwMSAxMTUxIEwgNTc2IDEyMjAgTCA1ODAgMTIyMSBMIDU4MCAxMjE4IEwgNTY3IDExOTcgTCA1NjcgMT' +
      'E5MiBMIDU2NCAxMTkwIEwgNTU4IDExNzUgTCA1NTggMTE2OSBMIDU1NSAxMTY3IEwgNTUxIDExNDUgTCA1NDggMTE0MCBMIDU0OC' +
      'AxMTI2IEwgNTQ1IDExMTkgTCA1NDUgOTg5IEwgNTQ5IDk4NCBMIDgzMCA5ODMgTCA4MzMgOTg2IEwgODMzIDExMDggTCA4MzYgMT' +
      'EwOCBMIDkwNiAxMDY1IEwgOTQ1IDEwNDQgTCA5NjcgMTAyOCBMIDEwMjUgOTk2IEwgMTAzOCA5ODYgTCAxMDQxIDk4NiBMIDEwND' +
      'UgOTgxIEwgMTA1MCA5ODEgTCAxMDUyIDk3OCBMIDEwOTYgOTUyIEwgMTEwMSA5NTEgTCAxMTA3IDk0NSBMIDExMTAgOTQ1IEwgMT' +
      'ExMiA5NDIgTCAxMTk1IDg5NCBMIDExOTUgODkxIEwgMTE4OSA4ODkgTCAxMTc1IDg3OCBMIDExNjMgODcxIEwgMTE1NyA4NzEgTC' +
      'AxMTU2IDg2NiBMIDExMzUgODU1IEwgMTA5NSA4MjcgTCAxMDkxIDgyNyBMIDEwNzQgODE0IEwgMTA1NyA4MDYgTCAxMDUzIDgwMS' +
      'BMIDEwMTUgNzc5IEwgMTAwOSA3NzMgTCAxMDA0IDc3MiBMIDk2NyA3NDcgTCA5NTkgNzQ0IEwgOTU4IDc0MSBMIDk1MyA3NDAgTC' +
      'A5MzMgNzI1IEwgODc2IDY5MSBMIDgzNiA2NjQgTCA4MzMgNjY0IEwgODMzIDc5NyBMIDgzMSA3OTkgTCA1NTIgODAwIEwgNTQ2ID' +
      'c5NyBMIDU0NSA1NDEgTCA1NTAgNTM1IEwgMTEwOSA1MzYgTCAxMTU3IDU0OCBMIDExNTkgNTUxIEwgMTE3OSA1NTggTCAxMjE1ID' +
      'U4MSBMIDExOTEgNTUwIEwgMTEyOSA0ODAgTCAxMTA2IDQ1OSBMIDExMDEgNDU5IEwgMTA5NiA0NTUgTCAxMDk1IDQ1MiBMIDEwNT' +
      'EgNDE0IEwgMTA0OCA0MTQgTCAxMDE1IDM4OSBMIDk5OCAzNzkgTCA5ODYgMzc2IEwgOTgyIDM3MiBMIDk3MCAzNjkgTCA5NjcgMz' +
      'Y2IEwgOTQ5IDM2MyBMIDk0NSAzNjAgWiIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1ydWxlPSJldmVub2RkIi8+CiAgPHBhdGggZD0iTS' +
      'A1NTEgNTQwIEwgNTUxIDc5NCBMIDgyNiA3OTUgTCA4MjkgNzkzIEwgODI5IDY2MiBMIDgzMSA2NTkgTCA4MzUgNjU5IEwgOTIzID' +
      'cxNiBMIDk1OCA3MzYgTCAxMDAzIDc2NyBMIDEwMTYgNzczIEwgMTIwMiA4OTEgTCAxMTk4IDg5NyBMIDExMDUgOTUxIEwgMTA0MS' +
      'A5OTEgTCAxMDA5IDEwMDggTCA5ODQgMTAyNSBMIDkxMiAxMDY2IEwgOTA1IDEwNzIgTCA4NTYgMTEwMSBMIDg0OCAxMTA0IEwgOD' +
      'M0IDExMTQgTCA4MjkgMTExMCBMIDgyOSA5OTAgTCA4MjcgOTg4IEwgNTUxIDk4OCBMIDU1MCAxMTE3IEwgNTUzIDExMjYgTCA1NT' +
      'MgMTEzOSBMIDU3MCAxMTk1IEwgNTc5IDEyMTEgTCA2MDQgMTI0NiBMIDYwNSAxMjUxIEwgNjMyIDEyNzcgTCA2NjMgMTI5OCBMID' +
      'Y4OCAxMzA5IEwgNzA2IDEzMTUgTCA3MTIgMTMxNSBMIDcxNyAxMzE4IEwgNzI3IDEzMTggTCA3MzIgMTMyMSBMIDc1MSAxMzIxIE' +
      'wgNzU3IDEzMjMgTCAxMjk0IDEzMjIgTCAxMjk1IDc1NSBMIDEyOTIgNzQyIEwgMTI5MiA3MjYgTCAxMjg5IDcyMSBMIDEyODkgNz' +
      'EyIEwgMTI4NSA3MDUgTCAxMjgyIDY4OSBMIDEyNzAgNjU5IEwgMTI0NyA2MTYgTCAxMjI4IDU5OCBMIDExOTIgNTcwIEwgMTE1Ni' +
      'A1NTMgTCAxMTQyIDU1MCBMIDExMzcgNTQ3IEwgMTEzMSA1NDcgTCAxMTI2IDU0NCBMIDExMTYgNTQ0IEwgMTExMCA1NDEgTCAxMD' +
      'kxIDU0MSBMIDEwODIgNTM5IFoiIGZpbGw9IiMwRkNDRTciIGZpbGwtcnVsZT0iZXZlbm9kZCIvPgo8L3N2Zz4=',
    icon_edge: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz48IS0tIFVwbG9hZGVkIHRvOi' +
      'BTVkcgUmVwbywgd3d3LnN2Z3JlcG8uY29tLCBHZW5lcmF0b3I6IFNWRyBSZXBvIE1peGVyIFRvb2xzIC0tPgo8c3ZnIHdpZHRoPS' +
      'I2NHB4IiBoZWlnaHQ9IjY0cHgiIHZpZXdCb3g9IjAgMCAyNzYwMCAyNzYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMD' +
      'Avc3ZnIj48bGluZWFyR3JhZGllbnQgaWQ9IkEiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIi8+PGxpbmVhckdyYWRpZW' +
      '50IGlkPSJCIiB4MT0iNjg3MCIgeDI9IjI0NzA0IiB5MT0iMTg3MDUiIHkyPSIxODcwNSIgaHJlZj0iI0EiPjxzdG9wIG9mZnNldD' +
      '0iMCIgc3RvcC1jb2xvcj0iIzBjNTlhNCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzExNGE4YiIvPjwvbGluZWFyR3' +
      'JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJDIiB4MT0iMTYyNzIiIHgyPSI1MTMzIiB5MT0iMTA5NjgiIHkyPSIyMzEwMiIgaH' +
      'JlZj0iI0EiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzFiOWRlMiIvPjxzdG9wIG9mZnNldD0iLjE2IiBzdG9wLWNvbG' +
      '9yPSIjMTU5NWRmIi8+PHN0b3Agb2Zmc2V0PSIuNjciIHN0b3AtY29sb3I9IiMwNjgwZDciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3' +
      'AtY29sb3I9IiMwMDc4ZDQiLz48L2xpbmVhckdyYWRpZW50PjxyYWRpYWxHcmFkaWVudCBpZD0iRCIgY3g9IjE2NzIwIiBjeT0iMT' +
      'g3NDciIHI9Ijk1MzgiIGhyZWY9IiNBIj48c3RvcCBvZmZzZXQ9Ii43MiIgc3RvcC1vcGFjaXR5PSIwIi8+PHN0b3Agb2Zmc2V0PS' +
      'IuOTUiIHN0b3Atb3BhY2l0eT0iLjUzIi8+PHN0b3Agb2Zmc2V0PSIxIi8+PC9yYWRpYWxHcmFkaWVudD48cmFkaWFsR3JhZGllbn' +
      'QgaWQ9IkUiIGN4PSI3MTMwIiBjeT0iMTk4NjYiIHI9IjE0MzI0IiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KC4xNDg0MyAtLj' +
      'k4ODkyIC43OTY4OCAuMTE5NiAtODc1OSAyNTU0MikiIGhyZWY9IiNBIj48c3RvcCBvZmZzZXQ9Ii43NiIgc3RvcC1vcGFjaXR5PS' +
      'IwIi8+PHN0b3Agb2Zmc2V0PSIuOTUiIHN0b3Atb3BhY2l0eT0iLjUiLz48c3RvcCBvZmZzZXQ9IjEiLz48L3JhZGlhbEdyYWRpZW' +
      '50PjxyYWRpYWxHcmFkaWVudCBpZD0iRiIgY3g9IjI1MjMiIGN5PSI0NjgwIiByPSIyMDI0MyIgZ3JhZGllbnRUcmFuc2Zvcm09Im' +
      '1hdHJpeCgtLjAzNzE1IC45OTkzMSAtMi4xMjgzNiAtLjA3OTEzIDEzNTc5IDM1MzApIiBocmVmPSIjQSI+PHN0b3Agb2Zmc2V0PS' +
      'IwIiBzdG9wLWNvbG9yPSIjMzVjMWYxIi8+PHN0b3Agb2Zmc2V0PSIuMTEiIHN0b3AtY29sb3I9IiMzNGMxZWQiLz48c3RvcCBvZm' +
      'ZzZXQ9Ii4yMyIgc3RvcC1jb2xvcj0iIzJmYzJkZiIvPjxzdG9wIG9mZnNldD0iLjMxIiBzdG9wLWNvbG9yPSIjMmJjM2QyIi8+PH' +
      'N0b3Agb2Zmc2V0PSIuNjciIHN0b3AtY29sb3I9IiMzNmM3NTIiLz48L3JhZGlhbEdyYWRpZW50PjxyYWRpYWxHcmFkaWVudCBpZD' +
      '0iRyIgY3g9IjI0MjQ3IiBjeT0iNzc1OCIgcj0iOTczNCIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCguMjgxMDkgLjk1OTY4IC' +
      '0uNzgzNTMgLjIyOTQ5IDI0NTEwIC0xNjI5MikiIGhyZWY9IiNBIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM2NmViNm' +
      'UiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM2NmViNmUiIHN0b3Atb3BhY2l0eT0iMCIvPjwvcmFkaWFsR3JhZGllbn' +
      'Q+PHBhdGggaWQ9IkgiIGQ9Ik0yNDEwNSAyMDA1M2E5MzQ1IDkzNDUgMCAwMS0xMDUzIDQ3MiAxMDIwMiAxMDIwMiAwIDAxLTM1OT' +
      'AgNjQ2Yy00NzMyIDAtODg1NS0zMjU1LTg4NTUtNzQzMiAwLTExNzUgNjgwLTIxOTMgMTY0My0yNzI5LTQyODAgMTgwLTUzODAgND' +
      'Y0MC01MzgwIDcyNTMgMCA3Mzg3IDY4MTAgODEzNyA4Mjc2IDgxMzcgNzkxIDAgMTk4NC0yMzAgMjcwNC00NTZsMTMwLTQ0YTEyOD' +
      'M0IDEyODM0IDAgMDA2NjYwLTUyODJjMjIwLTM1MC0xNjgtNzU3LTUzNS01NjV6Ii8+PHBhdGggaWQ9IkkiIGQ9Ik0xMTU3MSAyNT' +
      'E0MWE3OTEzIDc5MTMgMCAwMS0yMjczLTIxMzcgODE0NSA4MTQ1IDAgMDEtMTUxNC00NzQwIDgwOTMgODA5MyAwIDAxMzA5My02Mz' +
      'k1IDgwODIgODA4MiAwIDAxMTM3My04NTljMzEyLTE0OCA4NDYtNDE0IDE1NTQtNDA0YTMyMzYgMzIzNiAwIDAxMjU2OSAxMjk3ID' +
      'MxODQgMzE4NCAwIDAxNjM2IDE4NjZjMC0yMSAyNDQ2LTc5NjAtODAwNS03OTYwLTQzOTAgMC04MDA0IDQxNjYtODAwNCA3ODIwID' +
      'AgMjMxOSA1MzggNDE3MCAxMjEyIDU2MDRhMTI4MzMgMTI4MzMgMCAwMDc2ODQgNjc1NyAxMjc5NSAxMjc5NSAwIDAwMzkwOCA2MT' +
      'BjMTQxNCAwIDI3NzQtMjMzIDQwNDUtNjU2YTc1NzUgNzU3NSAwIDAxLTYyNzgtODAzeiIvPjxwYXRoIGlkPSJKIiBkPSJNMTYyMz' +
      'EgMTU4ODZjLTgwIDEwNS0zMzAgMjUwLTMzMCA1NjYgMCAyNjAgMTcwIDUxMiA0NzIgNzIzIDE0MzggMTAwMyA0MTQ5IDg2OCA0MT' +
      'U2IDg2OGE1OTU0IDU5NTQgMCAwMDMwMjctODM5IDYxNDcgNjE0NyAwIDAwMTEzMy04NTAgNjE4MCA2MTgwIDAgMDAxOTEwLTQ0Mz' +
      'djMjYtMjI0Mi03OTYtMzczMi0xMTMzLTQzOTItMjEyMC00MTQxLTY2OTQtNjUyNS0xMTY2OC02NTI1LTcwMTEgMC0xMjcwMyA1Nj' +
      'M1LTEyNzk4IDEyNjIwIDQ3LTM2NTQgMzY3OS02NjA1IDc5OTYtNjYwNSAzNTAgMCAyMzQ2IDM0IDQyMDAgMTAwNyAxNjM0IDg1OC' +
      'AyNDkwIDE4OTQgMzA4NiAyOTIxIDYxOCAxMDY3IDcyOCAyNDE1IDcyOCAyOTUycy0yNzEgMTMzMy03ODAgMTk5MHoiLz48dXNlIG' +
      'ZpbGw9InVybCgjQikiIGhyZWY9IiNIIi8+PHVzZSBmaWxsPSJ1cmwoI0QpIiBvcGFjaXR5PSIuMzUiIGhyZWY9IiNIIi8+PHVzZS' +
      'BmaWxsPSJ1cmwoI0MpIiBocmVmPSIjSSIvPjx1c2UgZmlsbD0idXJsKCNFKSIgb3BhY2l0eT0iLjQiIGhyZWY9IiNJIi8+PHVzZS' +
      'BmaWxsPSJ1cmwoI0YpIiBocmVmPSIjSiIvPjx1c2UgZmlsbD0idXJsKCNHKSIgaHJlZj0iI0oiLz48L3N2Zz4=',
};
/* ==== 本地化内嵌依赖（结束） ==== */



(function () {
    'use strict';

    const DOWNLOADERS={IDM: 'idm.internet.download.manager',IDM_PLUS: 'idm.internet.download.manager.plus',ADM: 'com.dv.adm',ABDM: 'com.abdownloadmanager',FDM: 'org.freedownloadmanager.fdm',BITCOMET: 'com.bitcomet.android',YTDLNIS: 'com.deniscerri.ytdl',};
    const DOWNLOADER_LABELS = { IDM: '1DM', IDM_PLUS: '1DM+', ADM: 'ADM', ABDM: 'ABDM', FDM: 'FDM', BITCOMET: 'BitComet', YTDLNIS: 'YTDLnis', EDGE: 'Edge' };
    // 默认下载器
    const DEFAULT_DOWNLOADER_KEY = 'edgedl-default-downloader';
    // 悬浮下载按钮开关（默认开启）
    const FLOAT_BUTTONS_KEY = 'edgedl-float-buttons-enabled';

    // ---------- 标题 / 文件名提取（解决 FB / IG / TikTok / X 等嗅探标题乱码） ----------
    function getMetaContent(selectors) {
        for (const sel of selectors) {
            const el = document.querySelector(sel);
            if (el) {
                const v = (el.getAttribute('content') || el.textContent || '').trim();
                if (v) return v;
            }
        }
        return '';
    }

    function cleanTitle(raw) {
        if (!raw) return '';
        let t = raw
            .replace(/\s+/g, ' ')
            .replace(/[\u0000-\u001F\u007F]/g, '')
            .trim();
        // 去掉常见平台后缀
        t = t
            .replace(/\s*[|/·•]\s*(X|Twitter|Facebook|Instagram|TikTok|抖音|快手|哔哩哔哩|Bilibili|YouTube).*$/i, '')
            .replace(/\s*on\s+(X|Twitter|Facebook|Instagram|TikTok).*$/i, '')
            .replace(/\s*[-–—]\s*(X|Twitter|Facebook|Instagram|TikTok).*$/i, '')
            .trim();
        return t;
    }

    function extractMediaTitle() {
        const host = (location.hostname || '').toLowerCase();

        // X / Twitter
        if (host.includes('x.com') || host.includes('twitter.com')) {
            // 推文正文优先
            const tweetText = document.querySelector('[data-testid="tweetText"]')?.textContent?.trim()
                || document.querySelector('article [lang]')?.textContent?.trim()
                || '';
            if (tweetText && tweetText.length > 3) return cleanTitle(tweetText.slice(0, 120));
            const og = getMetaContent(['meta[property="og:title"]', 'meta[name="twitter:title"]']);
            if (og) return cleanTitle(og);
        }

        // Instagram
        if (host.includes('instagram.com')) {
            const og = getMetaContent(['meta[property="og:title"]', 'meta[property="og:description"]']);
            if (og) return cleanTitle(og);
            const caption = document.querySelector('h1')?.textContent?.trim()
                || document.querySelector('[class*="Caption"]')?.textContent?.trim();
            if (caption) return cleanTitle(caption.slice(0, 120));
        }

        // Facebook
        if (host.includes('facebook.com') || host.includes('fb.watch') || host.includes('fb.com')) {
            const og = getMetaContent(['meta[property="og:title"]', 'meta[property="og:description"]']);
            if (og) return cleanTitle(og);
            const post = document.querySelector('[data-ad-preview="message"]')?.textContent?.trim()
                || document.querySelector('[data-testid="post_message"]')?.textContent?.trim();
            if (post) return cleanTitle(post.slice(0, 120));
        }

        // TikTok / 抖音
        if (host.includes('tiktok.com') || host.includes('douyin.com')) {
            const og = getMetaContent(['meta[property="og:title"]', 'meta[property="og:description"]', 'meta[name="description"]']);
            if (og) return cleanTitle(og);
            const desc = document.querySelector('[data-e2e="browse-video-desc"]')?.textContent?.trim()
                || document.querySelector('h1')?.textContent?.trim();
            if (desc) return cleanTitle(desc.slice(0, 120));
        }

        // 通用：og:title > twitter:title > document.title
        const general = getMetaContent([
            'meta[property="og:title"]',
            'meta[name="twitter:title"]',
            'meta[property="og:description"]',
            'meta[name="description"]'
        ]);
        if (general) return cleanTitle(general);

        const docTitle = (document.title || '').trim();
        if (docTitle && !/^facebook$|^instagram$|^tiktok$|^x$|^twitter$/i.test(docTitle)) {
            return cleanTitle(docTitle);
        }
        return '';
    }

    function guessExtension(url) {
        try {
            const path = new URL(url).pathname.toLowerCase();
            // 视频 / 音频
            let m = path.match(/\.(m3u8|mp4|webm|mkv|mov|flv|m4v|ts|m4s|mp3|m4a|aac|flac|wav|ogg|opus)(?:$|\?)/i);
            if (m) {
                return m[1].toLowerCase() === 'm3u8' ? 'mp4' : m[1].toLowerCase();
            }
            // 图片
            m = path.match(/\.(jpe?g|png|gif|webp|bmp|tiff?|heic|avif|svg)(?:$|\?)/i);
            if (m) {
                const e = m[1].toLowerCase();
                return e === 'jpeg' ? 'jpg' : e;
            }
            // 真正的下载文件：不能一律按 mp4 处理，否则 APK/ZIP/PDF 会被改名成 .mp4
            m = path.match(/\.(apk|apks|xapk|apkm|ipa|obb|aab|zip|rar|7z|tar|gz|tgz|bz2|xz|iso|jar|pdf|epub|mobi|azw3|djvu|docx?|xlsx?|pptx?|exe|msi|dmg|torrent|bin|txt|json|xml|csv|srt|vtt)(?:$|\?)/i);
            if (m) {
                const e = m[1].toLowerCase();
                return e === 'apks' || e === 'xapk' || e === 'apkm' ? 'apk' : e;
            }
            // 从 query 里猜（很多 CDN 用 format=jpg / fm=webp）
            const u = new URL(url);
            const fmt = (u.searchParams.get('format') || u.searchParams.get('fm') || '').toLowerCase();
            if (/^(jpe?g|png|webp|gif)$/.test(fmt)) return fmt === 'jpeg' ? 'jpg' : fmt;
        } catch {}
        // 默认：URL 特征偏向图片则返回 jpg
        if (/image|photo|pic|img|cdninstagram|twimg|fbcdn|tiktokcdn|pbs\.twimg/i.test(url)) return 'jpg';
        return 'mp4';
    }

    function sanitizeFilename(title, url) {
        let name = (title || '').trim();
        if (!name) {
            // 从 URL 路径取最后一段当兜底
            try {
                const path = new URL(url).pathname;
                const base = path.split('/').filter(Boolean).pop() || '';
                name = decodeURIComponent(base).replace(/\.[a-z0-9]{2,5}$/i, '') || 'media';
            } catch {
                name = 'media';
            }
        }
        // 非法文件名字符
        name = name
            .replace(/[\\/:*?"<>|\u0000-\u001F]/g, '_')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 80); // 避免过长
        if (!name) name = 'media';
        // 标题本身已带扩展名（例如 <a download="my app.apk"> 或页面标题就是 xxx.zip）时保留，
        // 不能因为 URL 没有后缀就一律补成 .mp4。
        if (/\.[a-z0-9]{2,5}$/i.test(name))
            return name;
        const ext = guessExtension(url);
        if (!new RegExp('\\.' + ext + '$', 'i').test(name)) {
            name += '.' + ext;
        }
        return name;
    }
    // ---------- 标题提取结束 ----------

    // 版本信息
    function getEdgeDLVersion() {
        return (typeof GM_info !== 'undefined' && GM_info.script?.version)
            ? GM_info.script.version
            : 'dev';
    }

    const FALLBACK_ICON_BASE = '';
    function getIconUrl(name, fallback) {
        return INLINE_ICONS[name] || fallback || '';
    }
    const downloaderIcons = {
        IDM: getIconUrl('icon_idm', `${FALLBACK_ICON_BASE}/idm.svg`),
        IDM_PLUS: getIconUrl('icon_idm_plus', `${FALLBACK_ICON_BASE}/idm-plus.svg`),
        ADM: getIconUrl('icon_adm', `${FALLBACK_ICON_BASE}/adm.svg`),
        ABDM: getIconUrl('icon_abdm', `${FALLBACK_ICON_BASE}/abdm.svg`),
        FDM: getIconUrl('icon_fdm', `${FALLBACK_ICON_BASE}/fdm.svg`),
        // YTDLnis 无官方资源图标，使用内嵌 SVG（下载箭头 + 播放感）
        BITCOMET: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#0b7a3b"/><path d="M6.5 5.5h6.2a4.1 4.1 0 0 1 0 8.2H6.5z" fill="#fff"/><path d="M6.5 12.2h6.9a4.2 4.2 0 0 1 0 8.4H6.5z" fill="#d1fae5"/><path d="M10 3v18" stroke="#0b7a3b" stroke-width="1.2"/></svg>'),
        YTDLNIS: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="5" fill="#1a73e8"/><path d="M12 5v9m0 0l-3.5-3.5M12 14l3.5-3.5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 18h12" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>'),
        EDGE: getIconUrl('icon_edge', `${FALLBACK_ICON_BASE}/edge.svg`),
    };

    async function showDownloadPicker(callback) {
        if (document.getElementById('edgedl-picker')) {
            callback(null);
            return;
        }
        const picker = document.createElement('div');
        picker.id = 'edgedl-picker';
        picker.classList.add('initializing');
        const shadow = picker.attachShadow({ mode: 'open' });
        shadow.innerHTML = `<div class="edgedl-bg"></div><div class="edgedl-card"><h3>选择下载器</h3><div class="edgedl-version-tag">EdgeDL 下载接管 v${getEdgeDLVersion()}</div><div class="edgedl-options"><button data-pkg="${DOWNLOADERS.IDM}"><img src="${downloaderIcons.IDM}" />1DM </button><button data-pkg="${DOWNLOADERS.IDM_PLUS}"><img src="${downloaderIcons.IDM_PLUS}" />1DM+ </button><button data-pkg="${DOWNLOADERS.ADM}"><img src="${downloaderIcons.ADM}" />ADM </button><button data-pkg="${DOWNLOADERS.ABDM}"><img src="${downloaderIcons.ABDM}" />ABDM </button><button data-pkg="${DOWNLOADERS.FDM}"><img src="${downloaderIcons.FDM}" />FDM </button><button data-pkg="${DOWNLOADERS.BITCOMET}"><img src="${downloaderIcons.BITCOMET}" />BitComet </button><button data-pkg="${DOWNLOADERS.YTDLNIS}"><img src="${downloaderIcons.YTDLNIS}" />YTDLnis </button><button data-pkg="edge"><img src="${downloaderIcons.EDGE}" />Edge </button></div><label style="margin-top:12px;display:flex;align-items:center;gap:6px;font-size:13px;"><input type="checkbox" id="edgedl-set-default" />设为默认下载器 </label></div>`;
        document.documentElement.appendChild(picker);
        const layoutPicker = () => {
            const vvp = window.visualViewport;
            const w = vvp ? vvp.width : document.documentElement.clientWidth;
            const card = shadow.querySelector('.edgedl-card');
            if (card)
                card.style.maxWidth = (w - 32) + 'px';
        };
        layoutPicker();
        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', layoutPicker);
            window.visualViewport.addEventListener('scroll', layoutPicker);
        }
        const style = document.createElement('style');
        style.textContent = `:host{all:initial;position:fixed;inset:0;display:flex;justify-content:center;align-items:center;z-index:2147483647;pointer-events:none;contain:layout style paint;isolation:isolate;--edgedl-move-easing:cubic-bezier(0,0,0.2,1);--edgedl-fade-easing:cubic-bezier(0.4,0,0.2,1);--edgedl-exit-easing:cubic-bezier(0.4,0,1,1);--edgedl-enter-duration:300ms;--edgedl-fade-duration:200ms;--edgedl-exit-duration:200ms;}*,*::before,*::after{box-sizing:border-box;}.edgedl-bg{position:absolute;inset:0;background:rgba(0,0,0,0.42);backdrop-filter:blur(25px) saturate(140%);-webkit-backdrop-filter:blur(25px) saturate(140%);animation:edgedl-fade-in var(--edgedl-fade-duration) var(--edgedl-fade-easing) both;pointer-events:auto;will-change:opacity;}:host(.initializing) .edgedl-bg,:host(.initializing) .edgedl-card{pointer-events:none;user-select:none;cursor:wait;}.edgedl-card{position:relative;background:#fff;border-radius:24px;padding:20px;width:260px;max-width:100%;box-shadow:0 10px 28px rgba(0,0,0,0.25);display:flex;flex-direction:column;align-items:center;animation:edgedl-slide-up var(--edgedl-enter-duration) var(--edgedl-move-easing) both;transform-origin:center bottom;will-change:opacity,transform;pointer-events:auto;box-sizing:border-box;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-weight:400;line-height:1.4;-webkit-font-smoothing:antialiased;}h3{margin:8px 0 18px 0;font-weight:600;font-size:16px;color:#333;}.edgedl-version-tag{position:absolute;top:10px;right:12px;font-size:9px;transform:translate(0,0);font-family:ui-monospace,SFMono-Regular,monospace;color:#888;background:rgba(0,0,0,0.04);padding:2px 8px;border-radius:12px;font-weight:600;letter-spacing:0.3px;pointer-events:none;border:1px solid rgba(0,0,0,0.02);}.edgedl-options{display:flex;flex-direction:column;width:100%;gap:12px;}.edgedl-options button{display:flex;align-items:center;gap:10px;padding:10px;border:none;border-radius:12px;background:#F0F0F0;font-weight:500;cursor:pointer;transition:background 0.2s;}.edgedl-options button:hover{background:#e0e0e0;}.edgedl-options img{width:24px;height:24px;}.edgedl-options button.selected{background:rgba(76,175,80,0.12);outline:1.5px solid rgba(76,175,80,0.72);}@media (prefers-color-scheme:dark){.edgedl-card{background:#292929;color:#FFFFFF;box-shadow:0 4px 16px rgba(0,0,0,0.6);}h3{color:#F5F5F5;}.edgedl-options button{background:#383838;color:#FFFFFF;}#edgedl-picker .edgedl-options button.selected{background:rgba(129,199,132,0.16);outline-color:rgba(129,199,132,0.82);}}@keyframes edgedl-fade-in{from{opacity:0;}to{opacity:1;}}@keyframes edgedl-slide-up{from{opacity:0;transform:translateY(24px) scale(0.96);}to{opacity:1;transform:translateY(0) scale(1);}}@keyframes edgedl-fade-out{from{opacity:1;}to{opacity:0;}}@keyframes edgedl-slide-down{from{opacity:1;transform:translateY(0) scale(1);}to{opacity:0;transform:translateY(12px) scale(0.98);}}:host(.closing) .edgedl-bg{animation:edgedl-fade-out var(--edgedl-exit-duration) var(--edgedl-exit-easing) forwards;}:host(.closing) .edgedl-card{animation:edgedl-slide-down var(--edgedl-exit-duration) var(--edgedl-exit-easing) forwards;}@media (prefers-reduced-motion:reduce){.edgedl-bg,.edgedl-card,:host(.closing) .edgedl-bg,:host(.closing) .edgedl-card{animation-duration:1ms;}}`;
        shadow.appendChild(style);
        // 读取默认下载器
        const defaultDownloader = await GM_getValue(DEFAULT_DOWNLOADER_KEY, null);
        const defaultCheckbox = shadow.querySelector('#edgedl-set-default');
        if (defaultCheckbox)
            defaultCheckbox.checked = !!defaultDownloader;
        if (defaultDownloader) {
            // 高亮默认下载器按钮
            const defaultBtn = shadow.querySelector(`button[data-pkg="${defaultDownloader}"]`);
            if (defaultBtn)
                defaultBtn.classList.add('selected');
        }
        // 取消勾选时清除默认下载器
        defaultCheckbox.addEventListener('change', async () => {
            if (!defaultCheckbox.checked) {
                await GM_deleteValue(DEFAULT_DOWNLOADER_KEY);
                shadow.querySelector('button.selected')?.classList.remove('selected');
            }
        });
        // 点击唤起
        shadow.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', async () => {
                const pkg = btn.dataset.pkg || '';
                // 按当前选择更新默认下载器
                if (pkg === 'edge') {
                    await GM_deleteValue(DEFAULT_DOWNLOADER_KEY);
                }
                else if (defaultCheckbox.checked) {
                    await GM_setValue(DEFAULT_DOWNLOADER_KEY, pkg);
                }
                callback(pkg);
                gotoClose(false);
            });
        });
        picker.classList.remove('initializing');
        function gotoClose(cancelled = true) {
            if (picker.classList.contains('closing'))
                return;
            if (cancelled)
                callback(null);
            picker.classList.add('closing');
            let removed = false;
            const removePicker = () => {
                if (removed)
                    return;
                removed = true;
                if (window.visualViewport) {
                    window.visualViewport.removeEventListener('resize', layoutPicker);
                    window.visualViewport.removeEventListener('scroll', layoutPicker);
                }
                picker.remove();
                window.dispatchEvent(new CustomEvent('edgedl:picker-closed'));
            };
            const card = shadow.querySelector('.edgedl-card');
            const onAnimationEnd = (event) => {
                if (event.target !== card)
                    return;
                card.removeEventListener('animationend', onAnimationEnd);
                removePicker();
            };
            card?.addEventListener('animationend', onAnimationEnd);
            window.setTimeout(removePicker, 260);
        }
        shadow.querySelector('.edgedl-bg')?.addEventListener('click', () => gotoClose());
    }

    function isMagnetUrl(value) {
        const text = String(value || '').trim();
        return /^magnet:\?/i.test(text) && /(?:[?&]xt=urn:bt(?:ih|mh):)/i.test(text);
    }

    // Android Intent.parseUri 以第一个 # 切分 URI 与 Intent 字段，字段内以 ; 分隔；
    // 因此 URL 里原有的 # / ; 必须先编码，其余字符走 encodeURI（已有 %XX 会被编码成 %25，Android 解码一次刚好还原）。
    function encodeIntentData(raw) {
        return encodeURI(String(raw || '')).replace(/#/g, '%23').replace(/;/g, '%3B');
    }

    function sanitizeMagnetFilename(url) {
        let dn = '';
        try {
            const q = String(url).slice(String(url).indexOf('?') + 1);
            dn = new URLSearchParams(q).get('dn') || '';
        } catch (_) { }
        let name = (dn || 'magnet').replace(/[\\/:*?"<>|\u0000-\u001F]/g, '_').replace(/\s+/g, ' ').trim().slice(0, 80) || 'magnet';
        if (!/\.torrent$/i.test(name)) name += '.torrent';
        return name;
    }

    function buildBitCometIntent(url, filename) {
        const PKG = DOWNLOADERS.BITCOMET;
        const COMP = 'com.bitcomet.android/com.bitcomet.android.MainActivity';
        if (isMagnetUrl(url)) {
            // BitComet 的 magnet 过滤器是 VIEW + scheme=magnet；数据必须写成 intent:?xt=...#Intent;scheme=magnet
            // 写成 intent:// 会被 Android 拼成 magnet://?xt=...，匹配不到。
            const query = encodeIntentData(String(url).replace(/^magnet:\?/i, ''));
            return `intent:?${query}#Intent;scheme=magnet;package=${PKG};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;S.browser_fallback_url=${encodeURIComponent('https://www.bitcomet.com/en/android')};end`;
        }
        // BitComet 清单里没有 http/https 的 VIEW，只有 SEND(text/plain)。
        // 用显式 component 直达 MainActivity，绕过浏览器补 BROWSABLE 后与 DEFAULT-only 过滤器不匹配的问题。
        let intent = `intent:#Intent;action=android.intent.action.SEND;type=text/plain;package=${PKG};component=${COMP};category=android.intent.category.DEFAULT;`;
        if (filename) intent += `S.android.intent.extra.TITLE=${encodeURIComponent(filename)};`;
        intent += `S.android.intent.extra.TEXT=${encodeURIComponent(url)};S.browser_fallback_url=${encodeURIComponent(url)};end`;
        return intent;
    }

    function buildIntentUrl(url, packageName, filename) {
        if (packageName === DOWNLOADERS.BITCOMET)
            return buildBitCometIntent(url, filename);
        const scheme = /^https:/i.test(url) ? 'https' : 'http';
        const path = encodeIntentData(url.replace(/^https?:\/\//i, ''));
        let intent = `intent://${path}#Intent;scheme=${scheme};package=${packageName};type=*/*;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE`;
        // 把干净文件名通过 extra 传给下载器，避免中文标题乱码
        if (filename) {
            const encoded = encodeURIComponent(filename);
            if (packageName.includes('idm.internet.download.manager')) {
                intent += `;S.idm.extra.FILENAME=${encoded}`;
            }
            else if (packageName === 'com.dv.adm') {
                intent += `;S.com.android.extra.filename=${encoded}`;
            }
            else {
                intent += `;S.android.intent.extra.TITLE=${encoded}`;
                intent += `;S.filename=${encoded}`;
            }
        }
        // 所有普通 VIEW intent 都带上浏览器兜底：没装下载器时不会静默失败
        intent += `;S.browser_fallback_url=${encodeURIComponent(url)}`;
        // YTDLnis：用 video/* + BROWSABLE 匹配其 Manifest；SEND 在 Edge 上常误跳 Play 商店
        if (packageName === 'com.deniscerri.ytdl') {
            return `intent://${path}#Intent;scheme=${scheme};type=video/*;package=${packageName};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;category=android.intent.category.DEFAULT;S.browser_fallback_url=${encodeURIComponent(url)};end`;
        }
        intent += ';end';
        return intent;
    }

    function openDownloader(url, type, filename) {
        if (!url || typeof url !== 'string') {
            throw new Error('Invalid URL');
        }
        const packageName = DOWNLOADERS[type];
        if (!packageName) {
            throw new Error(`Unknown downloader type:${type}`);
        }
        // 没有外部传入文件名时，现场再提取一次
        const finalName = filename || sanitizeFilename(extractMediaTitle(), url);
        const intentUrl = buildIntentUrl(url, packageName, finalName);
        console.log('[EdgeDL] 唤起下载器', type, '文件名:', finalName);
        window.location.href = intentUrl;
    }

    // 用 VLC 打开媒体链接播放（支持 m3u8 / mp4 等流）
    function openInVLC(url) {
        if (!url || typeof url !== 'string') {
            showToast('无效的媒体链接', { type: 'error' });
            return;
        }
        // VLC Android 官方包名
        const VLC_PACKAGE = 'org.videolan.vlc';
        try {
            const scheme = url.startsWith('https') ? 'https' : 'http';
            const path = url.replace(/^https?:\/\//, '');
            // 方式1：标准 VIEW Intent，指定 VLC 包
            // 方式2：部分机型对 vlc:// 协议支持更好
            const intentUrl =
                `intent://${path}#Intent;` +
                `scheme=${scheme};` +
                `package=${VLC_PACKAGE};` +
                `type=video/*;` +
                `action=android.intent.action.VIEW;` +
                `category=android.intent.category.BROWSABLE;` +
                `S.title=${encodeURIComponent(extractMediaTitle() || 'EdgeDL Stream')};` +
                `end`;
            console.log('[EdgeDL] 唤起 VLC 播放', url);
            showToast('正在用 VLC 打开…');
            window.location.href = intentUrl;
        } catch (err) {
            console.warn('[EdgeDL] 打开 VLC 失败', err);
            showToast('打开 VLC 失败，请确认已安装 VLC', { type: 'error', duration: 2500 });
        }
    }

    let styleInjected = false;
    let activeToast = null;
    // 注入全局样式
    function injectStyle() {
        if (styleInjected)
            return;
        styleInjected = true;
        const style = document.createElement('style');
        style.textContent = `.edgedl-toast{position:fixed;top:64px;right:12px;left:auto;bottom:auto;transform:translateX(20px);z-index:999999;pointer-events:none;font-size:13px;font-weight:500;line-height:1.4;padding:7px 14px;border-radius:10px;white-space:nowrap;opacity:0;transition:opacity .22s ease,transform .22s ease;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);}.edgedl-toast[data-theme="light"]{background:#333333;color:#fff;box-shadow:0 4px 10px rgba(0,0,0,.25);}.edgedl-toast[data-theme="dark"]{background:#383838;color:#f5f5f5;border:1px solid rgba(255,255,255,.08);box-shadow:0 6px 16px rgba(0,0,0,.6);}.edgedl-toast.show{opacity:1;transform:translateX(0);}.edgedl-toast[data-type="error"]::before{content:"⚠";margin-right:6px;color:#f87171;}.edgedl-toast[data-type="info"]::before{content:"ⓘ";margin-right:6px;opacity:.8;}`;
        document.head.appendChild(style);
    }
    function getTheme() {
        return window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
    }
    function showToast(message, options = {}) {
        try {
            injectStyle();
            const { duration = 900, type = 'info' } = options;
            if (activeToast)
                activeToast.remove();
            const toast = document.createElement('div');
            toast.className = 'edgedl-toast';
            toast.dataset.theme = getTheme();
            toast.dataset.type = type;
            toast.textContent = message;
            document.body.appendChild(toast);
            activeToast = toast;
            requestAnimationFrame(() => {
                toast.classList.add('show');
            });
            setTimeout(() => {
                toast.classList.remove('show');
                toast.addEventListener('transitionend', () => {
                    toast.remove();
                    if (activeToast === toast)
                        activeToast = null;
                }, { once: true });
            }, duration);
        }
        catch (err) {
            console.warn('Toast 创建失败', err);
        }
    }

    async function openDownload(url, downloader, filename) {
        const launcherKey = DOWNLOADERS[downloader] ? downloader : Object.keys(DOWNLOADERS)
            .find((key) => DOWNLOADERS[key] === downloader);
        if (launcherKey) {
            const name = filename || sanitizeFilename(extractMediaTitle(), url);
            showToast(`${DOWNLOADER_LABELS[launcherKey] || launcherKey} 正在唤起`);
            openDownloader(url, launcherKey, name);
            return;
        }
        showToast('Edge 内置下载');
        // 交还浏览器时让 Navigation 守卫放过这一次，否则会再次弹选择器形成死循环
        bypassNavigationUntil = Date.now() + 2500;
        setTimeout(() => {
            window.location.href = url;
        }, 0);
    }

    async function requestDownload(url, filename) {
        if (!url)
            return;
        // 磁力链接只可能是 BitComet 的任务，不受默认下载器影响
        if (isMagnetUrl(url)) {
            return openDownload(url, DOWNLOADERS.BITCOMET, filename || sanitizeMagnetFilename(url));
        }
        // 统一生成一次干净文件名，后续复用
        const finalName = filename || sanitizeFilename(extractMediaTitle(), url);
        const dl = await GM_getValue(DEFAULT_DOWNLOADER_KEY);
        if (dl) {
            return openDownload(url, dl, finalName);
        }
        const selected = await new Promise((resolve) => {
            showDownloadPicker(resolve);
        });
        if (selected) {
            return openDownload(url, selected, finalName);
        }
        return null;
    }

    // 下载文件后缀匹配
    const EXTENSIONS = [
        // 视频格式
        '.mp4', '.mkv', '.avi', '.mov', '.flv', '.wmv', '.webm',
        '.m4v', '.3gp', '.ts', '.mpg', '.mpeg', '.vob', '.mts', '.m2ts',
        '.m3u8',
        // 图片格式
        '.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp', '.tiff',
        '.tif', '.ico', '.heic', '.heif', '.avif', '.jfif', '.raw', '.psd',
        '.eps',
        // 文本格式
        '.txt', '.log', '.md', '.markdown', '.json', '.xml', '.csv', '.tsv',
        '.rtf', '.yaml', '.yml', '.toml', '.ini', '.conf', '.tex', '.srt',
        '.vtt', '.sub',
        // 网页资源格式（注：.html/.htm 是网页页面而非下载文件，不参与拦截，否则会导致普通链接无法跳转）
        '.css', '.scss', '.less', '.sass',
        '.js', '.mjs', '.cjs', '.ts', '.jsx', '.tsx', '.vue',
        '.woff', '.woff2', '.ttf', '.otf', '.eot', '.map',
        // 音频格式
        '.mp3', '.flac', '.wav', '.ogg', '.m4a', '.aac', '.wma', '.ape',
        '.opus', '.aiff', '.aif', '.au', '.ac3', '.wv', '.mpc', '.amr',
        '.mid', '.midi', '.mka', '.3ga', '.caf',
        // 音频播放列表/歌词
        '.m3u', '.pls', '.cue', '.lrc', '.krc',
        // 文档格式
        '.pdf', '.epub', '.mobi', '.azw3', '.djvu',
        '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx',
        // 压缩包格式
        '.zip', '.rar', '.7z', '.tar', '.gz', '.tgz', '.bz2', '.xz',
        '.iso', '.cab', '.jar', '.z',
        // 安装包格式
        '.apk', '.apks', '.xapk', '.apkm', '.ipa', '.obb', '.aab',
        // 可执行文件格式
        '.exe', '.msi', '.bin', '.dat', '.dmg', '.bat', '.sh', '.img',
        // 种子文件
        '.torrent',
    ];
    // 这些后缀本身是页面/资源，默认不接管；只有带下载参数、下载路径或 <a download> 时才接管
    const PAGE_EXTENSIONS = new Set([
        '.html', '.htm', '.xml', '.json', '.js', '.mjs', '.cjs', '.ts', '.jsx', '.tsx', '.vue',
        '.css', '.scss', '.less', '.sass', '.map', '.txt', '.md', '.markdown', '.yaml', '.yml',
        '.toml', '.ini', '.conf', '.svg', '.ico', '.woff', '.woff2', '.ttf', '.otf', '.eot',
    ]);
    // 下载链接特征匹配
    const KEYWORDS=['/down/', '/download/', '/downloads/', '/dl/', '/fetch/','/files/', '/file/', '/attach/', '/attachment/','/repo/', '/backup/', '/upload/','/releases/download/', '/binary/', '/pkg/',
    // 软件商店/客户端常用下载路径（仅收录下载专属、普通导航页极少出现的片段）
    '/setup/', '/installer/', '/patch/', '/getfile', '/apk/',
    // 下载触发参数
    '?file=', '&file=', '?filename=', '&filename=','download?', '&download=', '?download=',
    '?act=download', '&act=download', '?action=download', '?mode=download', '?down=', '&down=',
    'force_download', 'response-content-disposition=', 'content-disposition=attachment'];
    // 非下载页面排除规则
    const EXCLUDE_PATHS = /\/(login|reg(ister)?|sign(in|up|out)|logout|account|user|blob|src|tree)(?:[\/?#]|$)/i;

    // ---------- 敏感页面排除（登录 / 支付 / 购物 / 银行等，禁止媒体嗅探） ----------
    const SENSITIVE_HOST_RE = new RegExp([
        // 支付 / 金融
        'paypal\\.com', 'stripe\\.com', 'alipay\\.com', 'alipay\\.net', 'tenpay\\.com',
        'weixin\\.qq\\.com', 'wx\\.tenpay\\.com', 'pay\\.weixin', 'checkout\\.stripe',
        'pay\\.google\\.com', 'payments\\.google', 'apple\\.com/.*pay',
        'unionpay\\.com', 'chinapay\\.com', 'yeepay\\.com', '99bill\\.com',
        // 银行
        'icbc\\.com', 'ccb\\.com', 'boc\\.cn', 'abchina\\.com', 'bankcomm\\.com',
        'cmbchina\\.com', 'spdb\\.com', 'citibank', 'hsbc\\.', 'chase\\.com',
        'bankofamerica\\.com', 'wellsfargo\\.com',
        // 电商 / 购物结账
        'taobao\\.com', 'tmall\\.com', 'jd\\.com', 'amazon\\.(com|cn|co\\.jp|co\\.uk)',
        'tmall\\.hk', 'aliexpress\\.com', 'ebay\\.(com|cn)', 'pinduoduo\\.com',
        'suning\\.com', 'vip\\.com', 'gome\\.com', 'kaola\\.com',
        'shopify\\.com', 'checkout\\.',
        // 账号 / 认证相关大站
        'accounts\\.google\\.com', 'login\\.microsoftonline\\.com', 'login\\.live\\.com',
        'id\\.apple\\.com', 'auth0\\.com', 'okta\\.com', 'sso\\.',
        'passport\\.', 'account\\.', 'signin\\.', 'signup\\.',
        // 政府 / 身份
        'gov\\.cn', 'irs\\.gov', 'ssa\\.gov',
    ].join('|'), 'i');

    const SENSITIVE_PATH_RE = /\/(login|log-in|signin|sign-in|signup|sign-up|register|regist|logout|signout|auth|oauth|sso|passport|account|accounts|checkout|cart|payment|pay|billing|wallet|secure|verify|password|passwd|reset-password|forgot|2fa|mfa|otp)(?:\/|$|\?|#)/i;

    function isSensitivePage() {
        try {
            const host = (location.hostname || '').toLowerCase();
            const path = (location.pathname || '') + (location.search || '');
            if (SENSITIVE_HOST_RE.test(host)) return true;
            if (SENSITIVE_PATH_RE.test(path)) return true;
            // 标题里明显是登录/支付页
            const title = (document.title || '').toLowerCase();
            if (/登录|登陆|注册|支付|付款|结账|收银台|checkout|sign\s*in|log\s*in|payment|password/i.test(title)) {
                // 避免误伤内容站，要求路径也有相关特征或 host 较短
                if (SENSITIVE_PATH_RE.test(path) || path.length < 3) return true;
            }
            return false;
        } catch {
            return false;
        }
    }
    // ---------- 敏感页面排除结束 ----------
    // 下载跳转页匹配
    const REDIRECT_DOWNLOAD_PAGES = [
        // 腾讯游戏
        /\/zlkdatasys\/mct\/(?:d\/[^/?#]+|proj_\d+\/download)\.shtml(?:[?#].*)?$/i,
        // 多多软件站等：/downm/<id> 形式的下载跳转链接（服务端 302 到真实文件）
        /\/downm\/\d+(?:[?#].*)?$/i,
        // 豌豆荚：/apps/<id>/binding 下载绑定页（服务端 302 到真实 apk）
        /\/apps\/\d+\/binding(?:[?#].*)?$/i,
    ];
    // 下载链接检测
    function isDownloadLink(url, force = false) {
        if (url?.includes('sourceforge.net/projects/') && url.includes('/files/'))
            return false;
        if (!url || !/^https?:\/\//i.test(url))
            return false;
        const lowerUrl = url.toLowerCase();
        // 排除非下载页面 & 敏感路径
        if (EXCLUDE_PATHS.test(lowerUrl) || SENSITIVE_PATH_RE.test(lowerUrl))
            return false;
        // 敏感域名上的链接一律不接管（支付/银行/登录大站）
        try {
            if (SENSITIVE_HOST_RE.test(new URL(url).hostname))
                return false;
        } catch {}
        // 排除流媒体分片（.m4s/.ts 等），避免视频站播放器被拦截
        if (/\.(m4s|ts|m4v)(?:$|[?#])/i.test(lowerUrl) || /[?&](?:byterange|range|segment|sq)=/i.test(lowerUrl))
            return false;
        // 排除类 Unix 目录路径
        if (/\/data\/data\/[^?#]*$/i.test(lowerUrl))
            return false;
        // 下载跳转页匹配
        if (REDIRECT_DOWNLOAD_PAGES.some(pattern => pattern.test(lowerUrl)))
            return true;
        // 后缀匹配；页面/资源类后缀必须有明确下载信号（或 <a download>）才接管
        let path = '';
        try {
            path = new URL(url).pathname.toLowerCase();
        }
        catch {
            path = lowerUrl.split('?')[0].split('#')[0];
        }
        const ext = EXTENSIONS.find(e => path.endsWith(e));
        if (ext) {
            if (!force && PAGE_EXTENSIONS.has(ext) && !KEYWORDS.some(kw => lowerUrl.includes(kw)))
                return false;
            return true;
        }
        // 关键字匹配
        return KEYWORDS.some(kw => lowerUrl.includes(kw));
    }

    function extractUrlFromOnclick(onclick) {
        if (!onclick)
            return null;
        const URL_PATTERN = /(https?:\/\/[^"'()\s]+)/i;
        const match = onclick.match(URL_PATTERN);
        if (match) {
            return match[1];
        }
        return null;
    }

    let interceptEnabled = false;
    let interceptStateReady = false;
    let bridgeAttached = false;
    let bypassNavigationUntil = 0;
    const SCRIPT_NAVIGATION_USER_GESTURE_WINDOW_MS = 1500;
    let lastUserGestureAt = 0;
    function getPageWindow() {
        return (globalThis.unsafeWindow || window);
    }
    function getControlledHostname() {
        try {
            return window.top?.location.hostname.toLowerCase() || location.hostname.toLowerCase();
        }
        catch {
            try {
                return new URL(document.referrer).hostname.toLowerCase() || location.hostname.toLowerCase();
            }
            catch {
                return location.hostname.toLowerCase();
            }
        }
    }
    function isInvalidNavigationUrl(url) {
        const value = url.trim().toLowerCase();
        return !value || value === '#' || value === '##' || value.startsWith('javascript:');
    }
    function normalizeUrl(input) {
        if (!input)
            return '';
        try {
            const url = new URL(String(input), location.href).href;
            return url.startsWith('http') ? url : '';
        }
        catch {
            return '';
        }
    }
    function hasRecentUserGesture() {
        return Date.now() - lastUserGestureAt <= SCRIPT_NAVIGATION_USER_GESTURE_WINDOW_MS;
    }
    function tryInterceptNavigation(input, options) {
        if (!interceptStateReady || !interceptEnabled)
            return false;
        if (options?.requireUserGesture && !hasRecentUserGesture())
            return false;
        if (isMagnetUrl(input)) {
            void requestDownload(String(input).trim());
            return true;
        }
        const url = normalizeUrl(input);
        if (!url || !isDownloadLink(url))
            return false;
        void requestDownload(url);
        return true;
    }
    const KEY = 'edgedl-site-intercept';
    // 获取接管站点列表
    async function getInterceptSites() {
        const list = await GM_getValue(KEY, []);
        return Array.isArray(list) ? list : [];
    }
    // 保存接管站点列表
    async function setInterceptSites(list) {
        const normalized = list.map((i) => typeof i === 'string' ? i.toLowerCase() : String(i).toLowerCase());
        await GM_setValue(KEY, normalized);
        interceptEnabled = !normalized.includes(getControlledHostname());
        interceptStateReady = true;
        return normalized;
    }
    // 判断当前站点是否已跳过接管
    async function isSiteIntercepted() {
        const host = getControlledHostname();
        const list = await getInterceptSites();
        if (list.length === 0)
            return false;
        return list.some(item => item.toLowerCase() === host);
    }
    // 切换当前站点接管状态
    async function toggleSiteIntercept() {
        const host = getControlledHostname();
        const list = await getInterceptSites();
        let added;
        const index = list.findIndex(item => item.toLowerCase() === host);
        if (index >= 0) {
            list.splice(index, 1);
            added = false;
        }
        else {
            list.push(host);
            added = true;
        }
        await setInterceptSites(list);
        return added;
    }
    // 挂载点击拦截器
    function attachClickInterceptor() {
        document.addEventListener('click', handleClick, true);
    }
    function handleClick(e) {
        lastUserGestureAt = Date.now();
        // @ts-expect-error: 自定义属性拦截
        if (e._edgedl_handled)
            return;
        // @ts-expect-error
        e._edgedl_handled = true;
        const target = e.target;
        if (target?.closest?.('label.hope-checkbox, .hope-checkbox, .hope-checkbox__control, input[type="checkbox"]'))
            return;
        const downloadTrigger = target?.closest?.('[class*="download" i], [id*="download" i], [dt-eid*="download" i]');
        const link = target?.closest?.('a, [onclick], [data-ng-href], [data-href], [data-url], [data-gokey]');
        let url = '';
        const downloadAttr = link?.getAttribute('download') || '';
        if (link) {
            url = link.getAttribute('href')
                || link.getAttribute('data-ng-href')
                || link.getAttribute('data-href')
                || (link.getAttribute('data-gokey')?.match(/download_url=([^&]+)/)?.[1])
                || link.getAttribute('data-url')
                || link.getAttribute('data-originalurl')
                || link.href
                || '';
        }
        if (isMagnetUrl(url)) {
            if (!interceptStateReady)
                return;
            if (!interceptEnabled) {
                showToast('已跳过接管', { type: 'info', duration: 1500 });
                return;
            }
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            void requestDownload(url);
            return;
        }
        if (isInvalidNavigationUrl(url)) {
            const onclick = link
                ? link.getAttribute('onclick') || link.closest('[onclick]')?.getAttribute('onclick')
                : target?.closest?.('[onclick]')?.getAttribute('onclick');
            if (onclick) {
                url = extractUrlFromOnclick(onclick) || '';
            }
        }
        if (isInvalidNavigationUrl(url) &&
            downloadTrigger &&
            isDownloadLink(location.href)) {
            url = location.href;
        }
        else {
            url = normalizeUrl(url);
        }
        const forceDownload = !!downloadAttr || !!link?.hasAttribute?.('download');
        if (!url || (!isDownloadLink(url, forceDownload) && !(forceDownload && /^https?:\/\//i.test(url))))
            return;
        if (!interceptStateReady)
            return;
        // 命中接管排除策略：跳过 EdgeDL 接管并提示，交还浏览器默认行为
        if (!interceptEnabled) {
            showToast('已跳过接管', { type: 'info', duration: 1500 });
            return;
        }
        // 阻止浏览器原生下载与页面跳转
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const name = downloadAttr ? sanitizeFilename(downloadAttr, url) : '';
        void requestDownload(url, name || undefined);
    }
    // 接管页面脚本触发的下载跳转
    function attachPageBridgeInterceptor() {
        if (bridgeAttached)
            return;
        bridgeAttached = true;
        attachClickInterceptor();
        // 先同步乐观开启，避免页面脚本在 GM 异步返回前就触发下载而漏接管；随后再用存储值纠正
        try {
            const list = GM_getValue(KEY, []);
            const host = getControlledHostname();
            interceptEnabled = !(Array.isArray(list) && list.map(x => String(x).toLowerCase()).includes(host));
        } catch (_) {
            interceptEnabled = true;
        }
        interceptStateReady = true;
        void isSiteIntercepted().then((value) => {
            interceptEnabled = !value;
            interceptStateReady = true;
        }).catch((error) => {
            console.error('[EdgeDL] Failed to load site intercept state', error);
            interceptEnabled = true;
            interceptStateReady = true;
        });
        const pageWindow = getPageWindow();
        const originalOpen = pageWindow.open;
        pageWindow.open = function patchedOpen(url, target, features) {
            if (tryInterceptNavigation(url))
                return null;
            return originalOpen.call(pageWindow, url, target, features);
        };
        try {
            const originalClick = pageWindow.HTMLAnchorElement.prototype.click;
            pageWindow.HTMLAnchorElement.prototype.click = function patchedClick() {
                if (tryInterceptNavigation(this.href))
                    return;
                return originalClick.call(this);
            };
        }
        catch { }
        ['assign', 'replace'].forEach((method) => {
            try {
                const original = pageWindow.Location.prototype[method];
                pageWindow.Location.prototype[method] =
                    function patchedLocation(url) {
                        if (tryInterceptNavigation(url))
                            return;
                        return original.call(this, url);
                    };
            }
            catch { }
        });
        // 拦截 location.href = xxx 直接赋值触发的下载（如豌豆荚等站点用 JS 赋 location.href 跳下载链接）
        try {
            const desc = Object.getOwnPropertyDescriptor(pageWindow.Location.prototype, 'href');
            if (desc && desc.set) {
                const originalHrefSet = desc.set;
                Object.defineProperty(pageWindow.Location.prototype, 'href', {
                    ...desc,
                    set: function patchedHref(value) {
                        if (tryInterceptNavigation(value))
                            return;
                        originalHrefSet.call(this, value);
                    }
                });
            }
        }
        catch { }
        // Chromium/Edge 的 Location 成员是 [LegacyUnforgeable]，上面的 prototype 改写是死代码；
        // 用 Navigation API 真正接住 location.href / assign / replace 触发的跨文档下载。
        try {
            const nav = pageWindow.navigation;
            if (nav && typeof nav.addEventListener === 'function') {
                nav.addEventListener('navigate', (event) => {
                    if (!event.cancelable || event.destination?.sameDocument)
                        return;
                    if (Date.now() < bypassNavigationUntil)
                        return;
                    const target = event.destination?.url || '';
                    if (!target)
                        return;
                    if (tryInterceptNavigation(target))
                        event.preventDefault();
                });
            }
        }
        catch { }
        // 拦截通过隐藏 <iframe> 动态唤起的下载行为
        try {
            const desc = Object.getOwnPropertyDescriptor(pageWindow.HTMLIFrameElement.prototype, 'src');
            if (desc && desc.set) {
                const originalSet = desc.set;
                Object.defineProperty(pageWindow.HTMLIFrameElement.prototype, 'src', {
                    ...desc,
                    set: function patchedIframeSrc(value) {
                        if (tryInterceptNavigation(value, { requireUserGesture: true }))
                            return;
                        originalSet.call(this, value);
                    }
                });
            }
            const originalSetAttribute = pageWindow.Element.prototype.setAttribute;
            pageWindow.Element.prototype.setAttribute = function patchedSetAttribute(name, value) {
                if (this instanceof pageWindow.HTMLIFrameElement && name.toLowerCase() === 'src') {
                    if (tryInterceptNavigation(value, { requireUserGesture: true }))
                        return;
                }
                return originalSetAttribute.call(this, name, value);
            };
        }
        catch { }
    }

    let menuRegistered = false;

    // ---- 检测本页内嵌音视频 + 高清图片 并转外部下载器 ----
    const VIDEO_EXT_RE = /\.(?:m3u8|mp4|flv|m4v|webm|mov|mkv|avi|m4s)(?:[?#]|$)/i;
    const IMAGE_EXT_RE = /\.(?:jpe?g|png|gif|webp|bmp|tiff?|heic|avif)(?:[?#]|$)/i;
    const VIDEO_URL_RE = /(?:https?:)?\/\/[^\s"'<>()]+?\.(?:m3u8|mp4|flv|m4v|webm|mov|mkv|avi|m4s)(?:\?[^\s"'<>()]*)?/gi;
    const IMAGE_URL_RE = /(?:https?:)?\/\/[^\s"'<>()]+?\.(?:jpe?g|png|gif|webp|bmp|tiff?|heic|avif)(?:\?[^\s"'<>()]*)?/gi;

    function isVideoUrl(url) {
        return VIDEO_EXT_RE.test(url);
    }
    function isImageUrl(url) {
        return IMAGE_EXT_RE.test(url) || /[?&](?:format|fm)=(jpe?g|png|webp|gif)/i.test(url);
    }
    function isMediaUrl(url) {
        return isVideoUrl(url) || isImageUrl(url);
    }

    function normalizeMediaUrl(raw) {
        if (!raw || typeof raw !== 'string')
            return '';
        // 处理 JS 源码里 \/ 转义
        let u = raw.replace(/\\\//g, '/');
        if (u.startsWith('//'))
            u = 'https:' + u;
        const normalized = normalizeUrl(u);
        return normalized && isMediaUrl(normalized) ? normalized : '';
    }

    // 把常见 CDN 缩略图升级到原图 / 大图
    function upgradeImageUrl(url) {
        if (!url) return url;
        try {
            const u = new URL(url);
            const host = u.hostname.toLowerCase();

            // X / Twitter : pbs.twimg.com → name=orig
            if (host.includes('pbs.twimg.com') || host.includes('twimg.com')) {
                u.searchParams.set('name', 'orig');
                // 去掉 size 限制
                u.searchParams.delete('format');
                if (!u.searchParams.has('format')) u.searchParams.set('format', 'jpg');
                return u.href;
            }

            // Instagram CDN
            if (host.includes('cdninstagram.com') || host.includes('fbcdn.net') || host.includes('instagram.')) {
                // 去掉尺寸限制参数，尽量拿原图
                ['stp', 'se', 'oh', 'oe', 'ig_cache_key'].forEach(k => u.searchParams.delete(k));
                // 常见缩略图路径替换
                let path = u.pathname
                    .replace(/\/s\d+x\d+\//g, '/')
                    .replace(/\/p\d+x\d+\//g, '/')
                    .replace(/\/c\d+\.\d+\.\d+\.\d+\//g, '/')
                    .replace(/\/e\d+\//g, '/');
                u.pathname = path;
                return u.href;
            }

            // Facebook CDN
            if (host.includes('fbcdn.net') || host.includes('facebook.com')) {
                u.searchParams.delete('stp');
                u.searchParams.delete('oh');
                u.searchParams.delete('oe');
                return u.href;
            }

            // TikTok
            if (host.includes('tiktokcdn') || host.includes('musical.ly') || host.includes('byteicdn')) {
                // 尽量去掉尺寸后缀
                u.pathname = u.pathname.replace(/~\w+\.(jpe?g|png|webp)$/i, '.$1');
                return u.href;
            }

            // Google / 其他常见
            if (host.includes('googleusercontent.com') || host.includes('ggpht.com')) {
                // 去掉 =sxxx 尺寸限制
                u.pathname = u.pathname.replace(/=s\d+(-[a-z]+)?$/i, '=s0');
                return u.href;
            }

            // 通用：去掉常见缩略图参数
            ['w', 'h', 'width', 'height', 'size', 'resize', 'thumb', 'thumbnail'].forEach(k => {
                if (u.searchParams.has(k) && parseInt(u.searchParams.get(k) || '0', 10) < 2000) {
                    u.searchParams.delete(k);
                }
            });
            return u.href;
        } catch {
            return url;
        }
    }

    // 从必应图片详情页(detailV2)地址栏 mediaurl 参数解码出原始图片地址
    function extractBingImageUrl() {
        if (!/bing\.com\/images\/search/i.test(location.href))
            return null;
        try {
            const u = new URL(location.href);
            const mediaurl = u.searchParams.get('mediaurl');
            if (!mediaurl)
                return null;
            let decoded = decodeURIComponent(mediaurl);
            // 必应的 mediaurl 是代理缩略图，真实原图常藏在其中的 riu 参数里（需二次解码）
            try {
                const riu = new URL(decoded).searchParams.get('riu');
                if (riu)
                    return decodeURIComponent(riu);
            }
            catch { }
            if (/^https?:\/\//i.test(decoded))
                return decoded;
        }
        catch { }
        return null;
    }

    // 从页面 img / picture / 背景 / meta 收集高清图片
    function collectPageImages() {
        const candidates = new Map(); // url -> score

        const scoreAndAdd = (raw, score = 1) => {
            let n = normalizeMediaUrl(raw) || normalizeUrl(String(raw || ''));
            if (!n || !/^https?:/i.test(n)) return;
            // 过滤明显小图 / 图标 / 表情
            if (/favicon|emoji|sprite|icon[_-]?|logo[_-]?|avatar.*s\d{2,3}|\/\d+x\d+\//i.test(n) && score < 5) return;
            if (n.length < 20) return;

            n = upgradeImageUrl(n);
            const prev = candidates.get(n) || 0;
            candidates.set(n, Math.max(prev, score));
        };

        try {
            // 0. 必应
            const bing = extractBingImageUrl();
            if (bing) scoreAndAdd(bing, 100);

            // 1. og:image / twitter:image（通常是高质量封面）
            document.querySelectorAll('meta[property="og:image"], meta[property="og:image:url"], meta[name="twitter:image"], meta[name="twitter:image:src"]').forEach(m => {
                scoreAndAdd(m.getAttribute('content'), 80);
            });

            // 2. <img> 及 srcset / data-* 
            document.querySelectorAll('img').forEach((img) => {
                const w = img.naturalWidth || img.width || 0;
                const h = img.naturalHeight || img.height || 0;
                const area = w * h;
                let score = 1;
                if (area > 800 * 800) score = 60;
                else if (area > 400 * 400) score = 30;
                else if (area > 200 * 200) score = 10;

                // 当前显示的图
                scoreAndAdd(img.currentSrc || img.src, score);

                // data-src / data-original / data-full 等懒加载原图
                ['data-src', 'data-original', 'data-full', 'data-fullsize', 'data-lazy-src', 'data-url', 'data-large', 'data-hires'].forEach(attr => {
                    const v = img.getAttribute(attr);
                    if (v) scoreAndAdd(v, score + 20);
                });

                // srcset 取最大的
                const srcset = img.getAttribute('srcset') || img.getAttribute('data-srcset');
                if (srcset) {
                    srcset.split(',').forEach(part => {
                        const [u, desc] = part.trim().split(/\s+/);
                        const multiplier = parseFloat(desc) || 1;
                        scoreAndAdd(u, score + multiplier * 5);
                    });
                }
            });

            // 3. <picture> <source>
            document.querySelectorAll('picture source').forEach(s => {
                scoreAndAdd(s.getAttribute('srcset') || s.getAttribute('src'), 40);
            });

            // 4. 平台特殊选择器
            const host = location.hostname.toLowerCase();

            // Instagram 主图
            if (host.includes('instagram.com')) {
                document.querySelectorAll('article img, [role="dialog"] img, img[src*="cdninstagram"]').forEach(img => {
                    scoreAndAdd(img.currentSrc || img.src, 70);
                });
            }

            // X / Twitter 媒体
            if (host.includes('x.com') || host.includes('twitter.com')) {
                document.querySelectorAll('[data-testid="tweetPhoto"] img, [data-testid="videoComponent"] img, img[src*="pbs.twimg.com"]').forEach(img => {
                    scoreAndAdd(img.currentSrc || img.src, 70);
                });
            }

            // Facebook
            if (host.includes('facebook.com') || host.includes('fb.')) {
                document.querySelectorAll('img[src*="fbcdn"], img[data-src*="fbcdn"]').forEach(img => {
                    scoreAndAdd(img.currentSrc || img.src || img.getAttribute('data-src'), 60);
                });
            }

            // TikTok
            if (host.includes('tiktok.com') || host.includes('douyin.com')) {
                document.querySelectorAll('img[src*="tiktokcdn"], video + img, [class*="cover"] img').forEach(img => {
                    scoreAndAdd(img.currentSrc || img.src, 50);
                });
            }

            // 5. performance 里已经加载过的大图
            try {
                performance.getEntriesByType('resource').forEach((e) => {
                    if (isImageUrl(e.name) && (e.transferSize || 0) > 30000) {
                        scoreAndAdd(e.name, 25);
                    }
                });
            } catch {}

            // 6. 脚本里出现的图片 URL
            document.querySelectorAll('script').forEach((s) => {
                const txt = (s.textContent || '').replace(/\\\//g, '/');
                if (txt.length > 1_500_000) return;
                const matches = txt.match(IMAGE_URL_RE) || [];
                matches.forEach(m => scoreAndAdd(m, 15));
            });

        } catch (err) {
            console.warn('[EdgeDL] 收集图片失败', err);
        }

        // 按分数排序，返回高质量优先
        return [...candidates.entries()]
            .sort((a, b) => b[1] - a[1])
            .map(([url]) => url);
    }

    // 扫描页面，收集可接管的视频 + 高清图片（去重，视频优先）
    function detectPageMedia() {
        // 敏感页面直接返回空，避免误嗅探
        if (isSensitivePage()) {
            console.log('[EdgeDL] 敏感页面，跳过媒体嗅探');
            return [];
        }
        const urls = new Set();
        const add = (raw) => {
            const n = normalizeMediaUrl(raw);
            if (n) urls.add(n);
        };
        try {
            // 视频部分（保持原逻辑）
            document.querySelectorAll('video, video source, audio, audio source').forEach((el) => {
                add(el.currentSrc || el.getAttribute('src'));
            });
            document.querySelectorAll('script').forEach((s) => {
                const txt = (s.textContent || '').replace(/\\\//g, '/');
                if (txt.length > 2_000_000) return;
                const matches = txt.match(VIDEO_URL_RE) || [];
                matches.forEach(add);
            });
            try {
                performance.getEntriesByType('resource').forEach((e) => add(e.name));
            } catch {}

            // 图片部分（新增强）
            const images = collectPageImages();
            images.forEach(u => urls.add(u));
        }
        catch (err) {
            console.warn('[EdgeDL] 检测页面媒体失败', err);
        }
        return [...urls];
    }

    function registerMenu() {
        if (menuRegistered)
            return;
        if (typeof GM_registerMenuCommand !== 'function')
            return;
        // 更改默认下载器
        MP.reg('更改默认下载器', () => {
            showDownloadPicker(() => { });
        });
        // 切换站点接管状态
        MP.reg('切换本站接管状态', async () => {
            const added = await toggleSiteIntercept();
            showToast(added ? '已禁止接管本站' : '已允许接管本站', { type: 'info', duration: 1500 });
        });
// 检测本页媒体（视频 + 图片）并接管下载（实现见 actionDetectAndDownload）
        MP.reg('检测本页媒体并接管', () => {
            actionDetectAndDownload();
        });
// 检测本页媒体并用 VLC 播放（实现见 actionDetectVLC）
        MP.reg('检测本页媒体并用 VLC 播放', () => {
            actionDetectVLC();
        });
        // 提取本页链接并用 YTDLnis 下载（适合 YouTube / Bilibili / TikTok 等页面级链接）
        MP.reg('提取本页链接并用 YTDLnis 下载', () => {
            openInYTDLnis(location.href);
        });
        // 复制本页 / 检测到的视频链接到剪贴板
        MP.reg('复制视频链接', () => {
            copyVideoLink();
        });
// 悬浮下载按钮开关（实现见 toggleFloatButtons）
        MP.reg('切换悬浮下载按钮', () => {
            void toggleFloatButtons();
        });
        // 打开页面内设置面板（与悬浮设置按钮同一入口）
        MP.reg('打开插件设置面板', () => {
            void showSettingsPanel();
        });
        // 显示 / 隐藏悬浮设置按钮
        MP.reg('显示/隐藏悬浮设置按钮', async () => {
            const cur = await GM_getValue(FAB_ENABLED_KEY, true);
            const next = !cur;
            await GM_setValue(FAB_ENABLED_KEY, next);
            if (next) {
                await initSettingsFab();
                showToast('已显示悬浮设置按钮', { type: 'info', duration: 1600 });
            } else {
                document.getElementById(FAB_ELEM_ID)?.remove();
                showToast('已隐藏悬浮设置按钮', { type: 'info', duration: 1600 });
            }
        });
        menuRegistered = true;
    }

    /**
     * 唤起 YTDLnis。
     * 包名 com.deniscerri.ytdl 正确，但 App 不在 Play 商店；
     * 若 Intent 匹配失败，Edge 会误跳商店。因此：
     * - 不再自动静默跳 Intent（避免误进商店）
     * - 优先系统分享 / 可点面板
     * - Intent 使用 type=video/* 以匹配 YTDLnis 的 BROWSABLE VIEW 过滤器
     */
    function openInYTDLnis(pageUrl) {
        if (!pageUrl || !/^https?:\/\//i.test(pageUrl)) {
            showToast('当前页面没有有效链接', { type: 'error', duration: 1500 });
            return;
        }
        const title = extractMediaTitle() || document.title || '视频';
        const intents = buildYTDLnisIntents(pageUrl);
        // 不自动 launch，直接出面板，避免误跳 Play 商店
        showYTDLnisLaunchPanel(pageUrl, title, intents);
    }

    /** 生成尽量能命中 ShareActivity 的 Intent 列表（带 BROWSABLE + mime） */
    function buildYTDLnisIntents(pageUrl) {
        const PKG = 'com.deniscerri.ytdl';
        const COMP = 'com.deniscerri.ytdl/com.deniscerri.ytdl.receiver.ShareActivity';
        const encoded = encodeURIComponent(pageUrl);
        const scheme = /^https:/i.test(pageUrl) ? 'https' : 'http';
        const path = encodeIntentData(pageUrl.replace(/^https?:\/\//i, ''));
        const fb = `;S.browser_fallback_url=${encodeURIComponent(pageUrl)}`;
        // YTDLnis Manifest：http(s) + video/*|audio/* 带 BROWSABLE，比纯 SEND 更容易被浏览器放行
        return [
            // 关键：VIEW + video/* + package（匹配 BROWSABLE 过滤器，减少误跳商店）
            `intent://${path}#Intent;scheme=${scheme};type=video/*;package=${PKG};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;category=android.intent.category.DEFAULT${fb};end`,
            // VIEW + video/* + 显式 component
            `intent://${path}#Intent;scheme=${scheme};type=video/*;package=${PKG};component=${COMP};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;category=android.intent.category.DEFAULT${fb};end`,
            // 已知域名（YouTube 等）纯 VIEW
            `intent://${path}#Intent;scheme=${scheme};package=${PKG};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE${fb};end`,
            // SEND（官方 Tasker 方式；部分浏览器可能拒收）
            `intent:#Intent;action=android.intent.action.SEND;type=text/plain;package=${PKG};component=${COMP};S.android.intent.extra.TEXT=${encoded};end`,
        ];
    }

    function launchIntentUrl(intentUrl) {
        try {
            const a = document.createElement('a');
            a.href = intentUrl;
            a.rel = 'noopener';
            a.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
            document.body.appendChild(a);
            a.click();
            a.remove();
        } catch (e) {
            try { window.location.href = intentUrl; } catch (_) { /* ignore */ }
        }
    }

    /** 页面中央面板：系统分享优先，Intent 为可选项（避免自动跳商店） */
    function showYTDLnisLaunchPanel(pageUrl, title, intents) {
        document.getElementById('edgedl-ytdlnis-panel')?.remove();

        const host = document.createElement('div');
        host.id = 'edgedl-ytdlnis-panel';
        host.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);font-family:system-ui,sans-serif;';
        const safeTitle = String(title || '').slice(0, 60).replace(/[<>&]/g, '');
        host.innerHTML = `
            <div style="background:#1e1e1e;color:#fff;border-radius:16px;padding:20px 18px;width:min(320px,90vw);box-shadow:0 12px 40px rgba(0,0,0,.5);">
                <div style="font-size:16px;font-weight:600;margin-bottom:6px;">发送到 YTDLnis</div>
                <div style="font-size:12px;opacity:.75;margin-bottom:14px;word-break:break-all;line-height:1.4;">${safeTitle}${title && title.length > 60 ? '…' : ''}</div>
                <div style="font-size:11px;color:#f0c14b;margin-bottom:12px;line-height:1.45;">提示：YTDLnis 不在 Play 商店。若点「尝试打开」跳到商店，请改用下面「系统分享」或「复制链接」。</div>
                <button id="edgedl-ytdlnis-share" type="button" style="display:block;width:100%;background:#1a73e8;color:#fff;border:none;padding:12px;border-radius:10px;font-size:15px;font-weight:600;margin-bottom:10px;">系统分享 → 选 YTDLnis</button>
                <a id="edgedl-ytdlnis-open" href="${intents[0] || '#'}" style="display:block;text-align:center;background:#333;color:#fff;text-decoration:none;padding:11px;border-radius:10px;font-size:14px;margin-bottom:8px;">尝试直接打开</a>
                <button id="edgedl-ytdlnis-copy" type="button" style="display:block;width:100%;background:transparent;color:#9ecbff;border:1px solid #444;padding:10px;border-radius:10px;font-size:13px;margin-bottom:8px;">复制链接，打开 App 粘贴</button>
                <button id="edgedl-ytdlnis-close" type="button" style="display:block;width:100%;background:transparent;color:#aaa;border:none;padding:8px;font-size:13px;">取消</button>
            </div>`;
        document.body.appendChild(host);

        const close = () => host.remove();
        host.addEventListener('click', (e) => { if (e.target === host) close(); });
        host.querySelector('#edgedl-ytdlnis-close')?.addEventListener('click', close);

        // 主按钮：系统分享（最稳，不会进商店）
        host.querySelector('#edgedl-ytdlnis-share')?.addEventListener('click', async () => {
            if (typeof navigator.share === 'function') {
                try {
                    await navigator.share({
                        title: String(title || '').slice(0, 80),
                        text: pageUrl,
                        url: pageUrl,
                    });
                    close();
                } catch (_) {
                    showToast('已取消分享', { type: 'info', duration: 1200 });
                }
            } else {
                const ok = setClipboardText(pageUrl);
                close();
                showToast(ok ? '已复制链接，请打开 YTDLnis 粘贴' : '复制失败', { type: ok ? 'info' : 'error', duration: 2500 });
            }
        });

        // 次按钮：用户主动点再试 Intent（仍可能被 Edge 送去商店）
        host.querySelector('#edgedl-ytdlnis-open')?.addEventListener('click', () => {
            showToast('正在尝试打开…若跳到商店请改用系统分享', { type: 'info', duration: 2800 });
            (intents || []).slice(1).forEach((u, i) => {
                setTimeout(() => launchIntentUrl(u), 350 * (i + 1));
            });
            setTimeout(close, 600);
        });

        host.querySelector('#edgedl-ytdlnis-copy')?.addEventListener('click', () => {
            const ok = setClipboardText(pageUrl);
            close();
            showToast(ok ? '已复制，打开 YTDLnis 粘贴即可' : '复制失败', { type: ok ? 'info' : 'error', duration: 2500 });
        });
    }

    /** 复制当前页或检测到的最佳媒体链接到剪贴板 */
    function copyVideoLink() {
        try {
            let link = location.href;
            let label = '本页链接';
            if (!isSensitivePage()) {
                const found = detectPageMedia();
                const videos = found.filter(u => isVideoUrl(u) || /\.m3u8/i.test(u));
                if (videos.length) {
                    link = videos.find(u => /\.m3u8/i.test(u)) || videos[0];
                    label = '视频链接';
                } else if (found.length && isImageUrl(found[0])) {
                    // 仅图片时仍复制本页 URL 更实用（YTDLnis 等按页面解析）
                    link = location.href;
                    label = '本页链接';
                }
            }
            if (!link || !/^https?:\/\//i.test(link)) {
                showToast('没有可复制的有效链接', { type: 'error', duration: 1500 });
                return;
            }
            const ok = setClipboardText(link);
            if (ok) {
                const short = link.length > 42 ? link.slice(0, 40) + '…' : link;
                showToast(`已复制${label}：${short}`, { type: 'info', duration: 2200 });
            } else {
                showToast('复制失败，请手动选择地址栏复制', { type: 'error', duration: 2500 });
            }
        } catch (err) {
            console.warn('[EdgeDL] 复制链接失败', err);
            showToast('复制失败', { type: 'error', duration: 2000 });
        }
    }

    function setClipboardText(text) {
        try {
            if (typeof GM_setClipboard === 'function') {
                GM_setClipboard(text, 'text');
                return true;
            }
        } catch (e) { /* fall through */ }
        try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                navigator.clipboard.writeText(text);
                return true;
            }
        } catch (e) { /* fall through */ }
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
            document.body.appendChild(ta);
            ta.select();
            ta.setSelectionRange(0, text.length);
            const ok = document.execCommand('copy');
            ta.remove();
            return !!ok;
        } catch (e) {
            return false;
        }
    }

    function initDeepSeekHandler() {
        if (!location.hostname.includes('download.deepseek.com'))
            return;
        const APK_URL = "https://download.deepseek.com/apk/deepseek.apk";
        const takeover = (e) => {
            if (!e || e.defaultPrevented)
                return;
            e.preventDefault?.();
            e.stopPropagation?.();
            e.stopImmediatePropagation?.();
            requestDownload(APK_URL);
            return false;
        };
        document.addEventListener('click', e => {
            if (!e || e.defaultPrevented)
                return;
            let el = e.target;
            while (el && el !== document.documentElement) {
                if ((el.textContent || '').includes('下载 APK 文件')) {
                    takeover(e);
                    return;
                }
                el = el.parentElement;
            }
        }, true);
    }

    // =====================================================================
    //  悬浮下载按钮（图片 + 短视频）—— 本地修复版
    //  修复：不再对小图标 / favicon / 搜索结果图标做 DOM 包裹，避免页面图标异常
    // =====================================================================
    async function initFloatingMediaButtons() {
        // 用户关闭了悬浮按钮
        try {
            const enabled = await GM_getValue(FLOAT_BUTTONS_KEY, true);
            if (!enabled) {
                console.log('[EdgeDL] 悬浮下载按钮已在设置中关闭');
                return;
            }
        } catch (_) {}

        // 敏感页不注入
        try {
            if (typeof isSensitivePage === 'function' && isSensitivePage()) {
                console.log('[EdgeDL] 敏感页面，跳过悬浮下载按钮');
                return;
            }
        } catch (_) {}

        const host = (location.hostname || '').toLowerCase().replace(/^www\./, '');

        // 搜索引擎结果页：完全不注入悬浮按钮（favicon / 结果图标最容易被破坏）
        const SEARCH_HOST_RE = /(^|\.)(bing\.com|google\.[a-z.]+|baidu\.com|sogou\.com|so\.com|yahoo\.com|duckduckgo\.com|yandex\.[a-z.]+|search\.brave\.com|ecosia\.org)/i;
        if (SEARCH_HOST_RE.test(host)) {
            console.log('[EdgeDL] 搜索引擎页面，跳过悬浮下载按钮（保护网站图标）');
            return;
        }

        // 主流长视频 / 流媒体站：禁止给 <video> 挂悬浮按钮（会破坏播放器 DOM / 抢触摸事件）
        const VIDEO_PLAYER_HOST_RE = /(^|\.)(youtube\.com|youtu\.be|bilibili\.com|b23\.tv|iqiyi\.com|youku\.com|v\.qq\.com|qq\.com|mgtv\.com|sohu\.com|le\.com|pptv\.com|acfun\.cn|netflix\.com|hulu\.com|disneyplus\.com|primevideo\.com|twitch\.tv|vimeo\.com|dailymotion\.com|dai\.ly|niconico\.jp|nicovideo\.jp|ixigua\.com|douyin\.com|kuaishou\.com|haokan\.baidu\.com|y\.qq\.com|music\.163\.com|open\.spotify\.com|pornhub\.com|xvideos\.com|xnxx\.com|missav\.|javbus\.|javdb\.)/i;

        // 短视频 / 社交图文站：允许视频悬浮按钮（仍不改 video DOM 结构）
        const SHORT_VIDEO_HOST_RE = /(^|\.)(tiktok\.com|instagram\.com|facebook\.com|fb\.com|fb\.watch|threads\.(net|com)|x\.com|twitter\.com|reddit\.com|pinterest\.com|pin\.it|t\.me|telegram\.me)/i;

        const allowVideoFloat = SHORT_VIDEO_HOST_RE.test(host) && !VIDEO_PLAYER_HOST_RE.test(host);
        // 长视频站完全不挂 video 按钮；其它站点默认也不挂 video 按钮，仅图片（避免未知播放器冲突）
        const enableVideoFloat = allowVideoFloat;

        const isMobile = (() => {
            const ua = navigator.userAgent || '';
            const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            const small = Math.min(screen.width, screen.height) < 820;
            return /Android|iPhone|iPad|iPod|Mobile|BlackBerry|IEMobile|Opera Mini/i.test(ua) || (touch && small);
        })();

        // 提高最小尺寸阈值，减少对小图/图标的误伤
        const CFG = {
            minW: isMobile ? 72 : 96,
            minH: isMobile ? 72 : 96,
            size: isMobile ? 38 : 28,
            opacity: isMobile ? 0.9 : 0.82,
        };

        function getBestFromSrcset(srcset) {
            if (!srcset) return null;
            let best = null, maxW = 0;
            srcset.split(',').forEach(part => {
                const [url, desc] = part.trim().split(/\s+/);
                if (!url) return;
                const w = desc && desc.endsWith('w') ? parseInt(desc) : 0;
                if (w > maxW) { maxW = w; best = url; }
                else if (!best) best = url;
            });
            return best;
        }

        function getBestImageUrl(img) {
            const fromSrcset = getBestFromSrcset(img.srcset || img.getAttribute('data-srcset'));
            if (fromSrcset) return fromSrcset;
            const candidates = [
                img.currentSrc, img.src,
                img.getAttribute('data-src'),
                img.getAttribute('data-original'),
                img.getAttribute('data-lazy-src'),
                img.getAttribute('data-url'),
                img.getAttribute('data-large'),
                img.getAttribute('data-origin'),
                img.getAttribute('data-src-large'),
            ];
            for (const c of candidates) {
                if (c && !c.startsWith('data:') && c.length > 10) return c;
            }
            return img.src || null;
        }

        function getBestVideoUrl(video) {
            const sources = video.querySelectorAll('source');
            for (const s of sources) {
                const src = s.src || s.getAttribute('data-src');
                if (src && !src.startsWith('blob:') && !src.startsWith('mediasource:')) return src;
            }
            const candidates = [
                video.currentSrc, video.src,
                video.getAttribute('data-src'),
                video.getAttribute('data-video'),
                video.getAttribute('data-url'),
                video.getAttribute('data-original'),
            ];
            for (const c of candidates) {
                if (c && !c.startsWith('blob:') && !c.startsWith('data:') && !c.startsWith('mediasource:')) return c;
            }
            return null;
        }

        function getElementTitle(el) {
            const candidates = [
                el.getAttribute('title'),
                el.getAttribute('alt'),
                el.getAttribute('aria-label'),
                el.closest('[title]')?.getAttribute('title'),
                el.closest('figure')?.querySelector('figcaption')?.textContent?.trim(),
                el.closest('[data-title]')?.getAttribute('data-title'),
            ];
            for (const c of candidates) {
                if (c && c.trim().length > 1) return c.trim();
            }
            try {
                return (typeof extractMediaTitle === 'function' && extractMediaTitle()) || document.title || '';
            } catch (_) {
                return document.title || '';
            }
        }

        // ===== 核心修复：判断是否为图标 / UI 小图，坚决不包裹 =====
        function isLikelyIconOrUI(img) {
            if (!img || img.tagName !== 'IMG') return true;

            const src = (img.currentSrc || img.src || img.getAttribute('data-src') || img.getAttribute('data-original') || '').toLowerCase();
            const cls = (img.className && typeof img.className === 'string' ? img.className : '').toLowerCase();
            const id = (img.id || '').toLowerCase();
            const alt = (img.alt || '').toLowerCase();
            const title = (img.title || '').toLowerCase();

            // 1. URL / 文件名特征
            if (/favicon|icon[_-]?|logo[_-]?|sprite|emoji|emoticon|avatar.*(?:s\d{2,3}|_\d{2,3})|\/\d{1,3}x\d{1,3}[\/._]|[-_](16|24|32|48|64)x\1|apple-touch-icon|site-icon|brand[_-]?logo/i.test(src)) {
                return true;
            }

            // 2. class / id / alt / title
            if (/icon|logo|favicon|sprite|emoji|avatar|thumb|badge|button|nav|menu|toolbar|ui[_-]/i.test(cls + ' ' + id + ' ' + alt + ' ' + title)) {
                return true;
            }

            // 3. 尺寸（已加载的优先用 natural，其次 client）
            const nw = img.naturalWidth || 0;
            const nh = img.naturalHeight || 0;
            const cw = img.clientWidth || img.width || 0;
            const ch = img.clientHeight || img.height || 0;

            // 自然尺寸明确很小 → 图标
            if (nw > 0 && nh > 0 && (nw < 72 || nh < 72)) return true;
            // 显示尺寸很小
            if (cw > 0 && ch > 0 && (cw < CFG.minW || ch < CFG.minH)) return true;

            // 4. 父级结构（搜索结果、导航、工具栏等）
            try {
                if (img.closest('button, nav, header, footer, [role="toolbar"], [role="menubar"], [role="navigation"], [role="banner"], cite, .b_attribution, .tptt, [class*="favicon"], [class*="site-icon"], [class*="result-icon"], [class*="serp"], [data-testid*="icon"]')) {
                    return true;
                }
                // 父级本身很小
                const p = img.parentElement;
                if (p) {
                    const pw = p.clientWidth || 0;
                    const ph = p.clientHeight || 0;
                    if (pw > 0 && ph > 0 && pw < 80 && ph < 80) return true;
                }
            } catch (_) {}

            return false;
        }

        function shouldSkipVideo(video) {
            if (!enableVideoFloat) return true;
            // 不处理 blob/mediasource（播放器内部流，外链下载器无法直接用）
            const src = video.currentSrc || video.src || '';
            if (src.startsWith('blob:') || src.startsWith('mediasource:')) return true;
            // 已有可下载外链才挂按钮
            if (!getBestVideoUrl(video)) return true;
            // 跳过过小或明显是广告/预览的极小元素
            const w = video.clientWidth || video.videoWidth || 0;
            const h = video.clientHeight || video.videoHeight || 0;
            if (w > 0 && h > 0 && (w < CFG.minW || h < CFG.minH)) return true;
            // 跳过全屏主播放器倾向：占屏幕大部分且有 controls 的长视频
            try {
                const vw = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
                const vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
                if (w >= vw * 0.7 && h >= vh * 0.35) return true;
            } catch (_) {}
            return false;
        }

        function styleBtn(btn, isVideo) {
            const s = btn.style;
            s.setProperty('position', 'absolute', 'important');
            s.setProperty('top', isMobile ? '8px' : '6px', 'important');
            s.setProperty('right', isMobile ? '8px' : '6px', 'important');
            s.setProperty('width', CFG.size + 'px', 'important');
            s.setProperty('height', CFG.size + 'px', 'important');
            s.setProperty('background', isVideo ? 'rgba(220,38,38,0.88)' : 'rgba(0,0,0,0.68)', 'important');
            s.setProperty('color', '#fff', 'important');
            s.setProperty('border-radius', '50%', 'important');
            s.setProperty('display', 'flex', 'important');
            s.setProperty('align-items', 'center', 'important');
            s.setProperty('justify-content', 'center', 'important');
            s.setProperty('cursor', 'pointer', 'important');
            s.setProperty('z-index', '2147483646', 'important');
            s.setProperty('opacity', String(CFG.opacity), 'important');
            s.setProperty('box-shadow', '0 2px 12px rgba(0,0,0,0.45)', 'important');
            s.setProperty('user-select', 'none', 'important');
            s.setProperty('pointer-events', 'auto', 'important');
            s.setProperty('-webkit-tap-highlight-color', 'transparent', 'important');
            s.setProperty('touch-action', 'manipulation', 'important');
            s.setProperty('transition', 'transform 0.15s, opacity 0.15s, background 0.15s', 'important');
        }

        function bindBtnEvents(btn, target, isVideo) {
            const handleDownload = (e) => {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation?.();

                let url = isVideo ? getBestVideoUrl(target) : getBestImageUrl(target);
                if (!url) {
                    showToast('未找到可下载地址', { type: 'error', duration: 1800 });
                    return;
                }
                if (!isVideo && typeof upgradeImageUrl === 'function') {
                    try { url = upgradeImageUrl(url) || url; } catch (_) {}
                }
                const title = getElementTitle(target);
                let filename;
                try {
                    const ext = (typeof guessExtension === 'function') ? guessExtension(url) : (isVideo ? 'mp4' : 'jpg');
                    const base = (typeof sanitizeFilename === 'function')
                        ? sanitizeFilename(title, url)
                        : (title || 'media').replace(/[\\/:*?"<>|]/g, '_').slice(0, 80);
                    filename = base.endsWith('.' + ext) ? base : (base + '.' + ext);
                } catch (_) {
                    filename = (isVideo ? 'video_' : 'image_') + Date.now() + (isVideo ? '.mp4' : '.jpg');
                }
                requestDownload(url, filename);
            };

            btn.addEventListener('click', handleDownload, true);

            if (isMobile) {
                btn.addEventListener('touchstart', () => {
                    btn.style.setProperty('transform', 'scale(0.9)', 'important');
                    btn.style.setProperty('opacity', '1', 'important');
                }, { passive: true });
                btn.addEventListener('touchend', () => {
                    btn.style.setProperty('transform', 'scale(1)', 'important');
                    btn.style.setProperty('opacity', String(CFG.opacity), 'important');
                }, { passive: true });
                btn.addEventListener('touchcancel', () => {
                    btn.style.setProperty('transform', 'scale(1)', 'important');
                }, { passive: true });
            } else {
                btn.addEventListener('mouseenter', () => {
                    btn.style.setProperty('opacity', '1', 'important');
                    btn.style.setProperty('transform', 'scale(1.12)', 'important');
                    btn.style.setProperty('background', isVideo ? 'rgba(220,38,38,0.95)' : 'rgba(0,120,255,0.9)', 'important');
                });
                btn.addEventListener('mouseleave', () => {
                    btn.style.setProperty('opacity', String(CFG.opacity), 'important');
                    btn.style.setProperty('transform', 'scale(1)', 'important');
                    btn.style.setProperty('background', isVideo ? 'rgba(220,38,38,0.88)' : 'rgba(0,0,0,0.68)', 'important');
                });
            }
        }

        function createBtn(target, isVideo) {
            if (!target || target.dataset.edgedlBtn) return;
            if (target.parentElement?.classList?.contains('edgedl-media-wrap')) {
                target.dataset.edgedlBtn = '1';
                return;
            }

            if (isVideo) {
                if (shouldSkipVideo(target)) {
                    target.dataset.edgedlBtn = 'skip';
                    return;
                }
                // 关键：绝不包裹 <video>，避免破坏播放器布局 / 全屏 / 手势
                target.dataset.edgedlBtn = '1';
                let hostEl = target.parentElement;
                if (!hostEl) return;
                try {
                    const cs = window.getComputedStyle(hostEl);
                    if (cs.position === 'static') {
                        // 仅在父级未定位时给父级加 relative，不移动 video 节点
                        hostEl.style.setProperty('position', 'relative', 'important');
                    }
                } catch (_) {}

                const btn = document.createElement('div');
                btn.className = 'edgedl-float-btn edgedl-float-video';
                btn.title = '下载视频（EdgeDL）';
                const svgSize = isMobile ? 18 : 15;
                btn.innerHTML = `<svg width="${svgSize}" height="${svgSize}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
                styleBtn(btn, true);
                bindBtnEvents(btn, target, true);
                hostEl.appendChild(btn);
                return;
            }

            // ===== 图片：先判断是否图标 / 太小，再决定是否包裹 =====
            // 已经是图标或 UI 元素 → 直接跳过，永不包裹
            if (isLikelyIconOrUI(target)) {
                target.dataset.edgedlBtn = 'skip-icon';
                return;
            }

            // 图片尚未加载完成（natural 尺寸为 0）时，等 load 后再决定，避免误伤
            const nw = target.naturalWidth || 0;
            const nh = target.naturalHeight || 0;
            if (nw === 0 && nh === 0 && !target.complete) {
                target.dataset.edgedlBtn = 'pending';
                const onLoad = () => {
                    // load 后重新走一遍逻辑
                    target.dataset.edgedlBtn = '';
                    createBtn(target, false);
                };
                target.addEventListener('load', onLoad, { once: true });
                // 超时兜底：3 秒后如果还是 0 就放弃
                setTimeout(() => {
                    if (target.dataset.edgedlBtn === 'pending') {
                        target.dataset.edgedlBtn = 'skip-timeout';
                    }
                }, 3000);
                return;
            }

            // 再次用尺寸过滤（防止 isLikelyIconOrUI 漏判）
            if ((nw > 0 && nh > 0 && (nw < CFG.minW || nh < CFG.minH)) ||
                ((target.clientWidth || 0) > 0 && (target.clientHeight || 0) > 0 &&
                 (target.clientWidth < CFG.minW || target.clientHeight < CFG.minH))) {
                target.dataset.edgedlBtn = 'skip-small';
                return;
            }

            // 真正需要悬浮按钮的大图才包裹
            target.dataset.edgedlBtn = '1';
            const wrap = document.createElement('div');
            wrap.className = 'edgedl-media-wrap';
            // 尽量不破坏原有布局：只用 relative + inline-block，去掉 line-height:0
            wrap.style.cssText = 'position:relative!important;display:inline-block!important;max-width:100%!important;vertical-align:middle!important;';
            const parent = target.parentNode;
            if (!parent) return;
            parent.insertBefore(wrap, target);
            wrap.appendChild(target);

            const btn = document.createElement('div');
            btn.className = 'edgedl-float-btn';
            btn.title = '下载图片（EdgeDL）';
            const svgSize = isMobile ? 18 : 15;
            btn.innerHTML = `<svg width="${svgSize}" height="${svgSize}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
            styleBtn(btn, false);
            bindBtnEvents(btn, target, false);
            wrap.appendChild(btn);

            // 二次尺寸检查（万一布局变化导致实际很小）
            const checkSize = () => {
                const w = target.clientWidth || target.naturalWidth || 0;
                const h = target.clientHeight || target.naturalHeight || 0;
                if (w > 0 && h > 0 && (w < CFG.minW || h < CFG.minH)) {
                    try { wrap.replaceWith(target); } catch (_) { wrap.remove(); }
                    target.dataset.edgedlBtn = 'skip-recheck';
                }
            };
            setTimeout(checkSize, 400);
            setTimeout(checkSize, 1500);
        }

        function process(root) {
            (root || document).querySelectorAll('img:not([data-edgedl-btn])').forEach(img => {
                if (!img.src && !img.currentSrc && !img.srcset && !img.getAttribute('data-src')) return;
                // 提前跳过明显 UI 区域
                try {
                    if (img.closest('button, nav, header, footer, [role="toolbar"], [role="menubar"], [role="navigation"]')) return;
                } catch (_) {}
                createBtn(img, false);
            });
            if (enableVideoFloat) {
                (root || document).querySelectorAll('video:not([data-edgedl-btn])').forEach(video => {
                    createBtn(video, true);
                });
            }
        }

        let processTimer = null;
        const scheduleProcess = () => {
            if (processTimer) return;
            processTimer = setTimeout(() => {
                processTimer = null;
                try { process(); } catch (e) { console.warn('[EdgeDL] process error', e); }
            }, 300);
        };

        const start = () => {
            process();
            setTimeout(() => process(), 1000);
            setTimeout(() => process(), 3000);

            const obs = new MutationObserver((mutations) => {
                let need = false;
                for (const m of mutations) {
                    if (m.type === 'childList') {
                        m.addedNodes.forEach(node => {
                            if (node.nodeType !== 1) return;
                            if (node.tagName === 'IMG') createBtn(node, false);
                            else if (enableVideoFloat && node.tagName === 'VIDEO') createBtn(node, true);
                            else need = true;
                        });
                    } else if (m.type === 'attributes') {
                        const t = m.target;
                        if (t.tagName === 'IMG' && !t.dataset.edgedlBtn) createBtn(t, false);
                        else if (enableVideoFloat && t.tagName === 'VIDEO' && !t.dataset.edgedlBtn) createBtn(t, true);
                    }
                }
                if (need) scheduleProcess();
            });
            obs.observe(document.documentElement, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['src', 'srcset', 'data-src', 'data-original']
            });

            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible') scheduleProcess();
            });
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', start, { once: true });
        } else {
            if (document.body) start();
            else document.addEventListener('DOMContentLoaded', start, { once: true });
        }

        console.log(`[EdgeDL] 悬浮下载按钮已启用 (${isMobile ? '手机' : '桌面'}; videoFloat=${enableVideoFloat}; host=${host}) [local-icon-fix]`);
    }

/* =====================================================================
     * 悬浮设置按钮（可移动 / 可锁定）+ 页面内设置面板
     * - 位置与锁定状态存 GM 存储，刷新后保持
     * - 单击打开设置面板；长按约 0.6 秒切换锁定；未锁定时可拖动，松手保存位置
     * - 面板动作与 Tampermonkey 菜单命令一致，复用同一批实现
     * ===================================================================== */
    const FAB_POS_KEY = 'edgedl-settings-fab-pos';
    const FAB_LOCK_KEY = 'edgedl-settings-fab-locked';
    const FAB_ENABLED_KEY = 'edgedl-settings-fab-enabled';
    const FAB_ELEM_ID = 'edgedl-settings-fab';
    const PANEL_ELEM_ID = 'edgedl-settings-panel';
    const FAB_SIZE = 52;

    /** 检测本页媒体（视频 + 图片）并接管下载（菜单与设置面板共用） */
    function actionDetectAndDownload() {
        if (isSensitivePage()) {
            showToast('当前为敏感页面（登录/支付/购物等），已禁止媒体嗅探', { type: 'info', duration: 2500 });
            return;
        }
        const found = detectPageMedia();
        if (!found.length) {
            showToast('未检测到可接管的媒体链接', { type: 'info', duration: 1500 });
            return;
        }
        const target = found.find((u) => /\.m3u8/i.test(u))
            || found.find((u) => isVideoUrl(u))
            || found[0];
        const title = extractMediaTitle();
        const filename = sanitizeFilename(title, target);
        const isImg = isImageUrl(target) && !isVideoUrl(target);
        showToast('检测到 ' + found.length + ' 个媒体源，正在接管' + (isImg ? '图片' : '视频') + (title ? '：' + title.slice(0, 18) : ''), { type: 'info', duration: 1800 });
        void requestDownload(target, filename);
    }

    /** 检测本页媒体并用 VLC 播放（菜单与设置面板共用） */
    function actionDetectVLC() {
        if (isSensitivePage()) {
            showToast('当前为敏感页面（登录/支付/购物等），已禁止媒体嗅探', { type: 'info', duration: 2500 });
            return;
        }
        const found = detectPageMedia();
        const videos = found.filter((u) => isVideoUrl(u) || /\.m3u8/i.test(u));
        if (!videos.length) {
            if (found.length) {
                showToast('本页只有图片，请用「检测本页媒体并接管」下载', { type: 'info', duration: 2200 });
            } else {
                showToast('未检测到可播放的视频链接', { type: 'info', duration: 1500 });
            }
            return;
        }
        const target = videos.find((u) => /\.m3u8/i.test(u)) || videos[0];
        const title = extractMediaTitle();
        showToast('正在用 VLC 播放' + (title ? '：' + title.slice(0, 18) : ''), { type: 'info', duration: 1800 });
        openInVLC(target);
    }

    /** 开关图片/视频悬浮下载按钮（菜单与设置面板共用） */
    async function toggleFloatButtons() {
        const cur = await GM_getValue(FLOAT_BUTTONS_KEY, true);
        const next = !cur;
        await GM_setValue(FLOAT_BUTTONS_KEY, next);
        if (!next) {
            try {
                document.querySelectorAll('.edgedl-float-btn').forEach((el) => el.remove());
                document.querySelectorAll('.edgedl-media-wrap').forEach((wrap) => {
                    const img = wrap.querySelector('img');
                    if (img) {
                        img.removeAttribute('data-edgedl-btn');
                        wrap.replaceWith(img);
                    } else {
                        wrap.remove();
                    }
                });
                document.querySelectorAll('img[data-edgedl-btn], video[data-edgedl-btn]').forEach((el) => {
                    el.removeAttribute('data-edgedl-btn');
                });
            } catch (e) {
                console.warn('[EdgeDL] 移除悬浮按钮失败', e);
            }
            showToast('已关闭悬浮下载按钮', { type: 'info', duration: 1800 });
        } else {
            showToast('已开启悬浮下载按钮，请刷新页面生效', { type: 'info', duration: 2200 });
        }
        return next;
    }

    async function getFabLocked() {
        return !!(await GM_getValue(FAB_LOCK_KEY, false));
    }

    function applyFabLockVisual(btn, locked) {
        btn.dataset.locked = locked ? '1' : '0';
        btn.style.cursor = locked ? 'default' : 'move';
        const badge = btn.querySelector('.edgedl-fab-lock');
        if (badge) badge.style.display = locked ? 'flex' : 'none';
    }

    async function setFabLocked(locked, silent) {
        const next = !!locked;
        await GM_setValue(FAB_LOCK_KEY, next);
        const btn = document.getElementById(FAB_ELEM_ID);
        if (btn) applyFabLockVisual(btn, next);
        if (!silent) {
            showToast(next ? '设置按钮已锁定位置' : '设置按钮已解锁，可拖动', { type: 'info', duration: 1600 });
        }
        return next;
    }

    function clampFabPos(pos) {
        const maxLeft = Math.max(4, window.innerWidth - FAB_SIZE - 4);
        const maxTop = Math.max(4, window.innerHeight - FAB_SIZE - 4);
        const left = Number.isFinite(pos && pos.left) ? pos.left : maxLeft;
        const top = Number.isFinite(pos && pos.top) ? pos.top : Math.round(window.innerHeight * 0.62);
        return {
            left: Math.min(Math.max(4, left), maxLeft),
            top: Math.min(Math.max(4, top), maxTop),
        };
    }

    function applyFabPos(btn, pos) {
        const p = clampFabPos(pos);
        btn.style.left = p.left + 'px';
        btn.style.top = p.top + 'px';
        return p;
    }

    /** 拖动 / 长按锁定 / 短按开面板 */
    function bindFabDrag(btn) {
        let startX = 0;
        let startY = 0;
        let baseLeft = 0;
        let baseTop = 0;
        let pressed = false;
        let moved = false;
        let longPressed = false;
        let timer = null;

        const clearTimer = () => {
            if (timer) {
                clearTimeout(timer);
                timer = null;
            }
        };

        btn.addEventListener('pointerdown', (e) => {
            if (typeof e.button === 'number' && e.button !== 0) return;
            pressed = true;
            moved = false;
            longPressed = false;
            startX = e.clientX;
            startY = e.clientY;
            baseLeft = parseFloat(btn.style.left) || 0;
            baseTop = parseFloat(btn.style.top) || 0;
            try { btn.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
            clearTimer();
            timer = setTimeout(async () => {
                longPressed = true;
                const cur = await getFabLocked();
                await setFabLocked(!cur);
                try { if (navigator.vibrate) navigator.vibrate(20); } catch (_) { /* ignore */ }
            }, 600);
            e.preventDefault();
        });

        btn.addEventListener('pointermove', (e) => {
            if (!pressed) return;
            if (btn.dataset.locked === '1') return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (!moved && Math.abs(dx) + Math.abs(dy) > 6) {
                moved = true;
                clearTimer();
            }
            if (moved) applyFabPos(btn, { left: baseLeft + dx, top: baseTop + dy });
        });

        btn.addEventListener('pointerup', async (e) => {
            if (!pressed) return;
            const wasMoved = moved;
            const wasLong = longPressed;
            pressed = false;
            clearTimer();
            try { btn.releasePointerCapture(e.pointerId); } catch (_) { /* ignore */ }
            if (wasLong) return;
            if (wasMoved) {
                await GM_setValue(FAB_POS_KEY, {
                    left: parseFloat(btn.style.left) || 0,
                    top: parseFloat(btn.style.top) || 0,
                });
                return;
            }
            void showSettingsPanel();
        });

        btn.addEventListener('pointercancel', () => {
            pressed = false;
            clearTimer();
        });

        // 长按不弹系统菜单
        btn.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    /** 创建悬浮设置按钮（可在设置里隐藏，隐藏后用菜单命令恢复） */
    async function initSettingsFab() {
        if (!document.body) return;
        const enabled = await GM_getValue(FAB_ENABLED_KEY, true);
        if (!enabled) return;
        document.getElementById(FAB_ELEM_ID)?.remove();

        const btn = document.createElement('button');
        btn.id = FAB_ELEM_ID;
        btn.type = 'button';
        btn.setAttribute('aria-label', 'EdgeDL 下载接管 设置');
        btn.style.cssText = [
            'position:fixed',
            'z-index:2147483645',
            'width:' + FAB_SIZE + 'px',
            'height:' + FAB_SIZE + 'px',
            'padding:0',
            'border:none',
            'border-radius:50%',
            'display:flex',
            'align-items:center',
            'justify-content:center',
            'background:rgba(32,33,36,.86)',
            'color:#fff',
            'box-shadow:0 3px 10px rgba(0,0,0,.35)',
            'touch-action:none',
            'user-select:none',
            '-webkit-user-select:none',
            '-webkit-tap-highlight-color:transparent',
        ].join(';');
        btn.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" style="pointer-events:none;opacity:.95">'
            + '<path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61'
            + 'l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41'
            + 'h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87'
            + 'C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58'
            + 'c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54'
            + 'c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96'
            + 'c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6'
            + 's1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg>'
            + '<span class="edgedl-fab-lock" style="position:absolute;right:-2px;bottom:-2px;display:none;align-items:center;justify-content:center;'
            + 'width:18px;height:18px;border-radius:50%;background:#fff;color:#111;font-size:11px;line-height:1;box-shadow:0 1px 3px rgba(0,0,0,.35)">🔒</span>';

        const savedPos = await GM_getValue(FAB_POS_KEY, null);
        const pos = applyFabPos(btn, savedPos || { left: window.innerWidth - FAB_SIZE - 12, top: Math.round(window.innerHeight * 0.62) });
        const locked = await getFabLocked();
        applyFabLockVisual(btn, locked);

        document.body.appendChild(btn);
        bindFabDrag(btn);

        window.addEventListener('resize', () => {
            const cur = {
                left: parseFloat(btn.style.left) || pos.left,
                top: parseFloat(btn.style.top) || pos.top,
            };
            applyFabPos(btn, cur);
        });

        console.log('[EdgeDL] 悬浮设置按钮已启用（locked=' + locked + '）');
    }

    function closeSettingsPanel() {
        document.getElementById(PANEL_ELEM_ID)?.remove();
    }

    /** 页面内设置面板：动作与 Tampermonkey 菜单命令一一对应 */
    async function showSettingsPanel() {
        closeSettingsPanel();
        if (!document.body) return;

        const locked = await getFabLocked();
        const floatOn = await GM_getValue(FLOAT_BUTTONS_KEY, true);

        const host = document.createElement('div');
        host.id = PANEL_ELEM_ID;
        host.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:flex;align-items:flex-end;justify-content:center;'
            + 'background:rgba(0,0,0,.45);font-family:system-ui,sans-serif;';
        host.addEventListener('click', (e) => {
            if (e.target === host) closeSettingsPanel();
        });

        const card = document.createElement('div');
        card.style.cssText = 'width:min(94vw,420px);max-height:82vh;overflow:auto;background:#fff;color:#1f2328;'
            + 'border-radius:16px 16px 0 0;padding:16px 14px calc(16px + env(safe-area-inset-bottom,0px));'
            + 'box-sizing:border-box;box-shadow:0 -8px 32px rgba(0,0,0,.3);';

        const header = document.createElement('div');
        header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;';
        const title = document.createElement('div');
        title.style.cssText = 'font-size:16px;font-weight:600;';
        title.textContent = 'EdgeDL 下载接管 设置';
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.textContent = '✕';
        closeBtn.style.cssText = 'border:none;background:transparent;font-size:18px;line-height:1;color:#6b7280;padding:4px 8px;cursor:pointer;';
        closeBtn.addEventListener('click', closeSettingsPanel);
        header.appendChild(title);
        header.appendChild(closeBtn);
        card.appendChild(header);

        const rowStyle = 'display:block;width:100%;text-align:left;border:1px solid #e5e7eb;background:#f9fafb;color:#111827;'
            + 'border-radius:10px;padding:12px 14px;margin-bottom:8px;font-size:14px;line-height:1.35;cursor:pointer;'
            + '-webkit-tap-highlight-color:transparent;';

        const addRow = (label, hint, onClick) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.style.cssText = rowStyle;
            const labelEl = document.createElement('div');
            labelEl.textContent = label;
            b.appendChild(labelEl);
            if (hint) {
                const hintEl = document.createElement('div');
                hintEl.style.cssText = 'font-size:12px;color:#6b7280;margin-top:2px;';
                hintEl.textContent = hint;
                b.appendChild(hintEl);
            }
            b.addEventListener('click', onClick);
            card.appendChild(b);
            return b;
        };

        addRow('更改默认下载器', '', () => {
            closeSettingsPanel();
            void showDownloadPicker(() => { });
        });
        addRow('切换本站接管状态', '控制当前站点是否由 EdgeDL 接管下载', async () => {
            const added = await toggleSiteIntercept();
            closeSettingsPanel();
            showToast(added ? '已禁止接管本站' : '已允许接管本站', { type: 'info', duration: 1500 });
        });
        addRow('检测本页媒体并接管', '嗅探视频与图片后交给下载器', () => {
            closeSettingsPanel();
            actionDetectAndDownload();
        });
        addRow('检测本页媒体并用 VLC 播放', '只取视频流（含 m3u8）', () => {
            closeSettingsPanel();
            actionDetectVLC();
        });
        addRow('提取本页链接并用 YTDLnis 下载', '适合 YouTube / Bilibili / TikTok 等页面', () => {
            closeSettingsPanel();
            openInYTDLnis(location.href);
        });
        addRow('复制视频链接', '复制检测到的视频地址到剪贴板', () => {
            closeSettingsPanel();
            copyVideoLink();
        });
        addRow('悬浮下载按钮：' + (floatOn ? '已开启' : '已关闭'), '点击切换（图片 / 视频角标），开启后需刷新页面生效', () => {
            void toggleFloatButtons();
            closeSettingsPanel();
        });

        const lockRow = addRow(locked ? '🔒 设置按钮已锁定' : '🔓 设置按钮可拖动', '长按按钮 0.6 秒也可切换；锁定后不会误拖', async () => {
            const next = await setFabLocked(!(await getFabLocked()), false);
            const labelEl = lockRow.firstElementChild;
            if (labelEl) labelEl.textContent = next ? '🔒 设置按钮已锁定' : '🔓 设置按钮可拖动';
        });

        addRow('隐藏悬浮设置按钮', '之后可用 Tampermonkey 菜单「显示悬浮设置按钮」恢复', () => {
            void (async () => {
                await GM_setValue(FAB_ENABLED_KEY, false);
                document.getElementById(FAB_ELEM_ID)?.remove();
                closeSettingsPanel();
                showToast('已隐藏悬浮设置按钮，可从 Tampermonkey 菜单恢复', { type: 'info', duration: 2200 });
            })();
        });

        const foot = document.createElement('div');
        foot.style.cssText = 'margin-top:10px;font-size:12px;color:#9ca3af;text-align:center;';
        foot.textContent = 'EdgeDL 2.4.1-fab · 与 Tampermonkey 菜单命令一致';
        card.appendChild(foot);

        host.appendChild(card);
        document.body.appendChild(host);
    }

    // 初始化下载接管
    function init() {
        attachPageBridgeInterceptor();
        registerMenu();
        initDeepSeekHandler();
        // 悬浮按钮稍晚启动，避免和 document-start 拦截逻辑抢时机
        setTimeout(() => {
            try {
                const p = initFloatingMediaButtons();
                if (p && typeof p.catch === 'function') p.catch(e => console.warn('[EdgeDL] 悬浮按钮初始化失败', e));
            } catch (e) {
                console.warn('[EdgeDL] 悬浮按钮初始化失败', e);
            }
            try {
                const fab = initSettingsFab();
                if (fab && typeof fab.catch === 'function') fab.catch(e => console.warn('[EdgeDL] 悬浮设置按钮初始化失败', e));
            } catch (e) {
                console.warn('[EdgeDL] 悬浮设置按钮初始化失败', e);
            }
        }, 600);
    }
    init();

})();