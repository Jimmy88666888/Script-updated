# 本地脚本（Local）规范 / Local Userscript Rules

本目录收录自用的 Tampermonkey 用户脚本。为保证可维护与合规，所有脚本须遵守以下规则。

This folder holds my personal Tampermonkey userscripts. Every script must follow the rules below.

## 规则 / Rules

1. **脚本头信息 / Header fields**：必须包含 `@name` 与中英双语名称（`@name:en`，或英文 `@name` 搭配 `@name:zh-CN`）、`@description` 与中英双语说明（`@description:en` 或 `@description:zh-CN`）、`@author`、`@version`、`@icon`，以及版权与许可两项 `@copyright`、`@license`（统一 `MIT`，版权行 `Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)`）。PC 版与手机版成对维护，手机版由电脑版同源生成。
   Every script must declare `@name` plus a Chinese/English name pair, `@description` plus a Chinese/English description pair, `@author`, `@version`, `@icon`, and the two legal fields `@copyright` and `@license` (`MIT` for all scripts here, copyright line `Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)`). Desktop and mobile builds are maintained as a pair; the mobile build is generated from the desktop source.
2. **变动说明 / Changelog**：只保留最近 **5** 次，写在 `@changelog` 或头部注释块中；新增一条即删除最旧一条。
   Keep only the **5** most recent changelog entries (as `@changelog` lines or a header comment block); adding a new entry drops the oldest one.
3. **双端版本号 / Version parity**：同一目录下电脑版与手机版各自独立编号，但同一支端的号段相邻递进（电脑版 `11.x`、手机版 `12.x` 这类分支段保持稳定）；只改一端时不动另一端的号，避免把两端强行对齐成同一个数字。
   Desktop and mobile builds keep their own monotonic version lines; changing one side does not renumber the other.
4. **合规 / Compliance**：变动说明只描述本脚本自身的改动，不引用、不抄录第三方脚本的更新内容、实现描述或代码注释，避免侵权。参考公开思路时以自身实现重写并只描述功能结果。
   Changelog entries describe this script's own changes only. Do not quote or paraphrase third-party scripts' changelogs, implementation notes or comments; independent implementations are described by their results.
5. **图标 / Icon**：统一用 `https://jimmy88666888.github.io/Script-updated/scripts/Local/<目录>/icon.svg`，或内联 data URI；引用仓库内图标时文件必须真实存在。
   Prefer the gh-pages icon URL above or an inline data URI; any repo-relative icon must exist.
6. **安全 / Safety**：本机地址、内网、登录/支付页面及含密码框页面不注入脚本。
   Never inject on localhost, intranet, login/payment pages or pages with password inputs.
7. **旧版归档 / Archive**：脚本目录下的 `archive/` 存历史版本，电脑版命名 `<版本>.user.js`、手机版 `<版本>-mobile.user.js`；新版落地时由 `auto-push.ps1` 自动把旧版移进 `archive/`，`Local/` 根下只保留当前一份主文件。手工替换主文件时不必自己搬旧版，推送前会补齐。
   Each script directory keeps its history in `archive/` (`<version>.user.js` for desktop, `<version>-mobile.user.js` for mobile). `auto-push.ps1` archives the outgoing file automatically; keep exactly one live `.user.js` per build in the script directory.
8. **内置白名单统一 / Unified built-in whitelist**：带站点名单的脚本（html5-video、video-subtitle-adjust、settings-guard 的电脑版与手机版）共用同一份 82 条内置清单，含各站分支与镜像域名，名称为 `BUILTIN_WL_HOSTS`（html5-video 两版为 `GT_BUILTIN_WL`），并通过 `hostInBuiltinList()` / `__gtHostInBuiltin()` 参与命中判定。面板按「内置（只读）+ 自定义（可删 / 可导出）」分区展示；改名单必须四个脚本一并改，禁止只改一端。
   Scripts that ship a site list share one 82-entry built-in whitelist (`BUILTIN_WL_HOSTS`, or `GT_BUILTIN_WL` in html5-video), including each site's mirror/regional domains, and match through `hostInBuiltinList()` / `__gtHostInBuiltin()`. Panels show a read-only built-in group plus an editable custom group; change the list in all of them together.
9. **改动记录 / Change records**：不在脚本里手写变更日志，提交时的逐行对照由 `tools/gen-changelog.mjs` 生成到仓库根 `changes/<日期>/`，`auto-push.ps1` 每次提交前自动调用；需要补历史用 `node tools/gen-changelog.mjs --init`。详见 [`../changes/README.md`](../changes/README.md)。
   Per-commit diffs are generated into [`../changes/`](../changes/README.md) by `tools/gen-changelog.mjs` (called by `auto-push.ps1` before every commit); no hand-written changelog files inside script folders.

## 脚本索引 / Index

| 目录 Folder | 脚本 Script | 电脑版 PC | 手机版 Mobile |
| --- | --- | --- | --- |
| CloudLink | 云链解析 CloudLink | 11.3.1.1.1 | — |
| desktop-video-mobile-fit | 电脑版视频站手机适配 | — | 12.1.0.4.0 |
| LinkSwift-CloudLink | 云链直链助手 LinkSwift | — | 12.3.0.1.2 |
| edge-dl | EdgeDL 下载接管 | 11.5.0.2.1 | 12.3.0.1.1 |
| html5-video | HTML5 视频播放工具 | 111.5.1.15.0 | 112.7.4.10.1 |
| multi-engine-search | 多引擎搜索 | 11.3.4.1.1 | 12.3.4.1.1 |
| settings-guard | 站点设置守护 | 11.8.0.6.2 | 12.8.0.6.2 |
| universal-post-to-markdown | 帖子转 Markdown | 11.3.3.1.1 | 12.3.0.1.1 |
| universal-web-recorder | 网页录制器 | 11.3.1.0.2 | 12.3.0.1.2 |
| video-episode-info | 视频剧集信息显示 | 11.9.0.9.5 | 12.9.1.0.2 |
| video-fullscreen-clock | 全屏时间显示 | 11.2.0.11.1 | 12.2.0.11.1 |
| video-subtitle-adjust | 视频字幕外挂调节 | 11.6.1.4.4 | 12.7.0.4.4 |
共 12 个脚本目录、21 个脚本文件（edge-dl 另有 `tools/` 本地助手，不参与清单）。

安装 / Install：raw 直链
`https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/<目录>/<脚本文件>`
在线安装页 / Install page：<https://jimmy88666888.github.io/Script-updated/>　仓库 / Repo：<https://github.com/Jimmy88666888/Script-updated>

## 版权与许可 / Copyright & License

本目录下的脚本均为本仓库自建并维护，以 **MIT** 授权，完整许可文本见仓库根目录 [`../LICENSE`](../LICENSE)。

- 每个脚本头部统一带 `// @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)` 与 `// @license      MIT` 两行，与 `@author` 相邻，别删、别改成本地化写法。
- 转载、二次分发或打包发布时，须保留上述两行与 `LICENSE` 全文；修改后再分发同样按 MIT 授权。
- 商店收录的第三方脚本（`Author/`）不适用本目录的 MIT 授权，版权与许可归各自原作者，头部一律原样保留。

Scripts in this folder are built and maintained here and licensed under **MIT**; see [`../LICENSE`](../LICENSE). Every header keeps `@copyright` (Copyright (c) 2026 Jimmy88666888) and `@license MIT` next to `@author`; redistributions must keep both lines and the full license text. Third-party scripts under `Author/` are excluded and keep their original terms.
