/*
 * UNLUCKY RUST — game engine
 * Vanilla JS. No build step, no dependencies.
 */
(function () {
  "use strict";

  const STORY = window.UNLUCKY_STORY;
  if (!STORY) {
    document.body.innerHTML = "<p style='padding:2rem;font-family:monospace'>story.js failed to load.</p>";
    return;
  }

  const SAVE_KEY = "unlucky-rust-save-v1";
  const PROGRESS_KEY = "unlucky-rust-progress-v1";
  const LANG_KEY = "unlucky-rust-lang-v2";
  const THEME_KEY = "unlucky-rust-theme-v1";
  const ui = STORY.ui;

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
    menuToggle: $("#menu-toggle"),
    menuPanel: $("#menu-panel"),
    menuSelect: $("#menu-select"),
    menuTitle: $("#menu-title"),
    menuRestart: $("#menu-restart"),
    progressFill: $("#progress-fill"),
    windowTitle: $("#window-title"),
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

  /* ------------------------------------------------------------
   * State
   * ------------------------------------------------------------ */

  let langPref = loadLangPref(); // "auto" | "zh" | "en"
  let lang = resolveLang(langPref); // "zh" | "en"
  let theme = loadTheme(); // "light" (pure white, default) | "dark"
  let screen = "start"; // "start" | "select" | "game" | "ending"
  let state = null; // { chapterIndex, nodeId, sanity, time, log, mistakes }
  let overlay = null; // { type: "chapterIntro" | "chapterEnd", chapterIndex }
  let menuOpen = false;

  /* ------------------------------------------------------------
   * Storage
   * ------------------------------------------------------------ */

  function loadLangPref() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "auto" || saved === "zh" || saved === "en") return saved;
    } catch (error) {
      /* localStorage may be unavailable on file:// in some browsers */
    }
    return "auto";
  }

  function resolveLang(pref) {
    if (pref === "zh" || pref === "en") return pref;
    const languages = (navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "en"]);
    const first = String(languages[0] || "en").toLowerCase();
    return first.indexOf("zh") === 0 ? "zh" : "en";
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (error) {
      /* Ignore. */
    }
    return "light";
  }

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    const label = t(theme === "light" ? ui.themeToDark : ui.themeToLight);
    document.querySelectorAll(".js-theme-toggle").forEach((button) => {
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0f1124" : "#ffffff");
  }

  function toggleTheme() {
    theme = theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      /* Ignore. */
    }
    applyTheme();
  }

  function defaultProgress() {
    return { v: 1, unlocked: 1, best: {}, cleared: false };
  }

  function loadProgress() {
    const base = defaultProgress();
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return base;
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object") return base;
      base.unlocked = clamp(Number.isFinite(data.unlocked) ? Math.floor(data.unlocked) : 1, 1, STORY.chapters.length);
      STORY.chapters.forEach((chapter) => {
        const value = data.best && data.best[chapter.id];
        base.best[chapter.id] = value === "cleared" || value === "failed" ? value : null;
      });
      base.cleared = STORY.chapters.every((chapter) => base.best[chapter.id] === "cleared");
      return base;
    } catch (error) {
      return base;
    }
  }

  function saveProgress(next) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    } catch (error) {
      /* Ignore quota / privacy mode failures. */
    }
    return next;
  }

  function recordChapterResult(chapterIndex, passed) {
    const chapter = STORY.chapters[chapterIndex];
    const next = loadProgress();
    if (passed) {
      next.best[chapter.id] = "cleared";
    } else if (next.best[chapter.id] !== "cleared") {
      next.best[chapter.id] = "failed";
    }
    next.unlocked = Math.max(
      next.unlocked,
      Math.min(STORY.chapters.length, chapterIndex + 2)
    );
    next.cleared = STORY.chapters.every((item) => next.best[item.id] === "cleared");
    return saveProgress(next);
  }

  function readSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || data.v !== 1) return null;
      const chapter = STORY.chapters[data.chapterIndex];
      if (!chapter || !chapter.nodes[data.nodeId]) return null;
      // Older saves could sit on a "mistake" overlay; jump straight to where it pointed.
      let nodeId = data.nodeId;
      if (
        data.overlay &&
        data.overlay.type === "mistake" &&
        typeof data.pendingNext === "string" &&
        chapter.nodes[data.pendingNext]
      ) {
        nodeId = data.pendingNext;
      }
      const savedOverlay =
        data.overlay &&
        (data.overlay.type === "chapterIntro" || data.overlay.type === "chapterEnd") &&
        data.overlay.chapterIndex === data.chapterIndex
          ? { type: data.overlay.type, chapterIndex: data.overlay.chapterIndex }
          : null;
      const biText = (value) =>
        value && typeof value.zh === "string" && typeof value.en === "string"
          ? { zh: value.zh, en: value.en }
          : null;
      return {
        chapterIndex: data.chapterIndex,
        nodeId,
        sanity: clamp(Number.isFinite(data.sanity) ? data.sanity : 100, 0, 100),
        time: Math.max(0, Number.isFinite(data.time) ? data.time : 0),
        log: Array.isArray(data.log)
          ? data.log
              .filter(
                (entry) =>
                  entry &&
                  typeof entry.chapterIndex === "number" &&
                  entry.text &&
                  typeof entry.text.zh === "string" &&
                  typeof entry.text.en === "string"
              )
              .map((entry) => ({
                chapterIndex: entry.chapterIndex,
                text: entry.text,
                correct: entry.correct !== false
              }))
          : [],
        mistakes: Array.isArray(data.mistakes)
          ? data.mistakes
              .filter(
                (item) =>
                  item &&
                  typeof item.chapterIndex === "number" &&
                  biText(item.chosen) &&
                  biText(item.why)
              )
              .map((item) => ({
                chapterIndex: item.chapterIndex,
                nodeId: typeof item.nodeId === "string" ? item.nodeId : "",
                chosen: biText(item.chosen),
                why: biText(item.why),
                fix: biText(item.fix),
                fixWhy: biText(item.fixWhy)
              }))
          : [],
        overlay: savedOverlay
      };
    } catch (error) {
      return null;
    }
  }

  function save() {
    if (!state) return;
    try {
      localStorage.setItem(
        SAVE_KEY,
        JSON.stringify({
          v: 1,
          chapterIndex: state.chapterIndex,
          nodeId: state.nodeId,
          sanity: state.sanity,
          time: state.time,
          log: state.log,
          mistakes: state.mistakes,
          overlay: overlay ? { type: overlay.type, chapterIndex: overlay.chapterIndex } : null
        })
      );
    } catch (error) {
      /* Ignore quota / privacy mode failures. */
    }
  }

  function clearSave() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (error) {
      /* Ignore. */
    }
  }

  /* ------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------ */

  function t(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] != null ? value[lang] : value.zh != null ? value.zh : value.en || "";
  }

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
    return lang === "zh" ? `${hours} 小时 ${mins} 分` : `${hours}h ${mins}m`;
  }

  function currentChapter() {
    return STORY.chapters[state.chapterIndex];
  }

  function currentNode() {
    const chapter = currentChapter();
    return chapter ? chapter.nodes[state.nodeId] : null;
  }

  function mistakeCount(chapterIndex) {
    if (!state) return 0;
    return state.mistakes.filter(
      (item) => chapterIndex == null || item.chapterIndex === chapterIndex
    ).length;
  }

  function mistakesIn(chapterIndex) {
    if (!state) return [];
    return state.mistakes.filter((item) => item.chapterIndex === chapterIndex);
  }

  function mistakeCard(item, index) {
    const chapter = STORY.chapters[item.chapterIndex];
    const chosen = item.chosen ? formatText(t(item.chosen)) : "";
    const why = item.why ? formatText(t(item.why)) : "";
    const fix = item.fix ? formatText(t(item.fix)) : "";
    const fixWhy = item.fixWhy ? formatText(t(item.fixWhy)) : "";
    return (
      `<li class="mistake-item">` +
      `<div class="mistake-head"><span class="mistake-num">${index + 1}</span>` +
      `<span class="mistake-ch">${escapeHTML(t(ui.chapter))} ${escapeHTML(chapter ? chapter.number : "?")} · ${escapeHTML(chapter ? t(chapter.title) : "")}</span></div>` +
      `<p class="mistake-chosen"><b>${escapeHTML(t(ui.yourChoice))}</b><span>${chosen}</span></p>` +
      `<p class="mistake-why"><b>${escapeHTML(t(ui.mistakeWhyLabel))}</b><span>${why}</span></p>` +
      (fix
        ? `<p class="mistake-fix"><b>${escapeHTML(t(ui.correctChoice))}</b><span>${fix}${fixWhy ? " — " + fixWhy : ""}</span></p>`
        : "") +
      `</li>`
    );
  }

  function resolveSpeaker(speaker) {
    if (!speaker) return { label: "", tone: "narrator" };
    if (typeof speaker === "string") {
      const cast = STORY.cast[speaker];
      if (cast) return { label: t(cast), tone: cast.tone || "narrator" };
      return { label: speaker, tone: "narrator" };
    }
    return { label: t(speaker), tone: speaker.tone || "narrator" };
  }

  /* ------------------------------------------------------------
   * Effects & navigation
   * ------------------------------------------------------------ */

  function pushLog(text, correct) {
    if (!text) return;
    state.log.push({
      chapterIndex: state.chapterIndex,
      text: text,
      correct: correct !== false
    });
    if (state.log.length > 40) state.log.shift();
  }

  function applyEffects(effects, correct) {
    if (!effects) return;
    if (typeof effects.sanity === "number") {
      state.sanity = clamp(state.sanity + effects.sanity, 0, 100);
    }
    if (typeof effects.time === "number") {
      state.time = Math.max(0, state.time + effects.time);
    }
    if (effects.log) pushLog(effects.log, correct);
  }

  function choose(index) {
    const node = currentNode();
    const choice = node && node.choices && node.choices[index];
    if (!choice) return;
    const correct = choice.correct === true;

    if (!correct) {
      const right = node.choices.find((option) => option.correct === true);
      state.mistakes.push({
        chapterIndex: state.chapterIndex,
        nodeId: state.nodeId,
        chosen: choice.text,
        why: choice.why || null,
        fix: right ? right.text : null,
        fixWhy: right && right.why ? right.why : null
      });
    }

    if (choice.effects) applyEffects(choice.effects, correct);
    if (choice.log) pushLog(choice.log, correct);
    goTo(choice.next);
  }

  function goTo(nodeId) {
    const chapter = currentChapter();
    const nextNode = chapter.nodes[nodeId];
    if (!nextNode) {
      console.error("UNLUCKY RUST: missing node", chapter.id, nodeId);
      return;
    }
    if (nextNode.effects) applyEffects(nextNode.effects, true);
    state.nodeId = nodeId;

    if (nextNode.type === "chapterEnd") {
      const chapterPassed = mistakeCount(state.chapterIndex) === 0;
      recordChapterResult(state.chapterIndex, chapterPassed);
      overlay = { type: "chapterEnd", chapterIndex: state.chapterIndex };
      save();
      renderAll();
      return;
    }

    overlay = null;
    save();
    renderAll();
  }

  function startChapter(index, skipConfirm) {
    const chapter = STORY.chapters[index];
    if (!chapter) return;
    const progress = loadProgress();
    if (index >= progress.unlocked) return;
    if (!skipConfirm && readSave() && !window.confirm(t(ui.confirmSelect))) return;

    state = {
      chapterIndex: index,
      nodeId: chapter.start,
      sanity: 100,
      time: 0,
      log: [],
      mistakes: []
    };
    overlay = { type: "chapterIntro", chapterIndex: index };
    screen = "game";
    menuOpen = false;
    save();
    renderAll();
  }

  function startNewGame() {
    startChapter(0, true);
  }

  function continueGame() {
    const saved = readSave();
    if (!saved) {
      goToSelect();
      return;
    }
    state = {
      chapterIndex: saved.chapterIndex,
      nodeId: saved.nodeId,
      sanity: saved.sanity,
      time: saved.time,
      log: saved.log,
      mistakes: saved.mistakes
    };
    overlay = saved.overlay;
    screen = "game";
    menuOpen = false;
    renderAll();
  }

  function goToSelect() {
    menuOpen = false;
    screen = "select";
    renderAll();
  }

  function enterChapter() {
    if (!overlay || overlay.type !== "chapterIntro") return;
    overlay = null;
    save();
    renderAll();
  }

  function advanceChapter() {
    if (!overlay || overlay.type !== "chapterEnd") return;
    const currentIndex = overlay.chapterIndex;
    const chapterPassed = mistakeCount(currentIndex) === 0;
    const progress = loadProgress();

    // Every chapter cleared and this run is still perfect: the good ending is ready.
    // Otherwise keep going through the remaining chapters of this run.
    if (currentIndex + 1 < STORY.chapters.length) {
      if (chapterPassed && progress.cleared && mistakeCount() === 0) {
        overlay = null;
        screen = "ending";
        clearSave();
        renderAll();
        return;
      }
      state.chapterIndex = currentIndex + 1;
      state.nodeId = STORY.chapters[state.chapterIndex].start;
      overlay = { type: "chapterIntro", chapterIndex: state.chapterIndex };
      save();
      renderAll();
      return;
    }

    overlay = null;
    screen = "ending";
    clearSave();
    renderAll();
  }

  function backToTitle() {
    menuOpen = false;
    screen = "start";
    renderAll();
  }

  function setLangPref(pref) {
    if (pref !== "auto" && pref !== "zh" && pref !== "en") return;
    langPref = pref;
    lang = resolveLang(pref);
    try {
      localStorage.setItem(LANG_KEY, pref);
    } catch (error) {
      /* Ignore. */
    }
    renderAll();
  }

  /* ------------------------------------------------------------
   * Rendering
   * ------------------------------------------------------------ */

  function applyStaticText() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = `${t(STORY.meta.title)} · UNLUCKY RUST`;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (ui[key]) el.textContent = t(ui[key]);
    });

    document.querySelectorAll(".js-lang-option").forEach((button) => {
      const active = button.dataset.langOption === langPref;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    applyTheme();
  }

  function renderStart() {
    const saved = readSave();
    const progress = loadProgress();

    els.btnContinueSave.hidden = !saved;
    els.btnNew.hidden = !saved;
    els.btnStart.classList.toggle("btn-primary", !saved);
    els.btnStart.classList.toggle("btn-ghost", !!saved);
    els.btnStartLabel.textContent = saved ? t(ui.selectChapter) : t(ui.start);
    if (els.clearedBadge) els.clearedBadge.hidden = !progress.cleared;

    if (saved) {
      const chapter = STORY.chapters[saved.chapterIndex];
      els.continueDetail.textContent = `${chapter.number} · ${t(chapter.title)}`;
    }
  }

  function renderSelect() {
    const progress = loadProgress();
    const total = STORY.chapters.length;
    const clearedCount = STORY.chapters.filter((chapter) => progress.best[chapter.id] === "cleared").length;

    els.selectProgressText.textContent = `${clearedCount} / ${total}`;
    els.selectProgressFill.style.width = `${(clearedCount / total) * 100}%`;
    els.selectStatus.textContent = progress.cleared ? t(ui.overallCleared) : t(ui.overallNotCleared);
    els.selectStatus.className = `select-status ${progress.cleared ? "is-cleared" : "is-open"}`;
    els.btnSelectContinue.hidden = !readSave();

    els.chapterGrid.innerHTML = STORY.chapters
      .map((chapter, index) => {
        const unlocked = index < progress.unlocked;
        const best = progress.best[chapter.id];
        let statusLabel = t(ui.unlocked);
        let statusClass = "is-unlocked";
        if (!unlocked) {
          statusLabel = t(ui.locked);
          statusClass = "is-locked";
        } else if (best === "cleared") {
          statusLabel = t(ui.statusCleared);
          statusClass = "is-cleared";
        } else if (best === "failed") {
          statusLabel = t(ui.statusFailed);
          statusClass = "is-failed";
        }

        const buttonLabel = !unlocked
          ? t(ui.locked)
          : best === "cleared"
            ? t(ui.replayChapter)
            : t(ui.playChapter);

        return (
          `<article class="level-card ${statusClass}" data-chapter-index="${index}">` +
          `<div class="level-top">` +
          `<span class="level-num">${escapeHTML(chapter.number)}</span>` +
          `<span class="level-status">${escapeHTML(statusLabel)}</span>` +
          `</div>` +
          `<h2 class="level-title">${escapeHTML(t(chapter.title))}</h2>` +
          `<p class="level-tagline">${formatText(t(chapter.tagline))}</p>` +
          `<div class="level-meta">` +
          `<span>${escapeHTML(t(ui.time))} ${escapeHTML(formatTime(chapter.minutes || 0))}</span>` +
          `<span>${escapeHTML(t(ui.mistakes))} 0</span>` +
          `</div>` +
          `<p class="level-goal">${formatText(t(chapter.goal))}</p>` +
          `<button class="btn ${unlocked ? (best === "cleared" ? "btn-ghost" : "btn-primary") : "btn-locked"} level-btn" type="button" data-start-chapter="${index}" ${unlocked ? "" : "disabled"}>` +
          `${unlocked ? `<span>${escapeHTML(buttonLabel)}</span><span class="key">Enter</span>` : `<span>${escapeHTML(buttonLabel)}</span>`}` +
          `</button>` +
          (unlocked ? "" : `<p class="level-lock">${escapeHTML(t(ui.lockedHint))}</p>`) +
          `</article>`
        );
      })
      .join("");
  }

  function updateStats() {
    els.sanityValue.textContent = String(state.sanity);
    els.sanityFill.style.width = `${state.sanity}%`;
    els.sanityFill.classList.toggle("low", state.sanity <= 25);
    els.timeValue.textContent = formatTime(state.time);
  }

  function updateProgress(node) {
    const chapter = currentChapter();
    const keys = Object.keys(chapter.nodes);
    const index = Math.max(0, keys.indexOf(state.nodeId));
    const fraction =
      node.type === "chapterEnd" ? 1 : index / Math.max(1, keys.length - 1);
    const percent = ((state.chapterIndex + fraction) / STORY.chapters.length) * 100;
    els.progressFill.style.width = `${clamp(percent, 0, 100)}%`;
  }

  function renderGame() {
    const chapter = currentChapter();
    const node = currentNode() || {};

    els.chapterChip.innerHTML =
      `<span class="chip-ch">${escapeHTML(t(ui.chapter))} ${escapeHTML(chapter.number)} / ${String(STORY.chapters.length).padStart(2, "0")}</span>` +
      `<span class="chip-sep">·</span>` +
      `<span class="chip-title">${escapeHTML(t(chapter.title))}</span>`;

    els.windowTitle.textContent = t(ui.windowTitle).replace("{n}", chapter.number);

    const speaker = resolveSpeaker(node.speaker);
    els.speaker.textContent = speaker.label;
    els.speaker.className = `speaker tone-${speaker.tone}`;
    els.speaker.hidden = !speaker.label;

    els.dialogue.innerHTML = node.text ? formatText(t(node.text)) : "";

    els.choices.innerHTML = "";
    if (node.choices && node.choices.length) {
      node.choices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice";
        button.dataset.index = String(index);
        button.innerHTML =
          `<span class="choice-key">${index + 1}</span>` +
          `<span class="choice-text">${formatText(t(choice.text))}</span>` +
          `<span class="choice-arrow" aria-hidden="true">→</span>`;
        els.choices.appendChild(button);
      });
    }

    const showContinue = !!node.next && !node.choices;
    els.continueRow.hidden = !showContinue;
    els.continueLabel.textContent = t(ui.continueBtn);

    els.objectiveTitle.textContent = t(chapter.title);
    els.objectiveGoal.innerHTML = formatText(t(chapter.goal));

    const logs = state.log.slice().reverse().slice(0, 8);
    els.logCount.textContent = String(state.log.length);
    if (!logs.length) {
      els.logList.innerHTML = `<li class="log-empty">${formatText(t(ui.noLog))}</li>`;
    } else {
      els.logList.innerHTML = logs
        .map((entry) => {
          const logChapter = STORY.chapters[entry.chapterIndex] || chapter;
          return (
            `<li class="log-item">` +
            `<span class="log-ch">${escapeHTML(logChapter.number)}</span>` +
            `<span class="log-text">${formatText(t(entry.text))}</span>` +
            `</li>`
          );
        })
        .join("");
    }

    updateStats();
    updateProgress(node);
    renderOverlay();
  }

  function renderOverlay() {
    if (!overlay || screen !== "game") {
      els.overlay.hidden = true;
      els.overlay.innerHTML = "";
      return;
    }

    const chapter = STORY.chapters[overlay.chapterIndex];
    els.overlay.hidden = false;

    if (overlay.type === "chapterIntro") {
      els.overlay.innerHTML =
        `<div class="overlay-card chapter-card" role="dialog" aria-modal="true" aria-labelledby="overlay-title">` +
        `<div class="overlay-top"><span class="eyebrow">${escapeHTML(t(ui.chapterIntro))}</span>` +
        `<span class="badge badge-ready">${escapeHTML(t(ui.readyBadge))}</span></div>` +
        `<div class="chapter-number" aria-hidden="true">${escapeHTML(chapter.number)}</div>` +
        `<h2 id="overlay-title" class="overlay-title">${escapeHTML(t(chapter.title))}</h2>` +
        `<p class="overlay-tagline">${formatText(t(chapter.tagline))}</p>` +
        `<div class="goal-box"><span>${escapeHTML(t(ui.goal))}</span><p>${formatText(t(chapter.goal))}</p></div>` +
        `<div class="overlay-actions">` +
        `<button class="btn btn-primary btn-lg" id="overlay-enter" type="button">` +
        `<span>${escapeHTML(t(ui.enterChapter))}</span><span class="key">Enter</span>` +
        `</button>` +
        `</div>` +
        `</div>`;

      const enterButton = els.overlay.querySelector("#overlay-enter");
      if (enterButton) enterButton.addEventListener("click", enterChapter);
    } else {
      const isLast = overlay.chapterIndex === STORY.chapters.length - 1;
      const chapterMistakes = mistakeCount(overlay.chapterIndex);
      const chapterPassed = chapterMistakes === 0;
      const progress = loadProgress();
      const complete = chapter.complete || { title: chapter.title, text: chapter.tagline };

      const stamp = chapterPassed ? t(ui.chapterComplete) : t(ui.chapterFailed);
      const stampClass = chapterPassed ? "stamp" : "stamp stamp-fail";

      const runPerfect = mistakeCount() === 0;

      let note;
      let nextLabel;
      if (isLast) {
        if (progress.cleared && runPerfect) {
          note = `<p class="result-note result-note-pass">${escapeHTML(t(ui.perfectChapter))}</p>`;
          nextLabel = t(ui.viewGoodEnding);
        } else if (runPerfect) {
          note = `<p class="result-note result-note-fail">${escapeHTML(t(ui.chapterPassedNotCleared))}</p>`;
          nextLabel = t(ui.viewBadEnding);
        } else {
          note = `<p class="result-note result-note-fail">${escapeHTML(t(ui.runFailedNote))}</p>`;
          nextLabel = t(ui.viewBadEnding);
        }
      } else if (!chapterPassed) {
        note = `<p class="result-note result-note-fail">${escapeHTML(t(ui.unlockedNext))}</p>`;
        nextLabel = t(ui.unlockNext);
      } else if (progress.cleared && runPerfect) {
        note = `<p class="result-note result-note-pass">${escapeHTML(t(ui.perfectChapter))}</p>`;
        nextLabel = t(ui.viewGoodEnding);
      } else {
        note = `<p class="result-note result-note-pass">${escapeHTML(t(ui.perfectChapter))}</p>`;
        nextLabel = t(ui.nextChapter);
      }

      const chapterMistakeList = mistakesIn(overlay.chapterIndex);
      const mistakeBlock = chapterMistakeList.length
        ? `<div class="mistake-list">` +
          `<p class="mistake-list-label">${escapeHTML(t(ui.chapterMistakesLabel))}</p>` +
          `<ol class="mistake-items">${chapterMistakeList.map(mistakeCard).join("")}</ol>` +
          `</div>`
        : "";

      els.overlay.innerHTML =
        `<div class="overlay-card end-card" role="dialog" aria-modal="true" aria-labelledby="overlay-title">` +
        `<div class="${stampClass}">${escapeHTML(stamp)}</div>` +
        `<div class="chapter-number small" aria-hidden="true">${escapeHTML(chapter.number)}</div>` +
        `<h2 id="overlay-title" class="overlay-title">${escapeHTML(t(complete.title))}</h2>` +
        `<p class="overlay-tagline">${formatText(t(complete.text))}</p>` +
        note +
        `<div class="mini-stats">` +
        `<div><span>${escapeHTML(t(ui.sanity))}</span><b>${state.sanity}</b></div>` +
        `<div><span>${escapeHTML(t(ui.time))}</span><b>${formatTime(state.time)}</b></div>` +
        `<div><span>${escapeHTML(t(ui.mistakes))}</span><b class="${chapterMistakes ? "stat-bad" : "stat-good"}">${chapterMistakes}</b></div>` +
        `</div>` +
        mistakeBlock +
        `<div class="overlay-actions">` +
        (chapterMistakes
          ? `<button class="btn btn-ghost btn-lg" id="overlay-replay" type="button">${escapeHTML(t(ui.replayChapter))}</button>`
          : "") +
        `<button class="btn btn-primary btn-lg" id="overlay-next" type="button">` +
        `<span>${escapeHTML(nextLabel)}</span><span class="key">Enter</span>` +
        `</button>` +
        `</div>` +
        `</div>`;

      const nextButton = els.overlay.querySelector("#overlay-next");
      if (nextButton) nextButton.addEventListener("click", advanceChapter);
      const replayButton = els.overlay.querySelector("#overlay-replay");
      if (replayButton) {
        replayButton.addEventListener("click", () => startChapter(overlay.chapterIndex, true));
      }
    }

    const primary = els.overlay.querySelector(".btn-primary") || els.overlay.querySelector("button");
    if (primary) {
      requestAnimationFrame(() => {
        if (document.body.contains(primary)) primary.focus({ preventScroll: true });
      });
    }
  }

  function renderEnding() {
    const progress = loadProgress();
    const currentMistakes = mistakeCount();
    // The game stays cleared in chapter select once both chapters have been
    // cleared, but the ending of *this* run is good only if it had no mistakes.
    const good = progress.cleared && currentMistakes === 0;
    const ending = good ? STORY.endings.good : STORY.endings.bad;

    els.endingTitle.textContent = t(ending.title);

    const clearedTime = STORY.chapters.reduce(
      (sum, chapter) => sum + (progress.best[chapter.id] === "cleared" ? chapter.minutes || 0 : 0),
      0
    );
    const missing = STORY.chapters.filter((chapter) => progress.best[chapter.id] !== "cleared");

    let body = t(ending.body).replace("{hours}", formatTime(clearedTime));
    if (!good) {
      const parts = [];
      if (currentMistakes > 0) {
        parts.push(t(ui.badReasonMistakes).replace("{mistakes}", String(currentMistakes)));
      }
      if (missing.length) {
        const joiner = lang === "zh" ? "、" : ", ";
        parts.push(
          t(ui.badReasonMissing).replace(
            "{chapters}",
            missing.map((chapter) => t(chapter.title)).join(joiner)
          )
        );
      }
      body = body.replace("{reason}", parts.join("\n"));
    }
    els.endingBody.innerHTML = formatText(body);

    if (els.endingMistakes) {
      if (good) {
        els.endingMistakes.innerHTML = "";
      } else {
        const items = state && state.mistakes.length ? state.mistakes : [];
        const list = items.length
          ? `<ol class="mistake-items">${items.map(mistakeCard).join("")}</ol>`
          : `<p class="ending-no-mistakes">${escapeHTML(t(ui.endingNoMistakes))}</p>`;
        const missingBlock = missing.length
          ? `<p class="ending-missing"><b>${escapeHTML(t(ui.endingMissing))}</b><span>${escapeHTML(
              missing.map((chapter) => `${chapter.number} · ${t(chapter.title)}`).join(lang === "zh" ? "、" : ", ")
            )}</span></p>`
          : "";
        els.endingMistakes.innerHTML =
          `<div class="mistake-list ending-mistake-list">` +
          `<p class="mistake-list-label">${escapeHTML(t(ui.endingMistakesLabel))}</p>` +
          list +
          missingBlock +
          `</div>`;
      }
    }

    const shownTime = good ? clearedTime : state ? state.time : 0;

    const stats = [
      { label: t(ui.time), value: formatTime(shownTime), tone: "rust" },
      { label: t(ui.sanity), value: state ? `${state.sanity} / 100` : "—", tone: "green" },
      { label: t(ui.mistakes), value: state ? String(currentMistakes) : "—", tone: good ? "green" : "red" },
      { label: t(ui.clearStatus), value: good ? t(ui.cleared) : t(ui.notCleared), tone: good ? "good" : "red" }
    ];

    els.endingStats.innerHTML = stats
      .map(
        (item) =>
          `<div class="ending-stat ending-stat-${item.tone}">` +
          `<span>${escapeHTML(item.label)}</span>` +
          `<b>${escapeHTML(item.value)}</b>` +
          `</div>`
      )
      .join("");

    els.screenEnding.classList.toggle("is-good", good);
    els.screenEnding.classList.toggle("is-bad", !good);
  }

  function renderAll() {
    applyStaticText();

    els.screenStart.hidden = screen !== "start";
    els.screenSelect.hidden = screen !== "select";
    els.screenGame.hidden = screen !== "game";
    els.screenEnding.hidden = screen !== "ending";
    document.body.dataset.screen = screen;

    if (screen !== "game") {
      if (screen === "ending") overlay = null;
      els.overlay.hidden = true;
      els.overlay.innerHTML = "";
    }

    if (screen === "start") renderStart();
    if (screen === "select") renderSelect();
    if (screen === "game") renderGame();
    if (screen === "ending") renderEnding();

    const showMenu = screen === "game" && menuOpen;
    els.menuPanel.hidden = !showMenu;
    els.menuToggle.setAttribute("aria-expanded", showMenu ? "true" : "false");
  }

  /* ------------------------------------------------------------
   * Events
   * ------------------------------------------------------------ */

  els.btnStart.addEventListener("click", goToSelect);

  els.btnNew.addEventListener("click", () => {
    if (window.confirm(t(ui.confirmNew))) startNewGame();
  });

  els.btnContinueSave.addEventListener("click", continueGame);
  els.btnSelectContinue.addEventListener("click", continueGame);
  els.btnSelectBack.addEventListener("click", backToTitle);

  els.chapterGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-start-chapter]");
    if (!button || button.disabled) return;
    startChapter(Number(button.dataset.startChapter), false);
  });

  els.btnContinue.addEventListener("click", () => {
    const node = currentNode();
    if (node && node.next) goTo(node.next);
  });

  els.choices.addEventListener("click", (event) => {
    const button = event.target.closest("[data-index]");
    if (button) choose(Number(button.dataset.index));
  });

  document.querySelectorAll(".js-lang-option").forEach((button) => {
    button.addEventListener("click", () => setLangPref(button.dataset.langOption));
  });

  document.querySelectorAll(".js-theme-toggle").forEach((button) => {
    button.addEventListener("click", toggleTheme);
  });

  window.addEventListener("languagechange", () => {
    if (langPref !== "auto") return;
    lang = resolveLang("auto");
    renderAll();
  });

  els.brandHome.addEventListener("click", (event) => {
    event.preventDefault();
    backToTitle();
  });

  els.menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    menuOpen = !menuOpen;
    renderAll();
  });

  document.addEventListener("click", (event) => {
    if (!menuOpen) return;
    if (els.menuPanel.contains(event.target) || els.menuToggle.contains(event.target)) return;
    menuOpen = false;
    renderAll();
  });

  els.menuSelect.addEventListener("click", goToSelect);
  els.menuTitle.addEventListener("click", backToTitle);

  els.menuRestart.addEventListener("click", () => {
    menuOpen = false;
    if (window.confirm(t(ui.confirmRestart))) startNewGame();
    else renderAll();
  });

  els.btnEndingAgain.addEventListener("click", startNewGame);

  els.btnEndingSelect.addEventListener("click", () => {
    state = null;
    overlay = null;
    goToSelect();
  });

  els.btnEndingTitle.addEventListener("click", () => {
    state = null;
    overlay = null;
    screen = "start";
    renderAll();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) {
      menuOpen = false;
      renderAll();
      return;
    }

    const isButton = event.target && event.target.tagName === "BUTTON";
    const isConfirmKey = event.key === "Enter" || event.key === " ";

    if (screen === "start" && isConfirmKey && !isButton) {
      event.preventDefault();
      if (readSave()) continueGame();
      else goToSelect();
      return;
    }

    if (screen === "select" && event.key === "Escape") {
      backToTitle();
      return;
    }

    if (screen === "ending" && isConfirmKey && !isButton) {
      event.preventDefault();
      startNewGame();
      return;
    }

    if (screen !== "game") return;

    if (overlay) {
      if (isConfirmKey && !isButton) {
        event.preventDefault();
        const primary = els.overlay.querySelector(".btn-primary");
        if (primary) primary.click();
      }
      return;
    }

    const node = currentNode();
    if (!node) return;

    if (node.choices) {
      if (/^[1-9]$/.test(event.key)) {
        const index = Number(event.key) - 1;
        if (index < node.choices.length) {
          event.preventDefault();
          choose(index);
        }
      }
      return;
    }

    if (node.next && isConfirmKey && !isButton) {
      event.preventDefault();
      goTo(node.next);
    }
  });

  /* ------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------ */

  renderAll();
})();
