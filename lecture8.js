// Sidebar functionality
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  if (sidebar && overlay) {
    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
  }
}

// Close sidebar when clicking on overlay
document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("sidebarOverlay");
  if (overlay) {
    overlay.addEventListener("click", toggleSidebar);
  }
});

// Handle sidebar link clicks
document.addEventListener("DOMContentLoaded", function () {
  const sidebarLinks = document.querySelectorAll(".sidebar-link");

  sidebarLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      // Don't close sidebar for disabled links
      if (this.classList.contains("disabled")) {
        e.preventDefault();
        return;
      }

      // Close sidebar when navigating (except for home link)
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
});

// Smooth scrolling for anchor links
document.addEventListener("DOMContentLoaded", function () {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;
      e.preventDefault();

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});

// Interactive: copy-to-clipboard for code blocks
document.addEventListener("DOMContentLoaded", function () {
  const codeBlocks = document.querySelectorAll("pre code");

  codeBlocks.forEach((code) => {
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

// Console demo examples (safe, non-blocking)
console.log("Lecture 8: Loops demo");

// for loop example
for (let i = 0; i < 3; i++) {
  console.log("for:", i);
}

// while loop example
let w = 2;
while (w >= 0) {
  console.log("while:", w);
  w--;
}

// do...while example
let d = 0;
do {
  console.log("do...while:", d);
  d++;
} while (d < 2);
