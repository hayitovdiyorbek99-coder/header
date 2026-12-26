const $ = id => document.getElementById(id);
const root = document.documentElement;

// Light / Night mode
function setTheme(theme) {
  root.dataset.theme = theme;
  $("themeBtn").setAttribute("aria-pressed", theme === "dark");
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}

const system = matchMedia("(prefers-color-scheme: dark)");
setTheme(saved || (system.matches ? "dark" : "light"));

$("themeBtn").addEventListener("click", () => {
  saved = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(saved);
  try { localStorage.setItem("theme", saved); } catch (e) {}
});

system.addEventListener("change", e => {
  if (!saved) setTheme(e.matches ? "dark" : "light");
});

// Mobil menyu
function toggleMenu(open) {
  $("nav").classList.toggle("open", open);
  $("burger").setAttribute("aria-expanded", open);
}
$("burger").addEventListener("click", () =>
  toggleMenu(!$("nav").classList.contains("open"))
);

// Qidiruv
function toggleSearch(open) {
  $("search").hidden = !open;
  $("searchBtn").setAttribute("aria-expanded", open);
  if (open) $("searchInput").focus();
}
$("searchBtn").addEventListener("click", () => toggleSearch($("search").hidden));

// Esc bosilganda yopish
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    toggleMenu(false);
    toggleSearch(false);
  }
});

// Aktiv havola
const links = document.querySelectorAll(".nav a");
links.forEach(link => link.addEventListener("click", () => {
  links.forEach(l => l.classList.remove("active"));
  link.classList.add("active");
  toggleMenu(false);
}));

// Scroll paytida soya
addEventListener("scroll", () =>
  $("header").classList.toggle("scrolled", scrollY > 10)
);