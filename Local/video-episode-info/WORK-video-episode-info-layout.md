# 剧集显示脚本竖排折列与自动横排优化

## 任务要求

### 用户原始 QUERY
> D:\script仓库内的剧集显示脚本 优化一下 1让它不随播放条为准  而以屏幕底部为准 例如第一列占满到屏幕后再折列而不是到播放条就折列 还有不管字体大小都遵循  不能是字小的到屏幕底折列 放大字号后就溢出屏幕 应该是放大字号后放不下折到其他列 
> 2 竖排显示遇到需要自动转横排时 自动落到右下角或左下角遵循横排规则

### 明确调整
无

### 需求清单
- r1（must，content_quality）：竖排折列基准改为屏幕底部（整屏可视高度），不参考播放条/播放器控件；第一列排满到屏幕底再折下一列。
- r2（must，content_quality）：折列规则与字号无关且始终成立——字号小时同样排到屏幕底再折列；放大字号后不允许溢出屏幕，放不下应折到更多列（屏宽放不下才缩字号）。
- r3（must，content_quality）：竖排因内容需要自动转横排时（拉丁标题/长数字串/阿拉伯文等），自动落到左下角或右下角（按左/右位置），并继续遵循横排规则（对齐、最大宽度、折行、字号收缩）。
- r4（must，delivery）：改动落到仓库 `Local/video-episode-info/` 的 PC 端脚本（`video-episode-info-PC.user.js`），沿用既有版本号/`@changelog` 约定，PC 与 mobile 双端版本号保持一致。
- r5（ideal，delivery）：`tools/gen-docs.mjs` 重建的 `updates.json`/`README.md`/`docs` 镜像同步。
- r6（must，content_quality，2026-12-08 追加）：以前版本已出现过的剧名/站点也要按新脚本生效，不能继续沿用旧排版（旧版存在站点键的固定列数与关闭合并会让新折列引擎失效）。
- r7（must，content_quality，2026-12-08 追加）：竖排屏幕顶部上限阈值缩小 20px（实际是 45px → 25px），顶部边距与横排/单列 CSS max-height 一并对齐。
- r8（must，content_quality，2026-12-08 追加）：切页面/切全屏/换集时不得先在画面中间闪一段小字号，应直接以正确位置与字号出现。
- r9（must，delivery，2026-12-08 追加）：两个月脚本的头部改动说明精简，只留最近 5 次描述。

## 环境理解
- 仓库 `D:\script`（GitHub Jimmy88666888/Script-updated）；源码在 `Local/video-episode-info/`，发布镜像在 `docs/scripts/Local/video-episode-info/`，由 `tools/gen-docs.mjs` 生成。
- 当前版本 6.8.69，PC `video-episode-info-PC.user.js`（4860 行）与 mobile（结构同构，行号略差）。
- 关键实现位置：`verticalStep()`(846/840)、`clampVerticalTitleTop()`(874)、`computeTitleFontSize()`(2773)、`renderTitleParts()`(3032)、`applyTitleStyle()`(938)、`updateTitle()`(3236)。
- 折列提前到播放条的根因（已核对）：`renderTitleParts` 用 `stepNow = fs + columnGap`（列宽）当字格步进，实际步进是 `fs + letter-spacing(6/4)`；列间距越大，单列估算字数越少 → 每列提前结束。
- 放大字号溢出的根因：`computeTitleFontSize` 只在固定列/合并模式下一次性缩字号（factor 下限 0.7、字号下限 16），字号变大后不重算列数；`updateTitle` 文本未变时提前返回，字号变化不触发重新切列。
- 本机可用 headless Edge：`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`；node v22.22.3。可用注入式测试页 + `--screenshot` / `--dump-dom` 实测折列几何。

## 规划及进度

### 当前计划
- [x] 读取 PC/mobile 脚本，定位折列、字号、定位、横排分支实现
- [x] 实现竖排「屏幕底部」折列引擎（统一字格步进、按当前字号重排、屏宽约束迭代缩字号、实测兜底）
- [x] 实现竖排自动转横排落屏幕底部左/右下角
- [x] 用 headless Edge 实测：多字号折列几何、列底是否贴屏幕底、自动横排落角
- [x] 双端同步 + `node --check` + 版本号/changelog + `gen-docs` 重建

### 改动说明精简（6.8.74 / 0.6.21）
- 剧集：@changelog 35 条 → 5 条（新增「精简」条目 + 6.8.73/72/71/70）；头部原超长 @description（v4.1–v6.8.x 逐版历史）改为一句功能描述。
- 时间：@changelog 9 条 → 5 条（0.6.21 新条 + 0.6.20/19/18/17，按版本号取最近 4 条，原顺序不严格）；@description 逐版历史行删除，保留 4 条功能描述。
- 双端 4 个文件 `node --check` 通过；`updates.json`/`README.md`/`docs` 镜像已到 6.8.74 与 0.6.21；旧版归档 6.8.73 / 0.6.20。

