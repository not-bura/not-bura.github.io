"use strict";

const root = document.documentElement;
const themeButton = document.querySelector(".theme-button");
const systemTheme = window.matchMedia("(prefers-color-scheme: light)");

function savedTheme() {
  try { return localStorage.getItem("portfolio-theme"); }
  catch { return null; }
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-label", theme === "light" ? "ダークテーマに切り替える" : "ライトテーマに切り替える");
}

applyTheme(savedTheme() || (systemTheme.matches ? "light" : "dark"));
themeButton.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  applyTheme(next);
  try { localStorage.setItem("portfolio-theme", next); } catch {}
});
systemTheme.addEventListener("change", () => {
  if (!savedTheme()) applyTheme(systemTheme.matches ? "light" : "dark");
});
document.querySelector("#year").textContent = new Date().getFullYear();

const panels = Array.from(document.querySelectorAll(".scroll-panel"));
const navLinks = Array.from(document.querySelectorAll("nav a"));
const sections = navLinks.map(link => document.querySelector(link.hash));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let pending = false;

function updateScroll() {
  pending = false;
  const height = window.innerHeight;
  for (const panel of panels) {
    if (reducedMotion.matches) {
      panel.style.removeProperty("--panel-scale");
      continue;
    }
    const rect = panel.getBoundingClientRect();
    const distance = Math.abs(rect.top + rect.height / 2 - height / 2);
    const t = Math.min(1, distance / Math.max(height * 0.65, 1));
    panel.style.setProperty("--panel-scale", String(1 - t * 0.018));
  }
  let current = -1;
  for (let index = 0; index < sections.length; index++) {
    if (sections[index].getBoundingClientRect().top < height * 0.45) current = index;
  }
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function requestUpdate() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(updateScroll);
  }
}
window.addEventListener("scroll", requestUpdate, { passive: true });
window.addEventListener("resize", requestUpdate);
reducedMotion.addEventListener("change", requestUpdate);
requestUpdate();
