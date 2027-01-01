/*
 * UNLUCKY RUST — story data
 * ------------------------------------------------------------------
 * This file is the whole script. No engine logic lives here.
 * Bilingual helper: L("中文", "English") -> { zh, en }
 *
 * Node shape:
 *   "node-id": {
 *     speaker: "narrator" | "you" | "system" | "claude" | ...,
 *     text: L("...", "..."),
 *     next: "next-node-id",                    // linear beat
 *     choices: [                               // branching beat
 *       {
 *         text: L("...", "..."),
 *         next: "id",
 *         correct: true,                       // exactly one correct option per choice node
 *         effects: { sanity: -5, time: 5 },    // time is in minutes
 *         log: L("...", "...")
 *       }
 *     ],
 *     effects: { time: 180 },                  // applied once on entering this node
 *     type: "chapterEnd"                       // ends the chapter
 *   }
 *
 * Rules:
 *   - 10 chapters. Every path through a chapter takes the same total time
 *     (see each chapter's `minutes`). Sum = 5095 minutes (about 85 hours).
 *   - Every option (correct or wrong) has a `why`: the explanation shown to the
 *     player when the choice is made, at the chapter result and at the ending.
 *   - Any wrong choice (correct: false) fails the chapter, unlocks the next one
 *     and prevents clearing this run.
 *   - All choices correct in all 10 chapters -> good ending, game marked cleared.
 *
 * Inline formatting in text: `code` and **bold**. New lines: \n
 */

const L = (zh, en) => ({ zh, en });

