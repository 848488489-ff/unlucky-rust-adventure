# UNLUCKY RUST · The Unlucky Rust Adventure

**English** · [中文](README.zh.md)

A bilingual, browser-only dialogue game about a brand-new computer, a very small task ("install Git"), and the unreasonable amount of time it takes to get from there to rewriting your own web backend in Rust.

**Three hundred chapters, and it is very long.** The standard playthrough totals 37,460 minutes (about 624h 20m), and every chapter hides tempting traps that are easy to fall into.

The first 15 chapters: install Git → install Rust → `cargo new` → configure the editor → fight the borrow checker → survive dependencies → find `link.exe` → tame async → ship it → go live → logs and monitoring → database trouble → login and secrets → the performance wall → release on autopilot. Then 85 chapters of production pitfalls (Cargo, Rust, HTTP, databases, ops, security) up to the v2.0 launch; 100 chapters of full rewrite, a GPL-3.0 license scare, Claude Code and AGENTS.md; and a final 100 chapters chronicling a failed attempt to rewrite part of a Minecraft Forge 1.8.9 PVP mod (auto quality + texture market) in Rust before giving up.

**Play online: <https://848488489-ff.github.io/unlucky-rust-adventure/>**

No install, no build step, no dependencies. Open the link above, or open the local `index.html`, and play.

---

## Play

1. Open the online play link <https://848488489-ff.github.io/unlucky-rust-adventure/>, or open the local `index.html`, in a modern browser (Chrome, Edge, Firefox, Safari).
2. Choose a language or theme if you want — the game starts in **Auto** language mode and the **white** theme.
3. Pick a chapter on the chapter select screen. Chapter 02 unlocks after you finish Chapter 01, even if you failed it.
4. Read the dialogue, pick an option, and try to get every choice right.

As you play, a **simulated screen** shows what is on the monitor at that moment — PowerShell, Command Prompt, VS Code, a Chrome-style browser window, Windows Task Manager, an installer, a security scan, and so on. It stays visible until a later scene replaces it, so terminal output and code live on the screen while the dialogue reacts to them.

The gear button on every screen opens **Settings**: switch language, switch between the white and dark theme, jump to Chapter Select or restart the current run (in game), or reset all progress.

The whole game is these files:

```text
index.html          page shell
css/                tokens.css · base.css · screens.css · responsive.css
data/               story.zh.js · story.en.js (JSON data for both languages)
js/core/            state.js · dom.js · i18n.js · theme.js · storage.js
js/ui/              render.js · sim.js (the simulated screen) · settings.js (settings dialog)
js/story.js         merges the two data files into one story object
js/flow.js          game flow: choices, chapters, endings
js/main.js          boot and event wiring
icon.svg            the SVG app icon (favicon, brand mark)
README.md           this file
README.zh.md        Chinese README
LICENSE             The Unlicense
```

All scripts are classic `<script>` files sharing the `window.UR` namespace, so the game runs straight from `file://` with no server and no build tool.

---

## Language: Auto by default

The default language setting is **Auto**. It follows your browser / system language:

- browser language starts with `zh` → Chinese
- anything else → English

At any time, use the `Auto · Chinese · English` buttons (on the start screen, on the chapter select screen, in the game top bar, on the ending screen, and inside Settings) to switch to Chinese or English immediately. Your choice is remembered in `localStorage`. Choosing `Auto` again returns control to the browser language.

Every piece of UI, story text and simulated-screen text exists in both Chinese and English.

---

## Theme: white by default

The game opens in the **pure white** theme. Click the moon / sun button next to the language switch (on every screen), or pick a theme in **Settings**, to toggle the **dark** theme; the choice is remembered in `localStorage` (`unlucky-rust-theme-v1`). Both themes share one set of stylesheets: the colours are CSS variables in `css/tokens.css` — `:root` for the white theme, `[data-theme="dark"]` for the dark one.

---

## Game rules

