/* UNLUCKY RUST — English data.
 * Plain JSON payload wrapped in a single assignment so the game also runs from file://.
 * Edit only the JSON below; both language files must keep the same keys. */
window.UNLUCKY_DATA_EN = {
  "meta": {
    "title": "The Unlucky Rust Adventure",
    "subtitle": "Install Git. Then install Rust. Then rewrite your backend in Rust.",
    "version": "0.3.0"
  },
  "ui": {
    "brandSub": "The Unlucky Rust Adventure",
    "startEyebrow": "A dialogue game about bad decisions",
    "startSub": "You just wanted to rewrite your web backend in Rust.\nThen you found out step one is installing Git.",
    "start": "Start Game",
    "selectChapter": "Select Chapter",
    "continue": "Continue",
    "newGame": "Start Over",
    "startNote": "No install · Runs in your browser · Progress is saved in your browser",
    "clearedBadge": "CLEARED",
    "terminalError": "git : The term 'git' is not recognized as a cmdlet, function, script file, or operable program.",
    "tagChapters": "10 chapters",
    "tagHours": "85 hours → backend live",
    "tagSanity": "Sanity: dropping",
    "selectEyebrow": "Chapter Select",
    "selectTitle": "Which chapter today?",
    "selectSub": "A wrong choice fails the chapter, but a failed chapter still unlocks the next one. Clear all ten chapters to clear the game.",
    "progressLabel": "Progress",
    "overallCleared": "GAME CLEARED",
    "overallNotCleared": "NOT CLEARED",
    "locked": "LOCKED",
    "unlocked": "UNLOCKED",
    "statusCleared": "CLEARED",
    "statusFailed": "FAILED",
    "playChapter": "Play Chapter",
    "replayChapter": "Replay Chapter",
    "lockedHint": "Finish the previous chapter first",
    "confirmSelect": "Starting this chapter will overwrite your current run. Continue?",
    "back": "Back",
    "chapter": "Chapter",
    "sanity": "Sanity",
    "time": "Time",
    "objective": "Objective",
    "logLabel": "Chaos Log",
    "noLog": "No chaos logged yet.\nEvery choice you make will show up here.",
    "continueBtn": "Continue",
    "chapterIntro": "Chapter Start",
    "enterChapter": "Enter Chapter",
    "goal": "Chapter Goal",
    "readyBadge": "PLAYABLE",
    "chapterComplete": "Chapter Complete",
    "chapterFailed": "Chapter Failed",
    "nextChapter": "Next Chapter",
    "unlockNext": "Unlock Next Chapter",
    "viewGoodEnding": "View Good Ending",
    "viewBadEnding": "View Bad Ending",
    "endingEyebrow": "Ending",
    "endingAgain": "Play Again",
    "endingSelect": "Select Chapter",
    "endingTitle": "Back to Title",
    "endingCommand": "After all that, you finally see these lines:",
    "mistakes": "Mistakes",
    "clearStatus": "Clear Status",
    "cleared": "CLEARED",
    "notCleared": "NOT CLEARED",
    "unlockedNext": "Next chapter unlocked, but this run cannot be cleared.",
    "runFailedNote": "This run cannot be cleared, but you can view the bad ending.",
    "perfectChapter": "Perfect chapter.",
    "badReasonMistakes": "You made **{mistakes}** wrong choice(s) in this run.",
    "badReasonMissing": "Chapters not cleared yet: **{chapters}**.",
    "chapterPassedNotCleared": "This chapter is perfect, but other chapters aren't cleared yet, so the run cannot be cleared.",
    "mistakeWhyLabel": "What went wrong",
    "themeToDark": "Switch to dark mode",
    "themeToLight": "Switch to light mode",
    "chapterMistakesLabel": "Mistakes in this chapter",
    "endingMistakesLabel": "Where it went wrong",
    "endingNoMistakes": "No wrong choices in this run, but some chapters are still not cleared.",
    "yourChoice": "You picked",
    "correctChoice": "Correct answer",
    "endingMissing": "Chapters not cleared yet",
    "menuSelect": "Select Chapter",
    "menuRestart": "Restart",
    "settingsGame": "Current Run",
    "confirmNew": "Starting over will overwrite your current save. Continue?",
    "confirmRestart": "Restart from the beginning? Current progress will be overwritten.",
    "windowTitle": "unlucky-rust.exe — Chapter {n}",
    "keyboardHint": "Number keys to choose · Enter to continue",
    "saved": "Autosaved",
    "settings": "Settings",
    "settingsEyebrow": "Options",
    "settingsLanguage": "Language",
    "settingsTheme": "Theme",
    "themeLight": "White",
    "themeDark": "Dark",
    "settingsProgress": "Progress",
    "resetProgressHint": "Clears every chapter unlock, clear record, and the current save. Language and theme are kept.",
    "resetProgress": "Reset All Progress",
    "confirmResetProgress": "Reset all progress? Every chapter will be locked again and your current run will be deleted.",
    "settingsClose": "Close settings",
    "settingsDone": "Done"
  },
  "cast": {
    "narrator": {
      "label": "Narrator",
      "tone": "narrator"
    },
    "you": {
      "label": "You",
      "tone": "you"
    },
    "system": {
      "label": "SYSTEM",
      "tone": "system"
    },
    "claude": {
      "label": "Claude",
      "tone": "claude"
    },
    "kaspersky": {
      "label": "Kaspersky",
      "tone": "kaspersky"
    },
    "fake": {
      "label": "Fake Claude",
      "tone": "fake"
    }
  },
  "chapters": [
    {
      "id": "ch1",
      "number": "01",
      "title": "install, Git",
      "tagline": "You just wanted to install Git. Really.",
      "goal": "Install Git on Windows — no matter how long it takes.",
      "status": "ready",
      "minutes": 480,
      "start": "ch1-001",
      "complete": {
        "title": "Git installed. Eight hours later.",
        "text": "From Linux Git to a crypto-mining cat, you've stepped in every pitfall life has to offer.\nTomorrow, you can finally start learning Rust."
      },
      "screens": {
        "ch1-003": {
          "app": "browser",
          "badge": "WEB",
          "title": "Git — Downloads",
          "url": "https://git-scm.com/downloads",
          "lines": [
            [
              "out",
              "Git — Downloads"
            ],
            [
              "ok",
              "▸ Download for Linux   ← big and green"
            ],
            [
              "dim",
              "▸ Download for macOS"
            ],
            [
              "dim",
              "▸ Download for Windows"
            ],
            [
              "dim",
              "(you didn't read past line one)"
            ]
          ]
        },
        "ch1-007": {
          "app": "powershell",
          "badge": "PS",
          "title": "Windows PowerShell",
          "lines": [
            [
              "cmd",
              "PS C:\\Users\\you> aria2 dl git.com/win99999.exe"
            ]
          ]
        },
        "ch1-008": {
          "app": "powershell",
          "badge": "PS",
          "title": "Windows PowerShell",
          "lines": [
            [
              "cmd",
              "PS C:\\Users\\you> aria2 dl git.com/win99999.exe"
            ],
            [
              "err",
              "aria2 : The term 'aria2' is not recognized as the name of a cmdlet, function, script file, or operable program."
            ],
            [
              "dim",
              "PS C:\\Users\\you> ▊"
            ]
          ]
        },
        "ch1-012": {
          "app": "powershell",
          "badge": "PS",
          "title": "Windows PowerShell",
          "lines": [
            [
              "cmd",
              "PS C:\\Users\\you> aria2 dl git.com/win99999.exe"
            ],
            [
              "err",
              "aria2c: unrecognized option 'dl'"
            ],
            [
              "dim",
              "Usage: aria2c [OPTIONS]... [URI]..."
            ],
            [
              "dim",
              "Download aborted."
            ]
          ]
        },
        "ch1-017": {
          "app": "powershell",
          "badge": "PS",
          "title": "Windows PowerShell",
          "lines": [
            [
              "cmd",
              "PS C:\\Users\\you> yt-dlp git.com/win99999.exe"
            ],
            [
              "err",
              "ERROR: Unsupported URL: https://git.com/win99999.exe"
            ],
            [
              "err",
              "ERROR: Unable to download webpage: HTTP Error 404: Not Found"
            ]
          ]
        },
        "ch1-021": {
          "app": "installer",
          "badge": "EXE",
          "title": "Claude_Code_Setup_Free_v2.exe",
          "lines": [
            [
              "out",
              "Installing Claude Code (Free v2)"
            ],
            [
              "warn",
              "☑ Please accept 3 browser toolbars first"
            ],
            [
              "dim",
              "☐ Decline"
            ],
            [
              "ok",
              "▸ Agree"
            ]
          ]
        },
        "ch1-023": {
          "app": "taskmgr",
          "badge": "CPU",
          "title": "Task Manager",
          "lines": [
            [
              "out",
              "Name                    CPU    Memory"
            ],
            [
              "err",
              "Claude_Code_Setup…      98%    1.4 GB"
            ],
            [
              "dim",
              "explorer.exe             1%    112 MB"
            ],
            [
              "dim",
              "MsMpEng.exe              0%    186 MB"
            ],
            [
              "warn",
              "Background processes: 17 unknown"
            ]
          ]
        },
        "ch1-025": {
          "app": "security",
          "badge": "AV",
          "title": "Kaspersky — Full Scan",
          "lines": [
            [
              "bar",
              "100% Full scan"
            ],
            [
              "err",
              "47 threats detected"
            ],
            [
              "dim",
              "46 from Claude_Code_Setup_Free_v2.exe"
            ],
            [
              "dim",
              "1 from the other antivirus"
            ]
          ]
        },
        "ch1-033": {
          "app": "installer",
          "badge": "EXE",
          "title": "Claude Code Setup",
          "lines": [
            [
              "err",
              "Error: Node.js 18+ not found."
            ],
            [
              "err",
              "Error: npm not found."
            ],
            [
              "err",
              "Error: system environment incomplete."
            ],
            [
              "dim",
              "Press any key to close this window..."
            ]
          ]
        },
        "ch1-043": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>CMD"
            ],
            [
              "err",
              "'CMD' is not recognized as an internal or external command,"
            ],
            [
              "err",
              "operable program or batch file."
            ]
          ]
        },
        "ch1-046": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>cmd"
            ],
            [
              "dim",
              "Microsoft Windows [Version 10.0.26100.2161]"
            ],
            [
              "cmd",
              "C:\\Users\\you> "
            ]
          ]
        },
        "ch1-047": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>cmd"
            ],
            [
              "dim",
              "Microsoft Windows [Version 10.0.26100.2161]"
            ],
            [
              "cmd",
              "C:\\Users\\you>claude"
            ],
            [
              "dim",
              "▊"
            ]
          ]
        },
        "ch1-049": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "ok",
              "✻ Hello! I'm Claude Code."
            ],
            [
              "out",
              "I can help you write code, fix bugs, install Git —"
            ],
            [
              "cmd",
              "> What would you like to do today?"
            ]
          ]
        },
        "ch1-051": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "cmd",
              "> Help me install Git. A working one."
            ],
            [
              "err",
              "You've reached your usage limit."
            ],
            [
              "dim",
              "Your free plan resets in 5 hours."
            ],
            [
              "warn",
              "Upgrade to Pro to continue."
            ]
          ]
        },
        "ch1-055": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "cmd",
              "> install Git for me"
            ],
            [
              "err",
              "Your account has been suspended."
            ],
            [
              "dim",
              "Reason: Suspected access from a region where Claude is not available."
            ]
          ]
        },
        "ch1-059": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "ok",
              "Appeal accepted."
            ],
            [
              "ok",
              "Your account has been restored."
            ],
            [
              "dim",
              "Thank you for your patience."
            ]
          ]
        },
        "ch1-062": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "cmd",
              "> install Git for me"
            ],
            [
              "bar",
              "63% Installing Git"
            ],
            [
              "dim",
              "Elapsed 3:00:00"
            ]
          ]
        },
        "ch1-065": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>git --version"
            ],
            [
              "out",
              "git version 1.8.3"
            ]
          ]
        },
        "ch1-069": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "cmd",
              "> This version is too old, update it."
            ],
            [
              "bar",
              "99% Updating Git"
            ],
            [
              "dim",
              "Elapsed 4:00:00"
            ]
          ]
        },
        "ch1-072": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>git --version"
            ],
            [
              "ok",
              "git version 2.47.1.windows.1"
            ]
          ]
        }
      },
      "nodes": {
        "ch1-001": {
          "speaker": "narrator",
          "text": "A brand-new computer. The desktop is so clean it looks freshly formatted, and the air smells of 'starting from scratch.'\nYou open the official Rust docs, ready to get things done. Page one says: install Git first.",
          "next": "ch1-002"
        },
        "ch1-002": {
          "speaker": "you",
          "text": "\"It's just Git. How hard can it be?\"",
          "next": "ch1-003"
        },
        "ch1-003": {
          "speaker": "narrator",
          "text": "You open your browser and search `download Git`. The first button is big and green and says `Download for Linux`.\nYou don't hesitate. You don't even read the second line.",
          "next": "ch1-004"
        },
        "ch1-004": {
          "speaker": "narrator",
          "text": "After the download finishes, you decide to—",
          "choices": [
            {
              "text": "Double-click it and see if it runs",
              "next": "ch1-005a",
              "correct": true,
              "effects": {
                "sanity": 0,
                "time": 5
              },
              "log": "Double-clicked and installed Git for Linux",
              "why": "Double-clicking is how you find out what it actually is — and Windows has no idea what a `.run` file is."
            },
            {
              "text": "Drag it straight into C:. Be decisive.",
              "next": "ch1-005c",
              "correct": false,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "Dragged Linux Git into C:",
              "why": "Dragging a Linux program into C: doesn't make it a Windows program. It just sits there, not even bothering to error."
            }
          ]
        },
        "ch1-005a": {
          "speaker": "narrator",
          "text": "The archive unpacks a pile of files, one of them called `git`. You double-click it, and Windows shows a familiar dialog:\n\"How do you want to open this file?\"\nYou stare at the `.run` extension for three seconds, then at the Windows logo in the corner of your screen.",
          "next": "ch1-006"
        },
        "ch1-005c": {
          "speaker": "narrator",
          "text": "You drag the archive into the root of C:, like stuffing an elephant into a fridge.\nThe unpacked `git` does nothing when double-clicked, and nothing when right-clicked and run as administrator. Windows doesn't even bother to show an error.",
          "next": "ch1-006"
        },
        "ch1-006": {
          "speaker": "you",
          "text": "\"...Wait. I'm on Windows?\"",
          "next": "ch1-007"
        },
        "ch1-007": {
          "speaker": "narrator",
          "text": "You decide to solve this from the command line. You open PowerShell, take a deep breath, and type the mysterious incantation you saw online:\n`aria2 dl git.com/win99999.exe`\nThen you hit Enter with confidence.",
          "next": "ch1-008"
        },
        "ch1-008": {
          "speaker": "narrator",
          "text": "PowerShell reads the command three times, then confidently informs you it has never heard of `aria2`.",
          "next": "ch1-009"
        },
        "ch1-009": {
          "speaker": "you",
          "text": "\"Ah. I don't have aria2 installed.\"",
          "next": "ch1-010"
        },
        "ch1-010": {
          "speaker": "narrator",
          "text": "That was quick. Now—",
          "choices": [
            {
              "text": "Install aria2, then retype the exact same command",
              "next": "ch1-011a",
              "correct": true,
              "effects": {
                "sanity": -3,
                "time": 5
              },
              "log": "Installed aria2 and retried the exact same command",
              "why": "The error says `aria2` is missing. Install aria2 first, then retry the same command to see whether that was the problem."
            },
            {
              "text": "Reboot. Maybe that'll fix it.",
              "next": "ch1-011b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "Rebooted first, then installed aria2",
              "why": "Rebooting doesn't conjure up aria2. It's still missing afterward; you just lost four minutes."
            },
            {
              "text": "Forget it. I make my own fate.",
              "next": "ch1-011c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "Tried the browser, hesitated, and closed it",
              "why": "Switching to a browser before understanding the CLI error just moves you to another pit — like that suspicious `win99999.exe`."
            }
          ]
        },
        "ch1-011a": {
          "speaker": "narrator",
          "text": "You download aria2, extract it, set the PATH, restart the terminal — one smooth motion.\nThen you type the exact same command: `aria2 dl git.com/win99999.exe`.",
          "next": "ch1-012"
        },
        "ch1-011b": {
          "speaker": "narrator",
          "text": "You reboot. Boot time is four minutes, and `aria2` still doesn't exist.\nYou finally install aria2, set the PATH, and type the same command again: `aria2 dl git.com/win99999.exe`.",
          "next": "ch1-012"
        },
        "ch1-011c": {
          "speaker": "narrator",
          "text": "You open the browser and click download. It asks whether to keep `win99999.exe`.\nYou hesitate. The name sounds like 'win ninety-nine thousand nine hundred ninety-nine times,' and also like 'Windows 999.'\nYou close the browser and decide to trust the command line after all.",
          "next": "ch1-012"
        },
        "ch1-012": {
          "speaker": "narrator",
          "text": "It's installed now, but this time `aria2c` has notes: it treats `dl` as an option and politely refuses to run.",
          "next": "ch1-013"
        },
        "ch1-013": {
          "speaker": "you",
          "text": "\"Why did it fail again? I installed aria2... oh. It's `aria2c`, not `aria2`?\"",
          "next": "ch1-014"
        },
        "ch1-014": {
          "speaker": "narrator",
          "text": "You stare at the error, lost in thought.",
          "choices": [
            {
              "text": "Search for `dl downloader`",
              "next": "ch1-015",
              "correct": true,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "Searched for 'dl downloader' and found yt-dlp",
              "why": "`dl` isn't an aria2 command at all. Find out what it actually is before going further."
            },
            {
              "text": "Retype the exact same thing. Maybe it'll work this time.",
              "next": "ch1-014b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "Retyped the same command. Word-for-word the same error",
              "why": "Same command, same error. Typing it again doesn't produce a different result."
            },
            {
              "text": "Rename `aria2` to `aria2c` and try again",
              "next": "ch1-014c",
              "correct": false,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "Tried renaming aria2 to aria2c",
              "why": "Renaming `aria2c.exe` to `dl.exe` only makes the terminal recognize `dl`; the arguments are still invalid. The name was never the problem."
            }
          ]
        },
        "ch1-014b": {
          "speaker": "narrator",
          "text": "You type it again. Word for word, the same error.\nYou finally decide to search for `dl downloader`.",
          "next": "ch1-015"
        },
        "ch1-014c": {
          "speaker": "narrator",
          "text": "You copy `aria2c.exe`, rename it to `aria2.exe`, then rename it again to `dl.exe`.\nThe terminal finally recognizes the command, then tells you: `dl: unrecognized option 'git.com/win99999.exe'`.\nYou decide to search for `dl downloader`.",
          "next": "ch1-015"
        },
        "ch1-015": {
          "speaker": "narrator",
          "text": "The search results show a project called `yt-dlp`. You stare at the name for two seconds:\n`dl`. Download. Downloader.\n\"So you're the real downloader.\"",
          "next": "ch1-016"
        },
        "ch1-016": {
          "speaker": "narrator",
          "text": "You type: `yt-dlp git.com/win99999.exe`\nThis time, the terminal doesn't say the command is missing. It thinks about it seriously, then throws an error.",
          "next": "ch1-017"
        },
        "ch1-017": {
          "speaker": "narrator",
          "text": "The terminal thinks for another two seconds, then spits out red — it doesn't even recognize the URL.",
          "next": "ch1-018"
        },
        "ch1-018": {
          "speaker": "you",
          "text": "\"At least it understands `https://`. That's progress, right?\"",
          "next": "ch1-019"
        },
        "ch1-019": {
          "speaker": "narrator",
          "text": "You decide to try a different angle.",
          "choices": [
            {
              "text": "Search for 'Claude Code download'",
              "next": "ch1-020a",
              "correct": true,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "Downloaded Claude Code (looked real enough)",
              "why": "yt-dlp downloads videos, not arbitrary files. Time to change course and search for Claude Code."
            },
            {
              "text": "Keep fighting yt-dlp. Try another URL.",
              "next": "ch1-019b",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "Fought yt-dlp for three more rounds before giving up",
              "why": "`git.com/win99999.exe` is a web page, not a downloadable file. A different address won't change that."
            },
            {
              "text": "Ask someone else",
              "next": "ch1-020c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 5
              },
              "log": "Asked a friend, who told you to ask Claude",
              "why": "Asking someone gets you \"ask Claude\" — which loops you back to searching. Searching directly is faster."
            }
          ]
        },
        "ch1-019b": {
          "speaker": "narrator",
          "text": "You change the URL to `https://git.com/win99999.exe` and try again.\n`yt-dlp` still refuses to download the page. You try three more URLs and collect three different errors.\nYou finally give up and search for Claude Code.",
          "next": "ch1-020a"
        },
        "ch1-020a": {
          "speaker": "narrator",
          "text": "You search `Claude Code download` and open the first result. At the top it says `Official Download`, with a tiny `Ad` label next to it.\nYou only read the first two words.",
          "next": "ch1-021"
        },
        "ch1-020c": {
          "speaker": "narrator",
          "text": "You ask a friend: 'How do I install Claude Code?'\nThey reply: 'Ask Claude.'\nThat makes perfect sense. So you search `Claude Code download` and click the first ad.",
          "next": "ch1-021"
        },
        "ch1-021": {
          "speaker": "narrator",
          "text": "You download `Claude_Code_Setup_Free_v2.exe`. The installer shows a pixel-art crab next to the words:\n'I am Claude! Please agree to install 3 browser toolbars first.'\nYou click Agree.",
          "next": "ch1-022"
        },
        "ch1-022": {
          "speaker": "fake",
          "text": "Hello! I am Claude! To prove I am real, please let me run 17 background processes.",
          "next": "ch1-023"
        },
        "ch1-023": {
          "speaker": "narrator",
          "text": "Ten minutes later, the computer starts lagging. You press `Ctrl+Shift+Esc` and find `Claude_Code_Setup_Free_v2.exe` at the top of Task Manager, eating 98% of the CPU.\nBack on the desktop, you notice the wallpaper is now a cat, with tiny text underneath: `Mining. Do not disturb.`",
          "next": "ch1-024"
        },
        "ch1-024": {
          "speaker": "narrator",
          "text": "The computer is getting slower. You decide to—",
          "choices": [
            {
              "text": "Download Kaspersky",
              "next": "ch1-025a",
              "correct": true,
              "effects": {
                "sanity": -5,
                "time": 5
              },
              "log": "Downloaded Kaspersky",
              "why": "The machine is slow because the fake Claude is running in the background. A full antivirus scan is the direct fix."
            },
            {
              "text": "Try rebooting",
              "next": "ch1-024b",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "Rebooted. The virus came back at startup too",
              "why": "Rebooting doesn't remove a virus that auto-starts. It just brings it back on boot."
            },
            {
              "text": "Install a second antivirus. Fight fire with fire.",
              "next": "ch1-024c",
              "correct": false,
              "effects": {
                "sanity": -12,
                "time": 5
              },
              "log": "Tried fighting fire with fire. The computer got slower",
              "why": "Two antivirus programs treat each other as malware. You get more lag and nothing else."
            }
          ]
        },
        "ch1-024b": {
          "speaker": "narrator",
          "text": "You reboot. Boot time goes from 12 seconds to 4 minutes.\nThe cat is still there, and it has learned to greet you at startup.",
          "next": "ch1-025"
        },
        "ch1-024c": {
          "speaker": "narrator",
          "text": "You install a second antivirus. The two antivirus programs decide the other is a virus, and the fan spins even faster.\nThe cat gives you a thumbs-up from the system tray.",
          "next": "ch1-025"
        },
        "ch1-025a": {
          "speaker": "narrator",
          "text": "You download Kaspersky and run a full scan.\nThe progress bar stops at 47%, then throws 47 warnings at once.",
          "next": "ch1-025"
        },
        "ch1-025": {
          "speaker": "narrator",
          "text": "The antivirus finishes the last sector and proudly declares the situation under control.\nYou stare at the wall of threats and wonder what \"under control\" means.",
          "next": "ch1-026"
        },
        "ch1-026": {
          "speaker": "narrator",
          "text": "Cleaned. The fan goes quiet, the cat is gone, and the desktop is once again as clean as a fresh format.\nYou have learned a valuable lesson: when downloading Claude, use the official site.",
          "next": "ch1-027"
        },
        "ch1-027": {
          "speaker": "you",
          "text": "\"This time I'm definitely getting the right one.\"",
          "next": "ch1-028"
        },
        "ch1-028": {
          "speaker": "narrator",
          "text": "You search for Claude Code again.",
          "choices": [
            {
              "text": "Stick to the official site and download the CLI",
              "next": "ch1-029a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 5
              },
              "log": "Downloaded the real Claude Code (CLI)",
              "why": "Official site, CLI edition — that's how you get the real Claude Code."
            },
            {
              "text": "Turn off the antivirus first",
              "next": "ch1-029c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 5
              },
              "log": "Turned off the antivirus and downloaded the real Claude Code (CLI)",
              "why": "Disabling antivirus doesn't make the download genuine — you just switched off the only thing blocking the fake installer."
            },
            {
              "text": "Grab that 180 MB version again. More features.",
              "next": "ch1-029b",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "Downloaded the 180 MB fake Claude again and got stopped by Kaspersky",
              "why": "The 180 MB one is fake no matter how many features it advertises. Downloading it again just gets quarantined again."
            }
          ]
        },
        "ch1-029a": {
          "speaker": "narrator",
          "text": "You download the real Claude Code (CLI). No crab, no toolbars — the installer is as quiet as a legitimate piece of software.\nYou double-click it. The progress bar flashes once, and then... nothing.",
          "next": "ch1-030"
        },
        "ch1-029b": {
          "speaker": "narrator",
          "text": "You download `Claude_Code_Setup_Free_v2.exe` again. Kaspersky throws 47 warnings and quarantines it on the spot.\nYou finally return to the official site and download the real Claude Code (CLI).",
          "next": "ch1-030"
        },
        "ch1-029c": {
          "speaker": "narrator",
          "text": "You disable Kaspersky and download the real Claude Code (CLI).\nNo viruses this time. The installer flashes once and disappears.",
          "next": "ch1-030"
        },
        "ch1-030": {
          "speaker": "you",
          "text": "\"Done? Where's the icon?\"",
          "next": "ch1-031"
        },
        "ch1-031": {
          "speaker": "narrator",
          "text": "You look at the desktop. No icon.\nYou open the Start menu and scroll through every app. Nothing.\nYou search for `Claude` and find only your browser history.",
          "next": "ch1-032"
        },
        "ch1-032": {
          "speaker": "narrator",
          "text": "A program with no icon that won't open. You decide to—",
          "choices": [
            {
              "text": "Run the installer again and actually read what it says",
              "next": "ch1-033",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 5
              },
              "log": "Finally read the installer's error message",
              "why": "No icon, won't open — read what the installer actually says. It's been waiting for you to read the error."
            },
            {
              "text": "Reinstall until an icon appears",
              "next": "ch1-032a",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "Reinstalled three times. Still no icon",
              "why": "Same environment, same installer: a hundred installs give the same result. The error was there all along; you just didn't read it."
            },
            {
              "text": "Reboot. Trust the mysteries.",
              "next": "ch1-032c",
              "correct": false,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "Rebooted. Still no icon",
              "why": "Rebooting can't fix missing Node.js and npm. It just replays the same failure."
            }
          ]
        },
        "ch1-032a": {
          "speaker": "narrator",
          "text": "You reinstall three times. The desktop stays clean. The Start menu stays empty.\nOn the third try, the installer doesn't even flash, as if making a point.",
          "next": "ch1-033"
        },
        "ch1-032c": {
          "speaker": "narrator",
          "text": "You reboot. Same desktop, same missing icon.\nThe only change is a brief 'Claude installation incomplete' notice at startup, which also disappears.",
          "next": "ch1-033"
        },
        "ch1-033": {
          "speaker": "narrator",
          "text": "The installer fires off three errors, then calmly leaves you with \"press any key to close.\"\nYou press it. It closes. None of the problems do.",
          "next": "ch1-034"
        },
        "ch1-034": {
          "speaker": "you",
          "text": "\"So... it wants Node.js first? But I came here to install Git.\"",
          "next": "ch1-035"
        },
        "ch1-035": {
          "speaker": "narrator",
          "text": "You take a deep breath and open the page you should have opened first: the official Rust docs.\nIt says: `Windows users: install Git for Windows first`.\nBut you don't even have Git yet. You install Node.js and npm instead, then return to Claude Code. This time, the installer finishes.",
          "next": "ch1-036"
        },
        "ch1-036": {
          "speaker": "you",
          "text": "\"It worked! ...Where's the icon?\"",
          "next": "ch1-037"
        },
        "ch1-037": {
          "speaker": "narrator",
          "text": "Not on the desktop. Not in the Start menu. Not in the app list.\nYou're starting to think it installed itself in another dimension.\nFinally, you turn to the place that knows everything: Google.",
          "next": "ch1-038"
        },
        "ch1-038": {
          "speaker": "narrator",
          "text": "First result: `Claude Code is a command-line tool. Start it by typing claude in a terminal.`\nIt clicks. It doesn't lack an icon. It simply doesn't need one.",
          "next": "ch1-039"
        },
        "ch1-039": {
          "speaker": "narrator",
          "text": "You decide to open a terminal the way you know best.",
          "choices": [
            {
              "text": "Press Win+R and type `claude`",
              "next": "ch1-040a",
              "correct": true,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "Pressed Win+R, typed claude, watched the window flash",
              "why": "Win+R, then `claude`, is the most direct way to start it. The window flashing means it errored and exited at once."
            },
            {
              "text": "Right-click the desktop and look for 'Open Terminal Here'",
              "next": "ch1-040c",
              "correct": false,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "Hunted for a terminal in the desktop context menu",
              "why": "The desktop context menu has no \"open terminal here\". You just wasted minutes in a menu."
            },
            {
              "text": "Reboot first, then press Win+R",
              "next": "ch1-040b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "Rebooted before pressing Win+R. The window flashed anyway",
              "why": "Rebooting first gives the same result as trying directly — the window still flashes and vanishes."
            }
          ]
        },
        "ch1-040a": {
          "speaker": "narrator",
          "text": "You press Win+R, type `claude`, and hit Enter.\nA black window flashes and disappears. So fast you almost think you imagined it.",
          "next": "ch1-041"
        },
        "ch1-040b": {
          "speaker": "narrator",
          "text": "You reboot. Boot time is four minutes because traces of the fake Claude are still there.\nYou press Win+R, type `claude`, and hit Enter. A black window flashes and vanishes.",
          "next": "ch1-041"
        },
        "ch1-040c": {
          "speaker": "narrator",
          "text": "You right-click the desktop and hunt for 'Open Terminal Here.' It isn't in the menu, so you open Settings.\nIt isn't there either. You return to the most primitive method: Win+R.\nYou type `claude`, hit Enter, and a black window flashes and vanishes.",
          "next": "ch1-041"
        },
        "ch1-041": {
          "speaker": "you",
          "text": "\"Does it not want to see me?\"",
          "next": "ch1-042"
        },
        "ch1-042": {
          "speaker": "narrator",
          "text": "You go back to the tutorial and read carefully:\n`Step 1: Press Win+R, type CMD, hit Enter to open Command Prompt.`\nYou follow it. You press Win+R, turn on Caps Lock, and solemnly type: `CMD`.",
          "next": "ch1-043"
        },
        "ch1-043": {
          "speaker": "narrator",
          "text": "The screen bounces `CMD` right back at you. Uppercase doesn't count.",
          "next": "ch1-044"
        },
        "ch1-044": {
          "speaker": "narrator",
          "text": "You stare at the screen and ponder a philosophical question: why would Windows Command Prompt care about capitalization?\nYou have no answer. You only know the Caps Lock light is still on.",
          "next": "ch1-045"
        },
        "ch1-045": {
          "speaker": "narrator",
          "text": "You decide to—",
          "choices": [
            {
              "text": "Turn off Caps Lock and type `cmd` again",
              "next": "ch1-046",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 5
              },
              "log": "Turned off Caps Lock and finally opened CMD",
              "why": "The error says `CMD` isn't a command — mind the case. Turn off Caps Lock and `cmd` works."
            },
            {
              "text": "Try `CMD` again. Maybe it was a fluke.",
              "next": "ch1-045b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "Tried CMD again. Word-for-word the same error",
              "why": "`CMD` and `cmd` aren't the same thing in Windows. Typing `CMD` again gives the identical error."
            },
            {
              "text": "Search for 'CMD is not recognized'",
              "next": "ch1-045c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "Searched the CMD error and got nothing but PATH problems",
              "why": "The search results are all about PATH, but your PATH is fine. The real clue is the little light at the top-left of your keyboard."
            }
          ]
        },
        "ch1-045b": {
          "speaker": "narrator",
          "text": "You type `CMD` and hit Enter. Word for word, the same error.\nThen you finally notice the tiny light in the corner of the keyboard: Caps Lock.",
          "next": "ch1-046"
        },
        "ch1-045c": {
          "speaker": "narrator",
          "text": "Every result says 'your PATH environment variable is wrong.' You follow the steps for half an hour.\nSame error. You look up, and there it is: the Caps Lock light.",
          "next": "ch1-046"
        },
        "ch1-046": {
          "speaker": "narrator",
          "text": "Caps Lock off. `cmd`. Enter.\nA plain black window finally stays on screen, cursor blinking as if waiting for you.",
          "next": "ch1-047"
        },
        "ch1-047": {
          "speaker": "narrator",
          "text": "You type `claude`.\nNothing happens. The cursor sits there.\nYou wait three seconds, then three more, and start to wonder if you installed it wrong again.",
          "next": "ch1-048"
        },
        "ch1-048": {
          "speaker": "narrator",
          "text": "The cursor is still blinking. You decide to—",
          "choices": [
            {
              "text": "Press Enter",
              "next": "ch1-049",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 5
              },
              "log": "Finally pressed Enter. Claude Code started",
              "why": "The command is typed. All it needs is Enter, and Claude Code starts."
            },
            {
              "text": "Type `claude` again, but louder",
              "next": "ch1-048b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "Typed claude twice before remembering Enter",
              "why": "You already typed `claude`. Typing it again just makes `claudeclaude`. What's missing is Enter, not volume."
            },
            {
              "text": "Wait for it to figure itself out",
              "next": "ch1-048c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "Waited a full minute, then pressed Enter",
              "why": "The terminal won't press Enter for you. Waiting a minute just makes the cursor blink sixty times."
            }
          ]
        },
        "ch1-048b": {
          "speaker": "narrator",
          "text": "You type `claudeclaude`. Still nothing.\nYou stare at the letters and finally remember the key you left in the corner of the keyboard: Enter.",
          "next": "ch1-049"
        },
        "ch1-048c": {
          "speaker": "narrator",
          "text": "You wait a full minute. The cursor blinks sixty times.\nIt does not figure itself out. Neither do you — until you notice every command in the tutorial ends with a little bent arrow: Enter.",
          "next": "ch1-049"
        },
        "ch1-049": {
          "speaker": "narrator",
          "text": "The cursor blinks twice and a line pops out.\nIt says its name is Claude Code, and it can do anything — code, bug fixes, installing Git.",
          "next": "ch1-050"
        },
        "ch1-050": {
          "speaker": "you",
          "text": "\"Install Git for me. The kind that actually works.\"",
          "next": "ch1-051"
        },
        "ch1-051": {
          "speaker": "narrator",
          "text": "You barely hit send before a line of English appears.\nThe free plan's quota is already used up.",
          "next": "ch1-052"
        },
        "ch1-052": {
          "speaker": "you",
          "text": "\"Five minutes. I didn't even last five minutes on the free plan.\"",
          "next": "ch1-053"
        },
        "ch1-053": {
          "speaker": "narrator",
          "text": "Claude wants you to upgrade. You decide to—",
          "choices": [
            {
              "text": "Subscribe. Time is money.",
              "next": "ch1-054a",
              "correct": true,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "Subscribed to Claude Pro",
              "why": "The free quota is gone and time is what you lack most. Paying is the shortest path forward."
            },
            {
              "text": "Wait 5 hours for the free quota to reset",
              "next": "ch1-053b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "Decided to wait 5 hours, lasted 2 minutes, then subscribed",
              "why": "Waiting five hours doesn't shorten anything; you just get more frustrated and end up on the payment page anyway."
            },
            {
              "text": "Do it myself. No AI.",
              "next": "ch1-053c",
              "correct": false,
              "effects": {
                "sanity": 2,
                "time": 5
              },
              "log": "Decided to DIY, searched for 3 minutes, then went back to subscribe",
              "why": "Installing Git yourself means PATH, environment variables and permissions. Three minutes later you're back on the payment page."
            }
          ]
        },
        "ch1-053b": {
          "speaker": "narrator",
          "text": "You decide to wait. Two minutes later, staring at the blank terminal, you feel your life is stuck at the same progress bar.\nYou open the subscription page.",
          "next": "ch1-054a"
        },
        "ch1-053c": {
          "speaker": "narrator",
          "text": "You open the tutorial and prepare to do it yourself. Three minutes later, faced with PATH, environment variables, and `Permission denied`, you quietly return to Claude's subscription page.",
          "next": "ch1-054a"
        },
        "ch1-054a": {
          "speaker": "narrator",
          "text": "You link your card and subscribe. Payment successful.\nYou return to Claude Code, full of hope, ready to type 'install Git for me'.",
          "next": "ch1-054"
        },
        "ch1-054": {
          "speaker": "narrator",
          "text": "You type: `install Git for me`.\nA line of red text appears on screen:",
          "next": "ch1-055"
        },
        "ch1-055": {
          "speaker": "narrator",
          "text": "Not a quota notice, not an upgrade ad — this time, your account is suspended outright.",
          "next": "ch1-056"
        },
        "ch1-056": {
          "speaker": "you",
          "text": "\"I literally just paid...\"",
          "next": "ch1-057"
        },
        "ch1-057": {
          "speaker": "narrator",
          "text": "You submit an appeal. You write sincerely: you only want to install Git on Windows, and you've already spent nearly an hour on it.\nThree minutes later, the reply arrives: `Appeal rejected.`",
          "next": "ch1-058"
        },
        "ch1-058": {
          "speaker": "narrator",
          "text": "The appeal failed. You decide to—",
          "choices": [
            {
              "text": "Appeal again, with `install, Git` in the subject line",
              "next": "ch1-058a",
              "correct": true,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "Second appeal, subject line: install, Git",
              "why": "The appeal was rejected because the title was vague. Write `install, Git` and the reviewer knows what you need."
            },
            {
              "text": "Appeal again, in English this time",
              "next": "ch1-058b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "English appeal rejected; had to put install, Git in the subject",
              "why": "The problem isn't the language, it's the vague title. Appealing in English gets the same rejection."
            },
            {
              "text": "Write customer support an 800-word essay",
              "next": "ch1-058c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "800-word essay rejected; had to put install, Git in the subject",
              "why": "Reviewers don't approve because you wrote a lot. An 800-word essay gets one line back: too long, didn't read."
            }
          ]
        },
        "ch1-058b": {
          "speaker": "narrator",
          "text": "You appeal again in English. The reply is one line: `Appeal rejected. Please stop.`\nYou change the subject to `install, Git` and try once more.",
          "next": "ch1-058a"
        },
        "ch1-058c": {
          "speaker": "narrator",
          "text": "You write an 800-word essay. The reply is one line: `Appeal rejected. Too long; didn't read.`\nYou change the subject to `install, Git` and try once more.",
          "next": "ch1-058a"
        },
        "ch1-058a": {
          "speaker": "narrator",
          "text": "You submit another appeal. In the subject line, you solemnly write: `install, Git`.\nThe body is one sentence: `I just want to install Git.`\nThis time, the reply comes quickly.",
          "next": "ch1-059"
        },
        "ch1-059": {
          "speaker": "narrator",
          "text": "The reply is three short lines — no explanation, no apology.\nBut your account is definitely back.",
          "next": "ch1-060"
        },
        "ch1-060": {
          "speaker": "you",
          "text": "\"Finally.\"",
          "next": "ch1-061"
        },
        "ch1-061": {
          "speaker": "claude",
          "text": "Sorry about that. Let me install Git for you now.\nPlease wait — this may take a little while.",
          "next": "ch1-062"
        },
        "ch1-062": {
          "speaker": "narrator",
          "text": "One hour passes.\nTwo hours pass.\nThree hours pass.\nIn Claude's window, the progress bar is still at 63%, like a cat stuck halfway up the stairs.",
          "next": "ch1-063",
          "effects": {
            "time": 180
          }
        },
        "ch1-063": {
          "speaker": "claude",
          "text": "Installation complete! Git is installed.\nYou can verify by running `git --version`.",
          "next": "ch1-064"
        },
        "ch1-064": {
          "speaker": "narrator",
          "text": "With trembling hands, you type `git --version`.\nA line appears on screen:",
          "next": "ch1-065"
        },
        "ch1-065": {
          "speaker": "narrator",
          "text": "The answer is worryingly short: `1.8.3`.\nYou stare at the number, sensing something is off.",
          "next": "ch1-066"
        },
        "ch1-066": {
          "speaker": "you",
          "text": "\"What dynasty is this Git from?\"",
          "next": "ch1-067"
        },
        "ch1-067": {
          "speaker": "narrator",
          "text": "You look it up. Git 1.8.3 was released in 2013.\nYou asked Claude to install Git, and it installed a version older than your computer.\nYou return to Claude Code: `This version is too old. Update it.`",
          "next": "ch1-068"
        },
        "ch1-068": {
          "speaker": "claude",
          "text": "Sure, I'll update Git.\nPlease wait — this may take a little while.",
          "next": "ch1-069"
        },
        "ch1-069": {
          "speaker": "narrator",
          "text": "Another hour.\nTwo hours.\nThree hours.\nAt the fourth hour, the progress bar stops at 99%.\nYou stare at it. It stares at you.\nThen, finally, it moves.",
          "next": "ch1-070",
          "effects": {
            "time": 240
          }
        },
        "ch1-070": {
          "speaker": "claude",
          "text": "Update complete! Git is now up to date.\nThis time for real. Probably.",
          "next": "ch1-071"
        },
        "ch1-071": {
          "speaker": "narrator",
          "text": "You type it again: `git --version`.",
          "next": "ch1-072"
        },
        "ch1-072": {
          "speaker": "narrator",
          "text": "This time the version string is long and ends in `.windows.1`.\nIt looks a lot more modern.",
          "next": "ch1-073"
        },
        "ch1-073": {
          "speaker": "you",
          "text": "\"It's installed. Git is actually installed.\"",
          "next": "ch1-074"
        },
        "ch1-074": {
          "speaker": "narrator",
          "text": "You glance at the clock. From the moment you clicked that green `Download for Linux` button to now, eight hours have passed.\nEight hours ago, you had a new computer.\nEight hours later, you have a new computer, and a Git.",
          "next": "ch1-075"
        },
        "ch1-075": {
          "speaker": "narrator",
          "text": "You shut down the computer, lie in bed, and stare at the ceiling.\nTomorrow, you plan to start learning Rust.\nStep one: `cargo new hello_world`.\n...That shouldn't cause any problems, right?",
          "next": "ch1-end"
        },
        "ch1-end": {
          "type": "chapterEnd"
        }
      }
    },
    {
      "id": "ch2",
      "number": "02",
      "title": "Hello Rust!",
      "tagline": "You have Git. Now comes Rust.",
      "goal": "Install Rust and get `cargo run` to print `Hello, world!`.",
      "status": "ready",
      "minutes": 600,
      "start": "ch2-001",
      "complete": {
        "title": "Rust installed. Ten hours later.",
        "text": "Git and Rust are both installed. You can finally write your first line of Rust.\nAs for whatever pit awaits tomorrow... that's tomorrow's problem."
      },
      "screens": {
        "ch2-003": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "cmd",
              "> Install Rust for me. The kind that runs cargo."
            ],
            [
              "out",
              "Model: claude-legacy-2y"
            ],
            [
              "warn",
              "claude-next   ★ latest"
            ]
          ]
        },
        "ch2-005a": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "cmd",
              "> Install Rust for me"
            ],
            [
              "bar",
              "100% Downloading Rust toolchain"
            ],
            [
              "ok",
              "Rust is installed."
            ]
          ]
        },
        "ch2-005b": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "cmd",
              "> Install Rust for me"
            ],
            [
              "bar",
              "100% Downloading Rust toolchain"
            ],
            [
              "ok",
              "Rust is installed."
            ]
          ]
        },
        "ch2-007a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>rust"
            ],
            [
              "err",
              "'rust' is not recognized as an internal or external command,"
            ],
            [
              "err",
              "operable program or batch file."
            ]
          ]
        },
        "ch2-008": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "out",
              "Rust is installed. But `rust` is not the compiler command."
            ],
            [
              "out",
              "cd to D:\\Rust first, then run rustc."
            ]
          ]
        },
        "ch2-010a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>cd /d D:\\Rust"
            ],
            [
              "cmd",
              "D:\\Rust>rustc --version"
            ],
            [
              "err",
              "'rustc' is not recognized..."
            ]
          ]
        },
        "ch2-012": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust>rustc --version"
            ],
            [
              "err",
              "'rustc' is not recognized as an internal or external command,"
            ],
            [
              "err",
              "operable program or batch file."
            ]
          ]
        },
        "ch2-014": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "out",
              "Rust is installed, but it's not on the system PATH."
            ],
            [
              "out",
              "I need administrator rights to change environment variables."
            ]
          ]
        },
        "ch2-015": {
          "app": "uac",
          "badge": "UAC",
          "title": "User Account Control",
          "lines": [
            [
              "out",
              "Do you want to allow this app to make changes to your device?"
            ],
            [
              "warn",
              "App name: cmd.exe"
            ],
            [
              "dim",
              "Yes   /   No"
            ]
          ]
        },
        "ch2-018": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "bar",
              "100% Writing PATH"
            ],
            [
              "ok",
              "Environment updated."
            ]
          ]
        },
        "ch2-019": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust>rustc --version"
            ],
            [
              "ok",
              "rustc 1.85.0 (4d91de4e4 2025-02-17)"
            ],
            [
              "cmd",
              "D:\\Rust>cargo new hello_world"
            ],
            [
              "dim",
              "     Creating binary (application) `hello_world` package"
            ],
            [
              "cmd",
              "D:\\Rust>cd hello_world"
            ],
            [
              "cmd",
              "D:\\Rust\\hello_world>cargo run"
            ],
            [
              "dim",
              "   Compiling hello_world v0.1.0 (D:\\Rust\\hello_world)"
            ],
            [
              "dim",
              "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.42s"
            ],
            [
              "dim",
              "     Running `target\\debug\\hello_world.exe`"
            ],
            [
              "ok",
              "Hello, world!"
            ]
          ]
        }
      },
      "nodes": {
        "ch2-001": {
          "speaker": "narrator",
          "text": "Git is installed. You can finally start learning Rust.\nStep one: install the Rust toolchain. You open Claude Code — and this time your account isn't banned.",
          "next": "ch2-002"
        },
        "ch2-002": {
          "speaker": "you",
          "text": "\"Install Rust for me. The kind that can run `cargo`.\"",
          "next": "ch2-003"
        },
        "ch2-003": {
          "speaker": "narrator",
          "text": "Before Claude starts, you notice a model picker in the corner.\nThe current model is `claude-legacy-2y`, and next to it is another one with a bright `Latest` badge.",
          "choices": [
            {
              "text": "Switch to the latest model",
              "next": "ch2-004a",
              "correct": true,
              "effects": {
                "sanity": 4
              },
              "log": "Switched to the latest model",
              "why": "The selector sits on a two-year-old model by default. Switch to the latest so Claude knows current tools and install methods."
            },
            {
              "text": "The default looks professional enough",
              "next": "ch2-004b",
              "correct": false,
              "effects": {
                "sanity": -8
              },
              "log": "Used the two-year-old default model",
              "why": "The default `claude-legacy-2y` is a two-year-old model. Its install steps are out of date."
            }
          ]
        },
        "ch2-004a": {
          "speaker": "narrator",
          "text": "You switch to the latest model. Claude rereads your request and starts downloading the Rust toolchain.",
          "next": "ch2-005a"
        },
        "ch2-004b": {
          "speaker": "narrator",
          "text": "You leave the default alone. Claude happily accepts the job and starts downloading the Rust toolchain.",
          "next": "ch2-005b"
        },
        "ch2-005a": {
          "speaker": "narrator",
          "text": "Five hours later, the progress bar finally fills. Claude announces the install is complete.",
          "next": "ch2-006a",
          "effects": {
            "time": 300
          }
        },
        "ch2-005b": {
          "speaker": "narrator",
          "text": "Five hours later, the progress bar finally fills. Claude announces the install is complete.",
          "next": "ch2-006b",
          "effects": {
            "time": 300
          }
        },
        "ch2-006a": {
          "speaker": "you",
          "text": "You open cmd, type `rust`, and hit Enter.",
          "next": "ch2-007a"
        },
        "ch2-006b": {
          "speaker": "you",
          "text": "You open cmd, type `rust`, and hit Enter.",
          "next": "ch2-007b"
        },
        "ch2-007a": {
          "speaker": "narrator",
          "text": "The familiar red text is back: Windows has never heard of `rust`.",
          "next": "ch2-008"
        },
        "ch2-007b": {
          "speaker": "system",
          "text": "'rust' is not recognized as an internal or external command,\noperable program or batch file.",
          "next": "ch2-007c"
        },
        "ch2-007c": {
          "speaker": "narrator",
          "text": "You ask Claude. It goes quiet for a moment, then says:\n'The model I'm using is two years old. The latest model scores ten times higher on benchmarks.'\nYou check the leaderboard and confirm it. You switch to the latest model.",
          "next": "ch2-007d"
        },
        "ch2-007d": {
          "speaker": "narrator",
          "text": "The latest model rechecks the environment and says: `Rust is installed, but rust is not the command you're looking for.`",
          "next": "ch2-008"
        },
        "ch2-008": {
          "speaker": "narrator",
          "text": "Claude explains it patiently. You nod as if you understood, and decide to follow along.",
          "next": "ch2-009"
        },
        "ch2-009": {
          "speaker": "narrator",
          "text": "You go back to cmd to change directories. But you stare at `cd` and have no idea what should come after it.",
          "choices": [
            {
              "text": "Look up how `cd` works first",
              "next": "ch2-010a",
              "correct": true,
              "effects": {
                "sanity": 3
              },
              "log": "Looked up cd and used cd /d D:\\Rust",
              "why": "Look up `cd` first and you learn that switching drives needs `/d` — `cd /d D:\\Rust`."
            },
            {
              "text": "Forget it. Type `rustc` right here.",
              "next": "ch2-010b",
              "correct": false,
              "effects": {
                "sanity": -6
              },
              "log": "Typed rustc without changing directories",
              "why": "Typing `rustc` without changing into the project directory just tells you the command isn't found."
            },
            {
              "text": "Type `cd D:\\Rust`. Close enough.",
              "next": "ch2-010c",
              "correct": false,
              "effects": {
                "sanity": -6
              },
              "log": "Used cd D:\\Rust and forgot the /d",
              "why": "In cmd, switching drives requires `/d`. `cd D:\\Rust` leaves you in the same directory."
            }
          ]
        },
        "ch2-010a": {
          "speaker": "narrator",
          "text": "The tutorial says you need `/d` to switch drives. You type `cd /d D:\\Rust` and hit Enter. The prompt becomes `D:\\Rust>`.",
          "next": "ch2-011"
        },
        "ch2-010b": {
          "speaker": "narrator",
          "text": "You type `rustc` right away. The system says: `'rustc' is not recognized...`\nYou ask Claude, and Claude says: `Run cd /d D:\\Rust first.`\nYou do.",
          "next": "ch2-011"
        },
        "ch2-010c": {
          "speaker": "narrator",
          "text": "You type `cd D:\\Rust`. The prompt stays at `C:\\Users\\you>` — you forgot `/d`.\nYou type `rustc`, and of course it's still missing. After asking Claude, you add `/d`.",
          "next": "ch2-011"
        },
        "ch2-011": {
          "speaker": "narrator",
          "text": "Now you're at `D:\\Rust>`. You type `rustc --version`.",
          "next": "ch2-012"
        },
        "ch2-012": {
          "speaker": "narrator",
          "text": "The same two lines, not even different punctuation.\nThere's still no `rustc` in `D:\\Rust>`.",
          "next": "ch2-013"
        },
        "ch2-013": {
          "speaker": "you",
          "text": "\"I'm already in `D:\\Rust`. Why is it still not working?\"",
          "next": "ch2-014"
        },
        "ch2-014": {
          "speaker": "narrator",
          "text": "Claude's explanation is very professional: installed, but not on PATH.\nTranslated: it needs administrator rights.",
          "next": "ch2-015"
        },
        "ch2-015": {
          "speaker": "narrator",
          "text": "You let Claude add Rust to PATH with administrator rights.\nThe screen dims and a blue dialog appears. Under \"Publisher\", it says `cmd.exe`.",
          "next": "ch2-016"
        },
        "ch2-016": {
          "speaker": "narrator",
          "text": "You stare at `cmd.exe` and the Yes / No buttons.",
          "choices": [
            {
              "text": "Click Yes",
              "next": "ch2-017a",
              "correct": true,
              "effects": {
                "sanity": 3
              },
              "log": "Recognized UAC and clicked Yes",
              "why": "This is the Windows UAC prompt asking whether `cmd.exe` may have administrator rights. Click Yes."
            },
            {
              "text": "Click No. That's definitely a virus.",
              "next": "ch2-017b",
              "correct": false,
              "effects": {
                "sanity": -8
              },
              "log": "Mistook UAC for a virus and clicked No",
              "why": "UAC isn't a virus; it's Windows asking for consent. Click No and Claude can't change the system PATH."
            },
            {
              "text": "Close the window",
              "next": "ch2-017c",
              "correct": false,
              "effects": {
                "sanity": -6
              },
              "log": "Closed the UAC window",
              "why": "Closing the window is the same as refusing. Claude can't change PATH and has to try again."
            }
          ]
        },
        "ch2-017a": {
          "speaker": "narrator",
          "text": "You click Yes. Claude gets administrator permission and starts editing PATH.",
          "next": "ch2-018"
        },
        "ch2-017b": {
          "speaker": "narrator",
          "text": "You click No. Claude reminds you: `This is UAC, not a virus. Windows is asking whether cmd.exe can have administrator permission.`\nHalf-convinced, you try again and click Yes this time.",
          "next": "ch2-018"
        },
        "ch2-017c": {
          "speaker": "narrator",
          "text": "You close the window. Claude says: `Without administrator permission, I can't change the system PATH. This is UAC, not a virus.`\nYou try again and click Yes.",
          "next": "ch2-018"
        },
        "ch2-018": {
          "speaker": "narrator",
          "text": "Claude reconfigures the toolchain, writes PATH, and verifies the environment.\nAnother five hours pass.",
          "next": "ch2-019",
          "effects": {
            "time": 300
          }
        },
        "ch2-019": {
          "speaker": "narrator",
          "text": "`rustc` and `cargo` both report their versions, and then comes the first `Hello, world!`.\nNot typed by Claude — actually compiled by this machine.",
          "next": "ch2-020"
        },
        "ch2-020": {
          "speaker": "narrator",
          "text": "From Git to Rust, from eight hours to ten.\nLooking at `Hello, world!` on screen, you feel, for the first time, that the time wasn't wasted.\n...Probably.",
          "next": "ch2-end"
        },
        "ch2-end": {
          "type": "chapterEnd"
        }
      }
    },
    {
      "id": "ch3",
      "number": "03",
      "title": "cargo new",
      "tagline": "After Hello, world!, you decide to rewrite your own web backend in Rust.",
      "goal": "Create the project skeleton with cargo and figure out what every file is for.",
      "status": "ready",
      "minutes": 250,
      "start": "ch3-001",
      "complete": {
        "title": "The project skeleton is up.",
        "text": "`cargo run` works and `git status` is clean.\nYou close Hello, world! and open the code of your old backend."
      },
      "screens": {
        "ch3-003": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust>cargo new backend"
            ],
            [
              "dim",
              "     Creating binary (application) `backend` package"
            ],
            [
              "cmd",
              "D:\\Rust>dir"
            ],
            [
              "out",
              "Cargo.toml    src"
            ],
            [
              "cmd",
              "D:\\Rust>dir src"
            ],
            [
              "out",
              "main.rs"
            ]
          ]
        },
        "ch3-005c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust>cargo new backend"
            ],
            [
              "err",
              "error: destination `backend` already exists"
            ]
          ]
        },
        "ch3-007": {
          "app": "vscode",
          "badge": "VS",
          "title": "Cargo.toml — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "[package]"
            ],
            [
              "out",
              "name = \"backend\""
            ],
            [
              "out",
              "version = \"0.1.0\""
            ],
            [
              "out",
              "edition = \"2021\""
            ]
          ]
        },
        "ch3-009a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "dim",
              "   Compiling backend v0.1.0 (D:\\Rust\\backend)"
            ],
            [
              "dim",
              "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.60s"
            ],
            [
              "dim",
              "     Running `target\\debug\\backend.exe`"
            ],
            [
              "ok",
              "Hello, world!"
            ]
          ]
        },
        "ch3-011": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run -- Alice"
            ],
            [
              "out",
              "Hello, world!"
            ],
            [
              "dim",
              "(Alice wasn't captured)"
            ]
          ]
        },
        "ch3-014a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run -- Alice"
            ],
            [
              "ok",
              "Hello, Alice!"
            ],
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "ok",
              "Hello, stranger!"
            ]
          ]
        },
        "ch3-016": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "fn greet(name: &str) -> String {"
            ],
            [
              "out",
              "    format!(\"Hello, {name}!\")"
            ],
            [
              "out",
              "}"
            ]
          ]
        },
        "ch3-019": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>git status"
            ],
            [
              "out",
              "On branch main"
            ],
            [
              "out",
              "Untracked files:"
            ],
            [
              "dim",
              "        Cargo.toml"
            ],
            [
              "dim",
              "        src/main.rs"
            ],
            [
              "dim",
              "        .gitignore"
            ]
          ]
        }
      },
      "nodes": {
        "ch3-001": {
          "speaker": "narrator",
          "text": "`Hello, world!` runs, and you don't rush into syntax.\nYou open your own web backend, written in PHP three years ago — you don't dare touch it anymore.\n\"Rewrite it,\" you tell yourself. \"In Rust.\"",
          "next": "ch3-002",
          "effects": {
            "time": 10
          }
        },
        "ch3-002": {
          "speaker": "you",
          "text": "\"Start with a project. It's one command.\"",
          "next": "ch3-003",
          "effects": {
            "time": 10
          }
        },
        "ch3-003": {
          "speaker": "narrator",
          "text": "`cargo new backend` takes one second.\nWhat `dir` lists is so little it feels wrong: one `Cargo.toml`, one `src`, and a single `main.rs` sitting inside.",
          "next": "ch3-004",
          "effects": {
            "time": 10
          }
        },
        "ch3-004": {
          "speaker": "narrator",
          "text": "The project is created. You want to confirm where it actually lives —",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "Type `dir` in the terminal to see where you are",
              "next": "ch3-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "Used dir to confirm the working directory",
              "why": "Know your working directory first. `cargo new` only creates the project where you're standing."
            },
            {
              "text": "Open Explorer and search all of C: for `backend`",
              "next": "ch3-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "Searched all of C: for backend",
              "why": "A full-drive search is slow and messy: it finds three folders named `backend` and you can't tell which one is new."
            },
            {
              "text": "Assume it failed and run `cargo new backend` again",
              "next": "ch3-005c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "Ran cargo new a second time",
              "why": "The project already exists. Running it again just gives `destination already exists` and wastes time."
            }
          ]
        },
        "ch3-005a": {
          "speaker": "narrator",
          "text": "`dir` answers cleanly: `Cargo.toml`, `src`, and a `.git` folder.\nYou stare at them like a parent seeing a newborn.",
          "next": "ch3-006",
          "effects": {
            "time": 10
          }
        },
        "ch3-005b": {
          "speaker": "narrator",
          "text": "Explorer spins for five minutes and finds three folders named `backend`: one empty, one a cache of some app, one the project you just made.\nYou go back to the terminal, type `dir` — it was right in front of you.",
          "next": "ch3-006",
          "effects": {
            "time": 10
          }
        },
        "ch3-005c": {
          "speaker": "narrator",
          "text": "The terminal answers: `error: destination 'backend' already exists`.\nYou blink, type `cd backend`, and the prompt changes. It was there all along.",
          "next": "ch3-006",
          "effects": {
            "time": 10
          }
        },
        "ch3-006": {
          "speaker": "narrator",
          "text": "The project folder is suspiciously clean:\n`Cargo.toml`, `src/main.rs`, `.gitignore`, `.git`.\nYou open `Cargo.toml`.",
          "next": "ch3-007",
          "effects": {
            "time": 10
          }
        },
        "ch3-007": {
          "speaker": "you",
          "text": "\"Four lines? No `node_modules`, no three hundred dependencies in `package.json`?\"",
          "next": "ch3-008",
          "effects": {
            "time": 10
          }
        },
        "ch3-008": {
          "speaker": "narrator",
          "text": "`Cargo.toml` says `edition = \"2021\"`. You think about —",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "Leave it as it is and get the project running",
              "next": "ch3-009a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "Kept edition = 2021",
              "why": "`edition` is the language edition. Cargo's default fits your toolchain; a beginner shouldn't touch it."
            },
            {
              "text": "Change it to `edition = \"nightly\"` — sounds newer",
              "next": "ch3-009b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "Set edition to nightly",
              "why": "`edition` only accepts `2015`, `2018`, `2021` (and `2024` on newer toolchains). There is no `nightly` edition."
            },
            {
              "text": "Delete the line to keep it simple",
              "next": "ch3-009c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "Deleted the edition line",
              "why": "Without it, cargo falls back to the 2015 edition rules, and modern syntax starts throwing strange errors."
            }
          ]
        },
        "ch3-009a": {
          "speaker": "narrator",
          "text": "`cargo run`.\nCompile, run, print. For once, not a single error.",
          "next": "ch3-010",
          "effects": {
            "time": 10
          }
        },
        "ch3-009b": {
          "speaker": "narrator",
          "text": "`cargo run` fails at once: `error: invalid value 'nightly' for 'edition'`.\nYou set it back to `2021` and run again. Only then does `Hello, world!` appear.",
          "next": "ch3-010",
          "effects": {
            "time": 10
          }
        },
        "ch3-009c": {
          "speaker": "narrator",
          "text": "`cargo run` works, but the 2015 module and `use` rules turn all the code you copied into red text.\nYou add `edition = \"2021\"` back, and then `Hello, world!` shows up.",
          "next": "ch3-010",
          "effects": {
            "time": 10
          }
        },
        "ch3-010": {
          "speaker": "narrator",
          "text": "After Hello, world!, you want your first real endpoint:\ntake a name, return `Hello, {name}!`.\nBut where do the arguments come from?",
          "next": "ch3-011",
          "effects": {
            "time": 10
          }
        },
        "ch3-011": {
          "speaker": "narrator",
          "text": "You proudly pass a name in.\nThe program thinks about it and answers: `Hello, world!`.",
          "next": "ch3-012",
          "effects": {
            "time": 10
          }
        },
        "ch3-012": {
          "speaker": "narrator",
          "text": "`Alice` after `--` was passed to the program by cargo, but the program never caught it.\nYou open the standard library docs and see two names: `args()` and `args_os()`.",
          "next": "ch3-013",
          "effects": {
            "time": 10
          }
        },
        "ch3-013": {
          "speaker": "narrator",
          "text": "For reading command-line arguments, you decide to —",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "`let args: Vec<String> = std::env::args().collect();` then `args.get(1)`",
              "next": "ch3-014a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "Collected the arguments into a Vec",
              "why": "`std::env::args()` returns an iterator. To index it, `collect()` it into a `Vec<String>` first."
            },
            {
              "text": "`let args = std::env::args();` then `args[1]` directly",
              "next": "ch3-014b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "Tried to index an iterator",
              "why": "Iterators can't be indexed with `[]`. `args()` is lazy — `collect()` it, or use `.nth(1)`."
            },
            {
              "text": "Just `println!(\"{:?}\", std::env::args());` to see what's inside",
              "next": "ch3-014c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "Printed args() directly",
              "why": "Printing it shows an internal `Args { inner: ... }` structure, not the arguments themselves."
            }
          ]
        },
        "ch3-014a": {
          "speaker": "narrator",
          "text": "`cargo run -- Alice` prints `Hello, Alice!`.\nYou use `args.get(1)` for the no-argument case too: `Hello, stranger!`.",
          "next": "ch3-015",
          "effects": {
            "time": 10
          }
        },
        "ch3-014b": {
          "speaker": "narrator",
          "text": "Red text: `error[E0608]: cannot index into a value of type std::env::Args`.\nYou switch to `let args: Vec<String> = std::env::args().collect();` and the program finally recognizes `Alice`.",
          "next": "ch3-015",
          "effects": {
            "time": 10
          }
        },
        "ch3-014c": {
          "speaker": "narrator",
          "text": "The screen shows `Args { inner: Args { inner: ... } }`.\nYou sigh and switch to `let args: Vec<String> = std::env::args().collect();`.",
          "next": "ch3-015",
          "effects": {
            "time": 10
          }
        },
        "ch3-015": {
          "speaker": "narrator",
          "text": "Arguments work. Now you want to pull the greeting into a function, so other endpoints can reuse it.",
          "next": "ch3-016",
          "effects": {
            "time": 10
          }
        },
        "ch3-016": {
          "speaker": "you",
          "text": "\"How do I write the signature again? `fn greet(name)`...?\"",
          "next": "ch3-017",
          "effects": {
            "time": 10
          }
        },
        "ch3-017": {
          "speaker": "narrator",
          "text": "You write the function signature as —",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "`fn greet(name: &str) -> String`",
              "next": "ch3-018a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "Wrote fn greet(name: &str) -> String",
              "why": "Rust wants a type on every parameter. Borrowing `&str` keeps ownership, and returning `String` is the easy path."
            },
            {
              "text": "`fn greet(name: String) -> &str`",
              "next": "ch3-018b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "Wrote a signature returning a reference",
              "why": "Returning a reference without a lifetime triggers `missing lifetime specifier`: the compiler can't tell what the return value borrows from."
            },
            {
              "text": "`fn greet(name)` and let the compiler guess the type",
              "next": "ch3-018c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "Omitted the parameter type",
              "why": "Rust deliberately does not infer function parameter types. Signatures must be explicit."
            }
          ]
        },
        "ch3-018a": {
          "speaker": "narrator",
          "text": "`fn greet(name: &str) -> String { format!(\"Hello, {name}!\") }`.\nThe call site passes `&args[1]`, and it compiles first try. You're not used to things going smoothly.",
          "next": "ch3-019",
          "effects": {
            "time": 10
          }
        },
        "ch3-018b": {
          "speaker": "narrator",
          "text": "The compiler: `error[E0106]: missing lifetime specifier`, with a helpful suggestion attached.\nYou follow it and change the signature to `fn greet(name: &str) -> String`. It compiles.",
          "next": "ch3-019",
          "effects": {
            "time": 10
          }
        },
        "ch3-018c": {
          "speaker": "narrator",
          "text": "The compiler: `error: expected type, found name`.\nYou add `name: &str`, then realize the return type needs `-> String` too. Now it compiles.",
          "next": "ch3-019",
          "effects": {
            "time": 10
          }
        },
        "ch3-019": {
          "speaker": "narrator",
          "text": "The project runs. You type `git status` to see what you've written.\nThe output is clean: only `Cargo.toml`, `src/main.rs`, `.gitignore`.\nYou open `.gitignore`; the first line says `/target`.",
          "next": "ch3-020",
          "effects": {
            "time": 10
          }
        },
        "ch3-020": {
          "speaker": "narrator",
          "text": "You close the terminal and open the three-thousand-line `index.php` of your old backend.\n\"As of today, you belong to Rust.\"",
          "next": "ch3-end",
          "effects": {
            "time": 10
          }
        },
        "ch3-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch4",
      "number": "04",
      "title": "VS Code's 32 Extensions",
      "tagline": "Before good work, install plugins. How many? That's fate.",
      "goal": "Set up the editor: completion, formatting, module declarations — none may be missing.",
      "status": "ready",
      "minutes": 260,
      "start": "ch4-001",
      "complete": {
        "title": "The editor finally stopped being red.",
        "text": "`rust-analyzer` works, `rustfmt` works, and `main.rs` can finally see `handlers.rs`.\nTime to copy the first chunk of legacy code into Rust."
      },
      "screens": {
        "ch4-001": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "dim",
              "fn main() {"
            ],
            [
              "dim",
              "    println!(\"Hello, world!\");"
            ],
            [
              "dim",
              "}"
            ],
            [
              "warn",
              "No highlighting · no completion · fn and let look like comments"
            ]
          ]
        },
        "ch4-003": {
          "app": "vscode",
          "badge": "VS",
          "title": "Extensions: rust — Visual Studio Code",
          "lines": [
            [
              "out",
              "Rust Helper Pro        1.2M installs"
            ],
            [
              "dim",
              "rust-tools             ..."
            ],
            [
              "out",
              "rust-analyzer          rust-lang"
            ]
          ]
        },
        "ch4-006": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "fn main() {"
            ],
            [
              "out",
              "    println!(\"Hello, world!\");"
            ],
            [
              "warn",
              "Downloading rust-analyzer server... 0%"
            ],
            [
              "bar",
              "0% rust-analyzer server"
            ]
          ]
        },
        "ch4-009a": {
          "app": "vscode",
          "badge": "VS",
          "title": "Output — rust-analyzer",
          "lines": [
            [
              "dim",
              "Connecting to github.com ..."
            ],
            [
              "err",
              "timeout"
            ],
            [
              "bar",
              "100% rust-analyzer server"
            ],
            [
              "ok",
              "rust-analyzer is ready"
            ]
          ]
        },
        "ch4-010": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "let mut v = Vec::new();"
            ],
            [
              "out",
              "v."
            ],
            [
              "dim",
              "push  pop  len  iter  sort  drain  extend  capacity  clear  ... 18 more"
            ]
          ]
        },
        "ch4-012": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "match x {"
            ],
            [
              "out",
              "  1 => a,"
            ],
            [
              "out",
              "    2 => b,"
            ],
            [
              "out",
              "       _ => c,"
            ],
            [
              "warn",
              "Spaces and tabs mixed · match arms crooked like stairs"
            ]
          ]
        },
        "ch4-014a": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "match x {"
            ],
            [
              "out",
              "    1 => a,"
            ],
            [
              "out",
              "    2 => b,"
            ],
            [
              "out",
              "    _ => c,"
            ],
            [
              "out",
              "}"
            ],
            [
              "ok",
              "rustfmt — saved and formatted"
            ]
          ]
        },
        "ch4-018a": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "mod handlers;"
            ],
            [
              "dim",
              "indexing..."
            ],
            [
              "ok",
              "handlers:: completion ready"
            ]
          ]
        }
      },
      "nodes": {
        "ch4-001": {
          "speaker": "narrator",
          "text": "You install VS Code and open the `backend` folder with \"Open Folder\".\nEvery line in `main.rs` is grey: no highlighting, no completion. `fn` and `let` look like comments.",
          "next": "ch4-002",
          "effects": {
            "time": 10
          }
        },
        "ch4-002": {
          "speaker": "you",
          "text": "\"Let's install a Rust extension first.\"",
          "next": "ch4-003",
          "effects": {
            "time": 10
          }
        },
        "ch4-003": {
          "speaker": "narrator",
          "text": "Searching `rust` in the marketplace returns 400+ results.\nNumber one is `Rust Helper Pro`, a flame icon, 1.2M downloads. Third is `rust-analyzer`, published by `rust-lang`.",
          "next": "ch4-004",
          "effects": {
            "time": 10
          }
        },
        "ch4-004": {
          "speaker": "narrator",
          "text": "Which one do you install?",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "Install `rust-analyzer` (publisher `rust-lang`)",
              "next": "ch4-005a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "Installed the official rust-analyzer",
              "why": "Check the publisher: `rust-lang`. `rust-analyzer` is the official language server behind completion, go-to-definition and diagnostics."
            },
            {
              "text": "Install the most-downloaded `Rust Helper Pro`",
              "next": "ch4-005b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "Installed Rust Helper Pro",
              "why": "Downloads don't mean official. This one asks for 3 more extensions and then fights the real language server over completion."
            },
            {
              "text": "Install the one named `Rust (deprecated)`",
              "next": "ch4-005c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "Installed the deprecated Rust extension",
              "why": "`deprecated` means exactly that. It's unmaintained and can't parse modern rustc diagnostics."
            }
          ]
        },
        "ch4-005a": {
          "speaker": "narrator",
          "text": "After install, a small `rust-analyzer` icon spins in the status bar and turns green.\nYou open `main.rs`: `fn` is blue, `String` is orange, and `Vec` has a thin underline.",
          "next": "ch4-006",
          "effects": {
            "time": 10
          }
        },
        "ch4-005b": {
          "speaker": "narrator",
          "text": "After `Rust Helper Pro`, it asks for `Rust Helper Core`, `Rust Helper Snippets` and `Rust Helper AI Chat`.\nBy the third one, two completion popups fight each other.\nYou uninstall them all and install `rust-analyzer`.",
          "next": "ch4-006",
          "effects": {
            "time": 10
          }
        },
        "ch4-005c": {
          "speaker": "narrator",
          "text": "The deprecated extension marks 17 red errors the moment you open the file — all of them wrong.\nYou uninstall it and install `rust-analyzer`.",
          "next": "ch4-006",
          "effects": {
            "time": 10
          }
        },
        "ch4-006": {
          "speaker": "narrator",
          "text": "The editor settles down. You're about to write code when a notification pops up:\n`Downloading rust-analyzer server... 0%`",
          "next": "ch4-007",
          "effects": {
            "time": 10
          }
        },
        "ch4-007": {
          "speaker": "you",
          "text": "\"...0% for ten minutes now.\"",
          "next": "ch4-008",
          "effects": {
            "time": 10
          }
        },
        "ch4-008": {
          "speaker": "narrator",
          "text": "Stuck at 0%, you decide to —",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "Open the Output panel to see what it's connecting to",
              "next": "ch4-009a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "Opened Output and found where the download stalled",
              "why": "The server binary downloads from GitHub, which is exactly where networks and proxies stall. Read the log to see the address."
            },
            {
              "text": "Click Retry twenty times",
              "next": "ch4-009b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "Clicked Retry twenty times",
              "why": "Same address, same result, twenty times. The download path is stuck; luck isn't the problem."
            },
            {
              "text": "Uninstall VS Code and reinstall it",
              "next": "ch4-009c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "Reinstalled VS Code",
              "why": "Extensions and settings live in your user folder. Reinstalling VS Code changes nothing and costs ten minutes."
            }
          ]
        },
        "ch4-009a": {
          "speaker": "narrator",
          "text": "The Output panel says it's connecting to `github.com` and timing out.\nYou set the proxy in settings and run `Developer: Reload Window`. The bar starts moving. Two minutes later: `rust-analyzer is ready`.",
          "next": "ch4-010",
          "effects": {
            "time": 10
          }
        },
        "ch4-009b": {
          "speaker": "narrator",
          "text": "On the eleventh click the notification finally changes: `Download failed: timeout`.\nOnly then do you open Output and see it has been calling `github.com` all along. With the proxy set, the bar moves.",
          "next": "ch4-010",
          "effects": {
            "time": 10
          }
        },
        "ch4-009c": {
          "speaker": "narrator",
          "text": "After the reinstall the extensions are still there and the notification still says `0%`.\nYou open Output, see the `github.com` timeouts, set the proxy, and the bar finally moves.",
          "next": "ch4-010",
          "effects": {
            "time": 10
          }
        },
        "ch4-010": {
          "speaker": "narrator",
          "text": "Completion works. You write `let mut v = Vec::new();`, type `v.`, and the suggestion list appears.",
          "next": "ch4-011",
          "effects": {
            "time": 10
          }
        },
        "ch4-011": {
          "speaker": "system",
          "text": "push  pop  len  iter  sort  drain  extend  capacity  clear  ... 18 more",
          "next": "ch4-012",
          "effects": {
            "time": 10
          }
        },
        "ch4-012": {
          "speaker": "narrator",
          "text": "You hit `Ctrl+S` with satisfaction. The file saves, but the indentation mixes spaces and tabs and the `match` arms lean like a staircase.",
          "next": "ch4-013",
          "effects": {
            "time": 10
          }
        },
        "ch4-013": {
          "speaker": "narrator",
          "text": "How do you make it line up automatically?",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "Turn on `Editor: Format On Save` and confirm the formatter is `rustfmt`",
              "next": "ch4-014a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "Turned on Format On Save",
              "why": "`rustfmt` is Rust's official formatter. With Format On Save, every save reflows the file to the official style."
            },
            {
              "text": "Align all 200 lines by hand",
              "next": "ch4-014b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "Aligned 200 lines by hand",
              "why": "You align it once, change one line, and it's crooked again. Give this to a tool, not to patience."
            },
            {
              "text": "Turn off indent guides and ignore it",
              "next": "ch4-014c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "Turned off indent guides",
              "why": "Hiding the guides doesn't tidy the code; it just makes it harder for the next reader — usually you."
            }
          ]
        },
        "ch4-014a": {
          "speaker": "narrator",
          "text": "Save. The file formats itself: `use` lines grouped, indentation unified to 4 spaces, `match` arms straight.\nThe status bar flashes a tiny `rustfmt`.",
          "next": "ch4-015",
          "effects": {
            "time": 10
          }
        },
        "ch4-014b": {
          "speaker": "narrator",
          "text": "You align 200 lines. The next day you add one `if` and the whole function leans over again.\nYou sigh, open settings and tick `Editor: Format On Save`.",
          "next": "ch4-015",
          "effects": {
            "time": 10
          }
        },
        "ch4-014c": {
          "speaker": "narrator",
          "text": "With the guides off it looks \"fine\" — until you notice two of the three indent levels are wrong.\nYou quietly turn on `Editor: Format On Save`.",
          "next": "ch4-015",
          "effects": {
            "time": 10
          }
        },
        "ch4-015": {
          "speaker": "narrator",
          "text": "All set. You create `src/handlers.rs` and start moving the route handlers out of `main.rs`.",
          "next": "ch4-016",
          "effects": {
            "time": 10
          }
        },
        "ch4-016": {
          "speaker": "you",
          "text": "\"How do I reference it from `main.rs` again?\"",
          "next": "ch4-017",
          "effects": {
            "time": 10
          }
        },
        "ch4-017": {
          "speaker": "narrator",
          "text": "To use the `handlers` module from `main.rs`, you decide to —",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "Add `mod handlers;` at the top of `main.rs` and call `handlers::xxx`",
              "next": "ch4-018a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "Declared the submodule with mod",
              "why": "Rust doesn't scan files automatically. `mod handlers;` tells the compiler to read `handlers.rs` next to it, and the names must match."
            },
            {
              "text": "Just write `use handlers::*;` without `mod`",
              "next": "ch4-018b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "Used a module that was never declared",
              "why": "Without `mod`, the compiler doesn't know the file exists and reports `unresolved import`."
            },
            {
              "text": "Move `handlers.rs` into `src/mod/` and write `mod handlers;`",
              "next": "ch4-018c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "Moved the module file into src/mod",
              "why": "`src/mod/handlers.rs` isn't a module path; `mod.rs` is the old style. For a beginner, `src/handlers.rs` is right."
            }
          ]
        },
        "ch4-018a": {
          "speaker": "narrator",
          "text": "You type `mod handlers;` and the status bar flashes `indexing...`. Two seconds later, completion appears after `handlers::`.",
          "next": "ch4-019",
          "effects": {
            "time": 10
          }
        },
        "ch4-018b": {
          "speaker": "narrator",
          "text": "The compiler: `error[E0432]: unresolved import handlers`.\nYou add a line `mod handlers;` above it and the red squiggle disappears.",
          "next": "ch4-019",
          "effects": {
            "time": 10
          }
        },
        "ch4-018c": {
          "speaker": "narrator",
          "text": "The compiler: `file not found for module handlers`.\nYou move it back to `src/handlers.rs`, restore `mod handlers;`, and everything works.",
          "next": "ch4-019",
          "effects": {
            "time": 10
          }
        },
        "ch4-019": {
          "speaker": "narrator",
          "text": "The editor is configured and the modules are split.\nYou open the old `api.php` and start copying line by line into Rust —\nfirst up is a function that walks the user list and adds a user to it while walking.",
          "next": "ch4-020",
          "effects": {
            "time": 10
          }
        },
        "ch4-020": {
          "speaker": "you",
          "text": "\"This... should copy over to Rust directly, right?\"",
          "next": "ch4-021",
          "effects": {
            "time": 10
          }
        },
        "ch4-021": {
          "speaker": "narrator",
          "text": "\"It can.\" The compiler answers from the other side of the screen. \"But it has a friend who wants a word with you.\"",
          "next": "ch4-end",
          "effects": {
            "time": 10
          }
        },
        "ch4-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch5",
      "number": "05",
      "title": "Borrow Checker",
      "tagline": "The compiler isn't stopping you. It just wants you to say what you mean.",
      "goal": "Read every borrow-checker error and port the old backend's logic into Rust.",
      "status": "ready",
      "minutes": 880,
      "start": "ch5-001",
      "complete": {
        "title": "It compiles. For once, the red text makes sense.",
        "text": "Ownership, borrowing, lifetimes — each took a turn teaching you today.\nNext stop: the first dependency in `Cargo.toml`."
      },
      "screens": {
        "ch5-002": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error[E0502]: cannot borrow `users` as mutable because it is also borrowed as immutable"
            ],
            [
              "dim",
              "  --> src/main.rs:4:9"
            ],
            [
              "dim",
              "   | for u in &users {"
            ],
            [
              "dim",
              "   |     users.push(\"carol\");"
            ],
            [
              "dim",
              "   |     ^^^^^^^^^^^^^^^^^^^ mutable borrow occurs here"
            ]
          ]
        },
        "ch5-005a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "out",
              "alice"
            ],
            [
              "out",
              "bob"
            ],
            [
              "out",
              "carol"
            ],
            [
              "out",
              "carol"
            ]
          ]
        },
        "ch5-007": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "fn pick<'a>(a: &'a str, b: &'a str) -> &'a str {"
            ],
            [
              "out",
              "    if a.len() > b.len() { a } else { b }"
            ],
            [
              "out",
              "}"
            ]
          ]
        },
        "ch5-008a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "ok",
              "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.31s"
            ]
          ]
        },
        "ch5-009": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "let f = store.first();"
            ],
            [
              "out",
              "store.users.push(\"dave\".into());"
            ],
            [
              "out",
              "println!(\"{f}\");"
            ],
            [
              "err",
              "error[E0502]: cannot borrow `store.users` as mutable because it is also borrowed as immutable"
            ]
          ]
        },
        "ch5-011a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "ok",
              "alice"
            ],
            [
              "ok",
              "dave"
            ]
          ]
        },
        "ch5-013": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "add_user(&mut users, &users[0]);"
            ],
            [
              "err",
              "error[E0502]: cannot borrow `users` as immutable because it is also borrowed as mutable"
            ]
          ]
        },
        "ch5-014a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "ok",
              "users: [alice, bob, carol, dave]"
            ]
          ]
        }
      },
      "nodes": {
        "ch5-001": {
          "speaker": "narrator",
          "text": "You copy the \"modify while iterating\" logic over:\n`let mut users = vec![\"alice\", \"bob\"];`\n`for u in &users { users.push(\"carol\"); }`",
          "next": "ch5-002",
          "effects": {
            "time": 40
          }
        },
        "ch5-002": {
          "speaker": "narrator",
          "text": "`cargo check` turns red without hesitation.\nThe compiler points at `for u in &users`: you're borrowing it and trying to push into it at the same time.",
          "next": "ch5-003",
          "effects": {
            "time": 40
          }
        },
        "ch5-003": {
          "speaker": "you",
          "text": "\"I just want to add one user. Is that really too much to ask?\"",
          "next": "ch5-004",
          "effects": {
            "time": 40
          }
        },
        "ch5-004": {
          "speaker": "narrator",
          "text": "Why can't you `push` while iterating? You decide to —",
          "effects": {
            "time": 40
          },
          "choices": [
            {
              "text": "Record the length and loop by index `for i in 0..len { ... }`",
              "next": "ch5-005a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 40
              },
              "log": "Switched to an index loop",
              "why": "`for u in &users` holds an immutable borrow for the whole loop; `push` needs a mutable one, and they can't coexist. An index loop holds no borrow."
            },
            {
              "text": "Just add `mut` to `users`",
              "next": "ch5-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 40
              },
              "log": "Added mut to users again",
              "why": "`users` is already `let mut`. The error isn't about mutability — it's that the loop has borrowed it."
            },
            {
              "text": "Wrap the `push` in `unsafe { ... }`",
              "next": "ch5-005c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 40
              },
              "log": "Tried to bypass the borrow checker with unsafe",
              "why": "`unsafe` doesn't switch off the borrow checker; it only unlocks a few low-level operations. This still won't compile."
            }
          ]
        },
        "ch5-005a": {
          "speaker": "narrator",
          "text": "It compiles. But `carol` shows up twice, and it takes you ten minutes to see why: `len` was computed outside the loop.\nAt least it did exactly what you said.",
          "next": "ch5-006",
          "effects": {
            "time": 40
          }
        },
        "ch5-005b": {
          "speaker": "narrator",
          "text": "You change `let users` to `let mut users`. The compiler points out it already is mutable, and the error is word for word the same.\nYou finally read the `help:` below and see it suggests a different way to iterate.",
          "next": "ch5-006",
          "effects": {
            "time": 40
          }
        },
        "ch5-005c": {
          "speaker": "narrator",
          "text": "The compiler still reports `E0502`, plus a line: `borrow checker runs even in unsafe code`.\nYou delete `unsafe` and read the help properly.",
          "next": "ch5-006",
          "effects": {
            "time": 40
          }
        },
        "ch5-006": {
          "speaker": "narrator",
          "text": "Next you write a function that picks the longer name:\n`fn pick(a: &str, b: &str) -> &str { if a.len() > b.len() { a } else { b } }`\nThe compiler asks you to annotate lifetimes.",
          "next": "ch5-007",
          "effects": {
            "time": 40
          }
        },
        "ch5-007": {
          "speaker": "narrator",
          "text": "For `pick`'s lifetimes, you write —",
          "effects": {
            "time": 40
          },
          "choices": [
            {
              "text": "`fn pick<'a>(a: &'a str, b: &'a str) -> &'a str`",
              "next": "ch5-008a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 40
              },
              "log": "Annotated the lifetimes with 'a",
              "why": "With two reference inputs and a reference output, the compiler can't tell whose lifetime the output has. `<'a>` says it explicitly."
            },
            {
              "text": "Return `String` instead, with `a.to_string()`",
              "next": "ch5-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 40
              },
              "log": "Changed the return type to String",
              "why": "Returning `String` compiles, but every call allocates and copies. You're only borrowing existing data; you don't need to give up ownership."
            },
            {
              "text": "Slap `'static` on the return type so it lives longest",
              "next": "ch5-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 40
              },
              "log": "Marked the return value as 'static",
              "why": "`'static` means the reference lives for the whole program. `a` and `b` are borrowed from the caller; the compiler won't let you call them `'static`."
            }
          ]
        },
        "ch5-008a": {
          "speaker": "narrator",
          "text": "The lifetimes are annotated and it compiles.\nSuddenly `<'a>` isn't mysterious — it just tells the compiler: the return value lives as long as the input.",
          "next": "ch5-009",
          "effects": {
            "time": 40
          }
        },
        "ch5-008b": {
          "speaker": "narrator",
          "text": "It compiles. But `clippy` has a remark:\n`you're allocating a String just to return a slice of it`.\nYou switch back to the `'a` version.",
          "next": "ch5-009",
          "effects": {
            "time": 40
          }
        },
        "ch5-008c": {
          "speaker": "narrator",
          "text": "The compiler: `lifetime may not live long enough`.\nYou write `<'a>` properly and tie the return value to the inputs.",
          "next": "ch5-009",
          "effects": {
            "time": 40
          }
        },
        "ch5-009": {
          "speaker": "narrator",
          "text": "Next: a `Store` struct holding users.\n`let f = store.first(); store.users.push(\"dave\".into()); println!(\"{f}\");`\n`E0502` again — this time `first()` and `push` collide.",
          "next": "ch5-010",
          "effects": {
            "time": 40
          }
        },
        "ch5-010": {
          "speaker": "narrator",
          "text": "`E0502` again. This time you decide to —",
          "effects": {
            "time": 40
          },
          "choices": [
            {
              "text": "Print `f` first, then `push`",
              "next": "ch5-011a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 40
              },
              "log": "Moved println before push",
              "why": "`f` is an immutable borrow into `store.users`. While it lives, `store` can't be touched mutably. Just shorten the borrow."
            },
            {
              "text": "Give `first` a `&mut self` — mutable means it can change",
              "next": "ch5-011b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 40
              },
              "log": "Changed first to &mut self",
              "why": "Changing `&self` to `&mut self` doesn't fix it: one mutable borrow still can't coexist with another. The conflict comes earlier."
            },
            {
              "text": "Use `std::mem::transmute` to conjure `f`",
              "next": "ch5-011c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 40
              },
              "log": "Tried transmute to bypass the borrow checker",
              "why": "`transmute` hides the borrow relationship from the compiler, which is exactly how dangling references happen. That's UB, not a fix."
            }
          ]
        },
        "ch5-011a": {
          "speaker": "narrator",
          "text": "You move `println!` above `push` and it compiles.\nYou remember your first Rust proverb: **keep borrows short**.",
          "next": "ch5-012",
          "effects": {
            "time": 40
          }
        },
        "ch5-011b": {
          "speaker": "narrator",
          "text": "The compiler: `cannot borrow store.users as mutable more than once at a time` — and now calling `first()` needs `let mut store`.\nYou put `&self` back and print before `push`.",
          "next": "ch5-012",
          "effects": {
            "time": 40
          }
        },
        "ch5-011c": {
          "speaker": "narrator",
          "text": "The screen fills with garbage and the program crashes right after `push` — a dangling reference.\nYou delete `transmute` and print before `push`.",
          "next": "ch5-012",
          "effects": {
            "time": 40
          }
        },
        "ch5-012": {
          "speaker": "narrator",
          "text": "Last one: you want to pass the first user's name into `add_user(&mut users, &users[0])`.\nThe compiler flags both borrows and still says no.",
          "next": "ch5-013",
          "effects": {
            "time": 40
          }
        },
        "ch5-013": {
          "speaker": "narrator",
          "text": "`&mut users` and `&users[0]` collide. You decide to —",
          "effects": {
            "time": 40
          },
          "choices": [
            {
              "text": "`clone()` the name into its own variable, then call",
              "next": "ch5-014a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 40
              },
              "log": "Cloned the name before calling",
              "why": "`&mut users` and `&users[0]` overlap: one mutable, one immutable, and that's not allowed. Clone the name first and the borrows separate."
            },
            {
              "text": "Write `add_user(&mut users, &mut users[0])`",
              "next": "ch5-014b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 40
              },
              "log": "Made two mutable borrows collide",
              "why": "Two mutable borrows into the same `Vec` would let both sides write the same memory; the borrow checker can't allow that."
            },
            {
              "text": "Take `users: Vec<String>` by value and pass the whole list",
              "next": "ch5-014c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 40
              },
              "log": "Passed the whole Vec by value",
              "why": "By value gives up ownership of the whole `Vec`; your variable is unusable until the function returns, and every call moves the entire list."
            }
          ]
        },
        "ch5-014a": {
          "speaker": "narrator",
          "text": "You clone the name and the call compiles.\nYou start to get it: the borrow checker isn't forbidding the work, it just wants you to be clear about it.",
          "next": "ch5-015",
          "effects": {
            "time": 40
          }
        },
        "ch5-014b": {
          "speaker": "narrator",
          "text": "The compiler: `cannot borrow users as mutable more than once at a time`.\nYou stare for three seconds, then realize `&mut users` and `&mut users[0]` are two mutable borrows of the same memory.",
          "next": "ch5-015",
          "effects": {
            "time": 40
          }
        },
        "ch5-014c": {
          "speaker": "narrator",
          "text": "It compiles, but the function took `users` with it, and the next `users.len()` fails.\nYou go back to borrowing and clone the name first.",
          "next": "ch5-015",
          "effects": {
            "time": 40
          }
        },
        "ch5-015": {
          "speaker": "narrator",
          "text": "That night, for the first time, the red text doesn't feel so annoying.\nEvery error comes with a `help:`, and almost every one of them is right.",
          "next": "ch5-016",
          "effects": {
            "time": 40
          }
        },
        "ch5-016": {
          "speaker": "you",
          "text": "\"Fine. Time to write real endpoints.\"",
          "next": "ch5-017",
          "effects": {
            "time": 40
          }
        },
        "ch5-017": {
          "speaker": "narrator",
          "text": "You open `Cargo.toml` to add the first dependency: `axum`, a web framework.",
          "next": "ch5-end",
          "effects": {
            "time": 40
          }
        },
        "ch5-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 40
          }
        }
      }
    },
    {
      "id": "ch6",
      "number": "06",
      "title": "Dependency Hell",
      "tagline": "The crates.io progress bar is longer than life itself.",
      "goal": "Pull in axum and serde and get the first JSON endpoint running.",
      "status": "ready",
      "minutes": 345,
      "start": "ch6-001",
      "complete": {
        "title": "The JSON endpoint is live — on localhost.",
        "text": "137 crates, one route, one line of JSON.\nYou look at it and think the old backend's 400 ms responses don't seem that far away."
      },
      "screens": {
        "ch6-002": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "warn",
              "    Updating crates.io index"
            ],
            [
              "warn",
              "    Updating crates.io index"
            ],
            [
              "dim",
              "(still spinning after ten minutes)"
            ]
          ]
        },
        "ch6-005a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "ok",
              "    Updating crates.io index  (2s)"
            ],
            [
              "bar",
              "100% Compiling 137 dependencies"
            ],
            [
              "ok",
              "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 15m 02s"
            ]
          ]
        },
        "ch6-007": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "use axum::{routing::get, Router};"
            ],
            [
              "out",
              "let app = Router::new().route(\"/\", get(|| async { \"Hello, Rust!\" }));"
            ],
            [
              "ok",
              "cargo build: 0 errors"
            ]
          ]
        },
        "ch6-011a": {
          "app": "vscode",
          "badge": "VS",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "#[derive(Serialize, Deserialize)]"
            ],
            [
              "out",
              "struct User { id: u32, name: String }"
            ],
            [
              "ok",
              "cargo build: 0 errors"
            ]
          ]
        },
        "ch6-013": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo tree --depth 1"
            ],
            [
              "out",
              "axum v0.7.5"
            ],
            [
              "out",
              "├── bytes v1.6.0"
            ],
            [
              "out",
              "├── http v1.1.0"
            ],
            [
              "out",
              "├── hyper v1.4.1"
            ],
            [
              "out",
              "├── serde v1.0.203"
            ],
            [
              "out",
              "├── tokio v1.38.0"
            ],
            [
              "out",
              "├── tower v0.4.13"
            ],
            [
              "out",
              "└── ... 131 more"
            ]
          ]
        },
        "ch6-018a": {
          "app": "browser",
          "badge": "WEB",
          "title": "127.0.0.1:3000/api/users",
          "url": "http://127.0.0.1:3000/api/users",
          "lines": [
            [
              "out",
              "[{\"id\":1,\"name\":\"alice\"}]"
            ],
            [
              "dim",
              "(cargo run is listening in the terminal)"
            ]
          ]
        }
      },
      "nodes": {
        "ch6-001": {
          "speaker": "narrator",
          "text": "You open `Cargo.toml` and add one line under `[dependencies]`:\n`axum = \"0.7\"`",
          "next": "ch6-002",
          "effects": {
            "time": 15
          }
        },
        "ch6-002": {
          "speaker": "narrator",
          "text": "`cargo build` starts.\n`Updating crates.io index` flashes once, twice, and then just keeps flashing.",
          "next": "ch6-003",
          "effects": {
            "time": 15
          }
        },
        "ch6-003": {
          "speaker": "you",
          "text": "\"`Updating crates.io index` has been spinning for ten minutes.\"",
          "next": "ch6-004",
          "effects": {
            "time": 15
          }
        },
        "ch6-004": {
          "speaker": "narrator",
          "text": "The download stalls. You decide to —",
          "effects": {
            "time": 15
          },
          "choices": [
            {
              "text": "Configure a mirror in `~/.cargo/config.toml` (rsproxy), then `cargo build`",
              "next": "ch6-005a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 15
              },
              "log": "Configured a crates.io mirror",
              "why": "The crates.io index and downloads often time out locally. A mirror is the stable, fast fix."
            },
            {
              "text": "Set the system proxy to `127.0.0.1:7890` (no proxy app running)",
              "next": "ch6-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 15
              },
              "log": "Set a proxy that doesn't exist",
              "why": "With no proxy app running, every request goes to a dead port. Slower than not using one."
            },
            {
              "text": "Manually download `axum.crate` and unpack it into `src/`",
              "next": "ch6-005c",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 15
              },
              "log": "Unpacked axum into src",
              "why": "Cargo doesn't look in `src/` for dependencies. Manually unpacked source has no version record and can't resolve its own dependencies."
            }
          ]
        },
        "ch6-005a": {
          "speaker": "narrator",
          "text": "With the mirror set, `Updating crates.io index` finishes in two seconds.\nThen downloads and compilation of 137 crates — fifteen minutes for the first build.",
          "next": "ch6-006",
          "effects": {
            "time": 15
          }
        },
        "ch6-005b": {
          "speaker": "narrator",
          "text": "The terminal reports `failed to connect to 127.0.0.1:7890`.\nAfter a long look at your settings, you realize the proxy app isn't running. You turn the proxy off, set a mirror, and the index finishes in two seconds.",
          "next": "ch6-006",
          "effects": {
            "time": 15
          }
        },
        "ch6-005c": {
          "speaker": "narrator",
          "text": "You unpack `axum.crate`, and `cargo build` still hangs on `Updating crates.io index`.\nYou delete `src/axum`, configure a mirror, and the index finishes in two seconds.",
          "next": "ch6-006",
          "effects": {
            "time": 15
          }
        },
        "ch6-006": {
          "speaker": "narrator",
          "text": "It compiles. You write the first route and stare at the screen waiting for an error.\nNothing. You're not used to this.",
          "next": "ch6-007",
          "effects": {
            "time": 15
          }
        },
        "ch6-007": {
          "speaker": "narrator",
          "text": "Just those few lines. No red squiggles; after saving, the status bar reads `0 errors`.",
          "next": "ch6-008",
          "effects": {
            "time": 15
          }
        },
        "ch6-008": {
          "speaker": "narrator",
          "text": "Then you want JSON too, so you open the docs for `serde` + `serde_json`.\nUnder `[dependencies]` you write: `serde = { version = \"1\", features = [\"derive\"] }`.",
          "next": "ch6-009",
          "effects": {
            "time": 15
          }
        },
        "ch6-009": {
          "speaker": "you",
          "text": "\"Wait, what is `features = [\"derive\"]`? Can't I just write `serde = \"1\"`?\"",
          "next": "ch6-010",
          "effects": {
            "time": 15
          }
        },
        "ch6-010": {
          "speaker": "narrator",
          "text": "Do you add `features = [\"derive\"]`?",
          "effects": {
            "time": 15
          },
          "choices": [
            {
              "text": "Add it: `#[derive(Serialize, Deserialize)]` comes from the `derive` feature",
              "next": "ch6-011a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 15
              },
              "log": "Enabled the derive feature for serde",
              "why": "serde ships without the derive macros by default. Without this feature, `#[derive(Serialize)]` fails with `cannot find derive macro`."
            },
            {
              "text": "Don't add it — hand-write `impl Serialize for User`",
              "next": "ch6-011b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 15
              },
              "log": "Decided to hand-write the Serialize impl",
              "why": "A hand-written `impl Serialize` is dozens of lines covering field names, `Option` and nesting. That's exactly what the derive macro is for."
            },
            {
              "text": "Also add `serde_derive` to `Cargo.toml`",
              "next": "ch6-011c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 15
              },
              "log": "Added both serde and serde_derive",
              "why": "`serde_derive` must match `serde` exactly. Writing both by hand invites version conflicts; `features = [\"derive\"]` aligns them for you."
            }
          ]
        },
        "ch6-011a": {
          "speaker": "narrator",
          "text": "You write `#[derive(Serialize, Deserialize)] struct User { id: u32, name: String }`.\nThe compiler has no objections.",
          "next": "ch6-012",
          "effects": {
            "time": 15
          }
        },
        "ch6-011b": {
          "speaker": "narrator",
          "text": "You give up at the thirtieth field. The `serialize_map` calls in your hand-written impl still aren't right.\nYou go back to `Cargo.toml` and add `features = [\"derive\"]`.",
          "next": "ch6-012",
          "effects": {
            "time": 15
          }
        },
        "ch6-011c": {
          "speaker": "narrator",
          "text": "`cargo build` reports `failed to select a version for serde_derive`: the version you pinned doesn't match what `serde` resolved.\nYou delete it and use `features = [\"derive\"]` instead.",
          "next": "ch6-012",
          "effects": {
            "time": 15
          }
        },
        "ch6-012": {
          "speaker": "narrator",
          "text": "`cargo build` passes. You run `cargo tree --depth 1` to see what you've actually pulled in.",
          "next": "ch6-013",
          "effects": {
            "time": 15
          }
        },
        "ch6-013": {
          "speaker": "narrator",
          "text": "The tree grows out. A few familiar names hang under `axum`, and below them more than a hundred you've never heard of.",
          "next": "ch6-014",
          "effects": {
            "time": 15
          }
        },
        "ch6-014": {
          "speaker": "narrator",
          "text": "137 crates. You stare at the number and remember the `node_modules` that one `npm install` used to produce.\n\"About the same,\" you mutter.",
          "next": "ch6-015",
          "effects": {
            "time": 15
          }
        },
        "ch6-015": {
          "speaker": "narrator",
          "text": "You write the first real endpoint: `GET /api/users`, returning a `Json<Vec<User>>`.",
          "next": "ch6-016",
          "effects": {
            "time": 15
          }
        },
        "ch6-016": {
          "speaker": "you",
          "text": "\"It compiles. So... shall we run it?\"",
          "next": "ch6-017",
          "effects": {
            "time": 15
          }
        },
        "ch6-017": {
          "speaker": "narrator",
          "text": "How do you see the response? You decide to —",
          "effects": {
            "time": 15
          },
          "choices": [
            {
              "text": "`cargo run`, then open `http://127.0.0.1:3000/api/users` in a browser",
              "next": "ch6-018a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 15
              },
              "log": "Ran the server and requested the endpoint",
              "why": "A `Router` only describes routes; `axum::serve` is what listens. You have to actually request it to know it works."
            },
            {
              "text": "Type `src/main.rs` into the browser address bar",
              "next": "ch6-018b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 15
              },
              "log": "Opened main.rs in the browser",
              "why": "A browser doesn't read source code. Your service needs an HTTP server actually listening on a port."
            },
            {
              "text": "Assume `cargo build` also starts the server",
              "next": "ch6-018c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 15
              },
              "log": "Assumed build starts the server",
              "why": "`cargo build` compiles, it doesn't run. Start it with `cargo run` or by launching the built executable."
            }
          ]
        },
        "ch6-018a": {
          "speaker": "narrator",
          "text": "`cargo run` settles into silence — it's listening.\nThe browser shows one line of JSON: `[{\"id\":1,\"name\":\"alice\"}]`.\nThis is your first Rust backend code, and it really responds.",
          "next": "ch6-019",
          "effects": {
            "time": 15
          }
        },
        "ch6-018b": {
          "speaker": "narrator",
          "text": "The browser shows `main.rs` with syntax highlighting.\nYou realize you need a running server, so you `cargo run` and visit `127.0.0.1:3000`.",
          "next": "ch6-019",
          "effects": {
            "time": 15
          }
        },
        "ch6-018c": {
          "speaker": "narrator",
          "text": "You wait and nothing happens. `cargo build` only compiles.\nYou switch to `cargo run`, the terminal starts listening, and JSON appears in the browser.",
          "next": "ch6-019",
          "effects": {
            "time": 15
          }
        },
        "ch6-019": {
          "speaker": "narrator",
          "text": "The endpoint works. You show it to a user of the old backend; they reply with one word: \"Huh.\"\nNot satisfied, you decide to hook it up to a real database.",
          "next": "ch6-end",
          "effects": {
            "time": 15
          }
        },
        "ch6-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 15
          }
        }
      }
    },
    {
      "id": "ch7",
      "number": "07",
      "title": "The Missing link.exe",
      "tagline": "The compiler is fine. The linker is missing — but you installed Rust, didn't you?",
      "goal": "Install the MSVC build tools and get `sqlx` to link into a runnable program.",
      "status": "ready",
      "minutes": 510,
      "start": "ch7-001",
      "complete": {
        "title": "It links. And the database connects.",
        "text": "Routes, models, migrations — everything runs.\nFor the first time, this project feels like a real backend."
      },
      "screens": {
        "ch7-002": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "err",
              "error: linking with `link.exe` failed: exit code: 1181"
            ],
            [
              "dim",
              "  = note: the msvc targets depend on the Microsoft C++ build tools"
            ],
            [
              "dim",
              "          but do not have them installed"
            ]
          ]
        },
        "ch7-005a": {
          "app": "installer",
          "badge": "SETUP",
          "title": "Visual Studio Installer",
          "lines": [
            [
              "out",
              "Desktop development with C++  ☑"
            ],
            [
              "bar",
              "100% Getting ready"
            ],
            [
              "ok",
              "Installation complete"
            ]
          ]
        },
        "ch7-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "err",
              "error: linking with `link.exe` failed: exit code: 1181"
            ],
            [
              "dim",
              "(the same old terminal)"
            ]
          ]
        },
        "ch7-010a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "dim",
              "   Compiling sqlx-macros v0.7.3"
            ],
            [
              "dim",
              "   Compiling backend v0.1.0 (D:\\Rust\\backend)"
            ],
            [
              "ok",
              "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1m 12s"
            ]
          ]
        },
        "ch7-011": {
          "app": "browser",
          "badge": "WEB",
          "title": "127.0.0.1:3000/api/users",
          "url": "http://127.0.0.1:3000/api/users",
          "lines": [
            [
              "out",
              "[{\"id\":1,\"name\":\"alice\"},{\"id\":2,\"name\":\"bob\"}]"
            ]
          ]
        },
        "ch7-014": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "err",
              "error[E0752]: `main` function is not allowed to be `async`"
            ]
          ]
        }
      },
      "nodes": {
        "ch7-001": {
          "speaker": "narrator",
          "text": "You decide to use `sqlx` for the database, add it to `Cargo.toml`, and run `cargo build`.\nEverything is green until the very last step.",
          "next": "ch7-002",
          "effects": {
            "time": 30
          }
        },
        "ch7-002": {
          "speaker": "narrator",
          "text": "You just wanted a database, and the compiler is asking for Visual Studio.",
          "next": "ch7-003",
          "effects": {
            "time": 30
          }
        },
        "ch7-003": {
          "speaker": "you",
          "text": "\"I installed Rust, not Visual Studio.\"",
          "next": "ch7-004",
          "effects": {
            "time": 30
          }
        },
        "ch7-004": {
          "speaker": "narrator",
          "text": "`link.exe` is missing. You decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Install Visual Studio Build Tools with \"Desktop development with C++\" checked",
              "next": "ch7-005a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Installed Build Tools with the C++ toolset",
              "why": "MSVC Rust needs `link.exe` to produce an exe, and it ships with Visual Studio's C++ build tools. `rustup` installs only the compiler, not the linker."
            },
            {
              "text": "Install the full Visual Studio Community with all defaults",
              "next": "ch7-005b",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "Installed the full Visual Studio",
              "why": "The full IDE is 10 GB, and its defaults don't include C++ desktop development, so `link.exe` is still missing. You only needed Build Tools."
            },
            {
              "text": "Switch to `rustup default stable-gnu`",
              "next": "ch7-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "Switched to the GNU toolchain",
              "why": "The GNU toolchain needs MinGW's `gcc` and `ld`, which Rust doesn't ship. Without MinGW you just trade `link.exe` for `gcc not found`."
            }
          ]
        },
        "ch7-005a": {
          "speaker": "narrator",
          "text": "The installer runs in the background for forty minutes, stuck on \"preparing\". You make tea, then another.\nThe last line finally says `Installation complete`.",
          "next": "ch7-006",
          "effects": {
            "time": 30
          }
        },
        "ch7-005b": {
          "speaker": "narrator",
          "text": "Visual Studio takes all afternoon and 12 GB.\n`cargo build` still says `link.exe` is missing — the defaults don't include the C++ toolset.\nYou reopen the installer and add Build Tools.",
          "next": "ch7-006",
          "effects": {
            "time": 30
          }
        },
        "ch7-005c": {
          "speaker": "narrator",
          "text": "The error changes: `error: linker gcc not found`.\nYou stand in the terminal for a moment, switch back to `stable-msvc`, and go download Build Tools.",
          "next": "ch7-006",
          "effects": {
            "time": 30
          }
        },
        "ch7-006": {
          "speaker": "narrator",
          "text": "Build Tools is installed. Confidently, in the terminal you've had open all along, you run `cargo build`.",
          "next": "ch7-007",
          "effects": {
            "time": 30
          }
        },
        "ch7-007": {
          "speaker": "narrator",
          "text": "The familiar red text is back, word for word.\nYou just installed Build Tools — at least, the installer said you did.",
          "next": "ch7-008",
          "effects": {
            "time": 30
          }
        },
        "ch7-008": {
          "speaker": "you",
          "text": "\"I literally just installed it!\"",
          "next": "ch7-009",
          "effects": {
            "time": 30
          }
        },
        "ch7-009": {
          "speaker": "narrator",
          "text": "Same error after installing. You decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Open a new terminal and run `cargo build`",
              "next": "ch7-010a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Opened a new terminal and it compiled",
              "why": "Build Tools writes its path into the system environment, but already-open terminals don't refresh PATH. Open a new one."
            },
            {
              "text": "Reinstall the Rust toolchain",
              "next": "ch7-010b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "Reinstalled the Rust toolchain",
              "why": "The Rust toolchain isn't the problem. Reinstalling it won't produce Visual Studio's `link.exe`; it just costs half an hour."
            },
            {
              "text": "Copy `link.exe` from Build Tools into `C:\\Windows\\System32`",
              "next": "ch7-010c",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "Tried copying link.exe into System32",
              "why": "`link.exe` depends on DLLs and libraries beside it. Copying it alone produces more missing-file errors. PATH is the real fix."
            }
          ]
        },
        "ch7-010a": {
          "speaker": "narrator",
          "text": "In the new terminal, `cargo build` passes. The linker kicks in and a long column of `Compiling` scrolls by.",
          "next": "ch7-011",
          "effects": {
            "time": 30
          }
        },
        "ch7-010b": {
          "speaker": "narrator",
          "text": "After reinstalling Rust, `cargo build` still can't find `link.exe`.\nYou try in a new terminal — and it works.",
          "next": "ch7-011",
          "effects": {
            "time": 30
          }
        },
        "ch7-010c": {
          "speaker": "narrator",
          "text": "Windows says `Access denied` (no admin rights). Even if copied, it would only complain about `mspdbcore.dll`.\nYou give up, open a new terminal, and it compiles.",
          "next": "ch7-011",
          "effects": {
            "time": 30
          }
        },
        "ch7-011": {
          "speaker": "narrator",
          "text": "The database connects too. Migrations run, tables are created, and `/api/users` returns real rows.\nLooking at your routes, models and migrations, you suddenly feel this is a real backend.",
          "next": "ch7-012",
          "effects": {
            "time": 30
          }
        },
        "ch7-012": {
          "speaker": "narrator",
          "text": "Then you open the old backend's `async` endpoints and start copying the concurrent parts.",
          "next": "ch7-013",
          "effects": {
            "time": 30
          }
        },
        "ch7-013": {
          "speaker": "you",
          "text": "\"Rust has `async`, right...?\"",
          "next": "ch7-014",
          "effects": {
            "time": 30
          }
        },
        "ch7-014": {
          "speaker": "narrator",
          "text": "You write `async fn main()`, and the compiler hands you an error you've never seen before.",
          "next": "ch7-end",
          "effects": {
            "time": 30
          }
        },
        "ch7-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 30
          }
        }
      }
    },
    {
      "id": "ch8",
      "number": "08",
      "title": "The Async Abyss",
      "tagline": "`async` is only syntax. Something else does the work.",
      "goal": "Get concurrent requests running on Tokio without deadlocking.",
      "status": "ready",
      "minutes": 660,
      "start": "ch8-001",
      "complete": {
        "title": "Concurrency works. Latency: 12 ms.",
        "text": "The old backend's 400 ms endpoints now answer in 12 ms.\nYou type `cargo build --release` into the terminal, ready to ship it for real."
      },
      "screens": {
        "ch8-004a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "bar",
              "100% Compiling 100+ crates"
            ],
            [
              "ok",
              "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 8m 03s"
            ]
          ]
        },
        "ch8-005": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "fetch_a   120ms"
            ],
            [
              "out",
              "fetch_b   300ms"
            ],
            [
              "out",
              "fetch_c   480ms"
            ],
            [
              "warn",
              "total     900ms"
            ]
          ]
        },
        "ch8-008a": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "ok",
              "fetch_a   320ms"
            ],
            [
              "ok",
              "fetch_b   320ms"
            ],
            [
              "ok",
              "fetch_c   320ms"
            ],
            [
              "ok",
              "total     320ms"
            ]
          ]
        },
        "ch8-009": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "err",
              "GET /api/users  — blocked for 5s"
            ]
          ]
        },
        "ch8-011a": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "ok",
              "GET /api/users   200   12ms"
            ],
            [
              "dim",
              "Timer: tokio::time::sleep(5s).await"
            ]
          ]
        },
        "ch8-013": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error: future cannot be sent between threads safely"
            ],
            [
              "dim",
              "  = note: `std::sync::MutexGuard<'_, ...>` cannot be sent between threads safely"
            ]
          ]
        },
        "ch8-016a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "ok",
              "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.18s"
            ],
            [
              "ok",
              "10 min stress test: 0 deadlocks, 0 panics"
            ]
          ]
        },
        "ch8-017": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "ok",
              "GET /api/users   200   12ms"
            ],
            [
              "dim",
              "Old backend: 400ms"
            ]
          ]
        }
      },
      "nodes": {
        "ch8-001": {
          "speaker": "system",
          "text": "error[E0752]: `main` function is not allowed to be `async`",
          "next": "ch8-002",
          "effects": {
            "time": 30
          }
        },
        "ch8-002": {
          "speaker": "you",
          "text": "\"`main` can't be async? Then where does async code go?\"",
          "next": "ch8-003",
          "effects": {
            "time": 30
          }
        },
        "ch8-003": {
          "speaker": "narrator",
          "text": "How do you make async code actually run? You decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Add `tokio = { version = \"1\", features = [\"full\"] }` and put `#[tokio::main]` on `main`",
              "next": "ch8-004a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Added tokio and used #[tokio::main]",
              "why": "`async` is syntax; a runtime drives the tasks. `#[tokio::main]` wraps your `main` in a Tokio runtime."
            },
            {
              "text": "Add only `futures = \"0.3\"` and run it with `futures::executor::block_on`",
              "next": "ch8-004b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "Forced it with futures::executor::block_on",
              "why": "`futures`' `block_on` runs the simplest futures, but has no timer or IO driver. Anything touching `tokio::time` or the network panics."
            },
            {
              "text": "Write your own `poll` loop to drive the future by hand",
              "next": "ch8-004c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 30
              },
              "log": "Decided to hand-write a poll loop",
              "why": "Hand-rolling `poll` means `Waker`, `Pin` and a state machine — a hundred lines minimum, and it's easy to spin the CPU. That's what runtimes are for."
            }
          ]
        },
        "ch8-004a": {
          "speaker": "narrator",
          "text": "With `#[tokio::main]` in place, the compiler goes quiet.\n`cargo run` compiles 100+ crates for the first time, taking eight minutes.",
          "next": "ch8-005",
          "effects": {
            "time": 30
          }
        },
        "ch8-004b": {
          "speaker": "narrator",
          "text": "It compiles, then panics on start:\n`there is no reactor running, must be called from the context of a Tokio 1.x runtime`.\nYou add `tokio` and mark `main` with `#[tokio::main]`.",
          "next": "ch8-005",
          "effects": {
            "time": 30
          }
        },
        "ch8-004c": {
          "speaker": "narrator",
          "text": "By line forty you no longer know where `Pin` goes.\nIn the end you add `tokio`, delete your hand-rolled loop, and `#[tokio::main]` handles it in one line.",
          "next": "ch8-005",
          "effects": {
            "time": 30
          }
        },
        "ch8-005": {
          "speaker": "narrator",
          "text": "Now you can write concurrent requests. The first endpoint calls three upstreams:\n`let a = fetch_a().await; let b = fetch_b().await; let c = fetch_c().await;`\nThe three timestamps in the log line up one after another: 900 ms total.",
          "next": "ch8-006",
          "effects": {
            "time": 30
          }
        },
        "ch8-006": {
          "speaker": "you",
          "text": "\"Three requests, and they still run one after another?\"",
          "next": "ch8-007",
          "effects": {
            "time": 30
          }
        },
        "ch8-007": {
          "speaker": "narrator",
          "text": "To run the three requests concurrently, you decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Use `tokio::join!(fetch_a(), fetch_b(), fetch_c())` to await all three at once",
              "next": "ch8-008a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Used tokio::join! for the three requests",
              "why": "`.await` waits one at a time. `tokio::join!` drives all the futures together, so total time is the slowest one, not the sum."
            },
            {
              "text": "Spawn a `std::thread` per request and `block_on` inside it",
              "next": "ch8-008b",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "Spawned an OS thread per request",
              "why": "That is concurrent, but each request holds an OS thread. A few hundred requests exhaust them, and blocking stalls every async task on that thread."
            },
            {
              "text": "Use `loop {}` to poll the three futures until done",
              "next": "ch8-008c",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "Busy-waited on the futures",
              "why": "Busy-waiting burns a full core, and futures don't work that way — without `.await` they never make progress."
            }
          ]
        },
        "ch8-008a": {
          "speaker": "narrator",
          "text": "The three requests go out together; total time drops from 900 ms to 320 ms.\nStaring at the three timestamps in the log, async finally feels real.",
          "next": "ch8-009",
          "effects": {
            "time": 30
          }
        },
        "ch8-008b": {
          "speaker": "narrator",
          "text": "Concurrency works, but at 200 concurrent requests latency jumps to 4 seconds — every thread is parked in `block_on`.\nYou switch to `tokio::join!` and latency drops back to 320 ms.",
          "next": "ch8-009",
          "effects": {
            "time": 30
          }
        },
        "ch8-008c": {
          "speaker": "narrator",
          "text": "The fans spin up and not a single request goes out.\nEventually you realize futures must be `.await`ed. With `tokio::join!` the three requests finish together.",
          "next": "ch8-009",
          "effects": {
            "time": 30
          }
        },
        "ch8-009": {
          "speaker": "narrator",
          "text": "Next you write a task that refreshes a cache on a timer, and you use `std::thread::sleep` inside the `async` block.\nWhile the cache refreshes, every endpoint freezes.",
          "next": "ch8-010",
          "effects": {
            "time": 30
          }
        },
        "ch8-010": {
          "speaker": "narrator",
          "text": "`std::thread::sleep` inside async. You decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Use `tokio::time::sleep(Duration::from_secs(5)).await`",
              "next": "ch8-011a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Switched to tokio::time::sleep",
              "why": "`std::thread::sleep` blocks the whole worker thread, freezing every task on it. `tokio::time::sleep` suspends just this task and yields the thread."
            },
            {
              "text": "Keep `std::thread::sleep` — it sleeps, doesn't it?",
              "next": "ch8-011b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "Kept the blocking sleep",
              "why": "It sleeps, and it stalls the runtime: while the refresh task sleeps, every request queues up."
            },
            {
              "text": "Busy-wait five seconds with `loop { std::hint::spin_loop(); }`",
              "next": "ch8-011c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 30
              },
              "log": "Busy-waited with spin_loop",
              "why": "Busy-waiting pins a core. Worse than blocking: it wastes CPU and still holds the thread."
            }
          ]
        },
        "ch8-011a": {
          "speaker": "narrator",
          "text": "The timer task no longer slows the endpoints. You deliberately send a request while it sleeps: still 12 ms.",
          "next": "ch8-012",
          "effects": {
            "time": 30
          }
        },
        "ch8-011b": {
          "speaker": "narrator",
          "text": "The moment the timer sleeps, every endpoint freezes for five seconds.\nThe docs finally get through to you — \"don't block inside async\" — and you switch to `tokio::time::sleep`.",
          "next": "ch8-012",
          "effects": {
            "time": 30
          }
        },
        "ch8-011c": {
          "speaker": "narrator",
          "text": "CPU sits at 100% and every endpoint dies.\nYou switch to `tokio::time::sleep(...).await`, and the world goes quiet.",
          "next": "ch8-012",
          "effects": {
            "time": 30
          }
        },
        "ch8-012": {
          "speaker": "narrator",
          "text": "Last piece: a global cache.\nYou write `static CACHE: Mutex<HashMap<String, String>> = ...` and then `.await` while holding the lock.",
          "next": "ch8-013",
          "effects": {
            "time": 30
          }
        },
        "ch8-013": {
          "speaker": "narrator",
          "text": "Another error you've never seen.\n`Send`, `MutexGuard`, `threads` — you know every word; together they make no sense.",
          "next": "ch8-014",
          "effects": {
            "time": 30
          }
        },
        "ch8-014": {
          "speaker": "you",
          "text": "\"`Send` again... what does it even mean?\"",
          "next": "ch8-015",
          "effects": {
            "time": 30
          }
        },
        "ch8-015": {
          "speaker": "narrator",
          "text": "Holding a `MutexGuard` across `.await`. You decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "End the lock's scope before `.await`; use `tokio::sync::Mutex` if it must span an await",
              "next": "ch8-016a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Released the lock before await",
              "why": "A `std::sync::Mutex` guard isn't `Send`, so it can't travel between threads with the task. Drop it before the await, or use the async `tokio::sync::Mutex`."
            },
            {
              "text": "Write `unsafe impl Send` and tell the compiler to shush",
              "next": "ch8-016b",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 30
              },
              "log": "Silenced the error with unsafe impl Send",
              "why": "Sending a lock guard across threads is undefined behavior. `unsafe impl Send` only postpones the error from compile time to run time."
            },
            {
              "text": "Store the guard in a `static` so the lock never releases",
              "next": "ch8-016c",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "Stashed the lock in a static",
              "why": "A lock that never releases leaves the next request waiting forever. That's a deadlock, not a fix."
            }
          ]
        },
        "ch8-016a": {
          "speaker": "narrator",
          "text": "You move the `.await` outside the lock and it compiles.\nTen minutes of load testing: no deadlock, no panic.",
          "next": "ch8-017",
          "effects": {
            "time": 30
          }
        },
        "ch8-016b": {
          "speaker": "narrator",
          "text": "Under load the program deadlocks now and then; the log shows two threads waiting on each other.\nYou remove `unsafe impl Send`, switch to `tokio::sync::Mutex`, and it goes away.",
          "next": "ch8-017",
          "effects": {
            "time": 30
          }
        },
        "ch8-016c": {
          "speaker": "narrator",
          "text": "The second request never returns.\nStaring at the lock in the `static` that never releases, you finally understand deadlock. You move the lock back into a local scope.",
          "next": "ch8-017",
          "effects": {
            "time": 30
          }
        },
        "ch8-017": {
          "speaker": "narrator",
          "text": "Async is done. After `cargo run`, responses hold at 12 ms; the old backend took 400 ms.\nYou decide to ship it for real.",
          "next": "ch8-end",
          "effects": {
            "time": 30
          }
        },
        "ch8-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 30
          }
        }
      }
    },
    {
      "id": "ch9",
      "number": "09",
      "title": "Shipping It",
      "tagline": "It works on my machine.",
      "goal": "Build the release binary and make it run on someone else's machine.",
      "status": "ready",
      "minutes": 510,
      "start": "ch9-001",
      "complete": {
        "title": "It runs on someone else's machine.",
        "text": "One exe, one README, one repository.\nNext: put it on a real server."
      },
      "screens": {
        "ch9-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build --release"
            ],
            [
              "dim",
              "   Compiling backend v0.1.0 (D:\\Rust\\backend)"
            ],
            [
              "ok",
              "    Finished release profile [optimized] target(s) in 1m 48s"
            ]
          ]
        },
        "ch9-003": {
          "app": "explorer",
          "badge": "DIR",
          "title": "target\\release",
          "lines": [
            [
              "out",
              "backend.exe          4.2 MB"
            ],
            [
              "out",
              "backend.pdb          11 KB"
            ],
            [
              "dim",
              "build\\"
            ],
            [
              "dim",
              "deps\\"
            ]
          ]
        },
        "ch9-006": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Friend's PC — Command Prompt",
          "lines": [
            [
              "cmd",
              "C:\\Users\\friend\\Desktop>backend.exe"
            ],
            [
              "err",
              "System error: VCRUNTIME140.dll was not found"
            ]
          ]
        },
        "ch9-009a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build --release"
            ],
            [
              "dim",
              "rustflags = [\"-C\", \"target-feature=+crt-static\"]"
            ],
            [
              "ok",
              "    Finished release profile [optimized] target(s) in 1m 51s"
            ],
            [
              "dim",
              "backend.exe          5.8 MB"
            ]
          ]
        },
        "ch9-012a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Command Prompt",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>git push origin main"
            ],
            [
              "out",
              "Enumerating objects: 13, done."
            ],
            [
              "out",
              "To https://github.com/you/backend.git"
            ],
            [
              "ok",
              " * [new branch]      main -> main"
            ]
          ]
        }
      },
      "nodes": {
        "ch9-001": {
          "speaker": "narrator",
          "text": "`cargo build --release`. The terminal scrolls for two minutes, then:\n`Finished release profile [optimized] target(s) in 1m 48s`",
          "next": "ch9-002",
          "effects": {
            "time": 30
          }
        },
        "ch9-002": {
          "speaker": "you",
          "text": "\"Great, where's the exe?\"",
          "next": "ch9-003",
          "effects": {
            "time": 30
          }
        },
        "ch9-003": {
          "speaker": "narrator",
          "text": "To find the executable, you decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Look in `target/release/` for `backend.exe`",
              "next": "ch9-004a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 30
              },
              "log": "Found the exe in target/release",
              "why": "`--release` puts output in `target/release/`; debug builds go to `target/debug/`. The same filename can differ tenfold in size."
            },
            {
              "text": "Use `target/debug/backend.exe`, it runs fine",
              "next": "ch9-004b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 30
              },
              "log": "Used the debug binary",
              "why": "Debug builds are unoptimized, several times slower, and carry debug info and extra size. Ship the release build."
            },
            {
              "text": "Look in `src/`, assuming the exe sits beside the source",
              "next": "ch9-004c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 30
              },
              "log": "Looked for the exe in src",
              "why": "Cargo always writes artifacts to `target/`; `src/` holds only source."
            }
          ]
        },
        "ch9-004a": {
          "speaker": "narrator",
          "text": "`backend.exe`, 4.2 MB. You double-click it and a black console window flashes by — it's a service, not a desktop app.",
          "next": "ch9-005",
          "effects": {
            "time": 30
          }
        },
        "ch9-004b": {
          "speaker": "narrator",
          "text": "You test `debug/backend.exe`: 80 ms responses, six times slower than release.\nYou go back to `target/release/` and find the real one.",
          "next": "ch9-005",
          "effects": {
            "time": 30
          }
        },
        "ch9-004c": {
          "speaker": "narrator",
          "text": "Of course there's no exe in `src/`. You open `target/` and find `backend.exe` in `release/`.",
          "next": "ch9-005",
          "effects": {
            "time": 30
          }
        },
        "ch9-005": {
          "speaker": "narrator",
          "text": "You zip it and send it to a friend:\n\"Try this, it's the backend I wrote.\"",
          "next": "ch9-006",
          "effects": {
            "time": 30
          }
        },
        "ch9-006": {
          "speaker": "narrator",
          "text": "Ten minutes later your friend replies:\n\"Won't start. Says `VCRUNTIME140.dll` is missing.\"",
          "next": "ch9-007",
          "effects": {
            "time": 30
          }
        },
        "ch9-007": {
          "speaker": "you",
          "text": "\"A DLL? It runs fine on my machine.\"",
          "next": "ch9-008",
          "effects": {
            "time": 30
          }
        },
        "ch9-008": {
          "speaker": "narrator",
          "text": "Your friend is missing a DLL. You decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Tell them to install the VC++ runtime, or add `-C target-feature=+crt-static`",
              "next": "ch9-009a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Statically linked the CRT with crt-static",
              "why": "MSVC links the VC runtime dynamically by default, so machines without it lack the DLL. Link the CRT statically to bundle it, or have them install the runtime once."
            },
            {
              "text": "Zip up the DLLs from `C:\\Windows\\System32` and send them along",
              "next": "ch9-009b",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "Bundled DLLs from the system directory",
              "why": "System DLLs can't be redistributed that way: licensing issues, version mismatches, and you can end up feeding 64-bit DLLs to a 32-bit process."
            },
            {
              "text": "Tell your friend to turn off their antivirus and try again",
              "next": "ch9-009c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "Told your friend to disable antivirus",
              "why": "The problem isn't antivirus, it's a missing runtime. Disabling it won't find the DLL and exposes your friend to real risk."
            }
          ]
        },
        "ch9-009a": {
          "speaker": "narrator",
          "text": "You add `rustflags = [\"-C\", \"target-feature=+crt-static\"]` to `.cargo/config.toml` and rebuild.\nThe exe is now 5.8 MB. Your friend double-clicks it and the server starts.",
          "next": "ch9-010",
          "effects": {
            "time": 30
          }
        },
        "ch9-009b": {
          "speaker": "narrator",
          "text": "The zip balloons to 300 MB. Your friend unzips and double-clicks: `0xc000007b` — 32-bit and 64-bit DLLs mixed together.\nYou delete the zip and write an install note for the VC++ runtime instead.",
          "next": "ch9-010",
          "effects": {
            "time": 30
          }
        },
        "ch9-009c": {
          "speaker": "narrator",
          "text": "Your friend turns off antivirus; the program still reports a missing DLL. He's not thrilled.\nOnly then do you look up the error, find it's the VC++ runtime, and write install instructions.",
          "next": "ch9-010",
          "effects": {
            "time": 30
          }
        },
        "ch9-010": {
          "speaker": "narrator",
          "text": "The server finally runs on someone else's machine. You get ready to push the project to GitHub.",
          "next": "ch9-011",
          "effects": {
            "time": 30
          }
        },
        "ch9-011": {
          "speaker": "narrator",
          "text": "Before pushing, you decide what goes in —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Source + `Cargo.toml` + `Cargo.lock` + `README`, without `target/`",
              "next": "ch9-012a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Committed only the source and Cargo.lock",
              "why": "`target/` is build output — hundreds of MB and always reproducible. Keep `Cargo.lock`: it pins dependency versions so others build exactly what you built."
            },
            {
              "text": "Bundle the whole `target/` so nobody has to compile",
              "next": "ch9-012b",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "Committed target/ too",
              "why": "`target/` is several GB of absolute paths and machine-specific caches. It's useless on another machine."
            },
            {
              "text": "Delete `Cargo.lock` — lockfiles seem pointless",
              "next": "ch9-012c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "Deleted Cargo.lock",
              "why": "For binaries, `Cargo.lock` belongs in the repo: it guarantees everyone builds the same dependency versions. Without it, others may get different behavior."
            }
          ]
        },
        "ch9-012a": {
          "speaker": "narrator",
          "text": "A clean repo: 13 files, 60 KB total.\nYou write the first line of the README: \"A personal backend, rewritten in Rust.\"",
          "next": "ch9-013",
          "effects": {
            "time": 30
          }
        },
        "ch9-012b": {
          "speaker": "narrator",
          "text": "You upload a 3.4 GB repository. The push hangs for half an hour and GitHub rejects it.\nAfter removing `target/`, the push takes two seconds.",
          "next": "ch9-013",
          "effects": {
            "time": 30
          }
        },
        "ch9-012c": {
          "speaker": "narrator",
          "text": "Your friend clones and builds; dependencies upgrade to newer versions, an API changes, and the build fails.\nYou add `Cargo.lock` back and commit again.",
          "next": "ch9-013",
          "effects": {
            "time": 30
          }
        },
        "ch9-013": {
          "speaker": "narrator",
          "text": "The code is out there. Next: put it on a real server.",
          "next": "ch9-end",
          "effects": {
            "time": 30
          }
        },
        "ch9-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 30
          }
        }
      }
    },
    {
      "id": "ch10",
      "number": "10",
      "title": "Going Live",
      "tagline": "Working locally is the start. Reachable from the internet is live.",
      "goal": "Deploy the backend to a server and make it reachable from the internet.",
      "status": "ready",
      "minutes": 600,
      "start": "ch10-001",
      "complete": {
        "title": "Live. Traffic: 1.",
        "text": "From installing Git to putting a backend on the internet, you walked the whole road.\nThe old backend can finally be shut down."
      },
      "screens": {
        "ch10-002": {
          "app": "bash",
          "badge": "SSH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~/backend$ cargo build --release"
            ],
            [
              "dim",
              "   Compiling axum v0.7.5"
            ],
            [
              "dim",
              "   Compiling ..."
            ],
            [
              "err",
              "Killed"
            ],
            [
              "err",
              "error: could not compile `backend` due to signal: 9, SIGKILL: kill"
            ]
          ]
        },
        "ch10-005a": {
          "app": "bash",
          "badge": "SSH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ sudo fallocate -l 2G /swapfile && sudo swapon /swapfile"
            ],
            [
              "cmd",
              "ubuntu@server:~/backend$ cargo build --release -j 1"
            ],
            [
              "bar",
              "100% Compiling (40 minutes)"
            ],
            [
              "ok",
              "    Finished release profile [optimized] target(s) in 40m 07s"
            ]
          ]
        },
        "ch10-006": {
          "app": "bash",
          "badge": "SSH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~/backend$ ./backend"
            ],
            [
              "ok",
              "listening on 0.0.0.0:3000"
            ]
          ]
        },
        "ch10-009a": {
          "app": "bash",
          "badge": "SSH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ sudo systemctl enable --now backend"
            ],
            [
              "ok",
              "● backend.service — Unlucky Rust Backend"
            ],
            [
              "ok",
              "   Active: active (running)"
            ]
          ]
        },
        "ch10-011": {
          "app": "browser",
          "badge": "WEB",
          "title": "SERVER_IP:3000/api/users",
          "url": "http://SERVER_IP:3000/api/users",
          "lines": [
            [
              "err",
              "This site can't be reached"
            ],
            [
              "dim",
              "SERVER_IP refused to connect."
            ]
          ]
        },
        "ch10-014a": {
          "app": "bash",
          "badge": "SSH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ journalctl -u backend -n 50"
            ],
            [
              "out",
              "listening on 0.0.0.0:3000"
            ],
            [
              "ok",
              "Security group: allow TCP 3000"
            ]
          ]
        },
        "ch10-015": {
          "app": "browser",
          "badge": "WEB",
          "title": "SERVER_IP/health",
          "url": "http://SERVER_IP/health",
          "lines": [
            [
              "out",
              "{\"status\":\"ok\"}"
            ],
            [
              "dim",
              "HTTP 200 OK · reachable from the internet"
            ]
          ]
        },
        "ch10-016": {
          "app": "bash",
          "badge": "LOG",
          "title": "Access log — access.log",
          "lines": [
            [
              "out",
              "GET /api/users 200"
            ],
            [
              "out",
              "GET /health 200"
            ],
            [
              "dim",
              "Visits: 1"
            ]
          ]
        }
      },
      "nodes": {
        "ch10-001": {
          "speaker": "narrator",
          "text": "You rent the cheapest cloud server: 2 cores, 2 GB RAM, Ubuntu 22.04.\nYou `ssh` in and the first thing you do is `git clone` your repo, then `cargo build --release`.",
          "next": "ch10-002",
          "effects": {
            "time": 30
          }
        },
        "ch10-002": {
          "speaker": "narrator",
          "text": "Halfway through the build, the screen freezes.\nThen there's only one word: `Killed`.",
          "next": "ch10-003",
          "effects": {
            "time": 30
          }
        },
        "ch10-003": {
          "speaker": "you",
          "text": "\"`Killed`? Who killed it?\"",
          "next": "ch10-004",
          "effects": {
            "time": 30
          }
        },
        "ch10-004": {
          "speaker": "narrator",
          "text": "The build is killed on the server. You decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Add 2 GB of swap and retry with `cargo build --release -j 1`",
              "next": "ch10-005a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Added swap and lowered parallelism",
              "why": "Compiling axum in 2 GB runs out of memory and the kernel kills the process (SIGKILL). Add swap, lower parallelism, or build locally and upload the binary."
            },
            {
              "text": "Retry `cargo build --release` and hope this time it passes",
              "next": "ch10-005b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "Retried the build repeatedly",
              "why": "Running out of memory is deterministic. A hundred retries give the same result and waste more time."
            },
            {
              "text": "Immediately pay for a 16 GB instance",
              "next": "ch10-005c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 30
              },
              "log": "Upgraded the server",
              "why": "It works, but you only compile once. You don't need to pay many times more forever; 1 GB of swap is enough."
            }
          ]
        },
        "ch10-005a": {
          "speaker": "narrator",
          "text": "You add 2 GB of swap. `cargo build --release -j 1` runs for forty minutes and finally says `Finished`.\n`target/release/backend` is sitting right there.",
          "next": "ch10-006",
          "effects": {
            "time": 30
          }
        },
        "ch10-005b": {
          "speaker": "narrator",
          "text": "You retry four times, and every time it dies on the same `Killed` line.\nBefore the fifth try, you finally look up the error and add swap.",
          "next": "ch10-006",
          "effects": {
            "time": 30
          }
        },
        "ch10-005c": {
          "speaker": "narrator",
          "text": "On the 16 GB instance the build finishes in ten minutes.\nLooking at the bill, you remember a single swap file would have done.",
          "next": "ch10-006",
          "effects": {
            "time": 30
          }
        },
        "ch10-006": {
          "speaker": "narrator",
          "text": "The binary exists. You run `./backend`. The terminal goes quiet — it's listening on port 3000.\nYou close the SSH session, and the service dies with it.",
          "next": "ch10-007",
          "effects": {
            "time": 30
          }
        },
        "ch10-007": {
          "speaker": "you",
          "text": "\"It has to run in the background and start on boot.\"",
          "next": "ch10-008",
          "effects": {
            "time": 30
          }
        },
        "ch10-008": {
          "speaker": "narrator",
          "text": "To keep the service alive, you decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Write a `systemd` unit `backend.service` and run `systemctl enable --now backend`",
              "next": "ch10-009a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Managed the service with systemd",
              "why": "systemd handles backgrounding, boot start, restart on crash and log collection. Production services belong there, not in an SSH session."
            },
            {
              "text": "Run `nohup ./backend &` with logs in a file",
              "next": "ch10-009b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "Ran the service under nohup",
              "why": "`nohup` backgrounds it, but it won't come back after a reboot, logs aren't rotated, and nothing restarts it on crash."
            },
            {
              "text": "Write a `while true; do ./backend; done &` loop",
              "next": "ch10-009c",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "Wrote a while-true loop script",
              "why": "That loop doesn't start on boot and can't be managed like a service. When it breaks, you're stuck with kill."
            }
          ]
        },
        "ch10-009a": {
          "speaker": "narrator",
          "text": "`systemctl enable --now backend`. Status: `active (running)`.\nYou reboot the server once, and the service comes back by itself.",
          "next": "ch10-010",
          "effects": {
            "time": 30
          }
        },
        "ch10-009b": {
          "speaker": "narrator",
          "text": "The `nohup` process runs for three days. One day the server reboots and the service doesn't return.\nYou log in and find the log file has grown to 4 GB. You switch to systemd.",
          "next": "ch10-010",
          "effects": {
            "time": 30
          }
        },
        "ch10-009c": {
          "speaker": "narrator",
          "text": "The loop pins the CPU and the log is full of repeated startup failures.\nYou switch to systemd: `systemctl enable --now backend`.",
          "next": "ch10-010",
          "effects": {
            "time": 30
          }
        },
        "ch10-010": {
          "speaker": "narrator",
          "text": "The service is running in the background. You type `http://server-ip:3000/api/users` into your browser.",
          "next": "ch10-011",
          "effects": {
            "time": 30
          }
        },
        "ch10-011": {
          "speaker": "narrator",
          "text": "The browser spins for a moment, then tells you: this site refused to connect.",
          "next": "ch10-012",
          "effects": {
            "time": 30
          }
        },
        "ch10-012": {
          "speaker": "you",
          "text": "\"But `systemctl status` says active!\"",
          "next": "ch10-013",
          "effects": {
            "time": 30
          }
        },
        "ch10-013": {
          "speaker": "narrator",
          "text": "Not reachable from outside. You decide to —",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "Check `journalctl -u backend -n 50`, the bind address and the cloud security group",
              "next": "ch10-014a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "Checked the logs and the security group",
              "why": "Three usual suspects: the service bound to `127.0.0.1`, a closed firewall, or a closed cloud security group. Start with the logs and bind address."
            },
            {
              "text": "Guess it's a code bug and rewrite the routes and models",
              "next": "ch10-014b",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 30
              },
              "log": "Rewrote the routes and models",
              "why": "The service listens fine on the server itself. The problem is the network layer, not business logic. Rewriting code won't open a port."
            },
            {
              "text": "Tell users to visit `localhost:3000`",
              "next": "ch10-014c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "Told users to use localhost",
              "why": "`localhost` is the visitor's own computer. Others visiting `localhost:3000` connect to their own machine."
            }
          ]
        },
        "ch10-014a": {
          "speaker": "narrator",
          "text": "`journalctl` shows `listening on 0.0.0.0:3000` — binding is fine.\nYou open the cloud console's security group, allow TCP 3000, and refresh.\nJSON appears: `[{\"id\":1,\"name\":\"alice\"}]`",
          "next": "ch10-015",
          "effects": {
            "time": 30
          }
        },
        "ch10-014b": {
          "speaker": "narrator",
          "text": "You spend two hours rewriting routes, redeploy, and still can't connect.\nFinally you open the cloud console: port 3000 was never allowed in the security group. With it open, JSON appears at once.",
          "next": "ch10-015",
          "effects": {
            "time": 30
          }
        },
        "ch10-014c": {
          "speaker": "narrator",
          "text": "Your friend replies: \"`localhost` shows me my own router admin page.\"\nYou finally get that `localhost` means each machine itself, and open port 3000 in the security group.",
          "next": "ch10-015",
          "effects": {
            "time": 30
          }
        },
        "ch10-015": {
          "speaker": "narrator",
          "text": "You add a `/health` endpoint returning `{\"status\":\"ok\"}`.\nFor the first time, it belongs to the internet.",
          "next": "ch10-016",
          "effects": {
            "time": 30
          }
        },
        "ch10-016": {
          "speaker": "narrator",
          "text": "Late at night, you check the access log once more before shutting down.\nJust you.\nBut it's your backend, written in Rust.\n— THE END —",
          "next": "ch10-end",
          "effects": {
            "time": 30
          }
        },
        "ch10-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 30
          }
        }
      }
    }
  ],
  "endings": {
    "good": {
      "title": "CLEARED: The Backend Is Live!",
      "body": "All ten chapters cleared. From installing Git to rewriting your web backend in Rust, it's actually live.\nTotal time: {hours}. You decide to write the docs tomorrow."
    },
    "bad": {
      "title": "BAD ENDING: Not Cleared",
      "body": "The code is written, the service runs, and later chapters unlocked anyway.\n{reason}\nBy the rules, a bad ending unlocks later chapters but cannot clear the game. Go back to chapter select and clear every chapter."
    }
  }
};
