(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const icon = document.getElementById("toggleIcon");
  const STORAGE_KEY = "pg_theme";

  const applyTheme = (mode) => {
    if (mode === "dark") {
      root.setAttribute("data-theme", "dark");
      toggle.setAttribute("aria-pressed", "true");
      icon.textContent = "☀️";
    } else if (mode === "light") {
      root.setAttribute("data-theme", "light");
      toggle.setAttribute("aria-pressed", "false");
      icon.textContent = "🌙";
    } else {
      root.setAttribute("data-theme", "auto");
      toggle.setAttribute("aria-pressed", "false");
      const dark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      icon.textContent = dark ? "☀️" : "🌙";
    }
  };

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    applyTheme(saved);
  } else {
    applyTheme("auto");
  }

  const cycle = () => {
    const current = root.getAttribute("data-theme");
    const next =
      current === "auto" ? "dark" : current === "dark" ? "light" : "auto";
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  toggle.addEventListener("click", cycle);
  window.addEventListener("keydown", (e) => {
    if (
      e.key.toLowerCase() === "t" &&
      document.activeElement.tagName !== "INPUT" &&
      document.activeElement.tagName !== "TEXTAREA"
    ) {
      e.preventDefault();
      cycle();
      toggle.focus({ preventScroll: true });
    }
  });
})();
