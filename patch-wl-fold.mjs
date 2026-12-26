import fs from 'node:fs';

const MB = 'D:/script/Local/html5-video/html5-video-mobile.user.js';
let s = fs.readFileSync(MB, 'utf8');
const before = s.length;
let n = 0;
const rep = (a, b, tag) => {
  if (!s.includes(a)) throw new Error('MISS ' + tag);
  const c = s.split(a).length - 1;
  if (c !== 1) throw new Error('DUP(' + c + ') ' + tag);
  s = s.replace(a, b); n++;
};

// 1) 版本号 112.7.4.10.0 -> 112.7.4.10.1
rep('// @version      112.7.4.10.0', '// @version      112.7.4.10.1', 'ver');

// 2) i18n：新增折叠计数文案（zh / en / fr）
rep(`wlGroup: '视频站白名单（自定义）',`, `wlGroup: '视频站白名单（自定义）', wlFoldCount: '内置 {a} · 自定义 {b}',`, 'i18n-zh');
rep(`wlGroup: 'Video site whitelist (custom)',`, `wlGroup: 'Video site whitelist (custom)', wlFoldCount: 'Built-in {a} · Custom {b}',`, 'i18n-en');
rep(`wlGroup: 'Liste blanche de sites vidéo (personnalisée)',`, `wlGroup: 'Liste blanche de sites vidéo (personnalisée)', wlFoldCount: 'Intégrés {a} · Perso {b}',`, 'i18n-fr');

// 3) 面板模板：白名单分组标题改为可点击折叠头，内容包进 #ui-wl-body（默认收起）
rep(`                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl">\${i18n.wlGroup}</div>
                            <div style="font-size:12px; color:rgba(255,255,255,0.6); line-height:1.5; margin-bottom:8px;">\${i18n.wlTip}</div>`,
`                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl" id="ui-wl-fold" style="display:flex; align-items:center; gap:6px; cursor:pointer; user-select:none; -webkit-user-select:none;">
                                <span>\${i18n.wlGroup}</span>
                                <span id="ui-wl-count" style="flex:1; min-width:0; font-weight:400; font-size:11.5px; opacity:.62; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"></span>
                                <span id="ui-wl-arrow" style="flex:none; font-size:12px; opacity:.75;">\u25b8</span>
                            </div>
                            <div id="ui-wl-body" style="display:none;">
                            <div style="font-size:12px; color:rgba(255,255,255,0.6); line-height:1.5; margin-bottom:8px;">\${i18n.wlTip}</div>`, 'html-head');

rep(`                            <div id="ui-wl-list" style="margin-top:8px;"></div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl">\${i18n.seriesGroup}</div>`,
`                            <div id="ui-wl-list" style="margin-top:8px;"></div>
                            </div>
                        </div>
                        <div class="gt-group" style="margin-bottom: 20px;">
                            <div class="gt-group-lbl">\${i18n.seriesGroup}</div>`, 'html-tail');

// 4) 折叠逻辑：插在 render 定义之后（剧集列表代码之前）
rep(`            // 剧集片头/片尾记录列表：按剧名分组，每条可单条清除`,
`            // v112.7.4.10.1：白名单清单折叠（默认收起；82 条内置清单会把下面的剧集片头/片尾挤出可见区）
            const foldHead = dialog.querySelector('#ui-wl-fold');
            const foldBody = dialog.querySelector('#ui-wl-body');
            const foldArrow = dialog.querySelector('#ui-wl-arrow');
            const foldCount = dialog.querySelector('#ui-wl-count');
            const foldRefresh = () => {
                if (!foldCount) return;
                const m = wlList().filter((h) => !hostInBuiltinWhitelist(h)).length;
                foldCount.textContent = String(i18n.wlFoldCount || '{a} / {b}').replace('{a}', GT_BUILTIN_WL.length).replace('{b}', m);
            };
            const foldSet = (open, save) => {
                if (foldBody) foldBody.style.display = open ? '' : 'none';
                if (foldArrow) foldArrow.textContent = open ? '\\u25be' : '\\u25b8';
                if (open) { try { render(); } catch (e) {} }
                foldRefresh();
                if (save) { try { GM_setValue('gt_wl_fold', !!open); } catch (e) {} }
            };
            if (foldHead && foldBody) {
                foldHead.addEventListener('click', (e) => {
                    e.preventDefault(); e.stopPropagation();
                    foldSet(foldBody.style.display === 'none', true);
                });
                let foldInit = false;
                try { foldInit = GM_getValue('gt_wl_fold', false) === true; } catch (e) { foldInit = false; }
                foldSet(foldInit, false);
            }
            // 剧集片头/片尾记录列表：按剧名分组，每条可单条清除`, 'js-fold');

fs.writeFileSync(MB, s, 'utf8');
console.log('OK patched', n, 'edits; bytes', before, '->', s.length);
