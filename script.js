const DEFAULT_STUDENTS = [
  {
    "stt": 1,
    "name": "Dương Hoàng Ân",
    "note": "",
    "photo": ""
  },
  {
    "stt": 2,
    "name": "Huỳnh Ngọc Bảo",
    "note": "",
    "photo": ""
  },
  {
    "stt": 3,
    "name": "Đỗ Thanh Cần",
    "note": "",
    "photo": ""
  },
  {
    "stt": 4,
    "name": "Lê Minh Châu",
    "note": "",
    "photo": ""
  },
  {
    "stt": 5,
    "name": "Huỳnh Ngọc Đoàn",
    "note": "",
    "photo": ""
  },
  {
    "stt": 6,
    "name": "Nguyễn Thanh Dũng",
    "note": "",
    "photo": ""
  },
  {
    "stt": 7,
    "name": "Dương Bửu Duy",
    "note": "",
    "photo": ""
  },
  {
    "stt": 8,
    "name": "Lê Hồng Duyên",
    "note": "",
    "photo": ""
  },
  {
    "stt": 9,
    "name": "Phạm Hoàng Giang",
    "note": "",
    "photo": ""
  },
  {
    "stt": 10,
    "name": "Trần Trang Diệu Hiền",
    "note": "",
    "photo": ""
  },
  {
    "stt": 11,
    "name": "Phan Ngọc Huyền",
    "note": "",
    "photo": ""
  },
  {
    "stt": 12,
    "name": "Nguyễn Ngọc Đăng Khoa",
    "note": "",
    "photo": ""
  },
  {
    "stt": 13,
    "name": "Hồ Thị Diệu Linh",
    "note": "",
    "photo": ""
  },
  {
    "stt": 14,
    "name": "Nguyễn Ngọc Linh",
    "note": "",
    "photo": ""
  },
  {
    "stt": 15,
    "name": "Trần Thế Lương",
    "note": "",
    "photo": ""
  },
  {
    "stt": 16,
    "name": "Trương Kiều My",
    "note": "",
    "photo": ""
  },
  {
    "stt": 17,
    "name": "Trần Trung Nghĩa",
    "note": "",
    "photo": ""
  },
  {
    "stt": 18,
    "name": "Lâm Thảo Nguyên",
    "note": "",
    "photo": ""
  },
  {
    "stt": 19,
    "name": "Nguyễn Trần Nguyên",
    "note": "",
    "photo": ""
  },
  {
    "stt": 20,
    "name": "Nguyễn Văn Nhiệm",
    "note": "",
    "photo": ""
  },
  {
    "stt": 21,
    "name": "Võ Hồng Đăng Phong",
    "note": "",
    "photo": ""
  },
  {
    "stt": 22,
    "name": "Lê Hửu Phước",
    "note": "",
    "photo": ""
  },
  {
    "stt": 23,
    "name": "Nguyễn Thành Quí",
    "note": "",
    "photo": ""
  },
  {
    "stt": 24,
    "name": "Văn Huỳnh Công Quý",
    "note": "",
    "photo": ""
  },
  {
    "stt": 25,
    "name": "Đoàn Thanh Tân",
    "note": "",
    "photo": ""
  },
  {
    "stt": 26,
    "name": "Bùi Thị Thu Thảo",
    "note": "",
    "photo": ""
  },
  {
    "stt": 27,
    "name": "Lê Trần Huyền Trang",
    "note": "",
    "photo": ""
  },
  {
    "stt": 28,
    "name": "Nguyễn Thị Nguyệt Trân",
    "note": "",
    "photo": ""
  },
  {
    "stt": 29,
    "name": "Ngô Thanh Tùng",
    "note": "",
    "photo": ""
  },
  {
    "stt": 30,
    "name": "Nguyễn Thị Ngọc Tuyết",
    "note": "",
    "photo": ""
  },
  {
    "stt": 31,
    "name": "Trần Yến Vy",
    "note": "",
    "photo": ""
  },
  {
    "stt": 32,
    "name": "Kim Phước Ý",
    "note": "",
    "photo": ""
  }
];

const ROWS_PER_SIDE = 7;
const SEATS_PER_ROW = 4;
const TOTAL_SEATS = ROWS_PER_SIDE * SEATS_PER_ROW * 2;
const STORAGE_KEY = "classroom-seating-v2";
const ZOOM_MODE_KEY = "classroom-zoom-mode-v1";

