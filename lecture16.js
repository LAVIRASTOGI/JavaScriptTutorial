/* Lecture 16 | Tech Dev Guru
   All demos are local, dependency-free and run in the browser. */
"use strict";

const $ = (id) => document.getElementById(id);
const make = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
};

// Theme
const root = document.documentElement;
const themeToggle = $("theme-toggle");
themeToggle.addEventListener("click", () => {
  const enableDark = root.dataset.theme !== "dark";
  root.dataset.theme = enableDark ? "dark" : "light";
  themeToggle.textContent = enableDark ? "Light mode" : "Dark mode";
});

// Course sidebar
const sidebar = $("sidebar");
const sidebarToggle = $("sidebar-toggle");
const closeSidebar = $("close-sidebar");
const sidebarOverlay = $("sidebarOverlay");
const mobileSidebar = window.matchMedia("(max-width: 768px)");
const pageHeader = document.querySelector(".topbar");
const mainContent = document.querySelector("main");
const sidebarLinks = Array.from(sidebar.querySelectorAll(".sidebar-link"));
const lastSidebarLink = sidebarLinks.at(-1);

function setSidebarOpen(open) {
  const isMobile = mobileSidebar.matches;
  const isOpen = isMobile && open;
  const restoreFocus = isMobile && (!sidebarOverlay.hidden || sidebar.contains(document.activeElement));

  sidebar.classList.toggle("active", isOpen);
  document.body.classList.toggle("sidebar-open", isOpen);
  sidebarToggle.setAttribute("aria-expanded", String(isOpen));
  sidebarOverlay.hidden = !isOpen;
  sidebar.inert = isMobile && !isOpen;
  pageHeader.inert = isOpen;
  mainContent.inert = isOpen;

  if (isOpen) {
    sidebar.setAttribute("role", "dialog");
    sidebar.setAttribute("aria-modal", "true");
    closeSidebar.focus();
  } else {
    sidebar.removeAttribute("role");
    sidebar.removeAttribute("aria-modal");
    if (restoreFocus) sidebarToggle.focus();
  }
}

sidebarToggle.addEventListener("click", () => setSidebarOpen(true));
closeSidebar.addEventListener("click", () => setSidebarOpen(false));
sidebarOverlay.addEventListener("click", () => setSidebarOpen(false));
mobileSidebar.addEventListener("change", () => setSidebarOpen(false));
sidebar.addEventListener("click", (event) => {
  if (!sidebarOverlay.hidden && event.target.closest(".sidebar-link")) setSidebarOpen(false);
});
sidebar.addEventListener("keydown", (event) => {
  if (sidebarOverlay.hidden) return;

  if (event.key === "Escape") {
    event.preventDefault();
    setSidebarOpen(false);
  }
  if (event.key === "Tab") {
    const first = document.activeElement === closeSidebar;
    const last = document.activeElement === lastSidebarLink;
    if (event.shiftKey && first) {
      event.preventDefault();
      lastSidebarLink.focus();
    }
    if (!event.shiftKey && last) {
      event.preventDefault();
      closeSidebar.focus();
    }
  }
});
setSidebarOpen(false);

// Reading progress
const progressFill = $("progress-fill");

function updateLectureProgress() {
  const scrollRange = root.scrollHeight - window.innerHeight;
  const scrollTop = Math.min(scrollRange, Math.max(0, window.scrollY));
  const percent = scrollRange > 0 ? Math.round((scrollTop / scrollRange) * 100) : 100;
  $("read-progress").textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  progressFill.parentElement.setAttribute("aria-valuenow", String(percent));
}

window.addEventListener("scroll", updateLectureProgress, { passive: true });
window.addEventListener("resize", updateLectureProgress);
document.addEventListener("toggle", updateLectureProgress, true);

