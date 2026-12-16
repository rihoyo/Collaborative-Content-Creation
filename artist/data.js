// 작가 목록과 작품. 사진·표지 이미지는 AniList(공개 애니/만화 DB)의 실제 URL.
// thumb: 메인 목록 썸네일, cover: 작가 페이지 상단 배너, avatar: 프로필 사진
// links: [{ label: "X", url: "https://..." }] 형식으로 공식 링크를 추가하면 프로필에 버튼으로 나옴.
// r18: true 로 두면 "R18 표시"를 켠 사람에게만 보임.
// updates: [{ date: "2026-12-01", title: "신작 공개", url: "https://..." }] 로 소식을 적으면 주기가 자동 계산됨.
const ARTISTS = [
  {
    id: "taka84", name: "taka84", native: "타카84", r18: true,
    tags: ["MMD", "동인 영상"],
    bio: "MMD 영상을 제작하고 판티아에 HD·4K 버전을 올림.",
    links: [
      { label: "판티아", url: "https://fantia.jp/fanclubs/13743" },
      { label: "픽시브 팬박스", url: "https://taka84.fanbox.cc/" },
      { label: "페트리온", url: "https://www.patreon.com/taka84_mmd" },
      { label: "X", url: "https://x.com/taka84_mmd" }
    ],
    updates: FANTIA_NEWS.taka84,
    works: [
      { title: "深夜の新作リップ実演会", type: "동인 영상", year: 2026, note: "판티아 · 4K", url: "https://fantia.jp/posts/4353076" },
      { title: "ストレス解消施設", type: "동인 영상", year: 2026, note: "판티아", url: "https://fantia.jp/posts/4336119" },
      { title: "オナNISA", type: "동인 영상", year: 2026, note: "판티아", url: "https://fantia.jp/posts/4324815" }
    ]
  },
  {
    id: "vicineko", name: "ViciNeko", native: "비시네코", r18: true,
    tags: ["3D 애니메이션", "동인 영상"],
    bio: "Kitsune와 함께 3D 애니메이션을 제작하며 페트리온에 작업 과정과 단편을 공개함.",
    links: [
      { label: "공식 홈페이지", url: "https://vicineko.carrd.co/" },
      { label: "페트리온", url: "https://www.patreon.com/ViciNeko" },
      { label: "픽시브", url: "https://www.pixiv.net/users/65353236" },
      { label: "X", url: "https://x.com/vici_neko" },
      { label: "SubscribeStar", url: "https://subscribestar.adult/vicineko" },
      { label: "이와라 (Maniac DB 출처)", url: "https://www.iwara.tv/profile/vicineko" }
    ],
    updates: FANTIA_NEWS.vicineko,
    works: [
      { title: "Mona Daily Life with Slime – Fountain of Pleasure", type: "동인 영상", year: 2026, note: "페트리온 · 제작 중", url: "https://www.patreon.com/ViciNeko/posts/mona-daily-life-175763751" },
      { title: "Cissia x Belle – Snack Hunt", type: "동인 영상", year: 2026, note: "페트리온 · 단편", url: "https://www.patreon.com/ViciNeko/posts/cissia-x-belle-9-157133847" },
      { title: "Ganyu x Keqing – Winter Nights With You", type: "동인 영상", year: 2026, note: "페트리온 · 단편", url: "https://www.patreon.com/ViciNeko/posts/ganyu-x-keqing-o-147511398" },
      { title: "Fischl And Slime", type: "동인 영상", year: 2023, note: "이와라 · 2023-06-17 작업본 · Maniac DB 수록", url: "https://maniacdb.com/3d/artist/vicineko/" },
      { title: "Succubus HuTao – A Deal To Die For", type: "동인 영상", year: 2022, note: "이와라 · 2022-11-26 게시 · Maniac DB 수록", url: "https://maniacdb.com/3d/artist/vicineko/" },
      { title: "HuTao X Slime", type: "동인 영상", year: 2022, note: "이와라 · 2022-09-23 게시 · Maniac DB 수록", url: "https://maniacdb.com/3d/artist/vicineko/" }
    ]
  },
  {
    id: "customudon", name: "커스텀 우동", native: "Custom_Udon", r18: true,
    tags: ["Blender", "동인 영상"],
    bio: "Blender로 오리지널 3D 영상을 제작함.",
    links: [
      { label: "판티아", url: "https://fantia.jp/fanclubs/25276" },
      { label: "픽시브", url: "https://www.pixiv.net/users/115051" },
      { label: "픽시브 팬박스", url: "https://customudon.fanbox.cc/" },
      { label: "Ci-en", url: "https://ci-en.dlsite.com/creator/15779" }
    ],
    updates: FANTIA_NEWS.customudon,
    works: [
      { title: "風呂場で2", type: "동인 영상", year: 2026, note: "판티아 · 5분 58초", url: "https://fantia.jp/posts/4204148" },
      { title: "和服4", type: "동인 영상", year: 2026, note: "판티아 · 6분 37초", url: "https://fantia.jp/posts/3943639" },
      { title: "コスプレ5", type: "동인 영상", year: 2025, note: "판티아 · 3분 19초", url: "https://fantia.jp/posts/3827804" }
    ]
  },
  {
    id: "flim13", name: "필름13", native: "Flim13 · フリム", r18: true,
    tags: ["MMD", "동인 영상"],
    bio: "판티아 ‘動画置場’에 작품과 제작 경과를 올림.",
    links: [
      { label: "판티아", url: "https://fantia.jp/fanclubs/5644" },
      { label: "이와라", url: "https://www.iwara.tv/profile/flim13" },
      { label: "X", url: "https://x.com/Flim_13a" }
    ],
    updates: FANTIA_NEWS.flim13,
    works: [
      { title: "奉仕巫女 咲良ハル", type: "동인 영상", year: 2025, note: "판티아 · 제작 경과 2", url: "https://fantia.jp/posts/3656535" },
      { title: "【MMD】北上さんにオナニーを手伝ってもらう動画", type: "동인 영상", year: 2017, note: "이와라 · 2017-01-28 게시 · Maniac DB 수록", url: "https://maniacdb.com/3d/artist/flim13/" }
    ]
  },
  {
    id: "blendy13", name: "블랜디13", native: "Blendy13 · blendy", r18: true,
    tags: ["MMD", "동인 영상"],
    bio: "토오노 아키하를 주인공으로 한 MMD 시리즈를 제작함.",
    links: [
      { label: "판티아", url: "https://fantia.jp/fanclubs/2279" },
      { label: "이와라", url: "https://www.iwara.tv/users/blendy13" }
    ],
    updates: FANTIA_NEWS.blendy13,
    works: [
      { title: "寝取られ秋葉様　競泳水着セクハラ編", type: "동인 영상", year: 2026, note: "판티아 · 전편 완성", url: "https://fantia.jp/posts/4346360" },
      { title: "寝取られ秋葉様　チアコス乱交編", type: "동인 영상", note: "이와라 · 게시일 미확인", url: "https://ecchi.iwara.tv/videos/4kbwafpkz0tyv3k4m" }
    ]
  },
  {
    "id": "zun",
    "name": "ZUN",
    "bio": "동인 서클 「상하이 앨리스 환악단」을 혼자 꾸려 탄막 슈팅 「동방 Project」의 기획, 프로그래밍, 음악, 그림을 모두 맡아온 동인 게임 작가. 동방은 2차 창작 문화의 상징이 됨.",
    "tags": [
      "동인게임",
      "동방Project",
      "탄막슈팅",
      "작곡"
    ],
    "native": "ZUN",
    "avatar": "https://s4.anilist.co/file/anilistcdn/staff/large/n97003-6IBGgxRYTCY6.jpg",
    "thumb": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx74523-eTeJC9MG9xUE.jpg",
    "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/banner/74523-M4v0hW2nHtOl.jpg",
    "anilist": "https://anilist.co/staff/97003",
    "links": [],
    "works": [
      {
        "id": "m74523",
        "title": "東方鈴奈庵 ～ Forbidden Scrollery.",
        "romaji": "Touhou Suzunaan: Forbidden Scrollery.",
        "medium": "MANGA",
        "type": "만화",
        "year": 2012,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx74523-eTeJC9MG9xUE.jpg",
        "color": "#e4c95d",
        "score": 79,
        "url": "https://anilist.co/manga/74523"
      },
      {
        "id": "a9875",
        "title": "アニメ店長x東方Project",
        "romaji": "Anime Tenchou x Touhou Project",
        "medium": "ANIME",
        "type": "스페셜",
        "year": 2010,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b9875-gw5Db9SNgeyz.png",
        "color": "#e4a128",
        "score": 61,
        "url": "https://anilist.co/anime/9875"
      },
      {
        "id": "m51054",
        "title": "東方茨歌仙 ～ Wild and Horned Hermit",
        "romaji": "Touhou Ibarakasen: Wild and Horned Hermit",
        "medium": "MANGA",
        "type": "만화",
        "year": 2010,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/21054.jpg",
        "color": "#e4785d",
        "score": 78,
        "url": "https://anilist.co/manga/51054"
      },
      {
        "id": "m33014",
        "title": "東方儚月抄 ~ Silent Sinner in Blue",
        "romaji": "Touhou Bougetsushou: Silent Sinner in Blue",
        "medium": "MANGA",
        "type": "만화",
        "year": 2007,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/b33014-qQTnfnkgN8g5.jpg",
        "color": "#e45028",
        "score": 73,
        "url": "https://anilist.co/manga/33014"
      },
      {
        "id": "m30175",
        "title": "東方三月精 Eastern and Little Nature Deity",
        "romaji": "Touhou Sangetsusei: Eastern and Little Nature Deity",
        "medium": "MANGA",
        "type": "만화",
        "year": 2005,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30175-oTEVT0v6ilXH.jpg",
        "color": "#e4d693",
        "score": 65,
        "url": "https://anilist.co/manga/30175"
      },
      {
        "id": "m41929",
        "title": "東方三月精 Strange and Bright Nature Deity",
        "romaji": "Touhou Sangetsusei: Strange and Bright Nature Deity",
        "medium": "MANGA",
        "type": "만화",
        "year": 2006,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/11929.jpg",
        "color": "#e4a15d",
        "score": 72,
        "url": "https://anilist.co/manga/41929"
      },
      {
        "id": "m39429",
        "title": "東方儚月抄 ～ 月のイナバと地上の因幡",
        "romaji": "Touhou Bougetsushou: Tsuki no Inaba to Chijou no Inaba",
        "medium": "MANGA",
        "type": "만화",
        "year": 2007,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx39429-e5XcVxHkjwNq.png",
        "color": "#e46b50",
        "score": 70,
        "url": "https://anilist.co/manga/39429"
      },
      {
        "id": "m112279",
        "title": "東方酔蝶華 ロータスイーターたちの酔醒",
        "romaji": "Touhou Suichouka: Lotus Eater-tachi no Suisei",
        "medium": "MANGA",
        "type": "만화",
        "year": 2019,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx112279-EefbxOxWjfVY.jpg",
        "color": "#e45d93",
        "score": 73,
        "url": "https://anilist.co/manga/112279"
      },
      {
        "id": "m44439",
        "title": "東方三月精 ~ Oriental Sacred Place",
        "romaji": "Touhou Sangetsusei: Oriental Sacred Place",
        "medium": "MANGA",
        "type": "만화",
        "year": 2009,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/b44439-D25Fi0Jl9444.jpg",
        "color": "#e49350",
        "score": 72,
        "url": "https://anilist.co/manga/44439"
      },
      {
        "id": "m112917",
        "title": "東方智霊奇伝　反則探偵さとり",
        "romaji": "Touhou Chireikiden: Hansoku Tantei Satori",
        "medium": "MANGA",
        "type": "만화",
        "year": 2019,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx112917-2DBPRmcRPuds.jpg",
        "color": "#e49350",
        "score": 70,
        "url": "https://anilist.co/manga/112917"
      },
      {
        "id": "m96797",
        "title": "東方三月精 ～ Visionary Fairies in Shrine",
        "romaji": "Touhou Sangetsusei: Visionary Fairies in Shrine",
        "medium": "MANGA",
        "type": "만화",
        "year": 2016,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx96797-IoHb0Q7cewN5.jpg",
        "color": "#e49350",
        "score": 74,
        "url": "https://anilist.co/manga/96797"
      },
      {
        "id": "m35376",
        "title": "東方求聞史紀「記憶する幻想郷」",
        "romaji": "Touhou Gumonshiki: Memorizable Gensokyo",
        "medium": "MANGA",
        "type": "단편",
        "year": 2006,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx35376-stxvk9Twa5Kr.jpg",
        "color": "#f19328",
        "score": 66,
        "url": "https://anilist.co/manga/35376"
      },
      {
        "id": "m44466",
        "title": "東方香霖堂 ~ Curiosities of Lotus Asia",
        "romaji": "Touhou Kourindou: Curiosities of Lotus Asia",
        "medium": "MANGA",
        "type": "소설",
        "year": 2003,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/44466-pOZgCBX7OoZJ.jpg",
        "color": "#f1a150",
        "score": 73,
        "url": "https://anilist.co/manga/44466"
      },
      {
        "id": "m188979",
        "title": "恋色の境界",
        "romaji": "Koiiro no Kyoukai",
        "medium": "MANGA",
        "type": "만화",
        "year": 2024,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx188979-OjQx8ci2J1Pu.jpg",
        "color": "#e48650",
        "score": 75,
        "url": "https://anilist.co/manga/188979"
      },
      {
        "id": "m137358",
        "title": "切れぬ牌などあんまりない！",
        "romaji": "Kirenu Pai nado Anmari Nai!",
        "medium": "MANGA",
        "type": "만화",
        "year": 2020,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx137358-CXbIEdxXVmCr.jpg",
        "color": "#ffc935",
        "score": 69,
        "url": "https://anilist.co/manga/137358"
      },
      {
        "id": "m116682",
        "title": "死神はきょうも舟を漕ぐ",
        "romaji": "Shinigami wa Kyou mo Fune wo Kogu",
        "medium": "MANGA",
        "type": "만화",
        "year": 2019,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx116682-LudsalE0bugV.jpg",
        "color": "#e4ae5d",
        "score": 69,
        "url": "https://anilist.co/manga/116682"
      },
      {
        "id": "m179961",
        "title": "紅魔館の女たち",
        "romaji": "Koumakan no Onnatachi",
        "medium": "MANGA",
        "type": "만화",
        "year": 2024,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx179961-HYbCnMrw5A33.jpg",
        "color": "#c95d50",
        "score": 69,
        "url": "https://anilist.co/manga/179961"
      },
      {
        "id": "m111657",
        "title": "The Grimoire of Usami 秘封倶楽部異界撮影記録",
        "romaji": "The Grimoire of Usami Hifuu Kurabu Ikai Satsuei Kiroku",
        "medium": "MANGA",
        "type": "만화",
        "year": 2019,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/b111657-Y3U8uH7yoflv.jpg",
        "color": "#d6bb1a",
        "score": 64,
        "url": "https://anilist.co/manga/111657"
      },
      {
        "id": "m127341",
        "title": "人間たちの幻想郷",
        "romaji": "Ningentachi no Gensokyo",
        "medium": "MANGA",
        "type": "만화",
        "year": 2019,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx127341-hfLwRVDUWjdZ.jpg",
        "color": "#e45d5d",
        "score": 68,
        "url": "https://anilist.co/manga/127341"
      },
      {
        "id": "m150757",
        "title": "早苗さんは家出中!",
        "romaji": "Sanae-san wa Iedechuu!",
        "medium": "MANGA",
        "type": "만화",
        "year": 2020,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx150757-vkrzGBLlSwA2.jpg",
        "color": "#f1935d",
        "score": 64,
        "url": "https://anilist.co/manga/150757"
      },
      {
        "id": "m174414",
        "title": "SPELL",
        "romaji": "SPELL",
        "medium": "MANGA",
        "type": "만화",
        "year": 2024,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx174414-sJd23FvRnFEs.jpg",
        "color": "#e4ae5d",
        "score": 63,
        "url": "https://anilist.co/manga/174414"
      },
      {
        "id": "m141795",
        "title": "東方文花帖 〜 Bohemian Archive in Japanese Red.",
        "romaji": "Touhou Bunkachou: Bohemian Archive in Japanese Red.",
        "medium": "MANGA",
        "type": "만화",
        "year": 2005,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx141795-JdUQNxQ5c3Mv.jpg",
        "color": "#e4c950",
        "score": 62,
        "url": "https://anilist.co/manga/141795"
      },
      {
        "id": "m155985",
        "title": "偽物に恋した魔法使い",
        "romaji": "Nisemono ni Koishita Mahoutsukai",
        "medium": "MANGA",
        "type": "만화",
        "year": 2022,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx155985-vuQXGY2TrSwd.png",
        "color": "#d6ae6b",
        "score": 63,
        "url": "https://anilist.co/manga/155985"
      },
      {
        "id": "m139879",
        "title": "はらぺこ魔理沙のしあわせごはん",
        "romaji": "Harapeko Marisa no Shiawase Gohan",
        "medium": "MANGA",
        "type": "만화",
        "year": 2019,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx139879-6hKAjcOC22bx.jpg",
        "color": "#f19343",
        "score": null,
        "url": "https://anilist.co/manga/139879"
      }
    ]
  },
  {
    "id": "takeuchi",
    "name": "타케우치 타카시",
    "bio": "동인 서클 시절부터 나스 키노코와 함께한 TYPE-MOON 공동 창업자이자 일러스트레이터. 「월희」, 「Fate/stay night」의 캐릭터 원안을 그림.",
    "tags": [
      "TYPE-MOON",
      "동인출신",
      "캐릭터원안"
    ],
    "native": "竹内友崇",
    "avatar": "https://s4.anilist.co/file/anilistcdn/staff/large/4054.jpg",
    "thumb": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10087-M4Hd9qrHGrXk.png",
    "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/banner/10087-32MFY9VnJQ7I.jpg",
    "anilist": "https://anilist.co/staff/99054",
    "links": [],
    "works": [
      {
        "id": "a10087",
        "title": "Fate/Zero",
        "romaji": "Fate/Zero",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2011,
        "roles": [
          "캐릭터 원안"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10087-M4Hd9qrHGrXk.png",
        "color": "#e4d65d",
        "score": 81,
        "url": "https://anilist.co/anime/10087"
      },
      {
        "id": "a19603",
        "title": "Fate/stay night [Unlimited Blade Works]",
        "romaji": "Fate/stay night: Unlimited Blade Works",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2014,
        "roles": [
          "캐릭터 원안",
          "감수"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx19603-ycT0pyEgDVQu.jpg",
        "color": "#e4a135",
        "score": 80,
        "url": "https://anilist.co/anime/19603"
      },
      {
        "id": "a98035",
        "title": "Fate/Apocrypha",
        "romaji": "Fate/Apocrypha",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2017,
        "roles": [
          "기획"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx98035-rdkjeqUUsG2j.jpg",
        "color": "#784328",
        "score": 70,
        "url": "https://anilist.co/anime/98035"
      },
      {
        "id": "a2593",
        "title": "空の境界 俯瞰風景",
        "romaji": "Kara no Kyoukai: Fukan Fuukei",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2007,
        "roles": [
          "캐릭터 원안"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx2593-FsRHa8PIl2OJ.jpg",
        "color": "#e44343",
        "score": 73,
        "url": "https://anilist.co/anime/2593"
      },
      {
        "id": "a166617",
        "title": "Fate/strange Fake",
        "romaji": "Fate/strange Fake",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2026,
        "roles": [
          "기획"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx166617-34fpC9y47tTx.png",
        "color": "#1a0df1",
        "score": 82,
        "url": "https://anilist.co/anime/166617"
      },
      {
        "id": "a103275",
        "title": "Fate/Grand Order -絶対魔獣戦線バビロニア-",
        "romaji": "Fate/Grand Order: Zettai Majuu Sensen Babylonia",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2019,
        "roles": [
          "캐릭터 디자인",
          "기획",
          "캐릭터 원안"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx103275-SN0wwshS3tWA.jpg",
        "color": "#5d78e4",
        "score": 78,
        "url": "https://anilist.co/anime/103275"
      }
    ]
  },
  {
    "id": "nasu",
    "name": "나스 키노코",
    "bio": "TYPE-MOON의 시나리오 라이터. 동인 비주얼 노벨 「월희」로 이름을 알렸고 「Fate/stay night」, 「공의 경계」 등을 씀.",
    "tags": [
      "TYPE-MOON",
      "동인출신",
      "시나리오",
      "Fate"
    ],
    "native": "奈須きのこ",
    "avatar": "https://s4.anilist.co/file/anilistcdn/staff/large/n98250-ouNNikoA7L9c.jpg",
    "thumb": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10087-M4Hd9qrHGrXk.png",
    "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/banner/10087-32MFY9VnJQ7I.jpg",
    "anilist": "https://anilist.co/staff/98250",
    "links": [],
    "works": [
      {
        "id": "a10087",
        "title": "Fate/Zero",
        "romaji": "Fate/Zero",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2011,
        "roles": [
          "원안",
          "기획"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10087-M4Hd9qrHGrXk.png",
        "color": "#e4d65d",
        "score": 81,
        "url": "https://anilist.co/anime/10087"
      },
      {
        "id": "a19603",
        "title": "Fate/stay night [Unlimited Blade Works]",
        "romaji": "Fate/stay night: Unlimited Blade Works",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2014,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx19603-ycT0pyEgDVQu.jpg",
        "color": "#e4a135",
        "score": 80,
        "url": "https://anilist.co/anime/19603"
      },
      {
        "id": "a98035",
        "title": "Fate/Apocrypha",
        "romaji": "Fate/Apocrypha",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2017,
        "roles": [
          "원안"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx98035-rdkjeqUUsG2j.jpg",
        "color": "#784328",
        "score": 70,
        "url": "https://anilist.co/anime/98035"
      },
      {
        "id": "a2593",
        "title": "空の境界 俯瞰風景",
        "romaji": "Kara no Kyoukai: Fukan Fuukei",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2007,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx2593-FsRHa8PIl2OJ.jpg",
        "color": "#e44343",
        "score": 73,
        "url": "https://anilist.co/anime/2593"
      },
      {
        "id": "a166617",
        "title": "Fate/strange Fake",
        "romaji": "Fate/strange Fake",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2026,
        "roles": [
          "감수"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx166617-34fpC9y47tTx.png",
        "color": "#1a0df1",
        "score": 82,
        "url": "https://anilist.co/anime/166617"
      },
      {
        "id": "a103275",
        "title": "Fate/Grand Order -絶対魔獣戦線バビロニア-",
        "romaji": "Fate/Grand Order: Zettai Majuu Sensen Babylonia",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2019,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx103275-SN0wwshS3tWA.jpg",
        "color": "#5d78e4",
        "score": 78,
        "url": "https://anilist.co/anime/103275"
      },
      {
        "id": "a3782",
        "title": "空の境界 殺人考察(前)",
        "romaji": "Kara no Kyoukai: Satsujin Kousatsu (Zen)",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2007,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx3782-b8NzFcoYs9vc.jpg",
        "color": "#fe9350",
        "score": 75,
        "url": "https://anilist.co/anime/3782"
      },
      {
        "id": "a21717",
        "title": "Fate/EXTRA Last Encore",
        "romaji": "Fate/EXTRA Last Encore",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2018,
        "roles": [
          "각본"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx21717-2gU0L4IvrUVC.jpg",
        "color": "#1a78ff",
        "score": 61,
        "url": "https://anilist.co/anime/21717"
      },
      {
        "id": "a3783",
        "title": "空の境界 痛覚残留",
        "romaji": "Kara no Kyoukai: Tsuukaku Zanryuu",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2008,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx3783-NziqsWetU1LK.jpg",
        "color": "#0daee4",
        "score": 77,
        "url": "https://anilist.co/anime/3783"
      },
      {
        "id": "a4282",
        "title": "空の境界 矛盾螺旋",
        "romaji": "Kara no Kyoukai: Mujun Rasen",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2008,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx4282-R19YmET0glSZ.jpg",
        "color": null,
        "score": 84,
        "url": "https://anilist.co/anime/4282"
      },
      {
        "id": "a4280",
        "title": "空の境界 伽藍の洞",
        "romaji": "Kara no Kyoukai: Garan no Dou",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2008,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx4280-GKUNVjzu5sUO.png",
        "color": "#e4355d",
        "score": 75,
        "url": "https://anilist.co/anime/4280"
      },
      {
        "id": "a6922",
        "title": "劇場版 Fate/stay night UNLIMITED BLADE WORKS",
        "romaji": "Fate/stay night Movie: UNLIMITED BLADE WORKS",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2010,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx6922-g3hsIYOWGXL8.jpg",
        "color": "#e47835",
        "score": 70,
        "url": "https://anilist.co/anime/6922"
      },
      {
        "id": "a5204",
        "title": "空の境界 忘却録音",
        "romaji": "Kara no Kyoukai: Boukyaku Rokuon",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2008,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx5204-6PdYdIXswcEo.png",
        "color": "#2850a1",
        "score": 70,
        "url": "https://anilist.co/anime/5204"
      }
    ]
  },
  {
    "id": "clamp",
    "name": "CLAMP",
    "bio": "동인 서클에서 출발한 여성 4인 창작 집단. 「카드캡터 사쿠라」, 「XXXHOLiC」, 「츠바사」 등 화려한 그림체의 작품을 다수 발표함.",
    "tags": [
      "동인출신",
      "창작집단",
      "판타지",
      "순정"
    ],
    "native": "CLAMP",
    "avatar": "https://s4.anilist.co/file/anilistcdn/staff/large/n96877-DZl7R4Zr0iFx.jpg",
    "thumb": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1575-hsmWM2ydNm1m.jpg",
    "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/banner/1575.jpg",
    "anilist": "https://anilist.co/staff/96877",
    "links": [],
    "works": [
      {
        "id": "a1575",
        "title": "コードギアス 反逆のルルーシュ",
        "romaji": "Code Geass: Hangyaku no Lelouch",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2006,
        "roles": [
          "캐릭터 원안"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1575-hsmWM2ydNm1m.jpg",
        "color": "#c9d678",
        "score": 85,
        "url": "https://anilist.co/anime/1575"
      },
      {
        "id": "a232",
        "title": "カードキャプターさくら",
        "romaji": "Cardcaptor Sakura",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 1998,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx232-ERyKCNNPJJeh.png",
        "color": "#f1d65d",
        "score": 81,
        "url": "https://anilist.co/anime/232"
      },
      {
        "id": "a10490",
        "title": "BLOOD-C",
        "romaji": "BLOOD-C",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2011,
        "roles": [
          "캐릭터 원안",
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10490-Rqx4jlTOMFWx.jpg",
        "color": "#863528",
        "score": 62,
        "url": "https://anilist.co/anime/10490"
      },
      {
        "id": "a97880",
        "title": "コードギアス 復活のルルーシュ",
        "romaji": "Code Geass: Fukkatsu no Lelouch",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2019,
        "roles": [
          "캐릭터 원안"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx97880-sZWHViJfrvXm.jpg",
        "color": "#4386e4",
        "score": 77,
        "url": "https://anilist.co/anime/97880"
      },
      {
        "id": "a59",
        "title": "ちょびっツ",
        "romaji": "Chobits",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2002,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx59-0J95ZHgt4uyP.jpg",
        "color": "#50a1e4",
        "score": 71,
        "url": "https://anilist.co/anime/59"
      },
      {
        "id": "a861",
        "title": "XXX ホリック",
        "romaji": "xxxHOLiC",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2006,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx861-rbZNhIXwS4JE.png",
        "color": "#864328",
        "score": 77,
        "url": "https://anilist.co/anime/861"
      },
      {
        "id": "a177",
        "title": "ツバサ・クロニクル",
        "romaji": "Tsubasa Chronicle",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2005,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx177-tU0wjdXRw5u8.png",
        "color": "#d6936b",
        "score": 71,
        "url": "https://anilist.co/anime/177"
      },
      {
        "id": "a8888",
        "title": "コードギアス 亡国のアキト 第1章 翼竜は舞い降りた",
        "romaji": "Code Geass: Boukoku no Akito 1 - Yokuryuu wa Maiorita",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2012,
        "roles": [
          "캐릭터 원안"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx8888-zrICq6gQTxP8.jpg",
        "color": "#5d93e4",
        "score": 69,
        "url": "https://anilist.co/anime/8888"
      },
      {
        "id": "a126830",
        "title": "コードギアス 奪還のロゼ",
        "romaji": "Code Geass: Dakkan no Rozé",
        "medium": "ANIME",
        "type": "웹 애니",
        "year": 2024,
        "roles": [
          "캐릭터 원안"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx126830-Mx56p5DMIjiq.png",
        "color": "#1a50f1",
        "score": 64,
        "url": "https://anilist.co/anime/126830"
      },
      {
        "id": "a5678",
        "title": "こばと。",
        "romaji": "Kobato.",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2009,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx5678-yqeedxnJLoT8.jpg",
        "color": "#e4ae50",
        "score": 76,
        "url": "https://anilist.co/anime/5678"
      },
      {
        "id": "a10681",
        "title": "劇場版 BLOOD-C The Last Dark",
        "romaji": "BLOOD-C: The Last Dark",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2012,
        "roles": [
          "캐릭터 원안",
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b10681-uogOpLtvaUX2.jpg",
        "color": "#5093c9",
        "score": 69,
        "url": "https://anilist.co/anime/10681"
      },
      {
        "id": "a372",
        "title": "劇場版 カードキャプターさくら 封印されたカード",
        "romaji": "Cardcaptor Sakura Movie: Fuinsareta Card",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2000,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx372-fTXJwelrAAC6.png",
        "color": "#f1c95d",
        "score": 80,
        "url": "https://anilist.co/anime/372"
      },
      {
        "id": "m30010",
        "title": "xxxHOLiC",
        "romaji": "xxxHOLiC",
        "medium": "MANGA",
        "type": "만화",
        "year": 2003,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx30010-NEPm8nwp7e0M.png",
        "color": "#e47835",
        "score": 82,
        "url": "https://anilist.co/manga/30010"
      },
      {
        "id": "a3091",
        "title": "xxxHOLiC◆継",
        "romaji": "xxxHOLiC◆Kei",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2008,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx3091-97Yr9KdWI3Ou.jpg",
        "color": "#286b78",
        "score": 80,
        "url": "https://anilist.co/anime/3091"
      }
    ]
  },
  {
    "id": "one",
    "name": "ONE",
    "bio": "개인 사이트에 연재한 웹코믹 「원펀맨」으로 이름을 알린 작가. 「모브사이코 100」의 원작자이기도 함. 투박한 그림체와 개그 감각이 특징.",
    "tags": [
      "웹코믹",
      "개인연재",
      "액션",
      "개그"
    ],
    "native": "ONE",
    "avatar": "https://s4.anilist.co/file/anilistcdn/staff/large/n111993-hpMoNCwhCq8L.png",
    "thumb": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21087-B5DHjqZ3kW4b.jpg",
    "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/banner/21087-sHb9zUZFsHe1.jpg",
    "anilist": "https://anilist.co/staff/111993",
    "links": [],
    "works": [
      {
        "id": "a21087",
        "title": "ワンパンマン",
        "romaji": "One Punch Man",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2015,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21087-B5DHjqZ3kW4b.jpg",
        "color": "#e4ae5d",
        "score": 82,
        "url": "https://anilist.co/anime/21087"
      },
      {
        "id": "a21507",
        "title": "モブサイコ100",
        "romaji": "Mob Psycho 100",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2016,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21507-6YUSbh2m0N1p.jpg",
        "color": "#d65d1a",
        "score": 84,
        "url": "https://anilist.co/anime/21507"
      },
      {
        "id": "m74347",
        "title": "ワンパンマン",
        "romaji": "One Punch-Man",
        "medium": "MANGA",
        "type": "만화",
        "year": 2012,
        "roles": [
          "스토리",
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx74347-sZpmNJ5xLwRK.jpg",
        "color": null,
        "score": 84,
        "url": "https://anilist.co/manga/74347"
      },
      {
        "id": "m85189",
        "title": "モブサイコ100",
        "romaji": "Mob Psycho 100",
        "medium": "MANGA",
        "type": "만화",
        "year": 2012,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/nx85189-06aXUBq5jwce.jpg",
        "color": "#ff0d00",
        "score": 85,
        "url": "https://anilist.co/manga/85189"
      },
      {
        "id": "a102449",
        "title": "モブサイコmini",
        "romaji": "Mob Psycho mini",
        "medium": "ANIME",
        "type": "스페셜",
        "year": 2016,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx102449-P13Qyzq9MczC.jpg",
        "color": "#a17835",
        "score": 64,
        "url": "https://anilist.co/anime/102449"
      },
      {
        "id": "m156553",
        "title": "バーサス",
        "romaji": "Versus",
        "medium": "MANGA",
        "type": "만화",
        "year": 2022,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/b156553-A4LuBaKiHN06.jpg",
        "color": "#f19350",
        "score": 74,
        "url": "https://anilist.co/manga/156553"
      },
      {
        "id": "a139586",
        "title": "Go! Saitama",
        "romaji": "Go! Saitama",
        "medium": "ANIME",
        "type": "웹 애니",
        "year": 2021,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx139586-Bd6VA8DW1CsY.png",
        "color": "#e4ae50",
        "score": 72,
        "url": "https://anilist.co/anime/139586"
      }
    ]
  },
  {
    "id": "fujimoto",
    "name": "후지모토 타츠키",
    "bio": "「파이어 펀치」, 「체인소 맨」, 단편 「룩 백」의 만화가. 영화적인 연출과 예측 불가한 전개로 유명함.",
    "tags": [
      "만화가",
      "다크판타지",
      "단편"
    ],
    "native": "藤本タツキ",
    "avatar": "https://s4.anilist.co/file/anilistcdn/staff/large/n119917-xrVbuHyr6y1I.jpg",
    "thumb": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx127230-DdP4vAdssLoz.png",
    "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/banner/127230-o8IRwCGVr9KW.jpg",
    "anilist": "https://anilist.co/staff/119917",
    "links": [],
    "works": [
      {
        "id": "a127230",
        "title": "チェンソーマン",
        "romaji": "Chainsaw Man",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2022,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx127230-DdP4vAdssLoz.png",
        "color": "#6b1a1a",
        "score": 83,
        "url": "https://anilist.co/anime/127230"
      },
      {
        "id": "m105778",
        "title": "チェンソーマン",
        "romaji": "Chainsaw Man",
        "medium": "MANGA",
        "type": "만화",
        "year": 2018,
        "roles": [
          "글·그림",
          "일러스트",
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx105778-euxXZEIfDY2u.png",
        "color": "#f1c90d",
        "score": 84,
        "url": "https://anilist.co/manga/105778"
      },
      {
        "id": "a174788",
        "title": "ルックバック",
        "romaji": "Look Back",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2024,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx174788-9LsUnn0oEppv.jpg",
        "color": "#e4bb50",
        "score": 86,
        "url": "https://anilist.co/anime/174788"
      },
      {
        "id": "m87170",
        "title": "ファイアパンチ",
        "romaji": "Fire Punch",
        "medium": "MANGA",
        "type": "만화",
        "year": 2016,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx87170-nyuwcN7rU4pc.jpg",
        "color": "#e4a15d",
        "score": 79,
        "url": "https://anilist.co/manga/87170"
      },
      {
        "id": "m146983",
        "title": "さよなら絵梨",
        "romaji": "Sayonara Eri",
        "medium": "MANGA",
        "type": "단편",
        "year": 2022,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx146983-pLf4apCkFwKL.jpg",
        "color": "#f1500d",
        "score": 85,
        "url": "https://anilist.co/manga/146983"
      },
      {
        "id": "m136807",
        "title": "ルックバック",
        "romaji": "Look Back",
        "medium": "MANGA",
        "type": "단편",
        "year": 2021,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx136807-KNfQQTRD4HUK.jpg",
        "color": "#f1f1c9",
        "score": 83,
        "url": "https://anilist.co/manga/136807"
      },
      {
        "id": "a198188",
        "title": "藤本タツキ 17-26",
        "romaji": "Fujimoto Tatsuki 17-26",
        "medium": "ANIME",
        "type": "극장판",
        "year": 2025,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx198188-h3w6uICVNhqh.png",
        "color": "#e4d650",
        "score": 79,
        "url": "https://anilist.co/anime/198188"
      },
      {
        "id": "m151194",
        "title": "フツーに聞いてくれ",
        "romaji": "Futsuu ni Kiite Kure",
        "medium": "MANGA",
        "type": "단편",
        "year": 2022,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx151194-sP36vxnvOUGQ.jpg",
        "color": null,
        "score": 70,
        "url": "https://anilist.co/manga/151194"
      },
      {
        "id": "m141157",
        "title": "藤本タツキ短編集 22-26",
        "romaji": "Fujimoto Tatsuki Tanpenshuu: 22-26",
        "medium": "MANGA",
        "type": "만화",
        "year": 2021,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx141157-ILmgH9puHckH.jpg",
        "color": "#f1bb5d",
        "score": 74,
        "url": "https://anilist.co/manga/141157"
      },
      {
        "id": "m97600",
        "title": "予言のナユタ",
        "romaji": "Yogen no Nayuta",
        "medium": "MANGA",
        "type": "단편",
        "year": 2015,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx97600-fEIZyenj4c1o.png",
        "color": "#ffd635",
        "score": 73,
        "url": "https://anilist.co/manga/97600"
      },
      {
        "id": "m101592",
        "title": "妹の姉",
        "romaji": "Imouto no Ane",
        "medium": "MANGA",
        "type": "단편",
        "year": 2018,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx101592-2m7Q9MR9DKB5.jpg",
        "color": "#f1bba1",
        "score": 67,
        "url": "https://anilist.co/manga/101592"
      },
      {
        "id": "a204080",
        "title": "IRIS OUT",
        "romaji": "IRIS OUT",
        "medium": "ANIME",
        "type": "웹 애니",
        "year": 2025,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b204080-VRTTOykaiNRV.png",
        "color": "#f1c9bb",
        "score": 83,
        "url": "https://anilist.co/anime/204080"
      },
      {
        "id": "m101784",
        "title": "恋は盲目",
        "romaji": "Koi wa Moumoku",
        "medium": "MANGA",
        "type": "단편",
        "year": 2013,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/nx101784-KbzWebNiiY9G.jpg",
        "color": null,
        "score": 70,
        "url": "https://anilist.co/manga/101784"
      },
      {
        "id": "a198726",
        "title": "チェンソー びより",
        "romaji": "Chainsaw Biyori",
        "medium": "ANIME",
        "type": "웹 애니",
        "year": 2025,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx198726-ys3lfvQfwBTM.png",
        "color": "#ae6b35",
        "score": 74,
        "url": "https://anilist.co/anime/198726"
      },
      {
        "id": "m98713",
        "title": "目が覚めたら女の子になっていた病",
        "romaji": "Me ga Sametara Onnanoko ni Natteita Yamai",
        "medium": "MANGA",
        "type": "단편",
        "year": 2017,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx98713-CbDFOdZhBpmi.png",
        "color": null,
        "score": 64,
        "url": "https://anilist.co/manga/98713"
      },
      {
        "id": "m101785",
        "title": "シカク",
        "romaji": "Shikaku",
        "medium": "MANGA",
        "type": "단편",
        "year": 2014,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/nx101785-uLHCwpKpAPOS.jpg",
        "color": "#a13543",
        "score": 69,
        "url": "https://anilist.co/manga/101785"
      },
      {
        "id": "m101955",
        "title": "佐々木くんが銃弾止めた",
        "romaji": "Sasaki-kun ga Judan Tometa",
        "medium": "MANGA",
        "type": "단편",
        "year": 2013,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/nx101955-MJ9JIEW5HzlT.jpg",
        "color": null,
        "score": 65,
        "url": "https://anilist.co/manga/101955"
      },
      {
        "id": "m100115",
        "title": "庭には二羽ニワトリがいた。",
        "romaji": "Niwa ni wa Niwa Niwatori ga Ita.",
        "medium": "MANGA",
        "type": "단편",
        "year": 2011,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx100115-Udo2bjLBOFXl.png",
        "color": "#d61a1a",
        "score": 62,
        "url": "https://anilist.co/manga/100115"
      },
      {
        "id": "m124142",
        "title": "人魚ラプソディ",
        "romaji": "Ningyo Rhapsody",
        "medium": "MANGA",
        "type": "단편",
        "year": 2014,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx124142-Ct9xNsJwQH4K.jpg",
        "color": null,
        "score": 68,
        "url": "https://anilist.co/manga/124142"
      }
    ]
  },
  {
    "id": "kui",
    "name": "쿠이 료코",
    "bio": "동인 활동과 단편집으로 주목받은 뒤 「던전밥」을 연재한 만화가. 세밀한 세계관 설정과 따뜻한 유머가 특징.",
    "tags": [
      "동인출신",
      "판타지",
      "단편집",
      "요리"
    ],
    "native": "九井諒子",
    "avatar": "https://s4.anilist.co/file/anilistcdn/staff/large/117171-SGW6E1dGEsLr.jpg",
    "thumb": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx153518-IVXPDY5ph3kO.jpg",
    "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/banner/153518-7uRvV7SLqmHV.jpg",
    "anilist": "https://anilist.co/staff/117171",
    "links": [],
    "works": [
      {
        "id": "a153518",
        "title": "ダンジョン飯",
        "romaji": "Dungeon Meshi",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2024,
        "roles": [
          "원작",
          "일러스트"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx153518-IVXPDY5ph3kO.jpg",
        "color": "#e48650",
        "score": 85,
        "url": "https://anilist.co/anime/153518"
      },
      {
        "id": "m86082",
        "title": "ダンジョン飯",
        "romaji": "Dungeon Meshi",
        "medium": "MANGA",
        "type": "만화",
        "year": 2014,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx86082-MXizJxzbijdd.jpg",
        "color": "#f1c993",
        "score": 88,
        "url": "https://anilist.co/manga/86082"
      },
      {
        "id": "m80993",
        "title": "九井諒子作品集 竜のかわいい七つの子",
        "romaji": "Ryuu no Kawaii Nanatsu no Ko",
        "medium": "MANGA",
        "type": "만화",
        "year": 2012,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx80993-RylU4jr9Toph.png",
        "color": null,
        "score": 72,
        "url": "https://anilist.co/manga/80993"
      },
      {
        "id": "m86495",
        "title": "ひきだしにテラリウム",
        "romaji": "Hikidashi ni Terrarium",
        "medium": "MANGA",
        "type": "만화",
        "year": 2013,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx86495-gS0quO2zcvbm.jpg",
        "color": "#e4ae50",
        "score": 72,
        "url": "https://anilist.co/manga/86495"
      },
      {
        "id": "m88294",
        "title": "竜の学校は山の上 九井諒子作品集",
        "romaji": "Ryuu no Gakkou wa Yama no Ue",
        "medium": "MANGA",
        "type": "만화",
        "year": 2011,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx88294-LH8UbIYVIkps.png",
        "color": "#f1860d",
        "score": 67,
        "url": "https://anilist.co/manga/88294"
      },
      {
        "id": "m126037",
        "title": "U12こどもふぇろーず",
        "romaji": "U12 Kodomo Fellows",
        "medium": "MANGA",
        "type": "만화",
        "year": 2016,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/b126037-sd0yth0n28pj.jpg",
        "color": "#e4d650",
        "score": null,
        "url": "https://anilist.co/manga/126037"
      },
      {
        "id": "m202581",
        "title": "九井諒子ラクガキ本 デイドリーム・アワー",
        "romaji": "Kui Ryouko Rakugakihon: Daydream Hour",
        "medium": "MANGA",
        "type": "만화",
        "year": 2024,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx202581-suxuBEy1VOdE.jpg",
        "color": "#e4c943",
        "score": 72,
        "url": "https://anilist.co/manga/202581"
      },
      {
        "id": "m192341",
        "title": "グラマラスフェローズ",
        "romaji": "Glamorous Fellows",
        "medium": "MANGA",
        "type": "만화",
        "year": 2018,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx192341-pxOa4KIiXyjt.jpg",
        "color": null,
        "score": null,
        "url": "https://anilist.co/manga/192341"
      },
      {
        "id": "m113992",
        "title": "コミティア30thクロニクル",
        "romaji": "Comitia 30th Chronicle",
        "medium": "MANGA",
        "type": "만화",
        "year": 2014,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/b113992-lybeWnp1YIup.jpg",
        "color": null,
        "score": null,
        "url": "https://anilist.co/manga/113992"
      },
      {
        "id": "m171503",
        "title": "Awesome Fellows! Perfect",
        "romaji": "Awesome Fellows! Perfect",
        "medium": "MANGA",
        "type": "만화",
        "year": 2016,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx171503-bFCrLuOsEkf0.png",
        "color": "#fe6b0d",
        "score": null,
        "url": "https://anilist.co/manga/171503"
      },
      {
        "id": "m186348",
        "title": "異種交流会",
        "romaji": "Ishu Kouryuukai",
        "medium": "MANGA",
        "type": "만화",
        "year": 2024,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx186348-vNMJxDfbj1Vg.jpg",
        "color": null,
        "score": null,
        "url": "https://anilist.co/manga/186348"
      },
      {
        "id": "m188353",
        "title": "はくみこころころ 「ハクメイとミコチ」トリビュートブック",
        "romaji": "Haku Miko Korokoro: \"Hakumei to Mikochi\" Tribute Book",
        "medium": "MANGA",
        "type": "만화",
        "year": 2017,
        "roles": [
          "일러스트"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx188353-d7o6YB7ZKtKB.jpg",
        "color": "#e4d6ae",
        "score": null,
        "url": "https://anilist.co/manga/188353"
      },
      {
        "id": "m193681",
        "title": "猫猫Fellows!",
        "romaji": "Nyan Nyan Fellows!",
        "medium": "MANGA",
        "type": "만화",
        "year": 2013,
        "roles": [
          "일러스트"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx193681-2mq9L9V3Ka3b.png",
        "color": "#f19343",
        "score": null,
        "url": "https://anilist.co/manga/193681"
      }
    ]
  },
  {
    "id": "akasaka",
    "name": "아카사카 아카",
    "bio": "「카구야 님은 고백받고 싶어」의 만화가이자 「최애의 아이」 원작자. 심리전과 연출이 돋보이는 스토리텔링으로 유명함.",
    "tags": [
      "만화가",
      "러브코미디",
      "원작자"
    ],
    "native": "赤坂アカ",
    "avatar": "https://s4.anilist.co/file/anilistcdn/staff/large/n97139-4XdvEiHyN8wl.png",
    "thumb": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101921-ufrjLzhSz7L1.jpg",
    "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/banner/101921-GgvvFhlNhzlF.jpg",
    "anilist": "https://anilist.co/staff/97139",
    "links": [],
    "works": [
      {
        "id": "a101921",
        "title": "かぐや様は告らせたい～天才たちの恋愛頭脳戦～",
        "romaji": "Kaguya-sama wa Kokurasetai: Tensaitachi no Renai Zunousen",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2019,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101921-ufrjLzhSz7L1.jpg",
        "color": "#e45086",
        "score": 83,
        "url": "https://anilist.co/anime/101921"
      },
      {
        "id": "a150672",
        "title": "【推しの子】",
        "romaji": "[Oshi no Ko]",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2023,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx150672-WqmmwZ4nMzAy.png",
        "color": "#ff35c9",
        "score": 84,
        "url": "https://anilist.co/anime/150672"
      },
      {
        "id": "m86635",
        "title": "かぐや様は告らせたい～天才たちの恋愛頭脳戦～",
        "romaji": "Kaguya-sama wa Kokurasetai: Tensaitachi no Renai Zunousen",
        "medium": "MANGA",
        "type": "만화",
        "year": 2015,
        "roles": [
          "글·그림",
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx86635-EdaLQmsn86Fy.png",
        "color": "#d61a35",
        "score": 87,
        "url": "https://anilist.co/manga/86635"
      },
      {
        "id": "m117195",
        "title": "【推しの子】",
        "romaji": "[Oshi no Ko]",
        "medium": "MANGA",
        "type": "만화",
        "year": 2020,
        "roles": [
          "스토리",
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx117195-r3kf8eF0xkDJ.png",
        "color": "#e450a1",
        "score": 77,
        "url": "https://anilist.co/manga/117195"
      },
      {
        "id": "a164117",
        "title": "アイドル",
        "romaji": "Idol",
        "medium": "ANIME",
        "type": "MV",
        "year": 2023,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx164117-PW0VR0S1nsba.png",
        "color": "#e450a1",
        "score": 86,
        "url": "https://anilist.co/anime/164117"
      },
      {
        "id": "a165557",
        "title": "第３期『かぐや様は告らせたい-ウルトラロマンティック-』 ／ ティザーPV 「石上優は語りたい」",
        "romaji": "Kaguya-sama wa Kokurasetai: Ultra Romantic 3rd Season Teaser PV - Ishigami Yuu wa Kataritai",
        "medium": "ANIME",
        "type": "웹 애니",
        "year": 2021,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b165557-q7A6HcZD0CHs.png",
        "color": "#f1d6c9",
        "score": 79,
        "url": "https://anilist.co/anime/165557"
      },
      {
        "id": "m85138",
        "title": "ib -インスタントバレット-",
        "romaji": "ib: Instant Bullet",
        "medium": "MANGA",
        "type": "만화",
        "year": 2013,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx85138-74SNsMS77eTC.jpg",
        "color": null,
        "score": 71,
        "url": "https://anilist.co/manga/85138"
      },
      {
        "id": "m163754",
        "title": "恋愛代行",
        "romaji": "Renai Daikou",
        "medium": "MANGA",
        "type": "만화",
        "year": 2023,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx163754-eVp3Nal8rAjZ.png",
        "color": "#e44386",
        "score": 65,
        "url": "https://anilist.co/manga/163754"
      },
      {
        "id": "m102423",
        "title": "かぐや様を語りたい",
        "romaji": "Kaguya-sama wo Kataritai",
        "medium": "MANGA",
        "type": "만화",
        "year": 2018,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx102423-KivaDoKq5Ph2.jpg",
        "color": "#d61a1a",
        "score": 72,
        "url": "https://anilist.co/manga/102423"
      },
      {
        "id": "m186909",
        "title": "メルヘンクラウン",
        "romaji": "Maerchen Crown",
        "medium": "MANGA",
        "type": "만화",
        "year": 2025,
        "roles": [
          "스토리"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx186909-AWR75ixfyI3F.jpg",
        "color": "#c9f1f1",
        "score": 51,
        "url": "https://anilist.co/manga/186909"
      }
    ]
  },
  {
    "id": "hamaji",
    "name": "하마지 아키",
    "bio": "4컷 만화 「봇치 더 록!」의 작가. 귀여운 캐릭터와 밴드 소재로 큰 인기를 얻음.",
    "tags": [
      "4컷만화",
      "밴드",
      "일러스트"
    ],
    "native": "はまじあき",
    "avatar": "https://s4.anilist.co/file/anilistcdn/staff/large/n144218-1JwnHSv1tLpX.jpg",
    "thumb": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx130003-HTDmeL4RGeJ4.png",
    "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/banner/130003-5F90a7BtsPQN.jpg",
    "anilist": "https://anilist.co/staff/144218",
    "links": [],
    "works": [
      {
        "id": "a130003",
        "title": "ぼっち・ざ・ろっく！",
        "romaji": "Bocchi the Rock!",
        "medium": "ANIME",
        "type": "TV 애니",
        "year": 2022,
        "roles": [
          "원작"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx130003-HTDmeL4RGeJ4.png",
        "color": "#e4bb50",
        "score": 87,
        "url": "https://anilist.co/anime/130003"
      },
      {
        "id": "m111258",
        "title": "ぼっち・ざ・ろっく！",
        "romaji": "Bocchi the Rock!",
        "medium": "MANGA",
        "type": "만화",
        "year": 2018,
        "roles": [
          "글·그림",
          "원작",
          "캐릭터 디자인"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx111258-JWKMq8VGpdiL.jpg",
        "color": "#e4d61a",
        "score": 82,
        "url": "https://anilist.co/manga/111258"
      },
      {
        "id": "m123223",
        "title": "きらりブックス迷走中！",
        "romaji": "Kirari Books Meisouchuu!",
        "medium": "MANGA",
        "type": "만화",
        "year": 2015,
        "roles": [
          "글·그림"
        ],
        "cover": "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx123223-LNWFWn6AJqwt.jpg",
        "color": "#1aaed6",
        "score": 60,
        "url": "https://anilist.co/manga/123223"
      }
    ]
  }
];
