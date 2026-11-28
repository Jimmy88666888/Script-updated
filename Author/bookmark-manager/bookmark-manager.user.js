// ==UserScript==
// @name         菜单版书签管理 (坚果云WebDAV + 正则自动分类)
// @namespace    http://tampermonkey.net/
// @version      3.0
// @updateURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/bookmark-manager/bookmark-manager.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/bookmark-manager/bookmark-manager.user.js
// @description  收藏网页自动按正则规则分组归档，支持坚果云WebDAV同步、合并、导出HTML
// @author       You
// @match        *://*/*
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_xmlhttpRequest
// @connect      dav.jianguoyun.com
// ==/UserScript==

(function () {
    'use strict';

    // ============ 配置区（改成你自己的）============
    const WEBDAV_URL = 'https://dav.jianguoyun.com/dav/bookmarks/bookmarks.json';
    const WEBDAV_USER = '你的坚果云邮箱';
    const WEBDAV_PASS = '你的坚果云应用密码';
    // ==============================================

    /*
     * ==================== 分类规则 ====================
     * 1. 每个分组用一组正则表达式(patterns)匹配，命中任意一条即归入该组；
     * 2. 匹配对象是完整 URL（已转小写），因此可以匹配域名、子域名、路径、参数；
     * 3. 数组顺序即匹配优先级：排在前面的组先命中。
     *    注意：专用子服务模式（如 docs.google.com / pan.baidu.com / mail.qq.com）
     *    必须放在其泛域名所在组（如 google.com -> 搜索/导航）之前，否则会被误分类；
     * 4. 新增分组：复制一行 { name: '分组名', patterns: [正则1, 正则2] },
     *    放到合适位置即可，其余代码无需改动。
     * ==================================================
     */
    const CATEGORIES = [
        { name: 'AI/人工智能', patterns: [
            /(^|\.)openai\./, /chatgpt/, /(^|\.)claude\.ai/, /anthropic/,
            /gemini\.google/, /bard\.google/, /aistudio\.google/,
            /huggingface\./, /kimi\./, /moonshot\.cn/, /doubao\.com/,
            /deepseek\.com/, /volcengine/, /yiyan\.baidu/, /tongyi\.aliyun/,
            /qwen/, /ollama/, /lmarena/, /copilot\.microsoft/
        ]},
        { name: '视频', patterns: [
            /(^|\.)youtube\./, /(^|\.)bilibili\./, /(^|\.)b23\.tv/,
            /(^|\.)douyin\./, /(^|\.)iqiyi\./, /(^|\.)youku\./,
            /(^|\.)vimeo\./, /(^|\.)netflix\./, /(^|\.)huya\./,
            /(^|\.)douyu\./, /(^|\.)twitch\./, /(^|\.)v\.qq\.com/
        ]},
        { name: '购物', patterns: [
            /(^|\.)taobao\./, /(^|\.)tmall\./, /(^|\.)jd\.com/, /(^|\.)jingdong\./,
            /(^|\.)amazon\./, /(^|\.)1688\./, /pinduoduo/, /(^|\.)suning\./
        ]},
        { name: '音乐', patterns: [
            /(^|\.)spotify\./, /(^|\.)y\.qq\.com/, /(^|\.)kg\.qq\.com/, /music\.163\./,
            /(^|\.)kugou\./, /(^|\.)netease\./, /(^|\.)ximalaya\./,
            /cloudmusic/, /(^|\.)podcasts\./
        ]},
        { name: '游戏', patterns: [
            /(^|\.)steampowered\./, /steamcommunity\./, /(^|\.)epicgames\./,
            /battle\.net/, /(^|\.)wegame\./, /game\.qq\.com/,
            /(^|\.)playstation\./, /(^|\.)xbox\./, /(^|\.)nintendo\./,
            /(^|\.)riotgames\./, /(^|\.)gog\.com/, /(^|\.)minecraft\./
        ]},
        { name: '开发/技术', patterns: [
            /(^|\.)github\./, /(^|\.)gitlab\./, /(^|\.)stackoverflow\./,
            /(^|\.)csdn\./, /(^|\.)juejin\./, /(^|\.)npmjs\./,
            /(^|\.)python\./, /(^|\.)mdn\./, /(^|\.)w3schools\./,
            /(^|\.)docker\./, /(^|\.)kubernetes\./, /(^|\.)vercel\./,
            /(^|\.)netlify\./, /(^|\.)cloudflare\./, /(^|\.)aws\./,
            /(^|\.)aliyun\.com/, /(^|\.)tencentcloud\./, /(^|\.)azure\./,
            /news\.ycombinator/
        ]},
        { name: '学习/教育', patterns: [
            /(^|\.)coursera\./, /(^|\.)udemy\./, /edx\.org/, /khanacademy\./,
            /icourse163\./, /(^|\.)imooc\./, /geekbang\./, /study\.163\./,
            /(^|\.)xuetangx\./, /leetcode\./, /geeksforgeeks\./
        ]},
        { name: '工作/办公', patterns: [
            /(^|\.)dingtalk\./, /(^|\.)feishu\./, /larksuite\./, /teams\.microsoft/,
            /(^|\.)zoom\./, /slack\.com/, /(^|\.)trello\./, /jira\.atlassian/,
            /confluence\./, /(^|\.)asana\./, /(^|\.)wps\.cn/, /(^|\.)office\.com/,
            /(^|\.)kdocs\./, /microsoft365/, /calendar\.google/, /meet\.google/
        ]},
        { name: '文档/笔记', patterns: [
            /docs\.google/, /(^|\.)notion\./, /(^|\.)obsidian\./,
            /(^|\.)onenote\./, /(^|\.)wolai\./, /(^|\.)yuque\./,
            /(^|\.)flowus\./, /wenku\.baidu/
        ]},
        { name: '邮箱', patterns: [
            /mail\.google/, /(^|\.)gmail\./, /(^|\.)outlook\./,
            /(^|\.)foxmail\./, /mail\.163\./, /(^|\.)126\.com/, /163\.net/,
            /qiye\.163/, /exmail\.qq/, /mail\.qq\.com/
        ]},
        { name: '云盘/文件', patterns: [
            /drive\.google/, /(^|\.)dropbox\./, /(^|\.)onedrive\./,
            /(^|\.)aliyundrive\./, /(^|\.)quark\./, /(^|\.)jianguoyun\./,
            /pan\.baidu/, /(^|\.)lanzou/, /(^|\.)weiyun\./, /(^|\.)123pan/
        ]},
        { name: '阅读/小说', patterns: [
            /(^|\.)qidian\.com/, /(^|\.)17k\.com/, /(^|\.)zongheng\.com/,
            /fanqienovel/, /book\.douban/
        ]},
        { name: '金融/理财', patterns: [
            /(^|\.)alipay\./, /(^|\.)icbc\./, /(^|\.)ccb\./, /(^|\.)boc\.cn/,
            /(^|\.)cmbchina\./, /(^|\.)xueqiu\./, /eastmoney\./, /10jqka\./,
            /(^|\.)binance\./, /okx\.com/, /(^|\.)huobi\./, /coinbase\./,
            /(^|\.)bybit\./, /gushitong\.baidu/
        ]},
        { name: '旅行/出行', patterns: [
            /maps\.google/, /(^|\.)amap\./, /(^|\.)ctrip\./, /trip\.com/,
            /(^|\.)qunar\./, /(^|\.)fliggy\./, /(^|\.)12306\.cn/,
            /(^|\.)didi\./, /(^|\.)airbnb\./, /booking\.com/, /(^|\.)uber\./
        ]},
        { name: '生活/本地服务', patterns: [
            /(^|\.)meituan\./, /(^|\.)dianping\./, /ele\.me/
        ]},
        { name: '图片', patterns: [
            /(^|\.)imgur\./, /(^|\.)unsplash\./, /(^|\.)pexels\./,
            /(^|\.)pinterest\./, /(^|\.)flickr\./, /(^|\.)500px\./,
            /photos\.google/, /(^|\.)flaticon/
        ]},
        { name: '社交', patterns: [
            /(^|\.)weibo\./, /(^|\.)twitter\./, /(^|\.)x\.com/,
            /(^|\.)facebook\./, /(^|\.)instagram\./, /(^|\.)t\.me/,
            /(^|\.)telegram\./, /(^|\.)discord\./, /(^|\.)zhihu\./,
            /(^|\.)qq\.com/, /(^|\.)reddit\./, /(^|\.)xiaohongshu\./,
            /(^|\.)douban\./, /tieba\.baidu/
        ]},
        { name: '新闻/资讯', patterns: [
            /(^|\.)news\./, /(^|\.)xinhua\./, /people\.com/, /(^|\.)sina\.com/,
            /(^|\.)163\.com/, /(^|\.)cnn\./, /(^|\.)bbc\./, /thepaper\./,
            /(^|\.)jiemian\./, /caixin\./, /(^|\.)huxiu\./, /(^|\.)36kr\./,
            /(^|\.)ithome\./, /cnbeta\./, /news\.google/
        ]},
        { name: '搜索/导航', patterns: [
            /(^|\.)google\./, /(^|\.)baidu\./, /(^|\.)bing\./,
            /duckduckgo\./, /(^|\.)yandex\./
        ]},
    ];
    const DEFAULT_CATEGORY = '其他';
    // ==============================================

    let bookmarks = GM_getValue('bookmarks', []);

    function classify(url) {
        try {
            // 去掉协议前缀（https:// 等），使 (^|\.) 类边界对裸域名同样生效
            const u = String(url).toLowerCase().replace(/^[a-z][a-z0-9+.-]*:\/\//, '');
            for (const cat of CATEGORIES) {
                for (const re of cat.patterns) {
                    if (re.test(u)) return cat.name;
                }
            }
        } catch (e) {}
        return DEFAULT_CATEGORY;
    }

    function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

    function addCurrent() {
        const title = document.title || location.hostname;
        const url = location.href;
        const category = classify(url);
        bookmarks.push({ id: uid(), title, url, category, time: Date.now() });
        GM_setValue('bookmarks', bookmarks);
        alert('已收藏 →【' + category + '】\n' + title);
    }

    function exportHtml() {
        const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const groups = {};
        bookmarks.forEach((b) => { (groups[b.category] = groups[b.category] || []).push(b); });

        let html = '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">\n<TITLE>Bookmarks</TITLE>\n<H1>Bookmarks</H1>\n<DL><p>\n';
        Object.keys(groups).forEach((cat) => {
            html += `    <DT><H3>${esc(cat)}</H3>\n    <DL><p>\n`;
            groups[cat].forEach((b) => {
                html += `        <DT><A HREF="${esc(b.url)}" ADD_DATE="${b.time || ''}">${esc(b.title)}</A></DT>\n`;
            });
            html += '    </DL><p>\n';
        });
        html += '</DL><p>\n';

        const blob = new Blob([html], { type: 'text/html' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'bookmarks.html';
        a.click();
    }

    function authHeader() { return 'Basic ' + btoa(unescape(encodeURIComponent(WEBDAV_USER + ':' + WEBDAV_PASS))); }

    function ensureDirAndPut(body, cb) {
        const parts = WEBDAV_URL.split('/').filter(Boolean).slice(3); // 去掉 https://dav.jianguoyun.com/
        const dirs = [];
        for (let i = 0; i < parts.length - 1; i++) dirs.push(parts.slice(0, i + 1).join('/') + '/');
        const mkcol = (idx) => {
            if (idx >= dirs.length) {
                GM_xmlhttpRequest({
                    method: 'PUT',
                    url: WEBDAV_URL,
                    headers: { Authorization: authHeader(), 'Content-Type': 'application/json' },
                    data: body,
                    onload: (r) => cb(r.status >= 200 && r.status < 300, r.status),
                    onerror: () => cb(false, 'network error'),
                });
                return;
            }
            GM_xmlhttpRequest({
                method: 'MKCOL',
                url: 'https://dav.jianguoyun.com/dav/' + dirs[idx],
                headers: { Authorization: authHeader() },
                onload: () => mkcol(idx + 1),
                onerror: () => mkcol(idx + 1),
            });
        };
        mkcol(0);
    }

    function upload() {
        const payload = JSON.stringify({ version: 1, updated: Date.now(), bookmarks }, null, 2);
        ensureDirAndPut(payload, (ok, s) => alert(ok ? '上传成功 (' + bookmarks.length + ' 条)' : '上传失败: ' + s));
    }

    function downloadMerge() {
        GM_xmlhttpRequest({
            method: 'GET',
            url: WEBDAV_URL,
            headers: { Authorization: authHeader() },
            onload: (r) => {
                if (r.status !== 200) return alert('下载失败: ' + r.status);
                try {
                    const obj = JSON.parse(r.responseText);
                    const remote = Array.isArray(obj) ? obj : obj.bookmarks || [];
                    const map = new Map();
                    const walk = (list) => list.forEach((b) => { if (b && b.url) map.set(b.url, b); });
                    walk(remote); walk(bookmarks);
                    bookmarks = Array.from(map.values()).map((b) => ({
                        id: b.id || uid(), title: b.title, url: b.url,
                        category: b.category || classify(b.url), time: b.time || Date.now(),
                    }));
                    GM_setValue('bookmarks', bookmarks);
                    alert('下载并合并完成，共 ' + bookmarks.length + ' 条');
                } catch (e) { alert('解析失败: ' + e.message); }
            },
            onerror: () => alert('下载失败（检查网络/账号/应用密码）'),
        });
    }

    function showList() {
        const groups = {};
        bookmarks.forEach((b) => { (groups[b.category] = groups[b.category] || []).push(b); });
        const lines = ['📚 我的书签（共 ' + bookmarks.length + ' 条）\n'];
        Object.keys(groups).forEach((cat) => {
            lines.push(`【${cat}】(${groups[cat].length})`);
            groups[cat].slice(0, 5).forEach((b) => lines.push('  • ' + b.title));
            if (groups[cat].length > 5) lines.push('  … 等 ' + groups[cat].length + ' 条');
        });
        alert(lines.join('\n'));
    }

    GM_registerMenuCommand('🔖 + 收藏当前页', addCurrent);
    GM_registerMenuCommand('📂 查看书签(按分类)', showList);
    GM_registerMenuCommand('📤 上传到坚果云', upload);
    GM_registerMenuCommand('📥 下载并合并', downloadMerge);
    GM_registerMenuCommand('📄 导出 HTML(含分类文件夹)', exportHtml);
})();