// Interactive engine pipeline
const engineStages = [
  { title: "Source code", description: "The engine receives JavaScript source text. Before evaluation, it must understand the program's structure.", code: "var a = 10;\nvar b = 20;\nvar result = a + b;" },
  { title: "Lexer and parser", description: "The scanner recognizes tokens. The parser checks the grammar and constructs an AST. A syntax error stops evaluation of invalid source.", code: "VariableDeclaration\n  VariableDeclarator\n    Identifier: result\n    BinaryExpression: +\n      Identifier: a\n      Identifier: b" },
  { title: "Interpreter — Ignition", description: "V8 can generate bytecode and execute it. This listing uses illustrative pseudo-bytecode; actual V8 bytecode is more detailed and version-dependent.", code: "LOAD a\nLOAD b\nADD\nSTORE result" },
  { title: "Execution and optional JIT optimization", description: "The engine evaluates instructions and may compile eligible code into optimized machine instructions. Runtime feedback informs optimization decisions.", code: "result = 30;\n// A hot function may be optimized.\n// Not every piece of code is JIT compiled." }
];
function renderEngine(index) {
  const stage = engineStages[index];
  $("engine-stage-title").textContent = stage.title;
  $("engine-stage-text").textContent = stage.description;
  $("engine-stage-code").textContent = stage.code;
  document.querySelectorAll("[data-engine-step]").forEach((button, i) => {
    button.classList.toggle("active", i === index);
    button.setAttribute("aria-pressed", String(i === index));
  });
}
document.querySelectorAll("[data-engine-step]").forEach(button => {
  button.addEventListener("click", () => renderEngine(Number(button.dataset.engineStep)));
});
renderEngine(0);

// Reachability and garbage collection demonstration
let gcRemoved = false;
$("gc-toggle").addEventListener("click", () => {
  gcRemoved = !gcRemoved;
  $("gc-ref").textContent = gcRemoved ? "user = null" : "user";
  $("gc-arrow").textContent = gcRemoved ? "×" : "↓";
  $("gc-line").textContent = gcRemoved ? "user = null;" : "";
  $("gc-object").classList.toggle("unreachable", gcRemoved);
  $("gc-status").textContent = gcRemoved
    ? "No remaining references in this example. Object is eligible for garbage collection."
    : "Object is reachable.";
  $("gc-toggle").textContent = gcRemoved ? "Restore reference (reset demo)" : "Set user = null";
});

// Execution context step-by-step simulator
const codeLines = [
  "var a = 41;",
  "",
  "function myFunction(a) {",
  "  var sum = a + 1;",
  "  return sum;",
  "}",
  "",
  "var rr = myFunction(a);",
  "console.log(rr);",
  'console.log("Hello World");'
];
const globalBindings = (a, rr) => [
  ["a", a], ["myFunction", "ƒ(a)"], ["rr", rr]
];
const stages = [
  { title:"Global creation phase", phase:"Creation", line:null, description:"Before evaluating statements, the engine prepares global bindings. a and rr are initialized with undefined. myFunction is initialized with its function object.", global:globalBindings("undefined","undefined"), local:[], stack:["Global execution context"], output:[] },
  { title:"Assign the global value", phase:"Execution", line:1, description:"The first statement executes. The global binding a becomes 41. The function declaration requires no new invocation at this point.", global:globalBindings("41","undefined"), local:[], stack:["Global execution context"], output:[] },
  { title:"Invoke myFunction(a)", phase:"Function creation", line:8, description:"The caller reads its global a and passes 41 into the new function context. The local parameter a shadows the global a inside the function. Local var sum starts as undefined.", global:globalBindings("41","undefined"), local:[["a","41"],["sum","undefined"]], stack:["myFunction(a)","Global execution context"], output:[] },
  { title:"Calculate sum", phase:"Function execution", line:4, description:"Inside the function, a + 1 uses the local a to calculate 42. The local binding sum receives 42. The global rr is still undefined.", global:globalBindings("41","undefined"), local:[["a","41"],["sum","42"]], stack:["myFunction(a)","Global execution context"], output:[] },
  { title:"Return to the caller", phase:"Return", line:5, description:"return sum returns 42. The function's execution context leaves the active call stack. The caller resumes and assigns the result to global rr.", global:globalBindings("41","42"), local:[], stack:["Global execution context"], output:[] },
  { title:"Print the returned result", phase:"Execution", line:9, description:"console.log(rr) evaluates rr and prints 42. The host console method call is omitted from this simplified application-level call stack.", global:globalBindings("41","42"), local:[], stack:["Global execution context"], output:["42"] },
  { title:"Print Hello World", phase:"Execution", line:10, description:"The final console.log statement prints Hello World. The global context is still active while the statement runs.", global:globalBindings("41","42"), local:[], stack:["Global execution context"], output:["42","Hello World"] },
  { title:"Script completed", phase:"Complete", line:null, description:"The script's evaluation is complete. The application-level call stack shown here is empty; global bindings may remain available in the environment.", global:globalBindings("41","42"), local:[], stack:[], output:["42","Hello World"] }
];

