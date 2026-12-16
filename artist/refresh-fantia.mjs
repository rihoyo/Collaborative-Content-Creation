// node artist/refresh-fantia.mjs
import { writeFile, rename } from "node:fs/promises";

import { latestFantiaPosts, latestFanboxPosts, latestPatreonPosts } from "./sources.mjs";

const news = {
  flim13: await latestFantiaPosts(5644),
  blendy13: await latestFantiaPosts(2279),
  customudon: await latestFantiaPosts(25276),
  taka84: await latestFantiaPosts(13743),
  vicineko: await latestPatreonPosts("ViciNeko"),
  annaanon: await latestPatreonPosts("lAnnaAnonl"),
  bengugu: await latestPatreonPosts("Bengugu"),
  blobcg: await latestPatreonPosts("BlobCG"),
  croovensfw: await latestPatreonPosts("croove"),
  deliriumbear: await latestPatreonPosts("u82901778"),
  eatwaffles: await latestFanboxPosts("eatwaffles"),
  kemkem: await latestFantiaPosts(114707),
  kitourijicho: await latestFantiaPosts(79222),
  ngon: await latestPatreonPosts("Ngon_MMD"),
  pehkoi: await latestFanboxPosts("peh-koi"),
  sodeno19: await latestPatreonPosts("sodeno19"),
  takoiyaki: await latestPatreonPosts("Takoiyaki"),
  ubermation: await latestPatreonPosts("uebermation"),
  acha: await latestFantiaPosts(119451),
  ayagidaifuku: await latestFantiaPosts(9712),
  mipoz: await latestFantiaPosts(42689),
  mitsuboshil: await latestFantiaPosts(161284),
  haruya3d: await latestPatreonPosts("haruya3d"),
  kamihikoki: await latestPatreonPosts("new_folder_mmd")
};
const output = new URL("./fantia-news.js", import.meta.url);
const temporary = new URL(`./fantia-news.${process.pid}.tmp`, import.meta.url);
await writeFile(temporary, `const FANTIA_NEWS = ${JSON.stringify(news, null, 2)};\n`);
await rename(temporary, output);
