// ==UserScript==
// @name         All-in-One Video Downloader – HD + SnapWC (Merged)
// @namespace    https://greasyfork.org/scripts/563321
// @version      1.0.0
// @updateURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/all-in-one-video-downloader/all-in-one-video-downloader.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/all-in-one-video-downloader/all-in-one-video-downloader.user.js
// @description  [Merged] 融合两版下载脚本：tool77/CDN 直链下载（YouTube/TikTok/Threads/X/Instagram/抖音/小红书/TED/Facebook/Pinterest/Snapchat/Spotify）+ SnapWC 页面内 API 解析（YouTube/TikTok/X/Instagram/Facebook，画质/MP3/封面选择、无需跳转）。MIT License.
// @author       Daniel + classccai
// @license      MIT
// @include     https://www.ted.com/*
// @include     https://*.youtube.com/*
// @include     https://x.com/*
// @include     https://twitter.com/*
// @include     https://www.threads.com/*
// @include     https://www.instagram.com/*
// @include     https://www.tikTok.com/*
// @include     https://www.douyin.com/*
// @include     https://www.xiaohongshu.com/*
// @include     https://www.facebook.com/*
// @include     https://www.snapchat.com/*
// @include     https://www.pinterest.com/*
// @include     https://*.googlevideo.com/*
// @include     https://*.tiktokcdn.com/*
// @include     https://*.douyinvod.com/*
// @include     https://*.fbcdn.net/*
// @include     https://video.twimg.com/*
// @include     https://*.zjcdn.com/*
// @include     https://*.snssdk.com/*
// @include     https://*.tiktokv.com/*
// @include     https://*.douyinstatic.com/*
// @include     https://*.xhscdn.com/*
// @include     https://*.amemv.com/*
// @include     https://*.tikwm.com/*
// @include     https://*.tiktokcdn-eu.com/*
// @include     https://*.tiktokcdn-us.com/*
// @include     https://*.douyinpic.com/*
// @include     https://*.douyinmusicpromotion.com/*
// @include     https://*.cdninstagram.com/*
// @include     https://*.licdn.com/*
// @include     https://*.sc-cdn.net/*
// @include     https://*.pinimg.com/*
// @include     https://open.spotify.com/*
// @include     https://*.ted.com/*
// @include     https://*.tedcdn.com/*
// @include     https://*.dmcdn.net/*
// @include     https://*.tumblr.com/*
// @include     https://*.rutube.ru/*
// @include     https://*.uma.media/*
// @match        *://*.youtube.com/*
// @match        *://youtube.com/*
// @match        *://youtu.be/*
// @match        *://x.com/*
// @match        *://twitter.com/*
// @match        *://*.tiktok.com/*
// @match        *://tiktok.com/*
// @match        *://*.instagram.com/*
// @match        *://instagram.com/*
// @match        *://*.facebook.com/*
// @match        *://facebook.com/*
// @match        *://tenzaa.com/*
// @match        https://tenzaa.com/*
// @connect     googlevideo.com
// @connect     tiktokcdn.com
// @connect     snssdk.com
// @connect     douyinvod.com
// @connect     tiktokv.com
// @connect     fbcdn.net
// @connect     zjcdn.com
// @connect     twimg.com
// @connect     douyinstatic.com
// @connect     xhscdn.com
// @connect     amemv.com
// @connect     tikwm.com
// @connect     tiktokcdn-eu.com
// @connect     tiktokcdn-us.com
// @connect     douyinpic.com
// @connect     douyinmusicpromotion.com
// @connect     cdninstagram.com
// @connect     ted.com
// @connect     licdn.com
// @connect     sc-cdn.net
// @connect     pinimg.com
// @connect     tedcdn.com
// @connect     dmcdn.net
// @connect     tumblr.com
// @connect     rutube.ru
// @connect     uma.media
// @connect      api.snapwc.com
// @grant       GM_openInTab
// @grant       GM.openInTab
// @grant       GM_xmlhttpRequest
// @grant       GM_addStyle
// @grant       GM_setValue
// @grant       GM_getValue
// @grant       GM_download
// @grant       unsafeWindow
// @require      https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.2.0/crypto-js.min.js
// @require      https://cdnjs.cloudflare.com/ajax/libs/jsencrypt/3.3.2/jsencrypt.min.js
// @run-at       document-start
// @noframes
// @antifeature  referral-link
// ==/UserScript==

(function () {
  'use strict';
  // ============ [MERGED] 预置桥接：SnapWC 平台与依赖检测（必须先于 A 引擎的 start() 执行） ============
  var mergeHost = (window.location.hostname || "").toLowerCase();
  var isSnapwcPlatform = /(^|\.)(youtube\.com|youtu\.be|x\.com|twitter\.com|tiktok\.com|instagram\.com|facebook\.com)$/.test(mergeHost)
    || /^((www|m|mobile|vm|vt|amp|news|tv|music)\.)?(youtube\.com|youtu\.be|x\.com|twitter\.com|tiktok\.com|instagram\.com|facebook\.com)$/.test(mergeHost);
  window.__SNAPWC_PLATFORM__ = isSnapwcPlatform;
  window.__SNAPWC_ACTIVE__ = isSnapwcPlatform
    && typeof CryptoJS !== "undefined"
    && typeof JSEncrypt !== "undefined";
  if (isSnapwcPlatform && !window.__SNAPWC_ACTIVE__) {
    console.warn("[Merged AIO] SnapWC 引擎依赖 crypto-js / jsencrypt 未加载，本页仅用 tool77/CDN 模式");
  }
})();


