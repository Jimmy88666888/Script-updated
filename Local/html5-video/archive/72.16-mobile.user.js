// ==UserScript==
// @name         HTML5瑙嗛鎾斁宸ュ叿锛堟墜鏈虹増锛?// @name:zh-CN   HTML5瑙嗛鎾斁宸ュ叿锛堟墜鏈虹増锛?// @name:zh-TW   HTML5 褰辩墖鎾斁宸ュ叿锛堟墜姗熺増锛?// @name:en      HTML5 Video Gestures
// @name:ja      HTML5銉撱儑銈偢銈с偣銉併儯銉?// @name:ko      HTML5 牍勲敂鞓?鞝滌姢觳?// @namespace    local.edge-userscripts/html5-video
// @version      72.16
// @description  闆嗗瀹朵箣闀跨殑鎵嬫満娴忚鍣ㄨЕ鎽告墜鍔挎彃浠讹紙宸插悎骞剁敾涓敾澧炲己锛屾敹绱ф晱鎰熼〉鍡呮帰锛?鎺掗櫎绀句氦淇℃伅娴併€佺煭瑙嗛銆侀煶涔愩€佺ぞ鍖鸿鍧涖€佸崗浣滄枃妗ｃ€侀偖绠便€佹敮浠樼櫥褰曚笌 AI 瀵硅瘽绔欑瓑闈炶棰戜富鍦烘櫙绔欑偣銆?// @description:zh-CN 闆嗗瀹朵箣闀跨殑鎵嬫満娴忚鍣ㄨЕ鎽告墜鍔挎彃浠讹紙宸插悎骞剁敾涓敾澧炲己锛屾敹绱ф晱鎰熼〉鍡呮帰锛?// @description:zh-TW 闆嗗瀹朵箣闀风殑鎵嬫鐎忚鍣ㄨЦ鎽告墜鍕㈡彃浠讹紙宸插悎浣电暙涓暙澧炲挤锛?// @description:en    A mobile browser touch gesture plugin that combines the strengths of many. (PiP enhanced, sensitive pages restricted)
// @description:ja    澶氥亸銇挤銇裤倰绲勩伩鍚堛倧銇涖仧銉儛銈ゃ儷銉栥儵銈︺偠銇偪銉冦儊銈搞偋銈广儊銉ｃ兗銉椼儵銈般偆銉炽€?// @description:ko    毵庫潃 鞛レ爯鞚?瓴绊暕頃?氇皵鞚?敫岆澕鞖办爛 韯办箻 鞝滌姢觳?頂岆煬攴胳澑鞛呺媹雼ゃ€?// @author       Jackson Smith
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

    const i18n = (() => {
        const lang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
        const dicts = {
            'zh-cn': {
                switchSec: '鍒囨崲涓? 鎸夌', switchFrame: '鍒囨崲涓? 鎸夊抚', step: '姝ヨ繘', fps: '甯х巼',
                jumpTitle: '璺宠浆鍒版椂闂?, jumpPrompt: '杈撳叆鏃堕棿 (濡?1:23 鎴?+0:30 鎴?-1:00)', jumpOk: '宸茶烦杞嚦 ', jumpFail: '鏃堕棿鏍煎紡鏃犳晥', jumpOut: '瓒呭嚭瑙嗛鑼冨洿',
                skipIntro: '宸茶烦杩囩墖澶?鈫?', skipOutro: '宸茶烦杩囩墖灏?,
                menuSetIntro: '馃搶 璁板綍鐗囧ご缁撴潫鐐?, menuSetOutro: '馃搶 璁板綍鐗囧熬寮€濮嬬偣', menuClearSkip: '馃棏锔?娓呴櫎鏈墽璺宠繃璁剧疆',
                setIntroOk: '宸茶褰曠墖澶寸粨鏉? ', setOutroOk: '宸茶褰曠墖灏惧紑濮? ', clearSkipOk: '宸叉竻闄ゆ湰鍓ц烦杩囪缃?, noSeries: '鏃犳硶璇嗗埆鍓у悕',
                fitCover: '鐢婚潰: 閾烘弧瑁佸垏', fitFill: '鐢婚潰: 鏆村姏鎷変几', fitContain: '鐢婚潰: 鍘熷姣斾緥',
                shotSaved: '鎴浘宸蹭繚瀛?, shotFailed: '鎴浘澶辫触: 璺ㄥ煙闄愬埗', pipFailed: '灏忕獥鍚姩澶辫触',
                twoFingerSpeed: '鍙屾寚: 鍙橀€?, twoFingerPan: '鍙屾寚: 缂╁钩绉?, resetSpeed: '鎭㈠鍘熼€?, resetZoom: '鎭㈠澶у皬',
                copySniffed: '宸插鍒跺梾鎺㈡祦濯掍綋鐩撮摼', noVideo: '鏈壘鍒拌棰戝厓绱?, copyVid: '宸插鍒惰棰戠洿閾?, copyWeb: '宸插鍒剁綉椤垫簮鍦板潃',
                resumedTo: '宸叉仮澶嶈嚦', menuCopy: '馃敆 鎷疯礉瑙嗛婧?鐩撮摼/椤甸潰)', frameUnit: '甯?, boostFailed: '闊抽噺澧炲己澶辫触: 璁惧鎴栬法鍩熼檺鍒?, bufMsg: '缂撳啿鍖鸿涓? ', 
                abA: '璧风偣 A 宸茶瀹? ', abB: 'A-B 寰幆宸插紑鍚?, abClear: 'A-B 寰幆宸插叧闂?, abErr: '缁堢偣 B 蹇呴』澶т簬 A', abPause: 'A-B 寰幆宸叉殏鍋?(淇濈暀鏂偣)', abResume: 'A-B 寰幆宸叉仮澶?,
                xModeFSToggleOn: '鍏ㄥ睆娌夋蹈婊戝姩: 宸插紑鍚?, xModeFSToggleOff: '鍏ㄥ睆娌夋蹈婊戝姩: 宸插叧闂?,
                menuSettings: '鈿欙笍 缁煎悎鎺у埗闈㈡澘', groupGlobal: '馃實 鍏ㄥ眬閫氱敤璁剧疆', groupSite: '馃彔 褰撳墠缃戠珯鐙珛璁剧疆',
                lblResume: '鍘嗗彶浣嶇疆鎭㈠', lblAdblock: '鎷︽埅鏆傚仠骞垮憡', lblBoost: '闊抽噺澧炲己璁稿彲', lblBuf: '榛樿缂撳啿澶у皬', lblAmbient: '瑙嗛娌夋蹈姘涘洿鐏?, lblXMode: '娌夋蹈婊戝姩 (X鍏煎)', lblMargin: '渚ц竟鍥炬爣杈硅窛', btnClose: '瀹屾垚淇濆瓨',
                lblPbSettings: '馃帹 杩蜂綘杩涘害鏉¤缃?, lblPbWindowed: '鍗婂睆鏄剧ず', lblPbFullscreen: '鍏ㄥ睆鏄剧ず', lblPbColor: '涓婚棰滆壊', lblPbOpacity: '涓嶉€忔槑搴?, btnBack: '杩斿洖', lblPbHistory: '鍘嗗彶璁板綍涓庨璁?, lblPbSiteOnly: '浠呯敓鏁堝綋鍓嶇綉绔?,
                xOpt0: '鍏抽棴', xOpt1: '浠呭崐灞?, xOpt2: '浠呭叏灞?, xOpt3: '鍙屽睆鍧囧紑鍚?,
                lblGesSettings: '鉁?鎵嬪娍鎺у埗璁剧疆', lblGesDblSeek: '鍙屽嚮杈圭紭: 蹇繘/蹇€€', lblGesDblFs: '鍙屽嚮涓績: 鍒囨崲鍏ㄥ睆', lblGesLong: '闀挎寜鐢婚潰: 鍙橀€熸挱鏀?, lblGesSwpSeek: '妯悜婊戝姩: 璋冭妭杩涘害', lblGesSwpVol: '鍙充晶绔栨粦: 璋冭妭闊抽噺', lblGesSwpBri: '宸︿晶绔栨粦: 璋冭妭浜害', lblGesPinch: '鍙屾寚鎹忓悎: 缂╂斁/璋冮€?,
                lblColL: '宸︿晶鎸夐挳鏀剁撼', lblColR: '鍙充晶鎸夐挳鏀剁撼', colOpt0: '涓嶆敹缂?(灞曞紑)', colOpt1: '缁忓吀 (...)', colOpt2: '鏋佺畝鍥炬爣', colOpt3: '瀹炴椂鍊嶉€?, colOpt4: '鍓╀綑鏃堕棿', colOpt5: '鎾斁杩涘害', colOpt6: '绯荤粺鏃堕棿',
                lblFloatSettings: '馃獰 鍗婂睆澶栫疆鎮诞绐?, lblFloatSiteOnly: '浠呯敓鏁堝綋鍓嶇綉绔?, lblFloatItems: '鎮诞鍔熻兘 (鏈€澶?椤?',
                fOpt_shot: '鎴浘', fOpt_fit: '姣斾緥', fOpt_pip: '鐢讳腑鐢?, fOpt_lock: '閿佸畾', fOpt_mode: '鎵嬪娍', fOpt_copy: '澶嶅埗閾炬帴'
            },
            'zh-tw': {
                switchSec: '鍒囨彌鐐? 鎸夌', switchFrame: '鍒囨彌鐐? 鎸夊箑', step: '姝ラ€?, fps: '骞€鐜?,
                jumpTitle: '璺宠綁鍒版檪闁?, jumpPrompt: '杓稿叆鏅傞枔 (濡?1:23 鎴?+0:30 鎴?-1:00)', jumpOk: '宸茶烦杞夎嚦 ', jumpFail: '鏅傞枔鏍煎紡鐒℃晥', jumpOut: '瓒呭嚭褰辩墖绡勫湇',
                skipIntro: '宸茶烦閬庣墖闋?鈫?', skipOutro: '宸茶烦閬庣墖灏?,
                menuSetIntro: '馃搶 瑷橀寗鐗囬牠绲愭潫榛?, menuSetOutro: '馃搶 瑷橀寗鐗囧熬闁嬪榛?, menuClearSkip: '馃棏锔?娓呴櫎鏈妵璺抽亷瑷疆',
                setIntroOk: '宸茶閷勭墖闋祼鏉? ', setOutroOk: '宸茶閷勭墖灏鹃枊濮? ', clearSkipOk: '宸叉竻闄ゆ湰鍔囪烦閬庤ō缃?, noSeries: '鐒℃硶璀樺垾鍔囧悕',
                fitCover: '鐣潰: 閶豢瑁佸垏', fitFill: '鐣潰: 鏆村姏鎷変几', fitContain: '鐣潰: 鍘熷姣斾緥',
                shotSaved: '鎴湒宸蹭繚瀛?, shotFailed: '鎴湒澶辨晽: 璺ㄥ煙闄愬埗', pipFailed: '灏忕獥鍟熷嫊澶辨晽',
                twoFingerSpeed: '闆欐寚: 璁婇€?, twoFingerPan: '闆欐寚: 绺钩绉?, resetSpeed: '鎭㈠京鍘熼€?, resetZoom: '鎭㈠京澶у皬',
                copySniffed: '宸茶瑁藉梾鎺㈡祦濯掗珨鐩撮張', noVideo: '鏈壘鍒拌闋诲厓绱?, copyVid: '宸茶瑁借闋荤洿閺?, copyWeb: '宸茶瑁界恫闋佹簮鍦板潃',
                resumedTo: '宸叉仮寰╄嚦', menuCopy: '馃敆 鎷疯矟瑕栭牷婧?鐩撮張/闋侀潰)', frameUnit: '骞€', boostFailed: '闊抽噺澧炲挤澶辨晽: 瑷倷鎴栬法鍩熼檺鍒?, bufMsg: '绶╄鍗€瑷偤: ', 
                abA: '璧烽粸 A 宸茶ō瀹? ', abB: 'A-B 寰挵宸查枊鍟?, abClear: 'A-B 寰挵宸查棞闁?, abErr: '绲傞粸 B 蹇呴爤澶ф柤 A', abPause: 'A-B 寰挵宸叉毇鍋?(淇濈暀鏂烽粸)', abResume: 'A-B 寰挵宸叉仮寰?,
                xModeFSToggleOn: '鍏ㄥ睆娌夋蹈婊戝嫊: 宸查枊鍟?, xModeFSToggleOff: '鍏ㄥ睆娌夋蹈婊戝嫊: 宸查棞闁?,
                menuSettings: '鈿欙笍 缍滃悎鎺у埗闈㈡澘', groupGlobal: '馃實 鍏ㄥ眬閫氱敤瑷疆', groupSite: '馃彔 鐣跺墠缍茬珯鐛ㄧ珛瑷疆',
                lblResume: '姝峰彶浣嶇疆鎭㈠京', lblAdblock: '鏀旀埅鏆仠寤ｅ憡', lblBoost: '闊抽噺澧炲挤瑷卞彲', lblBuf: '榛樿獚绶╄澶у皬', lblAmbient: '瑕栭牷娌夋蹈姘涘湇鐕?, lblXMode: '娌夋蹈婊戝嫊 (X鍏煎)', lblMargin: '鍋撮倞鍦栨閭婅窛', btnClose: '瀹屾垚淇濆瓨',
                lblPbSettings: '馃帹 杩蜂綘閫插害姊濊ō缃?, lblPbWindowed: '鍗婂睆椤ず', lblPbFullscreen: '鍏ㄥ睆椤ず', lblPbColor: '涓婚椤忚壊', lblPbOpacity: '涓嶉€忔槑搴?, btnBack: '杩斿洖', lblPbHistory: '姝峰彶瑷橀寗鑸囬爯瑷?, lblPbSiteOnly: '鍍呯敓鏁堢暥鍓嶇恫绔?,
                xOpt0: '闂滈枆', xOpt1: '鍍呭崐灞?, xOpt2: '鍍呭叏灞?, xOpt3: '闆欏睆鍧囬枊鍟?,
                lblGesSettings: '鉁?鎵嬪嫝鎺у埗瑷畾', lblGesDblSeek: '闆欐搳閭婄罚: 蹇€?閫€', lblGesDblFs: '闆欐搳涓績: 鍏ㄨ灑骞?, lblGesLong: '闀锋寜鐣潰: 璁婇€?, lblGesSwpSeek: '姗悜婊戝嫊: 閫插害', lblGesSwpVol: '鍙冲伌璞庢粦: 闊抽噺', lblGesSwpBri: '宸﹀伌璞庢粦: 浜害', lblGesPinch: '闆欐寚鎹忓悎: 绺斁/瑾块€?,
                lblColL: '宸﹀伌鎸夐垥鏀剁磵', lblColR: '鍙冲伌鎸夐垥鏀剁磵', colOpt0: '涓嶆敹绺?(灞曢枊)', colOpt1: '缍撳吀 (...)', colOpt2: '妤电啊鍦栨', colOpt3: '瀵︽檪鍊嶉€?, colOpt4: '鍓╅鏅傞枔', colOpt5: '鎾斁閫插害', colOpt6: '绯荤当鏅傞枔',
                lblFloatSettings: '馃獰 鍗婂睆澶栫疆鎳告诞绐?, lblFloatSiteOnly: '鍍呯敓鏁堢暥鍓嶇恫绔?, lblFloatItems: '鎳告诞鍔熻兘 (鏈€澶?闋?',
                fOpt_shot: '鎴湒', fOpt_fit: '姣斾緥', fOpt_pip: '鐣腑鐣?, fOpt_lock: '閹栧畾', fOpt_mode: '鎵嬪嫝', fOpt_copy: '瑜囪＝閺堟帴'
            },
            'ja': {
                switchSec: '鍒囥倞鏇裤亪: 绉掑崢浣?, switchFrame: '鍒囥倞鏇裤亪: 銉曘儸銉笺儬鍗樹綅', step: '銈广儐銉冦儣', fps: '銉曘儸銉笺儬銉兗銉?,
                jumpTitle: '鏅傞枔銇搞偢銉ｃ兂銉?, jumpPrompt: '鏅傞枔銈掑叆鍔?(渚?1:23 / +0:30 / -1:00)', jumpOk: '銈搞儯銉炽儣鍏? ', jumpFail: '鐒″姽銇舰寮?, jumpOut: '绡勫洸澶?,
                fitCover: '鐢婚潰: 銈儹銉冦儣鍐嶇敓', fitFill: '鐢婚潰: 銈广儓銉儍銉佸啀鐢?, fitContain: '鐢婚潰: 銈儶銈搞儕銉瘮鐜?,
                shotSaved: '銈广偗銉兗銉炽偡銉с儍銉堛倰淇濆瓨銇椼伨銇椼仧', shotFailed: '淇濆瓨澶辨晽', pipFailed: 'PIP璧峰嫊澶辨晽',
                twoFingerSpeed: '浜屾湰鎸? 澶夐€?, twoFingerPan: '浜屾湰鎸? 銈恒兗銉?绉诲嫊', resetSpeed: '鍏冦伄閫熷害銇埢銇?, resetZoom: '鍏冦伄銈点偆銈恒伀鎴汇仚',
                copySniffed: '銈广儖銉冦儠銈ｃ兂銈般仐銇熴儶銉炽偗銈掋偝銉斻兗', noVideo: '銉撱儑銈亴瑕嬨仱銇嬨倞銇俱仜銈?, copyVid: '鐩淬儶銉炽偗銈掋偝銉斻兗銇椼伨銇椼仧', copyWeb: 'URL銈掋偝銉斻兗銇椼伨銇椼仧',
                resumedTo: '銇嬨倝鍐嶉枊銇椼伨銇椼仧', menuCopy: '馃敆 銉撱儑銈偨銉笺偣銈掋偝銉斻兗', frameUnit: 'f', boostFailed: '闊抽噺銉栥兗銈广儓澶辨晽', bufMsg: '銉愩儍銉曘偂銈点偆銈? ', 
                abA: '濮嬬偣A銈掕ō瀹? ', abB: 'A-B銉兗銉楁湁鍔?, abClear: 'A-B銉兗銉楃劇鍔?, abErr: '绲傜偣B銇疉銈堛倞鍚?, abPause: 'A-B 銉兗銉椾竴鏅傚仠姝?, abResume: 'A-B 銉兗銉楀啀闁?,
                xModeFSToggleOn: '鍏ㄧ敾闈浜掓彌: 銈兂', xModeFSToggleOff: '鍏ㄧ敾闈浜掓彌: 銈儠',
                menuSettings: '鈿欙笍 銈炽兂銉堛儹銉笺儷銉戙儘銉?, groupGlobal: '馃實 銈般儹銉笺儛銉ō瀹?, groupSite: '馃彔 銈点偆銉堝垾瑷畾',
                lblResume: '鍓嶅洖浣嶇疆銇嬨倝鍐嶉枊', lblAdblock: '搴冨憡銉栥儹銉冦偗', lblBoost: '闊抽噺銉栥兗銈广儓', lblBuf: '銉愩儍銉曘偂銈点偆銈?, lblAmbient: '銈兂銉撱偍銉炽儓銉┿偆銉?, lblXMode: 'X浜掓彌銉兗銉?, lblMargin: 'UI銉炪兗銈搞兂', btnClose: '瀹屼簡',
                lblPbSettings: '馃帹 銉椼儹銈般儸銈广儛銉艰ō瀹?, lblPbWindowed: '閫氬父琛ㄧず', lblPbFullscreen: '鍏ㄧ敾闈㈣〃绀?, lblPbColor: '銉嗐兗銉炪偒銉┿兗', lblPbOpacity: '涓嶉€忔槑搴?, btnBack: '鎴汇倠', lblPbHistory: '灞ユ銇ㄣ儣銉偦銉冦儓', lblPbSiteOnly: '鐝惧湪銇偟銈ゃ儓銇伩',
                xOpt0: '銈儠', xOpt1: '閫氬父琛ㄧず銇伩', xOpt2: '鍏ㄧ敾闈伄銇?, xOpt3: '甯搞伀銈兂',
                lblGesSettings: '鉁?銈搞偋銈广儊銉ｃ兗瑷畾', lblGesDblSeek: '銉€銉栥儷銈裤儍銉? 銈枫兗銈?, lblGesDblFs: '銉€銉栥儷銈裤儍銉? 鍏ㄧ敾闈?, lblGesLong: '闀锋娂銇? 鍊嶉€?, lblGesSwpSeek: '妯偣銉偆銉? 銈枫兗銈?, lblGesSwpVol: '鍙崇甫銈广儻銈ゃ儣: 闊抽噺', lblGesSwpBri: '宸︾甫銈广儻銈ゃ儣: 鏄庛倠銇?, lblGesPinch: '銉斻兂銉? 銈恒兗銉?鍊嶉€?,
                lblColL: '宸︺儨銈裤兂鍙庣磵', lblColR: '鍙炽儨銈裤兂鍙庣磵', colOpt0: '鍙庣磵銇椼仾銇?, colOpt1: '銈儵銈枫儍銈?(...)', colOpt2: '銈枫兂銉椼儷', colOpt3: '鍐嶇敓閫熷害', colOpt4: '娈嬨倞鏅傞枔', colOpt5: '鍐嶇敓閫叉崡', colOpt6: '銈枫偣銉嗐儬鏅傚埢',
                lblFloatSettings: '馃獰 銉曘儹銉笺儐銈ｃ兂銈般儜銉嶃儷', lblFloatSiteOnly: '鐝惧湪銇偟銈ゃ儓銇伩', lblFloatItems: '姗熻兘 (鏈€澶?銇?',
                fOpt_shot: '銈广偗銈枫儳', fOpt_fit: '姣旂巼', fOpt_pip: 'PIP', fOpt_lock: '銉儍銈?, fOpt_mode: '銈搞偋銈广儊銉ｃ兗', fOpt_copy: 'URL銈炽償銉?
            },
            'ko': {
                switchSec: '鞝勴櫂: 齑?雼渼', switchFrame: '鞝勴櫂: 頂勲爤鞛?雼渼', step: '鞚措彊 臧勱博', fps: '頂勲爤鞛?霠堨澊韸?,
                jumpTitle: '鞁滉皠鞙茧 鞚措彊', jumpPrompt: '鞁滉皠 鞛呺牓 (鞓?1:23 / +0:30 / -1:00)', jumpOk: '鞚措彊: ', jumpFail: '順曥嫕 鞓る', jumpOut: '氩旍渼 齑堦臣',
                fitCover: '頇旊┐: 韥… 毂勳毎旮?, fitFill: '頇旊┐: 臧曥牅 毂勳毎旮?, fitContain: '頇旊┐: 鞗愲掣 牍勳湪',
                shotSaved: '鞀ろ伂毽办兎 鞝€鞛ル惃', shotFailed: '鞀ろ伂毽办兎 鞁ろ尐: CORS 鞝滍暅', pipFailed: 'PIP 韺濎梾彀?鞁ろ枆 鞁ろ尐',
                twoFingerSpeed: '霊?靻愱皜霛? 氚办啀 氤€瓴?, twoFingerPan: '霊?靻愱皜霛? 頇曤寑/鞚措彊', resetSpeed: '旮半掣 靻嶋弰搿?氤奠洂', resetZoom: '旮半掣 韥赴搿?氤奠洂',
                copySniffed: '臧愳霅?鞀ろ姼毽皪 歆侂韥?氤奠偓霅?, noVideo: '牍勲敂鞓?鞖旍唽毳?彀眷潉 靾?鞐嗢姷雼堧嫟', copyVid: '牍勲敂鞓?歆侂韥?氤奠偓霅?, copyWeb: '鞗鬼帢鞚挫 欤检唽 氤奠偓霅?,
                resumedTo: '鞙勳箻搿?鞚措彊 鞕勲:', menuCopy: '馃敆 牍勲敂鞓?靻岇姢 氤奠偓', frameUnit: '頂勲爤鞛?, boostFailed: '鞚岆焿 歃濏彮 鞁ろ尐', bufMsg: '氩勴嵓 韥赴: ', 
                abA: '鞁滌瀾鞝?A 靹れ爼: ', abB: 'A-B 甑皠 氚橂车 旒滌', abClear: 'A-B 甑皠 氚橂车 旰检', abErr: '膦呾爯 B電?A氤措嫟 旎れ暭 頃╇媹雼?, abPause: 'A-B 鞚检嫓鞝曥', abResume: 'A-B 鞛皽',
                xModeFSToggleOn: '鞝勳泊頇旊┐ X氇摐: 旒滌', xModeFSToggleOff: '鞝勳泊頇旊┐ X氇摐: 旰检',
                menuSettings: '鈿欙笍 鞝滌柎韺?, groupGlobal: '馃實 鞝勳棴 靹れ爼', groupSite: '馃彔 靷澊韸鸽硠 靹れ爼',
                lblResume: '鞚挫爠 鞙勳箻 氤奠洂', lblAdblock: '鞚检嫓鞝曥 甏戧碃 彀嫧', lblBoost: '鞚岆焿 歃濏彮', lblBuf: '氩勴嵓 韥赴', lblAmbient: '鞎半箘鞏疙姼 霛检澊韸?, lblXMode: 'X 順疙櫂 氇摐', lblMargin: 'UI 鞐氨', btnClose: '鞕勲',
                lblPbSettings: '馃帹 氙鸽媹 歆勴枆毳?響滌嫓欷?, lblPbWindowed: '旮半掣 頇旊┐ 響滌嫓', lblPbFullscreen: '鞝勳泊 頇旊┐ 響滌嫓', lblPbColor: '韰岆 靸夓儊', lblPbOpacity: '攵堩埇氇呺弰', btnBack: '霋る', lblPbHistory: '旮半 氚?靷爠 靹れ爼', lblPbSiteOnly: '順勳灛 靷澊韸胳棎毵?鞝侅毄',
                xOpt0: '旰检', xOpt1: '旮半掣 頇旊┐毵?, xOpt2: '鞝勳泊 頇旊┐毵?, xOpt3: '頃儊 旒滌',
                lblGesSettings: '鉁?鞝滌姢觳?靹れ爼', lblGesDblSeek: '雿旊笖 韮? 韮愳儔', lblGesDblFs: '雿旊笖 韮? 鞝勳泊頇旊┐', lblGesLong: '旮戈矊 雸勲ゴ旮? 氚办啀', lblGesSwpSeek: '臧€搿?鞀れ檧鞚错攧: 韮愳儔', lblGesSwpVol: '鞖办浮 靹鸽 鞀れ檧鞚错攧: 鞚岆焿', lblGesSwpBri: '膦岇浮 靹鸽 鞀れ檧鞚错攧: 氚濌赴', lblGesPinch: '頃€旃? 欷?氚办啀',
                lblColL: '膦岇浮 氩勴娂 靾赴旮?, lblColR: '鞖办浮 氩勴娂 靾赴旮?, colOpt0: '靾赴歆€ 鞎婌潓', colOpt1: '韥措灅鞁?(...)', colOpt2: '氙鸽媹氅€', colOpt3: '順勳灛 氚办啀', colOpt4: '雮潃 鞁滉皠', colOpt5: '鞛儩 歆勴枆毳?, colOpt6: '鞁滌姢韰?鞁滉皠',
                lblFloatSettings: '馃獰 頂岆韺?韺剱', lblFloatSiteOnly: '順勳灛 靷澊韸胳棎毵?鞝侅毄', lblFloatItems: '旮半姤 (斓滊寑 4臧?',
                fOpt_shot: '鞀ろ伂毽办兎', fOpt_fit: '牍勳湪', fOpt_pip: 'PIP', fOpt_lock: '鞛犼笀', fOpt_mode: '鞝滌姢觳?, fOpt_copy: '毵來伂 氤奠偓'
            },
            'en': {
                switchSec: 'Mode: Sec', switchFrame: 'Mode: Frame', step: 'Step', fps: 'FPS',
                jumpTitle: 'Jump to Time', jumpPrompt: 'Enter time (e.g. 1:23 / +0:30 / -1:00)', jumpOk: 'Jumped to ', jumpFail: 'Invalid format', jumpOut: 'Out of range',
                skipIntro: 'Skipped intro 鈫?', skipOutro: 'Skipped outro',
                menuSetIntro: '馃搶 Set Intro End', menuSetOutro: '馃搶 Set Outro Start', menuClearSkip: '馃棏锔?Clear Series Skip',
                setIntroOk: 'Intro end saved: ', setOutroOk: 'Outro start saved: ', clearSkipOk: 'Series skip cleared', noSeries: 'Cannot detect series name',
                fitCover: 'Fit: Cover', fitFill: 'Fit: Fill', fitContain: 'Fit: Contain',
                shotSaved: 'Screenshot Saved', shotFailed: 'Screenshot Failed (CORS)', pipFailed: 'PiP Failed',
                twoFingerSpeed: '2-Finger: Speed', twoFingerPan: '2-Finger: Pan/Zoom', resetSpeed: 'Speed Reset', resetZoom: 'Zoom Reset',
                copySniffed: 'Copied media link', noVideo: 'Video element not found', copyVid: 'Copied video link', copyWeb: 'Copied page URL',
                resumedTo: 'Resumed to', menuCopy: '馃敆 Copy Video Source', frameUnit: 'f', boostFailed: 'Volume boost failed', bufMsg: 'Buffer size set to: ', 
                abA: 'Point A set: ', abB: 'A-B Loop enabled', abClear: 'A-B Loop disabled', abErr: 'Point B must be > A', abPause: 'A-B Loop Paused', abResume: 'A-B Loop Resumed',
                xModeFSToggleOn: 'FS X-Mode: ON', xModeFSToggleOff: 'FS X-Mode: OFF',
                menuSettings: '鈿欙笍 Control Panel', groupGlobal: '馃實 Global Settings', groupSite: '馃彔 Site Settings',
                lblResume: 'Resume Playback', lblAdblock: 'Block Pause Ads', lblBoost: 'Volume Boost', lblBuf: 'Buffer Size', lblAmbient: 'Ambient Light', lblXMode: 'X-Mode', lblMargin: 'UI Margin', btnClose: 'Done',
                lblPbSettings: '馃帹 Mini Progress Bar Settings', lblPbWindowed: 'Show Windowed', lblPbFullscreen: 'Show Fullscreen', lblPbColor: 'Theme Color', lblPbOpacity: 'Opacity', btnBack: 'Back', lblPbHistory: 'History & Presets', lblPbSiteOnly: 'Apply only to current site',
                xOpt0: 'OFF', xOpt1: 'Windowed Only', xOpt2: 'Fullscreen Only', xOpt3: 'Always ON',
                lblGesSettings: '鉁?Gesture Settings', lblGesDblSeek: 'Double Tap: Seek', lblGesDblFs: 'Double Tap: Fullscreen', lblGesLong: 'Long Press: Speed', lblGesSwpSeek: 'Swipe X: Seek', lblGesSwpVol: 'Swipe Y (Right): Volume', lblGesSwpBri: 'Swipe Y (Left): Brightness', lblGesPinch: 'Pinch: Zoom/Speed',
                lblColL: 'Left Buttons Collapse', lblColR: 'Right Buttons Collapse', colOpt0: 'None (Expand)', colOpt1: 'Classic (...)', colOpt2: 'Minimal Icon', colOpt3: 'Real-time Speed', colOpt4: 'Time Remaining', colOpt5: 'Progress', colOpt6: 'System Clock',
                lblFloatSettings: '馃獰 Floating Panel', lblFloatSiteOnly: 'Current site only', lblFloatItems: 'Functions (Max 4)',
                fOpt_shot: 'Screenshot', fOpt_fit: 'Fit', fOpt_pip: 'PiP', fOpt_lock: 'Lock', fOpt_mode: 'Gesture', fOpt_copy: 'Copy URL'
            }
        };
        if (lang === 'zh-tw' || lang === 'zh-hk' || lang === 'zh-mo') return dicts['zh-tw'];
        if (lang.includes('zh')) return dicts['zh-cn'];
        if (lang.includes('ja')) return dicts['ja'];
        if (lang.includes('ko')) return dicts['ko'];
        return dicts['en'];
    })();

    const formatTime = (t) => {
        if (!t || isNaN(t)) return '00:00';
        let h = Math.floor(t / 3600).toString().padStart(2, '0');
        let m = Math.floor((t % 3600) / 60).toString().padStart(2, '0');
        let s = Math.floor(t % 60).toString().padStart(2, '0');
        return h !== '00' ? `${h}:${m}:${s}` : `${m}:${s}`;
    };

    // 瑙ｆ瀽鏃堕棿杈撳叆锛氭敮鎸?1:23 / 01:23 / 1:23:45 / 83 / +1:30 / -0:45 / +30
    const parseTimeInput = (str) => {
        if (!str || typeof str !== 'string') return null;
        str = str.trim().replace(/锛?g, ':').replace(/锛?g, '.');
        let relative = 0; // 0=缁濆, 1=鐩稿+, -1=鐩稿-
        if (str.startsWith('+')) { relative = 1; str = str.slice(1).trim(); }
        else if (str.startsWith('-')) { relative = -1; str = str.slice(1).trim(); }
        if (!str) return null;
        // 绾暟瀛楄涓虹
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

    const VIP_SELECTORS = '.mgp_container, .playerFlvContainer, .video-js, .vjs-custom-skin, .player-container, .art-video-player, .xgplayer, .tcplayer, .prism-player, .mui-player, [data-testid="videoComponent"], [data-testid="video-container"], [data-testid="player-root"], .player-wrapper, .one-video-player_display-w, .one-video-player, vk-video-player, [aria-label="袙懈写械芯 锌谢械械褉"], [aria-label="Video Player"], .plyr, #html5video, #movie_player, .html5-video-player, .bpx-player-container, .dplayer, .artplayer-app, .MacPlayer, .ckplayer, #playleft, iframe';
    const FS_BTN_SELECTORS = '.art-icon-fullscreenOn, .art-control-fullscreen, .dplayer-full-icon, .plyr__control[data-plyr="fullscreen"], .vjs-fullscreen-control, .xgplayer-fullscreen, .tcplayer-fullscreen-btn, .prism-fullscreen-btn, [aria-label*="鍏ㄥ睆"], [title*="鍏ㄥ睆"], .fullscreen-btn, .bilibili-player-video-btn-fullscreen, [data-testid="btn-fullscreen"], [aria-label="袧邪 胁械褋褜 褝泻褉邪薪"], .fullscreen_toggle_button, [data-testid="fullscreen-toggle-button"], .mgp_fullscreen, .mgp_expand, .ytp-fullscreen-button, .mVideoPlay-fullscreen';
    
    const IGNORE_TOUCH_SELECTORS = '#gt-settings-overlay, .gt-panel, .gt-scroll-area, .gt-btn-base, .gt-float-bar, .ytp-chrome-bottom, .ytp-chrome-top, .ytp-button, .dplayer-controller, .dplayer-bar-wrap, .vjs-control-bar, .art-bottom, .art-controls, .bpx-player-control-wrap, .plyr__controls, .xgplayer-controls, .tcplayer-controls, .prism-controlbar, .mui-player-controls, .wrapper-bottom, [data-testid="player_controls"], [data-testid="progress_bar"], [data-testid="volume-slider"], input[type="range"], .buttons-bar, .progress-bar-container, .controls_layer_1, .layout_top, .layout_bottom, .mgp_controls, .mgp_controlBar';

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

    // ========== 鍚屽悕鍓ч泦鑷姩璺宠繃鐗囧ご/鐗囧熬 ==========
    // 浠庨〉闈㈡爣棰樻彁鍙栧墽闆嗗悕锛堝幓鎺夐泦鏁般€佸鏁扮瓑锛?    const getSeriesKey = () => {
        try {
            let title = (document.title || '').trim();
            if (!title) return null;
            // 鍘绘帀甯歌绔欑偣鍚庣紑
            title = title.replace(/\s*[-_|锝淽\s*.+$/, '').trim();
            // 鍘绘帀闆嗘暟/瀛ｆ暟鏍囪
            title = title
                .replace(/绗琝s*\d+\s*[闆嗚瘽鍥為儴瀛/g, '')
                .replace(/(?:EP|Ep|ep|Episode|episode|E)\s*\.?\s*\d+/gi, '')
                .replace(/S\d{1,2}\s*E\d{1,3}/gi, '')
                .replace(/[Ss]eason\s*\d+/gi, '')
                .replace(/鍏╘d+闆?g, '')
                .replace(/\d{1,3}\s*[闆嗚瘽鍥瀅/g, '')
                .replace(/[\(锛圿\s*\d+\s*[\)锛塢/g, '')
                .replace(/\s+/g, ' ')
                .trim();
            if (title.length < 2) return null;
            const host = (location.hostname || '').replace(/^www\./, '');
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
        // 闄愬埗鏈€澶氫繚瀛?200 閮ㄥ墽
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

    const clearSeriesSkip = () => {
        const key = getSeriesKey();
        if (!key) return false;
        const all = GM_getValue('gt_series_skip', {});
        if (all[key]) {
            delete all[key];
            GM_setValue('gt_series_skip', all);
            return true;
        }
        return false;
    };

    // 鑷姩璺宠繃閫昏緫锛堢墖澶达細寮€鎾檮杩戣烦杩囷紱鐗囧熬锛氬埌鐐硅烦鍒扮粨灏撅級
    const tryAutoSkip = (video) => {
        if (!video || video.dataset.gtIsPreview === 'true') return;
        const conf = getSeriesSkip();
        if (!conf) return;
        const dur = video.duration;
        if (!dur || isNaN(dur) || dur < 60) return;
        const t = video.currentTime;

        // 鐗囧ご锛氫粎鍦ㄥ紑鎾墠 20 绉掑唴涓斿皻鏈烦杩囨椂鐢熸晥
        if (conf.intro > 5 && t < 20 && t < conf.intro - 1 && !video.dataset.gtIntroSkipped) {
            video.currentTime = conf.intro;
            video.dataset.gtIntroSkipped = '1';
            showMsg((i18n.skipIntro || '宸茶烦杩囩墖澶?鈫?') + formatTime(conf.intro), video);
            return;
        }
        // 鐗囧熬锛氬埌杈剧墖灏捐捣鐐瑰悗璺冲埌鎺ヨ繎缁撴潫
        if (conf.outro > 30 && conf.outro < dur - 5 && t >= conf.outro && t < dur - 3 && !video.dataset.gtOutroSkipped) {
            video.currentTime = Math.max(conf.outro, dur - 1.5);
            video.dataset.gtOutroSkipped = '1';
            showMsg(i18n.skipOutro || '宸茶烦杩囩墖灏?, video);
        }
    };

    let sniffedUrl = ''; const mediaReg = /\.(m3u8|mpd|mp4|webm|flv)(\?|$)/i;
    // 鏁忔劅鍩熷悕/璺緞锛氫笉鎸傞挬 fetch/XHR锛岄伩鍏嶅湪鐧诲綍/鏀粯/閾惰椤靛仛缃戠粶鍡呮帰
    const SENSITIVE_HOST_RE = /(?:alipay\.|tenpay\.|paypal\.|stripe\.|unionpay\.|icbc\.|ccb\.com|boc\.cn|abchina\.|cmbchina\.|bankcomm\.|spdb\.|cmbc\.|cebbank\.|psbc\.|accounts\.google|login\.microsoftonline|login\.live\.com|id\.apple\.com|passport\.|signin\.|checkout\.|pay\.weixin|facebook\.com|\.fb\.com|instagram\.com|threads\.net|reddit\.com|zhihu\.com|csdn\.net|xiaohongshu\.com|pinterest\.com|weibo\.com|tieba\.baidu\.com|douyin\.com|iesdouyin\.com|kuaishou\.com|gifshow\.com|tiktok\.com|ixigua\.com|weishi\.qq\.com|haokan\.baidu\.com|huoshan\.com|pipix\.com|kwai\.com|snackvideo\.com|likee\.video|x\.com$|twitter\.com|spotify\.com|soundcloud\.com|tidal\.com|deezer\.com|pandora\.com|mixcloud\.com|audiomack\.com|music\.youtube\.com|music\.apple\.com|music\.amazon\.com|music\.163\.com|y\.qq\.com|kugou\.com|kuwo\.cn|music\.migu\.cn|linkedin\.com|tumblr\.com|discord\.com|discordapp\.com|slack\.com|whatsapp\.com|telegram\.org|^t\.me$|v2ex\.com|juejin\.cn|segmentfault\.com|jianshu\.com|cnblogs\.com|oschina\.net|stackoverflow\.com|stackexchange\.com|quora\.com|medium\.com|sspai\.com|hupu\.com|ngabbs\.com|nga\.cn|chat\.openai\.com|chatgpt\.com|claude\.ai|gemini\.google\.com|tongyi\.aliyun\.com|yiyan\.baidu\.com|xinghuo\.xfyun\.cn|kimi\.moonshot\.cn|doubao\.com|yuanbao\.tencent\.com|docs\.google\.com|sheets\.google\.com|slides\.google\.com|drive\.google\.com|dropbox\.com|evernote\.com|yinxiang\.com|wolai\.com|flowus\.cn|notion\.so|yuque\.com|feishu\.cn|larksuite\.com|dingtalk\.com|office\.com|office365\.com|sharepoint\.com|onedrive\.com|gmail\.com|mail\.google\.com|outlook\.com|outlook\.live\.com|mail\.163\.com|mail\.126\.com|mail\.qq\.com|mail\.sina\.com\.cn|proton\.me|protonmail\.com|1password\.com|lastpass\.com|bitwarden\.com|dashlane\.com|recaptcha\.|hcaptcha\.com|geetest\.com|funcaptcha\.com|arkoselabs\.com|wikipedia\.org|wikimedia\.org|baike\.baidu\.com|gov\.cn$)/i;
    const SENSITIVE_PATH_RE = /\/(?:login|log-in|signin|sign-in|signup|register|auth|oauth|sso|passport|account|checkout|cart|payment|pay|billing|wallet|password|2fa|mfa|otp|shorts)(?:\/|$|\?|#)/i;
    const isSensitivePage = () => {
        try {
            const host = (location.hostname || '').toLowerCase();
            const path = (location.pathname || '') + (location.search || '');
            if (SENSITIVE_HOST_RE.test(host)) return true;
            if (SENSITIVE_PATH_RE.test(path)) return true;
            return false;
        } catch (e) { return false; }
    };
    const sniff = (url) => { try { if (url && typeof url === 'string' && mediaReg.test(url) && url.startsWith('http')) sniffedUrl = url; } catch(e){} };
    
    if (isSensitivePage()) return;
    const isSafeEnv = window.location.protocol.startsWith('http') && !isSensitivePage();
    // 宸茬煡瑙嗛绔欙細鍙富鍔ㄦ敞鍏ワ紱鍏跺畠绔欎粎鍦ㄦ娴嬪埌鐪熷疄 video 鍚庢墠鎸傞挬
    const VIDEO_SITE_HOST_RE = /(?:youtube\.com|youtu\.be|bilibili\.com|b23\.tv|youku\.com|iqiyi\.com|v\.qq\.com|video\.qq\.com|mgtv\.com|pptv\.com|le\.com|sohu\.com|acfun\.cn|miguvideo\.com|ixigua\.com|douyu\.com|huya\.com|twitch\.tv|vimeo\.com|dailymotion\.com|nicovideo\.jp|netflix\.com|primevideo\.com|disneyplus\.com|hbo\.com|max\.com|hotstar\.com|iq\.com|wetv\.vip|tencentvideo\.com|fun\.tv|1905\.com|1905\.com\.cn|cctv\.com|mango\.com|yangkeduo\.com|pornhub\.com|xvideos\.com|xnxx\.com|xhamster\.com|missav\.|jable\.|hanime\.|nnyy\.|cupfox\.|dianying|ysgogo|libvio|ddys\.|zimuzu|agefans|yhdm|bangumi)/i;
    const isKnownVideoSite = () => {
        try { return VIDEO_SITE_HOST_RE.test((location.hostname || '').toLowerCase()); } catch (e) { return false; }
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
    
    // --- 鎮诞绐楁帶鍒堕挬瀛?---
    const getActiveFloatIcons = () => { const sMap = GM_getValue('gt_float_sites', {}); if (sMap[getTopHost()]) return sMap[getTopHost()]; return GM_getValue('gt_float_global', []); };
    const floatMap = { 'shot': 'gt-shot-btn', 'fit': 'gt-fit-btn', 'pip': 'gt-pip-btn', 'lock': 'gt-lock-btn', 'mode': 'gt-mode-btn', 'copy': 'gt-copy-btn' };

    const applyXModeCss = () => {
        const mode = getSiteXMode(); const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement || document.querySelector('.gt-fullscreen-active'));
        const allow = (mode === 3) || (mode === 1 && !isFS) || (mode === 2 && isFS);
        document.documentElement.style.setProperty('--gt-touch-action', allow ? 'pan-y' : 'none', 'important');
    };

    if (document.documentElement) {
        document.documentElement.style.setProperty('--gt-margin-x', getSiteMargin() + 'px', 'important'); applyXModeCss();
        const host = getTopHost(); const pbSites = GM_getValue('gt_pb_sites', {}); const isPbSpec = !!pbSites[host];
        const initPbColor = isPbSpec ? pbSites[host].color : GM_getValue('gt_pb_color', CFG.progressBarColor);
        const initPbOpacity = isPbSpec ? pbSites[host].opacity : GM_getValue('gt_pb_opacity', 0.9);
        document.documentElement.style.setProperty('--gt-pb-color', initPbColor, 'important'); document.documentElement.style.setProperty('--gt-ab-color', getComplementaryColor(initPbColor), 'important'); 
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
            document.documentElement.style.setProperty('--gt-pb-color', e.data.color, 'important'); document.documentElement.style.setProperty('--gt-ab-color', getComplementaryColor(e.data.color), 'important');
            document.documentElement.style.setProperty('--gt-pb-opacity', e.data.opacity, 'important'); document.documentElement.style.setProperty('--gt-pb-display-w', e.data.win ? 'block' : 'none', 'important'); document.documentElement.style.setProperty('--gt-pb-display-f', e.data.fs ? 'block' : 'none', 'important');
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

    // 寮曟搸锛氭偓娴獥鍔ㄦ€佹帓鐗堜笌鑺傜偣璺ㄧ晫鍥炴敹
    const updateFloatBarPos = (video) => {
        if (!video || !video.gtFloatBar) return;
        const bar = video.gtFloatBar;
        const activeFloatKeys = getActiveFloatIcons();
        const isFS = !!getFS() || (video.gtRoot && video.gtRoot.classList.contains('gt-fullscreen-active'));
        
        if (isFS || activeFloatKeys.length === 0) {
            bar.style.display = 'none';
            return;
        }

        // 銆愪慨澶?b銆戯細鍙傜収鐗╂敼涓鸿棰戝閮ㄥ寘瑁瑰鍣紝闃叉瑙嗛 transform 褰㈠彉鏃跺鑷磋兌鍥婇敊浣嶄贡璺?        const baseEl = (video.gtRoot && video.gtRoot !== document.body && video.gtRoot !== document.documentElement) ? video.gtRoot : video.parentNode || video;
        const rect = baseEl.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
            bar.style.display = 'none'; return;
        }

        bar.style.display = 'flex';
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        const barHeight = 34; // 浼樺寲鑳跺泭楂樺害鍗犱綅璁＄畻
        const gap = 10; // 涓庤棰戠殑鍛煎惛璺?        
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

    // 绂诲紑椤甸潰 / 鍒囧悗鍙版椂寮哄埗淇濆瓨鎵€鏈夎棰戣繘搴?    const flushAllProgress = () => {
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

    const showMsg = (txt, video = null, duration = 800) => {
        let uiLayer = (video && video.gtUI) ? video.gtUI : (targetV ? targetV.gtUI : null); let t;
        if (uiLayer) {
            t = uiLayer.querySelector('.gt-toast');
            if (!t) { t = document.createElement('div'); t.className = 'gt-toast'; uiLayer.appendChild(t); } t.style.position = 'absolute';
        } else {
            t = document.getElementById('gt-toast-global');
            if (!t) { t = document.createElement('div'); t.id = 'gt-toast-global'; t.className = 'gt-toast'; document.body.appendChild(t); }
            t.style.position = 'fixed'; t.style.zIndex = '2147483647';
            const isFS = !!getFS() || (targetP && targetP.classList.contains('gt-fullscreen-active'));
            const baseS = getDeviceScale(window.innerHeight, false), TS = baseS > 1.0 ? baseS * 0.75 : baseS, FS = baseS > 1.0 ? baseS * 0.5 : 1.0; 
            const activeS = isFS ? FS : TS;
            t.style.padding = `${4 * activeS}px ${10 * activeS}px`; t.style.borderRadius = `${4 * activeS}px`; t.style.fontSize = `${14 * activeS}px`; t.style.textShadow = `0 0 ${2 * activeS}px #000`;
        }
        t.innerText = txt; t.classList.add('show');
        if (t.gtTimer) clearTimeout(t.gtTimer); t.gtTimer = setTimeout(() => t.classList.remove('show'), duration);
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

    const updateToggleText = (v) => {
        if (!v || !v.gtUI) return;
        const colL = GM_getValue('gt_col_l', 0);
        const colR = GM_getValue('gt_col_r', 0);
        
        const setHtml = (btn, style, side) => {
            if (!btn) return;
            btn.className = `gt-btn-base gt-toggle-btn gt-toggle-${side}`; 
            if (style >= 3) btn.classList.add('gt-info-mode'); else btn.classList.add('gt-classic-mode');
            
            if (style === 1) btn.innerHTML = TT(`<span>...</span>`);
            else if (style === 2) btn.innerHTML = TT(side === 'l' ? `<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke-width="2" stroke="currentColor"></path></svg>` : `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="5" r="2" fill="currentColor"/><circle cx="12" cy="19" r="2" fill="currentColor"/></svg>`);
            else if (style === 3) btn.innerHTML = TT(`<span>${v.playbackRate.toFixed(1)}x</span>`);
            else if (style === 4) btn.innerHTML = TT(`<span>-${formatTime(Math.max(0, v.duration - v.currentTime))}</span>`);
            else if (style === 5) btn.innerHTML = TT(`<span>${formatTime(v.currentTime)} / ${formatTime(v.duration)}</span>`);
            else if (style === 6) { const d = new Date(); btn.innerHTML = TT(`<span>${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}</span>`); }
        };
        if (colL > 0) setHtml(v.gtUI.querySelector('.gt-toggle-l'), colL, 'l');
        if (colR > 0) setHtml(v.gtUI.querySelector('.gt-toggle-r'), colR, 'r');
    };

    setInterval(() => {
        document.querySelectorAll('video').forEach(v => {
            if (v.gtUI && v.gtRoot) {
                const l = GM_getValue('gt_col_l', 0), r = GM_getValue('gt_col_r', 0);
                if (l >= 4 || r >= 4) updateToggleText(v);
            }
        });
    }, 1000);

    const makeToggleDraggable = (btn, side) => {
        let isDragging = false, dragHasMoved = false, startX, startY, initLeft, initTop;
        btn.addEventListener('touchstart', e => {
            e.stopPropagation(); e.stopImmediatePropagation();
            isDragging = false; dragHasMoved = false; startX = e.touches[0].clientX; startY = e.touches[0].clientY;
            initLeft = btn.offsetLeft; initTop = btn.offsetTop;
        }, {passive: false, capture: true});
        btn.addEventListener('touchmove', e => {
            e.stopPropagation(); e.stopImmediatePropagation();
            if (e.touches.length > 1) return;
            const dx = e.touches[0].clientX - startX, dy = e.touches[0].clientY - startY;
            if (Math.abs(dx) > 5 || Math.abs(dy) > 5) { isDragging = true; dragHasMoved = true; }
            if (isDragging) { e.preventDefault(); btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`; }
        }, {passive: false, capture: true});
        btn.addEventListener('touchend', e => {
            e.stopPropagation(); e.stopImmediatePropagation();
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

    GM_registerMenuCommand(i18n.menuCopy, () => {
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
                    /* 绗竴姊槦锛氬叿鏈夋瀬楂樼壒寮傛€х殑涓撶敤鎾斁鍣ㄥ箍鍛婄被鍚嶏紙鍏ㄥ眬瀹夊叏锛?*/
                    .hl-player-notice, .MacPlayer-notice, 
                    .myui-player__box .tips, .tips.close-box,
                    .dplayer-pause-ad, .dplayer-notice, .dplayer-ad, 
                    .artplayer-plugin-ads, .art-ad, .art-notice, 
                    .xgplayer-prompt, .xgplayer-tips, .xgplayer-error,
                    .mui-player-notice, .prism-notice { 
                        opacity: 0 !important; pointer-events: none !important; position: absolute !important; z-index: -2147483648 !important; 
                    }
                    /* 绗簩姊槦锛氭硾鐢ㄥ瀷鏄撹鏉€鐨勫箍鍛婂睘鎬э紝涓ユ牸闄愬埗鍦ㄨ棰戝鍣ㄤ綔鐢ㄥ煙鍐?*/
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
                    .gt-player-root [title*="鍏抽棴骞垮憡"], .gt-player-root [title*="骞垮憡"], 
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
            pbColor: isPbSpec ? pbSites[host].color : GM_getValue('gt_pb_color', CFG.progressBarColor),
            pbOpacity: isPbSpec ? pbSites[host].opacity : GM_getValue('gt_pb_opacity', 0.9),
            pbSiteOnly: isPbSpec,
            gesSiteOnly: isGesSpec,
            ges: { ...activeGes },
            colL: GM_getValue('gt_col_l', 0),
            colR: GM_getValue('gt_col_r', 0)
        };
        
        const sFloatMap = GM_getValue('gt_float_sites', {});
        const isFloatSpec = !!sFloatMap[host];
        originalState.floatSiteOnly = isFloatSpec;
        originalState.floatIcons = [...getActiveFloatIcons()];

        let draftState = { ...originalState };
        draftState.ges = { ...originalState.ges };
        draftState.floatIcons = [...originalState.floatIcons];

        const overlay = document.createElement('div');
        overlay.id = 'gt-settings-overlay';
        overlay.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147483647;background:rgba(0,0,0,0.1);display:flex;align-items:center;justify-content:center;';

        const style = document.createElement('style');
        style.textContent = `
            .gt-panel { background: rgba(20,20,20,0.25); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); color: #fff; width: 90%; max-width: 360px; border-radius: 16px; font-family: system-ui, sans-serif; box-shadow: 0 10px 30px rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.15); display: flex; flex-direction: column; overflow: hidden; height: 78vh; max-height: 550px; min-height: 350px; }
            .gt-view-container { display: flex; width: 400%; transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); flex: 1; min-height: 0; }
            .gt-view { width: 25%; flex-shrink: 0; display: flex; flex-direction: column; height: 100%; min-height: 0; }
            .gt-panel.show-pb .gt-view-container { transform: translateX(-25%); }
            .gt-panel.show-ges .gt-view-container { transform: translateX(-50%); }
            .gt-panel.show-float .gt-view-container { transform: translateX(-75%); }

            .gt-view-header { padding: 20px 20px 10px; flex-shrink: 0; }
            .gt-panel-title { font-size: 18px; font-weight: 700; text-align: center; letter-spacing: 0.5px; margin: 0; }
            .gt-scroll-area { flex: 1; overflow-y: auto; padding: 0 20px; overscroll-behavior: contain; min-height: 0; }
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
        const bufSelectHTML = bufOptions.map(v => `<option value="${v}" ${v === draftState.buf ? 'selected' : ''}>${v === 0 ? 'Default' : v + 's'}</option>`).join('');

        const xModeOptions = [0, 1, 2, 3];
        const xModeSelectHTML = xModeOptions.map(v => `<option value="${v}" ${v === draftState.xmode ? 'selected' : ''}>${i18n['xOpt' + v]}</option>`).join('');

        const colOptions = [0, 1, 2, 3, 4, 5, 6];
        const getColHTML = (val) => colOptions.map(v => `<option value="${v}" ${v === val ? 'selected' : ''}>${i18n['colOpt'+v]}</option>`).join('');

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
        
        dialog.innerHTML = TT(`
            <div class="gt-view-container">
                <div class="gt-view" id="view-main">
                    <div class="gt-view-header"><div class="gt-panel-title">${i18n.menuSettings}</div></div>
                    <div class="gt-scroll-area">
                        <div class="gt-btn gt-btn-nav" id="btn-goto-ges">
                            <span style="pointer-events:none;">${i18n.lblGesSettings}</span><span style="opacity:0.6; pointer-events:none;">鈥?/span>
                        </div>
                        <div class="gt-btn gt-btn-nav" id="btn-goto-pb">
                            <span style="pointer-events:none;">${i18n.lblPbSettings}</span><span style="opacity:0.6; pointer-events:none;">鈥?/span>
                        </div>
                        <div class="gt-btn gt-btn-nav" id="btn-goto-float">
                            <span style="pointer-events:none;">${i18n.lblFloatSettings}</span><span style="opacity:0.6; pointer-events:none;">鈥?/span>
                        </div>
                        <div class="gt-group" style="margin-bottom: 10px;">
                            <div class="gt-group-lbl">${i18n.groupGlobal}</div>
                            <div class="gt-row"><span>${i18n.lblColL}</span><select class="gt-select" id="ui-col-l">${getColHTML(draftState.colL)}</select></div>
                            <div class="gt-row"><span>${i18n.lblColR}</span><select class="gt-select" id="ui-col-r">${getColHTML(draftState.colR)}</select></div>
                            <div class="gt-row"><span>${i18n.lblResume}</span><label class="gt-toggle"><input type="checkbox" id="ui-resume" ${draftState.resume ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblAdblock}</span><label class="gt-toggle"><input type="checkbox" id="ui-adblock" ${draftState.adblock ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblBoost}</span><label class="gt-toggle"><input type="checkbox" id="ui-boost" ${draftState.boost ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblBuf}</span><select class="gt-select" id="ui-buf">${bufSelectHTML}</select></div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl">${i18n.groupSite}</div>
                            <div class="gt-row"><span>${i18n.lblAmbient}</span><label class="gt-toggle"><input type="checkbox" id="ui-ambient" ${draftState.ambient ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row"><span>${i18n.lblXMode}</span><select class="gt-select" id="ui-xmode">${xModeSelectHTML}</select></div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblMargin} (<span id="ui-margin-val">${draftState.margin}</span>px)</span><input type="range" class="gt-range" id="ui-margin" min="0" max="45" value="${draftState.margin}"></div>
                        </div>
                    </div>
                    <div class="gt-footer"><div class="gt-btn gt-btn-primary ui-close-btn">${i18n.btnClose}</div></div>
                </div>

                <div class="gt-view" id="view-pb">
                    <div class="gt-view-header"><div class="gt-panel-title">${i18n.lblPbSettings.replace('馃帹 ', '')}</div></div>
                    <div class="gt-scroll-area">
                        <div class="gt-group" style="margin-bottom: 10px;">
                            <div class="gt-group-lbl">${i18n.groupGlobal}</div>
                            <div class="gt-row"><span>${i18n.lblPbWindowed}</span><label class="gt-toggle"><input type="checkbox" id="ui-pb-win" ${draftState.pbWin ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                            <div class="gt-row" style="margin-bottom: 0;"><span>${i18n.lblPbFullscreen}</span><label class="gt-toggle"><input type="checkbox" id="ui-pb-fs" ${draftState.pbFs ? 'checked' : ''}><span class="gt-slider"></span></label></div>
                        </div>

                        <div class="gt-group" style="margin-bottom: 10px;">
                            <div class="gt-row"><span>${i18n.lblPbColor}</span><input type="color" class="gt-color-picker" id="ui-pb-color" value="${draftState.pbColor}"></div>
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
                            <div class="gt-btn gt-btn-secondary btn-back-main" style="flex:1;">鈥?${i18n.btnBack}</div>
                            <div class="gt-btn gt-btn-primary ui-close-btn" style="flex:1.5;">${i18n.btnClose}</div>
                        </div>
                    </div>
                </div>

                <div class="gt-view" id="view-ges">
                    <div class="gt-view-header"><div class="gt-panel-title">${i18n.lblGesSettings.replace('鉁?', '')}</div></div>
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
                            <div class="gt-btn gt-btn-secondary btn-back-main" style="flex:1;">鈥?${i18n.btnBack}</div>
                            <div class="gt-btn gt-btn-primary ui-close-btn" style="flex:1.5;">${i18n.btnClose}</div>
                        </div>
                    </div>
                </div>

                <div class="gt-view" id="view-float">
                    <div class="gt-view-header"><div class="gt-panel-title">${i18n.lblFloatSettings.replace('馃獰 ', '')}</div></div>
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
                            <div class="gt-btn gt-btn-secondary btn-back-main" style="flex:1;">鈥?${i18n.btnBack}</div>
                            <div class="gt-btn gt-btn-primary ui-close-btn" style="flex:1.5;">${i18n.btnClose}</div>
                        </div>
                    </div>
                </div>

            </div>
        `);

        overlay.style.cssText = 'position:fixed !important; top:0 !important; left:0 !important; width:100vw !important; height:100vh !important; z-index:2147483647 !important; background:rgba(0,0,0,0.4) !important; display:flex !important; align-items:center !important; justify-content:center !important; margin:0 !important; padding:0 !important;';
        
        overlay.appendChild(style);
        overlay.appendChild(dialog);
        
        const topEl = document.fullscreenElement || document.webkitFullscreenElement || document.querySelector('.gt-fullscreen-active') || document.documentElement || document.body;
        topEl.appendChild(overlay);

        broadcastMsg({ type: 'gt_force_show_ui', show: true });

        const btnPb = dialog.querySelector('#btn-goto-pb');
        const btnGes = dialog.querySelector('#btn-goto-ges');
        const btnFloat = dialog.querySelector('#btn-goto-float');
        
        if (btnPb) {
            const handler = (e) => { e.preventDefault(); e.stopPropagation(); dialog.classList.add('show-pb'); dialog.classList.remove('show-ges', 'show-float'); };
            btnPb.addEventListener('click', handler);
            btnPb.addEventListener('touchend', handler);
        }
        if (btnGes) {
            const handler = (e) => { e.preventDefault(); e.stopPropagation(); dialog.classList.add('show-ges'); dialog.classList.remove('show-pb', 'show-float'); };
            btnGes.addEventListener('click', handler);
            btnGes.addEventListener('touchend', handler);
        }
        if (btnFloat) {
            const handler = (e) => { e.preventDefault(); e.stopPropagation(); dialog.classList.add('show-float'); dialog.classList.remove('show-pb', 'show-ges'); };
            btnFloat.addEventListener('click', handler);
            btnFloat.addEventListener('touchend', handler);
        }
        dialog.querySelectorAll('.btn-back-main').forEach(btn => {
            const handler = (e) => { e.preventDefault(); e.stopPropagation(); dialog.classList.remove('show-pb', 'show-ges', 'show-float'); };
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
            dialog.style.setProperty('--gt-pb-color', draftState.pbColor);
            dialog.querySelector('#ui-pb-swatches').innerHTML = TT(renderSwatches());
            bindSwatchEvents(); 
            broadcastMsg({ type: 'gt_pb_update', win: draftState.pbWin, fs: draftState.pbFs, color: draftState.pbColor, opacity: draftState.pbOpacity });
        };

        dialog.querySelector('#ui-col-l').addEventListener('change', (e) => { draftState.colL = parseInt(e.target.value); updateToggleText(targetV); broadcastMsg({ type: 'gt_col_update' }); });
        dialog.querySelector('#ui-col-r').addEventListener('change', (e) => { draftState.colR = parseInt(e.target.value); updateToggleText(targetV); broadcastMsg({ type: 'gt_col_update' }); });
        dialog.querySelector('#ui-pb-win').addEventListener('change', (e) => { draftState.pbWin = e.target.checked; pushPbState(); });
        dialog.querySelector('#ui-pb-fs').addEventListener('change', (e) => { draftState.pbFs = e.target.checked; pushPbState(); });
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
            
            broadcastMsg({ type: 'gt_pb_update', win: originalState.pbWin, fs: originalState.pbFs, color: originalState.pbColor, opacity: originalState.pbOpacity });
            GM_setValue('gt_col_l', originalState.colL);
            GM_setValue('gt_col_r', originalState.colR);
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
            GM_setValue('gt_col_l', draftState.colL);
            GM_setValue('gt_col_r', draftState.colR);

            if (draftState.pbSiteOnly) {
                pbSites[host] = { color: draftState.pbColor, opacity: draftState.pbOpacity };
                GM_setValue('gt_pb_sites', pbSites);
            } else {
                delete pbSites[host];
                GM_setValue('gt_pb_sites', pbSites);
                GM_setValue('gt_pb_color', draftState.pbColor);
                GM_setValue('gt_pb_opacity', draftState.pbOpacity);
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
        
        ['touchstart', 'touchmove', 'touchend', 'click', 'dblclick', 'mousedown', 'mouseup'].forEach(evt => { dialog.addEventListener(evt, (e) => { e.stopPropagation(); }); });
        ['touchend', 'mouseup', 'click'].forEach(evt => {
            overlay.addEventListener(evt, (e) => {
                if (e.target === overlay) { e.preventDefault(); e.stopPropagation(); closeAndRevert(); }
            }, { capture: true, passive: false });
        });
    };

    GM_registerMenuCommand(i18n.menuSettings || '鈿欙笍 缁煎悎鎺у埗闈㈡澘', openSettingsPanel);

    // 鍓ч泦鐗囧ご/鐗囧熬鑿滃崟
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
    GM_registerMenuCommand(i18n.menuSetIntro || '馃搶 璁板綍鐗囧ご缁撴潫鐐?, () => {
        const v = getActiveVideoForMenu();
        if (!v) { alert(i18n.noVideo || '鏈壘鍒拌棰?); return; }
        if (!getSeriesKey()) { showMsg(i18n.noSeries || '鏃犳硶璇嗗埆鍓у悕', v); return; }
        if (setSeriesSkip('intro', v.currentTime)) {
            showMsg((i18n.setIntroOk || '宸茶褰曠墖澶寸粨鏉? ') + formatTime(v.currentTime), v);
        }
    });
    GM_registerMenuCommand(i18n.menuSetOutro || '馃搶 璁板綍鐗囧熬寮€濮嬬偣', () => {
        const v = getActiveVideoForMenu();
        if (!v) { alert(i18n.noVideo || '鏈壘鍒拌棰?); return; }
        if (!getSeriesKey()) { showMsg(i18n.noSeries || '鏃犳硶璇嗗埆鍓у悕', v); return; }
        if (setSeriesSkip('outro', v.currentTime)) {
            showMsg((i18n.setOutroOk || '宸茶褰曠墖灏惧紑濮? ') + formatTime(v.currentTime), v);
        }
    });
    GM_registerMenuCommand(i18n.menuClearSkip || '馃棏锔?娓呴櫎鏈墽璺宠繃璁剧疆', () => {
        const v = getActiveVideoForMenu();
        if (clearSeriesSkip()) {
            showMsg(i18n.clearSkipOk || '宸叉竻闄ゆ湰鍓ц烦杩囪缃?, v);
        } else {
            showMsg(i18n.noSeries || '鏃犳硶璇嗗埆鍓у悕', v);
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
        const nativeProgStyle = isNativeFull ? `height: 4px !important; bottom: env(safe-area-inset-bottom, 2px) !important;` : ``;

        const offX = `calc(${10 * S}px + var(--gt-margin-x, 0px))`;
        const fsOffX = `calc(20px + var(--gt-margin-x, 0px))`;

        return `
        #${uid} { position: absolute !important; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none !important; z-index: 2147483647 !important; }
        #${uid} .gt-mini-progress { position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: rgba(255,255,255,0.15); z-index: 2147483640; pointer-events: none; overflow: hidden; transition: height 0.2s, opacity 0.3s; box-shadow: 0 -1px 1px rgba(0,0,0,0.2); ${nativeProgStyle} opacity: var(--gt-pb-opacity, 0.9) !important; display: var(--gt-pb-display-w, block) !important; }
        #${uid} .gt-mini-progress .gt-ab-marker-a, #${uid} .gt-mini-progress .gt-ab-marker-b { position: absolute; top: -1px; width: 3px; height: calc(100% + 2px); background: var(--gt-ab-color, #00FFCC) !important; border-radius: 2px; z-index: 30; pointer-events: none; box-shadow: 0 0 6px var(--gt-ab-color, #00FFCC) !important; transition: left 0.1s; }
        
        #${uid} .gt-mini-progress .gt-buffer { position: absolute; height: 100%; left: 0; top: 0; width: 0%; transition: width 0.2s linear; z-index: 15; background: rgba(255,255,255,0.4) !important; border-right: 1px solid rgba(255,255,255,0.9); box-shadow: 1px 0 3px rgba(0,0,0,0.5); pointer-events: none; }
        #${uid} .gt-mini-progress .gt-fill { position: relative; height: 100%; width: 0%; transition: width 0.1s linear; z-index: 20; background: var(--gt-pb-color, ${CFG.progressBarColor}) !important; box-shadow: 0 0 4px var(--gt-pb-color, ${CFG.progressBarColor}) !important; }
        #${uid} .gt-mini-progress .gt-seek-marker { position: absolute; top: -1px; width: 2px; height: calc(100% + 2px); background: #fff !important; z-index: 25; pointer-events: none; box-shadow: 0 0 6px #fff !important; transition: left 0.1s, opacity 0.2s; }

        :fullscreen #${uid} .gt-mini-progress, .gt-fullscreen-active #${uid} .gt-mini-progress { height: 3px !important; display: var(--gt-pb-display-f, block) !important; }
        
        #${uid} .gt-lock-shield { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 2147483645; background: rgba(0,0,0,0); touch-action: none; display: none; pointer-events: auto; }
        :fullscreen #${uid} .gt-lock-shield, .gt-fullscreen-active #${uid} .gt-lock-shield { position: fixed !important; top: 0 !important; left: 0 !important; width: 100vw !important; height: 100vh !important; }
        
        #${uid} .gt-btn-base { position: absolute; width: ${26 * S}px; height: ${26 * S}px; display: flex; align-items: center; justify-content: center; z-index: 2147483647; opacity: 0; pointer-events: none; transition: opacity 0.3s ease, transform 0.15s ease; border: none; background: transparent; color: rgba(255, 255, 255, 0.95); filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.8)); }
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
        #${uid} .gt-toggle-btn span { font-size: ${11 * S}px; font-weight: 800; font-family: system-ui; font-variant-numeric: tabular-nums; line-height: 1; white-space: nowrap !important; padding: 0 !important; }
        #${uid} .gt-info-mode { background: transparent !important; color: #fff !important; text-shadow: 0 1px 2px rgba(0,0,0,0.8); border: none !important; }
        #${uid} .gt-classic-mode { background: transparent !important; color: #fff !important; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.8)); border: none !important; }
        
        #${uid}:not(.gt-ui-visible) .gt-classic-mode { opacity: 0 !important; pointer-events: none !important; }
        
        #${uid} .gt-rotate-btn { top: ${10 * S}px; left: ${offX}; }
        #${uid} .gt-seek-mode-btn { top: ${10 * S}px; left: ${offX}; }
        #${uid} .gt-seek-val-btn { top: ${(10 + 28) * S}px; left: ${offX}; }
        #${uid} .gt-jump-btn { top: ${(10 + 56) * S}px; left: ${offX}; }
        #${uid} .gt-fit-btn { top: ${(10 + 84) * S}px; left: ${offX}; }
        #${uid} .gt-shot-btn { top: ${(10 + 112) * S}px; left: ${offX}; }
        
        #${uid} .gt-reset-speed-btn { top: ${(10 + 140) * S}px; left: ${offX}; width: auto !important; padding: 0 ${4 * S}px; }
        #${uid} .gt-ab-btn { top: ${10 * S}px; left: calc(${offX} + ${36 * S}px); width: ${36 * S}px !important; padding: 0 !important; }
        #${uid} .gt-abc-btn { top: ${10 * S}px; left: calc(${offX} + ${(36 + 40) * S}px); width: ${28 * S}px !important; padding: 0 !important; }

        #${uid} .gt-xmode-btn { display: none; }
        #${uid} .gt-pip-btn { top: ${10 * S}px; right: ${offX}; }
        #${uid} .gt-lock-btn { top: calc(50% - ${32 * S}px); right: ${offX}; transform: translateY(-50%); }
        #${uid} .gt-mode-btn { top: calc(50% + ${32 * S}px); right: ${offX}; transform: translateY(-50%); }
        #${uid} .gt-reset-zoom-btn { top: calc(50% + ${62 * S}px); right: ${offX}; transform: translateY(-50%); }
        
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
        :fullscreen #${uid} .gt-shot-btn, .gt-fullscreen-active #${uid} .gt-shot-btn { top: calc(20px + ${240 * FS}px) !important; left: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-copy-btn, .gt-fullscreen-active #${uid} .gt-copy-btn { top: calc(20px + ${288 * FS}px) !important; left: ${fsOffX} !important; }
        
        :fullscreen #${uid} .gt-reset-speed-btn, .gt-fullscreen-active #${uid} .gt-reset-speed-btn { top: calc(20px + ${336 * FS}px) !important; left: ${fsOffX} !important; padding: 0 8px !important; }
        :fullscreen #${uid} .gt-ab-btn, .gt-fullscreen-active #${uid} .gt-ab-btn { top: 20px !important; left: calc(${fsOffX} + ${48 * FS}px) !important; width: ${48 * FS}px !important; padding: 0 !important; }
        :fullscreen #${uid} .gt-abc-btn, .gt-fullscreen-active #${uid} .gt-abc-btn { top: 20px !important; left: calc(${fsOffX} + ${(48 + 54) * FS}px) !important; width: ${36 * FS}px !important; padding: 0 !important; }

        :fullscreen #${uid} .gt-xmode-btn, .gt-fullscreen-active #${uid} .gt-xmode-btn { display: flex !important; top: calc(20px + ${48 * FS}px) !important; right: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-pip-btn, .gt-fullscreen-active #${uid} .gt-pip-btn { top: 20px !important; right: ${fsOffX} !important; }
        :fullscreen #${uid} .gt-lock-btn, .gt-fullscreen-active #${uid} .gt-lock-btn { top: calc(50% - ${35 * FS}px) !important; right: ${fsOffX} !important; transform: translateY(-50%) !important; }
        :fullscreen #${uid} .gt-mode-btn, .gt-fullscreen-active #${uid} .gt-mode-btn { top: calc(50% + ${35 * FS}px) !important; right: ${fsOffX} !important; transform: translateY(-50%) !important; }
        :fullscreen #${uid} .gt-reset-zoom-btn, .gt-fullscreen-active #${uid} .gt-reset-zoom-btn { top: calc(50% + ${75 * FS}px) !important; right: ${fsOffX} !important; transform: translateY(-50%) !important; }
        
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
            gap: 10px !important;             /* 銆愮缉灏忓浘鏍囬棿璺濄€戝噺灏忓搴?*/
            padding: 6px 14px !important;     /* 銆愮缉灏忎笂涓嬪乏鍙冲唴杈硅窛銆戝噺灏忛珮搴﹀拰瀹藉害 */
            background: rgba(30, 30, 30, 0.15) !important;  /* 銆愬鍔犻€忔槑搴︺€戜娇棰滆壊鏇存祬 */
            backdrop-filter: blur(5px);      /* 銆愬寮烘瘺鐜荤拑鏁堟灉銆戞洿鎺ヨ繎鐪熷疄鐜荤拑璐ㄦ劅 */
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
            margin: 2px 0 0 0 !important;     /* 銆愬浘鏍囧線涓嬫帀涓€鐐广€戦€氳繃 top margin 寰皟涓績鍋忎笂闂 */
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

        // 銆愪慨澶?a銆戯細鎵╁厖鎸夐挳鏌ユ壘鑼冨洿锛岃法瑙嗛灞傚拰鎮诞灞傚弻鍚戝鍧€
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
                btnAb.innerHTML = TT(`<span>A路B</span>`);
            } else if (vState.abLoop.state === 1) {
                btnAb.innerHTML = TT(`<span style="color:var(--gt-pb-color, #FF6699);">A路</span>`);
            } else {
                btnAb.innerHTML = TT(`<span style="color:var(--gt-pb-color, #FF6699);">A鈫擝</span>`);
            }
        }
        
        if (btnAbc && vState && vState.abLoop) {
            if (vState.abLoop.state === 2 || vState.abLoop.state === 3) {
                btnAbc.classList.remove('hidden-by-state');
                const mainColor = 'var(--gt-pb-color, #FF6699)';
                const compColor = 'var(--gt-ab-color, #00FFCC)';
                if (vState.abLoop.state === 2) {
                    btnAbc.innerHTML = TT(`<span style="color:${mainColor}; font-weight:900; text-shadow: 0 0 2px rgba(0,0,0,0.5);">鈥?C</span>`);
                } else {
                    btnAbc.innerHTML = TT(`<span style="color:${compColor}; font-weight:900; text-shadow: 0 0 2px rgba(0,0,0,0.5);">鈻?C</span>`);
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
        
        // 銆愬姩鐢婚棯鐑佷慨澶嶃€戯細绮惧噯鍒ゅ畾鏄惁闇€瑕佽浆绉昏妭鐐癸紝閬垮厤鍙嶅鎻掓嫈 DOM 瀵艰嚧鍔ㄧ敾閲嶇疆
        Object.keys(floatMap).forEach(key => {
            const cls = floatMap[key];
            const btn = uiLayer.querySelector('.'+cls) || (video.gtFloatBar ? video.gtFloatBar.querySelector('.'+cls) : null);
            if (!btn) return;
            
            const shouldFloat = (!isFS && activeFloats.includes(key));
            
            if (shouldFloat && video.gtFloatBar) {
                // 濡傛灉搴旇鍦ㄦ偓娴獥涓斿綋鍓嶄笉鍦紝鎵嶅彂鐢?DOM 杞Щ
                if (btn.parentNode !== video.gtFloatBar) {
                    video.gtFloatBar.appendChild(btn);
                    btn.style.position = 'relative'; 
                    btn.style.display = 'flex'; 
                    btn.classList.remove('gt-col-hidden', 'hidden-by-state');
                }
            } else {
                // 濡傛灉涓嶈鎮诞涓斿綋鍓嶈繕鍦ㄦ偓娴獥鍐咃紝鍒欏洖鏀惰嚦鍘熺敓鍥惧眰
                if (btn.parentNode !== uiLayer) {
                    uiLayer.appendChild(btn);
                    btn.style.position = 'absolute'; 
                    btn.style.display = ''; 
                }
                // 鍘熺敓灞備笓灞為€昏緫锛氶殣钘忕嫭绔嬬増鎷疯礉鎸夐挳
                if (cls === 'gt-copy-btn' && btn.parentNode === uiLayer) {
                    btn.classList.add('gt-col-hidden');
                    btn.style.display = 'none'; 
                }
            }
        });

        if (!isFS && activeFloats.length > 0 && video.gtFloatBar) {
            updateFloatBarPos(video);
        }

        const colL = GM_getValue('gt_col_l', 0);
        const colR = GM_getValue('gt_col_r', 0);
        const tglL = uiLayer.querySelector('.gt-toggle-l');
        const tglR = uiLayer.querySelector('.gt-toggle-r');
        if (vState.expL === undefined) vState.expL = false;
        if (vState.expR === undefined) vState.expR = false;

        const applyColLayout = (side, tgl, colType, expState, btnList) => {
            if (!tgl) return;
            const isFloated = (clsName) => (!isFS && activeFloats.some(key => floatMap[key] === clsName));

            if (colType === 0) {
                tgl.style.display = 'none';
                btnList.forEach(cls => { 
                    if (isFloated(cls)) return;
                    const b = uiLayer.querySelector('.'+cls); 
                    if (b) { b.classList.remove('gt-col-hidden'); b.style.removeProperty('top'); b.style.removeProperty('left'); b.style.removeProperty('right'); b.style.removeProperty('margin'); b.style.removeProperty('transform'); } 
                });
                if (side === 'l') { ['gt-ab-btn', 'gt-abc-btn'].forEach(cls => { const b = uiLayer.querySelector('.'+cls); if (b) { b.classList.remove('gt-col-hidden'); b.style.removeProperty('top'); b.style.removeProperty('left'); b.style.removeProperty('right'); b.style.removeProperty('margin'); } }); }
                return;
            }
            
            tgl.style.display = 'flex';
            updateToggleText(video); 

            const uiRect = uiLayer.getBoundingClientRect(); 
            const cw = uiRect.width || window.innerWidth;
            const ch = uiRect.height || window.innerHeight;
            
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
            
            const S = getDeviceScale(ch, video.dataset.gtIsPreview === 'true', nativeVideoEl === video);
            const FS = S > 1.0 ? S * 0.5 : 1.0;
            const bHeight = isFS ? 38 * FS : 26 * S; 
            const tglWidth = Math.max(bHeight, tgl.getBoundingClientRect().width); 
            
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
                tgl.style.setProperty('left', `${currentX}px`, 'important');
                tgl.style.setProperty('right', 'auto', 'important');
            } else {
                currentRight = pXorR * cw;
                const minR = edgeGapX;
                const maxR = cw / 2 - tglWidth;
                currentRight = Math.max(minR, Math.min(maxR, currentRight));
                tgl.style.setProperty('right', `${currentRight}px`, 'important');
                tgl.style.setProperty('left', 'auto', 'important');
            }
            
            tgl.style.setProperty('top', `${currentY}px`, 'important');

            if (expState) {
                const margin = 10;
                let top = currentY + bHeight + margin;
                
                let visCount = 0;
                btnList.forEach(cls => { 
                    if (isFloated(cls)) return;
                    const b = uiLayer.querySelector('.'+cls); 
                    if(b && !b.classList.contains('hidden-by-state')) visCount++; 
                });
                const listH = visCount * (bHeight + 5);
                
                if (top + listH > ch - margin) {
                    top = currentY - margin - listH;
                }
                top = Math.max(margin, top); 
                
                let renderIndex = 0;
                let firstVisibleTop = null; 
                btnList.forEach((cls) => {
                    const b = uiLayer.querySelector('.'+cls); 
                    if (!b) return; 
                    if (isFloated(cls)) return; 
                    
                    b.classList.remove('gt-col-hidden');
                    
                    if (!b.classList.contains('hidden-by-state')) {
                        const currentTop = top + renderIndex * (bHeight + 5);
                        if (firstVisibleTop === null) firstVisibleTop = currentTop;

                        b.style.setProperty('top', `${currentTop}px`, 'important'); 
                        if (side === 'l') {
                            b.style.setProperty('left', `${currentX}px`, 'important'); 
                            b.style.setProperty('right', `auto`, 'important');
                        } else {
                            b.style.setProperty('right', `${currentRight}px`, 'important'); 
                            b.style.setProperty('left', `auto`, 'important');
                        }
                        
                        b.style.setProperty('transform', 'none', 'important');
                        renderIndex++;
                    }
                });

                if (side === 'l' && firstVisibleTop !== null) {
                    const abBtn = uiLayer.querySelector('.gt-ab-btn'), abcBtn = uiLayer.querySelector('.gt-abc-btn');
                    const offset1 = isFS ? 48*FS : 36*S;
                    const offset2 = isFS ? 102*FS : 76*S;
                    if (abBtn) { abBtn.classList.remove('gt-col-hidden'); abBtn.style.setProperty('top', `${firstVisibleTop}px`, 'important'); abBtn.style.setProperty('left', `${currentX + offset1}px`, 'important'); abBtn.style.setProperty('right', `auto`, 'important'); abBtn.style.setProperty('transform', 'none', 'important'); }
                    if (abcBtn) { abcBtn.classList.remove('gt-col-hidden'); abcBtn.style.setProperty('top', `${firstVisibleTop}px`, 'important'); abcBtn.style.setProperty('left', `${currentX + offset2}px`, 'important'); abcBtn.style.setProperty('right', `auto`, 'important'); abcBtn.style.setProperty('transform', 'none', 'important'); }
                }

            } else {
                btnList.forEach(cls => { 
                    if (isFloated(cls)) return;
                    const b = uiLayer.querySelector('.'+cls); 
                    if (b) { b.classList.add('gt-col-hidden'); b.style.removeProperty('transform'); } 
                });
                if (side === 'l') { ['gt-ab-btn', 'gt-abc-btn'].forEach(cls => { const b = uiLayer.querySelector('.'+cls); if (b) b.classList.add('gt-col-hidden'); }); }
            }
        };

        if (tglL && tglR) {
            if (!vState.isScreenLocked) {
                applyColLayout('l', tglL, colL, vState.expL, ['gt-rotate-btn', 'gt-seek-mode-btn', 'gt-seek-val-btn', 'gt-jump-btn', 'gt-fit-btn', 'gt-shot-btn', 'gt-reset-speed-btn']);
                applyColLayout('r', tglR, colR, vState.expR, ['gt-pip-btn', 'gt-lock-btn', 'gt-mode-btn', 'gt-reset-zoom-btn', 'gt-xmode-btn']);
            } else {
                tglL.style.display = 'none'; tglR.style.display = 'none';
            }
        }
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
        bar.innerHTML = TT('<div class="gt-ab-marker-a" style="display:none;"></div><div class="gt-ab-marker-b" style="display:none;"></div><div class="gt-buffer"></div><div class="gt-fill"></div><div class="gt-seek-marker" style="opacity:0;"></div>');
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

        // 璺宠浆鍒版寚瀹氭椂闂达紙鏀寔缁濆 / 鐩稿锛?        const jumpBtn = document.createElement('div'); jumpBtn.className = 'gt-btn-base gt-jump-btn'; jumpBtn.innerHTML = TT(SVG_JUMP);
        bindTap(jumpBtn, () => {
            const input = prompt(i18n.jumpPrompt, '');
            if (input === null) return; // 鐢ㄦ埛鍙栨秷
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
            const current = video.style.objectFit || 'contain';
            const next = fits[(fits.indexOf(current) + 1) % fits.length];
            video.style.objectFit = next;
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
            // 鍚堝苟鑷€屾墜鏈烘祻瑙堝櫒瑙︽懜鎵嬪娍銆嶏細鍘绘帀 disablePictureInPicture 闄愬埗锛岄€€鍑烘椂鎭㈠鎾斁鐘舵€?            bindTap(pipBtn, () => {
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
        
        const tglL = document.createElement('div'); tglL.className = 'gt-btn-base gt-toggle-btn gt-toggle-l hidden-by-state'; makeToggleDraggable(tglL, 'l'); uiLayer.appendChild(tglL);
        const tglR = document.createElement('div'); tglR.className = 'gt-btn-base gt-toggle-btn gt-toggle-r hidden-by-state'; makeToggleDraggable(tglR, 'r'); uiLayer.appendChild(tglR);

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
        // 棣栨纰板埌鐪熷疄 video 鏃舵縺娲诲叏灞€鎸傞挬锛堥潪瑙嗛绔欐鍓嶉浂娉ㄥ叆锛?        try { ensureActivated('initVideoCore'); } catch (e) {}
        video.dataset.gtCoreInit = 'true';

        // 銆愭寜闇€鍔犺浇銆戞崟鑾峰埌鎾斁鍣ㄧ粍浠跺悗锛屾墠婵€娲诲幓骞垮憡妯″潡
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

            // 鏆傚仠鏃剁珛鍗充繚瀛樿繘搴?            video.addEventListener('pause', () => {
                if (video.currentTime > 2 && !video.ended) saveProgress(video);
            });
            // 鍗冲皢鎾畬鏃朵篃瀛樹竴娆★紙鏂逛究鏍囪宸茬湅瀹岋級
            video.addEventListener('ended', () => {
                if (video.duration > 10) {
                    const key = getVideoKey(video, true);
                    let history = GM_getValue('gt_video_history', {});
                    // 鐪嬪畬鍚庢竻闄ゆ柇鐐癸紝涓嬫浠庡ご锛堟垨鐢辩墖澶磋烦杩囨帴绠★級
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

            // 鍚屽悕鍓ч泦鑷姩璺宠繃鐗囧ご/鐗囧熬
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
            }

            updateBufferVisual();

            const cL = GM_getValue('gt_col_l', 0);
            const cR = GM_getValue('gt_col_r', 0);
            if (cL >= 4 || cR >= 4) {
                updateToggleText(video);
            }
        });

        video.addEventListener('pause', () => { if (Date.now() < enforceStateUntil && enforceTarget === 'playing') video.play().catch(()=>{}); });
        video.addEventListener('play', () => {
            if (Date.now() < enforceStateUntil && enforceTarget === 'paused') video.pause();
            // 寮€鎾椂灏濊瘯璺宠繃鐗囧ご
            setTimeout(() => tryAutoSkip(video), 400);
        });
        // 鎹㈤泦鍚庨噸缃烦杩囨爣璁?        video.addEventListener('loadedmetadata', () => {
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
        
        // 闈炶棰戠珯锛氭帰娴嬫湡鏈夐檺锛涙縺娲诲悗鎴栧凡鐭ヨ棰戠珯鎵嶉暱鏈熸壂鎻?        let __gtScanTicks = 0;
        const __gtScanTimer = setInterval(() => {
            __gtScanTicks++;
            scanAndInitCore();
            if (!__gtFullyActivated && !isKnownVideoSite() && __gtScanTicks > 20) {
                clearInterval(__gtScanTimer);
            }
        }, 1500);

        ['play', 'loadedmetadata'].forEach(evt => {
            document.addEventListener(evt, (e) => {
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
                ? `<div class="gt-arrows"><span>鈥?/span><span class="gt-arrow-slide-l">鈥?/span></div><span class="gt-seek-text gt-pop-anim">-${seekMode==='sec'?seekAccumulator:Math.round(seekAccumulator*fpsMode)}${seekMode==='sec'?'':i18n.frameUnit}</span>` 
                : `<span class="gt-seek-text gt-pop-anim">+${seekMode==='sec'?seekAccumulator:Math.round(seekAccumulator*fpsMode)}${seekMode==='sec'?'':i18n.frameUnit}</span><div class="gt-arrows"><span class="gt-arrow-slide-r">鈥?/span><span>鈥?/span></div>`);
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
        const isEx = isExcludedZone(e);
        // 銆愪慨澶?銆戯細濡傛灉瑙︽懜鐐瑰湪鎮诞绐楃瓑鎺掗櫎鍖哄煙鍐?!isEx)锛屾墠鍏佽娓呯┖ UI 鏄剧ず鐘舵€?        if (!getFS() && !isEx) { document.querySelectorAll('.plyr--fullscreen-active, .jw-flag-fullscreen, .gt-fullscreen-active, .gt-ui-visible').forEach(el => { el.classList.remove('plyr--fullscreen-active', 'jw-flag-fullscreen', 'gt-fullscreen-active', 'gt-ui-visible'); el.style.cssText = ''; }); }
        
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

    // 闈炶棰戦〉锛氫笉绔嬪埢鎸傚叏灞€瑙︽懜/缃戠粶锛涗粎杞婚噺鎺㈡祴 video
    // 宸茬煡瑙嗛绔欙細鍙珛鍗虫縺娲绘墜鍔夸笌鍡呮帰
    if (isKnownVideoSite()) {
        ensureActivated('known-video-site');
    } else {
        let __gtProbeTries = 0;
        const __gtMaxProbe = 40; // ~20s
        const __gtProbe = () => {
            __gtProbeTries++;
            const hasVideo = !!(document.querySelector && document.querySelector('video'));
            if (hasVideo) {
                ensureActivated('video-detected');
                return true;
            }
            if (__gtProbeTries >= __gtMaxProbe) {
                // 纭鏃犺棰戯細鍋滄鎺㈡祴锛屾暣椤典繚鎸侀浂娉ㄥ叆鐘舵€?                return true;
            }
            return false;
        };
        if (!__gtProbe()) {
            const __gtProbeTimer = setInterval(() => {
                if (__gtProbe()) clearInterval(__gtProbeTimer);
            }, 500);
            // DOM 鍙樺寲鏃舵彁鍓嶅彂鐜?video
            try {
                const mo = new MutationObserver(() => {
                    if (document.querySelector('video')) {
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

})();
