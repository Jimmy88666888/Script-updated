// ==UserScript==
// @name         鍦ㄧ嚎瑙嗛瀛楀箷澶栨寕璋冭妭
// @namespace    local.edge-userscripts/video-subtitle-adjust
// @version      1.3.7
// @description  璋冭妭椤甸潰鍐呰棰戝瓧骞曪紙瀛楀彿/棰滆壊/鎻忚竟/鑳屾櫙/浣嶇疆/閫忔槑搴︼級锛涗粎鍦ㄦ湁 video 鐨勯〉闈㈠惎鐢紱鎺掗櫎鎼滅储/绀句氦/閭/缃戦摱/鐧诲綍绛夋晱鎰熺珯銆?// @author       Jackson Smith
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2212%22%20fill%3D%22%231a1a1a%22%2F%3E%3Ctext%20x%3D%2232%22%20y%3D%2242%22%20text-anchor%3D%22middle%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%23f5f5f5%22%20font-family%3D%22system-ui%2Csans-serif%22%3E瀛?3C%2Ftext%3E%3C%2Fsvg%3E
// @match        *://*/*
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @connect      *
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
 * v1.3.1  淇鐖卞鑹哄瓧骞曚笉鏄剧ず锛氭枃鏈牱寮忎笌鍑犱綍瀹氫綅鍒嗙锛屼笉鍐嶅鏁存５ iqp-subtitle 瀛愭爲缁熶竴璁?bottom/opacity
 *         锛堢埗瀛愬眰鍋忕Щ鍙犲姞銆侀€愯閫忔槑搴﹁寮哄埗涓?1 瀵艰嚧澶氳閲嶅彔浜掔浉閬尅锛夛紱鏀逛负鍙鏈€澶栧眰瀛楀箷灞傛寜 px 绮剧‘鏂藉姞锛? *         骞舵帓闄ゆ帶鍒舵爮鎸夐挳/瀛楀箷鑿滃崟/璁剧疆闈㈡澘绛?UI锛涘叏灞忔椂闈㈡澘涓庢偓娴寜閽Щ鍏ュ叏灞忓鍣紝閬垮厤鍘熺敓鍏ㄥ睆涓嬩笉鏄剧ず
 * v1.3.2  闈㈡澘椤堕儴鏂板寮€鍚姸鎬佸窘鏍囷紙寮€/鍏?+ 浠呭叏灞忔彁绀猴紝闅忓嬀閫夋涓?Alt+V 瀹炴椂鍒锋柊锛夛紱
 *         鎮诞鍏ュ彛鏀瑰埌鍙充笂瑙掞紙璺濋《 20px锛夊苟鎹㈡垚姗欌啋绮夆啋绱笎鍙樺浘鏍囷紱闈㈡澘鏀逛负璐村彸涓婅灞曞紑锛涘瓧鍙蜂笂闄?48 鈫?70
 * v1.3.3  瀛楀彿涓婇檺 70 鈫?100锛堥潰鏉挎粦鍧椾笌鏍峰紡鐢熸垚涓ゅ鍚屾澶圭揣锛夛紝浠ョ敤鎴风矘璐寸殑 1.3.2 鍏ㄦ枃涓哄熀鍑嗗悎鍏ワ紝鏈垹鏀瑰叾瀹冮€昏緫
 * v1.3.4  鎮诞鍥炬爣鍐嶄笅绉?20px锛坱op 20 鈫?40锛夛紝闈㈡澘璺熼殢绉诲埌 92px锛涘悗鍔犵殑鐘舵€佹樉绀哄苟鍏ュ師鏈夈€屽惎鐢ㄦ牱寮忚鐩栥€嶈缃锛? *         浣滀负琛屽唴鐘舵€?pill锛屼笉鍐嶅崟鐙崰涓€鏉★紝鍏跺畠璁剧疆椤归『搴忎笉鍙? * v1.3.5  鏂板銆屾湰鍦板鎸傚瓧骞曘€嶏細闈㈡澘閲岄€夋湰鍦?.srt/.vtt/.ass/.ssa 鍗冲彔鍔犳樉绀猴紝鏍峰紡涓庣珯鐐瑰瓧骞曞悓涓€鍙ｅ緞
 *         锛堝瓧鍙?棰滆壊/鎻忚竟/鑳屾櫙/浣嶇疆/閫忔槑搴﹀叏閮ㄥ鐢級锛岃嚜鍔ㄨ瘑鍒?UTF-8 涓?GBK锛涘彲涓€閿竻闄わ紝鍒囬泦/鍏ㄥ睆璺熼殢
 * v1.3.6  闈㈡澘鏂板銆屽湪绾垮瓧骞曘€嶏細鎸夐〉闈㈡爣棰樿瘑鍒綋鍓嶅墽鍚?闆嗘暟锛屼竴閿墦寮€瀛楀箷搴撀稴ubHD路OpenSubtitles 鎼滅储椤碉紱
 *         鏀寔绮樿创瀛楀箷鐩撮摼锛?srt/.vtt/.ass锛屾垨 .zip/.gz 鑷姩瑙ｅ寘锛夎法绔欐媺鍙栧苟鐩存帴鎸傝浇锛岄渶 GM_xmlhttpRequest
 * v1.3.7  鎺ュ叆 OpenSubtitles 瀹樻柟 API锛氶潰鏉垮唴濉?API Key锛堝彧瀛樻湰鏈猴紝涓嶅啓杩涜剼鏈級锛屾悳绱㈠悗鍒楀嚭鍙€夊瓧骞曟潯鐩紝
 *         鐐广€屼笅杞姐€嶇洿鎺ユ媺鍙栨寕杞斤紱璇锋眰鍥哄畾甯﹁嚜瀹氫箟 User-Agent锛堢己 UA 浼氳 Kong 鎷︽垚 403 blocked锛? * ==============================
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
        subQuery: '',          // 涓婃鎼滅储鐢ㄧ殑鍓у悕锛涚暀绌哄垯姣忔鎸夐〉闈㈡爣棰樿嚜鍔ㄨ瘑鍒?        searchSite: 'zimuku',  // zimuku / subhd / opensubtitles
        osApiKey: '',          // OpenSubtitles API Key锛氬彧瀛樻湰鏈猴紙GM/鏈湴瀛樺偍锛夛紝涓嶅啓杩涜剼鏈?    };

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

    /** 鎶婇潰鏉块厤缃姌绠楁垚涓€缁勬牱寮忓€硷細绔欑偣瀛楀箷涓庢湰鍦板鎸傚瓧骞曞叡鐢ㄥ悓涓€濂楀彛寰?*/
    function styleVars() {
        const fs = Math.max(10, Math.min(100, Number(config.fontSize) || 22));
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

    /** 鐢熸垚鍚屾椂瑕嗙洊 ::cue 涓庡父瑙佹挱鏀惧櫒瀛楀箷鑺傜偣鐨?CSS锛堝垎绔欑偣锛岄伩鍏嶈浼ゆ帶浠讹級 */
    function buildCSS() {
        const { fs, fw, color, textShadow, bg, bottom, op, ls, lh, maxW } = styleVars();

        // 鏈湴澶栨寕瀛楀箷瑕嗙洊灞傦細鐙珛浜庣珯鐐瑰瓧骞曪紝鏍峰紡涓庢湰鑴氭湰鍚屼竴鍙ｅ緞锛涘叧闂牱寮忚鐩栨椂涔熶繚鐣欏彲璇?        const localSub = `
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
    opacity: ${op} !important;
    line-height: ${lh} !important;
    letter-spacing: ${ls}px !important;
    background: ${bg} !important;
    border-radius: 4px !important;
    padding: 2px 8px !important;
}
`.trim();

        if (!config.enabled) {
            return `/* vsa disabled */\n\n${localSub}`;
        }
        if (config.fullscreenOnly && !isFullscreen()) {
            return `/* vsa idle: fullscreen only */\n\n${localSub}`;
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

        // 鏂囨湰鎺掔増锛堜笉鍚?opacity锛氶€愯閫忔槑搴︾敱鎾斁鍣ㄨ嚜宸辨帶鍒讹紝寮哄埗瑕嗙洊浼氳澶氳鍚屾椂鏄剧ず/浜掔浉閬尅锛?        const textTypo = `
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

        // 鈥斺€?鐖卞鑹?鈥斺€?        // 瀹氫綅涓庢暣浣撻€忔槑搴︾敱 tuneIqiyi() 鎸夈€屾渶澶栧眰瀛楀箷灞傘€嶇敤鍐呰仈鏍峰紡鏂藉姞锛氭棫鍐欐硶瀵规暣妫?iqp-subtitle
        // 瀛愭爲缁熶竴璁?bottom/opacity锛岀埗瀛愬眰鍋忕Щ浼氬彔鍔犮€侀€愯 opacity 琚己鍒朵负 1 瀵艰嚧澶氳鍙犲湪涓€璧蜂簰鐩?        // 閬尅锛堣〃鐜颁负瀛楀箷鐪嬩笉瑙?涓嶆樉绀猴級锛岃繕浼氳浼ゆ帶鍒舵爮閲岀殑瀛楀箷鎸夐挳銆傝繖閲屽彧鍋氭枃鏈帓鐗堬紝涓斿彧鍛戒腑鏂囨湰鑺傜偣銆?        const iqGuard = ':not(button):not([class*="btn"]):not([class*="menu"]):not([class*="panel"]):not([class*="setting"])';
        const iqiyi = `
[data-vsa-iq],
[data-vsa-iq] span,
[data-vsa-iq] p,
[data-vsa-iq] strong,
[data-vsa-iq] em,
.iqp-subtitle-text,
.iqp-subtitle-text span,
.iqp-subtitle-text p,
.iqp-subtitle${iqGuard} span,
.iqp-subtitle${iqGuard} p {
    ${textTypo}
}
[data-vsa-iq] span,
[data-vsa-iq] p,
.iqp-subtitle-text,
.iqp-subtitle-text span,
.iqp-subtitle${iqGuard} span {
    ${boxBg}
}
`.trim();

        // 鈥斺€?浼橀叿 / 鑵捐 / 鑺掓灉 / 瑗跨摐 鈥斺€?        const cnVideo = `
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

        return [nativeCue, bilibili, youtube, iqiyi, cnVideo, players].join('\n\n');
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

    // ---------- 鐖卞鑹哄瓧骞曞眰绮剧粏閫傞厤 ----------
    const IQ_UI_RE = /(btn|button|menu|setting|switch|select|slider|icon|logo|tip|popup|list|control)/i;

    function iqiyiCandidates(selector) {
        const out = [];
        document.querySelectorAll(selector).forEach((el) => {
            const cls = String(el.className || '');
            if (!cls || IQ_UI_RE.test(cls)) return;
            if (el.tagName === 'BUTTON') return;
            if (el.closest('button, a[href], [role="button"], [class*="btn"], [class*="menu"], [class*="setting"]')) return;
            out.push(el);
        });
        // 鍙繚鐣欐渶澶栧眰锛氱埗瀛愬眰鍚勮涓€娆?bottom 浼氳浣嶇疆鍙犲姞鍋忕Щ
        return out.filter((el) => !out.some((o) => o !== el && o.contains(el)));
    }

    /** 鐖卞鑹哄瓧骞曞眰锛氫紭鍏?iqp-subtitle锛屾壘涓嶅埌鍐嶉€€鍥炲悕瀛楀惈 subtitle 鐨勫厓绱狅紙閮芥帓闄ゆ帶鍒舵爮/鑿滃崟/璁剧疆绛?UI锛?*/
    function findIqiyiLayer() {
        if (!/(^|\.)iqiyi\.com$/i.test(location.hostname)) return null;
        const list = iqiyiCandidates('[class*="iqp-subtitle"]');
        if (list.length) return list[0];
        return iqiyiCandidates('[class*="subtitle"]')[0] || null;
    }

    function clearIqiyi() {
        document.querySelectorAll('[data-vsa-iq]').forEach((el) => {
            el.removeAttribute('data-vsa-iq');
            ['bottom', 'top', 'max-width', 'opacity'].forEach((p) => el.style.removeProperty(p));
        });
    }

    /** 鍙粰銆屽瓧骞曟枃鏈眰銆嶅畾浣嶏紙px锛夛紱閾烘弧鎾斁鍣ㄧ殑閬僵灞備笉鍔紱閫忔槑搴﹀彧鍦ㄧ敤鎴疯皟浣庢椂鎵嶆柦鍔狅紝淇濈暀鎾斁鍣ㄨ嚜韬殑閫愯娣″叆娣″嚭 */
    function tuneIqiyi() {
        const layer = findIqiyiLayer();
        if (!layer) return;
        const cs = getComputedStyle(layer);
        if (cs.position !== 'absolute' && cs.position !== 'fixed') return; // 闈炲畾浣嶅眰涓嶇‖鏀癸紝浜ょ粰 CSS 鎺掔増
        const host = layer.offsetParent || layer.parentElement || document.body;
        const hostH = Math.round(host.getBoundingClientRect().height) || window.innerHeight;
        const layerH = layer.getBoundingClientRect().height || parseFloat(cs.height) || 0;
        if (layerH > hostH * 0.5) return; // 鍏ㄥ睆閬僵灞傦細涓嶇洿鎺ュ畾浣嶏紝浜ょ粰鍏跺唴閮ㄦ枃鏈厓绱?        // 鎹㈠眰锛堝垏闆?杩涘嚭鍏ㄥ睆閲嶅缓 DOM锛夋椂娓呮帀鏃у眰娈嬬暀鐨勫唴鑱旀牱寮?        document.querySelectorAll('[data-vsa-iq]').forEach((el) => {
            if (el === layer) return;
            el.removeAttribute('data-vsa-iq');
            ['bottom', 'top', 'max-width', 'opacity'].forEach((p) => el.style.removeProperty(p));
        });
        layer.setAttribute('data-vsa-iq', '1');
        const bottom = Math.max(0, Math.min(40, Number(config.bottom) || 0));
        const maxW = Math.max(40, Math.min(100, Number(config.maxWidth) || 90));
        const op = Math.max(0.2, Math.min(1, Number(config.opacity) || 1));
        layer.style.setProperty('bottom', Math.round((hostH * bottom) / 100) + 'px', 'important');
        layer.style.setProperty('max-width', maxW + '%', 'important');
        if (op < 1) layer.style.setProperty('opacity', String(op), 'important');
        else layer.style.removeProperty('opacity');
        if (cs.top !== 'auto') layer.style.setProperty('top', 'auto', 'important');
    }

    /** 鍘熺敓鍏ㄥ睆鏃堕潰鏉?鎮诞鎸夐挳/toast 蹇呴』鍦ㄥ叏灞忓鍣ㄥ唴鎵嶅彲瑙侊紙video 鍏冪礌涓嶆覆鏌撳瓙鑺傜偣锛岃烦杩囷級 */
    function syncToFullscreen() {
        const root = document.fullscreenElement || document.webkitFullscreenElement;
        const host = (root && root.tagName !== 'VIDEO') ? root : document.documentElement;
        [fabEl, panelEl, document.getElementById('vsa-toast')].forEach((el) => {
            if (!el || !el.isConnected || el.parentElement === host) return;
            try { host.appendChild(el); } catch (e) { /* ignore */ }
        });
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
        // 鐖卞鑹猴細瀛楀箷灞傚畾浣?閫忔槑搴︾敤鍐呰仈鏍峰紡绮剧‘鏂藉姞锛涘叧闂垨闈炲叏灞忔椂娓呮帀锛岄伩鍏嶆畫鐣欒鐩?        try {
            if (config.enabled && !(config.fullscreenOnly && !isFullscreen())) tuneIqiyi();
            else clearIqiyi();
        } catch (e) { /* ignore */ }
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
        // 鎾斁鍣ㄩ噸缁樺彲鑳芥惉璧版敞鍏ョ殑鎸夐挳/闈㈡澘锛氬厹搴曢噸寤猴紝骞惰窡闅忓叏灞忓鍣?        try { ensureFab(); syncToFullscreen(); } catch (e) { /* ignore */ }
        // 鏈湴澶栨寕瀛楀箷瑕嗙洊灞傝窡闅忚棰戜綅缃紙鍒囬泦 / 杩涘嚭鍏ㄥ睆 / resize 閮戒細璧拌繖閲岋級
        try { repositionLocal(); } catch (e) { /* ignore */ }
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

    // ---------- 鍦ㄧ嚎瀛楀箷 ----------
    // 瀛楀箷绔欐病鏈夊叕寮€鏃犻棬妲?API锛岃法绔欐悳绱㈤〉鍙兘鐢辨祻瑙堝櫒鎵撳紑锛涜剼鏈礋璐ｃ€岃瘑鍒墽鍚?鈫?鎵撳紑鎼滅储 鈫?鐩撮摼鎷夊彇骞舵寕杞姐€?    const SUB_SITES = {
        zimuku: { name: '瀛楀箷搴?, url: (q) => 'https://www.zimuku.org/search?q=' + encodeURIComponent(q) },
        subhd: { name: 'SubHD', url: (q) => 'https://subhd.tv/search/' + encodeURIComponent(q) },
        opensubtitles: { name: 'OpenSubtitles', url: (q) => 'https://www.opensubtitles.com/zh-CN/search?q=' + encodeURIComponent(q) },
    };

    /** 浠庨〉闈㈡爣棰樼寽褰撳墠鍓у悕涓庨泦鏁帮細銆婄媯椋欍€嬬03闆?/ S01E03 / EP03 */
    function detectEpisodeQuery() {
        const title = (document.title || '').trim();
        const book = title.match(/銆?[^銆媇{1,40})銆?);
        let name = book ? book[1].trim() : '';
        if (!name) {
            const parts = title.split(/\s*[-_|锝淽\s*/).filter((s) => s && s.length > 1);
            name = parts.length ? parts.slice().sort((a, b) => b.length - a.length)[0] : title;
        }
        name = name.replace(/[銆娿€媇/g, '')
            .replace(/\s*(鍦ㄧ嚎瑙傜湅|鍏ㄩ泦|楂樻竻|鍏嶈垂|瀹屾暣鐗坾绗琝s*\d+\s*[闆嗚瘽瑭辨湡]).*$/, '')
            .trim();
        const m = title.match(/绗琝s*(\d+)\s*[闆嗚瘽瑭辨湡]/)
            || title.match(/S\d{1,2}E(\d{1,3})/i)
            || title.match(/\bE(?:P)?\s*(\d{1,4})\b/i);
        return { name, ep: m ? m[1] : '' };
    }

    /** 浠?zip 閲屽彇浣撶Н鏈€澶х殑瀛楀箷鏂囦欢锛堟鐗囧瓧骞曢€氬父鏈€澶э紝鍙伩寮€璇存槑/骞垮憡 txt锛?*/
    async function unzipSubtitle(buf) {
        const u8 = new Uint8Array(buf);
        if (!(u8[0] === 0x50 && u8[1] === 0x4b)) return null;
        const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
        // 浠庡熬閮ㄥ線鍓嶆壘 EOCD锛屽吋瀹瑰帇缂╁寘娉ㄩ噴瀛楁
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
        if (hit.method !== 8) return null; // 鍙鐞?store / deflate锛屽叾瀹冨帇缂╃畻娉曚笉鏀寔
        const plain = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        const out = new Uint8Array(await new Response(plain).arrayBuffer());
        return { name: hit.name, buffer: out };
    }

    /** 鐩撮摼鎷夊彇锛氱函鏂囨湰 / gzip / zip 閮借兘澶勭悊锛屾垚鍔熷悗鐩存帴鎸傝浇鍒板綋鍓嶈棰?*/
    function fetchSubtitleFromUrl(url, hintName, done) {
        if (typeof GM_xmlhttpRequest !== 'function') {
            toast('褰撳墠绠＄悊鍣ㄦ湭寮€鏀捐法绔欒姹傦紝璇锋敼鐢ㄣ€屾湰鍦板鎸傚瓧骞曘€嶉€夋枃浠?);
            if (done) done();
            return;
        }
        toast('姝ｅ湪鑾峰彇瀛楀箷鈥?);
        GM_xmlhttpRequest({
            method: 'GET',
            url,
            responseType: 'arraybuffer',
            timeout: 20000,
            onload: async (res) => {
                try {
                    if (res.status >= 400) { toast('涓嬭浇澶辫触锛欻TTP ' + res.status); return; }
                    let data = res.response;
                    let name = hintName || decodeURIComponent((url.split('/').pop() || '鍦ㄧ嚎瀛楀箷').split('?')[0]);
                    const u8 = new Uint8Array(data);
                    if (u8[0] === 0x50 && u8[1] === 0x4b) {
                        const z = await unzipSubtitle(data);
                        if (!z) { toast('鍘嬬缉鍖呴噷娌℃壘鍒板瓧骞曟枃浠?); return; }
                        data = z.buffer;
                        name = (z.name.split('/').pop() || name);
                    } else if (u8[0] === 0x1f && u8[1] === 0x8b) {
                        const plain = new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'));
                        data = await new Response(plain).arrayBuffer();
                    }
                    const cues = parseSubtitle(decodeSubtitleBuffer(data));
                    if (!cues.length) { toast('娌¤В鏋愬埌瀛楀箷鏉＄洰'); return; }
                    setLocalCues(cues, name);
                    toast('宸插姞杞?' + cues.length + ' 鏉″瓧骞?);
                } catch (e) {
                    toast('瀛楀箷瑙ｆ瀽澶辫触');
                } finally {
                    if (done) done();
                }
            },
            onerror: () => { toast('涓嬭浇澶辫触锛氱綉缁滄垨绔欑偣闄愬埗'); if (done) done(); },
            ontimeout: () => { toast('涓嬭浇瓒呮椂'); if (done) done(); },
        });
    }

    // ---------- OpenSubtitles 瀹樻柟 API ----------
    const OS_API = 'https://api.opensubtitles.com/api/v1';
    const OS_UA = 'SubtitleAdjust v1.3.7';

    function osReady() {
        if (typeof GM_xmlhttpRequest !== 'function') { toast('褰撳墠绠＄悊鍣ㄦ湭寮€鏀捐法绔欒姹?); return false; }
        if (!String(config.osApiKey || '').trim()) { toast('鍏堝湪闈㈡澘閲屽～ OpenSubtitles API Key'); return false; }
        return true;
    }

    /** 缁熶竴璧?GM_xmlhttpRequest锛氬繀椤诲甫 Api-Key锛屼笖蹇呴』甯﹁嚜瀹氫箟 User-Agent锛堢己 UA 浼氳 Kong 鎷︽垚 403 blocked锛?*/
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
            onerror: () => onFail('缃戠粶閿欒鎴栬绔欑偣鎷︽埅'),
            ontimeout: () => onFail('璇锋眰瓒呮椂'),
        });
    }

    function osSearch(panel, query) {
        if (!osReady()) return;
        toast('姝ｅ湪鎼滅储 OpenSubtitles鈥?);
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
                    name: f.file_name || '(鏈懡鍚?',
                    lang: a.language || '',
                    dl: a.download_count || 0,
                    release: a.release || (a.feature_details && a.feature_details.title) || '',
                });
            });
            renderOsList(panel, rows);
            toast(rows.length ? '鎵惧埌 ' + rows.length + ' 鏉″瓧骞? : '娌℃湁鎼滃埌瀛楀箷');
        }, (msg) => toast('鎼滅储澶辫触锛? + msg));
    }

    /** 鍙覆鏌撴枃鏈敤 textContent锛岄伩鍏嶆枃浠跺悕閲岀殑灏栨嫭鍙疯褰?HTML 瑙ｆ瀽 */
    function renderOsList(panel, rows) {
        if (!panel || !panel.isConnected) return;
        const box = panel.querySelector('#vsa-oslist');
        if (!box) return;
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
            btn.textContent = '涓嬭浇';
            btn.onclick = () => {
                btn.disabled = true;
                btn.textContent = '鈥?;
                osDownload(panel, r, () => { btn.disabled = false; btn.textContent = '涓嬭浇'; });
            };
            line.appendChild(label);
            line.appendChild(btn);
            const meta = document.createElement('span');
            meta.className = 'vsa-osmeta';
            meta.textContent = r.lang + ' 路 ' + r.dl + ' 娆′笅杞? + (r.release ? ' 路 ' + r.release : '');
            item.appendChild(line);
            item.appendChild(meta);
            box.appendChild(item);
        });
    }

    function osDownload(panel, row, done) {
        toast('鐢宠涓嬭浇閾炬帴鈥?);
        osRequest('POST', '/download', { file_id: row.fileId }, (json) => {
            const link = json.link || (json.data && json.data.link);
            if (!link) { toast('娌℃嬁鍒颁笅杞藉湴鍧€'); if (done) done(); return; }
            const remain = json.remaining;
            fetchSubtitleFromUrl(link, row.name, () => {
                if (typeof remain === 'number') toast('宸插姞杞斤紝浠婃棩鍓╀綑 ' + remain + ' 娆?);
                if (done) done();
            });
        }, (msg) => { toast('涓嬭浇澶辫触锛? + msg); if (done) done(); });
    }

    // ---------- 鏈湴澶栨寕瀛楀箷 ----------
    // 瀛楀箷鐢辫剼鏈嚜宸辨覆鏌擄紝涓嶅啓杩?<track>锛屽洜姝や笉鍙楃珯鐐瑰瓧骞曞紑鍏炽€丏RM 闄愬埗
    let localCues = [];   // [{ s, e, t }]
    let localName = '';
    let localEl = null;
    let localRaf = 0;
    let localKey = '';

    /** 浼樺厛 UTF-8锛涘嚭鐜版浛鎹㈠瓧绗﹁鏄庡鏄?GBK/GB18030 瀛楀箷锛屽啀鍥為€€涓€娆?*/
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

    /** 00:00:01,000 / 00:00:01.000 / 0:00:01.00 鈫?绉?*/
    function parseCueTime(v) {
        const m = String(v || '').trim().match(/^(\d+):(\d{1,2}):(\d{1,2})[.,](\d{1,3})$/);
        if (!m) return NaN;
        return (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) + Number('0.' + m[4]);
    }

    /** 瑙ｆ瀽 SRT / WebVTT / ASS(SSA) 鈫?[{s,e,t}]锛屾寜寮€濮嬫椂闂存帓搴?*/
    function parseSubtitle(text) {
        const src = String(text || '').replace(/\r\n?/g, '\n');
        const cues = [];
        if (/\[Events\]/i.test(src) && /^Dialogue:/mi.test(src)) {
            // 鈥斺€?ASS / SSA 鈥斺€?            let idx = { start: 1, end: 2, text: 9 };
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
            // 鈥斺€?SRT / WebVTT锛堟寜绌鸿鍒嗗潡锛屽潡鍐呮壘 --> 琛岋級鈥斺€?            src.split(/\n{2,}/).forEach((block) => {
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

    /** 瑕嗙洊灞傚榻愯棰戠敾闈紱鍘熺敓鍏ㄥ睆鏃舵寕杩涘叏灞忓鍣紝鍚﹀垯閭ｅ眰涓嶄細娓叉煋 */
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

    function localTick() {
        localRaf = 0;
        const video = document.querySelector('video');
        if (!video || !localCues.length) { hideLocal(); return; }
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
            const key = active.s + '|' + active.e + '|' + active.t;
            if (key !== localKey) {
                line.textContent = active.t;
                localKey = key;
            }
            layer.style.display = 'block';
        } else {
            hideLocal();
        }
        if (!video.paused) localRaf = requestAnimationFrame(localTick);
    }

    function bindLocalVideo(video) {
        if (!video || video.__vsaLocalBound) return;
        video.__vsaLocalBound = true;
        ['play', 'seeked', 'timeupdate', 'loadedmetadata'].forEach((ev) => {
            video.addEventListener(ev, () => {
                if (localCues.length && !localRaf) localRaf = requestAnimationFrame(localTick);
            });
        });
    }

    function repositionLocal() {
        if (!localCues.length) return;
        const video = document.querySelector('video');
        if (!video) { hideLocal(); return; }
        bindLocalVideo(video);
        ensureLocalLayer(video);
        localTick();
    }

    function setLocalCues(cues, name) {
        localCues = cues || [];
        localName = name || '';
        localKey = '';
        if (localRaf) { cancelAnimationFrame(localRaf); localRaf = 0; }
        if (!localCues.length) { hideLocal(); refreshPanelSubstatus(); return; }
        const video = document.querySelector('video');
        if (video) bindLocalVideo(video);
        localTick();
        refreshPanelSubstatus();
    }

    function clearLocalSub() {
        localCues = [];
        localName = '';
        localKey = '';
        if (localRaf) { cancelAnimationFrame(localRaf); localRaf = 0; }
        if (localEl) { localEl.remove(); localEl = null; }
        refreshPanelSubstatus();
        toast('宸叉竻闄ゆ湰鍦板瓧骞?);
    }

    function refreshPanelSubstatus() {
        if (!panelEl || !panelEl.isConnected) return;
        const el = panelEl.querySelector('#vsa-substat');
        if (!el) return;
        el.textContent = localCues.length ? localName + ' 路 ' + localCues.length + ' 鏉? : '鏈姞杞?;
    }

    // ---------- 闈㈡澘 ----------
    function statusText() {
        if (!config.enabled) return '宸插叧闂?;
        return config.fullscreenOnly ? '宸插紑鍚?路 浠呭叏灞? : '宸插紑鍚?;
    }

    /** 闈㈡澘椤堕儴鐘舵€佸窘鏍囬殢閰嶇疆瀹炴椂鍒锋柊锛堝嬀閫夋銆丄lt+V銆佹仮澶嶉粯璁ら兘浼氳蛋鍒拌繖閲岋級 */
    function refreshPanelStatus() {
        if (!panelEl || !panelEl.isConnected) return;
        const box = panelEl.querySelector('#vsa-status');
        if (!box) return;
        box.classList.toggle('is-off', !config.enabled);
        const txt = box.querySelector('.vsa-status-text');
        if (txt) txt.textContent = statusText();
    }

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
                <label class="vsa-row${config.enabled ? '' : ' is-off'}" id="vsa-status"><input type="checkbox" id="vsa-enabled"> 鍚敤鏍峰紡瑕嗙洊<span class="vsa-pill vsa-status-text">${statusText()}</span></label>
                <label><input type="checkbox" id="vsa-fullscreenOnly"> 浠呭叏灞忔椂鍚敤</label>

                <label>瀛楀彿 <span id="vsa-fontSize-val">${config.fontSize}</span>px</label>
                <input type="range" id="vsa-fontSize" min="12" max="100" step="1" value="${config.fontSize}">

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

                <div class="vsa-sep">鍦ㄧ嚎瀛楀箷</div>
                <label>鍏抽敭璇?<span id="vsa-querystat"></span></label>
                <input type="text" id="vsa-subquery" placeholder="鍓у悕锛屽彲鑷淇敼">
                <select id="vsa-subsite">
                    <option value="zimuku">瀛楀箷搴?/option>
                    <option value="subhd">SubHD</option>
                    <option value="opensubtitles">OpenSubtitles</option>
                </select>
                <div class="vsa-actions">
                    <button type="button" id="vsa-subopen">鎵撳紑瀛楀箷绔欐悳绱?/button>
                </div>
                <label>瀛楀箷鐩撮摼</label>
                <input type="text" id="vsa-suburl" placeholder="绮樿创 .srt / .ass / .zip 鍦板潃">
                <div class="vsa-actions">
                    <button type="button" id="vsa-subfetch">鑾峰彇鐩撮摼瀛楀箷</button>
                </div>

                <div class="vsa-sep">OpenSubtitles API</div>
                <label>API Key <span id="vsa-osstat"></span></label>
                <input type="text" id="vsa-oskey" placeholder="绮樿创 API Key锛屽彧瀛樻湰鏈?>
                <div class="vsa-actions">
                    <button type="button" id="vsa-ossearch">鎼滅储瀛楀箷鍒楄〃</button>
                </div>
                <div id="vsa-oslist"></div>

                <div class="vsa-sep">鏈湴澶栨寕瀛楀箷</div>
                <label>瀛楀箷鏂囦欢 <span id="vsa-substat">鏈姞杞?/span></label>
                <input type="file" id="vsa-subfile" accept=".srt,.vtt,.ass,.ssa,.txt">
                <div class="vsa-actions">
                    <button type="button" id="vsa-subclear">娓呴櫎鏈湴瀛楀箷</button>
                </div>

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
    /* 璐村彸涓婅锛氫笌鎮诞鍏ュ彛鍚屼晶锛屾寜閽笅娌跨害 86px锛岄潰鏉夸粠 92px 澶勫悜涓嬪睍寮€ */
    position: fixed; z-index: 2147483646; right: 16px; top: 92px;
    width: min(320px, calc(100vw - 24px));
    max-height: min(78vh, calc(100vh - 108px)); overflow: auto;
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
/* 鐘舵€佹樉绀哄苟鍏ャ€屽惎鐢ㄦ牱寮忚鐩栥€嶈繖涓€璁剧疆琛岋紝浣滀负琛屽唴 pill锛屼笉鍐嶅崟鐙崰涓€鏉?*/
#${PANEL_ID} .vsa-row { justify-content: flex-start; }
#${PANEL_ID} .vsa-row.is-off { color: #9aa8bb; }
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
#${PANEL_ID} input[type="text"] {
    width: 100%; padding: 6px 8px; border-radius: 6px; border: 1px solid #444;
    background: #111; color: #eee; font-size: 12px;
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

        panelEl.querySelector('.vsa-close').onclick = () => { panelEl.style.display = 'none'; };
        panelEl.querySelector('#vsa-enabled').checked = !!config.enabled;
        panelEl.querySelector('#vsa-fontWeight').value = String(config.fontWeight || 600);
        refreshPanelStatus();

        // 鏈湴澶栨寕瀛楀箷锛氶€夋枃浠?鈫?瑙ｇ爜锛圲TF-8/GBK锛夆啋 瑙ｆ瀽 鈫?鍙犲姞鍒板綋鍓嶈棰?        // 鍦ㄧ嚎瀛楀箷锛氳嚜鍔ㄨ瘑鍒墽鍚?鈫?鎵撳紑瀛楀箷绔欐悳绱?/ 鐩撮摼鎷夊彇
        const subQuery = panelEl.querySelector('#vsa-subquery');
        const subSite = panelEl.querySelector('#vsa-subsite');
        if (subQuery && subSite) {
            const det = detectEpisodeQuery();
            subQuery.value = config.subQuery || det.name || '';
            subSite.value = SUB_SITES[config.searchSite] ? config.searchSite : 'zimuku';
            const qstat = panelEl.querySelector('#vsa-querystat');
            if (qstat && det.ep) qstat.textContent = '鏍囬閲岃瘑鍒埌绗?' + det.ep + ' 闆?;
            subQuery.onchange = () => { config.subQuery = subQuery.value.trim(); saveConfig(); };
            subSite.onchange = () => { config.searchSite = subSite.value; saveConfig(); };
            const subOpen = panelEl.querySelector('#vsa-subopen');
            if (subOpen) {
                subOpen.onclick = () => {
                    const q = (subQuery.value || '').trim();
                    if (!q) { toast('鍏堝～鍓у悕'); return; }
                    const site = SUB_SITES[subSite.value] || SUB_SITES.zimuku;
                    window.open(site.url(q), '_blank', 'noopener');
                };
            }
            const subFetch = panelEl.querySelector('#vsa-subfetch');
            if (subFetch) {
                subFetch.onclick = () => {
                    const u = (panelEl.querySelector('#vsa-suburl').value || '').trim();
                    if (!/^https?:\/\//i.test(u)) { toast('璇峰～ http(s) 鐩撮摼'); return; }
                    fetchSubtitleFromUrl(u);
                };
            }
        }

        // OpenSubtitles锛欿ey 鍙瓨鏈満锛屾悳绱?鈫?鍒楄〃 鈫?鐐归€変笅杞?        const osKey = panelEl.querySelector('#vsa-oskey');
        if (osKey) {
            osKey.value = String(config.osApiKey || '');
            const osStat = () => {
                const s = panelEl.querySelector('#vsa-osstat');
                if (s) s.textContent = config.osApiKey ? '宸蹭繚瀛? : '鏈～';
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
                if (!q) { toast('鍏堝～鍓у悕'); return; }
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
                        if (!cues.length) { toast('娌¤В鏋愬埌瀛楀箷鏉＄洰'); return; }
                        setLocalCues(cues, f.name);
                        toast('宸插姞杞?' + cues.length + ' 鏉″瓧骞?);
                    } catch (err) {
                        toast('瀛楀箷瑙ｆ瀽澶辫触');
                    }
                };
                reader.onerror = () => toast('璇诲彇鏂囦欢澶辫触');
                reader.readAsArrayBuffer(f);
            };
        }
        const subClear = panelEl.querySelector('#vsa-subclear');
        if (subClear) subClear.onclick = () => clearLocalSub();
        refreshPanelSubstatus();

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
        fabEl.title = '瀛楀箷璋冭妭锛圓lt+C锛?;
        fabEl.textContent = '瀛?;
        // 鍙充笂瑙掋€佽窛椤?40px锛涙鈫掔矇鈫掔传娓愬彉搴?+ 鐧芥弿杈?+ 鍚岃壊鍏夋檿锛屾瘮鍘熸潵鐨勭伆搴曟洿閱掔洰
        fabEl.style.cssText = [
            'position:fixed', 'right:14px', 'top:40px', 'z-index:2147483647',
            'width:46px', 'height:46px', 'padding:0', 'border-radius:50%',
            'border:2px solid rgba(255,255,255,.62)',
            'background:linear-gradient(135deg,#ff8a1f 0%,#ff3d7f 52%,#8b5cf6 100%)',
            'color:#fff', 'font-weight:800', 'font-size:20px', 'line-height:1',
            'font-family:system-ui,-apple-system,"Segoe UI",sans-serif',
            'display:flex', 'align-items:center', 'justify-content:center',
            'cursor:pointer', 'opacity:1', 'text-shadow:0 1px 2px rgba(0,0,0,.35)',
            'box-shadow:0 6px 18px rgba(255,61,127,.5),0 0 0 4px rgba(255,138,31,.18)',
            'transition:transform .15s ease,box-shadow .15s ease',
        ].join(';');
        fabEl.onmouseenter = () => {
            fabEl.style.transform = 'scale(1.08)';
            fabEl.style.boxShadow = '0 8px 24px rgba(255,61,127,.65),0 0 0 6px rgba(255,138,31,.25)';
        };
        fabEl.onmouseleave = () => {
            fabEl.style.transform = 'scale(1)';
            fabEl.style.boxShadow = '0 6px 18px rgba(255,61,127,.5),0 0 0 4px rgba(255,138,31,.18)';
        };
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
            refreshPanelStatus();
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
