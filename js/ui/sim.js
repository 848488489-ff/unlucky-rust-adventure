/*
 * UNLUCKY RUST — simulated screen
 * Renders the "what's on the monitor right now" panel for the current node
 * (PowerShell, cmd, VS Code, browser, installer, ...). The last screen stays
 * visible until a later node defines a new one.
 */
(function (UR) {
  "use strict";

  const { els, escapeHTML } = UR.dom;
  const { t } = UR.i18n;

  // "PS C:\Users\you> git --version" -> prompt + command
  function splitPrompt(text) {
    const match = /^(.*?(?:>|\$)\s)/.exec(text);
    if (!match) return { prompt: "", cmd: text };
    return { prompt: match[1], cmd: text.slice(match[1].length) };
  }

  function renderLine(line) {
    const kind = line[0];
    const text = t(line[1]);

    if (kind === "bar") {
      const match = /^(\d+)%\s*(.*)$/.exec(text);
      const pct = match ? Math.min(100, Math.max(0, Number(match[1]))) : 0;
      const label = match ? match[2] : text;
      return (
        `<div class="sim-line sim-bar-row">` +
        `<span class="sim-bar-label">${escapeHTML(label)}</span>` +
        `<span class="sim-bar-track"><i style="width:${pct}%"></i></span>` +
        `<span class="sim-bar-pct">${pct}%</span>` +
        `</div>`
      );
    }

    if (kind === "cmd") {
      const parts = splitPrompt(text);
      return (
        `<div class="sim-line sim-cmd">` +
        `<span class="sim-prompt">${escapeHTML(parts.prompt)}</span>` +
        `<span class="sim-cmd-text">${escapeHTML(parts.cmd)}</span>` +
        `</div>`
      );
    }

    const safeKind = /^[a-z]+$/.test(kind) ? kind : "out";
    return `<div class="sim-line sim-${safeKind}">${text ? escapeHTML(text) : "&nbsp;"}</div>`;
  }

  function currentScreen() {
    const run = UR.state.run;
    if (!run || !run.screenNode) return null;
    const chapter = UR.story.chapters[run.chapterIndex];
    const screens = (chapter && chapter.screens) || {};
    return screens[run.screenNode] || null;
  }

  function render() {
    const screen = currentScreen();
    if (!screen) {
      els.sim.hidden = true;
      els.simBody.innerHTML = "";
      els.simTitle.textContent = "";
      els.simBadge.textContent = "";
      els.simUrl.hidden = true;
      els.simUrl.textContent = "";
      return;
    }

    els.sim.hidden = false;
    els.sim.dataset.app = screen.app || "terminal";
    els.simTitle.textContent = t(screen.title);
    els.simBadge.textContent = screen.badge || "";
    const url = t(screen.url);
    els.simUrl.hidden = !url;
    els.simUrl.textContent = url;
    els.simBody.innerHTML = (screen.lines || []).map(renderLine).join("");
    els.simBody.scrollTop = els.simBody.scrollHeight;
  }

  UR.sim = { render };
})((window.UR = window.UR || {}));