let classroomData = loadData();
let editingIndex = null;
let pendingPhoto = "";
let draggedIndex = null;
let currentZoomMode = localStorage.getItem(ZOOM_MODE_KEY) || "normal";
let zoomResizeTimer = null;

const leftZone = document.getElementById("leftZone");
const rightZone = document.getElementById("rightZone");
const editorDialog = document.getElementById("editorDialog");
const dialogSeatTitle = document.getElementById("dialogSeatTitle");
const sttInput = document.getElementById("sttInput");
const nameInput = document.getElementById("nameInput");
const noteInput = document.getElementById("noteInput");
const photoInput = document.getElementById("photoInput");
const photoPreview = document.getElementById("photoPreview");
const removePhotoBtn = document.getElementById("removePhotoBtn");
const toast = document.getElementById("toast");
const classroom = document.querySelector(".classroom");
const zoomButtons = Array.from(document.querySelectorAll("[data-zoom-mode]"));

function emptyStudent() {
  return {
    stt: "",
    name: "",
    note: "",
    photo: ""
  };
}

function makeInitialData() {
  const seats = Array.from({ length: TOTAL_SEATS }, (_, index) => ({
    ...emptyStudent(),
    seatCode: getSeatCodeByIndex(index)
  }));

  DEFAULT_STUDENTS.forEach((student, index) => {
    if (index < seats.length) {
      seats[index] = {
        ...seats[index],
        ...student
      };
    }
  });

  return seats;
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return makeInitialData();

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== TOTAL_SEATS) {
      return makeInitialData();
    }

    return parsed.map((item, index) => ({
      stt: item?.stt ?? "",
      name: item?.name ?? "",
      note: item?.note ?? "",
      photo: item?.photo ?? "",
      seatCode: getSeatCodeByIndex(index)
    }));
  } catch (error) {
    console.error("Không thể đọc dữ liệu:", error);
    return makeInitialData();
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(classroomData));
  } catch (error) {
    console.error(error);
    showToast("Bộ nhớ trình duyệt đã đầy. Hãy xuất dữ liệu và dùng ảnh nhỏ hơn.");
  }
}

function getSeatCodeByIndex(index) {
  const group = Math.floor(index / 8);
  const positionInGroup = index % 8;
  const side = positionInGroup < 4 ? "L" : "R";
  const seatNumber = (positionInGroup % 4) + 1;
  return `${side}${group + 1}-${seatNumber}`;
}

function getDataIndex(side, rowIndex, seatIndex) {
  const sideOffset = side === "left" ? 0 : 4;
  return rowIndex * 8 + sideOffset + seatIndex;
}

function isOccupied(data) {
  return Boolean(
    String(data?.name ?? "").trim() ||
    String(data?.stt ?? "").trim() ||
    String(data?.note ?? "").trim() ||
    data?.photo
  );
}

