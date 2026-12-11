# HTML5 播放工具：贴屏幕边进度条

## 任务要求

### 用户原始 QUERY
> 仓库中的HTML5  PC版加一个贴屏幕边播放进度条 适用全部播放页 可调位置顶部/底部  可调节颜色  完成后与移动端同步将版本号升为100.0.0

### 明确调整
无

### 需求清单
- r1（must，content_quality）：`Local/html5-video/html5-video-PC.user.js` 新增「贴屏幕边播放进度条」，在**全部播放页**（任意含 `<video>` 的页面，含全屏与网页模式）都能显示。
- r2（must，content_quality）：位置可调：顶部 / 底部（贴屏幕边，横向铺满）。
- r3（must，content_quality）：颜色可调（进度条颜色；含底色/轨道颜色的合理默认）。
- r4（must，content_quality）：进度随播放实时更新（`timeupdate` + 播放中平滑/节流），暂停、切集、拖动进度、静音等不产生残留或错位；不拦截鼠标事件（`pointer-events: none`）。
- r5（must，delivery）：完成后与移动端同步（`html5-video-mobile.user.js` 具备同等能力与同一套设置项）。
- r6（must，delivery）：PC 与 mobile 版本号统一升为 `100.0.0`，补 `@changelog`。
- r7（ideal，delivery）：旧版归档、`tools/gen-docs.mjs` 重建 `updates.json`/`README.md`/`docs` 镜像。

## 环境理解
- `Local/html5-video/`：PC 端（`72.20`，快捷键型，无悬浮面板）；移动端（`72.20`，含综合控制面板与迷你进度条 `.gt-mini-progress`）。
- PC 端视频发现：`app.init()` 里 `polling(findMV)` 赋值全局 `v`（含 shadowRoot / bwp-video 场景）；启动入口 `__gtBootPlayer()`，非视频站用 probe 探测 `<video>` 后才注入。
- PC 端设置一律走 `GM_registerMenuCommand` + `GM_getValue/GM_setValue`（如触摸板手势键 `gt_touch_*` 风格），无面板。
- 移动端迷你进度条随 `#uid` UI 层（依附视频容器），全屏时 `#uid` 改 `position:fixed` 铺满视口，故顶部/底部即屏幕边；样式由 `getUICss()` 生成，配置经 `gt_pb_update` 广播即时生效，保存在 `gt_pb_*` 键。
- 移动端 `docs/` 镜像不含 mobile（README 与 updates.json 指向 raw 直链），PC 镜像在 `docs/scripts/...`。

## 规划及进度

### 当前计划
- [x] 读通 PC 与 mobile 的绑定/面板/存储结构
- [x] 实现进度条（顶部/底部 + 颜色可调），全屏与网页模式均贴屏幕边
- [x] 双端同步设置项与文档，版本号升 100.0.0
- [x] headless 实测：位置、颜色、随播放推进、全屏可见、不挡点击
- [x] 归档旧版 + gen-docs + 交付

### 未解决项与下一步
- 无阻塞。仅提示：菜单里显示的状态文案在改配置后需刷新页面才更新（生效本身是即时的）。

## 关键证据及证据分析
- PC 实现：新增 `edgeProgress` 模块（`html5-video-PC.user.js`，位于 `hidePlugins()` 之后、`__GT_VIDEO_SITE_RE` 之前），`__gtBootPlayer()` 内 `try{ edgeProgress.init() }` 启动；键 `gt_edge_progress_on/pos/color/height`（默认 开/底部/#FF6699/4px）。
- PC 行为：120ms 轮询 + document 捕获阶段媒体事件刷新；选片优先 `v` → 最大可见 `<video>`；`duration` 非有限值（直播）自动隐藏；挂载宿主 `fullscreenElement`（video 元素原生全屏除外）→ `documentElement`，`fullscreenchange` 重挂；`pointer-events:none`、`z-index:2147483646`。
- 移动端实现：`getUICss()` 加 `.gt-mini-progress.gt-pos-top { top:0; bottom:auto }`；`buildUI()` 按 `gt_pb_pos` 初始化类名；`gt_pb_update` 广播携带 `pos` 并同步类名；面板 PB 页新增「位置」下拉（`#ui-pb-pos`，5 语言 i18n `lblPbPos/posTop/posBottom`），保存 `gt_pb_pos`，取消时回滚。
- 实测（headless Edge 1280×800，CDP，harness `C:/Users/super/AppData/Local/Temp/h5pb-test`）：PC 条出现且 `fixed/bottom:0/4px/PE:none/z:2147483646/默认 rgb(255,102,153)`；`currentTime=25/100` → 填充 `25%`；底边中点 `elementFromPoint` 命中 `BODY`（不挡点击）；切位置 → `top:0px`；颜色 `#00ff00` → `rgb(0,255,0)`；高度 `6` → `6px`；非法颜色被拒并 alert、填充不变；显示/隐藏 `none↔block`；伪造 `fullscreenElement` → 条移入并回挂 `documentElement`；`duration=Infinity` 隐藏、恢复后重新显示。
- 实测（mobile 面板）：`#ui-pb-pos` 选项 `底部(默认)/顶部`；切顶部 → `gt-pos-top` 且 `top:0px`；切回 → `cls` 复原、`top:704px`；点「完成保存」→ `gt_pb_pos='top'` 落库、条保持顶部、面板关闭。
- 版本：两端 `@version 100.0.0`，各自 `@changelog` 首条为本次改动；`node tools/gen-docs.mjs` 重建（首跑 `updates.json` EPERM，retry 成功）；`docs/scripts/Local/html5-video/html5-video-PC.user.js` 已为 100.0.0，`updates.json` 两条目均 100.0.0，README 版本列已更新。

## 工具使用与问题反馈
- bash 直接读脚本中文会输出 Base64 乱码，改用 read/grep 工具读取；写文件用 edit 工具（UTF-8 正常）。
- `gen-docs.mjs` 写 `updates.json` 偶发 `EPERM`（auto-push 占用），sleep 后重跑即成功。

## 中间产物与文档
- `C:/Users/super/AppData/Local/Temp/h5pb-test/`：`template.html`、`pc.js`/`mobile.js` 副本、`pc.html`/`mobile.html`、`test.mjs`（PC 全项）、`test-mobile-panel.mjs`（移动端面板）。均为临时验证材料，不交付。
- 旧版归档：`Local/html5-video/archive/72.20-PC.user.js`、`archive/72.20-mobile.user.js`（取自 commit 9b857bc）。