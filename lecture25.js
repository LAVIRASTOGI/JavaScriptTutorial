const form = document.getElementById("signup-form");
const nameInput = document.getElementById("signup-name");
const emailInput = document.getElementById("signup-email");
const passwordInput = document.getElementById("signup-password");
const message = document.getElementById("signup-message");
const output = document.getElementById("form-demo-output");

function setMessage(text, ok) {
  message.textContent = text;
  message.className = ok ? "demo-ok" : "demo-error";
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (name.length < 2) {
      setMessage("Enter a name with at least 2 characters.", false);
      nameInput.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Enter a valid email address.", false);
      emailInput.focus();
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.", false);
      passwordInput.focus();
      return;
    }

    const data = new FormData(form);
    setMessage("Form is valid. Submit was handled in JavaScript.", true);
    output.textContent = [...data.entries()]
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");
  });
}
