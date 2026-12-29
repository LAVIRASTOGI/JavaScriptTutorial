const output = document.getElementById("error-demo-output");
const runButton = document.getElementById("run-error-demo");
const failToggle = document.getElementById("error-demo-fail");

function parseScore(value) {
  const score = Number(value);
  if (!Number.isFinite(score)) {
    throw new TypeError("Score must be a number");
  }
  if (score < 0 || score > 100) {
    throw new RangeError("Score must be between 0 and 100");
  }
  return score;
}

if (runButton && output && failToggle) {
  runButton.addEventListener("click", () => {
    const lines = [];
    try {
      lines.push("try: reading the score");
      const raw = failToggle.checked ? "abc" : "86";
      const score = parseScore(raw);
      lines.push(`catch skipped, score = ${score}`);
    } catch (error) {
      lines.push(`catch: ${error.name}: ${error.message}`);
    } finally {
      lines.push("finally: demo finished");
    }
    output.textContent = lines.join("\n");
  });
}
