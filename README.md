# Edge 用户脚本自更新仓库

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Install page](https://img.shields.io/badge/install-page-2ea44f)](https://jimmy88666888.github.io/Script-updated/)

共 **36** 个用户脚本，顶层按作者归属分两层：`Local/` 收自建与本地改写，`Author/` 收第三方脚本。
每个脚本一个**同名子目录**，目录内放电脑版 `<脚本名>.user.js` 与手机版 `<脚本名>-mobile.user.js`（该脚本没有手机版时就只放一份）。

## 快速安装

**方式一：在线安装页（推荐分享给他人）** → <https://jimmy88666888.github.io/Script-updated/>

按 Local / Author 分组列出全部脚本，每张卡片按可用平台给「电脑端安装」「手机端安装」按钮。

**方式二：直接用安装链接**，Tampermonkey 会自动弹出安装页。

**方式三：从文件导入** —— 进入 `Local/<脚本名>/` 或 `Author/<脚本名>/`，点 `.user.js` → 右上 **Raw** → 另存为 `.user.js`，再到 Tampermonkey 管理面板「实用工具 → 从文件导入」。

## 目录结构

```
Local/                     # 自建与本地改写（11 组；电脑版加 -PC，手机版加 -mobile）
  CloudLink/               # 云链解析（电脑版）
  LinkSwift-CloudLink/     # 云链直链助手（手机版）
  edge-dl/                 # EdgeDL 下载接管（电脑版 + 手机版，另带 tools/ 本地助手）
  html5-video/             # HTML5 播放增强（电脑版 + 手机版）
  multi-engine-search/     # 多引擎搜索（电脑版 + 手机版）
  settings-guard/          # 站点设置守护（电脑版 + 手机版）
  universal-post-to-markdown/   # 网页转 Markdown（电脑版 + 手机版）
  universal-web-recorder/  # 网页录制（电脑版 + 手机版）
  video-episode-info/      # 视频剧集信息（电脑版 + 手机版）
  video-fullscreen-clock/  # 全屏显示时间（电脑版 + 手机版）
  video-subtitle-adjust/   # 视频字幕外挂调节（电脑版 + 手机版）
  <脚本目录>/archive/       # 历史版本（版本号命名，如 6.8.35.user.js、12.8.0.6.7-mobile.user.js）
  <脚本目录>/tools/         # 个别脚本依赖的本地程序（如 edge-dl 的下载助手，不参与脚本清单）
Author/                    # 第三方脚本收录（24 组，多数为电脑版 + 手机版两份）
changes/                   # 脚本改动记录（每次提交与上一旧版逐行对照，见下文「脚本改动记录」）
docs/index.html            # GitHub Pages 安装页
docs/scripts/              # 安装页用的镜像副本（由 gen-docs 生成）
tools/gen-docs.mjs         # 说明文件生成器（updates.json / README / 安装页三处同源）
tools/gen-changelog.mjs    # 脚本改动记录生成器
tools/sync.mjs             # 上游同步器
tools/push-api.mjs         # 走 Git Data API 推送（本机直连 github.com 被重置时的推送通道）
tools/apply-excludes.mjs   # 按 tools/excludes 规则裁剪脚本体量
updates.json               # 机器可读清单（55 条：36 个脚本 × 电脑 / 手机）
.github/workflows/sync.yml # 每日上游同步（03:17 UTC）
auto-push.ps1              # 本地变动自动提交推送（旧版归档 + 收件箱摄取 + 说明与改动记录生成）
LICENSE
```

## 命名与更新通道

- **目录名 = 脚本文件名主干**（如 `Author/pagetual/` 放 `pagetual.user.js`）。
- **电脑版**走 raw 直链：
  `https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/<Local|Author>/<脚本名>/<脚本名>.user.js`
- **手机版**同样走 raw 直链：
  `https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/<Local|Author>/<脚本名>/<脚本名>-mobile.user.js`
- **旧版本归档**统一放脚本目录下的 `archive/<版本号>.user.js`。

## 脚本清单

### Local（12 个，自建与本地改写）

| 脚本 | 电脑端版本 | 手机端版本 | 安装 | 位置 |
| --- | --- | --- | --- | --- |
| [🖥️ CloudLink PC](Local/CloudLink/CloudLink-PC.user.js) | 11.3.1.1.1 | — | [安装]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/CloudLink/CloudLink-PC.user.js ) | `Local/CloudLink/` |
| [📱 电脑版视频站手机适配](Local/desktop-video-mobile-fit/desktop-video-mobile-fit-mobile.user.js) | — | 12.1.0.4.0 | [安装]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/desktop-video-mobile-fit/desktop-video-mobile-fit-mobile.user.js ) | `Local/desktop-video-mobile-fit/` |
| [🖥️ EdgeDL 下载接管（电脑版）](Local/edge-dl/edge-dl-PC.user.js) | 11.5.0.2.1 | 12.3.0.1.1 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/edge-dl/edge-dl-PC.user.js ) · [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/edge-dl/edge-dl-mobile.user.js ) | `Local/edge-dl/` |
| [🖥️ HTML5视频播放工具（电脑版）](Local/html5-video/html5-video-PC.user.js) | 111.5.1.14.1 | 112.7.4.10.8 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/html5-video/html5-video-PC.user.js ) · [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/html5-video/html5-video-mobile.user.js ) | `Local/html5-video/` |
| [📱 云链直链助手 手机版](Local/LinkSwift-CloudLink/LinkSwift-CloudLink-mobile.user.js) | — | 12.3.0.1.2 | [安装]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/LinkSwift-CloudLink/LinkSwift-CloudLink-mobile.user.js ) | `Local/LinkSwift-CloudLink/` |
| [🖥️ 多引擎搜索（电脑版）](Local/multi-engine-search/multi-engine-search.user.js) | 11.3.4.1.1 | 12.3.4.1.1 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/multi-engine-search/multi-engine-search.user.js ) · [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/multi-engine-search/multi-engine-search-mobile.user.js ) | `Local/multi-engine-search/` |
| [🖥️ 站点设置守护（电脑版）](Local/settings-guard/settings-guard-PC.user.js) | 11.8.0.6.2 | 12.8.0.6.2 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/settings-guard/settings-guard-PC.user.js ) · [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/settings-guard/settings-guard-mobile.user.js ) | `Local/settings-guard/` |
| [🖥️ Markdown（电脑版）](Local/universal-post-to-markdown/universal-post-to-markdown-PC.user.js) | 11.3.3.1.1 | 12.3.0.1.1 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/universal-post-to-markdown/universal-post-to-markdown-PC.user.js ) · [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/universal-post-to-markdown/universal-post-to-markdown-mobile.user.js ) | `Local/universal-post-to-markdown/` |
| [🖥️ Universal Web Recorder - PC](Local/universal-web-recorder/universal-web-recorder-PC.user.js) | 11.3.1.0.2 | 12.3.0.1.2 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/universal-web-recorder/universal-web-recorder-PC.user.js ) · [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/universal-web-recorder/universal-web-recorder-mobile.user.js ) | `Local/universal-web-recorder/` |
| [🖥️ 视频剧集信息显示（电脑版）](Local/video-episode-info/video-episode-info-PC.user.js) | 11.9.0.9.5 | 12.9.1.0.2 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-episode-info/video-episode-info-PC.user.js ) · [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-episode-info/video-episode-info-mobile.user.js ) | `Local/video-episode-info/` |
| [🖥️ 视频全屏显示时间（电脑版）](Local/video-fullscreen-clock/video-fullscreen-clock-PC.user.js) | 11.2.0.11.1 | 12.2.0.11.1 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-fullscreen-clock/video-fullscreen-clock-PC.user.js ) · [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-fullscreen-clock/video-fullscreen-clock-mobile.user.js ) | `Local/video-fullscreen-clock/` |
| [🖥️ 视频字幕外挂调节（电脑版）](Local/video-subtitle-adjust/video-subtitle-adjust-PC.user.js) | 11.6.1.4.4 | 12.7.0.4.4 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-subtitle-adjust/video-subtitle-adjust-PC.user.js ) · [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-subtitle-adjust/video-subtitle-adjust-mobile.user.js ) | `Local/video-subtitle-adjust/` |

