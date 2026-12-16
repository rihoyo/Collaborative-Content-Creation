const ARTIST_KEY = "atelier.addedArtists";
const WORK_KEY = "atelier.addedWorks"; // { 작가id: [작품...] }
const LINK_KEY = "atelier.addedLinks"; // { 작가id: [링크...] }
const UPDATE_KEY = "atelier.addedUpdates"; // { 작가id: [소식...] }
const ADULT_KEY = "atelier.showAdult";
const FEED_SIZE = 8;
const $ = (sel) => document.querySelector(sel);

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// --- 저장소 ---
const load = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const addedArtists = () => load(ARTIST_KEY, []);
function allArtists() {
  const edits = load(EDIT_KEY, {});
  const works = load(WORK_KEY, {});
  const links = load(LINK_KEY, {});
  return [...ARTISTS, ...addedArtists()].map(a =>
    mergeArtist(a, edits[a.id] || {}, works[a.id] || [], links[a.id] || []));
}
const findArtist = (id) => allArtists().find((a) => a.id === id);
const worksOf = (a) => a.works;
const featuredWork = (a) => a.works?.find((w) => w.featured);

const updatesOf = (a) => [...(load(UPDATE_KEY, {})[a.id] || []).map((u) => ({ ...u, mine: true })), ...(a.updates || [])].sort(byNewest);
const saveFor = (key, id, value) => save(key, { ...load(key, {}), [id]: value });

// --- R18 표시 ---
const showAdult = () => load(ADULT_KEY, false);
const canShow = (a) => !a.r18 || showAdult();
function toggleAdult() {
  if (!showAdult() && !confirm("R18 작가를 표시함. 만 19세 이상인가요?")) return;
  save(ADULT_KEY, !showAdult());
  render();
}

