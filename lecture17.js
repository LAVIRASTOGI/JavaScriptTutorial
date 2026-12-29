const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const menuButton = document.querySelector(".sidebar-toggle");
const closeButton = document.querySelector(".close-sidebar");
const mobileLayout = window.matchMedia("(max-width: 768px)");

function setSidebarOpen(open) {
  const show = open && mobileLayout.matches;
  sidebar.classList.toggle("active", show);
  sidebarOverlay.classList.toggle("active", show);
  sidebar.inert = mobileLayout.matches && !show;
  menuButton.setAttribute("aria-expanded", String(show));
  if (show) closeButton.focus();
}

function closeSidebar() {
  setSidebarOpen(false);
  menuButton.focus();
}

menuButton.addEventListener("click", () => setSidebarOpen(true));
closeButton.addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);
mobileLayout.addEventListener("change", () => setSidebarOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sidebar.classList.contains("active")) closeSidebar();
});
setSidebarOpen(false);

document.querySelectorAll("pre code").forEach((code) => {
  const pre = code.parentElement;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "async-copy";
  button.textContent = "Copy code";
  pre.before(button);
  let resetTimer;

  button.addEventListener("click", async () => {
    clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = "Code selected";
      }
    }
    resetTimer = setTimeout(() => { button.textContent = "Copy code"; }, 1500);
  });
});

const runButton = document.getElementById("run-async-order");
const output = document.getElementById("async-order-output");
document.getElementById("async-order-demo").hidden = false;

runButton.addEventListener("click", () => {
  const lines = [];
  function log(message) {
    lines.push(message);
    output.textContent = lines.join("\n");
  }

  runButton.disabled = true;
  log("Start");
  setTimeout(() => {
    log("Timer");
    runButton.disabled = false;
  }, 0);
  Promise.resolve().then(() => log("Promise handler"));
  log("End");
});