### Author（24 个，第三方收录）

| 脚本 | 电脑端版本 | 手机端版本 | 电脑端 | 手机端 | 原始来源 |
| --- | --- | --- | --- | --- | --- |
| [AC-baidu-重定向优化百度搜狗谷歌必应搜索_favicon_双列](Author/ac-baidu-search/ac-baidu-search.user.js) | 27.28 | 27.28 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/ac-baidu-search/ac-baidu-search.user.js ) | [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/ac-baidu-search/ac-baidu-search-mobile.user.js ) | update.greasyfork.org/scripts/14178/AC-baidu-%E9%87%8D%E5%AE%9A%… |
| [AdGuard Extra](Author/adguard-extra/adguard-extra.user.js) | 1.1.41 | 1.1.41 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/adguard-extra/adguard-extra.user.js ) | [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/adguard-extra/adguard-extra-mobile.user.js ) | userscripts.adtidy.org/release/adguard-extra/1.0/adguard-extra.u… |
| [All-in-One Video Downloader – HD + SnapWC (Merged)](Author/all-in-one-video-downloader/all-in-one-video-downloader.user.js) | 1.0.0 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/all-in-one-video-downloader/all-in-one-video-downloader.user.js ) | — | 第三方收录 |
| [Android Edge 触屏 PiP 增强版](Author/android-edge-touch-pip/android-edge-touch-pip.user.js) | 4.0.0 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/android-edge-touch-pip/android-edge-touch-pip.user.js ) | — | 第三方收录 |
| [自动展开全文阅读更多](Author/auto-expand-full-text/auto-expand-full-text.user.js) | 1.184.1 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/auto-expand-full-text/auto-expand-full-text.user.js ) | — | 第三方收录 |
| [菜单版书签管理 (坚果云WebDAV + 正则自动分类)](Author/bookmark-manager/bookmark-manager.user.js) | 3.0 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/bookmark-manager/bookmark-manager.user.js ) | — | 第三方收录 |
| [剧名集数·左侧悬浮条](Author/episode-title-floating-bar/episode-title-floating-bar.user.js) | 1.1.0 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/episode-title-floating-bar/episode-title-floating-bar.user.js ) | — | 第三方收录 |
| [GitHub 中文化插件](Author/github-chinese/github-chinese.user.js) | 1.9.2.4-2026-11-10 | 1.9.2.4-2026-11-10 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/github-chinese/github-chinese.user.js ) | [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/github-chinese/github-chinese-mobile.user.js ) | update.greasyfork.org/scripts/435208/GitHub%20%E4%B8%AD%E6%96%87… |
| [Github Enhancement - High Speed Download](Author/github-fast-download/github-fast-download.user.js) | 2.6.41 | 2.6.41 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/github-fast-download/github-fast-download.user.js ) | [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/github-fast-download/github-fast-download-mobile.user.js ) | update.greasyfork.org/scripts/412245/Github%20%E5%A2%9E%E5%BC%BA… |
| [Google & baidu Switcher (ALL in One)](Author/google-baidu-switcher/google-baidu-switcher.user.js) | 2026.12.05.1 | 2026.12.05.1 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/google-baidu-switcher/google-baidu-switcher.user.js ) | [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/google-baidu-switcher/google-baidu-switcher-mobile.user.js ) | update.greasyfork.org/scripts/12909/%E4%BC%98%E9%9B%85%E7%9A%84%… |
| [HTML5视频手势](Author/html5-video-gesture/html5-video-gesture.user.js) | 72.02 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/html5-video-gesture/html5-video-gesture.user.js ) | — | 第三方收录 |
| [通用图片/短视频下载助手](Author/image-shortvideo-downloader/image-shortvideo-downloader.user.js) | 1.4.0 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/image-shortvideo-downloader/image-shortvideo-downloader.user.js ) | — | 第三方收录 |
| [LinkSwift](Author/linkswift/linkswift.user.js) | 1.1.4 | 1.1.4 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/linkswift/linkswift.user.js ) | [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/linkswift/linkswift-mobile.user.js ) | 第三方收录 |
| [媒体资源嗅探及下载(支持下载m3u8和mp4视频和音频)原版](Author/media-sniffer-downloader/media-sniffer-downloader.user.js) | 1.990 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/media-sniffer-downloader/media-sniffer-downloader.user.js ) | — | 第三方收录 |
| [网盘自动填写访问码【威力加强版】](Author/netdisk-access-code-autofill/netdisk-access-code-autofill.user.js) | 3.26.42.2 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/netdisk-access-code-autofill/netdisk-access-code-autofill.user.js ) | — | 第三方收录 |
| [网盘下载三合一（直链 + 访问码自动填写 + 外部下载器）](Author/netdisk-downloader-all-in-one/netdisk-downloader-all-in-one.user.js) | 1.0.0 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/netdisk-downloader-all-in-one/netdisk-downloader-all-in-one.user.js ) | — | 第三方收录 |
| [Open the F**king URL Right Now](Author/open-fking-url-right-now/open-fking-url-right-now.user.js) | 1.14.8 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/open-fking-url-right-now/open-fking-url-right-now.user.js ) | — | 第三方收录 |
| [Pagetual](Author/pagetual/pagetual.user.js) | 1.9.37.134 | 1.9.37.134 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/pagetual/pagetual.user.js ) | [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/pagetual/pagetual-mobile.user.js ) | update.greasyfork.org/scripts/438684/Pagetual.user.js |
| [redirect 外链跳转](Author/redirect-external-link/redirect-external-link.user.js) | 1.67.1 | 1.67.1 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/redirect-external-link/redirect-external-link.user.js ) | [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/redirect-external-link/redirect-external-link-mobile.user.js ) | update.greasyfork.org/scripts/416338/redirect%20%E5%A4%96%E9%93%… |
| [searchEngineJump 搜索引擎快捷跳转](Author/search-engine-jump/search-engine-jump.user.js) | 5.26.11 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/search-engine-jump/search-engine-jump.user.js ) | — | 第三方收录 |
| [搜索酱](Author/search-jumper/search-jumper.user.js) | 1.9.33 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/search-jumper/search-jumper.user.js ) | — | 第三方收录 |
| [标签分组助手](Author/tab-grouper/tab-grouper.user.js) | 1.0.0 | — | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/tab-grouper/tab-grouper.user.js ) | — | 第三方收录 |
| [Telegram Media Downloader](Author/telegram-media-downloader/telegram-media-downloader.user.js) | 2.01 | 2.01 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/telegram-media-downloader/telegram-media-downloader.user.js ) | [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/telegram-media-downloader/telegram-media-downloader-mobile.user.js ) | update.greasyfork.org/scripts/446342/Telegram%20Media%20Download… |
| [全网VIP视频免费破解去广告【最新3.2】](Author/vip-video-unlock/vip-video-unlock.user.js) | 3.2.10 | 3.2.10 | [电脑端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/vip-video-unlock/vip-video-unlock.user.js ) | [手机端]( https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/vip-video-unlock/vip-video-unlock-mobile.user.js ) | update.greasyfork.org/scripts/537189/%E5%85%A8%E7%BD%91VIP%E8%A7… |

