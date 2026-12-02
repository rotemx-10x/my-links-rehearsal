import { getLinks } from "./data/links.js";

const ALL = "הכול";
const CATEGORIES = ["לימוד", "כלים", "קהילה", "אישי"];
const THEME_KEY = "theme";

const searchInput = document.getElementById("search");
const filtersEl = document.getElementById("filters");
const cardsEl = document.getElementById("cards");
const statusEl = document.getElementById("status");
const themeToggle = document.getElementById("theme-toggle");

let links = [];
let activeCategory = ALL;

// ---- Theme ----
function readTheme() {
  try { return localStorage.getItem(THEME_KEY); } catch { return null; }
}

function applyTheme(theme) {
  if (theme === "dark") document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
  themeToggle.checked = theme === "dark";
}

themeToggle.addEventListener("change", () => {
  const theme = themeToggle.checked ? "dark" : "light";
  applyTheme(theme);
  try { localStorage.setItem(THEME_KEY, theme); } catch { /* storage unavailable */ }
});

applyTheme(readTheme());

// ---- Filters ----
function renderFilters() {
  filtersEl.replaceChildren(
    ...[ALL, ...CATEGORIES].map((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn";
      btn.textContent = cat;
      btn.setAttribute("aria-pressed", String(cat === activeCategory));
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderFilters();
        renderCards();
      });
      return btn;
    })
  );
}

// ---- Cards ----
async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for non-secure contexts.
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.append(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  if (!ok) throw new Error("copy failed");
}

// Fill `el` with `text`, wrapping each case-insensitive match of `query`
// (already lower-cased) in a <mark>. Uses text nodes only, so link data is
// never parsed as HTML.
function setHighlightedText(el, text, query) {
  if (!query) {
    el.textContent = text;
    return;
  }
  const parts = [];
  let plainStart = 0;
  let i = 0;
  while (i <= text.length - query.length) {
    // Compare slices of the original text, so indices stay correct even if
    // toLowerCase() changes the length of some characters.
    if (text.slice(i, i + query.length).toLowerCase() === query) {
      if (i > plainStart) parts.push(text.slice(plainStart, i));
      const mark = document.createElement("mark");
      mark.textContent = text.slice(i, i + query.length);
      parts.push(mark);
      i += query.length;
      plainStart = i;
    } else {
      i += 1;
    }
  }
  if (plainStart < text.length) parts.push(text.slice(plainStart));
  el.replaceChildren(...parts);
}

function createCard(link, query) {
  const li = document.createElement("li");
  li.className = "card";

  const category = document.createElement("span");
  category.className = "category";
  category.textContent = link.category;

  const h2 = document.createElement("h2");
  const a = document.createElement("a");
  a.href = link.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  setHighlightedText(a, link.title, query);
  h2.append(a);

  const desc = document.createElement("p");
  setHighlightedText(desc, link.description, query);

  const url = document.createElement("span");
  url.className = "url";
  url.textContent = link.url;

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "copy-btn";
  copyBtn.textContent = "העתקה";
  copyBtn.setAttribute("aria-label", `העתקת הקישור ${link.title}`);
  let timer;
  copyBtn.addEventListener("click", async () => {
    try {
      await copyText(link.url);
      copyBtn.textContent = "הועתק";
      copyBtn.classList.add("copied");
    } catch {
      copyBtn.textContent = "ההעתקה נכשלה";
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      copyBtn.textContent = "העתקה";
      copyBtn.classList.remove("copied");
    }, 2000);
  });

  li.append(category, h2, desc, url, copyBtn);
  return li;
}

function renderCards() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = links.filter((link) => {
    const inCategory = activeCategory === ALL || link.category === activeCategory;
    const matches =
      !query ||
      link.title.toLowerCase().includes(query) ||
      link.description.toLowerCase().includes(query);
    return inCategory && matches;
  });

  cardsEl.replaceChildren(...visible.map((link) => createCard(link, query)));
  statusEl.textContent = visible.length
    ? `מוצגים ${visible.length} מתוך ${links.length} קישורים`
    : "לא נמצאו קישורים";
}

searchInput.addEventListener("input", renderCards);

// ---- Init ----
async function init() {
  renderFilters();
  statusEl.textContent = "טוען…";
  try {
    links = await getLinks();
    renderCards();
  } catch {
    statusEl.textContent = "שגיאה בטעינת הקישורים";
  }
}

init();
