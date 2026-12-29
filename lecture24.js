const output = document.getElementById("date-demo-output");
const refreshButton = document.getElementById("date-refresh");

function renderDateDemo() {
  const now = new Date();
  const birthday = new Date("2001-06-17T00:00:00");
  const msPerDay = 24 * 60 * 60 * 1000;
  const ageDays = Math.floor((now - birthday) / msPerDay);

  output.textContent = [
    `ISO: ${now.toISOString()}`,
    `Local: ${now.toLocaleString()}`,
    `Year: ${now.getFullYear()}`,
    `Month index: ${now.getMonth()} (0 = January)`,
    `Date: ${now.getDate()}`,
    `Timestamp: ${now.getTime()}`,
    `Days since 17 Jun 2001: ${ageDays}`,
  ].join("\n");
}

if (output && refreshButton) {
  refreshButton.addEventListener("click", renderDateDemo);
  renderDateDemo();
}
