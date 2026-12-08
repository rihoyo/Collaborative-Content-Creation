const STORE_KEY = "artist.addedWorks";
const $ = (sel) => document.querySelector(sel);

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function hash(str) {
  let h = 0;
  for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

// 이미지가 없는 항목용 그라데이션 플레이스홀더 (외부 의존성 없이 SVG 로 생성)
function placeholder(seed, ratio = 1, label = "") {
  const w = 400, h = Math.round(w * ratio), hue = 260 + (hash(seed) % 100); // 보라~핑크 계열만 사용
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><pattern id="p" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1.6" fill="hsl(${hue},80%,82%)"/></pattern></defs>
    <rect width="100%" height="100%" fill="hsl(${hue},90%,95%)"/>
    <rect width="100%" height="100%" fill="url(#p)"/>
    <text x="50%" y="50%" fill="hsl(${hue},45%,55%)" font-size="24" font-weight="700" font-family="sans-serif" text-anchor="middle">${esc(label)}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const imgOf = (w) => w.image || placeholder(w.id, w.ratio || 1, w.title);

const loadAdded = () => JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
const saveAdded = (list) => localStorage.setItem(STORE_KEY, JSON.stringify(list));

const state = { filter: "전체", query: "", visible: [], lbIndex: 0 };
const allWorks = () => [...loadAdded(), ...WORKS];

function renderProfile() {
  const avatar = ARTIST.avatar || placeholder(ARTIST.handle, 1, ARTIST.name.slice(0, 1));
  $("#cover").style.backgroundImage = `url("${ARTIST.cover || placeholder(ARTIST.name + "cover", 0.2, "")}")`;
  $("#profile").innerHTML = `
    <img class="avatar" src="${avatar}" alt="">
    <div class="who">
      <h1>${esc(ARTIST.name)}</h1>
      <div class="handle">${esc(ARTIST.handle)}</div>
      <p>${esc(ARTIST.bio)}</p>
      <div>${ARTIST.tags.map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}</div>
    </div>
    <div class="links">${ARTIST.links.map((l, i) => `<a class="${i === 0 ? "main" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>`;
}

function renderChips() {
  const types = [...new Set(allWorks().map((w) => w.type))];
  const tags = [...new Set(allWorks().flatMap((w) => w.tags))];
  const options = ["전체", ...types, ...tags.map((t) => "#" + t)];
  $("#chips").innerHTML = options
    .map((o) => `<button class="${o === state.filter ? "active" : ""}" data-f="${esc(o)}">${esc(o)}</button>`)
    .join("");
}

function matches(w) {
  const f = state.filter;
  const okFilter = f === "전체" || w.type === f || (f.startsWith("#") && w.tags.includes(f.slice(1)));
  const q = state.query.trim().toLowerCase();
  const okQuery = !q || [w.title, w.desc, ...w.tags].join(" ").toLowerCase().includes(q);
  return okFilter && okQuery;
}

function renderGrid() {
  state.visible = allWorks().filter(matches);
  $("#grid").innerHTML = state.visible
    .map((w, i) => `
      <div class="tile" data-i="${i}">
        <img src="${imgOf(w)}" alt="${esc(w.title)}" loading="lazy">
        ${w.type !== "일러스트" ? `<span class="sticker">${esc(w.type)}</span>` : ""}
        <div class="meta">${esc(w.title)}<small>${esc(w.type)} · ${w.year}</small></div>
      </div>`)
    .join("");
  $("#empty").hidden = state.visible.length > 0;
}

function renderReleases() {
  const rows = allWorks().filter((w) => w.type !== "일러스트").sort((a, b) => b.year - a.year);
  $("#releaseList").innerHTML = rows
    .map((w) => `
      <div class="rel" data-id="${w.id}">
        <img src="${imgOf(w)}" alt="">
        <div>
          <span class="type ${esc(w.type)}">${esc(w.type)}</span>
          <h4>${esc(w.title)}</h4>
          <p>${w.year} · ${esc(w.desc)}</p>
          ${w.price ? `<div class="price">${esc(w.price)}</div>` : ""}
        </div>
      </div>`)
    .join("");
}

function renderEvents() {
  $("#timeline").innerHTML = EVENTS
    .map((e) => `<li><time>${e.date}</time><h4>${esc(e.name)}<span class="booth">${esc(e.booth)}</span></h4><div>${esc(e.note)}</div></li>`)
    .join("");
}

function openLightbox(i) {
  state.lbIndex = (i + state.visible.length) % state.visible.length;
  const w = state.visible[state.lbIndex];
  const isAdded = loadAdded().some((a) => a.id === w.id);
  $("#lbImg").src = imgOf(w);
  $("#lbCap").innerHTML = `
    <strong>${esc(w.title)}</strong> · ${esc(w.type)} · ${w.year}<br>
    <span class="tg">${w.tags.map((t) => "#" + esc(t)).join(" ")}</span>${w.desc ? "<br>" + esc(w.desc) : ""}
    ${isAdded ? `<br><button data-del="${w.id}">이 작품 삭제</button>` : ""}`;
  $("#lightbox").hidden = false;
}
const closeLightbox = () => ($("#lightbox").hidden = true);

function refresh() {
  renderChips();
  renderGrid();
  renderReleases();
}

// --- 이벤트 연결 ---
$("#chips").addEventListener("click", (e) => {
  const f = e.target.dataset.f;
  if (!f) return;
  state.filter = f;
  renderChips();
  renderGrid();
});

$("#search").addEventListener("input", (e) => {
  state.query = e.target.value;
  showTab("gallery");
  renderGrid();
});

$("#grid").addEventListener("click", (e) => {
  const tile = e.target.closest(".tile");
  if (!tile) return;
  state.visible = allWorks().filter(matches); // 작품 목록 탭에서 바뀌었을 수 있어 다시 맞춤
  openLightbox(Number(tile.dataset.i));
});

$("#releaseList").addEventListener("click", (e) => {
  const tr = e.target.closest(".rel");
  if (!tr) return;
  state.visible = allWorks();
  openLightbox(state.visible.findIndex((w) => w.id === tr.dataset.id));
});

$("#lightbox").addEventListener("click", (e) => {
  if (e.target.dataset.del) {
    saveAdded(loadAdded().filter((w) => w.id !== e.target.dataset.del));
    closeLightbox();
    refresh();
  } else if (e.target.classList.contains("prev")) openLightbox(state.lbIndex - 1);
  else if (e.target.classList.contains("next")) openLightbox(state.lbIndex + 1);
  else if (e.target.classList.contains("lb-close") || e.target.id === "lightbox") closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if ($("#lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(state.lbIndex - 1);
  if (e.key === "ArrowRight") openLightbox(state.lbIndex + 1);
});

function showTab(name) {
  document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  ["gallery", "releases", "events"].forEach((t) => ($("#tab-" + t).hidden = t !== name));
}
document.querySelector(".tabs").addEventListener("click", (e) => {
  if (e.target.dataset.tab) showTab(e.target.dataset.tab);
});

$("#addBtn").addEventListener("click", () => $("#addDialog").showModal());
$("#addDialog").addEventListener("close", () => {
  const dlg = $("#addDialog");
  if (dlg.returnValue !== "ok") return;
  const fd = new FormData($("#addForm"));
  const work = {
    id: "u" + Date.now(),
    title: fd.get("title"),
    type: fd.get("type"),
    year: Number(fd.get("year")) || new Date().getFullYear(),
    tags: fd.get("tags").split(",").map((t) => t.trim()).filter(Boolean),
    image: fd.get("image"),
    desc: fd.get("desc"),
    ratio: 0.8 + Math.random() * 0.7
  };
  saveAdded([work, ...loadAdded()]);
  $("#addForm").reset();
  refresh();
});

renderProfile();
renderEvents();
refresh();
