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
      { featured: true, cover: "featured/3796843.png", coverSource: "https://fantia.jp/posts/3796843", title: "深夜の新作リップ実演会", romaji: "심야 신작 립 시연회", type: "동인 영상", year: 2026, note: "판티아 · 4K · 표지는 HD판", url: "https://fantia.jp/posts/4353076" },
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
      { title: "Mona Daily Life with Slime – Fountain of Pleasure", romaji: "모나와 슬라임의 일상 · 분수 편", type: "동인 영상", year: 2026, note: "페트리온 · 제작 중", url: "https://www.patreon.com/ViciNeko/posts/mona-daily-life-175763751" },
      { cover: "featured/70289191.webp", title: "Yomiya - Akuma Slayer 4K", romaji: "요이미야 · Akuma Slayer", type: "일러스트", year: 2022, note: "페트리온 · 2022-08-09 · 일반판", url: "https://www.patreon.com/ViciNeko/posts/yomiya-akuma-4k-70289191" },
      { cover: "featured/2051123335522820407.jpg", coverSource: "https://x.com/vici_neko/status/2051123335522820407", title: "Cissia x Belle – Snack Hunt", type: "동인 영상", year: 2026, note: "페트리온 · 단편", url: "https://www.patreon.com/ViciNeko/posts/cissia-x-belle-9-157133847" },
      { featured: true, cover: "featured/2008896778436051166.jpg", coverSource: "https://x.com/vici_neko/status/2008896778436051166", title: "Ganyu x Keqing – Winter Nights With You", type: "동인 영상", year: 2026, note: "페트리온 · 단편", url: "https://www.patreon.com/ViciNeko/posts/ganyu-x-keqing-o-147511398" },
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
      { featured: true, cover: "featured/fantia-4204148.png", title: "風呂場で2", romaji: "욕실에서 2", type: "동인 영상", year: 2026, note: "판티아 · 5분 58초", url: "https://fantia.jp/posts/4204148" },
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
      { title: "奉仕巫女 咲良ハル", romaji: "봉사 무녀 사쿠라 하루", type: "동인 영상", year: 2025, note: "판티아 · 제작 경과 2", url: "https://fantia.jp/posts/3656535" },
      { featured: true, cover: "featured/2883619.gif", title: "ギャルママのお出かけ中に", romaji: "갸루 마마의 외출 중에", type: "동인 영상", year: 2024, note: "판티아 · 2024-07-20", url: "https://fantia.jp/posts/2883619" },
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
      { featured: true, title: "寝取られ秋葉様　競泳水着セクハラ編", romaji: "아키하 님 · 경영 수영복 편", type: "동인 영상", year: 2026, note: "판티아 · 전편 완성", url: "https://fantia.jp/posts/4346360" },
      { title: "寝取られ秋葉様　チアコス乱交編", type: "동인 영상", note: "이와라 · 게시일 미확인", url: "https://ecchi.iwara.tv/videos/4kbwafpkz0tyv3k4m" }
    ]
  },
  {
    id: "annaanon", name: "Anna Anon", native: "lAnnaAnonl", r18: true,
    tags: ["코이카츠", "3D 모델링", "동인 영상"],
    bio: "3D 캐릭터 모델과 애니메이션을 제작함. 페트리온에 단편과 캐릭터 제작 과정을 공개함.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/lAnnaAnonl" },
      { label: "X", url: "https://x.com/TheSafeAnnaAnon" },
      { label: "픽시브", url: "https://www.pixiv.net/users/37736420" }
    ],
    updates: FANTIA_NEWS.annaanon,
    works: [
      { featured: true, cover: "featured/118653152.jpg", title: "Vault Girl Animation", romaji: "볼트 걸 애니메이션", type: "동인 영상", year: 2024, note: "픽시브 · 2024-05-12", url: "https://www.pixiv.net/artworks/118653152" },
      { title: "Recruitment Drive", romaji: "신입 모집", type: "동인 영상", year: 2026, note: "페트리온 · 2026-04-26", url: "https://www.patreon.com/lAnnaAnonl/posts/recruitment-156580398" },
      { title: "Scenic Views", type: "동인 영상", year: 2026, note: "페트리온 · 2026-04-26", url: "https://www.patreon.com/lAnnaAnonl/posts/scenic-views-156578367" }
    ]
  },
  {
    id: "bengugu", name: "Bengugu's MMD", native: "Bengugu", r18: true,
    tags: ["MMD", "호요버스", "동인 영상"],
    bio: "원신 캐릭터로 MMD 영상을 제작함. 「Fontaine_Duel」은 제작 단계별 영상과 완성본을 공개함.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/Bengugu" },
      { label: "X", url: "https://x.com/bengugu945" }
    ],
    updates: FANTIA_NEWS.bengugu,
    works: [
      { cover: "featured/123309380.152.webp", frameAt: 152, title: "Xianyun_RAVE", romaji: "한운 · RAVE", type: "동인 영상", year: 2025, note: "페트리온 · 2025-02-28 · 일반판", url: "https://www.patreon.com/Bengugu/posts/genshin-impact-123309380" },
      { featured: true, cover: "featured/135843748.290.webp", frameAt: 290, title: "Fontaine_Duel", romaji: "폰타인 결투", type: "동인 영상", year: 2025, note: "페트리온 · 2025-08-06", url: "https://www.patreon.com/Bengugu/posts/fontaine-duel-135843748" },
      { title: "Xianyun_RAVE Plus", type: "동인 영상", year: 2025, note: "페트리온 · 2025-05-17", url: "https://www.patreon.com/Bengugu/posts/xianyun-rave-129202646" }
    ]
  },
  {
    id: "blobcg", name: "BlobCG", r18: true,
    tags: ["3D 렌더링", "VR", "동인 영상"],
    bio: "3D 렌더링과 애니메이션을 제작함. 「Ryza」의 추가 장면과 「Mythra」의 VR 버전을 별도로 공개함.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/BlobCG" },
      { label: "X", url: "https://x.com/BlobCG" }
    ],
    updates: FANTIA_NEWS.blobcg,
    works: [
      { title: "Ryza Extra", type: "동인 영상", year: 2024, note: "페트리온 · 2024-05-22", url: "https://www.patreon.com/BlobCG/posts/ryza-extra-104703282" },
      { featured: true, cover: "featured/2104623924466135267.jpg", title: "Admiral Nakhimov - Azur Lane", romaji: "어드미럴 나히모프 · 벽람항로", type: "동인 영상", year: 2026, note: "X · 2026-09-29", url: "https://x.com/BlobCG/status/2104623924466135267" },
      { title: "Ryza", romaji: "라이자", type: "동인 영상", year: 2024, note: "페트리온 · 2024-04-21", url: "https://www.patreon.com/BlobCG/posts/ryza-release-102788223" },
      { title: "Mythra VR", type: "동인 영상", year: 2024, note: "페트리온 · 2024-01-23", url: "https://www.patreon.com/BlobCG/posts/mythra-vr-97050841" }
    ]
  },
  {
    id: "croovensfw", name: "CrooveNSFW", native: "croove_nsfw", r18: true,
    tags: ["블루아카", "일러스트", "동인 영상"],
    bio: "일러스트와 영상을 제작함. 페트리온에서 월별 영상과 다음 작품의 제작 경과를 구분해 올림.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/croove" },
      { label: "Linktree", url: "https://linktr.ee/crooveNSFW" },
      { label: "X", url: "https://x.com/croove_nsfw" },
      { label: "픽시브", url: "https://www.pixiv.net/users/97400494" },
      { label: "이와라", url: "https://www.iwara.tv/profile/croove" }
    ],
    updates: FANTIA_NEWS.croovensfw,
    works: [
      { featured: true, cover: "featured/2083357035857584400.jpg", title: "💗😍⚓️", romaji: "2026년 8월 공개 영상", type: "동인 영상", year: 2026, note: "X · 2026-08-01", url: "https://x.com/croove_nsfw/status/2083357035857584400" },
      { title: "[Video] November 2026", romaji: "2026년 11월 영상", type: "동인 영상", year: 2026, note: "페트리온 · 2026-11-07", url: "https://www.patreon.com/croove/posts/video-november-174616986" },
      { title: "[Video] October 2026", type: "동인 영상", year: 2026, note: "페트리온 · 2026-10-03", url: "https://www.patreon.com/croove/posts/video-october-171275623" },
      { title: "[Video] September 2026", type: "동인 영상", year: 2026, note: "페트리온 · 2026-09-05", url: "https://www.patreon.com/croove/posts/video-september-168650519" }
    ]
  },
  {
    id: "deliriumbear", name: "Delirium bear", native: "Deliriumベア@NTR", r18: true,
    tags: ["코이카츠", "씬 데이터", "동인 영상"],
    bio: "코이카츠로 장면을 연출하고 애니메이션과 이미지, 씬 데이터를 함께 공개함.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/u82901778" },
      { label: "X", url: "https://x.com/Delirium_Bear" },
      { label: "픽시브", url: "https://www.pixiv.net/users/12939170" }
    ],
    updates: FANTIA_NEWS.deliriumbear,
    works: [
      { featured: true, cover: "featured/125616223.webp", frameAt: 6, title: "私の図書館員 (My Librarian Chan) ⑦", romaji: "나의 사서 ⑦", type: "동인 영상", year: 2025, note: "페트리온 · 2025-03-31", url: "https://www.patreon.com/u82901778/posts/si-notu-shu-guan-125616223" },
      { title: "もう少しだけ。。⑩", romaji: "조금만 더 ⑩", type: "동인 영상", year: 2026, note: "페트리온 · 2026-08-22", url: "https://www.patreon.com/u82901778/posts/moushao-shidake-167342511" },
      { title: "夏色のコワレモノ - 01", type: "동인 영상", year: 2026, note: "페트리온 · 2026-05-14", url: "https://www.patreon.com/u82901778/posts/xia-se-01-158269300" },
      { title: "私の図書館員 ⑧", romaji: "My Librarian Chan", type: "동인 영상", year: 2026, note: "페트리온 · 2026-03-16", url: "https://www.patreon.com/u82901778/posts/si-notu-shu-guan-153181277" }
    ]
  },
  {
    id: "eatwaffles", name: "EatWaffles", native: "eat waffles · DoujinWaffles", r18: true,
    tags: ["코이카츠", "CharaStudio", "동인 영상"],
    bio: "MMD로 활동을 시작해 코이카츠의 CharaStudio로 옮긴 3D 애니메이터. 팬박스에 의상별 버전과 작업 소식을 올림.",
    links: [
      { label: "픽시브 팬박스", url: "https://eatwaffles.fanbox.cc/" },
      { label: "픽시브", url: "https://www.pixiv.net/users/85017553" },
      { label: "이와라", url: "https://www.iwara.tv/profile/eatwaffles" },
      { label: "X", url: "https://x.com/DoujinWaffles" }
    ],
    updates: FANTIA_NEWS.eatwaffles,
    works: [
      { featured: true, cover: "featured/12958577.jpg", title: "Sunbringer Dracaene + alt outfit", romaji: "선브링어 드라케네 · 의상 버전", type: "동인 영상", year: 2026, note: "픽시브 팬박스 · 2026-11-19", url: "https://eatwaffles.fanbox.cc/posts/12958577" },
      { title: "Thiren NPC", type: "동인 영상", year: 2026, note: "픽시브 팬박스 · 2026-05-13", url: "https://eatwaffles.fanbox.cc/posts/11899469" }
    ]
  },
  {
    id: "kemkem", name: "kemkem", native: "kemkemMMD", r18: true,
    tags: ["MMD", "동인 영상"],
    bio: "트럼프 무늬로 캐릭터를 구분하는 MMD 작가. 판티아에 캐릭터와 음성이 다른 버전, 월별 제작 경과를 올림.",
    links: [
      { label: "판티아", url: "https://fantia.jp/fanclubs/114707" },
      { label: "X", url: "https://x.com/kemkemMMD" },
      { label: "이와라", url: "https://www.iwara.tv/profile/kemkem" },
      { label: "Maniac DB (작품 색인)", url: "https://maniacdb.com/3d/artist/kemkem/" }
    ],
    updates: FANTIA_NEWS.kemkem,
    works: [
      { featured: true, cover: "featured/fantia-4300885.png", title: "♣が金ビキニで・・・", type: "동인 영상", year: 2026, note: "판티아 · 2026-10-27", url: "https://fantia.jp/posts/4300885" },
      { title: "♠でラビットホール", romaji: "래빗홀", type: "동인 영상", year: 2024, note: "이와라 · Maniac DB 수록 · 2024-09-27", url: "https://maniacdb.com/3d/artist/kemkem/" },
      { title: "♣と体育倉庫で・・・", type: "동인 영상", year: 2023, note: "이와라 · Maniac DB 수록 · 2023-06-12", url: "https://maniacdb.com/3d/artist/kemkem/" }
    ]
  },
  {
    id: "kitourijicho", name: "Kitou Rijicho", native: "鬼頭 茂樹 理事長", r18: true,
    tags: ["연재", "3D 애니메이션", "동인 영상"],
    bio: "판티아에서 시즌과 회차별로 3D 영상을 연재함. 같은 회차의 의상과 카메라 연출을 바꾼 버전도 제작함.",
    links: [
      { label: "판티아", url: "https://fantia.jp/fanclubs/79222" },
      { label: "X", url: "https://x.com/kitou_rijicho" }
    ],
    updates: FANTIA_NEWS.kitourijicho,
    works: [
      { featured: true, title: "僕の好きな人はヤリマンだった シーズン3", romaji: "내가 좋아하는 그 아이는 걸레였다 시즌 3", type: "동인 영상", year: 2026, note: "판티아 · 2026-08-08 · 제1화", url: "https://fantia.jp/posts/4184672" },
      { title: "변태 경찰 시즌 2", type: "동인 영상", note: "4K · 보유본 표기" }
    ]
  },
  {
    id: "mrnoface", name: "Mr. No Face", r18: true,
    tags: ["젠존제", "4K", "동인 영상"],
    bio: "젠레스 존 제로의 엔젤 디를 다룬 「AOD- COUNTDOWNKRUSH!」를 제작함. 보유본은 4K 60fps 영상에 효과음을 넣은 버전임.",
    works: [
      { featured: true, title: "AOD- COUNTDOWNKRUSH!", type: "동인 영상", note: "보유본 · 3840×2160 · 60fps · 7분 56초" }
    ]
  },
  {
    id: "ngon", name: "Ngon", native: "Ngon's MMD Club · Ngon_MMD", r18: true,
    tags: ["MMD", "4K", "동인 영상"],
    bio: "MMD 댄스 영상을 제작함. 페트리온과 판티아에서 활동하며 이전 작품을 4K로 다시 공개함.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/Ngon_MMD" },
      { label: "판티아", url: "https://fantia.jp/fanclubs/26637" },
      { label: "Linktree", url: "https://linktr.ee/ngon_mmd" },
      { label: "이와라", url: "https://www.iwara.tv/profile/ngon" }
    ],
    updates: FANTIA_NEWS.ngon,
    works: [
      { featured: true, cover: "featured/fantia-4256875.jpg", coverSource: "https://fantia.jp/posts/4256875", title: "Soniko and the Gentleman Hands' Friendly Hip-Swinging Dance", romaji: "소니코 댄스 · 미니 리메이크", type: "동인 영상", year: 2026, note: "페트리온 · 2026-09-27 · 미니 리메이크", url: "https://www.patreon.com/Ngon_MMD/posts/soniko-and-hands-170723042" },
      { title: "Mash NTR Series", type: "동인 영상", year: 2025, note: "페트리온 · 2025-09-30 · 구작 재공개", url: "https://www.patreon.com/Ngon_MMD/posts/old-videos-mash-140098026" }
    ]
  },
  {
    id: "pehkoi", name: "Peh-koi", r18: true,
    tags: ["애니메이션", "동인 영상"],
    bio: "팬박스에 신작 예고를 먼저 올린 뒤 고화질판과 무음판을 나눠 공개함.",
    links: [
      { label: "픽시브 팬박스", url: "https://peh-koi.fanbox.cc/" },
      { label: "픽시브", url: "https://www.pixiv.net/users/1362832" },
      { label: "X", url: "https://x.com/Pelial072636761" }
    ],
    updates: FANTIA_NEWS.pehkoi,
    works: [
      { title: "NTRの天使様4.3", romaji: "NTR 천사님 4.3", type: "동인 영상", year: 2026, note: "픽시브 팬박스 · 2026-12-09 · 고화질판", url: "https://peh-koi.fanbox.cc/posts/12901465" },
      { featured: true, cover: "featured/12875847.jpg", title: "彼女、NTRます：千鶴➁", type: "동인 영상", year: 2026, note: "픽시브 팬박스 · 2026-12-05 · 무음판", url: "https://peh-koi.fanbox.cc/posts/12875847" }
    ]
  },
  {
    id: "sodeno19", name: "Sodeno19", r18: true,
    tags: ["3D 애니메이션", "원신", "동인 영상"],
    bio: "3D 포스터와 애니메이션을 제작함. 장편 제작 경과를 순서대로 공개하고 캐릭터별 단편도 올림.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/sodeno19" },
      { label: "X", url: "https://x.com/sodeno191" }
    ],
    updates: FANTIA_NEWS.sodeno19,
    works: [
      { featured: true, cover: "featured/2042085958011548145.jpg", title: "Fluerdelys short 1", romaji: "플뢰르 드 리스 단편 1", type: "동인 영상", year: 2026, note: "X · 2026-04-09", url: "https://x.com/sodeno191/status/2042085958011548145" },
      { title: "cartethyia full", romaji: "카르티시아 완성본", type: "동인 영상", year: 2026, note: "페트리온 · 2026-12-13", url: "https://www.patreon.com/sodeno19/posts/cartethyia-full-178111054" },
      { title: "sparxie short 1", type: "동인 영상", year: 2026, note: "페트리온 · 2026-09-14", url: "https://www.patreon.com/sodeno19/posts/sparxie-short-1-169511521" },
      { title: "rosaria short 1", type: "동인 영상", year: 2026, note: "페트리온 · 2026-08-03", url: "https://www.patreon.com/sodeno19/posts/rosaria-short-1-165687508" }
    ]
  },
  {
    id: "takoiyaki", name: "TAKOIyaki", native: "taKOIyaki · takoiyaki69", r18: true,
    tags: ["호요버스", "3D 애니메이션", "동인 영상"],
    bio: "게임 캐릭터가 등장하는 영상을 제작함. 페트리온에 제작 경과와 완성본, 배경음악만 남긴 버전을 올림.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/Takoiyaki" },
      { label: "Linktree", url: "https://linktr.ee/takoiyaki" },
      { label: "X", url: "https://x.com/takoiyaki69" },
      { label: "픽시브", url: "https://www.pixiv.net/users/95733465" }
    ],
    updates: FANTIA_NEWS.takoiyaki,
    works: [
      { featured: true, cover: "featured/178087411.png", title: "Astra x Evelyn_Fiyacraka", romaji: "아스트라 × 이블린 · Fiyacraka", type: "동인 영상", year: 2026, note: "페트리온 · 2026-12-13 · 완성본", url: "https://www.patreon.com/Takoiyaki/posts/astra-x-evelyn-178087411" },
      { title: "HYPNOSIS - ft. Mlondoll", type: "동인 영상", year: 2026, note: "페트리온 · 2026-07-31 · 40초", url: "https://www.patreon.com/Takoiyaki/posts/40s-short-video-165318200" }
    ]
  },
  {
    id: "tamangoworks", name: "tamangoworks", r18: true,
    tags: ["3DCG", "동인 서클", "동인 영상"],
    bio: "「人妻ビルドトレーニング」과 「one room gal」을 DLsite에서 발매한 동인 서클.",
    links: [
      { label: "DLsite", url: "https://www.dlsite.com/maniax/circle/profile/=/maker_id/RG43514.html" }
    ],
    updates: [
      { date: "2025-03-31", title: "one room gal", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ01348097.html" },
      { date: "2018-12-08", title: "人妻ビルドトレーニング", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ238652.html" }
    ],
    works: [
      { cover: "featured/RJ01348097.webp", frameAt: 155, title: "one room gal", romaji: "원룸 갸루", type: "동인 영상", year: 2025, note: "DLsite · 2025-03-31", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ01348097.html" },
      { featured: true, cover: "featured/RJ238652.1102.webp", frameAt: 1102, title: "人妻ビルドトレーニング", type: "동인 영상", year: 2018, note: "DLsite · 2018-12-08", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ238652.html" }
    ]
  },
  {
    id: "ubermation", name: "Übermation", native: "uebermation", r18: true,
    tags: ["원신", "3D 렌더링", "동인 영상"],
    bio: "3D 애니메이션과 렌더 이미지를 제작함. 「Mona」는 파트별로 공개한 뒤 4K와 1080p 통합본을 올림.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/uebermation" },
      { label: "픽시브 팬박스", url: "https://uebermation.fanbox.cc/" }
    ],
    updates: FANTIA_NEWS.ubermation,
    works: [
      { featured: true, cover: "featured/177274997.242.webp", frameAt: 242, title: "Mona Full", romaji: "모나", type: "동인 영상", year: 2026, note: "페트리온 · 2026-12-04 · 4K·1080p", url: "https://www.patreon.com/uebermation/posts/mona-full-4k-alt-177274997" },
      { title: "Remielle - Renders", type: "일러스트", year: 2026, note: "페트리온 · 2026-12-08 · 렌더 이미지", url: "https://www.patreon.com/uebermation/posts/remielle-renders-177604394" }
    ]
  },
  {
    id: "acha", name: "あちゃ", native: "아챠 · atya001", r18: true,
    tags: ["MMD", "3D 애니메이션", "동인 영상"],
    bio: "판티아의 「あちゃファンクラブ」에서 MMD 영상과 캐릭터 소개, 자막을 추가한 버전을 공개함.",
    links: [
      { label: "판티아", url: "https://fantia.jp/fanclubs/119451" },
      { label: "X", url: "https://x.com/atya001" },
      { label: "픽시브", url: "https://www.pixiv.net/users/246189" }
    ],
    updates: FANTIA_NEWS.acha,
    works: [
      { featured: true, cover: "featured/867598.webp", frameAt: 1, title: "「爆乳ビッチちゃんのドスケベサロン」 メニューを決める前に爆乳パイズリで ドスケベアピールお試しブッコヌキ♥", romaji: "살롱 · 체험 편", type: "동인 영상", year: 2021, note: "판티아 · 2021-08-26", url: "https://fantia.jp/posts/867598" },
      { title: "媚津痴女学院 2", type: "동인 영상", year: 2026, note: "판티아 · 2026-10-24 · 시리즈 2편", url: "https://fantia.jp/posts/4296770" },
      { title: "媚津痴女学院", type: "동인 영상", year: 2026, note: "판티아 · 2026-09-26 · 시리즈 1편 · 자막판 추가", url: "https://fantia.jp/posts/4254190" }
    ]
  },
  {
    id: "ayakashiworks", name: "あやかしワークス", native: "아야카시 웍스", r18: true,
    tags: ["3DCG", "동인 서클", "동인 영상"],
    bio: "「妹るーてぃん！」 시리즈를 제작한 동인 서클. 2022년 첫 편에 이어 2026년 후속편을 발매함.",
    links: [
      { label: "DLsite", url: "https://www.dlsite.com/maniax/circle/profile/=/maker_id/RG62156.html" }
    ],
    updates: [
      { date: "2026-08-15", title: "妹るーてぃん！2", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ01652706.html" },
      { date: "2022-01-08", title: "妹るーてぃん!", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ365250.html" }
    ],
    works: [
      { featured: true, title: "妹るーてぃん！2", romaji: "여동생 루틴! 2", type: "동인 영상", year: 2026, note: "DLsite · 2026-08-15", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ01652706.html" },
      { title: "妹るーてぃん!", romaji: "여동생 루틴! 1", type: "동인 영상", year: 2022, note: "DLsite · 2022-01-08", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ365250.html" }
    ]
  },
  {
    id: "ayagidaifuku", name: "あやぎ大福", native: "아야기 다이후쿠 · IN_THE_MOCHI", r18: true,
    tags: ["일러스트", "애니메이션", "동인 영상"],
    bio: "판티아의 「和菓子会員」에서 캐릭터 일러스트와 스케치를 공개하며 영상도 제작함.",
    links: [
      { label: "판티아", url: "https://fantia.jp/fanclubs/9712" },
      { label: "픽시브", url: "https://www.pixiv.net/users/106903" },
      { label: "X", url: "https://x.com/IN_THE_MOCHI" }
    ],
    updates: FANTIA_NEWS.ayagidaifuku,
    works: [
      { cover: "featured/4270202.png", title: "ミルクokyn", type: "일러스트", year: 2026, note: "판티아 · 2026-10-05", url: "https://fantia.jp/posts/4270202" },
      { featured: true, cover: "featured/4053024.png", title: "水着lmyちゃん", type: "일러스트", year: 2026, note: "판티아 · 2026-05-16", url: "https://fantia.jp/posts/4053024" },
      { cover: "featured/4247751.png", title: "水着メイドkyちゃん", type: "일러스트", year: 2026, note: "판티아 · 2026-09-21", url: "https://fantia.jp/posts/4247751" },
      { title: "らくがきsonちゃん", type: "일러스트", year: 2026, note: "판티아 · 2026-08-31 · 스케치", url: "https://fantia.jp/posts/4219349" }
    ]
  },
  {
    id: "sandwichworks", name: "さんどいっちわーくす", native: "샌드위치 웍스", r18: true,
    tags: ["3DCG", "동인 서클", "동인 영상"],
    bio: "「여름방학의 보물찾기」를 제작한 3D 영상 서클. 중편은 2022년 일본어판에 이어 2023년 한국어 자막판을 발매함.",
    links: [
      { label: "DLsite", url: "https://www.dlsite.com/maniax/circle/profile/=/maker_id/RG19360.html" }
    ],
    updates: [
      { date: "2022-12-12", title: "たからさがしのなつやすみ【中編】", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ01000387.html" },
      { date: "2014-03-01", title: "たからさがしのなつやすみ【前編】", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ112034.html" }
    ],
    works: [
      { featured: true, title: "たからさがしのなつやすみ【中編】", romaji: "여름방학의 보물찾기 중편", type: "동인 영상", year: 2022, note: "DLsite · 2022-12-12 · 한국어 자막판 2023년", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ01000387.html" },
      { title: "たからさがしのなつやすみ【前編】", romaji: "여름방학의 보물찾기 전편", type: "동인 영상", year: 2014, note: "DLsite · 2014-03-01", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ112034.html" }
    ]
  },
  {
    id: "myurumake", name: "みゅるめーく", native: "myurumake", r18: true,
    tags: ["3DCG", "동인 서클", "동인 영상"],
    bio: "3DCG 애니메이션을 제작하는 동인 서클. 2022년과 2025년에 매니저 시리즈를 한 편씩 발매함.",
    links: [
      { label: "DLsite", url: "https://www.dlsite.com/maniax/circle/profile/=/maker_id/RG69076.html" }
    ],
    updates: [
      { date: "2025-08-07", title: "都合のいい性処理マネージャー 沙里ちゃんは今日も、される。", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ01387326.html" },
      { date: "2022-09-29", title: "僕らの都合のいい性処理マネージャー", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ422284.html" }
    ],
    works: [
      { featured: true, title: "都合のいい性処理マネージャー 沙里ちゃんは今日も、される。", romaji: "매니저 시리즈 · 사리 편", type: "동인 영상", year: 2025, note: "DLsite · 2025-08-07", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ01387326.html" },
      { title: "僕らの都合のいい性処理マネージャー", type: "동인 영상", year: 2022, note: "DLsite · 2022-09-29", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ422284.html" }
    ]
  },
  {
    id: "mipoz", name: "みポZ", native: "MiPoZ · 미포Z", r18: true,
    tags: ["3DCG", "1인 서클", "동인 영상"],
    bio: "みポ가 혼자 운영하는 3D 영상 서클. DLsite에서 「とりま、行為。」 시리즈를 발매하고 판티아에 제작 일지를 올림.",
    links: [
      { label: "판티아", url: "https://fantia.jp/fanclubs/42689" },
      { label: "DLsite", url: "https://www.dlsite.com/maniax/circle/profile/=/maker_id/RG13735.html" }
    ],
    updates: FANTIA_NEWS.mipoz,
    works: [
      { featured: true, title: "とりま、行為。8", romaji: "일단, 행위. 8", type: "동인 영상", year: 2026, note: "DLsite · 2026-04-27", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ01616335.html" },
      { title: "とりま、行為。7", type: "동인 영상", year: 2021, note: "DLsite · 2021-07-08", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ334476.html" },
      { title: "とりま、行為。6", type: "동인 영상", year: 2018, note: "DLsite · 2018-11-30", url: "https://www.dlsite.com/maniax/work/=/product_id/RJ240284.html" }
    ]
  },
  {
    id: "mitsuboshil", name: "ミツボシ", native: "mitsuboshiL · 미츠보시", r18: true,
    tags: ["Unity", "3D 애니메이션", "동인 영상"],
    bio: "Unity로 3D 애니메이션을 제작함. 판티아에 신작과 영상 형식 관련 공지를 올리고 이와라에도 작품을 공개함.",
    links: [
      { label: "판티아", url: "https://fantia.jp/fanclubs/161284" },
      { label: "페트리온", url: "https://www.patreon.com/mitsuboshil" },
      { label: "픽시브 팬박스", url: "https://mitsuboshil.fanbox.cc/" },
      { label: "Ci-en", url: "https://ci-en.dlsite.com/creator/37111" },
      { label: "X", url: "https://x.com/mitsuboshiL" },
      { label: "이와라", url: "https://www.iwara.tv/profile/mitsuboshil" },
      { label: "Maniac DB (작품 색인)", url: "https://maniacdb.com/3d/artist/mitsuboshil/" }
    ],
    updates: FANTIA_NEWS.mitsuboshil,
    works: [
      { title: "ゆんゆんウィズバニー！", romaji: "융융 위즈 바니!", type: "동인 영상", year: 2026, note: "판티아 · 2026-10-31", url: "https://fantia.jp/posts/4309286" },
      { title: "雪見温泉", type: "동인 영상", year: 2026, note: "판티아 · 2026-06-22", url: "https://fantia.jp/posts/4111354" },
      { featured: true, cover: "featured/3742582.png", title: "秋祭り", romaji: "가을 축제", type: "동인 영상", year: 2025, note: "판티아 · 2025-11-10", url: "https://fantia.jp/posts/3742582" }
    ]
  },
  {
    id: "haruya3d", name: "春屋", native: "Haruya3D · 하루야", r18: true,
    tags: ["원신", "3DCG", "동인 영상"],
    bio: "원신 캐릭터를 소재로 3D CG를 제작함. 페트리온에 푸리나, 클로린드, 아를레키노의 작업 과정과 개별 작품을 공개함.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/haruya3d" },
      { label: "픽시브 팬박스", url: "https://haruya3d.fanbox.cc/" }
    ],
    updates: FANTIA_NEWS.haruya3d,
    works: [
      { featured: true, cover: "featured/103315918.150.webp", frameAt: 150, title: "Arlecchino", romaji: "아를레키노", type: "동인 영상", year: 2024, note: "페트리온 · 2024-04-30", url: "https://www.patreon.com/haruya3d/posts/arlecchino-103315918" },
      { cover: "featured/100076432.72.webp", frameAt: 72, title: "Clorinde", romaji: "클로린드", type: "동인 영상", year: 2024, note: "페트리온 · 2024-03-10", url: "https://www.patreon.com/haruya3d/posts/clorinde-100076432" },
      { cover: "featured/97260900.webp", frameAt: 115, title: "Furina", romaji: "푸리나", type: "동인 영상", year: 2024, note: "페트리온 · 2024-01-27", url: "https://www.patreon.com/haruya3d/posts/furina-97260900" }
    ]
  },
  {
    id: "kamihikoki", name: "紙飛行機", native: "kamihikoki_mmd · 종이비행기", r18: true,
    tags: ["MMD", "블루아카", "호요버스"],
    bio: "페트리온에서 kamihikoki_mmd 명의로 활동함. 같은 영상을 4K와 1080p로 나눠 공개함.",
    links: [
      { label: "페트리온", url: "https://www.patreon.com/new_folder_mmd" }
    ],
    updates: FANTIA_NEWS.kamihikoki,
    works: [
      { featured: true, cover: "featured/98825445.185.webp", frameAt: 185, title: "2402_new job for kafka", romaji: "카프카의 새 일자리", type: "동인 영상", year: 2024, note: "페트리온 · 2024-02-20 · 보유 편집본", url: "https://www.patreon.com/new_folder_mmd/posts/2402-new-job-for-98825445" },
      { title: "Lynae", type: "동인 영상", year: 2026, note: "페트리온 · 2026-11-08 · 4K·1080p", url: "https://www.patreon.com/new_folder_mmd/posts/lynae-4k-174772737" },
      { title: "Casino job", type: "동인 영상", year: 2026, note: "페트리온 · 2026-05-25 · 4K·1080p", url: "https://www.patreon.com/new_folder_mmd/posts/casino-job-4k-159219282" },
      { title: "Evelyn", romaji: "이블린", type: "동인 영상", year: 2025, note: "페트리온 · 2025-12-16 · 4K·1080p", url: "https://www.patreon.com/new_folder_mmd/posts/evelyn-4k-145977526" }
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
