// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Day / night toggle (the starting theme is set in <head> of index.html)
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function updateLabel() {
  const isNight = root.getAttribute("data-theme") === "dark";
  toggle.setAttribute("aria-label", isNight ? "Switch to day mode" : "Switch to night mode");
}

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch {}
  updateLabel();
});

updateLabel();
