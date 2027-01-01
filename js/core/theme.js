/*
 * UNLUCKY RUST — light / dark theme
 */
(function (UR) {
  "use strict";

  function loadTheme() {
    try {
      const saved = localStorage.getItem(UR.KEYS.theme);
      if (saved === "light" || saved === "dark") return saved;
    } catch (error) {
      /* Ignore. */
    }
    return "light";
  }

  function applyTheme() {
    const theme = UR.state.theme;
    const ui = UR.story.ui;
    document.documentElement.dataset.theme = theme;

    const label = UR.i18n.t(theme === "light" ? ui.themeToDark : ui.themeToLight);
    document.querySelectorAll(".js-theme-toggle").forEach((button) => {
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });

    document.querySelectorAll(".js-theme-option").forEach((button) => {
      const active = button.dataset.themeOption === theme;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0f1124" : "#ffffff");
  }

  function setTheme(theme) {
    if (theme !== "light" && theme !== "dark") return;
    UR.state.theme = theme;
    try {
      localStorage.setItem(UR.KEYS.theme, theme);
    } catch (error) {
      /* Ignore. */
    }
    applyTheme();
  }

  function toggleTheme() {
    setTheme(UR.state.theme === "light" ? "dark" : "light");
  }

  UR.theme = { loadTheme, applyTheme, setTheme, toggleTheme };
})((window.UR = window.UR || {}));
