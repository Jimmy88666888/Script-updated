// ==UserScript==
// @name       🖥️ HTML5视频播放工具（电脑版）
// @name:zh-CN 🖥️ HTML5视频播放工具（电脑版）
// @name:en    🖥️ HTML5 Video Playing Tools (Desktop)
// @name:fr    🖥️ Outils de lecture vidéo HTML5 (version PC)

// @icon       data:image/png;base64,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
// @icon64     data:image/png;base64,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
// @version      111.5.1.12.0
// @description  视频截图；切换画中画；缓存视频；万能网页全屏；自动跳过同名剧集片头片尾；常用快捷键（空格/K 播放暂停、J/L 快退快进10秒、方向键、音量、数字键跳转进度、D/F 帧步进、C/X/Z 变速、R 重置速度、Q 静音、P 截图、I 画中画、M 缓存、N 下一集、回车/Shift+回车/W 全屏、H 快捷键面板）。全站通用，站点增强支持油管、B站、优酷、爱奇艺、腾讯、芒果、斗鱼、虎牙等。 排除社交信息流、短视频、音乐、社区论坛、协作文档、邮箱、支付登录与 AI 对话站等非视频主场景站点。；全屏触摸板手势（双指滑动调进度/音量、捏合调速）；贴屏幕边播放进度条（任意播放页，顶部/底部、颜色可调）
// @description:en  Screenshot, PiP, cache, any-page fullscreen, auto-skip intro/outro for same-named series, and hotkeys (Space/K play, J/L ±10s, arrows, digits to seek, D/F frame step, C/X/Z speed, R reset, Q mute, P shot, I PiP, M cache, N next, Enter/Shift+Enter/W fullscreen, H shortcut panel).; fullscreen trackpad gestures (swipe to seek/volume, pinch for speed)
// @description:fr  Capture d'ecran, image dans l'image, cache video, plein ecran universel, saut automatique des generiques des series homonymes et nombreux raccourcis clavier (espace/K lecture, J/L plus ou moins 10 s, fleches, chiffres, D/F image par image, C/X/Z vitesse, R reinitialiser, Q muet, P capture, I PiP, M cache, N episode suivant, Entree/Maj+Entree/W plein ecran, H panneau des raccourcis).
// 版本号规则：五段式 A.B.C.D.E —— A 为平台位（电脑版 11、手机版 12；两端只需不同，且取值要大于该脚本历史版本首位，保证油猴能自动更新，本脚本因历史首位到过 100 取 111）；B 为脚本大变动次数；C 为同一大变动内的补丁数；D 为脚本小变动次数；E 为同一小变动内的补丁数。之后每次改动按 B→E 顺序递进；除平台位 A 外，其余各字位均按十进制计数，某段遇 10 即向高一位进 1、本位归 0（E 段 9→10 时 D 段 +1、E 归 0，再向高段类推）。
// 改动记录规则：@changelog 只保留最近 5 条主要改动；同一次改动里的多次补丁合并成一条，只写主要改动内容（更早历史见 git 提交记录）。
// @changelog   2026-12-25 111.5.1.12.0 体积拆分：Vue 2.7.16 / jQuery 3.6.4 改为 @require 外链（vendor/），主脚本去掉约 197KB 内嵌；CDN 失败仍走原有降级 stub
// @changelog   2026-12-25 111.5.1.11.0 贴边进度条可直接标片头片尾：Shift+单击设片头结束、Alt+单击设片尾开始、右键或长按弹菜单选点；两条红色竖线可拖动微调、双击跳回，点条子任意处即定位
// @changelog   2026-12-24 111.5.1.10.0 云存储新增「多套配置」：地址/用户名/口令可分 3 套保存，下拉一键切换（国内、境外各一套），切换后自动写回
// @changelog   2026-12-24 111.5.1.9.0 诊断修正：目录探测不通时不再判失败，改为写入/读回定论；失败提示区分网络错误与服务器原文
// @changelog   2026-12-24 111.5.1.8.0 云存储新增「诊断」按钮：地址 → 目录 → 写入 → 读回 → 清理 五步自检，目录不存在自动 MKCOL 补建，失败直接显示服务器原文

