# この店、どこの系列？ （試作版）

## アクセス解析設定（2026-11-07）

Cloudflare PagesのMetrics → Web Analyticsで計測を有効化。Cloudflareの自動スクリプト挿入を利用し、HTMLには手動の計測タグを追加しない。計測反映は次回本番デプロイ後、受信状況をCloudflare管理画面で確認する。

スマホで店名を検索すると、どの企業グループに属するかがすぐわかる静的サイト。公式企業情報に基づく抜粋データを随時追加しています（2026-12-18現在、282グループ・1860ブランド）。

## UI改善メモ（2026-11-06）

「グループから眺める」で長い一覧をスクロールしても戻りやすいよう、画面右下に「↑ トップへ」ボタンを追加。スクロール450px未満では非表示、450px以上で表示。押すとページ先頭へ戻り、検索語とフィルターは維持。タッチ操作用の押下領域を確保し、スマートフォンのセーフエリアと動き軽減設定にも対応。HTML/CSS/JSのみの変更でブランドデータは変更なし。

## 技術

- HTML / CSS / JavaScript / JSON だけ。サーバー・データベース・ビルド不要。
- `public/` の中だけを公開する設計。企業ロゴは使用せず、独自配色・テキストのみ。
- `public/data.json` を編集すると表示内容を更新できます。
- サーバー（または `python3 -m http.server 8000 --directory public`）から閲覧してください。ブラウザで `index.html` を直接開くとJSON読み込みが制限される場合があります。

## Cloudflare Pagesで公開する（GitHub連携方式）

1. GitHubに新しいリポジトリを作り、このフォルダのファイルをコミットする。
2. Cloudflare ダッシュボードで `Workers & Pages` → Pages → `Connect to Git`。
3. そのリポジトリを選択し、Production branch=`main`、Build command=空欄、Build output directory=`public` でデプロイ。
4. Cloudflare Pagesの `Custom domains` で独自サブドメインを追加。DNS画面で必要な設定を行う。
5. 以後 GitHub の `main` への変更をCloudflareが自動公開。

注意：Cloudflare Pagesのダッシュボード設定は、GitHubの権限だけでは操作できません。初回はユーザーの操作が必要です。

## データ管理の方針

- `groups`：企業グループ／公式情報のURL／確認日／短い年表。階層構造は単一の `group` ID に直接表現できないため、上位親会社と子会社グループを別項目にする場合は双方の概要へ資本関係を明記する
- `brands`：ブランド名／検索用別名／業態／グループID／運営会社／公式情報のURL
- 会社・ブランドの関係や実際の運営主体は変化するため、更新時に確認日を記録します。
- 現時点の「同じグループ」は、支配・出資の程度が異なる会社も含む便宜的な表示です。持株比率を証明するものではありません。今後は資本関係の区分・履歴管理を追加予定。

## 出典（初期データ）

- https://www.zensho.co.jp/jp/company/outline/
- https://www.zensho.co.jp/jp/brands/organization/
- https://corp.skylark.co.jp/brand/brand_list/
- https://www.skylark.co.jp/brand/
- https://www.aeon.info/group/
- https://trial-holdings.inc/company/history/
- https://trial-holdings.inc/news/release/686382439f0b7297ddd48fb7/
- https://trial-holdings.inc/retail-investor/topics-cocotora2025/
- https://ppih.co.jp/search/
- https://ppih.co.jp/social/uny/
- https://www.saizeriya.co.jp/corporate/information/outline/
- https://www.7andi.com/group/group_list.html
- https://www.sej.co.jp/company/summary/
- https://www.itochu.co.jp/ja/about/partner/japan/index.html
- https://www.family.co.jp/company/familymart/outline.html
- https://yorkhd.co.jp/group/
- https://yorkhd.co.jp/company/message/
- https://www.colowide.co.jp/corpo/group.html
- https://www.colowide.co.jp/inquiry/brand_list.html
- https://hd.kourakuen.co.jp/company
- https://www.anrakutei.co.jp/company/profile.html
- https://www.anrakutei.co.jp/company/group.html
- https://www.monogatari.co.jp/brand/
- https://hidakaya.hiday.co.jp/co/chain.html
- https://maruchiyo.yamaokaya.com/business/yamaokaya/

補足：2025年9月にイトーヨーカドー等の事業はセブン＆アイの連結グループから分離し、ヨーク・ホールディングス傘下となりました（資本関係は一部存続）。現在のブランド所属先の分類と資本出資関係は区別しています。業態別表示は収録分のみで、各企業の全店舗や全ブランドを網羅するものではありません。

商標・ロゴは使用していません。本サイトは非公式です。

- https://www.kurasushi.co.jp/company/company/aboutus.php
- https://www.kurasushi.co.jp/company/ir/
- https://food-and-life.co.jp/brands/
- https://food-and-life.co.jp/sustainability/value-creation-process/
- https://srsholdings.com/pages/brand/
- https://srsholdings.com/pages/about-group
- https://www.itochu-shokuhin.com/company/group/
- https://imc-oisio.co.jp/store/
更新メモ（2026-11-05）：くら寿司を独立系として、スシロー・杉玉・酒林をFOOD & LIFE COMPANIES、京樽・回転寿司みさき等をSRSホールディングスとして追加。京樽は2026年9月1日にF&LCからSRSへ譲渡。伊藤忠食品傘下のOISIOも掲載。メーカーの商品ブランドは店舗検索対象外。

## 出典（2026-11-05 カフェ系列の追加）

- https://www.dnh.co.jp/company/brand/
- https://www.dnh.co.jp/company/about/
- https://www.doutor.co.jp/recruitsite/bland/index.html
- https://www.itoen.co.jp/company/business/
- https://www.itoen.co.jp/ir/performance/
- https://www.tullys.co.jp/company/outline.html
- https://www.starbucks.co.jp/company/summary/

ドトール・日レスHD、伊藤園／タリーズ、米国スターバックスの日本事業を追加。タリーズは伊藤園の完全子会社。日本のスターバックス法人の株主はスターバックス・イーエムイーエー・ホールディングス・リミテッド。飲料商品と実店舗ブランドは区別して掲載。

## 出典・更新メモ（2026-11-05 牛丼御三家）

吉野家HDと松屋フーズHDを新たに登録。すき家所属のゼンショーではゼッテリアも追加。ブランドの例：吉野家・はなまるうどん・せたが屋・ばり嗎、松屋・松のや・すし松・六厘舎・舎鈴・ジャンクガレッジ。松屋フーズHDによる松富士子会社化は2026年1月。ゼッテリア運営会社は同年2月に株式会社バーガー・ワンへ社名変更済み。確認済みの代表的ブランドを抜粋して掲載。

- https://www.yoshinoya-holdings.com/company/brand_list/
- https://stores.yoshinoya-holdings.com/yoshinoya-holdings/spot/list/map?address=13102&search=address
- https://www.yoshinoya-holdings.com/ir/info/dividend/
- https://www.matsuyafoods-holdings.co.jp/2026/10/14/14430/
- https://www.matsuyafoods-holdings.co.jp/2025/12/15/13171/
- https://www.matsuyafoods-holdings.co.jp/company/history/
- https://www.zensho.co.jp/jp/company/news/2026/post_6841.html

## 出典・更新メモ（2026-11-05 一蘭・花月嵐・一風堂）

一蘭HD（独立系・全店直営）、グロービート・ジャパン（花月嵐・芳香麻辣湯・札幌味噌ラーメン岳・セアブラノ神・おむすびの神等）、力の源HD（一風堂・RAMEN EXPRESS・名島亭・因幡うどん・五行・楓・奏等）を登録。商品メニュー名や期間限定コラボを独立ブランドとして扱わない。楓・奏は2025年4月にライズの買収によりグループ入り。一蘭のFCなしの方針、花月嵐の2026年時点の業態は公式資料に基づく。

- https://ichiran.com/company/profile.html?wovn=en
- https://ichiran.com/company/fc.html
- https://globeat.jp/company/
- https://globeat.jp/brand/
- https://www.atpress.ne.jp/news/627323
- https://www.chikaranomoto.com/company/
- https://edinetdb.jp/company/E33011/text
- https://www.chikaranomoto.com/new-news/2746

## 出典・更新メモ（2026-11-05 からやま／ゆで太郎）

からやま・かつや等のアークランドサービスHD系外食業態と、同じアークランズ親会社を持つホームセンタームサシ・ビバホーム・ムサシ食品館・アークオアシス等を登録。ゆで太郎は信越食品とゆで太郎システムの二系統を独立したグループ項目として表示し、同名ブランド検索では両方が見つかるようにした。両社の関係は2004年のマスターフランチャイズ契約であり、親子会社として表示していない。ゆで太郎システム系にもつ次郎を追加。

- https://www.arclands.co.jp/ja/company/outline.html
- https://www.arclands.co.jp/ja/company/history.html
- https://www.arclands.co.jp/ja/company/network.html
- https://www.arclandservice.co.jp/brands/
- https://www.arclandservice.co.jp/company/overview/
- https://yudetaro.jp/company_outline/
- https://yudetaro.jp/company_history/
- https://yudetaro.jp/shoplist_shinetsu/
- https://yudetaro.jp/menu/

## 出典・更新メモ（2026-11-06 ファストフード系列）

主要ハンバーガー・フライドチキン・サンドイッチ系列の日本の運営会社と資本関係を確認し、7グループ・25ブランドを追加。日本マクドナルド、バーガーキング、ウェンディーズ／ファーストキッチン、日本KFC、ワタミ（サブウェイ等）、モスフードサービス、スガキコシステムズ（ドムドム含む）を登録。既存のコロワイド／フレッシュネスバーガー、ゼンショー／ゼッテリアと連携し、ロッテリアをゼンショーに追加。

**関係の注意点**：米国等のブランド保有元と日本の国内店舗運営会社・出資ファンドは別。ウェンディーズ・ジャパンの公式情報によれば、日本の店舗運営はファーストキッチン株式会社。バーガーキング日本事業は2026年2月19日にGoldman Sachs Alternativesへの売却完了。ドムドムは2026年1月にMBOを実施した後、9月30日にスガキコシステムズが追加出資して正式にグループ会社化。KFC日本事業は2024年にカーライル傘下へ。サブウェイ日本事業は2024年10月よりワタミ傘下。モスとミスタードーナツの協業ブランドMOSDOは、資本上の単純な兄弟関係を誤認させないため今回の個別ブランド登録から除外。

- https://www.mcd-holdings.co.jp/company/profile/
- https://www.mcd-holdings.co.jp/ir/management/business_strength/
- https://www.burgerking.co.jp/story/about
- https://www.affinityequity.com/blogs/affinity-equity-partners-completes-sale-burger-king-japan-goldman-sachs-alternatives
- https://wendys-firstkitchen.co.jp/company/wj.php
- https://wendys-firstkitchen.co.jp/company/
- https://www.longreachgroup.com/jp/investment-solutions-cross-cultural-solutions-jp
- https://japan.kfc.co.jp/company/outline
- https://www.carlyle.com/media-room/news-release-archive/Carlyle-completes-tender-offer-for-KFC-Japan
- https://subway.co.jp/company/info/
- https://www.watami.co.jp/group/restaurant/
- https://watamishopsearch.jp/brand/
- https://www.mos.co.jp/company/outline/profile/
- https://www.mos.co.jp/company/outline/store_data/
- https://www.colowide.co.jp/corpo/group.html
- https://www.zensho.co.jp/jp/company/news/2026/post_6841.html
- https://www.sugakico.co.jp/
- https://www.sugakico.co.jp/company/
- https://www.sugakico.co.jp/menu/takojyu/
- https://domdomhamburger.com/company
- https://prtimes.jp/main/html/rd/p/000000065.000028112.html
- https://prtimes.jp/main/html/rd/p/000000059.000097460.html

## 出典・更新メモ（2026-11-06 あえん・てんや）

モスフードサービスグループに「あえん」「玄米食堂あえん」「カフェ山と海と太陽」を追加。これまでグループ概要に「あえん」の記載はあったが検索データから漏れていたため補完した。運営会社は株式会社モスフードサービス。モス公式店舗数ページには、あえん・玄米食堂あえんの別業態として掲載されている。

ロイヤルホールディングスグループを新設し、天丼てんや、ロイヤルホスト、シズラー、シェーキーズ、とんかつおりべ、天ぷらてんや、ロイヤルガーデンカフェ、ミセスエリザベスマフィン、スタンダードコーヒーを追加。外食事業の運営会社はロイヤルフードサービス株式会社。1989年のてんや1号店開店と2006年6月のテン コーポレーション連結子会社化をロイヤル公式沿革で確認。ロイヤルグループにはホテル事業（リッチモンドホテル）もあるが、ホテルを飲食ブランドとして誤登録しないよう、この追加には含めなかった。

- https://www.mos.jp/shop/group/
- https://www.mos.co.jp/company/outline/store_data/
- https://www.royal-holdings.co.jp/co/group/brand/
- https://www.royal-holdings.co.jp/co/business/
- https://www.royal-holdings.co.jp/co/history/
- https://www.royalfoodservice.co.jp/company/index.html
- https://www.royalfoodservice.co.jp/brands/

## 出典・更新メモ（2026-11-06 ミスタードーナツ／サーティワン）

ミスタードーナツ（日本事業）を株式会社ダスキンのグループに登録。ダスキン公式の2026年3月末時点の事業ページを確認し、モスド（モスとの資本・業務提携による協業）、かつアンドかつ、子会社ボストンハウスのイタリアン「ナポリの食卓」「ボーノボーノ DINING CAFE」「BOSTON's Cafe」「パスタアルデンティーノ」、とり重「とり弁鶏」を追加。モスドがダスキンとモスの共同ブランドであることを明記し、両社を単純な同一子会社グループとして扱っていない。日本のミスタードーナツは1971年大阪・箕面に1号店。

国内サーティワンを運営する「B-R サーティワン アイスクリーム株式会社」を独立上場の企業グループとして登録。2025年12月末の大株主は不二家36.76%、ダンキン ブランズ インターナショナル ホールディングス リミテッド36.76%。B-Rサーティワンには直接の親会社がないことを2026年3月30日付会社の「支配株主等に関する事項について」でも確認。海外のバスキン・ロビンスとダンキンはInspire Brands傘下（米国等のブランド資本関係）であり、日本のミスタードーナツと同じグループには分類しない。米国では1990年3月30日にDunkin' DonutsがMister Donut of Americaを買収（Dunkin'公表の旧フランチャイズ開示資料）。これは歴史情報であり現在の日本運営会社の直接的な持株関係を示さない。

不二家とつながる資本構成を見られるよう「ヤマザキパングループ」も新設。不二家洋菓子店、不二家レストラン、ペコちゃんmilkyドーナツ、ダロワイヨ、ヴィ・ド・フランス、デイリーヤマザキ、ニューヤマザキデイリーストア、アンパンマン＆ペコズキッチン、銀座みやちくを収録。山崎製パンが不二家の過半数を保有するため不二家店舗はヤマザキパングループ。一方でサーティワンは不二家が36.76%を保有する**持分法適用関連会社／独立上場会社**であり山崎製パンの子会社ではない。ブランド同士の資本関係を同じ親会社傘下の「兄弟ブランド」と誤記しない。

- https://www.duskin.co.jp/company/business/food/
- https://www.duskin.co.jp/company/group/
- https://www.duskin.co.jp/company/history/
- https://www.misterdonut.jp/businessinfo/founder/
- https://www.misterdonut.jp/enjoy/history/
- https://www.br31.jp/contents/company/about/outline/
- https://www.br31.jp/contents/company/ir/stock/memo/
- https://www.br31.jp/contents/company/about/message/
- https://www.daiwair.co.jp/td_download.cgi?c=2268&i=3179651
- https://www.fujiya-peko.co.jp/company/about/outline.html
- https://www.fujiya-peko.co.jp/company/about/business.html
- https://www.fujiya-peko.co.jp/cakebrand/milkydonuts/
- https://www.fujiya-peko.co.jp/restaurant/restaurant_brand/
- https://www.dalloyau.co.jp/societe/
- https://www.yamazakipan.co.jp/company/group/
- https://www.yamazakipan.co.jp/company/enkaku/index.html
- https://www2.yamazakipan.co.jp/company/zigyou/daily.html
- https://inspirebrands.com/about-us/
- https://www.dunkinbrands.com/company/about/about-dunkin-brands
- https://fddexchange.com/wp-content/uploads/2014/01/Dunkin_Donuts_FDD_2010.pdf

## 出典・更新メモ（2026-11-06 とんかつ新宿さぼてん／やきとり日本一）

さぼてんの母体「グリーンハウスグループ」を登録。グリーンハウスは1947年の慶應義塾大学予科学生食堂運営に始まる会社。1966年に「とんかつ新宿さぼてん」を開店、1967年に「謝朋殿」を開店。1972年に外食部門を株式会社さぼてんとして独立させ、1982年グリーンハウスフーズに改称。レストラン・デリカ・食品流通・受託給食を営む企業グループとして分類し、社員食堂（受託先の施設）自体を独立ブランドとして登録していない。公式サイト収録ブランドから、さぼてん／銀座かつ匠／覇王樹／かつ彩／謝朋殿／西安餃子／粥餐庁／11イマサ／PARIYA等を追加。山和食品株式会社が運営する「おこわのたごさく」「おこわの里 たもかみ」「釜旬」「しゃれむすび」「新生公司」も含む。さぼてんのレストランと持ち帰り店は同一ブランドとして重複登録しない。2026年10月22日付のグリーンハウスフーズの告知によれば公式Webサイトの一部はセキュリティ対策によるメンテナンス中であり、公開ページが一時的に参照できない場合がある。

やきとり「日本一」はイオンやセブン＆アイの子会社ではなく、両社は主要取引先。運営は千葉県野田市の株式会社日本一、持株会社は日本一ホールディングス株式会社。創業は嘉永年間（1848–1854頃）に始まる川魚問屋。日本一、うなぎ日本一、銀座 縁、いちどり、からあげ日本一を追加。関連会社コーワフード株式会社の「赤坂ふきぬき」「神楽坂 富貴貫」は公式関連会社ページと同社サイトの株主欄を根拠に同グループへ登録。うなぎ日本一と赤坂ふきぬきは業態は似ていても運営法人が異なる。

- https://www.greenhouse.co.jp/corporate/history/index.html
- https://www.greenhouse.co.jp/corporate/group/index.html
- https://www.tonkatsu-saboten.com/view/company
- https://www.ghf.co.jp/company/service/
- https://www.ghf.co.jp/sitemap/
- https://www.ghf.co.jp/sanwa/
- https://www.ghf.co.jp/search/?list=1&shop_area=0&shop_brand%5B%5D=13
- https://www.ghf.co.jp/maintenance.html
- https://www.nihonichi.jp/aboutus/overview
- https://www.nihonichi.jp/tenpoinfo
- https://www.nihonichi.jp/search/chart/
- https://www.nihonichi.jp/aboutus/company-kowa
- https://www.fukinuki.shop/html/company.html

## 出典・更新メモ（2026-11-06 ローソン／セイコーマート）

ローソンとセコマを追加。ローソンの株主は2024年8月15日から三菱商事50%、KDDI50%（議決権ベース）。三菱商事単独の連結子会社時代の古い情報で分類しない。ローソンの直営・フランチャイズ店舗に加え、ナチュラルローソン、ローソンストア100、子会社の成城石井、成城石井プロデュースの「Le Bar a Vin 52 AZABU TOKYO」、ローソンエンタテインメントが運営するHMV、HMV&BOOKS、HMV record shopを収録。ローソン・ユナイテッドシネマなど映画館事業はグループ概要で言及し、現行の店舗業種フィルターに合わないため今回は個別ブランドデータに収録しない。店舗と異なるローチケやローソン銀行等のサービスも検索データには収録しない。

**資本関係の例外**：ローソン・スリーエフは株式会社エル・ティーエフによる合弁事業（2025年2月末時点でスリーエフ51%、ローソン49%）。2025年にローソンとスリーエフ本体の株式保有関係は解消され、合弁出資は継続。ローソン・ポプラはポプラリテール（ポプラ100%子会社）がローソンのメガフランチャイジーとして運営する提携店舗。ローソンは2025年8月にポプラの18.22%株式をすべて売却する方針を公表し業務提携へ移行。双方を普通のローソン完全子会社として登録しない。

セコマは1971年8月に札幌でセイコーマートを創業、2016年に株式会社セイコーマート（事業持株会社）が株式会社セコマへ改称。公式グループ会社一覧でセイコーマート、ハセガワストア、タイエー、ハマナスクラブを確認した。セイコーマートの本部は株式会社セイコーマートで、株式会社セイコーリテールサービス等が店舗運営。ハマナスクラブはボランタリーチェーン本部で、全店をセコマ直営と誤解しないよう注記。グループには牛乳・アイス・惣菜等の製造会社、物流会社、システム会社なども存在するが、店頭ブランドと混同しない。ホットシェフは1994年に始まった店内調理の商品ブランドであり、独立した店舗チェーンとしては登録しない。2026年10月末のセイコーマート店舗数は1,192（北海道1,090、茨城92、埼玉10）。

- https://www.mitsubishicorp.com/jp/ja/news/release/2024/0000054346.html
- https://www.kddi.com/extlib/files/corporate/ir/library/yuka_shoken/pdf/yuho_2025_i_r_rW4LVy.pdf
- https://www.lawson.co.jp/company/corporate/data/about/
- https://www.lawson.co.jp/company/corporate/data/relation/
- https://www.lawson.co.jp/company/corporate/data/sales/
- https://store100.lawson.co.jp/company/outline/about/
- https://www.ent.lawson.co.jp/company/
- https://www.lbv52.jp/
- https://www.unitedcinemas.jp/about_company/uc_concept.html
- https://www.lawson.co.jp/company/news/detail/1504514_2504.html
- https://www.lawson.co.jp/company/news/detail/1509390_2504.html
- https://www.secoma.co.jp/aboutus/company.html
- https://www.secoma.co.jp/aboutus/group.html
- https://www.secoma.co.jp/aboutus/history.html
- https://www.secoma.co.jp/recruit/newgraduate/philosophy/
- https://www.secoma.co.jp/aboutus/nurture/kids/product.html

## 出典・更新メモ（2026-11-06 馬車道／町田商店／田所商店）

馬車道、ギフトホールディングス、トライ・インターナショナルを新規登録し、合計3グループ・26ブランドを追加。各グループに出典URL・確認日を記録し、ブランドごとに参照先・運営法人・検索用別名を記載した。

- **馬車道**：埼玉県熊谷市の株式会社馬車道。1972年に小規模な焼肉店として創業、1975年法人設立。公式掲載に基づき、レストラン馬車道、ピッツェリア馬車道、モダンパスタ、カプリモーネ、徳樹庵、野草庵、煉火亭、黒塀家、粋な黒塀、青磁、鶏彩の11ブランドを登録。2026年11月6日確認時、同社公式サイトの直接閲覧には『緊急システムメンテナンス』が表示されたため、同社運営の公式オンラインショップ案内と、検索エンジンが取得できた公式会社概要・ブランド一覧・アレルゲンページも突き合わせた。店舗営業状況は別途要確認。
- **町田商店**：株式会社ギフトホールディングス。2008年に東京都町田市で創業、2009年に法人『株式会社町田商店』（現ギフトHD）設立。町田商店、豚山、元祖油堂、がっとん、長岡食堂、四天王、赤みそ家を登録。国内店舗運営会社は株式会社ギフト、株式会社Amazing、株式会社Craft等が存在し、プロデュース事業・FC事業の参加店は必ずしも直営ではない。公式の『東京ラーメン横丁』は複数ブランドが集まる施設のため単体ラーメン店としては今回登録しない。海外のMACHIDA SHOTEN・GANSO ABURADOは国内屋号と同一系統であり重複登録せず、既存ブランドの別名やグループ概要で表現。
- **田所商店**：株式会社トライ・インターナショナル（2003年設立）。蔵出し味噌 麺場 田所商店、Ramen Misoya、RAMEN SORA、マルニ味噌らーめん、Ramen Ristorante 田所商店 Premium、田所商店 タンタンメン部、俺の空、早川みそちゃんぽんを登録。2024年に魚介豚骨ラーメン『俺の空』、2025年に老舗味噌蔵『早川しょうゆみそ』がグループ入り。味噌・タレ類の製造卸等の事業と店舗ブランドは区別。名称が似たディスカウントストア『トライアル』や町田商店とは資本系列が異なる。

公式出典（確認日：2026-11-06）：

- https://bashamichi.base.shop/about
- https://www.bashamichi.co.jp/
- https://www.bashamichi.co.jp/corporate/
- https://www.bashamichi.co.jp/allergy/
- https://www.bashamichi.co.jp/renkatei/
- https://www.gift-group.co.jp/brand
- https://www.gift-group.co.jp/company/information
- https://www.gift-group.co.jp/company/history
- https://www.gift-group.co.jp/company/business
- https://try-international.co.jp/brand/
- https://try-international.co.jp/about/
- https://try-international.co.jp/business/management/
- https://misoya.net/company/

