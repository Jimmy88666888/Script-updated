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
- r8（must，content_quality）：电脑版新增画面比例与缩放——可拉伸画面并铺满屏幕（适应屏幕 / 铺满裁切 / 拉伸铺满）、放大缩小（0.5–3 倍）、一键复位，并设快捷键。
- r9（must，delivery）：双端版本号继续同步升到 `100.0.1`（手机端仅跟版），旧版 100.0.0 归档并重建 `docs`/`updates.json`/`README`。
- r10（must，delivery）：双端进度条粗细各自加粗 50%（PC 默认 4px→6px；手机 半屏 2px→3px、全屏 3px→4.5px、原生全屏 4px→6px），双端升 `100.0.2`。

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
- 本轮（画面比例与缩放）已完成：`videoFit` 模块（快捷键 G / ] / [ / \），油猴菜单【画面】四项，H 面板新增「画面与缩放」分组；手机端原有「铺满裁切 / 暴力拉伸 / 原始比例」按钮与双指缩放已覆盖同等能力，仅跟版升号。
- 仅提示：菜单里的「当前:xx」文案改配置后要刷新页面才更新（生效本身即时）。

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

## 画面比例与缩放（第二轮）证据
- 实测（headless Edge，`probe.mjs`）：按 G 后 `video` 变为 `position:fixed; inset:0; width:100vw; height:100vh; z-index:2147483000`，`getBoundingClientRect` = `0,0,1256,708`，即实测填满视口；`object-fit` 依次 `contain → cover → fill`（对应 适应屏幕 / 铺满裁切 / 拉伸铺满），再按 G 回原始时 `style.cssText` 长度归 0（站点原样式完整还原）。
- 缩放：`]` 两次 → `scale(1.2)`，`[` 三次 → `scale(0.9)`，上限 3 / 下限 0.5 均夹紧；`\` 复位清空 `transform`。HUD 文案「画面模式: …」「缩放 xx%」正确；菜单【画面】四项与 H 面板「画面与缩放」分组均存在。
- 手机端对照：`gt-fit-btn` 已提供 铺满裁切（cover）/ 暴力拉伸（fill）/ 原始比例（contain），配合双指缩放平移，能力对齐，未改动功能。

## 进度条加粗（第三轮）证据
- PC：`height()` 默认值与兑底值 `4` → `6`；实测条 `inline/computed` 均为 `6px`，菜单文案「高度（当前 6px）」；菜单改为 8 后即时 `8px`、改回 6 为 `6px`（1–12px 可调不变）。
- 手机：`.gt-mini-progress` 基准 `2px → 3px`；`:fullscreen / .gt-fullscreen-active` 规则 `3px → 4.5px`；原生全屏兑底 `height:4px → 6px`。实测：普通容器内（`mobile-wrap.html`）计算高度 `3px`、层 `position:absolute`；视频直挂 body（判为原生媒体页）时为 `6px`；样式表中同时存在 `4.5px` 与 `6px` 规则。

## 中间产物与文档
- `C:/Users/super/AppData/Local/Temp/h5pb-test/`：`template.html`、`pc.js`/`mobile.js` 副本、`pc.html`/`mobile.html`、`test.mjs`（PC 全项）、`test-mobile-panel.mjs`（移动端面板）。均为临时验证材料，不交付。
- 旧版归档：`Local/html5-video/archive/72.20-PC.user.js`、`archive/72.20-mobile.user.js`（取自 commit 9b857bc）。
## 100.0.7：进度条渐变色（2026-12-14）

**需求**：播放进度条要渐变色，不要一片纯色。

**做法（电脑版贴边进度条）**
- 新增两个设置键：`gt_edge_progress_grad`（渐变开关，默认开）、`gt_edge_progress_color2`（结束色，默认 `#7C4DFF`）；
- 填充层由 `background:<纯色>` 改为 `linear-gradient(90deg, 起始色 0%, 结束色 100%)`；
- 关键点：`background-size` 取**整条进度条的宽度**（贴边条就是 `window.innerWidth`），
  这样渐变的坐标系锚在整条轨道上——进度走到 30% 只露出前 30% 的渐变。
  若不管这一项，随便写个 `background: linear-gradient(...)`，渐变会跟着填充宽度拉伸，
  进度很短时整条渐变被压成一两像素的杂色，看着反而脏。
- 窗口 resize 时重算宽度（`window.addEventListener('resize', …applyStyle)`）；
- 菜单新增「渐变色 开/关」「渐变结束色」，关掉即退回原来的纯色，老配置不受影响。

**手机版（迷你进度条）**
- `.gt-fill` 改 `background-image: linear-gradient(90deg, var(--gt-pb-color) 0%, var(--gt-pb-color-2, #7C4DFF) 100%)`，
  `background-size: 100vw 100%`；起始色仍跟进度条颜色设置走，终点色可用 `--gt-pb-color-2` 覆盖。

**验证要点**
- 电影/剧集播放页：进度条从左到右由粉色过渡到紫色，进度变化时颜色不跳、不闪；
- 菜单里关掉「渐变色」→ 立即变回纯色；
- YouTube（Trusted Types）下依旧正常，因为只改内联 style，不走 innerHTML。

## 100.0.8：进度条右端加总时长 / 剩余时间小字（2026-12-14）

**需求**：进度条后面要有「总时长」「剩余时间」，小字，不挡操作。

**做法**
- 新增设置键 `gt_edge_progress_time`（默认开）+ 菜单项「总时长/剩余时间」；
- 时间文字是**独立节点** `div.gt-edge-time`，挂在同一个宿主（全屏时是全屏元素）下：
  进度条本身 `overflow:hidden` 且高度只有 1–12px，字放进去会被裁掉，所以不能塞进 `gt-edge-progress` 里；
- 定位：`position:fixed; right:10px`，底部条贴在条子上方（`bottom: 高度+4`）、顶部条贴在条子下方；
  11px 字号、半透明黑底、白字带投影，`pointer-events:none` 不挡点击；
- 文案：`总 1:46:32 · 剩 0:12:05`；不足一小时省略小时位（`总 46:32`）；
- 无视频 / 关掉贴边条时一起隐藏（`hide()` 里带上时间层）；
- 每 120ms 的 tick 与 timeupdate 事件都会刷新，拖动进度条即时更新。

**验证要点**
- 底部条：小字在条子上方右侧；顶部条：在条子下方右侧；
- 播放中「剩」逐秒递减，拖到 90% 时「剩」约等于总时长的 10%；
- 菜单关掉后小字消失，进度条本身不受影响。

## 100.0.9：时间小字可切左 / 右（2026-12-14）

**问题**：底部条的小字默认贴在右端上方，部分站点（YouTube 等）右下角正好是设置、全屏按钮一排，视觉上会挤在一起。小字本身 `pointer-events:none` 点不穿，不影响操作，但看着乱。

**改法**
- 新增设置键 `gt_edge_progress_time_pos`（`right` / `left`，默认 `right`）+ 菜单项「时间显示位置（右/左）」，一键对调；
- `styleTime()` 按位置拼 `left:10px` 或 `right:10px`，另一侧置 `auto`，避免两套定位同时生效被撑开；
- 小字与条子的间距 4px → 6px，再抬一点，减少和控件贴脸的概率；
- 手机版只跟版本号（100.0.9），手机上那条迷你进度条没有这层小字。

**验证要点**
- 菜单切到「左」后，小字落到进度条左端，与站点左下角自带时间不再重叠；
- 切回「右」立即复原，不用刷新；
- 顶部条 + 左侧时小字在条子下方左端，同样不挡点击。

## 100.1.0：时间块改成两列纵叠 · 纯黑底纯白字（2026-12-14）

**需求**：时间别横着一行排，要竖起来分两列——一列总时长、一列剩余时间；底色纯黑、字纯白。

**中间踩的一版**：一开始用 `writing-mode:vertical-rl` + `text-orientation:upright` 把每个字符正立竖写，结果数字被一位一位拆开竖排，整列拉到 9–10 个字高，又长又难读。用户反馈「文字还是横排显示」，于是改成下面这版。

**最终形态**（每列两行，两列并排）
```
总      剩
1:46:32 0:12:05
```
- 容器 `display:flex; flex-direction:row; gap:10px`，纯黑底 `background:#000`、纯白字 `color:#fff`；
- 每列是 `div.gt-edge-time-col`，`flex-direction:column; align-items:center`，里面 `span.gt-edge-time-label`（总 / 剩，9px）+ `span.gt-edge-time-val`（时间，12px）；
- **数字保持横排**（不加 writing-mode），并用 `font-variant-numeric:tabular-nums` 让数字等宽，秒数跳动时宽度不抖；
- 结构在被站点脚本清掉后会自动重建（判断 `timeA/timeB` 是否还挂在容器上）；
- 位置仍受 100.0.9 的左右/上下控制，`padding:3px 8px`、圆角 3px。

**验证要点**
- 底部条 + 右端：小字块在条的右上方，两列左「总」右「剩」，标签在上、时间在下；
- 播放中右列逐秒递减，「1:46:32」这种时长不会再竖着一个个排；
- 切到左端 / 顶部条时整套跟着走，不挡鼠标。

## 100.1.1：紧贴左/右边缘 · 上下两行 · 仅全屏显示（2026-12-14）

**需求**：时间块贴住屏幕左边缘或右边缘；内容是上下两行（不是左右两列）；并且只在全屏时出现，平时看网页别杵在那。

**改法**
- **上下两行**：容器 `flex-direction:column`，每行内部 `flex-direction:row; align-items:baseline; gap:5px`，即「总 1:46:32」一行、「剩 0:12:05」一行。100.1.0 的左右两列形态作废；
- **紧贴边缘**：`left:0` / `right:0`（原来是 10px 内缩），贴边一侧不再做圆角（右侧贴边 `border-radius:4px 0 0 4px`，左侧相反），文字与边缘留 9px 内边距；
- 右端时两行右对齐（`align-items:flex-end`），左端时左对齐，数字边缘齐整；
- **仅全屏**：新增 `inFullscreen()`，三个条件任一成立才算全屏——浏览器全屏 API（`fullscreenElement` 等）、`document.fullscreen` 兼容位、脚本自带「网页全屏」的 `body.gm-fp-body`。`styleTime()` 和 `tick()` 都先过这道判断，不满足直接把时间层 `display:none`；
- 原生视频全屏（全屏元素就是 `<video>` 本身）不算——那时 `<html>` 不可见，进度条与时间块本来也看不到；
- 120ms 的 tick + `fullscreenchange` 监听共同负责进出全屏时的显隐，退出全屏立刻消失。

**验证要点**
- 普通浏览（非全屏）播放视频：只有贴边进度条，没有时间块；
- 全屏后：时间块紧贴右边（或左边，看菜单设置）、两行上下叠，上「总」下「剩」；
- 退出全屏：时间块随即消失，进度条不受影响；
- 脚本「网页全屏」（Shift+回车 / W / 双击控制栏）同样算全屏，时间块会出现。

## 100.1.2：未播放段纯黑底（2026-12-14）

**需求**：贴边进度条还没走到的那段要纯黑，不要现在这种半透明灰。

**改法**
- 轨道底色 `background:rgba(128,128,128,.28)` → `background:#000`；
- 缓冲段（buf）从 `rgba(255,255,255,.35)` 压到 `rgba(255,255,255,.12)`——它是叠在轨道上的，原来的亮度会把整条未播放区染成浅灰，压淡之后未走区域看着才是黑的，缓冲进度仍能看出淡淡一条；
- 已播放段（fill）不变，还是原来的渐变/纯色加发光。

**验证要点**
- 未播放区：纯黑一条，贴在屏幕边缘几乎看不见边界；
- 已播放区：渐变照旧；
- 缓冲进度：比未播放区略亮一点点的浅灰，不再抢眼；
- 时间块、贴边位置等其余设置不受影响。