- There are **300 chapters** (chapters 01–15 as listed below, then 16–299 at 1h 50m each; chapters 16, 100, and 300 are 2h 20m):

  | # | Chapter | About | Canonical time |
  |---|---------|-------|----------------|
  | 01 | `install, Git` | install Git on Windows | 8h 25m |
  | 02 | `Hello Rust!` | install Rust and run `cargo run` | 10h 00m |
  | 03 | `cargo new` | start the backend rewrite | 4h 10m |
  | 04 | `VS Code's 32 Extensions` | editor, completion, modules | 4h 20m |
  | 05 | `Borrow Checker` | ownership, borrows, lifetimes | 14h 40m |
  | 06 | `Dependency Hell` | crates.io, axum, serde | 5h 45m |
  | 07 | `The Missing link.exe` | MSVC build tools | 8h 30m |
  | 08 | `The Async Abyss` | Tokio, concurrency, deadlocks | 11h 00m |
  | 09 | `Shipping It` | release build, DLLs, git | 8h 30m |
  | 10 | `Going Live` | server, systemd, firewall | 10h 00m |
  | 11 | `Logs & Monitoring` | tracing, redaction, health checks | 2h 50m |
  | 12 | `Database Trouble` | pool, bind, N+1, transactions | 3h 30m |
  | 13 | `Login & Secrets` | argon2, JWT secret, DTOs, rate limits | 3h 20m |
  | 14 | `The Performance Wall` | blocking IO, clones, profiling | 2h 40m |
  | 15 | `Release on Autopilot` | GitHub Actions, tests, atomic deploy | 2h 40m |

  Total: **37460 minutes ≈ 624h 20m**.
- **Chapter Select** lets you start any unlocked chapter at any time. Each chapter unlocks as soon as you reach the end of the previous one, even if you failed it.
- Choice points have exactly **one correct option** and one or more wrong options.
- **One wrong choice fails the chapter.** A failed chapter can never clear in that run.
  - A failed chapter still **unlocks the next chapter**, so you can keep reading and finish the story.
  - The run ends in the **Bad Ending**, and the clear status is `NOT CLEARED`.
- A chapter is **cleared** only when every choice in it was correct. The **Good Ending** (`CLEARED`) requires **all three hundred chapters cleared**.
- The start screen shows a `CLEARED` badge once all three hundred chapters are cleared.
- Wrong choices add small detours and change your **Sanity**; they do not block the story.
- Progress is stored in your browser's `localStorage`: the current run (`unlucky-rust-save-v1`), per-chapter results and unlocks (`unlucky-rust-progress-v1`), the language preference (`unlucky-rust-lang-v2`), and the theme (`unlucky-rust-theme-v1`). Use **Start Over** to reset the run, or **Settings → Reset All Progress** to clear unlocks, clear records and the current save (language and theme are kept).

---

## Why did I fail? (mistake explanations)

A wrong choice gives **no hint at the moment you make it** — the story just continues down that detour, the chapter is marked as failed and the run can no longer be cleared. The explanations come afterwards:

- **At the end of the chapter**, the result card lists every mistake made in that chapter — your choice, **what went wrong** (`why`) and the **correct answer** — and offers **Replay Chapter**.
- **At the ending**, the "Where it went wrong" section lists every mistake of the run (chapter, your choice, why it was wrong, the correct answer) and any chapters that are still not cleared.

Keyboard shortcuts:

- `1` `2` `3` — pick a choice
- `Enter` / `Space` — continue, enter a chapter, advance a chapter card
- `Esc` — close Settings

---

## Editing the story

All content lives in the two data files:

- `data/story.zh.js` — Chinese text (and the structural fields: ids, `next`, `correct`, `minutes`, …)
- `data/story.en.js` — English text under the same keys

Each file is a **plain JSON payload wrapped in one JavaScript assignment**:

```js
window.UNLUCKY_DATA_ZH = { ... };
```

The wrapper exists because browsers block `fetch()` and ES modules on `file://`; `js/story.js` reads both globals and merges them into one bilingual `window.UR.story` object. Edit only the JSON inside the two files, and keep their keys and structure identical — every Chinese text field needs its English counterpart at the same path.