const state = { query: "", sort: "기본순", filter: "전체", visible: [], lb: 0 };
const currentId = () => decodeURIComponent(location.hash.replace(/^#\/?/, ""));

// --- 작가 목록 ---
function renderHome() {
  const q = state.query.trim().toLowerCase();
  const shown = allArtists().filter(canShow);
  const list = shown.filter((a) => {
    if (!q) return true;
    const text = [a.name, a.native, ...(a.tags || []), ...worksOf(a).map((w) => w.title + " " + (w.romaji || ""))].join(" ");
    return text.toLowerCase().includes(q);
  });
  if (state.sort === "최근 업데이트순") {
    const last = new Map(list.map((a) => [a, updateStats(updatesOf(a))?.last ?? -Infinity]));
    list.sort((a, b) => (last.get(a) === last.get(b) ? 0 : last.get(b) - last.get(a)));
  }
  const feed = shown
    .flatMap((artist) => updatesOf(artist).map((update) => ({ artist, update })))
    .sort((a, b) => byNewest(a.update, b.update))
    .slice(0, FEED_SIZE);

  $("#main").innerHTML = `
    <div class="intro">
      <h1>작가 도감<small>作家図鑑</small></h1>
      <p>동인 출신·개인 창작 작가들의 작품을 한곳에. 작가를 누르면 작품 목록이 나옴.</p>
    </div>
    ${q ? "" : updateFeed(feed)}
    <div class="chips">
      ${["기본순", "최근 업데이트순"].map((s) => `<button class="${s === state.sort ? "active" : ""}" data-sort="${s}">${s}</button>`).join("")}
    </div>
    ${list.length ? `<div class="artist-grid">${list.map(artistCard).join("")}</div>` : `<p class="empty">찾는 작가가 없음 (´・ω・\`)</p>`}`;
}

function artistCard(a) {
  const featured = featuredWork(a);
  const thumb = a.thumb || featured?.cover;
  const color = a.works?.[0]?.color;
  return `
    <a class="a-card${featured ? " has-feature" : ""}" href="#/${encodeURIComponent(a.id)}" style="${color ? `--c:${color}` : ""}">
      ${thumb ? `<div class="a-thumb"><img src="${esc(thumb)}" alt="${esc(featured?.title || a.name)}" loading="lazy" referrerpolicy="no-referrer"></div>` : ""}
      <span class="a-count">작품 ${worksOf(a).length}</span>
      <div class="a-body">
        ${a.avatar ? `<img class="a-avatar" src="${esc(a.avatar)}" alt="" referrerpolicy="no-referrer">` : ""}
        <h3>${esc(a.name)}</h3>
        <div class="native">${esc(a.native || "")}</div>
        ${featured ? `<div class="a-feature"><b>대표작</b><span>${esc(featured.romaji || featured.title)}</span></div>` : ""}
        ${updateBadge(updateStats(updatesOf(a)))}
        <div class="tags">${(a.tags || []).slice(0, 3).map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}</div>
      </div>
    </a>`;
}

// --- 작가 상세 ---
function renderGate() {
  $("#main").innerHTML = `<div class="empty"><p>R18 작가 페이지임.</p><button id="openGate" class="primary">R18 표시 켜기</button></div>`;
}

function renderArtist(a) {
  const featured = featuredWork(a);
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
  const links = a.links;

  $("#main").innerHTML = `
    ${featured ? `
      <button class="feature-banner" id="openFeatured">
        ${a.cover || featured.cover ? `<img src="${esc(a.cover || featured.cover)}" alt="${esc(featured.title)}" referrerpolicy="no-referrer">` : ""}
        <span><b>대표작 · ${esc(featured.year || featured.type)}</b>
          <strong>${esc(featured.romaji || featured.title)}</strong>
          ${featured.romaji ? `<small>${esc(featured.title)}</small>` : ""}
          <em>작품 정보 보기 →</em>
        </span>
      </button>` : `
      <div class="cover">${a.cover || a.thumb ? `<img src="${esc(a.cover || a.thumb)}" alt="" referrerpolicy="no-referrer">` : ""}</div>`}
    <section class="profile">
      ${a.avatar || a.thumb ? `<img class="avatar" src="${esc(a.avatar || a.thumb)}" alt="" referrerpolicy="no-referrer">` : ""}
      <div class="who">
        <h1>${esc(a.name)}</h1>
        <div class="native">${esc(a.native || "")}</div>
        <p>${esc(a.bio || "")}</p>
        <div>${(a.tags || []).map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}</div>
      </div>
      <div class="links">
        ${links.map((l, i) => `<a class="${i === 0 ? "main" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}
        <button id="editArtist">✎ 작가 수정</button>
        <button id="refreshArtist">사이트에서 최신화</button>
        <button id="addWork">＋ 작품 추가</button>
        ${isAdded ? `<button id="delArtist">작가 삭제</button>` : ""}
      </div>
    </section>

    ${a.syncedAt ? `<p class="hint">최근 반영 · ${esc(new Date(a.syncedAt).toLocaleString("ko-KR"))}</p>` : ""}
    <div class="stat-row">
      <div><b>${works.length}</b><span>전체 작품</span></div>
      ${manga ? `<div><b>${manga}</b><span>만화·소설</span></div>` : ""}
      ${anime ? `<div><b>${anime}</b><span>애니화</span></div>` : ""}
      ${best ? `<div><b>★${(best / 20).toFixed(1)}</b><span>최고 평점 (AniList)</span></div>` : ""}
    </div>

    ${updateSection(updatesOf(a))}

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
      ${w.cover ? `<div class="img" style="${w.color ? `--c:${w.color}` : ""}">
        <img src="${esc(w.cover)}" alt="${esc(w.title)}" loading="lazy" referrerpolicy="no-referrer">
        <span class="sticker ${cls}">${w.featured ? "대표작 · " : ""}${esc(w.type)}</span>
      </div>` : `<span class="tag">${w.featured ? "대표작 · " : ""}${esc(w.type)}</span>`}
      <h4>${esc(w.title)}</h4>
      ${!w.cover && w.type === "동인 영상" ? '<button type="button" class="choose-frame">영상에서 썸네일 선택</button>' : ""}
      ${w.note ? `<div class="sub">${esc(w.note)}</div>` : ""}
      <div class="sub">${w.year || ""}${w.roles?.length ? " · " + esc(w.roles.join(", ")) : ""}${w.score ? ` · <b>★${(w.score / 20).toFixed(1)}</b>` : ""}</div>
    </div>`;
}

// --- 라이트박스 ---
function openLightbox(i, works = state.visible) {
  const n = works.length;
  if (!n) return;
  state.lb = (i + n) % n;
  state.gallery = works;
  const w = works[state.lb];
  for (const nav of document.querySelectorAll(".lb-nav")) nav.hidden = n === 1;
  $("#lbImg").hidden = !w.cover;
  if (w.cover) $("#lbImg").src = w.cover;
  else $("#lbImg").removeAttribute("src");
  $("#lbCap").innerHTML = `
    ${w.romaji && w.romaji !== w.title ? `<div class="jp">${esc(w.romaji)}</div>` : ""}
    <h3>${esc(w.title)}</h3>
    <dl>
      <dt>분류</dt><dd>${esc(w.type)}</dd>
      ${w.frameAt != null && w.cover ? `<dt>썸네일</dt><dd>영상 ${frameTime(w.frameAt)}</dd>` : ""}
      ${w.note ? `<dt>게시 정보</dt><dd>${esc(w.note)}</dd>` : ""}
      ${w.year ? `<dt>연도</dt><dd>${w.year}</dd>` : ""}
      ${w.roles?.length ? `<dt>역할</dt><dd>${esc(w.roles.join(", "))}</dd>` : ""}
      ${w.score ? `<dt>평점</dt><dd>★ ${(w.score / 20).toFixed(1)} <small>(AniList)</small></dd>` : ""}
    </dl>
    ${w.url ? `<a href="${esc(w.url)}" target="_blank" rel="noopener">상세 보기 ↗</a>` : ""}
    ${w.coverSource ? `<a href="${esc(w.coverSource)}" target="_blank" rel="noopener">표지 출처 ↗</a>` : ""}
    <button id="editWork" class="primary">✎ 작품 수정</button>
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
  $("#adultBtn").textContent = showAdult() ? "R18 숨기기" : "R18 표시";
  if (a && !canShow(a)) renderGate();
  else if (a) renderArtist(a);
  else renderHome();
}

window.addEventListener("hashchange", () => {
  for (const dialog of document.querySelectorAll("dialog[open]")) dialog.close("cancel");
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
  if (e.target.dataset.sort) {
    state.sort = e.target.dataset.sort;
    return render();
  }
  const delUpdate = e.target.dataset.delUpdate;
  if (delUpdate) {
    const id = currentId();
    saveFor(UPDATE_KEY, id, load(UPDATE_KEY, {})[id].filter((u) => u.id !== delUpdate));
    return render();
  }
  if (e.target.id === "openGate") return toggleAdult();
  if (e.target.closest("#openFeatured")) {
    const work = featuredWork(findArtist(currentId()));
    const index = state.visible.indexOf(work);
    return index < 0 ? openLightbox(0, [work]) : openLightbox(index);
  }
  if (e.target.id === "editArtist") return openArtistEditor(findArtist(currentId()));
  if (e.target.id === "refreshArtist") return openSync(findArtist(currentId()));
  if (e.target.id === "addUpdate") {
    $("#updateForm").date.value = dateOf(todayDay());
    return $("#updateDialog").showModal();
  }
  const t = e.target.closest(".tile");
  if (t && e.target.closest(".choose-frame")) {
    openWorkEditor(state.visible[Number(t.dataset.i)]);
    $("#framePicker").open = true;
    $("#frameFile").focus();
    return;
  }
  if (t) return openLightbox(Number(t.dataset.i));
  if (e.target.id === "addWork") return openWorkEditor();
  if (e.target.id === "delArtist" && confirm("이 작가를 삭제할까요?")) {
    const id = currentId();
    save(ARTIST_KEY, addedArtists().filter((a) => a.id !== id));
    for (const key of [WORK_KEY, LINK_KEY, UPDATE_KEY, EDIT_KEY]) {
      const data = load(key, {});
      delete data[id];
      save(key, data);
    }
    location.hash = "#/";
  }
});

$("#lightbox").addEventListener("click", (e) => {
  if (e.target.id === "editWork") {
    closeLightbox();
    return openWorkEditor(state.gallery[state.lb]);
  }
  const del = e.target.dataset.del;
  if (del) {
    if (!confirm("이 작품을 삭제할까요?")) return;
    const id = currentId();
    saveFor(WORK_KEY, id, (load(WORK_KEY, {})[id] || []).filter(w => w.id !== del));
    const edits = artistEdits(id);
    if (edits.added) edits.added = edits.added.filter(w => w.id !== del);
    if (edits.featured === del) delete edits.featured;
    if (edits.works) delete edits.works[del];
    saveFor(EDIT_KEY, id, edits);
    return render();
  }
  if (e.target.classList.contains("prev")) openLightbox(state.lb - 1, state.gallery);
  else if (e.target.classList.contains("next")) openLightbox(state.lb + 1, state.gallery);
  else if (e.target.classList.contains("lb-close") || e.target.id === "lightbox") closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if ($("#lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(state.lb - 1, state.gallery);
  if (e.key === "ArrowRight") openLightbox(state.lb + 1, state.gallery);
});

// --- 추가 폼 ---
$("#adultBtn").addEventListener("click", toggleAdult);
$("#addBtn").addEventListener("click", () => openArtistEditor());
initEditors();
initSync();

$("#updateDialog").addEventListener("close", () => {
  if ($("#updateDialog").returnValue !== "ok") return;
  const fd = new FormData($("#updateForm"));
  const id = currentId();
  const update = { id: "u" + Date.now(), date: fd.get("date"), title: fd.get("title"), url: fd.get("url") };
  saveFor(UPDATE_KEY, id, [update, ...(load(UPDATE_KEY, {})[id] || [])]);
  $("#updateForm").reset();
  render();
});

render();
