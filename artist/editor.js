const EDIT_KEY = "atelier.edits";
const artistEdits = id => load(EDIT_KEY, {})[id] || {};
const csv = text => text.split(",").map(s => s.trim()).filter(Boolean);

// 원본의 키를 먼저 계산해야 작품명·주소를 바꿔도 같은 수정 기록을 찾음.
function mergeArtist(a, edits, legacyWorks, legacyLinks) {
  const links = [...(a.links || []), ...legacyLinks];
  if (a.anilist) links.unshift({ label: "AniList", url: a.anilist });
  const mine = [...(edits.added || []), ...legacyWorks].map(w => ({ ...w, mine: true }));
  const entries = [...mine, ...(a.works || [])];
  const workKey = w => w.id || JSON.stringify([w.url, w.title]);
  // 목록에서 빠진 대표작에 직접 저장한 표지는 작가 썸네일로만 유지함.
  const removed = edits.featured && !entries.some(w => workKey(w) === edits.featured);
  const thumb = removed ? edits.works?.[edits.featured]?.cover : undefined;
  const works = entries.map(w => {
    const key = workKey(w);
    const featured = removed || edits.featured === undefined ? w.featured : edits.featured === key;
    return { ...w, ...edits.works?.[key], key, featured };
  });
  const updates = [...(edits.updates || [])];
  const imported = new Set(updates.map(u => sourceKey(u.url)));
  updates.push(...(a.updates || []).filter(u => !imported.has(sourceKey(u.url))));
  return { ...a, thumb: thumb || a.thumb, links, ...edits.profile, works, updates, syncedAt: edits.syncedAt };
}

let noticeTimer;
function notice(text) {
  const el = $("#notice");
  el.textContent = text;
  el.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => el.hidden = true, 3200);
}

function webUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function fillEditor(form, text, values) {
  form.reset();
  form.querySelector("h3").textContent = text;
  for (const input of form.elements) {
    if (!input.name) continue;
    input.setCustomValidity("");
    const value = values[input.name];
    if (input.type === "checkbox") input.checked = !!value;
    else if (value != null) input.value = value;
  }
  form.closest("dialog").showModal();
  form.closest("dialog").scrollTop = 0;
}

let editingArtist;
let editingWork;
let framePicker;
function openArtistEditor(a) {
  editingArtist = a;
  fillEditor($("#artistForm"), a ? "작가 수정" : "작가 추가", a ? {
    ...a, tags: a.tags?.join(", "), links: formatLinks(a.links)
  } : {});
}

function openWorkEditor(w) {
  editingWork = w;
  fillEditor($("#workForm"), w ? "작품 수정" : "작품 추가",
    w ? { ...w, roles: w.roles?.join(", ") } : { year: new Date().getFullYear() });
  framePicker.open(w);
}

function changedFields(original, values) {
  return Object.fromEntries(Object.entries(values).filter(([key, value]) =>
    JSON.stringify(original[key] ?? "") !== JSON.stringify(value ?? "")
  ));
}

function storeArtist(fields) {
  const profile = {
    name: fields.name, native: fields.native, bio: fields.bio, tags: csv(fields.tags),
    avatar: fields.avatar, thumb: fields.thumb, cover: fields.cover,
    r18: !!fields.r18, links: parseLinks(fields.links)
  };
  if (!editingArtist) {
    const id = "u" + Date.now();
    save(ARTIST_KEY, [...addedArtists(), { id, ...profile, works: [] }]);
    location.hash = "#/" + id;
    return;
  }
  const edits = artistEdits(editingArtist.id);
  edits.profile = { ...edits.profile, ...changedFields(editingArtist, profile) };
  saveFor(EDIT_KEY, editingArtist.id, edits);
}

function storeWork(fields) {
  const id = currentId();
  const edits = artistEdits(id);
  const key = editingWork?.key || "u" + Date.now();
  const { featured, ...values } = fields;
  values.year = Number(fields.year) || null;
  values.score = fields.score ? Number(fields.score) : null;
  values.roles = csv(fields.roles);
  if (editingWork?.type !== values.type) {
    if (["만화", "소설"].includes(values.type)) values.medium = "MANGA";
    else if (["TV 애니", "웹 애니", "단편", "극장판", "스페셜", "MV"].includes(values.type)) values.medium = "ANIME";
    else values.medium = null;
  }
  if (editingWork) {
    edits.works ||= {};
    edits.works[key] = { ...edits.works[key], ...changedFields(editingWork, values) };
  } else {
    edits.added = [{ id: key, ...values }, ...(edits.added || [])];
  }
  if (featured) edits.featured = key;
  else if (editingWork?.featured) edits.featured = null;
  saveFor(EDIT_KEY, id, edits);
  state.query = $("#search").value = "";
  state.filter = "전체";
}

function initEditors() {
  framePicker = initFramePicker();
  for (const form of [$("#workForm"), $("#artistForm")]) {
    form.addEventListener("input", event => event.target.setCustomValidity(""));
    form.addEventListener("submit", event => {
      if (event.submitter?.value === "cancel") return;
      event.preventDefault();
      const fields = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
      for (const [key, value] of Object.entries(fields)) {
        const field = form.elements.namedItem(key);
        if (field.required && !value) field.setCustomValidity("공백 외의 내용을 입력하세요.");
        if (value && (field.type === "url" || key === "cover") && !webUrl(value)
          && !(key === "cover" && /^featured\/[\w.-]+$/.test(value))) {
          field.setCustomValidity("http 또는 https 주소를 입력하세요.");
        }
        if (key === "links" && value.split(/\r?\n/).some(line =>
          line.trim() && !webUrl(line.trim().split(/\s+/).at(-1)))) {
          field.setCustomValidity("각 줄 끝에 올바른 웹 주소를 입력하세요.");
        }
      }
      if (!form.reportValidity()) return;
      try {
        if (form.id === "workForm") {
          framePicker.apply(fields);
          storeWork(fields);
        } else storeArtist(fields);
      } catch (error) {
        alert("저장 실패 · " + error.message);
        return;
      }
      form.closest("dialog").close();
      render();
      notice("이 브라우저에 저장됨");
    });
  }
}
