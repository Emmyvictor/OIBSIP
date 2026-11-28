const form = document.getElementById("form");
const input = document.getElementById("value");
const unit = document.getElementById("unit");
const errorBox = document.getElementById("error");
const results = document.getElementById("results");

function showError(message) {
  errorBox.textContent = message;
  input.setAttribute("aria-invalid", "true");
  results.hidden = true;
}

function clearError() {
  errorBox.textContent = "";
  input.removeAttribute("aria-invalid");
}

function toKelvin(value, from) {
  if (from === "C") return value + 273.15;
  if (from === "F") return ((value - 32) * 5) / 9 + 273.15;
  return value;
}

function format(n) {
  return (Math.round(n * 100) / 100).toLocaleString("en-US", { maximumFractionDigits: 2 });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError();

  const raw = input.value.trim();
  if (raw === "") return showError("Please enter a temperature value.");
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(raw)) {
    return showError("Numbers only, please. Remove any letters or symbols.");
  }

  const kelvin = toKelvin(Number(raw), unit.value);
  if (kelvin < -1e-9) {
    return showError("That is below absolute zero (−273.15 °C, −459.67 °F, 0 K) and is not physically possible.");
  }

  const celsius = kelvin - 273.15;
  document.getElementById("out-C").textContent = `${format(celsius)} °C`;
  document.getElementById("out-F").textContent = `${format((celsius * 9) / 5 + 32)} °F`;
  document.getElementById("out-K").textContent = `${format(Math.max(kelvin, 0))} K`;
  results.hidden = false;
});

input.addEventListener("input", clearError);