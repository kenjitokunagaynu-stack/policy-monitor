// 系統用蓄電池事業 業界ニュース収集データ（試験運用）
// 収集方法: WebSearch/WebFetchで日経(xtech.nikkei.com等の公開範囲)・日経BP・PR TIMES・共同通信PRワイヤー・
//   各社ニュースリリース・業界専門メディア（エネハブ、SOLAR JOURNAL、蓄電所ネット、bessnews、みんなの広報宣伝部 等）・
//   電気新聞・環境ビジネスオンライン・Google/Yahoo検索・海外プレス（AESC/BYD等）を横断的に調査。
// 日経電子版など有料会員限定記事は、本文全文を取得できないため見出し・リード文など公開範囲のみで要約しています。
// 会社名が登場しない制度・市場動向ニュース（需給調整市場の上限価格改定、蓄電池産業戦略改定等）も収集対象に含めています。
// 2025年11月〜2026年6月分は、テーマ4「投資プレイヤー一覧」（players.html）の調査時に見つかった個別ニュースを統合したものです。
// ジャンルは収集した実データから抽出した「候補」です。
window.NEWS_DATA = {
  "collectedAt": "2026-12-22",
  "periodLabel": "2025年11月〜2026年12月（試験収集、投資プレイヤー調査と統合、企業横断フォローアップ・蓄電池メーカー動向を追加調査）",
  "genres": [
    { "id": "all", "label": "すべて" },
    { "id": "entry", "label": "新規参入・事業拡大" },
    { "id": "operation", "label": "稼働・運転開始" },
    { "id": "epc", "label": "建設・EPC受注" },
    { "id": "policy", "label": "制度・規制" },
    { "id": "capital", "label": "資本・提携・M&A" }
  ],
  "items": [
    {
      "id": "n20261221_bluefield_kyushu_lv_renkei_kaito",
      "companies": ["Bluefield Energy", "九州電力送配電"],
      "image": "https://prcdn.freetls.fastly.net/release_image/174524/58/174524-58-cc6853089534a32cf9b5ec8d9a8aab7e-1200x630.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-21",
      "genre": "entry",
      "title": "Bluefield Energy、自社開発の低圧系統用蓄電所で九州電力送配電から系統連系の回答を受領",
      "subtitle": "九州エリアの自社低圧蓄電所で11月に工事費負担金の回答を受領、2027年春の運転開始を目指し、運開後は自社アグリゲーションで市場運用",
      "sourceName": "Bluefield Energy株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000058.000174524.html",
      "topics": [
        {
          "theme": "アグリゲーターが自社開発案件で低圧蓄電所の事業化へ",
          "conclusion": "Bluefield Energyが九州エリアで自社開発する低圧系統用蓄電所について、九州電力送配電から系統連系申込みへの回答（工事費負担金の請求）を2026年11月に受領した。",
          "detail": "今後は負担金の入金を経て連系工事と蓄電池設置を進め、2027年春の運転開始を目指す。運開後は同社のアグリゲーションサービスで市場運用する。2026年4月の制度改正で低圧蓄電池もアグリゲーター経由で需給調整市場に参加可能になり、低圧の契約申込みは8月末時点で約2,800件・約13万kW。申請代行の実務にも自社案件の知見を生かすとしている。"
        }
      ]
    },
    {
      "id": "n20261218_bluefield_starseeds_teikei",
      "companies": ["Bluefield Energy", "スターシーズ"],
      "image": "https://prcdn.freetls.fastly.net/release_image/174524/57/174524-57-99d176704e74246692e14f1bd6272338-1200x630.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-18",
      "genre": "capital",
      "title": "Bluefield Energy、系統用蓄電所の開発とGPUサーバー事業を手がけるスターシーズと業務提携の基本合意書を締結",
      "subtitle": "第1フェーズでスターシーズ開発の高圧蓄電所をBluefieldが運用し「運用実績付きの資産」に、第2フェーズで「GPU併設蓄電池」を共同開発",
      "sourceName": "Bluefield Energy株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000057.000174524.html",
      "topics": [
        {
          "theme": "運用実績による蓄電所のバリューアップ",
          "conclusion": "Bluefield Energyと東証スタンダード上場のスターシーズが、系統用蓄電池のバリューアップとGPU併設蓄電池の共同開発に関する業務提携の基本合意書を締結した。",
          "detail": "スターシーズは2025年7月から2MW/8MWh級の高圧蓄電所案件を取得・売却しており、これまで計5件を引き渡し済み。Bluefieldがアグリゲーターとして運用データを蓄積し、売買時に収益力を実データで示せる資産にする。需給調整市場の価格下落で運用の差が収益を左右するとの認識が背景。個別案件の条件は今後協議。"
        }
      ]
    },
    {
      "id": "n20261217_powerx_kinan_heisetsu_juchu",
      "companies": ["パワーエックス", "ニシム電子工業", "昭電テックス", "キナン", "日鉄エンジニアリング"],
      "date": "2026-12-17",
      "genre": "epc",
      "title": "パワーエックスら、キナンの大分県宇佐市・熊本県益城町の太陽光発電所に併設する蓄電システム（7,521kWh・5,014kWh）を受注",
      "subtitle": "FIP移行に合わせ「Mega Power 2500」計5台とニシム電子工業製EMSを導入、施工は昭電テックスで2027年4月着工・2028年1月運用開始予定、運用は日鉄エンジニアリング",
      "sourceName": "株式会社パワーエックス（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000289.000109041.html",
      "topics": [
        {
          "theme": "FIP転換太陽光への蓄電池併設",
          "conclusion": "パワーエックス・ニシム電子工業・昭電テックスが、キナンの「セフレイ安心院第1太陽光発電所」と「益城太陽光発電所」に併設する蓄電システムを受注した。",
          "detail": "安心院第1は7,521kWh（出力1,997kW、Mega Power 2500×3台）、益城は5,014kWh（出力1,490kW、同×2台）。資源エネルギー庁の令和7年度補正「再エネ電源併設蓄電システム等導入支援事業」に採択。日鉄エンジニアリングが「Think EMXS」で運用計画・需給管理・充放電と電力取引の最適運用を受託した。"
        }
      ]
    },
    {
      "id": "n20261217_taoke_jalco_otawara_50mw",
      "companies": ["TAOKE ENERGY", "JALCOホールディングス"],
      "image": "https://prcdn.freetls.fastly.net/release_image/103834/52/103834-52-ceb29a7468033a90e82de63d9c9cff95-1006x566.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-17",
      "genre": "capital",
      "title": "JALCOホールディングス、TAOKE ENERGYの栃木県大田原市の特別高圧蓄電所（50MW/約211.66MWh）への出資参画で合意",
      "subtitle": "最大出資割合70%を予定し2027年2月26日に出資契約・初回払込み、2028年12月の商用運転開始を目指す。高圧「PP6号」「PP7号」の匿名組合持分も一部譲受",
      "sourceName": "TAOKE ENERGY株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000052.000103834.html",
      "topics": [
        {
          "theme": "特別高圧蓄電所への出資",
          "conclusion": "JALCOホールディングスとTAOKE ENERGYが12月16日、「大田原50MW特別高圧蓄電所」へのJALCOの出資参画について合意書を締結した。",
          "detail": "約10,000㎡の敷地に出力50MW・容量約211.66MWhを開発し、東京電力PGの66kV系統に接続する計画（受電開始2028年10月予定）。TAOKEが開発と蓄電池システム提供を担う。同日、高圧蓄電所各6カ所（計約24MW/96MWh、全12カ所で受電済み）の「PP6号」「PP7号」の匿名組合持分も一部をJALCOに譲渡し、JALCOの出資割合はPP7号で51.47%となった。"
        }
      ]
    },
    {
      "id": "n20261216_digitalgrid_morioka_juden",
      "companies": ["デジタルグリッド"],
      "image": "https://prcdn.freetls.fastly.net/release_image/45726/79/45726-79-e93007e620605da5267cfb5a6e12f7a3-3900x2925.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-16",
      "genre": "operation",
      "title": "デジタルグリッド、子会社保有の岩手県盛岡市「盛岡市下田石羽根蓄電所」（1,990kW/8,231kWh）が受電開始",
      "subtitle": "12月15日に系統接続・受電開始、グループで2027年7月末までにほか11件が受電予定で累計30MW超の見通し",
      "sourceName": "デジタルグリッド株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000079.000045726.html",
      "topics": [
        {
          "theme": "アグリゲーターの自社保有蓄電所",
          "conclusion": "デジタルグリッドの子会社デジタルグリッドアセットマネジメントが保有する盛岡市の系統用蓄電所が12月15日に受電を開始し、商用運転に向けた準備に入った。",
          "detail": "最大出力1,990kW、定格容量8,231kWh。アグリゲーション（運用受託）を本業とする同社が、自社グループでの蓄電所保有も進めている。2027年7月末までに本件を含め計12件が受電を開始する計画で、設備規模は累計30MWを超える見通し。"
        }
      ]
    },
    {
      "id": "n20261216_soden_wakayama_kainan_unten",
      "companies": ["操電", "マルエイコーポレーション"],
      "image": "https://prcdn.freetls.fastly.net/release_image/149386/25/149386-25-ae38ad47152b2e10c6cc7d890deea1b0-1600x900.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-16",
      "genre": "operation",
      "title": "操電、和歌山県海南市の系統用蓄電所「和歌山海南発電所」（約2,000kW/約8,000kWh）が運転開始",
      "subtitle": "マルエイコーポレーション所有、12月15日に運転開始しJEPXで市場運用、今後は需給調整市場・容量市場にも参入予定",
      "sourceName": "株式会社操電（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000025.000149386.html",
      "topics": [
        {
          "theme": "事業企画からO&Mまでの一貫支援",
          "conclusion": "操電が事業企画・アグリゲーション・O&Mを手がけるマルエイコーポレーション所有の海南市九品寺の蓄電所が、2026年12月15日に運転を開始した。",
          "detail": "出力約2,000kW・容量約8,000kWh。操電が自社開発したVPPシステム、IoTゲートウェイ、ローカルEMSを導入。運転開始時はJEPXを通じた市場運用で、今後は需給調整市場・容量市場への参入も予定している。"
        }
      ]
    },
    {
      "id": "n20261214_tess_2sites_nounyu",
      "companies": ["テスホールディングス"],
      "image": "https://prcdn.freetls.fastly.net/release_image/143072/198/143072-198-c3f2b3aea8cf854ccf02e97a2667eaf7-1280x960.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-14",
      "genre": "epc",
      "title": "TESSグループ、国内の蓄電事業者向けに系統用蓄電所2件（各2,000kW/約8,100kWh）を納入",
      "subtitle": "テス・エンジニアリングが10月に納入、累積受注容量414.0MWに対し累積施工容量は6.0MW、2030年に700MWを目標",
      "sourceName": "テスホールディングス株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000198.000143072.html",
      "topics": [
        {
          "theme": "EPCの施工実績",
          "conclusion": "テスホールディングスの子会社テス・エンジニアリングが、社名非公表の国内蓄電事業者向けに系統用蓄電所2件（合計約16.3MWh）を納入した。",
          "detail": "2件ともPCS出力2,000kW・容量約8,100kWhで納入時期は2026年10月、敷地は防音壁で囲っている。所在地は非公表。中期経営計画「TX2030」で2030年に累積施工容量700MWを掲げ、発表時点の累積施工容量6.0MW・累積受注容量414.0MWと、受注残の消化が今後の焦点。"
        }
      ]
    },
    {
      "id": "n20261218_scix_sanji2_yoyu",
      "companies": ["サイエンスエックス"],
      "image": "https://prcdn.freetls.fastly.net/release_image/195288/42/195288-42-6315b2a83c1a74ae6d6b7f1778b60f36-2400x1656.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-18",
      "genre": "policy",
      "title": "需給の余裕が小さい時間ほど三次調整力②の市場調達量は約6割少ない ─ 2026年3月14日〜8月は−61%、9〜11月は−56%（サイエンスエックス集計）",
      "subtitle": "広域予備率10%未満見込みのコマを比較、12月6日〜12日の平均で余裕が小さいコマは北海道48（全コマ）、四国11",
      "sourceName": "サイエンスエックス株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000042.000195288.html",
      "topics": [
        {
          "theme": "需給ひっ迫時の調整力調達",
          "conclusion": "EPRXの取引結果とOCCTOの翌々日広域予備率を突き合わせると、予備率10%未満と見込まれる時間帯は三次調整力②の市場調達量が約6割少なかった。",
          "detail": "送配電会社のルールどおり、余裕が小さいときは市場外で確保する分が増え市場で買う量が減る構造。三次②は主に火力・揚水が売る商品で、蓄電池の多くは一次調整力の蓄電池向け枠に応札する。冬の節電要請局面でも調整力の市場調達が増えるとは限らない点を示すデータ。10月は速報値、11月は27日まで。"
        }
      ]
    },
    {
      "id": "n20261218_jepx_fee_deposit_2027",
      "companies": [],
      "image": "https://bessnews.jp/market/standard/4637402001001/img/thumbnail.jpg",
      "date": "2026-12-18",
      "genre": "policy",
      "title": "JEPX、2027年度から手数料を従量制に一本化 ─ 預託金は「買い約定量×3」の6段階に",
      "subtitle": "年会費72万円、スポット0.002円/kWh・時間前0.003円/kWh（税抜）で定額制は廃止、充電で電気を買う蓄電池は買い約定量で預託金区分が決まる",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/market/standard/4637402001001/",
      "topics": [
        {
          "theme": "JEPXの費用体系見直し",
          "conclusion": "日本卸電力取引所（JEPX）が2026年12月18日、2027年度からの年会費・売買手数料・預託金制度の見直し方針を公開した。",
          "detail": "手数料はスポット0.002円/kWh・時間前0.003円/kWh（税抜）の従量制のみとなり定額制は廃止。必要預託金は、スポットと時間前の買い約定量合計の日量平均（売買の相殺なし）を3倍した値から6段階の表で決まる。充電のために電力を買う系統用蓄電池の運用者・アグリゲーターは、買い約定量で区分が決まるため資金計画への影響を確認する必要がある。"
        }
      ]
    },
    {
      "id": "n20261210_powerx_banpu_aizuwakamatsu_nounyu",
      "companies": ["パワーエックス", "バンプージャパン"],
      "image": "https://prcdn.freetls.fastly.net/release_image/109041/288/109041-288-d1b10137555aec6ddbf62364684a80d5-2048x1152.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-10",
      "genre": "epc",
      "title": "パワーエックス、バンプージャパン出資の福島県「会津若松蓄電所」に系統用蓄電システム40台（公称109.6MWh）を納入",
      "subtitle": "「Mega Power 2700A」40台・PCS出力26MWの特別高圧蓄電所、系統接続を経て2027年度に運転開始予定",
      "sourceName": "株式会社パワーエックス（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000288.000109041.html",
      "topics": [
        {
          "theme": "国産蓄電システムの大型納入",
          "conclusion": "パワーエックスが、会津若松バッテリー事業合同会社（バンプージャパン出資先）の特別高圧蓄電所向けに、系統用蓄電システム40台の納入・設置・検収を完了した。",
          "detail": "「Mega Power 2700A」は20フィートコンテナ型のLFP電池で、1台あたり公称2,742kWh／定格2,468kWh、岡山県玉野市で生産。合計の公称容量109.6MWh、PCS出力26MW。電力系統への接続を経て2027年度に東北エリアで充放電を開始する予定。"
        }
      ]
    },
    {
      "id": "n20261211_digitalgrid_300mw",
      "companies": ["デジタルグリッド"],
      "image": "https://prcdn.freetls.fastly.net/release_image/45726/78/45726-78-89a0b959892e80b1f5250203012a0da8-1244x711.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-11",
      "genre": "entry",
      "title": "デジタルグリッド、系統用蓄電池の取扱量が300MWを突破",
      "subtitle": "12月10日時点で300MW超、7月の150MW突破から約5カ月で倍増、メーカーを問わないアグリゲーションで拡大",
      "sourceName": "デジタルグリッド株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000078.000045726.html",
      "topics": [
        {
          "theme": "アグリゲーターの取扱規模拡大",
          "conclusion": "デジタルグリッドの系統用蓄電池の取扱量（運用受託）が2026年12月10日時点で300MWを突破した。",
          "detail": "2024年12月のアグリゲーションサービス開始から約2年での達成で、2026年7月の150MW突破から約5カ月で倍増した。複数の系統用蓄電池をまとめて制御・運用し、蓄電池設備のメーカーを限定しない点を特長に挙げる。同時期にBluefield Energyも採用決定容量200MW突破を発表しており、アグリゲーター間の規模競争が進む。"
        }
      ]
    },
    {
      "id": "n20261208_tensor_fukushima_lv100",
      "companies": ["Tensor Energy", "Univers", "novis", "ふくしまエナジー"],
      "image": "https://prcdn.freetls.fastly.net/release_image/96424/59/96424-59-35bf2c3878fb6a0612790f253c2be2cc-965x1286.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-08",
      "genre": "entry",
      "title": "Tensor Energy・Univers・novis・ふくしまエナジー、福島県内で低圧系統用蓄電所100カ所を共同展開 ─ 第1号が受電開始",
      "subtitle": "合計4.95MW/21.7MWhの100カ所を2027年6月までに運用開始へ、第1号は12月1日に受電しTensor Energy初の運用案件",
      "sourceName": "Tensor Energy株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000059.000096424.html",
      "topics": [
        {
          "theme": "4社分業の低圧蓄電所モデル",
          "conclusion": "4社が福島県内の低圧系統用蓄電所100カ所（合計出力4.95MW/容量21.7MWh）で協業し、第1号が2026年12月1日に受電を開始した。",
          "detail": "novisが蓄電池・PCSの調達供給、ふくしまエナジーが用地確保から系統連系申請・施工までのEPC、UniversがローカルEMSとクラウド、Tensor Energyがアグリゲーターとして「Tensor Cloud」で需給調整市場（一次・三次・複合）とJEPXに入札・制御・精算を担う。ふくしまエナジーの既公表100カ所とは別の第2弾。"
        }
      ]
    },
    {
      "id": "n20261216_mlit_kaihatsu_kyoka_qa",
      "companies": [],
      "image": "https://bessnews.jp/regulations/standard/4637202203001/img/thumbnail.jpg",
      "date": "2026-12-16",
      "genre": "policy",
      "title": "国交省、系統用蓄電池の開発許可Q&Aを自治体へ通知 ─ 安全性は開発許可で審査せず、市街化調整区域は自治体の審査基準で",
      "subtitle": "12月16日付の技術的助言（国都計第137号）、Q1〜Q6で第一種特定工作物の該当性・発電事業要件・調整区域の扱いを整理",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/regulations/standard/4637202203001/",
      "topics": [
        {
          "theme": "開発許可制度上の取扱い",
          "conclusion": "国土交通省都市計画課長が2026年12月16日付で、系統用蓄電池の開発許可制度上の取扱いに関する質疑応答（Q1〜Q6）を技術的助言として自治体に通知した。開発許可の手続では蓄電池の技術基準適合性など安全性の確認までは求められないと示した。",
          "detail": "電気事業の用に供する電気工作物に当たらず危険物を含有するものは第一種特定工作物に該当し得る一方、発電事業（発電等用電気工作物からの電力合計が1万kW超など）の要件を満たすと適用除外になり得る。市街化調整区域は「一般的には周辺の市街化を促進しない」としつつ自治体の審査基準に委ねる。経産省電力安全課・資源エネルギー庁電力基盤整備課と調整済み。"
        }
      ]
    },
    {
      "id": "n20261215_occto_denngen_kaihatsu_doukou",
      "companies": [],
      "image": "https://bessnews.jp/technology/standard/4637102405001/img/thumbnail.jpg",
      "date": "2026-12-15",
      "genre": "policy",
      "title": "OCCTO、電源等開発動向調査を開始 ─ 系統用蓄電池も対象、未届出の案件は2027年2月15日17時までに回答",
      "subtitle": "次期マスタープラン（広域系統長期方針）の策定に向け、供給計画に載っていない50kW以上の企画・構想段階の案件を調査",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/technology/standard/4637102405001/",
      "topics": [
        {
          "theme": "電源等開発動向調査の内容",
          "conclusion": "OCCTOが調査期間2026年12月15日〜2027年2月15日で「電源等開発動向調査」を開始。供給計画で届け出ていない50kW以上の発電設備等（系統用蓄電池を含む、企画・構想段階も対象）の案件を、調査票（Excel）で回答する。",
          "detail": "回答は次期マスタープラン（広域系統長期方針）の策定や広域連系系統整備の具体化に使われ、一般送配電事業者のローカル系統増強計画への活用も検討される。供給計画に載らない構想段階の蓄電所案件を将来の系統増強の前提に反映できる窓口。対象案件がなければ回答は不要。"
        }
      ]
    },
    {
      "id": "n20261211_bunkatsu_settchi_taisaku_faq",
      "companies": [],
      "image": "https://bessnews.jp/institutional/proffessional/4636703102001/img/thumbnail.jpg",
      "date": "2026-12-11",
      "genre": "policy",
      "title": "蓄電池の分割設置対策、新しいFAQ公表後の申込みから適用の案 ─ 太陽光の隣の蓄電池は例外から外す",
      "subtitle": "次世代電力系統WG第14回（11/20）で、土地分割を使った回避への対応（5年遡り）と特段の理由5（異種設備）の見直し等を具体化",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4636703102001/",
      "topics": [
        {
          "theme": "分割設置対策の見直し案",
          "conclusion": "第13回（10月6日）で示された「土地分割を使った回避への対応（1年遡り→5年遡り）」「異種設備の例外（特段の理由5）から蓄電設備を外す」が、第14回で文言に具体化され、特段の理由4・6の見直しと追加資料の請求が加わった。新ルールは新しいFAQの公表後の申込みから適用する案。",
          "detail": "太陽光の隣に別区画で蓄電池を置く形は従来、特段の理由5で分割設置を免れていたが、案が通れば同じ設置者・地権者のままでは分割設置と見られる側になる。これから申込む案件は、設置予定地と隣接地の登記簿（5年分）の確認や置き方の見直しが必要。資料によると系統用蓄電池は2026年9月末時点で連系済み169万kW、接続検討受付済み約2.22億kW、契約申込み受付済み約4,400万kW。"
        }
      ]
    },
    {
      "id": "n20261211_ldes_takusou_tokubetsu_sochi",
      "companies": [],
      "image": "https://bessnews.jp/institutional/proffessional/4636703102002/img/thumbnail.jpg",
      "date": "2026-12-11",
      "genre": "policy",
      "title": "LDES（長期エネルギー貯蔵）にも蓄電池と同じ託送料金の特別措置を当てる案 ─ 外部から足した熱・水素の増加分は課金",
      "subtitle": "蓄電池・揚水に限られてきた託送料金の二重払い回避の特別措置を拡大、ロス率の決め方・省令の書き方の方向も提示",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4636703102002/",
      "topics": [
        {
          "theme": "託送料金の特別措置の拡大案",
          "conclusion": "蓄電池と揚水に限られてきた託送料金の特別措置（需要側はロス分のみ課金、発電側課金は従量料金を免除）を、系統から充電して系統へ戻すLDESにも当てる案が示された。外部から足した熱や水素で増えた分は課金対象とする。",
          "detail": "案が通ればLDESも蓄電池と同様に託送料金の二重払いを避けられる。LDES事業者は、外部から足すエネルギー量と系統由来・外部由来の放電を分けて測る方法、ロス率の根拠を事業計画に織り込む必要がある。"
        }
      ]
    },
    {
      "id": "n20261210_eprx_h1_2026_results",
      "companies": [],
      "image": "https://bessnews.jp/market/standard/4636602001001/img/thumbnail.jpg",
      "date": "2026-12-10",
      "genre": "policy",
      "title": "EPRX、2026年度上期の取引実績を公表 ─ 蓄電池の落札単価は一次調整力で4月9.02円→9月5.16円に低下",
      "subtitle": "一次調整力の不足率は上期21.9%（2025年度60.4%）に改善、9月1日実需給分から複合・一次・二次①の上限価格は15円→10円",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/market/standard/4636602001001/",
      "topics": [
        {
          "theme": "上期実績と単価の低下",
          "conclusion": "EPRXが2026年12月10日に「2026年度上期の取引実績」を公表。調達不足率は一次調整力21.9%（2025年度60.4%）、複合市場商品10.2%（同22.0%）に下がり、蓄電池の平均落札単価は一次で4月9.02円→9月5.16円、二次調整力①で9.54円→2.14円に低下した。",
          "detail": "改善の理由として、前日取引化で応札が増えたこと、揚水発電機を用いたΔkW随意契約で募集量を段階的に減らしたことが挙げられている。2026年9月1日実需給分から複合・一次・二次①の上限価格が15.00円から10.00円に下がっており、アグリゲーター・投資家は9月以降の水準で単価の前提を引き直す必要がある。"
        }
      ]
    },
    {
      "id": "n20261209_occto_bess_dual_application",
      "companies": [],
      "image": "https://bessnews.jp/institutional/standard/4636502102001/img/thumbnail.jpg",
      "date": "2026-12-09",
      "genre": "policy",
      "title": "OCCTO、系統用蓄電池は発電側・需要側の契約申込みを同時に求める指針変更案を意見募集（2027年4月〜）",
      "subtitle": "需要側（充電側）の契約申込み書類の提出を発電側の契約申込みの受付要件に、意見募集は2027年1月5日17時まで",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/standard/4636502102001/",
      "topics": [
        {
          "theme": "系統用蓄電池の契約申込み受付要件",
          "conclusion": "OCCTOが2026年12月9日、定款・業務規程・送配電等業務指針の変更案の意見募集を開始。系統用蓄電池について、需要側（充電側）の契約申込み書類の提出が、発電側の契約申込みの受付要件になる（2027年4月以降の申込みが対象）。",
          "detail": "これまでは需要側の接続供給申込みが出されず手続きが止まり、対策工事が変わって採算に響く例があった。一括検討プロセスでは片方の不備で両方とも受け付けられない。開発事業者・EPCは受電側の契約電力・受電地点を発電側と同時に固める段取りが必要。変更案には容量市場（補完オークション・長期脱炭素電源オークションの他市場収益の還付）に関する規定追加なども含まれる。"
        }
      ]
    },
    {
      "id": "n20261217_taoke_yokkaichi_2mw",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/103834/51/103834-51-7dedbf3ba346101c7c92dc6306829453-1920x1280.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-17",
      "genre": "operation",
      "title": "TAOKE ENERGY、三重県四日市市の2MW系統用蓄電所が系統連系を完了",
      "subtitle": "定格出力2MW・定格容量8.14MWh、2026年12月7日に連系、2027年春をめどにGK-TKスキームでの投資形態への移行を計画",
      "sourceName": "PR TIMES（TAOKE ENERGY株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000051.000103834.html",
      "topics": [
        {
          "theme": "系統連系完了の内容",
          "conclusion": "TAOKE ENERGYが自社投資案件として開発してきた三重県四日市市生桑町の2MW蓄電所（8.14MWh）が2026年12月7日に系統連系を完了した。",
          "detail": "設備導入（SI）・エネルギーマネジメント（EM）・市場運用（アグリゲーション）を同社が一体で担い、連系後の市場運用も引き続き担当する。2027年春をめどにGK-TKスキームを活用した投資形態への移行を計画しており、資金調達手段の多様化を図る。"
        }
      ]
    },
    {
      "id": "n20261217_fps_fukugou_yakujou",
      "companies": [],
      "date": "2026-12-17",
      "genre": "operation",
      "title": "FPS、系統用蓄電池で需給調整市場の複合商品の約定が成立",
      "subtitle": "一次・二次①・二次②・三次①のうち2つ以上を組み合わせた複合商品で約定、取引商品選択の幅を拡大",
      "sourceName": "PR TIMES（株式会社FPS）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000010.000140000.html",
      "topics": [
        {
          "theme": "複合商品の約定",
          "conclusion": "FPSが運用する系統用蓄電池で、需給調整市場の複合商品（一次調整力、二次調整力①②、三次調整力①のうち2つ以上を組み合わせた商品）の約定が成立した。",
          "detail": "約定価格が変化する中で収益を最大化するには取引する調整力商品の適切な選択が重要として、卸電力市場・需給調整市場・容量市場を組み合わせた運用高度化を進める。蓄電池アグリゲーション事業者の運用戦略を示す事例。"
        }
      ]
    },
    {
      "id": "n20261217_storage_am_shimonoseki_fund",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/195132/4/195132-4-e5576ec0a72e7cbc9822e06ef6375217-1200x800.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-17",
      "genre": "capital",
      "title": "ストレージ・アセットマネジメント、蓄電所の「接続権」に投資するファンドの募集を開始（山口県下関市）",
      "subtitle": "下関第二蓄電所（最大受電電力1,998kW）の接続権を取得・譲渡、募集総額1.28億円、想定年利36%（目標値・元本保証なし）",
      "sourceName": "PR TIMES（株式会社ストレージ・アセットマネジメント）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000004.000195132.html",
      "topics": [
        {
          "theme": "接続権投資ファンドの内容",
          "conclusion": "中国電力NWから系統連系契約の承諾（2026年1月）を得て工事費負担金も支払済みの下関第二蓄電所の接続権を取得し、運用期間中に第三者へ譲渡して売却益を分配する私募ファンド「接続権利ファンド ― 下関第二蓄電所案件 ―」の募集が始まった。",
          "detail": "募集総額1億2,800万円（1口100万円・128口）、運用期間は2027年2月から4か月、想定利回りは年率36%（税引前の目標値、元本保証なし）。系統接続枠が希少化する中、「接続権」自体が投資対象として売買される動きを示す。"
        }
      ]
    },
    {
      "id": "n20261217_joa_low_voltage_500",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/80655/26/80655-26-163d8f024cf11ce7c48d21f8fecb2863-1920x1280.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-17",
      "genre": "entry",
      "title": "JOAホールディング、系統用低圧蓄電池の設置用地が累計約500件に",
      "subtitle": "2026年6月に選定基準と事前調査窓口を公開して以降、用地確保を進め、機器選定・施工計画の具体化とアグリゲーター選定を並行",
      "sourceName": "PR TIMES（株式会社JOAホールディング）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000026.000080655.html",
      "topics": [
        {
          "theme": "低圧用地確保の進捗",
          "conclusion": "JOAホールディングの系統用低圧蓄電池の設置用地が、累計契約・確保件数で約500件に達した。",
          "detail": "確保した用地ごとに機器を選定し設備配置・施工計画を具体化。蓄電池メーカーと調達・保守条件を、アグリゲーターと稼働後の運用を確認しつつ、収益試算の前提や下振れ時の影響を案件ごとに整理して投資判断を支援するとしている。"
        }
      ]
    },
    {
      "id": "n20261215_qenest_yorii",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/126341/35/126341-35-e20d7f4b44e627906f2ca4ec6b13d2fd-1920x1280.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-15",
      "genre": "operation",
      "title": "Q.ENESTホールディングス、埼玉県寄居町で2拠点目の系統用蓄電所の運用を開始",
      "subtitle": "「Q.ENEST寄居高圧蓄電所」がJEPXでの充放電運用を開始、CATL製蓄電池・ダイヘン製PCS・ニシム電子工業製EMSを採用",
      "sourceName": "PR TIMES（Q.ENESTホールディングス株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000035.000126341.html",
      "topics": [
        {
          "theme": "2拠点目の運用開始",
          "conclusion": "Q.ENESTホールディングスが2026年12月15日、埼玉県大里郡寄居町の「Q.ENEST寄居高圧蓄電所」の運用を開始した（1拠点目は栃木県佐野市、2026年5月に卸電力市場で運用開始、同10月に需給調整市場へ参入）。",
          "detail": "1拠点目とは異なるメーカーの蓄電池・PCSを採用し、異なる設備構成に対応する運用ノウハウを蓄積して蓄電池アグリゲーションサービスの対応領域を広げる。当面はJEPXでの取引に基づく充放電運用を行う。"
        }
      ]
    },
    {
      "id": "n20261215_energybank_2000",
      "companies": [],
      "date": "2026-12-15",
      "genre": "entry",
      "title": "エネルギーバンク、系統用低圧蓄電池の開発組成が2,000件を完了",
      "subtitle": "標準構成（49.9kW/200kWh）換算で約100MW・400MWh相当、RENON POWER等のパートナーと用地開発・案件組成を推進",
      "sourceName": "PR TIMES（エネルギーバンク株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000001.000196657.html",
      "topics": [
        {
          "theme": "低圧案件組成の規模",
          "conclusion": "エネルギーバンクが系統用低圧蓄電池の開発組成件数が2,000件に到達したと発表した。標準構成で合計出力約99.8MW・容量400MWh相当。",
          "detail": "全国の土地オーナー・不動産事業者およびRENON POWER、ジュニアテックなどパートナー企業との連携で用地開発・案件組成を進めてきた。今後は組成済み案件の販売・流通と導入支援を加速する方針。"
        }
      ]
    },
    {
      "id": "n20261211_sustainable_raptor_primary",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/96742/346/96742-346-e67c3d675ffa84b21754fe375d6d621b-1672x941.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-11",
      "genre": "operation",
      "title": "サステナブルHD、系統用蓄電池「Raptor」導入案件が需給調整市場の一次調整力の審査に合格",
      "subtitle": "現在は一次調整力の提供に向けた運用開始の準備段階（審査合格・取引開始・運用開始は別の段階）",
      "sourceName": "PR TIMES（サステナブルホールディングス株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000346.000096742.html",
      "topics": [
        {
          "theme": "一次調整力の審査合格",
          "conclusion": "サステナブルホールディングスの系統用蓄電池「Raptor」の導入案件が、需給調整市場の一次調整力に関する審査に合格した。",
          "detail": "同社は審査合格・取引開始・運用開始を別段階として位置づけ、今回は審査合格の段階で、一次調整力提供に向けた運用準備に入っているとしている。"
        }
      ]
    },
    {
      "id": "n20261211_bluefield_200mw",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/174524/56/174524-56-d1fa4db59e9b6f57a3c61a6624ba1994-1731x909.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-11",
      "genre": "entry",
      "title": "Bluefield Energyのアグリゲーションサービス、採用決定容量が200MWを突破",
      "subtitle": "2026年6月の50MW、10月の150MWから拡大、半年で4倍（正式契約前の内示を含む）",
      "sourceName": "PR TIMES（Bluefield Energy株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000056.000174524.html",
      "topics": [
        {
          "theme": "アグリゲーション受託規模の拡大",
          "conclusion": "Bluefield Energyが提供する太陽光・風力・系統用蓄電所向けアグリゲーションサービスの採用決定容量が2026年12月に200MWを突破した。",
          "detail": "採用決定容量はアグリゲーション業務の受託と「BF Cloud アグリ」提供を通じて運用・管理する容量の合計（正式契約前の内示を含む）。2026年6月の50MWから約半年で4倍に拡大しており、蓄電池・再エネ運用の外部委託ニーズの高まりを示す。"
        }
      ]
    },
    {
      "id": "n20261210_nuvve_taiNai_hiraki",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/163695/9/163695-9-23a0f982fbdf7eeb9a1e8c7e6f80963e-3900x2878.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-10",
      "genre": "operation",
      "title": "NUVVE JAPAN、新潟県胎内市の系統用蓄電所（1,999kW/9,158kWh）でJEPX運用を開始",
      "subtitle": "テクノナガイソラーレの「胎内市平木田蓄電所」を12月9日から商用運用、需給調整市場・容量市場への参入を順次進める",
      "sourceName": "PR TIMES（NUVVE JAPAN株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000009.000163695.html",
      "topics": [
        {
          "theme": "JEPXでの商用運用開始",
          "conclusion": "NUVVE JAPANがアグリゲーターとして、テクノナガイソラーレの新潟県胎内市の蓄電所（定格出力1,999kW・定格容量9,158kWh）で2026年12月9日からJEPX（スポット・時間前市場）での商用運用を始めた。",
          "detail": "今後は需給調整市場・容量市場への参入を順次進め、価格予測AI「Astrea」で複数市場の同時最適化（マルチユース運用）を行う。2026年3月の前日・30分単位取引への移行や9月からの上限価格引き下げ（10円/ΔkW・30分）を踏まえ、単一市場依存を避ける運用を打ち出している。"
        }
      ]
    },
    {
      "id": "n20261209_rs_saft_100mwh_x2",
      "companies": ["RSアセットアドバイザーズ"],
      "image": "https://prcdn.freetls.fastly.net/release_image/154894/18/154894-18-20a1253bb9cd0fa8c9ef259a1c95609d-1327x423.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-09",
      "genre": "epc",
      "title": "RSアセットアドバイザーズ、Saftと系統用蓄電池システムの供給契約 ─ 東電管内の特別高圧2案件（各50MW/100MWh）",
      "subtitle": "総容量3GWhのパイプラインの第1歩、JC-STAR準拠の「I-Flex」に20年間の長期サービス契約（LTSA）を付帯",
      "sourceName": "PR TIMES（RSアセットアドバイザーズ株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000018.000154894.html",
      "topics": [
        {
          "theme": "大型BESSの機器供給契約",
          "conclusion": "RSアセットアドバイザーズが、仏Saftと東京電力管内の特別高圧系統用蓄電池2案件（各50MW/100MWh）の蓄電システム供給契約を締結した。全国で展開する総容量3GWhのプロジェクトパイプラインの第1歩と位置づけている。",
          "detail": "Saftの「I-Flex」（日本市場の要件に対応したJC-STAR準拠のフルインテグレーション型）を採用し、20年間の長期サービス契約（LTSA）を付帯して長期の安定運用を目指す。"
        }
      ]
    },
    {
      "id": "n20261209_bluebank_ownersfund_energy_1",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/49194/43/49194-43-71331d6389092358945267e9d475930b-1920x1280.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-09",
      "genre": "capital",
      "title": "BlueBank、経営者向け蓄電池ファンド「OwnersFund Energy」第1号案件が運転開始（宮城県登米市）",
      "subtitle": "1口100万円から出資可能、運転開始にあわせ12月9日に現地で竣工式を実施",
      "sourceName": "PR TIMES（BlueBank株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000043.000049194.html",
      "topics": [
        {
          "theme": "個人・経営者向け蓄電池ファンドの第1号案件",
          "conclusion": "BlueBankの「OwnersFund」の新シリーズ「OwnersFund Energy」の第1号案件（宮城県登米市の系統用蓄電所）が組成され、運転を開始した。",
          "detail": "系統用蓄電池を保有・運用し、電力市場で得た収益を出資者に分配する経営者向けファンドで、1口100万円から出資できる。これまで大手事業者・機関投資家中心だった系統用蓄電池投資の裾野が、経営者層に広がっていることを示す。"
        }
      ]
    },
    {
      "id": "n20261207_pacifico_oita_green_project_bond",
      "date": "2026-12-07",
      "genre": "capital",
      "title": "パシフィコ・エナジー、大分市の系統用蓄電所（50MW/200MWh）が着工 ─ マーチャント型で国内初の着工時グリーンプロジェクトボンド、オーロラが経済性分析を支援",
      "subtitle": "「パシフィコ・エナジー大分蓄電池プロジェクト」（約50MW/約200MWh、Sungrow製）が11月30日に建設開始、野村證券アレンジのプロジェクトファイナンスで2027年後半の商業運転を予定",
      "sourceName": "PR TIMES（Aurora Energy Research株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000012.000167879.html",
      "topics": [
        {
          "theme": "マーチャント型蓄電所のプロジェクトファイナンス",
          "conclusion": "相対契約を持たないマーチャント型の大型蓄電所で、建設着工時点のパーマネントファイナンスとしてグリーンプロジェクトボンドを調達（国内初）。",
          "detail": "パシフィコ・エナジーが大分県大分市で進める約50MW/約200MWh（約4時間）の系統用蓄電所が2026年11月30日に着工。アレンジャーは野村證券、当初貸付人は野村キャピタル・インベストメント、法律顧問はベーカー＆マッケンジー。オーロラは日本版蓄電池経済性分析ソフト「Chronos」でマーケットアドバイザーを務めた。稼働後は卸電力・需給調整市場・余力活用で取引する。"
        }
      ]
    },
    {
      "id": "n20261207_scix_buyer_requests_18",
      "image": "https://prcdn.freetls.fastly.net/release_image/195288/27/195288-27-ad6e260682ca7645f73e68b34e3e4bf2-2144x1715.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-07",
      "genre": "policy",
      "title": "蓄電所の買い手は「東京・権利渡し・高圧」志向、売り物は「九州・完成渡し」が多数 ─ 蓄電所マーケットのリクエスト18件と売り案件275件を集計（サイエンスエックス）",
      "subtitle": "12月4日時点の買主リクエスト18件のうち権利渡し10件・高圧14件・東京希望14件、一方で売り案件275件は完成渡し172件・九州75件と需給にミスマッチ",
      "sourceName": "PR TIMES（サイエンスエックス株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000027.000195288.html",
      "topics": [
        {
          "theme": "蓄電所のセカンダリー市場の需給",
          "conclusion": "買い手は東京エリアの権利（開発権）段階の案件を求める一方、売りに出ている案件は九州・完成渡しに偏っている。",
          "detail": "サイエンスエックスが売買マッチング「蓄電所マーケット」の買主リクエスト18件を集計。運転開始希望は2028年3月までが7件、電力手続きは本回答以降を条件とするものが4件。売り案件275件のうち負担金確定は63件（23%）、接続検討回答済は207件（75%）。同社の観測値で市場全体の統計ではない点に留意。"
        }
      ]
    },
    {
      "id": "n20261207_kyuden_td_grid_access_web",
      "image": "https://bessnews.jp/technology/standard/4636302405001/img/thumbnail.jpg",
      "date": "2026-12-07",
      "genre": "policy",
      "title": "九州電力送配電、高圧・特別高圧の系統アクセス申込みを2027年1月からWeb受付へ ─ 約2か月後に紙・郵送の受付を終了",
      "subtitle": "「系統アクセス申込受付システム（グリッドアクセスシステム）」で接続検討・接続契約など4手続をWeb化、運用開始から2か月程度後はWeb申込みのみ（正式開始日は未定）",
      "sourceName": "BESS NEWS（九州電力送配電の公表内容の解説）",
      "sourceUrl": "https://bessnews.jp/technology/standard/4636302405001/",
      "topics": [
        {
          "theme": "系統連系手続きのデジタル化",
          "conclusion": "九州エリアで高圧・特高の蓄電所を計画する事業者は、2027年春以降の接続検討・接続契約申込みがWeb前提となる。",
          "detail": "九州電力送配電が2026年12月7日に公表。対象は接続検討、接続検討要否確認依頼、接続契約、発電量調整供給兼基本契約の4手続。不備連絡・回答書・請求書の受領や進捗確認がWeb上で可能になり、利用料は無料（要アカウント登録）。受付開始時点で申込済みの手続は書面で継続。低圧連系の扱いや代行事業者のアカウント運用は未公表。"
        }
      ]
    },
    {
      "id": "n20261204_klab_nomuraya_lv_bess",
      "image": "https://voix.jp/biz/wp-content/uploads/sites/3/2026/12/thumb_20261204083139.png",
      "date": "2026-12-04",
      "genre": "entry",
      "title": "KLab、野村屋ホールディングスと業務提携し法人向け低圧系統用蓄電池の販売に参入",
      "subtitle": "ゲーム会社のKLabが、49.9kW低圧蓄電池25基（計約1.25MW）のパッケージを販売、専用サイト「KLab蓄電池」を開設し高圧蓄電所の取扱いも検討",
      "sourceName": "VOIX biz（KLabプレスリリースの解説）",
      "sourceUrl": "https://voix.jp/biz/news-analysis/183167/",
      "topics": [
        {
          "theme": "異業種からの低圧蓄電池販売参入",
          "conclusion": "KLabが野村屋HD開発の低圧系統用蓄電池の販売元となり、GPUサーバー事業の法人顧客基盤に投資商品として提案する。",
          "detail": "野村屋HDは1913年創業で、用地取得から設計・施工・保守までを一貫して手がけ、静岡県・栃木県など6拠点で約48MWを稼働。販売単位は出力49.9kW×25基の約1.25MWで、購入法人はアグリゲーター経由で運用する。KLabは提案から引渡しまでの窓口と「大胆な投資促進税制」活用支援を担い、ゲーム開発の知見を活かした管理画面の共同開発も協議中。"
        }
      ]
    },
    {
      "id": "n20261201_hirasol_tokyu_construction_tj_grid_fund",
      "image": "https://prcdn.freetls.fastly.net/release_image/85634/28/85634-28-1db223dcc5fdcacfbc8ba97d84f897d8-1920x1080.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-01",
      "genre": "capital",
      "title": "ヒラソル・エナジー、東急建設らと系統用蓄電所ファンド「TJグリッド合同会社」を組成 ─ 稼働中の蓄電所2カ所（計4MW）を取得",
      "subtitle": "GK-TKスキームで東急建設ほか1社・ヒラソルが出資し、ヒラソル開発の稼働中蓄電所2カ所を10月30日に取得、15年程度の長期運用を想定",
      "sourceName": "PR TIMES（ヒラソル・エナジー株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000028.000085634.html",
      "topics": [
        {
          "theme": "稼働済み蓄電所の流動化ファンド",
          "conclusion": "開発事業者が稼働済み蓄電所をファンドへ譲渡し、ゼネコン系投資家を呼び込む形で資産を流動化。",
          "detail": "営業者はTJグリッド合同会社、匿名組合契約締結は2026年10月16日、出資・取得は10月30日。ヒラソル・エナジーは匿名組合出資に加えアグリゲーター業務とアセットマネジメントを受託し、子会社ヒラソル電設がO&Mを担う。東急建設は2023年に系統用蓄電池事業に参入し、複数の高圧蓄電所を保有・運用している。所在地・容量（kWh）は非開示。"
        }
      ]
    },
    {
      "id": "n20261204_occto_large_generation_storage_loan",
      "image": "https://bessnews.jp/institutional/proffessional/4636003102001/img/thumbnail.jpg",
      "date": "2026-12-04",
      "genre": "policy",
      "title": "OCCTO、大規模な発電・蓄電設備の整備資金を貸し付ける業務を新設 ─ 定款・業務規程の変更が12月4日に経産大臣認可",
      "subtitle": "定款第5条に「認定大規模発電事業者」の発電・蓄電設備向け貸付け（十号）を新設、貸付総額の100分の4以上の純資産確保も規定（金利・審査基準・認定要件は未公表）",
      "sourceName": "BESS NEWS（OCCTO公表資料の解説）",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4636003102001/",
      "topics": [
        {
          "theme": "大規模蓄電所への公的貸付けの窓口",
          "conclusion": "OCCTOの定款・業務規程に、認定大規模発電事業者の発電・蓄電設備の整備・更新資金を貸し付ける業務が加わり、2026年12月4日に経済産業大臣の認可を受けた。",
          "detail": "定款は「発電等用電気工作物」を発電用と蓄電用の電気工作物と定義しており、新設の十号貸付けは定義上蓄電所も含む。基幹送変電設備向け貸付け（九号）も同時に新設。借入申請を受けOCCTOが条件を決め、事前に経産大臣へ通知する流れ。ただし金利・期間・審査基準や「認定大規模発電事業者」の認定要件は今回の規程類に書かれておらず、経産省側の資料待ち。"
        }
      ]
    },
    {
      "id": "n20261204_scix_chugoku_pumped_hydro_fcr2",
      "image": "https://prcdn.freetls.fastly.net/release_image/195288/23/195288-23-2d7ec7815913b2ba7d08cfe4132b5b2c-1424x1466.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-04",
      "genre": "policy",
      "title": "中国エリアの揚水停止計画で需給調整市場の募集量が増加 ─ 二次調整力①は12月1日から12MW→66MW（サイエンスエックス集計）",
      "subtitle": "中国電力NWが随契で確保する揚水（約15万kW）の一部停止で控除量が縮小、複合商品も231MW→305MWに増加。12月8日〜11日頃は必要量118MWの全量を市場調達の計画",
      "sourceName": "PR TIMES（サイエンスエックス株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000023.000195288.html",
      "topics": [
        {
          "theme": "揚水随契の停止と市場募集量",
          "conclusion": "中国エリアでは12月1日から、二次調整力①の市場募集量が12MWから66MWに、複合商品が231MWから305MWに増えた（12月2日朝時点の集計）。",
          "detail": "送配電会社は「必要量−市場外で確保した分」を市場で買うため、契約揚水が止まると蓄電池の応札機会が増える。中国電力NWの揚水（約15万kW、2027年3月末までの契約）は12月8日頃〜11日頃に停止予定で、その間は二次調整力①の必要量118MW全量を市場調達する計画。関西でも11月5日から揚水（47万kW）停止で二次①の募集量が48.6MW→228.6MWに増えている（2027年1月下旬まで）。"
        }
      ]
    },
    {
      "id": "n20261203_tekoma_kyushu_cod_tokyogas",
      "image": "https://prcdn.freetls.fastly.net/release_image/153068/7/153068-7-9e2624dad421106624e163a3a845a2df-1430x724.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-03",
      "genre": "operation",
      "title": "Tekoma Energy、九州エリアの高圧系統用蓄電池2件（長崎県・福岡県）が商業運転開始 ─ 東京ガスとアグリゲーション契約を締結",
      "subtitle": "高圧2MW/8MWh×2件が12月3日にCOD、東京ガスがアグリゲーターとして長期運用。同社初のCOD案件で、北海道120MWh・東北408MWh・東京640MWhも開発中",
      "sourceName": "PR TIMES（Tekoma Energy株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000007.000153068.html",
      "topics": [
        {
          "theme": "初のCODと東京ガスへの運用委託",
          "conclusion": "Tekoma Energyが九州エリアの高圧系統用蓄電池2件（各2MW/8MWh）で2026年12月3日に商業運転を開始し、JEPX等の電力市場での取引を始めた。",
          "detail": "対象は長崎県1件・福岡県1件（市町村は非公表）。Tekoma Energyが開発・保有・維持管理を担い、東京ガスがアグリゲーターとして長期にわたり各電力市場で運用する。同社にとって初めてCODを達成したBESSプロジェクトで、ほかに北海道で120MWh、東北で408MWh、東京で640MWhの蓄電池プロジェクトを開発中としている。"
        }
      ]
    },
    {
      "id": "n20261203_hexa_bibai_kumamoto_aurora",
      "date": "2026-12-03",
      "genre": "capital",
      "title": "ヘキサ・エネルギーサービス、北海道美唄市・熊本市の系統用蓄電池2件（計90MW）で三菱UFJ銀行のプロジェクト・ファイナンス初回融資 ─ オーロラが経済性分析を支援",
      "subtitle": "2件はハニカム3合同会社（美唄市）とハニカム11合同会社（熊本市）で、2023年度の長期脱炭素電源オークション落札案件",
      "sourceName": "PR TIMES（Aurora Energy Research）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000011.000167879.html",
      "topics": [
        {
          "theme": "融資実行と経済性分析",
          "conclusion": "ヘキサ・エネルギーサービスの系統用蓄電池2件（合計送電端容量90MW）で、三菱UFJ銀行とのプロジェクト・ファイナンス契約に基づく初回融資が実行された。",
          "detail": "対象は北海道美唄市（ハニカム3合同会社）と熊本県熊本市（ハニカム11合同会社）の2案件で、いずれも2023年度の長期脱炭素電源オークションで落札された。オーロラ・エナジー・リサーチは2案件の事業収益の分析と最適運用のシミュレーション等を実施した。ヘキサはI Squared Capitalグループの一員。"
        }
      ]
    },
    {
      "id": "n20261203_nc_ibigawa_tanigumi_ikeda",
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/133/161802-133-4f1f3f10432f74219216021c8c74acc4-850x636.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-03",
      "genre": "operation",
      "title": "日本蓄電池・リミックスポイント、岐阜県揖斐郡「NC揖斐川町谷汲名札蓄電所」（1,988kW/8,146kWh）が受電開始",
      "subtitle": "12月1日に受電開始、同じ揖斐郡の「NC池田町八幡蓄電所」（同規模）も同日に受電を開始",
      "sourceName": "PR TIMES（日本蓄電池）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000133.000161802.html",
      "topics": [
        {
          "theme": "受電開始の内容",
          "conclusion": "日本蓄電池は、リミックスポイントと共同で組成したファンドで開発する「NC揖斐川町谷汲名札蓄電所」の受電を2026年12月1日に開始した。",
          "detail": "定格出力1,988kW・容量8,146kWhで、TMEIC製PCSとCATL製蓄電池を採用し、設計・施工はワイ・ジャスト。同日には同じ岐阜県揖斐郡で「NC池田町八幡蓄電所」（1,988kW・8,146kWh、設計・施工はカンドー）も受電を開始した。需給調整市場・JEPX・容量市場での運用を想定している。"
        }
      ]
    },
    {
      "id": "n20261203_scix_hokkaido_primary_reserve_snow",
      "image": "https://prcdn.freetls.fastly.net/release_image/195288/24/195288-24-00d37e982f61ce1527500f9baf3cf0a3-2112x974.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-03",
      "genre": "policy",
      "title": "大雪予報の12月3日、北海道の一次調整力の応札が10月以降で最少に ─ 価格は3.42円から6.00円へ上昇（サイエンスエックス集計）",
      "subtitle": "複合商品は48コマ中47コマで応札が募集量に不足し、価格は2.71円から5.54円に上昇",
      "sourceName": "PR TIMES（サイエンスエックス）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000024.000195288.html",
      "topics": [
        {
          "theme": "北海道エリアの需給調整市場の動き",
          "conclusion": "2026年12月3日の北海道の一次調整力は応札が10月1日以降で最少となり、価格は前日の3.42円から6.00円に上昇した（EPRX速報値の集計）。",
          "detail": "二次調整力①は3.29円から6.09円、複合商品は2.71円から5.54円に上がり、複合商品の不足コマは前日の35から47に増えた。北海道は2026年度に揚水を契約で確保しておらず、必要量の全部を市場で調達している。当日は広域予備率が小さい見込みと2日前に公表されていた。夜10時以降は応札が戻り価格も低下した。"
        }
      ]
    },
    {
      "id": "n20261203_scix_jcstar_189",
      "image": "https://prcdn.freetls.fastly.net/release_image/195288/5/195288-5-5282653c81e61835323ffe20d15654d3-1900x1070.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-03",
      "genre": "policy",
      "title": "太陽光・蓄電池まわりのJC-STAR適合ラベルは189件、うち系統用65件 ─ 10件が2027年5月に満了（サイエンスエックス集計）",
      "subtitle": "IPA一覧の395件（11月12日更新）はすべて★1で★2以上は0件、蓄電・系統用のPCSは14件",
      "sourceName": "PR TIMES（サイエンスエックス）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000005.000195288.html",
      "topics": [
        {
          "theme": "JC-STAR取得状況の集計",
          "conclusion": "IPAの適合ラベル取得製品リスト395件のうち、太陽光・蓄電池まわりは189件で、系統用（高圧・特別高圧・蓄電所向け）は65件だった。",
          "detail": "残りは住宅用61件、産業用・判別できないもの63件。用途はIPAの一覧に欄がないため同社が分類した。2025年5月に取得した10件は、高圧・特別高圧の要件が始まる翌月の2027年5月6日〜27日に満了する。延長手続きの細則は11月15日時点で出ていない。低圧への要件適用は2027年10月1日から。"
        }
      ]
    },
    {
      "id": "n20261203_renon_ecube200b_jcstar",
      "image": "https://prcdn.freetls.fastly.net/release_image/185433/10/185433-10-c2bf416ec17b30c135e2fbdcd034dcda-1670x941.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-03",
      "genre": "policy",
      "title": "RENON POWER、低圧系統用蓄電池「ECube 200B」（200.7kWh）をJC-STAR★1適合ラベルの対象に追加",
      "subtitle": "既存の「ECube 215B」の登録に型式追加され、同社の対象製品は低圧から高圧まで4モデル（3登録）に",
      "sourceName": "PR TIMES（RENON POWER）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000010.000185433.html",
      "topics": [
        {
          "theme": "JC-STAR★1の型式追加",
          "conclusion": "RENON POWERの低圧系統用蓄電池「ECube 200B」が、JC-STAR★1適合ラベルの対象に加わった。",
          "detail": "11月17日に取得を発表した「ECube 215B」と同一の登録番号に掲載された。追加の対象は蓄電池本体のみで、組み合わせる49.9kWの外付けPCSやEMS、蓄電システム全体の適合を示すものではない。低圧は2027年10月以降の契約申込み受付分から、対象機器に★1取得製品の使用が求められる予定。"
        }
      ]
    },
    {
      "id": "n20261202_bluefield_kagoshima_bank",
      "image": "https://prcdn.freetls.fastly.net/release_image/174524/52/174524-52-f887af938db96d2f59536680ec83f1a8-1200x630.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-02",
      "genre": "capital",
      "title": "Bluefield Energy、鹿児島銀行とビジネスマッチング契約で提携 ─ 発電事業者へアグリゲーションを紹介",
      "subtitle": "鹿児島銀行の取引先の太陽光発電事業者を中心にFIP転換支援等を提供、今後は蓄電池の併設も視野",
      "sourceName": "PR TIMES（Bluefield Energy）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000052.000174524.html",
      "topics": [
        {
          "theme": "提携の内容",
          "conclusion": "系統用蓄電所のアグリゲーションも手がけるBluefield Energyが、鹿児島銀行とビジネスマッチング契約による提携を開始した。",
          "detail": "鹿児島銀行の取引先である太陽光発電事業者を中心に、アグリゲーションサービスやFIP転換支援を含む運用支援を紹介する。九州では出力制御が頻発しており、代表コメントではFIP転換に加え蓄電池の併設も視野に入れるとしている。同社は2026年4月に福岡オフィスを開設している。"
        }
      ]
    },
    {
      "id": "n20261202_occto_curtailment_review_tokyo",
      "image": "https://bessnews.jp/market/proffessional/4635803001001/img/thumbnail.jpg",
      "date": "2026-12-02",
      "genre": "policy",
      "title": "OCCTO、東京エリアの10月の再エネ出力抑制を「妥当」と検証 ─ 10月18日は計画最大134.0万kW、蓄電設備の充電は「対象設備無し」",
      "subtitle": "東京は10月に2日、北海道は6日（最大45.9万kW）、九州は9月に7日（最大386.1万kW）、6エリアとも妥当と評価",
      "sourceName": "BESS NEWS",
      "sourceUrl": "https://bessnews.jp/market/proffessional/4635803001001/",
      "topics": [
        {
          "theme": "出力抑制の検証と蓄電設備の扱い",
          "conclusion": "OCCTOは2026年12月2日、6エリアの再エネ出力抑制の検証結果を公表し、いずれの指令も妥当と評価した。",
          "detail": "検証項目には「需給バランス改善用の蓄電設備の充電」があり、北海道・東北・九州は制約分を除き最大限活用、東京・中国・四国は「対象設備無し」とされた。民間の系統用蓄電池がこの項目に数えられるかは検証資料からは確認できない。最大抑制量は計画時点の値で、実際に抑制した電力量ではない。"
        }
      ]
    },
    {
      "id": "n20261201_ria_primary_offline_nov",
      "image": "https://prcdn.freetls.fastly.net/release_image/193143/8/193143-8-fb37a9840556d1fb1fc0264510270076-2400x1260.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-01",
      "genre": "policy",
      "title": "需給調整市場の一次調整力（オフライン枠）、11月は全国2.80円で前月並み ─ 東京は約7割低下、関西は約3倍に上昇（RIA PARTNERS速報）",
      "subtitle": "東京4.06円→1.19円、関西1.98円→5.96円、全国の約定率は63.6%で、8月の9.63円比では71%低下",
      "sourceName": "PR TIMES（RIA PARTNERS）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000008.000193143.html",
      "topics": [
        {
          "theme": "2026年11月の取引実績（速報）",
          "conclusion": "一次調整力（オフライン枠）の2026年11月の加重平均約定単価は2.80円で、10月の2.69円からほぼ横ばいだった。",
          "detail": "エリア別では東北が4.29円から1.97円に低下し、中国は1.65円から4.38円に上昇した。一次調整力全体では、中部〜九州の募集量が685MWから826MWに増えた一方で応札量は942MWから936MWとほぼ同じで、応札倍率は1.37倍から1.13倍に低下した。関西では揚水随契機の停止計画が募集量に反映されている。"
        }
      ]
    },
    {
      "id": "n20261201_nc_chino_miyagawa",
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/129/161802-129-f409fbbf234e753ca9cf788f89ed68b0-850x636.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-12-01",
      "genre": "operation",
      "title": "日本蓄電池、長野県茅野市「NC茅野市宮川蓄電所」（1,983kW/8,146kWh）が受電開始",
      "subtitle": "11月30日に受電開始、TMEIC製PCSとCATL製蓄電池を採用し、設計・施工はワイ・ジャスト",
      "sourceName": "PR TIMES（日本蓄電池）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000129.000161802.html",
      "topics": [
        {
          "theme": "受電開始の内容",
          "conclusion": "日本蓄電池は、長野県茅野市の「NC茅野市宮川蓄電所」が2026年11月30日に受電を開始したと発表した。",
          "detail": "定格出力1,983kW・容量8,146kWhで、需給調整市場・JEPX・容量市場での運用を想定する。災害時に地域の電力供給を支える防災拠点としての機能も備えるとしている。設計・施工はワイ・ジャストが担当した。"
        }
      ]
    },
    {
      "id": "n20261130_taoke_nishimurayama_hiki",
      "image": "https://prcdn.freetls.fastly.net/release_image/103834/49/103834-49-688ae1099fb155cfd5bb610504b397e8-785x589.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-30",
      "genre": "operation",
      "title": "TAOKE ENERGY、山形県西村山郡と埼玉県比企郡の系統用蓄電所（各2MW/8.14MWh）が連系完了",
      "subtitle": "受電日はいずれも11月13日、今後はファンドの投資対象として運用しPOWER POOLがアグリゲーターを担う",
      "sourceName": "PR TIMES（TAOKE ENERGY）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000049.000103834.html",
      "topics": [
        {
          "theme": "連系完了の内容",
          "conclusion": "TAOKE ENERGYは、自社開発を進めてきた山形県西村山郡と埼玉県比企郡の系統用蓄電所2拠点の連系完了を発表した。",
          "detail": "いずれも定格出力2MW・定格容量8.14MWhで、受電日は2026年11月13日。埼玉県比企郡の案件はPP3号、山形県西村山郡の案件はPP4号に属し、ファンドの投資対象として運用する予定。電力市場でのアグリゲーター業務はグループ会社のPOWER POOLが担う。"
        }
      ]
    },
    {
      "id": "n20261126_tess_kokuei_okayama",
      "date": "2026-11-26",
      "genre": "epc",
      "title": "TESSグループ、コクエイから岡山市の系統用蓄電所（1,998kW/8,266kWh）の設置工事を受注",
      "subtitle": "PowerX製蓄電池2,742kWh×3台を採用し、納入は2027年7月の予定、納入後はTESSがアグリゲーションも提供予定",
      "sourceName": "PR TIMES（テスホールディングス）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000194.000143072.html",
      "topics": [
        {
          "theme": "受注の内容",
          "conclusion": "テスホールディングスの連結子会社テス・エンジニアリングが、コクエイから岡山県岡山市の系統用蓄電所の設置工事を受注した。",
          "detail": "コクエイは地盤改良工事・不動産・土木工事等を展開する岡山市の会社で、本件の運用事業者となる。PCS出力は1,998kW、容量は8,266kWh（PowerX製2,742kWh×3台）。TESSグループは中期経営計画「TX2030」で、2030年に累積施工容量700MWを目標に掲げている。"
        }
      ]
    },
    {
      "id": "n20261125_green_energy_togo",
      "image": "https://prcdn.freetls.fastly.net/release_image/71823/49/71823-49-3d4b364bf2f0de331f7731fcf68409d3-1600x840.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-25",
      "genre": "capital",
      "title": "グリーンエナジー＆カンパニー、愛知県東郷町の系統用蓄電所（1,999kW/8,146.8kWh）の売買契約を締結 ─ 全国22府県で計41件・約320MWhに",
      "subtitle": "100%子会社グリーンエナジー・プラスが中部地方に本店を置く企業に提供、2029年4月期までに累計1GWhの開発を目指す",
      "sourceName": "PR TIMES（グリーンエナジー＆カンパニー）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000049.000071823.html",
      "topics": [
        {
          "theme": "売買契約の内容",
          "conclusion": "グリーンエナジー＆カンパニーの100%子会社グリーンエナジー・プラスが、愛知県愛知郡東郷町の系統用蓄電所の売買契約を締結した。",
          "detail": "定格出力1,999kW・公称電力容量8,146.8kWhの蓄電所を、中部地方に本店を置く企業（社名非公表）に提供する。グループの系統用蓄電所は2026年11月10日時点で全国22府県に計41件（完成18件・受注済み23件）、合計約320MWh。同社は2023年に系統用蓄電所事業に着手した。"
        }
      ]
    },
    {
      "id": "n20261130_occto_supply_plan_2027_battery_sheet",
      "image": "https://bessnews.jp/institutional/proffessional/4635603102001/img/thumbnail.jpg",
      "date": "2026-11-30",
      "genre": "policy",
      "title": "2027年度供給計画の届出、蓄電池シートが「1ユニット1行」に ─ OCCTOが参考資料とエネ庁の記載要領を掲載",
      "subtitle": "蓄電所はユニットごとに行を分けて記載、入力欄は12→20に増加、2MW未満の蓄電所は全エリア合計10万kW未満なら記載対象外",
      "sourceName": "BESS NEWS",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4635603102001/",
      "topics": [
        {
          "theme": "供給計画の届出様式変更",
          "conclusion": "系統用蓄電所を持つ発電事業者は、2027年度供給計画で蓄電池の記載方法が変わる",
          "detail": "OCCTOは2026年11月30日、2027年度供給計画届出書の参考資料（ライセンス別5種）と資源エネルギー庁の記載要領・運用要領・計上ガイドラインを掲載。発電事業者向けでは蓄電池シートが1ユニット1行の様式に変わり、チェック項目の追加と補修計画等の入力欄の増加（12→20）もある。認可出力2,000kW未満の蓄電所は、全エリア合計が10万kW未満なら一部の表の記載対象外となる扱いを継続する。"
        }
      ]
    },
    {
      "id": "n20261130_kepco_td_ehv_battery_charge_stop_spec",
      "image": "https://bessnews.jp/technology/standard/4635602405001/img/thumbnail.jpg",
      "date": "2026-11-30",
      "genre": "policy",
      "title": "関西電力送配電、特高連系の蓄電所に「周波数低下時の充電停止機能」の仕様書を制定 ─ 停止は整定時限＋600ms程度以内",
      "subtitle": "60Hz系統で57.0〜60.0Hz（0.1Hz刻み）の整定、停止後もPCSは運転継続、適用時期は仕様書に未記載",
      "sourceName": "BESS NEWS（関西電力送配電の公表資料を解説）",
      "sourceUrl": "https://bessnews.jp/technology/standard/4635602405001/",
      "topics": [
        {
          "theme": "特高蓄電所の系統連系要件",
          "conclusion": "揚水動力の減少を補うため、周波数低下時に蓄電池の充電を自動停止させる機能の中身が数値で決まった",
          "detail": "関西電力送配電は2026年11月30日、特別高圧系統に連系する蓄電設備に求める充電停止機能の仕様書（8頁）を制定。周波数低下リレー（UFR）から集約装置等を介してPCSに停止信号を送る方式が基本で、停止完了まで整定時限＋550〜600ms程度以内、整定は最低2組を切替可能とする。逆潮流なし・再エネ併設の変動緩和用などは対象外。N−1充電停止装置とは別の機能。"
        }
      ]
    },
    {
      "id": "n20261130_kuradashi_gero_namegawa_start",
      "image": "https://prcdn.freetls.fastly.net/release_image/14485/755/14485-755-8efcd6231ac023e84e148554e60cac88-2834x584.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-30",
      "genre": "operation",
      "title": "クラダシ、辻・本郷スマートアセットと共同運営の「岐阜下呂蓄電所」「埼玉滑川蓄電所」が稼働しJEPX取引を開始",
      "subtitle": "各2MW/8MWhの2拠点が稼働し、合同会社クラダシ・インベストメントの3案件のうち2案件が運用段階へ",
      "sourceName": "株式会社クラダシ（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000755.000014485.html",
      "topics": [
        {
          "theme": "異業種参入企業の蓄電所稼働",
          "conclusion": "GK-TKスキームの合弁案件が開発から運用へ移行、今後は需給調整市場への参入を準備",
          "detail": "クラダシは2026年11月30日、辻・本郷スマートアセットと共同出資する合同会社クラダシ・インベストメントの「岐阜下呂蓄電所」（受電10月2日、JEPX取引11月20日開始）と「埼玉滑川蓄電所」（受電11月10日、JEPX取引11月24日開始）が稼働したと発表。いずれも2MW/8MWhで、アグリゲーターは下呂が東芝、滑川がSustech。残る熊本案件の開発も進める。"
        }
      ]
    },
    {
      "id": "n20261130_taoke_ota_nishinagaoka_lfc_market",
      "image": "https://prcdn.freetls.fastly.net/release_image/103834/48/103834-48-2d88bc0479b23d02e27b4d20ccb48fae-1200x630.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-30",
      "genre": "operation",
      "title": "TAOKE ENERGY、群馬県太田市西長岡町の2MW高圧蓄電所が需給調整市場（一次調整力オフライン）で運用開始",
      "subtitle": "外部事業者向け販売案件の2MW/8.14MWh蓄電所が11月1日から一次調整力（オフライン）で運用",
      "sourceName": "TAOKE ENERGY株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000048.000103834.html",
      "topics": [
        {
          "theme": "販売案件の市場参入",
          "conclusion": "自社EMSで一次調整力の応動要件に対応し、関東エリアでの市場参入実績を拡充",
          "detail": "TAOKE ENERGYは2026年11月30日、外部事業者向けの販売案件として開発・システム構築した群馬県太田市西長岡町の高圧蓄電所（定格2MW・8.14MWh）が、11月1日から需給調整市場の一次調整力（オフライン）で運用を開始したと発表。設計・構築（SI）、エネルギーマネジメント（EM）、市場運用支援（AG）を一貫提供する体制で、全国で開発と市場参入を進める。"
        }
      ]
    },
    {
      "id": "n20261130_taoke_tahara_fund1_market",
      "image": "https://prcdn.freetls.fastly.net/release_image/103834/50/103834-50-b7a83f9e65b9ddc00765bc79037b75f0-1494x1120.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-30",
      "genre": "operation",
      "title": "TAOKE ENERGY、第一号ファンドの愛知県田原市六連町2MW高圧蓄電所が需給調整市場で運用開始",
      "subtitle": "合同会社ジャパンパワーストレージⅠ（PP6）のGK-TKスキーム案件が11月12日から需給調整市場で運用",
      "sourceName": "TAOKE ENERGY株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000050.000103834.html",
      "topics": [
        {
          "theme": "蓄電所ファンドの運用実績",
          "conclusion": "外部資金を活用する第一号ファンドで市場運用実績が積み上がる",
          "detail": "TAOKE ENERGYは2026年11月30日、第一号ファンド（PP6）である合同会社ジャパンパワーストレージⅠを通じて開発した愛知県田原市六連町の2MW高圧蓄電所が、11月12日から需給調整市場で運用を開始したと発表。GK-TKスキームによる蓄電所ファンド事業の一環で、今後も外部資金を活用して全国で開発と市場参入を進め、投資家・事業パートナーとの連携を深めるとしている。"
        }
      ]
    },
    {
      "id": "n20261130_nipponchikudenchi_ouchi_karatsu_receiving",
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/128/161802-128-687eba0579db6eef0cc770fdc83892d8-424x318.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-30",
      "genre": "operation",
      "title": "日本蓄電池、佐賀県唐津市「NC相知町長部田蓄電所」（1,983kW/8,146kWh）が受電開始",
      "subtitle": "ダイヘン製システム（CATL電池）を採用、施工はクラフティア、11月27日に受電開始",
      "sourceName": "日本蓄電池株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000128.000161802.html",
      "topics": [
        {
          "theme": "九州エリアの新規蓄電所",
          "conclusion": "NCシリーズの九州案件が受電を開始し、JEPX・需給調整市場・容量市場での運用へ",
          "detail": "日本蓄電池は2026年11月30日、佐賀県唐津市に建設した系統用蓄電施設「NC相知町長部田蓄電所」（定格出力1,983kW・容量8,146kWh）が11月27日に受電を開始したと発表。蓄電池システムはダイヘン製（蓄電池セルはCATL）、設計・施工はクラフティア。JEPX、需給調整市場、容量市場に対応し、災害時の地域防災拠点としての機能も備えるとしている。"
        }
      ]
    },
    {
      "id": "n20261127_tso3_jcstar_takuso_yakkan_application",
      "image": "https://bessnews.jp/technology/standard/4635302405001/img/thumbnail.jpg",
      "date": "2026-11-27",
      "genre": "policy",
      "title": "蓄電所のIP通信機器にJC-STAR★1、関西・中部・北陸の送配電3社が託送供給等約款の変更認可を申請 ─ 2027年4月1日実施予定",
      "subtitle": "関西電力送配電・中部電力PG・北陸電力送配電が11月27日、系統連系技術要件の見直し（サイバーセキュリティ・電圧変動対策）を約款に反映して申請、関西はJC-STAR★1以上の機器使用を供給条件に明記",
      "sourceName": "bessnews（関西電力送配電・中部電力パワーグリッド・北陸電力送配電の申請文書に基づく解説記事）",
      "sourceUrl": "https://bessnews.jp/technology/standard/4635302405001/",
      "topics": [
        { "theme": "JC-STAR要件が送配電会社との契約条件へ", "conclusion": "ガイドライン改定案段階だったJC-STAR★1要件が託送供給等約款に入り、2027年4月以降に連系する蓄電所ではPCS・EMS等の★1取得が接続条件になる見通し", "detail": "3社は同日、需要側の系統接続規律（空押さえ対策）と系統連系技術要件の見直しを柱に経済産業大臣へ変更認可を申請。関西電力送配電はOCCTOグリッドコード検討会の方針を受け「JC-STAR★1以上」の取得機器使用を明記。中部電力PGは特高送電線の最小適用サイズを80mm2から160mm2へ変える見直しも申請。対象機器の範囲など細部は未確定で、調達仕様への反映が求められる。" }
      ]
    },
    {
      "id": "n20261127_sciencex_bess_listing_260_market_data",
      "image": "https://prcdn.freetls.fastly.net/release_image/195288/3/195288-3-5eebd058705a13c0d901a67387a4403d-2085x1086.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-27",
      "genre": "policy",
      "title": "サイエンスエックス、系統用蓄電池の売り案件260件（計2,131MW）を集計 ─ 九州が69件、回答書の工期の中央値は18か月",
      "subtitle": "11月26日時点で販売中260件・2,131MW（4,788MWh）、高圧81%・特高18%、接続検討回答済が74%、連系までの月数中央値は高圧12か月・特高30.5か月",
      "sourceName": "サイエンスエックス株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000003.000195288.html",
      "topics": [
        { "theme": "蓄電所の売り案件市場の実態", "conclusion": "流通する売り案件は九州・東京・中部に集中し、特高は権利譲渡、高圧は完成渡しが主流", "detail": "管内別件数は九州69・東京64・中部57、合計出力は九州959MWが最大。高圧210件中168件が完成渡し、特高47件中43件が権利譲渡。負担金確定まで進んだ案件は24%、連系済は2%。運転開始予定は2027年度上期が31%と最多。同社の観測データであり市場全体の統計ではない点に留意。集計は毎朝更新されCSVでも提供。" }
      ]
    },
    {
      "id": "n20261126_growup_kaseguri_negapos",
      "image": "https://prcdn.freetls.fastly.net/release_image/188531/5/188531-5-f80e6722bf9a683867b62812a2922f56-1000x500.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-26",
      "genre": "entry",
      "title": "グローアップ、AIアグリゲーション「かせぐり」で需給調整市場のネガポジ運用を開始 ─ 入札量は最大で定格出力の2倍",
      "subtitle": "放電（ポジワット）に加え充電抑制（ネガワット）も調整力として供出、高圧・低圧の既設・計画中蓄電池も事前審査で切り替え可能",
      "sourceName": "株式会社グローアップ（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000005.000188531.html",
      "topics": [
        { "theme": "ΔkW単価下落局面での運用高度化", "conclusion": "一次調整力の価格上限が15円→10円/kWに下がる中、ネガポジ運用で入札機会と入札量を広げ収益向上を狙う", "detail": "充電中も市場から退出せず入札を継続でき、入札量は最大で定格出力の約2倍。容量市場、JEPXアービトラージ、三次調整力、自社AIによる一次調整力の約定率向上と組み合わせる。EPC事業者向けに物件別収益シミュレーションを提供し提携を募集。同社は2026年6月に中部エリアの高圧蓄電所を取得、10月連系、11月JEPX運用開始、2027年1月以降に需給調整市場参入予定。" }
      ]
    },
    {
      "id": "n20261126_nipponchikudenchi_omaezaki_ikeshinden_eprx",
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/127/161802-127-8e32c826b5d2fcd15986071a409739ea-864x648.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-26",
      "genre": "operation",
      "title": "日本蓄電池、静岡県御前崎市「NC御前崎市池新田蓄電所」（1,997kW/8,128kWh）が需給調整市場で運用開始",
      "subtitle": "HUAWEI製蓄電池を採用し11月25日から需給調整市場で運用、アグリゲーターはデジタルグリッド。同日に出雲市国富町・愛荘町の2蓄電所も受電開始を発表",
      "sourceName": "日本蓄電池株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000127.000161802.html",
      "topics": [
        { "theme": "高圧蓄電所の需給調整市場参入", "conclusion": "日本蓄電池×デジタルグリッドの協業モデルで、中部エリアの高圧蓄電所が需給調整市場の運用を開始", "detail": "日本蓄電池が開発・運用・現場管理、デジタルグリッドがDGPを活用したアグリゲーションと市場参入支援を担う。同社は11月26日、島根県出雲市「NC出雲市国富町蓄電所」と滋賀県愛知郡「NC愛知郡愛荘町蓄電所」の受電開始も発表しており、JEPX・需給調整市場・容量市場・防災支援を連携させた全国展開を進めている。" }
      ]
    },
    {
      "id": "n20261125_occto_capacity_additional_auction_2027_dr_backfill",
      "image": "https://bessnews.jp/institutional/proffessional/4635103102002/img/thumbnail.jpg",
      "date": "2026-11-25",
      "genre": "policy",
      "title": "容量市場の2027年度追加オークション、発動指令電源の退出分を追加募集へ ─ 応札は2027年6月2日〜14日の予定",
      "subtitle": "OCCTO第78回容量市場の在り方等に関する検討会（11/25・書面）で、発動指令電源の市場退出分を上限に追加募集する「充当措置」を新設する募集要綱案と日程が示された",
      "sourceName": "bessnews（OCCTO「第78回 容量市場の在り方等に関する検討会」資料3に基づく解説記事）",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4635103102002/",
      "topics": [
        { "theme": "発動指令電源の充当措置と追加オークション日程", "conclusion": "調達オークションを開かない供給区域でも、発動指令電源の退出があれば退出分を上限に追加募集。約定価格は2028年度メインオークションのエリアプライス", "detail": "2027年度追加オークション（対象実需給年度2028年度）の要綱案・約款案は12月2日〜15日に意見募集、2027年3月1日から参加登録、4月16日〜30日に期待容量登録、6月2日〜14日に応札受付、7月末頃に約定結果公表の予定。指標価格見直しに伴う容量拠出金の影響緩和措置の適用や、実効性テストの代替報告要件の緩和（2027年度テストから）も盛り込まれた。安定電源の蓄電池は期待容量の再登録が必要。" }
      ]
    },
    {
      "id": "n20261125_occto_ltdecarb_auction4_battery_cap_price_correction",
      "image": "https://bessnews.jp/institutional/proffessional/4635103102001/img/thumbnail.jpg",
      "date": "2026-11-25",
      "genre": "policy",
      "title": "第4回長期脱炭素電源オークション、蓄電池の上限価格に誤り ─ 四国は467円/kW/年引き下げ、意見募集は12月8日まで",
      "subtitle": "OCCTOが9月2日公表の募集要綱・約款の改定案で意見募集を開始、蓄電池の上限は四国71,621→71,154円/kW/年、中国71,154→71,211円/kW/年に修正、応札受付は2027年1月19日〜26日予定",
      "sourceName": "bessnews（OCCTO「長期脱炭素電源オークション募集要綱・約款の改定案に関する意見募集」に基づく解説記事）",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4635103102001/",
      "topics": [
        { "theme": "蓄電池（新設）上限価格のエリア別修正", "conclusion": "要綱記載の上限価格の一部誤りを修正。蓄電池の上限範囲は71,140〜74,906円/kW/年となり、動くのは中国（+57円）と四国（−467円）のみ", "detail": "改定は電力安定供給WG（第7回10/7・第8回11/24）の議論に対応するためで、変更点は上限価格の修正と、LNG専焼火力の「還付の固定化」追記の2点。蓄電池の還付ルールは変わらない。四国で10万kWの案件なら上限いっぱいの契約金額の天井が年4,670万円下がる計算。期待容量の登録は12月9日〜15日の予定。" }
      ]
    },
    {
      "id": "n20261118_chubu_pg_lv_battery_pcs_ramp_5sec",
      "image": "https://bessnews.jp/technology/standard/4634402405001/img/thumbnail.jpg",
      "date": "2026-11-18",
      "genre": "policy",
      "title": "中部電力PG、低圧の系統用蓄電池にもPCS出力変化速度「0→100%に5秒以上」を要求 ─ 11月18日から即日適用",
      "subtitle": "中部電力パワーグリッドが逆潮流する低圧蓄電設備にもPCS出力の0%⇔100%変化を5秒以上とする設定を求め、公表当日の2026年11月18日から適用（高圧は2024年11月28日から適用済み）",
      "sourceName": "bessnews（中部電力パワーグリッド「蓄電設備の出力変化速度に関するお願い」に基づく解説記事）",
      "sourceUrl": "https://bessnews.jp/technology/standard/4634402405001/",
      "topics": [
        { "theme": "中部エリア低圧蓄電池の連系要件", "conclusion": "中部エリアで今後申込む低圧案件は、PCSが「5秒以上・ランプ20%/秒以下・ステップ10%以下」に設定できる機種であることが前提に", "detail": "条件は充電・放電、増加・減少の両方向に適用。関連資料PDFにはお知らせページに無いランプ20%/秒以下の条件もある。低圧はパッケージ製品にPCSが組み込まれ、ランプ率等を利用者側で変更できない機種もあるため、機種選定と系統連系の契約申込に影響する。高圧は運転力率80〜100%の設定も求められる。" }
      ]
    },
    {
      "id": "n20261126_sciencex_aggregator_count_series",
      "image": "https://prcdn.freetls.fastly.net/release_image/195288/4/195288-4-8c1aea6b2e4abb4c49de507486da8c74-2016x1080.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-26",
      "genre": "policy",
      "title": "サイエンスエックス、アグリゲーターを数える連載を開始 ─ 届出187社のうち需給調整市場の取引会員は115社",
      "subtitle": "資源エネルギー庁の特定卸供給事業者一覧とEPRX取引会員一覧を集計、届出187社（10/30時点）のうち取引会員115社、62社は事業開始から1年未満、預かり量を数字で公表するのは約76社中9社",
      "sourceName": "サイエンスエックス株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000004.000195288.html",
      "topics": [
        { "theme": "アグリゲーター市場の公表データ集計", "conclusion": "アグリゲーターの届出は許可ではなく運用能力は問われない。公表資料では会社ごとの成績や乗り換え手順は分からない", "detail": "入札資格を持つ126社のうち2025年度に実際に入札したのは56社（2026年3月末・EPRX公表資料）。取引会員一覧には11月20日時点で156社が掲載。連載は名簿編・預かり量編・値付け編（上限価格が1年で半分に）・海外編・乗り換え編の6本構成で、事業者がアグリゲーターを選ぶ際の判断材料を整理している。" }
      ]
    },
    {
      "id": "n20261125_sciencex_market_note_flash_oct_fcr",
      "image": "https://prcdn.freetls.fastly.net/release_image/195288/2/195288-2-f71ca9d5f1de0259a50b21a490439419-1600x1206.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-25",
      "genre": "policy",
      "title": "需給調整市場の一次調整力（オンライン）、2026年10月は応札倍率145.9%・平均落札価格3.22円 ─ サイエンスエックス「蓄電所の市場ノート」に毎朝更新の速報",
      "subtitle": "EPRX・JEPX公表データの集計で、一次調整力（オンライン）は9月→10月で応札倍率124.3%→145.9%、平均落札価格3.42円→3.22円/kW・30分、11月1〜24日は130.6%・2.91円",
      "sourceName": "サイエンスエックス株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000002.000195288.html",
      "topics": [
        { "theme": "蓄電所の収益市場データ（2026年10〜11月）", "conclusion": "一次調整力の価格は低下傾向が続き、11月は2.91円まで下落。一方で三次調整力②は3.81円（前月2.22円）に上昇", "detail": "一次調整力（オフライン）は平均落札価格5.80円→2.69円で、応札倍率92.4%と募集未達。JEPXでは10月の高い4時間と安い4時間の値差が東京17.14円/kWh・九州19.30円/kWh、システムプライス月平均22.51円/kWh。11月1〜24日はシステムプライス平均28.41円、値差は東京17.92円・九州23.98円に拡大している。" }
      ]
    },
    {
      "id": "n20261125_maris_bessroom_mini_lv_bess",
      "image": "https://prcdn.freetls.fastly.net/release_image/188178/6/188178-6-ad519eda0a1583f7158461650ba6f0e7-519x201.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-25",
      "genre": "entry",
      "title": "MARIS it up.、低圧系統用蓄電池の非公開案件を1基から紹介する「BESSROOM mini」を公開",
      "subtitle": "高圧系統用蓄電池案件の流通を手掛けてきたMARIS it up.（横浜市）が、法人・個人向けに低圧案件の紹介・収益シミュレーション・購入相談を行う「BESSROOM mini」のサービスサイトを公開",
      "sourceName": "株式会社MARIS it up.（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000006.000188178.html",
      "topics": [
        { "theme": "低圧蓄電所の案件流通サービス", "conclusion": "高圧向けBESSROOMの仕組みとネットワークを活用し、一般公開されていない低圧案件を購入希望者の条件に合わせて個別に案内", "detail": "土地・権利関係、電力会社との手続き状況、分割規制への該当可能性、工事条件、運転開始時期などを事前確認し、控えめ・標準・好調の複数シナリオで収益シミュレーションを提示。設備価格、運用会社、手数料、保守費用、土地賃料なども購入前に確認できるようにする。個人の資産運用目的の購入検討にも対応する。" }
      ]
    },
    {
      "id": "n20261124_japan_branding_bess_webinar_series",
      "image": "https://prcdn.freetls.fastly.net/release_image/181124/287/181124-287-52af3abcb71e433b02e9738a26683bec-1672x875.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-24",
      "genre": "policy",
      "title": "ジャパンブランディング、国内外の蓄電池制度・事例を読み解くウェビナーを連続開催（最新回：ドイツの25GW接続承認）",
      "subtitle": "GUS Technology蓄電池の日本総代理店ジャパンブランディングが、ドイツ・英国・豪州・テキサス・カリフォルニア・台湾/韓国の制度や国内事例を題材にしたウェビナー告知をほぼ毎日配信",
      "sourceName": "ジャパンブランディング株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000287.000181124.html",
      "topics": [
        { "theme": "海外制度・国内事例の連続ウェビナー", "conclusion": "海外の市場設計・制度整備と国内の失敗パターン・地域モデルをテーマに、11月中旬からほぼ毎日ウェビナー告知を配信", "detail": "最新回（11/24）はドイツで約3800件・25GW・46GWhの系統接続が1年で承認された背景を解説。11月中旬以降、英国のキャップ・アンド・フロア制度、豪州ホーンズデール、容量市場のないテキサス、約13,000MWのカリフォルニア、台湾と韓国の政策比較、国の審議会資料に見る5つの失敗パターン、岐阜県恵那市の地産地消モデル、関西電力・中国電力の自社蓄電所なども題材にしている。" }
      ]
    },
    {
      "id": "n20261124_sciencex_bess_market_279deals",
      "image": "https://prcdn.freetls.fastly.net/release_image/195288/1/195288-1-663c66b640c97cc30de2075a6c96f52a-1600x1242.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-24",
      "genre": "entry",
      "title": "サイエンスエックス「蓄電所マーケット」、系統用蓄電池の売り案件279件を登録なしで一覧化",
      "subtitle": "蓄電所の売買マッチング「蓄電所マーケット」が9管内・38都道府県の売り案件279件（11/23時点）を登録なしで公開、条件別の入口と案件比較機能を追加",
      "sourceName": "サイエンスエックス株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000001.000195288.html",
      "topics": [
        { "theme": "蓄電所の流通（セカンダリー）市場", "conclusion": "系統用蓄電池案件の売買プラットフォームで、公開案件数が279件規模に", "detail": "系統用蓄電池を買いたい会社と売りたい会社をつなぐ「蓄電所マーケット」に、条件ごとの入口と案件を横に並べて比べる機能など3つの機能を追加。2026年11月23日時点で9管内・38都道府県の279件を掲載し、価格・資料・質疑は無料登録後に閲覧できる。日本語と英語の頁を用意し、海外投資家も対象とする。" }
      ]
    },
    {
      "id": "n20261120_ssk_seminar_r9_tax_subsidy",
      "image": "https://prcdn.freetls.fastly.net/release_image/32407/4781/32407-4781-0613f0820461858ebf2333ae2c5d0395-1672x941.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-20",
      "genre": "policy",
      "title": "新社会システム総合研究所、「令和9年度に向けた発電・蓄電設備に対する税制優遇・補助金」セミナーを12月22日に開催",
      "subtitle": "SSKがKKRコンサルティング・山田純也税理士事務所の講師陣による発電・蓄電設備の税制優遇・補助金セミナーを2026年12月22日に開催、新制度「特定生産性向上設備等投資促進税制」も解説",
      "sourceName": "株式会社新社会システム総合研究所（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000004781.000032407.html",
      "topics": [
        { "theme": "蓄電設備の税制・補助金", "conclusion": "令和9年度に向けた発電・蓄電設備向け税制優遇と補助金の最新情報を整理するセミナー", "detail": "ビジネスセミナーを企画するSSKが、KKRコンサルティング／山田純也税理士事務所の山田純也氏・池田美香氏を講師に、発電・蓄電設備に対する税制優遇と補助金を解説するセミナーを12月22日に開催する。新制度「特定生産性向上設備等投資促進税制」の最新情報も取り上げる。" }
      ]
    },
    {
      "id": "n20261120_riapartners_bluehour_datacenter_conversion",
      "image": "https://prcdn.freetls.fastly.net/release_image/193143/7/193143-7-113dce7bf1e8be7605a3b25218812e82-2400x1260.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-20",
      "genre": "entry",
      "title": "RIA PARTNERSのBLUEHOUR、蓄電池開発用地の「データセンター転用の見立て」を開始",
      "subtitle": "系統用蓄電池案件の取引プラットフォームBLUEHOURが、接続検討の回答書と用地条件から蓄電池用地のデータセンター転用可否を推論するサービスを開始（協力パートナー先着5社は無料）",
      "sourceName": "RIA PARTNERS株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000007.000193143.html",
      "topics": [
        { "theme": "蓄電池用地とデータセンター需要", "conclusion": "系統接続枠を持つ蓄電池用地を、電力を求めるデータセンター用地として評価する動き", "detail": "生成AIの広がりでデータセンターの用地探しは「電気をいつ・どれだけ受けられるか」が最初の関門となっている。BLUEHOURは接続検討の情報を持つ蓄電池用地について、回答書と用地条件から転用を進める価値があるかを決まった型で推論する。データセンター用地の「買いたい条件」の登録も開始した。" }
      ]
    },
    {
      "id": "n20261119_powerx_averroes_gcc_partnership",
      "image": "https://prcdn.freetls.fastly.net/release_image/109041/286/109041-286-eb7638d1f37548d12458daae35b3c274-1920x1080.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-19",
      "genre": "capital",
      "title": "パワーエックス、ドバイのAverroes社と中東湾岸地域での蓄電システム共同販売でパートナーシップ契約",
      "subtitle": "パワーエックスがAverroes Tech Manufacturing（UAE・ドバイ）とGCC諸国で「Mega Power」シリーズを共同販売するパートナーシップ契約を締結（法的拘束力なし、個別案件ごとに最終契約）",
      "sourceName": "株式会社パワーエックス（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000286.000109041.html",
      "topics": [
        { "theme": "国産蓄電池メーカーの海外展開", "conclusion": "パワーエックスが中東湾岸地域で蓄電システムの販売網づくりに着手", "detail": "両社は湾岸地域で蓄電システムの導入案件を共同で発掘し顧客提案を進める。パワーエックスは製品供給とシステム設計・技術仕様の策定、Averroes社は顧客対応・現地許認可・設置工事・アフターサービスを担当。10フィート型「Mega Power 2500」や20フィート型「Mega Power 4000」などを提案する。契約に法的拘束力はなく、販売・供給は個別案件の最終契約が条件。" }
      ]
    },
    {
      "id": "n20261124_nippon_chikudenchi_nc_fuji_obuchi",
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/124/161802-124-f17874b9caabb76e655652c957bf1426-850x566.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-24",
      "genre": "epc",
      "title": "日本蓄電池、静岡県富士市「NC富士市大渕蓄電所」で蓄電池設置を開始",
      "subtitle": "日本蓄電池が開発中の「NC富士市大渕蓄電所」（静岡県富士市）で系統用蓄電池の設置を実施、需給調整市場・JEPX・容量市場での運用を想定",
      "sourceName": "日本蓄電池株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000124.000161802.html",
      "topics": [
        { "theme": "NCシリーズ蓄電所の新規施設", "conclusion": "日本蓄電池が静岡県富士市で新たな蓄電所の蓄電池設置段階に到達", "detail": "日本蓄電池は「NC○○蓄電所」の命名で全国に系統用蓄電所を展開しており、今回は静岡県富士市の「NC富士市大渕蓄電所」で蓄電池を設置したと発表。用地選定から電力会社との調整、蓄電池選定・導入、蓄電所構築までを一貫して手がけ、需給調整市場・JEPX・容量市場への対応や再エネ出力平準化を用途に掲げる。" }
      ]
    },
    {
      "id": "n20261120_hanwha_japan_lowvoltage_bess_entry",
      "image": "https://prcdn.freetls.fastly.net/release_image/9490/253/9490-253-ed6e064186321d32f0baf01fe2c5448b-1372x913.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-20",
      "genre": "entry",
      "title": "ハンファジャパン、低圧系統用蓄電池事業に本格参入 ─ アグリゲーターにBluefield Energy",
      "subtitle": "ハンファジャパンがSolaX製蓄電池（261kWh）・エナジー・ソリューションズのEMS・Bluefield Energyのアグリゲーションを束ねたワンストップ体制で低圧系統用蓄電池事業に本格参入",
      "sourceName": "ハンファジャパン株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000253.000009490.html",
      "topics": [
        { "theme": "太陽光大手の低圧BESS参入", "conclusion": "ハンファジャパンが事業化検討から市場運用・保守までを統括する低圧系統用蓄電池の包括支援体制を構築", "detail": "蓄電池メーカー、販売店、EMS事業者、アグリゲーターと連携し、同社が事業全体を統括する。蓄電池はSolaX「SolaX TRENE」（261kWh）、EMSはエナジー・ソリューションズ、アグリゲーターはBluefield Energyが担い、同日Bluefield Energyも参画を発表。火災リスクや静音性など設置環境への配慮と長期運用体制を重視するとしている。" }
      ]
    },
    {
      "id": "n20261120_digitalgrid_aggregation_150mw",
      "image": "https://prcdn.freetls.fastly.net/release_image/45726/72/45726-72-8eab386b8d28c067f9d85b320e9552e7-1281x766.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-20",
      "genre": "operation",
      "title": "デジタルグリッド、需給調整市場に参入した系統用蓄電池アグリゲーション容量が150MWを突破",
      "subtitle": "デジタルグリッドの運用受託で需給調整市場に参入済みの系統用蓄電池容量が2026年11月19日に150MW超、取扱総容量は11月4日に250MWを突破",
      "sourceName": "デジタルグリッド株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000072.000045726.html",
      "topics": [
        { "theme": "アグリゲーターの運用規模拡大", "conclusion": "デジタルグリッドが需給調整市場への初参入から1年5カ月で参入済み容量150MWを達成", "detail": "同社が取り扱う系統用蓄電池の総容量は2026年11月4日に250MWを突破し、そのうち約150MWが需給調整市場で運用を開始。11月19日に参入済み容量が150MWを超えた。運用受託型のアグリゲーションで、自社保有蓄電所（出雲古志蓄電所など）と合わせて運用規模を拡大している。" }
      ]
    },
    {
      "id": "n20261119_osakagas_sonnedix_oita_hybrid_bess",
      "image": "https://prcdn.freetls.fastly.net/release_image/139670/286/139670-286-397d67f471f70e5a3e442665b5d0f697-1200x675.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-19",
      "genre": "operation",
      "title": "大阪ガス・ソネディックス、大分市の太陽光発電所併設蓄電池（約30MW/125MWh）が商業運転開始",
      "subtitle": "大阪ガスとソネディックス・ジャパンの共同出資会社が大分市の39MW太陽光発電所に約30MW/約125MWhの蓄電池を併設し商業運転開始、EPCは東芝・蓄電池はTesla「Megapack」",
      "sourceName": "Daigasグループ（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000286.000139670.html",
      "topics": [
        { "theme": "国内最大級の再エネ併設型蓄電池", "conclusion": "FIP転換太陽光への大型蓄電池併設が稼働、大阪ガスが市場取引・遠隔運用を担う", "detail": "ソネディックス・ジャパンが11月16日に運転開始を発表し、大阪ガスも11月19日に商業運転開始を発表。ソネディックスにとって国内初のBESS案件で、2025年10月に着工、東芝がEPC、Tesla JapanがMegapackを納入した。運転後の市場取引と運用管理は大阪ガスが担い、同社の系統用・再エネ併設型を合わせた蓄電池運用規模は300MWを超えたという。" }
      ]
    },
    {
      "id": "n20261119_sustainable_hd_16_bess_projects",
      "image": "https://prcdn.freetls.fastly.net/release_image/96742/176/96742-176-7afdb64e8a939053487d8ec6de316e79-3900x3900.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-19",
      "genre": "entry",
      "title": "サステナブルホールディングス、系統用蓄電池16案件を4エリアで推進 ─ 関西電力エリアでも7件を計画",
      "subtitle": "サステナブルHDが東京・中国・中部・九州の4エリアで計16件の系統用蓄電池案件を推進（2026年10月1日時点）、関西エリアでも7件を計画し2027年以降の系統連系を目指す",
      "sourceName": "サステナブルホールディングス株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000176.000096742.html",
      "topics": [
        { "theme": "中堅デベロッパーのパイプライン拡大", "conclusion": "太陽光開発の経験を基盤に、複数送配電エリアで系統用蓄電池の開発パイプラインを積み上げ", "detail": "太陽光発電100MW超の開発経験を持つ同社は2025年末から蓄電池事業を本格展開し、2026年10月1日時点で4エリア16件を推進、さらに関西電力エリアで7件を計画している。同日、熊本市の案件で農地転用許可取得・資材発注を完了し2027年3月の引き渡しを目指すことも発表した。" }
      ]
    },
    {
      "id": "n20261118_ecostyle_lowvoltage_bess_kit",
      "image": "https://prcdn.freetls.fastly.net/release_image/12501/398/12501-398-80494f2bfbd8d909b2f154e2b48f40db-508x133.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-18",
      "genre": "entry",
      "title": "エコスタイル、低圧系統用蓄電所の「機器パッケージ」（キット販売）を提供開始",
      "subtitle": "エコスタイルがEPC・施工会社向けに低圧系統用蓄電所の部材一式をパッケージ販売、100kWhセット950万円〜・200kWhセット1,300万円〜（税抜）、SUNGROW・Sigenergy・GoodWeから選択",
      "sourceName": "株式会社エコスタイル（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000398.000012501.html",
      "topics": [
        { "theme": "低圧BESSの機器調達パッケージ化", "conclusion": "最新連系規格に対応した低圧蓄電所キットで、施工会社・発電事業者の参入ハードルを下げる", "detail": "エコスタイルは低圧系統用蓄電所に必要な部材一式をキット化し、EPC・施工会社や発電事業者向けに販売を開始した。蓄電池はSUNGROW・Sigenergy・GoodWeの3メーカーから選べ、100kWhセットは950万円（税抜）〜、200kWhセットは1,300万円（税抜）〜。低圧蓄電池の価格水準を示す参考情報にもなる。" }
      ]
    },
    {
      "id": "n20261117_adworks_mashiki_jukyu_entry",
      "image": "https://prcdn.freetls.fastly.net/release_image/160356/100/160356-100-1a0380a72fae1788020506d4e8f1a124-3900x2925.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-17",
      "genre": "operation",
      "title": "エー・ディー・ワークス、「ADW熊本益城町蓄電所」が需給調整市場へ参入",
      "subtitle": "ADワークスグループのエー・ディー・ワークスが2026年8月稼働の「ADW熊本益城町蓄電所」で需給調整市場の取引を開始、同社の参入済み蓄電所は2か所に",
      "sourceName": "株式会社ADワークスグループ（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000100.000160356.html",
      "topics": [
        { "theme": "不動産会社の蓄電所運用", "conclusion": "卸電力市場と需給調整市場の複数市場運用で収益獲得とノウハウ蓄積を進める", "detail": "収益不動産事業を手がけるエー・ディー・ワークスは、本年8月に稼働した熊本県益城町の蓄電所で需給調整市場への参入を完了。卸電力市場と需給調整市場の両方で運用する蓄電所は累計2か所となった。同社は千葉銀行からの融資で三重県多気町・熊本市の蓄電所事業も進めている。" }
      ]
    },
    {
      "id": "n20261117_second_foundation_ray8_sale",
      "date": "2026-11-17",
      "genre": "capital",
      "title": "Second Foundation、国内の系統用蓄電池プロジェクト4件をレイエイトエナジーへ売却完了",
      "subtitle": "欧州の電力トレーダーSecond Foundationが子会社・日本オブノ開発の出力2MW蓄電所4件をレイエイトエナジーへ売却、売却後も長期アグリゲーターとして運用",
      "sourceName": "Second Foundation Japan合同会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000011.000177112.html",
      "topics": [
        { "theme": "稼働済み高圧蓄電所のセカンダリー取引", "conclusion": "開発者から保有者への稼働資産売却が成立、開発者は運用（アグリゲーション）を継続", "detail": "売却した4件はいずれも出力2MWで日本各地に所在し、Second Foundationを支配株主・IQgを少数株主とする合弁の日本オブノが開発した（同社は国内約400MWのパイプラインを保有）。レイエイトエナジーは特別高圧の開発パイプラインを補完する稼働資産と位置付け、Second Foundationは売却後も長期アグリゲーターとして運用を担う。" }
      ]
    },
    {
      "id": "n20261117_renon_power_jcstar",
      "image": "https://prcdn.freetls.fastly.net/release_image/185433/8/185433-8-d3b71694a27b3baf06b9d60ddf5e4fae-1671x941.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-17",
      "genre": "policy",
      "title": "RENON POWER、低圧・高圧系統用蓄電池3製品で「JC-STAR★1」適合ラベルを取得",
      "subtitle": "RENON POWERがECube 215B（215kWh）・MPack 261A（261kWh）・Smart Matrix B（1,672kWh）の3製品でIPAのJC-STAR★1を取得",
      "sourceName": "RENON POWER株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000008.000185433.html",
      "topics": [
        { "theme": "蓄電池のサイバーセキュリティ要件対応", "conclusion": "系統用蓄電池でJC-STAR適合ラベル取得が相次ぎ、メーカー選定の要件化が進む", "detail": "情報処理推進機構（IPA）が運営するIoT製品のセキュリティ適合評価制度「JC-STAR」の★1を、低圧・高圧の3製品で取得した。販売はREVIX JAPANが独占代理店、運用はWATT-TUNEが担う体制。11月にはLehmanSoft JapanのEMSも取得しており、系統用蓄電池の機器選定でJC-STAR対応が重視されつつある。" }
      ]
    },
    {
      "id": "n20261116_occto_capacity_exit_ltdecarb_deadlines",
      "image": "https://bessnews.jp/market/proffessional/4634203001001/img/thumbnail.jpg",
      "date": "2026-11-16",
      "genre": "policy",
      "title": "OCCTO、容量市場の市場退出と長期脱炭素電源オークションの運転開始時期変更の手続き・期限を公表 ─ 最初の期限は12月24日18時",
      "subtitle": "容量市場2027年度分の退出表明は2026年12月24日18時まで、2028年度分と長期脱炭素電源の開始時期変更は2027年3月10日18時を過ぎるとペナルティが5%から10%に上がる",
      "sourceName": "BESS NEWS（OCCTO公表資料の解説）",
      "sourceUrl": "https://bessnews.jp/market/proffessional/4634203001001/",
      "topics": [
        {
          "theme": "容量市場の市場退出期限",
          "conclusion": "2027年度分は12月24日18時（システム表明）・1月18日（表明書）、2028年度分は2027年3月10日18時が確認期限日",
          "detail": "OCCTOは11月16日、容量市場（メイン・追加オークション）で落札した電源の市場退出手続きを公表。2027年度分は容量市場システムでの表明を2026年12月24日18時まで、押印した表明書を2027年1月18日までに提出する（前年より1日早い）。2028年度分は3月10日18時までに表明すれば経済的ペナルティは5%の式で返金対象にもなり、過ぎると10%となる。工期遅延の恐れがある蓄電池案件は早めの判断が必要。"
        },
        {
          "theme": "長期脱炭素電源オークションの運転開始後ろ倒し",
          "conclusion": "2028年度に影響する変更は2027年3月10日18時まで（5%）、以降は10%。2031年度影響分は3月31日18時が期限",
          "detail": "同日、長期脱炭素電源オークション落札電源の供給力提供開始時期の変更手続きも公表された（約款第15条）。2028年度に影響する変更は3月10日18時までに容量市場システムでの変更申込とD1様式の再提出を終えればペナルティは約定価格×契約容量×5%、過ぎると10%。2031年度に影響する変更は3月31日18時までに手続きすれば同年度分の5%ペナルティは科されない。（出典: BESS NEWS 2026年11月16日の2記事）"
        }
      ]
    },
    {
      "id": "n20261116_sustainable_hd_matsumoto_succession",
      "image": "https://prcdn.freetls.fastly.net/release_image/96742/210/96742-210-6105236f9186674d2e647f3014db92e4-1672x941.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-16",
      "genre": "entry",
      "title": "サステナブルホールディングス、長野県松本市の系統用蓄電池案件で事業承継に伴う名義変更・連系申込を推進 ─ 2027年11月の系統連系へ",
      "subtitle": "2026年9月25日付で事業承継に伴う名義変更、10月1日に連系申込書等を整備し、2027年11月30日の系統連系を想定",
      "sourceName": "サステナブルホールディングス（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000210.000096742.html",
      "topics": [
        {
          "theme": "案件承継と系統連系手続き",
          "conclusion": "接続検討回答・契約申込の権利義務も承継先へ引き継ぎ、2027年11月30日の連系を目指す",
          "detail": "サステナブルホールディングスは長野県松本市の系統用蓄電池案件で、2026年9月25日付の事業承継に伴う一般送配電事業者との契約の名義変更を進め、10月1日に新事業主体を申込者とする連系申込書・接続供給兼基本契約申込書を整備した。既取得の接続検討回答なども承継対象とし、2027年11月30日の系統連系を想定して設計・調達・施工を進める。案件売買（セカンダリー）の実務例として参考になる。"
        }
      ]
    },
    {
      "id": "n20261113_lehmansoft_ems_jcstar",
      "image": "https://prcdn.freetls.fastly.net/release_image/116500/310/116500-310-089cf907f310edd6d301f1bc3d5a1e30-3017x1546.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-13",
      "genre": "entry",
      "title": "LehmanSoft Japan、系統用蓄電池向けローカルEMS「LehmanSoft BESS Gateway」がJC-STAR ★1適合ラベルを取得",
      "subtitle": "一次調整力（FCR）制御・出力制御・SOC管理・PCS/BMS連携を統合したEMSコントローラが11月10日にJC-STAR ★1を取得、2027年4月以降の連系要件化に対応",
      "sourceName": "Lehman Holdings（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000310.000116500.html",
      "topics": [
        {
          "theme": "サイバーセキュリティ要件への対応",
          "conclusion": "2027年4月以降に契約申込する高圧・特高の蓄電池案件ではJC-STAR ★1取得のPCS・BMS・EMSが連系要件に",
          "detail": "LehmanSoft Japanは、自社開発EMSを搭載した系統用蓄電池向けローカル制御製品「LehmanSoft BESS Gateway」（型番Lehman-EMS-STD-4414）で、IPAのJC-STAR ★1適合ラベルを2026年11月10日に取得（有効期限2028年11月9日）。需給調整市場の一次調整力向けローカル周波数制御、出力制御指令の受信・実行、SOC管理、上位アグリゲーションシステムとの連携を一台に統合している。"
        }
      ]
    },
    {
      "id": "n20261112_nomura_re_4sites_bess",
      "image": "https://prcdn.freetls.fastly.net/release_image/25694/1034/25694-1034-49a094b75daf15dee7f6b065817726b3-832x624.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-12",
      "genre": "entry",
      "title": "野村不動産、全国4拠点の系統用蓄電所（各2MW/8MWh）を取得し系統用蓄電池事業に本格参入 ─ ブルースカイエナジーが施工・管理",
      "subtitle": "野村不動産がいわき市・埼玉県児玉郡・前橋市・富士宮市の4蓄電所（各2MW/8MWh）を取得、2026年12月から順次稼働、特高6件と合わせ計10件体制に",
      "sourceName": "野村不動産株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000001034.000025694.html",
      "topics": [
        { "theme": "不動産大手の高圧蓄電所取得", "conclusion": "野村不動産が高圧蓄電所4拠点を取得し、系統用蓄電池事業へ本格参入", "detail": "福島県いわき市（2026年12月運転開始予定）、埼玉県児玉郡（2027年1月）、群馬県前橋市（同4月）、静岡県富士宮市（同5月）の4拠点で、いずれも2MW/8MWh。設備施工・管理はブルースカイエナジー、アドバイザーはみずほ証券。同社は2026年3月に特別高圧案件6件へ出資参画しており、計10件の開発・運営体制となる。ブルースカイエナジーも同日に施工・管理担当を発表した。" }
      ]
    },
    {
      "id": "n20261112_digitalgrid_izumo_koshi_jukyu",
      "image": "https://prcdn.freetls.fastly.net/release_image/45726/71/45726-71-87cfb3b564ff91151f9fcacedaa5fbe7-887x668.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-12",
      "genre": "operation",
      "title": "デジタルグリッド、子会社保有の島根県出雲市「出雲古志蓄電所」が需給調整市場へ参入 ─ 自社保有で3カ所目",
      "subtitle": "デジタルグリッドアセットマネジメント保有の出雲古志蓄電所（1,997kW/8,128kWh）が11月11日に需給調整市場へ参入",
      "sourceName": "デジタルグリッド株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000071.000045726.html",
      "topics": [
        { "theme": "アグリゲーターの自社保有蓄電所", "conclusion": "自社保有蓄電所の市場参入は御殿場・大垣に続き3カ所目", "detail": "島根県出雲市の出雲古志蓄電所（最大出力1,997kW、定格容量8,128kWh）が2026年11月11日に需給調整市場へ参入。需給管理はデジタルグリッドが担う。同社は2028年7月までの3年間で100億円規模を投資し、蓄電所保有をグループ事業の柱の1つとする計画。" }
      ]
    },
    {
      "id": "n20261111_rearth_energy_development",
      "image": "https://prcdn.freetls.fastly.net/release_image/179313/19/179313-19-270ffbc93ef70a6adba132e15ce42adc-3900x2780.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-11",
      "genre": "capital",
      "title": "NAXTとBLD Power Stations、太陽光・系統用蓄電池の開発・保有・運営会社「Rearth Energy Development」を共同設立",
      "subtitle": "NAXTとBLD Power Stationsが共同出資でリアースを2026年9月に設立、NAXT子会社のインテレクトが開発・EPC・O&Mを担う",
      "sourceName": "株式会社インテレクト（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000019.000179313.html",
      "topics": [
        { "theme": "共同出資による事業会社設立", "conclusion": "アセットマネジメント（NAXT）と開発・EPC・O&M（インテレクト）を組み合わせた保有型の事業体", "detail": "Rearth Energy Developmentは太陽光発電所や系統用蓄電池の開発・保有・運営を行い、売電や蓄電池による電力市場参加を目指す。NAXTがアセットマネジメント、インテレクトが用地選定・系統接続・許認可からEPC、O&Mまでを担当。インテレクトは接続検討回答書付き案件や用地の情報募集も行っている。" }
      ]
    },
    {
      "id": "n20261111_enblue_sakaiminato_completion",
      "image": "https://prcdn.freetls.fastly.net/release_image/171049/12/171049-12-979b1a864f43e853e0a08b37b2c52c45-1672x941.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-11",
      "genre": "epc",
      "title": "エンブルー、鳥取県境港市「境港市新屋町1158蓄電所」（1,998kW/8,226kWh）が完工 ─ NAMIJUへ引き渡し",
      "subtitle": "エンブルーが開発した境港市の高圧蓄電所（パワーエックス製蓄電池3台）が2026年10月に完工し、NAMIJUへの引き渡しを完了",
      "sourceName": "株式会社エンブルー（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000012.000171049.html",
      "topics": [
        { "theme": "開発・販売型の高圧蓄電所", "conclusion": "用地調達から販売・引き渡しまで一貫して担う開発モデル", "detail": "PCS出力1,998kW、蓄電容量8,226kWh（2,742kWh×3）で、蓄電池はパワーエックス製MegaPower。エンブルーは用地調達、開発計画、系統接続手続き、許認可、設備・施工会社の手配、販売・引き渡しまでを担当した。運転開始日の記載はない。" }
      ]
    },
    {
      "id": "n20261110_adw_chibagin_loan_bess",
      "image": "https://prcdn.freetls.fastly.net/release_image/160356/94/160356-94-2cea6d6543326d612e1710d00bd0434c-3000x1625.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-10",
      "genre": "capital",
      "title": "エー・ディー・ワークス、千葉銀行から11億4,310万円の融資 ─ 三重県多気町・熊本市の系統用蓄電池事業所に充当",
      "subtitle": "ADワークスグループのエー・ディー・ワークスが「ちばぎんリーダーズローンNEXT（環境設備型）」で2件計11億4,310万円を調達",
      "sourceName": "株式会社ADワークスグループ（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000094.000160356.html",
      "topics": [
        { "theme": "地銀による蓄電所融資", "conclusion": "高圧蓄電所2件の蓄電池システム導入費を銀行融資で調達", "detail": "契約締結は2026年9月、融資額は2件合計11億4,310万円で、資金使途は系統用蓄電池事業所の取得資金。三重県多気郡多気町と熊本県熊本市に設置する高圧系統用蓄電池事業所の蓄電池システム導入費用に全額充当する。" }
      ]
    },
    {
      "id": "n20261106_adw_miyazaki_nichinan_completion",
      "image": "https://prcdn.freetls.fastly.net/release_image/160356/93/160356-93-c236ca610275c2f3257f8c9098ebf9a4-3900x2600.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-06",
      "genre": "operation",
      "title": "エー・ディー・ワークス、宮崎県日南市「ADW宮崎日南市蓄電所」（約2MW/約8MWh）が竣工・引渡し ─ 稼働3か所目",
      "subtitle": "ADW宮崎日南市蓄電所が11月6日に竣工・引渡し、卸電力市場で速やかに運用開始、需給調整市場は2027年2月頃の予定",
      "sourceName": "株式会社ADワークスグループ（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000093.000160356.html",
      "topics": [
        { "theme": "不動産会社の蓄電所運営", "conclusion": "確保した11か所のうち稼働済みは累計3か所に", "detail": "本連系と試運転を完了済みで、卸電力市場では引き渡し後速やかに運用を開始する。需給調整市場での運用開始は事前審査等の状況により変動し得るが2027年2月頃の予定。同社がこれまでに開発用地を確保した11か所（取得契約締結済みを含む）のうち、稼働開始は本件で3か所目。" }
      ]
    },
    {
      "id": "n20261110_nc_kainan_kizu_juden",
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/123/161802-123-fcf61876d100d2a5eab8f9c4486ce6fa-1304x791.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-10",
      "genre": "operation",
      "title": "日本蓄電池・リミックスポイント、和歌山県海南市「NC海南市木津蓄電所」（1,996kW/8,146kWh）が受電開始",
      "subtitle": "共同ファンドで開発するNC海南市木津蓄電所が11月9日に受電開始、TMEIC（CATL電池）採用、施工はワイ・ジャスト",
      "sourceName": "日本蓄電池株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000123.000161802.html",
      "topics": [
        { "theme": "関西エリアの高圧蓄電所", "conclusion": "需給調整市場・JEPX・容量市場でのマルチユース運用を予定", "detail": "定格出力1,996kW・容量8,146kWh。CATL製蓄電システムとTMEIC製PCSを採用し、設計・施工は株式会社ワイ・ジャスト。リミックスポイントの発表では需給調整市場への参入は2027年2月頃の予定。日本蓄電池は同週に熊本県荒尾市の蓄電所でも蓄電池設置を開始している。" }
      ]
    },
    {
      "id": "n20261109_renon_power_1500sites",
      "image": "https://prcdn.freetls.fastly.net/release_image/185433/7/185433-7-9847725ebd0210c29533308c3b8aa3ee-1672x941.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-09",
      "genre": "entry",
      "title": "RENON POWER、低圧系統用蓄電池パッケージの累計受注が1,500サイトを突破 ─ 年末目標1,000サイトを前倒し達成",
      "subtitle": "7月の500サイト突破から約3.5か月で約1,000サイト増、標準パッケージ換算で合計約75MW/約300MWh",
      "sourceName": "RENON POWER株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000007.000185433.html",
      "topics": [
        { "theme": "低圧蓄電所市場の急拡大", "conclusion": "低圧（50kW未満）系統用蓄電池の受注が急増", "detail": "同社の標準パッケージ（出力49.9kW/容量200kWh）換算で合計出力約75MW、蓄電池容量約300MWhに相当。2026年末までの目標1,000サイトを前倒しで達成した。数値は換算値で、個々の受注構成や納入・運転開始状況は開示されていない。" }
      ]
    },
    {
      "id": "n20261106_eflow_1_5gw_outlook",
      "image": "https://prcdn.freetls.fastly.net/release_image/189198/4/189198-4-00578d1ed2f463a09d68fd1a48dc65d4-770x291.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-06",
      "genre": "entry",
      "title": "E-Flow、2030年までに稼働する系統用蓄電池の運用受託容量が1.5GW突破の見込み ─ 従来目標1.0GWを上回る",
      "subtitle": "アグリゲーターE-Flowの運用受託容量見込みが1.5GWに、ストレージ式運用や併設・需要家側蓄電池の活用も進める",
      "sourceName": "E-Flow合同会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000004.000189198.html",
      "topics": [
        { "theme": "アグリゲーション受託の拡大", "conclusion": "運用受託見込みが目標の1.5倍に", "detail": "2023年設立のE-Flowは系統用蓄電池などの分散型リソースのアグリゲーション事業を展開。今後は送配電会社との余力活用契約による「ストレージ式運用」への対応や、再エネ併設蓄電池・需要家側蓄電池の一次調整力・卸電力市場での活用など、運用手法の構築を進める。対象蓄電所の件数・所在地は非開示。" }
      ]
    },
    {
      "id": "n20261106_fdma_li_battery_sprinkler_rule",
      "image": "https://bessnews.jp/regulations/standard/4633202203001/img/thumbnail.jpg",
      "date": "2026-11-06",
      "genre": "policy",
      "title": "消防庁、リチウムイオン蓄電池の屋内貯蔵所に「閉鎖型スプリンクラー」も認める危険物規則改正案 ─ 意見は12月7日必着",
      "subtitle": "危険物の屋内貯蔵所でリチウムイオン蓄電池を保管する場合のスプリンクラー設備に閉鎖型を加える規則改正案の意見公募",
      "sourceName": "BESS NEWS",
      "sourceUrl": "https://bessnews.jp/regulations/standard/4633202203001/",
      "topics": [
        { "theme": "蓄電池保管の消防規制", "conclusion": "屋内貯蔵所の消火設備の選択肢が広がる方向", "detail": "消防庁が「危険物の規制に関する規則」の改正案を示し、リチウムイオン蓄電池を危険物の屋内貯蔵所で保管する際のスプリンクラー設備として閉鎖型も認める内容。意見公募の締切は12月7日必着。蓄電池の保管倉庫・調達物流に関わる事業者は内容の確認が必要。" }
      ]
    },
    {
      "id": "n20261109_ecokaku_11sites_grid_connected",
      "image": "https://prcdn.freetls.fastly.net/release_image/187675/3/187675-3-5908a2db01f7f036c6e1e3330215e6c3-1672x941.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-09",
      "genre": "operation",
      "title": "エコ革、全国11か所の系統用蓄電所が系統連系を完了 ─ 3か所が運転開始、7か所が試運転中",
      "subtitle": "栃木県佐野市のエコ革が6県11か所（最大受電電力合計約21.9MW・蓄電池容量合計約82.7MWh）の系統連系を11月4日時点で完了、うち3か所が運転開始",
      "sourceName": "株式会社エコ革（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000003.000187675.html",
      "topics": [
        {
          "theme": "中小事業者の高圧蓄電所が本格稼働フェーズへ",
          "conclusion": "初連系から約4か月で11か所・約82.7MWhが連系完了、試運転中の7か所も順次運転開始へ",
          "detail": "エコ革（栃木県佐野市）は2026年11月9日、系統用蓄電池事業で11月4日時点で11か所の蓄電所が系統連系を完了したと発表。岐阜・千葉・栃木・埼玉・鳥取など6県に所在し、3か所が運転開始、7か所が試運転中、1か所が連系完了。合計は最大受電電力約21.9MW、蓄電池容量約82.7MWh。用地開発から系統接続調整、設計、機器調達、施工まで一貫して手がけ、新規蓄電所の開発も継続する。"
        }
      ]
    },
    {
      "id": "n20261106_nipponchikudenchi_nc_karatsu_market_entry",
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/120/161802-120-7cc0a4a521ab3dc1361e2e056afeb0b5-432x331.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-06",
      "genre": "operation",
      "title": "日本蓄電池、佐賀県唐津市「NC唐津市浜玉町浜崎蓄電所」が需給調整市場での運用を開始",
      "subtitle": "定格1,983kW・8,146kWh（ダイヘン製システム、CATLセル）の高圧蓄電所が11月6日から需給調整市場で運用開始、アグリゲーターはデジタルグリッド",
      "sourceName": "日本蓄電池株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000120.000161802.html",
      "topics": [
        {
          "theme": "九州エリアの高圧蓄電所が市場運用入り",
          "conclusion": "日本蓄電池・デジタルグリッド・リミックスポイントの3社協業モデルで唐津の蓄電所が需給調整市場に参入",
          "detail": "日本蓄電池とデジタルグリッドは2026年11月6日、佐賀県唐津市の「NC唐津市浜玉町浜崎蓄電所」（1,983kW・8,146kWh、蓄電池システムはダイヘン、セルはCATL）で同日から需給調整市場での運用を開始したと発表。日本蓄電池が開発・運用・現場管理、デジタルグリッドがアグリゲーション、リミックスポイントが事業管理・統括を担う。"
        }
      ]
    },
    {
      "id": "n20261105_remixpoint_nc_makurazaki_juden",
      "image": "https://prcdn.freetls.fastly.net/release_image/33609/232/33609-232-16d49734f4f781bc7cc0af71e8b62b0a-1477x938.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-05",
      "genre": "operation",
      "title": "リミックスポイント・日本蓄電池、鹿児島県枕崎市「NC枕崎市桜山東町蓄電所」が受電開始",
      "subtitle": "NCパイオニアを通じた全国7か所の共同プロジェクトの4か所目（1,988kW/8,146kWh、CATL・TMEIC）が11月4日に受電、需給調整市場参入は2027年3月頃の予定",
      "sourceName": "株式会社リミックスポイント（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000232.000033609.html",
      "topics": [
        {
          "theme": "NCパイオニア案件の受電進捗",
          "conclusion": "7か所中4か所目が受電、残る海南市・揖斐川町・長野市も2027年3月までに受電見込み",
          "detail": "リミックスポイントは2026年11月5日、連結子会社の合同会社NCパイオニアが日本蓄電池と開発する「NC枕崎市桜山東町蓄電所」（定格1,988kW・8,146kWh、蓄電システムはCATL製、PCSはTMEIC製、施工は鹿栄電設）が11月4日に受電を開始したと発表。残る3か所は和歌山県海南市が11月、岐阜県揖斐川町が12月、長野市が2027年3月の受電を見込む。"
        }
      ]
    },
    {
      "id": "n20261106_jesdi_lowvoltage_vpp_service",
      "image": "https://prcdn.freetls.fastly.net/release_image/173175/11/173175-11-44626c91d315f0432d3ac9df8672c3a0-1461x638.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-06",
      "genre": "entry",
      "title": "日本蓄電開発機構、低圧蓄電所向けVPPサービス「JESDI VPP」を発表",
      "subtitle": "2026年度から1MW以上に束ねれば需給調整市場に参加可能となった低圧蓄電所向けに、接続・監視制御・市場運用・精算までを一括提供、第一弾はHOBE ENERGY製システムと接続検証済み",
      "sourceName": "日本蓄電開発機構株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000011.000173175.html",
      "topics": [
        {
          "theme": "低圧リソースの束ね運用",
          "conclusion": "高圧蓄電所の開発・市場参入ノウハウを低圧に展開し、受電後の待機期間短縮を狙う",
          "detail": "日本蓄電開発機構は2026年11月6日、低圧蓄電所を束ねて需給調整市場で運用するVPPサービス「JESDI VPP」を発表。接続・設定、遠隔監視・制御、連携アグリゲーターによる入札、精算・レポートまで一つの窓口で担う。同社は高圧蓄電所で4件が運転開始、9件を施工中で、試験データ取得と試運転を約1.5時間で完了する仕組みを低圧にも展開するとしている。"
        }
      ]
    },
    {
      "id": "n20261105_buddynet_3sites_completion",
      "image": "https://prcdn.freetls.fastly.net/release_image/168478/24/168478-24-c6502970d664f89382d42713ea6ae221-1060x590.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-05",
      "genre": "epc",
      "title": "バディネット、北海道弟子屈町・静岡県富士宮市・長野県佐久市の系統用蓄電池（各2MW/8MWh）建設プロジェクトが完工",
      "subtitle": "AKIBAホールディングス傘下のバディネットが、用地開発・系統申請から土木・電気工事・連系までをワンストップで担った3案件を2026年9〜10月に完工・引き渡し",
      "sourceName": "株式会社バディネット（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000024.000168478.html",
      "topics": [
        {
          "theme": "ワンストップEPCの完工実績",
          "conclusion": "高圧2MW級の案件を着工から約5か月で完工させる施工体制を全国で並行展開",
          "detail": "バディネットは2026年11月5日、長野県佐久市の「長野5号蓄電所」（2MW/8MWh、敷地約430㎡）が5月中旬の着工から約5か月で10月に完工・引き渡しとなったと発表。同日、北海道弟子屈町・静岡県富士宮市の同規模案件の完工も発表した。物件開発・地権者交渉・系統申請から土木・据付・電気工事・連系検査まで一貫で担い、将来はVPPインフラ構築も見据える。"
        }
      ]
    },
    {
      "id": "n20261105_digitalgrid_bess_250mw",
      "image": "https://prcdn.freetls.fastly.net/release_image/45726/68/45726-68-95a18c7605ae57615f646eec98c6f562-1259x784.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-05",
      "genre": "entry",
      "title": "デジタルグリッド、系統用蓄電池のアグリゲーション取扱量が250MWを突破",
      "subtitle": "約1カ月で200MWから250MWへ拡大（11月4日時点）、沖縄を除く全国9エリアすべてで受託蓄電池が商用運転",
      "sourceName": "デジタルグリッド株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000068.000045726.html",
      "topics": [
        {
          "theme": "アグリゲーター取扱量の拡大",
          "conclusion": "受託蓄電所の商用運転開始が相次ぎ、大手アグリゲーターの取扱規模が急拡大",
          "detail": "デジタルグリッドは2026年11月5日、系統用蓄電池のアグリゲーションサービスの取扱量が11月4日時点で250MWを突破したと発表。運用受託先の商用運転開始が相次ぎ約1カ月で50MW増加した。北海道から九州まで沖縄を除く9エリアすべてで商用運転を開始しており、蓄電池メーカーを限定しない対応を強みとする。拠点数は非開示。"
        }
      ]
    },
    {
      "id": "n20261105_bluefield_aggregation_150mw",
      "image": "https://prcdn.freetls.fastly.net/release_image/174524/46/174524-46-915c0cad4efe818f5ae9d9ccad8bf7af-1731x909.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-05",
      "genre": "entry",
      "title": "Bluefield Energy、アグリゲーションサービスの採用決定容量が150MWを突破",
      "subtitle": "内示を含む採用決定容量が2026年6月50MW→8月100MW→10月150MWと推移、太陽光・風力発電所から蓄電所・併設案件まで対象が拡大",
      "sourceName": "Bluefield Energy株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000046.000174524.html",
      "topics": [
        {
          "theme": "新興アグリゲーターの成長",
          "conclusion": "2カ月ごとに50MWずつ積み上げ、蓄電所向けアグリゲーション市場で存在感を高める",
          "detail": "Bluefield Energyは2026年11月5日、太陽光・風力発電所や系統用蓄電所向けアグリゲーションサービスの採用決定容量（正式契約前の内示を含む）が150MWを突破したと発表。6月に50MW、8月に100MWを突破していた。蓄電所の内訳や顧客名は非開示。今後は既設太陽光のFIP転換や蓄電池併設・活用にも取り組むとしている。"
        }
      ]
    },
    {
      "id": "n20261105_nextes_kasama_bousai_bess",
      "image": "https://prcdn.freetls.fastly.net/release_image/176308/21/176308-21-1469a297921470ab9989ff215b22de60-3000x1687.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-05",
      "genre": "operation",
      "title": "NEXTES製蓄電池、笠間市・芙蓉総合リース・東電タウンプランニングの防災連携型系統用蓄電所（2MW/8MWh）に採用 ─ 10月30日運転開始",
      "subtitle": "茨城県笠間市の市民体育館隣接地で10月30日に運転開始、平常時は電力市場で運用し、大規模災害時は拠点避難所へ電力を無償供給",
      "sourceName": "株式会社NEXTES（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000021.000176308.html",
      "topics": [
        {
          "theme": "自治体連携の防災型蓄電所",
          "conclusion": "東電認証を取得したNEXTESの13ft水冷式蓄電池が、自治体・リース会社・東電グループの防災連携案件に採用",
          "detail": "NEXTESは2026年11月5日、笠間市・芙蓉総合リース・東電タウンプランニングが茨城県笠間市で進める系統用蓄電所（出力2,000kW・容量8,000kWh、6kV）に同社の13ft水冷式蓄電池が採用されたと発表。10月30日に運転を開始し運開式を実施。平常時は市場取引で充放電し、広域・長期停電時は笠間市民体育館へ無償給電する。アグリゲーターは非開示。"
        }
      ]
    },
    {
      "id": "n20261105_sunpin_shiga_otsu_45mw_grid_connection",
      "image": "https://prcdn.freetls.fastly.net/release_image/193954/2/193954-2-880b8956cb902c708e1b09eb3e275175-1024x576.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-05",
      "genre": "operation",
      "title": "SUNPIN JAPAN、滋賀県大津市の特別高圧蓄電所「SP滋賀大津蓄電所」（45MW/180MWh）が系統接続",
      "subtitle": "関西電力送配電の77kV線に11月5日接続、2026年12月に商業運転開始予定で運用・アグリゲーションはE-Flowが担当",
      "sourceName": "株式会社SUNPIN JAPAN（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000002.000193954.html",
      "topics": [
        {
          "theme": "関西の特高蓄電所が系統接続",
          "conclusion": "45MW/180MWhの特高案件が自社開発で系統接続に到達、年内の商業運転開始へ",
          "detail": "SUNPIN JAPANは2026年11月5日、滋賀県大津市石山千町の特別高圧蓄電所「SP滋賀大津蓄電所」（45MW/180MWh）が関西電力送配電の77kV湖南新山科線に同日接続したと発表。商業運転は12月予定。運用・アグリゲーションはE-Flow、建設はグループEPCのブルーポイントパワーソリューション。用地・許認可・系統接続は自社主導で、東京・関西・東北でも複数案件を開発中。"
        }
      ]
    },
    {
      "id": "n20261030_powerx_kansaitd_grid_congestion_mou",
      "image": "https://prcdn.freetls.fastly.net/release_image/109041/283/109041-283-40084ebaf897018799539916cb788828-1920x1080.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-30",
      "genre": "capital",
      "title": "パワーエックスと関西電力送配電、蓄電池を系統接続・設備形成に活用する手法の実証に向け基本合意",
      "subtitle": "系統混雑時に送配電事業者の条件に基づき蓄電池を充放電させる仕組みを検討、大阪北部の変電所構内に約2MW/8MWh（想定）を設置し2027年度に実証開始予定",
      "sourceName": "株式会社パワーエックス（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000283.000109041.html",
      "topics": [
        {
          "theme": "蓄電池による設備増強の回避・繰延べ",
          "conclusion": "事業者保有の蓄電池を送配電の設備形成に組み込む新たな収益・接続モデルの検討が始まる",
          "detail": "パワーエックスと関西電力送配電は2026年10月30日、蓄電池事業者が所有・運営する蓄電池を一般送配電事業者との契約に基づき系統接続や設備形成に活用する手法の実証に向け、基本合意書を締結。系統混雑が見込まれる時間帯に条件に沿って充放電し、新規需要・電源の早期接続と設備投資の合理化の両立を目指す。実証場所・期間などの詳細は今後詰める。"
        }
      ]
    },
    {
      "id": "n20261030_taoke_minamichita_grid_connection",
      "image": "https://prcdn.freetls.fastly.net/release_image/103834/47/103834-47-b10d49f18e53787b1c19d94e254977f3-1200x630.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-30",
      "genre": "operation",
      "title": "TAOKE ENERGY、愛知県南知多町の2MW系統用蓄電所（8.14MWh）が系統連系を完了",
      "subtitle": "ベルテクノの持株会社BTホールディングとの2件目の協業案件が10月30日に連系、試運転・調整後にBTホールディングへ引き渡し予定",
      "sourceName": "TAOKE ENERGY株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000047.000103834.html",
      "topics": [
        {
          "theme": "異業種オーナー向け開発・引き渡し",
          "conclusion": "SI・EM・AGを一体提供するTAOKEが、異業種の事業者向け案件を連系まで完了",
          "detail": "TAOKE ENERGYは2026年10月30日、「愛知県南知多町2MW高圧蓄電所」（定格2MW・8.14MWh）が同日系統連系を完了したと発表。BTホールディング（ベルテクノの持株会社）との2件目の協業案件で、試運転・調整を経て同社へ引き渡す。設備インテグレーション、エネルギーマネジメント、アグリゲーションを連携させたサービスを導入している。"
        }
      ]
    },
    {
      "id": "n20261028_denkinoeki_isahaya_16mw_construction",
      "image": "https://prcdn.freetls.fastly.net/release_image/37933/1441/37933-1441-9c1510e5431a6bf7690499dc40fc3bc5-1008x567.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-28",
      "genre": "epc",
      "title": "JR九州・住友商事グループの「でんきの駅」、長崎県諫早市で第3号案件「でんきの駅諫早」（16MW/70MWh）に着工",
      "subtitle": "JR九州の鉄道用変電所跡地と隣接地を活用した同社最大規模の系統用蓄電所で、2026年10月に準備工事着工、2028年12月運用開始予定",
      "sourceName": "九州旅客鉄道株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000001441.000037933.html",
      "topics": [
        {
          "theme": "鉄道用地の蓄電所転用",
          "conclusion": "熊本の1.5MW級2案件に続き、10倍規模の16MW案件で鉄道インフラ跡地活用を本格化",
          "detail": "JR九州・BSホールディングス（住友商事の蓄電アセット保有会社）・住友商事九州が出資するでんきの駅合同会社は2026年10月28日、長崎県諫早市の「でんきの駅諫早」（定格16MW・70MWh）の準備工事に10月着工したと発表。運用開始は2028年12月予定。第1号「川尻」・第2号「富合」（熊本市、各1.5MW）は既に需給調整市場で運用中。"
        }
      ]
    },
    {
      "id": "n20261026_tokyocentury_retail_registration_aggregation",
      "image": "https://prcdn.freetls.fastly.net/release_image/76147/257/76147-257-bb5deb1fa22d445cd547ee54f20c3be9-1406x1407.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-26",
      "genre": "entry",
      "title": "東京センチュリー、小売電気事業者に登録 ─ 系統用蓄電池の自社アグリゲーションへ",
      "subtitle": "2026年9月11日付で小売電気事業者登録、単独出資する東北エリアの系統用蓄電所を2026年度中をめどに自社アグリゲーションへ切り替える計画",
      "sourceName": "東京センチュリー株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000257.000076147.html",
      "topics": [
        {
          "theme": "リース会社のアグリゲーション内製化",
          "conclusion": "保有アセットの運用を自社化し、将来は他社蓄電池・太陽光向けアグリゲーション事業にも拡大",
          "detail": "東京センチュリーは2026年10月26日、アグリゲーションビジネス本格展開に向け9月11日付で小売電気事業者として登録されたと発表。保有アセットの自社運用準備を進め、単独出資の東北エリア系統用蓄電所を2026年度中をめどに自社アグリゲーションへ切り替える。これまで荒尾・飯塚の併設蓄電池等でTensor Energyの「Tensor Cloud」を活用してきた。"
        }
      ]
    },
    {
      "id": "n20261023_kepco_eflow_solar_bess_multiuse",
      "image": "https://prcdn.freetls.fastly.net/release_image/189198/3/189198-3-1b7149a9ef4b84dc60f495c8b4c04d34-1300x900.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-23",
      "genre": "entry",
      "title": "関西電力とE-Flow、太陽光発電所の併設蓄電池でマルチユース運用へ ─ 2027年以降、合計110MWで実施予定",
      "subtitle": "関電のAI最適制御「SenaSon」とE-Flowの「K-VIPs+」を連携し、併設蓄電池を卸電力市場・需給調整市場へ複合供出",
      "sourceName": "E-Flow合同会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000003.000189198.html",
      "topics": [
        {
          "theme": "併設蓄電池のマルチユース",
          "conclusion": "余剰太陽光の充電と市場供出を予測ベースで最適化し、併設型でも需給調整市場収益を取り込む",
          "detail": "関西電力とE-Flowは2026年10月23日、太陽光発電所の併設蓄電池を卸電力市場への供出や需給調整市場への調整力供出など複数用途に活用する「マルチユース運用」に向けた取り組みを発表。発電量・市場価格予測に基づき太陽光と蓄電池の充放電を制御する。2027年以降、複数エリアの併設蓄電池（合計110MW）で実施予定。対象発電所名は非開示。"
        }
      ]
    },
    {
      "id": "n20261023_taoke_ota_wake_grid_connection",
      "image": "https://prcdn.freetls.fastly.net/release_image/103834/46/103834-46-db998df8c09517d04900437e08a8fe32-1200x630.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-23",
      "genre": "operation",
      "title": "TAOKE ENERGY、群馬県太田市龍舞町と岡山県和気郡の系統用蓄電所（各2MW/8MWh）が系統連系",
      "subtitle": "自社投資の太田市案件（10月9日受電）とGK-TKスキームの和気郡案件（10月10日受電）の2拠点が連系",
      "sourceName": "TAOKE ENERGY株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000046.000103834.html",
      "topics": [
        {
          "theme": "自社投資とGK-TKの併用",
          "conclusion": "自社保有と投資家スキームの両輪で高圧蓄電所の連系を積み上げ",
          "detail": "TAOKE ENERGYは2026年10月23日、群馬県太田市龍舞町2MW蓄電所と岡山県和気郡2MW蓄電所（いずれも定格2MW・8MWh）が系統連系したと発表。受電日はそれぞれ10月9日、10日。太田市は自社投資、和気郡は合同会社と匿名組合を組み合わせたGK-TKスキームで構築した。開発・構築（SI）、エネルギーマネジメント（EM）、市場運用（AG）の一体提供を強みとする。"
        }
      ]
    },
    {
      "id": "n20261023_sustech_soden_kyoto_aggregation",
      "image": "https://prcdn.freetls.fastly.net/release_image/92942/95/92942-95-aceb3565b707467ff82381eafdb1c209-2191x670.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-23",
      "genre": "operation",
      "title": "Sustech、綜電の京都府綾部市・福知山市の系統用蓄電所2件のアグリゲーションを受託 ─ 9月に本格運転開始",
      "subtitle": "「SD京都綾部蓄電所」（1,960kW）と「SD京都福知山蓄電所」（1,969kW、各8,146kWh）をプラットフォーム「ELIC」でJEPX・EPRX・容量市場に運用",
      "sourceName": "株式会社Sustech（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000095.000092942.html",
      "topics": [
        {
          "theme": "3市場横断のアグリゲーション",
          "conclusion": "SOCや設備制約を踏まえた30分単位の運用計画で、京都の高圧蓄電所2件が本格運転入り",
          "detail": "Sustechは2026年10月23日、綜電が所有する京都府の「SD京都綾部蓄電所」「SD京都福知山蓄電所」のアグリゲーションを受託し、9月に本格運転を開始したと発表。分散型電力運用プラットフォーム「ELIC」で卸電力市場・需給調整市場・容量市場を対象に30分単位の運用計画を策定し、EMSと連携して充放電を制御。応動指令対応や実績分析も担う。"
        }
      ]
    },
    {
      "id": "n20261021_kanei_teras_tk1_joint_development",
      "image": "https://prcdn.freetls.fastly.net/release_image/174524/42/174524-42-a4e455f1231d368b96c61871d5f922c6-1200x630.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-21",
      "genre": "capital",
      "title": "カンエイとTERAS、SPC「TK蓄電所1号」で系統用蓄電池（2MW/4MWh）を共同開発 ─ Bluefield Energyがアグリゲーター",
      "subtitle": "Sigenergy製機器を採用し2027年4月運転開始予定、需給調整市場での24時間ネガポジ運用と時間前市場取引を組み合わせて運用",
      "sourceName": "Bluefield Energy株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000042.000174524.html",
      "topics": [
        {
          "theme": "共同SPCによる蓄電所開発",
          "conclusion": "施工会社と機器調達会社がSPCを組成し、防災活用も組み込んだ2時間型蓄電所を開発",
          "detail": "カンエイとTERASは2026年10月21日、共同設立したSPC「株式会社TK蓄電所1号」を事業主体に出力2MW・容量4MWhの系統用蓄電池を導入すると発表。カンエイが共同開発・施工・O&M、TERASが共同開発・機器調達を担い、Bluefield EnergyがAIによる価格予測で需給調整市場のネガポジ運用を行う。関西電機工業と共同で非常時の地域活用の仕組みも構築する。所在地は非開示。"
        }
      ]
    },
    {
      "id": "n20261019_mitsuuroko_kitahiroshima_primary_reserve",
      "date": "2026-10-19",
      "genre": "operation",
      "title": "ミツウロコグリーンエネルギー、北海道北広島市の第一・第二蓄電所が一次調整力（オフライン枠）へ参入",
      "subtitle": "各1,534kW/7,834kWhの2蓄電所が10月16日から一次調整力に参入、これまでは三次調整力①・②で運用",
      "sourceName": "株式会社ミツウロコグループホールディングス（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000379.000070816.html",
      "topics": [
        {
          "theme": "運用商品の拡大",
          "conclusion": "自社統合システムIPoCCで一次調整力に対応、受託先蓄電所にも順次展開し二次・複合への対応も開発中",
          "detail": "ミツウロコグループHDは2026年10月19日、子会社ミツウロコグリーンエネルギーの北海道北広島第一・第二蓄電所（各1,534kW・7,834kWh、6月1日運用開始の系統用蓄電池第3・4号案件）が10月16日から需給調整市場の一次調整力（オフライン枠）に参入したと発表。受託サービス契約先の蓄電所でも一次での運用が可能になる予定で、二次①②・複合商品向けのシステム開発も進める。"
        }
      ]
    },
    {
      "id": "n20261016_powerpool_pp7_gktk_fund",
      "image": "https://prcdn.freetls.fastly.net/release_image/183333/5/183333-5-b493d53c3e3ad7346b2cec360b495e66-1269x656.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-16",
      "genre": "capital",
      "title": "パワープール（POWER POOL）、高圧系統用蓄電所6案件を投資対象とする「PP7号合同会社」を設立 ─ 総事業規模約45億円",
      "subtitle": "GK-TKスキームで匿名組合出資の募集を完了、POWER POOLが出資とアグリゲーション、TAOKE ENERGYがAM・O&Mを担当",
      "sourceName": "パワープール株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000005.000183333.html",
      "topics": [
        {
          "theme": "高圧蓄電所のGK-TKファンド",
          "conclusion": "6案件・約45億円の蓄電所ファンドが組成され、投資家資金による高圧案件の束ね投資が進む",
          "detail": "パワープールは2026年10月16日、国内の高圧系統用蓄電所6案件を投資対象とする「PP7号合同会社」を9月18日に設立したと発表。GK-TKスキームで同社が蓄電設備と事業の権利を保有し、総事業規模は約45億円、匿名組合出資の募集は完了済み。POWER POOLは出資者兼アグリゲーター、TAOKE ENERGYがアセットマネジメントとO&Mを担う。所在地・規模は非開示。"
        }
      ]
    },
    {
      "id": "n20261016_tess_yasugi_kani_installation_orders",
      "date": "2026-10-16",
      "genre": "epc",
      "title": "TESSグループ、島根県安来市（クラダシ・インベストメント２号）と岐阜県可児市（糺の森）の系統用蓄電所で設置工事を受注",
      "subtitle": "テス・エンジニアリングが安来市（1,995kW/8,224kWh、Sungrow製）と可児市（1,999kW/6,266kWh、HUAWEI製）の設置工事を10月16日・20日に相次ぎ受注",
      "sourceName": "テスホールディングス株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000184.000143072.html",
      "topics": [
        {
          "theme": "高圧蓄電所の設置工事受注",
          "conclusion": "クラダシ・GE&C出資案件など高圧蓄電所の施工受注を積み増し、2030年累積施工700MW目標へ",
          "detail": "テスホールディングスは2026年10月16日と20日、子会社テス・エンジニアリングが系統用蓄電所の設置工事を受注したと発表。安来市はクラダシとグリーンエナジー＆カンパニー出資の合同会社クラダシ・インベストメント２号が事業者（PCS1,995kW・8,224kWh、Sungrow製、2027年2月納入予定）、可児市は糺の森が事業者（1,999kW・6,266kWh、HUAWEI製、2027年3月納入予定）。"
        }
      ]
    },
    {
      "id": "n20261014_trina_storage_aej_nozu_supply",
      "image": "https://prcdn.freetls.fastly.net/release_image/8483/247/8483-247-cff8e902c5b0694fb4ae04b1317d7601-1980x1280.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-14",
      "genre": "epc",
      "title": "トリナ・ストレージ、大分県臼杵市「AEJ野津蓄電池プロジェクト」（50MW/196MWh）の蓄電システム供給業者に選定",
      "subtitle": "第1回長期脱炭素電源オークション落札案件に「Elementa G2 Pro 5MWh」を供給、2028年第3四半期完成予定",
      "sourceName": "トリナ・ソーラー・ジャパン株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000247.000008483.html",
      "topics": [
        {
          "theme": "LTDC案件の機器選定",
          "conclusion": "中国大手トリナが九州のLTDC落札案件を受注し、国内ユーティリティ規模BESSでの実績を拡大",
          "detail": "トリナ・ソーラーの蓄電部門トリナ・ストレージは2026年10月14日、大分県臼杵市野津町の「AEJ野津蓄電池プロジェクト」（50MW/196MWh、2023年度第1回長期脱炭素電源オークション落札案件）の蓄電システム供給業者に選定されたと発表。供給製品は「Elementa G2 Pro 5MWh」。同社は2026年9月にAMP-lifyと約1GWhの国内供給の覚書も締結している。"
        }
      ]
    },
    {
      "id": "n20261006_powerx_kuribayashi_hachinohe_order",
      "image": "https://prcdn.freetls.fastly.net/release_image/109041/274/109041-274-46cc95bed3f526d3d5ed1be0ce616c5a-2048x1152.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-06",
      "genre": "epc",
      "title": "パワーエックス子会社の海上パワーグリッド、栗林商会出資の青森県八戸市の系統蓄電所向けに蓄電システム一式を受注",
      "subtitle": "「Mega Power 2500」3台（7.52MWh公称、PCS1,998kW）と受変電設備等を受注、2027年10月運転開始予定で運用はパワーエックスが担当",
      "sourceName": "株式会社パワーエックス（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000274.000109041.html",
      "topics": [
        {
          "theme": "港湾事業者の蓄電所参入",
          "conclusion": "港湾運送の栗林商会が蓄電所事業に参入、機器販売から運用までパワーエックスグループが一括支援",
          "detail": "パワーエックスは2026年10月6日、子会社の海上パワーグリッドが栗林商会（北海道室蘭市）100％出資のセブンパワーストレージ合同会社から、青森県八戸市櫛引の系統蓄電所向けに「Mega Power 2500」3台とPCS・受変電設備等を受注したと発表。合計7.52MWh（公称）、運転開始は2027年10月予定。運転開始後のアグリゲーションはパワーエックスが担う。"
        }
      ]
    },
    {
      "id": "n20261102_ria_partners_primary_reserve_price_drop",
      "image": "https://prcdn.freetls.fastly.net/release_image/193143/4/193143-4-d403b1d2a47e43203e6924988018b462-2400x1260.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-11-02",
      "genre": "policy",
      "title": "需給調整市場の一次調整力（オフライン枠）、10月の加重平均約定単価は2.69円 ─ 上限価格引下げ前の8月から約7割低下（RIA PARTNERS速報）",
      "subtitle": "上限15円→10円引下げ2か月目の10月、一次オフライン枠の単価は8月9.63円→9月5.79円→10月2.69円（8月比-72%）、約定量は4月の約2.3倍",
      "sourceName": "RIA PARTNERS株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000004.000193143.html",
      "topics": [
        {
          "theme": "上限価格引下げ後の市況",
          "conclusion": "単価の下げ幅が上限引下げ幅を大きく上回り、一次調整力中心の収益モデルは8月比で約4分の1水準に",
          "detail": "RIA PARTNERSは2026年11月2日、EPRXの取引実績を基に10月の需給調整市場を集計（速報）。一次（オフライン枠）の加重平均約定単価は2.69円/ΔkW・30分で前月比-54%、8月比-72%。約定量は前月比+13%、約定率は62%。単価×約定率で見た一次の収入指数は8月を100として9月57、10月27。二次①②・三次①は上昇、複合・三次②はほぼ横ばいだった。"
        }
      ]
    },
    {
      "id": "n20261106_chugoku_pumped_hydro_contract_resume",
      "image": "https://bessnews.jp/market/proffessional/4633203001001/img/thumbnail.jpg",
      "date": "2026-11-06",
      "genre": "policy",
      "title": "中国エリアの揚水随意契約（運用権貸与）、11月10日に再開の見通し ─ 需給調整市場（複合商品）の募集量が再び変化",
      "subtitle": "中国電力ネットワークが運転上の制約で中断していた揚水の運用権貸与（約15万kW）の11月10日再開見通しと、2027年3月までの募集量推移を公表",
      "sourceName": "BESS NEWS（bessnews.jp）",
      "sourceUrl": "https://bessnews.jp/market/proffessional/4633203001001/",
      "topics": [
        {
          "theme": "中国エリアの募集量前提",
          "conclusion": "随契再開で中国エリアの複合商品募集量が減る方向に見直され、蓄電池の応札計画の前提が変わる",
          "detail": "中国電力ネットワークは2026年11月6日、6月に締結した揚水発電の運用権貸与（随意契約、約15万kW、2027年3月末まで）が11月10日から再開される見通しと、同日以降の募集量推移を公表。EPRXも告知を更新した。随契分は市場募集量から控除される仕組みで、9月末の中断で控除なしとなっていた前提が再び変わる。新募集量は日別グラフのみで数値表はない。"
        }
      ]
    },
    {
      "id": "n20261105_occto_thermal_spare_5320mw",
      "image": "https://bessnews.jp/institutional/proffessional/4633103102001/img/thumbnail.jpg",
      "date": "2026-11-05",
      "genre": "policy",
      "title": "夏も需給調整市場の外に火力の自然体余力5,320MW、複合必要量を上回る ─ OCCTOが「控除」の再検討へ（需給調整市場検討小委員会 第64回）",
      "subtitle": "2026年7〜9月の火力の自然体余力は9エリア平均5,320MWで複合必要量（参考値）4,968MWを上回り、事務局は応札増加策と自然体余力の控除を対応例に提示",
      "sourceName": "BESS NEWS（bessnews.jp）",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4633103102001/",
      "topics": [
        {
          "theme": "需給調整市場の募集量論点",
          "conclusion": "自然体余力の控除が2026年度以降も続けば募集量が縮小し、蓄電池の需給調整市場収益の前提に影響",
          "detail": "OCCTOは2026年11月5日の第64回需給調整市場検討小委員会で、市場で調達されず一般送配電事業者が実需給で使える火力の自然体余力が7〜9月に9エリア平均5,320MW（前年同期比+321MW）あり、複合必要量4,968MWを上回ったと報告。5エリアで余力が必要量を超えた。調整力提供者へアンケートを行い、2025年度に実施した募集量からの控除の継続可否などを検討する。"
        }
      ]
    },
    {
      "id": "n20261029_occto_tokko_connection_study_cost_cap",
      "image": "https://bessnews.jp/institutional/standard/4632402102001/img/thumbnail.jpg",
      "date": "2026-10-29",
      "genre": "policy",
      "title": "特高の接続検討、11月から申込時に「負担可能上限額」を記入 ─ 超過なら連系否で検討料は返金なし（OCCTO新様式）",
      "subtitle": "OCCTOが接続検討申込書【特別高圧】の新様式を公開、負担可能上限額（税込）と特高送電系統の増強を含む回答の受容性の2欄を追加し2026年11月から運用",
      "sourceName": "BESS NEWS（bessnews.jp）",
      "sourceUrl": "https://bessnews.jp/institutional/standard/4632402102001/",
      "topics": [
        {
          "theme": "接続検討の早期化に向けた運用変更",
          "conclusion": "特高で系統用蓄電池を計画する事業者は、申込前に工事費負担の上限と増強受容の可否を事業計画から決める必要",
          "detail": "OCCTOは2026年10月29日、次世代電力系統WG（第7回）で議論された接続検討の早期化策を反映した接続検討申込書【特別高圧】の新様式（AK1特高-202611）を公開。様式1に負担可能上限額と特高送電系統の増強を含む回答の受容性有無の欄が加わり、上限超過や「受容性無」で増強が必要な場合は連系否と回答され検討料は返金されない。2025年4月以降5回目の様式変更。"
        }
      ]
    },
    {
      "id": "n20261023_gec_mine_yamaguchi_epc_order",
      "date": "2026-10-23",
      "genre": "epc",
      "title": "グリーンエナジー＆カンパニー、山口県美祢市の系統用蓄電所システム（1,999kW/8,128kWh）の工事を受注",
      "subtitle": "100％子会社グリーンエナジー・プラスが兵庫県に本社を置く企業と、山口県美祢市における系統用蓄電所（定格出力1,999kW・公称容量8,128kWh）の建設受注契約を締結",
      "sourceName": "株式会社グリーンエナジー＆カンパニー（適時開示）",
      "sourceUrl": "https://www.nikkei.com/markets/ir/irftp/data/tdnr/tdnetg3/20261023/g70u1z/140120261023555079.pdf",
      "topics": [
        {
          "theme": "高圧蓄電所のEPC受注",
          "conclusion": "GE&Cグループが山口県で高圧規模の系統用蓄電所建設を新たに受注",
          "detail": "グリーンエナジー＆カンパニー（東証1436）は2026年10月23日、子会社グリーンエナジー・プラスが兵庫県の企業と山口県美祢市の系統用蓄電所建設（1,999kW/8,128kWh）の受注契約を締結したと開示。単独での業績影響は軽微としつつ、脱炭素化の進展と需給調整市場の拡大を背景に受注環境は堅調に推移しているとし、受注動向次第で業績予想を見直す可能性にも言及した。"
        }
      ]
    },
    {
      "id": "n20261026_tensorenergy_microgx_kyoto_aggregation",
      "image": "https://prcdn.freetls.fastly.net/release_image/96424/54/96424-54-600cb2408e932f1b377441195e4f0845-3840x2160.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-26",
      "genre": "capital",
      "title": "Tensor Energy、グリーンエナジー＆カンパニーの「福知山市土師蓄電所」にアグリゲーションシステムを提供",
      "subtitle": "GE&Cグループのアグリゲーター GREEN ACTIONがTensor Cloudを使い、京都府福知山市の蓄電所（1,999kW/8,146kWh）で初のJEPX取引を開始、需給調整市場にも参加予定",
      "sourceName": "PR TIMES（Tensor Energy株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000054.000096424.html",
      "topics": [
        {
          "theme": "自社保有蓄電所の運用システム",
          "conclusion": "開発から運用まで自社グループで担うGE&Cが、市場運用の基盤としてTensor Cloudを採用",
          "detail": "Tensor Energyは、グリーンエナジー＆カンパニーが100％出資する合同会社マイクロGX京都にアグリゲーションシステムの提供を開始。9月29日に運用開始した福知山市土師蓄電所（LFP）で、グループのGREEN ACTIONがJEPXでの売買入札・OCCTOへの計画提出を自動化して運用する。需給調整市場への参加後はマルチマーケット入札最適化も行う。EPCはグリーンエナジー・プラス、O&Mはグリーンエナジー・ファシリティーズ。GE&Cは今後、東京・中部電力管内にも保有蓄電所を広げる方針。"
        }
      ]
    },
    {
      "id": "n20261023_hepco_nw_charge_control_rinku_tomato",
      "image": "https://bessnews.jp/institutional/beginner/4631801102001/img/thumbnail.jpg",
      "date": "2026-10-23",
      "genre": "policy",
      "title": "北海道電力ネットワーク、「充電制御装置」を条件とした系統用蓄電池の接続対象に臨空苫東系統を追加 ─ 対象は28系統に",
      "subtitle": "充電側の空容量が足りない系統でも増強を待たずに接続できる取り扱いを臨空苫東変電所（2030年3月使用開始予定）以下に拡大、混雑時の充電抑制は無補償",
      "sourceName": "BESS NEWS（ベスニュース）",
      "sourceUrl": "https://bessnews.jp/institutional/beginner/4631801102001/",
      "topics": [
        {
          "theme": "北海道の充電側系統制約への対応",
          "conclusion": "充電制御装置つき接続の対象が27系統から28系統へ。条件は2023年1月の受付開始以来の枠組みのまま",
          "detail": "北海道電力ネットワークは10月23日、充電制御装置の設置を前提に系統用蓄電池の接続申込みを受け付ける対象に臨空苫東系統を追加し、同日から受付を開始した。混雑時は充電を一律の割合で抑制され、その損失は補償されない。工事費は事業者負担で、親局A（基幹系変電所）は1億5,000万円程度、親局Bは6,000万円程度、子局は1,000万円程度が現時点の想定。2026年に追加された南千歳・東石狩・臨空苫東はいずれも変電所の新設待ちとなっている。"
        }
      ]
    },
    {
      "id": "n20261022_eprx_mms_clearing_halt",
      "image": "https://bessnews.jp/market/proffessional/4631703001002/img/thumbnail.jpg",
      "date": "2026-10-22",
      "genre": "policy",
      "title": "EPRX、需給調整市場の約定処理停止（10/17）の原因は「最適化計算で最適解が得られなかった」ため ─ 未操作の取引会員は「受諾可」扱い",
      "subtitle": "10月18日実需給分はリカバリWebアプリでのコンティンジェンシー対応に移行し、17時までに受諾可否を操作しなかった会員は「受諾可」とみなされた。再発防止策は未公表",
      "sourceName": "BESS NEWS（ベスニュース）",
      "sourceUrl": "https://bessnews.jp/market/proffessional/4631703001002/",
      "topics": [
        {
          "theme": "需給調整市場の運営リスク",
          "conclusion": "組合せによっては最適解が得られず同様の事象が再発し得るため、取引会員は当日中の受諾操作体制を整える必要",
          "detail": "電力需給調整力取引所（EPRX）は10月17日、需給調整市場システム（MMS）で10月18日実需給分の約定処理が停止したと公表。第二報で入札データの健全性を確認したとしてコンティンジェンシー対応に移行し、取引会員に1時間以内のリカバリWebアプリでの受諾可否操作を求めた。18日の第四報で原因はMMSの不具合ではなく最適化計算で最適解が得られなかったためと説明し、同日取引分は通常どおり約定した。10月上旬の中部電力PG中給システム障害に続き、2週間で2件目の市場影響となった。"
        }
      ]
    },
    {
      "id": "n20261020_erex_sammu_chiba_bess_cod",
      "image": "https://prcdn.freetls.fastly.net/release_image/29914/179/29914-179-68013f6db853dde64331dc7d962723d9-1920x1440.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-20",
      "genre": "operation",
      "title": "イーレックス、系統用蓄電池第2号案件「千葉県山武郡蓄電所」の商業運転を開始",
      "subtitle": "千葉県芝山町の蓄電所（1,989.6kW/8,147kWh・LFP）が10月20日に商業運転開始。2026年4月の第1号に続き、2028年までに取扱電源100MWを目指す",
      "sourceName": "PR TIMES（イーレックス株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000179.000029914.html",
      "topics": [
        {
          "theme": "アグリゲーション事業の拡大",
          "conclusion": "自社蓄電所の運用と他社蓄電池の運用受託を組み合わせ、アグリゲーション事業を拡大",
          "detail": "イーレックスは、2026年1月に公表した系統用蓄電池第2号案件「千葉県山武郡蓄電所」（千葉県山武郡芝山町、敷地1,014㎡）が10月20日に商業運転を開始したと発表。同社は蓄電池の運用・制御（アグリゲーター）を担う。系統用蓄電池・再エネ併設型蓄電池・コーポレートPPA・デマンドレスポンスの4領域を柱にアグリゲーション事業を展開し、事業全体で2028年までに取扱電源100MWを目指す。"
        }
      ]
    },
    {
      "id": "n20261020_nipponchikudenchi_nc_kuchiharu_eprx",
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/116/161802-116-48b90587baefba0f378e32c5a0dbec92-432x267.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-20",
      "genre": "operation",
      "title": "日本蓄電池、福岡県嘉麻市「NC口春蓄電所」が需給調整市場での運用を開始",
      "subtitle": "リミックスポイントとの共同ファンドで開発した1,975kW/8,146kWhの蓄電所（TMEIC製・CATL電池）が10月20日から需給調整市場に参入、アグリゲーターはデジタルグリッド",
      "sourceName": "PR TIMES（日本蓄電池株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000116.000161802.html",
      "topics": [
        {
          "theme": "共同ファンド案件の運用開始",
          "conclusion": "日本蓄電池（開発・運営）・リミックスポイント（事業管理）・デジタルグリッド（アグリゲーション）の3社協業モデル",
          "detail": "日本蓄電池とデジタルグリッドは、福岡県嘉麻市の系統用蓄電施設「NC口春蓄電所」で2026年10月20日から需給調整市場での運用を開始したと発表。日本蓄電池とリミックスポイントが共同で組成したファンドで開発した案件で、日本蓄電池が開発・運営・現場管理、リミックスポイントが契約・資金・収支管理などの事業統括、デジタルグリッドがDGPを活用したアグリゲーションと市場参入支援を担う。"
        }
      ]
    },
    {
      "id": "n20261020_growup_kaseguri_ai_aggregation",
      "image": "https://prcdn.freetls.fastly.net/release_image/188531/4/188531-4-8ecbe73443dad12672db0e8a50513614-3358x1892.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-20",
      "genre": "entry",
      "title": "グローアップ、系統用蓄電池向けAIアグリゲーション「かせぐり」を開始",
      "subtitle": "容量市場・一次調整力・JEPX・三次調整力を組み合わせるAI運用で、中部エリアのバックテストでは一次調整力ポジワット単独比で年間最大7,500万円の収益差",
      "sourceName": "PR TIMES（株式会社グローアップ）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000004.000188531.html",
      "topics": [
        {
          "theme": "AIアグリゲーションへの新規参入",
          "conclusion": "単一市場依存から複数市場のバリュースタッキングへの移行を訴求",
          "detail": "グローアップは系統用蓄電池事業「GUグリッド」の一環として、AIによる市場価格予測と充放電制御で複数市場・運用手法を組み合わせるアグリゲーションサービス「かせぐり」を開始。対象は容量市場、一次調整力（ポジワット・ネガワット）、JEPX、三次調整力など。中部エリアの2026年4〜8月データを用いたバックテストでは、一次調整力ポジワットのみの運用と比べ年間収益ベースで最大7,500万円の差が出たとしている。"
        }
      ]
    },
    {
      "id": "n20261019_remixpoint_ena_iwamura3_site",
      "image": "https://prcdn.freetls.fastly.net/release_image/33609/231/33609-231-e78ce5f003cee5829a1424d8fc5244c5-1392x552.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-19",
      "genre": "entry",
      "title": "リミックスポイント、自社保有12か所目「恵那岩村3蓄電所（仮称）」（岐阜県恵那市）の開発用地等を取得",
      "subtitle": "約2MW/約8MWhの高圧蓄電所で、2027年4月着工・7月下旬受電開始・同年秋頃の需給調整市場参入を予定、自社保有目標25か所に対し進捗48%",
      "sourceName": "PR TIMES（株式会社リミックスポイント）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000231.000033609.html",
      "topics": [
        {
          "theme": "自社保有型蓄電所の積み上げ",
          "conclusion": "開発段階を含む自社保有案件が12か所に到達",
          "detail": "リミックスポイントは岐阜県恵那市で「恵那岩村3蓄電所（仮称）」（定格出力約2MW・定格容量約8MWh）の開発用地等を取得。工事は2027年4月着工、蓄電池設置は6月下旬開始、受電開始は7月下旬の予定で、需給調整市場への参入は2027年秋頃を見込む。開発段階を含む自社保有案件は12か所目となり、目標とする25か所に対する進捗率は48%。"
        }
      ]
    },
    {
      "id": "n20261019_nippon_chikudenchi_rsaa_sbi_bess_fund",
      "image": "https://prcdn.freetls.fastly.net/release_image/154894/16/154894-16-e6156919116843af4590d7eeb9163fbf-567x355.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-19",
      "genre": "capital",
      "title": "日本蓄電池・SBIスマートエナジー、系統用蓄電池事業ファンドを組成 ─ RSアセットアドバイザーズが運営開始",
      "subtitle": "全国7件の高圧系統用蓄電施設を対象とするファンドで、RSアセットアドバイザーズがアセットマネジメント、日本蓄電池がオリジネーターとして開発・維持管理を担い、2026年度中の商業運転開始を見込む",
      "sourceName": "PR TIMES（RSアセットアドバイザーズ株式会社／日本蓄電池株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000016.000154894.html",
      "topics": [
        {
          "theme": "系統用蓄電池のファンド化",
          "conclusion": "高圧蓄電所7件をファンド＋ノンリコースPFで資金調達",
          "detail": "SBIスマートエナジーと日本蓄電池が共同で「系統用蓄電池事業ファンド」を組成し、RSアセットアドバイザーズが2026年10月1日から運営（アセットマネジメント業務）を開始。日本蓄電池はオリジネーターとして各施設の開発と維持管理を担う。対象は全国7件の高圧系統用蓄電施設で、SPCを活用したノンリコース型プロジェクトファイナンスで資金を調達し、需給調整市場・卸電力市場・容量市場での収益化を目指す。ファンド規模・総容量は非開示。日本蓄電池も同日に同内容のリリース（000000115.000161802）を発表。"
        }
      ]
    },
    {
      "id": "n20261016_nextes_syndicated_loan_2bn",
      "image": "https://prcdn.freetls.fastly.net/release_image/176308/20/176308-20-a70406d12d4a154c8dfe227cdbdefbee-1920x1080.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-16",
      "genre": "capital",
      "title": "NEXTES、総額20億円のシンジケートローンを締結 ─ 中小機構の債務保証制度を活用",
      "subtitle": "商工中金をアレンジャーに地銀8行が参加する20億円のタームローンで、定置用蓄電池の生産体制強化と研究開発に充当",
      "sourceName": "PR TIMES（株式会社NEXTES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000020.000176308.html",
      "topics": [
        {
          "theme": "国産蓄電池メーカーの資金調達",
          "conclusion": "系統用蓄電池需要の拡大に向け、生産・開発基盤を強化",
          "detail": "旧NExT-e SolutionsのNEXTESは2026年9月17日、商工中金をアレンジャーとし、静岡・京葉・北國・常陽・横浜・七十七・千葉・山梨中央の地域金融機関8行が参加する総額20億円のシンジケートローンを締結。中小企業基盤整備機構の「革新的技術研究成果活用事業円滑化債務保証制度」により貸付額の50%が保証される。資金は定置用蓄電池の生産体制強化と、電池制御技術「ACTIVA」を軸とする研究開発に充てる。"
        }
      ]
    },
    {
      "id": "n20261015_amplify_mihama_50mw_aurora_ing",
      "date": "2026-10-15",
      "genre": "capital",
      "title": "AMP-lifyの福井県美浜町・系統用蓄電池（50MW/200MWh）、ING主幹事の約65億円ファイナンス ─ オーロラが経済性分析を支援",
      "subtitle": "マーチャント型の美浜町プロジェクト（50MW/200MWh）でINGが単独主幹事として約64.8億円を組成、Aurora Energy Researchがマーケットアドバイザーとして収益見通しを提供",
      "sourceName": "PR TIMES（オーロラ・エナジー・リサーチ）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000009.000167879.html",
      "topics": [
        {
          "theme": "マーチャント型大型BESSのファイナンス",
          "conclusion": "市場収益のみに依拠する大型案件で外資系銀行主導の資金調達が成立",
          "detail": "AMP-lify株式会社が福井県美浜町で開発する出力50MW・容量200MWhの系統用蓄電池プロジェクトについて、ING Wholesale Bankingが単独主幹事として約64億8,100万円のファイナンスを組成。電力市場での取引で収益を得るマーチャント型で、英Aurora Energy Researchが独自の日本電力市場モデルに基づく収益見通しレポートを提供した。同日、オーロラは住友商事の浪江町蓄電所（62MW）の経済性分析支援も発表している。"
        }
      ]
    },
    {
      "id": "n20261015_nihonchikudenchi_nc_nagahama_mikawa_market",
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/114/161802-114-50448f7bacd304f3d524edd320fd27be-864x650.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-15",
      "genre": "operation",
      "title": "日本蓄電池、滋賀県長浜市「NC長浜市三川町蓄電所」が需給調整市場へ参入",
      "subtitle": "1,999kW/8,146kWhの高圧蓄電所が2026年10月13日に需給調整市場での運用を開始、アグリゲーターはデジタルグリッド",
      "sourceName": "PR TIMES（日本蓄電池株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000114.000161802.html",
      "topics": [
        {
          "theme": "NCシリーズ蓄電所の市場運用開始",
          "conclusion": "TMEIC製システム（CATLセル）の蓄電所がデジタルグリッド経由で市場参入",
          "detail": "日本蓄電池が開発・運用・現場管理を担う「NC長浜市三川町蓄電所」（定格出力1,999kW・容量8,146kWh）が、2026年10月13日から需給調整市場での運用を開始した。蓄電池システムはTMEIC製（電池セルはCATL）。アグリゲーションはデジタルグリッドが自社プラットフォームで担い、再エネの出力変動吸収・平準化に貢献するとしている。"
        }
      ]
    },
    {
      "id": "n20261014_fantasista_nagahama_pss_construction",
      "image": "https://prcdn.freetls.fastly.net/release_image/93934/64/93934-64-c9a5fcb3cb201c77888ab39f3e9ab48f-1448x1086.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-14",
      "genre": "epc",
      "title": "fantasista、系統用蓄電池事業の第2号案件「fantasista nagahama PSS」（滋賀県長浜市）の建設を開始",
      "subtitle": "定格1,999kW/7,521kWhの高圧蓄電所を2026年10月に着工、2027年4月運用開始予定（蓄電池パワーエックス、PCS富士電機、アグリゲーターE-Flow）",
      "sourceName": "PR TIMES（株式会社fantasista）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000064.000093934.html",
      "topics": [
        {
          "theme": "上場企業グループの蓄電所第2号案件",
          "conclusion": "群馬太田に続く高圧案件を着工し、特別高圧（東京都稲城市）も計画",
          "detail": "東証スタンダード上場のfantasista（1783）グループのNC MAX WORLD傘下SPC「合同会社fantasista battery 3」が事業主体。滋賀県長浜市の約1,790㎡に定格出力1,999kW・容量7,521kWhの蓄電所を建設し、2027年3月完工・4月運用開始を予定。基本設計・建設はスズカ電工、蓄電池パワーエックス、PCS富士電機、EMSニシム電子工業でJC-STAR認証取得済み。アグリゲーターは関西電力子会社のE-Flow。"
        }
      ]
    },
    {
      "id": "n20261014_sanwasystem_first_bess_operation_5orders",
      "image": "https://prcdn.freetls.fastly.net/release_image/187082/2/187082-2-defb6305cc53aed303ebdd2a6b66acf0-1372x960.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-14",
      "genre": "entry",
      "title": "サンワシステム（高島グループ）、系統用蓄電池事業の第1号案件が運転開始 ─ 追加5件を受注",
      "subtitle": "2026年1月に蓄電事業部を発足、5月着工の第1号案件が9月に運転開始し、さらに5件を受注済み。2027年までに約30MW、中長期で100MW超を目標",
      "sourceName": "PR TIMES（株式会社サンワシステム）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000002.000187082.html",
      "topics": [
        {
          "theme": "商社系子会社のBESS事業参入",
          "conclusion": "発足約2か月で初受注、パイプラインは50MW超",
          "detail": "東証プライム上場の高島（8007）の子会社サンワシステムは、オフサイトPPA等の再エネ事業の経験を生かし2026年1月に蓄電事業部を設立。開発・設計・調達・施工・保守を担い、サンライフコーポレーション（アグリゲーター・蓄電池メーカー選定）やデジタルグリッド（アグリゲーション・運用）と連携する。第1号案件（所在地・規模は非公表）は5月着工・9月運転開始。追加5件も順次着工予定。"
        }
      ]
    },
    {
      "id": "n20261013_qenest_sano_primary_reserve_entry",
      "image": "https://prcdn.freetls.fastly.net/release_image/126341/33/126341-33-4d9ba54597ce7464a8b48f1f03d2a268-1300x975.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-13",
      "genre": "operation",
      "title": "Q.ENEST（キューエネス）ホールディングス、自社所有の系統用蓄電池で需給調整市場へ参入",
      "subtitle": "ハンファジャパン系のQ.ENESTが「Q.ENEST 佐野高圧蓄電所」（栃木県佐野市・1,999kW/8,226kWh）で2026年10月から一次調整力の運用を開始",
      "sourceName": "PR TIMES（Q.ENESTホールディングス株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000033.000126341.html",
      "topics": [
        {
          "theme": "自社保有・自社運用での市場参入",
          "conclusion": "卸電力市場での充放電運用（2026年5月〜）に続き、需給調整市場（一次調整力）へ参入",
          "detail": "Q.ENESTはハンファジャパンの電力事業会社として2023年に設立。佐野高圧蓄電所は自社で保有・運用し、2026年5月から卸電力市場で充放電運用、10月から一次調整力に参入した。今後は卸電力市場・需給調整市場・容量市場・市場外契約を組み合わせた運用を目指し、AIによる市場予測・充放電制御の高度化やVPP事業による多様なリソースの統合管理も進める。"
        }
      ]
    },
    {
      "id": "n20261013_sunvillage_4sites_balancing_market_entry",
      "date": "2026-10-13",
      "genre": "operation",
      "title": "サンヴィレッジ、系統用蓄電池4案件（合計8MW/32MWh）の需給調整市場への参入を完了",
      "subtitle": "栃木県足利市・埼玉県本庄市（2件）・寄居町の各2MW/8MWh蓄電所が2026年9月までに参入審査に合格し実需給を開始、アグリゲーターは丸紅新電力",
      "sourceName": "PR TIMES（株式会社サンヴィレッジ）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000079.000086244.html",
      "topics": [
        {
          "theme": "開発〜アグリゲーションのフルパッケージ",
          "conclusion": "サンヴィレッジがEPC・O&M、丸紅新電力がアグリゲーションを担う体制で4案件すべてが需給調整市場で稼働",
          "detail": "足利（2025年9月受電→2026年1月参入）、本庄①（2026年3月受電→6月参入）、本庄②（4月受電→7月参入）、寄居（7月受電→9月参入）の4案件。サンヴィレッジは土地・系統権利の提供、EPC、O&Mを、丸紅新電力は試運転対応・一般送配電事業者との調整・市場入札を担当。開発からアグリゲーションまで一体の「系統用蓄電池のフルパッケージ商品」を第三者向けに展開し、全国で事業を拡大する方針。"
        }
      ]
    },
    {
      "id": "n20261013_enecho_derwg4_subsidy_bess_operation_data",
      "image": "https://bessnews.jp/institutional/proffessional/4630803102001/img/thumbnail.jpg",
      "date": "2026-10-13",
      "genre": "policy",
      "title": "エネ庁、補助金採択の系統用蓄電池の2025年度運用データを検証 ─ 「ほぼ需給調整市場だけ」の運用モデルに影響の可能性（分散型エネルギー推進戦略WG 第4回）",
      "subtitle": "運用は一次調整力が中心、スポットの売買単価差は約6.5円/kWh。上限価格の引下げ（19.51円→15円→10円、最終7.21円まで）と応札不足の縮小で従来モデルに影響と指摘",
      "sourceName": "BESS NEWS（資源エネルギー庁 DER-WG資料の解説）",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4630803102001/",
      "topics": [
        {
          "theme": "需給調整市場依存モデルの見直し",
          "conclusion": "エネ庁資料は「ほぼ需給調整市場のみで運用を行う従来のビジネスモデルに影響を及ぼす可能性」と明記",
          "detail": "補助金案件の2025年度実績では、一次調整力の約定1コマ収入・約定コマ数ともスポットを上回った。スポットの平均買電8.3円/kWh・売電14.8円/kWhで差は約6.5円（費用控除前）。補助金・長期脱炭素電源オークション案件の運転開始見込みは約510万kW、2026年6月末の契約申込みは約4,100万kW、接続検討は約2億1,100万kW。出力制御抑制に資する取組の検討も提案された。"
        }
      ]
    },
    {
      "id": "n20261013_sii_bess_subsidy_faq_update",
      "image": "https://bessnews.jp/institutional/standard/4630802102001/img/thumbnail.jpg",
      "date": "2026-10-13",
      "genre": "policy",
      "title": "系統用蓄電池補助金のFAQが3問追加 ─ 土地取得・系統連系契約は交付決定前に契約可、蓄電池・PCSの発注は交付決定後",
      "subtitle": "令和7年度補正「系統用蓄電システム等導入支援事業」（SII、公募締切11月4日17時必着）のFAQが18問→21問に。防音壁・フェンスは補助対象外と明記",
      "sourceName": "BESS NEWS（SII公表FAQの解説）",
      "sourceUrl": "https://bessnews.jp/institutional/standard/4630802102001/",
      "topics": [
        {
          "theme": "補助金申請実務の留意点",
          "conclusion": "交付決定前に前倒しで契約できるのは補助対象外費用のみ",
          "detail": "10月9日版FAQで追加されたのはNo.7（複数年度事業の概算払は採択事業者に別途案内）、No.10（土地取得費・系統連系契約費など補助対象外費用は交付決定前の契約・発注可）、No.14（防音壁・フェンスは補助対象外）。蓄電池・PCS等の補助対象経費は交付決定日（2027年1月上旬以降予定）以降の契約が必要で、一括契約の場合は契約単位ごとにSIIへの確認が推奨される。申請はJグランツと書類郵送の併用。"
        }
      ]
    },
    {
      "id": "n20261013_helios_lowvoltage_primary_reserve_demo",
      "image": "https://prcdn.freetls.fastly.net/release_image/185181/4/185181-4-769ee740ae6d0f94a298a8f4d01aa095-2400x1260.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-13",
      "genre": "operation",
      "title": "ヘリオス、クラウドで束ねた低圧蓄電所で一次調整力を実証 ─ 追従率100%・応動1.8秒",
      "subtitle": "神奈川・千葉の低圧蓄電所2拠点（各49.9kW/205.02kWh）を仮想EMSで統合し、一次調整力の事前審査項目に沿った試験で要件をクリア",
      "sourceName": "PR TIMES（株式会社ヘリオス）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000004.000185181.html",
      "topics": [
        {
          "theme": "低圧アグリゲーションの技術実証",
          "conclusion": "クラウド経由でも一次調整力の応動要件（30秒以内）を大きく下回る1.8秒で応動",
          "detail": "ワンズエナジー、スマートパワーシステムと協力し、9月28日に約定量99kWの模擬信号試験で追従率100%（基準90%以上）、周波数急低下時は1.8秒で応動し2秒で約定量の98%に到達。9月29日には実系統で1時間の連続動作も確認した（市場取引実績ではない）。2026年度から低圧リソースの需給調整市場参入が始まったが最低入札量は1MWのため、約25区画を束ねる「低圧アグリゲーションサービス」として実取引開始を準備する。"
        }
      ]
    },
    {
      "id": "n20261008_everylab_lowvoltage_100projects",
      "image": "https://prcdn.freetls.fastly.net/release_image/185462/4/185462-4-26d9d5d0021ae99a031ae2483b792164-1536x1024.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-08",
      "genre": "entry",
      "title": "エブリーラボ、低圧系統用蓄電池の申請済み・申請準備案件が100件突破 ─ 土地付きプラン50件を先行販売",
      "subtitle": "東北・東京電力管内中心に49.9kW/200kWhクラスの低圧蓄電所を開発、2027年に年間200件の販売を目指す",
      "sourceName": "PR TIMES（エブリーラボ株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000004.000185462.html",
      "topics": [
        {
          "theme": "低圧蓄電所の開発・販売拡大",
          "conclusion": "土地と設備を一体化した「土地付き低圧系統用蓄電池プラン」を第一期50件限定で販売開始",
          "detail": "福島県郡山市のエブリーラボは、8月20日時点で申請完了25件・手続き着手55件だった案件が、申請済み・申請準備合わせて100件を突破したと発表。土地を持たない法人・個人も同社の開発案件から購入を検討できる。なお低圧蓄電池は敷地分割対策などの制度見直しが進行中で、計画は電力会社の接続検討結果により変わり得るとしている。"
        }
      ]
    },
    {
      "id": "n20261008_gritz_3sites_energized",
      "image": "https://prcdn.freetls.fastly.net/release_image/117277/12/117277-12-7ee987affd0fd5da27a488c39269f90e-3400x2550.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-08",
      "genre": "operation",
      "title": "GRITZ、高圧系統用蓄電所3拠点（茨城・栃木・岩手）で受電開始",
      "subtitle": "北茨城市・栃木市・奥州市の各1,986kW/8,194kWhが9月28日〜10月8日に順次受電、2027年度までに40MW/160MWhの開発を計画",
      "sourceName": "PR TIMES（株式会社GRITZ）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000012.000117277.html",
      "topics": [
        {
          "theme": "高圧蓄電所の受電開始",
          "conclusion": "GRITZが自社開発の高圧系統用蓄電所3拠点で受電を開始した。",
          "detail": "茨城県北茨城市（9月28日）、栃木県栃木市（10月5日）、岩手県奥州市（10月8日）の3拠点で受電開始。いずれも定格出力1,986kW・蓄電容量8,194kWh。同社は用地選定・取得から系統連系手続き、設計・施工、機器調達、アグリゲーター選定までを一貫して手掛け、東京電力・東北電力エリアを中心に2027年度までに40MW/160MWhの開発を計画している。"
        }
      ]
    },
    {
      "id": "n20261008_nihonchikudenchi_ncpioneer_pf",
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/113/161802-113-fd047bf99b5089c8b0d00fa1551e0bde-2000x1410.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-08",
      "genre": "capital",
      "title": "日本蓄電池・リミックスポイント出資のSPC「NCパイオニア」、全国7件の高圧蓄電所でSMTBリースとプロジェクトファイナンス契約",
      "subtitle": "SMTBリースをシニアレンダーとするノンリコースPF、AMはecoプロパティーズが受託し私募ファンドとして運営",
      "sourceName": "PR TIMES（日本蓄電池株式会社／株式会社ecoプロパティーズ）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000113.000161802.html",
      "topics": [
        {
          "theme": "高圧蓄電所ポートフォリオのPF組成",
          "conclusion": "日本蓄電池とリミックスポイントが共同出資する合同会社NCパイオニアが、全国7件の高圧系統用蓄電施設を対象にノンリコース型プロジェクトファイナンス契約を締結した。",
          "detail": "シニアレンダーはSMTBリース。対象は全国に分散配置された高圧蓄電施設7件で、需給調整市場・卸電力市場・容量市場での収益化を想定。アセットマネジメントはecoプロパティーズが受託し、私募ファンドとして運営する（同社も同日発表）。日本蓄電池はPFとファンド化による資金循環モデルを構築し、蓄電施設を金融商品として投資家に提供する方針。金額・個別所在地は非開示。"
        }
      ]
    },
    {
      "id": "n20261008_hexa_oyabe_50mw",
      "image": "https://prcdn.freetls.fastly.net/release_image/173123/9/173123-9-dbe45b414be6fc52b93f6c599f231e05-2560x1440.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-08",
      "genre": "epc",
      "title": "ヘキサ・エネルギーサービス、富山県小矢部市と共同記者会見 ─ 北陸最大級「ヘキサ小矢部蓄電所」（50MW）の建設へ",
      "subtitle": "第1回長期脱炭素電源オークション落札案件、9月6日に地鎮祭を実施し2028年5月の商業運転開始を予定",
      "sourceName": "PR TIMES（ヘキサ・エネルギーサービス合同会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000009.000173123.html",
      "topics": [
        {
          "theme": "北陸の大型蓄電所",
          "conclusion": "ヘキサ・エネルギーサービスが小矢部市長と共同記者会見を行い、送電端容量50MWacの「ヘキサ小矢部蓄電所」の事業概要を発表した。",
          "detail": "所在地は富山県小矢部市石名田で、北陸地域で最大級の系統用蓄電所となる。経産省の第1回長期脱炭素電源オークションで落札した案件で、2026年9月6日に地鎮祭を実施、2028年5月の商業運転開始を予定。再エネ余剰時に充電し不足時に放電することで、北陸エリアの需給安定化に貢献するとしている。"
        }
      ]
    },
    {
      "id": "n20261001_sumitomo_namie_62mw_construction",
      "date": "2026-10-01",
      "genre": "epc",
      "title": "住友商事、福島県浪江町で系統用蓄電所（62MW/291MWh）の建設を開始",
      "subtitle": "長期脱炭素電源オークション落札案件、三菱UFJ銀行をリードアレンジャーとするPFを組成し2029年の商業運転開始を予定",
      "sourceName": "住友商事 ニュースリリース",
      "sourceUrl": "https://www.sumitomocorp.com/ja/jp/news/release/2026/group/21720",
      "topics": [
        {
          "theme": "大型蓄電所の着工",
          "conclusion": "住友商事が100%出資する浪江蓄電所合同会社が、福島県浪江町で定格出力62MW・蓄電容量291MWhの系統用蓄電所の建設を開始した。",
          "detail": "BSホールディングス経由で住友商事が100%出資。長期脱炭素電源オークションの採択案件で、三菱UFJ銀行をリードアレンジャーとするプロジェクトファイナンスを組成し、2026年10月1日に建設工事を開始した。商業運転開始は2029年を予定。EPC・蓄電池メーカーは開示されていない。"
        }
      ]
    },
    {
      "id": "n20261007_enecho_lowvoltage_site_split",
      "image": "https://bessnews.jp/institutional/proffessional/4630203102004/img/thumbnail.jpg",
      "date": "2026-10-07",
      "genre": "policy",
      "title": "低圧系統用蓄電池の敷地分割対策案 ─ 地権者確認を「1年遡り」→「5年遡り」へ、特段の理由5から蓄電設備を除外（次世代電力系統WG 第13回）",
      "subtitle": "エネ庁が10月6日のWGで提示。低圧蓄電池の契約申込みは2026年8月末時点で約13万kW・約2,800件に急増",
      "sourceName": "BESS NEWS（資源エネルギー庁 次世代電力系統WG 第13回）",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4630203102004/",
      "topics": [
        {
          "theme": "低圧連系の敷地分割規制",
          "conclusion": "一体の土地を名義分割して低圧連系する案件への対策として、地権者同一性の確認期間延長と例外規定からの蓄電設備除外が示された。",
          "detail": "低圧蓄電池は接続検討プロセスがなく保証金も不要なため、土地分割で昇圧を回避する事例が増加。事務局案は、名義を分けた分割と判断される場合の地権者確認を1年遡りから5年遡りへ変更し、異種設備隣接の例外（特段の理由5）から蓄電設備を外す方向。施行時期・経過措置・申込済み案件の扱いは未定。"
        }
      ]
    },
    {
      "id": "n20261007_enecho_connection_study_fee",
      "image": "https://bessnews.jp/institutional/proffessional/4630203102003/img/thumbnail.jpg",
      "date": "2026-10-07",
      "genre": "policy",
      "title": "接続検討料（22万円／地点）の引き上げ案、まず系統用蓄電池を対象に全国一律で ─ デポジット・容量別加算・混雑加算の3手法を例示",
      "subtitle": "接続検討受付済みは約2億1,100万kW（連系済み128万kW）に膨張、事業化の蓋然性が低い案件を抑制するディスインセンティブとして検討",
      "sourceName": "BESS NEWS（資源エネルギー庁 次世代電力系統WG 第13回）",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4630203102003/",
      "topics": [
        {
          "theme": "接続検討料の見直し",
          "conclusion": "系統用蓄電池の接続検討料（現行税込22万円/地点）を全国一律で引き上げる方針が示され、手法として預託金・容量別加算・混雑加算の3案が例示された。",
          "detail": "8月導入の申込件数上限に続く空押さえ対策の位置づけ。対象はまず系統用蓄電池に限定し、他電源は今後検討。引き上げ部分は事業化の蓋然性が低い案件へのディスインセンティブとする。引き上げ幅・適用時期・最終手法は諸外国事例やヒアリングを踏まえ次回以降に議論予定。"
        }
      ]
    },
    {
      "id": "n20261007_enecho_n1_charge_stop_dc",
      "image": "https://bessnews.jp/institutional/proffessional/4630203102001/img/thumbnail.jpg",
      "date": "2026-10-07",
      "genre": "policy",
      "title": "データセンター等の早期接続のため、系統用蓄電池にN-1充電停止装置の事後設置・充放電制限を求める検討を提起（次世代電力系統WG 第13回）",
      "subtitle": "既に連系済みの蓄電池にも後付けで装置設置を求める可能性、2035年度のDC最大需要は2026年度比で約600万kW増の見込み",
      "sourceName": "BESS NEWS（資源エネルギー庁 次世代電力系統WG 第13回）",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4630203102001/",
      "topics": [
        {
          "theme": "連系後の充電制約追加の可能性",
          "conclusion": "系統事故時に蓄電池の充電を停止させ、その分の系統容量をデータセンター等の一般需要に割り当てる考え方が検討段階で提起された。",
          "detail": "資源エネルギー庁は10月6日のWGで、大規模需要の早期接続策として蓄電池へのN-1充電停止装置の事後設置と充放電制限を提起。対象案件・条件・費用負担は未定。充電側で系統容量を確保している既連系の蓄電所事業者にとって、連系後に制約条件が追加される可能性があり、収益影響の試算が必要になる。"
        }
      ]
    },
    {
      "id": "n20261007_enecho_jcstar_guideline_pubcomment",
      "image": "https://bessnews.jp/technology/standard/4630202405001/img/thumbnail.jpg",
      "date": "2026-10-07",
      "genre": "policy",
      "title": "系統用蓄電池のPCS・BMS・EMSにJC-STAR★1を求める系統連系技術要件ガイドライン改定案、意見公募開始（締切11月6日）",
      "subtitle": "特高・高圧は2027年4月1日、低圧は同年10月1日以降の契約申込み受付分から適用予定、ガイドラインは年内改定見込み",
      "sourceName": "BESS NEWS（資源エネルギー庁）",
      "sourceUrl": "https://bessnews.jp/technology/standard/4630202405001/",
      "topics": [
        {
          "theme": "サイバーセキュリティ要件の義務化",
          "conclusion": "資源エネルギー庁が10月6日、IP通信機能を持つPCS・BMS・EMS等に「JC-STAR★1以上」の適合ラベル取得を求めるガイドライン改定案を公表し、意見公募を開始した。",
          "detail": "「電力品質確保に係る系統連系技術要件ガイドライン」の改定案。適用は契約申込みの受付日で判定し、受付済み案件には遡及しないが、既設設備の機器交換時は交換機器に要件が適用される。風力は2027年4月、燃料電池は2028年4月に適用予定。意見はe-Gov・郵送・電子メールで11月6日まで受付。"
        }
      ]
    },
    {
      "id": "n20261001_nttanode_aomori_misawa",
      "companies": ["NTTアノードエナジー"],
      "image": "https://prcdn.freetls.fastly.net/release_image/111866/80/111866-80-f1718eee2420f5a520cf4577bc877320-3900x2921.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-01",
      "genre": "operation",
      "title": "NTTアノードエナジー、「青森三沢蓄電所」（青森県三沢市・1,999kW/8,226kWh）の商用運転を開始",
      "subtitle": "2026年9月に商用運転を開始し、同社が自社開発・運用する蓄電所は全国11システムに。2028年度までに23システムの運用開始を予定",
      "sourceName": "PR TIMES（NTTアノードエナジー株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000080.000111866.html",
      "topics": [
        {
          "theme": "NTTアノードエナジーの自社蓄電所拡大",
          "conclusion": "NTTアノードエナジーが青森県三沢市南町に建設した「青森三沢蓄電所」（PCS出力1,999kW・公称容量8,226kWh、リチウムイオン電池）が2026年9月から商用運転を開始した。",
          "detail": "容量は約720世帯の1日分の電力使用量に相当。同社自らアグリゲーターとして卸電力市場・需給調整市場・容量市場での最適取引、充放電制御、一元的な保守監視を行う。本蓄電所で自社開発・運用の蓄電所は全国11システムとなり、2028年度までに23システムの運用開始を計画している。"
        }
      ]
    },
    {
      "id": "n20261001_meti_inspection_notice127",
      "image": "https://bessnews.jp/institutional/standard/4629602102002/img/thumbnail.jpg",
      "date": "2026-10-01",
      "genre": "policy",
      "title": "経産省、点検頻度告示を改正（告示第127号）─ 柱上の高圧変圧器も落下防止・上面点検の措置で設備条件に適合",
      "subtitle": "外部委託の高圧蓄電所の受変電設備は、第7号イ〜ニを全て満たせば点検頻度「二月に一回以上」から「三月に一回以上」の区分へ移行可能に",
      "sourceName": "BESS NEWS",
      "sourceUrl": "https://bessnews.jp/institutional/standard/4629602102002/",
      "topics": [
        {
          "theme": "蓄電所の保安管理（点検頻度）の制度改正",
          "conclusion": "経済産業省が2026年10月1日、保安管理業務の外部委託に関する点検頻度告示の第4条第7号イを改正し公布日に施行。柱上に高圧変圧器がある構成でも、落下防止と上面点検の措置があれば設備条件に適合するとした。",
          "detail": "蓄電所の受変電設備は第7号イ〜ニ（柱上変圧器・絶縁油・地絡保護・変成器）を全て満たせば区分ハ（三月に一回以上、換算係数0.33）となり、従来の区分ニ（二月に一回以上、0.36）から移れる。同日改正の主任技術者制度Q&Aは、月次はカメラ等で上部確認、年次は高所作業車等で近接確認を措置例として示した。設置者は受託者と点検計画・保安規程・委託契約の見直しを検討する余地がある。"
        }
      ]
    },
    {
      "id": "n20261005_keiyogas_isesaki_bess",
      "companies": ["京葉ガス", "サンヴィレッジ", "丸紅新電力"],
      "image": "https://prcdn.freetls.fastly.net/release_image/125331/12/125331-12-e519c1063ca7053f5431be0f33d4e502-1448x1086.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-05",
      "genre": "operation",
      "title": "京葉ガス、初の国内系統用蓄電所（群馬県伊勢崎市・2MW/8MWh）が本格稼働",
      "subtitle": "SPC「KG BESS合同会社」が運営する高圧蓄電所が10月1日に稼働開始、開発・建設はサンヴィレッジ、アグリゲーターは丸紅新電力",
      "sourceName": "PR TIMES（京葉ガス株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000012.000125331.html",
      "topics": [
        {
          "theme": "京葉ガスの国内系統用蓄電池事業参入",
          "conclusion": "京葉ガスが群馬県伊勢崎市に同社初の国内系統用蓄電所（出力2MW・容量8MWh）を開設し、2026年10月1日から本格稼働を開始した。",
          "detail": "運営は2026年2月設立のKG BESS合同会社（代表社員：京葉ガス不動産、業務執行社員：京葉ガス）。開発・建設はサンヴィレッジ（同日に建設完了を発表）、アグリゲーターは丸紅新電力。卸電力市場・需給調整市場・容量市場で電力・調整力を提供する。2025年6月の米国系統用蓄電池案件への出資に続く取り組みで、中期経営計画2025-2027に沿った新規事業。"
        }
      ]
    },
    {
      "id": "n20260930_mufgtrust_yufu_yonezawa",
      "companies": ["三菱UFJ信託銀行", "オリックス"],
      "image": "https://prcdn.freetls.fastly.net/release_image/36656/377/36656-377-f29d24a729438c7faf1369dd22f1ba68-762x603.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-30",
      "genre": "capital",
      "title": "三菱UFJ信託銀行、大分県由布市・山形県米沢市の大型系統用蓄電所事業に参画",
      "subtitle": "由布蓄電所（70MW/280MWh、2028年運転開始予定）と米沢蓄電所（75MW/309MWh、2030年予定）にオリックス等と共同出資",
      "sourceName": "PR TIMES（三菱UFJ信託銀行）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000377.000036656.html",
      "topics": [
        {
          "theme": "信託銀行による特高蓄電所への出資",
          "conclusion": "三菱UFJ信託銀行が子会社を通じ、オリックス等と共に大分県由布市（70MW/280MWh）と山形県米沢市（75MW/309MWh）の系統用蓄電所事業に参画した。",
          "detail": "由布蓄電所は2028年、米沢蓄電所は2030年の商業運転開始を予定。両蓄電所は卸電力市場・需給調整市場・容量市場に参加する。アセットマネジメントは三菱UFJ信託銀行の完全子会社が担う。金融機関による大型BESSへのエクイティ参画の事例として注目される（蓄電所ネットの報道を参照）。"
        }
      ]
    },
    {
      "id": "n20260930_hybrid_reu511_saga",
      "companies": ["HYBRID", "RE100電力"],
      "image": "https://prcdn.freetls.fastly.net/release_image/191820/1/191820-1-abae22ecdd9eb06f2a70d0b1ac89278c-1672x941.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-30",
      "genre": "epc",
      "title": "HYBRID、JC-STAR★1適合設備を採用した「RE.U511蓄電所」（佐賀市・2MW/8MWh）を起点に系統用蓄電所事業を本格展開",
      "subtitle": "佐賀市本庄町の高圧蓄電所をEPCとして手掛け、2027年4月の運転開始を予定、運転後のアグリゲーション・O&MはRE100電力が担当",
      "sourceName": "PR TIMES（株式会社HYBRID）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000001.000191820.html",
      "topics": [
        {
          "theme": "JC-STAR適合設備を採用した高圧蓄電所",
          "conclusion": "HYBRIDが佐賀県佐賀市本庄町で出力2MW・容量8MWhの「RE.U511蓄電所」を手掛け、これを起点に系統用蓄電所事業を本格展開する。",
          "detail": "IoT製品のセキュリティ適合性評価制度「JC-STAR」★1適合設備を採用。2027年4月の商業運転開始を予定し、運転開始後のアグリゲーションおよびO&MはRE100電力が担当する。2027年4月以降は機器交換時にもJC-STAR取得製品が原則必要となる中、先行対応した案件として位置付けられる。"
        }
      ]
    },
    {
      "id": "n20260929_greenenergy_fukuchiyama_start",
      "companies": ["グリーンエナジー&カンパニー"],
      "image": "https://prcdn.freetls.fastly.net/release_image/71823/42/71823-42-53c903af8e24ea00fff336a20edf600f-1300x688.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-29",
      "genre": "operation",
      "title": "グリーンエナジー＆カンパニー、自社保有の系統用蓄電所が京都府福知山市で運用開始",
      "subtitle": "出力1,999kW・容量8,146kWhのLFP蓄電所が9月29日に運用開始、鹿児島・広島に続く自社保有3拠点目で関西エリアに初展開",
      "sourceName": "PR TIMES（株式会社グリーンエナジー＆カンパニー）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000042.000071823.html",
      "topics": [
        {
          "theme": "自社保有蓄電所の3拠点目",
          "conclusion": "グリーンエナジー＆カンパニーが京都府福知山市土師で自社保有の系統用蓄電所（1,999kW/8,146kWh）の運用を開始した。",
          "detail": "リン酸鉄リチウムイオン電池を採用し、子会社のマイクロGX京都合同会社が運営する。鹿児島・広島に続く自社保有3拠点目で、関西エリアへの初展開となる。卸電力市場（JEPX）での運用から開始する。EPC受注に加え、自社保有による蓄電所事業の拡大を進めている。"
        }
      ]
    },
    {
      "id": "n20260925_venaenergy_nre_nakagawa2_ltda",
      "companies": ["ヴィーナ・エナジー・ジャパン"],
      "image": "https://prcdn.freetls.fastly.net/release_image/52790/71/52790-71-b91060fab8e9ba07c40fec63af42c1fc-3900x2925.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-25",
      "genre": "entry",
      "title": "ヴィーナ・エナジー、2025年度長期脱炭素電源オークションで「NRE中川第二蓄電所」（長野県松本市）が落札",
      "subtitle": "落札容量46,828kWのリチウムイオン系統用蓄電池案件、彦根蓄電所（2.0MW）に続く国内蓄電池事業",
      "sourceName": "PR TIMES（ヴィーナ・エナジー・ジャパン株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000071.000052790.html",
      "topics": [
        {
          "theme": "長期脱炭素電源オークション落札",
          "conclusion": "ヴィーナ・エナジーが長野県松本市で計画する「NRE中川第二蓄電所」が、2025年度（応札年度）長期脱炭素電源オークションで落札容量46,828kWとして落札された。",
          "detail": "電力広域的運営推進機関が実施したオークションで、リチウムイオン蓄電池による系統用蓄電池プロジェクトとして落札。蓄電容量（kWh）や運転開始時期は公表されていない。同社は前年に商業運転を開始した滋賀県彦根市の彦根蓄電所（2.0MW）に続き、国内での蓄電池事業を大型化させる。"
        }
      ]
    },
    {
      "id": "n20261005_nextes_activa",
      "companies": ["NEXTES"],
      "image": "https://prcdn.freetls.fastly.net/release_image/176308/19/176308-19-5a7da39d876772223c42b1836d73b99e-1920x1080.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-05",
      "genre": "entry",
      "title": "NEXTES、独自の電池制御技術「ACTIVA（アクティバ）」を公開",
      "subtitle": "アクティブバランス方式でセル・モジュール間のエネルギーを移動させ損失を抑制、系統用蓄電システム「NX-CE007」「NX-CE009」に搭載",
      "sourceName": "PR TIMES（株式会社NEXTES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000019.000176308.html",
      "topics": [
        {
          "theme": "電池制御技術「ACTIVA」",
          "conclusion": "蓄電池メーカーのNEXTESが、蓄えた電気を無駄なく活かすための独自電池制御技術「ACTIVA」を公開した。",
          "detail": "従来のパッシブバランス方式はセル間の充電量のばらつきを熱として放出していたが、ACTIVAはアクティブ・セルバランス（ACB）、アクティブ・モジュールバランス（AMB）、ラック単位のインテリジェント・ホットプラグ・スイッチ（IHS）で電池間のエネルギーを移動させ損失を抑える。関連特許は国内25件以上・海外34件以上。13ftコンテナ型「NX-CE007」とキャビネット型「NX-CE009」の系統用蓄電システムに実装されている。"
        }
      ]
    },
    {
      "id": "n20260930_occta_ltda2026_manual",
      "image": "https://bessnews.jp/institutional/proffessional/4629503102001/img/thumbnail.jpg",
      "date": "2026-09-30",
      "genre": "policy",
      "title": "長期脱炭素電源オークション2026年度の業務マニュアルが確定 ─ 事業者情報の登録は10月13日から、電源等情報の再申込は1回のみ",
      "subtitle": "OCCTOが業務マニュアル第1版を公表、蓄電池は10月19〜23日の電源等情報登録が山場で、応札は2027年1月19〜26日の予定",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4629503102001/",
      "topics": [
        {
          "theme": "2026年度長期脱炭素電源オークションのスケジュール",
          "conclusion": "電力広域的運営推進機関（OCCTO）が9月30日に2026年度長期脱炭素電源オークションの業務マニュアル第1版を公表し、参加手続きの日程が確定した。",
          "detail": "事業者情報の登録は10月13〜16日、蓄電池事業者にとって山場となる電源等情報の登録は10月19〜23日で、不合格の場合の再申込は1回のみに限られる。接続検討回答書（D2）が参加資格通知書発行の必須条件となり、蓄電池には専用書類D41〜D55（2026年度内に実施した説明会の議事録D51等）が求められる。応札は2027年1月19〜26日の予定。"
        }
      ]
    },
    {
      "id": "n20260930_chugoku_pumped_hydro_suspension",
      "image": "https://bessnews.jp/market/proffessional/4629503001001/img/thumbnail.jpg",
      "date": "2026-09-30",
      "genre": "policy",
      "title": "中国エリアの揚水随契、運用権貸与を中断 ─ 2026年度下期の需給調整市場（複合商品）は随契分を控除せず募集",
      "subtitle": "中国電力NWが揚水発電機の運転制約で運用権貸与を中断、中国エリアの募集枠が一時拡大し蓄電池の応札機会が増える可能性",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/market/proffessional/4629503001001/",
      "topics": [
        {
          "theme": "下期の複合市場商品の募集量",
          "conclusion": "中国電力ネットワークが9月29日、揚水発電機の運用権貸与を中断していると公表。中国エリアでは当面、随契分を控除せず調整力必要量どおりに募集が行われる。",
          "detail": "随意契約自体は解約されておらず中断状態で、再開時期は未定。再開されれば募集量は再び随契分だけ縮小する。一方、東京（約120万kW）・中部（約61万kW）・関西（約47万kW）・東北（最大23万kW）の4エリアは随契を継続し、下期も随契分を控除した募集量となる。中国エリアの蓄電池事業者には応札機会拡大の可能性があるが、募集量変動に応じた柔軟な入札戦略が求められる。"
        }
      ]
    },
    {
      "id": "n20261002_sassor_port_aggregation",
      "companies": ["Sassor", "ポート"],
      "date": "2026-10-02",
      "genre": "capital",
      "title": "Sassorとポート、高圧系統用蓄電所のアグリゲーション運用に関する契約を締結",
      "subtitle": "東京電力エリアの約2MW/8MWh蓄電所を対象に、2027年上期の系統連系にあわせJEPX・需給調整市場・容量市場のマルチマーケット運用を開始予定",
      "sourceName": "PR TIMES（ポート株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000223.000016325.html",
      "topics": [
        {
          "theme": "アグリゲーション契約の内容",
          "conclusion": "ポートが東京電力エリアで投資する高圧系統用蓄電所（定格出力約2MW・容量約8MWh）について、Sassorとアグリゲーション運用契約を締結した。2027年上期の系統連系にあわせて市場運用を開始する予定。",
          "detail": "Sassorは供出可能量管理、EMS連携、遠隔監視・制御、入札計画、実績管理、精算レポートまでを担い、JEPXでのアービトラージに需給調整市場・容量市場を組み合わせたマルチマーケット運用で収益最大化を図る。ポートは2027年3月期に計14カ所の系統用蓄電所への投資を決定済みで、同日にTensor Energyとも別案件のアグリゲーション契約を公表している。"
        }
      ]
    },
    {
      "id": "n20261002_tensor_port_aggregation",
      "companies": ["Tensor Energy", "ポート"],
      "image": "https://prcdn.freetls.fastly.net/release_image/96424/51/96424-51-bd016fdfade08d7d7117c21cca522ae6-3840x2160.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-02",
      "genre": "capital",
      "title": "Tensor Energyとポート、高圧系統用蓄電所のアグリゲーション契約を締結",
      "subtitle": "東京電力PG管内ほかの約2MW/8MWh蓄電所で、Tensor Cloudにより価格予測から市場取引・リアルタイム制御まで一気通貫で運用、2027年度上期開始予定",
      "sourceName": "PR TIMES（Tensor Energy株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000051.000096424.html",
      "topics": [
        {
          "theme": "アグリゲーション契約の内容",
          "conclusion": "Tensor Energyがポートと、高圧系統用蓄電所（出力約2MW・容量約8MWh、東京電力パワーグリッド管内ほか）のアグリゲーション契約を締結した。運用開始は2027年度上期の予定。",
          "detail": "Tensor Energyは自社プラットフォーム「Tensor Cloud」を基盤に、市場価格予測、充放電計画の最適化、電力市場での取引、需給管理、リアルタイム制御までを一気通貫で担う。所在地はセキュリティ上の理由で非公表。ポートは2026年3月期に系統用蓄電所3カ所を稼働させ初年度黒字化を実現し、2027年3月期は14カ所への投資を決定済み。"
        }
      ]
    },
    {
      "id": "n20261001_ibeet_shizuokagas_bluestorage",
      "companies": ["IBeeT", "伊藤忠商事", "静岡ガス", "グリーンエナジー・プラス"],
      "date": "2026-10-01",
      "genre": "entry",
      "title": "IBeeT、静岡ガスグループ向けに伊藤忠商事「Bluestorage」高圧蓄電システムを供給",
      "subtitle": "静岡ガスグループ初の高圧蓄電所（浜松市中央区、1,999kW/8,584kWh）、事業主体は静岡ガス＆パワー、2028年4月運転開始予定",
      "sourceName": "PR TIMES（株式会社IBeeT）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000011.000110152.html",
      "topics": [
        {
          "theme": "静岡ガスグループ初の高圧蓄電所",
          "conclusion": "静岡ガス＆パワーが事業主体となる静岡県浜松市中央区有玉西町の高圧蓄電所（出力1,999kW・容量8,584kWh）に、IBeeTが伊藤忠商事の蓄電システム「Bluestorage」を供給する。運転開始は2028年4月の予定。",
          "detail": "静岡ガスグループとして初の高圧蓄電所プロジェクトで、IBeeTが販売窓口、伊藤忠商事がBluestorage（リチウムイオン電池）を提供、グリーンエナジー・プラスが蓄電所開発を担う。再生可能エネルギー導入拡大に伴う電力系統の安定化への貢献を目的としている。"
        }
      ]
    },
    {
      "id": "n20261001_tokyocentury_iizuka_hybrid_bess",
      "companies": ["東京センチュリー", "Tensor Energy", "GSユアサ", "テスホールディングス"],
      "image": "https://prcdn.freetls.fastly.net/release_image/76147/253/76147-253-ed36af0a6c8f75b2f05e770ed244a4ff-1536x1024.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-01",
      "genre": "operation",
      "title": "東京センチュリーG、福岡・飯塚第一メガソーラー発電所の併設蓄電池（1.5MW/約6MWh）が運転開始",
      "subtitle": "FITからFIPへ移行し、GSユアサ製蓄電池をTensor CloudのAI自動制御でJEPX・需給調整市場に最適運用、施工はテス・エンジニアリング",
      "sourceName": "PR TIMES（東京センチュリー株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000253.000076147.html",
      "topics": [
        {
          "theme": "既設太陽光への蓄電池併設とFIP移行",
          "conclusion": "東京センチュリーグループの京セラTCLソーラーが、福岡県飯塚市の飯塚第一メガソーラー発電所（1,990kW、2018年12月運転開始）に併設した蓄電池（出力1,500kW・容量約6,000kWh）の運転を2026年10月に開始した。",
          "detail": "売電方式をFITからFIPへ移行。蓄電池はGSユアサ製、設置工事はテス・エンジニアリング、運用はTensor Energyの「Tensor Cloud」が発電量・電力価格予測に基づきJEPXと需給調整市場へ自動対応する。既設FIT太陽光の蓄電池併設・FIP転換モデルの事例として注目される。"
        }
      ]
    },
    {
      "id": "n20261001_nihonchikudenchi_maniwa_tabane",
      "companies": ["日本蓄電池"],
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/111/161802-111-942465a533615ef2447aa7e7c5fe6231-1304x736.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-01",
      "genre": "operation",
      "title": "日本蓄電池、岡山県真庭市「NC真庭市田羽根蓄電所」が受電開始",
      "subtitle": "定格出力1,999kW・容量8,146kWh、9月30日受電開始。同日、山口県周南市「NC周南市湯野蓄電所」も需給調整市場に参入",
      "sourceName": "PR TIMES（日本蓄電池株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000111.000161802.html",
      "topics": [
        {
          "theme": "新施設の受電開始",
          "conclusion": "日本蓄電池が岡山県真庭市の系統用蓄電施設「NC真庭市田羽根蓄電所」（定格出力1,999kW・容量8,146kWh）で2026年9月30日に受電を開始した。",
          "detail": "JEPX・需給調整市場・容量市場に対応する地域分散型エネルギー拠点として位置づけ、災害時の地域電力供給を支える防災拠点の役割も担う。同社は10月1日に「NC周南市湯野蓄電所」の需給調整市場参入、10月2日に和歌山県海南市「NC海南市木津蓄電所」の蓄電池設置開始も発表しており、全国で施設を相次ぎ立ち上げている。"
        }
      ]
    },
    {
      "id": "n20261001_jcstar_replacement_2027",
      "companies": ["EX4Energy"],
      "image": "https://prcdn.freetls.fastly.net/release_image/191633/1/191633-1-529509ccbbf740f21ba79faa6116f0b5-1920x1081.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-10-01",
      "genre": "policy",
      "title": "2027年4月以降、稼働中の蓄電所・太陽光発電所も機器交換時にJC-STAR取得製品が原則必要に",
      "subtitle": "高圧系統接続は2027年4月、低圧（50kW未満）は2027年10月以降、交換機器は原則JC-STAR取得品、例外適用には平時のサイバー対策実施の証明が必要",
      "sourceName": "PR TIMES（EX4Energy株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000001.000191633.html",
      "topics": [
        {
          "theme": "既設設備へのサイバーセキュリティ要件",
          "conclusion": "高圧系統に接続する蓄電所・太陽光発電所は2027年4月以降、低圧（50kW未満）は2027年10月以降、機器交換時に交換対象機器として原則JC-STAR（IPAが評価する国のセキュリティ適合ラベル）取得製品の使用が求められる。",
          "detail": "取得製品への交換が困難な場合の例外措置もあるが、適用には平時から一定のサイバーセキュリティ対策を実施していることの証明が必要とされる。遠隔監視・制御される蓄電所がサイバー攻撃の標的となるリスクへの対応。発表元のEX4Energyは閉域網で機器を運用する「Grid Shield EMS」を提供しており、新設だけでなく稼働済み蓄電所のO&M計画にも影響する。"
        }
      ]
    },
    {
      "id": "n20260928_mori_building_fukaya",
      "companies": ["森ビル"],
      "image": "https://www.mori.co.jp/_mori_assets/images/assets/3f2dbd9a710d4daaaa8451a27e512959/0056a7a5fa49406fae09a340045dd444/260928_1.webp",
      "date": "2026-09-28",
      "genre": "operation",
      "title": "森ビル、初の系統用蓄電所「森ビル深谷市永田系統用蓄電所」（埼玉県深谷市）が運転開始",
      "subtitle": "定格出力約2,000kW・容量約8,000kWh、9月28日運転開始。再エネ発電所・蓄電所と都心物件を結ぶ広域VPP構築を目指す",
      "sourceName": "森ビル株式会社",
      "sourceUrl": "https://www.mori.co.jp/press/release/260928_1/",
      "topics": [
        {
          "theme": "デベロッパーの系統用蓄電池参入",
          "conclusion": "森ビルが同社初の系統用蓄電所「森ビル深谷市永田系統用蓄電所」（埼玉県深谷市永田、定格出力約2,000kW・容量約8,000kWh）の運転を2026年9月28日に開始した。",
          "detail": "事業地は約600㎡で、送配電網に直接接続し余剰時に充電・不足時に放電して需給調整に貢献する。同社は2026年3月末時点で国内需要の8割以上を再エネ電力に切り替え済みで、今後は複数の再エネ発電所・系統用蓄電所と東京都心の物件をネットワークで結ぶ「広域バーチャル・パワープラント（VPP）」の構築を目指す。"
        }
      ]
    },
    {
      "id": "n20260929_occto_land_rights_document_deadline",
      "companies": [],
      "image": "https://bessnews.jp/institutional/standard/4629402102001/img/thumbnail.jpg",
      "date": "2026-09-29",
      "genre": "policy",
      "title": "系統用蓄電池の用地書類、10月1日受付分から連系承諾後2か月以内に提出が必要に",
      "subtitle": "OCCTO「系統アクセスの流れ」2026年9月版で、10月1日以降に契約申込みを受け付けた高圧・特高案件は連系承諾後原則2か月以内に用地の使用権原書類を提出、未提出なら連系予約取消",
      "sourceName": "BESS NEWS",
      "sourceUrl": "https://bessnews.jp/institutional/standard/4629402102001/",
      "topics": [
        {
          "theme": "用地使用権原書類の提出要件化",
          "conclusion": "2026年10月1日以降に契約申込みを受け付けた案件は、連系承諾後原則2か月以内に事業用地の使用権原を証する書類の提出が必要となり、期限内に提出しない場合は確定した連系予約が取り消される。",
          "detail": "対象判定は契約申込みの受付日、期限の起算は連系承諾日で、9月30日までの受付済み案件は対象外。FIT・FIP利用予定電源や土地の追加取得を伴わない既設増強等は除外、一括検討プロセス案件には適用される。東京電力PGのFAQ（9月18日告知）では事業用地の全地番の登記簿謄本を求め、名義が異なる場合は賃貸借契約書の写し等も必要。期限延長は送配電事業者の判断による。"
        }
      ]
    },
    {
      "id": "n20260929_kuradashi_shimane_yasugi_start",
      "companies": ["クラダシ", "グリーンエナジー&カンパニー"],
      "image": "https://prcdn.freetls.fastly.net/release_image/14485/734/14485-734-022b44bc7edfdd9c55c3e6c93a5d0d90-960x277.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-29",
      "genre": "epc",
      "title": "クラダシ、島根県安来市で「島根安来蓄電所」を着工",
      "subtitle": "定格出力2MW・容量8MWh、9月28日着工・2027年1月運転開始予定、グリーンエナジー&カンパニーとの匿名組合出資スキーム",
      "sourceName": "PR TIMES（株式会社クラダシ）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000734.000014485.html",
      "topics": [
        {
          "theme": "島根安来蓄電所の着工",
          "conclusion": "クラダシが島根県安来市で系統用蓄電所「島根安来蓄電所」（定格出力2MW・容量8MWh）を2026年9月28日に着工した。運転開始は2027年1月を予定。",
          "detail": "事業主体は合同会社クラダシ・インベストメント２号で、クラダシとグリーンエナジー&カンパニーが匿名組合員として出資する合弁スキーム。クラダシがアセットマネジメント契約に基づき開発から運営までの実務を一貫して担う。フードロス削減事業を本業とする同社の系統用蓄電池事業拡張の一環。"
        }
      ]
    },
    {
      "id": "n20260929_ntt_anode_hourly_matching_poc",
      "companies": ["NTTアノードエナジー", "JERA Cross", "NTTドコモ"],
      "image": "https://prcdn.freetls.fastly.net/release_image/111866/81/111866-81-2fa596871cacf33f0337c4edd408482c-2880x1620.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-29",
      "genre": "entry",
      "title": "NTTアノードエナジー・JERA Cross・NTTドコモ、太陽光と系統用蓄電所を組み合わせたHourly Matching実証を開始",
      "subtitle": "西日本の複数太陽光発電所と系統用蓄電所1カ所、ドコモ通信ビルを対象に10月1日から時間単位のカーボンフリー率向上を検証",
      "sourceName": "PR TIMES（NTTアノードエナジー株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000081.000111866.html",
      "topics": [
        {
          "theme": "蓄電池を活用した時間単位の再エネマッチング",
          "conclusion": "NTTアノードエナジー、JERA Cross、NTTドコモの3社が、太陽光発電所と系統用蓄電所を組み合わせたHourly Matching（時間単位の需給一致）の実証実験を2026年10月1日から開始する。",
          "detail": "西日本エリアの複数の太陽光発電所と1カ所の系統用蓄電所、ドコモの複数通信ビルを対象に、昼間の太陽光余剰電力を蓄電池に充電し夜間など発電の少ない時間帯に放電することで、時間単位のカーボンフリー電力供給率がどれだけ向上するかと、その経済合理性を検証する。系統用蓄電池の新たな収益・活用モデルとして注目される。"
        }
      ]
    },
    {
      "id": "n20260928_taoke_4sites_operation",
      "companies": ["TAOKE ENERGY"],
      "image": "https://prcdn.freetls.fastly.net/release_image/103834/45/103834-45-b06537f24c287655ce867f1ade8921ec-1200x630.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-28",
      "genre": "operation",
      "title": "TAOKE ENERGY、系統用蓄電所4カ所（神戸・須賀川・菊池・鳥取）の運転を開始",
      "subtitle": "各2MW/8MWhの計8MW/32MWh、SPC「PP7号合同会社」がGK-TKスキームで事業主体、アグリゲーターは子会社POWER POOL",
      "sourceName": "PR TIMES（TAOKE ENERGY株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000045.000103834.html",
      "topics": [
        {
          "theme": "4拠点の運転開始",
          "conclusion": "TAOKE ENERGYが、兵庫県神戸市・福島県須賀川市・熊本県菊池市・鳥取県鳥取市の系統用蓄電所4カ所（各定格出力2MW・容量8MWh）の運転を開始した。",
          "detail": "受電日は神戸・須賀川・菊池が2026年9月18日、鳥取が9月24日。事業主体は特別目的会社PP7号合同会社で、投資家が匿名組合（TK）を通じて合同会社（GK）に出資する「GK-TKスキーム」を採用。4カ所ともPOWER POOLがアグリゲーターを務める。"
        }
      ]
    },
    {
      "id": "n20260928_taoke_pp6_primary_market",
      "companies": ["TAOKE ENERGY"],
      "image": "https://prcdn.freetls.fastly.net/release_image/103834/44/103834-44-16606dd2ee6542bf14283d0217c60752-1253x940.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-28",
      "genre": "operation",
      "title": "TAOKE ENERGY、SPC「PP6合同会社」の2案件（栃木県小山市・岐阜県各務原市）で一次調整力市場へ参入",
      "subtitle": "各2MW/8MWhの高圧蓄電所が9月15日・17日に一次調整力の運用開始、蓄電所ファンド事業の一環",
      "sourceName": "PR TIMES（TAOKE ENERGY株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000044.000103834.html",
      "topics": [
        {
          "theme": "一次調整力市場への参入",
          "conclusion": "TAOKE ENERGYが、SPC「PP6合同会社」を通じて開発した栃木県小山市東野田・岐阜県各務原市那加大門町の高圧蓄電所2カ所（各2MW/8MWh）で、一次調整力市場への参入を開始した。",
          "detail": "市場参入開始日は小山が2026年9月15日、各務原が9月17日。外部資金を活用した蓄電所ファンド事業の案件で、子会社POWER POOLがアグリゲーター。7月の2案件での需給調整市場参入に続くもので、自社開発EMSで一次調整力の厳格な制御・応答要件に対応したとしている。"
        }
      ]
    },
    {
      "id": "n20260914_nozomi_usuki_fc",
      "companies": ["のぞみエナジー"],
      "date": "2026-09-14",
      "genre": "capital",
      "title": "のぞみエナジー、大分県臼杵市の50MW/196MWh蓄電池プロジェクトでファイナンシャル・クローズを達成",
      "subtitle": "第1回長期脱炭素電源オークション（2023年度）落札案件、あおぞら銀行のノンリコース・プロジェクトファイナンスで資金調達",
      "sourceName": "ASCII STARTUP（のぞみエナジー株式会社）",
      "sourceUrl": "https://ascii.jp/elem/000/004/434/4434630/",
      "topics": [
        {
          "theme": "資金調達の完了",
          "conclusion": "のぞみエナジーが、大分県臼杵市野津町西畑で開発する50MW/196MWh規模の蓄電池エネルギー貯蔵システムについて、ファイナンシャル・クローズを達成した。",
          "detail": "2023年度の第1回長期脱炭素電源オークションで落札した案件で、20年間にわたりCPI連動の容量収入を受ける。資金はあおぞら銀行のノンリコース・プロジェクトファイナンスで確保。同社は2027年までに太陽光・陸上風力・蓄電池で計1.1GWのポートフォリオ構築を目指しており、本件はその重要なマイルストーンと位置付けている。"
        }
      ]
    },
    {
      "id": "n20260916_daihen_ems_orders",
      "companies": ["ダイヘン"],
      "image": "https://www.media-ir.com/news/wp-content/uploads/2026/09/daihen3.jpg",
      "date": "2026-09-16",
      "genre": "entry",
      "title": "ダイヘン、EMS事業の受注高が2026年度450億円（前年度比約2.6倍）の見通し ─ 系統用蓄電池向けが牽引",
      "subtitle": "上期末の受注残は280億円（95件）、2026年度は70カ所超の蓄電所へ機器納入予定、2030年度に受注高700億円を見込む",
      "sourceName": "日本インタビュ新聞（株式会社ダイヘン）",
      "sourceUrl": "https://www.media-ir.com/news/?p=182279",
      "topics": [
        {
          "theme": "EMS事業の成長見通し",
          "conclusion": "ダイヘンが、系統用蓄電池向け製品の好調を受け、EMS事業の2026年度受注高を450億円（前年度比約2.6倍）と見込むと公表した。",
          "detail": "2026年度上期末時点の受注残は280億円（95件）で、同年度は70カ所を超える蓄電所への機器納入を予定。受注高は2027年度550億円、2030年度700億円まで拡大すると見込む。同社は2026年度の系統用蓄電池市場が前年度比約80％増に拡大すると推計している。"
        }
      ]
    },
    {
      "id": "n20260924_fitfounder_hokkaido007",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/148720/13/148720-13-7770b61cd6600305b2aece0eea382ab6-1603x981.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-24",
      "genre": "entry",
      "title": "Fit Founder、日本エネルギー総合システムの「北海道007蓄電所」プロジェクトの成約を支援",
      "subtitle": "北海道勇払郡むかわ町の2MW/8MWh案件、蓄電池はCATL EnerOne、事業者とのマッチングから成約までを支援",
      "sourceName": "PR TIMES（株式会社Fit Founder）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000013.000148720.html",
      "topics": [
        {
          "theme": "成約支援の内容",
          "conclusion": "Fit Founderが、日本エネルギー総合システムが手掛ける北海道勇払郡むかわ町の系統用蓄電池案件「北海道007蓄電所」（定格出力2MW・蓄電容量8MWh）の成約を、事業者とのマッチングから支援した。",
          "detail": "蓄電池はCATL EnerOne、PCSは富士電機製。Fit Founderは今後、日本エネルギー総合システムとの連携を強化し、案件マッチングにとどまらず開発から販売までの協力体制構築を全国で進める方針。"
        }
      ]
    },
    {
      "id": "n20260924_re100_jbess",
      "companies": ["RE100電力"],
      "image": "https://prcdn.freetls.fastly.net/release_image/107409/39/107409-39-3547147f92cfc9b2496869a673b8ecae-1473x693.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-24",
      "genre": "entry",
      "title": "RE100電力、低価格志向の系統用蓄電池パッケージ「J-BESS」を提供開始",
      "subtitle": "JC-STAR適合製品・世界トップシェア蓄電池・国産PCS/EMSを組み合わせ、導入コストを抑えたパッケージ",
      "sourceName": "PR TIMES（RE100電力株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000039.000107409.html",
      "topics": [
        {
          "theme": "新パッケージ提供開始の内容",
          "conclusion": "RE100電力が、セキュリティ適合ラベル「JC-STAR」対応製品を採用しつつ導入価格を抑えた系統用蓄電池パッケージ「J-BESS」の提供を開始した。",
          "detail": "世界トップシェアの蓄電池と高効率・高信頼の国産PCS・EMSを組み合わせ、機器選定・調達・システム構成の最適化により価格を抑制。系統用蓄電池事業ではコストが事業性を左右するとして、より導入しやすい選択肢として位置づけている。"
        }
      ]
    },
    {
      "id": "n20260918_hatsudengawa_kakin_9sha_kaitei",
      "companies": [],
      "image": "https://bessnews.jp/institutional/proffessional/4628303102001/img/thumbnail.jpg",
      "date": "2026-09-18",
      "genre": "policy",
      "title": "発電側課金、11月1日から一般送配電9社すべてで引き上げ ─ 東京0.50→0.57円、北海道0.64→0.79円",
      "subtitle": "第4回電力事業環境整備WGに託送供給等約款の変更届出が報告、下げたエリアはゼロ・改定は9月4日申請済み",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4628303102001/",
      "topics": [
        {
          "theme": "発電側課金の引き上げ内容",
          "conclusion": "2026年11月1日から適用される新しい託送料金で、一般送配電事業者9社すべての発電側課金の平均単価が引き上げられる（下げたエリアはゼロ）。上げ幅は北海道電力NWが最大（+0.15円/kWh、現行比約23%）、中国電力NWが最小（+0.01円/kWh）。",
          "detail": "系統用蓄電池は放電時に発電側課金、充電時に需要側の託送料金を負担するため、両方の単価上昇が運転コストに効いてくる。稼働率の高い蓄電所ほど年間の負担増が大きくなる。北海道（0.64→0.79円/kWh）・関西（0.57→0.67円/kWh）は上げ幅が大きく、2026年度下期以降の運転コスト・入札価格の前提見直しが必要。"
        }
      ]
    },
    {
      "id": "n20260918_sii_hojokin_deadline",
      "companies": [],
      "image": "https://bessnews.jp/institutional/beginner/4628301102001/img/thumbnail.jpg",
      "date": "2026-09-18",
      "genre": "policy",
      "title": "系統用蓄電池の補助金、締切は11月4日17時必着 ─ SIIが公募説明動画を公開",
      "subtitle": "令和7年度補正「系統用蓄電システム等導入支援事業」、公募は9月4日開始・対象は最大受電電力1,000kW以上",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/beginner/4628301102001/",
      "topics": [
        {
          "theme": "補助金公募の締切・対象",
          "conclusion": "SII（環境共創イニシアチブ）が執行する令和7年度補正「系統用蓄電システム等導入支援事業」は、電力系統に直接接続する最大受電電力1,000kW以上の蓄電システムが対象。締切は2026年11月4日17時必着（持参不可）、交付決定は2027年1月上旬以降の予定。",
          "detail": "申請にはGビズIDプライムとJグランツでの電子申請に加え、配送状況を確認できる手段での郵送も必要。SIIは9月18日、事業内容・要件を説明する公募説明動画（47分34秒）を公開した。"
        }
      ]
    },
    {
      "id": "n20260925_watttune_lv_fee",
      "companies": ["WATT-TUNE", "REVIX JAPAN"],
      "image": "https://prcdn.freetls.fastly.net/release_image/183612/14/183612-14-50b93660fbbff899640535c5f1034eb3-1536x1024.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-25",
      "genre": "entry",
      "title": "WATT-TUNE、低圧系統用蓄電池アグリゲーションの料金体系を公開 ─ 手数料は「売上の8％＋年額30万円」",
      "subtitle": "沖縄を除く全国9電力エリアで低圧蓄電池1台から相談受付、同一エリア内で複数設備を束ねて需給調整市場等での活用を設計",
      "sourceName": "PR TIMES（REVIX JAPAN株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000014.000183612.html",
      "topics": [
        {
          "theme": "料金体系公開の内容",
          "conclusion": "低圧系統用蓄電池のアグリゲーション事業を手がけるWATT-TUNE（REVIX JAPANグループ）が、料金体系を対象売上の8％＋年間基本料30万円（税別）に設定して公開した。",
          "detail": "稼働中・建設中・導入予定を問わず低圧蓄電池1台から相談を受け付け、沖縄電力管内を除く全国9電力エリアで同一エリア内の複数設備をAC1,000kW以上のリソースとして束ね、需給調整市場等での活用を設計する。49.9kW/100kWh級21ロットを束ねる構成例を提示している。"
        }
      ]
    },
    {
      "id": "n20260918_ryouteki_kyoukyuryoku_kakuho",
      "companies": [],
      "image": "https://bessnews.jp/institutional/proffessional/4628303102002/img/thumbnail.jpg",
      "date": "2026-09-18",
      "genre": "policy",
      "title": "小売電気事業者の供給力確保、系統用蓄電池の相対契約は算入対象に ─ 電力先物は当面除外の案",
      "subtitle": "資源エネルギー庁が確保手段の○×整理案を提示、2030年度供給計画から実需給3年度前5割・1年度前7割の事前確保を義務化",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4628303102002/",
      "topics": [
        {
          "theme": "供給力確保手段の整理案の内容",
          "conclusion": "資源エネルギー庁は2026年9月18日の第4回電力事業環境整備ワーキンググループ資料4で、小売電気事業者に義務づける量的供給力確保の確保手段の○×整理案を示した。自社電源・相対契約・中長期取引市場・先渡市場は○、スポット市場と電力先物は当面×とされた。",
          "detail": "確保する供給力は電源の種別を問わないとされており、系統用蓄電池からの相対契約（オフテイク契約）も小売の確保義務を満たす手段になり得る。2030年度の供給計画から適用され、実需給3年度前に過年度販売実績の5割、1年度前に7割の事前確保が求められる（小規模事業者は2.5割・5割に緩和）。同一出力の複数小売への重複計上は認められない。"
        }
      ]
    },
    {
      "id": "n20260912_gx_senryaku_chiiki_18",
      "companies": [],
      "image": "https://bessnews.jp/institutional/proffessional/4627703102001/img/thumbnail.jpg",
      "date": "2026-09-12",
      "genre": "policy",
      "title": "経産省、GX戦略地域（第1弾）18地域を認定 ─ 認定地域は電力系統を先行整備",
      "subtitle": "データセンター集積型9地域・脱炭素電源活用型8地域・コンビナート等再生型1地域、系統増強の順番に産業立地政策が関与",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4627703102001/",
      "topics": [
        {
          "theme": "GX戦略地域認定の内容",
          "conclusion": "経済産業省が2026年9月11日、GX戦略地域（第1弾）として18地域（20地点）を認定した。認定地域には「設備投資の後押し、電力系統の先行整備、規制・制度改革等」が措置される。",
          "detail": "内訳はコンビナート等再生型1地域（川崎市）、データセンター集積型9地域10地点、脱炭素電源活用型8地域10地点。系統増強の順番に産業立地政策が関与する形となり、系統用蓄電池の開発候補地選定にも影響し得る。類型4の二次公募は10月中旬頃を予定。"
        }
      ]
    },
    {
      "id": "n20260910_gridcode_2mw_fsm",
      "companies": [],
      "image": "https://bessnews.jp/technology/proffessional/4627503405001/img/thumbnail.jpg",
      "date": "2026-09-10",
      "genre": "policy",
      "title": "グリッドコード検討会、FRT要件見直し案等を了承 ─ 蓄電池の対象容量基準とFSMは宿題に",
      "subtitle": "第22回検討会（8/21開催分）議事録公表、特別高圧・2MW以上の基準は再検討、周波数変化抑制対策（FSM）は次回審議",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/technology/proffessional/4627503405001/",
      "topics": [
        {
          "theme": "系統連系技術要件の審議状況",
          "conclusion": "OCCTOが2026年9月10日、8月21日開催の第22回グリッドコード検討会の議事録・配布資料を公表。FRT要件見直し（特別高圧）と周波数関連要件化案は「事務局案のまま進める」で了承されたが、対象容量基準（特別高圧・2MW以上）は再検討対象、蓄電池に重要とされるFSM（周波数変化の抑制対策）は次回審議に持ち越された。",
          "detail": "第16回検討会では蓄電池の周波数調整機能要件化は継続検討・見送りとされていたが、今回「事務局案通り進める」方向へ整理が変わった。適用時期の2028年4月も「目指す」段階で見直しの余地を残す。系統用蓄電池の技術要件・調達仕様に影響し得る論点。"
        }
      ]
    },
    {
      "id": "n20260910_eprx_chosei_shutsuryoku_juufuku",
      "companies": [],
      "image": "https://bessnews.jp/market/proffessional/4627503001002/img/thumbnail.jpg",
      "date": "2026-09-10",
      "genre": "policy",
      "title": "EPRX、調整力指令と出力制御指令が重複した場合の取り扱いを公表",
      "subtitle": "第61回需給調整市場検討小委員会の整理に基づきアセスメントⅡ・調整判定を実施、ただしエリアごとの給電申合書で別扱いの余地あり",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/market/proffessional/4627503001002/",
      "topics": [
        {
          "theme": "指令重複時の判定基準",
          "conclusion": "EPRXが2026年9月10日、「調整力指令と出力制御指令が重複した場合の取り扱いについて」を公表。国の審議会（第61回需給調整市場検討小委員会資料3）の整理を根拠に、アセスメントⅡおよび調整判定を実施するとした。",
          "detail": "蓄電池は充放電の双方向性から指令が重複しやすく、未達判定はペナルティに直結するため実務上重要。ただし公表文には、属地エリアの一般送配電事業者のシステム都合等により給電申合書で「基本的な対応以外」の取り扱いが定められる場合がある旨の留保も付されており、判定基準が全国一律ではない点に注意が必要。"
        }
      ]
    },
    {
      "id": "n20260909_iea_liion_25years",
      "companies": [],
      "image": "https://bessnews.jp/market/standard/4627402001001/img/thumbnail.jpg",
      "date": "2026-09-09",
      "genre": "policy",
      "title": "IEA、リチウムイオン電池の25年を総括 ─ セル価格97%下落、生産の85%が中国に集中",
      "subtitle": "コメンタリー「The rise of lithium-ion batteries」公表、市場規模1500億ドル超・需要は2000年比約1000倍",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/market/standard/4627402001001/",
      "topics": [
        {
          "theme": "電池コスト・供給網トレンド",
          "conclusion": "IEA（国際エネルギー機関）が2026年9月7日、リチウムイオン電池市場の25年間を総括するコメンタリーを公表。2000年から2025年にかけてセル平均価格は97%下落、世界需要は約1000倍に拡大、市場規模は1500億ドル超。リチウムイオン電池生産の85%、EV生産の70%超が中国に集中している。",
          "detail": "内容はEV中心で系統用蓄電池固有の導入量・価格は示されていないため調達価格の根拠には使えないが、「セルは下がり続ける」「調達先が特定国に集中する」という事業計画上の2つの前提を裏付ける長期トレンド・供給網リスクの参考材料となる。"
        }
      ]
    },
    {
      "id": "n20260917_clover_saga_epc",
      "companies": ["クローバー・テクノロジーズ"],
      "image": "https://prcdn.freetls.fastly.net/release_image/134284/8/134284-8-e6fa1d9dd156f586ae2646ca425d7ecc-672x216.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-17",
      "genre": "epc",
      "title": "クローバー・テクノロジーズ、佐賀市の系統用蓄電所（2MW/4.6MWh）でEPC受注・建設工事に着手",
      "subtitle": "合同会社佐賀とくまんパワーより受注、最大受電電力1,988kW・容量4,579kWh、2027年1月末頃の系統連系・運用開始予定",
      "sourceName": "PR TIMES（株式会社クローバー・テクノロジーズ）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000008.000134284.html",
      "topics": [
        {
          "theme": "EPC受注・着工の内容",
          "conclusion": "クローバー・テクノロジーズが、合同会社佐賀とくまんパワーより佐賀県佐賀市で開発される系統用蓄電所のEPC（設計・調達・施工）を2026年7月1日付で受注し、2026年9月11日の地鎮祭を経て本格的な建設工事に着手した。",
          "detail": "最大受電電力1,988kW・蓄電池容量4,579kWh（241kWh×19台）、蓄電池・PCSはHUAWEI製、EMSはデジタルグリッドが担当。初期CAPEXを抑えつつ将来の容量追加も検討できる事業モデルを志向し、運用開始後はJEPX・需給調整市場等での運用を想定。系統連系・運用開始は2027年1月末頃の予定。"
        }
      ]
    },
    {
      "id": "n20260917_buddynet_izumo_completion",
      "companies": ["バディネット"],
      "image": "https://prcdn.freetls.fastly.net/release_image/168478/15/168478-15-871798d0a4968c065ee31774af1fd3d5-2400x1350.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-17",
      "genre": "operation",
      "title": "バディネット、島根県出雲市の系統用蓄電池（2MW/8MWh）建設プロジェクトが完工",
      "subtitle": "テス・エンジニアリングと共同開発、用地選定から系統連系までワンストップで2026年7月に完工・引き渡し",
      "sourceName": "PR TIMES（株式会社バディネット）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000015.000168478.html",
      "topics": [
        {
          "theme": "完工の内容",
          "conclusion": "バディネットがテス・エンジニアリングと共同で進めていた島根県出雲市古志町の系統用蓄電池建設プロジェクト（蓄電システム出力2MW・蓄電容量約8MWh）が2026年7月にすべての工程を完了し、完工・引き渡しを迎えた。",
          "detail": "バディネットは用地選定・測量・地質調査・系統申請等のコンサル業務から、基礎工事、機器搬入・据付、電気工事、系統連系手続きまでを一気通貫で担当。AKIBAホールディングスグループとして全国で系統用蓄電池の建設プロジェクトを加速させており、今後はVPP構築を見据えた展開も進める方針。"
        }
      ]
    },
    {
      "id": "n20260917_nihon_chikudenchi_masuda_disaster",
      "companies": ["日本蓄電池"],
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/109/161802-109-305bf8ca00a7dde90709bf41f86bd7a4-3900x3234.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-17",
      "genre": "entry",
      "title": "日本蓄電池、島根県益田市と災害時における系統用蓄電池からの電力供給に関する協定を締結",
      "subtitle": "市内蓄電所（約8MWh）から避難所へ電力供給、72時間で約470世帯分の電力供給が可能",
      "sourceName": "PR TIMES（日本蓄電池株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000109.000161802.html",
      "topics": [
        {
          "theme": "災害協定締結の内容",
          "conclusion": "日本蓄電池が島根県益田市と、市内に設置する系統用蓄電所（定格容量約8MWh）からの災害時電力供給に関する協定を締結した。",
          "detail": "大規模災害発生時、市の要請に基づき有資格者が外部コンセントを操作し、蓄電所に充電された電力を避難所等へ供給する。72時間で約470世帯分の電力供給が可能とされる。日本蓄電池は防災協定の締結にあわせて自治体へポータブル蓄電池を寄付しており、これまでに3自治体と同様の防災協定を結んでいる。"
        }
      ]
    },
    {
      "id": "n20260917_kyushu_pg_web_preconsultation",
      "companies": ["九州電力送配電"],
      "image": "https://bessnews.jp/institutional/standard/4628202102001/img/thumbnail.jpg",
      "date": "2026-09-17",
      "genre": "policy",
      "title": "九州電力送配電、系統アクセスの事前相談をWeb申込化 ─ 10月7日開始、12月8日以降は紙・メール不可",
      "subtitle": "対象は高圧・特別高圧、検討結果は申込から1か月以内に回答する旨を新たに明記",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/standard/4628202102001/",
      "topics": [
        {
          "theme": "事前相談手続き変更の内容",
          "conclusion": "九州電力送配電は2026年9月17日、発電設備等系統アクセスの事前相談について「Web申込」を2026年10月7日8時から開始すると発表した。対象は高圧・特別高圧。2026年12月7日（同社受領分）までは郵送・メールも併用可能だが、12月8日以降はWeb申込のみとなる。",
          "detail": "申込者はメールアドレス登録後に届く専用リンクから申込情報を入力し、検討完了後は同アドレスへ回答書がZIP形式で届く仕組み。設置場所は地図クリックで指定でき、希望連系点が不明な場合は自動で最寄りの連系点が特定される。あわせて公表された別紙には、検討結果を申込から1か月以内に回答する旨が新たに明記された。九州は系統用蓄電池の申込が多く、接続検討には一事業者8件の上限が既に適用されているエリアで、事前相談は接続検討に進む前の見通しを得る工程として重要性が高い。"
        }
      ]
    },
    {
      "id": "n20260916_nextdrive_shizen_operations",
      "companies": ["NextDrive", "自然オペレーションズ"],
      "image": "https://prcdn.freetls.fastly.net/release_image/45698/67/45698-67-e8ae00d6d387416779af1bc7bf263f91-1920x1080.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-16",
      "genre": "capital",
      "title": "NextDriveと自然オペレーションズ、系統用蓄電池事業で戦略的提携の基本合意書を締結",
      "subtitle": "今後3年で約100MW規模の案件取得を目指す、自然電力グループのAM/O&Mと市場入札アルゴリズムを組み合わせ",
      "sourceName": "PR TIMES（NextDrive株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000067.000045698.html",
      "topics": [
        {
          "theme": "戦略的提携の内容",
          "conclusion": "蓄電池アグリゲーターのNextDriveと、自然電力グループの自然オペレーションズが、系統用蓄電池事業の共同推進に関する戦略的提携の基本合意書を締結した。",
          "detail": "自然オペレーションズが持つ国内のアセットマネジメント（AM）・O&M運用基盤と、NextDriveの高度な市場入札アルゴリズムを組み合わせ、持続可能な系統用蓄電池の運用体制を構築し、投資家の市場参入を後押しする。今後3年間で累計約100MW規模の案件取得を目指す。2027年のエネルギーと調整力を一体で最適化する「同時市場」移行を見据え、より高速・高度な入札・制御アルゴリズムが求められる局面での提携と位置付けている。"
        }
      ]
    },
    {
      "id": "n20260916_hirasol_negaposi",
      "companies": ["ヒラソル・エナジー"],
      "image": "https://prcdn.freetls.fastly.net/release_image/85634/27/85634-27-ad29d31b91f599ecf686f359e8e78031-1920x1080.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-16",
      "genre": "operation",
      "title": "ヒラソル・エナジー、系統用蓄電所で「ネガポジ運用」が可能に ─ 定格出力の2倍・3,800kWの調整力供出へ",
      "subtitle": "福島県泉崎村の「泉崎村系統用蓄電所」が需給調整市場のネガポジ運用事前審査に合格、定格1,900kWに対し3,800kWの供出可能量",
      "sourceName": "PR TIMES（ヒラソル・エナジー株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000027.000085634.html",
      "topics": [
        {
          "theme": "ネガポジ運用対応の内容",
          "conclusion": "ヒラソル・エナジーが福島県西白河郡泉崎村で所有・運用する「泉崎村系統用蓄電所」（定格出力1,900kW）が、需給調整市場における「ネガポジ運用」の事前審査に合格した。定格出力の2倍にあたる3,800kWの調整力供出が可能になる。",
          "detail": "同蓄電所は開発・設計・施工・機器調達から一般送配電事業者・広域機関への手続き、EMS構築、運用開始後の市場入札・蓄電池制御までをヒラソル・エナジーグループが一貫して手掛けている。自社開発の統合制御プラットフォーム「J-EMS」を活用し、アグリゲーターとして市場入札から充放電制御までを担う。"
        }
      ]
    },
    {
      "id": "n20260915_manies_ota",
      "companies": ["マニエスグループ"],
      "date": "2026-09-15",
      "genre": "entry",
      "title": "マニエスグループ、系統用蓄電池事業に参入 ─ 群馬県太田市で約2MW/8MWhの蓄電所が運転開始",
      "subtitle": "「群馬県太田市西長岡町蓄電所」がグループ初の系統用蓄電池案件、卸電力市場で運用開始・12月に需給調整市場参入予定",
      "sourceName": "PR TIMES（マニエスグループ株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000012.000113578.html",
      "topics": [
        {
          "theme": "新規参入・運転開始の内容",
          "conclusion": "マニエスグループが出資・運営する「群馬県太田市西長岡町蓄電所」（定格出力約2MW・定格容量約8MWh）が2026年8月に運転を開始し、同グループ初の系統用蓄電池事業となった。",
          "detail": "同蓄電所はすでに卸電力市場（JEPX）での運用を開始しており、2026年12月には需給調整市場への参入を予定している。系統用蓄電池は発電所や需要家設備に併設せず単独で電力系統に接続する蓄電設備で、電力が余る時間帯に充電し需要の高い時間帯に放電することで再エネの有効活用と系統安定化に貢献する。"
        }
      ]
    },
    {
      "id": "n20260914_andohazama_tochigi_iwafune",
      "companies": ["安藤ハザマ"],
      "image": "https://www.atpress.ne.jp/releases/631604/img_631604_1.jpg",
      "date": "2026-09-14",
      "genre": "operation",
      "title": "安藤ハザマ、系統用蓄電池事業第1号案件「栃木県栃木市岩舟町蓄電所」の運転を開始",
      "subtitle": "出力1,990kW・容量8,170kWh、Sustechがアグリゲーターとして充放電計画の策定・制御を担当",
      "sourceName": "安藤ハザマ株式会社（atpress）",
      "sourceUrl": "https://www.atpress.ne.jp/news/631604",
      "topics": [
        {
          "theme": "運転開始の内容",
          "conclusion": "安藤ハザマが、同社の系統用蓄電池事業における第1号案件「栃木県栃木市岩舟町蓄電所」（出力1,990kW・容量8,170kWh）の運転を開始した。",
          "detail": "安藤ハザマ自身が施設を所有・運営し、株式会社Sustechがアグリゲーターとして需給調整市場向けの充放電計画策定・制御を担当する。同社にとって系統用蓄電池事業の本格展開に向けた第一歩となる案件。"
        }
      ]
    },
    {
      "id": "n20260914_douji_shijou_chikudenchi_seiyaku",
      "companies": [],
      "image": "https://bessnews.jp/market/proffessional/4627903001001/img/thumbnail.jpg",
      "date": "2026-09-14",
      "genre": "policy",
      "title": "同時市場、蓄電池の運用制約はどこまで考慮されるか ─ SOC・充放電上下限は対象、一次調整力供出と劣化は対象外",
      "subtitle": "第25回「同時市場の在り方等に関する検討会」資料で素案提示、対象外の2項目は事業者側の入札戦略での吸収が前提",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/market/proffessional/4627903001001/",
      "topics": [
        {
          "theme": "同時市場における蓄電池制約の扱い",
          "conclusion": "2026年9月14日の第25回「同時市場の在り方等に関する検討会」資料4で、蓄電池の運用制約6項目を同時市場の約定処理（SCUC/SCED）でどう扱うかの素案が示された。充放電上下限・SOC制約・1日1サイクル運用の3項目は制約条件として直接考慮される一方、一次調整力供出に伴う出力変動と性能劣化の2項目は「本シミュレーションでの対象外」とされた。",
          "detail": "対象外とされた2項目は、事業者が自社の入札戦略・発電販売計画の上下限に反映して吸収する前提とされている。SOC制約の入札項目には供給継続時間が含まれ、短時間型と長時間放電型（LDES）で扱いが分かれる余地が残る。揚水電源に比べ蓄電池は技術検証での考慮が「間接的に考慮可能だが未検証」にとどまるなど、制度設計は揚水を軸に組まれ蓄電池は後から当てはめられている段階。論点セットJ（揚水・蓄電池）は現時点で優先着手の対象に入っていない。"
        }
      ]
    },
    {
      "id": "n20260914_nihon_chikudenchi_tsuruoka_yudagawa",
      "companies": ["日本蓄電池"],
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/108/161802-108-74ace3b596a3979a83ab6d7286f1af2c-864x650.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-14",
      "genre": "operation",
      "title": "日本蓄電池、山形県鶴岡市「NC鶴岡市湯田川蓄電所」が需給調整市場での運用を開始",
      "subtitle": "1,999kW/8,146kWh、TMEIC製PCS・CATL製電池、デジタルグリッドがアグリゲーター",
      "sourceName": "PR TIMES（日本蓄電池株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000108.000161802.html",
      "topics": [
        {
          "theme": "需給調整市場参入の内容",
          "conclusion": "日本蓄電池とデジタルグリッドが、山形県鶴岡市の系統用蓄電施設「NC鶴岡市湯田川蓄電所」（定格出力1,999kW・容量8,146kWh、TMEIC製PCS・CATL製電池）で2026年9月14日より需給調整市場での運用を開始した。",
          "detail": "同施設は2026年7月13日に受電を完了しており、約2ヶ月で需給調整市場参入まで至った。デジタルグリッドが自社プラットフォーム「DGP」を活用したアグリゲーション・市場参入支援を担当。日本蓄電池は「NC○○蓄電所」の名称で全国に系統用蓄電施設を展開しており、ほぼ毎週ペースで設置開始・受電開始・需給調整市場参入等のマイルストーンを発表している。"
        }
      ]
    },
    {
      "id": "n20260911_jesdi_yamakawa",
      "companies": ["日本蓄電開発機構"],
      "image": "https://prcdn.freetls.fastly.net/release_image/173175/10/173175-10-e63d3934b2321c7bc26a77cd3a9cbe4c-1504x704.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-11",
      "genre": "operation",
      "title": "日本蓄電開発機構、埼玉県深谷市に「山河蓄電所」を開設 ― 着工から約4ヶ月で受電、国内5拠点目",
      "subtitle": "設備容量5MWh（出力2MW）、着工から約4ヶ月で受電完了、5拠点連続で着工半年以内の受電を達成",
      "sourceName": "PR TIMES（日本蓄電開発機構株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000010.000173175.html",
      "topics": [
        {
          "theme": "受電完了の内容",
          "conclusion": "系統用蓄電池の社会実装を推進する日本蓄電開発機構（JESDI）が、埼玉県深谷市に開発していた「山河蓄電所」（設備容量5MWh・出力2MW）で2026年9月11日に受電を完了した。滋賀県愛荘町・埼玉県熊谷市（上奈良）・埼玉県上里町（七本木）・埼玉県寄居町（鉢形）に続く国内第5の受電拠点。",
          "detail": "2026年5月10日の着工から約4ヶ月での受電となり、5拠点すべてで着工から半年以内の受電を実現している。HOBE ENERGY製5ftコンパクト型統合蓄電システムを採用し、建設はイー・トップ、運用支援は株式会社RUTILEAが担当する4社一体体制。狭小地でも設置可能な小型システムを軸に、耕作放棄地等の活用も含めた全国展開を加速する方針。"
        }
      ]
    },
    {
      "id": "n20260910_aoki_asunaro_ishikari",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/122569/24/122569-24-391b6cbc4afae5e7a6dfc1ca973343b1-666x429.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-10",
      "genre": "operation",
      "title": "青木あすなろ建設出資の「北海道石狩市蓄電所」が完成、商業運転を開始",
      "subtitle": "出力10,125kW・容量29,970kWh、運営は九電みらいエナジー代表の北海道クリーンエネルギー蓄電合同会社",
      "sourceName": "PR TIMES（青木あすなろ建設株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000024.000122569.html",
      "topics": [
        {
          "theme": "商業運転開始の内容",
          "conclusion": "青木あすなろ建設が出資参画する北海道クリーンエネルギー蓄電合同会社（代表社員：九電みらいエナジー）が、北海道石狩市に建設していた系統用蓄電所（出力10,125kW・蓄電池容量29,970kWh）を完成させ、2026年8月1日付で商業運転を開始した。",
          "detail": "蓄電池・パワーコンディショナ・エネルギーマネジメントシステム・連系変電所機器等の主要機器に国産製品を採用し、今後の制度変更・機器更新にも柔軟に対応できる体制を構築。2026年9月10日に竣工式を開催した。青木あすなろ建設は2025年3月にも北海道札幌蓄電合同会社を設立しており、系統用蓄電池事業を継続的に展開している。"
        }
      ]
    },
    {
      "id": "n20260909_asahi_ir_aggregator",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/111441/29/111441-29-71de9228cf684f4feaa2a6b3cb698276-3900x435.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-09",
      "genre": "entry",
      "title": "朝日I&Rホールディングス、経産省より「特定卸供給事業者（アグリゲーター）」に認定",
      "subtitle": "事業者番号第169番、2026年10月1日事業開始、50MW超の系統用蓄電所開発計画を基盤にFIP移行支援を展開",
      "sourceName": "PR TIMES（朝日I&Rホールディングス株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000029.000111441.html",
      "topics": [
        {
          "theme": "アグリゲーター認定の内容",
          "conclusion": "佐賀県武雄市の朝日I&Rホールディングスが経済産業省資源エネルギー庁より特定卸供給事業者（アグリゲーター、事業者番号第169番）の承認を受け、2026年10月1日より事業を本格開始する。",
          "detail": "同社は太陽光発電所100MW超の管理受託実績と50MW以上の系統用蓄電所の運転開始計画を事業基盤とし、2026年度の優先給電ルール見直し（FIT出力制御率34%→FIPで約2%）に対応した発電事業者のFIP移行支援を展開する。太陽光併設型蓄電池の導入推進やV2H住宅普及も重点戦略に掲げている。"
        }
      ]
    },
    {
      "id": "n20260909_tensor_ecostyle_partnership",
      "companies": ["Tensor Energy", "エコスタイル"],
      "image": "https://prcdn.freetls.fastly.net/release_image/96424/44/96424-44-a6daa7fb1ddf5e1234bb65e420168978-3840x2160.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-09",
      "genre": "capital",
      "title": "Tensor Energy、エコスタイルと低圧系統用蓄電所開発事業で業務提携",
      "subtitle": "2027年末までに累計1,000基のアグリゲーション連携を目指す、エコスタイルが開発・施工・O&M、Tensor Energyがアグリゲーション担当",
      "sourceName": "PR TIMES（Tensor Energy株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000044.000096424.html",
      "topics": [
        {
          "theme": "業務提携の内容",
          "conclusion": "太陽光発電開発大手エコスタイルと、AI活用のアグリゲーション運用プラットフォーム「Tensor Cloud」を提供するTensor Energyが、低圧系統用蓄電所開発事業における業務提携契約を締結した。",
          "detail": "エコスタイルが低圧系統用蓄電所の用地確保・系統連系申請・設計調達施工・O&Mを担当し、Tensor Energyがアグリゲーターとして市場入札・充放電制御・精算を担当する。2027年末までに累計1,000基の低圧系統用蓄電所のアグリゲーション連携を目指す。Tensor Energyは東京センチュリー（2026年8月31日発表）とも系統用蓄電池事業で包括的業務提携を締結しており、提携網を急速に拡大している。"
        }
      ]
    },
    {
      "id": "n20260909_remixpoint_osaki_naruko",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/33609/228/33609-228-62e129a87baa9f18d6c4e874361f41b8-529x325.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-09",
      "genre": "epc",
      "title": "リミックスポイント、宮城県大崎市「大崎市鳴子温泉字星沼蓄電所」が基礎工事を開始",
      "subtitle": "外部販売案件、定格出力1,977kW・容量7,740kWh、HUAWEI製、2026年12月受電開始・引き渡し予定",
      "sourceName": "PR TIMES（株式会社リミックスポイント）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000228.000033609.html",
      "topics": [
        {
          "theme": "基礎工事開始の内容",
          "conclusion": "リミックスポイントが外部顧客向け販売案件として開発する宮城県大崎市の系統用蓄電所（定格出力1,977kW・定格容量7,740kWh、HUAWEI製蓄電システム・PCS）が2026年8月末より基礎工事を本格開始した。",
          "detail": "当期受注済み案件4件のうち2件目の着工案件で、2026年12月の受電開始・引き渡しを予定。販売先は美吉建設、開発・EPCはシールエンジニアリング。同社は2029年3月期までに高圧系統用蓄電所48か所・低圧系統用蓄電所900か所超の開発を目指す中期経営計画（2026年8月28日上方修正）を掲げ、外部販売事業を成長ドライバーの一つに位置付けている。"
        }
      ]
    },
    {
      "id": "n20260908_daiwa_energy_epc_entry",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/2296/2768/2296-2768-df1f5d8ea8876e45cdffb3b956e5a054-600x259.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-08",
      "genre": "epc",
      "title": "大和エネルギー、系統用蓄電所のEPC事業に本格参入 ─ ENEOS清水油槽所跡地に出力50MW・容量109MWh",
      "subtitle": "大和ハウスグループ、ENEOS Powerとの契約で太陽光開発の技術力を蓄電インフラへ展開、2027年1月着工・2028年度内竣工予定",
      "sourceName": "大和ハウス工業株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000002768.000002296.html",
      "topics": [
        {
          "theme": "EPC事業参入の内容",
          "conclusion": "大和ハウスグループの大和エネルギー株式会社が、系統用蓄電所のEPC（設計・調達・建設）事業に本格参入した。第1号案件はENEOS Power株式会社と契約した静岡県清水地域のENEOS清水油槽所内遊休地における出力50MW・容量109MWhの大型蓄電所。",
          "detail": "着工は2027年1月、竣工は2028年度内を予定。太陽光発電事業で培った設計・調達・建設のノウハウを蓄電インフラ事業に展開する方針で、大和ハウスグループとして系統用蓄電池関連事業の裾野を拡大する動き。"
        }
      ]
    },
    {
      "id": "n20260907_tensor_1gwh_milestone",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/96424/43/96424-43-b19e85a16f1a7a2b31513c3404990b82-3840x2160.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-07",
      "genre": "capital",
      "title": "Tensor Energy、低圧系統用蓄電池のアグリゲーション申込容量が1GWhを突破",
      "subtitle": "申込件数5,000件・出力250MW、低圧系統用蓄電池のバルクアグリゲーションで国内最大級",
      "sourceName": "PR TIMES（Tensor Energy株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000043.000096424.html",
      "topics": [
        {
          "theme": "申込容量拡大の内容",
          "conclusion": "Tensor Energyの低圧系統用蓄電池向けアグリゲーション受託サービスへの申込容量が、2026年9月7日時点で1GWh（1,000,000kWh）を突破した。申込件数5,000件・出力ベース250MWに達し、低圧系統用蓄電池のバルクアグリゲーションとして国内最大級の規模となる見込み。",
          "detail": "2026年の低圧VPP制度整備とFIP制度の普及を背景に、低圧系統用蓄電池は「メガ」から「ギガ」規模へ急拡大している。Tensor Cloudによる電力申請支援・開発進捗管理・複数市場での運用・精算業務までの一貫支援が申込拡大の背景。同社は東京センチュリー・エコスタイル等との提携も相次いで発表しており、低圧アグリゲーション分野で存在感を強めている。"
        }
      ]
    },
    {
      "id": "n20260907_bess_cyber_requirement",
      "companies": [],
      "image": "https://bessnews.jp/institutional/proffessional/4627203102001/img/hero_og.png",
      "date": "2026-09-07",
      "genre": "policy",
      "title": "蓄電池の認定要件に「サイバー対策」3点追加 ─ 攻撃時は国へ報告、10月5日まで意見募集",
      "subtitle": "経済安全保障推進法「蓄電池に係る安定供給確保を図るための取組方針」改正案、定置用蓄電システムの制御ソフトが名指しで対象に",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4627203102001/",
      "topics": [
        {
          "theme": "サイバーセキュリティ要件の追加",
          "conclusion": "経済安全保障推進法上の特定重要物資である蓄電池の認定基準を定める「取組方針」の改正案が意見公募され、社内体制・製品（制御ソフト）・攻撃発生時の報告という3層のサイバーセキュリティ要件が新たに加わる。",
          "detail": "認定要件（定置用、年300MWh以上）の対象事業者は、定置用蓄電システムの制御ソフトウェアについて脆弱性の点検・評価・対策の実施が求められ、攻撃を受けた場合は内閣官房国家サイバー統括室への報告が必要になる。意見募集は2026年9月4日〜10月5日0時。系統用蓄電池の調達仕様・運用体制に影響し得る規制動向として注視。"
        }
      ]
    },
    {
      "id": "n20260907_occto_capacity_suspension_manual",
      "companies": [],
      "image": "https://bessnews.jp/market/proffessional/4627203001001/img/hero_og.png",
      "date": "2026-09-07",
      "genre": "policy",
      "title": "蓄電池の容量停止計画は「2年前」提出 ─ 出力可能容量は管理容量×調整係数、重加算ペナルティ1.5倍",
      "subtitle": "OCCTOが容量市場業務マニュアル（容量停止計画の調整業務編）2027・2028年度版など4本を意見募集、締切9月16日17時",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/market/proffessional/4627203001001/",
      "topics": [
        {
          "theme": "容量停止計画の算定式・提出期限",
          "conclusion": "OCCTOが容量市場の容量停止計画（実需給年度の2年前に提出する停止申告）に関する業務マニュアル案4本の意見募集を行っており、蓄電池・純揚水の出力可能容量は「各月の管理容量×調整係数」で算定される旨が明記された。",
          "detail": "提出期限は電源区分で異なり、長期固定電源は2年度前の7月末、それ以外は10月末。調整不調時のペナルティには重加算（1.5倍）の適用があり、系統用蓄電池の容量市場収入計画・運用計画に直結する実務情報。意見募集は2026年9月3日〜9月16日17時。"
        }
      ]
    },
    {
      "id": "n20260907_hatsudengawa_kakin_kw",
      "companies": [],
      "image": "https://bessnews.jp/institutional/proffessional/4627203102002/img/hero_og.png",
      "date": "2026-09-07",
      "genre": "policy",
      "title": "発電側課金、11月1日改定へ ─ 系統用蓄電池が負担するのは円/kWhでなく円/kWの基本料金",
      "subtitle": "一般送配電8社の託送収入見通しを9月4日に経産大臣承認、関西の基本料金は+18円25銭/kWで1万kW案件は年約219万円増",
      "sourceName": "bessnews",
      "sourceUrl": "https://bessnews.jp/institutional/proffessional/4627203102002/",
      "topics": [
        {
          "theme": "発電側課金改定の内容",
          "conclusion": "一般送配電8社が申請していた託送収入の見通し変更が2026年9月4日に経済産業大臣の承認を受け、2026年11月1日から発電側の託送料金が改定される。",
          "detail": "系統用蓄電池は系統充電由来の放電に限りkWh課金が免除される一方、kW課金（基本料金）は原則課金対象となる。関西電力送配電では発電側の基本料金が現行97円98銭から116円23銭へ（+18円25銭/kW、税込）改定され、契約1万kW規模の蓄電池では単純計算で年約219万円の負担増となる。円/kWhの平均単価上昇よりも、稼働率と無関係にかかる円/kWの基本料金の方が収支への影響が大きい点に注意が必要。"
        }
      ]
    },
    {
      "id": "n20260907_geac_green_chord",
      "companies": ["グリーンエナジー&カンパニー"],
      "image": "https://prcdn.freetls.fastly.net/release_image/71823/38/71823-38-592e14a0febee61840ea2a58c83ea098-925x654.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-07",
      "genre": "entry",
      "title": "グリーンエナジー&カンパニー、低圧系統用蓄電池向けパッケージ「GREEN CHORD」の提供を開始",
      "subtitle": "出荷前に試験・設定・部材加工を完了した部材パッケージ、アグリゲーション・O&Mとセットで9月8日提供開始",
      "sourceName": "PR TIMES（株式会社グリーンエナジー&カンパニー）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000038.000071823.html",
      "topics": [
        {
          "theme": "新パッケージ提供開始の内容",
          "conclusion": "グリーンエナジー&カンパニーが、低圧（50kW未満）系統用蓄電池向けの部材パッケージ「GREEN CHORD」を2026年9月8日より提供開始する。",
          "detail": "出荷前に模擬周波数試験・EMS通信設定・配線材の加工を完了させることで、EPC各社の現場工数を削減する点が特徴。子会社GREEN ACTIONによるアグリゲーションとグリーンエナジー・ファシリティーズによるO&Mをセットで提供する。2026年4月の制度改正で低圧リソースが需給調整市場に参加可能になったことを受け、中小事業者・地主が低圧蓄電所事業に参入する際のハードルを下げる狙い。"
        }
      ]
    },
    {
      "id": "n20260907_nihon_chikudenchi_yanai",
      "companies": ["日本蓄電池"],
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/106/161802-106-db112fd03b9de2d7d0e97284d9cf4b8e-864x516.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-07",
      "genre": "operation",
      "title": "日本蓄電池、山口県柳井市「NC柳井市遠崎洛田蓄電所」が需給調整市場での運用を開始",
      "subtitle": "1,988kW/8,146kWh、TMEIC製PCS・CATL製電池、デジタルグリッドがアグリゲーター",
      "sourceName": "PR TIMES（日本蓄電池株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000106.000161802.html",
      "topics": [
        {
          "theme": "需給調整市場参入の内容",
          "conclusion": "日本蓄電池とデジタルグリッドが、山口県柳井市の系統用蓄電施設「NC柳井市遠崎洛田蓄電所」（定格出力1,988kW・容量8,146kWh、TMEIC製PCS・CATL製電池）で2026年9月7日より需給調整市場での運用を開始した。",
          "detail": "デジタルグリッドが自社プラットフォームを活用したアグリゲーション・市場参入支援を担当。日本蓄電池は「NC○○蓄電所」の名称で全国に系統用蓄電施設を展開しており、ほぼ毎週ペースで設置開始・受電開始・需給調整市場参入等のマイルストーンを発表している。"
        }
      ]
    },
    {
      "id": "n20260907_hexa_merchant_2sites",
      "companies": ["パワーエックス"],
      "image": "https://prcdn.freetls.fastly.net/release_image/173123/7/173123-7-38bbeb970b47600632bfcf6970176ce4-512x510.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-07",
      "genre": "operation",
      "title": "HEXA、マーチャント型取引の高圧蓄電所2件（福島県・宮城県）が商業運転・市場運用を開始",
      "subtitle": "各1,998kW/4,936kWh、パワーエックスとの開発提携案件、市場リスクを自社負担するマーチャント型で運用",
      "sourceName": "PR TIMES（ヘキサ・エネルギーサービス合同会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000007.000173123.html",
      "topics": [
        {
          "theme": "商業運転開始の内容",
          "conclusion": "ヘキサ・エネルギーサービスが2026年8月末に引き渡しを受けた福島県・宮城県の高圧蓄電所2件（各1,998kW・4,936kWh）が商業運転および電力市場での運用を開始した。",
          "detail": "両案件はパワーエックスと2025年3月に締結した国内蓄電所開発に関する業務提携に基づくもので、自社開発の取引システムにより市場リスクを自ら負担するマーチャント型運用を行う。同社は系統用蓄電池事業ですでに送電端容量約650MW・定格容量約3GWh規模（2026年5月時点）を展開している。"
        }
      ]
    },
    {
      "id": "n20260904_sustainable_holdings_pivot",
      "companies": ["サステナブルホールディングス"],
      "image": "https://prcdn.freetls.fastly.net/release_image/96742/133/96742-133-12b376b494eff98dd3158286a580b675-1672x941.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-04",
      "genre": "entry",
      "title": "サステナブルホールディングス、ENERGY事業の主軸を「系統用蓄電池」へ移行",
      "subtitle": "太陽光発電所の開発・販売から転換、用地開発から需給調整市場参入支援までを一貫提供する体制を構築",
      "sourceName": "PR TIMES（サステナブルホールディングス株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000133.000096742.html",
      "topics": [
        {
          "theme": "事業転換の内容",
          "conclusion": "サステナブルホールディングスが、ENERGY事業の主軸を太陽光発電所の開発・販売から系統用蓄電池事業へ移行した。",
          "detail": "事業用地の開発、系統連系対応、設計・施工管理、蓄電池・PCS・EMSの機器選定とシステム統合、アグリゲーターとの連携、需給調整市場への参入支援までを一貫して提供する体制を構築。自社の系統用蓄電池製品「Raptor」を軸に、福岡県宮若市の「宮若蓄電所」（2026年7月竣工、11月に需給調整市場参入予定）等の実績を積み上げている。"
        }
      ]
    },
    {
      "id": "n20260831_tokugin_sustech_tokushima",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/92942/90/92942-90-f0535eb26b1f11c697605a0cbaea96bc-1590x989.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-31",
      "genre": "operation",
      "title": "Sustech、徳島大正銀行グループ初の系統用蓄電所が竣工",
      "subtitle": "とくぎんトモニリンクアップが導入、徳島県板野郡（1,990kW/8,226kWh）、Sustechがアグリゲーション受託",
      "sourceName": "PR TIMES（株式会社Sustech）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000090.000092942.html",
      "topics": [
        {
          "theme": "竣工の内容",
          "conclusion": "徳島大正銀行の100%子会社・とくぎんトモニリンクアップが導入を進めていた同行グループ初の系統用蓄電所（徳島県板野郡、定格出力1,990kW・蓄電池公称容量8,226kWh）が2026年8月31日に竣工した。",
          "detail": "Sustechがアグリゲーターとして、AI活用の需給調整市場入札・充放電制御システム「ELIC」を用いた運用を受託する。地域金融機関による地方創生・脱炭素貢献を目的とした案件。"
        }
      ]
    },
    {
      "id": "n20260814_grome_tochigi_2gouki",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/185790/8/185790-8-6b89ceda41ac340922fd4a3e8a020383-741x977.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-14",
      "genre": "operation",
      "title": "グローム・ホールディングス、栃木県栃木市の系統用蓄電所第2号施設が検収・引渡し完了",
      "subtitle": "「GM西方町金井2465蓄電所」（最大受電電力1,994kW）、当初予定より約7週間前倒しで稼働段階へ",
      "sourceName": "グローム・ホールディングス株式会社（PR TIMES）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000008.000185790.html",
      "topics": [
        {
          "theme": "検収・引渡し完了の内容",
          "conclusion": "グローム・ホールディングスが、系統用蓄電所事業の第2号施設「GM西方町金井2465蓄電所」（栃木県栃木市西方町金井、最大受電電力1,994kW）の検収・引渡しを2026年7月10日に完了したと発表した。",
          "detail": "当初の事業開始予定日（2026年9月1日）から約7週間前倒しでの稼働段階入り。同社は医療関連事業を主力としてきたが、専業子会社「グローム・エナジー株式会社」を通じて系統用蓄電所事業を第二の中核事業として本格展開している。"
        }
      ]
    },
    {
      "id": "n20260903_occto_reserve_margin_2028",
      "companies": [],
      "image": "https://bessnews.jp/img/common/ogp.png",
      "date": "2026-09-03",
      "genre": "policy",
      "title": "2028年1月前半、5エリアで予備率3%割れの見通し ─ 容量市場「補完オークション」案も",
      "subtitle": "中部・北陸・関西・中国・九州で最大需要時2.0%、OCCTOが高経年電源を対象とする中期の新オークション制度案を提示",
      "sourceName": "bessnews（OCCTO「第121回 調整力及び需給バランス評価等に関する委員会」資料に基づく解説記事）",
      "sourceUrl": "https://bessnews.jp/institutional/standard/4626602102012/",
      "topics": [
        {
          "theme": "需給見通しと制度案の内容",
          "conclusion": "OCCTOは2026年8月24日の委員会で、2028年1月前半に中部・北陸・関西・中国・九州の5エリアで予備率3%を確保できない見通し（最大需要時2.0%、最小予備率時2.3%）を示した。同時に、高経年電源を実需給1〜3年前に確保する「容量市場・補完オークション」の制度案も提示された。",
          "detail": "予備電源の知多第二発電所2号機（82.3万kW）を供給力に加えた仮試算では3.0〜3.8%まで改善する。補完オークションはメイン・追加オークションでは確保しにくい休廃止予定の高経年電源をコストベースのマルチプライス方式で1〜3年契約により確保する案で、現時点でBESSの参加条件や収入は示されていない。系統用蓄電池事業者は新収益を織り込まず、対象電源・供給力評価・契約義務等の制度詳細を注視する段階にある。"
        }
      ]
    },
    {
      "id": "n20260901_occto_frt_requirement_review",
      "companies": [],
      "image": "https://bessnews.jp/img/common/ogp.png",
      "date": "2026-09-01",
      "genre": "policy",
      "title": "特別高圧系統用蓄電池のFRT要件見直し案、2028年4月適用へ",
      "subtitle": "OCCTOが周波数変化率の判定時間（300ms以上）や電圧・位相変動時の解列条件の緩和を審議、PCS発注時の確認事項に影響",
      "sourceName": "bessnews（OCCTO「第22回グリッドコード検討会」資料に基づく解説記事）",
      "sourceUrl": "https://bessnews.jp/technology/beginner/4626501305005/",
      "topics": [
        {
          "theme": "FRT要件見直し案の内容",
          "conclusion": "OCCTOは2026年8月21日の第22回グリッドコード検討会で、特別高圧に連系する蓄電設備を対象に「FRT要件（事故時運転継続要件）」の見直し案を審議した。適用は2028年4月を予定。",
          "detail": "主な変更点は、①周波数変化率（RoCoF）を300ms以上の時間幅で判定すること、②残電圧20%以上52%未満・位相変化41度以下等の一定の電圧・位相変動でもPCSを解列させないこと、の2点。対象は容量によらず特高連系設備全体とする案。正式な規程改定・適用判定日・試験方法は未確定で、2027〜2028年に連系する案件はPCS発注前の確認が必要とされる。既設設備への一律遡及適用はしない方向。"
        }
      ]
    },
    {
      "id": "n20260806_occto_tsuika_auction_fy2027",
      "companies": [],
      "image": "https://www.occto.or.jp/assets/ogp.jpg",
      "date": "2026-08-06",
      "genre": "policy",
      "title": "容量市場・追加オークション（対象実需給年度2027年度）約定結果、蓄電池13.8万kWが全量約定",
      "subtitle": "約定総容量458万kW・全エリア10,361円/kW、電源区分別落札率はいずれも100%",
      "sourceName": "電力広域的運営推進機関（OCCTO）",
      "sourceUrl": "https://www.occto.or.jp/news/012931.html",
      "topics": [
        {
          "theme": "約定結果の内容",
          "conclusion": "OCCTOが容量市場の追加オークション（対象実需給年度2027年度）の約定結果を公表した。応札した蓄電池13.8万kW（応札容量の3.0%）が全量約定した。",
          "detail": "約定総容量は458万kW（経過措置を踏まえた約定総額425億円）、エリアプライスは全9エリアとも10,361円/kW。安定電源・変動電源・発動指令電源等いずれの区分も落札率100%。応札容量の74.9%が0円札だった一方、応札価格の加重平均は1,580円/kW。系統用蓄電池にとって容量市場のkW価値収入は、卸電力市場・需給調整市場と並ぶ収益の柱の一つ。"
        }
      ]
    },
    {
      "id": "n20260902_reforward_aggregation",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/186479/4/186479-4-bde0098f2980880988a225a7e36cb73f-1731x909.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-02",
      "genre": "entry",
      "title": "REフォワード、アグリゲーション事業立ち上げ支援サービスを開始",
      "subtitle": "系統用蓄電池事業者向けに事業スキーム設計から制度対応・運用体制構築・システム選定までワンストップで支援",
      "sourceName": "PR TIMES（株式会社REフォワード）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000004.000186479.html",
      "topics": [
        {
          "theme": "サービス開始の内容",
          "conclusion": "REフォワードが、系統用蓄電池事業への参入を検討する事業者向けに「アグリゲーション事業立ち上げ支援サービス」を開始した。",
          "detail": "自社の電力市場運用経験を活かし、事業スキーム設計から制度対応、運用体制構築、システム選定までをワンストップで支援するコンサルティング。系統用蓄電池だけでなくFIP発電所や需要家リソースも対象とする統合的なアグリゲーション対応。系統用蓄電池の普及拡大をサービス開始の背景として明記。具体的な対象規模・提携先企業名は非公開。"
        }
      ]
    },
    {
      "id": "n20260831_marubeni_fip_bess_balancing",
      "companies": ["丸紅新電力", "ブルースカイエナジー"],
      "image": "https://prcdn.freetls.fastly.net/release_image/175281/17/175281-17-3457d6a7b243b990705008a8a3902e85-730x382.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-31",
      "genre": "operation",
      "title": "丸紅新電力ほか4社、FIP太陽光併設型蓄電池が需給調整市場の参入審査に合格",
      "subtitle": "ブルースカイエナジー・ニシム電子工業・みずほ証券等5社連携、2026年8月から調整力提供を開始",
      "sourceName": "PR TIMES（ブルースカイエナジー株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000017.000175281.html",
      "topics": [
        {
          "theme": "市場参入の内容",
          "conclusion": "ブルースカイエナジー・ブルースカイアセットマネジメント・ニシム電子工業・丸紅新電力・みずほ証券の5社連携により、FIP制度に移行した太陽光発電所併設の蓄電池が需給調整市場の参入審査に合格し、2026年8月から調整力提供を開始した。",
          "detail": "出力制御時間帯に発電した電気を蓄電池に充電し、需要が高まる時間帯に放電することで、従来活用できなかった電気を売電収入に転換する。ニシム電子工業のエネルギーマネジメントシステムと丸紅新電力の市場運用ノウハウを組み合わせ、再エネの有効活用と採算性確保を図る。"
        }
      ]
    },
    {
      "id": "n20260901_daiei_welion",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/116663/11/116663-11-864b33b2ed1810dc015751a77b3b2d33-278x89.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-01",
      "genre": "entry",
      "title": "大栄産業、WeLion New Energy Technologyと系統用蓄電池事業で戦略的業務提携",
      "subtitle": "免震架台採用の耐震設計、光触媒による環境配慮型蓄電所、使用済みLiB回収・再資源化スキームを軸に国内展開",
      "sourceName": "PR TIMES（大栄産業株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000011.000116663.html",
      "topics": [
        {
          "theme": "戦略的業務提携の内容",
          "conclusion": "大栄産業がWeLion New Energy Technologyと提携し、日本国内での系統用蓄電池事業を推進する。",
          "detail": "免震架台採用による耐震性強化、光触媒技術を活用した環境配慮型蓄電所の整備、使用済みリチウムイオン電池の回収・再資源化によるリサイクルスキーム構築を特徴とする。「製造、販売、リサイクル」を一体的に推進する方針。"
        }
      ]
    },
    {
      "id": "n20260901_smartenergy_powerx",
      "companies": ["パワーエックス"],
      "image": "https://prcdn.freetls.fastly.net/release_image/6241/40/6241-40-30162dc64355d2218385b034a0d8bc59-2048x626.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-01",
      "genre": "capital",
      "title": "スマートエナジー、パワーエックスと発電所併設型蓄電池の導入推進で協業検討の覚書を締結",
      "subtitle": "太陽光発電所併設型のオンサイト蓄電池が対象、需給調整市場・卸電力市場での収益機会確保を目指す",
      "sourceName": "PR TIMES（株式会社スマートエナジー）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000040.000006241.html",
      "topics": [
        {
          "theme": "協業検討の内容",
          "conclusion": "スマートエナジーとパワーエックスが、太陽光発電所併設型のオンサイト蓄電池の導入推進に関する協業検討の覚書を締結した。",
          "detail": "スマートエナジーが全国の太陽光発電所O&M事業ネットワークを活かして候補案件を提案し、パワーエックスが国内で開発・製造する蓄電システムを提供する役割分担。需給調整市場や卸電力市場への参加を通じた収益機会確保が狙い。系統用単独の案件ではなく太陽光併設型である点に留意。"
        }
      ]
    },
    {
      "id": "n20260828_bluefield_energy_100mw",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/174524/34/174524-34-e319cdd164889a25f5f282df5ccfd1e0-2400x1260.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-28",
      "genre": "capital",
      "title": "Bluefield Energy、アグリゲーションサービスの採用決定容量が100MWを突破",
      "subtitle": "太陽光発電所から系統用蓄電所併設案件まで対象拡大、AI活用の需給マッチングで出力制御対応を支援",
      "sourceName": "PR TIMES（Bluefield Energy株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000034.000174524.html",
      "topics": [
        {
          "theme": "採用容量拡大の内容",
          "conclusion": "Bluefield Energyのアグリゲーションサービスの採用決定容量が100MWを突破した（一般家庭約3.2万世帯分の年間消費電力相当、事業規模換算で約226億円）。",
          "detail": "太陽光発電所単体から蓄電所併設案件まで対象アセットが拡大しており、沖縄を除く全国で大手事業者から個人オーナーまで幅広く利用。全国的に拡大する出力制御への対応需要を背景に、AIを活用した高度な需給マッチングで発電機会損失の最小化を図る。同社はポート・Fluenceとも系統用蓄電所の運用高度化で3社連携している。"
        }
      ]
    },
    {
      "id": "n20260827_mri_hitachi_trading",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/67590/614/67590-614-7b7524bf68bd3a4edec80910df4a1c0d-1176x571.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-27",
      "genre": "capital",
      "title": "三菱総合研究所と日立、特別高圧帯の系統用蓄電池事業者向け電力トレーディング高度化支援で協業",
      "subtitle": "MRIの「MERSOL」と日立の電力トレーディングシステムを連携、入札計画から市場取引までを一体支援",
      "sourceName": "PR TIMES（株式会社日立製作所）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000614.000067590.html",
      "topics": [
        {
          "theme": "協業の内容",
          "conclusion": "三菱総合研究所と日立製作所が、特別高圧帯の系統用蓄電池事業者向けに電力トレーディング高度化支援サービスを共同提供する。2027年度から提供開始予定。",
          "detail": "MRIの入札計画最適化システム「MERSOL」と日立の電力トレーディングシステムを連携させ、蓄電池の入札計画の自動立案から市場取引までを一体的に支援する。業務効率化・委託コスト削減に加え、複数蓄電所への展開が容易になり、新規参入事業者でも自社トレーディングの実現が可能になるとしている。"
        }
      ]
    },
    {
      "id": "n20260821_fujitaka_koka",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/86264/22/86264-22-9452852d7c7b2b0faf82ab2222501c7c-1529x1019.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-21",
      "genre": "operation",
      "title": "Fujitaka、滋賀県甲賀市の系統用蓄電所「Fujitaka甲賀市土山町蓄電所」が系統連系を完了",
      "subtitle": "定格出力1,999kW・容量8,128kWh、HUAWEI製コンテナ型蓄電池を採用、2026年11月に需給調整市場参入予定",
      "sourceName": "PR TIMES（株式会社Fujitaka）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000022.000086264.html",
      "topics": [
        {
          "theme": "系統連系完了の内容",
          "conclusion": "Fujitakaが滋賀県甲賀市に開発した系統用蓄電所（定格出力1,999kW・容量8,128kWh）が2026年7月21日に系統連系を完了した。",
          "detail": "HUAWEI製「LUNA2000-2.0MWH」コンテナ型蓄電池を採用。2026年11月を目標に需給調整市場への参入を予定している。"
        }
      ]
    },
    {
      "id": "n20260817_rs_maeda_2sites",
      "companies": ["前田建設工業"],
      "image": "https://prtimes.jp/common/pc_v4/og.png",
      "date": "2026-08-17",
      "genre": "operation",
      "title": "RSアセットアドバイザーズと前田建設工業が共同開発する系統用蓄電所2拠点がJEPX・需給調整市場へ参入",
      "subtitle": "埼玉西狭山蓄電所（埼玉県所沢市）・岐阜多治見蓄電所（岐阜県多治見市）とも約2MW/8,000kWh規模",
      "sourceName": "PR TIMES（RSアセットアドバイザーズ株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000014.000154894.html",
      "topics": [
        {
          "theme": "市場参入の内容",
          "conclusion": "RSアセットアドバイザーズと前田建設工業が共同開発した系統用蓄電所2拠点（埼玉西狭山蓄電所・岐阜多治見蓄電所）が、JEPXならびに需給調整市場での取引を開始した。",
          "detail": "埼玉西狭山蓄電所（埼玉県所沢市、1,998kW/8,000kWh）はJEPXに2026年5月参入、岐阜多治見蓄電所（岐阜県多治見市、1,988kW/8,000kWh）は2026年7月参入。前田建設工業はRSアセットアドバイザーズとの協業で系統用蓄電池事業への参画を拡大している。"
        }
      ]
    },
    {
      "id": "n20260812_kuradashi_namegawa",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/14485/726/14485-726-90198f87c0982188ce2b1b017f3c14b2-3900x2611.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-12",
      "genre": "epc",
      "title": "クラダシ、埼玉県比企郡で「埼玉滑川蓄電所」を着工",
      "subtitle": "定格出力2MW・容量8MWh、辻・本郷スマートアセットとの合弁で開発、2026年10月運転開始予定",
      "sourceName": "PR TIMES（株式会社クラダシ）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000726.000014485.html",
      "topics": [
        {
          "theme": "着工の内容",
          "conclusion": "クラダシが埼玉県比企郡に系統用蓄電所「埼玉滑川蓄電所」（定格出力2MW・容量8MWh）を着工した。2026年10月の運転開始を予定。",
          "detail": "クラダシと辻・本郷スマートアセットの合弁会社「合同会社クラダシ・インベストメント」が事業を推進し、クラダシがアセットマネジメント契約に基づき開発・運営を担当する。再生可能エネルギーの出力変動を補完する調整力として電力需給の安定化への貢献を目的とする。"
        }
      ]
    },
    {
      "id": "n20260901_erex_aggregation",
      "companies": ["イーレックス"],
      "image": "https://prcdn.freetls.fastly.net/release_image/29914/175/29914-175-18481652ed5aa43b45e6e5cb384c2417-1691x923.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-09-01",
      "genre": "entry",
      "title": "イーレックス、系統用蓄電池のアグリゲーションサービスを開始",
      "subtitle": "他社保有の特別高圧・高圧の系統用蓄電池が対象、需給調整市場等での運用を代行し収益機会拡大を支援",
      "sourceName": "PR TIMES（イーレックス株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000175.000029914.html",
      "topics": [
        {
          "theme": "アグリゲーションサービス開始の内容",
          "conclusion": "イーレックスが、他社が保有する特別高圧・高圧の系統用蓄電池を対象としたアグリゲーションサービスを2026年9月1日に開始した。",
          "detail": "需給調整市場をはじめとする各種電力市場での運用を通じて、蓄電池保有事業者の収益機会拡大を支援する。同社は自社案件（宮崎・千葉・京都）のアグリゲーションで培ったノウハウを外部事業者向けサービスとして展開する形。料金体系・詳細な参入方法は公式サービスページで個別案内。"
        }
      ]
    },
    {
      "id": "n20260831_tokyocentury_tensor",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/76147/249/76147-249-cbbae0aa0bb1346da60390d1f210b63b-1406x1407.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-31",
      "genre": "capital",
      "title": "東京センチュリー、Tensor Energyと系統用蓄電池事業で包括的業務提携を締結",
      "subtitle": "AI活用の運用最適化プラットフォーム「Tensor Cloud」で、熊本県荒尾市・佐賀県唐津市の案件等の運用を高度化",
      "sourceName": "PR TIMES（東京センチュリー株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000249.000076147.html",
      "topics": [
        {
          "theme": "包括的業務提携の内容",
          "conclusion": "東京センチュリーがTensor Energyと系統用蓄電池事業に関する包括的な業務提携を締結し、AI活用の運用最適化プラットフォーム「Tensor Cloud」を活用して再生可能エネルギー発電所（蓄電池含む）の運用を最適化する。",
          "detail": "対象は熊本県荒尾市（メガソーラー併設型蓄電池、2024年6月稼働）や佐賀県唐津市（オンサイトPPA・FIP余剰売電、2025年3月開始）等の既存案件。「Tensor Cloud」は計画から30年にわたる運用・財務までを統合管理し、AIによる発電量・電力価格予測や複数電力市場への対応が特徴。東京センチュリーは三菱地所・東急不動産の系統用蓄電池案件にも共同事業者として参画しており、蓄電池事業への関与を拡大している。具体的な設備容量等の数値は記事内で非公開。"
        }
      ]
    },
    {
      "id": "n20260831_collec_holdings",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/40575/110/40575-110-de6a17fda11d17519bc5be499452f52a-3900x595.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-31",
      "genre": "entry",
      "title": "コレックホールディングス、系統用蓄電池事業へ参入",
      "subtitle": "岡山県久米郡に「岡山蓄電所（仮称）」（2MW/8MWh）を取得、2027年3月の事業開始を予定",
      "sourceName": "PR TIMES（株式会社コレックホールディングス）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000110.000040575.html",
      "topics": [
        {
          "theme": "新規参入の内容",
          "conclusion": "コレックホールディングスが系統用蓄電池事業に参入し、岡山県久米郡の「岡山蓄電所（仮称）」（出力約2MW・容量約8MWh）を取得した。",
          "detail": "電力系統に直接接続して需給調整や周波数制御を行い、専門のアグリゲーターに運営を委託する予定。2026年9月着工、2027年3月の事業開始を予定。取得価額は非開示だが連結純資産の30%以上に相当し、金融機関からの借入で充当予定。"
        }
      ]
    },
    {
      "id": "n20260831_nihon_chikudenchi_maniwa",
      "companies": ["日本蓄電池"],
      "image": "https://prcdn.freetls.fastly.net/release_image/161802/105/161802-105-6f9491a2c703f34abc03e1659575d77e-850x636.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-31",
      "genre": "entry",
      "title": "日本蓄電池、岡山県真庭市で系統用蓄電施設の設置を開始",
      "subtitle": "「NC真庭市田羽根蓄電所」の蓄電池設置に着手（8月26日）、施工は中電工",
      "sourceName": "PR TIMES（日本蓄電池株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000105.000161802.html",
      "topics": [
        {
          "theme": "設置開始の内容",
          "conclusion": "日本蓄電池が岡山県真庭市の系統用蓄電施設「NC真庭市田羽根蓄電所」で、2026年8月26日に蓄電池の設置を開始した。",
          "detail": "施工は株式会社中電工が担当。需給調整市場・JEPX（卸電力市場）・容量市場対応や再エネ出力平準化を主用途とする。容量・運転開始予定時期など詳細規模は記事内で非公開。"
        }
      ]
    },
    {
      "id": "n20260828_taoke_energy",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/103834/41/103834-41-511f0894c2dcfa7aef1ea0f814f49cbb-1200x630.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-28",
      "genre": "operation",
      "title": "TAOKE ENERGY、系統用蓄電所2拠点の運転開始",
      "subtitle": "群馬県太田市・佐賀県伊万里市（各2MW/8MWh）が8月10日系統連系、子会社POWER POOLがアグリゲーター",
      "sourceName": "PR TIMES（TAOKE ENERGY株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000041.000103834.html",
      "topics": [
        {
          "theme": "2拠点の運転開始",
          "conclusion": "群馬県太田市（単独販売案件）・佐賀県伊万里市（自社投資案件）の系統用蓄電所（各定格出力2MW・容量8MWh）が2026年8月10日に系統連系した。",
          "detail": "市場参入は群馬拠点が12月1日、佐賀拠点が11月16日を予定。両拠点とも子会社POWER POOLがアグリゲーターを担当し、「SI・EM・AG」（設備構築・エネルギーマネジメント・アグリゲーション）三位一体モデルで蓄電所の安定運用と市場価値最大化を図る。"
        }
      ]
    },
    {
      "id": "n20260828_powerx_itochu",
      "companies": ["パワーエックス", "伊藤忠商事", "東急不動産"],
      "image": "https://www.media-ir.com/news/wp-content/uploads/2026/08/p3-1.jpg",
      "date": "2026-08-28",
      "genre": "epc",
      "title": "パワーエックス、伊藤忠商事と系統用蓄電システム30台を共同受注",
      "subtitle": "宮城県白石市に出力23MW・容量75.2MWh、2028年度内の運転開始予定",
      "sourceName": "日本インタビュ新聞",
      "sourceUrl": "https://www.media-ir.com/news/?p=180020",
      "topics": [
        {
          "theme": "受注の内容",
          "conclusion": "パワーエックスが伊藤忠商事と共同で、宮城白石蓄電所合同会社向けに「Mega Power 2500」計30台を受注した。",
          "detail": "設置場所は宮城県白石市。PCS出力23MW、合計蓄電容量75.2MWh（一般世帯約7,000世帯の1日分の電力消費に相当）。東北エリアの特別高圧系統に接続し、2028年度内の運転開始を予定。プロジェクト会社（宮城白石蓄電所合同会社）は株式会社IBeeTと東急不動産の共同開発案件で、パワーエックス×伊藤忠商事の「PowerX × Bluestorage」コ・ブランド蓄電システムパッケージを採用（IBeeT・東急不動産側のPR TIMES発表: https://prtimes.jp/main/html/rd/p/000000010.000110152.html）。経産省補助事業として実施。"
        }
      ]
    },
    {
      "id": "n20260827_meti_teiatsu_kenen",
      "companies": [],
      "image": "https://project.nikkeibp.co.jp/ms/atcl/19/news/00001/06036/METIm.jpg?ver=1",
      "date": "2026-08-27",
      "genre": "policy",
      "title": "「低圧系統用蓄電池」申込急増に懸念、経産省が対策へ",
      "subtitle": "接続検討を経ない直接契約申込みが急増、土地使用権原の提出義務化や事業者あたり上限件数を検討",
      "sourceName": "日経BP",
      "sourceUrl": "https://project.nikkeibp.co.jp/ms/atcl/19/news/00001/06036/?ST=msb",
      "topics": [
        {
          "theme": "経産省の懸念と対応方針",
          "conclusion": "経産省の有識者会議で、低圧系統用蓄電池を中心とした「空押さえ」的な接続申込み急増への対策が検討された。",
          "detail": "2026年3月時点で実際に連系済みは84万kWにとどまる一方、接続検討受付は1億9100万kWに達している。特に低圧系統用蓄電池は接続検討を経ずに直接契約申込みへ進む件数が増えており、系統アクセス手続きへの悪影響が懸念されている。対策として、土地使用権原の提出義務化、事業者あたりの申込数上限設定、「低圧分割」への対策などが検討されている。8月1日から適用された事業者あたり上限件数制度（政策関連情報ページ参照）とも連動する動き。"
        }
      ]
    },
    {
      "id": "n20260825_kikusui",
      "companies": ["菊水"],
      "image": "https://prcdn.freetls.fastly.net/release_image/110320/14/110320-14-e496df64aec350188b8a1cf8fffa7ebe-1477x1108.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-25",
      "genre": "entry",
      "title": "菊水株式会社、系統用蓄電池事業へ本格参入",
      "subtitle": "和歌山・栃木で自社開発の系統蓄電所2件に着手、2027年夏の運用開始を目指す",
      "sourceName": "PR TIMES（菊水株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000014.000110320.html",
      "topics": [
        {
          "theme": "参入の概要",
          "conclusion": "和歌山県・栃木県で出力2,000kW級の系統蓄電所をそれぞれ自社開発し、2027年夏の運用開始を目指す。",
          "detail": "和歌山県案件はPCS出力1,999kW・蓄電容量8,194kWh、栃木県案件は出力1,998kW・容量8,147kWh。将来的にはEPC事業への展開も視野に、開発・運用ノウハウの蓄積を図るとしている。"
        }
      ]
    },
    {
      "id": "n20260818_rexev_remixpoint",
      "companies": [],
      "image": "https://response.jp/imgs/ogp_f/2235500.jpg",
      "date": "2026-08-18",
      "genre": "capital",
      "title": "REXEVとリミックスポイントが業務提携、低圧系統用蓄電池約1000台を起点にエネルギープラットフォーム構築へ",
      "subtitle": "リミックスポイント保有の低圧系統用蓄電池約1000台を対象にアグリゲーション事業を推進、将来的な資本提携も視野",
      "sourceName": "レスポンス（Response.jp）",
      "sourceUrl": "https://response.jp/article/2026/08/18/415368.html",
      "topics": [
        {
          "theme": "業務提携の内容",
          "conclusion": "REXEVとリミックスポイントが業務提携を締結し、リミックスポイント保有の低圧系統用蓄電池約1000台を起点に、需要家向け蓄電池やFIP電源等も含む分散型エネルギーリソースのアグリゲーション事業を推進する。",
          "detail": "REXEVはエネルギーマネジメントシステム・IoT機器・クラウドシステムの構築から充放電制御、電力市場での実運用までを一貫して担う技術・運用基盤と電力取引人材を提供する。将来的な資本提携も検討されている。"
        }
      ]
    },
    {
      "id": "n20260817_blueskyenergy",
      "companies": ["ブルースカイエナジー"],
      "image": "https://kyodonewsprwire.jp/prwfile/release/M109010/202608134127/_prw_PI2fl_rQ6AGj9d.jpg",
      "date": "2026-08-17",
      "genre": "operation",
      "title": "ブルースカイエナジー、系統用蓄電所4拠点が運転開始（ヒューリックと提携）",
      "subtitle": "兵庫・宮城・佐賀・大分の4拠点（各2MW/8MWh）が稼働、2029年までに全国100カ所超が目標",
      "sourceName": "共同通信PRワイヤー（ブルースカイエナジー）",
      "sourceUrl": "https://kyodonewsprwire.jp/release/202608134127",
      "topics": [
        {
          "theme": "4拠点の運転開始",
          "conclusion": "ヒューリックとの提携案件として開発してきた4つの系統用蓄電所（兵庫県姫路市・宮城県大崎市・佐賀県みやき町・大分県中津市）が運転を開始した。",
          "detail": "各施設は定格出力2MW・容量8MWhのリチウムイオン電池。ヒューリックとの提携では追加で6物件の開発も進行中で、同社は2029年までに全国100カ所以上の系統用蓄電所設置を目標に掲げている。"
        }
      ]
    },
    {
      "id": "n20260803_ecostyle",
      "companies": ["エコスタイル"],
      "image": "https://prcdn.freetls.fastly.net/release_image/12501/395/12501-395-2e520ff798c87ada2933284112c95303-1045x413.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-08-03",
      "genre": "entry",
      "title": "エコスタイル、低圧系統用蓄電所の開発事業を開始",
      "subtitle": "遊休地を6坪・1,500万円規模から活用する分散型モデルを全国6エリアで展開",
      "sourceName": "PR TIMES（株式会社エコスタイル）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000395.000012501.html",
      "topics": [
        {
          "theme": "事業概要",
          "conclusion": "2026年4月の制度改正で低圧系統用蓄電所が需給調整市場に参加可能になったことを受け、遊休地を活用した分散型蓄電インフラの開発事業を開始した。",
          "detail": "企画・設計から電力申請、施工、O&Mまでを一括提供するサービス。対象地域は東北・東京・中部・関西・中国・九州の各電力管内。約6坪・1,500万円規模からの参画が可能とする。"
        }
      ]
    },
    {
      "id": "n20260803_meti_subsidy_requirements",
      "companies": [],
      "image": "https://project.nikkeibp.co.jp/ms/atcl/19/news/00001/05984/0731METI01m.jpg?ver=1",
      "date": "2026-08-03",
      "genre": "policy",
      "title": "系統用蓄電池向け補助金、経産省が公募要件を追加",
      "subtitle": "「再エネ出力制御の抑制」「サプライチェーン強靭化」「地域共生」の3点を重点評価項目に追加",
      "sourceName": "日経BP（メガソーラービジネスplus）",
      "sourceUrl": "https://project.nikkeibp.co.jp/ms/atcl/19/news/00001/05984/?ST=msb",
      "topics": [
        {
          "theme": "追加要件の内容",
          "conclusion": "経産省が系統用蓄電池・導入支援事業の公募要件に3つの重点評価項目を追加した。",
          "detail": "①需給調整市場中心から卸電力市場でのアービトラージ（裁定取引）へ誘導し再エネ出力制御を抑制する計画を高評価、②経済安全保障推進法の供給確保計画認定を受けたメーカー製セル（OEM等の第三者委託製造は対象外）の採用を高評価、③騒音対策など地域共生に配慮した取組を高評価。これにより採択案件の蓄電容量が従来の4〜8倍程度に増加する可能性が示唆されている。"
        }
      ]
    },
    {
      "id": "n20260801_connection_cap",
      "companies": [],
      "date": "2026-08-01",
      "genre": "policy",
      "title": "系統用蓄電池の接続検討、事業者あたりの上限件数が8月1日から適用",
      "subtitle": "東京11件・関西12件・中部7件など、エリアごとに上限を設定し空押さえ的な大量申込みを抑制",
      "sourceName": "各一般送配電事業者プレスリリース（発表2026/7/24）",
      "sourceUrl": "https://www.tepco.co.jp/pg/consignment/workshop/information/renewable/adjustment/20260724_01.html",
      "topics": [
        {
          "theme": "制度の内容",
          "conclusion": "一般送配電事業者各社が、系統用蓄電池を含む発電等設備の接続検討申込みについて、一事業者あたりの同時維持件数の上限を設定し、2026年8月1日より運用を開始した。",
          "detail": "上限数はエリアごとに異なり、東京11件、関西12件、中部7件、北海道・中国5件など。7月31日までに受付完了済みの案件は経過措置の対象。背景には、一部事業者による短期間での大量申込み（100件超の例も）で受付・書類確認業務が停滞していたことがある。政策情報ページの次世代電力系統WGでの議論とも連動する制度。"
        }
      ]
    },
    {
      "id": "n20260724_geac_erex",
      "companies": ["グリーンエナジー&カンパニー", "イーレックス"],
      "image": "http://www.zaikei.co.jp/images/zaikei_og_image.jpg",
      "date": "2026-07-24",
      "genre": "epc",
      "title": "グリーンエナジー&カンパニー、イーレックスから系統用蓄電池を追加受注（3件目）",
      "subtitle": "京都府亀岡市の系統用蓄電池施設（1,999kW/8,000kWh）を受注、イーレックスとの連携は3件目",
      "sourceName": "財経新聞",
      "sourceUrl": "https://www.zaikei.co.jp/article/20260724/862568.html",
      "topics": [
        {
          "theme": "連携拡大の内容",
          "conclusion": "宮崎県（2025年9月）、東京電力管内（2026年1月）に続く3件目となる、イーレックスからの系統用蓄電池受注。",
          "detail": "8月7日には同案件の施工着手も発表されている（PR TIMES）。イーレックスは系統用蓄電池のアグリゲーション事業でグリーンエナジー&カンパニーとの協業を継続的に拡大している。"
        }
      ]
    },
    {
      "id": "n20260723_erex",
      "companies": ["イーレックス"],
      "date": "2026-07-23",
      "genre": "entry",
      "title": "イーレックス、系統用蓄電池の第3号案件に投資決定",
      "subtitle": "京都府亀岡市（関西電力管区）に2MW/8MWh規模、2027年度第1四半期の運転開始を予定",
      "sourceName": "イーレックス株式会社",
      "sourceUrl": "https://www.erex.co.jp/news/pressrelease/3567/",
      "topics": [
        {
          "theme": "投資決定の内容",
          "conclusion": "グリーンエナジー・プラスとの工事請負契約を締結し、関西電力管区（京都府亀岡市）に出力2MW・容量8MWh規模の系統用蓄電所を新設する。",
          "detail": "2025年9月の第1号案件（宮崎県串間市）、2026年1月の第2号案件（千葉県）に続く3件目。同社は小売電気事業で培ったトレーディングノウハウを生かし、卸電力・需給調整・容量市場の3市場での収益向上を図るとしている。"
        }
      ]
    },
    {
      "id": "n20260717_tess",
      "companies": ["テスホールディングス"],
      "date": "2026-07-17",
      "genre": "epc",
      "title": "テスホールディングス子会社、長野県小諸市で約60億円の蓄電所EPCを受注",
      "subtitle": "出力約43MW・容量約171MWhの大型案件、2028年3月納期",
      "sourceName": "テスホールディングス株式会社（適時開示）",
      "sourceUrl": "https://www.nikkei.com/markets/ir/irftp/data/tdnr/tdnetg3/20260717/g17nnx/140120260717595693.pdf",
      "topics": [
        {
          "theme": "受注概要",
          "conclusion": "子会社テス・エンジニアリングが、小諸蓄電所合同会社から長野県小諸市の系統用蓄電所EPC（設計・調達・施工）を約60億円で受注した。",
          "detail": "規模はPCS出力約43MW・蓄電容量約171MWhと大型案件。納期は2028年3月を予定。同社は過去にも複数の大型蓄電所EPCを受注しており、実績を積み上げている。"
        }
      ]
    },
    {
      "id": "n20260715_tokyogas_1gw",
      "companies": ["東京ガス"],
      "image": "https://www.tokyo-gas.co.jp/p31hg90000005vxb-img/tokyogas_logo.jpg",
      "date": "2026-07-15",
      "genre": "entry",
      "title": "東京ガス、系統用蓄電池事業の運用予定容量が1GWを突破",
      "subtitle": "本格参入から約2年で運用予定容量が1,076MWに到達、2030年代早期に200万kW目標",
      "sourceName": "東京ガス株式会社",
      "sourceUrl": "https://www.tokyo-gas.co.jp/news/press/20260715-01.html",
      "topics": [
        {
          "theme": "容量拡大の内容",
          "conclusion": "岡山県「美作蓄電所」（29MW）との最適運用サービス契約締結により、運用予定容量が累計1,076MWに到達した。",
          "detail": "自社開発・オフテイク契約・最適運用サービス「IGNITURE」の3手法を組み合わせて拡大しており、2030年代早期に200万kW（2GW）規模到達を目指す方針。"
        }
      ]
    },
    {
      "id": "n20260714_balancing_price_cap_cut",
      "companies": [],
      "image": "https://bessnews.jp/img/common/ogp.png",
      "date": "2026-07-14",
      "genre": "policy",
      "title": "需給調整市場の上限価格、9月1日から15円→10円へ引き下げへ",
      "subtitle": "資源エネルギー庁が電力安定供給WGで引き下げ案を提示、高値約定の多くを占める蓄電池の収益に影響",
      "sourceName": "bessnews（資源エネルギー庁「第4回電力安定供給ワーキンググループ」資料に基づく解説記事）",
      "sourceUrl": "https://bessnews.jp/market/beginner/4622601001009/",
      "topics": [
        {
          "theme": "引き下げ案の内容",
          "conclusion": "一次調整力・二次調整力①・複合商品の上限価格を、2026年3月の19.51円→15円に続き、9月1日の実需給分から15円→10円（ΔkW・30分）へ引き下げる案が示された。",
          "detail": "背景には、上限価格付近の高値約定が量では全体の約3.4%にすぎない一方、調達費用の約16.8%を占めており、その多くを蓄電池が入札していたという費用構造がある。記事執筆時点（2026年7月下旬）ではEPRXによる正式な取引規程改定の公表前で、案の段階。系統用蓄電池事業者は上限10円を基本ケース、更なる引き下げ（7.21円）をストレスケースとして収支を見直す必要があるとされる。需給調整市場約定結果ページ（Ⅲ）の最高落札価格の推移とあわせて要確認。"
        }
      ]
    },
    {
      "id": "n20260713_birdman_2gouki",
      "companies": ["Birdman"],
      "image": "http://www.zaikei.co.jp/images/zaikei_og_image.jpg",
      "date": "2026-07-13",
      "genre": "capital",
      "title": "Birdman、系統用蓄電池2号機を取得",
      "subtitle": "資産規模は前期純資産の3倍超に拡大",
      "sourceName": "財経新聞（Birdman適時開示ベース）",
      "sourceUrl": "https://www.zaikei.co.jp/article/20260713/860821.html",
      "topics": [
        {
          "theme": "取得の内容",
          "conclusion": "Birdmanが系統用蓄電池の2号機を取得し、同社の資産規模は前期純資産の3倍超に拡大した。",
          "detail": "7月4日に運用を開始した1号機（鳥取県境港市、1.9MW/8.1MWh）に続く案件で、同社の蓄電池事業拡大の一環とみられる。取得価格・所在地の詳細は一次情報（適時開示）の確認を推奨。"
        }
      ]
    },
    {
      "id": "n20260710_re100_birdman",
      "companies": ["Birdman"],
      "image": "https://enehub.jp/wp-content/uploads/2026/07/RE100_BESS.jpg",
      "date": "2026-07-10",
      "genre": "capital",
      "title": "RE100電力、Birdmanと系統用蓄電所のアグリゲーション契約を締結",
      "subtitle": "O&Mサービスと一体的に、市場動向を踏まえた最適な充放電制御を提供",
      "sourceName": "エネハブ",
      "sourceUrl": "https://enehub.jp/news/re100%E9%9B%BB%E5%8A%9B_birdman%E3%81%A8bess_%E9%9B%BB%E5%8A%9B%E9%81%8B%E7%94%A8%E5%A5%91%E7%B4%84%E7%B7%A0%E7%B5%90/",
      "topics": [
        {
          "theme": "契約の内容",
          "conclusion": "RE100電力がBirdmanの系統用蓄電所についてアグリゲーション運用の委託契約を締結し、O&Mサービスと一体的に提供する体制を構築した。",
          "detail": "電力市場の動向や設備の稼働状況を踏まえた最適な充放電制御を行うことで、Birdman側の収益最大化を支援する狙いとみられる。正確な契約締結日は情報元での確認を推奨（2026年7月中旬頃の報道）。"
        }
      ]
    },
    {
      "id": "n20260704_birdman_sakaiminato",
      "companies": ["Birdman"],
      "date": "2026-07-04",
      "genre": "operation",
      "title": "Birdman、鳥取県境港市の系統用蓄電池設備が完工・運用開始",
      "subtitle": "同社初の系統用蓄電所（1.9MW/8.1MWh）、ピークシフト型で稼働",
      "sourceName": "みんかぶ／BigGoファイナンス（TDnet情報ベース）",
      "sourceUrl": "https://s.minkabu.jp/news/4560919",
      "topics": [
        {
          "theme": "運用開始の内容",
          "conclusion": "Birdmanにとって初となる系統用蓄電所（鳥取県境港市、出力1.9MW・容量8.1MWh）が完工し、7月4日より運用を開始した。",
          "detail": "当面はピークシフト型での運用とし、その後、需給調整市場「一次調整力」市場への参入を目指す。同社は2027年6月期に約2.8億円の売上を見込むとしている。"
        }
      ]
    },
    {
      "id": "n20260703_tokyufudosan_iizuka",
      "companies": ["東急不動産"],
      "image": "https://www.kankyo-business.jp/uploads/2026/07/07/c6JAQ4XiPx66XiBHjM0TldwmTsrHmw08yRHl9GTw.webp",
      "date": "2026-07-03",
      "genre": "epc",
      "title": "東急不動産など3社、福岡県飯塚市で系統用蓄電池設備が着工",
      "subtitle": "「飯塚勢田蓄電所合同会社」を設立、20MW/82MWhの設備が経産省補助金を活用し着工",
      "sourceName": "環境ビジネスオンライン",
      "sourceUrl": "https://www.kankyo-business.jp/news/b3270277-80eb-4baf-9621-ecc1b4ace6bf",
      "topics": [
        {
          "theme": "着工の内容",
          "conclusion": "東急不動産・IBeeT・Akaysha Energy Japanの3社が「飯塚勢田蓄電所合同会社」を設立し、出力20MW・容量82MWhの系統用蓄電池設備が着工した。",
          "detail": "経済産業省の系統用蓄電池等導入支援事業費補助を活用。運転開始は2027年度以降を予定。東急不動産が3月に出資参画したコンソーシアム「合同会社リブラ」とは別の関連事業。"
        }
      ]
    },
    {
      "id": "n20260616_ja_mitsui_kandenchi_fund",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/118220/10/118220-10-a9967d06862344d37df02b3b4f83d99c-419x357.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-06-16",
      "genre": "capital",
      "title": "JA三井リース、蓄電所ファンド「カン-denchiファンド」に参画",
      "subtitle": "関西電力・きんでん・三菱UFJ銀行系と組成した65億円ファンドに出資、約25万kW規模の蓄電所群が投資対象",
      "sourceName": "JA三井リース株式会社",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000010.000118220.html",
      "topics": [
        {
          "theme": "ファンド出資の内容",
          "conclusion": "JA三井リースが有限責任組合員として「カン-denchiファンド」（総額65億円）に参画した。同ファンドは関西電力・きんでん・三菱UFJ銀行系が組成し、約25万kW規模の系統用蓄電所群を投資対象とする。",
          "detail": "運用期間は26年。JA三井リースは札幌・水戸・浜松での蓄電所投資実績に続く取り組みとして、系統用蓄電池分野への関与を広げている。"
        }
      ]
    },
    {
      "id": "n20260611_osakagas_sukagawa",
      "companies": ["大阪ガス"],
      "image": "https://www.osakagas.co.jp/files/img/common/LogoOGDG.png",
      "date": "2026-06-11",
      "genre": "entry",
      "title": "大阪ガス、JA三井リースグループと福島県須賀川市で系統用蓄電池の開発に着手",
      "subtitle": "出力22MW・容量95MWh、両社初の系統用蓄電池事業への共同出資案件",
      "sourceName": "大阪ガス株式会社",
      "sourceUrl": "https://www.osakagas.co.jp/company/press/pr2026/1823595_60967.html",
      "topics": [
        {
          "theme": "開発着手の内容",
          "conclusion": "JA三井リース・JA三井エナジーソリューションズと大阪ガスが共同出資する須賀川蓄電所合同会社を通じ、福島県須賀川市の系統用蓄電池「須賀川蓄電所」の開発に着手した。",
          "detail": "定格出力22MW・容量95MWh。JA三井リースグループが事業運営・資金管理を担い、大阪ガスは電力トレーディングの知見を生かし卸電力・需給調整・容量市場の3市場で取引を行う。Daigasグループは系統用・再エネ併設型合わせて2030年度までに蓄電池運用規模1,000MWを目指す。"
        }
      ]
    },
    {
      "id": "n20260604_geac_plus_kyoto_soden",
      "companies": ["グリーンエナジー&カンパニー"],
      "image": "http://www.zaikei.co.jp/images/zaikei_og_image.jpg",
      "date": "2026-06-04",
      "genre": "epc",
      "title": "グリーンエナジー・プラス、京都府内で系統用蓄電池2件を受注",
      "subtitle": "ソーデン（エスリードグループ）向けに各1,999kW/8,146kWh、合計3,998kWの蓄電所を受注",
      "sourceName": "財経新聞",
      "sourceUrl": "https://www.zaikei.co.jp/article/20260604/855689.html",
      "topics": [
        {
          "theme": "受注拡大の内容",
          "conclusion": "グリーンエナジー&カンパニー子会社のグリーンエナジー・プラスが、ソーデン（エスリードグループ）から京都府内の系統用蓄電池施設2件（各出力1,999kW・容量8,146kWh、合計3,998kW）を受注した。",
          "detail": "系統用蓄電池領域への集中投資戦略の一環として案件を積み上げている。脱炭素進展と需給調整市場拡大を背景に受注環境は堅調と説明。業績への影響は軽微としつつ金融機関・地域企業との連携拡大を目指す。"
        }
      ]
    },
    {
      "id": "n20260602_battery_industry_strategy",
      "companies": [],
      "image": "https://project.nikkeibp.co.jp/ms/atcl/19/news/00001/05867/0610METI02m.jpg?ver=1",
      "date": "2026-06-02",
      "genre": "policy",
      "title": "経産省、「蓄電池産業戦略」を「蓄電池・電源産業戦略」に改定",
      "subtitle": "国内製造基盤150GWh/年の達成時期を2030年代半ばに後ろ倒し、10年で関連売上高3倍を目標",
      "sourceName": "日経BP（メガソーラービジネスplus）",
      "sourceUrl": "https://project.nikkeibp.co.jp/ms/atcl/19/news/00001/05867/?ST=msb",
      "topics": [
        {
          "theme": "戦略改定の内容",
          "conclusion": "2022年8月策定の「蓄電池産業戦略」を改定し、「蓄電池・電源産業戦略」として国内製造基盤・グローバル展開・次世代電池の3目標を再設定した。",
          "detail": "国内製造基盤150GWh/年の達成時期は「遅くとも2030年まで」から「2030年代半ば」へ後ろ倒し（EV市場の伸び鈍化が背景）。日本企業の蓄電池関連売上高を10年で3倍に成長させる目標や、全固体電池の2030年頃の本格実用化目標も掲げる。AI向けデータセンター等、多様化する蓄電池需要への対応強化も論点。系統用蓄電池事業に直接言及する内容ではないが、国内蓄電池産業全体の政策方向性として関連。"
        }
      ]
    },
    {
      "id": "n20260601_mec_chikuzen",
      "companies": ["三菱地所", "伊藤忠商事"],
      "image": "https://www.mec.co.jp/ogimage.png",
      "date": "2026-06-01",
      "genre": "entry",
      "title": "三菱地所、福岡県筑前町で67MW・230MWhの系統用蓄電所建設に着手",
      "subtitle": "伊藤忠商事・東京センチュリーと共同、2028年1月の運転開始を予定",
      "sourceName": "三菱地所株式会社",
      "sourceUrl": "https://www.mec.co.jp/news/detail/2026/06/01_mec260601_battery",
      "topics": [
        {
          "theme": "建設着手の内容",
          "conclusion": "三菱地所が伊藤忠商事・東京センチュリーと連携し、福岡県朝倉郡筑前町赤坂で定格出力67MW・容量230.1MWhの系統用蓄電所の建設に着手した。",
          "detail": "2028年1月の運転開始を予定。経済産業省の補助金採択も受けている。三菱地所は2024年から系統用蓄電所事業に取り組み、日本初の系統用蓄電所ファンド「東京都蓄電所投資事業有限責任組合」への出資や北海道千歳市案件にも参画している。"
        }
      ]
    },
    {
      "id": "n20260601_mitsuuroko_kitahiroshima_34",
      "companies": ["ミツウロコグリーンエネルギー"],
      "image": "https://xn--q9ji3c6d676qnnlo0fgmgrr6k.com/wp-content/themes/office-n/img/icon/ogp.png",
      "date": "2026-06-01",
      "genre": "operation",
      "title": "ミツウロコグリーンエネルギー、北広島蓄電池3・4号機が運転開始",
      "subtitle": "北海道北広島市のグループ会社敷地内で3・4号機が稼働、系統安定化にIPoCCで寄与",
      "sourceName": "みんなの広報宣伝部",
      "sourceUrl": "https://xn--q9ji3c6d676qnnlo0fgmgrr6k.com/2026/06/05/news-22626/",
      "topics": [
        {
          "theme": "運転開始の内容",
          "conclusion": "ミツウロコグリーンエネルギーの北広島蓄電池3・4号機（北海道北広島市、グループ会社敷地内）が6月1日に運転を開始した。",
          "detail": "経済産業省「系統用蓄電池等導入支援事業」の採択案件。同社独自の需給調整プラットフォーム「IPoCC」を活用し系統安定化に寄与する。"
        }
      ]
    },
    {
      "id": "n20260531_geac_kurashiki",
      "companies": ["グリーンエナジー&カンパニー"],
      "image": "http://www.zaikei.co.jp/images/zaikei_og_image.jpg",
      "date": "2026-05-31",
      "genre": "epc",
      "title": "グリーンエナジー&カンパニー、岡山県倉敷市で系統用蓄電池システム工事を受注",
      "subtitle": "2029年4月期までに累計1GWhの系統用蓄電所開発を目指す事業拡大の一環",
      "sourceName": "財経新聞",
      "sourceUrl": "https://www.zaikei.co.jp/article/20260531/855215.html",
      "topics": [
        {
          "theme": "受注の内容",
          "conclusion": "グリーンエナジー&カンパニーが岡山県倉敷市の系統用蓄電池システム工事を受注した。",
          "detail": "同社は2029年4月期までに累計1,000MWh（1GWh）の系統用蓄電所開発を目指しており、最大出力500MW・容量2GWh、6年間で総事業費910億円を投じる計画。2026年7月時点で100拠点超が新規開発中。"
        }
      ]
    },
    {
      "id": "n20260529_itcenex_hiji",
      "companies": [],
      "image": "https://www.itcenex.com/ja/common/images/enex_ogp2.png",
      "date": "2026-05-29",
      "genre": "capital",
      "title": "伊藤忠エネクス、大分県日出町の系統用蓄電池事業に出資参画",
      "subtitle": "国内4社が出資する合同会社Altairを通じ51MW/204MWhの事業に参画、出資比率14.5%（8億円）",
      "sourceName": "伊藤忠エネクス株式会社",
      "sourceUrl": "https://www.itcenex.com/ja/news/2026/20260529.html",
      "topics": [
        {
          "theme": "出資参画の内容",
          "conclusion": "伊藤忠エネクスが、国内4社が出資する合同会社Altairを通じ、大分県日出町の系統用蓄電池事業（出力51MW・容量204MWh）に出資参画した。出資額は8億円（出資比率14.5%）。",
          "detail": "あおぞら銀行がアレンジするノンリコース・プロジェクトファイナンスを組成。運転開始は2028年9月を予定。"
        }
      ]
    },
    {
      "id": "n20260511_byd_haohan",
      "companies": [],
      "image": "https://article-image-ix.nikkei.com/https%3A%2F%2Fimgix-proxy.n8s.jp%2FDSXZQO2996472011052026000000-1.jpg?auto=compress&bg=FFFF&crop=focalpoint&fit=crop&fm=jpg&h=630&w=1200&s=57520a8403c372e9f3197e9fb993234b",
      "date": "2026-05-11",
      "genre": "entry",
      "title": "BYD、高エネルギー密度の新型系統用蓄電池「Haohan」を日本投入",
      "subtitle": "設置スペースを従来品比で半分に抑えられる新型コンテナ型蓄電池を日本市場に投入、受注から半年以内の納品を実現",
      "sourceName": "日本経済新聞",
      "sourceUrl": "https://www.nikkei.com/article/DGXZQOUC288KP0Y6A420C2000000/",
      "topics": [
        {
          "theme": "高エネルギー密度コンテナ型蓄電池の投入",
          "conclusion": "BYD日本法人が、エネルギー密度を高め設置面積を半減できる系統用蓄電池「Haohan（ハオハン）」を日本市場向けに販売開始した。",
          "detail": "浙江省の自社工場から輸出する体制で、受注から半年以内の納品を可能にした。設置用地確保が課題となりやすい国内の系統用蓄電所開発事業者にとって用地制約の緩和につながるとされる。"
        }
      ]
    },
    {
      "id": "n20260511_mitsuuroko_tahara",
      "companies": ["ミツウロコグリーンエネルギー"],
      "image": "https://xn--q9ji3c6d676qnnlo0fgmgrr6k.com/wp-content/themes/office-n/img/icon/ogp.png",
      "date": "2026-05-11",
      "genre": "operation",
      "title": "ミツウロコグリーンエネルギー、田原蓄電所が一次調整力市場へ新規参入",
      "subtitle": "愛知県田原市の蓄電所（1,500kW/6,000kWh）が5月8日に一次調整力（オフライン）市場へ参入",
      "sourceName": "みんなの広報宣伝部",
      "sourceUrl": "https://xn--q9ji3c6d676qnnlo0fgmgrr6k.com/2026/05/11/news-20275/",
      "topics": [
        {
          "theme": "市場参入拡大の内容",
          "conclusion": "ミツウロコグリーンエネルギーの田原蓄電所（愛知県田原市）が、従来の三次調整力に加えて一次調整力（オフライン）市場にも参入した。",
          "detail": "同社独自の需給調整プラットフォーム「IPoCC（電力制御統合セントラル）」を活用。今後は他の保有蓄電所や二次調整力市場への展開も予定しているという。"
        }
      ]
    },
    {
      "id": "n20260507_mizuho_biwako_investment",
      "companies": ["みずほリース"],
      "image": "https://prcdn.freetls.fastly.net/release_image/85927/141/85927-141-669232fd1033502613a0f76b7f6ee8a8-1098x376.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-05-07",
      "genre": "capital",
      "title": "みずほリース（ML Power）、森トラスト「琵琶湖蓄電所プロジェクト」に出資参画",
      "subtitle": "4月末に出資実行、森トラスト初の系統用蓄電池事業を資金面から支援",
      "sourceName": "みずほリース株式会社",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000141.000085927.html",
      "topics": [
        {
          "theme": "出資参画の内容",
          "conclusion": "みずほリース子会社エムエル・パワーが、森トラストが手がける「琵琶湖蓄電所プロジェクト」（滋賀県守山市）に出資参画した。",
          "detail": "出資は4月末に実行済み。ML Powerは他の系統用蓄電池案件（武雄蓄電所等）にも出資実績を持ち、森トラストにとっては系統用蓄電池事業への初参入案件となる。"
        }
      ]
    },
    {
      "id": "n20260428_ricoh_lease_nihon_chikudenchi_49oku",
      "companies": ["リコーリース", "日本蓄電池"],
      "image": "https://xn--q9ji3c6d676qnnlo0fgmgrr6k.com/wp-content/themes/office-n/img/icon/ogp.png",
      "date": "2026-04-28",
      "genre": "capital",
      "title": "リコーリース、日本蓄電池の系統用蓄電池14件に49億円のPF融資枠",
      "subtitle": "全国14カ所の高圧系統用蓄電池を対象にノンリコース型プロジェクトファイナンスを実行",
      "sourceName": "みんなの広報宣伝部",
      "sourceUrl": "https://xn--q9ji3c6d676qnnlo0fgmgrr6k.com/2026/04/28/news-19662/",
      "topics": [
        {
          "theme": "PF融資の内容",
          "conclusion": "日本蓄電池がリコーリースとの間で、極度信用枠49億円のプロジェクトファイナンス契約を締結した。全国14カ所の高圧系統用蓄電池が対象。",
          "detail": "アセットマネジメントはecoプロパティーズが受託。自己資金による開発からポートフォリオ型の資金循環モデルへの転換を図る取り組み。"
        }
      ]
    },
    {
      "id": "n20260428_blueskyenergy_makinohara",
      "companies": ["ブルースカイエナジー"],
      "image": "https://kyodonewsprwire.jp/prwfile/release/M109010/202604288295/_prw_PI1fl_4NYsS3m5.gif",
      "date": "2026-04-28",
      "genre": "operation",
      "title": "ブルースカイエナジー、牧之原蓄電所が需給調整市場へ参入",
      "subtitle": "静岡県牧之原市の蓄電所（2MW/8MWh）が運転開始からわずか36日で市場参入、国内最速級",
      "sourceName": "共同通信PRワイヤー",
      "sourceUrl": "https://kyodonewsprwire.jp/release/202604288295",
      "topics": [
        {
          "theme": "市場参入の内容",
          "conclusion": "3月23日に運転を開始した牧之原蓄電所（静岡県牧之原市、2MW/8MWh）が、4月28日に需給調整市場へ参入した。運転開始からわずか36日というスピード。",
          "detail": "アグリゲーターはユーラスエナジーホールディングス。卸電力・需給調整・容量の3市場を運用する方針。ブルースカイエナジーは2029年までに全国100拠点の稼働を計画している。"
        }
      ]
    },
    {
      "id": "n20260423_hokuriku_mizuho_funahashi",
      "companies": ["みずほリース"],
      "image": "https://www.nikkei.com/.resources/k-components/rectangle.rev-d54ea30.png",
      "date": "2026-04-23",
      "genre": "entry",
      "title": "みずほリース系、北陸電力と系統用蓄電池事業に参入",
      "subtitle": "富山県舟橋村に出力1,990kW/容量8,010kWhの蓄電所を新設、北陸電力初の系統用蓄電池事業",
      "sourceName": "日本経済新聞",
      "sourceUrl": "https://www.nikkei.com/article/DGKKZO95849550T20C26A4LB0000/",
      "topics": [
        {
          "theme": "新会社設立の内容",
          "conclusion": "北陸電力とみずほリース子会社エムエル・パワーが「舟橋蓄電所合同会社」を設立し、富山県舟橋村に系統用蓄電池事業を新設する。北陸電力にとって初の系統用蓄電池事業。",
          "detail": "出力1,990kW・容量8,010kWh。2027年4月の運用開始を予定。"
        }
      ]
    },
    {
      "id": "n20260416_tokyogas_aomori",
      "companies": ["東京ガス"],
      "image": "https://www.tokyo-gas.co.jp/p31hg90000005vxb-img/tokyogas_logo.jpg",
      "date": "2026-04-16",
      "genre": "entry",
      "title": "東京ガス、青森県2カ所の系統用蓄電所で最適運用サービス契約を締結、事業目標を200万kWに引き上げ",
      "subtitle": "八戸（9.9万kW）・十和田（5万kW）と契約、本格参入2年で累計95.5万kWに到達し2030年度目標達成が視野に",
      "sourceName": "東京ガス株式会社",
      "sourceUrl": "https://www.tokyo-gas.co.jp/news/press/20260416-01.html",
      "topics": [
        {
          "theme": "契約締結と目標見直しの内容",
          "conclusion": "青森県八戸市（9.9万kW）・十和田市（5万kW）の系統用蓄電所と最適運用サービス契約を締結し、本格参入から2年で累計運用予定容量が95.5万kWに到達した。",
          "detail": "従来目標の2030年度100万kW達成が視野に入ったことを受け、事業目標を2030年代前半に200万kW規模へ上方修正した。両施設は2029年度中の商業運転開始を予定。"
        }
      ]
    },
    {
      "id": "n20260413_aesc_nextes",
      "companies": [],
      "image": "https://mma.prnewswire.com/media/2954552/photo.jpg?p=facebook",
      "date": "2026-04-13",
      "genre": "capital",
      "title": "AESCとNEXTES、1.5GWhの電池セル供給で戦略的提携　2026年国内最大級",
      "subtitle": "AESCが系統用蓄電池向けにNEXTES（旧NExT-e Solutions）へ3年間で1.5GWhの電池セルを供給する契約を締結、2026年の国内ESSセル調達案件として最大規模",
      "sourceName": "AESC（PR Newswire）",
      "sourceUrl": "https://www.prnewswire.com/apac/news-releases/aesc-and-nextes-sign-1-5-gwh-strategic-supply-agreement-marking-japans-largest-energy-storage-cell-order-of-2026--302740288.html",
      "topics": [
        {
          "theme": "系統用蓄電池セルの大型供給契約",
          "conclusion": "AESCが2026年から3年間でNEXTESにエネルギー貯蔵用セル1.5GWhを供給する契約を締結。単一契約として2026年の国内最大級のESSセル受注となる。",
          "detail": "供給するセルは300Ah・500Ah・700Ah級で、JIS・IEC・ULの各認証を取得。NEXTESは最長20年の容量保証を付与する。NEXTESは2008年設立の企業で、EV用電池の再利用・系統用蓄電への転用を手がける。2026年4月1日付で社名を「NExT-e Solutions」から「NEXTES」に変更したばかりだった。"
        }
      ]
    },
    {
      "id": "n20260408_tokyu_battery",
      "companies": ["東急株式会社"],
      "image": "https://www.tokyu.co.jp/company/news/img/20260408_chikudensho_t1.jpg",
      "date": "2026-04-08",
      "genre": "entry",
      "title": "東急株式会社グループ、系統用蓄電所事業を推進（東京都支援事業に2年連続採択）",
      "subtitle": "総開発規模46MW/184MWh、投資総額140億円規模で2027年度までに稼働開始",
      "sourceName": "東急株式会社",
      "sourceUrl": "https://www.tokyu.co.jp/company/news/detail/60796.html",
      "topics": [
        {
          "theme": "事業推進の内容",
          "conclusion": "東急株式会社グループが東京都の系統用大規模蓄電池導入支援事業に2年連続で採択され、総開発規模46MW／184MWhの系統用蓄電所事業を推進する。",
          "detail": "投資総額は140億円規模。2027年度までにすべての系統用蓄電所が稼働開始予定。東急が建設を担い、東急パワーサプライが運用を担当する。"
        }
      ]
    },
    {
      "id": "n20260407_erex_kushima_operation",
      "companies": ["イーレックス"],
      "date": "2026-04-07",
      "genre": "operation",
      "title": "イーレックス、系統用蓄電池第1号案件が商業運転開始",
      "subtitle": "宮崎県串間市に出力2MW/容量8MWhの蓄電所が稼働、同社初の系統用蓄電池案件",
      "sourceName": "イーレックス株式会社（適時開示）",
      "sourceUrl": "https://www.erex.co.jp/news/pressrelease/3150/",
      "topics": [
        {
          "theme": "運転開始の内容",
          "conclusion": "イーレックスにとって初となる系統用蓄電池案件（宮崎県串間市、出力2MW・容量8MWh）が、2026年4月7日に商業運転を開始した。",
          "detail": "需給調整市場・容量市場・卸電力市場の3市場を横断する収益機会の創出が目的。EPCはグリーンエナジー・プラスが担当した。"
        }
      ]
    },
    {
      "id": "n20260402_mori_trust_biwako",
      "companies": [],
      "image": "https://www.mori-trust.co.jp/assets/media/960ae95be413a5ee6a18e3948e2b8a76-scaled.jpg",
      "date": "2026-04-02",
      "genre": "entry",
      "title": "森トラスト、系統用蓄電池事業に初参入「琵琶湖蓄電所プロジェクト」始動",
      "subtitle": "滋賀県守山市に出力8.7MW/容量19.7MWhの蓄電所を開発、2027年後半に運転開始予定",
      "sourceName": "森トラスト株式会社",
      "sourceUrl": "https://www.mori-trust.co.jp/news/2026/20260402/",
      "topics": [
        {
          "theme": "新規参入の内容",
          "conclusion": "森トラストが系統用蓄電池事業へ本格参入し、滋賀県守山市で「琵琶湖蓄電所プロジェクト」（出力8.7MW・容量19.7MWh）を始動した。",
          "detail": "PowerX製リチウムイオン電池を採用。2026年夏の着工を予定。これまでのTeraWatt Technology・PowerXへの出資に続く、事業運営フェーズへの移行となる。みずほリース（ML Power）が4月末に出資参画した。"
        }
      ]
    },
    {
      "id": "n20260331_renova_kikugawa",
      "companies": ["レノバ"],
      "image": "https://article-image-ix.nikkei.com/https%3A%2F%2Fimgix-proxy.n8s.jp%2FDSXZQO2830062031032026000000-2.jpg?auto=compress&bg=FFFF&crop=focalpoint&fit=crop&fm=jpg&h=630&w=1200&s=f5ef248de53fd93db2ebbae62d996360",
      "date": "2026-03-31",
      "genre": "entry",
      "title": "レノバ、静岡県菊川市で国内最大級の系統用蓄電所を開発",
      "subtitle": "出力9万kW（将来90万kWまで拡大想定）、SBI新生銀行のPFで約60億円を調達し2028年度稼働へ",
      "sourceName": "日本経済新聞",
      "sourceUrl": "https://www.nikkei.com/article/DGXZQOUC317OF0R30C26A3000000/",
      "topics": [
        {
          "theme": "開発とファイナンスの内容",
          "conclusion": "レノバが静岡県菊川市で出力9万kW（将来的に90万kWまで拡大想定）の国内最大級となる系統用蓄電所を開発する。",
          "detail": "SBI新生銀行のアレンジによるプロジェクトファイナンスで約60億円を調達。NECキャピタルソリューション系・SMFLみらいパートナーズが共同出資し、レノバは当初40%出資（最大80%まで引き上げ可能）。2028年度の稼働を予定。"
        }
      ]
    },
    {
      "id": "n20260326_tokyufudosan_libra",
      "companies": ["東急不動産", "芙蓉総合リース"],
      "image": "https://prcdn.freetls.fastly.net/release_image/6953/684/6953-684-c89923ad73b8795cf32450e5ba6cbe0d-407x71.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-03-26",
      "genre": "capital",
      "title": "東急不動産グループと国内大手7社、300億円規模の系統用蓄電池コンソーシアムを組成",
      "subtitle": "特別高圧・全国6物件・174MWを2027年度より順次運転開始",
      "sourceName": "PR TIMES（東急不動産株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000684.000006953.html",
      "topics": [
        {
          "theme": "コンソーシアム組成の内容",
          "conclusion": "東急不動産グループが芙蓉総合リース等国内大手7社と共同で「合同会社リブラ」を組成し、総事業費約300億円・出力約174MWの系統用蓄電所6物件を推進する。",
          "detail": "特別高圧、全国6物件。2027年度以降、順次運転開始予定。8社共同のコンソーシアムとして日本国内でも大型の部類に入る取り組み。"
        }
      ]
    },
    {
      "id": "n20260324_sungrow_blueskyenergy",
      "companies": ["ブルースカイエナジー"],
      "image": "https://kyodonewsprwire.jp/prwfile/release/M109010/202603246199/_prw_PI2fl_n4uimkC9.gif",
      "date": "2026-03-24",
      "genre": "capital",
      "title": "サングロウジャパン、ブルースカイエナジーと系統用蓄電システム調達で基本合意",
      "subtitle": "ブルースカイエナジーが全国100カ所で計画する系統用蓄電所開発向けに、サングロウ製蓄電システムの調達で基本合意書を締結",
      "sourceName": "共同通信PRワイヤー（ブルースカイエナジー）",
      "sourceUrl": "https://kyodonewsprwire.jp/release/202603246199",
      "topics": [
        {
          "theme": "系統用蓄電システムの調達基本合意",
          "conclusion": "ブルースカイエナジーが全国100カ所で計画する系統用蓄電所開発において、サングロウジャパン製の蓄電システムを調達する方向で基本合意した。",
          "detail": "本合意は購入・供給に関する意向確認であり、具体的な契約条件は今後の個別契約で決定するとしている。ブルースカイエナジーは2029年までに全国100カ所超の蓄電所稼働を目指す。"
        }
      ]
    },
    {
      "id": "n20260319_ja_mitsui_powerx_tsu",
      "companies": ["パワーエックス"],
      "image": "https://power-x.jp/ja/intl/newsroom/2026-03-19/cover",
      "date": "2026-03-19",
      "genre": "operation",
      "title": "JA三井リース×PowerX、三重県津市の蓄電所が運転開始",
      "subtitle": "出力1.99MW/容量7.4MWhの蓄電所が需給調整市場（一次調整力）へ参入、中部エリア3拠点計画の第1弾",
      "sourceName": "PowerX Newsroom",
      "sourceUrl": "https://power-x.jp/ja/intl/newsroom/2026-03-19",
      "topics": [
        {
          "theme": "運転開始の内容",
          "conclusion": "三重県津市芸濃町荻野の蓄電所（出力1.99MW・容量7.4MWh）が運転を開始した。",
          "detail": "PowerXがMegaPack機器供給・アグリゲーションを担当し、設備はJA三井リース側のJMES BESS ONE社が保有する。愛知・静岡でも追加2拠点が2026年春に稼働予定で、中部エリア3拠点計画の第1弾となる。"
        }
      ]
    },
    {
      "id": "n20260319_rs_asset_hulic_fuyo_itochu",
      "companies": ["芙蓉総合リース", "伊藤忠商事"],
      "image": "https://prcdn.freetls.fastly.net/release_image/154894/11/154894-11-e39286a6e47be6b70709ca9dc12a4772-563x286.png?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-03-19",
      "genre": "capital",
      "title": "RSアセットアドバイザーズ、ヒューリック・芙蓉総合リース・伊藤忠商事と系統用蓄電池を共同開発",
      "subtitle": "高圧蓄電所5件・合計40MWhを共同出資、2028年3月までの完工を目指す",
      "sourceName": "RSアセットアドバイザーズ株式会社",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000011.000154894.html",
      "topics": [
        {
          "theme": "4社共同開発の内容",
          "conclusion": "RSアセットアドバイザーズがヒューリック・芙蓉総合リース・伊藤忠商事と共同で、高圧系統用蓄電所5件（合計40MWh）を全国で開発する。",
          "detail": "RSアセットが開発・アセットマネジメントを担当し、伊藤忠商事が蓄電システム供給と稼働後のアグリゲーションを担当する。2028年3月までの完工を目指す。"
        }
      ]
    },
    {
      "id": "n20260317_catl_volt",
      "companies": [],
      "image": "https://prcdn.freetls.fastly.net/release_image/175252/6/175252-6-ce6bdd17da0d11bf412e42abce6e49d8-1477x1108.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-03-17",
      "genre": "capital",
      "title": "CATL、VOLT販売と2GWhの蓄電池供給契約を締結",
      "subtitle": "CATLの国内正規販売代理店VOLT販売が、リチウムイオン電池価格上昇を見据えた長期・安定供給と価格安定化を目的に2GWh規模の新規供給契約を締結",
      "sourceName": "PR TIMES（VOLT販売株式会社）",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000006.000175252.html",
      "topics": [
        {
          "theme": "系統用蓄電池セルの長期安定調達",
          "conclusion": "VOLT販売がCATLと2GWh規模の新規供給契約を結び、国内の系統用蓄電池案件向けにセルの長期・安定供給と価格安定化を図る。",
          "detail": "VOLT販売は2025年8月にもダイヘン向け等でCATL電池の供給契約を締結しており、今回はそれに続く追加契約。再エネの変動吸収や脱炭素目標達成に向けた蓄電池需要拡大を背景とする。"
        }
      ]
    },
    {
      "id": "n20260303_nishimu_marubeni_powerx",
      "companies": ["パワーエックス"],
      "image": "https://ferret-one.akamaized.net/images/66a71d0b5406e70403ff6a71/large.png?utime=1722227979",
      "date": "2026-03-03",
      "genre": "entry",
      "title": "ニシム電子工業・丸紅新電力・パワーエックス、系統用蓄電池パッケージ「Mega Power 2500」の提供を開始",
      "subtitle": "太陽光併設型・系統用蓄電池向けパッケージ商品を3社共同で提供開始、JC-STAR認証取得済み",
      "sourceName": "ニシム電子工業株式会社",
      "sourceUrl": "https://www.nishimu.co.jp/news_top/20260303",
      "topics": [
        {
          "theme": "パッケージ提供の内容",
          "conclusion": "ニシム電子工業・丸紅新電力・パワーエックスの3社が、系統用蓄電池向けパッケージ商品「Mega Power 2500」の提供を共同で開始した。",
          "detail": "丸紅新電力が運営する実証拠点「耳根川蓄電所」での1年超の安定稼働実績を踏まえた展開。JC-STAR認証取得済みで、国内製造・保守体制を訴求する。"
        }
      ]
    },
    {
      "id": "n20260302_kepco_gates",
      "companies": ["関西電力"],
      "image": "https://gatestokyo.co.jp/wp-content/uploads/2026/06/site-image.jpg",
      "date": "2026-03-02",
      "genre": "capital",
      "title": "関西電力、GATESと系統用蓄電池事業で業務提携基本契約を締結",
      "subtitle": "事業用地探索からスキーム構築まで協業、関電は2030年代初頭に国内最大級の100万kW規模開発を目指す",
      "sourceName": "GATES株式会社",
      "sourceUrl": "https://gatestokyo.co.jp/news/%E9%96%A2%E8%A5%BF%E9%9B%BB%E5%8A%9B%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE/",
      "topics": [
        {
          "theme": "業務提携の内容",
          "conclusion": "関西電力とGATESが、系統用蓄電池事業に関する非独占的な業務提携基本合意書（MOU）を締結した。",
          "detail": "GATESの用地取得・権利調整ノウハウと関西電力のエネルギー事業ノウハウを組み合わせ、候補地探索から技術・法務・事業性評価までを共同で実施する。関西電力は2030年代初頭に国内最大級となる100万kW規模の系統用蓄電池開発を目指す方針。"
        }
      ]
    },
    {
      "id": "n20260302_ntt_anode_hakodate",
      "companies": ["NTTアノードエナジー"],
      "image": "https://prcdn.freetls.fastly.net/release_image/111866/66/111866-66-851ac98bd675580ce1f7a82537666365-3900x2921.jpg?format=jpeg&auto=webp&fit=bounds&width=2400&height=1260",
      "date": "2026-03-02",
      "genre": "operation",
      "title": "NTTアノードエナジー、北海道函館蓄電所が商業運転開始",
      "subtitle": "出力1,999kW/容量8,226kWhのリチウムイオン蓄電所が2026年2月に商業運転を開始、稼働拠点は8カ所に拡大",
      "sourceName": "NTTアノードエナジー",
      "sourceUrl": "https://prtimes.jp/main/html/rd/p/000000066.000111866.html",
      "topics": [
        {
          "theme": "稼働開始の内容",
          "conclusion": "NTTアノードエナジーの系統用蓄電所が北海道函館市に開設され、2026年2月に商業運転を開始した。稼働拠点は8カ所に拡大した。",
          "detail": "出力1,999kW・容量8,226kWhのリチウムイオン蓄電池。同社は2028年度までに国内20カ所超への拡大を計画し、100億円超を投資する方針。"
        }
      ]
    },
    {
      "id": "n20260225_byd_itochu_10x",
      "companies": ["伊藤忠商事"],
      "image": "https://article-image-ix.nikkei.com/https%3A%2F%2Fimgix-proxy.n8s.jp%2FDSXZQO2600675009022026000000-1.jpg?auto=compress&bg=FFFF&crop=focalpoint&fit=crop&fm=jpg&fp-x=0.51&fp-y=0.2&h=630&w=1200&s=3b8c61b412b1ef8b135ee493d2c408a8",
      "date": "2026-02-25",
      "genre": "capital",
      "title": "BYD、伊藤忠と連携し日本の蓄電池販売を2030年までに10倍へ",
      "subtitle": "BYD日本法人が伊藤忠商事との協業を軸に、系統用蓄電池のアフターサービス体制を強化し販売量（GWhベース）を2025年比10倍に拡大する方針を表明",
      "sourceName": "日本経済新聞（日経GX）",
      "sourceUrl": "https://www.nikkei.com/prime/gx/article/DGXZQOUC097X40Z00C26A2000000",
      "topics": [
        {
          "theme": "日本市場での蓄電池事業拡大方針",
          "conclusion": "BYD日本法人トップが、2030年までに蓄電池販売量を2025年比10倍に伸ばす目標を明らかにした。",
          "detail": "拡大戦略の柱としてアフターサービス体制の強化を挙げ、系統用蓄電池市場でのシェア獲得を狙う。伊藤忠商事とは従来から車載用電池のリユース事業等で協業関係にある。"
        }
      ]
    },
    {
      "id": "n20260218_gsyuasa_domestic_production",
      "companies": [],
      "image": "https://cdn.clipkit.co/tenants/1398/articles/images/000/002/540/large/6f6b5068-ff2f-4ca5-819a-54d1b07beb41.png?1771224941",
      "date": "2026-02-18",
      "genre": "entry",
      "title": "GSユアサ、定置用リチウムイオン電池の国産量産計画が経産省認定　投資額703億円",
      "subtitle": "経済産業省の「蓄電池に係る供給確保計画」に認定され、年産2GWhの定置用蓄電池を国内で開発・量産する体制構築に着手",
      "sourceName": "GSユアサ ニュースルーム",
      "sourceUrl": "https://newsroom.gs-yuasa.com/news-release/376",
      "topics": [
        {
          "theme": "国産定置用電池の量産投資",
          "conclusion": "総事業費約703億円（うち補助金最大248億円）を投じ、電池セルから制御システムまで完全国産化した定置用蓄電システムを2028年10月の供給開始を目指し開発する。",
          "detail": "系統用・産業用蓄電池需要の拡大を見据え、再エネ主力電源化に対応する国内供給体制強化が狙い。長年培った電池の劣化予測技術等を活用し、安全性と長期運用性を両立させるとしている。"
        }
      ]
    },
    {
      "id": "n20260114_maeda_toshiba",
      "companies": ["前田建設工業"],
      "date": "2026-01-14",
      "genre": "capital",
      "title": "前田建設工業と東芝エネルギーシステムズ、系統用蓄電池事業に参画",
      "subtitle": "長野県小海町の案件で、前田建設が事業運営、東芝ESSがアグリゲーターを担当",
      "sourceName": "東芝エネルギーシステムズ株式会社",
      "sourceUrl": "https://www.global.toshiba/jp/news/energy/2026/01/news-20260114-01.html",
      "topics": [
        {
          "theme": "参画の内容",
          "conclusion": "前田建設工業と東芝エネルギーシステムズが、長野県小海町の系統用蓄電池事業に参画した。",
          "detail": "前田建設が事業運営を担い、東芝ESSは需要予測技術を活用したアグリゲーターとして運用収益の最大化を図る。前田建設はRSアセットアドバイザーズとも青森県三戸郡で第1号案件を組成しており、EPC・アセットマネジメント両面で参画を拡大している。"
        }
      ]
    },
    {
      "id": "n20251127_mizuho_osakagas_takeo",
      "companies": ["みずほリース", "大阪ガス"],
      "image": "https://www.osakagas.co.jp/files/img/common/LogoOGDG.png",
      "date": "2025-11-27",
      "genre": "operation",
      "title": "みずほリース・大阪ガスなど共同出資の武雄蓄電所、商業運転を開始",
      "subtitle": "佐賀県武雄市、定格出力2MW・容量8MWh。系統安定化ニーズの高い九州エリアでの取り組み",
      "sourceName": "大阪ガス株式会社",
      "sourceUrl": "https://www.osakagas.co.jp/company/press/pr2025/1796412_58387.html",
      "topics": [
        {
          "theme": "商業運転開始の内容",
          "conclusion": "みずほリース子会社エムエル・パワーや大阪ガス等が共同出資する武雄蓄電所（佐賀県武雄市、定格出力2MW・容量8MWh）が商業運転を開始した。",
          "detail": "系統安定化ニーズの高い九州エリアでの取り組み。みずほリースは同様の枠組みで森トラストの「琵琶湖蓄電所プロジェクト」（滋賀県守山市）にも出資参画している。"
        }
      ]
    },
    {
      "id": "n20251104_fuyo_shinkawa",
      "companies": ["芙蓉総合リース"],
      "image": "https://www.nikkei.com/nkd/disclosure/tdnr/20251104586671/thumbnail/?ttype=ogp",
      "date": "2025-11-04",
      "genre": "operation",
      "title": "芙蓉総合リース、系統用蓄電池プロジェクト「しんかわ蓄電所」が商業運転を開始",
      "subtitle": "全国6地点174MWの共同投資（合同会社リブラ）等、複数プロジェクトを展開する中の1件",
      "sourceName": "日経会社情報DIGITAL（適時開示）",
      "sourceUrl": "https://www.nikkei.com/nkd/disclosure/tdnr/20251104586671/",
      "topics": [
        {
          "theme": "商業運転開始の内容",
          "conclusion": "芙蓉総合リースが手がける系統用蓄電池プロジェクト「しんかわ蓄電所」が商業運転を開始した。",
          "detail": "同社はRSアセットアドバイザーズや前田建設工業との協業、大分県臼杵市案件（2026年5月運開予定、実際の運転開始は本ページ未確認）、東急不動産グループ「合同会社リブラ」（全国6地点174MW）への出資参画など、複数の系統用蓄電池プロジェクトを並行して展開している。"
        }
      ]
    }
  ]
};
