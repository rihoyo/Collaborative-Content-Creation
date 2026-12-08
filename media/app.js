const USER_KEY = "media.user";
const ADDED_KEY = "media.addedTitles";
const $ = (sel) => document.querySelector(sel);

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function hash(str) {
  let h = 0;
  for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

// 포스터 이미지가 없을 때 쓰는 SVG 플레이스홀더
function placeholder(seed, w, h, label) {
  const hue = hash(seed) % 360;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="hsl(${hue},55%,62%)"/><stop offset="1" stop-color="hsl(${(hue + 40) % 360},60%,22%)"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="24" y="${h - 40}" fill="#fff" font-size="${Math.round(w / 11)}" font-weight="700" font-family="sans-serif">${esc(label)}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
const posterOf = (t) => t.poster || placeholder(t.id, 300, 450, t.title);
const backdropOf = (t) => t.backdrop || t.poster || placeholder(t.id + "bg", 1200, 400, "");

// --- 저장소 ---
const load = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
const user = load(USER_KEY, { ratings: {}, wish: {}, watching: {}, comments: {} });
const saveUser = () => localStorage.setItem(USER_KEY, JSON.stringify(user));
const loadAdded = () => load(ADDED_KEY, []);

const allTitles = () => [...loadAdded(), ...TITLES];
const byId = (id) => allTitles().find((t) => t.id === id);

const state = { view: "home", genre: "전체", sort: "avg", query: "" };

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
  return `
    <div class="card" data-id="${t.id}">
      <div class="poster">
        <img src="${posterOf(t)}" alt="" loading="lazy">
        ${rank ? `<div class="rank">${rank}</div>` : ""}
        ${user.wish[t.id] ? `<div class="badge">보고싶어요</div>` : ""}
      </div>
      <h3>${esc(t.title)}</h3>
      <div class="info">${t.year} · ${esc(t.country || "")}</div>
      <div class="avg ${mine ? "mine" : ""}">${mine ? `내 평가 ★ ${mine.toFixed(1)}` : `평균 ★${(t.avg || 0).toFixed(1)}`}</div>
    </div>`;
}

function rail(title, list, ranked = false) {
  if (!list.length) return "";
  return `
    <section class="section">
      <h2>${esc(title)}</h2>
      <div class="rail-wrap">
        <button class="arrow l" aria-label="이전">‹</button>
        <div class="rail">${list.map((t, i) => card(t, ranked && i + 1)).join("")}</div>
        <button class="arrow r" aria-label="다음">›</button>
      </div>
    </section>`;
}

// --- 화면별 렌더 ---
function renderHome() {
  const all = allTitles();
  const top = [...all].sort((a, b) => b.avg - a.avg).slice(0, 10);
  const popular = [...all].sort((a, b) => b.count - a.count).slice(0, 10);
  const latest = [...all].sort((a, b) => b.year - a.year);
  const anime = all.filter((t) => t.type === "애니메이션");
  const wish = all.filter((t) => user.wish[t.id]);
  return (
    rail("평균 별점이 높은 작품", top, true) +
    rail("많이 평가된 작품", popular, true) +
    rail("내가 보고싶어요 한 작품", wish) +
    rail("최신 작품", latest) +
    rail("애니메이션 모음", anime)
  );
}

function sortList(list) {
  const fn = { avg: (a, b) => b.avg - a.avg, count: (a, b) => b.count - a.count, year: (a, b) => b.year - a.year, title: (a, b) => a.title.localeCompare(b.title, "ko") };
  return [...list].sort(fn[state.sort]);
}

function renderGridView(list, heading) {
  const genres = ["전체", ...new Set(list.flatMap((t) => t.genres))];
  const filtered = state.genre === "전체" ? list : list.filter((t) => t.genres.includes(state.genre));
  return `
    <section class="section">
      <h2>${esc(heading)} <small style="color:#999;font-weight:400">${filtered.length}</small></h2>
      <div class="toolbar">
        ${genres.map((g) => `<button class="chip ${g === state.genre ? "active" : ""}" data-genre="${esc(g)}">${esc(g)}</button>`).join("")}
        <select id="sort">
          <option value="avg">평균 별점순</option><option value="count">평가 많은순</option>
          <option value="year">최신순</option><option value="title">제목순</option>
        </select>
      </div>
      ${filtered.length ? `<div class="grid">${sortList(filtered).map((t) => card(t)).join("")}</div>` : `<p class="empty">작품이 없음.</p>`}
    </section>`;
}

function renderMine() {
  const all = allTitles();
  const rated = all.filter((t) => user.ratings[t.id]).sort((a, b) => user.ratings[b.id] - user.ratings[a.id]);
  const scores = rated.map((t) => user.ratings[t.id]);
  const mean = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : "-";
  const wish = all.filter((t) => user.wish[t.id]);
  const watching = all.filter((t) => user.watching[t.id]);
  return `
    <div class="stats">
      <div><b>${rated.length}</b><span>평가한 작품</span></div>
      <div><b>${mean}</b><span>내 평균 별점</span></div>
      <div><b>${wish.length}</b><span>보고싶어요</span></div>
      <div><b>${Object.values(user.comments).filter(Boolean).length}</b><span>코멘트</span></div>
    </div>
    ${rail("평가한 작품", rated)}
    ${rail("보는 중", watching)}
    ${rail("보고싶어요", wish)}
    ${!rated.length && !wish.length && !watching.length ? `<p class="empty">아직 평가한 작품이 없음. 작품을 눌러 별점을 남겨보셈.</p>` : ""}`;
}

function render() {
  const main = $("#main");
  const q = state.query.trim().toLowerCase();
  if (q) {
    const hits = allTitles().filter((t) => [t.title, t.director, ...(t.cast || []), ...t.genres].join(" ").toLowerCase().includes(q));
    main.innerHTML = renderGridView(hits, `"${state.query}" 검색 결과`);
  } else if (state.view === "home") main.innerHTML = renderHome();
  else if (state.view === "mine") main.innerHTML = renderMine();
  else main.innerHTML = renderGridView(allTitles().filter((t) => t.type === state.view), state.view);

  const sort = $("#sort");
  if (sort) sort.value = state.sort;
  document.querySelectorAll("[data-view]").forEach((b) => b.classList.toggle("active", !q && b.dataset.view === state.view));
}

// --- 상세 모달 ---
function starsHTML(value) {
  return [0, 1, 2, 3, 4]
    .map((i) => `<span data-i="${i}" style="--fill:${Math.max(0, Math.min(1, value - i)) * 100}%">★</span>`)
    .join("");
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
  const m = $("#detail");
  m.dataset.id = id;
  m.innerHTML = `
    <div class="sheet">
      <button class="close" aria-label="닫기">✕</button>
      <div class="backdrop" style="background-image:url('${backdropOf(t)}')">
        <div class="head">
          <h1>${esc(t.title)}</h1>
          <div>${t.year} · ${esc(t.type)} · ${esc(t.genres.join("/"))} · ${esc(t.country || "")}</div>
        </div>
      </div>
      <div class="body">
        <div class="poster"><img src="${posterOf(t)}" alt=""></div>
        <div class="content">
          <div class="rate-row">
            <div><small id="rateLabel">${mine ? "내 평가" : "평가하기"}</small><div class="stars" id="stars">${starsHTML(mine)}</div></div>
            <div><small>평균 별점 (${(t.count || 0).toLocaleString()}명)</small><div class="avg-big">★ ${(t.avg || 0).toFixed(1)}</div></div>
            <div class="act">
              <button data-toggle="wish" class="${user.wish[id] ? "on" : ""}">＋ 보고싶어요</button>
              <button data-toggle="watching" class="${user.watching[id] ? "on" : ""}">◉ 보는중</button>
            </div>
          </div>
          <h4>기본 정보</h4>
          <dl class="meta-list">
            <dt>감독</dt><dd>${esc(t.director || "-")}</dd>
            <dt>출연</dt><dd>${esc((t.cast || []).join(", ") || "-")}</dd>
            <dt>분량</dt><dd>${esc(t.runtime || "-")}</dd>
          </dl>
          <h4>줄거리</h4>
          <p>${esc(t.synopsis || "줄거리 정보 없음.")}</p>
          <h4>내 코멘트</h4>
          <div class="comment">
            <textarea id="comment" rows="3" placeholder="이 작품에 대한 생각을 자유롭게 남겨보셈.">${esc(user.comments[id] || "")}</textarea>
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
  const toggle = e.target.dataset.toggle;
  if (toggle) {
    user[toggle][id] = !user[toggle][id];
    if (!user[toggle][id]) delete user[toggle][id];
    saveUser();
    e.target.classList.toggle("on", !!user[toggle][id]);
    return;
  }
  if (e.target.id === "saveComment") {
    user.comments[id] = $("#comment").value.trim();
    saveUser();
    toast("코멘트 저장됨");
    return;
  }
  if (e.target.id === "delTitle") {
    localStorage.setItem(ADDED_KEY, JSON.stringify(loadAdded().filter((t) => t.id !== id)));
    closeDetail();
    return;
  }
  if (e.target.classList.contains("close") || e.target === detail) closeDetail();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !detail.hidden) closeDetail();
});

// --- 메인 영역 이벤트 ---
$("#main").addEventListener("click", (e) => {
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

document.querySelector(".topbar").addEventListener("click", (e) => {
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
    type: fd.get("type"),
    year: Number(fd.get("year")) || new Date().getFullYear(),
    country: fd.get("country"),
    runtime: fd.get("runtime"),
    genres: fd.get("genres").split(",").map((g) => g.trim()).filter(Boolean),
    director: fd.get("director"),
    poster: fd.get("poster"),
    synopsis: fd.get("synopsis"),
    cast: [],
    avg: 0,
    count: 0
  };
  localStorage.setItem(ADDED_KEY, JSON.stringify([t, ...loadAdded()]));
  $("#addForm").reset();
  toast("작품 추가됨");
  render();
});

render();