const codeNodes = codeLines.map((line, i) => {
  const row = make("div", undefined, "code-line");
  row.append(make("span", String(i+1), "line-number"), make("span", line || " "));
  $("code-lines").append(row);
  return row;
});
let currentStep = 0;
let timer = null;
function renderBindings(id, bindings) {
  const container = $(id);
  container.replaceChildren();
  if (!bindings.length) {
    container.append(make("dt", "Local context"), make("dd", "Inactive"));
    return;
  }
  bindings.forEach(([name,value]) => {
    container.append(make("dt",name), make("dd",value));
  });
}
function renderStep() {
  const stage = stages[currentStep];
  $("step-count").textContent = "STEP " + (currentStep+1) + " OF " + stages.length;
  $("step-title").textContent = stage.title;
  $("step-phase").textContent = stage.phase;
  $("step-description").textContent = stage.description;
  $("step-progress").style.width = ((currentStep + 1) / stages.length * 100) + "%";
  codeNodes.forEach((node, index) => {
    const currentLine = stage.line === index + 1;
    node.classList.toggle("current", currentLine);
    if (currentLine) node.setAttribute("aria-current", "location");
    else node.removeAttribute("aria-current");
  });
  renderBindings("global-memory",stage.global);
  renderBindings("local-memory",stage.local);
  const stack = $("call-stack");
  stack.replaceChildren();
  if (!stage.stack.length) stack.append(make("div","Empty — script completed","muted"));
  else stage.stack.forEach((label,index) =>
    stack.append(make("div",label,"stack-frame" + (stage.stack.length > 1 && index === 0 ? " function" : "")))
  );
  $("console-output").textContent = stage.output.length ? stage.output.join("\n") : "No output yet";
  $("previous").disabled = currentStep === 0;
  $("next").disabled = currentStep === stages.length - 1;
  if (currentStep === stages.length - 1) stopAuto();
}
function stopAuto() {
  if (timer !== null) clearInterval(timer);
  timer = null;
  $("autoplay").textContent = "Auto play";
}
function moveStep(delta) {
  currentStep = Math.max(0,Math.min(stages.length - 1,currentStep+delta));
  renderStep();
}
$("previous").addEventListener("click",() => { stopAuto(); moveStep(-1); });
$("next").addEventListener("click",() => { stopAuto(); moveStep(1); });
$("reset").addEventListener("click",() => { stopAuto(); currentStep = 0; renderStep(); });
$("autoplay").addEventListener("click",() => {
  if (timer !== null) { stopAuto(); return; }
  if (currentStep === stages.length - 1) { currentStep = 0; renderStep(); }
  $("autoplay").textContent = "Pause";
  timer = setInterval(() => moveStep(1), 2200);
});
renderStep();

// Actual event loop example: synchronous code, a promise microtask and timer task
$("run-async").addEventListener("click",() => {
  const output = $("async-output");
  const button = $("run-async");
  output.textContent = "";
  button.disabled = true;
  const print = message => { output.textContent += (output.textContent ? "\n" : "") + message; };
  print("Start");
  setTimeout(() => { print("Timer"); button.disabled = false; }, 0);
  Promise.resolve().then(() => print("Promise"));
  print("End");
});

