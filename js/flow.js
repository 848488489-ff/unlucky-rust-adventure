/*
 * UNLUCKY RUST — game flow: choose, move between nodes, start / finish chapters
 */
(function (UR) {
  "use strict";

  const { clamp, escapeHTML, formatText } = UR.dom;
  const { t } = UR.i18n;
  const S = UR.state;

  function currentChapter() {
    return S.run ? UR.story.chapters[S.run.chapterIndex] : null;
  }

  function currentNode() {
    const chapter = currentChapter();
    return chapter ? chapter.nodes[S.run.nodeId] : null;
  }

  function mistakeCount(chapterIndex) {
    if (!S.run) return 0;
    return S.run.mistakes.filter(
      (item) => chapterIndex == null || item.chapterIndex === chapterIndex
    ).length;
  }

  function mistakesIn(chapterIndex) {
    if (!S.run) return [];
    return S.run.mistakes.filter((item) => item.chapterIndex === chapterIndex);
  }

  function mistakeCard(item, index) {
    const chapter = UR.story.chapters[item.chapterIndex];
    const ui = UR.story.ui;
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
      const cast = UR.story.cast[speaker];
      if (cast) return { label: t(cast), tone: cast.tone || "narrator" };
      return { label: speaker, tone: "narrator" };
    }
    return { label: t(speaker), tone: speaker.tone || "narrator" };
  }

  function pushLog(text, correct) {
    if (!text) return;
    S.run.log.push({ chapterIndex: S.run.chapterIndex, text: text, correct: correct !== false });
    if (S.run.log.length > 40) S.run.log.shift();
  }

  function applyEffects(effects, correct) {
    if (!effects) return;
    if (typeof effects.sanity === "number") {
      S.run.sanity = clamp(S.run.sanity + effects.sanity, 0, 100);
    }
    if (typeof effects.time === "number") {
      S.run.time = Math.max(0, S.run.time + effects.time);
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
      S.run.mistakes.push({
        chapterIndex: S.run.chapterIndex,
        nodeId: S.run.nodeId,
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
    S.run.nodeId = nodeId;
    if (chapter.screens && chapter.screens[nodeId]) S.run.screenNode = nodeId;

    if (nextNode.type === "chapterEnd") {
      const chapterPassed = mistakeCount(S.run.chapterIndex) === 0;
      UR.storage.recordChapterResult(S.run.chapterIndex, chapterPassed);
      S.overlay = { type: "chapterEnd", chapterIndex: S.run.chapterIndex };
      UR.storage.save();
      UR.renderAll();
      return;
    }

    S.overlay = null;
    UR.storage.save();
    UR.renderAll();
  }

  function startScreenNode(chapter) {
    return chapter.screens && chapter.screens[chapter.start] ? chapter.start : null;
  }

  function startChapter(index, skipConfirm) {
    const chapter = UR.story.chapters[index];
    if (!chapter) return;
    const progress = UR.storage.loadProgress();
    if (index >= progress.unlocked) return;
    if (!skipConfirm && UR.storage.readSave() && !window.confirm(t(UR.story.ui.confirmSelect))) return;

    S.run = {
      chapterIndex: index,
      nodeId: chapter.start,
      screenNode: startScreenNode(chapter),
      sanity: 100,
      time: 0,
      log: [],
      mistakes: []
    };
    S.overlay = { type: "chapterIntro", chapterIndex: index };
    S.screen = "game";
    S.menuOpen = false;
    UR.storage.save();
    UR.renderAll();
  }

  function startNewGame() {
    startChapter(0, true);
  }

  function continueGame() {
    const saved = UR.storage.readSave();
    if (!saved) {
      goToSelect();
      return;
    }
    S.run = {
      chapterIndex: saved.chapterIndex,
      nodeId: saved.nodeId,
      screenNode: saved.screenNode,
      sanity: saved.sanity,
      time: saved.time,
      log: saved.log,
      mistakes: saved.mistakes
    };
    S.overlay = saved.overlay;
    S.screen = "game";
    S.menuOpen = false;
    UR.renderAll();
  }

  function goToSelect() {
    S.menuOpen = false;
    S.screen = "select";
    UR.renderAll();
  }

  function enterChapter() {
    if (!S.overlay || S.overlay.type !== "chapterIntro") return;
    S.overlay = null;
    UR.storage.save();
    UR.renderAll();
  }

  function advanceChapter() {
    if (!S.overlay || S.overlay.type !== "chapterEnd") return;
    const chapters = UR.story.chapters;
    const currentIndex = S.overlay.chapterIndex;
    const chapterPassed = mistakeCount(currentIndex) === 0;
    const progress = UR.storage.loadProgress();

    // Every chapter cleared and this run is still perfect: the good ending is ready.
    // Otherwise keep going through the remaining chapters of this run.
    if (currentIndex + 1 < chapters.length) {
      if (chapterPassed && progress.cleared && mistakeCount() === 0) {
        S.overlay = null;
        S.screen = "ending";
        UR.storage.clearSave();
        UR.renderAll();
        return;
      }
      S.run.chapterIndex = currentIndex + 1;
      S.run.nodeId = chapters[S.run.chapterIndex].start;
      S.run.screenNode = startScreenNode(chapters[S.run.chapterIndex]);
      S.overlay = { type: "chapterIntro", chapterIndex: S.run.chapterIndex };
      UR.storage.save();
      UR.renderAll();
      return;
    }

    S.overlay = null;
    S.screen = "ending";
    UR.storage.clearSave();
    UR.renderAll();
  }

  function backToTitle() {
    S.menuOpen = false;
    S.screen = "start";
    UR.renderAll();
  }

  UR.flow = {
    currentChapter,
    currentNode,
    mistakeCount,
    mistakesIn,
    mistakeCard,
    resolveSpeaker,
    choose,
    goTo,
    startChapter,
    startNewGame,
    continueGame,
    goToSelect,
    enterChapter,
    advanceChapter,
    backToTitle
  };
})((window.UR = window.UR || {}));
