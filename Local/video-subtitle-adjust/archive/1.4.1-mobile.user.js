// ==UserScript==
// @name         鍦ㄧ嚎瑙嗛瀛楀箷澶栨寕璋冭妭锛堢數鑴戠増锛?// @namespace    local.edge-userscripts/video-subtitle-adjust
// @version      1.4.1
// @changelog   2026-12-05 1.4.1 浣嶇疆寰皟鏀规垚姝ｅ€间笅绉汇€佽礋鍊间笂绉伙紙鍘熸潵鍙湁璐熷€艰兘涓嬬Щ锛屾粦鍧楀線鍙虫媺鍙嶈€屽線涓婄殑闂锛夛細鑼冨洿 -30~150锛屾粦鍧椼€侀潰鏉挎枃妗堛€佽鐩栧眰/澶栨寕瀛楀箷/CSS 涓夊瀹氫綅鍙ｅ緞缁熶竴锛涜€侀厤缃寜 schema 杩佺Щ鏃惰嚜鍔ㄥ彇鍙嶏紝瑙嗚鏁堟灉涓嶅彉
// @changelog   2026-12-05 1.4.0 銆屽瓧骞曠Щ鍒拌繘搴︽潯涓嬫柟銆嶄粠鐖卞鑹轰笓鐢ㄦ敼鎴愰€氱敤鑳藉姏锛氭柊澧炵珯鐐规。妗堬紙鐖卞鑹?鑵捐/浼橀叿/鑺掓灉/B绔?PP瑙嗛/閫氱敤鍏滃簳锛夊悇鑷彁渚涘瓧骞曞眰涓庢帶鍒舵爮閫夋嫨鍣紝鍚屼竴濂楄鐩栧眰寮曟搸鎸夋。妗堝垎鍙戯紱鐖卞鑹洪粯璁ゅ紑锛屽叾浠栫珯鐐瑰湪闈㈡澘鍕鹃€夊悗鍚敤锛涢潰鏉垮紑鍏虫枃妗堥殢褰撳墠绔欑偣鏄剧ず锛涜€侀厤缃噷鐨勫竷灏斿€艰嚜鍔ㄨ縼绉讳负 auto
// @changelog   2026-12-05 1.3.45 鐖卞鑹猴細鎾斁鍣ㄥ簳杈硅创浣忕獥鍙ｅ簳锛堥粯璁ゅ竷灞€/鍏ㄥ睆锛夋椂锛屾妸瑕嗙洊灞傚浐瀹氬帇鍒板睆骞曟渶搴曚竴琛屻€佺洊鍦ㄨ繘搴︽潯涓嬫部锛屼笉鍐嶅脊鍥炴挱鏀炬潯涓婃柟锛涙挱鏀惧櫒涓嬫柟鏈夌┖妗ｆ椂浠嶈创鍦ㄦ帶鍒舵爮涓嬫部
// @changelog   2026-12-05 1.3.44 鐖卞鑹鸿鐩栧眰榛樿寮€鍚紝骞舵寜銆岃皝鐪熺殑鏈夊瓧骞曟枃瀛椼€嶆寫灞傦紙椤甸潰閲屾亽鏈変竴涓摵婊″叏灞忕殑绌哄３ #subtitleContainer锛屾棫閫昏緫涓€鐩存寫鍒板畠锛屼綅缃皟浜嗙湅涓嶅嚭鍙樺寲锛夛紱瑕嗙洊灞傛病鍙栧埌鏂囧瓧鏃朵笉鍐嶉伄鎸″師鐢熷瓧骞曪紱鎺у埗鏍忛€夋嫨琛?.iqp-control-bar
// @changelog   2026-12-05 1.3.43 淇鑵捐瑙嗛锛坴.qq.com锛夎剼鏈畬鍏ㄤ笉鍚敤锛氬ご閮?@exclude *://*.qq.com/* 鏀逛负鎸夋柊闂?闂ㄦ埛瀛愬煙绮剧‘鎺掗櫎锛岃棰戦〉鎭㈠娉ㄥ叆锛涙柊澧?txp 瀛楀箷灞傞€傞厤锛堟渶澶栧眰瀹瑰櫒鍗曠嫭瀹氫綅銆佹枃瀛楄妭鐐瑰彧鍋氭帓鐗堬紝鎺у埗鏍忛噷鐨勩€屽瓧骞曘€嶆寜閽笉鍐嶈璇€夛級
// @changelog   2026-12-04 1.3.42 淇 1.3.41锛氳嚜鍔ㄦ帹閫佹浘鎻愪氦杩囦竴浠芥湭瀹屾垚鐨?1.3.41锛堣皟鐢ㄦ湭瀹氫箟鐨?clearIqMirror锛屽叧闂牱寮忚鐩栨椂浼氭姤閿欙級锛屾湰鐗堣ˉ榻愬苟鍗囧彿锛屽姛鑳藉悓 1.3.41
// @changelog   2026-12-04 1.3.41 鐖卞鑹烘柊澧炪€屽瓧骞曠Щ鍒拌繘搴︽潯涓嬫柟銆嶅紑鍏筹細瀛楀箷鏀圭敱鐙珛瑕嗙洊灞傝创鍦ㄦ帶鍒舵爮涓嬫部锛岀粫寮€鎾斁鍣ㄧ殑 overflow 涓庡眰绾ц鍓紱浣嶇疆寰皟缁х画鐢熸晥锛岃秺杩囪鍙ｅ簳鏃惰嚜鍔ㄦ敹浣?// @changelog   2026-12-04 1.3.40 浣嶇疆寰皟涓嬮檺 -30 鈫?-150px锛涚埍濂囪壓瀛楀箷涓嬬Щ瓒婂嚭鎾斁鍣ㄦ椂涓存椂鏀惧紑绁栧厛瀹瑰櫒 overflow锛屻€岃窛搴曢儴銆嶈皟鍒?0 + 寰皟鎷夊埌搴曞嵆鍙Щ鍒版挱鏀炬潯涓嬫柟
// @changelog   2026-12-04 1.3.39 瀛楀箷鎼滅储鏂板 4 涓潵婧愶細A4k瀛楀箷缃戙€佷吉灏勬墜缃戙€丼ubtitleCat銆丱penSubtitles 涓枃绛涢€夛紙闈㈡澘鍏?7 涓簮锛?// @changelog   2026-12-04 1.3.38 鏂板銆屾寜绔欓厤缃€嶏細澶栬璁剧疆鍙彧璁板埌褰撳墠绔欑偣锛屾湭閰嶇疆绔欑偣娌跨敤鍏ㄥ眬锛涢潰鏉挎柊澧炪€屼綅缃井璋冦€?30~30px锛屽瓧骞曞彲鍦ㄨ创搴曞熀纭€涓婄户缁笅绉?30px
// @changelog   1.3.31 闈㈡澘涓庡瓧骞曟覆鏌撶粏鑺備慨璁紙2214鈫?233 琛岋級
// @changelog   1.3.32 澧炲姞闈炶棰戦〉鎷︽埅锛坕sBlockedHost锛夛紝浠呭湪鏈夋晥瑙嗛椤靛惎鐢?// @changelog   2026-12-02 1.3.33 鍘?video-subtitle-adjust-pages-update 骞跺叆 Local/video-subtitle-adjust 鍙岀鐩綍骞舵敼鍚?-PC锛岃剼鏈悕鍔犮€岋紙鐢佃剳鐗堬級銆嶏紱鐗堟湰鍙峰崌 1 瑙﹀彂瀹㈡埛绔嚜鍔ㄦ洿鏂?// @changelog   2026-12-02 1.3.34 琛ュ叏 1.3.31鈥?.3.32 鍘嗙増鏀瑰姩璇存槑
// @changelog   2026-12-02 1.3.35 闈㈡澘鏂板銆屽浠介厤缃?/ 鎭㈠閰嶇疆銆嶏紝瀵煎嚭/瀵煎叆瀹屾暣閰嶇疆 JSON锛堝瓧鍙枫€佷綅缃€侀鑹层€佹弿杈广€佹渶澶у搴︺€佸揩鎹烽敭绛夛級锛屾崲璁惧鍙師鏍锋仮澶?// @changelog   2026-12-03 1.3.36 鍏ㄥ睆鍏煎锛氱珯鐐瑰 <video> 鏈韩璇锋眰鍏ㄥ睆鏃讹紙澶棰戠瓑锛夋敼鐢卞叾鎾斁鍣ㄥ鍣ㄥ叏灞忥紱鍏ㄥ睆鏃堕潰鏉?鎮诞鎸夐挳/鎻愮ず鑷姩鎼繘鍏ㄥ睆瀛愭爲
// @changelog   2026-12-04 1.3.37 鏂板瀛楀箷绫诲瀷鍒ゆ柇锛氳嚜鍔ㄥ尯鍒嗚蒋瀛楀箷锛堝師鐢熷瓧骞曡建/绔欑偣瀛楀箷灞?鑴氭湰澶栨寕锛変笌纭瓧骞曪紙鐑ц繘鐢婚潰锛岄潬鐢婚潰搴曢儴閲囨牱杈呭姪鍒ゆ柇锛夛紝闈㈡澘椤堕儴鏄剧ず缁撹涓庝緷鎹苟鍙€岄噸鍒ゃ€嶏紱鍙€夌敾闈㈠乏涓婅鏍囨樉绀?// @description  璋冭妭椤甸潰鍐呰棰戝瓧骞曪紙瀛楀彿/棰滆壊/鎻忚竟/鑳屾櫙/浣嶇疆/閫忔槑搴︼級锛涗粎鍦ㄦ湁鏁堣棰戦〉鍚敤锛涙帓闄ゆ悳绱?绀句氦/鐭棰?鐢靛晢/鏂伴椈/鍔炲叕/缃戦摱/AI 绛夐潪闀胯棰戠珯銆?// @author       Jackson Smith
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2212%22%20fill%3D%22%231a1a1a%22%2F%3E%3Ctext%20x%3D%2232%22%20y%3D%2242%22%20text-anchor%3D%22middle%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%23f5f5f5%22%20font-family%3D%22system-ui%2Csans-serif%22%3E瀛?3C%2Ftext%3E%3C%2Fsvg%3E
// @match        *://*/*
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @connect      *
// @run-at       document-body
// @updateURL    https://jimmy88666888.github.io/Script-updated/scripts/Local/video-subtitle-adjust/video-subtitle-adjust-PC.user.js
// @downloadURL  https://jimmy88666888.github.io/Script-updated/scripts/Local/video-subtitle-adjust/video-subtitle-adjust-PC.user.js
// 鍙戝竷鐗堬細涓婇潰涓ゆ潯鎸囧悜鏈粨搴?Pages 鍓湰锛岀鐞嗗櫒鍙嚜鍔ㄦ洿鏂板埌鏂扮増鏈?// ---------- 鎼滅储 / 闂ㄦ埛锛堥潪瑙嗛锛?----------
// @exclude      *://*.google.com/*
// @exclude      *://google.com/*
// @exclude      *://*.baidu.com/*
// @exclude      *://baidu.com/*
// @exclude      *://*.bing.com/*
// @exclude      *://*.sogou.com/*
// @exclude      *://*.so.com/*
// @exclude      *://*.yahoo.com/*
// @exclude      *://*.duckduckgo.com/*
// ---------- 鐧诲綍 / 璐﹀彿 ----------
// @exclude      *://accounts.google.com/*
// @exclude      *://login.microsoftonline.com/*
// @exclude      *://login.live.com/*
// @exclude      *://id.apple.com/*
// @exclude      *://login.taobao.com/*
// @exclude      *://passport.jd.com/*
// @exclude      *://passport.baidu.com/*
// @exclude      *://passport.weibo.com/*
// @exclude      *://login.zhihu.com/*
// @exclude      *://account.xiaomi.com/*
// @exclude      *://*.facebook.com/*
// @exclude      *://facebook.com/*
// @exclude      *://*.fb.com/*
// @exclude      *://fb.com/*
// @exclude      *://*.instagram.com/*
// @exclude      *://instagram.com/*
// @exclude      *://*.threads.net/*
// @exclude      *://threads.net/*
// @exclude      *://*.twitter.com/*
// @exclude      *://twitter.com/*
// @exclude      *://x.com/*
// @exclude      *://*.x.com/*
// @exclude      *://*.linkedin.com/*
// @exclude      *://linkedin.com/*
// ---------- 鐭棰?/ 淇℃伅娴侊紙涓嶈窇瀛楀箷璋冭妭锛?----------
// @exclude      *://*.tiktok.com/*
// @exclude      *://tiktok.com/*
// @exclude      *://*.douyin.com/*
// @exclude      *://douyin.com/*
// @exclude      *://*.iesdouyin.com/*
// @exclude      *://*.reddit.com/*
// @exclude      *://reddit.com/*
// @exclude      *://*.redd.it/*
// @exclude      *://*.snapchat.com/*
// @exclude      *://snapchat.com/*
// @exclude      *://*.kwai.com/*
// @exclude      *://kwai.com/*
// @exclude      *://*.kuaishou.com/*
// @exclude      *://kuaishou.com/*
// @exclude      *://*.gifshow.com/*
// @exclude      *://*.xiaohongshu.com/*
// @exclude      *://xiaohongshu.com/*
// @exclude      *://*.xhslink.com/*
// @exclude      *://*.xiaohongshu.com/*
// @exclude      *://*.rednote.com/*
// @exclude      *://*.likee.video/*
// @exclude      *://likee.video/*
// @exclude      *://*.likeevideo.com/*
// @exclude      *://*.triller.co/*
// @exclude      *://*.pinterest.com/*
// @exclude      *://pinterest.com/*
// @exclude      *://*.pinimg.com/*
// @exclude      *://*.tumblr.com/*
// @exclude      *://tumblr.com/*
// @exclude      *://*.weishi.qq.com/*
// @exclude      *://weishi.qq.com/*
// @exclude      *://*.huoshan.com/*
// @exclude      *://*.huoshanzhibo.com/*
// @exclude      *://*.pipix.com/*
// @exclude      *://*.zuiyou.com/*
// @exclude      *://*.ixigua.com/*
// @exclude      *://ixigua.com/*
// @exclude      *://*.haokan.baidu.com/*
// @exclude      *://haokan.baidu.com/*
// @exclude      *://*.pearvideo.com/*
// @exclude      *://*.band.us/*
// @exclude      *://*.v.qq.com/short*
// ---------- 鏀粯 / 缃戦摱 ----------
// @exclude      *://*.alipay.com/*
// @exclude      *://*.alipay.net/*
// @exclude      *://*.tenpay.com/*
// @exclude      *://pay.weixin.qq.com/*
// @exclude      *://*.paypal.com/*
// @exclude      *://*.stripe.com/*
// @exclude      *://checkout.stripe.com/*
// @exclude      *://*.unionpay.com/*
// @exclude      *://*.95516.com/*
// @exclude      *://*.icbc.com.cn/*
// @exclude      *://*.ccb.com/*
// @exclude      *://*.boc.cn/*
// @exclude      *://*.abchina.com/*
// @exclude      *://*.cmbchina.com/*
// @exclude      *://*.bankcomm.com/*
// @exclude      *://*.citicbank.com/*
// @exclude      *://*.spdb.com.cn/*
// @exclude      *://*.cmbc.com.cn/*
// @exclude      *://*.cebbank.com/*
// @exclude      *://*.psbc.com/*
// ---------- 閭 / 鍔炲叕 ----------
// @exclude      *://mail.google.com/*
// @exclude      *://*.gmail.com/*
// @exclude      *://*.outlook.com/*
// @exclude      *://outlook.live.com/*
// @exclude      *://*.mail.163.com/*
// @exclude      *://mail.qq.com/*
// @exclude      *://*.office.com/*
// @exclude      *://*.office365.com/*
// @exclude      *://*.sharepoint.com/*
// @exclude      *://docs.google.com/*
// @exclude      *://drive.google.com/*
// @exclude      *://*.notion.so/*
// @exclude      *://*.feishu.cn/*
// @exclude      *://*.larksuite.com/*
// @exclude      *://*.dingtalk.com/*
// ---------- 寮€鍙?/ 鏂囨。 / 鐭ヨ瘑 ----------
// @exclude      *://*.github.com/*
// @exclude      *://github.com/*
// @exclude      *://*.gitlab.com/*
// @exclude      *://*.stackoverflow.com/*
// @exclude      *://*.stackexchange.com/*
// @exclude      *://*.wikipedia.org/*
// @exclude      *://*.wikihow.com/*
// @exclude      *://*.zhihu.com/*
// @exclude      *://zhihu.com/*
// @exclude      *://*.csdn.net/*
// @exclude      *://*.juejin.cn/*
// @exclude      *://*.jianshu.com/*
// @exclude      *://*.segmentfault.com/*
// @exclude      *://*.medium.com/*
// @exclude      *://*.quora.com/*
// ---------- 璐墿 / 鐢靛晢 ----------
// @exclude      *://*.taobao.com/*
// @exclude      *://*.tmall.com/*
// @exclude      *://*.jd.com/*
// @exclude      *://*.jd.hk/*
// @exclude      *://*.amazon.com/*
// @exclude      *://*.amazon.cn/*
// @exclude      *://*.amazon.co.jp/*
// @exclude      *://*.amazon.co.uk/*
// @exclude      *://*.ebay.com/*
// @exclude      *://*.ebay.cn/*
// @exclude      *://*.aliexpress.com/*
// @exclude      *://*.alibaba.com/*
// @exclude      *://*.1688.com/*
// @exclude      *://*.pinduoduo.com/*
// @exclude      *://*.yangkeduo.com/*
// @exclude      *://*.suning.com/*
// @exclude      *://*.douban.com/*
// @exclude      *://*.smzdm.com/*
// @exclude      *://*.dangdang.com/*
// @exclude      *://*.apple.com/shop*
// @exclude      *://*.apple.com.cn/shop*
// ---------- 鏂伴椈 / 闂ㄦ埛 / 璧勮 ----------
// @exclude      *://*.news.yahoo.com/*
// @exclude      *://*.cnn.com/*
// @exclude      *://*.bbc.com/*
// @exclude      *://*.bbc.co.uk/*
// @exclude      *://*.nytimes.com/*
// @exclude      *://*.reuters.com/*
// @exclude      *://*.bloomberg.com/*
// @exclude      *://*.theguardian.com/*
// @exclude      *://*.forbes.com/*
// @exclude      *://*.wsj.com/*
// @exclude      *://*.people.com.cn/*
// @exclude      *://*.xinhuanet.com/*
// @exclude      *://*.cctv.com/*
// @exclude      *://*.china.com/*
// @exclude      *://*.china.com.cn/*
// @exclude      *://*.sina.com.cn/*
// @exclude      *://*.sina.cn/*
// @exclude      *://*.sohu.com/*
// @exclude      *://news.qq.com/*
// @exclude      *://new.qq.com/*
// @exclude      *://sports.qq.com/*
// @exclude      *://ent.qq.com/*
// @exclude      *://tech.qq.com/*
// @exclude      *://finance.qq.com/*
// @exclude      *://auto.qq.com/*
// @exclude      *://house.qq.com/*
// @exclude      *://games.qq.com/*
// @exclude      *://edu.qq.com/*
// @exclude      *://t.qq.com/*
// 娉ㄦ剰锛氳繖閲屼笉鑳藉啀鍐?*://*.qq.com/* 鈥斺€?鑵捐瑙嗛鍦?v.qq.com锛屾暣鍩?exclude 浼氭妸瑙嗛椤典竴璧锋尅鍦ㄨ剼鏈箣澶栵紱
// 鍏朵綑闈炶棰戝瓙鍩熺敱杩愯鏃?isBlockedHost 鎷︽埅锛屼笉浼氳娉ㄥ叆
// @exclude      *://*.163.com/*
// @exclude      *://*.ifeng.com/*
// @exclude      *://*.thepaper.cn/*
// @exclude      *://*.jiemian.com/*
// @exclude      *://*.caixin.com/*
// @exclude      *://*.36kr.com/*
// @exclude      *://*.huxiu.com/*
// @exclude      *://news.google.com/*
// ---------- 绀句氦 / 绀惧尯 / 鍗虫椂閫氳 ----------
// @exclude      *://*.weibo.com/*
// @exclude      *://weibo.com/*
// @exclude      *://*.weibo.cn/*
// @exclude      *://*.discord.com/*
// @exclude      *://*.discord.gg/*
// @exclude      *://*.slack.com/*
// @exclude      *://*.telegram.org/*
// @exclude      *://*.t.me/*
// @exclude      *://web.telegram.org/*
// @exclude      *://*.whatsapp.com/*
// @exclude      *://web.whatsapp.com/*
// @exclude      *://*.messenger.com/*
// @exclude      *://*.line.me/*
// @exclude      *://*.teams.microsoft.com/*
// @exclude      *://teams.microsoft.com/*
// @exclude      *://*.webex.com/*
// @exclude      *://*.zoom.us/*
// @exclude      *://*.meetup.com/*
// ---------- 鍦板浘 / 鍑鸿 / 鏈湴 ----------
// @exclude      *://*.maps.google.com/*
// @exclude      *://maps.google.com/*
// @exclude      *://*.google.com/maps*
// @exclude      *://*.amap.com/*
// @exclude      *://*.gaode.com/*
// @exclude      *://*.map.baidu.com/*
// @exclude      *://map.baidu.com/*
// @exclude      *://*.mapbox.com/*
// @exclude      *://*.openstreetmap.org/*
// @exclude      *://*.ctrip.com/*
// @exclude      *://*.trip.com/*
// @exclude      *://*.qunar.com/*
// @exclude      *://*.ly.com/*
// @exclude      *://*.booking.com/*
// @exclude      *://*.airbnb.com/*
// @exclude      *://*.expedia.com/*
// ---------- 浜戠洏 / 缃戠洏 / 瀛樺偍 ----------
// @exclude      *://*.dropbox.com/*
// @exclude      *://*.box.com/*
// @exclude      *://*.onedrive.live.com/*
// @exclude      *://onedrive.live.com/*
// @exclude      *://*.sharepoint.com/*
// @exclude      *://*.pan.baidu.com/*
// @exclude      *://pan.baidu.com/*
// @exclude      *://*.aliyundrive.com/*
// @exclude      *://*.alipan.com/*
// @exclude      *://*.jianguoyun.com/*
// @exclude      *://*.icloud.com/*
// ---------- AI / 宸ュ叿绔?----------
// @exclude      *://*.openai.com/*
// @exclude      *://chatgpt.com/*
// @exclude      *://*.chatgpt.com/*
// @exclude      *://*.claude.ai/*
// @exclude      *://claude.ai/*
// @exclude      *://*.anthropic.com/*
// @exclude      *://*.gemini.google.com/*
// @exclude      *://gemini.google.com/*
// @exclude      *://*.bard.google.com/*
// @exclude      *://*.perplexity.ai/*
// @exclude      *://*.poe.com/*
// @exclude      *://*.character.ai/*
// @exclude      *://*.midjourney.com/*
// @exclude      *://*.notion.ai/*
// @exclude      *://*.canva.com/*
// @exclude      *://*.figma.com/*
// @exclude      *://*.adobe.com/*
// @exclude      *://*.microsoft.com/*
// @exclude      *://*.office.com/*
// ---------- 搴旂敤鍟嗗簵 / 绯荤粺 ----------
// @exclude      *://*.apps.apple.com/*
// @exclude      *://apps.apple.com/*
// @exclude      *://*.play.google.com/*
// @exclude      *://play.google.com/*
// @exclude      *://*.microsoft.com/store*
// @exclude      *://*.appstore.com/*
// ---------- 鏀垮簻 / 鏁欒偛鐧诲綍 ----------
// @exclude      *://*.gov.cn/*
// @exclude      *://*.gov/*
// @exclude      *://*.edu.cn/login*
// ---------- 閫氱敤鏁忔劅璺緞 ----------
// @exclude      *://*/login*
// @exclude      *://*/signin*
// @exclude      *://*/signup*
// @exclude      *://*/passport*
// @exclude      *://*/oauth*
// @exclude      *://*/account/login*
// @exclude      *://*/reset*password*
// @exclude      *://*/2fa*
// @exclude      *://*/mfa*
// @exclude      *://*/captcha*
// @exclude      *://*/pay/*
// @exclude      *://*/payment*
// @exclude      *://*/checkout*
// @exclude      *://*/cashier*
// @exclude      *://*/wallet*
// ==/UserScript==