## 自更新机制

- **更新通道是本仓库**：所有脚本的 `@updateURL` / `@downloadURL` 都指向上面的路径，装一次之后即可自动检查更新。
- **上游脚本**：`updates.json` 里保留各自上游地址作为数据来源，GitHub Actions 每日 03:17（UTC）比对上游 `@version`，命中新版就同步电脑版与手机版两份文件并重写更新地址。同步器只处理 `upstream` 非空的记录。
- **本地脚本**：`@namespace` 为 `local.*` 或没有上游地址的，只由本仓库驱动；发新版时改掉文件里的 `// @version` 并推送即可。
- **通道**：电脑端与手机端统一走 `raw.githubusercontent.com` 直链（形如 `https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/<目录>/<文件>.user.js`），不再区分镜像通道；`docs/scripts/` 下的副本仅作 GitHub Pages 站的备份展示，安装与更新都直连 raw。

## 配套工具

少数脚本依赖本机程序，放在对应脚本目录的 `tools/` 下，不参与上面的脚本清单：

- `Local/edge-dl/tools/` — EdgeDL 下载接管（电脑版）的本地助手（Python，仅监听 `127.0.0.1:47631`），把网页下载请求转交给 MDM / IDM / aria2 / yt-dlp 并回传进度。详见该目录的 `README.md`。

