const input = document.getElementById("json-demo-input");
const output = document.getElementById("json-demo-output");
const stringifyButton = document.getElementById("json-stringify");
const parseButton = document.getElementById("json-parse");

const sample = {
  name: "Lavi",
  scores: [90, 85],
  active: true,
  nickname: undefined,
  greet() {
    return "hi";
  },
};

if (input && output && stringifyButton && parseButton) {
  input.value = JSON.stringify(sample, null, 2);

  stringifyButton.addEventListener("click", () => {
    output.textContent = JSON.stringify(sample, null, 2);
  });

  parseButton.addEventListener("click", () => {
    try {
      const data = JSON.parse(input.value);
      output.textContent = `Parsed name: ${data.name}\nScores: ${data.scores.join(", ")}`;
    } catch (error) {
      output.textContent = `${error.name}: ${error.message}`;
    }
  });
}
