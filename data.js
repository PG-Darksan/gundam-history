// =============================================================================
// ガンダムシリーズ時系列・正史アーカイブ — 作品データベース
// ※ 解説テキストはすべてオリジナル。
// ※ 公式サイト画像の転載・直リンクは一切行わず、検証済みの公式YouTube動画IDと
//    公式サイトへの通常リンクのみを保持。
// =============================================================================

window.GUNDAM_ARCHIVE = (() => {
  const CANON_META = {
    main: {
      id: "main",
      label: "宇宙世紀・本流正史",
      shortLabel: "本流正史",
      tone: "main",
      description:
        "宇宙世紀（U.C.）の主軸となる映像作品群。TV・劇場版を起点に、後の年代の前提として直接引き継がれる中核ライン"
    },
    sidestory: {
      id: "sidestory",
      label: "宇宙世紀・外伝 / 並走",
      shortLabel: "外伝・並走",
      tone: "sidestory",
      description:
        "本流と同じ宇宙世紀の別戦線や幕間を描く公式映像作品。細部の解釈差はあるが、基本的に本流の歴史と並走する"
    },
    parallel: {
      id: "parallel",
      label: "宇宙世紀・パラレル / IF",
      shortLabel: "パラレル・IF",
      tone: "parallel",
      description:
        "宇宙世紀が舞台だが、歴史の分岐・設定の再構築・結末の変更などで本流とは別の枝（IF・別解釈）となる公式映像作品"
    },
    "far-future": {
      id: "far-future",
      label: "遥か未来・収束枠",
      shortLabel: "遥か未来・収束",
      tone: "future",
      description:
        "宇宙世紀の遥か未来、または歴代ガンダム全体の歴史が収束する時代を描く作品群。作品の前後順は公式・監督間でも解釈が分かれる"
    },
    alternate: {
      id: "alternate",
      label: "独立世界線（アナザー）",
      shortLabel: "独立世界線",
      tone: "alternate",
      description:
        "宇宙世紀と直接の繋がりがない、独自の年号・世界観のシリーズ。それぞれの世界線の中で独立した正史を持つ"
    },
    build: {
      id: "build",
      label: "ビルド系（ガンプラ世界）",
      shortLabel: "ビルド系",
      tone: "build",
      description:
        "戦争劇ではなく、ガンプラバトルや仮想空間での冒険を描く独立系統。歴代シリーズの機体がオマージュとして登場する"
    }
  };

  const TIMELINES = [
    {
      id: "uc",
      code: "U.C.",
      name: "宇宙世紀",
      enName: "Universal Century",
      group: "uc",
      summary: "1979年の第1作から続く最長・最大の本流世界線。一年戦争を起点に100年以上の興亡を描く",
      span: "U.C. 0068 – U.C. 0223"
    },
    {
      id: "rc-cc",
      code: "R.C. / C.C.",
      name: "リギルド / 正暦",
      enName: "Regild & Correct Century",
      group: "uc",
      summary: "宇宙世紀の遥か先（Gのレコンギスタ）と、全ガンダム史が「黒歴史」として収束する正暦（∀ガンダム）",
      span: "R.C. 1014 / C.C. 2345"
    },
    {
      id: "fc",
      code: "F.C.",
      name: "未来世紀",
      enName: "Future Century",
      group: "alternate",
      summary: "国家間戦争の代わりに「ガンダムファイト」で覇権を競う熱血格闘世界線（Gガンダム）",
      span: "F.C. 60"
    },
    {
      id: "ac",
      code: "A.C.",
      name: "アフターコロニー",
      enName: "After Colony",
      group: "alternate",
      summary: "地球圏統一連合とコロニーの対立、そして「完全平和主義」を問う群像劇（ガンダムW）",
      span: "A.C. 195 – 196"
    },
    {
      id: "aw",
      code: "A.W.",
      name: "アフターウォー",
      enName: "After War",
      group: "alternate",
      summary: "大規模なコロニー落とし後の荒廃した地球で、ニュータイプの意味を問い直す世界線（ガンダムX）",
      span: "A.W. 15"
    },
    {
      id: "ce",
      code: "C.E.",
      name: "コズミック・イラ",
      enName: "Cosmic Era",
      group: "alternate",
      summary: "遺伝子調整された「コーディネイター」と「ナチュラル」の対立を描く人気系統（SEED系）",
      span: "C.E. 71 – 75"
    },
    {
      id: "ad",
      code: "A.D.",
      name: "西暦",
      enName: "Anno Domini",
      group: "alternate",
      summary: "現実の延長線上にある西暦2307年。軌道エレベーターと武力介入による紛争根絶を描く（ガンダム00）",
      span: "A.D. 2307 – 2314"
    },
    {
      id: "ag",
      code: "A.G.",
      name: "アドバンスド・ジェネレーション",
      enName: "Advanced Generation",
      group: "alternate",
      summary: "親子三世代・100年にわたる大河ドラマの独立世界線（ガンダムAGE）",
      span: "A.G. 115 – 164"
    },
    {
      id: "pd",
      code: "P.D.",
      name: "ポスト・ディザスター",
      enName: "Post Disaster",
      group: "alternate",
      summary: "厄祭戦後の火星と地球圏で、少年兵たちの居場所と生き様を描く世界線（鉄血のオルフェンズ）",
      span: "P.D. 323 – 325"
    },
    {
      id: "as",
      code: "A.S.",
      name: "アド・ステラ",
      enName: "Ad Stella",
      group: "alternate",
      summary: "巨大企業群が経済圏を支配する宇宙時代。学園決闘と企業陰謀が交錯する最新の独立世界線（水星の魔女）",
      span: "A.S. 101 – 122"
    },
    {
      id: "build",
      code: "BUILD",
      name: "ビルド系（ガンプラ）",
      enName: "Build Series",
      group: "build",
      summary: "現実世界に近い舞台でガンプラバトルや電脳空間の冒険を描く競技・ホビー系シリーズ",
      span: "2013 – 2023"
    }
  ];

  // 宇宙世紀内の時代チャプター（劇中時系列表示時のグループ見出し用）
  const UC_ERAS = [
    {
      id: "pre-oyw",
      label: "前史・一年戦争勃発前",
      span: "U.C. 0068 – 0078",
      note: "ジオン独立運動とモビルスーツ開発の黎明期（主にオリジン版解釈）"
    },
    {
      id: "oyw",
      label: "一年戦争（ジオン独立戦争）",
      span: "U.C. 0079",
      note: "すべての原点となる宇宙世紀最大の総力戦。本編に加え多数の外伝・別解釈が集中する時代"
    },
    {
      id: "post-oyw",
      label: "戦後動乱・グリプス戦役〜第二次ネオ・ジオン抗争",
      span: "U.C. 0083 – 0093",
      note: "デラーズ紛争、ティターンズ台頭、ハマーン戦争、そしてアムロとシャアの決着まで"
    },
    {
      id: "uc-next100",
      label: "ラプラス事変〜マフティー動乱（UC NexT 0100）",
      span: "U.C. 0096 – 0105",
      note: "シャアの反乱後の宇宙世紀。連邦の腐敗とニュータイプ神話の揺らぎを描く時代"
    },
    {
      id: "late-uc",
      label: "宇宙世紀後期〜遥か未来・収束",
      span: "U.C. 0123 – C.C. 2345",
      note: "連邦の衰退と戦国時代化、そして宇宙世紀の先にあるリギルド・正暦へ"
    }
  ];

  const WORKS = [
    // ================= 宇宙世紀（U.C.） =================
    {
      id: "the-origin",
      title: "機動戦士ガンダム THE ORIGIN",
      shortTitle: "THE ORIGIN",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "pre-oyw",
      eraCode: "U.C. 0068–0079",
      timelineOrder: 68,
      releaseYear: 2015,
      releaseLabel: "2015–2018（OVA全6話） / 2019（TV再編集全13話）",
      format: "OVA",
      canonStatus: "parallel",
      verdictBadge: "パラレル（オリジン版宇宙世紀）",
      canonReason:
        "安彦良和氏のリメイク漫画の過去編を映像化した公式作品。モビルスーツ開発史・シャアの経歴・ガンタンク初期型などの設定が1979年のTV版『機動戦士ガンダム』と大きく異なるため、「正史の前日譚」ではなく安彦氏による再解釈（オリジン版宇宙世紀）と捉えるのが正確",
      summary:
        "ジオン・ズム・ダイクンの急死から、キャスバル（後のシャア・アズナブル）とアルテイシア（セイラ）の流転、ザビ家の権力掌握、ルウム戦役までの一年戦争開戦前夜を政治劇として描く",
      highlights: [
        "シャアが「赤い彗星」となるまでの軌跡を映像化",
        "一年戦争開戦の背景（ルウム戦役・コロニー落とし）が分かる",
        "TV版1stと細部の設定が異なり、比べながら観られる"
      ],
      watchAdvice: "1stガンダムの後に「もう一つの開戦前史」として観るのがよい（先に観ても理解できるが設定差に注意）",
      prevIds: [],
      nextIds: ["cucuruz-doan", "first-gundam"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "nlHz3vOl6IY",
        title: "「機動戦士ガンダム THE ORIGIN」第1話プロモーション映像2",
        channel: "BandaiChannel / バンダイチャンネル公式"
      },
      motif: { pattern: "orbital-split", primary: "#9B2C2C", secondary: "#2C3E50" }
    },
    {
      id: "first-gundam",
      title: "機動戦士ガンダム（TV版 / 劇場版三部作）",
      shortTitle: "初代ガンダム",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "oyw",
      eraCode: "U.C. 0079",
      timelineOrder: 79.0,
      releaseYear: 1979,
      releaseLabel: "1979–1980（TV全43話） / 1981–1982（劇場版三部作）",
      format: "TV・劇場版",
      canonStatus: "main",
      verdictBadge: "正史の絶対的起点",
      canonReason:
        "すべての宇宙世紀作品の基準点となる正史。TV版と劇場版三部作では一部の兵器（Gアーマー vs コア・ブースターなど）やエピソード構成に差があるが、『Ζ』以降は主に劇場版のニュアンスを引き継ぎ、両者を大枠で正史の出発点としている",
      summary:
        "スペースコロニーへの移民開始から約80年。地球連邦政府からの独立を掲げたジオン公国との「一年戦争」の最中、サイド7の少年アムロ・レイが最新鋭モビルスーツ「ガンダム」に乗り込み、ホワイトベースの仲間と戦場を生き抜く",
      highlights: [
        "「リアルロボットアニメ」の礎を築いた人間ドラマと戦争描写",
        "アムロとシャアの宿命、ニュータイプ概念の誕生という宇宙世紀の核を提示",
        "時間がない場合は劇場版三部作（Ⅰ・Ⅱ哀・戦士・Ⅲめぐりあい宇宙）で本流を押さえられる"
      ],
      watchAdvice: "宇宙世紀に入るなら最初に観る必須作。劇場版三部作なら約7時間で一年戦争の幹を押さえられる",
      prevIds: ["the-origin"],
      nextIds: ["z-gundam", "08ms-team", "0080-war-in-the-pocket", "0083-stardust"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "YYqJMKhaLhk",
        title: "Mobile Suit Gundam MOVIE - Mobile Suit Gundam Ⅰ (w/subtitles)",
        channel: "GUNDAM CHANNEL INTL"
      },
      motif: { pattern: "tricolor-grid", primary: "#224B8A", secondary: "#B8332A" }
    },
    {
      id: "ms-igloo",
      title: "機動戦士ガンダム MS IGLOO シリーズ",
      shortTitle: "MS IGLOO",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "oyw",
      eraCode: "U.C. 0079",
      timelineOrder: 79.1,
      releaseYear: 2004,
      releaseLabel: "2004–2009（全3シリーズ・フル3DCG OVA）",
      format: "OVA",
      canonStatus: "sidestory",
      verdictBadge: "外伝（一年戦争・兵器評価記録）",
      canonReason:
        "一年戦争の裏で実戦投入された試作兵器と現場の兵士を描く公式フル3DCG外伝。本編の会戦（ルウム戦役、オデッサ、ア・バオア・クーなど）と同時期に並走し、宇宙世紀のミリタリー面を補う外伝枠",
      summary:
        "ジオン公国軍第603技術試験隊の視点で試作兵器の運命を追う『1年戦争秘録』『黙示録0079』と、地球連邦軍の視点で陸戦の恐怖を描く『重力戦線』の三部構成のオムニバス戦記",
      highlights: [
        "ヅダ、ヒルドルブ、ビグ・ラングなど歴史の闇に消えた試作機が主役",
        "英雄ではない一兵卒の目線で一年戦争の残酷さを描写"
      ],
      watchAdvice: "初代ガンダムの後に観ると、ルウム戦役やオデッサ作戦の裏話として楽しめる",
      prevIds: ["first-gundam"],
      nextIds: ["08ms-team"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "blueprint-arc", primary: "#4A5D4E", secondary: "#8C6A2E" }
    },
    {
      id: "08ms-team",
      title: "機動戦士ガンダム 第08MS小隊",
      shortTitle: "第08MS小隊",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "oyw",
      eraCode: "U.C. 0079（10月–12月）",
      timelineOrder: 79.2,
      releaseYear: 1996,
      releaseLabel: "1996–1999（OVA全11話＋特別編）",
      format: "OVA",
      canonStatus: "sidestory",
      verdictBadge: "外伝（一年戦争・東南アジア戦線）",
      canonReason:
        "初代ガンダムと同時期の東南アジア戦線を描く宇宙世紀外伝の代表作。ニュータイプが登場しない地上戦で本流と矛盾なく並走し、公式年表にも組み込まれている",
      summary:
        "地球連邦軍の士官シロー・アマダが、量産型陸戦機を駆る第08MS小隊の隊長として密林のゲリラ戦に身を投じ、ジオン軍の女性パイロット・アイナとの出会いを経て「敵を倒すだけではない戦い方」を模索する",
      highlights: [
        "重量感のある陸戦MS描写（グフ・カスタム戦は屈指の名場面）",
        "12話規模で完結し、初代ガンダムの知識が浅くても単体で観やすい"
      ],
      watchAdvice: "ミリタリー色の強い戦記ドラマが好きな人向け。初代の後なら時代背景がより分かる",
      prevIds: ["first-gundam"],
      nextIds: ["0080-war-in-the-pocket"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "terrain-lines", primary: "#3E6259", secondary: "#8C6A2E" }
    },
    {
      id: "requiem-for-vengeance",
      title: "機動戦士ガンダム 復讐のレクイエム",
      shortTitle: "復讐のレクイエム",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "oyw",
      eraCode: "U.C. 0079（11月）",
      timelineOrder: 79.3,
      releaseYear: 2024,
      releaseLabel: "2024（全6話・Netflix世界独占配信 / 2026年BD発売）",
      format: "配信・OVA",
      canonStatus: "sidestory",
      verdictBadge: "外伝（一年戦争・欧州戦線／独自解釈あり）",
      canonReason:
        "一年戦争開戦から11か月後のヨーロッパ戦線（オデッサ作戦前後）をジオン側から描く公式外伝。大枠は一年戦争の正史に並走するが、ガンダムEXの投入時期や兵器・戦局の細部には、Unreal Engine 5による国際共同制作ならではの独自アレンジもある",
      summary:
        "東欧のジオン軍基地が連邦軍に奪還される中、レッド・ウルフ隊を率いる女性パイロット・ソラリが、戦場に現れた「白い悪魔（ガンダムEX）」の脅威に立ち向かいながら、仲間と撤退戦を戦い抜く",
      highlights: [
        "ジオン兵の視点から見た「恐怖の象徴としてのガンダム」を描写",
        "全6話（約3時間）で欧州戦線の緊迫感を描く"
      ],
      watchAdvice: "初代ガンダムのオデッサ作戦前後を知っていると面白さが増すが、単体の戦争サスペンスとしても観られる",
      prevIds: ["first-gundam"],
      nextIds: ["0080-war-in-the-pocket"],
      officialUrl: "https://gundam-official.com/series/requiem-for-vengeance",
      youtube: {
        id: "Tqh1DeneQKM",
        title: "『機動戦士ガンダム 復讐のレクイエム』予告",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "radar-sweep", primary: "#7D2E2E", secondary: "#374151" }
    },
    {
      id: "cucuruz-doan",
      title: "機動戦士ガンダム ククルス・ドアンの島",
      shortTitle: "ククルス・ドアンの島",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "oyw",
      eraCode: "U.C. 0079",
      timelineOrder: 79.4,
      releaseYear: 2022,
      releaseLabel: "2022（劇場版）",
      format: "劇場版",
      canonStatus: "parallel",
      verdictBadge: "パラレル（THE ORIGIN準拠の劇場リメイク）",
      canonReason:
        "TV版『機動戦士ガンダム』第15話を安彦良和監督が長編映画化した作品。ホワイトベースの航路や時系列（ジャブロー防衛戦後・オデッサ前）、機体デザイン（スレッガーの搭乗機など）が『THE ORIGIN』世界線に準拠し、TV版の正史とは少し異なるオリジン系パラレルに位置づく",
      summary:
        "残置諜者の掃討任務で「帰らずの島」へ降り立ったアムロは、脱走兵ククルス・ドアンと20人の戦争孤児たちと出会う。戦う理由と戦争の傷跡を見つめ直す一年戦争の一幕",
      highlights: [
        "TV版第15話のドラマを現代の作画で大きく拡張",
        "『THE ORIGIN』から続く安彦宇宙世紀の集大成的映像作品"
      ],
      watchAdvice: "初代ガンダムか『THE ORIGIN』の後に、番外編として観るのがよい",
      prevIds: ["the-origin", "first-gundam"],
      nextIds: ["0080-war-in-the-pocket"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "foKTPw-aJnA",
        title: "『機動戦士ガンダム ククルス・ドアンの島』予告映像（60秒Ver.）",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "island-contour", primary: "#2E6A73", secondary: "#B8332A" }
    },
    {
      id: "0080-war-in-the-pocket",
      title: "機動戦士ガンダム0080 ポケットの中の戦争",
      shortTitle: "0080 ポケ戦",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "oyw",
      eraCode: "U.C. 0079（12月）",
      timelineOrder: 79.6,
      releaseYear: 1989,
      releaseLabel: "1989（OVA全6話）",
      format: "OVA",
      canonStatus: "sidestory",
      verdictBadge: "外伝（一年戦争末期・中立コロニー）",
      canonReason:
        "シリーズ初のOVAで、一年戦争終結直前のサイド6を舞台にした外伝。宇宙世紀正史の裏で起きた小規模な極秘作戦という構成のため本流の歴史と矛盾せず、評価も高い",
      summary:
        "戦争に憧れる中立コロニーの小学生アルが、新型ガンダム破壊任務で潜入したジオン軍の若い兵士バーニィと心を通わせる。やがてクリスマスの戦火が少年たちの日常を引き裂く",
      highlights: [
        "全6話の短さで、シリーズ屈指の反戦メッセージと余韻を残す",
        "兵士ではなく「市井の子ども」の視点から戦争の愚かさを描く"
      ],
      watchAdvice: "全6話で完結し、宇宙世紀外伝の最初の1本にも向く",
      prevIds: ["first-gundam"],
      nextIds: ["0083-stardust"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "colony-ring", primary: "#2A5C8A", secondary: "#A84A32" }
    },
    {
      id: "thunderbolt",
      title: "機動戦士ガンダム サンダーボルト",
      shortTitle: "サンダーボルト",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "oyw",
      eraCode: "U.C. 0079–0080",
      timelineOrder: 79.8,
      releaseYear: 2015,
      releaseLabel: "2015–2017（配信OVA全8話 / 劇場編集版2作）",
      format: "OVA・劇場版",
      canonStatus: "parallel",
      verdictBadge: "パラレル（別解釈の宇宙世紀）",
      canonReason:
        "太田垣康男氏の漫画が原作。原作側・制作側とも「本流の細かい設定に縛られない独自解釈の宇宙世紀（アナザーU.C.）」として展開し、兵器設計や戦後の勢力図（南洋同盟など）が正史と大きく異なるためパラレル枠に分類",
      summary:
        "破壊されたコロニーの残骸が放電し続ける「サンダーボルト宙域」で、連邦軍のイオ・フレミングとジオン軍リビング・デッド師団のダリル・ローレンツが、ジャズとポップスの流れる戦場で死闘を繰り広げる",
      highlights: [
        "ジャズ音楽と高密度なメカ作画の融合",
        "正史との整合を気にせず、ハードボイルドな別軸の宇宙世紀として観られる"
      ],
      watchAdvice: "劇場編集版『DECEMBER SKY』『BANDIT FLOWER』の2本でテンポよく観られる",
      prevIds: ["first-gundam"],
      nextIds: ["0083-stardust"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "nYTxnjzMI_g",
        title: "「機動戦士ガンダム サンダーボルト」第1話PV",
        channel: "BandaiChannel / バンダイチャンネル公式"
      },
      motif: { pattern: "lightning-vector", primary: "#B07A1A", secondary: "#1F3A5F" }
    },
    {
      id: "0083-stardust",
      title: "機動戦士ガンダム0083 STARDUST MEMORY",
      shortTitle: "0083",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "post-oyw",
      eraCode: "U.C. 0083",
      timelineOrder: 83.0,
      releaseYear: 1991,
      releaseLabel: "1991–1992（OVA全13話 / 劇場総集編『ジオンの残光』）",
      format: "OVA",
      canonStatus: "sidestory",
      verdictBadge: "外伝（1stとΖを繋ぐミッシングリンク）",
      canonReason:
        "初代ガンダム（U.C. 0079）と『Ζガンダム』（U.C. 0087）の間をつなぎ、地球連邦軍の精鋭組織「ティターンズ」結成の引き金となった「デラーズ紛争」を描く公式OVA。後発ゆえ初代やΖとの細部のズレも指摘されるが、公式年表では最重要の橋渡し外伝",
      summary:
        "一年戦争から3年後。ジオン残党デラーズ・フリートのアナベル・ガトーが核弾頭搭載のガンダム試作2号機を強奪する。テストパイロットのコウ・ウラキは試作1号機で追撃するが、事態は連邦内部の権力闘争を巻き込む大事件へ発展する。",
      highlights: [
        "90年代セルアニメ屈指のメカアクションとミリタリー演出",
        "『Ζガンダム』のティターンズ誕生の背景が分かる"
      ],
      watchAdvice: "時系列は『Ζ』の前だが、放送順どおり『Ζ』を先に観るとラストの衝撃が大きい",
      prevIds: ["first-gundam"],
      nextIds: ["z-gundam"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "star-trajectory", primary: "#1D4E89", secondary: "#C46D2D" }
    },
    {
      id: "gquuuuuux",
      title: "機動戦士Gundam GQuuuuuuX（ジークアクス）",
      shortTitle: "GQuuuuuuX",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "post-oyw",
      eraCode: "U.C. 0085（IF分岐）",
      timelineOrder: 85.0,
      releaseYear: 2025,
      releaseLabel: "2025年1月（劇場先行版 -Beginning-） / 2025年4月（TV全12話）",
      format: "TV・劇場版",
      canonStatus: "parallel",
      verdictBadge: "パラレル・IF（ジオン勝利後の宇宙世紀0085）",
      canonReason:
        "スタジオカラーとサンライズの共同制作による公式TVシリーズ。「もしU.C. 0079のサイド7で、アムロではなくシャアが白いガンダムを奪取し、一年戦争でジオン公国が勝利していたら？」という歴史分岐から始まるIF宇宙世紀（パラレルワールド）で、正史の『Ζガンダム』とは別の歴史を辿る",
      summary:
        "ジオン独立戦争から数年後の宇宙世紀0085年。サイド6のコロニーで暮らす女子高生アマテ・ユズリハ（マチュ）は、戦争難民の少女ニャアンとの出会いをきっかけに、非合法のモビルスーツ決闘競技「クランバトル」に謎の新型機「GQuuuuuuX」で巻き込まれていく",
      highlights: [
        "「ジオン勝利後の宇宙世紀」という、初代ガンダムの常識を覆すIF設定",
        "スタジオカラー×サンライズによる映像表現と全12話の濃い展開",
        "初代ガンダムを知っていると歴史改変の仕掛けがより分かる"
      ],
      watchAdvice: "単体でも観られるが、初代ガンダム（劇場版三部作でも可）を先に観るとIF分岐の仕掛けが分かる",
      prevIds: ["first-gundam"],
      nextIds: ["z-gundam"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "NF5H-Ws23js",
        title: "『機動戦士Gundam GQuuuuuuX（ジークアクス）-Beginning-』Promotion Reel 2",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "prism-branch", primary: "#C94136", secondary: "#1C5D99" }
    },
    {
      id: "z-gundam",
      title: "機動戦士Ζガンダム（TV版）",
      shortTitle: "Ζガンダム",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "post-oyw",
      eraCode: "U.C. 0087",
      timelineOrder: 87.0,
      releaseYear: 1985,
      releaseLabel: "1985–1986（TV全50話）",
      format: "TV",
      canonStatus: "main",
      verdictBadge: "正史（宇宙世紀本流・第2作）",
      canonReason:
        "初代ガンダムの続編で、『ΖΖ』『逆襲のシャア』へ直結する宇宙世紀正史の中核。2005–2006年公開の劇場版三部作『A New Translation』は結末が大きく変わり『ΖΖ』に繋がらないため、本流正史はTV版を基準とするのが一般的",
      summary:
        "一年戦争から7年後。ジオン残党狩りを名目に権力を肥大化させた地球連邦軍の特務部隊「ティターンズ」に対し、反地球連邦組織「エゥーゴ」が蜂起。巻き込まれた少年カミーユ・ビダンは、クワトロ大尉（シャア）らと三つ巴のグリプス戦役を戦う。",
      highlights: [
        "エゥーゴ・ティターンズ・アクシズが複雑に絡み合う政治的群像劇",
        "シャアとアムロの再会、そして『逆襲のシャア』へ繋がる思想的転換点"
      ],
      watchAdvice: "宇宙世紀本流で最重要の一作。『ΖΖ』や『逆襲のシャア』へ繋ぐならTV版が基本",
      prevIds: ["first-gundam", "0083-stardust"],
      nextIds: ["zz-gundam", "z-gundam-movies"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "chevron-delta", primary: "#1A365D", secondary: "#C89B3C" }
    },
    {
      id: "z-gundam-movies",
      title: "機動戦士Ζガンダム A New Translation（劇場版三部作）",
      shortTitle: "劇場版Ζ三部作",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "post-oyw",
      eraCode: "U.C. 0087（別結末）",
      timelineOrder: 87.2,
      releaseYear: 2005,
      releaseLabel: "2005–2006（劇場版全3部）",
      format: "劇場版",
      canonStatus: "parallel",
      verdictBadge: "別ルート（結末改変の劇場再構成）",
      canonReason:
        "富野由悠季監督自身によるTV版『Ζ』の再構成三部作。最終作『星の鼓動は愛』でカミーユの運命がTV版と大きく異なるハッピーエンド寄りに変わり、続編『ΖΖ』の前提と整合しないため、公式にもTV版とは別の解釈ルートとして扱われる",
      summary:
        "TV版全50話を新作カットを交えて劇場版3作（『星を継ぐ者』『恋人たち』『星の鼓動は愛』）に凝縮し、グリプス戦役を新たな視点と結末で描き直した再構成版",
      highlights: [
        "TV版と異なる、希望のある結末",
        "新作作画と1985年当時のセル画が混在する映像"
      ],
      watchAdvice: "『ΖΖ』へ繋ぐ正史ルートならTV版が優先。劇場版は「もう一つのΖ」として観る",
      prevIds: ["first-gundam"],
      nextIds: ["zz-gundam"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "chevron-split", primary: "#2B4C7E", secondary: "#B8332A" }
    },
    {
      id: "zz-gundam",
      title: "機動戦士ガンダムΖΖ",
      shortTitle: "ガンダムΖΖ",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "post-oyw",
      eraCode: "U.C. 0088",
      timelineOrder: 88.0,
      releaseYear: 1986,
      releaseLabel: "1986–1987（TV全47話）",
      format: "TV",
      canonStatus: "main",
      verdictBadge: "正史（宇宙世紀本流・第3作）",
      canonReason:
        "TV版『Ζガンダム』の直後から始まる宇宙世紀正史。序盤の明るい作風から一転し、第一次ネオ・ジオン抗争（ハマーン戦争）の決着を描く。マリーダ（プルシリーズ）やミネバの設定が後の『ガンダムUC』に直結し、近年さらに重要性が増している。",
      summary:
        "グリプス戦役で疲弊したエゥーゴの戦艦アーガマが、サイド1のコロニー「シャングリラ」に立ち寄る。ジャンク屋の少年ジュドー・アーシタは仲間とΖΖガンダムを駆り、ハマーン・カーン率いるネオ・ジオンとの戦いに身を投じる",
      highlights: [
        "『Ζ』の重苦しさを破るジュドーの生命力と、中盤以降の戦記展開",
        "『ガンダムUC』の核心に関わる重要人物・設定が多数登場"
      ],
      watchAdvice: "『逆襲のシャア』へ急ぐと飛ばされがちだが、『UC』まで観るなら押さえたい正史作品",
      prevIds: ["z-gundam"],
      nextIds: ["chars-counterattack", "gundam-uc"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "double-stripe", primary: "#224B8A", secondary: "#C89B3C" }
    },
    {
      id: "chars-counterattack",
      title: "機動戦士ガンダム 逆襲のシャア",
      shortTitle: "逆襲のシャア",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "post-oyw",
      eraCode: "U.C. 0093",
      timelineOrder: 93.0,
      releaseYear: 1988,
      releaseLabel: "1988（劇場版）",
      format: "劇場版",
      canonStatus: "main",
      verdictBadge: "正史（アムロ＆シャア決着の重要転換点）",
      canonReason:
        "宇宙世紀前期の集大成となる正史。富野監督の小説版『ベルトーチカ・チルドレン』ではHi-νガンダムなど細部が異なるが、後続のアニメ『UC』『NT』『閃光のハサウェイ（劇場版）』はすべて劇場版『逆襲のシャア』を正史として接続している",
      summary:
        "第二次ネオ・ジオン抗争。ネオ・ジオン総帥として表舞台に戻ったシャア・アズナブルは、地球の自然再生と人類の宇宙移住を強制するため小惑星アクシズの落下作戦を決行。連邦軍ロンド・ベル隊のアムロ・レイはνガンダムで最終決戦に挑む。",
      highlights: [
        "14年間にわたるアムロとシャアの因縁の決着",
        "『UC』『閃光のハサウェイ』など以降の宇宙世紀すべての前提となる「アクシズ・ショック」"
      ],
      watchAdvice: "初代→Ζ（→ΖΖ）の後に観るのが王道。本作を押さえると宇宙世紀中盤以降が分かる",
      prevIds: ["zz-gundam", "z-gundam"],
      nextIds: ["gundam-uc", "hathaway-1"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "axis-orbit", primary: "#1A2B4C", secondary: "#B8332A" }
    },
    {
      id: "gundam-uc",
      title: "機動戦士ガンダムUC（ユニコーン）",
      shortTitle: "ガンダムUC",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "uc-next100",
      eraCode: "U.C. 0096",
      timelineOrder: 96.0,
      releaseYear: 2010,
      releaseLabel: "2010–2014（OVA全7話） / 2016（TV再編集 RE:0096 全22話）",
      format: "OVA・TV",
      canonStatus: "main",
      verdictBadge: "正史（公式宇宙世紀年表の中核）",
      canonReason:
        "福井晴敏氏の小説が原作のサンライズ公式映像作品。富野由悠季監督作ではないため、ファンの間では「平成宇宙世紀」と区分されることもあるが、バンダイナムコフィルムワークスの公式年表（UC NexT 0100）では『逆襲のシャア』直後の正史本流に位置づけられている",
      summary:
        "シャアの反乱から3年後のU.C. 0096。工業コロニーに住む少年バナージ・リンクスが、戦争を止めようとする少女オードリーと出会い、地球連邦政府の根幹を揺るがす機密「ラプラスの箱」と純白のユニコーンガンダムを巡る争乱に巻き込まれる",
      highlights: [
        "初代〜Ζ〜ΖΖ〜逆襲のシャアの歴史と宿命を総括",
        "OVA全7話の演出と澤野弘之氏の劇伴"
      ],
      watchAdvice: "テンポ・演出ともにOVA版（全7話）での視聴がよい。『ΖΖ』や『逆襲のシャア』を知っていると理解が深まる",
      prevIds: ["chars-counterattack", "zz-gundam"],
      nextIds: ["gundam-nt", "twilight-axis", "silver-phantom"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "ie-C8IQ3B8g",
        title: "機動戦士ガンダムユニコーン RE:0096 PV",
        channel: "BandaiChannel / バンダイチャンネル公式"
      },
      motif: { pattern: "laplace-prism", primary: "#224B8A", secondary: "#C43C4B" }
    },
    {
      id: "twilight-axis",
      title: "機動戦士ガンダム Twilight AXIS",
      shortTitle: "Twilight AXIS",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "uc-next100",
      eraCode: "U.C. 0096（後半）",
      timelineOrder: 96.4,
      releaseYear: 2017,
      releaseLabel: "2017（短編配信全6話 / 劇場版『赤き残影』）",
      format: "配信・劇場版",
      canonStatus: "sidestory",
      verdictBadge: "外伝（ラプラス事変後のアクシズ調査）",
      canonReason:
        "『ガンダムUC』のラプラス事変から数か月後、分断された小惑星アクシズを舞台にした公式短編外伝。シャアの残影とサイコフレームの謎に迫る",
      summary:
        "元ジオンの技術者アルレットと元テストパイロットのダントンが、地球連邦政府の特殊調査隊に同行し、かつてシャアが地球へ落とそうとした小惑星アクシズの内部へ潜入する",
      highlights: [
        "『逆襲のシャア』後のアクシズの姿を描く短編映像",
        "劇場版『赤き残影』は約26分で手軽に鑑賞できる"
      ],
      watchAdvice: "『逆襲のシャア』と『UC』を観た後の小品",
      prevIds: ["gundam-uc"],
      nextIds: ["gundam-nt"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "asteroid-split", primary: "#8B2635", secondary: "#3E4C59" }
    },
    {
      id: "silver-phantom",
      title: "機動戦士ガンダム: 銀灰の幻影",
      shortTitle: "銀灰の幻影",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "uc-next100",
      eraCode: "U.C. 0096",
      timelineOrder: 96.5,
      releaseYear: 2024,
      releaseLabel: "2024（VRインタラクティブ映画）",
      format: "VR映像",
      canonStatus: "sidestory",
      verdictBadge: "外伝（U.C. 0096・VR長編映像）",
      canonReason:
        "バンダイナムコフィルムワークスと仏Atlas Vが共同制作した、U.C. 0096が舞台の公式VR長編映画。傭兵組織「アージェント・キール」の視点で描くサイドストーリー",
      summary:
        "連邦でもジオンでもない非公式の傭兵組織「アージェント・キール」に所属する主人公が、銀色の機体「デルタザイン」と共にU.C. 0096の陰謀と対峙する体験型ストーリー",
      highlights: [
        "観客自身がパイロットとして宇宙世紀の物語に介入する初の本格VR映画",
        "U.C. 0096という時代の多層的な勢力図を別角度から描写"
      ],
      watchAdvice: "Meta Quest対応のVR作品。『UC』と同時期のサイドストーリー",
      prevIds: ["gundam-uc"],
      nextIds: ["gundam-nt"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "y5qySgHuhts",
        title: "『機動戦士ガンダム: 銀灰の幻影』ティザーPV",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "silver-prism", primary: "#52606D", secondary: "#9AA5B1" }
    },
    {
      id: "gundam-nt",
      title: "機動戦士ガンダムNT（ナラティブ）",
      shortTitle: "ガンダムNT",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "uc-next100",
      eraCode: "U.C. 0097",
      timelineOrder: 97.0,
      releaseYear: 2018,
      releaseLabel: "2018（劇場版）",
      format: "劇場版",
      canonStatus: "main",
      verdictBadge: "正史（UC直後の公式続編）",
      canonReason:
        "「UC NexT 0100」プロジェクト第1弾として制作された『ガンダムUC』の直接の続編。ラプラス事変から1年後のサイコフレーム封印と「不死鳥狩り」を描く、宇宙世紀公式本流ラインの一角",
      summary:
        "ラプラス事変から1年後。2年前に暴走・失踪したユニコーンガンダム3号機「フェネクス」が再び地球圏に姿を現す。かつて「奇跡の子どもたち」と呼ばれたヨナ・バシュタは、ナラティブガンダムを駆りフェネクス捕獲作戦に挑む。",
      highlights: [
        "『UC』で示されたサイコフレームとニュータイプの超常現象に一つの結論を提示",
        "『UC』登場人物のその後も描かれる直接のエピローグ的ポジション"
      ],
      watchAdvice: "『ガンダムUC』の直後に観るのがよい",
      prevIds: ["gundam-uc"],
      nextIds: ["hathaway-1"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "ouRdwOaSi9g",
        title: "『機動戦士ガンダムNT』ロングPV",
        channel: "BandaiChannel / バンダイチャンネル公式"
      },
      motif: { pattern: "phoenix-arc", primary: "#B5842A", secondary: "#2B4C7E" }
    },
    {
      id: "hathaway-1",
      title: "機動戦士ガンダム 閃光のハサウェイ（第1部）",
      shortTitle: "閃光のハサウェイ I",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "uc-next100",
      eraCode: "U.C. 0105",
      timelineOrder: 105.0,
      releaseYear: 2021,
      releaseLabel: "2021（劇場版・全3部作の第1部）",
      format: "劇場版",
      canonStatus: "main",
      verdictBadge: "正史（劇場版『逆シャア』直系の続編）",
      canonReason:
        "富野由悠季氏の同名小説が原作。小説版は『ベルトーチカ・チルドレン』の続編だったが、アニメ映画版は劇場版『逆襲のシャア』の直接の続編として整合するよう再構成され、「UC NexT 0100」本流正史に位置づけられている",
      summary:
        "シャアの反乱から12年後のU.C. 0105。地球連邦政府の腐敗と特権階級の横暴に対し、反地球連邦運動「マフティー」が要人暗殺を続けていた。その正体であるブライトの息子ハサウェイ・ノアは、少女ギギと連邦軍大佐ケネスとの出会いを通じ、自らの運命を大きく動かしていく。",
      highlights: [
        "市街地でのMS戦を地上住民の視点から描くリアリズム",
        "『逆襲のシャア』の傷跡を背負ったハサウェイの葛藤を描く群像劇"
      ],
      watchAdvice: "『逆襲のシャア』を先に観ておくと、ハサウェイの背負う過去が伝わる",
      prevIds: ["chars-counterattack", "gundam-nt"],
      nextIds: ["hathaway-2"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "Bs4e2MawGTA",
        title: "『機動戦士ガンダム 閃光のハサウェイ』特報映像1",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "horizon-flash", primary: "#1C3557", secondary: "#C45B2C" }
    },
    {
      id: "hathaway-2",
      title: "機動戦士ガンダム 閃光のハサウェイ キルケーの魔女（第2部）",
      shortTitle: "閃光のハサウェイ II",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "uc-next100",
      eraCode: "U.C. 0105",
      timelineOrder: 105.5,
      releaseYear: 2026,
      releaseLabel: "2026年1月30日公開（劇場版・全3部作の第2部）",
      format: "劇場版",
      canonStatus: "main",
      verdictBadge: "正史（閃光のハサウェイ三部作・第2部）",
      canonReason:
        "2021年公開の第1部に続く劇場三部作の第2部で、「UC NexT 0100」の最新の本流正史。マフティー動乱の核心に踏み込む中盤を描く",
      summary:
        "ダバオでの戦いを経て、ハサウェイ率いるマフティーはアデレード会議の阻止に向けた作戦へ移る。ケネス率いるキルケー部隊の包囲網とギギの存在が交錯する中、ハサウェイは理想と現実の狭間で追い詰められていく",
      highlights: [
        "第1部より深まった心理描写と音響・映像",
        "U.C. 0105の宇宙世紀本流を描く最新の劇場作品"
      ],
      watchAdvice: "第1部『閃光のハサウェイ』の直接の続編として観る",
      prevIds: ["hathaway-1"],
      nextIds: ["gundam-f91"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "VIg9MD3tIEc",
        title: "特報映像『機動戦士ガンダム 閃光のハサウェイ キルケーの魔女』",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "radar-cross", primary: "#152942", secondary: "#A93226" }
    },
    {
      id: "gundam-f91",
      title: "機動戦士ガンダムF91",
      shortTitle: "ガンダムF91",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "late-uc",
      eraCode: "U.C. 0123",
      timelineOrder: 123.0,
      releaseYear: 1991,
      releaseLabel: "1991（劇場版）",
      format: "劇場版",
      canonStatus: "main",
      verdictBadge: "正史（宇宙世紀後期の幕開け）",
      canonReason:
        "シャアの反乱から30年後を描く富野由悠季監督の劇場正史。連邦・ジオンの対立から離れ、小型MS時代と貴族主義（クロスボーン・バンガード）の台頭という宇宙世紀後期の流れを開いた",
      summary:
        "平和が続いていたフロンティア・サイドに、コスモ・バビロニア建国を掲げる武装組織クロスボーン・バンガードが侵攻。工科学生シーブック・アノーは母が設計した新型の小型機F91に乗り、生き別れた恋人セシリーとの再会とコロニー防衛のために戦う",
      highlights: [
        "MSの小型化・ビームシールドなど宇宙世紀後期の技術革新を提示",
        "登場人物が一新され、過去作を観ていなくても入りやすい劇場作品"
      ],
      watchAdvice: "1本の映画（約2時間）で宇宙世紀後期の空気が分かる。漫画『クロスボーン・ガンダム』へ繋がる起点でもある",
      prevIds: ["hathaway-2"],
      nextIds: ["v-gundam"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "formula-fin", primary: "#224B8A", secondary: "#D4A34A" }
    },
    {
      id: "v-gundam",
      title: "機動戦士Vガンダム",
      shortTitle: "Vガンダム",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "late-uc",
      eraCode: "U.C. 0153",
      timelineOrder: 153.0,
      releaseYear: 1993,
      releaseLabel: "1993–1994（TV全51話）",
      format: "TV",
      canonStatus: "main",
      verdictBadge: "正史（TVアニメ宇宙世紀の最遠年代）",
      canonReason:
        "富野由悠季監督による宇宙世紀TVシリーズ最後の正史作品。宇宙世紀のアニメ映像作品では最も未来（U.C. 0153）を描き、衰退した地球連邦と宇宙戦国時代の終着点を示した",
      summary:
        "形骸化した地球連邦政府に代わり、サイド2を拠点とするザンスカール帝国が地球侵攻を開始。東欧で暮らす13歳の少年ウッソ・エヴィンは、レジスタンス組織リガ・ミリティアのVガンダムを託され、戦争の最前線に立たされる",
      highlights: [
        "過去作の登場人物との接点がほぼなく、独立した宇宙世紀末期の物語",
        "光の翼やギロチンなどのモチーフで描く戦争の狂気と命の讃歌"
      ],
      watchAdvice: "宇宙世紀の行き着く先を見届けたい人向け。過去作の知識なしでも物語は追える",
      prevIds: ["gundam-f91"],
      nextIds: ["g-saviour", "g-reco", "turn-a"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "aU_Sy2tX9uM",
        title: "第1話｜Vガンダム【ガンチャン】",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "wing-v", primary: "#1F4E79", secondary: "#C94136" }
    },
    {
      id: "g-saviour",
      title: "G-SAVIOUR（ジーセイバー）",
      shortTitle: "G-SAVIOUR",
      timeline: "uc",
      timelineGroup: "uc",
      ucEra: "late-uc",
      eraCode: "U.C. 0223",
      timelineOrder: 223.0,
      releaseYear: 2000,
      releaseLabel: "2000（20周年記念・日加合作実写TV映画）",
      format: "実写映像",
      canonStatus: "sidestory",
      verdictBadge: "外伝・参考扱い（宇宙世紀最末期の実写作品）",
      canonReason:
        "ガンダム20周年記念の公式実写映像作品で、設定年代はU.C. 0223と宇宙世紀で最も後ろ。近年の公式年表では省略されることも多く、厳密な本流正史というより「公式に制作された宇宙世紀最末期の外伝・参考作」と捉えるのが現実的",
      summary:
        "地球連邦政府が崩壊し、コロニー群が自治領となったU.C. 0223。食糧危機の解決策となる発光生物を巡り、元パイロットのマーク・カランが秘密裏に開発されたモビルスーツ「Gセイバー」で立ち上がる",
      highlights: [
        "地球連邦崩壊後という珍しい時代を描いた実写作品",
        "宇宙世紀年表のトリビアとして語られることの多い異色作"
      ],
      watchAdvice: "宇宙世紀年表を隅々まで追いたい人向け",
      prevIds: ["v-gundam"],
      nextIds: ["g-reco", "turn-a"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "grid-capsule", primary: "#4A5568", secondary: "#2B6CB0" }
    },

    // ================= 遥か未来・収束枠（R.C. / C.C.） =================
    {
      id: "g-reco",
      title: "ガンダム Gのレコンギスタ（TV版 / 劇場版5部作）",
      shortTitle: "Gのレコンギスタ",
      timeline: "rc-cc",
      timelineGroup: "uc",
      ucEra: "late-uc",
      eraCode: "R.C. 1014",
      timelineOrder: 1014.0,
      releaseYear: 2014,
      releaseLabel: "2014–2015（TV全26話） / 2019–2022（劇場版全5部）",
      format: "TV・劇場版",
      canonStatus: "far-future",
      verdictBadge: "遥か未来（宇宙世紀の次世紀・解釈議論あり）",
      canonReason:
        "宇宙世紀の次の「リギルド・センチュリー（R.C.）」を描く富野由悠季総監督作品。公式設定資料等では「宇宙世紀の約1,000年後（『∀ガンダム』の前）」とされる一方、富野監督は後年「∀の500年後」と語っており、両説が併記されることが多い",
      summary:
        "軌道エレベーター「キャピタル・タワー」を守護する候補生ベルリ・ゼナムが、宇宙海賊の少女アイーダ、謎の少女ラライヤ、高性能機G-セルフと出会い、地球と月・金星圏にまたがる「技術禁忌」の真相に迫る",
      highlights: [
        "劇場版5部作で台詞・新作カットが大幅に補われ、物語が分かりやすくなった",
        "宇宙世紀の遺産と「禁忌」を受け継いだ明るい未来世界"
      ],
      watchAdvice: "これから観るなら手直しされた劇場版全5部作がよい",
      prevIds: ["v-gundam"],
      nextIds: ["turn-a"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "lEKHTrq36EE",
        title: "劇場版『Ｇのレコンギスタ Ⅰ』「行け！コア・ファイター」予告編【ガンチャン】",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "elevator-ring", primary: "#2364AA", secondary: "#3DA5D9" }
    },
    {
      id: "turn-a",
      title: "∀ガンダム（ターンエーガンダム）",
      shortTitle: "∀ガンダム",
      timeline: "rc-cc",
      timelineGroup: "uc",
      ucEra: "late-uc",
      eraCode: "C.C. 2345",
      timelineOrder: 2345.0,
      releaseYear: 1999,
      releaseLabel: "1999–2000（TV全50話） / 2002（劇場版2部作）",
      format: "TV・劇場版",
      canonStatus: "far-future",
      verdictBadge: "全ガンダム史の収束点（黒歴史）",
      canonReason:
        "20周年記念作として富野由悠季監督が制作。宇宙世紀だけでなくG・W・Xなどの独立世界線も含む全ガンダムの歴史が「黒歴史」として遥か過去に統合される、メタ構造の収束点",
      summary:
        "産業革命期のような牧歌的文明が営まれる地球「アメリア大陸」に、高度な科学力を持つ月の民「ムーンレィス」が地球帰還を宣言。月の少年ロラン・セアックは、大地から発掘された白い機械人形「∀ガンダム」に乗り、地球と月の共存の道を探る",
      highlights: [
        "シド・ミード氏のメカデザインと菅野よう子氏の音楽",
        "他のガンダムを多く観た後だと「黒歴史」の衝撃が大きい"
      ],
      watchAdvice: "単体でも観られるが、宇宙世紀や90年代のアナザー作品をいくつか観た後だと理解が深まる",
      prevIds: ["v-gundam", "g-reco"],
      nextIds: [],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "butterfly-arc", primary: "#2A5C8A", secondary: "#D4A34A" }
    },

    // ================= アナザーガンダム（独立世界線） =================
    {
      id: "g-gundam",
      title: "機動武闘伝Gガンダム",
      shortTitle: "Gガンダム",
      timeline: "fc",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "F.C. 60",
      timelineOrder: 3001,
      releaseYear: 1994,
      releaseLabel: "1994–1995（TV全49話）",
      format: "TV",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（未来世紀・正史）",
      canonReason:
        "宇宙世紀を離れた初の「アナザーガンダム」。宇宙世紀と無関係の独立世界線（未来世紀 F.C.）で、本作単体で完結した正史",
      summary:
        "各国が宇宙コロニーに移住した未来世紀60年。地球をリングに4年に1度開かれる格闘大会「ガンダムファイト」で、ネオジャパン代表ドモン・カッシュが行方不明の兄とデビルガンダムを追い、世界の強敵と拳を交える",
      highlights: [
        "「ガンダム＝戦争劇」の固定観念を破った熱血カンフー×ロボット活劇",
        "今川泰宏監督による濃い人間ドラマと名台詞"
      ],
      watchAdvice: "予備知識なしで第1話から観られる。戦争ものとは違う作風を観たい時に",
      prevIds: [],
      nextIds: [],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "sunburst-ring", primary: "#B8332A", secondary: "#C89B3C" }
    },
    {
      id: "gundam-w",
      title: "新機動戦記ガンダムW",
      shortTitle: "ガンダムW",
      timeline: "ac",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "A.C. 195",
      timelineOrder: 3101,
      releaseYear: 1995,
      releaseLabel: "1995–1996（TV全49話）",
      format: "TV",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（A.C. 本編正史）",
      canonReason:
        "宇宙世紀とは独立したアフターコロニー（A.C.）世界線の本編正史。続編OVA/劇場版『Endless Waltz』へ直接繋がる",
      summary:
        "地球圏統一連合と特務機関OZの圧政に対抗するため、5人の少年パイロットがそれぞれのガンダムで地球へ降下する「オペレーション・メテオ」を決行。ヒイロ・ユイと平和主義を掲げるリリーナを軸に、戦争と平和を問う群像劇",
      highlights: [
        "5人のガンダムパイロットと哲学的・演劇的な台詞回し",
        "北米など海外でのガンダム人気を決定づけた作品"
      ],
      watchAdvice: "宇宙世紀の知識なしで観られる。完結編『Endless Waltz』までセットで観るとよい",
      prevIds: [],
      nextIds: ["gundam-w-ew"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "MuE40PpUgRA",
        title: "【30th Anniversary】『Mobile Suit Gundam W』Clean Opening \"JUST COMMUNICATION\"",
        channel: "GUNDAM CHANNEL INTL"
      },
      motif: { pattern: "feather-wing", primary: "#1B4965", secondary: "#5FA8D3" }
    },
    {
      id: "gundam-w-ew",
      title: "新機動戦記ガンダムW Endless Waltz",
      shortTitle: "W Endless Waltz",
      timeline: "ac",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "A.C. 196",
      timelineOrder: 3102,
      releaseYear: 1997,
      releaseLabel: "1997（OVA全3話） / 1998（劇場版『特別篇』）",
      format: "OVA・劇場版",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（A.C. 完結編正史）",
      canonReason:
        "TV版『ガンダムW』の1年後を描く公式完結編。機体デザインはカトキハジメ氏がリファインしたが、物語はTV版の直接の続編",
      summary:
        "戦争終結後、太陽へ廃棄されるはずだったガンダムたち。新たな武装蜂起「マリーメイアの乱」が起こり、ヒイロたちは「最後の戦い」として再び立ち上がる",
      highlights: [
        "ウイングガンダムゼロ（EW版）などのリファインデザインと作画",
        "TV版全49話のテーマを締めくくる完結編"
      ],
      watchAdvice: "TV版『ガンダムW』の後に、『特別篇』かOVA全3話を観る",
      prevIds: ["gundam-w"],
      nextIds: [],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "waltz-feather", primary: "#224B8A", secondary: "#8FA8C8" }
    },
    {
      id: "gundam-x",
      title: "機動新世紀ガンダムX",
      shortTitle: "ガンダムX",
      timeline: "aw",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "A.W. 15",
      timelineOrder: 3201,
      releaseYear: 1996,
      releaseLabel: "1996（TV全39話）",
      format: "TV",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（アフターウォー・正史）",
      canonReason:
        "「もし一年戦争級の破局（大量のコロニー落とし）が起きた後だったら？」というテーマを、独立世界線アフターウォー（A.W.）で描いた正史作品。宇宙世紀の直接の続編ではない",
      summary:
        "第7次宇宙戦争で人類の大半が失われてから15年後の荒廃した地球。少年ガロード・ランが少女ティファと出会い、月からのマイクロウェーブでサテライトキャノンを撃つ機体「ガンダムX」と旅立つ",
      highlights: [
        "ポストアポカリプス×ボーイ・ミーツ・ガールの成長物語",
        "「ニュータイプとは何か」に明快な答えを示す構成"
      ],
      watchAdvice: "全39話とやや短く、明るい主人公が好きな人に向く",
      prevIds: [],
      nextIds: [],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "0C5Sqi_vzpY",
        title: "第1話｜ガンダムX【ガンチャン】",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "lunar-beam", primary: "#1D3557", secondary: "#4895EF" }
    },
    {
      id: "gundam-seed",
      title: "機動戦士ガンダムSEED",
      shortTitle: "ガンダムSEED",
      timeline: "ce",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "C.E. 71",
      timelineOrder: 3301,
      releaseYear: 2002,
      releaseLabel: "2002–2003（TV全50話 / HDリマスター全48話）",
      format: "TV",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（C.E. 正史・第1作）",
      canonReason:
        "独立世界線コズミック・イラ（C.E.）の起点となる正史。今観るなら作画修正と再編集を施した「HDリマスター版」が標準",
      summary:
        "遺伝子調整を受けた新人類「コーディネイター（ザフト）」と自然生まれの「ナチュラル（地球連合）」の戦争が激化するC.E. 71。中立コロニーの学生キラ・ヤマトは、親友アスラン・ザラと敵味方に分かれ、ストライクガンダムで大切な人々を守る戦いに巻き込まれる",
      highlights: [
        "初代ガンダムのオマージュを現代的に再構築した王道エンタメ",
        "キラとアスランの対立・共闘、音楽とMS戦が幅広い層に支持された"
      ],
      watchAdvice: "アナザー入門の筆頭候補。今観るならHDリマスター版",
      prevIds: [],
      nextIds: ["seed-destiny"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "seed-burst", primary: "#1D4E89", secondary: "#C94136" }
    },
    {
      id: "seed-destiny",
      title: "機動戦士ガンダムSEED DESTINY",
      shortTitle: "SEED DESTINY",
      timeline: "ce",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "C.E. 73",
      timelineOrder: 3302,
      releaseYear: 2004,
      releaseLabel: "2004–2005（TV全50話 / HDリマスター全50話）",
      format: "TV",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（C.E. 正史・第2作）",
      canonReason:
        "『SEED』の2年後を描くコズミック・イラ正史の続編。『SEED FREEDOM ZERO』と『SEED FREEDOM』へ直接繋がり、SEED系を追うなら必須",
      summary:
        "先の戦争で家族を失ったザフトのパイロット、シン・アスカを新たな視点に据え、再び開戦へ傾く地球連合とプラント、デュランダル議長が掲げる「デスティニープラン」の是非を巡る戦いを描く",
      highlights: [
        "シン・アスラン・キラの3人の視点が交錯する人間ドラマ",
        "劇場版『SEED FREEDOM』へ直結する設定と人物関係"
      ],
      watchAdvice: "『SEED』の後にHDリマスター版で観る",
      prevIds: ["gundam-seed"],
      nextIds: ["seed-stargazer", "seed-freedom-zero", "seed-freedom"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "destiny-wings", primary: "#8B2635", secondary: "#1D4E89" }
    },
    {
      id: "seed-stargazer",
      title: "機動戦士ガンダムSEED C.E.73 -STARGAZER-",
      shortTitle: "STARGAZER",
      timeline: "ce",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "C.E. 73",
      timelineOrder: 3303,
      releaseYear: 2006,
      releaseLabel: "2006（OVA全3話・約45分）",
      format: "OVA",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（C.E. 公式外伝）",
      canonReason:
        "『SEED DESTINY』と同時期、ユニウスセブン落下事件後の地上・宇宙を描く公式外伝OVA。C.E.世界の一般市民や民間技術者の視点を補う",
      summary:
        "深宇宙探査機「スターゲイザー」を開発する民間機関の技術者セレーネと、地球連合の特殊部隊パイロット・スウェン。対照的な2人の運命がC.E. 73の戦火の中で交差する",
      highlights: [
        "約45分の短尺に凝縮したハードな外伝",
        "『SEED DESTINY』の裏の民間人の日常と悲劇を描写"
      ],
      watchAdvice: "『SEED DESTINY』の途中か後に短時間で観られる",
      prevIds: ["seed-destiny"],
      nextIds: ["seed-freedom-zero"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "star-compass", primary: "#2E4057", secondary: "#D4A34A" }
    },
    {
      id: "seed-freedom-zero",
      title: "機動戦士ガンダムSEED FREEDOM ZERO",
      shortTitle: "SEED FREEDOM ZERO",
      timeline: "ce",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "C.E. 73–75（前日譚）",
      timelineOrder: 3304,
      releaseYear: 2027,
      releaseLabel: "2027年1月15日公開予定（劇場版）",
      format: "劇場版",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（C.E. 正史・前日譚新作）",
      canonReason:
        "2026年10月に公開日が発表され、2027年1月15日に劇場公開予定のC.E.正史の最新作。『SEED DESTINY』と『SEED FREEDOM』の間の空白期を描く前日譚",
      summary:
        "『SEED FREEDOM』に至る前史として、世界平和監視機構コンパス創設の背景や、キラ・ラクス・シン・アスランたちの戦いの前夜を描く劇場新作",
      highlights: [
        "『DESTINY』と『FREEDOM』のミッシングリンクを埋める公式前日譚",
        "2027年1月公開予定の新作"
      ],
      watchAdvice: "公開までに『SEED』『SEED DESTINY』『SEED FREEDOM』の3作を観ておくとよい",
      prevIds: ["seed-destiny"],
      nextIds: ["seed-freedom"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "gWI6F3wZkCI",
        title: "【情報解禁】機動戦士ガンダムSEED FREEDOM ZERO",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "zero-ring", primary: "#1A365D", secondary: "#C94136" }
    },
    {
      id: "seed-freedom",
      title: "機動戦士ガンダムSEED FREEDOM",
      shortTitle: "SEED FREEDOM",
      timeline: "ce",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "C.E. 75",
      timelineOrder: 3305,
      releaseYear: 2024,
      releaseLabel: "2024（劇場版）",
      format: "劇場版",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（C.E. 正史・劇場完結級ヒット作）",
      canonReason:
        "『SEED DESTINY』から約20年を経て実現したコズミック・イラ正史の劇場版続編。ガンダムの劇場作品で歴代最高の興行収入を記録",
      summary:
        "C.E. 75、各地で続く紛争を鎮めるため、ラクスを初代総裁とする世界平和監視機構「コンパス」が設立された。キラたちは新興国ファウンデーションから共同作戦を要請されるが、その裏には世界を再び戦乱へ導く策謀があった",
      highlights: [
        "キラ・ラクス・アスラン・シンら主要人物それぞれに見せ場がある構成",
        "TVシリーズ2作を観たファンに向けたカタルシス"
      ],
      watchAdvice: "『SEED』『SEED DESTINY』の2作を観てからだと面白さが増す",
      prevIds: ["seed-destiny", "seed-freedom-zero"],
      nextIds: [],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "t517ZHKqOVY",
        title: "『機動戦士ガンダムSEED FREEDOM』公開記念予告≪新規カット解禁≫",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "freedom-crest", primary: "#1E4D8C", secondary: "#D4A34A" }
    },
    {
      id: "gundam-00",
      title: "機動戦士ガンダム00（ダブルオー）",
      shortTitle: "ガンダム00",
      timeline: "ad",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "A.D. 2307–2312",
      timelineOrder: 3401,
      releaseYear: 2007,
      releaseLabel: "2007–2009（1st/2nd Season 全50話）",
      format: "TV",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（西暦 A.D. 正史）",
      canonReason:
        "現実世界の延長である「西暦（A.D.）」を初めて年号に採用した独立世界線の本編正史。劇場版で完結する",
      summary:
        "化石燃料が枯渇し、3つの巨大国家群が太陽光発電システムを巡って紛争を続ける西暦2307年。私設武装組織「ソレスタルビーイング」は、刹那・F・セイエイら4人のガンダムマイスターを投入し、「戦争根絶のための武力介入」という矛盾した計画を始める",
      highlights: [
        "現代の国際政治・エネルギー問題・テロリズムを想起させる世界設計",
        "1stシーズンから2ndシーズンへの展開と高い作画水準"
      ],
      watchAdvice: "初心者に勧められることの多い作品。劇場版まで観て物語が完結する",
      prevIds: [],
      nextIds: ["gundam-00-movie"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "MQIKPbgBTJ4",
        title: "「機動戦士ガンダム00」10周年オフィシャルPV",
        channel: "BandaiChannel / バンダイチャンネル公式"
      },
      motif: { pattern: "orbital-elevator", primary: "#1B5E7A", secondary: "#2E8B57" }
    },
    {
      id: "gundam-00-movie",
      title: "劇場版 機動戦士ガンダム00 -A wakening of the Trailblazer-",
      shortTitle: "劇場版ガンダム00",
      timeline: "ad",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "A.D. 2314",
      timelineOrder: 3402,
      releaseYear: 2010,
      releaseLabel: "2010（劇場版）",
      format: "劇場版",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（西暦 A.D. 完結編正史）",
      canonReason:
        "TV版『ガンダム00』の2年後を描く新作の完結編。ガンダム映像作品で初めて「地球外生命体との対話」を正面から扱った",
      summary:
        "イノベイターとして覚醒しつつある刹那たちの前に、木星圏から飛来した金属生命体「ELS」が出現。人類存亡の危機の中、武力ではなく「来るべき対話」を果たすための決戦が始まる",
      highlights: [
        "「相互理解」というガンダムの普遍のテーマをSFとして突き詰めた完結編",
        "TVシリーズ2期の伏線を回収する構成"
      ],
      watchAdvice: "TV版『ガンダム00』全50話の後に観る",
      prevIds: ["gundam-00"],
      nextIds: [],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "quantum-flower", primary: "#1E6091", secondary: "#3A9679" }
    },
    {
      id: "gundam-age",
      title: "機動戦士ガンダムAGE",
      shortTitle: "ガンダムAGE",
      timeline: "ag",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "A.G. 115–164",
      timelineOrder: 3501,
      releaseYear: 2011,
      releaseLabel: "2011–2012（TV全49話 / OVA『MEMORY OF EDEN』）",
      format: "TV",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（A.G. 三世代正史）",
      canonReason:
        "独立世界線アドバンスド・ジェネレーション（A.G.）の正史。フリット、アセム、キオのアスノ家三世代にわたる100年戦争を1本のTVシリーズで描く",
      summary:
        "謎の敵UE（ヴェイガン）の襲撃で母を失った少年フリットは、一族に伝わる設計図「AGEデバイス」からガンダムを建造。戦いは息子アセム、孫キオへと受け継がれ、世代を超えて敵の真実と向き合う",
      highlights: [
        "主人公が世代交代していく大河ドラマ形式",
        "第2世代（アセム編）を再構成したOVA『MEMORY OF EDEN』は評価が高い"
      ],
      watchAdvice: "宇宙世紀の予備知識は不要。家族の物語・世代交代のドラマに興味がある人向け",
      prevIds: [],
      nextIds: [],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "three-gen", primary: "#224B8A", secondary: "#C45B2C" }
    },
    {
      id: "ibo",
      title: "機動戦士ガンダム 鉄血のオルフェンズ",
      shortTitle: "鉄血のオルフェンズ",
      timeline: "pd",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "P.D. 323–325",
      timelineOrder: 3601,
      releaseYear: 2015,
      releaseLabel: "2015–2017（第1期・第2期 全50話）",
      format: "TV",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（P.D. 本編正史）",
      canonReason:
        "ポスト・ディザスター（P.D.）世界線の本編正史。ビーム兵器ではなく質量兵器（メイスや実弾）主体の戦闘と、少年兵の生き様を描く",
      summary:
        "地球圏から搾取される火星都市クリュセで、民間警備会社の少年兵だった三日月・オーガスとオルガ・イツカたちが独立組織「鉄華団」を旗揚げ。火星独立運動の象徴クーデリアを地球へ護衛する任務を機に、激動の時代を駆け上がる",
      highlights: [
        "質量兵器による打撃アクションと、家族のような絆で結ばれた少年たちの生き様",
        "予備知識不要で、第1話から引き込まれる"
      ],
      watchAdvice: "ビーム兵器中心ではない硬派なバトルや任侠・群像ドラマが好きな人向け",
      prevIds: [],
      nextIds: ["ibo-urdr-hunt"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "_KpPgc7cOPI",
        title: "『機動戦士ガンダム 鉄血のオルフェンズ』第1期ダイジェスト",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "iron-flower", primary: "#8C2D2D", secondary: "#5C4033" }
    },
    {
      id: "ibo-urdr-hunt",
      title: "機動戦士ガンダム 鉄血のオルフェンズ ウルズハント",
      shortTitle: "ウルズハント",
      timeline: "pd",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "P.D. 323",
      timelineOrder: 3602,
      releaseYear: 2025,
      releaseLabel: "2025年10月劇場公開（特別編集版『小さな挑戦者の軌跡』）",
      format: "劇場版",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（P.D. 公式外伝）",
      canonReason:
        "『鉄血のオルフェンズ』第1期と第2期の間を舞台に、金星圏を巡る別視点の冒険を描く公式スピンオフ。アプリ配信のストーリーを劇場用特別編集版として映像化（10周年記念短編『幕間の楔』同時上映）",
      summary:
        "金星に浮かぶラドニッツァ・コロニーで育った少年ウィスタリオ・アファムが、莫大な賞金を懸けたレース「ウルズハント」の案内人コルナルと出会い、ガンダム・端白星と宇宙へ旅立つ",
      highlights: [
        "『鉄血』本編では描かれなかった金星圏と厄祭戦時代のガンダム・フレームの謎に迫る",
        "10周年記念短編『幕間の楔』で鉄華団メンバーの新たな一幕も描かれた"
      ],
      watchAdvice: "『鉄血のオルフェンズ』第1期の後に観ると世界観の広がりが分かる",
      prevIds: ["ibo"],
      nextIds: [],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "Gv747LpoEiY",
        title: "特報PV｜機動戦士ガンダム 鉄血のオルフェンズ ウルズハント",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "venus-frame", primary: "#9C4221", secondary: "#2C5282" }
    },
    {
      id: "witch-from-mercury",
      title: "機動戦士ガンダム 水星の魔女",
      shortTitle: "水星の魔女",
      timeline: "as",
      timelineGroup: "alternate",
      ucEra: null,
      eraCode: "A.S. 122（PROLOGUEはA.S. 101）",
      timelineOrder: 3701,
      releaseYear: 2022,
      releaseLabel: "2022–2023（PROLOGUE＋全24話）",
      format: "TV",
      canonStatus: "alternate",
      verdictBadge: "独立世界線（アド・ステラ正史）",
      canonReason:
        "巨大企業群が宇宙を支配する時代「アド・ステラ（A.S.）」の独立正史。シリーズ初の女性単独主人公と学園決闘の導入から、企業戦争と親子の呪縛へ展開する",
      summary:
        "辺境の水星からアスティカシア高等専門学園へ編入した少女スレッタ・マーキュリーは、モビルスーツ「ガンダム・エアリアル」で、グループ総裁の娘ミオリネ・レンブランの婚約者（ホルダー）となる決闘に勝利。やがて学園の外の巨大企業間の陰謀と、エアリアルの秘密に直面する",
      highlights: [
        "前日譚「PROLOGUE」＋全24話の見やすい分量と緻密な伏線",
        "SNSで考察が盛り上がった、親しみやすい導入"
      ],
      watchAdvice: "令和のガンダム入門に向く1本。前日譚「PROLOGUE」から第1話へ進む順が定番",
      prevIds: [],
      nextIds: [],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "flgHot9HJsc",
        title: "『機動戦士ガンダム 水星の魔女』 前日譚「PROLOGUE」冒頭5分",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "permet-shell", primary: "#A6324B", secondary: "#275D7A" }
    },

    // ================= ビルド系（ガンプラ世界線） =================
    {
      id: "build-fighters",
      title: "ガンダムビルドファイターズ / トライ",
      shortTitle: "ビルドファイターズ",
      timeline: "build",
      timelineGroup: "build",
      ucEra: null,
      eraCode: "ガンプラバトル世界線",
      timelineOrder: 4001,
      releaseYear: 2013,
      releaseLabel: "2013–2015（無印25話 / トライ25話）",
      format: "TV",
      canonStatus: "build",
      verdictBadge: "ビルド系（ガンプラ競技世界線）",
      canonReason:
        "戦争劇ではなく「ガンプラを動かして戦う世界大会」が題材の独立系統。歴代シリーズへのオマージュが随所にある",
      summary:
        "ガンプラ制作の腕に秀でた少年イオリ・セイと、操縦技術に優れた謎の少年レイジがタッグを組み、ガンプラバトル世界選手権の頂点を目指す熱血アニメ（続編『トライ』は7年後の3対3チーム戦）",
      highlights: [
        "歴代MSを改造したカスタム機同士のバトル",
        "人が死なない明るい作風で、バトル演出の熱量はシリーズ随一"
      ],
      watchAdvice: "他のガンダムを知らなくてもホビーアニメとして観られるが、歴代作を知っていると小ネタが分かる",
      prevIds: [],
      nextIds: ["build-divers"],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "arena-hex", primary: "#1D6FA5", secondary: "#D97706" }
    },
    {
      id: "build-divers",
      title: "ガンダムビルドダイバーズ / Re:RISE",
      shortTitle: "ビルドダイバーズ / Re:RISE",
      timeline: "build",
      timelineGroup: "build",
      ucEra: null,
      eraCode: "GBN仮想空間世界線",
      timelineOrder: 4002,
      releaseYear: 2018,
      releaseLabel: "2018（無印25話） / 2019–2020（Re:RISE 全26話）",
      format: "TV・配信",
      canonStatus: "build",
      verdictBadge: "ビルド系（電脳空間GBN・独立軸）",
      canonReason:
        "『ビルドファイターズ』とも別の世界線で、オンラインVRゲーム「GBN」が舞台のシリーズ。続編『Re:RISE』は本格的なSFストーリーに発展し、評価が高い",
      summary:
        "ネットワーク空間でガンプラを使ったミッションを楽しむ「GBN」で仲間と成長する『ビルドダイバーズ』と、2年後の新チームが「ゲームの向こう側にある本物の命」と向き合う『Re:RISE』",
      highlights: [
        "『Re:RISE』はビルド系ながら本格SF冒険譚として完成度が高い",
        "無印を観ておくと『Re:RISE』後半の展開がより分かる"
      ],
      watchAdvice: "ビルド系で重厚な物語を求めるなら、無印→『Re:RISE』の順で観る",
      prevIds: ["build-fighters"],
      nextIds: ["build-metaverse"],
      officialUrl: "https://gundam-official.com/",
      youtube: {
        id: "9RJVWsFsU00",
        title: "第1話｜ビルドダイバーズ【ガンチャン】",
        channel: "ガンダムチャンネル"
      },
      motif: { pattern: "network-orbit", primary: "#226F8C", secondary: "#3A9679" }
    },
    {
      id: "build-metaverse",
      title: "ガンダムビルドメタバース",
      shortTitle: "ビルドメタバース",
      timeline: "build",
      timelineGroup: "build",
      ucEra: null,
      eraCode: "10周年記念クロスオーバー",
      timelineOrder: 4003,
      releaseYear: 2023,
      releaseLabel: "2023（全3話・配信）",
      format: "配信",
      canonStatus: "build",
      verdictBadge: "ビルド系（10周年記念オールスター）",
      canonReason:
        "ビルドシリーズ10周年記念の全3話のクロスオーバー作品。歴代ビルド系キャラクターが集結する",
      summary:
        "ハワイでガンプラに親しむ少年ホウジョウ・リオが、新たなメタバース空間で歴代ビルドシリーズの強豪たちと出会い、ガンプラバトルを知っていく記念短編",
      highlights: [
        "『ファイターズ』『ダイバーズ』の垣根を越えた共演",
        "全3話で短時間で観られる10周年記念作"
      ],
      watchAdvice: "『ビルドファイターズ』や『ビルドダイバーズ』の後に観る",
      prevIds: ["build-divers"],
      nextIds: [],
      officialUrl: "https://gundam-official.com/",
      youtube: null,
      motif: { pattern: "meta-prism", primary: "#2B59C3", secondary: "#C89B3C" }
    }
  ];

  // おすすめ視聴ルート（クリックでタイムライン上でハイライト可能）
  const WATCH_ROUTES = [
    {
      id: "uc-core",
      title: "宇宙世紀・王道本流ルート",
      tag: "迷ったらこれ",
      duration: "まずは劇場版中心で最短履修",
      summary:
        "宇宙世紀の「正史の幹」を最短で追うコース。初代（劇場版三部作）から、アムロとシャアの決着、その先の時代まで通して観る",
      steps: [
        { workId: "first-gundam", note: "劇場版三部作なら約7時間で一年戦争の核を把握" },
        { workId: "z-gundam", note: "TV版でグリプス戦役とティターンズ・シャアの変化を追う" },
        { workId: "zz-gundam", note: "ハマーン戦争の決着（UCへ繋ぐなら特に重要）" },
        { workId: "chars-counterattack", note: "アムロとシャアの最終決着。以降の宇宙世紀すべての前提" },
        { workId: "gundam-uc", note: "OVA全7話でラプラス事変と宇宙世紀100年の総括へ" },
        { workId: "hathaway-1", note: "最新本流 U.C. 0105 へ突入（続けて第2部『キルケーの魔女』へ）" },
        { workId: "hathaway-2", note: "2026年公開の第2部でマフティー動乱の核心へ" }
      ]
    },
    {
      id: "oyw-deep",
      title: "一年戦争（U.C. 0079）じっくり深掘りルート",
      tag: "ミリタリー・戦記派",
      duration: "初代＋外伝・別解釈を比較",
      summary:
        "シリーズ最大の戦場「一年戦争」を多角的に観るコース。正史の本編を押さえた上で、前線兵士・市民・ジオン視点・IF分岐の違いを比べる",
      steps: [
        { workId: "first-gundam", note: "すべての基準点となる本流の一年戦争を把握" },
        { workId: "08ms-team", note: "東南アジア戦線の泥臭い陸戦外伝（全12話規模）" },
        { workId: "0080-war-in-the-pocket", note: "終戦直前の中立コロニーを描く全6話の反戦名作" },
        { workId: "requiem-for-vengeance", note: "ジオン兵の視点で「白い悪魔」の恐怖を描く全6話" },
        { workId: "the-origin", note: "安彦良和氏の再解釈で一年戦争開戦前夜を辿る" },
        { workId: "gquuuuuux", note: "「もしジオンが勝っていたら」のU.C. 0085 IF世界線へ" }
      ]
    },
    {
      id: "beginner-au",
      title: "予備知識ゼロ・独立世界線から入るルート",
      tag: "完全初心者向け",
      duration: "どれか1シリーズから始める",
      summary:
        "「宇宙世紀は長すぎる…」という人向け。過去作の知識が不要な独立世界線（アナザー）の代表作から、好みのジャンルで選ぶ",
      steps: [
        { workId: "witch-from-mercury", note: "最新世代の入門筆頭。PROLOGUE＋全24話で見やすい" },
        { workId: "gundam-00", note: "現代に近い西暦舞台。硬派なSF・国際政治ドラマ派に" },
        { workId: "gundam-seed", note: "王道エンタメ＆人間ドラマ派に。劇場版『FREEDOM』まで直結" },
        { workId: "ibo", note: "実弾と近接戦の群像劇が好きな人に" }
      ]
    },
    {
      id: "modern-2020s",
      title: "2020年代の話題作・最新作ルート",
      tag: "今話題のガンダム",
      duration: "2021〜2027年公開の注目作",
      summary:
        "近年話題になった劇場版・配信・TVの新作を横断するコース。正史・IF・アナザーの現在地が分かる",
      steps: [
        { workId: "witch-from-mercury", note: "2022–2023年、新世代ファンを開拓したアド・ステラ正史" },
        { workId: "seed-freedom", note: "2024年、歴代最高興収を記録したC.E.劇場作" },
        { workId: "requiem-for-vengeance", note: "2024年、Unreal Engine 5で描くジオン視点の一年戦争" },
        { workId: "gquuuuuux", note: "2025年、カラー×サンライズによるIF宇宙世紀" },
        { workId: "hathaway-2", note: "2026年公開、『閃光のハサウェイ』の第2部" },
        { workId: "seed-freedom-zero", note: "2027年1月公開予定、『SEED FREEDOM』前日譚" }
      ]
    }
  ];

  // 「正史とは何か？」解説データ
  const CANON_PRINCIPLES = [
    {
      number: "01",
      title: "基本原則：「公式に映像化された作品が公式」",
      body:
        "サンライズ（現・バンダイナムコフィルムワークス）は、小説・漫画・ゲームを含む多数のメディア展開の中で「映像化された作品が公式（Official）」という実務上の目安を示してきた。ただし、すべての映像作品が矛盾なく1本の直線に並ぶという意味ではない"
    },
    {
      number: "02",
      title: "同じ宇宙世紀でも「本流」「外伝」「パラレル・IF」が枝分かれする",
      body:
        "TV版『初代』→『Ζ』→『ΖΖ』→『逆襲のシャア』→『UC』→『NT』→『閃光のハサウェイ』→『F91』→『V』を「本流」とし、細部の設定を再構築した『THE ORIGIN』『サンダーボルト』、歴史自体が分岐する『GQuuuuuuX』をパラレル・IF枠と整理すると迷わない"
    },
    {
      number: "03",
      title: "TV版と劇場版・小説版の違いに注意",
      body:
        "『Ζガンダム』の劇場版三部作は結末がTV版から変わり、『ΖΖ』へ直接繋がらない。『閃光のハサウェイ』は原作小説が小説版『ベルトーチカ・チルドレン』の続編だったが、アニメ映画版は劇場版『逆襲のシャア』の続編として接続するよう整えられている"
    },
    {
      number: "04",
      title: "アナザーガンダムは「外伝」ではなく「別の正史」",
      body:
        "『SEED』『00』『鉄血のオルフェンズ』『水星の魔女』などのアナザー系は宇宙世紀の外伝ではなく、それぞれ独立した年号と正史を持つ別世界。ただし『∀ガンダム』だけは、それらすべての歴史が遥か過去（黒歴史）として収束するメタ的な終着点として設計されている"
    }
  ];

  // 特別ダイジェスト公式動画（宇宙世紀の全体復習用）
  const SPECIAL_VIDEO = {
    id: "wJlxy2KjoPQ",
    title: "『機動戦士ガンダム 光る命 Chronicle U.C.』＜編集版＞",
    channel: "ガンダムチャンネル",
    description:
      "宇宙世紀の歴史を振り返る公式特別映像の編集版。公式YouTubeチャンネルの埋め込みで表示し、公式サイトの画像は転載しない"
  };

  return {
    CANON_META,
    TIMELINES,
    UC_ERAS,
    WORKS,
    WATCH_ROUTES,
    CANON_PRINCIPLES,
    SPECIAL_VIDEO
  };
})();