## 出典・更新メモ（2026-11-06 高倉町珈琲／コメダ）

株式会社高倉町珈琲および株式会社コメダホールディングスの2グループ、計15ブランドを追加。検索用別名（「高倉町コーヒー」「コメダ」「おかげ庵」等）、運営主体、出典URL、グループ確認日を保存。

**高倉町珈琲**：社名・正式店名は「珈琲」表記。株式会社高倉町珈琲（2014年4月28日設立、横川竟会長、鬼澤修社長）の単独ブランドとして登録。公式会社概要には2026年2月時点で41店舗と記載。2013年の八王子店開店後に別会社を設立した。横川竟氏はすかいらーくの共同創業者・元会長だが、高倉町珈琲は現在のすかいらーくグループ傘下ではない。**創業者の人的・歴史的つながりと、現在の資本系列を混同しない**。ほかの新ブランドを裏付ける公式情報が見つからなかったため、グループは1ブランドのみの登録。

**コメダ**：株式会社コメダホールディングスの公式事業説明および2026年2月末現在の会社概要に基づき、国内10業態と海外4業態を登録。国内：コメダ珈琲店／コメダ和喫茶 おかげ庵／BAKERY ADEMOK／KOMEDA is □／大餡吉日／ジェリコ堂／おむすび 米屋の太郎／ハンバーガー＆サンドイッチ ベイス／ラ・ヴィノテーク／BLUE LEAF CAFÉ。海外：Kaffe & Toast／Saap Saap Thai／Ma Mum／Paad Paad Thai（シンガポール）。国内外の屋号を区別し、コメダ珈琲店の海外店舗は同一ブランドの海外出店として重複登録しない。2025年3月にシンガポールPOON RESOURCES社株式70％を取得したことで海外4業態もコメダHDの連結グループに入っている。グループ公式沿革では2024年11月に株式会社コメダコマースがベイス事業を譲受と記載。ブランドや店舗によって直営・FC・別のグループ会社による運営があるため、すべてを株式会社コメダの直接運営店とは表記しない。

出典（確認日2026-11-06）：

- https://takakuramachi-coffee.co.jp/company/
- https://takakuramachi-coffee.co.jp/shop/
- https://takakuramachi-coffee.co.jp/news/2023.12.27/181/
- https://magazine.chichi.co.jp/articles/4354491475/
- https://komeda-holdings.co.jp/about-us/
- https://komeda-holdings.co.jp/company-profile/
- https://komeda-holdings.co.jp/history/
- https://www.komeda.co.jp/company/outline.html
- https://www.komeda.co.jp/shop/
- https://www.komeda-holdings.co.jp/annual2025.pdf

## 出典・更新メモ（2026-11-06 ゴンチャ／50グループ達成）

「ゴンチャ」について、世界展開するGong cha Globalと国内運営会社・株式会社ゴンチャ ジャパンの関係を分けて掲載。グループ1・ブランド1を追加し、合計50グループ・303ブランド。グループ名を「ゴンチャグループ（世界ブランド）」とし、カテゴリは飲食、検索用別名は「貢茶」「gongcha」「Gong cha」等。ゴンチャ以外に現行Gong cha Global傘下の独立した異名の店舗チェーンは確認できなかったため、同一ブランドの世界各国店舗を重複して登録しない。

**歴史**：公式ブランド沿革では、1996年に創業者が台湾で最初の茶店を開業し、2006年に高雄市で『Gong cha』ブランドを正式開始。2009年に香港、2015年に日本・原宿へ進出。日本法人は2015年3月25日設立。2025年に国内200店舗以上へ拡大。2019年に米投資会社TA AssociatesがGong cha Groupへ成長投資。2026年8月5日付TA、8月6日付ベイン・キャピタルの発表で、Bain CapitalがTA等からGong cha Globalを買収することに**合意**し、取引完了は2026年第4四半期を予定と公表。2026年11月6日時点の確認ではベイン側の買収完了日を明示した日付付き一次発表を確認できない。TAのポートフォリオページではステータスが「Past／Acquired by Bain Capital Private Equity」となっている一方、同社の8月発表と買い手側の一次発表は予定表現であり、2026年11月6日の確定した親会社・完了日としては採用しない（継続確認が必要）。ベインの他の投資先を同一グループの恒久的な兄弟ブランドに混ぜない。

- https://www.gongcha.co.jp/company/
- https://www.gongcha.co.jp/brand/
- https://www.gong-cha.com/about-us
- https://www.ta.com/news/ta-portfolio-company-gong-cha-to-be-acquired-by-bain-capital/
- https://www.ta.com/portfolio/investments/gong-cha/
- https://www.baincapital.com/news/bain-capital-acquire-gong-cha-one-worlds-fastest-growing-tea-brands-ta-associates

## 出典・更新メモ（2026-11-06 華屋与兵衛／とんでん）

華屋与兵衛と北海道生まれ 和食処とんでんを調査。**華屋与兵衛は既存ゼンショーグループ、とんでんは別の独立した企業グループ**として扱う。とんでんグループを1件新設し、ゼンショー側の不足9ブランド＋とんでん1ブランド、合計10ブランドを追加。51グループ・313ブランドとなった。

**華屋与兵衛（ゼンショー）**：1986年にエル・フードサービスを設立、同年12月に新松戸店を開業、1996年に株式会社華屋与兵衛へ商号変更。2008年10月にゼンショーグループ入り。2026年11月6日の公式会社概要・ゼンショー公式事業ブランド・店舗検索により現在も所属することを確認。華屋与兵衛の名称は江戸時代に江戸前にぎりずしを生み出したとされる人物への敬意に由来。既存ゼンショーのグループ概要も更新し、同グループで不足していた「熟成焼肉いちばん」「かつ庵」「久兵衛屋」「エルトリート」「ヴィクトリアステーション」「伝丸」「威風」「壱鵠堂」を併せて追加。元から登録済みの「ビッグボーイ」「ココス」「ゼッテリア」等を重複させない。運営会社名がブランドごとに一次情報から確認できない場合は、ゼンショーグループの事業会社と表記し、法人名を推測しない。

**とんでん**：北海道で1968年に10円まんじゅう等の和菓子を製造・販売して創業。1973年「とんでん鮨」北光店、1978年に埼玉県の「ファミリーレストランとんでん」浦和店を開店。2004年「湯けむりの丘 つきさむ温泉」を札幌に開業。2018年に持株会社体制へ分割、2020年に現行の屋号「北海道生まれ 和食処とんでん」へ変更。現在のレストランの運営会社はとんでん株式会社、持株会社は株式会社とんでんホールディングス。1973年の「とんでん鮨」は沿革上の旧業態として扱い、現行チェーンとの二重登録を避けた。「しゃぶしゃぶと鮨とんでん」は2017年に開業した履歴を確認したが、2026年時点の継続営業と独立ブランド扱いを確認できないため登録見送り。「和菓子処とんでん」「とんでんおもてなし食堂」は和菓子・通販などのブランドで、今回は店名検索対象の店舗チェーンに加えない。「つきさむ温泉」は関連事業としてグループ概要・沿革に記載するが、現行UIのカテゴリ分類（飲食・スーパー等）では温浴施設に適した分類がないため検索対象には無理に登録しない。

**発見**：2026年11月6日から8日まで、とんでんの創業58周年祭が開催される旨を10月1日付公式発表で確認。これは企業系列の恒常情報ではないためデータには掲載せず、調査時の話題として扱う。

公式出典・確認日：2026-11-06
- https://www.hanayayohei.co.jp/company/
- https://www.hanayayohei.co.jp/recruit/site/about/
- https://www.zensho.co.jp/jp/company/outline/
- https://www.zensho.co.jp/jp/brands/
- https://maps.zensho.co.jp/jp/index_map.html
- https://www.tonden.co.jp/
- https://www.tonden.co.jp/privacy/handling/
- https://www.tonden55th.com/
- https://tsukisamu.jp/restaurant/
- https://www.tonden.co.jp/info/detail/2635939

## 出典・更新メモ（2026-11-06 藍屋・すかいらーくグループ追加補完）

「藍屋」は株式会社すかいらーくレストランツの運営で、親会社は株式会社すかいらーくホールディングス。1983年誕生。ブランド名は荀子の「青は藍より出でて藍よりも青し」に由来し、師となるすかいらーくを超える店舗へ、との期待が込められた。2026年9月30日現在、すかいらーく公式店舗数表に藍屋31店と記載。

既存のすかいらーくグループ項目に対し、公式「ブランド一覧」と「グループ企業・事業」の2026-11-06確認内容に基づいて22ブランドを補完。今回の追加は藍屋・から好し・グラッチェガーデンズ・魚屋路・chawan・La Ohana・とんから亭・ゆめあん食堂・三〇三・八郎そば（すかいらーくレストランツ）、グランブッフェ・點心甜心・包包點心・ブッフェ エクスブルー・くし葉・ペルティカ・すうぷ（ニラックス）、トマト＆オニオン・じゅうじゅうカルビ（トマトアンドアソシエイツ）、フロプレステージュ（フロジャポン）、資さんうどん（資さん）、しんぱち食堂（しんぱち）。レストランと惣菜専門店では業態カテゴリを区別。各ブランドの店舗ごとにFC法人運営がある場合でも、ブランド事業会社の関係を公式のグループ所属として登録する。海外の「藍屋」は同じ屋号の海外店舗であり別ブランドとして二重登録しない。

既存「ガスト」「バーミヤン」「しゃぶ葉」「ジョナサン」「夢庵」「むさしの森珈琲」「ステーキガスト」は保持。すかいらーくグループのまとめ文と確認日を2026-11-06に更新。公式の全ブランドを網羅すると断定せず、今後の変更は再検証する。

公式出典（確認日：2026-11-06）：
- https://corp.skylark.co.jp/brand/brand_list/
- https://corp.skylark.co.jp/brand/groupbrand/
- https://corp.skylark.co.jp/brand/stores/
- https://corp.skylark.co.jp/about/locations/
- https://www.skylark.co.jp/brand/
- https://www.skylark.co.jp/aiya/

## 出典・更新メモ（2026-11-06 セイムス／ウエルシア・ツルハ、ドラッグストアフィルター）

新規2グループ「富士薬品グループ（セイムス）」「ツルハ・ウエルシア統合グループ（イオン傘下）」を登録し、合計29ブランドを追加（計53グループ・364ブランド）。カテゴリー「ドラッグストア」を追加し、専用の絞り込みボタンをpublic/index.htmlに設置。既存アプリの `data-filter` 処理を利用しているため `public/app.js` の変更は不要。「COLOR STUDIO」「MASAYA」「NARCIS」は化粧品専門店として「専門店」に分類。製薬メーカーと医薬品の商品名は店舗検索対象に含めない。

**富士薬品**：富山県富山市で1930年2月に配置薬販売業として創業、1954年4月に法人設立。現在の本社は埼玉県さいたま市大宮区。1992年3月にドラッグストア事業へ進出。2026年3月末時点で全国39都道府県にドラッグストア・調剤薬局1,285店舗。公式グループ会社一覧と2026年のドラッグセイムス公式キャンペーン対象店舗の双方で「ドラッグセイムス」「アメリカンドラッグ」「ドラッグユタカ」「ドラッグストアスマイル」「スーパードラッグキリン」「ドラッグストアエース」「くすりの救命堂」を確認し登録。同じ「セイムス」看板は富士薬品本体のみならず地域のグループ運営会社が展開するため、本社と各地域店舗の運営法人を混同しない。医薬品開発・製造・販売の一貫体制が特徴。東和製薬、パナケイア製薬は関連メーカーとしてグループ概要にのみ記載。

**ツルハ・ウエルシア**：株式会社ツルハホールディングスが2025年12月1日の株式交換でウエルシアホールディングス株式会社を完全子会社化。2026年1月14日、イオン株式会社がツルハHDを連結子会社化（イオン公式発表とツルハ公式沿革で確認）。イオングループそのものは既存の「aeon」項目があるため、この統合ドラッグストアグループを子階層として別に作成し、両方のグループ説明・沿革に資本関係を記載する。「ウエルシア」はツルハHDの別の完全子会社として持つウエルシアHD傘下であり、セイムス（富士薬品）とは別系列。

ツルハ側の代表7ブランド：ツルハドラッグ、くすりの福太郎、ドラッグストアウェルネス、ウォンツ、くすりのレデイ、杏林堂薬局、ドラッグイレブン。

ウエルシア側の代表12ブランド：ウエルシア、ハックドラッグ、金光薬品、とをしや薬局（ウエルシア薬局）、ダックス（シミズ薬品）、ハッピー・ドラッグ（丸大サクラヰ薬局）、よどやドラッグ（よどや）、マルエドラッグ（クスリのマルエ）、スーパードラッグひまわり（ププレひまわり）、コクミン（コクミン）、ふく薬品（ふく薬品）、ウェルパーク（ウェルパーク）。同じグループの化粧品専門店COLOR STUDIO、MASAYA、NARCIS（株式会社MASAYA）も収録。同一ブランドの地域ごとの店舗、海外展開店舗は二重登録しない。

**編集方針**：持株会社・事業会社・実店舗の運営主体を区別し、提携先や単なる取引先は親会社と誤認させない。今回の出典は2026年11月6日時点に取得可能な公式一次情報。カテゴリを増やしたため、既存分類でドラッグストアが「専門店」に誤混在しないよう明示的に振り分けた。

公式出典（2026-11-06確認）：
- https://www.fujiyakuhin.co.jp/company/profile/
- https://www.fujiyakuhin.co.jp/company/history/
- https://www.fujiyakuhin.co.jp/company/group/
- https://www.fujiyakuhin.co.jp/business/drugstore_pharmacy/
- https://www.fujiyakuhin.co.jp/company/at-a-glance/
- https://www.seims.co.jp/shop/pages/santool_2026cp.aspx
- https://www.tsuruha-hd.co.jp/company/list/
- https://www.tsuruha-hd.co.jp/company/history/
- https://www.tsuruha-hd.co.jp/brand/
- https://www.welcia.co.jp/ja/company/groupcompany.html
- https://www.welcia.co.jp/ja/form.html
- https://www.aeon.info/ir/policy/organization/
- https://www.aeon.info/news/release_101301/
- https://www.aeon.info/wp-content/uploads/news/pdf/2026/01/260107R_1.pdf

## 出典・更新メモ（2026-11-06 スギドラッグ／ドラッグストア セキ）

**意外な系列関係：スギ薬局とセキ薬品が2026年9月に同一連結グループへ。** スギホールディングス株式会社の公式会社情報・グループ一覧・2026年4月9日付株式追加取得発表に基づいて、スギ薬局・スギドラッグ・ドラッグスギ・ジャパン・ドラッグストア セキ・セキ薬局・阪神調剤薬局・薬日本堂・ニホンドウ漢方ブティック・カガエ カンポウ ブティックを同一「sugi-holdings」グループに収録。グループ1件・ブランド10件追加で、合計54グループ・374ブランド。正式な店名は「ドラッグストア セキ」で、会話上の「セキドラッグ」も検索別名として登録。ドラッグストアセキとセキ薬局は実際には同じ敷地や建物に併設される場合もあるが、異なる看板・調剤業態としてそれぞれ検索可能。スギ薬局／スギドラッグ／ドラッグスギも公式2026年キャンペーンの対象屋号から区別して登録し、店舗を重複数として数えない。

**連結子会社化の時系列**：スギHDは2025年9月30日にセキ薬品の株式49%を取得して持分法適用関連会社とした。2026年4月9日に株式2%の追加取得を決議し同年9月1日実行予定と発表。2026年10月公表の中間期報告書では、2026年9月1日に追加取得が完了し、議決権保有率51%となって連結子会社化したことを確認できる。最初の計画では2030年6月を目途としていたが、企業文化の親和性や人材交流・ノウハウ共有が想定を超えて進んだため、約4年の前倒しとなった。スギHD公式グループ会社一覧にもセキ薬品を掲載。セキ薬品は埼玉県南埼玉郡宮代町に本社を置き、1973年12月に前身の1号店を開業、1984年1月に法人化。1989年にチューリップマークを設定し、2008年からドラッグストア セキの店名を使用、2017年に調剤ブランドを「チューリップ薬局」から「セキ薬局」に変更した。2026年9月24日時点の公式店舗検索ではドラッグストアセキ226店舗、セキ薬局118店舗。両業態は別の独立法人ではなく株式会社セキ薬品の事業。

**その他の兄弟業態**：旧I&H（阪神調剤グループ）は2024年にスギ傘下に入り、2025年3月に株式会社スギ薬局へ吸収合併。阪神調剤の屋号は薬局事業として継続。薬日本堂は2023年12月にスギHD傘下となり、ニホンドウ漢方ブティック・カガエ カンポウ ブティックなどの漢方専門店を展開。関西の「ジャパン」はスギグループのディスカウントドラッグ業態。スギとトライアルホールディングスの2026年の包括的協業は、親子会社関係とは異なるため、トライアルのブランドをスギの兄弟ブランドには登録しない。「スギ薬局」「スギドラッグ」「ドラッグスギ」「ドラッグストア セキ」「ジャパン」はドラッグストア分類、「セキ薬局」「阪神調剤薬局」は調剤薬局分類、漢方専門店は専門店分類とし、新しい調剤薬局フィルターをpublic/index.htmlに設置（既存の検索JSで利用できる）。

公式出典（2026-11-06確認）：
- https://www.sugi-hd.co.jp/
- https://www.sugi-hd.co.jp/company/business/
- https://www.sugi-hd.co.jp/groupcompany-list/
- https://www.sugi-hd.co.jp/company/history/
- https://www.sugi-hd.co.jp/pdf/20260409_03.pdf
- https://www.sugi-hd.co.jp/pdf/2025.0819.01.pdf
- https://www.sugi-hd.co.jp/pdf/20250218_01.pdf
- https://www.sugi-net.jp/contents/data/31141-syuusei260428.pdf
- https://www.sugi-net.jp/store-type
- https://www.sugi-net.jp/stores
- https://www.sekiyakuhin.co.jp/outline
- https://www.sekiyakuhin.co.jp/index.php/outline/greeting.html
- https://www.sekiyakuhin.co.jp/shop
- https://www.sekiyakuhin.co.jp/dispensingpharmacy
- https://www.nihondo.co.jp/company/history/
- https://www.nihondo.co.jp/shop/
- https://www.nihondo.co.jp/shop/boutique/

2026年9月1日の実行確認の補助資料（スギHD中間期報告書のテキスト版。一次開示を転記した外部ホスト）：
- https://financialfilings.com/filings/sugi-holdings-coltd/interim-quarterly-report/2026/70794541/


## 出典・更新メモ（2026-11-06 長崎ちゃんぽん／山田うどん／ぎょうざの満洲／餃子の王将）

「長崎ちゃんぽん」は特定の料理名でもあるため、今回はユーザーの希望するチェーン名として「長崎ちゃんぽん リンガーハット」を登録し、検索別名に「長崎ちゃんぽん」「リンガーハット」を設定した。独立系の4グループに加え、王将フードサービスと間違えやすい大阪王将の親会社・イートアンドホールディングスも別グループとして追加し、5グループ・20ブランド追加（累計59グループ・394ブランド）。全件で出典、既存と重複しないブランド名、運営会社（分かる範囲）、確認日2026-11-06を記録した。

**リンガーハット**：株式会社リンガーハットがグループを統括。1962年7月22日に「とんかつ浜勝」を長崎で創業したのが出発点。1968年に長崎卓袱浜勝の前身、1974年に「長崎ちゃんめん」1号店を開店し、1977年に「リンガーハット」屋号へ。現在の公式事業紹介に掲載される「長崎ちゃんぽん リンガーハット」「とんかつ濵かつ」「長崎卓袱浜勝」の3屋号を登録。海外のリンガーハットは同一ブランドの海外店舗として重複登録せず、2009年国産野菜への切替や1979年の埼玉県与野市出店を沿革・概説に記録。冷凍食品のリンガーフーズ、設備管理のリンガーハット開発等は関連会社であって飲食店ブランドではない。

**山田うどん**：山田食品産業株式会社（埼玉県所沢市）が1935年に手打ちうどん専門店として創業。1953年法人設立、1965年に山田うどん1号店、2018年に「ファミリー食堂 山田うどん食堂」へ改称。2021年には「埼玉タンメン 山田太郎」を開店。2026年3月末時点の会社概要では両ブランド合計151店舗（直営147、FC4）。1965年開始の学校給食向け麺供給や1975年NYでのラーメン店「TARO」も公式沿革にあるが、TAROは現在の営業継続が確認できないため現行ブランド検索には登録しない。「おうち山田うどん」は通販サイトにつき独立実店舗には数えない。

**ぎょうざの満洲**：株式会社ぎょうざの満洲は1964年に所沢市の「満洲里」から始まり、1977年に現在の屋号へ。自社工場で餃子や麺・惣菜を製造し、2026年4月時点で直営104店。2010年に群馬県老神温泉の旅館「東明館」を開業。旅館は飲食店カテゴリの既存仕様には合わないためグループ沿革で紹介し、現行の食堂ブランドとしては登録しない。「ギャラリーマンシュウ」は貸ギャラリーであり、ぎょうざ店とは別の事業として検索登録しない。正式表記は「満洲」で、「満州」の入力でもヒットするよう検索別名に設定。

**餃子の王将 vs 大阪王将**：京都の餃子の王将は株式会社王将フードサービス（1967年創業）。2026年3月末の公式店舗数は728（直営551、FC177）。「GYOZA OHSHO」は同社のニューコンセプト店舗として掲載されるため区別して登録。大阪王将は1969年大阪京橋創業の株式会社イートアンドホールディングス系、店舗事業の運営は株式会社大阪王将。餃子の王将の公式「お問い合わせ」ページで、同社は大阪王将と**資本関係・業務提携関係を持たない無関係の別会社**と明言している。両ブランドを同一グループへ誤登録しない。「王将」は曖昧な検索語なので餃子の王将を検索別名に登録しつつ、「大阪王将」も実名検索でヒットするようにする。

**イートアンドグループ**：株式会社イートアンドホールディングスの2026年公式事業・ブランド一覧に掲載された飲食屋号から、大阪王将、太陽のトマト麺、よってこや、横濱一品香、恵比寿 大龍軒、新御茶ノ水 萬龍、大塚 幸龍軒、R Baker、Coccinelle、THE GROUNDS BAKER、SAPPORO餃子製造所、北海道めんこい鍋 くまちゃん温泉の12店名を登録。「くまちゃん温泉」は鍋料理のお店の屋号であり温浴施設ではない。大阪王将ブランドの冷凍餃子やラーメンじゃーにーなど通販事業は同社の事業だが、実店舗の別ブランドとしては扱わない。2026年8月末の同社公式会社概要にはFC含む計459店舗と記載。

公式出典（確認日2026-11-06）：
- https://www.ringerhut.co.jp/business/
- https://www.ringerhut.co.jp/corporate/outline/
- https://www.ringerhut.co.jp/corporate/history/
- https://www.ringerhut.co.jp/three_minutes/
- https://www.ringerhut.jp/corporate/
- https://www.yamada-udon.co.jp/company/overview
- https://www.yamada-udon.co.jp/company/history
- https://www.yamada-udon.co.jp/tanmen
- https://www.mansyu.co.jp/company/index.html
- https://www.mansyu.co.jp/shop/
- https://ir.ohsho.co.jp/company/outline/
- https://www.ohsho.co.jp/inquiry/
- https://ohsho.co.jp/concept/gyoza-ohsho/index.html
- https://www.eat-and.jp/company/outline/
- https://www.eat-and.jp/company/group/
- https://www.eat-and.jp/company/history/
- https://www.eat-and.jp/brand/
- https://www.eat-and.jp/grouplist/
- https://www.osaka-ohsho.com/profile/

 
## 出典・更新メモ（2026-11-06 居酒屋チェーン大型調査・13グループ159ブランド）

2026年11月6日夜の調査で、新規13グループ・159ブランドを追加し、合計72グループ・553ブランド。ユーザー指定の白木屋・はなの舞・目利きの銀次・鳥貴族・村さ来・養老乃瀧に加え、魚民・笑笑・山内農場・千年の宴・一軒め酒場・やきとり大吉・庄や・日本海庄や・磯丸水産・鳥良商店・塚田農場・新時代・串カツ田中・や台ずし・くいもの屋わん等、公式サイトで掲載確認できた別屋号を追加。

**「居酒屋」フィルター**をサイトに追加した。カテゴリ「居酒屋」を新設し、既存「飲食」フィルターは「飲食」「居酒屋」の両方を含む上位分類として引き続き機能するよう `public/app.js` を修正。結果一覧の「○グループ・○ブランド表示」は絞り込み後に実際に表示するグループ数を数えるよう改良。既存の「ドラッグストア」「調剤薬局」等のカテゴリはそのまま維持。

