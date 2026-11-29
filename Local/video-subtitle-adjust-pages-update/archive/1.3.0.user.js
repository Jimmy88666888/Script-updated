// ==UserScript==
// @name         鍦ㄧ嚎瑙嗛瀛楀箷澶栨寕璋冭妭
// @namespace    local.edge-userscripts/video-subtitle-adjust
// @version      1.3.0
// @description  璋冭妭椤甸潰鍐呰棰戝瓧骞曪紙瀛楀彿/棰滆壊/鎻忚竟/鑳屾櫙/浣嶇疆/閫忔槑搴︼級锛涗粎鍦ㄦ湁 video 鐨勯〉闈㈠惎鐢紱鎺掗櫎鎼滅储/绀句氦/閭/缃戦摱/鐧诲綍绛夋晱鎰熺珯銆?// @author       Jackson Smith
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2212%22%20fill%3D%22%231a1a1a%22%2F%3E%3Ctext%20x%3D%2232%22%20y%3D%2242%22%20text-anchor%3D%22middle%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%23f5f5f5%22%20font-family%3D%22system-ui%2Csans-serif%22%3E瀛?3C%2Ftext%3E%3C%2Fsvg%3E
// @match        *://*/*
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-body
// @updateURL    https://jimmy88666888.github.io/Script-updated/scripts/Local/video-subtitle-adjust-pages-update/video-subtitle-adjust-pages-update.user.js
// @downloadURL  https://jimmy88666888.github.io/Script-updated/scripts/Local/video-subtitle-adjust-pages-update/video-subtitle-adjust-pages-update.user.js
// ---------- 鎼滅储 / 闂ㄦ埛锛堥潪瑙嗛锛?----------
// @exclude      *://*.google.com/*
// @exclude      *://google.com/*
// @exclude      *://*.baidu.com/*
// @exclude      *://baidu.com/*
// @exclude      *://*.bing.com/*
// @exclude      *://*.sogou.com/*
// @exclude      *://*.so.com/*
// @exclude      *://*.yahoo.com/*
// @exclude      *://*.duckduckgo.com/*
// ---------- 鐧诲綍 / 璐﹀彿 ----------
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
// @exclude      *://*.instagram.com/*
// @exclude      *://*.twitter.com/*
// @exclude      *://x.com/*
// @exclude      *://*.linkedin.com/*
// ---------- 鏀粯 / 缃戦摱 ----------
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
// ---------- 閭 / 鍔炲叕 ----------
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
// ---------- 寮€鍙?/ 鏂囨。 / 鍏朵粬鏁忔劅 ----------
// @exclude      *://*.github.com/*
// @exclude      *://github.com/*
// @exclude      *://*.gitlab.com/*
// @exclude      *://*.stackoverflow.com/*
// @exclude      *://*.stackexchange.com/*
// @exclude      *://*.wikipedia.org/*
// @exclude      *://*.gov.cn/*
// @exclude      *://*.gov/*
// @exclude      *://*.edu.cn/login*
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
// @exclude      *://*/payment/*
// @exclude      *://*/checkout*
// @exclude      *://*/cashier*
// @exclude      *://*/wallet*
// ==/UserScript==

