// node artist/refresh-fantia.mjs
import { writeFile, rename } from "node:fs/promises";

async function html(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

async function latestPosts(club) {
  const listing = await html(`https://fantia.jp/fanclubs/${club}/posts`);
  const entries = listing.matchAll(/<a class="link-block" href="(\/posts\/\d+)" title="(\d{4}-\d{2}-\d{2}) \d\d:\d\dの投稿"/g);
  const posts = [];
  for (const [, path, date] of entries) {
    const url = new URL(path, "https://fantia.jp").href;
    const page = await html(url);
    const title = page.match(/<title>(?:【R-18】\s*)?(.+) - [^<]*の投稿｜ファンティア\[Fantia\]<\/title>/)?.[1];
    if (!title) throw new Error(`게시물 제목 확인 실패 ${url}`);
    const entities = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" };
    posts.push({ date, title: title.replace(/&(amp|lt|gt|quot|#39);/g, (_, key) => entities[key]), url });
    if (posts.length === 3) break;
  }
  if (!posts.length) throw new Error(`판티아 목록 확인 실패 ${club}`);
  return posts;
}

const news = { flim13: await latestPosts(5644), blendy13: await latestPosts(2279) };
const output = new URL("./fantia-news.js", import.meta.url);
const temporary = new URL(`./fantia-news.${process.pid}.tmp`, import.meta.url);
await writeFile(temporary, `const FANTIA_NEWS = ${JSON.stringify(news, null, 2)};\n`);
await rename(temporary, output);