/*
 * ========== 鏀瑰姩璁板綍 ==========
 * v1.3.32  鍔犲己闈炶棰戠珯鎺掗櫎锛氭墿鍏呯數鍟?鏂伴椈/绀句氦IM/鍦板浘/缃戠洏/AI/鐭ヨ瘑绀惧尯 @exclude锛? *         杩愯鏃?isBlockedHost 榛戝悕鍗?+ 闀胯棰戠珯鐧藉悕鍗曪紱hasVideo 瑕佹眰鏈夋晥灏哄锛屽拷鐣ヨ楗板皬瑙嗛
 * v1.0.0  鍒濈増锛氬瓧鍙?棰滆壊/鎻忚竟/鑳屾櫙/鍨傜洿浣嶇疆/閫忔槑搴︼紱闈㈡澘+蹇嵎閿紱瑕嗙洊 video::cue 涓庡父瑙佸瓧骞?DOM
 * v1.1.0  涓绘祦绔欏疄娴嬩慨澶嶏細B绔?bpx/bili-subtitle-x銆乊ouTube caption-window 琛屽唴鏍峰紡銆佺埍濂囪壓 iqp-subtitle銆? *         浼橀叿 subtitle-container銆佽吘璁?瑗跨摐/閫氱敤鎾斁鍣紱鍘绘帀鏄撹浼ゆ寜閽殑瀹芥硾閫夋嫨鍣紱鍏ㄥ睆/SPA 瀹氭椂鍥炲埛
 * v1.2.0  鏂板銆屼粎鍏ㄥ睆鏃跺惎鐢ㄣ€嶏細寮€鍚悗鍙湪缃戦〉鍏ㄥ睆/鍘熺敓鍏ㄥ睆鏃跺簲鐢ㄥ瓧骞曟牱寮? * v1.3.0  鏀剁揣鏉冮檺锛氭墿澶?@exclude锛堟悳绱?绀句氦/閭/缃戦摱/鍔炲叕/鐧诲綍锛夛紝杩愯鏃舵棤 video 涓嶆敞鍏ワ紝鐧诲綍璺緞鐭矾
 * v1.3.1  淇鐖卞鑹哄瓧骞曚笉鏄剧ず锛氭枃鏈牱寮忎笌鍑犱綍瀹氫綅鍒嗙锛屼笉鍐嶅鏁存５ iqp-subtitle 瀛愭爲缁熶竴璁?bottom/opacity
 *         锛堢埗瀛愬眰鍋忕Щ鍙犲姞銆侀€愯閫忔槑搴﹁寮哄埗涓?1 瀵艰嚧澶氳閲嶅彔浜掔浉閬尅锛夛紱鏀逛负鍙鏈€澶栧眰瀛楀箷灞傛寜 px 绮剧‘鏂藉姞锛? *         骞舵帓闄ゆ帶鍒舵爮鎸夐挳/瀛楀箷鑿滃崟/璁剧疆闈㈡澘绛?UI锛涘叏灞忔椂闈㈡澘涓庢偓娴寜閽Щ鍏ュ叏灞忓鍣紝閬垮厤鍘熺敓鍏ㄥ睆涓嬩笉鏄剧ず
 * v1.3.2  闈㈡澘椤堕儴鏂板寮€鍚姸鎬佸窘鏍囷紙寮€/鍏?+ 浠呭叏灞忔彁绀猴紝闅忓嬀閫夋涓?Alt+V 瀹炴椂鍒锋柊锛夛紱
 *         鎮诞鍏ュ彛鏀瑰埌鍙充笂瑙掞紙璺濋《 20px锛夊苟鎹㈡垚姗欌啋绮夆啋绱笎鍙樺浘鏍囷紱闈㈡澘鏀逛负璐村彸涓婅灞曞紑锛涘瓧鍙蜂笂闄?48 鈫?70
 * v1.3.3  瀛楀彿涓婇檺 70 鈫?100锛堥潰鏉挎粦鍧椾笌鏍峰紡鐢熸垚涓ゅ鍚屾澶圭揣锛夛紝浠ョ敤鎴风矘璐寸殑 1.3.2 鍏ㄦ枃涓哄熀鍑嗗悎鍏ワ紝鏈垹鏀瑰叾瀹冮€昏緫
 * v1.3.4  鎮诞鍥炬爣鍐嶄笅绉?20px锛坱op 20 鈫?40锛夛紝闈㈡澘璺熼殢绉诲埌 92px锛涘悗鍔犵殑鐘舵€佹樉绀哄苟鍏ュ師鏈夈€屽惎鐢ㄦ牱寮忚鐩栥€嶈缃锛? *         浣滀负琛屽唴鐘舵€?pill锛屼笉鍐嶅崟鐙崰涓€鏉★紝鍏跺畠璁剧疆椤归『搴忎笉鍙? * v1.3.5  鏂板銆屾湰鍦板鎸傚瓧骞曘€嶏細闈㈡澘閲岄€夋湰鍦?.srt/.vtt/.ass/.ssa 鍗冲彔鍔犳樉绀猴紝鏍峰紡涓庣珯鐐瑰瓧骞曞悓涓€鍙ｅ緞
 *         锛堝瓧鍙?棰滆壊/鎻忚竟/鑳屾櫙/浣嶇疆/閫忔槑搴﹀叏閮ㄥ鐢級锛岃嚜鍔ㄨ瘑鍒?UTF-8 涓?GBK锛涘彲涓€閿竻闄わ紝鍒囬泦/鍏ㄥ睆璺熼殢
 * v1.3.6  闈㈡澘鏂板銆屽湪绾垮瓧骞曘€嶏細鎸夐〉闈㈡爣棰樿瘑鍒綋鍓嶅墽鍚?闆嗘暟锛屼竴閿墦寮€瀛楀箷搴撀稴ubHD路OpenSubtitles 鎼滅储椤碉紱
 *         鏀寔绮樿创瀛楀箷鐩撮摼锛?srt/.vtt/.ass锛屾垨 .zip/.gz 鑷姩瑙ｅ寘锛夎法绔欐媺鍙栧苟鐩存帴鎸傝浇锛岄渶 GM_xmlhttpRequest
 * v1.3.7  鎺ュ叆 OpenSubtitles 瀹樻柟 API锛氶潰鏉垮唴濉?API Key锛堝彧瀛樻湰鏈猴紝涓嶅啓杩涜剼鏈級锛屾悳绱㈠悗鍒楀嚭鍙€夊瓧骞曟潯鐩紝
 *         鐐广€屼笅杞姐€嶇洿鎺ユ媺鍙栨寕杞斤紱璇锋眰鍥哄畾甯﹁嚜瀹氫箟 User-Agent锛堢己 UA 浼氳 Kong 鎷︽垚 403 blocked锛? * v1.3.8  鏂板銆屽瓧骞曟斁杩涘簳閮ㄩ粦鏉°€嶏細鎸?videoWidth/videoHeight 涓庡疄闄呮樉绀烘绠楀嚭鐢婚潰涓嬫柟鐨勯粦杈归珮搴︼紝
 *         鏈夐粦杈规椂鎶婄埍濂囪壓鍘熺敓瀛楀箷灞備笌澶栨寕瀛楀箷锛堟湰鍦?鍦ㄧ嚎锛夊帇杩涢粦鏉￠噷灞呬腑鏄剧ず锛屼笉鍐嶇洊浣忓奖鐗囩敾闈紱
 *         鏃犻粦杈癸紙鎴?object-fit: cover锛夋椂缁存寔鍘熴€岃窛搴曢儴 %銆嶅畾浣嶏紝闈㈡澘鍙殢鏃跺紑鍏? * v1.3.9  瀹炴祴鍚庝慨澶嶏紙鏈満鐗堬級锛? *         [P1] 淇銆屽惎鐢ㄦ牱寮忚鐩栥€嶆椂鏈湴/鍦ㄧ嚎澶栨寕瀛楀箷灞?CSS 鏁村潡娌¤緭鍑衡€斺€斿瓧骞曟鍓嶄細鎺夊埌椤甸潰搴曢儴鍙樻垚
 *              鏅€氭枃瀛椼€佸瓧鍙?鎻忚竟/浣嶇疆鍏ㄩ儴涓嶈窡闅忥紱鐜板湪涓夌鍒嗘敮閮戒細甯︿笂 #vsa-local-sub 鏍峰紡
 *         [鎬ц兘] 鏍峰紡鍐呭涓嶅彉鏃朵笉鍐嶉噸鍐?<style>锛汳utationObserver 澧炲姞 250ms 鏈€灏忛棿闅旓紙寮瑰箷椤典笉鍐嶆瘡甯ч噸寤?CSS锛? *         [浣撻獙] 闈㈡澘鍏抽敭璇嶄紭鍏堢敤褰撳墠椤甸潰鏍囬璇嗗埆锛屼笉鍐嶈涓婁竴閮ㄥ墽鐨勫叧閿瘝椤舵帀锛涖€屾仮澶嶉粯璁ゃ€嶄笉鍐嶉噸澶嶅爢绉潰鏉挎牱寮忥紱
 *               鎮诞鎸夐挳鏀寔鎷栧姩骞惰浣忎綅缃紝闈㈡澘鑷姩璐村埌鎸夐挳涓嬫柟锛汷penSubtitles 鍒楄〃瀹㈡埛绔埅鏂负 12 鏉★紱Key 杈撳叆妗嗘敼瀵嗙爜鍨? *         [鍏煎] 鍏ㄥ睆鍒ゅ畾澧炲姞銆岃创杈广€嶆牎楠岋紝閬垮厤灏忕獥鍙ｆ挱鏀惧櫒姣旇鍙ｈ繕澶ф椂琚鍒ゆ垚宸插叏灞忥紱澶?video 椤甸潰浼樺厛鍙栨鍦ㄦ挱鏀?闈㈢Н鏈€澶х殑
 * v1.3.10 鏂板銆屽幓榛戣竟路瑁佸垏閾烘弧銆嶏細2.35:1 鐢靛奖鍦?16:9 鎾斁鍣ㄩ噷涓婁笅鐣欓粦鏃讹紝鍕鹃€夊悗鎶?video 鏀规垚 object-fit: cover锛? *         鐢婚潰濉弧鎾斁鍣紙浠ｄ环鏄乏鍙充袱渚ц瑁佹帀锛夛紱鍏抽棴寮€鍏虫垨绂诲紑鍏ㄥ睆绔嬪嵆杩樺師鍘熸潵鐨?object-fit銆? *         鍚屾椂鎶娿€屽瓧骞曟斁杩涘簳閮ㄩ粦鏉°€嶆墿灞曞埌绔欑偣瀛楀箷灞備笌鍘熺敓 ::cue锛氶粦杈瑰瓨鍦ㄦ椂鎸?px 搴曡窛鏀惧埌榛戞潯涓績锛? *         瀛楀彿鏀句笉杩涢粦鏉℃椂璐撮粦鏉′笅娌匡紝涓嶅啀閫€鍥炵敾闈腑閮? * v1.3.14 鍘婚粦杈规墿灞曚负涓婁笅/宸﹀彸榛戣竟閮界敓鏁堬細4:3 绛夊唴瀹逛細瑁佸垏閾烘弧鍏ㄥ睆锛岀珫灞忎繚鎸佸師鏍凤紱
 *         鏃犻粦杈逛笉瑁佸垏锛屽垏鍒版棤榛戣竟鐗囨簮鑷姩杩樺師
 * v1.3.13 鍘婚粦杈逛粎鍦ㄦ娴嬪埌涓婁笅榛戣竟鏃惰鍒囷細cover/fill/none 鎴栧彧鏈夊乏鍙抽粦杈圭殑椤甸潰淇濇寔鍘熸牱锛? *         鏃犻粦杈规椂鍕鹃€変細鎻愮ず銆屽幓榛戣竟涓嶇敓鏁堛€嶏紝瑁佸垏涓垏鍒版棤榛戣竟瑙嗛涔熶細鑷姩杩樺師
 * v1.3.11 銆屽惎鐢ㄦ牱寮忚鐩栥€嶈繖琛屽姞鏄惧紡鐘舵€佹枃瀛楋細寮€鍚樉绀恒€岋紙寮€锛夈€嶃€佸叧闂樉绀恒€岋紙鍏筹級銆嶏紝
 *         鍕鹃€夋銆丄lt+V 蹇嵎閿€佹仮澶嶉粯璁ら兘浼氬悓姝ュ埛鏂帮紙鏃佽竟鍘熸湁鐨勭姸鎬?pill 淇濈暀锛? * v1.3.17 YouTube 瀹炴祴寮哄寲锛? *         [閫夋嫨鍣╙ 琛ュ厖 .ytp-caption-window / .caption-window span锛屽鍣ㄥ己鍒跺眳涓紙left:50% + translateX锛? *         [琛屽唴鏍峰紡] 杞浠庛€屽彧鍒?font-size銆嶅崌绾т负瀵?segment 寮哄埗鍐欏洖瀛楀彿/瀛楅噸/棰滆壊/鎻忚竟/鑳屾櫙/閫忔槑搴?琛岄珮
 *                   锛圷ouTube 浼氭寔缁噸鍐?inline锛岀函 CSS !important 鍦ㄩ儴鍒嗗満鏅細杈擄級
 *         [闂撮殧] 绾犳闂撮殧 1500ms 鈫?1200ms锛屽搷搴旀洿蹇笖浠嶈交閲? * v1.3.18 鍘讳笂涓嬮粦杈归噸鐐逛紭鍖栵細
 *         [妫€娴媇 naturalBar 鈫?analyzeBars锛氱簿纭尯鍒?letterbox锛堜笂涓嬶級/ pillarbox锛堝乏鍙筹級锛屾寜婧愭瘮渚嬩笌瀹瑰櫒姣斾緥璁＄畻
 *         [搴旂敤] cover 鍚庡己鍒?object-position:center锛屽苟鍦?video 鏈摵婊℃椂琛?width/height:100%锛涘凡鐢熸晥鏃朵粛鍙嶅鍐欏洖闃茬珯鐐硅鐩? *         [杩樺師] 瀹屾暣鎭㈠ object-fit / object-position / 鎴戜滑鍔犺繃鐨勫楂? *         [浣撻獙] 闈㈡澘鏂囨涓?toast 鍖哄垎銆屽凡鍘婚櫎涓婁笅榛戣竟銆嶄笌銆屽凡鍘婚櫎宸﹀彸榛戣竟銆? * v1.3.19 B绔欏疄娴嬮€傞厤锛? *         [瀹氫綅] 鏂扮増鐪熸鎺у埗 bottom 鐨勬槸 .bpx-player-subtitle-panel-position锛屽凡琛ュ叏骞惰鐩?data-screen=web/full
 *         [鏂囧瓧] 寮哄埗鏍峰紡瑕嗙洊 panel-text / bili-subtitle-x锛屼笌 YouTube 鍚岀骇杞鍐欏洖
 *         [闃插洖寮筣 杞鍚屾鍐欏洖瀹氫綅灞?bottom锛岄伩鍏嶇珯鐐?inline 鎶婂瓧骞曢《鍥炲師浣? * v1.3.20 闈㈡澘鏂板銆岄〉闈㈡偓娴€嶈缃細
 *         [鏄剧ず] 鍙紑鍏抽〉闈㈡偓娴寜閽紙鍏抽棴鍚庝粛鍙敤蹇嵎閿?/ 绠＄悊鍣ㄨ彍鍗曟墦寮€闈㈡澘锛? *         [閿佸畾] 鍙攣瀹氭偓娴寜閽綅缃紝閿佸畾鍚庝笉鍙嫋鍔紱瑙ｉ攣鍚庢仮澶嶆嫋鍔ㄥ苟璁颁綇浣嶇疆
 * v1.3.21 闈㈡澘銆岄〉闈㈡偓娴€嶆柊澧炪€岄殣钘忛〉闈㈣缃偓娴寜閽€嶏細鍕鹃€夊嵆闅愯棌椤甸潰鎮诞鍏ュ彛锛屽揩鎹烽敭 / 绠＄悊鍣ㄨ彍鍗曚粛鍙墦寮€闈㈡澘锛? *         鎵嬫満鐗堟娊灞夊紑鍚堜笉鍐嶆妸宸查殣钘忕殑鎮诞鎸夐挳寮哄埗鏄剧ず鍥炴潵
 * v1.3.22  閫傞厤 Tubi / OnDemandChina / 閰锋挱(kubb.tv) 绛夐潪涓绘祦绔欙紝骞跺姞寮洪€氱敤瀛楀箷閫夋嫨鍣細
 *         [Tubi] #captionsComponent 鍙婂父瑙?caption 瀹瑰櫒
 *         [閫氱敤] .caption / [class*="subtitle-text"] / jwplayer / mediaelement 绛夊父瑙佽妭鐐? *         [绔欑偣] isKnownPlayerPage 澧炲姞 tubitv.com銆乷ndemandchina.com銆乲ubb.tv / m.kubb.tv
 * v1.3.23  鍘婚粦杈瑰己鍖栵紙鍥涘懆锛夛細
 *         [妫€娴媇 鍐呭湀 object-fit 榛戣竟 + 澶栧湀鐩稿鎾斁鍣ㄥ涓荤┖闅欎竴骞惰瘑鍒紱闃堝€?6鈫?px
 *         [搴旂敤] 寮哄埗 width/height/min-* 100%銆佸涓?overflow:hidden锛沷bject-fit 琚帇鏃?transform:scale 鍏滃簳
 *         [杩樺師] 瀹屾暣鎭㈠ transform / min-width / min-height / 瀹夸富 overflow
 * v1.3.37 鏂板銆屽瓧骞曠被鍨嬪垽鏂€嶏細
 *         [鍒ゆ柇] 杞瓧骞?= 鍙垎绂荤殑瀛楀箷鏁版嵁锛堝師鐢?textTrack / 绔欑偣 DOM 瀛楀箷灞?/ 鏈剼鏈鎸傦級锛? *                纭瓧骞?= 鐑ц繘鐢婚潰鐨勬枃瀛椼€傜粨鏋勫眰鍛戒腑鍗冲垽杞瓧骞曪紝鍚﹀垯鐢ㄧ敾闈㈠簳閮ㄩ噰鏍疯緟鍔╁垽鏂? *                锛堣法鍩?DRM 瑙嗛鐢诲竷璇讳笉鍒版椂缁欏嚭鍊惧悜鎬х粨璁猴紝骞舵敞鏄庝緷鎹級
 *         [鏄剧ず] 闈㈡澘椤堕儴甯搁┗鐘舵€?pill + 渚濇嵁璇存槑锛屽彲鐐广€岄噸鍒ゃ€嶉噸鏂版娴嬶紱鍙€夊湪鐢婚潰宸︿笂瑙掓爣鏄剧ず
 * v1.3.41 鐖卞鑹恒€屽瓧骞曟斁鍒拌繘搴︽潯涓嬫柟銆嶏細
 *         [鏂板] 闈㈡澘寮€鍏炽€岀埍濂囪壓锛氬瓧骞曠Щ鍒拌繘搴︽潯涓嬫柟銆嶏細鎶婂綋鍓嶈繖鍙ュ瓧骞曞鍒跺埌鎸?body/鍏ㄥ睆瀹瑰櫒涓婄殑鐙珛瑕嗙洊灞傦紝
 *                鎸夋帶鍒舵爮涓嬫部瀹氫綅銆傚師鐢熷眰琚挱鏀惧櫒 overflow 瑁佸壀銆佹垨琚帶鍒舵爮鐨勫眰绾у帇浣忥紝闈犺礋 bottom 鎼笉鍑哄幓锛? *                鎹㈡垚瑕嗙洊灞傚悗涓庢挱鏀惧櫒鐨勮鍓€佸眰绾ф棤鍏筹紱鏈湴/鍦ㄧ嚎澶栨寕瀛楀箷鍚屾牱璺熷埌鎺у埗鏍忎笅鏂? *         [瀹氫綅] 鏁村潡閬僵寮忓瓧骞曞眰涓嶅啀鐩存帴鏀惧純锛氫紭鍏堝畾浣嶅唴閮ㄦ枃瀛楀潡锛屾壘涓嶅埌灏辨妸閬僵鏀舵垚鍐呭楂樺害鍐嶅畾浣? *         [瑁佸壀] 鏀惧紑绁栧厛瑁佸壀鏀圭湅 overflow-x / overflow-y锛堣ˉ涓?auto/scroll/clip锛夛紝鍚屾椂瑙ｆ帀 clip-path锛? *                鍥炴函灞傛暟 6 鈫?12
 * v1.3.42 淇 1.3.41锛氳嚜鍔ㄦ帹閫佹浘鎻愪氦杩囨湭瀹屾垚鐨?1.3.41锛堣皟鐢ㄦ湭瀹氫箟鐨?clearIqMirror锛屽叧闂牱寮忚鐩栨椂鎶ラ敊锛夛紝琛ラ綈鍚庡崌鍙凤紝鍔熻兘鍚?1.3.41
 * ==============================
 */

