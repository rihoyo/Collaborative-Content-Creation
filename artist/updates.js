// 업데이트 기록으로 주기와 활동 상태를 계산하고 화면 조각을 만듦.
// 기록 형식: { date: "YYYY-MM-DD", title, url }
const DAY = 86400000;
const CYCLE_SAMPLE = 10; // 옛날 주기에 끌려가지 않게 최근 간격만 씀
const MIN_GAPS = 2;

const dayOf = (date) => Math.floor(Date.parse(date) / DAY);
const dateOf = (day) => new Date(day * DAY).toISOString().slice(0, 10);
function todayDay() {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY;
}

const byNewest = (a, b) => b.date.localeCompare(a.date);

// 장기 휴재 한 번에 값이 튀지 않게 평균 대신 중앙값을 씀
function median(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function updateStats(updates, today = todayDay()) {
  const own = updates.filter((u) => !siteOf(u.url)?.reupload);
  const days = [...new Set(own.map((u) => dayOf(u.date)))].filter((d) => d <= today).sort((a, b) => b - a);
  if (!days.length) return null;

  const gaps = days.slice(0, -1).map((d, i) => d - days[i + 1]).slice(0, CYCLE_SAMPLE);
  const cycle = gaps.length >= MIN_GAPS ? Math.max(1, Math.round(median(gaps))) : null;
  const elapsed = today - days[0];
  const status = !cycle ? "unknown" : elapsed <= cycle ? "active" : elapsed <= cycle * 2 ? "due" : "late";
  return { last: days[0], elapsed, cycle, next: cycle && days[0] + cycle, status };
}

const STATUS_LABEL = { active: "활동 중", due: "곧 올라올 때", late: "뜸함", unknown: "기록 부족" };
const agoText = (days) => (days < 0 ? `${-days}일 뒤` : days === 0 ? "오늘" : days === 1 ? "어제" : `${days}일 전`);
const cycleText = (s) => (s.cycle ? `약 ${s.cycle}일 주기` : "주기 계산 전");

// --- 화면 조각 ---
function updateBadge(stats) {
  if (!stats) return "";
  return `<div class="up-badge ${stats.status}">${agoText(stats.elapsed)} · ${cycleText(stats)}</div>`;
}

function updateRow(u, artist) {
  const site = siteOf(u.url);
  const title = u.url
    ? `<a href="${esc(u.url)}" target="_blank" rel="noopener">${esc(u.title)} ↗</a>`
    : esc(u.title);
  return `
    <li>
      <time datetime="${esc(u.date)}" title="${esc(u.date)}">${agoText(todayDay() - dayOf(u.date))}</time>
      ${artist ? `<a class="up-who" href="#/${encodeURIComponent(artist.id)}">${esc(artist.name)}</a>` : ""}
      <span class="up-title">${title}</span>
      ${site ? `<span class="tag">${esc(site.label)}${site.reupload ? " · 재업로드" : ""}</span>` : ""}
      ${u.mine && !artist ? `<button class="up-del" data-del-update="${esc(u.id)}" aria-label="기록 삭제">✕</button>` : ""}
    </li>`;
}

function updateFeed(entries) {
  if (!entries.length) return "";
  return `
    <section class="up-box">
      <div class="sec-head"><h2>최근 소식</h2><span class="jp">新着</span></div>
      <ul class="up-list">${entries.map(({ update, artist }) => updateRow(update, artist)).join("")}</ul>
    </section>`;
}

function updateSection(updates) {
  const s = updateStats(updates);
  return `
    <section class="up-box">
      <div class="sec-head">
        <h2>업데이트</h2><span class="jp">更新</span>
        <button id="addUpdate" class="add">＋ 소식 기록</button>
      </div>
      ${s ? `
        <div class="up-summary">
          <span class="up-badge ${s.status}">${STATUS_LABEL[s.status]}</span>
          <span>최근 <b>${dateOf(s.last)}</b> (${agoText(s.elapsed)})</span>
          <span><b>${cycleText(s)}</b></span>
          ${s.next ? `<span>다음 예상 <b>${dateOf(s.next)}</b></span>` : `<span>서로 다른 날짜로 ${MIN_GAPS + 1}번 이상 기록하면 주기가 나옴</span>`}
        </div>` : ""}
      ${updates.length
        ? `<ul class="up-list">${updates.map((u) => updateRow(u)).join("")}</ul>`
        : `<p class="up-none">아직 기록된 소식이 없음</p>`}
    </section>`;
}
