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

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0f1124" : "#ffffff");
  }

  function toggleTheme() {
    UR.state.theme = UR.state.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem(UR.KEYS.theme, UR.state.theme);
    } catch (error) {
      /* Ignore. */
    }
    applyTheme();
  }

  UR.theme = { loadTheme, applyTheme, toggleTheme };
})((window.UR = window.UR || {}));