/*
 * ========== 鏀瑰姩璁板綍 ==========
 * v1.0.0  鍒濈増锛氬瓧鍙?棰滆壊/鎻忚竟/鑳屾櫙/鍨傜洿浣嶇疆/閫忔槑搴︼紱闈㈡澘+蹇嵎閿紱瑕嗙洊 video::cue 涓庡父瑙佸瓧骞?DOM
 * v1.1.0  涓绘祦绔欏疄娴嬩慨澶嶏細B绔?bpx/bili-subtitle-x銆乊ouTube caption-window 琛屽唴鏍峰紡銆佺埍濂囪壓 iqp-subtitle銆? *         浼橀叿 subtitle-container銆佽吘璁?瑗跨摐/閫氱敤鎾斁鍣紱鍘绘帀鏄撹浼ゆ寜閽殑瀹芥硾閫夋嫨鍣紱鍏ㄥ睆/SPA 瀹氭椂鍥炲埛
 * v1.2.0  鏂板銆屼粎鍏ㄥ睆鏃跺惎鐢ㄣ€嶏細寮€鍚悗鍙湪缃戦〉鍏ㄥ睆/鍘熺敓鍏ㄥ睆鏃跺簲鐢ㄥ瓧骞曟牱寮? * v1.3.0  鏀剁揣鏉冮檺锛氭墿澶?@exclude锛堟悳绱?绀句氦/閭/缃戦摱/鍔炲叕/鐧诲綍锛夛紝杩愯鏃舵棤 video 涓嶆敞鍏ワ紝鐧诲綍璺緞鐭矾
 * ==============================
 */

