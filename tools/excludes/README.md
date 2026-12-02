# 通用 @exclude 基线

这里放的是「所有自用脚本都该排除的页面」规则，避免每加一个新脚本就重新翻一遍旧脚本抄头部。

## 文件

| 文件 | 作用 |
| --- | --- |
| `common-excludes.txt` | 基线清单，按分组带注释；每行就是可直接粘贴的 `@match` 规则（`*://...`） |
| `userscript-blacklist.txt` | 油猴全局黑名单（推荐版 101 条）：人机验证、登录账号、支付钱包、网银、邮箱、办公协作、政务、密码管理器 |
| `userscript-blacklist-extra.txt` | 黑名单可选组（19 条）：社交信息流 + 短视频整站；会让「网页转 Markdown」在这些站点失效，按需追加 |
| `userscript-blacklist.md` | 黑名单分组说明、与 `@exclude` 的分工、冲突自检结论与局限 |
| `../apply-excludes.mjs` | 把清单里缺的规则补进目标脚本，并按需升 patch 版本 |

## 用法

```bash
# 只看命中情况，不改文件
node tools/apply-excludes.mjs --all --dry-run

# 全量补齐（幂等：已含的不会重复加，没缺项的脚本不会被改动）
node tools/apply-excludes.mjs --all

# 只处理某个脚本
node tools/apply-excludes.mjs Local/xxx/xxx.user.js
```

补规则时的行为：

1. 只追加清单里有、脚本里没有的行，不删不改已有规则；
2. 插在最后一条 `@exclude` 之后，缩进照抄那一行；脚本原本没有 `@exclude` 时插到最后一条 `@grant`/`@match` 之后；
3. 只有真的加了行才升版本：`x.y.z → x.y.z+1`，两段版本 `x.y → x.y+1`，后缀（`-mobile`、`-fab`、`-merged`）保留；
4. 规则全部来自清单，工具不做任何推断。

## 分组口径

- **支付与网银**：支付宝/微信支付/银联/PayPal/Stripe 及各银行网银。
- **登录与账号**：Google/Microsoft/Apple/淘宝/京东/百度/小米的登录页。
- **邮箱**：Gmail、Outlook、网易/QQ 邮箱。
- **办公协作**：飞书、Lark、钉钉、Office、Notion。
- **政务**：`gov.cn`。
- **人机验证**：reCAPTCHA、Cloudflare 挑战、hCaptcha、Arkose、极验、网易易盾、AWS WAF、腾讯/百度验证码、Bing 验证路径。

## 新增规则的约定

1. 先确认它是「所有脚本都不该跑」的页面，而不是某个脚本专属的敏感区（脚本专属的留在该脚本头部）；
2. 追加到 `common-excludes.txt` 对应分组下，保持 `*://域名/路径` 形式；
3. 跑一次 `node tools/apply-excludes.mjs --all --dry-run`，确认预期命中的脚本列表；
4. 提交时在 message 里写清新增了哪类站点。

## 已知边界

- 只拦「独立验证页 / 验证服务 iframe」。同域挑战页（Cloudflare 的 “Just a moment…”、国内滑块弹层）域名没变，`@exclude` 拦不到，需要脚本内运行时守卫。
- `Author/` 下的上游同步脚本不适用：`tools/sync.mjs` 会用上游版本覆盖头部。