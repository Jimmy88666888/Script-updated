# HTML5 手机版脚本 YouTube Shorts 免刷新排除

### 用户原始 QUERY
> 优化HTML5 手机版D:\script\Local\html5-video   在YouTube shrots 页面必须刷新1下才能生效排除使用

### 明确调整
无

### 需求清单
- r1（must, content_quality）：手机版脚本（`D:\script\Local\html5-video\html5-video-mobile.user.js`）在 YouTube Shorts 页面不刷新也处于「排除」状态——即 SPA 站内导航进入 `/shorts` 后，脚本不施加手势拦截与自身 UI，无需用户手动刷新一次。
- r2（must, content_quality）：原有整页排除语义保持（刷新时仍靠 @exclude / 首帧 isSensitivePage 判定），不因新逻辑误伤正常视频页。
- r3（must, delivery）：改动后的脚本保持语法有效，版本号按五段式规则升位并补一条中性措辞的 @changelog（只留最近 5 条）。
- r4（ideal, delivery）：仓库侧同版（updates.json / README 版本表由 auto-push 说明生成器覆盖，确认同步状态）。

### 环境理解
- 脚本 `@run-at document-start`，首帧用一次性 `isSensitivePage()`（含 SENSITIVE_PATH_RE 的 `shorts` 分支）决定是否 `return`；@exclude 里已有 `*://*.youtube.com/shorts*` 与若干 `*://*/*` 排除项。
- YouTube 为 SPA：从普通页点进 Shorts 时 URL 变化但不重新加载，Tampermonkey 不重新评估 @exclude，首帧判定也早已执行完毕 → 必须刷新才排除（用户所述现象）。
- 脚本激活链路：`ensureActivated()` → `installGestureHooks()`（document 级 touchstart/move/end + pointer/click/dblclick 捕获监听）→ `buildUI()` 生成 `#gt-ui-*` 层、按钮行、右侧信息列、进度条等。
- 仓库 D:\script 由 auto-push.ps1（Git Data API，node 生成 README/updates.json）自动提交推送；`docs/scripts/Local/html5-video` 目前仅镜像 PC 版。

### 规划及进度
- [ ] 在脚本中加入运行时排除守卫（URL 变化监听 + 排除态判定 + 手势短路 + UI 隐藏/恢复）
- [ ] 版本号与 @changelog 更新，语法校验（node --check）
- [ ] 同步仓库说明文件并核对状态

### 未解决项与下一步
- 待实施运行时守卫。

### 关键证据及证据分析
- 首帧排除：html5-video-mobile.user.js:902-919（isSensitivePage + `return`）
- 手势入口：html5-video-mobile.user.js:4008-4039（installGestureHooks）、onStart:3699、onMove:3820、onEnd:3969
- UI 层：html5-video-mobile.user.js:2978-2989（buildUI，`#gt-ui-<rand>`）

### 工具使用与问题反馈
- 无

### 中间产物与文档
- 本工作文档。