## 脚本改动记录（逐次明细）

每次脚本更新都会和「上一旧版」做逐行对照，明细落在 [`changes/`](changes/README.md)：

- 入口：[`changes/README.md`](changes/README.md) 是时间倒序总索引（脚本 / 版本 / +行 / −行 / 改动块数 / 详情链接）。
- 单条记录：`changes/<日期>/<新版本>-<脚本>.md`，含版本与体积变化、新增/削减了哪些函数与常量、每处改动落在哪个区块或函数、以及精简后的 diff 片段。
- 生成方式：`tools/gen-changelog.mjs`。`auto-push.ps1` 每次提交前自动调用（改动只跟 `Local/` 下的脚本），记录与脚本同一次提交入库；需要补历史时手动跑 `node tools/gen-changelog.mjs --init`，强制全量重算用 `--all`。
- 对照基准：优先取该脚本上一次提交的版本（`git`），其次取同目录 `archive/` 下版本号最大的旧版。

## 变更记录

### 2026-12-25 三套脚本内置白名单统一、HTML5 触摸板手势修复

- **白名单统一**：字幕外挂调节（电脑 / 手机）、HTML5 播放工具（电脑 / 手机）、站点设置守护（电脑 / 手机）六个文件的内置站点名单合成同一份 82 条清单，补齐各站分支与镜像域名（`duboku.tv/.online/.info/.net/.io`、`tubi.tv` + `tubitv.com`、`youku.tv`、`iq.com`、`wetv.vip`、`video.qq.com` + `film.qq.com`、`szctv.net` + `szctv.com`、`trvod.com` / `vs630.com` / `guotaijiu.shop` / `nbyy.cc`、`plex.tv` 等），统一命名 `BUILTIN_WL_HOSTS`（HTML5 两版为 `GT_BUILTIN_WL`），并抽出 `hostInBuiltinList()` / `__gtHostInBuiltin()` 参与命中判定。
- **面板显示**：命中名单的脚本面板改成「内置（只读）+ 自定义（可删 / 可导出）」两段；删除按域名而非下标，导出取「内置 ∪ 自定义」全量。字幕手机版把白名单从设置中拆出，做成独立可折叠卡片，与下方的字号 / 位置 / 颜色 / 背景等样式项彻底分离。
- **剧集脚本不动**：按需求，`video-episode-info` 电脑 / 手机两版保持原样；只把它原有的 25 条站点名单（12 条并入内置、13 条并入默认视频名单）迁移进上面六个脚本，做到任一站点在四套脚本里判定一致。
- **HTML5 触摸板手势修复**（`111.5.1.11.2`）：原先在站点自带「网页全屏」下整站失灵（`cfg.btnFP` 存在时 `_fp` 恒为 `null`，`isFS()` 只剩原生全屏一条路），现补一条按播放器尺寸判断是否铺满视口的兜底；`wheel` 监听从 `document` 改挂 `window` 捕获阶段，绕开站点对滚动的 `stopPropagation`；手势停 260ms 自动清零累积量，慢滑不再攒位移；直播 / 时长未就绪时只提示不再整段吞掉手势，音量与倍速仍可用；落在工具面板 / HUD 上的滚动不再被拦截。

