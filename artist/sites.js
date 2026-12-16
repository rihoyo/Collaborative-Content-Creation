// 활동 사이트 목록. 새 사이트는 여기에 한 줄만 추가하면 됨.
// 위에서부터 먼저 맞는 항목을 쓰므로, 하위 도메인(ci-en.dlsite.com)은 상위 도메인보다 위에 둘 것.
// reupload: 작가 본인이 아닌 제3자가 올리는 곳. 업로드일이 작가의 활동일이 아니라서 주기 계산에서 제외함.
const SITES = [
  { label: "X", hosts: ["x.com", "twitter.com"] },
  { label: "픽시브 팬박스", hosts: ["fanbox.cc"] },
  { label: "픽시브", hosts: ["pixiv.net"] },
  { label: "페트리온", hosts: ["patreon.com"] },
  { label: "이와라", hosts: ["iwara.tv"] },
  { label: "판티아", hosts: ["fantia.jp"] },
  { label: "Ci-en", hosts: ["ci-en.net", "ci-en.dlsite.com"] },
  { label: "DLsite", hosts: ["dlsite.com"] },
  { label: "FANZA", hosts: ["dmm.co.jp"] },
  { label: "BOOTH", hosts: ["booth.pm"] },
  { label: "블루스카이", hosts: ["bsky.app"] },
  { label: "유튜브", hosts: ["youtube.com", "youtu.be"] },
  { label: "히토미", hosts: ["hitomi.la"], reupload: true },
  { label: "익헨", hosts: ["exhentai.org", "e-hentai.org"], reupload: true }
];

// 목록에 없는 사이트는 도메인 이름을 그대로 표시함
function siteOf(url) {
  let host;
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
  return SITES.find((s) => s.hosts.some((h) => host === h || host.endsWith("." + h))) || { label: host };
}

// 한 줄에 하나씩 "URL" 또는 "이름 URL"
function parseLinks(text = "") {
  return text.split("\n").flatMap((line) => {
    const url = line.match(/https?:\/\/\S+/)?.[0];
    const site = url && siteOf(url);
    if (!site) return [];
    return [{ label: line.slice(0, line.indexOf(url)).trim() || site.label, url }];
  });
}

const formatLinks = (links) => links.map((l) => `${l.label} ${l.url}`).join("\n");
