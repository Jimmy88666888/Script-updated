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
- `Local/html5-video/`：PC 端 1819 行（`72.20`，精简版）、移动端 3411 行（`72.20`，功能更全）；两者结构不同，改动需分别适配。
- 两个脚本已统一版本号（72.19 起同号），并各有 `@changelog` 历史。
- 待确认：视频元素绑定方式、全屏宿主处理、设置面板/菜单入口、GM 存储键与备份键集合。

## 规划及进度

### 当前计划
- [ ] 读通 PC 与 mobile 的绑定/面板/存储结构
- [ ] 实现进度条（顶部/底部 + 颜色可调），全屏与网页模式均贴屏幕边
- [ ] 双端同步设置项与文档，版本号升 100.0.0
- [ ] headless 实测：位置、颜色、随播放推进、全屏可见、不挡点击
- [ ] 归档旧版 + gen-docs + 交付

### 未解决项与下一步
- 待读码确定插入点与设置项接入方式。

## 关键证据及证据分析
（待补）

## 工具使用与问题反馈
（待补）

## 中间产物与文档
（待补）