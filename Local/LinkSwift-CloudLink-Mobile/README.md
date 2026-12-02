# LinkSwift CloudLink 手机版

国内八网盘 + 国际三盘的**手机**直链获取脚本。由 [LinkSwift 手机版](../LinkSwift-Mobile/LinkSwift-Mobile.user.js) 与 [CloudLink Mobile](../CloudLink-Mobile/CloudLink-Mobile.user.js) 合并而来。

## 功能

**国内**（沿用 LinkSwift）

- 百度 / 阿里云盘（含 alipan）/ 中国移动云盘 / 天翼云盘 / 迅雷云盘 / 夸克 / UC / 123 云盘（含 123684 / 123865 / 123952 / 123912）
- 分享页自动复制「链接 + 提取码」
- 一键复制 **1DM+** / **ytdlnis** 格式（含 UA、Referer、文件名）

**国际**（取自 CloudLink）

- Google Drive：文件页、文件夹页批量、`drive.usercontent` 下载确认页自动放行
- OneDrive / SharePoint：分享链转下载链，页面内下载链接自动收集
- Dropbox：`dl=1` 直链与 `dl.dropboxusercontent.com` raw 直链两种
- `1drv.ms` 短链：走 LinkSwift 的 `getFinal` 跟随跳转解析，不再只提示"自己打开"

## 两套 UI 互不干扰

- 国内网盘：仍用页面内「下载助手」按钮 + 下拉菜单
- 国际网盘：右下角固定「直链」圆钮，点开为文件列表，每行 1DM+ / ytdlnis / 直链 / 其他
- 国际盘页面的样式统一走 `base.addStyle`，类名前缀 `plc-`，与 `pl-*` 不冲突；面板复用 Swal，主题、关闭、层叠与国内盘一致

## 安装

**https://jimmy88666888.github.io/Script-updated/scripts/Local/LinkSwift-CloudLink-Mobile/LinkSwift-CloudLink-Mobile.user.js**

备选（raw）：`https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/LinkSwift-CloudLink-Mobile/LinkSwift-CloudLink-Mobile.user.js`

装好后请**卸载**旧的 `LinkSwift 手机版` 与 `CloudLink Mobile`，三者 `@match` 高度重叠，同时启用会重复注入。

## 使用

- 国内网盘：勾选文件 → 下载助手 → 获取下载链接 → 复制 → 到 1DM+「从剪贴板添加」
- 国际网盘：打开文件页 → 点右下角「直链」→ 选 1DM+ / ytdlnis / 直链 / raw 直链

## 本版修的问题

| 位置 | 问题 | 处理 |
| --- | --- | --- |
| 阿里云盘分享页 | 「保存后下载」标签缺 `<svg>` 开标签、多一个 `</svg>`，且引用了 sprite 里不存在的 `#pl-icon-fa-save` | 修标签结构，换成已有的 `#pl-icon-fa-cloud-arrow-down` |
| 网盘分派 | 9 条 host 正则的点号未转义（`(pan\|yun).baidu.com` 等），可误匹配相似域名 | 全部转义并加边界锚点 |
| 下载面板 | 残留 `console.log(e, temp, ...)`，每次点下载都向控制台打印链接与令牌 | 删除 |
| ABDM 推送 | 误用 `sendLinkToBitcomet.lock`，与比特彗星共用队列锁 | 改用独立 `sendLinkToABDM.lock` |
| 123 云盘 | 残留爱奇艺广告清理（`#iqiyi-ad-overlay` + `iqiyi_ad_closed`） | 删除 |
| 123 云盘 | 500ms `setInterval` 改写地址，永不停止 | 改为最多 20 次后自行 `clearInterval` |
| `addStyle` | 每次注入样式都 `console.log` DOM 节点 | 删除 |
| `xmlHttpRequest` | `return ...;;` 双分号 | 修正 |
| 头部/体内 | 版本号 4 处不一致（1.1.5 / 1.1.3） | 统一为 `1.2.0-merged` |
| 元数据 | 百度 `disk/timeline` 重复声明；`temp.mode` 初始化成数组却当字符串用 | 去重、改为 `"mobile"` |

CloudLink 侧同时清掉了这些残留：

- `handleGoogleDrive` 文件夹分支里 `all` / `allText` / `all1dm` / `seen.forEach` 等空转代码（重构未收尾）
- `handleOneDrive` 里只写注释不干活的 `[data-id]` 遍历
- `dropboxToDirect` 两个相同的 if/else 分支
- `gdriveFileIdFromUrl` 的 `/d/` 正则过宽（改为长度限定的 id）

## 更新

```
@updateURL   https://jimmy88666888.github.io/Script-updated/scripts/Local/LinkSwift-CloudLink-Mobile/LinkSwift-CloudLink-Mobile.user.js
@downloadURL https://jimmy88666888.github.io/Script-updated/scripts/Local/LinkSwift-CloudLink-Mobile/LinkSwift-CloudLink-Mobile.user.js
```

## 致谢

- [hmjz100 / LinkSwift](https://github.com/hmjz100/LinkSwift)（AGPL-3.0-or-later）
- 上游思路：油小猴「网盘直链下载助手」
- CloudLink 部分为本仓库自研

## 许可

AGPL-3.0-or-later（随 LinkSwift）