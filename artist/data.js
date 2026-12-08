// 작가 정보와 작품 목록. 이 파일만 고치면 사이트 내용이 바뀜.
// image 가 비어 있으면 자동으로 색상 플레이스홀더를 그림.
const ARTIST = {
  name: "샘플 작가",
  handle: "@sample_artist",
  avatar: "",   // 프로필 이미지 URL
  cover: "",    // 상단 커버 이미지 URL
  bio: "판타지 일러스트와 단편 만화를 그리는 동인 작가. 주로 수채 느낌의 색감과 여행 테마를 다룸.",
  tags: ["판타지", "수채풍", "단편만화", "여행"],
  links: [
    { label: "X (Twitter)", url: "#" },
    { label: "pixiv", url: "#" },
    { label: "통판 샵", url: "#" }
  ]
};

const WORKS = [
  { id: "w1", title: "바람의 정원", type: "일러스트", year: 2026, tags: ["판타지", "풍경"], ratio: 1.4, image: "", desc: "봄 시즌 커미션 샘플." },
  { id: "w2", title: "여름 열차", type: "일러스트", year: 2026, tags: ["여행", "풍경"], ratio: 0.75, image: "", desc: "" },
  { id: "w3", title: "별을 줍는 아이", type: "동인지", year: 2025, tags: ["판타지", "단편만화"], ratio: 1.41, image: "", desc: "B5 / 32p / 풀컬러 단편집.", price: "8,000원" },
  { id: "w4", title: "등대지기", type: "일러스트", year: 2025, tags: ["풍경"], ratio: 1, image: "", desc: "" },
  { id: "w5", title: "고양이 우체국", type: "굿즈", year: 2025, tags: ["캐릭터"], ratio: 1.2, image: "", desc: "아크릴 스탠드 2종.", price: "12,000원" },
  { id: "w6", title: "겨울 마을 산책", type: "동인지", year: 2024, tags: ["여행", "단편만화"], ratio: 1.41, image: "", desc: "A5 / 48p / 흑백.", price: "7,000원" },
  { id: "w7", title: "숲의 마녀", type: "일러스트", year: 2024, tags: ["판타지", "캐릭터"], ratio: 1.5, image: "", desc: "" },
  { id: "w8", title: "파란 지붕", type: "일러스트", year: 2024, tags: ["풍경", "여행"], ratio: 0.7, image: "", desc: "" },
  { id: "w9", title: "엽서 세트 Vol.1", type: "굿즈", year: 2024, tags: ["풍경"], ratio: 0.9, image: "", desc: "엽서 6장 세트.", price: "6,000원" },
  { id: "w10", title: "작은 용의 하루", type: "일러스트", year: 2023, tags: ["판타지", "캐릭터"], ratio: 1.1, image: "", desc: "" }
];

const EVENTS = [
  { date: "2026-08-15", name: "서울 일러스트 페어", booth: "A-12", note: "신간 「별을 줍는 아이」 재판" },
  { date: "2025-12-20", name: "겨울 동인 마켓", booth: "C-03", note: "「별을 줍는 아이」 첫 발간" },
  { date: "2024-11-02", name: "가을 창작 페스타", booth: "B-21", note: "「겨울 마을 산책」, 엽서 세트" }
];
