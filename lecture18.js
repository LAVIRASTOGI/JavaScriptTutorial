import { add, multiply, courseName } from "./lecture18/math.js";
import formatName from "./lecture18/format.js";

const output = document.getElementById("module-demo-output");
const nameInput = document.getElementById("module-name");
const runButton = document.getElementById("run-module-demo");

function renderModuleDemo() {
  const name = formatName(nameInput.value || "student");
  const score = add(8, 7);
  const doubled = multiply(score, 2);
  output.textContent =
    `${name} is learning ${courseName}.\n` +
    `add(8, 7) = ${score}\n` +
    `multiply(${score}, 2) = ${doubled}`;
}

if (runButton && output && nameInput) {
  runButton.addEventListener("click", renderModuleDemo);
  renderModuleDemo();
}