// @author       Jackson Smith
// @namespace  local.edge-userscripts/html5-video
// @license    MIT
// @match      *://*/*
// @inject-into content
// @run-at     document-start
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

// Vue / jQuery 外置（与脚本同仓 vendor/）；@require 失败时主脚本内仍有降级 stub
// @require    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/html5-video/vendor/vue.2.7.16.min.js
// @require    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/html5-video/vendor/jquery.3.6.4.min.js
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
const __gtHostInWl = (host) => {
	const h = __gtWlNorm(host);
	if (!h) return false;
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


/* ==== 依赖外置（Vue 2.7.16 / jQuery 3.6.4 见 @require vendor/） ==== */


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
		'进度条上可直接标片头片尾': {en: 'Mark intro/outro right on the progress bar', fr: 'Marquer le générique directement sur la barre'},
		'单击定位；Shift+单击 设片头结束；Alt+单击 设片尾开始；右键 / 长按 弹出选择；红色竖线可拖动微调。': {
			en: 'Click to seek; Shift+click sets the intro end; Alt+click sets the outro start; right-click / long-press opens a menu; drag the red line to fine-tune.',
			fr: 'Clic : se déplacer ; Maj+clic : fin du générique ; Alt+clic : début du générique de fin ; clic droit / appui long : menu ; glissez la ligne rouge pour ajuster.'
		},
		'设为片头结束': {en: 'Set as intro end', fr: 'Définir comme fin du générique'},
		'设为片尾开始': {en: 'Set as outro start', fr: 'Définir comme début du générique de fin'},
		'取消': {en: 'Cancel', fr: 'Annuler'},
		'无法识别剧集名': {en: 'Series name not detected', fr: 'Nom de série introuvable'},	// 贴边进度条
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
	ORD: ['loud', 'intro', 'progress', 'fit', 'help', 'misc'],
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
const tip = (msg) => {
	if (!msg || !msg.length) return;
	try {
		if (!$msg?.get(0)?.offsetHeight) {
			const tipEl = d.createElement('div');
			tipEl.setAttribute('style', 'max-width:455px;min-width:333px;background:#EEE;color:#111;height:22px;top:-30px;left:50%;transform:translate(-50%, 0); border-radius:8px;border:1px solid orange;text-align:center;font-size:15px;position:fixed;z-index:2147483647');
			$msg = $(tipEl).appendTo(by);
		}
		const len = msg.length * 15;
		$msg.stop(true, true).text(msg)
			.css({width:`${len}px`})
			.animate({top:'190px'})
			.animate({top:'+=9px'},1900)
			.animate({top:'-30px'});
	} catch (e) {} // jQuery 降级时不弹提示，也不影响其它功能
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
				body.appendChild(g.row(T('片头结束'), g.el('span', 'gt-fp-val', rec && rec.introEnd != null ? rec.introEnd + ' ' + T('秒') : T('未设置'))));
				body.appendChild(g.row(T('片尾开始'), g.el('span', 'gt-fp-val', rec && rec.outroStart != null ? rec.outroStart + ' ' + T('秒') : T('未设置'))));
				body.appendChild(g.btn(T('标记片头结束（当前时间）'), () => { self.markIntroEnd(); g.render('intro'); }));
				body.appendChild(g.btn(T('标记片尾开始（当前时间）'), () => { self.markOutroStart(); g.render('intro'); }));
				body.appendChild(g.btn(T('清除当前剧集记录'), () => { self.clearCurrent(); g.render('intro'); }));
				body.appendChild(g.btn(T('查看 / 管理全部记录'), () => self.showManage()));
				body.appendChild(g.note(T('标记后播放同名剧集自动跳过；记录按剧集名保存。')));
			}
		});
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
	// 只有容器里确实挂着需要保留的叠加层时才扩大全屏范围，
	// 否则维持原来的“只对 video 全屏”，避免把站点自身的页面装饰一起放大。
	if (parent.querySelector && parent.querySelector('.timer')) return parent;
	return video;
};

