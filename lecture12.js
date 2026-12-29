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

console.log("Lecture 12: Functions");

const scriptScope = ["Top-level scope", 'label = "outer"'];
const functionScope = ["showLabel() scope", 'topic = "scope"'];
const blockScope = ["Block scope", 'label = "block"'];
const uninitializedDemo = [
  "demo() scope",
  "greet = function\nscore = undefined\ntopic = uninitialized",
];

const scopeScenarios = {
  scope: {
    source: `const label = "outer";
function showLabel() {
  const topic = "scope";
  {
    const label = "block";
    console.log(label + ": " + topic);
  }
  console.log(label);
}
showLabel();`,
    steps: [
      {
        line: 1,
        title: "Initialize the outer label",
        detail: "Running the declaration initializes label in the top-level scope.",
        nodes: [scriptScope],
      },
      {
        line: 3,
        title: "Enter the function",
        detail: "Calling showLabel() gives topic a function-local binding. The function can also read the scope where it was defined.",
        nodes: [functionScope, scriptScope],
      },
      {
        line: 5,
        title: "Shadow the outer name",
        detail: "The inner block introduces its own label. Inside this block, lookup finds that binding first.",
        nodes: [blockScope, functionScope, scriptScope],
      },
      {
        line: 6,
        title: "Follow the lexical scope chain",
        detail: "JavaScript finds label in the block. It looks one scope outward for topic and finds it in showLabel().",
        nodes: [blockScope, functionScope, scriptScope],
        output: ["block: scope"],
      },
      {
        line: 8,
        title: "Leave the block",
        detail: "The final read starts in the function scope. Its enclosing scope supplies the outer label.",
        nodes: [functionScope, scriptScope],
        activeNode: 1,
        output: ["block: scope", "outer"],
      },
    ],
  },
  closure: {
    source: `function makeCounter() {
  let count = 0;
  return function next() {
    count += 1;
    return count;
  };
}
const counter = makeCounter();
console.log(counter());
console.log(counter());`,
    steps: [
      {
        line: 2,
        title: "Create the local count",
        detail: "A call to makeCounter() creates a local count binding and initializes it to zero.",
        nodes: [["makeCounter() scope", "count = 0"]],
      },
      {
        line: 8,
        title: "Keep access after returning",
        detail: "makeCounter() returns next. The returned function keeps access to the scope where count was declared, even after makeCounter() finishes.",
        nodes: [["Returned function", "counter = next"], ["Retained makeCounter() scope", "count = 0"]],
        activeNode: 1,
      },
      {
        line: 9,
        title: "Call the closure once",
        detail: "Calling counter() updates the retained count binding and returns its new value.",
        nodes: [["Returned function", "counter = next"], ["Retained makeCounter() scope", "count = 1"]],
        activeNode: 1,
        output: ["1"],
      },
      {
        line: 10,
        title: "Read the same binding on the next call",
        detail: "The second call finds the same count binding. It starts at one and increases to two.",
        nodes: [["Returned function", "counter = next"], ["Retained makeCounter() scope", "count = 2"]],
        activeNode: 1,
        output: ["1", "2"],
      },
    ],
  },
  hoisting: {
    source: `function demo() {
  console.log(greet());
  console.log(score);
  try {
    console.log(topic);
  } catch (error) {
    console.log(error.name);
  }
  var score = 10;
  let topic = "scope";
  console.log(score + " " + topic);
  function greet() {
    return "Hello";
  }
}
demo();`,
    steps: [
      {
        line: 1,
        title: "Prepare declarations on entry",
        detail: "Before the body runs, greet is initialized with a function, score with undefined, and topic is present but uninitialized.",
        nodes: [uninitializedDemo],
      },
      {
        line: 2,
        title: "Call the function declaration",
        detail: "The greet binding already holds a callable function when this first statement runs.",
        nodes: [uninitializedDemo],
        output: ["Hello"],
      },
      {
        line: 3,
        title: "Read var before assignment",
        detail: "The score binding starts with undefined. Its initializer runs later.",
        nodes: [uninitializedDemo],
        output: ["Hello", "undefined"],
      },
      {
        line: 7,
        title: "Catch a temporal dead zone error",
        detail: "Reading topic before its declaration runs throws a ReferenceError. The catch block logs the error's name so the example can continue.",
        nodes: [["Catch block", 'error.name = "ReferenceError"'], uninitializedDemo],
        output: ["Hello", "undefined", "ReferenceError"],
      },
      {
        line: 9,
        title: "Assign the var initializer",
        detail: "The initializer sets score to ten. The topic binding is still in its temporal dead zone.",
        nodes: [["demo() scope", "greet = function\nscore = 10\ntopic = uninitialized"]],
        output: ["Hello", "undefined", "ReferenceError"],
      },
      {
        line: 10,
        title: "Initialize the let binding",
        detail: "Running the declaration initializes topic to scope and ends its temporal dead zone.",
        nodes: [["demo() scope", 'greet = function\nscore = 10\ntopic = "scope"']],
        output: ["Hello", "undefined", "ReferenceError"],
      },
      {
        line: 11,
        title: "Read both initialized values",
        detail: "The last log reads both initialized bindings and prints their values together.",
        nodes: [["demo() scope", 'greet = function\nscore = 10\ntopic = "scope"']],
        output: ["Hello", "undefined", "ReferenceError", "10 scope"],
      },
    ],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const visualizer = document.getElementById("scope-visualizer");
  if (!visualizer) return;

  const choices = visualizer.querySelectorAll("[data-scope-scenario]");
  const code = visualizer.querySelector("[data-scope-code]");
  const nodes = visualizer.querySelector("[data-scope-nodes]");
  const title = visualizer.querySelector("[data-scope-title]");
  const detail = visualizer.querySelector("[data-scope-detail]");
  const output = visualizer.querySelector("[data-scope-output]");
  const position = visualizer.querySelector("[data-scope-position]");
  const previous = visualizer.querySelector("[data-scope-prev]");
  const next = visualizer.querySelector("[data-scope-next]");
  const reset = visualizer.querySelector("[data-scope-reset]");
  let scenarioName = "scope";
  let stepIndex = 0;

  function renderStep() {
    const { source, steps } = scopeScenarios[scenarioName];
    const step = steps[stepIndex];

    const lines = source.split("\n").map((text, index) => {
      const line = document.createElement("span");
      line.className = "scope-code-line";
      line.textContent = text || " ";
      if (index + 1 === step.line) {
        line.classList.add("is-current");
        line.setAttribute("aria-current", "step");
      }
      return line;
    });
    code.replaceChildren(...lines);

    const scopeNodes = step.nodes.map(([name, bindings], index) => {
      const item = document.createElement("li");
      const label = document.createElement("strong");
      const value = document.createElement("code");
      item.className = "scope-node";
      label.textContent = name;
      value.textContent = bindings;
      if (index === (step.activeNode ?? 0)) {
        item.classList.add("is-current");
        item.setAttribute("aria-current", "true");
      }
      item.append(label, value);
      return item;
    });
    nodes.replaceChildren(...scopeNodes);

    title.textContent = step.title;
    detail.textContent = step.detail;
    output.textContent = step.output?.join("\n") ?? "No output yet";
    position.textContent = `Step ${stepIndex + 1} of ${steps.length}`;
    previous.setAttribute("aria-disabled", String(stepIndex === 0));
    next.setAttribute("aria-disabled", String(stepIndex === steps.length - 1));
  }

  function moveStep(offset) {
    const target = stepIndex + offset;
    if (target < 0 || target >= scopeScenarios[scenarioName].steps.length) return;
    stepIndex = target;
    renderStep();
  }

  choices.forEach((button) => {
    button.addEventListener("click", () => {
      scenarioName = button.dataset.scopeScenario;
      choices.forEach((choice) => {
        choice.setAttribute("aria-pressed", String(choice === button));
      });
      stepIndex = 0;
      renderStep();
    });
  });
  previous.addEventListener("click", () => moveStep(-1));
  next.addEventListener("click", () => moveStep(1));
  reset.addEventListener("click", () => {
    stepIndex = 0;
    renderStep();
  });

  renderStep();
});
