/*
 * UNLUCKY RUST — language preference and text lookup
 */
(function (UR) {
  "use strict";

  function loadLangPref() {
    try {
      const saved = localStorage.getItem(UR.KEYS.lang);
      if (saved === "auto" || saved === "zh" || saved === "en") return saved;
    } catch (error) {
      /* localStorage may be unavailable on file:// in some browsers */
    }
    return "auto";
  }

  function resolveLang(pref) {
    if (pref === "zh" || pref === "en") return pref;
    const languages =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "en"];
    const first = String(languages[0] || "en").toLowerCase();
    return first.indexOf("zh") === 0 ? "zh" : "en";
  }

  function t(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    const lang = UR.state.lang;
    return value[lang] != null ? value[lang] : value.zh != null ? value.zh : value.en || "";
  }

  function setLangPref(pref) {
    if (pref !== "auto" && pref !== "zh" && pref !== "en") return;
    UR.state.langPref = pref;
    UR.state.lang = resolveLang(pref);
    try {
      localStorage.setItem(UR.KEYS.lang, pref);
    } catch (error) {
      /* Ignore. */
    }
    UR.renderAll();
  }

  function applyStaticText() {
    const story = UR.story;
    const ui = story.ui;
    document.documentElement.lang = UR.state.lang === "zh" ? "zh-CN" : "en";
    document.title = `${t(story.meta.title)} · UNLUCKY RUST`;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (ui[key]) el.textContent = t(ui[key]);
    });

    document.querySelectorAll(".js-lang-option").forEach((button) => {
      const active = button.dataset.langOption === UR.state.langPref;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    UR.theme.applyTheme();
  }

  UR.i18n = { loadLangPref, resolveLang, t, setLangPref, applyStaticText };
})((window.UR = window.UR || {}));
