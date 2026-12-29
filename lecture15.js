function toggleSidebar() {
  const s = document.getElementById("sidebar");
  const o = document.getElementById("sidebarOverlay");
  if (s && o) {
    s.classList.toggle("active");
    o.classList.toggle("active");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("sidebarOverlay");
  if (overlay) overlay.addEventListener("click", toggleSidebar);

  document.querySelectorAll(".sidebar-link").forEach((link) => {
    link.addEventListener("click", function (e) {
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

  // Playground: Interactive List Builder
  const input = document.getElementById("play-input");
  const addBtn = document.getElementById("play-add");
  const clearBtn = document.getElementById("play-clear");
  const list = document.getElementById("play-list");

  function addItem(text) {
    if (!text) return;
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  }

  if (addBtn) {
    addBtn.addEventListener("click", () => {
      addItem(input.value.trim());
      input.value = "";
      input.focus();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      list.replaceChildren();
    });
  }

  if (list) {
    list.addEventListener("click", (e) => {
      const item = e.target.closest("li");
      if (!item || !list.contains(item)) return;
      item.classList.toggle("active");
    });
  }

  // Template & Fragment demo
  const tplBtn = document.getElementById("tpl-generate");
  const tpl = document.getElementById("card-template");
  const tplList = document.getElementById("tpl-list");

  if (tplBtn && tpl && tplList) {
    tplBtn.addEventListener("click", () => {
      const frag = document.createDocumentFragment();
      for (let i = 1; i <= 100; i++) {
        const clone = tpl.content.firstElementChild.cloneNode(true);
        clone.querySelector(".title").textContent = `Item ${i}`;
        frag.appendChild(clone);
      }
      tplList.appendChild(frag);
    });
  }

  // Dimensions demo
  const box = document.getElementById("dim-box");
  const out = document.getElementById("dim-output");
  const measureBtn = document.getElementById("dim-measure");
  const scrollBtn = document.getElementById("dim-scroll");

  function measure() {
    if (!box || !out) return;
    const rect = box.getBoundingClientRect();
    const lines = [
      `client: ${box.clientWidth} x ${box.clientHeight}`,
      `offset:  ${box.offsetWidth} x ${box.offsetHeight}`,
      `scroll:  ${box.scrollWidth} x ${box.scrollHeight}`,
      `scroll pos: top=${box.scrollTop}, left=${box.scrollLeft}`,
      `viewport: ${window.innerWidth} x ${window.innerHeight}`,
      `rect: top=${Math.round(rect.top)}, left=${Math.round(
        rect.left
      )}, width=${Math.round(rect.width)}, height=${Math.round(rect.height)}`,
      `page scroll: x=${window.pageXOffset}, y=${window.pageYOffset}`,
    ];
    out.textContent = lines.join("\n");
  }

  if (measureBtn) measureBtn.addEventListener("click", measure);
  if (scrollBtn && box)
    scrollBtn.addEventListener("click", () => {
      box.scrollTo({ top: box.scrollTop + 40, behavior: "smooth" });
      setTimeout(measure, 350);
    });
  // Auto-initialize on load for quick feedback
  measure();
});
