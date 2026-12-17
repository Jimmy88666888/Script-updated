# 标题容器把时长 / VIP 推广文案拼进剧名，年份被时长正则卷走（苗寨秘事—1935 只剩「苗寨秘事-1」）

### 用户原始 QUERY
> 给出真实站点 https://www.iqiyi.com/v_24744ejhlqc.html （截图：浮层「苗寨秘事-1」，完整标题「苗寨秘事—1935」，2026 年 / 动作战争 / 历史，83 分钟电影）。

### 需求清单
- r1（must）：标题容器里的时长（83分钟）、VIP/奖励推广文案（免费畅看VIP片）不能拼进剧名。
- r2（must）：剧名自带年份（1935）不能被时长剥离正则卷走，不能只剩首字 1。
- r3（must）：纯标题叶子节点不受影响；换集 / 去英文尾巴 / 集数归一化逻辑不变。
- r4（must，delivery）：PC / mobile 双端同步，版本号对齐，旧版归档，updates.json / README / docs 镜像由 gen-docs 重建。

### 环境理解（浏览器实测）
- 站点：iqiyi.com，走通用识别路径（`pickSiteKey()` 返回 `iqiyi`）。
- 标题容器 DOM（`webHead_titleView__Krww+`）内部分三个子节点：
  - `span.webHead_title__Sm9Li`：干净标题「苗寨秘事—1935」；
  - `span.webHead_time__5RzBv`：时长「83分钟」；
  - `span.rewardedVip_anchor__lAcrv`：VIP 推广按钮「免费畅看VIP片」。
- `readHeadTexts()` 原先直接取容器 `textContent`，三者被拼成「苗寨秘事—193583分钟免费畅看VIP片」。

### 根因
- 标题年份 1935 与时长 83 紧贴成数字串 `193583`；`cleanTitle()` 剥时长的正则 `\d{1,5}\s*(分钟|小时|…)` 在长数字串上贪婪匹配，把年份后几位连同时长数字一起剥掉，实测 `193583分钟` → 只剩首字 `1`。
- 复现（抽取真实 `cleanTitle`）：
  - `苗寨秘事—193583分钟免费畅看VIP片` → `苗寨秘事-1 免费畅看片`（年份被削成 1）
  - `苗寨秘事—1935` → `苗寨秘事-1935`（干净串正常）
  - `苗寨秘事—1935-电影-完整版视频在线观看-爱奇艺` → `苗寨秘事-1935`（document.title 有分隔，正常）
- 触发源是带时长/VIP 子节点的标题容器；干净叶子节点与带分隔的 document.title 不受影响。

### 改动
- `titleTextWithoutNoise()` 剥离子节点名单追加：时长（`time / duration / runtime`）、VIP/奖励推广（`reward / vip / anchor`）；原有按钮、链接、info/more/detail/synopsis 子节点照旧剥离。
- `readHeadTexts()` 取标题区文本改用 `titleTextWithoutNoise(el)`（先剥噪声子节点，兜底 `title` 属性），不再直接拼容器 `textContent`。
- 浏览器实测剥离后容器文本 = 「苗寨秘事—1935」，第一候选即干净标题；推荐位标题在后续选择器，不影响主候选。

### 单测 / 验证
- 双端 `node --check` 通过；门控单测 11 例双端一致（换集 / 去英文尾巴 / 补全 / 前缀收缩拦截均不变）。
- `titleTextWithoutNoise` 依赖 DOM，在真实页面 evaluate 验证：剥噪前 `苗寨秘事—193583分钟免费畅看VIP片` → 剥噪后 `苗寨秘事—1935`。

### 交付
- PC `11.7.2.0.0` / mobile `12.6.2.0.0`；changelog 各保留最近 5 条。
- 旧版归档：`archive/11.7.1.0.0.user.js`、`archive/12.6.1.0.0-mobile.user.js`（取自上一提交 blob）。
- `updates.json` / `README.md` / `docs/index.html` 与 PC 镜像已重建，镜像与源码逐字节一致。

### 未解决项与下一步
- 第二候选 `webLongHead` 仍残留「客户端4K播放」尾巴（4K 由噪声词表剥离，「客户端播放」未纳入）；仅在主标题区未渲染时兜底出现，本轮未扩。
- 内置浏览器未装油猴扩展，浮层最终观感需用户在本地浏览器刷新确认；若仍异常，再抓标题区子节点 class 核对剥离名单。