### 2026-12-25 新增脚本改动记录目录 `changes/`

- 新增 [`changes/`](changes/README.md)：每个脚本每次提交都生成一条「上一旧版 → 当前版」的逐行对照记录（版本/体积变化、新增与削减的函数常量、改动落在哪个区块、精简 diff 片段），并按日期归档、维护时间倒序总索引。
- 新增生成器 `tools/gen-changelog.mjs`：`auto-push.ps1` 在 `Archive-OldVersions` 之后、`git add` 之前调用，记录随脚本同一次提交推送；支持 `--init` 回填历史、`--all` 强制重算。
- 对照基准按「git 上一次提交的版本 → 同目录 `archive/` 最大旧版」的顺序取，避免版本跳到 0.8.7→0.8.9 时只跟归档里更早的版本比。
- 首次回填 20 个 Local 脚本（电脑端 + 手机版），全部落在 `changes/2026-12-25/`。


### 2026-12-16 手机版脚本菜单收敛进悬浮工具面板

- 参照时间脚本（`video-fullscreen-clock-mobile`）的做法：`Local` 下 9 个手机版脚本的插件菜单不再摆一长串功能项，只留 **「⚙️ 工具面板」** 一项；带名单的 4 个脚本（html5-video / settings-guard / video-episode-info / video-subtitle-adjust）另外保留原本就有的三条名单项（一键加入白名单 / 一键加入黑名单 / 本站移出黑白名单）——这几条必须有，否则新站点没法自助放行。
- 其余功能（含原来的「打开设置 / 综合控制面板」入口）全部搬进面板，按「设置 / 操作」分区，一行一件；每行直接复用原菜单项的函数，脚本逻辑没动。
- 面板沿用时间脚本的形态：标题栏可拖动、右上角 `×` 关闭，位置和开关状态写 GM 存储（无 GM 存储时退化到 localStorage）；用 shadow DOM 隔离样式，不污染站点；手机窄屏整行按钮、44px 触摸高度、避开安全区。
- 实现方式：每个脚本头部插入同一套 `__mkMPanel()` 框架（约 250 行），脚本里原来的 `GM_registerMenuCommand(...)` 机械替换成 `MP.reg(...)`、`GM_unregisterMenuCommand(...)` 换成 `MP.unreg(...)`，`MP` 内部再决定这条是要留在真实菜单（名单项）还是进面板。
- 版本号：edge-dl 12.1、LinkSwift-CloudLink 12.1、multi-engine-search 12.1、universal-post-to-markdown 12.1、universal-web-recorder 12.1、html5-video 112.3、settings-guard 12.3、video-episode-info 12.4、video-subtitle-adjust 12.4；旧版已归档。