(function () {
	'use strict';

	
	/*!
	* Copyright (c) 2026 - 2026, Daniel. All rights reserved.
	*
	* Permission is hereby granted, free of charge, to any person obtaining a copy
	* of this software and associated documentation files (the "Software"), to deal
	* in the Software without restriction, including without limitation the rights
	* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
	* copies of the Software, and to permit persons to whom the Software is
	* furnished to do so, subject to the following conditions:
	*
	* The above copyright notice and this permission notice shall be included in
	* all copies or substantial portions of the Software.
	*
	* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	*
	* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
	* SOFTWARE.
	*/


	const CommonUtils = {
	  getSupportedLang: function() {
	    const lang = navigator.language || navigator.userLanguage;
	    const supportedLanguages = {
	      "en": "en",
	      "es": "es",
	      "fr": "fr",
	      "pt": "pt",
	      "ru": "ru",
	      "ja": "ja",
	      "de": "de",
	      "ko": "ko",
	      "it": "it",
	      "id": "id",
	      "tr": "tr",
	      "pl": "pl",
	      "uk": "uk",
	      "nl": "nl",
	      "vi": "vi",
	      "th": "th",
	      "ar": "ar",
	      "fa": "fa",
	      "hi": "hi",
	      "ms": "ms",
	      "zh-CN": "zh-CN",
	      "zh-TW": "zh-TW"
	    };
	    const langCode = lang.split("-")[0];
	    if (langCode === "zh") {
	      return lang === "zh-CN" ? "zh-CN" : "zh-TW";
	    }
	    return supportedLanguages[langCode] || "en";
	  },
	  openInTab: function(url, options = { active: true, insert: true, setParent: true }) {
	    if (typeof GM_openInTab === "function") {
	      GM_openInTab(url, options);
	    } else {
	      GM.openInTab(url, options);
	    }
	  },
	  genrateDownloadSvg: function(color = "#FFF", width = 25, height = 25) {
	    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	    svg.setAttribute("t", "1768806429307");
	    svg.setAttribute("class", "icon");
	    svg.setAttribute("viewBox", "0 0 1024 1024");
	    svg.setAttribute("version", "1.1");
	    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
	    svg.setAttribute("p-id", "21520");
	    svg.setAttribute("width", width);
	    svg.setAttribute("height", height);
	    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
	    path.setAttribute(
	      "d",
	      "M684.5 512H573.1V389.8c0-11.2-9.1-20.4-20.4-20.4h-81.5c-11.3 0-20.4 9.1-20.4 20.4v122.4l-112.4 0.6c-4 0-7.1 2.3-8.5 5.5 0 0.1-0.1 0.1-0.1 0.2-0.3 0.6-0.3 1.3-0.4 2-0.1 0.6-0.3 1.2-0.2 1.8 0 0.1-0.1 0.3-0.1 0.4 0 0.4 0.2 0.7 0.3 1.1 0.2 0.8 0.3 1.6 0.7 2.4 0.2 0.4 0.4 0.7 0.6 1 0.3 0.6 0.6 1.2 1 1.7l168.2 188c0.4 0.4 0.8 0.6 1.2 1 0.2 0.2 0.3 0.5 0.6 0.7 0.2 0.2 0.5 0.2 0.8 0.4 0.7 0.4 1.4 0.7 2.1 1 0.2 0.1 0.5 0.2 0.7 0.2 2.9 0.9 6 0.6 8.3-1.3 0.5-0.4 0.8-1.1 1.2-1.6 0.3-0.2 0.6-0.4 0.9-0.7l175.2-187.8c0.5-0.6 0.8-1.3 1.2-1.9 0.2-0.3 0.4-0.5 0.5-0.9 0.4-0.8 0.6-1.6 0.7-2.3 0.1-0.4 0.3-0.6 0.3-1v-1c0.6-5.4-3.6-9.7-9.1-9.7zM471.3 349.1h81.5c11.3 0 20.4-9.1 20.4-20.4v-20.4c0-11.2-9.1-20.4-20.4-20.4h-81.5c-11.3 0-20.4 9.1-20.4 20.4v20.4c0 11.3 9.1 20.4 20.4 20.4zM512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64z m0 814.6c-202.4 0-366.5-164.1-366.5-366.6 0-202.4 164.1-366.5 366.5-366.5S878.5 309.6 878.5 512 714.4 878.6 512 878.6z"
	    );
	    path.setAttribute("fill", color);
	    svg.appendChild(path);
	    return svg;
	  },
	  formatBytes: function(bytes, decimals = 2) {
	    const size = Number(bytes);
	    if (!Number.isFinite(size) || size < 0) {
	      return "0 KB";
	    }
	    const kb = 1024;
	    const mb = kb * 1024;
	    const gb = mb * 1024;
	    if (size >= gb) {
	      return `${(size / gb).toFixed(decimals)} GB`;
	    }
	    if (size >= mb) {
	      return `${(size / mb).toFixed(decimals)} MB`;
	    }
	    return `${(size / kb).toFixed(decimals)} KB`;
	  },
	  downloaderEvent: function(url) {
	    const durl = "https://www.tool77.com/" + CommonUtils.getSupportedLang() + "/v/downloader?url=" + encodeURIComponent(url);
	    CommonUtils.openInTab(durl);
	  },
	  findParentByClassContains: function(el, classPart, maxLevel = 5) {
	    let level = 0;
	    let cur = el;
	    while (cur && level < maxLevel) {
	      if (cur.className && typeof cur.className === "string" && cur.className.includes(classPart)) {
	        return cur;
	      }
	      cur = cur.parentElement;
	      level++;
	    }
	    return null;
	  },
	  onLocationChange: function(callback) {
	    if (typeof callback !== "function") {
	      return;
	    }
	    if (!this._locationChangeListeners) {
	      this._locationChangeListeners = /* @__PURE__ */ new Set();
	    }
	    this._locationChangeListeners.add(callback);
	    if (window.__tm_history_patch_v1__) {
	      return;
	    }
	    window.__tm_history_patch_v1__ = true;
	    const utils = this;
	    let lastHref = location.href;
	    let scheduled = false;
	    const notify = () => {
	      if (scheduled) {
	        return;
	      }
	      scheduled = true;
	      requestAnimationFrame(() => {
	        scheduled = false;
	        const href = location.href;
	        if (href === lastHref) {
	          return;
	        }
	        lastHref = href;
	        utils._locationChangeListeners.forEach((cb) => {
	          try {
	            cb(href);
	          } catch (e) {
	          }
	        });
	      });
	    };
	    const patch = (type) => {
	      const raw = history[type];
	      if (raw.__tm_patched__) {
	        return;
	      }
	      function wrappedState() {
	        const ret = raw.apply(this, arguments);
	        notify();
	        return ret;
	      }
	      wrappedState.__tm_patched__ = true;
	      wrappedState.__original__ = raw;
	      history[type] = wrappedState;
	    };
	    patch("pushState");
	    patch("replaceState");
	    window.addEventListener("popstate", notify);
	    window.addEventListener("hashchange", notify);
	  }
	};

	const DownloadHud = {
	  instances: /* @__PURE__ */ new Map(),
	  createStyleText: function(id, zIndex, buttonSize) {
	    return `
            #${id} {
                position: fixed;
                z-index: ${zIndex} !important;
                overflow: hidden;
                background: rgba(0, 0, 0, 0.3);
                width: ${buttonSize}px;
                height: ${buttonSize}px;
                border-radius: 50%;
                display: none;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                pointer-events: auto !important;
                font-size: 16px;
            }
            #${id}::before {
                content: "";
                position: absolute;
                inset: 0;
                border-radius: inherit;
                padding: 2px;
                background: linear-gradient(90deg, red, orange, yellow, green, cyan, blue, violet, red);
                background-size: 200% 200%;
                opacity: 0;
                transition: opacity .25s;
                -webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
                -webkit-mask-composite: xor;
                mask-composite: exclude;
            }
            #${id}.all-in-one-downloader-daniel-hover {
                opacity: 1;
            }
            #${id}.all-in-one-downloader-daniel-hover::before {
                opacity: 1;
                animation: all-in-one-downloader-rainbow-move 3s linear infinite;
            }
            #${id} svg {
                fill: currentColor;
                pointer-events: none;
            }
            @keyframes all-in-one-downloader-rainbow-move {
                0% { background-position: 0% 50%; }
                100% { background-position: 200% 50%; }
            }
        `;
	  },
	  isPointInRect: function(x, y, rect) {
	    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
	  },
	  isVisibleElement: function(element, minTargetSize) {
	    const rect = element.getBoundingClientRect();
	    if (rect.width <= minTargetSize || rect.height <= minTargetSize) {
	      return false;
	    }
	    const computedStyle = window.getComputedStyle(element);
	    if (computedStyle.display === "none" || computedStyle.visibility === "hidden" || computedStyle.opacity === "0") {
	      return false;
	    }
	    return true;
	  },
	  createHoverDownloadButton: function(options = {}) {
	    const {
	      id = "all-in-one-downloader-daniel",
	      zIndex = 2147483647,
	      buttonSize = 40,
	      buttonPosition = "top-center",
	      buttonEdgeOffset = 15,
	      iconSize = 25,
	      iconColor = "#fff",
	      minTargetSize = 50,
	      targetSelector = "video",
	      extraTargetSelector = "",
	      getAnchorRect = null,
	      onClick = null
	    } = options;
	    if (this.instances.has(id)) {
	      return this.instances.get(id).api;
	    }
	    const state = {
	      activeTarget: null,
	      mouseX: -500,
	      mouseY: -500,
	      destroyed: false,
	      disabled: false,
	      buttonPosition,
	      buttonEdgeOffset
	    };
	    const style = GM_addStyle(this.createStyleText(id, zIndex, buttonSize));
	    const button = document.createElement("div");
	    button.id = id;
	    button.style.cursor = "pointer!important";
	    const svgIcon = CommonUtils.genrateDownloadSvg(iconColor, iconSize, iconSize);
	    button.appendChild(svgIcon);
	    (document.body || document.documentElement).appendChild(button);
	    const updateButtonPos = () => {
	      if (state.destroyed) {
	        return;
	      }
	      if (!state.activeTarget || button.style.display === "none") {
	        return;
	      }
	      let rect = null;
	      if (typeof getAnchorRect === "function") {
	        rect = getAnchorRect(state.activeTarget);
	      }
	      if (!rect) {
	        rect = state.activeTarget.getBoundingClientRect();
	      }
	      if (!rect) {
	        return;
	      }
	      const edgeOffset = Number.isFinite(Number(state.buttonEdgeOffset)) ? Number(state.buttonEdgeOffset) : 15;
	      let top = rect.top + edgeOffset;
	      let left = rect.left + rect.width / 2 - buttonSize / 2;
	      switch (state.buttonPosition) {
	        case "bottom-center":
	          top = rect.bottom - buttonSize - edgeOffset;
	          left = rect.left + rect.width / 2 - buttonSize / 2;
	          break;
	        case "left-center":
	          top = rect.top + rect.height / 2 - buttonSize / 2;
	          left = rect.left + edgeOffset;
	          break;
	        case "right-center":
	          top = rect.top + rect.height / 2 - buttonSize / 2;
	          left = rect.right - buttonSize - edgeOffset;
	          break;
	        case "right-top-quarter":
	          top = rect.top + rect.height * 0.25 - buttonSize / 2;
	          left = rect.right - buttonSize - edgeOffset;
	          break;
	        case "right-three-quarter":
	          top = rect.top + rect.height * 0.75 - buttonSize / 2;
	          left = rect.right - buttonSize - edgeOffset;
	          break;
	        case "left-top-quarter":
	          top = rect.top + rect.height * 0.25 - buttonSize / 2;
	          left = rect.left + edgeOffset;
	          break;
	        case "left-three-quarter":
	          top = rect.top + rect.height * 0.75 - buttonSize / 2;
	          left = rect.left + edgeOffset;
	          break;
	        case "top-left-quarter":
	          top = rect.top + edgeOffset;
	          left = rect.left + rect.width * 0.25 - buttonSize / 2;
	          break;
	        case "top-three-quarter":
	          top = rect.top + edgeOffset;
	          left = rect.left + rect.width * 0.75 - buttonSize / 2;
	          break;
	        case "bottom-left-quarter":
	          top = rect.bottom - buttonSize - edgeOffset;
	          left = rect.left + rect.width * 0.25 - buttonSize / 2;
	          break;
	        case "bottom-three-quarter":
	          top = rect.bottom - buttonSize - edgeOffset;
	          left = rect.left + rect.width * 0.75 - buttonSize / 2;
	          break;
	        case "top-center":
	        default:
	          top = rect.top + edgeOffset;
	          left = rect.left + rect.width / 2 - buttonSize / 2;
	          break;
	      }
	      if (left < 5)
	        left = 5;
	      if (top < 5)
	        top = 5;
	      if (top > window.innerHeight - buttonSize - 5) {
	        top = window.innerHeight - buttonSize - 5;
	      }
	      if (left > window.innerWidth - buttonSize - 5) {
	        left = window.innerWidth - buttonSize - 5;
	      }
	      button.style.top = `${top}px`;
	      button.style.left = `${left}px`;
	      button.style.zIndex = zIndex + "!important";
	    };
	    const pickTarget = () => {
	      const targets = document.querySelectorAll(targetSelector);
	      for (const element of targets) {
	        const rect = element.getBoundingClientRect();
	        if (!this.isPointInRect(state.mouseX, state.mouseY, rect))
	          continue;
	        if (!this.isVisibleElement(element, minTargetSize))
	          continue;
	        if (targetSelector === "video" && element.readyState < 3)
	          continue;
	        return element;
	      }
	      if (extraTargetSelector) {
	        const extraTargets = document.querySelectorAll(extraTargetSelector);
	        for (const element of extraTargets) {
	          const rect = element.getBoundingClientRect();
	          if (this.isPointInRect(state.mouseX, state.mouseY, rect)) {
	            return element;
	          }
	        }
	      }
	      return null;
	    };
	    const checkHover = () => {
	      if (state.destroyed)
	        return;
	      if (state.disabled) {
	        button.style.display = "none";
	        state.activeTarget = null;
	        return;
	      }
	      if (state.mouseX < 0 || state.mouseY < 0)
	        return;
	      const buttonRect = button.getBoundingClientRect();
	      const isHoveringButton = button.style.display === "flex" && this.isPointInRect(state.mouseX, state.mouseY, buttonRect);
	      if (isHoveringButton) {
	        button.classList.add("all-in-one-downloader-daniel-hover");
	        return;
	      }
	      button.classList.remove("all-in-one-downloader-daniel-hover");
	      const found = pickTarget();
	      if (found) {
	        state.activeTarget = found;
	        button.style.display = "flex";
	        updateButtonPos();
	      } else {
	        button.style.display = "none";
	        state.activeTarget = null;
	      }
	    };
	    const onMouseMove = (event) => {
	      if (state.destroyed)
	        return;
	      state.mouseX = event.clientX;
	      state.mouseY = event.clientY;
	      checkHover();
	    };
	    const onMouseDown = (event) => {
	      if (state.destroyed)
	        return;
	      if (state.disabled)
	        return;
	      if (button.style.display !== "flex")
	        return;
	      const rect = button.getBoundingClientRect();
	      if (!this.isPointInRect(event.clientX, event.clientY, rect))
	        return;
	      event.preventDefault();
	      event.stopPropagation();
	      if (typeof onClick === "function") {
	        Promise.resolve(onClick(state.activeTarget)).catch((error) => {
	        });
	      }
	    };
	    const onScroll = () => {
	      if (state.destroyed)
	        return;
	      if (state.disabled)
	        return;
	      if (state.activeTarget && button.style.display === "flex") {
	        updateButtonPos();
	      }
	    };
	    window.addEventListener("mousemove", onMouseMove, true);
	    window.addEventListener("mousedown", onMouseDown, true);
	    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
	    const timer = setInterval(() => {
	      if (state.destroyed)
	        return;
	      if (state.mouseX >= 0 && state.mouseY >= 0) {
	        checkHover();
	      }
	    }, 300);
	    const destroy = () => {
	      if (state.destroyed) {
	        return;
	      }
	      state.destroyed = true;
	      clearInterval(timer);
	      window.removeEventListener("mousemove", onMouseMove, true);
	      window.removeEventListener("mousedown", onMouseDown, true);
	      window.removeEventListener("scroll", onScroll, true);
	      button.remove();
	      style.remove();
	      this.instances.delete(id);
	    };
	    const hideButton = () => {
	      button.style.display = "none";
	    };
	    const disable = () => {
	      state.disabled = true;
	      button.style.display = "none";
	      state.activeTarget = null;
	    };
	    const enable = () => {
	      state.disabled = false;
	      checkHover();
	    };
	    const showButtonForTarget = (target) => {
	      if (!target || state.disabled)
	        return;
	      state.activeTarget = target;
	      button.style.display = "flex";
	      updateButtonPos();
	    };
	    const setButtonPosition = (position, edgeOffset) => {
	      const validPositions = /* @__PURE__ */ new Set([
	        "top-center",
	        "bottom-center",
	        "left-center",
	        "right-center",
	        "top-left-quarter",
	        "top-three-quarter",
	        "bottom-left-quarter",
	        "bottom-three-quarter",
	        "right-top-quarter",
	        "right-three-quarter",
	        "left-top-quarter",
	        "left-three-quarter"
	      ]);
	      if (validPositions.has(position)) {
	        state.buttonPosition = position;
	      }
	      if (edgeOffset != null && Number.isFinite(Number(edgeOffset))) {
	        state.buttonEdgeOffset = Number(edgeOffset);
	      }
	      if (state.activeTarget && button.style.display === "flex") {
	        updateButtonPos();
	      }
	    };
	    const getCurrentTargetElement = () => state.activeTarget;
	    const api = {
	      getCurrentTargetElement,
	      hideButton,
	      disable,
	      enable,
	      showButtonForTarget,
	      setButtonPosition,
	      destroy
	    };
	    this.instances.set(id, { api });
	    return api;
	  },
	  mountVideoHoverDownload: function(spec = {}) {
	    const {
	      getDownloadUrl,
	      invokeDownload = CommonUtils.downloaderEvent,
	      ...hoverButtonOptions
	    } = spec;
	    if (typeof getDownloadUrl !== "function") {
	      return null;
	    }
	    return this.createHoverDownloadButton({
	      ...hoverButtonOptions,
	      onClick: async (target) => {
	        if (!target) {
	          return;
	        }
	        try {
	          const url = await Promise.resolve(getDownloadUrl(target));
	          if (url && !String(url).includes("undefined")) {
	            invokeDownload(url);
	          }
	        } catch (error) {
	        }
	      }
	    });
	  },
	  createHoverButton: function(options = {}) {
	    return this.createHoverDownloadButton(options);
	  }
	};

	const YouTubeDownloader = {
	  downloadVideo: function() {
	    const url = "https://www.tool77.com/" + CommonUtils.getSupportedLang() + "/v/downloader?url=" + encodeURIComponent(window.location.href);
	    CommonUtils.openInTab(url);
	  },
	  genrate: function() {
	    return new Promise((resolve) => {
	      const buttonId = "all-in-one-downloader";
	      const boxContainer = document.createElement("div");
	      boxContainer.className = "ytp-button";
	      boxContainer.id = buttonId;
	      boxContainer.setAttribute("style", `position: relative;display: inline-block;width: 48px;height: 100%;`);
	      const boxInner = document.createElement("div");
	      boxInner.setAttribute("style", `position: absolute;width: 100%;height: 100%;	`);
	      const boxActiveButton = document.createElement("button");
	      boxActiveButton.setAttribute("style", `background-color: transparent;width: 100%;height: 100%;outline: none;flex: 1 1 0%;display: flex;-webkit-box-align: center;align-items: center;-webkit-box-pack: center;justify-content: center;border: none;padding: 0px;cursor: pointer;`);
	      boxContainer.appendChild(boxInner);
	      boxInner.appendChild(boxActiveButton);
	      boxActiveButton.appendChild(CommonUtils.genrateDownloadSvg("#FFF"));
	      boxContainer.addEventListener("click", () => {
	        this.downloadVideo();
	      });
	      const genrateHtml = () => {
	        const player = document.querySelector("#player-container-outer .html5-video-player");
	        if (player) {
	          const rightControls = player.querySelector(".ytp-right-controls");
	          if (rightControls) {
	            rightControls.prepend(boxContainer);
	          }
	        }
	      };
	      const interval = setInterval(() => {
	        if (!document.querySelector("#" + buttonId)) {
	          genrateHtml();
	        } else {
	          resolve();
	          clearInterval(interval);
	        }
	      }, 777);
	    });
	  },
	  genrateShorts: function() {
	    if (window.__SNAPWC_ACTIVE__) { return; }
	    let downloadHud = DownloadHud.mountVideoHoverDownload({
	      buttonSize: 48,
	      iconSize: 25,
	      buttonEdgeOffset: 15,
	      getDownloadUrl: () => {
	        return window.location.href;
	      }
	    });
	    setInterval(() => {
	      if (window.location.href.indexOf("/shorts/") != -1) {
	        downloadHud.enable();
	      } else {
	        downloadHud.disable();
	      }
	    }, 800);
	  },
	  run: function() {
	    this.genrate();
	    this.genrateShorts();
	  },
	  start: function() {
	    const isRun = /youtube\.com/.test(window.location.host);
	    if (isRun) {
	      this.run();
	    }
	  }
	};

	const TiktokDownloader = {
	  extractLastDashNumber: function(str) {
	    if (!str)
	      return null;
	    const match = str.match(/-(\d+)$/);
	    return match ? match[1] : null;
	  },
	  getPlayUrl: function(target) {
	    const container = target?.closest?.('[class*="xgplayer-container"]') || CommonUtils.findParentByClassContains(target, "xgplayer-container", 8);
	    if (container && container.getAttribute("id")) {
	      const playId = this.extractLastDashNumber(container.getAttribute("id"));
	      if (playId) {
	        return "https://www.tiktok.com/@_/video/" + playId;
	      }
	    }
	    return window.location.href.split("?")[0];
	  },
	  run: function() {
	    const downloadHud = DownloadHud.mountVideoHoverDownload({
	      targetSelector: '[class*="xgplayer-container"]',
	      extraTargetSelector: "video",
	      getDownloadUrl: (target) => this.getPlayUrl(target)
	    });
	    const updateButtonPosition = () => {
	      const pathname = window.location.pathname;
	      if (/^\/@[^/]+$/.test(pathname)) {
	        downloadHud.setButtonPosition("bottom-center");
	      } else if (/\/@[^/]+\/video\/.+$/.test(pathname)) {
	        if (document.querySelector("[aria-label='Close']")) {
	          downloadHud.setButtonPosition("right-three-quarter");
	        } else {
	          downloadHud.setButtonPosition("top-center");
	        }
	      } else {
	        downloadHud.setButtonPosition("top-center");
	      }
	    };
	    CommonUtils.onLocationChange(() => {
	      updateButtonPosition();
	    });
	    updateButtonPosition();
	  },
	  start: function() {
	    if (window.__SNAPWC_ACTIVE__) { return; }
	    const isRun = /tiktok\.com/.test(window.location.host);
	    if (isRun) {
	      this.run();
	    }
	  }
	};

	const ThreadsDownloader = {
	  downloadVideo: function(url) {
	    const openUrl = "https://www.tool77.com/" + CommonUtils.getSupportedLang() + "/v/downloader?url=" + encodeURIComponent(url);
	    CommonUtils.openInTab(openUrl);
	  },
	  run: function() {
	    setInterval(() => {
	      document.querySelectorAll("*[data-pressable-container='true']:not([detectvs='true'])").forEach((element) => {
	        if (element.querySelector("video") === null) {
	          return;
	        }
	        element.setAttribute("detectvs", "true");
	        const buttons = element.querySelectorAll("*[role='button']");
	        const btnLen = buttons.length;
	        if (btnLen <= 1) {
	          return;
	        }
	        let buttonsWithNumber = Array.from(buttons).filter((btn) => /\d/.test(btn.textContent || ""));
	        if (buttonsWithNumber.length === 0) {
	          buttonsWithNumber = buttons;
	        }
	        const lastButton = buttonsWithNumber[buttonsWithNumber.length - 1];
	        const shareButton = lastButton.parentElement;
	        const downloadButton = shareButton.cloneNode(false);
	        downloadButton.appendChild(CommonUtils.genrateDownloadSvg("#505050", 20, 20));
	        downloadButton.style.cursor = "pointer";
	        shareButton.insertAdjacentElement("afterend", downloadButton);
	        downloadButton.addEventListener("click", (e) => {
	          const links = element.querySelectorAll("a[role='link']");
	          e.stopPropagation();
	          e.preventDefault();
	          let link = "";
	          for (let i = 0; i < links.length; i++) {
	            if (links[i].getAttribute("href").indexOf("/post/") != -1) {
	              link = "https://www.threads.com" + links[i].getAttribute("href");
	            }
	          }
	          if (!!link) {
	            this.downloadVideo(link);
	          } else {
	            this.downloadVideo(window.location.href);
	          }
	        });
	      });
	    }, 777);
	  },
	  start: function() {
	    const isYoutube = /threads\.com/.test(window.location.host);
	    if (isYoutube) {
	      this.run();
	    }
	  }
	};

	const TwitterDownloader = {
	  svg: ` <g class="download"><path d="M11.99 16l-5.7-5.7L7.7 8.88l3.29 3.3V2.59h2v9.59l3.3-3.3 1.41 1.42-5.71 5.7zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z" /></g>`,
	  showSensitive: true,
	  isTweetdeck: () => window.location.host.includes("tweetdeck"),
	  extractStatusId: (url) => url ? (url.match(/\/status\/(\d+)/) || [null, null])[1] : null,
	  downloadVideo: function(statusIds) {
	    const url = "https://www.tool77.com/" + CommonUtils.getSupportedLang() + "/v/downloader?url=https%3A%2F%2Fx.com/_/status/" + statusIds;
	    CommonUtils.openInTab(url);
	  },
	  addButtonTo: function(article) {
	    if (article.dataset.detected)
	      return;
	    article.dataset.detected = "true";
	    const statusIds = Array.from(article.querySelectorAll('a[href*="/status/"]')).map((el) => this.extractStatusId(el.href)).filter((id) => id);
	    if (statusIds.length === 0)
	      return;
	    const mediaSelector = [
	      'div[role="progressbar"]',
	      'button[data-testid="playButton"]',
	      'div[data-testid="videoComponent"]',
	      'a[href="/settings/content_you_see"]',
	      "div.media-image-container",
	      "div.media-preview-container",
	      'div[aria-labelledby]>div:first-child>div[role="button"][tabindex="0"]'
	    ];
	    const hasMedia = article.querySelector(mediaSelector.join(","));
	    if (hasMedia) {
	      const btnGroup = article.querySelector('div[role="group"]:last-of-type, ul.tweet-actions, ul.tweet-detail-actions');
	      if (btnGroup) {
	        const btnShare = Array.from(btnGroup.querySelectorAll(":scope>div>div, li.tweet-action-item>a, li.tweet-detail-action-item>a")).pop().parentNode;
	        const btnDownload = btnShare.cloneNode(true);
	        btnDownload.classList.add("aio-twitter-down");
	        btnDownload.style.marginLeft = "10px";
	        btnDownload.style.cursor = "pointer";
	        btnDownload.querySelector("button")?.removeAttribute("disabled");
	        const svgContainer = this.isTweetdeck() ? btnDownload.firstElementChild : btnDownload.querySelector("svg");
	        if (svgContainer) {
	          if (this.isTweetdeck()) {
	            svgContainer.innerHTML = `<svg viewBox="0 0 20 20" width="15" height="15">${this.svg}</svg>`;
	            svgContainer.removeAttribute("rel");
	            btnDownload.classList.replace("pull-left", "pull-right");
	          } else {
	            svgContainer.innerHTML = this.svg;
	          }
	        }
	        btnGroup.insertBefore(btnDownload, btnShare.nextSibling);
	        btnDownload.onclick = () => {
	          this.downloadVideo(statusIds);
	        };
	        if (this.showSensitive) {
	          article.querySelector('div[aria-labelledby] div[role="button"][tabindex="0"]:not([data-testid]) > div[dir] > span > span')?.click();
	        }
	      }
	    }
	  },
	  addButtonToMedia: function(listitems) {
	    listitems.forEach((li) => {
	      if (li.dataset.detected)
	        return;
	      li.dataset.detected = "true";
	      const statusElement = li.querySelector('a[href*="/status/"]');
	      const statusId = statusElement ? this.extractStatusId(statusElement.href) : null;
	      if (!statusId)
	        return;
	      const btnDownload = document.createElement("div");
	      btnDownload.classList.add("aio-twitter-down", "aio-twitter-media");
	      btnDownload.style.cursor = "pointer";
	      btnDownload.innerHTML = `<div><div><svg viewBox="0 0 20 20" width="15" height="15">${this.svg}</svg></div></div>`;
	      li.style.position = li.style.position || "relative";
	      li.appendChild(btnDownload);
	      btnDownload.onclick = () => {
	        this.downloadVideo(statusId);
	      };
	    });
	  },
	  detect: function(node) {
	    let article = node.tagName == "ARTICLE" && node || node.tagName == "DIV" && (node.querySelector("article") || node.closest("article"));
	    if (article) {
	      this.addButtonTo(article);
	    }
	    let listitems = node.tagName == "LI" && node.getAttribute("role") == "listitem" && [node] || node.tagName == "DIV" && node.querySelectorAll('li[role="listitem"]');
	    if (listitems) {
	      this.addButtonToMedia(listitems);
	    }
	  },
	  injectStyles: function() {
	    if (document.getElementById("aio-twitter-style"))
	      return;
	    const style = document.createElement("style");
	    style.id = "aio-twitter-style";
	    style.textContent = `
.aio-twitter-down { margin-left: 12px; order: 99; }
.aio-twitter-down:hover > div > div > div > div { color: rgba(29, 161, 242, 1); }
.aio-twitter-down:hover > div > div > div > div > div { background-color: rgba(29, 161, 242, 0.1); }
.aio-twitter-down:active > div > div > div > div > div { background-color: rgba(29, 161, 242, 0.2); }
.aio-twitter-down:hover svg { color: rgba(29, 161, 242, 1); }
.aio-twitter-down:hover div:first-child:not(:last-child) { background-color: rgba(29, 161, 242, 0.1); }
.aio-twitter-down:active div:first-child:not(:last-child) { background-color: rgba(29, 161, 242, 0.2); }
.aio-twitter-down.aio-twitter-media { position: absolute; right: 0; }
.aio-twitter-down.aio-twitter-media > div { display: flex; border-radius: 99px; margin: 2px; }
.aio-twitter-down.aio-twitter-media > div > div { display: flex; margin: 6px; color: #fff; }
.aio-twitter-down.aio-twitter-media:hover > div { background-color: rgba(255, 255, 255, 0.6); }
.aio-twitter-down.aio-twitter-media:hover > div > div { color: rgba(29, 161, 242, 1); }
.aio-twitter-down.aio-twitter-media:not(:hover) > div > div { filter: drop-shadow(0 0 1px #000); }`;
	    document.head.appendChild(style);
	  },
	  run: function() {
	    this.injectStyles();
	    const observer = new MutationObserver((mutations) => {
	      mutations.forEach((mutation) => {
	        mutation.addedNodes.forEach((node) => {
	          if (node.nodeType === 1) {
	            this.detect(node);
	          }
	        });
	      });
	    });
	    observer.observe(document.body, {
	      childList: true,
	      subtree: true
	    });
	  },
	  start: function() {
	    const isRun = /(twitter|x)\.com/.test(window.location.host);
	    if (isRun) {
	      this.run();
	    }
	  }
	};

	const InstagramDownloader = {
	  getPlayUrl: function(target) {
	    const clean = (url) => String(url).split("?")[0];
	    const article = target?.closest?.("article");
	    if (article) {
	      const selector = ['a[href*="/p/"]', 'a[href*="/reels/"]', 'a[href*="/reel/"]'].join(", ");
	      const href = article.querySelector(selector)?.getAttribute("href");
	      if (href)
	        return clean(window.location.origin + href);
	    }
	    return clean(window.location.href);
	  },
	  run: function() {
	    DownloadHud.mountVideoHoverDownload({
	      getDownloadUrl: (target) => this.getPlayUrl(target)
	    });
	  },
	  start: function() {
	    if (window.__SNAPWC_ACTIVE__) { return; }
	    const isRun = /instagram\.com/.test(window.location.host);
	    if (isRun) {
	      this.run();
	    }
	  }
	};

	const DouyinDownloader = {
	  downloadVideo: function() {
	    CommonUtils.openInTab("https://www.tool77.com/zh-CN/v/downloader?url=" + encodeURIComponent(window.location.href));
	  },
	  genrate: function() {
	    const controllers = document.querySelectorAll(".xg-inner-controls:not([downloaderx='true'])");
	    if (controllers.length === 0)
	      return;
	    controllers.forEach((controller) => {
	      controller.setAttribute("downloaderx", "true");
	      const rightGrid = controller.querySelector(".xg-right-grid");
	      if (rightGrid) {
	        const fullscreen = rightGrid.querySelector(".xgplayer-fullscreen");
	        if (fullscreen) {
	          const donwload = fullscreen.cloneNode(false);
	          donwload.style.display = "flex";
	          donwload.style.alignItems = "center";
	          donwload.style.justifyContent = "center";
	          donwload.style.margin = "0 7px";
	          donwload.appendChild(CommonUtils.genrateDownloadSvg("#FFF", 20, 20));
	          rightGrid.before(donwload);
	          donwload.addEventListener("click", () => {
	            this.downloadVideo();
	          });
	        }
	      }
	    });
	  },
	  start: function() {
	    const isRun = /douyin\.com/.test(window.location.host);
	    if (isRun) {
	      setInterval(() => {
	        this.genrate();
	      }, 777);
	    }
	  }
	};

	const XiaoHongShuDownloader = {
	  downloadVideo: function() {
	    CommonUtils.openInTab("https://www.tool77.com/zh-CN/v/downloader?url=" + encodeURIComponent(window.location.href));
	  },
	  genrate: function() {
	    if (!/www\.xiaohongshu\.com\/explore\//.test(window.location.href)) {
	      return;
	    }
	    const noteContainer = document.querySelector("#noteContainer");
	    if (!noteContainer) {
	      return;
	    }
	    if (noteContainer.querySelector("*[x-add='true']")) {
	      return;
	    }
	    const mediaContainer = noteContainer.querySelector(".media-container");
	    if (!mediaContainer) {
	      return;
	    }
	    const randomId = Math.floor(1e5 + Math.random() * 9e5);
	    GM_addStyle(`
			.sc-download-` + randomId + `{
				cursor:pointer;
				justify-content:center;
				align-items:center;
				width:40px;
				height:40px;
				z-index:99999;
				position:absolute;
				right:55px;
				top:10px;
				border-radius:50%;
				display: flex;
				border-radius:50%;
			}
			.sc-download-` + randomId + `::before {
				content: "";
				position: absolute;
				inset: 0;
				border-radius: inherit;
				padding: 2px;
				background: linear-gradient(90deg,red, orange, yellow, green, cyan, blue, violet, red);
				background-size: 200% 200%;
				opacity: 0;
				transition: opacity .25s;
				-webkit-mask:
				linear-gradient(#000 0 0) content-box,
				linear-gradient(#000 0 0);
				-webkit-mask-composite: xor;
				mask-composite: exclude;
			}
			.sc-download-` + randomId + `:hover::before {
				opacity: 1;
				animation: rainbowMove 3s linear infinite;
			}
			@keyframes rainbowMove {
				0%   { background-position: 0% 50%; }
				100% { background-position: 200% 50%; }
			}
		`);
	    const downloadElement = document.createElement("div");
	    downloadElement.setAttribute("x-add", "true");
	    downloadElement.classList.add("sc-download-" + randomId);
	    downloadElement.appendChild(CommonUtils.genrateDownloadSvg("#FFF"));
	    downloadElement.style.cursor = "pointer";
	    mediaContainer.appendChild(downloadElement);
	    downloadElement.addEventListener("click", () => {
	      this.downloadVideo();
	    });
	  },
	  start: function() {
	    const isRun = /xiaohongshu\.com/.test(window.location.host);
	    if (isRun) {
	      setInterval(() => {
	        this.genrate();
	      }, 777);
	    }
	  }
	};

	const Downloader = {
	  cssInjected: false,
	  isRun: function() {
	    const hosts = [
	      /googlevideo\.com/,
	      /tiktokcdn\.com/,
	      /douyinvod\.com/,
	      /fbcdn\.net/,
	      /video\.twimg\.com/,
	      /zjcdn\.com/,
	      /snssdk\.com/,
	      /tiktokv\.com/,
	      /douyinstatic\.com/,
	      /twimg\.com/,
	      /xhscdn\.com/,
	      /amemv\.com/,
	      /tikwm\.com/,
	      /tiktokcdn-eu\.com/,
	      /tiktokcdn-us\.com/,
	      /douyinpic\.com/,
	      /douyinmusicpromotion\.com/,
	      /cdninstagram\.com/,
	      /ted\.com/,
	      /licdn\.com/,
	      /sc-cdn\.net/,
	      /pinimg\.com/,
	      /tedcdn\.com/,
	      /dmcdn\.net/,
	      /tumblr\.com/,
	      /rutube\.ru/,
	      /uma\.media/
	    ];
	    const currentHost = window.location.host;
	    return hosts.some((rule) => rule.test(currentHost)) && document.contentType !== "text/html";
	  },
	  getLanguage: function() {
	    const lang = CommonUtils.getSupportedLang();
	    const langMap = {
	      "en": {
	        startDownload: "Start Download",
	        cancelDownload: "Cancel Download",
	        downloadProgress: "Download Progress:",
	        downloadCompleted: "Download completed",
	        downloadCompletedToast: "Download completed!",
	        reDownload: "Download Again",
	        downloadFailed: "Download failed",
	        downloadFailedToast: "Download failed, please check console",
	        downloadCanceledToast: "Download canceled",
	        downloaderTip: "* If download fails, save manually: right click -> Save video as.<br>* If the file is too large (over 200MB), manual saving is recommended."
	      },
	      "es": {
	        startDownload: "Iniciar descarga",
	        cancelDownload: "Cancelar descarga",
	        downloadProgress: "Progreso de descarga:",
	        downloadCompleted: "Descarga completada",
	        downloadCompletedToast: "¡Descarga completada!",
	        reDownload: "Descargar de nuevo",
	        downloadFailed: "Error de descarga",
	        downloadFailedToast: "La descarga falló, revise la consola",
	        downloadCanceledToast: "Descarga cancelada",
	        downloaderTip: "* Si la descarga falla, guarda manualmente: clic derecho -> Guardar video como.<br>* Si el archivo es demasiado grande (mas de 200MB), se recomienda guardar manualmente."
	      },
	      "fr": {
	        startDownload: "Demarrer le telechargement",
	        cancelDownload: "Annuler le telechargement",
	        downloadProgress: "Progression du telechargement :",
	        downloadCompleted: "Telechargement termine",
	        downloadCompletedToast: "Telechargement termine !",
	        reDownload: "Telecharger a nouveau",
	        downloadFailed: "Echec du telechargement",
	        downloadFailedToast: "Le telechargement a echoue, verifiez la console",
	        downloadCanceledToast: "Telechargement annule",
	        downloaderTip: "* Si le telechargement echoue, enregistrez manuellement : clic droit -> Enregistrer la video sous.<br>* Si le fichier est trop volumineux (plus de 200MB), l'enregistrement manuel est recommande."
	      },
	      "pt": {
	        startDownload: "Iniciar download",
	        cancelDownload: "Cancelar download",
	        downloadProgress: "Progresso do download:",
	        downloadCompleted: "Download concluido",
	        downloadCompletedToast: "Download concluido!",
	        reDownload: "Baixar novamente",
	        downloadFailed: "Falha no download",
	        downloadFailedToast: "Falha no download, verifique o console",
	        downloadCanceledToast: "Download cancelado",
	        downloaderTip: "* Se o download falhar, salve manualmente: clique direito -> Salvar video como.<br>* Se o arquivo for muito grande (acima de 200MB), recomenda-se salvar manualmente."
	      },
	      "ru": {
	        startDownload: "Начать загрузку",
	        cancelDownload: "Отменить загрузку",
	        downloadProgress: "Прогресс загрузки:",
	        downloadCompleted: "Загрузка завершена",
	        downloadCompletedToast: "Загрузка завершена!",
	        reDownload: "Скачать снова",
	        downloadFailed: "Ошибка загрузки",
	        downloadFailedToast: "Сбой загрузки, проверьте консоль",
	        downloadCanceledToast: "Загрузка отменена",
	        downloaderTip: "* Если загрузка не удалась, сохраните вручную: правый клик -> Сохранить видео как.<br>* Если файл слишком большой (более 200MB), рекомендуется сохранять вручную."
	      },
	      "ja": {
	        startDownload: "ダウンロード開始",
	        cancelDownload: "ダウンロードをキャンセル",
	        downloadProgress: "ダウンロード進行状況:",
	        downloadCompleted: "ダウンロード完了",
	        downloadCompletedToast: "ダウンロードが完了しました！",
	        reDownload: "再ダウンロード",
	        downloadFailed: "ダウンロード失敗",
	        downloadFailedToast: "ダウンロードに失敗しました。コンソールを確認してください",
	        downloadCanceledToast: "ダウンロードをキャンセルしました",
	        downloaderTip: "* ダウンロードに失敗した場合は手動保存: 右クリック -> 動画を名前を付けて保存。<br>* ファイルが大きすぎる場合（200MB超）、手動保存を推奨します。"
	      },
	      "de": {
	        startDownload: "Download starten",
	        cancelDownload: "Download abbrechen",
	        downloadProgress: "Download-Fortschritt:",
	        downloadCompleted: "Download abgeschlossen",
	        downloadCompletedToast: "Download abgeschlossen!",
	        reDownload: "Erneut herunterladen",
	        downloadFailed: "Download fehlgeschlagen",
	        downloadFailedToast: "Download fehlgeschlagen, bitte Konsole pruefen",
	        downloadCanceledToast: "Download abgebrochen",
	        downloaderTip: "* Wenn der Download fehlschlaegt, manuell speichern: Rechtsklick -> Video speichern unter.<br>* Wenn die Datei zu gross ist (uber 200MB), wird manuelles Speichern empfohlen."
	      },
	      "ko": {
	        startDownload: "다운로드 시작",
	        cancelDownload: "다운로드 취소",
	        downloadProgress: "다운로드 진행률:",
	        downloadCompleted: "다운로드 완료",
	        downloadCompletedToast: "다운로드가 완료되었습니다!",
	        reDownload: "다시 다운로드",
	        downloadFailed: "다운로드 실패",
	        downloadFailedToast: "다운로드에 실패했습니다. 콘솔을 확인하세요",
	        downloadCanceledToast: "다운로드가 취소되었습니다",
	        downloaderTip: "* 다운로드 실패 시 수동 저장: 마우스 오른쪽 클릭 -> 동영상을 다른 이름으로 저장.<br>* 파일이 너무 큰 경우(200MB 이상) 수동 저장을 권장합니다."
	      },
	      "it": {
	        startDownload: "Avvia download",
	        cancelDownload: "Annulla download",
	        downloadProgress: "Avanzamento download:",
	        downloadCompleted: "Download completato",
	        downloadCompletedToast: "Download completato!",
	        reDownload: "Scarica di nuovo",
	        downloadFailed: "Download non riuscito",
	        downloadFailedToast: "Download non riuscito, controlla la console",
	        downloadCanceledToast: "Download annullato",
	        downloaderTip: "* Se il download fallisce, salva manualmente: clic destro -> Salva video con nome.<br>* Se il file e troppo grande (oltre 200MB), e consigliato il salvataggio manuale."
	      },
	      "id": {
	        startDownload: "Mulai unduh",
	        cancelDownload: "Batalkan unduhan",
	        downloadProgress: "Progres unduhan:",
	        downloadCompleted: "Unduhan selesai",
	        downloadCompletedToast: "Unduhan selesai!",
	        reDownload: "Unduh lagi",
	        downloadFailed: "Unduhan gagal",
	        downloadFailedToast: "Unduhan gagal, periksa konsol",
	        downloadCanceledToast: "Unduhan dibatalkan",
	        downloaderTip: "* Jika unduhan gagal, simpan manual: klik kanan -> Simpan video sebagai.<br>* Jika file terlalu besar (lebih dari 200MB), disarankan simpan manual."
	      },
	      "tr": {
	        startDownload: "Indirmeyi baslat",
	        cancelDownload: "Indirmeyi iptal et",
	        downloadProgress: "Indirme ilerlemesi:",
	        downloadCompleted: "Indirme tamamlandi",
	        downloadCompletedToast: "Indirme tamamlandi!",
	        reDownload: "Tekrar indir",
	        downloadFailed: "Indirme basarisiz",
	        downloadFailedToast: "Indirme basarisiz, lutfen konsolu kontrol edin",
	        downloadCanceledToast: "Indirme iptal edildi",
	        downloaderTip: "* Indirme basarisiz olursa manuel kaydedin: saga tik -> Videoyu farkli kaydet.<br>* Dosya cok buyukse (200MB ustu), manuel kaydetmeniz onerilir."
	      },
	      "pl": {
	        startDownload: "Rozpocznij pobieranie",
	        cancelDownload: "Anuluj pobieranie",
	        downloadProgress: "Postep pobierania:",
	        downloadCompleted: "Pobieranie zakonczone",
	        downloadCompletedToast: "Pobieranie zakonczone!",
	        reDownload: "Pobierz ponownie",
	        downloadFailed: "Pobieranie nieudane",
	        downloadFailedToast: "Pobieranie nieudane, sprawdz konsole",
	        downloadCanceledToast: "Pobieranie anulowane",
	        downloaderTip: "* Jesli pobieranie sie nie powiedzie, zapisz recznie: prawy przycisk -> Zapisz wideo jako.<br>* Jesli plik jest zbyt duzy (powyej 200MB), zaleca sie zapis reczny."
	      },
	      "uk": {
	        startDownload: "Почати завантаження",
	        cancelDownload: "Скасувати завантаження",
	        downloadProgress: "Прогрес завантаження:",
	        downloadCompleted: "Завантаження завершено",
	        downloadCompletedToast: "Завантаження завершено!",
	        reDownload: "Завантажити знову",
	        downloadFailed: "Помилка завантаження",
	        downloadFailedToast: "Не вдалося завантажити, перевірте консоль",
	        downloadCanceledToast: "Завантаження скасовано",
	        downloaderTip: "* Якщо завантаження не вдалося, збережіть вручну: правий клік -> Зберегти відео як.<br>* Якщо файл занадто великий (понад 200MB), рекомендовано зберігати вручну."
	      },
	      "nl": {
	        startDownload: "Download starten",
	        cancelDownload: "Download annuleren",
	        downloadProgress: "Downloadvoortgang:",
	        downloadCompleted: "Download voltooid",
	        downloadCompletedToast: "Download voltooid!",
	        reDownload: "Opnieuw downloaden",
	        downloadFailed: "Download mislukt",
	        downloadFailedToast: "Download mislukt, controleer de console",
	        downloadCanceledToast: "Download geannuleerd",
	        downloaderTip: "* Als downloaden mislukt, handmatig opslaan: rechtermuisknop -> Video opslaan als.<br>* Als het bestand te groot is (meer dan 200MB), wordt handmatig opslaan aanbevolen."
	      },
	      "vi": {
	        startDownload: "Bat dau tai xuong",
	        cancelDownload: "Huy tai xuong",
	        downloadProgress: "Tien do tai xuong:",
	        downloadCompleted: "Tai xuong hoan tat",
	        downloadCompletedToast: "Tai xuong hoan tat!",
	        reDownload: "Tai lai",
	        downloadFailed: "Tai xuong that bai",
	        downloadFailedToast: "Tai xuong that bai, vui long kiem tra console",
	        downloadCanceledToast: "Da huy tai xuong",
	        downloaderTip: "* Neu tai xuong that bai, hay luu thu cong: nhap chuot phai -> Luu video thanh.<br>* Neu tep qua lon (tren 200MB), khuyen nghi luu thu cong."
	      },
	      "th": {
	        startDownload: "เริ่มดาวน์โหลด",
	        cancelDownload: "ยกเลิกการดาวน์โหลด",
	        downloadProgress: "ความคืบหน้าการดาวน์โหลด:",
	        downloadCompleted: "ดาวน์โหลดเสร็จสิ้น",
	        downloadCompletedToast: "ดาวน์โหลดเสร็จสิ้น!",
	        reDownload: "ดาวน์โหลดอีกครั้ง",
	        downloadFailed: "ดาวน์โหลดล้มเหลว",
	        downloadFailedToast: "ดาวน์โหลดล้มเหลว โปรดตรวจสอบคอนโซล",
	        downloadCanceledToast: "ยกเลิกการดาวน์โหลดแล้ว",
	        downloaderTip: "* หากดาวน์โหลดล้มเหลว ให้บันทึกด้วยตนเอง: คลิกขวา -> บันทึกวิดีโอเป็น.<br>* หากไฟล์มีขนาดใหญ่เกินไป (มากกว่า 200MB) แนะนำให้บันทึกด้วยตนเอง."
	      },
	      "ar": {
	        startDownload: "بدء التنزيل",
	        cancelDownload: "إلغاء التنزيل",
	        downloadProgress: "تقدم التنزيل:",
	        downloadCompleted: "اكتمل التنزيل",
	        downloadCompletedToast: "اكتمل التنزيل!",
	        reDownload: "تنزيل مرة اخرى",
	        downloadFailed: "فشل التنزيل",
	        downloadFailedToast: "فشل التنزيل، يرجى التحقق من وحدة التحكم",
	        downloadCanceledToast: "تم إلغاء التنزيل",
	        downloaderTip: "* إذا فشل التنزيل، احفظ يدويًا: انقر بزر الماوس الأيمن -> حفظ الفيديو باسم.<br>* إذا كان الملف كبيرًا جدًا (أكثر من 200MB)، يوصى بالحفظ اليدوي."
	      },
	      "fa": {
	        startDownload: "شروع دانلود",
	        cancelDownload: "لغو دانلود",
	        downloadProgress: "پیشرفت دانلود:",
	        downloadCompleted: "دانلود کامل شد",
	        downloadCompletedToast: "دانلود کامل شد!",
	        reDownload: "دانلود دوباره",
	        downloadFailed: "دانلود ناموفق بود",
	        downloadFailedToast: "دانلود ناموفق بود، لطفا کنسول را بررسی کنید",
	        downloadCanceledToast: "دانلود لغو شد",
	        downloaderTip: "* اگر دانلود ناموفق بود، به صورت دستی ذخیره کنید: راست کلیک -> ذخیره ویدیو با نام.<br>* اگر فایل خیلی بزرگ است (بیش از 200MB)، ذخیره دستی توصیه می شود."
	      },
	      "hi": {
	        startDownload: "डाउनलोड शुरू करें",
	        cancelDownload: "डाउनलोड रद्द करें",
	        downloadProgress: "डाउनलोड प्रगति:",
	        downloadCompleted: "डाउनलोड पूरा हुआ",
	        downloadCompletedToast: "डाउनलोड पूरा हुआ!",
	        reDownload: "फिर से डाउनलोड करें",
	        downloadFailed: "डाउनलोड असफल रहा",
	        downloadFailedToast: "डाउनलोड असफल रहा, कृपया कंसोल जांचें",
	        downloadCanceledToast: "डाउनलोड रद्द कर दिया गया",
	        downloaderTip: "* यदि डाउनलोड असफल हो, मैन्युअली सेव करें: राइट क्लिक -> वीडियो को इस नाम से सेव करें.<br>* यदि फाइल बहुत बड़ी है (200MB से अधिक), मैन्युअल सेव करना सुझाया जाता है."
	      },
	      "ms": {
	        startDownload: "Mula muat turun",
	        cancelDownload: "Batal muat turun",
	        downloadProgress: "Kemajuan muat turun:",
	        downloadCompleted: "Muat turun selesai",
	        downloadCompletedToast: "Muat turun selesai!",
	        reDownload: "Muat turun semula",
	        downloadFailed: "Muat turun gagal",
	        downloadFailedToast: "Muat turun gagal, sila semak konsol",
	        downloadCanceledToast: "Muat turun dibatalkan",
	        downloaderTip: "* Jika muat turun gagal, simpan secara manual: klik kanan -> Simpan video sebagai.<br>* Jika fail terlalu besar (lebih 200MB), simpan secara manual adalah disyorkan."
	      },
	      "zh-CN": {
	        startDownload: "开始下载",
	        cancelDownload: "取消下载",
	        downloadProgress: "下载进度：",
	        downloadCompleted: "下载完成",
	        downloadCompletedToast: "下载完成！",
	        reDownload: "重新下载",
	        downloadFailed: "下载失败",
	        downloadFailedToast: "下载失败，请查看控制台",
	        downloadCanceledToast: "下载已取消",
	        downloaderTip: "* 如果下载失败，请手动保存：鼠标右键 -> 视频另存为。<br>* 如果文件太大(200MB)以上，推荐使用手动保存。"
	      },
	      "zh-TW": {
	        startDownload: "開始下載",
	        cancelDownload: "取消下載",
	        downloadProgress: "下載進度：",
	        downloadCompleted: "下載完成",
	        downloadCompletedToast: "下載完成！",
	        reDownload: "重新下載",
	        downloadFailed: "下載失敗",
	        downloadFailedToast: "下載失敗，請查看控制台",
	        downloadCanceledToast: "下載已取消",
	        downloaderTip: "* 如果下載失敗，請手動儲存：滑鼠右鍵 -> 影片另存為。<br>* 如果檔案太大(200MB)以上，建議使用手動儲存。"
	      }
	    };
	    return langMap[lang] || langMap["en"];
	  },
	  generateCss: function() {
	    if (this.cssInjected) {
	      return;
	    }
	    GM_addStyle(`
			.downloader-gui {
				position: fixed;
				top: 20px;
				right: 20px;
				width: 250px;
				padding: 10px;
				background: rgba(0,0,0,0.8);
				color: #fff;
				font-family: Arial, sans-serif;
				border-radius: 8px;
				z-index: 99999;
				font-size: 15px;
			}
			.downloader-btn {
				width: 100%;
				padding: 6px 0;
				margin-bottom: 6px;
				color: #fff;
				border: none;
				border-radius: 4px;
				cursor: pointer;
			}
			.downloader-download-btn {
				background: #1a73e8;
			}
			.downloader-cancel-btn {
				background: #e53935;
				display: none;
			}
			.downloader-progress-container {
				display: none;
			}
			.downloader-progress-label {
				margin-bottom: 6px;
			}
			.downloader-progress-wrap {
				background: #555;
				height: 10px;
				border-radius: 4px;
				overflow: hidden;
			}
			.downloader-progress-bar {
				width: 0%;
				height: 100%;
				background: #0f0;
			}
			.downloader-progress-text {
				margin-top: 4px;
				font-size: 12px;
			}
			.downloader-tip{
				font-size:11px;
				margin-top: 10px;
			}
			.downloader-toast {
				font-size: 15px;
				position: fixed;
				top: 20px;
				left: 50%;
				transform: translateX(-50%);
				padding: 10px 20px;
				background: rgba(0,0,0,0.8);
				color: #fff;
				border-radius: 6px;
				font-family: Arial, sans-serif;
				z-index: 100000;
				opacity: 0;
				transition: opacity 0.3s ease;
			}
		`);
	    this.cssInjected = true;
	  },
	  generateGui: function(language) {
	    const mountNode = document.body || document.documentElement;
	    if (!mountNode) {
	      return null;
	    }
	    this.generateCss();
	    const gui = document.createElement("div");
	    gui.className = "downloader-gui";
	    gui.innerHTML = `
			<button class="downloader-btn downloader-download-btn" data-role="download-btn">${language.startDownload}</button>
			<button class="downloader-btn downloader-cancel-btn" data-role="cancel-btn">${language.cancelDownload}</button>
			<div class="downloader-progress-container" data-role="progress-container">
				<div class="downloader-progress-label">${language.downloadProgress}</div>
				<div class="downloader-progress-wrap">
					<div class="downloader-progress-bar" data-role="progress-bar"></div>
				</div>
				<div class="downloader-progress-text" data-role="progress-text">0%</div>
			</div>
			<div class="downloader-tip">${language.downloaderTip}</div>
		`;
	    mountNode.appendChild(gui);
	    const downloadBtn = gui.querySelector('[data-role="download-btn"]');
	    const cancelBtn = gui.querySelector('[data-role="cancel-btn"]');
	    const progressContainer = gui.querySelector('[data-role="progress-container"]');
	    const progressBar = gui.querySelector('[data-role="progress-bar"]');
	    const progressText = gui.querySelector('[data-role="progress-text"]');
	    return { downloadBtn, cancelBtn, progressContainer, progressBar, progressText };
	  },
	  showToast: function(message) {
	    const mountNode = document.body || document.documentElement;
	    if (!mountNode) {
	      return;
	    }
	    this.generateCss();
	    const toast = document.createElement("div");
	    toast.className = "downloader-toast";
	    toast.textContent = message;
	    mountNode.appendChild(toast);
	    requestAnimationFrame(() => toast.style.opacity = 1);
	    setTimeout(() => {
	      toast.style.opacity = 0;
	      setTimeout(() => toast.remove(), 300);
	    }, 2e3);
	  },
	  setDownloadingState: function(doms) {
	    const { downloadBtn, cancelBtn, progressContainer, progressBar, progressText } = doms;
	    downloadBtn.style.display = "none";
	    cancelBtn.style.display = "block";
	    progressContainer.style.display = "block";
	    progressBar.style.width = "0%";
	    progressText.textContent = "0%";
	  },
	  setIdleState: function(doms, language) {
	    const { downloadBtn, cancelBtn, progressContainer } = doms;
	    progressContainer.style.display = "none";
	    cancelBtn.style.display = "none";
	    downloadBtn.style.display = "block";
	    downloadBtn.textContent = language.reDownload;
	  },
	  currentRequest: null,
	  addEvent: function(downloadData, doms, language) {
	    const { downloadBtn, cancelBtn, progressContainer, progressBar, progressText } = doms;
	    downloadBtn.addEventListener("click", () => {
	      const onstart = () => {
	        this.setDownloadingState(doms);
	      };
	      const onprogress = (percent, loaded, total) => {
	        progressBar.style.width = percent + "%";
	        progressText.textContent = `${percent}% | ${CommonUtils.formatBytes(loaded)}/${CommonUtils.formatBytes(total)}`;
	      };
	      const onload = () => {
	        this.currentRequest = null;
	        progressBar.style.width = "100%";
	        progressText.textContent = language.downloadCompleted;
	        this.showToast(language.downloadCompletedToast);
	        this.setIdleState(doms, language);
	      };
	      const onerror = (err) => {
	        this.currentRequest = null;
	        progressText.textContent = language.downloadFailed;
	        this.showToast(language.downloadFailedToast);
	        this.setIdleState(doms, language);
	      };
	      this.download(downloadData.url, downloadData.filename, onstart, onprogress, onload, onerror);
	    });
	    cancelBtn.addEventListener("click", () => {
	      if (this.currentRequest) {
	        this.currentRequest.abort();
	        this.currentRequest = null;
	        this.showToast(language.downloadCanceledToast);
	        this.setIdleState(doms, language);
	      }
	    });
	  },
	  download: function(url, filename, onstart, onprogress, onload, onerror) {
	    onstart();
	    this.currentRequest = GM_xmlhttpRequest({
	      method: "GET",
	      url,
	      responseType: "blob",
	      onprogress: function(event) {
	        if (event.lengthComputable) {
	          const percent = (event.loaded / event.total * 100).toFixed(2);
	          onprogress(percent, event.loaded, event.total);
	        }
	      },
	      onload: function(response) {
	        if (response.status < 200 || response.status >= 300 || !response.response) {
	          onerror(new Error(`Request failed with status ${response.status}`));
	          return;
	        }
	        const blob = response.response;
	        const a = document.createElement("a");
	        const objectUrl = URL.createObjectURL(blob);
	        a.href = objectUrl;
	        a.download = filename;
	        document.body.appendChild(a);
	        a.click();
	        a.remove();
	        setTimeout(() => URL.revokeObjectURL(objectUrl), 1e3);
	        onload();
	      },
	      onerror: function(err) {
	        onerror(err);
	      },
	      onabort: function() {
	        onerror(new Error("Request aborted"));
	      },
	      ontimeout: function() {
	        onerror(new Error("Request timeout"));
	      }
	    });
	  },
	  getFileExtension: function(url) {
	    try {
	      const videoSource = document.querySelector("video source");
	      const imageSource = document.querySelector("img");
	      let type = "";
	      if (typeof videoSource === "string" && videoSource) {
	        url = videoSource;
	      } else if (videoSource instanceof HTMLSourceElement && (videoSource.src || videoSource.type)) {
	        url = videoSource.src || "";
	        type = videoSource.type || "";
	      }
	      if (!(videoSource instanceof HTMLSourceElement) && !videoSource && imageSource) {
	        url = String(url || "");
	      }
	      const typeMap = {
	        "audio/mpeg": "mp3",
	        "audio/mp4": "mp4",
	        "audio/ogg": "ogg",
	        "audio/wav": "wav",
	        "audio/webm": "webm",
	        "audio/aac": "aac",
	        "audio/flac": "flac",
	        "audio/x-wav": "wav",
	        "audio/x-ms-wma": "wma",
	        "video/mp4": "mp4",
	        "video/webm": "webm",
	        "video/ogg": "ogv",
	        "video/quicktime": "mov",
	        "video/x-msvideo": "avi",
	        "video/x-ms-wmv": "wmv",
	        "video/mpeg": "mpeg",
	        "video/3gpp": "3gp",
	        "image/jpeg": "jpg",
	        "image/jpg": "jpg",
	        "image/png": "png",
	        "image/gif": "gif",
	        "image/webp": "webp",
	        "image/svg+xml": "svg",
	        "image/bmp": "bmp",
	        "image/tiff": "tiff",
	        "image/x-icon": "ico"
	      };
	      const normalizedType = String(type).split(";")[0].trim().toLowerCase();
	      if (normalizedType && typeMap[normalizedType]) {
	        return typeMap[normalizedType];
	      }
	      if (!url) {
	        return null;
	      }
	      const cleanUrl = String(url).split("?")[0].split("#")[0];
	      const fileName = cleanUrl.split("/").pop();
	      if (!fileName) {
	        return null;
	      }
	      const match = fileName.match(/\.([a-zA-Z0-9]+)$/);
	      return match ? match[1].toLowerCase() : null;
	    } catch (error) {
	    }
	    return null;
	  },
	  generateFilename: function(url) {
	    let ext = "";
	    try {
	      const parsedUrl = new URL(String(url));
	      ext = parsedUrl.searchParams.get("____ext_") || "";
	    } catch (err) {
	      const match = String(url).match(/[?&]____ext_=([^&#]*)/);
	      ext = match ? decodeURIComponent(match[1]) : "";
	    }
	    ext = String(ext).trim().toLowerCase().replace(/^\./, "");
	    if (!ext || ext === "unknown") {
	      ext = this.getFileExtension(url);
	    }
	    ext = String(ext || "").trim().toLowerCase().replace(/^\./, "").replace(/[^a-z0-9]/g, "");
	    if (!ext || ext === "unknown") {
	      ext = "mp4";
	    }
	    return `${Date.now()}.${ext}`;
	  },
	  start: function() {
	    if (!this.isRun()) {
	      return;
	    }
	    const url = window.location.href;
	    const downloadData = {
	      filename: this.generateFilename(url),
	      url
	    };
	    const language = this.getLanguage();
	    const doms = this.generateGui(language);
	    if (!doms) {
	      return;
	    }
	    this.addEvent(downloadData, doms, language);
	  }
	};

	const TedDownloader = {
	  createDownloadButtonClass: function() {
	    return "sc-download-" + Math.floor(1e5 + Math.random() * 9e5);
	  },
	  injectStyle: function(buttonClass) {
	    GM_addStyle(`
			.${buttonClass}{
				cursor:pointer;
				justify-content:center;
				align-items:center;
				width:40px;
				height:40px;
				z-index:999999;
                position:relative;
				border-radius:50%;
				display:flex;
			}
			.${buttonClass}::before {
				content: "";
				position: absolute;
				inset: 0;
				border-radius: inherit;
				padding: 2px; 
				background: linear-gradient(90deg,red, orange, yellow, green, cyan, blue, violet, red);
				background-size: 200% 200%;
				opacity: 0;
				transition: opacity .25s;
				-webkit-mask:
				linear-gradient(#000 0 0) content-box,
				linear-gradient(#000 0 0);
				-webkit-mask-composite: xor;
				mask-composite: exclude;
			}
			.${buttonClass}:hover::before {
				opacity: 1;
				animation: rainbowMove 3s linear infinite;
			}
			@keyframes rainbowMove {
				0%   { background-position: 0% 50%; }
				100% { background-position: 200% 50%; }
			}
		`);
	  },
	  createDownloadButton: function(buttonClass) {
	    const downloadElement = document.createElement("div");
	    downloadElement.setAttribute("x-add", "true");
	    downloadElement.classList.add(buttonClass);
	    downloadElement.style.cursor = "pointer";
	    downloadElement.appendChild(CommonUtils.genrateDownloadSvg("#000"));
	    downloadElement.addEventListener("click", () => {
	      const url = "https://www.tool77.com/" + CommonUtils.getSupportedLang() + "/v/downloader?url=" + encodeURIComponent(window.location.href);
	      CommonUtils.openInTab(url);
	    });
	    return downloadElement;
	  },
	  isTalkPage: function() {
	    return /www\.ted\.com\/talks\//.test(window.location.href);
	  },
	  injectDownloaderIfNeeded: function(buttonClass) {
	    if (!this.isTalkPage()) {
	      return;
	    }
	    if (document.querySelector("." + buttonClass)) {
	      return;
	    }
	    const transcript = document.querySelector("#talk-title");
	    const actionContainer = transcript?.parentNode?.querySelector(".items-center");
	    if (!actionContainer) {
	      return;
	    }
	    actionContainer.appendChild(this.createDownloadButton(buttonClass));
	  },
	  setupPageObserver: function(buttonClass) {
	    let rafId = null;
	    const scheduleInject = () => {
	      if (rafId !== null) {
	        return;
	      }
	      rafId = requestAnimationFrame(() => {
	        rafId = null;
	        this.injectDownloaderIfNeeded(buttonClass);
	      });
	    };
	    const observer = new MutationObserver(() => {
	      scheduleInject();
	    });
	    observer.observe(document.documentElement, { childList: true, subtree: true });
	    CommonUtils.onLocationChange(scheduleInject);
	    scheduleInject();
	  },
	  generateHtml: function() {
	    const buttonClass = this.createDownloadButtonClass();
	    this.injectStyle(buttonClass);
	    this.setupPageObserver(buttonClass);
	  },
	  start: function() {
	    const isRun = /ted\.com/.test(window.location.host);
	    if (isRun) {
	      this.generateHtml();
	    }
	  }
	};

	const FacebookDownloader = {
	  getPlayUrl: function(target) {
	    const clean = (url) => String(url).split("&")[0];
	    const extractId = (url) => String(url).match(/(?:v=|\/videos\/|\/reel\/|\/reels\/)(\d+)/)?.[1];
	    const toReelUrl = (id2) => "https://www.facebook.com/reel/" + id2;
	    const href = window.location.href;
	    const id = extractId(href);
	    if (id) {
	      return toReelUrl(id);
	    }
	    return clean(href);
	  },
	  run: function() {
	    const downloadHud = DownloadHud.mountVideoHoverDownload({
	      buttonEdgeOffset: 10,
	      getDownloadUrl: (target) => this.getPlayUrl(target)
	    });
	    setInterval(() => {
	      if (/\.facebook\.com\/(reel|reels|videos)\/.*?/.test(window.location.href)) {
	        downloadHud.enable();
	      } else {
	        downloadHud.disable();
	      }
	    }, 700);
	  },
	  start: function() {
	    if (window.__SNAPWC_ACTIVE__) { return; }
	    const isRun = /facebook\.com/.test(window.location.host);
	    if (isRun) {
	      this.run();
	    }
	  }
	};

	const PinterestDownloader = {
	  getPlayUrl: function(target) {
	    const aElement = target.closest('a[href*="/pin/"]');
	    if (aElement) {
	      return aElement.href;
	    }
	    return window.location.href;
	  },
	  run: function() {
	    DownloadHud.mountVideoHoverDownload({
	      getDownloadUrl: (target) => this.getPlayUrl(target)
	    });
	  },
	  start: function() {
	    const isRun = /pinterest\.com/.test(window.location.host);
	    if (isRun) {
	      this.run();
	    }
	  }
	};

	const SnapchatDownloader = {
	  getPlayUrl: async function(target) {
	    return window.location.href;
	  },
	  run: function() {
	    const downloadHud = DownloadHud.mountVideoHoverDownload({
	      getDownloadUrl: (target) => this.getPlayUrl(target)
	    });
	    const patterns = [
	      /^https:\/\/www\.snapchat\.com\/@[^/]+\/[^/?]+(?:\?.*)?$/i,
	      /^https:\/\/www\.snapchat\.com\/(?:@[^/]+\/)?spotlight\/[^/?]+(?:\?.*)?$/i,
	      /^https:\/\/www\.snapchat\.com\/spotlight\/[^/]+(?:\?.*)?$/i,
	      /^https:\/\/www\.snapchat\.com\/p\/[^/]+\/[^/?]+(?:\?.*)?$/i
	    ];
	    const isSnapchatUrl = (url) => patterns.some((re) => re.test(url));
	    const updateHud = () => {
	      if (isSnapchatUrl(window.location.href)) {
	        downloadHud.enable();
	      } else {
	        downloadHud.disable();
	      }
	    };
	    CommonUtils.onLocationChange(updateHud);
	    updateHud();
	  },
	  start: function() {
	    const isRun = /snapchat\.com/.test(window.location.host);
	    if (isRun) {
	      this.run();
	    }
	  }
	};

	const SpotifyDownloader = {
	  _debounceTimer: null,
	  _playerAnchorPollTimer: null,
	  _pendingPlayerAnchor: null,
	  extractTrackIds: function() {
	    const ids = /* @__PURE__ */ new Set();
	    document.querySelectorAll("aside a[href]").forEach((link) => {
	      const href = link.getAttribute("href");
	      if (!href) {
	        return;
	      }
	      const uriMatch = href.match(/spotify:track:([a-zA-Z0-9]+)/);
	      const webMatch = href.match(/track\/([a-zA-Z0-9]+)/);
	      if (uriMatch) {
	        ids.add(uriMatch[1]);
	      }
	      if (webMatch) {
	        ids.add(webMatch[1]);
	      }
	    });
	    return [...ids];
	  },
	  buildDownloadUrl: function(trackId) {
	    return `https://www.spotmelo.com/en?s=80&url=` + encodeURIComponent(`https://open.spotify.com/track/${trackId}`);
	  },
	  createDownloadSvg: function(color = "#1ed760", size = 20) {
	    const svgNS = "http://www.w3.org/2000/svg";
	    const svg = document.createElementNS(svgNS, "svg");
	    svg.setAttribute("class", "icon");
	    svg.setAttribute("viewBox", "0 0 1045 1024");
	    svg.setAttribute("xmlns", svgNS);
	    svg.setAttribute("width", String(size));
	    svg.setAttribute("height", String(size));
	    [
	      "M503.806 583.233c2.47 3.347 5.795 5.422 9.469 5.422s6.998-2.075 9.469-5.422l198.018-268.933c1.328-1.81 1.849-4.715 1.142-7.332-0.731-2.595-2.454-4.194-4.279-4.194h-128.113v-273.353c0-5.11-1.351-10.221-4.047-14.059-2.702-3.922-6.252-5.881-9.787-5.881h-124.78c-3.534 0-7.084 1.949-9.787 5.881-2.704 3.844-4.047 8.956-4.047 14.059v273.353h-128.121c-1.825 0-3.55 1.6-4.279 4.194-0.706 2.618-0.208 5.508 1.142 7.332l198.002 268.933z",
	      "M881.309 622.062l-119.507-82.941h-74.672l125.271 101.382-137.726-1.804c-3.992 0-9.729 3.849-11.538 7.051l-38.258 92.528h-224.016l-38.258-92.528c-1.793-3.201-7.531-7.051-11.539-7.051h-136.904l124.469-99.578h-74.705l-119.49 82.941c-18.657 11.196-29.868 36.961-24.864 57.311l22.155 121.494c5.036 20.335 27.247 36.962 49.375 36.962h643.554c22.112 0 44.34-16.627 49.375-36.962l22.128-121.494c5.020-20.35-6.175-46.117-24.848-57.311v0 0z"
	    ].forEach((d) => {
	      const path = document.createElementNS(svgNS, "path");
	      path.setAttribute("d", d);
	      path.setAttribute("fill", color);
	      svg.appendChild(path);
	    });
	    return svg;
	  },
	  createDownloadButton: function(sourceButton, removeAttributes = false, svgSize = 20, onClick) {
	    const button = sourceButton.cloneNode(false);
	    if (removeAttributes) {
	      const className = button.getAttribute("class");
	      [...button.attributes].forEach((attr) => {
	        button.removeAttribute(attr.name);
	      });
	      if (className) {
	        button.setAttribute("class", className);
	      }
	    }
	    button.style.cursor = "pointer";
	    button.setAttribute("userscript-v", "true");
	    button.appendChild(this.createDownloadSvg("#1ed760", svgSize));
	    button.addEventListener("click", onClick);
	    return button;
	  },
	  isVisible: function(el) {
	    if (!el?.isConnected) {
	      return false;
	    }
	    const { width, height } = el.getBoundingClientRect();
	    if (width === 0 || height === 0) {
	      return false;
	    }
	    const style = getComputedStyle(el);
	    return style.display !== "none" && style.visibility !== "hidden";
	  },
	  findPlayerAnchor: function() {
	    const selectors = [
	      '[data-testid="fullscreen-mode-button"]',
	      '[data-testid="pip-toggle-button"]'
	    ];
	    for (const selector of selectors) {
	      const anchor = document.querySelector(selector);
	      if (anchor && this.isVisible(anchor)) {
	        return anchor;
	      }
	    }
	    return null;
	  },
	  stopPlayerAnchorPoll: function() {
	    if (!this._playerAnchorPollTimer) {
	      return;
	    }
	    clearTimeout(this._playerAnchorPollTimer);
	    this._playerAnchorPollTimer = null;
	  },
	  getPlayerAnchor: function() {
	    const pollMs = 500;
	    const timeoutMs = 1e4;
	    const anchor = this.findPlayerAnchor();
	    if (anchor) {
	      return Promise.resolve(anchor);
	    }
	    if (this._pendingPlayerAnchor) {
	      return this._pendingPlayerAnchor;
	    }
	    this._pendingPlayerAnchor = new Promise((resolve) => {
	      let elapsed = 0;
	      const poll = () => {
	        this._playerAnchorPollTimer = null;
	        const found = this.findPlayerAnchor();
	        if (found) {
	          this._pendingPlayerAnchor = null;
	          resolve(found);
	          return;
	        }
	        elapsed += pollMs;
	        if (elapsed >= timeoutMs) {
	          this._pendingPlayerAnchor = null;
	          resolve(null);
	          return;
	        }
	        this._playerAnchorPollTimer = setTimeout(poll, pollMs);
	      };
	      this.stopPlayerAnchorPoll();
	      this._playerAnchorPollTimer = setTimeout(poll, pollMs);
	    });
	    return this._pendingPlayerAnchor;
	  },
	  injectPlayer: async function() {
	    const anchor = await this.getPlayerAnchor();
	    if (!anchor?.parentElement) {
	      return;
	    }
	    if (anchor.parentElement.querySelector('button[userscript-v="true"]')) {
	      return;
	    }
	    const button = this.createDownloadButton(anchor, true, 30, () => {
	      const ids = this.extractTrackIds();
	      const trackId = ids.length ? ids[0] : null;
	      if (!trackId) {
	        return;
	      }
	      CommonUtils.openInTab(this.buildDownloadUrl(trackId));
	    });
	    anchor.parentElement.insertBefore(button, anchor.parentElement.firstChild);
	    this.stopPlayerAnchorPoll();
	  },
	  extractTrackIdFromElement: function(el) {
	    const scope = el.closest('[role="row"]') || el;
	    for (const link of scope.querySelectorAll("a[href]")) {
	      const href = link.getAttribute("href");
	      if (!href) {
	        continue;
	      }
	      const uriMatch = href.match(/spotify:track:([a-zA-Z0-9]+)/);
	      if (uriMatch) {
	        return uriMatch[1];
	      }
	      const webMatch = href.match(/track\/([a-zA-Z0-9]+)/);
	      if (webMatch) {
	        return webMatch[1];
	      }
	    }
	    return null;
	  },
	  injectTracklist: function() {
	    document.querySelectorAll('[data-testid="tracklist-row"]:not([track-userscript-v="true"])').forEach((tracklist) => {
	      tracklist.setAttribute("track-userscript-v", "true");
	      const gridcells = tracklist.querySelectorAll('[role="gridcell"]');
	      const gridcell = gridcells[gridcells.length - 1];
	      if (!gridcell) {
	        return;
	      }
	      const sourceButton = gridcell.querySelector("button");
	      if (!sourceButton) {
	        return;
	      }
	      const button = this.createDownloadButton(sourceButton, false, 18, (e) => {
	        e.stopPropagation();
	        e.preventDefault();
	        const trackId = this.extractTrackIdFromElement(gridcell);
	        if (!trackId) {
	          return;
	        }
	        CommonUtils.openInTab(this.buildDownloadUrl(trackId));
	      });
	      gridcell.insertBefore(button, gridcell.firstChild);
	    });
	  },
	  scheduleInject: function() {
	    clearTimeout(this._debounceTimer);
	    this._debounceTimer = setTimeout(() => {
	      this.injectPlayer();
	      this.injectTracklist();
	    }, 300);
	  },
	  start: function() {
	    const isRun = /spotify\.com/.test(window.location.host);
	    if (isRun) {
	      new MutationObserver(() => {
	        this.scheduleInject();
	      }).observe(document.body, {
	        childList: true,
	        subtree: true
	      });
	      this.scheduleInject();
	    }
	  }
	};

	[
	  YouTubeDownloader,
	  TiktokDownloader,
	  ThreadsDownloader,
	  TwitterDownloader,
	  InstagramDownloader,
	  DouyinDownloader,
	  XiaoHongShuDownloader,
	  Downloader,
	  TedDownloader,
	  FacebookDownloader,
	  PinterestDownloader,
	  SnapchatDownloader,
	  SpotifyDownloader
	].forEach((m) => m.start());

}());

(function () {
  'use strict';
  // ============ [MERGED] SnapWC 引擎（来自 classccai 2026 版，页面内 API 解析） ============
  function initSnapwc() {
    "use strict";

    // ============================================================
    // All-in-One Video Downloader (2026 Edition)
    // Direct in-page video parsing via SnapWC API (RSA+AES Encrypted)
    // Supported: YouTube, TikTok, X(Twitter), Instagram, Facebook
    // ============================================================

    var host = window.location.hostname;
    var platform = "youtube";

    if (/x\.com|twitter\.com/i.test(host)) platform = "twitter";
    if (/tiktok\.com/i.test(host)) platform = "tiktok";
    if (/instagram\.com/i.test(host)) platform = "instagram";
    if (/facebook\.com/i.test(host)) platform = "facebook";

    if (/tenzaa\.com|snapwc\.com/i.test(host)) return;

    // ------------------------------------------------------------
    // 1. STYLES (Floating Button + Modern Glassmorphism Modal)
    // ------------------------------------------------------------
    var styles = `
        #tenzaa-aio-btn {
            position: fixed;
            z-index: 2147483640 !important;
            background: rgba(20, 20, 20, 0.88);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            color: #fff;
            border: 1px solid rgba(255, 255, 255, 0.22);
            width: 42px;
            height: 42px;
            border-radius: 50%;
            display: none;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background .2s, transform .15s, box-shadow .2s;
            pointer-events: none !important;
            box-shadow: 0 4px 16px rgba(0, 0, 0, .55);
            font-size: 16px;
        }
        #tenzaa-aio-btn.tenzaa-hover {
            background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
            transform: scale(1.1);
            border-color: rgba(255, 255, 255, 0.5);
            box-shadow: 0 6px 20px rgba(239, 68, 68, 0.6);
        }
        #tenzaa-aio-btn svg { fill: currentColor; width: 22px; height: 22px; pointer-events: none; }

        #tenzaa-tip {
            position: fixed;
            z-index: 2147483639 !important;
            background: rgba(15, 23, 42, 0.95);
            color: #fff;
            padding: 6px 12px;
            border-radius: 8px;
            font: 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            pointer-events: none;
            display: none;
            white-space: nowrap;
            box-shadow: 0 4px 12px rgba(0,0,0,0.4);
            border: 1px solid rgba(255,255,255,0.1);
        }

        /* SnapWC Downloader Modal */
        #snapwc-overlay {
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(0, 0, 0, 0.65);
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            z-index: 2147483645 !important;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.25s ease;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        }
        #snapwc-overlay.active {
            opacity: 1;
            pointer-events: auto;
        }
        #snapwc-modal {
            background: #0f172a;
            color: #f1f5f9;
            width: 92%;
            max-width: 520px;
            max-height: 85vh;
            border-radius: 18px;
            border: 1px solid rgba(255, 255, 255, 0.12);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.05);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            transform: scale(0.95) translateY(10px);
            transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        #snapwc-overlay.active #snapwc-modal {
            transform: scale(1) translateY(0);
        }
        .snapwc-header {
            padding: 16px 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            background: rgba(15, 23, 42, 0.8);
        }
        .snapwc-brand {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 15px;
            font-weight: 700;
            color: #fff;
        }
        .snapwc-close-btn {
            background: rgba(255, 255, 255, 0.08);
            border: none;
            color: #94a3b8;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
            transition: background 0.2s, color 0.2s;
        }
        .snapwc-close-btn:hover {
            background: rgba(239, 68, 68, 0.2);
            color: #ef4444;
        }
        .snapwc-body {
            padding: 20px;
            overflow-y: auto;
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 16px;
        }
        .snapwc-body::-webkit-scrollbar { width: 5px; }
        .snapwc-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }

        /* Status Spinner */
        .snapwc-loading {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 40px 20px;
            gap: 16px;
            text-align: center;
        }
        .snapwc-spinner {
            width: 44px;
            height: 44px;
            border: 3px solid rgba(59, 130, 246, 0.2);
            border-top-color: #3b82f6;
            border-radius: 50%;
            animation: snapwc-spin 0.8s linear infinite;
        }
        @keyframes snapwc-spin { to { transform: rotate(360deg); } }
        .snapwc-loading-text { font-size: 14px; color: #94a3b8; }

        /* Video Info Header */
        .snapwc-video-info {
            display: flex;
            gap: 14px;
            background: rgba(30, 41, 59, 0.5);
            padding: 12px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.06);
        }
        .snapwc-thumb {
            width: 120px;
            height: 68px;
            object-fit: cover;
            border-radius: 8px;
            background: #020617;
            flex-shrink: 0;
        }
        .snapwc-meta {
            display: flex;
            flex-direction: column;
            justify-content: center;
            overflow: hidden;
        }
        .snapwc-title {
            font-size: 13px;
            font-weight: 600;
            color: #f8fafc;
            line-height: 1.4;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }

        /* Section Lists */
        .snapwc-section-title {
            font-size: 12px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #94a3b8;
            margin-bottom: 8px;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .snapwc-list {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        .snapwc-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px 14px;
            background: rgba(30, 41, 59, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 10px;
            transition: background 0.2s, border-color 0.2s;
        }
        .snapwc-item:hover {
            background: rgba(51, 65, 85, 0.8);
            border-color: rgba(59, 130, 246, 0.4);
        }
        .snapwc-item-info {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .snapwc-badge {
            font-size: 11px;
            font-weight: 700;
            padding: 2px 7px;
            border-radius: 5px;
            background: rgba(59, 130, 246, 0.2);
            color: #60a5fa;
            border: 1px solid rgba(59, 130, 246, 0.3);
        }
        .snapwc-badge.green {
            background: rgba(16, 185, 129, 0.2);
            color: #34d399;
            border-color: rgba(16, 185, 129, 0.3);
        }
        .snapwc-badge.orange {
            background: rgba(245, 158, 11, 0.2);
            color: #fbbf24;
            border-color: rgba(245, 158, 11, 0.3);
        }
        .snapwc-size { font-size: 12px; color: #64748b; }
        .snapwc-actions {
            display: flex;
            gap: 8px;
        }
        .snapwc-btn-dl {
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
            color: #fff;
            border: none;
            padding: 6px 14px;
            border-radius: 7px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            transition: opacity 0.2s, transform 0.1s;
        }
        .snapwc-btn-dl:hover {
            opacity: 0.92;
            transform: translateY(-1px);
        }
        .snapwc-btn-copy {
            background: rgba(255, 255, 255, 0.08);
            color: #cbd5e1;
            border: 1px solid rgba(255, 255, 255, 0.12);
            padding: 6px 10px;
            border-radius: 7px;
            font-size: 12px;
            cursor: pointer;
            transition: background 0.2s, color 0.2s;
        }
        .snapwc-btn-copy:hover {
            background: rgba(255, 255, 255, 0.15);
            color: #fff;
        }

        /* Captcha Card */
        .snapwc-captcha-box {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 14px;
            padding: 24px;
            background: rgba(30, 41, 59, 0.6);
            border-radius: 14px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            text-align: center;
        }
        .snapwc-captcha-title { font-size: 15px; font-weight: 700; color: #f8fafc; }
        .snapwc-captcha-desc { font-size: 12px; color: #94a3b8; }
        .snapwc-captcha-row {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .snapwc-captcha-img {
            height: 48px;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            cursor: pointer;
        }
        .snapwc-captcha-input {
            width: 130px;
            height: 44px;
            background: rgba(15, 23, 42, 0.9);
            border: 1px solid rgba(59, 130, 246, 0.5);
            border-radius: 8px;
            color: #fff;
            font-size: 18px;
            font-weight: 700;
            text-align: center;
            letter-spacing: 4px;
            text-transform: uppercase;
            outline: none;
        }
        .snapwc-captcha-input:focus {
            border-color: #3b82f6;
            box-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
        }
        .snapwc-captcha-btn {
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            color: #fff;
            border: none;
            padding: 10px 24px;
            border-radius: 8px;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            transition: opacity 0.2s;
        }
        .snapwc-captcha-btn:hover { opacity: 0.9; }
        .snapwc-captcha-err { color: #f87171; font-size: 12px; min-height: 16px; }

        /* Error Box */
        .snapwc-err-box {
            padding: 24px;
            text-align: center;
            color: #f87171;
            font-size: 13px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
        }
    `;

    if (typeof GM_addStyle !== "undefined") {
        GM_addStyle(styles);
    } else {
        var s = document.createElement("style");
        s.textContent = styles;
        document.head.appendChild(s);
    }

    // ------------------------------------------------------------
    // 2. DOM ELEMENTS (Button, Tooltip, Overlay Modal)
    // ------------------------------------------------------------
    var btn = document.createElement("div");
    btn.id = "tenzaa-aio-btn";
    var svgNs = "http://www.w3.org/2000/svg";
    var svgIcon = document.createElementNS(svgNs, "svg");
    svgIcon.setAttribute("viewBox", "0 0 24 24");
    var path = document.createElementNS(svgNs, "path");
    path.setAttribute("d", "M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z");
    svgIcon.appendChild(path);
    btn.appendChild(svgIcon);
    document.body.appendChild(btn);

    var tip = document.createElement("div");
    tip.id = "tenzaa-tip";
    tip.textContent = "⚡ SnapWC 解析下载";
    document.body.appendChild(tip);

    // Modal Overlay
    var overlay = document.createElement("div");
    overlay.id = "snapwc-overlay";
    overlay.innerHTML = `
        <div id="snapwc-modal">
            <div class="snapwc-header">
                <div class="snapwc-brand">
                    <span>⚡</span>
                    <span>SnapWC 极速视频解析下载</span>
                </div>
                <button class="snapwc-close-btn" id="snapwc-close">&times;</button>
            </div>
            <div class="snapwc-body" id="snapwc-body"></div>
        </div>
    `;
    document.body.appendChild(overlay);

    var modalBody = document.getElementById("snapwc-body");
    var closeBtn = document.getElementById("snapwc-close");

    function closeModal() {
        overlay.classList.remove("active");
    }
    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", function (e) {
        if (e.target === overlay) closeModal();
    });

    // ------------------------------------------------------------
    // 3. CRYPTO & API ENGINE (RSA-2048 + AES-256-CBC)
    // ------------------------------------------------------------
    var SERVER_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvDU+dR2bSews55172x4L
s/ja+Dxt9ViZcj/nY0YodYo7l4jEKtEiCNV28lpFj3CkP4HKRCjL/jYkQNKGPwVg
gUCGr/jBF1FpDLsqa0kg+dtfkm5Xm9QAyMBeG/jPdl5BEPOVh33A1UkPO/Xw6kSH
rfghOUwBMzRBtXeYuJiYs5sKrf+Wy5sv708TI6G4hAPJG/69W4NNFJi/ipBNxntG
dAoUHpEy4iYsvBgiccE7U0MBDnSHSqBBtIdMMFRHARn/tc+jXaadS0a4YmhTygiN
eAJU4QuqAE25CsvkzIYIVEmlRXVcC0afw76XcwDpKBMVR5bEPzd3tMEfA+R34L1D
fQIDAQAB
-----END PUBLIC KEY-----`;

    var clientPrivateKey = null;
    var clientPublicKey = null;

    function ensureClientKeyPair() {
        if (clientPrivateKey && clientPublicKey) return;
        var rsa = new JSEncrypt({ default_key_size: 512 });
        rsa.getKey();
        clientPrivateKey = rsa.getPrivateKey();
        clientPublicKey = rsa.getPublicKey();
    }

    function encryptRequest(data) {
        ensureClientKeyPair();
        var randomKeyStr = CryptoJS.lib.WordArray.random(16).toString();
        var aesKey = CryptoJS.SHA256(randomKeyStr);
        var iv = CryptoJS.lib.WordArray.random(16);
        var jsonStr = JSON.stringify(data);
        var encrypted = CryptoJS.AES.encrypt(jsonStr, aesKey, {
            iv: iv,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
        });
        var combined = iv.concat(encrypted.ciphertext);
        var encrypted_data = CryptoJS.enc.Base64.stringify(combined);

        var serverRsa = new JSEncrypt();
        serverRsa.setPublicKey(SERVER_PUBLIC_KEY);
        var encrypted_key = serverRsa.encrypt(randomKeyStr);

        return {
            encrypted_key: encrypted_key,
            encrypted_data: encrypted_data,
            client_public_key: clientPublicKey
        };
    }

    function decryptResponse(resp) {
        var clientRsa = new JSEncrypt();
        clientRsa.setPrivateKey(clientPrivateKey);
        var randomKeyStr = clientRsa.decrypt(resp.encrypted_key);
        if (!randomKeyStr) throw new Error("解密 AES 密钥失败");

        var aesKey = CryptoJS.SHA256(randomKeyStr);
        var parsed = CryptoJS.enc.Base64.parse(resp.encrypted_data);
        var iv = CryptoJS.lib.WordArray.create(parsed.words.slice(0, 4));
        var ciphertext = CryptoJS.lib.WordArray.create(parsed.words.slice(4));
        var decrypted = CryptoJS.AES.decrypt({ ciphertext: ciphertext }, aesKey, {
            iv: iv,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
        });
        var utf8Str = decrypted.toString(CryptoJS.enc.Utf8);
        return JSON.parse(utf8Str);
    }

    // Session Cookie Persistence for Captcha & Authentication
    var savedSessionCookie = "";

    // Wrap GM_xmlhttpRequest into Promise
    function apiFetch(endpoint, data, skipEncryption) {
        return new Promise(function (resolve, reject) {
            var url = "https://api.snapwc.com" + endpoint;
            var bodyPayload = skipEncryption ? JSON.stringify(data) : JSON.stringify(encryptRequest(data));

            var reqHeaders = {
                "Content-Type": "application/json",
                "X-Locale": "zh-CN",
                "Origin": "https://snapwc.com",
                "Referer": "https://snapwc.com/"
            };
            if (savedSessionCookie) {
                reqHeaders["Cookie"] = savedSessionCookie;
            }

            GM_xmlhttpRequest({
                method: "POST",
                url: url,
                headers: reqHeaders,
                data: bodyPayload,
                withCredentials: true,
                timeout: 30000,
                onload: function (res) {
                    // Extract and persist session cookie from Set-Cookie header if present
                    if (res.responseHeaders) {
                        var cookieMatch = res.responseHeaders.match(/APP_SESSION_ID=([^;\r\n]+)/i);
                        if (cookieMatch) {
                            savedSessionCookie = "APP_SESSION_ID=" + cookieMatch[1].trim();
                        }
                    }

                    if (res.status >= 200 && res.status < 300) {
                        try {
                            var json = JSON.parse(res.responseText);
                            if (skipEncryption) {
                                resolve(json);
                            } else {
                                if (json.encrypted_key && json.encrypted_data) {
                                    resolve(decryptResponse(json));
                                } else {
                                    resolve(json);
                                }
                            }
                        } catch (e) {
                            reject(new Error("解析响应失败: " + e.message));
                        }
                    } else if (res.status === 422) {
                        reject(new Error("CAPTCHA_REQUIRED"));
                    } else {
                        reject(new Error("HTTP " + res.status + ": " + res.responseText));
                    }
                },
                onerror: function (err) {
                    reject(new Error("网络请求失败，请检查网络连接"));
                },
                ontimeout: function () {
                    reject(new Error("请求超时，请重试"));
                }
            });
        });
    }

    // ------------------------------------------------------------
    // 4. PARSE & CAPTCHA WORKFLOW
    // ------------------------------------------------------------
    function formatSize(bytes) {
        if (!bytes) return "";
        var mb = bytes / 1024 / 1024;
        return mb >= 1000 ? (mb / 1024).toFixed(1) + " GB" : mb.toFixed(1) + " MB";
    }

    function renderLoading(msg) {
        modalBody.innerHTML = `
            <div class="snapwc-loading">
                <div class="snapwc-spinner"></div>
                <div class="snapwc-loading-text">${msg || "正在通过 SnapWC 智能解析视频..."}</div>
            </div>
        `;
    }

    function renderError(errText, retryUrl) {
        modalBody.innerHTML = `
            <div class="snapwc-err-box">
                <div style="font-size: 32px;">⚠️</div>
                <div>${errText}</div>
                ${retryUrl ? '<button class="snapwc-captcha-btn" id="snapwc-retry-btn">重新解析</button>' : ''}
            </div>
        `;
        if (retryUrl) {
            document.getElementById("snapwc-retry-btn")?.addEventListener("click", function () {
                startParseFlow(retryUrl);
            });
        }
    }

    function renderCaptcha(targetUrl, captchaData) {
        modalBody.innerHTML = `
            <div class="snapwc-captcha-box">
                <div class="snapwc-captcha-title">🔒 安全人机验证</div>
                <div class="snapwc-captcha-desc">SnapWC 请求频率保护，请输入图形验证码后自动继续</div>
                <div class="snapwc-captcha-row">
                    <img class="snapwc-captcha-img" id="snapwc-cimg" src="${captchaData.captcha_image}" title="点击刷新验证码" alt="验证码" />
                    <input type="text" class="snapwc-captcha-input" id="snapwc-cinput" maxlength="6" autocomplete="off" placeholder="CODE" autofocus />
                </div>
                <div class="snapwc-captcha-err" id="snapwc-cerr"></div>
                <button class="snapwc-captcha-btn" id="snapwc-cbtn">验证并获取下载链接</button>
            </div>
        `;

        var cimg = document.getElementById("snapwc-cimg");
        var cinput = document.getElementById("snapwc-cinput");
        var cbtn = document.getElementById("snapwc-cbtn");
        var cerr = document.getElementById("snapwc-cerr");
        var currentToken = captchaData.captcha_token;

        setTimeout(function () { cinput.focus(); }, 100);

        async function refreshCaptcha() {
            cimg.style.opacity = "0.5";
            try {
                var fresh = await apiFetch("/api.captcha/generate", {}, true);
                if (fresh.captcha_image && fresh.captcha_token) {
                    cimg.src = fresh.captcha_image;
                    currentToken = fresh.captcha_token;
                    cinput.value = "";
                    cinput.focus();
                }
            } catch (e) {
                cerr.textContent = "刷新验证码失败: " + e.message;
            } finally {
                cimg.style.opacity = "1";
            }
        }

        cimg.addEventListener("click", refreshCaptcha);

        async function doVerify() {
            var code = cinput.value.trim().toUpperCase();
            if (!code) {
                cerr.textContent = "请输入验证码";
                cinput.focus();
                return;
            }
            cbtn.disabled = true;
            cbtn.textContent = "正在验证...";
            cerr.textContent = "";

            try {
                var verifyRes = await apiFetch("/api.captcha/verify", {
                    captcha_token: currentToken,
                    captcha_code: code,
                    scenario: "parser",
                    data: { url: targetUrl }
                }, true);

                // Verification OK! Continue parsing
                renderLoading("验证成功！正在生成高清下载链接...");
                var parseData = await apiFetch("/api.parser/parse", { url: targetUrl }, false);
                renderResults(parseData);
            } catch (err) {
                cerr.textContent = "验证码错误或失效，请重试";
                cbtn.disabled = false;
                cbtn.textContent = "验证并获取下载链接";
                refreshCaptcha();
            }
        }

        cbtn.addEventListener("click", doVerify);
        cinput.addEventListener("keydown", function (e) {
            if (e.key === "Enter") doVerify();
        });
    }

    function renderResults(data) {
        if (!data) {
            renderError("未返回有效的媒体资源");
            return;
        }

        var title = data.title || "视频资源";
        var cover = data.cover || "";
        var videos = data.videos || [];
        var muxed = data.muxed || [];
        var audios = data.audios || [];

        // All video items: combine muxed (video+audio) and separate videos
        var allVideos = [];
        muxed.forEach(function (m) {
            allVideos.push({
                quality: m.quality_note || (m.quality ? m.quality + "p" : "HD"),
                ext: (m.ext || "MP4").toUpperCase(),
                size: formatSize(m.size),
                url: m.url,
                isMuxed: true
            });
        });
        videos.forEach(function (v) {
            allVideos.push({
                quality: v.quality_note || (v.quality ? v.quality + "p" : "Video"),
                ext: (v.ext || "MP4").toUpperCase(),
                size: formatSize(v.size),
                url: v.url,
                isMuxed: false
            });
        });

        var html = `
            <div class="snapwc-video-info">
                ${cover ? `<img class="snapwc-thumb" src="${cover}" referrerpolicy="no-referrer" alt="Thumbnail" />` : ''}
                <div class="snapwc-meta">
                    <div class="snapwc-title" title="${title}">${title}</div>
                    ${cover ? `<div style="margin-top: 8px;"><a href="${cover}" target="_blank" download class="snapwc-btn-copy" style="font-size: 11px; padding: 3px 8px; text-decoration: none;">🖼️ 下载封面</a></div>` : ''}
                </div>
            </div>
        `;

        if (allVideos.length > 0) {
            html += `
                <div>
                    <div class="snapwc-section-title">🎬 视频资源下载</div>
                    <div class="snapwc-list">
            `;
            allVideos.slice(0, 10).forEach(function (v) {
                html += `
                    <div class="snapwc-item">
                        <div class="snapwc-item-info">
                            <span class="snapwc-badge ${v.isMuxed ? 'green' : ''}">${v.quality}</span>
                            <span style="font-size: 13px; font-weight: 600;">${v.ext}</span>
                            ${v.size ? `<span class="snapwc-size">${v.size}</span>` : ''}
                            ${v.isMuxed ? `<span style="font-size: 10px; color: #34d399;">(含音频)</span>` : ''}
                        </div>
                        <div class="snapwc-actions">
                            <button class="snapwc-btn-copy" data-url="${v.url}" title="复制直链">📋 复制</button>
                            <a href="${v.url}" target="_blank" download rel="noreferrer noopener" class="snapwc-btn-dl">⬇ 下载</a>
                        </div>
                    </div>
                `;
            });
            html += `</div></div>`;
        }

        if (audios.length > 0) {
            html += `
                <div>
                    <div class="snapwc-section-title">🎵 纯音频提取</div>
                    <div class="snapwc-list">
            `;
            audios.slice(0, 5).forEach(function (a) {
                var q = a.quality_note || (a.quality ? a.quality + "kbps" : "Audio");
                var ext = (a.ext || "MP3").toUpperCase();
                var size = formatSize(a.size);
                html += `
                    <div class="snapwc-item">
                        <div class="snapwc-item-info">
                            <span class="snapwc-badge orange">${q}</span>
                            <span style="font-size: 13px; font-weight: 600;">${ext}</span>
                            ${size ? `<span class="snapwc-size">${size}</span>` : ''}
                        </div>
                        <div class="snapwc-actions">
                            <button class="snapwc-btn-copy" data-url="${a.url}" title="复制音频直链">📋 复制</button>
                            <a href="${a.url}" target="_blank" download rel="noreferrer noopener" class="snapwc-btn-dl">⬇ 下载</a>
                        </div>
                    </div>
                `;
            });
            html += `</div></div>`;
        }

        if (allVideos.length === 0 && audios.length === 0) {
            html += `<div style="text-align: center; color: #94a3b8; padding: 20px;">未找到可供下载的高清资源</div>`;
        }

        modalBody.innerHTML = html;

        // Copy button listeners
        modalBody.querySelectorAll(".snapwc-btn-copy").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var url = this.getAttribute("data-url");
                if (url) {
                    navigator.clipboard.writeText(url).then(function () {
                        btn.textContent = "✅ 已复制";
                        setTimeout(function () { btn.textContent = "📋 复制"; }, 1500);
                    });
                }
            });
        });
    }

    async function startParseFlow(targetUrl) {
        overlay.classList.add("active");
        renderLoading("正在连接 SnapWC 逆向接口...");

        try {
            // 1. Check if captcha is required
            var checkRes = await apiFetch("/api.captcha/is_required", {
                scenario: "parser",
                data: { url: targetUrl }
            }, true);

            if (checkRes && checkRes.status === true) {
                // Captcha is needed! Generate captcha image
                renderLoading("安全保护触发，正在加载人机验证码...");
                var genRes = await apiFetch("/api.captcha/generate", {}, true);
                if (genRes && genRes.captcha_image && genRes.captcha_token) {
                    renderCaptcha(targetUrl, genRes);
                    return;
                }
            }

            // 2. No captcha needed or session already active -> direct parse!
            renderLoading("正在解析高清音视频流与字幕...");
            var parseData = await apiFetch("/api.parser/parse", { url: targetUrl }, false);
            renderResults(parseData);

        } catch (err) {
            if (err.message === "CAPTCHA_REQUIRED") {
                // 422 trigger captcha
                renderLoading("触发验证保护，正在拉取验证码...");
                try {
                    var gen = await apiFetch("/api.captcha/generate", {}, true);
                    renderCaptcha(targetUrl, gen);
                } catch (e2) {
                    renderError("加载验证码失败: " + e2.message, targetUrl);
                }
            } else {
                renderError("解析失败: " + err.message, targetUrl);
            }
        }
    }

    // ------------------------------------------------------------
    // 5. URL NORMALIZATION & VIDEO ELEMENT DETECTION
    // ------------------------------------------------------------
    var activeVideo = null;
    var mouseX = -100;
    var mouseY = -100;

    function cleanUrl(raw) {
        if (!raw) return raw;
        try {
            var u = new URL(raw);
            ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "si", "spm", "share_source", "is_from_webapp", "is_copy_link", "sender_device", "web_id", "igshid"].forEach(function (k) { u.searchParams.delete(k); });
            if (platform === "youtube") {
                if (u.hostname === "youtu.be") return "https://www.youtube.com/watch?v=" + u.pathname.split("/").filter(Boolean)[0];
                if (u.pathname.startsWith("/shorts/")) {
                    var sid = u.pathname.split("/")[2];
                    if (sid) return "https://www.youtube.com/shorts/" + sid;
                }
                var v = u.searchParams.get("v");
                if (v) return "https://www.youtube.com/watch?v=" + v;
            }
            if (platform === "tiktok") {
                var m = u.pathname.match(/^\/(@[^/]+)\/video\/(\d+)/);
                if (m) return "https://www.tiktok.com/" + m[1] + "/video/" + m[2];
            }
            if (platform === "twitter") {
                var sm = u.pathname.match(/^\/([^/]+)\/status\/(\d+)/);
                if (sm) return "https://x.com/" + sm[1] + "/status/" + sm[2];
            }
            if (platform === "instagram") {
                var im = u.pathname.match(/^\/(?:p|reel|reels|tv)\/([^/]+)/);
                if (im) return "https://www.instagram.com/" + u.pathname.split("/")[1] + "/" + im[1] + "/";
            }
            if (platform === "facebook") {
                var fv = u.searchParams.get("v");
                if (fv) return "https://www.facebook.com/watch/?v=" + fv;
                var fm = u.pathname.match(/^\/(?:videos|reel|reels|watch)\/(\d+)/);
                if (fm) return "https://www.facebook.com/watch/?v=" + fm[1];
            }
            return u.origin + u.pathname;
        } catch (e) {
            return raw;
        }
    }

    function getTargetUrl(videoElement) {
        if (platform === "youtube") {
            var container = videoElement.closest("ytd-rich-item-renderer, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2, ytd-reel-item-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer, ytd-video-renderer, ytd-thumbnail");
            if (container) {
                var link = container.querySelector('a[href*="/shorts/"], a[href*="/watch?v="]');
                if (link && link.href) return cleanUrl(link.href);
            }
            var ytPlayer = document.querySelector("#movie_player");
            if (ytPlayer && ytPlayer.getVideoData) {
                var data = ytPlayer.getVideoData();
                if (data && data.video_id) return "https://www.youtube.com/watch?v=" + data.video_id;
            }
            if (location.pathname.startsWith("/shorts/")) {
                var id = location.pathname.split("/")[2];
                if (id) return "https://www.youtube.com/shorts/" + id;
            }
            var params = new URLSearchParams(location.search);
            var v = params.get("v");
            if (v) return "https://www.youtube.com/watch?v=" + v;
            return cleanUrl(location.href);
        }
        if (platform === "twitter") {
            var article = videoElement.closest("article");
            if (article) {
                var links = Array.from(article.querySelectorAll('a[href*="/status/"]'));
                var statusLink = links.find(function (l) { return /\/status\/\d+$/.test(l.href); });
                if (statusLink) return cleanUrl(statusLink.href);
                if (links.length) return cleanUrl(links[0].href);
            }
            return cleanUrl(location.href);
        }
        if (platform === "tiktok") {
            var cur = videoElement.parentElement;
            var videoId = "";
            var username = "";
            var depth = 0;
            while (cur && depth < 25) {
                if (!videoId && cur.id && cur.id.indexOf("xgwrapper") >= 0) {
                    var idMatch = cur.id.match(/\d{15,}/);
                    if (idMatch) videoId = idMatch[0];
                }
                if (!username) {
                    var userLink = cur.querySelector('a[href*="/@"]');
                    if (userLink) {
                        var userMatch = userLink.href.match(/\/(@[^/?]+)/);
                        if (userMatch) username = userMatch[1];
                    }
                }
                if (videoId && username) break;
                cur = cur.parentElement;
                depth++;
            }
            if (videoId && username) return "https://www.tiktok.com/" + username + "/video/" + videoId;
            if (videoId) return "https://www.tiktok.com/video/" + videoId;
            return cleanUrl(location.href);
        }
        if (platform === "instagram") {
            var igArticle = videoElement.closest("article");
            if (igArticle) {
                var a = igArticle.querySelector('a[href*="/p/"], a[href*="/reels/"], a[href*="/reel/"]');
                if (a) return cleanUrl(location.origin + a.getAttribute("href"));
            }
            return cleanUrl(location.href);
        }
        if (platform === "facebook") {
            var fm = location.href.match(/(?:v=|watch\/|reel\/|reels\/|videos\/)(\d+)/);
            if (fm) return "https://www.facebook.com/watch/?v=" + fm[1];
            var fbArticle = videoElement.closest('[role="article"], [data-pagelet]');
            if (fbArticle) {
                var flinks = Array.from(fbArticle.querySelectorAll('a[href*="/videos/"], a[href*="/watch/"], a[href*="/reel/"]'));
                if (flinks.length) return cleanUrl(flinks[0].href);
            }
            return cleanUrl(location.href);
        }
        return cleanUrl(location.href);
    }

    function updateBtnPos() {
        if (!activeVideo || btn.style.display === "none") return;
        var rect = activeVideo.getBoundingClientRect();
        var btnSize = 42;
        var top = rect.top + 15;
        var left = rect.left + (rect.width / 2) - (btnSize / 2);
        if (left < 5) left = 5;
        if (top < 5) top = 5;
        if (top > window.innerHeight - 45) top = window.innerHeight - 45;
        if (left > window.innerWidth - btnSize - 5) left = window.innerWidth - btnSize - 5;
        btn.style.top = top + "px";
        btn.style.left = left + "px";
        tip.style.top = (top + btnSize + 4) + "px";
        tip.style.left = Math.max(4, left - 25) + "px";
    }

    function checkHover() {
        if (mouseX < 0 || mouseY < 0) return;
        var btnRect = btn.getBoundingClientRect();
        var isHoveringBtn = (btn.style.display === "flex" &&
            mouseX >= btnRect.left && mouseX <= btnRect.right &&
            mouseY >= btnRect.top && mouseY <= btnRect.bottom);
        if (isHoveringBtn) {
            btn.classList.add("tenzaa-hover");
            tip.style.display = "block";
            return;
        }
        btn.classList.remove("tenzaa-hover");
        tip.style.display = "none";

        var found = null;
        var videos = document.querySelectorAll("video");
        for (var i = 0; i < videos.length; i++) {
            var v = videos[i];
            var rect = v.getBoundingClientRect();
            if (mouseX >= rect.left && mouseX <= rect.right &&
                mouseY >= rect.top && mouseY <= rect.bottom &&
                rect.width > 50 && rect.height > 50) {
                var st = window.getComputedStyle(v);
                if (st.display !== "none" && st.visibility !== "hidden") {
                    found = v;
                    break;
                }
            }
        }

        if (!found && platform === "youtube") {
            var wrappers = document.querySelectorAll("ytd-thumbnail, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2, ytd-reel-item-renderer, ytd-rich-item-renderer, ytd-grid-video-renderer");
            for (var j = 0; j < wrappers.length; j++) {
                var w = wrappers[j];
                var wr = w.getBoundingClientRect();
                if (mouseX >= wr.left && mouseX <= wr.right && mouseY >= wr.top && mouseY <= wr.bottom) {
                    found = w;
                    break;
                }
            }
        }

        if (found) {
            var target = getTargetUrl(found);
            if (!target || target.indexOf("undefined") >= 0) {
                btn.style.display = "none";
                activeVideo = null;
                return;
            }
            activeVideo = found;
            btn.style.display = "flex";
            updateBtnPos();
        } else {
            btn.style.display = "none";
            activeVideo = null;
        }
    }

    window.addEventListener("mousemove", function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        checkHover();
    }, true);

    window.addEventListener("mousedown", function (e) {
        if (btn.style.display === "flex") {
            var rect = btn.getBoundingClientRect();
            if (e.clientX >= rect.left && e.clientX <= rect.right &&
                e.clientY >= rect.top && e.clientY <= rect.bottom) {
                e.preventDefault();
                e.stopPropagation();
                triggerParse();
            }
        }
    }, true);

    window.addEventListener("scroll", function () {
        if (activeVideo && btn.style.display === "flex") updateBtnPos();
    }, { passive: true, capture: true });

    setInterval(function () {
        if (mouseX >= 0 && mouseY >= 0) checkHover();
    }, 300);

    function triggerParse() {
        if (!activeVideo) return;
        var targetUrl = getTargetUrl(activeVideo);
        if (!targetUrl || targetUrl.indexOf("undefined") >= 0) return;

        btn.textContent = "…";
        btn.style.transform = "scale(0.95)";
        tip.style.display = "none";

        startParseFlow(targetUrl);

        setTimeout(function () {
            btn.textContent = "";
            btn.appendChild(svgIcon);
            btn.style.transform = "scale(1)";
        }, 800);
    }
  }

  if (window.__SNAPWC_ACTIVE__) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initSnapwc);
    } else {
      initSnapwc();
    }
  }
})();

