/*
 * UNLUCKY RUST — boot and event wiring
 */
(function (UR) {
  "use strict";

  const { els } = UR.dom;
  const { t } = UR.i18n;
  const S = UR.state;
  const flow = UR.flow;

  function bindEvents() {
    const ui = UR.story.ui;

    els.btnStart.addEventListener("click", flow.goToSelect);

    els.btnNew.addEventListener("click", () => {
      if (window.confirm(t(ui.confirmNew))) flow.startNewGame();
    });

    els.btnContinueSave.addEventListener("click", flow.continueGame);
    els.btnSelectContinue.addEventListener("click", flow.continueGame);
    els.btnSelectBack.addEventListener("click", flow.backToTitle);

    els.chapterGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-start-chapter]");
      if (!button || button.disabled) return;
      flow.startChapter(Number(button.dataset.startChapter), false);
    });

    els.btnContinue.addEventListener("click", () => {
      const node = flow.currentNode();
      if (node && node.next) flow.goTo(node.next);
    });

    els.choices.addEventListener("click", (event) => {
      const button = event.target.closest("[data-index]");
      if (button) flow.choose(Number(button.dataset.index));
    });

    document.querySelectorAll(".js-lang-option").forEach((button) => {
      button.addEventListener("click", () => UR.i18n.setLangPref(button.dataset.langOption));
    });

    document.querySelectorAll(".js-theme-toggle").forEach((button) => {
      button.addEventListener("click", UR.theme.toggleTheme);
    });

    document.querySelectorAll(".js-theme-option").forEach((button) => {
      button.addEventListener("click", () => UR.theme.setTheme(button.dataset.themeOption));
    });

    window.addEventListener("languagechange", () => {
      if (S.langPref !== "auto") return;
      S.lang = UR.i18n.resolveLang("auto");
      UR.renderAll();
    });

    els.brandHome.addEventListener("click", (event) => {
      event.preventDefault();
      flow.backToTitle();
    });

    els.btnEndingAgain.addEventListener("click", flow.startNewGame);

    els.btnEndingSelect.addEventListener("click", () => {
      S.run = null;
      S.overlay = null;
      flow.goToSelect();
    });

    els.btnEndingTitle.addEventListener("click", () => {
      S.run = null;
      S.overlay = null;
      S.screen = "start";
      UR.renderAll();
    });

    document.addEventListener("keydown", (event) => {
      if (S.settingsOpen) {
        if (event.key === "Escape") {
          event.preventDefault();
          UR.settings.close();
        }
        return;
      }

      const isButton = event.target && event.target.tagName === "BUTTON";
      const isConfirmKey = event.key === "Enter" || event.key === " ";

      if (S.screen === "start" && isConfirmKey && !isButton) {
        event.preventDefault();
        if (UR.storage.readSave()) flow.continueGame();
        else flow.goToSelect();
        return;
      }

      if (S.screen === "select" && event.key === "Escape") {
        flow.backToTitle();
        return;
      }

      if (S.screen === "ending" && isConfirmKey && !isButton) {
        event.preventDefault();
        flow.startNewGame();
        return;
      }

      if (S.screen !== "game") return;

      if (S.overlay) {
        if (isConfirmKey && !isButton) {
          event.preventDefault();
          const primary = els.overlay.querySelector(".btn-primary");
          if (primary) primary.click();
        }
        return;
      }

      const node = flow.currentNode();
      if (!node) return;

      if (node.choices) {
        if (/^[1-9]$/.test(event.key)) {
          const index = Number(event.key) - 1;
          if (index < node.choices.length) {
            event.preventDefault();
            flow.choose(index);
          }
        }
        return;
      }

      if (node.next && isConfirmKey && !isButton) {
        event.preventDefault();
        flow.goTo(node.next);
      }
    });
  }

  function boot() {
    if (!UR.story) {
      document.body.innerHTML =
        "<p style='padding:2rem;font-family:monospace'>UNLUCKY RUST: story data failed to load (data/story.zh.js, data/story.en.js).</p>";
      return;
    }

    S.langPref = UR.i18n.loadLangPref();
    S.lang = UR.i18n.resolveLang(S.langPref);
    S.theme = UR.theme.loadTheme();

    bindEvents();
    UR.settings.bind();
    UR.renderAll();
  }

  boot();
})((window.UR = window.UR || {}));
