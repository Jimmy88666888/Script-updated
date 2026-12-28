// ==UserScript==
// @name         📱 电脑版视频站手机适配
// @name:zh-CN   📱 电脑版视频站手机适配
// @name:en      📱 Desktop Video Sites Fit Mobile
// @version      12.1.0.5.0
// @updateURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/desktop-video-mobile-fit/desktop-video-mobile-fit-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/desktop-video-mobile-fit/desktop-video-mobile-fit-mobile.user.js
// @description  在手机上打开爱奇艺、腾讯视频、优酷、芒果TV、哔哩哔哩等电脑版页面时，自动补齐 viewport、把播放器铺满屏宽并吸顶、隐藏推荐侧栏与广告浮层，附可关闭的悬浮面板；不影响站点自身全屏
// @description:en  When you open the desktop version of iQIYI, Tencent Video, Youku, Mango TV, Bilibili and similar sites on a phone, the script adds a proper viewport, makes the player fill the screen width and stick to the top, hides sidebar recommendations and floating ads, and ships a small toggle panel. Site fullscreen keeps working.
// @author       Jackson Smith
// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
// @license      MIT
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22%230f172a%22/%3E%3Crect%20x%3D%2212%22%20y%3D%2218%22%20width%3D%2226%22%20height%3D%2218%22%20rx%3D%223%22%20fill%3D%22none%22%20stroke%3D%22%2338bdf8%22%20stroke-width%3D%222.5%22/%3E%3Cpath%20d%3D%22M27%2024l8%205-8%205z%22%20fill%3D%22%2338bdf8%22/%3E%3Crect%20x%3D%2234%22%20y%3D%2230%22%20width%3D%2218%22%20height%3D%2228%22%20rx%3D%225%22%20fill%3D%22%231e293b%22%20stroke%3D%22%23818cf8%22%20stroke-width%3D%222.5%22/%3E%3Crect%20x%3D%2241%22%20y%3D%2253%22%20width%3D%224%22%20height%3D%222%22%20rx%3D%221%22%20fill%3D%22%23818cf8%22/%3E%3C/svg%3E
// @namespace    https://jimmy88666888.github.io/Script-updated/
// @match        *://*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-start
// @noframes
// @exclude      *://localhost/*
// @exclude      *://127.0.0.1/*
// @exclude      *://*.local/*
// ==/UserScript==

/* 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12）；B 为脚本大变动次数；
 * C 为同一大变动内的补丁数；D 为小变动次数；E 为同一小变动内的补丁数，逐段十进制递进。
 * 改动记录规则：@changelog 只保留最近 5 条主要改动，新增一条即删除最旧一条。
 * @changelog   2026-12-28 12.1.0.5.0 修复悬浮面板「播放器高度 / 页面缩放」按钮无效（seg 内按钮缺少 data-k 导致事件被提前 return）；面板点击改为向上查找 data-k；同步补 saveConfig；强化播放器探测稳定性（尺寸阈值 + 优先已标记容器）；hideSide 几何扫描与站点选择器解耦，减少误藏；MutationObserver 与 interval 节流微调；UI 按钮防重复绑定
 * @changelog   2026-12-25 12.1.0.4.0 黑白名单改为直接复用剧集脚本那一份（gt_hosts_bl / ets.hosts.wl，读 GM 与 localStorage 双份并集），删除脚本内私有的 offHosts（旧数据自动迁移进共享黑名单）；面板新增「剧集名单」状态、菜单可加入剧集黑/白名单
 * @changelog   2026-12-25 12.1.0.3.0 适配爱奇艺现版播放页（/v_xxx.html）：老选择器 #flashbox/.qy-player-container 已被 iqp-player 体系取代，改用 .iqp-player + 隐藏 #areaRight 右栏；因该站整条布局链已是百分比内联样式，只豁免通用高度、不抢改宽高
 * @changelog   2026-12-25 12.1.0.2.0 修复吸顶在部分站点失效：不再给 body 加 overflow（否则 body 变滚动容器，sticky 不跟手），横向裁剪只留在 html 上；腾讯页布局补 padding 归零
 * @changelog   2026-12-25 12.1.0.1.0 适配 v.qq.com 2026 新版播放页：摊平 .video-detail-layout 两栏、隐藏 350px 右栏、播放器盒子改用 .container-player 并让其内部绝对定位层铺满；新增站点专属 CSS 通道
 */

