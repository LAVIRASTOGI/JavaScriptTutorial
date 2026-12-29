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
function closeSidebar() { setSidebarOpen(false); menuButton.focus(); }
menuButton.addEventListener("click", () => setSidebarOpen(true));
closeButton.addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);
mobileLayout.addEventListener("change", () => setSidebarOpen(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && sidebar.classList.contains("active")) closeSidebar();
});
setSidebarOpen(false);
document.querySelectorAll("pre code").forEach(code => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "async-copy";
  button.textContent = "Copy code";
  code.parentElement.before(button);
  let resetTimer;
  button.addEventListener("click", async () => {
    clearTimeout(resetTimer);
    try { await navigator.clipboard.writeText(code.textContent); button.textContent = "Copied"; }
    catch {
      const selection = window.getSelection();
      if (selection) { const range = document.createRange(); range.selectNodeContents(code); selection.removeAllRanges(); selection.addRange(range); button.textContent = "Code selected"; }
    }
    resetTimer = setTimeout(() => { button.textContent = "Copy code"; }, 1500);
  });
});
const runButton = document.getElementById("run-async-order");
const output = document.getElementById("async-order-output");
document.getElementById("async-order-demo").hidden = false;
runButton.addEventListener("click", () => {
  const lines = [];
  function log(message) { lines.push(message); output.textContent = lines.join("\n"); }
  runButton.disabled = true;
  log("Start");
  setTimeout(() => { log("Timer"); runButton.disabled = false; }, 0);
  Promise.resolve().then(() => log("Promise handler"));
  log("End");
});

// Additional event loop simulator (independent of existing demo).
{
 const steps = [["Global execution begins.", ["Global execution"], [], [], [], []], ["First console.log executes.", ["console.log(\"Start\")", "Global execution"], [], [], [], ["Start"]], ["Browser registers the timer.", ["Global execution"], ["Timer (0 ms)"], [], [], ["Start"]], ["The fulfilled promise queues its handler.", ["Global execution"], ["Timer (0 ms)"], ["Promise handler"], [], ["Start"]], ["End executes. Timer is illustrated as ready.", ["console.log(\"End\")", "Global execution"], [], ["Promise handler"], ["Timer callback"], ["Start", "End"]], ["Global code finishes. Microtask checkpoint begins.", [], [], ["Promise handler"], ["Timer callback"], ["Start", "End"]], ["Promise handler executes.", ["Promise handler"], [], [], ["Timer callback"], ["Start", "End", "Promise"]], ["Microtasks are empty; timer task executes.", ["Timer callback"], [], [], [], ["Start", "End", "Promise", "Timeout"]], ["All work is complete.", [], [], [], [], ["Start", "End", "Promise", "Timeout"]]];
 const simulator = document.getElementById("el-simulator");
 if (simulator) {
   let index = 0;
   const get = id => document.getElementById("el-" + id);
   function render() {
     const [description, ...areas] = steps[index];
     get("step").textContent = `Step ${index + 1} of ${steps.length}`;
     get("description").textContent = description;
     ["stack", "web", "micro", "task"].forEach((key, i) => {
       const panel = get(key);
       panel.replaceChildren();
       if (!areas[i].length) panel.textContent = "Empty";
       areas[i].forEach(value => {
         const item = document.createElement("div");
         item.className = "el-item";
         item.textContent = value;
         panel.append(item);
       });
     });
     get("console").textContent = areas[4].join("\n") || "Waiting for execution...";
     get("prev").disabled = index === 0;
     get("next").disabled = index === steps.length - 1;
   }
   get("prev").addEventListener("click", () => { if (index > 0) index--; render(); });
   get("next").addEventListener("click", () => { if (index < steps.length - 1) index++; render(); });
   get("reset").addEventListener("click", () => { index = 0; render(); });
   render();
 }
}

// Conceptual path demonstrations; no external request is made.
{
 const paths = {
 timer: ["Register timer on call stack", "Browser timer waits", "Timer task becomes eligible", "Microtask checkpoint completes", "Timer callback runs"],
 promise: ["Promise already fulfilled", "Register .then() reaction", "Reaction enters microtask queue", "Current synchronous code finishes", "Microtask runs"],
 fetch: ["Start browser network request", "Browser processes response (simulated)", "Fetch promise fulfills", "Registered reaction enters microtask queue", "Microtask checkpoint runs reaction"]
 };
 const out = document.getElementById("el-path-output");
 document.querySelectorAll("[data-el-path]").forEach(button => {
   button.addEventListener("click", () => {
     out.textContent = paths[button.dataset.elPath].map((step, i) => `${i + 1}. ${step}`).join("\n");
   });
 });
}