### 古典的な居酒屋チェーン：系列の違い

- **モンテローザ**（30ブランド新規）：白木屋、魚民、笑笑、目利きの銀次、山内農場、千年の宴、福福屋、月の宴、横濱魚萬、濱焼北海道魚萬、かば屋、竹取酒物語、豊後高田どり酒場等を公式ブランドページに基づき収録。同一モンテローザグループの複数屋号であり、地名や人名がついていても独立した経営グループではない。食事業態（俺の店・みつえちゃん・しゃぶ食べ等）も同じグループとして登録。
- **チムニー／やまや**（14ブランド新規）：はなの舞、さかなや道場、魚鮮水産、さかな酒場魚星、大衆食堂安べゑ、焼肉牛星、龍馬軍鶏農場、こだわりやま、やきとり道場等。2026年3月期チムニー有価証券報告書で、**株式会社やまやが議決権50.5%を保有する親会社**と明示されている。やまやは酒販事業、チムニーは外食事業。「つぼ八」はチムニーが34.0%を保有する**持分法適用関連会社**であり、チムニーの100%子会社ではないため別グループにした。親会社・関連会社・事業会社の差を明記。
- **焼肉坂井HD**（18ブランド新規）：村さ来（1973年創業）、ゆるりと菜村さ来、囲炉家村さ来、ふらりむらさき、とりあえず吾平、餃子歩兵、えん屋、地魚屋等。焼肉屋さかい・肉匠坂井・平禄寿司も同系列。2026年10月5日のグループ公式発表によると村さ来は全国約60店舗。旧商号「ジー・テイスト」に由来する沿革あり。FC・グループ会社ブランドと提携店の区別は個別に確認する。ブランドとして公式店舗検索に掲載されたものを登録し、独立経営の提携先ブランドを無理に全て同一傘下扱いしない。
- **養老乃瀧**（4ブランド新規）：養老乃瀧・だんまや水産・一軒め酒場・韓激。1938年松本市創業、1956年横浜で養老乃瀧1号店。1970年代から2000年代初頭に「昼は牛丼、夜は居酒屋」の二毛作営業を行っていた。1977年発売の養老牛丼は現行独立店としては登録しない。
- **鳥貴族／エターナルホスピタリティ**（6ブランド新規）：鳥貴族、やきとり大吉、zoku、HASU、mozu、やきとり松明を同グループとして登録。鳥貴族東日本・西日本とダイキチシステムなど子会社が個別に屋号を展開。「焼きとりの八兵衛 北新地店」は別企業ブランドのFC出店なので、八兵衛チェーン全体を傘下と表現しない。
- **つぼ八**（2ブランド新規）：つぼ八、伊藤課長を収録。1973年札幌市琴似発祥。2026年のチムニー連結決算資料ではチムニー保有34%の持分法適用関連会社。以前の「茜どき」「旨居屋新八」等は過去の沿革として記録したが、現時点の継続展開を確認できないため現役ブランドには登録していない。

### 現代・新世代チェーン：系列の広がり

- **クリエイト・レストランツHD**（13ブランド新規）：磯丸水産、鳥良商店、おもてなしとりよし、五の五、きづなすし、ビストロISOMARU等、元SFPブランドを中心に登録。**SFPホールディングスは2026年7月1日に親会社クリエイト・レストランツ・ホールディングスと合併**しており、独立の現行持株会社として誤登録しない。元SFP系の店舗ブランドとして区別。
- **エー・ピーホールディングス**（19ブランド新規）：宮崎・鹿児島・北海道別の塚田農場屋号、四十八漁場、なきざかな、芝浦食肉、関根精肉店、日本橋墨之栄、農家ごはんつかだ食堂、じとっこ等を登録。公式ブランド＆ビジネスページに掲載される屋号をベースとする。FC・ライセンス運営店はグループ屋号と実店舗の経営法人が一致しない場合がある。
- **ファッズ／新時代**（5ブランド新規）：新時代、新時代44、鳥ぶら、とんぺら屋、タイ料理スコンターを登録。株式会社ファッズは2006年設立、2010年に愛知県刈谷市で新時代開店。創業者さのなおしが100%出資。2026年8月に海帆から新時代・新時代44の16店を譲受。「伝串」は商品名のため独立したチェーンとして数えない。
- **ユニシアHD／串カツ田中**（9ブランド新規）：串カツ田中、PISOLA（イタリアン）、天のめし、TANAKA、ザ・メンチ、厚とん、焼肉くるとん、カツのジョー、富之上等を登録。2026年2月27日付正式発表により、**2026年3月1日に串カツ田中ホールディングスからユニシアホールディングスに社名変更済み**。PISOLAを2025年12月に完全子会社化。串カツ田中は2026年10月23日和歌山出店で47都道府県の店舗展開を達成（公式発表、自社調べ）。今後買収等に応じて更新。
- **大庄**（15ブランド新規）：庄や、日本海庄や、大庄水産、お魚総本家、満天酒場、呑兵衛、やる気酒場、三四味屋、とり家ゑび寿、羊肉酒場悟大、築地日本海、CAFE＆BAKERY MIYABI等をグループとして登録。実際の居酒屋と飲食／ベーカリー業態でカテゴリを区別する。
- **ヨシックスHD**（10ブランド新規）：や台ずし、ニパチ、ひとくち餃子の頂、や台や、これや、焼とりてっぱん、玉鋼等。2026年8月時点で41都道府県400店舗と公式沿革に記載。一部屋号は他社事業から譲受。
- **オーイズミフーズ**（14ブランド新規）：くいもの屋わん、くいもの屋つう、九州自慢、九州魂、千の庭、かっこ、とんとんびょうし、三代目文治、越前華丸、すりみやなど。イタリアンLOGiCも同グループで別カテゴリ登録。公式ブランド一覧および店舗検索を照合。

### 主な公式出典（確認日：2026-11-06）

- https://www.monteroza.co.jp/brand/
- https://www.monteroza.co.jp/company/profile/
- https://shop.monteroza.co.jp/
- https://www.chimney.co.jp/kameiten_buken-boshu/fc_site/feature/
- https://www.chimney.co.jp/company/profile/
- https://www.chimney.co.jp/prd/wordpress/wp-content/uploads/2026/06/yuka_2026.pdf
- https://ys-holdings.co.jp/brand/
- https://ys-holdings.co.jp/search/
- https://ys-holdings.co.jp/murasaki/
- https://www.yoronotaki.co.jp/corporate/businessarea.html
- https://www.yoronotaki.co.jp/corporate/asboutus.html
- https://eternal-hospitality.co.jp/business/
- https://eternal-hospitality.co.jp/company/group/
- https://tsubohachi.jp/
- https://tsubohachi.jp/company/history
- https://www.createrestaurants.com/business/main/
- https://sfpdining.jp/
- https://ap-holdings.jp/brand-and-business/
- https://www.phads.jp/shop_search/
- https://phads.jp/profile.html
- https://www.phads.jp/company/post-shinjidaigroup-ma/
- https://unisia.co.jp/about/company/
- https://unisia.co.jp/about/group/
- https://unisia.co.jp/press/entry/3226
- https://www.kushi-tanaka.com/news/entry/3378
- https://www.daisyo.co.jp/brand/index.html
- https://www.yossix.co.jp/shop-guide/
- https://yossix-shop.com/
- https://www.yossix.co.jp/corporate/history/
- https://www.oizumifoods.co.jp/
- https://search.oizumifoods.co.jp/


## 出典・更新メモ（2026-11-06 ラーメン編：頑者・魁力屋・くるまや・田中そば店・日月堂・ラーメンショップ）

企業公式の店舗一覧、会社概要、グループ会社情報、沿革、2026年の開示を照合し、**9グループ・39ブランド**を純増登録した（累計81グループ・592ブランド）。途中の並行更新により頑者、つじ田、魁力屋、三田製麺所、銀座いつき、天むす金子半之助が表記違いで複数登録されたため、同義の6件を削除して残す側の `aliases` に移した。『SAKIGAKEホールディングス』のグループIDも重複2件を1件（`sakigake`）へ統合。データ上の見かけの増加ではなく、実際に別の系列・ブランドであることを優先する。

### 5つの主なラーメン系統

- **頑者（株式会社頑者／川越）**：1985年に父・大橋英政が有限会社ひかり食品（製麺会社）設立、1993年に『ガンジャ』、2000年に川越の『頑者』。頑者 本店、頑者illmatic、頑者製麺所、らーめんひかり、UNDERGROUND RAMEN、GANJA RAMEN、メガガンジャを登録。GANJA（ガンジャ）は頑者の別読みとして検索可能とし、同一店舗の表記違いは重複数にしない。製麺所に由来する自家製極太麺・豚骨魚介スープ・魚粉に独自性がある。
- **SAKIGAKEホールディングス／魁力屋**：2005年京都北白川で魁力屋創業。2025年7月にグランキュイジーヌ、2026年1月にエムピーキッチンHD（現エムピーキッチン）を完全子会社化。2026年7月1日に旧株式会社魁力屋が持株会社化し『SAKIGAKEホールディングス』に商号変更、旧魁力屋の店舗事業は新設の株式会社魁力屋が承継。魁力屋と三田製麺所・札幌みその・からたま屋・とりサブロー・KIBARU・日本橋とんかつ一・渋谷餃子・銀座いつき・肉そばけいすけ・博多一星・鶏王けいすけ・鴨そば九代目けいすけなどが同じグループ。台湾魁力屋は同一の魁力屋ブランドの海外店舗展開として別登録を見送った。
- **くるまやラーメン**：運営本部は株式会社くるまやラーメン。1968年に綾瀬駅前でうどん・そば店創業、1970年前後に国道4号で『観光バスを改造したラーメン店』を開始したことが『くるまや』の名前の由来。公式会社概要2026年10月末時点の店舗数は136（直営33・FC103）。個々のFC店舗は別法人運営もあるため、FC運営会社の別ブランドを無条件でくるまや本部の子会社ブランドには含めない。
- **オイシーズ／田中そば店**：持株会社オイシーズ株式会社。GMSが田中そば店／田中商店、H.I.T WORLDがつじ田／つじ田 味噌の章／成都正宗担々麺、バイザ・エフエムが日本橋 天丼 金子半之助などを展開。海外のKILLER NOODLEなども傘下。田中商店は2000年12月足立区で創業、田中そば店は2008年に姉妹ブランドとして開店。つじ田・金子半之助は田中そば店とは商品も創業者も違うが、現在の親会社が同じという資本関係がある。オイシーズ公式2025年12月末データでは132店舗（国内103、海外29）。
- **ジンクル／日月堂**：株式会社ジンクル、本社埼玉県志木市。2000年草加で『ラーメンのまめぞう』、2003年『麺厨房ばんぶる』、2016年『日月堂』開店。2026年の公式ニュースでは3屋号を確認可能。過去の『ガツ盛リラーメンみちる屋』『日々是』は沿革に登場するが、2026年に展開継続中の独立チェーンと確定できていないので登録せず沿革での紹介にとどめる。

### ラーメンショップ：全国同一の親会社とは扱わない

『ラーメンショップ』は複数の加盟・独立運営の系統が存在する特殊な屋号。一般的な歴史・系譜を便宜上まとめる参考項目 `ramen-shop-network` は**単一企業の傘下を意味せず**、通常の企業グループとは区別して説明する。『椿』と看板にあっても、企業の統一的な資本関係を示す証拠にはならない。少なくとも公式・運営者の資料から確認できた以下の別組織を個別登録：

- 福島：有限会社アサカ商事が運営する椿ラーメンショップ。公式会社概要で自社直営店経営・製麺を明記。
- 茨城・千葉：有限会社つくばコーポレーションの採用サイトに新守谷・石下・河内・坂東・玉造・野田各店の採用が記載され、店舗紹介サイトが『椿ラーメンショップ』新守谷・石下・玉造・河内・坂東・野田、関連の牛久・つくば等を掲載。
- 埼玉：インペックスグループが『椿』上彦川戸、松伏、庄和町南桜井、春日部備後各店を自社飲食事業と公式掲載。インペックスが運営する『三郷たかの食堂』はまいどおおきに食堂のFC運営店舗であり、全国のまいどおおきに食堂チェーンがインペックス傘下という意味ではない。

同名・同看板の独立企業を一律に『椿本部の100%子会社』としない。『ラーメンショップ』全店の企業グループを単一IDに割り当てることはできないため、個別運営会社の識別に必要な地域・会社名をブランド名に添える。

公式一次資料・参考資料（確認日2026-11-06）：

- https://ganja.co.jp/shop/
- https://ganja.co.jp/company/
- https://ganja.co.jp/about/
- https://www.kairikiya.co.jp/company
- https://www.kairikiya.co.jp/brand
- https://www.sakigake-holdings.co.jp/brand
- https://www.sakigake-holdings.co.jp/company
- https://prtimes.jp/main/html/rd/p/000000003.000185678.html
- https://www.kurumayaramen.co.jp/profile.htm
- https://www.kurumayaramen.co.jp/tips.htm
- https://oishes.com/corporate/profile/
- https://oishes.com/business/domestic/
- https://tanaka-shoten.net/about/
- https://tanaka-shoten.net/information/
- https://jincle.com/about/
- https://jincle.com/news/
- https://jincle.com/nichigetsudo/
- https://ramenshop.jp/company.html
- https://tsukuba-corporation.com/shop/
- https://job-gear.net/tsukubac2/A20329890576/MDkyujin_d.htm
- https://inpex.jpn.com/about/food
- https://www.moneypost.jp/822720 （ラーメンショップ全体の歴史についての二次資料。各店の資本関係の一次確認には使用しない）


## スーパー大攻略編（2026-11-07）：18グループ、102ブランド追加

2026年11月7日、企業・屋号別の一次資料を照合し、18グループ・102ブランドを追加、累計**99グループ・694ブランド**。食品スーパーのカテゴリーは17件→**97件**に拡大。居酒屋・外食と違い、同じ名前が地域法人の屋号であるケース、独立企業が再編で同一持株会社に集まるケース、卸先・仕入先・FCだけの関係、少数株主が存在するケースが多いため、以下の区別を守った。**店舗ブランドは会社と別の概念**：物流・製造専業、商品PBの名前は独立店舗ブランドとして数えない。

- **ブルーゾーンHD**：ヤオコー、エイヴイ、フーコット、文化堂、せんどう、クックマートの6ブランド。同じグループ会社一覧に掲載されている持株会社傘下の企業。2025年に持株会社化。2026年3月末時点、ヤオコー202店・エイヴイ14店・フーコット5店・文化堂18店・せんどう25店・クックマート12店。地元の店名を維持したまま経営統合する例。
- **OIC**：ロピア、スーパーバリュー、アキダイ、新鮮大売ユータカラヤ、韓国食品・コスメ小売REACO。スーパーバリュー公式沿革によると2026年1月OICが同社を完全子会社化。ロピア公式の企業グループ案内で確認。なおチルドスイーツ製造の別会社『株式会社ロピア』（ropia.co.jp）とは別法人。
- **ベルク**：ベルク、旬鮮魚市場クルベ（CLBE）。2026年2月末のベルク公式株主情報：イオン15.00%、しまむら4.21%の大株主。ただし**独立上場企業でありイオン連結子会社ではない**。少数持分を同じ企業グループでの親子関係と混同しない。
- **マミーマート**：本部がさいたま市北区宮原町2-44-1。マミーマート、生鮮市場TOP!、マミープラスを運営。2025年10月に持株会社体制、株式会社マミーマートが小売事業を運営。2026年9月時点運営会社の店舗93店。彩裕フーズ、マミーサービス等は関連事業会社だが店名ではない。
- **オーケー**：1958年に岡永商店小売部門として創業、1967年に独立会社設立。大株主にオーケークリエイティブ、オーケー育英財団、伊藤忠食品、三菱商事等がいるが、ファミリーマートや三菱商事の子会社とは分類しない。関西への進出も公式店舗情報で確認。
- **ライフ／アルビス**：ライフ、ビオラルと、北陸のアルビスを**別グループ**で収録。2026年2月末、ライフの大株主として三菱商事24.37%（ライフは独立上場）。ライフは2026年9月8日にアルビスを買収するTOBを発表し、公開買付期間は9月9日から**11月10日まで**、決済開始日は11月17日の予定。**2026年11月7日現在は未成立**。TOBの結果・子会社化時点・残り株式の取り扱いが確認できるまでは『同じグループ』と書かない。次回買付終了時に一次開示を確認する対象。
- **サミット／トモズ＝住友商事**：住友商事公式の主要グループ会社一覧・2025年10月のリリース、トモズ公式会社概要で確認。サミットとトモズは各社とも住友商事100%子会社。『サミットストア』と『トモズ』『アメリカンファーマシー』『メディコ』『カツマタ』および専門店『インクローバー』を同一グループに。2025年10月には会員IDを統合した『STポイント』を導入。
- **ベイシアグループ**：ベイシア・ベイシアマート・ベイシアFoods Park、トップワン、スーパー三心。関連する別業種のカインズ・ワークマン・ワークマンプラス・ハンズ・ハンズビー・オートアールズ・ベイシア電器も登録。ベイシアとカインズ公式は企業グループ35社と表記する。ただしワークマン公式の2026年3月会社概要は『親会社及び子会社を有しておりません。ベイシアグループに所属』と明示：**共通の企業集団と単一の親会社に連結された子会社群を混同しない**。
- **ロヂャース**：さいたま市桜区の北辰商事が運営。ロヂャース・ロヂャースマート・マイカイマートを各店店舗リストで確認。食品だけでなく日用雑貨等も扱うためロヂャース本体は量販店、ほか2屋号はスーパー分類。『ロジャース』でも検索できる。
- **JMホールディングス**：ジャパンミート生鮮館・卸売市場・MEATMeet・パワーマート、肉のハナマサ・肉のハナマサPLUS、スーパーみらべる、焼肉や漫遊亭・とんかつや漫遊亭を登録。2026年7月末公式グループ概要と店舗一覧で確認。2023年にスーパーみらべるを子会社化。ジャパンミート生鮮館はジョイフル本田の建物内等にも展開するが、テナント関係と資本関係は別。
- **エコスグループ**：エコス、TAIRAYA、たいらや、マスダ、与野フード、フードガーデン、Yバリュー、ココスナカムラ、ベンガベンガ。2020年9月与野フードセンター、2024年9月ココスナカムラ、2026年10月ベンガベンガを子会社化。採用FAQにブランドと運営各社の対応関係が掲載。TAIRAYAは複数社共通の店舗ブランドなので『全店が株式会社たいらや運営』とは誤認させない。
- **オザム**：スーパーオザム、オザムバリュー、ラコマート、エネルギースーパーたじま。オザムは小売と別にパチンコ・アミューズメント事業を運営するが、店舗名と運営会社の同一性があってもレジャー店舗を食品スーパーと分類しない。
- **神戸物産**：業務スーパー（株式会社神戸物産はFC本部で店舗運営のすべてを直営するわけではない）。さらに神戸クック・ワールドビュッフェ、プレミアムカルビ、惣菜店の馳走菜。業務スーパー名を持つ加盟企業は資本上の子会社を意味しない。
- **大黒天物産**：ラ・ムー、ディオ、ザ・大黒天、ディオマート、バリュー100、ら・む～マート（コンビニ分類）。大黒天物産公式のブランド一覧で確認。
- **バローHD**：バロー、タチヤ、食鮮館タイヨー、公正屋、フタバヤ、スーパー三幸に加えV・drug、ホームセンターバロー。2026年9月末の公式店舗一覧はスーパー368店舗、ドラッグストア585店舗等と掲載。
- **アークス**：スーパーアークス、ラルズマート、ビッグハウス、ユニバース、東光ストア、フクハラ、ジョイス、ベルプラス、オータニ、FOOD DEPO COSPA。会社であるラルズ、ユニバース、ベルジョイス、福原、道北・道東アークス等がひとつのアークス企業グループだが、店名と会社名を混同しない。
- **U.S.M.H（イオン傘下の中間持株会社）**：マルエツ・カスミ・いなげや・イオンフードスタイルを傘下に持つスーパー共同持株会社。2026年9月28日時点で760店舗。既存データのマルエツ・カスミの単一紐付をイオン親グループ（`aeon`）から中間持株会社（`usmh`）へ付け替えた。親のイオンを別グループとして維持し、双方のグループ説明に階層を記載。マルエツプチ、リンコス、フードスクエアカスミ、FOOD OFFストッカー、BLΛNDE、いなげや、ina21、ブルーミングブルーミー、フードスタイル、ピーコックストアを追加。全国各地のマックスバリュは運営会社が異なるため、既存の広域『マックスバリュ』ブランドは親のイオンに残す。

### スーパー編で用いた公式出典（2026-11-07確認）

- https://www.bluezonesholdings.co.jp/corporate/group.html
- https://lopia.jp/company
- https://www.supervalue.jp/company/history.html
- https://www.belc.jp/company/stock/basicinfo
- https://www.belc.jp/clbe/0093
- https://mami-mart-holdings.com/
- https://mami-mart-holdings.com/company/
- https://mammymart.co.jp/corporate/about
- https://ok-corporation.jp/company/company-profile.html
- https://ok-corporation.jp/company/company-history.html
- https://www.lifecorp.jp/company/ir/IRnews/2026/index.html
- https://www.lifecorp.jp/company/info/news/
- https://www.albis.co.jp/
- https://www.jpx.co.jp/news/1023/20260908-11.html
- https://www.sumitomocorp.com/ja/jp/about/company/scgroup/business/business06
- https://www.sumitomocorp.com/ja/jp/news/topics/2025/group/20251001
- https://www.tomods.jp/company
- https://www.beisia.co.jp/企業情報/グループ紹介
- https://www.cainz.co.jp/corporate/group/
- https://www.workman.co.jp/ビジネス情報/企業概要
- https://www.rogers.co.jp/sp/shop/
- https://jm-holdings.co.jp/profile/profile.html
- https://jm-holdings.co.jp/profile/group.html
- https://www.eco-s.co.jp/profile/
- https://www.recruit-eco-s.jp/faq/
- https://www.ozam.jp/html/01.htm
- https://www.gyomusuper.jp/opinion/fc.php
- https://kobebussan.co.jp/business/restaurant.php
- https://www.e-dkt.co.jp/
- https://valorholdings.co.jp/corporate/stores.html
- https://www.arcs-g.co.jp/about/group-company/
- https://www.usmh.co.jp/about
- https://www.usmh.co.jp/group/giftticket


## 2026-11-08 パンチョ・さわやか・サンマルクHD：100グループ突破と売却後の所属訂正

2026年11月8日、ユーザーの「スパゲティのパンチョってなんかのグループ？さわやかハンバーグとかは？」を起点に公式情報を調査し、**3グループ・44ブランド**を登録（累計**102グループ・738ブランド**）。100グループを初突破。パンチョとさわやかの所属関係だけでなく、過去の系列と現在の系列を峻別するため、牛かつもと村の現在の親会社サンマルクHDも追加。最新の公式決算資料・2026年の会社説明を優先し、ブランドサイトに残る古い企業関係は現行所属の証拠としない。

### パンチョ／ファイブグループ：2009年居酒屋企業の社内ブランドから誕生

- 2026年7月3日、株式会社パンチョは「スパゲッティーのパンチョ」全国50店舗を達成。株式会社ファイブグループの社内ブランド開発から2009年11月に誕生し、**2022年に株式会社パンチョとして分社化**。2026年10月2日には新しいスープパスタ業態「ごちそうスープパスタ」（ごちスパ）代々木1号店を開いた。ファイブグループ2026年10月リリースは株式会社パンチョを「関連企業」と表記しており、**100%子会社とは断定しない**。
- パンチョ業態は「スパゲッティーのパンチョ」「キッチンパンチョ」「ごちそうスープパスタ」。ファイブグループの独自屋号（居酒屋：旨串とりとん、燻し家もっくん、いざこい、いざくる、ペコリ、鬼ぞりゴリラ、居酒屋大悟、蛙之介、とととりとん、とりとんくん／他業態：ステーキロッヂ、ローストビーフ大野、らあ麺さわ田、台湾老劉胡椒餅、甘味処旅氷）を公式ブランド紹介・グループ公式社内記事で照合して追加。2026年10月の「ごちそうスープパスタ」公式案内も参照。
- ファイブの公式ブランド紹介には「串カツ田中」「肉汁餃子のダンダダン」「ゴンチャ」「薄利多賣半兵ヱ」なども掲載されているが、これらは**同社が特定店舗でFC加盟・ライセンス運営するブランド**であり、全国のブランド全体がファイブグループ傘下になったわけではない。他の本来の企業グループ（串カツ田中＝ユニシアHD、ゴンチャ＝ゴンチャグローバル等）へ既存登録されているものは移動・重複登録しない。
- **重要な歴史上の変更：牛かつもと村は旧ファイブグループのブランドだったが、2024年12月6日にサンマルクHDへ移った。** ファイブグループ公式ブランド一覧にはなお「牛かつもと村」の記載が残るが、現在の資本系列はサンマルクHD。2025年のファイブ公式noteでも「2025年現在、ファイブを離れ事業譲渡済み」と明記。サンマルクHDの2026年会社概要・決算も確認。買収済みブランドを売却元の現在の兄弟店として案内しないこと。

