import fs from 'node:fs';

const PC = 'D:/script/Local/html5-video/html5-video-PC.user.js';
let s = fs.readFileSync(PC, 'utf8');
const before = s.length;
let n = 0;
const rep = (a, b, tag) => {
  if (!s.includes(a)) throw new Error('MISS ' + tag);
  const c = s.split(a).length - 1;
  if (c !== 1) throw new Error('DUP(' + c + ') ' + tag);
  s = s.replace(a, b); n++;
};

// 1) 版本号
rep('// @version      111.5.1.14.2', '// @version      111.5.1.15.0', 'ver');

// 2) 新增：原生控制条识别 + 全屏让位
rep(`	inFullscreen() {
		if (this.fsEl()) return true;
		if (d.fullscreen || d.webkitIsFullScreen || d.mozFullScreen) return true;
		return !!(d.body && d.body.classList && d.body.classList.contains('gm-fp-body'));
	},`,
`	inFullscreen() {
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
	},`, 'methods');

// 键位表补一项
rep(`timePos: 'gt_edge_progress_time_pos', h: 'gt_edge_progress_height' },`,
    `timePos: 'gt_edge_progress_time_pos', h: 'gt_edge_progress_height', yield: 'gt_edge_yield_native' },`, 'keys');

// 3) applyStyle 用 posEff()
rep(`		const h = this.height(), c = this.color(), isTop = this.pos() === 'top';`,
    `		const h = this.height(), c = this.color(), isTop = this.posEff() === 'top';`, 'applyStyle');

// 4) styleTime 用 posEff()
rep(`		if (!this.timeOn() || !this.inFullscreen()) { el.style.display = 'none'; return; }
		const h = this.height(), isTop = this.pos() === 'top';`,
`		if (!this.timeOn() || !this.inFullscreen()) { el.style.display = 'none'; return; }
		const h = this.height(), isTop = this.posEff() === 'top';`, 'styleTime');

// 5) 全屏切换时重排一次（原来只 mount，位置不会跟着让位规则更新）
rep(`		for (const n of ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange']) {
			d.addEventListener(n, () => { this.mount(); this.tick(); }, true);
		}`,
`		for (const n of ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange']) {
			d.addEventListener(n, () => { this.mount(); this.applyStyle(); this.tick(); }, true);
		}`, 'bind');

// 6) 面板开关
rep(`				body.appendChild(g.row(T('总时长 / 剩余时间'), g.check(self.timeOn(), on => {`,
`				body.appendChild(g.row(T('全屏让位原生控制条'), g.check(GM_getValue(self.K.yield, true) !== false, on => {
					GM_setValue(self.K.yield, !!on);
					self.applyStyle();
					self.tick();
				})));
				body.appendChild(g.row(T('总时长 / 剩余时间'), g.check(self.timeOn(), on => {`, 'panel');

// 7) 说明补一句
rep(`				body.appendChild(g.note(T('时间小字只在全屏时出现，可左右切换避开站点控件。')));`,
    `				body.appendChild(g.note(T('时间小字只在全屏时出现，可左右切换避开站点控件。')));
				body.appendChild(g.note(T('「全屏让位原生控制条」：站点用的是浏览器原生控制条时，全屏后进度条自动贴到顶部，把底部控件区整条让出来。')));`, 'note');

// 8) changelog
rep(`// @changelog   2026-12-26 111.5.1.14.2`,
`// @changelog   2026-12-26 111.5.1.15.0 修复全屏后浏览器原生控制条不显示 / 点不动：站点用原生条（video 带 controls 且父级无自定义控制条）时，贴边进度条全屏自动让位到顶部，不再用不透明黑底 + 最高层级压住底部控件区、也不再吃掉那条区域的 pointerdown；新增面板开关「全屏让位原生控制条」，全屏切换时同步重排
// @changelog   2026-12-26 111.5.1.14.2`, 'changelog');

fs.writeFileSync(PC, s, 'utf8');
console.log('OK patched', n, 'edits; bytes', before, '->', s.length);
