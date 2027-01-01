# UNLUCKY RUST · The Unlucky Rust Adventure

**English** · [中文](README.zh.md)

A bilingual, browser-only dialogue game about a brand-new computer, a very small task ("install Git"), and the unreasonable amount of time it takes to get from there to rewriting your own web backend in Rust.

Ten chapters: install Git → install Rust → `cargo new` → configure the editor → fight the borrow checker → survive dependencies → find `link.exe` → tame async → ship it → go live.

No install, no build step, no dependencies. Open `index.html` and play.

---

## Play

1. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).
2. Choose a language or theme if you want — the game starts in **Auto** language mode and the **white** theme.
3. Pick a chapter on the chapter select screen. Chapter 02 unlocks after you finish Chapter 01, even if you failed it.
4. Read the dialogue, pick an option, and try to get every choice right.

The whole game is just these files:

```text
index.html      page shell
styles.css      visual design (white theme + dark theme)
story.js        all dialogue, choices, correct answers, endings
game.js         the small engine that runs story.js
icon.svg        the SVG app icon (favicon, brand mark)
README.md       this file
README.zh.md    Chinese README
LICENSE         The Unlicense
```

---

## Language: Auto by default

The default language setting is **Auto**. It follows your browser / system language:

- browser language starts with `zh` → Chinese
- anything else → English

At any time, use the `Auto · Chinese · EN` buttons (on the start screen, on the chapter select screen, in the game top bar, and on the ending screen) to switch to Chinese or English immediately. Your choice is remembered in `localStorage`. Choosing `Auto` again returns control to the browser language.

Every piece of UI and story text exists in both Chinese and English.

---

## Theme: white by default

The game opens in the **pure white** theme. Click the moon / sun button next to the language switch (on every screen) to toggle the **dark** theme; the choice is remembered in `localStorage` (`unlucky-rust-theme-v1`). Both themes share one stylesheet: the colours are CSS variables in `:root` (light) and `[data-theme="dark"]` (dark).

---

## Game rules

- There are **10 chapters**:

  | # | Chapter | About | Canonical time |
  |---|---------|-------|----------------|
  | 01 | `install, Git` | install Git on Windows | 8h 00m |
  | 02 | `Hello Rust!` | install Rust and run `cargo run` | 10h 00m |
  | 03 | `cargo new` | start the backend rewrite | 4h 10m |
  | 04 | `VS Code's 32 Extensions` | editor, completion, modules | 4h 20m |
  | 05 | `Borrow Checker` | ownership, borrows, lifetimes | 14h 40m |
  | 06 | `Dependency Hell` | crates.io, axum, serde | 5h 45m |
  | 07 | `The Missing link.exe` | MSVC build tools | 8h 30m |
  | 08 | `The Async Abyss` | Tokio, concurrency, deadlocks | 11h 00m |
  | 09 | `Shipping It` | release build, DLLs, git | 8h 30m |
  | 10 | `Going Live` | server, systemd, firewall | 10h 00m |

  Total: **5095 minutes ≈ 85 hours**.
- **Chapter Select** lets you start any unlocked chapter at any time. Each chapter unlocks as soon as you reach the end of the previous one, even if you failed it.
- Choice points have exactly **one correct option** and one or more wrong options.
- **One wrong choice fails the chapter.** A failed chapter can never clear in that run.
  - A failed chapter still **unlocks the next chapter**, so you can keep reading and finish the story.
  - The run ends in the **Bad Ending**, and the clear status is `NOT CLEARED`.
- A chapter is **cleared** only when every choice in it was correct. The **Good Ending** (`CLEARED`) requires **all ten chapters cleared**.
- The start screen shows a `CLEARED` badge once all ten chapters are cleared.
- Wrong choices add small detours and change your **Sanity**; they do not block the story.
- Progress is stored in your browser's `localStorage`: the current run (`unlucky-rust-save-v1`), per-chapter results and unlocks (`unlucky-rust-progress-v1`), the language preference (`unlucky-rust-lang-v2`), and the theme (`unlucky-rust-theme-v1`). Use **Start Over** (or the menu) to reset the run.

