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
- r4（must，delivery，2026-12-08 追加）：头部改动说明精简为最近 5 次（0.6.21 新条 + 0.6.20/19/18/17）。

## 环境理解
- `Local/video-fullscreen-clock/`：PC 与 mobile 各 2315 行，结构同构；当前版本 0.6.19；`archive/` 存旧版本。
- 时间条由 `createTag()` 建节点、`ensureTimer(video)` 插入 `video.parentElement`（插在 video 之前）、`changeTag(video)` 先判显隐再按 `sig` 决定是否 `applyTagStyle()`。
- 已定位根因（读码确认）：
  1. `createTag()` 的初始 cssText 没有 `display`/`left`/`top`，绝对定位节点会落在父容器静态位置（播放器多居中）且字号未套用 → 画面中间默认小字号；
  2. 位置指纹 `__vtSig` 记在 **video** 上而不是时间条节点上：站点换容器/换集/切全屏后时间条被重建，video 上的旧指纹仍相等 → `changeTag` 直接 return，新节点一直停在不排版状态，直到视频尺寸/位置变化才恢复（“停一会才正常”）；
  3. `changeTag` 在排版前就把 `display` 改成 block，先露了出来。

## 规划及进度

### 当前计划
- [x] 修 `createTag` 初始隐藏 + 指纹改记在时间条上 + 排版完成后才显示（双端）
- [x] 写 `video` 尺寸为 0 时不显示的保护
- [x] 验证：逻辑级对比 old/new 的分支结果 + headless 稳态观感对比
- [x] 版本 0.6.20 + changelog + 归档 0.6.19 + gen-docs

### 未解决项与下一步
- 已解决：直接覆盖被拒（PermissionError），改用「写 `.tmp` + `os.replace` 原子替换 + 重试」后成功落盘。
- 注入式 headless 无法稳定复现真实站点的重建时序，验证以逻辑级对比为主（见证据节）。

## 关键证据及证据分析
- `changeTag()` 旧码：`if (element.__vtSig === sig) return; element.__vtSig = sig;` —— 指纹绑在 video 上，时间条重建后不会重排。
- `createTag()` 旧码 cssText 无 `display/left/top` → 未排版时落在静态位置。
- `ensureTimer()` 会在 `timeBar.parentNode !== video.parentElement` 时新建节点（换宿主/换集的路径）。

### 验证证据（0.6.20）
- 逻辑级对比（同一 sig：w900|h506|fs0|pos0）：
  - 首次建条：old=`skip`（bar.fontSize=undefined，未排版）、new=`applied`（22px）。
  - 重建节点（换容器，video 旧指纹仍相等）：old=`skip`（未排版 → 停在静态位置 + 继承字号）、new=`applied` 立即排版。
  - 幂等：已排版的节点再次调用 → new=`skip`（不牺牲性能）。
- headless 注入页（900×506 播放器，配置齐全）：
  - 稳态 old/new 样式一致：`font-size:22px`、`left:22px`、`top:14px`，节点落在播放器内（无回归）。
  - 该页面无法稳定重现真实站点的「重建 + 尺寸不变」时序，故重建场景以逻辑对比为准。

### 改动说明精简（0.6.21）
- @changelog 由 9 条裁到 5 条；因原条目顺序不严格（0.6.12/13/14 夹在 0.6.20 后），按版本号排序后保留最近 4 条：0.6.20、0.6.19、0.6.18、0.6.17。
- @description 命中版本号前缀的历史行（0.6.10、0.6.9、0.6.8 … 0.2.x）全部删除，保留 4 条功能描述。
- 首次用 HEAD 做数据源时误把已裁版本当成原始版本（版本错升到 0.6.22、丢掉 0.6.17–0.6.19），改从 HEAD~1（0.6.20、9 条）重建后版号为 0.6.21、条目正确。

## 工具使用与问题反馈
- python 直接覆盖 PC 文件被拒（PermissionError），改用「临时文件 + 原子替换 + 重试」（`patch_clock2.py`）成功落盘。

## 中间产物与文档
- `C:\Users\super\AppData\Local\Temp\ets-test\patch_clock.py`：本次补丁脚本。
- 测试页/截图在同目录。