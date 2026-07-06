/* Can Yaman Foundation — admin news management (Bootstrap + DataTables) */

requireAdminAuth();

let NEWS = [];
let newsTable = null;

document.addEventListener("DOMContentLoaded", () => {
  NEWS = loadNews();
  renderNewsTable();
  document.getElementById("logout-btn").addEventListener("click", logoutAdmin);
  document.getElementById("news-form").addEventListener("submit", handleSubmitNews);
  document.getElementById("n-image-file").addEventListener("change", handleImageFileChange);
});

function renderNewsTable() {
  const sorted = [...NEWS].sort((a, b) => (a.date < b.date ? 1 : -1));
  const rowsHtml = sorted.map((n, i) => rowTemplate(n, i + 1)).join("");

  if (newsTable) {
    newsTable.clear();
    newsTable.rows.add($(rowsHtml).filter("tr")).draw();
  } else {
    document.getElementById("news-tbody").innerHTML = rowsHtml;
    newsTable = $("#newsTable").DataTable({
      order: [],
      pageLength: 10,
      lengthChange: false,
      columnDefs: [{ orderable: false, targets: [0, 1, 5] }],
      language: { search: "", searchPlaceholder: "Search news..." },
    });
  }
}

function adminImageSrc(path) {
  if (!path) return "";
  return path.startsWith("data:") || path.startsWith("http") ? path : "../" + path;
}

function rowTemplate(n, num) {
  const thumb = n.image
    ? `<img src="${adminImageSrc(n.image)}" class="news-thumb" alt="" />`
    : `<div class="news-thumb bg-light"></div>`;
  return `
  <tr data-id="${n.id}">
    <td class="text-muted">${num}</td>
    <td>${thumb}</td>
    <td class="text-nowrap">${formatDate(n.date)}</td>
    <td class="text-nowrap"><strong>${escapeHtml(n.title)}</strong></td>
    <td class="text-muted small text-nowrap">${escapeHtml(truncate(n.caption, 80))}</td>
    <td class="text-nowrap">
      <button class="btn btn-sm btn-outline-secondary" onclick="openEditNewsModal('${n.id}')">Edit</button>
      <button class="btn btn-sm btn-outline-danger" onclick="handleDeleteNews('${n.id}')">Delete</button>
    </td>
  </tr>`;
}

function handleImageFileChange(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    document.getElementById("n-image-data").value = reader.result;
    const preview = document.getElementById("n-image-preview");
    preview.src = reader.result;
    preview.classList.remove("d-none");
  };
  reader.readAsDataURL(file);
}

function openCreateNewsModal() {
  document.getElementById("news-form").reset();
  document.getElementById("n-id").value = "";
  document.getElementById("n-image-data").value = "";
  document.getElementById("n-image-preview").classList.add("d-none");
  document.getElementById("newsModalTitle").textContent = "Add News Post";
  document.getElementById("news-form-submit").textContent = "Publish";
}

function openEditNewsModal(id) {
  const item = NEWS.find((n) => n.id === id);
  if (!item) return;
  document.getElementById("n-id").value = item.id;
  document.getElementById("n-date").value = item.date;
  document.getElementById("n-image-data").value = item.image || "";
  document.getElementById("n-image-file").value = "";
  const preview = document.getElementById("n-image-preview");
  if (item.image) {
    preview.src = adminImageSrc(item.image);
    preview.classList.remove("d-none");
  } else {
    preview.classList.add("d-none");
  }
  document.getElementById("n-title").value = item.title;
  document.getElementById("n-caption").value = item.caption;
  document.getElementById("newsModalTitle").textContent = "Edit News Post";
  document.getElementById("news-form-submit").textContent = "Save Changes";
  new bootstrap.Modal(document.getElementById("newsModal")).show();
}

function handleSubmitNews(e) {
  e.preventDefault();
  const id = document.getElementById("n-id").value;
  const date = document.getElementById("n-date").value;
  const image = document.getElementById("n-image-data").value;
  const title = document.getElementById("n-title").value.trim();
  const caption = document.getElementById("n-caption").value.trim();
  if (!title || !date || !caption) return;

  if (id) {
    const item = NEWS.find((n) => n.id === id);
    Object.assign(item, { date, image, title, caption });
    showToast(`Saved "${title}"`);
  } else {
    NEWS.unshift({ id: "n" + Date.now(), date, image, title, caption });
    showToast(`Published "${title}"`);
  }

  saveNews(NEWS);
  renderNewsTable();
  bootstrap.Modal.getInstance(document.getElementById("newsModal"))?.hide();
}

function handleDeleteNews(id) {
  const item = NEWS.find((n) => n.id === id);
  if (!item) return;
  if (!confirm(`Delete "${item.title}"? This can't be undone.`)) return;
  NEWS = NEWS.filter((n) => n.id !== id);
  saveNews(NEWS);
  renderNewsTable();
  showToast(`Deleted "${item.title}"`);
}

function showToast(message) {
  const toastEl = document.getElementById("toast");
  toastEl.querySelector(".msg").textContent = message;
  bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2400 }).show();
}

function truncate(str, n) {
  if (!str) return "";
  return str.length > n ? str.slice(0, n - 1) + "…" : str;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}
