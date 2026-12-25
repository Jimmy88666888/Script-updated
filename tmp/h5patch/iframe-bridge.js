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
