import { createServer } from "node:http";
import { lookup } from "./sources.mjs";

const port = 49431;
const host = "127.0.0.1";
const origins = new Set(["null", "https://rihoyo.github.io"]);
const server = createServer(async (req, res) => {
  const origin = req.headers.origin;
  if (req.headers.host !== host + ":" + port || req.url !== "/lookup"
      || !(origins.has(origin) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))) {
    res.writeHead(403).end();
    return;
  }
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "POST");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.writeHead(204).end();
  if (req.method !== "POST" || req.headers["content-type"] !== "application/json") {
    return res.writeHead(400).end();
  }
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  try {
    let body = "";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 4096) return res.writeHead(413).end();
    }
    const { url, mode } = JSON.parse(body);
    if (!["artist", "work"].includes(mode) || typeof url !== "string") throw new Error("잘못된 요청");
    res.end(JSON.stringify(await lookup(url, mode)));
  } catch (e) {
    const message = /^(지원하는|공식 |팬박스|판티아|페트리온)/.test(e.message)
      ? e.message : "공개 정보를 가져오지 못했어요. 주소와 네트워크 상태를 확인하세요.";
    res.writeHead(422).end(JSON.stringify({ error: message }));
  }
});
server.on("error", error => {
  console.error(error.code === "EADDRINUSE" ? "Atelier lookup is already running or port 49431 is in use." : error.message);
  process.exitCode = 1;
});
server.listen(port, host, () => console.log("Atelier lookup ready. Keep this window open. Ctrl+C to stop."));
