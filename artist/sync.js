const lookupFields = {
  name: "이름", native: "원어 이름", bio: "소개", avatar: "프로필 사진",
  title: "제목", romaji: "다른 제목", type: "분류", year: "연도",
  note: "게시 정보", score: "평점", cover: "작품 표지"
};
let syncSession;

// 같은 작품의 제목 부분이나 추적 쿼리가 달라도 사이트 ID로 비교함.
function sourceKey(value) {
  if (!webUrl(value)) return value;
  const url = new URL(value);
  const host = url.hostname.replace(/^www\./, "");
  const path = url.pathname.replace(/\/$/, "");
  if (host === "pixiv.net") return host + path.replace(/^\/[a-z]{2}\//, "/");
  if (host === "anilist.co") return host + (path.match(/^\/(?:manga|anime)\/\d+/)?.[0] || path);
  if (host === "patreon.com" && path.includes("/posts/")) return host + "/" + (path.match(/\d+$/)?.[0] || path);
  if (host.endsWith(".fanbox.cc") || host === "fanbox.cc") return "fanbox.cc/" + (path.match(/\/posts\/(\d+)$/)?.[1] || path);
  if (host === "dlsite.com") return host + "/" + (path.match(/RJ\d+/)?.[0] || path);
  return host + path;
}

function openSync(artist, workUrl) {
  const mode = workUrl ? "work" : "artist";
  const select = $("#syncSource");
  select.replaceChildren();
  const links = workUrl ? [{ label: "작품", url: workUrl }] : artist.links;
  for (const { label, url } of links) {
    if (!webUrl(url)) continue;
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (!workUrl && !["fantia.jp", "patreon.com", "anilist.co", "dlsite.com", "fanbox.cc", "pixiv.net"].includes(host)
      && !host.endsWith(".fanbox.cc")) continue;
    select.add(new Option(label + " · " + url, url));
  }
  syncSession = { artist, mode, choices: [] };
  if (!select.length) select.add(new Option("조회 가능한 활동처 없음", ""));
  select.disabled = select.length === 1;
  $("#syncDialog").showModal();
  resetSync();
  if (select.value) fetchInfo();
}

function resetSync() {
  syncSession.request?.abort();
  syncSession.choices = [];
  $("#syncResults").replaceChildren();
  $("#syncStatus").textContent = $("#syncSource").value ? "" : "작가 수정에서 지원 사이트의 활동처를 추가하세요.";
  $("#fetchInfo").disabled = !$("#syncSource").value;
  $("#applySync").disabled = true;
}

async function fetchInfo() {
  resetSync();
  const session = syncSession;
  const request = session.request = new AbortController();
  const status = $("#syncStatus");
  status.textContent = "공식 사이트 조회 중…";
  $("#fetchInfo").disabled = true;
  try {
    const response = await fetch("http://127.0.0.1:49431/lookup", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: $("#syncSource").value, mode: session.mode }),
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(45000)])
    });
    const data = await response.json();
    if (request.signal.aborted) return;
    if (!response.ok) {
      status.textContent = data.error || "최신 정보를 불러올 수 없어요.";
      return;
    }
    showChanges(session, data);
  } catch (error) {
    if (request.signal.aborted) return;
    status.textContent = error.name === "TimeoutError" ? "조회 시간이 초과됐어요. 다시 시도하세요."
      : "조회 도구에 연결할 수 없어요. start-atelier.cmd 실행 후 다시 조회하세요.";
  } finally {
    if (!request.signal.aborted) $("#fetchInfo").disabled = false;
  }
}

