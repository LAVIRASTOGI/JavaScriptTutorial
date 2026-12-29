function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  if (sidebar && overlay) {
    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("sidebarOverlay");
  if (overlay) overlay.addEventListener("click", toggleSidebar);

  document.querySelectorAll(".sidebar-link").forEach((link) => {
    link.addEventListener("click", function (event) {
      const href = this.getAttribute("href") || "";
      if (!href.startsWith("#")) {
        setTimeout(() => {
          const sidebar = document.getElementById("sidebar");
          const overlayEl = document.getElementById("sidebarOverlay");
          if (sidebar && overlayEl) {
            sidebar.classList.remove("active");
            overlayEl.classList.remove("active");
          }
        }, 100);
      }
    });
  });

  document.querySelectorAll("pre code").forEach((code) => {
    code.style.cursor = "pointer";
    code.title = "Click to copy";
    code.addEventListener("click", function () {
      const textarea = document.createElement("textarea");
      textarea.value = this.textContent;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      const original = this.textContent;
      this.textContent = "Copied!";
      setTimeout(() => {
        this.textContent = original;
      }, 800);
    });
  });
});
