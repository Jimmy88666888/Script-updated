// ==UserScript==
// @name         Android Edge 触屏 PiP 增强版
// @namespace    https://example.com/
// @version      4.0.0
// @updateURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/android-edge-touch-pip/android-edge-touch-pip.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/android-edge-touch-pip/android-edge-touch-pip.user.js
// @description  YouTube / Bilibili / X 触屏 PiP：双击、长按、可拖动按钮；拖动位置可记忆，长按移动自动取消
// @match        *://www.youtube.com/*
// @match        *://youtube.com/*
// @match        *://www.bilibili.com/*
// @match        *://bilibili.com/*
// @match        *://x.com/*
// @match        *://twitter.com/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(() => {
  'use strict';

  const ID = 'android-edge-touch-pip';
  if (document.getElementById(ID)) return;

  const POS_KEY = 'android-edge-touch-pip-pos';
  const MIN_DRAG = 5;              // 拖动判定阈值（px）
  const MOVE_CANCEL = 10;          // 长按时手指移动多少 px 取消
  const LONG_PRESS_MS = 650;       // 长按时长（ms）
  const UPDATE_INTERVAL_MS = 3000; // 兜底轮询间隔（ms），rAF 节流为主

  let pipButton;
  let messageBox = null;
  let messageTimer = null;
  let longPressTimer = null;
  let longPressStartX = 0;
  let longPressStartY = 0;
  let currentVideo = null;

  // ==============================
  // 工具
  // ==============================
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  // ==============================
  // 找视频
  // ==============================
  function getVideos() {
    return [...document.querySelectorAll('video')].filter(video => {
      const r = video.getBoundingClientRect();
      return (
        r.width >= 120 &&
        r.height >= 80 &&
        r.bottom > 0 &&
        r.right > 0 &&
        r.top < innerHeight &&
        r.left < innerWidth
      );
    });
  }

  function byArea(a, b) {
    const A = a.getBoundingClientRect();
    const B = b.getBoundingClientRect();
    return B.width * B.height - A.width * A.height;
  }

  function findVideo() {
    const videos = getVideos();
    if (!videos.length) return null;
    // 优先当前正在播放的视频，其次取最大的
    const playing = videos.filter(video => (
      !video.paused && !video.ended && video.readyState >= 2
    ));
    const pool = playing.length ? playing : videos;
    return [...pool].sort(byArea)[0];
  }

  // ==============================
  // PiP
  // ==============================
  async function enterPiP(video = null) {
    try {
      // 已在 PiP 中则退出
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
        return true;
      }
      // 浏览器不支持
      if (!document.pictureInPictureEnabled) {
        showMessage('当前浏览器不支持 PiP');
        return false;
      }
      video = video || findVideo();
      if (!video) {
        showMessage('没有找到视频');
        return false;
      }
      currentVideo = video;
      await video.requestPictureInPicture();
      return true;
    } catch (error) {
      console.log('[PiP]', error);
      showMessage('PiP 被网页或浏览器限制');
      return false;
    }
  }

  // ==============================
  // 提示
  // ==============================
  function showMessage(text) {
    if (!messageBox) {
      messageBox = document.createElement('div');
      messageBox.id = 'android-edge-pip-message';
      Object.assign(messageBox.style, {
        position: 'fixed',
        left: '50%',
        bottom: '130px',
        transform: 'translateX(-50%)',
        zIndex: '2147483647',
        padding: '9px 15px',
        background: 'rgba(0,0,0,.85)',
        color: '#fff',
        borderRadius: '20px',
        fontSize: '14px',
        pointerEvents: 'none',
        opacity: '0',
        transition: 'opacity .2s'
      });
      document.documentElement.appendChild(messageBox);
    }
    messageBox.textContent = text;
    messageBox.style.opacity = '1';
    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => {
      messageBox.style.opacity = '0';
    }, 1800);
  }

  // ==============================
  // 悬浮按钮：创建与位置
  // ==============================
  function defaultPos() {
    return { left: innerWidth - 52 - 14, top: innerHeight - 42 - 90 };
  }

  function loadPos() {
    try {
      const raw = localStorage.getItem(POS_KEY);
      if (!raw) return null;
      const p = JSON.parse(raw);
      if (typeof p.left !== 'number' || typeof p.top !== 'number') return null;
      return p;
    } catch (e) {
      return null;
    }
  }

  function savePos(left, top) {
    try {
      localStorage.setItem(POS_KEY, JSON.stringify({ left, top }));
    } catch (e) {
      /* 隐私模式等场景下静默失败 */
    }
  }

  function clampPos(p) {
    p.left = clamp(p.left, 5, Math.max(5, innerWidth - btnW - 5));
    p.top = clamp(p.top, 5, Math.max(5, innerHeight - btnH - 5));
    return p;
  }

  function applyPos(p) {
    pipButton.style.left = p.left + 'px';
    pipButton.style.top = p.top + 'px';
    pipButton.style.right = 'auto';
    pipButton.style.bottom = 'auto';
  }

  pipButton = document.createElement('button');
  pipButton.id = ID;
  pipButton.textContent = 'PiP';
  Object.assign(pipButton.style, {
    position: 'fixed',
    width: '52px',
    height: '42px',
    zIndex: '2147483647',
    border: 'none',
    borderRadius: '22px',
    background: '#1a73e8',
    color: '#fff',
    fontSize: '13px',
    fontWeight: 'bold',
    boxShadow: '0 3px 12px rgba(0,0,0,.35)',
    opacity: '.85',
    padding: '0',
    display: 'none',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    touchAction: 'none',
    cursor: 'pointer'
  });
  document.documentElement.appendChild(pipButton);
  const btnW = pipButton.offsetWidth;
  const btnH = pipButton.offsetHeight;
  applyPos(clampPos(loadPos() || defaultPos()));

  // 视口变化（旋转/缩放）时把按钮拉回屏幕内
  window.addEventListener('resize', () => {
    if (pipButton.style.display === 'none') return;
    const r = pipButton.getBoundingClientRect();
    applyPos(clampPos({ left: r.left, top: r.top }));
  }, { passive: true });

  // ==============================
  // 点击按钮
  // ==============================
  let dragging = false;
  let movedNow = false;
  let startX = 0;
  let startY = 0;
  let startLeft = 0;
  let startTop = 0;

  pipButton.addEventListener('click', async event => {
    event.preventDefault();
    event.stopPropagation();
    // 拖动结束后会派发 click，这里拦截，避免误触 PiP
    if (movedNow) {
      movedNow = false;
      return;
    }
    await enterPiP();
  });

  // ==============================
  // 悬浮按钮拖动
  // ==============================
  pipButton.addEventListener('pointerdown', event => {
    dragging = true;
    movedNow = false;
    startX = event.clientX;
    startY = event.clientY;
    const rect = pipButton.getBoundingClientRect();
    startLeft = rect.left;
    startTop = rect.top;
    pipButton.setPointerCapture?.(event.pointerId);
  });

  pipButton.addEventListener('pointermove', event => {
    if (!dragging) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) > MIN_DRAG || Math.abs(dy) > MIN_DRAG) movedNow = true;
    applyPos(clampPos({ left: startLeft + dx, top: startTop + dy }));
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    if (movedNow) {
      const rect = pipButton.getBoundingClientRect();
      savePos(rect.left, rect.top);
    }
  }

  pipButton.addEventListener('pointerup', endDrag);
  pipButton.addEventListener('pointercancel', endDrag);

  // ==============================
  // 双击视频
  // ==============================
  document.addEventListener(
    'dblclick',
    async event => {
      const video = event.target.closest?.('video');
      if (!video) return;
      event.preventDefault();
      event.stopPropagation();
      await enterPiP(video);
    },
    true
  );

  // ==============================
  // 长按视频
  // ==============================
  function cancelLongPress() {
    clearTimeout(longPressTimer);
    longPressTimer = null;
  }

  document.addEventListener(
    'pointerdown',
    event => {
      const video = event.target.closest?.('video');
      if (!video || event.pointerType !== 'touch') return;
      cancelLongPress();
      longPressStartX = event.clientX;
      longPressStartY = event.clientY;
      longPressTimer = setTimeout(async () => {
        longPressTimer = null;
        await enterPiP(video);
      }, LONG_PRESS_MS);
    },
    true
  );

  // 长按期间手指移动（如滚动页面）则取消
  document.addEventListener(
    'pointermove',
    event => {
      if (longPressTimer == null) return;
      const dist = Math.hypot(event.clientX - longPressStartX, event.clientY - longPressStartY);
      if (dist > MOVE_CANCEL) cancelLongPress();
    },
    true
  );

  document.addEventListener('pointerup', cancelLongPress, true);
  document.addEventListener('pointercancel', cancelLongPress, true);

  // ==============================
  // 检测当前视频
  // ==============================
  function update() {
    const video = findVideo();
    pipButton.style.display = video ? 'block' : 'none';
    if (video) currentVideo = video;
  }

  // rAF 合并渲染帧内的多次 DOM 变化，避免频繁触发重排
  let updateScheduled = false;
  function requestUpdate() {
    if (updateScheduled) return;
    updateScheduled = true;
    requestAnimationFrame(() => {
      updateScheduled = false;
      update();
    });
  }

  update();

  // ==============================
  // PiP 状态
  // ==============================
  document.addEventListener(
    'enterpictureinpicture',
    () => {
      pipButton.textContent = '退出';
    },
    true
  );
  document.addEventListener(
    'leavepictureinpicture',
    () => {
      pipButton.textContent = 'PiP';
    },
    true
  );

  // ==============================
  // SPA 页面变化
  // ==============================
  const observer = new MutationObserver(requestUpdate);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  // rAF 在后台标签页不触发，兜底轮询保证状态刷新
  setInterval(requestUpdate, UPDATE_INTERVAL_MS);
})();