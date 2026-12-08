// 작품 목록. 실제 작품으로 교체해서 사용. poster/backdrop 이 비어 있으면 플레이스홀더를 그림.
// type: 영화 | 애니메이션 | 시리즈
const TITLES = [
  { id: "m1", title: "푸른 새벽의 기록", type: "영화", year: 2025, country: "한국", genres: ["드라마"], runtime: "1시간 58분", director: "김감독", cast: ["배우A", "배우B"], avg: 4.1, count: 12840, synopsis: "작은 바닷가 마을로 돌아온 사진가가 오래된 필름 속 기억을 따라가는 이야기." },
  { id: "m2", title: "스텔라 노트", type: "애니메이션", year: 2026, country: "일본", genres: ["SF", "모험"], runtime: "12화", director: "이연출", cast: ["성우A", "성우B"], avg: 4.4, count: 30211, synopsis: "우주 정거장에서 자란 소녀가 지구로 향하는 마지막 우편선을 타게 된다." },
  { id: "m3", title: "한밤의 추적자", type: "영화", year: 2024, country: "미국", genres: ["스릴러", "범죄"], runtime: "2시간 11분", director: "J. Doe", cast: ["Actor A", "Actor B"], avg: 3.7, count: 45102, synopsis: "은퇴한 형사가 20년 전 미제 사건의 단서를 다시 쫓는다." },
  { id: "m4", title: "봄날의 고양이 식당", type: "애니메이션", year: 2023, country: "일본", genres: ["일상", "힐링"], runtime: "1시간 34분", director: "박연출", cast: ["성우C"], avg: 4.0, count: 8702, synopsis: "고양이들이 운영하는 식당에 찾아온 손님들의 소소한 하루." },
  { id: "m5", title: "아이언 하버", type: "시리즈", year: 2026, country: "영국", genres: ["드라마", "미스터리"], runtime: "시즌 1 · 8부작", director: "A. Smith", cast: ["Actor C", "Actor D"], avg: 4.2, count: 15530, synopsis: "항구 도시의 조선소를 둘러싼 가문 간의 비밀과 음모." },
  { id: "m6", title: "모래시계 너머", type: "영화", year: 2022, country: "프랑스", genres: ["판타지", "로맨스"], runtime: "1시간 47분", director: "M. Martin", cast: ["Acteur A"], avg: 3.9, count: 6210, synopsis: "시간이 거꾸로 흐르는 도서관에서 만난 두 사람." },
  { id: "m7", title: "검의 계승자", type: "애니메이션", year: 2025, country: "일본", genres: ["액션", "판타지"], runtime: "24화", director: "최연출", cast: ["성우D", "성우E"], avg: 4.3, count: 52044, synopsis: "몰락한 검술 가문의 막내가 잃어버린 일곱 자루의 검을 찾아 나선다." },
  { id: "m8", title: "서울, 오후 네 시", type: "시리즈", year: 2025, country: "한국", genres: ["로맨스", "드라마"], runtime: "16부작", director: "정감독", cast: ["배우C", "배우D"], avg: 3.8, count: 21980, synopsis: "매일 같은 시각 같은 카페에서 마주치는 두 사람의 이야기." },
  { id: "m9", title: "깊은 숲의 소리", type: "영화", year: 2026, country: "한국", genres: ["공포", "미스터리"], runtime: "1시간 39분", director: "윤감독", cast: ["배우E"], avg: 3.4, count: 9876, synopsis: "캠핑을 떠난 친구들이 숲속에서 정체불명의 소리를 듣기 시작한다." },
  { id: "m10", title: "로봇 정원사", type: "애니메이션", year: 2024, country: "미국", genres: ["SF", "가족"], runtime: "1시간 41분", director: "K. Lee", cast: ["Voice A"], avg: 4.5, count: 38120, synopsis: "인류가 떠난 도시에서 꽃을 가꾸는 로봇의 여정." },
  { id: "m11", title: "마지막 기차", type: "영화", year: 2023, country: "한국", genres: ["액션", "스릴러"], runtime: "1시간 55분", director: "한감독", cast: ["배우F", "배우G"], avg: 3.6, count: 61234, synopsis: "폭설로 멈춘 야간 열차 안에서 벌어지는 탈출극." },
  { id: "m12", title: "별빛 아이돌 프로젝트", type: "애니메이션", year: 2026, country: "일본", genres: ["음악", "일상"], runtime: "13화", director: "오연출", cast: ["성우F", "성우G"], avg: 3.9, count: 17450, synopsis: "폐교 위기의 학교를 살리기 위해 결성된 다섯 명의 아이돌 그룹." },
  { id: "m13", title: "북극의 연구원들", type: "시리즈", year: 2024, country: "노르웨이", genres: ["다큐멘터리"], runtime: "6부작", director: "L. Berg", cast: [], avg: 4.6, count: 4310, synopsis: "북극 기지에서 1년을 보내는 연구원들의 기록." },
  { id: "m14", title: "회색 도시의 탐정", type: "시리즈", year: 2026, country: "미국", genres: ["범죄", "미스터리"], runtime: "시즌 2 · 10부작", director: "R. Cole", cast: ["Actor E"], avg: 4.0, count: 27600, synopsis: "기억을 잃은 탐정이 자신이 맡았던 마지막 사건을 다시 조사한다." }
];
