// node artist/refresh-fantia.mjs
import { writeFile, rename } from "node:fs/promises";

async function html(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

function decodeTitle(title) {
  const entities = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", "#x27": "'" };
  return title.replace(/&(amp|lt|gt|quot|#39|#x27);/g, (_, key) => entities[key]);
}

async function latestFantiaPosts(club) {
  const listing = await html(`https://fantia.jp/fanclubs/${club}/posts`);
  const entries = listing.matchAll(/<a class="link-block" href="(\/posts\/\d+)" title="(\d{4}-\d{2}-\d{2}) \d\d:\d\dの投稿"/g);
  const posts = [];
  for (const [, path, date] of entries) {
    const url = new URL(path, "https://fantia.jp").href;
    const page = await html(url);
    const title = page.match(/<title>(?:【R-18】\s*)?(.+) - [^<]*の投稿｜ファンティア\[Fantia\]<\/title>/)?.[1];
    if (!title) throw new Error(`게시물 제목 확인 실패 ${url}`);
    posts.push({ date, title: decodeTitle(title), url });
    if (posts.length === 3) break;
  }
  if (!posts.length) throw new Error(`판티아 목록 확인 실패 ${club}`);
  return posts;
}

async function latestPatreonPosts(creator) {
  const listing = await html(`https://www.patreon.com/${creator}/sitemap?l=en-US`);
  const posts = [];
  // 연도는 각 게시물 대신 목록의 연도별 제목에만 표시됨.
  for (const section of listing.split("Posts from ").slice(1)) {
    const year = section.match(/^\d{4}/)?.[0];
    if (!year) continue;
    const entries = section.matchAll(/<p[^>]*>([A-Z][a-z]{2} \d{1,2})<\/p>\s*<a[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g);
    for (const [, day, url, title] of entries) {
      if (!url.startsWith(`https://www.patreon.com/${creator}/posts/`)) continue;
      const date = new Date(`${day}, ${year} UTC`).toISOString().slice(0, 10);
      posts.push({ date, title: decodeTitle(title), url });
      if (posts.length === 3) return posts;
    }
  }
  throw new Error(`페트리온 목록 확인 실패 ${creator}`);
}

const news = {
  flim13: await latestFantiaPosts(5644),
  blendy13: await latestFantiaPosts(2279),
  customudon: await latestFantiaPosts(25276),
  taka84: await latestFantiaPosts(13743),
  vicineko: await latestPatreonPosts("ViciNeko")
};
const output = new URL("./fantia-news.js", import.meta.url);
const temporary = new URL(`./fantia-news.${process.pid}.tmp`, import.meta.url);
await writeFile(temporary, `const FANTIA_NEWS = ${JSON.stringify(news, null, 2)};\n`);
await rename(temporary, output);
