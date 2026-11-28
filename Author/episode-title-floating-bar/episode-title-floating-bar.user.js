// ==UserScript==
// @name         剧名集数·左侧悬浮条
// @namespace    drama-hud
// @version      1.1.0
// @updateURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/episode-title-floating-bar/episode-title-floating-bar.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/episode-title-floating-bar/episode-title-floating-bar.user.js
// @description  在页面左侧固定显示当前剧名与集数；爱奇艺做了专门适配，其他站点走通用识别。可拖动、可收起、可手动修正
// @author       -
// @match        *://*/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  /* =========================================================
   * 1. 配置区（按需改这里）
   * =======================================================*/
  const CONFIG = {
    // 站点白名单：留空 = 所有站点生效；例如 ['iqiyi.com', 'bilibili.com']
    siteWhitelist: [],

    // 识别不到剧名/集数时是否隐藏面板（false = 显示占位提示，方便确认脚本在跑）
    hideWhenNotFound: false,

    // 兜底轮询间隔（毫秒）
    pollInterval: 1500,

    // 面板初始纵向位置（屏幕高度百分比）
    topPercent: 38,

    // —— 爱奇艺专用 ——
    iqiyi: {
      // 只在播放页/专辑页显示（首页、搜索页、频道页不显示，避免显示成"爱奇艺"）
      onlyOnContentPage: true,
      // 集数文案单位，识别出综艺"第N期"、动漫"第N话"时自动切换，这里只做兜底
      defaultUnit: '集',
    },

    // 自定义文本来源，优先级最高；返回字符串。为 null 时用对应站点的适配器
    getSourceText: null,

    // 自定义解析，优先级最高；返回 { drama, episode, unit }
    parse: null,
  };

  if (CONFIG.siteWhitelist.length) {
    const hit = CONFIG.siteWhitelist.some(
      (d) => location.hostname === d || location.hostname.endsWith('.' + d)
    );
    if (!hit) return;
  }

  /* =========================================================
   * 2. 纯逻辑：文本清洗 / 集数识别
   * =======================================================*/
  /* --- 纯逻辑开始 --- */
  const CN_DIGIT = { 零: 0, 〇: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  const CN_UNIT = { 十: 10, 百: 100, 千: 1000, 万: 10000 };
  const NUM_SRC = '[0-9]+|[零〇一二三四五六七八九十百千万两]+';

  const UNIT_MAP = { 集: '集', 话: '话', 話: '话', 回: '回', 期: '期' };

  function normalizeText(s) {
    return String(s || '')
      .replace(/[\uFF10-\uFF19]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cnToNum(s) {
    s = String(s);
    if (/^\d+$/.test(s)) return parseInt(s, 10);
    let total = 0;
    let cur = 0;
    for (const ch of s) {
      if (Object.prototype.hasOwnProperty.call(CN_DIGIT, ch)) {
        cur = CN_DIGIT[ch];
      } else if (Object.prototype.hasOwnProperty.call(CN_UNIT, ch)) {
        const u = CN_UNIT[ch];
        if (u === 10000) {
          total = (total + (cur || 1)) * 10000;
          cur = 0;
        } else {
          total += (cur || 1) * u;
          cur = 0;
        }
      }
    }
    return total + cur;
  }

  // 集数识别：返回 { n, unit } 或 null
  function findEpisode(text) {
    let m;
    if ((m = new RegExp('第\\s*(' + NUM_SRC + ')\\s*(集|话|話|回|期)').exec(text))) {
      return { n: cnToNum(m[1]), unit: UNIT_MAP[m[2]] || '集' };
    }
    if ((m = new RegExp('更新至\\s*(' + NUM_SRC + ')\\s*(集|话|話|回|期)').exec(text))) {
      return { n: cnToNum(m[1]), unit: UNIT_MAP[m[2]] || '集' };
    }
    if ((m = /S\s*[0-9]{1,2}\s*E\s*([0-9]{1,4})/i.exec(text))) {
      return { n: parseInt(m[1], 10), unit: '集' };
    }
    if ((m = /(?:^|[^A-Za-z])(?:EP?|Episode)\s*[-_. ]?\s*0*([0-9]{1,4})(?![0-9])/i.exec(text))) {
      return { n: parseInt(m[1], 10), unit: '集' };
    }
    return null;
  }

  const NOISE = /(高清|超清|蓝光|原画|4K|1080P|720P|HD|在线观看|免费观看|免费播放|免费|完整版|无删减|未删减|中文字幕|中字|国语版|粤语版|国语|粤语|日语|英语|电视剧|连续剧|动漫|动画|综艺|电影|正片|抢先版|TC版|更新至|更新到|更新|连载中|未完结|Season\s*\d+|S\d{1,2})/gi;
  const SEP_RE = /\s*[|｜]\s*|\s*[-–—_·:：]\s*|\s*[_/\\]\s*|\n+/;

  // 清洗剧名
  function cleanDrama(raw) {
    return String(raw || '')
      .replace(/[【\[（(][^】\]）)]*[】\]）)]/g, ' ')
      .replace(/[《》「」『』“”"]/g, '')
      .replace(new RegExp('第\\s*(' + NUM_SRC + ')\\s*[集话話回期]', 'g'), ' ')
      .replace(new RegExp('(?:更新至|全)\\s*(' + NUM_SRC + ')\\s*[集话話回期]', 'g'), ' ')
      .replace(/S\s*[0-9]{1,2}\s*E\s*[0-9]{1,4}/gi, ' ')
      .replace(/(?:^|[^A-Za-z])(?:EP?|Episode)\s*[-_. ]?\s*0*[0-9]{1,4}(?![0-9])/gi, ' ')
      .replace(NOISE, ' ')
      .replace(/[|｜\-–—_·:：/\\]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // 通用解析
  function parseText(raw) {
    const text = normalizeText(raw);
    const hit = findEpisode(text);
    const episode = hit ? hit.n : null;
    const unit = hit ? hit.unit : '集';

    let drama = '';
    const bm = /《([^》]{1,40})》/.exec(text);
    if (bm) drama = cleanDrama(bm[1]);

    if (!drama) {
      const segs = text.split(SEP_RE).map((s) => s.trim()).filter(Boolean);
      for (const seg of segs) {
        const c = cleanDrama(seg);
        if (c && c.length >= 2 && !/^[0-9]+$/.test(c)) {
          drama = c;
          break;
        }
      }
    }
    if (!drama) drama = cleanDrama(text).slice(0, 40);

    return { drama: drama, episode: episode, unit: unit };
  }

  // 爱奇艺专用解析
  function parseIQiyi(raw) {
    const text = normalizeText(raw);
    const hit = findEpisode(text);
    const episode = hit ? hit.n : null;
    const unit = hit ? hit.unit : CONFIG.iqiyi.defaultUnit;

    let drama = '';
    // 标题最常见： 《狂飙》电视剧第1集-全集高清正版免费在线观看-爱奇艺
    const bm = /《([^》]{1,40})》/.exec(text);
    if (bm) drama = cleanDrama(bm[1]);

    if (!drama) {
      // 标题形如： 狂飙 第1集 - 官方高清视频在线观看 - 爱奇艺
      const segs = text.split(/\s*[-|｜]\s*/).map((s) => s.trim()).filter(Boolean);
      for (const seg of segs) {
        const c = cleanDrama(seg);
        if (
          c &&
          c.length >= 2 &&
          c !== '爱奇艺' &&
          !/^[0-9]+$/.test(c) &&
          !new RegExp('^第\\s*' + NUM_SRC + '\\s*[集话話回期]$').test(c)
        ) {
          drama = c;
          break;
        }
      }
    }

    // 去掉结尾残留的站点/类型词
    drama = drama
      .replace(/(爱奇艺|电视剧|电影|综艺|动漫|动画|正版|免费|全集|高清|官方)\s*$/g, '')
      .replace(/[·:]+$/g, '')
      .trim();

    return { drama: drama, episode: episode, unit: unit };
  }
  /* --- 纯逻辑结束 --- */

  /* =========================================================
   * 3. 站点适配器
   * =======================================================*/
  function genericSourceText() {
    const parts = [document.title || ''];
    const og = document.querySelector('meta[property="og:title"], meta[name="og:title"], meta[name="title"]');
    if (og && og.getAttribute('content')) parts.push(og.getAttribute('content'));
    const heads = document.querySelectorAll('h1, h2');
    for (let i = 0; i < heads.length && i < 4; i++) {
      const t = (heads[i].textContent || '').trim();
      if (t && t.length <= 50) parts.push(t);
    }
    return parts.join(' | ');
  }

  // 爱奇艺：标题 + 播放页里的"正在播放/当前选集"文本
  function iqiyiSourceText() {
    const parts = [document.title || ''];
    const og = document.querySelector('meta[property="og:title"], meta[name="og:title"], meta[name="title"]');
    if (og && og.getAttribute('content')) parts.push(og.getAttribute('content'));

    const SELECTORS = [
      '[class*="play-list"] [class*="selected"]',
      '[class*="play-list"] [class*="active"]',
      '[class*="playList"] [class*="active"]',
      '[class*="play-list"] [class*="playing"]',
      '[class*="episode"] [class*="selected"]',
      '[class*="episode"] [class*="active"]',
      '[class*="albumPlay"] [class*="active"]',
      '[class*="curr"]',
      '.iqp-title',
      '[class*="videoTitle"]',
      '[class*="video-title"]',
    ];
    for (const sel of SELECTORS) {
      let el = null;
      try {
        el = document.querySelector(sel);
      } catch (e) {
        el = null;
      }
      const t = el ? (el.textContent || '').trim() : '';
      if (t && t.length <= 60) parts.push(t);
    }
    return parts.join(' | ');
  }

  const isIQiyi = /(^|\.)iqiyi\.com$|(^|\.)iq\.com$/i.test(location.hostname);

  const IQIYI_ADAPTER = {
    name: '爱奇艺',
    gate: function () {
      if (!CONFIG.iqiyi.onlyOnContentPage) return true;
      // 播放页 v_xxx.html / 移动页 w_xxx.html / 专辑页 a_xxx.html / iq.com album
      return /\/[vw]_[0-9a-z]+\.html/i.test(location.pathname) || /\/album\//i.test(location.pathname);
    },
    sourceText: iqiyiSourceText,
    parse: parseIQiyi,
  };

  const GENERIC_ADAPTER = {
    name: '通用',
    gate: function () {
      return true;
    },
    sourceText: genericSourceText,
    parse: parseText,
  };

  const ADAPTER = isIQiyi ? IQIYI_ADAPTER : GENERIC_ADAPTER;

  /* =========================================================
   * 4. UI 与交互
   * =======================================================*/
  const OV_KEY = 'drama-hud-override:' + location.hostname;
  const POS_KEY = 'drama-hud-top-ratio:' + location.hostname;

  let override = loadJSON(OV_KEY, {});
  let topRatio = loadJSON(POS_KEY, CONFIG.topPercent / 100);

  function loadJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      if (v == null) return fallback;
      const o = JSON.parse(v);
      return o == null ? fallback : o;
    } catch (e) {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      /* ignore */
    }
  }

  const CSS = `
#dh-root{position:fixed!important;left:0!important;z-index:2147483000!important;
  display:flex!important;align-items:center!important;margin:0!important;padding:0!important;
  transform:translateY(-50%)!important;transition:opacity .18s ease!important;
  font:400 13px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif!important;
  pointer-events:auto!important;}
#dh-card{display:flex;flex-direction:column;gap:2px;max-width:200px;box-sizing:border-box;
  padding:9px 12px 9px 9px;background:rgba(16,18,24,.86);color:#fff;border-left:3px solid #e8453c;
  border-radius:0 10px 10px 0;box-shadow:0 8px 24px rgba(0,0,0,.35);
  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
  cursor:grab;user-select:none;-webkit-user-select:none;}
#dh-card.dh-dragging{cursor:grabbing;}
#dh-drama{font-size:12px;font-weight:600;opacity:.92;letter-spacing:.02em;line-height:1.35;
  word-break:break-word;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;}
#dh-ep{font-size:19px;font-weight:700;color:#ff6b63;line-height:1.15;letter-spacing:.01em;
  font-variant-numeric:tabular-nums;white-space:nowrap;}
#dh-tab{display:none;writing-mode:vertical-rl;padding:8px 5px;background:rgba(16,18,24,.86);
  color:#ff6b63;font-size:12px;font-weight:600;letter-spacing:.16em;border-radius:0 8px 8px 0;
  box-shadow:0 6px 18px rgba(0,0,0,.3);cursor:pointer;user-select:none;
  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);}
#dh-root.dh-min #dh-card{display:none!important;}
#dh-root.dh-min #dh-tab{display:block!important;}
@media print{#dh-root{display:none!important;}}
`;

  const styleEl = document.createElement('style');
  styleEl.textContent = CSS;
  (document.head || document.documentElement).appendChild(styleEl);

  const root = document.createElement('div');
  root.id = 'dh-root';
  root.innerHTML =
    '<div id="dh-card" title="拖动调整位置 · 双击文字可手动修改 · Alt+D 收起/展开">' +
    '<div id="dh-drama">正在识别…</div><div id="dh-ep">—</div></div>' +
    '<div id="dh-tab" title="展开">剧集</div>';

  const card = root.querySelector('#dh-card');
  const dramaEl = root.querySelector('#dh-drama');
  const epEl = root.querySelector('#dh-ep');
  const tab = root.querySelector('#dh-tab');

  function applyTop() {
    const h = window.innerHeight || document.documentElement.clientHeight || 800;
    root.style.setProperty('top', Math.round(h * topRatio) + 'px', 'important');
  }

  function placeRoot() {
    const fsEl = document.fullscreenElement;
    const parent = fsEl || document.body;
    if (parent && root.parentNode !== parent) parent.appendChild(root);
  }

  function render(info) {
    const drama = override.drama || info.drama || '';
    const ep = override.episode != null ? override.episode : info.episode;
    const unit = info.unit || '集';

    dramaEl.textContent = drama || '未识别剧名';
    dramaEl.style.setProperty('opacity', drama ? '.92' : '.45', 'important');

    if (ep != null && isFinite(ep)) {
      epEl.textContent = '第 ' + ep + ' ' + unit;
      epEl.style.setProperty('font-size', '19px', 'important');
      epEl.style.setProperty('color', '#ff6b63', 'important');
    } else {
      epEl.textContent = '集数未识别';
      epEl.style.setProperty('font-size', '12px', 'important');
      epEl.style.setProperty('color', 'rgba(255,255,255,.55)', 'important');
    }

    const empty = !drama && ep == null;
    if (empty && (CONFIG.hideWhenNotFound || !ADAPTER.gate())) {
      root.style.setProperty('display', 'none', 'important');
    } else {
      root.style.setProperty('display', 'flex', 'important');
    }
  }

  let lastRaw = null;
  let timer = null;

  function refresh(force) {
    if (!ADAPTER.gate()) {
      root.style.setProperty('display', 'none', 'important');
      return;
    }
    if (!root.isConnected) placeRoot();

    const raw =
      typeof CONFIG.getSourceText === 'function'
        ? String(CONFIG.getSourceText() || '')
        : ADAPTER.sourceText();
    if (!force && raw === lastRaw) return;
    lastRaw = raw;

    let info;
    if (typeof CONFIG.parse === 'function') {
      try {
        const r = CONFIG.parse(raw);
        info = r && typeof r === 'object' ? r : { drama: '', episode: null, unit: '集' };
      } catch (e) {
        info = { drama: '', episode: null, unit: '集' };
      }
    } else {
      try {
        info = ADAPTER.parse(raw);
      } catch (e) {
        info = parseText(raw);
      }
    }
    render(info);
  }

  function schedule() {
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      refresh(false);
    }, 200);
  }

  /* ---- 拖动 ---- */
  let dragging = false;
  let startY = 0;
  let startTop = 0;

  card.addEventListener('mousedown', function (e) {
    if (e.button !== 0) return;
    const rect = root.getBoundingClientRect();
    startTop = rect.top + rect.height / 2;
    startY = e.clientY;
    dragging = true;
    card.classList.add('dh-dragging');
    e.preventDefault();
  });

  window.addEventListener(
    'mousemove',
    function (e) {
      if (!dragging) return;
      const h = window.innerHeight || 800;
      let center = startTop + (e.clientY - startY);
      center = Math.max(48, Math.min(h - 48, center));
      root.style.setProperty('top', Math.round(center) + 'px', 'important');
    },
    true
  );

  window.addEventListener(
    'mouseup',
    function () {
      if (!dragging) return;
      dragging = false;
      card.classList.remove('dh-dragging');
      const rect = root.getBoundingClientRect();
      const h = window.innerHeight || 800;
      topRatio = Math.max(0.06, Math.min(0.94, (rect.top + rect.height / 2) / h));
      saveJSON(POS_KEY, topRatio);
    },
    true
  );

  window.addEventListener('resize', applyTop);

  /* ---- 手动修正 ---- */
  dramaEl.addEventListener('dblclick', function (e) {
    e.preventDefault();
    e.stopPropagation();
    const cur = override.drama || dramaEl.textContent || '';
    const v = window.prompt('手动设置剧名（留空 = 恢复自动识别）', cur === '未识别剧名' ? '' : cur);
    if (v === null) return;
    const t = v.trim();
    if (t) override.drama = t;
    else delete override.drama;
    saveJSON(OV_KEY, override);
    lastRaw = null;
    refresh(true);
  });

  epEl.addEventListener('dblclick', function (e) {
    e.preventDefault();
    e.stopPropagation();
    const cur = override.episode != null ? String(override.episode) : '';
    const v = window.prompt('手动设置集数（数字，留空 = 恢复自动识别）', cur);
    if (v === null) return;
    const t = v.trim();
    if (t && isFinite(Number(t))) override.episode = Number(t);
    else delete override.episode;
    saveJSON(OV_KEY, override);
    lastRaw = null;
    refresh(true);
  });

  /* ---- 收起 / 展开 ---- */
  function toggleMin() {
    root.classList.toggle('dh-min');
    if (!root.classList.contains('dh-min')) refresh(true);
  }
  card.addEventListener('dblclick', function (e) {
    if (e.target === card) {
      e.preventDefault();
      toggleMin();
    }
  });
  tab.addEventListener('click', toggleMin);

  document.addEventListener('keydown', function (e) {
    if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'd' || e.key === 'D')) {
      e.preventDefault();
      toggleMin();
    }
  });

  document.addEventListener('fullscreenchange', placeRoot);
  document.addEventListener('webkitfullscreenchange', placeRoot);

  /* ---- 启动 ---- */
  applyTop();
  placeRoot();
  (function boot() {
    if (document.body) {
      placeRoot();
      refresh(true);
    } else {
      setTimeout(boot, 200);
    }
  })();

  try {
    const mo = new MutationObserver(schedule);
    mo.observe(document.head || document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  } catch (e) {
    /* ignore */
  }
  setInterval(function () {
    refresh(false);
  }, CONFIG.pollInterval);

  // 调试入口
  window.__DRAMA_HUD__ = {
    adapter: ADAPTER.name,
    parseText: parseText,
    parseIQiyi: parseIQiyi,
    refresh: function () {
      lastRaw = null;
      refresh(true);
    },
    reset: function () {
      override = {};
      saveJSON(OV_KEY, override);
      lastRaw = null;
      refresh(true);
    },
  };
})();
//（注：内容由AI生成）
