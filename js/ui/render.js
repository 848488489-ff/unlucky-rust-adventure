/*
 * UNLUCKY RUST — rendering: start, chapter select, game, overlays, ending
 */
(function (UR) {
  "use strict";

  const { els, escapeHTML, formatText, clamp, formatTime } = UR.dom;
  const { t } = UR.i18n;
  const S = UR.state;

  function renderStart() {
    const ui = UR.story.ui;
    const saved = UR.storage.readSave();
    const progress = UR.storage.loadProgress();

    els.btnContinueSave.hidden = !saved;
    els.btnNew.hidden = !saved;
    els.btnStart.classList.toggle("btn-primary", !saved);
    els.btnStart.classList.toggle("btn-ghost", !!saved);
    els.btnStartLabel.textContent = saved ? t(ui.selectChapter) : t(ui.start);
    if (els.clearedBadge) els.clearedBadge.hidden = !progress.cleared;

    if (saved) {
      const chapter = UR.story.chapters[saved.chapterIndex];
      els.continueDetail.textContent = `${chapter.number} · ${t(chapter.title)}`;
    }
  }

  function renderSelect() {
    const story = UR.story;
    const ui = story.ui;
    const progress = UR.storage.loadProgress();
    const total = story.chapters.length;
    const clearedCount = story.chapters.filter(
      (chapter) => progress.best[chapter.id] === "cleared"
    ).length;

    els.selectProgressText.textContent = `${clearedCount} / ${total}`;
    els.selectProgressFill.style.width = `${(clearedCount / total) * 100}%`;
    els.selectStatus.textContent = progress.cleared ? t(ui.overallCleared) : t(ui.overallNotCleared);
    els.selectStatus.className = `select-status ${progress.cleared ? "is-cleared" : "is-open"}`;
    els.btnSelectContinue.hidden = !UR.storage.readSave();

    els.chapterGrid.innerHTML = story.chapters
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
    els.sanityValue.textContent = String(S.run.sanity);
    els.sanityFill.style.width = `${S.run.sanity}%`;
    els.sanityFill.classList.toggle("low", S.run.sanity <= 25);
    els.timeValue.textContent = formatTime(S.run.time);
  }

  function updateProgress(node) {
    const chapter = UR.flow.currentChapter();
    const keys = Object.keys(chapter.nodes);
    const index = Math.max(0, keys.indexOf(S.run.nodeId));
    const fraction = node.type === "chapterEnd" ? 1 : index / Math.max(1, keys.length - 1);
    const percent = ((S.run.chapterIndex + fraction) / UR.story.chapters.length) * 100;
    els.progressFill.style.width = `${clamp(percent, 0, 100)}%`;
  }

  function renderGame() {
    const story = UR.story;
    const ui = story.ui;
    const chapter = UR.flow.currentChapter();
    const node = UR.flow.currentNode() || {};

    els.chapterChip.innerHTML =
      `<span class="chip-ch">${escapeHTML(t(ui.chapter))} ${escapeHTML(chapter.number)} / ${String(story.chapters.length).padStart(2, "0")}</span>` +
      `<span class="chip-sep">·</span>` +
      `<span class="chip-title">${escapeHTML(t(chapter.title))}</span>`;

    els.windowTitle.textContent = t(ui.windowTitle).replace("{n}", chapter.number);

    UR.sim.render();

    const speaker = UR.flow.resolveSpeaker(node.speaker);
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

    const logs = S.run.log.slice().reverse().slice(0, 8);
    els.logCount.textContent = String(S.run.log.length);
    if (!logs.length) {
      els.logList.innerHTML = `<li class="log-empty">${formatText(t(ui.noLog))}</li>`;
    } else {
      els.logList.innerHTML = logs
        .map((entry) => {
          const logChapter = story.chapters[entry.chapterIndex] || chapter;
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
    const story = UR.story;
    const ui = story.ui;
    if (!S.overlay || S.screen !== "game") {
      els.overlay.hidden = true;
      els.overlay.innerHTML = "";
      return;
    }

    const chapter = story.chapters[S.overlay.chapterIndex];
    els.overlay.hidden = false;

    if (S.overlay.type === "chapterIntro") {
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
      if (enterButton) enterButton.addEventListener("click", UR.flow.enterChapter);
    } else {
      const isLast = S.overlay.chapterIndex === story.chapters.length - 1;
      const chapterMistakes = UR.flow.mistakeCount(S.overlay.chapterIndex);
      const chapterPassed = chapterMistakes === 0;
      const progress = UR.storage.loadProgress();
      const complete = chapter.complete || { title: chapter.title, text: chapter.tagline };

      const stamp = chapterPassed ? t(ui.chapterComplete) : t(ui.chapterFailed);
      const stampClass = chapterPassed ? "stamp" : "stamp stamp-fail";

      const runPerfect = UR.flow.mistakeCount() === 0;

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

      const chapterMistakeList = UR.flow.mistakesIn(S.overlay.chapterIndex);
      const mistakeBlock = chapterMistakeList.length
        ? `<div class="mistake-list">` +
          `<p class="mistake-list-label">${escapeHTML(t(ui.chapterMistakesLabel))}</p>` +
          `<ol class="mistake-items">${chapterMistakeList.map(UR.flow.mistakeCard).join("")}</ol>` +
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
        `<div><span>${escapeHTML(t(ui.sanity))}</span><b>${S.run.sanity}</b></div>` +
        `<div><span>${escapeHTML(t(ui.time))}</span><b>${formatTime(S.run.time)}</b></div>` +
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
      if (nextButton) nextButton.addEventListener("click", UR.flow.advanceChapter);
      const replayButton = els.overlay.querySelector("#overlay-replay");
      if (replayButton) {
        replayButton.addEventListener("click", () =>
          UR.flow.startChapter(S.overlay.chapterIndex, true)
        );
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
    const story = UR.story;
    const ui = story.ui;
    const progress = UR.storage.loadProgress();
    const currentMistakes = UR.flow.mistakeCount();
    // The game stays cleared in chapter select once every chapter has been
    // cleared, but the ending of *this* run is good only if it had no mistakes.
    const good = progress.cleared && currentMistakes === 0;
    const ending = good ? story.endings.good : story.endings.bad;

    els.endingTitle.textContent = t(ending.title);

    const clearedTime = story.chapters.reduce(
      (sum, chapter) => sum + (progress.best[chapter.id] === "cleared" ? chapter.minutes || 0 : 0),
      0
    );
    const missing = story.chapters.filter((chapter) => progress.best[chapter.id] !== "cleared");

    let body = t(ending.body).replace("{hours}", formatTime(clearedTime));
    if (!good) {
      const parts = [];
      if (currentMistakes > 0) {
        parts.push(t(ui.badReasonMistakes).replace("{mistakes}", String(currentMistakes)));
      }
      if (missing.length) {
        const joiner = S.lang === "zh" ? "、" : ", ";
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
        const items = S.run && S.run.mistakes.length ? S.run.mistakes : [];
        const list = items.length
          ? `<ol class="mistake-items">${items.map(UR.flow.mistakeCard).join("")}</ol>`
          : `<p class="ending-no-mistakes">${escapeHTML(t(ui.endingNoMistakes))}</p>`;
        const missingBlock = missing.length
          ? `<p class="ending-missing"><b>${escapeHTML(t(ui.endingMissing))}</b><span>${escapeHTML(
              missing.map((chapter) => `${chapter.number} · ${t(chapter.title)}`).join(S.lang === "zh" ? "、" : ", ")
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

    const shownTime = good ? clearedTime : S.run ? S.run.time : 0;

    const stats = [
      { label: t(ui.time), value: formatTime(shownTime), tone: "rust" },
      { label: t(ui.sanity), value: S.run ? `${S.run.sanity} / 100` : "—", tone: "green" },
      { label: t(ui.mistakes), value: S.run ? String(currentMistakes) : "—", tone: good ? "green" : "red" },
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
    UR.i18n.applyStaticText();

    els.screenStart.hidden = S.screen !== "start";
    els.screenSelect.hidden = S.screen !== "select";
    els.screenGame.hidden = S.screen !== "game";
    els.screenEnding.hidden = S.screen !== "ending";
    document.body.dataset.screen = S.screen;

    if (S.screen !== "game") {
      if (S.screen === "ending") S.overlay = null;
      els.overlay.hidden = true;
      els.overlay.innerHTML = "";
    }

    if (S.screen === "start") renderStart();
    if (S.screen === "select") renderSelect();
    if (S.screen === "game") renderGame();
    if (S.screen === "ending") renderEnding();

    const showMenu = S.screen === "game" && S.menuOpen;
    els.menuPanel.hidden = !showMenu;
    els.menuToggle.setAttribute("aria-expanded", showMenu ? "true" : "false");
  }

  UR.renderAll = renderAll;
})((window.UR = window.UR || {}));
