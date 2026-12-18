const USER_KEY = "media.user";
const ADDED_KEY = "media.addedTitles";
const HERO_IDS = ["frieren", "bocchi", "kusuriya", "meshi", "chihiro", "oshi"];
const $ = (sel) => document.querySelector(sel);

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// 사용자가 포스터 없이 추가한 작품에만 쓰는 대체 이미지
function fallbackPoster(t) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450"><rect width="100%" height="100%" fill="#ece8ff"/><text x="50%" y="50%" fill="#8f7cff" font-size="22" font-weight="700" font-family="sans-serif" text-anchor="middle">${esc(t.title)}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
const posterOf = (t) => t.poster || fallbackPoster(t);

// --- 저장소 ---
const load = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
const user = load(USER_KEY, { ratings: {}, wish: {}, watching: {}, comments: {} });
user.where ||= {}; // 본 곳 기능 이전에 저장된 기록에는 이 칸이 없음
const saveUser = () => localStorage.setItem(USER_KEY, JSON.stringify(user));
const loadAdded = () => load(ADDED_KEY, []);

const allTitles = () => [...loadAdded(), ...TITLES];
const byId = (id) => allTitles().find((t) => t.id === id);
const stars5 = (score) => (score / 20).toFixed(1); // 100점 → 5점
const sourceOf = (t) => t.scoreSource || "AniList";

const state = { view: "home", genre: "전체", sort: "score", query: "", hero: 0 };
let heroTimer;

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1600);
}

// --- 카드 / 레일 ---
function card(t, rank) {
  const mine = user.ratings[t.id];
  const score = mine
    ? `<span class="score mine">내 ★${mine.toFixed(1)}</span>`
    : t.score ? `<span class="score">★${stars5(t.score)}</span>` : "";
  return `
    <div class="card" data-id="${t.id}">
      <div class="poster" style="${t.color ? `--c:${t.color}` : ""}">
        <img src="${posterOf(t)}" alt="${esc(t.title)}" loading="lazy" referrerpolicy="no-referrer">
        <span class="sticker ${t.type}">${t.type}</span>
        ${user.wish[t.id] ? `<span class="heart">♥</span>` : ""}
        ${rank ? `<span class="rank">${rank}</span>` : ""}
      </div>
      <h3>${esc(t.title)}</h3>
      <div class="native">${esc(t.native || "")}</div>
      <div class="meta">${score}<span>${t.year}</span><span>${esc(t.studio || t.country || "")}</span></div>
    </div>`;
}

function section(title, jp, list, ranked = false) {
  if (!list.length) return "";
  return `
    <section class="section">
      <div class="sec-head"><h2>${esc(title)}</h2><span class="jp">${jp}</span></div>
      <div class="rail-wrap">
        <button class="arrow l" aria-label="이전">‹</button>
        <div class="rail">${list.map((t, i) => card(t, ranked && i + 1)).join("")}</div>
        <button class="arrow r" aria-label="다음">›</button>
      </div>
    </section>`;
}

// --- 홈 ---
function heroHTML() {
  const items = HERO_IDS.map(byId).filter((t) => t && t.banner);
  return `
    <section class="hero" id="hero">
      ${items.map((t, i) => `
        <div class="slide ${i === state.hero ? "on" : ""}" data-id="${t.id}" style="background-image:url('${t.banner}')">
        </div>`).join("")}
      <div class="txt" id="heroTxt"></div>
      <div class="dots">${items.map((_, i) => `<button data-dot="${i}" class="${i === state.hero ? "on" : ""}"></button>`).join("")}</div>
    </section>`;
}

function showHero(i) {
  const slides = document.querySelectorAll("#hero .slide");
  if (!slides.length) return;
  state.hero = (i + slides.length) % slides.length;
  slides.forEach((s, k) => s.classList.toggle("on", k === state.hero));
  document.querySelectorAll("#hero .dots button").forEach((d, k) => d.classList.toggle("on", k === state.hero));
  const t = byId(slides[state.hero].dataset.id);
  $("#heroTxt").innerHTML = `
    <span class="tagline">PICK UP ✦ 今日のおすすめ</span>
    <div class="jp">${esc(t.native)}</div>
    <h2>${esc(t.title)}</h2>
    <p>${esc(t.synopsis)}</p>`;
}