(function () {
    'use strict';

    if (window.top !== window.self) return;

    // 闈炶棰戠珯 / 鏁忔劅璺緞锛氳繍琛屾椂鍐嶆尅涓€灞傦紙@exclude 婕忕綉鎴?SPA 鍔ㄦ€佽矾鐢憋級
    function isSensitivePath() {
        const p = (location.pathname + location.search).toLowerCase();
        return /\/(login|signin|signup|register|passport|oauth|authorize|checkout|payment|pay\b|cashier|wallet|2fa|mfa|captcha|reset[-_]?password|cart\b|shoppingcart)/.test(p);
    }
    /** 涓绘満绾ч粦鍚嶅崟锛氭柊闂?鐢靛晢/绀句氦/鍔炲叕/AI 绛夛紝鍗充娇椤甸潰閲屾湁灏?video 涔熶笉鍚姩 */
    function isBlockedHost() {
        const h = (location.hostname || '').toLowerCase();
        if (!h) return true;
        // 鏄庢樉瑙嗛绔欑櫧鍚嶅崟锛氬懡涓垯涓嶆嫤锛堥伩鍏嶈浼ゅ瓙鍩燂級
        if (/(^|\.)(youtube\.com|youtu\.be|bilibili\.com|b23\.tv|iqiyi\.com|youku\.com|mgtv\.com|v\.qq\.com|pptv\.com|tubitv\.com|ondemandchina\.com|kubb\.tv|netflix\.com|disneyplus\.com|primevideo\.com|twitch\.tv|hulu\.com|max\.com|hbomax\.com|vimeo\.com|dailymotion\.com|youku\.tv)$/.test(h)) {
            return false;
        }
        return (
            /(^|\.)(google\.|baidu\.|bing\.|sogou\.|so\.com|duckduckgo\.|yahoo\.)/.test(h) ||
            /(^|\.)(facebook\.|fb\.com|instagram\.|threads\.net|twitter\.|x\.com|linkedin\.|tiktok\.|douyin\.|kuaishou\.|kwai\.|reddit\.|snapchat\.|pinterest\.|tumblr\.|weibo\.|xiaohongshu\.|xhslink\.|likee\.)/.test(h) ||
            /(^|\.)(taobao\.|tmall\.|jd\.com|jd\.hk|amazon\.|ebay\.|aliexpress\.|alibaba\.|1688\.|pinduoduo\.|yangkeduo\.|suning\.|smzdm\.)/.test(h) ||
            /(^|\.)(github\.|gitlab\.|stackoverflow\.|stackexchange\.|wikipedia\.|zhihu\.|csdn\.net|juejin\.|jianshu\.|segmentfault\.|medium\.|quora\.)/.test(h) ||
            /(^|\.)(sina\.com|sina\.cn|sohu\.com|163\.com|ifeng\.com|thepaper\.cn|jiemian\.|caixin\.|36kr\.|huxiu\.|people\.com\.cn|xinhuanet\.|cctv\.com)/.test(h) ||
            /(^|\.)(qq\.com)$/.test(h) || // 鑵捐涓诲煙璧勮/绀句氦锛涜棰戝湪 v.qq.com 宸茬櫧鍚嶅崟
            /(^|\.)(discord\.|slack\.|telegram\.|whatsapp\.|messenger\.|zoom\.us|webex\.|teams\.microsoft\.)/.test(h) ||
            /(^|\.)(amap\.|gaode\.|map\.baidu|mapbox\.|openstreetmap\.|ctrip\.|trip\.com|qunar\.|booking\.|airbnb\.)/.test(h) ||
            /(^|\.)(dropbox\.|box\.com|onedrive\.|pan\.baidu|aliyundrive\.|alipan\.|jianguoyun\.|icloud\.)/.test(h) ||
            /(^|\.)(openai\.|chatgpt\.|claude\.ai|anthropic\.|perplexity\.|poe\.com|character\.ai|gemini\.google|canva\.|figma\.|adobe\.)/.test(h) ||
            /(^|\.)(alipay\.|paypal\.|stripe\.|unionpay\.|tenpay\.)/.test(h) ||
            /(^|\.)(office\.com|office365\.|sharepoint\.|notion\.so|feishu\.|larksuite\.|dingtalk\.)/.test(h) ||
            /(^|\.)(gov\.cn|gov$)/.test(h)
        );
    }
    if (isSensitivePath() || isBlockedHost()) return;

    const STORAGE_KEY = 'video_subtitle_adjust_cfg_v1';
    const STYLE_ID = 'vsa-subtitle-style';
    const PANEL_ID = 'vsa-settings-panel';
    const FAB_ID = 'vsa-fab';

    const DEFAULTS = {
        schema: 3,             // 閰嶇疆缁撴瀯鐗堟湰锛氳€侀厤缃紙鏃犳瀛楁鎴栨洿灏忥級鐢ㄤ簬杩佺Щ鍒ゆ柇
        enabled: true,
        fontSize: 22,          // px
        fontWeight: 600,
        color: '#ffffff',
        strokeColor: '#000000',
        strokeWidth: 1.5,      // px 鎻忚竟寮哄害锛坱ext-shadow 灞傛暟锛?        bgColor: '#000000',
        bgOpacity: 0.45,
        bottom: 12,            // % 璺濆簳閮?        bottomOffset: 0,       // px锛氫綅缃井璋冿紝姝ｅ€?= 缁х画涓嬬Щ锛堟渶澶?150锛屽彲瓒婅繃鎾斁鏉★級锛岃礋鍊?= 涓婄Щ锛堟渶澶?30锛?        iqBelowBar: 'auto',    // 瀛楀箷鎼埌杩涘害鏉′笅鏂癸紙鐙珛瑕嗙洊灞傦級锛?auto' = 鎸夌珯鐐规。妗堢殑榛樿鍊硷紙鐖卞鑹洪粯璁ゅ紑锛屽叾浣欑珯鐐归粯璁ゅ叧锛夛紱true/false = 鐢ㄦ埛鏄惧紡鎸囧畾
        perSite: false,        // 鎸夌珯鍗曠嫭閰嶇疆锛氬瑙傝缃彧璁板埌褰撳墠绔欑偣锛屾湭閰嶇疆绔欑偣娌跨敤鍏ㄥ眬
        letterbox: true,       // 鏈夊簳閮ㄩ粦杈规椂鎶婂瓧骞曞帇杩涢粦鏉￠噷锛堟棤榛戣竟浠嶆寜 bottom%锛?        cropBars: false,       // 鍘诲洓鍛ㄩ粦杈癸細letterbox 瑁佸乏鍙炽€乸illarbox 瑁佷笂涓嬶紝澶栧湀绌洪殭涓€骞跺帇鎺?        opacity: 1,
        letterSpacing: 0,
        lineHeight: 1.35,
        maxWidth: 90,          // %
        fullscreenOnly: false, // 浠呭叏灞忔椂搴旂敤瀛楀箷鏍峰紡
        fabVisible: true,      // 鏄惁鏄剧ず椤甸潰鎮诞鍏ュ彛鎸夐挳
        fabLocked: false,      // 閿佸畾鎮诞鎸夐挳浣嶇疆锛岄攣瀹氬悗涓嶅彲鎷栧姩
        hotkeyPanel: 'Alt+C',
        hotkeyToggle: 'Alt+V',
        subQuery: '',          // 涓婃鎼滅储鐢ㄧ殑鍓у悕锛涢潰鏉夸紭鍏堢敤褰撳墠椤甸潰鏍囬璇嗗埆
        searchSite: 'subhd',   // zimuku / subhd / a4k / assrt / subtitlecat / opensubtitles / osorg锛堝瓧骞曞簱鐜版寕楠岃瘉鐮佸锛岄粯璁ゆ敼 SubHD锛?        autoSearch: true,      // 鎵撳紑闈㈡澘鏃惰嚜鍔ㄦ悳绱㈠湪绾垮瓧骞曪紱鍚屽墽鍚岀珯鍙悳涓€娆?        osApiKey: '',          // OpenSubtitles API Key锛氬彧瀛樻湰鏈猴紙GM/鏈湴瀛樺偍锛夛紝涓嶅啓杩涜剼鏈?        fabPos: null,          // 鎮诞鎸夐挳鎷栧姩鍚庣殑浣嶇疆 { left, top }锛沶ull 鐢ㄩ粯璁ゅ彸涓婅
        subTypeBadge: false,   // 鐢婚潰宸︿笂瑙掓爣鏄剧ず銆岃蒋瀛楀箷/纭瓧骞曘€嶏紱闈㈡澘鍐呯殑鍒ゆ柇缁撴灉濮嬬粓鏄剧ず
    };

    const SITE_STORAGE_KEY = 'video_subtitle_adjust_site_v1';
    const SITE_KEYS = ['fontSize', 'fontWeight', 'color', 'strokeColor', 'strokeWidth', 'bgColor', 'bgOpacity', 'bottom', 'bottomOffset', 'iqBelowBar', 'letterbox', 'cropBars', 'opacity', 'letterSpacing', 'lineHeight', 'maxWidth', 'fullscreenOnly'];
    let siteOverrides = {};
    let globalConfig = null;

    let config = loadConfig();
    let panelEl = null;
    let fabEl = null;
    let styleEl = null;
    let styleCss = '';
    let cropState = null; // { video, prevFit, prevPos, prevW, prevH }锛氬幓榛戣竟鏃舵敼杩囩殑瑙嗛涓庡師濮嬫牱寮忥紝鐢ㄦ潵杩樺師
    let panelStyleEl = null;
    let observed = false;

    function siteKey() {
        try { return String(location.hostname || '').toLowerCase().replace(/^www\./, ''); } catch (e) { return ''; }
    }

    function readSiteOverrides() {
        try {
            const raw = (typeof GM_getValue === 'function' ? GM_getValue(SITE_STORAGE_KEY, null) : null)
                || localStorage.getItem(SITE_STORAGE_KEY);
            if (!raw) return {};
            const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
            return (parsed && typeof parsed === 'object') ? parsed : {};
        } catch (e) {
            return {};
        }
    }

    function writeSiteOverrides(data) {
        const s = JSON.stringify(data || {});
        try { if (typeof GM_setValue === 'function') GM_setValue(SITE_STORAGE_KEY, s); } catch (e) { /* ignore */ }
        try { localStorage.setItem(SITE_STORAGE_KEY, s); } catch (e) { /* ignore */ }
    }

    function loadConfig() {
        let base = Object.assign({}, DEFAULTS);
        try {
            const raw = (typeof GM_getValue === 'function' ? GM_getValue(STORAGE_KEY, null) : null)
                || localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
                base = Object.assign({}, DEFAULTS, parsed || {});
                // 鑰佺増鏈?iqBelowBar 鍙湁鐖卞鑹鸿杩欎釜寮€鍏筹紝涓旈粯璁?true锛氭棫閰嶇疆閲岀殑 true 鍏跺疄绛変簬銆屾病鏀硅繃銆嶏紝
                // 杩佺Щ鎴?'auto' 浜ょ粰绔欑偣妗ｆ鍐冲畾锛沠alse 鏄敤鎴锋槑纭叧鎺夛紝鍘熸牱淇濈暀
                if ((!parsed || parsed.schema === undefined) && parsed.iqBelowBar === true) base.iqBelowBar = 'auto';
                // 浣嶇疆寰皟鎹㈣繃鏂瑰悜锛歴chema < 3 鏃惰礋鍊兼槸銆屼笅绉汇€嶏紝浠?3 璧锋鍊兼墠鏄€屼笅绉汇€嶃€?                // 杩佺Щ鏃朵繚鐣欒瑙夋晥鏋滐紙鍙栧弽锛夛紝鍏嶅緱鑰侀厤缃噷鐨?-80 绐佺劧鍙樻垚涓婄Щ 80
                if (parsed && (parsed.schema === undefined || Number(parsed.schema) < 3) && typeof parsed.bottomOffset === 'number') {
                    base.bottomOffset = -parsed.bottomOffset;
                }
            }
        } catch (e) { /* ignore */ }
        // 鑰佺増鏈?iqBelowBar 鏄竷灏斾笖榛樿 true锛屽疄闄呭彧瀵圭埍濂囪壓鐢熸晥锛涘崌涓婃潵涓€寰嬪綋 'auto'锛?        // 鍏嶅緱鎶娿€岀埍濂囪壓榛樿寮€銆嶈褰撴垚銆屾墍鏈夌珯鐐归兘寮€銆嶏紙瑙佷笂闈㈠ schema 鐨勫垽鏂級
        globalConfig = Object.assign({}, base);
        siteOverrides = readSiteOverrides();
        const merged = Object.assign({}, base);
        if (merged.perSite) {
            const ov = siteOverrides[siteKey()];
            if (ov && typeof ov === 'object') {
                SITE_KEYS.forEach((k) => { if (k in ov) merged[k] = ov[k]; });
            }
        }
        return merged;
    }

    function saveConfig() {
        if (!globalConfig) globalConfig = Object.assign({}, DEFAULTS);
        if (config.perSite) {
            const key = siteKey();
            const ov = Object.assign({}, siteOverrides[key] || {});
            SITE_KEYS.forEach((k) => { ov[k] = config[k]; });
            siteOverrides[key] = ov;
            writeSiteOverrides(siteOverrides);
            Object.keys(config).forEach((k) => { if (SITE_KEYS.indexOf(k) === -1) globalConfig[k] = config[k]; });
        } else {
            globalConfig = Object.assign({}, config);
        }
        const data = JSON.stringify(globalConfig);
        try {
            if (typeof GM_setValue === 'function') GM_setValue(STORAGE_KEY, data);
        } catch (e) { /* ignore */ }
        try {
            localStorage.setItem(STORAGE_KEY, data);
        } catch (e) { /* ignore */ }
    }

    // ============ 澶囦唤 / 鎭㈠锛坴1.3.35锛?============
    // 閰嶇疆鏄崟閿?JSON锛岀洿鎺ヨ繛鍊间竴璧峰鍑猴紱瀵煎叆鏁翠唤瑕嗙洊鍚庡埛鏂伴〉闈㈢敓鏁堛€?    const BACKUP_SCRIPT = 'video-subtitle-adjust';

    function vsaBackupVersion() {
        try { return (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || ''; } catch (e) { return ''; }
    }

    function vsaExportBackup() {
        let raw = null;
        try { raw = (typeof GM_getValue === 'function' ? GM_getValue(STORAGE_KEY, null) : null) || localStorage.getItem(STORAGE_KEY); } catch (e) {}
        let cfg = null;
        try { cfg = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : null; } catch (e) { cfg = null; }
        if (!cfg) cfg = Object.assign({}, config);
        const payload = {
            __backup: true,
            script: BACKUP_SCRIPT,
            version: vsaBackupVersion(),
            exportedAt: new Date().toISOString(),
            data: cfg,
            sites: siteOverrides || {},
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `subtitle-adjust-backup-${Date.now()}.json`;
        a.click();
        setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) {} }, 1500);
        toast('宸插鍑哄綋鍓嶉厤缃?);
    }

    function vsaImportBackupFile(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const obj = JSON.parse(ev.target.result);
                const data = (obj && obj.__backup && obj.data) ? obj.data : obj;
                if (!data || typeof data !== 'object') throw new Error('bad');
                config = Object.assign({}, DEFAULTS, data, { perSite: config.perSite });
                if (obj && obj.sites && typeof obj.sites === 'object') {
                    siteOverrides = obj.sites;
                    writeSiteOverrides(siteOverrides);
                }
                saveConfig();
                toast('宸叉仮澶嶉厤缃紝椤甸潰灏嗗埛鏂扮敓鏁?);
                setTimeout(() => location.reload(), 600);
            } catch (err) {
                alert('澶囦唤鏂囦欢鏃犳晥');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    }

    function hasVideo() {
        // 蹇界暐绔欑偣瑁呴グ鐢ㄧ殑灏?video / 鏈樉绀鸿妭鐐癸紝鍑忓皯鏂伴椈/鐢靛晢椤佃鍚姩
        try {
            const list = document.querySelectorAll('video');
            for (let i = 0; i < list.length; i++) {
                const v = list[i];
                if (v.muted && v.loop && (v.autoplay || v.hasAttribute('autoplay')) && !v.controls) {
                    // 甯歌鑳屾櫙寰幆灏忕墖锛屼粛鍙兘杈冨ぇ锛涚敤灏哄鍐嶇瓫
                }
                let w = 0, h = 0;
                try {
                    const r = v.getBoundingClientRect();
                    w = r.width; h = r.height;
                } catch (e) { /* ignore */ }
                if (w >= 200 && h >= 120) return true;
                if ((Number(v.videoWidth) || 0) >= 320 && (Number(v.videoHeight) || 0) >= 180 && w >= 120) return true;
            }
        } catch (e) { /* ignore */ }
        return false;
    }

    /**
     * 澶?video 椤甸潰锛堣仛鍚堥〉銆佸甫棰勮鐨勬挱鏀鹃〉锛夐噷鎸戠湡姝ｈ鎸傚瓧骞曠殑閭ｄ釜锛?     * 浼樺厛姝ｅ湪鎾斁鐨勶紝鍏舵鍙闈㈢Н鏈€澶х殑锛涢兘娌℃湁鍐嶉€€鍥炲垪琛ㄧ涓€涓€?     */
    function pickVideo() {
        const list = Array.from(document.querySelectorAll('video'));
        if (!list.length) return null;
        const rectOf = (v) => { try { return v.getBoundingClientRect(); } catch (e) { return { width: 0, height: 0 }; } };
        const visible = list.filter((v) => { const r = rectOf(v); return r.width > 40 && r.height > 40; });
        const pool = visible.length ? visible : list;
        const playing = pool.find((v) => !v.paused && !v.ended && v.readyState > 2);
        if (playing) return playing;
        return pool.slice().sort((a, b) => {
            const ra = rectOf(a); const rb = rectOf(b);
            return (rb.width * rb.height) - (ra.width * ra.height);
        })[0];
    }

    function isFullscreen() {
        if (document.fullscreenElement || document.webkitFullscreenElement) return true;
        // 閮ㄥ垎绔欍€岀綉椤靛叏灞忋€嶏紙浼叏灞忥級
        const cls = (document.documentElement.className + ' ' + (document.body && document.body.className || '')).toLowerCase();
        if (/player-full|is-fullscreen|bpx-player-full|web-fullscreen|page-fullscreen|full-mode/.test(cls)) return true;
        // 鎾斁鍣ㄥ鍣ㄥ崰婊¤鍙ｏ紙涓旇创杈癸級鎵嶇畻鍏ㄥ睆锛涘彧姣旇鍙ｅぇ浣嗗亸绉荤殑涓嶇畻
        const v = pickVideo();
        if (v) {
            const r = v.getBoundingClientRect();
            const flush = Math.abs(r.left) <= 2 && Math.abs(r.top) <= 2;
            if (flush && r.width >= window.innerWidth * 0.95 && r.height >= window.innerHeight * 0.9) return true;
        }
        return false;
    }

    // ===== 鍏ㄥ睆鍏煎锛氱珯鐐规妸 <video> 鏈韩閫佽繘鍏ㄥ睆鏃讹紝鏀圭敱瀹冪殑鎾斁鍣ㄥ鍣ㄥ叏灞?=====
    // 鍘熺敓鍏ㄥ睆鍙覆鏌?fullscreenElement 鑷韩锛?video> 涓嶆覆鏌撳瓙鑺傜偣銆佸厔寮熻妭鐐逛篃鐣欏湪涓嬪眰锛?    // 浜庢槸鎸傚湪 body / documentElement 鐨勫墽鍚嶃€佹椂闂存潯銆佸瓧骞曢潰鏉垮叏閮ㄤ笉鍙锛堝ぎ瑙嗛绛夌珯鐐瑰嵆濡傛锛夈€?    const FS_REQUEST_API = ['requestFullscreen', 'webkitRequestFullscreen', 'webkitRequestFullScreen', 'mozRequestFullScreen', 'msRequestFullscreen'];
    const FS_NO_CHILD_TAGS = { VIDEO: 1, AUDIO: 1, CANVAS: 1, IMG: 1, IFRAME: 1, OBJECT: 1, EMBED: 1, INPUT: 1, BR: 1, HR: 1, SOURCE: 1, TRACK: 1, AREA: 1, COL: 1, META: 1, LINK: 1 };

    function fsHostFor(video) {
        let p = video && video.parentElement;
        let first = null;
        for (let i = 0; p && i < 5; i++) {
            if (p === document.body || p === document.documentElement) break;
            if (!FS_NO_CHILD_TAGS[p.tagName]) {
                if (!first) first = p;
                const mark = ((p.id || '') + ' ' + (typeof p.className === 'string' ? p.className : '')).toLowerCase();
                if (/player|video|txp_|h5player/.test(mark)) return p;
            }
            p = p.parentElement;
        }
        return first;
    }

    function bridgeVideoFullscreen() {
        FS_REQUEST_API.forEach(function (name) {
            let desc;
            try { desc = Object.getOwnPropertyDescriptor(Element.prototype, name); } catch (e) { return; }
            if (!desc || typeof desc.value !== 'function' || desc.value.__fsBridged) return;
            const orig = desc.value;
            function wrapped() {
                try {
                    if (this && this.tagName === 'VIDEO') {
                        const host = fsHostFor(this);
                        if (host && host !== this) return orig.apply(host, arguments);
                    }
                } catch (e) {}
                return orig.apply(this, arguments);
            }
            wrapped.__fsBridged = true;
            try { Object.defineProperty(Element.prototype, name, Object.assign({}, desc, { value: wrapped })); } catch (e) {}
        });
    }

    // 鍏ㄥ睆鍏冪礌瀛樺湪鏃讹紝闈㈡澘 / 鎮诞鍏ュ彛 / toast 蹇呴』鎼繘 top layer 鐨勯偅妫靛瓙鏍戯紝鍚﹀垯涓嶅彲瑙?    function getUiHost() {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (fsEl && fsEl !== document.documentElement && fsEl !== document.body
            && !FS_NO_CHILD_TAGS[fsEl.tagName]) return fsEl;
        return document.documentElement;
    }

    function mountUiChrome() {
        const host = getUiHost();
        [panelEl, fabEl, document.getElementById('vsa-toast'), document.getElementById('vsa-subtype-badge')].forEach(function (el) {
            if (el && (el.parentElement !== host || !el.isConnected)) {
                try { host.appendChild(el); } catch (e) {}
            }
        });
    }

    /** 浣嶇疆寰皟锛氭鍊?= 缁х画涓嬬Щ锛?..150锛夛紝璐熷€?= 涓婄Щ锛?..-30锛夈€傜粺涓€鍦ㄨ繖閲屽彇锛屽埆鍦ㄥ悇澶勫啀绠椾竴閬嶇鍙?*/
    function bottomOffsetPx() {
        return Math.max(-30, Math.min(150, Math.round(Number(config.bottomOffset) || 0)));
    }

    /** 鎶婇潰鏉块厤缃姌绠楁垚涓€缁勬牱寮忓€硷細绔欑偣瀛楀箷涓庢湰鍦板鎸傚瓧骞曞叡鐢ㄥ悓涓€濂楀彛寰?*/
    function styleVars() {
        const fs = Math.max(10, Math.min(100, Number(config.fontSize) || 22));
        const fw = config.fontWeight || 600;
        const color = config.color || '#ffffff';
        const stroke = config.strokeColor || '#000000';
        const sw = Math.max(0, Number(config.strokeWidth) || 0);
        const bgA = Math.max(0, Math.min(1, Number(config.bgOpacity) || 0));
        const bg = hexToRgba(config.bgColor || '#000000', bgA);
        const bottom = Math.max(0, Math.min(40, Number(config.bottom) || 12));
        const op = Math.max(0.2, Math.min(1, Number(config.opacity) || 1));
        const ls = Number(config.letterSpacing) || 0;
        const lh = Number(config.lineHeight) || 1.35;
        const maxW = Math.max(40, Math.min(100, Number(config.maxWidth) || 90));

        const shadows = [];
        if (sw > 0) {
            const steps = [
                [sw, 0], [-sw, 0], [0, sw], [0, -sw],
                [sw, sw], [sw, -sw], [-sw, sw], [-sw, -sw],
            ];
            for (const [x, y] of steps) shadows.push(`${x}px ${y}px 0 ${stroke}`);
            shadows.push(`0 0 ${Math.max(2, sw * 2)}px ${stroke}`);
        }
        const textShadow = shadows.length ? shadows.join(', ') : 'none';
        return { fs, fw, color, bg, bottom, op, ls, lh, maxW, textShadow };
    }

    /** 鐢熸垚鍚屾椂瑕嗙洊 ::cue 涓庡父瑙佹挱鏀惧櫒瀛楀箷鑺傜偣鐨?CSS锛堝垎绔欑偣锛岄伩鍏嶈浼ゆ帶浠讹級 */
    function buildCSS() {
        const { fs, fw, color, textShadow, bg, bottom, op, ls, lh, maxW } = styleVars();

        // 鏈湴澶栨寕瀛楀箷瑕嗙洊灞傦細鐙珛浜庣珯鐐瑰瓧骞曪紝鏍峰紡涓庢湰鑴氭湰鍚屼竴鍙ｅ緞锛涘叧闂牱寮忚鐩栨椂涔熶繚鐣欏彲璇?        const localSub = `
#vsa-local-sub {
    position: fixed; z-index: 2147483644; pointer-events: none; display: none;
}
#vsa-local-sub .vsa-sub-line {
    position: absolute; left: 50%; bottom: ${bottom}%; transform: translateX(-50%);
    width: max-content; max-width: ${maxW}%;
    text-align: center; white-space: pre-line;
    font-size: ${fs}px !important;
    font-weight: ${fw} !important;
    color: ${color} !important;
    text-shadow: ${textShadow} !important;
    opacity: ${op} !important;
    line-height: ${lh} !important;
    letter-spacing: ${ls}px !important;
    background: ${bg} !important;
    border-radius: 4px !important;
    padding: 2px 8px !important;
}
`.trim();

        // 鐖卞鑹恒€岃繘搴︽潯涓嬫柟銆嶈鐩栧眰锛氭寕鍦?body 涓婏紝缁曞紑鎾斁鍣ㄧ殑 overflow/灞傜骇瑁佸壀
        const iqMirrorCss = `
#vsa-iq-mirror {
    position: fixed; z-index: 2147483643; pointer-events: none; display: none;
    box-sizing: border-box; text-align: center;
}
#vsa-iq-mirror .vsa-iq-line {
    display: inline-block; max-width: 96%;
    white-space: pre-line; text-align: center;
    font-size: ${fs}px !important;
    font-weight: ${fw} !important;
    color: ${color} !important;
    text-shadow: ${textShadow} !important;
    opacity: ${op} !important;
    line-height: ${lh} !important;
    letter-spacing: ${ls}px !important;
    background: ${bg} !important;
    border-radius: 4px !important;
    padding: 2px 10px !important;
}
`.trim();

        if (!config.enabled) {
            return `/* vsa disabled */\n\n${localSub}\n\n${iqMirrorCss}`;
        }
        if (config.fullscreenOnly && !isFullscreen()) {
            return `/* vsa idle: fullscreen only */\n\n${localSub}\n\n${iqMirrorCss}`;
        }

        const textProps = `
    font-size: ${fs}px !important;
    font-weight: ${fw} !important;
    color: ${color} !important;
    text-shadow: ${textShadow} !important;
    opacity: ${op} !important;
    line-height: ${lh} !important;
    letter-spacing: ${ls}px !important;
`.trim();

        // 搴曢儴榛戞潯鍐呭畾浣嶏細鏈夐粦杈规椂缁欏瓧骞曞鍣ㄧ畻 px 搴曡窛锛堟斁涓嶄笅灏遍€€鍥炪€岃窛搴曢儴 %銆嶏級
        const curVideo = pickVideo();
        const barPx = config.letterbox ? barHeight(curVideo, curVideo) : 0;
        const estLineH = fs * (Number(lh) || 1.35) * 1.15 + 6;
        const inBarPx = barPx > 8 ? Math.max(2, Math.round((barPx - estLineH) / 2)) : 0; // 鏀句笉杩涘氨璐撮粦鏉′笅娌匡紝鍒€€鍥炵敾闈腑澶?        // 浣嶇疆寰皟锛氭鍊间笅绉?鈫?搴曡窛鍑忓皬
        const bottomOffPx = bottomOffsetPx();
        const subBottom = inBarPx
            ? Math.max(-150, inBarPx - bottomOffPx) + 'px'
            : (bottomOffPx ? `calc(${bottom}% ${bottomOffPx > 0 ? '-' : '+'} ${Math.abs(bottomOffPx)}px)` : bottom + '%');

        // 鏂囨湰鎺掔増锛堜笉鍚?opacity锛氶€愯閫忔槑搴︾敱鎾斁鍣ㄨ嚜宸辨帶鍒讹紝寮哄埗瑕嗙洊浼氳澶氳鍚屾椂鏄剧ず/浜掔浉閬尅锛?        const textTypo = `
    font-size: ${fs}px !important;
    font-weight: ${fw} !important;
    color: ${color} !important;
    text-shadow: ${textShadow} !important;
    line-height: ${lh} !important;
    letter-spacing: ${ls}px !important;
`.trim();

        const boxBg = `
    background: ${bg} !important;
    border-radius: 4px !important;
    padding: 2px 8px !important;
`.trim();

        // 鈥斺€?鍘熺敓 WebVTT 鈥斺€?        const nativeCue = `
video::cue {
    ${textProps}
    background: ${bg} !important;
}
video::-webkit-media-text-track-display {
    font-size: ${fs}px !important;
    max-width: ${maxW}% !important;
}
video::-webkit-media-text-track-container {
    bottom: ${subBottom} !important;
}
`.trim();

        // 鈥斺€?Bilibili锛?024鈥?026 bpx + bili-subtitle-x锛涘畾浣嶅眰宸叉媶鍒?panel-position锛夆€斺€?        const bilibili = `
/* B绔欏瓧骞曞畾浣嶅眰锛堟柊鐗堢湡姝ｆ帶鍒?bottom 鐨勬槸 panel-position锛?*/
.bpx-player-subtitle-panel-position,
.bpx-player-subtitle-panel-position[data-position="bottom"],
.bpx-player-container .bpx-player-subtitle-panel-position,
.bpx-player-subtitle-wrap,
.bpx-player-subtitle-area,
.bpx-player-subtitle-panel,
.bilibili-player-video-subtitle,
.bili-subtitle-x-subtitle-panel,
.subtitle-position {
    bottom: ${subBottom} !important;
    margin-bottom: 0 !important;
    max-width: ${maxW}% !important;
    left: 50% !important;
    right: auto !important;
    transform: translateX(-50%) !important;
    width: auto !important;
}
/* 缃戦〉鍏ㄥ睆 / 鍘熺敓鍏ㄥ睆涓嬪悓鏍风敓鏁?*/
.bpx-player-container[data-screen="web"] .bpx-player-subtitle-panel-position,
.bpx-player-container[data-screen="full"] .bpx-player-subtitle-panel-position,
.bpx-player-container[data-screen="web"] .bpx-player-subtitle-panel,
.bpx-player-container[data-screen="full"] .bpx-player-subtitle-panel {
    bottom: ${subBottom} !important;
    margin-bottom: 0 !important;
}
/* B绔欏瓧骞曟枃瀛?*/
.bpx-player-subtitle-panel-text,
.bpx-player-subtitle-panel-text span,
.bilibili-player-video-subtitle span,
span.bili-subtitle-x-subtitle-panel-text,
.bili-subtitle-x-subtitle-panel-text,
.bpx-player-subtitle-wrap span,
.bpx-player-subtitle-panel span {
    ${textProps}
    ${boxBg}
    white-space: pre-wrap !important;
}
`.trim();

        // 鈥斺€?YouTube 鈥斺€?        // 鍙姩鏂囧瓧鏍峰紡 + 鍙€?bottom锛涗笉瑕佹敼 left/width/transform銆?        // YT 鐢ㄨ鍐?width + margin/transform 瀹氫綅绐楀彛锛屽己琛?translateX(-50%)/width:auto 浼氭妸 CC 鎸ゅ嚭鐢婚潰锛堣〃鐜颁负銆屼笉鏄剧ず銆嶏級銆?        const youtube = `
.html5-video-player .ytp-caption-window-container {
    pointer-events: none !important;
    visibility: visible !important;
    opacity: 1 !important;
}
.html5-video-player .ytp-caption-window-bottom,
.html5-video-player .ytp-caption-window,
.html5-video-player .caption-window {
    bottom: ${subBottom} !important;
    margin-bottom: 0 !important;
    max-width: ${maxW}% !important;
    visibility: visible !important;
    opacity: 1 !important;
    /* 淇濈暀 YT 鑷繁鐨?left / transform / width锛岄伩鍏嶅瓧骞曢鍑哄彲瑙嗗尯 */
}
.html5-video-player .ytp-caption-segment,
.html5-video-player .caption-visual-line,
.html5-video-player .captions-text,
.html5-video-player .captions-text span,
.html5-video-player .caption-window span,
.html5-video-player .ytp-caption-window span {
    ${textTypo}
    ${boxBg}
    white-space: pre-wrap !important;
    visibility: visible !important;
    /* 涓嶅己鍒?opacity锛氱暀缁?YT 閫愯娣″叆锛屽己鍒?1 鏄撳鑷村彔瀛楁垨鏁存琚珯鐐瑰洖鍐欒棌鎺?*/
}
`.trim();

        // 鈥斺€?鐖卞鑹?鈥斺€?        // 瀹氫綅涓庢暣浣撻€忔槑搴︾敱 tuneSubLayer() 鎸夈€屾渶澶栧眰瀛楀箷灞傘€嶇敤鍐呰仈鏍峰紡鏂藉姞锛氭棫鍐欐硶瀵规暣妫?iqp-subtitle
        // 瀛愭爲缁熶竴璁?bottom/opacity锛岀埗瀛愬眰鍋忕Щ浼氬彔鍔犮€侀€愯 opacity 琚己鍒朵负 1 瀵艰嚧澶氳鍙犲湪涓€璧蜂簰鐩?        // 閬尅锛堣〃鐜颁负瀛楀箷鐪嬩笉瑙?涓嶆樉绀猴級锛岃繕浼氳浼ゆ帶鍒舵爮閲岀殑瀛楀箷鎸夐挳銆傝繖閲屽彧鍋氭枃鏈帓鐗堬紝涓斿彧鍛戒腑鏂囨湰鑺傜偣銆?        const iqGuard = ':not(button):not([class*="btn"]):not([class*="menu"]):not([class*="panel"]):not([class*="setting"])';
        const iqiyi = `
[data-vsa-iq],
[data-vsa-iq] span,
[data-vsa-iq] p,
[data-vsa-iq] strong,
[data-vsa-iq] em,
.iqp-subtitle-text,
.iqp-subtitle-text span,
.iqp-subtitle-text p,
.iqp-subtitle${iqGuard} span,
.iqp-subtitle${iqGuard} p {
    ${textTypo}
}
[data-vsa-iq] span,
[data-vsa-iq] p,
.iqp-subtitle-text,
.iqp-subtitle-text span,
.iqp-subtitle${iqGuard} span {
    ${boxBg}
}
`.trim();

        // 鈥斺€?浼橀叿 / 鑵捐 / 鑺掓灉 / 瑗跨摐 鈥斺€?        const cnVideo = `
/* 浼橀叿 */
.subtitle-container,
.subtitle-container span,
.youku-subtitle,
.youku-subtitle span {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
    ${textProps}
}
.subtitle-container span,
.youku-subtitle span { ${boxBg} }

