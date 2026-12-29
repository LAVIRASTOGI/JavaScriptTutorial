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
});

// Demo code for the lecture
const normalObj = {
  name: "Normal Function Demo",
  regularMethod: function () {
    console.log("Regular method this:", this.name);
  },
  arrowMethod: () => {
    console.log("Arrow method this:", this?.name);
  },
};

const button = document.createElement("button");
button.textContent = "Run Demo";
button.onclick = () => {
  normalObj.regularMethod(); // works
  normalObj.arrowMethod(); // undefined
};