function renderHome() {
  const all = allTitles();
  const anime = all.filter((t) => t.type !== "실사");
  const anilist = anime.filter((t) => sourceOf(t) === "AniList" && t.score);
  return (
    heroHTML() +
    section("AniList 평점 TOP 10", "ランキング", [...anilist].sort((a, b) => b.score - a.score).slice(0, 10), true) +
    section("가장 많이 본 작품", "人気作品", [...anime].sort((a, b) => b.members - a.members).slice(0, 12)) +
    section("내가 찜한 작품", "お気に入り", all.filter((t) => user.wish[t.id])) +
    section("최근 2년 신작", "新作アニメ", anime.filter((t) => t.year >= 2023).sort((a, b) => b.year - a.year)) +
    section("극장판 명작선", "劇場版", anime.filter((t) => t.type === "극장판").sort((a, b) => b.score - a.score)) +
    section("실사 영화", "実写映画", all.filter((t) => t.type === "실사"))
  );
}

// --- 목록 화면 ---
function sortList(list) {
  const fn = {
    score: (a, b) => (b.score || 0) - (a.score || 0),
    members: (a, b) => (b.members || 0) - (a.members || 0),
    year: (a, b) => b.year - a.year,
    title: (a, b) => a.title.localeCompare(b.title, "ko")
  };
  return [...list].sort(fn[state.sort]);
}

