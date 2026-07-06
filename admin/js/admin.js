/* Can Yaman Foundation — admin dashboard (Bootstrap + DataTables) */

requireAdminAuth();

let PROJECTS = [];
let dataTable = null;

document.addEventListener("DOMContentLoaded", () => {
  PROJECTS = loadProjects();
  renderSummary();
  renderTable();

  document.getElementById("logout-btn").addEventListener("click", logoutAdmin);
  document.getElementById("project-form").addEventListener("submit", handleSubmitProject);
});

function renderSummary() {
  const totalRaised = PROJECTS.reduce((s, p) => s + Number(p.raised || 0), 0);
  const totalTarget = PROJECTS.reduce((s, p) => s + Number(p.target || 0), 0);
  const avgPct = PROJECTS.length
    ? Math.round(PROJECTS.reduce((s, p) => s + percentFunded(p.raised, p.target), 0) / PROJECTS.length)
    : 0;

  document.getElementById("summary-raised").textContent = formatCurrency(totalRaised);
  document.getElementById("summary-target").textContent = formatCurrency(totalTarget);
  document.getElementById("summary-count").textContent = PROJECTS.length;
  document.getElementById("summary-avg").textContent = avgPct + "%";
}

function renderTable() {
  const rowsHtml = PROJECTS.map((p, i) => rowTemplate(p, i + 1)).join("");

  if (dataTable) {
    // Update rows through the DataTables API — destroy()/reinit reverts
    // the table to its very first snapshot and silently drops later rows.
    dataTable.clear();
    dataTable.rows.add($(rowsHtml).filter("tr")).draw();
  } else {
    document.getElementById("projects-tbody").innerHTML = rowsHtml;
    dataTable = $("#projectsTable").DataTable({
      order: [],
      pageLength: 10,
      lengthChange: false,
      language: { search: "", searchPlaceholder: "Search projects..." },
    });
  }
}

function rowTemplate(p, num) {
  const pct = percentFunded(p.raised, p.target);
  const pillarLabel = PILLARS[p.pillar] ? PILLARS[p.pillar].label : p.pillar;
  return `
  <tr data-id="${p.id}">
    <td class="text-muted">${num}</td>
    <td class="text-nowrap"><strong>${escapeHtml(p.title)}</strong></td>
    <td class="text-nowrap"><span class="pillar-badge ${p.pillar}">${pillarLabel}</span></td>
    <td class="text-nowrap">${formatCurrency(p.target)}</td>
    <td class="text-nowrap">${formatCurrency(p.raised)}</td>
    <td class="text-nowrap">
      <div class="mini-progress-track mb-1"><div class="mini-progress-fill ${p.pillar}" style="width:${pct}%"></div></div>
      <span class="small text-muted">${pct}%</span>
    </td>
    <td class="text-nowrap">${p.featured ? '<span class="badge text-bg-success">Yes</span>' : '<span class="badge text-bg-secondary">No</span>'}</td>
    <td class="text-nowrap">
      <button class="btn btn-sm btn-outline-secondary" onclick="openEditModal('${p.id}')">Edit</button>
      <button class="btn btn-sm btn-outline-danger" onclick="handleDeleteProject('${p.id}')">Delete</button>
    </td>
  </tr>`;
}

function openCreateModal() {
  document.getElementById("project-form").reset();
  document.getElementById("f-id").value = "";
  document.getElementById("projectModalTitle").textContent = "Add New Project";
  document.getElementById("project-form-submit").textContent = "Create Project";
  document.getElementById("f-target").value = 10000;
  document.getElementById("f-raised").value = 0;
}

function openEditModal(id) {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return;

  document.getElementById("f-id").value = project.id;
  document.getElementById("f-title").value = project.title;
  document.getElementById("f-description").value = project.description;
  document.getElementById("f-pillar").value = project.pillar;
  document.getElementById("f-featured").value = String(!!project.featured);
  document.getElementById("f-target").value = project.target;
  document.getElementById("f-raised").value = project.raised;
  document.getElementById("projectModalTitle").textContent = "Edit Project";
  document.getElementById("project-form-submit").textContent = "Save Changes";

  new bootstrap.Modal(document.getElementById("projectModal")).show();
}

function handleSubmitProject(e) {
  e.preventDefault();
  const id = document.getElementById("f-id").value;
  const title = document.getElementById("f-title").value.trim();
  const description = document.getElementById("f-description").value.trim();
  const pillar = document.getElementById("f-pillar").value;
  const featured = document.getElementById("f-featured").value === "true";
  const target = Math.max(0, Number(document.getElementById("f-target").value) || 0);
  const raised = Math.max(0, Number(document.getElementById("f-raised").value) || 0);
  if (!title) return;

  if (id) {
    const project = PROJECTS.find((p) => p.id === id);
    Object.assign(project, { title, description, pillar, featured, target, raised, updatedAt: new Date().toISOString() });
    showToast(`Saved "${title}"`);
  } else {
    PROJECTS.unshift({
      id: "p" + Date.now(),
      title, description, pillar, featured, target, raised,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    showToast(`Created "${title}"`);
  }

  saveProjects(PROJECTS);
  renderSummary();
  renderTable();
  bootstrap.Modal.getInstance(document.getElementById("projectModal"))?.hide();
}

function handleDeleteProject(id) {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return;
  if (!confirm(`Delete "${project.title}"? This can't be undone.`)) return;

  PROJECTS = PROJECTS.filter((p) => p.id !== id);
  saveProjects(PROJECTS);
  renderSummary();
  renderTable();
  showToast(`Deleted "${project.title}"`);
}

function showToast(message) {
  const toastEl = document.getElementById("toast");
  toastEl.querySelector(".msg").textContent = message;
  bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2400 }).show();
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}
