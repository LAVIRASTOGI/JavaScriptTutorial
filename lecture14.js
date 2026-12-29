function toggleSidebar() {
  const s = document.getElementById("sidebar");
  const o = document.getElementById("sidebarOverlay");
  if (s && o) {
    s.classList.toggle("active");
    o.classList.toggle("active");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const o = document.getElementById("sidebarOverlay");
  if (o) o.addEventListener("click", toggleSidebar);

  document.querySelectorAll(".sidebar-link").forEach((l) => {
    l.addEventListener("click", function (e) {
      if (this.classList.contains("disabled")) {
        e.preventDefault();
        return;
      }
      if (!this.getAttribute("href").startsWith("#")) {
        setTimeout(() => {
          const s = document.getElementById("sidebar");
          const o = document.getElementById("sidebarOverlay");
          if (s && o) {
            s.classList.remove("active");
            o.classList.remove("active");
          }
        }, 100);
      }
    });
  });

  document.querySelectorAll("pre code").forEach((code) => {
    code.addEventListener("click", function () {
      const t = document.createElement("textarea");
      t.value = this.textContent;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      document.body.removeChild(t);
      const orig = this.textContent;
      this.textContent = "Copied! ✅";
      setTimeout(() => (this.textContent = orig), 800);
    });
    code.style.cursor = "pointer";
    code.title = "Click to copy";
  });

  // Demo event handlers
  const demoArea = document.getElementById("eventDemoArea");
  if (demoArea) {
    // Bubbling demo
    demoArea.addEventListener("click", (e) => {
      const target = e.target.closest(".demo-item");
      if (target) {
        target.style.backgroundColor = getRandomColor();
      }
    });

    // Event delegation demo
    const addItemBtn = document.getElementById("addDemoItem");
    if (addItemBtn) {
      addItemBtn.onclick = () => {
        const item = document.createElement("div");
        item.className = "demo-item";
        item.textContent = `Item ${demoArea.children.length + 1}`;
        demoArea.appendChild(item);
      };
    }

    // Debounce demo
    const searchInput = document.getElementById("demoSearch");
    if (searchInput) {
      searchInput.addEventListener(
        "input",
        debounce((e) => {
          console.log("Searching for:", e.target.value);
        }, 300)
      );
    }
  }
});

// Utility functions for demos
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function debounce(fn, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}