/* 鑵捐瑙嗛锛坱xplayer锛歵xp-subtitles 瀹瑰櫒 + 鍐呴儴閫愯鑺傜偣锛?   瀹氫綅鍙粰瀹瑰櫒锛岄伩鍏嶇埗瀛愬眰鍚勮涓€娆?bottom 鍙犲姞锛涢€愯鑺傜偣鍙仛鎺掔増 */
.txp-subtitles,
.txp-subtitles-container,
.txp-subtitle-container {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.txp-subtitles span,
.txp-subtitles p,
.txp-subtitles .txp-subtitle-text,
[class*="txp-subtitle"] span,
[class*="txp-subtitle"] p {
    ${textTypo}
    ${boxBg}
}

/* 鑺掓灉 */
.mgtv-student-player .subtitle,
[class*="mgtv"][class*="subtitle"] span {
    ${textProps}
    ${boxBg}
}

/* 瑗跨摐 / xgplayer */
.xgplayer-subtitle,
.xgplayer-subtitle span,
.xgplayer-texttrack,
.xgplayer-texttrack span {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
    ${textProps}
}
.xgplayer-subtitle span,
.xgplayer-texttrack span { ${boxBg} }
`.trim();

        // 鈥斺€?閫氱敤寮€婧愭挱鏀惧櫒锛堟敹绐勶紝涓嶇敤 [class*=subtitle] 鎵叏绔欙級鈥斺€?        const players = `
/* 閫氱敤寮€婧?/ 甯歌鎾斁鍣?*/
.dplayer-subtitle,
.dplayer-subtitle span,
.vjs-text-track-display,
.vjs-text-track-display .vjs-text-track-cue,
.vjs-text-track-cue > div,
.art-subtitle,
.art-subtitle span,
.plyr__captions,
.plyr__caption {
    ${textProps}
}
.dplayer-subtitle,
.vjs-text-track-display,
.art-subtitle,
.plyr__captions {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.dplayer-subtitle span,
.vjs-text-track-cue > div,
.art-subtitle span,
.plyr__caption {
    ${boxBg}
}

/* Tubi */
#captionsComponent,
#captionsComponent span,
[id*="captionsComponent"] span,
.captions-component,
.captions-component span {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
    ${textProps}
}
#captionsComponent span,
.captions-component span { ${boxBg} }

/* 閫氱敤瀛楀箷鑺傜偣锛堥潪涓绘祦绔?/ Angular 绛夛級鈥斺€旀敹绐勫埌鏂囨湰灞傦紝閬垮厤璇激鎸夐挳 */
.caption:not(button):not([class*="btn"]):not([class*="menu"]),
.caption span,
.caption.ng-star-inserted,
[class*="subtitle-text"],
[class*="subtitle-text"] span,
[class*="sub-text"],
[class*="cc-text"],
.jw-text-track-cue,
.mejs__captions-text,
.mejs-captions-text,
.fp-captions,
.fp-captions span {
    ${textProps}
}
.caption:not(button):not([class*="btn"]),
[class*="subtitle-text"],
.jw-text-track-cue,
.mejs__captions-text,
.fp-captions {
    bottom: ${subBottom} !important;
    max-width: ${maxW}% !important;
}
.caption span,
[class*="subtitle-text"] span,
.fp-captions span { ${boxBg} }
`.trim();

        // localSub 蹇呴』濮嬬粓鍦細1.3.8 婕忔嫾杩欎竴鍧楋紝瀵艰嚧寮€浜嗐€屽惎鐢ㄦ牱寮忚鐩栥€嶅悗澶栨寕瀛楀箷灞傛病鏈夊畾浣?瀛椾綋鏍峰紡
        return [localSub, iqMirrorCss, nativeCue, bilibili, youtube, iqiyi, cnVideo, players].join('\n\n');
    }

    function hexToRgba(hex, a) {
        let h = String(hex || '#000000').replace('#', '');
        if (h.length === 3) h = h.split('').map((c) => c + c).join('');
        const n = parseInt(h, 16);
        if (Number.isNaN(n)) return `rgba(0,0,0,${a})`;
        const r = (n >> 16) & 255;
        const g = (n >> 8) & 255;
        const b = n & 255;
        return `rgba(${r},${g},${b},${a})`;
    }

    // ---------- 鐖卞鑹哄瓧骞曞眰绮剧粏閫傞厤 ----------
    const IQ_UI_RE = /(btn|button|menu|setting|switch|select|slider|icon|logo|tip|popup|list|control)/i;

    /* ---------- 绔欑偣妗ｆ锛氬悓涓€濂椼€岃鐩栧眰鎼埌杩涘害鏉′笅鏂广€嶇殑寮曟搸锛屽悇绔欏彧鎻愪緵閫夋嫨鍣?----------
       auto: 璇ョ珯榛樿灏卞惎鐢ㄨ鐩栧眰锛堝叾浣欑珯鐐硅鐢ㄦ埛鍦ㄩ潰鏉块噷鍕鹃€夋墠鍚敤锛?*/
    const SUB_PROFILES = [
        {
            id: 'iqiyi', name: '鐖卞鑹?, auto: true,
            host: /(^|\.)iqiyi\.com$/i,
            layer: '[data-player-hook="subtitles"], #subtitleContainer, [class*="iqp-subtitle"], [class*="subtitle"]',
            mark: /iqp-subtitle|subtitleContainer|player-hook/i,
            bar: '[class*="iqp-control"],[class*="control-bar"],[class*="iqp-progress"],[class*="iqp-playbar"]',
        },
        {
            id: 'tencent', name: '鑵捐瑙嗛', auto: false,
            host: /(^|\.)v\.qq\.com$/i,
            layer: '.txp-subtitles, .txp-subtitles-container, [class*="txp-subtitle"], [class*="subtitle"]',
            mark: /txp-subtitle|subtitle/i,
            bar: '[class*="txp-control"],[class*="control-bar"],[class*="txp-progress"]',
        },
        {
            id: 'youku', name: '浼橀叿', auto: false,
            host: /(^|\.)youku\.com$/i,
            layer: '.subtitle-container, [class*="youku-subtitle"], [class*="subtitle"]',
            mark: /youku-subtitle|subtitle/i,
            bar: '[class*="control"],[class*="progress"]',
        },
        {
            id: 'mgtv', name: '鑺掓灉TV', auto: false,
            host: /(^|\.)mgtv\.com$/i,
            layer: '[class*="mgtv"][class*="subtitle"], [class*="subtitle"]',
            mark: /mgtv.*subtitle|subtitle/i,
            bar: '[class*="control"],[class*="progress"]',
        },
        {
            id: 'bilibili', name: '鍝斿摡鍝斿摡', auto: false,
            host: /(^|\.)(bilibili\.com|b23\.tv)$/i,
            layer: '.bpx-player-subtitle-panel-text, .bpx-player-subtitle-wrap, [class*="subtitle"]',
            mark: /bpx-player-subtitle|subtitle/i,
            bar: '.bpx-player-control-bottom, [class*="control-bottom"], [class*="control"]',
        },
        {
            id: 'pptv', name: 'PP瑙嗛', auto: false,
            host: /(^|\.)pptv\.com$/i,
            layer: '[class*="subtitle"]',
            mark: /subtitle/i,
            bar: '[class*="control"],[class*="progress"]',
        },
        {
            // 鍏滃簳锛氫换浣曡棰戦〉閮借兘鐢紝浣嗗繀椤荤敤鎴锋墜鍔ㄥ嬀閫夛紝閬垮厤鍦ㄩ檶鐢熺珯鐐逛贡鐩?            id: 'generic', name: '閫氱敤', auto: false,
            host: /./,
            layer: '[class*="subtitle"], [id*="subtitle"]',
            mark: /subtitle/i,
            bar: '[class*="control"],[class*="progress"],[class*="playbar"]',
        },
    ];

    function currentSubProfile() {
        const h = String(location.hostname || '').toLowerCase();
        const hit = SUB_PROFILES.find((p) => p.host.test(h));
        return hit || null;
    }

    /** 瑕嗙洊灞傛槸鍚﹀惎鐢細iqiyi 榛樿寮€锛屽叾浣欑珯鐐硅鏄惧紡鎵撳紑锛堣€侀厤缃噷鐨?true 涔熺畻鏄惧紡锛?*/
    function belowBarOn(profile) {
        const v = config.iqBelowBar;
        if (v === 'auto' || v === undefined || v === null) return !!(profile && profile.auto);
        return !!v;
    }

    function iqiyiCandidates(selector) {
        const out = [];
        document.querySelectorAll(selector).forEach((el) => {
            const cls = String(el.className || '');
            if (!cls || IQ_UI_RE.test(cls)) return;
            if (el.tagName === 'BUTTON') return;
            if (el.matches('button, a[href], [role="button"]')) return; // 鍙帓闄よ嚜韬氨鏄帶浠讹紱瀛楀箷灞傚父琚寘鍦?<a href> 灏侀潰閾炬帴閲岋紝鐢?closest 浼氬叏琚鏉€
            out.push(el);
        });
        // 鍙繚鐣欐渶澶栧眰锛氱埗瀛愬眰鍚勮涓€娆?bottom 浼氳浣嶇疆鍙犲姞鍋忕Щ
        return out.filter((el) => !out.some((o) => o !== el && o.contains(el)));
    }

    /** 鎵惧綋鍓嶇珯鐐广€岀湡鐨勬湁瀛楀箷鏂囧瓧銆嶇殑閭ｄ竴灞傘€?     *  鐖卞鑹烘挱鏀惧櫒閲屾亽鏈変竴涓摵婊℃暣灞忕殑绌哄３ #subtitleContainer锛屽彧鎸夌被鍚嶅彇绗竴涓細涓€鐩存嬁鍒扮┖澹筹紝
     *  浣嶇疆鎬庝箞璋冮兘娌″弽搴斺€斺€旀墍浠ユ寜鍐呭鎵撳垎锛岀┖澹虫案杩滄帓鍦ㄦ湁鏂囧瓧鐨勯偅灞傚悗闈€?*/
    function findSubLayer(profile) {
        if (!profile) return null;
        const pool = [];
        const add = (el) => { if (el && pool.indexOf(el) < 0) pool.push(el); };
        iqiyiCandidates(profile.layer).forEach(add);
        iqiyiCandidates('[class*="subtitle"]').forEach(add);
        if (!pool.length) return null;
        const outer = pool.filter((el) => !pool.some((o) => o !== el && o.contains(el)));
        const score = (el) => {
            let s = 0;
            if (String(el.textContent || '').trim()) s += 200;
            const sig = String(el.className || '') + ' ' + String(el.id || '');
            if (profile.mark && profile.mark.test(sig)) s += 40;
            return s;
        };
        return outer.slice().sort((a, b) => score(b) - score(a))[0] || outer[0];
    }

    /** 褰撳墠鏄剧ず瀛楀箷鐨勬墍鏈夊眰锛堟柊鐗堟挱鏀惧櫒鍙兘鍚屾椂瀛樺湪绌哄３涓庣湡瀹炴枃瀛楀眰锛屼袱涓兘瑕佺洊浣忥級 */
    function subTextSources(fallback, profile) {
        const list = iqiyiCandidates((profile ? profile.layer : '') + ', [class*="subtitle"]')
            .filter((el) => el.closest('[class*="iqp-player"], [id*="player"], [class*="player-wrap"], [class*="player-container"], [class*="video-wrap"]'));
        const outer = list.filter((el) => !list.some((o) => o !== el && o.contains(el)));
        const withText = outer.filter((el) => String(el.textContent || '').trim());
        return withText.length ? withText : (fallback ? [fallback] : []);
    }

    /** 瀛楀箷涓嬬Щ鍒版挱鏀惧櫒澶栨椂锛屼复鏃舵斁寮€绁栧厛瀹瑰櫒鐨?overflow锛岄伩鍏嶈瑁佹帀 */
    function restoreIqOverflow() {
        document.querySelectorAll('[data-vsa-ovf]').forEach((el) => {
            const raw = el.getAttribute('data-vsa-ovf') || '';
            const [ox, oy] = raw.split('|');
            if (ox) el.style.setProperty('overflow-x', ox); else el.style.removeProperty('overflow-x');
            if (oy) el.style.setProperty('overflow-y', oy); else el.style.removeProperty('overflow-y');
            el.style.removeProperty('overflow');
            el.removeAttribute('data-vsa-ovf');
        });
    }

    const IQ_CLIP_RE = /^(hidden|clip|auto|scroll|overlay)$/;

    function revealIqOverflow(fromEl, on) {
        let n = fromEl;
        let depth = 0;
        // 鍙斁寮€銆屾尅璺€嶇殑绁栧厛锛歰verflow 浠绘剰涓€杞磋鍓氨鏀惧紑锛涢『甯﹁В鎺?clip-path 瑁佸垏
        while (n && n !== document.body && n !== document.documentElement && depth < 12) {
            if (on) {
                let cs = null;
                try { cs = getComputedStyle(n); } catch (e) { /* ignore */ }
                if (cs) {
                    const ox = cs.overflowX;
                    const oy = cs.overflowY;
                    if (IQ_CLIP_RE.test(ox) || IQ_CLIP_RE.test(oy)) {
                        if (!n.hasAttribute('data-vsa-ovf')) {
                            n.setAttribute('data-vsa-ovf', ox + '|' + oy);
                            n.style.setProperty('overflow-x', 'visible', 'important');
                            n.style.setProperty('overflow-y', 'visible', 'important');
                        }
                    }
                    if (cs.clipPath && cs.clipPath !== 'none' && !n.hasAttribute('data-vsa-ovf')) {
                        n.setAttribute('data-vsa-ovf', ox + '|' + oy);
                        n.style.setProperty('overflow-x', 'visible', 'important');
                        n.style.setProperty('overflow-y', 'visible', 'important');
                        n.style.setProperty('clip-path', 'none', 'important');
                    }
                }
            }
            n = n.parentElement;
            depth++;
        }
    }

    function clearIqiyi() {
        document.querySelectorAll('[data-vsa-iq]').forEach((el) => {
            el.removeAttribute('data-vsa-iq');
            ['bottom', 'top', 'max-width', 'opacity', 'visibility', 'height', 'pointer-events', 'clip-path'].forEach((p) => el.style.removeProperty(p));
        });
        restoreIqOverflow();
        clearIqMirror();
    }

    /**
     * 鐢婚潰涓嬫柟鐨勯粦杈归珮搴︼紙px锛夛細鐢靛奖甯歌 2.35:1 鏀捐繘 16:9 鎾斁鍣紝涓婁笅鍚勭暀涓€鏉￠粦杈广€?     * 鐢?videoWidth/videoHeight 涓庡疄闄呮樉绀烘鎺ㄧ畻銆岀敾闈㈠簳杈广€嶏紝鍐嶅噺鍘?host 搴曡竟寰楀埌榛戞潯鍘氬害銆?     * 鏃犻粦杈癸紙姣斾緥鍚诲悎 / 缂哄厓鏁版嵁 / 宸茶鍒囬摵婊★級杩斿洖 0锛岃皟鐢ㄦ柟鍥炶惤鍒般€岃窛搴曢儴 %銆嶃€?     */
    function barHeight(hostEl, videoEl) {
        if (!hostEl || !videoEl) return 0;
        const vw = Number(videoEl.videoWidth) || 0;
        const vh = Number(videoEl.videoHeight) || 0;
        if (!vw || !vh) return 0;
        const hr = hostEl.getBoundingClientRect();
        const vr = videoEl.getBoundingClientRect();
        if (!hr.height || !vr.height || !vr.width) return 0;
        let fit = 'contain';
        try { fit = String(getComputedStyle(videoEl).objectFit || 'contain').toLowerCase(); } catch (e) { /* ignore */ }
        // 鐢婚潰鍦?video 鍏冪礌鍐呯湡姝ｆ樉绀虹殑楂樺害锛歝over 瑁佹帀涓や晶銆乫ill 鎷変几 鈫?鍏冪礌楂樺害灏辨槸鐢婚潰楂樺害
        const picH = (fit === 'cover' || fit === 'fill')
            ? vr.height
            : Math.min(vr.height, vr.width / (vw / vh));
        const gap = hr.bottom - (vr.bottom - (vr.height - picH) / 2);
        const bar = Math.round(gap);
        return bar > 4 ? bar : 0;
    }

    /**
     * 鎵炬挱鏀惧櫒瀹夸富锛氫紭鍏堝甫 player/video 璇箟鐨勭鍏堛€備粎鐢ㄤ簬璇嗗埆澶栧湀榛戣竟锛屼笉鏀瑰涓绘牱寮忋€?     */
    function findPlayerHost(videoEl) {
        if (!videoEl) return null;
        let el = videoEl.parentElement;
        let best = el;
        let steps = 0;
        while (el && el !== document.body && el !== document.documentElement && steps < 8) {
            const cls = String(el.className || '').toLowerCase();
            const id = String(el.id || '').toLowerCase();
            if (/player|video-wrap|video-box|media-box|player-container|player-wrapper|vjs-|html5-video|bpx-player|txp-|xgplayer|dplayer|artplayer/.test(cls + ' ' + id)) {
                best = el;
                break;
            }
            const r = el.getBoundingClientRect();
            const vr = videoEl.getBoundingClientRect();
            if (r.width > vr.width + 8 || r.height > vr.height + 8) best = el;
            el = el.parentElement;
            steps += 1;
        }
        return best || videoEl.parentElement;
    }

    /**
     * 鍒嗘瀽榛戣竟锛氫互 video 鍏冪礌鍐?object-fit:contain 鐨?letterbox / pillarbox 涓轰富銆?     * 澶栧湀绌洪殭鍙綔鍙傝€冿紝涓嶅崟鐙┍鍔ㄥぇ骞呯缉鏀撅紝閬垮厤瑁佸垏杩囧害瀵艰嚧瀛楀箷琚鎺夈€?     * 杩斿洖 { barX, barY, letterbox, pillarbox, maxBar }锛涚珫灞忔垨宸?cover 鏃?maxBar=0銆?     */
    function analyzeBars(videoEl) {
        const empty = { barX: 0, barY: 0, letterbox: false, pillarbox: false, maxBar: 0 };
        if (!videoEl) return empty;
        const vw = Number(videoEl.videoWidth) || 0;
        const vh = Number(videoEl.videoHeight) || 0;
        const vr = videoEl.getBoundingClientRect();
        if (!vw || !vh || !vr.height || !vr.width) return empty;
        // 绔栧睆涓嶈嚜鍔ㄨ锛氶摵婊℃í鍚戜細鐮嶆帀澶у崐鐢婚潰
        if (vw < vh) return empty;

        let fit = 'contain';
        try {
            const raw = (cropState && cropState.video === videoEl)
                ? (cropState.prevFit || 'contain')
                : (getComputedStyle(videoEl).objectFit || 'contain');
            fit = String(raw).toLowerCase();
        } catch (e) { /* ignore */ }
        // 宸叉槸 cover/fill锛堢珯鐐硅嚜甯︽垨鎴戜滑瑁佽繃涓斾笉鍐嶇敤 prevFit 閲嶇畻鏃讹級瑙嗕负鏃犻粦杈?        // 鑷繁瑁佸垏鏃朵笂闈㈠凡鏀圭敤 prevFit锛屼粛鍙畻鍑虹湡瀹為粦杈逛互渚夸繚鎸?cover
        if (fit === 'cover' || fit === 'fill' || fit === 'none') return empty;

        const srcRatio = vw / vh;
        const boxRatio = vr.width / vr.height || 1;
        let picW, picH;
        if (srcRatio > boxRatio) {
            // 婧愭洿瀹?鈫?涓婁笅鐣欓粦锛坙etterbox锛?            picW = vr.width;
            picH = vr.width / srcRatio;
        } else {
            // 婧愭洿绐?鈫?宸﹀彸鐣欓粦锛坧illarbox锛?            picH = vr.height;
            picW = vr.height * srcRatio;
        }
        let barX = Math.max(0, Math.round((vr.width - picW) / 2));
        let barY = Math.max(0, Math.round((vr.height - picH) / 2));

        // 澶栧湀锛氬涓绘槑鏄惧ぇ浜?video 鏃讹紝鎶婄┖闅欐姌绠楄繘 bar锛堜粎澧炲己妫€娴嬶紝涓嶆斁澶?scale锛?        try {
            const host = findPlayerHost(videoEl);
            if (host && host !== videoEl) {
                const hr = host.getBoundingClientRect();
                if (hr.width > 40 && hr.height > 40) {
                    const outerX = Math.max(0, Math.round((hr.width - vr.width) / 2));
                    const outerY = Math.max(0, Math.round((hr.height - vr.height) / 2));
                    // 鍙妸銆岀湡姝ｇ┖鍑轰竴鎴€嶇殑澶栧湀绠楄繘鍘伙紝閬垮厤鎶婃帶浠舵爮/鏍囬鏍忓綋鎴愰粦杈?                    if (outerY >= 8 && outerY < hr.height * 0.25) barY = Math.max(barY, outerY);
                    if (outerX >= 8 && outerX < hr.width * 0.25) barX = Math.max(barX, outerX);
                }
            }
        } catch (e) { /* ignore */ }

        // 闃堝€兼仮澶嶅埌 6px锛屽噺灏戣瑙﹀彂
        const letterbox = barY >= 6;
        const pillarbox = barX >= 6;
        const maxBar = Math.max(letterbox ? barY : 0, pillarbox ? barX : 0);
        return { barX, barY, letterbox, pillarbox, maxBar };
    }

    /**
     * 鍒嗘瀽榛戣竟锛堝唴鍦?+ 澶栧湀锛夛細
     * 1) 鍐呭湀锛歷ideo 鍏冪礌鍐?object-fit:contain 閫犳垚鐨?letterbox / pillarbox
     * 2) 澶栧湀锛歷ideo 鍏冪礌鐩稿鎾斁鍣ㄥ涓绘湭閾烘弧鏃跺洓鍛ㄧ殑绌洪殭
     * 杩斿洖 { barX, barY, letterbox, pillarbox, maxBar, outerX, outerY, scale }锛?     * 绔栧睆鎴栧凡 cover/fill 鏃?maxBar=0銆傝嚜宸卞凡瑁佸垏鏃剁敤 cropState.prevFit 杩樺師鍐嶇畻銆?     */
    function analyzeBars(videoEl) {
        const empty = { barX: 0, barY: 0, letterbox: false, pillarbox: false, maxBar: 0, outerX: 0, outerY: 0, scale: 1 };
        if (!videoEl) return empty;
        const vw = Number(videoEl.videoWidth) || 0;
        const vh = Number(videoEl.videoHeight) || 0;
        const vr = videoEl.getBoundingClientRect();
        if (!vw || !vh || !vr.height || !vr.width) return empty;
        // 绔栧睆涓嶈嚜鍔ㄨ锛氶摵婊℃í鍚戜細鐮嶆帀澶у崐鐢婚潰
        if (vw < vh) return empty;

        let fit = 'contain';
        try {
            const raw = (cropState && cropState.video === videoEl)
                ? (cropState.prevFit || 'contain')
                : (getComputedStyle(videoEl).objectFit || 'contain');
            fit = String(raw).toLowerCase();
        } catch (e) { /* ignore */ }
        // 宸插湪 cover/fill 涓旀垜浠嚜宸辫杩?鈫?璁や负鏃犻粦杈癸紱绔欑偣鑷繁 cover 涔熻涓烘棤榛戣竟
        if ((fit === 'cover' || fit === 'fill' || fit === 'none') && !(cropState && cropState.video === videoEl && config.cropBars)) {
            return empty;
        }

        const srcRatio = vw / vh;
        const boxRatio = vr.width / vr.height || 1;
        let picW, picH;
        if (srcRatio > boxRatio) {
            // 婧愭洿瀹?鈫?涓婁笅鐣欓粦锛坙etterbox锛?            picW = vr.width;
            picH = vr.width / srcRatio;
        } else {
            // 婧愭洿绐?鈫?宸﹀彸鐣欓粦锛坧illarbox锛?            picH = vr.height;
            picW = vr.height * srcRatio;
        }
        let barX = Math.max(0, Math.round((vr.width - picW) / 2));
        let barY = Math.max(0, Math.round((vr.height - picH) / 2));

        // 澶栧湀榛戣竟锛氭挱鏀惧櫒瀹夸富姣?video 鍏冪礌澶э紙榛戣竟鍦ㄥ鍣ㄤ笂锛?        let outerX = 0, outerY = 0;
        try {
            const host = findPlayerHost(videoEl);
            if (host && host !== videoEl) {
                const hr = host.getBoundingClientRect();
                if (hr.width > 40 && hr.height > 40) {
                    outerX = Math.max(0, Math.round((hr.width - vr.width) / 2));
                    outerY = Math.max(0, Math.round((hr.height - vr.height) / 2));
                    // 瀹夸富鏇村ぇ鏃讹紝鎸夊涓诲昂瀵搁噸绠楀唴鍦堬紝閬垮厤鍙湅鍒?video 鑷韩姣斾緥
                    const hostRatio = hr.width / hr.height;
                    let hPicW, hPicH;
                    if (srcRatio > hostRatio) {
                        hPicW = hr.width;
                        hPicH = hr.width / srcRatio;
                    } else {
                        hPicH = hr.height;
                        hPicW = hr.height * srcRatio;
                    }
                    const hostBarX = Math.max(0, Math.round((hr.width - hPicW) / 2));
                    const hostBarY = Math.max(0, Math.round((hr.height - hPicH) / 2));
                    // 鍙栨洿鏄捐憲鐨勪竴渚э紝鍏奸【銆屽厓绱犲唴榛戣竟銆嶄笌銆岀浉瀵瑰涓婚粦杈广€?                    barX = Math.max(barX, hostBarX, outerX > 4 ? outerX : 0);
                    barY = Math.max(barY, hostBarY, outerY > 4 ? outerY : 0);
                }
            }
        } catch (e) { /* ignore */ }

        // 闃堝€硷細灏忎綑閲忓拷鐣ワ紝閬垮厤 16:9 绮剧‘鍖归厤鏃剁殑娴偣璇樊
        const letterbox = barY >= 4;
        const pillarbox = barX >= 4;
        const maxBar = Math.max(letterbox ? barY : 0, pillarbox ? barX : 0);
        // 閾烘弧鎵€闇€缂╂斁锛氭寜銆岃緝鐭竴杈归《婊°€嶄及绠楋紝渚?transform 鍏滃簳
        let scale = 1;
        if (maxBar > 0 && vr.width > 0 && vr.height > 0) {
            const needW = vr.width / Math.max(1, picW);
            const needH = vr.height / Math.max(1, picH);
            scale = Math.max(needW, needH, 1);
            if (scale > 1.01 && scale < 1.02) scale = 1; // 鍣０
        }
        return { barX, barY, letterbox, pillarbox, maxBar, outerX, outerY, scale };
    }

    /** 鍏煎鏃ц皟鐢細杩斿洖鏈€澶ф湁鏁堥粦杈?px */
    function naturalBar(videoEl) {
        return analyzeBars(videoEl).maxBar;
    }

    function letterboxBottom(hostEl, videoEl) {
        if (!config.letterbox) return 0;
        return barHeight(hostEl, videoEl);
    }

    // ---------- 閫氱敤锛氭妸瀛楀箷鎼埌杩涘害鏉′笅鏂?----------
    // 鍘熺敓瀛楀箷灞傝鎾斁鍣ㄨ鎺夈€佹垨琚帶鍒舵爮鍘嬩綇鏃讹紝鍗曢潬璐?bottom 鎼笉鍑哄幓锛?    // 鎶婂綋鍓嶈繖鍙ュ瓧骞曞鍒跺埌鎸傚湪 body 涓婄殑鐙珛瑕嗙洊灞傦紝鎸夋帶鍒舵爮涓嬫部瀹氫綅锛屽眰绾т笌瑁佸壀閮戒笌鎾斁鍣ㄦ棤鍏炽€?    // 绔欑偣宸紓鍙惤鍦?SUB_PROFILES 鐨勯€夋嫨鍣ㄤ笂锛屽紩鎿庢湰韬笉鍒嗙珯銆?
    const IQ_BAR_SEL = '[class*="iqp-control"],[class*="control-bar"],[class*="control-bottom"],[class*="player-control"],[class*="iqp-playbar"],[class*="iqp-progress"]';

    /** 鎺у埗鏍忎笅娌匡紙瑙嗗彛鍧愭爣锛夛紱鎵句笉鍒板氨閫€鍥炴挱鏀惧櫒搴曡竟 */
    function iqBarBottom(rect, barSel) {
        let best = 0;
        document.querySelectorAll(barSel || IQ_BAR_SEL).forEach((el) => {
            if (el.closest('#vsa-iq-mirror') || el.closest('#' + PANEL_ID) || el.id === FAB_ID) return;
            const r = el.getBoundingClientRect();
            if (r.height < 6 || r.height > 220) return;                      // 缁嗚繘搴︽潯鍒版暣鏉℃帶鍒舵爮
            if (r.width < Math.max(120, rect.width * 0.25)) return;          // 鎺掗櫎灏忔寜閽?            if (r.bottom < rect.bottom - Math.max(60, rect.height * 0.6)) return; // 蹇呴』闈犺繎鎾斁鍣ㄥ簳閮?            if (r.bottom > rect.bottom + 120) return;                        // 椤甸潰涓嬫柟鍒殑鏉?            best = Math.max(best, r.bottom);
        });
        return best || rect.bottom;
    }

    /** 瀛楀箷灞傞噷鐪熸鐨勬枃瀛楀潡锛氫紭鍏堝懡鍚嶅甫 text 鐨勮妭鐐癸紝閫€鍖栦负绗竴涓惈鏂囧瓧鐨勫厓绱?*/
    function iqTextBlock(layer) {
        const pref = layer.querySelector('[class*="subtitle-text"], [class*="text-wrap"]');
        if (pref && pref !== layer && String(pref.textContent || '').trim()) return pref;
        let walker = null;
        try { walker = document.createTreeWalker(layer, NodeFilter.SHOW_TEXT); } catch (e) { return null; }
        let n = null;
        while ((n = walker.nextNode())) {
            if (n.nodeValue && n.nodeValue.trim() && n.parentElement && n.parentElement !== layer) return n.parentElement;
        }
        return null;
    }

    let iqMirrorEl = null;
    let iqMirrorMo = null;
    let iqMirrorMoLayer = null;
    let iqMirrorRaf = 0;
    let iqHideEls = [];          // 闇€瑕佺洊浣忕殑鍘熺敓瀛楀箷灞?    let iqMirrorWorks = false;   // 瑕嗙洊灞傜湡鐨勫彇鍒拌繃鏂囧瓧锛屾墠鏁㈣棌鍘熺敓灞傦紙鍙栦笉鍒板氨淇濇寔鍘熸牱锛岀粷涓嶆妸瀛楀箷寮勬病锛?
    function ensureIqMirror() {
        // 鍘熺敓鍏ㄥ睆鍙覆鏌?fullscreenElement 瀛愭爲锛氳鐩栧眰瑕佽窡鐫€鎼繘鍘伙紝鍚﹀垯鍏ㄥ睆涓嬬湅涓嶈
        const root = document.fullscreenElement || document.webkitFullscreenElement;
        const host = (root && root.tagName !== 'VIDEO') ? root : (document.body || document.documentElement);
        if (!iqMirrorEl || !iqMirrorEl.isConnected) {
            iqMirrorEl = document.createElement('div');
            iqMirrorEl.id = 'vsa-iq-mirror';
            iqMirrorEl.innerHTML = '<div class="vsa-iq-line"></div>';
            host.appendChild(iqMirrorEl);
        }
        if (iqMirrorEl.parentElement !== host) {
            try { host.appendChild(iqMirrorEl); } catch (e) { /* ignore */ }
        }
        return iqMirrorEl;
    }

    /** 鐩栦綇/鏀惧紑鍘熺敓瀛楀箷灞傦紙鐢?visibility锛屽叏灞€杞涓嶄細鎶紱CSS 閲屽 [data-vsa-iqhide] 涔熸湁鍏滃簳锛?*/
    function iqHideSources(shown) {
        iqHideEls.forEach((el) => {
            if (!el || !el.isConnected) return;
            if (shown) {
                el.setAttribute('data-vsa-iqhide', '1');
                el.style.setProperty('visibility', 'hidden', 'important');
            } else {
                el.style.removeProperty('visibility');
                el.removeAttribute('data-vsa-iqhide');
            }
        });
    }

    function clearIqMirror() {
        if (iqMirrorRaf) { cancelAnimationFrame(iqMirrorRaf); iqMirrorRaf = 0; }
        if (iqMirrorMo) { try { iqMirrorMo.disconnect(); } catch (e) { /* ignore */ } iqMirrorMo = null; }
        iqMirrorMoLayer = null;
        iqMirrorWorks = false;
        iqHideEls = [];
        if (iqMirrorEl) {
            iqMirrorEl.style.display = 'none';
            const line = iqMirrorEl.firstElementChild;
            if (line) line.textContent = '';
        }
        // 杩樺師琚鐩栧眰椤舵帀鐨勫師鐢熷瓧骞?        document.querySelectorAll('[data-vsa-iqhide]').forEach((el) => {
            el.style.removeProperty('visibility');
            el.removeAttribute('data-vsa-iqhide');
        });
    }

    /** 鍙栧瓧骞曞眰鐨勫彲瑙佹枃鏈細innerText 鍦?visibility:hidden 鐨勫厓绱犱笂浼氶€€鍖栨垚 textContent锛堜涪鎹㈣锛夛紝
     *  杩欓噷鎸?<br> 涓庡潡绾х粨鏉熸爣绛捐嚜宸辫繕鍘熻锛屽琛屽瓧骞曚笉浼氳鎷兼垚涓€琛?*/
    function iqLayerText(layer) {
        let html = '';
        try { html = String(layer.innerHTML || ''); } catch (e) { return ''; }
        html = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li)>/gi, '\n');
        const box = document.createElement('div');
        try { box.innerHTML = html; } catch (e) { return ''; }
        return String(box.textContent || '');
    }

    /** 鎶婂師鐢熷瓧骞曞綋鍓嶈繖鍙ュ悓姝ュ埌瑕嗙洊灞傦紱绔欑偣娣″嚭鎴栨竻绌烘椂涓€璧烽殣钘?*/
    function syncIqMirror(layer) {
        if (!iqMirrorEl || !iqMirrorEl.isConnected) return;
        const line = iqMirrorEl.firstElementChild;
        if (!line) return;
        let text = iqLayerText(layer);
        text = text.replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n').trim();
        let shown = !!text;
        if (shown) {
            // 绔欑偣閫愬彞娣″叆娣″嚭甯哥敤涓夌鎵嬫锛氭暣灞?opacity銆佹枃瀛楀潡鍐呰仈 opacity銆乨isplay:none銆?            // 鏂囧瓧鍧楃殑 computed opacity 浼氳鏈剼鏈殑 !important 鏍峰紡椤舵垚 1锛屾墍浠ュ唴鑱斿€艰鍗曠嫭璇汇€?            try {
                const lcs = getComputedStyle(layer);
                if (lcs.display === 'none' || parseFloat(lcs.opacity) < 0.05) shown = false;
            } catch (e) { /* ignore */ }
        }
        if (shown) {
            const block = iqTextBlock(layer);
            if (block && block !== layer) {
                try {
                    if (getComputedStyle(block).display === 'none') shown = false;
                    const inlineOp = block.style && block.style.opacity;
                    if (inlineOp !== '' && inlineOp !== undefined && parseFloat(inlineOp) < 0.05) shown = false;
                } catch (e) { /* ignore */ }
            }
        }
        if (!shown) { iqMirrorEl.style.display = 'none'; iqHideSources(iqMirrorWorks); return; }
        if (line.textContent !== text) line.textContent = text;
        iqMirrorEl.style.display = 'block';
        iqMirrorWorks = true;          // 鍙栧埌杩囨枃瀛楋紝涔嬪悗鍙互鏀惧績鎶婂師鐢熷眰钘忚捣鏉?        iqHideSources(true);
    }

    /** 銆屽瓧骞曟斁鍒拌繘搴︽潯涓嬫柟銆嶏細闅愯棌鍘熺敓灞傦紝鐢?body 绾ц鐩栧眰璐村湪鎺у埗鏍忎笅娌?*/
    function applyBelowBar(layer, profile) {
        const video = pickVideo();
        const vr = video ? video.getBoundingClientRect() : null;
        const at = (layer.offsetParent && layer.offsetParent !== document.body)
            ? layer.offsetParent.getBoundingClientRect() : null;
        const rect = (vr && vr.width > 160 && vr.height > 90) ? vr : (at && at.width > 160 ? at : vr);
        if (!rect || !rect.width) { clearIqMirror(); return; }
        document.querySelectorAll('[data-vsa-iq]').forEach((el) => {
            if (el === layer) return;
            el.removeAttribute('data-vsa-iq');
            ['bottom', 'top', 'max-width', 'opacity', 'visibility', 'height', 'pointer-events'].forEach((p) => el.style.removeProperty(p));
        });
        layer.setAttribute('data-vsa-iq', '1');
        // 瑕嗙洊灞傚埌搴曟湁娌℃湁鏂囧瓧锛屽喅瀹氳涓嶈钘忓師鐢熷眰锛氬厛鍚屾涓€娆″啀鍒ゆ柇锛屽彇涓嶅埌灏变繚鎸佸師鏍?        restoreIqOverflow();
        const el = ensureIqMirror();
        // 涓婁竴杞洊浣忕殑灞傚厛鏀惧紑锛岄伩鍏嶆崲鍙ュ悗娈嬬暀 data-vsa-iqhide 鎶婃柊鏂囧瓧涓€璧疯棌鎺?        iqHideSources(false);
        iqHideEls = subTextSources(layer, profile);
        if (iqMirrorMoLayer !== layer) {
            if (iqMirrorMo) { try { iqMirrorMo.disconnect(); } catch (e) { /* ignore */ } }
            iqMirrorMoLayer = layer;
            iqMirrorMo = new MutationObserver(() => {
                if (iqMirrorRaf) return;
                iqMirrorRaf = requestAnimationFrame(() => {
                    iqMirrorRaf = 0;
                    try { syncIqMirror(layer); } catch (e) { /* ignore */ }
                });
            });
            try { iqMirrorMo.observe(layer, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] }); } catch (e) { /* ignore */ }
        }
        syncIqMirror(layer);
        // 鎹㈠彞/鎹㈠眰鏃舵枃瀛楁潵婧愬彲鑳芥惉浜嗗锛屾瘡杞兘閲嶆柊绠椾竴閬嶈鐩栦綇鐨勫眰
        if (iqMirrorWorks) {
            iqHideEls = subTextSources(layer, profile);
            iqHideSources(true);
        }
        const off = bottomOffsetPx();
        const lineEl = el.firstElementChild;
        const lineH = lineEl ? lineEl.getBoundingClientRect().height : 0;
        const estH = lineH || Math.round((Number(config.fontSize) || 22) * (Number(config.lineHeight) || 1.35)) + 8;
        const need = estH + 4;
        let top;
        if (window.innerHeight - (rect.bottom + 6) >= need - 6) {
            // 鎾斁鍣ㄤ笅鏂硅繕鏈夌┖妗ｏ紙绐楀彛鍖栥€佹挱鏀惧櫒娌￠摵婊★級锛氳创鍦ㄦ帶鍒舵爮涓嬫部锛屽井璋冩鍊肩户缁笅绉?            top = iqBarBottom(rect, profile.bar) + 6 + off;
            top = Math.min(top, window.innerHeight - need);
        } else {
            // 鎾斁鍣ㄥ簳杈瑰凡缁忚创浣忕獥鍙ｅ簳锛堢埍濂囪壓榛樿甯冨眬/鍏ㄥ睆锛岀敾闈笅鏂规病鏈夌┖妗ｏ級锛?            // 鐩存帴鍘嬪埌灞忓箷鏈€搴曚竴琛岋紝鐩栧湪杩涘害鏉′笅娌匡紱姝ｅ€煎凡缁忓埌搴曘€佸彧鏈夎礋鍊硷紙涓婄Щ锛夎繕鑳藉姩
            top = Math.min(window.innerHeight - need, window.innerHeight - need + off);
            top = Math.max(rect.top + 8, top);
        }
        top = Math.max(0, Math.round(top));
        el.style.left = Math.round(rect.left) + 'px';
        el.style.width = Math.round(rect.width) + 'px';
        el.style.top = top + 'px';
    }

    /** 鍙粰銆屽瓧骞曟枃鏈眰銆嶅畾浣嶏紙px锛夛紱閾烘弧鎾斁鍣ㄧ殑閬僵灞傛敼鐢卞唴閮ㄦ枃瀛楀潡 / 鏀舵垚鍐呭楂樺害鍚庡啀瀹氫綅 */
    function tuneSubLayer() {
        const profile = currentSubProfile();
        if (!profile) return;
        if (!belowBarOn(profile) && profile.id !== 'iqiyi') {
            // 瑕嗙洊灞傚叧闂椂鐨勯潪鐖卞鑹虹珯鐐癸細瀹屽叏浜ょ粰鍘熺敓鎺掔増锛屽彧鎶婁互鍓嶅姞杩囩殑鍐呰仈鏍峰紡娓呮帀
            if (document.querySelector('[data-vsa-iq]')) clearIqiyi();
            return;
        }
        const layer = findSubLayer(profile);
        if (!layer) { clearIqMirror(); return; }
        if (belowBarOn(profile)) { applyBelowBar(layer, profile); return; }
        clearIqMirror();
        // 瑕嗙洊灞傚叧闂椂鐨勭埍濂囪壓锛氳繕闇€瑕併€屽師浣嶅唴鑱斿畾浣嶃€嶅厹搴曪紙瀹冪殑瀛楀箷灞傛槸閾烘弧鏁村睆鐨勯伄缃╋級
        const cs = getComputedStyle(layer);
        if (cs.position !== 'absolute' && cs.position !== 'fixed') return; // 闈炲畾浣嶅眰涓嶇‖鏀癸紝浜ょ粰 CSS 鎺掔増
        const host = layer.offsetParent || layer.parentElement || document.body;
        const hostH = Math.round(host.getBoundingClientRect().height) || window.innerHeight;
        const layerH = layer.getBoundingClientRect().height || parseFloat(cs.height) || 0;
        let target = layer;
        if (layerH > hostH * 0.5) {
            // 鏁村潡閬僵寮忓瓧骞曞眰锛氫紭鍏堝畾浣嶅唴閮ㄦ枃瀛楀潡锛涙壘涓嶅埌灏辨妸閬僵鏀舵垚鍐呭楂樺害鍐嶅畾浣?            const block = iqTextBlock(layer);
            const br = block ? block.getBoundingClientRect() : null;
            if (block && br && br.height > 0 && br.height <= hostH * 0.5) {
                target = block;
                if (getComputedStyle(block).position === 'static') {
                    block.style.setProperty('position', 'absolute', 'important');
                    block.style.setProperty('left', '0', 'important');
                    block.style.setProperty('right', '0', 'important');
                }
            } else {
                layer.style.setProperty('top', 'auto', 'important');
                layer.style.setProperty('height', 'auto', 'important');
                layer.style.setProperty('pointer-events', 'none', 'important');
            }
        }
        const targetH = target === layer ? layerH : (target.getBoundingClientRect().height || 0);
        // 鎹㈠眰锛堝垏闆?杩涘嚭鍏ㄥ睆閲嶅缓 DOM锛夋椂娓呮帀鏃у眰娈嬬暀鐨勫唴鑱旀牱寮?        document.querySelectorAll('[data-vsa-iq]').forEach((el) => {
            if (el === layer) return;
            el.removeAttribute('data-vsa-iq');
            ['bottom', 'top', 'max-width', 'opacity', 'visibility', 'height', 'pointer-events'].forEach((p) => el.style.removeProperty(p));
        });
        layer.setAttribute('data-vsa-iq', '1');
        const bottom = Math.max(0, Math.min(40, Number(config.bottom) || 0));
        const maxW = Math.max(40, Math.min(100, Number(config.maxWidth) || 90));
        const op = Math.max(0.2, Math.min(1, Number(config.opacity) || 1));
        // 榛樿鎸夈€岃窛搴曢儴 %銆嶅畾浣嶏紱鏈夐粦鏉℃椂鏀逛负鍦ㄩ粦鏉￠噷鍨傜洿灞呬腑锛堝簳杈硅窛 = (榛戞潯 - 瀛楀箷灞傞珮) / 2锛?        let bottomPx = Math.round((hostH * bottom) / 100);
        const bar = letterboxBottom(host, pickVideo());
        if (bar > 0) bottomPx = Math.max(2, Math.round((bar - targetH) / 2));
        const iqOffPx = bottomOffsetPx();
        bottomPx = Math.max(-150, bottomPx - iqOffPx);   // 姝ｅ€间笅绉?鈫?搴曡窛鍑忓皬
        // 涓嬬Щ鍒版挱鏀惧櫒澶栨椂鏀惧紑绁栧厛 overflow锛屽惁鍒欎細琚鍣ㄨ鎺夛紙鍥炲埌闈炶礋鍊兼椂绔嬪嵆杩樺師锛?        if (bottomPx < 0) revealIqOverflow(target.parentElement, true);
        else restoreIqOverflow();
        target.style.setProperty('bottom', bottomPx + 'px', 'important');
        target.style.setProperty('max-width', maxW + '%', 'important');
        if (op < 1) target.style.setProperty('opacity', String(op), 'important');
        else target.style.removeProperty('opacity');
        if (getComputedStyle(target).top !== 'auto') target.style.setProperty('top', 'auto', 'important');
    }

    // ---------- 鑵捐瑙嗛锛坴.qq.com锛夊瓧骞曞眰閫傞厤 ----------
    // txplayer 鐨勫瓧骞曞鍣ㄥ甫 txp-subtitle* 绫诲悕锛涙帶鍒舵爮閲屽悓鍓嶇紑鐨勬槸銆屽瓧骞曘€嶆寜閽?鑿滃崟锛屾寜绫诲悕鍓旈櫎銆?    function findTxLayer() {
        if (!/(^|\.)v\.qq\.com$/i.test(location.hostname)) return null;
        const out = [];
        document.querySelectorAll('.txp-subtitles, .txp-subtitles-container, [class*="txp-subtitle"]').forEach((el) => {
            const cls = String(el.className || '');
            if (!cls || IQ_UI_RE.test(cls)) return;                    // btn/menu/control/setting 绛?UI 鍓嶇紑
            if (el.tagName === 'BUTTON' || el.matches('button, a[href], [role="button"]')) return;
            if (el.closest('[class*="txp-control"], [class*="txp-menu"], [class*="txp-setting"], [class*="txp-panel"]')) return;
            out.push(el);
        });
        // 鍙暀鏈€澶栧眰锛氱埗瀛愬眰鍚勮涓€娆?bottom 浼氬彔鍔犲亸绉?        return out.filter((el) => !out.some((o) => o !== el && o.contains(el)))[0] || null;
    }

    function clearTx() {
        document.querySelectorAll('[data-vsa-tx]').forEach((el) => {
            el.removeAttribute('data-vsa-tx');
            ['bottom', 'top', 'max-width', 'opacity', 'position', 'left', 'right'].forEach((p) => el.style.removeProperty(p));
        });
    }

    /** 鑵捐瑙嗛瀛楀箷灞傦細瀹氫綅鐢ㄥ唴鑱旀牱寮忕簿纭柦鍔狅紝鍙綔鐢ㄤ簬鏈€澶栧眰瀹瑰櫒锛岄€愯鏂囧瓧浜ょ粰 CSS 鎺掔増 */
    function tuneTx() {
        const layer = findTxLayer();
        if (!layer) return;
        document.querySelectorAll('[data-vsa-tx]').forEach((el) => {
            if (el === layer) return;
            el.removeAttribute('data-vsa-tx');
            ['bottom', 'top', 'max-width', 'opacity', 'position', 'left', 'right'].forEach((p) => el.style.removeProperty(p));
        });
        layer.setAttribute('data-vsa-tx', '1');
        const cs = getComputedStyle(layer);
        const host0 = layer.offsetParent || layer.parentElement || document.body;
        const hostH0 = Math.round(host0.getBoundingClientRect().height) || window.innerHeight;
        const layerH0 = layer.getBoundingClientRect().height || 0;
        if (layerH0 > hostH0 * 0.5) return;                              // 鏁村潡閬僵/瀛楀箷闈㈡澘锛氫笉鏄€愬彞瀛楀箷灞?        if (cs.position === 'static') {
            // 鍙湁纭鍦ㄦ挱鏀惧櫒鍐呴儴鎵嶆敼涓虹粷瀵瑰畾浣嶏紝鍚﹀垯瀹佸彲涓嶅姩锛堥伩鍏嶉《涔遍〉闈㈡帓鐗堬級
            if (!layer.closest('[class*="txp-player"], [class*="txp-video"], [class*="txp_"], [id*="player"]')) return;
            layer.style.setProperty('position', 'absolute', 'important');
            layer.style.setProperty('left', '0', 'important');
            layer.style.setProperty('right', '0', 'important');
            layer.style.setProperty('pointer-events', 'none', 'important');
        }
        const host = layer.offsetParent || host0;
        const hostH = Math.round(host.getBoundingClientRect().height) || window.innerHeight;
        const layerH = layer.getBoundingClientRect().height || 0;
        const bottom = Math.max(0, Math.min(40, Number(config.bottom) || 0));
        const maxW = Math.max(40, Math.min(100, Number(config.maxWidth) || 90));
        const op = Math.max(0.2, Math.min(1, Number(config.opacity) || 1));
        let bottomPx = Math.round((hostH * bottom) / 100);
        const bar = letterboxBottom(host, pickVideo());
        if (bar > 0) bottomPx = Math.max(2, Math.round((bar - layerH) / 2));
        const off = bottomOffsetPx();
        bottomPx = Math.max(-150, bottomPx - off);   // 姝ｅ€间笅绉?鈫?搴曡窛鍑忓皬
        if (bottomPx < 0) revealIqOverflow(layer.parentElement, true);
        else restoreIqOverflow();
        layer.style.setProperty('bottom', bottomPx + 'px', 'important');
        layer.style.setProperty('max-width', maxW + '%', 'important');
        if (op < 1) layer.style.setProperty('opacity', String(op), 'important');
        else layer.style.removeProperty('opacity');
        if (getComputedStyle(layer).top !== 'auto') layer.style.setProperty('top', 'auto', 'important');
    }

    /**
     * 鍘绘帀榛戣竟锛氫粎鐢?object-fit:cover 閾烘弧锛屽眳涓鍒囥€?     * 涓嶅啓 transform:scale銆佷笉鏀瑰涓?overflow 鈥斺€?杩欎袱椤逛細鎶婂瓧骞曞眰涓€璧疯鎺夋垨鏀惧ぇ杩囧害銆?     * 瀹介摱骞?letterbox 瑁佸乏鍙筹紱4:3 pillarbox 瑁佷笂涓嬨€傜珫灞忎笉澶勭悊銆?     */
    function restoreCrop() {
        if (!cropState) return;
        const { video, prevFit, prevPos, prevW, prevH, prevMinW, prevMinH } = cropState;
        cropState = null;
        if (!video || !video.isConnected) return;
        try {
            if (prevFit) video.style.setProperty('object-fit', prevFit);
            else video.style.removeProperty('object-fit');
            if (prevPos) video.style.setProperty('object-position', prevPos);
            else video.style.removeProperty('object-position');
            if (prevW === '') video.style.removeProperty('width');
            if (prevH === '') video.style.removeProperty('height');
            if (prevMinW === '') video.style.removeProperty('min-width');
            if (prevMinH === '') video.style.removeProperty('min-height');
            // 娓呴櫎鍙兘娈嬬暀鐨?scale 鍏滃簳
            video.style.removeProperty('transform');
            video.style.removeProperty('transform-origin');
        } catch (e) { /* ignore */ }
    }

    function applyCrop() {
        const active = config.enabled && config.cropBars && !(config.fullscreenOnly && !isFullscreen());
        const video = pickVideo();
        if (!active || !video) { restoreCrop(); return; }

        const bars = analyzeBars(video);
        // 闇€鏈夋槑鏄鹃粦杈规墠瑁侊紝閬垮厤姣斾緥鎺ヨ繎鏃惰 cover
        if (bars.maxBar < 6) { restoreCrop(); return; }

        const already = cropState && cropState.video === video;
        if (!already) {
            restoreCrop();
            cropState = {
                video,
                prevFit: video.style.objectFit || '',
                prevPos: video.style.objectPosition || '',
                prevW: video.style.width || '',
                prevH: video.style.height || '',
                prevMinW: video.style.minWidth || '',
                prevMinH: video.style.minHeight || '',
            };
        }
        try {
            video.style.setProperty('object-fit', 'cover', 'important');
            video.style.setProperty('object-position', 'center center', 'important');
            // 浠呭湪灏哄鏄庢樉鏈摵婊℃椂琛?100%锛岄伩鍏嶆墦涔辩珯鐐瑰竷灞€涓庡瓧骞曞眰瀹氫綅
            const cs = getComputedStyle(video);
            const w = parseFloat(cs.width) || 0;
            const h = parseFloat(cs.height) || 0;
            const parent = video.parentElement;
            const pr = parent ? parent.getBoundingClientRect() : null;
            if (cs.width === 'auto' || (pr && w > 0 && w < pr.width * 0.85)) {
                video.style.setProperty('width', '100%', 'important');
            }
            if (cs.height === 'auto' || (pr && h > 0 && h < pr.height * 0.85)) {
                video.style.setProperty('height', '100%', 'important');
            }
            // 涓嶈缃?host overflow:hidden锛屼笉璁剧疆 transform:scale 鈥斺€?闃叉瀛楀箷琚娌?            video.style.removeProperty('transform');
            video.style.removeProperty('transform-origin');
        } catch (e) { /* ignore */ }
    }
    function applyStyle() {
        if (!styleEl) {
            styleEl = document.getElementById(STYLE_ID);
            if (!styleEl) {
                styleEl = document.createElement('style');
                styleEl.id = STYLE_ID;
                (document.head || document.documentElement).appendChild(styleEl);
            }
        }
        const css = buildCSS();
        if (css !== styleCss) { // 鍐呭娌″彉灏变笉鍐欙紝閬垮厤寮瑰箷椤垫瘡甯цЕ鍙戝叏绔欐牱寮忛噸绠?            styleEl.textContent = css;
            styleCss = css;
        }
        // 瀛楀箷灞傚畾浣?瑕嗙洊灞傦細鎸夊綋鍓嶇珯鐐规。妗堝垎鍙戯紱鍏抽棴鎴栭潪鍏ㄥ睆鏃舵竻鎺夛紝閬垮厤娈嬬暀瑕嗙洊
        try {
            if (config.enabled && !(config.fullscreenOnly && !isFullscreen())) tuneSubLayer();
            else { clearIqiyi(); clearIqMirror(); }
        } catch (e) { /* ignore */ }
        // 鑵捐瑙嗛锛歵xp 瀛楀箷瀹瑰櫒鍗曠嫭鐢ㄥ唴鑱旀牱寮忓畾浣嶏紱瑕嗙洊灞傛帴绠℃椂涓嶅啀鍔ㄥ畠锛屽厤寰椾袱濂楀畾浣嶄簰鐩搁《
        try {
            const pTx = currentSubProfile();
            const mirrorOwns = !!(pTx && belowBarOn(pTx));
            if (config.enabled && !(config.fullscreenOnly && !isFullscreen()) && !mirrorOwns) tuneTx();
            else clearTx();
        } catch (e) { /* ignore */ }
        // 鐢靛奖榛戣竟锛氭寜寮€鍏冲喅瀹氭槸鍚﹁鍒囬摵婊★紙鍏虫帀/绂诲紑鍏ㄥ睆绔嬪嵆杩樺師鍘熷 object-fit锛?        try { applyCrop(); } catch (e) { /* ignore */ }
        // 鍚屾鏀?video 涓?textTracks 鐨?mode锛堢‘淇濇樉绀猴級
        document.querySelectorAll('video').forEach((v) => {
            try {
                const tracks = v.textTracks;
                if (!tracks) return;
                for (let i = 0; i < tracks.length; i++) {
                    const t = tracks[i];
                    if (t.kind === 'subtitles' || t.kind === 'captions') {
                        if (config.enabled && t.mode === 'disabled') t.mode = 'showing';
                    }
                }
            } catch (e) { /* ignore */ }
        });
        // 鎾斁鍣ㄩ噸缁樺彲鑳芥惉璧版敞鍏ョ殑鎸夐挳/闈㈡澘锛氬厹搴曢噸寤猴紝骞惰窡闅忓叏灞忓鍣?        try { ensureFab(); syncToFullscreen(); } catch (e) { /* ignore */ }
        // 鏈湴澶栨寕瀛楀箷瑕嗙洊灞傝窡闅忚棰戜綅缃紙鍒囬泦 / 杩涘嚭鍏ㄥ睆 / resize 閮戒細璧拌繖閲岋級
        try { repositionLocal(); } catch (e) { /* ignore */ }
        // 瀛楀箷绫诲瀷瑙掓爣璺熼殢瑙嗛锛堝叧鎺夊紑鍏虫椂涓嶆樉绀猴級
        try { placeSubTypeBadge(); } catch (e) { /* ignore */ }
    }

    function ensureObserver() {
        if (observed) return;
        observed = true;
        let scheduled = false;
        let lastRun = 0;
        const MIN_GAP = 250; // 寮瑰箷/杩涘害鏉¤繖绫婚珮棰?DOM 鍙樺寲涓嬶紝鏈€澶?4 娆?绉?        const mo = new MutationObserver(() => {
            if (scheduled) return;
            scheduled = true;
            const run = () => {
                scheduled = false;
                lastRun = Date.now();
                if (hasVideo() || isKnownPlayerPage()) applyStyle();
            };
            const wait = Math.max(0, MIN_GAP - (Date.now() - lastRun));
            requestAnimationFrame(() => {
                if (wait > 16) setTimeout(run, wait - 16);
                else run();
            });
        });
        mo.observe(document.documentElement, { childList: true, subtree: true });
        document.addEventListener('fullscreenchange', () => {
            try { mountUiChrome(); } catch (e) {}
            setTimeout(applyStyle, 80);
        });
        document.addEventListener('webkitfullscreenchange', () => {
            try { mountUiChrome(); } catch (e) {}
            setTimeout(applyStyle, 80);
        });
        window.addEventListener('resize', () => {
            try { applyCrop(); } catch (e) { /* ignore */ }
            try { tuneSubLayer(); } catch (e) { /* ignore */ }
            if (config.fullscreenOnly) setTimeout(applyStyle, 120);
        });
        // 婊氬姩鏃惰鏍囪窡鐫€瑙嗛璧帮細applyStyle 鍙湪 DOM 鍙樺姩鏃惰Е鍙戯紝婊氬姩涓嶄竴瀹氭湁鍙樺姩
        window.addEventListener('scroll', () => {
            try { placeSubTypeBadge(); } catch (e) { /* ignore */ }
            // 瑕嗙洊灞傛槸 fixed 瀹氫綅锛岄〉闈㈡粴鍔ㄥ悗瑕佹寜瑙嗛鏂颁綅缃噸鏂拌创涓€娆?            try { tuneSubLayer(); } catch (e) { /* ignore */ }
        }, true);
        // 鍚屼竴涓?video 鍒囬泦/鎹㈢墖鏃堕噸鏂板垽鏂瘮渚嬶細鏃犱笂涓嬮粦杈圭珛鍗宠繕鍘燂紝鍒妸 cover 鐣欏湪閾烘弧鐨勮棰戜笂
        ['loadedmetadata', 'emptied', 'durationchange'].forEach((ev) => {
            document.addEventListener(ev, () => {
                try { applyCrop(); } catch (e) { /* ignore */ }
            }, true);
        });
        // SPA 鍒囬泦 / 绔欑偣閲嶇粯瀛楀箷灞傛椂鍥炲埛
        setInterval(() => {
            if (hasVideo() || isKnownPlayerPage()) {
                applyStyle();
                try { syncSubTypeSoft(); } catch (e) { /* ignore */ }
            }
        }, 4000);
        // YouTube / B绔?浼氬啓琛屽唴 font-size/color 绛夛紝绾?CSS !important 鍋跺彂杈擄紱杞寮哄埗鍐欏洖鏈剼鏈彛寰?        setInterval(() => {
            if (!config.enabled || (config.fullscreenOnly && !isFullscreen())) return;
            const { fs, fw, color, textShadow, bg, op, lh } = styleVars();
            const forceStyle = (el) => {
                try {
                    // 鐖卞鑹恒€岃繘搴︽潯涓嬫柟銆嶆ā寮忎笅锛屽師灞傝钘忚捣鏉ュ彧褰撴枃鏈潵婧愶細涓嶈鍥炲啓 opacity锛?                    // 鍚﹀垯绔欑偣鐨勯€愬彞娣″嚭浼氳椤舵帀锛岃鐩栧眰杩樹細鏄剧ず涓婁竴鍙?                    if (el.closest && el.closest('[data-vsa-iqhide]')) return;
                    const s = el.style;
                    if (!s) return;
                    s.setProperty('font-size', fs + 'px', 'important');
                    s.setProperty('font-weight', String(fw), 'important');
                    s.setProperty('color', color, 'important');
                    s.setProperty('text-shadow', textShadow, 'important');
                    s.setProperty('background', bg, 'important');
                    s.setProperty('opacity', String(op), 'important');
                    s.setProperty('line-height', String(lh), 'important');
                    s.setProperty('border-radius', '4px', 'important');
                    s.setProperty('padding', '2px 8px', 'important');
                } catch (e) { /* ignore */ }
            };
            // YouTube锛氬彧寮哄埗瀛楀彿/棰滆壊/鎻忚竟/鑳屾櫙锛屼笉鍔?opacity / transform / width锛堥伩鍏?CC 娑堝け锛?            document.querySelectorAll(
                '.ytp-caption-segment, .caption-visual-line, .captions-text span, .ytp-caption-window span'
            ).forEach((el) => {
                try {
                    const s = el.style;
                    if (!s) return;
                    s.setProperty('font-size', fs + 'px', 'important');
                    s.setProperty('font-weight', String(fw), 'important');
                    s.setProperty('color', color, 'important');
                    s.setProperty('text-shadow', textShadow, 'important');
                    s.setProperty('background', bg, 'important');
                    s.setProperty('line-height', String(lh), 'important');
                    s.setProperty('border-radius', '4px', 'important');
                    s.setProperty('padding', '2px 8px', 'important');
                    s.setProperty('visibility', 'visible', 'important');
                } catch (e) { /* ignore */ }
            });
            // B绔欙紙鍚?bili-subtitle-x 涓?panel-text锛?            document.querySelectorAll(
                '.bpx-player-subtitle-panel-text, .bpx-player-subtitle-panel-text span, ' +
                'span.bili-subtitle-x-subtitle-panel-text, .bili-subtitle-x-subtitle-panel-text, ' +
                '.bpx-player-subtitle-panel span'
            ).forEach(forceStyle);
            // Tubi + 閫氱敤 caption 鏂囨湰锛堥潪涓绘祦绔欏父鍐欒鍐呮牱寮忥級
            document.querySelectorAll(
                '#captionsComponent span, .captions-component span, ' +
                '.caption span, [class*="subtitle-text"], [class*="subtitle-text"] span'
            ).forEach(forceStyle);
            // B绔欏畾浣嶅眰锛氶槻姝㈢珯鐐圭敤 inline bottom 鎶婂瓧骞曢《鍥炲幓锛堜笌 buildCSS 鐨?subBottom 淇濇寔涓€鑷达級
            const v = pickVideo();
            const barPx = config.letterbox ? barHeight(v, v) : 0;
            const estLineH = fs * (Number(lh) || 1.35) * 1.15 + 6;
            const inBarPx = barPx > 8 ? Math.max(2, Math.round((barPx - estLineH) / 2)) : 0;
            const posBottom = inBarPx ? (inBarPx + 'px') : (Math.max(0, Math.min(40, Number(config.bottom) || 12)) + '%');
            document.querySelectorAll(
                '.bpx-player-subtitle-panel-position, .bpx-player-subtitle-panel-position[data-position="bottom"]'
            ).forEach((el) => {
                try {
                    el.style.setProperty('bottom', posBottom, 'important');
                    el.style.setProperty('margin-bottom', '0', 'important');
                } catch (e) { /* ignore */ }
            });
        }, 1200);
    }

    function isKnownPlayerPage() {
        const h = location.hostname;
        return /youtube\.com|bilibili\.com|iqiyi\.com|youku\.com|v\.qq\.com|mgtv\.com|ixigua\.com|pptv\.com|tubitv\.com|ondemandchina\.com|kubb\.tv/.test(h);
    }

    // ---------- 鍦ㄧ嚎瀛楀箷 ----------
    // 瀛楀箷绔欐病鏈夊叕寮€鏃犻棬妲?API锛岃法绔欐悳绱㈤〉鍙兘鐢辨祻瑙堝櫒鎵撳紑锛涜剼鏈礋璐ｃ€岃瘑鍒墽鍚?鈫?鎵撳紑鎼滅储 鈫?鐩撮摼鎷夊彇骞舵寕杞姐€?    const SUB_SITES = {
        zimuku: { name: '瀛楀箷搴?, url: (q) => 'https://www.zimuku.org/search?q=' + encodeURIComponent(q) },
        subhd: { name: 'SubHD', url: (q) => 'https://subhd.tv/search/' + encodeURIComponent(q) },
        a4k: { name: 'A4k瀛楀箷缃?, url: (q) => 'https://www.a4k.net/search?keyword=' + encodeURIComponent(q) },
        assrt: { name: '浼皠鎵嬬綉', url: (q) => 'https://assrt.net/sub/?searchword=' + encodeURIComponent(q) },
        subtitlecat: { name: 'SubtitleCat', url: (q) => 'https://subtitlecat.com/index.php?search=' + encodeURIComponent(q) },
        opensubtitles: { name: 'OpenSubtitles', url: (q) => 'https://www.opensubtitles.com/zh-CN/search?q=' + encodeURIComponent(q) },
        osorg: { name: 'OpenSubtitles 涓枃', url: (q) => 'https://www.opensubtitles.org/zh/search/sublanguageid-chi/moviename-' + encodeURIComponent(q) },
    };

    /** 浠庨〉闈㈡爣棰樸€丱G銆佸獟浣撲細璇濈瓑鐚滃墽鍚嶄笌闆嗘暟锛涜瘑鍒笉鍒拌繑鍥炵┖涓?*/
    function detectEpisodeQuery() {
        const SITE_WORDS = /^(鐖卞鑹簗鑵捐瑙嗛|浼橀叿|鑺掓灉TV|鍝斿摡鍝斿摡|bilibili|瑗跨摐瑙嗛|鎼滅嫄瑙嗛|鐧惧害瑙嗛|鍜挄瑙嗛|PPTV|涔愯|Netflix|YouTube|Disney\+|HBO|Amazon|Prime Video)$/i;
        const JUNK = /^(鍦ㄧ嚎瑙傜湅|楂樻竻|鍏嶈垂|瀹屾暣鐗坾鍏ㄩ泦|鐢佃鍓鐢靛奖|缁艰壓|鍔ㄦ极|棣栭〉|瑙嗛|鎾斁|姝ｅ湪鎾斁|绔嬪嵆瑙傜湅|涓嬭浇|瀛楀箷|鐩稿叧鎺ㄨ崘|鐩稿叧瑙嗛|鐚滀綘鍠滄|鐑棬鎺ㄨ崘|鎾斁鍒楄〃|閫夐泦|璇勮|璇︽儏|浠嬬粛)$/;
        const EP_RE = /绗琝s*(\d+)\s*[闆嗚瘽瑭辨湡]|S\d{1,2}E(\d{1,3})|\bE(?:P)?\s*(\d{1,4})\b|(?:^|[\s\-鈥撯€擼)(\d{1,3})\s*$/i;
        const isJunk = (s) => JUNK.test(s);
        const meta = (sel) => {
            try {
                const el = document.querySelector(sel);
                return el ? String(el.content || el.textContent || '') : '';
            } catch (e) { return ''; }
        };
        const candidates = [];
        const add = (raw, weight) => {
            const s = String(raw || '').replace(/\s+/g, ' ').trim();
            if (s && s.length <= 120) candidates.push({ raw: s, weight });
        };
        add(document.title, 6);
        add(meta('meta[property="og:title"]'), 8);
        add(meta('meta[name="twitter:title"]'), 7);
        try {
            const ms = navigator.mediaSession && navigator.mediaSession.metadata;
            if (ms) add(ms.title, 7);
        } catch (e) { /* ignore */ }
        try {
            const h1 = document.querySelector('h1');
            if (h1) add(h1.textContent, 2);
        } catch (e) { /* ignore */ }
        try {
            const v = document.querySelector('video[title],video[aria-label]');
            if (v) add(v.getAttribute('title') || v.getAttribute('aria-label'), 3);
        } catch (e) { /* ignore */ }
        try {
            document.querySelectorAll('script[type="application/ld+json"]').forEach((el) => {
                try {
                    const data = JSON.parse(el.textContent || '');
                    (Array.isArray(data) ? data : [data]).forEach((it) => {
                        if (!it) return;
                        const type = String(it['@type'] || '');
                        if (/Movie|TVEpisode|TVSeries|VideoObject/i.test(type)) add(it.name || it.headline, 5);
                    });
                } catch (e) { /* ignore */ }
            });
        } catch (e) { /* ignore */ }

        const parse = (raw) => {
            let name = '';
            const book = raw.match(/銆?[^銆媇{1,40})銆?);
            if (book) name = book[1];
            if (!name) {
                const parts = raw.split(/\s*[-_|锝溌穄\s*|\s{2,}/).map((s) => s.trim()).filter(Boolean);
                const useful = parts.filter((p) => !SITE_WORDS.test(p) && !isJunk(p));
                if (useful.length) {
                    const withEp = useful.find((p) => EP_RE.test(p));
                    name = withEp || useful.slice().sort((a, b) => b.length - a.length)[0];
                }
            }
            if (!name) {
                const whole = raw.replace(/[銆娿€媇/g, '').trim();
                if (!SITE_WORDS.test(whole) && !isJunk(whole)) name = whole;
            }
            name = name.replace(/^[\s\-_|锝溌穄+|[\s\-_|锝溌穄+$/g, '')
                .replace(/^(鍦ㄧ嚎瑙傜湅|楂樻竻|鍏嶈垂|瀹屾暣鐗坾鍏ㄩ泦|鐢佃鍓鐢靛奖|缁艰壓|鍔ㄦ极|瑙嗛)\s*[路:锛歕-鈥擼?\s*/, '')
                .replace(/\s*(绗琝s*\d+\s*[闆嗚瘽瑭辨湡]|S\d{1,2}E\d{1,3}|\bE(?:P)?\s*\d{1,4}\b|[路\-鈥撯€擼\s*\d{1,3}).*$/i, '')
                .replace(/\s*(鍦ㄧ嚎瑙傜湅|鍏ㄩ泦|楂樻竻|鍏嶈垂|瀹屾暣鐗坾鐢佃鍓鐢靛奖|缁艰壓|鍔ㄦ极).*$/, '')
                .replace(/\s+/g, ' ')
                .trim();
            if (!name || name.length > 40 || SITE_WORDS.test(name) || isJunk(name)) return null;
            const m = raw.match(EP_RE);
            return { name, ep: m ? (m[1] || m[2] || m[3] || m[4] || '') : '' };
        };

        let best = null;
        const seen = new Set();
        for (const c of candidates) {
            if (seen.has(c.raw)) continue;
            seen.add(c.raw);
            const p = parse(c.raw);
            if (!p) continue;
            const score = c.weight + (p.ep ? 12 : 0) + Math.min(p.name.length, 12);
            if (!best || score > best.score) best = { name: p.name, ep: p.ep, score };
        }
        return best ? { name: best.name, ep: best.ep } : { name: '', ep: '' };
    }

    let autoSearchDone = '';
    /** 鎵撳紑闈㈡澘鏃惰嚜鍔ㄦ悳涓€娆★紱鍚屼竴閮ㄥ墽 + 鍚屼竴涓珯涓嶉噸澶嶅紑鏍囩 */
    function maybeAutoSearch() {
        if (!config.autoSearch || !panelEl || !panelEl.isConnected) return;
        const input = panelEl.querySelector('#vsa-subquery');
        const q = input ? String(input.value || '').trim() : '';
        if (!q) return;
        const siteKey = SUB_SITES[config.searchSite] ? config.searchSite : 'subhd';
        const key = siteKey + '|' + q;
        if (autoSearchDone === key) return;
        const site = SUB_SITES[siteKey];
        if (siteKey === 'opensubtitles') {
            if (!String(config.osApiKey || '').trim()) { toast('鑷姩鎼滅储闇€瑕佸厛鍦ㄩ潰鏉垮～ OpenSubtitles API Key'); return; }
            autoSearchDone = key;
            osSearch(panelEl, q);
            return;
        }
        autoSearchDone = key;
        const url = site.url(q);
        if (typeof GM_openInTab === 'function') {
            try { GM_openInTab(url, { active: false, insert: true }); toast('宸茶嚜鍔ㄦ墦寮€' + site.name + '鎼滅储'); return; } catch (e) { /* 鍥為€€ */ }
        }
        const w = window.open(url, '_blank', 'noopener');
        toast(w ? '宸茶嚜鍔ㄦ墦寮€' + site.name + '鎼滅储' : '娴忚鍣ㄦ嫤鎴簡鑷姩鎵撳紑锛岃鐐光€滄墦寮€瀛楀箷绔欐悳绱⑩€?);
    }

    /** 浠?zip 閲屽彇浣撶Н鏈€澶х殑瀛楀箷鏂囦欢锛堟鐗囧瓧骞曢€氬父鏈€澶э紝鍙伩寮€璇存槑/骞垮憡 txt锛?*/
    async function unzipSubtitle(buf) {
        const u8 = new Uint8Array(buf);
        if (!(u8[0] === 0x50 && u8[1] === 0x4b)) return null;
        const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
        // 浠庡熬閮ㄥ線鍓嶆壘 EOCD锛屽吋瀹瑰帇缂╁寘娉ㄩ噴瀛楁
        let eocd = -1;
        for (let i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--) {
            if (u8[i] === 0x50 && u8[i + 1] === 0x4b && u8[i + 2] === 0x05 && u8[i + 3] === 0x06) { eocd = i; break; }
        }
        if (eocd < 0) return null;
        const total = dv.getUint16(eocd + 10, true);
        let off = dv.getUint32(eocd + 16, true);
        const entries = [];
        for (let i = 0; i < total; i++) {
            if (dv.getUint32(off, true) !== 0x02014b50) break;
            const method = dv.getUint16(off + 10, true);
            const compSize = dv.getUint32(off + 20, true);
            const nameLen = dv.getUint16(off + 28, true);
            const extraLen = dv.getUint16(off + 30, true);
            const commentLen = dv.getUint16(off + 32, true);
            const localOff = dv.getUint32(off + 42, true);
            const name = new TextDecoder('utf-8').decode(u8.subarray(off + 46, off + 46 + nameLen));
            entries.push({ name, method, compSize, localOff });
            off += 46 + nameLen + extraLen + commentLen;
        }
        const subs = entries.filter((e) => /\.(srt|ass|ssa|vtt)$/i.test(e.name) && e.compSize > 0);
        if (!subs.length) return null;
        subs.sort((a, b) => b.compSize - a.compSize);
        const hit = subs[0];
        const lh = hit.localOff;
        const start = lh + 30 + dv.getUint16(lh + 26, true) + dv.getUint16(lh + 28, true);
        const data = u8.subarray(start, start + hit.compSize);
        if (hit.method === 0) return { name: hit.name, buffer: data };
        if (hit.method !== 8) return null; // 鍙鐞?store / deflate锛屽叾瀹冨帇缂╃畻娉曚笉鏀寔
        const plain = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        const out = new Uint8Array(await new Response(plain).arrayBuffer());
        return { name: hit.name, buffer: out };
    }

    /** 鐩撮摼鎷夊彇锛氱函鏂囨湰 / gzip / zip 閮借兘澶勭悊锛屾垚鍔熷悗鐩存帴鎸傝浇鍒板綋鍓嶈棰?*/
    function fetchSubtitleFromUrl(url, hintName, done) {
        if (typeof GM_xmlhttpRequest !== 'function') {
            toast('褰撳墠绠＄悊鍣ㄦ湭寮€鏀捐法绔欒姹傦紝璇锋敼鐢ㄣ€屾湰鍦板鎸傚瓧骞曘€嶉€夋枃浠?);
            if (done) done();
            return;
        }
        toast('姝ｅ湪鑾峰彇瀛楀箷鈥?);
        GM_xmlhttpRequest({
            method: 'GET',
            url,
            responseType: 'arraybuffer',
            timeout: 20000,
            onload: async (res) => {
                try {
                    if (res.status >= 400) { toast('涓嬭浇澶辫触锛欻TTP ' + res.status); return; }
                    let data = res.response;
                    let name = hintName || decodeURIComponent((url.split('/').pop() || '鍦ㄧ嚎瀛楀箷').split('?')[0]);
                    const u8 = new Uint8Array(data);
                    if (u8[0] === 0x50 && u8[1] === 0x4b) {
                        const z = await unzipSubtitle(data);
                        if (!z) { toast('鍘嬬缉鍖呴噷娌℃壘鍒板瓧骞曟枃浠?); return; }
                        data = z.buffer;
                        name = (z.name.split('/').pop() || name);
                    } else if (u8[0] === 0x1f && u8[1] === 0x8b) {
                        const plain = new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'));
                        data = await new Response(plain).arrayBuffer();
                    }
                    const cues = parseSubtitle(decodeSubtitleBuffer(data));
                    if (!cues.length) { toast('娌¤В鏋愬埌瀛楀箷鏉＄洰'); return; }
                    setLocalCues(cues, name);
                    toast('宸插姞杞?' + cues.length + ' 鏉″瓧骞?);
                } catch (e) {
                    toast('瀛楀箷瑙ｆ瀽澶辫触');
                } finally {
                    if (done) done();
                }
            },
            onerror: () => { toast('涓嬭浇澶辫触锛氱綉缁滄垨绔欑偣闄愬埗'); if (done) done(); },
            ontimeout: () => { toast('涓嬭浇瓒呮椂'); if (done) done(); },
        });
    }

    // ---------- OpenSubtitles 瀹樻柟 API ----------
    const OS_API = 'https://api.opensubtitles.com/api/v1';
    const OS_UA = 'SubtitleAdjust v1.3.20';

    function osReady() {
        if (typeof GM_xmlhttpRequest !== 'function') { toast('褰撳墠绠＄悊鍣ㄦ湭寮€鏀捐法绔欒姹?); return false; }
        if (!String(config.osApiKey || '').trim()) { toast('鍏堝湪闈㈡澘閲屽～ OpenSubtitles API Key'); return false; }
        return true;
    }

    /** 缁熶竴璧?GM_xmlhttpRequest锛氬繀椤诲甫 Api-Key锛屼笖蹇呴』甯﹁嚜瀹氫箟 User-Agent锛堢己 UA 浼氳 Kong 鎷︽垚 403 blocked锛?*/
    function osRequest(method, path, body, onOk, onFail) {
        GM_xmlhttpRequest({
            method,
            url: OS_API + path,
            timeout: 20000,
            headers: {
                'User-Agent': OS_UA,
                'Api-Key': String(config.osApiKey || '').trim(),
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            data: body ? JSON.stringify(body) : undefined,
            onload: (res) => {
                let json = null;
                try { json = JSON.parse(res.responseText || '{}'); } catch (e) { json = null; }
                if (res.status >= 200 && res.status < 300) { onOk(json || {}, res); return; }
                const msg = (json && json.message) || ('HTTP ' + res.status);
                onFail(msg, res, json);
            },
            onerror: () => onFail('缃戠粶閿欒鎴栬绔欑偣鎷︽埅'),
            ontimeout: () => onFail('璇锋眰瓒呮椂'),
        });
    }

    function osSearch(panel, query) {
        if (!osReady()) return;
        toast('姝ｅ湪鎼滅储 OpenSubtitles鈥?);
        const q = '/subtitles?query=' + encodeURIComponent(query)
            + '&languages=zh-cn,zh-tw,en&order_by=download_count&order_direction=desc&limit=12';
        osRequest('GET', q, null, (json) => {
            const rows = [];
            (json.data || []).forEach((it) => {
                const a = it.attributes || {};
                const f = (a.files && a.files[0]) || {};
                if (!f.file_id) return;
                rows.push({
                    fileId: f.file_id,
                    name: f.file_name || '(鏈懡鍚?',
                    lang: a.language || '',
                    dl: a.download_count || 0,
                    release: a.release || (a.feature_details && a.feature_details.title) || '',
                });
            });
            // API 鐨?limit 鍙傛暟瀹為檯涓嶇敓鏁堬紙浼氳繑鍥?50 鏉★級锛屽鎴风鎴柇鍒?12 鏉?            const shown = rows.slice(0, 12);
            renderOsList(panel, shown);
            toast(shown.length ? '鎵惧埌 ' + shown.length + ' 鏉″瓧骞? : '娌℃湁鎼滃埌瀛楀箷');
        }, (msg) => toast('鎼滅储澶辫触锛? + msg));
    }

    /** 鍙覆鏌撴枃鏈敤 textContent锛岄伩鍏嶆枃浠跺悕閲岀殑灏栨嫭鍙疯褰?HTML 瑙ｆ瀽 */
    function renderOsList(panel, rows) {
        if (!panel || !panel.isConnected) return;
        const box = panel.querySelector('#vsa-oslist');
        if (!box) return;
        box.textContent = '';
        box.style.display = rows.length ? 'block' : 'none';
        rows.forEach((r, i) => {
            const item = document.createElement('div');
            item.className = 'vsa-ositem';
            const line = document.createElement('div');
            line.className = 'vsa-osline';
            const label = document.createElement('span');
            label.className = 'vsa-osname';
            label.textContent = (i + 1) + '. ' + r.name;
            label.title = r.release;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = '涓嬭浇';
            btn.onclick = () => {
                btn.disabled = true;
                btn.textContent = '鈥?;
                osDownload(panel, r, () => { btn.disabled = false; btn.textContent = '涓嬭浇'; });
            };
            line.appendChild(label);
            line.appendChild(btn);
            const meta = document.createElement('span');
            meta.className = 'vsa-osmeta';
            meta.textContent = r.lang + ' 路 ' + r.dl + ' 娆′笅杞? + (r.release ? ' 路 ' + r.release : '');
            item.appendChild(line);
            item.appendChild(meta);
            box.appendChild(item);
        });
    }

    function osDownload(panel, row, done) {
        toast('鐢宠涓嬭浇閾炬帴鈥?);
        osRequest('POST', '/download', { file_id: row.fileId }, (json) => {
            const link = json.link || (json.data && json.data.link);
            if (!link) { toast('娌℃嬁鍒颁笅杞藉湴鍧€'); if (done) done(); return; }
            const remain = json.remaining;
            fetchSubtitleFromUrl(link, row.name, () => {
                if (typeof remain === 'number') toast('宸插姞杞斤紝浠婃棩鍓╀綑 ' + remain + ' 娆?);
                if (done) done();
            });
        }, (msg) => { toast('涓嬭浇澶辫触锛? + msg); if (done) done(); });
    }

    // ---------- 鏈湴澶栨寕瀛楀箷 ----------
    // 瀛楀箷鐢辫剼鏈嚜宸辨覆鏌擄紝涓嶅啓杩?<track>锛屽洜姝や笉鍙楃珯鐐瑰瓧骞曞紑鍏炽€丏RM 闄愬埗
    let localCues = [];   // [{ s, e, t }]
    let localName = '';
    let localEl = null;
    let localRaf = 0;
    let localKey = '';

    /** 浼樺厛 UTF-8锛涘嚭鐜版浛鎹㈠瓧绗﹁鏄庡鏄?GBK/GB18030 瀛楀箷锛屽啀鍥為€€涓€娆?*/
    function decodeSubtitleBuffer(buf) {
        let txt = '';
        try {
            txt = new TextDecoder('utf-8', { fatal: false }).decode(buf);
        } catch (e) { txt = ''; }
        if (!txt || txt.indexOf('\uFFFD') >= 0) {
            try { txt = new TextDecoder('gbk').decode(buf); } catch (e) { /* ignore */ }
        }
        return (txt || '').replace(/^\uFEFF/, '');
    }

    /** 00:00:01,000 / 00:00:01.000 / 0:00:01.00 / 00:00:01 / 00:01,5 鈫?绉?*/
    function parseCueTime(v) {
        const s = String(v || '').trim();
        let m = s.match(/^(\d+):(\d{1,2}):(\d{1,2})[.,](\d{1,3})$/);
        if (m) return (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) + Number('0.' + m[4]);
        m = s.match(/^(\d+):(\d{1,2}):(\d{1,2})$/); // 缂烘绉?        if (m) return (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]);
        m = s.match(/^(\d{1,3}):(\d{1,2})[.,](\d{1,3})$/); // mm:ss,fff
        if (m) return (+m[1]) * 60 + (+m[2]) + Number('0.' + m[3]);
        return NaN;
    }

    /** 瑙ｆ瀽 SRT / WebVTT / ASS(SSA) 鈫?[{s,e,t}]锛屾寜寮€濮嬫椂闂存帓搴?*/
    function parseSubtitle(text) {
        const src = String(text || '').replace(/\r\n?/g, '\n');
        const cues = [];
        if (/\[Events\]/i.test(src) && /^Dialogue:/mi.test(src)) {
            // 鈥斺€?ASS / SSA 鈥斺€?            let idx = { start: 1, end: 2, text: 9 };
            const fmt = src.match(/^Format:\s*(.+)$/mi);
            if (fmt) {
                const names = fmt[1].split(',').map((s) => s.trim().toLowerCase());
                const i1 = names.indexOf('start');
                const i2 = names.indexOf('end');
                const i3 = names.indexOf('text');
                if (i1 >= 0 && i2 >= 0 && i3 >= 0) idx = { start: i1, end: i2, text: i3 };
            }
            src.split('\n').forEach((line) => {
                const m = line.match(/^Dialogue:\s*(.*)$/i);
                if (!m) return;
                const parts = m[1].split(',');
                if (parts.length <= idx.text) return;
                const s = parseCueTime(parts[idx.start]);
                const e = parseCueTime(parts[idx.end]);
                const body = parts.slice(idx.text).join(',')
                    .replace(/\{[^}]*\}/g, '')
                    .replace(/\\N/gi, '\n')
                    .replace(/\\n/gi, '\n')
                    .trim();
                if (!body || Number.isNaN(s) || Number.isNaN(e)) return;
                cues.push({ s, e, t: body });
            });
        } else {
            // 鈥斺€?SRT / WebVTT锛堟寜绌鸿鍒嗗潡锛屽潡鍐呮壘 --> 琛岋級鈥斺€?            src.split(/\n{2,}/).forEach((block) => {
                const lines = block.split('\n').filter((l) => l.trim() !== '');
                if (!lines.length) return;
                const ti = lines.findIndex((l) => l.indexOf('-->') >= 0);
                if (ti < 0) return;
                const m = lines[ti].match(/(\d+:\d{1,2}:\d{1,2}[.,]\d{1,3})\s*-->\s*(\d+:\d{1,2}:\d{1,2}[.,]\d{1,3})/);
                if (!m) return;
                const s = parseCueTime(m[1]);
                const e = parseCueTime(m[2]);
                const body = lines.slice(ti + 1).join('\n')
                    .replace(/<\/?[^>]+>/g, '')
                    .replace(/&nbsp;/gi, ' ')
                    .replace(/&lt;/gi, '<')
                    .replace(/&gt;/gi, '>')
                    .replace(/&amp;/gi, '&')
                    .trim();
                if (!body || Number.isNaN(s) || Number.isNaN(e)) return;
                cues.push({ s, e, t: body });
            });
        }
        cues.sort((a, b) => a.s - b.s);
        return cues;
    }

    function hideLocal() {
        if (localEl) localEl.style.display = 'none';
        localKey = '';
    }

    /** 瑕嗙洊灞傚榻愯棰戠敾闈紱鍘熺敓鍏ㄥ睆鏃舵寕杩涘叏灞忓鍣紝鍚﹀垯閭ｅ眰涓嶄細娓叉煋 */
    function ensureLocalLayer(video) {
        const root = document.fullscreenElement || document.webkitFullscreenElement;
        const host = (root && root.tagName !== 'VIDEO') ? root : document.body;
        if (!localEl || !localEl.isConnected) {
            localEl = document.createElement('div');
            localEl.id = 'vsa-local-sub';
            localEl.innerHTML = '<div class="vsa-sub-line"></div>';
        }
        if (localEl.parentElement !== host) host.appendChild(localEl);
        const r = video.getBoundingClientRect();
        localEl.style.left = Math.round(r.left) + 'px';
        localEl.style.top = Math.round(r.top) + 'px';
        localEl.style.width = Math.round(r.width) + 'px';
        localEl.style.height = Math.round(r.height) + 'px';
        return localEl;
    }

    /** 鏈夊簳閮ㄩ粦鏉℃椂鎶婂鎸傚瓧骞曡鍘嬭繘榛戞潯閲屽眳涓紱娌℃湁榛戞潯灏遍€€鍥?CSS 鐨勩€岃窛搴曢儴 %銆?*/
    function placeLocalLine(line, video) {
        // 瑕嗙洊灞傚凡瀵归綈瑙嗛妗嗭紝杩欓噷鐩存帴浠?video 鑷韩涓哄熀鍑嗭紝閬垮厤鍙栨暣璇樊
        const vr = video.getBoundingClientRect();
        // 瀛楀箷鎼埌杩涘害鏉′笅鏂规椂锛屽鎸傚瓧骞曞悓鏍疯窡鍒版帶鍒舵爮涓嬫部锛堟病鏈夌┖妗ｅ氨鍘嬪埌灞忓箷鏈€搴曚竴琛岋級
        const prof = currentSubProfile();
        if (prof && belowBarOn(prof) && vr.height > 0) {
            const off = bottomOffsetPx();
            const lh = line.getBoundingClientRect().height || 0;
            const estH = lh || Math.round((Number(config.fontSize) || 22) * (Number(config.lineHeight) || 1.35)) + 8;
            const need = estH + 4;
            let top;
            if (window.innerHeight - (vr.bottom + 6) >= need - 6) {
                top = iqBarBottom(vr, prof.bar) + 6 + off - vr.top;
                top = Math.min(top, window.innerHeight - need - vr.top);
            } else {
                top = Math.min(window.innerHeight - need, window.innerHeight - need + off) - vr.top;
                top = Math.max(8, top);
            }
            top = Math.max(0, Math.round(top));
            line.style.removeProperty('bottom');
            line.style.setProperty('top', top + 'px', 'important');
            return;
        }
        const bar = letterboxBottom(video, video);
        if (!bar) { line.style.removeProperty('bottom'); line.style.removeProperty('top'); return; }
        line.style.removeProperty('top');
        const lh = line.getBoundingClientRect().height || 0;
        const px = lh > 0
            ? Math.max(2, Math.round((bar - lh) / 2))
            : Math.max(2, Math.round(bar * 0.45));
        line.style.setProperty('bottom', px + 'px', 'important');
    }

    function localTick() {
        localRaf = 0;
        const video = pickVideo();
        if (!video || !localCues.length) { hideLocal(); return; }
        const layer = ensureLocalLayer(video);
        const line = layer.querySelector('.vsa-sub-line');
        const t = video.currentTime;
        let active = null;
        for (let i = 0; i < localCues.length; i++) {
            const c = localCues[i];
            if (c.s > t) break;
            if (t <= c.e) { active = c; break; }
        }
        if (active) {
            const key = active.s + '|' + active.e + '|' + active.t;
            if (key !== localKey) {
                line.textContent = active.t;
                localKey = key;
            }
            layer.style.display = 'block';
            // 鍏堟樉绀哄啀瀹氫綅锛歭ine 闅愯棌鏃堕噺涓嶅埌楂樺害
            placeLocalLine(line, video);
        } else {
            hideLocal();
        }
        if (!video.paused) localRaf = requestAnimationFrame(localTick);
    }

    function bindLocalVideo(video) {
        if (!video || video.__vsaLocalBound) return;
        video.__vsaLocalBound = true;
        ['play', 'seeked', 'timeupdate', 'loadedmetadata'].forEach((ev) => {
            video.addEventListener(ev, () => {
                if (localCues.length && !localRaf) localRaf = requestAnimationFrame(localTick);
            });
        });
    }

    function repositionLocal() {
        if (!localCues.length) return;
        const video = pickVideo();
        if (!video) { hideLocal(); return; }
        bindLocalVideo(video);
        ensureLocalLayer(video);
        localTick();
    }

    function setLocalCues(cues, name) {
        localCues = cues || [];
        localName = name || '';
        localKey = '';
        if (localRaf) { cancelAnimationFrame(localRaf); localRaf = 0; }
        if (!localCues.length) { hideLocal(); refreshPanelSubstatus(); return; }
        const video = pickVideo();
        if (video) bindLocalVideo(video);
        localTick();
        refreshPanelSubstatus();
    }

    function clearLocalSub() {
        localCues = [];
        localName = '';
        localKey = '';
        if (localRaf) { cancelAnimationFrame(localRaf); localRaf = 0; }
        if (localEl) { localEl.remove(); localEl = null; }
        refreshPanelSubstatus();
        toast('宸叉竻闄ゆ湰鍦板瓧骞?);
    }

    function refreshPanelSubstatus() {
        if (!panelEl || !panelEl.isConnected) return;
        const el = panelEl.querySelector('#vsa-substat');
        if (!el) return;
        el.textContent = localCues.length ? localName + ' 路 ' + localCues.length + ' 鏉? : '鏈姞杞?;
    }

    // ---------- 闈㈡澘 ----------
    function statusText() {
        if (!config.enabled) return '宸插叧闂?;
        return config.fullscreenOnly ? '宸插紑鍚?路 浠呭叏灞? : '宸插紑鍚?;
    }

    /** 闈㈡澘椤堕儴鐘舵€佸窘鏍囬殢閰嶇疆瀹炴椂鍒锋柊锛堝嬀閫夋銆丄lt+V銆佹仮澶嶉粯璁ら兘浼氳蛋鍒拌繖閲岋級 */
    function refreshPanelStatus() {
        if (!panelEl || !panelEl.isConnected) return;
        const box = panelEl.querySelector('#vsa-status');
        if (!box) return;
        box.classList.toggle('is-off', !config.enabled);
        const enabled = panelEl.querySelector('#vsa-enabled');
        if (enabled) enabled.checked = !!config.enabled;
        const onoff = box.querySelector('#vsa-onoff');
        if (onoff) onoff.textContent = config.enabled ? '锛堝紑锛? : '锛堝叧锛?;
        const txt = box.querySelector('.vsa-status-text');
        if (txt) txt.textContent = statusText();
    }

    // ==================== 瀛楀箷绫诲瀷鍒ゆ柇锛氱‖瀛楀箷 / 杞瓧骞曪紙v1.3.37锛?====================
    // 杞瓧骞?= 鍙垎绂荤殑瀛楀箷鏁版嵁锛氬師鐢?textTrack銆佺珯鐐?DOM 瀛楀箷灞傘€佹湰鑴氭湰澶栨寕/鏈湴瀛楀箷锛?    // 纭瓧骞?= 鐑у綍杩涚敾闈㈢殑鏂囧瓧锛孋SS 鏀逛笉鍒般€傚垽鏂垎涓ゅ眰锛?    //   1) 缁撴瀯灞傦紙鍙潬锛夛細椤甸潰閲屾湁瀛楀箷杞?瀛楀箷灞傝妭鐐?鈫?杞瓧骞曪紱
    //   2) 鐢婚潰灞傦紙杈呭姪锛夛細鎶婂綋鍓嶅抚缂╁埌灏忕敾甯冿紝鐪嬪簳閮ㄤ竴娈垫湁娌℃湁銆岀粏銆佷寒銆佹í璺ㄧ敾闈腑娈点€嶇殑鏂囧瓧鍍忕礌銆?    //      璺ㄥ煙鎴?DRM 瑙嗛鐢诲竷浼氳姹℃煋锛坓etImageData 鎶?SecurityError锛夛紝杩欐椂鍙兘缁欏€惧悜鎬х粨璁哄苟鍐欐槑渚濇嵁銆?    const SUB_DOM_SELECTORS = [
        '.bpx-player-subtitle-panel-text', '.bpx-player-subtitle-panel span',
        'span.bili-subtitle-x-subtitle-panel-text', '.bili-subtitle-x-subtitle-panel-text',
        '.html5-video-player .ytp-caption-segment', '.html5-video-player .caption-window span',
        '.vjs-text-track-cue', '.jw-text-track-cue', '.dplayer-subtitle', '.xgplayer-subtitle',
        '.iqp-subtitle-text', '.txp-subtitles', '.youku-subtitle', '.art-subtitle',
        '.fp-captions', '.plyr__caption', '.mejs-captions-text', '.shaka-text-container span',
        '#captionsComponent span', '[class*="subtitle-text"] span',
    ];

    const SUB_KIND_META = {
        soft: { text: '杞瓧骞?, cls: 'is-soft', color: '#4ade80' },
        hard: { text: '纭瓧骞?, cls: 'is-hard', color: '#fbbf24' },
        none: { text: '鏃犲瓧骞?, cls: 'is-none', color: '#cbd5e1' },
        unknown: { text: '寰呭垽鏂?, cls: 'is-none', color: '#cbd5e1' },
    };

    let subType = { kind: 'unknown', detail: '鎵撳紑闈㈡澘鍚庤嚜鍔ㄥ垽鏂?, at: 0 };
    let subTypeBusy = false;

    function setSubType(kind, detail) {
        subType = { kind: kind, detail: detail || '', at: Date.now() };
        refreshPanelSubType();
        ensureSubTypeBadge();
    }

    /** 绔欑偣瀛楀箷灞傦細鑺傜偣瑕佹湁鍙鏂囧瓧锛屼笖浣嶇疆鍘嬪湪瑙嗛鐢婚潰鑼冨洿鍐咃紝閬垮厤鎶婃鏂?寮瑰箷褰撳瓧骞?*/
    function visibleDomSubLayer() {
        const v = pickVideo();
        const vr = v ? v.getBoundingClientRect() : null;
        for (let i = 0; i < SUB_DOM_SELECTORS.length; i++) {
            let list;
            try { list = document.querySelectorAll(SUB_DOM_SELECTORS[i]); } catch (e) { continue; }
            for (let j = 0; j < list.length; j++) {
                const el = list[j];
                if (el.closest && el.closest('#vsa-local-sub')) continue; // 鏈剼鏈嚜宸辩殑灞傚崟鐙畻
                const txt = (el.textContent || '').trim();
                if (!txt) continue;
                const r = el.getBoundingClientRect();
                if (r.width < 8 || r.height < 4) continue;
                if (vr && vr.width > 0) {
                    const near = r.left < vr.right + 40 && r.right > vr.left - 40
                        && r.top < vr.bottom + 40 && r.bottom > vr.top - 40;
                    if (!near) continue;
                }
                return { text: txt };
            }
        }
        return null;
    }

    /** 缁撴瀯灞傦細鎵€鏈夎兘璇佹槑銆屽瓧骞曟槸鍙垎绂绘暟鎹€嶇殑杩硅薄 */
    function softSubSignals() {
        const out = [];
        if (localCues.length) out.push('鑴氭湰澶栨寕 ' + localCues.length + ' 鏉?);
        const v = pickVideo();
        if (v) {
            let loaded = 0;
            let declared = 0;
            try {
                const tr = v.textTracks;
                for (let i = 0; tr && i < tr.length; i++) {
                    const t = tr[i];
                    if (!t || (t.kind !== 'subtitles' && t.kind !== 'captions')) continue;
                    if (t.cues && t.cues.length) loaded++;
                    else declared++;
                }
                const tags = v.querySelectorAll('track[kind="subtitles"],track[kind="captions"]').length;
                if (tags > declared) declared = tags;
            } catch (e) { /* ignore */ }
            if (loaded) out.push('鍘熺敓瀛楀箷杞?' + loaded + ' 鏉″凡鍔犺浇');
            else if (declared) out.push('鍘熺敓瀛楀箷杞?' + declared + ' 鏉?);
        }
        const dom = visibleDomSubLayer();
        if (dom) out.push('绔欑偣瀛楀箷灞傘€? + (dom.text.length > 14 ? dom.text.slice(0, 14) + '鈥? : dom.text) + '銆?);
        return out;
    }

    /**
     * 鐢婚潰灞傞噰鏍凤細'text' 搴曢儴鏈夋枃瀛楄抗璞?/ 'clear' 搴曢儴骞插噣 / 'blocked' 鐢婚潰璇讳笉鍒帮紙璺ㄥ煙路DRM锛? 'pending' 杩樻病鐢婚潰
     * 鍙湅 60%~92% 楂樺害杩欎竴娈碉細瀛楀箷甯搁┗鍖猴紝涓旈伩寮€鏈€搴曢儴 8% 鐨勬挱鏀惧櫒鎺т欢锛堣繘搴︽潯浼氳璇鎴愭枃瀛楋級
     */
    function sampleBurnedText() {
        const v = pickVideo();
        if (!v || !v.videoWidth || v.readyState < 2) return 'pending';
        try {
            const W = 320;
            const H = Math.max(60, Math.round(W * (v.videoHeight / v.videoWidth)));
            const cv = v.__vsaSampleCanvas || (v.__vsaSampleCanvas = document.createElement('canvas'));
            cv.width = W;
            cv.height = H;
            const ctx = cv.getContext('2d', { willReadFrequently: true });
            if (!ctx) return 'blocked';
            ctx.drawImage(v, 0, 0, W, H);
            const y0 = Math.round(H * 0.6);
            const y1 = Math.round(H * 0.92);
            const data = ctx.getImageData(0, y0, W, y1 - y0).data;
            const rows = y1 - y0;
            let textRows = 0;
            let brightSum = 0;
            for (let y = 0; y < rows; y++) {
                let bright = 0;
                let edges = 0;
                let minX = W;
                let maxX = -1;
                let prev = -1;
                for (let x = 0; x < W; x++) {
                    const p = (y * W + x) * 4;
                    const r = data[p];
                    const g = data[p + 1];
                    const b = data[p + 2];
                    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
                    const mx = Math.max(r, g, b);
                    const mn = Math.min(r, g, b);
                    if (lum > 198 && mx - mn < 80) { // 杩戠櫧/娴呰壊锛氬瓧骞曟渶甯歌鐨勯鑹?                        bright++;
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                    }
                    if (prev >= 0 && Math.abs(lum - prev) > 80) edges++; // 绗旂敾杈圭紭锛氭枃瀛楀銆佺函鑹插潡灏?                    prev = lum;
                }
                const ratio = bright / W;
                const span = maxX >= 0 ? (maxX - minX + 1) / W : 0;
                brightSum += ratio;
                if (ratio >= 0.02 && ratio <= 0.5 && span >= 0.25 && span <= 0.94 && edges >= 8) textRows++;
            }
            const avg = rows ? brightSum / rows : 1;
            // 鏂囧瓧鍙崰灏戞暟鍑犺銆佹暣鍧椾寒搴︿笉楂橈紱鏁寸墖鍙戜寒锛堝ぉ绌?鐧藉/闆櫙锛変細琚?avg 涓婇檺鎸℃帀
            if (textRows >= 2 && textRows <= 18 && avg <= 0.34) return 'text';
            return 'clear';
        } catch (e) {
            return 'blocked'; // 璺ㄥ煙/DRM锛氱敾甯冭姹℃煋
        }
    }

    /** 杩炵画閲囨牱 8 甯э紙绾?3.5s锛夛細杞瓧骞曡抗璞′紭鍏堬紱鍚﹀垯鎸夌敾闈㈠眰璇佹嵁缁欑粨璁?*/
    function detectSubType() {
        if (subTypeBusy) return;
        const v = pickVideo();
        if (!v) { setSubType('unknown', '椤甸潰閲岃繕娌℃壘鍒拌棰?); return; }
        subTypeBusy = true;
        setSubType('unknown', '鍒ゆ柇涓€?);
        const hits = { text: 0, clear: 0, blocked: 0, pending: 0 };
        let round = 0;
        const finish = () => {
            subTypeBusy = false;
            const cur = pickVideo();
            if (hits.text >= 2) {
                setSubType('hard', '鐢婚潰搴曢儴閲囨牱鍒扮儳褰曟枃瀛楋紙' + hits.text + '/8 甯э級锛孋SS 鏀逛笉鍒?);
                return;
            }
            if (hits.blocked && !hits.clear) {
                setSubType('hard', '娌℃湁鍙垎绂荤殑瀛楀箷杞?瀛楀箷灞傦紝鐢婚潰鍙楄法鍩熸垨 DRM 淇濇姢鏃犳硶閲囨牱锛堢‖瀛楀箷甯歌锛?);
                return;
            }
            if (cur && cur.paused) {
                setSubType('unknown', '瑙嗛鏆傚仠涓紝鎾斁鍑犵鍚庡啀鐐广€岄噸鍒ゃ€嶆洿鍑?);
                return;
            }
            if (hits.text === 1) {
                setSubType('unknown', '浠?1 甯ч噰鏍峰埌鐤戜技鏂囧瓧锛屽彲鐐广€岄噸鍒ゃ€嶅啀纭');
                return;
            }
            setSubType('none', '娌℃湁瀛楀箷杞?瀛楀箷灞傦紝鐢婚潰搴曢儴涔熸病妫€娴嬪埌鏂囧瓧');
        };
        const tick = () => {
            round++;
            const sig = softSubSignals();
            if (sig.length) {
                subTypeBusy = false;
                setSubType('soft', sig.join(' 路 '));
                return;
            }
            const r = sampleBurnedText();
            if (hits[r] !== undefined) hits[r]++;
            if (round >= 8) { finish(); return; }
            setTimeout(tick, 450);
        };
        tick();
    }

    /** 鍙仛缁撴瀯灞傚悓姝ワ紙杞婚噺锛岀粰 4s 杞鐢級锛氬瓧骞曡建/瀛楀箷灞傚悗鍑虹幇鎴栬鍏虫帀鏃惰窡鐫€鏀瑰彛 */
    function syncSubTypeSoft() {
        if (subTypeBusy) return;
        const sig = softSubSignals();
        if (sig.length) {
            if (subType.kind !== 'soft') setSubType('soft', sig.join(' 路 '));
            return;
        }
        if (subType.kind === 'soft') setSubType('unknown', '瀛楀箷杞?瀛楀箷灞傚凡娑堝け锛屽彲鐐广€岄噸鍒ゃ€嶇‘璁?);
    }

    function refreshPanelSubType() {
        if (!panelEl || !panelEl.isConnected) return;
        const pill = panelEl.querySelector('.vsa-subtype-pill');
        if (!pill) return;
        const meta = SUB_KIND_META[subType.kind] || SUB_KIND_META.unknown;
        pill.textContent = meta.text;
        pill.classList.remove('is-soft', 'is-hard', 'is-none');
        pill.classList.add(meta.cls);
        const d = panelEl.querySelector('#vsa-subtypedetail');
        if (d) d.textContent = subType.detail || '';
    }

    function removeSubTypeBadge() {
        const el = document.getElementById('vsa-subtype-badge');
        if (el) { try { el.remove(); } catch (e) { /* ignore */ } }
    }

    function placeSubTypeBadge() {
        const el = document.getElementById('vsa-subtype-badge');
        if (!el) return;
        const v = pickVideo();
        if (!v) { el.style.display = 'none'; return; }
        const r = v.getBoundingClientRect();
        if (r.width < 40 || r.height < 40 || r.bottom < 0 || r.top > (window.innerHeight || 0)) {
            el.style.display = 'none';
            return;
        }
        el.style.display = 'block';
        el.style.left = Math.round(Math.max(6, r.left + 10)) + 'px';
        el.style.top = Math.round(Math.max(6, r.top + 10)) + 'px';
    }

    function ensureSubTypeBadge() {
        if (!config.subTypeBadge || subType.kind === 'unknown') { removeSubTypeBadge(); return; }
        let el = document.getElementById('vsa-subtype-badge');
        if (!el) {
            el = document.createElement('div');
            el.id = 'vsa-subtype-badge';
            el.style.cssText = [
                'position:fixed', 'z-index:2147483644', 'pointer-events:none',
                'padding:2px 8px', 'border-radius:999px',
                'font:700 12px system-ui,-apple-system,"Segoe UI",sans-serif',
                'background:rgba(0,0,0,.62)', 'border:1px solid rgba(255,255,255,.28)',
                'letter-spacing:.02em',
            ].join(';');
            document.documentElement.appendChild(el);
        }
        const meta = SUB_KIND_META[subType.kind] || SUB_KIND_META.unknown;
        el.textContent = meta.text;
        el.style.color = meta.color;
        try { mountUiChrome(); } catch (e) { /* ignore */ }
        placeSubTypeBadge();
    }

    /** 闈㈡澘璐村湪鎮诞鎸夐挳涓嬫柟灞曞紑锛堟寜閽鎷栬蛋鍚庨潰鏉夸篃璺熺潃璧帮級锛涗笅鏂规斁涓嶄笅鏃惰嚜鍔ㄧ炕鍒版寜閽笂鏂?*/
    function positionPanelToFab() {
        if (!panelEl || !panelEl.isConnected) return;
        if (!fabEl || !fabEl.isConnected) return;
        const r = fabEl.getBoundingClientRect();
        if (!r.width) return;
        const vh = window.innerHeight || 900;
        const ph = panelEl.offsetHeight || 0;
        const below = Math.round(r.bottom + 8);
        panelEl.style.right = Math.round(Math.max(8, window.innerWidth - r.right)) + 'px';
        panelEl.style.top = (ph && below + ph > vh - 8)
            ? Math.round(Math.max(8, r.top - ph - 8)) + 'px'
            : below + 'px';
    }

    /** 闈㈡澘宸插湪灞忓箷涓婏細姣忔灞曞紑閮芥寜褰撳墠鏍囬鍒锋柊鍓у悕锛岄伩鍏嶆崲鍓у悗浠嶆樉绀轰笂涓€閮紙panel 鏄崟渚嬪鐢紝涓嶄細閲嶅缓锛?*/
    function refreshPanelKeyword() {
        if (!panelEl || !panelEl.isConnected) return;
        const input = panelEl.querySelector('#vsa-subquery');
        if (!input) return;
        const det = detectEpisodeQuery();
        if (!det.name) return;
        if (input.value.trim() !== det.name) {
            input.value = det.name;
            config.subQuery = det.name;
            saveConfig();
        }
        const qstat = panelEl.querySelector('#vsa-querystat');
        if (qstat) qstat.textContent = det.ep ? '鏍囬閲岃瘑鍒埌绗?' + det.ep + ' 闆? : '';
    }

    function openPanel() {
        if (panelEl && panelEl.isConnected) {
            const show = panelEl.style.display === 'none';
            panelEl.style.display = show ? 'block' : 'none';
            if (show) {
                refreshPanelKeyword();
                positionPanelToFab();
                maybeAutoSearch();
                // 姣忔灞曞紑閮介噸鍒や竴娆★細鎹㈤泦/鎹㈢珯鍚庡瓧骞曞舰鎬佸彲鑳戒笉鍚?                try { refreshPanelSubType(); detectSubType(); } catch (e) { /* ignore */ }
            }
            return;
        }
        panelEl = document.createElement('div');
        panelEl.id = PANEL_ID;
        panelEl.innerHTML = `
            <div class="vsa-hd">
                <span>瀛楀箷璋冭妭</span>
                <button type="button" class="vsa-close" title="鍏抽棴">脳</button>
            </div>
            <div class="vsa-bd">
                <label class="vsa-row${config.enabled ? '' : ' is-off'}" id="vsa-status"><input type="checkbox" id="vsa-enabled"> 鍚敤鏍峰紡瑕嗙洊<span id="vsa-onoff" class="vsa-onoff">${config.enabled ? '锛堝紑锛? : '锛堝叧锛?}</span><span class="vsa-pill vsa-status-text">${statusText()}</span></label>
                <div class="vsa-row vsa-subtype">
                    <span class="vsa-pill vsa-subtype-pill is-none">寰呭垽鏂?/span>
                    <span id="vsa-subtypedetail">${subType.detail || ''}</span>
                    <button type="button" class="vsa-mini" id="vsa-subtypedetect">閲嶅垽</button>
                </div>
                <label><input type="checkbox" id="vsa-fullscreenOnly"> 浠呭叏灞忔椂鍚敤</label>
                <label><input type="checkbox" id="vsa-cropbars"> 鍘诲洓鍛ㄩ粦杈孤疯鍒囬摵婊★紙涓婁笅/宸﹀彸榛戣竟鍧囩敓鏁堬紝澶栧湀绌洪殭涓€骞跺帇鎺夛級</label>
                <label><input type="checkbox" id="vsa-fabhidden"> 闅愯棌椤甸潰璁剧疆鎮诞鎸夐挳</label>
                <label><input type="checkbox" id="vsa-fablocked"> 閿佸畾鎮诞鎸夐挳浣嶇疆锛堥攣瀹氬悗涓嶅彲鎷栧姩锛?/label>
                <label><input type="checkbox" id="vsa-subtypebadge"> 鐢婚潰宸︿笂瑙掓爣鏄剧ず瀛楀箷绫诲瀷锛堣蒋/纭級</label>
                <label><input type="checkbox" id="vsa-persit"> 褰撳墠绔欑偣鍗曠嫭閰嶇疆锛?span id="vsa-sitekey"></span>锛?/label>
                <label class="vsa-hint" style="opacity:.75">鍕鹃€夊悗锛屾湰绔欏湪闈㈡澘閲屾敼鐨勫瑙傚彧璁板湪鏈珯锛涙湭鍗曠嫭閰嶇疆鐨勭珯鐐逛粛鐢ㄥ叏灞€璁剧疆銆?/label>

                <label>瀛楀彿 <span id="vsa-fontSize-val">${config.fontSize}</span>px</label>
                <input type="range" id="vsa-fontSize" min="12" max="100" step="1" value="${config.fontSize}">

                <label>璺濆簳閮?<span id="vsa-bottom-val">${config.bottom}</span>%</label>
                <input type="range" id="vsa-bottom" min="0" max="35" step="1" value="${config.bottom}">
                <label>浣嶇疆寰皟 <span id="vsa-bottomOffset-val">${config.bottomOffset}</span>px锛堟鍊间笅绉伙紝鏈€澶?150px锛涜礋鍊间笂绉伙紝鏈€澶?30px锛?/label>
                <input type="range" id="vsa-bottomOffset" min="-30" max="150" step="1" value="${config.bottomOffset}">
                <label><input type="checkbox" id="vsa-letterbox"> 瀛楀箷浼樺厛鏀捐繘搴曢儴榛戞潯</label>
                <label><input type="checkbox" id="vsa-iqbelowbar"> <span id="vsa-belowbar-label">瀛楀箷绉诲埌杩涘害鏉′笅鏂癸紙鐙珛瑕嗙洊灞傦紝鐖卞鑹洪粯璁ゅ紑锛?/span></label>
                <label class="vsa-hint" style="opacity:.75">鍕鹃€夊悗瀛楀箷鏀圭敤鎸傚湪椤甸潰椤跺眰鐨勮鐩栧眰锛岃创鍦ㄦ帶鍒舵爮涓嬫部鏄剧ず锛屼笉鍐嶈鎾斁鍣ㄨ鎺夋垨琚繘搴︽潯鍘嬩綇锛涖€屼綅缃井璋冦€嶆鍊肩户缁笅绉伙紝鍙帇鍒拌繘搴︽潯涓嬫部銆?/label>

                <label>閫忔槑搴?<span id="vsa-opacity-val">${config.opacity}</span></label>
                <input type="range" id="vsa-opacity" min="0.3" max="1" step="0.05" value="${config.opacity}">

                <label>鏂囧瓧棰滆壊</label>
                <input type="color" id="vsa-color" value="${config.color}">

                <label>鎻忚竟棰滆壊</label>
                <input type="color" id="vsa-strokeColor" value="${config.strokeColor}">

                <label>鎻忚竟绮楃粏 <span id="vsa-strokeWidth-val">${config.strokeWidth}</span></label>
                <input type="range" id="vsa-strokeWidth" min="0" max="4" step="0.5" value="${config.strokeWidth}">

                <label>鑳屾櫙鑹?/label>
                <input type="color" id="vsa-bgColor" value="${config.bgColor}">

                <label>鑳屾櫙閫忔槑搴?<span id="vsa-bgOpacity-val">${config.bgOpacity}</span></label>
                <input type="range" id="vsa-bgOpacity" min="0" max="0.9" step="0.05" value="${config.bgOpacity}">

                <label>鏈€澶у搴?<span id="vsa-maxWidth-val">${config.maxWidth}</span>%</label>
                <input type="range" id="vsa-maxWidth" min="40" max="100" step="2" value="${config.maxWidth}">

                <label>瀛楅噸</label>
                <select id="vsa-fontWeight">
                    <option value="400">甯歌</option>
                    <option value="600">涓瓑</option>
                    <option value="700">绮椾綋</option>
                    <option value="900">鐗圭矖</option>
                </select>

                <div class="vsa-sep">鍦ㄧ嚎瀛楀箷</div>
                <label>鍏抽敭璇?<span id="vsa-querystat"></span></label>
                <input type="text" id="vsa-subquery" placeholder="鍓у悕锛屽彲鑷淇敼">
                <select id="vsa-subsite">
                    <option value="zimuku">瀛楀箷搴?/option>
                    <option value="subhd">SubHD</option>
                    <option value="a4k">A4k瀛楀箷缃?/option>
                    <option value="assrt">浼皠鎵嬬綉</option>
                    <option value="subtitlecat">SubtitleCat</option>
                    <option value="opensubtitles">OpenSubtitles</option>
                    <option value="osorg">OpenSubtitles 涓枃</option>
                </select>
                <label><input type="checkbox" id="vsa-autosearch"> 鎵撳紑闈㈡澘鏃惰嚜鍔ㄦ悳绱紙姣忛儴鍓т竴娆★級</label>
                <div class="vsa-actions">
                    <button type="button" id="vsa-subopen">鎵撳紑瀛楀箷绔欐悳绱?/button>
                </div>
                <label>瀛楀箷鐩撮摼</label>
                <input type="text" id="vsa-suburl" placeholder="绮樿创 .srt / .ass / .zip 鍦板潃">
                <div class="vsa-actions">
                    <button type="button" id="vsa-subfetch">鑾峰彇鐩撮摼瀛楀箷</button>
                </div>

                <div class="vsa-sep">OpenSubtitles API</div>
                <label>API Key <span id="vsa-osstat"></span></label>
                <input type="password" id="vsa-oskey" autocomplete="off" spellcheck="false" placeholder="绮樿创 API Key锛屽彧瀛樻湰鏈?>
                <div class="vsa-actions">
                    <button type="button" id="vsa-ossearch">鎼滅储瀛楀箷鍒楄〃</button>
                </div>
                <div id="vsa-oslist"></div>

                <div class="vsa-sep">鏈湴澶栨寕瀛楀箷</div>
                <label>瀛楀箷鏂囦欢 <span id="vsa-substat">鏈姞杞?/span></label>
                <input type="file" id="vsa-subfile" accept=".srt,.vtt,.ass,.ssa,.txt">
                <div class="vsa-actions">
                    <button type="button" id="vsa-subclear">娓呴櫎鏈湴瀛楀箷</button>
                </div>

                <div class="vsa-actions">
                    <button type="button" id="vsa-reset">鎭㈠榛樿</button>
                    <button type="button" id="vsa-save">淇濆瓨</button>
                </div>
                <div class="vsa-actions">
                    <button type="button" id="vsa-backup">澶囦唤閰嶇疆</button>
                    <button type="button" id="vsa-restore">鎭㈠閰嶇疆</button>
                </div>
                <input type="file" id="vsa-backup-input" accept=".json" style="display:none">
                <p class="vsa-hint">蹇嵎閿細${config.hotkeyPanel} 闈㈡澘 路 ${config.hotkeyToggle} 寮€鍏虫牱寮?br>
                宸查€傞厤锛欱绔?/ YouTube / 鐖卞鑹?/ 浼橀叿 / 鑵捐 / 鑺掓灉 / 瑗跨摐 / Tubi / OnDemandChina / 閰锋挱鍙?DPlayer路Video.js 绛夈€?br>纭瓧骞曟槸鐑ц繘鐢婚潰鐨勬枃瀛楋紝CSS 璋冧笉鍒帮紱闈㈡澘椤堕儴浼氭爣鍑哄綋鍓嶆槸纭瓧骞曡繕鏄蒋瀛楀箷銆?/p>
            </div>
        `;
        document.documentElement.appendChild(panelEl);
        try { mountUiChrome(); } catch (e) {}

        // 闈㈡澘鏍峰紡鍙缓涓€娆★細鍘熸潵姣忔銆屾仮澶嶉粯璁ゃ€嶉兘閲嶆柊 append锛岄噸澶嶇偣鍑犳浼氬爢鍑轰竴涓?<style>
        let st = (panelStyleEl && panelStyleEl.isConnected) ? panelStyleEl : document.getElementById('vsa-panel-style');
        if (!st) {
        st = document.createElement('style');
        st.id = 'vsa-panel-style';
        st.textContent = `
#${PANEL_ID} {
    /* 璐村彸涓婅锛氫笌鎮诞鍏ュ彛鍚屼晶锛屾寜閽笅娌跨害 86px锛岄潰鏉夸粠 92px 澶勫悜涓嬪睍寮€ */
    position: fixed; z-index: 2147483646; right: 16px; top: 92px;
    width: min(320px, calc(100vw - 24px));
    max-height: min(78vh, calc(100vh - 108px)); overflow: auto;
    background: rgba(22,22,24,0.96); color: #f2f2f2;
    border: 1px solid rgba(255,255,255,0.12); border-radius: 12px;
    box-shadow: 0 12px 40px rgba(0,0,0,0.45);
    font: 13px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif;
}
#${PANEL_ID} .vsa-hd {
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 12px; border-bottom: 1px solid rgba(255,255,255,0.08);
    font-weight: 700; position: sticky; top: 0; background: inherit;
}
#${PANEL_ID} .vsa-close {
    border: 0; background: transparent; color: #aaa; font-size: 20px; cursor: pointer; line-height: 1;
}
#${PANEL_ID} .vsa-bd { padding: 10px 12px 14px; display: flex; flex-direction: column; gap: 6px; }
/* 鐘舵€佹樉绀哄苟鍏ャ€屽惎鐢ㄦ牱寮忚鐩栥€嶈繖涓€璁剧疆琛岋紝浣滀负琛屽唴 pill锛屼笉鍐嶅崟鐙崰涓€鏉?*/
#${PANEL_ID} .vsa-row { justify-content: flex-start; }
#${PANEL_ID} .vsa-row.is-off { color: #9aa8bb; }
#${PANEL_ID} .vsa-onoff { font-weight: 800; font-size: 12px; color: #4ade80; letter-spacing: 0; }
#${PANEL_ID} .is-off .vsa-onoff { color: #f08a8a; }
#${PANEL_ID} .vsa-pill {
    margin-left: auto; display: inline-flex; align-items: center; gap: 5px;
    padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700;
    background: rgba(34,197,94,.16); color: #4ade80;
    border: 1px solid rgba(34,197,94,.4); white-space: nowrap;
}
#${PANEL_ID} .vsa-pill::before {
    content: ''; width: 6px; height: 6px; border-radius: 50%;
    background: currentColor; box-shadow: 0 0 6px currentColor;
}
#${PANEL_ID} .is-off .vsa-pill {
    background: rgba(148,163,184,.16); color: #9aa8bb;
    border-color: rgba(148,163,184,.4);
}
#${PANEL_ID} .is-off .vsa-pill::before { box-shadow: none; }
/* 瀛楀箷绫诲瀷鍒ゆ柇琛岋細pill + 渚濇嵁 + 閲嶅垽鎸夐挳锛岀獎闈㈡澘閲屽厑璁告崲琛?*/
#${PANEL_ID} .vsa-subtype { flex-wrap: wrap; row-gap: 4px; }
#${PANEL_ID} .vsa-subtype .vsa-pill { margin-left: 0; flex: none; }
#${PANEL_ID} .vsa-pill.is-soft { background: rgba(34,197,94,.16); color: #4ade80; border-color: rgba(34,197,94,.4); }
#${PANEL_ID} .vsa-pill.is-hard { background: rgba(251,191,36,.16); color: #fbbf24; border-color: rgba(251,191,36,.42); }
#${PANEL_ID} .vsa-pill.is-none { background: rgba(148,163,184,.16); color: #9aa8bb; border-color: rgba(148,163,184,.4); }
#${PANEL_ID} #vsa-subtypedetail { flex: 1 1 58%; min-width: 0; font-size: 11px; line-height: 1.35; color: #9aa8bb; }
#${PANEL_ID} .vsa-mini {
    flex: none; margin-left: auto; padding: 3px 8px; border-radius: 6px; border: 0;
    background: #333; color: #eee; font-size: 11px; font-weight: 600; cursor: pointer;
}
#${PANEL_ID} .vsa-mini:hover { background: #3f3f46; }
#${PANEL_ID} label { display: flex; align-items: center; gap: 6px; color: #ddd; }
#${PANEL_ID} input[type="range"] { width: 100%; }
#${PANEL_ID} input[type="color"] { width: 100%; height: 32px; border: 0; background: transparent; }
#${PANEL_ID} select { width: 100%; padding: 6px; border-radius: 6px; border: 1px solid #444; background: #111; color: #eee; }
#${PANEL_ID} .vsa-actions { display: flex; gap: 8px; margin-top: 8px; }
#${PANEL_ID} .vsa-actions button {
    flex: 1; padding: 8px; border-radius: 8px; border: 0; cursor: pointer; font-weight: 600;
}
#${PANEL_ID} #vsa-save { background: #3b82f6; color: #fff; }
#${PANEL_ID} #vsa-reset { background: #333; color: #eee; }
#${PANEL_ID} .vsa-hint { margin: 8px 0 0; color: #888; font-size: 11px; }
#${PANEL_ID} .vsa-sep {
    margin: 10px 0 0; padding-top: 10px; border-top: 1px solid rgba(255,255,255,.08);
    font-size: 11px; font-weight: 700; letter-spacing: .04em; color: #8d8d8d;
}
#${PANEL_ID} #vsa-substat {
    margin-left: auto; font-size: 11px; color: #8d8d8d; max-width: 62%;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