### 2026-12-16 脚本清单补上手机端版本号

- README 的 Local / Author 两张清单把原来的单「版本」列拆成「电脑端版本 / 手机端版本」，只有一端时填 `—`。
- 安装页卡片同步显示 `电脑端 v… · 手机端 v…`，不再只显示电脑端版本。
- `tools/gen-docs.mjs` 的 `readmeLocalTable` / `readmeAuthorTable` / `pageCards` 已按此生成，重跑即覆盖。

### 2026-12-16 全部 Local 脚本更新地址改为 raw 直链

- `Local` 全部 20 个脚本的 `@updateURL` / `@downloadURL` 统一指向 `raw.githubusercontent.com` 直链，不再走 GitHub Pages 镜像通道（原先 10 个电脑版指向 `jimmy88666888.github.io/.../scripts/...`）。
- `tools/gen-docs.mjs`：`desktopUrl` 与清单 `update_url`、README 安装表、安装页按钮全部改为 raw，「电脑端安装（镜像）」文案改为「（直链）」，`useMirror` 恒为 false；`docs/scripts/` 副本仍同步，仅作 Pages 站备份展示。
- 注：已装脚本要等对应脚本下一次升版本时，头部新地址才会随更新落到本地；之后就从 raw 取更新。

### 2026-11-28 镜像范围收窄到 Local，Author 改走直链

- `docs/scripts/` 现在只放 `Local` 的电脑版（7 个脚本 + 1 个图标，约 0.9MB），原先镜像的 `Author` 副本（约 6MB）已清理。
- `Author` 的电脑端与手机端统一用 raw 直链，不再经过 Pages 镜像；安装页按钮显示为「电脑端安装（直链）」。
- 手机版脚本的 `@icon` 一并改回 raw 直链（其镜像副本不再发布）。
- 代价：直连 `raw.githubusercontent.com` 受限的网络里，`Author` 脚本的电脑端拿不到更新；`Local` 电脑端仍走镜像，不受影响。

