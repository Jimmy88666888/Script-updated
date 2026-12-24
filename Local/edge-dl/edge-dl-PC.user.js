// ==UserScript==
// @name         🖥️ EdgeDL 下载接管（电脑版）
// @name:en      🖥️ EdgeDL Download Handler (Desktop)
// @name:zh-CN   🖥️ EdgeDL 下载接管（电脑版）
// @name:fr      🖥️ EdgeDL Gestionnaire de téléchargements (ordinateur)
// @namespace    local.edge-userscripts/edge-dl
// @version      11.5.0.1.0
// @description  让 Windows 上的 Edge/Chrome 把下载任务交给 Mister Download Manager / IDM / aria2 / BitComet，并嗅探页面媒体、图片悬浮下载、调用 yt-dlp 解析页面视频、推送本机播放器，同时回传下载进度。3.0.0 起更名「EdgeDL 下载接管（电脑版）」，与手机版共用 3.x 版本线。
// @description:en  Hand downloads in Edge/Chrome over to Mister Download Manager / IDM / aria2 / BitComet, sniff page media, floating image download, resolve page videos via yt-dlp and push to a local player.
// @description:fr  Confie les telechargements d'Edge/Chrome a Mister Download Manager / IDM / aria2 / BitComet, detecte les medias de la page, telecharge les images en flottant, analyse les videos via yt-dlp et les envoie au lecteur local, avec retour de progression.
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-20 11.5.0.1.0 三种语言 @name 统一加 🖥️ 前缀（原只有中文名带）
// @changelog   2026-12-20 11.5.0.0.0 面板文案补齐中 / 英 / 法三语，标题栏「中 / EN / FR」切换即时生效并记在 edgedl-lang；面板底部新增快捷键清单；面板打开时按 / 上移、* 下移面板内容（含数字区 ÷ ×，一次约 0.6 屏、平滑滚动）；头部补 @name:zh-CN 与 @name:fr
// @changelog   2026-12-16 11.4.0.0.0 插件菜单新增「悬浮按钮」开关一项：显示中 / 已隐藏，点一下即切并写回 FLOAT_KEY，文案跟着状态刷新；其余菜单仍是「⚙️ 工具面板：开启 / 关闭」两项
// @changelog   2026-12-16 11.3.0.0.0 菜单收成「⚙️ 工具面板：开启 / 关闭」，「下载任务面板」「锁定 / 解锁悬浮按钮位置」并入面板「设置」分区；Alt+Shift+D/C/V 与截录屏脚本撞车，整组改 Ctrl+Alt+D/C/V，另加 Ctrl+Alt+E 开关面板
// @changelog   2026-12-16 11.2.0.0.0 三块独立面板合并成一个总面板「EdgeDL」，用顶部标签栏分区管理「下载 / 助手 / 设置」：标题栏拖动、右上角 × 关闭、位置与开关存 edgedlpc-fpanel-pos-main / edgedlpc-fpanel-on-main、当前分区存 edgedlpc-fpanel-tab-main，下次进站按记忆恢复；扩展菜单里原来的三个「面板开启/关闭」收成「【EdgeDL 面板】开启 / 关闭」两项，下载任务面板与锁定悬浮按钮保留；老版本的分键开关（edgedlpc-fpanel-on-actions 等）会自动迁移成总面板开着
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/edge-dl/edge-dl-PC.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/edge-dl/edge-dl-PC.user.js
// @icon         https://jimmy88666888.github.io/Script-updated/scripts/Local/edge-dl/icon.svg

// @author       Jackson Smith
// @match        *://*/*
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      127.0.0.1
// @connect      localhost
// @license      Apache-2.0
// @run-at       document-idle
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

