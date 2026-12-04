// ==UserScript==
// @name         瑙嗛鍏ㄥ睆鏄剧ず鏃堕棿锛堢數鑴戠増锛?// @namespace    local.edge-userscripts/video-fullscreen-clock
// @version      0.6.18
// @changelog   0.6.12 璁剧疆闈㈡澘澧炲姞瀛椾綋銆侀€忔槑搴︺€佸墠鏅?鑳屾櫙/铏氬奖鑹蹭笌鑷畾涔夊瓧浣撳悕
// @changelog   0.6.13 鏍峰紡闈㈡澘缁嗚妭淇锛?015鈫?033 琛岋級
// @changelog   2026-12-02 0.6.14 鐢佃剳鐗堟枃浠跺悕鍔?-PC銆佽剼鏈悕鍔犮€岋紙鐢佃剳鐗堬級銆嶏紱鐗堟湰鍙峰崌 1 瑙﹀彂瀹㈡埛绔嚜鍔ㄦ洿鏂?// @changelog   2026-12-02 0.6.15 琛ュ叏 0.6.12鈥?.6.13 鍘嗙増鏀瑰姩璇存槑
// @changelog   2026-12-02 0.6.16 璁剧疆闈㈡澘鏂板銆屽浠介厤缃?/ 鎭㈠閰嶇疆銆嶏紝瀵煎嚭骞舵仮澶?32 椤瑰凡淇濆瓨璁剧疆锛堝鏃跺尯鍒楄〃銆佸瓧浣撱€侀鑹层€侀€忔槑搴︺€佷綅缃亸绉汇€佹棩鏈?鏄熸湡/鍐滃巻寮€鍏炽€佺綉椤?鍐呭祵瑙嗛寮€鍏充笌缃戦〉瀛楀彿绛夛級
// @changelog   2026-12-03 0.6.17 鍏ㄥ睆鍏煎锛氱珯鐐瑰 <video> 鏈韩璇锋眰鍏ㄥ睆鏃讹紙澶棰戠瓑锛夋敼鐢卞叾鎾斁鍣ㄥ鍣ㄥ叏灞忥紝淇鍏ㄥ睆鍚庤棰戞椂闂存潯涓嶅彲瑙?// @changelog   2026-12-04 0.6.18 缃戦〉鍐呭祵瑙嗛锛圛nstagram / Reddit / Bilibili / YouTube 棣栭〉 feed銆丷eels / Shorts锛変篃鑳芥樉绀烘椂闂存潯锛涚敾涓敾锛圥iP锛夌姸鎬佷笉鍐嶆樉绀猴紱鏂板銆岀綉椤?鍐呭祵瑙嗛鏄剧ず銆嶅紑鍏充笌鐙珛鐨勩€岀綉椤靛瓧鍙枫€嶏紱棰滆壊/浣嶇疆/瀛椾綋绛変粛璧伴€氱敤璁剧疆
// @description  0.6.10 鎵嬫満绔彇娑堢獎灞忕簿绠€鏍煎紡锛屼笌妗岄潰绔粺涓€浣跨敤瀹屾暣閫氱敤鏍峰紡锛堟棩鏈?鏄熸湡/鍐滃巻绛夌敱璁剧疆寮€鍏虫帶鍒讹級
// @description  0.6.9 鏇存崲鏃堕挓椋庢牸鑴氭湰鍥炬爣锛涜缃彍鍗曟柊澧炪€屾樉绀烘棩鏈?/ 鏄剧ず鏄熸湡 / 鏄剧ず鍐滃巻 / 闅愯棌鏃跺尯鍚嶇О銆嶅紑鍏筹紝鍙寜闇€绮剧畝澶氭椂鍖烘樉绀哄唴瀹癸紙闅愯棌鍩庡競鍚嶅悗鍙繚鐣欐椂闂淬€佹棩鏈熺瓑瀹為檯鍐呭锛?// @description  0.6.8 鎵嬫満娴忚鍣ㄩ€傞厤锛氳缃潰鏉挎敼涓烘墜鏈哄叏瀹芥诞灞傘€佹帶浠跺姞澶э紙杈撳叆妗?16px 璧凤紝閬垮厤 iOS 鑱氱劍鏀惧ぇ鏁撮〉锛夈€佹爣棰樻爮鍙洿鎺ユ墜鎸囨嫋鍔ㄥ苟闄愬埗鍦ㄥ睆鍐咃紱鏂板鍗婇€忔槑鎮诞鎸夐挳浣滀负鎵嬫満绔缃叆鍙ｏ紱搴曢儴澶氭椂鍖烘潯閬垮紑瀹夊叏鍖猴紱缃戦〉鏃堕挓閬垮紑鍒樻捣骞堕檺鍒跺搴︼紱鏃堕棿鏉″瓧鍙峰湪鎵嬫満涓婂皝椤讹紱璇嗗埆 iOS 鍘熺敓瑙嗛鍏ㄥ睆
// @description  0.6.7 鏂板鑴氭湰鍥炬爣锛涗慨澶嶈缃潰鏉块噸澶嶆墦寮€銆乀rusted Types 绛栫暐閲嶅鍒涘缓瀵艰嚧鐨勬姤閿欙紱璁℃椂鏀逛负鏁寸瀵归綈锛堜笉鍐嶈烦绉掞級锛岀姸鎬佹湭鍙樻椂涓嶅仛閲嶅閲嶆帓锛涘悎骞堕噸澶嶇殑澶氭椂鍖烘枃鏈€昏緫銆佺Щ闄ら棽缃疆璇笌姝讳唬鐮?// @description  鍏ㄧ珯閫氱敤鐗堬細鍦ㄤ换鎰忕綉绔欑殑瑙嗛鐢婚潰涓婂彔鍔犳樉绀恒€屾棩鏈?+ 鏄熸湡 + 鏃堕棿銆嶏紝鍏ㄥ睆鐪嬭棰戜篃鑳介殢鏃剁煡閬撳嚑鐐瑰嚑鍒嗭紱鏀寔澶氭椂鍖哄苟鎺掓樉绀猴紙姣忎釜鏃跺尯閮藉甫骞翠唤銆佸懆鍑犲拰璇ュ煄甯傚疄鏃跺ぉ姘旓紱鍖椾含鏃堕棿棰濆鏄剧ず鍐滃巻锛涢〉闈㈠簳閮ㄨ繕鏈変竴鏉″父椹诲鏃跺尯鏃堕棿鏉★級锛屾棤瑙嗛鐨勭綉椤典笂涔熻兘鏄剧ず鎮诞鏃堕挓銆傚瓧浣撴斁澶с€侀粍瀛?+ 鐧借壊鍙戝厜铏氬奖銆佹暣浣撳崐閫忔槑锛涗綅缃?瀛楀彿/棰滆壊/閫忔槑搴?鏃跺尯鍧囧彲鍦ㄨ彍鍗曘€岃缃€嶉噷璋冩暣銆?// @description  鍥犱负澶у鏁拌棰戝叏灞忓悗灏辩湅涓嶅埌鏃堕棿浜嗭紝瑕佺湅鏃堕棿杩樺緱閫€鍑哄叏灞忥紝鐪嬪埌鏈夌殑鎾斁鍣ㄥ叏灞忔挱鏀炬椂鍙互鍦ㄥ彸涓婅鏄剧ず涓€涓郴缁熷綋鍓嶆椂闂达紝杩欑鏂瑰紡寰堜笉閿欙紝鎵€浠ュ喅瀹氱粰瑙嗛缃戠珯涔熷仛涓€涓繖鏍风殑澧炲己銆傝繖涓剼鏈殑浣滅敤鍙湁涓€涓紝灏辨槸鍦ㄨ棰戝乏涓婅鏄剧ず涓€涓郴缁熸椂闂达紝鏂逛究鍏ㄥ睆鐪嬭棰戞湡闂撮殢鏃朵簡瑙ｆ椂闂淬€?// @description  0.2.1 澧炲姞鎼滅嫄瑙嗛 0.2.2 澧炲姞mkv銆乵p4缁撳熬鐨勯摼鎺ュ尮閰嶏紝鏃堕棿鏍囩灞傜骇浠?鏀逛负11 0.2.3澧炲姞YouTube鏀寔
// @description  0.2.4 澧炲姞avi,mov,rmvb,webm,flv鏍煎紡瑙嗛鏀寔;淇甯﹀弬鏁扮殑瑙嗛閾炬帴鎾斁鏃朵笉鏄剧ず鏃堕棿锛涗慨澶嶆煇浜涢〉闈㈡椂闂翠綅缃笉鍦ㄧ敾闈笂鐨勯棶棰橈紱
// @description  0.2.5 鏈鏇存柊涓烘椂闂存爣绛炬坊鍔犱簡鑷敱鎷栧姩鍔熻兘,浠ヨВ鍐虫煇浜涜棰戠綉绔欒棰戝彸涓婅姘村嵃瀵规椂闂存樉绀轰骇鐢熷共鎵帮紱0.2.6 绱ф€ヤ慨澶嶄竴涓椂闂存爣绛炬嫋鍔ㄧ殑闂锛屽奖鍝?.2.5鐗堬紝姝ｅ湪浣跨敤0.2.5鐗堢殑灏藉揩鍗囩骇锛?.2.7 淇鎷栧姩瀵艰嚧鐨勪竴浜涢棶棰?0.2.8 淇涓€浜涗綋楠岄棶棰?0.2.9 淇鎷栧姩鏃堕棿鏍囩瀵艰嚧瑙嗛鏆傚仠鐨勯棶棰橈細
// @description  0.3.0 淇鎷栧姩鐨勪竴浜涢棶棰橈紱娣诲姞 宸︿笂瑙?椤堕儴涓棿/鍙充笂瑙?涓変釜鍥哄畾浣嶇疆寰幆鍒囨崲锛涙坊鍔犳仮澶嶄綅缃姛鑳斤紱0.3.1 淇鏍囩浣嶇疆璋冩暣鐨勪竴浜涢棶棰?0.3.2 灏忔牱寮忎慨澶?// @description  0.3.3 绉婚櫎鎷栧姩鍔熻兘锛屾嫋鍔ㄥ鑷磋緝澶氶棶棰?0.3.4 淇涓€浜涙樉绀洪棶棰?0.3.5 澧炲姞鏇村绾у埆瀛椾綋澶у皬
// @description  0.3.6 澧炲姞璁剧疆寮规锛涘鍔犻《閮ㄩ棿璺濊缃紱澧炲姞瀛椾綋澶у皬璁剧疆锛涗紭鍖栬鏃跺櫒瀛椾綋瀹藉害锛?.3.7 淇璁剧疆鐣岄潰鏍峰紡锛屼慨鏀瑰瓧浣撴牱寮?娣诲姞www.bdys03.com鏀寔;0.3.8 淇涓婁竴鐗堜负鍏煎MacOS瀛椾綋瀵艰嚧Windows瀛椾綋涓戠殑闂 0.3.9 澧炲姞娆т箰褰遍櫌\AcFun\铏庣墮\鏂楅奔(鏍囩浣嶇疆鏈夐棶棰橈紝璇烽€氳繃鍋忕Щ澶勭悊)\YY(棣栭〉鏈夐伄鐩栭棶棰橈紝璇疯皟鑺備綅缃В鍐?\鎶栭煶\蹇墜\浼侀箙浣撹偛\鑺掓灉TV锛涘鍔犱簡宸﹀彸鍋忕Щ璁剧疆锛涙墿澶т簡鍋忕Щ鑼冨洿
// @description  0.4.0 澧炲姞浠呭叏灞忔樉绀鸿鏃跺櫒閫夐」锛涚櫨搴︾綉鐩樹娇鐢╟anvas鎾斁瑙嗛锛屼笉鏀寔锛堥櫎闈炴湁鍔炴硶鏇挎崲鎴恦ideo鏍囩鎾斁锛夛紱0.4.1 璁剧疆绐楀彛鍏佽鑷敱鎷栧姩锛涜缃獥鍙ｆ爣棰樻爮澧炲姞鍏抽棴鎸夐挳锛涢€傞厤绉掓噦鐧剧; 0.4.2 淇B绔欓椤礏anner鏄剧ず璁℃椂鍣ㄩ棶棰?0.4.3 澧炲姞棰滆壊鍜岄€忔槑搴﹁嚜瀹氫箟锛涘鍔犳椂閽熷亸绉伙紱澧炲姞 hxzxer.com 缃戠珯鏀寔; 0.4.4 淇鏃堕棿鏍煎紡鏀寔 0.4.5 淇鏃跺尯闂 0.4.6 淇璁剧疆绐楀彛浣嶇疆闂
// @description  0.4.7 澧炲姞闅愯棌鏃堕棿鏉″姛鑳斤紝淇娼滃湪鐨勯棶棰橈紱0.4.8 澧炲姞鏄剧ず绉掑姛鑳斤紝淇涓€浜涢棶棰橈紱0.4.9 淇鍝斿摡鍝斿摡鐩存挱涓嶆樉绀烘椂闂存爣绛撅紱0.4.10 淇TrustedHTML闂 0.4.11 淇涓婁竴涓増鏈紩鍏rustedHTML瀵艰嚧鐨勬祻瑙堝櫒鍏煎鎬ч棶棰?0.4.12 澧炲姞www.mxdm.xyz缃戠珯鏀寔 0.4.13 澧炲姞鎻忚竟鏀寔 0.4.14 淇敼鎻忚竟鏍峰紡锛屼娇鐢ㄥ唴缃?闇為箿鏂囨シ绛夊 TC 瀛椾綋 0.4.15 澧炲姞瀛椾綋淇敼鍔熻兘锛屼慨澶嶅瓧浣撴弿杈规棤娉曚繚瀛橀棶棰?// @description  0.6.6 瀛椾綋澶ф墿鍏咃紙鍏?60+ 娆撅級锛氬唴缃?/ 褰辫瀛楀箷路涓枃 / 褰辫瀛楀箷路澶х墖鏍囬 / 绉戞妧鏁扮爜 / 绯荤粺瀛椾綋 鍒嗙粍鍙€夛紱
// @description        甯︺€屸榿銆嶇殑瀛椾綋鎸夐渶鑱旂綉鍔犺浇锛堝彧涓嬭浇褰撳墠閫変腑閭ｄ竴娆撅紝澶辫触鑷姩鍥為€€绯荤粺瀛椾綋锛夛紝鍙垏鎹㈠瓧浣撴簮銆佸彲濉嚜瀹氫箟瀛椾綋鍚嶄笌鑷畾涔夊瓧浣揅SS
// @description  0.6.5 鍖椾含鏃堕棿锛圓sia/Shanghai锛夐偅涓€椤硅拷鍔犲啘鍘嗘棩鏈燂紝濡傘€屽啘鍘嗗崄鏈堝豢鍏€?// @description  0.6.4 澶氭椂鍖烘瘡涓€椤归兘鏄剧ず銆屽勾-鏈?鏃?鍛ㄥ嚑 鏃?鍒?绉掋€? 璇ュ煄甯傚疄鏃跺ぉ姘旓紱鏂板銆屾樉绀哄疄鏃跺ぉ姘斻€嶅紑鍏?// @description  0.6.3 澶氭椂鍖鸿В鏋愭洿瀹芥澗锛堟樉绀哄悕涓庢椂鍖篒D椤哄簭闅忔剰銆佹敮鎸佺函鍩庡競鍚嶄笌 UTC+N銆佸崟琛岄€楀彿骞跺垪锛夛紱
// @description        鏂板銆屽～鍏ュ父鐢ㄤ笁鏃跺尯銆嶆寜閽紱璁剧疆绐楀彛鎵撳紑鏃跺簳閮ㄦ潯涓嶅啀闅愯棌锛屽彲瀹炴椂棰勮
// @description  0.6.2 鏂板椤甸潰搴曢儴澶氭椂鍖烘椂闂存潯锛堝彲寮€鍏筹級锛涗慨澶嶄笌鍏ㄥ睆绫昏剼鏈叡瀛樻椂鍏ㄥ睆鍚庢椂闂翠笉鏄剧ず鐨勯棶棰?// @description  0.4.16 淇鑴氭湰鍦?YouTube 澶辨晥闂 0.4.17 淇敼璁剧疆涓殑棰滆壊鍜岄€忔槑搴﹁缃柟娉曪紝鏇村姞渚挎嵎 0.4.18 淇鍏ㄥ眬閫忔槑搴﹀け鏁堥棶棰橈紱鏍峰紡寰皟锛屽吋瀹规繁鑹叉ā寮忥紱0.4.19 淇鍝斿摡鍝斿摡鐩存挱鍦ㄧ壒娈婃儏鍐典笅涓嶇敓鏁?瑙ｅ喅棰滆壊甯冨眬閿欎贡闂
// @author       Jackson Smith
// @match        *://*/*
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzAiIGZpbGw9IiMxYTFhMmUiIHN0cm9rZT0iI2ZmZTEwMCIgc3Ryb2tlLXdpZHRoPSIzIi8+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjYiIGZpbGw9IiMxNjIxM2UiLz4KICA8ZyBzdHJva2U9IiNmZmUxMDAiIHN0cm9rZS13aWR0aD0iMi41IiBzdHJva2UtbGluZWNhcD0icm91bmQiPgogICAgPGxpbmUgeDE9IjMyIiB5MT0iMTAiIHgyPSIzMiIgeTI9IjE0Ii8+CiAgICA8bGluZSB4MT0iMzIiIHkxPSI1MCIgeDI9IjMyIiB5Mj0iNTQiLz4KICAgIDxsaW5lIHgxPSIxMCIgeTE9IjMyIiB4Mj0iMTQiIHkyPSIzMiIvPgogICAgPGxpbmUgeDE9IjUwIiB5MT0iMzIiIHgyPSI1NCIgeTI9IjMyIi8+CiAgPC9nPgogIDxsaW5lIHgxPSIzMiIgeTE9IjMyIiB4Mj0iMzIiIHkyPSIxOCIgc3Ryb2tlPSIjZmZlMTAwIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDxsaW5lIHgxPSIzMiIgeTE9IjMyIiB4Mj0iNDQiIHkyPSIzMiIgc3Ryb2tlPSIjZmZjYzAwIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMyIgZmlsbD0iI2ZmZTEwMCIvPgo8L3N2Zz4=
// @icon64       data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzAiIGZpbGw9IiMxYTFhMmUiIHN0cm9rZT0iI2ZmZTEwMCIgc3Ryb2tlLXdpZHRoPSIzIi8+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjYiIGZpbGw9IiMxNjIxM2UiLz4KICA8ZyBzdHJva2U9IiNmZmUxMDAiIHN0cm9rZS13aWR0aD0iMi41IiBzdHJva2UtbGluZWNhcD0icm91bmQiPgogICAgPGxpbmUgeDE9IjMyIiB5MT0iMTAiIHgyPSIzMiIgeTI9IjE0Ii8+CiAgICA8bGluZSB4MT0iMzIiIHkxPSI1MCIgeDI9IjMyIiB5Mj0iNTQiLz4KICAgIDxsaW5lIHgxPSIxMCIgeTE9IjMyIiB4Mj0iMTQiIHkyPSIzMiIvPgogICAgPGxpbmUgeDE9IjUwIiB5MT0iMzIiIHgyPSI1NCIgeTI9IjMyIi8+CiAgPC9nPgogIDxsaW5lIHgxPSIzMiIgeTE9IjMyIiB4Mj0iMzIiIHkyPSIxOCIgc3Ryb2tlPSIjZmZlMTAwIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDxsaW5lIHgxPSIzMiIgeTE9IjMyIiB4Mj0iNDQiIHkyPSIzMiIgc3Ryb2tlPSIjZmZjYzAwIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMyIgZmlsbD0iI2ZmZTEwMCIvPgo8L3N2Zz4=
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @grant        GM_getValue
// @connect      api.open-meteo.com
// @run-at       document-end
// @license      GPLv3
// @updateURL    https://jimmy88666888.github.io/Script-updated/scripts/Local/video-fullscreen-clock/video-fullscreen-clock-PC.user.js
// @downloadURL  https://jimmy88666888.github.io/Script-updated/scripts/Local/video-fullscreen-clock/video-fullscreen-clock-PC.user.js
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
// @exclude      *://*.google.com/recaptcha/*
// @exclude      *://*.recaptcha.net/*
// @exclude      *://*.gstatic.com/recaptcha/*
// @exclude      *://*.google.com/sorry/*
// @exclude      *://challenges.cloudflare.com/*
// @exclude      *://*/cdn-cgi/challenge-platform/*
// @exclude      *://*.hcaptcha.com/*
// @exclude      *://*.arkoselabs.com/*
// @exclude      *://*.funcaptcha.com/*
// @exclude      *://*.geetest.com/*
// @exclude      *://*.yidun.com/*
// @exclude      *://*.dun.163.com/*
// @exclude      *://*.awswaf.com/*
// @exclude      *://*.token.awswaf.com/*
// @exclude      *://t.captcha.qq.com/*
// @exclude      *://captcha.gtimg.com/*
// @exclude      *://wappass.baidu.com/static/captcha/*
// @exclude      *://*.bing.com/turing/*
// @exclude      *://*.bing.com/challenge/*
// ==/UserScript==