### 静岡さわやか：同名別会社に注意、独立の直営単一ブランド

- 1976年9月にグリーン観光株式会社として設立、1977年7月に静岡県菊川市で「コーヒーショップさわやか」菊川本店を開業。1989年8月に「さわやか株式会社」・「炭焼きレストランさわやか」へ名称を変更。現在は静岡県袋井市宇刈137に本社を置く。
- さわやか株式会社の**2026年5月8日**の公式注意喚起では、**当時の35店舗すべて静岡県内・すべて直営**、ハンバーグは自社工場のみで製造し、他社への製造委託なし。他社が販売する「さわやか」風・類似商品は自社と関係なし。現在の店舗数は開店や移転によって変化するため、5月8日の35という値を11月時点の確定店舗数とは扱わない。
- 2026年11月2日の公式店舗案内には**2026年12月1日「御殿場ぐみ沢店」開店予定**と記載。11月8日現在は未来の予定として記録し、開業済みと扱わない。
- さわやかは「げんこつハンバーグ」等のメニュー商品名から生じた多店舗チェーンではなく、**「炭焼きレストランさわやか」1ブランドで登録**。東京都に本社がある同名の別会社「株式会社さわやか」（日東富士製粉の子会社）とも混同しない。

### サンマルクHD：元・ファイブ傘下「牛かつもと村」の移籍先

- サンマルクHDは2024年11月19日に、牛かつもと村を運営するB級グルメ研究所ホールディングス・BQ Internationalを取得して子会社化する方針を公表し、**2024年12月6日に全株式取得を実行**。2025年4月1日、株式会社牛かつもと村を存続会社としたグループ内合併が実行された。**2026年6月10日開示の「連結子会社からの配当金受領」に、株式会社牛かつもと村が連結子会社として明記**されている。
- サンマルクHDの公式ブランド紹介・2026年7月22日アプリ統合リリースに基づき、「サンマルクカフェ」「ベーカリーレストラン サンマルク」「生麺専門 鎌倉パスタ」「倉式珈琲店」「牛かつ もと村」「牛カツ京都勝牛」「神戸元町ドリア」「横濱元町ドリア」「グリル蔵敷」「てっぱんのスパゲッティ」「おだしもん」「ぎをん椿庵」「KamakuraPasta Fresca」「BISTRO309」「ベーカリーレストラン バケット」「ブレッドガーデン」「パントリエ」「台湾小籠包」「九份小籠包」「函館市場」「宝田水産」等25屋号を登録。
- **「てっぱんのスパゲッティ」と「スパゲッティーのパンチョ」は別系列**。さらに「パンチョ」と同グループにいた時期の「牛かつもと村」は、2026年には「鎌倉パスタ」「サンマルクカフェ」「京都勝牛」と同グループ。過去の創業企業と現在の持株会社を混同しないため、ファイブグループ内に「牛かつもと村」を登録しない。

### 主な公式一次出典（2026-11-08確認）

- https://five-group.co.jp/brands/outline
- https://five-group.co.jp/
- https://naporitanpancho.com/about
- https://prtimes.jp/main/html/rd/p/000000104.000117096.html （株式会社パンチョ／2026年7月3日・50店舗達成）
- https://prtimes.jp/main/html/rd/p/000000383.000012709.html （ファイブグループ／2026年10月2日・ごちスパ開業）
- https://note.five-group.co.jp/n/n74c40cd4d0bc （2025年、牛かつもと村の事業譲渡を注記）
- https://corp.genkotsu-hb.com/history
- https://corp.genkotsu-hb.com/
- https://corp.genkotsu-hb.com/news/detail/22
- https://www.genkotsu-hb.com/faq
- https://www.saint-marc-hd.com/hd/company_info/ci
- https://www.saint-marc-hd.com/hd/brand
- https://www.saint-marc-hd.com/hd/contents/news20260722/
- https://static.saint-marc-hd.com/upload/irnews/278/%E6%A0%AA%E5%BC%8F%E3%81%AE%E5%8F%96%E5%BE%97%EF%BC%88%E5%AD%90%E4%BC%9A%E7%A4%BE%E5%8C%96%E3%81%8A%E3%82%88%E3%81%B3%E5%AD%AB%E4%BC%9A%E7%A4%BE%E5%8C%96%EF%BC%89%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B_20241119.pdf
- https://static.saint-marc-hd.com/upload/irnews/367/%E9%80%A3%E7%B5%90%E5%AD%90%E4%BC%9A%E7%A4%BE%E3%81%8B%E3%82%89%E3%81%AE%E9%85%8D%E5%BD%93%E9%87%91%E5%8F%97%E9%A0%98%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B.pdf


## 2026-11-08 俺の・ブロンコビリー・木曽路・銚子丸・梅の花：5グループ52ブランド追加

創業者から挙がった「俺のシリーズ」「ブロンコビリー」「木曽路」「銚子丸」「うめのはな（梅の花）」を、2026年11月8日時点の各社公式サイト・2026年の会社概要等に基づき調査。既存データとの重複を回避し、**5グループ・52ブランド追加**で**107グループ・790ブランド**へ。各会社の正式な資本関係・子会社と、単なる創業者の経歴／商品名／メニュー名／旧屋号を区別。実際に存在する店舗ブランドを優先し、2026年秋にリブランディングした旧屋号はaliasesへ保持した。

### 俺の株式会社：ブックオフ創業者による別会社

- 「俺のイタリアン」「俺のフレンチ」「俺のフレンチ・イタリアン」「俺の焼肉」「俺のステーキ」「俺の割烹」「俺のBakery」「俺のグランメゾン TOKYO」「銀座しまだ」「鳥たん」等を収録。公式2026年店舗検索／キャンペーンページを優先。
- 俺の株式会社創業者・坂本孝はBOOKOFFの創業者でもあるが、BOOKOFFと俺の株式会社が現在同じ資本系列であることを意味しない。2011年9月の俺のイタリアン創業を起点とする飲食事業。2025年10月30日付の2027年株式公開目標・代表2名体制への移行リリースも参照したが、**上場を実行済みとは扱わない**。
- **店舗ごとの屋号変更に注意**：2026年10～11月のキャンペーン・現在の店舗検索で、「俺のやきとり」は「俺の割烹 やきとり」、「俺の炉ばた」は「俺の割烹 炉ばた」、「俺のそば」は「俺の割烹 そば」、「おでん 俺のだし」は「俺の割烹 おでん」などへ変更された店舗がある。旧屋号は検索aliasesへ保存。実際には一部地域・店舗に従来の「俺のやきとり」呼称が残るので、全店が完全に同時改称したとは断定しない。銀座しまだは公式現行ブランドに掲載。通販の「俺のEC」は店舗ブランドとして数えない。

### ブロンコビリー：とんかつのかつ雅を買収、調味料も自前

- 「ステーキハウス ブロンコビリー」「厚切りとんかつ京風おばんざい かつひろ」「とんかつ かつ雅」「お酒とお肉とおばんざい 信貴や」の4ブランドを登録。
- かつひろは2021年9月に自社開発。**かつ雅は株式会社レ・ヴァンが運営し、2024年4月にブロンコビリーが同社を子会社化**。2022年7月に調味料メーカー松屋栄食品本舗も買収しており、後者は食品製造事業なので飲食チェーンの店舗ブランドには含めない。
- 2025年12月末の公式トップメッセージではステーキ・ハンバーグ146、とんかつ14、居酒屋1の合計161店舗と記載。2026年11月の現在の店舗数として転用しない。

### 木曽路：しゃぶしゃぶと焼肉「くいどん」は本当に兄弟

- 株式会社木曽路の公式2026年9月30日会社概要に掲載された全7業態：「しゃぶしゃぶ・日本料理 木曽路」「特選和牛 大将軍」「国産牛焼肉 くいどん」「鶏料理 とりかく」「酒場 大穴」「和食旬彩処 鈴のれん」「からあげ専門店 からしげ」。
- 2026年9月末時点、木曽路125、大将軍12、くいどん32、とりかく3、大穴7、鈴のれん5、からしげ4、合計188店舗。居酒屋のとりかく・大穴は「居酒屋」分類、それ以外は「飲食」。一部ブランドを経営する株式会社建部食肉産業は仕入れ会社としてグループ概要に関連会社記載、飲食店名には登録しない。

### 銚子丸：千葉発の独立寿司企業／Yasukeも兄弟

- 株式会社銚子丸は1977年11月設立、2007年3月上場。グループ名は「銚子」の地名を冠するが、実際の本拠は千葉県。
- 2026年10月31日から11月29日の**創業祭対象店**に公式掲載された「すし銚子丸」「すし銚子丸 雅」「江戸前すし 百萬石」「鮨 Yasuke」「Standing 鮨 Bar Yasuke」「鮨 Yasuke 潮彩」をそれぞれ収録。2026年キャンペーンでブランド名を具体的に確認できない古い屋号（鮨元など）は、2025年のキャンペーン掲載歴があっても現役の独立ブランドとして未登録とした。
- 2026年2月期有価証券報告書では寿司単一事業・国内直営のみ。「銚子丸全体が別の回転寿司会社の子会社」「Yasukeは別の企業」といった誤解を防ぐ。

### 梅の花：さくら水産・古市庵・すし半まで抱えるグループ

- 1976年7月にかに料理店「かにしげ」で創業、1986年4月に湯葉豆腐「梅の花」1号店。2025年5月に持株側の社名を**株式会社梅の花グループ**へ変更。2026年4月期の公式会社概要は275店舗・連結売上298億24百万円。
- 外食の「湯葉と豆腐の店 梅の花」「かに料理専門店 かにしげ」「かに料理専門店 かに重」「CHINA 梅の花」「季節釜めし 花小梅」「食のつむぎ」「茶青花」「うめまめ」「梅香」「熊本あか牛しゃぶしゃぶ 甲梅」「和食鍋処 すし半」「海鮮処 さくら水産」「てらけん本家」「魚がイチバン」「海鮮処 魚さま」「梅の花バイキングレストラン ほたる」等を登録。古市庵、梅の花物販店、Umenohana KITCHENはテイクアウト専門店（「専門店」に分類）、BUA SPAは非飲食のスパ店舗として専門店分類。
- **さくら水産**の運営会社株式会社テラケンを2019年5月子会社化。**すし半**は2017年4月完全子会社化、**古市庵**は2007年10月子会社化（2014年10月完全子会社化）。それぞれ運営会社名をデータに明記。2016年にフジオフードグループ本社との資本業務提携があったが、今回の情報をもって梅の花をフジオフードの子会社とは断定しない。オンライン通販の「梅あそび」は実店舗ブランドとして登録しない。

### 主要一次出典（2026-11-08確認）

- https://www.oreno.co.jp/restaurants
- https://www.oreno.co.jp/sp/kappo_hangaku2026/
- https://www.oreno.co.jp/sp/gyutanmatsuri2026/
- https://www.oreno.co.jp/wp-corp/wp-content/uploads/2025/10/359b64a1e715782328b3fdd9d636353d.pdf
- https://ec.oreno.co.jp/view/page/column_company
- https://www.bronco.co.jp/corporate/about/business/
- https://www.bronco.co.jp/corporate/about/history/
- https://www.bronco.co.jp/corporate/ir/management_policy/message/
- https://www.katumasa.jp/levan/company/
- https://www.kisoji.co.jp/company/profile.html
- https://www.choushimaru.co.jp/ir/faq.html
- https://event.choushimaru.co.jp/fes/2026sougyousai
- https://www.choushimaru.co.jp/
- https://www.umenohana.co.jp/corporate/brands
- https://www.umenohana.co.jp/brands
- https://www.umenohana.co.jp/corporate/company/
- https://www.umenohana.co.jp/special-occasion
- https://www.umenohana.co.jp/corporate/vision/

 
### 2026-11-08 追加差分・現営業確認（4ブランド補完）

既存5グループの出典と漏れを再照合し、登録ブランドは790件から794件へ。以下の4項目を公式出典で補完。**すし銚子丸 Shinjuku**（2026年2月開店、新宿サブナード）は銚子丸の有価証券報告書と2026年現在の公式店舗ページで営業を確認。**とんかつ＆バル かつまさ 伏見**はブロンコビリーの2025年株主通信で子会社レ・ヴァンの業態として掲載され、2026年の店舗掲載も確認。**BSカンツリー 梅の花**と**弁当本舗 梅の花**は梅の花グループ公式ブランド一覧に収録（前者はゴルフ場内レストラン、後者はテイクアウト専門）。『すし銚子丸 Shinjuku』は、既存の『すし銚子丸』と同じ株式会社銚子丸によるが、IR上の業態区分に合わせて別屋号として検索可能にした。『弁当本舗 梅の花』は『梅の花 物販店』と近い事業領域だが公式で異なる名称を掲示しているため両方を収録する。

**閉店・転換**：『鮨元』は株式会社銚子丸が2026年5月15日閉店を公式告知したため現行ブランドに登録しない。『とんかつの和くら』は2026年2月1日閉店、同所在地に2月16日『かつ雅一宮店』開業のため、独立の現営業ブランドとしては登録しない。ブロンコビリーグループは2026年6月末時点164店（ステーキ・ハンバーグ148店、とんかつ15店、居酒屋1店）と、2025年末161店から更新。会社紹介でグループの現在の店舗数と過去のブランドを混同しない。

追加参照（2026-11-08確認）：
- https://stores.choushimaru.co.jp/184
- https://www.choushimaru.co.jp/info_20260501_1/
- https://www.bronco.co.jp/corporate/ir/management_policy/message/
- https://tonkatu-no-wakura.com/info
- https://www.umenohana.co.jp/corporate/brands


## 出典・更新メモ（2026-11-08 百貨店・ファッションビル系列）

三越伊勢丹、J.フロント リテイリング、高島屋、そごう・西武、H2Oリテイリング、近鉄、東急、東武、小田急、京王、松屋百貨店、丸井グループを新規追加。百貨店を中心に12グループ・48ブランド。『百貨店』フィルターを追加。SCやスーパーは実際の業態に合わせ『専門店』『スーパー』に分類した。

**関係の注意点**：①2023年9月にそごう・西武はセブン＆アイからフォートレス関連事業体へ売却、ヨドバシとは協力関係でありヨドバシ子会社ではない。西武鉄道とも別系列。②J.フロントのPARCOはSC事業で百貨店店舗ではない。③『丸井今井』は三越伊勢丹傘下で、マルイ／モディの丸井グループとは別。④『ジェイアール名古屋タカシマヤ』はJR東海・高島屋等の共同出資で高島屋の完全子会社ではない。⑤H2Oは阪急阪神東宝グループの構成企業だが、阪急阪神HDの完全子会社ではない。⑥松屋銀座・松屋浅草の株式会社松屋と、牛めしの松屋フーズ、松坂屋は別法人。⑦2025年8月の東急百貨店法人再編、2026年4月のH2O食品事業再編、2026年9月の西武渋谷閉店を現行関係に反映。過去の屋号・店舗を現役ブランドとして混ぜない。

- https://www.imhds.co.jp/corporate/business/department/index.html
- https://www.imhds.co.jp/corporate/business/department/isetanmitsukoshi.html
- https://www.j-front-retailing.com/company/business.php
- https://www.takashimaya.co.jp/corp/info/outline/
- https://www.takashimaya.co.jp/corp/info/group/domestic.html
- https://www.jr-takashimaya.co.jp/company/
- https://www.sogo-seibu.co.jp/info/history.html
- https://www.sogo-seibu.co.jp/info/
- https://www.7andi.com/ir/file/library/ks/pdf/2023_1012ks_01.pdf
- https://global.yodobashi/announcement/418/
- https://www.h2o-retailing.co.jp/ja/company/hhtg.html
- https://www.h2o-retailing.co.jp/ja/company/group.ht
- https://www.h2o-retailing.co.jp/ja/company/history.html
- https://www.kintetsu-g-hd.co.jp/group-info/list.html
- https://www.kintetsu-g-hd.co.jp/recruit/g-hd_recruit/business/merchandise/index.html
- https://www.tokyu.co.jp/company/news/detail/56006.html
- https://www.tokyu-dept.co.jp/corporate/corporate/
- https://www.tobu.co.jp/corporation/group/list/
- https://www.odakyu.jp/company/group/
- https://www.odakyu-dept.co.jp/corporation/profile/index.html
- https://www.odakyu-shoji.jp/shop/list.html
- https://www.keionet.com/corp/company/outline.html
- https://www.matsuya.com/corp/company/profile/
- https://www.matsuya.com/corp/company/stores/
- https://www.matsuya.com/corp/company/group/
- https://www.0101maruigroup.co.jp/ci/group


## 出典・更新メモ（2026-11-11 とろ麦・フーズジャパン）

株式会社フーズジャパン（本社・滋賀県草津市）を追加し、公式ブランド紹介と店舗情報に基づいて『ご飯ととろろ とろ麦』『とんかつととろろ膳 かつ麦』『とんかつ 勝六』『そばと和食 麦福』『親子丼と鶏料理 鶏山賊』『うどんと和食膳 う権』『手打ちとんかつ かつ屋』の7ブランドを収録。店名の短縮形を検索別名に設定。愛知県安城市のかつ屋1店舗は2026年9月10日、かつ麦へ業態転換済みだが、全店一斉改称とは扱わない。

**運営体制の注意点**：フーズジャパンは『とろ麦』ブランドの展開元。2026年1月にグローバルフードソリューション（GFS）と共同設立した株式会社イートリンクが関東4店舗（浅草EKIMISE、立川高島屋、セレオ八王子、大宮マルイ）の運営拡大を担当。イートリンクは『サンドイッチのお店 Merci』も運営するが、運営委託・共同事業関係と資本上の同一グループは区別し、フーズジャパンの『兄弟ブランド』としてMerciを無断登録しない。今回追加は1グループ7ブランドのみ。

- https://www.foods-japan.co.jp/
- https://www.foods-japan.co.jp/brand/
- https://www.foods-japan.co.jp/shop_category/shop_toromugi/
- https://www.foods-japan.co.jp/shop_category/shop_katsuroku/
- https://www.foods-japan.co.jp/access/
- https://eat-link.co.jp/business/
- https://eat-link.co.jp/brand/
- https://eat-link.co.jp/faq/
- https://gourmetpress.net/1402358/


## 出典・更新メモ（2026-11-11 スイーツパラダイス／井上商事）

大阪市の井上商事株式会社（洋菓子製造・デザートバイキング経営）を追加。公式店舗一覧で確認した『スイーツパラダイス』『COLLABO PARADISE』『CONCEPT CAFE KOBE BY SWEETS PARADISE』『DISH UP』『S-PiCK CAFE』『CAFE STAND SWEETS PARADISE』を1グループ6ブランド登録。スタンドは大阪・京都の店舗名称を別名検索に登録し、同じブランドの地域店を独立ブランドとして二重登録しない。2026年にCOLLABO PARADISEへ改称された旧CONCEPT CAFE店舗と、改称済み名称を同時に現行屋号として重複登録しない。

**区分の注意点**：2026年11月1日オープンの『Puffy & Sweety』は株式会社STPRと井上商事の『STPR PARADISE』共同プロジェクト店。STPRと井上商事が同じ資本グループであるとは確認できないため、同一グループの単純な兄弟ブランドとして今回登録しない。2026年8月開設の農産物販売EC『スイパラ農園直売所』は実店舗型サービスではないためブランド検索対象外。スイパラ公式会社概要に掲載されるPARCO・丸井等は主な取引先・出店施設であり、スイーツパラダイスの親会社ではない。

- https://www.sweets-paradise.jp/company/
- https://www.sweets-paradise.jp/shop/
- https://www.sweets-paradise.jp/shop/area/collabo/
- https://www.sweets-paradise.jp/shop/area/cakeshop/
- https://www.sweets-paradise.jp/shop/dish-up/
- https://www.sweets-paradise.jp/collaboration/puffyandsweety
- https://stpr-info.com/special/stpr-paradise/puffy-and-sweety
- https://prtimes.jp/main/html/rd/p/000000842.000059399.html
- https://online.bci.co.jp/article/detail/5868


## 出典・更新メモ（2026-11-11 りらくる／Re.Ra.Ku／非飲食業態へ拡張）

公式資料から、以下の別グループ2件／店舗ブランド合計6件を追加し、『リラクゼーション』フィルターを新設した。

- 株式会社りらく：『りらくる』1ブランド。2009年『りらく』として創業、2016年『りらくる』へ改称（旧屋号は検索別名）。2013年アドバンテッジパートナーズ系が買収、2017年12月にCVC Asia IVが過半数を取得。CVC公式ポートフォリオに2026年11月時点で掲載があるが、直近の出資比率は未確認。公式2026年9月プレスリリースによると603店舗（2026年3月時点）。複数施術メニューを別ブランドとして重複登録しない。
- メディロム（株式会社メディロム・ウェルネス等）：『Re.Ra.Ku』『Spa Re.Ra.Ku』『Re.Ra.Ku PRO』『Bell Epoc』『Ruam Ruam』の5ブランド。2026年11月5日のメディロム公式発表でブランド一覧を確認。旧株式会社リラクは2017年1月にメディロムへ商号変更している。同グループにはほかに美容室ZACCやヘルスケア事業等があるが、異業態は現段階では個別登録しない。

**誤認回避**：ひらがなの『りらく』（りらくる旧屋号／株式会社りらく）と、Re.Ra.Ku読みの『リラク』（メディロム旧社名）は、似た名称でも異なる企業。『りらく』で検索したとき両社の現在の屋号が候補に現れるのは、区別の機会として意図した設定。資本上の兄弟ブランドとして表示していない。なおCVC投資先一覧にある他業種企業を無条件に『りらくる』の兄弟ブランドとして追加しない。

- https://relxle.com/company
- https://relxle.com/usr/news/detail/509
- https://www.cvc.com/media/news/2017/2017-12-18-cvc-asia-iv-to-partner-with-riraku/
- https://www.cvc.com/portfolio/our-portfolio/
- https://www.advantagepartners.com/news/2013_08_14/
- https://medirom.co.jp/news/20261105
- https://medirom.co.jp/news/6atb8v7n1z9k
- https://medirom-wellness.co.jp/
- https://reraku.jp/brand/reraku
- https://reraku.jp/brand/spareraku
- https://reraku.jp/brand/rerakupro
- https://reraku.jp/brand/bellepoc
- https://reraku.jp/brand/ruamruam


## 出典・更新メモ（2026-11-11 ラフィネ／てもみん／カラダファクトリー系列）

創業者の希望でリラクゼーション3系統を公式情報で調査し、新規3グループ・20店舗ブランドを追加。従来の『リラクゼーション』フィルターはそのまま使い、トレーニング・運動を主とする2サービスだけ『専門店』に分類した。ブランドごとの検索別名、会社の沿革、誤解しやすい資本関係の区別を追加した。

- **ボディワークグループ**：ラフィネ／グランラフィネ／バダンバルー／ラフィネプリュス／プチラフィネ／整体ナチュラルボディ／トータルセラピー／フットデザイン／リフレの9ブランド。ラフィネグループ公式ブランド一覧・ボディワークHDの子会社説明で確認。なおオーストラリアの『ラフィネ トウキョウ』や『ラフィネ ランニングスタイル』も公式ブランド一覧に記載されているが、今回は国内リラクゼーション店の検索収録に絞っており対象外。『リフレ』は一般名詞と混同しやすいため運営を株式会社ボディワークと明記。
- **グローバルスポーツ医学研究所**：てもみん／PLANET／グローバル治療院／ウェルネススタジオGSの4ブランド。前者2件はてもみん系リラクゼーション、グローバル治療院は国家資格の鍼灸マッサージ等に基づく治療院、ウェルネススタジオGSはトレーニングサービス。1982年に前身治療院が創業、1985年に会社設立、1996年1月東京駅前に『てもみん』1号店。提供資格や業態を混同しない。
- **ファクトリージャパングループ**：カラダファクトリー／カラダストレッチ／カラダピオニー／カラダプレミアム／カラダシエスタ／本格整体処 和み庵／カラダプチフィットの7ブランド。公式サロン事業・主力ブランド公式ガイドを参照。カラダプチフィットは運動・フィットネス寄りのサービスとして『専門店』で登録。2001年4月に上大岡1号店、2010年に現社名へ変更。

