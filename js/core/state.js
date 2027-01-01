/*
 * UNLUCKY RUST — shared state and storage keys
 * Every module reads and writes the same UR.state object.
 */
(function (UR) {
  "use strict";

  UR.KEYS = {
    save: "unlucky-rust-save-v1",
    progress: "unlucky-rust-progress-v1",
    lang: "unlucky-rust-lang-v2",
    theme: "unlucky-rust-theme-v1"
  };

  UR.state = {
    langPref: "auto", // "auto" | "zh" | "en"
    lang: "zh", // resolved: "zh" | "en"
    theme: "light", // "light" (pure white, default) | "dark"
    screen: "start", // "start" | "select" | "game" | "ending"
    run: null, // { chapterIndex, nodeId, sanity, time, log, mistakes, screenNode }
    overlay: null, // { type: "chapterIntro" | "chapterEnd", chapterIndex }
    settingsOpen: false
  };
})((window.UR = window.UR || {}));
