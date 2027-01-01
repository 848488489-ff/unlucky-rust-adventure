/*
 * UNLUCKY RUST — DOM helpers
 * Element lookup happens once at load time (the scripts sit at the end of <body>).
 */
(function (UR) {
  "use strict";

  const $ = (selector) => document.querySelector(selector);

  const els = {
    screenStart: $("#screen-start"),
    screenSelect: $("#screen-select"),
    screenGame: $("#screen-game"),
    screenEnding: $("#screen-ending"),

    btnContinueSave: $("#btn-continue-save"),
    btnStart: $("#btn-start"),
    btnStartLabel: $("#btn-start-label"),
    btnNew: $("#btn-new"),
    continueDetail: $("#continue-detail"),
    clearedBadge: $("#cleared-badge"),

    btnSelectContinue: $("#btn-select-continue"),
    btnSelectBack: $("#btn-select-back"),
    selectProgressText: $("#select-progress-text"),
    selectProgressFill: $("#select-progress-fill"),
    selectStatus: $("#select-status"),
    chapterGrid: $("#chapter-grid"),

    brandHome: $("#brand-home"),
    chapterChip: $("#chapter-chip"),
    sanityFill: $("#sanity-fill"),
    sanityValue: $("#sanity-value"),
    timeValue: $("#time-value"),
    settingsModal: $("#settings-modal"),
    settingsClose: $("#settings-close"),
    settingsDone: $("#settings-done"),
    settingsReset: $("#settings-reset"),
    settingsVersion: $("#settings-version"),
    settingsGame: $("#settings-game"),
    settingsSelect: $("#settings-select"),
    settingsRestart: $("#settings-restart"),
    progressFill: $("#progress-fill"),

    windowTitle: $("#window-title"),
    sim: $("#sim"),
    simTitle: $("#sim-title"),
    simBadge: $("#sim-badge"),
    simUrl: $("#sim-url"),
    simBody: $("#sim-body"),
    speaker: $("#speaker"),
    dialogue: $("#dialogue"),
    choices: $("#choices"),
    continueRow: $("#continue-row"),
    btnContinue: $("#btn-continue"),
    continueLabel: $("#continue-label"),

    objectiveTitle: $("#objective-title"),
    objectiveGoal: $("#objective-goal"),
    logCount: $("#log-count"),
    logList: $("#log-list"),

    overlay: $("#overlay"),

    endingTitle: $("#ending-title"),
    endingBody: $("#ending-body"),
    endingMistakes: $("#ending-mistakes"),
    endingStats: $("#ending-stats"),
    btnEndingAgain: $("#btn-ending-again"),
    btnEndingSelect: $("#btn-ending-select"),
    btnEndingTitle: $("#btn-ending-title")
  };

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function formatText(value) {
    if (!value) return "";
    return escapeHTML(value)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\n/g, "<br>");
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function formatTime(minutes) {
    const total = Math.max(0, Math.round(minutes));
    const hours = Math.floor(total / 60);
    const mins = String(total % 60).padStart(2, "0");
    return UR.state.lang === "zh" ? `${hours} 小时 ${mins} 分` : `${hours}h ${mins}m`;
  }

  UR.dom = { $, els, escapeHTML, formatText, clamp, formatTime };
})((window.UR = window.UR || {}));
