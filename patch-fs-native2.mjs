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

// A) getFSHost 开头加「全屏直接对视频全屏」开关
rep(`const getFSHost = video => {
	const parent = video && video.parentElement;
	if (!parent || parent === d.body || parent === d.documentElement) return video;`,
`const getFSHost = video => {
	const parent = video && video.parentElement;
	if (!parent || parent === d.body || parent === d.documentElement) return video;
	// v111.5.1.15.0：开关打开时一律对 <video> 全屏——只有全屏元素是视频本身，浏览器才会接管并显示原生控制条
	try { if (GM_getValue('gt_fs_video_target', false) === true) return video; } catch (e) {}`, 'getFSHost');

// B) mount()：裸 video 全屏时条子无处可挂（只有 video 子树在渲染树里），直接收起
rep(`	mount() {
		const host = this.fsEl() || d.documentElement || d.body;`,
`	mount() {
		// v111.5.1.15.0：对 <video> 本身全屏时，只有 video 及其子节点在渲染树里，进度条挂哪都不可见 → 收起
		try {
			const fsNow = d.fullscreenElement || d.webkitFullscreenElement || d.mozFullScreenElement || d.msFullscreenElement;
			if (fsNow && fsNow.nodeName === 'VIDEO') return false;
		} catch (e) {}
		const host = this.fsEl() || d.documentElement || d.body;`, 'mount');

// C) 面板开关（放在「全屏让位原生控制条」上面）
rep(`				body.appendChild(g.row(T('全屏让位原生控制条'), g.check(GM_getValue(self.K.yield, true) !== false, on => {`,
`				body.appendChild(g.row(T('全屏直接对视频全屏'), g.check(GM_getValue('gt_fs_video_target', false) === true, on => {
					GM_setValue('gt_fs_video_target', !!on);
					try { if (typeof _fs !== 'undefined' && _fs && v) _fs = new FullScreen(getFSHost(v)); } catch (e) {}
					g.render('progress');
				})));
				body.appendChild(g.row(T('全屏让位原生控制条'), g.check(GM_getValue(self.K.yield, true) !== false, on => {`, 'panel');

// D) 说明
rep(`				body.appendChild(g.note(T('「全屏让位原生控制条」：站点用的是浏览器原生控制条时，全屏后进度条自动贴到顶部，把底部控件区整条让出来。')));`,
`				body.appendChild(g.note(T('「全屏让位原生控制条」：站点用的是浏览器原生控制条时，全屏后进度条自动贴到顶部，把底部控件区整条让出来。')));
				body.appendChild(g.note(T('「全屏直接对视频全屏」：浏览器只在全屏元素是视频本身时才接管原生控制条；打开后回车全屏会唤出原生条，但脚本的贴边条、提示、片头片尾线在全屏里不再显示。')));`, 'note2');

fs.writeFileSync(PC, s, 'utf8');
console.log('OK patched', n, 'edits; bytes', before, '->', s.length);
