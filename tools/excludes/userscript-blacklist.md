# 油猴（Tampermonkey）全局黑名单

两份纯规则清单，一行一条，可直接整段粘贴到 Tampermonkey → 设置 → 安全性 → **用户脚本黑名单**。粘贴后点保存，再刷新页面生效。

| 文件 | 条数 | 用途 |
| --- | --- | --- |
| `userscript-blacklist.txt` | 101 | **推荐**：人机验证 + 登录账号 + 支付钱包 + 网银 + 邮箱 + 办公协作 + 政务 + 密码管理器。不影响现有任何脚本 |
| `userscript-blacklist-extra.txt` | 19 | 可选：社交信息流 + 短视频整站。会让「网页转 Markdown」在知乎/CSDN/小红书等站点失效，按需追加 |

## 分组口径

**人机验证（19）**：reCAPTCHA（含 `google.com/sorry`）、Cloudflare Turnstile 与 `cdn-cgi/challenge-platform` 路径、hCaptcha、Arkose/FunCaptcha、极验、网易易盾、AWS WAF、腾讯 `t.captcha.qq.com`、`captcha.gtimg.com`、百度 `wappass`、Bing `turing`/`challenge`。

**登录与账号（29）**：微软 `account.live.com`、`login.live.com`、`outlook.live.com`、`login.microsoftonline.com`、`login.microsoft.com`；Google `accounts.google.com`；Apple `appleid.apple.com`、`id.apple.com`；Yahoo `login.yahoo.com`；Okta、Auth0、Salesforce；GitHub、GitLab、AWS 控制台登录；Amazon 登录；PayPal 登录；LinkedIn、Facebook、Instagram、Reddit、X/Twitter 的登录流程；国内淘宝/天猫/京东/百度/小米/微博/知乎/QQ 登录。

**支付与钱包（13）**：支付宝、微信支付、财付通、银联、PayPal、Stripe、Adyen、Checkout.com、Payoneer、Wise。

**网银（11）**：工行、建行、中行、农行、招行、交行、中信、浦发、民生、光大、邮储。

**邮箱（10）**：Gmail、Outlook、163、126、QQ 邮箱、新浪邮箱、Yahoo 邮箱、Proton。

**办公协作（9）**：飞书、Lark、钉钉、Office、Office 365、Notion、语雀、Slack、Teams。

**政务（3）**：`gov.cn`、`gov.uk`、`irs.gov`。

**密码管理器（3）**：1Password、LastPass、Bitwarden。

**可选组（19）**：短视频 8（抖音、快手、gifshow、TikTok、西瓜、微视、好看、iesdouyin）；信息流 11（Facebook、fb.com、Instagram、Threads、Reddit、知乎、CSDN、小红书、Pinterest、微博、贴吧）。

## 与脚本内 `@exclude` 的分工

| 方式 | 生效范围 | 优点 | 缺点 |
| --- | --- | --- | --- |
| 脚本 `@exclude`（`tools/excludes/common-excludes.txt`） | 跟着脚本走 | 换设备/重装/分享给别人都有效 | 每个脚本都要维护，新增脚本要记得补 |
| 油猴全局黑名单（本文件） | 本机 Tampermonkey | 一处配置管所有脚本，包括以后装的第三方脚本 | 只在本机有效，清缓存或重装后要重贴 |

建议两边都留：脚本里保证分发安全，本机黑名单兜第三方脚本。

## 冲突自检结果

- 核心 101 条与 `Local/` 下 18 个脚本的 `@match` **无整站冲突**；只有 `*://*/cdn-cgi/challenge-platform/*` 属于路径型，仅在页面加载 Cloudflare 挑战资源的那一刻生效，主页功能不受影响。云盘类（Google Drive、OneDrive、SharePoint、Dropbox、度盘、阿里云盘等）均可正常使用。
- 可选 19 条会整体屏蔽这些站点上的 `universal-post-to-markdown`（网页转 Markdown）：知乎、CSDN、小红书、Pinterest、微博、Reddit、Threads、Instagram、Facebook、fb.com、TikTok。加之前确认这两个脚本在这些站点的用途可放弃。

## 局限

黑名单和 `@exclude` 一样只在**域名/路径**层面拦截。同域挑战页（Cloudflare 的 “Just a moment…”、Google 的 sorry 页、国内滑块验证弹层）域名没变，靠这两者都拦不住，需要在脚本开头做运行时守卫。

## 维护

改规则时同时更新本文件的分组说明与对应 `.txt`，并跑一次自检：确认无重复、格式均为 `*://域名/路径`，且不会命中 `Local/` 脚本要运行的站点。