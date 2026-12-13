// ==UserScript==
// @name         多引擎搜索
// @name:en      Multi-Engine Search
// @namespace    https://github.com/Jimmy88666888/Script-updated
// @version      1.1.0
// @updateURL    https://jimmy88666888.github.io/Script-updated/scripts/Local/multi-engine-search/multi-engine-search.user.js
// @downloadURL  https://jimmy88666888.github.io/Script-updated/scripts/Local/multi-engine-search/multi-engine-search.user.js
// @description  一个关键词同时丢给 Google / Bing / 百度 / 搜狗 / 360 / DuckDuckGo / Yahoo / Yandex / Brave / 头条 / 夸克 等主流引擎，支持自定义添加引擎；搜索页自动识别关键词，选中文字快捷键唤起，可后台聚合结果并去重
// @author       Jimmy
// @match        *://*/*
// @run-at       document-end
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @connect      google.com
// @connect      bing.com
// @connect      baidu.com
// @connect      sogou.com
// @connect      so.com
// @connect      duckduckgo.com
// @connect      yahoo.com
// @connect      yandex.com
// @connect      search.brave.com
// @connect      ecosia.org
// @connect      startpage.com
// @connect      qwant.com
// @connect      so.toutiao.com
// @connect      quark.sm.cn
// @connect      m.sm.cn
// @connect      *
// ==/UserScript==

// 更新日志
// 1.1.0  2026-12-13  新增 Yahoo / Yandex / Brave / Ecosia / Startpage / Qwant / 头条搜索 /
//                    夸克 / 神马 九个内置引擎；支持自定义引擎（名称 + 地址模板，可增删并持久化），
//                    未知版面走通用抓取解析；引擎芯片区可滚动；修复一处样式笔误
// 1.0.0  2026-12-13  初版：六引擎并行分发（后台/前台/当前页）、搜索页关键词识别、
//                    选中文字 Alt+S 唤起、后台聚合结果按引擎轮转去重展示、配置持久化

