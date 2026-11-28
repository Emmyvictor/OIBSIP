const USERS_KEY = "users";
const SESSION_KEY = "session";

const $ = (id) => document.getElementById(id);

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function normalise(identifier) {
  return identifier.trim().toLowerCase();
}

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

function newSalt() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

function showError(message) {
  $("error").textContent = message;
  document
    .querySelectorAll("input")
    .forEach((el) => el.setAttribute("aria-invalid", "true"));
}

function clearError() {
  $("error").textContent = "";
  document
    .querySelectorAll("input")
    .forEach((el) => el.removeAttribute("aria-invalid"));
}

document
  .querySelectorAll("input")
  .forEach((el) => el.addEventListener("input", clearError));

/* Registration */
const registerForm = $("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearError();
    const identifier = normalise($("identifier").value);
    const password = $("password").value;

    if (!identifier || !password)
      return showError("Please fill in both fields.");
    if (password.length < 8 || !/\d/.test(password)) {
      return showError(
        "Password must be at least 8 characters and include a number.",
      );
    }
    const users = getUsers();
    if (users.some((u) => u.identifier === identifier)) {
      return showError(
        "An account with this username or email already exists.",
      );
    }

    const salt = newSalt();
    users.push({ identifier, salt, hash: await hashPassword(password, salt) });
    saveUsers(users);
    sessionStorage.setItem("registered", "1");
    window.location.href = "index.html";
  });
}

/* Login */
const loginForm = $("login-form");
if (loginForm) {
  if (sessionStorage.getItem(SESSION_KEY))
    window.location.replace("dashboard.html");
  if (sessionStorage.getItem("registered")) {
    sessionStorage.removeItem("registered");
    $("notice").textContent = "Account created. You can log in now.";
    $("notice").hidden = false;
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearError();
    const identifier = normalise($("identifier").value);
    const password = $("password").value;

    if (!identifier || !password)
      return showError("Please fill in both fields.");

    const user = getUsers().find((u) => u.identifier === identifier);
    const hash = user ? await hashPassword(password, user.salt) : null;
    if (!user || hash !== user.hash) {
      return showError("Incorrect username/email or password.");
    }
    sessionStorage.setItem(SESSION_KEY, user.identifier);
    window.location.href = "dashboard.html";
  });
}

/* Protected dashboard */
const dashboard = $("dashboard");
if (dashboard) {
  const current = sessionStorage.getItem(SESSION_KEY);
  if (!current) {
    window.location.replace("index.html");
  } else {
    $("who").textContent = current;
    dashboard.hidden = false;
    $("logout").addEventListener("click", () => {
      sessionStorage.removeItem(SESSION_KEY);
      window.location.replace("index.html");
    });
  }
}
