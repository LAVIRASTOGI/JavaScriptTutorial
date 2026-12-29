const input = document.getElementById("set-demo-input");
const addButton = document.getElementById("set-demo-add");
const hasButton = document.getElementById("set-demo-has");
const deleteButton = document.getElementById("set-demo-delete");
const clearButton = document.getElementById("set-demo-clear");
const output = document.getElementById("set-demo-output");
const tags = new Set(["javascript", "dom"]);
const visits = new Map([
  ["javascript", 1],
  ["dom", 1],
]);

function currentTag() {
  return input.value.trim().toLowerCase();
}

function renderCollections(note) {
  const tagList = [...tags.values()].join(", ") || "(empty)";
  const visitList =
    [...visits.entries()]
      .map(([tag, count]) => `${tag}: ${count}`)
      .join("\n") || "(empty)";
  const prefix = note ? `${note}\n\n` : "";
  output.textContent = `${prefix}Set tags (${tags.size}): ${tagList}\n\nMap visits (${visits.size}):\n${visitList}`;
}

if (input && addButton && hasButton && deleteButton && clearButton && output) {
  addButton.addEventListener("click", () => {
    const tag = currentTag();
    if (!tag) return;
    tags.add(tag);
    visits.set(tag, (visits.get(tag) || 0) + 1);
    input.value = "";
    renderCollections(`add("${tag}") and set("${tag}", count)`);
  });

  hasButton.addEventListener("click", () => {
    const tag = currentTag();
    if (!tag) return;
    renderCollections(
      `tags.has("${tag}") = ${tags.has(tag)}\nvisits.has("${tag}") = ${visits.has(tag)}`
    );
  });

  deleteButton.addEventListener("click", () => {
    const tag = currentTag();
    if (!tag) return;
    const removedFromSet = tags.delete(tag);
    const removedFromMap = visits.delete(tag);
    input.value = "";
    renderCollections(
      `tags.delete("${tag}") = ${removedFromSet}\nvisits.delete("${tag}") = ${removedFromMap}`
    );
  });

  clearButton.addEventListener("click", () => {
    tags.clear();
    visits.clear();
    input.value = "";
    renderCollections("tags.clear() and visits.clear()");
  });

  renderCollections();
}