function renderGridView(list, heading, jp) {
  const genres = ["전체", ...new Set(list.flatMap((t) => t.genres))];
  const filtered = state.genre === "전체" ? list : list.filter((t) => t.genres.includes(state.genre));
  return `
    <section class="section">
      <div class="sec-head"><h2>${esc(heading)}</h2><span class="jp">${jp}</span><span class="count">${filtered.length}편</span></div>
      <div class="toolbar">
        ${genres.map((g) => `<button class="chip ${g === state.genre ? "active" : ""}" data-genre="${esc(g)}">${esc(g)}</button>`).join("")}
        <select id="sort">
          <option value="score">평점순</option><option value="members">인기순</option>
          <option value="year">최신순</option><option value="title">가나다순</option>
        </select>
      </div>
      ${filtered.length ? `<div class="grid">${sortList(filtered).map((t) => card(t)).join("")}</div>` : `<p class="empty">해당하는 작품이 없음 (´・ω・\`)</p>`}
    </section>`;
}

function renderMine() {
  const all = allTitles();
  const rated = all.filter((t) => user.ratings[t.id]).sort((a, b) => user.ratings[b.id] - user.ratings[a.id]);
  const scores = rated.map((t) => user.ratings[t.id]);
  const mean = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : "-";
  const wish = all.filter((t) => user.wish[t.id]);
  const watching = all.filter((t) => user.watching[t.id]);
  const empty = !rated.length && !wish.length && !watching.length;
  return `
    <div class="stats">
      <div><b>${rated.length}</b><span>평가한 작품</span></div>
      <div><b>${mean}</b><span>내 평균 별점</span></div>
      <div><b>${wish.length}</b><span>찜한 작품</span></div>
      <div><b>${watching.length}</b><span>보는 중</span></div>
    </div>
    ${section("내가 평가한 작품", "評価済み", rated)}
    ${section("보는 중", "視聴中", watching)}
    ${section("찜한 작품", "お気に入り", wish)}
    ${empty ? `<p class="empty">아직 기록이 없음. 작품을 눌러 별점을 남겨보셈 (๑•̀ㅂ•́)و✧</p>` : ""}`;
}

const VIEW_JP = { TV: "TVアニメ", 극장판: "劇場版", 실사: "実写映画" };
const VIEW_NAME = { TV: "TV 애니메이션", 극장판: "극장판 애니메이션", 실사: "실사 영화" };

function render() {
  clearInterval(heroTimer);
  const main = $("#main");
  const q = state.query.trim().toLowerCase();
  if (q) {
    const hits = allTitles().filter((t) => [t.title, t.native, t.studio, t.director, ...t.genres].join(" ").toLowerCase().includes(q));
    main.innerHTML = renderGridView(hits, `"${state.query}" 검색 결과`, "検索");
  } else if (state.view === "home") {
    main.innerHTML = renderHome();
    showHero(state.hero);
    heroTimer = setInterval(() => showHero(state.hero + 1), 6000);
  } else if (state.view === "mine") main.innerHTML = renderMine();
  else main.innerHTML = renderGridView(allTitles().filter((t) => t.type === state.view), VIEW_NAME[state.view], VIEW_JP[state.view]);

  const sort = $("#sort");
  if (sort) sort.value = state.sort;
  document.querySelectorAll("#nav button").forEach((b) => b.classList.toggle("active", !q && b.dataset.view === state.view));
}

// --- 상세 모달 ---
function starsHTML(value) {
  return [0, 1, 2, 3, 4].map((i) => `<span data-i="${i}" style="--fill:${Math.max(0, Math.min(1, value - i)) * 100}%">★</span>`).join("");
}
function paintStars(el, value) {
  el.querySelectorAll("span").forEach((s, i) => s.style.setProperty("--fill", Math.max(0, Math.min(1, value - i)) * 100 + "%"));
}
// 별 하나의 왼쪽 절반이면 .5점, 오른쪽이면 1점
function starValue(e) {
  const s = e.target.closest(".stars span");
  if (!s) return null;
  const r = s.getBoundingClientRect();
  return Number(s.dataset.i) + (e.clientX - r.left < r.width / 2 ? 0.5 : 1);
}

function openDetail(id) {
  const t = byId(id);
  if (!t) return;
  const mine = user.ratings[id] || 0;
  const isAdded = loadAdded().some((a) => a.id === id);
  const bg = t.banner || posterOf(t);
  const m = $("#detail");
  m.dataset.id = id;
  m.innerHTML = `
    <div class="sheet">
      <button class="close" aria-label="닫기">✕</button>
      <div class="backdrop-wrap">
        <div class="backdrop ${t.banner ? "" : "blur"}" style="background-image:url('${bg}')"></div>
        <div class="head"><div class="jp">${esc(t.native || "")}</div><h1>${esc(t.title)}</h1></div>
      </div>
      <div class="body">
        <div class="poster" style="${t.color ? `--c:${t.color}` : ""}"><img src="${posterOf(t)}" alt="" referrerpolicy="no-referrer"></div>
        <div class="content">
          <div class="tags">
            <span class="hot">${esc(t.type)}</span>
            ${t.season ? `<span class="hot">${esc(t.season)}</span>` : `<span class="hot">${t.year}</span>`}
            ${t.genres.map((g) => `<span>${esc(g)}</span>`).join("")}
          </div>
          <div class="rate-box">
            <div><small id="rateLabel">${mine ? `내 평가 ${mine.toFixed(1)}` : "평가하기"}</small><div class="stars" id="stars">${starsHTML(mine)}</div></div>
            ${t.score
              ? `<div><small>${sourceOf(t)} 평균 (${t.members.toLocaleString()}명)</small><div class="big">★ ${stars5(t.score)}</div></div>`
              : `<div><small>${sourceOf(t)} 평균</small><div class="big none">집계 전</div></div>`}
            <div class="act">
              <button data-toggle="wish" class="${user.wish[id] ? "on" : ""}">♥ 찜</button>
              <button data-toggle="watching" class="${user.watching[id] ? "on" : ""}">▶ 보는 중</button>
            </div>
          </div>
          <div class="where">
            <small>본 곳</small>
            ${PLATFORMS.map((p) => `<button data-where="${p.id}" class="${(user.where[id] || []).includes(p.id) ? "on" : ""}">${esc(p.label)}</button>`).join("")}
          </div>
          <h4>작품 정보</h4>
          <dl class="meta-list">
            ${t.studio ? `<dt>스튜디오</dt><dd>${esc(t.studio)}</dd>` : ""}
            ${t.director ? `<dt>감독</dt><dd>${esc(t.director)}</dd>` : ""}
            <dt>분량</dt><dd>${esc(t.runtime || "-")}</dd>
            <dt>제작 국가</dt><dd>${esc(t.country || "-")}</dd>
            ${t.anilist ? `<dt>외부 링크</dt><dd><a href="https://anilist.co/anime/${t.anilist}" target="_blank" rel="noopener">AniList ↗</a></dd>` : ""}
            ${t.imdb ? `<dt>외부 링크</dt><dd><a href="https://www.imdb.com/title/${t.imdb}/" target="_blank" rel="noopener">IMDb ↗</a></dd>` : ""}          </dl>
          <h4>줄거리</h4>
          <p>${esc(t.synopsis || "줄거리 정보 없음.")}</p>
          <h4>내 감상 메모</h4>
          <div class="comment">
            <textarea id="comment" rows="3" placeholder="최애 캐릭터, 명장면, 한줄평 등 자유롭게.">${esc(user.comments[id] || "")}</textarea>
            <div class="row"><button class="primary" id="saveComment">저장</button></div>
          </div>
          ${isAdded ? `<button class="del" id="delTitle">이 작품 삭제</button>` : ""}
        </div>
      </div>
    </div>`;
  m.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDetail() {
  $("#detail").hidden = true;
  document.body.style.overflow = "";
  render();
}

const detail = $("#detail");
detail.addEventListener("mousemove", (e) => {
  const v = starValue(e);
  if (v) paintStars($("#stars"), v);
});
detail.addEventListener("mouseout", (e) => {
  if (e.target.closest(".stars")) paintStars($("#stars"), user.ratings[detail.dataset.id] || 0);
});
detail.addEventListener("click", (e) => {
  const id = detail.dataset.id;
  const v = starValue(e);
  if (v) {
    // 같은 점수를 다시 누르면 평가 취소
    if (user.ratings[id] === v) delete user.ratings[id];
    else user.ratings[id] = v;
    saveUser();
    paintStars($("#stars"), user.ratings[id] || 0);
    $("#rateLabel").textContent = user.ratings[id] ? `내 평가 ${v.toFixed(1)}` : "평가하기";
    return;
  }
  const where = e.target.dataset.where;
  if (where) {
    const list = user.where[id] || [];
    user.where[id] = list.includes(where) ? list.filter((p) => p !== where) : [...list, where];
    if (!user.where[id].length) delete user.where[id];
    saveUser();
    e.target.classList.toggle("on", !!user.where[id]?.includes(where));
    return;
  }
  const toggle = e.target.dataset.toggle;
  if (toggle) {
    if (user[toggle][id]) delete user[toggle][id];
    else user[toggle][id] = true;
    saveUser();
    e.target.classList.toggle("on", !!user[toggle][id]);
    return;
  }
  if (e.target.id === "saveComment") {
    user.comments[id] = $("#comment").value.trim();
    saveUser();
    toast("감상 메모 저장됨");
    return;
  }
  if (e.target.id === "delTitle") {
    localStorage.setItem(ADDED_KEY, JSON.stringify(loadAdded().filter((t) => t.id !== id)));
    closeDetail();
    return;
  }
  if (e.target.closest(".close") || e.target === detail) closeDetail();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !detail.hidden) closeDetail();
});

// --- 메인 영역 이벤트 ---
$("#main").addEventListener("click", (e) => {
  const dot = e.target.dataset.dot;
  if (dot !== undefined) {
    e.stopPropagation();
    return showHero(Number(dot));
  }
  const slide = e.target.closest("#hero");
  if (slide) return openDetail(document.querySelectorAll("#hero .slide")[state.hero].dataset.id);
  const c = e.target.closest(".card");
  if (c) return openDetail(c.dataset.id);
  const arrow = e.target.closest(".arrow");
  if (arrow) {
    const r = arrow.parentElement.querySelector(".rail");
    r.scrollBy({ left: (arrow.classList.contains("l") ? -1 : 1) * r.clientWidth * 0.9 });
    return;
  }
  if (e.target.dataset.genre) {
    state.genre = e.target.dataset.genre;
    render();
  }
});
$("#main").addEventListener("change", (e) => {
  if (e.target.id === "sort") {
    state.sort = e.target.value;
    render();
  }
});

$("#nav").addEventListener("click", (e) => {
  const view = e.target.dataset.view;
  if (!view) return;
  state.view = view;
  state.genre = "전체";
  state.query = "";
  $("#search").value = "";
  render();
  window.scrollTo(0, 0);
});

$("#search").addEventListener("input", (e) => {
  state.query = e.target.value;
  state.genre = "전체";
  render();
});

$("#addBtn").addEventListener("click", () => $("#addDialog").showModal());
$("#addDialog").addEventListener("close", () => {
  if ($("#addDialog").returnValue !== "ok") return;
  const fd = new FormData($("#addForm"));
  const t = {
    id: "u" + Date.now(),
    title: fd.get("title"),
    native: fd.get("native"),
    type: fd.get("type"),
    year: Number(fd.get("year")) || new Date().getFullYear(),
    season: "",
    country: "",
    studio: fd.get("studio"),
    director: "",
    runtime: fd.get("runtime"),
    genres: fd.get("genres").split(",").map((g) => g.trim()).filter(Boolean),
    poster: fd.get("poster"),
    banner: fd.get("banner"),
    synopsis: fd.get("synopsis"),
    score: null,
    members: null,
    color: ""
  };
  localStorage.setItem(ADDED_KEY, JSON.stringify([t, ...loadAdded()]));
  $("#addForm").reset();
  toast("작품 추가됨");
  render();
});

render();
