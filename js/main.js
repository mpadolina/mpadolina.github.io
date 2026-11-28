// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Day / night toggle (the starting theme is set in <head> of index.html)
const toggle = document.getElementById("theme-toggle");

function updateLabel() {
  const isNight = root.getAttribute("data-theme") === "dark";
  toggle.setAttribute("aria-label", isNight ? "Switch to day mode" : "Switch to night mode");
}

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  const apply = () => {
    root.setAttribute("data-theme", next);
    updateLabel();
  };
  // Swap the whole page in one stepped fade where the browser supports it
  // (styled in css/styles.css); otherwise switch instantly
  if (document.startViewTransition && !reduceMotion.matches) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
  try { localStorage.setItem("theme", next); } catch {}
});

updateLabel();

// Pause / resume the looping animations (the starting state is set in <head>)
const motionToggle = document.getElementById("motion-toggle");

function updateMotionButton() {
  motionToggle.setAttribute("aria-pressed", String(root.getAttribute("data-motion") === "paused"));
}

motionToggle.addEventListener("click", () => {
  const paused = root.getAttribute("data-motion") === "paused";
  if (paused) root.removeAttribute("data-motion");
  else root.setAttribute("data-motion", "paused");
  try { localStorage.setItem("motion", paused ? "on" : "paused"); } catch {}
  updateMotionButton();
});

updateMotionButton();

// Keep jump-link targets clear of the sticky header (read by scroll-padding-top)
const header = document.querySelector(".site-header");
new ResizeObserver(() => {
  root.style.setProperty("--header-h", header.offsetHeight + "px");
}).observe(header);

// Light up the hotbar slot for the section being read
const slots = [...document.querySelectorAll(".hotbar a")];
const sections = slots.map((a) => document.querySelector(a.getAttribute("href")));

function updateCurrentSlot() {
  // A section counts as current once its top passes 30% down the screen
  const line = header.offsetHeight + window.innerHeight * 0.3;
  let current = null;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= line) current = section;
  });
  // At the very bottom, the last section is current even if it's short
  const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
  if (atBottom) current = sections[sections.length - 1];
  slots.forEach((slot, i) => {
    if (sections[i] === current) slot.setAttribute("aria-current", "true");
    else slot.removeAttribute("aria-current");
  });
}

let scrollQueued = false;
window.addEventListener("scroll", () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    scrollQueued = false;
    updateCurrentSlot();
  });
}, { passive: true });
window.addEventListener("resize", updateCurrentSlot);
updateCurrentSlot();
