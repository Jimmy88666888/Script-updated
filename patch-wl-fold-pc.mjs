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
rep('// @version      111.5.1.13.0', '// @version      111.5.1.13.1', 'ver');

// 2) 白名单面板：内置 / 自定义清单各收进折叠区（默认收起）
rep(`				body.appendChild(g.el('div', 'gt-fp-gtitle', tr('内置白名单（脚本自带·只读）· ' + GT_BUILTIN_WL.length)));
				const box1 = g.el('div');
				GT_BUILTIN_WL.forEach((h) => box1.appendChild(chip(h)));
				body.appendChild(box1);
				const user = __gtWlRaw();
				body.appendChild(g.el('div', 'gt-fp-gtitle', tr('自定义白名单 · ' + user.length)));
				if (!user.length) {
					body.appendChild(g.el('div', 'gt-fp-note', tr('还没有自定义站点（上面的内置清单已默认启用）')));
				} else {
					const box2 = g.el('div');
					user.forEach((h) => box2.appendChild(chip(h)));
					body.appendChild(box2);
				}`,
`				// v111.5.1.13.1：清单过长，内置 / 自定义白名单各做成点标题展开的折叠区（默认收起，记住上次状态）
				const foldItem = (titleText, node, key) => {
					const h = g.el('div', 'gt-fp-gtitle');
					h.style.cssText = 'cursor:pointer; user-select:none;';
					const box = g.el('div');
					box.appendChild(node);
					const apply = (open) => {
						box.style.display = open ? '' : 'none';
						h.textContent = (open ? '\\u25be ' : '\\u25b8 ') + tr(titleText);
					};
					let open0 = false;
					try { open0 = GM_getValue(key, false) === true; } catch (e) { open0 = false; }
					apply(open0);
					h.addEventListener('click', () => {
						const nx = box.style.display === 'none';
						apply(nx);
						try { GM_setValue(key, nx); } catch (e) {}
					});
					const frag = document.createDocumentFragment();
					frag.appendChild(h);
					frag.appendChild(box);
					return frag;
				};
				const box1 = g.el('div');
				GT_BUILTIN_WL.forEach((h) => box1.appendChild(chip(h)));
				body.appendChild(foldItem('内置白名单（脚本自带·只读）· ' + GT_BUILTIN_WL.length, box1, 'gt_wl_fold'));
				const user = __gtWlRaw();
				const box2 = g.el('div');
				if (!user.length) box2.appendChild(g.el('div', 'gt-fp-note', tr('还没有自定义站点（内置清单已默认启用）')));
				else user.forEach((h) => box2.appendChild(chip(h)));
				body.appendChild(foldItem('自定义白名单 · ' + user.length, box2, 'gt_wl_fold_custom'));`, 'wl-panel');

fs.writeFileSync(PC, s, 'utf8');
console.log('OK patched', n, 'edits; bytes', before, '->', s.length);
