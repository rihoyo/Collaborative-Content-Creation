function frameTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  return minutes + ":" + (seconds % 60).toFixed(1).padStart(4, "0");
}

function initFramePicker() {
  const picker = $("#framePicker");
  const file = $("#frameFile");
  const video = $("#frameVideo");
  const capture = $("#takeFrame");
  const status = $("#frameStatus");
  const preview = $("#framePreview");
  const { cover, coverSource } = $("#workForm").elements;
  let objectUrl, selected;

  function releaseVideo() {
    if (objectUrl) {
      video.pause();
      video.removeAttribute("src");
      video.load();
      URL.revokeObjectURL(objectUrl);
      objectUrl = null;
    }
    video.hidden = true;
    capture.disabled = true;
  }

  function select(frame) {
    selected = frame;
    preview.hidden = !frame;
    cover.placeholder = frame ? "주소를 입력하면 선택한 장면이 교체됨" : "";
    const image = preview.querySelector("img");
    if (!frame) return image.removeAttribute("src");
    image.src = frame.cover;
    preview.querySelector("span").textContent = "영상 " + frameTime(frame.frameAt);
    cover.value = "";
    cover.setCustomValidity("");
  }

  file.onchange = () => {
    releaseVideo();
    if (!file.files.length) return;
    status.textContent = "원하는 장면으로 이동한 뒤 현재 장면 사용을 누르세요.";
    objectUrl = URL.createObjectURL(file.files[0]);
    video.src = objectUrl;
    video.hidden = false;
  };
  video.onloadeddata = video.onseeked = () => {
    capture.disabled = !objectUrl || video.seeking || video.readyState < 2;
  };
  video.onseeking = () => { capture.disabled = true; };
  video.onerror = () => {
    if (!objectUrl) return;
    status.textContent = "브라우저에서 이 영상을 재생할 수 없어요. 다른 형식의 파일을 선택하세요.";
    releaseVideo();
  };
  capture.onclick = () => {
    video.pause();
    if (video.seeking || video.readyState < 2) return;
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 640 / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    select({ cover: canvas.toDataURL("image/webp", 0.8), frameAt: video.currentTime });
    coverSource.value = "";
    status.textContent = "작품을 저장하면 이 장면이 썸네일로 적용됨.";
  };
  cover.addEventListener("input", () => select(null));
  $("#clearFrame").onclick = () => select(null);
  $("#workDialog").addEventListener("close", () => {
    releaseVideo();
    select(null);
    file.value = "";
  });
  return {
    open(work) {
      picker.open = false;
      status.textContent = "영상은 업로드하지 않으며 선택한 장면만 이 브라우저에 저장함.";
      select(work?.frameAt != null && work.cover ? work : null);
    },
    apply(fields) {
      if (selected && !fields.cover) {
        fields.cover = selected.cover;
        fields.frameAt = selected.frameAt;
      } else {
        fields.frameAt = null;
      }
    }
  };
}
