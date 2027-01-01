/*
 * UNLUCKY RUST — localStorage: chapter progress and the current run
 */
(function (UR) {
  "use strict";

  const { clamp } = UR.dom;

  function defaultProgress() {
    return { v: 1, unlocked: 1, best: {}, cleared: false };
  }

  function loadProgress() {
    const base = defaultProgress();
    const story = UR.story;
    try {
      const raw = localStorage.getItem(UR.KEYS.progress);
      if (!raw) return base;
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object") return base;
      base.unlocked = clamp(
        Number.isFinite(data.unlocked) ? Math.floor(data.unlocked) : 1,
        1,
        story.chapters.length
      );
      story.chapters.forEach((chapter) => {
        const value = data.best && data.best[chapter.id];
        base.best[chapter.id] = value === "cleared" || value === "failed" ? value : null;
      });
      base.cleared = story.chapters.every((chapter) => base.best[chapter.id] === "cleared");
      return base;
    } catch (error) {
      return base;
    }
  }

  function saveProgress(next) {
    try {
      localStorage.setItem(UR.KEYS.progress, JSON.stringify(next));
    } catch (error) {
      /* Ignore quota / privacy mode failures. */
    }
    return next;
  }

  function recordChapterResult(chapterIndex, passed) {
    const story = UR.story;
    const chapter = story.chapters[chapterIndex];
    const next = loadProgress();
    if (passed) {
      next.best[chapter.id] = "cleared";
    } else if (next.best[chapter.id] !== "cleared") {
      next.best[chapter.id] = "failed";
    }
    next.unlocked = Math.max(next.unlocked, Math.min(story.chapters.length, chapterIndex + 2));
    next.cleared = story.chapters.every((item) => next.best[item.id] === "cleared");
    return saveProgress(next);
  }

  function biText(value) {
    return value && typeof value.zh === "string" && typeof value.en === "string"
      ? { zh: value.zh, en: value.en }
      : null;
  }

  function readSave() {
    try {
      const raw = localStorage.getItem(UR.KEYS.save);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || data.v !== 1) return null;
      const chapter = UR.story.chapters[data.chapterIndex];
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

      const screens = chapter.screens || {};
      let screenNode = null;
      if (typeof data.screenNode === "string" && screens[data.screenNode]) {
        screenNode = data.screenNode;
      } else if (screens[nodeId]) {
        screenNode = nodeId;
      }

      const savedOverlay =
        data.overlay &&
        (data.overlay.type === "chapterIntro" || data.overlay.type === "chapterEnd") &&
        data.overlay.chapterIndex === data.chapterIndex
          ? { type: data.overlay.type, chapterIndex: data.overlay.chapterIndex }
          : null;

      return {
        chapterIndex: data.chapterIndex,
        nodeId,
        screenNode,
        sanity: clamp(Number.isFinite(data.sanity) ? data.sanity : 100, 0, 100),
        time: Math.max(0, Number.isFinite(data.time) ? data.time : 0),
        log: Array.isArray(data.log)
          ? data.log
              .filter((entry) => entry && typeof entry.chapterIndex === "number" && biText(entry.text))
              .map((entry) => ({
                chapterIndex: entry.chapterIndex,
                text: biText(entry.text),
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
    const run = UR.state.run;
    if (!run) return;
    try {
      localStorage.setItem(
        UR.KEYS.save,
        JSON.stringify({
          v: 1,
          chapterIndex: run.chapterIndex,
          nodeId: run.nodeId,
          screenNode: run.screenNode,
          sanity: run.sanity,
          time: run.time,
          log: run.log,
          mistakes: run.mistakes,
          overlay: UR.state.overlay
            ? { type: UR.state.overlay.type, chapterIndex: UR.state.overlay.chapterIndex }
            : null
        })
      );
    } catch (error) {
      /* Ignore quota / privacy mode failures. */
    }
  }

  function clearSave() {
    try {
      localStorage.removeItem(UR.KEYS.save);
    } catch (error) {
      /* Ignore. */
    }
  }

  function resetAll() {
    try {
      localStorage.removeItem(UR.KEYS.save);
      localStorage.removeItem(UR.KEYS.progress);
    } catch (error) {
      /* Ignore. */
    }
  }

  UR.storage = { loadProgress, saveProgress, recordChapterResult, readSave, save, clearSave, resetAll };
})((window.UR = window.UR || {}));
