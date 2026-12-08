const ARTIST_KEY = "atelier.addedArtists";
const WORK_KEY = "atelier.addedWorks"; // { 작가id: [작품...] }
const $ = (sel) => document.querySelector(sel);

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// --- 저장소 ---
const load = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const addedArtists = () => load(ARTIST_KEY, []);
const allArtists = () => [...ARTISTS, ...addedArtists()];
const findArtist = (id) => allArtists().find((a) => a.id === id);
const worksOf = (a) => [...(load(WORK_KEY, {})[a.id] || []).map((w) => ({ ...w, mine: true })), ...(a.works || [])];

const state = { query: "", filter: "전체", visible: [], lb: 0 };
const currentId = () => decodeURIComponent(location.hash.replace(/^#\/?/, ""));

// --- 작가 목록 ---
function renderHome() {
  const q = state.query.trim().toLowerCase();
  const list = allArtists().filter((a) => {
    if (!q) return true;
    const text = [a.name, a.native, ...(a.tags || []), ...worksOf(a).map((w) => w.title + " " + (w.romaji || ""))].join(" ");
    return text.toLowerCase().includes(q);
  });
  $("#main").innerHTML = `
    <div class="intro">
      <h1>작가 도감<small>作家図鑑</small></h1>
      <p>동인 출신·개인 창작 작가들의 작품을 한곳에. 작가를 누르면 작품 목록이 나옴.</p>
    </div>
    ${list.length ? `<div class="artist-grid">${list.map(artistCard).join("")}</div>` : `<p class="empty">찾는 작가가 없음 (´・ω・\`)</p>`}`;
}

function artistCard(a) {
  const color = a.works?.[0]?.color;
  return `
    <a class="a-card" href="#/${encodeURIComponent(a.id)}" style="${color ? `--c:${color}` : ""}">
      <div class="a-thumb"><img src="${esc(a.thumb)}" alt="" loading="lazy" referrerpolicy="no-referrer"></div>
      <span class="a-count">작품 ${worksOf(a).length}</span>
      <div class="a-body">
        ${a.avatar ? `<img class="a-avatar" src="${esc(a.avatar)}" alt="" referrerpolicy="no-referrer">` : ""}
        <h3>${esc(a.name)}</h3>
        <div class="native">${esc(a.native || "")}</div>
        <div class="tags">${(a.tags || []).slice(0, 3).map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}</div>
      </div>
    </a>`;
}

// --- 작가 상세 ---
function renderArtist(a) {
  const works = worksOf(a);
  const types = [...new Set(works.map((w) => w.type))];
  if (!["전체", ...types].includes(state.filter)) state.filter = "전체";

  const q = state.query.trim().toLowerCase();
  state.visible = works.filter((w) =>
    (state.filter === "전체" || w.type === state.filter) &&
    (!q || (w.title + " " + (w.romaji || "")).toLowerCase().includes(q))
  );

  const manga = works.filter((w) => w.medium === "MANGA").length;
  const anime = works.filter((w) => w.medium === "ANIME").length;
  const best = Math.max(0, ...works.map((w) => w.score || 0));
  const isAdded = addedArtists().some((x) => x.id === a.id);
  const links = [
    ...(a.anilist ? [{ label: "AniList", url: a.anilist }] : []),
    ...(a.links || [])
  ];

  $("#main").innerHTML = `
    <div class="cover" style="background-image:url('${esc(a.cover || a.thumb)}')"></div>
    <section class="profile">
      <img class="avatar" src="${esc(a.avatar || a.thumb)}" alt="" referrerpolicy="no-referrer">
      <div class="who">
        <h1>${esc(a.name)}</h1>
        <div class="native">${esc(a.native || "")}</div>
        <p>${esc(a.bio || "")}</p>
        <div>${(a.tags || []).map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}</div>
      </div>
      <div class="links">
        ${links.map((l, i) => `<a class="${i === 0 ? "main" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}
        <button id="addWork">＋ 작품 추가</button>
        ${isAdded ? `<button id="delArtist">작가 삭제</button>` : ""}
      </div>
    </section>

    <div class="stat-row">
      <div><b>${works.length}</b><span>전체 작품</span></div>
      ${manga ? `<div><b>${manga}</b><span>만화·소설</span></div>` : ""}
      ${anime ? `<div><b>${anime}</b><span>애니화</span></div>` : ""}
      ${best ? `<div><b>★${(best / 20).toFixed(1)}</b><span>최고 평점 (AniList)</span></div>` : ""}
    </div>

    <div class="sec-head"><h2>작품 목록</h2><span class="jp">作品一覧</span></div>
    <div class="chips">
      ${["전체", ...types].map((t) => `<button class="${t === state.filter ? "active" : ""}" data-f="${esc(t)}">${esc(t)}</button>`).join("")}
    </div>
    ${state.visible.length
      ? `<div class="masonry">${state.visible.map(tile).join("")}</div>`
      : `<p class="empty">조건에 맞는 작품이 없음 (´・ω・\`)</p>`}`;
}

function tile(w, i) {
  const cls = w.mine ? "mine" : w.medium === "ANIME" ? "anime" : "";
  return `
    <div class="tile" data-i="${i}">
      <div class="img" style="${w.color ? `--c:${w.color}` : ""}">
        <img src="${esc(w.cover)}" alt="${esc(w.title)}" loading="lazy" referrerpolicy="no-referrer">
        <span class="sticker ${cls}">${esc(w.type)}</span>
      </div>
      <h4>${esc(w.title)}</h4>
      <div class="sub">${w.year || ""}${w.roles?.length ? " · " + esc(w.roles.join(", ")) : ""}${w.score ? ` · <b>★${(w.score / 20).toFixed(1)}</b>` : ""}</div>
    </div>`;
}

// --- 라이트박스 ---
function openLightbox(i) {
  const n = state.visible.length;
  if (!n) return;
  state.lb = (i + n) % n;
  const w = state.visible[state.lb];
  $("#lbImg").src = w.cover;
  $("#lbCap").innerHTML = `
    ${w.romaji && w.romaji !== w.title ? `<div class="jp">${esc(w.romaji)}</div>` : ""}
    <h3>${esc(w.title)}</h3>
    <dl>
      <dt>분류</dt><dd>${esc(w.type)}</dd>
      ${w.year ? `<dt>연도</dt><dd>${w.year}</dd>` : ""}
      ${w.roles?.length ? `<dt>역할</dt><dd>${esc(w.roles.join(", "))}</dd>` : ""}
      ${w.score ? `<dt>평점</dt><dd>★ ${(w.score / 20).toFixed(1)} <small>(AniList)</small></dd>` : ""}
    </dl>
    ${w.url ? `<a href="${esc(w.url)}" target="_blank" rel="noopener">상세 보기 ↗</a>` : ""}
    ${w.mine ? `<button class="del" data-del="${esc(w.id)}">이 작품 삭제</button>` : ""}
    <div style="margin-top:14px;opacity:.6;font-size:13px">${state.lb + 1} / ${n}</div>`;
  $("#lightbox").hidden = false;
}
const closeLightbox = () => ($("#lightbox").hidden = true);

// --- 라우팅 ---
function render() {
  closeLightbox();
  const id = currentId();
  const a = id && findArtist(id);
  $("#crumb").hidden = !a;
  $("#addBtn").hidden = !!a;
  $("#search").placeholder = a ? `${a.name}의 작품 검색` : "작가, 작품 검색";
  if (a) renderArtist(a);
  else renderHome();
}

window.addEventListener("hashchange", () => {
  state.query = "";
  state.filter = "전체";
  $("#search").value = "";
  render();
  window.scrollTo(0, 0);
});

// --- 이벤트 ---
$("#search").addEventListener("input", (e) => {
  state.query = e.target.value;
  render();
});

$("#main").addEventListener("click", (e) => {
  const f = e.target.dataset.f;
  if (f) {
    state.filter = f;
    return render();
  }
  const t = e.target.closest(".tile");
  if (t) return openLightbox(Number(t.dataset.i));
  if (e.target.id === "addWork") return $("#workDialog").showModal();
  if (e.target.id === "delArtist" && confirm("이 작가를 삭제할까요?")) {
    const id = currentId();
    save(ARTIST_KEY, addedArtists().filter((a) => a.id !== id));
    const works = load(WORK_KEY, {});
    delete works[id];
    save(WORK_KEY, works);
    location.hash = "#/";
  }
});

$("#lightbox").addEventListener("click", (e) => {
  const del = e.target.dataset.del;
  if (del) {
    const works = load(WORK_KEY, {});
    const id = currentId();
    works[id] = (works[id] || []).filter((w) => w.id !== del);
    save(WORK_KEY, works);
    return render();
  }
  if (e.target.classList.contains("prev")) openLightbox(state.lb - 1);
  else if (e.target.classList.contains("next")) openLightbox(state.lb + 1);
  else if (e.target.classList.contains("lb-close") || e.target.id === "lightbox") closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if ($("#lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(state.lb - 1);
  if (e.key === "ArrowRight") openLightbox(state.lb + 1);
});

// --- 추가 폼 ---
$("#addBtn").addEventListener("click", () => $("#artistDialog").showModal());
$("#artistDialog").addEventListener("close", () => {
  if ($("#artistDialog").returnValue !== "ok") return;
  const fd = new FormData($("#artistForm"));
  const link = fd.get("link");
  const artist = {
    id: "u" + Date.now(),
    name: fd.get("name"),
    native: fd.get("native"),
    thumb: fd.get("thumb"),
    avatar: fd.get("avatar"),
    cover: fd.get("cover"),
    tags: fd.get("tags").split(",").map((t) => t.trim()).filter(Boolean),
    bio: fd.get("bio"),
    links: link ? [{ label: "링크", url: link }] : [],
    works: []
  };
  save(ARTIST_KEY, [...addedArtists(), artist]);
  $("#artistForm").reset();
  location.hash = "#/" + artist.id;
});

$("#workDialog").addEventListener("close", () => {
  if ($("#workDialog").returnValue !== "ok") return;
  const fd = new FormData($("#workForm"));
  const id = currentId();
  const works = load(WORK_KEY, {});
  works[id] = [{
    id: "u" + Date.now(),
    title: fd.get("title"),
    type: fd.get("type"),
    year: Number(fd.get("year")) || null,
    cover: fd.get("cover"),
    roles: fd.get("role") ? [fd.get("role")] : [],
    url: fd.get("url")
  }, ...(works[id] || [])];
  save(WORK_KEY, works);
  $("#workForm").reset();
  render();
});

render();
