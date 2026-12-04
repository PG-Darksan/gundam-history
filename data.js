// =============================================================================
// ガンダムシリーズ時系列・正史アーカイブ — 作品データベース
// ※ すべての解説テキストはオリジナルで書き起こしています。
// ※ 公式サイト画像の転載・直リンクは一切行わず、検証済みの公式YouTube動画IDと
//    公式サイトへの通常リンクのみを保持しています。
// =============================================================================

window.GUNDAM_ARCHIVE = (() => {
  const CANON_META = {
    main: {
      id: "main",
      label: "宇宙世紀・本流正史",
      shortLabel: "本流正史",
      tone: "main",
      description:
        "宇宙世紀（U.C.）の主軸となる映像作品群。TV・劇場版を起点に、後の年代の歴史的前提として直接引き継がれる中核ラインです。"
    },
    sidestory: {
      id: "sidestory",
      label: "宇宙世紀・外伝 / 並走",
      shortLabel: "外伝・並走",
      tone: "sidestory",
      description:
        "本流と同じ宇宙世紀の別戦線や幕間を描く公式映像作品。細部の解釈差を含みつつ、基本的に本流の歴史と並走する位置づけです。"
    },
    parallel: {
      id: "parallel",
      label: "宇宙世紀・パラレル / IF",
      shortLabel: "パラレル・IF",
      tone: "parallel",
      description:
        "宇宙世紀を舞台にしながらも、歴史の分岐・設定再構築・結末変更などにより本流とは別の枝（IF・別解釈）として扱われる公式映像作品です。"
    },
    "far-future": {
      id: "far-future",
      label: "遥か未来・収束枠",
      shortLabel: "遥か未来・収束",
      tone: "future",
      description:
        "宇宙世紀の遥か未来、あるいは歴代ガンダム全体の歴史が収束する時代を描く作品群。作品の前後順をめぐる公式・監督間の解釈差も大きな見どころです。"
    },
    alternate: {
      id: "alternate",
      label: "独立世界線（アナザー）",
      shortLabel: "独立世界線",
      tone: "alternate",
      description:
        "宇宙世紀とは独立した年号・世界観を持つシリーズ。宇宙世紀との直接の繋がりはなく、それぞれの世界線の中で独立した正史を形成しています。"
    },
    build: {
      id: "build",
      label: "ビルド系（ガンプラ世界）",
      shortLabel: "ビルド系",
      tone: "build",
      description:
        "戦争劇ではなく、ガンプラバトルや仮想空間での冒険を描く独立系統。歴代シリーズの機体がオマージュとして登場する祝祭的な世界線です。"
    }
  };

  const TIMELINES = [
    {
      id: "uc",
      code: "U.C.",
      name: "宇宙世紀",
      enName: "Universal Century",
      group: "uc",
      summary: "1979年の第1作から続く最長・最大の本流世界線。一年戦争を起点に100年以上の興亡が描かれます。",
      span: "U.C. 0068 – U.C. 0223"
    },
    {
      id: "rc-cc",
      code: "R.C. / C.C.",
      name: "リギルド / 正暦",
      enName: "Regild & Correct Century",
      group: "uc",
      summary: "宇宙世紀の遥か先（Gのレコンギスタ）と、全ガンダム史が「黒歴史」として収束する正暦（∀ガンダム）。",
      span: "R.C. 1014 / C.C. 2345"
    },
    {
      id: "fc",
      code: "F.C.",
      name: "未来世紀",
      enName: "Future Century",
      group: "alternate",
      summary: "国家間戦争の代わりに「ガンダムファイト」で覇権を競う熱血格闘世界線（Gガンダム）。",
      span: "F.C. 60"
    },
    {
      id: "ac",
      code: "A.C.",
      name: "アフターコロニー",
      enName: "After Colony",
      group: "alternate",
      summary: "地球圏統一連合とコロニーの対立、そして「完全平和主義」を問う群像劇（ガンダムW）。",
      span: "A.C. 195 – 196"
    },
    {
      id: "aw",
      code: "A.W.",
      name: "アフターウォー",
      enName: "After War",
      group: "alternate",
      summary: "大規模なコロニー落とし後の荒廃した地球で、ニュータイプの意味を問い直す世界線（ガンダムX）。",
      span: "A.W. 15"
    },
    {
      id: "ce",
      code: "C.E.",
      name: "コズミック・イラ",
      enName: "Cosmic Era",
      group: "alternate",
      summary: "遺伝子調整された「コーディネイター」と「ナチュラル」の対立を描く21世紀最大の人気系統（SEED系）。",
      span: "C.E. 71 – 75"
    },
    {
      id: "ad",
      code: "A.D.",
      name: "西暦",
      enName: "Anno Domini",
      group: "alternate",
      summary: "現実の延長線上にある西暦2307年。軌道エレベーターと武力介入による紛争根絶を描く（ガンダム00）。",
      span: "A.D. 2307 – 2314"
    },
    {
      id: "ag",
      code: "A.G.",
      name: "アドバンスド・ジェネレーション",
      enName: "Advanced Generation",
      group: "alternate",
      summary: "親子三世代・100年にわたる大河ドラマとして描かれる独立世界線（ガンダムAGE）。",
      span: "A.G. 115 – 164"
    },
    {
      id: "pd",
      code: "P.D.",
      name: "ポスト・ディザスター",
      enName: "Post Disaster",
      group: "alternate",
      summary: "厄祭戦後の火星と地球圏で、少年兵たちの居場所と生き様を泥臭く描く世界線（鉄血のオルフェンズ）。",
      span: "P.D. 323 – 325"
    },
    {
      id: "as",
      code: "A.S.",
      name: "アド・ステラ",
      enName: "Ad Stella",
      group: "alternate",
      summary: "巨大企業群が経済圏を支配する宇宙時代。学園決闘と企業陰謀が交錯する最新独立世界線（水星の魔女）。",
      span: "A.S. 101 – 122"
    },
    {
      id: "build",
      code: "BUILD",
      name: "ビルド系（ガンプラ）",
      enName: "Build Series",
      group: "build",
      summary: "現実世界に近い舞台でガンプラバトルや電脳空間の冒険を描く競技・ホビー系シリーズ。",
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
        "安彦良和氏によるリメイク漫画の過去編を映像化した公式作品ですが、モビルスーツ開発史やシャアの経歴・ガンタンク初期型などの設定が1979年のTV版『機動戦士ガンダム』と大きく異なります。そのため「正史の前日譚」としてそのまま接続するのではなく、安彦氏による再解釈（オリジン版宇宙世紀）として捉えるのが正確です。",
      summary:
        "ジオン・ズム・ダイクンの急死から始まり、キャスバル（後のシャア・アズナブル）とアルテイシア（セイラ）の流転、ザビ家の権力掌握、そしてルウム戦役に至る一年戦争開戦前夜を重厚な政治劇として描きます。",
      highlights: [
        "シャアが「赤い彗星」となるまでの軌跡を圧倒的作画で映像化",
        "一年戦争開戦の背景（ルウム戦役・コロニー落とし）が立体的に理解できる",
        "TV版1stと細部設定が異なるため、比較しながら観ると違いが面白い"
      ],
      watchAdvice: "1stガンダム視聴後に「もう一つの開戦前史」として観るのがおすすめ（先に見ても理解はしやすいが設定差に注意）。",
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
        "すべての宇宙世紀作品の基準点となる絶対的正史です。なおTV版と劇場版三部作では一部兵器（Gアーマー vs コア・ブースターなど）やエピソード構成に差がありますが、後続の『Ζ』以降は主に劇場版のニュアンスを強く引き継ぎつつ、両者を大枠として正史の出発点としています。",
      summary:
        "スペースコロニーへの移民が始まって約80年。地球連邦政府からの独立を掲げたジオン公国との「一年戦争」の最中、サイド7の少年アムロ・レイが最新鋭モビルスーツ「ガンダム」に乗り込み、ホワイトベースの仲間たちと過酷な戦場を生き抜く物語。",
      highlights: [
        "「リアルロボットアニメ」の礎を築いた人間ドラマと戦争描写",
        "アムロとシャアの宿命、ニュータイプ概念の誕生という宇宙世紀の核を提示",
        "時間がない場合は劇場版三部作（Ⅰ・Ⅱ哀・戦士・Ⅲめぐりあい宇宙）で本流を押さえられる"
      ],
      watchAdvice: "宇宙世紀に入るなら最初に押さえたい必須作。劇場版三部作なら約7時間で一年戦争の幹を一気に履修できます。",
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
        "一年戦争の裏側で実戦投入された試作兵器と現場兵士たちの悲哀を描く公式フル3DCG外伝。本編の有名な会戦（ルウム戦役、オデッサ、ア・バオア・クーなど）と同時期に並走する設定で、宇宙世紀のミリタリー的な厚みを補強する外伝枠です。",
      summary:
        "ジオン公国軍第603技術試験隊の視点から試作兵器の運命を追う『1年戦争秘録』『黙示録0079』、および地球連邦軍の視点から陸戦の恐怖を描く『重力戦線』の三部構成からなるオムニバス戦記。",
      highlights: [
        "ヅダ、ヒルドルブ、ビグ・ラングなど歴史の闇に消えた試作機が主役",
        "英雄ではない一兵卒の目線で一年戦争の残酷さを描写"
      ],
      watchAdvice: "初代ガンダム視聴後に観ると、ルウム戦役やオデッサ作戦の裏話として深く楽しめます。",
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
        "初代ガンダムと同時期の東南アジア戦線を描く代表的な宇宙世紀外伝。ニュータイプが登場しない泥臭い地上戦として本流と矛盾なく並走しており、公式年表にも定番として組み込まれています。",
      summary:
        "地球連邦軍の若き士官シロー・アマダが、量産型陸戦機を駆る第08MS小隊の隊長として密林のゲリラ戦に身を投じる中、ジオン軍の女性パイロット・アイナとの禁断の出会いを経て「敵を倒すだけではない戦い方」を模索する物語。",
      highlights: [
        "泥と汗にまみれた重量感ある陸戦MS描写（グフ・カスタム戦は屈指の名場面）",
        "12話規模で完結し、初代ガンダムの知識が浅くても単体で楽しみやすい"
      ],
      watchAdvice: "ミリタリー色の強い戦記ドラマが好きな人に最適。初代視聴後なら時代背景がさらに鮮明になります。",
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
        "一年戦争開戦から11か月後のヨーロッパ戦線（オデッサ作戦前後）をジオン側から描く公式外伝映像作品です。大枠は一年戦争正史に並走しますが、ガンダムEXの投入時期や兵器・戦局の細部描写にはUnreal Engine 5による国際共同制作ならではの独自アレンジも含まれます。",
      summary:
        "東欧のジオン軍基地が連邦軍に奪還される中、レッド・ウルフ隊を率いる女性パイロット・ソラリは、戦場に突如現れた「白い悪魔（ガンダムEX）」の圧倒的脅威に立ち向かいながら、仲間たちと撤退戦を戦い抜きます。",
      highlights: [
        "ジオン兵の視点から見た「恐怖の象徴としてのガンダム」を徹底描写",
        "全6話（約3時間）のコンパクトな構成で欧州戦線の緊迫感を体感できる"
      ],
      watchAdvice: "初代ガンダムのオデッサ作戦前後を知っているとより面白いですが、単体の戦争サスペンスとしても鑑賞可能です。",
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
        "TV版『機動戦士ガンダム』第15話を安彦良和監督が長編映画化した作品ですが、ホワイトベースの航路や時系列（ジャブロー防衛戦後・オデッサ前）、機体デザイン（スレッガーの搭乗機など）が『THE ORIGIN』世界線に準拠しているため、TV版正史とは少し異なるオリジン系パラレルとして位置づけられます。",
      summary:
        "残置諜者の掃討任務で「帰らずの島」へ降り立ったアムロは、脱走兵ククルス・ドアンと20人の戦争孤児たちと出会う。戦う理由と戦争の傷跡を見つめ直す一年戦争の一幕。",
      highlights: [
        "TV版第15話のドラマを現代作画で大きく拡張した人間ドラマ",
        "『THE ORIGIN』から続く安彦宇宙世紀の集大成的映像作品"
      ],
      watchAdvice: "初代ガンダムまたは『THE ORIGIN』視聴後に、番外的な劇場体験として楽しむのがおすすめです。",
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
        "シリーズ初のOVA作品として制作され、一年戦争終結直前のサイド6を舞台に描かれる名作外伝。宇宙世紀正史の裏側で起きた小規模な極秘作戦という構成のため、本流の歴史と矛盾せず高く評価されています。",
      summary:
        "戦争を格好いいものと憧れる中立コロニーの小学生アルは、新型ガンダム破壊任務のために潜入したジオン軍の若き兵士バーニィと心を通わせる。やがてクリスマスの戦火が、少年たちの日常を容赦なく引き裂いていく。",
      highlights: [
        "全6話の短さながら、シリーズ屈指の反戦メッセージと余韻を残す傑作",
        "兵士ではなく「市井の子ども」の視点から戦争の愚かさを描く"
      ],
      watchAdvice: "全6話で完結するため、宇宙世紀外伝の最初の1本としても非常にすすめやすい名作です。",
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
        "太田垣康男氏の漫画を原作とし、原作側・制作側ともに「本流の細かい設定に縛られない独自解釈の宇宙世紀（アナザーU.C.）」として展開しています。兵器設計や戦後の勢力図（南洋同盟など）が正史と大きく異なるためパラレル枠に分類されます。",
      summary:
        "破壊されたコロニーの残骸が放電し続ける「サンダーボルト宙域」で、連邦軍のイオ・フレミングとジオン軍のリビング・デッド師団のダリル・ローレンツが、ジャズとポップスが鳴り響く極限の戦場で宿命の死闘を繰り広げます。",
      highlights: [
        "ジャズ音楽と超高密度なメカ作画が融合した圧倒的な映像美",
        "正史との整合を気にせず、ハードボイルドな別軸宇宙世紀として楽しめる"
      ],
      watchAdvice: "劇場編集版『DECEMBER SKY』『BANDIT FLOWER』の2本でテンポよく鑑賞できます。",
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
        "初代ガンダム（U.C. 0079）と『Ζガンダム』（U.C. 0087）の間をつなぎ、地球連邦軍の精鋭組織「ティターンズ」結成の引き金となった「デラーズ紛争」を描く公式OVAです。後付け作品ゆえ初代やΖと細部の歴史感にズレが指摘されることもありますが、公式年表では最重要の橋渡し外伝として組み込まれています。",
      summary:
        "一年戦争から3年後。ジオン残党デラーズ・フリートのアナベル・ガトーによって核弾頭搭載のガンダム試作2号機が強奪される。若きテストパイロットのコウ・ウラキは試作1号機で追撃するが、事態は連邦内部の権力闘争を巻き込む大事件へ発展します。",
      highlights: [
        "90年代セルアニメ最高峰のメカアクションとミリタリー演出",
        "『Ζガンダム』のティターンズ誕生の背景がわかる重要エピソード"
      ],
      watchAdvice: "時系列は『Ζ』の前ですが、放送順通り『Ζ』を先に観てから観るとラストの衝撃がより大きくなります。",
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
        "スタジオカラーとサンライズが共同制作した公式テレビシリーズ。「もしU.C. 0079のサイド7で、アムロではなくシャアが白いガンダムを奪取し、一年戦争でジオン公国が勝利していたら？」という明確な歴史分岐から始まるIF宇宙世紀（パラレルワールド）です。正史の『Ζガンダム』とは別の歴史軸を辿ります。",
      summary:
        "ジオン独立戦争から数年後の宇宙世紀0085年。サイド6のコロニーで平穏に暮らしていた女子高生アマテ・ユズリハ（マチュ）は、戦争難民の少女ニャアンとの出会いをきっかけに、非合法なモビルスーツ決闘競技「クランバトル」に謎の最新鋭機「GQuuuuuuX」で巻き込まれていく。",
      highlights: [
        "初代ガンダムの常識を覆す「ジオン勝利後の宇宙世紀」という大胆なIF設定",
        "スタジオカラー×サンライズによる新世代の映像表現と全12話の濃密な展開",
        "初代ガンダムを事前に知っていると、歴史改変の妙味が何倍にも膨らむ"
      ],
      watchAdvice: "単体でも観られますが、初代ガンダム（劇場版三部作でも可）を履修してから観るとIF分岐の仕掛けを最大限に楽しめます。",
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
        "初代ガンダムの正当な続編として『ΖΖ』『逆襲のシャア』へ直結する宇宙世紀正史の中核です。なお、2005–2006年公開の劇場版三部作『A New Translation』は結末が大きく変更されており『ΖΖ』にそのまま繋がらないため、本流正史としてはTV版を基準とするのが一般的です。",
      summary:
        "一年戦争から7年後。ジオン残党狩りを名目に権力を肥大化させた地球連邦軍の特務部隊「ティターンズ」に対し、反地球連邦組織「エゥーゴ」が蜂起。巻き込まれた少年カミーユ・ビダンは、クワトロ大尉（シャア）らと共に三つ巴のグリプス戦役を戦い抜きます。",
      highlights: [
        "エゥーゴ・ティターンズ・アクシズが複雑に絡み合う政治的群像劇",
        "シャアとアムロの再会、そして『逆襲のシャア』へ繋がる思想的転換点"
      ],
      watchAdvice: "宇宙世紀本流を追う上で最重要の一作。『ΖΖ』や『逆襲のシャア』へ綺麗に繋ぐならTV版が基本です。",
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
        "富野由悠季監督自身によるTV版『Ζ』の再構成三部作ですが、最終作『星の鼓動は愛』の結末でカミーユの運命がTV版と大きく異なるハッピーエンド寄りに変更されています。これにより続編『ΖΖ』の前提と整合しなくなるため、公式にもTV版とは独立した別解釈ルートとして扱われます。",
      summary:
        "TV版全50話を新作カットを交えて劇場版3作（『星を継ぐ者』『恋人たち』『星の鼓動は愛』）に凝縮し、グリプス戦役を新たな視点と結末で描き直した再構成版。",
      highlights: [
        "TV版とは異なる希望のあるエンディングを体験できる",
        "新作作画と1985年当時のセル画が混在する独特の映像体験"
      ],
      watchAdvice: "『ΖΖ』へ繋ぐ正史ルートを履修するならTV版が優先。劇場版は「もう一つのΖ」として観るのがおすすめです。",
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
        "TV版『Ζガンダム』の直後から始まる宇宙世紀正史。序盤の明るい作風から一転し、第一次ネオ・ジオン抗争（ハマーン戦争）の決着を描きます。ここで登場するマリーダ（プルシリーズ）やミネバの設定が後の『ガンダムUC』に直結するため、近年さらに重要性が増しています。",
      summary:
        "グリプス戦役で疲弊したエゥーゴの戦艦アーガマが立ち寄ったサイド1のコロニー「シャングリラ」。ジャンク屋の少年ジュドー・アーシタは仲間たちとΖΖガンダムを駆り、ハマーン・カーン率いるネオ・ジオンとの戦いに身を投じていきます。",
      highlights: [
        "『Ζ』の重苦しさを突き破るジュドーの生命力と中盤以降の重厚な戦記展開",
        "『ガンダムUC』の核心に関わる重要人物・設定が多数登場"
      ],
      watchAdvice: "『逆襲のシャア』へ急ぐと飛ばされがちですが、『UC』まで楽しむならぜひ押さえたい正史作品です。",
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
        "宇宙世紀前期の集大成となる絶対的正史です。なお富野監督の小説版『ベルトーチカ・チルドレン』ではHi-νガンダムなど細部が異なりますが、後続のアニメ『UC』『NT』『閃光のハサウェイ（劇場版）』はすべてこの劇場版『逆襲のシャア』を正史として接続しています。",
      summary:
        "第二次ネオ・ジオン抗争。ネオ・ジオン総帥として表舞台に戻ったシャア・アズナブルは、地球の自然再生と人類の宇宙移住を強制するため小惑星アクシズの落下作戦を敢行。連邦軍ロンド・ベル隊のアムロ・レイはνガンダムで宿敵との最終決戦に挑みます。",
      highlights: [
        "14年間にわたるアムロとシャアの因縁に決着がつく歴史的傑作",
        "『UC』『閃光のハサウェイ』など以降の宇宙世紀すべての前提となる「アクシズ・ショック」"
      ],
      watchAdvice: "初代→Ζ（→ΖΖ）と観てから臨むのが王道。この作品を押さえると宇宙世紀中盤以降が一気に開けます。",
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
        "福井晴敏氏の小説を原作とするサンライズ公式映像作品。富野由悠季監督作ではないためファンの間では「平成宇宙世紀」として区分して語られることもありますが、バンダイナムコフィルムワークスの公式年表（UC NexT 0100）では『逆襲のシャア』直後の正史本流として位置づけられています。",
      summary:
        "シャアの反乱から3年後のU.C. 0096。工業コロニーに住む少年バナージ・リンクスは、戦争を止めようとする少女オードリーと出会い、地球連邦政府の根幹を揺るがす機密「ラプラスの箱」と純白のユニコーンガンダムを巡る争乱へ巻き込まれていきます。",
      highlights: [
        "初代〜Ζ〜ΖΖ〜逆襲のシャアの歴史と宿命を総括する壮大なスケール",
        "OVA全7話の濃密な演出と澤野弘之氏の劇伴による圧倒的な没入感"
      ],
      watchAdvice: "OVA版（全7話）での視聴がテンポ・演出面ともにおすすめ。『ΖΖ』や『逆襲のシャア』の知識があると感動が倍増します。",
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
        "『ガンダムUC』のラプラス事変から数か月後、分断された小惑星アクシズを舞台にした公式短編映像外伝。シャアの残影とサイコフレームの謎に迫るサイドストーリーです。",
      summary:
        "元ジオンの技術者アルレットと元テストパイロットのダントンは、地球連邦政府の特殊調査隊に同行し、かつてシャアが地球へ落とそうとした小惑星アクシズ内部へ潜入する。",
      highlights: [
        "『逆襲のシャア』後のアクシズの姿を描く貴重な短編映像",
        "劇場版『赤き残影』は約26分で手軽に鑑賞できる"
      ],
      watchAdvice: "『逆襲のシャア』と『UC』を観終えたあとの小品として楽しめます。",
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
        "バンダイナムコフィルムワークスと仏Atlas Vが共同制作したU.C. 0096舞台の公式VR長編映画。傭兵組織「アージェント・キール」の視点で描かれるサイドストーリーです。",
      summary:
        "連邦でもジオンでもない非公式の傭兵組織「アージェント・キール」に所属する主人公が、銀色の機体「デルタザイン」と共にU.C. 0096の陰謀と対峙する体験型ストーリー。",
      highlights: [
        "観客自身がパイロットとして宇宙世紀の物語に介入する初の本格VR映画",
        "U.C. 0096という時代の多層的な勢力図を別角度から描写"
      ],
      watchAdvice: "Meta Quest対応VR作品。『UC』と同時期のサイドストーリーとして楽しめます。",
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
        "「UC NexT 0100」プロジェクト第1弾として制作された『ガンダムUC』の直接の続編。ラプラス事変から1年後のサイコフレーム封印と「不死鳥狩り」を描く宇宙世紀公式本流ラインの一角です。",
      summary:
        "ラプラス事変から1年後。2年前に暴走・失踪したユニコーンガンダム3号機「フェネクス」が再び地球圏に姿を現す。かつて「奇跡の子どもたち」と呼ばれたヨナ・バシュタは、ナラティブガンダムを駆りフェネクス捕獲作戦に挑む。",
      highlights: [
        "『UC』で示されたサイコフレームとニュータイプの超常現象に一つの結論を提示",
        "『UC』登場人物のその後も描かれる直接のエピローグ的ポジション"
      ],
      watchAdvice: "『ガンダムUC』視聴直後に観るのがベストです。",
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
        "富野由悠季氏の同名小説が原作ですが、小説版は『ベルトーチカ・チルドレン』の続編であったのに対し、本アニメ映画版は**劇場版『逆襲のシャア』の直接の続編**として整合するよう再構成され、「UC NexT 0100」本流正史に位置づけられています。",
      summary:
        "シャアの反乱から12年後のU.C. 0105。地球連邦政府の腐敗と特権階級の横暴に対し、反地球連邦運動「マフティー」が要人暗殺を遂行していた。その正体であるブライトの息子ハサウェイ・ノアは、謎めいた少女ギギと連邦軍大佐ケネスとの出会いを通じ、自らの運命を大きく動かしていく。",
      highlights: [
        "市街地でのMS戦を地上住民の視点から描く圧倒的なリアリズム",
        "『逆襲のシャア』の傷跡を背負ったハサウェイの葛藤を描く大人の群像劇"
      ],
      watchAdvice: "『逆襲のシャア』だけは先に観ておくと、ハサウェイの背負う過去と重みが格段に伝わります。",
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
        "2021年公開の第1部に続く劇場三部作の第2部であり、「UC NexT 0100」の最新本流正史作品です。マフティー動乱の核心へと踏み込む中盤戦を描きます。",
      summary:
        "ダバオでの激戦を経て、ハサウェイ率いるマフティーはいよいよアデレード会議の阻止に向けた作戦行動へ移行する。ケネス率いるキルケー部隊の包囲網とギギの存在が交錯する中、ハサウェイは自らの理想と現実の狭間で追い詰められていく。",
      highlights: [
        "第1部からさらに深化する心理描写と音響・映像体験",
        "U.C. 0105の宇宙世紀本流をリアルタイムで牽引する最新劇場作品"
      ],
      watchAdvice: "第1部『閃光のハサウェイ』視聴後の直接の続編として鑑賞してください。",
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
        "シャアの反乱から30年後の世界を描く富野由悠季監督による劇場正史。旧来の連邦・ジオン対立から離れ、小型MS時代と貴族主義（クロスボーン・バンガード）の台頭という宇宙世紀後期の新しい流れを切り開きました。",
      summary:
        "平和が続いていたフロンティア・サイドに、コスモ・バビロニア建国を掲げる武装組織クロスボーン・バンガードが侵攻。工科学生シーブック・アノーは母が設計した最新小型機F91に乗り込み、生き別れた恋人セシリーとの再会とコロニー防衛のために戦います。",
      highlights: [
        "MSの小型化・ビームシールドなど宇宙世紀後期の技術革新を提示",
        "登場人物が一新されているため、過去作未見でも比較的入りやすい劇場作品"
      ],
      watchAdvice: "1本の映画（約2時間）で宇宙世紀後期の空気を味わえます。漫画『クロスボーン・ガンダム』へ繋がる起点でもあります。",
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
        "富野由悠季監督による宇宙世紀TVシリーズ最後の正史作品。宇宙世紀のアニメ映像作品としては最も未来の時代（U.C. 0153）を描き、衰退しきった地球連邦と宇宙戦国時代の終着点を刻みました。",
      summary:
        "形骸化した地球連邦政府に代わり、サイド2を拠点とするザンスカール帝国が地球侵攻を開始。東欧で暮らしていた13歳の少年ウッソ・エヴィンは、レジスタンス組織リガ・ミリティアのVガンダムを託され、過酷な戦争の最前線へ立たされます。",
      highlights: [
        "過去作との直接的キャラ接点がほぼなく、独立した宇宙世紀末期の物語として成立",
        "光の翼やギロチンなど強烈なモチーフで描かれる戦争の狂気と命の讃歌"
      ],
      watchAdvice: "宇宙世紀の行き着く先を見届けたい方に。過去作の知識なしでも物語自体は追えます。",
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
        "ガンダム20周年記念の公式実写映像作品で、設定年代はU.C. 0223と宇宙世紀内で最も後ろに位置します。ただし近年の公式イベント年表等では省略されることも多く、厳密な本流正史というよりは「公式に制作された宇宙世紀最末期の外伝・参考作」として把握するのが現実的です。",
      summary:
        "地球連邦政府が崩壊し、コロニー群が自治領となったU.C. 0223。食糧危機の解決策となる発光生物を巡り、元パイロットのマーク・カランが秘密裏に開発されたモビルスーツ「Gセイバー」で立ち上がります。",
      highlights: [
        "地球連邦崩壊後という珍しい時代背景を描いた実写チャレンジ作",
        "宇宙世紀年表のトリビアとして語られることの多い異色作"
      ],
      watchAdvice: "宇宙世紀年表を隅々まで深掘りしたい方向けのマニアックな一作です。",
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
        "宇宙世紀の次に訪れた「リギルド・センチュリー（R.C.）」を描く富野由悠季総監督作品。公式設定資料等では「宇宙世紀の約1,000年後（『∀ガンダム』の前）」と整理される一方、富野監督自身は後年の発言で「∀の500年後」と語っており、どちらの解釈も公式関連の有名なトピックとして併記されます。",
      summary:
        "軌道エレベーター「キャピタル・タワー」を守護する候補生ベルリ・ゼナムは、宇宙海賊の少女アイーダや謎の少女ラライヤ、そして高性能機G-セルフと出会い、地球と月・金星圏を股にかけた「技術禁忌」の真相へ迫る冒険に出ます。",
      highlights: [
        "劇場版5部作で台詞・新作カットが大幅に補強され、物語が格段に理解しやすくなった",
        "宇宙世紀の遺産と「禁忌」を受け継いだ明るい未来世界のエネルギー"
      ],
      watchAdvice: "これから観るならブラッシュアップされた劇場版全5部作が断然おすすめです。",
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
        "20周年記念作として富野由悠季監督が制作。「宇宙世紀だけでなく、G・W・Xなどの独立世界線も含むすべてのガンダムの歴史が『黒歴史』として遥か過去に統合される」という壮大なメタ構造を持つ収束点です。",
      summary:
        "産業革命期のような牧歌的文明が営まれる地球「アメリア大陸」に、高度な科学力を持つ月の民「ムーンレィス」が地球帰還を宣言。月の少年ロラン・セアックは、大地から発掘された白い機械人形「∀ガンダム」に乗り、地球と月の共存の道を模索します。",
      highlights: [
        "シド・ミード氏による革新的なメカデザインと菅野よう子氏の音楽",
        "他のガンダムを多く観たあとに視聴すると「黒歴史」の衝撃が倍増する"
      ],
      watchAdvice: "単体でも名作ですが、宇宙世紀や90年代アナザー作品をいくつか観た後に鑑賞すると格別です。",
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
        "シリーズ史上初めて宇宙世紀を離れた「アナザーガンダム」第1作。宇宙世紀とは無関係な完全独立世界線（未来世紀 F.C.）であり、本作単体で完結した正史を形成しています。",
      summary:
        "各国が宇宙コロニーに移住した未来世紀60年。地球をリングに4年に1度開かれる格闘大会「ガンダムファイト」で、ネオジャパン代表ドモン・カッシュは行方不明の兄とデビルガンダムを追って世界の強敵たちと拳を交えます。",
      highlights: [
        "「ガンダム＝戦争劇」の固定観念を打ち破った熱血カンフー×ロボット活劇",
        "今川泰宏監督による濃厚な人間ドラマと名台詞の連続"
      ],
      watchAdvice: "予備知識ゼロで第1話から楽しめる痛快作。普段の戦争モノとは違う味を楽しみたいときに最適です。",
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
        "宇宙世紀とは独立したアフターコロニー（A.C.）世界線の本編正史。続編OVA/劇場版『Endless Waltz』へ直接接続します。",
      summary:
        "地球圏統一連合と特務機関OZの圧政に対抗するため、5人の少年パイロットがそれぞれ高性能なガンダムを駆って地球へ降下する「オペレーション・メテオ」を決行。ヒイロ・ユイと平和主義を掲げるリリーナを軸に、戦争と平和の本質を問う群像劇が展開します。",
      highlights: [
        "5人の個性的なガンダムパイロットと哲学的・演劇的な台詞回し",
        "北米をはじめ海外でもガンダム人気を決定づけた名作"
      ],
      watchAdvice: "宇宙世紀の知識不要で視聴可能。完結編『Endless Waltz』までセットで観るのがおすすめです。",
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
        "TV版『ガンダムW』の1年後を描く公式完結編正史。機体デザインがカトキハジメ氏によりリファインされていますが、物語上はTV版の直接の続編です。",
      summary:
        "戦争終結後、太陽へ廃棄されるはずだったガンダムたち。しかし新たな武装蜂起「マリーメイアの乱」が勃発し、ヒイロたちは「最後の戦い」として再び立ち上がります。",
      highlights: [
        "ウイングガンダムゼロ（EW版）など象徴的なリファインデザインと圧巻の作画",
        "TV版全49話のテーマを美しく締めくくる完結編"
      ],
      watchAdvice: "TV版『ガンダムW』視聴後に、『特別篇』またはOVA全3話をご覧ください。",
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
        "「もし一年戦争級の破局（大量のコロニー落とし）が起きた後だったら？」というテーマを独立世界線アフターウォー（A.W.）として構築した正史作品。宇宙世紀の直接の続編ではありません。",
      summary:
        "第7次宇宙戦争で人類の大半が失われてから15年後の荒廃した地球。少年ガロード・ランは、不思議な少女ティファと巡り合い、月からのマイクロウェーブでサテライトキャノンを放つ伝説の機体「ガンダムX」を手に旅立ちます。",
      highlights: [
        "ポストアポカリプス×ボーイ・ミーツ・ガールの爽やかで誠実な成長物語",
        "「ニュータイプとは何か」に対して非常に明快な答えを示す構成"
      ],
      watchAdvice: "全39話とややコンパクトで、明るい主人公が好きな人にもおすすめできる隠れた名作です。",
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
        "21世紀の新たなスタンダードとして作られた独立世界線コズミック・イラ（C.E.）の起点正史。現在視聴するなら作画修正と再編集が行われた「HDリマスター版」が標準です。",
      summary:
        "遺伝子調整を施された新人類「コーディネイター（ザフト）」と自然生まれの「ナチュラル（地球連合）」の戦争が激化するC.E. 71。中立コロニーの学生キラ・ヤマトは、親友アスラン・ザラと敵味方に分かれながら、ストライクガンダムで大切な人々を守る戦いに巻き込まれます。",
      highlights: [
        "初代ガンダムのオマージュを現代的に再構築した王道エンタメ大作",
        "キラとアスランの対立・共闘、華やかな音楽とMS戦が幅広い層に支持された"
      ],
      watchAdvice: "アナザー入門の筆頭候補。現在観るならHDリマスター版がおすすめです。",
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
        "『SEED』から2年後を描くコズミック・イラ正史の続編。『SEED FREEDOM ZERO』および『SEED FREEDOM』へ直接繋がるため、SEED系を追う上で必須です。",
      summary:
        "先の戦争で家族を失ったザフトの若きパイロット・シン・アスカを新たな視点に据え、再び開戦へと傾く地球連合とプラント、そしてデュランダル議長が掲げる「デスティニープラン」の是非を巡る激戦を描きます。",
      highlights: [
        "シン・アスラン・キラの3人の視点が交錯する濃密な人間ドラマ",
        "劇場版『SEED FREEDOM』へ直結する重要設定とキャラクター関係"
      ],
      watchAdvice: "『SEED』視聴後にHDリマスター版で観るのがおすすめです。",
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
        "『SEED DESTINY』と同時期に起きたユニウスセブン落下事件後の地上・宇宙を描く公式外伝OVA。C.E.世界の一般市民や民間技術者の視点を補完します。",
      summary:
        "深宇宙探査機「スターゲイザー」を開発する民間機関の技術者セレーネと、地球連合の特殊部隊パイロット・スウェン。対照的な2人の運命がC.E. 73の戦火の中で交差します。",
      highlights: [
        "約45分の短尺に凝縮されたハードで余韻の深い外伝ストーリー",
        "『SEED DESTINY』の裏側で起きていた民間人の日常と悲劇を描写"
      ],
      watchAdvice: "『SEED DESTINY』の途中または視聴後に短時間で楽しめる佳作です。",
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
        "2026年10月に公開日が発表され、2027年1月15日に劇場公開が予定されているC.E.正史の最新作。『SEED DESTINY』と『SEED FREEDOM』の間の空白期を描く前日譚です。",
      summary:
        "『SEED FREEDOM』へと至る前史として、世界平和監視機構コンパス創設の背景や、キラ・ラクス・シン・アスランたちが抱えた戦いの前夜が描かれる待望の劇場新作。",
      highlights: [
        "『DESTINY』と『FREEDOM』のミッシングリンクを埋める公式前日譚",
        "2027年1月公開に向けた最新注目タイトル"
      ],
      watchAdvice: "公開までに『SEED』『SEED DESTINY』『SEED FREEDOM』の3作を履修しておくと万全です。",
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
        "『SEED DESTINY』から約20年越しに実現したコズミック・イラ正史の劇場版続編。ガンダム劇場作品として歴代最高興行収入を記録した記念碑的作品です。",
      summary:
        "C.E. 75、各地で続く紛争を鎮めるため、ラクスを初代総裁とする世界平和監視機構「コンパス」が設立された。キラたちは新興国ファウンデーションからの共同作戦の要請を受けるが、その裏には世界を再び戦乱へ導く策謀が潜んでいた。",
      highlights: [
        "キラ・ラクス・アスラン・シンら主要人物の魅力が全開になる痛快な構成",
        "TVシリーズ2作を観終えたファンへの最高のご褒美となるカタルシス"
      ],
      watchAdvice: "『SEED』『SEED DESTINY』の2作を観てから鑑賞することで面白さが何倍にも膨らみます。",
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
        "私たちが生きる現実世界の延長である「西暦（A.D.）」を初めて年号に採用した独立世界線の本編正史。劇場版へと綺麗に完結します。",
      summary:
        "化石燃料が枯渇し、3つの巨大国家群が太陽光発電システムを巡って紛争を続ける西暦2307年。私設武装組織「ソレスタルビーイング」は、刹那・F・セイエイら4人のガンダムマイスターを投入し、「戦争根絶のための武力介入」という矛盾に満ちた計画を開始します。",
      highlights: [
        "現代の国際政治・エネルギー問題・テロリズムを想起させる緻密な世界設計",
        "1stシーズンから2ndシーズンへの鮮烈な展開と高い作画水準"
      ],
      watchAdvice: "初心者におすすめされることの多い完成度の高い名作。劇場版まで観て物語が完全完結します。",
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
        "TV版『ガンダム00』の2年後を描く完全新作の完結編正史。ガンダム映像作品として初めて「地球外生命体との対話」に正面から挑みました。",
      summary:
        "イノベイターとして覚醒しつつある刹那たちの前に、木星圏から飛来した未知の金属生命体「ELS」が出現。人類存亡の危機の中、武力ではなく「来るべき対話」を成し遂げるための決戦が幕を開けます。",
      highlights: [
        "「相互理解」というガンダム普遍のテーマをSF的極限まで突き詰めた完結編",
        "TVシリーズ2期で張られた伏線が見事に回収される構成"
      ],
      watchAdvice: "必ずTV版『ガンダム00』全50話視聴後にご覧ください。",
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
        "アドバンスド・ジェネレーション（A.G.）という独立世界線の正史。フリット、アセム、キオというアスノ家三世代にわたる100年戦争を1本のTVシリーズ内で描き切りました。",
      summary:
        "謎の敵UE（ヴェイガン）の襲撃で母を失った少年フリットは、一族に伝わる設計図「AGEデバイス」からガンダムを建造。やがて戦いは息子のアセム、孫のキオへと受け継がれ、世代を超えて敵の真実と向き合うことになります。",
      highlights: [
        "主人公が世代交代していく大河ドラマ形式のユニークな構成",
        "特に第2世代（アセム編）を再構成したOVA『MEMORY OF EDEN』は評価が高い"
      ],
      watchAdvice: "宇宙世紀の予備知識不要。長期的な家族の物語・世代交代ドラマに興味がある方におすすめです。",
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
        "ポスト・ディザスター（P.D.）世界線の本編正史。ビーム兵器ではなく質量兵器（メイスや実弾）が主体の無骨な戦闘描写と、少年兵の生き様を描く独自路線を確立しました。",
      summary:
        "地球圏から搾取される火星都市クリュセで、民間警備会社の少年兵だった三日月・オーガスとオルガ・イツカたちは独立組織「鉄華団」を旗揚げ。火星独立運動の象徴クーデリアを地球へ護衛する任務を機に、激動の時代へ駆け上がっていきます。",
      highlights: [
        "重厚な質量打撃アクションと、家族のような絆で結ばれた少年たちの生き様",
        "予備知識が一切不要で、第1話から強烈な熱量に引き込まれる"
      ],
      watchAdvice: "ビーム兵器中心ではない硬派なバトルや任侠・群像ドラマが好きな人に特におすすめです。",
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
        "『鉄血のオルフェンズ』第1期と第2期の間の時期を舞台に、金星圏を巡る別視点の冒険を描く公式スピンオフ。アプリ配信ストーリーを劇場用特別編集版として映像化（10周年記念短編『幕間の楔』同時上映）。",
      summary:
        "金星に浮かぶラドニッツァ・コロニーで育った少年ウィスタリオ・アファムは、莫大な賞金を懸けたレース「ウルズハント」の案内人コルナルと出会い、ガンダム・端白星と共に宇宙へ旅立ちます。",
      highlights: [
        "『鉄血』本編では描かれなかった金星圏と厄祭戦時代のガンダム・フレームの謎に迫る",
        "10周年記念短編『幕間の楔』で鉄華団メンバーの新たな一幕も描かれた"
      ],
      watchAdvice: "『鉄血のオルフェンズ』第1期視聴後に観ると世界観の広がりがより楽しめます。",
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
        "巨大企業群が宇宙を支配する新時代「アド・ステラ（A.S.）」の独立正史。シリーズ初の女性単独主人公と学園決闘という導入から、企業戦争と親子の呪縛へと展開する現代的アップデートを果たしました。",
      summary:
        "辺境の水星からアスティカシア高等専門学園へ編入した少女スレッタ・マーキュリーは、モビルスーツ「ガンダム・エアリアル」と共に、グループ総裁の娘ミオリネ・レンブランの婚約者（ホルダー）となる決闘に勝利。やがて学園の枠を超えた巨大企業間の陰謀と、エアリアルの秘密に直面します。",
      highlights: [
        "前日譚「PROLOGUE」＋全24話という見やすいボリュームと緻密な伏線",
        "SNS時代の考察熱を巻き起こした現代的で親しみやすい導入"
      ],
      watchAdvice: "令和のガンダム入門に最適な1本。まず前日譚「PROLOGUE」から第1話へ進む視聴順が鉄板です。",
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
        "戦争劇ではなく「ガンプラを動かして戦う世界大会」を題材とした独立系統。歴代シリーズへの愛とオマージュが随所に散りばめられています。",
      summary:
        "ガンプラ制作の腕に秀でた少年イオリ・セイと、驚異の操縦技術を持つ謎の少年レイジがタッグを組み、ガンプラバトル世界選手権の頂点を目指す王道スポーツ熱血アニメ（続編『トライ』は7年後の3対3チーム戦）。",
      highlights: [
        "歴代MSを改造したカスタム機同士が全力でぶつかり合う純粋なバトルの爽快感",
        "人が死なない明るい作風ながら、バトル演出の熱量はシリーズ随一"
      ],
      watchAdvice: "他のガンダムを知らなくても熱いホビーアニメとして楽しめますが、歴代作を知っていると小ネタが倍面白くなります。",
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
        "『ビルドファイターズ』とも別の世界線として設定された、オンラインVRゲーム「GBN」を舞台とするシリーズ。特に続編『Re:RISE』は重厚なSFストーリーへ昇華し非常に高い評価を得ています。",
      summary:
        "ネットワーク空間でガンプラを使ったミッションを楽しむ「GBN」で仲間たちと成長する『ビルドダイバーズ』と、2年後の新チームが「ゲームの向こう側にある本物の命」と向き合うことになる『Re:RISE』。",
      highlights: [
        "『Re:RISE』はビルド系でありながら本格SF冒険譚として屈指の完成度",
        "無印を観ておくと『Re:RISE』後半の熱い展開がさらに際立つ"
      ],
      watchAdvice: "ビルド系の中でも重厚な物語を求めるなら、無印→『Re:RISE』の順での視聴がおすすめです。",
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
        "ビルドシリーズ10周年を記念して制作された全3話のお祭り的クロスオーバー作品。歴代ビルド系キャラクターが集結します。",
      summary:
        "ハワイでガンプラに親しむ少年ホウジョウ・リオが、新たなメタバース空間で歴代ビルドシリーズの強豪たちと出会い、ガンプラバトルの奥深さを知っていく記念短編。",
      highlights: [
        "『ファイターズ』『ダイバーズ』の垣根を超えた夢の共演",
        "全3話でサクッと観られる10周年ファンムービー"
      ],
      watchAdvice: "『ビルドファイターズ』や『ビルドダイバーズ』視聴後に楽しむのがおすすめです。",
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
        "宇宙世紀の「正史の幹」を最短距離で理解する鉄板コース。初代（劇場版三部作）から入り、アムロとシャアの決着・その先の時代まで一気通貫で追えます。",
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
        "シリーズ最大の戦場である「一年戦争」を多角的に味わうコース。正史本編を押さえた上で、前線兵士・市民・ジオン視点・IF分岐の違いを比べられます。",
      steps: [
        { workId: "first-gundam", note: "まずはすべての基準点となる本流の一年戦争を把握" },
        { workId: "08ms-team", note: "東南アジア戦線の泥臭い陸戦外伝（全12話規模）" },
        { workId: "0080-war-in-the-pocket", note: "終戦直前の中立コロニーを描く全6話の反戦名作" },
        { workId: "requiem-for-vengeance", note: "ジオン兵視点から「白い悪魔」の恐怖を味わう全6話" },
        { workId: "the-origin", note: "安彦良和氏の再解釈で一年戦争開戦前夜を辿る" },
        { workId: "gquuuuuux", note: "「もしジオンが勝っていたら」のU.C. 0085 IF世界線へ" }
      ]
    },
    {
      id: "beginner-au",
      title: "予備知識ゼロ・独立世界線から入るルート",
      tag: "完全初心者向け",
      duration: "どれか1シリーズから気軽に開始",
      summary:
        "「宇宙世紀は長すぎる…」という方に最適。過去作の知識が一切不要な独立世界線（アナザー）の代表作から、好みのジャンルで選べます。",
      steps: [
        { workId: "witch-from-mercury", note: "最新世代の入門筆頭。PROLOGUE＋全24話で見やすい" },
        { workId: "gundam-00", note: "現代に近い西暦舞台。硬派なSF・国際政治ドラマ派に" },
        { workId: "gundam-seed", note: "王道エンタメ＆人間ドラマ派に。劇場版『FREEDOM』まで直結" },
        { workId: "ibo", note: "実弾と近接戦の熱い群像劇が好きならこちら" }
      ]
    },
    {
      id: "modern-2020s",
      title: "2020年代の話題作・最新作ルート",
      tag: "今話題のガンダム",
      duration: "2021〜2027年公開の注目作",
      summary:
        "近年大きな反響を呼んだ劇場版・配信・TV最新作を横断的にチェックするコース。正史・IF・アナザーの現在地が一望できます。",
      steps: [
        { workId: "witch-from-mercury", note: "2022–2023年、新世代ファンを開拓したアド・ステラ正史" },
        { workId: "seed-freedom", note: "2024年、歴代最高興収を記録したC.E.劇場作" },
        { workId: "requiem-for-vengeance", note: "2024年、Unreal Engine 5で描くジオン視点の一年戦争" },
        { workId: "gquuuuuux", note: "2025年、カラー×サンライズによる衝撃のIF宇宙世紀" },
        { workId: "hathaway-2", note: "2026年公開、『閃光のハサウェイ』待望の第2部" },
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
        "サンライズ（現・バンダイナムコフィルムワークス）は長年、小説・漫画・ゲーム等を含めた膨大なメディア展開の中で「映像化された作品が公式（Official）」という実務上の目安を示してきました。ただし、これは「すべての映像作品が1本の矛盾ない直線に並ぶ」という意味ではありません。"
    },
    {
      number: "02",
      title: "同じ宇宙世紀でも「本流」「外伝」「パラレル・IF」が枝分かれする",
      body:
        "宇宙世紀の映像作品が増えていく中で、TV版『初代』→『Ζ』→『ΖΖ』→『逆襲のシャア』→『UC』→『NT』→『閃光のハサウェイ』→『F91』→『V』を「本流」としつつ、細部設定を再構築した『THE ORIGIN』や『サンダーボルト』、歴史自体が分岐する『GQuuuuuuX』は明確なパラレル・IF枠として整理すると迷わなくなります。"
    },
    {
      number: "03",
      title: "TV版と劇場版・小説版の違いに注意",
      body:
        "たとえば『Ζガンダム』の劇場版三部作は結末がTV版から変わっており『ΖΖ』へ直接繋がりません。また『閃光のハサウェイ』は原作小説が小説版『ベルトーチカ・チルドレン』の続編だったのに対し、アニメ映画版は劇場版『逆襲のシャア』の続編として接続するよう整えられています。"
    },
    {
      number: "04",
      title: "アナザーガンダムは「外伝」ではなく「別の正史」",
      body:
        "『SEED』『00』『鉄血のオルフェンズ』『水星の魔女』などのアナザー系は宇宙世紀の外伝ではなく、それぞれが独立した年号と正史を持つ別世界です。一方で『∀ガンダム』だけは、それらすべての歴史が遥か過去（黒歴史）として収束するメタ的な終着点として設計されています。"
    }
  ];

  // 特別ダイジェスト公式動画（宇宙世紀の全体復習用）
  const SPECIAL_VIDEO = {
    id: "wJlxy2KjoPQ",
    title: "『機動戦士ガンダム 光る命 Chronicle U.C.』＜編集版＞",
    channel: "ガンダムチャンネル",
    description:
      "宇宙世紀の歴史を振り返る公式特別映像の編集版です。公式サイトの画像転載は一切行わず、公式YouTubeチャンネルが公開している埋め込み機能のみを補助資料として利用しています。"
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