(() => {
    'use strict';

    // ============================================================
    // 0. 运行环境闸门
    // ============================================================
    const HOST_RAW = String(location.hostname || '').toLowerCase();
    const HOST = HOST_RAW.replace(/^www\./, '');
    const PROTO = String(location.protocol || '');

    // 本机 / 内网 / 本地文件不注入（仓库规则：本机地址、内网不注入）
    if (!HOST || PROTO === 'file:') return;
    if (/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(HOST)) return;
    if (/^(10\.|192\.168\.|169\.254\.)/.test(HOST)) return;
    if (/^172\.(1[6-9]|2\d|3[01])\./.test(HOST)) return;
    if (/\.(local|localdomain|lan|internal|intranet|corp)$/.test(HOST)) return;

    // 只在顶层文档跑，iframe 里的播放器不重复处理
    try { if (window.top !== window.self) return; } catch (e) { return; }

    // ============================================================
    // 0.5 黑白名单：直接复用剧集脚本那一份，本脚本不另存一份名单
    //     黑名单 gt_hosts_bl（JSON 数组）由 剧集 / 字幕 / 手势 三套脚本共用，
    //     剧集脚本写的时候同时写 GM 存储和 localStorage；
    //     白名单 ets.hosts.wl 同样镜像在 localStorage 的 episode_title_kv_ets.hosts.wl。
    //     这里两种来源都读（并集），保证和剧集脚本看到的是同一批站点。
    // ============================================================
    const BL_KEY = 'gt_hosts_bl';
    const WL_KEY = 'ets.hosts.wl';
    const WL_LS_KEY = 'episode_title_kv_' + WL_KEY;

    function normHost(v) {
        return String(v || '').trim().toLowerCase()
            .replace(/^[a-z]+:\/\//, '')
            .replace(/^www\./, '')
            .replace(/[\/?#].*$/, '')
            .replace(/^\*\./, '')
            .replace(/:\d+$/, '');
    }
    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    function parseHostArray(raw) {
        let arr = [];
        if (Array.isArray(raw)) arr = raw;
        else if (typeof raw === 'string' && raw.trim()) {
            try {
                const j = JSON.parse(raw);
                arr = Array.isArray(j) ? j : ((j && (j.hosts || j.blacklist)) || []);
            } catch (e) { arr = raw.split(/[\r\n,;\s]+/); }
        }
        return arr.map(normHost).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i);
    }
    function readListShared(key, lsKey) {
        let raw = null;
        try { raw = (typeof GM_getValue === 'function') ? GM_getValue(key, null) : null; } catch (e) {}
        const out = parseHostArray(raw);
        parseHostArray(lsGet(lsKey)).forEach((h) => { if (out.indexOf(h) < 0) out.push(h); });
        return out;
    }
    function writeListShared(key, lsKey, arr) {
        const list = (arr || []).map(normHost).filter(Boolean)
            .filter((v, i, a) => a.indexOf(v) === i).sort();
        let data = '[]';
        try { data = JSON.stringify(list); } catch (e) {}
        try { if (typeof GM_setValue === 'function') GM_setValue(key, data); } catch (e) {}
        lsSet(lsKey, data);
        return list;
    }
    function inHostList(list, host) {
        const h = normHost(host || HOST);
        if (!h) return false;
        return list.some((e) => h === e || h.endsWith('.' + e));
    }
    const readBL = () => readListShared(BL_KEY, BL_KEY);
    const readWL = () => readListShared(WL_KEY, WL_LS_KEY);
    const inBlacklist = () => inHostList(readBL(), HOST);
    const inWhitelist = () => inHostList(readWL(), HOST);
    function setBlacklist(on) {
        const list = readBL().filter((h) => h !== HOST);
        if (on) list.push(HOST);
        return writeListShared(BL_KEY, BL_KEY, list);
    }
    function setWhitelist(on) {
        const list = readWL().filter((h) => h !== HOST);
        if (on) list.push(HOST);
        return writeListShared(WL_KEY, WL_LS_KEY, list);
    }

    // 黑名单里的站点同样“强制不启用”，但这里不 return：要留下面板和菜单，
    // 否则一旦进了黑名单，本站就再也没有入口把它移出来（剧集那边也能改，但多一条路不碍事）。
    // 真正的拦截在 active() 里：active() = 总开关 && 不在黑名单。

    // ============================================================
    // 1. 站点表
    //    player：播放器容器候选（从窄到宽，命中即停）
    //    side  ：站点自己的右侧推荐/侧栏（吃了“隐藏侧栏”才生效）
    //    extra ：该站额外的“永远该藏掉”的浮层（App 下载条、二维码、猜你喜欢弹窗）
    //    没命中的站点走通用兜底：按 video 面积反推播放器盒子
    // ============================================================
    const SITES = [
        {
            // v.iqiyi.com / www.iqiyi.com/v_xxx.html 现版播放页：整条链路都是百分比内联样式
            // （#container1MainContent 100%、#areaContainer 绝对定位 inset:0、#areaLeft flex:1、
            // .iqp-player-videolayer 100%/100%），所以宽度只要跟着窗口走就会自己铺满，
            // 唯一的“卡位”是右侧 #areaRight（简介/选集/推荐），藏掉后左栏自然占满整屏。
            // #flashbox 等老选择器在这一版已经完全不存在。
            key: 'iqiyi', name: '爱奇艺',
            test: /(^|\.)iqiyi\.com$/,
            player: ['.iqp-player', '#outlayer', '.iqp-player-videolayer', '[class*="iqp-player" i]', '#flashbox'],
            side: ['#areaRight', '[class*="qy-player-side" i]', '[class*="sideRecommend" i]'],
            extra: ['[class*="downloadApp" i]', '[class*="appGuide" i]', '[class*="pc-bridge" i]'],
            // 不要在这里改宽度/高度：整条链的内联样式已经是 flex:1 / 100% / inset:0，
            // 用 !important 去改宽度会和站点自己的尺寸计算互相拉扯（实测会把渲染进程卡死），
            // 藏掉 #areaRight 后左栏自己就占满整屏了。这里只把“通用 56.25vw 高度”这一条豁免掉，
            // 让爱奇艺维持它自己的“播放器撑满整块面板”模型。
            css: [
                'html[data-dvmf][data-dvmf-fit] .iqp-player { height: 100% !important; max-height: none !important; }',
            ].join('\n'),
        },
        {
            // v.qq.com 2026 版：整页是 flex 两栏 .video-detail-layout > .page-content__left（播放器列）
            // + .page-content__right（350px 简介/选集/推荐）。播放器盒子是 .container-player（relative，
            // 里面 .main-player-wrapper / #main-player 都是 absolute），所以必须连布局一起摊平：
            // 只放开播放器而不改两栏，右栏会把播放器继续挤在 530px。
            key: 'qq', name: '腾讯视频',
            test: /(^|\.)v\.qq\.com$/,
            player: ['.container-player', '#main-player', '.main-player-container', '.main-player-wrapper', '#mod_player', '.txp_player_wrap', '.txp_player', '.txp_playing_area'],
            side: ['.page-content__right', '[class*="page-content__right" i]'],
            extra: ['[class*="txp_download" i]', '[class*="app_download" i]', '#login_win'],
            css: [
                'html[data-dvmf] .video-detail-layout { display: block !important; width: 100% !important; max-width: 100vw !important; padding: 0 !important; margin: 0 !important; }',
                'html[data-dvmf] .page-content__left { width: 100% !important; max-width: 100vw !important; min-width: 0 !important; }',
                'html[data-dvmf] .container-player { width: 100% !important; max-width: 100vw !important; height: var(--dvmf-h, 56.25vw) !important; }',
                'html[data-dvmf] .main-player-wrapper, html[data-dvmf] #main-player { width: 100% !important; height: 100% !important; left: 0 !important; top: 0 !important; }',
                'html[data-dvmf] #app { min-width: 0 !important; width: 100% !important; }',
            ].join('\n'),
        },
        {
            key: 'youku', name: '优酷',
            test: /(^|\.)youku\.com$/,
            player: ['#ykPlayer', '.youku-player', '#playerWrap', '.h5-ext-layer', '[class*="player-container" i]'],
            side: ['[class*="yk-side" i]', '[class*="youku-side" i]', '[class*="side-wrap" i]'],
            extra: ['[class*="download-guide" i]', '[class*="app-download" i]'],
        },
        {
            key: 'mgtv', name: '芒果TV',
            test: /(^|\.)mgtv\.com$/,
            player: ['#mgtv-player', '.mgtv-player', '.video-area', '[class*="player-box" i]', '[class*="playerBox" i]'],
            side: ['[class*="side-recommend" i]', '[class*="aside" i]', '[class*="right-panel" i]'],
            extra: ['[class*="download" i][class*="app" i]'],
        },
        {
            key: 'bilibili', name: '哔哩哔哩',
            test: /(^|\.)bilibili\.com$/,
            player: ['#bilibili-player', '.bpx-player-container', '.bilibili-player-video-wrap', '[class*="player-wrap" i]'],
            side: ['#reco_list', '.video-page-card-small', '[class*="recommend-list" i]', '.right-container'],
            extra: ['[class*="ad-report" i]', '.bili-header-m', '.international-header'],
        },
        {
            key: 'sohu', name: '搜狐视频',
            test: /(^|\.)sohu\.com$/,
            player: ['#playerWrap', '.player-wrap', '.x-player', '[class*="player" i][class*="wrap" i]'],
            side: ['[class*="side" i][class*="recommend" i]', '.player-side'],
            extra: [],
        },
        {
            key: 'letv', name: '乐视视频',
            test: /(^|\.)le\.com$|(^|\.)lefun\.le\.com$/,
            player: ['.playerContainer', '#player', '.hv_player', '.player-wrap'],
            side: ['[class*="side" i][class*="recommend" i]', '.aside'],
            extra: [],
        },
        {
            key: 'pptv', name: 'PP视频',
            test: /(^|\.)pptv\.com$/,
            player: ['.pp-player', '.pptv-player', '#player', '[class*="player-wrap" i]'],
            side: ['[class*="aside" i]', '[class*="side" i]'],
            extra: [],
        },
        {
            key: 'cctv', name: '央视网',
            test: /(^|\.)cctv\.com$/,
            player: ['#_video_player', '#video', '.video_left', '.playingVideo'],
            side: ['[class*="side" i]', '[class*="recommend" i]'],
            extra: [],
        },
        {
            key: 'youtube', name: 'YouTube',
            test: /(^|\.)youtube\.com$/,
            player: ['#movie_player', 'ytd-player', '.html5-video-player'],
            side: ['#secondary', '#related'],
            extra: [],
        },
    ];

    const site = (() => {
        for (const s of SITES) {
            try { if (s.test.test(HOST)) return s; } catch (e) {}
        }
        return null;
    })();

    // ============================================================
    // 2. 配置（全局一份）
    // ============================================================
    const CFG_KEY = 'dvmf_cfg_v1';
    const DEFAULT_CFG = {
        enabled: true,       // 总开关
        fitWidth: true,      // 播放器铺满屏宽
        sticky: true,        // 播放器吸顶
        heightMode: 'auto',  // auto=按 16:9 自适应 / 40 / 55 / 70 = 占屏高百分比
        hideSide: true,      // 隐藏右侧推荐栏（站点侧栏 + 几何识别）
        hideExtra: true,     // 隐藏 App 下载条 / 二维码 / 广告浮层
        zoom: 100,           // 页面缩放 60~130
    };

    let config = Object.assign({}, DEFAULT_CFG);
    try {
        const raw = typeof GM_getValue === 'function' ? GM_getValue(CFG_KEY, null) : null;
        const obj = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (obj && typeof obj === 'object') config = Object.assign({}, DEFAULT_CFG, obj);
    } catch (e) {}

    let saveTimer = 0;
    function saveConfig() {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
            try {
                const data = JSON.stringify(config);
                if (typeof GM_setValue === 'function') GM_setValue(CFG_KEY, data);
                else localStorage.setItem(CFG_KEY, data);
            } catch (e) {}
        }, 300);
    }

    // 名单状态只读写剧集那一份，不落本脚本自己的配置
    function hostOff() { return inBlacklist(); }
    function setHostOff(off) { setBlacklist(!!off); }
    function active() { return !!config.enabled && !hostOff(); }
    // 老版本用私有 offHosts 记“本站停用”，现在统一进剧集那张黑名单（只迁移一次）
    (function migrateOffHosts() {
        try {
            const legacy = Array.isArray(config.offHosts) ? config.offHosts.slice() : [];
            let dirty = false;
            if ('offHosts' in config) { delete config.offHosts; dirty = true; }
            const legacyHosts = legacy.map(normHost).filter(Boolean);
            if (legacyHosts.length) {
                const list = readBL();
                legacyHosts.forEach((h) => { if (list.indexOf(h) < 0) list.push(h); });
                writeListShared(BL_KEY, BL_KEY, list);
            }
            if (dirty) saveConfig();
        } catch (e) {}
    })();


    // ============================================================
    // 3. viewport 补齐（document-start 就要动手，否则整页按 980px 排版）
    // ============================================================
    const VIEWPORT_CONTENT = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover';

    function fixViewport() {
        try {
            const head = document.head || document.documentElement;
            if (!head) return false;
            let meta = document.querySelector('meta[name="viewport"]');
            if (!meta) {
                meta = document.createElement('meta');
                meta.setAttribute('name', 'viewport');
                head.insertBefore(meta, head.firstChild);
            }
            const cur = String(meta.getAttribute('content') || '');
            // 站点已声明 width=device-width 的就不动，避免打断站点自己的排版
            if (!/width\s*=\s*device-width/i.test(cur)) meta.setAttribute('content', VIEWPORT_CONTENT);
            return true;
        } catch (e) { return false; }
    }
    fixViewport();
    // 站点脚本偶尔会重写 head，前 10 秒内跟进修补
    (() => {
        let n = 0;
        const t = setInterval(() => {
            fixViewport();
            if (++n > 20) clearInterval(t);
        }, 500);
    })();

    // ============================================================
    // 4. 样式
    // ============================================================
    const STYLE_ID = 'dvmf-style';
    const CSS = `
html[data-dvmf], html[data-dvmf] body {
    width: 100% !important;
    max-width: 100vw !important;
    background: #000 !important;
}
/* 横向溢出只在 html 上裁掉；body 一旦 overflow != visible 就会变成滚动容器，
   吸顶的播放器会以 body 为参照而“失效”（实测 v.qq.com 顶到 -816px 不跟手） */
html[data-dvmf] { overflow-x: hidden !important; }
html[data-dvmf] body { overflow: visible !important; }
html[data-dvmf] body { margin: 0 !important; padding-left: 0 !important; padding-right: 0 !important; }
html[data-dvmf] [data-dvmf-player] {
    width: 100vw !important;
    max-width: 100vw !important;
    min-width: 0 !important;
    margin: 0 !important;
    left: 0 !important;
    right: auto !important;
    transform: none !important;
    box-sizing: border-box !important;
}
html[data-dvmf][data-dvmf-fit] [data-dvmf-player] { height: var(--dvmf-h, 56.25vw) !important; max-height: 100vh !important; }
html[data-dvmf][data-dvmf-fit] [data-dvmf-player] video {
    width: 100% !important;
    height: 100% !important;
    max-width: 100% !important;
    object-fit: contain !important;
    background: #000 !important;
}
html[data-dvmf][data-dvmf-sticky] [data-dvmf-player] {
    position: sticky !important;
    top: 0 !important;
    z-index: 2147482000 !important;
}
html[data-dvmf] [data-dvmf-hide] { display: none !important; }
html[data-dvmf] [data-dvmf-hide] * { pointer-events: none !important; }
/* 顶部站点导航在手机上一律压缩，别占满首屏 */
html[data-dvmf] body > header, html[data-dvmf] .header-wrap, html[data-dvmf] #header { max-height: 12vh !important; overflow: hidden !important; }
`;
    // 站点专属规则追加在通用规则之后（例如腾讯视频要把 flex 两栏摊平、右栏藏掉才放得开播放器）
    let styleSig = '';
    function ensureStyle() {
        try {
            const body = CSS + ((site && site.css) ? '\n' + site.css : '');
            if (styleSig === body) return;
            styleSig = body;
            let st = document.getElementById(STYLE_ID);
            if (!st) {
                st = document.createElement('style');
                st.id = STYLE_ID;
                (document.head || document.documentElement).appendChild(st);
            }
            st.textContent = body;
        } catch (e) {}
    }

    // ============================================================
    // 5. 播放器探测
    // ============================================================
    let curPlayer = null;      // 当前被标记的播放器容器

    function bigVideos() {
        let list = [];
        try { list = Array.from(document.querySelectorAll('video')); } catch (e) { return []; }
        const out = [];
        for (const v of list) {
            let r;
            try { r = v.getBoundingClientRect(); } catch (e) { continue; }
            if (!r || r.width < 120 || r.height < 70) continue;
            out.push({ v, r, area: r.width * r.height });
        }
        out.sort((a, b) => b.area - a.area);
        return out;
    }

    // 从 video 往上找一层“够宽”的祖先当播放器盒子，避免把整页当播放器改死
    function boxFromVideo(entry) {
        let el = entry.v.parentElement;
        let best = entry.v;
        const vw = Math.max(window.innerWidth || 0, 320);
        for (let i = 0; i < 6 && el && el !== document.body && el !== document.documentElement; i++) {
            let r;
            try { r = el.getBoundingClientRect(); } catch (e) { break; }
            if (!r) break;
            if (r.width >= vw * 0.6) best = el;
            el = el.parentElement;
        }
        return best;
    }

    function findPlayer() {
        // 优先复用已标记且仍在 DOM 中的容器（换集时常见重建，但同一选择器会命中）
        if (curPlayer && document.contains(curPlayer)) {
            let r;
            try { r = curPlayer.getBoundingClientRect(); } catch (e) { r = null; }
            if (r && r.width >= 160 && r.height >= 90) return curPlayer;
        }
        // 站点专用选择器优先
        if (site && site.player && site.player.length) {
            for (const sel of site.player) {
                let el = null;
                try { el = document.querySelector(sel); } catch (e) { continue; }
                if (!el) continue;
                let r;
                try { r = el.getBoundingClientRect(); } catch (e) { continue; }
                // 尺寸还没算出来的容器先跳过，等下一拍
                if (!r || r.width < 160 || r.height < 90) continue;
                return el;
            }
        }
        // 通用兜底：面积最大的 video 反推盒子
        const vids = bigVideos();
        if (vids.length) return boxFromVideo(vids[0]);
        return null;
    }

    function markPlayer(el) {
        if (curPlayer === el) return;
        try { if (curPlayer && curPlayer !== el) curPlayer.removeAttribute('data-dvmf-player'); } catch (e) {}
        curPlayer = el;
        try { el.setAttribute('data-dvmf-player', '1'); } catch (e) {}
    }

    // ============================================================
    // 6. 侧栏 / 浮层隐藏
    // ============================================================
    let hideScanAt = 0;

    function hideNoise() {
        if (!config.hideExtra) return;
        const sels = (site && site.extra) ? site.extra.slice(0) : [];
        sels.push('[class*="appDownload" i]', '[class*="downloadApp" i]', '[class*="qrCode" i]', '[class*="float-ad" i]', 'ins.adsbygoogle');
        for (const sel of sels) {
            let list = [];
            try { list = Array.from(document.querySelectorAll(sel)).slice(0, 12); } catch (e) { continue; }
            for (const el of list) {
                // 绝不隐藏播放器本身或它的祖先
                if (curPlayer && (el === curPlayer || el.contains(curPlayer))) continue;
                try {
                    if (!el.hasAttribute('data-dvmf-hide')) el.setAttribute('data-dvmf-hide', '1');
                } catch (e) {}
            }
        }
    }

    // 几何识别右侧推荐栏：播放器右侧、窄、不包含视频
    function hideSideByGeom() {
        if (!config.hideSide || !curPlayer) return;
        const now = Date.now();
        if (now - hideScanAt < 4000) return;
        hideScanAt = now;
        try {
            const pr = curPlayer.getBoundingClientRect();
            if (!pr || pr.width < 200) return;
            const parent = curPlayer.parentElement;
            if (parent) {
                const sibs = Array.from(parent.children);
                for (const el of sibs) {
                    if (el === curPlayer) continue;
                    let r;
                    try { r = el.getBoundingClientRect(); } catch (e) { continue; }
                    if (!r || r.width < 80 || r.width > pr.width * 1.2) continue;
                    if (r.height < 120) continue;
                    let hasVideo = false;
                    try { hasVideo = !!el.querySelector('video'); } catch (e) { hasVideo = true; }
                    if (hasVideo) continue;
                    // 只收“播放器右侧”的窄栏；播放器下方常是选集/剧集列表，不能误藏
                    const rightSide = r.left >= pr.right - 8 && r.left < window.innerWidth;
                    if (rightSide) {
                        if (!el.hasAttribute('data-dvmf-hide')) el.setAttribute('data-dvmf-hide', '1');
                    }
                }
            }
            // 站点自带侧栏选择器（与几何扫描解耦，始终执行）
            if (site && site.side) {
                for (const sel of site.side) {
                    let list = [];
                    try { list = Array.from(document.querySelectorAll(sel)).slice(0, 8); } catch (e) { continue; }
                    for (const el of list) {
                        if (el === curPlayer || el.contains(curPlayer)) continue;
                        if (!el.hasAttribute('data-dvmf-hide')) el.setAttribute('data-dvmf-hide', '1');
                    }
                }
            }
        } catch (e) {}
    }

    // ============================================================
    // 7. 应用 / 还原
    // ============================================================
    let applied = false;

    function applyZoom() {
        const z = Math.max(60, Math.min(130, Number(config.zoom) || 100));
        try {
            const de = document.documentElement;
            if (z === 100) de.style.removeProperty('zoom');
            else de.style.setProperty('zoom', String(z / 100), 'important');
        } catch (e) {}
    }

    function heightVar() {
        const m = String(config.heightMode || 'auto');
        if (m === 'auto') return '56.25vw';
        const pct = Math.max(25, Math.min(100, Number(m) || 56));
        return pct + 'vh';
    }

    function apply() {
        const de = document.documentElement;
        if (!de) return;

        // 全屏状态下什么都不改，让站点自己管全屏
        let fs = null;
        try { fs = document.fullscreenElement || document.webkitFullscreenElement || null; } catch (e) { fs = null; }
        if (fs) return;

        if (!active()) {
            if (applied) clearAll();
            return;
        }

        // 登录/支付页不碰：只有“有密码框且整页没有 video”才认定为登录页。
        // 视频站几乎都藏着登录弹窗（含密码框），按有无 video 判断才不会把正片页一起挡掉。
        try {
            if (!inWhitelist() && !document.querySelector('video') && document.querySelector('input[type="password"]')) return;
        } catch (e) {}

        // 用属性标记而不是 class：站内脚本常整体重写 <html class>，属性不会被抹掉
        // 先挂页面态，再找播放器：播放器探测出问题也不会让整页样式失效
        de.setAttribute('data-dvmf', '1');
        const player = findPlayer();
        if (!player) {
            // 还没有播放器：先把页面壳子修好，等播放器出现再标记
            de.setAttribute('data-dvmf', '1');
            applied = true;
            return;
        }
        markPlayer(player);
        de.setAttribute('data-dvmf', '1');
        if (config.fitWidth) de.setAttribute('data-dvmf-fit', '1'); else de.removeAttribute('data-dvmf-fit');
        if (config.sticky) de.setAttribute('data-dvmf-sticky', '1'); else de.removeAttribute('data-dvmf-sticky');
        try { de.style.setProperty('--dvmf-h', heightVar()); } catch (e) {}
        ensureStyle();
        hideNoise();
        hideSideByGeom();
        applyZoom();
        applied = true;
    }

    function clearAll() {
        try {
            ['data-dvmf', 'data-dvmf-fit', 'data-dvmf-sticky'].forEach(a => document.documentElement.removeAttribute(a));
            document.documentElement.style.removeProperty('--dvmf-h');
            document.documentElement.style.removeProperty('zoom');
        } catch (e) {}
        try {
            document.querySelectorAll('[data-dvmf-player]').forEach(el => el.removeAttribute('data-dvmf-player'));
            document.querySelectorAll('[data-dvmf-hide]').forEach(el => el.removeAttribute('data-dvmf-hide'));
        } catch (e) {}
        curPlayer = null;
        applied = false;
    }

    // ============================================================
    // 8. 悬浮面板
    // ============================================================
    const UI_ID = 'dvmf-ui';
    let btnEl = null, panelEl = null, toastEl = null;
    let uiBound = false;

    function uiStyle() {
        if (document.getElementById('dvmf-ui-style')) return;
        const st = document.createElement('style');
        st.id = 'dvmf-ui-style';
        st.textContent = `
#dvmf-btn { position: fixed; right: 10px; bottom: 84px; width: 44px; height: 44px; border-radius: 50%;
    background: rgba(15,23,42,.82); color: #e2e8f0; border: 1px solid rgba(56,189,248,.65);
    font: 700 16px/44px system-ui,-apple-system,sans-serif; text-align: center; z-index: 2147483600;
    box-shadow: 0 6px 18px rgba(0,0,0,.45); user-select: none; -webkit-tap-highlight-color: transparent;
    backdrop-filter: blur(6px); }
#dvmf-btn.on { border-color: #38bdf8; color: #7dd3fc; }
#dvmf-panel { position: fixed; right: 10px; bottom: 136px; width: min(300px, 86vw); max-height: 68vh; overflow-y: auto;
    background: rgba(15,23,42,.96); color: #e2e8f0; border: 1px solid rgba(148,163,184,.35); border-radius: 14px;
    padding: 12px 12px 14px; z-index: 2147483601; box-shadow: 0 10px 30px rgba(0,0,0,.55);
    font: 13px/1.5 system-ui,-apple-system,"PingFang SC",sans-serif; display: none; }
#dvmf-panel.show { display: block; }
#dvmf-panel h4 { margin: 0 0 8px; font-size: 14px; color: #7dd3fc; font-weight: 700; }
#dvmf-panel .row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 0;
    border-top: 1px solid rgba(148,163,184,.16); }
#dvmf-panel .row:first-of-type { border-top: 0; }
#dvmf-panel .row span { flex: 1; }
#dvmf-panel button { background: rgba(51,65,85,.9); color: #e2e8f0; border: 1px solid rgba(148,163,184,.4);
    border-radius: 8px; padding: 6px 10px; font-size: 12px; min-width: 56px; }
#dvmf-panel button.act { background: rgba(56,189,248,.22); border-color: #38bdf8; color: #7dd3fc; }
#dvmf-panel .seg { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
#dvmf-panel .tip { margin-top: 10px; font-size: 11px; color: #94a3b8; }
#dvmf-panel .row .lv { flex: 0 0 auto; color: #7dd3fc; font-weight: 700; }
#dvmf-toast { position: fixed; left: 50%; bottom: 150px; transform: translateX(-50%);
    background: rgba(15,23,42,.92); color: #e2e8f0; border: 1px solid rgba(148,163,184,.4);
    padding: 8px 14px; border-radius: 10px; font: 13px/1.4 system-ui,sans-serif; z-index: 2147483602;
    opacity: 0; transition: opacity .18s; pointer-events: none; }
#dvmf-toast.show { opacity: 1; }
`;
        document.head.appendChild(st);
    }

    function toast(msg) {
        if (!toastEl) {
            toastEl = document.createElement('div');
            toastEl.id = 'dvmf-toast';
            document.body.appendChild(toastEl);
        }
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastEl._t);
        toastEl._t = setTimeout(() => toastEl.classList.remove('show'), 1400);
    }

    function buildPanel() {
        if (!document.body) return;
        if (document.getElementById('dvmf-btn') || document.getElementById('dvmf-panel')) return;
        uiStyle();

        btnEl = document.createElement('div');
        btnEl.id = 'dvmf-btn';
        btnEl.textContent = '适';
        btnEl.addEventListener('click', () => {
            if (panelEl) panelEl.classList.toggle('show');
            syncPanel();
        });
        document.body.appendChild(btnEl);

        panelEl = document.createElement('div');
        panelEl.id = 'dvmf-panel';
        panelEl.innerHTML = `
            <h4>${site ? site.name + ' · ' : ''}手机适配</h4>
            <div class="row"><span>本页适配</span><button data-k="enabled"></button></div>
            <div class="row"><span>播放器满宽</span><button data-k="fitWidth"></button></div>
            <div class="row"><span>播放器吸顶</span><button data-k="sticky"></button></div>
            <div class="row"><span>隐藏推荐栏</span><button data-k="hideSide"></button></div>
            <div class="row"><span>隐藏下载/广告</span><button data-k="hideExtra"></button></div>
            <div class="row"><span>播放器高度</span><div class="seg" data-k="heightMode"></div></div>
            <div class="row"><span>页面缩放</span><div class="seg" data-k="zoom"></div></div>
            <div class="row"><span>剧集名单</span><span class="lv" data-k="listState">—</span></div>
            <div class="row"><span>加入黑名单（本站不跑）</span><button data-k="hostOff"></button></div>
            <div class="tip">全屏交给站点自己处理；页面被改坏了点上面的「本页适配」关掉即可。</div>
        `;
        document.body.appendChild(panelEl);

        if (!uiBound) {
            uiBound = true;
            panelEl.addEventListener('click', (e) => {
                const b = e.target.closest('button');
                if (!b) return;
                // 关键修复：seg 内按钮没有 data-k，需向上查找
                let k = b.getAttribute('data-k');
                if (!k) {
                    const seg = b.closest('[data-k]');
                    if (seg) k = seg.getAttribute('data-k');
                }
                if (!k) return;

                if (k === 'enabled') {
                    // 本页适配的总开关：本来没生效就先让它生效（并解掉“本站停用”），生效中就关掉
                    if (active()) config.enabled = false;
                    else { if (hostOff()) setHostOff(false); config.enabled = true; }
                }
                else if (k === 'fitWidth') config.fitWidth = !config.fitWidth;
                else if (k === 'sticky') config.sticky = !config.sticky;
                else if (k === 'hideSide') { config.hideSide = !config.hideSide; if (!config.hideSide) unhideAll(); }
                else if (k === 'hideExtra') { config.hideExtra = !config.hideExtra; if (!config.hideExtra) unhideAll(); }
                else if (k === 'heightMode') config.heightMode = b.getAttribute('data-v') || 'auto';
                else if (k === 'zoom') config.zoom = Number(b.getAttribute('data-v')) || 100;
                else if (k === 'hostOff') setHostOff(!hostOff());

                if (k !== 'hostOff') saveConfig();  // hostOff 写的是共享名单，不走 cfg
                apply();
                syncPanel();
            });
        }
        syncPanel();
    }

    function unhideAll() {
        try { document.querySelectorAll('[data-dvmf-hide]').forEach(el => el.removeAttribute('data-dvmf-hide')); } catch (e) {}
    }

    function syncPanel() {
        if (!panelEl) return;
        const mark = (k, on) => {
            const b = panelEl.querySelector(`button[data-k="${k}"]`);
            if (!b) return;
            b.textContent = on ? '开' : '关';
            b.classList.toggle('act', !!on);
        };
        mark('enabled', active());
        mark('fitWidth', config.fitWidth);
        mark('sticky', config.sticky);
        mark('hideSide', config.hideSide);
        mark('hideExtra', config.hideExtra);
        mark('hostOff', hostOff());
        const lsEl = panelEl.querySelector('[data-k="listState"]');
        if (lsEl) lsEl.textContent = hostOff() ? '黑名单' : (inWhitelist() ? '白名单' : '—');

        const hb = panelEl.querySelector('[data-k="heightMode"]');
        if (hb && !hb.childElementCount) {
            [['auto', '16:9'], ['40', '40%'], ['55', '55%'], ['70', '70%']].forEach(([v, t]) => {
                const b = document.createElement('button');
                b.setAttribute('data-v', v);
                b.textContent = t;
                hb.appendChild(b);
            });
        }
        if (hb) hb.querySelectorAll('button').forEach(b => b.classList.toggle('act', b.getAttribute('data-v') === String(config.heightMode)));

        const zb = panelEl.querySelector('[data-k="zoom"]');
        if (zb && !zb.childElementCount) {
            ['70', '85', '100', '115'].forEach(v => {
                const b = document.createElement('button');
                b.setAttribute('data-v', v);
                b.textContent = v + '%';
                zb.appendChild(b);
            });
        }
        if (zb) zb.querySelectorAll('button').forEach(b => b.classList.toggle('act', b.getAttribute('data-v') === String(config.zoom)));

        if (btnEl) btnEl.classList.toggle('on', active());
    }

    // ============================================================
    // 9. 油猴菜单（面板被站点遮住时的备用入口）
    // ============================================================
    function registerMenus() {
        if (typeof GM_registerMenuCommand !== 'function') return;
        try { GM_registerMenuCommand('手机适配：开 / 关（本页）', () => {
            if (active()) config.enabled = false;
            else { if (hostOff()) setHostOff(false); config.enabled = true; }
            saveConfig(); apply(); syncPanel(); toast(active() ? '已开启适配' : '已关闭适配');
        }); } catch (e) {}
        try { GM_registerMenuCommand('手机适配：还原页面（不改设置）', () => { clearAll(); toast('已还原'); }); } catch (e) {}
        try { GM_registerMenuCommand('手机适配：加进剧集黑名单（本站不再跑）', () => { setHostOff(true); clearAll(); syncPanel(); toast('已加入剧集黑名单'); }); } catch (e) {}
        try { GM_registerMenuCommand('手机适配：加进剧集白名单（本站强制启用）', () => { setWhitelist(true); setHostOff(false); apply(); syncPanel(); toast('已加入剧集白名单'); }); } catch (e) {}
    }

    // ============================================================
    // 10. 启动
    // ============================================================
    function tick() {
        try { apply(); } catch (e) { try { window.__dvmfLastErr = String((e && e.stack) || e); } catch (e2) {} }
    }

    function boot() {
        fixViewport();
        ensureStyle();
        buildPanel();
        registerMenus();
        tick();
        // 站点多为 SPA，播放器迟到 / 换集都要跟进；1.5 秒一次，成本只有属性检查
        setInterval(tick, 1500);
        // 播放器重建 / 换集时补标记；SPA 会大量变动 DOM，这里 500ms 合并一次，不做逐条回调
        try {
            let moAt = 0;
            const mo = new MutationObserver(() => {
                const now = Date.now();
                if (now - moAt < 500) return;
                moAt = now;
                tick();
            });
            mo.observe(document.documentElement || document.body, { childList: true, subtree: true });
        } catch (e) {}
        try { window.addEventListener('orientationchange', () => setTimeout(tick, 260)); } catch (e) {}
        try { window.addEventListener('resize', () => setTimeout(tick, 200)); } catch (e) {}
    }

    // 排查用：控制台里 __dvmfDbg() 能看到当前判定（不影响页面）
    try {
        window.__dvmfDbg = () => ({
            host: HOST, active: active(), enabled: config.enabled, offHost: hostOff(),
            blacklist: readBL(), whitelist: readWL(),
            fullscreen: !!(document.fullscreenElement || document.webkitFullscreenElement),
            password: !!document.querySelector('input[type="password"]'),
            player: curPlayer ? (curPlayer.tagName + '.' + String(curPlayer.className).slice(0, 40)) : null,
            lastErr: window.__dvmfLastErr || null, cfg: JSON.parse(JSON.stringify(config)),
        });
    } catch (e) {}

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot, { once: true });
        // DOM 没就绪前也先把壳子标上，减少首屏 980px 抖动
        try { document.documentElement && document.documentElement.setAttribute('data-dvmf', '1'); } catch (e) {}
    } else {
        boot();
    }
})();