#${PANEL_ID} input[type="file"] { width: 100%; font-size: 11px; color: #bbb; cursor: pointer; }
#${PANEL_ID} input[type="file"]::file-selector-button {
    margin-right: 8px; padding: 5px 10px; border-radius: 6px; border: 1px solid #444;
    background: #222; color: #eee; font-size: 11px; cursor: pointer;
}
#${PANEL_ID} #vsa-subclear { background: #333; color: #eee; }
#${PANEL_ID} .vsa-actions button { background: #333; color: #eee; }
#${PANEL_ID} input[type="text"], #${PANEL_ID} input[type="password"] {
    width: 100%; padding: 6px 8px; border-radius: 6px; border: 1px solid #444;
    background: #111; color: #eee; font-size: 12px;
}
#${PANEL_ID} #vsa-querystat { margin-left: auto; font-size: 11px; color: #8d8d8d; }
#${PANEL_ID} #vsa-oslist {
    display: none; max-height: 220px; overflow: auto; padding: 4px;
    border-radius: 8px; background: rgba(255,255,255,.04);
}
#${PANEL_ID} .vsa-ositem { padding: 6px 4px; border-bottom: 1px solid rgba(255,255,255,.06); }
#${PANEL_ID} .vsa-ositem:last-child { border-bottom: 0; }
#${PANEL_ID} .vsa-osline { display: flex; align-items: center; gap: 6px; }
#${PANEL_ID} .vsa-osname {
    flex: 1; font-size: 11px; color: #e8e8e8;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
