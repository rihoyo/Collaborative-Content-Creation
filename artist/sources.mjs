async function html(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

function decodeTitle(title) {
  const entities = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", "#x27": "'" };
  return title.replace(/&(amp|lt|gt|quot|#39|#x27);/g, (_, key) => entities[key]);
}

export async function latestFantiaPosts(club, listing) {
  listing ??= await html(`https://fantia.jp/fanclubs/${club}/posts`);
  // 상단 고정 게시물도 날짜순으로 정렬한 뒤 최근 세 건만 읽음.
  const entries = [...listing.matchAll(/<a class="link-block" href="(\/posts\/\d+)" title="(\d{4}-\d{2}-\d{2} \d\d:\d\d)の投稿"/g)]
    .sort((a, b) => b[2].localeCompare(a[2]));
  const posts = [];
  for (const [, path, timestamp] of entries) {
    const url = new URL(path, "https://fantia.jp").href;
    if (posts.some((post) => post.url === url)) continue;
    const page = await html(url);
    const title = page.match(/<title>(?:【R-18】\s*)?(.+) - [^<]*の投稿｜ファンティア\[Fantia\]<\/title>/)?.[1];
    if (!title) throw new Error(`게시물 제목 확인 실패 ${url}`);
    posts.push({ date: timestamp.slice(0, 10), title: decodeTitle(title), url });
    if (posts.length === 3) break;
  }
  if (!posts.length) throw new Error(`판티아 목록 확인 실패 ${club}`);
  return posts;
}

export async function latestFanboxPosts(creator) {
  const response = await fetch(`https://api.fanbox.cc/post.listCreator?creatorId=${creator}&limit=3`, {
    headers: { Origin: "https://www.fanbox.cc" },
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error(`${response.status} FANBOX ${creator}`);
  const { body } = await response.json();
  if (!body?.posts?.length) throw new Error(`팬박스 목록 확인 실패 ${creator}`);
  return body.posts.map(({ id, title, publishedDatetime }) => ({
    date: publishedDatetime.slice(0, 10), title, url: `https://${creator}.fanbox.cc/posts/${id}`
  }));
}

export async function latestPatreonPosts(creator, listing, wanted) {
  listing ??= await html(`https://www.patreon.com/${creator}/sitemap?l=en-US`);
  const posts = [];
  // 연도는 각 게시물 대신 목록의 연도별 제목에만 표시됨.
  for (const section of listing.split("Posts from ").slice(1)) {
    const year = section.match(/^\d{4}/)?.[0];
    if (!year) continue;
    const entries = section.matchAll(/<p[^>]*>([A-Z][a-z]{2} \d{1,2})<\/p>\s*<a[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g);
    for (const [, day, url, title] of entries) {
      if (!url.startsWith(`https://www.patreon.com/${creator}/posts/`)) continue;
      const date = new Date(`${day}, ${year} UTC`).toISOString().slice(0, 10);
      if (wanted && !url.endsWith("-" + wanted)) continue;
      posts.push({ date, title: decodeTitle(title), url });
      if (wanted || posts.length === 3) return posts;
    }
  }
  if (posts.length) return posts;
  throw new Error(`페트리온 목록 확인 실패 ${creator}`);
}


async function json(url, options = {}) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error('공식 사이트 응답 오류 (' + response.status + ')');
  return response.json();
}

async function aniList(kind, number) {
  const staff = kind === "staff";
  const fields = 'id title { native romaji } type format siteUrl startDate { year } coverImage { large } averageScore';
  const query = staff
    ? 'query($id:Int!){Staff(id:$id){name{full native}description(asHtml:false) image{large} staffMedia(page:1,perPage:12,sort:[START_DATE_DESC]){nodes{' + fields + '}}}}'
    : 'query($id:Int!){Media(id:$id,type:' + kind.toUpperCase() + '){' + fields + '}}';
  const { data } = await json("https://graphql.anilist.co", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { id: Number(number) } })
  });
  const types = { TV: "TV 애니", TV_SHORT: "단편", MOVIE: "극장판", MUSIC: "MV", ONA: "웹 애니",
    SPECIAL: "스페셜", OVA: "스페셜", NOVEL: "소설", MANGA: "만화", ONE_SHOT: "만화" };
  function work(m) {
    return {
      title: m.title.native || m.title.romaji, romaji: m.title.romaji,
      type: types[m.format], medium: m.type, year: m.startDate.year,
      cover: m.coverImage?.large, score: m.averageScore, url: m.siteUrl
    };
  }
  if (!staff) return { work: work(data.Media) };
  const s = data.Staff;
  return {
    profile: { name: s.name.full, native: s.name.native, bio: s.description, avatar: s.image.large },
    works: s.staffMedia.nodes.map(work)
  };
}

const titleOf = page => decodeTitle(page.match(/<title>(.*?)<\/title>/i)?.[1] || "");

function fantiaBio(page) {
  const comment = page.match(/<div class="fanclub-comment [^"]*">([\s\S]*?)<\/div>/)?.[1];
  if (!comment) return;
  return decodeTitle(comment.replace(/<br\s*\/?>|<\/p>/gi, "\n")
    .replace(/<[^>]*>/g, "").replace(/\n{2,}/g, "\n").trim());
}

function postWork(title, date, source) {
  if (!title) throw new Error("공개 작품명을 찾을 수 없음");
  return { title, year: date ? Number(date.slice(0, 4)) : null, note: date && source + " · " + date };
}

async function pixiv(id, artist) {
  const root = "https://www.pixiv.net/";
  const page = root + (artist ? "users/" : "artworks/") + id;
  const get = async path => {
    const { body } = await json(root + "ajax/" + path, { headers: { Referer: page } });
    if (!body) throw new Error("픽시브 공개 정보 없음");
    return body;
  };
  function work(item) {
    // 개별 작품과 작가 목록의 시간대를 일본 게시일로 통일함.
    const date = new Date(Date.parse(item.createDate) + 9 * 3600000).toISOString().slice(0, 10);
    return { ...postWork(item.title, date, "픽시브"), date, url: root + "artworks/" + item.id };
  }
  if (!artist) return { work: work(await get("illust/" + id)) };
  const [user, top] = await Promise.all([get("user/" + id + "?full=1"), get("user/" + id + "/profile/top")]);
  const works = Object.values({ ...top.illusts, ...top.manga })
    .filter(item => item?.userId === id && item.title && item.createDate)
    .sort((a, b) => Date.parse(b.createDate) - Date.parse(a.createDate))
    .slice(0, 3)
    .map(item => ({ ...work(item), type: ["일러스트", "만화", "동인 영상"][item.illustType] || "일러스트" }));
  return {
    profile: { name: user.name, bio: user.comment }, works,
    updates: works.map(({ date, title, url }) => ({ date, title, url }))
  };
}

async function dlWork(code, maker) {
  const item = (await json("https://www.dlsite.com/maniax/product/info/ajax?product_id=" + code))[code];
  if (!item || (maker && item.maker_id !== maker)) return null;
  const date = item.regist_date.slice(0, 10);
  return {
    ...postWork(item.work_name, date, "DLsite"), date,
    url: "https://www.dlsite.com/maniax/work/=/product_id/" + code + ".html"
  };
}

// 입력 URL을 그대로 요청하지 않고, 지원하는 종류별 식별자로 공식 주소만 구성함.
export async function lookup(input, mode) {
  const url = new URL(input);
  if (url.protocol !== "https:" || url.port || url.username || url.password) throw new Error("공식 https 주소가 필요함");
  const host = url.hostname.replace(/^www\./, "");
  const path = url.pathname.replace(/\/$/, "");
  const artist = mode === "artist";
  let m;
  if (host === "pixiv.net" && (m = path.match(/^\/(?:[a-z]{2}\/)?(users|artworks)\/(\d+)$/))
    && artist === (m[1] === "users")) return pixiv(m[2], artist);
  if (host === "anilist.co" && (m = path.match(/^\/(staff|anime|manga)\/(\d+)(?:\/.*)?$/))
    && artist === (m[1] === "staff")) return aniList(m[1], m[2]);

  if (host === "fantia.jp") {
    if (artist && (m = path.match(/^\/fanclubs\/(\d+)(?:\/posts)?$/))) {
      const [page, updates] = await Promise.all([
        html("https://fantia.jp/fanclubs/" + m[1]), latestFantiaPosts(m[1])
      ]);
      const name = titleOf(page).match(/ \((.+)\)｜ファンティア/)?.[1];
      return { profile: { name, bio: fantiaBio(page) }, updates };
    }
    if (!artist && (m = path.match(/^\/posts\/(\d+)$/))) {
      const page = await html("https://fantia.jp/posts/" + m[1]);
      const title = titleOf(page).match(/^(?:【R-18】\s*)?(.+) - .*の投稿｜/)?.[1];
      return { work: postWork(title, page.match(/"datePublished":"([\d-]{10})/)?.[1], "판티아") };
    }
  }

  if (host === "patreon.com" && (m = path.match(/^\/(?:cw\/)?([\w-]+)(?:\/posts(?:\/[\w-]*?(\d+))?)?$/))) {
    const [, creator, id] = m;
    if (artist === !id) {
      const page = await html("https://www.patreon.com/" + creator + "/sitemap?l=en-US");
      const posts = await latestPatreonPosts(creator, page, id);
      if (!artist) return { work: postWork(posts[0].title, posts[0].date, "페트리온") };
      const [name, bio] = titleOf(page).replace(/ \| Patreon$/, "").split(" — ");
      return { profile: { name, bio }, updates: posts };
    }
  }

  if (host.endsWith(".fanbox.cc") || host === "fanbox.cc") {
    const creator = host === "fanbox.cc" ? path.match(/^\/@([\w-]+)/)?.[1] : host.split(".")[0];
    const id = path.match(/\/posts\/(\d+)$/)?.[1];
    const headers = { Origin: "https://www.fanbox.cc" };
    if (creator && /^[\w-]+$/.test(creator) && artist === !id) {
      if (artist) {
        const { body } = await json("https://api.fanbox.cc/creator.get?creatorId=" + creator, { headers });
        return { profile: { name: body.user.name, bio: body.description }, updates: await latestFanboxPosts(creator) };
      }
      const { body: { post } } = await json("https://api.fanbox.cc/post.info?postId=" + id, { headers });
      if (post.creatorId !== creator) throw new Error("팬박스 작가 불일치");
      return { work: postWork(post.title, post.publishedDatetime.slice(0, 10), "팬박스") };
    }
  }

  if (host === "dlsite.com") {
    if (artist && (m = path.match(/\/maker_id\/(RG\d+)\.html$/))) {
      const maker = m[1];
      const page = await html("https://www.dlsite.com/maniax/circle/profile/=/maker_id/" + maker + ".html");
      const name = titleOf(page).split(/（| サークルプロフィール/)[0];
      const ids = [...new Set(page.match(/RJ\d{6,}/g))].slice(0, 8);
      const items = await Promise.all(ids.map(id => dlWork(id, maker)));
      const works = items.filter(Boolean).sort((a, b) => b.date.localeCompare(a.date));
      return { profile: { name }, works, updates: works.map(({ date, title, url }) => ({ date, title, url })) };
    }
    if (!artist && (m = path.match(/\/product_id\/(RJ\d+)\.html$/))) {
      const work = await dlWork(m[1]);
      if (work) return { work };
    }
  }
  throw new Error(artist ? "지원하는 공식 작가 페이지 주소를 선택하세요." : "지원하는 공식 작품 페이지 주소를 입력하세요.");
}
