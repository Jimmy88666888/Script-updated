// ==UserScript==
// @name         瑙嗛鍓ч泦淇℃伅鏄剧ず锛堟墜鏈虹増锛?// @namespace    local.edge-userscripts/video-episode-info
// @version      6.8.60
// @changelog   2026-12-05 6.8.60 鍗曞垪鏃惰寰椾笅灏卞叏閮ㄧ暀绗竴鍒楋紝浠呰婊℃孩鍑烘墠鎷嗙浜屽垪锛涢泦鏁颁袱浣嶅帇鎴愪竴涓眽瀛楀瓧浣嶏紱璇嗗埆鐬椂涓虹┖瀹介檺 1.5s 鍐嶉殣钘忥紝淇暣鏉℃爣棰橀棯娌″張鎭㈠
// @changelog   2026-12-05 6.8.59 鍒楃洅妯″紡瑙ｉ櫎 max-height 闄愬埗锛岄伩鍏嶅垪鍐呮枃鏈鍙敤楂樺害瑁佹柇銆佹渶楂樺垪楂樺害鏉ュ洖鍙樺寲甯﹀姩娌夊簳鍒椾笂涓嬫姈鍔?// @changelog   2026-12-05 6.8.58 淇珫鎺掑垪鐩掓柟鍚戯細vertical-lr 涓?flex row 涓昏酱鏄瀭鐩存柟鍚戝鑷村鍒楀爢鍙狅紝鏀圭敤 column 璁╁垪鐩掓部姘村钩骞舵帓锛宎lign-self 灞呬腑/娌夊簳鍥炲埌鍨傜洿杞?// @changelog   2026-12-05 6.8.57 鍒楃洅 flex:0 0 auto 绂佹鏀剁缉锛岄槻姝㈢珫鎺掑鍣ㄥ搴﹁鍘嬫椂澶氬垪鐩掓尋鍦ㄤ竴璧烽噸鍙?// @changelog   2026-12-05 6.8.56 鍒楃洅鍐呯姝㈣嚜鍔ㄦ姌琛岋紙white-space:pre锛夛紝閬垮厤缁瓧琚祻瑙堝櫒浜屾鎶樺埌鍙充晶璐撮《锛涘崟鍒楀閲忎及绠楃暀 15% 浣欓噺锛涢泦鏁板垪鐩掑己鍒剁洿绔嬫帓鍒?// @changelog   2026-12-05 6.8.55 绔栨帓鍒楀榻愶細闆嗘暟浠庡墽鍚嶄富浣撴媶鍑虹嫭绔嬪垪鐩掞紱棣栧垪鍨傜洿灞呬腑锛屽叾浣欏垪锛堝惈闆嗘暟鍒楋級闈犲垪搴曞榻愩€佷笌棣栧垪鏈瓧骞宠锛屽垪鍐呭瓧搴忎繚鎸佷粠涓婂埌涓嬩笉棰犲€掞紙浠呴檺绔栨帓锛涢潰鏉垮彲鍏筹級
// @changelog   2026-12-05 6.8.54 绔栨帓澶氬垪灞呬腑瑕嗙洊鑷姩鎶樺垪锛氳嚜鍔ㄦā寮忎篃鎸夊崟鍒楀閲忛绠楀垪鏁板苟鎷嗗垪鐩掞紝棣栧垪椤跺榻愩€佺浜屽垪璧峰湪鏁村垪楂樺害鍐呭瀭鐩村眳涓紱鍥哄畾鍒椾笌鑷姩鎶樺垪缁熶竴璧板垪鐩掞紝妯帓/鍗曞垪涓嶅彉
// @changelog   2026-12-05 6.8.53 绔栨帓鍥哄畾澶氬垪锛氶鍒楅《瀵归綈锛岀浜屽垪璧峰湪鏁村垪楂樺害鍐呭瀭鐩村眳涓€佷袱绔摵寮€
// @changelog   2026-12-05 6.8.52 鐖卞鑹哄浗闄呯珯 iq.com锛氬墺绂绘爣棰樺尯鎷艰繘鏉ョ殑銆屾洿澶氫俊鎭?鏌ョ湅璇︽儏/鏌ョ湅鏇村銆嶇瓑璇︽儏鎸夐挳鏂囧瓧锛堜腑鏂囪瘝涓嶅啀鍙?\b 璇嶈竟鐣屽奖鍝嶆紡鍖归厤锛夛紱鍙栨爣棰樻枃鏈椂鍏堝墧闄ゆ寜閽?绠€浠?璇︽儏绛夊櫔澹板瓙鑺傜偣锛屽厹搴曟竻娲楄矾寰勫悓姝ュ墺闄?// @changelog   2026-12-03 6.8.46 淇?extractYtMarketTitle 绔栫嚎棣栨 {2,12} 纭埅锛氫腑鏂囬暱鏍囬淇濈暀锝滃墠鏁存锛堢害72瀛楋級
// @changelog   2026-12-03 6.8.49 鎭㈠绗琋瀛?绗琋闆?绗琋鏈?绗琋瀛ｇM闆嗘樉绀猴紱EP1鈫扙P 01銆丼1E2鈫扴01E02 鎸変袱浣嶆暟瀛楄鍒欙紱闀块泦鏁版暣娈垫í鎺掞紱绔栨帓鎶樺垪娌跨敤棣栧垪璧峰浣嶇疆锛涙í鎺掑乏瀵归綈寰€鍙虫帓銆佹暣浣撲笅绉?10px銆侀潬宸﹂潬鍙宠窛杈?5px
// @changelog   2026-12-03 6.8.51 鏁板瓧涓查槇鍊兼敼涓恒€屽ぇ浜?3 浣嶃€嶏紙4 浣嶅強浠ヤ笂锛夋墠杞í鎺掞紙3 浣嶉泦鏁颁粛绔栨帓锛夛紱妯帓鍒拌鏁颁笂闄愬悗閫愭缂╁皬瀛楀彿锛堟瘡娆?1px锛屾渶浣?10px锛変繚璇佹暣鏉℃爣棰樺畬鏁存樉绀猴紱闃挎媺浼枃绯绘枃瀛楋紙闃挎媺浼?娉㈡柉/涔屽皵閮界瓑锛夋暣娈垫í鎺?// @changelog   2026-12-03 6.8.50 绔栨帓鍒楀惊鐜細鍗曞垪濉弧鍒板簳鍚庝笅涓€鍒楁部鐢ㄩ鍒楄捣濮嬩綅缃户缁紙鍥哄畾鍒楁暟鍚屾牱鍏堝～婊″啀鎹㈠垪锛夛紱EP 鏍囩涓ゅ瓧姣嶅悎鐢ㄤ竴涓眽瀛楃瀹斤紙闆嗘暟鏁板瓧鍚勫崰涓€涓瓧浣嶏級锛涙爣棰?闆嗘暟閲屾嫾浜嗚秴杩囦竴涓眽瀛楃瀹界殑鏁板瓧涓诧紙3 浣嶄互涓婏紝濡傘€婄帇鐗屽鐜嬬墝銆嬬2鏈?0160205锛夋暣娈佃浆妯帓
// @changelog   6.8.34 绔栨帓甯冨眬涓婁笅杈硅窛鍙皟锛圴ERT_MARGIN_TOP / VERT_MARGIN_BOTTOM锛?// @changelog   6.8.36 澧炲姞闈炶棰戦〉鍒ゅ畾涓庤嚜閫傚簲楂樺害锛坅utoH / oyPxH / nonVideo锛?// @changelog   2026-12-02 6.8.37 鎵嬫満鐗堣剼鏈悕鍔犮€岋紙鎵嬫満鐗堬級銆嶏紝涓庣數鑴戠増鍚岀洰褰曟垚瀵癸紱鐗堟湰鍙峰崌 1 瑙﹀彂瀹㈡埛绔嚜鍔ㄦ洿鏂?// @changelog   2026-12-02 6.8.38 琛ュ叏 6.8.34鈥?.8.36 鍘嗙増鏀瑰姩璇存槑
// @changelog   2026-12-02 6.8.39 鏂板銆屽浠藉叏閮ㄩ厤缃?/ 鎭㈠澶囦唤銆嶏紙鎸?ets.* 瀛樺偍閿暣浣撳鍑哄鍏ワ紝鍚墍鏈夌珯鐐归厤缃笌闈㈡澘浣嶇疆锛夛紱銆屽鍑洪厤缃€嶆敼涓鸿鍙栨补鐚村瓨鍌ㄩ噷鐪熷疄淇濆瓨鐨勭敤鎴烽厤缃紝涓嶅啀瀵煎嚭闈㈡澘鍐呭瓨閲岀殑榛樿鍊?// @changelog   2026-12-03 6.8.40 绔栨帓鍗曞垪闃堝€煎啀璋冩暣锛氳窛椤堕儴 35鈫?5px锛堜笅绉?10px锛夛紝璺濆簳閮?5鈫?px
// @changelog   2026-12-03 6.8.41 绔栨帓璐村簳妗ｇ湡姝ｅ埌搴曪細鍘绘帀 (100-offsetY)% 鐨勭櫨鍒嗘瘮鐣欑櫧涓?safeBottom 瀹夊叏鍖猴紝鏈€鍚庝竴涓瓧璐翠綇灞忓箷搴曡竟
// @changelog   2026-12-03 6.8.42 绔栨帓璐村簳鏀规寜鐪熷疄娓叉煋楂樺害璐村簳锛堜笉鍐嶇敤浼扮畻楂樺害绠?top锛屼及绠楀亸楂樹細鍋滃湪鎾斁鏉′笂鏂癸級锛沷ffsetYPx 姝ｆ暟鍙户缁笅绉?// @changelog   2026-12-03 6.8.43 鍏ㄥ睆鍏煎锛氱珯鐐瑰 <video> 鏈韩璇锋眰鍏ㄥ睆鏃讹紙澶棰戠瓑锛夋敼鐢卞叾鎾斁鍣ㄥ鍣ㄥ叏灞忥紝淇鍏ㄥ睆鍚庡墽鍚嶄笌璁剧疆鍏ュ彛涓嶅彲瑙?// @description  绔栨帓/妯帓鏄剧ず鍓ч泦鍚?闆嗘暟锛屽甫瀹屾暣璁剧疆闈㈡澘銆佷富棰樸€佸揩鎹烽敭銆佸叏灞忛€傞厤銆佹寜绔欓厤缃€佺Щ鍔ㄧ瑙︽懜閫傞厤銆倂4.1 淇鐖卞鑹虹瓑绔欑偣鍏ㄥ睆涓嶆樉绀猴紱v4.2 鍓у悕浼樺厛璇绘挱鏀惧櫒 DOM 涓庨€夐泦楂樹寒椤癸紝鍒囬泦涓嶆粸鍚庯紱v4.3 璇嗗埆澶辫触鑷姩闄嶇骇锛泇4.4 鍒囬泦閲嶆挱鍏ュ満鍔ㄧ敾銆佸皬灞忓瓧鍙疯嚜閫傚簲銆佺珫鎺掗暱鏍囬婧㈠嚭淇濇姢銆佸彲閫夋矇娴告贰鍑恒€侀潰鏉夸綅缃蹇嗕笌 Esc 鍏抽棴锛泇4.5 鏂板鐢佃剳/鎵嬫満/鏋佺畝涓€閿璁撅紱v4.6 鎸夌湡瀹炴挱鏀鹃〉 DOM 閲嶅啓璇嗗埆灞傦紙CSS Module 鍝堝笇绫诲悕銆? 浣嶆湡鍙枫€佹挱鏀惧櫒鏍囬鍖哄彇闆嗘暟銆侀伩寮€鐑悳姒滅瓑鏁板瓧骞叉壈锛夛紱v4.6.2 淇泦鏁颁綅浜庢爣棰樺紑澶存椂鍓у悕琚薄鏌撱€佸墽鍚嶅熬闅忔椂闀挎湭鍓ョ锛泇4.7 淇珫鎺掓崲琛屽疄涓烘崲鍒椼€佸浐瀹氬崟鍒楀搴?overflow:hidden 鎶婇泦鏁板垪鏁村垪瑁佹帀锛堚€滅湅涓嶅埌闆嗘暟鈥濈殑鐪熷嚩锛夛紱v4.8 绔栨帓鏁板瓧/瀛楁瘝鏀逛负閫愬瓧鐩寸珛锛坱ext-orientation: upright锛夛紝涓嶅啀妯汉锛屽彲鍦ㄩ潰鏉垮垏鍥烇紱v4.9 闆嗘暟鏀寔鐙珛瀛楀彿锛堥粯璁よ嚜鍔ㄥ彇鍓у悕70%锛夛紝涓ゅ垪楂樺害鏇村崗璋冿紱v5.0 鏂板鍒楅棿璺濇粦鏉嗭紙绔栨帓涓嬬敤 line-height 鎷夊紑涓ゅ垪锛岄棿璺濅粛甯﹁儗鏅笉鏂锛夛紱v5.1 涓€閿璁剧撼鍏ラ泦鏁板瓧鍙蜂笌鍒楅棿璺濓紝鐢佃剳/鎵嬫満/鏋佺畝涓夋。鏁村瑙傛劅涓€璧峰垏鎹紱v6.0 鍏ㄧ珯娉ㄥ叆锛堟娴嬪埌 video 鎵嶅惎鐢紝iframe 鍐呬笉杩愯锛夈€佽缃叆鍙ｆ敼涓哄ご鍍忔寜閽紙榛樿浠呭叏灞忔樉绀猴紝鍙嚜瀹氫箟鍥剧墖鍦板潃鎴栦笂浼狅級銆侀潰鏉挎柊澧炰繚瀛橀€夐」銆佹湭鐭ョ珯鐐硅蛋閫氱敤璇嗗埆鍏滃簳锛堟爣棰樺尯 / JSON-LD / 閫夐泦楂樹寒锛夛紝鐖卞鑹轰笓灞為€昏緫淇濇寔涓嶅彉锛泇6.1 榛樿澶村儚鏀逛负銆屽墽銆嶅瓧锛涗紭鍖?YouTube 鏍囬/闆嗘暟璇嗗埆锛堜笓灞為€夋嫨鍣ㄣ€佸墺绂?- YouTube 灏惧反銆佹敮鎸?Episode/Ep/SxxExx 鑻辨枃闆嗘暟鏍煎紡锛夛紱v6.1.1 涓?Tampermonkey 鑴氭湰鍒楄〃娣诲姞銆屽墽銆嶅瓧 @icon锛泇6.2 瀹炴祴涓绘祦绔欎慨澶嶏細B绔?mediaTitle銆佽吘璁?player-play-title銆佸墺绂?15:18 鏃堕暱灏惧反銆佸己鍖栬吘璁?B绔欐爣棰樺櫔闊充笌鑻辨枃闆嗘暟娓呯悊锛泇6.3 澧炲己闈炰富娴佺珯锛歁acCMS 绯伙紙trvod/szctv锛夈€佺埍澹瑰竼 iyf.tv銆丱nDemandChina 鏍囬/URL 闆嗘暟璇嗗埆涓庣珯鐐瑰熬宸存竻鐞嗭紱v6.4 鎵嬫満绔补鐚磋彍鍗曟柊澧烇細鎵撳紑璁剧疆銆佸垏鎹㈡樉绀恒€佹墜鏈洪璁俱€佸ご鍍忓父椹伙紱v6.5 閰嶇疆鏀瑰瓨娌圭尨鑷韩瀛樺偍锛圙M_setValue锛夊苟鍙屽啓 localStorage 鍏滃簳锛屼慨澶嶅叧闂€屾寜绔欓厤缃€嶅悗涓€淇濆瓨灏变涪鐨勯棶棰橈紝閲嶅惎娴忚鍣ㄥ悗涓嶅啀鍥炲埌榛樿锛泇6.6 鏂板銆屼粎鍏ㄥ睆鏃舵樉绀烘爣棰樸€嶉€夐」锛堜笌銆屽叏灞忔椂闅愯棌鏍囬銆嶄簰鏂ワ級锛泇6.7 渚ц竟榛樿鍙樉绀恒€屽墽鍚?鏁板瓧闆嗘暟銆嶅崟鍒楋紙绾㈡棩绗竴闆?鈫?绾㈡棩1锛夛紝闀垮墽鍚嶈嚜鍔ㄦ姌鎴愬鍒楋紝闈㈡澘鍙叧闂悎骞讹紱v6.7.1 闆嗘暟涓€寰嬪綊涓€涓虹函鏁板瓧锛圗P01/S01E02/01 鈫?1/1/2锛夛紝鍓у悕鑷甫鍚岄泦鍙蜂笉閲嶅锛岄暱鍓у悕浼樺厛鎶樺垪鑰屼笉鍐嶅帇瀛楀彿锛泇6.7.2 淇墜鏈虹璁剧疆闈㈡澘涓嶆樉绀猴紙鎵撳紑鏃跺己鍒跺す鍥炶鍙ｃ€佸皬灞忓叏瀹介€傞厤銆佸ご鍍忓叆鍙ｇ己闈㈡澘鏃惰嚜鍔ㄥ垱寤猴級銆佷慨妯帓璐村簳/宸﹀彸瀹氫綅鍐茬獊瀵艰嚧閿欎綅涓庤鍒囷紱v6.7.3 浼樺寲 OnDemandChina锛氫笓灞炴爣棰橀€夋嫨鍣ㄣ€佽烦杩囥€岃鐪嬪墽闆嗐€嶆棤闅滅鍗犱綅銆乁RL /ep-N 鍙栭泦鏁般€侀伩鍏?JSON-LD 鎶娿€岀N闆嗐€嶅綋鍓у悕锛泇6.7.4 鎺掗櫎涓绘祦闈炶棰戠珯涓庢晱鎰熺櫥褰曢〉锛堟悳绱?绀句氦/閭/缃戦摱/鍔炲叕绛?@exclude + 杩愯鏃剁櫥褰曡矾寰勭煭璺級锛泇6.7.6 淇绔栨帓鍨傜洿浣嶇疆>60%鏃跺洜 max-height/瀛楀彿浠嶆寜鍏ㄥ睆浼扮畻瀵艰嚧鎶樺垪鏂囧瓧婧㈠嚭瑙嗗彛銆佸彲瑙侀儴鍒嗗憟妯睆澶氬垪鍊掑啓鐨勯棶棰橈紙max-height 涓庡瓧鍙峰彲鐢ㄩ珮搴﹂殢 offsetY 鏀剁揣锛夛紱v6.7.7 鍨傜洿浣嶇疆鏀寔 0鈥?00% 璐撮《/璐村簳锛屾柊澧炲瀭鐩村儚绱犲亸绉绘粦鏉嗭紙offsetYPx锛夛紝楂樹綅缃紙鈮?5%锛夋敼鐢?bottom 閿氬畾閬垮厤鍗婃埅涓嶅彲瑙侊紱v6.7.8 妯帓鏂板姘村钩鍋忕Щ锛坥ffsetXPx锛屾鏁板彸绉伙級锛岀珫鎺掕创杈逛篃鍙乏鍙冲井璋冿紱v6.7.9 浣嶇疆澧炲姞銆屽眳涓€嶏紝妯帓鍙潬杈癸紙宸?鍙筹級鎴栧眳涓紝绔栨帓鍚屾牱鏀寔涓夊悜瀹氫綅锛泇6.8.3 绔栨帓榛樿浠庡乏鍒板彸鎹㈠垪锛坴ertical-lr锛夛紝闈㈡澘鍙垏鎹粠鍙冲埌宸︼紙vertical-rl锛夛紱妯帓涓嶅彉锛泇6.8.4 鍨傜洿浣嶇疆 12鈥?8% 鏀惧鍗曞垪楂樺害闄愬埗锛屼紭鍏堝崟鍒楋紝鏀句笉涓嬫墠鎶樺鍒楋紱v6.8.5 闆嗘暟浠?01/02 涓や綅鏄剧ず锛屼笌鍓у悕闂撮殧涓€涓┖瀛椾綅锛堝叏瑙掔┖鏍硷級锛泇6.8.6 妯帓闈犲乏/闈犲彸鏀剁獎鏈€澶у搴︼紝鍑忓皯閬尅搴曢儴瀛楀箷锛泇6.8.7 绔栨帓鍗曞垪闀垮墽鍚嶅厛鏁翠綋涓婄Щ锛岄《鍒拌窛灞忓箷椤剁 20px 浠嶆斁涓嶄笅锛泇6.8.10 銆愭渶鏂板嫊浣滃ぇ鐗囥€戔€?#鎴扮嫾4 鈫?鎴扮嫾4锛涚被鍨嬫爣绛句笉鏄剧ず鏃惰嚜鍔ㄥ鍒楋紝涓嶅啀闄愬埗 3 鍒楋紱v6.8.20 閰锋挱 kubb.tv/m.kubb.tv 涓撳睘璇嗗埆锛涗袱浣嶉泦鏁?01 绛夊悎涓哄崟瀛楁牸鏄剧ず锛泇6.8.21 婊戞潌閿佸畾闃茶瑙︼紱YT钀ラ攢鏍囬浼樺厛#浣滃搧鍚嶏紱v6.8.23 YT鏍囬閫氱洏鏍″锛泇6.8.24 YT娼滆/Sneak銆乪p02銆佺N鏈燂紱v6.8.25 銆娿€嬫暣娈点€佷笉涓轰汉鐭ョ殑鏁呬簨銆侀缚闂ㄥ锛泇6.8.26 鏃犲墽鍚嶆椂鏄剧ず瀹屾暣绗竴鍙ワ紱v6.8.27 iq.com 鍥介檯绔欓€傞厤锛泇6.8.28 鍓у悕闆嗘暟鏇磋繎锛涙帓闄ょ煭瑙嗛绀句氦绔欙紱v6.8.29 淇鑴氭湰璇硶瀵艰嚧鑿滃崟娑堝け锛泇6.8.30 闈炰腑鏂囪嚜鍔ㄦí鎺掍笖涓嶆媶璇嶏紱v6.8.31 瓒呴暱璇嶇缉瀛楀彿锛涗腑鑻辨贩鎺掓í鎺掞紱v6.8.32 闊╂棩绔栨帓锛涘垏鎹㈣繃娓″姞寮猴紱v6.8.33 淇鍒囨崲鍚庡彲鑳戒笉鏄剧ず锛泇6.8.34 绔栨帓椤?0搴?锛泇6.8.35 椤?5锛涜嚜鍔ㄦí鎺掍笅绉?5锛沋T CC锛泇6.8.36 鍔犲己闈炶棰戠珯鎺掗櫎



// @author       Jackson Smith
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2232%22%20fill%3D%22%231a1a1a%22%2F%3E%3Ctext%20x%3D%2232%22%20y%3D%2243%22%20text-anchor%3D%22middle%22%20font-size%3D%2236%22%20font-weight%3D%22700%22%20fill%3D%22%23f5f5f5%22%20font-family%3D%22system-ui%2Csans-serif%22%3E%E5%89%A7%3C%2Ftext%3E%3C%2Fsvg%3E
// @match        *://*/*
// @noframes
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @run-at       document-body
// @updateURL    https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-episode-info/video-episode-info-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Local/video-episode-info/video-episode-info-mobile.user.js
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
// @exclude      *://mail.google.com/*
// @exclude      *://*.gmail.com/*
// @exclude      *://*.outlook.com/*
// @exclude      *://outlook.live.com/*
// @exclude      *://*.mail.163.com/*
// @exclude      *://*.mail.126.com/*
// @exclude      *://*.mail.qq.com/*
// @exclude      *://*.mail.sina.com.cn/*
// @exclude      *://*.gov.cn/*
// @exclude      *://*.feishu.cn/*
// @exclude      *://*.larksuite.com/*
// @exclude      *://*.dingtalk.com/*
// @exclude      *://*.office.com/*
// @exclude      *://*.office365.com/*
// @exclude      *://*.sharepoint.com/*
// @exclude      *://*.onedrive.com/*
// @exclude      *://*.notion.so/*
// @exclude      *://*.yuque.com/*
// @exclude      *://*.microsoft.com/*
// @exclude      *://*.live.com/*
// @exclude      *://*.1password.com/*
// @exclude      *://*.lastpass.com/*
// @exclude      *://*.bitwarden.com/*
// @exclude      *://*.dashlane.com/*
// @exclude      *://*.facebook.com/*
// @exclude      *://facebook.com/*
// @exclude      *://*.fb.com/*
// @exclude      *://*.instagram.com/*
// @exclude      *://instagram.com/*
// @exclude      *://*.reddit.com/*
// @exclude      *://reddit.com/*
// @exclude      *://*.redd.it/*
// @exclude      *://*.tiktok.com/*
// @exclude      *://tiktok.com/*
// @exclude      *://*.douyin.com/*
// @exclude      *://*.iesdouyin.com/*
// @exclude      *://*.kuaishou.com/*
// @exclude      *://*.kwai.com/*
// @exclude      *://*.xiaohongshu.com/*
// @exclude      *://*.xhslink.com/*
// @exclude      *://*.snapchat.com/*
// @exclude      *://*.threads.net/*
// @exclude      *://*.pinterest.com/*
// @exclude      *://*.pinimg.com/*
// @exclude      *://*.tumblr.com/*
// @exclude      *://*.vine.co/*
// @exclude      *://*.vimeo.com/*
// @exclude      *://twitter.com/*
// @exclude      *://*.twitter.com/*
// @exclude      *://x.com/*
// @exclude      *://*.x.com/*
// @exclude      *://*.twimg.com/*
// @exclude      *://*.amazon.com/*
// @exclude      *://*.amazon.co.jp/*
// @exclude      *://*.amazon.co.uk/*
// @exclude      *://*.amazon.de/*
// @exclude      *://*.ebay.com/*
// @exclude      *://*.ebay.co.uk/*
// @exclude      *://*.etsy.com/*
// @exclude      *://*.shopify.com/*
// @exclude      *://*.aliexpress.com/*
// @exclude      *://*.1688.com/*
// @exclude      *://*.pinduoduo.com/*
// @exclude      *://*.yangkeduo.com/*
// @exclude      *://*.meituan.com/*
// @exclude      *://*.dianping.com/*
// @exclude      *://*.ele.me/*
// @exclude      *://*.taobao.com/*
// @exclude      *://*.tmall.com/*
// @exclude      *://*.jd.com/*
// @exclude      *://*.suning.com/*
// @exclude      *://*.apple.com/*
// @exclude      *://*.icloud.com/*
// @exclude      *://*.microsoft.com/*
// @exclude      *://*.office.com/*
// @exclude      *://*.office365.com/*
// @exclude      *://*.live.com/*
// @exclude      *://*.google.com/*
// @exclude      *://*.google.com.hk/*
// @exclude      *://*.google.co.jp/*
// @exclude      *://*.googleapis.com/*
// @exclude      *://*.gstatic.com/*
// @exclude      *://*.baidu.com/*
// @exclude      *://*.bing.com/*
// @exclude      *://*.duckduckgo.com/*
// @exclude      *://*.yahoo.com/*
// @exclude      *://*.wikipedia.org/*
// @exclude      *://*.zhihu.com/*
// @exclude      *://*.weibo.com/*
// @exclude      *://*.weixin.qq.com/*
// @exclude      *://*.qq.com/mail*
// @exclude      *://mail.qq.com/*
// @exclude      *://*.linkedin.com/*
// @exclude      *://*.github.com/*
// @exclude      *://*.github.io/*
// @exclude      *://*.gitlab.com/*
// @exclude      *://*.stackoverflow.com/*
// @exclude      *://*.stackexchange.com/*
// @exclude      *://*.medium.com/*
// @exclude      *://*.quora.com/*
// @exclude      *://*.discord.com/*
// @exclude      *://*.discord.gg/*
// @exclude      *://*.slack.com/*
// @exclude      *://*.telegram.org/*
// @exclude      *://*.whatsapp.com/*
// @exclude      *://web.whatsapp.com/*
// @exclude      *://*.zoom.us/*
// @exclude      *://*.teams.microsoft.com/*
// @exclude      *://*.webex.com/*
// @exclude      *://*.dropbox.com/*
// @exclude      *://*.box.com/*
// @exclude      *://*.drive.google.com/*
// @exclude      *://drive.google.com/*
// @exclude      *://docs.google.com/*
// @exclude      *://sheets.google.com/*
// @exclude      *://slides.google.com/*
// @exclude      *://*.figma.com/*
// @exclude      *://*.canva.com/*
// @exclude      *://*.adobe.com/*
// @exclude      *://*.chatgpt.com/*
// @exclude      *://chatgpt.com/*
// @exclude      *://*.openai.com/*
// @exclude      *://*.claude.ai/*
// @exclude      *://claude.ai/*
// @exclude      *://*.anthropic.com/*
// @exclude      *://*.perplexity.ai/*
// @exclude      *://*.copilot.microsoft.com/*
// @exclude      *://*.bing.com/chat*
// @exclude      *://*.x.ai/*
// @exclude      *://*.grok.x.ai/*
// @exclude      *://*.nytimes.com/*
// @exclude      *://*.bbc.com/*
// @exclude      *://*.bbc.co.uk/*
// @exclude      *://*.cnn.com/*
// @exclude      *://*.reuters.com/*
// @exclude      *://*.bloomberg.com/*
// @exclude      *://*.ft.com/*
// @exclude      *://*.wsj.com/*
// @exclude      *://*.theguardian.com/*
// @exclude      *://*.xinhuanet.com/*
// @exclude      *://*.people.com.cn/*
// @exclude      *://*.cctv.com/*
// @exclude      *://*.163.com/*
// @exclude      *://*.sohu.com/*
// @exclude      *://*.sina.com.cn/*
// @exclude      *://*.ifeng.com/*
// @exclude      *://*.toutiao.com/*
// @exclude      *://*.jianshu.com/*
// @exclude      *://*.csdn.net/*
// @exclude      *://*.juejin.cn/*
// @exclude      *://*.cnblogs.com/*
// @exclude      *://*.segmentfault.com/*
// @exclude      *://*.leetcode.com/*
// @exclude      *://*.leetcode.cn/*
// @exclude      *://*.codeforces.com/*
// @exclude      *://*.atlassian.com/*
// @exclude      *://*.jira.com/*
// @exclude      *://*.salesforce.com/*
// @exclude      *://*.service-now.com/*
// @exclude      *://*.oracle.com/*
// @exclude      *://*.sap.com/*
// @exclude      *://*.cloud.tencent.com/*
// @exclude      *://*.aliyun.com/*
// @exclude      *://*.huaweicloud.com/*
// @exclude      *://*.azure.com/*
// @exclude      *://*.aws.amazon.com/*
// @exclude      *://console.aws.amazon.com/*
// @exclude      *://*.cloudflare.com/*
// @exclude      *://*.vercel.com/*
// @exclude      *://*.netlify.com/*
// @exclude      *://*.booking.com/*
// @exclude      *://*.airbnb.com/*
// @exclude      *://*.tripadvisor.com/*
// @exclude      *://*.ctrip.com/*
// @exclude      *://*.trip.com/*
// @exclude      *://*.qunar.com/*
// @exclude      *://*.12306.cn/*
// @exclude      *://*.spotify.com/*
// @exclude      *://*.music.apple.com/*
// @exclude      *://music.youtube.com/*
// @exclude      *://*.soundcloud.com/*
// @exclude      *://*.steamcommunity.com/*
// @exclude      *://*.steampowered.com/*
// @exclude      *://store.steampowered.com/*
// @exclude      *://*.epicgames.com/*
// @exclude      *://*.xbox.com/*
// @exclude      *://*.playstation.com/*
// @exclude      *://*.nintendo.com/*
// @exclude      *://*.roblox.com/*
// ==/UserScript==

/*
 * ========== 鏀瑰姩璁板綍锛堣繎鏈燂級 ==========
 * v6.8.36  鍔犲己闈炶棰戠珯鎺掗櫎锛堟悳绱?绀句氦/鐢靛晢/鍔炲叕/鏂伴椈/AI/浜戠瓑 @exclude + 杩愯鏃跺悕鍗曪級
 * v6.8.35  绔栨帓椤惰窛 35px锛涜嚜鍔ㄦí鎺掑啀涓嬬Щ 15px锛沋ouTube 闄嶄綆鍙犲眰閬垮厤鎸″畼鏂?CC
 * v6.8.34  绔栨帓鍗曞垪鏋侀檺锛氶《 40px / 搴?5px
 * v6.8.33  淇绔栨í鍒囨崲寮哄埗鍘嬮€忔槑搴﹀彲鑳藉鑷存爣棰樹笉鏄剧ず锛涚畝鍖栬繃娓″姩鐢? * v6.8.32  闊?鏃ョ瓑瀛楃鍨嬫爣棰樹繚鎸佺珫鎺掞紱浠呮媺涓佸崟璇嶅瀷寮哄埗妯帓锛涘姞寮虹珫妯垏鎹㈣繃娓? * v6.8.31  瓒呴暱鍗曡瘝瑙﹂《鍚庣缉瀛楀彿灏介噺鏀惧叏锛涗腑鏂囧す鑻辨枃鍗曡瘝涔熻嚜鍔ㄦí鎺? * v6.8.30  闈炰腑鏂囨爣棰樿嚜鍔ㄦí鎺掞紱鎸夊畬鏁村崟璇嶆崲琛?鎹㈠垪锛岀姝㈡媶璇? * v6.8.29  淇 episodeFromUrl 璇硶鎹熷潖瀵艰嚧鏁磋剼鏈笉杩愯锛堟补鐚磋缃彍鍗曟秷澶憋級
 * v6.8.28  鎷夎繎鍓у悕涓庨泦鏁伴棿璺濓紱鎺掗櫎 FB/IG/Reddit/TikTok/鎶栭煶/蹇墜/灏忕孩涔?X 绛夌煭瑙嗛涓庣ぞ浜ょ珯
 * v6.8.27  鐖卞鑹哄浗闄呯珯 iq.com 涓撳睘閫傞厤锛?intl-play-title銆乁RL -episode-N-銆乨ocument.title Episode N锛? * v6.8.26  鏃犲叿浣撳墽鍚嶆椂鏄剧ず瀹屾暣绗竴鍙ワ紙濡傘€岃姳41鍏冧粠涓浗鍧愮伀杞﹀幓钂欏彜鍥姐€嶏級锛岄伩鍏嶅崐鎴埅鏂? * v6.8.25  銆婁功鍚嶃€嬫暣娈典繚鐣欙紱琛岄/銆愩€戙€屼笉涓轰汉鐭ョ殑鏁呬簨 EP01銆嶏紱榇婚杸瀹达紙涓嬶級浼樺厛浜庣珫绾垮悗鎻忚堪鍙? * v6.8.24  YT琛ュ己锛氭綔琛?Sneak 01锛涚浜斿悕鐧煎 ep02锛涖€愭睙宄拌鐣屸€︾550鏈熴€戣妭鐩湡鍙? * v6.8.21  鎵嬫満璁剧疆婊戞潌鍙充晶閿佸畾闃茶瑙︼紱YouTube 钀ラ攢闀挎爣棰樹紭鍏堝彇 #浣滃搧鍚嶏紙濡傜敓姝婚噾涓夎锛夛紝杩囨护鍙ゅぉ涔愮瓑鏄庢槦鍚嶈鍙? * v6.8.20  閰锋挱 kubb.tv / m.kubb.tv 涓撳睘閫傞厤锛?player-title / 鏍囬銆屽墽鍚?01-鍏嶈垂鈥?閰锋挱銆嶏級锛? *          鍚堝苟妯″紡涓嬩袱浣嶉泦鏁帮紙01/02鈥︼級鏁翠綋鍘嬬缉涓?1 涓眽瀛楀瓧浣嶏紙绔栨帓瀛楁牸涓庢í鎺掑搴﹀潎鎸?1 鏍艰锛? * v6.8.19  闈㈡澘銆岄〉闈㈡偓娴€嶉」鏀逛负銆岄殣钘忛〉闈㈣缃偓娴寜閽€嶏細鍕鹃€夊嵆闅愯棌鍙充笂瑙掓偓娴缃叆鍙ｏ紙Alt+S / 娌圭尨鑿滃崟浠嶅彲鎵撳紑锛? * v6.8.18  甯︾鍙峰墽鍚嶇殑鍗曞垪浼樺厛鎺掔増锛氭樉绀哄眰鍘绘帀棣栧熬瑁呴グ绗﹀彿銆佸悎骞?鈥斺€?鈥︹€︼紱绔栨帓鎸夌湡瀹炲瓧鏍间及鍒楅珮锛? *          鍓у悕涓庨泦鏁扮敤 WJ 缁戝畾涓嶆媶鍒楋紱闀挎媺涓?绗﹀彿涓插埌椤朵篃鎶樿锛屼粛閬靛惊銆屽崟鍒楀厛鏁翠綋涓婄Щ锛岃窛椤?20px 鎵嶆姌澶氬垪銆? * v6.8.17  椤甸潰鎮诞璁剧疆鎸夐挳鍙嫋鍔ㄥ畾浣嶏紱闈㈡澘澧炲姞銆岄攣瀹氭偓娴綅缃€嶅紑鍏? * v6.8.16  闈㈡澘鏂板銆岄〉闈㈡偓娴缃寜閽€嶅紑鍏筹細鍙叧闂彸涓婅鎮诞澶村儚锛屼粛鍙敤 Alt+S / 娌圭尨鑿滃崟鎵撳紑璁剧疆
 * v6.8.15  閫氱敤绔欎篃鍚敤钀ラ攢闀挎爣棰樼簿绠€ + 璁剧疆澶村儚榛樿甯搁┗锛涚珫鎺掔ǔ瀹氶€昏緫鏈氨鍏ㄥ眬鐢熸晥
 * v6.8.13  銆?026鏈€鏂扮數瑙嗗墽銆戣祫鏈コ鐜?2 | 鈥?鈫?璧勬湰濂崇帇銆€42
 * v6.8.12  淇 YouTube 鐐硅缃?娌圭尨鑿滃崟鎵撲笉寮€闈㈡澘锛氱粺涓€ openSettingsPanel锛岄潰鏉胯鎽橀櫎鏃惰嚜鍔ㄩ噸寤哄苟寮哄埗鎸傚埌椤跺眰
 * v6.8.11  YouTube/B绔欒缃叆鍙ｏ細澶村儚榛樿甯搁┗锛堜笉鍐嶄粎鍏ㄥ睆锛夛紱鎵撳紑闈㈡澘鏃跺己鍒舵寕鍒伴《灞傚苟澶瑰洖瑙嗗彛锛岄伩鍏嶈鎾斁鍣ㄧ洊浣? * v6.8.10 銆愭渶鏂板嫊浣滃ぇ鐗囥€戔€?#鎴扮嫾4 鈫?鎴扮嫾4锛涖€愮姱缃嫊浣滈浕褰便€戔€?#浜″懡涔嬪緬 鈫?浜″懡涔嬪緬
 *          銆愩€戜粎涓虹被鍨嬭瘝鏃朵笉閲囩敤锛?鏍囩甯︽暟瀛楃画浣滀紭鍏堬紱銆婁功鍚嶃€嬩紭鍏? * v6.8.6  妯帓闈犲乏/闈犲彸鏀剁獎鏈€澶у搴︼紙min(36vw,340px)锛夛紝鍑忓皯閬尅搴曢儴瀛楀箷锛涘眳涓负 min(72vw,560px)
 * v6.8.5  闆嗘暟浠?01/02 涓や綅鏄剧ず锛涗笌鍓у悕涔嬮棿绌轰竴涓叏瑙掑瓧浣嶏紙銆€锛? * v6.8.4  鍨傜洿浣嶇疆 12%鈥?8% 鏀惧鍗曞垪楂樺害锛堢害 88vh锛夛紝浼樺厛鍗曞垪锛屾斁涓嶄笅鎵嶆姌澶氬垪锛涜创椤?璐村簳浠嶆敹绱? * v6.8.3  绔栨帓榛樿浠庡乏鍒板彸鎹㈠垪锛坴ertical-lr锛夛紱璁剧疆闈㈡澘鍙垏鎹€屼粠宸﹀埌鍙?/ 浠庡彸鍒板乏銆嶏紱妯帓涓嶅彉
 * v6.8.2  妯帓涓€寰嬫姌琛岋紝涓嶅啀鐪佺暐鍙锋埅鏂? * v6.8.1  妯帓澶氬垪鎸夎浼扮畻瀛楀彿
 * v6.8.0  鍒楁暟妯″紡锛氳嚜鍔?/ 鍗曞垪 / 鍙屽垪 / 涓夊垪
 * v6.7.11  绔栨帓鎹㈠垪鏂瑰悜鍙湪闈㈡澘鍒囨崲锛堜粠宸﹀埌鍙?/ 浠庡彸鍒板乏锛? * v6.7.10  绔栨帓鎺掑瓧椤哄簭鏀逛负浠庡乏鍒板彸鎹㈠垪锛坴ertical-lr锛夛紝妯帓涓嶅彉
 * v6.7.9  浣嶇疆澧炲姞銆屽眳涓€嶏紱妯帓鍙乏/涓?鍙冲榻? * v6.7.8  姘村钩鍍忕礌鍋忕Щ offsetXPx锛涚珫鎺掕创杈逛篃鍙乏鍙冲井璋? * v6.7.7  鍨傜洿浣嶇疆 0鈥?00%锛涘瀭鐩村儚绱犲亸绉?offsetYPx锛涢珮浣嶇疆 bottom 閿氬畾
 * v6.7.6  淇绔栨帓鍨傜洿浣嶇疆鍋忛珮鏃舵姌鍒楁孩鍑恒€佸彲瑙侀儴鍒嗗憟鍊掑啓
 * v6.7.x  鍚堝苟鏄剧ず銆屽墽鍚?闆嗘暟銆嶃€佸叏绔欐敞鍏ャ€佹寜绔欓厤缃€佹补鐚村瓨鍌ㄧ瓑锛堣 @description锛? * =====================================
 */

(function () {
    'use strict';

    // 杩愯鏃跺啀鎷︿竴灞傦細鏁忔劅鐧诲綍/鏀粯璺緞锛園exclude 瀵?hash 璺敱銆侀儴鍒?SPA 鍙兘婕忕綉锛?    // 瑙嗛绔欒嚜宸辩殑 /login 涔熶笉璇ユ寕鍓ч泦娴眰锛岄伩鍏嶆尅琛ㄥ崟銆佹姠鐒︾偣銆?    function isSensitivePage() {
        try {
            const path = ((location.pathname || '') + ' ' + (location.hash || '')).toLowerCase();
            const host = (location.hostname || '').toLowerCase().replace(/^www\./, '');
            // 宸茬煡瑙嗛/娴佸獟浣撶珯锛氭案涓嶅洜鈥滈棬鎴峰悕鍗曗€濊鏉€锛堜粛鍙洜 login 璺緞鎷︽埅锛?            const isVideoHost = /(^|\.)(youtube\.com|youtu\.be|bilibili\.com|b23\.tv|iqiyi\.com|iq\.com|youku\.com|v\.qq\.com|qq\.com|mgtv\.com|sohu\.com|le\.com|netflix\.com|disney(plus)?\.com|hulu\.com|primevideo\.com|max\.com|hbomax\.com|twitch\.tv|niconico\.jp|nicovideo\.jp|vimeo\.com|dailymotion\.com|iyf\.tv|kubb\.tv|ondemandchina\.com|trvod\.|szctv\.|wetv\.vip|weverse\.io|spotify\.com)$/i.test(host)
                || /(^|\.)(youtube|bilibili|iqiyi|youku|netflix|disney|hulu|twitch)\./i.test(host);
            // 鏄庢樉闈炶棰戠珯锛堟悳绱?绀句氦/鐢靛晢/鍔炲叕/鏂伴椈/浜?AI/娓告垙鍟嗗簵绛夛級
            const nonVideo = /(^|\.)(google|baidu|bing|duckduckgo|yahoo|wikipedia|zhihu|weibo|twitter|x\.com|facebook|instagram|linkedin|reddit|github|gitlab|stackoverflow|stackexchange|notion|feishu|larksuite|dingtalk|taobao|tmall|jd|pinduoduo|yangkeduo|aliexpress|amazon|ebay|etsy|shopify|alipay|paypal|stripe|apple|icloud|microsoft|office|office365|sharepoint|onedrive|dropbox|box\.com|figma|canva|adobe|chatgpt|openai|claude|anthropic|perplexity|copilot|nytimes|bbc|cnn|reuters|bloomberg|theguardian|wsj|xinhuanet|people\.com\.cn|cctv|toutiao|jianshu|csdn|juejin|cnblogs|segmentfault|leetcode|atlassian|salesforce|oracle|sap|aliyun|huaweicloud|azure|cloudflare|vercel|netlify|booking|airbnb|tripadvisor|ctrip|trip\.com|qunar|12306|steamcommunity|steampowered|epicgames|xbox|playstation|nintendo|roblox|meituan|dianping|ele\.me|discord|slack|telegram|whatsapp|zoom\.us|webex|aws\.amazon|amazonaws)\b/i.test(host);
            if (nonVideo && !isVideoHost) return true;
            // 绾悳绱㈢粨鏋?鏂囨。/缃戠洏璺緞锛堝嵆浣垮涓诲惈 video 瀛愪覆锛?            if (/\/(search|s\?|webhp|maps|translate|mail|docs?|sheets|slides|drive|calendar)\b/i.test(path) && /google|baidu|bing|yahoo/.test(host)) return true;
            return /\/(login|log-in|signin|sign-in|sign_in|signup|sign-up|sign_up|register|passport|oauth|sso|auth(?:enticate)?|account\/login|accounts\/login|user\/login|users\/sign_in|session(?:s)?\/new|cas\/login|idp\/|password\/(reset|forgot)|forgot[-_]?password|reset[-_]?password|2fa|mfa|captcha|checkout|cashier|payment|wallet)(\b|\/|$|\?|#)/i.test(path)
                || /[?#].*(login|signin|sign-in|oauth|sso|auth)=/i.test(location.href || '');
        } catch (e) {
            return false;
        }
    }
    if (isSensitivePage()) return;

    // ============ 涓婚瀹氫箟 ============
    const THEMES = {
        default: {
            name: '榛樿鏆楄壊',
            color: '#ffffff',
            bgFrom: 'rgba(0,0,0,',
            bgTo: 'rgba(0,0,0,',
            textShadow: '2px 2px 6px rgba(0,0,0,0.8)',
            panelBg: 'rgba(20, 20, 20, 0.95)',
            panelBorder: 'rgba(255,255,255,0.15)',
            accent: '#4fc3f7',
        },
        cyberpunk: {
            name: '璧涘崥鏈嬪厠',
            color: '#00ffff',
            bgFrom: 'rgba(255,0,128,',
            bgTo: 'rgba(0,255,255,',
            textShadow: '0 0 10px #00ffff, 0 0 20px #00ffff',
            panelBg: 'rgba(10, 10, 30, 0.95)',
            panelBorder: 'rgba(0,255,255,0.3)',
            accent: '#ff0080',
        },
        minimal: {
            name: '鏋佺畝鐧?,
            color: '#333333',
            bgFrom: 'rgba(255,255,255,',
            bgTo: 'rgba(255,255,255,',
            textShadow: '1px 1px 3px rgba(0,0,0,0.2)',
            panelBg: 'rgba(255, 255, 255, 0.95)',
            panelBorder: 'rgba(0,0,0,0.1)',
            accent: '#333333',
        },
        neon: {
            name: '闇撹櫣娓愬彉',
            color: '#ffe066',
            bgFrom: 'rgba(138,43,226,',
            bgTo: 'rgba(255,20,147,',
            textShadow: '0 0 8px #ffe066, 0 0 16px #ff1493',
            panelBg: 'rgba(30, 0, 40, 0.95)',
            panelBorder: 'rgba(255,224,102,0.3)',
            accent: '#ffe066',
        },
    };

    // ============ 涓€閿璁?============
    // 鍙鐩栤€滄樉绀虹浉鍏斥€濆弬鏁帮紱宸﹀彸浣嶇疆銆佸惎鐢ㄥ紑鍏炽€佽嚜瀹氫箟鏂囧瓧銆佸揩鎹烽敭灞炰簬鐢ㄦ埛涔犳儻锛岄璁句竴寰嬩笉纰般€?    const PRESETS = {
        pc: {
            label: '鐢佃剳',
            cfg: { layout: 'vertical', offsetY: 50, fontSize: 34, fontWeight: 900,
                   bgOpacity: 0.45, adaptiveFontSize: true, immersiveFade: 0,
                   episodeFontSize: 0, columnGap: 10 },
        },
        mobile: {
            label: '鎵嬫満',
            cfg: { layout: 'vertical', offsetY: 44, fontSize: 26, fontWeight: 700,
                   bgOpacity: 0.35, adaptiveFontSize: true, immersiveFade: 10,
                   episodeFontSize: 0, columnGap: 4 },
        },
        minimal: {
            label: '鏋佺畝',
            cfg: { layout: 'vertical', offsetY: 50, fontSize: 26, fontWeight: 400,
                   bgOpacity: 0, adaptiveFontSize: true, immersiveFade: 20,
                   episodeFontSize: 16, columnGap: 18 },
        },
    };

    // ============ 閰嶇疆绠＄悊 ============
    const DEFAULTS = {
        enabled: true,
        position: 'left',
        layout: 'vertical',
        fontSize: 36,
        fontWeight: 900,
        color: '#ffffff',
        bgOpacity: 0.6,
        displayMode: 'both',
        // v6.7锛氫晶杈归粯璁ゅ彧鏄剧ず銆屽墽鍚?鏁板瓧闆嗘暟銆嶏紙绾㈡棩绗竴闆?鈫?绾㈡棩1锛夛紝鍗曞垪鏄剧ず锛涘叧闂悗鍥炲埌涓ゅ垪鏃ф牱寮忋€?        compactEp: true,
        customText: '',
        offsetY: 50,
        offsetYPx: 0, // 鍨傜洿鍍忕礌鍋忕Щ锛屾鏁颁笅绉汇€佽礋鏁颁笂绉伙紱涓庣櫨鍒嗘瘮鍙犲姞锛屾柟渚胯创椤?璐村簳寰皟
        offsetXPx: 0, // 姘村钩鍍忕礌鍋忕Щ锛屾鏁板彸绉汇€佽礋鏁板乏绉伙紱妯帓鐩稿灞呬腑浣嶇疆锛岀珫鎺掔浉瀵硅创杈逛綅缃?        theme: 'default',
        animation: true,
        // v4.1锛氶粯璁ゅ叧闂€滃叏灞忚嚜鍔ㄩ殣钘忊€濄€傛棫鐗堥粯璁?true 浼氳鍏ㄥ睆蹇呯劧涓嶆樉绀猴紝
        // 鑰屽叏灞忔娴嬪張瀛樺湪璇垽锛堣 isFullscreen 娉ㄩ噴锛夛紝涓よ€呭彔鍔犵洿鎺ュ鑷粹€滃叏灞忎笉鏄剧ず鈥濄€?        autoHideFullscreen: false,
        touchMode: true,
        replayOnEpisodeChange: true,
        adaptiveFontSize: true,
        immersiveFade: 0, // 0=甯搁┗鏄剧ず锛?0 琛ㄧず鍒囬泦闈欓粯 N 绉掑悗娣″埌鍗婇€忔槑
        hotkeyToggle: 'Alt+E',
        hotkeySettings: 'Alt+S',
        perSite: true,
        preset: '', // '' = 鏈鐢ㄩ璁撅紱鎵嬪姩璋冩暣鍚庡彉 'custom'
        uprightDigits: true, // 绔栨帓鏃舵暟瀛?瀛楁瘝閫愬瓧鐩寸珛锛沠alse 鍒欐暣浣撴棆杞?0掳妯汉
        sliderLocks: {}, // 璁剧疆闈㈡澘婊戞潌閿佸畾锛堥槻璇Е锛?        verticalDir: 'lr', // 绔栨帓鎹㈠垪鏂瑰悜锛歭r=浠庡乏鍒板彸(vertical-lr)锛宺l=浠庡彸鍒板乏(vertical-rl)锛涙í鎺掑拷鐣?        episodeFontSize: 0, // 闆嗘暟瀛楀彿(px)锛? = 鑷姩鍙栧墽鍚嶇殑 70%
        columnGap: 8, // 涓ゅ垪涔嬮棿鐨勯澶栭棿璺?px)銆傜珫鎺掍笅 line-height 鍗冲垪瀹斤紝鐢ㄥ畠鎷夊紑鍒楅棿璺?        // v6.8.0锛氬垪鏁版ā寮忋€俛uto=鎸夊彲鐢ㄩ珮搴﹁嚜鍔ㄦ姌鍒楋紙鏃ц涓猴級锛?/2/3=鍥哄畾鍒楁暟锛岃秴闀垮墽鍚嶆寜鍒楁暟鍧囧垎
        columns: 'auto',
        // v6.8.55锛氱珫鎺掑鍒楁椂锛岄鍒楀瀭鐩村眳涓紝鍏朵綑鍒楋紙鍚泦鏁板垪锛夐潬鍒楀簳瀵归綈銆佷笌棣栧垪鏈瓧骞宠锛沠alse=鍏ㄩ儴娌跨敤鏃х殑椤跺榻?        centerRestCols: true,
        // v6.0锛氳缃叆鍙ｆ敼涓哄ご鍍忔寜閽€傚ご鍍忓浘鐗囧湴鍧€鐣欑┖鏃剁敤鍐呯疆 SVG 澶村儚锛?        // 榛樿浠呭湪鍏ㄥ睆鏄剧ず锛岄伩鍏嶆櫘閫氶〉闈笂澶氬嚭涓€涓偓娴悆銆?        avatarUrl: '',
        avatarFullscreenOnly: true,
        showFloatingSettings: true, // 椤甸潰鍙充笂瑙掓偓娴缃寜閽?        floatingSettingsLocked: true, // 閿佸畾鎮诞鎸夐挳浣嶇疆锛堣В閿佸悗鍙嫋鍔級
        // v6.6锛氬彧鎯冲湪鐪熸鍏ㄥ睆鐪嬪墽鏃剁湅鍒板墽鍚?闆嗘暟锛岀獥鍙?缃戦〉娴忚鏃朵笉鎯宠鎸＄潃锛屽彲寮€鍚椤广€?        // 涓?autoHideFullscreen 浜掓枼锛堝悓鏃跺紑鍚瓑浜庡摢閮戒笉鏄剧ず锛夛紝鍕鹃€変竴涓細鑷姩鍙栨秷鍙︿竴涓€?        fullscreenOnly: false,
    };

    // ============ 瀛樺偍灞傦紙v6.5锛?============
    // 鏃х増鍏ㄩ儴鍐欓〉闈?localStorage锛屾湁涓や釜鍧戯細
    //   1) 娴忚鍣ㄣ€屽叧闂椂娓呴櫎 Cookie 鍙婄綉绔欐暟鎹€嶃€佺珯鐐硅嚜韬竻鐞嗐€侀殣绉佺獥鍙ｇ瓑锛岄兘浼氭妸閰嶇疆涓€璧锋姽鎺夛紝
    //      琛ㄧ幇灏辨槸銆岄潰鏉块噷鐐逛繚瀛樻病闂锛岄噸鍚祻瑙堝櫒鍚庡洖鍒伴粯璁ゃ€嶏紱
    //   2) 銆屾寜绔欓厤缃€嶅叧鎺夋椂锛岀珯鐐归敭涓庡叏灞€閿悓鍚嶏紙閮芥槸 episode_title_global锛夛紝saveConfig 鍏堝啓鍏ュ畬鏁撮厤缃€?    //      绱ф帴鐫€鍙堢敤鍙惈 3 涓叏灞€椤圭殑瀵硅薄瑕嗙洊鍚屼竴涓敭锛岄厤缃綋鍦哄氨娌′簡銆?    // 鐜板湪锛氫紭鍏堝啓娌圭尨鑷韩瀛樺偍锛圙M_setValue锛屽瓨鍦ㄦ墿灞曢噷锛屼笉闅忛〉闈㈡暟鎹娓咃級锛屽悓鏃跺弻鍐?localStorage 鍏滃簳锛?    //       鍏ㄥ眬椤逛笌绔欑偣閰嶇疆鍚勭敤鐙珛閿紝浜掍笉瑕嗙洊锛涢娆¤繍琛岃嚜鍔ㄨ縼绉绘棫鏁版嵁銆?    const KV_GLOBAL = 'ets.global';        // 鍙瓨 perSite / avatarUrl / avatarFullscreenOnly
    const KV_SITE = 'ets.site.';           // 姣忕珯涓€浠藉畬鏁撮厤缃?    const KV_ALL = 'ets.site.__all__';     // 鍏抽棴銆屾寜绔欓厤缃€嶆椂鐨勭粺涓€閰嶇疆
    const KV_PANEL_POS = 'ets.panelPos';
    const LS_PREFIX = 'episode_title_kv_';

    function gmStoreReady() {
        return typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
    }

    function rawGet(key) {
        if (gmStoreReady()) {
            try {
                const v = GM_getValue(key, null);
                if (v !== null && v !== undefined) return String(v);
            } catch (e) {}
        }
        try { return localStorage.getItem(LS_PREFIX + key); } catch (e) { return null; }
    }

    function rawSet(key, value) {
        const str = String(value);
        let ok = false;
        if (gmStoreReady()) {
            try { GM_setValue(key, str); ok = true; } catch (e) {}
        }
        try { localStorage.setItem(LS_PREFIX + key, str); ok = true; } catch (e) {}
        return ok;
    }

    function parseStored(str) {
        try {
            const v = JSON.parse(str || '{}');
            return (v && typeof v === 'object') ? v : {};
        } catch (e) { return {}; }
    }

    function pickGlobal(cfg) {
        return { perSite: cfg.perSite, avatarUrl: cfg.avatarUrl, avatarFullscreenOnly: cfg.avatarFullscreenOnly, showFloatingSettings: cfg.showFloatingSettings !== false, floatingSettingsLocked: cfg.floatingSettingsLocked !== false };
    }

    // 鏃х増 localStorage 鏁版嵁涓€娆℃€ф惉杩涙柊瀛樺偍锛涘叾瀹冪珯鐐圭殑鏃ч厤缃湪鍚勭珯棣栨璁块棶鏃跺悇鑷縼绉?    function migrateLegacyStore() {
        if (rawGet('ets.migrated') === '1') return;
        try {
            const legacyGlobal = parseStored(localStorage.getItem('episode_title_global'));
            const legacySite = parseStored(localStorage.getItem('episode_title_' + location.hostname));
            if (Object.keys(legacyGlobal).length || Object.keys(legacySite).length) {
                const merged = Object.assign({}, DEFAULTS, legacyGlobal, legacySite);
                rawSet(merged.perSite === false ? KV_ALL : KV_SITE + location.hostname, JSON.stringify(merged));
                rawSet(KV_GLOBAL, JSON.stringify(pickGlobal(merged)));
            }
            const legacyPos = localStorage.getItem('episode_title_panel_pos');
            if (legacyPos) rawSet(KV_PANEL_POS, legacyPos);
        } catch (e) {}
        rawSet('ets.migrated', '1');
    }

    function siteStoreKey(perSite) {
        return perSite === false ? KV_ALL : KV_SITE + location.hostname;
    }

    function loadConfig() {
        migrateLegacyStore();
        const globalStored = parseStored(rawGet(KV_GLOBAL));
        const stored = parseStored(rawGet(siteStoreKey(globalStored.perSite)));
        const merged = Object.assign({}, DEFAULTS, globalStored, stored);

        // 涓€娆℃€ц縼绉伙細鑰佺増鏈紙<=4.0锛夋妸 autoHideFullscreen 榛樿瀛樻垚浜?true锛?        // 杩欎簺鐢ㄦ埛鐨?localStorage 閲屽凡缁忓啓姝讳簡 true锛屽厜鏀?DEFAULTS 鏄棤鏁堢殑銆?        // 鍙縼绉讳竴娆★紝杩佺Щ鍚庣敤鎴锋墜鍔ㄥ嬀閫夌殑鈥滃叏灞忚嚜鍔ㄩ殣钘忊€濅粛浼氳灏婇噸銆?        if (!merged.fsVisibleMigrated) {
            merged.autoHideFullscreen = false;
            merged.fsVisibleMigrated = true;
            merged._needsSave = true;
        }
        // v6.8.15锛氬叏绔欓粯璁ゅ父椹昏缃ご鍍忥紙涓€娆℃€ц縼绉伙紱鐢ㄦ埛涔嬪悗鍙湪闈㈡澘鏀瑰洖銆屼粎鍏ㄥ睆銆嶏級
        try {
            if (!merged.avatarFsMigratedAll) {
                merged.avatarFullscreenOnly = false;
                merged.avatarFsMigratedAll = true;
                merged._needsSave = true;
            }
        } catch (e) {}
        return merged;
    }

    let config = loadConfig();

    function saveConfig() {
        const full = Object.assign({}, config);
        delete full._needsSave; // 鍐呴儴鏍囪锛屼笉钀界洏
        // 瀹屾暣閰嶇疆鍐欑珯鐐归敭锛堟垨缁熶竴閿級锛涘叏灞€椤瑰崟鐙竴涓敭锛屾案杩滃彧鏀句笁椤癸紝涓嶄細鍐嶈鐩栧畬鏁撮厤缃?        const okSite = rawSet(siteStoreKey(full.perSite), JSON.stringify(full));
        const okGlobal = rawSet(KV_GLOBAL, JSON.stringify(pickGlobal(full)));
        return okSite && okGlobal;
    }

    // ============ 澶囦唤 / 鎭㈠锛坴6.9.0锛?============
    // 鏃х増銆屽鍑洪厤缃€嶆妸闈㈡澘鍐呭瓨閲岀殑 config 鍘熸牱鍐欏嚭鍘伙細闈㈡澘娌＄偣淇濆瓨銆佹垨鎹簡绔欑偣锛?    // 瀵煎嚭鐨勫氨浼氭槸鍚堝苟鍚庣殑榛樿鍊笺€傜幇鍦ㄧ粺涓€浠庢补鐚村瓨鍌ㄨ鐪熷疄宸蹭繚瀛樺€硷紝鍙︾粰涓€浠借法绔欑偣鍏ㄩ噺澶囦唤銆?    const BACKUP_SCRIPT = 'video-episode-info';
    const BACKUP_VER = (typeof GM_info === 'object' && GM_info && GM_info.script && GM_info.script.version) || '';

    function storedKeys() {
        const keys = [];
        const push = (k) => { if (k && keys.indexOf(k) === -1 && k.indexOf('ets.') === 0) keys.push(k); };
        [KV_GLOBAL, KV_ALL, KV_PANEL_POS, 'ets.migrated', KV_SITE + location.hostname].forEach(push);
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && k.indexOf(LS_PREFIX) === 0) push(k.slice(LS_PREFIX.length));
            }
        } catch (e) {}
        return keys;
    }

    function storedSnapshot() {
        const data = {};
        storedKeys().forEach((k) => {
            const v = rawGet(k);
            if (v !== null && v !== undefined && v !== '') data[k] = v;
        });
        return data;
    }

    // 鍙帴鍙楁湰鑴氭湰鍛藉悕绌洪棿涓嬬殑閿紝閬垮厤璇啓鍒殑鏁版嵁
    function applyStoredSnapshot(data) {
        let n = 0;
        Object.keys(data || {}).forEach((k) => {
            if (k.indexOf('ets.') !== 0) return;
            rawSet(k, data[k]);
            n++;
        });
        return n;
    }

    function downloadJsonFile(obj, name) {
        const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.click();
        setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) {} }, 1500);
    }

    function backupEnvelope(kind, data) {
        return {
            __backup: true,
            script: BACKUP_SCRIPT,
            version: BACKUP_VER,
            kind: kind,          // 'site' 褰撳墠绔欑偣涓€浠?/ 'full' 鎵€鏈夌珯鐐?+ 鍏ㄥ眬 + 闈㈡澘浣嶇疆
            hostname: location.hostname,
            exportedAt: new Date().toISOString(),
            data: data,
        };
    }

    // 鍏煎涓夌杈撳叆锛氭柊鏍煎紡銆佹棫鐗堢函 config 鏂囦欢銆佹墜宸ユ嫾鐨?{ets.xxx: "..."}
    function readBackupBox(obj) {
        if (!obj || typeof obj !== 'object') throw new Error('bad');
        if (obj.__backup && obj.data && typeof obj.data === 'object') return obj;
        const looksLikeStore = Object.keys(obj).some((k) => k.indexOf('ets.') === 0);
        if (looksLikeStore) return { __backup: true, script: BACKUP_SCRIPT, kind: 'full', data: obj };
        const merged = Object.assign({}, DEFAULTS, obj);
        const data = {};
        data[siteStoreKey(merged.perSite)] = JSON.stringify(merged);
        data[KV_GLOBAL] = JSON.stringify(pickGlobal(merged));
        return { __backup: true, script: BACKUP_SCRIPT, kind: 'site', data: data };
    }

    // ============ 鐜鍒ゆ柇 ============
    function isIqiyi() {
        return /(^|\.)iqiyi\.com$/.test(location.hostname);
    }

    // 鍘熺敓鍏ㄥ睆鍏冪礌锛堝甫鍚勬祻瑙堝櫒鏃у墠缂€锛夈€傝繖鏄敮涓€ 100% 鍙潬鐨勫叏灞忎俊鍙枫€?    function getNativeFullscreenElement() {
        return document.fullscreenElement ||
            document.webkitFullscreenElement ||
            document.mozFullScreenElement ||
            document.msFullscreenElement || null;
    }

    // v4.1 鍏抽敭淇 1锛氫慨姝ｅ叏灞忚鍒ゃ€?    // 鏃у疄鐜伴噷鐨?document.querySelector('.iqp-player-fullscreen, .player-fullscreen, .iqp-fullscreen, .fullscreen')
    // 鏄€屽叏绔欎换鎰忓厓绱犮€嶅尮閰?鈥斺€?鎾斁鍣ㄦ帶鍒舵潯涓婄殑鈥滃叏灞忔寜閽€濇湰韬氨甯稿勾甯﹁繖绫?class锛?    // 浜庢槸鏍规湰娌″叏灞忎篃浼氳鍒ゆ垚鍏ㄥ睆锛岄厤鍚?autoHideFullscreen 榛樿 true 鐩存帴姘镐箙闅愯棌銆?    // 鐜板湪鍙湪鐪熸鐨勬牴瀹瑰櫒 / 鎾斁鍣ㄥ鍣ㄤ笂鎸夊畬鏁?class token 鍖归厤锛屼笉鍐嶆壂鍏ㄧ珯鎸夐挳銆?    const FS_CLASS_RE = /(^|[\s_-])(fullscreen|fullscreened|full-screen|is-fullscreen|isfullscreen|player-full-screen|fullplayer|full-player|fullscreen-wrap|fullscreen-mode)([\s_-]|$)/i;

    function hasFsClass(el) {
        if (!el || !el.getAttribute) return false;
        return FS_CLASS_RE.test(el.getAttribute('class') || '');
    }

    function isFullscreen() {
        if (getNativeFullscreenElement()) return true;
        if (document.webkitIsFullScreen === true || document.msFullscreenElement) return true;

        // v6.0 閫氱敤绔欏厹搴曪細浼叏灞忓彧鐪?<video> 鑷繁鎵€鍦ㄧ殑鎾斁鍣ㄥ鍣紝
        // 渚濇棫涓嶆壂鍏ㄧ珯鎸夐挳锛屼笉浼氶噸鐜?v4.1 閭ｇ鈥滄帶鍒舵潯涓婄殑鍏ㄥ睆鎸夐挳鎶婂叏绔欏垽鎴愬叏灞忊€濈殑璇垽銆?        const vid = document.querySelector('video');
        if (vid && vid.closest) {
            const box = vid.closest('[class*="player" i],[id*="player" i],[class*="video" i]');
            if (box && box !== document.body && box !== document.documentElement && hasFsClass(box)) return true;
        }

        // 浼叏灞忥紙CSS 鍏ㄥ睆 / 缃戦〉鍏ㄥ睆锛夛細鍙湅鏍瑰鍣ㄥ拰鎾斁鍣ㄥ鍣紝涓嶇湅鎸夐挳
        const roots = [
            document.documentElement,
            document.body,
            document.querySelector('.iqp-player'),
            document.querySelector('.iqp-player-container'),
            document.querySelector('#flashbox'),
            document.querySelector('#player'),
            document.querySelector('.player-container'),
            document.querySelector('.playBox-area'),
            document.querySelector('.player-wrap'),
            document.querySelector('#movie_player'),
            document.querySelector('.html5-video-player'),
            document.querySelector('ytd-watch-flexy'),
        ];
        return roots.some(hasFsClass);
    }

    // v4.1 鍏抽敭淇 2锛歰verlay 蹇呴』寰呭湪鍏ㄥ睆鍏冪礌瀛愭爲閲屻€?    // 鍘熺敓鍏ㄥ睆鏃舵祻瑙堝櫒鎶?fullscreenElement 鎻愬崌鍒?top layer锛宒ocument.body 鐨勫叾瀹冨瓙鑺傜偣
    // 鍏ㄩ儴鐣欏湪涓嬪眰 鈥斺€?鏃犺 z-index 寮€澶氬ぇ锛堝摢鎬?2147483647锛夐兘涓嶅彲瑙併€?    // 鏃х増閭ｅ彞鈥滅‘淇濆缁堟寕鍦?body 涓嬶紝瑙勯伩 transform 鍖呭惈鍧椻€濇濂芥妸鍏冪礌閽夋鍦ㄩ敊璇殑鍦版柟锛?    // 杩欐墠鏄埍濂囪壓鍏ㄥ睆涓嶆樉绀虹殑鏍规湰鍘熷洜銆?    // 杩欎簺鏍囩鏄浛鎹㈠厓绱?/ 绌哄唴瀹瑰厓绱狅紝寰€閲屽瀛愯妭鐐逛笉浼氭覆鏌擄紝闇€瑕佸洖閬裤€?    const NO_CHILD_RENDER_TAGS = new Set([
        'VIDEO', 'AUDIO', 'CANVAS', 'IMG', 'IFRAME', 'OBJECT', 'EMBED',
        'INPUT', 'BR', 'HR', 'SOURCE', 'TRACK', 'AREA', 'COL', 'META', 'LINK',
    ]);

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

    function getOverlayHost() {
        const fsEl = getNativeFullscreenElement();
        // 鍏ㄥ睆鐨勬槸 <html> 鎴?<body> 鏃讹紝鎸?body 灏辩瓑浠蜂笖鏇村畨鍏?        if (!fsEl || fsEl === document.documentElement || fsEl === document.body) {
            return document.body;
        }
        // 鏋佸皯鏁扮珯鐐圭洿鎺ュ <video> 鍏ㄥ睆锛屽叾鍐呴儴鏃犳硶鎵胯浇 overlay锛岄€€鍥?body
        if (NO_CHILD_RENDER_TAGS.has(fsEl.tagName)) return document.body;
        return fsEl;
    }

    let gearEl = null;
    let contentChangedAt = Date.now();
    let lastFaded = false;

    // 娌夋蹈娣″嚭鍒ゅ畾锛氬墽鍚?闆嗘暟鍙樺寲浼氶噸缃鏃讹紝闈欓粯瓒呰繃闃堝€兼墠娣″嚭
    function shouldFadeNow() {
        const sec = Number(config.immersiveFade) || 0;
        if (sec <= 0) return false;
        return (Date.now() - contentChangedAt) > sec * 1000;
    }

    // 鎶婃爣棰?/ 榻胯疆 / 璁剧疆闈㈡澘缁熶竴鎼埌褰撳墠 overlay 瀹夸富涓嬶紱
    // 鎾斁鍣ㄩ噸寤?DOM 瀵艰嚧鑺傜偣琚憳鎺夋椂涔熻兘鑷姩鎺ュ洖鍘汇€?    function mountOverlays() {
        const host = getOverlayHost();
        if (!host) return;
        [titleEl, gearEl, panelEl].forEach(el => {
            if (el && (el.parentElement !== host || !el.isConnected)) {
                host.appendChild(el);
            }
        });
    }

    // ============ 绔栨帓鏍囬 ============
    let titleEl = null;
    let animationPlayed = false;
    let lastFsState = null; // 涓婁竴娆″垽瀹氬嚭鐨勫叏灞忕姸鎬侊紝鐢ㄤ簬閬垮厤鏃犺皳閲嶇粯

    // v6.6锛氬彲瑙佹€ч泦涓竴澶勮绠楋紙鏍峰紡涓庡叆鍦哄姩鐢诲叡鐢級銆?    // 鍚﹀垯銆屼粎鍏ㄥ睆鏄剧ず銆嶅湪绐楀彛妯″紡棣栧抚浼氳鍏ュ満鍔ㄧ敾寮鸿娣″叆涓€娆★紝闂竴涓嬪氨娑堝け銆?    function isTitleVisibleNow(fs) {
        const isFS = typeof fs === 'boolean' ? fs : isFullscreen();
        return !!config.enabled && overlayHasText
            && !(isFS && config.autoHideFullscreen)
            && !(config.fullscreenOnly && !isFS);
    }

    function createTitleElement() {
        if (titleEl) titleEl.remove();
        titleEl = document.createElement('div');
        titleEl.id = 'episode-vertical-title';
        document.body.appendChild(titleEl);
        updateTitle();      // 鍏堢‘瀹氬唴瀹癸紝鍐嶅喅瀹氭樉涓嶆樉绀猴紝閬垮厤绌烘闂竴涓嬪啀娑堝け
        applyTitleStyle();
        if (config.animation && !animationPlayed && isTitleVisibleNow()) {
            playEntranceAnimation();
            animationPlayed = true;
        }
    }

    function getTheme() {
        return THEMES[config.theme] || THEMES.default;
    }

    // ============ v6.8.18锛氬甫绗﹀彿鍓у悕鐨勫崟鍒椾紭鍏堟帓鐗?============
    // 绔栨帓鐨勫垪楂樺崟浣嶆槸銆屽瓧鏍笺€嶏細涓枃/鍏ㄨ绗﹀彿鍚?1 鏍硷紱鐩寸珛妯″紡锛堥粯璁わ級鎷変竵涓庢暟瀛椾篃 1 鏍硷紝
    // 妯汉妯″紡绾?0.58 鏍硷紱emoji 鍙屾牸锛屽叾浣欏崐瑙掔鍙?0.6 鏍笺€?    // 鏃т唬鐮佹寜 code point 璁℃暟锛屽甫绗﹀彿鐨勯暱鏍囬锛圫pider-Man銆丼01E01銆併€娾€︺€嬶級浼氳澶氱畻锛?    // 娌″埌 20px 闄愬埗灏辨彁鍓嶆姌鍒椼€俢lamp 涓庡瓧鍙蜂及绠楃粺涓€鏀硅蛋杩欓噷锛屼繚璇佸悓涓€鎶婂昂銆?    function verticalCellCount(text) {
        // v6.8.20锛氬悎骞舵ā寮忎笅灏鹃儴涓や綅闆嗘暟锛?1/12鈥︼級鏁翠綋鎸?1 瀛楁牸璁★紝涓庢樉绀哄眰鍘嬬缉涓€鑷?        let s = String(text == null ? '' : text).replace(/[\s\u200b-\u200f\u2060\ufeff]+/g, '');
        if (!s) return 0;
        // 鍓ョ灏鹃儴銆屽叏瑙掔┖鏍?+ 绾暟瀛楅泦鏁般€嶅啀鍗曠嫭鍔?1 鏍硷紝閬垮厤 01 鎸変袱涓暟瀛楁牸绱姞
        let epCells = 0;
        const epTail = s.match(/[\u2009\u00a0銆€]?(\d{1,4})$/);
        if (epTail && config.compactEp !== false) {
            s = s.slice(0, -epTail[0].length);
            epCells = 1;
        }
        const upright = config.uprightDigits !== false;
        let cells = 0;
        for (const ch of Array.from(s)) {
            const cp = ch.codePointAt(0) || 0;
            if (cp >= 0x2e80 && cp <= 0x9fff) cells += 1;          // 涓枃
            else if (cp >= 0xf900 && cp <= 0xfaff) cells += 1;       // 鍏煎姹夊瓧
            else if (cp >= 0xff00 && cp <= 0xffef) cells += 1;       // 鍏ㄨ绗﹀彿 / 鍏ㄨ瀛楁瘝
            else if (cp >= 0x3000 && cp <= 0x303f) cells += 1;       // 涓枃鏍囩偣
            else if (cp >= 0x2010 && cp <= 0x2027) cells += 1;       // 鈥?鈥?鈥?绛?            else if (cp >= 0x2030 && cp <= 0x205e) cells += 1;       // 鈥?鈥?绛?            else if (cp >= 0x1f000) cells += 2;                       // emoji
            else if (cp >= 0x2600 && cp <= 0x27bf) cells += 1.2;     // 鈽€ 鉁?绛夋潅椤圭鍙?            else if (/[A-Za-z0-9]/.test(ch)) cells += upright ? 1 : 0.58;
            else cells += 0.6;
        }
        return Math.max(0, Math.ceil(cells + epCells));
    }

    // 绔栨帓娌垮垪杞寸殑姝ヨ繘锛氫腑鏂?鍏ㄨ 6px 瀛楄窛锛屾媺涓佹爣棰樺帇鍒?4px锛堜笌 applyTitleStyle 鐨?letter-spacing 瀵归綈锛?    function verticalStep(fs, text) {
        return Math.max(1, Math.round(fs) + (isMostlyLatinTitle(text) ? 4 : 6));
    }

    // 鏄剧ず灞傜鍙疯鏁达細鍙鐞嗛灏捐楗颁笌閲嶅绗﹀彿锛屽悕绉伴噷鐨?路 :銆娿€?鍘熸牱淇濈暀銆?    // 灏鹃儴鐨勩€岋綔 | 路 鈥︺€嶄細鎶婇泦鏁版尋鍒颁笅涓€鍒楃敋鑷冲崟鐙崰涓€鍒楋紝鍏堝湪杩欓噷鍘绘帀銆?    function tidyTitleSymbols(t) {
        let s = String(t == null ? '' : t)
            .replace(/[\u200b-\u200f\u2060\ufeff]/g, '')
            .replace(/[ \t\r\n]+/g, ' ')   // 鍙帇鍗婅绌虹櫧锛屼繚鐣欏叏瑙掔┖鏍煎瓧鏍?            .trim();
        s = s.replace(/^[\s#*~_|锝?\\,锛屻€?锛?锛毬封€紟.銆俓-鈥斺€撯€昡+/, '')
            .replace(/[\s#*~_|锝?\\,锛屻€?锛?锛毬封€紟.銆俓-鈥斺€撯€昡+$/, '');
        s = s.replace(/([鈥斺€撯€昡)\1+/g, '$1')
            .replace(/鈥2,}/g, '鈥?)
            .replace(/\.{3,}/g, '鈥?)
            .replace(/([路鈥)\s*\1+/g, '$1')
            .replace(/\s+([,锛屻€?锛?锛歖)/g, '$1');
        return s.trim();
    }

    // v6.8.40锛氱珫鎺掑崟鍒楁瀬闄?鈥斺€?椤?45px锛堝湪 35 鍩虹涓婂啀涓嬬Щ 10px锛? 搴?0px锛堝師 5锛?    const VERT_MARGIN_TOP = 45;
    const VERT_MARGIN_BOTTOM = 0;

    // 绔栨帓鎸夊疄闄呭瓧鏁颁及绠楅珮搴﹀苟澶圭揣銆?    // 瑙勫垯锛氬厛淇濊瘉鏁村潡涓嶈秺杩囧簳绔?VERT_MARGIN_BOTTOM锛涘崟鍒楁斁涓嶄笅灏卞悜涓婇《鍒?VERT_MARGIN_TOP锛?    // 浠嶇劧鏀句笉涓嬫椂鐢?CSS max-height 鑷姩鎶樺垪锛涙姌鍒楀悗鏁村潡璐翠綇椤堕儴杈硅窛銆?    function clampVerticalTitleTop(fs) {
        if (!titleEl || effectiveLayout() !== 'vertical') return;
        const vh = window.innerHeight || document.documentElement.clientHeight || 0;
        if (!vh) return;
        const marginTop = VERT_MARGIN_TOP;
        const marginBottom = VERT_MARGIN_BOTTOM;
        const padY = 40; // padding: 20px 8px
        const step = verticalStep(fs, titleEl.textContent || '');
        const chars = verticalCellCount(titleEl.textContent || '');
        if (!chars) return;

        const fixedCols = columnCountResolved();
        const dynamicCols = !fixedCols || fixedCols === 1;
        const usable = Math.max(40, vh - marginTop - marginBottom - padY);
        const perCol = Math.max(1, Math.floor(usable / step));
        const cols = dynamicCols ? Math.ceil(chars / perCol) : fixedCols;
        // v6.8.50锛氬浐瀹氬鍒楁椂鎸夈€屾瘡鍒楀厛濉弧 perCol 涓瓧銆嶅垏鍒嗭紝鏈€楂樺垪鍗?perCol锛堟湯鍒楀彲鑳芥洿鐭級
        const linesInTallest = dynamicCols
            ? (cols > 1 ? perCol : chars)
            : Math.min(perCol, chars);
        const height = Math.min(vh - marginTop - marginBottom, linesInTallest * step + padY);
        // v6.8.49锛氭姌澶氬垪鏃舵部鐢ㄩ鍒楄捣濮嬩綅缃紙闅?offsetY 涓婁笅绉伙級锛屼粎鏁翠綋瓒呭嚭瑙嗗彛鎵嶈创椤?        // v6.8.49锛氫粎鍗曞垪瓒呭嚭鍙敤楂樺害鎵嶈创椤讹紱鎶樺鍒楁椂鍚勫垪娌跨敤棣栧垪璧峰浣嶇疆锛堥殢 offsetY 涓?涓嬬Щ锛?        const stickTop = cols <= 1 && height >= vh - marginTop - marginBottom;

        const oy = Math.max(0, Math.min(100, Number(config.offsetY) || 50));
        const oyPx = Number(config.offsetYPx) || 0;
        // v6.8.42锛氳创搴曟。涓嶅啀鐢ㄤ及绠楅珮搴︾畻 top銆備及绠楀亸楂樻椂鍏冪礌搴曡竟浼氬仠鍦ㄦ挱鏀炬潯涓婃柟锛堢湅鐫€"鍙兘鍒版挱鏀炬潯"锛夛紝
        // 鐜板湪鎶婂畾浣嶄氦杩樼粰 CSS 鐨?bottom锛岀敱娴忚鍣ㄦ寜鐪熷疄娓叉煋楂樺害璐村簳锛沷ffsetYPx 浠嶅彲寰皟锛堟鏁扮户缁笅绉汇€佽礋鏁颁笂绉伙級銆?        if (oy >= 85) {
            stableTitleTop = null;
            titleEl.style.top = 'auto';
            titleEl.style.bottom = (oyPx === 0 ? '0px' : (-oyPx) + 'px');
            titleEl.style.transform = 'none';
            titleEl.dataset.epTopClamped = '1';
            return;
        }
        let top = vh * oy / 100 + oyPx - height / 2;
        if (stickTop) {
            top = marginTop;
        } else if (cols > 1) {
            // v6.8.49锛氭姌澶氬垪鏃舵部鐢ㄩ鍒楄捣濮嬩綅缃紝闅?offsetY 涓?涓嬬Щ
            // v6.8.50锛氭暣鍧楀簳杈逛笉瓒呰繃涓嬭竟璺濓紝淇濊瘉鏈€鍚庝竴鍒楃湡姝ｂ€滃埌搴曗€濓紝瓒呭嚭鏃舵暣浣撲笂绉?            const maxTopMulti = vh - marginBottom - height;
            if (top > maxTopMulti) top = Math.max(marginTop, maxTopMulti);
        } else {
            const maxTop = Math.max(marginTop, vh - marginBottom - height);
            if (top > maxTop) top = maxTop;
            if (top < marginTop) top = marginTop;
        }

        // v6.8.14锛氫綅缃粸鍚庯紝鍍忕礌绾ф姈鍔ㄤ笉鍐欏洖锛堣嫳鏂囩珫鎺掓祴楂樻槗鏅冿級
        top = Math.round(top);
        if (stableTitleTop != null && Math.abs(top - stableTitleTop) < 3) {
            top = stableTitleTop;
        } else {
            stableTitleTop = top;
        }
        titleEl.style.top = top + 'px';
        titleEl.style.bottom = 'auto';
        titleEl.style.transform = 'none';
        titleEl.dataset.epTopClamped = '1';
    }

    function applyTitleStyle() {
        if (!titleEl) return;
        const theme = getTheme();
        const isFS = isFullscreen();
        lastFsState = isFS;

        // v4.1 鍏抽敭淇 3锛氬彲瑙佹€т竴娆＄畻娓咃紝鐩存帴鍐欒繘 cssText銆?        // 鏃у疄鐜版槸 cssText 閲屽厛鍐?opacity:0锛屽啀闈犱袱灞?requestAnimationFrame 琛ユ垚 1锛?        // 鑰岀埍濂囪壓姣?800ms 灏遍噸鏂版墽琛屼竴娆?applyTitleStyle锛屾祻瑙堝櫒鍚庡彴鑺傛祦 / rAF 鏈Е鍙戞椂
        // 鍏冪礌灏遍暱鏈熷仠鍦?opacity:0锛岃〃鐜板悓鏍锋槸鈥滃叏灞忎笉鏄剧ず鈥濄€?        // v4.2锛歰verlayHasText 涓?false锛堝墽鍚嶅拰闆嗘暟閮芥病璇嗗埆鍑烘潵锛夋椂鏁村潡闅愯棌锛?        // 鑰屼笉鏄暀涓€涓彧鏈夎儗鏅病鏈夊瓧鐨勭┖妗嗘寕鐫€銆?        const visible = isTitleVisibleNow(isFS);
        // 鍏ㄥ睆鏃剁粷涓嶅悶鎺夌偣鍑伙紝鍚﹀垯浼氱洊浣忔挱鏀惧櫒鎺у埗鏉?        const interactive = !!visible && !isFS && config.touchMode;

        // v4.4 瀛楀彿鑷€傚簲锛氬皬灞忔寜瑙嗗彛绛夋瘮缂╁皬锛涚珫鎺掑啀鎸夋渶闀胯棰勪及楂樺害浜屾鏀剁缉锛?        // 閬垮厤鎵嬫満涓?36px 绔栨帓椤舵弧鏁村睆銆佹垨闀垮墽鍚嶆孩鍑哄埌灞忓箷澶栫湅涓嶈銆?        // v4.9锛氭娊鎴?computeTitleFontSize锛岄泦鏁板彟绠椾竴妗ｅ瓧鍙?        const isVertical = effectiveLayout() === 'vertical';
        const fs = computeTitleFontSize(isVertical);
        currentTitleFs = fs;
        applyEpisodeFontSize();

        // v6.8.41锛氱珫鎺掑崟鍒楀彲鐢ㄩ珮搴︼細椤剁 45px 锝?搴曠 0px锛坢ax-height: 100vh-45px锛夈€?        // 鍗曞垪锛堝惈鍥哄畾鍗曞垪锛夎秴鍑哄悗鐢?max-height 鑷姩鎶樺垪锛涘鍒楀浐瀹氬竷灞€浠嶆寜瀛楀彿淇濊瘉 N 鍒椼€?        const fixedColsForCss = columnCountResolved();
        const verticalAutoWrap = !fixedColsForCss || fixedColsForCss === 1 || titleWrapFallback;
        const maxHeightCSS = isVertical
            ? (layoutColsMode ? 'none' : (verticalAutoWrap ? 'calc(100vh - 45px)' : 'none'))
            : 'none';

        const faded = shouldFadeNow();
        lastFaded = faded;
        const paintOpacity = !visible ? 0 : (faded ? 0.28 : 1);

        const textLen = verticalCellCount(titleEl.textContent || '');
        const latinMode = isMostlyLatinTitle(titleEl.textContent || '');
        const styleKey = [
            visible ? 1 : 0, paintOpacity, isFS ? 1 : 0, isVertical ? 1 : 0,
            fs, textLen, fixedColsForCss || 0, titleWrapFallback ? 1 : 0,
            config.position, config.theme, config.color, config.fontWeight,
            config.offsetY, config.offsetYPx, config.offsetXPx, config.bgOpacity,
            latinMode ? 1 : 0, config.orientation || '',
        ].join('|');
        if (styleKey === stableStyleKey && titleEl.dataset.epTopClamped === '1' && !latinMode) {
            if (isVertical) clampVerticalTitleTop(fs);
            return;
        }
        if (latinMode !== lastLatinMode) {
            stableTitleTop = null;
            stableTitleFs = 0;
            lastLatinMode = latinMode;
            // v6.8.33锛氫粎閲嶇疆绋冲畾鎬侊紝涓嶅仛寮哄埗鍘嬮€忔槑搴︼紙閬垮厤寮傚父鏃舵爣棰樹竴鐩村崐閫忔槑/涓嶆樉绀猴級
        }
        stableStyleKey = styleKey;

        const isGradient = config.theme !== 'default' && config.theme !== 'minimal';
        let bgStyle;
        if (isGradient) {
            bgStyle = `linear-gradient(${isVertical ? 'to bottom' : 'to right'}, ${theme.bgFrom}${config.bgOpacity}) 0%, ${theme.bgTo}${config.bgOpacity * 0.5}) 100%)`;
        } else {
            bgStyle = `${theme.bgFrom}${config.bgOpacity})`;
        }

        const safeLeft = 'env(safe-area-inset-left, 0px)';
        const safeRight = 'env(safe-area-inset-right, 0px)';
        const safeTop = 'env(safe-area-inset-top, 0px)';
        const safeBottom = 'env(safe-area-inset-bottom, 0px)';

        // 妯帓锛氭寜浣嶇疆锛堝乏/涓?鍙筹級瀵归綈锛涜创搴曟椂鏀圭敤 bottom 閿氬畾銆?        // v6.7.7锛氱櫨鍒嗘瘮 0鈥?00 + 鍍忕礌鍋忕Щ offsetYPx锛堟鏁颁笅绉伙級銆?        // v6.7.8锛氭按骞冲儚绱犲亸绉?offsetXPx锛堟鏁板彸绉伙級銆?        // v6.7.9锛氭í鎺掓敮鎸侀潬杈癸紙left/right锛夛紝涓嶅啀鍙兘灞呬腑銆?        const oy = Math.max(0, Math.min(100, Number(config.offsetY) || 50));
        const oyPx = Number(config.offsetYPx) || 0;
        const oxPx = Number(config.offsetXPx) || 0;
        const pos = config.position === 'right' ? 'right'
            : config.position === 'center' ? 'center' : 'left';
        let extraCSS = '';
        if (!isVertical) {
            // v6.8.2 / v6.8.30锛氭í鎺掓姌琛岋紱闈炰腑鏂囨寜璇嶆崲琛岋紝涓嶆媶鍗曡瘝
            const nearBottom = oy >= 78;
            let hAlign;
            if (pos === 'left') {
                hAlign = `left: calc(${safeLeft} + ${5 + oxPx}px) !important;
                right: auto !important;
                transform: none !important;
                text-align: left !important;`;
            } else if (pos === 'right') {
                hAlign = `right: calc(${safeRight} + ${5 - oxPx}px) !important;
                left: auto !important;
                transform: none !important;
                text-align: right !important;`;
            } else {
                hAlign = `left: calc(50% + ${oxPx}px) !important;
                right: auto !important;
                transform: translateX(-50%) !important;
                text-align: center !important;`;
            }
            // v6.8.35锛氳嚜鍔ㄦí鎺掞紙闈炰腑鏂?澶硅嫳鏂囷級鏃舵暣浣撳啀涓嬬Щ 15px
            const autoH = (config.layout === 'vertical' && !isVertical);
            // v6.8.49锛氭í鎺掗槇鍊兼暣浣撳啀涓嬬Щ 10px
            const oyPxH = oyPx + (autoH ? 15 : 0) + 10;
            const vAlign = nearBottom
                ? `top: auto !important;
                bottom: calc(${Math.max(0, 100 - oy)}% + ${safeBottom} + ${-oyPxH}px) !important;`
                : `top: calc(${oy}% + ${safeTop} + ${oyPxH}px) !important;
                bottom: auto !important;`;
            // v6.8.6锛氶潬宸?闈犲彸妯帓鏀剁獎鏈€澶у搴︼紝閬垮厤妯潯浼稿埌鐢婚潰涓儴鎸′綇瀛楀箷锛涘眳涓粛鍙敤杈冨鍖哄煙
            const hMaxW = (pos === 'left' || pos === 'right')
                ? 'min(36vw, 340px)'
                : 'min(72vw, 560px)';
            extraCSS = `
                ${hAlign}
                ${vAlign}
                white-space: pre-wrap !important;
                width: auto !important;
                box-sizing: border-box !important;
                max-width: ${hMaxW} !important;
                padding: 8px 16px !important;
                letter-spacing: 2px !important;
                margin-left: 0 !important;
                margin-right: 0 !important;
                overflow: visible !important;
                text-overflow: clip !important;
                word-break: keep-all !important;
                overflow-wrap: break-word !important;
                hyphens: none !important;
                max-height: none !important;
            `;
        }

        // v6.8.35锛歒ouTube 闄嶄綆鍙犲眰锛岄伩鍏嶇洊浣忓畼鏂?CC锛?ytp-caption-window-container锛?        const isYt = /youtube\.com$|youtu\.be$/i.test(location.hostname);
        const baseZ = isYt
            ? (isFS ? 90 : 45)
            : (isFS ? 2147483647 : 99998);

        // 绔栨帓锛氬乏/鍙宠创杈癸紝灞呬腑鍒欐按骞冲眳涓紱楂樹綅缃敤 bottom 閿氬畾銆?        // v6.7.8锛氱珫鎺掍篃鍚?offsetXPx銆?        let sidePin;
        if (isVertical) {
            const nearBottom = oy >= 85;
            if (pos === 'center') {
                if (nearBottom) {
                    sidePin = `left: calc(50% + ${oxPx}px) !important;
            right: auto !important;
            top: auto !important;
            bottom: ${-oyPx}px !important;
            transform: translateX(-50%) !important;`;
                } else {
                    sidePin = `left: calc(50% + ${oxPx}px) !important;
            right: auto !important;
            top: calc(${oy}% + ${oyPx}px) !important;
            bottom: auto !important;
            transform: translate(-50%, -50%) !important;`;
                }
            } else if (pos === 'right') {
                const sideMargin = `calc(${safeRight} + ${-oxPx}px)`;
                if (nearBottom) {
                    sidePin = `right: 0 !important;
            left: auto !important;
            top: auto !important;
            bottom: ${-oyPx}px !important;
            transform: none !important;
            margin-right: ${sideMargin};`;
                } else {
                    sidePin = `right: 0 !important;
            left: auto !important;
            top: calc(${oy}% + ${oyPx}px) !important;
            bottom: auto !important;
            transform: translateY(-50%) !important;
            margin-right: ${sideMargin};`;
                }
            } else {
                const sideMargin = `calc(${safeLeft} + ${oxPx}px)`;
                if (nearBottom) {
                    sidePin = `left: 0 !important;
            right: auto !important;
            top: auto !important;
            bottom: ${-oyPx}px !important;
            transform: none !important;
            margin-left: ${sideMargin};`;
                } else {
                    sidePin = `left: 0 !important;
            right: auto !important;
            top: calc(${oy}% + ${oyPx}px) !important;
            bottom: auto !important;
            transform: translateY(-50%) !important;
            margin-left: ${sideMargin};`;
                }
            }
        } else {
            sidePin = `left: 50% !important; right: auto !important;`;
        }

        titleEl.style.cssText = `
            position: fixed !important;
            ${sidePin}
            width: ${isVertical ? 'fit-content' : 'auto'};
            box-sizing: border-box !important;
            max-width: ${isVertical ? '78vw' : ((pos === 'left' || pos === 'right') ? 'min(36vw, 340px)' : 'min(72vw, 560px)')};
            writing-mode: ${isVertical ? (config.verticalDir === 'rl' ? 'vertical-rl' : 'vertical-lr') : 'horizontal-tb'} !important;
            text-orientation: ${(isVertical && !config.uprightDigits) ? 'mixed' : 'upright'} !important;
            font-size: ${fs}px !important;
            line-height: ${isVertical ? fs + (Number(config.columnGap) || 0) : Math.round(fs * 1.35)}px;
            font-weight: ${config.fontWeight} !important;
            color: ${config.color} !important;
            background: ${bgStyle} !important;
            padding: ${isVertical ? '20px 8px' : '8px 16px'} !important;
            border-radius: ${!isVertical || pos === 'center'
                ? '999px'
                : (pos === 'left' ? '0 12px 12px 0' : '12px 0 0 12px')} !important;
            pointer-events: ${interactive ? 'auto' : 'none'};
            z-index: ${baseZ} !important;
            letter-spacing: ${isVertical ? (latinMode ? 4 : 6) : 2}px;
            ${isVertical && latinMode ? `min-width: ${fs + 10}px;` : ''}
            white-space: ${isVertical ? (verticalAutoWrap ? 'pre-wrap' : 'pre') : 'pre-wrap'}; /* 鑷姩/鍗曞垪鍏佽鑷姩鎶樺垪锛涘浐瀹氬鍒楃敤 pre */
            ${isVertical ? (latinMode ? 'overflow-wrap: break-word; word-break: keep-all; line-break: strict;' : 'overflow-wrap: anywhere; word-break: normal; line-break: normal;') : ''} /* v6.8.30锛氭媺涓佷笉鎷嗚瘝 */
            text-shadow: ${theme.textShadow} !important;
            font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
            transition: opacity 0.55s ease, writing-mode 0.45s ease, letter-spacing 0.45s ease, padding 0.45s ease, max-width 0.45s ease, border-radius 0.45s ease;
            display: ${visible ? (layoutColsMode ? 'flex' : 'block') : 'none'};
            ${layoutColsMode ? `flex-direction:column !important; align-items:flex-start !important; gap:${Math.max(0, Number(config.columnGap) || 0)}px !important;` : ''}
            opacity: ${paintOpacity};
            max-height: ${maxHeightCSS};
            overflow: ${isVertical ? 'visible' : 'hidden'};
            ${extraCSS}
        `;

        // 鍏ㄥ睆鏃?overlay 蹇呴』寰呭湪 fullscreenElement 鍐呴儴锛坱op layer锛夛紝
        // 閫€鍑哄叏灞忓啀鑷姩鎼洖 body 鈥斺€?鏃х増閽夋鍦?body 鏄湰娆?bug 鐨勬牴鍥犮€?        mountOverlays();
        // YouTube 瀹樻柟 CC锛氭姮楂樺瓧骞曠獥锛岄伩鍏嶈鏈剼鏈爣棰樻尅浣忥紙鏈剼鏈笉鍋氶粦杈硅鍒囷級
        try {
            if (isYt) {
                document.querySelectorAll('.ytp-caption-window-container, .caption-window, .ytp-caption-window').forEach((el) => {
                    el.style.setProperty('z-index', '100', 'important');
                    el.style.setProperty('pointer-events', 'none', 'important');
                });
            }
        } catch (e) {}

        // transform / filter 绁栧厛浼氳 position:fixed 澶辨晥锛涚埍濂囪壓鎾斁鍣ㄥ鍣ㄤ竴鑸共鍑€锛?        // 杩欓噷鍙仛鍏滃簳锛氬彂鐜板涓诲甫 transform 鏃舵敼鐢?absolute 璐村涓诲畾浣嶃€?        const host = titleEl.parentElement;
        const hostHasTransform = host && host !== document.body &&
            host !== document.documentElement &&
            /matrix|translate|rotate|scale/i.test(getComputedStyle(host).transform || 'none');
        if (hostHasTransform && isVertical) {
            titleEl.style.position = 'absolute';
        } else {
            titleEl.style.position = 'fixed';
        }

        if (isVertical) {
            clampVerticalTitleTop(fs);
        } else {
            delete titleEl.dataset.epTopClamped;
            fitHorizontalTitle(fs);
        }
    }

    // v6.8.51锛氭í鎺掑埌琛屾暟涓婇檺鍚庝笉鍐嶅線涓嬪爢琛岋紝閫愭锛堟瘡娆?1px锛屾渶浣?10px锛夌缉灏忓瓧鍙凤紝
    // 鐩村埌鏁存潯鏍囬锛堝惈闆嗘暟锛夊畬鏁磋惤鍦ㄨ鍙ｅ唴锛屼笉鍐嶈瑁佹帀鎴栧帇鍒版挱鏀炬潯浠ュ銆?    function fitHorizontalTitle(fs) {
        if (!titleEl) return;
        const vh = window.innerHeight || document.documentElement.clientHeight || 0;
        if (!vh) return;
        const oy = Math.max(0, Math.min(100, Number(config.offsetY) || 50));
        const nearBottom = oy >= 78;
        const base = Math.round(fs);
        let cur = base;
        const minFs = 10;
        for (let i = 0; i < 80; i++) {
            const r = titleEl.getBoundingClientRect();
            if (!r.height) break;
            const overBottom = !nearBottom && r.bottom > vh - 4;
            const overTop = nearBottom && r.top < 4;
            if ((!overBottom && !overTop) || cur <= minFs) break;
            cur -= 1;
            titleEl.style.setProperty('font-size', cur + 'px', 'important');
            titleEl.style.setProperty('line-height', Math.round(cur * 1.35) + 'px', 'important');
        }
        if (cur !== base) {
            currentTitleFs = cur;
            applyEpisodeFontSize();
        }
    }

    function playEntranceAnimation() {
        if (!titleEl) return;
        // 鐬椂鏍囪锛氭棦鏂逛究澶栭儴鏍峰紡閽╁瓙锛屼篃璁╄嚜鍔ㄥ寲娴嬭瘯鑳界ǔ瀹氭柇瑷€鍔ㄧ敾纭疄閲嶆挱杩?        titleEl.dataset.epFlash = '1';
        setTimeout(() => { if (titleEl) delete titleEl.dataset.epFlash; }, 700);
        titleEl.style.transition = 'none';
        titleEl.style.opacity = '0';
        const posAnim = config.position === 'right' ? 'right'
            : config.position === 'center' ? 'center' : 'left';
        const slide = posAnim === 'right' ? '20px' : posAnim === 'left' ? '-20px' : '0px';
        const oyAnim = Math.max(0, Math.min(100, Number(config.offsetY) || 50));
        const nearBottomAnim = oyAnim >= 85;
        // 鏍规嵁鏈€缁堝畾浣嶈繕鍘熷姩鐢荤粨鏉熸椂鐨?transform锛岄伩鍏嶆妸璐磋竟/灞呬腑浣嶇疆鎷夊亸
        let endTransform = 'none';
        if (config.layout === 'vertical') {
            const topClamped = titleEl.dataset.epTopClamped === '1';
            if (posAnim === 'center') {
                endTransform = (topClamped || nearBottomAnim) ? 'translateX(-50%)' : 'translate(-50%, -50%)';
            } else {
                endTransform = (topClamped || nearBottomAnim) ? 'none' : 'translateY(-50%)';
            }
        } else {
            // 妯帓锛氬眳涓墠鏈?translateX(-50%)锛岄潬杈逛负 none
            endTransform = posAnim === 'center' ? 'translateX(-50%)' : 'none';
        }
        const startExtra = posAnim === 'center'
            ? (config.layout === 'vertical' ? ' translateY(12px)' : ' translateY(12px)')
            : ` translateX(${slide})`;
        titleEl.style.transform = endTransform === 'none'
            ? `translateX(${slide})`
            : `${endTransform}${startExtra}`;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                titleEl.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
                titleEl.style.opacity = '1';
                titleEl.style.transform = endTransform;
            });
        });
    }

    // ============ 鍓ч泦淇℃伅璇嗗埆锛坴4.6锛氭寜鐪熷疄 DOM 閲嶅啓锛?============
    // v4.6 鐢ㄦ棤澶存祻瑙堝櫒鎶撲簡鐖卞鑹虹湡瀹炴挱鏀鹃〉锛岀粨璁烘帹缈讳簡杩囧幓鍑犺疆鐨勫亣璁撅細
    //   1) 鐖卞鑹虹被鍚嶆槸 CSS Module 鍝堝笇锛坵ebHead_title__Sm9Li / superAlbumEpisodes_contentWrapper__WnANS锛夛紝
    //      涔嬪墠鍐欑殑 .widget-title-line h1 涔嬬被鏍规湰涓嶅瓨鍦紝class 瀛愪覆閫夋嫨鍣ㄨ繕鍥犲ぇ灏忓啓鍏ㄩ儴澶遍厤锛?    //   2) 闆嗘暟涓嶅彧鍦?document.title锛屾挱鏀惧櫒涓婃柟 .webHead_title 閲屽啓鐫€銆屽鏃ョ殑鏄熸槦 绗?鏈?绱犱汉澶鈥︺€嶏紝
    //      杩欎竴澶勬洿鏂版渶鍙婃椂锛屼笖缁艰壓鏄€屾湡銆嶄笉鏄€岄泦銆嶏紱
    //   3) 鏈熸暟鍙兘鏄?8 浣嶆棩鏈熷彿锛堢20240303鏈燂級锛屾棫姝ｅ垯 \d{1,4} 鐩存帴澶遍厤 鈫?杩欏氨鏄€岃瘑鍒笉鍒伴泦鏁般€嶇殑涓诲洜锛?    //   4) 椤甸潰涓婃湁鐑悳姒?1-6銆佺孩鍖呭€掕鏃?00/29/58 杩欑被銆岀湅鐫€鍍忛€夐泦銆嶇殑鏁板瓧鍒楄〃锛屽繀椤婚伩寮€銆?    const SITE_TITLE_SELECTORS = {
        iqiyi: [
            '[class*="webHead_title" i]', '[class*="webLongHead" i]',
            '[class*="videoListItem_title" i]', '[class*="main-title" i]',
            '[class*="video-title" i]', '[class*="title" i] h1', 'h1',
        ],
        // 鐖卞鑹哄浗闄呯珯 iq.com锛?intl-play-title锛堝墽鍚?Episode N锛夛紝document.title 鍚?Episode N 鈥?iQIYI | iQ.com
        iq: [
            '.intl-play-title', '[class*="intl-play-title" i]',
            '[class*="play-title" i]', '[class*="PlayTitle" i]',
            '[class*="episode-title" i]', '[class*="EpisodeTitle" i]',
            '[class*="album-title" i]', '[class*="AlbumTitle" i]',
            '[class*="video-title" i]', '[class*="main-title" i]',
            '[class*="title" i] h1', 'h1',
        ],
        qq: [
            '.player-play-title', '[class*="player-play-title" i]', '[class*="play-title" i]',
            '[class*="title_text" i]', '[class*="title-label" i] h2',
            '[class*="title" i] h1', '[class*="title" i] h2', 'h1',
        ],
        youku: ['[class*="title-doc" i] h1', '[class*="video-title" i] h1', '[class*="title" i] h1', 'h1'],
        bilibili: [
            '[class*="mediaTitle" i]', '[class*="mediainfo_mediaTitle" i]',
            '.mediainfo_mediaTitle', '.media-title',
            '#viewbox_report h1', '.video-title', '.v-title', '.tit',
            '[class*="video-title" i]', '[class*="title" i] h1', 'h1',
        ],
        mgtv: ['[class*="info-title" i] h1', '[class*="title" i] h1', 'h1'],
        youtube: [
            'h1.ytd-watch-metadata yt-formatted-string',
            'ytd-watch-metadata h1 yt-formatted-string',
            '#title h1 yt-formatted-string',
            'ytd-watch-metadata h1',
            'h1.ytd-video-primary-info-renderer',
            'yt-formatted-string.ytd-watch-metadata',
            '#above-the-fold #title h1',
            '#title h1',
            'h1.slim-video-information-title',
            '.slim-video-information-title',
            '[class*="slim-video-information-title" i]',
            'h1 yt-formatted-string',
            'h1',
        ],
        // OnDemandChina锛氱湡瀹炲墽鍚嶅湪 FullScreen__Episode__title / EpisodeDetail__title锛堛€屽墽鍚?- 绗琋闆嗐€嶏級锛?        // 椤甸潰鍙︽湁鏃犻殰纰?h1銆岃鐪嬪墽闆嗐€嶅拰閿欒鐨?JSON-LD name=銆岀N闆嗐€嶏紝閫氱敤閫夋嫨鍣ㄤ細鍏堝懡涓崰浣嶆枃妗堝鑷村彧鍓╅泦鏁般€?        ondemandchina: [
            'h1.FullScreen__Episode__title', 'h2.EpisodeDetail__title',
            '[class*="FullScreen__Episode__title" i]', '[class*="EpisodeDetail__title" i]',
            '[class*="Episode__title" i]', '[class*="ProgramDetail" i] h1', '[class*="ProgramDetail" i] h2',
            '[class*="titleAndMeta" i] h1', '[class*="titleAndMeta" i] h2',
            'h1:not(.screen-reader-text)', 'h2:not(.screen-reader-text)',
        ],
        // 閰锋挱 kubb.tv / m.kubb.tv锛氭挱鏀惧櫒鏍囬鍖?.player-title / .player-title-bar锛堛€屽鍠滀竴瀹朵汉01銆嶏級锛?        // document.title 褰㈠銆屽鍠滀竴瀹朵汉-01-鍏嶈垂鍦ㄧ嚎瑙傜湅-閰锋挱銆?        kubb: [
            '.player-title', '.player-title-bar',
            '[class*="player-title" i]', '[class*="player-title-bar" i]',
            '.title-text', '[class*="video-title" i]', 'h1',
        ],
        // v6.0 鍏ㄧ珯閫氱敤锛氭湭鐭ョ珯鐐规病鏈変笓灞為€夋嫨鍣紝鐢ㄤ竴缁勨€滄挱鏀鹃〉甯歌鈥濈殑瀹芥硾閫夋嫨鍣ㄥ厹搴曘€?        // 璇激鐢?isJunkSource / cleanTitle 鐨勫櫔闊宠繃婊ゆ敹浣忥紱瀹屽叏璇嗗埆涓嶅埌灏辨暣鍧楅殣钘忥紝涓嶇暀绌烘銆?        generic: [
            // MacCMS / 娴疯灪绛夊父瑙佹挱鏀鹃〉鏍囬
            '.MacPlayer .title', '#play_title', '.player-title-bar', '.hl-player-title',
            '.hl-ma-title', '.myui-player__title', '.stui-player__title',
            '[class*="player__title" i]', '[class*="player-title" i]',
            // 閫氱敤
            '[itemprop="name"]', '[class*="video-title" i]', '[class*="videotitle" i]',
            '[class*="media-title" i]', '[class*="movie-title" i]',
            '[class*="ProgramDetail" i] h2', '.ProgramDetail__titleAndMeta h2',
            '.video-title', '.player-title', '.title h1', '[class*="title" i] h1',
            'h1', '[class*="title" i] h2',
        ],
    };

    function pickSiteKey() {
        const h = location.hostname;
        if (/iqiyi\.com/.test(h)) return 'iqiyi';
        if (/(^|\.)iq\.com$/i.test(h)) return 'iq';
        if (/v\.qq\.com/.test(h)) return 'qq';
        if (/youku\.com/.test(h)) return 'youku';
        if (/bilibili\.com/.test(h)) return 'bilibili';
        if (/mgtv\.com/.test(h)) return 'mgtv';
        if (/(^|\.)youtube\.com$|(^|\.)youtu\.be$/.test(h)) return 'youtube';
        if (/ondemandchina\.com$/i.test(h)) return 'ondemandchina';
        if (/(^|\.)kubb\.tv$/i.test(h)) return 'kubb';
        return 'generic';
    }

    // 绔欑偣鍚嶅熬宸?/ 娈靛唴鍣煶 / 鏁存鍏冧俊鎭?    const SITE_TAIL_RE = /[-鈥攟_]\s*[^-鈥攟_]{0,28}(鐖卞鑹簗iqiyi|鑵捐瑙嗛|v\.qq|浼橀叿|youku|鍝斿摡鍝斿摡|bilibili|bili|鑺掓灉\s*TV|mgtv|鎼滅嫄瑙嗛|涔愯|YouTube|Netflix|NETFLIX|Anime-Complete|HDOfficial|OnDemandChina|ODC褰辫|鐖卞９甯唡iyf\.tv|閰锋挱|kubb\.tv|鍞愪汉琛楀奖闄trvod|chinatownfilm|szctv|iQIYI|iQ\.com|iq\.com)[^-鈥攟_]{0,24}$/i;
    const NOISE_WORDS = /(鍦ㄧ嚎瑙傜湅|鍏ㄧ綉涓婄嚎|鐑挱涓瓅瀹屾暣鐗坾楂樻竻鐗?|瓒呮竻|钃濆厜|鐙挱|鐙|鍏嶈垂瑙傜湅|棰勫憡鐗?|鑺辩诞|鐗囪姳|4K|HDR|VIP|浼氬憳|Anime-Complete|HDOfficial|VersionWatch\s*Online|Watch\s*Online|Full\s*Episode|鏇村淇℃伅|鏌ョ湅璇︽儏|鏌ョ湅鏇村|鏇村绠€浠媩绠€浠嬭鎯?/gi;
    // 璇︽儏鎸夐挳绫诲櫔澹帮細iq.com 鏍囬鍖轰細鎶娿€屾洿澶氫俊鎭?/ 鏌ョ湅璇︽儏銆嶆寜閽枃瀛椾竴骞舵嫾杩?textContent銆?    // 涓枃璇嶄笉鑳藉姞 \b锛堜腑鏂囦笌绌烘牸涔嬮棿鏃?\w/\W 杈圭晫锛孿b 浼氳鏁存澶遍厤锛夛紝鐩存帴鎸夎瘝闈㈠叏灞€鍓ョ銆?    const INFO_BTN_RE = /(鏇村淇℃伅|鏌ョ湅璇︽儏|鏌ョ湅鏇村|鏇村绠€浠媩绠€浠嬭鎯厊璇︽儏绠€浠媩more\s+info|more\s+details|see\s+more|view\s+more)/gi;
    const NOISE_SEG_EXACT = /^(鐖卞鑹簗iqiyi|鑵捐瑙嗛|v\.qq|浼橀叿|youku|鍝斿摡鍝斿摡|bilibili|bili|鑺掓灉\s*tv|mgtv|鎼滅嫄瑙嗛|涔愯|youtube|netflix|ondemandchina|鐖卞９甯唡閰锋挱|kubb|iq|iq.com|iqiyi|iQIYI|鍞愪汉琛楀奖闄trvod|szctv|鍦ㄧ嚎瑙傜湅|鍦ㄧ嚎鎾斁|鍏ㄩ泦|瀹屾暣鐗坾楂樻竻鐗?|瓒呮竻|钃濆厜|鐙挱|鐙|鍏嶈垂瑙傜湅|鍏嶈垂鍦ㄧ嚎瑙傜湅|鎵嬫満瑙傜湅|鐢佃鍓鐢佃杩炵画鍓缃戠粶鍓鍓у満|鍔ㄦ极|缁艰壓|缁艰壓鑺傜洰|缁艰壓鍓у満|绾綍鐗噟鐢靛奖|棰勫憡|鑺辩诞|鐗囪姳|4k|hdr|vip|浼氬憳|楂樻竻瀹屾暣鐗堣棰戝湪绾胯鐪媩瀹屾暣鐗堣棰戝湪绾胯鐪媩楂樻竻姝ｇ増瑙嗛鍦ㄧ嚎瑙傜湅|楂樻竻鍏嶈垂鍦ㄧ嚎瑙傜湅|鏇村淇℃伅|鏌ョ湅璇︽儏|more\s+info)$/i;
    const NOISE_SEG_SUB = /(鍦ㄧ嚎瑙傜湅|鍦ㄧ嚎鎾斁|瀹屾暣鐗坾楂樻竻瀹屾暣鐗坾楂樻竻姝ｇ増|楂樻竻鍏嶈垂|楂樻竻|瓒呮竻|钃濆厜|鐙挱|鐙|鍏嶈垂瑙傜湅|鍏嶈垂鍦ㄧ嚎瑙傜湅|鎵嬫満瑙傜湅|鐢佃鍓鐢佃杩炵画鍓缁艰壓(鑺傜洰)?|鍔ㄦ极|绾綍鐗噟鑺辩诞|棰勫憡|鐗囪姳|鍓у満|鍏ㄩ泦|濂楄|瑙嗛鍦ㄧ嚎瑙傜湅)$/i;

    function isNoiseSeg(s) {
        return NOISE_SEG_EXACT.test(s) || NOISE_SEG_SUB.test(s);
    }

    // 鍙栨爣棰樺厓绱犳枃鏈椂鍓旈櫎鎸夐挳/绠€浠?璇︽儏绛夊櫔澹板瓙鑺傜偣锛岄伩鍏?textContent 鎶娿€屾洿澶氫俊鎭€嶆寜閽嫾杩涘墽鍚?    function titleTextWithoutNoise(el) {
        if (!el) return '';
        try {
            const clone = el.cloneNode(true);
            clone.querySelectorAll(
                'button, a, [class*="info" i], [class*="more" i], [class*="detail" i], [class*="synopsis" i]'
            ).forEach((n) => n.remove());
            return String(clone.textContent || '').replace(/\s+/g, ' ').trim();
        } catch (e) {
            return String(el.textContent || '').replace(/\s+/g, ' ').trim();
        }
    }

    // 鎾斁鏃堕暱灏惧反锛堢媯椋欑1闆?2绉?/ 榛戜簹褰?鍒嗛挓 / 鑵捐銆岀01闆?5:18銆嶏級
    const RUNTIME_TAIL_RE = /(?:\d+\s*(?:鍒嗛挓|绉掗挓|绉抾灏忔椂)|\d{1,2}:\d{2}(?::\d{2})?)\s*$/;

    function cleanTitle(raw) {
        const original = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!original) return '';
        const flat = original.replace(/[銆娿€媇/g, '');
        // 闆嗘暟鍙兘鍦ㄤ腑娈碉紙澶忔棩鐨勬槦鏄?绗?鏈?绱犱汉澶鈥︼級锛屼篃鍙兘鍦ㄥ紑澶达紙绗?闆嗐€婇粦浜氬綋銆嬶級銆?        // 鍙栥€岄泦鏁颁袱渚ф洿骞插噣鐨勯偅涓€娈点€嶏細浼樺厛闆嗘暟涔嬪墠锛屼负绌哄垯鍙栭泦鏁颁箣鍚庛€?        // 鏃у啓娉曟槸 split 涔嬪悗鏃犺剳鍙栫涓€娈碉紝閬囧埌銆岀1闆嗐€婇粦浜氬綋銆嬨€嶄細寰楀埌绌轰覆锛?        // 鍐嶅洖閫€鏁存锛岀粨鏋滄妸銆岀1闆嗐€嶅張褰撴垚鍓у悕鏄剧ず鍑烘潵銆?        // 鍏堝墺灏鹃儴鏃堕暱锛岄伩鍏嶃€岀01闆?5:18銆嶅共鎵伴泦鏁板垏鍒?        const noRuntime = flat.replace(RUNTIME_TAIL_RE, '').trim() || flat;
        const parts = noRuntime.split(/绗琝s*\d{1,8}\s*[闆嗚瘽鏈熺珷]/);
        let base = parts.length > 1
            ? (parts[0].trim() || parts.slice(1).join('').trim() || noRuntime)
            : noRuntime;
        // 鑵捐甯歌銆岄噸鐢熷瘑鐮乢01_鐢佃鍓鈥︺€嶏細鍘绘帀绾暟瀛楅泦鏁版
        base = base.replace(/(?:^|[_\-鈥攟\s])0*\d{1,3}(?=[_\-鈥攟\s]|$)/g, ' ').replace(/\s+/g, ' ').trim() || base;
        base = base.replace(SITE_TAIL_RE, '');
        // 璇︽儏鎸夐挳绫诲櫔澹帮紙鏇村淇℃伅 / 鏌ョ湅璇︽儏锛夊彲鑳界暀鍦ㄤ腑娈垫垨灏惧反锛屽厹搴曡矾寰勪篃缁熶竴鍓ヤ竴娆?        base = base.replace(INFO_BTN_RE, ' ').replace(/\s+/g, ' ').trim() || base;
        // 绔欑偣鍝佺墝灏惧反锛圷ouTube / 鐖卞９甯?/ 閰锋挱 / OnDemandChina / 鍞愪汉琛椻€︼級
        base = base.replace(/\s*[-鈥攟_]\s*(YouTube|Netflix|NETFLIX|bilibili|Bilibili|OnDemandChina|鐖卞９甯唡閰锋挱|鍞愪汉琛楀奖闄iyf\.tv|kubb\.tv|iQIYI|iQ\.com|iq\.com)\s*$/i, '').trim();
        base = base.replace(/\s*[-鈥撯€攟]\s*iQIYI\s*[|锝淽?\s*iQ\.com\s*$/i, '').trim();
        base = base.replace(/^Watch\s+the\s+latest\s+/i, '').replace(/\s+online\s+with\s+.*$/i, '').trim() || base;
        // 銆屽墽鍚?28-鍏嶈垂鍦ㄧ嚎瑙傜湅銆嶄腑闂寸殑瑁搁泦鏁版锛坕yf / kubb / 閮ㄥ垎 MacCMS 鏍囬锛?        base = base.replace(/(?:^|[-鈥攟_\s])0*\d{1,3}(?=[-鈥攟_\s](?:鍏嶈垂|鍦ㄧ嚎|楂樻竻|姝ｇ墖|鍏ㄩ泦|鏇存柊|閰锋挱|$))/g, ' ').replace(/\s+/g, ' ').trim() || base;
        // 閰锋挱鎾斁鍣ㄦ爣棰樸€屽鍠滀竴瀹朵汉01銆嶏細涓枃鍓у悕鍚庣揣璐翠袱浣嶉泦鏁?        base = base.replace(/([\u4e00-\u9fff]{2,})0*(\d{1,3})\s*$/, '$1');
        // 鏍囬甯歌銆屽墽鍚?绫诲瀷璇?绗琋闆嗐€嶏紝鍒囨帀闆嗘暟鍚庣被鍨嬭瘝浼氱矘鍦ㄥ墽鍚嶅熬宸翠笂
        base = base.replace(/(鐢佃杩炵画鍓鐢佃鍓缃戠粶鍓缁艰壓(鑺傜洰)?|鍔ㄦ极|鍔ㄧ敾鐗?|绾綍鐗噟鐢靛奖|鐭墽)$/,'').trim() || base;
        // 鍘绘帀鏍囬閲屽凡鍙瘑鍒殑鑻辨枃闆嗘暟鏍囪锛岄伩鍏嶄笌闆嗘暟鍒楅噸澶?        base = base.replace(/\bS\s*\d{1,2}\s*[Eex]\s*\d{1,3}\b/ig, ' ')
                   .replace(/\b(?:Episodes?|Ep)\.?\s*\d{1,4}\b/ig, ' ')
                   .replace(/\s+/g, ' ').trim() || base;
        const segs = base.split(/[-鈥攟_]/).map(s => s.trim()).filter(Boolean);
        while (segs.length > 1 && isNoiseSeg(segs[segs.length - 1])) segs.pop();
        // B绔欒嫳鏂囪矾寰勩€屼腑鏂囧悕-Anime-Complete series-鈥︺€嶏細浼樺厛淇濈暀涓枃娈?        if (segs.length > 1) {
            const zh = segs.find(s => /[\u4e00-\u9fff]{2,}/.test(s));
            if (zh && segs.some(s => /anime|complete|official|version|watch|online|series|hd/i.test(s))) {
                segs.length = 0;
                segs.push(zh);
            }
        }
        const candidates = [
            segs.join('-').replace(NOISE_WORDS, '').replace(RUNTIME_TAIL_RE, '').replace(/(\D)[\s\-]*\d{1,3}$/, '$1'),
            base.replace(NOISE_WORDS, '').replace(RUNTIME_TAIL_RE, ''),
            original,
        ];
        for (const c of candidates) {
            const t = c.trim();
            if (t.length >= 2) return t;
        }
        return '';
    }

    // 绔欑偣绾у厹搴曟爣棰橈細鎾斁椤佃繕娌℃覆鏌撳嚭鐗囧悕鏃讹紝document.title 浼氭槸銆岀埍濂囪壓-鍦ㄧ嚎瑙嗛缃戠珯-娴烽噺姝ｇ増鈥︺€?    // 杩欑闂ㄦ埛鏍囬锛岀粷涓嶈兘褰撳墽鍚嶆樉绀猴紙鐪熷疄绔埌绔窇鍑烘潵杩囪繖涓瑧璇濓級銆?    // 鍙垪闂ㄦ埛寮忓厹搴曟爣棰樼殑鐗瑰緛璇嶏紝瀹佺獎鍕垮锛氭甯哥墖鍚嶉噷鍑虹幇鐨勨€滃湪绾胯鐪嬧€濈瓑涓嶈兘璇垽
    const GENERIC_TITLE_RE = /(鍦ㄧ嚎瑙嗛缃戠珯|娴烽噺姝ｇ増|瀹樼綉棣栭〉|鍏嶈垂鍦ㄧ嚎瑙傜湅瑙嗛|棰嗗厛鐨勮棰戝钩鍙皘寮瑰箷瑙嗛缃戠珯|濂藉墽鐪嬩笉瀹寍銇ゃ儹 骞叉澂)/;
    // 鎾斁椤垫棤闅滅/楠ㄦ灦鍗犱綅锛岀粷涓嶈兘褰撳墽鍚嶏紙ODC 鐨?h1.screen-reader-text銆岃鐪嬪墽闆嗐€嶆槸鍏稿瀷锛?    const PLACEHOLDER_TITLE_RE = /^(瑙傜湅鍓ч泦|瑙傜湅褰辩墖|瑙傜湅瑙嗛|鎾斁椤祙鍓ч泦璇︽儏|褰辩墖璇︽儏|瑙嗛璇︽儏|Watch\s*(Episode|Movie|Now|Video)?|Episode\s*Detail|Loading\.?\.?\.?)$/i;
    const BARE_SITE_NAMES = new Set(['鐖卞鑹?, 'iqiyi', '鑵捐瑙嗛', 'v.qq', '浼橀叿', 'youku', '鎼滅嫄瑙嗛',
        '鍝斿摡鍝斿摡', 'bilibili', 'bili', '鑺掓灉tv', 'mgtv', 'netflix', 'youtube', 'ondemandchina', 'odc褰辫', 'odc',
        '閰锋挱', 'kubb', 'kubb.tv', 'iq', 'iq.com', 'iqiyi', 'iqiyi.com']);

    function isJunkSource(text) {
        const t = String(text || '').replace(/\s+/g, ' ').trim();
        if (!t) return true;
        if (GENERIC_TITLE_RE.test(t)) return true;
        if (PLACEHOLDER_TITLE_RE.test(t)) return true;
        const low = t.toLowerCase();
        if (BARE_SITE_NAMES.has(low)) return true;
        const cleaned = cleanTitle(t).toLowerCase();
        return cleaned.length < 2 || BARE_SITE_NAMES.has(cleaned) || PLACEHOLDER_TITLE_RE.test(cleaned);
    }

    function isPureEpisodeLike(txt) {
        return /^(绗琝s*\d{1,8}\s*[闆嗚瘽鏈焆|P?\d{1,4})$/i.test(String(txt || '').trim());
    }

    // 鎾斁鍣ㄦ爣棰樺尯鍘熸枃锛堝墽鍚嶅拰闆嗘暟甯稿父鍐欏湪鍚屼竴琛岋級
    function readHeadTexts() {
        const sels = SITE_TITLE_SELECTORS[pickSiteKey()] || [];
        const out = [];
        for (const sel of sels) {
            let nodes = [];
            try { nodes = Array.from(document.querySelectorAll(sel)).slice(0, 6); } catch (e) { continue; }
            for (const el of nodes) {
                // 璺宠繃鏃犻殰纰?瑙嗚闅愯棌鍗犱綅锛岄伩鍏?ODC銆岃鐪嬪墽闆嗐€嶄箣绫绘姠鍗犲墽鍚?                try {
                    const cls = String(el.className || '');
                    if (/screen-reader|sr-only|visually-hidden|aria-hidden/i.test(cls)) continue;
                    if (el.getAttribute('aria-hidden') === 'true') continue;
                } catch (e) {}
                const t = String(el.textContent || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
                if (t && t.length <= 160 && !isJunkSource(t) && out.indexOf(t) < 0) out.push(t);
            }
        }
        const og = document.querySelector('meta[property="og:title"], meta[name="twitter:title"]');
        if (og) {
            const t = String(og.getAttribute('content') || '').trim();
            if (t && t.length <= 160 && !isJunkSource(t)) out.push(t);
        }
        return out;
    }

    // v6.0 閫氱敤绔欏厹搴曪細缁撴瀯鍖栨暟鎹紙JSON-LD锛夐噷甯稿甫 name / headline / episodeNumber锛?    // 姣旈〉闈㈡爣棰樺共鍑€锛屾爣棰樺尯璇嗗埆涓嶅埌鏃剁敤瀹冭ˉ銆傛繁搴︿笌鏁伴噺閮藉仛闄愬埗锛岄伩鍏嶅湪澶х珯涓婃壂澶鑴氭湰銆?    // updateTitle 姣?2 绉掕窇涓€娆★紝JSON-LD 娌″繀瑕佸弽澶嶈В鏋愶細8 绉掑唴澶嶇敤涓婃缁撴灉
    const ldCache = { at: 0, info: { name: '', episode: '' } };

    function readJsonLdInfo() {
        if (Date.now() - ldCache.at < 8000) return ldCache.info;
        const out = { name: '', episode: '' };
        let scripts = [];
        try {
            scripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).slice(0, 6);
        } catch (e) {
            ldCache.at = Date.now();
            ldCache.info = out;
            return out;
        }
        for (const s of scripts) {
            let data = null;
            try { data = JSON.parse(s.textContent || 'null'); } catch (e) { continue; }
            const nodes = [];
            const walk = (n, depth) => {
                if (!n || depth > 4 || nodes.length > 60) return;
                if (Array.isArray(n)) { n.forEach(x => walk(x, depth + 1)); return; }
                if (typeof n !== 'object') return;
                nodes.push(n);
                if (n['@graph']) walk(n['@graph'], depth + 1);
                ['itemListElement', 'episode', 'partOfSeries', 'mainEntity', 'itemList'].forEach(k => {
                    if (n[k]) walk(n[k], depth + 1);
                });
            };
            walk(data, 0);
            for (const n of nodes) {
                const nm = String(n.name || n.headline || '').replace(/\s+/g, ' ').trim();
                // ODC 绛夌珯 JSON-LD 鐨?name 甯歌鍐欐垚銆岀1闆嗐€嶏紝涓嶈兘褰撳墽鍚?                if (!out.name && nm.length >= 2 && nm.length <= 60 && !isJunkSource(nm) && !isPureEpisodeLike(nm)) out.name = nm;
                // partOfSeries.name 鎵嶆槸鐪熸鍓у悕
                try {
                    const series = n.partOfSeries;
                    const sn = series && String(series.name || '').replace(/\s+/g, ' ').trim();
                    if (sn && sn.length >= 2 && sn.length <= 60 && !isJunkSource(sn) && !isPureEpisodeLike(sn)) {
                        if (!out.name || isPureEpisodeLike(out.name)) out.name = sn;
                    }
                } catch (e) {}
                const no = n.episodeNumber;
                if (!out.episode && no !== undefined && no !== null && /^\d{1,4}$/.test(String(no).trim())) {
                    const num = parseInt(String(no).trim(), 10);
                    if (num >= 1 && num <= 800) out.episode = `绗?{num}闆哷;
                }
            }
            if (out.name && out.episode) break;
        }
        ldCache.at = Date.now();
        ldCache.info = out;
        return out;
    }

    // 閫夐泦瀹瑰櫒锛欳SS Module 涓嬪ぇ灏忓啓娣风敤锛坰uperAlbumEpisodes / videolist_xxx锛夛紝涓€寰嬪姞 i 蹇界暐澶у皬鍐?    const EPISODE_BOX_SEL = '[class*="episode" i],[class*="anthology" i],[class*="videolist" i],[class*="video-list" i],' +
        '[class*="album" i],[class*="series" i],[class*="catalog" i],[class*="select-list" i],' +
        '[class*="chooselist" i],[class*="choose-list" i],[class*="cap-list" i],[class*="ep-list" i]';
    const ACTIVE_TOKENS = new Set(['active', 'selected', 'current', 'cur', 'playing', 'checked',
        'on', 'now', 'is-active', 'is-play', 'play-on', 'highline', 'highlight', 'playing-now']);

    function hasStateClass(el) {
        if (!el || !el.getAttribute) return false;
        if (el.getAttribute('aria-current')) return true;
        if (el.dataset && (el.dataset.active || el.dataset.current)) return true;
        return String(el.getAttribute('class') || '').split(/\s+/).some(tk => {
            const low = tk.toLowerCase();
            // 鏃㈣璁ょ簿纭?token锛坰elected锛夛紝涔熻璁?CSS Module 褰㈠紡锛坱abMenu_selected__-BAEY銆乸layingIcon_bar__aIMgO锛?            return ACTIVE_TOKENS.has(low) || /(^|[_\-\s])(active|selected|current|playing|checked)([_\-\s]|$)/.test(low);
        });
    }

    // 缁熶竴鐨勯泦鏁版彁鍙栥€俿trict=true 鐢ㄤ簬閫夐泦鍒楄〃椤硅繖绫烩€滄贩鍚堟枃鏈€濓紝鍙鏄庣‘鏍煎紡锛?    // 鐪熷疄绔欑偣韪╄繃鍧戯細缁艰壓閫夐泦椤瑰啓鎴愩€?1-17绗?鏈熲€︺€嶏紝闈炰弗鏍兼ā寮忎細鍏堟妸鏃ユ湡 11-17 閲岀殑
    // 11 鐚滄垚鈥滅11鏈熲€濓紝鎶婃纭粨鏋滃帇鎺夈€?    // v6.8.49锛氭暟瀛楄ˉ闆讹紙1鈫?1锛?鈫?9锛?2鈫?2锛?00鈫?00锛?    const pad2 = (v) => { const n = parseInt(v, 10); return n >= 1 && n <= 9 ? '0' + n : String(n); };

    function extractEpisode(text, unitHint, strict) {
        let t = String(text || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length > 140) return '';
        // 鑵捐鎾斁鍣ㄦ爣棰樺父瑙併€岄噸鐢熷瘑鐮?绗?1闆?5:18銆嶏紝鍏堝幓鎺夊熬閮ㄦ椂闀垮啀鍖归厤
        t = t.replace(RUNTIME_TAIL_RE, '').trim() || t;
        // v6.8.49锛氱N瀛ｇM闆?鏈?浼樺厛锛涘崟鐙殑瀛ｅ彿
        let m = t.match(/绗琝s*(\d{1,3})\s*瀛s*绗琝s*(\d{1,4})\s*([闆嗚瘽鏈熺珷])?/);
        if (m) return `绗?{m[1]}瀛ｇ${m[2]}${m[3] || '闆?}`;
        m = t.match(/绗琝s*(\d{1,3})\s*瀛??!\s*绗?/);
        if (m && !/绗琝s*\d+\s*[闆嗚瘽鏈熺珷]/.test(t)) return `绗?{m[1]}瀛;
        m = t.match(/绗琝s*(\d{1,8})\s*([闆嗚瘽鏈熺珷])/);
        if (m) return `绗?{m[1]}${m[2]}`;
        // iyf / kubb / 閮ㄥ垎绔欐爣棰橈細銆屽墽鍚?28-鍏嶈垂鍦ㄧ嚎瑙傜湅銆嶆垨銆屽墽鍚?28銆?        m = t.match(/(?:^|[-鈥攟_\s])0*(\d{1,3})(?=[-鈥攟_\s](?:鍏嶈垂|鍦ㄧ嚎|楂樻竻|姝ｇ墖|鍏ㄩ泦|鏇存柊|鐖卞９甯唡閰锋挱|$))/);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 800) return `绗?{n}${unitHint || '闆?}`;
        }
        // 閰锋挱鎾斁鍣ㄦ爣棰樸€屽鍠滀竴瀹朵汉01銆嶏細涓枃鍓у悕鍚庣揣璐翠袱浣?涓変綅闆嗘暟
        m = t.match(/[\u4e00-\u9fff]{2,}0*(\d{1,3})\s*$/);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 800) return `绗?{n}${unitHint || '闆?}`;
        }
        m = t.match(/绗琝s*(\d{1,8})(?![\d])/);
        if (m) return `绗?{m[1]}${unitHint || '闆?}`;
        // 鑻辨枃绔欏父瑙侊細Episode 12 / Ep. 3 / EP 07 / S01E05 / S1E2
        m = t.match(/\b(?:Episode|Episodes?)\s*[.#:\-]?\s*(\d{1,4})\b/i);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 800) return `绗?{n}${unitHint || '闆?}`;
        }
        m = t.match(/\b(?:EP|Ep|ep)\.?\s*(\d{1,4})\b/i);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 800) return `EP ${pad2(n)}`;
        }
        m = t.match(/\bS\s*(\d{1,2})\s*[Eex]\s*(\d{1,3})\b/i);
        if (m) {
            const se = parseInt(m[1], 10);
            const n = parseInt(m[2], 10);
            if (n >= 1 && n <= 800) return `S${pad2(se)}E${pad2(n)}`;
        }
        if (/^\d{1,4}$/.test(t)) {
            const n = parseInt(t, 10);
            return (n >= 1 && n <= 800) ? `绗?{n}${unitHint || '闆?}` : '';
        }
        // 浠ヤ笅鏄€滀粠鏁磋鏍囬閲屾壘瑁哥紪鍙封€濓紙濡?銆婄媯椋欍€?1_鐢佃鍓э級锛屽彧鐢ㄤ簬鏍囬/鏂囨。鏍囬锛?        // 閫夐泦椤逛竴寰嬩笉璧帮紝閬垮厤鎶婃棩鏈熴€佸勾浠姐€佽瘎鍒嗛噷鐨勬暟瀛楀綋闆嗘暟
        if (strict) return '';
        m = t.match(/(?:^|[\s銆?锛夈€慭-_])(\d{1,3})(?=$|[\s_\-鈥攟銆婏紙(銆慮)/);
        if (m) {
            const n = parseInt(m[1], 10);
            if (n >= 1 && n <= 300) return `绗?{n}${unitHint || '闆?}`;
        }
        m = t.match(/\bP\s*(\d{1,4})\b/i);
        if (m) return `P${m[1]}`;
        return '';
    }

    function unitHintOf(text) {
        const m = String(text || '').match(/绗琝s*\d{1,8}\s*([闆嗚瘽鏈焆)/);
        return m ? m[1] : '';
    }

    // 閫夐泦鍒楄〃閲岀殑鈥滃綋鍓嶉泦鈥濄€傞€変腑鎬佸繀椤诲敮涓€鎵嶅彲淇★細鐪熷疄鐖卞鑹烘瘡涓€夐泦椤归兘鎸傜潃
    // tvg-playing-icon 杩欑被瑁呴グ鑺傜偣锛屽椤瑰懡涓鏄庡畠涓嶆槸鈥滄鍦ㄦ挱鏀锯€濇爣璁帮紝姝ゆ椂瀹佸彲涓嶈锛?    // 鎶婂垽鏂缁欐挱鏀惧櫒鏍囬鍖哄拰 document.title銆?    function readDomEpisode(unitHint) {
        const all = Array.from(document.querySelectorAll(EPISODE_BOX_SEL));
        // 鍙椤跺眰瀹瑰櫒锛氬惁鍒欏垪琛ㄩ噷姣忎釜 a/span锛坈lass 閮藉甫 videoListItem_锛変篃浼氭垚涓衡€滃鍣ㄢ€濓紝
        // 鍚勮嚜鍐呴儴鎭板ソ鍙湁涓€涓€変腑鑺傜偣锛屼笂闈㈢殑鍞竴鎬у垽鏂氨琚灦绌轰簡鈥斺€旂湡瀹炵珯鐐规鏄繖鏍风炕杞︾殑銆?        const boxes = all.filter(el => !all.some(o => o !== el && o.contains(el))).slice(0, 6);
        for (const box of boxes) {
            const hits = [];
            const cand = Array.from(box.querySelectorAll('[class],[aria-current]')).slice(0, 400);
            for (const el of cand) {
                if (!hasStateClass(el)) continue;
                const item = (el.matches && el.matches('li,a')) ? el : ((el.closest && el.closest('li,a')) || el);
                if (hits.indexOf(item) < 0) hits.push(item);
            }
            if (hits.length !== 1) continue;
            const text = String(hits[0].textContent || '').replace(/\s+/g, ' ').trim();
            if (!text || text.length > 60) continue;
            const hit = extractEpisode(text, unitHint, true);
            if (hit) return hit;
        }
        return '';
    }

    // MacCMS 鎾斁椤?URL锛?play/105860-2-18.html 鎴?/vodplay/xxx-1-18.html锛屾湯娈?nid 鍗抽泦搴忓彿
    // OnDemandChina锛?zh-Hans/watch/slug/ep-12 鎴?/movie-1
    // iq.com锛?play/play-me-episode-1-xxxx
    function episodeFromUrl() {
        try {
            const path = location.pathname || '';
            // iq.com: /play/xxx-episode-1-id
            let m = path.match(/-episode-(\d{1,4})(?:-|\/|$)/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 9999) return '绗? + n + '闆?;
            }
            m = path.match(/[\/_-](?:ep|e)(\d{1,4})(?:[\/_-]|$)/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 9999) return '绗? + n + '闆?;
            }
            m = path.match(/\/ep-?(\d{1,4})(?:\/|$)/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 9999) return '绗? + n + '闆?;
            }
            // MacCMS: /play/id-1-18.html
            m = path.match(/\/(?:vod)?play\/[\w-]*?(\d+)[-_](\d+)[-_](\d+)(?:\.html)?/i);
            if (m) {
                const n = parseInt(m[3], 10);
                if (n >= 1 && n <= 2000) return '绗? + n + '闆?;
            }
            m = path.match(/\/(?:ep|episode|e)[-_]?(\d{1,4})(?:\/|$|\?)/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 2000) return '绗? + n + '闆?;
            }
            m = path.match(/\/movie[-_]?(\d{1,3})(?:\/|$|\?)/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 50) return '绗? + n + '闆?;
            }
            m = location.search.match(/[?&](?:nid|ep|episode|n)=(\d{1,4})\b/i);
            if (m) {
                const n = parseInt(m[1], 10);
                if (n >= 1 && n <= 2000) return '绗? + n + '闆?;
            }
        } catch (e) {}
        return '';
    }

    // ============ Bilibili / YouTube 浣滃搧瑙嗛鍚嶇壒娈婂鐞嗭紙v6.8.10锛?============
    function stripSiteTails(t) {
        t = String(t || '').replace(/\s+/g, ' ').trim();
        t = t.replace(/\s*[-鈥攟_]?\s*YouTube\s*$/i, '').trim();
        t = t.replace(/\s*[_\-鈥攟]\s*(鍝斿摡鍝斿摡|bilibili|Bilibili|iQIYI|鐖卞鑹簗鎮枒绀緗涓浗鐢靛奖棰戦亾|CHINA\s*MOVIE|鍗庡墽绮鹃€?(?:[_\-鈥攟\s].*)?$/i, '').trim();
        t = t.replace(/銆怺^銆慮*(棰戦亾|CHINA|MOVIE|瀹樻柟|studio|绮鹃€?[^銆慮*銆慭s*$/i, '').trim();
        return t;
    }

    const GENRE_OR_MARKETING = /^(鏈€鏂皘鐖嗘|鐑挱|蹇呯湅|鎺ㄨ崘|楂樻竻|瓒呮竻|钃濆厜|鍏嶈垂|鍦ㄧ嚎|鐙|鐙挱|姝ｇ墖|瀹屾暣鐗坾鍏ㄩ泦|鍚堥泦|棰勫憡|鑺辩诞|鐗囪姳|鍓ф儏|鎴樹簤|鍔ㄤ綔|鍕曚綔|鐖辨儏|鎮枒|鍠滃墽|鎭愭€東绉戝够|绾綍鐗噟鐢靛奖|闆诲奖|澶х墖|鐢佃鍓缃戝墽|缁艰壓|鍔ㄦ极|鐭墽|妗坾鐘姜|鏋垬|妲嶆埌|鐘姜鍔ㄤ綔|鐘姜鍕曚綔|鐘姜鍔ㄤ綔鐢靛奖|鐘姜鍕曚綔闆诲奖|鍔ㄤ綔鐢靛奖|鍕曚綔闆诲奖|鍔ㄤ綔澶х墖|鍕曚綔澶х墖|鏈€鏂板姩浣滃ぇ鐗噟鏈€鏂板嫊浣滃ぇ鐗噟鍗庤鐢靛奖|鑿獮闆诲奖)$/i;

    function isGenreOrMarketing(s) {
        const t = String(s || '').trim();
        if (!t) return true;
        if (GENRE_OR_MARKETING.test(t)) return true;
        if (/^(鏈€鏂皘鐖嗘|鐑挱)?(鐘姜|鍔ㄤ綔|鍕曚綔|鐖辨儏|鎮枒|鍠滃墽|鎴樹簤|绉戝够|鏋垬|妲嶆埌)*(鐢靛奖|闆诲奖|澶х墖|鐢佃鍓缃戝墽)?$/i.test(t) && t.length <= 12) return true;
        if (/(鐢靛奖|闆诲奖|澶х墖|鐢佃鍓鍔ㄤ綔|鍕曚綔|鐘姜)/.test(t) && !/\d/.test(t) && t.length <= 10 && !/[鐨勪箣涓庡拰]/.test(t)) {
            const stripped = t.replace(/鏈€鏂皘鐖嗘|鐑挱|鐘姜|鍔ㄤ綔|鍕曚綔|鐖辨儏|鎮枒|鍠滃墽|鎴樹簤|鏋垬|妲嶆埌|鐢靛奖|闆诲奖|澶х墖|鐢佃鍓鍗庤|鑿獮/g, '');
            if (!stripped || stripped.length <= 1) return true;
        }
        return false;
    }

    function titleFromBrackets(seg) {
        const s = String(seg || '').trim();
        if (!s) return '';
        const parts = s.split(/[|锝滐紡/銆?锛宂|\s+/).map(x => x.trim()).filter(Boolean);
        let best = '';
        for (const p of parts) {
            if (isGenreOrMarketing(p)) continue;
            if (/^[\d\s.]+$/.test(p)) continue;
            if (p.length < 2 || p.length > 20) continue;
            if (!/[\u4e00-\u9fffA-Za-z]/.test(p)) continue;
            if (/鏈€鏂皘鐖嗘|鐑挱|蹇呯湅|鍏ㄩ泦|鍦ㄧ嚎瑙傜湅|楂樻竻|鎺ㄨ崘/.test(p) && p.length > 8) continue;
            if (/[\u4e00-\u9fff].*\d/.test(p) || /\d.*[\u4e00-\u9fff]/.test(p)) return p;
            if (/^[\u4e00-\u9fffA-Za-z0-9路鈥s]{2,12}$/.test(p) && /[\u4e00-\u9fff]{2,}/.test(p)) {
                if (!best || p.length <= best.length) best = p;
            } else if (!best) best = p;
        }
        if (best && isGenreOrMarketing(best)) return '';
        return best;
    }

    function titleFromHashtags(raw) {
        const tags = String(raw || '').match(/#\s*([\u4e00-\u9fffA-Za-z0-9路鈥{2,16})/g) || [];
        // 鏄庢槦/绫诲瀷鏍囩涓嶅綋鐗囧悕锛涗綔鍝佸悕鏍囩锛堢敓姝婚噾涓夎銆佹垬鐙?锛変紭鍏?        const badTag = /^(鍙ゅぉ涔恷鍙ゅぉ妯倈寮犳煆鑺潀寮垫煆鑺潀鍒樺痉鍗巪鍔夊痉鑿瘄鍒樹害鑿瞸鍔変害鑿瞸鏉ㄦ磱|妤婃磱|鍚村溅绁東鍚冲渐绁東鍚翠含|鍚充含|鐢勫瓙涓箌瀹夊織鏉皘瀹夊織鍌憒璋㈤渾閿媩璎濋渾閶抾姊佹湞浼焲姊佹湞鍋墊鍛ㄦ鼎鍙憒鍛ㄦ饯鐧紎鍛ㄦ槦椹皘鍛ㄦ槦棣硘鎴愰緳|鎴愰緧|鏉庤繛鏉皘鏉庨€ｆ澃|榛勬檽鏄巪榛冩泬鏄巪璧佃枃|瓒欒枃|鑼冨啺鍐皘绔犲瓙鎬宸╀繍|闉忎繍|鍛ㄨ繀|姹ゅ敮|婀敮|褰簬鏅弢鑳℃瓕|闇嶅缓鍗巪闇嶅缓鑿瘄鏋楀績濡倈鏋楀織鐜瞸鐜嬪姏瀹弢鍛ㄦ澃浼鍛ㄦ澃鍊珅閭撹秴|閯ц秴|瀛欎开|瀛劮|璧典附棰東瓒欓簵绌巪鏉ㄥ箓|妤婂啰|杩附鐑反|杩簵鐔卞反|鏉ㄧ传|妤婄传|鑲栨垬|鑲栨埌|鐜嬩竴鍗殀鏄撶儕鍗冪幒|鏄撶儕鍗冪捊|绾︾堪鎷夎揪灏旀柉鍩簗绱勭堪鎷夐仈鐖炬柉鍩簗鎷夎揪灏旀柉鍩簗鎷夐仈鐖炬柉鍩簗movie|drama|鐢靛奖|闆诲奖|澶х墖|鐢佃鍓闆昏鍔噟涓浗鐢佃鍓涓湅闆昏鍔噟鍗庤鐢靛奖|鑿獮闆诲奖|棣欐腐鍔ㄤ綔鐢靛奖|棣欐腐鍕曚綔闆诲奖|鍗庤|鑿獮|棣欐腐|棰勫憡|鑺辩诞|鍚堥泦|姝ｇ墖|楂樻竻|瑙ｈ|瑙ｈ|鍓緫|鍓集|鏋垬|妲嶆埌|鐘姜|鍔ㄤ綔|鍕曚綔|鍙嶆亹|鐗规垬|鐗规埌)$/i;
        let best = '';
        let bestScore = -1;
        for (const tag of tags) {
            const p = tag.replace(/^#\s*/, '').trim();
            if (badTag.test(p)) continue;
            if (isGenreOrMarketing(p)) continue;
            if (!/^[\u4e00-\u9fffA-Za-z0-9路鈥{2,12}$/.test(p)) continue;
            if (!/[\u4e00-\u9fff]/.test(p)) continue;
            // 璇勫垎锛氬甫鏁板瓧缁綔锛堟埌鐙?锛変紭鍏堬紱鐗囧悕鎰熻瘝鍔犲垎锛涚函浜哄悕宸插湪 badTag 杩囨护
            let score = p.length;
            if (/\d/.test(p)) score += 20;
            if (/^[\u4e00-\u9fff]{2,8}\d{0,2}$/.test(p)) score += 5;
            if (/(閲戜笁瑙抾鎴樼嫾|鎴扮嫾|琛屽姩|琛屽嫊|椋庝簯|棰ㄩ洸|椋庡０|棰ㄨ伈|鏃犻棿閬搢鐒￠枔閬搢姣掓垬|姣掓埌|瀵掓垬|瀵掓埌|绾㈡捣|绱呮捣|娴佹氮鍦扮悆|鐙傞|鐙傞|绻佽姳|闀跨浉鎬潀闀风浉鎬?/.test(p)) score += 25;
            if (score > bestScore) { bestScore = score; best = p; }
        }
        return best;
    }


    // v6.8.25锛歒T 鍐嶄慨
    // - 銆婁功鍚嶃€嬫暣娈典繚鐣欙紙鍚啋鍙峰壇鏍囷紝濡傘€婅档浜戜紶锛氶仴閬ヤ簯姹夈€嬶級
    // - 琛岄銆屽墽鍚?鈻禘P01銆?銆屻€愬墽鍚?English銆慐P01銆嶏紙涓嶄负浜虹煡鐨勬晠浜嬶級
    // - 銆岄椿闁€瀹达紙涓嬶級| 涓€甯箣闁撯€︺€嶄紭鍏堝彇棣栨鍓у悕锛屼笉鍙栫珫绾垮悗鎻忚堪鍙?    function extractYtMarketTitle(raw) {
        let t = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length < 4) return null;

        t = t.replace(/\s*[#锛僝\s*4K\b/ig, ' ')
             .replace(/\s*(绮佃獮涓瓧|绮よ涓瓧|涓嫳闆欏瓧|涓嫳鍙屽瓧|涓瓧|绠€涓瓅绻佷腑)\s*/g, ' ')
             .replace(/\s+/g, ' ').trim();

        let episode = '';
        const setEp = (n, unit) => {
            const x = parseInt(n, 10);
            if (x >= 1 && x <= 9999) episode = '绗? + x + (unit || '闆?);
        };

        // v6.8.49锛氱N瀛ｇM闆?鏈?浼樺厛璇嗗埆锛屽苟鎶婂闆嗕粠鏍囬閲屽墺绂伙紝閬垮厤瀛ｅ彿骞惰繘鍓у悕
        let seM = t.match(/绗琝s*(\d{1,3})\s*瀛s*绗琝s*0*(\d{1,4})\s*([闆嗚瘽鏈熺珷])?/);
        if (seM) {
            episode = '绗? + seM[1] + '瀛ｇ' + parseInt(seM[2], 10) + (seM[3] || '闆?);
            t = t.replace(seM[0], ' ').replace(/\s+/g, ' ').trim();
        }
        if (!episode) {
            const soloSeason = t.match(/绗琝s*(\d{1,3})\s*瀛??!\s*绗?/);
            if (soloSeason && !/绗琝s*\d+\s*[闆嗚瘽鏈熺珷]/.test(t)) {
                episode = '绗? + soloSeason[1] + '瀛?;
                t = t.replace(soloSeason[0], ' ').replace(/\s+/g, ' ').trim();
            }
        }
        let epM = t.match(/绗琝s*0*(\d{1,4})\s*([闆嗚瘽鏈熺珷])/);
        if (!episode && epM) episode = '绗? + parseInt(epM[1], 10) + epM[2];
        if (!episode) {
            epM = t.match(/(?:鈻禱s*)?(?:EP|Ep)\s*[.#:\-]?\s*0*(\d{1,3})\b/i);
            if (epM) episode = 'EP ' + pad2(epM[1]);
            if (!episode) {
                const seM2 = t.match(/\bS\s*(\d{1,2})\s*[Eex]\s*(\d{1,3})\b/i);
                if (seM2) episode = 'S' + pad2(seM2[1]) + 'E' + pad2(seM2[2]);
            }
        }
        // 01/20 鍏堜簬銆寍 鍓嶈８鏁板瓧銆?        if (!episode) {
            epM = t.match(/(?:^|[|\s锝?锛僝)0*(\d{1,3})\s*[\/锛廬\s*\d{1,3}\b/);
            if (epM) setEp(epM[1]);
        }
        if (!episode) {
            epM = t.match(/(?:^|[\s\/|锝淽)(?:ep|e)\s*0*(\d{1,3})(?=\s*[鈻秥]|\s|$)/i)
                || t.match(/[A-Za-z]\s*ep\s*0*(\d{1,3})\b/i)
                || t.match(/(?<![\/锛廫d])\b0*(\d{1,3})\s*(?=[鈻垛湪猸愶笍]|[|锝淽)/);
            if (epM) setEp(epM[1]);
        }
        if (!episode) {
            epM = t.match(/[銆嬨€慮\s*0*(\d{1,3})(?=\D|$)/);
            if (epM) setEp(epM[1]);
        }

        const junkPrefix = /^(棣欐腐|鍙版咕|鍙扮仯)?(璀﹀尓|鍔ㄤ綔|鍕曚綔|鐖辨儏|鎮枒|鍠滃墽|鐘姜|璋嶆垬|璜滄埌)?(鐢佃鍓闆昏鍔噟鐢靛奖|闆诲奖|鍓??(绶氫笂鐪媩绾夸笂鐪媩鍦ㄧ嚎鐪媩鍦ㄧ窔鐪媩鍏嶈垂鐪媩鍏嶈不鐪??$/;
        const isJunkName = (s) => {
            const x = String(s || '').trim();
            if (!x || isGenreOrMarketing(x)) return true;
            if (junkPrefix.test(x)) return true;
            // 绔欑偣/棰戦亾钀ラ攢鍓嶇紑锛堥娓鍖浕瑕栧妵绶氫笂鐪嬶級
            if (/(绶氫笂|绾夸笂|鍦ㄧ嚎|鍦ㄧ窔|鍏嶈垂鐪媩鍏嶈不鐪媩闆昏鍔噟鐢佃鍓鐢靛奖|闆诲奖).{0,4}(鐪媩鎾?/.test(x)) return true;
            if (/(绶氫笂鐪媩绾夸笂鐪媩鍦ㄧ嚎瑙傜湅|鍦ㄧ窔瑙€鐪媩鍏嶈垂鍦ㄧ嚎|鍏嶈不鍦ㄧ窔|闆昏鍔囩窔涓妡鐢佃鍓х嚎涓妡璀﹀尓闆昏鍔噟璀﹀尓鐢佃鍓?/.test(x)) return true;
            if (/^(ENGSUB|MULTI\s*SUB|HARD\s*SUB|4K|HD|FHD|YOUKU|Mini\s*Drama)$/i.test(x)) return true;
            if (/[锛?銆傦紒!锛?]/.test(x)) return true;
            // v6.8.46锛氶暱鍙欒堪鍙ヤ笉鍐嶅洜銆岀殑/浜嗐€嶇洿鎺ュ綋鍨冨溇鍚嶏紙浜ょ粰鏄剧ず灞傛帶鍒堕暱搴︼級
            // if (x.length > 14 && /鐨剕浜唡鍦▅涓巪鍜寍濡備綍|涔嬮枔|涔嬮棿/.test(x)) return true;
            if (/(璀﹀尓|鍕曚綔|鍔ㄤ綔|鏈€鏂皘鐑挱|鐔辨挱).*(鍔噟鍓闆诲奖|鐢靛奖)/.test(x) && x.length >= 8) return true;
            return false;
        };
        // 婕斿憳鍚嶅父瑙?2鈥? 瀛楋紝鍗曠嫭鍑虹幇鏃朵笉浣滀负鍓у悕锛堟湁鏇撮暱鐗囧悕鏃讹級
        const likelyPerson = (s) => /^[\u4e00-\u9fff]{2,3}$/.test(s) && /[浣欓噾榛勮僵涔愭櫒璇戜紵鍗庡己涓介骞傚嚡娲嬭姖涔怾/.test(s);

        // 0) 銆婁功鍚嶃€嬫暣娈碉紙鍚細鍓爣锛?        let m = t.match(/銆奬s*([^銆媇{2,40}?)\s*銆?);
        if (m) {
            let title = m[1].replace(/\s+/g, ' ').trim();
            // 鍘绘帀涔﹀悕閲屽す鐨勭函鑻辨枃鍓爣灏撅紙鍙€変繚鐣欎腑鏂囷級
            const cnOnly = title.match(/^([\u4e00-\u9fff锛?路鈥-鈥擻d]{2,30})/);
            if (cnOnly) title = cnOnly[1].replace(/[锛?]+$/g, '').trim();
            if (!episode) {
                const em = t.match(/銆媆s*0*(\d{1,3})\b/);
                if (em) setEp(em[1]);
            }
            if (title.length >= 2 && !isJunkName(title)) return { title, episode };
        }

        // 0b) 銆愯妭鐩悕鈥︾N鏈熴€?        m = t.match(/銆怽s*([\u4e00-\u9fff]{2,12})[^\銆慮{0,24}绗琝s*0*(\d{1,4})\s*([闆嗚瘽鏈熺珷])\s*銆?);
        if (m) {
            const title = m[1].trim();
            if (!isJunkName(title)) {
                return { title, episode: episode || ('绗? + parseInt(m[2], 10) + m[3]) };
            }
        }

        // 1) 銆愪腑鏂囧悕 English銆戝悗绱ц窡 EP01 / 01
        // 銆愪笉涓轰汉鐭ョ殑鏁呬簨 The Story Untold銆慐P01
        m = t.match(/銆怽s*([\u4e00-\u9fff]{2,20})(?:\s+[A-Za-z][^銆慮*)?銆慭s*(?:鈻禱s*)?(?:EP|Ep|E)?\s*0*(\d{1,3})\b/i);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('绗? + n + '闆?) };
            }
        }
        m = t.match(/銆怽s*([\u4e00-\u9fff]{2,20})(?:\s+[A-Za-z][^銆慮*)?銆?);
        if (m) {
            const title = m[1].trim();
            if (title.length >= 2 && !isJunkName(title) && !isGenreOrMarketing(title) && !/鏈€鏂皘鐖嗘|鐑挱|瓒呭ソ鐪媩鐢佃鍓闆昏鍔噟鍐涙梾|璋嶆垬|璜滄埌|棣栨挱|鐘姜|鎮枒/.test(title)) {
                return { title, episode };
            }
        }

        // 2) 琛岄锛氬墽鍚?鈻禘P01 / 鍓у悕 EP01 The English
        // 涓嶄负浜虹煡鐨勬晠浜?鈻禘P01 The Story Untold |
        m = t.match(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}馃敟猸愶笍]*([\u4e00-\u9fff]{2,20})\s*[鈻垛柡]?\s*(?:EP|Ep|E)\s*0*(\d{1,3})\b/iu);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('绗? + n + '闆?) };
            }
        }

        // 3) 銆戝悗锛氫腑鏂囧悕 + 鍙€?/鑻辨枃 + 闆嗘暟
        m = t.match(/銆慭s*([\u4e00-\u9fff]{2,16})(?:\s*[\/锛廬\s*[A-Za-z][A-Za-z0-9\s:\-]{0,28})?(?:\s+(?:The\s+)?[A-Za-z][A-Za-z0-9:\s]{0,36})?\s+0*(\d{1,3})(?=\D|$)/);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('绗? + n + '闆?) };
            }
        }
        m = t.match(/銆慭s*([\u4e00-\u9fff]{2,16})(?:\s*[\/锛廬\s*[A-Za-z][A-Za-z0-9\s:\-]{0,28})?(?:\s+(?:The\s+)?[A-Za-z][A-Za-z0-9:\s]{0,36})?(?=\s*[|锝滐紡/\s0-9]|$)/);
        if (m) {
            const title = m[1].trim();
            if (title.length >= 2 && !isJunkName(title)) return { title, episode };
        }

        // 4) 琛岄涓枃 + 鑻辨枃 + epNN
        m = t.match(/^([\u4e00-\u9fff]{2,16})\s+(?:[A-Za-z][A-Za-z0-9\s:\-]{0,40}?)?\s*(?:ep|e)\s*0*(\d{1,3})\b/i);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('绗? + n + '闆?) };
            }
        }

        // 5) 绔栫嚎鍒嗘锛氫紭鍏堥娈点€岄椿闁€瀹达紙涓嬶級銆嶏紝璺宠繃鎻忚堪鍙?        const pipeParts = t.split(/[|锝淽/).map(s => s.trim()).filter(Boolean);
        if (pipeParts.length >= 1) {
            const trySeg = (seg) => {
                let s = seg.replace(/#[\u4e00-\u9fffA-Za-z0-9路鈥{1,16}/g, ' ').replace(/\s+/g, ' ').trim();
                if (!s) return '';
                // 榇婚杸瀹达紙涓嬶級/ 楦块棬瀹?涓?
                let sm = s.match(/^([\u4e00-\u9fff]{2,16})\s*[锛?][涓婁腑涓媇[)锛塢/);
                if (sm && !isJunkName(sm[1])) {
                    const full = s.match(/^([\u4e00-\u9fff]{2,16}\s*[锛?][涓婁腑涓媇[)锛塢)/);
                    return (full ? full[1] : sm[1]).replace(/\s+/g, '');
                }
                // v6.8.46锛氭暣娈垫槸涓枃闀垮彞锛堟棤鐭墽鍚嶇壒寰侊級鈫?淇濈暀鏁存/绗竴鍙ワ紝绂佹 {2,12} 纭埅
                const pureLong = s.length > 14 && /^[\u4e00-\u9fffA-Za-z0-9路鈥s锛堬級()锛?\-鈥斺€擄紵?锛?锛?銆傘€乚{8,}$/.test(s);
                const looksShortDrama = /^[\u4e00-\u9fff]{2,16}(?:\s*[\/锛廬\s*[A-Za-z]|\s+0*\d{1,3}\b|$)/.test(s)
                    && s.length <= 20;
                if (pureLong && !looksShortDrama) {
                    // 鍘绘帀鏈熬瑁搁泦鏁板啀鍙栧彞
                    const noEp = s.replace(/\s*0*\d{1,3}\s*$/, '').trim() || s;
                    const sent = (typeof firstSentenceTitle === 'function' ? firstSentenceTitle(noEp) : '') || noEp.slice(0, 72);
                    if (sent && sent.length >= 4) return sent.trim();
                }
                // 鐭墽鍚嶏細浠呭綋鏁存杈冪煭锛屾垨鍚庨潰鏄庣‘璺熺潃鑻辨枃/闆嗘暟
                sm = s.match(/^([\u4e00-\u9fff]{2,16})(?:\s*[\/锛廬\s*[A-Za-z][A-Za-z0-9\s:\-]{0,20})?(?:\s+0*\d{1,3}(?:\s*[\/锛廬\s*\d{1,3})?)?(?=\s*$|[|锝淽)/);
                if (sm && sm[1].length <= 16 && s.length <= sm[1].length + 24 && !isJunkName(sm[1]) && !likelyPerson(sm[1])) {
                    return sm[1].trim();
                }
                // 浠嶅亸闀匡細鏁存绗竴鍙?                if (s.length > 14) {
                    const sent = (typeof firstSentenceTitle === 'function' ? firstSentenceTitle(s) : '') || s.slice(0, 72);
                    if (sent && sent.length >= 4) return sent.trim();
                }
                return '';
            };
            // 鍏堣瘯绗竴娈碉紙鍓у悕甯稿湪鏈€鍓嶏級
            let title = trySeg(pipeParts[0]);
            if (title) {
                if (!episode && pipeParts.length > 1) {
                    const em = pipeParts.slice(1).join(' ').match(/\b0*(\d{1,3})\s*[\/锛廬\s*\d{1,3}\b/)
                        || pipeParts.slice(1).join(' ').match(/(?:EP|Ep|E)\s*0*(\d{1,3})\b/i);
                    if (em) setEp(em[1]);
                }
                // v6.8.46锛氳嫢棣栨宸叉槸闀垮彊杩帮紙>10瀛楋級锛岀敤鍏ㄦ枃绗竴鍙ユ嫾鏇村鍐呭锛岄伩鍏嶅仠鍦?12 瀛?                if (title.length > 10 && pipeParts.length >= 2) {
                    const wider = firstSentenceTitle(t);
                    if (wider && wider.length > title.length) title = wider;
                }
                return { title, episode };
            }
            for (let i = 1; i < pipeParts.length; i++) {
                title = trySeg(pipeParts[i]);
                if (title) {
                    if (!episode) {
                        const em = pipeParts[i].match(/\b0*(\d{1,3})\s*[\/锛廬\s*\d{1,3}\b/) || pipeParts[i].match(/\b0*(\d{1,3})\b/);
                        if (em) setEp(em[1]);
                    }
                    return { title, episode };
                }
            }
        }

        // 6) 銆怑nglish 涓枃鍚嶃€戝厹搴?        const brackets = t.match(/銆?[^銆慮{2,50})銆?g) || [];
        for (const b of brackets) {
            const inner = b.slice(1, -1).trim();
            if (isGenreOrMarketing(inner)) continue;
            const cn = inner.match(/[\u4e00-\u9fff]{2,20}/g) || [];
            const cnPick = cn.find(x => !isJunkName(x) && !likelyPerson(x) && !/鏈€鏂皘鐖嗘|鐑挱|瓒呭ソ鐪媩鐢佃鍓闆昏鍔噟鍐涙梾鍓璋嶆垬|璜滄埌|骞翠唬|棣栨挱|鐘姜|鎮枒/.test(x));
            if (cnPick) {
                if (!episode) {
                    const after = t.slice(t.indexOf(b) + b.length);
                    const em = after.match(/(?:鈻禱s*)?(?:EP|Ep|E|ep)\s*[.#:\-]?\s*0*(\d{1,3})\b/i)
                        || after.match(/^\s*0*(\d{1,3})\b/);
                    if (em) setEp(em[1]);
                }
                return { title: cnPick, episode };
            }
        }

        // 7) 琛屾湯 | 濂藉叚26
        m = t.match(/[|锝淽\s*([\u4e00-\u9fff]{2,16})0*(\d{1,3})\s*$/);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isJunkName(title)) {
                return { title, episode: episode || ('绗? + n + '闆?) };
            }
        }

        // v6.8.46锛氳惀閿€闀挎爣棰樺厹搴?鈥斺€?绔栫嚎鍓?/ 绗竴鍙ワ紝閬垮厤涓婂眰鍐嶈蛋 12 瀛?head 鎴柇
        {
            const sent = (typeof firstSentenceTitle === 'function' ? firstSentenceTitle(t) : '') || '';
            if (sent && sent.length >= 6) {
                const cjk = (sent.match(/[\u4e00-\u9fff]/g) || []).length;
                if (cjk >= 6) return { title: sent, episode };
            }
        }

        return null;
    }


    // v6.8.26锛氭壘涓嶅埌鍏蜂綋鍓у悕鏃讹紝鍙栧畬鏁寸涓€鍙ワ紙鍒伴€楀彿/鍙ュ彿鍓嶏級锛岄伩鍏嶃€岃姳41鍏冧粠涓浗鍧愮伀杞﹀幓钂欍€嶈鎴柇
    function firstSentenceTitle(raw) {
        let s = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!s) return '';
        s = s.replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}馃敟猸愶笍鉁╙+/u, '').trim();
        // 鍘绘帀甯歌棰戦亾灏惧反涓庤瘽棰樻爣绛?        s = s.replace(/\s*[-鈥攟_]?\s*YouTube\s*$/i, '').trim();
        s = s.replace(/[#锛僝\s*[\u4e00-\u9fffA-Za-z0-9_路鈥{1,24}/g, ' ').replace(/\s+/g, ' ').trim();
        // v6.8.46锛氱珫鎺掔害 3 鍒楋紝涓婇檺绾?72 瀛楋紱绔栫嚎鍓嶈嫢宸叉槸闀垮彊杩板垯缁х画鎷煎悗娈?        const MAX_SENT = 72;
        if (s.includes('|') || s.includes('锝?)) {
            const parts = s.split(/[|锝淽/).map(x => x.trim()).filter(Boolean);
            const pre = parts[0] || '';
            const preCjk = (pre.match(/[\u4e00-\u9fff]/g) || []).length;
            // 鍓嶆寰堢煭涓斿儚鍓у悕 鈫?鍙彇鍓嶆
            if (preCjk >= 2 && preCjk <= 10 && pre.length <= 12 && !/[鐨勪簡鍦ㄤ笌鍜屾槸琚妸璁/.test(pre)) {
                return pre;
            }
            // 鍚﹀垯鎷兼帴鍓嶅嚑娈?            let acc = '';
            for (const p of parts) {
                const next = acc ? (acc + ' ' + p) : p;
                if (next.length > MAX_SENT) {
                    if (!acc) acc = p.slice(0, MAX_SENT);
                    break;
                }
                acc = next;
                if (acc.length >= 40) break;
            }
            s = acc || s;
        }
        let m = s.match(/^(.{4,72}?)[銆傦紒锛??锛?]/);
        if (m) return m[1].trim();
        m = s.match(/^(.{4,72}?)[锛?]/);
        if (m) return m[1].trim();
        m = s.match(/^(.{16,56}?)[锛?]/);
        if (m && m[1].length >= 16) return m[1].trim();
        if (s.length <= MAX_SENT) return s;
        return s.slice(0, MAX_SENT).trim();
    }

    function extractWorkTitleAndEpisode(raw) {
        let t = stripSiteTails(raw);
        if (!t) return { title: '', episode: '' };

        // v6.8.50锛氫腑鏂囧墽鍚嶉噷鎷间簡鏃ユ湡绛夐暱鏁板瓧涓诧紙濡傘€婄帇鐗屽鐜嬬墝銆嬬2鏈?0160205锛夆啋 淇濈暀瀹屾暣鏍囬锛屾暣娈垫í鎺?        if (/\d{5,}/.test(t) && (/銆奫^銆媇{2,20}銆?.test(t) || /绗琝s*\d{1,4}\s*[闆嗚瘽鏈熺珷]/.test(t))) {
            const keep = t.replace(/[銆娿€嬨€愩€慮/g, ' ').replace(/[|锝淽/g, ' ').replace(/\s+/g, ' ').trim();
            if (keep.length >= 6 && keep.length <= 80) return { title: keep, episode: '' };
        }

        // YouTube/瑙ｈ棰戦亾钀ラ攢闀挎爣棰橈細鍏堣蛋涓撶敤瑙勫垯
        try {
            const yt = extractYtMarketTitle(t);
            if (yt && yt.title && yt.title.length >= 2) return yt;
        } catch (e) {}
        let bookTitle = '';
        const book = t.match(/銆?[^銆媇{2,20})銆?);
        if (book) {
            const inner = book[1].trim();
            if (inner && !isGenreOrMarketing(inner) && !/鏈€鏂皘鐖嗘|鐑挱|鍏ㄩ泦/.test(inner)) bookTitle = inner;
        }

        let bracketTitle = '';
        const allBrackets = t.match(/銆怺^銆慮{1,40}銆?g) || [];
        for (const b of allBrackets) {
            const cand = titleFromBrackets(b.slice(1, -1));
            if (cand && !isGenreOrMarketing(cand)) { bracketTitle = cand; break; }
        }

        const hashTitle = titleFromHashtags(t);

        let body = t
            .replace(/銆奫^銆媇{1,20}銆?g, ' ')
            .replace(/銆怺^銆慮{0,40}銆?g, ' ')
            .replace(/\[[^\]]{0,40}\]/g, ' ')
            .replace(/#\s*[\u4e00-\u9fffA-Za-z0-9路鈥{1,16}/g, ' ');
        try { body = body.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' '); } catch (e) {}
        body = body.replace(/\s+/g, ' ').trim();

        let episode = '';
        // v6.8.49锛氱N瀛ｇM闆?鏈?浼樺厛璇嗗埆锛屽苟浠庢鏂囧墺绂诲闆嗭紝閬垮厤瀛ｅ彿骞惰繘鍓у悕
        let seBody = body.match(/绗琝s*(\d{1,3})\s*瀛s*绗琝s*0*(\d{1,4})\s*([闆嗚瘽鏈熺珷])?/);
        if (seBody) {
            episode = '绗? + seBody[1] + '瀛ｇ' + parseInt(seBody[2], 10) + (seBody[3] || '闆?);
            body = body.replace(seBody[0], ' ').replace(/\s+/g, ' ').trim();
        }
        if (!episode) {
            const soloS = body.match(/绗琝s*(\d{1,3})\s*瀛??!\s*绗?/);
            if (soloS && !/绗琝s*\d+\s*[闆嗚瘽鏈熺珷]/.test(body)) {
                episode = '绗? + soloS[1] + '瀛?;
                body = body.replace(soloS[0], ' ').replace(/\s+/g, ' ').trim();
            }
        }
        let epM = body.match(/(?:^|[\s|锝淽)绗琝s*0*(\d{1,4})\s*([闆嗚瘽鏈熺珷])/);
        if (!episode && epM) episode = '绗? + parseInt(epM[1], 10) + epM[2];
        if (!episode) {
            epM = body.match(/(?:^|[\s|锝淺-鈥擾])(?:EP|Ep)\.?\s*0*(\d{1,3})\b/i);
            if (epM) episode = 'EP ' + pad2(epM[1]);
        }
        if (!episode) {
            const seM = body.match(/\bS\s*(\d{1,2})\s*[Eex]\s*0*(\d{1,3})\b/i);
            if (seM) episode = 'S' + pad2(seM[1]) + 'E' + pad2(seM[2]);
        }

        if (bookTitle) return { title: bookTitle, episode };
        if (bracketTitle) return { title: bracketTitle, episode };

        // 姝ｆ枃浼樺厛锛氳祫鏈コ鐜?2 | 鎻忚堪  /  璧勬湰濂崇帇 42 | 鎻忚堪锛堢揣璐存暟瀛楋紝鏃犵┖鏍硷級
        let m = body.match(/^([\u4e00-\u9fffA-Za-z路鈥{2,20}?)\s*0*(\d{1,3})\s*[|锝滐紡/]/);
        if (m) {
            const title = m[1].replace(/[\s\-鈥擾]+$/g, '').trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isGenreOrMarketing(title) && !/鎵撳搷|浠ヨ|鐡滃垎|鍏ㄧ悆|鏈€鏂?.test(title)) {
                return { title, episode: episode || ('绗? + n + '闆?) };
            }
        }
        m = body.match(/^(.{2,24}?)\s*[\-鈥擾]?\s*0*(\d{1,3})\s*[|锝滐紡/]\s*/);
        if (m) {
            const title = m[1].replace(/[\s\-鈥擾]+$/g, '').trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isGenreOrMarketing(title) && !/鎵撳搷|浠ヨ|鐡滃垎|鍏ㄧ悆|鏈€鏂?.test(title)) {
                return { title, episode: episode || ('绗? + n + '闆?) };
            }
        }
        // 鏃犵珫绾匡細璧勬湰濂崇帇42 鎻忚堪
        m = body.match(/^([\u4e00-\u9fffA-Za-z路鈥{2,16})0*(\d{1,3})(?=\s|[锛?銆傦紒!锛?锛?]|$)/);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 200 && !(n >= 1900 && n <= 2099) && !isGenreOrMarketing(title)) {
                return { title, episode: episode || ('绗? + n + '闆?) };
            }
        }
        m = body.match(/^(.{2,24}?)\s*绗琝s*0*(\d{1,4})\s*([闆嗚瘽鏈熺珷])/);
        if (m) {
            const title = m[1].replace(/[\s\-鈥擾]+$/g, '').trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800 && !isGenreOrMarketing(title)) {
                return { title, episode: '绗? + n + m[3] };
            }
        }
        m = body.match(/^(.{2,40}?)\s+\bS\s*\d{1,2}\s*[Eex]\s*0*(\d{1,3})\b/i);
        if (m) {
            const title = m[1].replace(/[\s\-鈥擾|]+$/g, '').trim();
            const n = parseInt(m[2], 10);
            if (title.length >= 2 && n >= 1 && n <= 800) return { title, episode: episode || ('绗? + n + '闆?) };
        }
        m = body.match(/^([\u4e00-\u9fffA-Za-z0-9路鈥{2,16})\s+0*(\d{1,3})(?=\s|[|锝滐紝,銆傦紒!锛?锛?]|$)/);
        if (m) {
            const title = m[1].trim();
            const n = parseInt(m[2], 10);
            if (n >= 1 && n <= 200 && !(n >= 1900 && n <= 2099) && !isGenreOrMarketing(title) && !/鎵撳搷|鐡滃垎|鍏ㄧ悆/.test(title)) {
                return { title, episode: episode || ('绗? + n + '闆?) };
            }
        }

        let base = body.split(/[|锝淽/)[0].trim();
        base = base.split(/[锛?锛?]/)[0].trim();
        base = base.replace(/\s*(鍓ф儏|鎴樹簤|鍔ㄤ綔|鍕曚綔|鐖辨儏|鎮枒|鍠滃墽|鎭愭€東绉戝够|绾綍鐗噟鐢靛奖|闆诲奖|澶х墖)(\s+|$)/g, ' ').replace(/\s+/g, ' ').trim();
        if (/鍖栬韩|鍗у簳|鑷ュ簳|娣卞叆|鎻紑|鎻枊|璁茶堪|璎涜堪|涓€鍫磡涓€鍦簗寮曠垎|鑱旀墜|鑱墜|鍙嶅嚮|鍙嶆搳|鏇濆厜|鐏嫾|灏嶆焙|瀵瑰喅|闇囨捈涓婃紨/.test(base)) {
            // 钀ラ攢闀挎枃妗堬細浼樺厛鐢?#浣滃搧鍚?鏍囩锛岄伩鍏嶅彇鍒板紑澶存槑鏄熷悕锛堝彜澶╀箰銆佸紶鏌忚姖鈥︼級
            if (hashTitle) return { title: hashTitle, episode };
            const personRe = /鍙ゅぉ涔恷鍙ゅぉ妯倈寮犳煆鑺潀寮垫煆鑺潀鍒樺痉鍗巪鍔夊痉鑿瘄鍒樹害鑿瞸鍔変害鑿瞸鏉ㄦ磱|妤婃磱|鍚村溅绁東鍚冲渐绁東鍚翠含|鍚充含|鐢勫瓙涓箌瀹夊織鏉皘瀹夊織鍌憒璋㈤渾閿媩璎濋渾閶抾姊佹湞浼焲姊佹湞鍋墊鍛ㄦ鼎鍙憒鍛ㄦ饯鐧紎鍛ㄦ槦椹皘鍛ㄦ槦棣硘鎴愰緳|鎴愰緧|鏉庤繛鏉皘鏉庨€ｆ澃|榛勬檽鏄巪榛冩泬鏄巪璧佃枃|瓒欒枃|鑼冨啺鍐皘绔犲瓙鎬宸╀繍|闉忎繍|鍛ㄨ繀|姹ゅ敮|婀敮|褰簬鏅弢鑳℃瓕|闇嶅缓鍗巪闇嶅缓鑿瘄鏋楀績濡倈鏋楀織鐜瞸鐜嬪姏瀹弢鍛ㄦ澃浼鍛ㄦ澃鍊珅閭撹秴|閯ц秴|瀛欎开|瀛劮|璧典附棰東瓒欓簵绌巪鏉ㄥ箓|妤婂啰|杩附鐑反|杩簵鐔卞反|鏉ㄧ传|妤婄传|鑲栨垬|鑲栨埌|鐜嬩竴鍗殀鏄撶儕鍗冪幒|鏄撶儕鍗冪捊|绾︾堪鎷夎揪灏旀柉鍩簗绱勭堪鎷夐仈鐖炬柉鍩簗鎷夎揪灏旀柉鍩簗鎷夐仈鐖炬柉鍩?;
            const cn = base.match(/[\u4e00-\u9fff]{2,8}/g) || [];
            const pick = cn.find(x => !isGenreOrMarketing(x) && !personRe.test(x) && !/鍖栬韩|鍗у簳|鑷ュ簳|娣卞叆|鎻紑|鎻枊|鍒樺痉|鍔夊痉|鍚村溅|鍚冲溅|鍚翠含|鍚充含|鐢勫瓙|瀹夊織|骞曞悗|骞曞緦|姣掓灜|姣掓|姣掔獰|浜ゆ槗|甯濆浗|甯濆湅|浜烘€榛戞殫|鎭愭€東浠藉瓙|鑷村懡|鍗辨満|鍗辨|鐗圭ó|鐗圭|鎴樿溅|鎴拌粖|鐩村崌|闃茬嚎|闃茬窔|鍐虫垬|姹烘埌|鑱旀墜|鑱墜|鏇濆厜|鐏嫾/.test(x));
            if (pick) return { title: pick, episode };
        }
        if (base.length > 16) {
            // 闀胯惀閿€鏂囷細鏈夊彲闈?#鐗囧悕 鏃剁洿鎺ョ敤锛岄伩鍏?head 鎴埌鏄庢槦鍚?            if (hashTitle) return { title: hashTitle, episode };
            // 鎻忚堪鎬ч暱鏍囬锛堟梾琛?瑙ｈ vlog锛夛細鍙栧畬鏁寸涓€鍙ワ紝鍕挎埅鎴?12 瀛楀崐鎴?            const descriptive = /浠?{0,6}(鍧恷鍘粅鍒皘鏉渚?|鎬庝箞鏍穦鎬庝箞鏍蜂簡|鎬庝箞鏍蜂簡|濡備綍|鐪熷疄鐢熸椿|浜茶韩浣撻獙|鑺盶d+鍏億鑺辫垂|甯︿綘|鎺㈣|鎺㈢|瀹炴祴|鎸戞垬/.test(base)
                || (/[锛?]/.test(base) && base.length > 20);
            if (descriptive) {
                const sent = firstSentenceTitle(base) || firstSentenceTitle(t) || firstSentenceTitle(raw);
                if (sent && sent.length >= 4) return { title: sent, episode };
            }
            const personRe = /鍙ゅぉ涔恷鍙ゅぉ妯倈寮犳煆鑺潀寮垫煆鑺潀鍒樺痉鍗巪鍔夊痉鑿瘄鍒樹害鑿瞸鍔変害鑿瞸鏉ㄦ磱|妤婃磱|鍚村溅绁東鍚冲渐绁東鍚翠含|鍚充含|鐢勫瓙涓箌瀹夊織鏉皘瀹夊織鍌憒璋㈤渾閿媩璎濋渾閶抾姊佹湞浼焲姊佹湞鍋墊鍛ㄦ鼎鍙憒鍛ㄦ饯鐧紎鍛ㄦ槦椹皘鍛ㄦ槦棣硘鎴愰緳|鎴愰緧|鏉庤繛鏉皘鏉庨€ｆ澃|榛勬檽鏄巪榛冩泬鏄巪璧佃枃|瓒欒枃|鑼冨啺鍐皘绔犲瓙鎬宸╀繍|闉忎繍|鍛ㄨ繀|姹ゅ敮|婀敮|褰簬鏅弢鑳℃瓕|闇嶅缓鍗巪闇嶅缓鑿瘄鏋楀績濡倈鏋楀織鐜瞸鐜嬪姏瀹弢鍛ㄦ澃浼鍛ㄦ澃鍊珅閭撹秴|閯ц秴|瀛欎开|瀛劮|璧典附棰東瓒欓簵绌巪鏉ㄥ箓|妤婂啰|杩附鐑反|杩簵鐔卞反|鏉ㄧ传|妤婄传|鑲栨垬|鑲栨埌|鐜嬩竴鍗殀鏄撶儕鍗冪幒|鏄撶儕鍗冪捊|绾︾堪鎷夎揪灏旀柉鍩簗绱勭堪鎷夐仈鐖炬柉鍩簗鎷夎揪灏旀柉鍩簗鎷夐仈鐖炬柉鍩?;
            const head = base.match(/^[\u4e00-\u9fffA-Za-z0-9路鈥{2,12}/);
            if (head && !isGenreOrMarketing(head[0]) && !personRe.test(head[0]) && !/鏈€鏂皘鐖嗘|鎵撳搷|浠ヨ|瀹堟姢|鐡滃垎/.test(head[0])) {
                base = head[0];
            } else {
                const cn = base.match(/[\u4e00-\u9fff]{2,12}/g) || [];
                const pick = cn.find(x => !isGenreOrMarketing(x) && !personRe.test(x) && !/鏈€鏂皘鐖嗘|鐑挱|鍏ㄧ悆|涓€澶渱鐡滃垎|鎵撳搷|涓浗|鎶楁棩|绗竴鏋獆琛€鑲墊瀹堟姢|涓滃寳|灞辨渤|鍓ф儏|鎴樹簤/.test(x));
                if (pick) base = pick;
            }
        }
        base = base.replace(/\s*0*\d{1,3}\s*$/, '').trim() || base;
        if (base.length >= 2 && base.length <= 16 && !isGenreOrMarketing(base)) {
            // 鍘熸枃寰堥暱鍗村彧鍓╃煭鎴柇锛氭敼涓虹涓€鍙?            const rawFlat = String(raw || '').replace(/\s+/g, ' ').trim();
            if (rawFlat.length > 24 && base.length <= 12 && !/绗琝d|[Ee][Pp]\d|闆?.test(rawFlat)) {
                const sent = firstSentenceTitle(rawFlat);
                if (sent && sent.length > base.length) return { title: sent, episode };
            }
            return { title: base, episode };
        }
        if (hashTitle) return { title: hashTitle, episode };
        // 浠嶆棤鐭墽鍚嶏細鎻忚堪绫诲畬鏁寸涓€鍙?        {
            const sent = firstSentenceTitle(raw) || firstSentenceTitle(t);
            if (sent && sent.length >= 4) return { title: sent, episode };
        }

        const c = cleanTitle(stripSiteTails(raw));
        if (c && c.length > 16) {
            const b2 = String(raw || '').match(/銆?[^銆媇{2,20})銆?);
            if (b2 && !isGenreOrMarketing(b2[1])) return { title: b2[1].trim(), episode: episode || extractEpisode(raw, '闆?, false) || '' };
            const h2 = titleFromHashtags(raw);
            if (h2) return { title: h2, episode: episode || extractEpisode(raw, '闆?, false) || '' };
            const head = c.match(/^[\u4e00-\u9fffA-Za-z0-9路鈥{2,72}/);
            if (head && !isGenreOrMarketing(head[0])) return { title: head[0], episode: episode || extractEpisode(raw, '闆?, false) || '' };
        }
        return { title: (c && !isGenreOrMarketing(c) ? c : (hashTitle || '')), episode: episode || extractEpisode(raw, '闆?, false) || '' };
    }

    function getBilibiliSpecialInfo() {
        let title = '';
        let episode = '';
        try {
            const st = (typeof window !== 'undefined') ? (window.__INITIAL_STATE__ || null) : null;
            if (st) {
                const mi = st.mediaInfo || st.media_info || null;
                if (mi && mi.title) {
                    const x = cleanTitle(String(mi.title));
                    if (x.length >= 2) title = x;
                }
                const epInfo = st.epInfo || st.ep_info || null;
                if (epInfo) {
                    const n = epInfo.title || epInfo.index || epInfo.i || '';
                    const num = String(n).replace(/[^\d]/g, '');
                    if (num) {
                        const unit = /鏈?.test(String(epInfo.title || '')) ? '鏈? : '闆?;
                        episode = '绗? + parseInt(num, 10) + unit;
                    }
                }
                const vd = st.videoData || st.video_data || null;
                if (vd && vd.title && !title) {
                    const parsed = extractWorkTitleAndEpisode(String(vd.title));
                    if (parsed.title) {
                        title = parsed.title;
                        if (parsed.episode) episode = parsed.episode;
                    }
                }
                if (vd && Array.isArray(vd.pages) && vd.pages.length > 1 && !episode) {
                    let p = 1;
                    try {
                        const pm = (location.search || '').match(/[?&]p=(\d+)/i);
                        if (pm) p = Math.max(1, parseInt(pm[1], 10) || 1);
                    } catch (e) {}
                    episode = '绗? + p + '闆?;
                }
            }
        } catch (e) {}
        if (!title) {
            const sels = [
                '[class*="mediaTitle" i]', '[class*="mediainfo_mediaTitle" i]',
                '.mediainfo_mediaTitle', '.media-title',
                '#viewbox_report h1', '.video-title', '.v-title', 'h1',
            ];
            for (const sel of sels) {
                try {
                    const el = document.querySelector(sel);
                    if (!el) continue;
                    const parsed = extractWorkTitleAndEpisode(String(el.textContent || '').replace(/\s+/g, ' ').trim());
                    if (parsed.title && parsed.title.length <= 24 && !isPureEpisodeLike(parsed.title) && !isJunkSource(parsed.title)) {
                        title = parsed.title;
                        if (parsed.episode && !episode) episode = parsed.episode;
                        break;
                    }
                } catch (e) {}
            }
        }
        if (!episode) {
            try {
                const active = document.querySelector(
                    '.video-section-list .on, .video-section-list .active, ' +
                    '[class*="multipage" i] .on, [class*="multi-page" i] .on, ' +
                    '[class*="page-list" i] .on, [class*="page-list" i] .active'
                );
                if (active) {
                    const txt = String(active.textContent || '').replace(/\s+/g, ' ').trim();
                    const mm = txt.match(/P\s*(\d{1,3})/i) || txt.match(/^(\d{1,3})\s*[銆?\s]/) || txt.match(/绗琝s*(\d{1,3})\s*[闆哖]/);
                    if (mm) {
                        const n = parseInt(mm[1], 10);
                        if (n >= 1 && n <= 500) episode = '绗? + n + '闆?;
                    }
                }
            } catch (e) {}
        }
        if (!episode) {
            try {
                const pm = (location.search || '').match(/[?&]p=(\d+)/i);
                if (pm) {
                    const n = parseInt(pm[1], 10);
                    if (n >= 1 && n <= 500) episode = '绗? + n + '闆?;
                }
            } catch (e) {}
        }
        return { title, episode };
    }


    function getIqSpecialInfo() {
        // 鐖卞鑹哄浗闄呯珯 www.iq.com
        let raw = '';
        const sels = [
            '.intl-play-title', '[class*="intl-play-title" i]',
            '[class*="play-title" i]', '[class*="PlayTitle" i]',
            '[class*="episode-title" i]', '[class*="album-title" i]',
            '[class*="video-title" i]', 'h1',
        ];
        for (const sel of sels) {
            try {
                const el = document.querySelector(sel);
                if (!el) continue;
                const x = titleTextWithoutNoise(el) || String(el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
                if (x.length >= 2 && x.length <= 200 && !isJunkSource(x)) { raw = x; break; }
            } catch (e) {}
        }
        if (!raw) {
            let page = String(document.title || '').replace(/\s+/g, ' ').trim();
            // Watch the latest XXX Episode N online with English subtitle for free 鈥?iQIYI | iQ.com
            page = page.replace(/\s*[-鈥撯€攟]\s*iQIYI\s*[|锝淽?\s*iQ\.com\s*$/i, '').trim();
            page = page.replace(/\s*[-鈥撯€攟]\s*iQ\.com\s*$/i, '').trim();
            page = page.replace(/^Watch\s+the\s+latest\s+/i, '').trim();
            page = page.replace(/\s+online\s+with\s+English\s+subtitle.*$/i, '').trim();
            page = page.replace(/\s+online\s+with\s+.*subtitle.*$/i, '').trim();
            page = page.replace(/\s+for\s+free\s*$/i, '').trim();
            if (!isJunkSource(page)) raw = page;
        }
        let title = '';
        let episode = '';
        // iq.com 鏍囬鍖轰細鎶娿€屾洿澶氫俊鎭?/ 鏌ョ湅璇︽儏銆嶆寜閽枃瀛椾竴骞舵嫾杩?textContent锛屽厛鏁存鍓ユ帀
        raw = raw.replace(INFO_BTN_RE, ' ').replace(/\s+/g, ' ').trim();
        // 銆屽墽鍚?more info Episode 1銆嶆垨銆屽墽鍚?Episode 1銆?        let m = raw.match(/^(.+?)\s+Episode\s*0*(\d{1,4})\b/i);
        if (m) {
            title = m[1].replace(INFO_BTN_RE, ' ').replace(/\s+/g, ' ').trim();
            episode = '绗? + parseInt(m[2], 10) + '闆?;
        }
        if (!title) {
            m = raw.match(/^(.+?)\s+绗琝s*0*(\d{1,4})\s*([闆嗚瘽鏈熺珷])/);
            if (m) {
                title = m[1].trim();
                episode = '绗? + parseInt(m[2], 10) + m[3];
            }
        }
        if (!title) {
            title = cleanTitle(raw);
        }
        // 鍘绘帀 Season N 灏惧反鍙€変繚鐣欏湪鍓у悕锛涘墺绂?Episode
        title = title.replace(/\s+Episode\s*\d+\s*$/i, '').trim();
        title = title.replace(INFO_BTN_RE, ' ').replace(/\s+/g, ' ').trim();
        if (!episode) {
            episode = episodeFromUrl() || '';
            if (!episode) {
                const em = raw.match(/\bEpisode\s*0*(\d{1,4})\b/i) || String(document.title || '').match(/\bEpisode\s*0*(\d{1,4})\b/i);
                if (em) episode = '绗? + parseInt(em[1], 10) + '闆?;
            }
        }
        if (title.length < 2) title = '';
        return { title, episode };
    }

    function getYoutubeSpecialInfo() {
        let raw = '';
        const sels = [
            'h1.ytd-watch-metadata yt-formatted-string',
            'ytd-watch-metadata h1 yt-formatted-string',
            '#title h1 yt-formatted-string',
            'ytd-watch-metadata h1',
            '#above-the-fold #title h1',
            '#title h1',
            'h1.slim-video-information-title',
            '.slim-video-information-title',
            '[class*="slim-video-information-title" i]',
            'h1 yt-formatted-string',
            'h1',
        ];
        for (const sel of sels) {
            try {
                const el = document.querySelector(sel);
                if (!el) continue;
                const x = String(el.textContent || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
                if (x.length >= 2 && x.length <= 240 && !isJunkSource(x)) { raw = x; break; }
            } catch (e) {}
        }
        if (!raw) {
            let page = String(document.title || '').replace(/\s+/g, ' ').trim();
            page = page.replace(/\s*[-鈥攟_]?\s*YouTube\s*$/i, '').trim();
            if (!isJunkSource(page)) raw = page;
        }
        return extractWorkTitleAndEpisode(raw);
    }

    function getEpisodeInfo() {
        if (config.customText) return { title: config.customText, episode: '' };

        // v6.8.15锛欱绔?/ YouTube 涓撶敤婧愶紱鍏跺畠绔欏湪閫氱敤璺緞鏈熬鍚屾牱绮剧畝钀ラ攢闀挎爣棰?        const siteKey = pickSiteKey();
        if (siteKey === 'bilibili') {
            const sp = getBilibiliSpecialInfo();
            if (sp.title) {
                if (!sp.episode) {
                    const unit = unitHintOf(document.title) || '闆?;
                    sp.episode = readDomEpisode(unit) || episodeFromUrl() || '';
                }
                return sp;
            }
        } else if (siteKey === 'youtube') {
            const sp = getYoutubeSpecialInfo();
            if (sp.title) {
                if (!sp.episode) {
                    const unit = unitHintOf(document.title) || '闆?;
                    sp.episode = readDomEpisode(unit) || episodeFromUrl() || '';
                }
                return sp;
            }
        } else if (siteKey === 'iq') {
            const sp = getIqSpecialInfo();
            if (sp.title) {
                if (!sp.episode) {
                    const unit = unitHintOf(document.title) || '闆?;
                    sp.episode = readDomEpisode(unit) || episodeFromUrl() || '';
                }
                return sp;
            }
        }

        const page = document.title || '';
        const heads = readHeadTexts();
        const joined = heads.join(' ');
        const unit = unitHintOf(page) || unitHintOf(joined) || '闆?;

        // v6.8.50锛歞ocument.title 閲屾嫾浜嗘棩鏈熺瓑闀挎暟瀛椾覆锛堝銆婄帇鐗屽鐜嬬墝銆嬬2鏈?0160205 瀹屾暣鐗堬級
        // 鈫?涓嶅仛钀ラ攢绮剧畝锛屼繚鐣欏畬鏁存爣棰樹氦缁欐í鎺掞紝閬垮厤绔栨帓鎶婃棩鏈熸媺鎴愪竴闀垮垪
        try {
            const dateTitle = String(page || '').replace(/\s+/g, ' ').trim();
            if (/\d{5,}/.test(dateTitle) && (/銆奫^銆媇{2,20}銆?.test(dateTitle) || /绗琝s*\d{1,4}\s*[闆嗚瘽鏈熺珷]/.test(dateTitle))) {
                const keep = dateTitle.replace(/[銆娿€嬨€愩€慮/g, ' ').replace(/[|锝淽/g, ' ').replace(/\s+/g, ' ').trim();
                if (keep.length >= 6 && keep.length <= 80) return { title: keep, episode: '' };
            }
        } catch (e) {}
        // 鍏滃簳鏍囬閲屾病鏈夐泦鏁帮紝unit 鐚滀笉鍑烘潵灏辩敤榛樿鈥滈泦鈥濓紝涓嶅奖鍝嶅悗缁檷绾?
        // 鍓у悕锛氭挱鏀惧櫒鏍囬鍖?> document.title銆備絾鏍囬鍖哄父甯告槸銆屽墽鍚?绗?鏈?鏈泦鍓爣棰樸€嶏紝
        // 鑻ュ壇鏍囬鍓嶆病鏈夐泦鏁板彲鍒囷紙head 鏈覆鏌撴湡鍙凤級锛宒ocument.title 瑙ｆ瀽鍑虹殑鏇寸煭鍓у悕
        // 涓旀濂芥槸瀹冪殑鍓嶇紑鏃讹紝璇存槑鏍囬鍖鸿鍓爣棰樻薄鏌擄紝鍙栨洿骞插噣鐨勯偅涓€?        const pageOk = !isJunkSource(page);
        const fromPage = pageOk ? cleanTitle(page.split(/绗琝s*\d{1,8}\s*[闆嗚瘽鏈熺珷]/)[0] || page) : '';
        const ld = readJsonLdInfo(); // v6.0 閫氱敤绔欑粨鏋勫寲鏁版嵁鍏滃簳

        let title = '';
        for (const h of heads) {
            const c = cleanTitle(h);
            if (c.length >= 2 && c.length <= 60 && !isPureEpisodeLike(c) && !PLACEHOLDER_TITLE_RE.test(c)) { title = c; break; }
        }
        if (!title && ld.name) {
            const c = cleanTitle(ld.name);
            if (c.length >= 2 && c.length <= 60 && !isPureEpisodeLike(c) && !PLACEHOLDER_TITLE_RE.test(c)) title = c;
        }
        if (!title && fromPage.length >= 2 && !isPureEpisodeLike(fromPage) && !PLACEHOLDER_TITLE_RE.test(fromPage)) title = fromPage;
        // 鏍囬鍖鸿鍓爣棰?鍗犱綅姹℃煋鏃讹紝document.title 瑙ｆ瀽鍑虹殑鏇寸煭鍓у悕鏇村共鍑€
        if (title && fromPage.length >= 2 && fromPage.length < title.length && title.indexOf(fromPage) === 0) {
            title = fromPage;
        }
        // ODC 绛夛細head 鍛戒腑銆岃鐪嬪墽闆嗐€嶇被鍗犱綅鏃讹紝寮哄埗鍥為€€鍒?document.title 瑙ｆ瀽
        if (title && PLACEHOLDER_TITLE_RE.test(title) && fromPage.length >= 2) title = fromPage;

        // 闆嗘暟锛氶€夐泦鈥滄鍦ㄦ挱鏀锯€濋」 > 鎾斁鍣ㄦ爣棰樺尯 > JSON-LD > document.title銆?        // 閫夐泦楂樹寒/playing 鍥炬爣鏄挱鏀惧櫒杩愯鏃跺啓涓婂幓鐨勶紝鍒囬泦鏃舵渶鍙潬锛?        // 鏍囬鍖哄拰 document.title 閮藉彲鑳芥槸鏈嶅姟绔覆鏌撶殑鍒濆鍊硷紝浼氭粸鍚庛€?        let episode = readDomEpisode(unit);
        if (!episode) {
            // 鏍囬鍖哄悓鏍锋寜涓ユ牸妯″紡锛氬畠甯稿甫鐫€銆?3鍒嗛挓銆嶈繖绫绘椂闀挎暟瀛楋紝涓嶈兘鐬庣寽瑁哥紪鍙?            for (const h of heads) {
                const e = extractEpisode(h, unit, true);
                if (e) { episode = e; break; }
            }
        }
        if (!episode && ld.episode) episode = ld.episode;
        // 鍙湁 document.title 鍏佽闈炰弗鏍硷紙銆婄媯椋欍€?1_鐢佃鍓?杩欑瑁哥紪鍙锋牸寮忓彧鍑虹幇鍦ㄦ爣棰橀噷锛?        if (!episode && pageOk) episode = extractEpisode(page, unit);
        // MacCMS / 绗笁鏂圭珯锛歎RL 閲岀殑闆嗗簭鍙峰線寰€姣旀爣棰樻洿鍑?        if (!episode) episode = episodeFromUrl();

        // v6.8.15锛氶€氱敤绔欎篃鍋氳惀閿€闀挎爣棰樼簿绠€锛堜笌 YT/B绔欏悓涓€濂?extractWorkTitleAndEpisode锛?        // 浠呭綋鏍囬鍋忛暱鎴栧甫銆愩€戙€娿€? 绛夎惀閿€鐗瑰緛鏃跺惎鐢紝閬垮厤璇激骞插噣鐭墽鍚?        try {
            const rawForWork = (title && title.length >= 8) ? title : (pageOk ? page : title);
            const looksMarket = !!(rawForWork && (
                rawForWork.length > 18 ||
                /銆怺^銆慮{1,40}銆?.test(rawForWork) ||
                /銆奫^銆媇{1,20}銆?.test(rawForWork) ||
                /#\s*[涓€-榭緼-Za-z]{2,}/.test(rawForWork) ||
                /\|\s*.{8,}/.test(rawForWork)
            ));
            if (looksMarket && typeof extractWorkTitleAndEpisode === 'function') {
                const parsed = extractWorkTitleAndEpisode(rawForWork);
                if (parsed && parsed.title && parsed.title.length >= 2) {
                    // 绮剧畝鍚庢槑鏄炬洿鐭墠閲囩敤锛岄槻姝㈡妸姝ｅ父闀垮墽鍚嶆埅鏂?                    if (!title || parsed.title.length <= title.length) {
                        title = parsed.title;
                    }
                    if (parsed.episode && !episode) episode = parsed.episode;
                }
            }
        } catch (e) {}

        return { title, episode };
    }

    let lastRenderedText = null;
    let overlayHasText = true;      // 鍒濆涓?true锛氶甯у厛鎸夆€滄湁鍐呭鈥濇覆鏌擄紝璇嗗埆涓嶅埌鍐嶇敱 updateTitle 鏀舵帀
    let lastHasTextAt = Date.now(); // v6.8.60锛氭渶杩戜竴娆¤瘑鍒埌鏂囨湰鐨勬椂闂达紝绌虹粨鏋滃闄愬唴涓嶉殣钘忥紝闃叉暣鏉￠棯娌?    let detectState = { title: '', episode: '', source: '' };

    // 璇嗗埆鐘舵€佸洖鏄撅細鐖卞鑹烘敼鐗堝鑷撮€夋嫨鍣ㄥけ閰嶆椂锛岀敤鎴峰湪闈㈡澘涓婅兘鐩存帴鐪嬪埌鈥滄湭璇嗗埆鍒扳€濓紝
    // 鑰屼笉鏄鐫€涓€涓┖鐧芥鐚滄槸鑴氭湰鍧忎簡杩樻槸缃戠珯鍙樹簡銆?    function refreshDetectState() {
        if (!panelEl) return;
        const box = panelEl.querySelector('#ets-detectState');
        if (!box) return;
        const t = detectState.title || '鏈瘑鍒?;
        const e = detectState.episode || '鏈瘑鍒?;
        box.textContent = `璇嗗埆缁撴灉 鈫?鍓у悕锛?{t}銆€闆嗘暟锛?{e}`;
        box.style.color = (detectState.title && detectState.episode) ? '' : themeWarnColor();
    }

    function themeWarnColor() {
        const theme = getTheme();
        return (THEMES[config.theme] && config.theme === 'minimal') ? '#c62828' : theme.accent;
    }

    // 鍓у悕涓庨泦鏁板悇鑷嫭绔嬪瓧鍙凤細闆嗘暟榛樿鑷姩鍙栧墽鍚嶇殑 70%锛屼篃鍙墜鍔ㄦ寚瀹氾紙浠嶈窡闅忓睆骞曠缉鏀撅級
    let currentTitleFs = 0;

    // v6.8.0锛氬垪鏁版帶鍒躲€俛uto=浜ょ粰 max-height 鑷姩鎶樺垪锛堟棫琛屼负锛夛紱1/2/3=鍥哄畾鍒楁暟
    function columnCountResolved() {
        const v = String(config.columns == null ? 'auto' : config.columns);
        if (v === 'auto' || v === '') return 0;
        const n = parseInt(v, 10);
        return n >= 1 && n <= 4 ? n : 0;
    }

    // 鎶婃暣娈垫枃瀛楁寜鐩爣鍒楁暟鍧囧垎锛岀敤鎹㈣寮哄埗鍒嗗垪锛堢珫鎺?vertical-rl 涓?\n 鍗虫崲鍒楋級
    function splitTextIntoColumns(text, cols, perCol) {
        const flat = String(text || '').replace(/\s*\n\s*/g, ' ').replace(/\s+/g, ' ').trim();
        if (!flat || cols <= 1) return String(text || '').replace(/\s*\n\s*/g, '').trim() || flat;
        // v6.8.30锛氶潪涓枃鎸夈€屽崟璇嶃€嶅垎鍒楋紝绂佹鎶婁竴涓崟璇嶆媶鍒颁袱鍒?        if (isMostlyLatinTitle(flat)) {
            const words = flat.split(/(\s+)/).filter(w => w.length);
            // 鎸夌洰鏍囧垪鏁板潎鍒嗚瘝锛堜繚鐣欑┖鏍艰瘝锛?            const tokens = [];
            for (let i = 0; i < words.length; i++) {
                if (/^\s+$/.test(words[i])) {
                    if (tokens.length) tokens[tokens.length - 1] += words[i];
                } else {
                    tokens.push(words[i]);
                }
            }
            if (!tokens.length) return flat;
            const per = Math.max(1, Math.ceil(tokens.length / cols));
            const out = [];
            for (let i = 0; i < tokens.length; i += per) {
                out.push(tokens.slice(i, i + per).join(' ').replace(/\s+/g, ' ').trim());
            }
            return out.filter(Boolean).join('\n');
        }
        const chars = Array.from(flat.replace(/\s+/g, ''));
        // v6.8.50锛氫紭鍏堟寜銆屽崟鍒楀閲?perCol銆嶅垏锛屾瘡鍒楀～婊″埌搴曞啀鎹笅涓€鍒楋紙鍚勫垪璧风偣涓€鑷达級
        const per = (perCol && perCol > 0) ? perCol : Math.ceil(chars.length / cols);
        const out = [];
        for (let i = 0; i < chars.length; i += per) out.push(chars.slice(i, i + per).join(''));
        return out.join('\n');
    }

    // v6.8.2锛氱珫鎺掑浐瀹氬垪鏁版斁涓嶄笅鏃讹紝鑷姩閫€鍥炪€屾姌鍒椼€嶆樉绀猴紝閬垮厤涓€鍒楅暱鍒板睆骞曞
    let titleWrapFallback = false;
    // v6.8.53锛氬綋鍓嶆槸鍚﹀浜庛€屽浐瀹氬鍒?+ 闈為鍒楀眳涓€嶇殑鍒楃洅娓叉煋妯″紡锛堜緵鏍峰紡灞傝锛?    let layoutColsMode = false;
    let stableTitleFs = 0;
    let stableTitleTop = null;
    let stableStyleKey = '';
    let stableWrapFallback = false;
    let lastLatinMode = false;

    // v6.8.32锛氫粎銆屾媺涓佸崟璇嶅瀷銆嶆爣棰樺己鍒舵í鎺掋€?    // 姹夊瓧 / 鍋囧悕 / 闊╂枃绛夈€岄€愬瓧涔﹀啓銆嶄綋绯讳笌涓枃涓€鏍峰彲绔栨帓锛屼笉鍥犻潪鎷変竵灏辨敼妯帓銆?    function isCharScriptTitle(s) {
        const t = String(s || '').replace(/\s+/g, '');
        if (!t) return false;
        // CJK 缁熶竴琛ㄦ剰 + 鍋囧悕 + 闊╂枃闊宠妭/瀛楁瘝 + 鍏ㄨ鏍囩偣
        const chars = (t.match(/[\u4e00-\u9fff\u3040-\u30ff\u31f0-\u31ff\u3400-\u4dbf\uf900-\ufaff\uac00-\ud7af\u1100-\u11ff\u3130-\u318f]/g) || []).length;
        return chars > 0 && chars >= t.length * 0.4;
    }

    // v6.8.51锛氶樋鎷変集鏂囩郴鑴氭湰锛圓rabic / Persian / Urdu / Pashto 绛夛級
    const ARABIC_SCRIPT_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

    function isMostlyLatinTitle(s) {
        const raw = String(s || '');
        const t = raw.replace(/\s+/g, '');
        if (!t) return false;
        // 浠ヤ腑/鏃?闊╁瓧绗︿负涓?鈫?涓嶅綋鎷変竵鏍囬锛堝彲绔栨帓锛?        if (isCharScriptTitle(t) && !/[A-Za-z]{3,}/.test(raw)) return false;
        const latin = (t.match(/[A-Za-z]/g) || []).length;
        const digit = (t.match(/[0-9]/g) || []).length;
        const cjkLike = (t.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
        // 绾?涓绘媺涓侊紙鍚暟瀛楋級鎵嶇畻鍗曡瘝鍨嬫爣棰?        if (latin >= 3 && latin + digit > cjkLike) return true;
        // 涓棩闊╂鏂囬噷澶逛簡杈冮暱鑻辨枃鍗曡瘝 鈫?妯帓浠ュ厤绔栨媶鍗曡瘝
        if (cjkLike > 0 && /[A-Za-z]{3,}/.test(raw)) return true;
        return false;
    }

    function longestLatinWordLen(s) {
        let max = 0;
        const re = /[A-Za-z0-9][A-Za-z0-9'鈥橽-]{1,}/g;
        let m;
        while ((m = re.exec(String(s || ''))) !== null) {
            if (m[0].length > max) max = m[0].length;
        }
        return max;
    }

    // v6.8.49锛氶泦鏁版爣绛捐繃闀匡紙绗琋瀛ｇM闆?/ S01E02 / EP 01鈥︼級鏁存鏀规í鎺掞紝閬垮厤绔栨帓鏍煎瓙鎾戠牬
    function episodeForcesHorizontal(ep) {
        const label = String(ep || '').trim();
        if (!label) return false;
        if (/瀛?.test(label) && label.length >= 4) return true;
        if (/^S\d{2,}E\d{2,}/i.test(label)) return true;
        if (label.length >= 8) return true;
        if (/\d{4,}/.test(label)) return true; // v6.8.51锛? 浣嶄互涓婃暟瀛椾覆锛堟棩鏈熺瓑锛?        return false;
    }

    function effectiveLayout(titleText) {
        const sample = titleText != null ? titleText : (titleEl && titleEl.textContent);
        // v6.8.51锛氭暟瀛椾覆澶т簬 3 浣嶏紙4 浣嶅強浠ヤ笂锛屽銆婄帇鐗屽鐜嬬墝銆嬬2鏈?0160205 鐨勬棩鏈燂級鏁存杞í鎺掞紱3 浣嶉泦鏁颁粛鍙珫鎺?        if (/\d{4,}/.test(String(sample || ''))) return 'horizontal';
        // v6.8.51锛氶樋鎷変集鏂囩郴锛堥樋鎷変集/娉㈡柉/涔屽皵閮界瓑锛変负杩炲啓浠庡彸鍒板乏鏂囧瓧锛岀珫鎺掍細鎷嗘柇杩炲瓧 鈫?鏁存妯帓
        if (ARABIC_SCRIPT_RE.test(String(sample || ''))) return 'horizontal';
        // v6.8.49锛氶泦鏁版爣绛捐繃闀匡紙绗琋瀛ｇM闆?/ S01E02锛夋暣娈垫í鎺掞紝閬垮厤绔栨帓鎾戠牬
        try { if (detectState && detectState.episode && episodeForcesHorizontal(detectState.episode)) return 'horizontal'; } catch (e) {}
        if (isMostlyLatinTitle(sample)) return 'horizontal';
        return config.layout === 'horizontal' ? 'horizontal' : 'vertical';
    }

    function computeTitleFontSize(isVertical) {
        const prevWrap = titleWrapFallback;
        const viewportScale = config.adaptiveFontSize
            ? Math.min(1, window.innerWidth / 1200, window.innerHeight / 720)
            : 1;
        let fs = Math.max(14, Math.round(config.fontSize * viewportScale));
        if (isVertical) {
            const raw = String(titleEl.textContent || '');
            // v6.8.40锛氬瓧鍙蜂及绠椾笌鍗曞垪鏋侀檺瀵归綈锛堥《 45 + 搴?0 + padding 40锛?            const avail = Math.max(80, window.innerHeight - VERT_MARGIN_TOP - VERT_MARGIN_BOTTOM - 40);
            const fixedCols = columnCountResolved();
            if (fixedCols >= 2) {
                // v6.8.0锛氬浐瀹氬垪鏁版椂鎸夈€屾渶楂橀偅涓€鍒椼€嶇殑瀛楁暟涓庢€诲鍙嶆帹瀛楀彿锛屼繚璇佹濂?N 鍒椾笉鎶樿
                const gapFixed = Math.max(0, Number(config.columnGap) || 0);
                const flatLen = Math.max(1, verticalCellCount(raw));
                const perCol = Math.ceil(flatLen / fixedCols);
                const maxByH = Math.floor(avail / perCol) - gapFixed;
                const maxByW = Math.floor((window.innerWidth * 0.78 - 16) / fixedCols) - gapFixed;
                // v6.8.2锛氬厛鎸夊彲鐢ㄩ珮搴︽敹缂╁瓧鍙凤紱鍘嬪埌 12px 杩樻斁涓嶄笅锛堣秴闀垮墽鍚嶆尋鎴?1 鍒椾細瓒呭嚭灞忓箷锛夛紝
                // 灏遍€€鍥炶嚜鍔ㄦ姌鍒楋紝瀹佸彲澶氫竴鍒椾篃涓嶈鏂囧瓧璺戝埌灞忓箷澶栥€?                const minFs = Math.max(16, Math.round(fs * 0.7));
                if (maxByH >= minFs) {
                    fs = Math.min(fs, maxByH, maxByW);
                } else if (maxByH >= 12) {
                    fs = Math.max(12, Math.min(maxByH, maxByW));
                } else {
                    titleWrapFallback = true;
                    const gap2 = Math.max(0, Number(config.columnGap) || 0);
                    const len2 = flatLen;
                    const perCol2 = Math.max(1, Math.floor(avail / verticalStep(fs, raw)));
                    const widthCols2 = Math.max(1, Math.floor((window.innerWidth * 0.78 - 16) / (fs + gap2)));
                    const need2 = Math.ceil(len2 / perCol2);
                    if (need2 > widthCols2) {
                        const factor = Math.max(0.7, Math.sqrt(widthCols2 / need2));
                        fs = Math.max(14, Math.round(fs * factor));
                    }
                }
            } else if (fixedCols === 1 || config.compactEp !== false) {
                // v6.8.7锛氬浐瀹氬崟鍒椾篃璧拌嚜鍔ㄦ姌鍒椾及绠楋紝闀垮墽鍚嶄笉鍐嶄负浜嗗杩涗竴鍒楁妸瀛楀彿鍘嬪皬銆?                // 姣忓垪鍙绾?perCol 涓瓧锛堟部鍒楄酱姝ヨ繘 = 瀛楀彿 + 鍥哄畾 6px 瀛楄窛锛夛紝
                // 鍒楀 = 瀛楀彿 + 鍒楅棿璺濓紱鎬诲鏈€澶氶摵婊?78vw锛屽睆瀹藉唴鏀句笉涓嬫墠缂╁瓧鍙蜂竴娆°€?                const len = verticalCellCount(raw);
                if (len > 0) {
                    const gap = Math.max(0, Number(config.columnGap) || 0);
                    const perCol = Math.max(1, Math.floor(avail / verticalStep(fs, raw)));
                    const widthCols = Math.max(1, Math.floor((window.innerWidth * 0.78 - 16) / (fs + gap)));
                    const need = Math.ceil(len / perCol);
                    if (need > widthCols) {
                        const factor = Math.max(0.7, Math.sqrt(widthCols / need));
                        fs = Math.max(16, Math.round(fs * factor));
                    }
                }
            } else {
                const longest = Math.max(1, raw.split('\n').reduce((m, line) => Math.max(m, verticalCellCount(line)), 0));
                const stepNow = verticalStep(fs, raw);
                if (longest * stepNow > avail) fs = Math.max(14, Math.floor(avail / longest - (stepNow - fs)));
            }
        } else {
            // v6.8.1锛氭í鎺掍笉鍐嶉潬鐪佺暐鍙锋敹鍦恒€傝嚜鍔?鍙屽垪/涓夊垪閮芥寜銆屾瘡琛屽彲鏀惧灏戝瓧銆嶄及琛屾暟锛?            // 瀛楀お澶氬氨鎶樿骞舵妸瀛楀彿鏀跺埌鑳芥斁涓嬩负姝紱鍙湁銆屽崟鍒椼€嶆墠淇濇寔鍗曡+鐪佺暐鍙枫€?            const fixedColsX = columnCountResolved();
            {
                const rawX = String(titleEl.textContent || '');
                const flatLenX = rawX.replace(/\s+/g, '').length || 1;
                // v6.8.6锛氶潬宸?闈犲彸涓庢牱寮?max-width 瀵归綈锛岄伩鍏嶅瓧鍙蜂粛鎸夊叏瀹戒及绠?                const sideNarrow = config.position === 'left' || config.position === 'right';
                const maxWX = (sideNarrow
                    ? Math.min(window.innerWidth * 0.36, 340)
                    : Math.min(window.innerWidth * 0.72, 560)) - 36;
                const linesX = fixedColsX >= 2
                    ? fixedColsX
                    : Math.max(1, Math.ceil((flatLenX * fs) / Math.max(1, maxWX)));
                const perLineX = Math.ceil(flatLenX / linesX);
                const byWX = Math.floor(maxWX / Math.max(1, perLineX));
                const byHX = Math.floor((window.innerHeight * 0.65) / Math.max(1, linesX) / 1.35);
                // v6.8.31锛氳秴闀垮崟璇嶄互銆屾暣璇嶄笉鎷嗐€嶄负鍏堬紝瀛楀彿鍘嬪埌鍗曞垪鑳芥斁涓嬭璇?                const longWord = longestLatinWordLen(rawX);
                const byWord = longWord > 0 ? Math.floor(maxWX / longWord) : fs;
                // 涓嬮檺鍐嶆斁瀹藉埌 12锛屽敖閲忔斁鍏ㄦ爣棰橈紙鍚秴闀垮崟璇嶏級
                const minFxX = Math.max(12, Math.min(14, Math.round(fs * 0.55)));
                fs = Math.max(minFxX, Math.min(fs, byWX, byHX, byWord || fs));
            }
        }

        // v6.8.14锛歸rap 涓庡瓧鍙锋粸鍚庯紝閬垮厤鑻辨枃鍦ㄤ复鐣岀偣鏉ュ洖鍒囨崲
        if (titleWrapFallback) stableWrapFallback = true;
        if (stableWrapFallback && !titleWrapFallback) {
            const lenNow = Array.from(String((titleEl && titleEl.textContent) || '').replace(/\s+/g, '')).length;
            if (lenNow > 8) titleWrapFallback = true;
            else stableWrapFallback = false;
        }
        if (typeof stableTitleFs === 'number' && stableTitleFs > 0 && Math.abs(fs - stableTitleFs) < 2) {
            fs = stableTitleFs;
        } else {
            stableTitleFs = fs;
        }
        return fs;
    }

    function computeEpisodeFontSize(fs) {
        const manual = Number(config.episodeFontSize) || 0;
        if (manual > 0) {
            // 鎵嬪姩鍊煎悓鏍锋寜褰撳墠缂╂斁姣斾緥鎶樼畻锛屽皬灞忎笂涓嶄細姣斿墽鍚嶈繕澶?            const ratio = fs / Math.max(1, config.fontSize || 1);
            return Math.max(10, Math.round(manual * ratio));
        }
        return Math.max(12, Math.round(fs * 0.7));
    }

    // v6.7.1 / v6.8.5锛氶泦鏁板綊涓€涓烘暟瀛楀悗缁熶竴涓や綅鏄剧ず锛?鈫?1锛?2鈫?2锛?00鈫?00锛夛紱
    // 娌℃湁浠讳綍闃挎媺浼暟瀛楁椂锛堝銆屼笂銆嶃€屼笅銆嶃€岄鍛娿€嶏級鍘熸牱杩斿洖锛屼笉纭€犳暟瀛椼€?    function episodeNumberText(ep) {
        const raw = String(ep || '').trim();
        if (!raw) return '';
        // v6.8.49锛氬闆?/ EP / SxxExx 淇濈暀瀹屾暣鏍囩锛屾暟瀛楁寜涓や綅瑙勫垯锛涗笉鍐嶄竴寰嬪帇鎴愮函鏁板瓧
        const seTag = raw.match(/绗琝s*(\d{1,3})\s*瀛s*绗琝s*(\d{1,4})\s*([闆嗚瘽鏈熺珷])?/);
        if (seTag) return '绗? + seTag[1] + '瀛? + pad2(seTag[2]) + (seTag[3] || '闆?);
        const soloSeason = raw.match(/^绗琝s*(\d{1,3})\s*瀛?/);
        if (soloSeason) return '绗? + soloSeason[1] + '瀛?;
        const epTag = raw.match(/^EP\s*(\d{1,4})$/i);
        if (epTag) return 'EP ' + pad2(epTag[1]);
        const seTag2 = raw.match(/^S(\d{1,2})E(\d{1,3})$/i);
        if (seTag2) return 'S' + pad2(seTag2[1]) + 'E' + pad2(seTag2[2]);
        const digits = raw.match(/\d+/g);
        if (digits && digits.length) {
            // 鍙栨渶鍚庝竴缁勬暟瀛楋細S01E02 鍙?02銆丒P01 鍙?01銆佺1闆?鍙?1
            const n = digits[digits.length - 1].replace(/^0+(?=\d)/, '');
            // v6.8.5锛?鈥? 琛ラ浂涓?01鈥?9锛屼袱浣嶅強浠ヤ笂淇濇寔鍘熸牱
            if (/^\d+$/.test(n) && n.length < 2) return n.padStart(2, '0');
            return n;
        }
        const cn = { 涓€: '1', 浜? '2', 涓? '3', 鍥? '4', 浜? '5', 鍏? '6', 涓? '7', 鍏? '8', 涔? '9', 鍗? '10' };
        const plain = raw.replace(/^绗琝s*/, '').replace(/\s*(闆唡璇潀鏈焲绔?\s*$/, '').trim();
        const mapped = cn[plain] || plain;
        // v6.8.49锛氬闆嗘爣绛炬寜涓や綅鏁板瓧鏄剧ず锛堢1瀛ｇ2闆?鈫?绗?瀛?2闆嗭級锛孍P/S 淇濇寔鍘熸牸寮?        const se = raw.match(/绗琝s*(\d{1,3})\s*瀛s*绗琝s*(\d{1,4})\s*([闆嗚瘽鏈熺珷])?/);
        if (se) return '绗? + se[1] + '瀛? + pad2(se[2]) + (se[3] || '闆?);
        if (/^\d+$/.test(mapped) && mapped.length < 2) return mapped.padStart(2, '0');
        return mapped;
    }

    // 鏈€缁堟樉绀虹殑鏂囨湰锛氬悎骞舵ā寮忔槸銆屽墽鍚?+ 绌哄瓧浣?+ 涓や綅闆嗘暟銆嶏紙绾㈡棩绗竴闆?鈫?绾㈡棩 01锛?    function displayText(title, episode) {
        const t = config.displayMode !== 'episode' && title ? tidyTitleSymbols(title) : '';
        const e = config.displayMode !== 'title' && episode ? String(episode).trim() : '';
        if (config.compactEp !== false) {
            const num = episodeNumberText(e);
            if (t && num) {
                // 鍓у悕鏈熬宸叉槸鍚屼竴闆嗗彿锛堝惈琛ラ浂褰㈠紡锛夊垯涓嶅啀杩藉姞
                const tail = t.match(/(\d+)\s*$/);
                const norm = (s) => String(s).replace(/^0+(?=\d)/, '');
                if (tail && norm(tail[1]) === norm(num)) return t;
                // v6.8.5锛氬墽鍚嶄笌闆嗘暟涔嬮棿绌轰竴涓瓧浣嶏紙鍏ㄨ绌烘牸锛岀珫鎺?妯帓閮藉崰涓€鏍硷級
                return t + '\u2009\u2060' + num; // v6.8.28锛氬崐瑙掔粏绌烘牸锛屾媺杩戝墽鍚嶄笌闆嗘暟
            }
            return t || num || '';
        }
        // 妯帓鐢ㄧ┖鏍艰繛鎺ワ紝閬垮厤涓?nowrap 鍐茬獊瀵艰嚧绗簩琛屼笉鍙
        return [t, e].filter(Boolean).join(config.layout === 'horizontal' ? ' 路 ' : '\n');
    }

    // v6.8.60锛氭妸涓や綅闆嗘暟鍘嬫垚绾?1 涓眽瀛楀瓧浣嶏紝杩藉姞鍒扮粰瀹氬鍣紙鍒楃洅鎴栧崟 span锛?    function appendEpCell(container, raw, kind) {
        const isVert = config.layout === 'vertical';
        if (kind === 'num') {
            const epSpan = document.createElement('span');
            epSpan.className = 'evt-ep-digits';
            epSpan.textContent = raw;
            epSpan.style.cssText = [
                'display:inline-block', 'width:1.05em', 'max-width:1.05em', 'box-sizing:border-box',
                'text-align:center', 'white-space:nowrap', 'vertical-align:baseline',
                'letter-spacing:-0.08em', 'padding-right:0.08em',
                isVert ? 'text-orientation:upright' : '',
                isVert ? 'writing-mode:horizontal-tb' : '',
            ].filter(Boolean).join(';');
            container.appendChild(epSpan);
        } else {
            container.appendChild(document.createTextNode(raw));
        }
    }

    // 娓叉煋锛氬悎骞舵ā寮忎笅鏁村潡鍙湁涓€涓?span锛堝崟鍒楋紱瓒呴暱鍓у悕鐢?max-height 鑷姩鎶樻垚澶氬垪锛夛紱
    // 鍏抽棴鍚堝苟鍒欎繚鐣欐棫琛屼负锛氬墽鍚?span + 鎹㈣ + 闆嗘暟 span锛屽悇鐢ㄥ悇鐨勫瓧鍙枫€?    function renderTitleParts(title, episode) {
        if (!titleEl) return;
        while (titleEl.firstChild) titleEl.removeChild(titleEl.firstChild);
        layoutColsMode = false;
        if (config.compactEp !== false) {
            const text = displayText(title, episode);
            // v6.8.0锛氬浐瀹氬垪鏁版椂鎸夊垪鏁板潎鍒嗭紱鍗曞垪浼氭妸澶氫綑鎹㈣鍘绘帀
            const colsFixed = columnCountResolved();
            const isVert = effectiveLayout(text) === 'vertical';
            const fsNow = currentTitleFs || 24;
            const stepNow = verticalStep(fsNow, text);
            const usableNow = Math.max(40, (window.innerHeight || 0) - VERT_MARGIN_TOP - VERT_MARGIN_BOTTOM - 40);
            const perColNow = Math.max(1, Math.floor((usableNow / stepNow) * 0.95));

            // v6.8.60锛氶泦鏁扮嫭绔嬫垚鍒楋紱鍓у悕涓讳綋鎸夊垪瀹归噺瑁呮弧鍒板簳鍐嶆崲鍒楋紝闆嗘暟涓や綅鍘嬫垚涓€涓眽瀛楀瓧浣?            let mainText = text, epRaw = '', epKind = '';
            const mTag = text.match(/^(.*?)[\u2009\u00a0銆€\s]*\u2060\s*(EP\s*\d{1,4}|S\d{1,2}E\d{1,3})$/i);
            const mNum = !mTag && text.match(/^(.*?)[\u2009\u00a0銆€]?\u2060(\d{1,4})$/);
            if (mTag) { mainText = mTag[1]; epRaw = mTag[2].replace(/\s+/g, ''); epKind = 'tag'; }
            else if (mNum) { mainText = mNum[1]; epRaw = mNum[2]; epKind = 'num'; }
            mainText = (mainText || '').replace(/[\u2009\u00a0銆€\u2060\s]+$/, '').trim();

            let mainCols;
            if (colsFixed) {
                mainCols = splitTextIntoColumns(mainText, colsFixed, perColNow);
            } else if (isVert) {
                const cells = verticalCellCount(mainText) + (epRaw ? 1 : 0);
                const need = Math.max(1, Math.ceil(cells / perColNow));
                mainCols = need > 1 ? splitTextIntoColumns(mainText, need, perColNow) : mainText;
            } else {
                mainCols = mainText;
            }
            const colTexts = String(mainCols || '').split('\n')
                .map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);

            const restColAlign = config.centerRestCols !== false && isVert;
            // 闆嗘暟鐙珛鎴愬彈鎺у垪鐩掞紙鍗充娇鍓у悕鍗曞垪涔熶笉浜ょ粰娴忚鍣ㄨ嚜鍔ㄦ姌琛岋紝閬垮厤闆嗘暟琚敥鍒扮浜屽垪椤剁锛?            if (restColAlign && (colTexts.length >= 2 || epRaw)) {
                // v6.8.60锛氬鍒楃珫鎺掓媶鎴愮嫭绔嬪垪鐩掆€斺€旈鍒楀瀭鐩村眳涓紝鍏朵綑鍒楋紙鍚泦鏁板垪锛夐潬鍒楀簳瀵归綈銆?                // 鍒楀唴瀛楀簭淇濇寔浠庝笂鍒颁笅涓嶉鍊掞紱鍥哄畾鍒椾笌鑷姩鎶樺垪缁熶竴璧板垪鐩掞紝妯帓/鍗曞垪娌跨敤鍘熷崟 span銆?                layoutColsMode = true;
                colTexts.forEach((ct, i) => {
                    const col = document.createElement('span');
                    col.className = 'evt-col' + (i === 0 ? ' evt-col-first' : ' evt-col-rest');
                    col.textContent = ct;
                    col.style.cssText = [
                        'display:block',
                        'flex:0 0 auto',
                        'min-width:1.05em',
                        'white-space:pre',
                        'text-align:inherit',
                        i === 0 ? 'align-self:center' : 'align-self:flex-end',
                    ].join(';');
                    titleEl.appendChild(col);
                });
                if (epRaw) {
                    const epCol = document.createElement('span');
                    epCol.className = 'evt-col evt-col-rest';
                    epCol.style.cssText = [
                        'display:block',
                        'flex:0 0 auto',
                        'min-width:1.05em',
                        'white-space:pre',
                        'text-align:inherit',
                        colTexts.length ? 'align-self:flex-end' : 'align-self:center',
                    ].join(';');
                    appendEpCell(epCol, epRaw, epKind);
                    titleEl.appendChild(epCol);
                }
                applyEpisodeFontSize();
                return;
            }
            layoutColsMode = false;
            const outText = text;
            if (outText) {
                const span = document.createElement('span');
                span.className = 'evt-title';
                // 灏鹃儴銆屻€€\u2060 + 鏁板瓧銆嶆媶鍑猴紝鏁板瓧鍗曠嫭鍗?1em 瀛椾綅
                // v6.8.50锛欵P 01 杩欑被鏍囩鐨勩€孍P銆嶄袱涓瓧姣嶅悎鐢ㄤ竴涓眽瀛楃瀹斤紝闆嗘暟鏁板瓧鍚勫崰涓€涓瓧浣?                const mTag = outText.match(/^(.*?)[\u2009\u00a0銆€\s]*\u2060\s*(EP\s*\d{1,4}|S\d{1,2}E\d{1,3})$/i);
                if (mTag) {
                    if (mTag[1]) span.appendChild(document.createTextNode(mTag[1]));
                    span.appendChild(document.createTextNode('\u2009\u2060'));
                    const tag = mTag[2].replace(/\s+/g, '');
                    const isVertTag = config.layout === 'vertical';
                    const epDigits = tag.match(/^EP(\d{1,4})$/i);
                    const cellBase = [
                        'display:inline-block',
                        'width:1.05em',
                        'max-width:1.05em',
                        'box-sizing:border-box',
                        'text-align:center',
                        'white-space:nowrap',
                        'vertical-align:baseline',
                    ];
                    if (isVertTag && epDigits) {
                        const epCell = document.createElement('span');
                        epCell.className = 'evt-ep-digits evt-ep-prefix';
                        epCell.textContent = 'EP';
                        epCell.style.cssText = cellBase.concat([
                            'writing-mode:horizontal-tb',
                            'text-orientation:upright',
                            'font-size:0.8em',
                            'width:1.31em',
                            'max-width:1.31em',
                            'letter-spacing:-0.02em',
                        ]).join(';');
                        span.appendChild(epCell);
                        const numCell = document.createElement('span');
                        numCell.className = 'evt-ep-digits';
                        numCell.textContent = epDigits[1];
                        numCell.style.cssText = cellBase.concat([
                            'writing-mode:horizontal-tb',
                            'text-orientation:upright',
                            'letter-spacing:-0.08em',
                        ]).join(';');
                        span.appendChild(numCell);
                    } else {
                        span.appendChild(document.createTextNode(tag));
                    }
                    titleEl.appendChild(span);
                    applyEpisodeFontSize();
                    return;
                }
                const m = outText.match(/^(.*?)[\u2009\u00a0銆€]?\u2060(\d{1,4})$/);
                if (m) {
                    if (m[1]) span.appendChild(document.createTextNode(m[1]));
                    span.appendChild(document.createTextNode('\u2009\u2060'));
                    const epSpan = document.createElement('span');
                    epSpan.className = 'evt-ep-digits';
                    epSpan.textContent = m[2];
                    // 涓や綅锛堝強涓変綅锛夐泦鏁版暣浣撳帇鎴愮害 1 涓眽瀛楀瓧浣嶏細鍥哄畾瀹?1em + 璐熷瓧璺?                    const isVert = config.layout === 'vertical';
                    epSpan.style.cssText = [
                        'display:inline-block',
                        'width:1.05em',
                        'max-width:1.05em',
                        'box-sizing:border-box',
                        'text-align:center',
                        'white-space:nowrap',
                        'letter-spacing:-0.08em;margin-inline-start:0.15em',
                        'padding-right:0.08em',
                        'vertical-align:baseline',
                        isVert ? 'text-orientation:upright' : '',
                        isVert ? 'writing-mode:horizontal-tb' : '',
                    ].filter(Boolean).join(';');
                    span.appendChild(epSpan);
                } else {
                    span.textContent = outText;
                }
                titleEl.appendChild(span);
            }
            applyEpisodeFontSize();
            return;
        }
        const showTitle = config.displayMode !== 'episode' && !!title;
        const showEp = config.displayMode !== 'title' && !!episode;
        if (showTitle) {
            const t = document.createElement('span');
            t.className = 'evt-title';
            t.textContent = tidyTitleSymbols(title);
            titleEl.appendChild(t);
        }
        // 绔栨帓鐢ㄦ崲琛屽垎涓ゅ垪锛涙í鎺掑崟琛岋紝鐢ㄩ棿闅旂锛岄伩鍏?nowrap 鎶婇泦鏁拌鎺?        if (showTitle && showEp) {
            // v6.8.0锛氱珫鎺掑崟鍒楁椂涓嶅彟璧蜂竴鍒楋紝鐢ㄤ竴涓┖鏍兼帴鍦ㄥ墽鍚嶅悗闈?            // v6.8.1锛氭í鎺掑弻鍒?涓夊垪鏀圭敤鎹㈣鍒嗛殧锛堟姌琛屾樉绀猴級锛屽叾浣欎粛鐢ㄩ棿闅旂
            const colsNow = columnCountResolved();
            const sep = config.layout === 'horizontal'
                ? (colsNow >= 2 ? '\n' : ' 路 ')
                : (colsNow === 1 ? ' ' : '\n');
            titleEl.appendChild(document.createTextNode(sep));
        }
        if (showEp) {
            const e = document.createElement('span');
            e.className = 'evt-episode';
            e.textContent = episode;
            titleEl.appendChild(e);
        }
        applyEpisodeFontSize();
    }

    function applyEpisodeFontSize() {
        if (!titleEl) return;
        const ep = titleEl.querySelector('.evt-episode');
        if (ep) ep.style.fontSize = computeEpisodeFontSize(currentTitleFs || 24) + 'px';
    }

    // v6.8.49锛氶泦鏁板凡鍚鍙锋椂锛屽墽鍚嶉噷鐨勩€岀N瀛ｃ€嶅幓鎺夛紝閬垮厤瀛ｅ彿閲嶅鏄剧ず
    function cleanTitleSeason(title, episode) {
        if (!title || !episode || !/^绗琝s*\d+\s*瀛?.test(episode)) return title;
        const cleaned = title.replace(/绗琝s*\d+\s*瀛s*/g, ' ').replace(/\s+/g, ' ').trim();
        return cleaned || title;
    }

    function updateTitle() {
        if (!titleEl) return;
        const info = getEpisodeInfo();
        const title = cleanTitleSeason(info.title, info.episode);
        const episode = info.episode;

        // 闄嶇骇閾撅細涓や釜閮芥湁 鈫?鍓у悕+闆嗘暟锛涘彧鏈変竴涓?鈫?鍙樉绀洪偅涓€涓紱閮芥病鏈?鈫?鏁村潡闅愯棌
        const parts = [];
        if (config.displayMode !== 'episode' && title) parts.push(title);
        if (config.displayMode !== 'title' && episode) parts.push(episode);
        const text = displayText(title, episode);

        detectState.title = title;
        detectState.episode = episode;

        const nowHasText = !!text.trim();
        if (nowHasText) {
            lastHasTextAt = Date.now();
            if (!overlayHasText) { overlayHasText = true; applyTitleStyle(); }
        } else if (overlayHasText && Date.now() - lastHasTextAt > 1500) {
            // 璇嗗埆鐬椂涓虹┖涓嶇珛鍒婚殣钘忥紝瀹介檺 1.5s锛岄伩鍏嶆爣棰樻暣鏉￠棯涓€涓嬪張鎭㈠
            overlayHasText = false;
            applyTitleStyle();
        }
        if (!nowHasText) {
            refreshDetectState();
            return;
        }

        if (text === lastRenderedText && titleEl.textContent === text) {
            refreshDetectState();
            return; // 鏂囨湰娌″彉灏变笉閲嶆帓
        }
        const hadRealText = !!(lastRenderedText && lastRenderedText.trim());
        lastRenderedText = text;
        stableTitleTop = null;
        stableStyleKey = '';
        if (Array.from(String(text).replace(/\s+/g, '')).length <= 8) {
            stableWrapFallback = false;
            titleWrapFallback = false;
        }
        renderTitleParts(title, episode);
        contentChangedAt = Date.now(); // 娌夋蹈娣″嚭閲嶆柊璁℃椂
        // 鍙湪鈥滃師鏈凡鏈夊唴瀹?鈫?鎹㈡垚鏂板唴瀹光€濇椂閲嶆挱锛岄伩鍏嶉娆¤瘑鍒嚭鏉ヤ篃闂竴涓?        if (hadRealText && nowHasText && config.replayOnEpisodeChange) playEntranceAnimation();
        refreshDetectState();
    }

    // ============ 鍏ㄥ睆妫€娴?============
    function checkFullscreen() {
        mountOverlays();
        applyTitleStyle();
        applyAvatarStyle();   // v6.0锛氬ご鍍忔寜閽粯璁ゅ彧璺熼殢鍏ㄥ睆鏄鹃殣
        updateTitle();
        // v6.6锛氱獥鍙ｆā寮忚闅愯棌銆佽繘鍏ㄥ睆鎵嶉娆￠湶闈㈡椂锛屾妸鍏ュ満鍔ㄧ敾琛ヤ笂锛堝彧鎾竴娆★級
        if (config.animation && !animationPlayed && isTitleVisibleNow()) {
            playEntranceAnimation();
            animationPlayed = true;
        }
    }

    // 杞婚噺鏍″噯锛氬彧鍦ㄣ€屽涓诲彉浜?/ 鍏ㄥ睆鐘舵€佸彉浜?/ 鑺傜偣琚挱鏀惧櫒閲嶅缓鎽樻帀銆嶆椂鎵嶉噸缁橈紝
    // 閬垮厤楂橀閲嶅啓 cssText 閫犳垚闂儊銆?    function syncOverlay(force) {
        if (!titleEl) return;
        const host = getOverlayHost();
        const fsChanged = isFullscreen() !== lastFsState;
        const hostChanged = !titleEl.isConnected || titleEl.parentElement !== host;
        const fadeChanged = shouldFadeNow() !== lastFaded;
        if (force || fsChanged || hostChanged || fadeChanged) checkFullscreen();
    }

    ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange']
        .forEach(evt => document.addEventListener(evt, checkFullscreen));
    // 閮ㄥ垎绔欑偣杩涘叆/閫€鍑轰吉鍏ㄥ睆鍙Е鍙?fullscreenerror 鎴栦笉瑙﹀彂浜嬩欢锛岄潬涓嬮潰鐨勮疆璇㈠厹搴?    window.addEventListener('resize', () => syncOverlay(true));

    // ============ 鐖卞鑹轰吉鍏ㄥ睆鐩戝惉 ============
    const IQIYI_FS_SELECTORS = [
        '.iqp-player', '.iqp-player-container', '#flashbox',
        '#player', '.player-container', '.playBox-area', '.player-wrap',
    ];

    function watchIqiyiFullscreen() {
        let throttled = false;
        const onMutate = () => {
            if (throttled) return;
            throttled = true;
            requestAnimationFrame(() => {
                throttled = false;
                syncOverlay(true);
            });
        };

        const obs = new MutationObserver(onMutate);
        const bindTargets = () => {
            const targets = IQIYI_FS_SELECTORS
                .map(sel => document.querySelector(sel))
                .filter(el => el && (!el.__etsObserved || el.__etsObserved !== obs));
            targets.forEach(t => {
                t.__etsObserved = obs;
                obs.observe(t, { attributes: true, attributeFilter: ['class', 'style'] });
            });
            return targets.length;
        };

        bindTargets();
        // 鐖卞鑹烘槸 SPA锛屾挱鏀惧櫒瀹瑰櫒鍙兘鏅氫簬鑴氭湰鍒濆鍖栨墠鍑虹幇锛岃ˉ缁戝嚑娆?        let retries = 0;
        const bindTimer = setInterval(() => {
            if (bindTargets() > 0 || ++retries > 30) clearInterval(bindTimer);
        }, 1000);
    }

    // ============ 璁剧疆闈㈡澘 ============
    let panelEl = null;
    let waitingForKey = null;

    function buildPanelCSS() {
        const theme = getTheme();
        return `
            #episode-title-settings-panel {
                position: fixed;
                top: 80px;
                right: 20px;
                width: 280px;
                max-width: calc(100vw - 24px);
                max-height: calc(100vh - 24px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
                background: ${theme.panelBg};
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                border: 1px solid ${theme.panelBorder};
                border-radius: 12px;
                color: #eee;
                font-size: 13px;
                font-family: "Microsoft YaHei", sans-serif;
                z-index: 2147483647;
                box-shadow: 0 8px 32px rgba(0,0,0,0.5);
                display: none;
                box-sizing: border-box;
                overflow: hidden;
                /* 闃叉琚〉闈?transform/婊氬姩瀹瑰櫒瑁佸垏 */
                -webkit-transform: translateZ(0);
                transform: translateZ(0);
            }
            @media (max-width: 480px) {
                #episode-title-settings-panel {
                    top: max(8px, env(safe-area-inset-top, 0px));
                    left: 12px !important;
                    right: 12px !important;
                    width: auto;
                    max-width: none;
                    border-radius: 14px;
                }
            }
            #episode-title-settings-panel .ets-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 12px 16px;
                border-bottom: 1px solid ${theme.panelBorder};
                cursor: move;
                touch-action: none;
                font-weight: bold;
                font-size: 14px;
            }
            #episode-title-settings-panel .ets-close {
                cursor: pointer;
                opacity: 0.6;
                font-size: 16px;
            }
            #episode-title-settings-panel .ets-close:hover { opacity: 1; }
            #episode-title-settings-panel .ets-body {
                padding: 12px 16px;
                max-height: min(70vh, calc(100vh - 120px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)));
                overflow-y: auto;
                -webkit-overflow-scrolling: touch;
                overscroll-behavior: contain;
            }
            @media (max-width: 480px) {
                #episode-title-settings-panel .ets-body {
                    max-height: min(78vh, calc(100vh - 100px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)));
                    padding: 10px 14px 16px;
                }
            }
            #episode-title-settings-panel .ets-body::-webkit-scrollbar { width: 6px; }
            #episode-title-settings-panel .ets-body::-webkit-scrollbar-thumb { background: ${theme.accent}; border-radius: 3px; }
            #episode-title-settings-panel label {
                display: block;
                margin: 8px 0 4px;
                font-size: 12px;
                opacity: 0.9;
            }
            #episode-title-settings-panel input[type="range"] {
                width: 100%;
                accent-color: ${theme.accent};
                flex: 1;
                min-width: 0;
            }
            #episode-title-settings-panel .ets-range-row {
                display: flex;
                align-items: center;
                gap: 8px;
                width: 100%;
            }
            #episode-title-settings-panel .ets-lock-btn {
                flex: 0 0 auto;
                width: 36px !important;
                min-width: 36px;
                height: 36px;
                margin-top: 0 !important;
                padding: 0 !important;
                border-radius: 8px !important;
                font-size: 16px !important;
                line-height: 1;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                user-select: none;
                -webkit-user-select: none;
                touch-action: manipulation;
            }
            #episode-title-settings-panel .ets-lock-btn.ets-locked {
                background: rgba(255, 80, 80, 0.25) !important;
                border-color: rgba(255, 120, 120, 0.5) !important;
            }
            #episode-title-settings-panel input[type="range"]:disabled {
                opacity: 0.45;
                pointer-events: none;
            }
            #episode-title-settings-panel input[type="text"],
            #episode-title-settings-panel input[type="color"],
            #episode-title-settings-panel select {
                width: 100%;
                background: rgba(255,255,255,0.1);
                border: 1px solid ${theme.panelBorder};
                border-radius: 6px;
                color: #fff;
                padding: 6px 8px;
                font-size: 12px;
                box-sizing: border-box;
            }
            #episode-title-settings-panel input[type="color"] { height: 32px; cursor: pointer; }
            #episode-title-settings-panel button {
                width: 100%;
                margin-top: 12px;
                padding: 8px;
                background: rgba(255,255,255,0.1);
                border: 1px solid ${theme.panelBorder};
                border-radius: 6px;
                color: ${theme.accent};
                cursor: pointer;
                font-size: 12px;
            }
            #episode-title-settings-panel button:hover { background: rgba(255,255,255,0.2); }
            #episode-title-settings-panel input[type="checkbox"] { margin-right: 6px; }
            #episode-title-settings-panel .ets-divider {
                border-top: 1px solid ${theme.panelBorder};
                margin: 12px 0 4px;
                padding-top: 8px;
                font-weight: bold;
                color: ${theme.accent};
            }
            #episode-title-settings-panel .ets-row {
                display: flex;
                gap: 8px;
            }
            #episode-title-settings-panel .ets-preset-on {
                background: rgba(255,255,255,0.22);
                border-color: ${theme.accent};
                box-shadow: inset 0 0 0 1px ${theme.accent};
            }
            #episode-title-settings-panel .ets-half-btn {
                flex: 1;
                margin-top: 0;
                font-size: 11px;
                padding: 6px;
            }
            #episode-title-settings-panel .ets-mini-btn {
                width: auto;
                margin: 0 0 0 6px;
                padding: 2px 8px;
                font-size: 10px;
                display: inline-block;
            }
            #episode-title-settings-panel .ets-kbd {
                background: rgba(255,255,255,0.15);
                padding: 1px 6px;
                border-radius: 3px;
                font-family: monospace;
                font-size: 11px;
            }
            #episode-title-settings-panel .ets-site-info {
                margin-top: 12px;
                font-size: 10px;
                opacity: 0.5;
                text-align: center;
            }
            #episode-title-settings-panel #ets-detectState {
                text-align: left;
                opacity: 0.85;
                line-height: 1.6;
                word-break: break-all;
            }
            #episode-title-settings-panel .ets-avatar-preview {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                object-fit: cover;
                display: block;
                margin: 6px 0 2px;
                background: rgba(255,255,255,0.1);
                border: 1px solid ${theme.panelBorder};
            }
            #episode-title-settings-panel .ets-hint {
                font-size: 10px;
                opacity: 0.55;
                line-height: 1.5;
                margin-top: 2px;
            }
            #ets-toast {
                position: fixed;
                left: 50%;
                bottom: 12%;
                transform: translateX(-50%);
                padding: 8px 18px;
                border-radius: 999px;
                background: rgba(20,20,20,0.92);
                color: #fff;
                font-size: 13px;
                font-family: "Microsoft YaHei", sans-serif;
                border: 1px solid rgba(255,255,255,0.2);
                box-shadow: 0 6px 20px rgba(0,0,0,0.45);
                z-index: 2147483647;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.25s ease;
            }
            #ets-toast.ets-toast-on { opacity: 1; }
        `;
    }

    // 鎵嬪姩璋冭繃浠讳綍涓€椤癸紝灏遍€€鍑衡€滈璁炬€佲€濓紝鎸夐挳涓嶅啀楂樹寒銆?    // 澶村儚鐩稿叧鎺т欢涓嶅睘浜庤鎰熼璁撅紝甯?data-nonpreset 鐨勬帶浠舵敼鍔ㄤ笉瑙﹀彂閫€鍑洪璁俱€?    function markCustomPreset(e) {
        if (e && e.target && e.target.closest && e.target.closest('[data-nonpreset]')) return;
        if (config.preset === 'custom') return;
        config.preset = 'custom';
        saveConfig();
        refreshPresetButtons();
    }

    function refreshPresetButtons() {
        if (!panelEl) return;
        ['pc', 'mobile', 'minimal'].forEach(k => {
            const b = panelEl.querySelector('#ets-preset-' + k);
            if (b) b.classList.toggle('ets-preset-on', config.preset === k);
        });
    }

    function applyPreset(key) {
        const p = PRESETS[key];
        if (!p) return;
        Object.assign(config, p.cfg);
        config.columns = 'auto'; // v6.8.0锛氬鐢ㄩ璁惧悗鍥炲埌鑷姩鎶樺垪锛岄伩鍏嶆畫鐣欏浐瀹氬垪鏁?        config.preset = key;
        saveConfig();
        applyTitleStyle();
        updateTitle();
        createPanel();            // 閲嶅缓闈㈡澘锛岃鎵€鏈夋粦鏉?涓嬫媺鍚屾鍒版柊鍊?        panelEl.style.display = 'block';
    }

    // 闈㈡澘 HTML 鐢ㄦā鏉夸覆鎷艰锛岀敤鎴峰彲鎺х殑瀛楃涓诧紙澶村儚鍦板潃銆佽嚜瀹氫箟鏂囧瓧锛夊繀椤诲厛杞箟
    function escapeAttr(v) {
        return String(v == null ? '' : v)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    // 闈㈡澘鏄鹃殣锛氬垵濮?display 鏉ヨ嚜鏍峰紡琛紙none锛夛紝鍙湅鍐呰仈 style 浼氬垽閿欙紝
    // 棣栨鐐瑰嚮澶村儚/蹇嵎閿椂缁熶竴鎸夎绠楁牱寮忓垽鏂紝閬垮厤鈥滅偣涓€涓嬫病鍙嶅簲銆佽鐐逛袱涓嬧€濄€?    function isPanelVisible() {
        if (!panelEl) return false;
        if (panelEl.style.display === 'block') return true;
        if (panelEl.style.display === 'none') return false;
        try {
            return getComputedStyle(panelEl).display !== 'none';
        } catch (e) {
            return false;
        }
    }

    function clampPanelIntoView() {
        if (!panelEl) return;
        // 鍏堟樉绀哄啀閲忓昂瀵革紱鎵嬫満涓婃浘淇濆瓨鐨勬闈㈠潗鏍囧父鏁村潡椋炲嚭灞忓锛岃〃鐜颁负銆岃缃彍鍗曚笉鏄剧ず銆?        const vw = window.innerWidth || document.documentElement.clientWidth || 360;
        const vh = window.innerHeight || document.documentElement.clientHeight || 640;
        const isNarrow = vw <= 480;
        if (isNarrow) {
            // 灏忓睆寮哄埗宸﹀彸璐磋竟灞呬腑锛岄伩鍏?left 璁板繂鍊兼妸闈㈡澘鎺ㄥ埌灞忓
            panelEl.style.left = '12px';
            panelEl.style.right = '12px';
            panelEl.style.width = 'auto';
            const rect = panelEl.getBoundingClientRect();
            const h = rect.height || 360;
            let top = parseFloat(panelEl.style.top);
            if (!Number.isFinite(top)) top = 8;
            top = Math.max(8, Math.min(top, Math.max(8, vh - h - 8)));
            panelEl.style.top = top + 'px';
            return;
        }
        const rect = panelEl.getBoundingClientRect();
        const w = rect.width || 280;
        const h = rect.height || 360;
        let left = rect.left;
        let top = rect.top;
        // 鍑犱箮涓嶅彲瑙侊紙瀹介珮杩囧皬鎴栧畬鍏ㄥ湪灞忓锛夋椂閲嶇疆鍒板彸涓婇粯璁や綅
        if (w < 40 || h < 40 || left > vw - 40 || top > vh - 40 || left + w < 40 || top + h < 40) {
            left = Math.max(8, vw - w - 20);
            top = 80;
        }
        left = Math.max(4, Math.min(left, vw - Math.min(w, vw - 8)));
        top = Math.max(4, Math.min(top, vh - Math.min(h, vh - 8)));
        panelEl.style.left = left + 'px';
        panelEl.style.top = top + 'px';
        panelEl.style.right = 'auto';
    }


    // v6.8.12锛氱粺涓€銆佹姉骞叉壈鐨勬墦寮€璁剧疆鍏ュ彛锛圷ouTube 浼氭憳 DOM / 鐩?z-index锛?    function openSettingsPanel(forceShow) {
        try {
            if (!started) {
                try { start(); } catch (e) {}
            }
            // 鑺傜偣琚〉闈㈡憳鎺夋椂蹇呴』閲嶅缓
            if (!panelEl || !panelEl.isConnected) {
                try { createPanel(); } catch (e1) {
                    try { showToast('鍒涘缓璁剧疆闈㈡澘澶辫触: ' + (e1 && e1.message)); } catch (e2) {}
                    return false;
                }
            }
            const show = forceShow !== false;
            if (show) {
                // 灏介噺鎸傚埌 html锛岃閬?player 瀹瑰櫒 overflow/transform
                let host = document.documentElement || document.body;
                try {
                    const fs = getNativeFullscreenElement && getNativeFullscreenElement();
                    if (fs && fs !== document.documentElement && fs !== document.body &&
                        !(typeof NO_CHILD_RENDER_TAGS !== 'undefined' && NO_CHILD_RENDER_TAGS.has(fs.tagName))) {
                        host = fs;
                    }
                } catch (e) {}
                try { host.appendChild(panelEl); } catch (e) {
                    try { document.body.appendChild(panelEl); } catch (e2) {}
                }
                panelEl.style.cssText = [
                    'position:fixed',
                    'display:block',
                    'visibility:visible',
                    'opacity:1',
                    'z-index:2147483647',
                    'pointer-events:auto',
                    'top:80px',
                    'right:20px',
                    'left:auto',
                    'width:280px',
                    'max-width:calc(100vw - 24px)',
                    'max-height:calc(100vh - 24px)',
                    'background:rgba(20,20,20,0.96)',
                    'color:#eee',
                    'border:1px solid rgba(255,255,255,0.15)',
                    'border-radius:12px',
                    'box-shadow:0 8px 32px rgba(0,0,0,0.5)',
                    'font-size:13px',
                    'font-family:"Microsoft YaHei",sans-serif',
                    'box-sizing:border-box',
                    'overflow:hidden',
                    'transform:translateZ(0)',
                ].map(s => s + ' !important').join(';');
                if (gearEl) {
                    try {
                        (document.documentElement || document.body).appendChild(gearEl);
                    } catch (e) {}
                    gearEl.style.setProperty('display', 'flex', 'important');
                    gearEl.style.setProperty('z-index', '2147483646', 'important');
                    gearEl.style.setProperty('position', 'fixed', 'important');
                    gearEl.style.setProperty('top', '12px', 'important');
                    gearEl.style.setProperty('right', '12px', 'important');
                }
                requestAnimationFrame(() => {
                    try { clampPanelIntoView(); } catch (e) {}
                    setTimeout(() => { try { clampPanelIntoView(); } catch (e) {} }, 100);
                });
            } else {
                setPanelVisible(false);
            }
            return true;
        } catch (err) {
            try { console.warn('[ets] openSettingsPanel', err); } catch (e) {}
            try { showToast('鎵撳紑璁剧疆澶辫触锛岃鍒锋柊鍚庨噸璇?); } catch (e) {}
            return false;
        }
    }

    function setPanelVisible(show) {
        if (!panelEl) return;
        if (show) {
            openSettingsPanel(true);
        } else {
            panelEl.style.display = 'none';
            try { applyAvatarStyle(); } catch (e) {}
        }
    }

    function createPanel() {
        if (panelEl) panelEl.remove();
        const theme = getTheme();

        panelEl = document.createElement('div');
        panelEl.id = 'episode-title-settings-panel';
        panelEl.innerHTML = `
            <div class="ets-header">
                <span>馃摵 鏄剧ず璁剧疆</span>
                <span class="ets-close">鉁?/span>
            </div>
            <div class="ets-body">
                <div class="ets-divider">涓€閿璁?/div>
                <div class="ets-row">
                    <button id="ets-preset-pc" class="ets-half-btn">鐢佃剳</button>
                    <button id="ets-preset-mobile" class="ets-half-btn">鎵嬫満</button>
                    <button id="ets-preset-minimal" class="ets-half-btn">鏋佺畝</button>
                </div>
                <label><input type="checkbox" id="ets-enabled"> 鍚敤鏄剧ず</label>
                <label><input type="checkbox" id="ets-perSite"> 鎸夌綉绔欑嫭绔嬮厤缃?/label>

                <label>浣嶇疆</label>
                <select id="ets-position">
                    <option value="left">宸︿晶</option>
                    <option value="center">灞呬腑</option>
                    <option value="right">鍙充晶</option>
                </select>

                <label>鎺掑垪鏂瑰悜</label>
                <select id="ets-layout">
                    <option value="vertical">绔栨帓</option>
                    <option value="horizontal">妯帓</option>
                </select>

                <label>鏄剧ず鍐呭</label>
                <select id="ets-displayMode">
                    <option value="both">鍓у悕 + 闆嗘暟</option>
                    <option value="title">浠呭墽鍚?/option>
                    <option value="episode">浠呴泦鏁?/option>
                </select>
                <label><input type="checkbox" id="ets-compactEp"> 鍓у悕+闆嗘暟鍚堝苟鏄剧ず锛堢孩鏃?01锛涢暱鍓у悕鑷姩鍒嗗垪锛?/label>

                <label>涓婚</label>
                <select id="ets-theme">
                    ${Object.entries(THEMES).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}
                </select>

                <label>瀛椾綋澶у皬: <span id="ets-fontSize-val">${config.fontSize}</span>px</label>
                <div class="ets-range-row"><input type="range" id="ets-fontSize" min="16" max="80" value="${config.fontSize}"><button type="button" class="ets-lock-btn" data-lock-for="ets-fontSize" title="閿佸畾闃茶瑙? aria-label="閿佸畾">馃敁</button></div>

                <label>瀛椾綋绮楃粏</label>
                <select id="ets-fontWeight">
                    <option value="400">鏅€?/option>
                    <option value="700">绮椾綋</option>
                    <option value="900">鐗圭矖</option>
                </select>

                <label>鏂囧瓧棰滆壊</label>
                <input type="color" id="ets-color" value="${config.color}">

                <label>鑳屾櫙閫忔槑搴? <span id="ets-bgOpacity-val">${config.bgOpacity}</span></label>
                <div class="ets-range-row"><input type="range" id="ets-bgOpacity" min="0" max="1" step="0.05" value="${config.bgOpacity}"><button type="button" class="ets-lock-btn" data-lock-for="ets-bgOpacity" title="閿佸畾闃茶瑙? aria-label="閿佸畾">馃敁</button></div>

                <label>鍒楅棿璺? <span id="ets-colGap-val">${config.columnGap}</span>px</label>
                <div class="ets-range-row"><input type="range" id="ets-colGap" min="0" max="40" step="2" value="${config.columnGap}"><button type="button" class="ets-lock-btn" data-lock-for="ets-colGap" title="閿佸畾闃茶瑙? aria-label="閿佸畾">馃敁</button></div>
                <label>鍒楁暟</label>
                <select id="ets-columns">
                    <option value="auto">鑷姩锛堟斁涓嶄笅灏辨姌琛岋紝绔栨帓鑷姩鍒嗗垪锛?/option>
                    <option value="1">鍗曞垪锛堟í鎺掍笉鍒嗗垪锛岃秴闀胯嚜鍔ㄦ姌琛岋級</option>
                    <option value="2">鍙屽垪锛堟í鎺掓姌鎴?2 琛岋級</option>
                    <option value="3">涓夊垪锛堟í鎺掓姌鎴?3 琛岋級</option>
                </select>
                <label>闆嗘暟瀛楀彿: <span id="ets-epSize-val">${config.episodeFontSize || '鑷姩'}</span>${config.episodeFontSize ? 'px' : '锛?=鑷姩鈮堝墽鍚?0%锛?}</label>
                <div class="ets-range-row"><input type="range" id="ets-epSize" min="0" max="60" step="2" value="${config.episodeFontSize}"><button type="button" class="ets-lock-btn" data-lock-for="ets-epSize" title="閿佸畾闃茶瑙? aria-label="閿佸畾">馃敁</button></div>
                <label>鍨傜洿浣嶇疆: <span id="ets-offsetY-val">${config.offsetY}</span>%</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetY" min="0" max="100" value="${config.offsetY}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetY" title="閿佸畾闃茶瑙? aria-label="閿佸畾">馃敁</button></div>
                <label>鍨傜洿鍋忕Щ: <span id="ets-offsetYPx-val">${config.offsetYPx || 0}</span>px锛堟鏁颁笅绉伙級</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetYPx" min="-120" max="120" step="2" value="${config.offsetYPx || 0}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetYPx" title="閿佸畾闃茶瑙? aria-label="閿佸畾">馃敁</button></div>
                <label>姘村钩鍋忕Щ: <span id="ets-offsetXPx-val">${config.offsetXPx || 0}</span>px锛堟鏁板彸绉伙級</label>
                <div class="ets-range-row"><input type="range" id="ets-offsetXPx" min="-200" max="200" step="2" value="${config.offsetXPx || 0}"><button type="button" class="ets-lock-btn" data-lock-for="ets-offsetXPx" title="閿佸畾闃茶瑙? aria-label="閿佸畾">馃敁</button></div>

                <label>鑷畾涔夋枃瀛楋紙鐣欑┖鑷姩璇嗗埆锛?/label>
                <input type="text" id="ets-customText" placeholder="瑕嗙洊鑷姩璇嗗埆" value="${escapeAttr(config.customText)}">

                <label class="ets-divider">蹇嵎閿?/label>
                <label>鍒囨崲鏄剧ず: <span id="ets-hotkeyToggle" class="ets-kbd">${config.hotkeyToggle}</span> <button id="ets-setToggleKey" class="ets-mini-btn">淇敼</button></label>
                <label>鎵撳紑璁剧疆: <span id="ets-hotkeySettings" class="ets-kbd">${config.hotkeySettings}</span> <button id="ets-setSettingsKey" class="ets-mini-btn">淇敼</button></label>

                <label class="ets-divider">璁剧疆澶村儚</label>
                <label>澶村儚鍥剧墖鍦板潃锛堢暀绌?= 鍐呯疆澶村儚锛?/label>
                <img class="ets-avatar-preview" id="ets-avatarPreview" alt="">
                <input type="text" id="ets-avatarUrl" data-nonpreset placeholder="https://鈥?鍥剧墖鍦板潃" value="${escapeAttr(config.avatarUrl)}">
                <div class="ets-row">
                    <button id="ets-avatarUpload" class="ets-half-btn">涓婁紶鍥剧墖</button>
                    <button id="ets-avatarClear" class="ets-half-btn">娓呴櫎澶村儚</button>
                </div>
                <input type="file" id="ets-avatarFile" data-nonpreset accept="image/*" style="display:none">
                <label data-nonpreset><input type="checkbox" id="ets-hideFloatSettings"> 闅愯棌椤甸潰璁剧疆鎮诞鎸夐挳</label>
                <label data-nonpreset><input type="checkbox" id="ets-floatLocked"> 閿佸畾鎮诞璁剧疆浣嶇疆锛堣В閿佸悗鍙嫋鍔級</label>
                <div class="ets-row" data-nonpreset style="margin-top:4px">
                    <button id="ets-floatResetPos" class="ets-half-btn">閲嶇疆鎮诞浣嶇疆</button>
                </div>
                <label data-nonpreset><input type="checkbox" id="ets-avatarFsOnly"> 澶村儚浠呭湪鍏ㄥ睆鏄剧ず</label>
                <div class="ets-hint">澶村儚鎸夐挳鍗宠缃叆鍙ｏ紝鐐瑰畠鎵撳紑鏈潰鏉匡紱澶村儚琚殣钘忔椂鎸夊揩鎹烽敭 ${config.hotkeySettings} 鍙墦寮€鏈潰鏉裤€?/div>

                <label class="ets-divider">鍏朵粬</label>
                <label><input type="checkbox" id="ets-animation"> 鍚敤鍏ュ満鍔ㄧ敾</label>
                <label><input type="checkbox" id="ets-autoHideFullscreen"> 鍏ㄥ睆鏃堕殣钘忔爣棰橈紙榛樿鍏抽棴 = 鍏ㄥ睆涔熸樉绀猴級</label>
                <label><input type="checkbox" id="ets-fullscreenOnly"> 浠呭叏灞忔椂鏄剧ず鏍囬锛堢獥鍙ｆā寮忛殣钘忥級</label>
                <label><input type="checkbox" id="ets-touchMode"> 鍚敤瑙︽懜鎵嬪娍</label>
                <label><input type="checkbox" id="ets-uprightDigits"> 鏁板瓧绔栫珛鏄剧ず锛堜笉妯汉锛?/label>
                <label><input type="checkbox" id="ets-centerRestCols"> 棣栧垪灞呬腑锛屽叾浣欏垪闈犲垪搴曞榻?/label>
                <label>绔栨帓鎹㈠垪鏂瑰悜</label>
                <select id="ets-verticalDir">
                    <option value="lr">浠庡乏鍒板彸</option>
                    <option value="rl">浠庡彸鍒板乏</option>
                </select>
                <label><input type="checkbox" id="ets-replayAnim"> 鍒囬泦鏃堕噸鎾叆鍦哄姩鐢?/label>
                <label><input type="checkbox" id="ets-adaptive"> 灏忓睆鑷姩缂╁皬瀛楀彿</label>
                <label>娌夋蹈娣″嚭: <span id="ets-immersiveFade-val">${config.immersiveFade}</span>s锛?=甯告樉锛?/label>
                <div class="ets-range-row"><input type="range" id="ets-immersiveFade" min="0" max="60" step="5" value="${config.immersiveFade}"><button type="button" class="ets-lock-btn" data-lock-for="ets-immersiveFade" title="閿佸畾闃茶瑙? aria-label="閿佸畾">馃敁</button></div>

                <label class="ets-divider">淇濆瓨</label>
                <button id="ets-save">淇濆瓨璁剧疆</button>
                <div class="ets-hint">璋冩暣鍚庣珛鍗崇敓鏁堬紱鐐光€滀繚瀛樿缃€濅細鍐欏叆娌圭尨瀛樺偍锛堝苟鍙屽啓 localStorage 鍏滃簳锛夈€?/div>

                <label class="ets-divider">瀵煎叆/瀵煎嚭锛堝綋鍓嶇珯鐐癸級</label>
                <div class="ets-row">
                    <button id="ets-export" class="ets-half-btn">瀵煎嚭褰撳墠閰嶇疆</button>
                    <button id="ets-import" class="ets-half-btn">瀵煎叆閰嶇疆</button>
                </div>
                <input type="file" id="ets-fileInput" accept=".json" style="display:none">

                <label class="ets-divider">澶囦唤 / 鎭㈠锛堝惈鎵€鏈夌珯鐐癸級</label>
                <div class="ets-row">
                    <button id="ets-backup" class="ets-half-btn">澶囦唤鍏ㄩ儴閰嶇疆</button>
                    <button id="ets-restore" class="ets-half-btn">鎭㈠澶囦唤</button>
                </div>
                <input type="file" id="ets-backupInput" accept=".json" style="display:none">

                <button id="ets-reset">閲嶇疆榛樿</button>
                <div id="ets-detectState" class="ets-site-info">璇嗗埆缁撴灉 鈫?鍓у悕锛氣€斻€€闆嗘暟锛氣€?/div>
                <div class="ets-site-info">褰撳墠绔欑偣: ${location.hostname}銆€瀛樺偍: ${gmStoreReady() ? '娌圭尨瀛樺偍' : 'localStorage'}</div>
            </div>
        `;

        // 绉婚櫎鏃ф牱寮?        const oldStyle = document.getElementById('episode-title-panel-style');
        if (oldStyle) oldStyle.remove();

        const panelStyle = document.createElement('style');
        panelStyle.id = 'episode-title-panel-style';
        panelStyle.textContent = buildPanelCSS();
        document.head.appendChild(panelStyle);
        document.body.appendChild(panelEl);

        bindPanelEvents();
        enablePanelDrag();
        applyPanelPos();      // 鎭㈠涓婃鎷栧姩浣嶇疆锛屽苟澶瑰洖褰撳墠瑙嗗彛鍐?        refreshPresetButtons();
        refreshDetectState(); // 闈㈡澘涓€鎵撳紑灏辨槸鏈€鏂拌瘑鍒姸鎬?    }

    function bindPanelEvents() {
        panelEl.querySelector('.ets-close').onclick = () => { setPanelVisible(false); };

        const enabledEl = panelEl.querySelector('#ets-enabled');
        enabledEl.checked = config.enabled;
        enabledEl.onchange = () => { config.enabled = enabledEl.checked; saveConfig(); applyTitleStyle(); };

        const perSiteEl = panelEl.querySelector('#ets-perSite');
        perSiteEl.checked = config.perSite;
        perSiteEl.onchange = () => {
            config.perSite = perSiteEl.checked;
            saveConfig();
            location.reload();
        };

        const posEl = panelEl.querySelector('#ets-position');
        posEl.value = config.position;
        posEl.onchange = () => { config.position = posEl.value; saveConfig(); applyTitleStyle(); };

        const layoutEl = panelEl.querySelector('#ets-layout');
        layoutEl.value = config.layout;
        layoutEl.onchange = () => { config.layout = layoutEl.value; saveConfig(); applyTitleStyle(); };

        const dispEl = panelEl.querySelector('#ets-displayMode');
        dispEl.value = config.displayMode;
        dispEl.onchange = () => { config.displayMode = dispEl.value; saveConfig(); updateTitle(); };

        const themeEl = panelEl.querySelector('#ets-theme');
        themeEl.value = config.theme;
        themeEl.onchange = () => {
            config.theme = themeEl.value;
            const t = getTheme();
            config.color = t.color;
            saveConfig();
            applyTitleStyle();
            const wasVisible = isPanelVisible();
            createPanel();
            mountOverlays(); // 閲嶅缓鍚庣殑闈㈡澘瑕佹惉鍥炲綋鍓嶅叏灞忓涓?            if (wasVisible) panelEl.style.display = 'block';
        };

        const fsEl = panelEl.querySelector('#ets-fontSize');
        const fsVal = panelEl.querySelector('#ets-fontSize-val');

        fsEl.oninput = () => { config.fontSize = parseInt(fsEl.value); fsVal.textContent = config.fontSize; saveConfig(); applyTitleStyle(); };

        const fwEl = panelEl.querySelector('#ets-fontWeight');
        fwEl.value = config.fontWeight;
        fwEl.onchange = () => { config.fontWeight = fwEl.value; saveConfig(); applyTitleStyle(); };

        const colorEl = panelEl.querySelector('#ets-color');

        colorEl.onchange = () => { config.color = colorEl.value; saveConfig(); applyTitleStyle(); };

        const bgEl = panelEl.querySelector('#ets-bgOpacity');
        const bgVal = panelEl.querySelector('#ets-bgOpacity-val');
        bgEl.oninput = () => { config.bgOpacity = parseFloat(bgEl.value); bgVal.textContent = config.bgOpacity; saveConfig(); applyTitleStyle(); };

        const gapEl = panelEl.querySelector('#ets-colGap');
        const gapValEl = panelEl.querySelector('#ets-colGap-val');
        gapEl.oninput = () => {
            config.columnGap = parseInt(gapEl.value, 10);
            gapValEl.textContent = config.columnGap;
            saveConfig();
            applyTitleStyle();
        };

        const colEl = panelEl.querySelector('#ets-columns');
        if (colEl) {
            colEl.value = String(config.columns == null ? 'auto' : config.columns);
            colEl.onchange = () => {
                config.columns = colEl.value;
                saveConfig();
                updateTitle();
                applyTitleStyle();
            };
        }

        const epEl = panelEl.querySelector('#ets-epSize');
        const epValEl = panelEl.querySelector('#ets-epSize-val');
        epEl.oninput = () => {
            config.episodeFontSize = parseInt(epEl.value, 10);
            epValEl.textContent = config.episodeFontSize || '鑷姩';
            saveConfig();
            applyEpisodeFontSize();
        };

        const oyEl = panelEl.querySelector('#ets-offsetY');
        const oyVal = panelEl.querySelector('#ets-offsetY-val');
        oyEl.oninput = () => { config.offsetY = parseInt(oyEl.value, 10); oyVal.textContent = config.offsetY; saveConfig(); applyTitleStyle(); };

        const oyPxEl = panelEl.querySelector('#ets-offsetYPx');
        const oyPxVal = panelEl.querySelector('#ets-offsetYPx-val');
        if (oyPxEl && oyPxVal) {
            oyPxEl.oninput = () => {
                config.offsetYPx = parseInt(oyPxEl.value, 10) || 0;
                oyPxVal.textContent = config.offsetYPx;
                saveConfig();
                applyTitleStyle();
            };
        }

        const oxPxEl = panelEl.querySelector('#ets-offsetXPx');
        const oxPxVal = panelEl.querySelector('#ets-offsetXPx-val');
        if (oxPxEl && oxPxVal) {
            oxPxEl.oninput = () => {
                config.offsetXPx = parseInt(oxPxEl.value, 10) || 0;
                oxPxVal.textContent = config.offsetXPx;
                saveConfig();
                applyTitleStyle();
            };
        }

        const ctEl = panelEl.querySelector('#ets-customText');
        ctEl.value = config.customText;
        ctEl.onchange = () => { config.customText = ctEl.value; saveConfig(); updateTitle(); };

        const animEl = panelEl.querySelector('#ets-animation');
        animEl.checked = config.animation;
        animEl.onchange = () => { config.animation = animEl.checked; saveConfig(); };

        const fsHideEl = panelEl.querySelector('#ets-autoHideFullscreen');
        const fsOnlyEl = panelEl.querySelector('#ets-fullscreenOnly');
        fsHideEl.checked = config.autoHideFullscreen;
        fsOnlyEl.checked = config.fullscreenOnly === true;

        // v6.6锛氫袱椤逛簰鏂?鈥斺€?閮藉紑灏辩瓑浜庣獥鍙ｅ拰鍏ㄥ睆閮戒笉鏄剧ず锛堟案涔呴殣韬級锛屽嬀涓€涓嚜鍔ㄥ叧鍙︿竴涓?        fsHideEl.onchange = () => {
            config.autoHideFullscreen = fsHideEl.checked;
            if (config.autoHideFullscreen) {
                config.fullscreenOnly = false;
                fsOnlyEl.checked = false;
            }
            saveConfig();
            checkFullscreen();
        };
        fsOnlyEl.onchange = () => {
            config.fullscreenOnly = fsOnlyEl.checked;
            if (config.fullscreenOnly) {
                config.autoHideFullscreen = false;
                fsHideEl.checked = false;
            }
            saveConfig();
            checkFullscreen();
        };

        const touchEl = panelEl.querySelector('#ets-touchMode');
        touchEl.checked = config.touchMode;
        touchEl.onchange = () => { config.touchMode = touchEl.checked; saveConfig(); };


        // 婊戞潌閿佸畾锛氿煍?闃茶瑙︼紙鐘舵€佸啓鍏?config.sliderLocks锛?        if (!config.sliderLocks || typeof config.sliderLocks !== 'object') config.sliderLocks = {};
        function applySliderLock(rid, locked) {
            const input = panelEl.querySelector('#' + rid);
            const btn = panelEl.querySelector('.ets-lock-btn[data-lock-for="' + rid + '"]');
            if (!input || !btn) return;
            input.disabled = !!locked;
            btn.textContent = locked ? '馃敀' : '馃敁';
            btn.classList.toggle('ets-locked', !!locked);
            btn.title = locked ? '宸查攣瀹氾紙鐐规寜瑙ｉ攣锛? : '閿佸畾闃茶瑙?;
            config.sliderLocks[rid] = !!locked;
        }
        panelEl.querySelectorAll('.ets-lock-btn').forEach(btn => {
            const rid = btn.getAttribute('data-lock-for');
            applySliderLock(rid, !!config.sliderLocks[rid]);
            btn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                const next = !config.sliderLocks[rid];
                applySliderLock(rid, next);
                saveConfig();
            };
        });

        panelEl.querySelector('#ets-preset-pc').onclick = () => applyPreset('pc');
        panelEl.querySelector('#ets-preset-mobile').onclick = () => applyPreset('mobile');
        panelEl.querySelector('#ets-preset-minimal').onclick = () => applyPreset('minimal');
        // 浠讳綍婊戞潌/寮€鍏?涓嬫媺琚墜鍔ㄦ敼鍔紝鍗宠涓鸿嚜瀹氫箟閰嶇疆
        panelEl.addEventListener('input', markCustomPreset);
        panelEl.addEventListener('change', markCustomPreset);

        const uprightEl = panelEl.querySelector('#ets-uprightDigits');
        uprightEl.checked = config.uprightDigits !== false;
        uprightEl.onchange = () => { config.uprightDigits = uprightEl.checked; saveConfig(); applyTitleStyle(); };

        const restColsEl = panelEl.querySelector('#ets-centerRestCols');
        restColsEl.checked = config.centerRestCols !== false;
        restColsEl.onchange = () => {
            config.centerRestCols = restColsEl.checked;
            saveConfig();
            lastRenderedText = null; // 寮哄埗閲嶆帓鍒楃洅锛屼笉鑳芥部鐢ㄤ笂涓€娆＄殑 DOM 缂撳瓨
            updateTitle();
            applyTitleStyle();
        };

        const vdirEl = panelEl.querySelector('#ets-verticalDir');
        if (vdirEl) {
            vdirEl.value = config.verticalDir === 'rl' ? 'rl' : 'lr';
            vdirEl.onchange = () => { config.verticalDir = vdirEl.value === 'rl' ? 'rl' : 'lr'; saveConfig(); applyTitleStyle(); };
        }

        const compactEl = panelEl.querySelector('#ets-compactEp');
        if (compactEl) {
            compactEl.checked = config.compactEp !== false;
            compactEl.onchange = () => {
                config.compactEp = compactEl.checked;
                saveConfig();
                updateTitle();
                applyTitleStyle();
            };
        }

        const replayEl = panelEl.querySelector('#ets-replayAnim');
        replayEl.checked = config.replayOnEpisodeChange;
        replayEl.onchange = () => { config.replayOnEpisodeChange = replayEl.checked; saveConfig(); };

        const adaptEl = panelEl.querySelector('#ets-adaptive');
        adaptEl.checked = config.adaptiveFontSize;
        adaptEl.onchange = () => { config.adaptiveFontSize = adaptEl.checked; saveConfig(); applyTitleStyle(); };

        const fadeEl = panelEl.querySelector('#ets-immersiveFade');
        const fadeValEl = panelEl.querySelector('#ets-immersiveFade-val');
        fadeEl.oninput = () => {
            config.immersiveFade = parseInt(fadeEl.value, 10);
            fadeValEl.textContent = config.immersiveFade;
            saveConfig();
            applyTitleStyle();
        };

        // v6.0 淇濆瓨閫夐」锛氭樉寮忚惤鐩?+ 绔嬪嵆閲嶇粯 + 杞绘彁绀猴紝閬垮厤鐢ㄦ埛涓嶇‘瀹氭湁娌℃湁瀛樹笂
        panelEl.querySelector('#ets-save').onclick = () => {
            const ok = saveConfig();
            applyTitleStyle();
            applyAvatarStyle();
            updateTitle();
            showToast(ok ? '璁剧疆宸蹭繚瀛橈紙閲嶅惎娴忚鍣ㄥ悗渚濈劧鐢熸晥锛? : '淇濆瓨澶辫触锛氭祻瑙堝櫒鎴栨墿灞曟嫆缁濆啓鍏ュ瓨鍌?);
        };

        // v6.0 璁剧疆澶村儚
        const avUrlEl = panelEl.querySelector('#ets-avatarUrl');
        if (avUrlEl) {
            avUrlEl.onchange = () => {
                const v = sanitizeAvatarUrl(avUrlEl.value.trim());
                config.avatarUrl = v;
                avUrlEl.value = v;
                saveConfig();
                applyAvatarStyle();
                refreshAvatarPreview();
                showToast(v ? '澶村儚鍦板潃宸叉洿鏂? : '宸叉仮澶嶅唴缃ご鍍?);
            };
        }

        const floatEl = panelEl.querySelector('#ets-hideFloatSettings');
        if (floatEl) {
            // v6.8.19锛氬嬀閫?= 闅愯棌锛涢厤缃敭娌跨敤 showFloatingSettings锛屾棫瀛樻。涓嶇敤杩佺Щ
            floatEl.checked = config.showFloatingSettings === false;
            floatEl.onchange = () => {
                config.showFloatingSettings = !floatEl.checked;
                saveConfig();
                applyAvatarStyle();
                try { showToast(config.showFloatingSettings ? '宸叉樉绀洪〉闈㈡偓娴缃? : '宸查殣钘忛〉闈㈡偓娴缃紝鍙敤 Alt+S 鎴栨补鐚磋彍鍗曟墦寮€璁剧疆'); } catch (e) {}
            };
        }
        const floatLockEl = panelEl.querySelector('#ets-floatLocked');
        if (floatLockEl) {
            floatLockEl.checked = config.floatingSettingsLocked !== false;
            floatLockEl.onchange = () => {
                config.floatingSettingsLocked = floatLockEl.checked;
                saveConfig();
                applyAvatarStyle();
                try { showToast(floatLockEl.checked ? '鎮诞浣嶇疆宸查攣瀹? : '宸茶В閿侊紝鍙嫋鍔ㄦ偓娴寜閽?); } catch (e) {}
            };
        }
        const floatResetBtn = panelEl.querySelector('#ets-floatResetPos');
        if (floatResetBtn) {
            floatResetBtn.onclick = () => {
                try { rawSet(KV_GEAR_POS, ''); } catch (e) {}
                try { applyGearPosition(); } catch (e) {}
                try { showToast('宸查噸缃埌鍙充笂瑙?); } catch (e) {}
            };
        }
        const avFsEl = panelEl.querySelector('#ets-avatarFsOnly');
        if (avFsEl) {
            avFsEl.checked = config.avatarFullscreenOnly !== false;
            avFsEl.onchange = () => {
                config.avatarFullscreenOnly = avFsEl.checked;
                saveConfig();
                applyAvatarStyle();
            };
        }

        const avFileEl = panelEl.querySelector('#ets-avatarFile');
        const avUploadBtn = panelEl.querySelector('#ets-avatarUpload');
        if (avUploadBtn && avFileEl) {
            avUploadBtn.onclick = () => avFileEl.click();
            avFileEl.onchange = (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                // dataURL 瑕佽繘 localStorage锛屽厛鍘嬫垚 128脳128 鍐嶅瓨锛岄伩鍏嶅ぇ鍥炬拺鐖嗛厤棰?                const reader = new FileReader();
                reader.onload = (ev) => {
                    const dataUrl = String(ev.target.result || '');
                    const img = new Image();
                    img.onload = () => {
                        try {
                            const size = 128;
                            const canvas = document.createElement('canvas');
                            canvas.width = size;
                            canvas.height = size;
                            const ctx = canvas.getContext('2d');
                            const s = Math.min(img.width, img.height) || size;
                            ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
                            config.avatarUrl = canvas.toDataURL('image/jpeg', 0.85);
                        } catch (err) {
                            config.avatarUrl = dataUrl; // canvas 涓嶅彲鐢ㄦ椂閫€鍥炲師鍥?dataURL
                        }
                        saveConfig();
                        applyAvatarStyle();
                        if (panelEl) {
                            const u = panelEl.querySelector('#ets-avatarUrl');
                            if (u) u.value = config.avatarUrl;
                        }
                        refreshAvatarPreview();
                        showToast('澶村儚宸叉洿鏂?);
                    };
                    img.onerror = () => showToast('鍥剧墖璇诲彇澶辫触');
                    img.src = dataUrl;
                };
                reader.readAsDataURL(file);
                avFileEl.value = '';
            };
        }

        const avClearBtn = panelEl.querySelector('#ets-avatarClear');
        if (avClearBtn) {
            avClearBtn.onclick = () => {
                config.avatarUrl = '';
                saveConfig();
                applyAvatarStyle();
                if (avUrlEl) avUrlEl.value = '';
                refreshAvatarPreview();
                showToast('宸叉仮澶嶅唴缃ご鍍?);
            };
        }

        refreshAvatarPreview();

        panelEl.querySelector('#ets-setToggleKey').onclick = () => {
            waitingForKey = 'toggle';
            panelEl.querySelector('#ets-hotkeyToggle').textContent = '鎸変笅缁勫悎閿?..';
        };
        panelEl.querySelector('#ets-setSettingsKey').onclick = () => {
            waitingForKey = 'settings';
            panelEl.querySelector('#ets-hotkeySettings').textContent = '鎸変笅缁勫悎閿?..';
        };

        // 瀵煎嚭褰撳墠绔欑偣锛氫互娌圭尨瀛樺偍閲岀殑鐪熷疄鍊间负鍑嗭紙鏃х増鐩存帴鍐欏唴瀛?config锛屾病鐐逛繚瀛樻椂浼氳惤鎴愰粯璁ゅ€硷級
        panelEl.querySelector('#ets-export').onclick = () => {
            const siteKey = siteStoreKey(config.perSite);
            const data = {};
            data[siteKey] = rawGet(siteKey) || JSON.stringify(config);
            data[KV_GLOBAL] = rawGet(KV_GLOBAL) || JSON.stringify(pickGlobal(config));
            downloadJsonFile(backupEnvelope('site', data), `episode-title-config-${location.hostname}-${Date.now()}.json`);
        };

        const fileInput = panelEl.querySelector('#ets-fileInput');
        panelEl.querySelector('#ets-import').onclick = () => fileInput.click();
        fileInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const box = readBackupBox(JSON.parse(ev.target.result));
                    const n = applyStoredSnapshot(box.data);
                    if (!n) throw new Error('empty');
                    alert(`宸插鍏?${n} 椤归厤缃紝椤甸潰灏嗗埛鏂扮敓鏁坄);
                    location.reload();
                } catch (err) {
                    alert('閰嶇疆鏂囦欢鏃犳晥锛?);
                }
            };
            reader.readAsText(file);
            fileInput.value = '';
        };

        // 澶囦唤 / 鎭㈠锛氳法绔欑偣鍏ㄩ噺锛堟崲璁惧銆侀噸瑁呫€佹崲娴忚鍣ㄦ椂鐢級
        const backupInput = panelEl.querySelector('#ets-backupInput');
        panelEl.querySelector('#ets-backup').onclick = () => {
            const data = storedSnapshot();
            const n = Object.keys(data).length;
            if (!n) { alert('娌℃湁璇诲埌浠讳綍宸蹭繚瀛橀厤缃?); return; }
            downloadJsonFile(backupEnvelope('full', data), `episode-title-backup-${Date.now()}.json`);
            alert(`宸插鍑?${n} 椤归厤缃紙鍚墍鏈夌珯鐐癸級锛岄噸瑁呭悗鍙偣銆屾仮澶嶅浠姐€嶅鍏);
        };
        panelEl.querySelector('#ets-restore').onclick = () => backupInput.click();
        backupInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const box = readBackupBox(JSON.parse(ev.target.result));
                    if (box.script && box.script !== BACKUP_SCRIPT && !confirm(`杩欎唤澶囦唤鏉ヨ嚜 ${box.script}锛屼粛瑕佸鍏ュ悧锛焋)) return;
                    const n = applyStoredSnapshot(box.data);
                    if (!n) throw new Error('empty');
                    alert(`宸叉仮澶?${n} 椤归厤缃紝椤甸潰灏嗗埛鏂扮敓鏁坄);
                    location.reload();
                } catch (err) {
                    alert('澶囦唤鏂囦欢鏃犳晥锛?);
                }
            };
            reader.readAsText(file);
            backupInput.value = '';
        };

        panelEl.querySelector('#ets-reset').onclick = () => {
            if (confirm('纭閲嶇疆涓洪粯璁ら厤缃紵')) {
                config = Object.assign({}, DEFAULTS);
                saveConfig();
                location.reload();
            }
        };
    }

    // 闈㈡澘鎷栨嫿锛堥紶鏍?+ 瑙︽懜锛? 浣嶇疆璁板繂锛堝悓鏍疯蛋 GM 瀛樺偍锛岄伩鍏嶈娓呯悊绔欑偣鏁版嵁甯﹁蛋锛?    function savePanelPos(x, y) {
        rawSet(KV_PANEL_POS, JSON.stringify({ x: Math.round(x), y: Math.round(y) }));
    }

    // 绐楀彛鍙兘姣斾笂娆℃洿灏忥紝鎭㈠鏃跺す鍥炲彲瑙嗚寖鍥达紝閬垮厤闈㈡澘琚尓鍑哄睆澶栨壘涓嶅洖鏉?    function applyPanelPos() {
        if (!panelEl) return;
        const vw = window.innerWidth || 360;
        const vh = window.innerHeight || 640;
        // 鎵嬫満绔笉鎭㈠妗岄潰鍧愭爣锛岀粺涓€璧?clamp 鐨勫眳涓创杈圭瓥鐣ワ紝閬垮厤銆屾墦寮€浜嗕絾鐪嬩笉瑙併€?        if (vw <= 480) {
            panelEl.style.left = '12px';
            panelEl.style.right = '12px';
            panelEl.style.top = '8px';
            return;
        }
        let pos = null;
        try { pos = JSON.parse(rawGet(KV_PANEL_POS) || 'null'); } catch (e) { return; }
        if (!pos || typeof pos.x !== 'number' || typeof pos.y !== 'number') return;
        panelEl.style.left = Math.max(4, Math.min(vw - 80, pos.x)) + 'px';
        panelEl.style.top = Math.max(4, Math.min(vh - 80, pos.y)) + 'px';
        panelEl.style.right = 'auto';
    }

    function enablePanelDrag() {
        const header = panelEl.querySelector('.ets-header');
        let dragging = false, sx, sy, ox, oy;
        let lastX = null, lastY = null;

        const start = (x, y) => {
            dragging = true;
            const rect = panelEl.getBoundingClientRect();
            sx = x; sy = y; ox = rect.left; oy = rect.top;
        };
        const move = (x, y) => {
            if (!dragging) return;
            lastX = ox + x - sx;
            lastY = oy + y - sy;
            panelEl.style.left = lastX + 'px';
            panelEl.style.top = lastY + 'px';
            panelEl.style.right = 'auto';
        };
        const end = () => {
            if (dragging && lastX !== null) savePanelPos(lastX, lastY);
            dragging = false;
        };

        header.addEventListener('mousedown', e => start(e.clientX, e.clientY));
        document.addEventListener('mousemove', e => move(e.clientX, e.clientY));
        document.addEventListener('mouseup', end);

        header.addEventListener('touchstart', e => {
            const t = e.touches[0];
            start(t.clientX, t.clientY);
        }, { passive: true });
        header.addEventListener('touchmove', e => {
            const t = e.touches[0];
            move(t.clientX, t.clientY);
        }, { passive: true });
        header.addEventListener('touchend', end);
    }

    // 蹇嵎閿崟鑾?    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (waitingForKey) { // Esc 鍙栨秷褰曞叆锛屾妸鏂囨杩樺師鎴愬師蹇嵎閿?                const which = waitingForKey;
                const span = panelEl && panelEl.querySelector(which === 'toggle' ? '#ets-hotkeyToggle' : '#ets-hotkeySettings');
                if (span) span.textContent = which === 'toggle' ? config.hotkeyToggle : config.hotkeySettings;
                waitingForKey = null;
                return;
            }
            if (isPanelVisible()) setPanelVisible(false);
            return;
        }

        if (waitingForKey) {
            e.preventDefault();
            const parts = [];
            if (e.ctrlKey) parts.push('Ctrl');
            if (e.altKey) parts.push('Alt');
            if (e.shiftKey) parts.push('Shift');
            if (e.metaKey) parts.push('Meta');
            if (!['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) {
                parts.push(e.key.toUpperCase());
                const combo = parts.join('+');
                if (waitingForKey === 'toggle') {
                    config.hotkeyToggle = combo;
                    panelEl.querySelector('#ets-hotkeyToggle').textContent = combo;
                } else {
                    config.hotkeySettings = combo;
                    panelEl.querySelector('#ets-hotkeySettings').textContent = combo;
                }
                saveConfig();
                waitingForKey = null;
            }
            return;
        }

        const toggleParts = config.hotkeyToggle.split('+');
        const setParts = config.hotkeySettings.split('+');

        function matchCombo(parts) {
            return parts.includes('Ctrl') === e.ctrlKey &&
                parts.includes('Alt') === e.altKey &&
                parts.includes('Shift') === e.shiftKey &&
                parts.includes('Meta') === e.metaKey &&
                parts[parts.length - 1] === e.key.toUpperCase();
        }

        if (matchCombo(toggleParts)) {
            e.preventDefault();
            config.enabled = !config.enabled;
            saveConfig();
            applyTitleStyle();
        }
        if (matchCombo(setParts)) {
            e.preventDefault();
            if (isPanelVisible()) setPanelVisible(false);
            else openSettingsPanel(true);
        }
    });

    // ============ 璁剧疆澶村儚鎸夐挳锛坴6.0 鍙栦唬榻胯疆锛?============
    // 澶村儚鍥剧墖锛氱敤鎴峰～鐨?http(s) / data:image 鍦板潃浼樺厛锛岀暀绌烘垨闈炴硶鏃剁敤鍐呯疆 SVG 澶村儚銆?    const AVATAR_FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
        '<circle cx="32" cy="32" r="32" fill="#1a1a1a"/>' +
        '<text x="32" y="42" text-anchor="middle" font-size="34" font-weight="700" ' +
        'fill="#f0f0f0" font-family="system-ui,-apple-system,sans-serif">鍓?/text>' +
        '</svg>'
    );

    function sanitizeAvatarUrl(v) {
        const s = String(v || '').trim();
        if (!s) return '';
        if (/^https?:\/\//i.test(s) || /^data:image\//i.test(s) || /^blob:/i.test(s)) return s;
        return '';
    }

    function resolveAvatarSrc() {
        return sanitizeAvatarUrl(config.avatarUrl) || AVATAR_FALLBACK;
    }

    function refreshAvatarPreview() {
        if (!panelEl) return;
        const img = panelEl.querySelector('#ets-avatarPreview');
        if (img) img.src = resolveAvatarSrc();
    }


    const KV_GEAR_POS = 'ets.gearPos';

    function loadGearPos() {
        try {
            const pos = JSON.parse(rawGet(KV_GEAR_POS) || 'null');
            if (pos && typeof pos.x === 'number' && typeof pos.y === 'number') return pos;
        } catch (e) {}
        return null;
    }

    function saveGearPos(x, y) {
        rawSet(KV_GEAR_POS, JSON.stringify({ x: Math.round(x), y: Math.round(y) }));
    }

    function applyGearPosition() {
        if (!gearEl) return;
        const pos = loadGearPos();
        const vw = window.innerWidth || 360;
        const vh = window.innerHeight || 640;
        const size = 40;
        if (pos) {
            const left = Math.max(4, Math.min(vw - size - 4, pos.x));
            const top = Math.max(4, Math.min(vh - size - 4, pos.y));
            gearEl.style.left = left + 'px';
            gearEl.style.top = top + 'px';
            gearEl.style.right = 'auto';
            gearEl.style.bottom = 'auto';
        } else {
            gearEl.style.top = '12px';
            gearEl.style.right = '12px';
            gearEl.style.left = 'auto';
            gearEl.style.bottom = 'auto';
        }
        const locked = config.floatingSettingsLocked !== false;
        gearEl.style.cursor = locked ? 'pointer' : 'move';
        gearEl.title = locked
            ? '鏄剧ず璁剧疆锛堝凡閿佸畾浣嶇疆锛岀偣鍑绘墦寮€锛?
            : '鏄剧ず璁剧疆锛堝彲鎷栧姩锛涢潰鏉夸腑鍙攣瀹氫綅缃級';
    }

    function enableGearDrag() {
        if (!gearEl || gearEl.dataset.etsDragBound === '1') return;
        gearEl.dataset.etsDragBound = '1';
        let dragging = false;
        let moved = false;
        let sx = 0, sy = 0, ox = 0, oy = 0;

        const onDown = (clientX, clientY) => {
            if (config.floatingSettingsLocked !== false) return false;
            if (config.showFloatingSettings === false) return false;
            dragging = true;
            moved = false;
            const rect = gearEl.getBoundingClientRect();
            sx = clientX;
            sy = clientY;
            ox = rect.left;
            oy = rect.top;
            gearEl.style.transition = 'none';
            return true;
        };
        const onMove = (clientX, clientY) => {
            if (!dragging) return;
            const dx = clientX - sx;
            const dy = clientY - sy;
            if (!moved && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) moved = true;
            if (!moved) return;
            const vw = window.innerWidth || 360;
            const vh = window.innerHeight || 640;
            const size = gearEl.offsetWidth || 40;
            let left = ox + dx;
            let top = oy + dy;
            left = Math.max(4, Math.min(vw - size - 4, left));
            top = Math.max(4, Math.min(vh - size - 4, top));
            gearEl.style.left = left + 'px';
            gearEl.style.top = top + 'px';
            gearEl.style.right = 'auto';
            gearEl.style.bottom = 'auto';
        };
        const onUp = () => {
            if (!dragging) return;
            dragging = false;
            gearEl.style.transition = 'transform 0.2s ease';
            if (moved) {
                const rect = gearEl.getBoundingClientRect();
                saveGearPos(rect.left, rect.top);
                try { showToast('鎮诞浣嶇疆宸蹭繚瀛?); } catch (e) {}
            }
            // 鑻ュ彂鐢熻繃鎷栧姩锛岀煭鏆傛爣璁帮紝閬垮厤 mouseup 鍚庣殑 click 璇紑闈㈡澘
            if (moved) {
                gearEl.dataset.etsJustDragged = '1';
                setTimeout(() => { if (gearEl) delete gearEl.dataset.etsJustDragged; }, 280);
            }
        };

        gearEl.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            if (onDown(e.clientX, e.clientY)) {
                e.preventDefault();
                e.stopPropagation();
            }
        }, true);
        document.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY), true);
        document.addEventListener('mouseup', onUp, true);

        gearEl.addEventListener('touchstart', (e) => {
            const t = e.touches[0];
            if (!t) return;
            if (onDown(t.clientX, t.clientY)) {
                // 涓?preventDefault锛岄伩鍏嶅奖鍝嶆粴鍔紱鐪熸鎷栧姩鏃跺湪 touchmove 閲屽鐞?            }
        }, { passive: true, capture: true });
        document.addEventListener('touchmove', (e) => {
            if (!dragging) return;
            const t = e.touches[0];
            if (!t) return;
            onMove(t.clientX, t.clientY);
            if (moved && e.cancelable) e.preventDefault();
        }, { passive: false, capture: true });
        document.addEventListener('touchend', onUp, true);
        document.addEventListener('touchcancel', onUp, true);

        window.addEventListener('resize', () => {
            try { applyGearPosition(); } catch (e) {}
        });
    }

    // 澶村儚鎸夐挳鐨勬樉闅愶細榛樿鍙窡鍏ㄥ睆锛涘叧鎺夆€滀粎鍏ㄥ睆鏄剧ず鈥濆悗甯搁┗
    function applyAvatarStyle() {
        if (!gearEl) return;
        // v6.8.16锛氭€诲紑鍏冲叧闂垯瀹屽叏闅愯棌鎮诞鎸夐挳
        if (config.showFloatingSettings === false) {
            gearEl.style.display = 'none';
            return;
        }
        const show = config.avatarFullscreenOnly === false ? true : isFullscreen();
        gearEl.style.display = show ? 'flex' : 'none';
        const img = gearEl.querySelector('img');
        if (img) {
            const src = resolveAvatarSrc();
            if (img.getAttribute('src') !== src) img.src = src;
        }
        try { applyGearPosition(); } catch (e) {}
    }

    let toastTimer = null;
    function showToast(msg) {
        const host = getOverlayHost() || document.body;
        let el = document.getElementById('ets-toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'ets-toast';
        }
        if (el.parentElement !== host) host.appendChild(el);
        el.textContent = msg;
        el.classList.add('ets-toast-on');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('ets-toast-on'), 1400);
    }

    function createGearButton() {
        const btn = document.createElement('div');
        gearEl = btn;
        btn.id = 'episode-title-gear';
        btn.title = '鏄剧ず璁剧疆锛堢偣鍑绘墦寮€锛?;
        btn.style.cssText = `
            position: fixed;
            top: 12px;
            right: 12px;
            width: 40px;
            height: 40px;
            background: rgba(0,0,0,0.45);
            border: 1px solid rgba(255,255,255,0.45);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            cursor: pointer;
            z-index: 2147483646;
            color: #fff;
            box-shadow: 0 2px 10px rgba(0,0,0,0.45);
            transition: transform 0.2s ease;
        `;
        const img = document.createElement('img');
        img.alt = '';
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;';
        btn.appendChild(img);
        btn.onmouseenter = () => btn.style.transform = 'scale(1.08)';
        btn.onmouseleave = () => btn.style.transform = 'scale(1)';
        const openPanel = (e) => {
            try { if (e) { e.preventDefault(); e.stopPropagation(); } } catch (err) {}
            // 鍒氭嫋瀹屾澗鎵嬭Е鍙戠殑 click 涓嶆墦寮€闈㈡澘
            if (gearEl && gearEl.dataset.etsJustDragged === '1') return;
            try {
                if (isPanelVisible()) setPanelVisible(false);
                else openSettingsPanel(true);
            } catch (err) {
                try { showToast('鎵撳紑璁剧疆澶辫触锛岃鐢ㄦ补鐚磋彍鍗曟垨 Alt+S'); } catch (e2) {}
            }
        };
        btn.addEventListener('click', openPanel, true);
        btn.addEventListener('mousedown', (e) => { try { e.stopPropagation(); } catch (err) {} }, true);
        // 鎸傚埌 html锛屽噺灏戣 YouTube #player 瀹瑰櫒瑁佸壀鐨勬鐜?        try {
            (document.documentElement || document.body).appendChild(btn);
        } catch (e) {
            document.body.appendChild(btn);
        }
        try { enableGearDrag(); } catch (e) {}
        applyAvatarStyle();
    }

    // ============ 鏍囬瑙︽懜鎵嬪娍 ============
    function bindTitleTouch() {
        if (!config.touchMode) return;
        let startX = 0, startY = 0, startT = 0;

        document.addEventListener('touchstart', (e) => {
            const t = e.touches[0];
            startX = t.clientX;
            startY = t.clientY;
            startT = Date.now();
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            const t = e.changedTouches[0];
            const dx = t.clientX - startX;
            const dy = t.clientY - startY;
            const dt = Date.now() - startT;

            // 宸︿晶杈圭紭鍙虫粦锛氬垏鎹㈡樉绀?            if (startX < 40 && dx > 60 && Math.abs(dy) < 40 && dt < 400) {
                config.enabled = !config.enabled;
                saveConfig();
                applyTitleStyle();
            }
        }, { passive: true });

        // 鍙屽嚮鏍囬闅愯棌锛坧ointer-events 缁熶竴鐢?applyTitleStyle 璁＄畻锛岄伩鍏嶈 cssText 瑕嗙洊锛?        let lastTap = 0;
        titleEl.addEventListener('touchend', () => {
            const now = Date.now();
            if (now - lastTap < 300) {
                config.enabled = false;
                saveConfig();
                applyTitleStyle();
            }
            lastTap = now;
        });
    }

    // ============ 娌圭尨鑿滃崟锛堟墜鏈虹涓诲叆鍙ｏ級 ============
    // 鎵嬫満涓婂揩鎹烽敭涓嶅彲鐢ㄣ€佸ご鍍忛粯璁や粎鍏ㄥ睆鏄剧ず锛岀敤鎴峰父鎵句笉鍒拌缃叆鍙ｃ€?    // 閫氳繃 Tampermonkey / Violentmonkey 鐨勮剼鏈彍鍗曟毚闇插父鐢ㄦ搷浣溿€?    let menuIds = [];
    function refreshMenuCommands() {
        try {
            if (typeof GM_unregisterMenuCommand === 'function') {
                menuIds.forEach(id => { try { GM_unregisterMenuCommand(id); } catch (e) {} });
            }
        } catch (e) {}
        menuIds = [];
        if (typeof GM_registerMenuCommand !== 'function') return;

        const add = (label, fn) => {
            try {
                const id = GM_registerMenuCommand(label, fn);
                if (id != null) menuIds.push(id);
            } catch (e) {}
        };

        add('馃摵 鎵撳紑璁剧疆闈㈡澘', () => {
            const ok = openSettingsPanel(true);
            try { showToast(ok ? '宸叉墦寮€璁剧疆' : '鎵撳紑璁剧疆澶辫触锛岃鍒锋柊椤甸潰閲嶈瘯'); } catch (e) {}
        });

        add(config.enabled ? '鈴?鍏抽棴鍓ч泦鏄剧ず' : '鈻讹笍 寮€鍚墽闆嗘樉绀?, () => {
            config.enabled = !config.enabled;
            saveConfig();
            applyTitleStyle();
            showToast(config.enabled ? '宸插紑鍚樉绀? : '宸插叧闂樉绀?);
            refreshMenuCommands();
        });

        add('馃摫 搴旂敤鎵嬫満棰勮', () => {
            if (typeof applyPreset === 'function') {
                applyPreset('mobile');
            } else {
                // 鍏滃簳锛氱洿鎺ュ啓鍏ユ墜鏈洪璁惧弬鏁?                Object.assign(config, {
                    layout: 'vertical', offsetY: 44, fontSize: 26, fontWeight: 700,
                    bgOpacity: 0.35, adaptiveFontSize: true, immersiveFade: 10,
                    episodeFontSize: 0, columnGap: 4, preset: 'mobile',
                });
                saveConfig();
                applyTitleStyle();
                if (panelEl) createPanel();
            }
            showToast('宸插簲鐢ㄦ墜鏈洪璁?);
            refreshMenuCommands();
        });

        add(config.avatarFullscreenOnly !== false ? '馃憗 澶村儚鏀逛负甯搁┗鏄剧ず' : '馃憗 澶村儚浠呭叏灞忔樉绀?, () => {
            config.avatarFullscreenOnly = !(config.avatarFullscreenOnly !== false);
            saveConfig();
            applyAvatarStyle();
            showToast(config.avatarFullscreenOnly ? '澶村儚浠呭叏灞忔樉绀? : '澶村儚甯搁┗鏄剧ず');
            refreshMenuCommands();
        });

        add(config.touchMode ? '鉁?鍏抽棴瑙︽懜鎵嬪娍' : '鉁?寮€鍚Е鎽告墜鍔?, () => {
            config.touchMode = !config.touchMode;
            saveConfig();
            showToast(config.touchMode ? '瑙︽懜鎵嬪娍宸插紑' : '瑙︽懜鎵嬪娍宸插叧');
            refreshMenuCommands();
        });
    }

    // ============ 鍒濆鍖?============
    function init() {
        if (config._needsSave) saveConfig(); // 鍐欏叆涓€娆℃€ц縼绉荤粨鏋?
        // 闈㈡澘/澶村儚浼樺厛鍒涘缓锛岄伩鍏嶆爣棰樿瘑鍒紓甯稿鑷磋缃叆鍙ｆ案杩滃嚭涓嶆潵
        try { createPanel(); } catch (e) { try { console.warn('[ets] createPanel', e); } catch (e2) {} }
        try { createGearButton(); } catch (e) { try { console.warn('[ets] createGear', e); } catch (e2) {} }
        try { createTitleElement(); } catch (e) { try { console.warn('[ets] createTitle', e); } catch (e2) {} }
        try { bindTitleTouch(); } catch (e) {}
        try { mountOverlays(); } catch (e) {}
        try { bridgeVideoFullscreen(); } catch (e) {}
        try { refreshMenuCommands(); } catch (e) {}

        if (isIqiyi()) watchIqiyiFullscreen();

        // 瑙傚療 head锛歋PA 鍙兘鏁翠綋鏇挎崲 <title>锛屽彧鐩棫鑺傜偣浼氭紡鏇存柊
        const observer = new MutationObserver(updateTitle);
        if (document.head) {
            observer.observe(document.head, { subtree: true, childList: true, characterData: true });
        }

        setInterval(updateTitle, 2000);
        // 鍏ㄥ睆 / 浼叏灞忓厹搴曟牎鍑嗭細浜嬩欢涓㈠け銆佹挱鏀惧櫒閲嶅缓瀹瑰櫒銆乮frame 鎶㈢劍鐐规椂閮借兘鑷剤
        setInterval(() => syncOverlay(false), 1000);
    }

    // ============ 鍚姩闂搁棬锛氬叏绔欐敞鍏ワ紝浣嗗彧鍦ㄧ湡鐨勬湁瑙嗛鐨勯〉闈㈠惎鐢?============
    // v6.0 鏀规垚 @match *://*/* 鍚庯紝缁濆ぇ澶氭暟椤甸潰娌℃湁浠讳綍鎾斁鍣ㄣ€?    // 鍏堢瓑 <video>锛堟垨宸茬煡绔欑偣鐨勬挱鏀惧櫒瀹瑰櫒锛夊嚭鐜帮紝鍐嶅垵濮嬪寲鏁村 DOM锛?    // 鏅€氱綉椤典笂涓嶆寕鎮诞鐞冦€佷笉璺戝畾鏃跺櫒锛岄伩鍏嶅奖鍝嶆棤鍏抽〉闈€?    let started = false;
    let gateObserver = null;
    let gateTimer = null;

    function pageHasVideo() {
        try {
            if (document.querySelector('video')) return true;
            // 宸茬煡绔欑偣鐨勬挱鏀惧櫒瀹瑰櫒锛?video> 鍙兘鏄偣鍑绘挱鏀惧悗鎵嶆敞鍏ョ殑
            if (isIqiyi() && document.querySelector('.iqp-player, .iqp-player-container, #flashbox, #player')) return true;
            if (/v\.qq\.com|youku\.com|bilibili\.com|mgtv\.com|youtube\.com|netflix\.com/.test(location.hostname) &&
                document.querySelector('.txp_player, .h5player, .bpx-player-container, #bilibili-player, .mgtv-player, #movie_player')) return true;
            // MacCMS / 娴疯灪 / 甯歌绗笁鏂规挱鏀鹃〉
            if (document.querySelector('.MacPlayer, #player-con, #playleft, .dplayer, .jwplayer, .artplayer, .plyr, .video-js, #m-player, .player-box, .hl-player-wrap')) return true;
        } catch (e) {}
        return false;
    }

    function start() {
        if (started || window.top !== window.self) return;
        started = true;
        if (gateObserver) { try { gateObserver.disconnect(); } catch (e) {} gateObserver = null; }
        if (gateTimer) { clearInterval(gateTimer); gateTimer = null; }
        init();
    }

    function watchForVideo() {
        // 鎾斁鍣?iframe 閲屾病鏈夊墽鍚嶄俊鎭紝涓斾細閲嶅娉ㄥ叆锛岀洿鎺ヤ笉鍦ㄦ鏋跺唴宸ヤ綔
        if (window.top !== window.self) return;
        if (pageHasVideo()) { start(); return; }

        let queued = false;
        const gateStartAt = Date.now();
        try {
            gateObserver = new MutationObserver(() => {
                if (queued || started) return;
                queued = true;
                setTimeout(() => {
                    queued = false;
                    if (!started && pageHasVideo()) start();
                }, 800);
            });
            gateObserver.observe(document.documentElement, { childList: true, subtree: true });
        } catch (e) {}

        // 鍏滃簳杞锛歋PA 鎹㈤〉銆佽棰戞櫄娉ㄥ叆銆乷bserver 婕忔姤鏃朵篃鑳界瓑鍒般€?        // 90 绉掕繕娌″嚭鐜拌棰戯紙澶氬崐鏄櫘閫氱綉椤碉級锛屽嵏鎺?observer銆佽疆璇㈤檷鍒?5 绉掞紝
        // 鍏ㄧ珯娉ㄥ叆涔熶笉鑷充簬缁欐棤鍏抽〉闈㈡寔缁鍔犺礋鎷呫€?        gateTimer = setInterval(() => {
            if (started) return;
            if (Date.now() - gateStartAt > 90000) {
                if (gateObserver) {
                    try { gateObserver.disconnect(); } catch (e) {}
                    gateObserver = null;
                }
                clearInterval(gateTimer);
                gateTimer = setInterval(() => {
                    if (!started && pageHasVideo()) start();
                }, 5000);
                return;
            }
            if (pageHasVideo()) start();
        }, 1500);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', watchForVideo);
    } else {
        watchForVideo();
    }

    // 鑴氭湰涓€鍔犺浇灏辨寕娌圭尨鑿滃崟锛堜笉蹇呯瓑 video锛夛紝鏂逛究鎵嬫満绔殢鏃舵墦寮€璁剧疆
    try { refreshMenuCommands(); } catch (e) {}
})();
