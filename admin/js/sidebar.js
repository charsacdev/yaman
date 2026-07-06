/* Shared mobile sidebar toggle for admin pages */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("sidebar-toggle");
  const sidebar = document.querySelector(".admin-sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  if (!toggle || !sidebar || !backdrop) return;

  function open() {
    sidebar.classList.add("show");
    backdrop.classList.add("show");
  }
  function close() {
    sidebar.classList.remove("show");
    backdrop.classList.remove("show");
  }

  toggle.addEventListener("click", () => {
    sidebar.classList.contains("show") ? close() : open();
  });
  backdrop.addEventListener("click", close);
  document.querySelectorAll(".admin-nav-link").forEach((link) => link.addEventListener("click", close));
});