function showChanges({ artist, mode, choices }, data) {
  const editing = mode === "work";
  const form = $("#workForm").elements;
  const proposed = editing ? data.work : data.profile;
  for (const [key, value] of Object.entries(proposed || {})) {
    if (!Object.hasOwn(lookupFields, key) || value == null || value === "") continue;
    if (["avatar", "cover"].includes(key) && !webUrl(value)) continue;
    const old = editing ? form.namedItem(key)?.value : artist[key];
    if (editing && key === "cover" && !$("#framePreview").hidden) continue;
    if (String(old ?? "") === String(value)) continue;
    choices.push({ key, value, label: lookupFields[key], old, checked: !old });
  }

  if (!editing) {
    const known = new Set(updatesOf(artist).map(u => sourceKey(u.url)));
    for (const item of data.updates || []) {
      if (!webUrl(item.url) || known.has(sourceKey(item.url))) continue;
      known.add(sourceKey(item.url));
      choices.push({ key: "update", value: item, label: "소식 · " + item.date, checked: true });
    }
    const urls = new Set(artist.works.map(w => sourceKey(w.url)));
    for (const item of data.works || data.updates || []) {
      if (!webUrl(item.url) || urls.has(sourceKey(item.url))) continue;
      urls.add(sourceKey(item.url));
      choices.push({ key: "newWork", value: item, label: "작품으로 추가" });
    }
  }

  $("#syncResults").innerHTML = choices.map(({ label, old, value, checked }, i) =>
    '<label class="change"><input type="checkbox" value="' + i + '"' + (checked ? " checked" : "") + '>' +
    '<span><b>' + esc(label) + '</b>' + (old ? '<del>' + esc(old) + '</del>' : "") +
    esc(value.title || value) + '</span></label>'
  ).join("");
  $("#syncStatus").textContent = !choices.length ? "변경된 정보가 없어요." :
    editing ? "선택한 값은 수정 폼에 채워짐. 저장을 눌러야 반영됨." :
    "새 소식은 기본 선택됨. 작품으로 추가할 게시물과 바꿀 정보만 체크하세요.";
  $("#applySync").textContent = editing ? "수정 폼에 적용" : "선택 저장";
  updateSyncButton();
}

function updateSyncButton() {
  $("#applySync").disabled = !$("#syncResults input:checked");
}

function applySync(event) {
  event.preventDefault();
  const { artist, mode, choices } = syncSession;
  if (artist.id !== currentId()) return;
  const selected = [...document.querySelectorAll("#syncResults input:checked")].map(el => choices[el.value]);
  if (!selected.length) return;
  if (mode === "work") {
    for (const { key, value } of selected) {
      const field = $("#workForm").elements.namedItem(key);
      field.value = value;
      field.setCustomValidity("");
    }
  } else {
    const edits = artistEdits(artist.id);
    const latest = findArtist(artist.id);
    const updates = new Set(updatesOf(latest).map(u => sourceKey(u.url)));
    const works = new Set(latest.works.map(w => sourceKey(w.url)));
    const added = [];
    const news = [];
    for (const { key, value } of selected) {
      if (key === "update") {
        if (!updates.has(sourceKey(value.url))) news.push(value);
      } else if (key === "newWork") {
        if (works.has(sourceKey(value.url))) continue;
        const { date, ...work } = value;
        if (!work.cover || !webUrl(work.cover)) delete work.cover;
        added.push({
          id: "u" + crypto.randomUUID(), type: "동인 영상",
          year: date ? Number(date.slice(0, 4)) : null, ...work
        });
      } else {
        edits.profile ||= {};
        edits.profile[key] = value;
      }
    }
    edits.added = [...added, ...(edits.added || [])];
    edits.updates = [...news, ...(edits.updates || [])];
    edits.syncedAt = new Date().toISOString();
    try {
      saveFor(EDIT_KEY, artist.id, edits);
    } catch {
      $("#syncStatus").textContent = "브라우저 저장 공간을 확인하세요. 변경 사항을 저장하지 못했어요.";
      return;
    }
    render();
    notice("선택한 정보 저장됨");
  }
  $("#syncDialog").close();
}

function initSync() {
  $("#refreshWork").onclick = () => {
    const field = $("#workForm").elements.url;
    if (!webUrl(field.value)) {
      field.setCustomValidity("공식 작품 링크를 먼저 입력하세요.");
      return field.reportValidity();
    }
    openSync(findArtist(currentId()), field.value);
  };
  $("#syncSource").onchange = fetchInfo;
  $("#fetchInfo").onclick = fetchInfo;
  $("#syncResults").onchange = updateSyncButton;
  $("#cancelSync").onclick = () => $("#syncDialog").close();
  $("#syncDialog").onclose = () => syncSession.request?.abort();
  $("#syncForm").onsubmit = applySync;
}