**注意**：3社はいずれも別の企業系列。商業施設への出店先（イオン・PARCO等）を親会社扱いしない。個別のFC店舗では運営主体が異なる場合がある。手技の宣伝・効能は公式の宣伝文を医療事実として検証したものではない。

公式出典：
- https://www.bodywork-holdings.co.jp/company/info
- https://www.bodywork-holdings.co.jp/group/bodywork
- https://www.bodywork.co.jp/brand/
- https://www.bodywork.co.jp/tokushoho
- https://www.global-sports.co.jp/company/company_outline
- https://www.global-sports.co.jp/brands/
- https://www.global-sports.co.jp/brands/temomin
- https://www.global-sports.co.jp/brands/global_clinic
- https://www.global-sports.co.jp/brands/wellnessstudio
- https://map.global-sports.co.jp/
- https://www.factoryjapan.jp/company/
- https://www.factoryjapan.jp/service/salon/
- https://factoryjapan.jp/company/history/
- https://karada39.com/guide/


## 出典・更新メモ（2026-11-12 マーベリックス／グリーンエージェント）

創業者の『マーヴェリックってステーキ屋は？』という照会から、さいたま市北区ステラタウンに出店する『ステーキ＆グリル マーベリックス（MAVERICKS）』を調査。公式の特定商取引法表記で運営会社はグリーンエージェント株式会社と確認。同社公式会社概要によると2008年3月6日設立、上尾市西門前288-1に所在、レストラン運営と海外食品・酒類等の輸出入・卸売・小売が事業。2020年8月20日に上尾で『マーベリックス ビアステーション』を開店。2026年9月10日付マーベリックス公式ニュースは上尾本店・越谷市場店・入間ジョンソンタウン店・大宮宮原ステラタウン店のステーキ4店舗を掲載。

2024年4月25日付マーベリックス公式ニュースは、4月26日に上尾本店の隣へ『焼肉マーベリックス』が**兄弟店**として開店すると明記。焼肉店公式ページでも2026年現在の営業案内を確認。そこで同一グループの**2ブランド**（ステーキ＆グリル マーベリックス／焼肉マーベリックス）を登録。**4店舗＋焼肉1店＝5店舗であり、5ブランドではない。** 今回は1グループ2ブランド追加。『マーヴェリック』『マーベリック』『マーヴェリックス』『MAVERICKS BEERSTATION』など表記ゆれは検索別名に設定。出店先の上尾市場・ステラタウンは資本上の系列としない。ビールの輸入販売とビールメーカーの資本関係を混同しない。

- https://www.greenagent.co.jp/
- https://greenagent.co.jp/about/index.html
- https://greenagent.co.jp/business/restaurant/index.html
- https://mavericks-beerstation.com/
- https://mavericks-beerstation.com/law/
- https://mavericks-beerstation.com/news/article/%E3%80%8C%E5%AE%B4%E4%BC%9A%E5%A0%B4%E3%83%8D%E3%83%83%E3%83%88%E3%80%8D%E3%81%AB%E3%83%9E%E3%83%BC%E3%83%99%E3%83%AA%E3%83%83%E3%82%AF%E3%82%B9%E3%81%8C%E6%8E%B2%E8%BC%89%E3%81%95%E3%82%8C%E3%81%BE%E3%81%97%E3%81%9F%EF%BC%81
- https://mavericks-beerstation.com/news/article/%E3%80%90%E6%96%B0%E5%BA%97%E3%80%91%E7%84%BC%E8%82%89%E3%83%9E%E3%83%BC%E3%83%99%E3%83%AA%E3%83%83%E3%82%AF%E3%82%B9%E4%B8%8A%E5%B0%BE%E6%9C%AC%E5%BA%97%E3%80%804%E6%9C%8826%E6%97%A5%EF%BC%88%E9%87%91%EF%BC%89%E3%82%B0%E3%83%A9%E3%83%B3%E3%83%89%E3%82%AA%E3%83%BC%E3%83%97%E3%83%B3
- https://yakiniku-mavericks.com/


## 出典・更新メモ（2026-11-12 いきなり！ステーキ／ペッパーランチは別系列）

『いきなり！ステーキ』の照会をきっかけに、現在の運営会社と旧系列だった『ペッパーランチ』を区分して登録。

- **ペッパーフードサービス**（東証スタンダード3053）：公式2026年10月末現在の運営レストラン一覧に『いきなり！ステーキ』（国内167・海外13店舗）、『炭焼ステーキ・くに』（2）、『こだわりとんかつ・かつき亭』（1）、すき焼き『すきはな』（1）、牡蠣・海鮮居酒屋『かいり』（4）の5ブランド。2024年12月すきはな新業態開業、2025年3月かいり事業譲受。いきなり！キッチンカー、次世代型店舗、肉マイレージアプリ、ソース等商品販売は独立した店舗ブランドとして数えない。かいりの4店舗は『牡蠣貝鮮』『牡蠣×海老』『牡蠣海幸』等の看板表記があるが、公式親会社では1業態『かいり』として掲載されているので1ブランド扱い。
- **ホットパレットホールディングス／ホットパレット**：公式ブランド一覧の『ペッパーランチ』『武蔵ハンバーグ』『ロックスハンバーグ』を3ブランド登録。会社概要で『ペッパーランチPLUS』も主なブランドとされるがブランド一覧ではペッパーランチに含まれる表示のため、検索別名へ集約。2025年に『ロックスハンバーグ』ららぽーとTOKYO-BAY店・ららテラスHARUMIFLAG店、旧『92s-クニズ-』アリオ深谷店がペッパーランチへ改装した例があり、以前の屋号の店舗が全部現役と誤認しない。

**重要：現在は別資本系列。** 2020年6月にペッパーフードサービスがペッパーランチ事業を新設子会社JPに承継させ、8月31日に同社全株式をJ-STAR系ファンドが出資するPLHDへ売却。株式会社JPは株式会社ホットパレットに商号変更し、2022年12月にホットパレットホールディングスが設立された。『昔の系列』と『現在の所属』を区別し、本図鑑上は別グループとして検索・表示。J-STARの現在の保有比率・支配関係は今回の資料だけでは断定しない。ユーザーが『いきなりステーキ』で検索すると前者、『ペッパーランチ』で検索すると後者に行き、両者の歴史的つながりは会社要約／沿革に明記。

- https://www.pepper-fs.co.jp/product/
- https://www.pepper-fs.co.jp/ir/outline.php
- https://www.pepper-fs.co.jp/corpinfo/history.php
- https://hotpalette.co.jp/brand/
- https://hotpalette.co.jp/company/profile/
- https://hotpalette.co.jp/ir/
- https://hotpalette.co.jp/company/overseas/
- https://hotpalette.co.jp/news/5337/
- https://hotpalette.co.jp/news/4145/
- https://hotpalette.co.jp/news/5342/
- https://www.j-star.co.jp/wp-content/uploads/2020/08/20200831-%E3%83%98%E3%82%9A%E3%83%83%E3%83%8F%E3%82%9A%E3%83%BC%E3%83%A9%E3%83%B3%E3%83%81-Closing.pdf


## 出典・更新メモ（2026-11-12 ハングリータイガー）

横浜市保土ヶ谷区を本拠とする株式会社ハングリータイガーを1グループとして追加。公式店舗一覧で①ステーキ・ハンバーグ専門『ハングリータイガー』、②大船の肉バル『TORAのお肉屋さん』、③横浜髙島屋食料品フロアの惣菜・弁当ブランド『Hungry Tiger Home Made』を確認し、3ブランド登録。2026-11-12公式店舗一覧に、ハングリータイガーのレストランは神奈川県内12店掲載。これとは別にTORA1店および横浜高島屋の物販1店を掲出している。店舗数とブランド数を混同しない。

株式会社ハングリータイガーは1969年2月14日設立で、同年保土ヶ谷に第一号店。公式会社概要に記載する関連会社『株式会社HTwells』は2017年9月22日設立、食肉加工・ソース製造を業務とする**食品製造会社**であり独立した店舗ブランドとしては登録しない。ステーキの提供形態が似ていても『いきなり！ステーキ』（ペッパーフードサービス）、『ペッパーランチ』（ホットパレット）とは別系列。『横浜高島屋食料品フロア店』は百貨店への出店であり、高島屋の子会社であることを意味しない。

企業の沿革に関しては、1969年の自動車来店を想定した郊外型ハンバーグレストラン開業、2000年のO157食中毒事故・2001年BSE問題により経営危機と店舗縮小を経験したこと、その後の再建を公式とテレビ東京の取材記録に基づき整理。肉バル『TORAのお肉屋さん』は2019年11月出店と2020年の業界取材記録で確認。公式『資金決済法に基づく表示』にはハングリータイガー全店、系列店TORA、および物販店ハングリータイガー横浜高島屋店でギフト券使用可と明記され、3業態の同系列を裏づける。

- https://hungrytiger.co.jp/history/company.html
- https://hungrytiger.co.jp/history/
- https://hungrytiger.co.jp/location/
- https://hungrytiger.co.jp/news/251003.html
- https://hungrytiger.co.jp/common/img/news/giftcard.pdf
- https://htwells.co.jp/company/
- https://www.sangyo-times.jp/article.aspx?ID=3333
- https://www.tv-tokyo.co.jp/cambria/backnumber/2018/0419/


## 出典・更新メモ（2026-11-12 焼肉トラジ／TRSホールディングス）

2026年の公式再編を確認し、新規1グループ・5店舗ブランドを登録。2015年以前の会社情報や旧ブランド一覧を根拠にしたまま現行の運営会社を表示しないように留意。

- 2026年7月1日、旧・株式会社トラジが株式会社TRS HOLDINGSへ商号変更し持株会社体制に移行。法人名「株式会社トラジ」は2026年3月22日設立の新事業会社として継続。新設された他の事業会社『株式会社たんぐ』『株式会社牛印』も2026年3月22日設立であり、店舗事業をそれぞれ分担。名称変更と同名新会社を混同しない。
- 【株式会社トラジ】焼肉トラジ、焼肉トラジNYの2ブランド。
- 【株式会社たんぐ】牛たん たん之助、千だか（公式表記）の2ブランド。業界紙『日本食糧新聞』の2026年9月18日付記事では『千たか』と記載されているが、グループ公式は『千だか』なので正式名はそちらを優先し、『千たか』は検索別名にした。
- 【株式会社牛印】焼肉 牛印の1ブランド。
- 2026年公式新ブランド紹介は計5ブランド。古い公式サイト（corp.ebisu-toraji.com）には『美食焼肉トラジ 葉菜』『焼肉excellent』『トラジ食堂』等が掲載されている一方で、現在のTRSホールディングス公式企業一覧・新ブランド紹介には登場しない。閉店を断定するだけの店舗別確認はないが、現役ブランドとして新規登録して過大計上することも避ける。旧ブランドの来歴はグループ要約に記録。
- トラジグループ関連事業『株式会社トラジ・ファーム』は埼玉県神川町で2015年10月27日設立の肉用牛生産・販売企業。牧場・生産拠点であって飲食店ブランドではないためブランド配列には追加しない。
- 本サイトの業態データは企業グループと店名の検索用。『トラジNY』は海外ブランドだが、公式が国内と区別した別名称として掲載しているため独立ブランドとした。FC店舗の細かな運営主体や資本保有比率は未確認のまま断定しない。

- https://trs-hd.com/company
- https://trs-hd.com/
- https://trs-hd.com/torajifarm
- https://www.ebisu-toraji.com/philosophy/
- https://www.ebisu-toraji.com/about/
- https://corp.ebisu-toraji.com/brand/
- https://www.toraji-onlinestore.com/
- https://news.nissyoku.co.jp/restaurant/tanakak20260918015701138


## 出典・更新メモ（2026-11-12 Flying Tiger Copenhagen／ハンプティーダンプティー）

創業者の雑貨チェーン調査依頼を受け、公式情報と2024年の事業承継開示を確認して新規2グループ・16店舗ブランドを登録。『雑貨』フィルターを新設し、既存の『ロフト』『ハンズ』『ハンズ ビー』も『専門店』から雑貨へ業態再分類（資本・運営の所属変更なし）。

**フライングタイガーとサザビーリーグの関係**：デンマークのZebra A/Sに由来する『Flying Tiger Copenhagen』の日本での運営会社はZebra Japan株式会社（2011年設立）。日本初出店は2012年大阪・心斎橋。2013年サザビーリーグとの合弁会社になった。サザビーリーグ公式『関係会社一覧』では2026年現在、**Zebra Japan株式会社に対する出資比率50%** と明記。Zebra A/Sは世界のFlying Tigerブランド権者であり、サザビーリーグの他事業ブランドまでデンマーク本社が所有するわけではない。日本側の出資・グループ関係を検証可能な形で説明するため、検索図鑑ではサザビーリーグ関連のひとつのグループで代表ブランドを表示し、完全子会社と合弁会社を明確に区別する。フライングタイガーの公式オンラインストアは2026年11月2日開設、Amazon・楽天チャネルも新規店名ブランドとしては重複計上しない。Zebra Japan自体が運営するブランドは同社公式では『Flying Tiger Copenhagen』1ブランド。

サザビーリーグ関連として今回検索対象とした15ブランド：Flying Tiger Copenhagen／Afternoon Tea LIVING（ICL）／AKOMEYA TOKYO（AKOMEYA TOKYO）／Afternoon Tea TEAROOM（アイビーカンパニー）／KIHACHI（アイビーカンパニー）／Shake Shack（アイビーカンパニー）／BAKERS gonna BAKE（アイビーカンパニー）／LE SUN PALM（アイビーカンパニー）／Ron Herman（リトルリーグ）／ESTNATION（エストネーション）／agete（エーアンドエス）／NOJESS（エーアンドエス）／CAMPER（カンペールジャパン）／MAISON SPECIAL（サザビーリーグ関連）／ANAYI（ファーイーストカンパニー）。これはサザビーリーグ全ブランドの網羅ではなく、2026年時点の公式関係会社一覧とショップ一覧から有名な現行店舗業態を抜粋。日本での運営会社を記し、出資比率50%のZebra Japanと他の完全子会社・関連会社を混同しない。米国のShake Shackブランドやイタリア等のブランド権の全世界所有権を日本のサザビーリーグに帰属させる解釈もしない。

**ハンプティーダンプティーの現法人**：前橋市の雑貨店を起源とする1982年創業の事業。現行の公式通販会社概要によれば、株式会社ハンプティーダンプティー（前橋市青柳町198）がFC含め42店舗を展開。2024年3月1日、ポストコロナ・リカバリー株式会社が運営するポストコロナ・リカバリーファンドが、**旧**ハンプティーダンプティー、ニッキ、ニコット、ビグラッド、ハンプティーダンプティーティーパーティーの5社の事業を会社分割で承継。旧会社は（株）N企画へ改称し、2025年7月に特別清算開始（帝国データバンクの2025年8月報道）。ブランドと実店舗は新会社で継続。旧会社群を現行の『兄弟店舗ブランド』として重複登録しない。現行の新会社の発行株式に対する2026年現在の直接・間接持分比率、ファンドの保有継続状況は一次資料で確認できないため断定しない。ショップのFC加盟法人と本部運営会社が異なる場合がある。

公式ほか出典：
- https://jp.flyingtiger.com/pages/aboutus
- https://jp.flyingtiger.com/policies/legal-notice
- https://www.sazaby-league.co.jp/company/group/
- https://www.sazaby-league.co.jp/brands/
- https://www.sazaby-league.co.jp/shop/
- https://www.sazaby-league.co.jp/shop/afternoontealiving.html
- https://www.sazaby-league.co.jp/news/707374
- https://shop.humpty-dumpty.jp/view/company
- https://www.humpty-dumpty.jp/
- https://recoveryjpn.jp/news_cat/140/
- https://news.livedoor.com/article/detail/29366916/


## 出典・更新メモ（2026-11-12 ホームセンター業界の系列・買収と共同出資）

創業者からの『ビバホーム、カインズ、ドイト、ほかのホームセンター』調査を受け、国内主要チェーンを横断して公式企業情報・店舗ブランド一覧・再編告知を照合。9グループ・59ブランドを新規登録し、既存のアークランズ・ベイシア・バローの3グループを拡充した。『ホームセンター』フィルターを新設し、既存のカインズ、ホームセンタームサシ、ビバホーム、ビバホームプロ、ホームセンターバローの業態分類を変更。食堂・ペット・雑貨・スーパーなどの併設／関連ブランドは実際の業態で分類する。

**重要な現在の系列関係**
- ビバホーム、スーパービバホーム、ムサシは**アークランズ**。LIXILビバを2020年11月完全子会社化し、2022年9月にアークランズ本体へ吸収合併。とんかつ『かつや』、唐揚げ『からやま』などはアークランドサービスHD経由のグループ系列。既存のアークランズグループとその飲食ブランドは再登録せず、プロ向け『ムサシプロ』『アークマスター』、ペット『NICO PET』『P's-first』、画材『ヴィシーズ』、リフォーム『アークホーム』など未収録店のみ追加した。P's-firstは2025年6月に買収。
- カインズは**ベイシアグループ**。既存のベイシア、カインズ、ワークマン、ハンズと同じ企業集団を保持。ただしワークマンの公式説明は親会社も子会社もない独立上場企業で、カインズの完全子会社ではない。同じグループと100％子会社関係を混同しない。カインズのカテゴリを『量販店』から『ホームセンター』に変更。
- ドイトは**コーナン商事**。もともとPPIH／ドン・キホーテのグループだったが、2020年2月にホームセンター・リフォーム事業を承継。2026年現在『ドイト朝霞店』『ドイト東大宮店』『PROドイト戸田店』『PROドイト与野店』等がコーナン公式店舗検索に掲載される。したがって『ドイトは消滅』とは記さない。『ドイト』を店舗ブランドとして登録し、『PROドイト』等は検索別名に登録。系列のコーナン／コーナンPRO／ホームストック／コーナンWORK＆TOOL／CAMP DEPOT／建デポ／ビーバートザン／HIヒロセ／OKホーム＆ガーデン／ホームセンターみつわも収録。旧ドイト法人が現コーナンの親会社と誤認されないよう整理。
- **DCM**：2021年のカーマ・ダイキ・ホーマック・サンワ・くろがねや統合、2022年の店舗名『DCM』統一、2024年9月ケーヨー吸収、2025年9月エンチョー完全子会社化を現行の企業関係へ反映。『ホーマック』『カーマ』『ダイキ』『ケーヨーデイツー』は旧名としてDCMの検索別名に入れ、独立の現行店名として重複登録しない。一方、DCMニコット、ホダカ、ジャンボエンチョー、Home Assist、Hard Stock、SWEN、Zoo Square、ペットエキスポは公式現行ブランドとして収録。
- **コメリ**：コメリパワー、コメリハード＆グリーン、コメリPRO、アテーナを企業公式店検索から登録。独立した同一企業の4店型。
- **島忠／ホームズ**：2021年からニトリホールディングス傘下。ニトリ、デコホーム、N+と同じグループ。公式の『ニトリホームズ宮原店』は同グループ複合店で『ホームズ』の検索別名に設定し新しい別会社の店として数えない。
- **ジョイフル本田**：ジョイフル本田、プロ専門『本田屋』『ジョイフル本田資材館』、ペット『Pet's CLOVER』、アンティーク『THE GLOBE』、リフォーム『JOYFUL HOME』。2026年4月にアークランズとの経営統合に基本合意したが、2026年7月3日に効力発生日・最終契約等は未定へ変更され、2026年10月29日時点でも統合未完了。2026年11月現在はアークランズとは別グループで登録し、未実現の予定を資本関係の事実として反映しない。統合合意を行った両社のその後の正式な契約・完了告知が出た場合にだけ再分類の検討対象とする。『JOYHON』は店舗形態であり『ジョイフル本田』に別名集約。
- **北海道ジョイフルエーケー**：公式会社概要の資本比率はキムラ70％、ジョイフル本田15％、アークランズ15％。3社による共同出資で、ジョイフル本田の完全子会社ではない。ジョイフルエーケー／BUILD-ON／ペットワールドPROXを独立グループに登録。今後のアークランズ／ジョイフル本田経営統合とも区別。
- **ナフコ**：ホームセンターナフコと家具・ホームファッション『TWO-ONE STYLE』を登録。コンビネーションストアは2業態を複合した出店方法で、新しい第三のブランドとして数えない。
- **ロイヤルホームセンター**：大和ハウス工業100％出資のロイヤルホームセンター株式会社。ロイヤルホームセンター／ロイヤルプロ／ロイヤル金物を登録。『ロイヤルプロワーキング』『アニマルシティ』は店内専門売場であり、ダイソーやアストロプロダクツはテナント／併設他社のため子会社扱いしない。
- **セキチュー**：独立上場のホームセンター会社。セキチュー／オートウェイ／サイクルワールド／TOOL BOXの4業態。1806年創業は株式会社設立とは別の日付。
- **バローホールディングス**：既存のホームセンターバローに、ダイユーエイト、エイトプロ、ホームセンタータイム、ホームセンターハッピー、インナチュレ、ワンズサイクルを追加。流通グループ内の別会社運営を記録。

公式出典（今回の調査）：
- https://www.arclands.co.jp/ja/company/network.html
- https://www.arclands.co.jp/ja/company/history.html
- https://www.arclandservice.co.jp/company/overview/
- https://www.cainz.co.jp/corporate/group/
- https://www.workman.co.jp/ビジネス情報/企業概要
- https://www.hc-kohnan.com/corporate/profile/history/
- https://www.hc-kohnan.com/corporate/
- https://www.kohnan-eshop.com/shop/store/list.aspx
- https://www.dcm-hldgs.co.jp/grp/company/group.html
- https://www.dcm-hldgs.co.jp/grp/about/holdings-overview.html
- https://www.dcm-hc.co.jp/shop/
- https://www.komeri.bit.or.jp/
- https://www.nitorihd.co.jp/
- https://www.shimachu.co.jp/shop/
- https://www.joyfulhonda.co.jp/ja/company/summary.html
- https://www.joyfulhonda.co.jp/ja/ir/management/message.html
- https://www.joyful-ak.com/company
- https://www.nafco.tv/ir/policy/strategy.html
- https://www.royal-hc.co.jp/corporate/business/outline
- https://www.royal-hc.co.jp/shops
- https://www.sekichu.co.jp/company/aboutus/
- https://valorholdings.co.jp/group/
- https://www.diy.or.jp/i-information/for-members/members/


## 出典・更新メモ（2026-11-16 マツモトキヨシ／ココカラファイン／新生堂／ジョンマスター）

ユーザーの『マツモトキヨシ入れてなかった』の指摘により、マツキヨココカラ＆カンパニーを新規**1グループ・27実店舗ブランド**登録。追加前は142グループ・975ブランド、追加後は143グループ・1,002ブランド。公式サイト掲載の**2026年現在の店名・事業体制**に基づき、既存ドラッグストア系列（ツルハ・ウエルシア／富士薬品／サンドラッグ等）とは区別。店舗屋号は原則名寄せし、単なる販売商品ブランド・オンラインアプリ・沿革上のみの名称は計上しない。

**現行グループ構成**：2021年10月1日、マツモトキヨシHDとココカラファインが経営統合し現持株会社に。マツモトキヨシグループ（マツモトキヨシ本体＋東日本・甲信越・中四国・九州地域販売会社、ぱぱす、ケイポート等）、ココカラファイングループ（ココカラファインヘルスケア、CFIZ等）、アンドカンパニー（新生堂薬局、ユニバーサルドラッグ等）などの体系。2025年5月には『丘の上薬局』、2025年10月に新生堂薬局を取得、2026年4月1日にユニバーサルドラッグを買収。岩崎宏健堂は2026年4月1日にココカラファインヘルスケアへ吸収合併したので、現行の運営会社を旧会社と誤記しない。さらに2026年9月7日、MCCマネジメントがジョンマスターホールディングス株式100％を取得し、化粧品専門店『john masters organics』もグループ入り。美口コミサイト『LIPS』運営AppBrewも関連会社だが**店舗ブランドではない**ため非収録。

**マツモトキヨシ側（14件）**：マツモトキヨシ、matsukiyo LAB、どらっぐぱぱす、petit madoca、ヘルスバンク、シメノドラッグ、ファミリードラッグ、くすりのラブ、ミドリ薬品、ダルマ薬局、ケイポート、丘の上薬局、H&B Place、Medi+マツキヨ。『matsukiyo LAB』はマツキヨの健康・美容強化店型であり独立の資本会社ではない。H&B Placeルクア大阪店とMedi+マツキヨ西梅田店は2026年の公式店詳細で確認。『丘の上薬局』の公式ページは2026年4月1日から運営がマツキヨココカラへ変更と案内。『ダルマ薬局』『くすりのラブ』『シメノドラッグ』等は公式の2026年9月販促対象ブランド一覧に掲載。地域ごとに株式会社マツモトキヨシ以外の地域運営会社があるため、全店舗の運営法人を単一会社と断定しない。

