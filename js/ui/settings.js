/*
 * UNLUCKY RUST — settings modal: language, theme, current run actions, reset
 */
(function (UR) {
  "use strict";

  const { els } = UR.dom;
  const { t } = UR.i18n;
  const S = UR.state;
  let lastFocus = null;
  let wired = false;

  function hasProgress() {
    if (UR.storage.readSave()) return true;
    const progress = UR.storage.loadProgress();
    return (
      progress.unlocked > 1 ||
      UR.story.chapters.some((chapter) => progress.best[chapter.id])
    );
  }

  function render() {
    const ui = UR.story.ui;
    if (!els.settingsModal) return;
    els.settingsModal.hidden = !S.settingsOpen;

    const label = t(ui.settings);
    document.querySelectorAll(".js-settings-open").forEach((button) => {
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    });
    els.settingsClose.setAttribute("aria-label", t(ui.settingsClose));
    els.settingsReset.disabled = !hasProgress();
    els.settingsVersion.textContent = `v${UR.story.meta.version || ""}`;
    els.settingsGame.hidden = !(S.screen === "game" && S.run);
  }

  function open() {
    if (!els.settingsModal) return;
    lastFocus = document.activeElement;
    S.settingsOpen = true;
    UR.renderAll();
    requestAnimationFrame(() => {
      if (els.settingsDone) els.settingsDone.focus({ preventScroll: true });
    });
  }

  function close() {
    if (!S.settingsOpen) return;
    S.settingsOpen = false;
    UR.renderAll();
    if (lastFocus && document.body.contains(lastFocus) && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
  }

  function resetProgress() {
    const ui = UR.story.ui;
    if (!hasProgress()) return;
    if (!window.confirm(t(ui.confirmResetProgress))) return;
    UR.storage.resetAll();
    S.run = null;
    S.overlay = null;
    S.settingsOpen = false;
    S.screen = "start";
    lastFocus = null;
    UR.renderAll();
  }

  function selectChapter() {
    S.settingsOpen = false;
    lastFocus = null;
    UR.flow.goToSelect();
  }

  function restartRun() {
    const ui = UR.story.ui;
    if (!window.confirm(t(ui.confirmRestart))) return;
    S.settingsOpen = false;
    lastFocus = null;
    UR.flow.startNewGame();
  }

  function bind() {
    if (wired) return;
    wired = true;

    document.querySelectorAll(".js-settings-open").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        open();
      });
    });
    els.settingsClose.addEventListener("click", close);
    els.settingsDone.addEventListener("click", close);
    els.settingsReset.addEventListener("click", resetProgress);
    els.settingsSelect.addEventListener("click", selectChapter);
    els.settingsRestart.addEventListener("click", restartRun);
    els.settingsModal.addEventListener("click", (event) => {
      if (event.target === els.settingsModal) close();
    });
  }

  UR.settings = { bind, open, close, render, resetProgress, hasProgress };
})((window.UR = window.UR || {}));