class FullScreen {
	constructor(e) {
		let fn = d.exitFullscreen || d.webkitExitFullscreen || d.mozCancelFullScreen || d.msExitFullscreen || noopFn;
		this.exit = fn.bind(d);
		fn = e.requestFullscreen || e.webkitRequestFullScreen || e.mozRequestFullScreen || e.msRequestFullScreen || noopFn;
		this.enter = fn.bind(e);
	}
	static isFull() {
		return !!(d.fullscreen || d.webkitIsFullScreen || d.mozFullScreen ||
		d.fullscreenElement || d.webkitFullscreenElement || d.mozFullScreenElement);
	}
	toggle() {
		FullScreen.isFull() ? this.exit() : this.enter();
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
	hudEl: null, hudTimer: 0,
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
			const fsEl = d.fullscreenElement || d.webkitFullscreenElement || d.mozFullScreenElement;
			const host = fsEl && fsEl.nodeName !== 'VIDEO' ? fsEl : (by || d.body || d.documentElement);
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
	isFS() {
		try {
			if (FullScreen.isFull()) return true;
			return !!(v && _fp && FullPage.isFull(v));
		} catch (e) { return false; }
	},
	bind() {
		d.addEventListener('wheel', ev => this.onWheel(ev), { capture: true, passive: false });
		['fullscreenchange', 'webkitfullscreenchange'].forEach(n =>
			d.addEventListener(n, () => this.reset(), true));
	},
	reset() { this.accX = this.accY = this.accP = 0; },
	onWheel(e) {
		if (!this.enabled || !v || !isFinite(v.duration)) return;
		if (!this.isFS()) return;
		const t = e.target;
		if (!t) return;
		if (helpPanel.el && helpPanel.el.contains(t)) return;
		if (t.nodeName && /INPUT|TEXTAREA|SELECT/.test(t.nodeName)) return;
		let dx = e.deltaX || 0, dy = e.deltaY || 0;
		const mul = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1;
		dx *= mul; dy *= mul;
		if (!dx && !dy) return;
		const txt = this.t();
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
				if (cfg.isLive) this.hud(txt.live);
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
		if (e.shiftKey && ![13,37,39].includes(e.keyCode)) return;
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
			s += 'position:fixed !important;left:0 !important;top:0 !important;right:0 !important;bottom:0 !important;'
				+ 'width:100vw !important;height:100vh !important;max-width:none !important;max-height:none !important;'
				+ 'margin:0 !important;padding:0 !important;z-index:2147483000 !important;background:#000 !important;'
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
	K: { on: 'gt_edge_progress_on', pos: 'gt_edge_progress_pos', color: 'gt_edge_progress_color', color2: 'gt_edge_progress_color2', grad: 'gt_edge_progress_grad', time: 'gt_edge_progress_time', timePos: 'gt_edge_progress_time_pos', h: 'gt_edge_progress_height' },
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
				+ 'background:transparent;z-index:6;pointer-events:auto;cursor:ew-resize;display:none;touch-action:none;';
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
		const h = this.height(), c = this.color(), isTop = this.pos() === 'top';
		this.box.style.cssText = 'position:fixed;left:0;right:0;width:100%;' + (isTop ? 'top:0;bottom:auto;' : 'bottom:0;top:auto;')
			+ 'height:' + h + 'px;z-index:2147483646;pointer-events:' + (this.barOn() ? 'auto' : 'none') + ';cursor:pointer;touch-action:none;overflow:visible;display:none;background:#000;';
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
		const h = this.height(), isTop = this.pos() === 'top';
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
		// === v111.5.1.11：直接在贴边进度条上拖动 / 点击标片头片尾 ===
		// 单击 = 定位；Shift+单击 = 设片头结束；Alt+单击 = 设片尾开始；
		// 右键 / 长按 = 弹出选择菜单；两条红色竖线可拖动微调；双击竖线跳到该点
		barOn() {
			try { return GM_getValue('gm_h5_edge_tap', true) !== false; } catch (e) { return true; }
		},
		edgeRect() {
			return this.box ? this.box.getBoundingClientRect() : null;
		},
		edgeRatio(clientX) {
			const r = this.edgeRect();
			if (!r || r.width < 1) return 0;
			return Math.min(1, Math.max(0, (clientX - r.left) / r.width));
		},
		barHost() {
			return this.hostEl || d.body || d.documentElement;
		},
		barSeek(k) {
			const mv = this.pick();
			if (!mv || !isFinite(mv.duration) || mv.duration <= 0) return;
			try { mv.currentTime = Math.min(Math.max(0, k * mv.duration), mv.duration - 0.1); } catch (e) {}
		},
		barMarkSec(kind) {
			let rec = null;
			try { rec = skipIntroOutro.getRecord(); } catch (e) { rec = null; }
			if (!rec) return NaN;
			return Number(kind === 'intro' ? rec.introEnd : rec.outroStart);
		},
		barTip(text, ratio) {
			if (!this.box) return;
			if (!this.tip) {
				const el = d.createElement('div');
				el.className = 'gt-edge-tip';
				el.setAttribute('data-gt-edge-tip', '1');
				el.style.cssText = 'position:fixed;z-index:2147483647;pointer-events:none;padding:3px 8px;border-radius:6px;'
					+ 'background:rgba(0,0,0,.86);color:#fff;font:600 11px/1.2 -apple-system,"Microsoft YaHei",sans-serif;'
					+ 'white-space:nowrap;transform:translateX(-50%);display:none;';
				this.tip = el;
			}
			const host = this.barHost();
			if (host && this.tip.parentNode !== host) host.appendChild(this.tip);
			const r = this.edgeRect();
			const w = window.innerWidth || 9999;
			const x = r ? (r.left + ratio * r.width) : 0;
			this.tip.textContent = text;
			this.tip.style.left = Math.round(Math.max(34, Math.min(w - 34, x))) + 'px';
			if (this.pos() === 'top') { this.tip.style.bottom = 'auto'; this.tip.style.top = (this.height() + 8) + 'px'; }
			else { this.tip.style.top = 'auto'; this.tip.style.bottom = (this.height() + 8) + 'px'; }
			this.tip.style.display = 'block';
		},
		barHideTip() {
			if (this.tip && this.tip.style.display !== 'none') this.tip.style.display = 'none';
		},
		barCommit(kind, sec) {
			let key = '';
			try { key = skipIntroOutro.getSeriesKey(); } catch (e) { key = ''; }
			const mv = this.pick();
			const dur = mv && isFinite(mv.duration) ? mv.duration : 0;
			const ratio = dur > 0 ? Math.min(1, Math.max(0, (Number(sec) || 0) / dur)) : 0;
			if (!key) {
				this.barTip(T('无法识别剧集名'), ratio);
				setTimeout(() => this.barHideTip(), 1600);
				return;
			}
			let s = Math.round(Math.max(0, Number(sec) || 0) * 10) / 10;
			if (dur > 0) s = Math.min(s, Math.round((dur - 0.1) * 10) / 10);
			if (!skipIntroOutro.map[key]) skipIntroOutro.map[key] = {};
			if (kind === 'intro') skipIntroOutro.map[key].introEnd = s;
			else skipIntroOutro.map[key].outroStart = s;
			try { skipIntroOutro.save(); } catch (e) {}
			this.tickMarks(dur || 1e9);
			this.barTip((kind === 'intro' ? T('片头结束') : T('片尾开始')) + ' ' + this.fmtTime(s), dur > 0 ? s / dur : 0);
			setTimeout(() => this.barHideTip(), 1500);
			try { gtPanel.render('intro'); } catch (e) {}
		},
		barMenu(ratio) {
			const self = this;
			const host = this.barHost();
			if (!this.menu) {
				const el = d.createElement('div');
				el.className = 'gt-edge-menu';
				el.setAttribute('data-gt-edge-menu', '1');
				el.style.cssText = 'position:fixed;z-index:2147483647;display:none;flex-direction:column;gap:4px;padding:6px;'
					+ 'border-radius:9px;background:rgba(18,18,22,.96);box-shadow:0 6px 22px rgba(0,0,0,.55);'
					+ 'font:600 11.5px/1.2 -apple-system,"Microsoft YaHei",sans-serif;color:#fff;';
				el.addEventListener('pointerdown', ev => ev.stopPropagation(), true);
				el.addEventListener('click', ev => {
					const b = ev.target && ev.target.closest ? ev.target.closest('[data-mk]') : null;
					if (!b) return;
					ev.preventDefault();
					ev.stopPropagation();
					const kind = b.getAttribute('data-mk');
					const rt = Number(el.getAttribute('data-ratio')) || 0;
					self.barHideMenu();
					if (kind === 'cancel') return;
					const mv = self.pick();
					self.barCommit(kind, rt * (mv && isFinite(mv.duration) ? mv.duration : 0));
				}, true);
				this.menu = el;
			}
			if (host && this.menu.parentNode !== host) host.appendChild(this.menu);
			const mv = this.pick();
			const sec = ratio * (mv && isFinite(mv.duration) ? mv.duration : 0);
			const mkBtn = (text, kind, bg) => {
				const b = d.createElement('button');
				b.type = 'button';
				b.setAttribute('data-mk', kind);
				b.textContent = text;
				b.style.cssText = 'display:block;width:100%;padding:5px 10px;border:0;border-radius:6px;cursor:pointer;'
					+ 'font:600 11.5px/1.3 -apple-system,"Microsoft YaHei",sans-serif;color:#fff;background:' + bg + ';text-align:left;white-space:nowrap;';
				return b;
			};
			this.menu.replaceChildren(
				mkBtn(T('设为片头结束') + ' · ' + this.fmtTime(sec), 'intro', 'rgba(255,0,0,.85)'),
				mkBtn(T('设为片尾开始') + ' · ' + this.fmtTime(sec), 'outro', 'rgba(255,0,0,.55)'),
				mkBtn(T('取消'), 'cancel', 'rgba(255,255,255,.12)')
			);
			this.menu.setAttribute('data-ratio', String(ratio));
			const r = this.edgeRect();
			const w = window.innerWidth || 9999;
			const x = r ? (r.left + ratio * r.width) : 0;
			this.menu.style.display = 'flex';
			const mw = this.menu.offsetWidth || 150;
			const left = Math.max(6, Math.min(w - mw - 6, x - mw / 2));
			this.menu.style.left = Math.round(left) + 'px';
			if (this.pos() === 'top') { this.menu.style.bottom = 'auto'; this.menu.style.top = (this.height() + 8) + 'px'; }
			else { this.menu.style.top = 'auto'; this.menu.style.bottom = (this.height() + 8) + 'px'; }
		},
		barHideMenu() {
			if (this.menu && this.menu.style.display !== 'none') this.menu.style.display = 'none';
		},
		bindBar() {
			if (this.bound || !this.box) return;
			this.bound = true;
			const box = this.box;
			const self = this;
			let drag = null;
			let press = null;
			let hold = 0;
			const clearHold = () => { if (hold) { clearTimeout(hold); hold = 0; } };
			const inHandle = ev => (ev.target && ev.target.closest ? ev.target.closest('.gt-edge-mark-intro,.gt-edge-mark-outro') : null);
			box.addEventListener('contextmenu', ev => {
				if (!self.barOn()) return;
				ev.preventDefault();
				ev.stopPropagation();
				self.barMenu(self.edgeRatio(ev.clientX));
			}, true);
			box.addEventListener('pointerdown', ev => {
				if (!self.barOn()) return;
				const mv = self.pick();
				if (!mv || !isFinite(mv.duration) || mv.duration <= 0) return;
				if (ev.button === 2) return;
				self.barHideMenu();
				const h = inHandle(ev);
				if (h) {
					ev.preventDefault();
					ev.stopPropagation();
					const kind = h.classList.contains('gt-edge-mark-intro') ? 'intro' : 'outro';
					drag = { kind: kind, el: h };
					clearHold();
					press = null;
					self.barTip((kind === 'intro' ? T('片头结束') : T('片尾开始')) + ' ' + self.fmtTime(self.barMarkSec(kind)), self.edgeRatio(ev.clientX));
					try { box.setPointerCapture(ev.pointerId); } catch (e) {}
					return;
				}
				ev.preventDefault();
				ev.stopPropagation();
				const k0 = self.edgeRatio(ev.clientX);
				if (ev.shiftKey) { self.barCommit('intro', k0 * mv.duration); return; }
				if (ev.altKey) { self.barCommit('outro', k0 * mv.duration); return; }
				press = { x: ev.clientX, moved: false };
				try { box.setPointerCapture(ev.pointerId); } catch (e) {}
				self.barSeek(k0);
				clearHold();
				// 长按不动 → 弹菜单（触屏没有 Shift / Alt，靠这个入口）
				hold = setTimeout(() => { hold = 0; press = null; self.barMenu(k0); }, 550);
			});
			box.addEventListener('pointermove', ev => {
				const mv = self.pick();
				if (!mv || !isFinite(mv.duration)) return;
				if (drag) {
					ev.preventDefault();
					const k = self.edgeRatio(ev.clientX);
					drag.el.style.left = (k * 100).toFixed(3) + '%';
					self.barTip((drag.kind === 'intro' ? T('片头结束') : T('片尾开始')) + ' ' + self.fmtTime(k * mv.duration), k);
					return;
				}
				if (!press) return;
				if (Math.abs(ev.clientX - press.x) > 3) { press.moved = true; clearHold(); }
				if (press.moved) { ev.preventDefault(); self.barSeek(self.edgeRatio(ev.clientX)); }
			});
			const finish = () => {
				clearHold();
				if (drag) {
					const kind = drag.kind;
					const el = drag.el;
					drag = null;
					const mv = self.pick();
					const k = Math.max(0, Math.min(1, (parseFloat(el.style.left) || 0) / 100));
					if (mv && isFinite(mv.duration) && mv.duration > 0) self.barCommit(kind, k * mv.duration);
					else self.barHideTip();
				}
				press = null;
			};
			box.addEventListener('pointerup', finish, true);
			box.addEventListener('pointercancel', () => { clearHold(); drag = null; press = null; self.barHideTip(); }, true);
			box.addEventListener('dblclick', ev => {
				const h = inHandle(ev);
				if (!h) return;
				ev.preventDefault();
				ev.stopPropagation();
				const mv = self.pick();
				const sec = self.barMarkSec(h.classList.contains('gt-edge-mark-intro') ? 'intro' : 'outro');
				if (mv && isFinite(mv.duration) && mv.duration > 0 && isFinite(sec)) self.barSeek(sec / mv.duration);
			}, true);
			d.addEventListener('pointerdown', () => { self.barHideMenu(); }, true);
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
			d.addEventListener(n, () => { this.mount(); this.tick(); }, true);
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
								body.appendChild(g.row(T('进度条上可直接标片头片尾'), g.check(GM_getValue('gm_h5_edge_tap', true) !== false, on => {
									GM_setValue('gm_h5_edge_tap', on);
					self.applyStyle();
					self.tick();
									g.render('progress');
								})));
				body.appendChild(g.note(T('单击定位；Shift+单击 设片头结束；Alt+单击 设片尾开始；右键 / 长按 弹出选择；红色竖线可拖动微调。')));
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