**ココカラファイン側（8件）**：ココカラファイン、セイジョー、ドラッグセガミ、ジップドラッグ、ライフォート、クスリのコダマ、クスリ岩崎チェーン、ココカラファインプラスイズミヤ。古いグループ内の看板『パワードラッグワンズ』『マルゼン』『シンヤクドー』『ホップスドラッグ』『マツノキ』『ドラッグストアいわい』等は今回現役の独立チェーン扱いせず、関連する主屋号の検索別名とした。ココカラファインプラスイズミヤは株式会社CFIZの事業。H2Oとの合弁・協業はH2Oの全ブランドまで同一資本グループになることを意味しない。

**アンドカンパニー側（4件）**：ドラッグ新生堂、くすりのハッピー、新生堂薬局（調剤店舗）、ユニバーサルドラッグ。2026年11月13日の新生堂公式お知らせでもドラッグ新生堂／くすりのハッピーの店名が確認できる。新生堂薬局は調剤店舗として区分。ユニバーサルドラッグは2026年4月1日に取得し、公式現行店舗一覧を公開している。

**その他（1件）**：john masters organics（ジョンマスターオーガニック）。オーガニックコスメの実店舗ブランドとして『専門店』カテゴリで収録し、同社の海外由来ブランド権と国内の日本運営会社の資本関係を混同しない。2026年9月7日の買収完了はグループの中間決算とジョンマスター公式告知で確認。

マツキヨ側14、ココカラ側8、アンドカンパニー側4、ジョンマスター1で計27。ドラッグストア24、調剤薬局2、専門店1。合併前の会社名を今の独立会社とみなしたり、PB商品ブランド『matsukiyo』を店舗屋号として二重計上したりしない。

主な公式参照：
- https://www.matsukiyococokara.com/company/info/
- https://www.matsukiyococokara.com/company/group/
- https://www.matsukiyococokara.com/company/group/mk/
- https://www.matsukiyococokara.com/company/group/cocokara/
- https://www.matsukiyococokara.com/company/group/andcompany/
- https://www.matsukiyococokara.com/company/history/
- https://cp.matsukiyococokara-online.com/gc/202609/top.php
- https://www.matsukiyococokara-online.com/map?kid=10001345
- https://www.matsukiyococokara-online.com/map?kid=10001377
- https://okanoue.co.jp/
- https://kport.co.jp/store/division/drugstore
- https://sinseido-co.jp/drug/
- https://sinseido-co.jp/news/%E3%80%8Cblack-friday%E3%80%8D%E3%82%BB%E3%83%BC%E3%83%AB%E3%82%9211%E6%9C%8816%E6%97%A5%EF%BC%88%E6%9C%88%EF%BC%89%E3%82%88%E3%82%8A%E9%96%8B%E5%82%AC/
- https://www.universal-drug.co.jp/stores
- https://johnmastersorganics.jp/blogs/online-store-news/news0824

## 出典・更新メモ（2026-11-16 チョコレート専門店と系列）

日本国内のチョコレート専門店を中心に、公式の国内運営法人・親会社・兄弟ブランドを調べ、17グループと39ブランドを追加（160グループ・1041ブランド）。コロワイドの既存グループ説明にN Baton Companyの菓子事業を追記。GODIVA／ピエール マルコリーニはゴディバ ジャパンの親会社オーキッドに属する兄弟事業であり、GODIVAが直接マルコリーニを買収したとの記述は避ける。ジャン＝ポール・エヴァンの日本事業はアンデルセングループの株式会社アンデルセン傘下。ヴィタメールはベルギー発ブランドの日本展開をエーデルワイス系が担う。レオニダスと久遠チョコレートは全店共通の直接所有関係を推定しない。モンロワール／ル ペパン／ベル プラージュのつながりも区別。

- https://orchidinc.com/company/profile/
- https://www.godiva.co.jp/company/
- https://www.lindt.jp/f/company
- https://www.andersen-group.jp/company/23/
- https://www.andersen-group.jp/company/27/
- https://www.lamaisonduchocolat.com/ja_jp/gts
- https://venchi.co.jp/company/
- https://cacaosampaka.jp/
- https://delrey.co.jp/pages/aboutus
- https://www.j-works-net.co.jp/brand/
- https://palet-dor.com/company/
- https://www.edelweiss.co.jp/brand/
- https://www.lotte.co.jp/corporate/about/outline/group_domestic.html
- https://www.royce.com/brand/contents/story/
- https://www.monloire.co.jp/company/
- https://www.lepepin.jp/
- https://www.leonidas-alex.jp/partner
- https://www.vanillabeans.yokohama/view/page/company
- https://dandelionchocolate.jp/pages/company
- https://quon-choco.com/aboutus/
- https://www.colowide.co.jp/inquiry/brand_list.html

## 出典・更新メモ（2026-11-17 焼き菓子・洋菓子専門店）

ステラおばさんのクッキー／森永製菓の系列から調査を拡大し、12グループ・61ブランドを追加。ヨックモック＋UN GRAIN、シュゼット（アンリ・シャルパンティエ／シーキューブ／カサネオ／バックハウスイリエ）、グレープストーン（東京ばな奈／ねんりん家／シュガーバターの木ほか）、寿スピリッツ（シュクレイ、ケイシイシイ、九十九島グループ）、プレジィール（オードリー、グラマシーニューヨーク、タルティンほか）、モロゾフ、ゴンチャロフ、ユーハイム、銀座ウエスト、ガトーフェスタ ハラダ、シャトレーゼ等を登録。メーカー菓子の商品名「マリー」「シガール」「グーテ・デ・ロワ」は店舗ブランドとは扱わず、テナント売場・食品小売店の取扱コーナーと直営店の区別を記述。ヨックモックの旧「アンリ・ルルー」は2019年事業売却済みのため今回の現行系列には含めない。「メリー（メリーチョコレート）」は前日のロッテ系列登録と重複するため追加不要。

- https://www.morinaga.co.jp/company/about/group.html
- https://www.auntstella.co.jp/company/
- https://yokumoku.co.jp/pages/company-business
- https://yokumoku.co.jp/pages/company-group
- https://www.suzette.co.jp/brand/
- https://www.suzette.co.jp/company/
- https://www.grapestone.co.jp/company/business.html
- https://www.paqtomog.com/shop/default.aspx
- https://www.kotobukispirits.co.jp/ja/about/group.html
- https://www.kotobukispirits.co.jp/ja/about/brands.html
- https://sucreyshopping.jp/brandlist
- https://plaisir-recruit.net/jobfind-pc/
- https://www.morozoff.co.jp/company_ir/profile_index.html
- https://www.morozoff.co.jp/brand/
- https://www.goncharoff.co.jp/company/profile/index.html
- https://www.juchheim.co.jp/info
- https://www.juchheim.co.jp/brand/rosenheim
- https://www.ginza-west.com/hpgen/HPB/entries/16.html
- https://www.gateaufesta-harada.com/corporate/overview
- https://www.chateraisegroup.jp/about/

## 出典・更新メモ（2026-11-23 山下本気うどん・ガーデン系列）

株式会社ガーデンの2026年11月20日付公式ブランド一覧と沿革を確認し、ガーデン1グループと18ブランドを追加。2012年に芸人インタビューマン山下が立ち上げた『山下本気うどん』は、2017年6月のライセンス契約、2021年10月の商標権獲得によってガーデン自社ブランドとなった。壱角家、萬馬軒、高田屋、情熱のすためしどんどん、一竜、だるまのめ、油そば総本店、壱角堂、品川製麺所、鉄板王国、てらッちょ。、The Veranda、RRainbow、MARZAC、MARZAC7、シン・ニクズシマン、SUSHI PREMIUM海王を兄弟ブランドとして登録。複合型ハイブリッド店舗と実際の店舗数を混同せず、FC店舗は各運営事業者の存在を明記。タイの共同出資海外店をガーデンの日本直営店として数えない。

- https://gardengroup.co.jp/brand/
- https://gardengroup.co.jp/company/history/
- https://gardengroup.co.jp/company/overview/
- https://gardengroup.co.jp/brand/yamashita/
- https://gardengroup.co.jp/brand/ichikakuya/
- https://gardengroup.co.jp/brand/darumanome/
- https://gardengroup.co.jp/brand/hawaiian/
- https://gardengroup.co.jp/brand/bar/
- https://gardengroup.co.jp/brand/nikusushi/
- https://gardengroup.co.jp/brand/kaio/

## 出典・更新メモ（2026-11-23 高級レストラン・同名のれん分け）

銀座アスター／叙々苑／うかい／人形町今半／浅草今半／今半本店／今半別館／かに道楽／札幌かに本家の9グループ・26ブランドを追加し、合計182グループ・1146ブランドとした。木曽路・梅の花は既存登録済みのため二重登録しない。銀座アスター食品の別業態に「日本橋紫苑」「草 日本橋」、叙々苑の別業態に「游玄亭」「ステーキJJ」を登録。うかい亭は銀座・横浜など各店名を検索別名にまとめ、閉店したうかい竹亭・東京 芝 とうふ屋うかいを現行ブランド数に水増ししない。うかいの主要株主として京王電鉄・キッコーマンは列挙されるが、完全子会社と誤認させない。人形町今半・浅草今半・今半本店・今半別館は歴史的にはつながりがあるが現在の事業法人は別。浅草今半では株式会社今半が製造販売、株式会社高伴が飲食店を担当。今半本店の正式登記商号は未確認のため表現を留保。かに道楽は日和山観光グループ、札幌かに本家は起源に関係があっても別会社。かに道楽の高級業態「網元」も独立検索対象。

- https://www.ginza-aster.co.jp/corporate/
- https://www.ginza-aster.co.jp/shops/
- https://www.ginza-aster.co.jp/shops/42nihombashi/
- https://www.n-shion.jp/
- https://www.jojoen.co.jp/corp/
- https://www.jojoen.co.jp/yugentei/
- https://www.jojoen.co.jp/steakjj/
- https://www.ukai.co.jp/corporate/company/outline.html
- https://www.ukai.co.jp/corporate/company/business.html
- https://www.ukai.co.jp/atelier/
- https://www.imahan.co.jp/company
- https://restaurant.imahan.com/
- https://www.asakusaimahan.co.jp/company/
- https://www.imahan-honten.co.jp/
- https://www.asakusa-imahan.co.jp/
- https://asakusa-imahan.shop-pro.jp/?mode=sk
- https://douraku.co.jp/company/
- https://douraku.co.jp/amimoto/
- https://marineworld.hiyoriyama.co.jp/hiyoriyama/business/business.html
- https://www.kani-honke.co.jp/about.html

## 出典・更新メモ（2026-11-23 高級焼肉・高級中国料理）

高級チェーンの追加調査。TRSホールディングス（トラジ・牛印・たん之助・千だか）は既存の1グループ・5ブランドに登録済みだったため重複登録せず、既存の運営会社・2026年7月の組織変更情報も確認。新規には平城苑、カルネヴァーレ（KINTAN）、南国酒家、四川飯店、華正樓の5グループ・24ブランドを追加し、合計187グループ・1170ブランド。平城苑の「焼肉 平城苑」「東京焼肉 平城苑」「一頭や」「肉屋横丁」「Wagyu Burger」「和牛特区」「BLT STEAK」の日本運営関係を記録。NY発のBLT STEAKの海外ブランド所有権を平城苑に帰属させない。KINTANは焼肉・しゃぶしゃぶ・肉割烹・ステーキ・肉寿司・金舌・星遊山・Bovin’d Orを、地域別店舗重複を避けて収録。2018年のファンド株式取得を根拠に2026年時点の株主比率は推定しない。南国酒家には別屋号47china・南琳華などを含め、四川飯店とは別法人。四川飯店は2026年9月の事業会社統合後の商号「四川飯店株式会社」で表記。華正樓は横浜中華街本店・新館・鎌倉支店、銘菓の販売店を含むが、商品名や売場を別会社として登録しない。FC・提携運営店は一律に直営と呼ばない。

- https://trs-hd.com/company
- https://trs-hd.com/brands
- https://heijoen.co.jp/about/
- https://heijoen.co.jp/store/
- https://carnevale.jp/company/
- https://carnevale.jp/brands/
- https://carnevale.jp/shoplist.html
- https://www.basic-cm.co.jp/achievement/carnevale/
- https://nangokusyuka.co.jp/company.html
- https://nangokusyuka.co.jp/store.html
- https://nangokusyuka.co.jp/store/47china.html
- https://nangokusyuka.co.jp/store/nanrinka.html
- https://www.sisen.jp/about/
- https://www.sisen.jp/
- https://www.kaseiro.com/company/

## 出典・更新メモ（2026-11-23 紅虎餃子房・パステル・ポポラマーマ）

際コーポレーション（紅虎餃子房・万豚記・蒼龍唐玉堂・タイガー餃子会舘ほか）24ブランド、プリン・洋菓子専門のパステルを運営するオールハーツ・カンパニー10ブランド、パステルのレストラン事業を2015年に譲り受けたヴィア・ホールディングス／フードリーム12ブランド、ひいらぎホールディングス（ポポラマーマ・マヌカンピス等）11ブランドの4グループ57ブランドを新規登録。計191グループ・1227ブランド。プリン・洋菓子店パステルと飲食レストランパステルは同名でも別の運営会社なので、図鑑では『パステル（プリン・洋菓子専門店）』『パステル（パスタ・レストラン）』と区別し、『パステル』の別名検索で両方出るようにした。ひいらぎHDとポポラマーマは2024年7月に資本提携を公表し、現在公式のグループ会社に列挙。ただし株式100%保有を断定しない。ひいらぎHD傘下のイートスタイルがサーティワン・ビアードパパ・ペッパーランチ等をフランチャイズ運営することは、ブランド本部の所有関係と混同せず、これら全国ブランドをひいらぎに移籍・再登録しない。際コーポレーションは現行SHOPブランド一覧に掲載される名称を抽出し、直営・FC・関係会社店の区別を保持。ヴィア・ホールディングス公式ページは2026年10月22日以降メンテナンス表示になる場合があり、2026年6月の子会社公式リリース等も併用して所属を確認。

- https://kiwa-group.co.jp/company/
- https://kiwa-group.co.jp/shop/
- https://kiwa-group.co.jp/benitora_brand/
- https://kiwa-group.co.jp/wanzhuji_brand/
- https://allheartscompany.com/brands
- https://allheartscompany.com/brands/pastel
- https://allheartscompany.com/shops
- https://www.via-hd.co.jp/brand/pastel/index.html
- https://www.via-hd.co.jp/ir/achieve/highlight/
- https://prtimes.jp/main/html/rd/p/000000131.000054788.html
- https://hiiragi-hd.jp/company
- https://hiiragi-hd.jp/group
- https://hiiragi-hd.jp/shop
- https://hiiragi-hd.jp/group/popo/
- https://hiiragi-hd.jp/group/mannekenpis/
- https://www.popolamama.com/company/company.html
- https://www.popolamama.com/company/business.html
- https://hiiragi-hd.jp/wp/wp-content/uploads/2024/07/4a785ac58e6d7e6eb13595cf9a9000e9-1.pdf

## 出典・更新メモ（2026-11-23 浅草・ファミリー中華レストラン パンダ）

浅草・ホテルサンルート浅草2階の「ファミリー中華レストラン パンダ（PANDA）」を独立1グループ／1ブランドで追加。台東区公表の2026年3月31日時点の営業許可一覧では営業者は株式会社マンリ。過去の同区の営業許可一覧では同社が「串郎酒場」を営業していた事実が確認できるが、現在の系列店・別店舗であるとは確認できないので現行ブランドとして登録しない。Yumstoneという店舗案内・テイクアウトサービスには中華料理天朝、蓬莱春飯店等と並んでパンダが掲載されるが、同一法人の所有・運営である根拠がなく、勝手に系列と認定しない。ホテル内に入居することはホテル運営会社の子会社であることを意味しない。『パンダ 浅草本店』の呼称だけで複数支店が実在するとも判断しない。2026年11月23日時点で現役の姉妹店や親会社は未確認。現行合計192グループ・1228ブランド。

- https://www.city.taito.lg.jp/kenkohukusi/kenkokikikanrieisei/food/syokuhin-sisetu/index.files/2026ALL-IND-PDF.pdf
- https://www.city.taito.lg.jp/kenkohukusi/kenkokikikanrieisei/food/syokuhin-sisetu/index.files/2025-03-PER-PDF.pdf
- https://www.manli-panda.com/
- https://restaurant-panda.foodre.jp/
- https://www.yumstone.online/
- https://info.gbiz.go.jp/hojin/ichiran?hojinBango=5010501032593

## 出典・更新メモ（2026-11-23 ばんどう太郎・坂東太郎グループ）

公式の会社案内・ブランド一覧・公式店舗検索から、坂東太郎グループ1グループ・21ブランドを追加し、合計193グループ・1249ブランドとした。『ばんどう太郎』と『家族レストラン 坂東太郎』は別業態として登録し、表記揺れは検索別名に記録。かつ太郎、海鮮茶屋 八幡太郎、食事処 八幡太郎、焼肉ダイニング百萬、ステーキハウス幌馬車、8代葵カフェ、坂東離宮、WO-29 Butchers、うなぎ河岸、高級食パン専門店よう治、雅洞、蛸屋総本店、下妻マルシェ、8代葵フルーツパーラー、和食処むらさきはなな、てんぐ茶屋等を追加。息栖にぎわいテラスは複合施設であり施設そのものを独立の飲食屋号とせず、公式に紹介される『かみす市場』『おしおいカフェ』『ゆうひ食堂』を個別の屋号として登録。公式会社案内には2026年11月23日確認時点で直営88店・FC4店の計92店と記載。グループ内子・関連会社と店舗営業法人の区別を維持し、すべてのFC・委託店舗を坂東太郎株式会社の直営とは扱わない。株式会社坂東太郎が『シャトレーゼ』のFC店舗を運営していることは会社案内に掲載されるが、ブランド本部や商標の系列はシャトレーゼホールディングスであり、既存の『シャトレーゼ』登録を移動・複製しない。『坂東姫』はいちごのブランド（商品）なので店舗ブランド数には入れない。

- https://bandotaro.co.jp/about/
- https://bandotaro.co.jp/shop/
- https://shop.bandotaro.co.jp/
- https://bandotaro.co.jp/shop/bandotaro/
- https://bandotaro.co.jp/shop/kazoku/
- https://bandotaro.co.jp/shop/katsutaro/
- https://bandotaro.co.jp/shop/aoi/
- https://bandotaro.co.jp/shop/murasakihanana/
- https://shop.bandotaro.co.jp/detail/1846/
- https://bandotaro.co.jp/shop/ikisu/
- https://shop.bandotaro.co.jp/detail/448/
- https://bandotaro.co.jp/news/5691/

## 出典・更新メモ（2026-11-23 ホテル系列の新規分野追加）

高級・シティ・宿泊特化型・旅館の系列を対象に、国内主要18グループ（110ブランド）と国際ホテルブランドの本部5グループ（51ブランド）、**計23グループ・161ブランド**を追加。正本合計は216グループ・1410ブランド。`public/index.html` に**「ホテル・旅館」フィルター**を追加し、サイト説明・検索例にもホテルを反映した。ブランド単位を原則とし、同じ屋号の東京・大阪などは個別ブランド数に水増しせず別名検索へ。東京ステーションホテル／奈良ホテルなど独立名の施設は個別登録。今後、ホテルについては所有法人・国内運営法人・グローバルブランド本部・FC/MC・アライアンスの違いを明示して検証する。

**誤認しやすい関係**：ホテルオークラ／日航／JALシティはオークラ・ニッコーのホテル網で、JALの文字があっても全施設を航空会社が直営しているわけではない。『ロイヤルパークホテル』は三菱地所系、『リーガロイヤルホテル』は株式会社ロイヤルホテル系。『ワシントンホテル』（新宿など）は藤田観光のWHG、対して『ワシントンホテルプラザ』『ワシントンR&Bホテル』はワシントンホテル株式会社。帝国ホテルは三井不動産が2026年9月末現在33.20%を保有する上場会社で、三井ガーデンホテルの直接運営会社とは異なる。IHG加盟のリーガロイヤル大阪や、マリオット・オートグラフ加盟のメズム東京／大阪ステーションホテルなどは、国際ホテルブランド加盟と日本国内の実運営法人を別の関係として注記。ホテル予約プログラムへの参加・ブランド契約を100%子会社化と誤認しない。

**登録対象外**：閉館済みホテル・未来の開業予定物件を現役として数えない。国際ホテルブランドには2026年現在日本国内に未展開のものも含まれるが、今回の国際グループはブランド保有・運営ネットワークの確認が目的で、日本国内の全施設一覧ではない。単一ホテル内の客室棟・宿泊フロア、単なる宿泊プラン、飲食テナントはホテルブランド数に加算しない。サイトの既存飲食・小売データは変更しない。

- https://www.imperialhotel.co.jp/company/overview
- https://www.imperialhotel.co.jp/financial/stock
- https://www.newotani.co.jp/group/company/profile/
- https://www.newotani.co.jp/group/noc/
- https://okura.com/ja/our-brands/
- https://www.seibuprince.com/ja/brands
- https://www.tokyuhotels.co.jp/hotel/index.html
- https://www.tokyuhotels.co.jp/company/corporate/index.html
- https://www.royalparkhotels.co.jp/brand/
- https://www.mitsuifudosan-hotelmanagement.com/brand/
- https://www.hankyu-hotel.com/company/outline
- https://www.jre-hotels.jp/hotels/
- https://www.jreast.co.jp/life_service/hotel/
- https://jrwest-hotels.jp/company/
- https://www.westjr.co.jp/life/hotel/
- https://hoshinoresorts.com/jp/brands/
- https://www.rihga.co.jp/group_list
- https://corp.rihga.co.jp/company/hotels-list/
- https://www.fujita-kanko.co.jp/corporate/business.html
- https://whg-hotels.jp/
- https://www.keioplaza.co.jp/chain/
- https://sotetsu-hotels.com/
- https://www.hotelmonterey.co.jp/profile/
- https://iconia.co.jp/brands/
- https://www.washingtonhotel.co.jp/corporation/business/
- https://www.marriott.com/ja/brands.mi
- https://www.hilton.com/en/brands/
- https://www.ihg.com/content/us/en/about/brands
- https://www.hyatt.com/promo/hotels-in-japan
- https://group.accor.com/en/brands-and-experiences/our-hotel-brands

## 出典・更新メモ（2026-11-23 マロウドイン・ホテルマロウド／東都自動車グループ）

利用者が指定した『マロウドイン』を追加。ホテルマロウドチェーンは東都自動車グループのホテル事業。東都観光企業総轄本社等のグループ事業会社による運営と、タクシー・観光バス等の同系列を公式会社概要・沿革で確認。2026年11月23日時点の公式ホテル一覧はビジネス5館（赤坂・東京［東府中］・八王子・大宮・飯能）、シティ2館（成田・筑波）、リゾート2館（軽井沢・箱根）の9施設。屋号では『マロウドイン』『ホテルマロウド』『マロウドインターナショナルホテル成田』の3ブランドとし、9館の個別名称は検索別名に収録してブランド件数を水増ししない。マロウドイン熊谷は2025年6月1日に営業終了しており、現役施設・検索別名から除外。閉館歴のみグループ説明と沿革に保存。ホテル内レストランはホテル事業の別企業グループとして新規登録せず、東都自動車のゴルフ・自動車教習所・バス事業もホテル業種として混在させない。今回の更新後は217グループ・1413ブランド。

- https://www.marroad.jp/
- https://www.toto-motors.co.jp/about/profile.htm
- https://www.toto-motors.co.jp/about/history.htm
- https://www.marroad.jp/kumagaya/
- https://www.toto-motors.co.jp/about/

## 出典・更新メモ（2026-12-01 築地銀だこ・ホットランドホールディングス）

『築地銀だこ』を中核とする株式会社ホットランドホールディングスを新規1グループ・28ブランド登録。2025年4月1日の持株会社移行に伴う主要事業会社（ホットランド東日本・西日本、オールウェイズ、ホットランドネクステージ、ファンインターナショナル、ショウエイ等）を確認し、たい焼『銀のあん』、日本国内の『コールド・ストーン・クリーマリー』、定食『野郎めし』、とんかつ『よし平』、おでん屋たけし、焼肉の昇家・李昇、大釜屋、天ぷらからり、銀だこ酒場、東京油組総本店などを掲載。『東京油組総本店』は2019年8月から株式会社サッポロ実業とのマスターフランチャイズ契約により事業展開しているため、全国の全店舗やブランド本部をホットランドが直接所有するとの意味ではない。『しんぱち食堂』は既にすかいらーく系列で登録済みであり、ホットランド側関連の『とんかつ しんぱち』等と混同しない。コールドストーンは国内事業の系列を示し、海外の商標本部を所有するという意味ではない。水沼ヴィレッジは温泉・サウナ・コテージを含む複合施設のため飲食店数に含めず、グループ説明に記載。焼きそばや冷凍たこ焼の商品名は店舗ブランドとして水増ししない。登録後、グループID・ブランド名の重複、ブランド所属ID、出典URL等の基本整合性を確認し不備なし。GitHubデータ総数は218グループ・1441ブランド。Cloudflareへの実際の反映は別途確認が必要。

