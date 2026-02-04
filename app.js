const THEME_KEY = "triomphe-theme";

const updateTheme = (mode) => {
  document.body.classList.toggle("theme-dark", mode === "dark");
  const button = document.querySelector("[data-theme-toggle]");
  if (button) {
    button.textContent = mode === "dark" ? "Mode clair" : "Mode sombre";
  }
};

const savedTheme = localStorage.getItem(THEME_KEY);
const prefersDark =
  savedTheme ||
  (window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");

updateTheme(prefersDark);

const toggle = document.querySelector("[data-theme-toggle]");
if (toggle) {
  toggle.addEventListener("click", () => {
    const isDark = document.body.classList.contains("theme-dark");
    const next = isDark ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    updateTheme(next);
  });
}

const searchInput = document.querySelector("[data-wiki-search]");
if (searchInput) {
  const sections = Array.from(
    document.querySelectorAll("[data-wiki-section]")
  );

  searchInput.addEventListener("input", (event) => {
    const query = event.target.value.toLowerCase().trim();

    sections.forEach((section) => {
      const content = section.textContent.toLowerCase();
      const matches = content.includes(query);
      section.style.display = matches ? "block" : "none";
    });
  });
}