(function () {
  'use strict';

  var VERSION = '1.1.0';
  var CFG_KEY = 'mes_cfg_v1';
  var CUSTOM_COLORS = ['#b39ddb', '#ffab91', '#80cbc4', '#f48fb1', '#c5e1a5', '#90caf9', '#ffe082', '#ce93d8'];

  var DEFAULTS = {
    active: ['google', 'bing', 'baidu', 'sogou', 'so360', 'ddg'],
    openMode: 'bg',      // bg=后台标签 | front=前台标签 | current=当前页
    showFab: 'all',      // all | serp | none
    hotkeyOn: true,
    hotkey: 'Alt+S',
    aggLimit: 10,
    custom: [],
    lastQuery: ''
  };

  /* ------------------------------------------------------------------ *
   * 基础工具
   * ------------------------------------------------------------------ */

  function enc(s) {
    return encodeURIComponent(String(s == null ? '' : s));
  }

  function text(node) {
    if (!node || !node.textContent) return '';
    return node.textContent.replace(/\s+/g, ' ').trim();
  }

  function q1(root, sels) {
    for (var i = 0; i < sels.length; i++) {
      var n = root.querySelector(sels[i]);
      if (n) return n;
    }
    return null;
  }

  function abs(href, base) {
    if (!href) return '';
    try {
      return new URL(href, base).href;
    } catch (e) {
      return '';
    }
  }

  function originOf(url) {
    try {
      return new URL(url).origin;
    } catch (e) {
      return '';
    }
  }

  function trimText(s, max) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    return s.length > max ? s.slice(0, max) + '…' : s;
  }

  // 去掉锚点、www 与常见跟踪参数，用于跨引擎去重
  function normUrl(raw) {
    try {
      var u = new URL(raw);
      u.hash = '';
      var junk = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
        'spm', 'from', 'sa', 'ved', 'usg', 'ei', 'gs_lcp', 'sxsrf', 'oq', 'aqs',
        'sourceid', 'ie', 'rsv_spt', 'rsv_iqid', 'issp', 'rsv_t', 'fr', 'sca_esv'];
      for (var i = 0; i < junk.length; i++) u.searchParams.delete(junk[i]);
      var host = u.hostname.toLowerCase().replace(/^www\./, '');
      var path = u.pathname.replace(/\/+$/, '') || '/';
      var query = u.searchParams.toString();
      return host + path + (query ? '?' + query : '');
    } catch (e) {
      return String(raw || '').toLowerCase();
    }
  }

  // 多组结果按引擎轮转合并，同 URL 只留一条
  function mergeResults(groups, limit) {
    var seen = Object.create(null);
    var cursor = [];
    var out = [];
    var i;
    for (i = 0; i < groups.length; i++) cursor.push(0);
    limit = limit || 60;

    while (out.length < limit) {
      var progressed = false;
      for (i = 0; i < groups.length; i++) {
        var g = groups[i] || [];
        while (cursor[i] < g.length && seen[normUrl(g[cursor[i]].url)]) cursor[i]++;
        if (cursor[i] < g.length) {
          var item = g[cursor[i]++];
          seen[normUrl(item.url)] = true;
          out.push(item);
          progressed = true;
          if (out.length >= limit) break;
        }
      }
      if (!progressed) break;
    }
    return out;
  }

  // 未知版面：从 h2/h3 里的链接、或标题较长的链接里抽结果
  function genericParse(doc, base) {
    var out = [];
    var seen = Object.create(null);
    var anchors = doc.querySelectorAll('h2 a[href], h3 a[href], a[href]');
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      var url = abs(a.getAttribute('href'), base || location.href);
      if (!/^https?:/i.test(url)) continue;
      var t = text(a);
      if (!t || t.length < 6) continue;
      var k = normUrl(url);
      if (seen[k]) continue;
      seen[k] = true;
      var sn = '';
      var box = a.closest('li, article, div, section');
      var p = box ? q1(box, ['p', '.desc', '.text', '.abstract', '.snippet', '.summary', 'span']) : null;
      if (p) {
        var pt = text(p);
        if (pt && pt !== t) sn = pt;
      }
      out.push({ title: t, url: url, snippet: sn });
      if (out.length >= 40) break;
    }
    return out;
  }

  /* ------------------------------------------------------------------ *
   * 内置引擎：搜索地址、聚合地址、结果解析（无 parse 的走 genericParse）
   * ------------------------------------------------------------------ */

  var BUILTINS = [
    {
      id: 'google',
      label: 'Google',
      short: 'G',
      color: '#8ab4f8',
      builtin: true,
      match: function (host) {
        return /(^|\.)google\.[a-z.]+$/i.test(host);
      },
      search: function (q) {
        return 'https://www.google.com/search?q=' + enc(q);
      },
      agg: function (q, n) {
        return 'https://www.google.com/search?hl=zh-CN&num=' + (n + 10) + '&q=' + enc(q);
      },
      parse: function (doc) {
        var out = [];
        var h3s = doc.querySelectorAll('#rso a h3, #search a h3, #main a h3');
        for (var i = 0; i < h3s.length; i++) {
          var h3 = h3s[i];
          var a = h3.closest('a[href]');
          if (!a) continue;
          var url = abs(a.getAttribute('href'), 'https://www.google.com');
          if (!/^https?:/i.test(url)) continue;
          var box = h3.closest('div.g') || h3.closest('div[data-hveid]') || h3.parentElement;
          var sn = box ? q1(box, ['.VwiC3b', '.IsZvec', '.aCOpRe', 'span']) : null;
          out.push({ title: text(h3), url: url, snippet: sn ? text(sn) : '' });
        }
        return out;
      }
    },
    {
      id: 'bing',
      label: 'Bing',
      short: 'B',
      color: '#7fd4a0',
      builtin: true,
      match: function (host) {
        return /(^|\.)bing\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.bing.com/search?q=' + enc(q);
      },
      agg: function (q, n) {
        return 'https://www.bing.com/search?count=' + (n + 10) + '&setlang=zh-Hans&q=' + enc(q);
      },
      parse: function (doc) {
        var out = [];
        var blocks = doc.querySelectorAll('li.b_algo');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h2 a[href]', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), 'https://www.bing.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.b_caption p', '.b_algoSlug', '.b_lineclamp2', '.b_lineclamp3', '.b_lineclamp4']);
          out.push({ title: text(a), url: url, snippet: sn ? text(sn) : '' });
        }
        return out;
      }
    },
    {
      id: 'baidu',
      label: '百度',
      short: '百',
      color: '#7aa7ff',
      builtin: true,
      match: function (host) {
        return /(^|\.)baidu\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.baidu.com/s?wd=' + enc(q);
      },
      agg: function (q, n) {
        return 'https://www.baidu.com/s?ie=utf-8&rn=' + (n + 10) + '&wd=' + enc(q);
      },
      parse: function (doc) {
        var out = [];
        var blocks = doc.querySelectorAll('#content_left > div.result, #content_left > div.result-op, #content_left > div.c-container');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h3 a[href]', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), 'https://www.baidu.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.c-abstract', '.c-span-last', '.content-right_8Zs40', '.c-color-text', '.c-font-normal']);
          out.push({
            title: text(q1(box, ['h3', 'h3 a'])) || text(a),
            url: url,
            snippet: sn ? text(sn) : ''
          });
        }
        return out;
      }
    },
    {
      id: 'sogou',
      label: '搜狗',
      short: '搜',
      color: '#ff9f5a',
      builtin: true,
      match: function (host) {
        return /(^|\.)sogou\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.sogou.com/web?query=' + enc(q);
      },
      agg: function (q, n) {
        return 'https://www.sogou.com/web?num=' + (n + 10) + '&query=' + enc(q);
      },
      parse: function (doc) {
        var out = [];
        var blocks = doc.querySelectorAll('div.vrwrap, div.rb, div.result');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h3 a[href]', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), 'https://www.sogou.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.text-layout', '.str_info', '.ft', 'div.str-text']);
          out.push({
            title: text(q1(box, ['h3', 'h3 a'])) || text(a),
            url: url,
            snippet: sn ? text(sn) : ''
          });
        }
        return out;
      }
    },
    {
      id: 'so360',
      label: '360',
      short: '3',
      color: '#62d2b8',
      builtin: true,
      match: function (host) {
        return /(^|\.)so\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.so.com/s?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://www.so.com/s?pn=1&q=' + enc(q);
      },
      parse: function (doc) {
        var out = [];
        var blocks = doc.querySelectorAll('li.res-list, div.res-list');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h3 a[href]', 'h3 a']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), 'https://www.so.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.res-desc', '.res-rich', '.content']);
          out.push({
            title: text(q1(box, ['h3', 'h3 a'])) || text(a),
            url: url,
            snippet: sn ? text(sn) : ''
          });
        }
        return out;
      }
    },
    {
      id: 'ddg',
      label: 'DuckDuckGo',
      short: 'D',
      color: '#f2a48c',
      builtin: true,
      match: function (host) {
        return /(^|\.)duckduckgo\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://duckduckgo.com/?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://html.duckduckgo.com/html/?q=' + enc(q);
      },
      parse: function (doc) {
        var out = [];
        var blocks = doc.querySelectorAll('div.result');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['a.result__a', 'a[href]']);
          if (!a) continue;
          var href = a.getAttribute('href') || '';
          var url = '';
          try {
            var u = new URL(href, 'https://duckduckgo.com/');
            url = u.searchParams.get('uddg') || u.href;
          } catch (e) {
            url = '';
          }
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.result__snippet']);
          out.push({ title: text(a), url: url, snippet: sn ? text(sn) : '' });
        }
        return out;
      }
    },
    {
      id: 'yahoo',
      label: 'Yahoo',
      short: 'Y',
      color: '#b39ddb',
      builtin: true,
      match: function (host) {
        return /(^|\.)yahoo\.(com|co\.jp|com\.tw|com\.hk|de|fr|co\.uk)$/i.test(host);
      },
      search: function (q) {
        return 'https://search.yahoo.com/search?p=' + enc(q);
      },
      agg: function (q) {
        return 'https://search.yahoo.com/search?p=' + enc(q);
      },
      parse: function (doc) {
        var out = [];
        var blocks = doc.querySelectorAll('div.algo, div.dd.algo, li div.algo');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h3 a[href]', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), 'https://search.yahoo.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.compText', '.aAbs', 'p']);
          out.push({
            title: text(q1(box, ['h3'])) || text(a),
            url: url,
            snippet: sn ? text(sn) : ''
          });
        }
        return out;
      }
    },
    {
      id: 'yandex',
      label: 'Yandex',
      short: 'Yx',
      color: '#ff8a80',
      builtin: true,
      match: function (host) {
        return /(^|\.)yandex\.(com|ru|com\.tr|kz|by|com\.ua|uz|com\.ge)$/i.test(host);
      },
      search: function (q) {
        return 'https://yandex.com/search/?text=' + enc(q);
      },
      agg: function (q) {
        return 'https://yandex.com/search/?text=' + enc(q);
      },
      parse: function (doc) {
        var out = [];
        var blocks = doc.querySelectorAll('li.serp-item, div.serp-item');
        for (var i = 0; i < blocks.length; i++) {
          var box = blocks[i];
          var a = q1(box, ['h2 a[href]', 'a.OrganicTitle-Link', 'a.Link_theme_normal', 'a[href]']);
          if (!a) continue;
          var url = abs(a.getAttribute('href'), 'https://yandex.com');
          if (!/^https?:/i.test(url)) continue;
          var sn = q1(box, ['.OrganicTextContentSpan', '.TextContainer', '.OrganicSubtitle', 'span']);
          out.push({
            title: text(q1(box, ['h2', 'a.OrganicTitle-Link'])) || text(a),
            url: url,
            snippet: sn ? text(sn) : ''
          });
        }
        return out;
      }
    },
    {
      id: 'brave',
      label: 'Brave',
      short: 'Br',
      color: '#fb8c78',
      builtin: true,
      match: function (host) {
        return /(^|\.)search\.brave\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://search.brave.com/search?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://search.brave.com/search?q=' + enc(q);
      }
    },
    {
      id: 'ecosia',
      label: 'Ecosia',
      short: 'Ec',
      color: '#7ee0a1',
      builtin: true,
      match: function (host) {
        return /(^|\.)ecosia\.org$/i.test(host);
      },
      search: function (q) {
        return 'https://www.ecosia.org/search?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://www.ecosia.org/search?q=' + enc(q);
      }
    },
    {
      id: 'startpage',
      label: 'Startpage',
      short: 'Sp',
      color: '#9aa7ff',
      builtin: true,
      match: function (host) {
        return /(^|\.)startpage\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.startpage.com/sp/search?query=' + enc(q);
      },
      agg: function (q) {
        return 'https://www.startpage.com/sp/search?query=' + enc(q);
      }
    },
    {
      id: 'qwant',
      label: 'Qwant',
      short: 'Q',
      color: '#8bd0ff',
      builtin: true,
      match: function (host) {
        return /(^|\.)qwant\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://www.qwant.com/?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://www.qwant.com/?q=' + enc(q);
      }
    },
    {
      id: 'toutiao',
      label: '头条搜索',
      short: '头',
      color: '#ff7b7b',
      builtin: true,
      match: function (host) {
        return /(^|\.)so\.toutiao\.com$/i.test(host);
      },
      search: function (q) {
        return 'https://so.toutiao.com/search?keyword=' + enc(q);
      },
      agg: function (q) {
        return 'https://so.toutiao.com/search?keyword=' + enc(q);
      }
    },
    {
      id: 'quark',
      label: '夸克',
      short: '夸',
      color: '#a0b4ff',
      builtin: true,
      match: function (host) {
        return /(^|\.)(quark\.sm\.cn|quark\.cn)$/i.test(host);
      },
      search: function (q) {
        return 'https://quark.sm.cn/s?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://quark.sm.cn/s?q=' + enc(q);
      }
    },
    {
      id: 'shenma',
      label: '神马',
      short: '神',
      color: '#ffd180',
      builtin: true,
      match: function (host) {
        return /(^|\.)m\.sm\.cn$/i.test(host);
      },
      search: function (q) {
        return 'https://m.sm.cn/s?q=' + enc(q);
      },
      agg: function (q) {
        return 'https://m.sm.cn/s?q=' + enc(q);
      }
    }
  ];

  /* ------------------------------------------------------------------ *
   * 自定义引擎
   * ------------------------------------------------------------------ */

  function applyTemplate(tpl, q) {
    var s = enc(q);
    if (/\{q\}|%s/.test(tpl)) {
      return tpl.replace(/\{q\}|%s/g, function () {
        return s;
      });
    }
    return tpl + s;
  }

  function customSanitize(list) {
    var out = [];
    if (!Array.isArray(list)) return out;
    list.forEach(function (c) {
      if (!c || typeof c !== 'object') return;
      var label = String(c.label || '').trim();
      var tpl = String(c.template || '').trim();
      if (!label || !/^https?:\/\//i.test(tpl)) return;
      out.push({
        id: String(c.id || 'c' + Math.random().toString(36).slice(2, 9)),
        label: label.slice(0, 16),
        template: tpl,
        color: /^#[0-9a-f]{3,8}$/i.test(String(c.color || '')) ? c.color : CUSTOM_COLORS[out.length % CUSTOM_COLORS.length]
      });
    });
    return out;
  }

  function customEngine(c) {
    return {
      id: c.id,
      label: c.label,
      short: c.label.slice(0, 1),
      color: c.color,
      builtin: false,
      customTemplate: c.template,
      match: function () {
        return false;
      },
      search: function (q) {
        return applyTemplate(c.template, q);
      },
      agg: function (q) {
        return applyTemplate(c.template, q);
      }
    };
  }

  function allEngines() {
    var list = BUILTINS.slice();
    (cfg.custom || []).forEach(function (c) {
      list.push(customEngine(c));
    });
    return list;
  }

  function allIds(customList) {
    var ids = BUILTINS.map(function (e) {
      return e.id;
    });
    (customList || []).forEach(function (c) {
      ids.push(c.id);
    });
    return ids;
  }

  // 自定义引擎：用模板的 {q} 前后缀反推当前搜索词
  function matchCustom(tpl, href) {
    var m = String(tpl || '').match(/\{q\}|%s/);
    if (!m) return null;
    var prefix = tpl.slice(0, m.index);
    var suffix = tpl.slice(m.index + m[0].length);
    if (!href || href.slice(0, prefix.length) !== prefix) return null;
    var rest = href.slice(prefix.length);
    if (suffix) {
      var at = rest.indexOf(suffix);
      if (at < 0) return null;
      rest = rest.slice(0, at);
    } else {
      var cut = rest.search(/[&#]/);
      if (cut >= 0) rest = rest.slice(0, cut);
    }
    var q = '';
    try {
      q = decodeURIComponent(rest.replace(/\+/g, ' '));
    } catch (e) {
      q = rest;
    }
    q = q.trim();
    return q || null;
  }

  // 从结果页 URL 反推引擎与关键词；非搜索页返回 null
  function detectSerp(href) {
    var u;
    try {
      u = new URL(href);
    } catch (e) {
      return null;
    }
    var host = u.hostname.toLowerCase();
    var i;
    for (i = 0; i < BUILTINS.length; i++) {
      var e = BUILTINS[i];
      if (!e.match(host)) continue;
      var keys = ['q', 'wd', 'word', 'query', 'keyword', 'p', 'text'];
      for (var j = 0; j < keys.length; j++) {
        var v = u.searchParams.get(keys[j]);
        if (v && v.trim()) return { id: e.id, engine: e, query: v.trim() };
      }
      return null;
    }
    for (i = 0; i < (cfg.custom || []).length; i++) {
      var ce = customEngine(cfg.custom[i]);
      var cq = matchCustom(ce.customTemplate, href);
      if (cq) return { id: ce.id, engine: ce, query: cq };
    }
    return null;
  }

  /* ------------------------------------------------------------------ *
   * 配置
   * ------------------------------------------------------------------ */

  function loadCfg() {
    var raw = null;
    try {
      raw = typeof GM_getValue === 'function' ? GM_getValue(CFG_KEY, null) : null;
    } catch (e) {
      raw = null;
    }
    if (typeof raw === 'string') {
      try {
        raw = JSON.parse(raw);
      } catch (e) {
        raw = null;
      }
    }
    var cfg = {};
    var k;
    for (k in DEFAULTS) {
      if (Object.prototype.hasOwnProperty.call(DEFAULTS, k)) cfg[k] = DEFAULTS[k];
    }
    if (raw && typeof raw === 'object') {
      for (k in DEFAULTS) {
        if (Object.prototype.hasOwnProperty.call(DEFAULTS, k) && raw[k] !== undefined && raw[k] !== null) {
          cfg[k] = raw[k];
        }
      }
    }
    if (!Array.isArray(cfg.active)) cfg.active = DEFAULTS.active.slice();
    cfg.custom = customSanitize(cfg.custom);
    var ids = allIds(cfg.custom);
    cfg.active = cfg.active.filter(function (id) {
      return ids.indexOf(id) >= 0;
    });
    if (['bg', 'front', 'current'].indexOf(cfg.openMode) < 0) cfg.openMode = 'bg';
    if (['all', 'serp', 'none'].indexOf(cfg.showFab) < 0) cfg.showFab = 'all';
    cfg.aggLimit = Math.min(30, Math.max(5, parseInt(cfg.aggLimit, 10) || 10));
    if (!/^[A-Za-z0-9+]+$/.test(String(cfg.hotkey))) cfg.hotkey = DEFAULTS.hotkey;
    return cfg;
  }

  function saveCfg() {
    try {
      if (typeof GM_setValue === 'function') GM_setValue(CFG_KEY, JSON.stringify(cfg));
    } catch (e) {
      /* 忽略存储失败 */
    }
  }

  var cfg = loadCfg();
  var serp = null;
  var busy = false;
  var ui = null;

  /* ------------------------------------------------------------------ *
   * 打开标签页 / 请求
   * ------------------------------------------------------------------ */

  function openTab(url, active) {
    try {
      if (typeof GM_openInTab === 'function') {
        GM_openInTab(url, { active: !!active, insert: true, setParent: true });
        return true;
      }
    } catch (e) {
      /* 回退 window.open */
    }
    var w = window.open(url, '_blank');
    if (w) {
      try {
        w.opener = null;
      } catch (e) {
        /* 忽略 */
      }
    }
    return !!w;
  }

  function fetchText(url, timeout) {
    return new Promise(function (resolve) {
      var done = false;
      function finish(ok, data, err) {
        if (done) return;
        done = true;
        resolve({ ok: ok, data: data || '', err: err || '' });
      }
      if (typeof GM_xmlhttpRequest !== 'function') {
        finish(false, '', '当前环境不支持跨域请求');
        return;
      }
      try {
        GM_xmlhttpRequest({
          method: 'GET',
          url: url,
          timeout: timeout || 12000,
          headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
          },
          onload: function (r) {
            if (r.status >= 200 && r.status < 400) finish(true, r.responseText, '');
            else finish(false, r.responseText, 'HTTP ' + r.status);
          },
          onerror: function () {
            finish(false, '', '网络错误');
          },
          ontimeout: function () {
            finish(false, '', '请求超时');
          }
        });
      } catch (e) {
        finish(false, '', '请求异常');
      }
    });
  }

  // 搜索引擎返回验证页时给出更准确的状态
  function looksBlocked(html) {
    return /百度安全验证|请输入验证码|访问异常|安全验证|unusual traffic|verify you are human|captcha/i.test(html || '');
  }

  /* ------------------------------------------------------------------ *
   * 界面
   * ------------------------------------------------------------------ */

  var CSS = [
    ':host{all:initial}',
    '.mes-fab{position:fixed;right:16px;bottom:16px;z-index:2147483646;display:flex;align-items:center;gap:7px;padding:9px 14px;border:1px solid rgba(255,255,255,.14);border-radius:999px;background:rgba(22,24,30,.92);color:#e8eaef;font:600 13px/1 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;cursor:pointer;box-shadow:0 6px 22px rgba(0,0,0,.38);backdrop-filter:blur(10px)}',
    '.mes-fab:hover{background:rgba(36,40,52,.96)}',
    '.mes-fab.on{background:rgba(48,62,96,.96);border-color:rgba(122,167,255,.55)}',
    '.mes-dot{width:8px;height:8px;border-radius:50%;background:linear-gradient(135deg,#4c8dff,#25d0c2);box-shadow:0 0 8px rgba(76,141,255,.85)}',
    '.mes-panel{position:fixed;right:16px;bottom:68px;z-index:2147483647;display:none;flex-direction:column;width:min(600px,calc(100vw - 32px));max-height:min(78vh,680px);border:1px solid rgba(255,255,255,.12);border-radius:14px;background:rgba(18,20,26,.97);color:#e6e9ef;font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.55);backdrop-filter:blur(14px);overflow:hidden}',
    '.mes-panel.open{display:flex}',
    '.mes-head{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.08);flex:0 0 auto}',
    '.mes-title{font-weight:700;font-size:13px;letter-spacing:.3px}',
    '.mes-sub{font-size:11px;color:#8b93a5;margin-right:auto}',
    '.mes-ibtn{width:26px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid transparent;border-radius:8px;background:transparent;color:#aab2c3;font:13px/1 sans-serif;cursor:pointer}',
    '.mes-ibtn:hover{background:rgba(255,255,255,.08);color:#fff}',
    '.mes-view{display:none;flex-direction:column;min-height:0;flex:1 1 auto}',
    '.mes-view.on{display:flex}',
    '.mes-qrow{display:flex;gap:8px;padding:10px 12px 6px;flex:0 0 auto}',
    '.mes-input{flex:1 1 auto;min-width:0;height:32px;padding:0 10px;border:1px solid rgba(255,255,255,.14);border-radius:9px;background:rgba(255,255,255,.06);color:#eef1f6;font:13px/1.2 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;outline:none}',
    '.mes-input:focus{border-color:rgba(122,167,255,.65);background:rgba(255,255,255,.09)}',
    '.mes-chips{display:flex;flex-wrap:wrap;gap:6px;padding:4px 12px 8px;flex:0 0 auto;max-height:104px;overflow:auto}',
    '.mes-chip{display:flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px;background:rgba(255,255,255,.04);color:#949cad;font:12px/1 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;cursor:pointer;transition:all .12s}',
    '.mes-chip:hover{color:#dfe4ee}',
    '.mes-chip.on{color:#f2f5fb;border-color:rgba(122,167,255,.5);background:rgba(76,141,255,.18)}',
    '.mes-chip i{width:7px;height:7px;border-radius:50%;display:block;opacity:.35}',
    '.mes-chip.on i{opacity:1}',
    '.mes-cur{font-size:10px;color:#8fd0ff;border:1px solid rgba(143,208,255,.45);border-radius:6px;padding:0 4px;margin-left:2px}',
    '.mes-actions{display:flex;gap:8px;padding:2px 12px 8px;flex:0 0 auto}',
    '.mes-btn{height:30px;padding:0 14px;border:1px solid rgba(255,255,255,.14);border-radius:9px;background:rgba(255,255,255,.06);color:#dde3ee;font:600 12px/1 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;cursor:pointer}',
    '.mes-btn:hover{background:rgba(255,255,255,.11)}',
    '.mes-btn.primary{background:linear-gradient(135deg,#3d7bf5,#2bb6a8);border-color:transparent;color:#fff}',
    '.mes-btn.primary:hover{filter:brightness(1.08)}',
    '.mes-btn[disabled]{opacity:.5;cursor:default}',
    '.mes-status{padding:0 12px 6px;font-size:11px;color:#8b93a5;flex:0 0 auto}',
    '.mes-status.err{color:#ff9a8a}',
    '.mes-list{flex:1 1 auto;min-height:0;overflow:auto;padding:0 6px 8px}',
    '.mes-item{display:block;padding:8px;border-radius:9px;text-decoration:none;color:inherit}',
    '.mes-item:hover{background:rgba(255,255,255,.06)}',
    '.mes-ititle{display:flex;align-items:center;gap:7px;font-size:13px;color:#dfe9ff;line-height:1.4}',
    '.mes-ititle b{flex:0 0 auto;font-weight:700;font-size:10px;line-height:16px;height:16px;min-width:16px;text-align:center;border-radius:5px}',
    '.mes-ititle span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.mes-url{font-size:11px;color:#7f8899;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.mes-snip{font-size:12px;color:#9aa3b4;margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.mes-settings{padding:6px 12px 12px;overflow:auto}',
    '.mes-sec{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;color:#7d8798;letter-spacing:.5px;padding:10px 0 2px}',
    '.mes-sec::after{content:"";flex:1 1 auto;height:1px;background:rgba(255,255,255,.08)}',
    '.mes-row{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06)}',
    '.mes-row:last-child{border-bottom:0}',
    '.mes-row-t{flex:1 1 auto;font-size:12px;color:#c8cfdc}',
    '.mes-row-t small{display:block;font-size:11px;color:#79818f;font-weight:400}',
    '.mes-sel,.mes-num{height:28px;border:1px solid rgba(255,255,255,.14);border-radius:8px;background:rgba(255,255,255,.06);color:#e6e9ef;font:12px/1 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;padding:0 8px;outline:none}',
    '.mes-num{width:64px}',
    '.mes-key{height:28px;min-width:104px;border:1px solid rgba(255,255,255,.14);border-radius:8px;background:rgba(255,255,255,.06);color:#e6e9ef;font:12px/1 ui-monospace,Consolas,monospace;padding:0 8px;text-align:center;outline:none;cursor:pointer}',
    '.mes-key.cap{border-color:rgba(122,167,255,.7);color:#9db9ff}',
    '.mes-form{display:flex;flex-wrap:wrap;gap:6px;padding:6px 0 8px}',
    '.mes-form .mes-input{height:28px;font-size:12px}',
    '.mes-form .mes-name{flex:0 0 96px}',
    '.mes-form .mes-url-in{flex:1 1 180px}',
    '.mes-clist{display:flex;flex-direction:column;gap:2px;padding-bottom:4px}',
    '.mes-crow{display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px dashed rgba(255,255,255,.07)}',
    '.mes-crow i{width:7px;height:7px;border-radius:50%;flex:0 0 auto}',
    '.mes-crow b{font-weight:600;font-size:12px;color:#dde3ee;flex:0 0 auto;max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.mes-crow small{flex:1 1 auto;min-width:0;font-size:11px;color:#727b8b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.mes-del{border:0;background:transparent;color:#8892a3;font-size:11px;cursor:pointer;padding:2px 6px;border-radius:6px}',
    '.mes-del:hover{background:rgba(255,120,120,.15);color:#ff9a8a}',
    '.mes-note{font-size:11px;color:#6f7787;padding:8px 2px 0;line-height:1.6}',
    '@media (max-width:520px){.mes-panel{right:8px;left:8px;bottom:62px;width:auto;max-height:80vh}.mes-fab{right:10px;bottom:10px;padding:8px 12px}.mes-form .mes-name{flex:0 0 80px}}'
  ].join('');

  function el(tag, props, kids) {
    var n = document.createElement(tag);
    if (props) {
      for (var k in props) {
        if (!Object.prototype.hasOwnProperty.call(props, k)) continue;
        var v = props[k];
        if (v === undefined || v === null) continue;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = String(v);
        else if (k === 'style') n.style.cssText = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v);
      }
    }
    if (kids) {
      if (!Array.isArray(kids)) kids = [kids];
      for (var i = 0; i < kids.length; i++) {
        if (kids[i]) n.appendChild(kids[i]);
      }
    }
    return n;
  }

  function selectedEngines() {
    return allEngines().filter(function (e) {
      return cfg.active.indexOf(e.id) >= 0;
    });
  }

  function setStatus(msg, isErr) {
    if (!ui) return;
    ui.status.textContent = msg || '';
    ui.status.className = 'mes-status' + (isErr ? ' err' : '');
  }

  function buildChips() {
    if (!ui) return;
    ui.chips.textContent = '';
    ui.chipMap = {};
    allEngines().forEach(function (e) {
      var chip = el('button', { class: 'mes-chip', type: 'button', title: e.label }, [
        el('i', { style: 'background:' + e.color }),
        el('span', { text: e.label })
      ]);
      chip.addEventListener('click', function () {
        var idx = cfg.active.indexOf(e.id);
        if (idx >= 0) cfg.active.splice(idx, 1);
        else cfg.active.push(e.id);
        saveCfg();
        syncChips();
        setStatus(statusLine());
      });
      ui.chipMap[e.id] = chip;
      ui.chips.appendChild(chip);
    });
    syncChips();
  }

  function syncChips() {
    if (!ui) return;
    allEngines().forEach(function (e) {
      var chip = ui.chipMap[e.id];
      if (!chip) return;
      chip.classList.toggle('on', cfg.active.indexOf(e.id) >= 0);
      var cur = chip.querySelector('.mes-cur');
      if (serp && serp.id === e.id) {
        if (!cur) chip.appendChild(el('span', { class: 'mes-cur', text: '当前' }));
      } else if (cur) {
        cur.parentNode.removeChild(cur);
      }
    });
  }

  function syncHotkeyUi() {
    if (!ui) return;
    ui.fab.title = '多引擎搜索（' + cfg.hotkey + '）';
    ui.input.placeholder = '输入关键词，或先在页面选中文字后按 ' + cfg.hotkey;
    ui.keyInput.value = cfg.hotkey;
    ui.hotkeyOn.value = cfg.hotkeyOn ? '1' : '0';
  }

  function applyFab() {
    if (!ui) return;
    var show = cfg.showFab === 'all' || (cfg.showFab === 'serp' && !!serp);
    ui.fab.style.display = show ? 'flex' : 'none';
  }

  function statusLine() {
    var n = selectedEngines().length;
    var mode = { bg: '后台标签', front: '前台标签', current: '当前页' }[cfg.openMode] || '后台标签';
    return '已选 ' + n + ' 个引擎 · 打开方式：' + mode + ' · 聚合上限 ' + cfg.aggLimit + ' 条/引擎';
  }

  function renderCustomList() {
    if (!ui) return;
    var box = ui.customList;
    box.textContent = '';
    if (!cfg.custom.length) {
      box.appendChild(el('div', { class: 'mes-note', text: '还没有自定义引擎，按上面的格式添加一个试试。' }));
      return;
    }
    cfg.custom.forEach(function (c) {
      var row = el('div', { class: 'mes-crow' }, [
        el('i', { style: 'background:' + c.color }),
        el('b', { text: c.label }),
        el('small', { text: c.template })
      ]);
      var del = el('button', { class: 'mes-del', type: 'button', text: '删除' });
      del.addEventListener('click', function () {
        cfg.custom = cfg.custom.filter(function (x) {
          return x.id !== c.id;
        });
        cfg.active = cfg.active.filter(function (id) {
          return id !== c.id;
        });
        saveCfg();
        renderCustomList();
        buildChips();
        setStatus(statusLine());
      });
      row.appendChild(del);
      box.appendChild(row);
    });
  }

  function buildUI() {
    if (document.getElementById('mes-host') || !document.documentElement) return false;

    var host = document.createElement('div');
    host.id = 'mes-host';
    var root = host.attachShadow({ mode: 'open' });

    var style = document.createElement('style');
    style.textContent = CSS;
    root.appendChild(style);

    var fab = el('button', { class: 'mes-fab', type: 'button' }, [
      el('span', { class: 'mes-dot' }),
      el('span', { text: '多引擎' })
    ]);

    var title = el('span', { class: 'mes-title', text: '多引擎搜索' });
    var sub = el('span', { class: 'mes-sub', text: 'v' + VERSION });
    var gear = el('button', { class: 'mes-ibtn', type: 'button', title: '设置', text: '⚙' });
    var close = el('button', { class: 'mes-ibtn', type: 'button', title: '关闭', text: '✕' });
    var head = el('div', { class: 'mes-head' }, [title, sub, gear, close]);

    var input = el('input', {
      class: 'mes-input',
      type: 'text',
      placeholder: '输入关键词…',
      spellcheck: 'false'
    });
    var qrow = el('div', { class: 'mes-qrow' }, [input]);

    var chips = el('div', { class: 'mes-chips' });

    var go = el('button', { class: 'mes-btn primary', type: 'button', text: '并行搜索' });
    var agg = el('button', { class: 'mes-btn', type: 'button', text: '聚合查询' });
    var actions = el('div', { class: 'mes-actions' }, [go, agg]);

    var status = el('div', { class: 'mes-status' });
    var list = el('div', { class: 'mes-list' });
    var searchView = el('div', { class: 'mes-view on' }, [qrow, chips, actions, status, list]);

    // --- 设置视图 ---
    var openMode = el('select', { class: 'mes-sel' }, [
      el('option', { value: 'bg', text: '后台标签' }),
      el('option', { value: 'front', text: '前台标签' }),
      el('option', { value: 'current', text: '当前页打开' })
    ]);
    openMode.value = cfg.openMode;
    openMode.addEventListener('change', function () {
      cfg.openMode = openMode.value;
      saveCfg();
    });

    var showFab = el('select', { class: 'mes-sel' }, [
      el('option', { value: 'all', text: '所有页面' }),
      el('option', { value: 'serp', text: '仅搜索页' }),
      el('option', { value: 'none', text: '隐藏（只用快捷键）' })
    ]);
    showFab.value = cfg.showFab;
    showFab.addEventListener('change', function () {
      cfg.showFab = showFab.value;
      saveCfg();
      applyFab();
    });

    var keyInput = el('input', { class: 'mes-key', id: 'mes-hotkey-input', type: 'text' });
    keyInput.value = cfg.hotkey;
    keyInput.addEventListener('focus', function () {
      keyInput.classList.add('cap');
      keyInput.value = '请按组合键…';
    });
    keyInput.addEventListener('blur', function () {
      keyInput.classList.remove('cap');
      keyInput.value = cfg.hotkey;
    });
    keyInput.addEventListener('keydown', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.key === 'Escape') {
        keyInput.blur();
        return;
      }
      var combo = comboFromEvent(ev);
      if (!combo) return;
      cfg.hotkey = combo;
      cfg.hotkeyOn = true;
      saveCfg();
      keyInput.value = combo;
      keyInput.blur();
      syncHotkeyUi();
    });

    var hotkeyOn = el('select', { class: 'mes-sel' }, [
      el('option', { value: '1', text: '启用' }),
      el('option', { value: '0', text: '禁用' })
    ]);
    hotkeyOn.value = cfg.hotkeyOn ? '1' : '0';
    hotkeyOn.addEventListener('change', function () {
      cfg.hotkeyOn = hotkeyOn.value === '1';
      saveCfg();
    });

    var limit = el('input', { class: 'mes-num', type: 'number', min: '5', max: '30', step: '1' });
    limit.value = String(cfg.aggLimit);
    limit.addEventListener('change', function () {
      cfg.aggLimit = Math.min(30, Math.max(5, parseInt(limit.value, 10) || 10));
      limit.value = String(cfg.aggLimit);
      saveCfg();
      setStatus(statusLine());
    });

    function row(labelText, hint, ctrl) {
      var t = el('div', { class: 'mes-row-t', text: labelText }, hint ? el('small', { text: hint }) : null);
      return el('div', { class: 'mes-row' }, [t, ctrl]);
    }

    var reset = el('button', { class: 'mes-btn', type: 'button', text: '恢复默认' });
    reset.addEventListener('click', function () {
      cfg.active = DEFAULTS.active.slice();
      cfg.openMode = DEFAULTS.openMode;
      cfg.showFab = DEFAULTS.showFab;
      cfg.hotkeyOn = DEFAULTS.hotkeyOn;
      cfg.hotkey = DEFAULTS.hotkey;
      cfg.aggLimit = DEFAULTS.aggLimit;
      saveCfg();
      openMode.value = cfg.openMode;
      showFab.value = cfg.showFab;
      hotkeyOn.value = cfg.hotkeyOn ? '1' : '0';
      keyInput.value = cfg.hotkey;
      limit.value = String(cfg.aggLimit);
      buildChips();
      syncHotkeyUi();
      applyFab();
      setStatus(statusLine());
    });

    // 自定义引擎
    var cName = el('input', { class: 'mes-input mes-name', type: 'text', placeholder: '名称', spellcheck: 'false' });
    var cUrl = el('input', { class: 'mes-input mes-url-in', type: 'text', placeholder: 'https://example.com/search?q={q}', spellcheck: 'false' });
    var cAdd = el('button', { class: 'mes-btn', type: 'button', text: '添加' });
    var formHint = el('div', { class: 'mes-note' });
    var customList = el('div', { class: 'mes-clist' });

    cAdd.addEventListener('click', function () {
      var label = cName.value.trim();
      var tpl = cUrl.value.trim();
      if (!label) {
        formHint.textContent = '请填写引擎名称';
        formHint.className = 'mes-note err';
        return;
      }
      if (!/^https?:\/\//i.test(tpl) || !/\{q\}|%s/.test(tpl)) {
        formHint.textContent = '地址需以 http(s):// 开头，并用 {q} 或 %s 作关键词占位';
        formHint.className = 'mes-note err';
        return;
      }
      try {
        new URL(applyTemplate(tpl, 'test'));
      } catch (e) {
        formHint.textContent = '地址格式不正确';
        formHint.className = 'mes-note err';
        return;
      }
      var id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
      cfg.custom.push({
        id: id,
        label: label.slice(0, 16),
        template: tpl,
        color: CUSTOM_COLORS[cfg.custom.length % CUSTOM_COLORS.length]
      });
      cfg.active.push(id);
      saveCfg();
      cName.value = '';
      cUrl.value = '';
      formHint.textContent = '已添加「' + label.slice(0, 16) + '」';
      formHint.className = 'mes-note';
      renderCustomList();
      buildChips();
      setStatus(statusLine());
    });

    var settingsView = el('div', { class: 'mes-view mes-settings' }, [
      el('div', { class: 'mes-sec', text: '通用' }),
      row('打开方式', '并行搜索时各引擎打开的位置', openMode),
      row('悬浮按钮', '页面右下角的“多引擎”按钮', showFab),
      row('快捷键开关', '关闭后只用悬浮按钮', hotkeyOn),
      row('快捷键组合', '点一下后按组合键即可改写', keyInput),
      row('聚合条数', '每个引擎最多取多少条', limit),
      row('恢复默认', '重置设置（保留自定义引擎）', reset),
      el('div', { class: 'mes-sec', text: '自定义引擎' }),
      el('div', { class: 'mes-form' }, [cName, cUrl, cAdd]),
      formHint,
      customList,
      el('div', {
        class: 'mes-note',
        text: '地址模板用 {q} 占位，例如 https://www.qwant.com/?q={q}；已内置的引擎不必重复添加。自定义引擎的聚合结果按通用规则抓取，版面复杂时可能只取到部分结果。'
      })
    ]);

    var panel = el('div', { class: 'mes-panel' }, [head, searchView, settingsView]);

    root.appendChild(fab);
    root.appendChild(panel);
    document.documentElement.appendChild(host);

    ui = {
      host: host,
      root: root,
      fab: fab,
      panel: panel,
      input: input,
      chips: chips,
      chipMap: {},
      searchView: searchView,
      settingsView: settingsView,
      status: status,
      list: list,
      go: go,
      agg: agg,
      gear: gear,
      close: close,
      hotkeyOn: hotkeyOn,
      keyInput: keyInput,
      customList: customList
    };

    fab.addEventListener('click', togglePanel);
    close.addEventListener('click', closePanel);
    gear.addEventListener('click', function () {
      var showSettings = !settingsView.classList.contains('on');
      settingsView.classList.toggle('on', showSettings);
      searchView.classList.toggle('on', !showSettings);
      gear.title = showSettings ? '返回搜索' : '设置';
      gear.textContent = showSettings ? '←' : '⚙';
    });

    go.addEventListener('click', function () {
      runSearch(selectedEngines(), input.value, cfg.openMode);
    });
    agg.addEventListener('click', function () {
      runAggregate(selectedEngines(), input.value);
    });

    input.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter') return;
      ev.preventDefault();
      if (ev.ctrlKey || ev.metaKey) runAggregate(selectedEngines(), input.value);
      else runSearch(selectedEngines(), input.value, cfg.openMode);
    });

    buildChips();
    renderCustomList();
    syncHotkeyUi();
    applyFab();
    setStatus(statusLine());
    return true;
  }

  /* ------------------------------------------------------------------ *
   * 面板开关
   * ------------------------------------------------------------------ */

  function openPanel(prefill) {
    if (!ui) return;
    ui.panel.classList.add('open');
    ui.fab.classList.add('on');
    if (prefill) ui.input.value = prefill;
    if (!ui.input.value && serp && serp.query) ui.input.value = serp.query;
    try {
      ui.input.focus();
      ui.input.select();
    } catch (e) {
      /* 忽略 */
    }
  }

  function closePanel() {
    if (!ui) return;
    ui.panel.classList.remove('open');
    ui.fab.classList.remove('on');
  }

  function togglePanel() {
    if (!ui) return;
    if (ui.panel.classList.contains('open')) closePanel();
    else openPanel(pickQuery());
  }

  function pickQuery() {
    var sel = '';
    try {
      sel = String(window.getSelection ? window.getSelection() : '').replace(/\s+/g, ' ').trim();
    } catch (e) {
      sel = '';
    }
    if (sel) return sel.slice(0, 200);
    if (serp && serp.query) return serp.query;
    if (cfg.lastQuery) return cfg.lastQuery;
    return '';
  }

  /* ------------------------------------------------------------------ *
   * 并行搜索
   * ------------------------------------------------------------------ */

  function runSearch(engines, q, mode) {
    q = String(q || '').replace(/\s+/g, ' ').trim();
    if (!q) {
      setStatus('请输入关键词', true);
      if (ui) ui.input.focus();
      return;
    }
    if (!engines.length) {
      setStatus('请先选择至少一个引擎', true);
      return;
    }
    cfg.lastQuery = q;
    saveCfg();

    var urls = engines.map(function (e) {
      return { engine: e, url: e.search(q) };
    });

    if (mode === 'current') {
      openTab(urls[0].url, true);
      for (var i = 1; i < urls.length; i++) openTab(urls[i].url, false);
    } else {
      var front = mode === 'front';
      for (var j = 0; j < urls.length; j++) openTab(urls[j].url, front && j === 0);
    }
    setStatus('已向 ' + engines.length + ' 个引擎分发「' + trimText(q, 24) + '」');
  }

  /* ------------------------------------------------------------------ *
   * 聚合查询
   * ------------------------------------------------------------------ */

  function runAggregate(engines, q) {
    q = String(q || '').replace(/\s+/g, ' ').trim();
    if (!q) {
      setStatus('请输入关键词', true);
      if (ui) ui.input.focus();
      return;
    }
    if (!engines.length) {
      setStatus('请先选择至少一个引擎', true);
      return;
    }
    if (busy) return;
    busy = true;
    ui.go.disabled = true;
    ui.agg.disabled = true;
    ui.list.textContent = '';
    setStatus('正在向 ' + engines.length + ' 个引擎取结果…');

    var limit = cfg.aggLimit;
    var jobs = engines.map(function (e) {
      return fetchText(e.agg(q, limit), 14000).then(function (r) {
        if (!r.ok) return { engine: e, items: [], note: r.err || '请求失败' };
        var items = [];
        try {
          var doc = new DOMParser().parseFromString(r.data, 'text/html');
          var parse = e.parse || genericParse;
          items = parse(doc, originOf(e.agg(q, limit))) || [];
        } catch (err) {
          return { engine: e, items: [], note: '解析失败' };
        }
        var seen = Object.create(null);
        items = items.filter(function (it) {
          if (!it.url || !it.title) return false;
          var k = normUrl(it.url);
          if (seen[k]) return false;
          seen[k] = true;
          return true;
        }).slice(0, limit);
        if (!items.length) {
          return { engine: e, items: [], note: looksBlocked(r.data) ? '被验证拦截' : '无结果' };
        }
        return { engine: e, items: items, note: '' };
      });
    });

    Promise.all(jobs).then(function (groups) {
      busy = false;
      ui.go.disabled = false;
      ui.agg.disabled = false;

      var okGroups = [];
      var parts = [];
      groups.forEach(function (g) {
        if (g.items.length) {
          okGroups.push(g.items);
          parts.push(g.engine.label + ' ' + g.items.length);
        } else {
          parts.push(g.engine.label + ' ' + (g.note || '失败'));
        }
      });

      var merged = mergeResults(okGroups, Math.min(80, limit * Math.max(1, okGroups.length)));
      renderResults(merged);
      setStatus((merged.length ? '共 ' + merged.length + ' 条（去重后）' : '没有取到结果') + ' · ' + parts.join(' / '),
        !merged.length);
    });
  }

  function renderResults(items) {
    if (!ui) return;
    var list = ui.list;
    list.textContent = '';
    if (!items.length) return;
    items.forEach(function (it) {
      var eng = it.engine || null;
      var titleRow = el('div', { class: 'mes-ititle' }, [
        el('b', {
          style: 'background:' + (eng ? eng.color : '#8b93a5') + ';color:#111418',
          text: eng ? eng.short : '?',
          title: eng ? eng.label : '结果'
        }),
        el('span', { text: it.title })
      ]);
      var row = el('a', { class: 'mes-item', href: it.url, target: '_blank', rel: 'noopener noreferrer' }, [
        titleRow,
        el('div', { class: 'mes-url', text: it.url })
      ]);
      if (it.snippet) row.appendChild(el('div', { class: 'mes-snip', text: trimText(it.snippet, 180) }));
      row.addEventListener('click', function (ev) {
        ev.preventDefault();
        openTab(it.url, true);
      });
      list.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------ *
   * 快捷键
   * ------------------------------------------------------------------ */

  function comboFromEvent(ev) {
    var key = ev.key;
    if (!key || /^(Control|Alt|Shift|Meta|OS|AltGraph)$/i.test(key)) return '';
    var parts = [];
    if (ev.ctrlKey) parts.push('Ctrl');
    if (ev.altKey) parts.push('Alt');
    if (ev.shiftKey) parts.push('Shift');
    if (ev.metaKey) parts.push('Meta');

    if (key.length === 1) {
      if (/[a-zA-Z]/.test(key)) key = key.toUpperCase();
      else if (!/[0-9]/.test(key)) {
        key = key === ' ' ? 'Space' : '';
      }
    } else if (key === ' ') {
      key = 'Space';
    }
    if (!key) return '';
    if (!parts.length) return '';   // 单键不设快捷键，避免影响正常输入
    parts.push(key);
    return parts.join('+');
  }

  function matchesCombo(ev, combo) {
    if (!combo) return false;
    var parts = combo.split('+');
    var key = String(parts.pop() || '').toLowerCase();
    var needCtrl = parts.indexOf('Ctrl') >= 0;
    var needAlt = parts.indexOf('Alt') >= 0;
    var needShift = parts.indexOf('Shift') >= 0;
    var needMeta = parts.indexOf('Meta') >= 0;
    if (!!ev.ctrlKey !== needCtrl) return false;
    if (!!ev.altKey !== needAlt) return false;
    if (!!ev.shiftKey !== needShift) return false;
    if (!!ev.metaKey !== needMeta) return false;

    if (/^[a-z]$/.test(key)) return ev.code === 'Key' + key.toUpperCase();
    if (/^[0-9]$/.test(key)) return ev.code === 'Digit' + key;
    return String(ev.key || '').toLowerCase() === key;
  }

  function onKeydown(ev) {
    if (!ui) return;
    var path = ev.composedPath ? ev.composedPath() : [];
    var top = path[0];
    if (top && top.id === 'mes-hotkey-input') return;   // 正在录制快捷键

    if (ev.key === 'Escape' && ui.panel.classList.contains('open')) {
      closePanel();
      return;
    }
    if (!cfg.hotkeyOn) return;
    if (matchesCombo(ev, cfg.hotkey)) {
      ev.preventDefault();
      ev.stopPropagation();
      if (ui.panel.classList.contains('open')) closePanel();
      else openPanel(pickQuery());
    }
  }

  /* ------------------------------------------------------------------ *
   * 初始化
   * ------------------------------------------------------------------ */

  function refreshSerp() {
    serp = detectSerp(location.href);
    syncChips();
    applyFab();
    if (serp && ui && !ui.input.value) ui.input.value = serp.query;
  }

  function init() {
    if (!document.documentElement) return;
    if (!buildUI()) return;
    refreshSerp();
    document.addEventListener('keydown', onKeydown, true);
    window.addEventListener('popstate', refreshSerp);
    window.addEventListener('hashchange', refreshSerp);
  }

  /* 供离线逻辑测试使用：不触碰 DOM，直接返回纯函数 */
  if (typeof globalThis === 'object' && globalThis && globalThis.__MES_TEST__) {
    globalThis.__MES_TEST__.api = {
      DEFAULTS: DEFAULTS,
      BUILTINS: BUILTINS,
      detectSerp: detectSerp,
      matchCustom: matchCustom,
      applyTemplate: applyTemplate,
      normUrl: normUrl,
      mergeResults: mergeResults,
      genericParse: genericParse,
      comboFromEvent: comboFromEvent,
      matchesCombo: matchesCombo,
      trimText: trimText
    };
    return;
  }

  try {
    init();
  } catch (e) {
    /* 静默失败，不影响宿主页面 */
  }
})();