- https://hotland.co.jp/brand/
- https://hotland.co.jp/company/profile/
- https://hotland.co.jp/recruit/newgraduate/about/
- https://ir.hotland.co.jp/policy/business/
- https://ir.hotland.co.jp/policy/message/
- https://edinetdb.jp/company/E30898/text?fy=2025

## 出典・更新メモ（2026-12-01 野郎めしと野郎ラーメンの区別）

ユーザーの指摘で名称が似た『野郎めし』『野郎ラーメン』の系列を再検証。定食業態『野郎めし』はホットランドホールディングス傘下の株式会社ホットランドネクステージが2021年11月に創業した屋号であり、既に登録済み。『野郎ラーメン』は旧株式会社フードリヴァンプのブランドで、2025年10月にコロワイドダイニングが一部の直営運営事業と国内FC事業を譲受、2026年5月にコロワイドグループの株式会社YRラーメンを設立、同年6月に『野郎ラーメン』『鶏蕎麦十番ICHIKORO』などの直営運営・国内FC事業を同社に移管した。2026年10月1日のコロワイドグループ公式PRでもYRラーメンの運営を明記。野郎ラーメンと鶏蕎麦十番ICHIKOROの2ブランドを既存のコロワイドグループへ追加し、コロワイドグループ説明・沿革を更新。計218グループ・1443ブランド。『野郎めし』（銀だこ系列）と『野郎ラーメン』（牛角・大戸屋系列）は、関係を確認できる共通親会社がなく別系列である。語感が似ることだけでは同一運営とは扱わない。コロワイドの譲受は国内の一部運営・FC事業についてのため、フードリヴァンプの過去の全海外事業・全ブランドをコロワイドが自動承継したとは扱わない。

- https://hotland-nextage.co.jp/
- https://hotland.co.jp/brand/yaroumeshi/
- https://www.colowide.co.jp/history/
- https://digitalpr.jp/r_detail.php?release_id=144821
- https://www.colowide.co.jp/ir/stock_info/stockholder/
- https://www.colowide.co.jp/gs/search_area_results.php?prefecture=%E6%9D%B1%E4%BA%AC
- https://fr-h.co.jp/franchise


## 出典・更新メモ（2026-12-01 ホテル追加）

新規6グループ・12ブランドを追加（マンダリン オリエンタル、フォーシーズンズ、東横INN、アパグループ、スーパーホテル、カンデオホテルズ）。藤田観光・椿山荘は既存登録を活用し、2012年末のフォーシーズンズとの提携終了・2013年1月1日改称を追記。アパのイシン・ホテルズおよびエンホテルズ＆リゾーツとの資本関係を反映。WBFの一部施設の12月4日以降の改称予定は説明のみに留め、WBF全体をアパ傘下とは扱わない。個別館は検索別名に集約。計224グループ・1455ブランド。

- https://www.mandarinoriental.com/ja/our-company
- https://www.investegate.co.uk/announcement/rns/jardine-matheson-holdings-ltd-singapore-reg---jar/completion-of-acquisition-by-jardine-strategic/9366095
- https://press.fourseasons.com/news-releases/2026/strategic-growth-and-expansion/
- https://www.fourseasons.com/jp/japan/
- https://digitalpr.jp/amp/726/
- https://www.toyoko-inn.co.jp/company/
- https://www.apa.co.jp/company
- https://www.apahotel.com/news/detail/38202/
- https://www.enhotels.co.jp/hotel/
- https://www.theb-hotels.com/information/theb-news20261124
- https://www.superhotel.co.jp/kaisya_r/company/summary.html
- https://www.superhotel.co.jp/s_hotels/hotels.html
- https://www.candeohotels.com/ja/aboutus/


## 出典・更新メモ（2026-12-01 国内ホテル追加・星野と星乃の区別）

共立メンテナンス、ルートイン、グリーンズ、リブマックスの4グループと、既存ロイヤルHD・大和ハウスのホテル事業を計28ブランド追加。コンフォート等の国内展開会社と米国のブランド元を区別。星野リゾートと星乃珈琲店は別系列である旨を両グループに追記。星野リゾート・ヒルトン・ハイアット・アコーは既登録につき重複追加なし。計228グループ・1483ブランド。

- https://www.kyoritsugroup.co.jp/kyomo/list/detail.html?pdid=373
- https://www.kyoritsugroup.co.jp/company/history/
- https://www.route-inn.co.jp/brand/
- https://www.route-inn.co.jp/company/about/
- https://www.kk-greens.jp/business/brands/
- https://www.choice-hotels.jp/hotelbrand/
- https://www.royal-holdings.co.jp/co/group/brand/
- https://richmondhotel.jp/
- https://www.dh-realty.co.jp/hotel/
- https://daiwaroynet.co.jp/profile/
- https://www.livemax.co.jp/shop/hotel_resort/
- https://www.hotel-livemax.com/premium/
- https://www.hotel-livemax.com/budget/
- https://www.livemax-resort.com/
- https://hoshinoresorts.com/jp/brands/
- https://www.dnh.co.jp/company/brand/


## 出典・更新メモ（2026-12-02 テンランド・テイクユー）

汐留シティセンターの公式案内とテンランドの店舗一覧により、罪なたらすぱ・麺屋武一・barchettaの複合店舗を確認。麺屋武一のブランド元テイクユーと個別店舗の運営会社テンランドを別グループとして検索可能にした。罪なたらすぱの2020年の開業発表はYクリエイトだが、ブランド権利移転時期・契約詳細は未確認。葛西の罪なたらすぱは閉店情報があるため現役店舗の検索別名に含めない。2グループ・7登録件追加、計230グループ・1490件（ブランドと運営関係の区別のため、麺屋武一は2件）。

- https://www.ten-land.com/restaurant
- https://www.ten-land.com/company
- https://www.shiodome-cc.com/shopguide/detail/?cd=000016
- https://noukou-torisoba.com/
- https://ramenpro.com/
- https://www.infomart.co.jp/case/0239.html
- https://www.dreamnews.jp/press/0000225282/
- https://tabelog.com/tokyo/A1313/A131305/13264855/


## 出典・更新メモ（2026-12-02 利久）

株式会社利久の公式沿革・店舗案内および各事業公式情報に基づき1グループ・11件を追加。田所商店・但馬屋は利久の運営店舗に限り、全国の同名チェーンを傘下としない。既存のトライ・インターナショナルにも運営元との区別を追記。計231グループ・1501登録件。

- https://corp.rikyu-gyutan.co.jp/shop/
- https://corp.rikyu-gyutan.co.jp/message/history/
- https://corp.rikyu-gyutan.co.jp/craftbeer/
- https://corp.rikyu-gyutan.co.jp/information/20260407_2448/
- https://corp.rikyu-gyutan.co.jp/shop/brand/misoya/
- https://corp.rikyu-gyutan.co.jp/shop/brand/tajimaya/
- https://www.rikyu-gyutan.co.jp/location.html
- https://vwp034299.kagoyacloud.com/
- https://try-international.co.jp/about/


## UI改善メモ（2026-12-02 第2世代トップ）

231グループ・1501登録件時点で、初期全件描画を廃止。トップは検索・業種入口・企業一覧・読み物導線に特化。public/app-v2.jsで企業IDマップ、グループ別ブランド索引、正規化済み検索語を初回生成。検索結果20件ずつ、企業一覧30社ずつ追加描画。企業詳細は ?group=ID、業種別一覧は ?view=groups&category=業種、従来の ?q=検索語 は維持。検索結果から企業詳細へ、対象企業詳細から既存の読み物へ遷移できる。読み物一覧は /guide/ に分離。data.jsonは変更なし（引き続き唯一の正本、初回一括取得）。旧app.jsは切戻し用に残す。既存CSSへの追記は原則catalog-v2スコープ。構文・模擬DOMで初期描画ゼロ、件数、ページ追加、業種、検索、ゼロ件、クリア、企業詳細、従来URLを確認。実ブラウザの速度・表示、本番デプロイは未計測・未確認。今後データ転送量が問題となれば検索索引と詳細データの分離を検討する。


## 出典・更新メモ（2026-12-02 JR東日本クロスステーション）

公式会社概要・ブランド一覧・沿革資料から1グループ30件を追加。JR東日本100％出資、2021年4社統合。BECK'Sは1995年大宮駅開業。2023年11月終了のBecker'sは年表にのみ記載。Penstaはカフェと物販を分ける。他社ブランドの加盟・提携運営店舗は今回登録対象外、商業施設自体も既存業種分類に適切な区分がないため概要記載のみ。既存JR東日本ホテルズとは同じ親会社・別運営系列。公式掲載は個別店の直営を保証しない。計232グループ1531登録件。

- https://www.jr-cross.co.jp/corp/
- https://www.jr-cross.co.jp/shop/
- https://foods.jr-cross.co.jp/topics/archives/1-361.html
- https://prtimes.jp/main/html/rd/p/000000868.000082978.html
- https://news.kotsu.co.jp/Contents/20231110/0744c518-1558-4e09-a47f-15ccec8e8497?fd=10&fm=11&fo=BODY&fy=2023&mlc=20&page=1&s=%E4%BA%A4%E9%80%9A&si=20&td=10&tm=11&ty=2023


## 出典・更新メモ（2026-12-02 JR東日本クロスステーション追加）

公式ブランド紹介および東京駅店舗情報からトレインレストラン日本食堂・東京駅の飲食ブランド等13件を追加。既存STATION RESTAURANT THE CENTRAL、駅弁屋、駅弁屋祭の検索別名・出典を補足。格之進・羽田市場・Zopf等の他社ブランド関連は公式掲載の対象店舗に限定し、ブランド全体の資本関係とは区別する。商業施設の全テナントを系列とみなさない。232グループ1544登録件。鉄道他社への一括拡張は未実施。

- https://www.jr-cross.co.jp/shop/index.html
- https://www.jr-cross.co.jp/cr/jre-point.html
- https://shop.jr-cross.co.jp/eki/spot/detail?code=f13542
- https://shop.jr-cross.co.jp/eki/spot/detail?code=f15600
- https://shop.jr-cross.co.jp/eki/spot/detail?code=f2622
- https://shop.jr-cross.co.jp/eki/spot/detail?code=f13548
- https://shop.jr-cross.co.jp/eki/spot/detail?code=f10231


## 出典・更新メモ（2026-12-05 赤門・凱旋門）

千葉の株式会社赤門と2006年に独立した埼玉の株式会社凱旋門を別運営グループとして登録し、双方の歴史的関係を概要に明記。現在の株式保有関係は未確認。千葉の赤門・凱旋門・凱旋門奥の院と埼玉の凱旋門の計4件を追加。千葉の店舗一覧では赤門12、凱旋門系6（奥の院含む）。会社概要の赤門11店という表記との差は店舗一覧を優先。埼玉は4店。234グループ1548登録件。

- https://akamon.co.jp/company/
- https://akamon.co.jp/company/message/
- https://akamon.co.jp/recruit/company/history/
- https://akamon.co.jp/shopinfo/
- https://www.gaisenmon.com/company.html
- https://www.gaisenmon.com/shoplist.html


## 出典・更新メモ（2026-12-06 グルメ杵屋）

グルメ杵屋1グループ・44件追加。公式ブランド一覧、ゆきむら壱番亭の店舗・業態一覧、親会社沿革を参照。ティーヌンは提携先のブランド使用と明記されているため対象運営店舗に限定。壱番亭は重複登録せず、運営会社を注記。水間鉄道・機内食・大阪木津市場等はグループ概要に記載し、鉄道等の一括拡張は行わない。12/15開業予定の呑んで韓は現役ブランド登録を保留。235グループ1592件。

- https://www.gourmet-kineya-hd.co.jp/company/
- https://gourmet-kineya.co.jp/brands/
- https://gourmet-kineya.co.jp/brands/tinun/
- https://yukimura-g.co.jp/page2_158.html
- https://www.yukimura-g.co.jp/page2_10.html
- https://www.mintetsu.or.jp/corporates/local/mizuma.html
- https://www.city.kaizuka.lg.jp/kakuka/gikaijimu/gikai/menu/jouhou_koukai/shigikai_dayori/sigikaidayori_backnumber/h26shigikaidayori/shigikaidayori91gou/shigikaidayori91gou_p2_3.html

### 『看板の向こう側』候補メモ（未着手・順序未定）