### 2026-11-28 电脑端镜像改由 GitHub Pages 发布

- 电脑端 `@updateURL` / `@downloadURL` / `@icon` 改为 Pages 镜像 `scripts/` 路径；手机端保持 raw 直链。
- `tools/gen-docs.mjs` 新增镜像发布：每次生成时把全部脚本（含 `icon.svg`）同步到 `docs/scripts/`，并清理已删脚本的副本。
- 取消「通用脚本只给一个默认安装入口」的合并：电脑端与手机端各自独立入口与通道。
- 拆出「视频播放页竖排剧集名 - 手机版」（该脚本原先一份兼顾两端），与「- 电脑版」各自独立更新。
- 因更新地址再次变化，**已安装的脚本仍需按新链接重装一次**。

### 2026-11-26 目录重构为 Local / Author

- 顶层由 `edge-userscripts/` 下的 `pc/` + `mobile/` 平台分层，改为 `Local/` + `Author/` 作者分层；每个脚本一个同名子目录，电脑版与手机版同目录共存。
- 全部 21 个脚本的 `@updateURL` / `@downloadURL` 改到新路径；安装页、`updates.json`、`tools/sync.mjs`、CI 一并适配，同步器改为按 `rec.file`（仓库内相对路径）生成地址。
- 旧版归档位置统一为 `<脚本目录>/archive/<版本>.user.js`；`auto-push.ps1` 的归档、收件箱摄取、远端核验逻辑同步改为新落位规则（新脚本默认进 `Local/<脚本名>/`，已存在则原地替换）。
- 因路径变化，**已安装的脚本需按新链接重装一次**，之后恢复自动更新。

### 2026-11-25 电脑端 / 手机端拆分（其平台分层已被 2026-11-26 结构调整取代）

- 每个脚本拆成电脑端 / 手机端两份独立文件，电脑端走 jsDelivr、手机端走 raw；上游同步按两份分别重写更新地址。

### 2026-11-24 更新通道调整

- 6 个脚本改为本地身份（`@namespace` 统一为 `local.*`）：HTML5 增强合并版、HTML5 手机版、EdgeDL、视频全屏显示时间、视频剧集信息显示、Markdown。

### 2026-11-24 合并记录

- 从导出包并入：EdgeDL `2.3.3-local-float-toggle`、HTML5 手机版 `72.09`、全网VIP视频 `3.2.1`；Universal Post → Markdown 归档 `2.9.4`。

## 本地维护

```bash
node tools/sync.mjs --dry-run   # 只看上游有没有新版
node tools/sync.mjs             # 对比上游并更新电脑版 / 手机版两份
git diff
git commit -am "chore: sync upstream"
```

同步需能访问 `update.greasyfork.org` / `userscripts.adtidy.org`（Node 18+ 自带 fetch）。

## 许可与版权

- 本仓库自身的工具、文档与安装页（`tools/`、`docs/`、`README.md`、`.github/`、`LICENSE`）以 **MIT** 授权，全文见根目录 [`LICENSE`](LICENSE)（MIT License, Copyright (c) 2026 Jimmy88666888）。
- `Local/` 下由本仓库维护的脚本同样以 **MIT** 授权，每个文件头部都带齐三行元数据：

  ```js
  // @author       Jackson Smith
  // @copyright    Copyright (c) 2026 Jimmy88666888 (https://github.com/Jimmy88666888)
  // @license      MIT
  ```

- `Author/` 收录的第三方脚本版权与许可**归原作者所有**，其 `@author`、`@license`、`@copyright` 与原始头部一律原样保留，不在本仓库 MIT 授权范围内；引用或再分发前请核对上游许可。
- 使用这些脚本即表示你自行承担风险：脚本只在本机浏览器里改页面样式与交互，不做数据回传；涉及影视站点的页面结构、DRM 与会员权益，仍以各站点用户协议为准。
