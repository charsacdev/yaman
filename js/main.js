/* Can Yaman Foundation — shared public-page behavior (Bootstrap-based pages) */

document.addEventListener("DOMContentLoaded", () => {
  injectIcons();
  renderProjects();
  renderNews();
  animateStats();
  setupScrollReveal();
});

function setupScrollReveal() {
  const items = document.querySelectorAll(".reveal-slide");
  if (!items.length || !("IntersectionObserver" in window)) return;

  items.forEach((el) => el.classList.add("reveal-pending"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-pending");
          entry.target.classList.add("reveal-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => observer.observe(el));

  // Safety net: force-reveal everything after 2.5s regardless, so a missed
  // intersection (or a tool that screenshots without scrolling) never
  // leaves content stuck invisible.
  setTimeout(() => {
    document.querySelectorAll(".reveal-pending").forEach((el) => {
      el.classList.remove("reveal-pending");
      el.classList.add("reveal-in");
    });
  }, 2500);
}

function injectIcons() {
  document.querySelectorAll(".star-icon").forEach((el) => (el.innerHTML = ICONS.star));
}

function bannerClassFor(pillar) {
  if (pillar === "disaster") return "disaster";
  if (pillar === "community") return "community";
  return "";
}

function renderProjects(filterPillar) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  let projects = loadProjects();

  if (filterPillar) {
    projects = projects.filter((p) => p.pillar === filterPillar);
  } else if (filterPillar === undefined) {
    projects = projects.filter((p) => p.featured).slice(0, 3);
  }
  // filterPillar === null -> show all projects, unfiltered

  if (!projects.length) {
    grid.innerHTML = `<div class="col-12 text-center text-muted py-5">No projects in this category yet.</div>`;
    return;
  }

  grid.innerHTML = projects
    .map((p) => {
      const color = bannerClassFor(p.pillar);
      const pct = percentFunded(p.raised, p.target);
      const pillarLabel = PILLARS[p.pillar] ? PILLARS[p.pillar].label : p.pillar;
      const iconName = PILLARS[p.pillar] ? PILLARS[p.pillar].icon : "heart";
      const mediaContent = p.image
        ? `<div class="p-media-bg" style="background-image:url('${p.image}')" role="img" aria-label="${escapeHtml(p.title)}"></div>`
        : `<span class="icon">${ICONS[iconName]}</span>`;
      return `
      <div class="col-md-6 col-lg-4">
        <div class="project-editorial">
          <div class="p-media${p.image ? " has-photo" : ""}">
            ${mediaContent}
            <span class="p-tag">${pillarLabel}</span>
          </div>
          <div class="p-body">
            <h3>${escapeHtml(p.title)}</h3>
            <p class="desc">${escapeHtml(p.description)}</p>
            <div class="progress-track"><div class="progress-fill ${color}" style="width:${pct}%"></div></div>
            <div class="progress-meta">
              <span><strong>${formatCurrency(p.raised)}</strong> raised</span>
              <span>${pct}% of ${formatCurrency(p.target)}</span>
            </div>
            <a href="donate.html?project=${p.id}" class="btn btn-accent btn-sm w-100">Donate to this project</a>
          </div>
        </div>
      </div>`;
    })
    .join("");
}

function renderNews() {
  const grid = document.getElementById("news-grid");
  if (!grid) return;
  const limit = Number(grid.dataset.limit) || 0;
  let items = [...loadNews()].sort((a, b) => (a.date < b.date ? 1 : -1));
  if (limit) items = items.slice(0, limit);

  if (!items.length) {
    grid.innerHTML = `<div class="col-12 text-center text-muted py-5">No news posts yet.</div>`;
    return;
  }

  grid.innerHTML = items
    .map((n) => {
      const media = n.image ? `<img src="${n.image}" alt="News thumbnail" />` : "";
      return `
      <div class="col-md-6 col-lg-4">
        <div class="news-card">
          <div class="n-media${n.image ? " has-photo" : ""}">${media}</div>
          <div class="n-body">
            <div class="n-date">${formatDate(n.date)}</div>
            <h3>${escapeHtml(n.title)}</h3>
            <p>${escapeHtml(n.caption)}</p>
          </div>
        </div>
      </div>`;
    })
    .join("");
}

function animateStats() {
  const projects = loadProjects();
  const totalRaised = projects.reduce((sum, p) => sum + Number(p.raised || 0), 0);
  countUp(document.getElementById("stat-total-raised"), totalRaised, (v) => formatCurrency(v));
  countUp(document.getElementById("stat-raised-mini"), totalRaised, (v) => formatCurrency(v));
}

function countUp(el, target, formatter, duration = 1200) {
  if (!el) return;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = formatter(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function selectAmount(el) {
  el.parentElement.parentElement.querySelectorAll(".amount-option").forEach((o) => o.classList.remove("active"));
  el.classList.add("active");
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}