(function () {
    'use strict';

    if (window.top !== window.self) return;

    // 鐧诲綍 / 鏀粯璺緞杩愯鏃剁煭璺紙@exclude 鏃犳硶瑕嗙洊鐨勫姩鎬佽矾鐢憋級
    function isSensitivePath() {
        const p = (location.pathname + location.search).toLowerCase();
        return /\/(login|signin|signup|passport|oauth|authorize|checkout|payment|pay\b|cashier|wallet|2fa|mfa|captcha|reset[-_]?password)/.test(p);
    }
    if (isSensitivePath()) return;

    const STORAGE_KEY = 'video_subtitle_adjust_cfg_v1';
    const STYLE_ID = 'vsa-subtitle-style';
    const PANEL_ID = 'vsa-settings-panel';
    const FAB_ID = 'vsa-fab';

    const DEFAULTS = {
        enabled: true,
        fontSize: 22,          // px
        fontWeight: 600,
        color: '#ffffff',
        strokeColor: '#000000',
        strokeWidth: 1.5,      // px 鎻忚竟寮哄害锛坱ext-shadow 灞傛暟锛?        bgColor: '#000000',
        bgOpacity: 0.45,
        bottom: 12,            // % 璺濆簳閮?        opacity: 1,
        letterSpacing: 0,
        lineHeight: 1.35,
        maxWidth: 90,          // %
        fullscreenOnly: false, // 浠呭叏灞忔椂搴旂敤瀛楀箷鏍峰紡
        fabVisible: true,
        hotkeyPanel: 'Alt+C',
        hotkeyToggle: 'Alt+V',
    };

    let config = loadConfig();
    let panelEl = null;
    let fabEl = null;
    let styleEl = null;
    let observed = false;

    function loadConfig() {
        try {
            const raw = (typeof GM_getValue === 'function' ? GM_getValue(STORAGE_KEY, null) : null)
                || localStorage.getItem(STORAGE_KEY);
            if (!raw) return Object.assign({}, DEFAULTS);
            const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
            return Object.assign({}, DEFAULTS, parsed || {});
        } catch (e) {
            return Object.assign({}, DEFAULTS);
        }
    }

    function saveConfig() {
        const data = JSON.stringify(config);
        try {
            if (typeof GM_setValue === 'function') GM_setValue(STORAGE_KEY, data);
        } catch (e) { /* ignore */ }
        try {
            localStorage.setItem(STORAGE_KEY, data);
        } catch (e) { /* ignore */ }
    }

    function hasVideo() {
        return !!document.querySelector('video');
    }

    function isFullscreen() {
        if (document.fullscreenElement || document.webkitFullscreenElement) return true;
        // 閮ㄥ垎绔欍€岀綉椤靛叏灞忋€嶏紙浼叏灞忥級
        const cls = (document.documentElement.className + ' ' + (document.body && document.body.className || '')).toLowerCase();
        if (/player-full|is-fullscreen|bpx-player-full|web-fullscreen|page-fullscreen|full-mode/.test(cls)) return true;
        // 鎾斁鍣ㄥ鍣ㄥ崰婊¤鍙?        const v = document.querySelector('video');
        if (v) {
            const r = v.getBoundingClientRect();
            if (r.width >= window.innerWidth * 0.95 && r.height >= window.innerHeight * 0.9) return true;
        }
        return false;
    }

    /** 鐢熸垚鍚屾椂瑕嗙洊 ::cue 涓庡父瑙佹挱鏀惧櫒瀛楀箷鑺傜偣鐨?CSS锛堝垎绔欑偣锛岄伩鍏嶈浼ゆ帶浠讹級 */
    function buildCSS() {
        if (!config.enabled) {
            return `/* vsa disabled */`;
        }
        if (config.fullscreenOnly && !isFullscreen()) {
            return `/* vsa idle: fullscreen only */`;
        }

        const fs = Math.max(10, Number(config.fontSize) || 22);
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

        const textProps = `
    font-size: ${fs}px !important;
    font-weight: ${fw} !important;
    color: ${color} !important;
    text-shadow: ${textShadow} !important;
    opacity: ${op} !important;
    line-height: ${lh} !important;
    letter-spacing: ${ls}px !important;
`.trim();

        const boxBg = `
    background: ${bg} !important;
    border-radius: 4px !important;
    padding: 2px 8px !important;
`.trim();

        // 鈥斺€?鍘熺敓 WebVTT 鈥斺€?        const nativeCue = `
video::cue {
    ${textProps}
    background: ${bg} !important;
}
video::-webkit-media-text-track-display {
    font-size: ${fs}px !important;
    max-width: ${maxW}% !important;
}
video::-webkit-media-text-track-container {
    bottom: ${bottom}% !important;
}
`.trim();

        // 鈥斺€?Bilibili锛?024鈥?026 bpx + bili-subtitle-x锛夆€斺€?        const bilibili = `
/* B绔欏瓧骞曞鍣ㄤ綅缃?*/
.bpx-player-subtitle-wrap,
.bpx-player-subtitle-area,
.bpx-player-subtitle-panel,
.bilibili-player-video-subtitle,
.bili-subtitle-x-subtitle-panel {
    bottom: ${bottom}% !important;
    max-width: ${maxW}% !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    width: auto !important;
}
/* B绔欏瓧骞曟枃瀛?*/
.bpx-player-subtitle-panel-text,
.bpx-player-subtitle-panel-text span,
.bilibili-player-video-subtitle span,
span.bili-subtitle-x-subtitle-panel-text,
.bili-subtitle-x-subtitle-panel-text,
.bpx-player-subtitle-wrap span {
    ${textProps}
    ${boxBg}
}
`.trim();

        // 鈥斺€?YouTube锛堥渶鍘嬭繃琛屽唴 style锛夆€斺€?        const youtube = `
.html5-video-player .ytp-caption-window-container {
    pointer-events: none !important;
}
.html5-video-player .ytp-caption-window-bottom,
.html5-video-player .caption-window {
    bottom: ${bottom}% !important;
    margin-bottom: 0 !important;
    max-width: ${maxW}% !important;
}
.html5-video-player .ytp-caption-segment,
.html5-video-player .caption-visual-line,
.html5-video-player .captions-text,
.html5-video-player .captions-text span {
    ${textProps}
    ${boxBg}
}
`.trim();

        // 鈥斺€?鐖卞鑹?/ 浼橀叿 / 鑵捐 / 鑺掓灉 / 瑗跨摐 鈥斺€?        const cnVideo = `
/* 鐖卞鑹?*/
.iqp-subtitle,
.iqp-subtitle span,
[class*="iqp-subtitle"] {
    bottom: ${bottom}% !important;
    max-width: ${maxW}% !important;
    ${textProps}
}
.iqp-subtitle span { ${boxBg} }

/* 浼橀叿 */
.subtitle-container,
.subtitle-container span,
.youku-subtitle,
.youku-subtitle span {
    bottom: ${bottom}% !important;
    max-width: ${maxW}% !important;
    ${textProps}
}
.subtitle-container span,
.youku-subtitle span { ${boxBg} }

/* 鑵捐瑙嗛锛堝父瑙?txp / tp-锛?*/
.txp-subtitles,
.txp-subtitles-container,
.txp-subtitles span,
[class*="txp-subtitle"] {
    bottom: ${bottom}% !important;
    max-width: ${maxW}% !important;
    ${textProps}
}
.txp-subtitles span { ${boxBg} }

/* 鑺掓灉 */
.mgtv-student-player .subtitle,
[class*="mgtv"][class*="subtitle"] span {
    ${textProps}
    ${boxBg}
}

/* 瑗跨摐 / xgplayer */
.xgplayer-subtitle,
.xgplayer-subtitle span,
.xgplayer-texttrack,
.xgplayer-texttrack span {
    bottom: ${bottom}% !important;
    max-width: ${maxW}% !important;
    ${textProps}
}
.xgplayer-subtitle span,
.xgplayer-texttrack span { ${boxBg} }
`.trim();

        // 鈥斺€?閫氱敤寮€婧愭挱鏀惧櫒锛堟敹绐勶紝涓嶇敤 [class*=subtitle] 鎵叏绔欙級鈥斺€?        const players = `
.dplayer-subtitle,
.dplayer-subtitle span,
.vjs-text-track-display,
.vjs-text-track-display .vjs-text-track-cue,
.vjs-text-track-cue > div,
.art-subtitle,
.art-subtitle span,
.plyr__captions,
.plyr__caption {
    ${textProps}
}
.dplayer-subtitle,
.vjs-text-track-display,
.art-subtitle,
.plyr__captions {
    bottom: ${bottom}% !important;
    max-width: ${maxW}% !important;
}
.dplayer-subtitle span,
.vjs-text-track-cue > div,
.art-subtitle span,
.plyr__caption {
    ${boxBg}
}
`.trim();

        return [nativeCue, bilibili, youtube, cnVideo, players].join('\n\n');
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

    function applyStyle() {
        if (!styleEl) {
            styleEl = document.getElementById(STYLE_ID);
            if (!styleEl) {
                styleEl = document.createElement('style');
                styleEl.id = STYLE_ID;
                (document.head || document.documentElement).appendChild(styleEl);
            }
        }
        styleEl.textContent = buildCSS();
        // 鍚屾鏀?video 涓?textTracks 鐨?mode锛堢‘淇濇樉绀猴級
        document.querySelectorAll('video').forEach((v) => {
            try {
                const tracks = v.textTracks;
                if (!tracks) return;
                for (let i = 0; i < tracks.length; i++) {
                    const t = tracks[i];
                    if (t.kind === 'subtitles' || t.kind === 'captions') {
                        if (config.enabled && t.mode === 'disabled') t.mode = 'showing';
                    }
                }
            } catch (e) { /* ignore */ }
        });
    }

    function ensureObserver() {
        if (observed) return;
        observed = true;
        let scheduled = false;
        const mo = new MutationObserver(() => {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                scheduled = false;
                if (hasVideo() || isKnownPlayerPage()) applyStyle();
            });
        });
        mo.observe(document.documentElement, { childList: true, subtree: true });
        document.addEventListener('fullscreenchange', () => {
            setTimeout(applyStyle, 80);
        });
        document.addEventListener('webkitfullscreenchange', () => {
            setTimeout(applyStyle, 80);
        });
        window.addEventListener('resize', () => {
            if (config.fullscreenOnly) setTimeout(applyStyle, 120);
        });
        // SPA 鍒囬泦 / 绔欑偣閲嶇粯瀛楀箷灞傛椂鍥炲埛
        setInterval(() => {
            if (hasVideo() || isKnownPlayerPage()) applyStyle();
        }, 4000);
        // YouTube 绛変細缁欏瓧骞曞啓琛屽唴 font-size锛岃疆璇㈣交閲忕籂姝?        setInterval(() => {
            if (!config.enabled) return;
            document.querySelectorAll('.ytp-caption-segment, .bpx-player-subtitle-panel-text, span.bili-subtitle-x-subtitle-panel-text').forEach((el) => {
                try {
                    if (el.style && el.style.fontSize) el.style.removeProperty('font-size');
                } catch (e) { /* ignore */ }
            });
        }, 1500);
    }

    function isKnownPlayerPage() {
        const h = location.hostname;
        return /youtube\.com|bilibili\.com|iqiyi\.com|youku\.com|v\.qq\.com|mgtv\.com|ixigua\.com|pptv\.com/.test(h);
    }

    // ---------- 闈㈡澘 ----------
    function openPanel() {
        if (panelEl && panelEl.isConnected) {
            panelEl.style.display = panelEl.style.display === 'none' ? 'block' : 'none';
            return;
        }
        panelEl = document.createElement('div');
        panelEl.id = PANEL_ID;
        panelEl.innerHTML = `
            <div class="vsa-hd">
                <span>瀛楀箷璋冭妭</span>
                <button type="button" class="vsa-close" title="鍏抽棴">脳</button>
            </div>
            <div class="vsa-bd">
                <label><input type="checkbox" id="vsa-enabled"> 鍚敤鏍峰紡瑕嗙洊</label>
                <label><input type="checkbox" id="vsa-fullscreenOnly"> 浠呭叏灞忔椂鍚敤</label>

                <label>瀛楀彿 <span id="vsa-fontSize-val">${config.fontSize}</span>px</label>
                <input type="range" id="vsa-fontSize" min="12" max="48" step="1" value="${config.fontSize}">

                <label>璺濆簳閮?<span id="vsa-bottom-val">${config.bottom}</span>%</label>
                <input type="range" id="vsa-bottom" min="0" max="35" step="1" value="${config.bottom}">

                <label>閫忔槑搴?<span id="vsa-opacity-val">${config.opacity}</span></label>
                <input type="range" id="vsa-opacity" min="0.3" max="1" step="0.05" value="${config.opacity}">

                <label>鏂囧瓧棰滆壊</label>
                <input type="color" id="vsa-color" value="${config.color}">

                <label>鎻忚竟棰滆壊</label>
                <input type="color" id="vsa-strokeColor" value="${config.strokeColor}">

                <label>鎻忚竟绮楃粏 <span id="vsa-strokeWidth-val">${config.strokeWidth}</span></label>
                <input type="range" id="vsa-strokeWidth" min="0" max="4" step="0.5" value="${config.strokeWidth}">

                <label>鑳屾櫙鑹?/label>
                <input type="color" id="vsa-bgColor" value="${config.bgColor}">

                <label>鑳屾櫙閫忔槑搴?<span id="vsa-bgOpacity-val">${config.bgOpacity}</span></label>
                <input type="range" id="vsa-bgOpacity" min="0" max="0.9" step="0.05" value="${config.bgOpacity}">

                <label>鏈€澶у搴?<span id="vsa-maxWidth-val">${config.maxWidth}</span>%</label>
                <input type="range" id="vsa-maxWidth" min="40" max="100" step="2" value="${config.maxWidth}">

                <label>瀛楅噸</label>
                <select id="vsa-fontWeight">
                    <option value="400">甯歌</option>
                    <option value="600">涓瓑</option>
                    <option value="700">绮椾綋</option>
                    <option value="900">鐗圭矖</option>
                </select>

                <div class="vsa-actions">
                    <button type="button" id="vsa-reset">鎭㈠榛樿</button>
                    <button type="button" id="vsa-save">淇濆瓨</button>
                </div>
                <p class="vsa-hint">蹇嵎閿細${config.hotkeyPanel} 闈㈡澘 路 ${config.hotkeyToggle} 寮€鍏虫牱寮?br>
                宸查€傞厤锛欱绔?/ YouTube / 鐖卞鑹?/ 浼橀叿 / 鑵捐 / 鑺掓灉 / 瑗跨摐鍙?DPlayer路Video.js 绛夈€?br>纭瓧骞曘€丏RM/canvas 缁樺埗瀛楀箷鏃犳硶璋冭妭銆?/p>
            </div>
        `;
        document.documentElement.appendChild(panelEl);

        const st = document.createElement('style');
        st.textContent = `
#${PANEL_ID} {
    position: fixed; z-index: 2147483646; right: 16px; bottom: 72px;
    width: min(320px, calc(100vw - 24px));
    max-height: min(78vh, 640px); overflow: auto;
    background: rgba(22,22,24,0.96); color: #f2f2f2;
    border: 1px solid rgba(255,255,255,0.12); border-radius: 12px;
    box-shadow: 0 12px 40px rgba(0,0,0,0.45);
    font: 13px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif;
}
#${PANEL_ID} .vsa-hd {
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 12px; border-bottom: 1px solid rgba(255,255,255,0.08);
    font-weight: 700; position: sticky; top: 0; background: inherit;
}
#${PANEL_ID} .vsa-close {
    border: 0; background: transparent; color: #aaa; font-size: 20px; cursor: pointer; line-height: 1;
}
#${PANEL_ID} .vsa-bd { padding: 10px 12px 14px; display: flex; flex-direction: column; gap: 6px; }
#${PANEL_ID} label { display: flex; align-items: center; gap: 6px; color: #ddd; }
#${PANEL_ID} input[type="range"] { width: 100%; }
#${PANEL_ID} input[type="color"] { width: 100%; height: 32px; border: 0; background: transparent; }
#${PANEL_ID} select { width: 100%; padding: 6px; border-radius: 6px; border: 1px solid #444; background: #111; color: #eee; }
#${PANEL_ID} .vsa-actions { display: flex; gap: 8px; margin-top: 8px; }
#${PANEL_ID} .vsa-actions button {
    flex: 1; padding: 8px; border-radius: 8px; border: 0; cursor: pointer; font-weight: 600;
}
#${PANEL_ID} #vsa-save { background: #3b82f6; color: #fff; }
#${PANEL_ID} #vsa-reset { background: #333; color: #eee; }
#${PANEL_ID} .vsa-hint { margin: 8px 0 0; color: #888; font-size: 11px; }
`;
        document.head.appendChild(st);

        panelEl.querySelector('.vsa-close').onclick = () => { panelEl.style.display = 'none'; };
        panelEl.querySelector('#vsa-enabled').checked = !!config.enabled;
        panelEl.querySelector('#vsa-fontWeight').value = String(config.fontWeight || 600);

        const bindRange = (id, key, parse = (v) => parseFloat(v)) => {
            const el = panelEl.querySelector('#' + id);
            const val = panelEl.querySelector('#' + id + '-val');
            el.oninput = () => {
                config[key] = parse(el.value);
                if (val) val.textContent = config[key];
                applyStyle();
            };
        };
        bindRange('vsa-fontSize', 'fontSize', (v) => parseInt(v, 10));
        bindRange('vsa-bottom', 'bottom', (v) => parseInt(v, 10));
        bindRange('vsa-opacity', 'opacity');
        bindRange('vsa-strokeWidth', 'strokeWidth');
        bindRange('vsa-bgOpacity', 'bgOpacity');
        bindRange('vsa-maxWidth', 'maxWidth', (v) => parseInt(v, 10));

        panelEl.querySelector('#vsa-enabled').onchange = (e) => {
            config.enabled = e.target.checked;
            applyStyle();
        };
        const fsOnly = panelEl.querySelector('#vsa-fullscreenOnly');
        if (fsOnly) {
            fsOnly.checked = !!config.fullscreenOnly;
            fsOnly.onchange = (e) => {
                config.fullscreenOnly = e.target.checked;
                applyStyle();
            };
        }
        panelEl.querySelector('#vsa-color').oninput = (e) => { config.color = e.target.value; applyStyle(); };
        panelEl.querySelector('#vsa-strokeColor').oninput = (e) => { config.strokeColor = e.target.value; applyStyle(); };
        panelEl.querySelector('#vsa-bgColor').oninput = (e) => { config.bgColor = e.target.value; applyStyle(); };
        panelEl.querySelector('#vsa-fontWeight').onchange = (e) => {
            config.fontWeight = parseInt(e.target.value, 10);
            applyStyle();
        };
        panelEl.querySelector('#vsa-save').onclick = () => {
            saveConfig();
            toast('宸蹭繚瀛?);
        };
        panelEl.querySelector('#vsa-reset').onclick = () => {
            config = Object.assign({}, DEFAULTS);
            saveConfig();
            panelEl.remove();
            panelEl = null;
            applyStyle();
            openPanel();
            toast('宸叉仮澶嶉粯璁?);
        };
    }

    function toast(msg) {
        let t = document.getElementById('vsa-toast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'vsa-toast';
            t.style.cssText = 'position:fixed;left:50%;bottom:24%;transform:translateX(-50%);z-index:2147483647;background:rgba(0,0,0,.8);color:#fff;padding:8px 14px;border-radius:8px;font:13px system-ui;pointer-events:none;';
            document.documentElement.appendChild(t);
        }
        t.textContent = msg;
        t.style.opacity = '1';
        clearTimeout(t._tm);
        t._tm = setTimeout(() => { t.style.opacity = '0'; }, 1200);
    }

    function ensureFab() {
        if (!config.fabVisible) return;
        if (fabEl && fabEl.isConnected) return;
        fabEl = document.createElement('button');
        fabEl.id = FAB_ID;
        fabEl.type = 'button';
        fabEl.title = '瀛楀箷璋冭妭';
        fabEl.textContent = '瀛?;
        fabEl.style.cssText = [
            'position:fixed', 'right:14px', 'bottom:14px', 'z-index:2147483645',
            'width:42px', 'height:42px', 'border-radius:50%', 'border:0',
            'background:#1a1a1a', 'color:#f5f5f5', 'font-weight:700', 'font-size:16px',
            'cursor:pointer', 'box-shadow:0 4px 16px rgba(0,0,0,.35)',
            'opacity:0.75',
        ].join(';');
        fabEl.onmouseenter = () => { fabEl.style.opacity = '1'; };
        fabEl.onmouseleave = () => { fabEl.style.opacity = '0.75'; };
        fabEl.onclick = () => openPanel();
        document.documentElement.appendChild(fabEl);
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
        if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
        const combo = parseHotkey(e);
        if (combo === config.hotkeyPanel) {
            e.preventDefault();
            openPanel();
        } else if (combo === config.hotkeyToggle) {
            e.preventDefault();
            config.enabled = !config.enabled;
            saveConfig();
            applyStyle();
            toast(config.enabled ? '瀛楀箷鏍峰紡宸插紑鍚? : '瀛楀箷鏍峰紡宸插叧闂?);
        }
    }

    function bootWhenVideo() {
        applyStyle();
        ensureObserver();
        ensureFab();
        document.addEventListener('keydown', onKey, true);
        if (typeof GM_registerMenuCommand === 'function') {
            GM_registerMenuCommand('鎵撳紑瀛楀箷璋冭妭闈㈡澘', () => openPanel());
            GM_registerMenuCommand('寮€鍏冲瓧骞曟牱寮?, () => {
                config.enabled = !config.enabled;
                saveConfig();
                applyStyle();
            });
        }
        setTimeout(applyStyle, 1000);
        setTimeout(applyStyle, 3000);
    }

    // 鏃?video 鐨勯〉闈笉娉ㄥ叆锛涘凡鐭ヨ棰戠珯鎴栫◢鍚庡嚭鐜?video 鍐嶅惎鐢?    function tryBoot() {
        if (isSensitivePath()) return;
        if (hasVideo() || isKnownPlayerPage()) {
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
            if (tryBoot() || tries > 15) clearInterval(t); // 绾?15s 鍐呯瓑鍒?video
        }, 1000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