---

## Why did I fail? (mistake explanations)

A wrong choice gives **no hint at the moment you make it** — the story just continues down that detour, the chapter is marked as failed and the run can no longer be cleared. The explanations come afterwards:

- **At the end of the chapter**, the result card lists every mistake made in that chapter — your choice, **what went wrong** (`why`) and the **correct answer** — and offers **Replay Chapter**.
- **At the ending**, the "Where it went wrong" section lists every mistake of the run (chapter, your choice, why it was wrong, the correct answer) and any chapters that are still not cleared.

Keyboard shortcuts:

- `1` `2` `3` — pick a choice
- `Enter` / `Space` — continue, enter a chapter, advance a chapter card
- `Esc` — close the menu

---

## Editing the story

All content lives in `story.js`. No engine changes are needed to add dialogue or change which option is correct.

Bilingual helper:

```js
const L = (zh, en) => ({ zh, en });
```

A dialogue node:

```js
"ch2-001": {
  speaker: "narrator",              // key from story.cast
  text: L("中文文本", "English text"),
  next: "ch2-002"
}
```

A choice node:

```js
"ch2-009": {
  speaker: "narrator",
  text: L("……", "……"),
  choices: [
    {
      text: L("正确选项", "Correct option"),
      next: "ch2-010a",
      correct: true,
      effects: { sanity: 3 },
      log: L("记录到折腾记录里的文字", "Text for the Chaos Log"),
      why: L("为什么这样做是对的", "Why this is the right move")
    },
    {
      text: L("错误选项", "Wrong option"),
      next: "ch2-010b",
      correct: false,
      effects: { sanity: -6 },
      log: L("……", "……"),
      why: L("为什么这样是错的", "Why this is wrong")
    }
  ]
}
```

A chapter ending marker:

```js
"ch2-end": { type: "chapterEnd" }
```

Useful details:

- `speaker` is a key in `story.cast` (`narrator`, `you`, `system`, `claude`, `kaspersky`, `fake`), or an inline `{ zh, en, tone }` object.
- `effects.time` is in **minutes** and is applied once when the node is entered.
- `effects.sanity` is clamped to `0–100`.
- Inline formatting in text: `` `code` `` and `**bold**`; new lines use `\n`.
- Every choice node must have exactly one `correct: true` option. Every option (correct or wrong) must have a bilingual `why`; it is shown in the chapter result and at the ending. The validator below checks both.
- Every chapter is tuned so that every path takes the same total time (see its `minutes`). The ten chapters add up to `5095` minutes (≈ 85 hours).
- Endings are in `story.endings.good` and `story.endings.bad`. The good ending body supports `{hours}` (total cleared time); the bad ending body supports `{reason}`, which is filled with the mistakes made in the run and/or the chapters not cleared yet.

A quick structural check (Node.js, optional):

```bash
node -e "const fs=require('fs'),vm=require('vm');const c={window:{}};vm.createContext(c);vm.runInContext(fs.readFileSync('story.js','utf8'),c);const s=c.window.UNLUCKY_STORY;console.log(s.chapters.length,'chapters',s.chapters.map(x=>Object.keys(x.nodes).length),'nodes');"
```

---

## Notes

- Runs directly from `file://`; no server is required. If your browser restricts `localStorage` for local files, the game still runs, but progress will not persist. Clearing your browser's site data also resets progress.
- The game is intentionally offline: no external fonts, images, analytics, or network calls.
- The story is a comedy; the "correct" choices are the ones that keep the canonical, very unlucky path on track. Wrong choices are tempting detours that still unlock the next chapter but prevent a clear — and each one explains itself.
- All artwork is SVG: the background is inline SVG in `index.html` (recoloured by CSS variables), and the app icon is `icon.svg` (also used as the favicon and brand mark). No raster images, no network.
- Chinese README: [README.zh.md](README.zh.md)

## License

[The Unlicense](LICENSE) — public domain. Do whatever you want with it.
