# 本地脚本（Local）规范 / Local Userscript Rules

本目录收录自用的 Tampermonkey 用户脚本。为保证可维护与合规，所有脚本须遵守以下规则。

This folder holds my personal Tampermonkey userscripts. Every script must follow the rules below.

## 规则 / Rules

1. **脚本头信息 / Header fields**：必须包含 `@name` 与中英双语名称（`@name:en`，或英文 `@name` 搭配 `@name:zh-CN`）、`@description` 与中英双语说明（`@description:en` 或 `@description:zh-CN`）、`@author`、`@version`、`@icon`。PC 版与手机版成对维护，手机版由电脑版同源生成。
   Every script must declare `@name` plus a Chinese/English name pair, `@description` plus a Chinese/English description pair, `@author`, `@version` and `@icon`. Desktop and mobile builds are maintained as a pair; the mobile build is generated from the desktop source.
2. **变动说明 / Changelog**：只保留最近 **5** 次，写在 `@changelog` 或头部注释块中；新增一条即删除最旧一条。
   Keep only the **5** most recent changelog entries (as `@changelog` lines or a header comment block); adding a new entry drops the oldest one.
3. **双端版本号 / Version parity**：同一目录下电脑版与手机版 `@version` 必须相同；只改一端时同步另一端，并记一条“统一双端版本号”。
   Desktop and mobile builds in the same folder must share one `@version`; when only one side changes, sync the other and record a “unified version” entry.
4. **合规 / Compliance**：变动说明只描述本脚本自身的改动，不引用、不抄录第三方脚本的更新内容、实现描述或代码注释，避免侵权。参考公开思路时以自身实现重写并只描述功能结果。
   Changelog entries describe this script's own changes only. Do not quote or paraphrase third-party scripts' changelogs, implementation notes or comments; independent implementations are described by their results.
5. **图标 / Icon**：统一用 `https://jimmy88666888.github.io/Script-updated/scripts/Local/<目录>/icon.svg`，或内联 data URI；引用仓库内图标时文件必须真实存在。
   Prefer the gh-pages icon URL above or an inline data URI; any repo-relative icon must exist.
6. **安全 / Safety**：本机地址、内网、登录/支付页面及含密码框页面不注入脚本。
   Never inject on localhost, intranet, login/payment pages or pages with password inputs.

## 脚本索引 / Index

| 目录 Folder | 脚本 Script | 版本 Version |
| --- | --- | --- |
| CloudLink | CloudLink PC | 1.0.6 |
| edge-dl | EdgeDL 下载接管（电脑版 / 手机版） | 3.1.4 |
| html5-video | HTML5 视频播放手势工具（电脑版 / 手机版） | 100.0.6 |
| LinkSwift-CloudLink | 云链直链助手（手机版） | 1.2.2 |
| multi-engine-search | 多引擎搜索（电脑版 / 手机版） | 10.8.1 |
| universal-post-to-markdown | 帖子转 Markdown（电脑版 / 手机版） | 3.2.14 |
| universal-web-recorder | 网页录制器（电脑版 / 手机版） | 1.17.0 |
| video-episode-info | 视频剧集信息显示（电脑版 / 手机版） | 10.1.4 |
| video-fullscreen-clock | 全屏时间显示（电脑版 / 手机版） | 1.0.8 |
| video-subtitle-adjust | 视频字幕外挂调节（电脑版 / 手机版） | 2.0.21 |

安装地址 / Install: `https://jimmy88666888.github.io/Script-updated/scripts/Local/<目录>/<脚本文件>`，仓库 / Repo: <https://github.com/Jimmy88666888/Script-updated>。