(function () {
    'use strict';

    /* ==== Trusted Types 兜底（YouTube 等站点） ====
     * require-trusted-types-for 'script' 会拦掉字符串赋给 innerHTML。
     * 优先级：createPolicy → 原生 setter → DOMParser 导入节点 → 沙箱 iframe 解析。
     * ==================================================================== */
    const __ttDesc = (() => { try { return Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML'); } catch (_) { return null; } })();
    const __ttEnsurePolicy = () => {
        try {
            if (window.__gmTTPolicy) return window.__gmTTPolicy;
            if (window.trustedTypes && typeof trustedTypes.createPolicy === 'function') {
                const name = 'gm_tt_' + Math.random().toString(36).slice(2, 10);
                window.__gmTTPolicy = trustedTypes.createPolicy(name, {
                    createHTML: s => s,
                    createScript: s => s,
                    createScriptURL: s => s
                });
                return window.__gmTTPolicy;
            }
        } catch (_) {}
        return null;
    };
    const __ttApplyNodes = (el, nodes) => {
        if (typeof el.replaceChildren === 'function') el.replaceChildren.apply(el, nodes);
        else {
            while (el.firstChild) el.removeChild(el.firstChild);
            for (let i = 0; i < nodes.length; i++) el.appendChild(nodes[i]);
        }
    };
    const __ttParseNodes = (html) => {
        const s = String(html == null ? '' : html);
        try {
            if (typeof DOMParser === 'function') {
                const doc = new DOMParser().parseFromString('<!doctype html><html><body>' + s + '</body></html>', 'text/html');
                if (doc && doc.body) {
                    return Array.prototype.map.call(doc.body.childNodes, n => document.importNode(n, true));
                }
            }
        } catch (_) {}
        try {
            const ifr = document.createElement('iframe');
            ifr.setAttribute('sandbox', 'allow-same-origin');
            ifr.style.cssText = 'position:fixed!important;left:-99999px!important;width:0!important;height:0!important;opacity:0!important;border:0!important;pointer-events:none!important';
            (document.documentElement || document.body).appendChild(ifr);
            try {
                const iwin = ifr.contentWindow;
                if (iwin && typeof iwin.DOMParser === 'function') {
                    const doc = new iwin.DOMParser().parseFromString('<!doctype html><body>' + s + '</body>', 'text/html');
                    if (doc && doc.body) {
                        return Array.prototype.map.call(doc.body.childNodes, n => document.importNode(n, true));
                    }
                }
                const idoc = ifr.contentDocument;
                if (idoc && idoc.body) {
                    const pol = __ttEnsurePolicy();
                    if (pol) {
                        try { idoc.body.innerHTML = pol.createHTML(s); } catch (_) {}
                    } else if (__ttDesc && typeof __ttDesc.set === 'function') {
                        try { __ttDesc.set.call(idoc.body, s); } catch (_) {}
                    }
                    if (idoc.body.childNodes && idoc.body.childNodes.length) {
                        return Array.prototype.map.call(idoc.body.childNodes, n => document.importNode(n, true));
                    }
                }
            } finally {
                try { ifr.remove(); } catch (_) {}
            }
        } catch (_) {}
        return null;
    };
    const __ttFallback = (el, html) => {
        try {
            const nodes = __ttParseNodes(html);
            if (!nodes) return false;
            __ttApplyNodes(el, nodes);
            return true;
        } catch (err) {
            console.warn('[TT] HTML 注入失败', err);
            return false;
        }
    };
    const __ttHTML = (el, html) => {
        if (!el) return false;
        const s = String(html == null ? '' : html);
        try {
            const pol = __ttEnsurePolicy();
            if (pol) {
                if (__ttDesc && __ttDesc.set) {
                    __ttDesc.set.call(el, pol.createHTML(s));
                    return true;
                }
                el.innerHTML = pol.createHTML(s);
                return true;
            }
        } catch (_) {}
        if (__ttDesc && __ttDesc.set) {
            try { __ttDesc.set.call(el, s); return true; } catch (_) {}
        }
        return __ttFallback(el, s);
    };
    (() => {
        if (!__ttDesc || !__ttDesc.set || __ttDesc.set.__ttSafe) return;
        const set = function (v) { __ttHTML(this, v); };
        set.__ttSafe = true;
        try {
            Object.defineProperty(Element.prototype, 'innerHTML', {
                get: __ttDesc.get, set: set, enumerable: !!__ttDesc.enumerable, configurable: true
            });
        } catch (_) {}
    })();

    /* =====================================================================
     * 0. 常量与配置
     * ===================================================================== */

    const VER = (() => {
        try {
            if (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) {
                return String(GM_info.script.version);
            }
        } catch (_) { }
        return '3.1.0';
    })();

    // 本地助手默认地址（可用菜单命令修改）
    const HELPER_KEY = 'edgedlpc-helper-base';
    const DEFAULT_HELPER = 'http://127.0.0.1:47631';
    const TOKEN_KEY = 'edgedlpc-token';

    const DEFAULT_BACKEND_KEY = 'edgedlpc-default-backend';
    const FLOAT_KEY = 'edgedlpc-float-buttons';
    const INTERCEPT_KEY = 'edgedlpc-site-intercept';        // 旧版：站点黑名单数组
    const SITE_MODE_KEY = 'edgedlpc-site-mode';             // 1.1 起：{ host: 'on' | 'off' }
    const AUTO_PANEL_KEY = 'edgedlpc-auto-panel';
    const PAIR_CODE_KEY = 'edgedlpc-pair-code';
    const FAB_POS_KEY = 'edgedlpc-fab-pos';
    const FAB_LOCK_KEY = 'edgedlpc-fab-lock';
    const FAB_DOCK_KEY = 'edgedlpc-fab-dock';   // 贴边侧：'left' | 'right' | null（半隐藏）

    /* =====================================================================
     * 0.1 面板多语言（中 / EN / FR）
     *   - 只翻脚本自己的面板与它弹出的提示，网页正文一律不动；
     *   - 字典键＝中文原文（zh 直接用键本身），{0}/{1} 为动态片段占位；
     *   - 语言存 GM 存储，无 GM 时退回 localStorage，键名 edgedl-lang。
     * ===================================================================== */
    const LANG_KEY = 'edgedl-lang';
    const LANGS = ['zh', 'en', 'fr'];
    const LANG_LABELS = { zh: '中', en: 'EN', fr: 'FR' };
    const LANG_TITLES = { zh: '中文', en: 'English', fr: 'Français' };

    const I18N = {
        en: {
            // —— 面板框架 ——
            '关闭面板（扩展菜单里可再打开）': 'Close panel (reopen from the extension menu)',
            '面板渲染失败：': 'Panel render failed: ',
            '下载': 'Download',
            '助手': 'Helper',
            '设置': 'Settings',
            '下载动作': 'Download actions',
            '本地助手': 'Local helper',
            'EdgeDL 设置': 'EdgeDL settings',
            '快捷键': 'Shortcuts',
            // —— 下载分区 ——
            '嗅探本页媒体并下载（Ctrl+Alt+D）': 'Sniff page media and download (Ctrl+Alt+D)',
            '解析本页视频（yt-dlp / MDM）': 'Resolve page video (yt-dlp / MDM)',
            '解析本页视频 → 只下音频 MP3': 'Resolve page video → audio only (MP3)',
            '用本机播放器打开本页媒体': 'Open page media in the local player',
            '嗅探视频链接 → PotPlayer 播放': 'Sniff video link → play in PotPlayer',
            '复制本页最佳媒体直链（Ctrl+Alt+C）': 'Copy best media direct link (Ctrl+Alt+C)',
            '下载方式、本站接管在「设置」分区；进度在「下载任务」面板。': 'Download method and site takeover are in "Settings"; progress is in the "Download tasks" panel.',
            '本页没有可直接播放的媒体流': 'No directly playable media stream on this page',
            // —— 助手分区 ——
            '助手地址': 'Helper address',
            '仅允许本机地址': 'Local addresses only',
            '正在检查助手状态…': 'Checking helper status…',
            '检查状态 / 排错': 'Check status / troubleshoot',
            '重新配对': 'Re-pair',
            '配对未完成：助手需在线并允许当前站点': 'Pairing incomplete: the helper must be online and allow this site',
            '下载任务': 'Download tasks',
            '保存助手地址': 'Save helper address',
            '助手地址只允许 http(s)://127.0.0.1 或 http(s)://localhost': 'Helper address must be http(s)://127.0.0.1 or http(s)://localhost',
            '地址没变': 'Address unchanged',
            '已保存；助手地址变更需刷新页面生效': 'Saved; reload the page for the new address to take effect',
            '助手未响应（{0}）。{1}': 'Helper not responding ({0}). {1}',
            '助手在线，但脚本的本机访问被拦了：请在 Tampermonkey 里给本脚本放行 127.0.0.1（@connect）。': 'Helper online, but the script local access is blocked: allow 127.0.0.1 for this script in Tampermonkey (@connect).',
            '助手在线，但当前站点还没配对（配对码：%LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt 第一行）。点「重新配对」。': 'Helper online, but this site is not paired yet (pairing code: first line of %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt). Click "Re-pair".',
            '播放器:': 'Player:',
            '无': 'none',
            '助手 v{0} 在线 · {1}': 'Helper v{0} online · {1}',
            '双击脚本目录里的 tools\\启动本地助手.bat（或 tools\\静默后台启动.vbs），再点「重新检测」。': 'Double-click tools\\启动本地助手.bat (or tools\\静默后台启动.vbs) in the script folder, then click "Re-check".',
            // —— 设置分区 ——
            '每次询问': 'Ask every time',
            '{0}（{1}）': '{0} ({1})',
            '默认下载方式': 'Default download method',
            '不改时每次询问': 'Ask each time if unchanged',
            '本站点击接管': 'Intercept clicks on this site',
            '关闭后只做主动嗅探': 'When off, manual sniffing only',
            '图片/视频悬浮下载按钮': 'Floating image/video download button',
            '悬停大图或视频时显示': 'Shown when hovering large images or videos',
            '下载后自动打开任务面板': 'Open the task panel after downloading',
            '提交任务后展示进度': 'Show progress after submitting a task',
            '保存设置': 'Save settings',
            '设置已保存': 'Settings saved',
            '下载任务面板（开 / 关）': 'Download tasks panel (on / off)',
            '锁定 / 解锁设置悬浮按钮位置': 'Lock / unlock floating button position',
            '拖动标题栏移动面板，× 关闭；助手地址在「助手」分区。快捷键 Ctrl+Alt+E 开关本面板（也可点右上角 ×）。': 'Drag the title bar to move the panel, × closes it; the helper address is under "Helper". Ctrl+Alt+E toggles this panel (or click × at the top right).',
            // —— 下载后端（名称 / 简称 / 备注） ——
            'MDM CLI（16 线程直下）': 'MDM CLI (16 threads)',
            'aria2（本机 RPC）': 'aria2 (local RPC)',
            '浏览器原生下载': 'Browser native download',
            '只复制直链': 'Copy direct link only',
            'MDM·快': 'MDM Fast',
            '复制': 'Copy',
            '弹窗确认，界面同 IDM': 'Confirm in a popup, IDM-like interface',
            '不弹窗，静默多线程': 'No popup, silent multi-thread',
            '交给 IDM 接管': 'Hand over to IDM',
            '分片下载，走你的守护器': 'Segmented download via your daemon',
            'HTTP / 种子 / 磁力交给 BitComet': 'HTTP / torrent / magnet to BitComet',
            '不接管，交还浏览器': 'No takeover, return to the browser',
            '写入剪贴板，手动处理': 'Write to clipboard, handle manually',
            // —— 快捷键清单 ——
            '打开 / 关闭工具面板': 'Open / close the tool panel',
            '嗅探本页媒体并下载': 'Sniff page media and download',
            '复制本页最佳媒体直链': 'Copy the best media direct link',
            '关闭「选择下载方式」弹窗（取消本次下载）': 'Close the "choose download method" dialog (cancel this download)',
            '/ 或 数字区 ÷': '"/" or Numpad ÷',
            '* 或 数字区 ×': '"*" or Numpad ×',
            '面板内容上移（约 0.6 屏）': 'Scroll panel content up (~0.6 screen)',
            '面板内容下移（约 0.6 屏）': 'Scroll panel content down (~0.6 screen)',
            // —— 下载任务面板 ——
            '关闭': 'Close',
            '当前没有进行中的任务': 'No active tasks',
            '读取失败': 'Read failed',
            '下载中': 'Downloading',
            '解析中': 'Resolving',
            '排队': 'Queued',
            '已暂停': 'Paused',
            '完成': 'Done',
            '失败': 'Failed',
            // —— 选择下载方式弹窗 ——
            'EdgeDL 下载接管 v{0}': 'EdgeDL Download Handler v{0}',
            '选择下载方式': 'Choose download method',
            '已检测到：{0}': 'Detected: {0}',
            '没有检测到任何外部下载器，安装后点「重新检测」': 'No external downloader detected; install one, then click "Re-check"',
            '重新检测': 'Re-check',
            '助手在线，但当前站点还没和助手配对，读不到下载器清单。配对码在 %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt 第一行。': 'Helper online, but this site is not paired with the helper, so the downloader list is unavailable. The pairing code is on the first line of %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt.',
            '输入配对码': 'Enter pairing code',
            '助手在线，但脚本的本机访问被拦了（GM 请求失败），读不到清单。请到 Tampermonkey 管理面板给本脚本放行 127.0.0.1 的跨域访问（脚本头部 @connect）。': 'Helper online, but the script local access is blocked (GM request failed), so the list is unavailable. Allow cross-origin access to 127.0.0.1 for this script in the Tampermonkey dashboard (@connect in the script header).',
            '本地助手没有运行，外部下载器都用不了。{0}': 'The local helper is not running, so external downloaders are unavailable. {0}',
            '助手离线': 'Helper offline',
            '未配对': 'Not paired',
            '权限未放行': 'Access not allowed',
            '未检测': 'Not checked',
            '未检测到': 'Not detected',
            '未检测到该程序': 'Program not detected',
            '记住为默认': 'Remember as default',
            '取消（Esc）': 'Cancel (Esc)',
            '正在重新检测本机下载器…': 'Re-checking local downloaders…',
            // —— 悬浮按钮 / 悬浮菜单 / 复制提示 ——
            '打开 EdgeDL 下载接管 控制面板': 'Open the EdgeDL control panel',
            'EdgeDL 设置（位置已锁定；右键解锁）': 'EdgeDL settings (position locked; right-click to unlock)',
            'EdgeDL 设置（可拖动；右键锁定位置）': 'EdgeDL settings (draggable; right-click to lock position)',
            '已锁定位置，点击解锁': 'Position locked, click to unlock',
            '当前位置未锁定，点击锁定': 'Position unlocked, click to lock',
            '悬浮按钮位置已锁定': 'Floating button position locked',
            '悬浮按钮已解锁，可拖动': 'Floating button unlocked, draggable',
            '下载视频（EdgeDL 下载接管）': 'Download video (EdgeDL)',
            '下载图片（EdgeDL 下载接管）': 'Download image (EdgeDL)',
            '用播放器打开': 'Open in player',
            '复制直链': 'Copy direct link',
            '没找到可直接下载的地址，试试菜单「解析本页视频」': 'No directly downloadable address found; try "Resolve page video" in the menu',
            '直链': 'direct link',
            '视频直链': 'video link',
            '图片直链': 'image link',
            '媒体直链': 'media link',
            '页面地址': 'page URL',
            '已复制{0}：{1}': 'Copied {0}: {1}',
            '复制失败': 'Copy failed',
            // —— 动作结果提示 ——
            '已取消，未交给任何下载器': 'Cancelled; nothing was handed over',
            '已交还浏览器原生下载': 'Handed back to the browser download',
            '已交给 {0}': 'Handed to {0}',
            '本地助手没在运行。开始菜单里双击「启动本地助手.bat」，或按脚本菜单里的说明启动。': 'The local helper is not running. Double-click "启动本地助手.bat" in the Start menu, or start it as described in the script menu.',
            '失败：{0}': 'Failed: {0}',
            '当前是登录/支付等敏感页面，已禁止媒体嗅探': 'This is a sensitive page (login/payment); media sniffing is disabled',
            '已开始解析': 'Resolution started',
            '没有可用的媒体地址': 'No usable media address',
            '已打开播放器': 'Player opened',
            '本页没有嗅探到视频直链': 'No video direct link sniffed on this page',
            '已嗅探到视频，正在推送到 PotPlayer': 'Video sniffed; sending to PotPlayer',
            '未嗅探到可下载的媒体': 'No downloadable media sniffed',
            '嗅到 {0} 个视频源 / {1} 张图片，接管{2}': 'Sniffed {0} video sources / {1} images, taking over {2}',
            '图片': 'image',
            '视频': 'video',
            // —— 助手自检 ——
            '助手在线，但脚本的本机访问被拦了：到 Tampermonkey 管理面板给本脚本放行 127.0.0.1（@connect）后重试': 'Helper online, but the script local access is blocked: allow 127.0.0.1 for this script in the Tampermonkey dashboard (@connect), then retry',
            '本地助手没有响应（{0}）。{1}': 'The local helper is not responding ({0}). {1}',
            '助手在线但拒绝本页来源，请用「与本地助手配对 / 重连」输入配对码（或把 {0} 加进助手配置 allow_origins）': 'Helper online but rejecting this page origin; enter the pairing code via "Pair / reconnect with local helper" (or add {0} to the helper allow_origins)',
            '本站来源': 'this site origin',
            '助手 v{0} 在线 · 令牌{1} · {2}': 'Helper v{0} online · token {1} · {2}',
            '已持有': 'held',
            '未持有（点「重新配对」）': 'missing (click "Re-pair")',
            '助手未启动，见菜单「本地助手状态 / 排错」': 'Helper not started; see the menu "local helper status / troubleshoot"',
            '助手拒绝了连接，请用菜单「与本地助手配对 / 重连」': 'The helper refused the connection; use the menu "Pair / reconnect with local helper"',
            '助手返回 {0}': 'Helper returned {0}',
            '配对成功，本站已可接管下载': 'Paired; this site can now hand over downloads',
            '本地助手不信任当前页面来源，需要输入 6 位配对码（一次性，配对后永久有效）。': 'The local helper does not trust this page origin. Enter the 6-digit pairing code (used once; the pairing then stays valid).',
            '取得方式：': 'How to get it:',
            '打开 %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt，抄第一行': 'Open %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt and copy the first line',
            '或在助手目录运行 python edge-dl-pc-helper.py --show-token': 'Or run python edge-dl-pc-helper.py --show-token in the helper folder',
            '注：同一台电脑的多个 Edge 配置文件（登录账户）存储互相独立，各自配对一次即可。': 'Note: several Edge profiles (signed-in accounts) on one PC keep separate storage; pair each one once.',
            '配对失败：{0}': 'Pairing failed: {0}',
            '已显示悬浮按钮': 'Floating button shown',
            '已隐藏悬浮按钮': 'Floating button hidden',
        },
        fr: {
            // —— 框架 ——
            '关闭面板（扩展菜单里可再打开）': 'Fermer le panneau (rouvrir depuis le menu de l’extension)',
            '面板渲染失败：': 'Échec du rendu du panneau : ',
            '下载': 'Télécharger',
            '助手': 'Assistant',
            '设置': 'Réglages',
            '下载动作': 'Actions de téléchargement',
            '本地助手': 'Assistant local',
            'EdgeDL 设置': 'Réglages EdgeDL',
            '快捷键': 'Raccourcis',
            // —— 下载分区 ——
            '嗅探本页媒体并下载（Ctrl+Alt+D）': 'Détecter les médias de la page et télécharger (Ctrl+Alt+D)',
            '解析本页视频（yt-dlp / MDM）': 'Analyser la vidéo de la page (yt-dlp / MDM)',
            '解析本页视频 → 只下音频 MP3': 'Analyser la vidéo → audio seul (MP3)',
            '用本机播放器打开本页媒体': 'Ouvrir les médias de la page dans le lecteur local',
            '嗅探视频链接 → PotPlayer 播放': 'Détecter le lien vidéo → lire dans PotPlayer',
            '复制本页最佳媒体直链（Ctrl+Alt+C）': 'Copier le meilleur lien direct média (Ctrl+Alt+C)',
            '下载方式、本站接管在「设置」分区；进度在「下载任务」面板。': 'Méthode de téléchargement et prise en charge du site dans « Réglages » ; progression dans le panneau « Téléchargements ».',
            '本页没有可直接播放的媒体流': 'Aucun flux média directement lisible sur cette page',
            // —— 助手分区 ——
            '助手地址': 'Adresse de l’assistant',
            '仅允许本机地址': 'Adresses locales uniquement',
            '正在检查助手状态…': 'Vérification de l’état de l’assistant…',
            '检查状态 / 排错': 'Vérifier l’état / dépanner',
            '重新配对': 'Réappairer',
            '配对未完成：助手需在线并允许当前站点': 'Appairage incomplet : l’assistant doit être en ligne et autoriser ce site',
            '下载任务': 'Téléchargements',
            '保存助手地址': 'Enregistrer l’adresse de l’assistant',
            '助手地址只允许 http(s)://127.0.0.1 或 http(s)://localhost': 'L’adresse de l’assistant doit être http(s)://127.0.0.1 ou http(s)://localhost',
            '地址没变': 'Adresse inchangée',
            '已保存；助手地址变更需刷新页面生效': 'Enregistré ; rechargez la page pour appliquer la nouvelle adresse',
            '助手未响应（{0}）。{1}': 'L’assistant ne répond pas ({0}). {1}',
            '助手在线，但脚本的本机访问被拦了：请在 Tampermonkey 里给本脚本放行 127.0.0.1（@connect）。': 'Assistant en ligne, mais l’accès local du script est bloqué : autorisez 127.0.0.1 pour ce script dans Tampermonkey (@connect).',
            '助手在线，但当前站点还没配对（配对码：%LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt 第一行）。点「重新配对」。': 'Assistant en ligne, mais ce site n’est pas encore appairé (code d’appairage : première ligne de %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt). Cliquez sur « Réappairer ».',
            '播放器:': 'Lecteur :',
            '无': 'aucun',
            '助手 v{0} 在线 · {1}': 'Assistant v{0} en ligne · {1}',
            '双击脚本目录里的 tools\\启动本地助手.bat（或 tools\\静默后台启动.vbs），再点「重新检测」。': 'Double-cliquez sur tools\\启动本地助手.bat (ou tools\\静默后台启动.vbs) dans le dossier du script, puis cliquez sur « Revérifier ».',
            // —— 设置分区 ——
            '每次询问': 'Demander à chaque fois',
            '{0}（{1}）': '{0} ({1})',
            '默认下载方式': 'Méthode de téléchargement par défaut',
            '不改时每次询问': 'Demander à chaque fois si inchangé',
            '本站点击接管': 'Intercepter les clics sur ce site',
            '关闭后只做主动嗅探': 'Désactivé : détection manuelle uniquement',
            '图片/视频悬浮下载按钮': 'Bouton flottant de téléchargement image/vidéo',
            '悬停大图或视频时显示': 'Affiché au survol des grandes images ou vidéos',
            '下载后自动打开任务面板': 'Ouvrir le panneau des tâches après téléchargement',
            '提交任务后展示进度': 'Afficher la progression après l’envoi d’une tâche',
            '保存设置': 'Enregistrer les réglages',
            '设置已保存': 'Réglages enregistrés',
            '下载任务面板（开 / 关）': 'Panneau des téléchargements (ouvrir / fermer)',
            '锁定 / 解锁设置悬浮按钮位置': 'Verrouiller / déverrouiller la position du bouton flottant',
            '拖动标题栏移动面板，× 关闭；助手地址在「助手」分区。快捷键 Ctrl+Alt+E 开关本面板（也可点右上角 ×）。': 'Faites glisser la barre de titre pour déplacer le panneau, × pour fermer ; l’adresse de l’assistant est dans « Assistant ». Ctrl+Alt+E ouvre / ferme ce panneau (ou cliquez sur × en haut à droite).',
            // —— 下载后端（名称 / 简称 / 备注） ——
            'MDM CLI（16 线程直下）': 'MDM CLI (16 fils)',
            'aria2（本机 RPC）': 'aria2 (RPC local)',
            '浏览器原生下载': 'Téléchargement natif du navigateur',
            '只复制直链': 'Copier le lien direct uniquement',
            'MDM·快': 'MDM rapide',
            '复制': 'Copier',
            '弹窗确认，界面同 IDM': 'Confirmation par fenêtre, interface type IDM',
            '不弹窗，静默多线程': 'Sans fenêtre, multi-thread silencieux',
            '交给 IDM 接管': 'Confier à IDM',
            '分片下载，走你的守护器': 'Téléchargement segmenté via votre démon',
            'HTTP / 种子 / 磁力交给 BitComet': 'HTTP / torrent / magnet vers BitComet',
            '不接管，交还浏览器': 'Pas de prise en charge, rendu au navigateur',
            '写入剪贴板，手动处理': 'Copier dans le presse-papiers, à traiter manuellement',
            // —— 快捷键清单 ——
            '打开 / 关闭工具面板': 'Ouvrir / fermer le panneau d’outils',
            '嗅探本页媒体并下载': 'Détecter les médias de la page et télécharger',
            '复制本页最佳媒体直链': 'Copier le meilleur lien direct média',
            '关闭「选择下载方式」弹窗（取消本次下载）': 'Fermer la fenêtre « Choisir la méthode » (annuler ce téléchargement)',
            '/ 或 数字区 ÷': '« / » ou pavé num. ÷',
            '* 或 数字区 ×': '« * » ou pavé num. ×',
            '面板内容上移（约 0.6 屏）': 'Faire défiler le contenu vers le haut (≈ 0,6 écran)',
            '面板内容下移（约 0.6 屏）': 'Faire défiler le contenu vers le bas (≈ 0,6 écran)',
            // —— 下载任务面板 ——
            '关闭': 'Fermer',
            '当前没有进行中的任务': 'Aucune tâche en cours',
            '读取失败': 'Lecture impossible',
            '下载中': 'Téléchargement',
            '解析中': 'Analyse',
            '排队': 'En file',
            '已暂停': 'En pause',
            '完成': 'Terminé',
            '失败': 'Échec',
            // —— 选择下载方式弹窗 ——
            'EdgeDL 下载接管 v{0}': 'EdgeDL Gestionnaire de téléchargements v{0}',
            '选择下载方式': 'Choisir la méthode de téléchargement',
            '已检测到：{0}': 'Détecté : {0}',
            '没有检测到任何外部下载器，安装后点「重新检测」': 'Aucun gestionnaire externe détecté ; installez-en un puis cliquez sur « Revérifier »',
            '重新检测': 'Revérifier',
            '助手在线，但当前站点还没和助手配对，读不到下载器清单。配对码在 %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt 第一行。': 'Assistant en ligne, mais ce site n’est pas appairé avec l’assistant : liste des gestionnaires indisponible. Le code d’appairage se trouve à la première ligne de %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt.',
            '输入配对码': 'Saisir le code d’appairage',
            '助手在线，但脚本的本机访问被拦了（GM 请求失败），读不到清单。请到 Tampermonkey 管理面板给本脚本放行 127.0.0.1 的跨域访问（脚本头部 @connect）。': 'Assistant en ligne, mais l’accès local du script est bloqué (requête GM en échec) : liste indisponible. Autorisez l’accès cross-origin à 127.0.0.1 pour ce script dans le tableau de bord Tampermonkey (@connect dans l’en-tête).',
            '本地助手没有运行，外部下载器都用不了。{0}': 'L’assistant local n’est pas lancé : aucun gestionnaire externe n’est disponible. {0}',
            '助手离线': 'Assistant hors ligne',
            '未配对': 'Non appairé',
            '权限未放行': 'Accès non autorisé',
            '未检测': 'Non vérifié',
            '未检测到': 'Non détecté',
            '未检测到该程序': 'Programme non détecté',
            '记住为默认': 'Mémoriser par défaut',
            '取消（Esc）': 'Annuler (Échap)',
            '正在重新检测本机下载器…': 'Nouvelle vérification des gestionnaires locaux…',
            // —— 悬浮按钮 / 悬浮菜单 / 复制提示 ——
            '打开 EdgeDL 下载接管 控制面板': 'Ouvrir le panneau de contrôle EdgeDL',
            'EdgeDL 设置（位置已锁定；右键解锁）': 'Réglages EdgeDL (position verrouillée ; clic droit pour déverrouiller)',
            'EdgeDL 设置（可拖动；右键锁定位置）': 'Réglages EdgeDL (déplaçable ; clic droit pour verrouiller)',
            '已锁定位置，点击解锁': 'Position verrouillée, cliquez pour déverrouiller',
            '当前位置未锁定，点击锁定': 'Position non verrouillée, cliquez pour verrouiller',
            '悬浮按钮位置已锁定': 'Position du bouton flottant verrouillée',
            '悬浮按钮已解锁，可拖动': 'Bouton flottant déverrouillé, déplaçable',
            '下载视频（EdgeDL 下载接管）': 'Télécharger la vidéo (EdgeDL)',
            '下载图片（EdgeDL 下载接管）': 'Télécharger l’image (EdgeDL)',
            '用播放器打开': 'Ouvrir dans le lecteur',
            '复制直链': 'Copier le lien direct',
            '没找到可直接下载的地址，试试菜单「解析本页视频」': 'Aucune adresse téléchargeable directement ; essayez « Analyser la vidéo de la page » dans le menu',
            '直链': 'lien direct',
            '视频直链': 'lien vidéo',
            '图片直链': 'lien image',
            '媒体直链': 'lien média',
            '页面地址': 'adresse de la page',
            '已复制{0}：{1}': 'Copié {0} : {1}',
            '复制失败': 'Échec de la copie',
            // —— 动作结果提示 ——
            '已取消，未交给任何下载器': 'Annulé ; rien n’a été transmis',
            '已交还浏览器原生下载': 'Rendu au téléchargement natif du navigateur',
            '已交给 {0}': 'Confié à {0}',
            '本地助手没在运行。开始菜单里双击「启动本地助手.bat」，或按脚本菜单里的说明启动。': 'L’assistant local ne fonctionne pas. Double-cliquez sur « 启动本地助手.bat » dans le menu Démarrer, ou lancez-le comme indiqué dans le menu du script.',
            '失败：{0}': 'Échec : {0}',
            '当前是登录/支付等敏感页面，已禁止媒体嗅探': 'Page sensible (connexion / paiement) : détection des médias désactivée',
            '已开始解析': 'Analyse lancée',
            '没有可用的媒体地址': 'Aucune adresse média utilisable',
            '已打开播放器': 'Lecteur ouvert',
            '本页没有嗅探到视频直链': 'Aucun lien vidéo direct détecté sur cette page',
            '已嗅探到视频，正在推送到 PotPlayer': 'Vidéo détectée, envoi vers PotPlayer',
            '未嗅探到可下载的媒体': 'Aucun média téléchargeable détecté',
            '嗅到 {0} 个视频源 / {1} 张图片，接管{2}': 'Détecté : {0} sources vidéo / {1} images, prise en charge {2}',
            '图片': 'image',
            '视频': 'vidéo',
            // —— 助手自检 ——
            '助手在线，但脚本的本机访问被拦了：到 Tampermonkey 管理面板给本脚本放行 127.0.0.1（@connect）后重试': 'Assistant en ligne, mais l’accès local du script est bloqué : autorisez 127.0.0.1 pour ce script dans le tableau de bord Tampermonkey (@connect), puis réessayez',
            '本地助手没有响应（{0}）。{1}': 'L’assistant local ne répond pas ({0}). {1}',
            '助手在线但拒绝本页来源，请用「与本地助手配对 / 重连」输入配对码（或把 {0} 加进助手配置 allow_origins）': 'Assistant en ligne mais refuse l’origine de cette page ; saisissez le code d’appairage via « Appairer / reconnecter l’assistant local » (ou ajoutez {0} aux allow_origins de l’assistant)',
            '本站来源': 'origine de ce site',
            '助手 v{0} 在线 · 令牌{1} · {2}': 'Assistant v{0} en ligne · jeton {1} · {2}',
            '已持有': 'détenu',
            '未持有（点「重新配对」）': 'absent (cliquez sur « Réappairer »)',
            '助手未启动，见菜单「本地助手状态 / 排错」': 'Assistant non lancé ; voir le menu « état de l’assistant local / dépannage »',
            '助手拒绝了连接，请用菜单「与本地助手配对 / 重连」': 'L’assistant a refusé la connexion ; utilisez le menu « Appairer / reconnecter l’assistant local »',
            '助手返回 {0}': 'L’assistant a renvoyé {0}',
            '配对成功，本站已可接管下载': 'Appairage réussi : ce site peut maintenant confier les téléchargements',
            '本地助手不信任当前页面来源，需要输入 6 位配对码（一次性，配对后永久有效）。': 'L’assistant local ne fait pas confiance à l’origine de cette page. Saisissez le code d’appairage à 6 chiffres (usage unique ; l’appairage reste ensuite valable).',
            '取得方式：': 'Comment l’obtenir :',
            '打开 %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt，抄第一行': 'Ouvrez %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt et copiez la première ligne',
            '或在助手目录运行 python edge-dl-pc-helper.py --show-token': 'Ou exécutez python edge-dl-pc-helper.py --show-token dans le dossier de l’assistant',
            '注：同一台电脑的多个 Edge 配置文件（登录账户）存储互相独立，各自配对一次即可。': 'Remarque : plusieurs profils Edge (comptes connectés) sur un même PC ont des stockages séparés ; appairez chacun une fois.',
            '配对失败：{0}': 'Échec de l’appairage : {0}',
            '已显示悬浮按钮': 'Bouton flottant affiché',
            '已隐藏悬浮按钮': 'Bouton flottant masqué',
        },
    };

    let LANG = (() => {
        let v = null;
        try { if (typeof GM_getValue === 'function') v = GM_getValue(LANG_KEY); } catch (_) { }
        if (v === null || v === undefined) { try { v = localStorage.getItem(LANG_KEY); } catch (_) { } }
        return LANGS.indexOf(v) >= 0 ? v : 'zh';
    })();

    function saveLang(v) {
        try { if (typeof GM_setValue === 'function') GM_setValue(LANG_KEY, v); } catch (_) { }
        try { localStorage.setItem(LANG_KEY, v); } catch (_) { }
    }

    // 取词：命中字典就用译文，未命中保留中文原文；{n} 依次填动态片段
    function T(s, ...args) {
        let out = s;
        const d = LANG === 'zh' ? null : I18N[LANG];
        if (d && Object.prototype.hasOwnProperty.call(d, s)) out = d[s];
        if (args.length && typeof out === 'string') {
            out = out.replace(/\{(\d+)\}/g, (m, i) => (args[+i] === undefined || args[+i] === null ? m : String(args[+i])));
        }
        return out;
    }

    function escHTML(s) {
        return String(s === null || s === undefined ? '' : s)
            .replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    }

    // 标题栏里的「中 / EN / FR」切换控件
    function langSwitchEl() {
        const box = document.createElement('div');
        box.className = 'edgedlpc-fp-lang';
        LANGS.forEach((k) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'edgedlpc-fp-lang-b' + (k === LANG ? ' on' : '');
            b.setAttribute('data-lang', k);
            b.textContent = LANG_LABELS[k];
            b.title = LANG_TITLES[k];
            b.addEventListener('click', (ev) => {
                try { ev.preventDefault(); ev.stopPropagation(); } catch (_) { }
                setLang(k);
            });
            box.appendChild(b);
        });
        return box;
    }

    function setLang(next) {
        if (LANGS.indexOf(next) < 0 || next === LANG) return;
        LANG = next;
        saveLang(next);
        try { applyLang(); } catch (_) { }
    }

    // 切语言后即时重绘：标题栏高亮、分区标签、分区内容、快捷键清单、进度面板、悬浮按钮提示
    function applyLang() {
        const host = fpLive.host;
        if (host) {
            const btns = host.querySelectorAll('.edgedlpc-fp-lang-b');
            for (let i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i].getAttribute('data-lang') === LANG);
            const x = host.querySelector('.edgedlpc-fp-x');
            if (x) x.title = T('关闭面板（扩展菜单里可再打开）');
            if (fpLive.cur) fpanel.show(fpLive.cur);
        }
        if (fabEl) { try { updateFabLock(); } catch (_) { } }
        if (panelEl) {
            const h = panelEl.querySelector('h4');
            if (h) {
                const sp = h.querySelector('span');
                if (sp) sp.textContent = T('下载任务');
                const cb = h.querySelector('button');
                if (cb) cb.title = T('关闭');
            }
            try { refreshPanel(); } catch (_) { }
        }
    }

    // PC 端可用的下载后端
    const BACKENDS = [
        { key: 'mdm', name: 'Mister Download Manager', short: 'MDM', hint: '弹窗确认，界面同 IDM' },
        { key: 'mdm-cli', name: 'MDM CLI（16 线程直下）', short: 'MDM·快', hint: '不弹窗，静默多线程' },
        { key: 'idm', name: 'Internet Download Manager', short: 'IDM', hint: '交给 IDM 接管' },
        { key: 'aria2', name: 'aria2（本机 RPC）', short: 'aria2', hint: '分片下载，走你的守护器' },
        { key: 'bitcomet', name: 'BitComet', short: 'BitComet', hint: 'HTTP / 种子 / 磁力交给 BitComet' },
        { key: 'browser', name: '浏览器原生下载', short: 'Edge', hint: '不接管，交还浏览器' },
        { key: 'copy', name: '只复制直链', short: '复制', hint: '写入剪贴板，手动处理' },
    ];

    const ICONS = {
        mdm: svgIcon('#2563eb', '<path d="M12 4v10m0 0l-4-4m4 4l4-4" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M5 18h14" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'),
        'mdm-cli': svgIcon('#1d4ed8', '<path d="M12 4v10m0 0l-4-4m4 4l4-4" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M4 15v3h16v-3" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>'),
        idm: svgIcon('#f97316', '<path d="M7 17V9l5 5 5-5v8" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),
        aria2: svgIcon('#059669', '<circle cx="12" cy="12" r="6.5" stroke="#fff" stroke-width="2" fill="none"/><path d="M12 8v5m0 0l-2.4-2.4M12 13l2.4-2.4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>'),
        bitcomet: svgIcon('#0b7a3b', '<path d="M6.5 5.5h6.2a4.1 4.1 0 0 1 0 8.2H6.5z" fill="#fff"/><path d="M6.5 12.2h6.9a4.2 4.2 0 0 1 0 8.4H6.5z" fill="#d1fae5"/><path d="M10 3v18" stroke="#0b7a3b" stroke-width="1.2"/>'),
        browser: svgIcon('#0891b2', '<path d="M12 5v9m0 0l-3.4-3.4M12 14l3.4-3.4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M6 18h12" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'),
        copy: svgIcon('#64748b', '<rect x="8" y="8" width="10" height="11" rx="2" stroke="#fff" stroke-width="2" fill="none"/><path d="M6 15V6a2 2 0 0 1 2-2h7" stroke="#fff" stroke-width="2" fill="none"/>'),
        video: svgIcon('#dc2626', '<polygon points="9 6 18 12 9 18 9 6" fill="#fff"/>'),
        play: svgIcon('#7c3aed', '<polygon points="8 5 19 12 8 19 8 5" fill="#fff"/>'),
    };

    function svgIcon(bg, inner) {
        return 'data:image/svg+xml;utf8,' + encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="' + bg + '"/>' + inner + '</svg>');
    }

    /* =====================================================================
     * 1. 存储（同步包装，避免到处 await）
     * ===================================================================== */

    function store(key, def) {
        try {
            const v = GM_getValue(key);
            return (v === undefined || v === null) ? def : v;
        } catch (_) { return def; }
    }
    function save(key, val) {
        try { GM_setValue(key, val); } catch (_) { }
    }
    function drop(key) {
        try { GM_deleteValue(key); } catch (_) { }
    }
    function helperBase() {
        return String(store(HELPER_KEY, DEFAULT_HELPER)).replace(/\/+$/, '');
    }

    /* =====================================================================
     * 2. 本地助手客户端
     * ===================================================================== */

    let token = store(TOKEN_KEY, '');
    let handshakeTried = false;
    let needsPair = false;
    let helperDownNoticeAt = 0;

    function rawXhr(method, path, body, headers) {
        return new Promise((resolve, reject) => {
            if (typeof GM_xmlhttpRequest !== 'function') {
                return reject(new Error('NO_GM_XHR'));
            }
            GM_xmlhttpRequest({
                method,
                url: helperBase() + path,
                headers: headers || {},
                data: body ? JSON.stringify(body) : undefined,
                timeout: 20000,
                onload: (r) => {
                    let json = null;
                    try { json = JSON.parse(r.responseText || 'null'); } catch (_) { }
                    resolve({ status: r.status, json, text: r.responseText || '' });
                },
                onerror: () => reject(new Error('HELPER_DOWN')),
                ontimeout: () => reject(new Error('HELPER_TIMEOUT')),
            });
        });
    }

    async function handshake(force, interactive) {
        if (token && !force) return true;
        if (handshakeTried && !force) return false;
        handshakeTried = true;
        try {
            const r = await rawXhr('GET', '/handshake');
            if (r.status === 200 && r.json && r.json.token) {
                token = r.json.token;
                save(TOKEN_KEY, token);
                needsPair = false;
                return true;
            }
            if (r.status === 403 && r.json && r.json.pair_required) {
                log('来源未受信，需要配对码');
                needsPair = true;
                // 页面加载时的静默预热不打扰用户；真正点下载时才询问
                if (!interactive) return false;
                return await pairWithCode();
            }
            log('握手被拒: ' + r.status + (r.text ? ' ' + r.text.slice(0, 120) : ''));
            return false;
        } catch (e) {
            log('助手未响应: ' + e.message);
            return false;
        }
    }

    // 站点 Origin 不在助手白名单时，用一次性配对码完成绑定
    async function pairWithCode(code) {
        try {
            const c = code || prompt(
                T('本地助手不信任当前页面来源，需要输入 6 位配对码（一次性，配对后永久有效）。') + '\n\n' +
                T('取得方式：') + '\n' +
                '  1. ' + T('打开 %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt，抄第一行') + '\n' +
                '  2. ' + T('或在助手目录运行 python edge-dl-pc-helper.py --show-token') + '\n\n' +
                T('注：同一台电脑的多个 Edge 配置文件（登录账户）存储互相独立，各自配对一次即可。'),
                store(PAIR_CODE_KEY, ''));
            if (!c) return false;
            const r = await rawXhr('POST', '/pair', { code: String(c).trim() },
                { 'Content-Type': 'application/json' });
            if (r.status === 200 && r.json && r.json.token) {
                token = r.json.token;
                save(TOKEN_KEY, token);
                save(PAIR_CODE_KEY, String(c).trim());
                toast(T('配对成功，本站已可接管下载'), 'ok', 2400);
                return true;
            }
            toast(T('配对失败：{0}', (r.json && r.json.error) || ('HTTP ' + r.status)), 'error', 4000);
            return false;
        } catch (e) {
            failNotice(e);
            return false;
        }
    }

    async function api(path, body) {
        // 用户已经在操作了，此时可以弹出配对询问
        if (!(await handshake(false, path !== '/jobs'))) {
            if (needsPair && !(await pairWithCode())) {
                throw new Error('助手拒绝了连接，请用菜单「与本地助手配对 / 重连」');
            }
            if (!token) throw new Error('助手未启动，见菜单「本地助手状态 / 排错」');
        }
        let r = await rawXhr('POST', path, body, { 'Content-Type': 'application/json', 'X-EdgeDL-Token': token });
        if (r.status === 401) {              // 助手重启后令牌变了，重握一次
            token = '';
            save(TOKEN_KEY, '');
            if (await handshake(true)) {
                r = await rawXhr('POST', path, body, { 'Content-Type': 'application/json', 'X-EdgeDL-Token': token });
            }
        }
        if (r.status >= 400 || !r.json) {
            throw new Error((r.json && r.json.error) || T('助手返回 {0}', r.status));
        }
        return r.json;
    }

    async function helperStatus() {
        try {
            const hdr = token ? { 'X-EdgeDL-Token': token } : {};
            const r = await rawXhr('GET', '/health', null, hdr);
            return r.json || null;
        } catch (_) {
            return null;
        }
    }

    function log(msg) {
        try { console.log('[EdgeDL-PC] ' + msg); } catch (_) { }
    }

    /* =====================================================================
     * 3. 标题提取 / 文件名清洗
     * ===================================================================== */

    function getMetaContent(selectors) {
        for (const sel of selectors) {
            let el = null;
            try { el = document.querySelector(sel); } catch (_) { continue; }
            if (el) {
                const v = (el.getAttribute('content') || el.textContent || '').trim();
                if (v) return v;
            }
        }
        return '';
    }

    const PLATFORM = '(?:X|Twitter|Facebook|Instagram|TikTok|YouTube|Bilibili|哔哩哔哩|抖音|快手|微博|小红书|Reddit|Telegram)';

    function cleanTitle(raw) {
        if (!raw) return '';
        let t = raw.replace(/\s+/g, ' ').replace(/[\u0000-\u001F\u007F]/g, '').trim();
        // 去掉常见平台后缀（三种分隔写法都要覆盖，避免漏剥）
        t = t
            .replace(new RegExp('\\s*[|/·•]\\s*' + PLATFORM + '\\s*.*$', 'i'), '')
            .replace(new RegExp('\\s*[-–—]\\s*' + PLATFORM + '\\s*.*$', 'i'), '')
            .replace(new RegExp('\\s+on\\s+' + PLATFORM + '\\s*.*$', 'i'), '')
            .replace(new RegExp('\\s*[-–—|]\\s*' + PLATFORM + '$', 'i'), '')
            .replace(/[\s\-–—|·•]+$/, '')
            .trim();
        return t;
    }

    function hostIs(re) {
        try { return re.test((location.hostname || '').toLowerCase()); } catch (_) { return false; }
    }

    function q(sel, root) {
        try { return (root || document).querySelector(sel); } catch (_) { return null; }
    }

    function extractMediaTitle() {
        if (hostIs(/(^|\.)(x\.com|twitter\.com)$/)) {
            const tw = q('[data-testid="tweetText"]') || q('article [lang]');
            const txt = tw && tw.textContent ? tw.textContent.trim() : '';
            if (txt && txt.length > 3) return cleanTitle(txt.slice(0, 120));
            const og = getMetaContent(['meta[property="og:title"]', 'meta[name="twitter:title"]']);
            if (og) return cleanTitle(og);
        }
        if (hostIs(/instagram\.com/) || hostIs(/facebook\.com|fb\.watch|fb\.com/)) {
            const og = getMetaContent(['meta[property="og:title"]', 'meta[property="og:description"]']);
            if (og) return cleanTitle(og);
            const h = q('h1');
            if (h && h.textContent.trim()) return cleanTitle(h.textContent.trim().slice(0, 120));
        }
        if (hostIs(/tiktok\.com|douyin\.com/)) {
            const og = getMetaContent(['meta[property="og:title"]', 'meta[property="og:description"]', 'meta[name="description"]']);
            if (og) return cleanTitle(og);
            const d = q('[data-e2e="browse-video-desc"]');
            if (d && d.textContent.trim()) return cleanTitle(d.textContent.trim().slice(0, 120));
        }
        if (hostIs(/bilibili\.com|b23\.tv/)) {
            const t = q('.video-title, h1.video-title, [class*="video-title"]');
            if (t && t.textContent.trim()) return cleanTitle(t.textContent.trim().slice(0, 100));
        }
        const general = getMetaContent([
            'meta[property="og:title"]',
            'meta[name="twitter:title"]',
            'meta[property="og:description"]',
            'meta[name="description"]',
        ]);
        if (general) return cleanTitle(general);

        const docTitle = (document.title || '').trim();
        if (docTitle && !/^facebook$|^instagram$|^tiktok$|^x$|^twitter$|^bilibili$/i.test(docTitle)) {
            return cleanTitle(docTitle);
        }
        return '';
    }

    function guessExtension(url) {
        try {
            const path = new URL(url).pathname.toLowerCase();
            let m = path.match(/\.(m3u8|mp4|webm|mkv|mov|flv|m4v|mp3|m4a|aac|opus|flac|zip|rar|7z|pdf|epub|apk|exe|iso|torrent|png|jpe?g|gif|webp|avif|svg|docx?|xlsx?|pptx?)(?:$)/i);
            if (m) {
                const e = m[1];
                if (e === 'm3u8') return 'mp4';
                return e === 'jpeg' ? 'jpg' : e;
            }
            const u = new URL(url);
            const fmt = (u.searchParams.get('format') || u.searchParams.get('fm') || '').toLowerCase();
            if (/^(jpe?g|png|webp|gif)$/.test(fmt)) return fmt === 'jpeg' ? 'jpg' : fmt;
        } catch (_) { }
        if (/image|photo|pic|img|cdninstagram|twimg|fbcdn|tiktokcdn|sinaimg|bcyimg/i.test(url)) return 'jpg';
        return 'bin';
    }

    function sanitizeFilename(title, url, fallbackExt) {
        let name = (title || '').trim();
        if (!name) {
            try {
                const base = new URL(url).pathname.split('/').filter(Boolean).pop() || '';
                name = decodeURIComponent(base).replace(/\.[a-z0-9]{2,5}$/i, '') || 'media';
            } catch (_) { name = 'media'; }
        }
        name = name.replace(/[\\/:*?"<>|\u0000-\u001F]/g, '_').replace(/\s+/g, ' ').trim().slice(0, 100);
        if (!name) name = 'media';
        // download="xxx.apk" / 页面标题已经带后缀时保留，不能因为 URL 没有后缀就补成 .bin
        if (/\.[a-z0-9]{1,5}$/i.test(name)) return name;
        let ext = guessExtension(url);
        if (ext === 'bin' && fallbackExt) ext = fallbackExt;
        try {
            if (!new RegExp('\\.' + ext + '$', 'i').test(name)) name += '.' + ext;
        } catch (_) { }
        return name;
    }

    /* =====================================================================
     * 4. 下载链接判定
     *    1.1 收紧：只认"文件"与"明确下载语义"，不再把 .js/.css/.json
     *    等资源、以及 ?file= 这类通用参数当成下载，避免误伤播放器。
     * ===================================================================== */

    const FILE_EXTENSIONS = [
        // 视频 / 音频
        '.mp4', '.mkv', '.avi', '.mov', '.flv', '.wmv', '.webm', '.m4v', '.3gp', '.mpg', '.mpeg', '.vob', '.mts', '.m2ts',
        '.mp3', '.flac', '.wav', '.ogg', '.m4a', '.aac', '.wma', '.ape', '.opus', '.aiff', '.aif', '.au', '.ac3', '.wv', '.mid', '.midi', '.mka',
        // 图片
        '.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.tiff', '.tif', '.heic', '.heif', '.avif', '.jfif', '.psd',
        // 文档
        '.pdf', '.epub', '.mobi', '.azw3', '.djvu', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.srt', '.vtt',
        // 压缩包 / 镜像 / 安装包
        '.zip', '.rar', '.7z', '.tar', '.gz', '.tgz', '.bz2', '.xz', '.iso', '.cab', '.jar',
        '.apk', '.apks', '.xapk', '.apkm', '.ipa', '.obb', '.aab',
        '.exe', '.msi', '.dmg', '.torrent', '.bin',
    ];

    // 明确带"下载"语义的 URL 特征；不再收录 ?file= / /file/ 这类通用参数
    const DOWNLOAD_KEYWORDS = [
        '/down/', '/download/', '/downloads/', '/dl/', '/fetch/',
        '/attach/', '/attachment/', '/releases/download/', '/getfile',
        'download?', '&download=', '?download=', '?dl=',
        '?act=download', '&act=download', '?action=download', '&action=download',
        '?mode=download', '?down=', '&down=', 'force_download',
        'response-content-disposition=', 'content-disposition=attachment',
    ];

    const EXCLUDE_PATHS = /\/(login|reg(ister)?|sign(in|up|out)|logout|account|user|blob|src|tree)(?:[\/?#]|$)/i;

    const SENSITIVE_HOST_RE = new RegExp([
        'paypal\\.com', 'stripe\\.com', 'alipay\\.com', 'alipay\\.net', 'tenpay\\.com', 'weixin\\.qq\\.com', 'wx\\.tenpay\\.com',
        'pay\\.google\\.com', 'payments\\.google', 'unionpay\\.com', 'chinapay\\.com', 'yeepay\\.com', '99bill\\.com',
        'icbc\\.com', 'ccb\\.com', 'boc\\.cn', 'abchina\\.com', 'bankcomm\\.com', 'cmbchina\\.com', 'spdb\\.com',
        'citibank', 'hsbc\\.', 'chase\\.com', 'bankofamerica\\.com', 'wellsfargo\\.com',
        'taobao\\.com', 'tmall\\.com', 'jd\\.com', 'amazon\\.', 'aliexpress\\.com', 'ebay\\.', 'pinduoduo\\.com',
        'suning\\.com', 'vip\\.com', 'kaola\\.com', 'shopify\\.com', 'checkout\\.',
        'accounts\\.google\\.com', 'login\\.microsoftonline\\.com', 'login\\.live\\.com', 'id\\.apple\\.com',
        'auth0\\.com', 'okta\\.com', 'sso\\.', 'passport\\.', 'account\\.', 'signin\\.', 'signup\\.',
        'gov\\.cn', 'irs\\.gov', 'ssa\\.gov',
    ].join('|'), 'i');

    const SENSITIVE_PATH_RE = /\/(login|log-in|signin|sign-in|signup|sign-up|register|regist|logout|signout|auth|oauth|sso|passport|account|accounts|checkout|cart|payment|pay|billing|wallet|secure|verify|password|passwd|forgot|2fa|mfa|otp)(?:\/|$|\?|#)/i;

    const REDIRECT_DOWNLOAD_PAGES = [
        /\/zlkdatasys\/mct\/(?:d\/[^/?#]+|proj_\d+\/download)\.shtml(?:[?#].*)?$/i,
        /\/downm\/\d+(?:[?#].*)?$/i,
        /\/apps\/\d+\/binding(?:[?#].*)?$/i,
    ];

    function isSensitivePage() {
        try {
            const host = (location.hostname || '').toLowerCase();
            const path = (location.pathname || '') + (location.search || '');
            if (SENSITIVE_HOST_RE.test(host)) return true;
            if (SENSITIVE_PATH_RE.test(path)) return true;
            const title = (document.title || '').toLowerCase();
            if (/登录|登陆|注册|支付|付款|结账|收银台|checkout|sign\s*in|log\s*in|payment|password/i.test(title)) {
                if (SENSITIVE_PATH_RE.test(path) || path.length < 3) return true;
            }
            return false;
        } catch (_) { return false; }
    }

    function isMagnetUrl(value) {
        const text = String(value || '').trim();
        return /^magnet:\?/i.test(text) && /(?:[?&]xt=urn:bt(?:ih|mh):)/i.test(text);
    }

    function magnetFilename(url) {
        let dn = '';
        try {
            dn = new URLSearchParams(String(url).slice(String(url).indexOf('?') + 1)).get('dn') || '';
        } catch (_) { }
        let name = (dn || 'magnet').replace(/[\\/:*?"<>|\u0000-\u001F]/g, '_').replace(/\s+/g, ' ').trim().slice(0, 80) || 'magnet';
        if (!/\.torrent$/i.test(name)) name += '.torrent';
        return name;
    }

    function isDownloadLink(url) {
        if (!url || !/^https?:\/\//i.test(url)) return false;
        if (url.includes('sourceforge.net/projects/') && url.includes('/files/')) return false;
        const lower = url.toLowerCase();
        if (EXCLUDE_PATHS.test(lower) || SENSITIVE_PATH_RE.test(lower)) return false;
        try { if (SENSITIVE_HOST_RE.test(new URL(url).hostname)) return false; } catch (_) { }
        // 排除 HLS/DASH 分片，避免打断播放器
        if (/\.(m4s|ts)(?:$|[?#])/i.test(lower) || /[?&](?:byterange|range|segment|sq)=/i.test(lower)) return false;
        if (/\/data\/data\/[^?#]*$/i.test(lower)) return false;
        if (REDIRECT_DOWNLOAD_PAGES.some(p => p.test(lower))) return true;
        try {
            const path = new URL(url).pathname.toLowerCase();
            if (FILE_EXTENSIONS.some(ext => path.endsWith(ext))) return true;
        } catch (_) {
            const path = lower.split('?')[0].split('#')[0];
            if (FILE_EXTENSIONS.some(ext => path.endsWith(ext))) return true;
        }
        return DOWNLOAD_KEYWORDS.some(kw => lower.includes(kw));
    }

    // 媒体文件本身（点开通常是"播放/查看"，不是下载）
    const MEDIA_FILE_RE = /\.(?:m3u8|mpd|mp4|flv|m4v|webm|mov|mkv|avi|mp3|m4a|aac|flac|wav|ogg|opus)(?:$|[?#])/i;
    function isMediaFileUrl(url) { return MEDIA_FILE_RE.test(String(url || '').toLowerCase()); }

    // 视频 / 音乐 / 播放器站点：默认只嗅探，不劫持点击
    const MEDIA_HOST_RE = /(^|\.)(youtube\.com|youtu\.be|ytimg\.com|bilibili\.com|b23\.tv|acfun\.cn|iqiyi\.com|youku\.com|v\.qq\.com|y\.qq\.com|mgtv\.com|sohu\.com|tv\.sohu\.com|le\.com|miguvideo\.com|pptv\.com|1905\.com|netflix\.com|twitch\.tv|vimeo\.com|dailymotion\.com|nicovideo\.jp|disneyplus\.com|primevideo\.com|hbomax\.com|max\.com|viki\.com|crunchyroll\.com|wetv\.vip|viu\.com|douyin\.com|iesdouyin\.com|kuaishou\.com|huya\.com|douyu\.com|spotify\.com|music\.163\.com|kugou\.com|kuwo\.cn|pornhub\.com|xvideos\.com|xhamster\.com)$/i;

    function normalizeUrl(input) {
        if (!input) return '';
        try {
            const u = new URL(String(input), location.href).href;
            return u.startsWith('http') ? u : '';
        } catch (_) { return ''; }
    }

    function isInvalidNav(url) {
        const v = String(url || '').trim().toLowerCase();
        return !v || v === '#' || v === '##' || v.startsWith('javascript:') || v.startsWith('blob:') || v.startsWith('data:');
    }

    /* =====================================================================
     * 5. 站点接管策略
     * ===================================================================== */

    let siteModesCache = null;
    let legacyBlockCache = null;

    function siteModes() {
        if (!siteModesCache) {
            const raw = store(SITE_MODE_KEY, {});
            siteModesCache = (raw && typeof raw === 'object') ? Object.assign({}, raw) : {};
        }
        return siteModesCache;
    }
    function legacyBlockList() {
        if (!legacyBlockCache) {
            const raw = store(INTERCEPT_KEY, []);
            legacyBlockCache = Array.isArray(raw) ? raw.map(x => String(x).toLowerCase()) : [];
        }
        return legacyBlockCache;
    }
    function controlledHost() {
        try { return String((window.top && window.top.location.hostname) || location.hostname).toLowerCase(); }
        catch (_) { return String(location.hostname || '').toLowerCase(); }
    }
    // 本站是否接管点击下载
    function siteInterceptOn() {
        try {
            const host = controlledHost();
            const m = siteModes()[host];
            if (m === 'on') return true;
            if (m === 'off') return false;
            if (legacyBlockList().includes(host)) return false;
            if (MEDIA_HOST_RE.test(host)) return false;   // 媒体站点默认放行，只做主动嗅探
            return true;
        } catch (_) { return true; }
    }
    function toggleSiteIntercept() {
        const host = controlledHost();
        const next = !siteInterceptOn();
        siteModes()[host] = next ? 'on' : 'off';
        save(SITE_MODE_KEY, siteModes());
        return next;
    }

    /* =====================================================================
     * 6. UI：Toast / 选择面板 / 进度面板
     * ===================================================================== */

    let toastEl = null;
    let styleInjected = false;

    function injectStyle() {
        if (styleInjected) return;
        styleInjected = true;
        const s = document.createElement('style');
        s.id = 'edgedlpc-style';
        s.textContent = [
            '.edgedlpc-toast{position:fixed;top:16px;right:16px;z-index:2147483647;pointer-events:none;font:500 13px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,"Microsoft YaHei",sans-serif;padding:9px 14px;border-radius:10px;max-width:min(420px,80vw);white-space:normal;opacity:0;transform:translateY(-8px);transition:opacity .2s ease,transform .2s ease;backdrop-filter:blur(10px);box-shadow:0 6px 20px rgba(0,0,0,.28);background:rgba(28,28,30,.94);color:#fff;}',
            '.edgedlpc-toast.show{opacity:1;transform:translateY(0)}',
            '.edgedlpc-toast[data-type="error"]{background:rgba(153,27,27,.95)}',
            '.edgedlpc-toast[data-type="ok"]{background:rgba(6,95,70,.95)}',
            '.edgedlpc-mask{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.42);backdrop-filter:blur(14px);font-family:system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;animation:edpc-fade .16s ease both;}',
            '.edgedlpc-card{background:#fff;color:#222;border-radius:16px;padding:18px;width:min(430px,92vw);box-shadow:0 18px 48px rgba(0,0,0,.35);animation:edpc-up .2s cubic-bezier(0,0,.2,1) both;}',
            '@media (prefers-color-scheme:dark){.edgedlpc-card{background:#232324;color:#f2f2f2;}.edgedlpc-opt{background:#313133!important;color:#f2f2f2!important;}.edgedlpc-opt:hover{background:#3d3d40!important;}.edgedlpc-card h3{color:#fafafa!important;}.edgedlpc-sub{color:#a1a1a6!important;}.edgedlpc-status{background:#2c2c2e;color:#d4d4d8;}.edgedlpc-status[data-type="ok"]{background:rgba(34,197,94,.18);color:#86efac;}.edgedlpc-status[data-type="warn"]{background:rgba(245,158,11,.18);color:#fcd34d;}.edgedlpc-status[data-type="error"]{background:rgba(239,68,68,.18);color:#fca5a5;}.edgedlpc-mini{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.18);color:inherit;}.edgedlpc-mini:hover{background:rgba(255,255,255,.2);}}',
            '.edgedlpc-card h3{margin:0 0 4px;font-size:16px;font-weight:600;}',
            '.edgedlpc-sub{font-size:12px;color:#767676;margin-bottom:14px;word-break:break-all;line-height:1.5;}',
            '.edgedlpc-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;}',
            '.edgedlpc-opt{display:flex;align-items:center;gap:9px;padding:10px 11px;border:1.5px solid transparent;border-radius:11px;background:#f2f2f4;font:500 13.5px/1.2 inherit;cursor:pointer;text-align:left;}',
            '.edgedlpc-opt:hover{background:#e6e6ea;}',
            '.edgedlpc-opt.sel{border-color:#2563eb;background:rgba(37,99,235,.10);}',
            '.edgedlpc-opt img{width:22px;height:22px;flex:none;border-radius:5px;}',
            '.edgedlpc-opt b{display:block;font-weight:600;}',
            '.edgedlpc-opt i{display:block;font-style:normal;font-size:11px;opacity:.66;margin-top:2px;}',
            '.edgedlpc-off{opacity:.4;cursor:not-allowed!important;}',
            '.edgedlpc-status{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font:500 11.5px/1.5 inherit;padding:9px 11px;border-radius:10px;margin-bottom:11px;background:#f4f4f5;color:#52525b;}',
            '.edgedlpc-status .txt{flex:1 1 100%;word-break:break-word;}',
            '.edgedlpc-status[data-type="ok"]{background:rgba(34,197,94,.12);color:#15803d;}',
            '.edgedlpc-status[data-type="warn"]{background:rgba(245,158,11,.16);color:#b45309;}',
            '.edgedlpc-status[data-type="error"]{background:rgba(239,68,68,.12);color:#b91c1c;}',
            '.edgedlpc-mini{flex:none;border:1px solid rgba(0,0,0,.12);background:rgba(255,255,255,.8);color:inherit;font:600 11.5px/1.2 inherit;padding:5px 9px;border-radius:8px;cursor:pointer;}',
            '.edgedlpc-mini:hover{background:#fff;}',
            '.edgedlpc-foot{display:flex;align-items:center;justify-content:space-between;margin-top:14px;font-size:12.5px;}',
            '.edgedlpc-cancel{background:none;border:none;color:#8a8a8e;font:inherit;cursor:pointer;padding:6px 4px;}',
            '.edgedlpc-ver{position:absolute;top:12px;right:14px;font:600 9.5px ui-monospace,Consolas,monospace;color:#9a9a9e;}',
            '@keyframes edpc-fade{from{opacity:0}to{opacity:1}}',
            '@keyframes edpc-up{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}',
            '.edgedlpc-fab{position:fixed;right:18px;bottom:96px;width:52px;height:52px;border-radius:50%;z-index:2147483644;display:flex;align-items:center;justify-content:center;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;background:linear-gradient(135deg,#2563eb 0%,#06b6d4 55%,#22c55e 100%);border:2px solid rgba(255,255,255,.92);box-shadow:0 0 0 4px rgba(37,99,235,.22),0 10px 28px rgba(0,0,0,.42);transition:box-shadow .18s ease,transform .18s ease;}',
            '.edgedlpc-fab:hover{box-shadow:0 0 0 5px rgba(37,99,235,.28),0 12px 32px rgba(0,0,0,.48);transform:scale(1.04);}',
            '.edgedlpc-fab.dragging{cursor:grabbing;transform:scale(1.06) !important;}',
            '.edgedlpc-fab.dock-left{transform:translateX(-38px);}',
            '.edgedlpc-fab.dock-right{transform:translateX(38px);}',
            '.edgedlpc-fab.dock-left.fab-in,.edgedlpc-fab.dock-left:hover{transform:translateX(0);}',
            '.edgedlpc-fab.dock-right.fab-in,.edgedlpc-fab.dock-right:hover{transform:translateX(0);}',
            '.edgedlpc-fab.locked{cursor:pointer;}',
            '.edgedlpc-fab svg.edpc-fab-main{width:30px;height:30px;pointer-events:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.25));}',
            '.edgedlpc-fab-lock{position:absolute;right:-2px;bottom:-2px;width:20px;height:20px;border-radius:50%;background:#111827;border:1.5px solid rgba(255,255,255,.85);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.4);}',
            '.edgedlpc-fab-lock svg{width:10px;height:10px;pointer-events:none;}',
            '.edgedlpc-fab.locked .edgedlpc-fab-lock{background:#f59e0b;border-color:#fff7ed;}',
            '.edgedlpc-settings-card{width:min(468px,94vw)!important;max-height:86vh;overflow:auto;padding:0!important;background:#18181b!important;color:#f4f4f5!important;border-radius:18px!important;box-shadow:0 24px 60px rgba(0,0,0,.55)!important;}',
            '.edgedlpc-settings-head{display:flex;align-items:center;gap:11px;padding:17px 18px 13px;background:linear-gradient(135deg,rgba(37,99,235,.28),rgba(6,182,212,.18));border-bottom:1px solid rgba(255,255,255,.09);}',
            '.edgedlpc-settings-mark{width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,#2563eb,#06b6d4 55%,#22c55e);display:flex;align-items:center;justify-content:center;flex:none;box-shadow:0 4px 14px rgba(6,182,212,.32);}',
            '.edgedlpc-settings-mark svg{width:24px;height:24px;}',
            '.edgedlpc-settings-title{font-size:15px!important;font-weight:700!important;line-height:1.2!important;}',
            '.edgedlpc-settings-title small{display:block;font:500 10.5px/1.4 ui-monospace,Consolas,monospace;color:#a1a1aa;margin-top:3px;}',
            '.edgedlpc-settings-close{margin-left:auto;background:none!important;border:none!important;color:#d4d4d8!important;font-size:21px!important;line-height:1!important;cursor:pointer;padding:3px 6px;border-radius:7px;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;display:inline-flex!important;align-items:center;justify-content:center!important;}',
            '.edgedlpc-settings-close:hover{background:rgba(255,255,255,.1)!important;}',
            '.edgedlpc-settings-body{padding:4px 18px 18px;}',
            '.edgedlpc-settings-section{padding:12px 0 2px;border-bottom:1px solid rgba(255,255,255,.08);}',
            '.edgedlpc-settings-section:last-child{border-bottom:none;}',
            '.edgedlpc-settings-section h5{margin:0 0 6px;font-size:11px!important;font-weight:700!important;letter-spacing:.08em!important;text-transform:uppercase;color:#93c5fd!important;line-height:1.3!important;}',
            '.edgedlpc-setting{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 0;font-size:12.5px!important;line-height:1.45!important;}',
            '.edgedlpc-setting .lbl{min-width:0;flex:1 1 auto;}',
            '.edgedlpc-setting .lbl b{display:block;font-weight:600!important;color:#f4f4f5!important;font-size:12.5px!important;line-height:1.45!important;}',
            '.edgedlpc-setting .lbl i{display:block;font-style:normal!important;font-size:11px!important;color:#8b8b95!important;margin-top:1px;line-height:1.45!important;}',
            '.edgedlpc-setting select,.edgedlpc-setting input[type="text"]{max-width:210px;background:#27272a!important;color:#f4f4f5!important;border:1px solid #3f3f46!important;border-radius:8px!important;padding:7px 9px!important;font-size:12.5px!important;font-family:system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif!important;font-weight:400!important;line-height:1.3!important;height:auto!important;min-height:0!important;outline:none;box-sizing:border-box!important;}',
            '.edgedlpc-setting select:focus,.edgedlpc-setting input[type="text"]:focus{border-color:#38bdf8!important;box-shadow:0 0 0 2px rgba(56,189,248,.2)!important;}',
            '.edgedlpc-setting input[type="checkbox"]{width:17px!important;height:17px!important;min-width:0!important;min-height:0!important;accent-color:#22c55e;cursor:pointer;flex:none;margin:0!important;}',
            '.edgedlpc-settings-status{font-size:11.5px!important;line-height:1.55!important;color:#a1a1aa!important;word-break:break-all;padding:5px 0 2px;}',
            '.edgedlpc-settings-actions{display:flex!important;flex-wrap:wrap!important;gap:8px!important;margin-top:14px!important;align-items:center!important;}',
            '#edgedlpc-settings .edgedlpc-sbtn{box-sizing:border-box!important;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;max-width:none!important;flex:0 0 auto!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;position:static!important;float:none!important;margin:0!important;padding:8px 11px!important;border:1px solid #3f3f46!important;background:#27272a!important;color:#f4f4f5!important;border-radius:9px!important;font-family:system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif!important;font-size:12px!important;font-weight:600!important;font-style:normal!important;line-height:1.25!important;letter-spacing:0!important;text-align:center!important;text-indent:0!important;text-transform:none!important;text-decoration:none!important;white-space:nowrap!important;vertical-align:middle!important;cursor:pointer!important;-webkit-appearance:none!important;appearance:none!important;}',
            '#edgedlpc-settings .edgedlpc-sbtn:hover{background:#323238!important;border-color:#52525b!important;}',
            '#edgedlpc-settings .edgedlpc-sbtn.primary{background:linear-gradient(135deg,#2563eb,#0891b2)!important;border-color:transparent!important;}',
            '#edgedlpc-settings .edgedlpc-sbtn.primary:hover{filter:brightness(1.08);}',
            '.edgedlpc-settings-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 18px 16px;background:rgba(255,255,255,.03);}',
            '.edgedlpc-settings-foot span{font-size:11px!important;color:#71717a!important;line-height:1.45!important;}',
            '.edgedlpc-fp{position:fixed;z-index:2147483643;width:320px;max-width:94vw;box-sizing:border-box;background:#18181b;color:#f4f4f5;border:1px solid rgba(255,255,255,.12);border-radius:14px;box-shadow:0 18px 46px rgba(0,0,0,.5);font:12.5px/1.5 system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;overflow:hidden;}',
            '.edgedlpc-fp-h{display:flex;align-items:center;gap:8px;padding:10px 12px;background:linear-gradient(135deg,rgba(37,99,235,.32),rgba(6,182,212,.2));border-bottom:1px solid rgba(255,255,255,.1);font-weight:700;font-size:13px;cursor:grab;-webkit-user-select:none;user-select:none;touch-action:none;}',
            '.edgedlpc-fp-h.dragging{cursor:grabbing;}',
            '.edgedlpc-fp-x{margin-left:auto;background:none;border:0;color:#d4d4d8;font-size:18px;line-height:1;cursor:pointer;padding:0 4px;border-radius:6px;font-weight:400;}',
            '.edgedlpc-fp-x:hover{background:rgba(255,255,255,.12);}',
            '.edgedlpc-fp-h .edgedlpc-fp-lang{margin-left:auto;display:flex;gap:3px;align-items:center;}',
            '.edgedlpc-fp-h .edgedlpc-fp-lang-b{padding:1px 6px;border:1px solid rgba(255,255,255,.18);border-radius:6px;background:rgba(255,255,255,.06);color:#c7c7ce;font:600 10.5px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;-webkit-user-select:none;user-select:none;}',
            '.edgedlpc-fp-h .edgedlpc-fp-lang-b:hover{background:rgba(255,255,255,.16);color:#fff;}',
            '.edgedlpc-fp-h .edgedlpc-fp-lang-b.on{background:linear-gradient(135deg,rgba(37,99,235,.9),rgba(6,182,212,.72));border-color:rgba(96,165,250,.8);color:#fff;}',
            '.edgedlpc-fp-h .edgedlpc-fp-lang+.edgedlpc-fp-x{margin-left:2px;}',
            '.edgedlpc-fp-tabs{display:flex;flex-wrap:wrap;gap:5px;padding:8px 10px 7px;background:rgba(255,255,255,.03);border-bottom:1px solid rgba(255,255,255,.1);}',
            '.edgedlpc-fp-tab{padding:3px 10px;border-radius:8px;cursor:pointer;font-size:12px;color:#a1a1aa;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);white-space:nowrap;-webkit-user-select:none;user-select:none;}',
            '.edgedlpc-fp-tab:hover{color:#fff;background:rgba(255,255,255,.1);}',
            '.edgedlpc-fp-tab.on{background:linear-gradient(135deg,rgba(37,99,235,.5),rgba(6,182,212,.42));border-color:rgba(96,165,250,.6);color:#fff;font-weight:700;}',
            '.edgedlpc-fp-b{padding:6px 12px 12px;max-height:60vh;overflow-y:auto;overflow-x:hidden;}',
            '.edgedlpc-fp .edgedlpc-setting{padding:7px 0;gap:10px;}',
            '.edgedlpc-fp .edgedlpc-setting select,.edgedlpc-fp .edgedlpc-setting input[type="text"]{max-width:150px!important;}',
            '.edgedlpc-fp .edgedlpc-sbtn{box-sizing:border-box!important;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;max-width:none!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;position:static!important;float:none!important;margin:0!important;padding:7px 11px!important;border:1px solid #3f3f46!important;background:#27272a!important;color:#f4f4f5!important;border-radius:9px!important;font-family:system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif!important;font-size:12px!important;font-weight:600!important;font-style:normal!important;line-height:1.25!important;letter-spacing:0!important;text-align:center!important;text-transform:none!important;white-space:nowrap!important;cursor:pointer!important;-webkit-appearance:none!important;appearance:none!important;}',
            '.edgedlpc-fp .edgedlpc-sbtn:hover{background:#323238!important;border-color:#52525b!important;}',
            '.edgedlpc-fp .edgedlpc-sbtn.primary{background:linear-gradient(135deg,#2563eb,#0891b2)!important;border-color:transparent!important;}',
            '.edgedlpc-fp-act{display:flex!important;width:100%!important;margin-top:6px!important;justify-content:flex-start!important;text-align:left!important;padding:8px 10px!important;}',
            '.edgedlpc-fp-note{margin-top:8px;padding-top:7px;border-top:1px dashed rgba(255,255,255,.12);font-size:11px;color:#8b8b95;line-height:1.55;}',
            '.edgedlpc-fp-keys{margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,.1);}',
            '.edgedlpc-fp-keys-h{margin-bottom:5px;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#93c5fd;}',
            '.edgedlpc-fp-keys dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:4px 8px;font-size:11px;line-height:1.45;}',
            '.edgedlpc-fp-keys dt{justify-self:start;padding:0 5px;border:1px solid #3f3f46;border-radius:6px;background:#27272a;color:#f4f4f5;font:600 10.5px/1.5 ui-monospace,Consolas,monospace;white-space:nowrap;}',
            '.edgedlpc-fp-keys dd{margin:0;min-width:0;color:#a1a1aa;word-break:break-word;}',
            '.edgedlpc-float{position:fixed;width:26px;height:26px;border-radius:50%;display:none;align-items:center;justify-content:center;cursor:pointer;z-index:2147483640;box-shadow:0 2px 10px rgba(0,0,0,.45);pointer-events:auto;-webkit-user-select:none;user-select:none;}',
            '#edgedlpc-panel{position:fixed;right:16px;bottom:16px;z-index:2147483645;width:322px;max-height:52vh;overflow:auto;background:rgba(24,24,26,.95);color:#fff;border-radius:14px;padding:11px 12px 8px;font:12.5px/1.5 system-ui,-apple-system,"Microsoft YaHei",sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.4);backdrop-filter:blur(12px);}',
            '#edgedlpc-panel h4{margin:0 0 8px;font-size:12.5px;font-weight:600;display:flex;justify-content:space-between;align-items:center;}',
            '#edgedlpc-panel h4 button{background:none;border:none;color:#9a9aa0;cursor:pointer;font-size:15px;line-height:1;padding:0 2px;}',
            '.edpc-job{margin-bottom:9px;}',
            '.edpc-job .row{display:flex;justify-content:space-between;gap:8px;font-size:11.5px;opacity:.9;}',
            '.edpc-job .name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:210px;}',
            '.edpc-job .bar{height:4px;border-radius:3px;background:rgba(255,255,255,.16);margin-top:4px;overflow:hidden;}',
            '.edpc-job .fill{height:100%;background:linear-gradient(90deg,#22c55e,#3b82f6);transition:width .3s;}',
            '.edpc-job.error .fill{background:#ef4444;}',
            '.edpc-job.done .fill{background:#22c55e;}',
            '.edpc-empty{opacity:.6;font-size:12px;padding:6px 0 2px;}',
        ].join('');
        (document.head || document.documentElement).appendChild(s);
    }

    function toast(msg, type, ms) {
        try {
            injectStyle();
            if (toastEl) toastEl.remove();
            const el = document.createElement('div');
            el.className = 'edgedlpc-toast';
            el.dataset.type = type || 'info';
            el.textContent = msg;
            (document.body || document.documentElement).appendChild(el);
            toastEl = el;
            requestAnimationFrame(() => el.classList.add('show'));
            setTimeout(() => {
                el.classList.remove('show');
                el.addEventListener('transitionend', () => el.remove(), { once: true });
                setTimeout(() => el.remove(), 400);
            }, ms || 1600);
        } catch (_) { }
    }

    // ---- 后端选择面板 ----
    function helperStartHint() {
        return T('双击脚本目录里的 tools\\启动本地助手.bat（或 tools\\静默后台启动.vbs），再点「重新检测」。');
    }
    let lastPairPromptAt = 0;

    // 统一探测：down=助手没启动 / blocked=助手在线但油猴没放行本机请求 /
    // untrusted=助手在线但本站未配对 / ok=可读后端清单
    async function probeHelper(opts) {
        const interactive = !!(opts && opts.interactive);
        let h = await helperStatus();
        if (!h) {
            // GM 请求失败时再用页面 fetch 探一次：能通说明助手活着，是脚本权限没放行
            const viaPage = await pageHealth();
            if (viaPage) return { state: 'blocked', health: viaPage };
            return { state: 'down' };
        }
        if (h.restricted && interactive && Date.now() - lastPairPromptAt > 20000) {
            lastPairPromptAt = Date.now();
            await handshake(true, true);          // force：走握手，必要时弹配对码
            h = await helperStatus();
        }
        if (!h) return { state: 'down' };
        if (h.restricted) return { state: 'untrusted', health: h };
        return { state: 'ok', health: h, backends: h.backends || {} };
    }

    // 页面上下文直连助手（不经过 GM_xmlhttpRequest），只用来判断助手是否真的在线
    async function pageHealth() {
        try {
            const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
            const t = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (_) { } }, 1500) : 0;
            const r = await fetch(helperBase() + '/health', {
                cache: 'no-store', mode: 'cors', signal: ctrl ? ctrl.signal : undefined,
            });
            if (t) clearTimeout(t);
            const j = await r.json().catch(() => null);
            return (j && j.name === 'EdgeDL-PC') ? j : null;
        } catch (_) { return null; }
    }

    // 让助手强制重扫本机程序（装/卸下载器后无需重启助手）
    async function recheckHelper() {
        try { await api('/selftest', {}); } catch (_) { /* 状态由 probe 决定 */ }
        return await probeHelper({ interactive: true });
    }

    function backendAvailable(key, backends) {
        if (key === 'browser' || key === 'copy') return true;
        const b = backends || {};
        if (key === 'mdm') return !!b.mdm;
        if (key === 'mdm-cli') return !!b.mdm_cli;
        return !!b[key];
    }

    async function pickBackend(pageUrl, force) {
        if (!force) {
            const def = store(DEFAULT_BACKEND_KEY, '');
            if (def) return def;
        }
        let probe = await probeHelper({ interactive: true });
        return new Promise((resolve) => {
            injectStyle();
            const host = document.createElement('div');
            host.className = 'edgedlpc-mask';
            const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
            host.innerHTML =
                '<div class="edgedlpc-card" style="position:relative">' +
                '<span class="edgedlpc-ver">' + esc(T('EdgeDL 下载接管 v{0}', VER)) + '</span>' +
                '<h3>' + esc(T('选择下载方式')) + '</h3>' +
                '<div class="edgedlpc-sub">' + esc((pageUrl || '').slice(0, 130)) + '</div>' +
                '<div class="edgedlpc-status" id="edpc-status"></div>' +
                '<div class="edgedlpc-grid" id="edpc-grid"></div>' +
                '<div class="edgedlpc-foot">' +
                '<label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="edpc-def">' + esc(T('记住为默认')) + '</label>' +
                '<button class="edgedlpc-cancel">' + esc(T('取消（Esc）')) + '</button>' +
                '</div></div>';
            document.documentElement.appendChild(host);

            const statusEl = host.querySelector('#edpc-status');
            const gridEl = host.querySelector('#edpc-grid');
            const defBox = host.querySelector('#edpc-def');
            let firstGridRender = true;

            const onKey = (e) => { if (e.key === 'Escape') done(null); };
            const done = (k) => {
                document.removeEventListener('keydown', onKey, true);
                if (host.isConnected) host.remove();
                resolve(k);
            };
            document.addEventListener('keydown', onKey, true);
            host.addEventListener('click', (e) => { if (e.target === host) done(null); });
            host.querySelector('.edgedlpc-cancel').addEventListener('click', () => done(null));

            function renderStatus() {
                if (probe.state === 'ok') {
                    const b = probe.backends || {};
                    const found = BACKENDS
                        .filter(x => x.key !== 'browser' && x.key !== 'copy' && backendAvailable(x.key, b))
                        .map(x => x.short).join(' / ');
                    statusEl.dataset.type = found ? 'ok' : 'warn';
                    statusEl.innerHTML = '<span class="txt">' +
                        esc(T('助手 v{0} 在线 · {1}', (probe.health || {}).version || '?',
                            found ? T('已检测到：{0}', found) : T('没有检测到任何外部下载器，安装后点「重新检测」'))) + '</span>' +
                        '<button class="edgedlpc-mini" data-act="recheck">' + esc(T('重新检测')) + '</button>';
                } else if (probe.state === 'untrusted') {
                    statusEl.dataset.type = 'warn';
                    statusEl.innerHTML = '<span class="txt">' +
                        esc(T('助手在线，但当前站点还没和助手配对，读不到下载器清单。配对码在 %LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt 第一行。')) + '</span>' +
                        '<button class="edgedlpc-mini" data-act="pair">' + esc(T('输入配对码')) + '</button>' +
                        '<button class="edgedlpc-mini" data-act="recheck">' + esc(T('重新检测')) + '</button>';
                } else if (probe.state === 'blocked') {
                    statusEl.dataset.type = 'error';
                    statusEl.innerHTML = '<span class="txt">' +
                        esc(T('助手在线，但脚本的本机访问被拦了（GM 请求失败），读不到清单。请到 Tampermonkey 管理面板给本脚本放行 127.0.0.1 的跨域访问（脚本头部 @connect）。')) + '</span>' +
                        '<button class="edgedlpc-mini" data-act="recheck">' + esc(T('重新检测')) + '</button>';
                } else {
                    statusEl.dataset.type = 'error';
                    statusEl.innerHTML = '<span class="txt">' + esc(T('本地助手没有运行，外部下载器都用不了。{0}', helperStartHint())) + '</span>' +
                        '<button class="edgedlpc-mini" data-act="recheck">' + esc(T('重新检测')) + '</button>';
                }
            }

            function renderGrid() {
                const def = store(DEFAULT_BACKEND_KEY, '');
                if (firstGridRender) { defBox.checked = !!def; firstGridRender = false; }
                const okState = probe.state === 'ok';
                gridEl.innerHTML = BACKENDS.map(b => {
                    const on = backendAvailable(b.key, probe.backends);
                    const off = okState && !on;
                    const unknownText = { down: T('助手离线'), untrusted: T('未配对'), blocked: T('权限未放行') }[probe.state] || T('未检测');
                    const sub = okState ? (on ? T(b.hint) : T('未检测到')) : unknownText;
                    return '<button class="edgedlpc-opt' + (off ? ' edgedlpc-off' : '') + (def === b.key ? ' sel' : '') +
                        '" data-k="' + b.key + '" ' + (off ? 'disabled' : '') +
                        ' title="' + esc(off ? T('未检测到该程序') : T(b.hint)) + '">' +
                        '<img src="' + (ICONS[b.key] || ICONS.browser) + '"><span><b>' + esc(T(b.short)) + '</b><i>' + esc(sub) + '</i></span></button>';
                }).join('');
                gridEl.querySelectorAll('.edgedlpc-opt').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const k = btn.dataset.k;
                        if (defBox.checked) save(DEFAULT_BACKEND_KEY, k);
                        done(k);
                    });
                });
            }

            host.addEventListener('click', async (e) => {
                const act = e.target.closest('[data-act]') && e.target.closest('[data-act]').dataset.act;
                if (!act) return;
                e.preventDefault();
                if (act === 'recheck') {
                    statusEl.dataset.type = 'warn';
                    statusEl.innerHTML = '<span class="txt">' + esc(T('正在重新检测本机下载器…')) + '</span>';
                    probe = await recheckHelper();
                    renderStatus();
                    renderGrid();
                } else if (act === 'pair') {
                    token = '';
                    save(TOKEN_KEY, '');
                    handshakeTried = true;
                    const ok = await pairWithCode();
                    probe = await probeHelper({ interactive: ok });
                    renderStatus();
                    renderGrid();
                }
            });

            renderStatus();
            renderGrid();
        });
    }

    // ---- 进度面板 ----
    let panelEl = null;
    let panelTimer = null;

    function pctText(j) {
        if (j.percent != null) return Math.round(j.percent) + '%';
        return T({ downloading: '下载中', running: '解析中', queued: '排队', paused: '已暂停', done: '完成', error: '失败' }[j.state] || j.state);
    }

    function speedText(n) {
        if (!n) return '';
        const u = ['B/s', 'KiB/s', 'MiB/s', 'GiB/s'];
        let i = 0;
        while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
        return n.toFixed(i ? 1 : 0) + ' ' + u[i];
    }

    async function refreshPanel() {
        if (!panelEl) return;
        let data;
        try { data = await api('/jobs', {}); }
        catch (e) {
            const b = panelEl.querySelector('.edgedlpc-body');
            if (b) b.innerHTML = '<div class="edpc-empty">' + String(T(e.message || '读取失败')).replace(/[&<>]/g, '') + '</div>';
            return;
        }
        const list = [].concat(data.local || [], data.aria2 || []);
        const body = panelEl.querySelector('.edgedlpc-body');
        if (!body) return;
        if (!list.length) {
            body.innerHTML = '<div class="edpc-empty">' + escHTML(T('当前没有进行中的任务')) + '</div>';
            return;
        }
        body.innerHTML = list.slice(0, 8).map(j => {
            const p = Math.max(0, Math.min(100, j.percent == null ? (j.state === 'done' ? 100 : 0) : j.percent));
            const right = j.speed ? speedText(j.speed) : pctText(j);
            const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
            return '<div class="edpc-job ' + esc(j.state) + '">' +
                '<div class="row"><span class="name" title="' + esc(j.label) + '">' + esc(j.label) + '</span><span>' + esc(right) + '</span></div>' +
                '<div class="bar"><div class="fill" style="width:' + p + '%"></div></div>' +
                (j.message ? '<div class="row"><span style="opacity:.6">' + esc(String(j.message).slice(0, 44)) + '</span><span></span></div>' : '') +
                '</div>';
        }).join('');
    }

    function openPanel() {
        injectStyle();
        if (panelEl) { refreshPanel(); return; }
        panelEl = document.createElement('div');
        panelEl.id = 'edgedlpc-panel';
        panelEl.innerHTML = '<h4><span class="ed-title">' + escHTML(T('下载任务')) + '</span><span class="ed-ver" style="margin-left:6px;font-size:11px;font-weight:normal;opacity:.55;">v' + VER + '</span><button title="' + escHTML(T('关闭')) + '">×</button></h4><div class="edgedlpc-body"></div>';
        (document.body || document.documentElement).appendChild(panelEl);
        panelEl.querySelector('button').addEventListener('click', closePanel);
        refreshPanel();
        panelTimer = setInterval(refreshPanel, 2000);
    }
    function closePanel() {
        if (panelTimer) clearInterval(panelTimer);
        panelTimer = null;
        if (panelEl) panelEl.remove();
        panelEl = null;
    }

    /* =====================================================================
     * 6.1 可移动 / 可锁定的设置悬浮按钮
     * ===================================================================== */

    let fabEl = null;
    let fabDrag = null;
    let fabDock = null;          // 'left' | 'right' | null
    let fabHoverTimer = null;

    const FAB_MAIN_ICON = '<svg class="edpc-fab-main" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M4 6.5h6M14 6.5h6M4 12h9M17 12h3M4 17.5h3M11 17.5h9" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/>' +
        '<circle cx="12" cy="6.5" r="2.2" fill="#fff"/>' +
        '<circle cx="15.5" cy="12" r="2.2" fill="#fff"/>' +
        '<circle cx="9" cy="17.5" r="2.2" fill="#fff"/>' +
        '</svg>';

    function fabLocked() { return !!store(FAB_LOCK_KEY, false); }

    function fabLockIcon(locked) {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round">' +
            '<rect x="5" y="10" width="14" height="10" rx="2"/>' +
            (locked ? '<path d="M8 10V7a4 4 0 0 1 8 0v3"/>' : '<path d="M8 10V7a4 4 0 0 1 7-4"/>') +
            '</svg>';
    }

    function updateFabLock() {
        if (!fabEl) return;
        const locked = fabLocked();
        fabEl.classList.toggle('locked', locked);
        const badge = fabEl.querySelector('.edgedlpc-fab-lock');
        if (badge) {
            badge.innerHTML = fabLockIcon(locked);
            badge.title = locked ? T('已锁定位置，点击解锁') : T('当前位置未锁定，点击锁定');
        }
        fabEl.title = locked
            ? T('EdgeDL 设置（位置已锁定；右键解锁）')
            : T('EdgeDL 设置（可拖动；右键锁定位置）');
        applyDockVisual();
    }

    function applyFabPos() {
        if (!fabEl) return;
        const size = 56;
        const margin = 6;
        let pos = store(FAB_POS_KEY, null);
        let x, y;
        if (pos && Number.isFinite(pos.x) && Number.isFinite(pos.y)) {
            x = pos.x; y = pos.y;
        } else {
            x = innerWidth - size - 18;
            y = innerHeight - size - 96;
        }
        x = Math.max(margin, Math.min(innerWidth - size - margin, x));
        y = Math.max(margin, Math.min(innerHeight - size - margin, y));
        fabEl.style.left = x + 'px';
        fabEl.style.top = y + 'px';
        fabEl.style.right = 'auto';
        fabEl.style.bottom = 'auto';
        fabDock = store(FAB_DOCK_KEY, null);
        applyDockVisual();
        return { x, y };
    }

    /* 松手后按水平位置判断是否吸附到左 / 右边缘 */
    function computeDock(x) {
        const size = 56, threshold = 28;
        if (x <= threshold) return 'left';
        if (innerWidth - x - size <= threshold) return 'right';
        return null;
    }

    /* 依据贴边侧 / 锁定 / 面板开合状态更新半隐藏视觉 */
    function applyDockVisual() {
        if (!fabEl) return;
        const locked = fabLocked();
        const dock = (!locked && fabDock) ? fabDock : null;
        fabEl.classList.remove('dock-left', 'dock-right');
        if (dock === 'left') fabEl.classList.add('dock-left');
        else if (dock === 'right') fabEl.classList.add('dock-right');
        const panelOpen = !!(typeof fpanel !== 'undefined' && fpanel && fpanel.isOpen && fpanel.isOpen());
        if (dock && panelOpen) fabEl.classList.add('fab-in');
        else fabEl.classList.remove('fab-in');
    }

    function fabEnter() {
        if (!fabEl) return;
        if (fabHoverTimer) { clearTimeout(fabHoverTimer); fabHoverTimer = null; }
        fabEl.classList.add('fab-in');
    }

    function fabLeave() {
        if (!fabEl) return;
        if (fabHoverTimer) clearTimeout(fabHoverTimer);
        fabHoverTimer = setTimeout(() => {
            fabHoverTimer = null;
            if (fabEl && !(typeof fpanel !== 'undefined' && fpanel && fpanel.isOpen && fpanel.isOpen())) {
                fabEl.classList.remove('fab-in');
            }
        }, 1200);
    }

    function setFabLocked(next) {
        save(FAB_LOCK_KEY, !!next);
        updateFabLock();
        toast(next ? T('悬浮按钮位置已锁定') : T('悬浮按钮已解锁，可拖动'), 'ok', 1800);
    }

    function toggleFabLock() {
        setFabLocked(!fabLocked());
    }

    /* =====================================================================
     * 6.2 独立悬浮面板：下载动作 / 本地助手 / 设置
     *   —— 原来散在扩展菜单里的十几条命令、以及设置弹窗里的助手分区，各自独立成一块面板：
     *      标题栏可拖动、右上角 × 关闭，位置与开/关状态都记进 GM 存储；
     *      菜单里只留「【xx】面板：开启 / 面板：关闭」，其余动作都在面板里点。
     * ===================================================================== */

    const FP_POS = 'edgedlpc-fpanel-pos-main';
    const FP_ON = 'edgedlpc-fpanel-on-main';
    const FP_TAB = 'edgedlpc-fpanel-tab-main';
    const fpReg = {};
    const fpLive = {
        host: null,
        body: null,
        bar: null,
        cur: null,
    };

    function fpRow(labelText, hint, ctrl) {
        const row = document.createElement('div');
        row.className = 'edgedlpc-setting';
        const lbl = document.createElement('div');
        lbl.className = 'lbl';
        const b = document.createElement('b');
        b.textContent = labelText;
        lbl.appendChild(b);
        if (hint) {
            const i = document.createElement('i');
            i.textContent = hint;
            lbl.appendChild(i);
        }
        row.appendChild(lbl);
        row.appendChild(ctrl);
        return row;
    }

    function fpCheck(checked, onChange) {
        const c = document.createElement('input');
        c.type = 'checkbox';
        c.checked = !!checked;
        c.addEventListener('change', () => onChange(!!c.checked));
        return c;
    }

    function fpBtn(text, onClick, primary) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'edgedlpc-sbtn' + (primary ? ' primary' : '');
        b.textContent = text;
        b.addEventListener('click', () => { try { onClick(); } catch (e) { toast(String(e && e.message || e), 'error', 3000); } });
        return b;
    }

    function fpNote(text) {
        const d = document.createElement('div');
        d.className = 'edgedlpc-fp-note';
        d.textContent = text;
        return d;
    }

    /* 面板底部固定的快捷键清单：与 bindShortcuts / registerMenu / bindPanelScrollKeys 里的实现一一对应 */
    const FP_KEYS = [
        ['Ctrl + Alt + E', '打开 / 关闭工具面板'],
        ['Ctrl + Alt + D', '嗅探本页媒体并下载'],
        ['Ctrl + Alt + C', '复制本页最佳媒体直链'],
        ['Ctrl + Alt + V', '解析本页视频（yt-dlp / MDM）'],
        ['Esc', '关闭「选择下载方式」弹窗（取消本次下载）'],
        ['/ 或 数字区 ÷', '面板内容上移（约 0.6 屏）'],
        ['* 或 数字区 ×', '面板内容下移（约 0.6 屏）'],
    ];

    function appendShortcutList(body) {
        const box = document.createElement('div');
        box.className = 'edgedlpc-fp-keys';
        const h = document.createElement('div');
        h.className = 'edgedlpc-fp-keys-h';
        h.textContent = T('快捷键');
        box.appendChild(h);
        const dl = document.createElement('dl');
        FP_KEYS.forEach((pair) => {
            const dt = document.createElement('dt');
            dt.textContent = T(pair[0]);   // 仅「数字区」需要换词，其它键名原样返回
            const dd = document.createElement('dd');
            dd.textContent = T(pair[1]);
            dl.appendChild(dt);
            dl.appendChild(dd);
        });
        box.appendChild(dl);
        body.appendChild(box);
        return box;
    }

    const ORD_LEGACY = ['actions', 'helper', 'settings'];

    /* 一个总面板 + 分区（标签栏切换），不再是三块独立面板 */
    const fpanel = {
        ORD: ['actions', 'helper', 'settings'],
        register(id, opt) { fpReg[id] = opt; },
        list() {
            const rank = (id) => { const i = this.ORD.indexOf(id); return i < 0 ? 99 : i; };
            return Object.keys(fpReg).map((id) => Object.assign({ id }, fpReg[id]))
                .sort((a, b) => rank(a.id) - rank(b.id));
        },
        label(s) { return T(s.tab || s.title || s.id); },
        // 总面板只有一个开关键；老版本是每块一个面板，任意一块开着就迁移成总面板开着
        isOn() {
            const v = store(FP_ON, null);
            if (v === null || v === undefined) {
                const legacy = ORD_LEGACY.some((id) => store('edgedlpc-fpanel-on-' + id, false) === true);
                if (legacy) { this.setOn(true); return true; }
                return false;
            }
            return v === true;
        },
        setOn(on) { save(FP_ON, !!on); },
        pos() {
            const p = store(FP_POS, null);
            return (p && Number.isFinite(p.x) && Number.isFinite(p.y)) ? p : null;
        },
        place(x, y) {
            const host = fpLive.host;
            if (!host) return;
            const w = host.offsetWidth || 320;
            x = Math.max(4, Math.min(Math.max(4, innerWidth - w - 4), x));
            y = Math.max(4, Math.min(Math.max(4, innerHeight - 44), y));
            host.style.left = x + 'px';
            host.style.top = y + 'px';
            host.style.right = 'auto';
            host.style.bottom = 'auto';
        },
        drag(handle) {
            let st = null;
            const host = fpLive.host;
            const move = (ev) => {
                if (!st) return;
                ev.preventDefault();
                this.place(st.x + ev.clientX - st.px, st.y + ev.clientY - st.py);
            };
            const up = () => {
                if (!st) return;
                st = null;
                handle.classList.remove('dragging');
                document.removeEventListener('pointermove', move, true);
                document.removeEventListener('pointerup', up, true);
                save(FP_POS, { x: Math.round(parseFloat(host.style.left) || 0), y: Math.round(parseFloat(host.style.top) || 0) });
            };
            handle.addEventListener('pointerdown', (ev) => {
                if (ev.button) return;
                if (ev.target && ev.target.closest && ev.target.closest('.edgedlpc-fp-lang, .edgedlpc-fp-x')) return;
                st = { px: ev.clientX, py: ev.clientY, x: parseFloat(host.style.left) || 0, y: parseFloat(host.style.top) || 0 };
                handle.classList.add('dragging');
                document.addEventListener('pointermove', move, true);
                document.addEventListener('pointerup', up, true);
                ev.preventDefault();
            });
        },
        open(id) {
            if (!Object.keys(fpReg).length) return;
            if (window.top !== window.self) return;
            injectStyle();
            this.setOn(true);
            if (fpLive.host) { if (id) this.show(id); return; }
            const host = document.createElement('div');
            host.className = 'edgedlpc-fp';
            host.setAttribute('data-edpc-panel', 'main');
            const head = document.createElement('div');
            head.className = 'edgedlpc-fp-h';
            const title = document.createElement('span');
            title.textContent = 'EdgeDL';
            const close = document.createElement('button');
            close.className = 'edgedlpc-fp-x';
            close.type = 'button';
            close.textContent = '×';
            close.title = T('关闭面板（扩展菜单里可再打开）');
            head.appendChild(title);
            head.appendChild(langSwitchEl());   // 中 / EN / FR
            head.appendChild(close);
            const bar = document.createElement('div');
            bar.className = 'edgedlpc-fp-tabs';
            const body = document.createElement('div');
            body.className = 'edgedlpc-fp-b';
            host.appendChild(head);
            host.appendChild(bar);
            host.appendChild(body);
            document.documentElement.appendChild(host);
            fpLive.host = host;
            fpLive.bar = bar;
            fpLive.body = body;
            const p = this.pos();
            this.place(p ? p.x : innerWidth - 320 - 18, p ? p.y : 96);
            close.addEventListener('click', () => this.close());
            this.drag(head);
            let tab = id;
            if (!tab) { try { tab = store(FP_TAB, ''); } catch (_) { } }
            this.show(tab);
        },
        show(id) {
            if (!fpLive.host) return;
            const list = this.list();
            if (!list.length) return;
            const s = list.find((x) => x.id === id) || list.find((x) => x.id === fpLive.cur) || list[0];
            fpLive.cur = s.id;
            save(FP_TAB, s.id);
            const bar = fpLive.bar;
            bar.textContent = '';
            list.forEach((x) => {
                const t = document.createElement('span');
                t.className = 'edgedlpc-fp-tab' + (x.id === s.id ? ' on' : '');
                t.textContent = this.label(x);
                t.addEventListener('click', () => this.show(x.id));
                bar.appendChild(t);
            });
            const body = fpLive.body;
            body.textContent = '';
            body.scrollTop = 0;
            try {
                s.build(body, s.id);
            } catch (e) {
                body.textContent = T('面板渲染失败：') + (e && e.message);
            }
            appendShortcutList(body);
        },
        render() { this.show(fpLive.cur); },
        close() {
            this.setOn(false);
            const host = fpLive.host;
            if (!host) return;
            try { host.remove(); } catch (_) { }
            fpLive.host = null;
            fpLive.body = null;
            fpLive.bar = null;
        },
        toggle(id) { fpLive.host ? this.close() : this.open(id); },
        isOpen() { return !!fpLive.host; },
        restore() {
            if (this.isOn()) { try { this.open(); } catch (_) { } }
        },
    };

    /* ---------- 下载动作面板 ---------- */
    function buildActionsPanel(body) {
        const act = (label, fn) => {
            const b = fpBtn(label, fn);
            b.classList.add('edgedlpc-fp-act');
            body.appendChild(b);
        };
        act(T('嗅探本页媒体并下载（Ctrl+Alt+D）'), () => sniffAndDownload());
        act(T('解析本页视频（yt-dlp / MDM）'), () => detectVideo(''));
        act(T('解析本页视频 → 只下音频 MP3'), () => detectVideo('audio'));
        act(T('用本机播放器打开本页媒体'), () => {
            const m = collectMedia();
            const t = m.videos.find(u => /\.m3u8/i.test(u)) || m.videos[0];
            if (!t) { toast(T('本页没有可直接播放的媒体流'), 'error', 2200); return; }
            playMedia(t, extractMediaTitle(), '');
        });
        act(T('嗅探视频链接 → PotPlayer 播放'), () => sniffVideoToPotPlayer());
        act(T('复制本页最佳媒体直链（Ctrl+Alt+C）'), () => copyBestLink());
        body.appendChild(fpNote(T('下载方式、本站接管在「设置」分区；进度在「下载任务」面板。')));
    }

    /* ---------- 本地助手面板 ---------- */
    function buildHelperPanel(body) {
        const input = document.createElement('input');
        input.type = 'text';
        input.id = 'edpc-fp-helper';
        input.value = helperBase();
        input.spellcheck = false;
        body.appendChild(fpRow(T('助手地址'), T('仅允许本机地址'), input));

        const status = document.createElement('div');
        status.className = 'edgedlpc-settings-status';
        status.textContent = T('正在检查助手状态…');
        body.appendChild(status);

        const acts = document.createElement('div');
        acts.className = 'edgedlpc-settings-actions';
        acts.appendChild(fpBtn(T('检查状态 / 排错'), async () => { await menuSelfTest(); }));
        acts.appendChild(fpBtn(T('重新配对'), async () => {
            save(TOKEN_KEY, '');
            token = '';
            handshakeTried = true;
            const ok = await pairWithCode();
            if (!ok) toast(T('配对未完成：助手需在线并允许当前站点'), 'error', 4000);
        }));
        acts.appendChild(fpBtn(T('下载任务'), () => openPanel()));
        body.appendChild(acts);

        const saveBtn = fpBtn(T('保存助手地址'), () => {
            const hv = (input.value || '').trim().replace(/\/+$/, '');
            if (!hv) return;
            if (!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(hv)) {
                toast(T('助手地址只允许 http(s)://127.0.0.1 或 http(s)://localhost'), 'error', 4200);
                return;
            }
            if (hv === helperBase()) { toast(T('地址没变'), 'info', 1600); return; }
            save(HELPER_KEY, hv);
            drop(TOKEN_KEY);
            token = '';
            toast(T('已保存；助手地址变更需刷新页面生效'), 'ok', 3600);
        }, true);
        body.appendChild(saveBtn);

        // 打开即刷新助手状态；面板被关掉 / 重绘后不再写入
        probeHelper().then((p) => {
            if (!status.isConnected) return;
            if (p.state === 'down') { status.textContent = T('助手未响应（{0}）。{1}', helperBase(), helperStartHint()); return; }
            if (p.state === 'blocked') { status.textContent = T('助手在线，但脚本的本机访问被拦了：请在 Tampermonkey 里给本脚本放行 127.0.0.1（@connect）。'); return; }
            if (p.state === 'untrusted') { status.textContent = T('助手在线，但当前站点还没配对（配对码：%LOCALAPPDATA%\\EdgeDL-PC\\pairing-code.txt 第一行）。点「重新配对」。'); return; }
            const h = p.health || {};
            const b = h.backends || {};
            const marks = ['MDM' + (b.mdm ? '✓' : '✗'), 'IDM' + (b.idm ? '✓' : '✗'),
                'BitComet' + (b.bitcomet ? '✓' : '✗'), 'aria2' + (b.aria2 ? '✓' : '✗'),
                'yt-dlp' + (b.ytdlp ? '✓' : '✗'), T('播放器:') + ((b.player || []).join('/') || T('无'))];
            status.textContent = T('助手 v{0} 在线 · {1}', h.version || '?', marks.join('  '));
        }).catch(() => {
            if (status.isConnected) status.textContent = T('助手未响应（{0}）。{1}', helperBase(), helperStartHint());
        });
    }

    /* ---------- 设置面板 ---------- */
    function buildSettingsPanel(body) {
        const def = store(DEFAULT_BACKEND_KEY, '');
        const sel = document.createElement('select');
        sel.id = 'edpc-set-backend';
        const opt0 = document.createElement('option');
        opt0.value = '';
        opt0.textContent = T('每次询问');
        sel.appendChild(opt0);
        BACKENDS.forEach((b) => {
            const o = document.createElement('option');
            o.value = b.key;
            o.textContent = T('{0}（{1}）', T(b.short), T(b.name));
            if (def === b.key) o.selected = true;
            sel.appendChild(o);
        });
        body.appendChild(fpRow(T('默认下载方式'), T('不改时每次询问'), sel));

        const site = fpCheck(siteInterceptOn(), () => { });
        body.appendChild(fpRow(T('本站点击接管'), T('关闭后只做主动嗅探'), site));

        const float = fpCheck(floatEnabled(), () => { });
        body.appendChild(fpRow(T('图片/视频悬浮下载按钮'), T('悬停大图或视频时显示'), float));

        const auto = fpCheck(!!store(AUTO_PANEL_KEY, true), () => { });
        body.appendChild(fpRow(T('下载后自动打开任务面板'), T('提交任务后展示进度'), auto));

        const acts = document.createElement('div');
        acts.className = 'edgedlpc-settings-actions';
        acts.appendChild(fpBtn(T('保存设置'), () => {
            const want = sel.value;
            if (want) save(DEFAULT_BACKEND_KEY, want); else drop(DEFAULT_BACKEND_KEY);

            const wantSite = site.checked;
            if (wantSite !== siteInterceptOn()) {
                siteModes()[controlledHost()] = wantSite ? 'on' : 'off';
                save(SITE_MODE_KEY, siteModes());
            }

            const wantFloat = float.checked;
            save(FLOAT_KEY, wantFloat);
            if (!wantFloat) hideFloat();
            save(AUTO_PANEL_KEY, auto.checked);
            toast(T('设置已保存'), 'ok', 1800);
            fpanel.render('settings');
        }, true));
        body.appendChild(acts);
        body.appendChild(fpBtn(T('下载任务面板（开 / 关）'), () => (panelEl ? closePanel() : openPanel())));
        body.appendChild(fpBtn(T('锁定 / 解锁设置悬浮按钮位置'), () => toggleFabLock()));
        body.appendChild(fpNote(T('拖动标题栏移动面板，× 关闭；助手地址在「助手」分区。快捷键 Ctrl+Alt+E 开关本面板（也可点右上角 ×）。')));
    }

    function registerPanels() {
        fpanel.register('actions', { title: '下载动作', tab: '下载', build: buildActionsPanel });
        fpanel.register('helper', { title: '本地助手', tab: '助手', build: buildHelperPanel });
        fpanel.register('settings', { title: 'EdgeDL 设置', tab: '设置', build: buildSettingsPanel });
    }

    function attachFab() {
        if (window.top !== window.self || fabEl) return;
        injectStyle();
        const el = document.createElement('div');
        el.id = 'edgedlpc-fab';
        el.className = 'edgedlpc-fab';
        el.setAttribute('role', 'button');
        el.setAttribute('aria-label', T('打开 EdgeDL 下载接管 控制面板'));
        if (!__ttHTML(el, FAB_MAIN_ICON + '<span class="edgedlpc-fab-lock"></span>')) {
            el.textContent = '';
            const lock = document.createElement('span');
            lock.className = 'edgedlpc-fab-lock';
            el.appendChild(lock);
            console.warn('[EdgeDL] FAB HTML 注入失败，已降级为纯 DOM 节点');
        }
        (document.body || document.documentElement).appendChild(el);
        fabEl = el;
        applyFabPos();
        updateFabLock();

        const badge = el.querySelector('.edgedlpc-fab-lock');
        if (badge) {
            badge.addEventListener('pointerdown', (e) => e.stopPropagation());
            badge.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFabLock();
            });
        }

        el.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFabLock();
        });

        el.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 || e.target.closest('.edgedlpc-fab-lock') || fabLocked()) return;
            const r = el.getBoundingClientRect();
            fabDrag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: r.left, y: r.top, moved: false };
            fabEnter();
            el.classList.add('dragging');
            try { el.setPointerCapture(e.pointerId); } catch (_) { }
            e.preventDefault();
        });

        el.addEventListener('pointermove', (e) => {
            if (!fabDrag || e.pointerId !== fabDrag.id) return;
            const dx = e.clientX - fabDrag.sx;
            const dy = e.clientY - fabDrag.sy;
            if (Math.abs(dx) + Math.abs(dy) > 3) fabDrag.moved = true;
            if (!fabDrag.moved) return;
            const size = 56, margin = 6;
            const x = Math.max(margin, Math.min(innerWidth - size - margin, fabDrag.x + dx));
            const y = Math.max(margin, Math.min(innerHeight - size - margin, fabDrag.y + dy));
            el.style.left = x + 'px';
            el.style.top = y + 'px';
            el.style.right = 'auto';
            el.style.bottom = 'auto';
        });

        const endDrag = (e) => {
            if (!fabDrag || (e && e.pointerId !== fabDrag.id)) return;
            const moved = fabDrag.moved;
            fabDrag = null;
            el.classList.remove('dragging');
            try { el.releasePointerCapture(e.pointerId); } catch (_) { }
            if (moved) {
                const size = 56, margin = 6;
                const r = el.getBoundingClientRect();
                let x = Math.round(r.left), y = Math.round(r.top);
                const dock = computeDock(x);
                if (dock === 'left') x = margin;
                else if (dock === 'right') x = innerWidth - size - margin;
                el.style.left = x + 'px';
                el.style.top = y + 'px';
                save(FAB_POS_KEY, { x, y });
                fabDock = dock;
                save(FAB_DOCK_KEY, dock);
                applyDockVisual();
                el.dataset.dragged = '1';
                setTimeout(() => { try { delete el.dataset.dragged; } catch (_) { } }, 350);
            }
        };
        el.addEventListener('pointerup', endDrag);
        el.addEventListener('pointercancel', endDrag);

        el.addEventListener('click', (e) => {
            if (e.target.closest('.edgedlpc-fab-lock')) return;
            if (el.dataset.dragged === '1') return;
            fpanel.toggle('settings');
            applyDockVisual();
        });

        el.addEventListener('pointerenter', fabEnter);
        el.addEventListener('mouseenter', fabEnter);
        el.addEventListener('pointerleave', fabLeave);
        el.addEventListener('mouseleave', fabLeave);

        window.addEventListener('resize', () => { if (fabEl) applyFabPos(); }, true);
    }

    /* =====================================================================
     * 7. 动作：下载 / 视频解析 / 播放 / 复制
     * ===================================================================== */

    let suppressUntil = 0;

    async function sendDownload(url, filename, forcePick, preferred) {
        const backend = preferred || (forcePick ? null : store(DEFAULT_BACKEND_KEY, ''));
        const use = backend || await pickBackend(url, false);
        if (!use) { toast(T('已取消，未交给任何下载器'), 'info', 1400); return; }
        if (use === 'browser') {
            toast(T('已交还浏览器原生下载'));
            suppressUntil = Date.now() + 2500;
            setTimeout(() => { try { location.href = url; } catch (_) { } }, 0);
            return;
        }
        if (use === 'copy') {
            copyText(url, T('直链'));
            return;
        }
        try {
            const r = await api('/download', {
                url, filename: filename || '', referer: location.href, pageUrl: location.href, backend: use,
            });
            toast(r.message || T('已交给 {0}', use), 'ok', 1500);
            if (store(AUTO_PANEL_KEY, true)) openPanel();
        } catch (e) {
            failNotice(e);
        }
    }

    function failNotice(e) {
        const msg = String(e && e.message || e || '');
        if (/助手未启动|HELPER_DOWN|HELPER_TIMEOUT|NO_GM_XHR|Failed to fetch/i.test(msg)) {
            const now = Date.now();
            if (now - helperDownNoticeAt < 8000) return;
            helperDownNoticeAt = now;
            toast(T('本地助手没在运行。开始菜单里双击「启动本地助手.bat」，或按脚本菜单里的说明启动。'), 'error', 6000);
        } else {
            toast(T('失败：{0}', T(msg).slice(0, 140)), 'error', 4000);
        }
    }

    async function detectVideo(quality) {
        if (isSensitivePage()) {
            toast(T('当前是登录/支付等敏感页面，已禁止媒体嗅探'), 'error', 3000);
            return;
        }
        const page = location.href;
        try {
            const r = await api('/video', { url: page, title: extractMediaTitle() || document.title, quality: quality || '', dir: '' });
            toast(r.message || T('已开始解析'), 'ok', 2000);
            if (store(AUTO_PANEL_KEY, true)) openPanel();
        } catch (e) { failNotice(e); }
    }

    async function playMedia(url, title, player) {
        if (!url) { toast(T('没有可用的媒体地址'), 'error'); return; }
        try {
            const r = await api('/play', { url, title: title || extractMediaTitle(), referer: location.href, pageUrl: location.href, player: player || '' });
            toast(r.message || T('已打开播放器'), 'ok', 1800);
        } catch (e) { failNotice(e); }
    }

    async function sniffVideoToPotPlayer() {
        if (isSensitivePage()) {
            toast(T('当前是登录/支付等敏感页面，已禁止媒体嗅探'), 'error', 3200);
            return;
        }
        const m = collectMedia();
        // HLS 优先；其次 MP4/WebM 等可直接播放的直链；最后才是其他候选
        const target = m.videos.find(u => /\.m3u8(?:[?#]|$)/i.test(u))
            || m.videos.find(u => /\.(?:mp4|webm|mov|m4v)(?:[?#]|$)/i.test(u))
            || m.videos[0] || '';
        if (!target) {
            toast(T('本页没有嗅探到视频直链'), 'error', 2600);
            return;
        }
        toast(T('已嗅探到视频，正在推送到 PotPlayer'), 'info', 1600);
        await playMedia(target, extractMediaTitle(), 'potplayer');
    }

    function copyText(text, label) {
        const ok = setClipboard(text);
        toast(ok ? T('已复制{0}：{1}', label || '', (text.length > 46 ? text.slice(0, 44) + '…' : text)) : T('复制失败'), ok ? 'ok' : 'error', 2400);
        return ok;
    }

    function setClipboard(text) {
        try { if (typeof GM_setClipboard === 'function') { GM_setClipboard(text, 'text'); return true; } } catch (_) { }
        try { if (navigator.clipboard) { navigator.clipboard.writeText(text); return true; } } catch (_) { }
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.cssText = 'position:fixed;left:-9999px;opacity:0';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            ta.remove();
            return !!ok;
        } catch (_) { return false; }
    }

    /* =====================================================================
     * 8. 点击接管 / 导航守卫
     *    1.1 的边界：
     *    - 只处理真实用户点击（e.isTrusted），程序化点击一律放行；
     *    - 不再改写 window.open / a.click / iframe.src / setAttribute；
     *    - 只在"本站接管"开启、且确实命中文件下载链接时阻断，不做三连 stop；
     *    - 媒体站点默认不接管（菜单可逐站开启）。
     * ===================================================================== */

    let lastGesture = 0;
    let lastPassNoticeAt = 0;

    function requestDownload(url, filename) {
        if (!url) return;
        if (Date.now() < suppressUntil) return;
        const magnet = isMagnetUrl(url);
        void sendDownload(url, filename || (magnet ? magnetFilename(url) : sanitizeFilename('', url)), false, magnet ? 'bitcomet' : '');
    }

    function extractUrlFromOnclick(onclick) {
        if (!onclick) return null;
        const m = String(onclick).match(/(https?:\/\/[^"'()\s]+)/i);
        return m ? m[1] : null;
    }

    function linkTargetUrl(link) {
        let url = link.getAttribute('href') || link.getAttribute('data-ng-href')
            || link.getAttribute('data-href') || link.getAttribute('data-url') || '';
        if (isMagnetUrl(url)) return String(url).trim();
        if (!url) {
            const gk = link.getAttribute('data-gokey');
            if (gk) {
                const m = String(gk).match(/download_url=([^&]+)/);
                if (m) { try { url = decodeURIComponent(m[1]); } catch (_) { } }
            }
        }
        if (isInvalidNav(url)) {
            let oc = link.getAttribute('onclick') || '';
            if (!oc) {
                const anc = link.closest('[onclick]');
                oc = (anc && anc.getAttribute('onclick')) || '';
            }
            if (oc) url = extractUrlFromOnclick(oc) || '';
        }
        if (!url && link.href) url = link.href;
        return normalizeUrl(url);
    }

    function handleClick(e) {
        if (!e.isTrusted) return;             // 合成/程序化点击属于页面自己的逻辑
        lastGesture = Date.now();
        if (e.defaultPrevented) return;
        const t = e.target;
        if (!t || !t.closest) return;
        if (t.closest('.edgedlpc-float, #edgedlpc-panel, #edgedlpc-fab, .edgedlpc-mask, .edgedlpc-toast')) return;

        const link = t.closest('a, [onclick], [data-ng-href], [data-href], [data-url], [data-gokey]');
        if (!link) return;
        const url = linkTargetUrl(link);
        const magnet = isMagnetUrl(url);
        const dlName = link.getAttribute('download') || '';
        if (!url || (!isDownloadLink(url) && !magnet && !dlName)) return;

        // 媒体站上点开视频/音频文件是"播放"诉求，不是下载
        if (isMediaFileUrl(url) && MEDIA_HOST_RE.test(controlledHost())) {
            if (Date.now() - lastPassNoticeAt > 20000) {
                lastPassNoticeAt = Date.now();
                log('媒体链接放行（本站在只嗅探模式）：' + url.slice(0, 120));
            }
            return;
        }
        if (!siteInterceptOn()) return;
        if (Date.now() < suppressUntil) return;

        e.preventDefault();
        e.stopPropagation();
        requestDownload(url, magnet ? magnetFilename(url) : sanitizeFilename(dlName, url));
    }

    // 仅守卫"用户刚点过、且是同页跳转到文件"的场景；不碰 open / a.click / iframe
    function attachNavigationGuard() {
        const w = (typeof unsafeWindow !== 'undefined' && unsafeWindow) || window;
        const guarded = (target) => {
            if (Date.now() < suppressUntil) return false;
            if (Date.now() - lastGesture > 2000) return false;      // 没有紧邻的用户手势，不动
            if (window.top !== window.self) return false;           // 只在顶层生效
            if (isMagnetUrl(target)) {
                if (!siteInterceptOn()) return false;
                requestDownload(String(target).trim());
                return true;
            }
            const url = normalizeUrl(target);
            if (!url) return false;
            if (!siteInterceptOn()) return false;
            if (isMediaFileUrl(url) && MEDIA_HOST_RE.test(controlledHost())) return false;
            if (!isDownloadLink(url)) return false;
            requestDownload(url);
            return true;
        };
        // Chromium 的 Location 成员是 [LegacyUnforgeable]，prototype 改写无效；
        // 用 Navigation API 接管 location.href / assign / replace 的跨文档跳转。
        try {
            const nav = w && w.navigation;
            if (nav && typeof nav.addEventListener === 'function') {
                nav.addEventListener('navigate', (event) => {
                    if (!event.cancelable || event.destination?.sameDocument) return;
                    if (Date.now() < suppressUntil) return;
                    const target = event.destination?.url || '';
                    if (!target) return;
                    if (guarded(target)) event.preventDefault();
                });
            }
        } catch (_) { }
        if (!w || !w.Location || !w.Location.prototype) return;
        ['assign', 'replace'].forEach(m => {
            try {
                const o = w.Location.prototype[m];
                if (typeof o !== 'function') return;
                w.Location.prototype[m] = function (u) {
                    if (guarded(u)) return;
                    return o.call(this, u);
                };
            } catch (_) { }
        });
        try {
            const d = Object.getOwnPropertyDescriptor(w.Location.prototype, 'href');
            if (d && d.set) {
                const o = d.set;
                Object.defineProperty(w.Location.prototype, 'href', {
                    ...d, set: function (v) { if (guarded(v)) return; o.call(this, v); }
                });
            }
        } catch (_) { }
    }

    /* =====================================================================
     * 9. 媒体嗅探 + CDN 原图升级
     * ===================================================================== */

    const VIDEO_EXT_RE = /\.(?:m3u8|mp4|flv|m4v|webm|mov|mkv|avi|m4s|ts)(?:[?#]|$)/i;
    const IMAGE_EXT_RE = /\.(?:jpe?g|png|gif|webp|bmp|tiff?|heic|avif)(?:[?#]|$)/i;
    const VIDEO_URL_RE = /(?:https?:)?\/\/[^\s"'<>()\\]+?\.(?:m3u8|mp4|flv|m4v|webm|mov|mkv|avi)(?:\?[^\s"'<>()]*)?/gi;
    const IMAGE_URL_RE = /(?:https?:)?\/\/[^\s"'<>()\\]+?\.(?:jpe?g|png|gif|webp|bmp|tiff?|heic|avif)(?:\?[^\s"'<>()]*)?/gi;

    const isVideoUrl = u => VIDEO_EXT_RE.test(u);
    const isImageUrl = u => IMAGE_EXT_RE.test(u) || /[?&](?:format|fm)=(jpe?g|png|webp|gif)/i.test(u);

    function normalizeMediaUrl(raw) {
        if (!raw || typeof raw !== 'string') return '';
        let u = raw.replace(/\\\//g, '/');
        if (u.startsWith('//')) u = 'https:' + u;
        const n = normalizeUrl(u);
        return n && (isVideoUrl(n) || isImageUrl(n)) ? n : '';
    }

    function upgradeImageUrl(url) {
        if (!url) return url;
        try {
            const u = new URL(url);
            const host = u.hostname.toLowerCase();
            if (/twimg\.com/.test(host)) {
                u.searchParams.set('name', 'orig');
                u.searchParams.delete('size');
                return u.href;
            }
            if (/cdninstagram|fbcdn|instagram|facebook/.test(host)) {
                ['stp', 'se', 'oh', 'oe', '_nc_cat'].forEach(k => u.searchParams.delete(k));
                u.pathname = u.pathname.replace(/\/(s|p)\d+x\d+\//g, '/').replace(/\/c\d+\.\d+\.\d+\.\d+\//g, '/').replace(/\/e\d+\//g, '/');
                return u.href;
            }
            if (/tiktokcdn|byteicdn|musical\.ly/.test(host)) {
                u.pathname = u.pathname.replace(/~\w+\.(jpe?g|png|webp)$/i, '.$1');
                return u.href;
            }
            if (/googleusercontent|ggpht/.test(host)) {
                u.pathname = u.pathname.replace(/=(?:s\d+|w\d+)(?:-[a-z]+)?$/i, '=s0');
                return u.href;
            }
            if (/sinaimg/.test(host)) {
                u.pathname = u.pathname.replace(/\/(thumbnail|middle|small|bmiddle)\//, '/large/');
                return u.href;
            }
            ['w', 'h', 'width', 'height', 'resize', 'thumb', 'thumbnail'].forEach(k => {
                if (u.searchParams.has(k) && parseInt(u.searchParams.get(k) || '0', 10) < 4096) u.searchParams.delete(k);
            });
            return u.href;
        } catch (_) { return url; }
    }

    function extractBingImageUrl() {
        if (!/bing\.com\/images/i.test(location.href)) return null;
        try {
            const m = new URL(location.href).searchParams.get('mediaurl');
            if (!m) return null;
            let dec = decodeURIComponent(m);
            try {
                const riu = new URL(dec).searchParams.get('riu');
                if (riu) return decodeURIComponent(riu);
            } catch (_) { }
            return /^https?:\/\//i.test(dec) ? dec : null;
        } catch (_) { return null; }
    }

    function collectMedia() {
        if (isSensitivePage()) return { videos: [], images: [] };
        const vids = new Set();
        const imgs = new Map();

        const addImg = (raw, score) => {
            let n = normalizeMediaUrl(raw) || normalizeUrl(String(raw || ''));
            if (!n || !/^https?:/i.test(n) || n.length < 20) return;
            if (/favicon|emoji|sprite|logo|icon|avatar|\/\d{1,3}x\d{1,3}\//i.test(n) && score < 5) return;
            n = upgradeImageUrl(n);
            imgs.set(n, Math.max(imgs.get(n) || 0, score));
        };
        const addVid = raw => { const n = normalizeMediaUrl(raw); if (n && isVideoUrl(n)) vids.add(n); };

        try {
            document.querySelectorAll('video, video source, audio, audio source').forEach(el => {
                addVid(el.currentSrc || el.getAttribute('src'));
            });
            document.querySelectorAll('source').forEach(s => {
                const t = s.getAttribute('srcset') || s.getAttribute('src');
                if (t) t.split(',').forEach(p => addVid(p.trim().split(/\s+/)[0]));
            });
            document.querySelectorAll('meta[property="og:video"], meta[property="og:video:url"], meta[property="og:video:secure_url"], meta[name="twitter:player:stream"]').forEach(m => addVid(m.getAttribute('content')));

            const bing = extractBingImageUrl();
            if (bing) addImg(bing, 100);
            document.querySelectorAll('meta[property="og:image"], meta[property="og:image:url"], meta[name="twitter:image"]').forEach(m => addImg(m.getAttribute('content'), 80));

            document.querySelectorAll('img').forEach(img => {
                const area = (img.naturalWidth || img.width || 0) * (img.naturalHeight || img.height || 0);
                const score = area > 640000 ? 60 : area > 160000 ? 30 : area > 40000 ? 10 : 1;
                addImg(img.currentSrc || img.src, score);
                ['data-src', 'data-original', 'data-full', 'data-lazy-src', 'data-large', 'data-hires'].forEach(a => {
                    const v = img.getAttribute(a);
                    if (v) addImg(v, score + 20);
                });
                const ss = img.getAttribute('srcset') || img.getAttribute('data-srcset');
                if (ss) ss.split(',').forEach(p => {
                    const [u, d] = p.trim().split(/\s+/);
                    addImg(u, score + (parseFloat(d) || 1) * 5);
                });
            });
            document.querySelectorAll('picture source').forEach(s => addImg(s.getAttribute('srcset'), 40));
            try {
                const entries = performance.getEntriesByType('resource').slice(-400);
                entries.forEach(e => {
                    if (isImageUrl(e.name) && (e.transferSize || 0) > 40000) addImg(e.name, 25);
                    else if (isVideoUrl(e.name)) addVid(e.name);
                });
            } catch (_) { }
            // 只扫内联脚本，且先做关键词快筛，避免在巨型页面里跑大正则
            let scanned = 0;
            document.querySelectorAll('script:not([src])').forEach(s => {
                if (scanned++ > 400) return;
                const txt = s.textContent || '';
                if (txt.length < 20 || txt.length > 600000) return;
                if (txt.indexOf('m3u8') < 0 && txt.indexOf('.mp4') < 0 && txt.indexOf('.jpg') < 0 &&
                    txt.indexOf('.png') < 0 && txt.indexOf('.webp') < 0 && txt.indexOf('.m4v') < 0) return;
                (txt.match(IMAGE_URL_RE) || []).forEach(m => addImg(m, 15));
                (txt.match(VIDEO_URL_RE) || []).forEach(addVid);
            });
        } catch (e) { log('嗅探失败: ' + e); }

        return {
            videos: [...vids],
            images: [...imgs.entries()].sort((a, b) => b[1] - a[1]).map(x => x[0]),
        };
    }

    /* =====================================================================
     * 10. 媒体悬浮下载按钮
     *     1.1 起：不再包装/移动页面图片，只在自己的 fixed 悬浮层里放一个按钮，
     *     鼠标经过时出现、离开即移除，页面 DOM 零改动。
     * ===================================================================== */

    const SEARCH_HOST_RE = /(^|\.)(bing\.com|google\.[a-z.]+|baidu\.com|sogou\.com|so\.com|yahoo\.com|duckduckgo\.com|yandex\.[a-z.]+|search\.brave\.com|ecosia\.org)$/i;
    const PLAYER_HOST_RE = MEDIA_HOST_RE;
    const CFG = { minW: 110, minH: 110, size: 26 };

    let floatBtn = null;
    let floatTarget = null;
    let floatRaf = 0;

    function floatEnabled() {
        try { return !!store(FLOAT_KEY, true); } catch (_) { return false; }
    }

    function isLikelyIconOrUI(img) {
        if (!img || img.tagName !== 'IMG') return true;
        const src = (img.currentSrc || img.src || img.getAttribute('data-src') || '').toLowerCase();
        const cls = (typeof img.className === 'string' ? img.className : '').toLowerCase();
        const id = (img.id || '').toLowerCase();
        const alt = (img.alt || '').toLowerCase();
        if (/favicon|apple-touch-icon|site-icon|sprite|emoji|avatar|logo|icon[-_]|[-_](16|24|32|48|64)x\1|\/\d{1,3}x\d{1,3}[\/._]/i.test(src)) return true;
        if (/icon|logo|favicon|sprite|emoji|avatar|badge|button|nav|menu|toolbar|ui[_-]/i.test(cls + ' ' + id + ' ' + alt)) return true;
        const nw = img.naturalWidth || 0, nh = img.naturalHeight || 0;
        if (nw > 0 && nh > 0 && (nw < 72 || nh < 72)) return true;
        if ((img.clientWidth || 0) > 0 && (img.clientHeight || 0) > 0 &&
            (img.clientWidth < CFG.minW || img.clientHeight < CFG.minH)) return true;
        try {
            if (img.closest('button, nav, header, footer, [role="toolbar"], [role="menubar"], [role="navigation"], [role="banner"], cite')) return true;
            const p = img.parentElement;
            if (p && p.clientWidth > 0 && p.clientHeight > 0 && p.clientWidth < 90 && p.clientHeight < 90) return true;
        } catch (_) { }
        return false;
    }

    function bestImageUrl(img) {
        const ss = img.getAttribute('srcset') || img.getAttribute('data-srcset');
        if (ss) {
            let best = '', max = 0;
            ss.split(',').forEach(part => {
                const [u, d] = part.trim().split(/\s+/);
                const w = d && d.endsWith('w') ? parseInt(d) : 0;
                if (w > max || !best) { max = w; best = u; }
            });
            if (best) return best;
        }
        for (const c of [img.currentSrc, img.src, img.getAttribute('data-src'), img.getAttribute('data-original'), img.getAttribute('data-large')]) {
            if (c && !c.startsWith('data:') && c.length > 10) return c;
        }
        return img.src || '';
    }

    function bestVideoUrl(v) {
        for (const s of v.querySelectorAll('source')) {
            const src = s.src || s.getAttribute('data-src');
            if (src && !/^(blob|mediasource):/i.test(src)) return src;
        }
        const c = v.currentSrc || v.src || v.getAttribute('data-src');
        return (c && !/^(blob|data|mediasource):/i.test(c)) ? c : '';
    }

    function elementTitle(el) {
        const list = [el.getAttribute && el.getAttribute('title'), el.getAttribute && el.getAttribute('alt'),
        el.getAttribute && el.getAttribute('aria-label')];
        try {
            const fig = el.closest('figure');
            if (fig && fig.querySelector('figcaption')) list.push(fig.querySelector('figcaption').textContent);
        } catch (_) { }
        for (const c of list) if (c && String(c).trim().length > 1) return String(c).trim();
        return extractMediaTitle() || document.title || '';
    }

    function hideFloat() {
        floatTarget = null;
        if (floatBtn) { floatBtn.remove(); floatBtn = null; }
    }

    function placeFloat() {
        if (!floatBtn || !floatTarget) return;
        const r = floatTarget.getBoundingClientRect();
        if (r.width < 40 || r.height < 40 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) {
            floatBtn.style.display = 'none';
            return;
        }
        floatBtn.style.display = 'flex';
        const left = Math.min(Math.max(4, r.right - CFG.size - 6), innerWidth - CFG.size - 4);
        const top = Math.min(Math.max(4, r.top + 6), innerHeight - CFG.size - 4);
        floatBtn.style.left = left + 'px';
        floatBtn.style.top = top + 'px';
    }

    function scheduleFloatPlace() {
        if (floatRaf) return;
        floatRaf = requestAnimationFrame(() => { floatRaf = 0; placeFloat(); });
    }

    function floatCandidate(el) {
        if (!el || el.nodeType !== 1) return false;
        if (!floatEnabled() || isSensitivePage()) return false;
        const host = String(location.hostname || '').toLowerCase();
        if (SEARCH_HOST_RE.test(host.replace(/^www\./, ''))) return false;
        if (el.tagName === 'IMG') {
            if (isLikelyIconOrUI(el)) return false;
            const nw = el.naturalWidth || el.clientWidth || 0;
            const nh = el.naturalHeight || el.clientHeight || 0;
            if (nw < CFG.minW || nh < CFG.minH) return false;
            if (!el.complete && !el.naturalWidth) return false;
            return true;
        }
        if (el.tagName === 'VIDEO') {
            if (PLAYER_HOST_RE.test(host)) return false;   // 播放器站点不叠加按钮，避免与控件打架
            return !!bestVideoUrl(el);
        }
        return false;
    }

    function buildFloatButton(target, isVideo) {
        const btn = document.createElement('div');
        btn.className = 'edgedlpc-float';
        btn.title = isVideo ? T('下载视频（EdgeDL 下载接管）') : T('下载图片（EdgeDL 下载接管）');
        btn.style.background = isVideo ? 'rgba(220,38,38,.88)' : 'rgba(0,0,0,.68)';
        btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';

        btn.addEventListener('mouseenter', () => { btn.style.opacity = '1'; });
        btn.addEventListener('mouseleave', hideFloat);

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const url = isVideo ? bestVideoUrl(target) : upgradeImageUrl(bestImageUrl(target));
            hideFloat();
            if (!url) { toast(T('没找到可直接下载的地址，试试菜单「解析本页视频」'), 'error', 2600); return; }
            const title = elementTitle(target);
            requestDownload(url, sanitizeFilename(title, url, isVideo ? 'mp4' : 'jpg'));
        });

        btn.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const url = isVideo ? bestVideoUrl(target) : upgradeImageUrl(bestImageUrl(target));
            if (!url) return;
            const isV = !!isVideo;
            const menu = document.createElement('div');
            menu.style.cssText = 'position:fixed;z-index:2147483647;background:#1c1c1e;color:#fff;border-radius:10px;padding:5px;font:13px system-ui,"Microsoft YaHei",sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.45);left:' + Math.min(e.clientX, innerWidth - 190) + 'px;top:' + Math.min(e.clientY, innerHeight - 130) + 'px;';
            menu.innerHTML = '<div data-a="dl" style="padding:7px 12px;border-radius:7px;cursor:pointer">' + escHTML(T('下载')) + '</div>' +
                (isV ? '<div data-a="play" style="padding:7px 12px;border-radius:7px;cursor:pointer">' + escHTML(T('用播放器打开')) + '</div>' : '') +
                '<div data-a="copy" style="padding:7px 12px;border-radius:7px;cursor:pointer">' + escHTML(T('复制直链')) + '</div>';
            document.body.appendChild(menu);
            const off = () => { menu.remove(); document.removeEventListener('click', off, true); };
            setTimeout(() => document.addEventListener('click', off, true), 0);
            menu.addEventListener('click', (ev) => {
                const a = ev.target.dataset && ev.target.dataset.a;
                if (!a) return;
                if (a === 'dl') requestDownload(url, sanitizeFilename(elementTitle(target), url, isV ? 'mp4' : 'jpg'));
                else if (a === 'play') playMedia(url, elementTitle(target), '');
                else copyText(url, isV ? T('视频直链') : T('图片直链'));
                hideFloat();
                off();
            });
        });
        return btn;
    }

    function showFloat(target) {
        if (floatTarget === target && floatBtn) return;
        if (document.fullscreenElement) return;              // 全屏观看时不出现按钮
        hideFloat();
        if (!floatCandidate(target)) return;
        floatTarget = target;
        floatBtn = buildFloatButton(target, target.tagName === 'VIDEO');
        (document.body || document.documentElement).appendChild(floatBtn);
        placeFloat();
    }

    function attachFloatLayer() {
        const onOver = (e) => {
            const t = e.target;
            if (!t || t.nodeType !== 1) return;
            if (t === floatBtn) return;
            if (t.tagName === 'IMG' || t.tagName === 'VIDEO') showFloat(t);
        };
        const onOut = (e) => {
            if (!floatTarget || e.target !== floatTarget) return;
            const to = e.relatedTarget;
            if (to && (to === floatBtn || (to.nodeType === 1 && floatBtn && floatBtn.contains(to)))) return;
            if (to && floatTarget.contains && floatTarget.contains(to)) return;
            hideFloat();
        };
        document.addEventListener('mouseover', onOver, true);
        document.addEventListener('mouseout', onOut, true);
        document.addEventListener('scroll', () => { if (floatBtn) scheduleFloatPlace(); }, true);
        window.addEventListener('resize', () => { if (floatBtn) scheduleFloatPlace(); }, true);
        document.addEventListener('visibilitychange', () => { if (document.hidden) hideFloat(); });
    }

    /* =====================================================================
     * 11. 菜单命令 / 快捷键 / 启动
     * ===================================================================== */

    async function menuSelfTest() {
        let h = await helperStatus();
        if (!h) {
            if (await pageHealth()) {
                toast(T('助手在线，但脚本的本机访问被拦了：到 Tampermonkey 管理面板给本脚本放行 127.0.0.1（@connect）后重试'), 'error', 7000);
                return;
            }
            toast(T('本地助手没有响应（{0}）。{1}', helperBase(), helperStartHint()), 'error', 6000);
            return;
        }
        if (h.restricted) {
            const ok = await handshake(true, true);
            h = await helperStatus();
            if (!ok || !h || h.restricted) {
                toast(T('助手在线但拒绝本页来源，请用「与本地助手配对 / 重连」输入配对码（或把 {0} 加进助手配置 allow_origins）',
                    location.origin || T('本站来源')), 'error', 7000);
                return;
            }
        }
        const b = h.backends || {};
        const line = ['MDM' + (b.mdm ? '✓' : '✗'), 'IDM' + (b.idm ? '✓' : '✗'), 'BitComet' + (b.bitcomet ? '✓' : '✗'),
        'aria2' + (b.aria2 ? '✓' : '✗'), 'yt-dlp' + (b.ytdlp ? '✓' : '✗'), 'ffmpeg' + (b.ffmpeg ? '✓' : '✗'),
            T('播放器:') + ((b.player || []).join('/') || T('无'))].join('  ');
        if (!token) await handshake(true);
        const hasToken = !!token;
        toast(T('助手 v{0} 在线 · 令牌{1} · {2}', h.version || '?',
            hasToken ? T('已持有') : T('未持有（点「重新配对」）'), line),
            hasToken ? 'ok' : 'error', 7000);
    }

    async function sniffAndDownload() {
        if (isSensitivePage()) {
            toast(T('当前是登录/支付等敏感页面，已禁止媒体嗅探'), 'error', 3200);
            return;
        }
        const m = collectMedia();
        const total = m.videos.length + m.images.length;
        if (!total) { toast(T('未嗅探到可下载的媒体'), 'info', 1800); return; }
        const target = m.videos.find(u => /\.m3u8/i.test(u)) || m.videos[0] || m.images[0];
        const isImg = !isVideoUrl(target);
        toast(T('嗅到 {0} 个视频源 / {1} 张图片，接管{2}', m.videos.length, m.images.length, T(isImg ? '图片' : '视频')), 'ok', 1800);
        requestDownload(target, sanitizeFilename(extractMediaTitle(), target, isImg ? 'jpg' : 'mp4'));
    }

    function copyBestLink() {
        const m = collectMedia();
        const t = m.videos.find(u => /\.m3u8/i.test(u)) || m.videos[0] || m.images[0];
        copyText(t || location.href, t ? T('媒体直链') : T('页面地址'));
    }

    function registerMenu() {
        if (typeof GM_registerMenuCommand !== 'function') return;

        // 菜单只留总面板开关 + 两个真正需要常驻的入口，动作类都搬进总面板的分区里
        GM_registerMenuCommand('⚙️ 工具面板：开启', () => fpanel.open());
        GM_registerMenuCommand('⚙️ 工具面板：关闭', () => fpanel.close());

        // 悬浮按钮显隐：菜单里一项直接切，文案跟着状态走
        let floatMenuId = null;
        const paintFloatMenu = () => {
            try {
                if (floatMenuId && typeof GM_unregisterMenuCommand === 'function') GM_unregisterMenuCommand(floatMenuId);
            } catch (e) {}
            const on = floatEnabled();
            floatMenuId = GM_registerMenuCommand(on ? '🙈 悬浮按钮：显示中（点击隐藏）' : '👁 悬浮按钮：已隐藏（点击显示）', () => {
                const want = !floatEnabled();
                try { save(FLOAT_KEY, want); } catch (e) {}
                if (!want) { try { hideFloat(); } catch (e) {} }
                else { try { attachFloatLayer(); } catch (e) {} }
                paintFloatMenu();
                try { toast(want ? T('已显示悬浮按钮') : T('已隐藏悬浮按钮'), 'ok', 1600); } catch (e) {}
            });
        };
        try { paintFloatMenu(); } catch (e) { console.warn('[EdgeDL] float menu', e); }
        // 「下载任务面板」「锁定 / 解锁悬浮按钮位置」已并入面板「设置」分区；Ctrl+Alt+E 开 / 关面板
        document.addEventListener('keydown', (e) => {
            if (e.repeat || e.isTrusted === false) return;
            if (!e.ctrlKey || !e.altKey || e.shiftKey || e.metaKey) return;
            const t = e.target;
            if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ''))) return;
            if (String(e.key || '').toLowerCase() !== 'e') return;
            e.preventDefault();
            e.stopPropagation();
            try { if (fpanel.host) fpanel.close(); else fpanel.open(); } catch (err) {}
        }, true);
    }

    function bindShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Alt+Shift+D 与截录屏脚本冲突，整组改到 Ctrl+Alt+D / C / V
            if (!e.ctrlKey || !e.altKey || e.shiftKey || e.metaKey) return;
            if (e.isTrusted === false) return;
            if (e.key === 'D' || e.key === 'd') { e.preventDefault(); sniffAndDownload(); }
            if (e.key === 'C' || e.key === 'c') { e.preventDefault(); copyBestLink(); }
            if (e.key === 'V' || e.key === 'v') { e.preventDefault(); detectVideo(''); }
        }, true);
    }

    /* 面板打开时：/ 上移一屏、* 下移一屏，滚面板内容区
     * 目标容器：工具面板内容区（.edgedlpc-fp-b，max-height:60vh + overflow-y:auto）；
     * 工具面板没开而下载任务面板（#edgedlpc-panel，max-height:52vh + overflow:auto）在时，滚它。
     * 键位取主键盘的 '/' 与 '*'（Shift+8），并兼容数字区 NumpadDivide / NumpadMultiply。
     * 触发条件：面板内容区在且可滚、焦点不在输入类元素、无 Ctrl/Meta/Alt、事件未被 preventDefault。
     */
    function fpScrollBox() {
        if (fpLive.body) return fpLive.body;
        return document.getElementById('edgedlpc-panel');
    }

    function fpScrollTo(box, top) {
        const max = Math.max(0, box.scrollHeight - box.clientHeight);
        const to = Math.max(0, Math.min(max, Math.round(top)));
        if (typeof box.scrollTo === 'function') {
            try { box.scrollTo({ top: to, behavior: 'smooth' }); return; } catch (_) { /* 旧内核无对象参数 */ }
        }
        box.scrollTop = to;
    }

    function bindPanelScrollKeys() {
        document.addEventListener('keydown', (e) => {
            if (e.defaultPrevented) return;
            if (e.repeat || e.isTrusted === false) return;
            if (e.ctrlKey || e.altKey || e.metaKey) return;
            const t = e.target;
            if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ''))) return;
            const up = e.key === '/' || e.code === 'NumpadDivide';
            const down = e.key === '*' || e.code === 'NumpadMultiply';
            if (!up && !down) return;
            const box = fpScrollBox();
            if (!box || box.scrollHeight <= box.clientHeight + 1) return;
            e.preventDefault();
            e.stopPropagation();
            const step = Math.max(80, Math.round(box.clientHeight * 0.6));
            fpScrollTo(box, box.scrollTop + (up ? -step : step));
        }, true);
    }

    function init() {
        injectStyle();
        document.addEventListener('click', handleClick, true);
        try { attachNavigationGuard(); } catch (err) { console.warn('[EdgeDL] navigation guard', err); }
        try { attachFloatLayer(); } catch (err) { console.warn('[EdgeDL] float layer', err); }
        try { attachFab(); } catch (err) { console.warn('[EdgeDL] fab', err); }
        try { registerPanels(); } catch (err) { console.warn('[EdgeDL] panels', err); }
        try { registerMenu(); } catch (err) { console.warn('[EdgeDL] menu', err); }
        try { bindShortcuts(); } catch (err) { console.warn('[EdgeDL] shortcuts', err); }
        try { bindPanelScrollKeys(); } catch (err) { console.warn('[EdgeDL] panel scroll keys', err); }
        // 上次留着的面板按记忆恢复（gt/edgedlpc-fpanel-on-*）
        try { fpanel.restore(); } catch (err) { console.warn('[EdgeDL] panels restore', err); }
        // 预热握手，让第一次下载不用等；失败时静默
        setTimeout(() => { void handshake(); }, 800);
    }

    init();
})();
