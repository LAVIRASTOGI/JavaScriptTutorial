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

  const sidebarLinks = document.querySelectorAll(".sidebar-link");
  sidebarLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      if (this.classList.contains("disabled")) {
        e.preventDefault();
        return;
      }
      if (!this.getAttribute("href").startsWith("#")) {
        setTimeout(() => {
          const sidebar = document.getElementById("sidebar");
          const overlay = document.getElementById("sidebarOverlay");
          if (sidebar && overlay) {
            sidebar.classList.remove("active");
            overlay.classList.remove("active");
          }
        }, 100);
      }
    });
  });

  // Copy-to-clipboard for code
  document.querySelectorAll("pre code").forEach((code) => {
    code.addEventListener("click", function () {
      const textarea = document.createElement("textarea");
      textarea.value = this.textContent;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      const original = this.textContent;
      this.textContent = "Copied! ✅";
      setTimeout(() => (this.textContent = original), 800);
    });
    code.style.cursor = "pointer";
    code.title = "Click to copy";
  });
});

console.log("Lecture 9: Arrays");
