const KEY = "tech-dev-guru-theme";
const themeSelect = document.getElementById("storage-theme");
const noteInput = document.getElementById("storage-note");
const saveButton = document.getElementById("storage-save");
const clearButton = document.getElementById("storage-clear");
const output = document.getElementById("storage-demo-output");

function readStore() {
  return {
    theme: localStorage.getItem(KEY) || "light",
    note: sessionStorage.getItem("tech-dev-guru-note") || "",
  };
}

function renderStore() {
  const data = readStore();
  if (themeSelect) themeSelect.value = data.theme;
  if (noteInput) noteInput.value = data.note;
  document.body.dataset.theme = data.theme;
  if (output) {
    output.textContent =
      `localStorage theme: ${data.theme}\n` +
      `sessionStorage note: ${data.note || "(empty)"}`;
  }
}

if (saveButton && clearButton) {
  saveButton.addEventListener("click", () => {
    localStorage.setItem(KEY, themeSelect.value);
    sessionStorage.setItem("tech-dev-guru-note", noteInput.value.trim());
    renderStore();
  });

  clearButton.addEventListener("click", () => {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem("tech-dev-guru-note");
    renderStore();
  });

  renderStore();
}