- 赤門・凱旋門：2026-12-17、第08回として記事化済み（[記事](https://groups.hampemtarutaru.com/guide/akamon-gaisenmon.html)）。
- グルメ杵屋・水間鉄道：2026-12-13、第07回として記事化済み（[記事](https://groups.hampemtarutaru.com/guide/kineya-mizuma.html)）。


## 出典・更新メモ（2026-12-06 サッポロライオン）

サッポロライオンと北海道サッポロライオン・新星苑・ハンエイの飲食ブランド32件を1グループとして追加。大阪王と大阪王将は別企業。銀座七丁目・新宿のライオンは同一ブランドの別名に含め、店舗数で水増ししない。2026年10月27日開業のBEER AJITO・YEBISU BEER HALL TOKYOを収録。12月9日先行開業予定のGrand Dining LION -GINZA-は未登録。飲料製造・施設一般は対象外。236グループ1624件。

- https://www.ginzalion.jp/company/about/
- https://www.ginzalion.jp/company/history/
- https://www.ginzalion.jp/shop/brand/list.html
- https://hokkaido-sapporolion.jp/brandlist.html
- https://sapporo-bier-garten.jp/company/
- https://osakaou.net/about/
- https://www.sapporobreweries.com/newsroom/release/detail/20260918000050.html
- https://www.sapporobreweries.com/stories/detail/20261130151300.html
- https://www.ginzalion.jp/grand-dining-lion-ginza/

読み物候補（未着手）：銀座ライオン――1899年のビヤホール誕生、1934年の建物、戦時の接収と1952年の一般営業再開、2022年文化財登録と2026年の新業態。公式沿革を起点に検証。


### 『看板の向こう側』候補追加（2026-12-06・未着手）

- 日本食堂――食堂車の文化はどこへ受け継がれたのか。創業者から候補化の依頼あり。日本食堂の成立、食堂車の盛衰、後継会社の再編と現在の駅ナカ・鉄道をテーマとする飲食事業への継承を、公開一次資料から検証する。個人的な勤務経験・勤務先情報は記事に使用しない。執筆順・公開時期は未定。


## 出典・更新メモ（2026-12-06 菓子系3グループ）

既存のロッテ・山崎製パン・シャトレーゼ等との重複を確認し、クリスピー・クリーム・ドーナツ日本事業1件、源吉兆庵8件、たねや7件を追加。クリスピー・クリームは2026年3月のユニゾン投資、10月の法人合併（旧5011001136422、存続6010001261130）を区別。源吉兆庵は2026年4月の製造会社改称と販売会社を区別し、未確認の個別運営法人は断定しない。源吉兆庵の全ブランド網羅は未確認。ラ コリーナは複合拠点のため別ブランドに数えない。239グループ1640件。

- https://krispykreme.jp/companyprofile/
- https://krispykreme.jp/pr/pr170331.html
- https://krispykreme.jp/pr/pr201208.html
- https://www.unisoncap.com/jp/investments/
- https://info.gbiz.go.jp/hojin/ichiran?hojinBango=5011001136422
- https://catr.jp/companies/3090a/320149
- https://www.kitchoan.co.jp/about/history/
- https://www.kitchoan.co.jp/seminar02/
- https://www.kitchoan.co.jp/shops/kminamoto/
- https://www.keihan.co.jp/corporate/info/release/assets/250226_keihan-dept.pdf
- https://taneya.jp/company/outline/
- https://taneya.jp/company/history_taneya/
- https://clubharie.jp/brandlist/

読み物候補（未着手）：たねや・クラブハリエ――種子商から和菓子舗へ、建築家ヴォーリズとの交流から洋菓子へ。公式沿革とブランド紹介を起点に検証する。

## 出典・更新メモ（2026-12-09 プロントコーポレーション）

PRONTO、Di PUNTO、È PRONTO、和カフェ Tsumugi、エビノスパゲッティの5ブランドを追加。プロントコーポレーションは1988年にサントリーとUCCの共同出資で設立。2025年4月1日付の開示では出資比率は65%・35%。サントリーグループに属するが、今回は共同出資関係を明記したプロント事業単位で登録。キッサカバはPRONTOの夜業態として検索別名に含め、別ブランドに数えない。読み物第03回：『昼はコーヒー、夜はお酒。――サントリーとUCCが生んだPRONTO』。

- https://www.pronto.co.jp/company/info/outline.html
- https://www.pronto.co.jp/company/info/history.html
- https://www.pronto.co.jp/company/brand/
- https://www.suntory.co.jp/company/group/service.html
- https://www.jfa-fc.or.jp/fc-g-misc/pdf/128-1.pdf
- https://pronto-saiyo.jp/-/top/new-graduates/our-business/

### 看板の向こう側 第03回（2026-12-09）

- [昼はコーヒー、夜はお酒。――サントリーとUCCが生んだPRONTO](https://groups.hampemtarutaru.com/guide/pronto.html)
- https://news.nissyoku.co.jp/restaurant/grs-7-0027
- https://web-repo.jp/articles/1705

## 出典・更新メモ（2026-12-09 魚べい・元気寿司）

Genki Global Dining Concepts（旧元気寿司、神明HD子会社）を1グループ・7ブランド／業態追加。魚べい、元気寿司、千両、大阪焼肉 うま勝、京都千両、GINZA SEN-RYO、GENKI SUSHI×魚べい。現行の公式事業紹介とコンセプトストア発表に基づく。うな釜はなんばCITY店の閉店を確認、現行営業未確認のため登録保留。銚子丸は既登録の7業態を確認、変更なし。読み物候補：『回転寿司はなぜ回転をやめたのか。――元禄寿司から魚べいへ』。

- https://www.genki-gdc.co.jp/company/outline/
- https://www.genki-gdc.co.jp/company/brand/
- https://www.genki-gdc.co.jp/ir/data/
- https://www.genki-gdc.co.jp/news/983/
- https://www.shinmei-holdings.co.jp/company/group-genki.html
- https://edinetdb.jp/company/E03176/text
- https://nambacity.com/new/27

## 出典・更新メモ（2026-12-09 もちもちの木・くりの木・天一・天下一品）

4グループ・6ブランド／施設を追加。もちもちの木とくりの木は別法人。もちもちの木出身者が独立したとの地域記事・専門ブログがあるが、一次資料で独立経緯や現在の資本関係は確認できないため、別グループとし概要に限定して系譜を記載。銀座天一と天下一品は別企業で、検索用別名「天一」は双方に設定。天一美術館、歴史上の天一山・天一deuxは今回の現行店舗ブランド登録から除外。天下一品の温浴施設あがりゃんせ・宿泊施設ことゆうはグループ運営を公式確認、個別の運営法人名は未確認。

読み物候補：『天ぷら屋はなぜ美術館をつくったのか。――銀座天一と文化人の交流』／『屋台から温泉へ。――天下一品のこってりな企業史』。

- https://mochimochinoki.com/shop.html
- https://mochimochinoki.com/top.html
- https://mochimochinoki.jp/-/top/index.html
- https://en-gage.net/outlook_saiyo179/
- https://chocotabi-saitama.jp/gourmet/64236/
- https://miyahara-kitaku.com/kurinoki-stellar-town/ （独立に関する二次情報）
- https://ikemen3.blog.jp/archives/1009294950.html （独立に関する二次情報）
- https://tenichi.co.jp/about/
- https://tenichi.co.jp/history/
- https://tenichi.co.jp/shop/
- https://www.tenkaippin.co.jp/company/
- https://www.tenkaippin.co.jp/commitment/
- https://www.agaryanse.co.jp/company
- https://www.agaryanse.co.jp/kotoyu

## 出典・更新メモ（2026-12-09 プレナス・ハークスレイHD）

2グループ・6ブランドを追加。プレナスのほっともっと、やよい軒、MKレストラン、KAYAVA.、海外新ブランドSATSUKI、ハークスレイHDのほっかほっか亭。2008年5月15日の分裂は歴史上のFC契約離脱とし、現在の資本系列とは区別。2026年7月のハークスレイHD改称を反映。SATSUKIはフィリピンでの新業態として登録、現地法人未確認。稲葉ピーナツ等の食品商品は店舗ブランド数に含めない。味工房スイセンは2026年8月にTKPへ残余株式譲渡済み。

読み物第04回：『一夜にして二千店の看板が変わった日。――ほっかほっか亭とほっともっとの分裂』。未着手候補：『明治の西洋料理店から、現代の定食屋へ。――やよい軒の名前の物語』。分裂記事では商標権訴訟とFC契約をめぐる損害賠償訴訟を区別し、双方の資料と判決を確認する。

- https://www.plenus.co.jp/company/history.html
- https://www.plenus.co.jp/company/roots.html
- https://www.plenus.co.jp/brand/
- https://www.plenus.co.jp/brand/kayava.html
- https://www.plenus.co.jp/brand/satsuki.html
- https://www.plenus.co.jp/new/
- https://www.hurxley.co.jp/company/history/
- https://www.hurxley.co.jp/company/group/
- https://www.hokkahokka-tei.jp/50th
- https://hakata.keizai.biz/headline/65/
- https://www.j-cast.com/2008/05/14020134.html
- https://www.plenus.co.jp/files/meeting/00000011_pdffile.pdf （2014年事業報告、本文抽出確認・ページ画像取得不可）

## 出典・更新メモ（2026-12-09 上野精養軒）

1グループ・7ブランド／業態追加。上野精養軒（本店洋食、銀座・浅草等）、本店グリル、レストラン ミューズ、レストラン サロン、カフェ アート、レストラン ムーセイオン、くじらカフェ。地域別店舗は重複計上しない。グリルフクシマ、カフェラン ランドーレは旧称等の検索補助として扱う。2023年非公開化時の残存株主4者を記載し、現在の持株比率・親会社関係は未確認として精養軒単独の項目にする。食堂車は歴史上の事業であり現行ブランドに含めない。

読み物候補：『開業の日に店が焼けた。――上野精養軒と日本の洋食150年』。岩倉具視の支援、食堂車、震災時の仮診療所、根津財閥の再生支援、コロナ禍・非公開化を掘る。やよい軒および日本食堂の読み物候補とも歴史上の接点あり。現代の資本系列とは区別。

- https://www.seiyoken.co.jp/company.html
- https://www.seiyoken.co.jp/c/?post_type=shop
- https://www.seiyoken.co.jp/c/150th-message
- https://t-navi.city.taito.lg.jp/features/30
- https://www.jpx.co.jp/news/1023/20230427-11.html
- https://www2.jpx.co.jp/disc/97340/140120230309528037.pdf （2023年3月10日開示、1–2ページ画像確認）
- https://www.plenus.co.jp/kome-academy/roots/spread.html/1000

## 出典・更新メモ（2026-12-09 フォーシーズ・ジョエル・ロブション）

1グループ・40ブランド／業態追加。公式ブランド一覧および採用情報から国内の主要飲食業態を抜粋。ロブションの日本事業、ピザーラ、柿家すし、クア・アイナ、串かつでんがな、TO THE HERBS、宮武讃岐うどん、ソバキチ、寅福、銀座天あさ、天青等。ロブションの世界のブランド所有権・各国運営法人と日本の店舗事業は区別。ソニー・クリエイティブプロダクツとのライセンス事業上の関係は親子会社関係ではない。宮武讃岐製麺所との提携は資本関係と区別。地域別店舗、婚礼・ケータリング事業、衛生用品JAMES MARTINは今回の飲食店舗ブランド集計に含めない。個別のFC・グループ内運営法人は未確認の場合あり。全業態の網羅ではない。

読み物候補：『E.T.から三つ星へ。――ピザーラとジョエル・ロブションをつなぐ物語』。映画E.T.の宅配ピザ、ゴジラ由来の屋号、レンタルビデオ店から宅配ピザへ、2003年ロブションとの共同事業を軸に、両者の出会いの経緯は追加取材資料を確認する。

- https://www.four-seeds.co.jp/corporate/
- https://www.four-seeds.co.jp/brand/index.html
- https://www.four-seeds.co.jp/brand/pizzala
- https://www.four-seeds.co.jp/brand/robuchon
- https://job.persona-ats.com/ja/four-seeds
- https://prtimes.jp/main/html/rd/p/000000317.000002646.html
- https://www.sme.co.jp/company/groupcompanies/scp/
- https://locationjapan.net/interview/robuchonasano/

## 出典・更新メモ（2026-12-09 ドーナツ・駅ナカジュース）

3グループ・10ブランド追加。ビッグクリエイト3業態、青木フルーツ6業態、京阪グループの株式会社カフェのジューサーバー。鳥〇食堂×タニタカフェは協業であって資本関係ではない。青木フルーツのViccaは既存店舗で販売する商品ブランドのため店舗数に含めない。ハニーズバーはJR東日本クロスステーションの概要・沿革に追加し、国内全店閉店済みにつき現役ブランド数には含めない。営業開始年はJR公式発表の2007年を採用。ジューサーバー1号店の場所は報道間に相違があるため断定しない。2026年3月の取材では京橋店閉店後も新大阪・ひらかたパークの店舗が残るが、12月現在の個別営業状況は未確認。

読み物候補：『駅からジューススタンドが消えた日。――ジューサーバーとハニーズバー』／『大正のバナナ問屋から、果汁工房果琳へ。――青木フルーツの100年』。

- https://jack-donuts.jp/company.html
- https://bigcreate.recruitment.jp/message/
- https://www.torisaku.co.jp/company
- https://prtimes.jp/main/html/rd/p/000000071.000152670.html
- https://aokifruit.jp/company/outline/
- https://aokifruit.jp/company/history/
- https://aokifruit.jp/business/
- https://k-karin.jp/shop/
- https://prtimes.jp/main/html/rd/p/000000022.000082978.html
- https://www.j-cast.com/2023/08/18467220.html?p=all
- https://travel.watch.impress.co.jp/docs/news/1526514.html
- https://www.watch.impress.co.jp/docs/topic/2095326.html
- https://www.keihan.co.jp/corporate/company/group.html
- https://www.cafeco-foods.com/info/juicerbar_arigatou
- https://www.daily.co.jp/leisure/kansai/2026/03/16/0020131640.shtml

## 出典・更新メモ（2026-12-09 新宿高野・千疋屋三系統）

4グループ・14ブランド／業態を追加。新宿高野とタカノフルーツパーラーは同一事業グループの別法人。千疋屋総本店・京橋千疋屋・銀座千疋屋は暖簾分けの歴史を共有するが、現在の親子会社関係とは区別し別グループとした。銀座千疋屋HDにパティスリー銀座千疋屋と花園万頭を収録。2018年に新法人が旧花園万頭の事業を承継したことを明記。地域別店舗は重複計上しない。果物販売と飲食パーラーは業態別に登録。製造専業のフレンズファクトリー・白鳥製パンは店舗ブランド数に含めない。上位資本関係は確認範囲に限定。

読み物候補：『槍術の先生が果物屋を始めた。――越谷から江戸へ、三つの千疋屋の物語』／『新宿駅と同い年の果物屋。――新宿高野とフルーツパーラーの100年』／『果物屋が和菓子の暖簾を守った。――銀座千疋屋と花園万頭』。

- https://takano.jp/takano/company/profile/
- https://takano.jp/takano/company/history/
- https://takano.jp/parlour/event/9916/
- https://takano.jp/takano/shop/shopcat/parlour/
- https://www.sembikiya.co.jp/touch-2
- https://www.sembikiya.co.jp/company-profile
- https://www.sembikiya.co.jp/shop-list
- https://www.senbikiya.co.jp/sp/company/index.html
- https://www.senbikiya.co.jp/biwawa.html
- https://ginza-sembikiya.jp/f/history
- https://ginza-sembikiya.jp/f/brand
- https://www.ginza-sembikiya-hd.co.jp/company.html
- https://pa.ginza-sembikiya.com/company.html
- https://www.tokyo-hanaman.co.jp/f/company
- https://www.tsr-net.co.jp/data/detail/1189157_1527.html

## 出典・更新メモ（2026-12-09 椿屋珈琲・藤田田・トイザらス）

東和フードサービス1グループ・13業態を追加。東和ジェイズグループの東和産業とは1999年の外食分社化に由来する関係があり、直接の親子関係は断定しない。PRONTOのFC4店舗（2026年4月末）は本部ブランドと重複登録しない。日本マクドナルドの創業時の藤田商店との折半出資、1989年の日本トイザらス設立を沿革に追記。藤田観光とは別系統。旧日本トイザらスは2026年10月1日に民事再生申立、10月30日にPPIH完全子会社が事業を譲受。11月2日のPPIH公式発表で154店舗の承継を確認し、トイザらス・ベビーザらスを既存PPIHグループに追加（旧法人の株式取得ではない）。合計1グループ・15業態増。娯楽事業の詳細登録は今回の対象外。

読み物候補：『大正ロマンは平成生まれ。――椿屋珈琲と東和フードサービス』／『ハンバーガーとおもちゃを日本へ。――藤田田と藤田商店の物語』。

- https://www.towafood-net.co.jp/company/history/
- https://www.towafood-net.co.jp/
- https://edinetdb.jp/company/E03436/text?fy=2026
- https://www.towa-js.co.jp/
- https://www.fujitashouten.net/history/
- https://www.mcd-holdings.co.jp/company/history/index.html
- https://www.fujita-kanko.co.jp/corporate/history.html
- https://www.tdb.co.jp/report/bankruptcy/flash/5265/
- https://ppih.co.jp/news/pdf/news_261102_1000.pdf （2026年11月2日、1ページ目画像確認）
- https://netshop.impress.co.jp/n/2026/10/02/16816

## 運営方針追記（2026-12-10）

専用スレッドで自由勤務。創業者の店名・読み物リクエストに都度対応し、担当班からの自主的な調査・登録・題材提案も歓迎。件数・更新頻度のノルマなし。会話・実行可能な勤務中の自主提案として扱い、会話外での自動実行を意味しない。

### 看板の向こう側 第04回（2026-12-10）

- [一夜にして二千店の看板が変わった日。――ほっかほっか亭とほっともっとの分裂](https://groups.hampemtarutaru.com/guide/hotto-motto.html)
- 商標事件は判決本文確認・画像取得不可、契約事件は判例解説と2014年4月1日プレナス開示資料（画像確認済み）。両事件を区別。
- https://www.hokkahokka-tei.jp/50th
- https://www.plenus.co.jp/company/history.html
- https://www.hurxley.co.jp/company/history/
- https://hakata.keizai.biz/headline/65/
- https://toyokeizai.net/articles/-/37?display=b
- https://www.courts.go.jp/app/files/hanrei_jp/343/036343_hanrei.pdf
- https://www.thomsonreuters.co.jp/ja/westlaw-japan/column-law/2014/140519/
- https://f.irbank.net/pdf/20140401/140120140401031800.pdf

## 出典・更新メモ（2026-12-11 南京亭・東京亭）

新日本産業株式会社を1グループ、南京亭・東京亭・華はなぎゅうを3ブランド追加。公式会社紹介で同一運営法人を確認。上位資本関係は未確認のため断定しない。中華12店舗は公式会社紹介と店舗一覧の個別掲載数に基づく（店舗一覧冒頭には11店舗の表記も残る）。地域別店舗は別ブランドに数えない。1980年の建築士事務所設立、1981年の東京亭開店、1984年の法人設立、1985年の南京亭1号店開店を沿革に記録。24時間3交代制、店内仕込み、社員寮の整備を公式採用資料で確認。出店範囲を限定する経営判断の理由は未確認。

読み物候補：『建築士事務所から24時間の町中華へ。――南京亭と東京亭の物語』。川越の社員寮竣工と開店の順序、職人育成と地域集中型展開の関係を掘り下げる。因果関係は追加資料がなければ考察として区別する。

- https://nankintei.com/news/profile/
- https://nankintei.com/company/profile/
- https://www.nankintei.com/shop/
- https://www.nankintei.com/company/jobinfo/

### 看板の向こう側 第05回（2026-12-11）

- [建築士事務所から24時間の町中華へ。――南京亭と東京亭の物語](https://groups.hampemtarutaru.com/guide/nankintei.html)
- 上記候補を記事化。2020年10月1日川越店開業の公式告知、会社沿革、採用資料、店舗一覧、ハローワーク求人、2023年12月16日のNHK番組放送告知を使用。創業・出店の動機は未確認。店舗一覧の南京亭10店・東京亭2店は個別掲載数による。採用資料の総数表記には焼肉店も含む記述があり不一致。

### 看板の向こう側 第06回（2026-12-12）

- [社歌がオリコン9位になった日。――西原商会とクレイジーケンバンドの世界](https://groups.hampemtarutaru.com/guide/nishihara-shokai.html)
- 姉妹企画『世界の内訳』からの持ち込み題材。西原商会・CKB・RHYMESTER公式資料、横浜中華街の横山剣本人インタビュー、レコード会社資料、デイリースポーツ、ブレーン公開部分を照合。2014年の原曲、2019年のラップ版依頼、2022年のリリースとチャート、サンライズのMV、2023年アルバム収録。歌詞転載なし。食品卸主体のため店舗ブランド登録数変更なし。個々の動機や収益効果を推測で断定しない。

## 出典・更新メモ（2026-12-13 富士そば・鉄道系駅そば）

3グループ・20ブランド／業態追加。ダイタングループ、京急、東京メトロを新設し、既存の小田急・東急・京王の百貨店系グループ項目を飲食事業まで拡張（ID維持）。JR東日本クロスステーションのいろり庵きらく、そばいちは既登録。富士そばは複数店舗管理法人で運営、個別の持株関係は未確認。小田急レストランシステムは12業態を登録し、箱根そばのFC店舗は本部直営と区別。オールライト箱根そばは量控えめ・価格を抑えた新業態。スターバックスの小田急ライセンス店舗、他社FC等は本部ブランドと重複登録しない。京王のC&Cは1968年京王ストア食堂部に始まる。2026年10月発表の鉄道系駅そば運営6社・183店舗の合同企画は協業であり資本関係ではない。鉄道会社の全業態調査・既存ホテル系グループの統合は今回は行わない。今後も駅そば等の具体的な店名から順次拡張。

読み物候補：『そば屋の看板の下で、会社同士が競争する。――富士そばの分社経営と作詞家の創業者』／『ライバル鉄道会社が、そばで手を組んだ。――関東の駅そば文化』／『駅のカレー屋から始まった飲食会社。――京王ストアとC&C』。

- https://www.fujisoba.co.jp/company/
- https://www.fujisoba.co.jp/shop/
- https://fujisoba.co.jp/company/president/
- https://fujisoba.co.jp/news/entry/entry002060.html
- https://www.odakyu-restaurant.jp/company/about.html
- https://www.odakyu-restaurant.jp/shop/
- https://www.odakyu-restaurant.jp/news/detail.html?dispmid=653&itemid=863
- https://www.tokyu-gf.com/companyprofile
- https://www.keikyu.co.jp/company/group/leisureservice_detail.html
- https://www.keikyu-royalfoods.co.jp/stores/ekimenya/
- https://www.metro-pro.jp/corporate/outline/
- https://www.res-keio.co.jp/about/index.html
- https://www.tokyu.co.jp/area/shibuya/article/arti-01M3X6MYEZ5Q8EXX5X87VSM04R/

### 看板の向こう側 第07回（2026-12-13）

- [うどん屋はなぜ鉄道会社を救ったのか。――グルメ杵屋と水間鉄道の物語](https://groups.hampemtarutaru.com/guide/kineya-mizuma.html)
- 12月6日の既存候補を記事化。創業者の米屋・米国視察・駅ビル出店、戦時中の貝塚への疎開と水間鉄道再建の動機、設備更新、開業100周年、2026年3月期運輸事業の損益を確認。PDF資料2点（2023年3月の会社資料2ページ目、2014年地域鉄道フォーラム記録5ページ）画像確認済み。申請当日報道の負債140億円と後年資料258億円の差異は注記。店舗登録数変更なし。

## 読み物の校閲・公開後監査方針（2026-12-13）

創業者と調査編集班の合意により、『看板の向こう側』は公開資料に基づくノンフィクションとして、執筆とは別工程の校閲および公開後の抜き取り監査を行う。面白さは題材と構成から生み出し、資料にない事実・会話・情景や因果関係を補わない。

### 公開前のダブルチェック

- 本文の主要な事実（年月日、数値、法人名、資本・契約関係、発言、動機、時系列）を原資料に戻って照合する。出典が実際に該当記述を支持するか、引用・要約の文脈が正しいかを確認する。
- 重要な記述は可能な限り独立した複数の資料で確認する。企業発表・当事者の説明・報道・筆者の考察を区別し、複数記事が同じ発表を転載しただけの場合は独立した裏付けとみなさない。
- 見出し・冒頭・結末を含め、過度な一般化、誇張、未確認の動機や因果関係、断定、不適切な表現を点検し、根拠に見合う表現へ修正する。確認できない重要事項は削除または留保する。
- 出典URL、確認日、資料の対象期間・範囲、資料間の相違を確認する。アクセス不能な資料を確認済みと扱わない。可能な範囲で本文の重要箇所に対応する出典を明確にする。
- 執筆と校閲は別工程として実施する。同じAIによる再確認は完全な独立監査ではないため、実際に独立した第三者が確認していない限りそのように表示しない。

### 公開後の監査・訂正

- 実行可能な勤務中に既存記事を適宜抜き取り、原資料との再照合を行う。古い記事、重要な数値・法律・経営者の動機を扱う記事、疑義や新資料が出た記事を優先する。
- 誤り、根拠不足、誤解を招く表現は必要に応じて修正・削除する。重要な訂正は記事に訂正日・訂正内容を明記し、READMEにも監査対象・確認範囲・結果・修正履歴を残す。公開後に変化した事実と当初からの誤りは区別する。
- 監査未実施の記事を監査済みと表示しない。確認できた範囲を明記し、正確性の完全保証はしない。
- 監査件数・頻度にノルマは設けない。会話外の自動実行は意味しない。創業者に毎回の裏取りを負わせず、担当班が精度向上に努める。

本方針の制定時点では既存7記事の全文監査は未実施。今後の公開前校閲・後日監査の基準とする。

### 看板の向こう側 第08回（2026-12-17）

- [常連客から届いた一通のはがき。――赤門と凱旋門の物語](https://groups.hampemtarutaru.com/guide/akamon-gaisenmon.html)
- 12月5日の候補を記事化。出典8件、各節に対応する参照リンクを設置。農林水産省表彰資料は5ページ目の画像を確認。創業年・凱旋門の初出店年・埼玉の開業年月と法人設立年月を区別。はがきの現物・日本初の独立検証・両社の資本関係は未確認と明記。600年は採用情報上の目標。
- 校閲記録：初稿コミット後、一覧導線追加前に資料と本文を再照合。端材利用開始年の断定を除き、はがきの逸話の帰属および長期目標の解釈を明確化（校閲コミット 1abdc442a3fed436aaeae39e88af040550b5108f）。同一AIによる確認であり独立監査ではない。初稿は本番ブランチに置いたため厳密な公開前ゲートは未実現。次回は公開ブランチ反映前に校閲を完了すること。店舗数変更なし。

## 出典・更新メモ（2026-12-17 カラオケ業界・第1弾）

10グループ36ブランド追加（271グループ・1809ブランド）。第一興商、コシダカHD、GENDA、B&V、TOAI、AOKI HD、クリアックス、NSグループ、鉄人化HD、コスモコーポレーション。カテゴリー「カラオケ」「娯楽」および絞り込みボタン追加。既存app-v2.jsの動的カテゴリ判定を使用。機器JOYSOUND（エクシング、2026-04-01にU-NEXT HOLDINGSが70%取得）と店舗JOYSOUND（2025-11-01の吸収分割でコシダカグループが店舗事業承継）を明確に区別。機器ブランド単体は店舗数に含めない。DAM利用店全体を第一興商傘下としない。銀だこ等のFC店舗は本部ブランドと重複登録しない。歌広場と伊東園ホテルズは公式グループ関係図に基づき、直接の持株比率は未確認。シダックス・コミュニティーの2018年のB&V子会社化は沿革上の関係として記載し、現在のシダックス全体とは区別。TOAIとコスモコーポレーションの上位資本関係は未確認。第一興商の飲食全業態、鉄人化の飲食・美容、GENDAの全事業等は今回未網羅。

主な参照（2026-12-17）：
- https://www.dkkaraoke.co.jp/business/karaoke_box/
- https://www.dkkaraoke.co.jp/corporate/history.html
- https://www.dkkaraoke.co.jp/news/?tab=2
- https://www.koshidakaholdings.co.jp/ja/business.html
- https://www.koshidakaholdings.co.jp/ja/corporate/history.html
- https://www.standard-k.co.jp/corporate/
- https://www.standard-k.co.jp/shareholder-benefit/
- https://shop.joysound.com/qa/
- https://unext-hd.co.jp/newsrelease/2026/04/xing.html
- https://genda.jp/2026/03/27/genda-shin-corporation-and-melo-works-merge/
- https://genda.jp/2024/12/02/genda-acquires-all-shares-in-shin-corporation-and-ontsu/
- https://genda.jp/ir/faq/
- https://prtimes.jp/main/html/rd/p/000000024.000166479.html
- https://karaokekan.jp/company
- https://karaokekan.jp/company/history
- https://jankara.ne.jp/info/company/
- https://ir.aoki-hd.co.jp/ja/webprivacypolicy/group.html
- https://kaikatsufrontier.co.jp/company/group.html
- https://www.criax.jp/about/
- https://www.nsgrp.co.jp/company/
- https://www.tetsujin.ne.jp/company/
- https://www.tetsujin.ne.jp/ir/
- https://karaokerainbow.com/会社概要/

読み物候補（未執筆・追加検証前）：『同じJOYSOUNDなのに、親会社が違う。――通信カラオケと店舗の再編』／『紳士服屋はなぜカラオケを始めたのか。――AOKIと快活フロンティア』／『歌広場と温泉ホテル。――クリアックスの事業のつながり』／『ゲームセンターとカラオケが同じ会社に。――GENDAのエンタメ再編』／『カラオケ機器メーカーが居酒屋と駐車場を経営する理由。――第一興商』。

## 出典・更新メモ（2026-12-18 ハンバーグレストラン）

11グループ・51ブランド／業態追加（282グループ・1860ブランド）。アレフ、フライングガーデン、きちりHD、つばめ、テンポスHD、ORES COMPANY、わっはっは、RDC、サン・チャレンジ、万世、STPDファーストゲートを新設。既存ドトール・日レスHDに俵屋を追加。さわやか、ブロンコビリー、ハングリータイガー、ビッグボーイ、ヴィクトリアステーション、ステーキガスト、ステーキ宮、フォルクス、トマト＆オニオン、武蔵ハンバーグ、ロックスハンバーグは既登録のため重複追加なし。飲食・居酒屋・専門店の既存カテゴリを使用し、ハンバーグの新カテゴリは設けない。

アレフのゴンチャはFC加盟のためゴンチャ全体を移籍・重複登録しない。カールスジュニアは2024年7月の国内事業承継に限定し米国ブランドの資本所有とは区別。ベル大通店はびっくりドンキーの公式店舗検索掲載のため検索別名。爆弾ハンバーグ等のメニューを別のブランド数に含めない。アレフの観光施設と牧家等の関連会社の店舗、きちりの協業・グループ全業態、RDCの全業態、テンポスグループの他事業・マルシェ（関連会社）の詳細は今回未網羅。ORES COMPANYと挽肉と米、わっはっはと新日本ダイニングは公式情報に基づく事業上の関係を記載し、持株比率・親子会社関係は未確認。万世のレストラン公式サイトは直接確認できず同社公式通販の会社情報と旧本店閉店・新店開業の当時報道により登録し、現役店舗の個別営業状況は未確認。ハンバーグウィルは渋谷店のみ運営法人確認。ゴールドラッシュは公式店舗サイトで営業ブランドは確認できたが運営法人を確定できず保留。

読み物候補（未執筆・追加検証前）：『ハンバーガー屋から木皿のハンバーグへ。――びっくりドンキーと小樽ビール』／『ピザ・クレープ屋から爆弾ハンバーグへ。――フライングガーデンの50年』／『厨房機器屋はなぜステーキ屋を傘下に収めたのか。――テンポスとあさくま』／『ハンバーグ屋と回転寿司。――熊谷発のRDCグループ』／『包み焼きのハンブルグステーキ。――つばめグリル』。

主な参照（2026-12-18）：
- https://www.aleph-inc.co.jp/company/overview/
- https://www.aleph-inc.co.jp/company/history/
- https://www.aleph-inc.co.jp/business/detail/
- https://www.bikkuri-donkey.com/shop/shop_101/?from=menu
- https://prtimes.com/main/html/rd/p/000000215.000043540.html
- https://www.fgarden.co.jp/about/
- https://www.fgarden.co.jp/50th/history/
- https://www.kichiri.co.jp/company/
- https://www.kichiri.co.jp/business/
- https://kichiri.jp/
- https://www.tsubame-grill.co.jp/company/
- https://www.tsubame-grill.co.jp/storeinfo/
- https://www.tsubame-grill.co.jp/history/
- https://tenpos.co.jp/business/
- https://tenpos.co.jp/company/group.html
- https://www.asakuma.co.jp/company.html
- https://www.asakuma.co.jp/shoplist.html
- https://finance-frontend-pc-dist.west.edge.storage-yahoo.jp/disclosure/20260423/20260330593154.pdf （2026年4月23日開示、本文抽出確認）
- https://ore-company.com/about
- https://ore-company.com/business01/
- https://hikinikutocome.com/corporate/
- https://kiwamiya.com/company/
- https://wahhahha.co.jp/about/
- https://kiwamiya.com/
- https://www.rdcgroup.co.jp/company/group/
- https://www.rdcgroup.co.jp/brand/hamburg/
- https://www.rdcgroup.co.jp/brand/
- https://kuishinbo.jp/company/company2.html
- https://kuishinbo.jp/company/company3.html
- https://www.rakuten.co.jp/niku-mansei/info.html
- https://akiba-pc.watch.impress.co.jp/docs/news/news/1579318.html
- https://prtimes.jp/main/html/rd/p/000000001.000194556.html
- https://firstgate-1995.com/
- https://www.dnh.co.jp/group_outline/
- https://www.n-rs.co.jp/brand/
- https://www.gold-rush.jp/ （法人確認保留）

### 看板の向こう側 第09回（2026-12-18）

- [9歳の息子からの問い。――爆弾ハンバーグとフライングガーデンの50年](https://groups.hampemtarutaru.com/guide/flying-garden.html)
- 同日ハンバーグ登録時の候補『ピザ・クレープ屋から爆弾ハンバーグへ。――フライングガーデンの50年』を記事化。公式50年史9節、会社概要、商品誕生秘話、50周年サイト、2023年会長インタビュー、2026年下野新聞報道の計14出典（本文節別リンク）。名前の由来、息子の問い、商品名への反対、商売の失敗・後継者の回顧は当事者資料のため当時の記録・決算明細は未確認。改良版ステーキ風ハンバーグの販売1990年、命名1991年、認定制度2009年・試験2010年、工場稼働2012年・全店供給2013年、社長交代2021年を区別。日産12トンは建設時最大生産能力。企業発表の売上回復前後の数値の対象期間が必ずしも同じとは確認できないため、年商予想／実績は2023年の本人の回顧としてのみ記載。
- 校閲：初稿作成後、本番ブランチへの新規ファイル作成前に、名前・日付・金額・認定制度・工場・承継について原資料と再照合し、1990年の改良版商品の原料は「和牛100％」と明示、命名への反対の帰属を明確にし、回顧された息子自身の独立開業・閉店・入社年月を追加確認した。同一AIによる別工程の確認であり独立した第三者校閲ではない。トップと読み物一覧、sitemap.xmlの導線を更新。店舗数変更なし。


### 読み物候補・優先度高（2026-12-18）

- 『10クローネのダジャレから世界へ。――フライングタイガーが売る、モノではないもの』（仮題）。創業者希望により近いうちに記事化する候補。未執筆・予備調査段階。
- 第09回に登場した旧レストラン「フライングタイガー」とは別企業。デンマークの雑貨店 Flying Tiger Copenhagen を対象とする。
- 調査軸：創業者夫婦の蚤の市・傘販売、1988年の店舗、1995年の10クローネ均一店と名称の由来、娘の逸話、2006年の社内デザイナー採用、独自商品開発、迷路状の店舗設計と買い物の娯楽性、2012年大阪出店、2013年サザビーリーグとの合弁、日本運営会社と現在の資本関係。上記は予備調査の論点であり公開前に原資料を再確認する。
- 資料候補：公式30周年資料、2025年年次報告書、コペンハーゲン商科大学の研究資料、日本法人・サザビーリーグ公式情報。執筆時に出典URL・該当箇所を確定し、通常の公開前校閲を実施する。個人的な勤務経験は記事の根拠にしない。
- 今回は候補記録のみ。記事・公開ページ・登録データは変更しない。
