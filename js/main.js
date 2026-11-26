// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Dark mode toggle (remembers your choice)
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function getStored() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}
function setStored(value) {
  try { localStorage.setItem("theme", value); } catch {}
}

const initial =
  getStored() ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
root.setAttribute("data-theme", initial);

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  setStored(next);
});