A dialogue node:

```json
"ch2-001": {
  "speaker": "narrator",
  "text": "中文文本",
  "next": "ch2-002"
}
```

A choice node:

```json
"ch2-009": {
  "speaker": "narrator",
  "text": "……",
  "choices": [
    {
      "text": "正确选项",
      "next": "ch2-010a",
      "correct": true,
      "effects": { "sanity": 3 },
      "log": "记录到折腾记录里的文字",
      "why": "为什么这样做是对的"
    },
    {
      "text": "错误选项",
      "next": "ch2-010b",
      "correct": false,
      "effects": { "sanity": -6 },
      "log": "……",
      "why": "为什么这样是错的"
    }
  ]
}
```

A chapter ending marker:

```json
"ch2-end": { "type": "chapterEnd" }
```

A simulated screen (`chapter.screens`, keyed by the node id where it appears):

```json
"screens": {
  "ch2-003": {
    "app": "claude",
    "badge": "CLI",
    "title": "Claude Code",
    "url": "",
    "lines": [
      ["cmd", "> 帮我装 Rust。要能跑 cargo 的那种。"],
      ["out", "模型: claude-legacy-2y"],
      ["warn", "claude-next   ★ 最新"]
    ]
  }
}
```

- Line kinds: `cmd`, `out`, `ok`, `err`, `warn`, `dim`, `bar`.
- `cmd` lines are split at the first `>` or `$ ` into a prompt and the command; `bar` lines start with `NN% label` and render a progress bar.
- `app` picks the look of the simulated window (`powershell`, `cmd`, `bash`, `vscode`, `claude`, `installer`, `uac`, `security`, `explorer`, `log`, ...). `browser` renders as a light Chrome-style window with a tab and address bar (using `url`), and `taskmgr` renders as a Windows Task Manager process list.
- A screen stays on the monitor until a later node defines its own screen. The current screen is saved with the run.

Useful details:

- `speaker` is a key in `cast` (`narrator`, `you`, `system`, `claude`, `kaspersky`, `fake`), or an inline `{ "zh", "en", "tone" }` object.
- `effects.time` is in **minutes** and is applied once when the node is entered.
- `effects.sanity` is clamped to `0–100`.
- Inline formatting in text: `` `code` `` and `**bold**`; new lines use `\n`.
- Every choice node must have exactly one `correct: true` option. Every option (correct or wrong) must have a bilingual `why`; it is shown in the chapter result and at the ending. The validator below checks both.
- Every chapter is tuned so that every path takes the same total time (see its `minutes`). The three hundred chapters add up to `37460` minutes (≈ 624h 20m).
- Endings are in `endings.good` and `endings.bad`. The good ending body supports `{hours}` (total cleared time); the bad ending body supports `{reason}`, which is filled with the mistakes made in the run and/or the chapters not cleared yet.

A quick structural check (Node.js, optional):

```bash
node -e "const fs=require('fs'),vm=require('vm');const c={window:{}};vm.createContext(c);for(const f of ['data/story.zh.js','data/story.en.js','js/story.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);const s=c.window.UR.story;console.log(s.chapters.length,'chapters',s.chapters.map(x=>Object.keys(x.nodes).length),'nodes');"
```

---

## Notes

- Runs directly from `file://`; no server is required. If your browser restricts `localStorage` for local files, the game still runs, but progress will not persist. Clearing your browser's site data also resets progress.
- The game is intentionally offline: no external fonts, images, analytics, or network calls.
- The story is a comedy; the "correct" choices are the ones that keep the canonical, very unlucky path on track. Wrong choices are tempting detours that still unlock the next chapter but prevent a clear — and each one explains itself.
- The page background is plain white (or dark) via CSS variables — no background images. The app icon is `icon.svg` (favicon and brand mark). No raster images, no network.
- Chinese README: [README.zh.md](README.zh.md)

## License

[The Unlicense](LICENSE) — public domain. Do whatever you want with it.