// Copy code for the separate browser debugging exercise
$("copy-debug").addEventListener("click", async () => {
  const code = $("debug-code");
  const status = $("copy-status");
  try {
    await navigator.clipboard.writeText(code.textContent);
    status.textContent = " Copied!";
  } catch {
    const selection = window.getSelection();
    if (!selection) {
      status.textContent = " Select the example to copy it.";
      return;
    }
    const range = document.createRange();
    range.selectNodeContents(code);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = " Code selected. Press Ctrl+C or Cmd+C.";
  }
});

// Interview quiz
const questions = [
  { question:"What does the JavaScript engine do?", options:["Only handles HTTP requests","Parses, compiles and executes JavaScript","Only updates the DOM"], correct:1, why:"The engine processes and executes JavaScript; host APIs handle many additional runtime tasks." },
  { question:"What does AST stand for?", options:["Abstract Syntax Tree","Automatic Stack Thread","Async Source Token"], correct:0, why:"The Abstract Syntax Tree represents a program's syntactic structure." },
  { question:"What is the initial value of a var binding before the initializer runs?", options:["null","undefined","ReferenceError"], correct:1, why:"A var binding is initialized to undefined during declaration instantiation." },
  { question:"When myFunction(a) is called, what happens?", options:["The global context is deleted","Nothing changes in the call stack","A function execution context becomes active"], correct:2, why:"The function gets its own execution context, which is managed through the call stack." },
  { question:"What does the lecture's myFunction(41) return?", options:["41","42","undefined"], correct:1, why:"Inside the function, sum is initialized to 41 + 1 and returned." },
  { question:"Which principle does the call stack follow?", options:["FIFO","Random access","LIFO"], correct:2, why:"The last active frame pushed is the first one popped." },
  { question:"What happens when accessing let before it is initialized?", options:["ReferenceError","undefined","null"], correct:0, why:"The binding is uninitialized during its temporal dead zone." },
  { question:"Which executes first in our browser event-loop example: promise reaction or timer callback?", options:["Timer callback","Promise reaction","Both simultaneously"], correct:1, why:"After the synchronous code, a microtask checkpoint runs the promise reaction before the timer task." }
];
function renderQuiz() {
  const container = $("quiz-container");
  container.replaceChildren();
  questions.forEach((q,i) => {
    const fieldset = make("fieldset",undefined,"quiz-question");
    const legend = make("legend",(i+1) + ". " + q.question);
    fieldset.append(legend);
    q.options.forEach((option,j) => {
      const label = make("label",undefined,"quiz-option");
      const radio = make("input");
      radio.type = "radio"; radio.name = "q" + i; radio.value = String(j);
      label.append(radio,make("span",option));
      fieldset.append(label);
    });
    fieldset.append(make("p","","feedback"));
    container.append(fieldset);
  });
  $("quiz-score").textContent = "";
}
$("check-quiz").addEventListener("click",() => {
  let score = 0;
  document.querySelectorAll(".quiz-question").forEach((fieldset,index) => {
    const q = questions[index];
    const selected = fieldset.querySelector("input:checked");
    const answer = selected ? Number(selected.value) : -1;
    if (answer === q.correct) score++;
    fieldset.querySelectorAll(".quiz-option").forEach((label,j) => {
      label.classList.toggle("correct", j === q.correct);
      label.classList.toggle("incorrect", j === answer && answer !== q.correct);
    });
    fieldset.querySelector(".feedback").textContent = (answer === -1 ? "Not answered. " : answer === q.correct ? "Correct! " : "Not quite. ") + q.why;
  });
  $("quiz-score").textContent = score + " / " + questions.length + " correct";
});
$("reset-quiz").addEventListener("click",renderQuiz);
renderQuiz();
updateLectureProgress();
