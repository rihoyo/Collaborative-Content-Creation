// 작품을 본 곳(OTT·극장) 목록. 새 플랫폼은 여기에 한 줄만 추가하면 됨.
// id는 브라우저에 저장되는 값이라 한 번 정하면 바꾸지 말 것.
const PLATFORMS = [
  { id: "netflix", label: "넷플릭스", url: "https://www.netflix.com/" },
  { id: "watcha", label: "왓챠", url: "https://watcha.com/" },
  { id: "megabox", label: "메가박스", url: "https://www.megabox.co.kr/" },
  { id: "lottecinema", label: "롯데시네마", url: "https://www.lottecinema.co.kr/" },
  { id: "cgv", label: "CGV", url: "https://www.cgv.co.kr/" }
];

const platformLabel = (id) => PLATFORMS.find((p) => p.id === id)?.label || id;
