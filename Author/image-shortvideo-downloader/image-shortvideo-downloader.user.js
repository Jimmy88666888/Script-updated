// ==UserScript==
// @name         通用图片/短视频下载助手
// @namespace    https://greasyfork.org/
// @version      1.4.0
// @updateURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/image-shortvideo-downloader/image-shortvideo-downloader.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/image-shortvideo-downloader/image-shortvideo-downloader.user.js
// @description  图片/短视频始终显示下载图标，使用标题作为文件名，支持浏览器或1DM+，短视频保留原始比例
// @author       You
// @match        *://*/*
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTIxIDE1djRhMiAyIDAgMCAxLTIgMkg1YTIgMiAwIDAgMS0yLTJ2LTQiLz48cG9seWxpbmUgcG9pbnRzPSI3IDEwIDEyIDE1IDE3IDEwIi8+PGxpbmUgeDE9IjEyIiB5MT0iMTUiIHgyPSIxMiIgeTI9IjMiLz48L3N2Zz4=
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  /******************** 配置 ********************/
  const CONFIG = {
    minWidth: 80,
    minHeight: 80,
    iconSize: 28,
    alwaysOpacity: 0.82,   // 始终显示时的透明度
    hoverOpacity: 1,       // 鼠标悬停时的透明度
    prefer1DM: false,      // true = 默认用1DM+
  };

  /******************** 工具函数 ********************/
  function sanitizeFilename(name) {
    return (name || 'file')
      .replace(/[\\/:*?"<>|]/g, '_')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120) || 'file';
  }

  function getExtension(url, fallback = 'jpg') {
    try {
      const path = new URL(url).pathname.toLowerCase();
      const m = path.match(/\.(jpe?g|png|gif|webp|bmp|svg|avif|heic|mp4|webm|mov|m4v|mkv)(?:\?|$)/i);
      if (m) {
        let ext = m[1].toLowerCase();
        if (ext === 'jpeg') ext = 'jpg';
        return ext;
      }
    } catch {}
    return fallback;
  }

  function getBestFromSrcset(srcset) {
    if (!srcset) return null;
    let best = null;
    let maxW = 0;
    srcset.split(',').forEach(part => {
      const [url, desc] = part.trim().split(/\s+/);
      if (!url) return;
      const w = desc && desc.endsWith('w') ? parseInt(desc) : 0;
      if (w > maxW) {
        maxW = w;
        best = url;
      } else if (!best) {
        best = url;
      }
    });
    return best;
  }

  function getBestImageUrl(img) {
    const fromSrcset = getBestFromSrcset(img.srcset || img.getAttribute('data-srcset'));
    if (fromSrcset) return fromSrcset;

    const candidates = [
      img.currentSrc,
      img.src,
      img.getAttribute('data-src'),
      img.getAttribute('data-original'),
      img.getAttribute('data-lazy-src'),
      img.getAttribute('data-url'),
      img.getAttribute('data-large'),
      img.getAttribute('data-origin'),
      img.getAttribute('data-src-large'),
    ];

    for (const c of candidates) {
      if (c && !c.startsWith('data:') && c.length > 10) return c;
    }
    return img.src || null;
  }

  function getBestVideoUrl(video) {
    const sources = video.querySelectorAll('source');
    for (const s of sources) {
      const src = s.src || s.getAttribute('data-src');
      if (src && !src.startsWith('blob:')) return src;
    }

    const candidates = [
      video.currentSrc,
      video.src,
      video.getAttribute('data-src'),
      video.getAttribute('data-video'),
      video.getAttribute('data-url'),
      video.getAttribute('data-original'),
    ];

    for (const c of candidates) {
      if (c && !c.startsWith('blob:') && !c.startsWith('data:')) return c;
    }
    return null;
  }

  function getMediaTitle(el) {
    const candidates = [
      el.getAttribute('title'),
      el.getAttribute('alt'),
      el.getAttribute('aria-label'),
      el.closest('[title]')?.getAttribute('title'),
      el.closest('figure')?.querySelector('figcaption')?.textContent?.trim(),
      el.closest('[data-title]')?.getAttribute('data-title'),
      document.title
    ];
    for (const c of candidates) {
      if (c && c.trim().length > 1) return sanitizeFilename(c.trim());
    }
    return 'media_' + Date.now();
  }

  /******************** 下载 ********************/
  function downloadByBrowser(url, filename) {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 1200);
  }

  function downloadBy1DM(url, filename) {
    const cleanUrl = url.replace(/^https?:\/\//, '');
    const intent = `intent://\( {cleanUrl}#Intent;scheme=https;package=idm.internet.download.manager.plus;S.title= \){encodeURIComponent(filename)};end`;
    const a = document.createElement('a');
    a.href = intent;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 600);

    setTimeout(() => {
      location.href = `1dm://download?url=\( {encodeURIComponent(url)}&name= \){encodeURIComponent(filename)}`;
    }, 400);
  }

  function doDownload(url, filename, use1DM = CONFIG.prefer1DM) {
    if (!url) {
      alert('未找到可下载地址');
      return;
    }
    if (use1DM) downloadBy1DM(url, filename);
    else downloadByBrowser(url, filename);
  }

  /******************** 创建下载按钮（始终显示） ********************/
  function createBtn(target, isVideo = false) {
    if (target.dataset.hasDlBtn) return;
    target.dataset.hasDlBtn = '1';

    const parent = target.parentElement;
    if (parent && getComputedStyle(parent).position === 'static') {
      parent.style.position = 'relative';
    }

    const btn = document.createElement('div');
    btn.className = 'media-dl-btn';
    btn.title = isVideo ? '下载视频 / 右键更多选项' : '下载图片 / 右键选择方式';
    btn.innerHTML = isVideo
      ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`
      : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;

    Object.assign(btn.style, {
      position: 'absolute',
      top: '6px',
      right: '6px',
      width: CONFIG.iconSize + 'px',
      height: CONFIG.iconSize + 'px',
      background: isVideo ? 'rgba(220, 38, 38, 0.78)' : 'rgba(0,0,0,0.58)',
      color: '#fff',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      zIndex: 2147483646,
      opacity: CONFIG.alwaysOpacity,        // 始终显示
      transition: 'opacity 0.15s, transform 0.15s, background 0.15s',
      boxShadow: '0 2px 8px rgba(0,0,0,0.35)',
      userSelect: 'none',
      pointerEvents: 'auto'
    });

    // 左键默认下载
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();

      if (isVideo) {
        const vUrl = getBestVideoUrl(target);
        const title = getMediaTitle(target);
        const ext = getExtension(vUrl, 'mp4');
        doDownload(vUrl, `\( {title}. \){ext}`, CONFIG.prefer1DM);
      } else {
        const iUrl = getBestImageUrl(target);
        const title = getMediaTitle(target);
        const ext = getExtension(iUrl, 'jpg');
        doDownload(iUrl, `\( {title}. \){ext}`, CONFIG.prefer1DM);
      }
    });

    // 右键菜单
    btn.addEventListener('contextmenu', e => {
      e.preventDefault();
      e.stopPropagation();

      const menu = document.createElement('div');
      Object.assign(menu.style, {
        position: 'fixed',
        left: e.clientX + 'px',
        top: e.clientY + 'px',
        background: '#1a1a1a',
        color: '#eee',
        borderRadius: '8px',
        padding: '4px 0',
        zIndex: 2147483647,
        boxShadow: '0 6px 24px rgba(0,0,0,0.45)',
        fontSize: '13px',
        minWidth: '150px',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      });

      const items = [];

      if (isVideo) {
        items.push(
          { text: '下载视频（原片）', action: () => {
            const url = getBestVideoUrl(target);
            const title = getMediaTitle(target);
            doDownload(url, `\( {title}. \){getExtension(url, 'mp4')}`, false);
          }},
          { text: '1DM+ 下载视频', action: () => {
            const url = getBestVideoUrl(target);
            const title = getMediaTitle(target);
            doDownload(url, `\( {title}. \){getExtension(url, 'mp4')}`, true);
          }},
          { text: '下载封面图', action: () => {
            const poster = target.poster || target.getAttribute('data-poster');
            if (poster) {
              const title = getMediaTitle(target) + '_封面';
              doDownload(poster, `\( {title}. \){getExtension(poster, 'jpg')}`, false);
            } else {
              alert('未找到封面地址');
            }
          }}
        );
      } else {
        items.push(
          { text: '浏览器下载图片', action: () => {
            const url = getBestImageUrl(target);
            const title = getMediaTitle(target);
            doDownload(url, `\( {title}. \){getExtension(url)}`, false);
          }},
          { text: '1DM+ 下载图片', action: () => {
            const url = getBestImageUrl(target);
            const title = getMediaTitle(target);
            doDownload(url, `\( {title}. \){getExtension(url)}`, true);
          }}
        );
      }

      items.forEach(item => {
        const el = document.createElement('div');
        el.textContent = item.text;
        Object.assign(el.style, {
          padding: '9px 16px',
          cursor: 'pointer',
          whiteSpace: 'nowrap'
        });
        el.onmouseenter = () => el.style.background = '#333';
        el.onmouseleave = () => el.style.background = 'transparent';
        el.onclick = () => {
          item.action();
          menu.remove();
        };
        menu.appendChild(el);
      });

      document.body.appendChild(menu);
      const close = ev => {
        if (!menu.contains(ev.target)) {
          menu.remove();
          document.removeEventListener('click', close);
        }
      };
      setTimeout(() => document.addEventListener('click', close), 10);
    });

    // 悬停效果（仅放大和变亮，不隐藏）
    btn.addEventListener('mouseenter', () => {
      btn.style.opacity = CONFIG.hoverOpacity;
      btn.style.transform = 'scale(1.12)';
      btn.style.background = isVideo ? 'rgba(220, 38, 38, 0.95)' : 'rgba(0, 120, 255, 0.9)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.opacity = CONFIG.alwaysOpacity;
      btn.style.transform = 'scale(1)';
      btn.style.background = isVideo ? 'rgba(220, 38, 38, 0.78)' : 'rgba(0,0,0,0.58)';
    });

    (parent || target).appendChild(btn);

    // 尺寸过滤
    const check = () => {
      const w = target.naturalWidth || target.videoWidth || target.clientWidth;
      const h = target.naturalHeight || target.videoHeight || target.clientHeight;
      if (w < CONFIG.minWidth || h < CONFIG.minHeight) {
        btn.remove();
        target.dataset.hasDlBtn = '';
      }
    };
    if (isVideo) {
      if (target.readyState >= 1) check();
      else target.addEventListener('loadedmetadata', check, { once: true });
    } else {
      if (target.complete) check();
      else target.addEventListener('load', check, { once: true });
    }
  }

  /******************** 扫描 ********************/
  function process(root = document) {
    root.querySelectorAll('img:not([data-has-dl-btn])').forEach(img => {
      if (!img.src && !img.currentSrc && !img.srcset) return;
      createBtn(img, false);
    });

    root.querySelectorAll('video:not([data-has-dl-btn])').forEach(video => {
      createBtn(video, true);
    });
  }

  process();

  new MutationObserver(mutations => {
    for (const m of mutations) {
      if (m.type === 'childList') {
        m.addedNodes.forEach(node => {
          if (node.nodeType !== 1) return;
          if (node.tagName === 'IMG') createBtn(node, false);
          else if (node.tagName === 'VIDEO') createBtn(node, true);
          else process(node);
        });
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });

  console.log('%c[图片/短视频下载助手] v1.4 始终显示模式已启动', 'color:#4caf50;font-weight:bold');
})();