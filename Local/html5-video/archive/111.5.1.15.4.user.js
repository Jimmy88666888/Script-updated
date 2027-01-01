// ==UserScript==
// @name       🖥️ HTML5视频播放工具（电脑版）
// @name:zh-CN 🖥️ HTML5视频播放工具（电脑版）
// @name:en    🖥️ HTML5 Video Playing Tools (Desktop)
// @name:fr    🖥️ Outils de lecture vidéo HTML5 (version PC)

// @icon       data:image/png;base64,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
// @icon64     data:image/png;base64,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
// @version      111.5.1.15.4
// @description  视频截图；切换画中画；缓存视频；万能网页全屏；自动跳过同名剧集片头片尾；常用快捷键（空格/K 播放暂停、J/L 快退快进10秒、方向键、音量、数字键跳转进度、D/F 帧步进、C/X/Z 变速、R 重置速度、Q 静音、P 截图、I 画中画、M 缓存、N 下一集、回车/Shift+回车/W 全屏、H 快捷键面板、Shift+[ / ] 片头片尾时间）。全站通用，站点增强支持油管、B站、优酷、爱奇艺、腾讯、芒果、斗鱼、虎牙等。 排除社交信息流、短视频、音乐、社区论坛、协作文档、邮箱、支付登录与 AI 对话站等非视频主场景站点。；全屏触摸板手势（双指滑动调进度/音量、捏合调速）；贴屏幕边播放进度条（任意播放页，顶部/底部、颜色可调）；iframe 内嵌播放器同样可用（顶层按键自动转发、框架网页全屏）
// @description:en  Screenshot, PiP, cache, any-page fullscreen, auto-skip intro/outro for same-named series, and hotkeys (Space/K play, J/L ±10s, arrows, digits to seek, D/F frame step, C/X/Z speed, R reset, Q mute, P shot, I PiP, M cache, N next, Enter/Shift+Enter/W fullscreen, H shortcut panel).; fullscreen trackpad gestures (swipe to seek/volume, pinch for speed); embedded iframe players: the top page hotkeys are forwarded into the frame and page fullscreen wraps the frame
// @description:fr  Capture d'ecran, image dans l'image, cache video, plein ecran universel, saut automatique des generiques des series homonymes et nombreux raccourcis clavier (espace/K lecture, J/L plus ou moins 10 s, fleches, chiffres, D/F image par image, C/X/Z vitesse, R reinitialiser, Q muet, P capture, I PiP, M cache, N episode suivant, Entree/Maj+Entree/W plein ecran, H panneau des raccourcis).; lecteurs en iframe : raccourcis de la page transmis dans le cadre et plein ecran qui encadre l'iframe
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新，本脚本因历史首位到过 100 取 111）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-28 111.5.1.15.4 全面复查：收窄 hasBar（去掉裸 .controls）、FullScreen 进入前检测宿主 isConnected 并重绑、isFull 补 msFullscreenElement、tip 在 VIDEO 全屏宿主上直接跳过、checkUI 刷新失效 _fs；延续 15.3 壳判定收紧
// @changelog   2026-12-28 111.5.1.15.3 优化全屏宿主判定：去掉壳正则里的裸 video/player/html5，避免 video-container 等布局壳误判；有明确控制条/已知播放器壳/近同尺寸多子节点才对容器全屏，过大布局壳仍回退 video；tipHost 在裸 video 全屏时不再误挂不可见父级
// @changelog   2026-12-26 111.5.1.15.2 回退 15.1 的全屏判定：实测 15.1（对 <video> 全屏）反而唤不出原生控制条，恢复 14.2 的容器全屏判定（播放器壳 / 站点控制条 / 同尺寸多子节点），原生条靠 15.0 的「贴边进度条全屏让位到顶部」露出来；「全屏直接对视频全屏」开关保留作可选
// @changelog   2026-12-26 111.5.1.15.0 修复全屏后浏览器原生控制条不显示 / 点不动：站点用原生条时贴边进度条全屏自动让位到顶部；面板新增「全屏让位原生控制条」「全屏直接对视频全屏」
// @changelog   2026-12-26 111.5.1.14.2 修复全屏/铺满后原生播放条被盖住：画面模式 video 不再用超高 z-index；无播放器壳时仍对 video 全屏以唤出浏览器原生控制条

// @author       Jackson Smith
// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
// @license      MIT
// @namespace  local.edge-userscripts/html5-video
// @license    MIT
// @match      *://*/*
// @inject-into content
// @run-at     document-start
// @all-frames  true
// @grant      GM_addStyle
// @grant      GM_info
// @grant      window.onurlchange
// @grant      unsafeWindow
// @grant      GM_registerMenuCommand
// @grant      GM_unregisterMenuCommand
// @grant      GM_setValue
// @grant        GM_listValues
// @grant      GM_getValue
// @grant      GM_xmlhttpRequest
// @connect    *
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/html5-video/html5-video-PC.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/html5-video/html5-video-PC.user.js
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
// @exclude      *://*.spotify.com/*
// @exclude      *://music.youtube.com/*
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
// @exclude      *://*.x.com/*
// @exclude      *://*.twitter.com/*
// @exclude      *://*.youtube.com/shorts*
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
// @exclude      *://*.tmall.com/*/login*
// @exclude      *://*.taobao.com/*/login*
// @exclude      *://*.amazon.*/ap/signin*
// @exclude      *://*.amazon.*/checkout*
// @exclude      *://*.ebay.com/signin*
// @exclude      *://*.wikipedia.org/*
// @exclude      *://*.wikimedia.org/*
// @exclude      *://*.baike.baidu.com/*
// @exclude      *://*.moegirl.org*

// ==/UserScript==
/* globals jQuery, $, Vue */
/* ==== 视频站白名单（v100.2.5）====
 * 与手机版共用同一存储键 gt_hosts_wl，两边名单互通（txt/JSON 都能导入）。
 * 命中白名单的站点无视下面的「非视频主场景」主机黑名单；登录/支付一类路径仍然跳过，
 * 免得在手势和嗅探不该出现的地方插 UI。
 */
const __gtWlKey = 'gt_hosts_wl';
const __gtWlNorm = (raw) => {
	let s = String(raw || '').trim().toLowerCase();
	if (!s) return '';
	s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//, '').split(/[\/?#]/)[0];
	return s.replace(/^\*\./, '').replace(/^www\./, '').replace(/:\d+$/, '');
};
let __gtWlCache = null;
// 别的标签页改了名单就丢掉缓存，免得菜单里看到旧列表
try {
	window.addEventListener('storage', (e) => { if (!e || !e.key || e.key === __gtWlKey) __gtWlCache = null; });
} catch (e) {}
const __gtWlRaw = () => {
	if (__gtWlCache) return __gtWlCache;
	let raw = null;
	try { raw = GM_getValue(__gtWlKey, null); } catch (e) {}
	if (raw == null) { try { raw = localStorage.getItem(__gtWlKey); } catch (e) {} }
	let arr = [];
	if (Array.isArray(raw)) arr = raw;
	else if (typeof raw === 'string' && raw.trim()) {
		try {
			const j = JSON.parse(raw);
			arr = Array.isArray(j) ? j : (j && (j.hosts || j.customHosts)) || [];
		} catch (e) { arr = raw.split(/[\r\n,;\s]+/); }
	}
	__gtWlCache = arr.map(__gtWlNorm).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i);
	return __gtWlCache;
};
const __gtWlWrite = (arr) => {
	const list = (arr || []).map(__gtWlNorm).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).sort();
	__gtWlCache = list;
	try { GM_setValue(__gtWlKey, list); } catch (e) {}
	try { localStorage.setItem(__gtWlKey, JSON.stringify(list)); } catch (e) {}
	return list;
};
// 内置视频站白名单（统一版 2026-12-25）：只读，随脚本更新；与剧集 / 字幕 / 设置守护三套脚本内容一致，
// 含各站的分支域名（短链、移动版、海外版、镜像站），匹配时自动包含子域。面板「白名单」页可查看。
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
	'tv.apple.com', 'pluto.tv', 'tubitv.com', 'tubi.tv', 'therokuchannel.roku.com'
];
const __gtHostInBuiltin = (host) => {
	const h = __gtWlNorm(host);
	if (!h) return false;
	return GT_BUILTIN_WL.some((e) => h === e || h.endsWith('.' + e));
};
const __gtHostInWl = (host) => {
	const h = __gtWlNorm(host);
	if (!h) return false;
	if (__gtHostInBuiltin(h)) return true;
	return __gtWlRaw().some((e) => h === e || h.endsWith('.' + e));
};
const __gtWlDownload = (name, text) => {
	try {
		const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url; a.download = name; a.style.display = 'none';
		(document.body || document.documentElement).appendChild(a);
		a.click();
		setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) {} a.remove(); }, 1000);
		return true;
	} catch (e) { return false; }
};
const __gtWlMenus = () => {
	if (window.__gtWlMenusDone) return;
	window.__gtWlMenusDone = true;
	const here = () => __gtWlNorm(location.hostname);
	try {
		GM_registerMenuCommand('视频站白名单：导出', () => {
			const list = __gtWlRaw();
			if (!list.length) { alert('白名单为空'); return; }
			const text = '# 视频站白名单（每行一个域名，导入时 # 行忽略）\n' + list.join('\n') + '\n';
			if (!__gtWlDownload('video-site-whitelist.txt', text)) alert(text);
		});
		GM_registerMenuCommand('视频站白名单：导入（粘贴文本/JSON）', () => {
			const raw = prompt('粘贴白名单：每行一个域名（# 开头为注释），也可直接贴 JSON 数组', __gtWlRaw().join('\n'));
			if (raw == null) return;
			let arr = [];
			try {
				const j = JSON.parse(raw);
				arr = Array.isArray(j) ? j : (j && (j.hosts || j.customHosts)) || [];
			} catch (e) { arr = String(raw).split(/[\r\n,;\s]+/).filter((s) => s && s.trim()[0] !== '#'); }
			const list = __gtWlWrite(__gtWlRaw().concat(arr));
			alert('导入完成，当前白名单 ' + list.length + ' 个站点');
		});
		GM_registerMenuCommand('视频站白名单：清空', () => {
			const list = __gtWlRaw();
			if (!list.length) { alert('白名单为空'); return; }
			if (!confirm('清空白名单里的 ' + list.length + ' 个站点？')) return;
			__gtWlWrite([]);
			alert('已清空');
		});
	} catch (e) {}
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
        const dropAll = () => { while (ids.length) { try { GM_unregisterMenuCommand(ids.pop()); } catch (e) {} } };
        const sync = (force) => {
            const st = state();
            const key = (st.inWl ? 'wl' : '-') + '|' + (st.inBl ? 'bl' : '-');
            if (!force && key === shown) return;
            shown = key;
            dropAll();
            try {
                ids.push(GM_registerMenuCommand('名单：一键加入白名单（本站）' + (st.inWl ? ' ✅' : ' ❌'), () => {
                    const h = here();
                    if (!h) return;
                    __gtBlDrop(h);                              // 互斥：先移出黑名单
                    try { if (wlAdd) wlAdd(h); } catch (e) {}
                    sync(true);
                    try { alert('已加入白名单：' + h + '\n（同时移出黑名单）刷新页面后生效'); } catch (e) {}
                }));
            } catch (e) {}
            try {
                ids.push(GM_registerMenuCommand('名单：一键加入黑名单（本站）' + (st.inBl ? ' ✅' : ' ❌'), () => {
                    const h = here();
                    if (!h) return;
                    __gtBlWrite(__gtBlRead().concat([h]));
                    try { if (wlDrop) wlDrop(h); } catch (e) {}  // 互斥：移出白名单
                    sync(true);
                    try { alert('已加入黑名单：' + h + '\n（同时移出白名单）刷新页面后生效'); } catch (e) {}
                }));
            } catch (e) {}
            try {
                ids.push(GM_registerMenuCommand('名单：本站移出白名单/黑名单', () => {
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
__gtListMenus(__gtHostInWl, (h) => { __gtWlWrite(__gtWlRaw().concat([h])); }, (h) => { __gtWlWrite(__gtWlRaw().filter((x) => x !== h)); });

/* 运行时二次排除：非视频主场景域名直接退出 */
const __GT_SKIP_NON_VIDEO__ = (() => {
    try {
        const host = (location.hostname || '').toLowerCase();
        const path = (location.pathname || '') + (location.search || '');
        const NON_VIDEO_HOST_RE = /(?:alipay\.|tenpay\.|paypal\.|stripe\.|unionpay\.|icbc\.|ccb\.com|boc\.cn|abchina\.|cmbchina\.|bankcomm\.|spdb\.|cmbc\.|cebbank\.|psbc\.|accounts\.google|login\.microsoftonline|login\.live\.com|id\.apple\.com|passport\.|signin\.|checkout\.|pay\.weixin|facebook\.com|\.fb\.com|instagram\.com|threads\.net|reddit\.com|zhihu\.com|csdn\.net|xiaohongshu\.com|pinterest\.com|weibo\.com|tieba\.baidu\.com|douyin\.com|iesdouyin\.com|kuaishou\.com|gifshow\.com|tiktok\.com|ixigua\.com|weishi\.qq\.com|haokan\.baidu\.com|huoshan\.com|pipix\.com|kwai\.com|snackvideo\.com|likee\.video|x\.com$|twitter\.com|spotify\.com|soundcloud\.com|tidal\.com|deezer\.com|pandora\.com|mixcloud\.com|audiomack\.com|music\.youtube\.com|music\.apple\.com|music\.amazon\.com|music\.163\.com|y\.qq\.com|kugou\.com|kuwo\.cn|music\.migu\.cn|linkedin\.com|tumblr\.com|discord\.com|discordapp\.com|slack\.com|whatsapp\.com|telegram\.org|^t\.me$|v2ex\.com|juejin\.cn|segmentfault\.com|jianshu\.com|cnblogs\.com|oschina\.net|stackoverflow\.com|stackexchange\.com|quora\.com|medium\.com|sspai\.com|hupu\.com|ngabbs\.com|nga\.cn|chat\.openai\.com|chatgpt\.com|claude\.ai|gemini\.google\.com|tongyi\.aliyun\.com|yiyan\.baidu\.com|xinghuo\.xfyun\.cn|kimi\.moonshot\.cn|doubao\.com|yuanbao\.tencent\.com|docs\.google\.com|sheets\.google\.com|slides\.google\.com|drive\.google\.com|dropbox\.com|evernote\.com|yinxiang\.com|wolai\.com|flowus\.cn|notion\.so|yuque\.com|feishu\.cn|larksuite\.com|dingtalk\.com|office\.com|office365\.com|sharepoint\.com|onedrive\.com|gmail\.com|mail\.google\.com|outlook\.com|outlook\.live\.com|mail\.163\.com|mail\.126\.com|mail\.qq\.com|mail\.sina\.com\.cn|proton\.me|protonmail\.com|1password\.com|lastpass\.com|bitwarden\.com|dashlane\.com|recaptcha\.|hcaptcha\.com|geetest\.com|funcaptcha\.com|arkoselabs\.com|wikipedia\.org|wikimedia\.org|baike\.baidu\.com|gov\.cn$)/i;
        const NON_VIDEO_PATH_RE = /\/(?:login|log-in|signin|sign-in|signup|register|auth|oauth|sso|passport|account|checkout|cart|payment|pay|billing|wallet|password|2fa|mfa|otp|shorts)(?:\/|$|\?|#)/i;
        // 黑名单站点：整页不启用（「名单」菜单仍然常驻）
        if (__gtHostInBl(host)) return true;
        // 登录/支付类路径对任何站点都不放宽
        if (NON_VIDEO_PATH_RE.test(path)) return true;
        // 白名单站点无视主机黑名单（小众站点也能用手势与画面比例）
        if (typeof __gtHostInWl === 'function' && __gtHostInWl(host)) return false;
        if (NON_VIDEO_HOST_RE.test(host)) return true;
        if ((/youtube\.com$/i.test(host) || /\.youtube\.com$/i.test(host)) && /\/shorts(?:\/|$|\?)/i.test(path)) return true;
    } catch (e) {}
    return false;
})();
if (!__GT_SKIP_NON_VIDEO__) {

/* ==== Trusted Types 兜底 ====
 * YouTube 自 2024-07 起强制 require-trusted-types-for 'script'：把字符串直接赋给 innerHTML
 * 会被浏览器拦截并抛 TypeError，UI 建不出来，脚本在 YouTube 上就“不启用”。
 * 这里给 innerHTML 挂一层透明兜底：先走原生赋值，被拦时改用 DOMParser 解析后导入节点，
 * 其余行为与原生一致（读取仍走原生 getter）。
 * ==================================================================== */
const __ttDesc = (() => { try { return Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML'); } catch (_) { return null; } })();
const __ttFallback = (el, html) => {
      try {
          const s = String(html);
          let doc = null;
          try {
              if (typeof DOMParser === 'function') {
                  doc = new DOMParser().parseFromString('<!doctype html><body>' + s + '</body>', 'text/html');
              }
          } catch (_) { doc = null; }
          if (!doc || !doc.body) {
              // YouTube 沙箱里 DOMParser 可能不可用：用独立文档写入。
              // 注意：Element.prototype.innerHTML 已被我们 patch，这里必须走原生 setter，
              // 否则会再次进入 __ttHTML → 递归失败，表现为 YouTube 上“脚本不启用”。
              doc = document.implementation.createHTMLDocument('');
              if (__ttDesc && typeof __ttDesc.set === 'function') {
                  __ttDesc.set.call(doc.body, s);
              } else {
                  const range = doc.createRange();
                  range.selectNodeContents(doc.body);
                  doc.body.appendChild(range.createContextualFragment(s));
              }
          }
          const nodes = Array.prototype.map.call(doc.body.childNodes, n => document.importNode(n, true));
          if (typeof el.replaceChildren === 'function') {
              el.replaceChildren.apply(el, nodes);
          } else {
              while (el.firstChild) el.removeChild(el.firstChild);
              nodes.forEach(n => el.appendChild(n));
          }
          return true;
      } catch (err) {
          console.warn('[TT] HTML 注入失败', err);
          return false;
      }
  };
const __ttHTML = (el, html) => {
    if (!el) return false;
    if (__ttDesc && __ttDesc.set) {
        try { __ttDesc.set.call(el, html); return true; } catch (_) { }
    }
    return __ttFallback(el, html);
};
(() => {
    if (!__ttDesc || !__ttDesc.set || __ttDesc.set.__ttSafe) return;
    const set = function (v) { __ttHTML(this, v); };
    set.__ttSafe = true;
    try {
        Object.defineProperty(Element.prototype, 'innerHTML', {
            get: __ttDesc.get, set: set, enumerable: !!__ttDesc.enumerable, configurable: true
        });
    } catch (_) { }
})();

/* ==== 本地化内嵌依赖（开始） ==== */
/* 依赖内嵌：Vue 2.7.16 / jQuery 3.6.4（均为 MIT 许可），原来由 @require 从 jsDelivr 拉取 */
/*!
 * Vue.js v2.7.16
 * (c) 2014-2023 Evan You
 * Released under the MIT License.
 */
/*!
 * Vue.js v2.7.16
 * (c) 2014-2023 Evan You
 * Released under the MIT License.
 */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define(e):(t="undefined"!=typeof globalThis?globalThis:t||self).Vue=e()}(this,(function(){"use strict";var t=Object.freeze({}),e=Array.isArray;function n(t){return null==t}function r(t){return null!=t}function o(t){return!0===t}function i(t){return"string"==typeof t||"number"==typeof t||"symbol"==typeof t||"boolean"==typeof t}function a(t){return"function"==typeof t}function s(t){return null!==t&&"object"==typeof t}var c=Object.prototype.toString;function u(t){return"[object Object]"===c.call(t)}function l(t){var e=parseFloat(String(t));return e>=0&&Math.floor(e)===e&&isFinite(t)}function f(t){return r(t)&&"function"==typeof t.then&&"function"==typeof t.catch}function d(t){return null==t?"":Array.isArray(t)||u(t)&&t.toString===c?JSON.stringify(t,p,2):String(t)}function p(t,e){return e&&e.__v_isRef?e.value:e}function v(t){var e=parseFloat(t);return isNaN(e)?t:e}function h(t,e){for(var n=Object.create(null),r=t.split(","),o=0;o<r.length;o++)n[r[o]]=!0;return e?function(t){return n[t.toLowerCase()]}:function(t){return n[t]}}var m=h("slot,component",!0),g=h("key,ref,slot,slot-scope,is");function y(t,e){var n=t.length;if(n){if(e===t[n-1])return void(t.length=n-1);var r=t.indexOf(e);if(r>-1)return t.splice(r,1)}}var _=Object.prototype.hasOwnProperty;function b(t,e){return _.call(t,e)}function $(t){var e=Object.create(null);return function(n){return e[n]||(e[n]=t(n))}}var w=/-(\w)/g,x=$((function(t){return t.replace(w,(function(t,e){return e?e.toUpperCase():""}))})),C=$((function(t){return t.charAt(0).toUpperCase()+t.slice(1)})),k=/\B([A-Z])/g,S=$((function(t){return t.replace(k,"-$1").toLowerCase()}));var O=Function.prototype.bind?function(t,e){return t.bind(e)}:function(t,e){function n(n){var r=arguments.length;return r?r>1?t.apply(e,arguments):t.call(e,n):t.call(e)}return n._length=t.length,n};function T(t,e){e=e||0;for(var n=t.length-e,r=new Array(n);n--;)r[n]=t[n+e];return r}function A(t,e){for(var n in e)t[n]=e[n];return t}function j(t){for(var e={},n=0;n<t.length;n++)t[n]&&A(e,t[n]);return e}function E(t,e,n){}var N=function(t,e,n){return!1},P=function(t){return t};function D(t,e){if(t===e)return!0;var n=s(t),r=s(e);if(!n||!r)return!n&&!r&&String(t)===String(e);try{var o=Array.isArray(t),i=Array.isArray(e);if(o&&i)return t.length===e.length&&t.every((function(t,n){return D(t,e[n])}));if(t instanceof Date&&e instanceof Date)return t.getTime()===e.getTime();if(o||i)return!1;var a=Object.keys(t),c=Object.keys(e);return a.length===c.length&&a.every((function(n){return D(t[n],e[n])}))}catch(t){return!1}}function M(t,e){for(var n=0;n<t.length;n++)if(D(t[n],e))return n;return-1}function I(t){var e=!1;return function(){e||(e=!0,t.apply(this,arguments))}}function L(t,e){return t===e?0===t&&1/t!=1/e:t==t||e==e}var R="data-server-rendered",F=["component","directive","filter"],H=["beforeCreate","created","beforeMount","mounted","beforeUpdate","updated","beforeDestroy","destroyed","activated","deactivated","errorCaptured","serverPrefetch","renderTracked","renderTriggered"],B={optionMergeStrategies:Object.create(null),silent:!1,productionTip:!1,devtools:!1,performance:!1,errorHandler:null,warnHandler:null,ignoredElements:[],keyCodes:Object.create(null),isReservedTag:N,isReservedAttr:N,isUnknownElement:N,getTagNamespace:E,parsePlatformTagName:P,mustUseProp:N,async:!0,_lifecycleHooks:H},U=/a-zA-Z\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD/;function z(t){var e=(t+"").charCodeAt(0);return 36===e||95===e}function V(t,e,n,r){Object.defineProperty(t,e,{value:n,enumerable:!!r,writable:!0,configurable:!0})}var K=new RegExp("[^".concat(U.source,".$_\\d]"));var J="__proto__"in{},q="undefined"!=typeof window,W=q&&window.navigator.userAgent.toLowerCase(),Z=W&&/msie|trident/.test(W),G=W&&W.indexOf("msie 9.0")>0,X=W&&W.indexOf("edge/")>0;W&&W.indexOf("android");var Y=W&&/iphone|ipad|ipod|ios/.test(W);W&&/chrome\/\d+/.test(W),W&&/phantomjs/.test(W);var Q,tt=W&&W.match(/firefox\/(\d+)/),et={}.watch,nt=!1;if(q)try{var rt={};Object.defineProperty(rt,"passive",{get:function(){nt=!0}}),window.addEventListener("test-passive",null,rt)}catch(t){}var ot=function(){return void 0===Q&&(Q=!q&&"undefined"!=typeof global&&(global.process&&"server"===global.process.env.VUE_ENV)),Q},it=q&&window.__VUE_DEVTOOLS_GLOBAL_HOOK__;function at(t){return"function"==typeof t&&/native code/.test(t.toString())}var st,ct="undefined"!=typeof Symbol&&at(Symbol)&&"undefined"!=typeof Reflect&&at(Reflect.ownKeys);st="undefined"!=typeof Set&&at(Set)?Set:function(){function t(){this.set=Object.create(null)}return t.prototype.has=function(t){return!0===this.set[t]},t.prototype.add=function(t){this.set[t]=!0},t.prototype.clear=function(){this.set=Object.create(null)},t}();var ut=null;function lt(t){void 0===t&&(t=null),t||ut&&ut._scope.off(),ut=t,t&&t._scope.on()}var ft=function(){function t(t,e,n,r,o,i,a,s){this.tag=t,this.data=e,this.children=n,this.text=r,this.elm=o,this.ns=void 0,this.context=i,this.fnContext=void 0,this.fnOptions=void 0,this.fnScopeId=void 0,this.key=e&&e.key,this.componentOptions=a,this.componentInstance=void 0,this.parent=void 0,this.raw=!1,this.isStatic=!1,this.isRootInsert=!0,this.isComment=!1,this.isCloned=!1,this.isOnce=!1,this.asyncFactory=s,this.asyncMeta=void 0,this.isAsyncPlaceholder=!1}return Object.defineProperty(t.prototype,"child",{get:function(){return this.componentInstance},enumerable:!1,configurable:!0}),t}(),dt=function(t){void 0===t&&(t="");var e=new ft;return e.text=t,e.isComment=!0,e};function pt(t){return new ft(void 0,void 0,void 0,String(t))}function vt(t){var e=new ft(t.tag,t.data,t.children&&t.children.slice(),t.text,t.elm,t.context,t.componentOptions,t.asyncFactory);return e.ns=t.ns,e.isStatic=t.isStatic,e.key=t.key,e.isComment=t.isComment,e.fnContext=t.fnContext,e.fnOptions=t.fnOptions,e.fnScopeId=t.fnScopeId,e.asyncMeta=t.asyncMeta,e.isCloned=!0,e}"function"==typeof SuppressedError&&SuppressedError;var ht=0,mt=[],gt=function(){for(var t=0;t<mt.length;t++){var e=mt[t];e.subs=e.subs.filter((function(t){return t})),e._pending=!1}mt.length=0},yt=function(){function t(){this._pending=!1,this.id=ht++,this.subs=[]}return t.prototype.addSub=function(t){this.subs.push(t)},t.prototype.removeSub=function(t){this.subs[this.subs.indexOf(t)]=null,this._pending||(this._pending=!0,mt.push(this))},t.prototype.depend=function(e){t.target&&t.target.addDep(this)},t.prototype.notify=function(t){for(var e=this.subs.filter((function(t){return t})),n=0,r=e.length;n<r;n++){e[n].update()}},t}();yt.target=null;var _t=[];function bt(t){_t.push(t),yt.target=t}function $t(){_t.pop(),yt.target=_t[_t.length-1]}var wt=Array.prototype,xt=Object.create(wt);["push","pop","shift","unshift","splice","sort","reverse"].forEach((function(t){var e=wt[t];V(xt,t,(function(){for(var n=[],r=0;r<arguments.length;r++)n[r]=arguments[r];var o,i=e.apply(this,n),a=this.__ob__;switch(t){case"push":case"unshift":o=n;break;case"splice":o=n.slice(2)}return o&&a.observeArray(o),a.dep.notify(),i}))}));var Ct=Object.getOwnPropertyNames(xt),kt={},St=!0;function Ot(t){St=t}var Tt={notify:E,depend:E,addSub:E,removeSub:E},At=function(){function t(t,n,r){if(void 0===n&&(n=!1),void 0===r&&(r=!1),this.value=t,this.shallow=n,this.mock=r,this.dep=r?Tt:new yt,this.vmCount=0,V(t,"__ob__",this),e(t)){if(!r)if(J)t.__proto__=xt;else for(var o=0,i=Ct.length;o<i;o++){V(t,s=Ct[o],xt[s])}n||this.observeArray(t)}else{var a=Object.keys(t);for(o=0;o<a.length;o++){var s;Et(t,s=a[o],kt,void 0,n,r)}}}return t.prototype.observeArray=function(t){for(var e=0,n=t.length;e<n;e++)jt(t[e],!1,this.mock)},t}();function jt(t,n,r){return t&&b(t,"__ob__")&&t.__ob__ instanceof At?t.__ob__:!St||!r&&ot()||!e(t)&&!u(t)||!Object.isExtensible(t)||t.__v_skip||Bt(t)||t instanceof ft?void 0:new At(t,n,r)}function Et(t,n,r,o,i,a,s){void 0===s&&(s=!1);var c=new yt,u=Object.getOwnPropertyDescriptor(t,n);if(!u||!1!==u.configurable){var l=u&&u.get,f=u&&u.set;l&&!f||r!==kt&&2!==arguments.length||(r=t[n]);var d=i?r&&r.__ob__:jt(r,!1,a);return Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:function(){var n=l?l.call(t):r;return yt.target&&(c.depend(),d&&(d.dep.depend(),e(n)&&Dt(n))),Bt(n)&&!i?n.value:n},set:function(e){var n=l?l.call(t):r;if(L(n,e)){if(f)f.call(t,e);else{if(l)return;if(!i&&Bt(n)&&!Bt(e))return void(n.value=e);r=e}d=i?e&&e.__ob__:jt(e,!1,a),c.notify()}}}),c}}function Nt(t,n,r){if(!Ft(t)){var o=t.__ob__;return e(t)&&l(n)?(t.length=Math.max(t.length,n),t.splice(n,1,r),o&&!o.shallow&&o.mock&&jt(r,!1,!0),r):n in t&&!(n in Object.prototype)?(t[n]=r,r):t._isVue||o&&o.vmCount?r:o?(Et(o.value,n,r,void 0,o.shallow,o.mock),o.dep.notify(),r):(t[n]=r,r)}}function Pt(t,n){if(e(t)&&l(n))t.splice(n,1);else{var r=t.__ob__;t._isVue||r&&r.vmCount||Ft(t)||b(t,n)&&(delete t[n],r&&r.dep.notify())}}function Dt(t){for(var n=void 0,r=0,o=t.length;r<o;r++)(n=t[r])&&n.__ob__&&n.__ob__.dep.depend(),e(n)&&Dt(n)}function Mt(t){return It(t,!0),V(t,"__v_isShallow",!0),t}function It(t,e){Ft(t)||jt(t,e,ot())}function Lt(t){return Ft(t)?Lt(t.__v_raw):!(!t||!t.__ob__)}function Rt(t){return!(!t||!t.__v_isShallow)}function Ft(t){return!(!t||!t.__v_isReadonly)}var Ht="__v_isRef";function Bt(t){return!(!t||!0!==t.__v_isRef)}function Ut(t,e){if(Bt(t))return t;var n={};return V(n,Ht,!0),V(n,"__v_isShallow",e),V(n,"dep",Et(n,"value",t,null,e,ot())),n}function zt(t,e,n){Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:function(){var t=e[n];if(Bt(t))return t.value;var r=t&&t.__ob__;return r&&r.dep.depend(),t},set:function(t){var r=e[n];Bt(r)&&!Bt(t)?r.value=t:e[n]=t}})}function Vt(t,e,n){var r=t[e];if(Bt(r))return r;var o={get value(){var r=t[e];return void 0===r?n:r},set value(n){t[e]=n}};return V(o,Ht,!0),o}var Kt="__v_rawToReadonly",Jt="__v_rawToShallowReadonly";function qt(t){return Wt(t,!1)}function Wt(t,e){if(!u(t))return t;if(Ft(t))return t;var n=e?Jt:Kt,r=t[n];if(r)return r;var o=Object.create(Object.getPrototypeOf(t));V(t,n,o),V(o,"__v_isReadonly",!0),V(o,"__v_raw",t),Bt(t)&&V(o,Ht,!0),(e||Rt(t))&&V(o,"__v_isShallow",!0);for(var i=Object.keys(t),a=0;a<i.length;a++)Zt(o,t,i[a],e);return o}function Zt(t,e,n,r){Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:function(){var t=e[n];return r||!u(t)?t:qt(t)},set:function(){}})}var Gt=$((function(t){var e="&"===t.charAt(0),n="~"===(t=e?t.slice(1):t).charAt(0),r="!"===(t=n?t.slice(1):t).charAt(0);return{name:t=r?t.slice(1):t,once:n,capture:r,passive:e}}));function Xt(t,n){function r(){var t=r.fns;if(!e(t))return _n(t,null,arguments,n,"v-on handler");for(var o=t.slice(),i=0;i<o.length;i++)_n(o[i],null,arguments,n,"v-on handler")}return r.fns=t,r}function Yt(t,e,r,i,a,s){var c,u,l,f;for(c in t)u=t[c],l=e[c],f=Gt(c),n(u)||(n(l)?(n(u.fns)&&(u=t[c]=Xt(u,s)),o(f.once)&&(u=t[c]=a(f.name,u,f.capture)),r(f.name,u,f.capture,f.passive,f.params)):u!==l&&(l.fns=u,t[c]=l));for(c in e)n(t[c])&&i((f=Gt(c)).name,e[c],f.capture)}function Qt(t,e,i){var a;t instanceof ft&&(t=t.data.hook||(t.data.hook={}));var s=t[e];function c(){i.apply(this,arguments),y(a.fns,c)}n(s)?a=Xt([c]):r(s.fns)&&o(s.merged)?(a=s).fns.push(c):a=Xt([s,c]),a.merged=!0,t[e]=a}function te(t,e,n,o,i){if(r(e)){if(b(e,n))return t[n]=e[n],i||delete e[n],!0;if(b(e,o))return t[n]=e[o],i||delete e[o],!0}return!1}function ee(t){return i(t)?[pt(t)]:e(t)?re(t):void 0}function ne(t){return r(t)&&r(t.text)&&!1===t.isComment}function re(t,a){var s,c,u,l,f=[];for(s=0;s<t.length;s++)n(c=t[s])||"boolean"==typeof c||(l=f[u=f.length-1],e(c)?c.length>0&&(ne((c=re(c,"".concat(a||"","_").concat(s)))[0])&&ne(l)&&(f[u]=pt(l.text+c[0].text),c.shift()),f.push.apply(f,c)):i(c)?ne(l)?f[u]=pt(l.text+c):""!==c&&f.push(pt(c)):ne(c)&&ne(l)?f[u]=pt(l.text+c.text):(o(t._isVList)&&r(c.tag)&&n(c.key)&&r(a)&&(c.key="__vlist".concat(a,"_").concat(s,"__")),f.push(c)));return f}var oe=1,ie=2;function ae(t,n,c,u,l,f){return(e(c)||i(c))&&(l=u,u=c,c=void 0),o(f)&&(l=ie),function(t,n,o,i,c){if(r(o)&&r(o.__ob__))return dt();r(o)&&r(o.is)&&(n=o.is);if(!n)return dt();e(i)&&a(i[0])&&((o=o||{}).scopedSlots={default:i[0]},i.length=0);c===ie?i=ee(i):c===oe&&(i=function(t){for(var n=0;n<t.length;n++)if(e(t[n]))return Array.prototype.concat.apply([],t);return t}(i));var u,l;if("string"==typeof n){var f=void 0;l=t.$vnode&&t.$vnode.ns||B.getTagNamespace(n),u=B.isReservedTag(n)?new ft(B.parsePlatformTagName(n),o,i,void 0,void 0,t):o&&o.pre||!r(f=kr(t.$options,"components",n))?new ft(n,o,i,void 0,void 0,t):hr(f,o,t,i,n)}else u=hr(n,o,t,i);return e(u)?u:r(u)?(r(l)&&se(u,l),r(o)&&function(t){s(t.style)&&Wn(t.style);s(t.class)&&Wn(t.class)}(o),u):dt()}(t,n,c,u,l)}function se(t,e,i){if(t.ns=e,"foreignObject"===t.tag&&(e=void 0,i=!0),r(t.children))for(var a=0,s=t.children.length;a<s;a++){var c=t.children[a];r(c.tag)&&(n(c.ns)||o(i)&&"svg"!==c.tag)&&se(c,e,i)}}function ce(t,n){var o,i,a,c,u=null;if(e(t)||"string"==typeof t)for(u=new Array(t.length),o=0,i=t.length;o<i;o++)u[o]=n(t[o],o);else if("number"==typeof t)for(u=new Array(t),o=0;o<t;o++)u[o]=n(o+1,o);else if(s(t))if(ct&&t[Symbol.iterator]){u=[];for(var l=t[Symbol.iterator](),f=l.next();!f.done;)u.push(n(f.value,u.length)),f=l.next()}else for(a=Object.keys(t),u=new Array(a.length),o=0,i=a.length;o<i;o++)c=a[o],u[o]=n(t[c],c,o);return r(u)||(u=[]),u._isVList=!0,u}function ue(t,e,n,r){var o,i=this.$scopedSlots[t];i?(n=n||{},r&&(n=A(A({},r),n)),o=i(n)||(a(e)?e():e)):o=this.$slots[t]||(a(e)?e():e);var s=n&&n.slot;return s?this.$createElement("template",{slot:s},o):o}function le(t){return kr(this.$options,"filters",t)||P}function fe(t,n){return e(t)?-1===t.indexOf(n):t!==n}function de(t,e,n,r,o){var i=B.keyCodes[e]||n;return o&&r&&!B.keyCodes[e]?fe(o,r):i?fe(i,t):r?S(r)!==e:void 0===t}function pe(t,n,r,o,i){if(r)if(s(r)){e(r)&&(r=j(r));var a=void 0,c=function(e){if("class"===e||"style"===e||g(e))a=t;else{var s=t.attrs&&t.attrs.type;a=o||B.mustUseProp(n,s,e)?t.domProps||(t.domProps={}):t.attrs||(t.attrs={})}var c=x(e),u=S(e);c in a||u in a||(a[e]=r[e],i&&((t.on||(t.on={}))["update:".concat(e)]=function(t){r[e]=t}))};for(var u in r)c(u)}else;return t}function ve(t,e){var n=this._staticTrees||(this._staticTrees=[]),r=n[t];return r&&!e||me(r=n[t]=this.$options.staticRenderFns[t].call(this._renderProxy,this._c,this),"__static__".concat(t),!1),r}function he(t,e,n){return me(t,"__once__".concat(e).concat(n?"_".concat(n):""),!0),t}function me(t,n,r){if(e(t))for(var o=0;o<t.length;o++)t[o]&&"string"!=typeof t[o]&&ge(t[o],"".concat(n,"_").concat(o),r);else ge(t,n,r)}function ge(t,e,n){t.isStatic=!0,t.key=e,t.isOnce=n}function ye(t,e){if(e)if(u(e)){var n=t.on=t.on?A({},t.on):{};for(var r in e){var o=n[r],i=e[r];n[r]=o?[].concat(o,i):i}}else;return t}function _e(t,n,r,o){n=n||{$stable:!r};for(var i=0;i<t.length;i++){var a=t[i];e(a)?_e(a,n,r):a&&(a.proxy&&(a.fn.proxy=!0),n[a.key]=a.fn)}return o&&(n.$key=o),n}function be(t,e){for(var n=0;n<e.length;n+=2){var r=e[n];"string"==typeof r&&r&&(t[e[n]]=e[n+1])}return t}function $e(t,e){return"string"==typeof t?e+t:t}function we(t){t._o=he,t._n=v,t._s=d,t._l=ce,t._t=ue,t._q=D,t._i=M,t._m=ve,t._f=le,t._k=de,t._b=pe,t._v=pt,t._e=dt,t._u=_e,t._g=ye,t._d=be,t._p=$e}function xe(t,e){if(!t||!t.length)return{};for(var n={},r=0,o=t.length;r<o;r++){var i=t[r],a=i.data;if(a&&a.attrs&&a.attrs.slot&&delete a.attrs.slot,i.context!==e&&i.fnContext!==e||!a||null==a.slot)(n.default||(n.default=[])).push(i);else{var s=a.slot,c=n[s]||(n[s]=[]);"template"===i.tag?c.push.apply(c,i.children||[]):c.push(i)}}for(var u in n)n[u].every(Ce)&&delete n[u];return n}function Ce(t){return t.isComment&&!t.asyncFactory||" "===t.text}function ke(t){return t.isComment&&t.asyncFactory}function Se(e,n,r,o){var i,a=Object.keys(r).length>0,s=n?!!n.$stable:!a,c=n&&n.$key;if(n){if(n._normalized)return n._normalized;if(s&&o&&o!==t&&c===o.$key&&!a&&!o.$hasNormal)return o;for(var u in i={},n)n[u]&&"$"!==u[0]&&(i[u]=Oe(e,r,u,n[u]))}else i={};for(var l in r)l in i||(i[l]=Te(r,l));return n&&Object.isExtensible(n)&&(n._normalized=i),V(i,"$stable",s),V(i,"$key",c),V(i,"$hasNormal",a),i}function Oe(t,n,r,o){var i=function(){var n=ut;lt(t);var r=arguments.length?o.apply(null,arguments):o({}),i=(r=r&&"object"==typeof r&&!e(r)?[r]:ee(r))&&r[0];return lt(n),r&&(!i||1===r.length&&i.isComment&&!ke(i))?void 0:r};return o.proxy&&Object.defineProperty(n,r,{get:i,enumerable:!0,configurable:!0}),i}function Te(t,e){return function(){return t[e]}}function Ae(e){return{get attrs(){if(!e._attrsProxy){var n=e._attrsProxy={};V(n,"_v_attr_proxy",!0),je(n,e.$attrs,t,e,"$attrs")}return e._attrsProxy},get listeners(){e._listenersProxy||je(e._listenersProxy={},e.$listeners,t,e,"$listeners");return e._listenersProxy},get slots(){return function(t){t._slotsProxy||Ne(t._slotsProxy={},t.$scopedSlots);return t._slotsProxy}(e)},emit:O(e.$emit,e),expose:function(t){t&&Object.keys(t).forEach((function(n){return zt(e,t,n)}))}}}function je(t,e,n,r,o){var i=!1;for(var a in e)a in t?e[a]!==n[a]&&(i=!0):(i=!0,Ee(t,a,r,o));for(var a in t)a in e||(i=!0,delete t[a]);return i}function Ee(t,e,n,r){Object.defineProperty(t,e,{enumerable:!0,configurable:!0,get:function(){return n[r][e]}})}function Ne(t,e){for(var n in e)t[n]=e[n];for(var n in t)n in e||delete t[n]}function Pe(){var t=ut;return t._setupContext||(t._setupContext=Ae(t))}var De,Me,Ie=null;function Le(t,e){return(t.__esModule||ct&&"Module"===t[Symbol.toStringTag])&&(t=t.default),s(t)?e.extend(t):t}function Re(t){if(e(t))for(var n=0;n<t.length;n++){var o=t[n];if(r(o)&&(r(o.componentOptions)||ke(o)))return o}}function Fe(t,e){De.$on(t,e)}function He(t,e){De.$off(t,e)}function Be(t,e){var n=De;return function r(){null!==e.apply(null,arguments)&&n.$off(t,r)}}function Ue(t,e,n){De=t,Yt(e,n||{},Fe,He,Be,t),De=void 0}var ze=function(){function t(t){void 0===t&&(t=!1),this.detached=t,this.active=!0,this.effects=[],this.cleanups=[],this.parent=Me,!t&&Me&&(this.index=(Me.scopes||(Me.scopes=[])).push(this)-1)}return t.prototype.run=function(t){if(this.active){var e=Me;try{return Me=this,t()}finally{Me=e}}},t.prototype.on=function(){Me=this},t.prototype.off=function(){Me=this.parent},t.prototype.stop=function(t){if(this.active){var e=void 0,n=void 0;for(e=0,n=this.effects.length;e<n;e++)this.effects[e].teardown();for(e=0,n=this.cleanups.length;e<n;e++)this.cleanups[e]();if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].stop(!0);if(!this.detached&&this.parent&&!t){var r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0,this.active=!1}},t}();function Ve(){return Me}var Ke=null;function Je(t){var e=Ke;return Ke=t,function(){Ke=e}}function qe(t){for(;t&&(t=t.$parent);)if(t._inactive)return!0;return!1}function We(t,e){if(e){if(t._directInactive=!1,qe(t))return}else if(t._directInactive)return;if(t._inactive||null===t._inactive){t._inactive=!1;for(var n=0;n<t.$children.length;n++)We(t.$children[n]);Ge(t,"activated")}}function Ze(t,e){if(!(e&&(t._directInactive=!0,qe(t))||t._inactive)){t._inactive=!0;for(var n=0;n<t.$children.length;n++)Ze(t.$children[n]);Ge(t,"deactivated")}}function Ge(t,e,n,r){void 0===r&&(r=!0),bt();var o=ut,i=Ve();r&&lt(t);var a=t.$options[e],s="".concat(e," hook");if(a)for(var c=0,u=a.length;c<u;c++)_n(a[c],t,n||null,t,s);t._hasHookEvent&&t.$emit("hook:"+e),r&&(lt(o),i&&i.on()),$t()}var Xe=[],Ye=[],Qe={},tn=!1,en=!1,nn=0;var rn=0,on=Date.now;if(q&&!Z){var an=window.performance;an&&"function"==typeof an.now&&on()>document.createEvent("Event").timeStamp&&(on=function(){return an.now()})}var sn=function(t,e){if(t.post){if(!e.post)return 1}else if(e.post)return-1;return t.id-e.id};function cn(){var t,e;for(rn=on(),en=!0,Xe.sort(sn),nn=0;nn<Xe.length;nn++)(t=Xe[nn]).before&&t.before(),e=t.id,Qe[e]=null,t.run();var n=Ye.slice(),r=Xe.slice();nn=Xe.length=Ye.length=0,Qe={},tn=en=!1,function(t){for(var e=0;e<t.length;e++)t[e]._inactive=!0,We(t[e],!0)}(n),function(t){var e=t.length;for(;e--;){var n=t[e],r=n.vm;r&&r._watcher===n&&r._isMounted&&!r._isDestroyed&&Ge(r,"updated")}}(r),gt(),it&&B.devtools&&it.emit("flush")}function un(t){var e=t.id;if(null==Qe[e]&&(t!==yt.target||!t.noRecurse)){if(Qe[e]=!0,en){for(var n=Xe.length-1;n>nn&&Xe[n].id>t.id;)n--;Xe.splice(n+1,0,t)}else Xe.push(t);tn||(tn=!0,En(cn))}}var ln="watcher",fn="".concat(ln," callback"),dn="".concat(ln," getter"),pn="".concat(ln," cleanup");function vn(t,e){return mn(t,null,{flush:"post"})}var hn={};function mn(n,r,o){var i=void 0===o?t:o,s=i.immediate,c=i.deep,u=i.flush,l=void 0===u?"pre":u;i.onTrack,i.onTrigger;var f,d,p=ut,v=function(t,e,n){void 0===n&&(n=null);var r=_n(t,null,n,p,e);return c&&r&&r.__ob__&&r.__ob__.dep.depend(),r},h=!1,m=!1;if(Bt(n)?(f=function(){return n.value},h=Rt(n)):Lt(n)?(f=function(){return n.__ob__.dep.depend(),n},c=!0):e(n)?(m=!0,h=n.some((function(t){return Lt(t)||Rt(t)})),f=function(){return n.map((function(t){return Bt(t)?t.value:Lt(t)?(t.__ob__.dep.depend(),Wn(t)):a(t)?v(t,dn):void 0}))}):f=a(n)?r?function(){return v(n,dn)}:function(){if(!p||!p._isDestroyed)return d&&d(),v(n,ln,[y])}:E,r&&c){var g=f;f=function(){return Wn(g())}}var y=function(t){d=_.onStop=function(){v(t,pn)}};if(ot())return y=E,r?s&&v(r,fn,[f(),m?[]:void 0,y]):f(),E;var _=new Xn(ut,f,E,{lazy:!0});_.noRecurse=!r;var b=m?[]:hn;return _.run=function(){if(_.active)if(r){var t=_.get();(c||h||(m?t.some((function(t,e){return L(t,b[e])})):L(t,b)))&&(d&&d(),v(r,fn,[t,b===hn?void 0:b,y]),b=t)}else _.get()},"sync"===l?_.update=_.run:"post"===l?(_.post=!0,_.update=function(){return un(_)}):_.update=function(){if(p&&p===ut&&!p._isMounted){var t=p._preWatchers||(p._preWatchers=[]);t.indexOf(_)<0&&t.push(_)}else un(_)},r?s?_.run():b=_.get():"post"===l&&p?p.$once("hook:mounted",(function(){return _.get()})):_.get(),function(){_.teardown()}}function gn(t){var e=t._provided,n=t.$parent&&t.$parent._provided;return n===e?t._provided=Object.create(n):e}function yn(t,e,n){bt();try{if(e)for(var r=e;r=r.$parent;){var o=r.$options.errorCaptured;if(o)for(var i=0;i<o.length;i++)try{if(!1===o[i].call(r,t,e,n))return}catch(t){bn(t,r,"errorCaptured hook")}}bn(t,e,n)}finally{$t()}}function _n(t,e,n,r,o){var i;try{(i=n?t.apply(e,n):t.call(e))&&!i._isVue&&f(i)&&!i._handled&&(i.catch((function(t){return yn(t,r,o+" (Promise/async)")})),i._handled=!0)}catch(t){yn(t,r,o)}return i}function bn(t,e,n){if(B.errorHandler)try{return B.errorHandler.call(null,t,e,n)}catch(e){e!==t&&$n(e)}$n(t)}function $n(t,e,n){if(!q||"undefined"==typeof console)throw t;console.error(t)}var wn,xn=!1,Cn=[],kn=!1;function Sn(){kn=!1;var t=Cn.slice(0);Cn.length=0;for(var e=0;e<t.length;e++)t[e]()}if("undefined"!=typeof Promise&&at(Promise)){var On=Promise.resolve();wn=function(){On.then(Sn),Y&&setTimeout(E)},xn=!0}else if(Z||"undefined"==typeof MutationObserver||!at(MutationObserver)&&"[object MutationObserverConstructor]"!==MutationObserver.toString())wn="undefined"!=typeof setImmediate&&at(setImmediate)?function(){setImmediate(Sn)}:function(){setTimeout(Sn,0)};else{var Tn=1,An=new MutationObserver(Sn),jn=document.createTextNode(String(Tn));An.observe(jn,{characterData:!0}),wn=function(){Tn=(Tn+1)%2,jn.data=String(Tn)},xn=!0}function En(t,e){var n;if(Cn.push((function(){if(t)try{t.call(e)}catch(t){yn(t,e,"nextTick")}else n&&n(e)})),kn||(kn=!0,wn()),!t&&"undefined"!=typeof Promise)return new Promise((function(t){n=t}))}function Nn(t){return function(e,n){if(void 0===n&&(n=ut),n)return function(t,e,n){var r=t.$options;r[e]=$r(r[e],n)}(n,t,e)}}var Pn=Nn("beforeMount"),Dn=Nn("mounted"),Mn=Nn("beforeUpdate"),In=Nn("updated"),Ln=Nn("beforeDestroy"),Rn=Nn("destroyed"),Fn=Nn("activated"),Hn=Nn("deactivated"),Bn=Nn("serverPrefetch"),Un=Nn("renderTracked"),zn=Nn("renderTriggered"),Vn=Nn("errorCaptured");var Kn="2.7.16";var Jn=Object.freeze({__proto__:null,version:Kn,defineComponent:function(t){return t},ref:function(t){return Ut(t,!1)},shallowRef:function(t){return Ut(t,!0)},isRef:Bt,toRef:Vt,toRefs:function(t){var n=e(t)?new Array(t.length):{};for(var r in t)n[r]=Vt(t,r);return n},unref:function(t){return Bt(t)?t.value:t},proxyRefs:function(t){if(Lt(t))return t;for(var e={},n=Object.keys(t),r=0;r<n.length;r++)zt(e,t,n[r]);return e},customRef:function(t){var e=new yt,n=t((function(){e.depend()}),(function(){e.notify()})),r=n.get,o=n.set,i={get value(){return r()},set value(t){o(t)}};return V(i,Ht,!0),i},triggerRef:function(t){t.dep&&t.dep.notify()},reactive:function(t){return It(t,!1),t},isReactive:Lt,isReadonly:Ft,isShallow:Rt,isProxy:function(t){return Lt(t)||Ft(t)},shallowReactive:Mt,markRaw:function(t){return Object.isExtensible(t)&&V(t,"__v_skip",!0),t},toRaw:function t(e){var n=e&&e.__v_raw;return n?t(n):e},readonly:qt,shallowReadonly:function(t){return Wt(t,!0)},computed:function(t,e){var n,r,o=a(t);o?(n=t,r=E):(n=t.get,r=t.set);var i=ot()?null:new Xn(ut,n,E,{lazy:!0}),s={effect:i,get value(){return i?(i.dirty&&i.evaluate(),yt.target&&i.depend(),i.value):n()},set value(t){r(t)}};return V(s,Ht,!0),V(s,"__v_isReadonly",o),s},watch:function(t,e,n){return mn(t,e,n)},watchEffect:function(t,e){return mn(t,null,e)},watchPostEffect:vn,watchSyncEffect:function(t,e){return mn(t,null,{flush:"sync"})},EffectScope:ze,effectScope:function(t){return new ze(t)},onScopeDispose:function(t){Me&&Me.cleanups.push(t)},getCurrentScope:Ve,provide:function(t,e){ut&&(gn(ut)[t]=e)},inject:function(t,e,n){void 0===n&&(n=!1);var r=ut;if(r){var o=r.$parent&&r.$parent._provided;if(o&&t in o)return o[t];if(arguments.length>1)return n&&a(e)?e.call(r):e}},h:function(t,e,n){return ae(ut,t,e,n,2,!0)},getCurrentInstance:function(){return ut&&{proxy:ut}},useSlots:function(){return Pe().slots},useAttrs:function(){return Pe().attrs},useListeners:function(){return Pe().listeners},mergeDefaults:function(t,n){var r=e(t)?t.reduce((function(t,e){return t[e]={},t}),{}):t;for(var o in n){var i=r[o];i?e(i)||a(i)?r[o]={type:i,default:n[o]}:i.default=n[o]:null===i&&(r[o]={default:n[o]})}return r},nextTick:En,set:Nt,del:Pt,useCssModule:function(e){return t},useCssVars:function(t){if(q){var e=ut;e&&vn((function(){var n=e.$el,r=t(e,e._setupProxy);if(n&&1===n.nodeType){var o=n.style;for(var i in r)o.setProperty("--".concat(i),r[i])}}))}},defineAsyncComponent:function(t){a(t)&&(t={loader:t});var e=t.loader,n=t.loadingComponent,r=t.errorComponent,o=t.delay,i=void 0===o?200:o,s=t.timeout;t.suspensible;var c=t.onError,u=null,l=0,f=function(){var t;return u||(t=u=e().catch((function(t){if(t=t instanceof Error?t:new Error(String(t)),c)return new Promise((function(e,n){c(t,(function(){return e((l++,u=null,f()))}),(function(){return n(t)}),l+1)}));throw t})).then((function(e){return t!==u&&u?u:(e&&(e.__esModule||"Module"===e[Symbol.toStringTag])&&(e=e.default),e)})))};return function(){return{component:f(),delay:i,timeout:s,error:r,loading:n}}},onBeforeMount:Pn,onMounted:Dn,onBeforeUpdate:Mn,onUpdated:In,onBeforeUnmount:Ln,onUnmounted:Rn,onActivated:Fn,onDeactivated:Hn,onServerPrefetch:Bn,onRenderTracked:Un,onRenderTriggered:zn,onErrorCaptured:function(t,e){void 0===e&&(e=ut),Vn(t,e)}}),qn=new st;function Wn(t){return Zn(t,qn),qn.clear(),t}function Zn(t,n){var r,o,i=e(t);if(!(!i&&!s(t)||t.__v_skip||Object.isFrozen(t)||t instanceof ft)){if(t.__ob__){var a=t.__ob__.dep.id;if(n.has(a))return;n.add(a)}if(i)for(r=t.length;r--;)Zn(t[r],n);else if(Bt(t))Zn(t.value,n);else for(r=(o=Object.keys(t)).length;r--;)Zn(t[o[r]],n)}}var Gn=0,Xn=function(){function t(t,e,n,r,o){!function(t,e){void 0===e&&(e=Me),e&&e.active&&e.effects.push(t)}(this,Me&&!Me._vm?Me:t?t._scope:void 0),(this.vm=t)&&o&&(t._watcher=this),r?(this.deep=!!r.deep,this.user=!!r.user,this.lazy=!!r.lazy,this.sync=!!r.sync,this.before=r.before):this.deep=this.user=this.lazy=this.sync=!1,this.cb=n,this.id=++Gn,this.active=!0,this.post=!1,this.dirty=this.lazy,this.deps=[],this.newDeps=[],this.depIds=new st,this.newDepIds=new st,this.expression="",a(e)?this.getter=e:(this.getter=function(t){if(!K.test(t)){var e=t.split(".");return function(t){for(var n=0;n<e.length;n++){if(!t)return;t=t[e[n]]}return t}}}(e),this.getter||(this.getter=E)),this.value=this.lazy?void 0:this.get()}return t.prototype.get=function(){var t;bt(this);var e=this.vm;try{t=this.getter.call(e,e)}catch(t){if(!this.user)throw t;yn(t,e,'getter for watcher "'.concat(this.expression,'"'))}finally{this.deep&&Wn(t),$t(),this.cleanupDeps()}return t},t.prototype.addDep=function(t){var e=t.id;this.newDepIds.has(e)||(this.newDepIds.add(e),this.newDeps.push(t),this.depIds.has(e)||t.addSub(this))},t.prototype.cleanupDeps=function(){for(var t=this.deps.length;t--;){var e=this.deps[t];this.newDepIds.has(e.id)||e.removeSub(this)}var n=this.depIds;this.depIds=this.newDepIds,this.newDepIds=n,this.newDepIds.clear(),n=this.deps,this.deps=this.newDeps,this.newDeps=n,this.newDeps.length=0},t.prototype.update=function(){this.lazy?this.dirty=!0:this.sync?this.run():un(this)},t.prototype.run=function(){if(this.active){var t=this.get();if(t!==this.value||s(t)||this.deep){var e=this.value;if(this.value=t,this.user){var n='callback for watcher "'.concat(this.expression,'"');_n(this.cb,this.vm,[t,e],this.vm,n)}else this.cb.call(this.vm,t,e)}}},t.prototype.evaluate=function(){this.value=this.get(),this.dirty=!1},t.prototype.depend=function(){for(var t=this.deps.length;t--;)this.deps[t].depend()},t.prototype.teardown=function(){if(this.vm&&!this.vm._isBeingDestroyed&&y(this.vm._scope.effects,this),this.active){for(var t=this.deps.length;t--;)this.deps[t].removeSub(this);this.active=!1,this.onStop&&this.onStop()}},t}(),Yn={enumerable:!0,configurable:!0,get:E,set:E};function Qn(t,e,n){Yn.get=function(){return this[e][n]},Yn.set=function(t){this[e][n]=t},Object.defineProperty(t,n,Yn)}function tr(t){var n=t.$options;if(n.props&&function(t,e){var n=t.$options.propsData||{},r=t._props=Mt({}),o=t.$options._propKeys=[],i=!t.$parent;i||Ot(!1);var a=function(i){o.push(i);var a=Sr(i,e,n,t);Et(r,i,a,void 0,!0),i in t||Qn(t,"_props",i)};for(var s in e)a(s);Ot(!0)}(t,n.props),function(t){var e=t.$options,n=e.setup;if(n){var r=t._setupContext=Ae(t);lt(t),bt();var o=_n(n,null,[t._props||Mt({}),r],t,"setup");if($t(),lt(),a(o))e.render=o;else if(s(o))if(t._setupState=o,o.__sfc){var i=t._setupProxy={};for(var c in o)"__sfc"!==c&&zt(i,o,c)}else for(var c in o)z(c)||zt(t,o,c)}}(t),n.methods&&function(t,e){for(var n in t.$options.props,e)t[n]="function"!=typeof e[n]?E:O(e[n],t)}(t,n.methods),n.data)!function(t){var e=t.$options.data;e=t._data=a(e)?function(t,e){bt();try{return t.call(e,e)}catch(t){return yn(t,e,"data()"),{}}finally{$t()}}(e,t):e||{},u(e)||(e={});var n=Object.keys(e),r=t.$options.props;t.$options.methods;var o=n.length;for(;o--;){var i=n[o];r&&b(r,i)||z(i)||Qn(t,"_data",i)}var s=jt(e);s&&s.vmCount++}(t);else{var r=jt(t._data={});r&&r.vmCount++}n.computed&&function(t,e){var n=t._computedWatchers=Object.create(null),r=ot();for(var o in e){var i=e[o],s=a(i)?i:i.get;r||(n[o]=new Xn(t,s||E,E,er)),o in t||nr(t,o,i)}}(t,n.computed),n.watch&&n.watch!==et&&function(t,n){for(var r in n){var o=n[r];if(e(o))for(var i=0;i<o.length;i++)ir(t,r,o[i]);else ir(t,r,o)}}(t,n.watch)}var er={lazy:!0};function nr(t,e,n){var r=!ot();a(n)?(Yn.get=r?rr(e):or(n),Yn.set=E):(Yn.get=n.get?r&&!1!==n.cache?rr(e):or(n.get):E,Yn.set=n.set||E),Object.defineProperty(t,e,Yn)}function rr(t){return function(){var e=this._computedWatchers&&this._computedWatchers[t];if(e)return e.dirty&&e.evaluate(),yt.target&&e.depend(),e.value}}function or(t){return function(){return t.call(this,this)}}function ir(t,e,n,r){return u(n)&&(r=n,n=n.handler),"string"==typeof n&&(n=t[n]),t.$watch(e,n,r)}function ar(t,e){if(t){for(var n=Object.create(null),r=ct?Reflect.ownKeys(t):Object.keys(t),o=0;o<r.length;o++){var i=r[o];if("__ob__"!==i){var s=t[i].from;if(s in e._provided)n[i]=e._provided[s];else if("default"in t[i]){var c=t[i].default;n[i]=a(c)?c.call(e):c}}}return n}}var sr=0;function cr(t){var e=t.options;if(t.super){var n=cr(t.super);if(n!==t.superOptions){t.superOptions=n;var r=function(t){var e,n=t.options,r=t.sealedOptions;for(var o in n)n[o]!==r[o]&&(e||(e={}),e[o]=n[o]);return e}(t);r&&A(t.extendOptions,r),(e=t.options=Cr(n,t.extendOptions)).name&&(e.components[e.name]=t)}}return e}function ur(n,r,i,a,s){var c,u=this,l=s.options;b(a,"_uid")?(c=Object.create(a))._original=a:(c=a,a=a._original);var f=o(l._compiled),d=!f;this.data=n,this.props=r,this.children=i,this.parent=a,this.listeners=n.on||t,this.injections=ar(l.inject,a),this.slots=function(){return u.$slots||Se(a,n.scopedSlots,u.$slots=xe(i,a)),u.$slots},Object.defineProperty(this,"scopedSlots",{enumerable:!0,get:function(){return Se(a,n.scopedSlots,this.slots())}}),f&&(this.$options=l,this.$slots=this.slots(),this.$scopedSlots=Se(a,n.scopedSlots,this.$slots)),l._scopeId?this._c=function(t,n,r,o){var i=ae(c,t,n,r,o,d);return i&&!e(i)&&(i.fnScopeId=l._scopeId,i.fnContext=a),i}:this._c=function(t,e,n,r){return ae(c,t,e,n,r,d)}}function lr(t,e,n,r,o){var i=vt(t);return i.fnContext=n,i.fnOptions=r,e.slot&&((i.data||(i.data={})).slot=e.slot),i}function fr(t,e){for(var n in e)t[x(n)]=e[n]}function dr(t){return t.name||t.__name||t._componentTag}we(ur.prototype);var pr={init:function(t,e){if(t.componentInstance&&!t.componentInstance._isDestroyed&&t.data.keepAlive){var n=t;pr.prepatch(n,n)}else{(t.componentInstance=function(t,e){var n={_isComponent:!0,_parentVnode:t,parent:e},o=t.data.inlineTemplate;r(o)&&(n.render=o.render,n.staticRenderFns=o.staticRenderFns);return new t.componentOptions.Ctor(n)}(t,Ke)).$mount(e?t.elm:void 0,e)}},prepatch:function(e,n){var r=n.componentOptions;!function(e,n,r,o,i){var a=o.data.scopedSlots,s=e.$scopedSlots,c=!!(a&&!a.$stable||s!==t&&!s.$stable||a&&e.$scopedSlots.$key!==a.$key||!a&&e.$scopedSlots.$key),u=!!(i||e.$options._renderChildren||c),l=e.$vnode;e.$options._parentVnode=o,e.$vnode=o,e._vnode&&(e._vnode.parent=o),e.$options._renderChildren=i;var f=o.data.attrs||t;e._attrsProxy&&je(e._attrsProxy,f,l.data&&l.data.attrs||t,e,"$attrs")&&(u=!0),e.$attrs=f,r=r||t;var d=e.$options._parentListeners;if(e._listenersProxy&&je(e._listenersProxy,r,d||t,e,"$listeners"),e.$listeners=e.$options._parentListeners=r,Ue(e,r,d),n&&e.$options.props){Ot(!1);for(var p=e._props,v=e.$options._propKeys||[],h=0;h<v.length;h++){var m=v[h],g=e.$options.props;p[m]=Sr(m,g,n,e)}Ot(!0),e.$options.propsData=n}u&&(e.$slots=xe(i,o.context),e.$forceUpdate())}(n.componentInstance=e.componentInstance,r.propsData,r.listeners,n,r.children)},insert:function(t){var e,n=t.context,r=t.componentInstance;r._isMounted||(r._isMounted=!0,Ge(r,"mounted")),t.data.keepAlive&&(n._isMounted?((e=r)._inactive=!1,Ye.push(e)):We(r,!0))},destroy:function(t){var e=t.componentInstance;e._isDestroyed||(t.data.keepAlive?Ze(e,!0):e.$destroy())}},vr=Object.keys(pr);function hr(i,a,c,u,l){if(!n(i)){var d=c.$options._base;if(s(i)&&(i=d.extend(i)),"function"==typeof i){var p;if(n(i.cid)&&(i=function(t,e){if(o(t.error)&&r(t.errorComp))return t.errorComp;if(r(t.resolved))return t.resolved;var i=Ie;if(i&&r(t.owners)&&-1===t.owners.indexOf(i)&&t.owners.push(i),o(t.loading)&&r(t.loadingComp))return t.loadingComp;if(i&&!r(t.owners)){var a=t.owners=[i],c=!0,u=null,l=null;i.$on("hook:destroyed",(function(){return y(a,i)}));var d=function(t){for(var e=0,n=a.length;e<n;e++)a[e].$forceUpdate();t&&(a.length=0,null!==u&&(clearTimeout(u),u=null),null!==l&&(clearTimeout(l),l=null))},p=I((function(n){t.resolved=Le(n,e),c?a.length=0:d(!0)})),v=I((function(e){r(t.errorComp)&&(t.error=!0,d(!0))})),h=t(p,v);return s(h)&&(f(h)?n(t.resolved)&&h.then(p,v):f(h.component)&&(h.component.then(p,v),r(h.error)&&(t.errorComp=Le(h.error,e)),r(h.loading)&&(t.loadingComp=Le(h.loading,e),0===h.delay?t.loading=!0:u=setTimeout((function(){u=null,n(t.resolved)&&n(t.error)&&(t.loading=!0,d(!1))}),h.delay||200)),r(h.timeout)&&(l=setTimeout((function(){l=null,n(t.resolved)&&v(null)}),h.timeout)))),c=!1,t.loading?t.loadingComp:t.resolved}}(p=i,d),void 0===i))return function(t,e,n,r,o){var i=dt();return i.asyncFactory=t,i.asyncMeta={data:e,context:n,children:r,tag:o},i}(p,a,c,u,l);a=a||{},cr(i),r(a.model)&&function(t,n){var o=t.model&&t.model.prop||"value",i=t.model&&t.model.event||"input";(n.attrs||(n.attrs={}))[o]=n.model.value;var a=n.on||(n.on={}),s=a[i],c=n.model.callback;r(s)?(e(s)?-1===s.indexOf(c):s!==c)&&(a[i]=[c].concat(s)):a[i]=c}(i.options,a);var v=function(t,e,o){var i=e.options.props;if(!n(i)){var a={},s=t.attrs,c=t.props;if(r(s)||r(c))for(var u in i){var l=S(u);te(a,c,u,l,!0)||te(a,s,u,l,!1)}return a}}(a,i);if(o(i.options.functional))return function(n,o,i,a,s){var c=n.options,u={},l=c.props;if(r(l))for(var f in l)u[f]=Sr(f,l,o||t);else r(i.attrs)&&fr(u,i.attrs),r(i.props)&&fr(u,i.props);var d=new ur(i,u,s,a,n),p=c.render.call(null,d._c,d);if(p instanceof ft)return lr(p,i,d.parent,c);if(e(p)){for(var v=ee(p)||[],h=new Array(v.length),m=0;m<v.length;m++)h[m]=lr(v[m],i,d.parent,c);return h}}(i,v,a,c,u);var h=a.on;if(a.on=a.nativeOn,o(i.options.abstract)){var m=a.slot;a={},m&&(a.slot=m)}!function(t){for(var e=t.hook||(t.hook={}),n=0;n<vr.length;n++){var r=vr[n],o=e[r],i=pr[r];o===i||o&&o._merged||(e[r]=o?mr(i,o):i)}}(a);var g=dr(i.options)||l;return new ft("vue-component-".concat(i.cid).concat(g?"-".concat(g):""),a,void 0,void 0,void 0,c,{Ctor:i,propsData:v,listeners:h,tag:l,children:u},p)}}}function mr(t,e){var n=function(n,r){t(n,r),e(n,r)};return n._merged=!0,n}var gr=E,yr=B.optionMergeStrategies;function _r(t,e,n){if(void 0===n&&(n=!0),!e)return t;for(var r,o,i,a=ct?Reflect.ownKeys(e):Object.keys(e),s=0;s<a.length;s++)"__ob__"!==(r=a[s])&&(o=t[r],i=e[r],n&&b(t,r)?o!==i&&u(o)&&u(i)&&_r(o,i):Nt(t,r,i));return t}function br(t,e,n){return n?function(){var r=a(e)?e.call(n,n):e,o=a(t)?t.call(n,n):t;return r?_r(r,o):o}:e?t?function(){return _r(a(e)?e.call(this,this):e,a(t)?t.call(this,this):t)}:e:t}function $r(t,n){var r=n?t?t.concat(n):e(n)?n:[n]:t;return r?function(t){for(var e=[],n=0;n<t.length;n++)-1===e.indexOf(t[n])&&e.push(t[n]);return e}(r):r}function wr(t,e,n,r){var o=Object.create(t||null);return e?A(o,e):o}yr.data=function(t,e,n){return n?br(t,e,n):e&&"function"!=typeof e?t:br(t,e)},H.forEach((function(t){yr[t]=$r})),F.forEach((function(t){yr[t+"s"]=wr})),yr.watch=function(t,n,r,o){if(t===et&&(t=void 0),n===et&&(n=void 0),!n)return Object.create(t||null);if(!t)return n;var i={};for(var a in A(i,t),n){var s=i[a],c=n[a];s&&!e(s)&&(s=[s]),i[a]=s?s.concat(c):e(c)?c:[c]}return i},yr.props=yr.methods=yr.inject=yr.computed=function(t,e,n,r){if(!t)return e;var o=Object.create(null);return A(o,t),e&&A(o,e),o},yr.provide=function(t,e){return t?function(){var n=Object.create(null);return _r(n,a(t)?t.call(this):t),e&&_r(n,a(e)?e.call(this):e,!1),n}:e};var xr=function(t,e){return void 0===e?t:e};function Cr(t,n,r){if(a(n)&&(n=n.options),function(t,n){var r=t.props;if(r){var o,i,a={};if(e(r))for(o=r.length;o--;)"string"==typeof(i=r[o])&&(a[x(i)]={type:null});else if(u(r))for(var s in r)i=r[s],a[x(s)]=u(i)?i:{type:i};t.props=a}}(n),function(t,n){var r=t.inject;if(r){var o=t.inject={};if(e(r))for(var i=0;i<r.length;i++)o[r[i]]={from:r[i]};else if(u(r))for(var a in r){var s=r[a];o[a]=u(s)?A({from:a},s):{from:s}}}}(n),function(t){var e=t.directives;if(e)for(var n in e){var r=e[n];a(r)&&(e[n]={bind:r,update:r})}}(n),!n._base&&(n.extends&&(t=Cr(t,n.extends,r)),n.mixins))for(var o=0,i=n.mixins.length;o<i;o++)t=Cr(t,n.mixins[o],r);var s,c={};for(s in t)l(s);for(s in n)b(t,s)||l(s);function l(e){var o=yr[e]||xr;c[e]=o(t[e],n[e],r,e)}return c}function kr(t,e,n,r){if("string"==typeof n){var o=t[e];if(b(o,n))return o[n];var i=x(n);if(b(o,i))return o[i];var a=C(i);return b(o,a)?o[a]:o[n]||o[i]||o[a]}}function Sr(t,e,n,r){var o=e[t],i=!b(n,t),s=n[t],c=jr(Boolean,o.type);if(c>-1)if(i&&!b(o,"default"))s=!1;else if(""===s||s===S(t)){var u=jr(String,o.type);(u<0||c<u)&&(s=!0)}if(void 0===s){s=function(t,e,n){if(!b(e,"default"))return;var r=e.default;if(t&&t.$options.propsData&&void 0===t.$options.propsData[n]&&void 0!==t._props[n])return t._props[n];return a(r)&&"Function"!==Tr(e.type)?r.call(t):r}(r,o,t);var l=St;Ot(!0),jt(s),Ot(l)}return s}var Or=/^\s*function (\w+)/;function Tr(t){var e=t&&t.toString().match(Or);return e?e[1]:""}function Ar(t,e){return Tr(t)===Tr(e)}function jr(t,n){if(!e(n))return Ar(n,t)?0:-1;for(var r=0,o=n.length;r<o;r++)if(Ar(n[r],t))return r;return-1}function Er(t){this._init(t)}function Nr(t){t.cid=0;var e=1;t.extend=function(t){t=t||{};var n=this,r=n.cid,o=t._Ctor||(t._Ctor={});if(o[r])return o[r];var i=dr(t)||dr(n.options),a=function(t){this._init(t)};return(a.prototype=Object.create(n.prototype)).constructor=a,a.cid=e++,a.options=Cr(n.options,t),a.super=n,a.options.props&&function(t){var e=t.options.props;for(var n in e)Qn(t.prototype,"_props",n)}(a),a.options.computed&&function(t){var e=t.options.computed;for(var n in e)nr(t.prototype,n,e[n])}(a),a.extend=n.extend,a.mixin=n.mixin,a.use=n.use,F.forEach((function(t){a[t]=n[t]})),i&&(a.options.components[i]=a),a.superOptions=n.options,a.extendOptions=t,a.sealedOptions=A({},a.options),o[r]=a,a}}function Pr(t){return t&&(dr(t.Ctor.options)||t.tag)}function Dr(t,n){return e(t)?t.indexOf(n)>-1:"string"==typeof t?t.split(",").indexOf(n)>-1:(r=t,"[object RegExp]"===c.call(r)&&t.test(n));var r}function Mr(t,e){var n=t.cache,r=t.keys,o=t._vnode,i=t.$vnode;for(var a in n){var s=n[a];if(s){var c=s.name;c&&!e(c)&&Ir(n,a,r,o)}}i.componentOptions.children=void 0}function Ir(t,e,n,r){var o=t[e];!o||r&&o.tag===r.tag||o.componentInstance.$destroy(),t[e]=null,y(n,e)}!function(e){e.prototype._init=function(e){var n=this;n._uid=sr++,n._isVue=!0,n.__v_skip=!0,n._scope=new ze(!0),n._scope.parent=void 0,n._scope._vm=!0,e&&e._isComponent?function(t,e){var n=t.$options=Object.create(t.constructor.options),r=e._parentVnode;n.parent=e.parent,n._parentVnode=r;var o=r.componentOptions;n.propsData=o.propsData,n._parentListeners=o.listeners,n._renderChildren=o.children,n._componentTag=o.tag,e.render&&(n.render=e.render,n.staticRenderFns=e.staticRenderFns)}(n,e):n.$options=Cr(cr(n.constructor),e||{},n),n._renderProxy=n,n._self=n,function(t){var e=t.$options,n=e.parent;if(n&&!e.abstract){for(;n.$options.abstract&&n.$parent;)n=n.$parent;n.$children.push(t)}t.$parent=n,t.$root=n?n.$root:t,t.$children=[],t.$refs={},t._provided=n?n._provided:Object.create(null),t._watcher=null,t._inactive=null,t._directInactive=!1,t._isMounted=!1,t._isDestroyed=!1,t._isBeingDestroyed=!1}(n),function(t){t._events=Object.create(null),t._hasHookEvent=!1;var e=t.$options._parentListeners;e&&Ue(t,e)}(n),function(e){e._vnode=null,e._staticTrees=null;var n=e.$options,r=e.$vnode=n._parentVnode,o=r&&r.context;e.$slots=xe(n._renderChildren,o),e.$scopedSlots=r?Se(e.$parent,r.data.scopedSlots,e.$slots):t,e._c=function(t,n,r,o){return ae(e,t,n,r,o,!1)},e.$createElement=function(t,n,r,o){return ae(e,t,n,r,o,!0)};var i=r&&r.data;Et(e,"$attrs",i&&i.attrs||t,null,!0),Et(e,"$listeners",n._parentListeners||t,null,!0)}(n),Ge(n,"beforeCreate",void 0,!1),function(t){var e=ar(t.$options.inject,t);e&&(Ot(!1),Object.keys(e).forEach((function(n){Et(t,n,e[n])})),Ot(!0))}(n),tr(n),function(t){var e=t.$options.provide;if(e){var n=a(e)?e.call(t):e;if(!s(n))return;for(var r=gn(t),o=ct?Reflect.ownKeys(n):Object.keys(n),i=0;i<o.length;i++){var c=o[i];Object.defineProperty(r,c,Object.getOwnPropertyDescriptor(n,c))}}}(n),Ge(n,"created"),n.$options.el&&n.$mount(n.$options.el)}}(Er),function(t){var e={get:function(){return this._data}},n={get:function(){return this._props}};Object.defineProperty(t.prototype,"$data",e),Object.defineProperty(t.prototype,"$props",n),t.prototype.$set=Nt,t.prototype.$delete=Pt,t.prototype.$watch=function(t,e,n){var r=this;if(u(e))return ir(r,t,e,n);(n=n||{}).user=!0;var o=new Xn(r,t,e,n);if(n.immediate){var i='callback for immediate watcher "'.concat(o.expression,'"');bt(),_n(e,r,[o.value],r,i),$t()}return function(){o.teardown()}}}(Er),function(t){var n=/^hook:/;t.prototype.$on=function(t,r){var o=this;if(e(t))for(var i=0,a=t.length;i<a;i++)o.$on(t[i],r);else(o._events[t]||(o._events[t]=[])).push(r),n.test(t)&&(o._hasHookEvent=!0);return o},t.prototype.$once=function(t,e){var n=this;function r(){n.$off(t,r),e.apply(n,arguments)}return r.fn=e,n.$on(t,r),n},t.prototype.$off=function(t,n){var r=this;if(!arguments.length)return r._events=Object.create(null),r;if(e(t)){for(var o=0,i=t.length;o<i;o++)r.$off(t[o],n);return r}var a,s=r._events[t];if(!s)return r;if(!n)return r._events[t]=null,r;for(var c=s.length;c--;)if((a=s[c])===n||a.fn===n){s.splice(c,1);break}return r},t.prototype.$emit=function(t){var e=this,n=e._events[t];if(n){n=n.length>1?T(n):n;for(var r=T(arguments,1),o='event handler for "'.concat(t,'"'),i=0,a=n.length;i<a;i++)_n(n[i],e,r,e,o)}return e}}(Er),function(t){t.prototype._update=function(t,e){var n=this,r=n.$el,o=n._vnode,i=Je(n);n._vnode=t,n.$el=o?n.__patch__(o,t):n.__patch__(n.$el,t,e,!1),i(),r&&(r.__vue__=null),n.$el&&(n.$el.__vue__=n);for(var a=n;a&&a.$vnode&&a.$parent&&a.$vnode===a.$parent._vnode;)a.$parent.$el=a.$el,a=a.$parent},t.prototype.$forceUpdate=function(){this._watcher&&this._watcher.update()},t.prototype.$destroy=function(){var t=this;if(!t._isBeingDestroyed){Ge(t,"beforeDestroy"),t._isBeingDestroyed=!0;var e=t.$parent;!e||e._isBeingDestroyed||t.$options.abstract||y(e.$children,t),t._scope.stop(),t._data.__ob__&&t._data.__ob__.vmCount--,t._isDestroyed=!0,t.__patch__(t._vnode,null),Ge(t,"destroyed"),t.$off(),t.$el&&(t.$el.__vue__=null),t.$vnode&&(t.$vnode.parent=null)}}}(Er),function(t){we(t.prototype),t.prototype.$nextTick=function(t){return En(t,this)},t.prototype._render=function(){var t=this,n=t.$options,r=n.render,o=n._parentVnode;o&&t._isMounted&&(t.$scopedSlots=Se(t.$parent,o.data.scopedSlots,t.$slots,t.$scopedSlots),t._slotsProxy&&Ne(t._slotsProxy,t.$scopedSlots)),t.$vnode=o;var i,a=ut,s=Ie;try{lt(t),Ie=t,i=r.call(t._renderProxy,t.$createElement)}catch(e){yn(e,t,"render"),i=t._vnode}finally{Ie=s,lt(a)}return e(i)&&1===i.length&&(i=i[0]),i instanceof ft||(i=dt()),i.parent=o,i}}(Er);var Lr=[String,RegExp,Array],Rr={name:"keep-alive",abstract:!0,props:{include:Lr,exclude:Lr,max:[String,Number]},methods:{cacheVNode:function(){var t=this,e=t.cache,n=t.keys,r=t.vnodeToCache,o=t.keyToCache;if(r){var i=r.tag,a=r.componentInstance,s=r.componentOptions;e[o]={name:Pr(s),tag:i,componentInstance:a},n.push(o),this.max&&n.length>parseInt(this.max)&&Ir(e,n[0],n,this._vnode),this.vnodeToCache=null}}},created:function(){this.cache=Object.create(null),this.keys=[]},destroyed:function(){for(var t in this.cache)Ir(this.cache,t,this.keys)},mounted:function(){var t=this;this.cacheVNode(),this.$watch("include",(function(e){Mr(t,(function(t){return Dr(e,t)}))})),this.$watch("exclude",(function(e){Mr(t,(function(t){return!Dr(e,t)}))}))},updated:function(){this.cacheVNode()},render:function(){var t=this.$slots.default,e=Re(t),n=e&&e.componentOptions;if(n){var r=Pr(n),o=this.include,i=this.exclude;if(o&&(!r||!Dr(o,r))||i&&r&&Dr(i,r))return e;var a=this.cache,s=this.keys,c=null==e.key?n.Ctor.cid+(n.tag?"::".concat(n.tag):""):e.key;a[c]?(e.componentInstance=a[c].componentInstance,y(s,c),s.push(c)):(this.vnodeToCache=e,this.keyToCache=c),e.data.keepAlive=!0}return e||t&&t[0]}},Fr={KeepAlive:Rr};!function(t){var e={get:function(){return B}};Object.defineProperty(t,"config",e),t.util={warn:gr,extend:A,mergeOptions:Cr,defineReactive:Et},t.set=Nt,t.delete=Pt,t.nextTick=En,t.observable=function(t){return jt(t),t},t.options=Object.create(null),F.forEach((function(e){t.options[e+"s"]=Object.create(null)})),t.options._base=t,A(t.options.components,Fr),function(t){t.use=function(t){var e=this._installedPlugins||(this._installedPlugins=[]);if(e.indexOf(t)>-1)return this;var n=T(arguments,1);return n.unshift(this),a(t.install)?t.install.apply(t,n):a(t)&&t.apply(null,n),e.push(t),this}}(t),function(t){t.mixin=function(t){return this.options=Cr(this.options,t),this}}(t),Nr(t),function(t){F.forEach((function(e){t[e]=function(t,n){return n?("component"===e&&u(n)&&(n.name=n.name||t,n=this.options._base.extend(n)),"directive"===e&&a(n)&&(n={bind:n,update:n}),this.options[e+"s"][t]=n,n):this.options[e+"s"][t]}}))}(t)}(Er),Object.defineProperty(Er.prototype,"$isServer",{get:ot}),Object.defineProperty(Er.prototype,"$ssrContext",{get:function(){return this.$vnode&&this.$vnode.ssrContext}}),Object.defineProperty(Er,"FunctionalRenderContext",{value:ur}),Er.version=Kn;var Hr=h("style,class"),Br=h("input,textarea,option,select,progress"),Ur=function(t,e,n){return"value"===n&&Br(t)&&"button"!==e||"selected"===n&&"option"===t||"checked"===n&&"input"===t||"muted"===n&&"video"===t},zr=h("contenteditable,draggable,spellcheck"),Vr=h("events,caret,typing,plaintext-only"),Kr=function(t,e){return Gr(e)||"false"===e?"false":"contenteditable"===t&&Vr(e)?e:"true"},Jr=h("allowfullscreen,async,autofocus,autoplay,checked,compact,controls,declare,default,defaultchecked,defaultmuted,defaultselected,defer,disabled,enabled,formnovalidate,hidden,indeterminate,inert,ismap,itemscope,loop,multiple,muted,nohref,noresize,noshade,novalidate,nowrap,open,pauseonexit,readonly,required,reversed,scoped,seamless,selected,sortable,truespeed,typemustmatch,visible"),qr="http://www.w3.org/1999/xlink",Wr=function(t){return":"===t.charAt(5)&&"xlink"===t.slice(0,5)},Zr=function(t){return Wr(t)?t.slice(6,t.length):""},Gr=function(t){return null==t||!1===t};function Xr(t){for(var e=t.data,n=t,o=t;r(o.componentInstance);)(o=o.componentInstance._vnode)&&o.data&&(e=Yr(o.data,e));for(;r(n=n.parent);)n&&n.data&&(e=Yr(e,n.data));return function(t,e){if(r(t)||r(e))return Qr(t,to(e));return""}(e.staticClass,e.class)}function Yr(t,e){return{staticClass:Qr(t.staticClass,e.staticClass),class:r(t.class)?[t.class,e.class]:e.class}}function Qr(t,e){return t?e?t+" "+e:t:e||""}function to(t){return Array.isArray(t)?function(t){for(var e,n="",o=0,i=t.length;o<i;o++)r(e=to(t[o]))&&""!==e&&(n&&(n+=" "),n+=e);return n}(t):s(t)?function(t){var e="";for(var n in t)t[n]&&(e&&(e+=" "),e+=n);return e}(t):"string"==typeof t?t:""}var eo={svg:"http://www.w3.org/2000/svg",math:"http://www.w3.org/1998/Math/MathML"},no=h("html,body,base,head,link,meta,style,title,address,article,aside,footer,header,h1,h2,h3,h4,h5,h6,hgroup,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,rtc,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,menuitem,summary,content,element,shadow,template,blockquote,iframe,tfoot"),ro=h("svg,animate,circle,clippath,cursor,defs,desc,ellipse,filter,font-face,foreignobject,g,glyph,image,line,marker,mask,missing-glyph,path,pattern,polygon,polyline,rect,switch,symbol,text,textpath,tspan,use,view",!0),oo=function(t){return no(t)||ro(t)};function io(t){return ro(t)?"svg":"math"===t?"math":void 0}var ao=Object.create(null);var so=h("text,number,password,search,email,tel,url");function co(t){if("string"==typeof t){var e=document.querySelector(t);return e||document.createElement("div")}return t}var uo=Object.freeze({__proto__:null,createElement:function(t,e){var n=document.createElement(t);return"select"!==t||e.data&&e.data.attrs&&void 0!==e.data.attrs.multiple&&n.setAttribute("multiple","multiple"),n},createElementNS:function(t,e){return document.createElementNS(eo[t],e)},createTextNode:function(t){return document.createTextNode(t)},createComment:function(t){return document.createComment(t)},insertBefore:function(t,e,n){t.insertBefore(e,n)},removeChild:function(t,e){t.removeChild(e)},appendChild:function(t,e){t.appendChild(e)},parentNode:function(t){return t.parentNode},nextSibling:function(t){return t.nextSibling},tagName:function(t){return t.tagName},setTextContent:function(t,e){t.textContent=e},setStyleScope:function(t,e){t.setAttribute(e,"")}}),lo={create:function(t,e){fo(e)},update:function(t,e){t.data.ref!==e.data.ref&&(fo(t,!0),fo(e))},destroy:function(t){fo(t,!0)}};function fo(t,n){var o=t.data.ref;if(r(o)){var i=t.context,s=t.componentInstance||t.elm,c=n?null:s,u=n?void 0:s;if(a(o))_n(o,i,[c],i,"template ref function");else{var l=t.data.refInFor,f="string"==typeof o||"number"==typeof o,d=Bt(o),p=i.$refs;if(f||d)if(l){var v=f?p[o]:o.value;n?e(v)&&y(v,s):e(v)?v.includes(s)||v.push(s):f?(p[o]=[s],po(i,o,p[o])):o.value=[s]}else if(f){if(n&&p[o]!==s)return;p[o]=u,po(i,o,c)}else if(d){if(n&&o.value!==s)return;o.value=c}}}}function po(t,e,n){var r=t._setupState;r&&b(r,e)&&(Bt(r[e])?r[e].value=n:r[e]=n)}var vo=new ft("",{},[]),ho=["create","activate","update","remove","destroy"];function mo(t,e){return t.key===e.key&&t.asyncFactory===e.asyncFactory&&(t.tag===e.tag&&t.isComment===e.isComment&&r(t.data)===r(e.data)&&function(t,e){if("input"!==t.tag)return!0;var n,o=r(n=t.data)&&r(n=n.attrs)&&n.type,i=r(n=e.data)&&r(n=n.attrs)&&n.type;return o===i||so(o)&&so(i)}(t,e)||o(t.isAsyncPlaceholder)&&n(e.asyncFactory.error))}function go(t,e,n){var o,i,a={};for(o=e;o<=n;++o)r(i=t[o].key)&&(a[i]=o);return a}var yo={create:_o,update:_o,destroy:function(t){_o(t,vo)}};function _o(t,e){(t.data.directives||e.data.directives)&&function(t,e){var n,r,o,i=t===vo,a=e===vo,s=$o(t.data.directives,t.context),c=$o(e.data.directives,e.context),u=[],l=[];for(n in c)r=s[n],o=c[n],r?(o.oldValue=r.value,o.oldArg=r.arg,xo(o,"update",e,t),o.def&&o.def.componentUpdated&&l.push(o)):(xo(o,"bind",e,t),o.def&&o.def.inserted&&u.push(o));if(u.length){var f=function(){for(var n=0;n<u.length;n++)xo(u[n],"inserted",e,t)};i?Qt(e,"insert",f):f()}l.length&&Qt(e,"postpatch",(function(){for(var n=0;n<l.length;n++)xo(l[n],"componentUpdated",e,t)}));if(!i)for(n in s)c[n]||xo(s[n],"unbind",t,t,a)}(t,e)}var bo=Object.create(null);function $o(t,e){var n,r,o=Object.create(null);if(!t)return o;for(n=0;n<t.length;n++){if((r=t[n]).modifiers||(r.modifiers=bo),o[wo(r)]=r,e._setupState&&e._setupState.__sfc){var i=r.def||kr(e,"_setupState","v-"+r.name);r.def="function"==typeof i?{bind:i,update:i}:i}r.def=r.def||kr(e.$options,"directives",r.name)}return o}function wo(t){return t.rawName||"".concat(t.name,".").concat(Object.keys(t.modifiers||{}).join("."))}function xo(t,e,n,r,o){var i=t.def&&t.def[e];if(i)try{i(n.elm,t,n,r,o)}catch(r){yn(r,n.context,"directive ".concat(t.name," ").concat(e," hook"))}}var Co=[lo,yo];function ko(t,e){var i=e.componentOptions;if(!(r(i)&&!1===i.Ctor.options.inheritAttrs||n(t.data.attrs)&&n(e.data.attrs))){var a,s,c=e.elm,u=t.data.attrs||{},l=e.data.attrs||{};for(a in(r(l.__ob__)||o(l._v_attr_proxy))&&(l=e.data.attrs=A({},l)),l)s=l[a],u[a]!==s&&So(c,a,s,e.data.pre);for(a in(Z||X)&&l.value!==u.value&&So(c,"value",l.value),u)n(l[a])&&(Wr(a)?c.removeAttributeNS(qr,Zr(a)):zr(a)||c.removeAttribute(a))}}function So(t,e,n,r){r||t.tagName.indexOf("-")>-1?Oo(t,e,n):Jr(e)?Gr(n)?t.removeAttribute(e):(n="allowfullscreen"===e&&"EMBED"===t.tagName?"true":e,t.setAttribute(e,n)):zr(e)?t.setAttribute(e,Kr(e,n)):Wr(e)?Gr(n)?t.removeAttributeNS(qr,Zr(e)):t.setAttributeNS(qr,e,n):Oo(t,e,n)}function Oo(t,e,n){if(Gr(n))t.removeAttribute(e);else{if(Z&&!G&&"TEXTAREA"===t.tagName&&"placeholder"===e&&""!==n&&!t.__ieph){var r=function(e){e.stopImmediatePropagation(),t.removeEventListener("input",r)};t.addEventListener("input",r),t.__ieph=!0}t.setAttribute(e,n)}}var To={create:ko,update:ko};function Ao(t,e){var o=e.elm,i=e.data,a=t.data;if(!(n(i.staticClass)&&n(i.class)&&(n(a)||n(a.staticClass)&&n(a.class)))){var s=Xr(e),c=o._transitionClasses;r(c)&&(s=Qr(s,to(c))),s!==o._prevClass&&(o.setAttribute("class",s),o._prevClass=s)}}var jo,Eo,No,Po,Do,Mo,Io={create:Ao,update:Ao},Lo=/[\w).+\-_$\]]/;function Ro(t){var e,n,r,o,i,a=!1,s=!1,c=!1,u=!1,l=0,f=0,d=0,p=0;for(r=0;r<t.length;r++)if(n=e,e=t.charCodeAt(r),a)39===e&&92!==n&&(a=!1);else if(s)34===e&&92!==n&&(s=!1);else if(c)96===e&&92!==n&&(c=!1);else if(u)47===e&&92!==n&&(u=!1);else if(124!==e||124===t.charCodeAt(r+1)||124===t.charCodeAt(r-1)||l||f||d){switch(e){case 34:s=!0;break;case 39:a=!0;break;case 96:c=!0;break;case 40:d++;break;case 41:d--;break;case 91:f++;break;case 93:f--;break;case 123:l++;break;case 125:l--}if(47===e){for(var v=r-1,h=void 0;v>=0&&" "===(h=t.charAt(v));v--);h&&Lo.test(h)||(u=!0)}}else void 0===o?(p=r+1,o=t.slice(0,r).trim()):m();function m(){(i||(i=[])).push(t.slice(p,r).trim()),p=r+1}if(void 0===o?o=t.slice(0,r).trim():0!==p&&m(),i)for(r=0;r<i.length;r++)o=Fo(o,i[r]);return o}function Fo(t,e){var n=e.indexOf("(");if(n<0)return'_f("'.concat(e,'")(').concat(t,")");var r=e.slice(0,n),o=e.slice(n+1);return'_f("'.concat(r,'")(').concat(t).concat(")"!==o?","+o:o)}function Ho(t,e){console.error("[Vue compiler]: ".concat(t))}function Bo(t,e){return t?t.map((function(t){return t[e]})).filter((function(t){return t})):[]}function Uo(t,e,n,r,o){(t.props||(t.props=[])).push(Xo({name:e,value:n,dynamic:o},r)),t.plain=!1}function zo(t,e,n,r,o){(o?t.dynamicAttrs||(t.dynamicAttrs=[]):t.attrs||(t.attrs=[])).push(Xo({name:e,value:n,dynamic:o},r)),t.plain=!1}function Vo(t,e,n,r){t.attrsMap[e]=n,t.attrsList.push(Xo({name:e,value:n},r))}function Ko(t,e,n,r,o,i,a,s){(t.directives||(t.directives=[])).push(Xo({name:e,rawName:n,value:r,arg:o,isDynamicArg:i,modifiers:a},s)),t.plain=!1}function Jo(t,e,n){return n?"_p(".concat(e,',"').concat(t,'")'):t+e}function qo(e,n,r,o,i,a,s,c){var u;(o=o||t).right?c?n="(".concat(n,")==='click'?'contextmenu':(").concat(n,")"):"click"===n&&(n="contextmenu",delete o.right):o.middle&&(c?n="(".concat(n,")==='click'?'mouseup':(").concat(n,")"):"click"===n&&(n="mouseup")),o.capture&&(delete o.capture,n=Jo("!",n,c)),o.once&&(delete o.once,n=Jo("~",n,c)),o.passive&&(delete o.passive,n=Jo("&",n,c)),o.native?(delete o.native,u=e.nativeEvents||(e.nativeEvents={})):u=e.events||(e.events={});var l=Xo({value:r.trim(),dynamic:c},s);o!==t&&(l.modifiers=o);var f=u[n];Array.isArray(f)?i?f.unshift(l):f.push(l):u[n]=f?i?[l,f]:[f,l]:l,e.plain=!1}function Wo(t,e,n){var r=Zo(t,":"+e)||Zo(t,"v-bind:"+e);if(null!=r)return Ro(r);if(!1!==n){var o=Zo(t,e);if(null!=o)return JSON.stringify(o)}}function Zo(t,e,n){var r;if(null!=(r=t.attrsMap[e]))for(var o=t.attrsList,i=0,a=o.length;i<a;i++)if(o[i].name===e){o.splice(i,1);break}return n&&delete t.attrsMap[e],r}function Go(t,e){for(var n=t.attrsList,r=0,o=n.length;r<o;r++){var i=n[r];if(e.test(i.name))return n.splice(r,1),i}}function Xo(t,e){return e&&(null!=e.start&&(t.start=e.start),null!=e.end&&(t.end=e.end)),t}function Yo(t,e,n){var r=n||{},o=r.number,i="$$v",a=i;r.trim&&(a="(typeof ".concat(i," === 'string'")+"? ".concat(i,".trim()")+": ".concat(i,")")),o&&(a="_n(".concat(a,")"));var s=Qo(e,a);t.model={value:"(".concat(e,")"),expression:JSON.stringify(e),callback:"function (".concat(i,") {").concat(s,"}")}}function Qo(t,e){var n=function(t){if(t=t.trim(),jo=t.length,t.indexOf("[")<0||t.lastIndexOf("]")<jo-1)return(Po=t.lastIndexOf("."))>-1?{exp:t.slice(0,Po),key:'"'+t.slice(Po+1)+'"'}:{exp:t,key:null};Eo=t,Po=Do=Mo=0;for(;!ei();)ni(No=ti())?oi(No):91===No&&ri(No);return{exp:t.slice(0,Do),key:t.slice(Do+1,Mo)}}(t);return null===n.key?"".concat(t,"=").concat(e):"$set(".concat(n.exp,", ").concat(n.key,", ").concat(e,")")}function ti(){return Eo.charCodeAt(++Po)}function ei(){return Po>=jo}function ni(t){return 34===t||39===t}function ri(t){var e=1;for(Do=Po;!ei();)if(ni(t=ti()))oi(t);else if(91===t&&e++,93===t&&e--,0===e){Mo=Po;break}}function oi(t){for(var e=t;!ei()&&(t=ti())!==e;);}var ii,ai="__r",si="__c";function ci(t,e,n){var r=ii;return function o(){null!==e.apply(null,arguments)&&fi(t,o,n,r)}}var ui=xn&&!(tt&&Number(tt[1])<=53);function li(t,e,n,r){if(ui){var o=rn,i=e;e=i._wrapper=function(t){if(t.target===t.currentTarget||t.timeStamp>=o||t.timeStamp<=0||t.target.ownerDocument!==document)return i.apply(this,arguments)}}ii.addEventListener(t,e,nt?{capture:n,passive:r}:n)}function fi(t,e,n,r){(r||ii).removeEventListener(t,e._wrapper||e,n)}function di(t,e){if(!n(t.data.on)||!n(e.data.on)){var o=e.data.on||{},i=t.data.on||{};ii=e.elm||t.elm,function(t){if(r(t[ai])){var e=Z?"change":"input";t[e]=[].concat(t[ai],t[e]||[]),delete t[ai]}r(t[si])&&(t.change=[].concat(t[si],t.change||[]),delete t[si])}(o),Yt(o,i,li,fi,ci,e.context),ii=void 0}}var pi,vi={create:di,update:di,destroy:function(t){return di(t,vo)}};function hi(t,e){if(!n(t.data.domProps)||!n(e.data.domProps)){var i,a,s=e.elm,c=t.data.domProps||{},u=e.data.domProps||{};for(i in(r(u.__ob__)||o(u._v_attr_proxy))&&(u=e.data.domProps=A({},u)),c)i in u||(s[i]="");for(i in u){if(a=u[i],"textContent"===i||"innerHTML"===i){if(e.children&&(e.children.length=0),a===c[i])continue;1===s.childNodes.length&&s.removeChild(s.childNodes[0])}if("value"===i&&"PROGRESS"!==s.tagName){s._value=a;var l=n(a)?"":String(a);mi(s,l)&&(s.value=l)}else if("innerHTML"===i&&ro(s.tagName)&&n(s.innerHTML)){(pi=pi||document.createElement("div")).innerHTML="<svg>".concat(a,"</svg>");for(var f=pi.firstChild;s.firstChild;)s.removeChild(s.firstChild);for(;f.firstChild;)s.appendChild(f.firstChild)}else if(a!==c[i])try{s[i]=a}catch(t){}}}}function mi(t,e){return!t.composing&&("OPTION"===t.tagName||function(t,e){var n=!0;try{n=document.activeElement!==t}catch(t){}return n&&t.value!==e}(t,e)||function(t,e){var n=t.value,o=t._vModifiers;if(r(o)){if(o.number)return v(n)!==v(e);if(o.trim)return n.trim()!==e.trim()}return n!==e}(t,e))}var gi={create:hi,update:hi},yi=$((function(t){var e={},n=/:(.+)/;return t.split(/;(?![^(]*\))/g).forEach((function(t){if(t){var r=t.split(n);r.length>1&&(e[r[0].trim()]=r[1].trim())}})),e}));function _i(t){var e=bi(t.style);return t.staticStyle?A(t.staticStyle,e):e}function bi(t){return Array.isArray(t)?j(t):"string"==typeof t?yi(t):t}var $i,wi=/^--/,xi=/\s*!important$/,Ci=function(t,e,n){if(wi.test(e))t.style.setProperty(e,n);else if(xi.test(n))t.style.setProperty(S(e),n.replace(xi,""),"important");else{var r=Si(e);if(Array.isArray(n))for(var o=0,i=n.length;o<i;o++)t.style[r]=n[o];else t.style[r]=n}},ki=["Webkit","Moz","ms"],Si=$((function(t){if($i=$i||document.createElement("div").style,"filter"!==(t=x(t))&&t in $i)return t;for(var e=t.charAt(0).toUpperCase()+t.slice(1),n=0;n<ki.length;n++){var r=ki[n]+e;if(r in $i)return r}}));function Oi(t,e){var o=e.data,i=t.data;if(!(n(o.staticStyle)&&n(o.style)&&n(i.staticStyle)&&n(i.style))){var a,s,c=e.elm,u=i.staticStyle,l=i.normalizedStyle||i.style||{},f=u||l,d=bi(e.data.style)||{};e.data.normalizedStyle=r(d.__ob__)?A({},d):d;var p=function(t,e){var n,r={};if(e)for(var o=t;o.componentInstance;)(o=o.componentInstance._vnode)&&o.data&&(n=_i(o.data))&&A(r,n);(n=_i(t.data))&&A(r,n);for(var i=t;i=i.parent;)i.data&&(n=_i(i.data))&&A(r,n);return r}(e,!0);for(s in f)n(p[s])&&Ci(c,s,"");for(s in p)a=p[s],Ci(c,s,null==a?"":a)}}var Ti={create:Oi,update:Oi},Ai=/\s+/;function ji(t,e){if(e&&(e=e.trim()))if(t.classList)e.indexOf(" ")>-1?e.split(Ai).forEach((function(e){return t.classList.add(e)})):t.classList.add(e);else{var n=" ".concat(t.getAttribute("class")||""," ");n.indexOf(" "+e+" ")<0&&t.setAttribute("class",(n+e).trim())}}function Ei(t,e){if(e&&(e=e.trim()))if(t.classList)e.indexOf(" ")>-1?e.split(Ai).forEach((function(e){return t.classList.remove(e)})):t.classList.remove(e),t.classList.length||t.removeAttribute("class");else{for(var n=" ".concat(t.getAttribute("class")||""," "),r=" "+e+" ";n.indexOf(r)>=0;)n=n.replace(r," ");(n=n.trim())?t.setAttribute("class",n):t.removeAttribute("class")}}function Ni(t){if(t){if("object"==typeof t){var e={};return!1!==t.css&&A(e,Pi(t.name||"v")),A(e,t),e}return"string"==typeof t?Pi(t):void 0}}var Pi=$((function(t){return{enterClass:"".concat(t,"-enter"),enterToClass:"".concat(t,"-enter-to"),enterActiveClass:"".concat(t,"-enter-active"),leaveClass:"".concat(t,"-leave"),leaveToClass:"".concat(t,"-leave-to"),leaveActiveClass:"".concat(t,"-leave-active")}})),Di=q&&!G,Mi="transition",Ii="animation",Li="transition",Ri="transitionend",Fi="animation",Hi="animationend";Di&&(void 0===window.ontransitionend&&void 0!==window.onwebkittransitionend&&(Li="WebkitTransition",Ri="webkitTransitionEnd"),void 0===window.onanimationend&&void 0!==window.onwebkitanimationend&&(Fi="WebkitAnimation",Hi="webkitAnimationEnd"));var Bi=q?window.requestAnimationFrame?window.requestAnimationFrame.bind(window):setTimeout:function(t){return t()};function Ui(t){Bi((function(){Bi(t)}))}function zi(t,e){var n=t._transitionClasses||(t._transitionClasses=[]);n.indexOf(e)<0&&(n.push(e),ji(t,e))}function Vi(t,e){t._transitionClasses&&y(t._transitionClasses,e),Ei(t,e)}function Ki(t,e,n){var r=qi(t,e),o=r.type,i=r.timeout,a=r.propCount;if(!o)return n();var s=o===Mi?Ri:Hi,c=0,u=function(){t.removeEventListener(s,l),n()},l=function(e){e.target===t&&++c>=a&&u()};setTimeout((function(){c<a&&u()}),i+1),t.addEventListener(s,l)}var Ji=/\b(transform|all)(,|$)/;function qi(t,e){var n,r=window.getComputedStyle(t),o=(r[Li+"Delay"]||"").split(", "),i=(r[Li+"Duration"]||"").split(", "),a=Wi(o,i),s=(r[Fi+"Delay"]||"").split(", "),c=(r[Fi+"Duration"]||"").split(", "),u=Wi(s,c),l=0,f=0;return e===Mi?a>0&&(n=Mi,l=a,f=i.length):e===Ii?u>0&&(n=Ii,l=u,f=c.length):f=(n=(l=Math.max(a,u))>0?a>u?Mi:Ii:null)?n===Mi?i.length:c.length:0,{type:n,timeout:l,propCount:f,hasTransform:n===Mi&&Ji.test(r[Li+"Property"])}}function Wi(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max.apply(null,e.map((function(e,n){return Zi(e)+Zi(t[n])})))}function Zi(t){return 1e3*Number(t.slice(0,-1).replace(",","."))}function Gi(t,e){var o=t.elm;r(o._leaveCb)&&(o._leaveCb.cancelled=!0,o._leaveCb());var i=Ni(t.data.transition);if(!n(i)&&!r(o._enterCb)&&1===o.nodeType){for(var c=i.css,u=i.type,l=i.enterClass,f=i.enterToClass,d=i.enterActiveClass,p=i.appearClass,h=i.appearToClass,m=i.appearActiveClass,g=i.beforeEnter,y=i.enter,_=i.afterEnter,b=i.enterCancelled,$=i.beforeAppear,w=i.appear,x=i.afterAppear,C=i.appearCancelled,k=i.duration,S=Ke,O=Ke.$vnode;O&&O.parent;)S=O.context,O=O.parent;var T=!S._isMounted||!t.isRootInsert;if(!T||w||""===w){var A=T&&p?p:l,j=T&&m?m:d,E=T&&h?h:f,N=T&&$||g,P=T&&a(w)?w:y,D=T&&x||_,M=T&&C||b,L=v(s(k)?k.enter:k),R=!1!==c&&!G,F=Qi(P),H=o._enterCb=I((function(){R&&(Vi(o,E),Vi(o,j)),H.cancelled?(R&&Vi(o,A),M&&M(o)):D&&D(o),o._enterCb=null}));t.data.show||Qt(t,"insert",(function(){var e=o.parentNode,n=e&&e._pending&&e._pending[t.key];n&&n.tag===t.tag&&n.elm._leaveCb&&n.elm._leaveCb(),P&&P(o,H)})),N&&N(o),R&&(zi(o,A),zi(o,j),Ui((function(){Vi(o,A),H.cancelled||(zi(o,E),F||(Yi(L)?setTimeout(H,L):Ki(o,u,H)))}))),t.data.show&&(e&&e(),P&&P(o,H)),R||F||H()}}}function Xi(t,e){var o=t.elm;r(o._enterCb)&&(o._enterCb.cancelled=!0,o._enterCb());var i=Ni(t.data.transition);if(n(i)||1!==o.nodeType)return e();if(!r(o._leaveCb)){var a=i.css,c=i.type,u=i.leaveClass,l=i.leaveToClass,f=i.leaveActiveClass,d=i.beforeLeave,p=i.leave,h=i.afterLeave,m=i.leaveCancelled,g=i.delayLeave,y=i.duration,_=!1!==a&&!G,b=Qi(p),$=v(s(y)?y.leave:y),w=o._leaveCb=I((function(){o.parentNode&&o.parentNode._pending&&(o.parentNode._pending[t.key]=null),_&&(Vi(o,l),Vi(o,f)),w.cancelled?(_&&Vi(o,u),m&&m(o)):(e(),h&&h(o)),o._leaveCb=null}));g?g(x):x()}function x(){w.cancelled||(!t.data.show&&o.parentNode&&((o.parentNode._pending||(o.parentNode._pending={}))[t.key]=t),d&&d(o),_&&(zi(o,u),zi(o,f),Ui((function(){Vi(o,u),w.cancelled||(zi(o,l),b||(Yi($)?setTimeout(w,$):Ki(o,c,w)))}))),p&&p(o,w),_||b||w())}}function Yi(t){return"number"==typeof t&&!isNaN(t)}function Qi(t){if(n(t))return!1;var e=t.fns;return r(e)?Qi(Array.isArray(e)?e[0]:e):(t._length||t.length)>1}function ta(t,e){!0!==e.data.show&&Gi(e)}var ea=function(t){var a,s,c={},u=t.modules,l=t.nodeOps;for(a=0;a<ho.length;++a)for(c[ho[a]]=[],s=0;s<u.length;++s)r(u[s][ho[a]])&&c[ho[a]].push(u[s][ho[a]]);function f(t){var e=l.parentNode(t);r(e)&&l.removeChild(e,t)}function d(t,e,n,i,a,s,u){if(r(t.elm)&&r(s)&&(t=s[u]=vt(t)),t.isRootInsert=!a,!function(t,e,n,i){var a=t.data;if(r(a)){var s=r(t.componentInstance)&&a.keepAlive;if(r(a=a.hook)&&r(a=a.init)&&a(t,!1),r(t.componentInstance))return p(t,e),v(n,t.elm,i),o(s)&&function(t,e,n,o){var i,a=t;for(;a.componentInstance;)if(r(i=(a=a.componentInstance._vnode).data)&&r(i=i.transition)){for(i=0;i<c.activate.length;++i)c.activate[i](vo,a);e.push(a);break}v(n,t.elm,o)}(t,e,n,i),!0}}(t,e,n,i)){var f=t.data,d=t.children,h=t.tag;r(h)?(t.elm=t.ns?l.createElementNS(t.ns,h):l.createElement(h,t),_(t),m(t,d,e),r(f)&&y(t,e),v(n,t.elm,i)):o(t.isComment)?(t.elm=l.createComment(t.text),v(n,t.elm,i)):(t.elm=l.createTextNode(t.text),v(n,t.elm,i))}}function p(t,e){r(t.data.pendingInsert)&&(e.push.apply(e,t.data.pendingInsert),t.data.pendingInsert=null),t.elm=t.componentInstance.$el,g(t)?(y(t,e),_(t)):(fo(t),e.push(t))}function v(t,e,n){r(t)&&(r(n)?l.parentNode(n)===t&&l.insertBefore(t,e,n):l.appendChild(t,e))}function m(t,n,r){if(e(n))for(var o=0;o<n.length;++o)d(n[o],r,t.elm,null,!0,n,o);else i(t.text)&&l.appendChild(t.elm,l.createTextNode(String(t.text)))}function g(t){for(;t.componentInstance;)t=t.componentInstance._vnode;return r(t.tag)}function y(t,e){for(var n=0;n<c.create.length;++n)c.create[n](vo,t);r(a=t.data.hook)&&(r(a.create)&&a.create(vo,t),r(a.insert)&&e.push(t))}function _(t){var e;if(r(e=t.fnScopeId))l.setStyleScope(t.elm,e);else for(var n=t;n;)r(e=n.context)&&r(e=e.$options._scopeId)&&l.setStyleScope(t.elm,e),n=n.parent;r(e=Ke)&&e!==t.context&&e!==t.fnContext&&r(e=e.$options._scopeId)&&l.setStyleScope(t.elm,e)}function b(t,e,n,r,o,i){for(;r<=o;++r)d(n[r],i,t,e,!1,n,r)}function $(t){var e,n,o=t.data;if(r(o))for(r(e=o.hook)&&r(e=e.destroy)&&e(t),e=0;e<c.destroy.length;++e)c.destroy[e](t);if(r(e=t.children))for(n=0;n<t.children.length;++n)$(t.children[n])}function w(t,e,n){for(;e<=n;++e){var o=t[e];r(o)&&(r(o.tag)?(x(o),$(o)):f(o.elm))}}function x(t,e){if(r(e)||r(t.data)){var n,o=c.remove.length+1;for(r(e)?e.listeners+=o:e=function(t,e){function n(){0==--n.listeners&&f(t)}return n.listeners=e,n}(t.elm,o),r(n=t.componentInstance)&&r(n=n._vnode)&&r(n.data)&&x(n,e),n=0;n<c.remove.length;++n)c.remove[n](t,e);r(n=t.data.hook)&&r(n=n.remove)?n(t,e):e()}else f(t.elm)}function C(t,e,n,o){for(var i=n;i<o;i++){var a=e[i];if(r(a)&&mo(t,a))return i}}function k(t,e,i,a,s,u){if(t!==e){r(e.elm)&&r(a)&&(e=a[s]=vt(e));var f=e.elm=t.elm;if(o(t.isAsyncPlaceholder))r(e.asyncFactory.resolved)?T(t.elm,e,i):e.isAsyncPlaceholder=!0;else if(o(e.isStatic)&&o(t.isStatic)&&e.key===t.key&&(o(e.isCloned)||o(e.isOnce)))e.componentInstance=t.componentInstance;else{var p,v=e.data;r(v)&&r(p=v.hook)&&r(p=p.prepatch)&&p(t,e);var h=t.children,m=e.children;if(r(v)&&g(e)){for(p=0;p<c.update.length;++p)c.update[p](t,e);r(p=v.hook)&&r(p=p.update)&&p(t,e)}n(e.text)?r(h)&&r(m)?h!==m&&function(t,e,o,i,a){for(var s,c,u,f=0,p=0,v=e.length-1,h=e[0],m=e[v],g=o.length-1,y=o[0],_=o[g],$=!a;f<=v&&p<=g;)n(h)?h=e[++f]:n(m)?m=e[--v]:mo(h,y)?(k(h,y,i,o,p),h=e[++f],y=o[++p]):mo(m,_)?(k(m,_,i,o,g),m=e[--v],_=o[--g]):mo(h,_)?(k(h,_,i,o,g),$&&l.insertBefore(t,h.elm,l.nextSibling(m.elm)),h=e[++f],_=o[--g]):mo(m,y)?(k(m,y,i,o,p),$&&l.insertBefore(t,m.elm,h.elm),m=e[--v],y=o[++p]):(n(s)&&(s=go(e,f,v)),n(c=r(y.key)?s[y.key]:C(y,e,f,v))?d(y,i,t,h.elm,!1,o,p):mo(u=e[c],y)?(k(u,y,i,o,p),e[c]=void 0,$&&l.insertBefore(t,u.elm,h.elm)):d(y,i,t,h.elm,!1,o,p),y=o[++p]);f>v?b(t,n(o[g+1])?null:o[g+1].elm,o,p,g,i):p>g&&w(e,f,v)}(f,h,m,i,u):r(m)?(r(t.text)&&l.setTextContent(f,""),b(f,null,m,0,m.length-1,i)):r(h)?w(h,0,h.length-1):r(t.text)&&l.setTextContent(f,""):t.text!==e.text&&l.setTextContent(f,e.text),r(v)&&r(p=v.hook)&&r(p=p.postpatch)&&p(t,e)}}}function S(t,e,n){if(o(n)&&r(t.parent))t.parent.data.pendingInsert=e;else for(var i=0;i<e.length;++i)e[i].data.hook.insert(e[i])}var O=h("attrs,class,staticClass,staticStyle,key");function T(t,e,n,i){var a,s=e.tag,c=e.data,u=e.children;if(i=i||c&&c.pre,e.elm=t,o(e.isComment)&&r(e.asyncFactory))return e.isAsyncPlaceholder=!0,!0;if(r(c)&&(r(a=c.hook)&&r(a=a.init)&&a(e,!0),r(a=e.componentInstance)))return p(e,n),!0;if(r(s)){if(r(u))if(t.hasChildNodes())if(r(a=c)&&r(a=a.domProps)&&r(a=a.innerHTML)){if(a!==t.innerHTML)return!1}else{for(var l=!0,f=t.firstChild,d=0;d<u.length;d++){if(!f||!T(f,u[d],n,i)){l=!1;break}f=f.nextSibling}if(!l||f)return!1}else m(e,u,n);if(r(c)){var v=!1;for(var h in c)if(!O(h)){v=!0,y(e,n);break}!v&&c.class&&Wn(c.class)}}else t.data!==e.text&&(t.data=e.text);return!0}return function(t,e,i,a){if(!n(e)){var s,u=!1,f=[];if(n(t))u=!0,d(e,f);else{var p=r(t.nodeType);if(!p&&mo(t,e))k(t,e,f,null,null,a);else{if(p){if(1===t.nodeType&&t.hasAttribute(R)&&(t.removeAttribute(R),i=!0),o(i)&&T(t,e,f))return S(e,f,!0),t;s=t,t=new ft(l.tagName(s).toLowerCase(),{},[],void 0,s)}var v=t.elm,h=l.parentNode(v);if(d(e,f,v._leaveCb?null:h,l.nextSibling(v)),r(e.parent))for(var m=e.parent,y=g(e);m;){for(var _=0;_<c.destroy.length;++_)c.destroy[_](m);if(m.elm=e.elm,y){for(var b=0;b<c.create.length;++b)c.create[b](vo,m);var x=m.data.hook.insert;if(x.merged)for(var C=x.fns.slice(1),O=0;O<C.length;O++)C[O]()}else fo(m);m=m.parent}r(h)?w([t],0,0):r(t.tag)&&$(t)}}return S(e,f,u),e.elm}r(t)&&$(t)}}({nodeOps:uo,modules:[To,Io,vi,gi,Ti,q?{create:ta,activate:ta,remove:function(t,e){!0!==t.data.show?Xi(t,e):e()}}:{}].concat(Co)});G&&document.addEventListener("selectionchange",(function(){var t=document.activeElement;t&&t.vmodel&&ua(t,"input")}));var na={inserted:function(t,e,n,r){"select"===n.tag?(r.elm&&!r.elm._vOptions?Qt(n,"postpatch",(function(){na.componentUpdated(t,e,n)})):ra(t,e,n.context),t._vOptions=[].map.call(t.options,aa)):("textarea"===n.tag||so(t.type))&&(t._vModifiers=e.modifiers,e.modifiers.lazy||(t.addEventListener("compositionstart",sa),t.addEventListener("compositionend",ca),t.addEventListener("change",ca),G&&(t.vmodel=!0)))},componentUpdated:function(t,e,n){if("select"===n.tag){ra(t,e,n.context);var r=t._vOptions,o=t._vOptions=[].map.call(t.options,aa);if(o.some((function(t,e){return!D(t,r[e])})))(t.multiple?e.value.some((function(t){return ia(t,o)})):e.value!==e.oldValue&&ia(e.value,o))&&ua(t,"change")}}};function ra(t,e,n){oa(t,e),(Z||X)&&setTimeout((function(){oa(t,e)}),0)}function oa(t,e,n){var r=e.value,o=t.multiple;if(!o||Array.isArray(r)){for(var i,a,s=0,c=t.options.length;s<c;s++)if(a=t.options[s],o)i=M(r,aa(a))>-1,a.selected!==i&&(a.selected=i);else if(D(aa(a),r))return void(t.selectedIndex!==s&&(t.selectedIndex=s));o||(t.selectedIndex=-1)}}function ia(t,e){return e.every((function(e){return!D(e,t)}))}function aa(t){return"_value"in t?t._value:t.value}function sa(t){t.target.composing=!0}function ca(t){t.target.composing&&(t.target.composing=!1,ua(t.target,"input"))}function ua(t,e){var n=document.createEvent("HTMLEvents");n.initEvent(e,!0,!0),t.dispatchEvent(n)}function la(t){return!t.componentInstance||t.data&&t.data.transition?t:la(t.componentInstance._vnode)}var fa={bind:function(t,e,n){var r=e.value,o=(n=la(n)).data&&n.data.transition,i=t.__vOriginalDisplay="none"===t.style.display?"":t.style.display;r&&o?(n.data.show=!0,Gi(n,(function(){t.style.display=i}))):t.style.display=r?i:"none"},update:function(t,e,n){var r=e.value;!r!=!e.oldValue&&((n=la(n)).data&&n.data.transition?(n.data.show=!0,r?Gi(n,(function(){t.style.display=t.__vOriginalDisplay})):Xi(n,(function(){t.style.display="none"}))):t.style.display=r?t.__vOriginalDisplay:"none")},unbind:function(t,e,n,r,o){o||(t.style.display=t.__vOriginalDisplay)}},da={model:na,show:fa},pa={name:String,appear:Boolean,css:Boolean,mode:String,type:String,enterClass:String,leaveClass:String,enterToClass:String,leaveToClass:String,enterActiveClass:String,leaveActiveClass:String,appearClass:String,appearActiveClass:String,appearToClass:String,duration:[Number,String,Object]};function va(t){var e=t&&t.componentOptions;return e&&e.Ctor.options.abstract?va(Re(e.children)):t}function ha(t){var e={},n=t.$options;for(var r in n.propsData)e[r]=t[r];var o=n._parentListeners;for(var r in o)e[x(r)]=o[r];return e}function ma(t,e){if(/\d-keep-alive$/.test(e.tag))return t("keep-alive",{props:e.componentOptions.propsData})}var ga=function(t){return t.tag||ke(t)},ya=function(t){return"show"===t.name},_a={name:"transition",props:pa,abstract:!0,render:function(t){var e=this,n=this.$slots.default;if(n&&(n=n.filter(ga)).length){var r=this.mode,o=n[0];if(function(t){for(;t=t.parent;)if(t.data.transition)return!0}(this.$vnode))return o;var a=va(o);if(!a)return o;if(this._leaving)return ma(t,o);var s="__transition-".concat(this._uid,"-");a.key=null==a.key?a.isComment?s+"comment":s+a.tag:i(a.key)?0===String(a.key).indexOf(s)?a.key:s+a.key:a.key;var c=(a.data||(a.data={})).transition=ha(this),u=this._vnode,l=va(u);if(a.data.directives&&a.data.directives.some(ya)&&(a.data.show=!0),l&&l.data&&!function(t,e){return e.key===t.key&&e.tag===t.tag}(a,l)&&!ke(l)&&(!l.componentInstance||!l.componentInstance._vnode.isComment)){var f=l.data.transition=A({},c);if("out-in"===r)return this._leaving=!0,Qt(f,"afterLeave",(function(){e._leaving=!1,e.$forceUpdate()})),ma(t,o);if("in-out"===r){if(ke(a))return u;var d,p=function(){d()};Qt(c,"afterEnter",p),Qt(c,"enterCancelled",p),Qt(f,"delayLeave",(function(t){d=t}))}}return o}}},ba=A({tag:String,moveClass:String},pa);delete ba.mode;var $a={props:ba,beforeMount:function(){var t=this,e=this._update;this._update=function(n,r){var o=Je(t);t.__patch__(t._vnode,t.kept,!1,!0),t._vnode=t.kept,o(),e.call(t,n,r)}},render:function(t){for(var e=this.tag||this.$vnode.data.tag||"span",n=Object.create(null),r=this.prevChildren=this.children,o=this.$slots.default||[],i=this.children=[],a=ha(this),s=0;s<o.length;s++){(l=o[s]).tag&&null!=l.key&&0!==String(l.key).indexOf("__vlist")&&(i.push(l),n[l.key]=l,(l.data||(l.data={})).transition=a)}if(r){var c=[],u=[];for(s=0;s<r.length;s++){var l;(l=r[s]).data.transition=a,l.data.pos=l.elm.getBoundingClientRect(),n[l.key]?c.push(l):u.push(l)}this.kept=t(e,null,c),this.removed=u}return t(e,null,i)},updated:function(){var t=this.prevChildren,e=this.moveClass||(this.name||"v")+"-move";t.length&&this.hasMove(t[0].elm,e)&&(t.forEach(wa),t.forEach(xa),t.forEach(Ca),this._reflow=document.body.offsetHeight,t.forEach((function(t){if(t.data.moved){var n=t.elm,r=n.style;zi(n,e),r.transform=r.WebkitTransform=r.transitionDuration="",n.addEventListener(Ri,n._moveCb=function t(r){r&&r.target!==n||r&&!/transform$/.test(r.propertyName)||(n.removeEventListener(Ri,t),n._moveCb=null,Vi(n,e))})}})))},methods:{hasMove:function(t,e){if(!Di)return!1;if(this._hasMove)return this._hasMove;var n=t.cloneNode();t._transitionClasses&&t._transitionClasses.forEach((function(t){Ei(n,t)})),ji(n,e),n.style.display="none",this.$el.appendChild(n);var r=qi(n);return this.$el.removeChild(n),this._hasMove=r.hasTransform}}};function wa(t){t.elm._moveCb&&t.elm._moveCb(),t.elm._enterCb&&t.elm._enterCb()}function xa(t){t.data.newPos=t.elm.getBoundingClientRect()}function Ca(t){var e=t.data.pos,n=t.data.newPos,r=e.left-n.left,o=e.top-n.top;if(r||o){t.data.moved=!0;var i=t.elm.style;i.transform=i.WebkitTransform="translate(".concat(r,"px,").concat(o,"px)"),i.transitionDuration="0s"}}var ka={Transition:_a,TransitionGroup:$a};Er.config.mustUseProp=Ur,Er.config.isReservedTag=oo,Er.config.isReservedAttr=Hr,Er.config.getTagNamespace=io,Er.config.isUnknownElement=function(t){if(!q)return!0;if(oo(t))return!1;if(t=t.toLowerCase(),null!=ao[t])return ao[t];var e=document.createElement(t);return t.indexOf("-")>-1?ao[t]=e.constructor===window.HTMLUnknownElement||e.constructor===window.HTMLElement:ao[t]=/HTMLUnknownElement/.test(e.toString())},A(Er.options.directives,da),A(Er.options.components,ka),Er.prototype.__patch__=q?ea:E,Er.prototype.$mount=function(t,e){return function(t,e,n){var r;t.$el=e,t.$options.render||(t.$options.render=dt),Ge(t,"beforeMount"),r=function(){t._update(t._render(),n)},new Xn(t,r,E,{before:function(){t._isMounted&&!t._isDestroyed&&Ge(t,"beforeUpdate")}},!0),n=!1;var o=t._preWatchers;if(o)for(var i=0;i<o.length;i++)o[i].run();return null==t.$vnode&&(t._isMounted=!0,Ge(t,"mounted")),t}(this,t=t&&q?co(t):void 0,e)},q&&setTimeout((function(){B.devtools&&it&&it.emit("init",Er)}),0);var Sa=/\{\{((?:.|\r?\n)+?)\}\}/g,Oa=/[-.*+?^${}()|[\]\/\\]/g,Ta=$((function(t){var e=t[0].replace(Oa,"\\$&"),n=t[1].replace(Oa,"\\$&");return new RegExp(e+"((?:.|\\n)+?)"+n,"g")}));var Aa={staticKeys:["staticClass"],transformNode:function(t,e){e.warn;var n=Zo(t,"class");n&&(t.staticClass=JSON.stringify(n.replace(/\s+/g," ").trim()));var r=Wo(t,"class",!1);r&&(t.classBinding=r)},genData:function(t){var e="";return t.staticClass&&(e+="staticClass:".concat(t.staticClass,",")),t.classBinding&&(e+="class:".concat(t.classBinding,",")),e}};var ja,Ea={staticKeys:["staticStyle"],transformNode:function(t,e){e.warn;var n=Zo(t,"style");n&&(t.staticStyle=JSON.stringify(yi(n)));var r=Wo(t,"style",!1);r&&(t.styleBinding=r)},genData:function(t){var e="";return t.staticStyle&&(e+="staticStyle:".concat(t.staticStyle,",")),t.styleBinding&&(e+="style:(".concat(t.styleBinding,"),")),e}},Na=function(t){return(ja=ja||document.createElement("div")).innerHTML=t,ja.textContent},Pa=h("area,base,br,col,embed,frame,hr,img,input,isindex,keygen,link,meta,param,source,track,wbr"),Da=h("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr,source"),Ma=h("address,article,aside,base,blockquote,body,caption,col,colgroup,dd,details,dialog,div,dl,dt,fieldset,figcaption,figure,footer,form,h1,h2,h3,h4,h5,h6,head,header,hgroup,hr,html,legend,li,menuitem,meta,optgroup,option,param,rp,rt,source,style,summary,tbody,td,tfoot,th,thead,title,tr,track"),Ia=/^\s*([^\s"'<>\/=]+)(?:\s*(=)\s*(?:"([^"]*)"+|'([^']*)'+|([^\s"'=<>`]+)))?/,La=/^\s*((?:v-[\w-]+:|@|:|#)\[[^=]+?\][^\s"'<>\/=]*)(?:\s*(=)\s*(?:"([^"]*)"+|'([^']*)'+|([^\s"'=<>`]+)))?/,Ra="[a-zA-Z_][\\-\\.0-9_a-zA-Z".concat(U.source,"]*"),Fa="((?:".concat(Ra,"\\:)?").concat(Ra,")"),Ha=new RegExp("^<".concat(Fa)),Ba=/^\s*(\/?)>/,Ua=new RegExp("^<\\/".concat(Fa,"[^>]*>")),za=/^<!DOCTYPE [^>]+>/i,Va=/^<!\--/,Ka=/^<!\[/,Ja=h("script,style,textarea",!0),qa={},Wa={"&lt;":"<","&gt;":">","&quot;":'"',"&amp;":"&","&#10;":"\n","&#9;":"\t","&#39;":"'"},Za=/&(?:lt|gt|quot|amp|#39);/g,Ga=/&(?:lt|gt|quot|amp|#39|#10|#9);/g,Xa=h("pre,textarea",!0),Ya=function(t,e){return t&&Xa(t)&&"\n"===e[0]};function Qa(t,e){var n=e?Ga:Za;return t.replace(n,(function(t){return Wa[t]}))}function ts(t,e){for(var n,r,o=[],i=e.expectHTML,a=e.isUnaryTag||N,s=e.canBeLeftOpenTag||N,c=0,u=function(){if(n=t,r&&Ja(r)){var u=0,d=r.toLowerCase(),p=qa[d]||(qa[d]=new RegExp("([\\s\\S]*?)(</"+d+"[^>]*>)","i"));w=t.replace(p,(function(t,n,r){return u=r.length,Ja(d)||"noscript"===d||(n=n.replace(/<!\--([\s\S]*?)-->/g,"$1").replace(/<!\[CDATA\[([\s\S]*?)]]>/g,"$1")),Ya(d,n)&&(n=n.slice(1)),e.chars&&e.chars(n),""}));c+=t.length-w.length,t=w,f(d,c-u,c)}else{var v=t.indexOf("<");if(0===v){if(Va.test(t)){var h=t.indexOf("--\x3e");if(h>=0)return e.shouldKeepComment&&e.comment&&e.comment(t.substring(4,h),c,c+h+3),l(h+3),"continue"}if(Ka.test(t)){var m=t.indexOf("]>");if(m>=0)return l(m+2),"continue"}var g=t.match(za);if(g)return l(g[0].length),"continue";var y=t.match(Ua);if(y){var _=c;return l(y[0].length),f(y[1],_,c),"continue"}var b=function(){var e=t.match(Ha);if(e){var n={tagName:e[1],attrs:[],start:c};l(e[0].length);for(var r=void 0,o=void 0;!(r=t.match(Ba))&&(o=t.match(La)||t.match(Ia));)o.start=c,l(o[0].length),o.end=c,n.attrs.push(o);if(r)return n.unarySlash=r[1],l(r[0].length),n.end=c,n}}();if(b)return function(t){var n=t.tagName,c=t.unarySlash;i&&("p"===r&&Ma(n)&&f(r),s(n)&&r===n&&f(n));for(var u=a(n)||!!c,l=t.attrs.length,d=new Array(l),p=0;p<l;p++){var v=t.attrs[p],h=v[3]||v[4]||v[5]||"",m="a"===n&&"href"===v[1]?e.shouldDecodeNewlinesForHref:e.shouldDecodeNewlines;d[p]={name:v[1],value:Qa(h,m)}}u||(o.push({tag:n,lowerCasedTag:n.toLowerCase(),attrs:d,start:t.start,end:t.end}),r=n);e.start&&e.start(n,d,u,t.start,t.end)}(b),Ya(b.tagName,t)&&l(1),"continue"}var $=void 0,w=void 0,x=void 0;if(v>=0){for(w=t.slice(v);!(Ua.test(w)||Ha.test(w)||Va.test(w)||Ka.test(w)||(x=w.indexOf("<",1))<0);)v+=x,w=t.slice(v);$=t.substring(0,v)}v<0&&($=t),$&&l($.length),e.chars&&$&&e.chars($,c-$.length,c)}if(t===n)return e.chars&&e.chars(t),"break"};t;){if("break"===u())break}function l(e){c+=e,t=t.substring(e)}function f(t,n,i){var a,s;if(null==n&&(n=c),null==i&&(i=c),t)for(s=t.toLowerCase(),a=o.length-1;a>=0&&o[a].lowerCasedTag!==s;a--);else a=0;if(a>=0){for(var u=o.length-1;u>=a;u--)e.end&&e.end(o[u].tag,n,i);o.length=a,r=a&&o[a-1].tag}else"br"===s?e.start&&e.start(t,[],!0,n,i):"p"===s&&(e.start&&e.start(t,[],!1,n,i),e.end&&e.end(t,n,i))}f()}var es,ns,rs,os,is,as,ss,cs,us=/^@|^v-on:/,ls=/^v-|^@|^:|^#/,fs=/([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/,ds=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,ps=/^\(|\)$/g,vs=/^\[.*\]$/,hs=/:(.*)$/,ms=/^:|^\.|^v-bind:/,gs=/\.[^.\]]+(?=[^\]]*$)/g,ys=/^v-slot(:|$)|^#/,_s=/[\r\n]/,bs=/[ \f\t\r\n]+/g,$s=$(Na),ws="_empty_";function xs(t,e,n){return{type:1,tag:t,attrsList:e,attrsMap:js(e),rawAttrsMap:{},parent:n,children:[]}}function Cs(t,e){es=e.warn||Ho,as=e.isPreTag||N,ss=e.mustUseProp||N,cs=e.getTagNamespace||N,e.isReservedTag,rs=Bo(e.modules,"transformNode"),os=Bo(e.modules,"preTransformNode"),is=Bo(e.modules,"postTransformNode"),ns=e.delimiters;var n,r,o=[],i=!1!==e.preserveWhitespace,a=e.whitespace,s=!1,c=!1;function u(t){if(l(t),s||t.processed||(t=ks(t,e)),o.length||t===n||n.if&&(t.elseif||t.else)&&Os(n,{exp:t.elseif,block:t}),r&&!t.forbidden)if(t.elseif||t.else)a=t,u=function(t){for(var e=t.length;e--;){if(1===t[e].type)return t[e];t.pop()}}(r.children),u&&u.if&&Os(u,{exp:a.elseif,block:a});else{if(t.slotScope){var i=t.slotTarget||'"default"';(r.scopedSlots||(r.scopedSlots={}))[i]=t}r.children.push(t),t.parent=r}var a,u;t.children=t.children.filter((function(t){return!t.slotScope})),l(t),t.pre&&(s=!1),as(t.tag)&&(c=!1);for(var f=0;f<is.length;f++)is[f](t,e)}function l(t){if(!c)for(var e=void 0;(e=t.children[t.children.length-1])&&3===e.type&&" "===e.text;)t.children.pop()}return ts(t,{warn:es,expectHTML:e.expectHTML,isUnaryTag:e.isUnaryTag,canBeLeftOpenTag:e.canBeLeftOpenTag,shouldDecodeNewlines:e.shouldDecodeNewlines,shouldDecodeNewlinesForHref:e.shouldDecodeNewlinesForHref,shouldKeepComment:e.comments,outputSourceRange:e.outputSourceRange,start:function(t,i,a,l,f){var d=r&&r.ns||cs(t);Z&&"svg"===d&&(i=function(t){for(var e=[],n=0;n<t.length;n++){var r=t[n];Es.test(r.name)||(r.name=r.name.replace(Ns,""),e.push(r))}return e}(i));var p,v=xs(t,i,r);d&&(v.ns=d),"style"!==(p=v).tag&&("script"!==p.tag||p.attrsMap.type&&"text/javascript"!==p.attrsMap.type)||ot()||(v.forbidden=!0);for(var h=0;h<os.length;h++)v=os[h](v,e)||v;s||(!function(t){null!=Zo(t,"v-pre")&&(t.pre=!0)}(v),v.pre&&(s=!0)),as(v.tag)&&(c=!0),s?function(t){var e=t.attrsList,n=e.length;if(n)for(var r=t.attrs=new Array(n),o=0;o<n;o++)r[o]={name:e[o].name,value:JSON.stringify(e[o].value)},null!=e[o].start&&(r[o].start=e[o].start,r[o].end=e[o].end);else t.pre||(t.plain=!0)}(v):v.processed||(Ss(v),function(t){var e=Zo(t,"v-if");if(e)t.if=e,Os(t,{exp:e,block:t});else{null!=Zo(t,"v-else")&&(t.else=!0);var n=Zo(t,"v-else-if");n&&(t.elseif=n)}}(v),function(t){var e=Zo(t,"v-once");null!=e&&(t.once=!0)}(v)),n||(n=v),a?u(v):(r=v,o.push(v))},end:function(t,e,n){var i=o[o.length-1];o.length-=1,r=o[o.length-1],u(i)},chars:function(t,e,n){if(r&&(!Z||"textarea"!==r.tag||r.attrsMap.placeholder!==t)){var o,u=r.children;if(t=c||t.trim()?"script"===(o=r).tag||"style"===o.tag?t:$s(t):u.length?a?"condense"===a&&_s.test(t)?"":" ":i?" ":"":""){c||"condense"!==a||(t=t.replace(bs," "));var l=void 0,f=void 0;!s&&" "!==t&&(l=function(t,e){var n=e?Ta(e):Sa;if(n.test(t)){for(var r,o,i,a=[],s=[],c=n.lastIndex=0;r=n.exec(t);){(o=r.index)>c&&(s.push(i=t.slice(c,o)),a.push(JSON.stringify(i)));var u=Ro(r[1].trim());a.push("_s(".concat(u,")")),s.push({"@binding":u}),c=o+r[0].length}return c<t.length&&(s.push(i=t.slice(c)),a.push(JSON.stringify(i))),{expression:a.join("+"),tokens:s}}}(t,ns))?f={type:2,expression:l.expression,tokens:l.tokens,text:t}:" "===t&&u.length&&" "===u[u.length-1].text||(f={type:3,text:t}),f&&u.push(f)}}},comment:function(t,e,n){if(r){var o={type:3,text:t,isComment:!0};r.children.push(o)}}}),n}function ks(t,e){var n,r;(r=Wo(n=t,"key"))&&(n.key=r),t.plain=!t.key&&!t.scopedSlots&&!t.attrsList.length,function(t){var e=Wo(t,"ref");e&&(t.ref=e,t.refInFor=function(t){var e=t;for(;e;){if(void 0!==e.for)return!0;e=e.parent}return!1}(t))}(t),function(t){var e;"template"===t.tag?(e=Zo(t,"scope"),t.slotScope=e||Zo(t,"slot-scope")):(e=Zo(t,"slot-scope"))&&(t.slotScope=e);var n=Wo(t,"slot");n&&(t.slotTarget='""'===n?'"default"':n,t.slotTargetDynamic=!(!t.attrsMap[":slot"]&&!t.attrsMap["v-bind:slot"]),"template"===t.tag||t.slotScope||zo(t,"slot",n,function(t,e){return t.rawAttrsMap[":"+e]||t.rawAttrsMap["v-bind:"+e]||t.rawAttrsMap[e]}(t,"slot")));if("template"===t.tag){if(a=Go(t,ys)){var r=Ts(a),o=r.name,i=r.dynamic;t.slotTarget=o,t.slotTargetDynamic=i,t.slotScope=a.value||ws}}else{var a;if(a=Go(t,ys)){var s=t.scopedSlots||(t.scopedSlots={}),c=Ts(a),u=c.name,l=(i=c.dynamic,s[u]=xs("template",[],t));l.slotTarget=u,l.slotTargetDynamic=i,l.children=t.children.filter((function(t){if(!t.slotScope)return t.parent=l,!0})),l.slotScope=a.value||ws,t.children=[],t.plain=!1}}}(t),function(t){"slot"===t.tag&&(t.slotName=Wo(t,"name"))}(t),function(t){var e;(e=Wo(t,"is"))&&(t.component=e);null!=Zo(t,"inline-template")&&(t.inlineTemplate=!0)}(t);for(var o=0;o<rs.length;o++)t=rs[o](t,e)||t;return function(t){var e,n,r,o,i,a,s,c,u=t.attrsList;for(e=0,n=u.length;e<n;e++)if(r=o=u[e].name,i=u[e].value,ls.test(r))if(t.hasBindings=!0,(a=As(r.replace(ls,"")))&&(r=r.replace(gs,"")),ms.test(r))r=r.replace(ms,""),i=Ro(i),(c=vs.test(r))&&(r=r.slice(1,-1)),a&&(a.prop&&!c&&"innerHtml"===(r=x(r))&&(r="innerHTML"),a.camel&&!c&&(r=x(r)),a.sync&&(s=Qo(i,"$event"),c?qo(t,'"update:"+('.concat(r,")"),s,null,!1,0,u[e],!0):(qo(t,"update:".concat(x(r)),s,null,!1,0,u[e]),S(r)!==x(r)&&qo(t,"update:".concat(S(r)),s,null,!1,0,u[e])))),a&&a.prop||!t.component&&ss(t.tag,t.attrsMap.type,r)?Uo(t,r,i,u[e],c):zo(t,r,i,u[e],c);else if(us.test(r))r=r.replace(us,""),(c=vs.test(r))&&(r=r.slice(1,-1)),qo(t,r,i,a,!1,0,u[e],c);else{var l=(r=r.replace(ls,"")).match(hs),f=l&&l[1];c=!1,f&&(r=r.slice(0,-(f.length+1)),vs.test(f)&&(f=f.slice(1,-1),c=!0)),Ko(t,r,o,i,f,c,a,u[e])}else zo(t,r,JSON.stringify(i),u[e]),!t.component&&"muted"===r&&ss(t.tag,t.attrsMap.type,r)&&Uo(t,r,"true",u[e])}(t),t}function Ss(t){var e;if(e=Zo(t,"v-for")){var n=function(t){var e=t.match(fs);if(!e)return;var n={};n.for=e[2].trim();var r=e[1].trim().replace(ps,""),o=r.match(ds);o?(n.alias=r.replace(ds,"").trim(),n.iterator1=o[1].trim(),o[2]&&(n.iterator2=o[2].trim())):n.alias=r;return n}(e);n&&A(t,n)}}function Os(t,e){t.ifConditions||(t.ifConditions=[]),t.ifConditions.push(e)}function Ts(t){var e=t.name.replace(ys,"");return e||"#"!==t.name[0]&&(e="default"),vs.test(e)?{name:e.slice(1,-1),dynamic:!0}:{name:'"'.concat(e,'"'),dynamic:!1}}function As(t){var e=t.match(gs);if(e){var n={};return e.forEach((function(t){n[t.slice(1)]=!0})),n}}function js(t){for(var e={},n=0,r=t.length;n<r;n++)e[t[n].name]=t[n].value;return e}var Es=/^xmlns:NS\d+/,Ns=/^NS\d+:/;function Ps(t){return xs(t.tag,t.attrsList.slice(),t.parent)}var Ds=[Aa,Ea,{preTransformNode:function(t,e){if("input"===t.tag){var n=t.attrsMap;if(!n["v-model"])return;var r=void 0;if((n[":type"]||n["v-bind:type"])&&(r=Wo(t,"type")),n.type||r||!n["v-bind"]||(r="(".concat(n["v-bind"],").type")),r){var o=Zo(t,"v-if",!0),i=o?"&&(".concat(o,")"):"",a=null!=Zo(t,"v-else",!0),s=Zo(t,"v-else-if",!0),c=Ps(t);Ss(c),Vo(c,"type","checkbox"),ks(c,e),c.processed=!0,c.if="(".concat(r,")==='checkbox'")+i,Os(c,{exp:c.if,block:c});var u=Ps(t);Zo(u,"v-for",!0),Vo(u,"type","radio"),ks(u,e),Os(c,{exp:"(".concat(r,")==='radio'")+i,block:u});var l=Ps(t);return Zo(l,"v-for",!0),Vo(l,":type",r),ks(l,e),Os(c,{exp:o,block:l}),a?c.else=!0:s&&(c.elseif=s),c}}}}];var Ms,Is,Ls={model:function(t,e,n){var r=e.value,o=e.modifiers,i=t.tag,a=t.attrsMap.type;if(t.component)return Yo(t,r,o),!1;if("select"===i)!function(t,e,n){var r=n&&n.number,o='Array.prototype.filter.call($event.target.options,function(o){return o.selected}).map(function(o){var val = "_value" in o ? o._value : o.value;'+"return ".concat(r?"_n(val)":"val","})"),i="$event.target.multiple ? $$selectedVal : $$selectedVal[0]",a="var $$selectedVal = ".concat(o,";");a="".concat(a," ").concat(Qo(e,i)),qo(t,"change",a,null,!0)}(t,r,o);else if("input"===i&&"checkbox"===a)!function(t,e,n){var r=n&&n.number,o=Wo(t,"value")||"null",i=Wo(t,"true-value")||"true",a=Wo(t,"false-value")||"false";Uo(t,"checked","Array.isArray(".concat(e,")")+"?_i(".concat(e,",").concat(o,")>-1")+("true"===i?":(".concat(e,")"):":_q(".concat(e,",").concat(i,")"))),qo(t,"change","var $$a=".concat(e,",")+"$$el=$event.target,"+"$$c=$$el.checked?(".concat(i,"):(").concat(a,");")+"if(Array.isArray($$a)){"+"var $$v=".concat(r?"_n("+o+")":o,",")+"$$i=_i($$a,$$v);"+"if($$el.checked){$$i<0&&(".concat(Qo(e,"$$a.concat([$$v])"),")}")+"else{$$i>-1&&(".concat(Qo(e,"$$a.slice(0,$$i).concat($$a.slice($$i+1))"),")}")+"}else{".concat(Qo(e,"$$c"),"}"),null,!0)}(t,r,o);else if("input"===i&&"radio"===a)!function(t,e,n){var r=n&&n.number,o=Wo(t,"value")||"null";o=r?"_n(".concat(o,")"):o,Uo(t,"checked","_q(".concat(e,",").concat(o,")")),qo(t,"change",Qo(e,o),null,!0)}(t,r,o);else if("input"===i||"textarea"===i)!function(t,e,n){var r=t.attrsMap.type,o=n||{},i=o.lazy,a=o.number,s=o.trim,c=!i&&"range"!==r,u=i?"change":"range"===r?ai:"input",l="$event.target.value";s&&(l="$event.target.value.trim()");a&&(l="_n(".concat(l,")"));var f=Qo(e,l);c&&(f="if($event.target.composing)return;".concat(f));Uo(t,"value","(".concat(e,")")),qo(t,u,f,null,!0),(s||a)&&qo(t,"blur","$forceUpdate()")}(t,r,o);else if(!B.isReservedTag(i))return Yo(t,r,o),!1;return!0},text:function(t,e){e.value&&Uo(t,"textContent","_s(".concat(e.value,")"),e)},html:function(t,e){e.value&&Uo(t,"innerHTML","_s(".concat(e.value,")"),e)}},Rs={expectHTML:!0,modules:Ds,directives:Ls,isPreTag:function(t){return"pre"===t},isUnaryTag:Pa,mustUseProp:Ur,canBeLeftOpenTag:Da,isReservedTag:oo,getTagNamespace:io,staticKeys:function(t){return t.reduce((function(t,e){return t.concat(e.staticKeys||[])}),[]).join(",")}(Ds)},Fs=$((function(t){return h("type,tag,attrsList,attrsMap,plain,parent,children,attrs,start,end,rawAttrsMap"+(t?","+t:""))}));function Hs(t,e){t&&(Ms=Fs(e.staticKeys||""),Is=e.isReservedTag||N,Bs(t),Us(t,!1))}function Bs(t){if(t.static=function(t){if(2===t.type)return!1;if(3===t.type)return!0;return!(!t.pre&&(t.hasBindings||t.if||t.for||m(t.tag)||!Is(t.tag)||function(t){for(;t.parent;){if("template"!==(t=t.parent).tag)return!1;if(t.for)return!0}return!1}(t)||!Object.keys(t).every(Ms)))}(t),1===t.type){if(!Is(t.tag)&&"slot"!==t.tag&&null==t.attrsMap["inline-template"])return;for(var e=0,n=t.children.length;e<n;e++){var r=t.children[e];Bs(r),r.static||(t.static=!1)}if(t.ifConditions)for(e=1,n=t.ifConditions.length;e<n;e++){var o=t.ifConditions[e].block;Bs(o),o.static||(t.static=!1)}}}function Us(t,e){if(1===t.type){if((t.static||t.once)&&(t.staticInFor=e),t.static&&t.children.length&&(1!==t.children.length||3!==t.children[0].type))return void(t.staticRoot=!0);if(t.staticRoot=!1,t.children)for(var n=0,r=t.children.length;n<r;n++)Us(t.children[n],e||!!t.for);if(t.ifConditions)for(n=1,r=t.ifConditions.length;n<r;n++)Us(t.ifConditions[n].block,e)}}var zs=/^([\w$_]+|\([^)]*?\))\s*=>|^function(?:\s+[\w$]+)?\s*\(/,Vs=/\([^)]*?\);*$/,Ks=/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*|\['[^']*?']|\["[^"]*?"]|\[\d+]|\[[A-Za-z_$][\w$]*])*$/,Js={esc:27,tab:9,enter:13,space:32,up:38,left:37,right:39,down:40,delete:[8,46]},qs={esc:["Esc","Escape"],tab:"Tab",enter:"Enter",space:[" ","Spacebar"],up:["Up","ArrowUp"],left:["Left","ArrowLeft"],right:["Right","ArrowRight"],down:["Down","ArrowDown"],delete:["Backspace","Delete","Del"]},Ws=function(t){return"if(".concat(t,")return null;")},Zs={stop:"$event.stopPropagation();",prevent:"$event.preventDefault();",self:Ws("$event.target !== $event.currentTarget"),ctrl:Ws("!$event.ctrlKey"),shift:Ws("!$event.shiftKey"),alt:Ws("!$event.altKey"),meta:Ws("!$event.metaKey"),left:Ws("'button' in $event && $event.button !== 0"),middle:Ws("'button' in $event && $event.button !== 1"),right:Ws("'button' in $event && $event.button !== 2")};function Gs(t,e){var n=e?"nativeOn:":"on:",r="",o="";for(var i in t){var a=Xs(t[i]);t[i]&&t[i].dynamic?o+="".concat(i,",").concat(a,","):r+='"'.concat(i,'":').concat(a,",")}return r="{".concat(r.slice(0,-1),"}"),o?n+"_d(".concat(r,",[").concat(o.slice(0,-1),"])"):n+r}function Xs(t){if(!t)return"function(){}";if(Array.isArray(t))return"[".concat(t.map((function(t){return Xs(t)})).join(","),"]");var e=Ks.test(t.value),n=zs.test(t.value),r=Ks.test(t.value.replace(Vs,""));if(t.modifiers){var o="",i="",a=[],s=function(e){if(Zs[e])i+=Zs[e],Js[e]&&a.push(e);else if("exact"===e){var n=t.modifiers;i+=Ws(["ctrl","shift","alt","meta"].filter((function(t){return!n[t]})).map((function(t){return"$event.".concat(t,"Key")})).join("||"))}else a.push(e)};for(var c in t.modifiers)s(c);a.length&&(o+=function(t){return"if(!$event.type.indexOf('key')&&"+"".concat(t.map(Ys).join("&&"),")return null;")}(a)),i&&(o+=i);var u=e?"return ".concat(t.value,".apply(null, arguments)"):n?"return (".concat(t.value,").apply(null, arguments)"):r?"return ".concat(t.value):t.value;return"function($event){".concat(o).concat(u,"}")}return e||n?t.value:"function($event){".concat(r?"return ".concat(t.value):t.value,"}")}function Ys(t){var e=parseInt(t,10);if(e)return"$event.keyCode!==".concat(e);var n=Js[t],r=qs[t];return"_k($event.keyCode,"+"".concat(JSON.stringify(t),",")+"".concat(JSON.stringify(n),",")+"$event.key,"+"".concat(JSON.stringify(r))+")"}var Qs={on:function(t,e){t.wrapListeners=function(t){return"_g(".concat(t,",").concat(e.value,")")}},bind:function(t,e){t.wrapData=function(n){return"_b(".concat(n,",'").concat(t.tag,"',").concat(e.value,",").concat(e.modifiers&&e.modifiers.prop?"true":"false").concat(e.modifiers&&e.modifiers.sync?",true":"",")")}},cloak:E},tc=function(t){this.options=t,this.warn=t.warn||Ho,this.transforms=Bo(t.modules,"transformCode"),this.dataGenFns=Bo(t.modules,"genData"),this.directives=A(A({},Qs),t.directives);var e=t.isReservedTag||N;this.maybeComponent=function(t){return!!t.component||!e(t.tag)},this.onceId=0,this.staticRenderFns=[],this.pre=!1};function ec(t,e){var n=new tc(e),r=t?"script"===t.tag?"null":nc(t,n):'_c("div")';return{render:"with(this){return ".concat(r,"}"),staticRenderFns:n.staticRenderFns}}function nc(t,e){if(t.parent&&(t.pre=t.pre||t.parent.pre),t.staticRoot&&!t.staticProcessed)return rc(t,e);if(t.once&&!t.onceProcessed)return oc(t,e);if(t.for&&!t.forProcessed)return sc(t,e);if(t.if&&!t.ifProcessed)return ic(t,e);if("template"!==t.tag||t.slotTarget||e.pre){if("slot"===t.tag)return function(t,e){var n=t.slotName||'"default"',r=fc(t,e),o="_t(".concat(n).concat(r?",function(){return ".concat(r,"}"):""),i=t.attrs||t.dynamicAttrs?vc((t.attrs||[]).concat(t.dynamicAttrs||[]).map((function(t){return{name:x(t.name),value:t.value,dynamic:t.dynamic}}))):null,a=t.attrsMap["v-bind"];!i&&!a||r||(o+=",null");i&&(o+=",".concat(i));a&&(o+="".concat(i?"":",null",",").concat(a));return o+")"}(t,e);var n=void 0;if(t.component)n=function(t,e,n){var r=e.inlineTemplate?null:fc(e,n,!0);return"_c(".concat(t,",").concat(cc(e,n)).concat(r?",".concat(r):"",")")}(t.component,t,e);else{var r=void 0,o=e.maybeComponent(t);(!t.plain||t.pre&&o)&&(r=cc(t,e));var i=void 0,a=e.options.bindings;o&&a&&!1!==a.__isScriptSetup&&(i=function(t,e){var n=x(e),r=C(n),o=function(o){return t[e]===o?e:t[n]===o?n:t[r]===o?r:void 0},i=o("setup-const")||o("setup-reactive-const");if(i)return i;var a=o("setup-let")||o("setup-ref")||o("setup-maybe-ref");if(a)return a}(a,t.tag)),i||(i="'".concat(t.tag,"'"));var s=t.inlineTemplate?null:fc(t,e,!0);n="_c(".concat(i).concat(r?",".concat(r):"").concat(s?",".concat(s):"",")")}for(var c=0;c<e.transforms.length;c++)n=e.transforms[c](t,n);return n}return fc(t,e)||"void 0"}function rc(t,e){t.staticProcessed=!0;var n=e.pre;return t.pre&&(e.pre=t.pre),e.staticRenderFns.push("with(this){return ".concat(nc(t,e),"}")),e.pre=n,"_m(".concat(e.staticRenderFns.length-1).concat(t.staticInFor?",true":"",")")}function oc(t,e){if(t.onceProcessed=!0,t.if&&!t.ifProcessed)return ic(t,e);if(t.staticInFor){for(var n="",r=t.parent;r;){if(r.for){n=r.key;break}r=r.parent}return n?"_o(".concat(nc(t,e),",").concat(e.onceId++,",").concat(n,")"):nc(t,e)}return rc(t,e)}function ic(t,e,n,r){return t.ifProcessed=!0,ac(t.ifConditions.slice(),e,n,r)}function ac(t,e,n,r){if(!t.length)return r||"_e()";var o=t.shift();return o.exp?"(".concat(o.exp,")?").concat(i(o.block),":").concat(ac(t,e,n,r)):"".concat(i(o.block));function i(t){return n?n(t,e):t.once?oc(t,e):nc(t,e)}}function sc(t,e,n,r){var o=t.for,i=t.alias,a=t.iterator1?",".concat(t.iterator1):"",s=t.iterator2?",".concat(t.iterator2):"";return t.forProcessed=!0,"".concat(r||"_l","((").concat(o,"),")+"function(".concat(i).concat(a).concat(s,"){")+"return ".concat((n||nc)(t,e))+"})"}function cc(t,e){var n="{",r=function(t,e){var n=t.directives;if(!n)return;var r,o,i,a,s="directives:[",c=!1;for(r=0,o=n.length;r<o;r++){i=n[r],a=!0;var u=e.directives[i.name];u&&(a=!!u(t,i,e.warn)),a&&(c=!0,s+='{name:"'.concat(i.name,'",rawName:"').concat(i.rawName,'"').concat(i.value?",value:(".concat(i.value,"),expression:").concat(JSON.stringify(i.value)):"").concat(i.arg?",arg:".concat(i.isDynamicArg?i.arg:'"'.concat(i.arg,'"')):"").concat(i.modifiers?",modifiers:".concat(JSON.stringify(i.modifiers)):"","},"))}if(c)return s.slice(0,-1)+"]"}(t,e);r&&(n+=r+","),t.key&&(n+="key:".concat(t.key,",")),t.ref&&(n+="ref:".concat(t.ref,",")),t.refInFor&&(n+="refInFor:true,"),t.pre&&(n+="pre:true,"),t.component&&(n+='tag:"'.concat(t.tag,'",'));for(var o=0;o<e.dataGenFns.length;o++)n+=e.dataGenFns[o](t);if(t.attrs&&(n+="attrs:".concat(vc(t.attrs),",")),t.props&&(n+="domProps:".concat(vc(t.props),",")),t.events&&(n+="".concat(Gs(t.events,!1),",")),t.nativeEvents&&(n+="".concat(Gs(t.nativeEvents,!0),",")),t.slotTarget&&!t.slotScope&&(n+="slot:".concat(t.slotTarget,",")),t.scopedSlots&&(n+="".concat(function(t,e,n){var r=t.for||Object.keys(e).some((function(t){var n=e[t];return n.slotTargetDynamic||n.if||n.for||uc(n)})),o=!!t.if;if(!r)for(var i=t.parent;i;){if(i.slotScope&&i.slotScope!==ws||i.for){r=!0;break}i.if&&(o=!0),i=i.parent}var a=Object.keys(e).map((function(t){return lc(e[t],n)})).join(",");return"scopedSlots:_u([".concat(a,"]").concat(r?",null,true":"").concat(!r&&o?",null,false,".concat(function(t){var e=5381,n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e>>>0}(a)):"",")")}(t,t.scopedSlots,e),",")),t.model&&(n+="model:{value:".concat(t.model.value,",callback:").concat(t.model.callback,",expression:").concat(t.model.expression,"},")),t.inlineTemplate){var i=function(t,e){var n=t.children[0];if(n&&1===n.type){var r=ec(n,e.options);return"inlineTemplate:{render:function(){".concat(r.render,"},staticRenderFns:[").concat(r.staticRenderFns.map((function(t){return"function(){".concat(t,"}")})).join(","),"]}")}}(t,e);i&&(n+="".concat(i,","))}return n=n.replace(/,$/,"")+"}",t.dynamicAttrs&&(n="_b(".concat(n,',"').concat(t.tag,'",').concat(vc(t.dynamicAttrs),")")),t.wrapData&&(n=t.wrapData(n)),t.wrapListeners&&(n=t.wrapListeners(n)),n}function uc(t){return 1===t.type&&("slot"===t.tag||t.children.some(uc))}function lc(t,e){var n=t.attrsMap["slot-scope"];if(t.if&&!t.ifProcessed&&!n)return ic(t,e,lc,"null");if(t.for&&!t.forProcessed)return sc(t,e,lc);var r=t.slotScope===ws?"":String(t.slotScope),o="function(".concat(r,"){")+"return ".concat("template"===t.tag?t.if&&n?"(".concat(t.if,")?").concat(fc(t,e)||"undefined",":undefined"):fc(t,e)||"undefined":nc(t,e),"}"),i=r?"":",proxy:true";return"{key:".concat(t.slotTarget||'"default"',",fn:").concat(o).concat(i,"}")}function fc(t,e,n,r,o){var i=t.children;if(i.length){var a=i[0];if(1===i.length&&a.for&&"template"!==a.tag&&"slot"!==a.tag){var s=n?e.maybeComponent(a)?",1":",0":"";return"".concat((r||nc)(a,e)).concat(s)}var c=n?function(t,e){for(var n=0,r=0;r<t.length;r++){var o=t[r];if(1===o.type){if(dc(o)||o.ifConditions&&o.ifConditions.some((function(t){return dc(t.block)}))){n=2;break}(e(o)||o.ifConditions&&o.ifConditions.some((function(t){return e(t.block)})))&&(n=1)}}return n}(i,e.maybeComponent):0,u=o||pc;return"[".concat(i.map((function(t){return u(t,e)})).join(","),"]").concat(c?",".concat(c):"")}}function dc(t){return void 0!==t.for||"template"===t.tag||"slot"===t.tag}function pc(t,e){return 1===t.type?nc(t,e):3===t.type&&t.isComment?function(t){return"_e(".concat(JSON.stringify(t.text),")")}(t):function(t){return"_v(".concat(2===t.type?t.expression:hc(JSON.stringify(t.text)),")")}(t)}function vc(t){for(var e="",n="",r=0;r<t.length;r++){var o=t[r],i=hc(o.value);o.dynamic?n+="".concat(o.name,",").concat(i,","):e+='"'.concat(o.name,'":').concat(i,",")}return e="{".concat(e.slice(0,-1),"}"),n?"_d(".concat(e,",[").concat(n.slice(0,-1),"])"):e}function hc(t){return t.replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}function mc(t,e){try{return new Function(t)}catch(n){return e.push({err:n,code:t}),E}}function gc(t){var e=Object.create(null);return function(n,r,o){(r=A({},r)).warn,delete r.warn;var i=r.delimiters?String(r.delimiters)+n:n;if(e[i])return e[i];var a=t(n,r),s={},c=[];return s.render=mc(a.render,c),s.staticRenderFns=a.staticRenderFns.map((function(t){return mc(t,c)})),e[i]=s}}new RegExp("\\b"+"do,if,for,let,new,try,var,case,else,with,await,break,catch,class,const,super,throw,while,yield,delete,export,import,return,switch,default,extends,finally,continue,debugger,function,arguments".split(",").join("\\b|\\b")+"\\b"),new RegExp("\\b"+"delete,typeof,void".split(",").join("\\s*\\([^\\)]*\\)|\\b")+"\\s*\\([^\\)]*\\)");var yc,_c,bc=(yc=function(t,e){var n=Cs(t.trim(),e);!1!==e.optimize&&Hs(n,e);var r=ec(n,e);return{ast:n,render:r.render,staticRenderFns:r.staticRenderFns}},function(t){function e(e,n){var r=Object.create(t),o=[],i=[];if(n)for(var a in n.modules&&(r.modules=(t.modules||[]).concat(n.modules)),n.directives&&(r.directives=A(Object.create(t.directives||null),n.directives)),n)"modules"!==a&&"directives"!==a&&(r[a]=n[a]);r.warn=function(t,e,n){(n?i:o).push(t)};var s=yc(e.trim(),r);return s.errors=o,s.tips=i,s}return{compile:e,compileToFunctions:gc(e)}}),$c=bc(Rs).compileToFunctions;function wc(t){return(_c=_c||document.createElement("div")).innerHTML=t?'<a href="\n"/>':'<div a="\n"/>',_c.innerHTML.indexOf("&#10;")>0}var xc=!!q&&wc(!1),Cc=!!q&&wc(!0),kc=$((function(t){var e=co(t);return e&&e.innerHTML})),Sc=Er.prototype.$mount;return Er.prototype.$mount=function(t,e){if((t=t&&co(t))===document.body||t===document.documentElement)return this;var n=this.$options;if(!n.render){var r=n.template;if(r)if("string"==typeof r)"#"===r.charAt(0)&&(r=kc(r));else{if(!r.nodeType)return this;r=r.innerHTML}else t&&(r=function(t){if(t.outerHTML)return t.outerHTML;var e=document.createElement("div");return e.appendChild(t.cloneNode(!0)),e.innerHTML}(t));if(r){var o=$c(r,{outputSourceRange:!1,shouldDecodeNewlines:xc,shouldDecodeNewlinesForHref:Cc,delimiters:n.delimiters,comments:n.comments},this),i=o.render,a=o.staticRenderFns;n.render=i,n.staticRenderFns=a}}return Sc.call(this,t,e)},Er.compile=$c,A(Er,Jn),Er.effect=function(t,e){var n=new Xn(ut,t,E,{sync:!0});e&&(n.update=function(){e((function(){return n.run()}))})},Er}));
/*! jQuery v3.6.4 | (c) OpenJS Foundation and other contributors | jquery.org/license */
!function(e,t){"use strict";"object"==typeof module&&"object"==typeof module.exports?module.exports=e.document?t(e,!0):function(e){if(!e.document)throw new Error("jQuery requires a window with a document");return t(e)}:t(e)}("undefined"!=typeof window?window:this,function(C,e){"use strict";var t=[],r=Object.getPrototypeOf,s=t.slice,g=t.flat?function(e){return t.flat.call(e)}:function(e){return t.concat.apply([],e)},u=t.push,i=t.indexOf,n={},o=n.toString,y=n.hasOwnProperty,a=y.toString,l=a.call(Object),v={},m=function(e){return"function"==typeof e&&"number"!=typeof e.nodeType&&"function"!=typeof e.item},x=function(e){return null!=e&&e===e.window},E=C.document,c={type:!0,src:!0,nonce:!0,noModule:!0};function b(e,t,n){var r,i,o=(n=n||E).createElement("script");if(o.text=e,t)for(r in c)(i=t[r]||t.getAttribute&&t.getAttribute(r))&&o.setAttribute(r,i);n.head.appendChild(o).parentNode.removeChild(o)}function w(e){return null==e?e+"":"object"==typeof e||"function"==typeof e?n[o.call(e)]||"object":typeof e}var f="3.6.4",S=function(e,t){return new S.fn.init(e,t)};function p(e){var t=!!e&&"length"in e&&e.length,n=w(e);return!m(e)&&!x(e)&&("array"===n||0===t||"number"==typeof t&&0<t&&t-1 in e)}S.fn=S.prototype={jquery:f,constructor:S,length:0,toArray:function(){return s.call(this)},get:function(e){return null==e?s.call(this):e<0?this[e+this.length]:this[e]},pushStack:function(e){var t=S.merge(this.constructor(),e);return t.prevObject=this,t},each:function(e){return S.each(this,e)},map:function(n){return this.pushStack(S.map(this,function(e,t){return n.call(e,t,e)}))},slice:function(){return this.pushStack(s.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},even:function(){return this.pushStack(S.grep(this,function(e,t){return(t+1)%2}))},odd:function(){return this.pushStack(S.grep(this,function(e,t){return t%2}))},eq:function(e){var t=this.length,n=+e+(e<0?t:0);return this.pushStack(0<=n&&n<t?[this[n]]:[])},end:function(){return this.prevObject||this.constructor()},push:u,sort:t.sort,splice:t.splice},S.extend=S.fn.extend=function(){var e,t,n,r,i,o,a=arguments[0]||{},s=1,u=arguments.length,l=!1;for("boolean"==typeof a&&(l=a,a=arguments[s]||{},s++),"object"==typeof a||m(a)||(a={}),s===u&&(a=this,s--);s<u;s++)if(null!=(e=arguments[s]))for(t in e)r=e[t],"__proto__"!==t&&a!==r&&(l&&r&&(S.isPlainObject(r)||(i=Array.isArray(r)))?(n=a[t],o=i&&!Array.isArray(n)?[]:i||S.isPlainObject(n)?n:{},i=!1,a[t]=S.extend(l,o,r)):void 0!==r&&(a[t]=r));return a},S.extend({expando:"jQuery"+(f+Math.random()).replace(/\D/g,""),isReady:!0,error:function(e){throw new Error(e)},noop:function(){},isPlainObject:function(e){var t,n;return!(!e||"[object Object]"!==o.call(e))&&(!(t=r(e))||"function"==typeof(n=y.call(t,"constructor")&&t.constructor)&&a.call(n)===l)},isEmptyObject:function(e){var t;for(t in e)return!1;return!0},globalEval:function(e,t,n){b(e,{nonce:t&&t.nonce},n)},each:function(e,t){var n,r=0;if(p(e)){for(n=e.length;r<n;r++)if(!1===t.call(e[r],r,e[r]))break}else for(r in e)if(!1===t.call(e[r],r,e[r]))break;return e},makeArray:function(e,t){var n=t||[];return null!=e&&(p(Object(e))?S.merge(n,"string"==typeof e?[e]:e):u.call(n,e)),n},inArray:function(e,t,n){return null==t?-1:i.call(t,e,n)},merge:function(e,t){for(var n=+t.length,r=0,i=e.length;r<n;r++)e[i++]=t[r];return e.length=i,e},grep:function(e,t,n){for(var r=[],i=0,o=e.length,a=!n;i<o;i++)!t(e[i],i)!==a&&r.push(e[i]);return r},map:function(e,t,n){var r,i,o=0,a=[];if(p(e))for(r=e.length;o<r;o++)null!=(i=t(e[o],o,n))&&a.push(i);else for(o in e)null!=(i=t(e[o],o,n))&&a.push(i);return g(a)},guid:1,support:v}),"function"==typeof Symbol&&(S.fn[Symbol.iterator]=t[Symbol.iterator]),S.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(e,t){n["[object "+t+"]"]=t.toLowerCase()});var d=function(n){var e,d,b,o,i,h,f,g,w,u,l,T,C,a,E,y,s,c,v,S="sizzle"+1*new Date,p=n.document,k=0,r=0,m=ue(),x=ue(),A=ue(),N=ue(),j=function(e,t){return e===t&&(l=!0),0},D={}.hasOwnProperty,t=[],q=t.pop,L=t.push,H=t.push,O=t.slice,P=function(e,t){for(var n=0,r=e.length;n<r;n++)if(e[n]===t)return n;return-1},R="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",M="[\\x20\\t\\r\\n\\f]",I="(?:\\\\[\\da-fA-F]{1,6}"+M+"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",W="\\["+M+"*("+I+")(?:"+M+"*([*^$|!~]?=)"+M+"*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|("+I+"))|)"+M+"*\\]",F=":("+I+")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|"+W+")*)|.*)\\)|)",$=new RegExp(M+"+","g"),B=new RegExp("^"+M+"+|((?:^|[^\\\\])(?:\\\\.)*)"+M+"+$","g"),_=new RegExp("^"+M+"*,"+M+"*"),z=new RegExp("^"+M+"*([>+~]|"+M+")"+M+"*"),U=new RegExp(M+"|>"),X=new RegExp(F),V=new RegExp("^"+I+"$"),G={ID:new RegExp("^#("+I+")"),CLASS:new RegExp("^\\.("+I+")"),TAG:new RegExp("^("+I+"|[*])"),ATTR:new RegExp("^"+W),PSEUDO:new RegExp("^"+F),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+M+"*(even|odd|(([+-]|)(\\d*)n|)"+M+"*(?:([+-]|)"+M+"*(\\d+)|))"+M+"*\\)|)","i"),bool:new RegExp("^(?:"+R+")$","i"),needsContext:new RegExp("^"+M+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+M+"*((?:-\\d)?\\d*)"+M+"*\\)|)(?=[^-]|$)","i")},Y=/HTML$/i,Q=/^(?:input|select|textarea|button)$/i,J=/^h\d$/i,K=/^[^{]+\{\s*\[native \w/,Z=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,ee=/[+~]/,te=new RegExp("\\\\[\\da-fA-F]{1,6}"+M+"?|\\\\([^\\r\\n\\f])","g"),ne=function(e,t){var n="0x"+e.slice(1)-65536;return t||(n<0?String.fromCharCode(n+65536):String.fromCharCode(n>>10|55296,1023&n|56320))},re=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,ie=function(e,t){return t?"\0"===e?"\ufffd":e.slice(0,-1)+"\\"+e.charCodeAt(e.length-1).toString(16)+" ":"\\"+e},oe=function(){T()},ae=be(function(e){return!0===e.disabled&&"fieldset"===e.nodeName.toLowerCase()},{dir:"parentNode",next:"legend"});try{H.apply(t=O.call(p.childNodes),p.childNodes),t[p.childNodes.length].nodeType}catch(e){H={apply:t.length?function(e,t){L.apply(e,O.call(t))}:function(e,t){var n=e.length,r=0;while(e[n++]=t[r++]);e.length=n-1}}}function se(t,e,n,r){var i,o,a,s,u,l,c,f=e&&e.ownerDocument,p=e?e.nodeType:9;if(n=n||[],"string"!=typeof t||!t||1!==p&&9!==p&&11!==p)return n;if(!r&&(T(e),e=e||C,E)){if(11!==p&&(u=Z.exec(t)))if(i=u[1]){if(9===p){if(!(a=e.getElementById(i)))return n;if(a.id===i)return n.push(a),n}else if(f&&(a=f.getElementById(i))&&v(e,a)&&a.id===i)return n.push(a),n}else{if(u[2])return H.apply(n,e.getElementsByTagName(t)),n;if((i=u[3])&&d.getElementsByClassName&&e.getElementsByClassName)return H.apply(n,e.getElementsByClassName(i)),n}if(d.qsa&&!N[t+" "]&&(!y||!y.test(t))&&(1!==p||"object"!==e.nodeName.toLowerCase())){if(c=t,f=e,1===p&&(U.test(t)||z.test(t))){(f=ee.test(t)&&ve(e.parentNode)||e)===e&&d.scope||((s=e.getAttribute("id"))?s=s.replace(re,ie):e.setAttribute("id",s=S)),o=(l=h(t)).length;while(o--)l[o]=(s?"#"+s:":scope")+" "+xe(l[o]);c=l.join(",")}try{return H.apply(n,f.querySelectorAll(c)),n}catch(e){N(t,!0)}finally{s===S&&e.removeAttribute("id")}}}return g(t.replace(B,"$1"),e,n,r)}function ue(){var r=[];return function e(t,n){return r.push(t+" ")>b.cacheLength&&delete e[r.shift()],e[t+" "]=n}}function le(e){return e[S]=!0,e}function ce(e){var t=C.createElement("fieldset");try{return!!e(t)}catch(e){return!1}finally{t.parentNode&&t.parentNode.removeChild(t),t=null}}function fe(e,t){var n=e.split("|"),r=n.length;while(r--)b.attrHandle[n[r]]=t}function pe(e,t){var n=t&&e,r=n&&1===e.nodeType&&1===t.nodeType&&e.sourceIndex-t.sourceIndex;if(r)return r;if(n)while(n=n.nextSibling)if(n===t)return-1;return e?1:-1}function de(t){return function(e){return"input"===e.nodeName.toLowerCase()&&e.type===t}}function he(n){return function(e){var t=e.nodeName.toLowerCase();return("input"===t||"button"===t)&&e.type===n}}function ge(t){return function(e){return"form"in e?e.parentNode&&!1===e.disabled?"label"in e?"label"in e.parentNode?e.parentNode.disabled===t:e.disabled===t:e.isDisabled===t||e.isDisabled!==!t&&ae(e)===t:e.disabled===t:"label"in e&&e.disabled===t}}function ye(a){return le(function(o){return o=+o,le(function(e,t){var n,r=a([],e.length,o),i=r.length;while(i--)e[n=r[i]]&&(e[n]=!(t[n]=e[n]))})})}function ve(e){return e&&"undefined"!=typeof e.getElementsByTagName&&e}for(e in d=se.support={},i=se.isXML=function(e){var t=e&&e.namespaceURI,n=e&&(e.ownerDocument||e).documentElement;return!Y.test(t||n&&n.nodeName||"HTML")},T=se.setDocument=function(e){var t,n,r=e?e.ownerDocument||e:p;return r!=C&&9===r.nodeType&&r.documentElement&&(a=(C=r).documentElement,E=!i(C),p!=C&&(n=C.defaultView)&&n.top!==n&&(n.addEventListener?n.addEventListener("unload",oe,!1):n.attachEvent&&n.attachEvent("onunload",oe)),d.scope=ce(function(e){return a.appendChild(e).appendChild(C.createElement("div")),"undefined"!=typeof e.querySelectorAll&&!e.querySelectorAll(":scope fieldset div").length}),d.cssHas=ce(function(){try{return C.querySelector(":has(*,:jqfake)"),!1}catch(e){return!0}}),d.attributes=ce(function(e){return e.className="i",!e.getAttribute("className")}),d.getElementsByTagName=ce(function(e){return e.appendChild(C.createComment("")),!e.getElementsByTagName("*").length}),d.getElementsByClassName=K.test(C.getElementsByClassName),d.getById=ce(function(e){return a.appendChild(e).id=S,!C.getElementsByName||!C.getElementsByName(S).length}),d.getById?(b.filter.ID=function(e){var t=e.replace(te,ne);return function(e){return e.getAttribute("id")===t}},b.find.ID=function(e,t){if("undefined"!=typeof t.getElementById&&E){var n=t.getElementById(e);return n?[n]:[]}}):(b.filter.ID=function(e){var n=e.replace(te,ne);return function(e){var t="undefined"!=typeof e.getAttributeNode&&e.getAttributeNode("id");return t&&t.value===n}},b.find.ID=function(e,t){if("undefined"!=typeof t.getElementById&&E){var n,r,i,o=t.getElementById(e);if(o){if((n=o.getAttributeNode("id"))&&n.value===e)return[o];i=t.getElementsByName(e),r=0;while(o=i[r++])if((n=o.getAttributeNode("id"))&&n.value===e)return[o]}return[]}}),b.find.TAG=d.getElementsByTagName?function(e,t){return"undefined"!=typeof t.getElementsByTagName?t.getElementsByTagName(e):d.qsa?t.querySelectorAll(e):void 0}:function(e,t){var n,r=[],i=0,o=t.getElementsByTagName(e);if("*"===e){while(n=o[i++])1===n.nodeType&&r.push(n);return r}return o},b.find.CLASS=d.getElementsByClassName&&function(e,t){if("undefined"!=typeof t.getElementsByClassName&&E)return t.getElementsByClassName(e)},s=[],y=[],(d.qsa=K.test(C.querySelectorAll))&&(ce(function(e){var t;a.appendChild(e).innerHTML="<a id='"+S+"'></a><select id='"+S+"-\r\\' msallowcapture=''><option selected=''></option></select>",e.querySelectorAll("[msallowcapture^='']").length&&y.push("[*^$]="+M+"*(?:''|\"\")"),e.querySelectorAll("[selected]").length||y.push("\\["+M+"*(?:value|"+R+")"),e.querySelectorAll("[id~="+S+"-]").length||y.push("~="),(t=C.createElement("input")).setAttribute("name",""),e.appendChild(t),e.querySelectorAll("[name='']").length||y.push("\\["+M+"*name"+M+"*="+M+"*(?:''|\"\")"),e.querySelectorAll(":checked").length||y.push(":checked"),e.querySelectorAll("a#"+S+"+*").length||y.push(".#.+[+~]"),e.querySelectorAll("\\\f"),y.push("[\\r\\n\\f]")}),ce(function(e){e.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";var t=C.createElement("input");t.setAttribute("type","hidden"),e.appendChild(t).setAttribute("name","D"),e.querySelectorAll("[name=d]").length&&y.push("name"+M+"*[*^$|!~]?="),2!==e.querySelectorAll(":enabled").length&&y.push(":enabled",":disabled"),a.appendChild(e).disabled=!0,2!==e.querySelectorAll(":disabled").length&&y.push(":enabled",":disabled"),e.querySelectorAll("*,:x"),y.push(",.*:")})),(d.matchesSelector=K.test(c=a.matches||a.webkitMatchesSelector||a.mozMatchesSelector||a.oMatchesSelector||a.msMatchesSelector))&&ce(function(e){d.disconnectedMatch=c.call(e,"*"),c.call(e,"[s!='']:x"),s.push("!=",F)}),d.cssHas||y.push(":has"),y=y.length&&new RegExp(y.join("|")),s=s.length&&new RegExp(s.join("|")),t=K.test(a.compareDocumentPosition),v=t||K.test(a.contains)?function(e,t){var n=9===e.nodeType&&e.documentElement||e,r=t&&t.parentNode;return e===r||!(!r||1!==r.nodeType||!(n.contains?n.contains(r):e.compareDocumentPosition&&16&e.compareDocumentPosition(r)))}:function(e,t){if(t)while(t=t.parentNode)if(t===e)return!0;return!1},j=t?function(e,t){if(e===t)return l=!0,0;var n=!e.compareDocumentPosition-!t.compareDocumentPosition;return n||(1&(n=(e.ownerDocument||e)==(t.ownerDocument||t)?e.compareDocumentPosition(t):1)||!d.sortDetached&&t.compareDocumentPosition(e)===n?e==C||e.ownerDocument==p&&v(p,e)?-1:t==C||t.ownerDocument==p&&v(p,t)?1:u?P(u,e)-P(u,t):0:4&n?-1:1)}:function(e,t){if(e===t)return l=!0,0;var n,r=0,i=e.parentNode,o=t.parentNode,a=[e],s=[t];if(!i||!o)return e==C?-1:t==C?1:i?-1:o?1:u?P(u,e)-P(u,t):0;if(i===o)return pe(e,t);n=e;while(n=n.parentNode)a.unshift(n);n=t;while(n=n.parentNode)s.unshift(n);while(a[r]===s[r])r++;return r?pe(a[r],s[r]):a[r]==p?-1:s[r]==p?1:0}),C},se.matches=function(e,t){return se(e,null,null,t)},se.matchesSelector=function(e,t){if(T(e),d.matchesSelector&&E&&!N[t+" "]&&(!s||!s.test(t))&&(!y||!y.test(t)))try{var n=c.call(e,t);if(n||d.disconnectedMatch||e.document&&11!==e.document.nodeType)return n}catch(e){N(t,!0)}return 0<se(t,C,null,[e]).length},se.contains=function(e,t){return(e.ownerDocument||e)!=C&&T(e),v(e,t)},se.attr=function(e,t){(e.ownerDocument||e)!=C&&T(e);var n=b.attrHandle[t.toLowerCase()],r=n&&D.call(b.attrHandle,t.toLowerCase())?n(e,t,!E):void 0;return void 0!==r?r:d.attributes||!E?e.getAttribute(t):(r=e.getAttributeNode(t))&&r.specified?r.value:null},se.escape=function(e){return(e+"").replace(re,ie)},se.error=function(e){throw new Error("Syntax error, unrecognized expression: "+e)},se.uniqueSort=function(e){var t,n=[],r=0,i=0;if(l=!d.detectDuplicates,u=!d.sortStable&&e.slice(0),e.sort(j),l){while(t=e[i++])t===e[i]&&(r=n.push(i));while(r--)e.splice(n[r],1)}return u=null,e},o=se.getText=function(e){var t,n="",r=0,i=e.nodeType;if(i){if(1===i||9===i||11===i){if("string"==typeof e.textContent)return e.textContent;for(e=e.firstChild;e;e=e.nextSibling)n+=o(e)}else if(3===i||4===i)return e.nodeValue}else while(t=e[r++])n+=o(t);return n},(b=se.selectors={cacheLength:50,createPseudo:le,match:G,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(e){return e[1]=e[1].replace(te,ne),e[3]=(e[3]||e[4]||e[5]||"").replace(te,ne),"~="===e[2]&&(e[3]=" "+e[3]+" "),e.slice(0,4)},CHILD:function(e){return e[1]=e[1].toLowerCase(),"nth"===e[1].slice(0,3)?(e[3]||se.error(e[0]),e[4]=+(e[4]?e[5]+(e[6]||1):2*("even"===e[3]||"odd"===e[3])),e[5]=+(e[7]+e[8]||"odd"===e[3])):e[3]&&se.error(e[0]),e},PSEUDO:function(e){var t,n=!e[6]&&e[2];return G.CHILD.test(e[0])?null:(e[3]?e[2]=e[4]||e[5]||"":n&&X.test(n)&&(t=h(n,!0))&&(t=n.indexOf(")",n.length-t)-n.length)&&(e[0]=e[0].slice(0,t),e[2]=n.slice(0,t)),e.slice(0,3))}},filter:{TAG:function(e){var t=e.replace(te,ne).toLowerCase();return"*"===e?function(){return!0}:function(e){return e.nodeName&&e.nodeName.toLowerCase()===t}},CLASS:function(e){var t=m[e+" "];return t||(t=new RegExp("(^|"+M+")"+e+"("+M+"|$)"))&&m(e,function(e){return t.test("string"==typeof e.className&&e.className||"undefined"!=typeof e.getAttribute&&e.getAttribute("class")||"")})},ATTR:function(n,r,i){return function(e){var t=se.attr(e,n);return null==t?"!="===r:!r||(t+="","="===r?t===i:"!="===r?t!==i:"^="===r?i&&0===t.indexOf(i):"*="===r?i&&-1<t.indexOf(i):"$="===r?i&&t.slice(-i.length)===i:"~="===r?-1<(" "+t.replace($," ")+" ").indexOf(i):"|="===r&&(t===i||t.slice(0,i.length+1)===i+"-"))}},CHILD:function(h,e,t,g,y){var v="nth"!==h.slice(0,3),m="last"!==h.slice(-4),x="of-type"===e;return 1===g&&0===y?function(e){return!!e.parentNode}:function(e,t,n){var r,i,o,a,s,u,l=v!==m?"nextSibling":"previousSibling",c=e.parentNode,f=x&&e.nodeName.toLowerCase(),p=!n&&!x,d=!1;if(c){if(v){while(l){a=e;while(a=a[l])if(x?a.nodeName.toLowerCase()===f:1===a.nodeType)return!1;u=l="only"===h&&!u&&"nextSibling"}return!0}if(u=[m?c.firstChild:c.lastChild],m&&p){d=(s=(r=(i=(o=(a=c)[S]||(a[S]={}))[a.uniqueID]||(o[a.uniqueID]={}))[h]||[])[0]===k&&r[1])&&r[2],a=s&&c.childNodes[s];while(a=++s&&a&&a[l]||(d=s=0)||u.pop())if(1===a.nodeType&&++d&&a===e){i[h]=[k,s,d];break}}else if(p&&(d=s=(r=(i=(o=(a=e)[S]||(a[S]={}))[a.uniqueID]||(o[a.uniqueID]={}))[h]||[])[0]===k&&r[1]),!1===d)while(a=++s&&a&&a[l]||(d=s=0)||u.pop())if((x?a.nodeName.toLowerCase()===f:1===a.nodeType)&&++d&&(p&&((i=(o=a[S]||(a[S]={}))[a.uniqueID]||(o[a.uniqueID]={}))[h]=[k,d]),a===e))break;return(d-=y)===g||d%g==0&&0<=d/g}}},PSEUDO:function(e,o){var t,a=b.pseudos[e]||b.setFilters[e.toLowerCase()]||se.error("unsupported pseudo: "+e);return a[S]?a(o):1<a.length?(t=[e,e,"",o],b.setFilters.hasOwnProperty(e.toLowerCase())?le(function(e,t){var n,r=a(e,o),i=r.length;while(i--)e[n=P(e,r[i])]=!(t[n]=r[i])}):function(e){return a(e,0,t)}):a}},pseudos:{not:le(function(e){var r=[],i=[],s=f(e.replace(B,"$1"));return s[S]?le(function(e,t,n,r){var i,o=s(e,null,r,[]),a=e.length;while(a--)(i=o[a])&&(e[a]=!(t[a]=i))}):function(e,t,n){return r[0]=e,s(r,null,n,i),r[0]=null,!i.pop()}}),has:le(function(t){return function(e){return 0<se(t,e).length}}),contains:le(function(t){return t=t.replace(te,ne),function(e){return-1<(e.textContent||o(e)).indexOf(t)}}),lang:le(function(n){return V.test(n||"")||se.error("unsupported lang: "+n),n=n.replace(te,ne).toLowerCase(),function(e){var t;do{if(t=E?e.lang:e.getAttribute("xml:lang")||e.getAttribute("lang"))return(t=t.toLowerCase())===n||0===t.indexOf(n+"-")}while((e=e.parentNode)&&1===e.nodeType);return!1}}),target:function(e){var t=n.location&&n.location.hash;return t&&t.slice(1)===e.id},root:function(e){return e===a},focus:function(e){return e===C.activeElement&&(!C.hasFocus||C.hasFocus())&&!!(e.type||e.href||~e.tabIndex)},enabled:ge(!1),disabled:ge(!0),checked:function(e){var t=e.nodeName.toLowerCase();return"input"===t&&!!e.checked||"option"===t&&!!e.selected},selected:function(e){return e.parentNode&&e.parentNode.selectedIndex,!0===e.selected},empty:function(e){for(e=e.firstChild;e;e=e.nextSibling)if(e.nodeType<6)return!1;return!0},parent:function(e){return!b.pseudos.empty(e)},header:function(e){return J.test(e.nodeName)},input:function(e){return Q.test(e.nodeName)},button:function(e){var t=e.nodeName.toLowerCase();return"input"===t&&"button"===e.type||"button"===t},text:function(e){var t;return"input"===e.nodeName.toLowerCase()&&"text"===e.type&&(null==(t=e.getAttribute("type"))||"text"===t.toLowerCase())},first:ye(function(){return[0]}),last:ye(function(e,t){return[t-1]}),eq:ye(function(e,t,n){return[n<0?n+t:n]}),even:ye(function(e,t){for(var n=0;n<t;n+=2)e.push(n);return e}),odd:ye(function(e,t){for(var n=1;n<t;n+=2)e.push(n);return e}),lt:ye(function(e,t,n){for(var r=n<0?n+t:t<n?t:n;0<=--r;)e.push(r);return e}),gt:ye(function(e,t,n){for(var r=n<0?n+t:n;++r<t;)e.push(r);return e})}}).pseudos.nth=b.pseudos.eq,{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})b.pseudos[e]=de(e);for(e in{submit:!0,reset:!0})b.pseudos[e]=he(e);function me(){}function xe(e){for(var t=0,n=e.length,r="";t<n;t++)r+=e[t].value;return r}function be(s,e,t){var u=e.dir,l=e.next,c=l||u,f=t&&"parentNode"===c,p=r++;return e.first?function(e,t,n){while(e=e[u])if(1===e.nodeType||f)return s(e,t,n);return!1}:function(e,t,n){var r,i,o,a=[k,p];if(n){while(e=e[u])if((1===e.nodeType||f)&&s(e,t,n))return!0}else while(e=e[u])if(1===e.nodeType||f)if(i=(o=e[S]||(e[S]={}))[e.uniqueID]||(o[e.uniqueID]={}),l&&l===e.nodeName.toLowerCase())e=e[u]||e;else{if((r=i[c])&&r[0]===k&&r[1]===p)return a[2]=r[2];if((i[c]=a)[2]=s(e,t,n))return!0}return!1}}function we(i){return 1<i.length?function(e,t,n){var r=i.length;while(r--)if(!i[r](e,t,n))return!1;return!0}:i[0]}function Te(e,t,n,r,i){for(var o,a=[],s=0,u=e.length,l=null!=t;s<u;s++)(o=e[s])&&(n&&!n(o,r,i)||(a.push(o),l&&t.push(s)));return a}function Ce(d,h,g,y,v,e){return y&&!y[S]&&(y=Ce(y)),v&&!v[S]&&(v=Ce(v,e)),le(function(e,t,n,r){var i,o,a,s=[],u=[],l=t.length,c=e||function(e,t,n){for(var r=0,i=t.length;r<i;r++)se(e,t[r],n);return n}(h||"*",n.nodeType?[n]:n,[]),f=!d||!e&&h?c:Te(c,s,d,n,r),p=g?v||(e?d:l||y)?[]:t:f;if(g&&g(f,p,n,r),y){i=Te(p,u),y(i,[],n,r),o=i.length;while(o--)(a=i[o])&&(p[u[o]]=!(f[u[o]]=a))}if(e){if(v||d){if(v){i=[],o=p.length;while(o--)(a=p[o])&&i.push(f[o]=a);v(null,p=[],i,r)}o=p.length;while(o--)(a=p[o])&&-1<(i=v?P(e,a):s[o])&&(e[i]=!(t[i]=a))}}else p=Te(p===t?p.splice(l,p.length):p),v?v(null,t,p,r):H.apply(t,p)})}function Ee(e){for(var i,t,n,r=e.length,o=b.relative[e[0].type],a=o||b.relative[" "],s=o?1:0,u=be(function(e){return e===i},a,!0),l=be(function(e){return-1<P(i,e)},a,!0),c=[function(e,t,n){var r=!o&&(n||t!==w)||((i=t).nodeType?u(e,t,n):l(e,t,n));return i=null,r}];s<r;s++)if(t=b.relative[e[s].type])c=[be(we(c),t)];else{if((t=b.filter[e[s].type].apply(null,e[s].matches))[S]){for(n=++s;n<r;n++)if(b.relative[e[n].type])break;return Ce(1<s&&we(c),1<s&&xe(e.slice(0,s-1).concat({value:" "===e[s-2].type?"*":""})).replace(B,"$1"),t,s<n&&Ee(e.slice(s,n)),n<r&&Ee(e=e.slice(n)),n<r&&xe(e))}c.push(t)}return we(c)}return me.prototype=b.filters=b.pseudos,b.setFilters=new me,h=se.tokenize=function(e,t){var n,r,i,o,a,s,u,l=x[e+" "];if(l)return t?0:l.slice(0);a=e,s=[],u=b.preFilter;while(a){for(o in n&&!(r=_.exec(a))||(r&&(a=a.slice(r[0].length)||a),s.push(i=[])),n=!1,(r=z.exec(a))&&(n=r.shift(),i.push({value:n,type:r[0].replace(B," ")}),a=a.slice(n.length)),b.filter)!(r=G[o].exec(a))||u[o]&&!(r=u[o](r))||(n=r.shift(),i.push({value:n,type:o,matches:r}),a=a.slice(n.length));if(!n)break}return t?a.length:a?se.error(e):x(e,s).slice(0)},f=se.compile=function(e,t){var n,y,v,m,x,r,i=[],o=[],a=A[e+" "];if(!a){t||(t=h(e)),n=t.length;while(n--)(a=Ee(t[n]))[S]?i.push(a):o.push(a);(a=A(e,(y=o,m=0<(v=i).length,x=0<y.length,r=function(e,t,n,r,i){var o,a,s,u=0,l="0",c=e&&[],f=[],p=w,d=e||x&&b.find.TAG("*",i),h=k+=null==p?1:Math.random()||.1,g=d.length;for(i&&(w=t==C||t||i);l!==g&&null!=(o=d[l]);l++){if(x&&o){a=0,t||o.ownerDocument==C||(T(o),n=!E);while(s=y[a++])if(s(o,t||C,n)){r.push(o);break}i&&(k=h)}m&&((o=!s&&o)&&u--,e&&c.push(o))}if(u+=l,m&&l!==u){a=0;while(s=v[a++])s(c,f,t,n);if(e){if(0<u)while(l--)c[l]||f[l]||(f[l]=q.call(r));f=Te(f)}H.apply(r,f),i&&!e&&0<f.length&&1<u+v.length&&se.uniqueSort(r)}return i&&(k=h,w=p),c},m?le(r):r))).selector=e}return a},g=se.select=function(e,t,n,r){var i,o,a,s,u,l="function"==typeof e&&e,c=!r&&h(e=l.selector||e);if(n=n||[],1===c.length){if(2<(o=c[0]=c[0].slice(0)).length&&"ID"===(a=o[0]).type&&9===t.nodeType&&E&&b.relative[o[1].type]){if(!(t=(b.find.ID(a.matches[0].replace(te,ne),t)||[])[0]))return n;l&&(t=t.parentNode),e=e.slice(o.shift().value.length)}i=G.needsContext.test(e)?0:o.length;while(i--){if(a=o[i],b.relative[s=a.type])break;if((u=b.find[s])&&(r=u(a.matches[0].replace(te,ne),ee.test(o[0].type)&&ve(t.parentNode)||t))){if(o.splice(i,1),!(e=r.length&&xe(o)))return H.apply(n,r),n;break}}}return(l||f(e,c))(r,t,!E,n,!t||ee.test(e)&&ve(t.parentNode)||t),n},d.sortStable=S.split("").sort(j).join("")===S,d.detectDuplicates=!!l,T(),d.sortDetached=ce(function(e){return 1&e.compareDocumentPosition(C.createElement("fieldset"))}),ce(function(e){return e.innerHTML="<a href='#'></a>","#"===e.firstChild.getAttribute("href")})||fe("type|href|height|width",function(e,t,n){if(!n)return e.getAttribute(t,"type"===t.toLowerCase()?1:2)}),d.attributes&&ce(function(e){return e.innerHTML="<input/>",e.firstChild.setAttribute("value",""),""===e.firstChild.getAttribute("value")})||fe("value",function(e,t,n){if(!n&&"input"===e.nodeName.toLowerCase())return e.defaultValue}),ce(function(e){return null==e.getAttribute("disabled")})||fe(R,function(e,t,n){var r;if(!n)return!0===e[t]?t.toLowerCase():(r=e.getAttributeNode(t))&&r.specified?r.value:null}),se}(C);S.find=d,S.expr=d.selectors,S.expr[":"]=S.expr.pseudos,S.uniqueSort=S.unique=d.uniqueSort,S.text=d.getText,S.isXMLDoc=d.isXML,S.contains=d.contains,S.escapeSelector=d.escape;var h=function(e,t,n){var r=[],i=void 0!==n;while((e=e[t])&&9!==e.nodeType)if(1===e.nodeType){if(i&&S(e).is(n))break;r.push(e)}return r},T=function(e,t){for(var n=[];e;e=e.nextSibling)1===e.nodeType&&e!==t&&n.push(e);return n},k=S.expr.match.needsContext;function A(e,t){return e.nodeName&&e.nodeName.toLowerCase()===t.toLowerCase()}var N=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;function j(e,n,r){return m(n)?S.grep(e,function(e,t){return!!n.call(e,t,e)!==r}):n.nodeType?S.grep(e,function(e){return e===n!==r}):"string"!=typeof n?S.grep(e,function(e){return-1<i.call(n,e)!==r}):S.filter(n,e,r)}S.filter=function(e,t,n){var r=t[0];return n&&(e=":not("+e+")"),1===t.length&&1===r.nodeType?S.find.matchesSelector(r,e)?[r]:[]:S.find.matches(e,S.grep(t,function(e){return 1===e.nodeType}))},S.fn.extend({find:function(e){var t,n,r=this.length,i=this;if("string"!=typeof e)return this.pushStack(S(e).filter(function(){for(t=0;t<r;t++)if(S.contains(i[t],this))return!0}));for(n=this.pushStack([]),t=0;t<r;t++)S.find(e,i[t],n);return 1<r?S.uniqueSort(n):n},filter:function(e){return this.pushStack(j(this,e||[],!1))},not:function(e){return this.pushStack(j(this,e||[],!0))},is:function(e){return!!j(this,"string"==typeof e&&k.test(e)?S(e):e||[],!1).length}});var D,q=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;(S.fn.init=function(e,t,n){var r,i;if(!e)return this;if(n=n||D,"string"==typeof e){if(!(r="<"===e[0]&&">"===e[e.length-1]&&3<=e.length?[null,e,null]:q.exec(e))||!r[1]&&t)return!t||t.jquery?(t||n).find(e):this.constructor(t).find(e);if(r[1]){if(t=t instanceof S?t[0]:t,S.merge(this,S.parseHTML(r[1],t&&t.nodeType?t.ownerDocument||t:E,!0)),N.test(r[1])&&S.isPlainObject(t))for(r in t)m(this[r])?this[r](t[r]):this.attr(r,t[r]);return this}return(i=E.getElementById(r[2]))&&(this[0]=i,this.length=1),this}return e.nodeType?(this[0]=e,this.length=1,this):m(e)?void 0!==n.ready?n.ready(e):e(S):S.makeArray(e,this)}).prototype=S.fn,D=S(E);var L=/^(?:parents|prev(?:Until|All))/,H={children:!0,contents:!0,next:!0,prev:!0};function O(e,t){while((e=e[t])&&1!==e.nodeType);return e}S.fn.extend({has:function(e){var t=S(e,this),n=t.length;return this.filter(function(){for(var e=0;e<n;e++)if(S.contains(this,t[e]))return!0})},closest:function(e,t){var n,r=0,i=this.length,o=[],a="string"!=typeof e&&S(e);if(!k.test(e))for(;r<i;r++)for(n=this[r];n&&n!==t;n=n.parentNode)if(n.nodeType<11&&(a?-1<a.index(n):1===n.nodeType&&S.find.matchesSelector(n,e))){o.push(n);break}return this.pushStack(1<o.length?S.uniqueSort(o):o)},index:function(e){return e?"string"==typeof e?i.call(S(e),this[0]):i.call(this,e.jquery?e[0]:e):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(e,t){return this.pushStack(S.uniqueSort(S.merge(this.get(),S(e,t))))},addBack:function(e){return this.add(null==e?this.prevObject:this.prevObject.filter(e))}}),S.each({parent:function(e){var t=e.parentNode;return t&&11!==t.nodeType?t:null},parents:function(e){return h(e,"parentNode")},parentsUntil:function(e,t,n){return h(e,"parentNode",n)},next:function(e){return O(e,"nextSibling")},prev:function(e){return O(e,"previousSibling")},nextAll:function(e){return h(e,"nextSibling")},prevAll:function(e){return h(e,"previousSibling")},nextUntil:function(e,t,n){return h(e,"nextSibling",n)},prevUntil:function(e,t,n){return h(e,"previousSibling",n)},siblings:function(e){return T((e.parentNode||{}).firstChild,e)},children:function(e){return T(e.firstChild)},contents:function(e){return null!=e.contentDocument&&r(e.contentDocument)?e.contentDocument:(A(e,"template")&&(e=e.content||e),S.merge([],e.childNodes))}},function(r,i){S.fn[r]=function(e,t){var n=S.map(this,i,e);return"Until"!==r.slice(-5)&&(t=e),t&&"string"==typeof t&&(n=S.filter(t,n)),1<this.length&&(H[r]||S.uniqueSort(n),L.test(r)&&n.reverse()),this.pushStack(n)}});var P=/[^\x20\t\r\n\f]+/g;function R(e){return e}function M(e){throw e}function I(e,t,n,r){var i;try{e&&m(i=e.promise)?i.call(e).done(t).fail(n):e&&m(i=e.then)?i.call(e,t,n):t.apply(void 0,[e].slice(r))}catch(e){n.apply(void 0,[e])}}S.Callbacks=function(r){var e,n;r="string"==typeof r?(e=r,n={},S.each(e.match(P)||[],function(e,t){n[t]=!0}),n):S.extend({},r);var i,t,o,a,s=[],u=[],l=-1,c=function(){for(a=a||r.once,o=i=!0;u.length;l=-1){t=u.shift();while(++l<s.length)!1===s[l].apply(t[0],t[1])&&r.stopOnFalse&&(l=s.length,t=!1)}r.memory||(t=!1),i=!1,a&&(s=t?[]:"")},f={add:function(){return s&&(t&&!i&&(l=s.length-1,u.push(t)),function n(e){S.each(e,function(e,t){m(t)?r.unique&&f.has(t)||s.push(t):t&&t.length&&"string"!==w(t)&&n(t)})}(arguments),t&&!i&&c()),this},remove:function(){return S.each(arguments,function(e,t){var n;while(-1<(n=S.inArray(t,s,n)))s.splice(n,1),n<=l&&l--}),this},has:function(e){return e?-1<S.inArray(e,s):0<s.length},empty:function(){return s&&(s=[]),this},disable:function(){return a=u=[],s=t="",this},disabled:function(){return!s},lock:function(){return a=u=[],t||i||(s=t=""),this},locked:function(){return!!a},fireWith:function(e,t){return a||(t=[e,(t=t||[]).slice?t.slice():t],u.push(t),i||c()),this},fire:function(){return f.fireWith(this,arguments),this},fired:function(){return!!o}};return f},S.extend({Deferred:function(e){var o=[["notify","progress",S.Callbacks("memory"),S.Callbacks("memory"),2],["resolve","done",S.Callbacks("once memory"),S.Callbacks("once memory"),0,"resolved"],["reject","fail",S.Callbacks("once memory"),S.Callbacks("once memory"),1,"rejected"]],i="pending",a={state:function(){return i},always:function(){return s.done(arguments).fail(arguments),this},"catch":function(e){return a.then(null,e)},pipe:function(){var i=arguments;return S.Deferred(function(r){S.each(o,function(e,t){var n=m(i[t[4]])&&i[t[4]];s[t[1]](function(){var e=n&&n.apply(this,arguments);e&&m(e.promise)?e.promise().progress(r.notify).done(r.resolve).fail(r.reject):r[t[0]+"With"](this,n?[e]:arguments)})}),i=null}).promise()},then:function(t,n,r){var u=0;function l(i,o,a,s){return function(){var n=this,r=arguments,e=function(){var e,t;if(!(i<u)){if((e=a.apply(n,r))===o.promise())throw new TypeError("Thenable self-resolution");t=e&&("object"==typeof e||"function"==typeof e)&&e.then,m(t)?s?t.call(e,l(u,o,R,s),l(u,o,M,s)):(u++,t.call(e,l(u,o,R,s),l(u,o,M,s),l(u,o,R,o.notifyWith))):(a!==R&&(n=void 0,r=[e]),(s||o.resolveWith)(n,r))}},t=s?e:function(){try{e()}catch(e){S.Deferred.exceptionHook&&S.Deferred.exceptionHook(e,t.stackTrace),u<=i+1&&(a!==M&&(n=void 0,r=[e]),o.rejectWith(n,r))}};i?t():(S.Deferred.getStackHook&&(t.stackTrace=S.Deferred.getStackHook()),C.setTimeout(t))}}return S.Deferred(function(e){o[0][3].add(l(0,e,m(r)?r:R,e.notifyWith)),o[1][3].add(l(0,e,m(t)?t:R)),o[2][3].add(l(0,e,m(n)?n:M))}).promise()},promise:function(e){return null!=e?S.extend(e,a):a}},s={};return S.each(o,function(e,t){var n=t[2],r=t[5];a[t[1]]=n.add,r&&n.add(function(){i=r},o[3-e][2].disable,o[3-e][3].disable,o[0][2].lock,o[0][3].lock),n.add(t[3].fire),s[t[0]]=function(){return s[t[0]+"With"](this===s?void 0:this,arguments),this},s[t[0]+"With"]=n.fireWith}),a.promise(s),e&&e.call(s,s),s},when:function(e){var n=arguments.length,t=n,r=Array(t),i=s.call(arguments),o=S.Deferred(),a=function(t){return function(e){r[t]=this,i[t]=1<arguments.length?s.call(arguments):e,--n||o.resolveWith(r,i)}};if(n<=1&&(I(e,o.done(a(t)).resolve,o.reject,!n),"pending"===o.state()||m(i[t]&&i[t].then)))return o.then();while(t--)I(i[t],a(t),o.reject);return o.promise()}});var W=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;S.Deferred.exceptionHook=function(e,t){C.console&&C.console.warn&&e&&W.test(e.name)&&C.console.warn("jQuery.Deferred exception: "+e.message,e.stack,t)},S.readyException=function(e){C.setTimeout(function(){throw e})};var F=S.Deferred();function $(){E.removeEventListener("DOMContentLoaded",$),C.removeEventListener("load",$),S.ready()}S.fn.ready=function(e){return F.then(e)["catch"](function(e){S.readyException(e)}),this},S.extend({isReady:!1,readyWait:1,ready:function(e){(!0===e?--S.readyWait:S.isReady)||(S.isReady=!0)!==e&&0<--S.readyWait||F.resolveWith(E,[S])}}),S.ready.then=F.then,"complete"===E.readyState||"loading"!==E.readyState&&!E.documentElement.doScroll?C.setTimeout(S.ready):(E.addEventListener("DOMContentLoaded",$),C.addEventListener("load",$));var B=function(e,t,n,r,i,o,a){var s=0,u=e.length,l=null==n;if("object"===w(n))for(s in i=!0,n)B(e,t,s,n[s],!0,o,a);else if(void 0!==r&&(i=!0,m(r)||(a=!0),l&&(a?(t.call(e,r),t=null):(l=t,t=function(e,t,n){return l.call(S(e),n)})),t))for(;s<u;s++)t(e[s],n,a?r:r.call(e[s],s,t(e[s],n)));return i?e:l?t.call(e):u?t(e[0],n):o},_=/^-ms-/,z=/-([a-z])/g;function U(e,t){return t.toUpperCase()}function X(e){return e.replace(_,"ms-").replace(z,U)}var V=function(e){return 1===e.nodeType||9===e.nodeType||!+e.nodeType};function G(){this.expando=S.expando+G.uid++}G.uid=1,G.prototype={cache:function(e){var t=e[this.expando];return t||(t={},V(e)&&(e.nodeType?e[this.expando]=t:Object.defineProperty(e,this.expando,{value:t,configurable:!0}))),t},set:function(e,t,n){var r,i=this.cache(e);if("string"==typeof t)i[X(t)]=n;else for(r in t)i[X(r)]=t[r];return i},get:function(e,t){return void 0===t?this.cache(e):e[this.expando]&&e[this.expando][X(t)]},access:function(e,t,n){return void 0===t||t&&"string"==typeof t&&void 0===n?this.get(e,t):(this.set(e,t,n),void 0!==n?n:t)},remove:function(e,t){var n,r=e[this.expando];if(void 0!==r){if(void 0!==t){n=(t=Array.isArray(t)?t.map(X):(t=X(t))in r?[t]:t.match(P)||[]).length;while(n--)delete r[t[n]]}(void 0===t||S.isEmptyObject(r))&&(e.nodeType?e[this.expando]=void 0:delete e[this.expando])}},hasData:function(e){var t=e[this.expando];return void 0!==t&&!S.isEmptyObject(t)}};var Y=new G,Q=new G,J=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,K=/[A-Z]/g;function Z(e,t,n){var r,i;if(void 0===n&&1===e.nodeType)if(r="data-"+t.replace(K,"-$&").toLowerCase(),"string"==typeof(n=e.getAttribute(r))){try{n="true"===(i=n)||"false"!==i&&("null"===i?null:i===+i+""?+i:J.test(i)?JSON.parse(i):i)}catch(e){}Q.set(e,t,n)}else n=void 0;return n}S.extend({hasData:function(e){return Q.hasData(e)||Y.hasData(e)},data:function(e,t,n){return Q.access(e,t,n)},removeData:function(e,t){Q.remove(e,t)},_data:function(e,t,n){return Y.access(e,t,n)},_removeData:function(e,t){Y.remove(e,t)}}),S.fn.extend({data:function(n,e){var t,r,i,o=this[0],a=o&&o.attributes;if(void 0===n){if(this.length&&(i=Q.get(o),1===o.nodeType&&!Y.get(o,"hasDataAttrs"))){t=a.length;while(t--)a[t]&&0===(r=a[t].name).indexOf("data-")&&(r=X(r.slice(5)),Z(o,r,i[r]));Y.set(o,"hasDataAttrs",!0)}return i}return"object"==typeof n?this.each(function(){Q.set(this,n)}):B(this,function(e){var t;if(o&&void 0===e)return void 0!==(t=Q.get(o,n))?t:void 0!==(t=Z(o,n))?t:void 0;this.each(function(){Q.set(this,n,e)})},null,e,1<arguments.length,null,!0)},removeData:function(e){return this.each(function(){Q.remove(this,e)})}}),S.extend({queue:function(e,t,n){var r;if(e)return t=(t||"fx")+"queue",r=Y.get(e,t),n&&(!r||Array.isArray(n)?r=Y.access(e,t,S.makeArray(n)):r.push(n)),r||[]},dequeue:function(e,t){t=t||"fx";var n=S.queue(e,t),r=n.length,i=n.shift(),o=S._queueHooks(e,t);"inprogress"===i&&(i=n.shift(),r--),i&&("fx"===t&&n.unshift("inprogress"),delete o.stop,i.call(e,function(){S.dequeue(e,t)},o)),!r&&o&&o.empty.fire()},_queueHooks:function(e,t){var n=t+"queueHooks";return Y.get(e,n)||Y.access(e,n,{empty:S.Callbacks("once memory").add(function(){Y.remove(e,[t+"queue",n])})})}}),S.fn.extend({queue:function(t,n){var e=2;return"string"!=typeof t&&(n=t,t="fx",e--),arguments.length<e?S.queue(this[0],t):void 0===n?this:this.each(function(){var e=S.queue(this,t,n);S._queueHooks(this,t),"fx"===t&&"inprogress"!==e[0]&&S.dequeue(this,t)})},dequeue:function(e){return this.each(function(){S.dequeue(this,e)})},clearQueue:function(e){return this.queue(e||"fx",[])},promise:function(e,t){var n,r=1,i=S.Deferred(),o=this,a=this.length,s=function(){--r||i.resolveWith(o,[o])};"string"!=typeof e&&(t=e,e=void 0),e=e||"fx";while(a--)(n=Y.get(o[a],e+"queueHooks"))&&n.empty&&(r++,n.empty.add(s));return s(),i.promise(t)}});var ee=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,te=new RegExp("^(?:([+-])=|)("+ee+")([a-z%]*)$","i"),ne=["Top","Right","Bottom","Left"],re=E.documentElement,ie=function(e){return S.contains(e.ownerDocument,e)},oe={composed:!0};re.getRootNode&&(ie=function(e){return S.contains(e.ownerDocument,e)||e.getRootNode(oe)===e.ownerDocument});var ae=function(e,t){return"none"===(e=t||e).style.display||""===e.style.display&&ie(e)&&"none"===S.css(e,"display")};function se(e,t,n,r){var i,o,a=20,s=r?function(){return r.cur()}:function(){return S.css(e,t,"")},u=s(),l=n&&n[3]||(S.cssNumber[t]?"":"px"),c=e.nodeType&&(S.cssNumber[t]||"px"!==l&&+u)&&te.exec(S.css(e,t));if(c&&c[3]!==l){u/=2,l=l||c[3],c=+u||1;while(a--)S.style(e,t,c+l),(1-o)*(1-(o=s()/u||.5))<=0&&(a=0),c/=o;c*=2,S.style(e,t,c+l),n=n||[]}return n&&(c=+c||+u||0,i=n[1]?c+(n[1]+1)*n[2]:+n[2],r&&(r.unit=l,r.start=c,r.end=i)),i}var ue={};function le(e,t){for(var n,r,i,o,a,s,u,l=[],c=0,f=e.length;c<f;c++)(r=e[c]).style&&(n=r.style.display,t?("none"===n&&(l[c]=Y.get(r,"display")||null,l[c]||(r.style.display="")),""===r.style.display&&ae(r)&&(l[c]=(u=a=o=void 0,a=(i=r).ownerDocument,s=i.nodeName,(u=ue[s])||(o=a.body.appendChild(a.createElement(s)),u=S.css(o,"display"),o.parentNode.removeChild(o),"none"===u&&(u="block"),ue[s]=u)))):"none"!==n&&(l[c]="none",Y.set(r,"display",n)));for(c=0;c<f;c++)null!=l[c]&&(e[c].style.display=l[c]);return e}S.fn.extend({show:function(){return le(this,!0)},hide:function(){return le(this)},toggle:function(e){return"boolean"==typeof e?e?this.show():this.hide():this.each(function(){ae(this)?S(this).show():S(this).hide()})}});var ce,fe,pe=/^(?:checkbox|radio)$/i,de=/<([a-z][^\/\0>\x20\t\r\n\f]*)/i,he=/^$|^module$|\/(?:java|ecma)script/i;ce=E.createDocumentFragment().appendChild(E.createElement("div")),(fe=E.createElement("input")).setAttribute("type","radio"),fe.setAttribute("checked","checked"),fe.setAttribute("name","t"),ce.appendChild(fe),v.checkClone=ce.cloneNode(!0).cloneNode(!0).lastChild.checked,ce.innerHTML="<textarea>x</textarea>",v.noCloneChecked=!!ce.cloneNode(!0).lastChild.defaultValue,ce.innerHTML="<option></option>",v.option=!!ce.lastChild;var ge={thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};function ye(e,t){var n;return n="undefined"!=typeof e.getElementsByTagName?e.getElementsByTagName(t||"*"):"undefined"!=typeof e.querySelectorAll?e.querySelectorAll(t||"*"):[],void 0===t||t&&A(e,t)?S.merge([e],n):n}function ve(e,t){for(var n=0,r=e.length;n<r;n++)Y.set(e[n],"globalEval",!t||Y.get(t[n],"globalEval"))}ge.tbody=ge.tfoot=ge.colgroup=ge.caption=ge.thead,ge.th=ge.td,v.option||(ge.optgroup=ge.option=[1,"<select multiple='multiple'>","</select>"]);var me=/<|&#?\w+;/;function xe(e,t,n,r,i){for(var o,a,s,u,l,c,f=t.createDocumentFragment(),p=[],d=0,h=e.length;d<h;d++)if((o=e[d])||0===o)if("object"===w(o))S.merge(p,o.nodeType?[o]:o);else if(me.test(o)){a=a||f.appendChild(t.createElement("div")),s=(de.exec(o)||["",""])[1].toLowerCase(),u=ge[s]||ge._default,a.innerHTML=u[1]+S.htmlPrefilter(o)+u[2],c=u[0];while(c--)a=a.lastChild;S.merge(p,a.childNodes),(a=f.firstChild).textContent=""}else p.push(t.createTextNode(o));f.textContent="",d=0;while(o=p[d++])if(r&&-1<S.inArray(o,r))i&&i.push(o);else if(l=ie(o),a=ye(f.appendChild(o),"script"),l&&ve(a),n){c=0;while(o=a[c++])he.test(o.type||"")&&n.push(o)}return f}var be=/^([^.]*)(?:\.(.+)|)/;function we(){return!0}function Te(){return!1}function Ce(e,t){return e===function(){try{return E.activeElement}catch(e){}}()==("focus"===t)}function Ee(e,t,n,r,i,o){var a,s;if("object"==typeof t){for(s in"string"!=typeof n&&(r=r||n,n=void 0),t)Ee(e,s,n,r,t[s],o);return e}if(null==r&&null==i?(i=n,r=n=void 0):null==i&&("string"==typeof n?(i=r,r=void 0):(i=r,r=n,n=void 0)),!1===i)i=Te;else if(!i)return e;return 1===o&&(a=i,(i=function(e){return S().off(e),a.apply(this,arguments)}).guid=a.guid||(a.guid=S.guid++)),e.each(function(){S.event.add(this,t,i,r,n)})}function Se(e,i,o){o?(Y.set(e,i,!1),S.event.add(e,i,{namespace:!1,handler:function(e){var t,n,r=Y.get(this,i);if(1&e.isTrigger&&this[i]){if(r.length)(S.event.special[i]||{}).delegateType&&e.stopPropagation();else if(r=s.call(arguments),Y.set(this,i,r),t=o(this,i),this[i](),r!==(n=Y.get(this,i))||t?Y.set(this,i,!1):n={},r!==n)return e.stopImmediatePropagation(),e.preventDefault(),n&&n.value}else r.length&&(Y.set(this,i,{value:S.event.trigger(S.extend(r[0],S.Event.prototype),r.slice(1),this)}),e.stopImmediatePropagation())}})):void 0===Y.get(e,i)&&S.event.add(e,i,we)}S.event={global:{},add:function(t,e,n,r,i){var o,a,s,u,l,c,f,p,d,h,g,y=Y.get(t);if(V(t)){n.handler&&(n=(o=n).handler,i=o.selector),i&&S.find.matchesSelector(re,i),n.guid||(n.guid=S.guid++),(u=y.events)||(u=y.events=Object.create(null)),(a=y.handle)||(a=y.handle=function(e){return"undefined"!=typeof S&&S.event.triggered!==e.type?S.event.dispatch.apply(t,arguments):void 0}),l=(e=(e||"").match(P)||[""]).length;while(l--)d=g=(s=be.exec(e[l])||[])[1],h=(s[2]||"").split(".").sort(),d&&(f=S.event.special[d]||{},d=(i?f.delegateType:f.bindType)||d,f=S.event.special[d]||{},c=S.extend({type:d,origType:g,data:r,handler:n,guid:n.guid,selector:i,needsContext:i&&S.expr.match.needsContext.test(i),namespace:h.join(".")},o),(p=u[d])||((p=u[d]=[]).delegateCount=0,f.setup&&!1!==f.setup.call(t,r,h,a)||t.addEventListener&&t.addEventListener(d,a)),f.add&&(f.add.call(t,c),c.handler.guid||(c.handler.guid=n.guid)),i?p.splice(p.delegateCount++,0,c):p.push(c),S.event.global[d]=!0)}},remove:function(e,t,n,r,i){var o,a,s,u,l,c,f,p,d,h,g,y=Y.hasData(e)&&Y.get(e);if(y&&(u=y.events)){l=(t=(t||"").match(P)||[""]).length;while(l--)if(d=g=(s=be.exec(t[l])||[])[1],h=(s[2]||"").split(".").sort(),d){f=S.event.special[d]||{},p=u[d=(r?f.delegateType:f.bindType)||d]||[],s=s[2]&&new RegExp("(^|\\.)"+h.join("\\.(?:.*\\.|)")+"(\\.|$)"),a=o=p.length;while(o--)c=p[o],!i&&g!==c.origType||n&&n.guid!==c.guid||s&&!s.test(c.namespace)||r&&r!==c.selector&&("**"!==r||!c.selector)||(p.splice(o,1),c.selector&&p.delegateCount--,f.remove&&f.remove.call(e,c));a&&!p.length&&(f.teardown&&!1!==f.teardown.call(e,h,y.handle)||S.removeEvent(e,d,y.handle),delete u[d])}else for(d in u)S.event.remove(e,d+t[l],n,r,!0);S.isEmptyObject(u)&&Y.remove(e,"handle events")}},dispatch:function(e){var t,n,r,i,o,a,s=new Array(arguments.length),u=S.event.fix(e),l=(Y.get(this,"events")||Object.create(null))[u.type]||[],c=S.event.special[u.type]||{};for(s[0]=u,t=1;t<arguments.length;t++)s[t]=arguments[t];if(u.delegateTarget=this,!c.preDispatch||!1!==c.preDispatch.call(this,u)){a=S.event.handlers.call(this,u,l),t=0;while((i=a[t++])&&!u.isPropagationStopped()){u.currentTarget=i.elem,n=0;while((o=i.handlers[n++])&&!u.isImmediatePropagationStopped())u.rnamespace&&!1!==o.namespace&&!u.rnamespace.test(o.namespace)||(u.handleObj=o,u.data=o.data,void 0!==(r=((S.event.special[o.origType]||{}).handle||o.handler).apply(i.elem,s))&&!1===(u.result=r)&&(u.preventDefault(),u.stopPropagation()))}return c.postDispatch&&c.postDispatch.call(this,u),u.result}},handlers:function(e,t){var n,r,i,o,a,s=[],u=t.delegateCount,l=e.target;if(u&&l.nodeType&&!("click"===e.type&&1<=e.button))for(;l!==this;l=l.parentNode||this)if(1===l.nodeType&&("click"!==e.type||!0!==l.disabled)){for(o=[],a={},n=0;n<u;n++)void 0===a[i=(r=t[n]).selector+" "]&&(a[i]=r.needsContext?-1<S(i,this).index(l):S.find(i,this,null,[l]).length),a[i]&&o.push(r);o.length&&s.push({elem:l,handlers:o})}return l=this,u<t.length&&s.push({elem:l,handlers:t.slice(u)}),s},addProp:function(t,e){Object.defineProperty(S.Event.prototype,t,{enumerable:!0,configurable:!0,get:m(e)?function(){if(this.originalEvent)return e(this.originalEvent)}:function(){if(this.originalEvent)return this.originalEvent[t]},set:function(e){Object.defineProperty(this,t,{enumerable:!0,configurable:!0,writable:!0,value:e})}})},fix:function(e){return e[S.expando]?e:new S.Event(e)},special:{load:{noBubble:!0},click:{setup:function(e){var t=this||e;return pe.test(t.type)&&t.click&&A(t,"input")&&Se(t,"click",we),!1},trigger:function(e){var t=this||e;return pe.test(t.type)&&t.click&&A(t,"input")&&Se(t,"click"),!0},_default:function(e){var t=e.target;return pe.test(t.type)&&t.click&&A(t,"input")&&Y.get(t,"click")||A(t,"a")}},beforeunload:{postDispatch:function(e){void 0!==e.result&&e.originalEvent&&(e.originalEvent.returnValue=e.result)}}}},S.removeEvent=function(e,t,n){e.removeEventListener&&e.removeEventListener(t,n)},S.Event=function(e,t){if(!(this instanceof S.Event))return new S.Event(e,t);e&&e.type?(this.originalEvent=e,this.type=e.type,this.isDefaultPrevented=e.defaultPrevented||void 0===e.defaultPrevented&&!1===e.returnValue?we:Te,this.target=e.target&&3===e.target.nodeType?e.target.parentNode:e.target,this.currentTarget=e.currentTarget,this.relatedTarget=e.relatedTarget):this.type=e,t&&S.extend(this,t),this.timeStamp=e&&e.timeStamp||Date.now(),this[S.expando]=!0},S.Event.prototype={constructor:S.Event,isDefaultPrevented:Te,isPropagationStopped:Te,isImmediatePropagationStopped:Te,isSimulated:!1,preventDefault:function(){var e=this.originalEvent;this.isDefaultPrevented=we,e&&!this.isSimulated&&e.preventDefault()},stopPropagation:function(){var e=this.originalEvent;this.isPropagationStopped=we,e&&!this.isSimulated&&e.stopPropagation()},stopImmediatePropagation:function(){var e=this.originalEvent;this.isImmediatePropagationStopped=we,e&&!this.isSimulated&&e.stopImmediatePropagation(),this.stopPropagation()}},S.each({altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,code:!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:!0},S.event.addProp),S.each({focus:"focusin",blur:"focusout"},function(t,e){S.event.special[t]={setup:function(){return Se(this,t,Ce),!1},trigger:function(){return Se(this,t),!0},_default:function(e){return Y.get(e.target,t)},delegateType:e}}),S.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(e,i){S.event.special[e]={delegateType:i,bindType:i,handle:function(e){var t,n=e.relatedTarget,r=e.handleObj;return n&&(n===this||S.contains(this,n))||(e.type=r.origType,t=r.handler.apply(this,arguments),e.type=i),t}}}),S.fn.extend({on:function(e,t,n,r){return Ee(this,e,t,n,r)},one:function(e,t,n,r){return Ee(this,e,t,n,r,1)},off:function(e,t,n){var r,i;if(e&&e.preventDefault&&e.handleObj)return r=e.handleObj,S(e.delegateTarget).off(r.namespace?r.origType+"."+r.namespace:r.origType,r.selector,r.handler),this;if("object"==typeof e){for(i in e)this.off(i,t,e[i]);return this}return!1!==t&&"function"!=typeof t||(n=t,t=void 0),!1===n&&(n=Te),this.each(function(){S.event.remove(this,e,n,t)})}});var ke=/<script|<style|<link/i,Ae=/checked\s*(?:[^=]|=\s*.checked.)/i,Ne=/^\s*<!\[CDATA\[|\]\]>\s*$/g;function je(e,t){return A(e,"table")&&A(11!==t.nodeType?t:t.firstChild,"tr")&&S(e).children("tbody")[0]||e}function De(e){return e.type=(null!==e.getAttribute("type"))+"/"+e.type,e}function qe(e){return"true/"===(e.type||"").slice(0,5)?e.type=e.type.slice(5):e.removeAttribute("type"),e}function Le(e,t){var n,r,i,o,a,s;if(1===t.nodeType){if(Y.hasData(e)&&(s=Y.get(e).events))for(i in Y.remove(t,"handle events"),s)for(n=0,r=s[i].length;n<r;n++)S.event.add(t,i,s[i][n]);Q.hasData(e)&&(o=Q.access(e),a=S.extend({},o),Q.set(t,a))}}function He(n,r,i,o){r=g(r);var e,t,a,s,u,l,c=0,f=n.length,p=f-1,d=r[0],h=m(d);if(h||1<f&&"string"==typeof d&&!v.checkClone&&Ae.test(d))return n.each(function(e){var t=n.eq(e);h&&(r[0]=d.call(this,e,t.html())),He(t,r,i,o)});if(f&&(t=(e=xe(r,n[0].ownerDocument,!1,n,o)).firstChild,1===e.childNodes.length&&(e=t),t||o)){for(s=(a=S.map(ye(e,"script"),De)).length;c<f;c++)u=e,c!==p&&(u=S.clone(u,!0,!0),s&&S.merge(a,ye(u,"script"))),i.call(n[c],u,c);if(s)for(l=a[a.length-1].ownerDocument,S.map(a,qe),c=0;c<s;c++)u=a[c],he.test(u.type||"")&&!Y.access(u,"globalEval")&&S.contains(l,u)&&(u.src&&"module"!==(u.type||"").toLowerCase()?S._evalUrl&&!u.noModule&&S._evalUrl(u.src,{nonce:u.nonce||u.getAttribute("nonce")},l):b(u.textContent.replace(Ne,""),u,l))}return n}function Oe(e,t,n){for(var r,i=t?S.filter(t,e):e,o=0;null!=(r=i[o]);o++)n||1!==r.nodeType||S.cleanData(ye(r)),r.parentNode&&(n&&ie(r)&&ve(ye(r,"script")),r.parentNode.removeChild(r));return e}S.extend({htmlPrefilter:function(e){return e},clone:function(e,t,n){var r,i,o,a,s,u,l,c=e.cloneNode(!0),f=ie(e);if(!(v.noCloneChecked||1!==e.nodeType&&11!==e.nodeType||S.isXMLDoc(e)))for(a=ye(c),r=0,i=(o=ye(e)).length;r<i;r++)s=o[r],u=a[r],void 0,"input"===(l=u.nodeName.toLowerCase())&&pe.test(s.type)?u.checked=s.checked:"input"!==l&&"textarea"!==l||(u.defaultValue=s.defaultValue);if(t)if(n)for(o=o||ye(e),a=a||ye(c),r=0,i=o.length;r<i;r++)Le(o[r],a[r]);else Le(e,c);return 0<(a=ye(c,"script")).length&&ve(a,!f&&ye(e,"script")),c},cleanData:function(e){for(var t,n,r,i=S.event.special,o=0;void 0!==(n=e[o]);o++)if(V(n)){if(t=n[Y.expando]){if(t.events)for(r in t.events)i[r]?S.event.remove(n,r):S.removeEvent(n,r,t.handle);n[Y.expando]=void 0}n[Q.expando]&&(n[Q.expando]=void 0)}}}),S.fn.extend({detach:function(e){return Oe(this,e,!0)},remove:function(e){return Oe(this,e)},text:function(e){return B(this,function(e){return void 0===e?S.text(this):this.empty().each(function(){1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=e)})},null,e,arguments.length)},append:function(){return He(this,arguments,function(e){1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||je(this,e).appendChild(e)})},prepend:function(){return He(this,arguments,function(e){if(1===this.nodeType||11===this.nodeType||9===this.nodeType){var t=je(this,e);t.insertBefore(e,t.firstChild)}})},before:function(){return He(this,arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this)})},after:function(){return He(this,arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this.nextSibling)})},empty:function(){for(var e,t=0;null!=(e=this[t]);t++)1===e.nodeType&&(S.cleanData(ye(e,!1)),e.textContent="");return this},clone:function(e,t){return e=null!=e&&e,t=null==t?e:t,this.map(function(){return S.clone(this,e,t)})},html:function(e){return B(this,function(e){var t=this[0]||{},n=0,r=this.length;if(void 0===e&&1===t.nodeType)return t.innerHTML;if("string"==typeof e&&!ke.test(e)&&!ge[(de.exec(e)||["",""])[1].toLowerCase()]){e=S.htmlPrefilter(e);try{for(;n<r;n++)1===(t=this[n]||{}).nodeType&&(S.cleanData(ye(t,!1)),t.innerHTML=e);t=0}catch(e){}}t&&this.empty().append(e)},null,e,arguments.length)},replaceWith:function(){var n=[];return He(this,arguments,function(e){var t=this.parentNode;S.inArray(this,n)<0&&(S.cleanData(ye(this)),t&&t.replaceChild(e,this))},n)}}),S.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(e,a){S.fn[e]=function(e){for(var t,n=[],r=S(e),i=r.length-1,o=0;o<=i;o++)t=o===i?this:this.clone(!0),S(r[o])[a](t),u.apply(n,t.get());return this.pushStack(n)}});var Pe=new RegExp("^("+ee+")(?!px)[a-z%]+$","i"),Re=/^--/,Me=function(e){var t=e.ownerDocument.defaultView;return t&&t.opener||(t=C),t.getComputedStyle(e)},Ie=function(e,t,n){var r,i,o={};for(i in t)o[i]=e.style[i],e.style[i]=t[i];for(i in r=n.call(e),t)e.style[i]=o[i];return r},We=new RegExp(ne.join("|"),"i"),Fe="[\\x20\\t\\r\\n\\f]",$e=new RegExp("^"+Fe+"+|((?:^|[^\\\\])(?:\\\\.)*)"+Fe+"+$","g");function Be(e,t,n){var r,i,o,a,s=Re.test(t),u=e.style;return(n=n||Me(e))&&(a=n.getPropertyValue(t)||n[t],s&&a&&(a=a.replace($e,"$1")||void 0),""!==a||ie(e)||(a=S.style(e,t)),!v.pixelBoxStyles()&&Pe.test(a)&&We.test(t)&&(r=u.width,i=u.minWidth,o=u.maxWidth,u.minWidth=u.maxWidth=u.width=a,a=n.width,u.width=r,u.minWidth=i,u.maxWidth=o)),void 0!==a?a+"":a}function _e(e,t){return{get:function(){if(!e())return(this.get=t).apply(this,arguments);delete this.get}}}!function(){function e(){if(l){u.style.cssText="position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",l.style.cssText="position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",re.appendChild(u).appendChild(l);var e=C.getComputedStyle(l);n="1%"!==e.top,s=12===t(e.marginLeft),l.style.right="60%",o=36===t(e.right),r=36===t(e.width),l.style.position="absolute",i=12===t(l.offsetWidth/3),re.removeChild(u),l=null}}function t(e){return Math.round(parseFloat(e))}var n,r,i,o,a,s,u=E.createElement("div"),l=E.createElement("div");l.style&&(l.style.backgroundClip="content-box",l.cloneNode(!0).style.backgroundClip="",v.clearCloneStyle="content-box"===l.style.backgroundClip,S.extend(v,{boxSizingReliable:function(){return e(),r},pixelBoxStyles:function(){return e(),o},pixelPosition:function(){return e(),n},reliableMarginLeft:function(){return e(),s},scrollboxSize:function(){return e(),i},reliableTrDimensions:function(){var e,t,n,r;return null==a&&(e=E.createElement("table"),t=E.createElement("tr"),n=E.createElement("div"),e.style.cssText="position:absolute;left:-11111px;border-collapse:separate",t.style.cssText="border:1px solid",t.style.height="1px",n.style.height="9px",n.style.display="block",re.appendChild(e).appendChild(t).appendChild(n),r=C.getComputedStyle(t),a=parseInt(r.height,10)+parseInt(r.borderTopWidth,10)+parseInt(r.borderBottomWidth,10)===t.offsetHeight,re.removeChild(e)),a}}))}();var ze=["Webkit","Moz","ms"],Ue=E.createElement("div").style,Xe={};function Ve(e){var t=S.cssProps[e]||Xe[e];return t||(e in Ue?e:Xe[e]=function(e){var t=e[0].toUpperCase()+e.slice(1),n=ze.length;while(n--)if((e=ze[n]+t)in Ue)return e}(e)||e)}var Ge=/^(none|table(?!-c[ea]).+)/,Ye={position:"absolute",visibility:"hidden",display:"block"},Qe={letterSpacing:"0",fontWeight:"400"};function Je(e,t,n){var r=te.exec(t);return r?Math.max(0,r[2]-(n||0))+(r[3]||"px"):t}function Ke(e,t,n,r,i,o){var a="width"===t?1:0,s=0,u=0;if(n===(r?"border":"content"))return 0;for(;a<4;a+=2)"margin"===n&&(u+=S.css(e,n+ne[a],!0,i)),r?("content"===n&&(u-=S.css(e,"padding"+ne[a],!0,i)),"margin"!==n&&(u-=S.css(e,"border"+ne[a]+"Width",!0,i))):(u+=S.css(e,"padding"+ne[a],!0,i),"padding"!==n?u+=S.css(e,"border"+ne[a]+"Width",!0,i):s+=S.css(e,"border"+ne[a]+"Width",!0,i));return!r&&0<=o&&(u+=Math.max(0,Math.ceil(e["offset"+t[0].toUpperCase()+t.slice(1)]-o-u-s-.5))||0),u}function Ze(e,t,n){var r=Me(e),i=(!v.boxSizingReliable()||n)&&"border-box"===S.css(e,"boxSizing",!1,r),o=i,a=Be(e,t,r),s="offset"+t[0].toUpperCase()+t.slice(1);if(Pe.test(a)){if(!n)return a;a="auto"}return(!v.boxSizingReliable()&&i||!v.reliableTrDimensions()&&A(e,"tr")||"auto"===a||!parseFloat(a)&&"inline"===S.css(e,"display",!1,r))&&e.getClientRects().length&&(i="border-box"===S.css(e,"boxSizing",!1,r),(o=s in e)&&(a=e[s])),(a=parseFloat(a)||0)+Ke(e,t,n||(i?"border":"content"),o,r,a)+"px"}function et(e,t,n,r,i){return new et.prototype.init(e,t,n,r,i)}S.extend({cssHooks:{opacity:{get:function(e,t){if(t){var n=Be(e,"opacity");return""===n?"1":n}}}},cssNumber:{animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0},cssProps:{},style:function(e,t,n,r){if(e&&3!==e.nodeType&&8!==e.nodeType&&e.style){var i,o,a,s=X(t),u=Re.test(t),l=e.style;if(u||(t=Ve(s)),a=S.cssHooks[t]||S.cssHooks[s],void 0===n)return a&&"get"in a&&void 0!==(i=a.get(e,!1,r))?i:l[t];"string"===(o=typeof n)&&(i=te.exec(n))&&i[1]&&(n=se(e,t,i),o="number"),null!=n&&n==n&&("number"!==o||u||(n+=i&&i[3]||(S.cssNumber[s]?"":"px")),v.clearCloneStyle||""!==n||0!==t.indexOf("background")||(l[t]="inherit"),a&&"set"in a&&void 0===(n=a.set(e,n,r))||(u?l.setProperty(t,n):l[t]=n))}},css:function(e,t,n,r){var i,o,a,s=X(t);return Re.test(t)||(t=Ve(s)),(a=S.cssHooks[t]||S.cssHooks[s])&&"get"in a&&(i=a.get(e,!0,n)),void 0===i&&(i=Be(e,t,r)),"normal"===i&&t in Qe&&(i=Qe[t]),""===n||n?(o=parseFloat(i),!0===n||isFinite(o)?o||0:i):i}}),S.each(["height","width"],function(e,u){S.cssHooks[u]={get:function(e,t,n){if(t)return!Ge.test(S.css(e,"display"))||e.getClientRects().length&&e.getBoundingClientRect().width?Ze(e,u,n):Ie(e,Ye,function(){return Ze(e,u,n)})},set:function(e,t,n){var r,i=Me(e),o=!v.scrollboxSize()&&"absolute"===i.position,a=(o||n)&&"border-box"===S.css(e,"boxSizing",!1,i),s=n?Ke(e,u,n,a,i):0;return a&&o&&(s-=Math.ceil(e["offset"+u[0].toUpperCase()+u.slice(1)]-parseFloat(i[u])-Ke(e,u,"border",!1,i)-.5)),s&&(r=te.exec(t))&&"px"!==(r[3]||"px")&&(e.style[u]=t,t=S.css(e,u)),Je(0,t,s)}}}),S.cssHooks.marginLeft=_e(v.reliableMarginLeft,function(e,t){if(t)return(parseFloat(Be(e,"marginLeft"))||e.getBoundingClientRect().left-Ie(e,{marginLeft:0},function(){return e.getBoundingClientRect().left}))+"px"}),S.each({margin:"",padding:"",border:"Width"},function(i,o){S.cssHooks[i+o]={expand:function(e){for(var t=0,n={},r="string"==typeof e?e.split(" "):[e];t<4;t++)n[i+ne[t]+o]=r[t]||r[t-2]||r[0];return n}},"margin"!==i&&(S.cssHooks[i+o].set=Je)}),S.fn.extend({css:function(e,t){return B(this,function(e,t,n){var r,i,o={},a=0;if(Array.isArray(t)){for(r=Me(e),i=t.length;a<i;a++)o[t[a]]=S.css(e,t[a],!1,r);return o}return void 0!==n?S.style(e,t,n):S.css(e,t)},e,t,1<arguments.length)}}),((S.Tween=et).prototype={constructor:et,init:function(e,t,n,r,i,o){this.elem=e,this.prop=n,this.easing=i||S.easing._default,this.options=t,this.start=this.now=this.cur(),this.end=r,this.unit=o||(S.cssNumber[n]?"":"px")},cur:function(){var e=et.propHooks[this.prop];return e&&e.get?e.get(this):et.propHooks._default.get(this)},run:function(e){var t,n=et.propHooks[this.prop];return this.options.duration?this.pos=t=S.easing[this.easing](e,this.options.duration*e,0,1,this.options.duration):this.pos=t=e,this.now=(this.end-this.start)*t+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),n&&n.set?n.set(this):et.propHooks._default.set(this),this}}).init.prototype=et.prototype,(et.propHooks={_default:{get:function(e){var t;return 1!==e.elem.nodeType||null!=e.elem[e.prop]&&null==e.elem.style[e.prop]?e.elem[e.prop]:(t=S.css(e.elem,e.prop,""))&&"auto"!==t?t:0},set:function(e){S.fx.step[e.prop]?S.fx.step[e.prop](e):1!==e.elem.nodeType||!S.cssHooks[e.prop]&&null==e.elem.style[Ve(e.prop)]?e.elem[e.prop]=e.now:S.style(e.elem,e.prop,e.now+e.unit)}}}).scrollTop=et.propHooks.scrollLeft={set:function(e){e.elem.nodeType&&e.elem.parentNode&&(e.elem[e.prop]=e.now)}},S.easing={linear:function(e){return e},swing:function(e){return.5-Math.cos(e*Math.PI)/2},_default:"swing"},S.fx=et.prototype.init,S.fx.step={};var tt,nt,rt,it,ot=/^(?:toggle|show|hide)$/,at=/queueHooks$/;function st(){nt&&(!1===E.hidden&&C.requestAnimationFrame?C.requestAnimationFrame(st):C.setTimeout(st,S.fx.interval),S.fx.tick())}function ut(){return C.setTimeout(function(){tt=void 0}),tt=Date.now()}function lt(e,t){var n,r=0,i={height:e};for(t=t?1:0;r<4;r+=2-t)i["margin"+(n=ne[r])]=i["padding"+n]=e;return t&&(i.opacity=i.width=e),i}function ct(e,t,n){for(var r,i=(ft.tweeners[t]||[]).concat(ft.tweeners["*"]),o=0,a=i.length;o<a;o++)if(r=i[o].call(n,t,e))return r}function ft(o,e,t){var n,a,r=0,i=ft.prefilters.length,s=S.Deferred().always(function(){delete u.elem}),u=function(){if(a)return!1;for(var e=tt||ut(),t=Math.max(0,l.startTime+l.duration-e),n=1-(t/l.duration||0),r=0,i=l.tweens.length;r<i;r++)l.tweens[r].run(n);return s.notifyWith(o,[l,n,t]),n<1&&i?t:(i||s.notifyWith(o,[l,1,0]),s.resolveWith(o,[l]),!1)},l=s.promise({elem:o,props:S.extend({},e),opts:S.extend(!0,{specialEasing:{},easing:S.easing._default},t),originalProperties:e,originalOptions:t,startTime:tt||ut(),duration:t.duration,tweens:[],createTween:function(e,t){var n=S.Tween(o,l.opts,e,t,l.opts.specialEasing[e]||l.opts.easing);return l.tweens.push(n),n},stop:function(e){var t=0,n=e?l.tweens.length:0;if(a)return this;for(a=!0;t<n;t++)l.tweens[t].run(1);return e?(s.notifyWith(o,[l,1,0]),s.resolveWith(o,[l,e])):s.rejectWith(o,[l,e]),this}}),c=l.props;for(!function(e,t){var n,r,i,o,a;for(n in e)if(i=t[r=X(n)],o=e[n],Array.isArray(o)&&(i=o[1],o=e[n]=o[0]),n!==r&&(e[r]=o,delete e[n]),(a=S.cssHooks[r])&&"expand"in a)for(n in o=a.expand(o),delete e[r],o)n in e||(e[n]=o[n],t[n]=i);else t[r]=i}(c,l.opts.specialEasing);r<i;r++)if(n=ft.prefilters[r].call(l,o,c,l.opts))return m(n.stop)&&(S._queueHooks(l.elem,l.opts.queue).stop=n.stop.bind(n)),n;return S.map(c,ct,l),m(l.opts.start)&&l.opts.start.call(o,l),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always),S.fx.timer(S.extend(u,{elem:o,anim:l,queue:l.opts.queue})),l}S.Animation=S.extend(ft,{tweeners:{"*":[function(e,t){var n=this.createTween(e,t);return se(n.elem,e,te.exec(t),n),n}]},tweener:function(e,t){m(e)?(t=e,e=["*"]):e=e.match(P);for(var n,r=0,i=e.length;r<i;r++)n=e[r],ft.tweeners[n]=ft.tweeners[n]||[],ft.tweeners[n].unshift(t)},prefilters:[function(e,t,n){var r,i,o,a,s,u,l,c,f="width"in t||"height"in t,p=this,d={},h=e.style,g=e.nodeType&&ae(e),y=Y.get(e,"fxshow");for(r in n.queue||(null==(a=S._queueHooks(e,"fx")).unqueued&&(a.unqueued=0,s=a.empty.fire,a.empty.fire=function(){a.unqueued||s()}),a.unqueued++,p.always(function(){p.always(function(){a.unqueued--,S.queue(e,"fx").length||a.empty.fire()})})),t)if(i=t[r],ot.test(i)){if(delete t[r],o=o||"toggle"===i,i===(g?"hide":"show")){if("show"!==i||!y||void 0===y[r])continue;g=!0}d[r]=y&&y[r]||S.style(e,r)}if((u=!S.isEmptyObject(t))||!S.isEmptyObject(d))for(r in f&&1===e.nodeType&&(n.overflow=[h.overflow,h.overflowX,h.overflowY],null==(l=y&&y.display)&&(l=Y.get(e,"display")),"none"===(c=S.css(e,"display"))&&(l?c=l:(le([e],!0),l=e.style.display||l,c=S.css(e,"display"),le([e]))),("inline"===c||"inline-block"===c&&null!=l)&&"none"===S.css(e,"float")&&(u||(p.done(function(){h.display=l}),null==l&&(c=h.display,l="none"===c?"":c)),h.display="inline-block")),n.overflow&&(h.overflow="hidden",p.always(function(){h.overflow=n.overflow[0],h.overflowX=n.overflow[1],h.overflowY=n.overflow[2]})),u=!1,d)u||(y?"hidden"in y&&(g=y.hidden):y=Y.access(e,"fxshow",{display:l}),o&&(y.hidden=!g),g&&le([e],!0),p.done(function(){for(r in g||le([e]),Y.remove(e,"fxshow"),d)S.style(e,r,d[r])})),u=ct(g?y[r]:0,r,p),r in y||(y[r]=u.start,g&&(u.end=u.start,u.start=0))}],prefilter:function(e,t){t?ft.prefilters.unshift(e):ft.prefilters.push(e)}}),S.speed=function(e,t,n){var r=e&&"object"==typeof e?S.extend({},e):{complete:n||!n&&t||m(e)&&e,duration:e,easing:n&&t||t&&!m(t)&&t};return S.fx.off?r.duration=0:"number"!=typeof r.duration&&(r.duration in S.fx.speeds?r.duration=S.fx.speeds[r.duration]:r.duration=S.fx.speeds._default),null!=r.queue&&!0!==r.queue||(r.queue="fx"),r.old=r.complete,r.complete=function(){m(r.old)&&r.old.call(this),r.queue&&S.dequeue(this,r.queue)},r},S.fn.extend({fadeTo:function(e,t,n,r){return this.filter(ae).css("opacity",0).show().end().animate({opacity:t},e,n,r)},animate:function(t,e,n,r){var i=S.isEmptyObject(t),o=S.speed(e,n,r),a=function(){var e=ft(this,S.extend({},t),o);(i||Y.get(this,"finish"))&&e.stop(!0)};return a.finish=a,i||!1===o.queue?this.each(a):this.queue(o.queue,a)},stop:function(i,e,o){var a=function(e){var t=e.stop;delete e.stop,t(o)};return"string"!=typeof i&&(o=e,e=i,i=void 0),e&&this.queue(i||"fx",[]),this.each(function(){var e=!0,t=null!=i&&i+"queueHooks",n=S.timers,r=Y.get(this);if(t)r[t]&&r[t].stop&&a(r[t]);else for(t in r)r[t]&&r[t].stop&&at.test(t)&&a(r[t]);for(t=n.length;t--;)n[t].elem!==this||null!=i&&n[t].queue!==i||(n[t].anim.stop(o),e=!1,n.splice(t,1));!e&&o||S.dequeue(this,i)})},finish:function(a){return!1!==a&&(a=a||"fx"),this.each(function(){var e,t=Y.get(this),n=t[a+"queue"],r=t[a+"queueHooks"],i=S.timers,o=n?n.length:0;for(t.finish=!0,S.queue(this,a,[]),r&&r.stop&&r.stop.call(this,!0),e=i.length;e--;)i[e].elem===this&&i[e].queue===a&&(i[e].anim.stop(!0),i.splice(e,1));for(e=0;e<o;e++)n[e]&&n[e].finish&&n[e].finish.call(this);delete t.finish})}}),S.each(["toggle","show","hide"],function(e,r){var i=S.fn[r];S.fn[r]=function(e,t,n){return null==e||"boolean"==typeof e?i.apply(this,arguments):this.animate(lt(r,!0),e,t,n)}}),S.each({slideDown:lt("show"),slideUp:lt("hide"),slideToggle:lt("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(e,r){S.fn[e]=function(e,t,n){return this.animate(r,e,t,n)}}),S.timers=[],S.fx.tick=function(){var e,t=0,n=S.timers;for(tt=Date.now();t<n.length;t++)(e=n[t])()||n[t]!==e||n.splice(t--,1);n.length||S.fx.stop(),tt=void 0},S.fx.timer=function(e){S.timers.push(e),S.fx.start()},S.fx.interval=13,S.fx.start=function(){nt||(nt=!0,st())},S.fx.stop=function(){nt=null},S.fx.speeds={slow:600,fast:200,_default:400},S.fn.delay=function(r,e){return r=S.fx&&S.fx.speeds[r]||r,e=e||"fx",this.queue(e,function(e,t){var n=C.setTimeout(e,r);t.stop=function(){C.clearTimeout(n)}})},rt=E.createElement("input"),it=E.createElement("select").appendChild(E.createElement("option")),rt.type="checkbox",v.checkOn=""!==rt.value,v.optSelected=it.selected,(rt=E.createElement("input")).value="t",rt.type="radio",v.radioValue="t"===rt.value;var pt,dt=S.expr.attrHandle;S.fn.extend({attr:function(e,t){return B(this,S.attr,e,t,1<arguments.length)},removeAttr:function(e){return this.each(function(){S.removeAttr(this,e)})}}),S.extend({attr:function(e,t,n){var r,i,o=e.nodeType;if(3!==o&&8!==o&&2!==o)return"undefined"==typeof e.getAttribute?S.prop(e,t,n):(1===o&&S.isXMLDoc(e)||(i=S.attrHooks[t.toLowerCase()]||(S.expr.match.bool.test(t)?pt:void 0)),void 0!==n?null===n?void S.removeAttr(e,t):i&&"set"in i&&void 0!==(r=i.set(e,n,t))?r:(e.setAttribute(t,n+""),n):i&&"get"in i&&null!==(r=i.get(e,t))?r:null==(r=S.find.attr(e,t))?void 0:r)},attrHooks:{type:{set:function(e,t){if(!v.radioValue&&"radio"===t&&A(e,"input")){var n=e.value;return e.setAttribute("type",t),n&&(e.value=n),t}}}},removeAttr:function(e,t){var n,r=0,i=t&&t.match(P);if(i&&1===e.nodeType)while(n=i[r++])e.removeAttribute(n)}}),pt={set:function(e,t,n){return!1===t?S.removeAttr(e,n):e.setAttribute(n,n),n}},S.each(S.expr.match.bool.source.match(/\w+/g),function(e,t){var a=dt[t]||S.find.attr;dt[t]=function(e,t,n){var r,i,o=t.toLowerCase();return n||(i=dt[o],dt[o]=r,r=null!=a(e,t,n)?o:null,dt[o]=i),r}});var ht=/^(?:input|select|textarea|button)$/i,gt=/^(?:a|area)$/i;function yt(e){return(e.match(P)||[]).join(" ")}function vt(e){return e.getAttribute&&e.getAttribute("class")||""}function mt(e){return Array.isArray(e)?e:"string"==typeof e&&e.match(P)||[]}S.fn.extend({prop:function(e,t){return B(this,S.prop,e,t,1<arguments.length)},removeProp:function(e){return this.each(function(){delete this[S.propFix[e]||e]})}}),S.extend({prop:function(e,t,n){var r,i,o=e.nodeType;if(3!==o&&8!==o&&2!==o)return 1===o&&S.isXMLDoc(e)||(t=S.propFix[t]||t,i=S.propHooks[t]),void 0!==n?i&&"set"in i&&void 0!==(r=i.set(e,n,t))?r:e[t]=n:i&&"get"in i&&null!==(r=i.get(e,t))?r:e[t]},propHooks:{tabIndex:{get:function(e){var t=S.find.attr(e,"tabindex");return t?parseInt(t,10):ht.test(e.nodeName)||gt.test(e.nodeName)&&e.href?0:-1}}},propFix:{"for":"htmlFor","class":"className"}}),v.optSelected||(S.propHooks.selected={get:function(e){var t=e.parentNode;return t&&t.parentNode&&t.parentNode.selectedIndex,null},set:function(e){var t=e.parentNode;t&&(t.selectedIndex,t.parentNode&&t.parentNode.selectedIndex)}}),S.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){S.propFix[this.toLowerCase()]=this}),S.fn.extend({addClass:function(t){var e,n,r,i,o,a;return m(t)?this.each(function(e){S(this).addClass(t.call(this,e,vt(this)))}):(e=mt(t)).length?this.each(function(){if(r=vt(this),n=1===this.nodeType&&" "+yt(r)+" "){for(o=0;o<e.length;o++)i=e[o],n.indexOf(" "+i+" ")<0&&(n+=i+" ");a=yt(n),r!==a&&this.setAttribute("class",a)}}):this},removeClass:function(t){var e,n,r,i,o,a;return m(t)?this.each(function(e){S(this).removeClass(t.call(this,e,vt(this)))}):arguments.length?(e=mt(t)).length?this.each(function(){if(r=vt(this),n=1===this.nodeType&&" "+yt(r)+" "){for(o=0;o<e.length;o++){i=e[o];while(-1<n.indexOf(" "+i+" "))n=n.replace(" "+i+" "," ")}a=yt(n),r!==a&&this.setAttribute("class",a)}}):this:this.attr("class","")},toggleClass:function(t,n){var e,r,i,o,a=typeof t,s="string"===a||Array.isArray(t);return m(t)?this.each(function(e){S(this).toggleClass(t.call(this,e,vt(this),n),n)}):"boolean"==typeof n&&s?n?this.addClass(t):this.removeClass(t):(e=mt(t),this.each(function(){if(s)for(o=S(this),i=0;i<e.length;i++)r=e[i],o.hasClass(r)?o.removeClass(r):o.addClass(r);else void 0!==t&&"boolean"!==a||((r=vt(this))&&Y.set(this,"__className__",r),this.setAttribute&&this.setAttribute("class",r||!1===t?"":Y.get(this,"__className__")||""))}))},hasClass:function(e){var t,n,r=0;t=" "+e+" ";while(n=this[r++])if(1===n.nodeType&&-1<(" "+yt(vt(n))+" ").indexOf(t))return!0;return!1}});var xt=/\r/g;S.fn.extend({val:function(n){var r,e,i,t=this[0];return arguments.length?(i=m(n),this.each(function(e){var t;1===this.nodeType&&(null==(t=i?n.call(this,e,S(this).val()):n)?t="":"number"==typeof t?t+="":Array.isArray(t)&&(t=S.map(t,function(e){return null==e?"":e+""})),(r=S.valHooks[this.type]||S.valHooks[this.nodeName.toLowerCase()])&&"set"in r&&void 0!==r.set(this,t,"value")||(this.value=t))})):t?(r=S.valHooks[t.type]||S.valHooks[t.nodeName.toLowerCase()])&&"get"in r&&void 0!==(e=r.get(t,"value"))?e:"string"==typeof(e=t.value)?e.replace(xt,""):null==e?"":e:void 0}}),S.extend({valHooks:{option:{get:function(e){var t=S.find.attr(e,"value");return null!=t?t:yt(S.text(e))}},select:{get:function(e){var t,n,r,i=e.options,o=e.selectedIndex,a="select-one"===e.type,s=a?null:[],u=a?o+1:i.length;for(r=o<0?u:a?o:0;r<u;r++)if(((n=i[r]).selected||r===o)&&!n.disabled&&(!n.parentNode.disabled||!A(n.parentNode,"optgroup"))){if(t=S(n).val(),a)return t;s.push(t)}return s},set:function(e,t){var n,r,i=e.options,o=S.makeArray(t),a=i.length;while(a--)((r=i[a]).selected=-1<S.inArray(S.valHooks.option.get(r),o))&&(n=!0);return n||(e.selectedIndex=-1),o}}}}),S.each(["radio","checkbox"],function(){S.valHooks[this]={set:function(e,t){if(Array.isArray(t))return e.checked=-1<S.inArray(S(e).val(),t)}},v.checkOn||(S.valHooks[this].get=function(e){return null===e.getAttribute("value")?"on":e.value})}),v.focusin="onfocusin"in C;var bt=/^(?:focusinfocus|focusoutblur)$/,wt=function(e){e.stopPropagation()};S.extend(S.event,{trigger:function(e,t,n,r){var i,o,a,s,u,l,c,f,p=[n||E],d=y.call(e,"type")?e.type:e,h=y.call(e,"namespace")?e.namespace.split("."):[];if(o=f=a=n=n||E,3!==n.nodeType&&8!==n.nodeType&&!bt.test(d+S.event.triggered)&&(-1<d.indexOf(".")&&(d=(h=d.split(".")).shift(),h.sort()),u=d.indexOf(":")<0&&"on"+d,(e=e[S.expando]?e:new S.Event(d,"object"==typeof e&&e)).isTrigger=r?2:3,e.namespace=h.join("."),e.rnamespace=e.namespace?new RegExp("(^|\\.)"+h.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,e.result=void 0,e.target||(e.target=n),t=null==t?[e]:S.makeArray(t,[e]),c=S.event.special[d]||{},r||!c.trigger||!1!==c.trigger.apply(n,t))){if(!r&&!c.noBubble&&!x(n)){for(s=c.delegateType||d,bt.test(s+d)||(o=o.parentNode);o;o=o.parentNode)p.push(o),a=o;a===(n.ownerDocument||E)&&p.push(a.defaultView||a.parentWindow||C)}i=0;while((o=p[i++])&&!e.isPropagationStopped())f=o,e.type=1<i?s:c.bindType||d,(l=(Y.get(o,"events")||Object.create(null))[e.type]&&Y.get(o,"handle"))&&l.apply(o,t),(l=u&&o[u])&&l.apply&&V(o)&&(e.result=l.apply(o,t),!1===e.result&&e.preventDefault());return e.type=d,r||e.isDefaultPrevented()||c._default&&!1!==c._default.apply(p.pop(),t)||!V(n)||u&&m(n[d])&&!x(n)&&((a=n[u])&&(n[u]=null),S.event.triggered=d,e.isPropagationStopped()&&f.addEventListener(d,wt),n[d](),e.isPropagationStopped()&&f.removeEventListener(d,wt),S.event.triggered=void 0,a&&(n[u]=a)),e.result}},simulate:function(e,t,n){var r=S.extend(new S.Event,n,{type:e,isSimulated:!0});S.event.trigger(r,null,t)}}),S.fn.extend({trigger:function(e,t){return this.each(function(){S.event.trigger(e,t,this)})},triggerHandler:function(e,t){var n=this[0];if(n)return S.event.trigger(e,t,n,!0)}}),v.focusin||S.each({focus:"focusin",blur:"focusout"},function(n,r){var i=function(e){S.event.simulate(r,e.target,S.event.fix(e))};S.event.special[r]={setup:function(){var e=this.ownerDocument||this.document||this,t=Y.access(e,r);t||e.addEventListener(n,i,!0),Y.access(e,r,(t||0)+1)},teardown:function(){var e=this.ownerDocument||this.document||this,t=Y.access(e,r)-1;t?Y.access(e,r,t):(e.removeEventListener(n,i,!0),Y.remove(e,r))}}});var Tt=C.location,Ct={guid:Date.now()},Et=/\?/;S.parseXML=function(e){var t,n;if(!e||"string"!=typeof e)return null;try{t=(new C.DOMParser).parseFromString(e,"text/xml")}catch(e){}return n=t&&t.getElementsByTagName("parsererror")[0],t&&!n||S.error("Invalid XML: "+(n?S.map(n.childNodes,function(e){return e.textContent}).join("\n"):e)),t};var St=/\[\]$/,kt=/\r?\n/g,At=/^(?:submit|button|image|reset|file)$/i,Nt=/^(?:input|select|textarea|keygen)/i;function jt(n,e,r,i){var t;if(Array.isArray(e))S.each(e,function(e,t){r||St.test(n)?i(n,t):jt(n+"["+("object"==typeof t&&null!=t?e:"")+"]",t,r,i)});else if(r||"object"!==w(e))i(n,e);else for(t in e)jt(n+"["+t+"]",e[t],r,i)}S.param=function(e,t){var n,r=[],i=function(e,t){var n=m(t)?t():t;r[r.length]=encodeURIComponent(e)+"="+encodeURIComponent(null==n?"":n)};if(null==e)return"";if(Array.isArray(e)||e.jquery&&!S.isPlainObject(e))S.each(e,function(){i(this.name,this.value)});else for(n in e)jt(n,e[n],t,i);return r.join("&")},S.fn.extend({serialize:function(){return S.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var e=S.prop(this,"elements");return e?S.makeArray(e):this}).filter(function(){var e=this.type;return this.name&&!S(this).is(":disabled")&&Nt.test(this.nodeName)&&!At.test(e)&&(this.checked||!pe.test(e))}).map(function(e,t){var n=S(this).val();return null==n?null:Array.isArray(n)?S.map(n,function(e){return{name:t.name,value:e.replace(kt,"\r\n")}}):{name:t.name,value:n.replace(kt,"\r\n")}}).get()}});var Dt=/%20/g,qt=/#.*$/,Lt=/([?&])_=[^&]*/,Ht=/^(.*?):[ \t]*([^\r\n]*)$/gm,Ot=/^(?:GET|HEAD)$/,Pt=/^\/\//,Rt={},Mt={},It="*/".concat("*"),Wt=E.createElement("a");function Ft(o){return function(e,t){"string"!=typeof e&&(t=e,e="*");var n,r=0,i=e.toLowerCase().match(P)||[];if(m(t))while(n=i[r++])"+"===n[0]?(n=n.slice(1)||"*",(o[n]=o[n]||[]).unshift(t)):(o[n]=o[n]||[]).push(t)}}function $t(t,i,o,a){var s={},u=t===Mt;function l(e){var r;return s[e]=!0,S.each(t[e]||[],function(e,t){var n=t(i,o,a);return"string"!=typeof n||u||s[n]?u?!(r=n):void 0:(i.dataTypes.unshift(n),l(n),!1)}),r}return l(i.dataTypes[0])||!s["*"]&&l("*")}function Bt(e,t){var n,r,i=S.ajaxSettings.flatOptions||{};for(n in t)void 0!==t[n]&&((i[n]?e:r||(r={}))[n]=t[n]);return r&&S.extend(!0,e,r),e}Wt.href=Tt.href,S.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:Tt.href,type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Tt.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":It,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":JSON.parse,"text xml":S.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(e,t){return t?Bt(Bt(e,S.ajaxSettings),t):Bt(S.ajaxSettings,e)},ajaxPrefilter:Ft(Rt),ajaxTransport:Ft(Mt),ajax:function(e,t){"object"==typeof e&&(t=e,e=void 0),t=t||{};var c,f,p,n,d,r,h,g,i,o,y=S.ajaxSetup({},t),v=y.context||y,m=y.context&&(v.nodeType||v.jquery)?S(v):S.event,x=S.Deferred(),b=S.Callbacks("once memory"),w=y.statusCode||{},a={},s={},u="canceled",T={readyState:0,getResponseHeader:function(e){var t;if(h){if(!n){n={};while(t=Ht.exec(p))n[t[1].toLowerCase()+" "]=(n[t[1].toLowerCase()+" "]||[]).concat(t[2])}t=n[e.toLowerCase()+" "]}return null==t?null:t.join(", ")},getAllResponseHeaders:function(){return h?p:null},setRequestHeader:function(e,t){return null==h&&(e=s[e.toLowerCase()]=s[e.toLowerCase()]||e,a[e]=t),this},overrideMimeType:function(e){return null==h&&(y.mimeType=e),this},statusCode:function(e){var t;if(e)if(h)T.always(e[T.status]);else for(t in e)w[t]=[w[t],e[t]];return this},abort:function(e){var t=e||u;return c&&c.abort(t),l(0,t),this}};if(x.promise(T),y.url=((e||y.url||Tt.href)+"").replace(Pt,Tt.protocol+"//"),y.type=t.method||t.type||y.method||y.type,y.dataTypes=(y.dataType||"*").toLowerCase().match(P)||[""],null==y.crossDomain){r=E.createElement("a");try{r.href=y.url,r.href=r.href,y.crossDomain=Wt.protocol+"//"+Wt.host!=r.protocol+"//"+r.host}catch(e){y.crossDomain=!0}}if(y.data&&y.processData&&"string"!=typeof y.data&&(y.data=S.param(y.data,y.traditional)),$t(Rt,y,t,T),h)return T;for(i in(g=S.event&&y.global)&&0==S.active++&&S.event.trigger("ajaxStart"),y.type=y.type.toUpperCase(),y.hasContent=!Ot.test(y.type),f=y.url.replace(qt,""),y.hasContent?y.data&&y.processData&&0===(y.contentType||"").indexOf("application/x-www-form-urlencoded")&&(y.data=y.data.replace(Dt,"+")):(o=y.url.slice(f.length),y.data&&(y.processData||"string"==typeof y.data)&&(f+=(Et.test(f)?"&":"?")+y.data,delete y.data),!1===y.cache&&(f=f.replace(Lt,"$1"),o=(Et.test(f)?"&":"?")+"_="+Ct.guid+++o),y.url=f+o),y.ifModified&&(S.lastModified[f]&&T.setRequestHeader("If-Modified-Since",S.lastModified[f]),S.etag[f]&&T.setRequestHeader("If-None-Match",S.etag[f])),(y.data&&y.hasContent&&!1!==y.contentType||t.contentType)&&T.setRequestHeader("Content-Type",y.contentType),T.setRequestHeader("Accept",y.dataTypes[0]&&y.accepts[y.dataTypes[0]]?y.accepts[y.dataTypes[0]]+("*"!==y.dataTypes[0]?", "+It+"; q=0.01":""):y.accepts["*"]),y.headers)T.setRequestHeader(i,y.headers[i]);if(y.beforeSend&&(!1===y.beforeSend.call(v,T,y)||h))return T.abort();if(u="abort",b.add(y.complete),T.done(y.success),T.fail(y.error),c=$t(Mt,y,t,T)){if(T.readyState=1,g&&m.trigger("ajaxSend",[T,y]),h)return T;y.async&&0<y.timeout&&(d=C.setTimeout(function(){T.abort("timeout")},y.timeout));try{h=!1,c.send(a,l)}catch(e){if(h)throw e;l(-1,e)}}else l(-1,"No Transport");function l(e,t,n,r){var i,o,a,s,u,l=t;h||(h=!0,d&&C.clearTimeout(d),c=void 0,p=r||"",T.readyState=0<e?4:0,i=200<=e&&e<300||304===e,n&&(s=function(e,t,n){var r,i,o,a,s=e.contents,u=e.dataTypes;while("*"===u[0])u.shift(),void 0===r&&(r=e.mimeType||t.getResponseHeader("Content-Type"));if(r)for(i in s)if(s[i]&&s[i].test(r)){u.unshift(i);break}if(u[0]in n)o=u[0];else{for(i in n){if(!u[0]||e.converters[i+" "+u[0]]){o=i;break}a||(a=i)}o=o||a}if(o)return o!==u[0]&&u.unshift(o),n[o]}(y,T,n)),!i&&-1<S.inArray("script",y.dataTypes)&&S.inArray("json",y.dataTypes)<0&&(y.converters["text script"]=function(){}),s=function(e,t,n,r){var i,o,a,s,u,l={},c=e.dataTypes.slice();if(c[1])for(a in e.converters)l[a.toLowerCase()]=e.converters[a];o=c.shift();while(o)if(e.responseFields[o]&&(n[e.responseFields[o]]=t),!u&&r&&e.dataFilter&&(t=e.dataFilter(t,e.dataType)),u=o,o=c.shift())if("*"===o)o=u;else if("*"!==u&&u!==o){if(!(a=l[u+" "+o]||l["* "+o]))for(i in l)if((s=i.split(" "))[1]===o&&(a=l[u+" "+s[0]]||l["* "+s[0]])){!0===a?a=l[i]:!0!==l[i]&&(o=s[0],c.unshift(s[1]));break}if(!0!==a)if(a&&e["throws"])t=a(t);else try{t=a(t)}catch(e){return{state:"parsererror",error:a?e:"No conversion from "+u+" to "+o}}}return{state:"success",data:t}}(y,s,T,i),i?(y.ifModified&&((u=T.getResponseHeader("Last-Modified"))&&(S.lastModified[f]=u),(u=T.getResponseHeader("etag"))&&(S.etag[f]=u)),204===e||"HEAD"===y.type?l="nocontent":304===e?l="notmodified":(l=s.state,o=s.data,i=!(a=s.error))):(a=l,!e&&l||(l="error",e<0&&(e=0))),T.status=e,T.statusText=(t||l)+"",i?x.resolveWith(v,[o,l,T]):x.rejectWith(v,[T,l,a]),T.statusCode(w),w=void 0,g&&m.trigger(i?"ajaxSuccess":"ajaxError",[T,y,i?o:a]),b.fireWith(v,[T,l]),g&&(m.trigger("ajaxComplete",[T,y]),--S.active||S.event.trigger("ajaxStop")))}return T},getJSON:function(e,t,n){return S.get(e,t,n,"json")},getScript:function(e,t){return S.get(e,void 0,t,"script")}}),S.each(["get","post"],function(e,i){S[i]=function(e,t,n,r){return m(t)&&(r=r||n,n=t,t=void 0),S.ajax(S.extend({url:e,type:i,dataType:r,data:t,success:n},S.isPlainObject(e)&&e))}}),S.ajaxPrefilter(function(e){var t;for(t in e.headers)"content-type"===t.toLowerCase()&&(e.contentType=e.headers[t]||"")}),S._evalUrl=function(e,t,n){return S.ajax({url:e,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,converters:{"text script":function(){}},dataFilter:function(e){S.globalEval(e,t,n)}})},S.fn.extend({wrapAll:function(e){var t;return this[0]&&(m(e)&&(e=e.call(this[0])),t=S(e,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&t.insertBefore(this[0]),t.map(function(){var e=this;while(e.firstElementChild)e=e.firstElementChild;return e}).append(this)),this},wrapInner:function(n){return m(n)?this.each(function(e){S(this).wrapInner(n.call(this,e))}):this.each(function(){var e=S(this),t=e.contents();t.length?t.wrapAll(n):e.append(n)})},wrap:function(t){var n=m(t);return this.each(function(e){S(this).wrapAll(n?t.call(this,e):t)})},unwrap:function(e){return this.parent(e).not("body").each(function(){S(this).replaceWith(this.childNodes)}),this}}),S.expr.pseudos.hidden=function(e){return!S.expr.pseudos.visible(e)},S.expr.pseudos.visible=function(e){return!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length)},S.ajaxSettings.xhr=function(){try{return new C.XMLHttpRequest}catch(e){}};var _t={0:200,1223:204},zt=S.ajaxSettings.xhr();v.cors=!!zt&&"withCredentials"in zt,v.ajax=zt=!!zt,S.ajaxTransport(function(i){var o,a;if(v.cors||zt&&!i.crossDomain)return{send:function(e,t){var n,r=i.xhr();if(r.open(i.type,i.url,i.async,i.username,i.password),i.xhrFields)for(n in i.xhrFields)r[n]=i.xhrFields[n];for(n in i.mimeType&&r.overrideMimeType&&r.overrideMimeType(i.mimeType),i.crossDomain||e["X-Requested-With"]||(e["X-Requested-With"]="XMLHttpRequest"),e)r.setRequestHeader(n,e[n]);o=function(e){return function(){o&&(o=a=r.onload=r.onerror=r.onabort=r.ontimeout=r.onreadystatechange=null,"abort"===e?r.abort():"error"===e?"number"!=typeof r.status?t(0,"error"):t(r.status,r.statusText):t(_t[r.status]||r.status,r.statusText,"text"!==(r.responseType||"text")||"string"!=typeof r.responseText?{binary:r.response}:{text:r.responseText},r.getAllResponseHeaders()))}},r.onload=o(),a=r.onerror=r.ontimeout=o("error"),void 0!==r.onabort?r.onabort=a:r.onreadystatechange=function(){4===r.readyState&&C.setTimeout(function(){o&&a()})},o=o("abort");try{r.send(i.hasContent&&i.data||null)}catch(e){if(o)throw e}},abort:function(){o&&o()}}}),S.ajaxPrefilter(function(e){e.crossDomain&&(e.contents.script=!1)}),S.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(e){return S.globalEval(e),e}}}),S.ajaxPrefilter("script",function(e){void 0===e.cache&&(e.cache=!1),e.crossDomain&&(e.type="GET")}),S.ajaxTransport("script",function(n){var r,i;if(n.crossDomain||n.scriptAttrs)return{send:function(e,t){r=S("<script>").attr(n.scriptAttrs||{}).prop({charset:n.scriptCharset,src:n.url}).on("load error",i=function(e){r.remove(),i=null,e&&t("error"===e.type?404:200,e.type)}),E.head.appendChild(r[0])},abort:function(){i&&i()}}});var Ut,Xt=[],Vt=/(=)\?(?=&|$)|\?\?/;S.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var e=Xt.pop()||S.expando+"_"+Ct.guid++;return this[e]=!0,e}}),S.ajaxPrefilter("json jsonp",function(e,t,n){var r,i,o,a=!1!==e.jsonp&&(Vt.test(e.url)?"url":"string"==typeof e.data&&0===(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Vt.test(e.data)&&"data");if(a||"jsonp"===e.dataTypes[0])return r=e.jsonpCallback=m(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,a?e[a]=e[a].replace(Vt,"$1"+r):!1!==e.jsonp&&(e.url+=(Et.test(e.url)?"&":"?")+e.jsonp+"="+r),e.converters["script json"]=function(){return o||S.error(r+" was not called"),o[0]},e.dataTypes[0]="json",i=C[r],C[r]=function(){o=arguments},n.always(function(){void 0===i?S(C).removeProp(r):C[r]=i,e[r]&&(e.jsonpCallback=t.jsonpCallback,Xt.push(r)),o&&m(i)&&i(o[0]),o=i=void 0}),"script"}),v.createHTMLDocument=((Ut=E.implementation.createHTMLDocument("").body).innerHTML="<form></form><form></form>",2===Ut.childNodes.length),S.parseHTML=function(e,t,n){return"string"!=typeof e?[]:("boolean"==typeof t&&(n=t,t=!1),t||(v.createHTMLDocument?((r=(t=E.implementation.createHTMLDocument("")).createElement("base")).href=E.location.href,t.head.appendChild(r)):t=E),o=!n&&[],(i=N.exec(e))?[t.createElement(i[1])]:(i=xe([e],t,o),o&&o.length&&S(o).remove(),S.merge([],i.childNodes)));var r,i,o},S.fn.load=function(e,t,n){var r,i,o,a=this,s=e.indexOf(" ");return-1<s&&(r=yt(e.slice(s)),e=e.slice(0,s)),m(t)?(n=t,t=void 0):t&&"object"==typeof t&&(i="POST"),0<a.length&&S.ajax({url:e,type:i||"GET",dataType:"html",data:t}).done(function(e){o=arguments,a.html(r?S("<div>").append(S.parseHTML(e)).find(r):e)}).always(n&&function(e,t){a.each(function(){n.apply(this,o||[e.responseText,t,e])})}),this},S.expr.pseudos.animated=function(t){return S.grep(S.timers,function(e){return t===e.elem}).length},S.offset={setOffset:function(e,t,n){var r,i,o,a,s,u,l=S.css(e,"position"),c=S(e),f={};"static"===l&&(e.style.position="relative"),s=c.offset(),o=S.css(e,"top"),u=S.css(e,"left"),("absolute"===l||"fixed"===l)&&-1<(o+u).indexOf("auto")?(a=(r=c.position()).top,i=r.left):(a=parseFloat(o)||0,i=parseFloat(u)||0),m(t)&&(t=t.call(e,n,S.extend({},s))),null!=t.top&&(f.top=t.top-s.top+a),null!=t.left&&(f.left=t.left-s.left+i),"using"in t?t.using.call(e,f):c.css(f)}},S.fn.extend({offset:function(t){if(arguments.length)return void 0===t?this:this.each(function(e){S.offset.setOffset(this,t,e)});var e,n,r=this[0];return r?r.getClientRects().length?(e=r.getBoundingClientRect(),n=r.ownerDocument.defaultView,{top:e.top+n.pageYOffset,left:e.left+n.pageXOffset}):{top:0,left:0}:void 0},position:function(){if(this[0]){var e,t,n,r=this[0],i={top:0,left:0};if("fixed"===S.css(r,"position"))t=r.getBoundingClientRect();else{t=this.offset(),n=r.ownerDocument,e=r.offsetParent||n.documentElement;while(e&&(e===n.body||e===n.documentElement)&&"static"===S.css(e,"position"))e=e.parentNode;e&&e!==r&&1===e.nodeType&&((i=S(e).offset()).top+=S.css(e,"borderTopWidth",!0),i.left+=S.css(e,"borderLeftWidth",!0))}return{top:t.top-i.top-S.css(r,"marginTop",!0),left:t.left-i.left-S.css(r,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){var e=this.offsetParent;while(e&&"static"===S.css(e,"position"))e=e.offsetParent;return e||re})}}),S.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(t,i){var o="pageYOffset"===i;S.fn[t]=function(e){return B(this,function(e,t,n){var r;if(x(e)?r=e:9===e.nodeType&&(r=e.defaultView),void 0===n)return r?r[i]:e[t];r?r.scrollTo(o?r.pageXOffset:n,o?n:r.pageYOffset):e[t]=n},t,e,arguments.length)}}),S.each(["top","left"],function(e,n){S.cssHooks[n]=_e(v.pixelPosition,function(e,t){if(t)return t=Be(e,n),Pe.test(t)?S(e).position()[n]+"px":t})}),S.each({Height:"height",Width:"width"},function(a,s){S.each({padding:"inner"+a,content:s,"":"outer"+a},function(r,o){S.fn[o]=function(e,t){var n=arguments.length&&(r||"boolean"!=typeof e),i=r||(!0===e||!0===t?"margin":"border");return B(this,function(e,t,n){var r;return x(e)?0===o.indexOf("outer")?e["inner"+a]:e.document.documentElement["client"+a]:9===e.nodeType?(r=e.documentElement,Math.max(e.body["scroll"+a],r["scroll"+a],e.body["offset"+a],r["offset"+a],r["client"+a])):void 0===n?S.css(e,t,i):S.style(e,t,n,i)},s,n?e:void 0,n)}})}),S.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(e,t){S.fn[t]=function(e){return this.on(t,e)}}),S.fn.extend({bind:function(e,t,n){return this.on(e,null,t,n)},unbind:function(e,t){return this.off(e,null,t)},delegate:function(e,t,n,r){return this.on(t,e,n,r)},undelegate:function(e,t,n){return 1===arguments.length?this.off(e,"**"):this.off(t,e||"**",n)},hover:function(e,t){return this.mouseenter(e).mouseleave(t||e)}}),S.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(e,n){S.fn[n]=function(e,t){return 0<arguments.length?this.on(n,null,e,t):this.trigger(n)}});var Gt=/^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;S.proxy=function(e,t){var n,r,i;if("string"==typeof t&&(n=e[t],t=e,e=n),m(e))return r=s.call(arguments,2),(i=function(){return e.apply(t||this,r.concat(s.call(arguments)))}).guid=e.guid=e.guid||S.guid++,i},S.holdReady=function(e){e?S.readyWait++:S.ready(!0)},S.isArray=Array.isArray,S.parseJSON=JSON.parse,S.nodeName=A,S.isFunction=m,S.isWindow=x,S.camelCase=X,S.type=w,S.now=Date.now,S.isNumeric=function(e){var t=S.type(e);return("number"===t||"string"===t)&&!isNaN(e-parseFloat(e))},S.trim=function(e){return null==e?"":(e+"").replace(Gt,"$1")},"function"==typeof define&&define.amd&&define("jquery",[],function(){return S});var Yt=C.jQuery,Qt=C.$;return S.noConflict=function(e){return C.$===S&&(C.$=Qt),e&&C.jQuery===S&&(C.jQuery=Yt),S},"undefined"==typeof e&&(C.jQuery=C.$=S),S});

/* ==== 本地化内嵌依赖（结束） ==== */

'use strict';

// jQuery 兜底（@require 失败时避免整页脚本崩溃）
if (typeof jQuery === 'undefined' && typeof $ === 'undefined') {
	console.warn('[HTML5视频播放工具] jQuery 未加载，部分功能降级');
	const noop = function(){ return noop; };
	noop.one = noop.keydown = noop.unbind = noop.ready = noop;
	window.jQuery = window.$ = function(){ return noop; };
}
if (typeof $ === 'undefined' && typeof jQuery !== 'undefined') window.$ = jQuery;

// ========== 面板语言：中 / EN / FR ==========
// 默认中文；选择存 GM 的 h5v-lang（没有 GM 时退回 localStorage），只影响面板与脚本自带提示，不碰网页内容
const LANG_KEY = 'h5v-lang';
const LANG_IDX = ['zh', 'en', 'fr'];
const LANG_LABEL = { zh: '中', en: 'EN', fr: 'FR' };
const normLang = v => {
	const s = String(v == null ? '' : v).toLowerCase();
	if (/^zh/.test(s)) return 'zh';
	if (/^fr/.test(s)) return 'fr';
	if (/^en/.test(s)) return 'en';
	return '';
};
const readLang = () => {
	let v = '';
	try { v = String(GM_getValue(LANG_KEY, '') || ''); } catch (e) {}
	if (!v) { try { v = String(localStorage.getItem(LANG_KEY) || ''); } catch (e) {} }
	return normLang(v) || 'zh';
};
const saveLang = l => {
	try { GM_setValue(LANG_KEY, l); } catch (e) {}
	try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
};
let LK = readLang();
// 感谢 Dario Costa 提供的英语翻译
const i18n = {
	'zh': {
		'console': '%c脚本[%s] 反馈：%s\n%s',
		'cacheStoringError': '直接媒体类型（如MP4格式）缓存无效果！',
		'cacheStoringConfirm': '缓冲模式二选一，确认则全部缓冲，取消则按默认缓冲区大小进行缓冲。视频缓存的有效性检测，再看已观看视频片段不产生网络流量则可缓存。缓冲时再按M键则取消缓冲！',
		'cantOpenPIP': '无法进入画中画模式!错误:\n',
		'cantExitPIP': '无法退出画中画模式!错误：\n',
		'rememberRateMenuOption': '记忆播放速度',
		'speedRate': '播放速度 ',
		'ready': '准备就绪！ 待命中.',
		'mainPageOnly': '只处理主页面',
		'download': '下载: ',
		'videoLag': '视频卡顿',
		'fullScreen': '全屏',
		'helpMenuOption': '脚本功能快捷键表',
		'helpTitle': '快捷键一览',
		'helpClose': '按 H 或 Esc 关闭',
		'helpBadge': 'H / Esc',
		'helpPanelOption': '快捷键说明',
		'helpSecond': '秒',
		'toStart': '回到开头',
		'toEnd': '跳到结尾',
		'fullPage': '网页全屏',
		'fullPageShort': '整页',
		'muted': '已静音',
		'unmuted': '已恢复声音',
		'speedReset': '速度已重置为 1.0',
	},
	'en': {
		'console': '%cScript[%s] Feedback：%s\n%s',
		'cacheStoringError': 'Trying to cache direct media types (such as MP4 format) has no effect!',
		'cacheStoringConfirm': 'Do you want all segments of the video to be cached? The detection method used is as follows: when the page is refreshed, the watched video clips will be cached so that no additional network traffic is generated. If you want all segments of the videos to be cached, select OK; or select Cancel to buffer a portion of the video based on the default buffer size (which is the default browser behavior). When buffering, press M key again to cancel buffering.',
		'cantOpenPIP': 'Unable to access picture-in-picture mode! Error：\n',
		'cantExitPIP': 'Unable to exit picture-in-picture mode! Error：\n',
		'rememberRateMenuOption': 'Remember video playback speed',
		'speedRate': 'Speed rate ',
		'ready': ' ready！ Waiting for you commands.',
		'mainPageOnly': 'Process the main page only',
		'download': 'Download: ',
		'videoLag': 'Video lag',
		'fullScreen': 'Full screen',
		'helpMenuOption': 'Hotkeys list:',
		'helpTitle': 'Keyboard shortcuts',
		'helpClose': 'Press H or Esc to close',
		'helpBadge': 'H / Esc',
		'helpPanelOption': 'Shortcut panel',
		'helpSecond': ' s',
		'toStart': 'Back to start',
		'toEnd': 'Jump to end',
		'fullPage': 'Web fullscreen',
		'fullPageShort': 'Full page',
		'muted': 'Muted',
		'unmuted': 'Sound on',
		'speedReset': 'Speed reset to 1.0',
	},
	'fr': {
		'console': '%cScript[%s] Retour : %s\n%s',
		'cacheStoringError': "La mise en cache des médias directs (comme le MP4) n'a aucun effet !",
		'cacheStoringConfirm': 'Voulez-vous mettre en cache tous les segments de la vidéo ? La détection se fait ainsi : après actualisation de la page, les extraits déjà regardés sont en cache et ne génèrent plus de trafic réseau. Si vous voulez tout mettre en cache, choisissez OK ; choisissez Annuler pour ne tamponner qu\'une partie de la vidéo selon la taille de tampon par défaut (comportement normal du navigateur). Pendant la mise en cache, appuyez de nouveau sur M pour l\'annuler.',
		'cantOpenPIP': 'Impossible d\'entrer en mode picture-in-picture ! Erreur :\n',
		'cantExitPIP': 'Impossible de quitter le mode picture-in-picture ! Erreur :\n',
		'rememberRateMenuOption': 'Mémoriser la vitesse de lecture',
		'speedRate': 'Vitesse de lecture ',
		'ready': ' prêt ! En attente de vos commandes.',
		'mainPageOnly': 'Traiter uniquement la page principale',
		'download': 'Télécharger : ',
		'videoLag': 'Saccades vidéo',
		'fullScreen': 'Plein écran',
		'helpMenuOption': 'Liste des raccourcis du script',
		'helpTitle': 'Raccourcis clavier',
		'helpClose': 'Appuyez sur H ou Échap pour fermer',
		'helpBadge': 'H / Échap',
		'helpPanelOption': 'Panneau des raccourcis',
		'helpSecond': ' s',
		'toStart': 'Revenir au début',
		'toEnd': 'Aller à la fin',
		'fullPage': 'Plein écran web',
		'fullPageShort': 'Page entière',
		'muted': 'Son coupé',
		'unmuted': 'Son rétabli',
		'speedReset': 'Vitesse réinitialisée à 1.0',
	}
};
// ========== 快捷键说明数据（菜单与页面内面板共用） ==========
const hotkeyGroups = [
	{
		zh: '播放与进度', en: 'Playback & seeking', fr: 'Lecture et navigation',
		rows: [
			{keys: {zh: '空格 / K', en: 'Space / K', fr: 'Espace / K'}, zh: '播放 / 暂停', en: 'Play / Pause', fr: 'Lecture / pause'},
			{keys: 'J / L', zh: '快退 / 快进 10 秒', en: 'Rewind / forward 10 s', fr: 'Reculer / avancer de 10 s'},
			{keys: '← / →', zh: '快退 / 快进 5 秒（Shift：20 秒）', en: 'Rewind / forward 5 s (Shift: 20 s)', fr: 'Reculer / avancer de 5 s (Maj : 20 s)'},
			{keys: '↑ / ↓', zh: '音量 +10% / -10%', en: 'Volume +10% / -10%', fr: 'Volume +10 % / −10 %'},
			{keys: {zh: '1–9 / 0（数字区同）', en: '1–9 / 0 (numpad too)', fr: '1–9 / 0 (pavé num. aussi)'}, zh: '跳到 10%–90% / 回到开头', en: 'Jump to 10%–90% / back to start', fr: 'Aller à 10 %–90 % / revenir au début'},
			{keys: {zh: 'D / F 或 , / .', en: 'D / F or , / .', fr: 'D / F ou , / .'}, zh: '上一帧 / 下一帧', en: 'Previous / next frame', fr: 'Image précédente / suivante'}
		]
	},
	{
		zh: '画面与工具', en: 'Picture & tools', fr: 'Image et outils',
		rows: [
			{keys: 'P', zh: '截图（下载 PNG）', en: 'Screenshot (download PNG)', fr: 'Capture d\'écran (PNG)'},
			{keys: 'I', zh: '画中画', en: 'Picture-in-picture', fr: 'Incrustation (PiP)'},
			{keys: 'M', zh: '缓存视频（再按一次取消）', en: 'Cache video (press again to cancel)', fr: 'Mettre en cache (rappuyer pour annuler)'},
			{keys: 'H', zh: '打开 / 关闭快捷键说明', en: 'Open / close hotkeys list', fr: 'Ouvrir / fermer les raccourcis'},
			{keys: 'Shift + [', zh: '自定义输入片头结束时间', en: 'Edit intro end time', fr: 'Saisir la fin du générique'},
			{keys: 'Shift + ]', zh: '自定义输入片尾开始时间', en: 'Edit outro start time', fr: 'Saisir le début du générique de fin'},
			{keys: 'Ctrl + Alt + H', zh: '打开 / 关闭工具面板（任意分区）', en: 'Open / close the tool panel (any tab)', fr: 'Ouvrir / fermer le panneau (tout onglet)'},
			{keys: {zh: '/ 或数字区 /', en: '/ or numpad /', fr: '/ ou pavé /'}, zh: '面板内容区上移（面板打开时）', en: 'Scroll panel content up (panel open)', fr: 'Faire défiler le panneau vers le haut (panneau ouvert)'},
			{keys: {zh: '* 或数字区 *', en: '* or numpad *', fr: '* ou pavé *'}, zh: '面板内容区下移（面板打开时）', en: 'Scroll panel content down (panel open)', fr: 'Faire défiler le panneau vers le bas (panneau ouvert)'}
		]
	},
	{
		zh: '速度与声音', en: 'Speed & sound', fr: 'Vitesse et son',
		rows: [
			{keys: 'C / X', zh: '加速 / 减速 0.1 倍（抖音：V / S）', en: 'Speed up / down by 0.1 (Douyin: V / S)', fr: 'Accélérer / ralentir de 0,1 (Douyin : V / S)'},
			{keys: 'Z', zh: '切换加速状态（抖音：A）', en: 'Toggle speed state (Douyin: A)', fr: 'Basculer l\'accélération (Douyin : A)'},
			{keys: 'R', zh: '播放速度重置为 1.0', en: 'Reset playback speed to 1.0', fr: 'Réinitialiser la vitesse à 1,0'},
			{keys: 'Q', zh: '静音 / 取消静音', en: 'Mute / unmute', fr: 'Couper / rétablir le son'}
		]
	},
	{
		zh: '画面与缩放', en: 'Picture & zoom', fr: 'Image et zoom',
		rows: [
			{keys: 'G', zh: '切换画面模式：原始比例 → 适应屏幕 → 铺满裁切 → 拉伸铺满', en: 'Cycle picture mode: original → fit → fill (crop) → stretch', fr: 'Changer de mode : original → ajuster → remplir (recadrer) → étirer'},
			{keys: '] / [', zh: '画面放大 / 缩小 10%（0.5–3 倍）', en: 'Zoom in / out 10% (0.5–3×)', fr: 'Zoom + / − 10 % (0,5–3×)'},
			{keys: '\\', zh: '画面缩放复位 100%', en: 'Reset picture zoom to 100%', fr: 'Réinitialiser le zoom à 100 %'}
		]
	},
	{
		zh: '屏幕与剧集', en: 'Screen & series', fr: 'Écran et séries',
		rows: [
			{keys: {zh: '回车', en: 'Enter', fr: 'Entrée'}, zh: '视频全屏', en: 'Video fullscreen', fr: 'Plein écran vidéo'},
			{keys: {zh: 'Shift + 回车 / W', en: 'Shift + Enter / W', fr: 'Maj + Entrée / W'}, zh: '网页全屏', en: 'Web (page) fullscreen', fr: 'Plein écran web (page)'},
			{keys: 'Esc', zh: '退出全屏 / 关闭工具面板', en: 'Exit fullscreen / close panel', fr: 'Quitter le plein écran / fermer le panneau'},
			{keys: 'N', zh: '下一集', en: 'Next episode', fr: 'Épisode suivant'},
			{keys: {zh: '双击控制栏', en: 'Double-click bar', fr: 'Double-clic barre'}, zh: '网页全屏（鼠标中键：快进 5 秒）', en: 'Web fullscreen (middle click: +5 s)', fr: 'Plein écran web (clic du milieu : +5 s)'}
		]
	},
	{
		zh: '触摸板手势（全屏）', en: 'Trackpad gestures (fullscreen)', fr: 'Gestes du pavé tactile (plein écran)',
		rows: [
			{keys: {zh: '双指左右滑', en: 'Two-finger swipe \u2194', fr: 'Défilement 2 doigts \u2194'}, zh: '快退 / 快进（默认 5 秒/档）', en: 'Seek back / forward (5 s per step)', fr: 'Reculer / avancer (5 s par cran)'},
			{keys: {zh: '双指上下滑', en: 'Two-finger swipe \u2195', fr: 'Défilement 2 doigts \u2195'}, zh: '音量 \u2212/+ 5%', en: 'Volume \u2212/+ 5%', fr: 'Volume \u2212/+ 5 %'},
			{keys: {zh: '双指捏合 / 张开', en: 'Pinch / spread', fr: 'Pincer / écarter'}, zh: '倍速 \u2212/+ 0.1', en: 'Speed \u2212/+ 0.1', fr: 'Vitesse \u2212/+ 0,1'},
			{keys: {zh: '油猴菜单', en: 'Tampermonkey menu', fr: 'Menu Tampermonkey'}, zh: '开关手势、调整滑动步长', en: 'Toggle gestures, set swipe step', fr: 'Activer les gestes, régler le pas'}
		]
	}
];

const helpNotes = {
	zh: 'Chrome 启动参数 --media-cache-size=880008000 可扩大媒体缓存；片头片尾标记在油猴菜单「片头片尾」中操作。YouTube 上帧步进 / 变速改用 E / V；B 站、腾讯视频、YouTube 等会让位自身快捷键，停用空格或方向键。',
	en: 'Chrome startup flag --media-cache-size=880008000 enlarges the media cache; intro/outro markers live in the 「Intro/Outro」 menu. On YouTube, frame step / speed use E / V; Bilibili, Tencent Video and YouTube drop Space or the arrow keys to let the site keep its own shortcuts.',
	fr: 'Le paramètre de démarrage de Chrome --media-cache-size=880008000 agrandit le cache média ; les marqueurs de générique se règlent dans le menu « Intro/Outro ». Sur YouTube, image par image / vitesse utilisent E / V ; Bilibili, Tencent Video et YouTube laissent Espace ou les flèches à leurs propres raccourcis.'
};

const hkT = o => o[LK] || o.en;
const hkKey = k => typeof k === 'string' ? k : hkT(k);

// ========== 面板自有文案字典（键为中文原文，中文界面直接回显原文） ==========
const PT = {
	// 面板框架
	'HTML5 播放工具': {en: 'HTML5 Player', fr: 'Lecteur HTML5'},
	'切换面板语言': {en: 'Panel language', fr: 'Langue du panneau'},
	'关闭面板（菜单里可再打开）': {en: 'Close the panel (reopen from the menu)', fr: 'Fermer le panneau (réouverture par le menu)'},
	'面板渲染失败': {en: 'Panel render failed', fr: 'Échec du rendu du panneau'},
	// 分区名
	'音量': {en: 'Volume', fr: 'Volume'},
	'片头片尾': {en: 'Intro/Outro', fr: 'Générique'},
	'时': {en: 'h', fr: 'h'},
	'分': {en: 'm', fr: 'm'},
	'秒': {en: 's', fr: 's'},
	'清除': {en: 'Clear', fr: 'Effacer'},
	'保存': {en: 'Save', fr: 'Enregistrer'},
	'进度条': {en: 'Progress bar', fr: 'Progression'},
	'画面': {en: 'Picture', fr: 'Image'},
	'快捷键': {en: 'Hotkeys', fr: 'Raccourcis'},
	'其他': {en: 'More', fr: 'Autres'},
	'音量增强': {en: 'Volume boost', fr: 'Amplification du son'},
	'贴边进度条': {en: 'Edge progress bar', fr: 'Barre de progression en bord'},
	'快捷键说明': {en: 'Keyboard shortcuts', fr: 'Raccourcis clavier'},
	// 音量增强
	'增强到 100% 以上': {en: 'Boost above 100%', fr: 'Amplifier au-delà de 100 %'},
	'增强上限（倍）': {en: 'Boost limit (×)', fr: 'Limite d\'amplification (×)'},
	'请输入 1–6 之间的数字': {en: 'Enter a number between 1 and 6', fr: 'Saisissez un nombre entre 1 et 6'},
	'跨域视频也尝试增强': {en: 'Also try boosting cross-origin video', fr: 'Essayer aussi les vidéos cross-origin'},
	'切换后需刷新页面生效。\n跨域视频一旦被接管可能整段无声，且无法恢复（只能刷新页面）。': {
		en: 'Takes effect after a page reload.\nOnce a cross-origin video is taken over it may stay silent for the whole clip, with no way back (reload the page).',
		fr: 'Prend effet après rechargement.\nUne vidéo cross-origin reprise peut devenir muette pour tout le clip, sans retour possible (rechargez la page).'
	},
	'本站已记忆音量': {en: 'Volume remembered for this site', fr: 'Volume mémorisé pour ce site'},
	'清除本站音量记忆': {en: 'Clear volume memory for this site', fr: 'Effacer le volume mémorisé'},
	'↑ / ↓ 每次调 10%；超过 100% 走 WebAudio，接管不可逆。': {
		en: '↑ / ↓ adjust 10% at a time; above 100% goes through WebAudio, and the takeover is irreversible.',
		fr: '↑ / ↓ règlent de 10 % à chaque fois ; au-delà de 100 %, passage par WebAudio, reprise irréversible.'
	},
	'（增强）': {en: ' (boosted)', fr: ' (amplifié)'},
	'当前还没有音轨，先播放一下再调': {en: 'No audio track yet — start playback first', fr: 'Pas encore de piste audio — lancez d\'abord la lecture'},
	'跨域音轨，需在面板勾「跨域视频也尝试增强」后刷新': {
		en: 'Cross-origin audio: tick “Also try boosting cross-origin video” in the panel, then reload',
		fr: 'Audio cross-origin : cochez « Essayer aussi les vidéos cross-origin » dans le panneau, puis rechargez'
	},
	'播放器已占用音频，刷新后先点一下画面再调': {
		en: 'The player already owns the audio; reload, click the picture once, then adjust',
		fr: 'Le lecteur occupe déjà l\'audio ; rechargez, cliquez une fois sur l\'image, puis réglez'
	},
	'浏览器不支持 WebAudio': {en: 'This browser does not support WebAudio', fr: 'Ce navigateur ne gère pas WebAudio'},
	'本站暂不支持超过 100%': {en: 'Above 100% is not available on this site', fr: 'Au-delà de 100 % n\'est pas disponible ici'},
	// 片头片尾
	'自动跳过': {en: 'Auto-skip', fr: 'Saut automatique'},
	'当前剧集': {en: 'Current series', fr: 'Série actuelle'},
	'无法识别': {en: 'Not detected', fr: 'Non détectée'},
	'片头结束': {en: 'Intro ends', fr: 'Fin du générique'},
	'片尾开始': {en: 'Outro starts', fr: 'Début du générique de fin'},
	'未设置': {en: 'Not set', fr: 'Non défini'},
	'秒': {en: 's', fr: 's'},
	'标记片头结束（当前时间）': {en: 'Mark intro end (current time)', fr: 'Marquer la fin du générique (temps actuel)'},
	'标记片尾开始（当前时间）': {en: 'Mark outro start (current time)', fr: 'Marquer le début du générique de fin (temps actuel)'},
	'清除当前剧集记录': {en: 'Clear record for this series', fr: 'Effacer l\'enregistrement de cette série'},
	'查看 / 管理全部记录': {en: 'View / manage all records', fr: 'Voir / gérer tous les enregistrements'},
	'标记后播放同名剧集自动跳过；记录按剧集名保存。': {
		en: 'Once marked, episodes with the same name skip automatically; records are saved per series name.',
		fr: 'Une fois marqué, les épisodes du même nom sont sautés ; les enregistrements sont conservés par nom de série.'
	},
	'未检测到正在播放的视频': {en: 'No playing video detected', fr: 'Aucune vidéo en lecture détectée'},
	'无法识别剧集名称（页面标题为空）': {en: 'Cannot detect the series name (page title is empty)', fr: 'Nom de série introuvable (titre de page vide)'},
	'已为「{k}」标记片头结束：{v} 秒\n播放同名剧集时将自动跳过片头。': {
		en: 'Intro end marked for “{k}”: {v} s\nThe intro will be skipped on episodes with the same name.',
		fr: 'Fin du générique marquée pour « {k} » : {v} s\nLe générique sera sauté sur les épisodes du même nom.'
	},
	'已为「{k}」标记片尾开始：{v} 秒\n播放同名剧集接近片尾时将自动跳过。': {
		en: 'Outro start marked for “{k}”: {v} s\nEpisodes with the same name will skip near the end.',
		fr: 'Début du générique de fin marqué pour « {k} » : {v} s\nLes épisodes du même nom sauteront la fin.'
	},
	'当前剧集没有跳过记录': {en: 'No skip record for this series', fr: 'Aucun enregistrement de saut pour cette série'},
	'已清除「{k}」的跳过记录': {en: 'Skip record cleared for “{k}”', fr: 'Enregistrement de saut effacé pour « {k} »'},
	'自动跳过片头片尾已开启': {en: 'Auto-skip intro/outro turned on', fr: 'Saut automatique du générique activé'},
	'自动跳过片头片尾已关闭': {en: 'Auto-skip intro/outro turned off', fr: 'Saut automatique du générique désactivé'},
	'暂无任何剧集跳过记录\n\n使用方法：\n1. 播放到片头结束位置，点菜单「标记片头结束」\n2. 播放到片尾开始位置，点菜单「标记片尾开始」\n3. 之后播放同名剧集会自动跳过': {
		en: 'No skip records yet.\n\nHow to use:\n1. Play to the end of the intro and click “Mark intro end”\n2. Play to the start of the outro and click “Mark outro start”\n3. Episodes with the same name then skip automatically',
		fr: 'Aucun enregistrement.\n\nUtilisation :\n1. Lisez jusqu\'à la fin du générique et cliquez sur « Marquer la fin du générique »\n2. Lisez jusqu\'au début du générique de fin et cliquez sur « Marquer le début du générique de fin »\n3. Les épisodes du même nom seront ensuite sautés automatiquement'
	},
	'已保存的跳过记录：\n\n': {en: 'Saved skip records:\n\n', fr: 'Enregistrements de saut :\n\n'},
	'【{k}】\n  片头结束: {a} 秒\n  片尾开始: {b} 秒\n\n': {
		en: '【{k}】\n  Intro ends: {a} s\n  Outro starts: {b} s\n\n',
		fr: '【{k}】\n  Fin du générique : {a} s\n  Début du générique de fin : {b} s\n\n'
	},
	'（清除请用「清除当前剧集跳过记录」）': {en: '(use “Clear record for this series” to remove)', fr: '(utilisez « Effacer l\'enregistrement de cette série »)'},
		'格式 mm:ss 或 h:mm:ss，留空即清除': {en: 'Format mm:ss or h:mm:ss; leave empty to clear', fr: 'Format mm:ss ou h:mm:ss ; vide pour effacer'},
		'时间格式不对，请填 mm:ss、h:mm:ss 或秒数': {en: 'Invalid time — use mm:ss, h:mm:ss or seconds', fr: 'Temps invalide — utilisez mm:ss, h:mm:ss ou des secondes'},
		'已保存：{v}': {en: 'Saved: {v}', fr: 'Enregistré : {v}'},
		'已清除该设置': {en: 'Setting cleared', fr: 'Réglage effacé'},
		'片头片尾可手动填时间：mm:ss、h:mm:ss 或秒数，留空即清除。': {
			en: 'Type intro / outro times by hand: mm:ss, h:mm:ss or plain seconds; leave empty to clear.',
			fr: 'Saisissez les temps à la main : mm:ss, h:mm:ss ou secondes ; vide pour effacer.'
		},
	// 贴边进度条
	'颜色格式无效，未修改：': {en: 'Invalid color format, unchanged: ', fr: 'Format de couleur invalide, inchangé : '},
	'显示进度条': {en: 'Show progress bar', fr: 'Afficher la barre de progression'},
	'位置': {en: 'Position', fr: 'Position'},
	'底部': {en: 'Bottom', fr: 'Bas'},
	'顶部': {en: 'Top', fr: 'Haut'},
	'起始色': {en: 'Start color', fr: 'Couleur de départ'},
	'渐变色': {en: 'Gradient', fr: 'Dégradé'},
	'结束色': {en: 'End color', fr: 'Couleur de fin'},
	'高度（px）': {en: 'Height (px)', fr: 'Hauteur (px)'},
	'请输入 1-12 之间的整数': {en: 'Enter an integer between 1 and 12', fr: 'Saisissez un entier entre 1 et 12'},
	'总时长 / 剩余时间': {en: 'Total / remaining time', fr: 'Durée totale / restante'},
	'时间显示位置': {en: 'Time label position', fr: 'Position du temps'},
	'右': {en: 'Right', fr: 'Droite'},
	'左': {en: 'Left', fr: 'Gauche'},
	'时间小字只在全屏时出现，可左右切换避开站点控件。': {
		en: 'The time label only appears in fullscreen; switch sides to avoid site controls.',
		fr: 'Le temps n\'apparaît qu\'en plein écran ; changez de côté pour éviter les contrôles du site.'
	},
	// 画面与缩放
	'画面模式': {en: 'Picture mode', fr: 'Mode d\'image'},
	'当前缩放': {en: 'Current zoom', fr: 'Zoom actuel'},
	'放大 10%（快捷键 ]）': {en: 'Zoom in 10% (hotkey ])', fr: 'Zoom +10 % (raccourci ])'},
	'缩小 10%（快捷键 [）': {en: 'Zoom out 10% (hotkey [)', fr: 'Zoom −10 % (raccourci [)'},
	'缩放复位 100%（快捷键 \\）': {en: 'Reset zoom to 100% (hotkey \\)', fr: 'Réinitialiser le zoom à 100 % (raccourci \\)'},
	'快捷键 G 换模式、] 放大、[ 缩小、\\ 复位；画面缩放不影响站点原本的样式，切回原始比例自动还原。': {
		en: 'Hotkeys: G changes mode, ] zooms in, [ zooms out, \\ resets; zooming does not touch the site styles, and returning to original restores everything.',
		fr: 'Raccourcis : G change de mode, ] zoome, [ dézoome, \\ réinitialise ; le zoom ne touche pas aux styles du site, revenir à l\'original restaure tout.'
	},
	// 其他
	'这里的项原先只在插件菜单里，现在插件菜单只留名单项与面板开关。': {
		en: 'These items used to live only in the userscript menu; the menu now keeps just the list entries and the panel switch.',
		fr: 'Ces éléments n\'existaient que dans le menu du script ; le menu ne garde plus que les listes et l\'interrupteur du panneau.'
	},
	'白名单的导入 / 导出 / 清空与本站名单项仍留在插件菜单。快捷键 Ctrl+Alt+H 开 / 关本面板。': {
		en: 'Whitelist import / export / clear and per-site list items stay in the userscript menu. Ctrl+Alt+H opens / closes this panel.',
		fr: 'L\'import / export / vidage de la liste blanche et les entrées par site restent dans le menu du script. Ctrl+Alt+H ouvre / ferme ce panneau.'
	},
	'【触摸板】全屏手势总开关（当前:{s}）': {
		en: '[Trackpad] Fullscreen gestures master switch (now: {s})',
		fr: '[Pavé tactile] Interrupteur général des gestes plein écran (actuel : {s})'
	},
	'【触摸板】左右滑动快进/快退步长（当前 {n} 秒/档）': {
		en: '[Trackpad] Swipe step for forward / rewind (currently {n} s per step)',
		fr: '[Pavé tactile] Pas du défilement horizontal (actuel : {n} s par cran)'
	},
	'开': {en: 'on', fr: 'activé'},
	'关': {en: 'off', fr: 'désactivé'},
	'双指左右滑动时，每档快进/快退多少秒？（1-60）': {
		en: 'How many seconds per step when swiping with two fingers? (1-60)',
		fr: 'Combien de secondes par cran lors d\'un défilement à deux doigts ? (1-60)'
	},
	'请输入 1-60 之间的整数': {en: 'Enter an integer between 1 and 60', fr: 'Saisissez un entier entre 1 et 60'},
	'已设为 {n} 秒/档，已立即生效': {en: 'Set to {n} s per step, effective now', fr: 'Réglé à {n} s par cran, effectif immédiatement'},
	'💾 {n}：备份 / 导入设置': {en: '💾 {n}: Backup / import settings', fr: '💾 {n} : Sauvegarde / import des réglages'}
};

const T = (s, vars) => {
	const e = PT[s];
	let out = (e && e[LK]) || s;
	if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (vars[k] == null ? m : String(vars[k])));
	return out;
};

const MSG = {};
const applyLang = l => {
	LK = normLang(l) || 'zh';
	const src = i18n[LK] || i18n.zh;
	Object.keys(i18n.zh).forEach(k => { MSG[k] = src[k] != null ? src[k] : i18n.zh[k]; });
	MSG.helpBody = hotkeyGroups.map(g =>
		'【' + hkT(g) + '】\n' + g.rows.map(r => hkKey(r.keys) + (LK === 'zh' ? '：' : ': ') + hkT(r)).join('\n')
	).join('\n\n') + '\n\n' + hkT(helpNotes);
	return LK;
};
applyLang(LK);

// ========== 快捷键说明（现在是页面内悬浮面板，不再是遮罩弹窗） ==========
const helpPanel = {
	register() {
		const g = gtPanel;
		g.register('help', {
			title: '快捷键说明',
			tab: '快捷键',
			build(body) {
				hotkeyGroups.forEach(grp => {
					body.appendChild(g.el('div', 'gt-fp-gtitle', hkT(grp)));
					grp.rows.forEach(r => {
						const row = g.el('div', 'gt-fp-hk');
						row.appendChild(g.el('span', 'gt-fp-key', hkKey(r.keys)));
						row.appendChild(g.el('span', 'gt-fp-desc', hkT(r)));
						body.appendChild(row);
					});
				});
				body.appendChild(g.note(hkT(helpNotes)));
			}
		});
	},
	// 兼容旧调用：el 现在指向总面板宿主，Esc 关闭 / 面板内输入判断照旧可用
	get el() {
		return gtPanel.host || null;
	},
	open() { gtPanel.open('help'); },
	close() { gtPanel.close(); },
	// H 键只是临时看一眼，不写「记住开启」，免得每次进站都自动弹出来
	toggle() {
		if (gtPanel.host && gtPanel.cur === 'help') gtPanel.close();
		else gtPanel.open('help', true);
	}
};

const w = unsafeWindow || window;
const { host, pathname: path } = location;
const d = document, find = [].find;
let $msg, v, _fp, _fs, by; // document.body
const observeOpt = {childList : true, subtree : true};
const noopFn = function(){};
const validEl = e => e && e.offsetWidth > 1;
const q = (css, p = d) => p.querySelector(css);
const r1 = (regp, s) => regp.test(s) && RegExp.$1;
const gmInfo = (typeof GM_info !== 'undefined' && GM_info && GM_info.script) || {};
const log = console.log.bind(
	console,
	MSG.console,
	'color:#c3c;font-size:1.2em',
	gmInfo.name || 'HTML5视频播放工具',
	''
);
const gmFuncOfCheckMenu = (title, saveName, defaultVal = true) => {
	const r = GM_getValue(saveName, defaultVal);
	if (r) title = '√  '+ title;
	GM_registerMenuCommand(title, () => {
		GM_setValue(saveName, !r);
		location.reload();
	});
	return r;
};
const sleep = ms => new Promise(resolve => { setTimeout(resolve, ms) });
/* ===================== 悬浮面板框架 =====================
 * 把油猴菜单里最重的几块（音量增强 / 片头片尾 / 贴边进度条）搬到页面内：
 * 每块一个独立面板，标题栏可拖动、右上角 × 关闭，位置与开/关状态都记在 GM 存储里。
 * 菜单里只留「面板：开启 / 面板：关闭」，其余设置项由面板自己承载。
 */
const gtPanel = {
	ON: 'gt_panel_on_main',
	POS: 'gt_panel_pos_main',
	TAB: 'gt_panel_tab_main',
	STYLE: 'gt-fp-style',
	LEGACY: ['loud', 'intro', 'progress', 'fit', 'help'],
	// 分区在标签栏里的固定顺序（按注册先后不可控：快捷键最先注册）
	ORD: ['loud', 'intro', 'progress', 'fit', 'wl', 'help', 'misc'],
	CSS: [
		'.gt-fp{position:fixed;z-index:2147483645;width:300px;max-width:92vw;box-sizing:border-box;',
		'background:#1b1b22;color:#eae9f2;border:1px solid rgba(255,255,255,.14);border-radius:12px;',
		'box-shadow:0 14px 40px rgba(0,0,0,.5);font:12px/1.5 -apple-system,"Segoe UI",system-ui,sans-serif;overflow:hidden}',
		'.gt-fp-h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;',
		'background:linear-gradient(135deg,rgba(139,92,246,.3),rgba(34,211,238,.18));',
		'border-bottom:1px solid rgba(255,255,255,.1);font-weight:700;font-size:12.5px;cursor:grab;',
		'user-select:none;-webkit-user-select:none;touch-action:none}',
		'.gt-fp-h.dragging{cursor:grabbing}',
		'.gt-fp-x{cursor:pointer;color:#b9b8c8;font-size:15px;line-height:1;padding:0 2px}',
		'.gt-fp-x:hover{color:#fff}',
		'.gt-fp-h .gt-fp-t{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
		'.gt-fp-langbox{display:flex;flex:none;gap:2px;padding:1px;border-radius:7px;background:rgba(0,0,0,.26);cursor:pointer}',
		'.gt-fp-lang{padding:1px 6px;border-radius:5px;font-size:10.5px;font-weight:600;line-height:1.5;color:#b9b8c8}',
		'.gt-fp-lang:hover{color:#fff}',
		'.gt-fp-lang.on{background:rgba(167,139,250,.6);color:#fff}',
		'.gt-fp-tabs{display:flex;flex-wrap:wrap;gap:4px;padding:7px 8px 6px;background:rgba(255,255,255,.03);',
		'border-bottom:1px solid rgba(255,255,255,.1)}',
		'.gt-fp-tab{padding:3px 8px;border-radius:7px;cursor:pointer;font-size:11.5px;color:#adaec0;',
		'border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);white-space:nowrap;user-select:none}',
		'.gt-fp-tab:hover{color:#fff;background:rgba(255,255,255,.1)}',
		'.gt-fp-tab.on{background:rgba(139,92,246,.34);border-color:rgba(167,139,250,.55);color:#fff;font-weight:700}',
		'.gt-fp-b{padding:9px 10px 10px;max-height:62vh;overflow-y:auto;overflow-x:hidden}',
		'.gt-fp-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 0}',
		'.gt-fp-row>label{flex:1 1 auto;min-width:0;color:#cfcee0}',
		'.gt-fp-val{color:#8f8ea6;font-size:11.5px;text-align:right;word-break:break-all}',
		'.gt-fp-row input[type=checkbox]{width:15px;height:15px;flex:none;margin:0;accent-color:#8b5cf6;cursor:pointer}',
		'.gt-fp-row input[type=text],.gt-fp-row input[type=number],.gt-fp-row select{width:100px;box-sizing:border-box;',
		'background:#101018;color:#eae9f2;border:1px solid rgba(255,255,255,.18);border-radius:7px;',
		'padding:4px 6px;font:11.5px/1.3 inherit;outline:none}',
		'.gt-fp-row input[type=number]{width:70px}',
		'.gt-fp-btn{display:block;box-sizing:border-box;width:100%;margin-top:6px;padding:6px 8px;border-radius:8px;cursor:pointer;',
		'border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#e2e1ef;',
		'font:600 11.5px/1.3 inherit;text-align:center}',
		'.gt-fp-btn:hover{background:rgba(255,255,255,.13)}',
		'.gt-fp-note{margin-top:7px;padding-top:6px;border-top:1px dashed rgba(255,255,255,.12);color:#9d9cb0;font-size:11px}',
		'.gt-fp-hms{margin:6px 0 4px}',
		'.gt-fp-hms-lab{font-size:11.5px;color:#cfcee0;margin-bottom:4px}',
		'.gt-fp-hms-row{display:flex;align-items:center;gap:5px;flex-wrap:wrap}',
		'.gt-fp-hms-row input[type=number]{width:52px!important;text-align:center;box-sizing:border-box;background:#101018;color:#eae9f2;border:1px solid rgba(255,255,255,.18);border-radius:7px;padding:4px 4px;font:12px/1.3 inherit;outline:none}',
		'.gt-fp-hms-u{color:#8f8ea6;font-size:11px;flex:none}',
		'.gt-fp-gtitle{margin:8px 0 2px;font-size:11.5px;font-weight:700;color:#a78bfa;letter-spacing:.04em}',
		'.gt-fp-gtitle:first-child{margin-top:0}',
		'.gt-fp-hk{display:flex;align-items:flex-start;gap:7px;padding:2px 0;border-bottom:1px dashed rgba(255,255,255,.07)}',
		'.gt-fp-key{flex:0 0 auto;min-width:72px;max-width:118px;padding:1px 6px;border-radius:6px;background:rgba(139,92,246,.16);border:1px solid rgba(139,92,246,.32);color:#ddd6fe;font:11px/1.55 ui-monospace,Consolas,monospace;text-align:center}',
		'.gt-fp-desc{flex:1 1 auto;min-width:0;color:#d7d6e4;font-size:11.5px;line-height:1.45}'
	].join(''),
	sec: [],
	host: null,
	bodyEl: null,
	tabbar: null,
	cur: null,
	sk: null,
	style() {
		if (d.getElementById(this.STYLE)) return;
		const st = d.createElement('style');
		st.id = this.STYLE;
		st.textContent = this.CSS;
		(d.head || d.documentElement).appendChild(st);
	},
	el(tag, cls, text) {
		const e = d.createElement(tag);
		if (cls) e.className = cls;
		if (text != null) e.textContent = String(text);
		return e;
	},
	pos() {
		try {
			const o = JSON.parse(GM_getValue(this.POS, '') || 'null');
			if (o && isFinite(o.x) && isFinite(o.y)) return o;
		} catch (e) {}
		return null;
	},
	savePos(x, y) {
		try { GM_setValue(this.POS, JSON.stringify({ x: Math.round(x), y: Math.round(y) })); } catch (e) {}
	},
	// 总面板只有一个开关键；老版本是每块一个面板，任意一块开着就迁移成总面板开着
	isOn() {
		let v = null;
		try { v = GM_getValue(this.ON, null); } catch (e) {}
		if (v === null || v === undefined) {
			const legacy = this.LEGACY.some(k => { try { return GM_getValue(this.ON + k, false) === true; } catch (e) { return false; } });
			if (legacy) { this.setOn(true); return true; }
			return false;
		}
		return v === true;
	},
	setOn(on) { try { GM_setValue(this.ON, !!on); } catch (e) {} },
	register(id, opt) {
		this.sec = this.sec.filter(s => s.id !== id);
		this.sec.push(Object.assign({ id }, opt));
	},
	// 按 ORD 排好序的分区列表
	list() {
		const rank = id => { const i = this.ORD.indexOf(id); return i < 0 ? 99 : i; };
		return this.sec.slice().sort((a, b) => rank(a.id) - rank(b.id));
	},
	label(s) { return T(s.tab || s.title || s.id); },
	// 标题栏语言切换：中 / EN / FR，当前项高亮；传 box 复用现有容器（切语言后原地重绘）
	langBox(box) {
		box = box || this.el('div', 'gt-fp-langbox');
		box.textContent = '';
		box.title = T('切换面板语言');
		LANG_IDX.forEach(l => {
			const b = this.el('span', 'gt-fp-lang' + (l === LK ? ' on' : ''), LANG_LABEL[l]);
			b.setAttribute('role', 'button');
			b.setAttribute('data-lang', l);
			b.addEventListener('click', ev => {
				try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {}
				this.setLang(l);
			});
			box.appendChild(b);
		});
		return box;
	},
	setLang(l) {
		const next = normLang(l);
		if (!next || next === LK) return;
		saveLang(next);
		applyLang(next);
		if (!this.host) return;
		const t = this.host.querySelector('.gt-fp-t');
		if (t) t.textContent = T('HTML5 播放工具');
		const box = this.host.querySelector('.gt-fp-langbox');
		if (box) this.langBox(box);
		this.show(this.cur);
	},
	place(x, y) {
		if (!this.host) return;
		const w = this.host.offsetWidth || 300;
		const maxX = Math.max(4, (window.innerWidth || 1024) - w - 4);
		const maxY = Math.max(4, (window.innerHeight || 768) - 44);
		x = Math.max(4, Math.min(maxX, x));
		y = Math.max(4, Math.min(maxY, y));
		this.host.style.left = x + 'px';
		this.host.style.top = y + 'px';
		this.host.style.right = 'auto';
		this.host.style.bottom = 'auto';
	},
	// 面板内容区滚动：/ 上移、* 下移（只在面板打开时接管，且不进输入框）
	onScrollKey(ev) {
		const t = ev.target;
		if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ''))) return;
		if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
		const k = ev.key || '';
		const code = ev.code || '';
		let dir = 0;
		if (code === 'NumpadDivide' || k === '/' || k === 'Divide') dir = -1;
		else if (code === 'NumpadMultiply' || k === '*' || k === 'Multiply') dir = 1;
		if (!dir || !this.bodyEl) return;
		ev.preventDefault();
		ev.stopPropagation();
		const step = Math.max(40, Math.round((this.bodyEl.clientHeight || 240) * 0.6));
		this.bodyEl.scrollTop += dir * step;
	},
	bindScrollKeys() {
		if (this.sk) return;
		this.sk = ev => this.onScrollKey(ev);
		d.addEventListener('keydown', this.sk, true);
	},
	unbindScrollKeys() {
		if (!this.sk) return;
		try { d.removeEventListener('keydown', this.sk, true); } catch (e) {}
		this.sk = null;
	},
	drag(handle) {
		let st = null;
		const move = ev => {
			if (!st) return;
			ev.preventDefault();
			this.place(st.x + (ev.clientX - st.px), st.y + (ev.clientY - st.py));
		};
		const up = () => {
			if (!st) return;
			st = null;
			handle.classList.remove('dragging');
			d.removeEventListener('pointermove', move, true);
			d.removeEventListener('pointerup', up, true);
			this.savePos(parseFloat(this.host.style.left) || 0, parseFloat(this.host.style.top) || 0);
		};
		handle.addEventListener('pointerdown', ev => {
			if (ev.button) return;
			if (ev.target && ev.target.closest && ev.target.closest('.gt-fp-x,.gt-fp-langbox')) return;
			st = { px: ev.clientX, py: ev.clientY, x: parseFloat(this.host.style.left) || 0, y: parseFloat(this.host.style.top) || 0 };
			handle.classList.add('dragging');
			d.addEventListener('pointermove', move, true);
			d.addEventListener('pointerup', up, true);
			ev.preventDefault();
		});
	},
	// id 传了就切到那一区；不传就回到上次看的区
	open(id, transient) {
		this.style();
		if (!this.sec.length) return;
		if (!transient) this.setOn(true);
		if (this.host) { if (id) this.show(id); return; }
		const host = this.el('div', 'gt-fp');
		host.setAttribute('data-gt-panel', 'main');
		const head = this.el('div', 'gt-fp-h');
		const title = this.el('span', 'gt-fp-t', T('HTML5 播放工具'));
		let ver = null;
		if (gmInfo.version) {
			ver = this.el('span', 'gt-fp-ver');
			ver.style.cssText = 'margin-left:6px;font-size:11px;font-weight:normal;opacity:.55;';
			ver.textContent = 'v' + gmInfo.version;
		}
		const close = this.el('span', 'gt-fp-x', '×');
		close.title = T('关闭面板（菜单里可再打开）');
		head.appendChild(title);
		if (ver) head.appendChild(ver);
		head.appendChild(this.langBox());
		head.appendChild(close);
		const tabbar = this.el('div', 'gt-fp-tabs');
		const body = this.el('div', 'gt-fp-b');
		host.appendChild(head);
		host.appendChild(tabbar);
		host.appendChild(body);
		(d.body || d.documentElement).appendChild(host);
		this.host = host;
		this.tabbar = tabbar;
		this.bodyEl = body;
		const p = this.pos();
		const w = host.offsetWidth || 300;
		const defX = Math.max(8, (window.innerWidth || 1024) - w - 18);
		this.place(p ? p.x : defX, p ? p.y : 120);
		close.addEventListener('click', () => this.close());
		this.drag(head);
		let tab = id;
		if (!tab) { try { tab = GM_getValue(this.TAB, ''); } catch (e) {} }
		this.show(tab);
		this.bindScrollKeys();
	},
	show(id) {
		if (!this.host) return;
		const list = this.list();
		if (!list.length) return;
		const s = list.find(x => x.id === id) || list.find(x => x.id === this.cur) || list[0];
		this.cur = s.id;
		try { GM_setValue(this.TAB, s.id); } catch (e) {}
		const bar = this.tabbar;
		bar.textContent = '';
		list.forEach(x => {
			const t = this.el('span', 'gt-fp-tab' + (x.id === s.id ? ' on' : ''), this.label(x));
			t.addEventListener('click', () => this.show(x.id));
			bar.appendChild(t);
		});
		const body = this.bodyEl;
		body.textContent = '';
		body.scrollTop = 0;
		try {
			s.build(body, s.id);
		} catch (e) {
			body.textContent = T('面板渲染失败') + '：' + (e && e.message);
		}
	},
	render() { this.show(this.cur); },
	refresh() { this.show(this.cur); },
	close() {
		this.setOn(false);
		this.unbindScrollKeys();
		if (!this.host) return;
		try { this.host.remove(); } catch (e) {}
		this.host = null;
		this.bodyEl = null;
		this.tabbar = null;
	},
	toggle(id) { this.host ? this.close() : this.open(id); },
	isOpen() { return !!this.host; },
	row(labelText, ctrl) {
		const r = this.el('div', 'gt-fp-row');
		if (labelText != null) r.appendChild(this.el('label', '', labelText));
		r.appendChild(ctrl);
		return r;
	},
	check(checked, onChange) {
		const c = this.el('input');
		c.type = 'checkbox';
		c.checked = !!checked;
		c.addEventListener('change', () => onChange(c.checked));
		return c;
	},
	text(value, onCommit, attrs) {
		const i = this.el('input');
		i.type = 'text';
		i.value = value == null ? '' : String(value);
		if (attrs) Object.keys(attrs).forEach(k => { i.setAttribute(k, attrs[k]); });
		const fire = () => onCommit(i.value);
		i.addEventListener('change', fire);
		i.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); fire(); } });
		return i;
	},
	num(value, min, max, onCommit, step) {
		const i = this.el('input');
		i.type = 'number';
		i.value = value;
		i.min = min;
		i.max = max;
		if (step) i.step = step;
		i.addEventListener('change', () => onCommit(i.value));
		return i;
	},
	select(value, opts, onChange) {
		const s = this.el('select');
		opts.forEach(o => {
			const op = this.el('option', '', o.label);
			op.value = o.value;
			if (String(o.value) === String(value)) op.selected = true;
			s.appendChild(op);
		});
		s.addEventListener('change', () => onChange(s.value));
		return s;
	},
	btn(text, onClick) {
		const b = this.el('div', 'gt-fp-btn', text);
		b.setAttribute('role', 'button');
		b.addEventListener('click', onClick);
		return b;
	},
	note(text) { return this.el('div', 'gt-fp-note', text); }
};
/* 画中画
<svg viewBox="0 0 22 22"><g fill="#E6E6E6" fill-rule="evenodd"><path d="M17 4a2 2 0 012 2v6h-2V6.8a.8.8 0 00-.8-.8H4.8a.8.8 0 00-.794.7L4 6.8v8.4a.8.8 0 00.7.794l.1.006H11v2H4a2 2 0 01-2-2V6a2 2 0 012-2h13z"></path><rect x="13" y="14" width="8" height="6" rx="1"></rect></g></svg>
设置
<svg viewBox="0 0 22 22">
<circle cx="11" cy="11" r="2"></circle>
<path d="M19.164 8.861L17.6 8.6a6.978 6.978 0 00-1.186-2.099l.574-1.533a1 1 0 00-.436-1.217l-1.997-1.153a1.001 1.001 0 00-1.272.23l-1.008 1.225a7.04 7.04 0 00-2.55.001L8.716 2.829a1 1 0 00-1.272-.23L5.447 3.751a1 1 0 00-.436 1.217l.574 1.533A6.997 6.997 0 004.4 8.6l-1.564.261A.999.999 0 002 9.847v2.306c0 .489.353.906.836.986l1.613.269a7 7 0 001.228 2.075l-.558 1.487a1 1 0 00.436 1.217l1.997 1.153c.423.244.961.147 1.272-.23l1.04-1.263a7.089 7.089 0 002.272 0l1.04 1.263a1 1 0 001.272.23l1.997-1.153a1 1 0 00.436-1.217l-.557-1.487c.521-.61.94-1.31 1.228-2.075l1.613-.269a.999.999 0 00.835-.986V9.847a.999.999 0 00-.836-.986zM11 15a4 4 0 110-8 4 4 0 010 8z"></path>
</svg>
next
<svg viewBox="0 0 22 22"><path d="M16 5a1 1 0 00-1 1v4.615a1.431 1.431 0 00-.615-.829L7.21 5.23A1.439 1.439 0 005 6.445v9.11a1.44 1.44 0 002.21 1.215l7.175-4.555a1.436 1.436 0 00.616-.828V16a1 1 0 002 0V6C17 5.448 16.552 5 16 5z"></path></svg>
截图
<svg version="1.1" viewBox="0 0 32 32"><path d="M16 23c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6zM16 13c-2.206 0-4 1.794-4 4s1.794 4 4 4c2.206 0 4-1.794 4-4s-1.794-4-4-4zM27 28h-22c-1.654 0-3-1.346-3-3v-16c0-1.654 1.346-3 3-3h3c0.552 0 1 0.448 1 1s-0.448 1-1 1h-3c-0.551 0-1 0.449-1 1v16c0 0.552 0.449 1 1 1h22c0.552 0 1-0.448 1-1v-16c0-0.551-0.448-1-1-1h-11c-0.552 0-1-0.448-1-1s0.448-1 1-1h11c1.654 0 3 1.346 3 3v16c0 1.654-1.346 3-3 3zM24 10.5c0 0.828 0.672 1.5 1.5 1.5s1.5-0.672 1.5-1.5c0-0.828-0.672-1.5-1.5-1.5s-1.5 0.672-1.5 1.5zM15 4c0 0.552-0.448 1-1 1h-4c-0.552 0-1-0.448-1-1v0c0-0.552 0.448-1 1-1h4c0.552 0 1 0.448 1 1v0z"></path></svg>
const cookie = new Proxy(noopFn, {
	apply(target, ctx, args) { //清理cookie
		const keys = document.cookie.match(/[^ =;]+(?=\=)/g);
		if (keys) {
			const val = '=; expires=' + new Date(0).toUTCString() +'; domain=.; path=/';
			for (const k of keys) document.cookie = k + val;
		}
		// return Reflect.apply(target, ctx, args);
	},
	get(target, name) { // 读取cookie
		const r = r1(new RegExp(name +'=([^;]*)'), document.cookie);
		if (r) return decodeURIComponent(r);
	},
	set(target, name, value, receiver) { // 写入cookie
		let s, v, expires,
		oneParam = typeof value == 'string';
		if (oneParam) {
			expires = 6;
			v = value;
		} else {
			v = value.val;
			expires = value.expires || 6;
			delete value.expires;
		}
		s = name + '=' + encodeURIComponent(v);

		if (expires && (typeof expires == 'number' || expires.toUTCString)) {
			let date;
			if (typeof expires == 'number') {
				date = new Date();
				date.setTime(expires * 24 * 3600000 + date.getTime());
			} else {
				date = expires;
			}
			s += '; expires=' + date.toUTCString();
		}
		if (!oneParam) for (const k in value) s += '; ' + k + '=' + value[k];
		document.cookie = s;
		return true;
	},
	deleteProperty(target, name, descriptor) {// 删除cookie
		document.cookie = name + '=; path=/; expires='+ new Date(0).toUTCString();
		return true;
	}
});
const onceEvent = (ctx, eName) => new Promise(resolve => ctx.addEventListener(eName, resolve, {once: true}));
const promisify = (fn) => (...args) => new Promise((resolve, reject) => {
    args.push(resolve);
	fn.apply(this, args);
}); */
const hookAttachShadow = (cb) => {
	try {
		const _attachShadow = Element.prototype.attachShadow;
		Element.prototype.attachShadow = function(opt) {
			opt = opt || {}; // 个别站点不传参数，避免 opt.mode 抛错
			opt.mode = 'open';
			const shadowRoot = _attachShadow.call(this, opt);
			cb(shadowRoot);
			return shadowRoot;
		};
	} catch (e) {
		console.error('Hack attachShadow error', e);
	}
};
const getStyle = (o, s) => {
	if (o.style[s]) return o.style[s];
	if (getComputedStyle) {
		const x = getComputedStyle(o, '');
		s = s.replace(/([A-Z])/g,'-$1').toLowerCase();
		return x && x.getPropertyValue(s);
	}
};
const doClick = e => {
	if (typeof e === 'string') e = q(e);
	if (e) { e.click ? e.click() : e.dispatchEvent(new MouseEvent('click')) };
};
const clickDualButton = btn => { // 2合1 按钮 Element.previousElementSibling
	!btn.nextElementSibling || getStyle(btn, 'display') !== 'none' ? doClick(btn) : doClick(btn.nextElementSibling);
};
const polling = (cb, condition, stop = true) => {
	const fn = typeof condition === 'string' ? q.bind(null, condition) : condition;
	const t = setInterval(() => {
		if (fn()) {
			stop && clearInterval(t);
			cb();
		}
	}, 300);
	return t;
};
const goNextMV = () => {
	const s = location.pathname;
	const m = s.match(/(\d+)(\D*)$/);
	if (!m) return; // 网址末尾没有数字时直接返回，避免取 m[1] 抛 TypeError
	const num = +m[1] + 1;
	location.assign(s.slice(0, m.index) + num + m[2]);
};
const firefoxVer = r1(/Firefox\/(\d+)/, navigator.userAgent);
const isEdge = / Edge?\//.test(navigator.userAgent);
const fakeUA = ua => Object.defineProperty(navigator, 'userAgent', {
	value: ua,
	writable: false,
	configurable: false,
	enumerable: true
});
const getMainDomain = host => {
	const a = host.split('.');
	let i = a.length - 2;
	if (/^(com?|cc|tv|net|org|gov|edu)$/.test(a[i])) i--;
	return a[i];
};
const inRange = (n, min, max) => Math.max(min, n) == Math.min(n, max);
// v100.2.0：音量增强（Volume Master 式）。video.volume 上限是 1，超过必须走 WebAudio GainNode
// 三条硬限制：① createMediaElementSource 对同一 video 只能建一次、接管不可逆；
// ② 跨域音轨接管后会静音（crossOrigin 必须建元素前设置），所以默认只接管同源；
// ③ DRM（EME）流接管不可靠。因此策略是「先判断能不能接，再接」，绝不接完反悔。
const loud = {
	ctx: null,
	nodes: new WeakMap(), // video -> { src, gain }
	levels: new WeakMap(), // video -> 当前倍率
	deadUntil: new WeakMap(), // v111.5.1：video -> 最早可重试时间。旧版 WeakSet 永久拉黑，
	                         // YouTube 上第一次失败（广告元素 / 播放器已占用音频图）后就再也不试，表现为「本站不支持」
	lastErr: '',             // 最近一次接管失败的原因：nosrc / cors / noctx / occupied / fail
	on() { return GM_getValue('gt_loud_on', true) !== false; },
	force() { return GM_getValue('gt_loud_force', false) === true; },
	cap() {
		const n = +GM_getValue('gt_loud_cap', 3);
		return isFinite(n) ? Math.min(6, Math.max(1, n)) : 3;
	},
	siteKey() { return 'gt_loud_site_' + location.hostname; },
	saved() {
		const n = +GM_getValue(this.siteKey(), 1);
		return isFinite(n) && n > 1 ? Math.min(this.cap(), n) : 1;
	},
	remember(x) {
		try { GM_setValue(this.siteKey(), x > 1 ? Math.round(x * 100) / 100 : 1); } catch (e) {}
	},
	canPipe(el) {
		try {
			const src = el.currentSrc || el.src || '';
			if (!src) { this.lastErr = 'nosrc'; return false; }
			if (/^(blob:|data:|mediasource:)/i.test(src)) return true;
			const u = new URL(src, location.href);
			if (u.hostname === location.hostname) return true;
			if (el.crossOrigin) return true;
			const okForce = this.force();
			if (!okForce) this.lastErr = 'cors';
			return okForce;
		} catch (e) { this.lastErr = 'fail'; return false; }
	},
	pipe(el) {
		const rec = this.nodes.get(el);
		if (rec) return rec;
		if (!this.on()) return null;
		this.lastErr = '';
		const until = this.deadUntil.get(el);
		// 上次失败后 60 秒内不再硬试；到期后允许重试（YouTube 广告结束 / 换集常会换元素或重建音频图）
		if (until && Date.now() < until) { this.lastErr = 'occupied'; return null; }
		if (!this.canPipe(el)) return null;
		try {
			const Ctor = w.AudioContext || w.webkitAudioContext;
			if (!Ctor) { this.lastErr = 'noctx'; return null; }
			if (!this.ctx) this.ctx = new Ctor();
			if (this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch (e) {} }
			const src = this.ctx.createMediaElementSource(el);
			const gain = this.ctx.createGain();
			gain.gain.value = 1;
			src.connect(gain);
			gain.connect(this.ctx.destination);
			const r = { src, gain };
			this.nodes.set(el, r);
			return r;
		} catch (e) {
			// 60 秒后可重试：YouTube 广告结束/换集会换元素或重建音频图，永久拉黑就再也没有机会
			this.deadUntil.set(el, Date.now() + 60000);
			this.lastErr = (e && e.name === 'InvalidStateError') ? 'occupied' : 'fail';
			try { console.warn('[音量增强] 接管失败：' + (e && e.name) + ' ' + (e && e.message)); } catch (e2) {}
			return null;
		}
	},
	level(el) {
		const x = this.levels.get(el);
		if (typeof x === 'number') return x;
		return Math.max(0, Math.min(1, el.volume));
	},
	// <=1 交回 video.volume；>1 时 video.volume 固定 1，倍数交给 GainNode
	set(el, x) {
		if (!el) return null;
		const n = Math.max(0, Math.min(this.cap(), +x || 0));
		if (n <= 1) {
			const rec = this.nodes.get(el);
			if (rec) rec.gain.gain.value = 1;
			el.volume = Math.round(n * 100) / 100;
			this.levels.set(el, el.volume);
			this.remember(1);
			return { level: el.volume, ok: true, boosted: false };
		}
		const rec = this.pipe(el);
		if (!rec) {
			// 接管失败时别把用户原本的音量强行拉到 100%，保留现值并回传原因
			const keep = Math.max(0, Math.min(1, Number(el.volume) || 0));
			this.levels.set(el, keep);
			return { level: keep, ok: false, boosted: false, reason: this.lastErr || 'fail' };
		}
		if (this.ctx && this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch (e) {} }
		el.volume = 1;
		rec.gain.gain.value = Math.round(n * 100) / 100;
		this.levels.set(el, n);
		this.remember(n);
		return { level: n, ok: true, boosted: true };
	},
	step(delta) {
		if (!v) return null;
		return this.set(v, Math.round((this.level(v) + delta) * 100) / 100);
	},
	label(r) {
		if (!r) return '';
		const p = Math.round(r.level * 100);
		return p > 100 ? (p + '%' + T('（增强）')) : (p + '%');
	},
	/** 接管失败时给出具体原因，别再一律说「本站不支持」 */
	reasonText(x) {
		if (x === 'nosrc') return T('当前还没有音轨，先播放一下再调');
		if (x === 'cors') return T('跨域音轨，需在面板勾「跨域视频也尝试增强」后刷新');
		if (x === 'occupied') return T('播放器已占用音频，刷新后先点一下画面再调');
		if (x === 'noctx') return T('浏览器不支持 WebAudio');
		return T('本站暂不支持超过 100%');
	},
	// 换集/换源：站点自己没动过音量时，把本站记住的增强档贴回去
	applySaved(el) {
		const sv = this.saved();
		if (sv <= 1) return;
		// 关键：ctx 还没跑起来（还没被用户手势激活）时绝不能接管，否则元素声音走静默上下文 = 没声音
		if (!this.ctx || this.ctx.state !== 'running') return;
		if (Math.abs((el.volume || 1) - 1) > .01) return;
		this.set(el, sv);
	},
	menu() {
		const P = '【音量】';
		const self = this;
		gtPanel.register('loud', {
			title: '音量增强',
			tab: '音量',
			build(body) {
				const g = gtPanel;
				body.appendChild(g.row(T('增强到 100% 以上'), g.check(self.on(), on => {
					GM_setValue('gt_loud_on', on);
					g.render('loud');
				})));
				body.appendChild(g.row(T('增强上限（倍）'), g.num(self.cap(), 1, 6, val => {
					const n = Math.round(+val * 10) / 10;
					if (!isFinite(n) || n < 1 || n > 6) { alert(T('请输入 1–6 之间的数字')); g.render('loud'); return; }
					GM_setValue('gt_loud_cap', n);
					g.render('loud');
				}, 0.1)));
				body.appendChild(g.row(T('跨域视频也尝试增强'), g.check(self.force(), on => {
					GM_setValue('gt_loud_force', on);
					alert(T('切换后需刷新页面生效。\n跨域视频一旦被接管可能整段无声，且无法恢复（只能刷新页面）。'));
				})));
				body.appendChild(g.row(T('本站已记忆音量'), g.el('span', 'gt-fp-val', self.saved() + '×')));
				body.appendChild(g.btn(T('清除本站音量记忆'), () => {
					GM_setValue(self.siteKey(), 1);
					g.render('loud');
				}));
				body.appendChild(g.note(T('↑ / ↓ 每次调 10%；超过 100% 走 WebAudio，接管不可逆。')));
			}
		});
	},
};
/* 菜单收纳：原先只挂在插件菜单里的功能，统一进面板「其他」分区 */
const __gtMisc = [];
// label 传字符串或函数：传函数时每次渲染取值，切语言后按钮文字跟着变
function gtMisc(label, fn) { __gtMisc.push({ label: label, fn: fn }); }
// 备份 / 导入模块是独立的 IIFE，在守卫块之外，取不到本块里的 const；这里搭个桥
try { window.gtMisc = gtMisc; window.__gtMisc = __gtMisc; window.__gtT = T; } catch (e) {}
d.addEventListener('loadedmetadata', e => {
	const el = e.target;
	if (!el || el.tagName !== 'VIDEO') return;
	if (!loud.on()) return;
	loud.applySaved(el);
}, true);
// 首次点击页面（用户手势）时把本站记住的增强档贴回去。
// 必须等手势，不然 AudioContext 是 suspended，接管后等于静音。
d.addEventListener('pointerdown', () => {
	if (!loud.on() || !v) return;
	const sv = loud.saved();
	// v111.5.1：YouTube 桌面播放器常常先一步把视频元素的音频图占住，等你要增强时再接管就抛 InvalidStateError。
	// 趁第一次用户手势先把它接管成 1×（音量不变），之后按 ↑ 只是调 gain，不会再撞「已被占用」。
	const isYT = /(^|\.)youtube\.com$/i.test(location.hostname);
	if (isYT && !loud.nodes.get(v) && Math.abs((v.volume || 1) - 1) <= .01) {
		try { loud.pipe(v); } catch (e) {}
	}
	if (sv <= 1) return;
	if (!loud.nodes.get(v) && Math.abs((v.volume || 1) - 1) > .01) return;
	loud.set(v, sv);
}, true);

const adjustRate = n => {
	n += v.playbackRate;
	if (n < 0.1) v.playbackRate = .1;
	else if (n > 16) v.playbackRate = 16;
	else v.playbackRate = +n.toFixed(2);
};
const adjustVolume = n => {
	if (!v) return null;
	return loud.step(n);
};
const tipVol = r => {
	if (!r) return;
	tip('音量 ' + loud.label(r) + (r.ok ? '' : '（' + loud.reasonText(r.reason) + '）'));
};
// 纯 video 全屏时：若页面本身开了 controls，确保属性仍在（部分站点进全屏会清掉）
const nudgeNativeControls = () => {
	try {
		const fs = d.fullscreenElement || d.webkitFullscreenElement || d.mozFullScreenElement || d.msFullscreenElement;
		if (!fs) return;
		const vids = [];
		if (fs.nodeName && fs.nodeName.toUpperCase() === 'VIDEO') vids.push(fs);
		else if (fs.querySelectorAll) fs.querySelectorAll('video').forEach(x => vids.push(x));
		vids.forEach(vid => {
			if (!vid) return;
			// 仅当页面原本就打算用原生条（有 controls 属性或曾启用），且没有明显自定义控制壳时
			const parent = vid.parentElement;
			const hasCustom = parent && parent.querySelector && parent.querySelector(
				'.vjs-control-bar, .bpx-player-control-wrap, .xgplayer-controls, .dplayer-controller, .art-controls, .ytp-chrome-bottom, .plyr__controls, .iqp-player-control, .txp_controls'
			);
			if (hasCustom) return;
			if (vid.hasAttribute('controls') || vid.controls) {
				try { vid.controls = true; } catch (e) {}
			}
		});
	} catch (e) {}
};
try {
	['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange'].forEach(n => {
		d.addEventListener(n, () => setTimeout(nudgeNativeControls, 80), true);
	});
} catch (e) {}

const tipHost = () => {
	// 全屏时 body 不在可见树里，必须把提示挂进全屏元素。
	// 裸 <video> 全屏时浏览器通常只绘制 video 本身，父级/html 上的自定义节点不可见；
	// 因此默认 getFSHost 走容器全屏；此处对 VIDEO 全屏不再误挂不可见父级。
	try {
		const fs = d.fullscreenElement || d.webkitFullscreenElement || d.mozFullScreenElement || d.msFullscreenElement;
		if (fs) return fs;
		if (typeof tpGesture !== 'undefined' && tpGesture._vpFull && tpGesture._vpFull()) {
			return d.documentElement || by;
		}
	} catch (e) {}
	return by || d.documentElement;
};
const tip = (msg) => {
	if (!msg || !msg.length) return;
	try {
		const host = tipHost();
		if (!$msg || !$msg.get || !$msg.get(0)) {
			const tipEl = d.createElement('div');
			tipEl.setAttribute('data-gm-h5-tip', '1');
			tipEl.setAttribute('style', 'max-width:min(455px,90vw);min-width:120px;background:rgba(0,0,0,.78);color:#fff;padding:8px 14px;left:50%;top:18%;transform:translate(-50%,0);border-radius:10px;border:1px solid rgba(255,200,80,.65);text-align:center;font:600 15px/1.35 system-ui,sans-serif;position:fixed;z-index:2147483647;pointer-events:none;opacity:0;transition:opacity .15s ease;box-shadow:0 6px 20px rgba(0,0,0,.35)');
			$msg = $(tipEl);
		}
		const el = $msg.get(0);
		// 全屏元素是 <video> 时浏览器通常不绘制其子节点，提示不可见——直接放弃挂载
		if (host && host.nodeName && host.nodeName.toUpperCase() === 'VIDEO') {
			try { if (el && el.parentNode) el.parentNode.removeChild(el); } catch (e) {}
			return;
		}
		if (el && el.parentNode !== host) {
			try { host.appendChild(el); } catch (e) { try { (by || d.documentElement).appendChild(el); } catch (e2) {} }
		}
		// 优先用透明淡入（全屏可靠）；jQuery animate 在全屏容器里可能量不到高度
		$msg.stop(true, true).text(msg);
		el.style.opacity = '1';
		clearTimeout(el._gmTipTimer);
		el._gmTipTimer = setTimeout(() => { try { el.style.opacity = '0'; } catch (e) {} }, 1800);
	} catch (e) {
		// 无 jQuery 时的纯 DOM 兜底
		try {
			const host = tipHost();
			let el = d.querySelector('[data-gm-h5-tip="1"]');
			if (!el) {
				el = d.createElement('div');
				el.setAttribute('data-gm-h5-tip', '1');
				el.style.cssText = 'max-width:min(455px,90vw);background:rgba(0,0,0,.78);color:#fff;padding:8px 14px;left:50%;top:18%;transform:translate(-50%,0);border-radius:10px;border:1px solid rgba(255,200,80,.65);text-align:center;font:600 15px/1.35 system-ui;position:fixed;z-index:2147483647;pointer-events:none;opacity:0;transition:opacity .15s ease';
			}
			if (el.parentNode !== host) host.appendChild(el);
			el.textContent = msg;
			el.style.opacity = '1';
			clearTimeout(el._gmTipTimer);
			el._gmTipTimer = setTimeout(() => { el.style.opacity = '0'; }, 1800);
		} catch (e2) {}
	}
};
const u = getMainDomain(host);
const cfg = {
	isLive: !1,
	disableDBLClick: !1,
	isClickOnVideo: !1,
	multipleV: !1, //多视频页面
	isNumURL: !1 //网址数字分集
};
let bus;
try {
	bus = new Vue();
} catch (e) {
	console.error('[HTML5视频播放工具] Vue 未加载，快捷键等高级功能可能不可用。请检查 @require 网络。', e);
	// 简易事件总线兜底，避免后续 bus.$on 直接崩溃
	bus = {
		_ev: {},
		$on(ev, fn) { (this._ev[ev] = this._ev[ev] || []).push(fn); },
		$once(ev, fn) {
			const w = (...a) => { fn(...a); this.$off && this.$off(ev, w); };
			this.$on(ev, w);
		},
		$emit(ev, ...a) { (this._ev[ev] || []).forEach(f => { try { f(...a); } catch(e){} }); },
		$off(ev, fn) {
			if (!this._ev[ev]) return;
			this._ev[ev] = fn ? this._ev[ev].filter(x => x !== fn) : [];
		}
	};
}

// ========== 自动跳过同名剧集片头片尾 ==========
const skipIntroOutro = {
	storageKey: 'gm_h5_skip_map',
	enabledKey: 'gm_h5_skip_enabled',
	enabled: true,
	map: {}, // { seriesKey: { introEnd: number, outroStart: number } }
	lastSeries: '',
	skipping: false,
	threshold: 1.5, // 容差秒数

	init() {
		try {
			this.map = JSON.parse(GM_getValue(this.storageKey, '{}') || '{}');
		} catch (e) {
			this.map = {};
		}
		this.enabled = GM_getValue(this.enabledKey, true) !== false;
		const self = this;
		gtPanel.register('intro', {
			title: '片头片尾',
			tab: '片头片尾',
			build(body) {
				const g = gtPanel;
				const key = self.getSeriesKey();
				const rec = (key && self.map[key]) || null;
				body.appendChild(g.row(T('自动跳过'), g.check(self.enabled, on => {
					self.enabled = on;
					GM_setValue(self.enabledKey, on);
					g.render('intro');
				})));
				body.appendChild(g.row(T('当前剧集'), g.el('span', 'gt-fp-val', key || T('无法识别'))));
				const mkHms = (sec) => {
					const n = Math.max(0, Math.floor(Number(sec) || 0));
					return { h: Math.floor(n / 3600), m: Math.floor((n % 3600) / 60), s: n % 60 };
				};
				const mkHmsRow = (label, field, sec) => {
					const wrap = g.el('div', 'gt-fp-hms');
					const title = g.el('div', 'gt-fp-hms-lab', label);
					const row = g.el('div', 'gt-fp-hms-row');
					const p = mkHms(sec);
					const mkNum = (val, ph) => {
						const i = g.el('input');
						i.type = 'number';
						i.min = '0';
						i.step = '1';
						i.inputMode = 'numeric';
						i.placeholder = ph;
						i.value = sec > 0 ? String(val) : '';
						i.style.cssText = 'width:52px;text-align:center';
						return i;
					};
					const ih = mkNum(p.h, '0'), im = mkNum(p.m, '0'), is = mkNum(p.s, '0');
					const unit = (t) => { const s = g.el('span', 'gt-fp-hms-u', t); return s; };
					[ih, unit(T('时') || '时'), im, unit(T('分') || '分'), is, unit(T('秒') || '秒')].forEach(el => row.appendChild(el));
					const commit = () => {
						const empty = [ih, im, is].every(el => String(el.value || '').trim() === '');
						if (empty) { self.setTime(field, ''); g.render('intro'); return; }
						let h = Number(ih.value), m = Number(im.value), s = Number(is.value);
						if (![h, m, s].every(n => isFinite(n) && n >= 0)) {
							alert(T('时间格式不对，请填 mm:ss、h:mm:ss 或秒数'));
							return;
						}
						const total = Math.floor(h) * 3600 + Math.floor(m) * 60 + Math.floor(s);
						if (self.setTime(field, String(total))) g.render('intro');
					};
					[ih, im, is].forEach(el => {
						el.addEventListener('change', commit);
						el.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); commit(); } });
					});
					wrap.appendChild(title);
					wrap.appendChild(row);
					return wrap;
				};
				body.appendChild(mkHmsRow(T('片头结束'), 'introEnd', rec && rec.introEnd));
				body.appendChild(mkHmsRow(T('片尾开始'), 'outroStart', rec && rec.outroStart));
				body.appendChild(g.btn(T('标记片头结束（当前时间）'), () => { self.markIntroEnd(); g.render('intro'); }));
				body.appendChild(g.btn(T('标记片尾开始（当前时间）'), () => { self.markOutroStart(); g.render('intro'); }));
				body.appendChild(g.btn(T('清除当前剧集记录'), () => { self.clearCurrent(); g.render('intro'); }));
				body.appendChild(g.btn(T('查看 / 管理全部记录'), () => self.showManage()));
				body.appendChild(g.note(T('片头/片尾分两行填写时·分·秒；也可快捷键 Shift+[ 片头、Shift+] 片尾。') + ' ' + T('标记后播放同名剧集自动跳过；记录按剧集名保存。')));
			}
		});
		// Shift+[ 片头 / Shift+] 片尾：弹出时分秒输入
		try {
			actList.set(219 + 1024, () => self.openQuickEdit('introEnd'));
			actList.set(221 + 1024, () => self.openQuickEdit('outroStart'));
		} catch (e) {}
	},

	// 从页面标题提取剧集名（去掉集数、网站名等噪音）
	getSeriesKey() {
		let title = (d.title || '').trim();
		if (!title) return '';
		// 去掉常见后缀
		title = title
			.replace(/\s*[-_|｜]\s*.*(哔哩哔哩|bilibili|优酷|爱奇艺|腾讯视频|芒果TV|搜狐|YouTube|网易|抖音).*$/i, '')
			.replace(/\s*[-_|｜]\s*.*$/, '') // 去掉后面网站名
			.replace(/第\s*\d+\s*[集话期章回]/g, '')
			.replace(/EP?\s*\d+/gi, '')
			.replace(/S\d+E\d+/gi, '')
			.replace(/\d+\s*[集话期]/g, '')
			.replace(/[\[\(（].*?[\]\)）]/g, '')
			.replace(/\s+/g, ' ')
			.trim();
		// 若太短则用原始标题前半部分
		if (title.length < 2) {
			title = (d.title || '').split(/[-_|｜]/)[0].trim();
		}
		return title.slice(0, 80);
	},

	getRecord() {
		const key = this.getSeriesKey();
		if (!key) return null;
		return this.map[key] || null;
	},

	save() {
		GM_setValue(this.storageKey, JSON.stringify(this.map));
	},

	// 秒数 → 面板显示用时间（m:ss / h:mm:ss）
	timeText(sec) {
		if (sec == null || !isFinite(Number(sec)) || Number(sec) <= 0) return '';
		const t = Math.floor(Number(sec));
		const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), ss = t % 60;
		const p = n => (n < 10 ? '0' + n : '' + n);
		return h > 0 ? h + ':' + p(m) + ':' + p(ss) : m + ':' + p(ss);
	},

	// 面板输入 → 秒：支持 mm:ss、h:mm:ss、纯秒数
	parseTime(str) {
		const t = String(str == null ? '' : str).trim();
		if (!t) return NaN;
		if (/^\d+(\.\d+)?$/.test(t)) return Number(t);
		const parts = t.split(':');
		if (parts.length < 2 || parts.length > 3) return NaN;
		let sec = 0;
		for (const p of parts) {
			if (!/^\d+(\.\d+)?$/.test(p)) return NaN;
			sec = sec * 60 + Number(p);
		}
		return sec;
	},

	// 手动设置 / 清除某一项（field: introEnd | outroStart），返回是否成功
	setTime(field, raw) {
		const key = this.getSeriesKey();
		if (!key) {
			alert(T('无法识别剧集名称（页面标题为空）'));
			return false;
		}
		const txt = String(raw == null ? '' : raw).trim();
		if (!this.map[key]) this.map[key] = {};
		if (!txt) {
			delete this.map[key][field];
			if (!Object.keys(this.map[key]).length) delete this.map[key];
			this.save();
			return true;
		}
		let sec = this.parseTime(txt);
		if (!isFinite(sec) || sec < 0) {
			alert(T('时间格式不对，请填 mm:ss、h:mm:ss 或秒数'));
			return false;
		}
		sec = Math.round(sec * 10) / 10;
		this.map[key][field] = sec;
		this.save();
		return true;
	},

	openQuickEdit(field) {
		// field: introEnd | outroStart —— Shift+[ / ] 快捷输入
		try {
			const old = document.getElementById('gt-h5-skip-pop');
			if (old) old.remove();
		} catch (e) {}
		const key = this.getSeriesKey();
		const rec = (key && this.map[key]) || {};
		const cur = Math.max(0, Math.floor(Number(rec[field]) || 0));
		const h0 = Math.floor(cur / 3600), m0 = Math.floor((cur % 3600) / 60), s0 = cur % 60;
		const title = field === 'introEnd' ? T('片头结束') : T('片尾开始');
		const pop = document.createElement('div');
		pop.id = 'gt-h5-skip-pop';
		pop.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);';
		const box = document.createElement('div');
		box.style.cssText = 'min-width:280px;max-width:92vw;background:#16161f;border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:14px;color:#eee;font:13px/1.4 system-ui;box-shadow:0 12px 40px rgba(0,0,0,.5);';
		const inpCss = 'width:56px;text-align:center;background:#101018;color:#eae9f2;border:1px solid rgba(255,255,255,.18);border-radius:7px;padding:6px 4px;font:14px system-ui;';
		box.innerHTML =
			'<div style="font-weight:700;margin-bottom:10px;">' + title + '</div>' +
			'<div style="display:flex;gap:6px;align-items:center;justify-content:center;margin-bottom:12px;">' +
			'<input type="number" data-h min="0" step="1" style="' + inpCss + '" value="' + h0 + '"><span style="opacity:.7">' + T('时') + '</span>' +
			'<input type="number" data-m min="0" step="1" style="' + inpCss + '" value="' + m0 + '"><span style="opacity:.7">' + T('分') + '</span>' +
			'<input type="number" data-s min="0" step="1" style="' + inpCss + '" value="' + s0 + '"><span style="opacity:.7">' + T('秒') + '</span></div>' +
			'<div style="display:flex;gap:8px;">' +
			'<button type="button" data-a="clear" style="flex:1;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#eee;cursor:pointer;">' + T('清除') + '</button>' +
			'<button type="button" data-a="save" style="flex:1.3;padding:8px;border-radius:8px;border:0;background:#7c3aed;color:#fff;font-weight:700;cursor:pointer;">' + T('保存') + '</button>' +
			'<button type="button" data-a="close" style="flex:.8;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#eee;cursor:pointer;">✕</button></div>';
		pop.appendChild(box);
		(document.body || document.documentElement).appendChild(pop);
		const close = () => { try { pop.remove(); } catch (e) {} };
		pop.addEventListener('click', e => { if (e.target === pop) close(); });
		const readSec = () => {
			let h = Number(box.querySelector('[data-h]').value);
			let m = Number(box.querySelector('[data-m]').value);
			let s = Number(box.querySelector('[data-s]').value);
			if (![h, m, s].every(n => isFinite(n) && n >= 0)) return NaN;
			return Math.floor(h) * 3600 + Math.floor(m) * 60 + Math.floor(s);
		};
		const self = this;
		box.querySelector('[data-a="close"]').addEventListener('click', e => { e.preventDefault(); close(); });
		box.querySelector('[data-a="clear"]').addEventListener('click', e => {
			e.preventDefault();
			self.setTime(field, '');
			close();
		});
		box.querySelector('[data-a="save"]').addEventListener('click', e => {
			e.preventDefault();
			const sec = readSec();
			if (isNaN(sec)) { alert(T('时间格式不对，请填 mm:ss、h:mm:ss 或秒数')); return; }
			self.setTime(field, sec <= 0 ? '' : String(sec));
			close();
		});
		try { setTimeout(() => { const el = box.querySelector('[data-m]'); if (el) { el.focus(); el.select(); } }, 50); } catch (e) {}
	},

	markIntroEnd() {
		const vid = (typeof v !== 'undefined' && v) || document.querySelector('video');
		if (!vid || !isFinite(vid.currentTime)) {
			alert(T('未检测到正在播放的视频'));
			return;
		}
		const key = this.getSeriesKey();
		if (!key) {
			alert(T('无法识别剧集名称（页面标题为空）'));
			return;
		}
		if (!this.map[key]) this.map[key] = {};
		this.map[key].introEnd = Math.round(vid.currentTime * 10) / 10;
		this.save();
		alert(T('已为「{k}」标记片头结束：{v} 秒\n播放同名剧集时将自动跳过片头。', { k: key, v: this.map[key].introEnd }));
	},

	markOutroStart() {
		const vid = (typeof v !== 'undefined' && v) || document.querySelector('video');
		if (!vid || !isFinite(vid.currentTime)) {
			alert(T('未检测到正在播放的视频'));
			return;
		}
		const key = this.getSeriesKey();
		if (!key) {
			alert(T('无法识别剧集名称（页面标题为空）'));
			return;
		}
		if (!this.map[key]) this.map[key] = {};
		this.map[key].outroStart = Math.round(vid.currentTime * 10) / 10;
		this.save();
		alert(T('已为「{k}」标记片尾开始：{v} 秒\n播放同名剧集接近片尾时将自动跳过。', { k: key, v: this.map[key].outroStart }));
	},

	clearCurrent() {
		const key = this.getSeriesKey();
		if (!key || !this.map[key]) {
			alert(T('当前剧集没有跳过记录'));
			return;
		}
		delete this.map[key];
		this.save();
		alert(T('已清除「{k}」的跳过记录', { k: key }));
	},

	toggle() {
		this.enabled = !this.enabled;
		GM_setValue(this.enabledKey, this.enabled);
		alert(this.enabled ? T('自动跳过片头片尾已开启') : T('自动跳过片头片尾已关闭'));
		// 刷新菜单文字较难，提示用户重新打开菜单即可
	},

	showManage() {
		const keys = Object.keys(this.map);
		if (!keys.length) {
			alert(T('暂无任何剧集跳过记录\n\n使用方法：\n1. 播放到片头结束位置，点菜单「标记片头结束」\n2. 播放到片尾开始位置，点菜单「标记片尾开始」\n3. 之后播放同名剧集会自动跳过'));
			return;
		}
		let msg = T('已保存的跳过记录：\n\n');
		keys.forEach(k => {
			const r = this.map[k];
			msg += T('【{k}】\n  片头结束: {a} 秒\n  片尾开始: {b} 秒\n\n', { k: k, a: r.introEnd != null ? r.introEnd : T('未设置'), b: r.outroStart != null ? r.outroStart : T('未设置') });
		});
		msg += T('（清除请用「清除当前剧集跳过记录」）');
		alert(msg);
	},

	// 在视频 timeupdate 时调用
	onTimeUpdate() {
		const vid = (typeof v !== 'undefined' && v) || null;
		if (!this.enabled || !vid || this.skipping) return;
		if (typeof cfg !== 'undefined' && cfg.isLive) return;
		const rec = this.getRecord();
		if (!rec) return;

		const t = vid.currentTime;
		const dur = vid.duration;

		// 跳过片头
		if (typeof rec.introEnd === 'number' && rec.introEnd > 3 && t > 0.3 && t < rec.introEnd - this.threshold) {
			this.skipping = true;
			try { vid.currentTime = rec.introEnd; } catch (e) {}
			setTimeout(() => { this.skipping = false; }, 800);
			return;
		}

		// 跳过片尾
		if (typeof rec.outroStart === 'number' && isFinite(dur) && dur > 60 &&
			t >= rec.outroStart && t < dur - 2) {
			this.skipping = true;
			try {
				if (typeof cfg !== 'undefined' && cfg.btnNext && typeof doClick === 'function') {
					doClick(cfg.btnNext);
				} else if (typeof cfg !== 'undefined' && cfg.isNumURL && typeof goNextMV === 'function') {
					goNextMV();
				} else {
					vid.currentTime = dur - 0.5;
				}
			} catch (e) {}
			setTimeout(() => { this.skipping = false; }, 1500);
		}
	},

	bind(video) {
		if (!video || video._gmSkipBound) return;
		video._gmSkipBound = true;
		video.addEventListener('timeupdate', () => this.onTimeUpdate());
		// 切换视频后重新检查
		video.addEventListener('loadedmetadata', () => {
			this.skipping = false;
			// 若已有记录且当前位置在片头内，立即跳
			setTimeout(() => this.onTimeUpdate(), 300);
		});
	}
};

if (window.onurlchange === void 0) {
	history.pushState = ( f => function pushState(){
		const ret = f.apply(this, arguments);
		window.dispatchEvent(new Event('pushstate'));
		window.dispatchEvent(new Event('urlchange'));
		return ret;
	})(history.pushState);

	history.replaceState = ( f => function replaceState(){
		const ret = f.apply(this, arguments);
		window.dispatchEvent(new Event('replacestate'));
		window.dispatchEvent(new Event('urlchange'));
		return ret;
	})(history.replaceState);

	window.addEventListener('popstate',()=>{
		window.dispatchEvent(new Event('urlchange'))
	});
};

// 原生全屏只会渲染「全屏元素及其子节点」，页面其余部分全部隐藏。
// 因此如果直接对 <video> 请求全屏，挂在视频旁边的叠加层（时间条、字幕等兄弟节点）
// 会被一起裁掉——表现为「回车全屏后时间不显示」。
// 这里在与「视频 + 叠加层」同属一个容器的场景下，改为对该父容器全屏，让叠加层继续可见。
const getFSHost = video => {
	const parent = video && video.parentElement;
	if (!parent || parent === d.body || parent === d.documentElement) return video;
	// 开关打开时一律对 <video> 全屏（代价：贴边条/提示/片头片尾线在全屏树外不可见）
	try { if (GM_getValue('gt_fs_video_target', false) === true) return video; } catch (e) {}
	// v111.5.1.15.3：容器优先（实测对裸 video 全屏往往唤不出原生条；贴边条靠「全屏让位」露原生条）。
	// 收紧 shell 判定：去掉裸 "video|player|html5"，避免 video-container 等布局壳被误判后全屏裁掉站点控件。
	try {
		const cn = String(parent.className || '');
		// 避免裸 .controls（页面侧栏/表单也常见）；优先播放器库控制条与明确命名
		const hasBar = parent.querySelector && parent.querySelector(
			'.timer, .vjs-control-bar, .bpx-player-control-wrap, .xgplayer-controls, ' +
			'.dplayer-controller, .art-controls, .ytp-chrome-bottom, .plyr__controls, .prism-controlbar, ' +
			'.iqp-player-control, .txp_controls, .controls_bar, .xg-controls, .art-bottom, ' +
			'.bilibili-player-video-control, .bpx-player-control-entity, .control-bar, .player-controls'
		);
		if (hasBar) return parent;
		// 明确的播放器壳类名（库前缀 / 完整名），不匹配泛化的 "video-*" 布局类
		const knownShell = /html5-video-player|xgplayer|dplayer|artplayer|video-js|\bvjs-|bpx-player|\bplyr\b|prism-player|jwplayer|mux-player|MacPlayer|mod-player|ykPlayer|txp_player|iqp-player|h5player|mui-player|mgtv-player|kui-player|\bplayer-container\b|\bplayer-wrapper\b|\bplayer-box\b/i.test(cn)
			|| /(?:^|\s)(?:xgplayer|dplayer|artplayer|bpx|plyr|prism|jwplayer|txp_|iqp-)[\w-]*/i.test(cn);
		if (knownShell) return parent;
		const pr = parent.getBoundingClientRect();
		const vr = video.getBoundingClientRect();
		// 父级与视频几乎同尺寸且有多个子节点 → 播放器框（画面+控件/叠加层）
		if (pr.width >= vr.width - 4 && pr.height >= vr.height - 4 && pr.width > 80 && pr.height > 80 && parent.childElementCount > 1) {
			// 父级远大于视频时更像页面布局壳，仍对 video 全屏
			if (pr.width <= vr.width * 1.2 && pr.height <= vr.height * 1.35) return parent;
		}
	} catch (e) {}
	try { if (parent.querySelector && parent.querySelector('.timer')) return parent; } catch (e) {}
	return video;
};

class FullScreen {
	constructor(e) {
		this.el = e;
		let fn = d.exitFullscreen || d.webkitExitFullscreen || d.mozCancelFullScreen || d.msExitFullscreen || noopFn;
		this.exit = fn.bind(d);
		this._bindEnter(e);
	}
	_bindEnter(e) {
		this.el = e;
		const fn = e && (e.requestFullscreen || e.webkitRequestFullScreen || e.mozRequestFullScreen || e.msRequestFullScreen);
		this.enter = fn ? fn.bind(e) : noopFn;
	}
	static isFull() {
		return !!(d.fullscreen || d.webkitIsFullScreen || d.mozFullScreen ||
		d.fullscreenElement || d.webkitFullscreenElement || d.mozFullScreenElement || d.msFullscreenElement);
	}
	toggle() {
		if (FullScreen.isFull()) {
			this.exit();
			return;
		}
		// 宿主可能已换节点（SPA / 切集）；进入前尽量用当前视频重算
		try {
			if (!this.el || !this.el.isConnected) {
				const host = (typeof getFSHost === 'function' && v) ? getFSHost(v) : v;
				if (host) this._bindEnter(host);
			}
		} catch (e) {}
		this.enter();
	}
}

//万能网页全屏, 参考了：https://github.com/gooyie/ykh5p
class FullPage {
	constructor(container) {
		this._isFull = !1;
		this.container = container || FullPage.getPlayerContainer(v);
		GM_addStyle(
			`.gm-fp-body .gm-fp-zTop {
				position: relative !important;
				z-index: 2147483646 !important;
			}
			.gm-fp-wrapper, .gm-fp-body{ overflow:hidden !important; }
			.gm-fp-wrapper .gm-fp-innerBox {
				width: 100% !important;
				height: 100% !important;
			}
			.gm-fp-wrapper {
				display: block !important;
				position: fixed !important;
				width: 100% !important;
				height: 100% !important;
				padding: 0 !important;
				margin: 0 !important;
				top: 0 !important;
				left: 0 !important;
				background: #000 !important;
				z-index: 2147483646 !important;
			}`
		);
	}
	static getPlayerContainer(video) {
		let e = video, p = e.parentNode;
		const { clientWidth: wid, clientHeight: h } = e;
		do {
			e = p;
			p = e.parentNode;
		} while (p && p !== by && p.clientWidth-wid < 5 && p.clientHeight-h < 5);
		//e 为返回值，在此之后不能变了
		// while (p !== by) p = p.parentNode || p.host;
		return e;
	}
	static isFull(e) {
		return w.innerWidth - e.clientWidth < 5 && w.innerHeight - e.clientHeight < 5;
	}
	toggle() {
		// assert(this.container);
		if (!this.container.contains(v)) this.container = FullPage.getPlayerContainer(v);
		bus.$emit('switchFP', !this._isFull);
		by.classList.toggle('gm-fp-body');
		let e = v;
		while (e && e != this.container) {
			e.classList.toggle('gm-fp-innerBox');
			e = e.parentNode;
		}
		if (!e) e = this.container;
		e.classList.toggle('gm-fp-wrapper');
		e = e.parentNode;
		while (e && e.nodeType === 1 && e != by) { // 容器就是 body 时 e 会走到 html/document，需判空并只处理元素节点
			e.classList.toggle('gm-fp-zTop');
			e = e.parentNode;
		}
		this._isFull = !this._isFull;
	}
}

const cacheMV = {
	check() {
		const buf = v.buffered;
		const i = buf.length - 1;
		if (i < 0) { this.iEnd = 0; return false; } // 缓冲区间为空时避免 buf.end(-1) 抛错
		this.iEnd = buf.end(i);
		return this.mode ? this.iEnd > v.duration -55 : buf.start(0) >= this.playPos || this.iEnd > v.duration -55;
	},
	finish() {
		v.removeEventListener('canplaythrough', this.onChache);
		v.currentTime = this.playPos;
		this.cached = !1;
		setTimeout(_ => v.pause(), 33);
		HTMLMediaElement.prototype.play = this.rawPlay;
	},
	onChache() {
		if (!this.cached) return;
		if (this.check()) this.finish();
		else {
			v.currentTime = this.iEnd;
			v.pause();
		}
	},
	exec() {
		if (cfg.isLive || !v) return;
		this.mode = confirm(MSG.cacheStoringConfirm);
		//开始缓存
		this.cached = true;
		v.pause();
		this.rawPlay = HTMLMediaElement.prototype.play;
		HTMLMediaElement.prototype.play = () => new Promise(noopFn);
		this.playPos = v.currentTime;
		v.addEventListener('canplaythrough', this.onChache);
		this.check();
		v.currentTime = this.iEnd;
	}
};
cacheMV.onChache = cacheMV.onChache.bind(cacheMV);

const actList = new Map();
actList.set(90, _ => { //按键Z: 切换加速状态
	if (v.playbackRate == 1 || v.playbackRate == 0) {
		v.playbackRate = +localStorage.mvPlayRate || 1.3;
	} else {
		// localStorage.mvPlayRate = v.playbackRate;
		v.playbackRate = 1;
	}
})
.set(88, adjustRate.bind(null, -0.1)) //按键X
.set(67, adjustRate.bind(null, 0.1)) //按键C
.set(40, () => tipVol(adjustVolume(-0.1))) //↓　降音量
.set(38, () => tipVol(adjustVolume(0.1))) //↑　加音量
.set(37, _ => {v.currentTime -= 5}) //按键←
.set(37+1024, _ => {v.currentTime -= 20}) //按键shift+←
.set(39, _ => {v.currentTime += 5}) //按键→
.set(39+1024, _ => {v.currentTime += 20}) //按键shift+→
.set(68, _ => {v.currentTime -= 0.03;v.pause()}) //按键D：上一帧
.set(70, _ => {v.currentTime += 0.03;v.pause()}) //按键F：下一帧
.set(32, _ => togglePlay()) //按键space
.set(13, _ => {	//回车键。 全屏
	_fs ? _fs.toggle() : clickDualButton(cfg.btnFS);
})
.set(13+1024, _ => {//web全屏
	self != top ? top.postMessage({id: 'gm-h5-toggle-iframeWebFull'}, '*')
	: _fp ? _fp.toggle() : clickDualButton(cfg.btnFP);
})
.set(27+1024, noopFn)	//忽略按键shift + esc
.set(27, ev => {	//按键esc
	if (FullScreen.isFull()) {
		_fs ? _fs.exit() : clickDualButton(cfg.btnFS);
	} else if (self != top) {
		top.postMessage({id: 'gm-h5-is-iframeWebFull'}, '*');
	} else if (FullPage.isFull(v)) {
		_fp ? _fp.toggle() : clickDualButton(cfg.btnFP);
	}
})
.set(73, _ => { //按键I：画中画模式
	if (!d.pictureInPictureElement) {
		v.requestPictureInPicture().catch(err => {
			alert(MSG.cantOpenPIP + err)
		});
	} else {
		d.exitPictureInPicture().catch(err => {
			alert(MSG.cantExitPIP + err)
		});
	}
})
.set(80, _ => { //按键P：截图
	const canvas = d.createElement('canvas');
	canvas.width = v.videoWidth;
	canvas.height = v.videoHeight;
	canvas.getContext('2d').drawImage(v, 0, 0, canvas.width, canvas.height);

	canvas.toBlob(async(blob) => {
		const dataURL = URL.createObjectURL(blob);
		const link = d.createElement('a');
		link.onclick = ev => {ev.stopPropagation()};
		link.href = dataURL;
		link.download = Date.now().toString(36) +'.png';
		link.style.display = 'none';
		d.body.appendChild(link);
		link.click();
		link.remove();
		await sleep(500);
		URL.revokeObjectURL(dataURL);
	});
})
.set(77, _ => {// M 缓存视频
	cacheMV.cached ? cacheMV.finish() : cacheMV.exec();
})
.set(78, _ => {// N 下一集
	if (self != top) top.postMessage({id: 'gm-h5-play-next'}, '*');
	else if (cfg.btnNext) doClick(cfg.btnNext);
	else if (cfg.isNumURL) goNextMV();
});

// ========== 常用快捷键扩展 ==========
const togglePlay = () => {
	if (cfg.btnPlay) clickDualButton(cfg.btnPlay);
	else v.paused ? v.play() : v.pause();
};
actList.set(75, togglePlay); // K：播放 / 暂停
actList.set(74, () => { // J：快退 10 秒
	if (cfg.isLive || !isFinite(v.duration)) return;
	v.currentTime = Math.max(0, v.currentTime - 10);
	tip('-10' + MSG.helpSecond);
});
actList.set(76, () => { // L：快进 10 秒
	if (cfg.isLive || !isFinite(v.duration)) return;
	v.currentTime = Math.min(v.duration, v.currentTime + 10);
	tip('+10' + MSG.helpSecond);
});
actList.set(87, () => actList.get(1037)()); // W：网页全屏
actList.set(82, () => { // R：速度重置为 1.0
	v.playbackRate = 1;
	try { localStorage.mvPlayRate = 1; } catch (e) {}
	tip(MSG.speedReset);
});
actList.set(81, () => { // Q：静音切换
	v.muted = !v.muted;
	tip(v.muted ? MSG.muted : MSG.unmuted);
});
actList.set(72, () => helpPanel.toggle()); // H：快捷键面板
actList.set(188, () => { v.currentTime -= 0.03; v.pause(); }); // ,：上一帧
actList.set(190, () => { v.currentTime += 0.03; v.pause(); }); // .：下一帧
for (let i = 0; i < 10; i++) { // 1–9 跳到 10%–90%，0 回到开头
	const jump = () => {
		if (cfg.isLive || !isFinite(v.duration)) return;
		v.currentTime = i === 0 ? 0 : v.duration * i / 10;
		tip(i === 0 ? MSG.toStart : i * 10 + '%');
	};
	actList.set(48 + i, jump);
	actList.set(96 + i, jump);
}

// ========== 全屏触摸板手势（电脑版） ==========
// 触控板双指在浏览器里表现为 wheel 事件：左右滑 = deltaX，上下滑 = deltaY，
// 捏合 / 张开 = ctrlKey + deltaY。只有处于全屏（原生全屏或本脚本网页全屏）时接管，
// 非全屏一律放行，避免影响页面正常滚动。
const tpGesture = {
	enableKey: 'gm_h5_tp_gesture',
	seekKey: 'gm_h5_tp_seek_step',
	enabled: true,
	seekStep: 5,
	accX: 0, accY: 0, accP: 0,
	hudEl: null, hudTimer: 0, idleTimer: 0, _bound: false, _done: new WeakSet(),
	txt: {
		zh: {sec: '秒', vol: '音量', rate: '倍速', live: '直播不支持拖动进度'},
		en: {sec: 's', vol: 'Volume', rate: 'Speed', live: 'Seeking is unavailable for live streams'},
		fr: {sec: 's', vol: 'Volume', rate: 'Vitesse', live: 'Le déplacement n\'est pas disponible en direct'}
	},
	t() { return this.txt[LK] || this.txt.en; },
	fmt(s) {
		if (!isFinite(s) || s < 0) s = 0;
		s = Math.floor(s);
		const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
		const p = n => (n < 10 ? '0' : '') + n;
		return h ? h + ':' + p(m) + ':' + p(sec) : p(m) + ':' + p(sec);
	},
	// 全屏时 document.body 不在渲染树里，tip() 挂在 body 上会看不到，改为挂进全屏元素
	hud(msg) {
		try {
			if (!msg) return;
			const host = (typeof tipHost === 'function') ? tipHost()
				: (() => {
					const fsEl = d.fullscreenElement || d.webkitFullscreenElement || d.mozFullScreenElement;
					return fsEl && fsEl.nodeName !== 'VIDEO' ? fsEl
						: ((v && this._vpFull()) || !by ? (d.documentElement || by) : by);
				})();
			if (!this.hudEl) {
				this.hudEl = d.createElement('div');
				this.hudEl.setAttribute('data-gm-h5-hud', '1');
				this.hudEl.style.cssText = 'position:fixed;left:50%;top:12%;transform:translateX(-50%);' +
					'z-index:2147483647;padding:8px 16px;border-radius:10px;background:rgba(0,0,0,.72);' +
					'color:#fff;font:600 17px/1.4 system-ui,-apple-system,"Microsoft YaHei",sans-serif;' +
					'text-align:center;white-space:nowrap;pointer-events:none;opacity:0;' +
					'transition:opacity .18s ease;box-shadow:0 4px 18px rgba(0,0,0,.35)';
			}
			if (this.hudEl.parentNode !== host) host.appendChild(this.hudEl);
			this.hudEl.textContent = msg;
			this.hudEl.style.opacity = '1';
			clearTimeout(this.hudTimer);
			this.hudTimer = setTimeout(() => { if (this.hudEl) this.hudEl.style.opacity = '0'; }, 950);
		} catch (e) {}
	},
	init() {
		this.enabled = GM_getValue(this.enableKey, true) !== false;
		this.seekStep = Math.min(60, Math.max(1, Math.round(+GM_getValue(this.seekKey, 5)) || 5));
		try {
			gtMisc(() => (this.enabled ? '√  ' : '') + T('【触摸板】全屏手势总开关（当前:{s}）', { s: this.enabled ? T('开') : T('关') }), () => {
				GM_setValue(this.enableKey, !this.enabled);
				location.reload();
			});
			gtMisc(() => T('【触摸板】左右滑动快进/快退步长（当前 {n} 秒/档）', { n: this.seekStep }), () => {
				const s = prompt(T('双指左右滑动时，每档快进/快退多少秒？（1-60）'), String(this.seekStep));
				if (s === null) return;
				const n = Math.round(+s);
				if (!isFinite(n) || n < 1 || n > 60) { alert(T('请输入 1-60 之间的整数')); return; }
				GM_setValue(this.seekKey, n);
				this.seekStep = n;
				alert(T('已设为 {n} 秒/档，已立即生效', { n: n }));
			});
		} catch (e) { console.error('[触摸板手势] 菜单注册失败', e); }
		this.bind();
	},
	// 播放器是否铺满视口（用于识别站点自带的「网页全屏」，它不产生 fullscreenElement）
	_vpFull() {
		try {
			if (!v) return false;
			const r = v.getBoundingClientRect();
			const vw = d.documentElement.clientWidth || w.innerWidth || 0;
			const vh = d.documentElement.clientHeight || w.innerHeight || 0;
			return vw > 200 && vh > 150 && r.width >= vw - 6 && r.height >= vh - 6 && r.top <= 6;
		} catch (e) { return false; }
	},
	isFS() {
		try {
			if (FullScreen.isFull()) return true;
			if (v && _fp && FullPage.isFull(v)) return true;
			// 站点自带的「网页全屏」不走脚本的 _fp（有自己的按钮时 _fp 恒为 null），这里直接量尺寸：
			// 播放器铺满视口就当全屏，触摸板手势照常接管，避免在爱奇艺/优酷/腾讯这类站点上整站失灵
			return this._vpFull();
		} catch (e) { /* ignore */ }
		return false;
	},
	bind() {
		if (this._bound) return;
		this._bound = true;
		// 挂 window 捕获阶段：站点在 document 或播放器上 stopPropagation，触摸板的 wheel 也先到我们这里
		w.addEventListener('wheel', (ev) => this.onWheel(ev), { capture: true, passive: false });
		['fullscreenchange', 'webkitfullscreenchange'].forEach(n =>
			d.addEventListener(n, () => this.reset(), true));
	},
	reset() { this.accX = this.accY = this.accP = 0; clearTimeout(this.idleTimer); },
	// 手势停一下就把累积量清零：慢慢滑也不会把上一段的位移攒到下一段，避免「滑了没反应 / 突然跳一大段」
	touch() {
		clearTimeout(this.idleTimer);
		this.idleTimer = setTimeout(() => { this.accX = this.accY = this.accP = 0; }, 260);
	},
	onWheel(e) {
		if (!this.enabled || !v) return;
		if (!this.isFS()) return;
		if (this._done.has(e)) return; // 同一次滚动被多次绑定重复收到时只处理一次
		this._done.add(e);
		const t = e.target;
		if (t && t.closest) {
			if (helpPanel.el && helpPanel.el.contains(t)) return;
			if (gtPanel.host && gtPanel.host.contains(t)) return;
			if (t.closest('[data-gm-h5-hud]')) return;
		}
		if (t && t.nodeName && /INPUT|TEXTAREA|SELECT/.test(t.nodeName)) return;
		let dx = e.deltaX || 0, dy = e.deltaY || 0;
		const mul = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1;
		dx *= mul; dy *= mul;
		if (!dx && !dy) return;
		const txt = this.t();
		this.touch();
		if (e.ctrlKey) { // 双指捏合 / 张开 → 倍速
			this.accP += dy;
			if (Math.abs(this.accP) >= 30) {
				const up = this.accP < 0; // 张开（放大）= 加速
				this.accP = 0;
				adjustRate(up ? 0.1 : -0.1);
				this.hud(txt.rate + ' ' + v.playbackRate.toFixed(2) + '×');
			}
		} else if (Math.abs(dx) > Math.abs(dy) * 1.2) { // 左右滑 → 进度
			this.accX += dx;
			if (Math.abs(this.accX) >= 70) {
				const fwd = this.accX > 0;
				this.accX = 0;
				// 时长未就绪（直播 / 还没加载完）只提示，不再整段吞掉手势
				if (cfg.isLive || !isFinite(v.duration) || !(v.duration > 0)) this.hud(txt.live);
				else {
					const to = Math.max(0, Math.min(v.duration, v.currentTime + (fwd ? this.seekStep : -this.seekStep)));
					v.currentTime = to;
					this.hud((fwd ? '+' : '-') + this.seekStep + txt.sec + '  ' +
						this.fmt(to) + ' / ' + this.fmt(v.duration));
				}
			}
		} else { // 上下滑 → 音量
			this.accY += dy;
			if (Math.abs(this.accY) >= 45) {
				const up = this.accY < 0; // 上滑 = 加音量
				this.accY = 0;
				if (v.muted && up) v.muted = false;
				const vr = adjustVolume(up ? 0.05 : -0.05);
				this.hud(txt.vol + ' ' + loud.label(vr));
			}
		}
		e.preventDefault();
		if (e.stopImmediatePropagation) e.stopImmediatePropagation();
	}
};

const app = {

	rawProps: new Map(),
	shellEvent() {
		const fn = ev => {
			if (ev.target.closest('svg,img,button')) return;
			ev.stopPropagation(); // preventDefault
			ev.stopImmediatePropagation();
			this.checkUI();
			actList.get(1037)(); //web全屏
		};
		const e = cfg.isClickOnVideo ? v : cfg.mvShell;
		e.addEventListener('mousedown', ev => {
			if (1 == ev.button) {
				ev.preventDefault();
				ev.stopPropagation();
				ev.stopImmediatePropagation();
				if (!cfg.isLive) {
					actList.has(39) ? actList.get(39)() : v.currentTime += 5;
				}
			}
		});
		!cfg.disableDBLClick && e.addEventListener('dblclick', fn);
	},
	setShell() {
		const e = this.getDPlayer() || this.getArtplayer() || this.getVjsPlayer() ||
			(cfg.shellCSS && q(cfg.shellCSS)) ||
			(top != self ? by : FullPage.getPlayerContainer(v));
		if (e && cfg.mvShell !== e) {
			cfg.mvShell = e;
			this.shellEvent();
		}
	},
	checkMV() {
		if (this.vList) {
			const e = this.findMV();
			if (e && e != v) {
				v = e;
				skipIntroOutro.bind(v);
				cfg.btnPlay = cfg.btnNext = cfg.btnFP = cfg.btnFS = _fs = _fp = null;
				if (!cfg.isLive && GM_getValue('remberRate', true)) {
					v.playbackRate = +localStorage.mvPlayRate || 1;
					v.addEventListener('ratechange', ev => {
						if (v.playbackRate && v.playbackRate != 1) localStorage.mvPlayRate = v.playbackRate;
					});
				}
				this.setShell();
			}
		}
		if (!validEl(cfg.mvShell)) {
			cfg.mvShell = null;
			this.setShell();
		}
		this.checkUI();
		return v;
	},
	getArtplayer() {
		const e = v.parentNode;
		if (!v.matches('.art-video') || !e.matches('.art-video-player')) return !1;
		cfg.btnFP = q('.art-control-fullscreenWeb', e);
		cfg.btnFS = q('.art-control-fullscreen', e);
		e.closest('body > *')?.classList.add('gm-dp-zTop');
		return e;
	},
	getDPlayer() {
		if (!v.matches('.dplayer-video')) return !1;
		const e = v.closest('.dplayer');
		if (e) {
			cfg.btnFP = q('.dplayer-full-in-icon > span', e);
			cfg.btnFS = q('.dplayer-full-icon', e);
			e.closest('body > *').classList.add('gm-dp-zTop');
		}
		return e;
	},
	getVjsPlayer() {
		const e = v.closest('.video-js');
		if (e) {
			cfg.btnFS = q('.vjs-control-bar > button.vjs-button:nth-last-of-type(1)');
			cfg.webfullCSS = '.vjs-control-bar > button.vjs-button[title$="全屏"]:nth-last-of-type(2)';
		}
		return e;
	},
	hotKey(e) {
		const t = e.target;
		if (helpPanel.el && e.keyCode === 27) {
			e.preventDefault();
			e.stopPropagation();
			helpPanel.close();
			return;
		}
		if (e.ctrlKey || e.metaKey || e.altKey || t.contentEditable=='true' || // e.isComposing
			/INPUT|TEXTAREA|SELECT/.test(t.nodeName)) return;
		if (e.shiftKey && ![13,37,39,219,221].includes(e.keyCode)) return;
		if (e.shiftKey && e.keyCode == 27) return;
		if (!this.checkMV()) return;
		if (!e.shiftKey && cfg.mvShell && cfg.mvShell.contains(t) && [32,37,39].includes(e.keyCode)) return;
		const key = e.shiftKey ? e.keyCode + 1024 : e.keyCode;
		if (actList.has(key)) {
			e.stopImmediatePropagation();
			e.stopPropagation();
			e.preventDefault();
			actList.get(key)(e);
			if ([67,88,90].includes(e.keyCode)) tip(MSG.speedRate + v.playbackRate);
		}
	},
	checkUI() {
		if (cfg.webfullCSS && !validEl(cfg.btnFP)) cfg.btnFP = q(cfg.webfullCSS);
		if (cfg.btnFP) _fp = null;
		else if (!_fp && self == top) _fp = new FullPage(cfg.mvShell);

		if (cfg.fullCSS && !validEl(cfg.btnFS)) cfg.btnFS = q(cfg.fullCSS);
		if (cfg.btnFS) _fs = null;
		else if (!_fs) _fs = new FullScreen(getFSHost(v));
		else if (_fs && (!_fs.el || !_fs.el.isConnected) && v) {
			try { _fs = new FullScreen(getFSHost(v)); } catch (e) {}
		}

		if (cfg.nextCSS && (!validEl(cfg.btnNext) || !cfg.btnNext.matches(cfg.nextCSS))) cfg.btnNext = q(cfg.nextCSS);
		if (cfg.playCSS && !validEl(cfg.btnPlay)) cfg.btnPlay = q(cfg.playCSS);
	},
	onGrowVList() {
		if (this.vList.length == this.vCount) return;
		if (this.viewObserver) {
			for (let e of this.vList) {
				if (!this.vSet.has(e)) this.viewObserver.observe(e);
			}
		} else {
			const config = {
				rootMargin: '0px',
				threshold: 0.9
			};
			this.viewObserver = new IntersectionObserver(this.onIntersection.bind(this), config);
			for (let e of this.vList) this.viewObserver.observe(e);
		}
		this.vSet = new Set(this.vList);
		this.vCount = this.vList.length;
	},
	onIntersection(entries) {
		if (this.vList.length < 2) return;
		const entry = find.call(entries, k => k.isIntersecting);
		if (!entry || v == entry.target) return;
		v = entry.target;
		_fs = new FullScreen(getFSHost(v));
		_fp = new FullPage(v);
		skipIntroOutro.bind(v);
		bus.$on('switchFP', async (toFull) => {
			// const c = toFull ? this.vSet : this.vList;
			// for (const e of c) this.viewObserver.unobserve(e);
			sleep(200);
			if (!toFull) v.scrollIntoView();
		});
		bus.$emit('switchMV');
	},
	bindEvent() {
		hidePlugins(); // 仅在成功识别到视频后才隐藏 navigator.plugins（不影响无视频页面）
		clearInterval(this.timer);
		for (const [i,k] of this.rawProps) Reflect.defineProperty(HTMLVideoElement.prototype, i, k);
		this.rawProps.clear();
		this.rawProps = void 0;
		by = d.body;
		v = v || this.findMV();
		skipIntroOutro.bind(v);
		log('bind event\n', v);
		bus.$emit('foundMV');
		const bRate = gmFuncOfCheckMenu(MSG.rememberRateMenuOption,'remberRate');
		window.addEventListener('urlchange', async (info) => { //TM event: info.url
			await sleep(990);
			this.checkMV();
			if (bRate) v.playbackRate = +localStorage.mvPlayRate || 1;
			bus.$emit('urlchange');
		});
		if (top != self) {
			top.postMessage({id: 'gm-h5-init-MVframe'}, '*');
			window.addEventListener("message", ev => {
				if (!ev.source || !ev.data || !ev.data.id) return;
				switch (ev.data.id) {
				case 'gm-h5-toggle-fullScreen':
					_fs ? _fs.toggle() : clickDualButton(cfg.btnFS);
					break;
				}
			}, false);
		}
		$(v).one('canplay', ev => {
			cfg.isLive = cfg.isLive || v.duration == Infinity;
			if (cfg.isLive) for(const k of [37,1061,39,1063,67,77,78,88,90]) actList.delete(k);
			else {
				if (bRate) v.playbackRate = +localStorage.mvPlayRate || 1;
				v.addEventListener('ratechange', ev => {
					if (bRate && v.playbackRate && v.playbackRate != 1) localStorage.mvPlayRate = v.playbackRate;
				});
			}

			this.checkMV();
			bus.$emit('canplay');
		});
		$(by).keydown(this.hotKey.bind(this));

		cfg.mvShell ? this.shellEvent() : this.setShell();
		this.checkUI();
		if (cfg.multipleV) {
			new MutationObserver(this.onGrowVList.bind(this)).observe(by, observeOpt);
			this.vCount = 0;
			this.onGrowVList();
		}
		// tip((GM_info.script.name_i18n?.[curLang] || GM_info.script.name) + MSG.ready);
	},
	init() {
		const rawAel = EventTarget.prototype.addEventListener;
		EventTarget.prototype.addEventListener = function(...args) {
			try {
				const inMV = this instanceof HTMLMediaElement;
				const fnStr = typeof args[1] === 'function' ? args[1].toString() : '';
				const block = inMV && (args[0] == 'dblclick' && !fnStr.includes('actList.get(1037)'))
					|| (args[0] == 'ratechange' && 'baidu'== u && !fnStr.includes('localStorage.mvPlayRate'));
				if (block) return;
			} catch (e) {
				// 判断过程出错时不影响页面原有监听注册
			}
			return rawAel.apply(this, args);
		};
		for (const i of this.rawProps.keys()) this.rawProps.set(i,
			Reflect.getOwnPropertyDescriptor(HTMLMediaElement.prototype, i));
		this.vList = d.getElementsByTagName('video');
		const fn = e => cfg.cssMV ? e.matches(cfg.cssMV) : e.offsetWidth > 9;
		this.findMV = find.bind(this.vList, fn);
		this.timer = polling(e => {
			v = e;
			this.bindEvent();
		}, this.findMV);

		hookAttachShadow(async shadowRoot => {
			bus.$emit('addShadowRoot', shadowRoot);
			await sleep(600);
			if (v) return;
			if (v = q('video', shadowRoot)) { // v.getRootNode() == shadowRoot
				log('Found MV in ShadowRoot\n', v, shadowRoot);
				if (!cfg.shellCSS) cfg.mvShell = shadowRoot.host;
				this.bindEvent();

				this.vList = shadowRoot.getElementsByTagName('video');
				this.findMV = find.bind(this.vList, fn);
			}
		});
	}
};

const router = {
	ted() {
		cfg.fullCSS = 'button[title=Fullscreen]';
	},
	youtube() {
		GM_addStyle(
			`.gm-fp-body #player-container-inner{padding-top:0!important}
			.gm-fp-body #player-container-outer{
				max-width:100%!important;
				margin:0!important;
			}`
		);
		cfg.shellCSS = '#player';
		cfg.playCSS = 'button.ytp-play-button';
		cfg.nextCSS = 'a.ytp-next-button';
		cfg.fullCSS = 'button.ytp-fullscreen-button';
		cfg.isClickOnVideo = true;
		actList.delete(32);
		actList.set(69, actList.get(70)).delete(70); //F键 >> E键
		actList.set(86, actList.get(67)).delete(67); //C键 >> V键
	},
	douyin() {
		cfg.isLive = host.startsWith('live.');
		cfg.fullCSS = '.xgplayer-fullscreen';
		// cfg.webfullCSS = cfg.isLive ? '.xgplayer-fullscreen + xg-icon' : '.xgplayer-page-full-screen';
		if (!cfg.isLive) {
			GM_addStyle('.xgplayer-progress-cache{background-color:green!important}');
			actList.set(65, actList.get(90)).delete(90); //Z键 >> A键
			actList.set(83, actList.get(88)).delete(88); //X键 >> S键
			actList.set(86, actList.get(67)).delete(67); //C键 >> V键
		}
	},
	qq() {
		if (self != top &&(host == 'v.qq.com' || host == 'video.qq.com') ) throw MSG.mainPageOnly;
		actList.delete(32);
		cfg.shellCSS = '#player';
		cfg.nextCSS = '.txp_btn_next_u';
		cfg.webfullCSS = '.txp_btn_fake';
		cfg.fullCSS = '.txp_btn_fullscreen';
		// w.__PLAYER__ || w.PLAYER
		app.rawProps.set('playbackRate', 1);
		for(let i = 37; i<=40; i++) actList.delete(i); //已有方向键
	},
	youku() {
		actList.delete(37);
		actList.delete(39);
		if (host.startsWith('vku.')) {
			bus.$on('canplay', () => {
				cfg.isLive = !q('.spv_progress');
			});
			cfg.fullCSS = '.live_icon_full';
		} else {
			bus.$on('foundMV',() => { $(document).unbind('keyup') });
			cfg.shellCSS = '#ykPlayer';
			cfg.webfullCSS = '.kui-webfullscreen-icon-0';
			cfg.fullCSS = '.kui-fullscreen-icon-0';
			cfg.nextCSS = '.kui-next-icon-0';
		}
	},
	bilibili() {
		cfg.isLive = host.startsWith('live.');
		if (cfg.isLive) return;
		actList.delete(32);

		bus.$on('addShadowRoot', r => {
			if (r.host.nodeName === 'BWP-VIDEO') {
				app.vList = d.getElementsByTagName('bwp-video');
				app.findMV = find.bind(app.vList, e => e.offsetWidth > 9);
				v = r.host;
				app.bindEvent();
			}
		});
		cfg.shellCSS = '#bilibili-player';
		cfg.nextCSS = '.bpx-player-ctrl-next';
		cfg.webfullCSS = '.bpx-player-ctrl-web';
		cfg.fullCSS = '.bpx-player-ctrl-full';
		/*
		const seek = function(step) {
			const p = this.player;
			p.seek(p.getCurrentTime()+ step, p.getState() === "PAUSED");
		};
		actList.set(38, _ => w.player.volume(w.player.volume()+0.1)) //加音量
		.set(40, _ => w.player.volume(w.player.volume()-0.1))
		.set(37, seek.bind(w, -5))
		.set(37+1024, seek.bind(w, -20)) //shift+left  快退20秒
		.set(39, seek.bind(w, 5))
		.set(39+1024, seek.bind(w, 20)) //shift+→  快进20秒
		.set(70, seek.bind(w, 0.03)) //按键F：下一帧
		.set(68, seek.bind(w, -0.03)); //按键D：上一帧
		*/
	},
	iqiyi() {
		cfg.fullCSS = '.iqp-btn-fullscreen:not(.fake__click)';
		cfg.nextCSS = '.iqp-btn-next';
	},
	pptv() {
		cfg.fullCSS = '.w-zoom-container > div';
		cfg.webfullCSS = '.w-expand-container > div';
		cfg.nextCSS = '.w-next';
	},
	mgtv() {
		cfg.fullCSS = 'mango-screen';
		cfg.webfullCSS = 'mango-webscreen > a';
		cfg.nextCSS = 'mango-control-playnext-btn';
	},
	ixigua() {
		cfg.fullCSS = 'div[aria-label="全屏"]';
		cfg.nextCSS = '.xgplayer-control-item.control_playnext';
		GM_addStyle('.gm-fp-body .xgplayer{padding-top:0!important} .gm-fp-wrapper #player_default{max-height: 100%!important} h1.title~a, .videoTitle h1~a{ padding-left:12px; color:blue; }');
	},
	miguvideo() {
		cfg.nextCSS = '.next-btn';
		cfg.fullCSS = '.zoom-btn';
		cfg.shellCSS = '.mod-player';
	},
	baidu() {
		app.rawProps.set('playbackRate', 1);
	},
	weibo() {
		cfg.multipleV = path.startsWith('/u/');
	},
	acfun() {
		cfg.nextCSS = '.btn-next-part .control-btn';
		cfg.webfullCSS = '.fullscreen-web';
		cfg.fullCSS = '.fullscreen-screen';
	},
	['163']() {
		cfg.multipleV = host.startsWith('news.');
		GM_addStyle('div.video,video{max-height: 100% !important;}');
		return host.split('.').length > 3;
	},
	sohu() {
		cfg.nextCSS = 'li.on[data-vid]+li a';
		cfg.fullCSS = '.x-fullscreen-btn';
		cfg.webfullCSS = '.x-pagefs-btn';
	},
	fun() {
		cfg.nextCSS = '.btn-item.btn-next';
	},
	le() {
		GM_addStyle('.gm-fp-body .le_head{display:none!important}');
		cfg.cssMV = '#video video';
		cfg.shellCSS = '#video';
		cfg.nextCSS = '.hv_ico_next';
		const delHiddenProp = _ => {
			if (!v.offsetWidth) Object.values(v.attributes).reverse().some(k => {
				if (v.getAttribute(k.name) == '') {
					v.removeAttribute(k.name);
					return true;
				}
			});
		};
		bus.$on('urlchange',delHiddenProp);
		bus.$once('canplay',delHiddenProp);
	},
	nnyy() {
		gtMisc(() => MSG.videoLag, () => {
			'use strict';
			v.pause();
			const pos = v.currentTime;
			const buf = v.buffered;
			v.currentTime = buf.end(buf.length - 1) + 1;
			$(v).one('progress', ev => {
				v.currentTime = pos;
				v.play();
			});
		});
		cfg.nextCSS = '.playlist .on + li a';
	},
	douban() {
		cfg.nextCSS = 'a.next-series';
	},
	douyu() {
		cfg.isLive = !host.startsWith('v.');
		if (cfg.isLive) {
			cfg.cssMV = '.layout-Player video';
			cfg.shellCSS = '#js-player-video';
			cfg.webfullCSS = '.wfs-2a8e83';
			cfg.fullCSS = '.fs-781153';
			cfg.playCSS = 'div[class|=play]';
			path != '/' && $(ev => {
				q('.u-specialStateInput').checked = true;
			});
		} else bus.$on('addShadowRoot', async function(r) {
			if (r.host.matches('#demandcontroller-bar')) {
				await sleep(600);
				cfg.shellCSS = 'div[fullscreen].video';
				cfg.btnFP = q('.ControllerBar-PageFull', r);
				cfg.btnFS = q('.ControllerBar-WindowFull', r);
			}
		});
	},
	yy() {
		cfg.isLive = !path.startsWith('/x/');
		if (cfg.isLive) {
			cfg.fullCSS = '.yc__fullscreen-btn';
			cfg.webfullCSS = '.yc__cinema-mode-btn';
			cfg.playCSS = '.yc__play-btn';
		}
	},
	huya() {
		if (firefoxVer && firefoxVer < 57) return true;
		cfg.disableDBLClick = !0;
		cfg.webfullCSS = '.player-fullpage-btn';
		cfg.fullCSS = '.player-fullscreen-btn';
		cfg.playCSS = '#player-btn';
		polling(doClick, '.login-tips-close');
		localStorage['sidebar/ads'] = '{}';
		localStorage['sidebar/state'] = 0;
		// localStorage.TT_ROOM_SHIELD_CFG_0_ = '{"10000":1,"20001":1,"20002":1,"20003":1,"30000":1}';
	},
	twitch() {
		cfg.isLive = !path.startsWith('/videos/');
		cfg.fullCSS = 'button[data-a-target=player-fullscreen-button]';
		cfg.webfullCSS = '.player-controls__right-control-group > div:nth-child(4) > button';
		cfg.playCSS = 'button[data-a-target=player-play-pause-button]';
	},
	longzhu() {
		cfg.fullCSS = 'a.ya-screen-btn';
	},
	deno() {
		cfg.webfullCSS = '.i-mdi-fit-to-screen';
		cfg.fullCSS = '.i-ri-fullscreen-fill';
	},
	zhanqi() {
		localStorage.lastPlayer = 'h5';
		cfg.fullCSS = '.video-fullscreen';
	}
};
if (host.startsWith('lemonlive') && !router[u]) router[u] = router.deno;

function hidePlugins() { // 延迟到发现视频后执行；document-start 阶段不再改动 navigator.plugins
	if (hidePlugins.done) return;
	hidePlugins.done = true;
	try {
		Reflect.defineProperty(navigator, 'plugins', {
			get() { return { length: 0 } }
		});
	} catch (e) {
		console.error('Hack navigator.plugins error', e);
	}
}

/* ===================== 画面比例与缩放 =====================
 * 画面模式：原始比例 → 适应屏幕（保持比例铺满，留黑边）→ 铺满裁切（cover）→ 拉伸铺满（fill）。
 * 缩放：0.5–3 倍，10% 一档，叠加在任意模式之上。
 * 快捷键：G 切换模式，] 放大，[ 缩小，\ 缩放复位；油猴菜单同样可操作。
 */

try {
	GM_addStyle(
		'video[style*="position: fixed"] ~ .vjs-control-bar,' +
		'video[style*="position: fixed"] ~ .plyr__controls,' +
		'.html5-video-player .ytp-chrome-bottom,' +
		'.bpx-player-container .bpx-player-control-wrap,' +
		'.xgplayer .xgplayer-controls,' +
		'.dplayer .dplayer-controller,' +
		'.artplayer-app .art-controls,' +
		'.prism-player .prism-controlbar,' +
		'.iqp-player-control, .txp_controls {' +
		'z-index: 2147483645 !important; position: relative;}'
	);
} catch (e) {}

const videoFit = {
	mode: 'off',
	zoom: 1,
	el: null,
	minZoom: 0.5, maxZoom: 3, step: 0.1,
	txt: {
		zh: { off: '原始比例', contain: '适应屏幕', cover: '铺满裁切', fill: '拉伸铺满', zoom: '缩放', mode: '画面模式', reset: '缩放复位' },
		en: { off: 'Original', contain: 'Fit screen', cover: 'Fill screen (crop)', fill: 'Stretch to fill', zoom: 'Zoom', mode: 'Picture mode', reset: 'Zoom reset' },
		fr: { off: 'Original', contain: 'Ajuster à l\'écran', cover: 'Remplir (recadrer)', fill: 'Étirer pour remplir', zoom: 'Zoom', mode: 'Mode d\'image', reset: 'Zoom réinitialisé' }
	},
	t() { return this.txt[LK] || this.txt.en; },
	hud(msg) { try { tpGesture.hud(msg); } catch (e) {} },
	css() {
		if (this.mode === 'off' && this.zoom === 1) return '';
		let s = '';
		if (this.mode !== 'off') {
			// z-index 不可过高：原先 2147483000 会盖住站点/浏览器原生控制条，导致全屏后「播放条不显示」
			s += 'position:fixed !important;left:0 !important;top:0 !important;right:0 !important;bottom:0 !important;'
				+ 'width:100vw !important;height:100vh !important;max-width:none !important;max-height:none !important;'
				+ 'margin:0 !important;padding:0 !important;z-index:10 !important;background:#000 !important;'
				+ 'object-fit:' + (this.mode === 'fill' ? 'fill' : this.mode) + ' !important;object-position:center center !important;';
		}
		if (this.zoom !== 1) s += 'transform:scale(' + this.zoom + ') !important;transform-origin:center center !important;';
		return s;
	},
	apply() {
		const mv = v && v.nodeType === 1 ? v : null;
		if (!mv) return false;
		if (this.el !== mv) {
			this.restore();
			this.el = mv;
		}
		if (mv.__gmFitOrig == null) mv.__gmFitOrig = mv.style.cssText;
		const extra = this.css();
		mv.style.cssText = extra ? (mv.__gmFitOrig ? mv.__gmFitOrig + ';' + extra : extra) : mv.__gmFitOrig;
		return true;
	},
	restore() {
		const mv = this.el;
		try {
			if (mv && mv.__gmFitOrig != null) {
				mv.style.cssText = mv.__gmFitOrig;
				delete mv.__gmFitOrig;
			}
		} catch (e) {}
		this.el = null;
	},
	setMode(m) {
		this.mode = m;
		this.apply();
		this.hud(this.t().mode + ': ' + this.t()[m]);
	},
	cycle() {
		const order = ['off', 'contain', 'cover', 'fill'];
		this.setMode(order[(order.indexOf(this.mode) + 1) % order.length]);
	},
	zoomBy(d) {
		let z = Math.round((this.zoom + d) * 100) / 100;
		z = Math.min(this.maxZoom, Math.max(this.minZoom, z));
		this.zoom = z;
		this.apply();
		this.hud(this.t().zoom + ' ' + Math.round(z * 100) + '%');
	},
	resetZoom() {
		this.zoom = 1;
		this.apply();
		this.hud(this.t().reset + ' 100%');
	},
	bind() {
		const reapply = () => { if (this.mode !== 'off' || this.zoom !== 1) this.apply(); };
		for (const n of ['loadedmetadata', 'loadeddata', 'play', 'playing', 'durationchange']) {
			d.addEventListener(n, e => {
				const el = e.target;
				if (el && el.tagName === 'VIDEO') reapply();
			}, true);
		}
	},
	menu() {
		const P = '【画面】';
		const self = this;
		gtPanel.register('fit', {
			title: '画面与缩放',
			tab: '画面',
			build(body) {
				const g = gtPanel;
				const label = (k, fallback) => (self.t() && self.t()[k]) || fallback;
				const modes = [
					{ value: 'off', label: label('off', '原始比例') },
					{ value: 'contain', label: label('contain', '适应屏幕') },
					{ value: 'cover', label: label('cover', '铺满裁切') },
					{ value: 'fill', label: label('fill', '拉伸铺满') }
				];
				body.appendChild(g.row(T('画面模式'), g.select(self.mode, modes, val => {
					self.setMode(val);
					g.render('fit');
				})));
				body.appendChild(g.row(T('当前缩放'), g.el('span', 'gt-fp-val', Math.round(self.zoom * 100) + '%')));
				body.appendChild(g.btn(T('放大 10%（快捷键 ]）'), () => { self.zoomBy(self.step); g.render('fit'); }));
				body.appendChild(g.btn(T('缩小 10%（快捷键 [）'), () => { self.zoomBy(-self.step); g.render('fit'); }));
				body.appendChild(g.btn(T('缩放复位 100%（快捷键 \\）'), () => { self.resetZoom(); g.render('fit'); }));
				body.appendChild(g.note(T('快捷键 G 换模式、] 放大、[ 缩小、\\ 复位；画面缩放不影响站点原本的样式，切回原始比例自动还原。')));
			}
		});
	},
	keys() {
		actList.set(71, () => this.cycle()); // G：切换画面模式
		actList.set(221, () => this.zoomBy(this.step)); // ]：放大
		actList.set(219, () => this.zoomBy(-this.step)); // [：缩小
		actList.set(220, () => this.resetZoom()); // \：缩放复位
	},
	init() {
		this.keys();
		this.menu();
		this.bind();
	}
};

/* ===================== 贴屏幕边播放进度条 =====================
 * 任意含 video 的播放页在屏幕最上/最下沿显示全宽进度条（含缓冲进度）。
 * 位置（顶部/底部）、颜色、高度、显隐均可在油猴菜单调整；不拦截鼠标事件。
 */
const edgeProgress = {
	K: { on: 'gt_edge_progress_on', pos: 'gt_edge_progress_pos', color: 'gt_edge_progress_color', color2: 'gt_edge_progress_color2', grad: 'gt_edge_progress_grad', time: 'gt_edge_progress_time', timePos: 'gt_edge_progress_time_pos', h: 'gt_edge_progress_height', yield: 'gt_edge_yield_native' },
	box: null, buf: null, fill: null, mkI: null, mkO: null, timeEl: null, timeA: null, timeB: null, hostEl: null, cur: null, timer: 0,
	on() {
		return GM_getValue(this.K.on, true) !== false;
	},
	pos() {
		return String(GM_getValue(this.K.pos, 'bottom')).toLowerCase() === 'top' ? 'top' : 'bottom';
	},
	height() {
		const n = Math.round(+GM_getValue(this.K.h, 6));
		return isFinite(n) ? Math.min(12, Math.max(1, n)) : 6;
	},
	color() {
		const c = String(GM_getValue(this.K.color, '#FF6699') || '').trim();
		return this.validColor(c) ? c : '#FF6699';
	},
	// v100.0.7：进度条渐变色。grad 默认开，关掉就退回纯色
	grad() {
		return GM_getValue(this.K.grad, true) !== false;
	},
	color2() {
		const c = String(GM_getValue(this.K.color2, '#7C4DFF') || '').trim();
		return this.validColor(c) ? c : '#7C4DFF';
	},
	// v100.0.8：进度条右端的总时长 / 剩余时间小字，可关
	timeOn() {
		return GM_getValue(this.K.time, true) !== false;
	},
	// v100.0.9：时间小字靠哪一侧。默认右端（进度条尾部），与站点底部控件撞车时可切左
	timePos() {
		return String(GM_getValue(this.K.timePos, 'right')).toLowerCase() === 'left' ? 'left' : 'right';
	},
	// 秒 → 时:分:秒（不足一小时省略小时位：46:32 / 1:46:32）
	fmtTime(sec) {
		let t = Math.max(0, Math.floor(Number(sec) || 0));
		const hh = Math.floor(t / 3600), mm = Math.floor((t % 3600) / 60), ss = t % 60;
		const p2 = (n) => (n < 10 ? '0' + n : String(n));
		return hh > 0 ? (hh + ':' + p2(mm) + ':' + p2(ss)) : (mm + ':' + p2(ss));
	},
	validColor(c) {
		return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(c)
			|| /^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(,\s*(0|1|0?\.\d+)\s*)?\)$/i.test(c);
	},
	fsEl() {
		const el = d.fullscreenElement || d.webkitFullscreenElement || d.mozFullScreenElement || d.msFullscreenElement;
		return el && el.nodeName !== 'VIDEO' ? el : null;
	},
	ensureChildren() {
		if (!this.box) return false;
		if (this.buf && this.fill && this.mkI && this.mkO
			&& this.buf.parentNode === this.box && this.fill.parentNode === this.box
			&& this.mkI.parentNode === this.box && this.mkO.parentNode === this.box) return false;
		const buf = d.createElement('div');
		buf.className = 'gt-edge-buf';
		const fill = d.createElement('div');
		fill.className = 'gt-edge-fill';
		// 片头结束 / 片尾开始：外层是 14px 透明热区（鼠标手指都好抓），内层才是 2px 大红竖线
		const mkHandle = (cls) => {
			const wrap = d.createElement('div');
			wrap.className = cls;
			wrap.style.cssText = 'position:absolute;top:-5px;height:calc(100% + 10px);width:14px;margin-left:-7px;'
				+ 'background:transparent;z-index:6;pointer-events:none;display:none;';
			const line = d.createElement('div');
			line.className = cls + '-line';
			line.style.cssText = 'position:absolute;left:6px;top:0;width:2px;height:100%;background:#FF0000;pointer-events:none;';
			wrap.appendChild(line);
			return wrap;
		};
		const mkI = mkHandle('gt-edge-mark-intro');
		const mkO = mkHandle('gt-edge-mark-outro');		this.box.replaceChildren(buf, fill, mkI, mkO);
		this.buf = buf;
		this.fill = fill;
		this.mkI = mkI;
		this.mkO = mkO;
		return true;
	},
	mount() {
		// v111.5.1.15.0：对 <video> 本身全屏时，只有 video 及其子节点在渲染树里，进度条挂哪都不可见 → 收起
		try {
			const fsNow = d.fullscreenElement || d.webkitFullscreenElement || d.mozFullScreenElement || d.msFullscreenElement;
			if (fsNow && fsNow.nodeName === 'VIDEO') return false;
		} catch (e) {}
		const host = this.fsEl() || d.documentElement || d.body;
		if (!host) return false;
		const fresh = !this.box;
		if (fresh) {
			const box = d.createElement('div');
			box.className = 'gt-edge-progress';
			box.setAttribute('data-gt-edge-progress', '1');
			this.box = box;
		}
		// 容器可能是空壳（子元素没建出来 / 旧版残留），这里补齐，保证 buf、fill 一定存在
		const rebuilt = this.ensureChildren();
		if (fresh || rebuilt) this.applyStyle();
		if (this.box.parentNode !== host) host.appendChild(this.box);
		// v100.0.8：时间小字单独一个节点。进度条本身 overflow:hidden 且只有几像素高，
		// 字放进去会被裁掉，所以挂在同一宿主下、自己定位到条子右端。
		if (!this.timeEl) {
			const tEl = d.createElement('div');
			tEl.className = 'gt-edge-time';
			tEl.setAttribute('data-gt-edge-time', '1');
			this.timeEl = tEl;
		}
		// v100.1.1：上下两行——上「总 1:46:32」、下「剩 0:12:05」，行内横排
		// （不做 writing-mode:vertical-rl，不然数字会一位一位正立竖写、整行变得很长）
		// 子节点缺失或被站点脚本清掉时重建，保证结构一定在
		if (!this.timeA || this.timeA.parentNode !== this.timeEl || !this.timeB || this.timeB.parentNode !== this.timeEl) {
			const colCss = 'display:flex;flex-direction:row;align-items:baseline;gap:5px;line-height:1.1;';
			const mkCol = (label, key) => {
				const col = d.createElement('div');
				col.className = 'gt-edge-time-col';
				col.setAttribute('data-gt-edge-time-col', key);
				col.style.cssText = colCss;
				const lab = d.createElement('span');
				lab.className = 'gt-edge-time-label';
				lab.textContent = label;
				lab.style.cssText = 'font-size:9px;';
				const val = d.createElement('span');
				val.className = 'gt-edge-time-val';
				val.style.cssText = 'font-size:12px;font-variant-numeric:tabular-nums;';
				col.append(lab, val);
				return { col, val };
			};
			const A = mkCol('总', 'total');
			const B = mkCol('剩', 'remain');
			this.timeEl.replaceChildren(A.col, B.col);
			this.timeA = A.val;
			this.timeB = B.val;
		}
		if (this.timeEl.parentNode !== host) host.appendChild(this.timeEl);
		this.styleTime();
		this.hostEl = host;
		if (!this.bound) this.bindBar();
		return true;
	},
	applyStyle() {
		if (!this.box) return;
		this.ensureChildren();
		if (!this.buf || !this.fill) return;
		const h = this.height(), c = this.color(), isTop = this.posEff() === 'top';
		this.box.style.cssText = 'position:fixed;left:0;right:0;width:100%;' + (isTop ? 'top:0;bottom:auto;' : 'bottom:0;top:auto;')
			+ 'height:' + h + 'px;z-index:2147483646;pointer-events:auto;cursor:pointer;touch-action:none;overflow:visible;display:none;background:#000;';
		this.buf.style.cssText = 'position:absolute;left:0;top:0;height:100%;width:0;background:rgba(255,255,255,.12);transition:width .2s linear;';
		// v100.0.7：渐变色。background-size 取整条进度条的宽度（贴边条就是屏幕宽），
		// 颜色锚在整条轨道上：进度走到 30% 只露出前 30% 的渐变，不会被压成一小团。
		const c2 = this.color2();
		const useGrad = this.grad();
		const bw = Math.max(1, Math.round(window.innerWidth || d.documentElement.clientWidth || 0));
		const bg = useGrad ? ('linear-gradient(90deg,' + c + ' 0%,' + c2 + ' 100%)') : c;
		const bgFit = useGrad ? (';background-size:' + bw + 'px 100%;background-repeat:no-repeat') : '';
		this.fill.style.cssText = 'position:absolute;left:0;top:0;height:100%;width:0;background:' + bg + bgFit
			+ ';box-shadow:0 0 4px ' + c + ';transition:width .1s linear;';
		this.styleTime();
	},
	// v100.0.8：总时长/剩余时间，贴在进度条外侧（底部条在上方、顶部条在下方）
	// v100.0.9：靠左还是靠右可切，默认右端；右侧跟站点控件撞车时切左边
	// v100.1.1：紧贴屏幕左/右边缘，上下两行（总 / 剩 各一行横排），且只在全屏时出现
	styleTime() {
		const el = this.timeEl;
		if (!el) return;
		if (!this.timeOn() || !this.inFullscreen()) { el.style.display = 'none'; return; }
		const h = this.height(), isTop = this.posEff() === 'top';
		const side = this.timePos();
		const isLeft = side === 'left';
		el.style.cssText = 'position:fixed;' + (isLeft ? 'left:0;right:auto;' : 'right:0;left:auto;')
			+ (isTop ? ('top:' + (h + 4) + 'px;bottom:auto;') : ('bottom:' + (h + 4) + 'px;top:auto;'))
			+ 'z-index:2147483646;pointer-events:none;'
			+ 'display:flex;flex-direction:column;gap:2px;align-items:' + (isLeft ? 'flex-start' : 'flex-end') + ';'
			+ 'font:11px/1.15 -apple-system,"Microsoft YaHei","PingFang SC",sans-serif;'
			+ 'color:#fff;background:#000;' + 'border-radius:' + (isLeft ? '0 4px 4px 0' : '4px 0 0 4px') + ';' + 'padding:3px ' + (isLeft ? '9px 5px' : '5px 9px') + ';'
			+ 'letter-spacing:.3px;';
	},
	// v100.1.1：是否全屏（浏览器全屏 API / webkit 兼容位 / 脚本自带「网页全屏」）
	inFullscreen() {
		if (this.fsEl()) return true;
		if (d.fullscreen || d.webkitIsFullScreen || d.mozFullScreen) return true;
		return !!(d.body && d.body.classList && d.body.classList.contains('gm-fp-body'));
	},
	// v111.5.1.15.0：这一页用的是浏览器原生控制条吗（video 带 controls，父级没有站点自定义控制条）
	nativeBarMode() {
		let mv = null;
		try { mv = this.pick() || v; } catch (e) { mv = v; }
		if (!mv) return false;
		try {
			if (!(mv.hasAttribute('controls') || mv.controls)) return false;
			const p = mv.parentElement;
			if (p && p.querySelector && p.querySelector(
				'.vjs-control-bar, .bpx-player-control-wrap, .xgplayer-controls, .dplayer-controller, .art-controls, ' +
				'.ytp-chrome-bottom, .plyr__controls, .iqp-player-control, .txp_controls, .prism-controlbar, .controls_bar'
			)) return false;
		} catch (e) { return false; }
		return true;
	},
	// 全屏且原生条站点：贴边条让位到顶部，别压住/抢走浏览器底部控件条
	yieldTop() {
		if (GM_getValue(this.K.yield, true) === false) return false;
		return this.inFullscreen() && this.nativeBarMode();
	},
	posEff() {
		return this.yieldTop() ? 'top' : this.pos();
	},
	usable(el) {
		if (!el || !el.isConnected || el.offsetWidth < 2 || el.offsetHeight < 2) return false;
		const dur = el.duration;
		return typeof dur === 'number' && isFinite(dur) && dur > 0;
	},
	pick() {
		if (this.usable(this.cur)) return this.cur;
		if (this.usable(v)) return (this.cur = v);
		let best = null, area = 0;
		const list = d.getElementsByTagName('video');
		for (let i = 0; i < list.length; i++) {
			const el = list[i], a = el.offsetWidth * el.offsetHeight;
			if (a >= area && this.usable(el)) { best = el; area = a; }
		}
		this.cur = best;
		return best;
	},
	hide() {
		if (this.box && this.box.style.display !== 'none') this.box.style.display = 'none';
		if (this.timeEl && this.timeEl.style.display !== 'none') this.timeEl.style.display = 'none';
	},
	tick() {
		if (!this.on()) return this.hide();
		const mv = this.pick();
		if (!mv || !this.mount()) return this.hide();
		if (!this.box || !this.buf || !this.fill) return this.hide();
		const dur = mv.duration, now = mv.currentTime;
		if (this.box.style.display !== 'block') this.box.style.display = 'block';
		this.fill.style.width = (Math.min(1, Math.max(0, now / dur)) * 100).toFixed(3) + '%';
		let end = 0;
		try {
			const b = mv.buffered;
			if (b && b.length) {
				for (let i = 0; i < b.length; i++) if (b.start(i) <= now + 1 && b.end(i) > end) end = b.end(i);
				if (!end) end = b.end(b.length - 1);
			}
		} catch (e) {}
		this.buf.style.width = (Math.min(1, Math.max(0, end / dur)) * 100).toFixed(3) + '%';
		this.tickMarks(dur);
		// v100.0.8：总时长 / 剩余时间
		if (this.timeEl) {
			if (!this.timeOn() || !this.inFullscreen()) {
				if (this.timeEl.style.display !== 'none') this.timeEl.style.display = 'none';
			} else {
				const a = this.fmtTime(dur);
				const b = this.fmtTime(dur - now);
				if (this.timeA && this.timeA.textContent !== a) this.timeA.textContent = a;
				if (this.timeB && this.timeB.textContent !== b) this.timeB.textContent = b;
				if (this.timeEl.style.display !== 'flex') this.timeEl.style.display = 'flex';
			}
		}
	},
	// 在贴边进度条上标出「片头结束 / 片尾开始」两个点（大红）
	// 记录来自 skipIntroOutro（按剧集名保存），换集或重新标记后下一次 timeupdate 自动跟上
	tickMarks(dur) {
		if (!this.mkI || !this.mkO) return;
		let rec = null;
		try { rec = skipIntroOutro.getRecord(); } catch (e) { rec = null; }
		const put = (el, sec) => {
			const t = Number(sec);
			if (!isFinite(dur) || dur <= 0 || !isFinite(t) || t <= 0 || t >= dur) {
				if (el.style.display !== 'none') el.style.display = 'none';
				return;
			}
			if (el.style.display !== 'block') el.style.display = 'block';
			el.style.left = (Math.min(1, Math.max(0, t / dur)) * 100).toFixed(3) + '%';
		};
		put(this.mkI, rec && rec.introEnd);
		put(this.mkO, rec && rec.outroStart);
	},
		// === 进度条只负责定位：单击 / 拖动 seek；片头片尾改为面板里填时间 ===
		edgeRect() {
			return this.box ? this.box.getBoundingClientRect() : null;
		},
		edgeRatio(clientX) {
			const r = this.edgeRect();
			if (!r || r.width < 1) return 0;
			return Math.min(1, Math.max(0, (clientX - r.left) / r.width));
		},
		barSeek(k) {
			const mv = this.pick();
			if (!mv || !isFinite(mv.duration) || mv.duration <= 0) return;
			try { mv.currentTime = Math.min(Math.max(0, k * mv.duration), mv.duration - 0.1); } catch (e) {}
		},
		bindBar() {
			if (this.bound || !this.box) return;
			this.bound = true;
			const box = this.box;
			const self = this;
			let drag = null;
			box.addEventListener('pointerdown', ev => {
				const mv = self.pick();
				if (!mv || !isFinite(mv.duration) || mv.duration <= 0) return;
				if (ev.button === 2) return;
				ev.preventDefault();
				ev.stopPropagation();
				drag = { x: ev.clientX, moved: false };
				try { box.setPointerCapture(ev.pointerId); } catch (e) {}
				self.barSeek(self.edgeRatio(ev.clientX));
			});
			box.addEventListener('pointermove', ev => {
				if (!drag) return;
				if (Math.abs(ev.clientX - drag.x) > 3) drag.moved = true;
				if (drag.moved) {
					ev.preventDefault();
					self.barSeek(self.edgeRatio(ev.clientX));
				}
			});
			box.addEventListener('pointerup', () => { drag = null; }, true);
			box.addEventListener('pointercancel', () => { drag = null; }, true);
		},
	bind() {
		for (const n of ['timeupdate', 'seeked', 'seek', 'play', 'playing', 'pause', 'waiting', 'durationchange', 'loadedmetadata', 'progress', 'ratechange', 'ended']) {
			d.addEventListener(n, e => {
				const el = e.target;
				if (el && el.tagName === 'VIDEO' && this.usable(el)) { this.cur = el; this.tick(); }
			}, true);
		}
		window.addEventListener('resize', () => this.applyStyle(), { passive: true });
		for (const n of ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange']) {
			d.addEventListener(n, () => { this.mount(); this.applyStyle(); this.tick(); }, true);
		}
	},
	menu() {
		const P = '【贴边进度条】';
		const self = this;
		const colorCommit = (which, val) => {
			const c = String(val || '').trim();
			if (!self.validColor(c)) { alert(T('颜色格式无效，未修改：') + c); gtPanel.render('progress'); return; }
			GM_setValue(which, c);
			self.applyStyle();
			self.tick();
		};
		gtPanel.register('progress', {
			title: '贴边进度条',
			tab: '进度条',
			build(body) {
				const g = gtPanel;
				body.appendChild(g.row(T('显示进度条'), g.check(self.on(), on => {
					GM_setValue(self.K.on, on);
					self.applyStyle();
					self.tick();
				})));
				body.appendChild(g.row(T('位置'), g.select(self.pos(), [{ value: 'bottom', label: T('底部') }, { value: 'top', label: T('顶部') }], val => {
					GM_setValue(self.K.pos, val === 'top' ? 'top' : 'bottom');
					self.applyStyle();
					self.tick();
				})));
				body.appendChild(g.row(T('起始色'), g.text(self.color(), val => colorCommit(self.K.color, val))));
				body.appendChild(g.row(T('渐变色'), g.check(self.grad(), on => {
					GM_setValue(self.K.grad, on);
					self.applyStyle();
					self.tick();
					g.render('progress');
				})));
				body.appendChild(g.row(T('结束色'), g.text(self.color2(), val => colorCommit(self.K.color2, val))));
				body.appendChild(g.row(T('高度（px）'), g.num(self.height(), 1, 12, val => {
					const h = Math.round(+val);
					if (!isFinite(h) || h < 1 || h > 12) { alert(T('请输入 1-12 之间的整数')); g.render('progress'); return; }
					GM_setValue(self.K.h, h);
					self.applyStyle();
					self.tick();
					g.render('progress');
				})));
				body.appendChild(g.row(T('全屏直接对视频全屏'), g.check(GM_getValue('gt_fs_video_target', false) === true, on => {
					GM_setValue('gt_fs_video_target', !!on);
					try { if (typeof _fs !== 'undefined' && _fs && v) _fs = new FullScreen(getFSHost(v)); } catch (e) {}
					g.render('progress');
				})));
				body.appendChild(g.row(T('全屏让位原生控制条'), g.check(GM_getValue(self.K.yield, true) !== false, on => {
					GM_setValue(self.K.yield, !!on);
					self.applyStyle();
					self.tick();
				})));
				body.appendChild(g.row(T('总时长 / 剩余时间'), g.check(self.timeOn(), on => {
					GM_setValue(self.K.time, on);
					self.styleTime();
					self.tick();
				})));
				body.appendChild(g.row(T('时间显示位置'), g.select(self.timePos(), [{ value: 'right', label: T('右') }, { value: 'left', label: T('左') }], val => {
					GM_setValue(self.K.timePos, val === 'left' ? 'left' : 'right');
					self.styleTime();
					self.tick();
				})));
				body.appendChild(g.note(T('时间小字只在全屏时出现，可左右切换避开站点控件。')));
				body.appendChild(g.note(T('「全屏让位原生控制条」：站点用的是浏览器原生控制条时，全屏后进度条自动贴到顶部，把底部控件区整条让出来。')));
				body.appendChild(g.note(T('「全屏直接对视频全屏」：默认关闭，全屏走播放器容器（贴边条、提示、片头片尾线照常显示）；实测对视频全屏反而唤不出原生条，需要时再开。')));
			}
		});
	},
	init() {
		this.bind();
		this.menu();
		if (!this.timer) {
			// 120ms 一次只在可见时跑：页签切到后台后空转纯属白烧 CPU
			this.timer = setInterval(() => { if (!document.hidden) this.tick(); }, 120);
			document.addEventListener('visibilitychange', () => { if (!document.hidden) this.tick(); });
		}
		this.tick();
	}
};

const __GT_VIDEO_SITE_RE = /(?:youtube\.com|youtu\.be|bilibili\.com|b23\.tv|youku\.com|iqiyi\.com|v\.qq\.com|video\.qq\.com|mgtv\.com|pptv\.com|le\.com|sohu\.com|acfun\.cn|miguvideo\.com|ixigua\.com|douyu\.com|huya\.com|twitch\.tv|vimeo\.com|dailymotion\.com|nicovideo\.jp|netflix\.com|primevideo\.com|disneyplus\.com|hbo\.com|max\.com|hotstar\.com|iq\.com|wetv\.vip|tencentvideo\.com|fun\.tv|1905\.com|cctv\.com|pornhub\.com|xvideos\.com|xnxx\.com|xhamster\.com)/i;
const __gtIsKnownVideoSite = (() => {
	try {
		if (router && router[u]) return true;
		if (__gtHostInWl(location.hostname)) return true;
		return __GT_VIDEO_SITE_RE.test((location.hostname || '').toLowerCase());
	} catch (e) { return !!(router && router[u]); }
})();

// 真播放器判定：可见、有尺寸、占视口 8% 以上、已装载媒体；列表页的卡片预览小视频不算
const __gtHasRealPlayer = () => {
	try {
		const vp = (innerWidth || 0) * (innerHeight || 0);
		const okBox = (el, minW, minH) => {
			if (!el) return false;
			if (el.getClientRects && el.getClientRects().length === 0) return false;
			const r = el.getBoundingClientRect();
			if (!r || r.width < minW || r.height < minH) return false;
			const cs = getComputedStyle(el);
			if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return false;
			if (vp && r.width * r.height < vp * 0.08) return false;
			return true;
		};
		const vids = document.querySelectorAll('video');
		for (let i = 0; i < vids.length; i++) {
			const v = vids[i];
			if (v.muted && v.loop && !v.controls) continue;   // 背景 / 预览循环小片
			if (!okBox(v, 240, 120)) continue;
			if (v.currentSrc || v.getAttribute('src') || v.duration > 0 || v.readyState > 0) return true;
		}
		const box = document.querySelector('.html5-video-player, #movie_player, .bpx-player-container, .txp_player, .h5player, .dplayer, .artplayer, .art-video-player, .jwplayer, .video-js, .plyr, .xgplayer, .MacPlayer, #player-con');
		if (okBox(box, 240, 120)) return true;
	} catch (e) { /* ignore */ }
	return false;
};

const __gtBootPlayer = () => {
	if (window.__gtPlayerBooted) return;
	window.__gtPlayerBooted = true;
	try {
		gtPanel.register('wl', {
			title: '白名单',
			tab: '白名单',
			build(body) {
				const g = gtPanel;
				const tr = (s) => { try { return T(s); } catch (e) { return s; } };
				const cur = __gtWlNorm(location.hostname);
				const chip = (h) => {
					const c = g.el('span', '', h);
					c.style.cssText = 'display:inline-block;padding:2px 7px;margin:3px 4px 0 0;border-radius:6px;' +
						'background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);font-size:11px;color:#ccc';
					if (cur === h || (cur && cur.endsWith('.' + h))) { c.style.color = '#4ade80'; c.textContent = h + tr('（本页）'); }
					return c;
				};
				// v111.5.1.13.1：清单过长，内置 / 自定义白名单各做成点标题展开的折叠区（默认收起，记住上次状态）
				const foldItem = (titleText, node, key) => {
					const h = g.el('div', 'gt-fp-gtitle');
					h.style.cssText = 'cursor:pointer; user-select:none;';
					const box = g.el('div');
					box.appendChild(node);
					const apply = (open) => {
						box.style.display = open ? '' : 'none';
						h.textContent = (open ? '\u25be ' : '\u25b8 ') + tr(titleText);
					};
					let open0 = false;
					try { open0 = GM_getValue(key, false) === true; } catch (e) { open0 = false; }
					apply(open0);
					h.addEventListener('click', () => {
						const nx = box.style.display === 'none';
						apply(nx);
						try { GM_setValue(key, nx); } catch (e) {}
					});
					const frag = document.createDocumentFragment();
					frag.appendChild(h);
					frag.appendChild(box);
					return frag;
				};
				const box1 = g.el('div');
				GT_BUILTIN_WL.forEach((h) => box1.appendChild(chip(h)));
				body.appendChild(foldItem('内置白名单（脚本自带·只读）· ' + GT_BUILTIN_WL.length, box1, 'gt_wl_fold'));
				const user = __gtWlRaw();
				const box2 = g.el('div');
				if (!user.length) box2.appendChild(g.el('div', 'gt-fp-note', tr('还没有自定义站点（内置清单已默认启用）')));
				else user.forEach((h) => box2.appendChild(chip(h)));
				body.appendChild(foldItem('自定义白名单 · ' + user.length, box2, 'gt_wl_fold_custom'));
				body.appendChild(g.note(tr('导入 / 导出 / 清空仍在插件菜单「视频站白名单：…」里；改动刷新后生效。')));
			}
		});
	} catch (e) { console.error('[白名单] 面板注册失败', e); }

	try {
		gtPanel.register('misc', {
		title: '其他',
		tab: '其他',
		build(body) {
			const g = gtPanel;
			const tr = (s) => { try { return T(s); } catch (e) { return s; } };
			if (!__gtMisc.length) body.appendChild(g.note(tr('这里的项原先只在插件菜单里，现在插件菜单只留名单项与面板开关。')));
			__gtMisc.forEach((it) => {
				let text = '';
				try { text = typeof it.label === 'function' ? it.label() : it.label; } catch (e) { text = '（取名字失败）'; }
				body.appendChild(g.btn(text, () => { try { it.fn(); } catch (e) { console.error('[gtPanel] misc', e); } }));
			});
			body.appendChild(g.note(tr('白名单的导入 / 导出 / 清空与本站名单项仍留在插件菜单。快捷键 Ctrl+Alt+H 开 / 关本面板。')));
		}
	});
	helpPanel.register();
	} catch (e) { console.error('[快捷键说明] register failed', e); }

	try { __gtWlMenus(); } catch (e) { console.error('[白名单] 菜单注册失败', e); }

	try {
		skipIntroOutro.init();
	} catch (e) { console.error('[片头片尾] init failed', e); }

	try {
		tpGesture.init();
	} catch (e) { console.error('[触摸板手势] init failed', e); }

	try {
		loud.menu();
	} catch (e) { console.error('[音量增强] menu failed', e); }

	try {
		edgeProgress.init();
	} catch (e) { console.error('[贴边进度条] init failed', e); }

	try {
		videoFit.init();
	} catch (e) { console.error('[画面比例与缩放] init failed', e); }

	try {
		if (!router[u] || !router[u]()) app.init();
	} catch (e) {
		console.error('[HTML5视频播放工具] app.init 失败（快捷键可能不可用）', e);
	}
	if (!router[u] && !cfg.isNumURL) cfg.isNumURL = /[_\W]\d+(\/|\.[a-z]{3,8})?$/.test(path);

	// 所有分区注册完后，统一挂总面板的开 / 关菜单，并按记忆自动恢复
	try {
		GM_registerMenuCommand('【工具面板】开启', () => {
			try { gtPanel.open(); } catch (err) { console.error(err); }
		});
		GM_registerMenuCommand('【工具面板】关闭', () => gtPanel.close());
		// 面板开 / 关快捷键：Ctrl+Alt+H
		d.addEventListener('keydown', (ev) => {
			if (ev.repeat) return;
			const t = ev.target;
			if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ''))) return;
			if (!ev.ctrlKey || !ev.altKey || ev.shiftKey || ev.metaKey) return;
			if (String(ev.key || '').toLowerCase() !== 'h') return;
			ev.preventDefault();
			ev.stopPropagation();
			try { if (gtPanel.host) gtPanel.close(); else gtPanel.open(); } catch (err) {}
		}, true);
		if (gtPanel.isOn()) { try { gtPanel.open(); } catch (err) {} }
	} catch (e) { console.error('[工具面板] 菜单注册失败', e); }

	console.log('%c[HTML5视频播放工具] 已加载', 'color:#c3c;font-weight:bold');
};

// 已知视频站且真的在播放器页才立即启动；首页 / 详情页即便在视频站也退回「等播放器出现」
if (__gtIsKnownVideoSite && __gtHasRealPlayer()) {
	__gtBootPlayer();
} else {
	let tries = 0;
	const maxTries = 40; // ~20s
	const probe = () => {
		tries++;
		if (__gtHasRealPlayer()) {
			__gtBootPlayer();
			return true;
		}
		if (tries >= maxTries) {
			console.log('[HTML5视频播放工具] 非视频页未检测到播放器，已跳过功能注入');
			return true;
		}
		return false;
	};
	if (!probe()) {
		const timer = setInterval(() => { if (probe()) clearInterval(timer); }, 500);
		try {
			const mo = new MutationObserver(() => {
				if (__gtHasRealPlayer()) {
					__gtBootPlayer();
					try { mo.disconnect(); } catch (e) {}
					clearInterval(timer);
				}
			});
			const start = () => { if (document.documentElement) mo.observe(document.documentElement, { childList: true, subtree: true }); };
			if (document.documentElement) start();
			else document.addEventListener('DOMContentLoaded', start, { once: true });
		} catch (e) {}
	}
}

} else {
	// 被「非视频主场景」黑名单挡住时整页空跑；加白名单/黑名单走常驻的「名单：…」菜单
} // end __GT_SKIP_NON_VIDEO__ guard

/* ===== 备份 / 导入（导出全部设置、剪贴板、文件、OneDrive 文件夹同步） =====
   自带一套 Shadow DOM 小面板，不改动脚本原有面板；只在电脑版出现，入口是油猴菜单。
   导出：把本脚本存储里命中的键值打包成 JSON（含白/黑名单），可下载、可复制。
   导入：按「同名键以文件为准」合并，只接受符合前缀的键，不会写入陌生数据。 */
(function () {
  'use strict';

  const APP = "html5-video";
  const TITLE = "HTML5 播放工具";
  const PREFIXES = [""];
  const SCAN = ["gt_","gm_h5_","h5_"];            // 没有 GM_listValues 时，按这些前缀扫 localStorage 镜像
  const EXTRA = ["gt_hosts_wl","gt_hosts_bl","remberRate"];
  const LS_PREFIX = "";   // 原脚本在 localStorage 里的镜像前缀（无镜像则为空串）
  const CLOUD_KEY = "h5_cloud_sync";   // 云存储（地址 / 用户名 / 口令）存放键，永不进备份包

  // 本模块在主守卫块之外，取不到主模块作用域里的 T / gtMisc，统一走 window 上的桥
  const T = (function () {
    if (typeof window.__gtT === 'function') return window.__gtT;
    return function (s, vars) {
      let out = String(s);
      if (vars) out = out.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] == null ? m : String(vars[k]); });
      return out;
    };
  })();

  const regMisc = (function () {
    if (typeof window.gtMisc === 'function') return window.gtMisc;
    if (window.__gtMisc && window.__gtMisc.push) {
      return function (label, fn) { window.__gtMisc.push({ label: label, fn: fn }); };
    }
    if (typeof gtMisc === 'function') return gtMisc;
    return null;
  })();

  function matchKey(k) {
    if (!k || typeof k !== 'string') return false;
    if (k === CLOUD_KEY) return false;
    if (EXTRA.indexOf(k) !== -1) return true;
    for (let i = 0; i < PREFIXES.length; i++) {
      if (k.indexOf(PREFIXES[i]) === 0) return true;
    }
    return false;
  }

  function lsKey(k) { return LS_PREFIX ? LS_PREFIX + k : k; }

  /* 导入白名单：前缀匹配；「全量导出」型脚本（PREFIXES 里有空串）只认已存在的键或符合扫描前缀的键，
     避免一份陌生 JSON 把不相干的 GM 键写进来。 */
  function importable(k) {
    if (k === CLOUD_KEY) return false;
    if (EXTRA.indexOf(k) !== -1) return true;
    if (PREFIXES.indexOf('') !== -1) {
      if (readKey(k) !== null) return true;
      for (let i = 0; i < SCAN.length; i++) {
        if (SCAN[i] && k.indexOf(SCAN[i]) === 0) return true;
      }
      return false;
    }
    return matchKey(k);
  }

  function readKey(k) {
    let v = null;
    try { v = GM_getValue(k, null); } catch (e) { v = null; }
    if (v === null || v === undefined) {
      try { v = localStorage.getItem(lsKey(k)); } catch (e) { v = null; }
    }
    return (v === null || v === undefined) ? null : v;
  }

  function writeKey(k, v) {
    try { GM_setValue(k, v); } catch (e) {}
    try {
      localStorage.setItem(lsKey(k), typeof v === 'string' ? v : JSON.stringify(v));
    } catch (e) {}
  }

  function allKeys() {
    let keys = [];
    try { if (typeof GM_listValues === 'function') keys = GM_listValues() || []; } catch (e) { keys = []; }
    if (!keys.length) {
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const raw = localStorage.key(i);
          if (!raw) continue;
          let k = raw;
          if (LS_PREFIX) {
            if (raw.indexOf(LS_PREFIX) !== 0) continue;
            k = raw.slice(LS_PREFIX.length);
          }
          for (let j = 0; j < SCAN.length; j++) {
            if (SCAN[j] && k.indexOf(SCAN[j]) === 0) { keys.push(k); break; }
          }
        }
      } catch (e) {}
    }
    const out = [];
    (keys || []).forEach(function (k) {
      if (matchKey(k) && out.indexOf(k) === -1) out.push(k);
    });
    EXTRA.forEach(function (k) {
      if (out.indexOf(k) === -1 && readKey(k) !== null) out.push(k);
    });
    return out.sort();
  }

  function collect() {
    const data = {};
    allKeys().forEach(function (k) {
      const v = readKey(k);
      if (v === null) return;
      data[k] = v;
    });
    return {
      app: APP,
      schema: 1,
      exportedAt: new Date().toISOString(),
      platform: 'pc',
      data: data
    };
  }

  function stamp() {
    const d = new Date();
    const p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }

  /* 写文件：优先系统保存框（可选中 OneDrive 同步目录），不支持时退回普通下载 */
  function saveJson(name, text) {
    return new Promise(function (resolve) {
      const blob = new Blob([text], { type: 'application/json' });
      const fallback = function () {
        try {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = name;
          a.style.display = 'none';
          (document.body || document.documentElement).appendChild(a);
          a.click();
          setTimeout(function () { try { URL.revokeObjectURL(url); a.remove(); } catch (e) {} }, 5000);
          resolve('已下载（可手动移到网盘同步目录）');
        } catch (e) { resolve('导出失败：' + e.message); }
      };
      let picker = null;
      try { picker = window.showSaveFilePicker; } catch (e) { picker = null; }
      if (typeof picker !== 'function') { fallback(); return; }
      try {
        picker({
          suggestedName: name,
          types: [{ description: 'JSON 备份', accept: { 'application/json': ['.json'] } }]
        }).then(function (h) {
          return h.createWritable().then(function (w) {
            return w.write(blob).then(function () { return w.close(); });
          });
        }).then(function () { resolve('已保存到所选文件夹'); })
          .catch(function (e) {
            if (e && e.name === 'AbortError') resolve('已取消');
            else fallback();
          });
      } catch (e) { fallback(); }
    });
  }

  function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }

  function merge(obj) {
    const res = { added: 0, replaced: 0, same: 0, skipped: 0, keys: 0, err: '' };
    if (!obj || typeof obj !== 'object') { res.err = '不是有效的 JSON 对象'; return res; }
    if (obj.app && obj.app !== APP) { res.err = '这份备份来自「' + obj.app + '」，不是本脚本的'; return res; }
    const data = (obj.data && typeof obj.data === 'object') ? obj.data : null;
    if (!data) { res.err = '备份里没有 data 字段'; return res; }
    Object.keys(data).forEach(function (k) {
      if (!importable(k)) { res.skipped++; return; }
      const v = data[k];
      const old = readKey(k);
      if (old === null) { writeKey(k, v); res.added++; }
      else if (String(old) !== String(v)) { writeKey(k, v); res.replaced++; }
      else res.same++;
      res.keys++;
    });
    return res;
  }

  /* ---------- 云存储（WebDAV 直传） ---------- */

  function cloudRead() {
    try {
      const o = JSON.parse(GM_getValue(CLOUD_KEY, '') || '{}');
      return (o && typeof o === 'object') ? o : {};
    } catch (e) { return {}; }
  }

  function cloudWrite(o) {
    try { GM_setValue(CLOUD_KEY, JSON.stringify(o || {})); } catch (e) {}
  }

  function cloudB64(s) {
    try { return btoa(unescape(encodeURIComponent(s))); } catch (e) { return ''; }
  }

  function cloudHeaders(cfg) {
    const h = { 'Content-Type': 'application/json; charset=utf-8' };
    const u = (cfg && cfg.user ? String(cfg.user) : '').trim();
    if (u) h.Authorization = 'Basic ' + cloudB64(u + ':' + (cfg.pass || ''));
    return h;
  }

  function cloudReq(opts) {
    return new Promise(function (resolve) {
      if (typeof GM_xmlhttpRequest !== 'function') { resolve({ ok: false, err: '当前脚本管理器不支持跨域请求' }); return; }
      try {
        GM_xmlhttpRequest({
          method: opts.method || 'GET',
          url: opts.url,
          headers: opts.headers || {},
          data: opts.data,
          timeout: 20000,
          onload: function (r) { resolve({ ok: r.status >= 200 && r.status < 300, status: r.status, data: r.responseText || '' }); },
          onerror: function () { resolve({ ok: false, err: '网络错误（检查地址 / 授权 / @connect）' }); },
          ontimeout: function () { resolve({ ok: false, err: '请求超时' }); }
        });
      } catch (e) { resolve({ ok: false, err: '请求异常：' + e.message }); }
    });
  }

  // 地址里含中文 / 空格时自动做百分号编码（已编码的 %XX 原样保留）
  function cloudUrl(u) {
    u = String(u || '').trim();
    if (!/[^\x00-\x7F]/.test(u)) return u;
    try { return encodeURI(u); } catch (e) { return u; }
  }

  function cloudBrief(s) {
    s = String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return s.length > 80 ? s.slice(0, 80) + '…' : s;
  }

  // 把失败结果翻成人话，并带上服务端返回的原文
  function cloudWhy(r) {
    if (!r) return '未知错误';
    if (r.err) return r.err;
    const map = {
      400: '请求被拒绝（多半是目录不存在，或地址末尾不是文件名）',
      401: '用户名或口令不对（坚果云要用「应用密码」，不是登录密码）',
      403: '无权限（该位置只读，或账号没开 WebDAV）',
      404: '地址不存在（检查路径层级和大小写）',
      405: '该地址不支持这个操作（地址末尾要写具体文件名）',
      409: '目录不存在，或存在同名冲突',
      412: '云端文件已被别处改动',
      413: '文件超出服务端大小上限',
      423: '文件被锁定',
      507: '云空间不足'
    };
    let s = 'HTTP ' + (r.status || 0) + (map[r.status] ? ' ' + map[r.status] : '');
    const body = cloudBrief(r.data);
    if (body) s += '｜服务器：' + body;
    return s;
  }

  // 上传前父目录若不存在，按层级用 MKCOL 补建（最多往上补 3 层）
  function cloudEnsureDir(url, cfg) {
    const m = String(url || '').match(/^(https?:\/\/[^/]+)(\/.*)?$/i);
    if (!m) return Promise.resolve(false);
    const origin = m[1];
    const segs = (m[2] || '').split('/').filter(Boolean);
    if (segs.length < 2) return Promise.resolve(false);
    const dirs = segs.slice(0, segs.length - 1);   // 去掉文件名那一段
    let i = dirs.length;
    let tries = 0;
    let made = false;
    function step() {
      if (i < 1 || tries >= 3) return Promise.resolve(made);
      tries++;
      const u = origin + '/' + dirs.slice(0, i).join('/') + '/';
      return cloudReq({ method: 'MKCOL', url: u, headers: cloudHeaders(cfg) }).then(function (r) {
        if (r.ok || r.status === 405 || r.status === 301 || r.status === 302) { made = made || r.ok; return made; }
        i--;                                        // 上一级也不存在，继续往上补
        return step();
      });
    }
    return step();
  }

  /* ---------- 面板 ---------- */

  const HOST_ID = 'sg-backup-host-' + APP;

  function open() {
    let host = document.getElementById(HOST_ID);
    if (host) { host.remove(); return; }
    host = document.createElement('div');
    host.id = HOST_ID;
    host.style.cssText = 'all:initial;position:fixed;z-index:2147483647;right:18px;bottom:18px;';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = [
      '<style>',
      ':host{all:initial}',
      '.m{width:332px;max-width:92vw;border-radius:14px;overflow:hidden;color:#e6ecff;',
      'background:linear-gradient(180deg,#151d31,#0c1222);border:1px solid rgba(120,180,255,.26);',
      'box-shadow:0 18px 48px rgba(0,0,0,.5);font:12px/1.5 system-ui,-apple-system,"Microsoft YaHei",sans-serif}',
      '.h{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;',
      'background:linear-gradient(140deg,rgba(34,211,238,.16),rgba(167,139,250,.16));',
      'border-bottom:1px solid rgba(120,180,255,.18);font-weight:700;font-size:12.5px}',
      '.x{cursor:pointer;padding:0 4px;color:#9fb0cc;font-size:15px;line-height:1}',
      '.b{padding:10px 12px 12px}',
      '.tip{color:#8fa1c0;font-size:11px;line-height:1.6;margin-bottom:8px}',
      '.row{display:flex;gap:6px;margin-bottom:7px}',
      'button{flex:1;padding:7px 8px;border-radius:9px;cursor:pointer;font:600 11.5px/1.2 system-ui,sans-serif;',
      'border:1px solid rgba(140,180,255,.26);background:transparent;color:#a9bade}',
      'button.p{background:linear-gradient(140deg,#22d3ee,#a78bfa);color:#06121f;border:0}',
      'button:hover{filter:brightness(1.1)}',
      'textarea{width:100%;box-sizing:border-box;min-height:74px;resize:vertical;border-radius:9px;',
      'border:1px solid rgba(140,180,255,.24);background:rgba(4,10,22,.7);color:#e6ecff;padding:7px 9px;',
      'font:11px/1.5 ui-monospace,Consolas,monospace;outline:none}',
      '.st{margin-top:6px;font-size:11px;color:#86efac;min-height:15px;word-break:break-all;white-space:pre-line}',
      '.cinp{width:100%;box-sizing:border-box;border-radius:9px;border:1px solid rgba(140,180,255,.24);',
      'background:rgba(4,10,22,.7);color:#e6ecff;padding:6px 9px;font:11.5px/1.4 ui-monospace,Consolas,monospace;outline:none;margin-bottom:6px}',      '</style>',
      '<div class="m"><div class="h"><span>' + TITLE + ' · 备份 / 导入</span><span class="x">×</span></div>',
      '<div class="b">',
      '<div class="tip">导出把本脚本的全部设置（含白/黑名单）打包成 JSON；导入按「同名键以文件为准」合并，不会清空其它设置。</div>',
      '<div class="row"><button class="p" data-a="exp">导出到文件…</button><button data-a="cpy">复制 JSON</button></div>',
      '<div class="row"><button data-a="one">另存到 OneDrive 文件夹…</button></div>',
      '<div class="tip" style="margin-top:2px">云存储（WebDAV 直传）：填坚果云 / Nextcloud 等支持 PUT 的地址，「上传到云」把本机全部设置推上去，「从云恢复」按同名键覆盖本机。</div>',
      '<div class="row"><input class="cinp" data-f="url" placeholder="https://dav.jianguoyun.com/dav/html5-video.json"></div>',
      '<div class="row"><input class="cinp" data-f="user" placeholder="用户名"></div>',
      '<div class="row"><input class="cinp" data-f="pass" type="password" placeholder="口令 / 应用密码（只存本机，不进备份包）"></div>',
      '<div class="row"><button class="p" data-a="cup">上传到云</button><button data-a="cdown">从云恢复</button><button data-a="cdiag">诊断</button></div>',      '<textarea placeholder="粘贴备份 JSON 后点导入"></textarea>',
      '<div class="row"><button data-a="imp">导入</button></div>',
      '<div class="st"></div>',
      '</div></div>'
    ].join('');

    const st = root.querySelector('.st');
    const ta = root.querySelector('textarea');
    const say = function (msg) { st.textContent = msg; };

    const cfgSaved = cloudRead();
    const inUrl = root.querySelector('input[data-f="url"]');
    const inUser = root.querySelector('input[data-f="user"]');
    const inPass = root.querySelector('input[data-f="pass"]');
    inUrl.value = cfgSaved.url || '';
    inUser.value = cfgSaved.user || '';
    inPass.value = cfgSaved.pass || '';
    const cfgNow = function () {
      return { url: (inUrl.value || '').trim(), user: (inUser.value || '').trim(), pass: inPass.value || '' };
    };
    const cfgSave = function () {
      const c = cfgNow();
      cloudWrite({ url: c.url, user: c.user, pass: c.pass });
      return c;
    };
    [inUrl, inUser, inPass].forEach(function (el) { el.addEventListener('change', cfgSave); });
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
      var U = inUrl, UN = inUser, PW = inPass;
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
        try { cfgSave(); } catch (e) {}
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
    root.querySelector('.x').addEventListener('click', function () { host.remove(); });

    root.addEventListener('click', function (ev) {
      const btn = ev.target.closest ? ev.target.closest('button[data-a]') : null;
      if (!btn) return;
      const act = btn.getAttribute('data-a');

      if (act === 'exp' || act === 'one') {
        const bundle = collect();
        const n = Object.keys(bundle.data).length;
        const name = APP + '-' + stamp() + '.json';
        saveJson(name, JSON.stringify(bundle, null, 2)).then(function (how) {
          say(how + '：' + n + ' 项设置');
        });
        if (act === 'one') say('在弹出的保存框里选 OneDrive 同步文件夹，客户端会自动上传');
        return;
      }

      if (act === 'cup' || act === 'cdown') {
        const c = cfgSave();
        if (!c.url) { say('先填云存储地址'); return; }
        if (act === 'cup') {
          const bundle = collect();
          const n = Object.keys(bundle.data).length;
          const url = cloudUrl(c.url);
          const body = JSON.stringify(bundle, null, 2);
          say('上传中…');
          cloudReq({ method: 'PUT', url: url, headers: cloudHeaders(c), data: body })
            .then(function (r) {
              if (r.ok) { say('已上传 ' + n + ' 项设置到云端'); return null; }
              if (r.status !== 400 && r.status !== 404 && r.status !== 409) { say('上传失败：' + cloudWhy(r)); return null; }
              say('HTTP ' + r.status + '，尝试自动建目录…');
              return cloudEnsureDir(url, c).then(function () {
                return cloudReq({ method: 'PUT', url: url, headers: cloudHeaders(c), data: body });
              }).then(function (r2) {
                say(r2.ok ? ('已自动建好目录并上传 ' + n + ' 项设置') : ('上传失败（已尝试建目录）：' + cloudWhy(r2)));
              });
            });
        } else {
          say('读取中…');
          cloudReq({ method: 'GET', url: cloudUrl(c.url), headers: cloudHeaders(c) })
            .then(function (r) {
              if (!r.ok) { say('读取失败：' + cloudWhy(r)); return; }
              let obj = null;
              try { obj = JSON.parse(r.data); } catch (e) { say('云端内容不是有效 JSON'); return; }
              const m = merge(obj);
              if (m.err) { say(m.err); return; }
              say('已从云恢复：新增 ' + m.added + ' / 覆盖 ' + m.replaced + ' / 相同 ' + m.same +
                (m.skipped ? ' / 忽略 ' + m.skipped + ' 个无关键' : '') + '，刷新页面后生效');
            });
        }
        return;
      }

      if (act === 'cdiag') {
        const c = cfgSave();
        if (!c.url) { say('先填云存储地址'); return; }
        const base = cloudUrl(c.url);
        const parent = (function (u) {
          const s = String(u || '').split('?')[0];
          const j = s.lastIndexOf('/');
          return j > 7 ? s.slice(0, j + 1) : '';
        })();
        const word = function (code) {
          if (code === 200 || code === 201 || code === 204 || code === 207 || code === 301 || code === 405) return 'ok';
          if (code === 401) return 'auth-fail';
          if (code === 403) return 'no-permission';
          if (code === 404) return 'missing';
          if (code === 409) return 'conflict';
          return '';
        };
        const lines = [];
        const render = function () { say(lines.join('\n')); };
        let probe = '';
        lines.push('诊断中…');
        render();
        lines.push('① URL  ' + base);
        render();
        if (!parent) { lines.push('② 地址末尾看不到目录层级'); render(); say(lines.join('\n')); return; }
        cloudReq({ method: 'PROPFIND', url: parent, headers: Object.assign({ Depth: '0' }, cloudHeaders(c)) })
          .then(function (r) {
            lines.push('② DIR  ' + parent + '  ' + (r.status || r.err) + ' ' + word(r.status) + (r.data ? '  ' + cloudBrief(r.data) : ''));
            render();
            if (r.ok || r.status === 405) return true;
            if (r.status === 400 || r.status === 404 || r.status === 409) {
              return cloudReq({ method: 'MKCOL', url: parent, headers: cloudHeaders(c) }).then(function (r2) {
                lines.push('② MKCOL  ' + (r2.status || r2.err) + ' ' + word(r2.status));
                render();
                return true;   // 目录确认没成功也不阻断，交给 ③ PUT 定论
              });
            }
            lines.push('② 目录探测不通（' + (r.err || '脚本管理器没放行这个请求') + '），不阻断，直接测写入');
            render();
            return true;   // 目录探测只作参考，能不能写由 ③ PUT 定论
          })
          .then(function (dirOk) {
            if (!dirOk) return null;
            probe = parent + '__diag-' + Date.now() + '.json';
            return cloudReq({ method: 'PUT', url: probe, headers: cloudHeaders(c), data: JSON.stringify({ app: 'diag', at: Date.now() }) })
              .then(function (r) {
                lines.push('③ PUT  ' + probe.split('/').pop() + '  ' + (r.status || r.err) + ' ' + word(r.status) + (r.data ? '  ' + cloudBrief(r.data) : ''));
                render();
                if (!r.ok) return null;
                return cloudReq({ method: 'GET', url: probe + '?t=' + Date.now(), headers: cloudHeaders(c) }).then(function (r2) {
                  const same = r2.ok && String(r2.data || '').indexOf('"diag"') >= 0;
                  lines.push('④ GET  ' + (r2.status || r2.err) + '  ' + (same ? 'match' : 'mismatch'));
                  render();
                  return cloudReq({ method: 'DELETE', url: probe, headers: cloudHeaders(c) }).then(function (r3) {
                    lines.push('⑤ DEL  ' + (r3.status || r3.err) + ' ' + word(r3.status));
                    render();
                    lines.push(same ? '✓ 诊断通过，可以点「上传到云」' : '✗ 诊断未通过，先按上面第一条错误处理');
                    render();
                    return null;
                  });
                });
              });
          })
          .then(function () { return null; })
          .catch(function (e) { lines.push('× ' + (e && e.message)); render(); });
        return;
      }

      if (act === 'cpy') {
        const text = JSON.stringify(collect(), null, 2);
        say(copyText(text) ? '已复制 ' + Object.keys(collect().data).length + ' 项设置（' + text.length + ' 字符）' : '复制失败，请改用导出');
        return;
      }

      if (act === 'imp') {
        const text = (ta.value || '').trim();
        if (!text) { say('先粘贴 JSON'); return; }
        let obj = null;
        try { obj = JSON.parse(text); } catch (e) { say('JSON 解析失败：' + e.message); return; }
        const r = merge(obj);
        if (r.err) { say(r.err); return; }
        say('导入完成：新增 ' + r.added + ' / 覆盖 ' + r.replaced + ' / 相同 ' + r.same +
          (r.skipped ? ' / 忽略 ' + r.skipped + ' 个无关键' : '') + '，刷新页面后生效');
        ta.value = '';
      }
    });

    (document.body || document.documentElement).appendChild(host);
  }

  try {
    if (regMisc) regMisc(() => T('💾 {n}：备份 / 导入设置', { n: TITLE }), open);
  } catch (e) { console.error('[备份/导入] 入口注册失败', e); }
})();

/* ===== iframe 快捷键桥 / 框架网页全屏（补齐：原脚本只往外发消息，顶层没有接收端）=====
 * 来源：本地旧版「HTML5视频播放工具-整合版」的 iframeHotkeyBridge + iframeWebFullscreen。
 * 1) 顶层没有播放器时，把视频类快捷键转发进 iframe，由内层脚本实例执行；
 * 2) 顶层补上 gm-h5-init-MVframe / gm-h5-toggle-iframeWebFull / gm-h5-is-iframeWebFull /
 *    gm-h5-play-next 四条消息的接收端（原来只发不接，等于失效）。
 */
(function gmH5IframeBridge() {
	'use strict';

	const KEY_MSG = '__GM_H5_IFRAME_KEY_BRIDGE__';
	const isTop = window === window.top;

	const hasVideo = root => [...root.querySelectorAll('video')].some(el => {
		const r = el.getBoundingClientRect();
		return r.width > 9 && r.height > 9;
	});

	const isEditing = el => {
		if (!el || el.nodeType !== 1) return false;
		const tag = el.tagName;
		return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable === true;
	};

	const childFrames = () => [...document.querySelectorAll('iframe')];

	const postToFrames = data => {
		for (const f of childFrames()) {
			try { f.contentWindow.postMessage({ id: KEY_MSG, data }, '*'); } catch (e) {}
		}
	};

	const fireKeydown = data => {
		const t = document.body || document.documentElement;
		if (!t) return;
		const ev = new KeyboardEvent('keydown', {
			key: data.key,
			code: data.code,
			shiftKey: !!data.shiftKey,
			bubbles: true,
			cancelable: true
		});
		try {
			Object.defineProperty(ev, 'keyCode', { get: () => data.keyCode });
			Object.defineProperty(ev, 'which', { get: () => data.which || data.keyCode });
		} catch (e) {}
		t.dispatchEvent(ev);
	};

	// ---- 内层：收到顶层转发的按键，在本页合成 keydown，并继续往更深的 iframe 传 ----
	if (!isTop) {
		window.addEventListener('message', ev => {
			const msg = ev.data;
			if (!msg || msg.id !== KEY_MSG || !msg.data) return;
			if (hasVideo(document)) fireKeydown(msg.data);
			postToFrames(msg.data);
		}, false);
		return;
	}

	// ================= 顶层 =================

	class IframeFullPage {
		constructor(frame) {
			this.frame = frame;
			GM_addStyle(
				`.gm-fp-body .gm-fp-zTop {
					position: relative !important;
					z-index: 2147483646 !important;
				}
				.gm-fp-wrapper, .gm-fp-body { overflow: hidden !important; }
				.gm-fp-wrapper {
					display: block !important;
					position: fixed !important;
					width: 100% !important;
					height: 100% !important;
					padding: 0 !important;
					margin: 0 !important;
					top: 0 !important;
					left: 0 !important;
					background: #000 !important;
					z-index: 2147483646 !important;
				}`
			);
		}
		static isFull() {
			return !!(document.body && document.body.classList.contains('gm-fp-body'));
		}
		toggle() {
			const by = document.body;
			if (!by || !this.frame) return;
			by.classList.toggle('gm-fp-body');
			this.frame.classList.toggle('gm-fp-wrapper');
			let e = this.frame.parentNode;
			while (e && e.nodeType === 1 && e !== by) {
				e.classList.toggle('gm-fp-zTop');
				e = e.parentNode;
			}
		}
	}

	// 站内「下一集」按钮；没有就按网址末位数字 +1 跳转（goNextMV 是脚本原有的实现）
	const NEXT_SITE = { hanjutvaa: 'a.playLink.active + a', olevod: 'i.next-p' };
	const mainDomain = host => {
		const a = String(host).split('.');
		let i = a.length - 2;
		if (/^(com?|cc|tv|net|org|gov|edu|co)$/.test(a[i])) i--;
		return a[i] || String(host);
	};

	let mvWin = null;
	let ffp = null;

	const goNext = () => {
		const sel = NEXT_SITE[mainDomain(location.hostname)];
		const btn = sel && document.querySelector(sel);
		if (btn) { btn.click(); return; }
		try { if (typeof goNextMV === 'function') goNextMV(); } catch (e) {}
	};

	window.addEventListener('message', ev => {
		if (!ev.source || !ev.data || !ev.data.id) return;
		switch (ev.data.id) {
		case 'gm-h5-init-MVframe': {
			mvWin = ev.source;
			const list = childFrames();
			const frame = list.find(f => f.contentWindow === mvWin) ||
				list.find(f => f.allowFullscreen || f.offsetWidth > 99);
			if (frame) ffp = new IframeFullPage(frame);
			break;
		}
		case 'gm-h5-toggle-iframeWebFull':
			if (ffp) ffp.toggle();
			break;
		case 'gm-h5-is-iframeWebFull':
			if (ffp && IframeFullPage.isFull()) ffp.toggle();
			break;
		case 'gm-h5-play-next':
			goNext();
			break;
		}
	}, false);

	// 顶层只处理「页面级」动作（下一集 / 播放器全屏 / 框架网页全屏 / 退出），视频类快捷键转给 iframe
	const VIDEO_CODES = new Set([
		32, 75, 74, 76,                                  // 空格 K J L
		37, 38, 39, 40,                                  // 方向键
		48, 49, 50, 51, 52, 53, 54, 55, 56, 57,          // 主键盘数字
		96, 97, 98, 99, 100, 101, 102, 103, 104, 105,    // 小键盘数字
		68, 70, 188, 190,                                // D F , .
		67, 88, 90, 82, 81, 80, 73, 77,                  // C X Z R Q P I M
		72, 87, 71, 219, 221, 220                        // H W G [ ] \
	]);

	document.addEventListener('keydown', ev => {
		if (isEditing(ev.target)) return;
		if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
		if (!mvWin || hasVideo(document)) return;          // 顶层自己有播放器就交给原有快捷键逻辑
		if (document.activeElement && document.activeElement.tagName === 'IFRAME') return;

		const code = ev.keyCode;

		if (ev.shiftKey) {
			if (code === 13) { ev.preventDefault(); if (ffp) ffp.toggle(); return; }
			if (code !== 37 && code !== 39) return;
		} else if (code === 13) {
			ev.preventDefault();
			try { mvWin.postMessage({ id: 'gm-h5-toggle-fullScreen' }, '*'); } catch (e) {}
			return;
		} else if (code === 27) {
			if (FullScreen.isFull()) {
				try { mvWin.postMessage({ id: 'gm-h5-toggle-fullScreen' }, '*'); } catch (e) {}
			} else if (ffp && IframeFullPage.isFull()) {
				ffp.toggle();
			}
			return;
		} else if (code === 78) {
			ev.preventDefault();
			goNext();
			return;
		}

		if (!VIDEO_CODES.has(code)) return;
		postToFrames({
			key: ev.key, code: ev.code, keyCode: code, which: ev.which, shiftKey: ev.shiftKey
		});
		if (code === 32 || (code >= 37 && code <= 40)) ev.preventDefault();
	}, true);
})();