window.UNLUCKY_STORY = {
  meta: {
    title: L("倒霉 Rust 历险记", "The Unlucky Rust Adventure"),
    subtitle: L("装个 Git，再装个 Rust，然后用 Rust 重写自己的后端。", "Install Git. Then install Rust. Then rewrite your backend in Rust."),
    version: "0.3.0"
  },

  ui: {
    brandSub: L("倒霉 Rust 历险记", "The Unlucky Rust Adventure"),
    startEyebrow: L("一个关于错误决定的对话游戏", "A dialogue game about bad decisions"),
    startSub: L(
      "你只是想用 Rust 重写自己的 Web 后端。\n然后你发现，第一步是装 Git。",
      "You just wanted to rewrite your web backend in Rust.\nThen you found out step one is installing Git."
    ),
    start: L("开始游戏", "Start Game"),
    selectChapter: L("选择章节", "Select Chapter"),
    continue: L("继续冒险", "Continue"),
    newGame: L("从头再来", "Start Over"),
    startNote: L("无需安装 · 浏览器直接打开 · 进度自动存在浏览器里", "No install · Runs in your browser · Progress is saved in your browser"),
    clearedBadge: L("已通关", "CLEARED"),
    terminalError: L("git : 无法将“git”项识别为 cmdlet、函数、脚本文件或可运行程序的名称。", "git : The term 'git' is not recognized as a cmdlet, function, script file, or operable program."),
    tagChapters: L("10 个章节", "10 chapters"),
    tagHours: L("85 小时 → 后端上线", "85 hours → backend live"),
    tagSanity: L("理智：持续下降", "Sanity: dropping"),
    selectEyebrow: L("选关", "Chapter Select"),
    selectTitle: L("今天先折腾哪一章？", "Which chapter today?"),
    selectSub: L("选错会失败，但失败也会解锁下一章。十章全部通关，游戏才算通关。", "A wrong choice fails the chapter, but a failed chapter still unlocks the next one. Clear all ten chapters to clear the game."),
    progressLabel: L("通关进度", "Progress"),
    overallCleared: L("游戏已通关", "GAME CLEARED"),
    overallNotCleared: L("尚未通关", "NOT CLEARED"),
    locked: L("未解锁", "LOCKED"),
    unlocked: L("可挑战", "UNLOCKED"),
    statusCleared: L("已通关", "CLEARED"),
    statusFailed: L("上次失败", "FAILED"),
    playChapter: L("开始本章", "Play Chapter"),
    replayChapter: L("重玩本章", "Replay Chapter"),
    lockedHint: L("先完成上一章", "Finish the previous chapter first"),
    confirmSelect: L("开始本章会覆盖当前未完成的冒险，确定吗？", "Starting this chapter will overwrite your current run. Continue?"),
    back: L("返回", "Back"),
    chapter: L("章节", "Chapter"),
    sanity: L("理智", "Sanity"),
    time: L("耗时", "Time"),
    objective: L("当前目标", "Objective"),
    logLabel: L("折腾记录", "Chaos Log"),
    noLog: L("还没有折腾记录。\n你的每一个选择都会留在这里。", "No chaos logged yet.\nEvery choice you make will show up here."),
    continueBtn: L("继续", "Continue"),
    chapterIntro: L("章节开始", "Chapter Start"),
    enterChapter: L("进入章节", "Enter Chapter"),
    goal: L("本章目标", "Chapter Goal"),
    readyBadge: L("完整可玩", "PLAYABLE"),
    chapterComplete: L("章节完成", "Chapter Complete"),
    chapterFailed: L("章节失败", "Chapter Failed"),
    nextChapter: L("下一章", "Next Chapter"),
    unlockNext: L("解锁下一章", "Unlock Next Chapter"),
    viewGoodEnding: L("查看好结局", "View Good Ending"),
    viewBadEnding: L("查看坏结局", "View Bad Ending"),
    endingEyebrow: L("结局", "Ending"),
    endingAgain: L("再折腾一次", "Play Again"),
    endingSelect: L("选择章节", "Select Chapter"),
    endingTitle: L("回到标题", "Back to Title"),
    endingCommand: L("折腾了这么久，你终于看到了这些字：", "After all that, you finally see these lines:"),
    mistakes: L("失误", "Mistakes"),
    clearStatus: L("通关状态", "Clear Status"),
    cleared: L("已通关", "CLEARED"),
    notCleared: L("未通关", "NOT CLEARED"),
    unlockedNext: L("已解锁下一章，但本次冒险无法通关。", "Next chapter unlocked, but this run cannot be cleared."),
    runFailedNote: L("本次冒险无法通关，但你可以查看坏结局。", "This run cannot be cleared, but you can view the bad ending."),
    perfectChapter: L("本章全对。", "Perfect chapter."),
    badReasonMistakes: L("本次冒险中你选错了 **{mistakes}** 次。", "You made **{mistakes}** wrong choice(s) in this run."),
    badReasonMissing: L("还没有通关的章节：**{chapters}**。", "Chapters not cleared yet: **{chapters}**."),
    chapterPassedNotCleared: L("本章全对，但还有别的章节没有通关，所以还是无法通关。", "This chapter is perfect, but other chapters aren't cleared yet, so the run cannot be cleared."),
    mistakeWhyLabel: L("错在哪", "What went wrong"),
    themeToDark: L("切换到深色模式", "Switch to dark mode"),
    themeToLight: L("切换到白色模式", "Switch to light mode"),
    chapterMistakesLabel: L("本章的失误", "Mistakes in this chapter"),
    endingMistakesLabel: L("错在哪里", "Where it went wrong"),
    endingNoMistakes: L("本次冒险没有选错，但还有章节没有通关。", "No wrong choices in this run, but some chapters are still not cleared."),
    yourChoice: L("你选了", "You picked"),
    correctChoice: L("正确答案", "Correct answer"),
    endingMissing: L("还没通关的章节", "Chapters not cleared yet"),
    menuSelect: L("选择章节", "Select Chapter"),
    menuTitle: L("回到标题", "Back to Title"),
    menuRestart: L("重新开始", "Restart"),
    confirmNew: L("从头开始会覆盖当前存档。确定吗？", "Starting over will overwrite your current save. Continue?"),
    confirmRestart: L("确定要重新开始吗？当前进度会被覆盖。", "Restart from the beginning? Current progress will be overwritten."),
    windowTitle: L("unlucky-rust.exe — 第 {n} 章", "unlucky-rust.exe — Chapter {n}"),
    keyboardHint: L("数字键选择 · Enter 继续", "Number keys to choose · Enter to continue"),
    saved: L("自动存档", "Autosaved")
  },

  cast: {
    narrator: { zh: "旁白", en: "Narrator", tone: "narrator" },
    you: { zh: "你", en: "You", tone: "you" },
    system: { zh: "系统", en: "SYSTEM", tone: "system" },
    claude: { zh: "Claude", en: "Claude", tone: "claude" },
    kaspersky: { zh: "卡巴斯基", en: "Kaspersky", tone: "kaspersky" },
    fake: { zh: "假 Claude", en: "Fake Claude", tone: "fake" }
  },

  chapters: [
    /* ============================================================
     * CHAPTER 1 — install, Git  (8h 00m)
     * ============================================================ */
    {
      id: "ch1",
      number: "01",
      title: L("install, Git", "install, Git"),
      tagline: L("你只是想装个 Git。真的。", "You just wanted to install Git. Really."),
      goal: L("在 Windows 上装好 Git——无论要花多久。", "Install Git on Windows — no matter how long it takes."),
      status: "ready",
      minutes: 480,
      start: "ch1-001",
      complete: {
        title: L("Git 装好了，用时八小时。", "Git installed. Eight hours later."),
        text: L(
          "从 Linux 版 Git 到一只挖矿的猫，你把这辈子能踩的坑一次踩完了。\n明天，你终于可以开始学 Rust 了。",
          "From Linux Git to a crypto-mining cat, you've stepped in every pitfall life has to offer.\nTomorrow, you can finally start learning Rust."
        )
      },
      nodes: {
        "ch1-001": {
          speaker: "narrator",
          text: L(
            "一台全新的电脑。桌面干净得像刚格式化过，空气里飘着“从零开始”的味道。\n你打开 Rust 官方文档，准备大干一场。文档第一页写着：先安装 Git。",
            "A brand-new computer. The desktop is so clean it looks freshly formatted, and the air smells of 'starting from scratch.'\nYou open the official Rust docs, ready to get things done. Page one says: install Git first."
          ),
          next: "ch1-002"
        },
        "ch1-002": {
          speaker: "you",
          text: L("“装个 Git 而已，能有多难？”", "\"It's just Git. How hard can it be?\""),
          next: "ch1-003"
        },
        "ch1-003": {
          speaker: "narrator",
          text: L(
            "你打开浏览器，搜索 `Git 下载`。第一个按钮又大又绿，写着 `Download for Linux`。\n你没有犹豫，甚至没有往下看第二行。",
            "You open your browser and search `download Git`. The first button is big and green and says `Download for Linux`.\nYou don't hesitate. You don't even read the second line."
          ),
          next: "ch1-004"
        },
        "ch1-004": {
          speaker: "narrator",
          text: L("下载完成后，你决定——", "After the download finishes, you decide to—"),
          choices: [
            {
              text: L("双击安装，看看它到底能不能跑", "Double-click it and see if it runs"),
              next: "ch1-005a",
              correct: true,
              effects: { sanity: 0, time: 5 },
              log: L("双击安装了 Git for Linux", "Double-clicked and installed Git for Linux"),
              why: L("先双击，才能看到它到底是什么——结果 Windows 根本不认识 `.run` 文件。", "Double-clicking is how you find out what it actually is — and Windows has no idea what a `.run` file is.")
            },
            {
              text: L("直接拖进 C 盘，主打一个果断", "Drag it straight into C:. Be decisive."),
              next: "ch1-005c",
              correct: false,
              effects: { sanity: -4, time: 5 },
              log: L("把 Linux 版 Git 拖进了 C 盘", "Dragged Linux Git into C:"),
              why: L("把 Linux 版的程序拖进 C 盘并不会让它变成 Windows 程序。它只会安静地躺在那儿，连报错都懒得给你。", "Dragging a Linux program into C: doesn't make it a Windows program. It just sits there, not even bothering to error.")
            }
          ]
        },
        "ch1-005a": {
          speaker: "narrator",
          text: L(
            "安装包解压出一堆文件，其中一个叫 `git`。你双击它，Windows 弹出熟悉的对话框：\n“你要如何打开这个文件？”\n你盯着 `.run` 后缀看了三秒，又看了看屏幕右下角的 Windows 徽标。",
            "The archive unpacks a pile of files, one of them called `git`. You double-click it, and Windows shows a familiar dialog:\n\"How do you want to open this file?\"\nYou stare at the `.run` extension for three seconds, then at the Windows logo in the corner of your screen."
          ),
          next: "ch1-006"
        },
        "ch1-005c": {
          speaker: "narrator",
          text: L(
            "你把压缩包拖进 C 盘根目录，像把大象塞进冰箱。\n解压出来的 `git` 双击没反应，右键“以管理员身份运行”也没反应。Windows 甚至懒得报错。",
            "You drag the archive into the root of C:, like stuffing an elephant into a fridge.\nThe unpacked `git` does nothing when double-clicked, and nothing when right-clicked and run as administrator. Windows doesn't even bother to show an error."
          ),
          next: "ch1-006"
        },
        "ch1-006": {
          speaker: "you",
          text: L("“……等等。我的系统是 Windows？”", "\"...Wait. I'm on Windows?\""),
          next: "ch1-007"
        },
        "ch1-007": {
          speaker: "narrator",
          text: L(
            "你决定用命令行解决问题。你打开 PowerShell，深吸一口气，输入了你在网上见过的神秘咒语：\n`aria2 dl git.com/win99999.exe`\n然后自信地按下回车。",
            "You decide to solve this from the command line. You open PowerShell, take a deep breath, and type the mysterious incantation you saw online:\n`aria2 dl git.com/win99999.exe`\nThen you hit Enter with confidence."
          ),
          next: "ch1-008"
        },
        "ch1-008": {
          speaker: "system",
          text: L(
            "aria2 : 无法将“aria2”项识别为 cmdlet、函数、脚本文件或可运行程序的名称。\n请检查名称的拼写，如果包括路径，请确保路径正确，然后再试一次。",
            "aria2 : The term 'aria2' is not recognized as the name of a cmdlet, function, script file, or operable program.\nCheck the spelling of the name, or if a path was included, verify that the path is correct and try again."
          ),
          next: "ch1-009"
        },
        "ch1-009": {
          speaker: "you",
          text: L("“原来如此。我没装 aria2。”", "\"Ah. I don't have aria2 installed.\""),
          next: "ch1-010"
        },
        "ch1-010": {
          speaker: "narrator",
          text: L("问题定位得很快。接下来——", "That was quick. Now—"),
          choices: [
            {
              text: L("安装 aria2，然后原样再输一遍", "Install aria2, then retype the exact same command"),
              next: "ch1-011a",
              correct: true,
              effects: { sanity: -3, time: 5 },
              log: L("安装了 aria2，并原样重试", "Installed aria2 and retried the exact same command"),
              why: L("报错说找不到 `aria2`，那就先把 aria2 装上，再原样重试，才能验证问题到底出在哪。", "The error says `aria2` is missing. Install aria2 first, then retry the same command to see whether that was the problem.")
            },
            {
              text: L("重启电脑，说不定就好了", "Reboot. Maybe that'll fix it."),
              next: "ch1-011b",
              correct: false,
              effects: { sanity: -6, time: 5 },
              log: L("先重启了电脑，然后才安装 aria2", "Rebooted first, then installed aria2"),
              why: L("重启电脑不会凭空装出 aria2。重启完它还是不存在，你只是多花了四分钟。", "Rebooting doesn't conjure up aria2. It's still missing afterward; you just lost four minutes.")
            },
            {
              text: L("不装了，我命由我不由天", "Forget it. I make my own fate."),
              next: "ch1-011c",
              correct: false,
              effects: { sanity: -8, time: 5 },
              log: L("试图用浏览器下载，犹豫半天又关掉了", "Tried the browser, hesitated, and closed it"),
              why: L("命令行的报错还没解决就换浏览器，只会把问题从一个坑带到另一个坑——比如那个来路不明的 `win99999.exe`。", "Switching to a browser before understanding the CLI error just moves you to another pit — like that suspicious `win99999.exe`.")
            }
          ]
        },
        "ch1-011a": {
          speaker: "narrator",
          text: L(
            "你下载了 aria2，解压，配置环境变量，重启终端，一气呵成。\n然后你输入了完全相同的命令：`aria2 dl git.com/win99999.exe`。",
            "You download aria2, extract it, set the PATH, restart the terminal — one smooth motion.\nThen you type the exact same command: `aria2 dl git.com/win99999.exe`."
          ),
          next: "ch1-012"
        },
        "ch1-011b": {
          speaker: "narrator",
          text: L(
            "你重启了电脑。开机花了四分钟，`aria2` 依然不存在。\n你只好老老实实下载 aria2，配置环境变量，然后把原来那条命令又输了一遍：`aria2 dl git.com/win99999.exe`。",
            "You reboot. Boot time is four minutes, and `aria2` still doesn't exist.\nYou finally install aria2, set the PATH, and type the same command again: `aria2 dl git.com/win99999.exe`."
          ),
          next: "ch1-012"
        },
        "ch1-011c": {
          speaker: "narrator",
          text: L(
            "你打开浏览器，点了下载。浏览器问你要不要保留 `win99999.exe`。\n你犹豫了。这个名字听起来像“赢了九万九千九百九十九次”，又像“Windows 九九九”。\n你关掉浏览器，决定还是相信命令行。",
            "You open the browser and click download. It asks whether to keep `win99999.exe`.\nYou hesitate. The name sounds like 'win ninety-nine thousand nine hundred ninety-nine times,' and also like 'Windows 999.'\nYou close the browser and decide to trust the command line after all."
          ),
          next: "ch1-012"
        },
        "ch1-012": {
          speaker: "system",
          text: L(
            "aria2c: 无法识别的选项 'dl'\n\n用法: aria2c [选项]... [URI]...\n下载中止。",
            "aria2c: unrecognized option 'dl'\n\nUsage: aria2c [OPTIONS]... [URI]...\nDownload aborted."
          ),
          next: "ch1-013"
        },
        "ch1-013": {
          speaker: "you",
          text: L(
            "“怎么又失败了？我明明已经装了 aria2……哦，是 `aria2c`，不是 `aria2`？”",
            "\"Why did it fail again? I installed aria2... oh. It's `aria2c`, not `aria2`?\""
          ),
          next: "ch1-014"
        },
        "ch1-014": {
          speaker: "narrator",
          text: L("你盯着报错，陷入沉思。", "You stare at the error, lost in thought."),
          choices: [
            {
              text: L("搜索 `dl 下载器`", "Search for `dl downloader`"),
              next: "ch1-015",
              correct: true,
              effects: { sanity: -4, time: 5 },
              log: L("搜索“dl 下载器”，发现了 yt-dlp", "Searched for 'dl downloader' and found yt-dlp"),
              why: L("命令里的 `dl` 在 aria2 里根本不存在，先搞清楚它到底是什么，再往下走。", "`dl` isn't an aria2 command at all. Find out what it actually is before going further.")
            },
            {
              text: L("再原样输一遍，万一这次成了呢", "Retype the exact same thing. Maybe it'll work this time."),
              next: "ch1-014b",
              correct: false,
              effects: { sanity: -6, time: 5 },
              log: L("又原样输了一遍，报错一字不差", "Retyped the same command. Word-for-word the same error"),
              why: L("同一条命令、同一个报错，再输一遍不会变成不同的结果。", "Same command, same error. Typing it again doesn't produce a different result.")
            },
            {
              text: L("把 `aria2` 改名成 `aria2c` 试试", "Rename `aria2` to `aria2c` and try again"),
              next: "ch1-014c",
              correct: false,
              effects: { sanity: -4, time: 5 },
              log: L("试图把 aria2 改名成 aria2c", "Tried renaming aria2 to aria2c"),
              why: L("把 `aria2c.exe` 改名成 `dl.exe` 只会让终端认识 `dl`，但参数还是不合法——问题不在名字。", "Renaming `aria2c.exe` to `dl.exe` only makes the terminal recognize `dl`; the arguments are still invalid. The name was never the problem.")
            }
          ]
        },
        "ch1-014b": {
          speaker: "narrator",
          text: L(
            "你又输了一遍。报错一字不差。\n你终于决定去搜索 `dl 下载器`。",
            "You type it again. Word for word, the same error.\nYou finally decide to search for `dl downloader`."
          ),
          next: "ch1-015"
        },
        "ch1-014c": {
          speaker: "narrator",
          text: L(
            "你把 aria2 文件夹里的 `aria2c.exe` 复制了一份，改名成 `aria2.exe`，再改名叫 `dl.exe`。\n终端终于认识了命令，然后告诉你：`dl: 无法识别的选项 'git.com/win99999.exe'`。\n你决定去搜索 `dl 下载器`。",
            "You copy `aria2c.exe`, rename it to `aria2.exe`, then rename it again to `dl.exe`.\nThe terminal finally recognizes the command, then tells you: `dl: unrecognized option 'git.com/win99999.exe'`.\nYou decide to search for `dl downloader`."
          ),
          next: "ch1-015"
        },
        "ch1-015": {
          speaker: "narrator",
          text: L(
            "搜索结果显示，有个项目叫 `yt-dlp`。你盯着名字看了两秒：\n`dl`。Download。下载器。\n“原来你才是真正的下载器。”",
            "The search results show a project called `yt-dlp`. You stare at the name for two seconds:\n`dl`. Download. Downloader.\n\"So you're the real downloader.\""
          ),
          next: "ch1-016"
        },
        "ch1-016": {
          speaker: "narrator",
          text: L(
            "你输入了：`yt-dlp git.com/win99999.exe`\n这一次，终端没有说找不到命令。它认真地想了一会儿，然后报错了。",
            "You type: `yt-dlp git.com/win99999.exe`\nThis time, the terminal doesn't say the command is missing. It thinks about it seriously, then throws an error."
          ),
          next: "ch1-017"
        },
        "ch1-017": {
          speaker: "system",
          text: L(
            "ERROR: Unsupported URL: https://git.com/win99999.exe\n\nERROR: 无法下载网页: HTTP Error 404: Not Found",
            "ERROR: Unsupported URL: https://git.com/win99999.exe\n\nERROR: Unable to download webpage: HTTP Error 404: Not Found"
          ),
          next: "ch1-018"
        },
        "ch1-018": {
          speaker: "you",
          text: L(
            "“至少它认识 `https://`。这算进步吧？”",
            "\"At least it understands `https://`. That's progress, right?\""
          ),
          next: "ch1-019"
        },
        "ch1-019": {
          speaker: "narrator",
          text: L("你决定换个思路。", "You decide to try a different angle."),
          choices: [
            {
              text: L("搜索“Claude Code 下载”", "Search for 'Claude Code download'"),
              next: "ch1-020a",
              correct: true,
              effects: { sanity: -6, time: 5 },
              log: L("下载了 Claude Code（看起来像真的）", "Downloaded Claude Code (looked real enough)"),
              why: L("yt-dlp 是用来下视频的，不是下载器。换条路，去搜 Claude Code。", "yt-dlp downloads videos, not arbitrary files. Time to change course and search for Claude Code.")
            },
            {
              text: L("继续和 yt-dlp 死磕，换个地址再试", "Keep fighting yt-dlp. Try another URL."),
              next: "ch1-019b",
              correct: false,
              effects: { sanity: -8, time: 5 },
              log: L("和 yt-dlp 死磕了三轮，才放弃", "Fought yt-dlp for three more rounds before giving up"),
              why: L("`git.com/win99999.exe` 是一个网页，不是可下载的文件。换地址也改变不了这一点。", "`git.com/win99999.exe` is a web page, not a downloadable file. A different address won't change that.")
            },
            {
              text: L("问问别人", "Ask someone else"),
              next: "ch1-020c",
              correct: false,
              effects: { sanity: -5, time: 5 },
              log: L("问了别人，别人让你问 Claude", "Asked a friend, who told you to ask Claude"),
              why: L("问别人得到的是“你问 Claude 啊”——绕了一圈还是回到搜索。直接搜更快。", "Asking someone gets you \"ask Claude\" — which loops you back to searching. Searching directly is faster.")
            }
          ]
        },
        "ch1-019b": {
          speaker: "narrator",
          text: L(
            "你把地址换成 `https://git.com/win99999.exe`，又试了一次。\n`yt-dlp` 依然拒绝下载这个网页。你不信邪，又换了三个地址，得到三个不同的报错。\n你终于放弃了，转而去搜索 Claude Code。",
            "You change the URL to `https://git.com/win99999.exe` and try again.\n`yt-dlp` still refuses to download the page. You try three more URLs and collect three different errors.\nYou finally give up and search for Claude Code."
          ),
          next: "ch1-020a"
        },
        "ch1-020a": {
          speaker: "narrator",
          text: L(
            "你搜索 `Claude Code 下载`，点开第一个结果。页面顶部写着 `官方下载`，旁边有一个小小的 `广告` 标签。\n你只看见了前四个字。",
            "You search `Claude Code download` and open the first result. At the top it says `Official Download`, with a tiny `Ad` label next to it.\nYou only read the first two words."
          ),
          next: "ch1-021"
        },
        "ch1-020c": {
          speaker: "narrator",
          text: L(
            "你问朋友：“怎么装 Claude Code？”\n朋友回：“你问 Claude 啊。”\n你觉得很有道理，于是搜索 `Claude Code 下载`，点开了第一个广告。",
            "You ask a friend: 'How do I install Claude Code?'\nThey reply: 'Ask Claude.'\nThat makes perfect sense. So you search `Claude Code download` and click the first ad."
          ),
          next: "ch1-021"
        },
        "ch1-021": {
          speaker: "narrator",
          text: L(
            "你下载了 `Claude_Code_Setup_Free_v2.exe`。安装界面是一只像素风的螃蟹，旁边写着：\n“我是 Claude！请先同意安装 3 个浏览器工具栏。”\n你点了“同意”。",
            "You download `Claude_Code_Setup_Free_v2.exe`. The installer shows a pixel-art crab next to the words:\n'I am Claude! Please agree to install 3 browser toolbars first.'\nYou click Agree."
          ),
          next: "ch1-022"
        },
        "ch1-022": {
          speaker: "fake",
          text: L(
            "你好！我是 Claude！为了证明我是真的，请先让我在后台运行 17 个进程。",
            "Hello! I am Claude! To prove I am real, please let me run 17 background processes."
          ),
          next: "ch1-023"
        },
        "ch1-023": {
          speaker: "narrator",
          text: L(
            "十分钟后，电脑开始卡顿。风扇像直升机一样起飞，任务栏多出三个不认识的图标。\n你的壁纸变成了一只猫，猫的下面有一行小字：`正在挖矿，勿扰`。",
            "Ten minutes later, the computer starts lagging. The fan takes off like a helicopter, and three unfamiliar icons appear in the taskbar.\nYour wallpaper is now a cat. Under the cat, tiny text reads: `Mining. Do not disturb.`"
          ),
          next: "ch1-024"
        },
        "ch1-024": {
          speaker: "narrator",
          text: L("电脑越来越卡。你决定——", "The computer is getting slower. You decide to—"),
          choices: [
            {
              text: L("下载卡巴斯基", "Download Kaspersky"),
              next: "ch1-025a",
              correct: true,
              effects: { sanity: -5, time: 5 },
              log: L("下载了卡巴斯基", "Downloaded Kaspersky"),
              why: L("电脑变卡是因为那只假 Claude 在后台运行，装个杀毒软件全盘扫描是最直接的办法。", "The machine is slow because the fake Claude is running in the background. A full antivirus scan is the direct fix.")
            },
            {
              text: L("重启试试", "Try rebooting"),
              next: "ch1-024b",
              correct: false,
              effects: { sanity: -8, time: 5 },
              log: L("重启了电脑，病毒也跟着开机自启", "Rebooted. The virus came back at startup too"),
              why: L("重启不会删掉开机自启的病毒，它只会让病毒跟着一起开机。", "Rebooting doesn't remove a virus that auto-starts. It just brings it back on boot.")
            },
            {
              text: L("再装一个杀毒软件，以毒攻毒", "Install a second antivirus. Fight fire with fire."),
              next: "ch1-024c",
              correct: false,
              effects: { sanity: -12, time: 5 },
              log: L("试图以毒攻毒，电脑更卡了", "Tried fighting fire with fire. The computer got slower"),
              why: L("两个杀毒软件会互相把对方当病毒，除了更卡没有任何好处。", "Two antivirus programs treat each other as malware. You get more lag and nothing else.")
            }
          ]
        },
        "ch1-024b": {
          speaker: "narrator",
          text: L(
            "你重启了电脑。开机时间从 12 秒变成了 4 分钟。\n那只猫还在，甚至学会了在开机时向你问好。",
            "You reboot. Boot time goes from 12 seconds to 4 minutes.\nThe cat is still there, and it has learned to greet you at startup."
          ),
          next: "ch1-025"
        },
        "ch1-024c": {
          speaker: "narrator",
          text: L(
            "你又装了一个杀毒软件。两个杀毒软件互相认为对方是病毒，风扇转得更快了。\n猫在屏幕右下角给你点了个赞。",
            "You install a second antivirus. The two antivirus programs decide the other is a virus, and the fan spins even faster.\nThe cat gives you a thumbs-up from the system tray."
          ),
          next: "ch1-025"
        },
        "ch1-025a": {
          speaker: "narrator",
          text: L(
            "你下载了卡巴斯基。全盘扫描。\n进度条走到 47% 时，它停住了，然后一口气弹出 47 个警告。",
            "You download Kaspersky and run a full scan.\nThe progress bar stops at 47%, then throws 47 warnings at once."
          ),
          next: "ch1-025"
        },
        "ch1-025": {
          speaker: "kaspersky",
          text: L(
            "检测到 47 个威胁。\n其中 46 个来自 `Claude_Code_Setup_Free_v2.exe`。\n剩下 1 个，是你刚才装的那个“以毒攻毒”的杀毒软件。",
            "47 threats detected.\n46 of them come from `Claude_Code_Setup_Free_v2.exe`.\nThe remaining one is the 'fight fire with fire' antivirus you just installed."
          ),
          next: "ch1-026"
        },
        "ch1-026": {
          speaker: "narrator",
          text: L(
            "清除完毕。风扇安静了，猫不见了，桌面终于又干净得像刚格式化过。\n你学到了一个宝贵的道理：下载 Claude，要去官网。",
            "Cleaned. The fan goes quiet, the cat is gone, and the desktop is once again as clean as a fresh format.\nYou have learned a valuable lesson: when downloading Claude, use the official site."
          ),
          next: "ch1-027"
        },
        "ch1-027": {
          speaker: "you",
          text: L("“这次我一定下对。”", "\"This time I'm definitely getting the right one.\""),
          next: "ch1-028"
        },
        "ch1-028": {
          speaker: "narrator",
          text: L("你重新搜索 Claude Code。", "You search for Claude Code again."),
          choices: [
            {
              text: L("认准官网，下载 CLI 版", "Stick to the official site and download the CLI"),
              next: "ch1-029a",
              correct: true,
              effects: { sanity: 4, time: 5 },
              log: L("下载了真正的 Claude Code（CLI）", "Downloaded the real Claude Code (CLI)"),
              why: L("认准官网、下载 CLI 版，才能拿到真正的 Claude Code。", "Official site, CLI edition — that's how you get the real Claude Code.")
            },
            {
              text: L("把杀毒软件关了再下", "Turn off the antivirus first"),
              next: "ch1-029c",
              correct: false,
              effects: { sanity: -5, time: 5 },
              log: L("关了杀毒软件，下载了真正的 Claude Code（CLI）", "Turned off the antivirus and downloaded the real Claude Code (CLI)"),
              why: L("关掉杀毒软件不会让下载变成真的——你只是关掉了唯一能拦住假安装包的东西。", "Disabling antivirus doesn't make the download genuine — you just switched off the only thing blocking the fake installer.")
            },
            {
              text: L("再下载一次那个 180 MB 的版本，功能多", "Grab that 180 MB version again. More features."),
              next: "ch1-029b",
              correct: false,
              effects: { sanity: -8, time: 5 },
              log: L("又下载了一次 180 MB 的假 Claude，被卡巴斯基拦下", "Downloaded the 180 MB fake Claude again and got stopped by Kaspersky"),
              why: L("180 MB 的那个是假的，功能再多也是假的，再下载一次只会再被隔离一次。", "The 180 MB one is fake no matter how many features it advertises. Downloading it again just gets quarantined again.")
            }
          ]
        },
        "ch1-029a": {
          speaker: "narrator",
          text: L(
            "你下载了真正的 Claude Code（CLI）。没有螃蟹，没有工具栏，安装包安静得像一份正经软件。\n你双击安装。进度条闪了一下，然后……什么都没有了。",
            "You download the real Claude Code (CLI). No crab, no toolbars — the installer is as quiet as a legitimate piece of software.\nYou double-click it. The progress bar flashes once, and then... nothing."
          ),
          next: "ch1-030"
        },
        "ch1-029b": {
          speaker: "narrator",
          text: L(
            "你又一次下载了 `Claude_Code_Setup_Free_v2.exe`。卡巴斯基立刻弹出 47 个警告，把安装包原地隔离。\n你终于回到了官网，下载了真正的 Claude Code（CLI）。",
            "You download `Claude_Code_Setup_Free_v2.exe` again. Kaspersky throws 47 warnings and quarantines it on the spot.\nYou finally return to the official site and download the real Claude Code (CLI)."
          ),
          next: "ch1-030"
        },
        "ch1-029c": {
          speaker: "narrator",
          text: L(
            "你关掉了卡巴斯基，下载了真正的 Claude Code（CLI）。\n这次确实没有病毒。安装程序闪了一下，然后消失了。",
            "You disable Kaspersky and download the real Claude Code (CLI).\nNo viruses this time. The installer flashes once and disappears."
          ),
          next: "ch1-030"
        },
        "ch1-030": {
          speaker: "you",
          text: L("“安装完了？图标呢？”", "\"Done? Where's the icon?\""),
          next: "ch1-031"
        },
        "ch1-031": {
          speaker: "narrator",
          text: L(
            "你看向桌面。没有图标。\n你打开开始菜单，翻遍所有应用。没有。\n你搜索 `Claude`，只找到了浏览器里的搜索记录。",
            "You look at the desktop. No icon.\nYou open the Start menu and scroll through every app. Nothing.\nYou search for `Claude` and find only your browser history."
          ),
          next: "ch1-032"
        },
        "ch1-032": {
          speaker: "narrator",
          text: L("一个软件，装完没有图标，也打不开。你决定——", "A program with no icon that won't open. You decide to—"),
          choices: [
            {
              text: L("打开安装程序，看它到底说了什么", "Run the installer again and actually read what it says"),
              next: "ch1-033",
              correct: true,
              effects: { sanity: 3, time: 5 },
              log: L("终于读了安装程序的报错", "Finally read the installer's error message"),
              why: L("装完没图标、打不开，就该看看安装程序自己说了什么——它在等你读报错。", "No icon, won't open — read what the installer actually says. It's been waiting for you to read the error.")
            },
            {
              text: L("再装一遍，装到它出来为止", "Reinstall until an icon appears"),
              next: "ch1-032a",
              correct: false,
              effects: { sanity: -8, time: 5 },
              log: L("重装了三遍，依然没有图标", "Reinstalled three times. Still no icon"),
              why: L("同样的环境、同样的安装包，装一百遍结果都一样。报错一直在，只是你没看。", "Same environment, same installer: a hundred installs give the same result. The error was there all along; you just didn't read it.")
            },
            {
              text: L("重启电脑，玄学解决", "Reboot. Trust the mysteries."),
              next: "ch1-032c",
              correct: false,
              effects: { sanity: -4, time: 5 },
              log: L("重启了电脑，依然没有图标", "Rebooted. Still no icon"),
              why: L("重启解决不了缺少 Node.js 和 npm 的问题，它只会把同样的失败再演一遍。", "Rebooting can't fix missing Node.js and npm. It just replays the same failure.")
            }
          ]
        },
        "ch1-032a": {
          speaker: "narrator",
          text: L(
            "你重装了三遍。桌面依然干净，开始菜单依然空旷。\n第三遍结束时，安装程序甚至没有再闪一下，像是在表达某种态度。",
            "You reinstall three times. The desktop stays clean. The Start menu stays empty.\nOn the third try, the installer doesn't even flash, as if making a point."
          ),
          next: "ch1-033"
        },
        "ch1-032c": {
          speaker: "narrator",
          text: L(
            "你重启了电脑。桌面还是那个桌面，图标还是没有图标。\n唯一的变化是，开机时多了一个“Claude 安装未完成”的提示，然后它也消失了。",
            "You reboot. Same desktop, same missing icon.\nThe only change is a brief 'Claude installation incomplete' notice at startup, which also disappears."
          ),
          next: "ch1-033"
        },
        "ch1-033": {
          speaker: "system",
          text: L(
            "安装程序已退出。\n\n错误: 未找到 Node.js 18+。\n错误: 未找到 npm。\n错误: 系统环境不完整。\n\n按任意键关闭此窗口……",
            "Installer exited.\n\nError: Node.js 18+ not found.\nError: npm not found.\nError: System environment incomplete.\n\nPress any key to close this window..."
          ),
          next: "ch1-034"
        },
        "ch1-034": {
          speaker: "you",
          text: L(
            "“所以……它要我先装 Node.js？可我是来装 Git 的啊。”",
            "\"So... it wants Node.js first? But I came here to install Git.\""
          ),
          next: "ch1-035"
        },
        "ch1-035": {
          speaker: "narrator",
          text: L(
            "你深吸一口气，打开了那个你一开始就该打开的页面：Rust 官方文档。\n上面写着：`Windows 用户请先安装 Git for Windows`。\n可你现在连 Git 都没有。你只好先补全 Node.js 和 npm，再回到 Claude Code。这一次，安装程序终于跑完了。",
            "You take a deep breath and open the page you should have opened first: the official Rust docs.\nIt says: `Windows users: install Git for Windows first`.\nBut you don't even have Git yet. You install Node.js and npm instead, then return to Claude Code. This time, the installer finishes."
          ),
          next: "ch1-036"
        },
        "ch1-036": {
          speaker: "you",
          text: L("“成功了！……图标呢？”", "\"It worked! ...Where's the icon?\""),
          next: "ch1-037"
        },
        "ch1-037": {
          speaker: "narrator",
          text: L(
            "桌面没有。开始菜单没有。应用列表里也没有。\n你甚至怀疑它是不是装到了另一个次元。\n最后，你决定去问那个最懂这些问题的地方：Google。",
            "Not on the desktop. Not in the Start menu. Not in the app list.\nYou're starting to think it installed itself in another dimension.\nFinally, you turn to the place that knows everything: Google."
          ),
          next: "ch1-038"
        },
        "ch1-038": {
          speaker: "narrator",
          text: L(
            "搜索结果第一条：`Claude Code 是命令行工具，请在终端中输入 claude 启动。`\n你恍然大悟。原来它不是没有图标，它只是不需要图标。",
            "First result: `Claude Code is a command-line tool. Start it by typing claude in a terminal.`\nIt clicks. It doesn't lack an icon. It simply doesn't need one."
          ),
          next: "ch1-039"
        },
        "ch1-039": {
          speaker: "narrator",
          text: L("你决定用最熟悉的方式打开终端。", "You decide to open a terminal the way you know best."),
          choices: [
            {
              text: L("按 Win+R，输入 `claude`", "Press Win+R and type `claude`"),
              next: "ch1-040a",
              correct: true,
              effects: { sanity: -4, time: 5 },
              log: L("按 Win+R 输入 claude，窗口一闪而过", "Pressed Win+R, typed claude, watched the window flash"),
              why: L("Win+R 输入 `claude` 是最直接的启动方式。窗口一闪而过，说明它在报错后立刻退出了。", "Win+R, then `claude`, is the most direct way to start it. The window flashing means it errored and exited at once.")
            },
            {
              text: L("在桌面右键，找“在此处打开终端”", "Right-click the desktop and look for 'Open Terminal Here'"),
              next: "ch1-040c",
              correct: false,
              effects: { sanity: -4, time: 5 },
              log: L("在桌面右键找了半天终端", "Hunted for a terminal in the desktop context menu"),
              why: L("桌面右键菜单里根本没有“在此处打开终端”，你只是在菜单里浪费了几分钟。", "The desktop context menu has no \"open terminal here\". You just wasted minutes in a menu.")
            },
            {
              text: L("先重启电脑，再按 Win+R", "Reboot first, then press Win+R"),
              next: "ch1-040b",
              correct: false,
              effects: { sanity: -6, time: 5 },
              log: L("重启电脑后才按 Win+R，窗口一闪而过", "Rebooted before pressing Win+R. The window flashed anyway"),
              why: L("先重启再试，结果和直接试一模一样——窗口照样一闪而过。", "Rebooting first gives the same result as trying directly — the window still flashes and vanishes.")
            }
          ]
        },
        "ch1-040a": {
          speaker: "narrator",
          text: L(
            "你按下 Win+R，输入 `claude`，回车。\n一个黑色窗口闪了一下，然后消失了。快得像你的错觉。",
            "You press Win+R, type `claude`, and hit Enter.\nA black window flashes and disappears. So fast you almost think you imagined it."
          ),
          next: "ch1-041"
        },
        "ch1-040b": {
          speaker: "narrator",
          text: L(
            "你重启了电脑。开机花了四分钟，因为那个假的 Claude 残留还在。\n你再次按下 Win+R，输入 `claude`，回车。黑窗口闪了一下，消失了。",
            "You reboot. Boot time is four minutes because traces of the fake Claude are still there.\nYou press Win+R, type `claude`, and hit Enter. A black window flashes and vanishes."
          ),
          next: "ch1-041"
        },
        "ch1-040c": {
          speaker: "narrator",
          text: L(
            "你在桌面右键，找了半天“在此处打开终端”。菜单里没有，你只好打开了设置。\n设置里也没有。你最终回到了最原始的方法：Win+R。\n你输入 `claude`，回车。一个黑窗口闪了一下，消失了。",
            "You right-click the desktop and hunt for 'Open Terminal Here.' It isn't in the menu, so you open Settings.\nIt isn't there either. You return to the most primitive method: Win+R.\nYou type `claude`, hit Enter, and a black window flashes and vanishes."
          ),
          next: "ch1-041"
        },
        "ch1-041": {
          speaker: "you",
          text: L("“它是不是不想见我？”", "\"Does it not want to see me?\""),
          next: "ch1-042"
        },
        "ch1-042": {
          speaker: "narrator",
          text: L(
            "你回到教程，认真往下读：\n`第一步：按 Win+R，输入 CMD，回车，打开命令提示符。`\n你照做了。你按下 Win+R，打开 Caps Lock，郑重地输入：`CMD`。",
            "You go back to the tutorial and read carefully:\n`Step 1: Press Win+R, type CMD, hit Enter to open Command Prompt.`\nYou follow it. You press Win+R, turn on Caps Lock, and solemnly type: `CMD`."
          ),
          next: "ch1-043"
        },
        "ch1-043": {
          speaker: "system",
          text: L(
            "'CMD' 不是内部或外部命令，也不是可运行的程序\n或批处理文件。",
            "'CMD' is not recognized as an internal or external command,\noperable program or batch file."
          ),
          next: "ch1-044"
        },
        "ch1-044": {
          speaker: "narrator",
          text: L(
            "你盯着屏幕，陷入哲学思考：Windows 的命令提示符，为什么会在意大小写？\n你没有答案。你只知道 Caps Lock 的灯还亮着。",
            "You stare at the screen and ponder a philosophical question: why would Windows Command Prompt care about capitalization?\nYou have no answer. You only know the Caps Lock light is still on."
          ),
          next: "ch1-045"
        },
        "ch1-045": {
          speaker: "narrator",
          text: L("你决定——", "You decide to—"),
          choices: [
            {
              text: L("关掉 Caps Lock，重新输入 `cmd`", "Turn off Caps Lock and type `cmd` again"),
              next: "ch1-046",
              correct: true,
              effects: { sanity: 3, time: 5 },
              log: L("关掉 Caps Lock，终于打开了 CMD", "Turned off Caps Lock and finally opened CMD"),
              why: L("报错是 `CMD` 不是内部命令——注意大小写。关掉 Caps Lock，`cmd` 就正常了。", "The error says `CMD` isn't a command — mind the case. Turn off Caps Lock and `cmd` works.")
            },
            {
              text: L("再试一次 `CMD`，万一刚才只是手滑", "Try `CMD` again. Maybe it was a fluke."),
              next: "ch1-045b",
              correct: false,
              effects: { sanity: -6, time: 5 },
              log: L("又试了一次 CMD，报错一字不差", "Tried CMD again. Word-for-word the same error"),
              why: L("`CMD` 和 `cmd` 在 Windows 里不是一回事。再输一次 `CMD`，报错一字不差。", "`CMD` and `cmd` aren't the same thing in Windows. Typing `CMD` again gives the identical error.")
            },
            {
              text: L("搜索“CMD 不是内部或外部命令”", "Search for 'CMD is not recognized'"),
              next: "ch1-045c",
              correct: false,
              effects: { sanity: -8, time: 5 },
              log: L("搜索了 CMD 报错，搜出来的全是 PATH 问题", "Searched the CMD error and got nothing but PATH problems"),
              why: L("搜出来的全是 PATH 问题，可你的 PATH 没问题。真正的线索在键盘左上角那盏灯上。", "The search results are all about PATH, but your PATH is fine. The real clue is the little light at the top-left of your keyboard.")
            }
          ]
        },
        "ch1-045b": {
          speaker: "narrator",
          text: L(
            "你输入了 `CMD`，回车。报错一字不差。\n你终于注意到了键盘左上角那盏小小的灯：Caps Lock。",
            "You type `CMD` and hit Enter. Word for word, the same error.\nThen you finally notice the tiny light in the corner of the keyboard: Caps Lock."
          ),
          next: "ch1-046"
        },
        "ch1-045c": {
          speaker: "narrator",
          text: L(
            "搜索结果全是“环境变量 PATH 配置错误”。你照着改了半个小时。\n改完还是同样的报错。你抬起头，看见了 Caps Lock 的灯。",
            "Every result says 'your PATH environment variable is wrong.' You follow the steps for half an hour.\nSame error. You look up, and there it is: the Caps Lock light."
          ),
          next: "ch1-046"
        },
        "ch1-046": {
          speaker: "narrator",
          text: L(
            "Caps Lock 关掉。`cmd`。回车。\n一个朴素的黑色窗口终于稳稳地停在了屏幕上，光标一闪一闪，像在等你。",
            "Caps Lock off. `cmd`. Enter.\nA plain black window finally stays on screen, cursor blinking as if waiting for you."
          ),
          next: "ch1-047"
        },
        "ch1-047": {
          speaker: "narrator",
          text: L(
            "你输入 `claude`。\n屏幕没有反应。光标停在原地。\n你等了三秒，又等了三秒，开始怀疑是不是又装错了。",
            "You type `claude`.\nNothing happens. The cursor sits there.\nYou wait three seconds, then three more, and start to wonder if you installed it wrong again."
          ),
          next: "ch1-048"
        },
        "ch1-048": {
          speaker: "narrator",
          text: L("光标还在闪。你决定——", "The cursor is still blinking. You decide to—"),
          choices: [
            {
              text: L("按回车", "Press Enter"),
              next: "ch1-049",
              correct: true,
              effects: { sanity: 4, time: 5 },
              log: L("终于按了回车，Claude Code 启动了", "Finally pressed Enter. Claude Code started"),
              why: L("命令打完了，就差一个回车。按下去，Claude Code 就启动了。", "The command is typed. All it needs is Enter, and Claude Code starts.")
            },
            {
              text: L("再打一遍 `claude`，打大声一点", "Type `claude` again, but louder"),
              next: "ch1-048b",
              correct: false,
              effects: { sanity: -6, time: 5 },
              log: L("把 claude 打了两遍，然后才想起按回车", "Typed claude twice before remembering Enter"),
              why: L("你已经输入过 `claude` 了，再打一遍只会变成 `claudeclaude`。缺的是回车，不是声音。", "You already typed `claude`. Typing it again just makes `claudeclaude`. What's missing is Enter, not volume.")
            },
            {
              text: L("等它自己反应过来", "Wait for it to figure itself out"),
              next: "ch1-048c",
              correct: false,
              effects: { sanity: -8, time: 5 },
              log: L("等了一分钟，终于按了回车", "Waited a full minute, then pressed Enter"),
              why: L("终端不会自己按下回车。等一分钟，光标只会闪六十下。", "The terminal won't press Enter for you. Waiting a minute just makes the cursor blink sixty times.")
            }
          ]
        },
        "ch1-048b": {
          speaker: "narrator",
          text: L(
            "你输入了 `claudeclaude`。终端依旧没有反应。\n你盯着那串字，终于想起了那个被遗忘在键盘角落的键：Enter。",
            "You type `claudeclaude`. Still nothing.\nYou stare at the letters and finally remember the key you left in the corner of the keyboard: Enter."
          ),
          next: "ch1-049"
        },
        "ch1-048c": {
          speaker: "narrator",
          text: L(
            "你等了一分钟。光标闪了六十下。\n它没有自己反应过来。你也没有。直到你看见教程里每个命令后面都画着一个弯箭头：回车。",
            "You wait a full minute. The cursor blinks sixty times.\nIt does not figure itself out. Neither do you — until you notice every command in the tutorial ends with a little bent arrow: Enter."
          ),
          next: "ch1-049"
        },
        "ch1-049": {
          speaker: "claude",
          text: L(
            "你好！我是 Claude Code。我可以帮你写代码、改 bug、装 Git——\n请问今天想做什么？",
            "Hello! I'm Claude Code. I can help you write code, fix bugs, and install Git—\nWhat would you like to do today?"
          ),
          next: "ch1-050"
        },
        "ch1-050": {
          speaker: "you",
          text: L("“帮我装 Git。要能用的那种。”", "\"Install Git for me. The kind that actually works.\""),
          next: "ch1-051"
        },
        "ch1-051": {
          speaker: "system",
          text: L(
            "You've reached your usage limit.\nYour free plan resets in 5 hours.\n\nUpgrade to Pro to continue.",
            "You've reached your usage limit.\nYour free plan resets in 5 hours.\n\nUpgrade to Pro to continue."
          ),
          next: "ch1-052"
        },
        "ch1-052": {
          speaker: "you",
          text: L(
            "“五分钟。我连它的免费额度都没撑过五分钟。”",
            "\"Five minutes. I didn't even last five minutes on the free plan.\""
          ),
          next: "ch1-053"
        },
        "ch1-053": {
          speaker: "narrator",
          text: L("Claude 让你升级。你决定——", "Claude wants you to upgrade. You decide to—"),
          choices: [
            {
              text: L("充值会员，时间就是金钱", "Subscribe. Time is money."),
              next: "ch1-054a",
              correct: true,
              effects: { sanity: -8, time: 5 },
              log: L("充值了 Claude 会员", "Subscribed to Claude Pro"),
              why: L("免费额度用完了，而你现在最缺的就是时间。充值是让流程继续下去的最短路径。", "The free quota is gone and time is what you lack most. Paying is the shortest path forward.")
            },
            {
              text: L("等 5 小时免费额度重置", "Wait 5 hours for the free quota to reset"),
              next: "ch1-053b",
              correct: false,
              effects: { sanity: -6, time: 5 },
              log: L("决定等 5 小时，等了两分钟后破防充值", "Decided to wait 5 hours, lasted 2 minutes, then subscribed"),
              why: L("等 5 小时，进度条不会变短，你只会更烦躁——最后还是回到充值页面。", "Waiting five hours doesn't shorten anything; you just get more frustrated and end up on the payment page anyway.")
            },
            {
              text: L("自己装，不靠 AI", "Do it myself. No AI."),
              next: "ch1-053c",
              correct: false,
              effects: { sanity: 2, time: 5 },
              log: L("决定自己装，搜索三分钟后还是回去充值了", "Decided to DIY, searched for 3 minutes, then went back to subscribe"),
              why: L("自己装 Git 意味着要面对 PATH、环境变量、权限，三分钟后你还是会回到充值页面。", "Installing Git yourself means PATH, environment variables and permissions. Three minutes later you're back on the payment page.")
            }
          ]
        },
        "ch1-053b": {
          speaker: "narrator",
          text: L(
            "你决定等。两分钟后，你看着空白的终端，觉得自己的人生也像这条进度条一样停滞了。\n你打开了充值页面。",
            "You decide to wait. Two minutes later, staring at the blank terminal, you feel your life is stuck at the same progress bar.\nYou open the subscription page."
          ),
          next: "ch1-054a"
        },
        "ch1-053c": {
          speaker: "narrator",
          text: L(
            "你打开教程，准备自己装。三分钟后，你面对满屏的 PATH、环境变量和 `Permission denied`，默默回到了 Claude 的充值页面。",
            "You open the tutorial and prepare to do it yourself. Three minutes later, faced with PATH, environment variables, and `Permission denied`, you quietly return to Claude's subscription page."
          ),
          next: "ch1-054a"
        },
        "ch1-054a": {
          speaker: "narrator",
          text: L(
            "你绑定了银行卡，充值了会员。付款成功。\n你满怀期待地回到 Claude Code，准备输入那句“帮我装 Git”。",
            "You link your card and subscribe. Payment successful.\nYou return to Claude Code, full of hope, ready to type 'install Git for me'."
          ),
          next: "ch1-054"
        },
        "ch1-054": {
          speaker: "narrator",
          text: L(
            "你输入了：`帮我装 Git`。\n屏幕上弹出一行红字：",
            "You type: `install Git for me`.\nA line of red text appears on screen:"
          ),
          next: "ch1-055"
        },
        "ch1-055": {
          speaker: "system",
          text: L(
            "Your account has been suspended.\nReason: Suspected access from a region where Claude is not available.",
            "Your account has been suspended.\nReason: Suspected access from a region where Claude is not available."
          ),
          next: "ch1-056"
        },
        "ch1-056": {
          speaker: "you",
          text: L("“我刚充的钱……”", "\"I literally just paid...\""),
          next: "ch1-057"
        },
        "ch1-057": {
          speaker: "narrator",
          text: L(
            "你提交了申诉。你写得很诚恳：你只是想在 Windows 上装个 Git，已经折腾了快一个小时。\n三分钟后，回复来了：`申诉失败。`",
            "You submit an appeal. You write sincerely: you only want to install Git on Windows, and you've already spent nearly an hour on it.\nThree minutes later, the reply arrives: `Appeal rejected.`"
          ),
          next: "ch1-058"
        },
        "ch1-058": {
          speaker: "narrator",
          text: L("申诉失败了。你决定——", "The appeal failed. You decide to—"),
          choices: [
            {
              text: L("再申诉一次，把 `install, Git` 写在标题里", "Appeal again, with `install, Git` in the subject line"),
              next: "ch1-058a",
              correct: true,
              effects: { sanity: -4, time: 5 },
              log: L("第二次申诉，标题是 install, Git", "Second appeal, subject line: install, Git"),
              why: L("申诉被拒是因为标题太模糊。把 `install, Git` 写清楚，审核才知道你要干什么。", "The appeal was rejected because the title was vague. Write `install, Git` and the reviewer knows what you need.")
            },
            {
              text: L("换英文再申诉一次", "Appeal again, in English this time"),
              next: "ch1-058b",
              correct: false,
              effects: { sanity: -6, time: 5 },
              log: L("换英文申诉被拒，只好把标题改成 install, Git", "English appeal rejected; had to put install, Git in the subject"),
              why: L("问题不在语言，在标题没说清楚。换英文再申诉一次，得到的还是同一句拒绝。", "The problem isn't the language, it's the vague title. Appealing in English gets the same rejection.")
            },
            {
              text: L("给客服写一封 800 字小作文", "Write customer support an 800-word essay"),
              next: "ch1-058c",
              correct: false,
              effects: { sanity: -8, time: 5 },
              log: L("800 字小作文被拒，只好把标题改成 install, Git", "800-word essay rejected; had to put install, Git in the subject"),
              why: L("审核不会因为你写得长就放行。800 字小作文的回复只有一行：太长了，没看。", "Reviewers don't approve because you wrote a lot. An 800-word essay gets one line back: too long, didn't read.")
            }
          ]
        },
        "ch1-058b": {
          speaker: "narrator",
          text: L(
            "你换英文又申诉了一次。回复只有一行：`Appeal rejected. Please stop.`\n你只好把标题改成 `install, Git`，又试了一次。",
            "You appeal again in English. The reply is one line: `Appeal rejected. Please stop.`\nYou change the subject to `install, Git` and try once more."
          ),
          next: "ch1-058a"
        },
        "ch1-058c": {
          speaker: "narrator",
          text: L(
            "你写了 800 字小作文。回复只有一行：`Appeal rejected. Too long; didn't read.`\n你只好把标题改成 `install, Git`，又试了一次。",
            "You write an 800-word essay. The reply is one line: `Appeal rejected. Too long; didn't read.`\nYou change the subject to `install, Git` and try once more."
          ),
          next: "ch1-058a"
        },
        "ch1-058a": {
          speaker: "narrator",
          text: L(
            "你重新提交了申诉。标题栏里，你郑重地写下：`install, Git`。\n正文只有一句话：`I just want to install Git.`\n这一次，回复来得很快。",
            "You submit another appeal. In the subject line, you solemnly write: `install, Git`.\nThe body is one sentence: `I just want to install Git.`\nThis time, the reply comes quickly."
          ),
          next: "ch1-059"
        },
        "ch1-059": {
          speaker: "system",
          text: L(
            "申诉成功。\n您的账户已恢复。\n感谢您的耐心。",
            "Appeal approved.\nYour account has been restored.\nThank you for your patience."
          ),
          next: "ch1-060"
        },
        "ch1-060": {
          speaker: "you",
          text: L("“终于。”", "\"Finally.\""),
          next: "ch1-061"
        },
        "ch1-061": {
          speaker: "claude",
          text: L(
            "抱歉刚才出了点问题。现在我来帮你安装 Git。\n请稍等，这可能需要一点时间。",
            "Sorry about that. Let me install Git for you now.\nPlease wait — this may take a little while."
          ),
          next: "ch1-062"
        },
        "ch1-062": {
          speaker: "narrator",
          text: L(
            "一个小时过去了。\n两个小时过去了。\n三个小时过去了。\nClaude 的窗口里，进度条还在 63% 的位置，像一只卡在楼梯中间的猫。",
            "One hour passes.\nTwo hours pass.\nThree hours pass.\nIn Claude's window, the progress bar is still at 63%, like a cat stuck halfway up the stairs."
          ),
          effects: { time: 180 },
          next: "ch1-063"
        },
        "ch1-063": {
          speaker: "claude",
          text: L(
            "安装完成！Git 已经装好了。\n你可以运行 `git --version` 来验证。",
            "Installation complete! Git is installed.\nYou can verify by running `git --version`."
          ),
          next: "ch1-064"
        },
        "ch1-064": {
          speaker: "narrator",
          text: L(
            "你颤抖着输入 `git --version`。\n屏幕上出现了一行字：",
            "With trembling hands, you type `git --version`.\nA line appears on screen:"
          ),
          next: "ch1-065"
        },
        "ch1-065": {
          speaker: "system",
          text: L("git version 1.8.3", "git version 1.8.3"),
          next: "ch1-066"
        },
        "ch1-066": {
          speaker: "you",
          text: L("“这是……哪个朝代的 Git？”", "\"What dynasty is this Git from?\""),
          next: "ch1-067"
        },
        "ch1-067": {
          speaker: "narrator",
          text: L(
            "你搜索了一下。Git 1.8.3 发布于 2013 年。\n你让 Claude 装 Git，Claude 给你装了一个比你电脑还老的版本。\n你回到 Claude Code：`这个版本太老了，帮我更新。`",
            "You look it up. Git 1.8.3 was released in 2013.\nYou asked Claude to install Git, and it installed a version older than your computer.\nYou return to Claude Code: `This version is too old. Update it.`"
          ),
          next: "ch1-068"
        },
        "ch1-068": {
          speaker: "claude",
          text: L(
            "好的，我来更新 Git。\n请稍等，这可能需要一点时间。",
            "Sure, I'll update Git.\nPlease wait — this may take a little while."
          ),
          next: "ch1-069"
        },
        "ch1-069": {
          speaker: "narrator",
          text: L(
            "又是一个小时。\n两个小时。\n三个小时。\n第四个小时的时候，进度条停在了 99%。\n你盯着它，它盯着你。\n然后，它终于动了。",
            "Another hour.\nTwo hours.\nThree hours.\nAt the fourth hour, the progress bar stops at 99%.\nYou stare at it. It stares at you.\nThen, finally, it moves."
          ),
          effects: { time: 240 },
          next: "ch1-070"
        },
        "ch1-070": {
          speaker: "claude",
          text: L(
            "更新完成！Git 已经是最新版本。\n这次是真的。大概。",
            "Update complete! Git is now up to date.\nThis time for real. Probably."
          ),
          next: "ch1-071"
        },
        "ch1-071": {
          speaker: "narrator",
          text: L("你再次输入：`git --version`。", "You type it again: `git --version`."),
          next: "ch1-072"
        },
        "ch1-072": {
          speaker: "system",
          text: L("git version 2.47.1.windows.1", "git version 2.47.1.windows.1"),
          next: "ch1-073"
        },
        "ch1-073": {
          speaker: "you",
          text: L("“装好了。Git 真的装好了。”", "\"It's installed. Git is actually installed.\""),
          next: "ch1-074"
        },
        "ch1-074": {
          speaker: "narrator",
          text: L(
            "你看向屏幕右下角的时间。从你点下那个绿色的 `Download for Linux` 按钮，到现在，一共过去了八个小时。\n八个小时前，你有一台新电脑。\n八个小时后，你有一台新电脑，和一个 Git。",
            "You glance at the clock. From the moment you clicked that green `Download for Linux` button to now, eight hours have passed.\nEight hours ago, you had a new computer.\nEight hours later, you have a new computer, and a Git."
          ),
          next: "ch1-075"
        },
        "ch1-075": {
          speaker: "narrator",
          text: L(
            "你关掉电脑，躺到床上，盯着天花板。\n明天，你打算开始学 Rust。\n第一步：`cargo new hello_world`。\n……应该不会出什么问题吧？",
            "You shut down the computer, lie in bed, and stare at the ceiling.\nTomorrow, you plan to start learning Rust.\nStep one: `cargo new hello_world`.\n...That shouldn't cause any problems, right?"
          ),
          next: "ch1-end"
        },
        "ch1-end": { type: "chapterEnd" }
      }
    },

    /* ============================================================
     * CHAPTER 2 — Hello Rust!  (10h 00m)
     * ============================================================ */
    {
      id: "ch2",
      number: "02",
      title: L("Hello Rust!", "Hello Rust!"),
      tagline: L("Git 有了，现在轮到 Rust。", "You have Git. Now comes Rust."),
      goal: L("装好 Rust 环境，并让 `cargo run` 打印出 `Hello, world!`。", "Install Rust and get `cargo run` to print `Hello, world!`."),
      status: "ready",
      minutes: 600,
      start: "ch2-001",
      complete: {
        title: L("Rust 装好了，用时十小时。", "Rust installed. Ten hours later."),
        text: L(
          "Git 和 Rust 都装好了。你终于可以写第一行 Rust 代码了。\n至于明天会不会遇到新的坑……那是明天的事。",
          "Git and Rust are both installed. You can finally write your first line of Rust.\nAs for whatever pit awaits tomorrow... that's tomorrow's problem."
        )
      },
      nodes: {
        "ch2-001": {
          speaker: "narrator",
          text: L(
            "Git 装好了。你终于要开始学 Rust 了。\n第一步：安装 Rust 环境。你打开 Claude Code——这次它没有封你的号。",
            "Git is installed. You can finally start learning Rust.\nStep one: install the Rust toolchain. You open Claude Code — and this time your account isn't banned."
          ),
          next: "ch2-002"
        },
        "ch2-002": {
          speaker: "you",
          text: L(
            "“帮我装 Rust。要能跑 `cargo` 的那种。”",
            "\"Install Rust for me. The kind that can run `cargo`.\""
          ),
          next: "ch2-003"
        },
        "ch2-003": {
          speaker: "narrator",
          text: L(
            "Claude 开始安装前，你注意到右下角有一个模型选择器。\n当前选中的是 `claude-legacy-2y`，旁边还有一个亮着“最新”标签的模型。",
            "Before Claude starts, you notice a model picker in the corner.\nThe current model is `claude-legacy-2y`, and next to it is another one with a bright `Latest` badge."
          ),
          choices: [
            {
              text: L("切换到最新模型", "Switch to the latest model"),
              next: "ch2-004a",
              correct: true,
              effects: { sanity: 4 },
              log: L("切换到了最新模型", "Switched to the latest model"),
              why: L("模型选择器默认停在两年前的旧模型上。切到最新模型，Claude 才认得新工具和新的安装方式。", "The selector sits on a two-year-old model by default. Switch to the latest so Claude knows current tools and install methods.")
            },
            {
              text: L("默认的就行，看起来挺专业", "The default looks professional enough"),
              next: "ch2-004b",
              correct: false,
              effects: { sanity: -8 },
              log: L("用了两年前的默认模型", "Used the two-year-old default model"),
              why: L("默认的 `claude-legacy-2y` 是两年前的旧模型，它给的安装步骤已经过时了。", "The default `claude-legacy-2y` is a two-year-old model. Its install steps are out of date.")
            }
          ]
        },
        "ch2-004a": {
          speaker: "narrator",
          text: L(
            "你切到了最新模型。Claude 重新读了一遍你的请求，开始下载 Rust 工具链。",
            "You switch to the latest model. Claude rereads your request and starts downloading the Rust toolchain."
          ),
          next: "ch2-005a"
        },
        "ch2-004b": {
          speaker: "narrator",
          text: L(
            "你没动那个默认选项。Claude 愉快地接下了任务，开始下载 Rust 工具链。",
            "You leave the default alone. Claude happily accepts the job and starts downloading the Rust toolchain."
          ),
          next: "ch2-005b"
        },
        "ch2-005a": {
          speaker: "narrator",
          text: L(
            "五个小时后，Claude 宣布：`Rust 已经装好了。`",
            "Five hours later, Claude announces: `Rust is installed.`"
          ),
          effects: { time: 300 },
          next: "ch2-006a"
        },
        "ch2-005b": {
          speaker: "narrator",
          text: L(
            "五个小时后，Claude 宣布：`Rust 已经装好了。`",
            "Five hours later, Claude announces: `Rust is installed.`"
          ),
          effects: { time: 300 },
          next: "ch2-006b"
        },
        "ch2-006a": {
          speaker: "you",
          text: L("你打开 cmd，输入 `rust`，回车。", "You open cmd, type `rust`, and hit Enter."),
          next: "ch2-007a"
        },
        "ch2-006b": {
          speaker: "you",
          text: L("你打开 cmd，输入 `rust`，回车。", "You open cmd, type `rust`, and hit Enter."),
          next: "ch2-007b"
        },
        "ch2-007a": {
          speaker: "system",
          text: L(
            "'rust' 不是内部或外部命令，也不是可运行的程序\n或批处理文件。",
            "'rust' is not recognized as an internal or external command,\noperable program or batch file."
          ),
          next: "ch2-008"
        },
        "ch2-007b": {
          speaker: "system",
          text: L(
            "'rust' 不是内部或外部命令，也不是可运行的程序\n或批处理文件。",
            "'rust' is not recognized as an internal or external command,\noperable program or batch file."
          ),
          next: "ch2-007c"
        },
        "ch2-007c": {
          speaker: "narrator",
          text: L(
            "你问 Claude。它沉默了一会儿，说：\n“我使用的模型是两年前的版本。当前最新模型的跑分是我的 10 倍。”\n你打开排行榜，确认了这句话。你切换到最新模型。",
            "You ask Claude. It goes quiet for a moment, then says:\n'The model I'm using is two years old. The latest model scores ten times higher on benchmarks.'\nYou check the leaderboard and confirm it. You switch to the latest model."
          ),
          next: "ch2-007d"
        },
        "ch2-007d": {
          speaker: "narrator",
          text: L(
            "最新模型重新检查了一遍环境，说：`Rust 已经装好了，但 rust 不是你要找的命令。`",
            "The latest model rechecks the environment and says: `Rust is installed, but rust is not the command you're looking for.`"
          ),
          next: "ch2-008"
        },
        "ch2-008": {
          speaker: "claude",
          text: L(
            "Rust 已经装好了。不过 `rust` 不是编译器命令。\n请先切换到 `D:\\Rust` 目录，然后输入 `rustc`。",
            "Rust is installed. However, `rust` is not the compiler command.\nFirst switch to the `D:\\Rust` directory, then type `rustc`."
          ),
          next: "ch2-009"
        },
        "ch2-009": {
          speaker: "narrator",
          text: L(
            "你回到 cmd，准备切换目录。可你盯着 `cd` 这两个字母，完全不知道后面该跟什么。",
            "You go back to cmd to change directories. But you stare at `cd` and have no idea what should come after it."
          ),
          choices: [
            {
              text: L("先查一下 `cd` 怎么用", "Look up how `cd` works first"),
              next: "ch2-010a",
              correct: true,
              effects: { sanity: 3 },
              log: L("查了 cd 的用法，用了 cd /d D:\\Rust", "Looked up cd and used cd /d D:\\Rust"),
              why: L("先查 `cd` 的用法，你就知道跨盘符要加 `/d`——`cd /d D:\\Rust`。", "Look up `cd` first and you learn that switching drives needs `/d` — `cd /d D:\\Rust`.")
            },
            {
              text: L("不管了，直接输入 `rustc`", "Forget it. Type `rustc` right here."),
              next: "ch2-010b",
              correct: false,
              effects: { sanity: -6 },
              log: L("没切目录就直接输入 rustc", "Typed rustc without changing directories"),
              why: L("没切到项目目录就直接敲 `rustc`，系统只会告诉你找不到命令。", "Typing `rustc` without changing into the project directory just tells you the command isn't found.")
            },
            {
              text: L("输入 `cd D:\\Rust`，应该差不多", "Type `cd D:\\Rust`. Close enough."),
              next: "ch2-010c",
              correct: false,
              effects: { sanity: -6 },
              log: L("用了 cd D:\\Rust，忘了加 /d", "Used cd D:\\Rust and forgot the /d"),
              why: L("在 cmd 里跨盘符必须加 `/d`，`cd D:\\Rust` 不会改变当前目录。", "In cmd, switching drives requires `/d`. `cd D:\\Rust` leaves you in the same directory.")
            }
          ]
        },
        "ch2-010a": {
          speaker: "narrator",
          text: L(
            "教程说：跨盘符要加 `/d`。你输入 `cd /d D:\\Rust`，回车。提示符变成了 `D:\\Rust>`。",
            "The tutorial says you need `/d` to switch drives. You type `cd /d D:\\Rust` and hit Enter. The prompt becomes `D:\\Rust>`."
          ),
          next: "ch2-011"
        },
        "ch2-010b": {
          speaker: "narrator",
          text: L(
            "你直接输入 `rustc`。系统报错：`'rustc' 不是内部或外部命令`。\n你问 Claude，Claude 说：`要先 cd /d D:\\Rust。`\n你照做了。",
            "You type `rustc` right away. The system says: `'rustc' is not recognized...`\nYou ask Claude, and Claude says: `Run cd /d D:\\Rust first.`\nYou do."
          ),
          next: "ch2-011"
        },
        "ch2-010c": {
          speaker: "narrator",
          text: L(
            "你输入 `cd D:\\Rust`。提示符还停在 `C:\\Users\\you>`——你忘了加 `/d`。\n你又输入 `rustc`，当然还是找不到。问过 Claude 后，你补上了 `/d`。",
            "You type `cd D:\\Rust`. The prompt stays at `C:\\Users\\you>` — you forgot `/d`.\nYou type `rustc`, and of course it's still missing. After asking Claude, you add `/d`."
          ),
          next: "ch2-011"
        },
        "ch2-011": {
          speaker: "narrator",
          text: L(
            "现在你在 `D:\\Rust>`。你输入 `rustc --version`。",
            "Now you're at `D:\\Rust>`. You type `rustc --version`."
          ),
          next: "ch2-012"
        },
        "ch2-012": {
          speaker: "system",
          text: L(
            "'rustc' 不是内部或外部命令，也不是可运行的程序\n或批处理文件。",
            "'rustc' is not recognized as an internal or external command,\noperable program or batch file."
          ),
          next: "ch2-013"
        },
        "ch2-013": {
          speaker: "you",
          text: L(
            "“不是已经切到 `D:\\Rust` 了吗？为什么还是不行？”",
            "\"I'm already in `D:\\Rust`. Why is it still not working?\""
          ),
          next: "ch2-014"
        },
        "ch2-014": {
          speaker: "claude",
          text: L(
            "Rust 装好了，但没有加到系统的 PATH 里。\n我需要管理员权限来修改环境变量。",
            "Rust is installed, but it isn't on the system PATH.\nI need administrator permission to change the environment variables."
          ),
          next: "ch2-015"
        },
        "ch2-015": {
          speaker: "narrator",
          text: L(
            "你让 Claude 用管理员权限把 Rust 加进 PATH。\n屏幕一暗，弹出了一个窗口：\n`用户账户控制：你要允许此应用对你的设备进行更改吗？`\n应用名称：`cmd.exe`。",
            "You ask Claude to add Rust to PATH with administrator permission.\nThe screen dims and a window pops up:\n`User Account Control: Do you want to allow this app to make changes to your device?`\nApp name: `cmd.exe`."
          ),
          next: "ch2-016"
        },
        "ch2-016": {
          speaker: "narrator",
          text: L(
            "你盯着 `cmd.exe` 和“是 / 否”两个按钮。",
            "You stare at `cmd.exe` and the Yes / No buttons."
          ),
          choices: [
            {
              text: L("点击“是”", "Click Yes"),
              next: "ch2-017a",
              correct: true,
              effects: { sanity: 3 },
              log: L("认出了 UAC，点击了“是”", "Recognized UAC and clicked Yes"),
              why: L("这是 Windows 的 UAC 弹窗，在问你允不允许 `cmd.exe` 拿管理员权限。点“是”就行。", "This is the Windows UAC prompt asking whether `cmd.exe` may have administrator rights. Click Yes.")
            },
            {
              text: L("点击“否”，这肯定是病毒", "Click No. That's definitely a virus."),
              next: "ch2-017b",
              correct: false,
              effects: { sanity: -8 },
              log: L("把 UAC 当成病毒，点击了“否”", "Mistook UAC for a virus and clicked No"),
              why: L("UAC 不是病毒，是 Windows 在征求你的同意。点“否”，Claude 就改不了系统 PATH。", "UAC isn't a virus; it's Windows asking for consent. Click No and Claude can't change the system PATH.")
            },
            {
              text: L("直接关掉窗口", "Close the window"),
              next: "ch2-017c",
              correct: false,
              effects: { sanity: -6 },
              log: L("直接关掉了 UAC 窗口", "Closed the UAC window"),
              why: L("直接关掉窗口等于拒绝授权，Claude 同样改不了 PATH，只能重来一次。", "Closing the window is the same as refusing. Claude can't change PATH and has to try again.")
            }
          ]
        },
        "ch2-017a": {
          speaker: "narrator",
          text: L(
            "你点击了“是”。Claude 顺利拿到了管理员权限，开始修改 PATH。",
            "You click Yes. Claude gets administrator permission and starts editing PATH."
          ),
          next: "ch2-018"
        },
        "ch2-017b": {
          speaker: "narrator",
          text: L(
            "你点击了“否”。Claude 提醒你：`这是 UAC，不是病毒。是 Windows 在问你要不要给 cmd.exe 管理员权限。`\n你半信半疑地又试了一次，这一次点击了“是”。",
            "You click No. Claude reminds you: `This is UAC, not a virus. Windows is asking whether cmd.exe can have administrator permission.`\nHalf-convinced, you try again and click Yes this time."
          ),
          next: "ch2-018"
        },
        "ch2-017c": {
          speaker: "narrator",
          text: L(
            "你关掉了窗口。Claude 说：`没有管理员权限，我改不了系统 PATH。这是 UAC，不是病毒。`\n你重新操作了一次，点击了“是”。",
            "You close the window. Claude says: `Without administrator permission, I can't change the system PATH. This is UAC, not a virus.`\nYou try again and click Yes."
          ),
          next: "ch2-018"
        },
        "ch2-018": {
          speaker: "narrator",
          text: L(
            "Claude 重新配置工具链、写入 PATH、验证环境。\n又五个小时过去了。",
            "Claude reconfigures the toolchain, writes PATH, and verifies the environment.\nAnother five hours pass."
          ),
          effects: { time: 300 },
          next: "ch2-019"
        },
        "ch2-019": {
          speaker: "system",
          text: L(
            "rustc 1.85.0 (4d91de4e4 2025-02-17)\ncargo 1.85.0 (4d91de4e4 2025-02-17)\n\n$ cargo new hello_world\n     Creating binary (application) `hello_world` package\n$ cd hello_world\n$ cargo run\n   Compiling hello_world v0.1.0 (D:\\Rust\\hello_world)\n    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.42s\n     Running `target\\debug\\hello_world.exe`\nHello, world!",
            "rustc 1.85.0 (4d91de4e4 2025-02-17)\ncargo 1.85.0 (4d91de4e4 2025-02-17)\n\n$ cargo new hello_world\n     Creating binary (application) `hello_world` package\n$ cd hello_world\n$ cargo run\n   Compiling hello_world v0.1.0 (D:\\Rust\\hello_world)\n    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.42s\n     Running `target\\debug\\hello_world.exe`\nHello, world!"
          ),
          next: "ch2-020"
        },
        "ch2-020": {
          speaker: "narrator",
          text: L(
            "从 Git 到 Rust，从八小时到十小时。\n你看着屏幕上的 `Hello, world!`，第一次觉得这些时间没有白花。\n……大概。",
            "From Git to Rust, from eight hours to ten.\nLooking at `Hello, world!` on screen, you feel, for the first time, that the time wasn't wasted.\n...Probably."
          ),
          next: "ch2-end"
        },
        "ch2-end": { type: "chapterEnd" }
      }
    },
    /* __CHAPTERS_3_10_START__ */
    /* ============================================================
     * CHAPTER 3 — cargo new  (250 min)
     * ============================================================ */
    {
          id: "ch3",
          number: "03",
          title: L("cargo new", "cargo new"),
          tagline: L("Hello, world! 之后，你决定用 Rust 重写自己的 Web 后端。", "After Hello, world!, you decide to rewrite your own web backend in Rust."),
          goal: L("用 cargo 建好项目骨架，搞清楚每个文件是干什么的。", "Create the project skeleton with cargo and figure out what every file is for."),
          status: "ready",
          minutes: 250,
          start: "ch3-001",
          complete: {
            title: L("项目骨架搭好了。", "The project skeleton is up."),
            text: L("`cargo run` 能跑，`git status` 干净。\n你关掉 Hello, world!，打开了自己旧后端的代码。", "`cargo run` works and `git status` is clean.\nYou close Hello, world! and open the code of your old backend.")
          },
          nodes: {
            "ch3-001": {
              speaker: "narrator",
              text: L("`Hello, world!` 跑通之后，你没有急着学语法。\n你打开了自己那个用 PHP 写的 Web 后端——三年前写的，现在连你自己都不敢动它。\n“重写吧。”你对自己说，“用 Rust。”", "`Hello, world!` runs, and you don't rush into syntax.\nYou open your own web backend, written in PHP three years ago — you don't dare touch it anymore.\n\"Rewrite it,\" you tell yourself. \"In Rust.\""),
              next: "ch3-002",
              effects: {
                time: 10
              }
            },
            "ch3-002": {
              speaker: "you",
              text: L("“先建个项目。就一个命令的事。”", "\"Start with a project. It's one command.\""),
              next: "ch3-003",
              effects: {
                time: 10
              }
            },
            "ch3-003": {
              speaker: "system",
              text: L("$ cargo new backend\n     Creating binary (application) `backend` package\n$ dir\nCargo.toml  src\n$ dir src\nmain.rs", "$ cargo new backend\n     Creating binary (application) `backend` package\n$ dir\nCargo.toml  src\n$ dir src\nmain.rs"),
              next: "ch3-004",
              effects: {
                time: 10
              }
            },
            "ch3-004": {
              speaker: "narrator",
              text: L("项目建好了。你想确认一下它到底建在哪——", "The project is created. You want to confirm where it actually lives —"),
              choices: [
                {
                  text: L("在终端里输入 `dir`，看看当前目录", "Type `dir` in the terminal to see where you are"),
                  next: "ch3-005a",
                  correct: true,
                  effects: {
                    sanity: 2,
                    time: 10
                  },
                  log: L("用 dir 确认了当前目录", "Used dir to confirm the working directory"),
                  why: L("先看清当前工作目录，再谈别的。`cargo new` 只会把项目建在你现在站的地方。", "Know your working directory first. `cargo new` only creates the project where you're standing.")
                },
                {
                  text: L("打开资源管理器，在 C 盘里全盘搜索 `backend`", "Open Explorer and search all of C: for `backend`"),
                  next: "ch3-005b",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 10
                  },
                  log: L("在全盘搜索 backend", "Searched all of C: for backend"),
                  why: L("全盘搜索又慢又乱：同名文件夹能搜出三个，你根本分不清哪个是刚建的。", "A full-drive search is slow and messy: it finds three folders named `backend` and you can't tell which one is new.")
                },
                {
                  text: L("以为没建成功，再执行一次 `cargo new backend`", "Assume it failed and run `cargo new backend` again"),
                  next: "ch3-005c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 10
                  },
                  log: L("又执行了一次 cargo new", "Ran cargo new a second time"),
                  why: L("项目已经建好了。再建一次只会得到 `destination already exists`，白白浪费时间。", "The project already exists. Running it again just gives `destination already exists` and wastes time.")
                }
              ],
              effects: {
                time: 10
              }
            },
            "ch3-005a": {
              speaker: "narrator",
              text: L("`dir` 的输出很干脆：`Cargo.toml`、`src`，还有一个 `.git` 文件夹。\n你盯着它们，像第一次见到自己刚出生的孩子。", "`dir` answers cleanly: `Cargo.toml`, `src`, and a `.git` folder.\nYou stare at them like a parent seeing a newborn."),
              next: "ch3-006",
              effects: {
                time: 10
              }
            },
            "ch3-005b": {
              speaker: "narrator",
              text: L("资源管理器转了五分钟，搜出三个叫 `backend` 的文件夹：一个空的、一个是某个软件的缓存、还有一个才是你刚建的。\n你回到终端，输入 `dir`——它其实就在你眼前。", "Explorer spins for five minutes and finds three folders named `backend`: one empty, one a cache of some app, one the project you just made.\nYou go back to the terminal, type `dir` — it was right in front of you."),
              next: "ch3-006",
              effects: {
                time: 10
              }
            },
            "ch3-005c": {
              speaker: "narrator",
              text: L("终端返回：`error: destination 'backend' already exists`。\n你愣了一下，输入 `cd backend`，提示符变了。它一直都在。", "The terminal answers: `error: destination 'backend' already exists`.\nYou blink, type `cd backend`, and the prompt changes. It was there all along."),
              next: "ch3-006",
              effects: {
                time: 10
              }
            },
            "ch3-006": {
              speaker: "narrator",
              text: L("项目目录干净得让人不习惯：\n`Cargo.toml`、`src/main.rs`、`.gitignore`、`.git`。\n你打开了 `Cargo.toml`。", "The project folder is suspiciously clean:\n`Cargo.toml`, `src/main.rs`, `.gitignore`, `.git`.\nYou open `Cargo.toml`."),
              next: "ch3-007",
              effects: {
                time: 10
              }
            },
            "ch3-007": {
              speaker: "you",
              text: L("“就四行？没有 `node_modules`，也没有 `package.json` 里的三百个依赖？”", "\"Four lines? No `node_modules`, no three hundred dependencies in `package.json`?\""),
              next: "ch3-008",
              effects: {
                time: 10
              }
            },
            "ch3-008": {
              speaker: "narrator",
              text: L("`Cargo.toml` 里写着 `edition = \"2021\"`。你想——", "`Cargo.toml` says `edition = \"2021\"`. You think about —"),
              choices: [
                {
                  text: L("原样留着，先把项目跑起来", "Leave it as it is and get the project running"),
                  next: "ch3-009a",
                  correct: true,
                  effects: {
                    sanity: 2,
                    time: 10
                  },
                  log: L("保留了 edition = 2021", "Kept edition = 2021"),
                  why: L("`edition` 是语言的版本，cargo 默认给的就是最适合当前工具链的值，新手不用改它。", "`edition` is the language edition. Cargo's default fits your toolchain; a beginner shouldn't touch it.")
                },
                {
                  text: L("改成 `edition = \"nightly\"`，听起来更新", "Change it to `edition = \"nightly\"` — sounds newer"),
                  next: "ch3-009b",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 10
                  },
                  log: L("把 edition 改成了 nightly", "Set edition to nightly"),
                  why: L("`edition` 只接受 `2015`、`2018`、`2021`（新版还有 `2024`），根本没有 `nightly` 这个版本。", "`edition` only accepts `2015`, `2018`, `2021` (and `2024` on newer toolchains). There is no `nightly` edition.")
                },
                {
                  text: L("把这一行删掉，省事", "Delete the line to keep it simple"),
                  next: "ch3-009c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 10
                  },
                  log: L("删掉了 edition 这一行", "Deleted the edition line"),
                  why: L("删掉后 cargo 会回退到 2015 版规则，之后写的现代语法会报一堆莫名其妙的错。", "Without it, cargo falls back to the 2015 edition rules, and modern syntax starts throwing strange errors.")
                }
              ],
              effects: {
                time: 10
              }
            },
            "ch3-009a": {
              speaker: "narrator",
              text: L("`cargo run`。\n`   Compiling backend v0.1.0 (D:\\Rust\\backend)`\n`    Finished dev profile in 0.6s`\n`     Running target\\debug\\backend.exe`\n`Hello, world!`", "`cargo run`.\n`   Compiling backend v0.1.0 (D:\\Rust\\backend)`\n`    Finished dev profile in 0.6s`\n`     Running target\\debug\\backend.exe`\n`Hello, world!`"),
              next: "ch3-010",
              effects: {
                time: 10
              }
            },
            "ch3-009b": {
              speaker: "narrator",
              text: L("`cargo run` 立刻报错：`error: invalid value 'nightly' for 'edition'`。\n你把值改回 `2021`，再跑一次，`Hello, world!` 才出现。", "`cargo run` fails at once: `error: invalid value 'nightly' for 'edition'`.\nYou set it back to `2021` and run again. Only then does `Hello, world!` appear."),
              next: "ch3-010",
              effects: {
                time: 10
              }
            },
            "ch3-009c": {
              speaker: "narrator",
              text: L("`cargo run` 跑起来了，可 2015 版的模块和 `use` 规则把你之前抄的代码全打回了红字。\n你把 `edition = \"2021\"` 加回去，`Hello, world!` 这才出现。", "`cargo run` works, but the 2015 module and `use` rules turn all the code you copied into red text.\nYou add `edition = \"2021\"` back, and then `Hello, world!` shows up."),
              next: "ch3-010",
              effects: {
                time: 10
              }
            },
            "ch3-010": {
              speaker: "narrator",
              text: L("Hello, world! 之后，你打算写第一个真正的接口：\n接收一个名字，返回 `Hello, {name}!`。\n可参数从哪来？", "After Hello, world!, you want your first real endpoint:\ntake a name, return `Hello, {name}!`.\nBut where do the arguments come from?"),
              next: "ch3-011",
              effects: {
                time: 10
              }
            },
            "ch3-011": {
              speaker: "system",
              text: L("$ cargo run -- Alice\nHello, world!", "$ cargo run -- Alice\nHello, world!"),
              next: "ch3-012",
              effects: {
                time: 10
              }
            },
            "ch3-012": {
              speaker: "narrator",
              text: L("`--` 后面的 `Alice` 被 cargo 传给了程序，可程序根本没接住它。\n你翻开标准库文档，看到两个名字：`args()` 和 `args_os()`。", "`Alice` after `--` was passed to the program by cargo, but the program never caught it.\nYou open the standard library docs and see two names: `args()` and `args_os()`."),
              next: "ch3-013",
              effects: {
                time: 10
              }
            },
            "ch3-013": {
              speaker: "narrator",
              text: L("读取命令行参数，你决定——", "For reading command-line arguments, you decide to —"),
              choices: [
                {
                  text: L("`let args: Vec<String> = std::env::args().collect();` 再取 `args.get(1)`", "`let args: Vec<String> = std::env::args().collect();` then `args.get(1)`"),
                  next: "ch3-014a",
                  correct: true,
                  effects: {
                    sanity: 3,
                    time: 10
                  },
                  log: L("用 collect 把参数收进了 Vec", "Collected the arguments into a Vec"),
                  why: L("`std::env::args()` 返回的是迭代器，想按下标取值，得先 `collect()` 成 `Vec<String>`。", "`std::env::args()` returns an iterator. To index it, `collect()` it into a `Vec<String>` first.")
                },
                {
                  text: L("`let args = std::env::args();` 然后直接 `args[1]`", "`let args = std::env::args();` then `args[1]` directly"),
                  next: "ch3-014b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 10
                  },
                  log: L("试图给迭代器按下标取值", "Tried to index an iterator"),
                  why: L("迭代器不能用 `[]` 索引。`args()` 是惰性的，必须 `collect()`，或者用 `.nth(1)`。", "Iterators can't be indexed with `[]`. `args()` is lazy — `collect()` it, or use `.nth(1)`.")
                },
                {
                  text: L("直接 `println!(\"{:?}\", std::env::args());` 看看里面有什么", "Just `println!(\"{:?}\", std::env::args());` to see what's inside"),
                  next: "ch3-014c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 10
                  },
                  log: L("直接打印了 args()", "Printed args() directly"),
                  why: L("直接打印只会得到 `Args { inner: ... }` 这样的内部结构，看不到参数内容。", "Printing it shows an internal `Args { inner: ... }` structure, not the arguments themselves.")
                }
              ],
              effects: {
                time: 10
              }
            },
            "ch3-014a": {
              speaker: "narrator",
              text: L("`cargo run -- Alice` 输出了 `Hello, Alice!`。\n你顺手用 `args.get(1)` 处理了没传参数的情况，`Hello, stranger!`。", "`cargo run -- Alice` prints `Hello, Alice!`.\nYou use `args.get(1)` for the no-argument case too: `Hello, stranger!`."),
              next: "ch3-015",
              effects: {
                time: 10
              }
            },
            "ch3-014b": {
              speaker: "narrator",
              text: L("编译器红字：`error[E0608]: cannot index into a value of type std::env::Args`。\n你改成 `let args: Vec<String> = std::env::args().collect();`，程序这才认出了 `Alice`。", "Red text: `error[E0608]: cannot index into a value of type std::env::Args`.\nYou switch to `let args: Vec<String> = std::env::args().collect();` and the program finally recognizes `Alice`."),
              next: "ch3-015",
              effects: {
                time: 10
              }
            },
            "ch3-014c": {
              speaker: "narrator",
              text: L("屏幕上出现一行 `Args { inner: Args { inner: ... } }`。\n你叹了口气，改成 `let args: Vec<String> = std::env::args().collect();`。", "The screen shows `Args { inner: Args { inner: ... } }`.\nYou sigh and switch to `let args: Vec<String> = std::env::args().collect();`."),
              next: "ch3-015",
              effects: {
                time: 10
              }
            },
            "ch3-015": {
              speaker: "narrator",
              text: L("参数读到了。你又想把问候语抽成一个函数，方便以后给别的接口用。", "Arguments work. Now you want to pull the greeting into a function, so other endpoints can reuse it."),
              next: "ch3-016",
              effects: {
                time: 10
              }
            },
            "ch3-016": {
              speaker: "you",
              text: L("“函数签名怎么写来着？`fn greet(name)`……？”", "\"How do I write the signature again? `fn greet(name)`...?\""),
              next: "ch3-017",
              effects: {
                time: 10
              }
            },
            "ch3-017": {
              speaker: "narrator",
              text: L("给函数写上签名，你写——", "You write the function signature as —"),
              choices: [
                {
                  text: L("`fn greet(name: &str) -> String`", "`fn greet(name: &str) -> String`"),
                  next: "ch3-018a",
                  correct: true,
                  effects: {
                    sanity: 3,
                    time: 10
                  },
                  log: L("写了 fn greet(name: &str) -> String", "Wrote fn greet(name: &str) -> String"),
                  why: L("Rust 要求每个参数都写类型；借用 `&str` 不用交出所有权，返回 `String` 也最省心。", "Rust wants a type on every parameter. Borrowing `&str` keeps ownership, and returning `String` is the easy path.")
                },
                {
                  text: L("`fn greet(name: String) -> &str`", "`fn greet(name: String) -> &str`"),
                  next: "ch3-018b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 10
                  },
                  log: L("写了返回引用的签名", "Wrote a signature returning a reference"),
                  why: L("返回引用却没有生命周期标注，编译器会报 `missing lifetime specifier`：它不知道返回值跟谁活得一样久。", "Returning a reference without a lifetime triggers `missing lifetime specifier`: the compiler can't tell what the return value borrows from.")
                },
                {
                  text: L("`fn greet(name)`，类型让编译器自己猜", "`fn greet(name)` and let the compiler guess the type"),
                  next: "ch3-018c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 10
                  },
                  log: L("省略了参数类型", "Omitted the parameter type"),
                  why: L("Rust 不会推断函数参数的类型，这是故意的：函数签名必须写清楚。", "Rust deliberately does not infer function parameter types. Signatures must be explicit.")
                }
              ],
              effects: {
                time: 10
              }
            },
            "ch3-018a": {
              speaker: "narrator",
              text: L("`fn greet(name: &str) -> String { format!(\"Hello, {name}!\") }`。\n调用处传 `&args[1]`，一次编译通过。你有点不习惯这种顺利。", "`fn greet(name: &str) -> String { format!(\"Hello, {name}!\") }`.\nThe call site passes `&args[1]`, and it compiles first try. You're not used to things going smoothly."),
              next: "ch3-019",
              effects: {
                time: 10
              }
            },
            "ch3-018b": {
              speaker: "narrator",
              text: L("编译器：`error[E0106]: missing lifetime specifier`，还贴心地给了一段建议。\n你照着提示改成 `fn greet(name: &str) -> String`，编译通过。", "The compiler: `error[E0106]: missing lifetime specifier`, with a helpful suggestion attached.\nYou follow it and change the signature to `fn greet(name: &str) -> String`. It compiles."),
              next: "ch3-019",
              effects: {
                time: 10
              }
            },
            "ch3-018c": {
              speaker: "narrator",
              text: L("编译器：`error: expected type, found name`。\n你补上 `name: &str`，又发现返回值也得写 `-> String`，这才编译通过。", "The compiler: `error: expected type, found name`.\nYou add `name: &str`, then realize the return type needs `-> String` too. Now it compiles."),
              next: "ch3-019",
              effects: {
                time: 10
              }
            },
            "ch3-019": {
              speaker: "narrator",
              text: L("项目能跑了。你顺手敲了一下 `git status`，想看看自己都写了些什么。\n输出很干净：只有 `Cargo.toml`、`src/main.rs`、`.gitignore`。\n你打开 `.gitignore`，第一行写着 `/target`。", "The project runs. You type `git status` to see what you've written.\nThe output is clean: only `Cargo.toml`, `src/main.rs`, `.gitignore`.\nYou open `.gitignore`; the first line says `/target`."),
              next: "ch3-020",
              effects: {
                time: 10
              }
            },
            "ch3-020": {
              speaker: "narrator",
              text: L("你关掉终端，打开旧后端那份三千行的 `index.php`。\n“从今天起，你归 Rust 管了。”", "You close the terminal and open the three-thousand-line `index.php` of your old backend.\n\"As of today, you belong to Rust.\""),
              next: "ch3-end",
              effects: {
                time: 10
              }
            },
            "ch3-end": {
              type: "chapterEnd",
              effects: {
                time: 10
              }
            }
          }
        },
    /* ============================================================
     * CHAPTER 4 — VS Code's 32 Extensions  (260 min)
     * ============================================================ */
    {
          id: "ch4",
          number: "04",
          title: L("VS Code 的 32 个扩展", "VS Code's 32 Extensions"),
          tagline: L("工欲善其事，必先装插件。装多少个？看命。", "Before good work, install plugins. How many? That's fate."),
          goal: L("把编辑器配好：补全、格式化、模块声明，一个都不能少。", "Set up the editor: completion, formatting, module declarations — none may be missing."),
          status: "ready",
          minutes: 260,
          start: "ch4-001",
          complete: {
            title: L("编辑器终于不红了。", "The editor finally stopped being red."),
            text: L("`rust-analyzer` 在工作，`rustfmt` 在工作，`handlers.rs` 也能被 `main.rs` 看见。\n是时候往 Rust 里抄第一段旧代码了。", "`rust-analyzer` works, `rustfmt` works, and `main.rs` can finally see `handlers.rs`.\nTime to copy the first chunk of legacy code into Rust.")
          },
          nodes: {
            "ch4-001": {
              speaker: "narrator",
              text: L("你装好 VS Code，用“打开文件夹”打开了 `backend`。\n`main.rs` 里的代码全是灰的：没有高亮，没有补全，`fn` 和 `let` 看起来和注释没什么区别。", "You install VS Code and open the `backend` folder with \"Open Folder\".\nEvery line in `main.rs` is grey: no highlighting, no completion. `fn` and `let` look like comments."),
              next: "ch4-002",
              effects: {
                time: 10
              }
            },
            "ch4-002": {
              speaker: "you",
              text: L("“先装个 Rust 插件吧。”", "\"Let's install a Rust extension first.\""),
              next: "ch4-003",
              effects: {
                time: 10
              }
            },
            "ch4-003": {
              speaker: "narrator",
              text: L("扩展商店里搜 `rust`，出来 400 多个结果。\n排第一的叫 `Rust Helper Pro`，图标是一团火焰，下载量 120 万；第三个叫 `rust-analyzer`，发布者是 `rust-lang`。", "Searching `rust` in the marketplace returns 400+ results.\nNumber one is `Rust Helper Pro`, a flame icon, 1.2M downloads. Third is `rust-analyzer`, published by `rust-lang`."),
              next: "ch4-004",
              effects: {
                time: 10
              }
            },
            "ch4-004": {
              speaker: "narrator",
              text: L("装哪个？", "Which one do you install?"),
              choices: [
                {
                  text: L("装 `rust-analyzer`（发布者 `rust-lang`）", "Install `rust-analyzer` (publisher `rust-lang`)"),
                  next: "ch4-005a",
                  correct: true,
                  effects: {
                    sanity: 3,
                    time: 10
                  },
                  log: L("装了官方 rust-analyzer", "Installed the official rust-analyzer"),
                  why: L("认准发布者 `rust-lang`。`rust-analyzer` 是官方语言服务器，补全、跳转、报错都靠它。", "Check the publisher: `rust-lang`. `rust-analyzer` is the official language server behind completion, go-to-definition and diagnostics.")
                },
                {
                  text: L("装下载量最高的 `Rust Helper Pro`", "Install the most-downloaded `Rust Helper Pro`"),
                  next: "ch4-005b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 10
                  },
                  log: L("装了 Rust Helper Pro", "Installed Rust Helper Pro"),
                  why: L("下载量不等于官方。这个扩展还要你再装 3 个依赖扩展，装完会和真正的语言服务器抢补全。", "Downloads don't mean official. This one asks for 3 more extensions and then fights the real language server over completion.")
                },
                {
                  text: L("装那个名字里带 `Rust (deprecated)` 的", "Install the one named `Rust (deprecated)`"),
                  next: "ch4-005c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 10
                  },
                  log: L("装了已弃用的 Rust 扩展", "Installed the deprecated Rust extension"),
                  why: L("名字里带 deprecated 就是“已弃用”。它早就不维护了，新版 rustc 的报错它根本读不懂。", "`deprecated` means exactly that. It's unmaintained and can't parse modern rustc diagnostics.")
                }
              ],
              effects: {
                time: 10
              }
            },
            "ch4-005a": {
              speaker: "narrator",
              text: L("装完，状态栏右下角出现 `rust-analyzer` 的小图标，转了两圈，变成绿色。\n打开 `main.rs`：`fn` 变成蓝色，`String` 变成橙色，`Vec` 下面有了一条细细的波浪线。", "After install, a small `rust-analyzer` icon spins in the status bar and turns green.\nYou open `main.rs`: `fn` is blue, `String` is orange, and `Vec` has a thin underline."),
              next: "ch4-006",
              effects: {
                time: 10
              }
            },
            "ch4-005b": {
              speaker: "narrator",
              text: L("装完 `Rust Helper Pro`，它弹窗让你再装 `Rust Helper Core`、`Rust Helper Snippets`、`Rust Helper AI Chat`。\n装到第三个，编辑器开始同时弹出两种补全，互相打架。\n你卸载了它们，回到商店，装了 `rust-analyzer`。", "After `Rust Helper Pro`, it asks for `Rust Helper Core`, `Rust Helper Snippets` and `Rust Helper AI Chat`.\nBy the third one, two completion popups fight each other.\nYou uninstall them all and install `rust-analyzer`."),
              next: "ch4-006",
              effects: {
                time: 10
              }
            },
            "ch4-005c": {
              speaker: "narrator",
              text: L("装完那个已弃用的扩展，打开文件，它给你标了 17 个红色错误，全是它自己看错了。\n你卸载它，重新装了 `rust-analyzer`。", "The deprecated extension marks 17 red errors the moment you open the file — all of them wrong.\nYou uninstall it and install `rust-analyzer`."),
              next: "ch4-006",
              effects: {
                time: 10
              }
            },
            "ch4-006": {
              speaker: "narrator",
              text: L("编辑器安静下来。你刚想写代码，右下角弹出一条通知：\n`Downloading rust-analyzer server... 0%`", "The editor settles down. You're about to write code when a notification pops up:\n`Downloading rust-analyzer server... 0%`"),
              next: "ch4-007",
              effects: {
                time: 10
              }
            },
            "ch4-007": {
              speaker: "you",
              text: L("“……0% 已经停了十分钟了。”", "\"...0% for ten minutes now.\""),
              next: "ch4-008",
              effects: {
                time: 10
              }
            },
            "ch4-008": {
              speaker: "narrator",
              text: L("卡在 0%，你决定——", "Stuck at 0%, you decide to —"),
              choices: [
                {
                  text: L("打开“输出”面板，看它到底在连哪个地址", "Open the Output panel to see what it's connecting to"),
                  next: "ch4-009a",
                  correct: true,
                  effects: {
                    sanity: 3,
                    time: 10
                  },
                  log: L("打开输出面板，查清了下载卡在哪", "Opened Output and found where the download stalled"),
                  why: L("语言服务器本体要从 GitHub 下载，公司网络或代理最容易卡在这里。先看日志里它连的是哪个地址。", "The server binary downloads from GitHub, which is exactly where networks and proxies stall. Read the log to see the address.")
                },
                {
                  text: L("反复点“重试”二十次", "Click Retry twenty times"),
                  next: "ch4-009b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 10
                  },
                  log: L("重试了二十次", "Clicked Retry twenty times"),
                  why: L("同一个地址重试二十次还是同一个结果。卡住的是下载链路，不是运气。", "Same address, same result, twenty times. The download path is stuck; luck isn't the problem.")
                },
                {
                  text: L("卸载 VS Code，重新安装", "Uninstall VS Code and reinstall it"),
                  next: "ch4-009c",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 10
                  },
                  log: L("重装了 VS Code", "Reinstalled VS Code"),
                  why: L("扩展和设置都在用户目录里，重装 VS Code 一个字节都不会变，只是多花十分钟。", "Extensions and settings live in your user folder. Reinstalling VS Code changes nothing and costs ten minutes.")
                }
              ],
              effects: {
                time: 10
              }
            },
            "ch4-009a": {
              speaker: "narrator",
              text: L("“输出”面板里写着它正在连 `github.com`，超时了。\n你在设置里配好代理，执行 `Developer: Reload Window`。进度条开始动了。两分钟后：`rust-analyzer is ready`。", "The Output panel says it's connecting to `github.com` and timing out.\nYou set the proxy in settings and run `Developer: Reload Window`. The bar starts moving. Two minutes later: `rust-analyzer is ready`."),
              next: "ch4-010",
              effects: {
                time: 10
              }
            },
            "ch4-009b": {
              speaker: "narrator",
              text: L("点到第十一次，通知栏终于换了一句话：`Download failed: timeout`。\n你这才打开“输出”面板，发现它一直在连 `github.com`。配好代理后，进度条终于动了。", "On the eleventh click the notification finally changes: `Download failed: timeout`.\nOnly then do you open Output and see it has been calling `github.com` all along. With the proxy set, the bar moves."),
              next: "ch4-010",
              effects: {
                time: 10
              }
            },
            "ch4-009c": {
              speaker: "narrator",
              text: L("重装完 VS Code，扩展还在，通知栏里依然是 `0%`。\n你打开“输出”面板，看到它一直在连 `github.com`，超时了。设好代理后，进度条终于动了。", "After the reinstall the extensions are still there and the notification still says `0%`.\nYou open Output, see the `github.com` timeouts, set the proxy, and the bar finally moves."),
              next: "ch4-010",
              effects: {
                time: 10
              }
            },
            "ch4-010": {
              speaker: "narrator",
              text: L("补全能用了。你写下第一行 `let mut v = Vec::new();`，刚敲到 `v.`，补全列表弹了出来。", "Completion works. You write `let mut v = Vec::new();`, type `v.`, and the suggestion list appears."),
              next: "ch4-011",
              effects: {
                time: 10
              }
            },
            "ch4-011": {
              speaker: "system",
              text: L("push  pop  len  iter  sort  drain  extend  capacity  clear  ... 18 more", "push  pop  len  iter  sort  drain  extend  capacity  clear  ... 18 more"),
              next: "ch4-012",
              effects: {
                time: 10
              }
            },
            "ch4-012": {
              speaker: "narrator",
              text: L("你满意地按下 `Ctrl+S`。文件保存了，但缩进是空格和 Tab 混着来的，`match` 的分支歪成了一道楼梯。", "You hit `Ctrl+S` with satisfaction. The file saves, but the indentation mixes spaces and tabs and the `match` arms lean like a staircase."),
              next: "ch4-013",
              effects: {
                time: 10
              }
            },
            "ch4-013": {
              speaker: "narrator",
              text: L("怎么让它自动对齐？", "How do you make it line up automatically?"),
              choices: [
                {
                  text: L("在设置里打开 `Editor: Format On Save`，确认格式化工具是 `rustfmt`", "Turn on `Editor: Format On Save` and confirm the formatter is `rustfmt`"),
                  next: "ch4-014a",
                  correct: true,
                  effects: {
                    sanity: 3,
                    time: 10
                  },
                  log: L("打开了保存时格式化", "Turned on Format On Save"),
                  why: L("`rustfmt` 是 Rust 官方的格式化工具。打开 Format On Save，每次保存都会按官方风格排好。", "`rustfmt` is Rust's official formatter. With Format On Save, every save reflows the file to the official style.")
                },
                {
                  text: L("手动把 200 行代码一行行对齐", "Align all 200 lines by hand"),
                  next: "ch4-014b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 10
                  },
                  log: L("手动对齐了 200 行", "Aligned 200 lines by hand"),
                  why: L("对齐一次，改一行又乱了。这种事交给工具，不要交给耐心。", "You align it once, change one line, and it's crooked again. Give this to a tool, not to patience.")
                },
                {
                  text: L("关掉缩进提示，眼不见为净", "Turn off indent guides and ignore it"),
                  next: "ch4-014c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 10
                  },
                  log: L("关掉了缩进提示", "Turned off indent guides"),
                  why: L("关掉提示不会让代码变整齐，只会让下一个人（通常是你自己）读得更痛苦。", "Hiding the guides doesn't tidy the code; it just makes it harder for the next reader — usually you.")
                }
              ],
              effects: {
                time: 10
              }
            },
            "ch4-014a": {
              speaker: "narrator",
              text: L("保存。文件自己排好了：`use` 分了组，缩进统一成 4 个空格，`match` 的分支整整齐齐。\n状态栏闪过一行小字：`rustfmt`。", "Save. The file formats itself: `use` lines grouped, indentation unified to 4 spaces, `match` arms straight.\nThe status bar flashes a tiny `rustfmt`."),
              next: "ch4-015",
              effects: {
                time: 10
              }
            },
            "ch4-014b": {
              speaker: "narrator",
              text: L("你对齐了 200 行。第二天加了一个 `if`，整个函数又歪了。\n你叹了口气，打开设置，勾上了 `Editor: Format On Save`。", "You align 200 lines. The next day you add one `if` and the whole function leans over again.\nYou sigh, open settings and tick `Editor: Format On Save`."),
              next: "ch4-015",
              effects: {
                time: 10
              }
            },
            "ch4-014c": {
              speaker: "narrator",
              text: L("关掉提示后，代码看起来“顺眼”了，直到你发现三层缩进里有两层是错的。\n你默默打开了 `Editor: Format On Save`。", "With the guides off it looks \"fine\" — until you notice two of the three indent levels are wrong.\nYou quietly turn on `Editor: Format On Save`."),
              next: "ch4-015",
              effects: {
                time: 10
              }
            },
            "ch4-015": {
              speaker: "narrator",
              text: L("一切就绪。你新建了第二个文件 `src/handlers.rs`，准备把路由处理函数从 `main.rs` 搬过去。", "All set. You create `src/handlers.rs` and start moving the route handlers out of `main.rs`."),
              next: "ch4-016",
              effects: {
                time: 10
              }
            },
            "ch4-016": {
              speaker: "you",
              text: L("“`main.rs` 里怎么引用它来着？”", "\"How do I reference it from `main.rs` again?\""),
              next: "ch4-017",
              effects: {
                time: 10
              }
            },
            "ch4-017": {
              speaker: "narrator",
              text: L("在 `main.rs` 里用 `handlers` 模块，你决定——", "To use the `handlers` module from `main.rs`, you decide to —"),
              choices: [
                {
                  text: L("在 `main.rs` 顶部加 `mod handlers;`，用 `handlers::xxx` 调用", "Add `mod handlers;` at the top of `main.rs` and call `handlers::xxx`"),
                  next: "ch4-018a",
                  correct: true,
                  effects: {
                    sanity: 3,
                    time: 10
                  },
                  log: L("用 mod 声明了子模块", "Declared the submodule with mod"),
                  why: L("Rust 不会自动扫描文件。`mod handlers;` 是告诉编译器“去读同目录下的 handlers.rs”，文件名和模块名必须对得上。", "Rust doesn't scan files automatically. `mod handlers;` tells the compiler to read `handlers.rs` next to it, and the names must match.")
                },
                {
                  text: L("直接写 `use handlers::*;`，不加 `mod`", "Just write `use handlers::*;` without `mod`"),
                  next: "ch4-018b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 10
                  },
                  log: L("直接 use 了没有声明的模块", "Used a module that was never declared"),
                  why: L("没 `mod` 声明，编译器根本不知道这个文件存在，只会报 `unresolved import`。", "Without `mod`, the compiler doesn't know the file exists and reports `unresolved import`.")
                },
                {
                  text: L("把 `handlers.rs` 挪进 `src/mod/`，再写 `mod handlers;`", "Move `handlers.rs` into `src/mod/` and write `mod handlers;`"),
                  next: "ch4-018c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 10
                  },
                  log: L("把模块文件挪进了 src/mod", "Moved the module file into src/mod"),
                  why: L("`src/mod/handlers.rs` 不是模块路径；`mod.rs` 才是旧式写法。新手直接 `src/handlers.rs` 就对了。", "`src/mod/handlers.rs` isn't a module path; `mod.rs` is the old style. For a beginner, `src/handlers.rs` is right.")
                }
              ],
              effects: {
                time: 10
              }
            },
            "ch4-018a": {
              speaker: "narrator",
              text: L("`mod handlers;` 一敲，状态栏闪了一下 `indexing...`。两秒后，`handlers::` 后面的补全出来了。", "You type `mod handlers;` and the status bar flashes `indexing...`. Two seconds later, completion appears after `handlers::`."),
              next: "ch4-019",
              effects: {
                time: 10
              }
            },
            "ch4-018b": {
              speaker: "narrator",
              text: L("编译器：`error[E0432]: unresolved import handlers`。\n你在上面补了一行 `mod handlers;`，红波浪线消失了。", "The compiler: `error[E0432]: unresolved import handlers`.\nYou add a line `mod handlers;` above it and the red squiggle disappears."),
              next: "ch4-019",
              effects: {
                time: 10
              }
            },
            "ch4-018c": {
              speaker: "narrator",
              text: L("编译器：`file not found for module handlers`。\n你把它挪回 `src/handlers.rs`，改回 `mod handlers;`，一切正常。", "The compiler: `file not found for module handlers`.\nYou move it back to `src/handlers.rs`, restore `mod handlers;`, and everything works."),
              next: "ch4-019",
              effects: {
                time: 10
              }
            },
            "ch4-019": {
              speaker: "narrator",
              text: L("编辑器配好了，模块也分好了。\n你打开旧后端的 `api.php`，开始一行一行往 Rust 里抄——\n第一段就是一个“遍历用户列表时，顺手往列表里加个人”的函数。", "The editor is configured and the modules are split.\nYou open the old `api.php` and start copying line by line into Rust —\nfirst up is a function that walks the user list and adds a user to it while walking."),
              next: "ch4-020",
              effects: {
                time: 10
              }
            },
            "ch4-020": {
              speaker: "you",
              text: L("“这个……Rust 应该能直接抄吧？”", "\"This... should copy over to Rust directly, right?\""),
              next: "ch4-021",
              effects: {
                time: 10
              }
            },
            "ch4-021": {
              speaker: "narrator",
              text: L("“能抄。”编译器在屏幕另一边回答，“只是它有个朋友想跟你聊聊。”", "\"It can.\" The compiler answers from the other side of the screen. \"But it has a friend who wants a word with you.\""),
              next: "ch4-end",
              effects: {
                time: 10
              }
            },
            "ch4-end": {
              type: "chapterEnd",
              effects: {
                time: 10
              }
            }
          }
        },
    /* ============================================================
     * CHAPTER 5 — Borrow Checker  (880 min)
     * ============================================================ */
    {
          id: "ch5",
          number: "05",
          title: L("Borrow Checker", "Borrow Checker"),
          tagline: L("编译器不是不让你过，它只是想让你把话说清楚。", "The compiler isn't stopping you. It just wants you to say what you mean."),
          goal: L("读懂借用检查器的每一条报错，把旧后端的逻辑搬进 Rust。", "Read every borrow-checker error and port the old backend's logic into Rust."),
          status: "ready",
          minutes: 880,
          start: "ch5-001",
          complete: {
            title: L("编译通过。你第一次觉得红字有点道理。", "It compiles. For once, the red text makes sense."),
            text: L("所有权、借用、生命周期，你在一天里被它们轮流教育了一遍。\n下一站：`Cargo.toml` 里的第一个依赖。", "Ownership, borrowing, lifetimes — each took a turn teaching you today.\nNext stop: the first dependency in `Cargo.toml`.")
          },
          nodes: {
            "ch5-001": {
              speaker: "narrator",
              text: L("你把那段“边遍历边修改”的逻辑抄了过来：\n`let mut users = vec![\"alice\", \"bob\"];`\n`for u in &users { users.push(\"carol\"); }`", "You copy the \"modify while iterating\" logic over:\n`let mut users = vec![\"alice\", \"bob\"];`\n`for u in &users { users.push(\"carol\"); }`"),
              next: "ch5-002",
              effects: {
                time: 40
              }
            },
            "ch5-002": {
              speaker: "system",
              text: L("error[E0502]: cannot borrow `users` as mutable because it is also borrowed as immutable\n  |\n  | for u in &users {\n  |          ------ immutable borrow occurs here\n  |     users.push(\"carol\");\n  |     ^^^^^^^^^^^^^^^^^^^ mutable borrow occurs here", "error[E0502]: cannot borrow `users` as mutable because it is also borrowed as immutable\n  |\n  | for u in &users {\n  |          ------ immutable borrow occurs here\n  |     users.push(\"carol\");\n  |     ^^^^^^^^^^^^^^^^^^^ mutable borrow occurs here"),
              next: "ch5-003",
              effects: {
                time: 40
              }
            },
            "ch5-003": {
              speaker: "you",
              text: L("“我就想往列表里加个人，它至于吗？”", "\"I just want to add one user. Is that really too much to ask?\""),
              next: "ch5-004",
              effects: {
                time: 40
              }
            },
            "ch5-004": {
              speaker: "narrator",
              text: L("为什么不能边遍历边 `push`？你决定——", "Why can't you `push` while iterating? You decide to —"),
              choices: [
                {
                  text: L("先记下长度，用下标循环 `for i in 0..len { ... }`", "Record the length and loop by index `for i in 0..len { ... }`"),
                  next: "ch5-005a",
                  correct: true,
                  effects: {
                    sanity: 4,
                    time: 40
                  },
                  log: L("改成下标循环", "Switched to an index loop"),
                  why: L("`for u in &users` 在整个循环期间借用了 `users`（不可变），循环里再 `push` 需要可变借用，两者不能同时存在。下标循环不持有借用。", "`for u in &users` holds an immutable borrow for the whole loop; `push` needs a mutable one, and they can't coexist. An index loop holds no borrow.")
                },
                {
                  text: L("给 `users` 加上 `mut` 就行了", "Just add `mut` to `users`"),
                  next: "ch5-005b",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 40
                  },
                  log: L("又给 users 加了一次 mut", "Added mut to users again"),
                  why: L("`users` 已经是 `let mut` 了。报错不是因为它不够可变，而是因为遍历期间它已经被借走了。", "`users` is already `let mut`. The error isn't about mutability — it's that the loop has borrowed it.")
                },
                {
                  text: L("用 `unsafe { ... }` 把 `push` 包起来", "Wrap the `push` in `unsafe { ... }`"),
                  next: "ch5-005c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 40
                  },
                  log: L("试图用 unsafe 绕过借用检查", "Tried to bypass the borrow checker with unsafe"),
                  why: L("`unsafe` 不会关闭借用检查器，它只放开少数底层操作。这段代码照样编译不过。", "`unsafe` doesn't switch off the borrow checker; it only unlocks a few low-level operations. This still won't compile.")
                }
              ],
              effects: {
                time: 40
              }
            },
            "ch5-005a": {
              speaker: "narrator",
              text: L("编译通过。但输出里出现了两个 `carol`，你又花十分钟才想明白：`len` 是在循环外面算的。\n至少它按你说的做了。", "It compiles. But `carol` shows up twice, and it takes you ten minutes to see why: `len` was computed outside the loop.\nAt least it did exactly what you said."),
              next: "ch5-006",
              effects: {
                time: 40
              }
            },
            "ch5-005b": {
              speaker: "narrator",
              text: L("你把 `let users` 改成 `let mut users`，编译器：`users` 已经是可变的了。报错一字没变。\n你回到报错下方的 `help:`，发现它建议的是“换个遍历方式”。", "You change `let users` to `let mut users`. The compiler points out it already is mutable, and the error is word for word the same.\nYou finally read the `help:` below and see it suggests a different way to iterate."),
              next: "ch5-006",
              effects: {
                time: 40
              }
            },
            "ch5-005c": {
              speaker: "narrator",
              text: L("编译器仍然报 `E0502`，还多了一句：`borrow checker runs even in unsafe code`。\n你删掉 `unsafe`，老老实实去看提示。", "The compiler still reports `E0502`, plus a line: `borrow checker runs even in unsafe code`.\nYou delete `unsafe` and read the help properly."),
              next: "ch5-006",
              effects: {
                time: 40
              }
            },
            "ch5-006": {
              speaker: "narrator",
              text: L("接着你要写一个“挑出更长的名字”的函数：\n`fn pick(a: &str, b: &str) -> &str { if a.len() > b.len() { a } else { b } }`\n编译器要你给它标生命周期。", "Next you write a function that picks the longer name:\n`fn pick(a: &str, b: &str) -> &str { if a.len() > b.len() { a } else { b } }`\nThe compiler asks you to annotate lifetimes."),
              next: "ch5-007",
              effects: {
                time: 40
              }
            },
            "ch5-007": {
              speaker: "narrator",
              text: L("给 `pick` 写生命周期，你写——", "For `pick`'s lifetimes, you write —"),
              choices: [
                {
                  text: L("`fn pick<'a>(a: &'a str, b: &'a str) -> &'a str`", "`fn pick<'a>(a: &'a str, b: &'a str) -> &'a str`"),
                  next: "ch5-008a",
                  correct: true,
                  effects: {
                    sanity: 4,
                    time: 40
                  },
                  log: L("用 'a 标出了生命周期", "Annotated the lifetimes with 'a"),
                  why: L("两个入参都是引用、又返回引用时，编译器无法判断返回值跟谁同寿，必须用 `<'a>` 明确标出来。", "With two reference inputs and a reference output, the compiler can't tell whose lifetime the output has. `<'a>` says it explicitly.")
                },
                {
                  text: L("把返回值改成 `String`，`a.to_string()` 糊弄过去", "Return `String` instead, with `a.to_string()`"),
                  next: "ch5-008b",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 40
                  },
                  log: L("把返回值改成 String", "Changed the return type to String"),
                  why: L("改成 `String` 确实能编译，但每个调用点都会多一次分配和拷贝；你只是借用已有数据，没必要交出所有权。", "Returning `String` compiles, but every call allocates and copies. You're only borrowing existing data; you don't need to give up ownership.")
                },
                {
                  text: L("给返回值加上 `'static`，让它活得最久", "Slap `'static` on the return type so it lives longest"),
                  next: "ch5-008c",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 40
                  },
                  log: L("给返回值标了 'static", "Marked the return value as 'static"),
                  why: L("`'static` 意味着引用要活到程序结束。`a` 和 `b` 都是调用方借来的，编译器不会允许你把它标成 `'static`。", "`'static` means the reference lives for the whole program. `a` and `b` are borrowed from the caller; the compiler won't let you call them `'static`.")
                }
              ],
              effects: {
                time: 40
              }
            },
            "ch5-008a": {
              speaker: "narrator",
              text: L("生命周期标上，编译通过。\n你忽然觉得 `<'a>` 没那么神秘——它只是告诉编译器：“返回的东西，和输入活得一样久。”", "The lifetimes are annotated and it compiles.\nSuddenly `<'a>` isn't mysterious — it just tells the compiler: the return value lives as long as the input."),
              next: "ch5-009",
              effects: {
                time: 40
              }
            },
            "ch5-008b": {
              speaker: "narrator",
              text: L("编译通过了。但 `clippy` 在屏幕上说了一句：\n`you're allocating a String just to return a slice of it`。\n你把它改回带 `'a` 的版本。", "It compiles. But `clippy` has a remark:\n`you're allocating a String just to return a slice of it`.\nYou switch back to the `'a` version."),
              next: "ch5-009",
              effects: {
                time: 40
              }
            },
            "ch5-008c": {
              speaker: "narrator",
              text: L("编译器：`lifetime may not live long enough`。\n你只好老老实实写 `<'a>`，让返回值和输入绑在一起。", "The compiler: `lifetime may not live long enough`.\nYou write `<'a>` properly and tie the return value to the inputs."),
              next: "ch5-009",
              effects: {
                time: 40
              }
            },
            "ch5-009": {
              speaker: "narrator",
              text: L("下一个：一个存着用户的 `Store` 结构体。\n`let f = store.first(); store.users.push(\"dave\".into()); println!(\"{f}\");`\n又是 `E0502`，这次是 `first()` 和 `push` 撞在了一起。", "Next: a `Store` struct holding users.\n`let f = store.first(); store.users.push(\"dave\".into()); println!(\"{f}\");`\n`E0502` again — this time `first()` and `push` collide."),
              next: "ch5-010",
              effects: {
                time: 40
              }
            },
            "ch5-010": {
              speaker: "narrator",
              text: L("又报 `E0502` 了，这次你决定——", "`E0502` again. This time you decide to —"),
              choices: [
                {
                  text: L("先把 `f` 打印完，再 `push`", "Print `f` first, then `push`"),
                  next: "ch5-011a",
                  correct: true,
                  effects: {
                    sanity: 4,
                    time: 40
                  },
                  log: L("把 println 挪到了 push 前面", "Moved println before push"),
                  why: L("`f` 是指向 `store.users` 内部的不可变借用。只要它还活着，就不能可变地动 `store`。缩短借用的寿命就行。", "`f` is an immutable borrow into `store.users`. While it lives, `store` can't be touched mutably. Just shorten the borrow.")
                },
                {
                  text: L("给 `first` 加上 `&mut self`，“可变就能改”", "Give `first` a `&mut self` — mutable means it can change"),
                  next: "ch5-011b",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 40
                  },
                  log: L("把 first 改成了 &mut self", "Changed first to &mut self"),
                  why: L("把 `&self` 改成 `&mut self` 不会解决冲突：一个可变借用也不能和其他借用并存，冲突反而更早发生。", "Changing `&self` to `&mut self` doesn't fix it: one mutable borrow still can't coexist with another. The conflict comes earlier.")
                },
                {
                  text: L("用 `std::mem::transmute` 把 `f` 变出来", "Use `std::mem::transmute` to conjure `f`"),
                  next: "ch5-011c",
                  correct: false,
                  effects: {
                    sanity: -8,
                    time: 40
                  },
                  log: L("想用 transmute 绕过借用检查", "Tried transmute to bypass the borrow checker"),
                  why: L("`transmute` 会把借用关系从编译器眼前藏起来，悬垂引用就是这么来的。这是 UB，不是解法。", "`transmute` hides the borrow relationship from the compiler, which is exactly how dangling references happen. That's UB, not a fix.")
                }
              ],
              effects: {
                time: 40
              }
            },
            "ch5-011a": {
              speaker: "narrator",
              text: L("你把 `println!` 挪到 `push` 前面，编译通过。\n你记住了第一句 Rust 格言：**借用越短越好**。", "You move `println!` above `push` and it compiles.\nYou remember your first Rust proverb: **keep borrows short**."),
              next: "ch5-012",
              effects: {
                time: 40
              }
            },
            "ch5-011b": {
              speaker: "narrator",
              text: L("编译器：`cannot borrow store.users as mutable more than once at a time`，而且现在 `first()` 连调用都要 `let mut store`。\n你把它改回 `&self`，改成先打印再 `push`。", "The compiler: `cannot borrow store.users as mutable more than once at a time` — and now calling `first()` needs `let mut store`.\nYou put `&self` back and print before `push`."),
              next: "ch5-012",
              effects: {
                time: 40
              }
            },
            "ch5-011c": {
              speaker: "narrator",
              text: L("屏幕跑出一串乱码，程序在 `push` 之后直接崩了——正是悬垂引用。\n你删掉 `transmute`，改成先打印再 `push`。", "The screen fills with garbage and the program crashes right after `push` — a dangling reference.\nYou delete `transmute` and print before `push`."),
              next: "ch5-012",
              effects: {
                time: 40
              }
            },
            "ch5-012": {
              speaker: "narrator",
              text: L("最后一个：你想把第一个用户的名字也传进 `add_user(&mut users, &users[0])`。\n编译器连标了两个 `mut`，还是不放行。", "Last one: you want to pass the first user's name into `add_user(&mut users, &users[0])`.\nThe compiler flags both borrows and still says no."),
              next: "ch5-013",
              effects: {
                time: 40
              }
            },
            "ch5-013": {
              speaker: "narrator",
              text: L("`&mut users` 和 `&users[0]` 撞车，你决定——", "`&mut users` and `&users[0]` collide. You decide to —"),
              choices: [
                {
                  text: L("先把名字 `clone()` 成独立变量，再调用", "`clone()` the name into its own variable, then call"),
                  next: "ch5-014a",
                  correct: true,
                  effects: {
                    sanity: 4,
                    time: 40
                  },
                  log: L("先 clone 了名字再调用", "Cloned the name before calling"),
                  why: L("`&mut users` 和 `&users[0]` 是两个同时存在的借用，一个可变一个不可变，不能重叠。先复制一份名字，借用就分开了。", "`&mut users` and `&users[0]` overlap: one mutable, one immutable, and that's not allowed. Clone the name first and the borrows separate.")
                },
                {
                  text: L("写成 `add_user(&mut users, &mut users[0])`", "Write `add_user(&mut users, &mut users[0])`"),
                  next: "ch5-014b",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 40
                  },
                  log: L("两个可变借用撞在一起", "Made two mutable borrows collide"),
                  why: L("两个可变借用同时指向同一个 `Vec`，借用检查器无法保证两边不会同时改写同一块内存。", "Two mutable borrows into the same `Vec` would let both sides write the same memory; the borrow checker can't allow that.")
                },
                {
                  text: L("把函数参数改成 `users: Vec<String>`，每次传整个数组", "Take `users: Vec<String>` by value and pass the whole list"),
                  next: "ch5-014c",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 40
                  },
                  log: L("按值传了整个 Vec", "Passed the whole Vec by value"),
                  why: L("按值传会把整个 `Vec` 的所有权交出去，函数返回前你原来的变量就不能用了；每次调用还都要搬一遍整个列表。", "By value gives up ownership of the whole `Vec`; your variable is unusable until the function returns, and every call moves the entire list.")
                }
              ],
              effects: {
                time: 40
              }
            },
            "ch5-014a": {
              speaker: "narrator",
              text: L("复制一份名字，调用通过。\n你有点明白了：借用检查器不是不让你做事，它只是要求你把话说清楚。", "You clone the name and the call compiles.\nYou start to get it: the borrow checker isn't forbidding the work, it just wants you to be clear about it."),
              next: "ch5-015",
              effects: {
                time: 40
              }
            },
            "ch5-014b": {
              speaker: "narrator",
              text: L("编译器：`cannot borrow users as mutable more than once at a time`。\n你愣了三秒，意识到 `&mut users` 和 `&mut users[0]` 是同一块内存的两次可变借用。", "The compiler: `cannot borrow users as mutable more than once at a time`.\nYou stare for three seconds, then realize `&mut users` and `&mut users[0]` are two mutable borrows of the same memory."),
              next: "ch5-015",
              effects: {
                time: 40
              }
            },
            "ch5-014c": {
              speaker: "narrator",
              text: L("编译过了，但调用完 `users` 就被函数拿走了，后面那行 `users.len()` 直接报错。\n你只好改回借用，并先 `clone()` 名字。", "It compiles, but the function took `users` with it, and the next `users.len()` fails.\nYou go back to borrowing and clone the name first."),
              next: "ch5-015",
              effects: {
                time: 40
              }
            },
            "ch5-015": {
              speaker: "narrator",
              text: L("那天晚上，你第一次觉得编译器的红字没那么烦人。\n它每一条报错都给了你 `help:`，而且几乎每次都是对的。", "That night, for the first time, the red text doesn't feel so annoying.\nEvery error comes with a `help:`, and almost every one of them is right."),
              next: "ch5-016",
              effects: {
                time: 40
              }
            },
            "ch5-016": {
              speaker: "you",
              text: L("“行吧。开始写真正的接口。”", "\"Fine. Time to write real endpoints.\""),
              next: "ch5-017",
              effects: {
                time: 40
              }
            },
            "ch5-017": {
              speaker: "narrator",
              text: L("你打开 `Cargo.toml`，准备加第一个依赖：`axum`，一个 Web 框架。", "You open `Cargo.toml` to add the first dependency: `axum`, a web framework."),
              next: "ch5-end",
              effects: {
                time: 40
              }
            },
            "ch5-end": {
              type: "chapterEnd",
              effects: {
                time: 40
              }
            }
          }
        },
    /* ============================================================
     * CHAPTER 6 — Dependency Hell  (345 min)
     * ============================================================ */
    {
          id: "ch6",
          number: "06",
          title: L("依赖地狱", "Dependency Hell"),
          tagline: L("crates.io 的进度条，比人生还漫长。", "The crates.io progress bar is longer than life itself."),
          goal: L("把 axum 和 serde 拉下来，让第一个 JSON 接口跑起来。", "Pull in axum and serde and get the first JSON endpoint running."),
          status: "ready",
          minutes: 345,
          start: "ch6-001",
          complete: {
            title: L("JSON 接口上线了——在 localhost 上。", "The JSON endpoint is live — on localhost."),
            text: L("137 个 crate，一个路由，一行 JSON。\n你看着它，觉得旧后端那 400 毫秒的响应，好像也没那么遥远。", "137 crates, one route, one line of JSON.\nYou look at it and think the old backend's 400 ms responses don't seem that far away.")
          },
          nodes: {
            "ch6-001": {
              speaker: "narrator",
              text: L("你打开 `Cargo.toml`，在 `[dependencies]` 下面加了一行：\n`axum = \"0.7\"`", "You open `Cargo.toml` and add one line under `[dependencies]`:\n`axum = \"0.7\"`"),
              next: "ch6-002",
              effects: {
                time: 15
              }
            },
            "ch6-002": {
              speaker: "system",
              text: L("$ cargo build\n    Updating crates.io index\n    Updating crates.io index", "$ cargo build\n    Updating crates.io index\n    Updating crates.io index"),
              next: "ch6-003",
              effects: {
                time: 15
              }
            },
            "ch6-003": {
              speaker: "you",
              text: L("“`Updating crates.io index` 这行，已经闪了十分钟了。”", "\"`Updating crates.io index` has been spinning for ten minutes.\""),
              next: "ch6-004",
              effects: {
                time: 15
              }
            },
            "ch6-004": {
              speaker: "narrator",
              text: L("下载卡住，你决定——", "The download stalls. You decide to —"),
              choices: [
                {
                  text: L("在 `~/.cargo/config.toml` 里配一个镜像源（如 rsproxy），再 `cargo build`", "Configure a mirror in `~/.cargo/config.toml` (rsproxy), then `cargo build`"),
                  next: "ch6-005a",
                  correct: true,
                  effects: {
                    sanity: 4,
                    time: 15
                  },
                  log: L("配置了 crates.io 镜像", "Configured a crates.io mirror"),
                  why: L("crates.io 的索引和包体在国内经常超时。配置镜像源，是最稳定也最快的解法。", "The crates.io index and downloads often time out locally. A mirror is the stable, fast fix.")
                },
                {
                  text: L("把系统代理设成 `127.0.0.1:7890`（虽然没开代理软件）", "Set the system proxy to `127.0.0.1:7890` (no proxy app running)"),
                  next: "ch6-005b",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 15
                  },
                  log: L("设了一个不存在的代理", "Set a proxy that doesn't exist"),
                  why: L("代理软件没启动，所有请求都会连到一个不存在的端口，比直连还慢。", "With no proxy app running, every request goes to a dead port. Slower than not using one.")
                },
                {
                  text: L("去网上手动下载 `axum.crate`，解压到 `src/` 里", "Manually download `axum.crate` and unpack it into `src/`"),
                  next: "ch6-005c",
                  correct: false,
                  effects: {
                    sanity: -7,
                    time: 15
                  },
                  log: L("把 axum 压缩包解压进了 src", "Unpacked axum into src"),
                  why: L("cargo 不会从 `src/` 里找依赖。手动塞进去的源码没有版本记录，也没法传递依赖。", "Cargo doesn't look in `src/` for dependencies. Manually unpacked source has no version record and can't resolve its own dependencies.")
                }
              ],
              effects: {
                time: 15
              }
            },
            "ch6-005a": {
              speaker: "narrator",
              text: L("镜像配好，`Updating crates.io index` 两秒就过了。\n然后是下载、编译 137 个依赖——第一次编译，十五分钟。", "With the mirror set, `Updating crates.io index` finishes in two seconds.\nThen downloads and compilation of 137 crates — fifteen minutes for the first build."),
              next: "ch6-006",
              effects: {
                time: 15
              }
            },
            "ch6-005b": {
              speaker: "narrator",
              text: L("终端直接报 `failed to connect to 127.0.0.1:7890`。\n你翻了半天设置，才发现代理软件根本没开。关掉代理、配好镜像，索引两秒就过了。", "The terminal reports `failed to connect to 127.0.0.1:7890`.\nAfter a long look at your settings, you realize the proxy app isn't running. You turn the proxy off, set a mirror, and the index finishes in two seconds."),
              next: "ch6-006",
              effects: {
                time: 15
              }
            },
            "ch6-005c": {
              speaker: "narrator",
              text: L("你解压了 `axum.crate`，`cargo build` 依然在 `Updating crates.io index` 那里转圈。\n你删掉 `src/axum`，去配了镜像，索引两秒就过了。", "You unpack `axum.crate`, and `cargo build` still hangs on `Updating crates.io index`.\nYou delete `src/axum`, configure a mirror, and the index finishes in two seconds."),
              next: "ch6-006",
              effects: {
                time: 15
              }
            },
            "ch6-006": {
              speaker: "narrator",
              text: L("编译通过。你写下了第一个路由，然后盯着屏幕看它有没有报错。\n没有。你不太习惯。", "It compiles. You write the first route and stare at the screen waiting for an error.\nNothing. You're not used to this."),
              next: "ch6-007",
              effects: {
                time: 15
              }
            },
            "ch6-007": {
              speaker: "system",
              text: L("use axum::{routing::get, Router};\n\nlet app = Router::new().route(\"/\", get(|| async { \"Hello, Rust!\" }));", "use axum::{routing::get, Router};\n\nlet app = Router::new().route(\"/\", get(|| async { \"Hello, Rust!\" }));"),
              next: "ch6-008",
              effects: {
                time: 15
              }
            },
            "ch6-008": {
              speaker: "narrator",
              text: L("接着你想把 JSON 也做了，于是翻开文档：`serde` + `serde_json`。\n你在 `[dependencies]` 里写下：`serde = { version = \"1\", features = [\"derive\"] }`。", "Then you want JSON too, so you open the docs for `serde` + `serde_json`.\nUnder `[dependencies]` you write: `serde = { version = \"1\", features = [\"derive\"] }`."),
              next: "ch6-009",
              effects: {
                time: 15
              }
            },
            "ch6-009": {
              speaker: "you",
              text: L("“等一下，`features = [\"derive\"]` 是什么？直接写 `serde = \"1\"` 不行吗？”", "\"Wait, what is `features = [\"derive\"]`? Can't I just write `serde = \"1\"`?\""),
              next: "ch6-010",
              effects: {
                time: 15
              }
            },
            "ch6-010": {
              speaker: "narrator",
              text: L("`features = [\"derive\"]` 要不要加？", "Do you add `features = [\"derive\"]`?"),
              choices: [
                {
                  text: L("加上：`#[derive(Serialize, Deserialize)]` 来自 `derive` 特性", "Add it: `#[derive(Serialize, Deserialize)]` comes from the `derive` feature"),
                  next: "ch6-011a",
                  correct: true,
                  effects: {
                    sanity: 4,
                    time: 15
                  },
                  log: L("给 serde 开了 derive 特性", "Enabled the derive feature for serde"),
                  why: L("serde 默认不带 derive 宏。不加这个 feature，`#[derive(Serialize)]` 会报 `cannot find derive macro`。", "serde ships without the derive macros by default. Without this feature, `#[derive(Serialize)]` fails with `cannot find derive macro`.")
                },
                {
                  text: L("不加，自己手写 `impl Serialize for User`", "Don't add it — hand-write `impl Serialize for User`"),
                  next: "ch6-011b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 15
                  },
                  log: L("决定手写 Serialize 实现", "Decided to hand-write the Serialize impl"),
                  why: L("手写 `impl Serialize` 要几十行代码，还要处理字段名、`Option`、嵌套结构。这活本来就是 derive 宏干的。", "A hand-written `impl Serialize` is dozens of lines covering field names, `Option` and nesting. That's exactly what the derive macro is for.")
                },
                {
                  text: L("同时把 `serde_derive` 也写进 `Cargo.toml`", "Also add `serde_derive` to `Cargo.toml`"),
                  next: "ch6-011c",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 15
                  },
                  log: L("同时写了 serde 和 serde_derive", "Added both serde and serde_derive"),
                  why: L("`serde_derive` 的版本必须和 `serde` 完全对齐，手写两个依赖很容易版本打架；`features = [\"derive\"]` 会自动帮你对齐。", "`serde_derive` must match `serde` exactly. Writing both by hand invites version conflicts; `features = [\"derive\"]` aligns them for you.")
                }
              ],
              effects: {
                time: 15
              }
            },
            "ch6-011a": {
              speaker: "narrator",
              text: L("你写下 `#[derive(Serialize, Deserialize)] struct User { id: u32, name: String }`。\n编译器没有意见。", "You write `#[derive(Serialize, Deserialize)] struct User { id: u32, name: String }`.\nThe compiler has no objections."),
              next: "ch6-012",
              effects: {
                time: 15
              }
            },
            "ch6-011b": {
              speaker: "narrator",
              text: L("你写到第三十个字段时放弃了。手写的 `impl` 里 `serialize_map` 的调用还没写对。\n你回到 `Cargo.toml`，加上了 `features = [\"derive\"]`。", "You give up at the thirtieth field. The `serialize_map` calls in your hand-written impl still aren't right.\nYou go back to `Cargo.toml` and add `features = [\"derive\"]`."),
              next: "ch6-012",
              effects: {
                time: 15
              }
            },
            "ch6-011c": {
              speaker: "narrator",
              text: L("`cargo build` 报 `failed to select a version for serde_derive`：你写的版本和 `serde` 解析出来的版本不兼容。\n你删掉它，改用 `features = [\"derive\"]`。", "`cargo build` reports `failed to select a version for serde_derive`: the version you pinned doesn't match what `serde` resolved.\nYou delete it and use `features = [\"derive\"]` instead."),
              next: "ch6-012",
              effects: {
                time: 15
              }
            },
            "ch6-012": {
              speaker: "narrator",
              text: L("`cargo build` 通过。你顺手打开 `cargo tree --depth 1`，想看看自己到底引进了多少东西。", "`cargo build` passes. You run `cargo tree --depth 1` to see what you've actually pulled in."),
              next: "ch6-013",
              effects: {
                time: 15
              }
            },
            "ch6-013": {
              speaker: "system",
              text: L("axum v0.7.5\n├── bytes v1.6.0\n├── http v1.1.0\n├── hyper v1.4.1\n├── serde v1.0.203\n├── tokio v1.38.0\n├── tower v0.4.13\n└── ... 131 more", "axum v0.7.5\n├── bytes v1.6.0\n├── http v1.1.0\n├── hyper v1.4.1\n├── serde v1.0.203\n├── tokio v1.38.0\n├── tower v0.4.13\n└── ... 131 more"),
              next: "ch6-014",
              effects: {
                time: 15
              }
            },
            "ch6-014": {
              speaker: "narrator",
              text: L("137 个 crate。你盯着这个数字，忽然想起旧后端那一行 `npm install` 装出来的 `node_modules`。\n“半斤八两。”你小声说。", "137 crates. You stare at the number and remember the `node_modules` that one `npm install` used to produce.\n\"About the same,\" you mutter."),
              next: "ch6-015",
              effects: {
                time: 15
              }
            },
            "ch6-015": {
              speaker: "narrator",
              text: L("你写下第一个真正的接口：`GET /api/users`，返回一个 `Json<Vec<User>>`。", "You write the first real endpoint: `GET /api/users`, returning a `Json<Vec<User>>`."),
              next: "ch6-016",
              effects: {
                time: 15
              }
            },
            "ch6-016": {
              speaker: "you",
              text: L("“编译过了。那……跑起来看看？”", "\"It compiles. So... shall we run it?\""),
              next: "ch6-017",
              effects: {
                time: 15
              }
            },
            "ch6-017": {
              speaker: "narrator",
              text: L("怎么看到接口的返回，你决定——", "How do you see the response? You decide to —"),
              choices: [
                {
                  text: L("`cargo run`，然后用浏览器打开 `http://127.0.0.1:3000/api/users`", "`cargo run`, then open `http://127.0.0.1:3000/api/users` in a browser"),
                  next: "ch6-018a",
                  correct: true,
                  effects: {
                    sanity: 4,
                    time: 15
                  },
                  log: L("cargo run 后访问了接口", "Ran the server and requested the endpoint"),
                  why: L("`Router` 只是描述路由，真正监听端口的是 `axum::serve`。启动后必须实际请求一次，才算跑通。", "A `Router` only describes routes; `axum::serve` is what listens. You have to actually request it to know it works.")
                },
                {
                  text: L("在浏览器地址栏输入 `src/main.rs`", "Type `src/main.rs` into the browser address bar"),
                  next: "ch6-018b",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 15
                  },
                  log: L("用浏览器打开了 main.rs", "Opened main.rs in the browser"),
                  why: L("浏览器不会读源码。你的服务需要一个真正在监听端口的 HTTP 服务。", "A browser doesn't read source code. Your service needs an HTTP server actually listening on a port.")
                },
                {
                  text: L("以为 `cargo build` 会顺便把服务启动", "Assume `cargo build` also starts the server"),
                  next: "ch6-018c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 15
                  },
                  log: L("以为 build 会启动服务", "Assumed build starts the server"),
                  why: L("`cargo build` 只编译，不运行。启动服务要用 `cargo run`，或直接运行编译出的可执行文件。", "`cargo build` compiles, it doesn't run. Start it with `cargo run` or by launching the built executable.")
                }
              ],
              effects: {
                time: 15
              }
            },
            "ch6-018a": {
              speaker: "narrator",
              text: L("`cargo run` 之后，终端安静地停住了——它在监听。\n浏览器里出现一行 JSON：`[{\"id\":1,\"name\":\"alice\"}]`。\n这是你写的第一段 Rust 后端代码，它真的在响应。", "`cargo run` settles into silence — it's listening.\nThe browser shows one line of JSON: `[{\"id\":1,\"name\":\"alice\"}]`.\nThis is your first Rust backend code, and it really responds."),
              next: "ch6-019",
              effects: {
                time: 15
              }
            },
            "ch6-018b": {
              speaker: "narrator",
              text: L("浏览器里显示了 `main.rs` 的源码，还高亮了关键字。\n你这才意识到需要一个真正在跑的服务，于是 `cargo run`，再访问 `127.0.0.1:3000`。", "The browser shows `main.rs` with syntax highlighting.\nYou realize you need a running server, so you `cargo run` and visit `127.0.0.1:3000`."),
              next: "ch6-019",
              effects: {
                time: 15
              }
            },
            "ch6-018c": {
              speaker: "narrator",
              text: L("你等了半天没反应。`cargo build` 只编译。\n你改成 `cargo run`，终端开始监听，浏览器里出现了 JSON。", "You wait and nothing happens. `cargo build` only compiles.\nYou switch to `cargo run`, the terminal starts listening, and JSON appears in the browser."),
              next: "ch6-019",
              effects: {
                time: 15
              }
            },
            "ch6-019": {
              speaker: "narrator",
              text: L("接口通了。你把它发给旧后端的老用户看，对方回了一个字：“哦。”\n你有点不甘心，决定让它连上真正的数据库。", "The endpoint works. You show it to a user of the old backend; they reply with one word: \"Huh.\"\nNot satisfied, you decide to hook it up to a real database."),
              next: "ch6-end",
              effects: {
                time: 15
              }
            },
            "ch6-end": {
              type: "chapterEnd",
              effects: {
                time: 15
              }
            }
          }
        },
    /* ============================================================
     * CHAPTER 7 — The Missing link.exe  (510 min)
     * ============================================================ */
    {
          id: "ch7",
          number: "07",
          title: L("link.exe 失踪案", "The Missing link.exe"),
          tagline: L("编译器没问题，链接器没找到——可你明明装了 Rust。", "The compiler is fine. The linker is missing — but you installed Rust, didn't you?"),
          goal: L("装上 MSVC 生成工具，让 `sqlx` 真正链接成一个能跑的程序。", "Install the MSVC build tools and get `sqlx` to link into a runnable program."),
          status: "ready",
          minutes: 510,
          start: "ch7-001",
          complete: {
            title: L("链接成功，数据库也连上了。", "It links. And the database connects."),
            text: L("路由、模型、迁移，全都跑起来了。\n你看着这个项目，第一次觉得它像个真正的后端。", "Routes, models, migrations — everything runs.\nFor the first time, this project feels like a real backend.")
          },
          nodes: {
            "ch7-001": {
              speaker: "narrator",
              text: L("你决定用 `sqlx` 连数据库，把它加进 `Cargo.toml`，然后 `cargo build`。\n编译一路绿灯，直到最后一步。", "You decide to use `sqlx` for the database, add it to `Cargo.toml`, and run `cargo build`.\nEverything is green until the very last step."),
              next: "ch7-002",
              effects: {
                time: 30
              }
            },
            "ch7-002": {
              speaker: "system",
              text: L("error: linking with `link.exe` failed: exit code: 1181\n  = note: the msvc targets depend on the Microsoft C++ build tools\n          but do not have them installed", "error: linking with `link.exe` failed: exit code: 1181\n  = note: the msvc targets depend on the Microsoft C++ build tools\n          but do not have them installed"),
              next: "ch7-003",
              effects: {
                time: 30
              }
            },
            "ch7-003": {
              speaker: "you",
              text: L("“我装的是 Rust，不是 Visual Studio 啊？”", "\"I installed Rust, not Visual Studio.\""),
              next: "ch7-004",
              effects: {
                time: 30
              }
            },
            "ch7-004": {
              speaker: "narrator",
              text: L("`link.exe` 找不到，你决定——", "`link.exe` is missing. You decide to —"),
              choices: [
                {
                  text: L("安装 Visual Studio Build Tools，勾上“使用 C++ 的桌面开发”", "Install Visual Studio Build Tools with \"Desktop development with C++\" checked"),
                  next: "ch7-005a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("装了 Build Tools 和 C++ 生成工具", "Installed Build Tools with the C++ toolset"),
                  why: L("MSVC 工具链的 Rust 要靠 `link.exe` 生成 exe，它随 Visual Studio 的 C++ 生成工具一起安装。`rustup` 只装编译器，不带链接器。", "MSVC Rust needs `link.exe` to produce an exe, and it ships with Visual Studio's C++ build tools. `rustup` installs only the compiler, not the linker.")
                },
                {
                  text: L("安装完整版 Visual Studio Community，一路默认", "Install the full Visual Studio Community with all defaults"),
                  next: "ch7-005b",
                  correct: false,
                  effects: {
                    sanity: -7,
                    time: 30
                  },
                  log: L("装了完整版 Visual Studio", "Installed the full Visual Studio"),
                  why: L("完整版 VS 有 10 GB，默认还不勾 C++ 桌面开发，装完一样缺 `link.exe`。你要的只是 Build Tools。", "The full IDE is 10 GB, and its defaults don't include C++ desktop development, so `link.exe` is still missing. You only needed Build Tools.")
                },
                {
                  text: L("`rustup default stable-gnu`，换个 GNU 工具链", "Switch to `rustup default stable-gnu`"),
                  next: "ch7-005c",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 30
                  },
                  log: L("切到了 GNU 工具链", "Switched to the GNU toolchain"),
                  why: L("GNU 工具链需要 MinGW 的 `gcc` 和 `ld`，而 MinGW 不在 Rust 里。没装 MinGW 的话，只是把 `link.exe` 换成 `gcc not found`。", "The GNU toolchain needs MinGW's `gcc` and `ld`, which Rust doesn't ship. Without MinGW you just trade `link.exe` for `gcc not found`.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch7-005a": {
              speaker: "narrator",
              text: L("安装器在后台跑了四十分钟，进度停在“正在准备”。你泡了杯茶，又泡了一杯。\n最后一行终于变成：`安装完成`。", "The installer runs in the background for forty minutes, stuck on \"preparing\". You make tea, then another.\nThe last line finally says `Installation complete`."),
              next: "ch7-006",
              effects: {
                time: 30
              }
            },
            "ch7-005b": {
              speaker: "narrator",
              text: L("Visual Studio 装了一下午，12 GB。\n`cargo build` 依然报 `link.exe` 找不到——默认组件里没有 C++ 生成工具。\n你只好打开安装器，补装 Build Tools。", "Visual Studio takes all afternoon and 12 GB.\n`cargo build` still says `link.exe` is missing — the defaults don't include the C++ toolset.\nYou reopen the installer and add Build Tools."),
              next: "ch7-006",
              effects: {
                time: 30
              }
            },
            "ch7-005c": {
              speaker: "narrator",
              text: L("编译报错变了：`error: linker gcc not found`。\n你在终端里站了一会儿，把工具链切回 `stable-msvc`，然后去下载 Build Tools。", "The error changes: `error: linker gcc not found`.\nYou stand in the terminal for a moment, switch back to `stable-msvc`, and go download Build Tools."),
              next: "ch7-006",
              effects: {
                time: 30
              }
            },
            "ch7-006": {
              speaker: "narrator",
              text: L("Build Tools 装完了。你信心满满地打开那个一直开着的终端，`cargo build`。", "Build Tools is installed. Confidently, in the terminal you've had open all along, you run `cargo build`."),
              next: "ch7-007",
              effects: {
                time: 30
              }
            },
            "ch7-007": {
              speaker: "system",
              text: L("error: linking with `link.exe` failed: exit code: 1181", "error: linking with `link.exe` failed: exit code: 1181"),
              next: "ch7-008",
              effects: {
                time: 30
              }
            },
            "ch7-008": {
              speaker: "you",
              text: L("“我明明装了啊？！”", "\"I literally just installed it!\""),
              next: "ch7-009",
              effects: {
                time: 30
              }
            },
            "ch7-009": {
              speaker: "narrator",
              text: L("装完了还报同一个错，你决定——", "Same error after installing. You decide to —"),
              choices: [
                {
                  text: L("重新打开一个终端，再 `cargo build`", "Open a new terminal and run `cargo build`"),
                  next: "ch7-010a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("新开终端后编译通过", "Opened a new terminal and it compiled"),
                  why: L("Build Tools 把路径写进了系统环境变量，但已经打开的终端不会自动更新 PATH。重开一个终端就行。", "Build Tools writes its path into the system environment, but already-open terminals don't refresh PATH. Open a new one.")
                },
                {
                  text: L("重新安装 Rust 工具链", "Reinstall the Rust toolchain"),
                  next: "ch7-010b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 30
                  },
                  log: L("重装了 Rust 工具链", "Reinstalled the Rust toolchain"),
                  why: L("Rust 工具链本身没有问题。重装它不会把 Visual Studio 的 `link.exe` 变出来，只会多花半小时。", "The Rust toolchain isn't the problem. Reinstalling it won't produce Visual Studio's `link.exe`; it just costs half an hour.")
                },
                {
                  text: L("把 Build Tools 目录里的 `link.exe` 复制到 `C:\\Windows\\System32`", "Copy `link.exe` from Build Tools into `C:\\Windows\\System32`"),
                  next: "ch7-010c",
                  correct: false,
                  effects: {
                    sanity: -7,
                    time: 30
                  },
                  log: L("想把 link.exe 复制到 System32", "Tried copying link.exe into System32"),
                  why: L("`link.exe` 依赖一堆同目录的 DLL 和库文件，单独复制过去只会报更多找不到。改 PATH 才是正路。", "`link.exe` depends on DLLs and libraries beside it. Copying it alone produces more missing-file errors. PATH is the real fix.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch7-010a": {
              speaker: "narrator",
              text: L("新开的终端里，`cargo build` 通过了。链接器开始工作，屏幕上滚过一长串 `Compiling`。", "In the new terminal, `cargo build` passes. The linker kicks in and a long column of `Compiling` scrolls by."),
              next: "ch7-011",
              effects: {
                time: 30
              }
            },
            "ch7-010b": {
              speaker: "narrator",
              text: L("重装完 Rust，`cargo build` 还是那句 `link.exe` 找不到。\n你在新开的终端里试了试——它居然过了。", "After reinstalling Rust, `cargo build` still can't find `link.exe`.\nYou try in a new terminal — and it works."),
              next: "ch7-011",
              effects: {
                time: 30
              }
            },
            "ch7-010c": {
              speaker: "narrator",
              text: L("系统提示 `拒绝访问`（没有管理员权限）。就算复制过去，也只会报缺 `mspdbcore.dll`。\n你放弃了，重新打开一个终端，编译通过。", "Windows says `Access denied` (no admin rights). Even if copied, it would only complain about `mspdbcore.dll`.\nYou give up, open a new terminal, and it compiles."),
              next: "ch7-011",
              effects: {
                time: 30
              }
            },
            "ch7-011": {
              speaker: "narrator",
              text: L("数据库也连上了。迁移跑完，表建好了，`/api/users` 返回的是数据库里真正的记录。\n你看着自己写的路由、模型、迁移，忽然觉得——这个项目真的像个后端了。", "The database connects too. Migrations run, tables are created, and `/api/users` returns real rows.\nLooking at your routes, models and migrations, you suddenly feel this is a real backend."),
              next: "ch7-012",
              effects: {
                time: 30
              }
            },
            "ch7-012": {
              speaker: "narrator",
              text: L("然后你打开旧后端的 `async` 接口，准备把“并发请求”那部分抄过来。", "Then you open the old backend's `async` endpoints and start copying the concurrent parts."),
              next: "ch7-013",
              effects: {
                time: 30
              }
            },
            "ch7-013": {
              speaker: "you",
              text: L("“Rust 里……应该有 `async` 吧？”", "\"Rust has `async`, right...?\""),
              next: "ch7-014",
              effects: {
                time: 30
              }
            },
            "ch7-014": {
              speaker: "narrator",
              text: L("你写下 `async fn main()`，编译器给了你一个你从没见过的报错。", "You write `async fn main()`, and the compiler hands you an error you've never seen before."),
              next: "ch7-end",
              effects: {
                time: 30
              }
            },
            "ch7-end": {
              type: "chapterEnd",
              effects: {
                time: 30
              }
            }
          }
        },
    /* ============================================================
     * CHAPTER 8 — The Async Abyss  (660 min)
     * ============================================================ */
    {
          id: "ch8",
          number: "08",
          title: L("异步深渊", "The Async Abyss"),
          tagline: L("`async` 只是语法，真正干活的是别人。", "`async` is only syntax. Something else does the work."),
          goal: L("用 Tokio 把并发请求跑起来，并且别让它死锁。", "Get concurrent requests running on Tokio without deadlocking."),
          status: "ready",
          minutes: 660,
          start: "ch8-001",
          complete: {
            title: L("并发跑通了，延迟 12 毫秒。", "Concurrency works. Latency: 12 ms."),
            text: L("旧后端 400 毫秒的接口，现在是 12 毫秒。\n你把 `cargo build --release` 敲进终端，准备把它真正发布出去。", "The old backend's 400 ms endpoints now answer in 12 ms.\nYou type `cargo build --release` into the terminal, ready to ship it for real.")
          },
          nodes: {
            "ch8-001": {
              speaker: "system",
              text: L("error[E0752]: `main` function is not allowed to be `async`", "error[E0752]: `main` function is not allowed to be `async`"),
              next: "ch8-002",
              effects: {
                time: 30
              }
            },
            "ch8-002": {
              speaker: "you",
              text: L("“`main` 不能是 async？那 async 的代码放哪？”", "\"`main` can't be async? Then where does async code go?\""),
              next: "ch8-003",
              effects: {
                time: 30
              }
            },
            "ch8-003": {
              speaker: "narrator",
              text: L("怎么让 async 代码真正跑起来，你决定——", "How do you make async code actually run? You decide to —"),
              choices: [
                {
                  text: L("加 `tokio = { version = \"1\", features = [\"full\"] }`，给 `main` 标 `#[tokio::main]`", "Add `tokio = { version = \"1\", features = [\"full\"] }` and put `#[tokio::main]` on `main`"),
                  next: "ch8-004a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("装了 tokio 并用了 #[tokio::main]", "Added tokio and used #[tokio::main]"),
                  why: L("async 只是语法，真正调度任务的是运行时。`#[tokio::main]` 会把你的 `main` 包进一个 Tokio 运行时里。", "`async` is syntax; a runtime drives the tasks. `#[tokio::main]` wraps your `main` in a Tokio runtime.")
                },
                {
                  text: L("只加 `futures = \"0.3\"`，用 `futures::executor::block_on` 跑", "Add only `futures = \"0.3\"` and run it with `futures::executor::block_on`"),
                  next: "ch8-004b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 30
                  },
                  log: L("用 futures 的 block_on 硬跑", "Forced it with futures::executor::block_on"),
                  why: L("`futures` 的 `block_on` 能跑最简单的 future，但没有定时器、没有 IO 驱动，任何 `tokio::time` 或网络操作都会 panic。", "`futures`' `block_on` runs the simplest futures, but has no timer or IO driver. Anything touching `tokio::time` or the network panics.")
                },
                {
                  text: L("自己写一个 `poll` 循环，手动驱动 future", "Write your own `poll` loop to drive the future by hand"),
                  next: "ch8-004c",
                  correct: false,
                  effects: {
                    sanity: -8,
                    time: 30
                  },
                  log: L("决定手写 poll 循环", "Decided to hand-write a poll loop"),
                  why: L("手动 `poll` 需要 `Waker`、`Pin`、状态机，一百行起步，还极容易把 CPU 跑满。运行时就是为这个存在的。", "Hand-rolling `poll` means `Waker`, `Pin` and a state machine — a hundred lines minimum, and it's easy to spin the CPU. That's what runtimes are for.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch8-004a": {
              speaker: "narrator",
              text: L("`#[tokio::main]` 一加，编译器安静了。\n`cargo run` 第一次编译出 100 多个 crate，用了八分钟。", "With `#[tokio::main]` in place, the compiler goes quiet.\n`cargo run` compiles 100+ crates for the first time, taking eight minutes."),
              next: "ch8-005",
              effects: {
                time: 30
              }
            },
            "ch8-004b": {
              speaker: "narrator",
              text: L("编译过了，可一运行就 panic：\n`there is no reactor running, must be called from the context of a Tokio 1.x runtime`。\n你只好加上 `tokio`，给 `main` 标上 `#[tokio::main]`。", "It compiles, then panics on start:\n`there is no reactor running, must be called from the context of a Tokio 1.x runtime`.\nYou add `tokio` and mark `main` with `#[tokio::main]`."),
              next: "ch8-005",
              effects: {
                time: 30
              }
            },
            "ch8-004c": {
              speaker: "narrator",
              text: L("你写到第四十行时，已经不知道 `Pin` 该放哪了。\n最后你还是加了 `tokio`，删掉自己写的那套东西，`#[tokio::main]` 一行搞定。", "By line forty you no longer know where `Pin` goes.\nIn the end you add `tokio`, delete your hand-rolled loop, and `#[tokio::main]` handles it in one line."),
              next: "ch8-005",
              effects: {
                time: 30
              }
            },
            "ch8-005": {
              speaker: "narrator",
              text: L("现在你可以写并发请求了。第一个接口要同时查三个上游：\n`let a = fetch_a().await; let b = fetch_b().await; let c = fetch_c().await;`\n日志里三条时间戳一前一后，总耗时 900 毫秒。", "Now you can write concurrent requests. The first endpoint calls three upstreams:\n`let a = fetch_a().await; let b = fetch_b().await; let c = fetch_c().await;`\nThe three timestamps in the log line up one after another: 900 ms total."),
              next: "ch8-006",
              effects: {
                time: 30
              }
            },
            "ch8-006": {
              speaker: "you",
              text: L("“三个请求，怎么还是排队一个个跑？”", "\"Three requests, and they still run one after another?\""),
              next: "ch8-007",
              effects: {
                time: 30
              }
            },
            "ch8-007": {
              speaker: "narrator",
              text: L("让三个请求并发，你决定——", "To run the three requests concurrently, you decide to —"),
              choices: [
                {
                  text: L("用 `tokio::join!(fetch_a(), fetch_b(), fetch_c())` 同时等待三个 future", "Use `tokio::join!(fetch_a(), fetch_b(), fetch_c())` to await all three at once"),
                  next: "ch8-008a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("用 tokio::join! 并发三个请求", "Used tokio::join! for the three requests"),
                  why: L("`.await` 是一个接一个等。`tokio::join!` 把多个 future 同时推进，总耗时取决于最慢的那个，而不是三者之和。", "`.await` waits one at a time. `tokio::join!` drives all the futures together, so total time is the slowest one, not the sum.")
                },
                {
                  text: L("每个请求里塞一个 `std::thread::spawn`，在线程里 `block_on`", "Spawn a `std::thread` per request and `block_on` inside it"),
                  next: "ch8-008b",
                  correct: false,
                  effects: {
                    sanity: -7,
                    time: 30
                  },
                  log: L("每个请求开了一个系统线程", "Spawned an OS thread per request"),
                  why: L("那样能并发，但每个请求占一个系统线程，几百个请求就把线程池打满；而且阻塞线程会让同一线程上的其他 async 任务全部停摆。", "That is concurrent, but each request holds an OS thread. A few hundred requests exhaust them, and blocking stalls every async task on that thread.")
                },
                {
                  text: L("用 `loop {}` 轮询三个 future，等它们完成", "Use `loop {}` to poll the three futures until done"),
                  next: "ch8-008c",
                  correct: false,
                  effects: {
                    sanity: -7,
                    time: 30
                  },
                  log: L("用 loop 忙等 future", "Busy-waited on the futures"),
                  why: L("忙等会把一个 CPU 核心跑满，而且 future 不是这么推进的——不 `.await` 它永远不会前进。", "Busy-waiting burns a full core, and futures don't work that way — without `.await` they never make progress.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch8-008a": {
              speaker: "narrator",
              text: L("三个请求同时发出，总耗时从 900 毫秒降到了 320 毫秒。\n你在日志里看着三条时间戳，第一次对 async 有了实感。", "The three requests go out together; total time drops from 900 ms to 320 ms.\nStaring at the three timestamps in the log, async finally feels real."),
              next: "ch8-009",
              effects: {
                time: 30
              }
            },
            "ch8-008b": {
              speaker: "narrator",
              text: L("并发是有了，但压测一到 200 个请求，延迟飙到 4 秒——线程全被 `block_on` 占住了。\n你换成了 `tokio::join!`，延迟掉回 320 毫秒。", "Concurrency works, but at 200 concurrent requests latency jumps to 4 seconds — every thread is parked in `block_on`.\nYou switch to `tokio::join!` and latency drops back to 320 ms."),
              next: "ch8-009",
              effects: {
                time: 30
              }
            },
            "ch8-008c": {
              speaker: "narrator",
              text: L("风扇立刻转了起来，程序却一个请求都没发出去。\n你查了半天才明白 future 必须被 `.await`。改用 `tokio::join!` 后，三个请求同时完成。", "The fans spin up and not a single request goes out.\nEventually you realize futures must be `.await`ed. With `tokio::join!` the three requests finish together."),
              next: "ch8-009",
              effects: {
                time: 30
              }
            },
            "ch8-009": {
              speaker: "narrator",
              text: L("接着你写了一个定时刷新缓存的任务，在 `async` 块里用了 `std::thread::sleep`。\n缓存刷新的时候，接口全卡住了。", "Next you write a task that refreshes a cache on a timer, and you use `std::thread::sleep` inside the `async` block.\nWhile the cache refreshes, every endpoint freezes."),
              next: "ch8-010",
              effects: {
                time: 30
              }
            },
            "ch8-010": {
              speaker: "narrator",
              text: L("`std::thread::sleep` 在 async 里，你决定——", "`std::thread::sleep` inside async. You decide to —"),
              choices: [
                {
                  text: L("换成 `tokio::time::sleep(Duration::from_secs(5)).await`", "Use `tokio::time::sleep(Duration::from_secs(5)).await`"),
                  next: "ch8-011a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("换成了 tokio::time::sleep", "Switched to tokio::time::sleep"),
                  why: L("`std::thread::sleep` 会阻塞整个工作线程，同一线程上的其他任务全都停住。`tokio::time::sleep` 只挂起当前任务，让出线程。", "`std::thread::sleep` blocks the whole worker thread, freezing every task on it. `tokio::time::sleep` suspends just this task and yields the thread.")
                },
                {
                  text: L("保持 `std::thread::sleep`，反正“能睡就行”", "Keep `std::thread::sleep` — it sleeps, doesn't it?"),
                  next: "ch8-011b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 30
                  },
                  log: L("留着阻塞的 sleep", "Kept the blocking sleep"),
                  why: L("它能睡，但会让整个运行时卡住：刷新任务睡着的时候，所有请求都在排队。", "It sleeps, and it stalls the runtime: while the refresh task sleeps, every request queues up.")
                },
                {
                  text: L("用 `loop { std::hint::spin_loop(); }` 忙等五秒", "Busy-wait five seconds with `loop { std::hint::spin_loop(); }`"),
                  next: "ch8-011c",
                  correct: false,
                  effects: {
                    sanity: -8,
                    time: 30
                  },
                  log: L("用 spin_loop 忙等", "Busy-waited with spin_loop"),
                  why: L("忙等占满一个核心，比阻塞更糟：既浪费 CPU，也不让出线程。", "Busy-waiting pins a core. Worse than blocking: it wastes CPU and still holds the thread.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch8-011a": {
              speaker: "narrator",
              text: L("定时任务不再拖慢接口了。你故意在它睡眠时发了个请求，响应还是 12 毫秒。", "The timer task no longer slows the endpoints. You deliberately send a request while it sleeps: still 12 ms."),
              next: "ch8-012",
              effects: {
                time: 30
              }
            },
            "ch8-011b": {
              speaker: "narrator",
              text: L("定时任务一睡，接口全卡住了五秒。\n你翻文档才看到那句“阻塞调用不要在 async 上下文里直接用”，于是换成了 `tokio::time::sleep`。", "The moment the timer sleeps, every endpoint freezes for five seconds.\nThe docs finally get through to you — \"don't block inside async\" — and you switch to `tokio::time::sleep`."),
              next: "ch8-012",
              effects: {
                time: 30
              }
            },
            "ch8-011c": {
              speaker: "narrator",
              text: L("CPU 占用 100%，接口全挂。\n你换成 `tokio::time::sleep(...).await`，世界安静了。", "CPU sits at 100% and every endpoint dies.\nYou switch to `tokio::time::sleep(...).await`, and the world goes quiet."),
              next: "ch8-012",
              effects: {
                time: 30
              }
            },
            "ch8-012": {
              speaker: "narrator",
              text: L("最后一块拼图：一个全局缓存。\n你写了 `static CACHE: Mutex<HashMap<String, String>> = ...`，然后在锁里做了一次 `.await`。", "Last piece: a global cache.\nYou write `static CACHE: Mutex<HashMap<String, String>> = ...` and then `.await` while holding the lock."),
              next: "ch8-013",
              effects: {
                time: 30
              }
            },
            "ch8-013": {
              speaker: "system",
              text: L("error: future cannot be sent between threads safely\n  = note: `std::sync::MutexGuard<'_, ...>` cannot be sent between threads safely", "error: future cannot be sent between threads safely\n  = note: `std::sync::MutexGuard<'_, ...>` cannot be sent between threads safely"),
              next: "ch8-014",
              effects: {
                time: 30
              }
            },
            "ch8-014": {
              speaker: "you",
              text: L("“又是 `Send`……这到底是什么意思？”", "\"`Send` again... what does it even mean?\""),
              next: "ch8-015",
              effects: {
                time: 30
              }
            },
            "ch8-015": {
              speaker: "narrator",
              text: L("持有 `MutexGuard` 跨 `.await`，你决定——", "Holding a `MutexGuard` across `.await`. You decide to —"),
              choices: [
                {
                  text: L("在 `.await` 之前结束锁的作用域；需要跨 await 就换 `tokio::sync::Mutex`", "End the lock's scope before `.await`; use `tokio::sync::Mutex` if it must span an await"),
                  next: "ch8-016a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("在 await 前释放了锁", "Released the lock before await"),
                  why: L("`std::sync::Mutex` 的守卫不是 `Send`，不能跟着任务在线程间迁移。要么在 await 前释放锁，要么用异步的 `tokio::sync::Mutex`。", "A `std::sync::Mutex` guard isn't `Send`, so it can't travel between threads with the task. Drop it before the await, or use the async `tokio::sync::Mutex`.")
                },
                {
                  text: L("写 `unsafe impl Send`，强行让编译器闭嘴", "Write `unsafe impl Send` and tell the compiler to shush"),
                  next: "ch8-016b",
                  correct: false,
                  effects: {
                    sanity: -8,
                    time: 30
                  },
                  log: L("用 unsafe impl Send 压下了报错", "Silenced the error with unsafe impl Send"),
                  why: L("锁守卫跨线程是未定义行为。`unsafe impl Send` 只是把错误从编译期推迟到运行期。", "Sending a lock guard across threads is undefined behavior. `unsafe impl Send` only postpones the error from compile time to run time.")
                },
                {
                  text: L("把守卫存进 `static`，让锁一直不释放", "Store the guard in a `static` so the lock never releases"),
                  next: "ch8-016c",
                  correct: false,
                  effects: {
                    sanity: -7,
                    time: 30
                  },
                  log: L("把锁存进了 static", "Stashed the lock in a static"),
                  why: L("锁一直不释放，下一个请求就永远等下去——这是死锁，不是修复。", "A lock that never releases leaves the next request waiting forever. That's a deadlock, not a fix.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch8-016a": {
              speaker: "narrator",
              text: L("你把 `.await` 挪到锁外面，编译通过。\n压测跑了十分钟，没有死锁，没有 panic。", "You move the `.await` outside the lock and it compiles.\nTen minutes of load testing: no deadlock, no panic."),
              next: "ch8-017",
              effects: {
                time: 30
              }
            },
            "ch8-016b": {
              speaker: "narrator",
              text: L("程序在高并发下偶发死锁，日志里两个线程互相等待。\n你删掉 `unsafe impl Send`，改用 `tokio::sync::Mutex`，问题消失。", "Under load the program deadlocks now and then; the log shows two threads waiting on each other.\nYou remove `unsafe impl Send`, switch to `tokio::sync::Mutex`, and it goes away."),
              next: "ch8-017",
              effects: {
                time: 30
              }
            },
            "ch8-016c": {
              speaker: "narrator",
              text: L("第二个请求进来就再也没返回。\n你看着 `static` 里那个永远不释放的锁，终于明白了什么叫死锁。你把锁改回局部作用域。", "The second request never returns.\nStaring at the lock in the `static` that never releases, you finally understand deadlock. You move the lock back into a local scope."),
              next: "ch8-017",
              effects: {
                time: 30
              }
            },
            "ch8-017": {
              speaker: "narrator",
              text: L("异步写完了。`cargo run` 之后，接口响应稳定在 12 毫秒，旧后端是 400 毫秒。\n你决定把它真正发布出去。", "Async is done. After `cargo run`, responses hold at 12 ms; the old backend took 400 ms.\nYou decide to ship it for real."),
              next: "ch8-end",
              effects: {
                time: 30
              }
            },
            "ch8-end": {
              type: "chapterEnd",
              effects: {
                time: 30
              }
            }
          }
        },
    /* ============================================================
     * CHAPTER 9 — Shipping It  (510 min)
     * ============================================================ */
    {
          id: "ch9",
          number: "09",
          title: L("发布", "Shipping It"),
          tagline: L("在我电脑上能跑。", "It works on my machine."),
          goal: L("编出 release 版，让它能在别人的电脑上跑起来。", "Build the release binary and make it run on someone else's machine."),
          status: "ready",
          minutes: 510,
          start: "ch9-001",
          complete: {
            title: L("在别人电脑上跑起来了。", "It runs on someone else's machine."),
            text: L("一个 exe，一份说明，一个仓库。\n接下来，是把它放到一台真正的服务器上。", "One exe, one README, one repository.\nNext: put it on a real server.")
          },
          nodes: {
            "ch9-001": {
              speaker: "narrator",
              text: L("`cargo build --release`。终端滚了两分钟，最后一行：\n`Finished release profile [optimized] target(s) in 1m 48s`", "`cargo build --release`. The terminal scrolls for two minutes, then:\n`Finished release profile [optimized] target(s) in 1m 48s`"),
              next: "ch9-002",
              effects: {
                time: 30
              }
            },
            "ch9-002": {
              speaker: "you",
              text: L("“好了，exe 在哪？”", "\"Great, where's the exe?\""),
              next: "ch9-003",
              effects: {
                time: 30
              }
            },
            "ch9-003": {
              speaker: "narrator",
              text: L("找可执行文件，你决定——", "To find the executable, you decide to —"),
              choices: [
                {
                  text: L("去 `target/release/` 下找 `backend.exe`", "Look in `target/release/` for `backend.exe`"),
                  next: "ch9-004a",
                  correct: true,
                  effects: {
                    sanity: 4,
                    time: 30
                  },
                  log: L("在 target/release 找到了 exe", "Found the exe in target/release"),
                  why: L("`--release` 把产物放在 `target/release/`，调试版在 `target/debug/`。两个目录里的同名文件大小能差十倍。", "`--release` puts output in `target/release/`; debug builds go to `target/debug/`. The same filename can differ tenfold in size.")
                },
                {
                  text: L("用 `target/debug/backend.exe`，反正也能跑", "Use `target/debug/backend.exe`, it runs fine"),
                  next: "ch9-004b",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 30
                  },
                  log: L("用了 debug 版的 exe", "Used the debug binary"),
                  why: L("debug 版没优化，慢好几倍，还带着调试信息，体积也大。发布就该用 release 产物。", "Debug builds are unoptimized, several times slower, and carry debug info and extra size. Ship the release build.")
                },
                {
                  text: L("在 `src/` 里找，以为 exe 和源码放一起", "Look in `src/`, assuming the exe sits beside the source"),
                  next: "ch9-004c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 30
                  },
                  log: L("在 src 里找 exe", "Looked for the exe in src"),
                  why: L("cargo 的产物永远在 `target/` 里，`src/` 只有源码。", "Cargo always writes artifacts to `target/`; `src/` holds only source.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch9-004a": {
              speaker: "narrator",
              text: L("`backend.exe`，4.2 MB。你双击它，一个黑色控制台窗口一闪而过——因为它是服务，不是桌面程序。", "`backend.exe`, 4.2 MB. You double-click it and a black console window flashes by — it's a service, not a desktop app."),
              next: "ch9-005",
              effects: {
                time: 30
              }
            },
            "ch9-004b": {
              speaker: "narrator",
              text: L("你拿着 `debug/backend.exe` 测了一下，响应 80 毫秒，比 release 慢六倍。\n你回到 `target/release/`，找到了真正的那个。", "You test `debug/backend.exe`: 80 ms responses, six times slower than release.\nYou go back to `target/release/` and find the real one."),
              next: "ch9-005",
              effects: {
                time: 30
              }
            },
            "ch9-004c": {
              speaker: "narrator",
              text: L("`src/` 里当然没有 exe。你打开 `target/`，在 `release/` 里找到了 `backend.exe`。", "Of course there's no exe in `src/`. You open `target/` and find `backend.exe` in `release/`."),
              next: "ch9-005",
              effects: {
                time: 30
              }
            },
            "ch9-005": {
              speaker: "narrator",
              text: L("你把它压缩成 zip，发给朋友：\n“帮我试试，我写的后端。”", "You zip it and send it to a friend:\n\"Try this, it's the backend I wrote.\""),
              next: "ch9-006",
              effects: {
                time: 30
              }
            },
            "ch9-006": {
              speaker: "narrator",
              text: L("十分钟后朋友回消息：\n“打不开，说找不到 `VCRUNTIME140.dll`。”", "Ten minutes later your friend replies:\n\"Won't start. Says `VCRUNTIME140.dll` is missing.\""),
              next: "ch9-007",
              effects: {
                time: 30
              }
            },
            "ch9-007": {
              speaker: "you",
              text: L("“DLL？我电脑上明明能跑啊。”", "\"A DLL? It runs fine on my machine.\""),
              next: "ch9-008",
              effects: {
                time: 30
              }
            },
            "ch9-008": {
              speaker: "narrator",
              text: L("朋友缺 DLL，你决定——", "Your friend is missing a DLL. You decide to —"),
              choices: [
                {
                  text: L("在说明里写清安装 VC++ 运行库，或加 `-C target-feature=+crt-static` 静态链接", "Tell them to install the VC++ runtime, or add `-C target-feature=+crt-static`"),
                  next: "ch9-009a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("用 crt-static 静态链接了运行库", "Statically linked the CRT with crt-static"),
                  why: L("MSVC 默认动态链接 VC 运行库，对方电脑没装就会缺 DLL。静态链接 CRT 可以把运行库打进 exe，或者让对方装一次运行库。", "MSVC links the VC runtime dynamically by default, so machines without it lack the DLL. Link the CRT statically to bundle it, or have them install the runtime once.")
                },
                {
                  text: L("把 `C:\\Windows\\System32` 里的 DLL 打包一起发过去", "Zip up the DLLs from `C:\\Windows\\System32` and send them along"),
                  next: "ch9-009b",
                  correct: false,
                  effects: {
                    sanity: -7,
                    time: 30
                  },
                  log: L("打包了系统目录里的 DLL", "Bundled DLLs from the system directory"),
                  why: L("系统 DLL 不能这样分发：有许可问题，版本也不一定兼容，还可能把 64 位 DLL 塞进 32 位进程。", "System DLLs can't be redistributed that way: licensing issues, version mismatches, and you can end up feeding 64-bit DLLs to a 32-bit process.")
                },
                {
                  text: L("让朋友关掉杀毒软件再试", "Tell your friend to turn off their antivirus and try again"),
                  next: "ch9-009c",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 30
                  },
                  log: L("让朋友关掉杀毒软件", "Told your friend to disable antivirus"),
                  why: L("问题不是杀毒软件，是缺少运行库。关杀毒软件解决不了 DLL 缺失，还会让朋友暴露在风险里。", "The problem isn't antivirus, it's a missing runtime. Disabling it won't find the DLL and exposes your friend to real risk.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch9-009a": {
              speaker: "narrator",
              text: L("你在 `.cargo/config.toml` 里加了一行 `rustflags = [\"-C\", \"target-feature=+crt-static\"]`，重新编译。\nexe 变成了 5.8 MB。朋友双击，服务起来了。", "You add `rustflags = [\"-C\", \"target-feature=+crt-static\"]` to `.cargo/config.toml` and rebuild.\nThe exe is now 5.8 MB. Your friend double-clicks it and the server starts."),
              next: "ch9-010",
              effects: {
                time: 30
              }
            },
            "ch9-009b": {
              speaker: "narrator",
              text: L("压缩包变成 300 MB，朋友解压后双击——`0xc000007b`，32 位和 64 位的 DLL 混在一起了。\n你删掉压缩包，改成在说明里写清安装 VC++ 运行库。", "The zip balloons to 300 MB. Your friend unzips and double-clicks: `0xc000007b` — 32-bit and 64-bit DLLs mixed together.\nYou delete the zip and write an install note for the VC++ runtime instead."),
              next: "ch9-010",
              effects: {
                time: 30
              }
            },
            "ch9-009c": {
              speaker: "narrator",
              text: L("朋友关了杀毒软件，程序还是报缺 DLL。他有点不高兴了。\n你这才去查了报错，发现是缺 VC++ 运行库，于是补了一份安装说明。", "Your friend turns off antivirus; the program still reports a missing DLL. He's not thrilled.\nOnly then do you look up the error, find it's the VC++ runtime, and write install instructions."),
              next: "ch9-010",
              effects: {
                time: 30
              }
            },
            "ch9-010": {
              speaker: "narrator",
              text: L("服务终于能在别人的电脑上跑起来了。你准备把整个项目推上 GitHub。", "The server finally runs on someone else's machine. You get ready to push the project to GitHub."),
              next: "ch9-011",
              effects: {
                time: 30
              }
            },
            "ch9-011": {
              speaker: "narrator",
              text: L("推送之前，你决定打包哪些东西——", "Before pushing, you decide what goes in —"),
              choices: [
                {
                  text: L("源码 + `Cargo.toml` + `Cargo.lock` + `README`，不带 `target/`", "Source + `Cargo.toml` + `Cargo.lock` + `README`, without `target/`"),
                  next: "ch9-012a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("只提交了源码和 Cargo.lock", "Committed only the source and Cargo.lock"),
                  why: L("`target/` 是编译产物，几百 MB，随时能重建。`Cargo.lock` 要保留，它锁定依赖版本，别人编译的结果才和你一致。", "`target/` is build output — hundreds of MB and always reproducible. Keep `Cargo.lock`: it pins dependency versions so others build exactly what you built.")
                },
                {
                  text: L("把整个 `target/` 一起打包，省得别人编译", "Bundle the whole `target/` so nobody has to compile"),
                  next: "ch9-012b",
                  correct: false,
                  effects: {
                    sanity: -7,
                    time: 30
                  },
                  log: L("把 target 一起提交了", "Committed target/ too"),
                  why: L("`target/` 有好几个 GB，里面是绝对路径和机器相关的缓存，换台电脑基本不能用。", "`target/` is several GB of absolute paths and machine-specific caches. It's useless on another machine.")
                },
                {
                  text: L("把 `Cargo.lock` 删掉，觉得锁文件没用", "Delete `Cargo.lock` — lockfiles seem pointless"),
                  next: "ch9-012c",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 30
                  },
                  log: L("删掉了 Cargo.lock", "Deleted Cargo.lock"),
                  why: L("对可执行程序来说，`Cargo.lock` 应该提交：它保证每次构建用的都是同一批依赖版本。删掉之后，别人编译出的行为可能和你不一样。", "For binaries, `Cargo.lock` belongs in the repo: it guarantees everyone builds the same dependency versions. Without it, others may get different behavior.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch9-012a": {
              speaker: "narrator",
              text: L("仓库干净：13 个文件，总共 60 KB。\n你给 README 写下第一行：“用 Rust 重写的个人后端。”", "A clean repo: 13 files, 60 KB total.\nYou write the first line of the README: \"A personal backend, rewritten in Rust.\""),
              next: "ch9-013",
              effects: {
                time: 30
              }
            },
            "ch9-012b": {
              speaker: "narrator",
              text: L("你上传了一个 3.4 GB 的仓库，推送卡了半小时，最后被 GitHub 拒绝。\n删掉 `target/` 后，推送两秒完成。", "You upload a 3.4 GB repository. The push hangs for half an hour and GitHub rejects it.\nAfter removing `target/`, the push takes two seconds."),
              next: "ch9-013",
              effects: {
                time: 30
              }
            },
            "ch9-012c": {
              speaker: "narrator",
              text: L("朋友拉下来编译，依赖自动升级到新版本，一个 API 变了，编译失败。\n你把 `Cargo.lock` 加回去，重新提交。", "Your friend clones and builds; dependencies upgrade to newer versions, an API changes, and the build fails.\nYou add `Cargo.lock` back and commit again."),
              next: "ch9-013",
              effects: {
                time: 30
              }
            },
            "ch9-013": {
              speaker: "narrator",
              text: L("代码发出去了。接下来，是把它放到一台真正的服务器上。", "The code is out there. Next: put it on a real server."),
              next: "ch9-end",
              effects: {
                time: 30
              }
            },
            "ch9-end": {
              type: "chapterEnd",
              effects: {
                time: 30
              }
            }
          }
        },
    /* ============================================================
     * CHAPTER 10 — Going Live  (600 min)
     * ============================================================ */
    {
          id: "ch10",
          number: "10",
          title: L("上线", "Going Live"),
          tagline: L("本地能跑只是开始，外网能访问才算上线。", "Working locally is the start. Reachable from the internet is live."),
          goal: L("把后端部署到服务器，让外网真正访问到它。", "Deploy the backend to a server and make it reachable from the internet."),
          status: "ready",
          minutes: 600,
          start: "ch10-001",
          complete: {
            title: L("上线了。访问量：1。", "Live. Traffic: 1."),
            text: L("从装 Git 到把后端放上外网，你走完了整条路。\n那个旧后端，终于可以关掉了。", "From installing Git to putting a backend on the internet, you walked the whole road.\nThe old backend can finally be shut down.")
          },
          nodes: {
            "ch10-001": {
              speaker: "narrator",
              text: L("你买了一台最便宜的云服务器：2 核 2G，Ubuntu 22.04。\n`ssh` 上去，第一件事：`git clone` 自己的仓库，然后 `cargo build --release`。", "You rent the cheapest cloud server: 2 cores, 2 GB RAM, Ubuntu 22.04.\nYou `ssh` in and the first thing you do is `git clone` your repo, then `cargo build --release`."),
              next: "ch10-002",
              effects: {
                time: 30
              }
            },
            "ch10-002": {
              speaker: "system",
              text: L("   Compiling axum v0.7.5\n   Compiling ...\nKilled\n\nerror: could not compile `backend` (bin \"backend\") due to signal: 9, SIGKILL: kill", "   Compiling axum v0.7.5\n   Compiling ...\nKilled\n\nerror: could not compile `backend` (bin \"backend\") due to signal: 9, SIGKILL: kill"),
              next: "ch10-003",
              effects: {
                time: 30
              }
            },
            "ch10-003": {
              speaker: "you",
              text: L("“`Killed`？谁杀的？”", "\"`Killed`? Who killed it?\""),
              next: "ch10-004",
              effects: {
                time: 30
              }
            },
            "ch10-004": {
              speaker: "narrator",
              text: L("服务器上编译被杀，你决定——", "The build is killed on the server. You decide to —"),
              choices: [
                {
                  text: L("加 2 GB swap，用 `cargo build --release -j 1` 重试", "Add 2 GB of swap and retry with `cargo build --release -j 1`"),
                  next: "ch10-005a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("加了 swap 并降低并发", "Added swap and lowered parallelism"),
                  why: L("2 GB 内存编译 axum 会 OOM，内核直接杀进程（SIGKILL）。加 swap、降并发，或者本地编译后上传二进制都行。", "Compiling axum in 2 GB runs out of memory and the kernel kills the process (SIGKILL). Add swap, lower parallelism, or build locally and upload the binary.")
                },
                {
                  text: L("反复重试 `cargo build --release`，赌它这次能过", "Retry `cargo build --release` and hope this time it passes"),
                  next: "ch10-005b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 30
                  },
                  log: L("反复重试编译", "Retried the build repeatedly"),
                  why: L("内存不够是确定性的，重试一百次也是同一个结果，只会浪费更多时间。", "Running out of memory is deterministic. A hundred retries give the same result and waste more time.")
                },
                {
                  text: L("立刻加钱升级到 16 GB 内存的实例", "Immediately pay for a 16 GB instance"),
                  next: "ch10-005c",
                  correct: false,
                  effects: {
                    sanity: -5,
                    time: 30
                  },
                  log: L("升级了服务器配置", "Upgraded the server"),
                  why: L("能解决，但你只是编译一次，不需要为此长期多付十几倍的钱。加 1 GB swap 就够了。", "It works, but you only compile once. You don't need to pay many times more forever; 1 GB of swap is enough.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch10-005a": {
              speaker: "narrator",
              text: L("你加了 2 GB swap，`cargo build --release -j 1` 跑了四十分钟，终于 `Finished`。\n`target/release/backend` 躺在那儿。", "You add 2 GB of swap. `cargo build --release -j 1` runs for forty minutes and finally says `Finished`.\n`target/release/backend` is sitting right there."),
              next: "ch10-006",
              effects: {
                time: 30
              }
            },
            "ch10-005b": {
              speaker: "narrator",
              text: L("你重试了四次，每次都在同一行 `Killed`。\n第五次之前，你终于去搜了那条报错，加了 swap。", "You retry four times, and every time it dies on the same `Killed` line.\nBefore the fifth try, you finally look up the error and add swap."),
              next: "ch10-006",
              effects: {
                time: 30
              }
            },
            "ch10-005c": {
              speaker: "narrator",
              text: L("升级到 16 GB 的实例后，编译十分钟就过了。\n你看着账单，想起其实一个 swap 文件就够。", "On the 16 GB instance the build finishes in ten minutes.\nLooking at the bill, you remember a single swap file would have done."),
              next: "ch10-006",
              effects: {
                time: 30
              }
            },
            "ch10-006": {
              speaker: "narrator",
              text: L("二进制有了。你直接运行它：`./backend`。终端安静地停住了——它在监听 3000 端口。\n你关掉 SSH，服务也跟着停了。", "The binary exists. You run `./backend`. The terminal goes quiet — it's listening on port 3000.\nYou close the SSH session, and the service dies with it."),
              next: "ch10-007",
              effects: {
                time: 30
              }
            },
            "ch10-007": {
              speaker: "you",
              text: L("“得让它在后台跑，还要开机自启。”", "\"It has to run in the background and start on boot.\""),
              next: "ch10-008",
              effects: {
                time: 30
              }
            },
            "ch10-008": {
              speaker: "narrator",
              text: L("让服务常驻，你决定——", "To keep the service alive, you decide to —"),
              choices: [
                {
                  text: L("写一个 `systemd` 服务单元 `backend.service`，`systemctl enable --now backend`", "Write a `systemd` unit `backend.service` and run `systemctl enable --now backend`"),
                  next: "ch10-009a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("用 systemd 托管了服务", "Managed the service with systemd"),
                  why: L("systemd 负责后台运行、开机自启、崩溃重启和日志收集。生产服务都该交给它，而不是挂在 SSH 会话里。", "systemd handles backgrounding, boot start, restart on crash and log collection. Production services belong there, not in an SSH session.")
                },
                {
                  text: L("用 `nohup ./backend &` 挂着，日志写到一个文件里", "Run `nohup ./backend &` with logs in a file"),
                  next: "ch10-009b",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 30
                  },
                  log: L("用 nohup 挂着服务", "Ran the service under nohup"),
                  why: L("`nohup` 能后台跑，但机器重启后不会自动起来，日志没有轮转，崩溃了也没人拉起。", "`nohup` backgrounds it, but it won't come back after a reboot, logs aren't rotated, and nothing restarts it on crash.")
                },
                {
                  text: L("写一个 `while true; do ./backend; done &` 的循环脚本", "Write a `while true; do ./backend; done &` loop"),
                  next: "ch10-009c",
                  correct: false,
                  effects: {
                    sanity: -7,
                    time: 30
                  },
                  log: L("写了 while true 循环脚本", "Wrote a while-true loop script"),
                  why: L("这个循环既不随系统启动，也没法和系统服务统一管理，出问题只能靠 kill。", "That loop doesn't start on boot and can't be managed like a service. When it breaks, you're stuck with kill.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch10-009a": {
              speaker: "narrator",
              text: L("`systemctl enable --now backend`。状态：`active (running)`。\n你重启了一次服务器，服务自己回来了。", "`systemctl enable --now backend`. Status: `active (running)`.\nYou reboot the server once, and the service comes back by itself."),
              next: "ch10-010",
              effects: {
                time: 30
              }
            },
            "ch10-009b": {
              speaker: "narrator",
              text: L("`nohup` 跑了三天。某天服务器重启，服务没回来。\n你登上去才发现，日志文件已经涨到了 4 GB。你换成了 systemd。", "The `nohup` process runs for three days. One day the server reboots and the service doesn't return.\nYou log in and find the log file has grown to 4 GB. You switch to systemd."),
              next: "ch10-010",
              effects: {
                time: 30
              }
            },
            "ch10-009c": {
              speaker: "narrator",
              text: L("循环脚本把 CPU 跑满，日志里全是重复的启动失败。\n你换成了 systemd：`systemctl enable --now backend`。", "The loop pins the CPU and the log is full of repeated startup failures.\nYou switch to systemd: `systemctl enable --now backend`."),
              next: "ch10-010",
              effects: {
                time: 30
              }
            },
            "ch10-010": {
              speaker: "narrator",
              text: L("服务在后台跑着了。你在浏览器里输入 `http://服务器IP:3000/api/users`。", "The service is running in the background. You type `http://server-ip:3000/api/users` into your browser."),
              next: "ch10-011",
              effects: {
                time: 30
              }
            },
            "ch10-011": {
              speaker: "system",
              text: L("This site can't be reached\n服务器IP 拒绝了连接请求。", "This site can't be reached\nserver-ip refused to connect."),
              next: "ch10-012",
              effects: {
                time: 30
              }
            },
            "ch10-012": {
              speaker: "you",
              text: L("“明明 `systemctl status` 是 active 啊！”", "\"But `systemctl status` says active!\""),
              next: "ch10-013",
              effects: {
                time: 30
              }
            },
            "ch10-013": {
              speaker: "narrator",
              text: L("外网连不上，你决定——", "Not reachable from outside. You decide to —"),
              choices: [
                {
                  text: L("看 `journalctl -u backend -n 50`，检查绑定地址和云安全组端口", "Check `journalctl -u backend -n 50`, the bind address and the cloud security group"),
                  next: "ch10-014a",
                  correct: true,
                  effects: {
                    sanity: 5,
                    time: 30
                  },
                  log: L("查了日志和云安全组", "Checked the logs and the security group"),
                  why: L("常见原因就三个：服务绑在 `127.0.0.1`、防火墙没放行、云平台安全组没开。先从日志和绑定地址查起。", "Three usual suspects: the service bound to `127.0.0.1`, a closed firewall, or a closed cloud security group. Start with the logs and bind address.")
                },
                {
                  text: L("猜是代码 bug，把路由和模型重写一遍", "Guess it's a code bug and rewrite the routes and models"),
                  next: "ch10-014b",
                  correct: false,
                  effects: {
                    sanity: -8,
                    time: 30
                  },
                  log: L("重写了路由和模型", "Rewrote the routes and models"),
                  why: L("服务在服务器本机能正常监听，问题出在网络层，不在业务代码。重写代码不会让端口自动打开。", "The service listens fine on the server itself. The problem is the network layer, not business logic. Rewriting code won't open a port.")
                },
                {
                  text: L("让用户直接用 `localhost:3000` 访问", "Tell users to visit `localhost:3000`"),
                  next: "ch10-014c",
                  correct: false,
                  effects: {
                    sanity: -6,
                    time: 30
                  },
                  log: L("让用户访问 localhost", "Told users to use localhost"),
                  why: L("`localhost` 指的是访问者自己的电脑。别人访问 `localhost:3000` 只会连到他们自己的机器。", "`localhost` is the visitor's own computer. Others visiting `localhost:3000` connect to their own machine.")
                }
              ],
              effects: {
                time: 30
              }
            },
            "ch10-014a": {
              speaker: "narrator",
              text: L("`journalctl` 显示 `listening on 0.0.0.0:3000`——绑定没问题。\n你打开云控制台的安全组，把 TCP 3000 放行，刷新浏览器。\nJSON 出现了：`[{\"id\":1,\"name\":\"alice\"}]`", "`journalctl` shows `listening on 0.0.0.0:3000` — binding is fine.\nYou open the cloud console's security group, allow TCP 3000, and refresh.\nJSON appears: `[{\"id\":1,\"name\":\"alice\"}]`"),
              next: "ch10-015",
              effects: {
                time: 30
              }
            },
            "ch10-014b": {
              speaker: "narrator",
              text: L("你重写了两小时路由，重新部署，还是连不上。\n最后打开云控制台，发现安全组里 3000 端口根本没放行。放行之后，JSON 立刻出现了。", "You spend two hours rewriting routes, redeploy, and still can't connect.\nFinally you open the cloud console: port 3000 was never allowed in the security group. With it open, JSON appears at once."),
              next: "ch10-015",
              effects: {
                time: 30
              }
            },
            "ch10-014c": {
              speaker: "narrator",
              text: L("朋友回你：“我访问 `localhost` 看到的是我自己的路由器后台。”\n你终于明白 `localhost` 是每台机器自己的地址，去安全组放行了 3000 端口。", "Your friend replies: \"`localhost` shows me my own router admin page.\"\nYou finally get that `localhost` means each machine itself, and open port 3000 in the security group."),
              next: "ch10-015",
              effects: {
                time: 30
              }
            },
            "ch10-015": {
              speaker: "narrator",
              text: L("你写了一个 `/health` 接口，返回 `{\"status\":\"ok\"}`。\n第一次，它属于外网。", "You add a `/health` endpoint returning `{\"status\":\"ok\"}`.\nFor the first time, it belongs to the internet."),
              next: "ch10-016",
              effects: {
                time: 30
              }
            },
            "ch10-016": {
              speaker: "narrator",
              text: L("深夜，你关掉电脑前看了一眼访问日志：\n`GET /api/users 200`\n`GET /health 200`\n\n访问量：1。你自己。\n但它是你的后端，用 Rust 写的。\n—— 全剧终 ——", "Late at night, before shutting down, you glance at the access log:\n`GET /api/users 200`\n`GET /health 200`\n\nTraffic: 1. You.\nBut it's your backend, written in Rust.\n— THE END —"),
              next: "ch10-end",
              effects: {
                time: 30
              }
            },
            "ch10-end": {
              type: "chapterEnd",
              effects: {
                time: 30
              }
            }
          }
        }
    /* __CHAPTERS_3_10_END__ */
  ],

  endings: {
    good: {
      title: L("通关：后端上线了！", "CLEARED: The Backend Is Live!"),
      body: L(
        "十章全部通关。从装 Git 到用 Rust 重写自己的 Web 后端，它真的上线了。\n总耗时：{hours}。你决定明天再写文档。",
        "All ten chapters cleared. From installing Git to rewriting your web backend in Rust, it's actually live.\nTotal time: {hours}. You decide to write the docs tomorrow."
      )
    },
    bad: {
      title: L("坏结局：未通关", "BAD ENDING: Not Cleared"),
      body: L(
        "代码写完了，服务也跑起来了，后面的章节照样解锁了。\n{reason}\n按规则，坏结局只能解锁后面的章节，不能通关。回到选关，把每一章都打通。",
        "The code is written, the service runs, and later chapters unlocked anyway.\n{reason}\nBy the rules, a bad ending unlocks later chapters but cannot clear the game. Go back to chapter select and clear every chapter."
      )
    }
  }
};