### 未解决项与下一步
- 双端 6.8.72：顶部阈值 25px 已落地，旧版归档 6.8.71 已修正（原先错取了 6.8.72 内容，改从提交 b8ab525 提取）。
- `tools/gen-docs.mjs` 写 `docs/scripts/Local/...` 时遇到 EPERM（目录/文件被 auto-push 占用），镜像后由 auto-push 自己重建为 6.8.72。
- 最新一版（ceil + ResizeObserver 微调）尚在工作区，等 auto-push 提交后由 push-api 比对推送。
- 本地 `origin/main` 引用过期（github.com 直连被 reset，无法 fetch），故 `git status` 仍显示 ahead；内容已一致，不影响后续 auto-push。
- 若用户仍有具体站点/剧名不生效，需其提供站点与剧名以便定点复现。

## 关键证据及证据分析
- `renderTitleParts` 旧代码：`const stepNow = fsNow + gapNow; const usableNow = innerHeight - 45 - 0 - 40; perColNow = floor(usableNow/stepNow*0.98)` → 与 CSS `line-height: fs+gap`（列宽）、字形推进 `fs+letter-spacing` 混淆。
- `updateTitle` 文本未变早退；`applyTitleStyle` 内无重新切列 → 字号改动不生效。

### v6.8.70 实测数据（headless Edge，1600×900 / 1280×600）
- A 长中文标题 fs36：2 列，列高 798/464，列底 880，整块 bottom=900（贴屏幕底）。
- B 同标题 fs72（放大字号）：3 列，列高 780/780/782，整块 bottom=900，无溢出。
- C fs18：单列，整块 bottom=900；D gap=18 fs26：2 列，bottom=900（修好「列间距让每列提前折」）。
- E/F 拉丁标题自动横排：bottom=886（距底 14px），left=5 / right=1595，宽 340，字号 36→30，折 3 行。
- G 短标题 fs36：居中 top=325 不受影响；H 窗口高 600 + fs72：5 列，bottom=600。
- mobile 端同套用例一致（D 为 901，1px 舍入）。

### v6.8.73 实测数据（切页/全屏/换集闪烁，headless Edge 1600×900）
- 终态无回归：36px 两列 top=62 / bottom=900 / 列高 798+464，与 6.8.72 一致。
- 换集（同源、仅集号变）：一次探测内即更新，不额外延迟。
- 换站/换剧（不同前缀且更短）：需连续两拍（~0.5s）才切换，期间旧标题保持不动；实测 +120ms 未变、+520ms 已切换。
- `overlayHasText` 初值改 false：挂载初期不再出现空框（原实现首帧会在画面中间渲染 32×40 空框）。
- 局限：真实站点的「半截剧名/站点名」瞬态无法在静态注入页复现，此项靠门控规则与切换实测间接验证。

### v6.8.72 实测数据（顶部阈值 45→25px，headless Edge 1600×900）
- 列容量变多：26px/列间距 18、原 25 字/列 → 现 26 字/列（832px 高），整块 top=28、bottom=900。
- 单列 CSS 上限：由 calc(100vh-45px)=855px → 现 875px（已直接改为 `${VERT_MARGIN_TOP}` 同源计算）。
- 36px 两列仍 19 字/列、bottom=900；18px 单列 bottom=900，均无回归。
- 新增 ResizeObserver 跟盒子高度：字体/列数定稿后自动重贴底，消除手机端首帧高度偏小导致的整块偏高；高度改向上取整，避免底边越过屏幕 1~2px。
- 残留：移动端列间距 18 用例 bottom=902（2px 舍入，文字止于 882，不影响观感）；PC 端精确 900。

### 推送结论（2026-12-08 04:0x）
- `git push origin main` 失败：`Recv failure: Connection was reset`（github.com 直连不通）。
- `node tools/push-api.mjs` 返回：远端 main `28261b1` tree `c4893f2…`，「新增/修改 0，删除 0，本地 HEAD 与远端内容一致，无需推送」。
- 本地 `git rev-parse HEAD^{tree}` = `c4893f26991d7e6f54e8f7230b9f33966247e0f2`，与远端 tree 完全相同 → 逐文件内容一致（含 6.8.71、archive/6.8.70、updates.json、docs）。
- 远端最新提交为 `auto: update userscripts 2026-12-08 03:55:38`（auto-push 已通过 Git Data API 推送成功）。
- api.github.com 可达；raw.githubusercontent.com 本次 ECONNRESET。

## 工具使用与问题反馈
- `bash` 工具偶发 `SandboxManager protocol error (ws_closed_before_terminal)` 与删除守卫（`rm -rf` 需 deletion_plan），需重试或改用 read/grep/edit 工具。

## 中间产物与文档
- `C:\Users\super\AppData\Local\Temp\ets-test\`：build.mjs（把脚本注入 harness.html）、harness-m.html、runner.mjs（CDP 批量量测+截图）、results.json/results-m.json 及 A_fs36.png、B_fs72.png、E_latin_L.png 等截图。
- 交付脚本：`Local/video-episode-info/video-episode-info-PC.user.js`、`video-episode-info-mobile.user.js`（6.8.70）；旧版归档 `archive/6.8.69.user.js`、`archive/6.8.69-mobile.user.js`。