#${PANEL_ID} .vsa-ositem button {
    flex: none; padding: 3px 8px; font-size: 11px; border-radius: 6px;
    border: 0; background: #3b82f6; color: #fff; cursor: pointer;
}
#${PANEL_ID} .vsa-osmeta { display: block; margin-top: 2px; font-size: 10px; color: #8d8d8d; }
`;
        document.head.appendChild(st);
        panelStyleEl = st;
        }

        positionPanelToFab();

        panelEl.querySelector('.vsa-close').onclick = () => { panelEl.style.display = 'none'; };
        panelEl.querySelector('#vsa-enabled').checked = !!config.enabled;
        panelEl.querySelector('#vsa-fontWeight').value = String(config.fontWeight || 600);
        refreshPanelStatus();
        refreshPanelSubType();

        // 瀛楀箷绫诲瀷锛氭墜鍔ㄩ噸鍒?/ 瑙掓爣寮€鍏?        const stDetect = panelEl.querySelector('#vsa-subtypedetect');
        if (stDetect) stDetect.onclick = () => { detectSubType(); };
        const stBadgeBox = panelEl.querySelector('#vsa-subtypebadge');
        if (stBadgeBox) {
            stBadgeBox.checked = !!config.subTypeBadge;
            stBadgeBox.onchange = (e) => {
                config.subTypeBadge = e.target.checked;
                saveConfig();
                ensureSubTypeBadge();
                toast(config.subTypeBadge ? '鐢婚潰瑙掓爣宸叉樉绀哄瓧骞曠被鍨? : '宸插叧闂敾闈㈣鏍?);
            };
        }

        // 鏈湴澶栨寕瀛楀箷锛氶€夋枃浠?鈫?瑙ｇ爜锛圲TF-8/GBK锛夆啋 瑙ｆ瀽 鈫?鍙犲姞鍒板綋鍓嶈棰?        // 鍦ㄧ嚎瀛楀箷锛氳嚜鍔ㄨ瘑鍒墽鍚?鈫?鎵撳紑瀛楀箷绔欐悳绱?/ 鐩撮摼鎷夊彇
        const subQuery = panelEl.querySelector('#vsa-subquery');
        const subSite = panelEl.querySelector('#vsa-subsite');
        if (subQuery && subSite) {
            const det = detectEpisodeQuery();
            // 鍏堢敤褰撳墠椤甸潰鏍囬璇嗗埆鍑虹殑鍓у悕锛涜瘑鍒笉鍒版墠鍥為€€鍒颁笂娆′繚瀛樼殑鍏抽敭璇?            // 锛堝師鏉?config 浼樺厛锛屾崲鍓у悗杩樻槸涓婁竴閮ㄥ墽鐨勫悕瀛楋紝鑷姩璇嗗埆绛変簬鍙敤浜嗕竴娆★級
            subQuery.value = det.name || config.subQuery || '';
            subSite.value = SUB_SITES[config.searchSite] ? config.searchSite : 'zimuku';
            const qstat = panelEl.querySelector('#vsa-querystat');
            if (qstat && det.ep) qstat.textContent = '鏍囬閲岃瘑鍒埌绗?' + det.ep + ' 闆?;
            subQuery.onchange = () => { config.subQuery = subQuery.value.trim(); saveConfig(); };
            subSite.onchange = () => { config.searchSite = subSite.value; saveConfig(); };
            const autoSearchBox = panelEl.querySelector('#vsa-autosearch');
            if (autoSearchBox) {
                autoSearchBox.checked = !!config.autoSearch;
                autoSearchBox.onchange = () => { config.autoSearch = autoSearchBox.checked; saveConfig(); };
            }
            const subOpen = panelEl.querySelector('#vsa-subopen');
            if (subOpen) {
                subOpen.onclick = () => {
                    const q = (subQuery.value || '').trim();
                    if (!q) { toast('鍏堝～鍓у悕'); return; }
                    const site = SUB_SITES[subSite.value] || SUB_SITES.zimuku;
                    window.open(site.url(q), '_blank', 'noopener');
                };
            }
            const subFetch = panelEl.querySelector('#vsa-subfetch');
            if (subFetch) {
                subFetch.onclick = () => {
                    const u = (panelEl.querySelector('#vsa-suburl').value || '').trim();
                    if (!/^https?:\/\//i.test(u)) { toast('璇峰～ http(s) 鐩撮摼'); return; }
                    fetchSubtitleFromUrl(u);
                };
            }
        }

        // OpenSubtitles锛欿ey 鍙瓨鏈満锛屾悳绱?鈫?鍒楄〃 鈫?鐐归€変笅杞?        const osKey = panelEl.querySelector('#vsa-oskey');
        if (osKey) {
            osKey.value = String(config.osApiKey || '');
            const osStat = () => {
                const s = panelEl.querySelector('#vsa-osstat');
                if (s) s.textContent = config.osApiKey ? '宸蹭繚瀛? : '鏈～';
            };
            osStat();
            osKey.onchange = () => {
                config.osApiKey = osKey.value.trim();
                saveConfig();
                osStat();
            };
        }
        const osSearchBtn = panelEl.querySelector('#vsa-ossearch');
        if (osSearchBtn) {
            osSearchBtn.onclick = () => {
                const q = (panelEl.querySelector('#vsa-subquery').value || '').trim();
                if (!q) { toast('鍏堝～鍓у悕'); return; }
                osSearch(panelEl, q);
            };
        }

        const subFile = panelEl.querySelector('#vsa-subfile');
        if (subFile) {
            subFile.onchange = (e) => {
                const f = e.target.files && e.target.files[0];
                if (!f) return;
                const reader = new FileReader();
                reader.onload = () => {
                    try {
                        const cues = parseSubtitle(decodeSubtitleBuffer(reader.result));
                        if (!cues.length) { toast('娌¤В鏋愬埌瀛楀箷鏉＄洰'); return; }
                        setLocalCues(cues, f.name);
                        toast('宸插姞杞?' + cues.length + ' 鏉″瓧骞?);
                    } catch (err) {
                        toast('瀛楀箷瑙ｆ瀽澶辫触');
                    }
                };
                reader.onerror = () => toast('璇诲彇鏂囦欢澶辫触');
                reader.readAsArrayBuffer(f);
            };
        }
        const subClear = panelEl.querySelector('#vsa-subclear');
        if (subClear) subClear.onclick = () => clearLocalSub();
        refreshPanelSubstatus();

        const bindRange = (id, key, parse = (v) => parseFloat(v)) => {
            const el = panelEl.querySelector('#' + id);
            const val = panelEl.querySelector('#' + id + '-val');
            el.oninput = () => {
                config[key] = parse(el.value);
                if (val) val.textContent = config[key];
                applyStyle();
            };
        };
        bindRange('vsa-fontSize', 'fontSize', (v) => parseInt(v, 10));
        bindRange('vsa-bottom', 'bottom', (v) => parseInt(v, 10));
        bindRange('vsa-bottomOffset', 'bottomOffset', (v) => parseInt(v, 10));
        bindRange('vsa-opacity', 'opacity');
        bindRange('vsa-strokeWidth', 'strokeWidth');
        bindRange('vsa-bgOpacity', 'bgOpacity');
        bindRange('vsa-maxWidth', 'maxWidth', (v) => parseInt(v, 10));

        panelEl.querySelector('#vsa-enabled').onchange = (e) => {
            config.enabled = e.target.checked;
            applyStyle();
            refreshPanelStatus();
        };
        const fsOnly = panelEl.querySelector('#vsa-fullscreenOnly');
        if (fsOnly) {
            fsOnly.checked = !!config.fullscreenOnly;
            fsOnly.onchange = (e) => {
                config.fullscreenOnly = e.target.checked;
                applyStyle();
                refreshPanelStatus();
            };
        }
        const lbBox = panelEl.querySelector('#vsa-letterbox');
        if (lbBox) {
            lbBox.checked = !!config.letterbox;
            lbBox.onchange = (e) => {
                config.letterbox = e.target.checked;
                applyStyle();
                toast(config.letterbox ? '瀛楀箷灏嗗帇杩涘簳閮ㄩ粦鏉★紙鏃犻粦杈规椂浠嶆寜璺濆簳閮?%锛? : '宸叉仮澶嶆寜璺濆簳閮?% 瀹氫綅');
            };
        }
        const iqBelowBar = panelEl.querySelector('#vsa-iqbelowbar');
        const belowBarLabel = panelEl.querySelector('#vsa-belowbar-label');
        const profNow = currentSubProfile();
        if (belowBarLabel) {
            belowBarLabel.textContent = '瀛楀箷绉诲埌杩涘害鏉′笅鏂癸紙鐙珛瑕嗙洊灞傦級' + (profNow ? '锛? + profNow.name + (profNow.auto ? '榛樿寮€' : '') : '');
        }
        if (iqBelowBar) {
            const prof = currentSubProfile();
            iqBelowBar.checked = belowBarOn(prof);
            iqBelowBar.onchange = (e) => {
                config.iqBelowBar = !!e.target.checked;
                applyStyle();
                if (config.iqBelowBar) {
                    toast('瀛楀箷宸叉敼鍒拌繘搴︽潯涓嬫柟鏄剧ず锛? + ((prof && prof.name) || '鏈〉') + '锛夛紝鍙敤銆屼綅缃井璋冦€嶇户缁笂涓嬫尓');
                } else {
                    toast('宸叉仮澶嶆挱鏀惧櫒鍐呭畾浣?);
                }
            };
        }
        const cropBox = panelEl.querySelector('#vsa-cropbars');
        if (cropBox) {
            cropBox.checked = !!config.cropBars;
            cropBox.onchange = (e) => {
                config.cropBars = e.target.checked;
                applyStyle();
                if (!config.cropBars) {
                    toast('宸茶繕鍘熷師濮嬬敾闈㈡瘮渚嬶紙榛戣竟鍥炴潵锛?);
                    return;
                }
                const bars = analyzeBars(pickVideo());
                if (bars.maxBar < 6) {
                    toast('褰撳墠娌℃湁鍙幓闄ょ殑榛戣竟锛屽幓榛戣竟涓嶇敓鏁?);
                } else if (bars.letterbox) {
                    toast('宸插幓闄や笂涓嬮粦杈癸細鐢婚潰閾烘弧锛屽乏鍙充袱渚т細琚鎺?);
                } else if (bars.pillarbox) {
                    toast('宸插幓闄ゅ乏鍙抽粦杈癸細鐢婚潰閾烘弧锛屼笂涓嬩袱渚т細琚鎺?);
                } else {
                    toast('宸茶鍒囬粦杈癸細鐢婚潰閾烘弧鍏ㄥ睆');
                }
            };
        }
        const fabVis = panelEl.querySelector('#vsa-fabhidden');
        if (fabVis) {
            // v1.3.21锛氬嬀閫?= 闅愯棌锛涢厤缃敭娌跨敤 fabVisible锛屾棫瀛樻。涓嶇敤杩佺Щ
            fabVis.checked = config.fabVisible === false;
            fabVis.onchange = (e) => {
                config.fabVisible = !e.target.checked;
                saveConfig();
                ensureFab();
                toast(config.fabVisible ? '宸叉樉绀洪〉闈㈡偓娴寜閽? : '宸查殣钘忛〉闈㈡偓娴寜閽紙浠嶅彲鐢?Alt+C 鎴栬彍鍗曟墦寮€闈㈡澘锛?);
            };
        }
        const fabLock = panelEl.querySelector('#vsa-fablocked');
        if (fabLock) {
            fabLock.checked = !!config.fabLocked;
            fabLock.onchange = (e) => {
                config.fabLocked = e.target.checked;
                saveConfig();
                syncFabChrome();
                toast(config.fabLocked ? '鎮诞鎸夐挳浣嶇疆宸查攣瀹? : '鎮诞鎸夐挳宸茶В閿侊紝鍙嫋鍔ㄨ皟鏁翠綅缃?);
            };
        }
        panelEl.querySelector('#vsa-color').oninput = (e) => { config.color = e.target.value; applyStyle(); };
        panelEl.querySelector('#vsa-strokeColor').oninput = (e) => { config.strokeColor = e.target.value; applyStyle(); };
        panelEl.querySelector('#vsa-bgColor').oninput = (e) => { config.bgColor = e.target.value; applyStyle(); };
        panelEl.querySelector('#vsa-fontWeight').onchange = (e) => {
            config.fontWeight = parseInt(e.target.value, 10);
            applyStyle();
        };
        const perSiteEl = panelEl.querySelector('#vsa-persit');
        if (perSiteEl) {
            perSiteEl.checked = !!config.perSite;
            perSiteEl.onchange = (e) => {
                config.perSite = !!e.target.checked;
                saveConfig();
                toast(config.perSite ? '宸插惎鐢ㄦ寜绔欓厤缃細' + siteKey() : '宸插叧闂寜绔欓厤缃紝鏈珯鍦ㄧ敤鍏ㄥ眬璁剧疆');
            };
        }
        const siteKeyEl = panelEl.querySelector('#vsa-sitekey');
        if (siteKeyEl) siteKeyEl.textContent = siteKey() || '褰撳墠绔欑偣';

        panelEl.querySelector('#vsa-save').onclick = () => {
            saveConfig();
            toast('宸蹭繚瀛?);
        };
        panelEl.querySelector('#vsa-reset').onclick = () => {
            config = Object.assign({}, DEFAULTS, { perSite: config.perSite });
            saveConfig();
            panelEl.remove();
            panelEl = null;
            applyStyle();
            openPanel();
            toast('宸叉仮澶嶉粯璁?);
        };
        panelEl.querySelector('#vsa-backup').onclick = () => vsaExportBackup();
        panelEl.querySelector('#vsa-restore').onclick = () => panelEl.querySelector('#vsa-backup-input').click();
        panelEl.querySelector('#vsa-backup-input').onchange = (e) => vsaImportBackupFile(e);
        maybeAutoSearch();
        // 闈㈡澘寤哄ソ鍚庣珛鍒诲垽涓€娆★紙寮傛閲囨牱锛屼笉鎸￠潰鏉垮睍寮€锛?        detectSubType();
    }

    function toast(msg) {
        let t = document.getElementById('vsa-toast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'vsa-toast';
            t.style.cssText = 'position:fixed;left:50%;bottom:24%;transform:translateX(-50%);z-index:2147483647;background:rgba(0,0,0,.8);color:#fff;padding:8px 14px;border-radius:8px;font:13px system-ui;pointer-events:none;';
            document.documentElement.appendChild(t);
            try { mountUiChrome(); } catch (e) {}
        }
        t.textContent = msg;
        t.style.opacity = '1';
        clearTimeout(t._tm);
        t._tm = setTimeout(() => { t.style.opacity = '0'; }, 1200);
    }

    function removeFab() {
        if (fabEl) {
            try { fabEl.remove(); } catch (e) { /* ignore */ }
            fabEl = null;
        }
    }

    function syncFabChrome() {
        if (!fabEl || !fabEl.isConnected) return;
        const locked = !!config.fabLocked;
        fabEl.title = locked
            ? '瀛楀箷璋冭妭锛堜綅缃凡閿佸畾锛岄潰鏉垮唴鍙В閿侊級路 Alt+C'
            : '瀛楀箷璋冭妭锛堝彲鎷栧姩锛岄潰鏉垮唴鍙攣瀹氾級路 Alt+C';
        fabEl.style.cursor = locked ? 'pointer' : 'grab';
        fabEl.style.opacity = locked ? '0.92' : '1';
    }

    function ensureFab() {
        if (!config.fabVisible) {
            removeFab();
            return;
        }
        if (fabEl && fabEl.isConnected) {
            syncFabChrome();
            return;
        }
        fabEl = document.createElement('button');
        fabEl.id = FAB_ID;
        fabEl.type = 'button';
        fabEl.textContent = '瀛?;
        // 榛樿璐村彸渚у瀭鐩村眳涓細椤舵爮鐨勭櫥褰?鎶曠/鎼滅储閮藉湪椤堕儴 40~70px 涓€甯︼紝鏀捐繖閲屼笉浼氬帇浣忎换浣曟寜閽?        fabEl.style.cssText = [
            'position:fixed', 'right:12px', 'top:calc(50% - 23px)', 'z-index:2147483647',
            'width:46px', 'height:46px', 'padding:0', 'border-radius:50%',
            'border:2px solid rgba(255,255,255,.62)',
            'background:linear-gradient(135deg,#ff8a1f 0%,#ff3d7f 52%,#8b5cf6 100%)',
            'color:#fff', 'font-weight:800', 'font-size:20px', 'line-height:1',
            'font-family:system-ui,-apple-system,"Segoe UI",sans-serif',
            'display:flex', 'align-items:center', 'justify-content:center',
            'cursor:pointer', 'opacity:1', 'text-shadow:0 1px 2px rgba(0,0,0,.35)',
            'box-shadow:0 6px 18px rgba(255,61,127,.5),0 0 0 4px rgba(255,138,31,.18)',
            'transition:transform .15s ease,box-shadow .15s ease',
        ].join(';');
        const saved = config.fabPos;
        if (saved && typeof saved === 'object') {
            const size = 46, pad = 4;
            const left = Math.min(Math.max(pad, Number(saved.left) || 0), Math.max(pad, window.innerWidth - size - pad));
            const top = Math.min(Math.max(pad, Number(saved.top) || 0), Math.max(pad, window.innerHeight - size - pad));
            fabEl.style.left = Math.round(left) + 'px';
            fabEl.style.top = Math.round(top) + 'px';
            fabEl.style.right = 'auto';
        }
        syncFabChrome();
        fabEl.onmouseenter = () => {
            fabEl.style.transform = 'scale(1.08)';
            fabEl.style.boxShadow = '0 8px 24px rgba(255,61,127,.65),0 0 0 6px rgba(255,138,31,.25)';
        };
        fabEl.onmouseleave = () => {
            fabEl.style.transform = 'scale(1)';
            fabEl.style.boxShadow = '0 6px 18px rgba(255,61,127,.5),0 0 0 4px rgba(255,138,31,.18)';
        };
        // 鎮诞鎸夐挳鍙嫋鍔紱閿佸畾鍚?pointerdown 鐩存帴蹇界暐鎷栧姩閫昏緫
        let dragging = false;
        let dragged = false;
        let grabX = 0;
        let grabY = 0;
        let startX = 0;
        let startY = 0;
        fabEl.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            if (config.fabLocked) return; // 閿佸畾锛氫笉杩涘叆鎷栧姩锛屼粎鍝嶅簲鐐瑰嚮鎵撳紑闈㈡澘
            dragging = true;
            dragged = false;
            startX = e.clientX;
            startY = e.clientY;
            const r = fabEl.getBoundingClientRect();
            grabX = e.clientX - r.left;
            grabY = e.clientY - r.top;
            try { fabEl.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
            e.preventDefault();
        });
        fabEl.addEventListener('pointermove', (e) => {
            if (!dragging || config.fabLocked) return;
            // 瑙︽懜璁惧鐨?PointerEvent 閲?movementX/Y 甯镐负 0锛岀敤璧风偣鐨勭粷瀵逛綅绉诲垽鏂洿鍙潬
            if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 3) dragged = true;
            const size = 46;
            const left = Math.min(Math.max(4, e.clientX - grabX), window.innerWidth - size - 4);
            const top = Math.min(Math.max(4, e.clientY - grabY), window.innerHeight - size - 4);
            fabEl.style.left = Math.round(left) + 'px';
            fabEl.style.top = Math.round(top) + 'px';
            fabEl.style.right = 'auto';
        });
        const endDrag = (e) => {
            if (!dragging) return;
            dragging = false;
            try { fabEl.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
            if (dragged && !config.fabLocked) {
                const r = fabEl.getBoundingClientRect();
                config.fabPos = { left: Math.round(r.left), top: Math.round(r.top) };
                saveConfig();
                positionPanelToFab();
            }
        };
        fabEl.addEventListener('pointerup', endDrag);
        fabEl.addEventListener('pointercancel', endDrag);
        fabEl.onclick = () => {
            if (dragged) { dragged = false; return; } // 鍒氭嫋杩囷紝鍒『鎵嬫妸闈㈡澘鐐瑰紑
            openPanel();
        };
        document.documentElement.appendChild(fabEl);
        try { mountUiChrome(); } catch (e) {}
    }

    function parseHotkey(e) {
        const parts = [];
        if (e.ctrlKey) parts.push('Ctrl');
        if (e.altKey) parts.push('Alt');
        if (e.shiftKey) parts.push('Shift');
        const k = e.key.length === 1 ? e.key.toUpperCase() : e.key;
        if (!['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) parts.push(k);
        return parts.join('+');
    }

    function onKey(e) {
        if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
        const combo = parseHotkey(e);
        if (combo === config.hotkeyPanel) {
            e.preventDefault();
            openPanel();
        } else if (combo === config.hotkeyToggle) {
            e.preventDefault();
            config.enabled = !config.enabled;
            saveConfig();
            applyStyle();
            refreshPanelStatus();
            toast(config.enabled ? '瀛楀箷鏍峰紡宸插紑鍚? : '瀛楀箷鏍峰紡宸插叧闂?);
        }
    }

    function bootWhenVideo() {
        try { bridgeVideoFullscreen(); } catch (e) {}
        applyStyle();
        ensureObserver();
        ensureFab();
        document.addEventListener('keydown', onKey, true);
        if (typeof GM_registerMenuCommand === 'function') {
            GM_registerMenuCommand('鎵撳紑瀛楀箷璋冭妭闈㈡澘', () => openPanel());
            GM_registerMenuCommand('寮€鍏冲瓧骞曟牱寮?, () => {
                config.enabled = !config.enabled;
                saveConfig();
                applyStyle();
            });
        }
        setTimeout(applyStyle, 1000);
        setTimeout(applyStyle, 3000);
    }

    // 鏃?video 鐨勯〉闈笉娉ㄥ叆锛涘凡鐭ヨ棰戠珯鎴栫◢鍚庡嚭鐜?video 鍐嶅惎鐢?    function tryBoot() {
        if (isSensitivePath()) return;
        if (hasVideo() || isKnownPlayerPage()) {
            bootWhenVideo();
            return true;
        }
        return false;
    }

    function start() {
        if (tryBoot()) return;
        let tries = 0;
        const t = setInterval(() => {
            tries += 1;
            if (tryBoot() || tries > 15) clearInterval(t); // 绾?15s 鍐呯瓑鍒?video
        }, 1000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
