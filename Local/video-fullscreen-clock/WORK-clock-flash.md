# 全屏时间脚本切换瞬间闪默认小字号

## 任务要求

### 用户原始 QUERY
> 仓库里另一个时间显示脚本 D:\script\Local\video-fullscreen-clock  有同样问题

（承接上一轮：切页面 / 切全屏 / 换集时，先在画面中间停一会小字号，随后才恢复正常位置与字号。）

### 明确调整
无

### 需求清单
- r1（must，content_quality）：`video-fullscreen-clock` 在切页面 / 切全屏 / 换集瞬间，不得先在画面中间以默认小字号出现；应直接以配置的位置与字号显示。
- r2（must，content_quality）：不得破坏既有行为——点击隐藏 10 分钟、PiP 不显示、小窗（<160×90）不显示、非全屏按网页字号/开关、全屏切宿主、底部多时区条、网页内嵌时钟等保持原样。
- r3（must，delivery）：PC 与 mobile 双端同步改动、版本号一致（0.6.20）、补 `@changelog`，旧版归档。

## 环境理解
- `Local/video-fullscreen-clock/`：PC 与 mobile 各 2315 行，结构同构；当前版本 0.6.19；`archive/` 存旧版本。
- 时间条由 `createTag()` 建节点、`ensureTimer(video)` 插入 `video.parentElement`（插在 video 之前）、`changeTag(video)` 先判显隐再按 `sig` 决定是否 `applyTagStyle()`。
- 已定位根因（读码确认）：
  1. `createTag()` 的初始 cssText 没有 `display`/`left`/`top`，绝对定位节点会落在父容器静态位置（播放器多居中）且字号未套用 → 画面中间默认小字号；
  2. 位置指纹 `__vtSig` 记在 **video** 上而不是时间条节点上：站点换容器/换集/切全屏后时间条被重建，video 上的旧指纹仍相等 → `changeTag` 直接 return，新节点一直停在不排版状态，直到视频尺寸/位置变化才恢复（“停一会才正常”）；
  3. `changeTag` 在排版前就把 `display` 改成 block，先露了出来。

## 规划及进度

### 当前计划
- [ ] 修 `createTag` 初始隐藏 + 指纹改记在时间条上 + 排版完成后才显示（双端）
- [ ] 写 `video` 尺寸为 0 时不显示的保护
- [ ] headless 实测：早期帧不再出现未定位节点；终态位置/字号正确
- [ ] 版本 0.6.20 + changelog + 归档 0.6.19 + gen-docs

### 未解决项与下一步
- 首次写入出现 `PermissionError: [Errno 13]`（PC 文件），需确认只读/占用原因后用等效方式落盘。

## 关键证据及证据分析
- `changeTag()` 旧码：`if (element.__vtSig === sig) return; element.__vtSig = sig;` —— 指纹绑在 video 上，时间条重建后不会重排。
- `createTag()` 旧码 cssText 无 `display/left/top` → 未排版时落在静态位置。
- `ensureTimer()` 会在 `timeBar.parentNode !== video.parentElement` 时新建节点（换宿主/换集的路径）。

## 工具使用与问题反馈
- python 直接覆盖 PC 文件被拒（PermissionError），改用先写临时文件再替换或先清只读属性。

## 中间产物与文档
- `C:\Users\super\AppData\Local\Temp\ets-test\patch_clock.py`：本次补丁脚本。
- 测试页/截图在同目录。