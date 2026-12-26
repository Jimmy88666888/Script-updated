import fs from 'node:fs';

const PC = 'D:/script/Local/html5-video/html5-video-PC.user.js';
let raw = fs.readFileSync(PC, 'utf8');
const crlf = raw.includes('\r\n');
let s = crlf ? raw.replace(/\r\n/g, '\n') : raw;
const before = s.length;
let n = 0;
const rep = (a, b, tag) => {
  if (!s.includes(a)) throw new Error('MISS ' + tag);
  const c = s.split(a).length - 1;
  if (c !== 1) throw new Error('DUP(' + c + ') ' + tag);
  s = s.replace(a, b); n++;
};

rep('// @version      111.5.1.15.0', '// @version      111.5.1.15.1', 'ver');
rep(`// @changelog   2026-12-26 111.5.1.15.0`,
`// @changelog   2026-12-26 111.5.1.15.1 回归 111.5.1.12.1 的全屏判定：只有父级确实挂着站点自定义控制条（.vjs-control-bar / .bpx-player-control-wrap / .xgplayer-controls 等）或有 .timer 叠加层时才对容器全屏，其余一律对 <video> 全屏，让浏览器接管原生控制条；不再用 shell 类名正则（player|video|xgplayer…）与「同尺寸多子节点」判定，避免 <div class="video-container"> 被误判成播放器壳后全屏不出原生条
// @changelog   2026-12-26 111.5.1.15.0`, 'changelog');

rep(`	// 有播放器壳 / 控制条时对容器全屏（站点条可一起显示）；
	// 否则仍对 video 全屏，以便浏览器唤出原生控制条。
	try {
		const pr = parent.getBoundingClientRect();
		const vr = video.getBoundingClientRect();
		const shell = parent.classList && /player|video|html5|xgplayer|dplayer|artplayer|vjs|bpx|plyr|prism|mux|jwplayer|mui-player|mgtv|iqp|kui-/i.test(parent.className || '');
		const hasBar = parent.querySelector && parent.querySelector(
			'.timer, .controls, .control-bar, .vjs-control-bar, .bpx-player-control-wrap, .xgplayer-controls, ' +
			'.dplayer-controller, .art-controls, .ytp-chrome-bottom, .plyr__controls, .prism-controlbar, ' +
			'.iqp-player-control, .txp_controls, .controls_bar'
		);
		if (shell || hasBar) return parent;
		// 父级明显是播放器框且含有多个子节点（画面+控件）
		if (pr.width >= vr.width - 4 && pr.height >= vr.height - 4 && pr.width > 80 && pr.height > 80 && parent.childElementCount > 1) {
			return parent;
		}
	} catch (e) {}
	if (parent.querySelector && parent.querySelector('.timer')) return parent;
	return video;`,
`	// v111.5.1.15.1：退回 111.5.1.12.1 的窄判定——只有父级确实挂着【站点自定义控制条】、
	// 或页面要求保留 .timer 叠加层时，才对容器全屏（站点条与叠加层可一起显示）；
	// 其余一律对 <video> 全屏，让浏览器接管原生控制条。
	// 不再用 shell 类名正则（player|video|xgplayer…）和「同尺寸多子节点」判定：
	// <div class="video-container"> 这类会被误判成播放器壳，全屏元素变成 div 后原生条再也不出来。
	try {
		const hasBar = parent.querySelector && parent.querySelector(
			'.vjs-control-bar, .bpx-player-control-wrap, .xgplayer-controls, .dplayer-controller, .art-controls, ' +
			'.ytp-chrome-bottom, .plyr__controls, .prism-controlbar, .iqp-player-control, .txp_controls, .controls_bar'
		);
		if (hasBar) return parent;
	} catch (e) {}
	if (parent.querySelector && parent.querySelector('.timer')) return parent;
	return video;`, 'getFSHost');

rep(`				body.appendChild(g.note(T('「全屏直接对视频全屏」：浏览器只在全屏元素是视频本身时才接管原生控制条；打开后回车全屏会唤出原生条，但脚本的贴边条、提示、片头片尾线在全屏里不再显示。')));`,
`				body.appendChild(g.note(T('「全屏直接对视频全屏」：现在默认就对视频全屏（只有站点自带自定义控制条时才退回对容器全屏），这个开关只在需要强制全部走视频全屏时再开；对视频全屏时脚本的贴边条、提示、片头片尾线在全屏里不显示。')));`, 'note');

const out = crlf ? s.replace(/\n/g, '\r\n') : s;
fs.writeFileSync(PC, out, 'utf8');
console.log('OK patched', n, 'edits (crlf=' + crlf + '); bytes', before, '->', s.length);