(function() {
    'use strict';

    // ---- 璁惧鍒ゆ柇锛氭墜鏈?骞虫澘锛坕PadOS 浼鎴?Mac锛屽彧鑳介潬瑙︾偣鏁?+ 绐勫睆璇嗗埆锛?---
    var IS_MOBILE = (function () {
        var ua = navigator.userAgent || "";
        if (/Android|iPhone|iPad|iPod|HarmonyOS|Mobile|Windows Phone/i.test(ua)) return true;
        var touch = (navigator.maxTouchPoints || 0) > 1;
        // iPadOS 13+ 鐨?UA 涓庢闈?Mac 鐩稿悓锛岄潬瑙︾偣鏁拌瘑鍒?        if (touch && /Macintosh/i.test(ua)) return true;
        return touch && Math.min(window.innerWidth || 9999, screen.width || 9999) <= 820;
    })();
    var SAFE_TOP = "env(safe-area-inset-top, 0px)";
    var SAFE_RIGHT = "env(safe-area-inset-right, 0px)";
    var SAFE_BOTTOM = "env(safe-area-inset-bottom, 0px)";
    var SAFE_LEFT = "env(safe-area-inset-left, 0px)";

    // 鍒濆鍖栧瓧浣?    var css = `
      @font-face {
        font-family: "LXGW WenKai Mono TC";
        src: url(data:font/woff2;base64,d09GMgABAAAAAAmwAAoAAAAAE0AAAAlmAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAABmAAgkIKkGSNSQsaAAE2AiQDHAQgBY8bBzob1RAjEXaLkyKT/dWBbcx9qBuoTb2FZmijw9Kk7fELGV5MqGogc1qt838j24iNcMmD7SMkmT3ATbtYIcQpYlVjPKxUzSYu/kTfn7j3308omUDAwlCzSqmAUahGSvICYFL3v+TjyQTXNqhJDbNh43Zyf0uOrX2i31wi2LKz4fO5aV5H5pr8EfGKTRGRFTnELuAhZpxoYPiXSKIz2F9rr/Zv8CaO6c1EJsZFqEyU3LzLcYBpA8xChscTOGCL3FbIToWtEVW+1tTIqhvj9zJNEIkySo5cOr6ePwerp9b1G4QLAD6skAlAAPSD5gJAQoZBXmCMp2E6CPJzAeAhjOYBAAfZAAvEibkxORAKBv7V+v8IwG74WCpD5t+/DpAfuh0AbIkBYIHaOggAgEClIVFTnK05Dq/h3w1g6GZ/MXwVWUFcd4l/Mft3AD4TGqfSWAnQP8C+ffXxEgIGSXpGITDoC19OSWaxgiS9vP18fWxYa3uWc1bQdE1hGMG6oCWRzPZ27pnckKxRQ21rg5KKKBnUcl50tbV1fchAqpnjkvsuWMROB0bZ2FNbQZqFNGNFlqlfm9ZH/LmlJAqpli0OK7KOW63c07mHtLZCWoKYOFvUhFjFZitRgVgAxM14GkgBEnPdCeF/bj31/0k3S3lmOWAsqdgaodlMG0cVx0QssEmHTq+z5bC7lJLSSX36cSDWdtIo0i0Vycrm6pjDnlesV5B6FGou1h/gmgS2yOZaQ+r63e7rBsRsARxWAyk+xc/oJVNGGWIVkBIvmizFvB1Iga4DWsmrAdTi5WNeo1GiPY3QhTA7VjwnIN3Q6HXy1gsyW7Fzxx/GdiP2ZNFODnUjsUwt5ma1ZKCD/hZaYbB+UQlp0gWkJJLoyL7cqQaE+MhaYCEUOwNCqclK8idfmJfHgbUxQ9gezWQo5s3gYXv2oFHxA9JApHRC8gxFTh00oWzRkXwXn9AixJn2LCVdJThMSWWTEyVJrrhYNlb2a3sxR2+jkv64AjGvl2XlRytl72SbLZoPC/HnaCkOy0GCgz/9mBl1ppTXifmz7iJH0x7AXmGbUgLp+AF1PxRbP/061SIUMUshpg/o/8ggJX+SSUKqBEri1D19tRklUVy8LwT38+fG2Cuub9RuiRIYbCUmzpdEY1+zgSh3OuX+4bPMf4m/HUtWbNrwLy5Fhv8q2vzuVOlt1DXPnRenj6xu/rL925of6Nql/y8N9vEjn+9X5+ZW3x85aaefNhL/B9z7vOvkKccb+R6RtF1ZaU22epggu9TSf4NUncNb8KL6Q5bLbzJM96oFFTd6r7e3qrr5v3B84G0dSeapQypsjfWerLzXx+/BR3n67y4ZVjDwp1rZVR4an5pgF8k+o8lnCw47YPWXeykJ7Lii3WTSMvHerVJpX7NS5pA3O7xb1/DZm0Jot26sbGJdt/9A8hzCLGwz3rtMnisW575IOJUpeLvprKQ/vt4fyFYudNKnpMnsUuCnkCCPvKcvm9nfvsKmUMvEMP6xW1JKLk37r8ncUhtsCE7XTcgp5KMvr+WCe15ef8jspU8y5U5og1KCl7FSrtV8ASk6cvXEZQmbTFMdA+LCD7JiRsXSEcobuGcdtHIWrMA45ZSEIRCHSVM5Uf81Zr+WGeO71ZXrY7zrbUtHqShhKCHZNijZpd0ns6gwruvEwUO6B7VdaWyABWxnTiqQ6Y7xE9rbrsIjtCak5dCCAyPKPh7laQxK0Nsn64MTYv3sevA8LTBt9Nx1rpXVGaEpYxlMe5hiZiTltycXp8f26OGV5Zlu7hxsrK8Lh0YJF0JbJ92mLRExv1eQHFXmnavRFbjI0n8w+OKfTQ3nmjdflFwmdTI5H0IjXVdcsF/IESxPSx4q/b38JfBY2pBQlENLnViJi7koFzNH6h0yOnV2jFriYHrx0SRi+lhiMxz+WjOO7k+kEzlLhh8gaxE3kba3GhIbUN/y8ZEhXk3lUfCdjyj2M5X6hSsi7VvGvBFU3a2I8gCKHFk9zLvr9tXJzUFV8wNCPZtLIuMCo+MrUzLfH3YxRusdU02R8ZmwQ6LX2JR+X1/wH/xHtdl2VQpJih5KbBUTnOiHe9n785OH2UeIbOEVH5JvNOSY2ibVLvSNMeTmmLcHpNmtUhAwghF4yjkqOS+6PNUxvSK5oGtDXXBMekSYkQn3cg41RGeY7HdtcembG5IQYURwbpxLXKJveIiX8xfw3XQKUtUJNzuolAOyzUaPSA/XNN+qsIyYzEKPOd8dQigbXv7A7pIAg6UTEuOwJiUgLtqmX4PYBTUSdOJ4f3friPLhUb7r4cfpdalKq0CtslWjumfb7tMgpyLxJ33bjGi0m1HCBX4VY9gLAHD771oAgCddl20CrtPrCpYCABZQDQa7/+fAuYKDrK5ABFW077nzhYcQ9nTUXNgzsGVjV8CddgmWcRCBFE2C+5GJ+gggLE0ElMgSwNhZDTitM0DQeQ4WVMFATB6tQg5DA1CUiSK0YSEwJiIdh7O0AwcMMkkA5EJtfIBwrjBAsVUDmHCsK+DMtR0IvvUWLBimE4i5zyxCGvYHin6uJLThdWBiTxCzWOZ1Z5fdRzzOUqXzLbhTOArsPz2Xc/3CK819YyZq3FqZXT95JElo+Lsux+g2VrHzCKYR+cE44WWi7ZvCPXp+j1aV6uG5oqRxjg85kmRq+JjThGLXfQ1ne32D/s7CxWryZ2lvYBD0WkPU/5cWpWtfIrhiKEADQ1R6SVjJCgYEF8Y4seQeHfGmjqT54x9UFk8rBvv3b7Y4tonfjmdv+eFHFL7w34IHhQpDol4v/PSYzghtr+/k4g9jgscN6NUCHI93O9r7kq0uPV8y3/UK6KquS/X9PjE7DY9gAUqxweZ/igLin9YrTdmisRI1bh0MZ7/TI0lCw991OQZbUUnZTYQUTCPiZ1cZDaBZsIR2ibtcNMuJsQ5NCqBWSZhL3Sm5gtaDYy1Q158mYA5MoOChbGhjuGVkZPCCvwOhrPn9ykKTP3l3hXYfwOyoLfYfk9LQSLTkS8S0FSOtcMQIRgYmcZtfwUDGjYRxYsmgLpyjuhKo7DDTz9HpS7bEUWs2KIgwtCDyLQm858RGqdmiarCPsLzteIaE5dnfymrvmTYR250mWOTn7vYxRSIJRjUlUPIEM+obVPPEIYiZ0F436Uz+2hQliJIT5+w2MDR5KgyHq/Grr6Cb9eNhjLLn9c0tdrp/eHx6fgE=) format("woff2");
      }
      @font-face {
        font-family: "HarmonyOS Sans SC Medium";
        src: url(data:font/woff2;base64,d09GMgABAAAAAAVsAAoAAAAAC8wAAAUhAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAABmAAgkIKiACGPgsaAAE2AiQDMAQgBYh3BzobOgpRlExOl+zHQbmdzCKSDIkMCywwTRfv8LP4/q6/fzf7cyG1hKpnFajQEMRs2mCtY21XzPSJ6d8aT3wX+zN770iSICkui+Mo5gNMJU4ubRPQ68SoNdUBcpERZoPGRPkYc0FWwFji8WUNqEAyup/KOlEhK3WtquqCnoWVauYlfwCwurNLktr5fQJw2XegFzo1AFgrYJFkvtaZ5asLAID90ehAgKIcDbO/g+zNDoMAANp7ESAhAGzMXBYSAKiZUbgRQwLAKpQr5wcAlOn+8Aw7pACAVlB0qy7dU8z+DgDhcTwCRQCyAboB9MZZWIgF8SrfyDZvYF2Ew0kpqcnsWZiVUpaRhZDgDX+9xOe/RtM+Iha8gq9foeGP0LTX8q0voT1EYHiSP5QOHNT8UQrtuZcKflSo6hVMfen/CVeV9ARDx6q4HtwgHThyx4HdaI8RgAOOOKiLiBOIKDeCpG3jPfnI8Dh4vD/YnA4c/547uareOjHUTPjX5uXtIT55cgIzHgd95+FRjj0i2lE6dOMDfmJdrvOmrt1y+eu7B3kWqn6Bph2+j3/RjYbjdv/8u0e5do/4bTAaw3hoQ2HhzsqWjzohdz396nKmXREPvAQu4p/6NxQsm3x59KjJV86dn3x11Gi7/MLohdp5JpP+9y9arJ1vMurmLYE1H09kvhgUuTwAnql17V9ZfmTpLHX1AsVXQtplLg5Qhcz0ZkYboeUdRr12mC8Ej9z6FrNZHx0kNDKzG4p8AaooqBT13ljE1QQ04fK2PmabQUTdoURWTZGfKqqf4Gf0UUocVspoRgKPP+pu6d7cf7PBSfw/ot/eut4fBpzoVCv6Wxy6wYNVJvcIR4EtKPxHfxbwdpXr+dxSw57q+hqHrZdwUWcrXnzDVVYBE/aC2/sZzLqBQ9RmK/pPaAbZpH3b6tz7cses+ONGv8N3e+WN3P6eV/V+e9ztH/j899sCaWvrSxO+bnTKFHhVr4sadKrYIJndOVimjukMuui6j2ivSCINx2mDIUKLQlIR5T2z4T2+paJuH02vF1RswXv0kR3Gufzfjhz5R97weWmXuRC9PVitHWSTctvq3HtbnmnsMRd3dOvZjGVcnszLu6ZtOU/3KVhapvFLO8uSpSVrQoH+rlIAAACkf+joH791tGdef6ls9s8AfF22YL1N8RYGveeLynoHSMECAIAAe/t/B3DL9MqghVGVGmHdCXRaO42mVdN608w0iVWW9yP8pIEJAsChxAYAwIIhdag1VJCMYEAPGCCV9GBJ0Q62ap3AVFqGJISjSFbqAlIRXiNNb98gS1GSHs+WnHJsaEkDgKnogADRZgdYMvIN2IL5AqOtBUkKOgPJpF2HVAV9gjT2fpCFGrUbsnFG62ZJtftmqj2Iq7OPioxJ9LtJPsltFNSQ7pFxwYmhBGYb8VcbtJegLPMxJBMZnNbPmEibkRYJ6Tff1l6abzIA7VH6tQgFkmLjEiqCEBpCQ5Bkwpj6PYnAAkb0yWKyL5k/oc5piE+CyRBDjTNcP126jUSiUWhCtS5VGslulIgxEvohmSWM1k9MAlndI1CDSrqNFCcYbjDQQKSGJs0jQucljJAw3GgJEBW7iOEGGWKwcXwYJEbEYCPw801INkY0EWFPmD2Vcv2MMqgpYxduGtjAdDZDQrQgwXwj9Kt8FElCApIGp4TSUSpqFDWaUlVQQXP9kKzV1m+kERNlB6S+yCamdBBHU24WRcGHjS4EHBxvy5UnX4FCRYqVKFWmHAA=)) format("woff2");
      }
    `;
    var style = document.createElement('style');
    // style 鍏冪礌鐢?textContent 濉?CSS 鍗冲彲锛屾棦閬垮紑 TrustedHTML锛屼篃涓嶉渶瑕?innerHTML
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);

    // Your code here...
    // let timerInterval = 0;
    let fullShow = GM_getValue("fullShow");
    let hideTimeBar = GM_getValue("hideTimeBar");
    let showSecond = GM_getValue("showSecond");
    let pos = GM_getValue("pos");//宸?0)銆佷腑(1)銆佸彸(2)
    let pos_top_space = GM_getValue("pos_top");//鏍囩鍜岄《閮ㄧ殑璺濈
    let pos_transverse_space = GM_getValue("pos_transverse");//鏍囩宸﹀彸鍋忕Щ
    let fontSize_min = GM_getValue("min_font");//鏈€灏?    let fontSize_small = GM_getValue("small_font");//灏?    let fontSize_medium = GM_getValue("medium_font");//涓瓑
    let fontSize_large = GM_getValue("large_font");//澶?    let fontSize_max = GM_getValue("max_font");//鏈€澶?    let fontStyle = GM_getValue("font_style");//瀛椾綋鏍峰紡
    let fontColor = GM_getValue("font_color");//瀛椾綋棰滆壊
    let bgColor = GM_getValue("bg_color");//鑳屾櫙棰滆壊
    let barOpacity = GM_getValue("bar_opacity");//鏃堕棿鏍囩鏁翠綋閫忔槑搴?    let timeOffset = GM_getValue("time_offset");//鏃堕棿鍋忕Щ
    let showStroke = GM_getValue("show_stroke");//鍚敤瀛椾綋鎻忚竟锛屽拰鑳屾櫙鑹蹭簰鏂?    let strokeColor = GM_getValue("stroke_color");//鎻忚竟棰滆壊
    let multiZone = GM_getValue("multi_zone");//澶氭椂鍖哄垪琛紝姣忚锛氭椂鍖篒D 鏄剧ず鍚?    let webClock = GM_getValue("web_clock");//缃戦〉涓婁篃鏄剧ず鎮诞鏃堕挓
    let inlineShow = GM_getValue("inline_show");//0.6.18锛氱綉椤?鍐呭祵瑙嗛锛堝惈 Reels/Shorts銆侀椤?feed锛変篃鏄剧ず鏃堕棿鏉?    let pageFontSize = GM_getValue("page_font");//0.6.18锛氱綉椤甸〉闈㈡椂闂存樉绀虹嫭绔嬪瓧鍙凤紙闈炲叏灞忔椂鐢紝0=鎸夌敾骞呰嚜鍔級
    let bottomBarOn = GM_getValue("bottom_bar");//椤甸潰搴曢儴澶氭椂鍖烘椂闂存潯
    let weatherShow = GM_getValue("show_weather");//鏄剧ず瀹炴椂澶╂皵
    let showDate = GM_getValue("show_date");//鏄剧ず鏃ユ湡锛堝勾-鏈?鏃ワ級
    let showWeekday = GM_getValue("show_weekday");//鏄剧ず鏄熸湡
    let showLunar = GM_getValue("show_lunar");//鏄剧ず鍐滃巻锛堝寳浜椂闂达級
    let hideZoneName = GM_getValue("hide_zone_name");//澶氭椂鍖洪殣钘忓煄甯?鏃跺尯鍚嶇О锛屽彧淇濈暀鏃堕棿鏃ユ湡绛?    let onlineFont = GM_getValue("online_font");//鍏佽鑱旂綉鍔犺浇鍦ㄧ嚎瀛椾綋
    let fontCssSource = GM_getValue("font_css_source");//鍦ㄧ嚎瀛椾綋CSS婧?    let fontCustom = GM_getValue("font_custom");//鑷畾涔夊瓧浣撳悕锛堟湰鏈哄凡瑁呭瓧浣擄紝鎺掑湪瀛楁棌鏈€鍓嶏級
    let fontCustomCss = GM_getValue("font_custom_css");//鑷畾涔夊瓧浣揅SS鍦板潃
//     if(pos == undefined){
//         GM_setValue("pos",2);
//         pos = 2;
//     }
//     if(pos_top_space == undefined){
//         GM_setValue("pos_top",10);
//         pos_top_space = 10;
//     }
    // ---- 鏈増榛樿鏍峰紡锛氶粍瀛?+ 鐧借壊鍙戝厜铏氬奖 + 鍗婇€忔槑 + 澶у瓧鍙?----
    const DEFAULT_FONT_COLOR   = "#ffe100ff"; // 榛勮壊瀛?    const DEFAULT_STROKE_COLOR = "#ffffffff"; // 鐧借壊铏氬奖
    const DEFAULT_BG_COLOR     = "#00000000"; // 榛樿涓嶈搴曡壊锛屽彧鐣欒櫄褰?    const DEFAULT_OPACITY      = 0.85;        // 鏁翠綋鍗婇€忔槑
    const DEFAULT_FONT_SIZES   = {min: 18, small: 24, medium: 34, large: 44, max: 54};
    // ============ 瀛椾綋搴擄紙0.6.6 鎵╁厖锛氬奖瑙嗗瓧骞曠被 / 绉戞妧鏁扮爜绫?/ 绯荤粺瀛椾綋锛?============
    // 閫夐」鏂囧瓧閲岀殑銆屸榿銆? 杩欐闇€瑕佽仈缃戜粠瀛椾綋婧愬姞杞斤紱鍙姞杞藉綋鍓嶉€変腑鐨勯偅涓€娆撅紝鎷変笉鍒板氨鑷姩鍥為€€绯荤粺瀛椾綋
    const DEFAULT_FONT_CSS_SOURCE = "https://fonts.loli.net/css2";
    const FONT_CSS_SOURCES = [
        ["https://fonts.loli.net/css2", "loli 闀滃儚锛堝浗鍐呰緝蹇級"],
        ["https://fonts.googleapis.com/css2", "Google 瀹樻柟婧?],
        ["https://fonts.font.im/css2", "font.im 澶囩敤闀滃儚"],
    ];
    // 鍦ㄧ嚎瀛椾綋娌℃湁鐨勪腑鏂囧瓧褰紙濡傘€屽懆鍑犮€嶃€屽啘鍘嗗崄鏈堝豢鍏€嶏級闈犺繖鏉″厹搴曢摼琛ラ綈
    const FONT_FALLBACK = '"Microsoft YaHei", "PingFang SC", Arial, sans-serif';
    const FONT_GROUPS = [
        { name: "鍐呯疆瀛椾綋锛堢绾垮彲鐢級", online: false, items: [
            ["LXGW WenKai Mono TC", "闇為箿鏂囨シ绛夊锛堥粯璁わ級"],
            ["HarmonyOS Sans SC Medium", "HarmonyOS Sans"],
        ]},
        { name: "褰辫瀛楀箷 路 涓枃 鈽?, online: true, items: [
            ["ZCOOL QingKe HuangYou", "绔欓叿搴嗙榛勬补浣撀风煭瑙嗛澶у瓧骞?],
            ["ZCOOL KuaiLe", "绔欓叿蹇箰浣撀风患鑹鸿姳瀛?],
            ["ZCOOL XiaoWei", "绔欓叿灏忚枃路鏂囪壓鐗囨爣棰?],
            ["Noto Serif SC", "鎬濇簮瀹嬩綋路鐗囧ご鐗囧熬瀛楀箷"],
            ["Noto Sans SC", "鎬濇簮榛戜綋路鏂伴椈瀛楀箷鏉?],
            ["Ma Shan Zheng", "椹杽鏀挎瘺绗旀シ涔β峰彜瑁呯墖鍚?],
            ["Long Cang", "榫欒棌浣撀锋墜鍐欑墖鍚?],
            ["Zhi Mang Xing", "琛屼功鎵嬪啓路姝︿緺鐗囧悕"],
            ["Liu Jian Mao Cao", "鑽変功鎵嬪啓路涔︽硶鐗囧悕"],
        ]},
        { name: "褰辫瀛楀箷 路 澶х墖鏍囬 鈽?, online: true, items: [
            ["Anton", "Anton路棰勫憡鐗囧ぇ瀛?],
            ["Bebas Neue", "Bebas Neue路鐗囧ご鏃堕棿鐮?],
            ["Oswald", "Oswald路涓嬫í鏉″瓧骞?],
            ["Archivo Black", "Archivo Black路浣撹偛姣斿垎鍓插箷"],
            ["Staatliches", "Staatliches路娴锋姤鏍囬"],
            ["Six Caps", "Six Caps路鏋佺獎鐗囧ご"],
            ["Rubik Mono One", "Rubik Mono One路缁艰壓澶ф爣棰?],
            ["Alfa Slab One", "Alfa Slab One路澶嶅彜slab"],
            ["Bungee", "Bungee路闇撹櫣鎷涚墝鐗囧ご"],
            ["Cinzel", "Cinzel路鍙茶瘲濂囧够鐗囧悕"],
            ["Playfair Display", "Playfair Display路鏂囪壓鐗囧绀?],
            ["Bodoni Moda", "Bodoni Moda路鏃跺皻绾綍鐗?],
            ["Marcellus", "Marcellus路鍙ゅ吀鐗囧悕"],
            ["Rye", "Rye路瑗块儴鐗?],
            ["Black Ops One", "Black Ops One路鍔ㄤ綔鐗?],
        ]},
        { name: "绉戞妧鏁扮爜锛堝緢閫傚悎鏄剧ず鏃堕棿锛夆榿", online: true, items: [
            ["Orbitron", "Orbitron路绉戝够HUD"],
            ["Rajdhani", "Rajdhani路绉戞妧瀛楀箷鏉?],
            ["Teko", "Teko路杩愬姩鍊掕鏃?],
            ["Share Tech Mono", "Share Tech Mono路鏁扮爜浠〃"],
            ["VT323", "VT323路CRT鑽у厜灞?],
            ["Press Start 2P", "Press Start 2P路鍍忕礌娓告垙"],
            ["Audiowide", "Audiowide路璧涜溅HUD"],
            ["Michroma", "Michroma路澶┖鐗囧ご"],
            ["Electrolize", "Electrolize路鐢靛瓙浠〃"],
            ["Russo One", "Russo One路鏈烘鍐涗簨"],
            ["Play", "Play路閫氱敤绉戞妧浣?],
        ]},
        { name: "绯荤粺瀛椾綋 路 涓枃锛堟湰鏈鸿浜嗘墠鐢熸晥锛?, online: false, items: [
            ["Microsoft YaHei", "寰蒋闆呴粦"],
            ["SimHei", "榛戜綋"],
            ["SimSun", "瀹嬩綋"],
            ["KaiTi", "妤蜂綋"],
            ["FangSong", "浠垮畫"],
            ["LiSu", "闅朵功"],
            ["YouYuan", "骞煎渾"],
            ["STXihei", "鍗庢枃缁嗛粦"],
            ["STHeiti", "鍗庢枃榛戜綋"],
            ["STHupo", "鍗庢枃鐞ョ弨"],
            ["STXingkai", "鍗庢枃琛屾シ"],
            ["STXinwei", "鍗庢枃鏂伴瓘"],
            ["STZhongsong", "鍗庢枃涓畫"],
            ["Source Han Sans SC", "鎬濇簮榛戜綋锛堟湰鏈虹増锛?],
            ["Source Han Serif SC", "鎬濇簮瀹嬩綋锛堟湰鏈虹増锛?],
            ["PingFang SC", "鑻规柟锛圡ac锛?],
            ["Hiragino Sans GB", "鍐潚榛戜綋锛圡ac锛?],
        ]},
        { name: "绯荤粺瀛椾綋 路 鑻辨枃锛堟湰鏈鸿浜嗘墠鐢熸晥锛?, online: false, items: [
            ["Impact", "Impact路缁忓吀澶у瓧骞?],
            ["Arial Black", "Arial Black路绮楅粦"],
            ["Bahnschrift SemiBold Condensed", "Bahnschrift路DIN绐勪綋"],
            ["Segoe UI Black", "Segoe UI Black"],
            ["Franklin Gothic Medium", "Franklin Gothic"],
            ["Trebuchet MS", "Trebuchet MS"],
            ["Verdana", "Verdana"],
            ["Courier New", "Courier New路绛夊"],
            ["Menlo", "Menlo路绛夊(Mac)"],
            ["Arial", "绯荤粺榛樿(Arial)"],
        ]},
    ];

    // 鎸?id 鏌ュ瓧浣撲俊鎭紙family = 瀹為檯鐢ㄤ簬 CSS 鐨勫瓧鏃忓悕锛?    function fontMeta(id) {
        for (const g of FONT_GROUPS) {
            for (const it of g.items) {
                if (it[0] === id) return { id: it[0], family: it[2] || it[0], online: g.online };
            }
        }
        return null;
    }
    // 鎷煎嚭瀹屾暣鐨?font-family 涓诧細鑷畾涔夊瓧浣撳悕 > 閫変腑鐨勫瓧浣?> 涓枃鍏滃簳閾?    function fontStack(id) {
        let stack;
        if (!id || id === "Arial") {
            stack = "Arial";
        } else {
            const m = fontMeta(id);
            stack = '"' + (m ? m.family : id) + '", ' + FONT_FALLBACK;
        }
        const custom = (fontCustom || "").trim().replace(/["\\]/g, "");
        if (custom) stack = '"' + custom + '", ' + stack;
        return stack;
    }
    // 褰撳墠閫変腑鐨勬槸鍦ㄧ嚎瀛椾綋鏃讹紝鐢熸垚瀵瑰簲鐨?@import锛堝彧鎷夎繖涓€娆撅級
    function onlineFontCssText() {
        if (onlineFont === false) return "";
        const urls = [];
        const m = fontMeta(fontStyle);
        if (m && m.online) {
            let src = DEFAULT_FONT_CSS_SOURCE;
            for (const s of FONT_CSS_SOURCES) {
                if (s[0] === fontCssSource) src = fontCssSource;
            }
            urls.push(src + "?family=" + encodeURIComponent(m.family).replace(/%20/g, "+") + "&display=swap");
        }
        const extra = (fontCustomCss || "").trim();
        if (/^https?:\/\//i.test(extra)) urls.push(extra);
        let css = "";
        for (const u of urls) css += '@import url("' + u.replace(/["\\]/g, "") + '");\n';
        return css;
    }
    function applyOnlineFontStyle() {
        CreateStyleElement("vts-online-font", onlineFontCssText(), true);
    }
    // 璁剧疆鐣岄潰閲岀殑銆屽瓧浣撴簮銆嶄笅鎷?    function buildFontSourceOptions() {
        let html = "";
        for (const s of FONT_CSS_SOURCES) {
            html += '<option value="' + s[0] + '">' + s[1] + '</option>';
        }
        return html;
    }
    // 璁剧疆鐣岄潰閲岀殑瀛椾綋涓嬫媺
    function buildFontOptions() {
        let html = "";
        for (const g of FONT_GROUPS) {
            html += '<optgroup label="' + g.name + '">';
            for (const it of g.items) html += '<option value="' + it[0] + '">' + it[1] + '</option>';
            html += '</optgroup>';
        }
        return html;
    }

    // 榛樿鏃跺尯锛氱涓€琛屾槸涓绘椂鍖猴紙甯﹀畬鏁存棩鏈熷拰鏄熸湡锛夛紝鍏朵綑姣忚涓€涓檮鍔犳椂鍖?    const DEFAULT_ZONE_LIST    = "Asia/Shanghai 鍖椾含\nAmerica/New_York 绾界害\nEurope/London 浼︽暒";

    // 鍒濆鍖栧€?    fullShow = (fullShow == undefined)?false:fullShow;
    hideTimeBar = (hideTimeBar == undefined)?false:hideTimeBar;
    showSecond = (showSecond == undefined)?true:showSecond;
    pos = (pos == undefined)?2:pos;
    pos_top_space = (pos_top_space == undefined)?14:pos_top_space;
    pos_transverse_space = (pos_transverse_space == undefined)?0:pos_transverse_space;

    fontSize_min = (fontSize_min == undefined)?DEFAULT_FONT_SIZES.min:fontSize_min;
    fontSize_small = (fontSize_small == undefined)?DEFAULT_FONT_SIZES.small:fontSize_small;
    fontSize_medium = (fontSize_medium == undefined)?DEFAULT_FONT_SIZES.medium:fontSize_medium;
    fontSize_large = (fontSize_large == undefined)?DEFAULT_FONT_SIZES.large:fontSize_large;
    fontSize_max = (fontSize_max == undefined)?DEFAULT_FONT_SIZES.max:fontSize_max;

    fontColor = (fontColor == undefined)?DEFAULT_FONT_COLOR:fontColor;
    fontStyle = (fontStyle == undefined)?"LXGW WenKai Mono TC":fontStyle;
    bgColor = (bgColor == undefined)?DEFAULT_BG_COLOR:bgColor;
    barOpacity = (barOpacity == undefined)?DEFAULT_OPACITY:barOpacity;
    timeOffset = (timeOffset == undefined)?8:timeOffset;
    showStroke = (showStroke == undefined)?true:showStroke;
    strokeColor = (strokeColor == undefined)?DEFAULT_STROKE_COLOR:strokeColor;
    multiZone = (multiZone == undefined || multiZone === "")?DEFAULT_ZONE_LIST:multiZone;
    webClock = (webClock == undefined)?true:webClock;
    inlineShow = (inlineShow == undefined)?true:inlineShow;
    pageFontSize = (pageFontSize == undefined)?16:pageFontSize;
    bottomBarOn = (bottomBarOn == undefined)?true:bottomBarOn;
    weatherShow = (weatherShow == undefined)?true:weatherShow;
    showDate = (showDate == undefined)?true:showDate;
    showWeekday = (showWeekday == undefined)?true:showWeekday;
    showLunar = (showLunar == undefined)?true:showLunar;
    hideZoneName = (hideZoneName == undefined)?false:hideZoneName;
    onlineFont = (onlineFont == undefined)?true:onlineFont;
    fontCssSource = (fontCssSource == undefined || fontCssSource === "")?DEFAULT_FONT_CSS_SOURCE:fontCssSource;
    fontCustom = (fontCustom == undefined)?"":fontCustom;
    fontCustomCss = (fontCustomCss == undefined)?"":fontCustomCss;

    // 棣栨杩愯鏈増鏃讹紝寮哄埗濂楃敤涓€娆℃柊鐨勮瑙夋柟妗堬紙榛勫瓧/鐧借櫄褰?澶у瓧鍙?鍗婇€忔槑锛夛紝涔嬪悗浠嶅彲鍦ㄨ缃噷鑷敱淇敼
    const STYLE_VERSION_TAG = "style_v050_applied";
    if (GM_getValue(STYLE_VERSION_TAG) != true) {
        fontColor = DEFAULT_FONT_COLOR;
        strokeColor = DEFAULT_STROKE_COLOR;
        bgColor = DEFAULT_BG_COLOR;
        barOpacity = DEFAULT_OPACITY;
        showStroke = true;
        fontSize_min = DEFAULT_FONT_SIZES.min;
        fontSize_small = DEFAULT_FONT_SIZES.small;
        fontSize_medium = DEFAULT_FONT_SIZES.medium;
        fontSize_large = DEFAULT_FONT_SIZES.large;
        fontSize_max = DEFAULT_FONT_SIZES.max;
        GM_setValue("font_color", fontColor);
        GM_setValue("stroke_color", strokeColor);
        GM_setValue("bg_color", bgColor);
        GM_setValue("bar_opacity", barOpacity);
        GM_setValue("show_stroke", showStroke);
        GM_setValue("min_font", fontSize_min);
        GM_setValue("small_font", fontSize_small);
        GM_setValue("medium_font", fontSize_medium);
        GM_setValue("large_font", fontSize_large);
        GM_setValue("max_font", fontSize_max);
        GM_setValue(STYLE_VERSION_TAG, true);
    }

    // 棰滆壊缁熶竴鎴?#rrggbbaa锛氳€佺増鏈彲鑳藉瓨杩囧懡鍚嶈壊/"rgb()"杩欑被鍐欐硶锛?    // 鐩存帴瀵瑰瓧绗︿覆鍋?substring 瑁佸壀浼氭妸鍙栬壊鍣ㄥ拰閫忔槑搴﹁В鏋愬紕鍧?    function normalizeColor(color, fallback) {
        if (typeof color !== "string") return fallback;
        const c = color.trim();
        if (/^#[0-9a-f]{6}$/i.test(c)) return c.toLowerCase() + "ff";
        if (/^#[0-9a-f]{8}$/i.test(c)) return c.toLowerCase();
        if (/^#[0-9a-f]{3}$/i.test(c)) {
            return "#" + c.slice(1).split("").map(function (x) { return x + x; }).join("") + "ff";
        }
        try {
            const ctx = document.createElement("canvas").getContext("2d");
            ctx.fillStyle = "#010203"; // 鍝ㄥ叺鍊硷細璧嬪€煎け璐ユ椂浠嶆槸瀹?            ctx.fillStyle = c;
            const v = String(ctx.fillStyle);
            if (v === "#010203") return fallback;
            if (/^#[0-9a-f]{6}$/i.test(v)) return v + "ff";
            const m = v.match(/^rgba?\(([^)]+)\)$/i);
            if (m) {
                const p = m[1].split(",").map(function (x) { return parseFloat(x); });
                const hex = function (n) {
                    const h = Math.round(n).toString(16);
                    return h.length === 1 ? "0" + h : h;
                };
                const a = p.length > 3 ? Math.round(p[3] * 255) : 255;
                return "#" + hex(p[0]) + hex(p[1]) + hex(p[2]) + hex(a);
            }
        } catch (e) {}
        return fallback;
    }
    fontColor = normalizeColor(fontColor, DEFAULT_FONT_COLOR);
    bgColor = normalizeColor(bgColor, DEFAULT_BG_COLOR);
    strokeColor = normalizeColor(strokeColor, DEFAULT_STROKE_COLOR);

    applyOnlineFontStyle();// 鎸夊綋鍓嶉€変腑鐨勫瓧浣撴寕杞藉湪绾垮瓧浣?    let menu1 = GM_registerMenuCommand ("璁剧疆", openSetting, "");

    // 鎵嬫満绔叆鍙ｏ細Tampermonkey 鑿滃崟鍦ㄦ墜鏈轰笂涓嶅ソ鐐癸紙iOS 杩樺緱鍏堣繘鎵╁睍寮圭獥锛夛紝
    // 缁欎竴涓崐閫忔槑鐨勬偓娴皬鎸夐挳锛岀偣涓€涓嬬洿鎺ュ紑璁剧疆闈㈡澘锛涙闈㈢涓嶅嚭鐜般€?    function createMobileEntry() {
        if (!IS_MOBILE || !document.body) return;
        var btn = document.createElement("div");
        btn.id = "vt-mobile-entry";
        btn.textContent = "鈴?;
        btn.style.cssText = [
            "position: fixed",
            "right: calc(8px + " + SAFE_RIGHT + ")",
            "bottom: calc(56px + " + SAFE_BOTTOM + ")",
            "width: 40px",
            "height: 40px",
            "display: flex",
            "align-items: center",
            "justify-content: center",
            "font-size: 20px",
            "color: #fff",
            "background: rgba(0,0,0,0.45)",
            "border-radius: 50%",
            "opacity: 0.55",
            "z-index: 99990", /* 浣庝簬璁剧疆闈㈡澘(100000)锛岄潰鏉挎墦寮€鏃惰嚜鐒惰鐩栦綇 */
            "cursor: pointer",
            "-webkit-tap-highlight-color: transparent",
            "-webkit-user-select: none",
            "user-select: none",
            "touch-action: manipulation"
        ].join(";") + ";";
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            openSetting();
        });
        document.body.appendChild(btn);
    }
    createMobileEntry();
    // // 璁℃椂鍣ㄤ綅缃?    // var pos = 2;
    // // 璁℃椂鍣ㄥ瓧浣撳ぇ灏?    // var fontSize = 32;
    // // 璁℃椂鍣ㄥ瓧浣?    // var fontStyle = "寰蒋闆呴粦";

    let rootBox;
    var settingBox;
    let isBrowserDark = false;
    function openSetting() {
        // 闈㈡澘鏈綋鍦?shadow DOM 閲岋紝document.querySelector("#vt-setting") 姘歌繙鏌ヤ笉鍒帮紝
        // 涔嬪墠姣忔鐐硅彍鍗曢兘浼氬彔涓€灞傛柊闈㈡澘锛岃繖閲屾敼鐢ㄥ涓昏妭鐐瑰垽鏂?        if (document.getElementById("vt-setting-shadow")) return;
        settingBox = null;
        var settingStyle = document.createElement("style");
        settingStyle.type="text/css";
        settingStyle.id="vt-classs";
        var settingStyleInner = `
        div#vt-setting {
            ${IS_MOBILE
                ? `top: calc(8px + ${SAFE_TOP});
            left: calc(8px + ${SAFE_LEFT});
            width: calc(100vw - 16px - ${SAFE_LEFT} - ${SAFE_RIGHT});
            max-height: 76vh;`
                : `top: 40px;
            left: calc(100vw - 300px);
            width: 250px;
            max-height: 82vh;`}
            border: 1px solid gray;
            position: fixed;
            display: block;
            z-index: 100000;
            margin: 0;
            padding: 0;
            border-radius: 6px;
            font-size: ${IS_MOBILE ? "14px" : "small"};
            overflow-y: auto;
            -webkit-overflow-scrolling: touch;
            color-scheme: light dark;
        }
        #vt-setting.light {
            color: black;
            background-color: white;
            color-scheme: light;
        }
        #vt-setting.dark {
            color: black;
            background-color: #4a4a4a;
            color-scheme: dark;
        }
        #vts-title {
            background-color:gray;
            display: inline-table;
            width: 100%;
            border-top-left-radius: 5px;
            border-top-right-radius: 5px;
            padding: ${IS_MOBILE ? "8px 0px" : "3px 0px"};
            text-align: center;
            color: white;
            cursor: move;
            height: ${IS_MOBILE ? "24px" : "17px"};
            line-height: ${IS_MOBILE ? "24px" : "17px"};
            user-select:none;
            -webkit-user-select:none;
            touch-action: none; /* 鎵嬫満涓婃嫋鏍囬鏃朵笉瑙﹀彂椤甸潰婊氬姩 */
        }
        #vts-close-btn {
            right: 0px;top:
            0px;font-size: 17px;
            position: absolute;
            background-color: #d77c84;
            width: 44px;
            height: 22px;
            line-height: 24px;
            border-top-right-radius: 5px;
            user-select:none;
        }
        #vts-close-btn:hover {
            background-color: #e81123;
            cursor: default;
        }
        div#vts-general {
            margin-top: 5px;
        }
        #vts-pos input,#vts-general input {
            margin-right: 5px;
        }
        #vts-pos input:is(:nth-child(4),:nth-child(6)) {
            margin-left: 35px;
        }
        .vts-fieldset {
            border: 1px solid #c7c7c7;
            padding: 5px;
            margin: auto 5px 2px;
        }
        .vts-fieldset>legend {
            font-size: small;
            color: gray;
            width: auto;
            padding: 0px 5px;
        }
        #vts-font input,#vts-pos-top,#vts-pos-transverse,#vts-font-style-name,#vts-color input {
            width: 110px;
            font-size: revert;
            outline: revert;
            border: revert;
            appearance: revert;
        }
        #vts-color input.vts-opacity-input-number {
            width: 42px;
        }
        #vts-color input.vts-input {
            width: 52px;
            height: 22px;
            padding: 0 2px;
        }
        .vts-input-number,.vts-input,.vts-select {
            line-height: revert;
            appearance: auto !important;
            width: 110px;
            font-size: revert;
            outline: revert;
            border: revert;
            margin-top: 1px;
        }
        .vts-select {
            margin-top: 2px;
        }
        #vts-font select {
            width: 176px;
            max-width: 100%;
        }
        #vts-font input[type=checkbox] {
            width: auto;
            margin-right: 5px;
        }
        #vts-font .vts-hint {
            margin: 2px 0 3px;
        }
        #vts-font input[type=text] {
            width: 176px;
            max-width: 100%;
            box-sizing: border-box;
        }
        #vts-submit {
            margin-top: 10px;
            text-align: center;
        }
        #vts-submit>input {
            margin: 0;
            padding: 0 10px;
            appearance: auto;
            border: revert;
            border-radius: revert;
            background: revert;
            font-size: revert;
        }
        #vts-submit>input:not(:first-child) {
            margin-left: 20px;
        }
        #vts-save.disable {
            cursor: not-allowed;
            pointer-events: none;
            background-color: #c0c0c0;
            border-color: #8a8a8a;
            border-width: 1px;
            border-radius: 3px;
            color: azure;
            padding: 1px 10px;
        }
        #vts-tips {
            font-size: 13px;
            color: green;
            margin: 10px auto 5px 10px;
        }
        .vts-textarea {
            width: 100%;
            box-sizing: border-box;
            margin-top: 3px;
            font-size: 12px;
            font-family: Consolas, Menlo, monospace;
            line-height: 1.45;
            padding: 3px 4px;
            resize: vertical;
            color: inherit;
            background: rgba(255,255,255,.9);
            color: #222;
            border: 1px solid #c7c7c7;
            border-radius: 4px;
        }
        .vts-hint {
            font-size: 11px;
            color: #888;
            margin-top: 4px;
            line-height: 1.4;
        }
        ${IS_MOBILE ? `
        /* 鎵嬫満涓婏細鎺т欢缁欒冻鐐瑰嚮楂樺害锛岃緭鍏ユ 16px 璧凤紙iOS 灏忎簬 16px 鑱氱劍浼氭斁澶ф暣椤碉級 */
        #vts-close-btn {
            width: 44px;
            height: 32px;
            line-height: 32px;
            font-size: 18px;
        }
        #vts-title { height: 32px; line-height: 32px; }
        #vt-setting input, #vt-setting select, #vt-setting textarea,
        .vts-input-number, .vts-input, .vts-select {
            font-size: 16px !important;
            min-height: 32px;
        }
        #vt-setting input[type=checkbox], #vt-setting input[type=radio] {
            width: 20px;
            height: 20px;
            min-height: 0;
            vertical-align: middle;
        }
        #vt-setting .vts-fieldset>legend { font-size: 13px; }
        #vt-setting label, #vt-setting span { -webkit-user-select: none; user-select: none; }
        .vts-textarea { font-size: 13px !important; }
        #vts-submit>input {
            min-width: 88px;
            min-height: 36px;
            font-size: 15px !important;
            padding: 0 14px;
        }
        #vts-pos input:is(:nth-child(4),:nth-child(6)) { margin-left: 12px; }
        .vts-input-number, .vts-input, .vts-select { width: 92px; }
        #vt-setting { -webkit-tap-highlight-color: transparent; }
        ` : ''}`;
        settingStyle.textContent = settingStyleInner;
        // document.querySelector("head").appendChild(settingStyle);
        // CreateStyleElement("vt-classs", settingStyleInner, false)

        settingBox = document.createElement("div");
        settingBox.id = "vt-setting";
        var innerHtml = `<span id="vts-title">璁剧疆
        <span id="vts-close-btn">鈺?/span>
    </span>
    <div id="vts-general">
        <fieldset class="vts-fieldset">
            <legend>閫氱敤璁剧疆</legend>
            <input type="checkbox" name="show-full-screen" id="vts-general-check0">
            <label for="left">浠呭叏灞忔椂鏄剧ず</label>
            <input type="checkbox" name="hide-time-bar" id="vts-general-check1">
            <label for="left">闅愯棌鏃堕棿鏉?/label><br>
            <input type="checkbox" name="show-second" id="vts-general-check2">
            <label for="left">鏄剧ず绉?/label>
            <input type="checkbox" name="show-stroke" id="vts-general-check3">
            <label title="鏄剧ず鎻忚竟/铏氬奖鐨勬椂鍊欎細鈥滈殣钘忊€濊儗鏅鑹? >鏄剧ず铏氬奖馃挰</label><br>
            <input type="checkbox" name="web-clock" id="vts-general-check4">
            <label for="left" title="娌℃湁瑙嗛锛堟垨瑙嗛鏃堕棿鏉′笉鏄剧ず锛夋椂锛屽湪缃戦〉瑙掕惤鏄剧ず涓€涓偓娴椂閽?>缃戦〉涔熸樉绀烘椂閽燄煉?/label><br>
            <input type="checkbox" name="inline-show" id="vts-general-check11">
            <label for="left" title="缃戦〉閲岀殑鍐呭祵瑙嗛锛堥椤?feed銆丷eels銆丼horts銆佺洿鎾崱鐗囩瓑锛変篃鏄剧ず鏃堕棿鏉★紱鍏虫帀鍚庡彧鏈夊叏灞忔墠鏄剧ず">缃戦〉/鍐呭祵瑙嗛鏄剧ず馃挰</label><br>
            <input type="checkbox" name="show-weather" id="vts-general-check6">
            <label for="left" title="姣忎釜鏃跺尯鍚庨潰杩藉姞璇ュ煄甯傜殑瀹炴椂澶╂皵锛圤pen-Meteo锛岄渶鑱旂綉锛涘彇涓嶅埌灏辫嚜鍔ㄤ笉鏄剧ず锛?>鏄剧ず瀹炴椂澶╂皵馃挰</label><br>
            <input type="checkbox" name="bottom-bar" id="vts-general-check5">
            <label for="left" title="鍦ㄩ〉闈㈡渶涓嬫柟鍥哄畾鏄剧ず涓€鏉″寘鍚叏閮ㄦ椂鍖虹殑鏃堕棿锛堝叏灞忔椂闅愯棌锛?>搴曢儴澶氭椂鍖烘潯馃挰</label><br>
            <input type="checkbox" name="show-date" id="vts-general-check7">
            <label for="left" title="鏄惁鏄剧ず骞?鏈?鏃?>鏄剧ず鏃ユ湡馃挰</label>
            <input type="checkbox" name="show-weekday" id="vts-general-check8">
            <label for="left" title="鏄惁鏄剧ず鍛ㄥ嚑">鏄剧ず鏄熸湡馃挰</label><br>
            <input type="checkbox" name="show-lunar" id="vts-general-check9">
            <label for="left" title="鍖椾含鏃堕棿棰濆鏄剧ず鍐滃巻鏃ユ湡">鏄剧ず鍐滃巻馃挰</label>
            <input type="checkbox" name="hide-zone-name" id="vts-general-check10">
            <label for="left" title="澶氭椂鍖烘椂闅愯棌鍩庡競/鏃跺尯鍚嶇О锛屽彧淇濈暀鏃堕棿銆佹棩鏈熺瓑瀹為檯鍐呭">闅愯棌鏃跺尯鍚嶇О馃挰</label><br>
        </fieldset>
    </div>
    <div id="vts-zone">
        <fieldset class="vts-fieldset">
            <legend>澶氭椂鍖?/legend>
            <label title="姣忚涓€涓椂鍖猴紱绗竴琛屼负涓绘椂鍖猴紙鏄剧ず瀹屾暣鏃ユ湡鍜屾槦鏈燂級銆傚啓銆屾椂鍖篒D 鏄剧ず鍚嶃€嶏紝涔熻銆屾樉绀哄悕 鏃跺尯ID銆嶃€佺函鍩庡競鍚嶃€乁TC+8 杩欑被鍐欐硶">鏃跺尯鍒楄〃馃挰锛?/label>
            <textarea id="vts-zone-list" class="vts-textarea" rows="4" spellcheck="false"></textarea>
            <div style="margin-top:4px;display:flex;gap:6px;align-items:center;">
                <input id="vts-zone-default" type="button" value="濉叆甯哥敤涓夋椂鍖?>
                <span class="vts-hint" style="margin-top:0;">鍖椾含 / 绾界害 / 浼︽暒</span>
            </div>
            <div class="vts-hint">姣忚涓€涓紝渚嬶細<br>Asia/Shanghai 鍖椾含<br>America/New_York 绾界害<br>Europe/London 浼︽暒<br>涔熷彲鍙啓锛氱航绾?br>澶氳涓嶇敓鏁堟椂锛岀湅娴忚鍣ㄦ帶鍒跺彴鐨勯粍鑹茶鍛?/div>
        </fieldset>
    </div>
    <div id="vts-pos">
        <fieldset class="vts-fieldset">
            <legend>璁℃椂鍣ㄤ綅缃?/legend>
            <input type="radio" name="timer-position" id="vts-pos-radio0"><label for="left">宸?/label>
            <input type="radio" name="timer-position" id="vts-pos-radio1"><label for="left">涓?/label>
            <input type="radio" name="timer-position" id="vts-pos-radio2"><label for="left">鍙?/label>
            <br><label for="fontSize">椤堕儴璺濈锛?/label><input type="number" name="fontSize" id="vts-pos-top"
                class="vts-input-number" min="-1000" max="1000" value="10">
            <br><label for="fontSize">宸﹀彸鍋忕Щ锛?/label><input type="number" name="fontSize" id="vts-pos-transverse"
                class="vts-input-number" min="-2000" max="2000" value="10">
        </fieldset>
    </div>
    <div id="vts-font">
        <fieldset class="vts-fieldset">
            <legend>璁℃椂鍣ㄥ瓧浣?/legend>
            <label title="瑙嗛鐢诲箙寰堝皬鏃讹紝鏄剧ず鏈€灏忓瓧浣?>鏈€灏忦煉細</label><input type="number" name="fontSize" id="vts-font-size-min"
                class="vts-input-number" min="9" max="99" value="18"><br>
            <label title="瑙嗛鐢诲箙灏忔椂锛屾樉绀鸿緝灏忓瓧浣?>杈冨皬馃挰锛?/label><input type="number" name="fontSize" id="vts-font-size-small"
                class="vts-input-number" min="9" max="99" value="24"><br>
            <label title="瑙嗛鐢诲箙涓€鑸ぇ灏忔椂锛屾樉绀轰竴鑸ぇ灏忓瓧浣?>涓€鑸煉細</label><input type="number" name="fontSize"
                id="vts-font-size-medium" class="vts-input-number" min="9" max="99" value="34"><br>
            <label title="瑙嗛鐢诲箙澶ф椂锛屾樉绀鸿緝澶у瓧浣?>杈冨ぇ馃挰锛?/label><input type="number" name="fontSize" id="vts-font-size-large"
                class="vts-input-number" min="9" max="99" value="44"><br>
            <label title="瑙嗛鐢诲箙寰堝ぇ鏃讹紝鏄剧ず鏈€澶у瓧浣?>鏈€澶ю煉細</label><input type="number" name="fontSize" id="vts-font-size-max"
                class="vts-input-number" min="9" max="99" value="54"><br />
            <label title="闈炲叏灞忥紙缃戦〉椤甸潰銆佸唴宓岃棰戙€丷eels/Shorts锛夋椂鐨勬椂闂村瓧鍙凤紝鐙珛浜庝笂闈簲妗ｏ紱濉?0 琛ㄧず浠嶆寜鐢诲箙鑷姩">缃戦〉瀛楀彿馃挰锛?/label><input type="number" name="fontSize" id="vts-page-font-size"
                class="vts-input-number" min="0" max="99" value="16"><br />
            <br style="display:none;" />
            <label title="甯?鈽?鐨勮鑱旂綉鍔犺浇锛堝彧涓嬭浇褰撳墠閫変腑杩欎竴娆撅級锛屾媺涓嶅埌鑷姩鍥為€€绯荤粺瀛椾綋" for="fontStyle">瀛椾綋鈽侌煉細</label>
            <select name="fontStyle" class="vts-select" id="vts-font-style-name">${buildFontOptions()}</select>
            <input type="checkbox" id="vts-online-font">
            <label title="鍏虫帀鍚庡畬鍏ㄤ笉鑱旂綉鍔犺浇瀛椾綋锛屽彧鐢ㄥ唴缃瓧浣撳拰绯荤粺瀛椾綋" for="left">鍦ㄧ嚎瀛椾綋鈽侌煉?/label><br>
            <label title="鍦ㄧ嚎瀛椾綋鐨凜SS鏉ユ簮锛涘墠闈笉琛屽氨鎹笅涓€涓? for="left">瀛椾綋婧愷煉細</label>
            <select id="vts-font-css-source" class="vts-select">${buildFontSourceOptions()}</select><br>
            <label title="濉湰鏈哄凡瑁呭瓧浣撳悕锛堝 鏂规鍏颁涵榛戯級锛屾帓鍦ㄦ墍閫夊瓧浣撲箣鍓嶏紱鐣欑┖琛ㄧず涓嶇敤">鑷畾涔夊瓧浣撳悕馃挰锛?/label><input type="text" id="vts-font-custom" maxlength="60" placeholder="鐣欑┖涓嶄娇鐢?><br>
            <label title="鑷繁鎵樼鐨勫瓧浣揅SS鍦板潃锛坔ttp/https锛夛紝濉簡浼氫竴璧峰姞杞?>鑷畾涔夊瓧浣揅SS馃挰锛?/label><input type="text" id="vts-font-custom-css" maxlength="300" placeholder="https://鈥?font.css">
            <div class="vts-hint">褰辫瀛楀箷绫伙紙榛勬补浣?鎬濇簮瀹嬩綋/姣涚瑪瀛?棰勫憡鐗囧ぇ瀛楃瓑锛夐兘鍦ㄥ甫 鈽?鐨勫垎缁勯噷锛涢娆￠€夌敤瑕佽仈缃戜笅杞戒竴娆★紝涔嬪悗璧版祻瑙堝櫒缂撳瓨銆傚姞杞藉け璐ヤ細閫€鍥炵郴缁熷瓧浣擄紝涓嶅奖鍝嶇湅鏃堕棿銆?/div>
        </fieldset>
    </div>
    <div id="vts-color">
        <fieldset class="vts-fieldset">
            <legend>棰滆壊/閫忔槑搴?/legend>
            <label title="鏂囧瓧棰滆壊: CSS鏀寔鐨勬墍鏈夐鑹叉牸寮?鍛藉悕(濡?Red銆丟reen銆丅lue绛?,hex,rgb,hsl,lch)">鍓嶆櫙鑹拆煉細</label><input type="color" name="font-color" id="vts-font-color"
                class="vts-input" size="9" maxlength="30" value="#ffe100"><label title="鏂囧瓧閫忔槑搴?~255"> 閫忔槑搴︼細</label><input type="number" name="font-opacity" id="vts-font-opacity"
                class="vts-opacity-input-number" step="1" min="0" max="255" value="255"><br>
            <label title="鑳屾櫙棰滆壊: CSS鏀寔鐨勬墍鏈夐鑹叉牸寮?鍛藉悕(濡?Red銆丟reen銆丅lue绛?,hex,rgb,hsl,lch)">鑳屾櫙鑹拆煉細</label><input type="color" name="bg-color" id="vts-bg-color"
                class="vts-input" size="9" maxlength="30" value="#000000"><label title="鑳屾櫙閫忔槑搴?~255"> 閫忔槑搴︼細</label><input type="number" name="bg-opacity" id="vts-bg-opacity"
                class="vts-opacity-input-number" step="1" min="0" max="255" value="0"><br>
            <label title="铏氬奖棰滆壊: CSS鏀寔鐨勬墍鏈夐鑹叉牸寮?鍛藉悕(濡?Red銆丟reen銆丅lue绛?,hex,rgb,hsl,lch)">铏氬奖鑹拆煉細</label><input type="color" name="stroke-color" id="vts-stroke-color"
                class="vts-input" size="9" maxlength="30" value="#ffffff"><label title="铏氬奖閫忔槑搴?~255"> 閫忔槑搴︼細</label><input type="number" name="stroke-opacity" id="vts-stroke-opacity"
                class="vts-opacity-input-number" step="1" min="0" max="255" value="255"><br>
            <label title="鏁翠綋閫忔槑搴?鑼冨洿0-1,鍙互涓哄皬鏁?">鍏ㄥ眬閫忔槑搴︷煉細</label><input type="number" name="opacity" id="vts-opacity"
                class="vts-input-number" step="0.05" min="0" max="1" value="0.85"><br>
        </fieldset>
    </div>
    <div id="vts-submit">
        <input id="vts-save" type="button" value="淇濆瓨">
        <input id="vts-close" type="button" value="鍏抽棴">
        <input id="vts-reset" type="button" value="閲嶇疆">
        <input id="vts-backup" type="button" value="澶囦唤閰嶇疆">
        <input id="vts-restore" type="button" value="鎭㈠閰嶇疆">
        <input id="vts-backup-input" type="file" accept=".json" style="display:none">
    </div>
    <div id="vts-tips">Tips锛氱偣鍑讳繚瀛樿浣忚缃?/div>`;

        rootBox = document.createElement('div');
        rootBox.id = "vt-setting-shadow";

        const shadowRoot = rootBox.attachShadow({mode: 'open'});
        createEscapeHtmlElement(settingBox, innerHtml);

        // 鍒ゆ柇绯荤粺涓婚
        if (window.matchMedia) {
            isBrowserDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        if (isBrowserDark) {
            settingBox.classList.add('dark');
        } else {
            settingBox.classList.add('light');
        }

        shadowRoot.appendChild(settingStyle);
        shadowRoot.appendChild(settingBox);
        //const escapeHTMLPolicy = getEscapeHTMLPolicy();
        //if (escapeHTMLPolicy != undefined ) {
        //    var escaped  = getEscapeHTMLPolicy().createHTML(innerHtml);
        //    settingBox.innerHTML = escaped;
        //} else {
        //    settingBox.innerHTML = innerHtml;
        //}
        document.body.appendChild(rootBox);
        // 娣诲姞浜嬩欢
        settingBox.querySelector("#vts-general-check0").addEventListener("change",function(){radioChange(this.checked,'check')});
        settingBox.querySelector("#vts-general-check1").addEventListener("change",function(){radioChange(this.checked,'hidetimebar')});
        settingBox.querySelector("#vts-general-check2").addEventListener("change",function(){radioChange(this.checked,'showSecond')});
        settingBox.querySelector("#vts-general-check3").addEventListener("change",function(){radioChange(this.checked,'show-stroke')});
        settingBox.querySelector("#vts-pos-radio0").addEventListener("change",function(){radioChange(0,'radio')});
        settingBox.querySelector("#vts-pos-radio1").addEventListener("change",function(){radioChange(1,'radio')});
        settingBox.querySelector("#vts-pos-radio2").addEventListener("change",function(){radioChange(2,'radio')});
        settingBox.querySelector("#vts-pos-top").addEventListener("input",function(){radioChange(this.value,'top')});
        settingBox.querySelector("#vts-pos-transverse").addEventListener("input",function(){radioChange(this.value,'transverse')});
        settingBox.querySelector("#vts-font-size-min").addEventListener("input",function(){radioChange(this.value,'fontsize-min')});
        settingBox.querySelector("#vts-font-size-small").addEventListener("input",function(){radioChange(this.value,'fontsize-small')});
        settingBox.querySelector("#vts-font-size-medium").addEventListener("input",function(){radioChange(this.value,'fontsize-medium')});
        settingBox.querySelector("#vts-font-size-large").addEventListener("input",function(){radioChange(this.value,'fontsize-large')});
        settingBox.querySelector("#vts-font-size-max").addEventListener("input",function(){radioChange(this.value,'fontsize-max')});

        settingBox.querySelector("#vts-font-color").addEventListener("input",function(){radioChange(this.value,'font-color')});
        settingBox.querySelector("#vts-font-opacity").addEventListener("input",function(){radioChange(this.value,'font-opacity')});
        settingBox.querySelector("#vts-font-style-name").addEventListener("input",function(){radioChange(this.value,'font-style')});
        settingBox.querySelector("#vts-online-font").addEventListener("change",function(){radioChange(this.checked,'onlinefont')});
        settingBox.querySelector("#vts-font-css-source").addEventListener("change",function(){radioChange(this.value,'fontcsssource')});
        settingBox.querySelector("#vts-font-custom").addEventListener("input",function(){radioChange(this.value,'fontcustom')});
        settingBox.querySelector("#vts-font-custom-css").addEventListener("input",function(){radioChange(this.value,'fontcustomcss')});
        settingBox.querySelector("#vts-bg-color").addEventListener("input",function(){radioChange(this.value,'bg-color')});
        settingBox.querySelector("#vts-bg-opacity").addEventListener("input",function(){radioChange(this.value,'bg-opacity')});
        settingBox.querySelector("#vts-stroke-color").addEventListener("input",function(){radioChange(this.value,'stroke-color')});
        settingBox.querySelector("#vts-stroke-opacity").addEventListener("input",function(){radioChange(this.value,'stroke-opacity')});
        settingBox.querySelector("#vts-opacity").addEventListener("input",function(){radioChange(this.value,'opacity')});

        settingBox.querySelector("#vts-general-check4").addEventListener("change",function(){radioChange(this.checked,'webclock')});
        settingBox.querySelector("#vts-general-check11").addEventListener("change",function(){radioChange(this.checked,'inlineshow')});
        settingBox.querySelector("#vts-page-font-size").addEventListener("input",function(){radioChange(this.value,'pagefont')});
        settingBox.querySelector("#vts-general-check5").addEventListener("change",function(){radioChange(this.checked,'bottombar')});
        settingBox.querySelector("#vts-general-check6").addEventListener("change",function(){radioChange(this.checked,'weather')});
        settingBox.querySelector("#vts-general-check7").addEventListener("change",function(){radioChange(this.checked,'showdate')});
        settingBox.querySelector("#vts-general-check8").addEventListener("change",function(){radioChange(this.checked,'showweekday')});
        settingBox.querySelector("#vts-general-check9").addEventListener("change",function(){radioChange(this.checked,'showlunar')});
        settingBox.querySelector("#vts-general-check10").addEventListener("change",function(){radioChange(this.checked,'hidezonename')});
        settingBox.querySelector("#vts-zone-list").addEventListener("input",function(){radioChange(this.value,'zonelist')});
        settingBox.querySelector("#vts-zone-default").addEventListener("click",function(){
            var ta = settingBox.querySelector("#vts-zone-list");
            ta.value = DEFAULT_ZONE_LIST;
            radioChange(ta.value,'zonelist');
        });

        settingBox.querySelector("#vts-save").addEventListener("click",vtsSaveSetting);
        settingBox.querySelector("#vts-close").addEventListener("click",vtsClose);
        settingBox.querySelector("#vts-close-btn").addEventListener("click",vtsClose);
        settingBox.querySelector("#vts-reset").addEventListener("click",vtsResetSetting);
        settingBox.querySelector("#vts-backup").addEventListener("click",vtsExportBackup);
        settingBox.querySelector("#vts-restore").addEventListener("click",function(){ settingBox.querySelector("#vts-backup-input").click(); });
        settingBox.querySelector("#vts-backup-input").addEventListener("change",vtsImportBackupFile);
        initSetting();
        // 浣胯缃獥鍙ｅ彲鎷栧姩:
        // dragElement(document.getElementById("vt-setting"));
        dragElement(settingBox);
    }

    // 杞崲涓哄彲淇″厓绱?    // 娉ㄦ剰锛氬悓鍚嶇瓥鐣ュ彧鑳藉垱寤轰竴娆★紝閲嶅 createPolicy 浼氱洿鎺ユ姏閿欙紝鎵€浠ヨ繖閲屽繀椤荤紦瀛?    let escapeHTMLPolicy;
    let escapePolicyReady = false;
    function getEscapeHTMLPolicy() {
        if (escapePolicyReady) return escapeHTMLPolicy;
        escapePolicyReady = true;
        if (window.trustedTypes && window.trustedTypes.createPolicy) {
            const names = ["myEscapePolicy", "vtsEscapePolicy", "vts-escape-" + Date.now()];
            for (const name of names) {
                try {
                    escapeHTMLPolicy = window.trustedTypes.createPolicy(name, {
                        createHTML: (string) => string,
                    });
                    break;
                } catch (e) { /* 鍚嶅瓧琚崰鐢ㄥ氨鎹笅涓€涓?*/ }
            }
        }
        return escapeHTMLPolicy;
    }

    // 鍒涘缓鍙俊鍏冪礌
    function createEscapeHtmlElement(boxElement, htmlText) {
        const policy = getEscapeHTMLPolicy();
        try {
            boxElement.innerHTML = policy ? policy.createHTML(htmlText) : htmlText;
        } catch (e) {
            // 椤甸潰寮哄埗 Trusted Types 涓旂瓥鐣ヤ笉鍙敤鏃讹紝閫€鍥炵函鏂囨湰锛岃嚦灏戜笉璁╄剼鏈穿鎺?            boxElement.textContent = htmlText;
        }
        return boxElement;
    }

    // 鍒濆鍖栬缃晫闈?    function initSetting() {
        settingBox.querySelector("#vts-general-check0").checked = fullShow;
        settingBox.querySelector("#vts-general-check1").checked = hideTimeBar;
        settingBox.querySelector("#vts-general-check2").checked = showSecond;
        settingBox.querySelector("#vts-general-check3").checked = showStroke;
        settingBox.querySelector("#vts-general-check4").checked = webClock;
        settingBox.querySelector("#vts-general-check5").checked = bottomBarOn;
        settingBox.querySelector("#vts-general-check6").checked = weatherShow;
        settingBox.querySelector("#vts-general-check7").checked = showDate;
        settingBox.querySelector("#vts-general-check8").checked = showWeekday;
        settingBox.querySelector("#vts-general-check9").checked = showLunar;
        settingBox.querySelector("#vts-general-check10").checked = hideZoneName;
        settingBox.querySelector("#vts-general-check11").checked = inlineShow;
        settingBox.querySelector("#vts-page-font-size").value = pageFontSize;
        settingBox.querySelector("#vts-zone-list").value = multiZone;
        switch (pos) {
            case 0:
                settingBox.querySelector("#vts-pos-radio0").checked = true;
                break;
            case 1:
                settingBox.querySelector("#vts-pos-radio1").checked = true;
                break;
            case 2:
                settingBox.querySelector("#vts-pos-radio2").checked = true;
        }
        settingBox.querySelector("#vts-pos-top").value = pos_top_space;
        settingBox.querySelector("#vts-pos-transverse").value = pos_transverse_space;
        settingBox.querySelector("#vts-font-size-min").value = fontSize_min;
        settingBox.querySelector("#vts-font-size-small").value = fontSize_small;
        settingBox.querySelector("#vts-font-size-medium").value = fontSize_medium;
        settingBox.querySelector("#vts-font-size-large").value = fontSize_large;
        settingBox.querySelector("#vts-font-size-max").value = fontSize_max;
        //document.querySelector("#vts-font-size-number").value = fontSize;
        // 瀛椾綋涓嬫媺锛氳€佺増鏈瓨鐨勫瓧浣撳悕鎴栨墜鍐欒嚜瀹氫箟鍊间笉鍦ㄥ垪琛ㄩ噷鏃讹紝琛ヤ竴椤瑰嚭鏉ワ紝閬垮厤鍥炶惤鍒伴粯璁?        var fontSelect = settingBox.querySelector("#vts-font-style-name");
        var fontInList = false;
        for (var fi = 0; fi < fontSelect.options.length; fi++) {
            if (fontSelect.options[fi].value === fontStyle) fontInList = true;
        }
        if (!fontInList && fontStyle) {
            var fontOption = document.createElement("option");
            fontOption.value = fontStyle;
            fontOption.textContent = "锛堟棫璁剧疆锛? + fontStyle;
            fontSelect.appendChild(fontOption);
        }
        fontSelect.value = fontStyle;
        settingBox.querySelector("#vts-online-font").checked = onlineFont;
        settingBox.querySelector("#vts-font-css-source").value = fontCssSource;
        settingBox.querySelector("#vts-font-custom").value = fontCustom;
        settingBox.querySelector("#vts-font-custom-css").value = fontCustomCss;
        settingBox.querySelector("#vts-font-color").value = fontColor.substring(0,7);
        settingBox.querySelector("#vts-font-opacity").value = parseInt(fontColor.substring(7),16);
        settingBox.querySelector("#vts-bg-color").value = bgColor.substring(0,7);
        settingBox.querySelector("#vts-bg-opacity").value = parseInt(bgColor.substring(7),16);
        settingBox.querySelector("#vts-opacity").value = barOpacity;
        settingBox.querySelector("#vts-stroke-color").value = strokeColor.substring(0,7);
        settingBox.querySelector("#vts-stroke-opacity").value = parseInt(strokeColor.substring(7),16);
    }

    function radioChange(params,type) {
        if(type=="check") {
            fullShow = params;
        }
        if(type=="hidetimebar") {
            hideTimeBar = params;
        }
        if(type=="showSecond") {
            showSecond = params;
        }
        if(type=="show-stroke"){
            showStroke = params;
        }
        if(type=="webclock"){
            webClock = params;
        }
        if(type=="bottombar"){
            bottomBarOn = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="weather"){
            weatherShow = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
            weatherLastCheck = 0;
            refreshWeather(true);
        }
        if(type=="showdate"){
            showDate = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="showweekday"){
            showWeekday = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="showlunar"){
            showLunar = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="hidezonename"){
            hideZoneName = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="zonelist"){
            multiZone = params;
            zoneCache.raw = null; // 閲嶆柊瑙ｆ瀽鏃跺尯
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if(type=="radio") {
            pos = params;
        }
        if(type=="font-style") {
            fontStyle = params;
            applyOnlineFontStyle();// 鎹㈠瓧浣撳氨鎸夐渶鎸傝浇/鎹㈡帀鍦ㄧ嚎瀛椾綋
        }
        if(type=="onlinefont") {
            onlineFont = params;
            applyOnlineFontStyle();
        }
        if(type=="fontcsssource") {
            fontCssSource = params;
            applyOnlineFontStyle();
        }
        if(type=="fontcustom") {
            fontCustom = params;
        }
        if(type=="fontcustomcss") {
            fontCustomCss = params;
            applyOnlineFontStyle();
        }
        if (type=="top") {
            if ((params < -1000 || params > 1000)) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                pos_top_space = Number(params);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="transverse") {
            if ((params < -2000 || params > 2000)) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                pos_transverse_space = Number(params);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type=="number") {
            if ((params < 9 || params > 99)) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type.indexOf("fontsize")==0) {
            if ((params < 9 || params > 99)) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                switch (type) {
                    case "fontsize-min":
                        fontSize_min = params;
                        break;
                    case "fontsize-small":
                        fontSize_small = params;
                        break;
                    case "fontsize-medium":
                        fontSize_medium = params;
                        break;
                    case "fontsize-large":
                        fontSize_large = params;
                        break;
                    case "fontsize-max":
                        fontSize_max = params;
                }
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type.indexOf("color")>0) {
            if ( isColor(params) ) {
                switch (type) {
                    case "font-color":
                        fontColor = params + fontColor.substring(7);
                        break;
                    case "bg-color":
                        bgColor = params + bgColor.substring(7);
                        break;
                    case "stroke-color":
                        strokeColor = params + strokeColor.substring(7);
                        break;
                }
                settingBox.querySelector("#vts-save").classList.remove("disable");
            } else {
                settingBox.querySelector("#vts-save").classList.add("disable");
            }
        }
        if (type.indexOf("opacity")>=0) {
            if (params < 0) {
                settingBox.querySelector("#vts-save").classList.add("disable");
                params = 0;
            } else if (params > 255) {
                settingBox.querySelector("#vts-save").classList.add("disable");
                params = 255;
            }
            switch (type) {
                case "opacity":
                    if (params < 0 || params > 1 ) {
                        if (params > 1) {
                            settingBox.querySelector("#vts-save").classList.add("disable");
                            barOpacity = 1;
                        }
                    } else {
                        barOpacity = params;
                        settingBox.querySelector("#vts-save").classList.remove("disable");
                    }
                    break;
                case "font-opacity":
                    fontColor = fontColor.substring(0,7) + (parseInt(params)<16 ? "0" + parseInt(params).toString(16) : parseInt(params).toString(16));
                    break;
                case "bg-opacity":
                    bgColor = bgColor.substring(0,7) + (parseInt(params)<16 ? "0" + parseInt(params).toString(16) : parseInt(params).toString(16));
                    break;
                case "stroke-opacity":
                    strokeColor = strokeColor.substring(0,7) + (parseInt(params)<16 ? "0" + parseInt(params).toString(16) : parseInt(params).toString(16));
                    break;
            }
        }
        if (type=="inlineshow") {
            inlineShow = params;
            settingBox.querySelector("#vts-save").classList.remove("disable");
        }
        if (type=="pagefont") {
            var pageFsVal = Number(params);
            if (isNaN(pageFsVal) || pageFsVal < 0 || pageFsVal > 99) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                pageFontSize = Math.round(pageFsVal);
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
        if (type == "timeoffset") {
            if (params < -12 || params > 14 || params % 1 != 0 ) {
                settingBox.querySelector("#vts-save").classList.add("disable");
            } else {
                timeOffset = params;
                settingBox.querySelector("#vts-save").classList.remove("disable");
            }
        }
    }

    // 淇濆瓨鎸夐挳
    function vtsSaveSetting() {
        GM_setValue("fullShow",fullShow);
        GM_setValue("hideTimeBar",hideTimeBar);
        GM_setValue("showSecond",showSecond);
        GM_setValue("show_stroke",showStroke);
        GM_setValue("web_clock",webClock);
        GM_setValue("inline_show",inlineShow);
        GM_setValue("page_font",pageFontSize);
        GM_setValue("bottom_bar",bottomBarOn);
        GM_setValue("show_weather",weatherShow);
        GM_setValue("show_date",showDate);
        GM_setValue("show_weekday",showWeekday);
        GM_setValue("show_lunar",showLunar);
        GM_setValue("hide_zone_name",hideZoneName);
        GM_setValue("multi_zone",multiZone);
        GM_setValue("pos",pos);
        GM_setValue("pos_top",pos_top_space);
        GM_setValue("pos_transverse",pos_transverse_space);
        GM_setValue("min_font",fontSize_min);
        GM_setValue("small_font",fontSize_small);
        GM_setValue("medium_font",fontSize_medium);
        GM_setValue("large_font",fontSize_large);
        GM_setValue("max_font",fontSize_max);

        GM_setValue("font_color",fontColor);
        GM_setValue("font_style",fontStyle);
        GM_setValue("online_font",onlineFont);
        GM_setValue("font_css_source",fontCssSource);
        GM_setValue("font_custom",fontCustom);
        GM_setValue("font_custom_css",fontCustomCss);
        GM_setValue("bg_color",bgColor);
        GM_setValue("bar_opacity",barOpacity);

        GM_setValue("time_offset",timeOffset);
        GM_setValue("stroke_color",strokeColor);

        //fontSize = document.querySelector("#vts-font-size-number").value;
        // fontStyle = document.querySelector("#vts-font-style-name").value;

        let textTips1 = "Tips锛氫繚瀛樻垚鍔燂紒";
        let textTips2 = "Tips锛氬啀娆′繚瀛樻垚鍔燂紒";
        let currentText = settingBox.querySelector("#vts-tips").innerText;
        if(currentText == textTips1) {
            settingBox.querySelector("#vts-tips").innerText = textTips2;
        } else {
            settingBox.querySelector("#vts-tips").innerText = textTips1;
        }
    }
    // ============ 澶囦唤 / 鎭㈠锛?.6.16锛?============
    // 闈㈡澘姝ゅ墠鍙兘閫愰」鎵嬪姩鎶勶紱杩欓噷鎶婄敤鎴风湡瀹炰繚瀛樼殑 32 椤归厤缃暣浣撳鍑烘垚 JSON锛?    // 鎹㈣澶?/ 閲嶈 / 鎹㈡祻瑙堝櫒鏃跺彲鍘熸牱鎭㈠锛堣鐨勬槸娌圭尨瀛樺偍锛屼笉鏄粯璁ゅ€硷級銆?    var BACKUP_SCRIPT = "video-fullscreen-clock";
    var BACKUP_KEYS = ["fullShow","hideTimeBar","showSecond","pos","pos_top","pos_transverse","min_font","small_font","medium_font","large_font","max_font","font_style","font_color","bg_color","bar_opacity","time_offset","show_stroke","stroke_color","multi_zone","web_clock","inline_show","page_font","bottom_bar","show_weather","show_date","show_weekday","show_lunar","hide_zone_name","online_font","font_css_source","font_custom","font_custom_css"];

    function vtsBackupEnvelope(kind, data) {
        var ver = "";
        try { ver = (typeof GM_info === "object" && GM_info.script && GM_info.script.version) || ""; } catch (e) {}
        return {
            __backup: true,
            script: BACKUP_SCRIPT,
            version: ver,
            kind: kind,
            exportedAt: new Date().toISOString(),
            data: data
        };
    }

    function vtsDownloadJson(obj, name) {
        var blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = name;
        a.click();
        setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 1500);
    }

    function vtsExportBackup() {
        var data = {};
        var n = 0;
        BACKUP_KEYS.forEach(function (k) {
            var v = GM_getValue(k);
            if (v !== undefined && v !== null && v !== "") { data[k] = v; n++; }
        });
        if (!n) { alert("杩樻病鏈変繚瀛樿繃浠讳綍璁剧疆锛屽厛鐐广€屼繚瀛樸€嶅啀澶囦唤"); return; }
        vtsDownloadJson(vtsBackupEnvelope("full", data), "fullscreen-clock-backup-" + Date.now() + ".json");
        alert("宸插鍑?" + n + " 椤硅缃紝鎹㈣澶囧悗鍙偣銆屾仮澶嶉厤缃€嶅鍏?);
    }

    function vtsImportBackupFile(e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
            try {
                var obj = JSON.parse(ev.target.result);
                var data = (obj && obj.__backup && obj.data) ? obj.data : obj;
                if (!data || typeof data !== "object") throw new Error("bad");
                var n = 0;
                BACKUP_KEYS.forEach(function (k) {
                    if (Object.prototype.hasOwnProperty.call(data, k)) { GM_setValue(k, data[k]); n++; }
                });
                if (!n) throw new Error("empty");
                alert("宸叉仮澶?" + n + " 椤硅缃紝椤甸潰灏嗗埛鏂扮敓鏁?);
                location.reload();
            } catch (err) {
                alert("澶囦唤鏂囦欢鏃犳晥");
            }
        };
        reader.readAsText(file);
        e.target.value = "";
    }

    // 鍙栨秷鎸夐挳
    function vtsClose() {
        // 鏍峰紡鍜岄潰鏉块兘鍦?shadowRoot 鍐咃紝闅忓涓昏妭鐐逛竴璧风Щ闄ゅ嵆鍙?        if (rootBox && rootBox.parentNode) rootBox.remove();
        settingBox = null;
    }
    // 閲嶇疆鎸夐挳
    function vtsResetSetting() {
        fullShow = false;
        hideTimeBar = false;
        showSecond = true;
        showStroke = true;
        pos = 2;
        pos_top_space = 14;
        pos_transverse_space = 0;
        fontSize_min = DEFAULT_FONT_SIZES.min;//鏈€灏?        fontSize_small = DEFAULT_FONT_SIZES.small;//灏?        fontSize_medium = DEFAULT_FONT_SIZES.medium;//涓瓑
        fontSize_large = DEFAULT_FONT_SIZES.large;//澶?        fontSize_max = DEFAULT_FONT_SIZES.max;//鏈€澶?        //fontSize = 32;
        fontStyle = "LXGW WenKai Mono TC";
        onlineFont = true;
        fontCssSource = DEFAULT_FONT_CSS_SOURCE;
        fontCustom = "";
        fontCustomCss = "";
        applyOnlineFontStyle();
        fontColor = DEFAULT_FONT_COLOR;//榛勫瓧
        bgColor = DEFAULT_BG_COLOR;
        barOpacity = DEFAULT_OPACITY;//鍗婇€忔槑
        timeOffset = 8;
        showStroke = true;//铏氬奖寮€鍏充篃瑕佸浣嶏紝鍚﹀垯閲嶇疆鍚庡彲鑳借繕鏄叧鐫€鐨?        strokeColor = DEFAULT_STROKE_COLOR;//鐧借壊铏氬奖
        webClock = true;
        inlineShow = true;
        pageFontSize = 16;
        bottomBarOn = true;
        weatherShow = true;
        showDate = true;
        showWeekday = true;
        showLunar = true;
        hideZoneName = false;
        multiZone = DEFAULT_ZONE_LIST;
        zoneCache.raw = null;

        initSetting();
        settingBox.querySelector("#vts-tips").innerText = "宸查噸缃负榛樿,鐐瑰嚮鈥滀繚瀛樷€濊浣忚缃紒";
        //vtsClose();
    }
     /**
     * [isFullscreen 鍒ゆ柇娴忚鍣ㄦ槸鍚﹀叏灞廬
     * @return [鍏ㄥ睆鍒欒繑鍥炲綋鍓嶈皟鐢ㄥ叏灞忕殑鍏冪礌,涓嶅叏灞忚繑鍥瀎alse]
     */
    function isFullscreen(){
        if (document.fullscreenElement    ||
            document.msFullscreenElement  ||
            document.mozFullScreenElement ||
            document.webkitFullscreenElement) return true;
        // iOS Safari 鐨勬挱鏀惧櫒鍏ㄥ睆涓嶈蛋鏍囧噯 Fullscreen API
        if (document.webkitDisplayingFullscreen) return true;
        if (IS_MOBILE) {
            var vids = document.getElementsByTagName("video");
            for (var i = 0; i < vids.length; i++) {
                if (vids[i].webkitDisplayingFullscreen) return true;
            }
        }
        return false;
    }

    // 0.6.18锛氱敾涓敾锛圥iP锛夌姸鎬佷笅鐢讳腑鐢荤獥鍙ｅ彧娓叉煋 video 鏈韩锛岄〉闈㈤噷鐨勬椂闂存潯鏃㈢湅涓嶅埌涔熸病鎰忎箟
    function isPipActive(){
        try {
            if (document.pictureInPictureElement) return true;
            if (document.webkitPictureInPictureElement) return true;
        } catch (e) {}
        return false;
    }

    // ---- 棰滆壊宸ュ叿锛氭妸 #rrggbbaa 杞垚 rgba()锛屽苟鐢熸垚涓€鍦堟煍鍜岀殑鐧借壊铏氬奖 ----
    function parseColor(color) {
        if (typeof color !== "string" || !/^#/.test(color)) {
            return { r: 255, g: 255, b: 255, a: 1 };
        }
        let h = color.slice(1);
        if (h.length === 3) { h = h.split("").map(c => c + c).join(""); }
        return {
            r: parseInt(h.substr(0, 2), 16) || 0,
            g: parseInt(h.substr(2, 2), 16) || 0,
            b: parseInt(h.substr(4, 2), 16) || 0,
            a: h.length >= 8 ? (parseInt(h.substr(6, 2), 16) / 255) : 1
        };
    }

    // 鐢熸垚鈥滅櫧鑹茶櫄褰扁€濓細澶氬眰鏃犲亸绉荤殑妯＄硦闃村奖锛岃秺闈犲唴瓒婂疄銆佽秺闈犲瓒婃贰
    function buildGlow(color) {
        const c = parseColor(color);
        const rgba = (alpha) => `rgba(${c.r},${c.g},${c.b},${(c.a * alpha).toFixed(2)})`;
        return [
            `0 0 2px ${rgba(1)}`,
            `0 0 5px ${rgba(0.95)}`,
            `0 0 10px ${rgba(0.9)}`,
            `0 0 18px ${rgba(0.75)}`,
            `0 0 30px ${rgba(0.55)}`,
            `1px 2px 8px ${rgba(0.6)}`
        ].join(",");
    }

    // 鎸夎棰戝搴﹀喅瀹氬瓧鍙?    function fontSizeFor(width) {
        if (width >= 1700) return fontSize_max;
        if (width >= 1200) return fontSize_large;
        if (width >= 720) return fontSize_medium;
        if (width <= 200) return fontSize_min;
        return fontSize_small;
    }

    // 鍒涘缓鏃堕棿鏍囩
    function createTag(element) {
        let timeBar = document.createElement("div");
        // 鍒敤銆宼imer銆嶈繖绉嶇珯鍐呭父瑙佺被鍚嶏細绔欑偣鐨?.timer 鏍峰紡锛堟瘮濡?display:none锛変細璇激鏃堕棿鏉?        timeBar.className = "vt-timer";
        timeBar.title = "鐐瑰嚮闅愯棌鏈棰戠殑鏃堕棿鏉★紙10 鍒嗛挓鍚庤嚜鍔ㄦ仮澶嶏級";
        timeBar.style.cssText = [
            "z-index: 101",
            "margin: 0",
            "padding: 2px 8px",
            "border-radius: 4px",
            "line-height: 1.15em",
            "user-select: none",
            "white-space: pre-wrap",
            "height: min-content",
            "letter-spacing: 0.5px",
            "position: absolute",
            "pointer-events: auto",
            "-webkit-tap-highlight-color: transparent",
            "-webkit-user-select: none",
            "touch-action: manipulation"
        ].join(";") + ";";
        return timeBar;
    }

    // 鍙栬棰戠浉瀵光€滄椂闂存潯瀹氫綅鍩哄噯鈥濈殑浣嶇疆锛氱埗瀹瑰櫒鏄畾浣嶅厓绱犳椂鐢?offset锛屽惁鍒欑敤瀹為檯娓叉煋鍧愭爣鎹㈢畻
    function getPlacement(video, timeBar) {
        if (video.offsetParent === video.parentElement) {
            return {
                width: video.offsetWidth,
                height: video.offsetHeight,
                left: video.offsetLeft || 0,
                top: video.offsetTop || 0
            };
        }
        const cb = timeBar.offsetParent;
        if (!cb) {
            return {
                width: video.offsetWidth,
                height: video.offsetHeight,
                left: video.offsetLeft || 0,
                top: video.offsetTop || 0
            };
        }
        const vRect = video.getBoundingClientRect();
        // body/html 涓?static 鏃讹紝缁濆瀹氫綅鐨勫熀鍑嗘槸鈥滃垵濮嬪寘鍚潡鈥濓紙绛夊悓鏂囨。鍧愭爣锛?        const isRootStatic = (cb === document.body || cb === document.documentElement)
            && window.getComputedStyle(cb).position === "static";
        if (isRootStatic) {
            return {
                width: vRect.width || video.offsetWidth,
                height: vRect.height || video.offsetHeight,
                left: vRect.left + (window.pageXOffset || 0),
                top: vRect.top + (window.pageYOffset || 0)
            };
        }
        const cRect = cb.getBoundingClientRect();
        return {
            width: vRect.width || video.offsetWidth,
            height: vRect.height || video.offsetHeight,
            left: vRect.left - cRect.left + (cb.scrollLeft || 0),
            top: vRect.top - cRect.top + (cb.scrollTop || 0)
        };
    }

    // 缁熶竴璁＄畻骞跺鐢ㄦ椂闂存潯鐨勬牱寮忓拰浣嶇疆
    function applyTagStyle(video, timeBar) {
        if (!video || !timeBar) return;
        const box = getPlacement(video, timeBar);
        const width = box.width;
        const space = width <= 200 ? 6 : 10;

        // 鎵嬫満涓婂皝椤?22px锛氱獎灞忔寜瀹藉害绠楀嚭鏉ョ殑瀛楀彿甯稿父鍋忓ぇ锛屽鏃跺尯澶氳浼氱洊浣忓崐涓敾闈?        var tagFontSize = fontSizeFor(width);
        if (IS_MOBILE) tagFontSize = Math.min(tagFontSize, 22);
        // 0.6.18锛氱綉椤甸〉闈?鍐呭祵瑙嗛锛堥潪鍏ㄥ睆锛夌敤鐙珛鐨勩€岀綉椤靛瓧鍙枫€嶏紝0 琛ㄧず浠嶆寜鐢诲箙鑷姩
        if (!isFullscreen()) {
            var pageFs = Number(pageFontSize) || 0;
            tagFontSize = pageFs > 0 ? pageFs : Math.min(tagFontSize, IS_MOBILE ? 18 : 22);
        }
        timeBar.style.fontSize = tagFontSize + "px";
        timeBar.style.color = fontColor;
        timeBar.style.opacity = barOpacity;
        timeBar.style.fontFamily = fontStack(fontStyle);
        timeBar.style.textAlign = (pos === 2 ? "right" : (pos === 1 ? "center" : "left"));
        if (showStroke) {
            timeBar.style.textShadow = buildGlow(strokeColor);
            timeBar.style.backgroundColor = "transparent";
            timeBar.style.fontWeight = "500";
        } else {
            timeBar.style.textShadow = "none";
            timeBar.style.backgroundColor = bgColor;
            timeBar.style.fontWeight = "400";
        }
        if (width > 0) {
            timeBar.style.maxWidth = Math.max(0, width - space * 2) + "px";
        }

        timeBar.style.top = (box.top + pos_top_space) + "px";

        const tagWidth = timeBar.offsetWidth || 0;
        let leftPos;
        switch (pos) {
            case 0: // 宸?                leftPos = box.left + pos_transverse_space + space;
                break;
            case 1: // 涓?                leftPos = box.left + pos_transverse_space + (width - tagWidth) / 2;
                break;
            default: // 鍙?                leftPos = box.left + pos_transverse_space + width - space - tagWidth;
        }
        if (width > tagWidth) {
            leftPos = Math.max(box.left + 2, Math.min(leftPos, box.left + width - tagWidth - 2));
        }
        timeBar.style.right = "auto";
        timeBar.style.left = Math.round(leftPos) + "px";
    }

    // 鏀瑰彉鏃堕棿鏍囩鏍峰紡
    function changeTag(element) {
        // 鍙敤 video 鑷繁鐨勬椂闂存潯锛氬悓涓€瀹瑰櫒閲屾湁澶氫釜 video锛堥瑙堝皬绐椼€佸垪琛ㄩ〉锛夋椂锛?        // 鍘熸潵閫€鍥?querySelector(".timer") 浼氭嬁鍒板埆浜虹殑鏃堕棿鏉★紝浣嶇疆灏遍敊浣嶄簡
        const timeBar = element.__vtTimer;
        if (!timeBar) return;

        // 鐢ㄦ埛鐐硅繃鏃堕棿鏉★細10 鍒嗛挓鍐呬繚鎸侀殣钘忥紙鍒扮偣鑷姩鎭㈠锛?        if (timeBar.__vtHideUntil && Date.now() < timeBar.__vtHideUntil) {
            if (timeBar.style.display !== "none") timeBar.style.display = "none";
            return;
        }

        // 0.6.18锛氱敾涓敾鐘舵€佷笉鍦ㄩ〉闈㈤噷鏄剧ず鏃堕棿鏉?        if (isPipActive()) {
            if (timeBar.style.display !== "none") timeBar.style.display = "none";
            return;
        }
        // 澶皬鐨勮棰戯紙缂╃暐鍥俱€侀瑙堢獥绛夛級涓嶆樉绀猴紝閬垮厤鍏ㄧ珯鍖归厤鍚庢弧灞忓皬瀛?        if (element.offsetWidth < 160 || element.offsetHeight < 90) {
            if (timeBar.style.display !== "none") timeBar.style.display = "none";
            return;
        }
        const fs = !!isFullscreen();
        // 0.6.18锛氶潪鍏ㄥ睆鏃剁敱銆岀綉椤?鍐呭祵瑙嗛鏄剧ず銆嶅喅瀹氾紙棣栭〉 feed銆丷eels銆丼horts 绛夊唴宓岃棰戦兘绠楋級
        const shouldHide = hideTimeBar === true || (fs === false && (fullShow === true || inlineShow === false));
        if (shouldHide) {
            if (timeBar.style.display !== "none") timeBar.style.display = "none";
        } else if (timeBar.style.display !== "block") {
            timeBar.style.display = "block";
        }

        // 鐘舵€佹病鍙樺氨涓嶉噸绠椾綅缃?瀛楀彿锛? 绉掍竴娆＄殑寰幆閲屽啀閲嶅鍐欏崄鍑犱釜鏍峰紡灞炴€т細寰堟氮璐?        const sig = [element.offsetWidth, element.offsetHeight, element.offsetLeft, element.offsetTop, fs ? 1 : 0,
            inlineShow ? 1 : 0, pageFontSize,
            pos, pos_top_space, pos_transverse_space,
            fontStyle, fontCustom, onlineFont ? 1 : 0,
            fontColor, bgColor, barOpacity, showStroke ? 1 : 0, strokeColor,
            fontSize_min, fontSize_small, fontSize_medium, fontSize_large, fontSize_max].join("|");
        if (element.__vtSig === sig) return;
        element.__vtSig = sig;
        applyTagStyle(element, timeBar);
    }

    // 鏃堕棿鏉℃槸缁濆瀹氫綅鐨勫厔寮熻妭鐐癸紝蹇呴』鏈夌‘瀹氱殑瀹氫綅鍩哄噯锛?    // 瑙嗛鐖跺鍣ㄨ嫢涓?static锛宱ffsetParent 浼氳窇鍒?body 涓婏紝椤甸潰婊氬姩/鍏ㄥ睆鏃跺潗鏍囧氨浼氱畻閿欍€?    // 杩欓噷鍙妸 static 瀹瑰櫒鏀规垚 relative锛堜笉鏀瑰彉瀹冪殑瀹為檯浣嶇疆锛夛紝淇濊瘉鍧愭爣濮嬬粓涓€鑷淬€?    function ensurePlacementBase(parent) {
        if (!parent || parent === document.body || parent === document.documentElement) return;
        try {
            if (window.getComputedStyle(parent).position === "static") {
                parent.style.position = "relative";
            }
        } catch (e) {}
    }

    // 涓哄崟涓?video 鍑嗗濂芥椂闂存潯锛堟噿鍔犺浇銆佺埗鑺傜偣琚崲鎺夋椂鑷姩琛ヤ笂锛?    function ensureTimer(video) {
        if (!video || !video.parentElement) return null;
        ensurePlacementBase(video.parentElement);
        let timeBar = video.__vtTimer;
        if (!timeBar || !timeBar.parentNode || !document.contains(timeBar) || timeBar.parentNode !== video.parentElement) {
            if (timeBar && timeBar.parentNode) {
                timeBar.parentNode.removeChild(timeBar);
            }
            timeBar = createTag(video);
            addElementEvent(timeBar);
            video.parentElement.insertBefore(timeBar, video);
            video.__vtTimer = timeBar;
        }
        return timeBar;
    }

    // 缁欏厓绱犳坊鍔犱簨浠?    function addElementEvent(element){
        element.onmouseover = function(even) {
            even.stopPropagation();
        }
        element.onmousemove = function(even) {
            even.stopPropagation();
        }
        element.onmouseenter = function(even) {
            even.stopPropagation();
        }
        // 鐐瑰嚮鏃朵复鏃堕殣钘忥細鍙奖鍝嶈繖涓€涓棰戠殑鏃堕棿鏉★紝10 鍒嗛挓鍚庤嚜鍔ㄦ仮澶嶏紝
        // 涓嶅啀鍍忎互鍓嶉偅鏍锋墦寮€鍏ㄥ眬 hideTimeBar銆佽繛甯﹂殣钘忓簳閮ㄦ潯鍜岀綉椤垫椂閽?        element.onclick = function(even) {
            even.stopPropagation();
            element.__vtHideUntil = Date.now() + 10 * 60 * 1000;
            element.style.display = "none";
        }
    }

    // 鏃堕棿鏂囨湰锛?026-11-11 鍛ㄤ笁 22:11:05
    // ---- 澶氭椂鍖?----
    let zoneCache = {raw: null, list: []};

    // 甯歌鍩庡競鍚?鈫?IANA 鏃跺尯锛堝彧鍐欌€滅航绾︹€濃€滀笢浜€濊繖绉嶅煄甯傚悕涔熻兘璇嗗埆锛?    const CITY_ZONES = {
        "鍖椾含": "Asia/Shanghai", "涓婃捣": "Asia/Shanghai", "涓浗": "Asia/Shanghai", "骞垮窞": "Asia/Shanghai", "娣卞湷": "Asia/Shanghai",
        "棣欐腐": "Asia/Hong_Kong", "鍙板寳": "Asia/Taipei", "涓滀含": "Asia/Tokyo", "澶ч槳": "Asia/Tokyo",
        "棣栧皵": "Asia/Seoul", "鏂板姞鍧?: "Asia/Singapore", "鏇艰胺": "Asia/Bangkok", "鍚夐殕鍧?: "Asia/Kuala_Lumpur",
        "闆呭姞杈?: "Asia/Jakarta", "椹凹鎷?: "Asia/Manila", "娌冲唴": "Asia/Ho_Chi_Minh", "瀛熶拱": "Asia/Kolkata", "鏂板痉閲?: "Asia/Kolkata",
        "杩嫓": "Asia/Dubai", "鎮夊凹": "Australia/Sydney", "澧ㄥ皵鏈?: "Australia/Melbourne", "濂ュ厠鍏?: "Pacific/Auckland",
        "绾界害": "America/New_York", "娲涙潐鐭?: "America/Los_Angeles", "鏃ч噾灞?: "America/Los_Angeles", "瑗块泤鍥?: "America/Los_Angeles",
        "鑺濆姞鍝?: "America/Chicago", "澶氫鸡澶?: "America/Toronto", "娓╁摜鍗?: "America/Vancouver", "鍦ｄ繚缃?: "America/Sao_Paulo",
        "浼︽暒": "Europe/London", "宸撮粠": "Europe/Paris", "鏌忔灄": "Europe/Berlin", "缃楅┈": "Europe/Rome", "鑾柉绉?: "Europe/Moscow",
        "鍩鸿緟": "Europe/Kyiv", "浼婃柉鍧﹀竷灏?: "Europe/Istanbul",
        "缇庡浗": "America/New_York", "鑻卞浗": "Europe/London", "娉曞浗": "Europe/Paris", "寰峰浗": "Europe/Berlin",
        "鏃ユ湰": "Asia/Tokyo", "闊╁浗": "Asia/Seoul", "淇勭綏鏂?: "Europe/Moscow", "婢冲ぇ鍒╀簹": "Australia/Sydney",
        "鍔犳嬁澶?: "America/Toronto", "鍗板害": "Asia/Kolkata", "宸磋タ": "America/Sao_Paulo", "闃胯仈閰?: "Asia/Dubai",
        "鏂拌タ鍏?: "Pacific/Auckland",
        "utc": "UTC", "gmt": "Etc/GMT",
        "beijing": "Asia/Shanghai", "shanghai": "Asia/Shanghai", "hongkong": "Asia/Hong_Kong", "tokyo": "Asia/Tokyo",
        "seoul": "Asia/Seoul", "singapore": "Asia/Singapore", "sydney": "Australia/Sydney", "mumbai": "Asia/Kolkata",
        "newyork": "America/New_York", "losangeles": "America/Los_Angeles", "chicago": "America/Chicago",
        "toronto": "America/Toronto", "london": "Europe/London", "paris": "Europe/Paris", "berlin": "Europe/Berlin",
        "moscow": "Europe/Moscow", "dubai": "Asia/Dubai", "auckland": "Pacific/Auckland"
    };

    function makeZoneFmt(tz) {
        return new Intl.DateTimeFormat("zh-CN", {
            timeZone: tz,
            hourCycle: "h23",
            year: "numeric", month: "2-digit", day: "2-digit",
            hour: "2-digit", minute: "2-digit", second: "2-digit",
            weekday: "short"
        });
    }

    function zoneKey(text) {
        return String(text || "").replace(/[^0-9a-zA-Z\u4e00-\u9fa5]/g, "").toLowerCase();
    }

    // 鎶婁竴娈垫枃瀛楄В鏋愭垚 IANA 鏃跺尯鍚嶏細鏀寔 IANA 鍚嶃€佷腑鑻辨枃鍩庡競鍚嶃€乁TC卤N/GMT卤N
    function resolveZone(text) {
        const t = String(text || "").trim();
        if (!t) return "";
        const off = t.match(/^(?:utc|gmt)?\s*([+-])(\d{1,2})(?::?(\d{2}))?$/i);
        if (off) {
            const h = parseInt(off[2], 10);
            const m = off[3] ? parseInt(off[3], 10) : 0;
            if (m === 0 && h <= 14) {
                // IANA 鐨?Etc/GMT 绗﹀彿鏄弽鐨勶細UTC+8 鈫?Etc/GMT-8
                return "Etc/GMT" + (off[1] === "+" ? "-" : "+") + h;
            }
            return ""; // 鍗婂皬鏃剁被鍋忕Щ鏆備笉鏀寔
        }
        const key = zoneKey(t);
        if (CITY_ZONES[key]) return CITY_ZONES[key];
        try {
            const f = makeZoneFmt(t);
            f.format(new Date()); // 闈炴硶鏃跺尯鍦ㄨ繖閲屼細鎶涢敊
            return t;
        } catch (e) {
            return "";
        }
    }

    // 瑙ｆ瀽鈥滄椂鍖哄垪琛ㄢ€濓細榛樿姣忚 鈥滄椂鍖篒D 鏄剧ず鍚嶁€濓紝涔熷吋瀹光€滄樉绀哄悕 鏃跺尯ID鈥濄€佸煄甯傚悕銆乁TC卤N
    function getZones() {
        if (zoneCache.raw === multiZone) return zoneCache.list;

        let segs = String(multiZone || "").split(/[\n\r;锛泑锝淽+/).filter(function (x) { return x.trim(); });
        // 鏁存鍐欐垚涓€琛屻€佺敤閫楀彿鎴栭】鍙峰苟鍒楁椂锛屽啀鎷嗕竴灞?        if (segs.length === 1 && /[,锛屻€乚/.test(segs[0])) {
            const more = segs[0].split(/[,锛屻€乚+/).filter(function (x) { return x.trim(); });
            if (more.length > 1) segs = more;
        }

        const list = [];
        const failed = [];
        segs.forEach(function (raw) {
            const line = raw.trim().replace(/^[-*路\s]+/, "").trim();
            if (!line) return;
            const tokens = line.replace(/[,锛屻€乚/g, " ").split(/\s+/).filter(Boolean);
            let tz = "";
            let nameParts = [];
            if (tokens.length === 1) {
                tz = resolveZone(tokens[0]);
            } else {
                // 鍏堟寫鈥滅湅璧锋潵灏辨槸鏃跺尯鈥濈殑璇嶏細鍚?/ 鐨?IANA 鍚嶏紝鎴?UTC+8 / GMT-5
                let idx = -1;
                for (let i = 0; i < tokens.length && idx < 0; i++) {
                    if (tokens[i].indexOf("/") > -1 && resolveZone(tokens[i])) idx = i;
                }
                if (idx < 0) {
                    for (let i = 0; i < tokens.length && idx < 0; i++) {
                        if (/^(?:utc|gmt)?\s*[+-]\d/i.test(tokens[i]) && resolveZone(tokens[i])) idx = i;
                    }
                }
                // 閮芥病鏈夋椂锛岄€€鍥炩€滅涓€涓兘璇嗗埆鐨勮瘝鈥濓紙鍩庡競鍚?鍥藉鍚嶏級
                if (idx < 0) {
                    for (let i = 0; i < tokens.length && idx < 0; i++) {
                        if (resolveZone(tokens[i])) idx = i;
                    }
                }
                if (idx >= 0) {
                    tz = resolveZone(tokens[idx]);
                    nameParts = tokens.filter(function (x, i) { return i !== idx; });
                }
            }
            if (!tz) { failed.push(line); return; }

            let name = nameParts.join(" ").trim();
            if (!name) {
                // 鍙啓浜嗕竴涓瘝鏃讹細鍩庡競鍚嶅氨娌跨敤鍘熸枃锛孖ANA 鍚嶅彇鏈€鍚庝竴娈?                const key = zoneKey(tokens[0]);
                name = (CITY_ZONES[key] && CITY_ZONES[key] === tz)
                    ? tokens[0]
                    : tz.split("/").pop().replace(/_/g, " ");
            }
            list.push({ tz: tz, name: name, fmt: makeZoneFmt(tz), primary: list.length === 0 });
        });

        if (!list.length) {
            // 涓€鏉￠兘娌¤В鏋愬嚭鏉ユ椂锛岄€€鍥炲寳浜椂闂达紝閬垮厤鏁翠釜鏃堕棿鏉℃秷澶?            list.push({ tz: "Asia/Shanghai", name: "鍖椾含", fmt: makeZoneFmt("Asia/Shanghai"), primary: true });
        }
        if (failed.length) {
            console.warn("[瑙嗛鍏ㄥ睆鏄剧ず鏃堕棿] 浠ヤ笅鏃跺尯鏃犳硶璇嗗埆锛屽凡璺宠繃锛歕n" + failed.join("\n") +
                "\n姝ｇ‘鏍煎紡锛氭瘡琛屻€屾椂鍖篒D 鏄剧ず鍚嶃€嶏紝濡?Asia/Shanghai 鍖椾含");
        } else if (segs.length > 1 && list.length === 1) {
            console.warn("[瑙嗛鍏ㄥ睆鏄剧ず鏃堕棿] 鍒楄〃鏈夊琛屼絾鍙В鏋愬嚭 1 涓椂鍖猴紝璇锋鏌ユ牸寮?);
        }
        zoneCache = { raw: multiZone, list: list };
        return list;
    }

    // ---- 瀹炴椂澶╂皵锛圤pen-Meteo锛氬厤瀵嗛挜銆佸厑璁歌法鍩燂級----
    const WEATHER_TTL = 10 * 60 * 1000; // 10 鍒嗛挓鍒锋柊涓€娆?    // WMO 澶╂皵浠ｇ爜 鈫?涓枃
    const WCODE = {
        0: "鏅?, 1: "灏戜簯", 2: "澶氫簯", 3: "闃?,
        45: "闆?, 48: "闆惧噰",
        51: "姣涙瘺闆?, 53: "姣涙瘺闆?, 55: "姣涙瘺闆?, 56: "鍐婚洦", 57: "鍐婚洦",
        61: "灏忛洦", 63: "涓洦", 65: "澶ч洦", 66: "鍐婚洦", 67: "鍐婚洦",
        71: "灏忛洩", 73: "涓洩", 75: "澶ч洩", 77: "闆矑",
        80: "闃甸洦", 81: "寮洪樀闆?, 82: "鏆撮洦", 85: "闃甸洩", 86: "寮洪樀闆?,
        95: "闆烽樀闆?, 96: "闆烽樀闆?, 99: "闆烽樀闆?
    };
    // 鏃跺尯 鈫?[绾害, 缁忓害]锛涙病鍒楀埌鐨勶紙濡?UTC+8锛変笉鏄剧ず澶╂皵
    const GEO = {
        "asia/shanghai": [31.23, 121.47], "asia/hong_kong": [22.32, 114.17], "asia/macau": [22.20, 113.54],
        "asia/taipei": [25.03, 121.57], "asia/tokyo": [35.68, 139.69], "asia/seoul": [37.57, 126.98],
        "asia/singapore": [1.35, 103.82], "asia/bangkok": [13.75, 100.50], "asia/kuala_lumpur": [3.14, 101.69],
        "asia/jakarta": [-6.21, 106.85], "asia/manila": [14.60, 120.98], "asia/ho_chi_minh": [10.82, 106.63],
        "asia/kolkata": [19.08, 72.88], "asia/calcutta": [19.08, 72.88], "asia/dhaka": [23.81, 90.41],
        "asia/karachi": [24.86, 67.01], "asia/kabul": [34.53, 69.17], "asia/colombo": [6.93, 79.86],
        "asia/kathmandu": [27.72, 85.32], "asia/yangon": [16.87, 96.20], "asia/phnom_penh": [11.56, 104.92],
        "asia/vientiane": [17.97, 102.63], "asia/ulaanbaatar": [47.89, 106.91], "asia/almaty": [43.24, 76.89],
        "asia/tashkent": [41.30, 69.24], "asia/baku": [40.41, 49.87], "asia/tbilisi": [41.72, 44.79],
        "asia/yerevan": [40.18, 44.51], "asia/jerusalem": [31.77, 35.21], "asia/beirut": [33.89, 35.50],
        "asia/amman": [31.95, 35.93], "asia/baghdad": [33.31, 44.36], "asia/kuwait": [29.37, 47.98],
        "asia/qatar": [25.29, 51.53], "asia/muscat": [23.59, 58.41], "asia/dubai": [25.20, 55.27],
        "asia/riyadh": [24.71, 46.68], "asia/tehran": [35.69, 51.39], "asia/novosibirsk": [55.01, 82.93],
        "asia/krasnoyarsk": [56.01, 92.87], "asia/irkutsk": [52.29, 104.30], "asia/yekaterinburg": [56.84, 60.61],
        "asia/vladivostok": [43.12, 131.89], "asia/makassar": [-5.14, 119.42], "asia/nairobi": [-1.29, 36.82],
        "asia/addis_ababa": [9.03, 38.74], "asia/khartoum": [15.50, 32.56],
        "australia/sydney": [-33.87, 151.21], "australia/melbourne": [-37.81, 144.96],
        "australia/brisbane": [-27.47, 153.03], "australia/perth": [-31.95, 115.86],
        "australia/adelaide": [-34.93, 138.60], "australia/darwin": [-12.46, 130.84],
        "australia/hobart": [-42.88, 147.33], "pacific/auckland": [-36.85, 174.76],
        "pacific/honolulu": [21.31, -157.86], "pacific/fiji": [-18.14, 178.44],
        "america/new_york": [40.71, -74.01], "america/los_angeles": [34.05, -118.24],
        "america/chicago": [41.88, -87.63], "america/toronto": [43.65, -79.38],
        "america/vancouver": [49.28, -123.12], "america/denver": [39.74, -104.99],
        "america/phoenix": [33.45, -112.07], "america/mexico_city": [19.43, -99.13],
        "america/sao_paulo": [-23.55, -46.63], "america/argentina/buenos_aires": [-34.60, -58.38],
        "america/santiago": [-33.45, -70.67], "america/lima": [-12.05, -77.04],
        "america/bogota": [4.71, -74.07], "america/caracas": [10.48, -66.90],
        "america/havana": [23.11, -82.37], "america/panama": [8.98, -79.52],
        "america/edmonton": [53.55, -113.49], "america/winnipeg": [49.90, -97.14],
        "america/st_johns": [47.56, -52.71], "america/anchorage": [61.22, -149.90],
        "europe/london": [51.51, -0.13], "europe/paris": [48.86, 2.35], "europe/berlin": [52.52, 13.40],
        "europe/rome": [41.90, 12.50], "europe/madrid": [40.42, -3.70], "europe/barcelona": [41.39, 2.17],
        "europe/amsterdam": [52.37, 4.90], "europe/brussels": [50.85, 4.35], "europe/zurich": [47.38, 8.54],
        "europe/vienna": [48.21, 16.37], "europe/prague": [50.08, 14.44], "europe/warsaw": [52.23, 21.01],
        "europe/budapest": [47.50, 19.04], "europe/athens": [37.98, 23.73], "europe/stockholm": [59.33, 18.07],
        "europe/oslo": [59.91, 10.75], "europe/copenhagen": [55.68, 12.57], "europe/helsinki": [60.17, 24.94],
        "europe/moscow": [55.76, 37.62], "europe/kyiv": [50.45, 30.52], "europe/kiev": [50.45, 30.52],
        "europe/istanbul": [41.01, 28.98], "europe/lisbon": [38.72, -9.14], "europe/dublin": [53.35, -6.26],
        "europe/edinburgh": [55.95, -3.19], "europe/belgrade": [44.79, 20.45], "europe/bucharest": [44.43, 26.10],
        "europe/sofia": [42.70, 23.32], "europe/riga": [56.95, 24.11],
        "africa/cairo": [30.04, 31.24], "africa/lagos": [6.52, 3.38], "africa/johannesburg": [-26.20, 28.05],
        "africa/cape_town": [-33.92, 18.42], "africa/casablanca": [33.57, -7.59], "africa/accra": [5.60, -0.19],
        "africa/kinshasa": [-4.44, 15.27], "atlantic/canary": [28.10, -15.41]
    };

    // ---- 鍐滃巻锛堝彧缁欏寳浜椂闂撮偅涓€椤瑰姞锛?---
    const LUNAR_DAY = ["", "鍒濅竴", "鍒濅簩", "鍒濅笁", "鍒濆洓", "鍒濅簲", "鍒濆叚", "鍒濅竷", "鍒濆叓", "鍒濅節", "鍒濆崄",
        "鍗佷竴", "鍗佷簩", "鍗佷笁", "鍗佸洓", "鍗佷簲", "鍗佸叚", "鍗佷竷", "鍗佸叓", "鍗佷節", "浜屽崄",
        "寤夸竴", "寤夸簩", "寤夸笁", "寤垮洓", "寤夸簲", "寤垮叚", "寤夸竷", "寤垮叓", "寤夸節", "涓夊崄"];
    let lunarFmt = null;
    try {
        // 鐢ㄦ祻瑙堝櫒鍐呯疆鐨勪腑鍥藉巻娉曪紙ICU锛夛紝涓嶅紩澶栭儴搴?        lunarFmt = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", {
            timeZone: "Asia/Shanghai",
            year: "numeric", month: "long", day: "numeric"
        });
    } catch (e) { lunarFmt = null; }
    const lunarCache = { key: "", text: "" };

    function isChinaZone(zone) {
        if (/^Asia\/(Shanghai|Chongqing|Harbin)$/i.test(String(zone.tz || ""))) return true;
        return /鍖椾含|涓浗|涓婃捣/.test(String(zone.name || ""));
    }

    // 杩斿洖鈥滃啘鍘嗗崄鏈堝豢鍏€濓紱鐜涓嶆敮鎸佷腑鍥藉巻娉曟椂杩斿洖绌猴紝缁濅笉鏄剧ず閿欑殑鏃ユ湡
    function lunarText(date) {
        if (!lunarFmt) return "";
        // 鎸夊垎閽熺紦瀛橈細鍐滃巻涓€澶╀竴鍙橈紝浣嗛伩鍏嶈法鏃跺尯鍗婂皬鏃跺亸绉绘椂鍚屼竴灏忔椂鍙栧埌杩囨湡缁撴灉
        const key = Math.floor(date.getTime() / 60000);
        if (lunarCache.key === key) return lunarCache.text;
        let text = "";
        try {
            const parts = lunarFmt.formatToParts(date);
            let month = "", day = "", hasYearName = false;
            for (let i = 0; i < parts.length; i++) {
                if (parts[i].type === "month") month = parts[i].value;
                else if (parts[i].type === "day") day = parts[i].value;
                else if (parts[i].type === "yearName") hasYearName = true;
            }
            // 娌℃湁骞叉敮骞翠唤璇存槑杩欎釜娴忚鍣ㄦ牴鏈病搴旂敤涓浗鍘嗘硶锛屽畞鍙┖鐫€
            if (month && day && hasYearName) {
                const n = parseInt(day, 10);
                text = "鍐滃巻" + month + (LUNAR_DAY[n] || (n + "鏃?));
            }
        } catch (e) { text = ""; }
        lunarCache.key = key;
        lunarCache.text = text;
        return text;
    }

    function lunarOf(zone, date) {
        return isChinaZone(zone) ? lunarText(date) : "";
    }

    const weatherState = {}; // tz -> {text, ts, pending}

    function coordOf(tz) {
        return GEO[String(tz || "").toLowerCase()] || null;
    }

    // 鍙栧煄甯傚潗鏍囷細鍏堟寜 IANA 鏃跺尯鏌ヨ〃锛涙煡涓嶅埌锛堝 UTC+8 杩欑鍙湁鍋忕Щ鐨勶級鍐嶆寜鏄剧ず鍚嶅弽鏌ュ煄甯?    function coordOfZone(zone) {
        const byTz = coordOf(zone.tz);
        if (byTz) return byTz;
        const tz2 = CITY_ZONES[zoneKey(zone.name)];
        if (tz2 && coordOf(tz2)) return coordOf(tz2);
        return null;
    }

    function weatherOf(zone) {
        if (!weatherShow) return "";
        const w = weatherState[zone.tz];
        return (w && w.text) ? w.text : "";
    }

    // 鎷夊彇澶╂皵锛氭瘡涓椂鍖轰竴鏉¤姹傦紝澶辫触灏变繚鎸佺┖鐧斤紝涓嶆墦鎵?    let weatherLastCheck = 0;
    const WEATHER_CHECK_GAP = 30 * 1000; // 姣?30 绉掓墠妫€鏌ヤ竴娆★紝涓嶅繀姣忕閬嶅巻鏃跺尯
    function refreshWeather(force) {
        if (!weatherShow || typeof fetch !== "function" || !document.body) return;
        if (document.hidden) return;
        const now = Date.now();
        if (!force && weatherLastCheck && (now - weatherLastCheck) < WEATHER_CHECK_GAP) return;
        weatherLastCheck = now;
        getZones().forEach(function (zone) {
            const st = weatherState[zone.tz] || (weatherState[zone.tz] = {});
            if (st.pending) return;
            if (st.ts && (now - st.ts) < WEATHER_TTL) return;
            const coord = coordOfZone(zone);
            if (!coord) return; // 瀹屽叏鏌ヤ笉鍒板煄甯傜殑鏃跺尯锛屼笉鍙栧ぉ姘?            st.pending = true;
            const url = "https://api.open-meteo.com/v1/forecast?latitude=" + coord[0] +
                "&longitude=" + coord[1] + "&current=temperature_2m,weather_code&timezone=auto";
            fetch(url, { credentials: "omit" })
                .then(function (r) { return r.json(); })
                .then(function (j) {
                    const c = j && j.current;
                    if (c && typeof c.temperature_2m === "number") {
                        st.text = (WCODE[c.weather_code] || "澶╂皵") + " " + Math.round(c.temperature_2m) + "掳";
                    }
                    st.ts = Date.now();
                })
                .catch(function () {
                    st.ts = Date.now(); // 澶辫触涔熻鏃堕棿锛岄伩鍏嶆瘡绉掗噸璇?                })
                .then(function () { st.pending = false; });
        });
    }

    function zoneParts(zone, date) {
        const o = {};
        const parts = zone.fmt.formatToParts(date);
        for (let i = 0; i < parts.length; i++) {
            if (parts[i].type !== "literal") o[parts[i].type] = parts[i].value;
        }
        return o;
    }

    // 澶氭椂鍖烘椂闂存枃鏈細姣忎竴琛岄兘鏄€屽悕绉?骞?鏈?鏃?鍛ㄥ嚑 鏃?鍒?绉?澶╂皵銆?    // 鍗曡鏂囨湰鐢?zoneLineText 缁熶竴鐢熸垚锛岃棰戞爣绛?/ 缃戦〉鏃堕挓 / 搴曢儴鏉″叡鐢ㄥ悓涓€濂楁牸寮?    function formatClock(date) {
        return getZones().map(function (zone) { return zoneLineText(zone, date); }).join("\n");
    }

    // ---- 缃戦〉鎮诞鏃堕挓锛堟病鏈夎棰戞椂涔熻兘鐪嬫椂闂达級----
    let pageClock = null;
    function getPageClock() {
        if (pageClock && document.contains(pageClock)) return pageClock;
        if (!document.body) return null;
        pageClock = document.createElement("div");
        pageClock.id = "vt-page-clock";
        pageClock.style.cssText = [
            "position: fixed",
            "z-index: 2147483000",
            "pointer-events: none",
            "padding: 4px 10px",
            "border-radius: 4px",
            "line-height: 1.2em",
            "letter-spacing: 0.5px",
            "user-select: none",
            "white-space: pre"
        ].join(";") + ";";
        document.body.appendChild(pageClock);
        return pageClock;
    }

    function updatePageClock(text, videoVisible) {
        if (!document.body) return;
        // 鍏抽棴璇ュ姛鑳姐€佽棰戜笂宸叉湁鏃堕棿鏉°€佸浜庡叏灞忋€佺敤鎴峰凡鎵嬪姩闅愯棌鏃堕棿鏉°€佹垨璁剧疆绐楀彛鎵撳紑鏃讹紝閮戒笉鏄剧ず缃戦〉鏃堕挓
        if (!webClock || videoVisible || isFullscreen() || hideTimeBar || isPipActive() || document.getElementById("vt-setting-shadow")) {
            if (pageClock) pageClock.style.display = "none";
            return;
        }
        const clock = getPageClock();
        if (!clock) return;
        if (clock.textContent !== text) clock.textContent = text;
        if (clock.style.display !== "block") clock.style.display = "block";
        const sig = [fontColor, bgColor, barOpacity, fontStyle, fontCustom, onlineFont ? 1 : 0,
            showStroke ? 1 : 0, strokeColor, pos, fontSize_small, pageFontSize].join("|");
        if (clock.__vtSig === sig) return;
        clock.__vtSig = sig;
        // 0.6.18锛氱綉椤垫椂閽熶篃鐢ㄧ嫭绔嬬殑銆岀綉椤靛瓧鍙枫€?        var pageClockFs = Number(pageFontSize) || 0;
        clock.style.fontSize = (pageClockFs > 0 ? pageClockFs : Math.min(fontSize_small, IS_MOBILE ? 18 : 26)) + "px";
        // 绐勫睆涓婇暱鏂囨湰锛堝惈鍐滃巻/澶╂皵锛変細椤跺埌灞忓箷澶栵紝闄愬埗瀹藉害骞跺厑璁告崲琛?        clock.style.maxWidth = IS_MOBILE ? "calc(100vw - 24px)" : "80vw";
        clock.style.whiteSpace = IS_MOBILE ? "normal" : "pre";
        clock.style.boxSizing = "border-box";
        clock.style.color = fontColor;
        clock.style.opacity = barOpacity;
        clock.style.fontFamily = fontStack(fontStyle);
        clock.style.textShadow = showStroke ? buildGlow(strokeColor) : "none";
        // 缃戦〉涓婂簳鑹蹭寒鐨勬儏鍐靛緢甯歌锛岀粰涓€灞傛贰榛戝簳淇濊瘉鍙锛堣嚜宸卞湪璁剧疆閲屾敼杩囪儗鏅壊鍒欑敤浣犵殑锛?        clock.style.backgroundColor = parseColor(bgColor).a > 0 ? bgColor : "rgba(0,0,0,0.65)";
        clock.style.top = IS_MOBILE ? "calc(10px + " + SAFE_TOP + ")" : "12px";
        if (pos === 0) {
            clock.style.left = IS_MOBILE ? "calc(12px + " + SAFE_LEFT + ")" : "16px";
            clock.style.right = "auto"; clock.style.transform = "none"; clock.style.textAlign = "left";
        } else if (pos === 1) {
            clock.style.left = "50%"; clock.style.right = "auto"; clock.style.transform = "translateX(-50%)"; clock.style.textAlign = "center";
        } else {
            clock.style.left = "auto";
            clock.style.right = IS_MOBILE ? "calc(12px + " + SAFE_RIGHT + ")" : "16px";
            clock.style.transform = "none"; clock.style.textAlign = "right";
        }
    }

    // ---- 椤甸潰搴曢儴澶氭椂鍖烘椂闂存潯 ----
    let bottomBarEl = null;
    function getBottomBarEl() {
        if (bottomBarEl && document.contains(bottomBarEl)) return bottomBarEl;
        if (!document.body) return null;
        bottomBarEl = document.createElement("div");
        bottomBarEl.id = "vt-bottom-zones";
        bottomBarEl.style.cssText = [
            "position: fixed",
            "left: 0",
            "right: 0",
            "bottom: 0",
            "z-index: 2147483000",
            "pointer-events: none",
            "box-sizing: border-box",
            IS_MOBILE ? "padding: 2px 10px calc(4px + " + SAFE_BOTTOM + ")" : "padding: 2px 14px 3px",
            "display: flex",
            "flex-wrap: wrap",
            "justify-content: center",
            "align-items: baseline",
            IS_MOBILE ? "column-gap: 8px" : "column-gap: 14px",
            "line-height: 1.3em",
            "letter-spacing: 0.5px",
            "user-select: none",
            "text-align: center"
        ].join(";") + ";";
        document.body.appendChild(bottomBarEl);
        return bottomBarEl;
    }

    // 搴曢儴鏉￠噷涓€娈?= 涓€涓椂鍖猴細銆屽悕绉?骞?鏈?鏃?鍛ㄥ嚑 鏃?鍒?绉?澶╂皵銆?    // 鎵嬫満绔笌妗岄潰绔粺涓€浣跨敤瀹屾暣閫氱敤鏍峰紡锛涘彲閫氳繃璁剧疆鍏抽棴鏃ユ湡/鏄熸湡/鍐滃巻/鏃跺尯鍚嶇О
    function zoneLineText(zone, date) {
        const o = zoneParts(zone, date);
        const clock = o.hour + ":" + o.minute + (showSecond ? ":" + o.second : "");
        const w = weatherShow ? weatherOf(zone) : "";
        const lu = (showLunar ? lunarOf(zone, date) : "");
        const namePart = hideZoneName ? "" : (zone.name || "");
        let parts = [];
        if (namePart) parts.push(namePart);
        if (showDate) parts.push(o.year + "-" + o.month + "-" + o.day);
        if (showWeekday) parts.push(o.weekday);
        if (lu) parts.push(lu);
        parts.push(clock);
        if (w) parts.push(w);
        return parts.join(" ").replace(/\s+/g, " ").trim();
    }

    function updateBottomBar(date) {
        if (!document.body) return;
        // 鍏抽棴鍔熻兘銆侀殣钘忔椂闂存潯銆佸師鐢熷叏灞忋€佽缃獥鍙ｆ墦寮€鏃朵笉鏄剧ず
        // 娉ㄦ剰锛氫笉鍥犺缃獥鍙ｆ墦寮€鑰岄殣钘忥紝鍚﹀垯缂栬緫鏃跺尯鏃剁湅涓嶅埌瀹炴椂鏁堟灉
        const hidden = !bottomBarOn || hideTimeBar || isFullscreen();
        if (hidden) {
            if (bottomBarEl) bottomBarEl.style.display = "none";
            return;
        }
        const bar = getBottomBarEl();
        if (!bar) return;
        const zones = getZones();
        while (bar.childNodes.length > zones.length) bar.removeChild(bar.lastChild);
        zones.forEach((zone, i) => {
            let span = bar.childNodes[i];
            if (!span) {
                span = document.createElement("span");
                bar.appendChild(span);
            }
            const text = zoneLineText(zone, date);
            if (span.textContent !== text) span.textContent = text;
        });
        if (bar.style.display !== "flex") bar.style.display = "flex";
        const sig = [fontColor, bgColor, barOpacity, fontStyle, fontCustom, onlineFont ? 1 : 0,
            showStroke ? 1 : 0, strokeColor, fontSize_small].join("|");
        if (bar.__vtSig === sig) return;
        bar.__vtSig = sig;
        bar.style.fontSize = Math.min(fontSize_small, IS_MOBILE ? 15 : 20) + "px";
        bar.style.fontFamily = fontStack(fontStyle);
        bar.style.color = fontColor;
        bar.style.opacity = barOpacity;
        if (showStroke) {
            bar.style.textShadow = buildGlow(strokeColor);
            bar.style.backgroundColor = "rgba(0,0,0,0.55)";
        } else {
            bar.style.textShadow = "none";
            bar.style.backgroundColor = parseColor(bgColor).a > 0 ? bgColor : "rgba(0,0,0,0.55)";
        }
    }

    // 璁剧疆璁℃椂鍣?    var vtTick = null;
    function setTimer(){
        function tick(){
            if (!document.hidden) {
                var text = formatClock(new Date());
                var anyVisible = false;
                var videoList = document.getElementsByTagName('video');
                for (var i = 0; i < videoList.length; i++) {
                    var video = videoList[i];
                    var timeBar = ensureTimer(video);
                    if (!timeBar) continue;
                    if (timeBar.textContent !== text) {
                        timeBar.textContent = text;
                    }
                    changeTag(video);
                    if (timeBar.style.display !== "none") anyVisible = true;
                }
                updatePageClock(text, anyVisible);
                updateBottomBar(new Date());
                refreshWeather();
            }
            // 瀵归綈鍒颁笅涓€涓暣绉掑啀璺戯細setInterval(1000) 浼氱疮绉紓绉伙紝绉掓暟浼氬伓鍙戣烦涓€涓?            vtTick = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
        }
        tick();
    }

    // 鍒囧洖鍓嶅彴鏃剁珛鍒昏ˉ涓€娆★紝鍒仠鐣欏湪鍒囪蛋鍓嶇殑鏃х鏁?    document.addEventListener("visibilitychange", function () {
        if (document.hidden || vtTick === null) return;
        // 涓嶆墦鏂師鏈夊畾鏃跺櫒锛屽彧琛ヤ竴娆＄珛鍗冲埛鏂?        var text = formatClock(new Date());
        var videoList = document.getElementsByTagName('video');
        for (var i = 0; i < videoList.length; i++) {
            var video = videoList[i];
            if (!video.__vtTimer) continue;
            video.__vtTimer.textContent = text;
            changeTag(video);
        }
        updateBottomBar(new Date());
    });

    // 绐楀彛灏哄/鍏ㄥ睆鐘舵€佸彉鍖栨椂锛岄噸鏂拌绠椾綅缃拰瀛楀彿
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

    function refreshAll(){
        var videoList = document.getElementsByTagName('video');
        for (var i = 0; i < videoList.length; i++) {
            changeTag(videoList[i]);
        }
    }
    window.addEventListener("resize", refreshAll);
    document.addEventListener("fullscreenchange", refreshAll);
    document.addEventListener("webkitfullscreenchange", refreshAll);
    document.addEventListener("mozfullscreenchange", refreshAll);
    document.addEventListener("MSFullscreenChange", refreshAll);

    bridgeVideoFullscreen();

    // 鍚姩璁℃椂鍣?    setTimer();

    // 绉诲姩璁剧疆绐楀彛
    // 鎷栧姩闈㈡澘锛歅ointer Events 鍚屾椂瑕嗙洊榧犳爣 / 瑙﹀睆锛岄厤鍚?title 涓婄殑 touch-action:none锛?    // 鎵嬫満涓婃嫋鏍囬鏍忎笉浼氬甫鐫€椤甸潰涓€璧锋粴锛涗綅缃細琚檺鍒跺湪鍙鍖哄唴锛屼笉浼氭嫋鍑哄睆骞曟壘涓嶅洖鏉?    function dragElement(elmnt) {
        var dragging = false, pointerId = null;
        var startX = 0, startY = 0, origLeft = 0, origTop = 0;
        var titleBar = elmnt.querySelector("#vts-title");
        var handle = titleBar || elmnt;
        // 闃叉瀛愬厓绱狅紙鍏抽棴鎸夐挳锛変笂鐨勬嫋鍔ㄨ褰撴垚鏍囬鎷栧姩
        if (titleBar) {
            Array.from(titleBar.children).forEach(function (child) {
                child.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
            });
        }

        handle.addEventListener("pointerdown", onDown);
        handle.addEventListener("pointermove", onMove);
        handle.addEventListener("pointerup", onUp);
        handle.addEventListener("pointercancel", onUp);

        function onDown(e) {
            if (e.target && e.target.id === "vts-close-btn") return;
            if (e.button !== undefined && e.button > 0) return;
            var rect = elmnt.getBoundingClientRect();
            // 鍏堟妸 calc() 瀹氫綅鍥哄寲鎴?px锛屾嫋鍔ㄦ椂鎵嶆湁绋冲畾鐨勫熀鍑?            elmnt.style.left = rect.left + "px";
            elmnt.style.top = rect.top + "px";
            elmnt.style.right = "auto";
            origLeft = rect.left;
            origTop = rect.top;
            startX = e.clientX;
            startY = e.clientY;
            dragging = true;
            pointerId = e.pointerId;
            try { handle.setPointerCapture(e.pointerId); } catch (err) {}
            e.preventDefault();
        }

        function onMove(e) {
            if (!dragging || e.pointerId !== pointerId) return;
            e.preventDefault();
            var w = window.innerWidth, h = window.innerHeight;
            var pw = elmnt.offsetWidth, ph = elmnt.offsetHeight;
            // 鑷冲皯鐣?60px 鍦ㄥ睆鍐咃紝閬垮厤鎷栦涪
            var left = Math.min(Math.max(origLeft + (e.clientX - startX), 60 - pw), w - 60);
            var top = Math.min(Math.max(origTop + (e.clientY - startY), 0), Math.max(0, h - 40));
            elmnt.style.left = left + "px";
            elmnt.style.top = top + "px";
        }

        function onUp(e) {
            if (!dragging) return;
            dragging = false;
            try { handle.releasePointerCapture(pointerId); } catch (err) {}
            pointerId = null;
        }
    }

    function CreateStyleElement(id, cssText, isUpdate){
        var styleElement = document.getElementById(id);
        if (!styleElement) {
            // 鍒涘缓涓€涓柊鐨?<style> 鍏冪礌
            styleElement = document.createElement("style");
            styleElement.id = id;

            // 鍒涘缓鍖呭惈 CSS 瑙勫垯鐨勬枃鏈?            // var cssText = ".highlight { background-color: yellow; }"
            var cssTextNode = document.createTextNode(cssText);

            // 灏嗘枃鏈坊鍔犲埌 <style> 鍏冪礌涓?            styleElement.appendChild(cssTextNode);

            // 灏?<style> 鍏冪礌娣诲姞鍒扮綉椤电殑 <head> 鍏冪礌涓?            document.head.appendChild(styleElement);
        } else {
            if (isUpdate) {
                styleElement.innerText = cssText;
            }
        }
    }

    function isColor(strColor) {
        const s = new Option().style;
        s.color = strColor;
        return s.color !== '';
    }
})();
//锛堟敞锛氬唴瀹圭敱AI鐢熸垚锛?