function initials(name) {
  const safeName = (name || "Chỗ trống").trim();
  const parts = safeName.split(/\s+/).filter(Boolean);
  return parts.slice(-2).map(part => part[0]?.toUpperCase() || "").join("") || "—";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function createSeatCard(index) {
  const data = classroomData[index];
  const occupied = isOccupied(data);
  const card = document.createElement("article");

  card.className = `seat-card${occupied ? "" : " empty"}`;
  card.dataset.dropIndex = index;

  const photoHtml = data.photo
    ? `
      <img src="${data.photo}" alt="Ảnh ${escapeHtml(data.name || data.seatCode)}" draggable="false">
      <label class="photo-action photo-add" title="Thay ảnh">
        +
        <input type="file" accept="image/*" data-photo-upload="${index}">
      </label>
      <button class="photo-action photo-remove" type="button"
              data-photo-remove="${index}" title="Xóa ảnh" aria-label="Xóa ảnh">
        ×
      </button>
    `
    : `
      <div class="photo-empty">
        <div>
          <span>+</span>
          <small>UPLOAD HÌNH ẢNH</small>
        </div>
      </div>
      <label class="photo-upload-full" title="Upload hình ảnh">
        <input type="file" accept="image/*" data-photo-upload="${index}">
      </label>
    `;

  const numberText = data.stt !== "" ? `STT ${escapeHtml(data.stt)}` : "CHƯA CÓ STT";
  const nameText = String(data.name).trim() || "Chưa có họ tên";
  const noteHtml = String(data.note).trim()
    ? `<p class="student-note">${escapeHtml(data.note)}</p>`
    : "";

  const studentHtml = occupied
    ? `
      <div class="student-tile">
        <div class="photo-large">${photoHtml}</div>
        <div class="student-card" draggable="true" data-drag-index="${index}"
             title="Kéo thẻ STT và họ tên để đổi vị trí">
          <p class="student-number">${numberText}</p>
          <p class="student-name">${escapeHtml(nameText)}</p>
          ${noteHtml}
        </div>
      </div>
    `
    : `
      <div class="empty-placeholder">
        Thả thẻ học viên vào vị trí này
      </div>
    `;

  card.innerHTML = `
    <span class="seat-code">${escapeHtml(data.seatCode)}</span>
    ${studentHtml}
    <button class="edit-btn" type="button" data-edit-index="${index}">
      Chỉnh sửa
    </button>
  `;

  return card;
}

function renderZone(side, element) {
  element.innerHTML = "";

  for (let rowIndex = ROWS_PER_SIDE - 1; rowIndex >= 0; rowIndex--) {
    const row = document.createElement("section");
    row.className = "desk-row";

    const label = document.createElement("p");
    label.className = "row-label";
    label.textContent = `Dãy bàn ${rowIndex + 1}`;

    const seats = document.createElement("div");
    seats.className = "seats";

    for (let seatIndex = 0; seatIndex < SEATS_PER_ROW; seatIndex++) {
      const index = getDataIndex(side, rowIndex, seatIndex);
      seats.appendChild(createSeatCard(index));
    }

    row.append(label, seats);
    element.appendChild(row);
  }
}

function updateSummary() {
  const studentCount = classroomData.filter(item => String(item.name).trim()).length;
  const photoCount = classroomData.filter(item => item.photo).length;

  document.getElementById("studentCount").textContent = studentCount;
  document.getElementById("emptyCount").textContent = TOTAL_SEATS - studentCount;
  document.getElementById("photoCount").textContent = photoCount;
}

function renderAll() {
  renderZone("left", leftZone);
  renderZone("right", rightZone);
  updateSummary();

  requestAnimationFrame(() => {
    applyZoomMode(currentZoomMode, false);
  });
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function resetClassroomZoom() {
  classroom.style.zoom = "1";
}

function calculateNormalScale() {
  resetClassroomZoom();

  const rows = Array.from(leftZone.querySelectorAll(".desk-row"));
  const classroomRect = classroom.getBoundingClientRect();
  const availableHeight = Math.max(
    260,
    window.innerHeight - Math.max(0, classroomRect.top) - 12
  );

  if (rows.length < 5) return 1;

  const fifthRowRect = rows[4].getBoundingClientRect();
  const targetHeight = fifthRowRect.bottom - classroomRect.top + 12;
  const heightScale = availableHeight / Math.max(targetHeight, 1);
  const widthScale = window.innerWidth / Math.max(classroomRect.width + 24, 1);

  return clamp(Math.min(heightScale, widthScale, 1), 0.42, 1);
}

function calculateSmallScale() {
  resetClassroomZoom();

  const classroomRect = classroom.getBoundingClientRect();
  const availableHeight = Math.max(
    260,
    window.innerHeight - Math.max(0, classroomRect.top) - 10
  );
  const availableWidth = Math.max(320, window.innerWidth - 24);

  const heightScale = availableHeight / Math.max(classroomRect.height, 1);
  const widthScale = availableWidth / Math.max(classroomRect.width, 1);

  return clamp(Math.min(heightScale, widthScale, 1), 0.28, 1);
}

function calculateLargeScale() {
  const normalScale = calculateNormalScale();
  return clamp(Math.max(normalScale * 1.28, 0.78), 0.78, 1.18);
}

function getScaleForMode(mode) {
  if (mode === "large") return calculateLargeScale();
  if (mode === "small") return calculateSmallScale();
  return calculateNormalScale();
}

function updateZoomButtons(mode) {
  zoomButtons.forEach(button => {
    const isActive = button.dataset.zoomMode === mode;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function applyZoomMode(mode, persist = true) {
  const allowedModes = new Set(["large", "normal", "small"]);
  currentZoomMode = allowedModes.has(mode) ? mode : "normal";

  const scale = getScaleForMode(currentZoomMode);
  classroom.style.zoom = String(scale);
  classroom.dataset.zoomMode = currentZoomMode;
  updateZoomButtons(currentZoomMode);

  if (persist) {
    localStorage.setItem(ZOOM_MODE_KEY, currentZoomMode);
  }
}

function swapStudents(sourceIndex, targetIndex) {
  if (
    !Number.isInteger(sourceIndex) ||
    !Number.isInteger(targetIndex) ||
    sourceIndex === targetIndex ||
    sourceIndex < 0 ||
    targetIndex < 0 ||
    sourceIndex >= TOTAL_SEATS ||
    targetIndex >= TOTAL_SEATS
  ) {
    return;
  }

  const sourceSeatCode = classroomData[sourceIndex].seatCode;
  const targetSeatCode = classroomData[targetIndex].seatCode;

  const sourceStudent = {
    stt: classroomData[sourceIndex].stt,
    name: classroomData[sourceIndex].name,
    note: classroomData[sourceIndex].note,
    photo: classroomData[sourceIndex].photo
  };

  const targetStudent = {
    stt: classroomData[targetIndex].stt,
    name: classroomData[targetIndex].name,
    note: classroomData[targetIndex].note,
    photo: classroomData[targetIndex].photo
  };

  classroomData[sourceIndex] = {
    ...targetStudent,
    seatCode: sourceSeatCode
  };

  classroomData[targetIndex] = {
    ...sourceStudent,
    seatCode: targetSeatCode
  };

  saveData();
  renderAll();
  showToast("Đã đổi vị trí học viên.");
}

function clearDropStyles() {
  document.querySelectorAll(".seat-card.drop-target").forEach(card => {
    card.classList.remove("drop-target");
  });

  document.querySelectorAll(".student-card.dragging").forEach(tile => {
    tile.classList.remove("dragging");
  });
}

function showEditor(index) {
  editingIndex = index;
  const data = classroomData[index];

  pendingPhoto = data.photo || "";
  dialogSeatTitle.textContent = `Vị trí ${data.seatCode}`;
  sttInput.value = data.stt ?? "";
  nameInput.value = data.name ?? "";
  noteInput.value = data.note ?? "";
  photoInput.value = "";
  renderPhotoPreview();
  editorDialog.showModal();
}

function renderPhotoPreview() {
  const displayName = nameInput.value || classroomData[editingIndex]?.name || "Chỗ trống";

  photoPreview.innerHTML = pendingPhoto
    ? `<img src="${pendingPhoto}" alt="Ảnh xem trước">`
    : `<div class="initials">${escapeHtml(initials(displayName))}</div>`;

  removePhotoBtn.disabled = !pendingPhoto;
}

async function compressImage(file, maxWidth = 700, maxHeight = 700, quality = 0.84) {
  const source = await readFileAsDataURL(file);
  const image = await loadImage(source);

  const ratio = Math.min(maxWidth / image.width, maxHeight / image.height, 1);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * ratio));
  canvas.height = Math.max(1, Math.round(image.height * ratio));

  const context = canvas.getContext("2d");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function saveEditor() {
  if (editingIndex === null) return;

  classroomData[editingIndex] = {
    ...classroomData[editingIndex],
    stt: sttInput.value.trim(),
    name: nameInput.value.trim(),
    note: noteInput.value.trim(),
    photo: pendingPhoto
  };

  saveData();
  renderAll();
  editorDialog.close();
  showToast("Đã lưu thay đổi.");
}

function exportData() {
  const payload = {
    app: "Sơ đồ chỗ ngồi lớp học",
    version: 3,
    exportedAt: new Date().toISOString(),
    seats: classroomData
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `so-do-cho-ngoi-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Đã xuất file dữ liệu.");
}

async function importData(file) {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const seats = Array.isArray(parsed) ? parsed : parsed.seats;

    if (!Array.isArray(seats) || seats.length !== TOTAL_SEATS) {
      throw new Error("File không đúng cấu trúc 56 chỗ ngồi.");
    }

    classroomData = seats.map((item, index) => ({
      stt: item?.stt ?? "",
      name: item?.name ?? "",
      note: item?.note ?? "",
      photo: item?.photo ?? "",
      seatCode: getSeatCodeByIndex(index)
    }));

    saveData();
    renderAll();
    showToast("Đã nhập dữ liệu thành công.");
  } catch (error) {
    console.error(error);
    alert("Không thể nhập file. Vui lòng chọn đúng file JSON đã xuất từ trang này.");
  }
}

function resetAll() {
  const confirmed = confirm(
    "Khôi phục danh sách ban đầu? Tất cả chỉnh sửa, vị trí và ảnh đang lưu trên trình duyệt sẽ bị xóa."
  );

  if (!confirmed) return;

  classroomData = makeInitialData();
  saveData();
  renderAll();
  showToast("Đã khôi phục danh sách ban đầu.");
}

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.addEventListener("click", event => {
  const removeButton = event.target.closest("[data-photo-remove]");
  if (removeButton) {
    event.preventDefault();
    event.stopPropagation();

    const index = Number(removeButton.dataset.photoRemove);
    if (!Number.isInteger(index) || !classroomData[index]) return;

    classroomData[index].photo = "";
    saveData();
    renderAll();
    showToast("Đã xóa ảnh học viên.");
    return;
  }

  const button = event.target.closest("[data-edit-index]");
  if (button) {
    showEditor(Number(button.dataset.editIndex));
  }
});

document.addEventListener("dragstart", event => {
  const tile = event.target.closest("[data-drag-index]");
  if (!tile) return;

  draggedIndex = Number(tile.dataset.dragIndex);
  tile.classList.add("dragging");

  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", String(draggedIndex));
});

document.addEventListener("dragover", event => {
  const seat = event.target.closest("[data-drop-index]");
  if (!seat || draggedIndex === null) return;

  event.preventDefault();
  event.dataTransfer.dropEffect = "move";

  document.querySelectorAll(".seat-card.drop-target").forEach(card => {
    if (card !== seat) card.classList.remove("drop-target");
  });

  seat.classList.add("drop-target");
});

document.addEventListener("dragleave", event => {
  const seat = event.target.closest("[data-drop-index]");
  if (!seat) return;

  const nextElement = event.relatedTarget;
  if (nextElement && seat.contains(nextElement)) return;

  seat.classList.remove("drop-target");
});

document.addEventListener("drop", event => {
  const seat = event.target.closest("[data-drop-index]");
  if (!seat) return;

  event.preventDefault();

  const sourceFromTransfer = Number(event.dataTransfer.getData("text/plain"));
  const sourceIndex = Number.isInteger(sourceFromTransfer)
    ? sourceFromTransfer
    : draggedIndex;
  const targetIndex = Number(seat.dataset.dropIndex);

  clearDropStyles();
  draggedIndex = null;
  swapStudents(sourceIndex, targetIndex);
});

document.addEventListener("dragend", () => {
  clearDropStyles();
  draggedIndex = null;
});

document.addEventListener("change", async event => {
  const input = event.target.closest("[data-photo-upload]");
  if (!input) return;

  const index = Number(input.dataset.photoUpload);
  const file = input.files?.[0];
  if (!Number.isInteger(index) || !classroomData[index] || !file) return;

  if (!file.type.startsWith("image/")) {
    alert("Vui lòng chọn file hình ảnh.");
    input.value = "";
    return;
  }

  try {
    classroomData[index].photo = await compressImage(file);
    saveData();
    renderAll();
    showToast("Đã tải ảnh học viên.");
  } catch (error) {
    console.error(error);
    alert("Không thể xử lý ảnh này. Vui lòng chọn ảnh khác.");
  } finally {
    input.value = "";
  }
});

photoInput.addEventListener("change", async event => {
  const file = event.target.files?.[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Vui lòng chọn file hình ảnh.");
    return;
  }

  try {
    pendingPhoto = await compressImage(file);
    renderPhotoPreview();
  } catch (error) {
    console.error(error);
    alert("Không thể xử lý ảnh này. Vui lòng chọn ảnh khác.");
  }
});

nameInput.addEventListener("input", () => {
  if (!pendingPhoto) renderPhotoPreview();
});

removePhotoBtn.addEventListener("click", () => {
  pendingPhoto = "";
  photoInput.value = "";
  renderPhotoPreview();
});

zoomButtons.forEach(button => {
  button.addEventListener("click", () => {
    applyZoomMode(button.dataset.zoomMode);
  });
});

window.addEventListener("resize", () => {
  clearTimeout(zoomResizeTimer);
  zoomResizeTimer = setTimeout(() => {
    applyZoomMode(currentZoomMode, false);
  }, 160);
});

document.getElementById("saveBtn").addEventListener("click", saveEditor);
document.getElementById("printBtn").addEventListener("click", () => window.print());
document.getElementById("exportBtn").addEventListener("click", exportData);
document.getElementById("resetBtn").addEventListener("click", resetAll);

document.getElementById("importInput").addEventListener("change", event => {
  const file = event.target.files?.[0];
  if (file) importData(file);
  event.target.value = "";
});

editorDialog.addEventListener("close", () => {
  editingIndex = null;
  pendingPhoto = "";
});

renderAll();
