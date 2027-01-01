/* UNLUCKY RUST — Chinese data.
 * Plain JSON payload wrapped in a single assignment so the game also runs from file://.
 * Edit only the JSON below; both language files must keep the same keys. */
window.UNLUCKY_DATA_ZH = {
  "meta": {
    "title": "倒霉 Rust 历险记",
    "subtitle": "装个 Git，再装个 Rust，然后用 Rust 重写自己的后端。",
    "version": "0.4.0"
  },
  "ui": {
    "brandSub": "倒霉 Rust 历险记",
    "startEyebrow": "一个关于错误决定的对话游戏",
    "startSub": "你只是想用 Rust 重写自己的 Web 后端。\n然后你发现，第一步是装 Git。",
    "start": "开始游戏",
    "selectChapter": "选择章节",
    "continue": "继续冒险",
    "newGame": "从头再来",
    "startNote": "无需安装 · 浏览器直接打开 · 进度自动存在浏览器里",
    "clearedBadge": "已通关",
    "selectEyebrow": "选关",
    "selectTitle": "今天先折腾哪一章？",
    "selectSub": "选错会失败，但失败也会解锁下一章。十五章全部通关，游戏才算通关。",
    "progressLabel": "通关进度",
    "overallCleared": "游戏已通关",
    "overallNotCleared": "尚未通关",
    "locked": "未解锁",
    "unlocked": "可挑战",
    "statusCleared": "已通关",
    "statusFailed": "上次失败",
    "playChapter": "开始本章",
    "replayChapter": "重玩本章",
    "lockedHint": "先完成上一章",
    "confirmSelect": "开始本章会覆盖当前未完成的冒险，确定吗？",
    "back": "返回",
    "chapter": "章节",
    "sanity": "理智",
    "time": "耗时",
    "objective": "当前目标",
    "logLabel": "折腾记录",
    "noLog": "还没有折腾记录。\n你的每一个选择都会留在这里。",
    "continueBtn": "继续",
    "chapterIntro": "章节开始",
    "enterChapter": "进入章节",
    "goal": "本章目标",
    "readyBadge": "完整可玩",
    "chapterComplete": "章节完成",
    "chapterFailed": "章节失败",
    "nextChapter": "下一章",
    "unlockNext": "解锁下一章",
    "viewGoodEnding": "查看好结局",
    "viewBadEnding": "查看坏结局",
    "endingEyebrow": "结局",
    "endingAgain": "再折腾一次",
    "endingSelect": "选择章节",
    "endingTitle": "回到标题",
    "endingCommand": "折腾了这么久，你终于看到了这些字：",
    "mistakes": "失误",
    "clearStatus": "通关状态",
    "cleared": "已通关",
    "notCleared": "未通关",
    "unlockedNext": "已解锁下一章，但本次冒险无法通关。",
    "runFailedNote": "本次冒险无法通关，但你可以查看坏结局。",
    "perfectChapter": "本章全对。",
    "badReasonMistakes": "本次冒险中你选错了 **{mistakes}** 次。",
    "badReasonMissing": "还没有通关的章节：**{chapters}**。",
    "chapterPassedNotCleared": "本章全对，但还有别的章节没有通关，所以还是无法通关。",
    "mistakeWhyLabel": "错在哪",
    "themeToDark": "切换到深色模式",
    "themeToLight": "切换到白色模式",
    "chapterMistakesLabel": "本章的失误",
    "endingMistakesLabel": "错在哪里",
    "endingNoMistakes": "本次冒险没有选错，但还有章节没有通关。",
    "yourChoice": "你选了",
    "correctChoice": "正确答案",
    "endingMissing": "还没通关的章节",
    "menuSelect": "选择章节",
    "menuRestart": "重新开始",
    "settingsGame": "当前冒险",
    "confirmNew": "从头开始会覆盖当前存档。确定吗？",
    "confirmRestart": "确定要重新开始吗？当前进度会被覆盖。",
    "windowTitle": "unlucky-rust.exe — 第 {n} 章",
    "keyboardHint": "数字键选择 · Enter 继续",
    "saved": "自动存档",
    "settings": "设置",
    "settingsEyebrow": "选项",
    "settingsLanguage": "语言",
    "settingsTheme": "主题",
    "themeLight": "白色",
    "themeDark": "深色",
    "settingsProgress": "进度",
    "resetProgressHint": "清除所有章节解锁、通关记录和当前存档。语言与主题设置会保留。",
    "resetProgress": "重置所有进度",
    "confirmResetProgress": "确定要重置所有进度吗？所有章节会重新锁定，当前冒险也会被清除。",
    "settingsClose": "关闭设置",
    "settingsDone": "完成"
  },
  "cast": {
    "narrator": {
      "label": "旁白",
      "tone": "narrator"
    },
    "you": {
      "label": "你",
      "tone": "you"
    },
    "system": {
      "label": "系统",
      "tone": "system"
    },
    "claude": {
      "label": "Claude",
      "tone": "claude"
    },
    "kaspersky": {
      "label": "卡巴斯基",
      "tone": "kaspersky"
    },
    "fake": {
      "label": "假 Claude",
      "tone": "fake"
    }
  },
  "chapters": [
    {
      "id": "ch1",
      "number": "01",
      "title": "install, Git",
      "tagline": "你只是想装个 Git。真的。",
      "goal": "在 Windows 上装好 Git——无论要花多久。",
      "status": "ready",
      "minutes": 505,
      "start": "ch1-001",
      "complete": {
        "title": "Git 装好了，用时八小时。",
        "text": "从 Linux 版 Git 到一只挖矿的猫，你把这辈子能踩的坑一次踩完了。\n明天，你终于可以开始学 Rust 了。"
      },
      "screens": {
        "ch1-003": {
          "app": "browser",
          "badge": "WEB",
          "title": "Git — 下载",
          "url": "https://git-scm.com/downloads",
          "lines": [
            [
              "out",
              "Git — Downloads"
            ],
            [
              "ok",
              "▸ Download for Linux   ← 又大又绿"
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
              "（第二行以后的内容你没看）"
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
              "aria2 : 无法将“aria2”项识别为 cmdlet、函数、脚本文件或可运行程序的名称。"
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
              "aria2c: 无法识别的选项 'dl'"
            ],
            [
              "dim",
              "用法: aria2c [选项]... [URI]..."
            ],
            [
              "dim",
              "下载中止。"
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
              "ERROR: 无法下载网页: HTTP Error 404: Not Found"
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
              "安装 Claude Code（免费版 v2）"
            ],
            [
              "warn",
              "☑ 请先同意安装 3 个浏览器工具栏"
            ],
            [
              "dim",
              "☐ 不同意"
            ],
            [
              "ok",
              "▸ 同意"
            ]
          ]
        },
        "ch1-023": {
          "app": "taskmgr",
          "badge": "CPU",
          "title": "任务管理器",
          "lines": [
            [
              "out",
              "名称                    CPU    内存"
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
              "后台进程：17 个不认识的进程"
            ]
          ]
        },
        "ch1-025": {
          "app": "security",
          "badge": "AV",
          "title": "卡巴斯基 — 全盘扫描",
          "lines": [
            [
              "bar",
              "100% 全盘扫描"
            ],
            [
              "err",
              "检测到 47 个威胁"
            ],
            [
              "dim",
              "46 个来自 Claude_Code_Setup_Free_v2.exe"
            ],
            [
              "dim",
              "1 个来自 另一个杀毒软件"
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
              "错误: 未找到 Node.js 18+。"
            ],
            [
              "err",
              "错误: 未找到 npm。"
            ],
            [
              "err",
              "错误: 系统环境不完整。"
            ],
            [
              "dim",
              "按任意键关闭此窗口……"
            ]
          ]
        },
        "ch1-043": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>CMD"
            ],
            [
              "err",
              "'CMD' 不是内部或外部命令，也不是可运行的程序"
            ],
            [
              "err",
              "或批处理文件。"
            ]
          ]
        },
        "ch1-046": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>cmd"
            ],
            [
              "dim",
              "Microsoft Windows [版本 10.0.26100.2161]"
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
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>cmd"
            ],
            [
              "dim",
              "Microsoft Windows [版本 10.0.26100.2161]"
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
              "✻ 你好！我是 Claude Code。"
            ],
            [
              "out",
              "我可以帮你写代码、改 bug、装 Git——"
            ],
            [
              "cmd",
              "> 请问今天想做什么？"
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
              "> 帮我装 Git。要能用的那种。"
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
              "> 帮我装 Git"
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
              "申诉成功。"
            ],
            [
              "ok",
              "您的账户已恢复。"
            ],
            [
              "dim",
              "感谢您的耐心。"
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
              "> 帮我装 Git"
            ],
            [
              "bar",
              "63% 正在安装 Git"
            ],
            [
              "dim",
              "已用时 3:00:00"
            ]
          ]
        },
        "ch1-065": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
              "> 这个版本太老了，帮我更新。"
            ],
            [
              "bar",
              "99% 正在更新 Git"
            ],
            [
              "dim",
              "已用时 4:00:00"
            ]
          ]
        },
        "ch1-072": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
        },
        "ch1-005a": {
          "app": "dialog",
          "badge": "WIN",
          "title": "你要如何打开这个文件？",
          "lines": [
            [
              "dim",
              "git（.run 文件）"
            ],
            [
              "out",
              "在 Microsoft Store 中查找应用"
            ],
            [
              "ok",
              "始终使用此应用打开 .run 文件"
            ],
            [
              "dim",
              "（你盯着它看了三秒）"
            ]
          ]
        },
        "ch1-005c": {
          "app": "explorer",
          "badge": "EXPLORER",
          "title": "C:\\ — 文件资源管理器",
          "lines": [
            [
              "out",
              "本地磁盘 (C:) > git"
            ],
            [
              "dim",
              "git（无法打开）"
            ],
            [
              "warn",
              "右键 → 以管理员身份运行：没有反应"
            ],
            [
              "dim",
              "Windows 甚至没有报错"
            ]
          ]
        },
        "ch1-011a": {
          "app": "powershell",
          "badge": "PS",
          "title": "Windows PowerShell",
          "lines": [
            [
              "cmd",
              "PS C:\\Users\\you> aria2c --version"
            ],
            [
              "ok",
              "aria2 version 1.37.0"
            ],
            [
              "dim",
              "PS C:\\Users\\you> ▊"
            ]
          ]
        },
        "ch1-011b": {
          "app": "desktop",
          "badge": "PC",
          "title": "正在重新启动",
          "lines": [
            [
              "out",
              "正在重新启动……"
            ],
            [
              "dim",
              "请不要关闭计算机"
            ],
            [
              "err",
              "开机用时 4 分钟"
            ],
            [
              "dim",
              "aria2 依然不存在"
            ]
          ]
        },
        "ch1-011c": {
          "app": "browser",
          "badge": "WEB",
          "title": "下载 win99999.exe",
          "url": "https://git.com/win99999.exe",
          "lines": [
            [
              "warn",
              "此文件可能会损害你的设备"
            ],
            [
              "out",
              "保留 | 丢弃"
            ],
            [
              "ok",
              "已下载：win99999.exe"
            ],
            [
              "dim",
              "（你关掉了浏览器）"
            ]
          ]
        },
        "ch1-015": {
          "app": "browser",
          "badge": "WEB",
          "title": "dl 下载器 - 搜索",
          "url": "https://www.bing.com/search?q=dl+下载器",
          "lines": [
            [
              "out",
              "搜索结果"
            ],
            [
              "ok",
              "yt-dlp · GitHub"
            ],
            [
              "dim",
              "一个 youtube-dl 的分支：命令行视频下载器"
            ],
            [
              "dim",
              "（不是下载器，是视频下载器）"
            ]
          ]
        },
        "ch1-016": {
          "app": "powershell",
          "badge": "PS",
          "title": "Windows PowerShell",
          "lines": [
            [
              "cmd",
              "PS C:\\Users\\you> yt-dlp git.com/win99999.exe"
            ],
            [
              "dim",
              "yt-dlp: 正在解析……"
            ]
          ]
        },
        "ch1-020a": {
          "app": "browser",
          "badge": "WEB",
          "title": "Claude Code 下载 - 搜索",
          "url": "https://www.bing.com/search?q=Claude+Code+下载",
          "lines": [
            [
              "out",
              "搜索结果"
            ],
            [
              "ok",
              "官方下载 · 免费版 v2"
            ],
            [
              "warn",
              "广告"
            ],
            [
              "dim",
              "Claude_Code_Setup_Free_v2.exe · 180 MB"
            ]
          ]
        },
        "ch1-020c": {
          "app": "browser",
          "badge": "WEB",
          "title": "Claude Code 怎么装 - 搜索",
          "url": "https://www.bing.com/search?q=Claude+Code+怎么装",
          "lines": [
            [
              "out",
              "搜索结果"
            ],
            [
              "ok",
              "官方下载 · 免费版 v2"
            ],
            [
              "warn",
              "广告"
            ],
            [
              "dim",
              "Claude_Code_Setup_Free_v2.exe · 180 MB"
            ]
          ]
        },
        "ch1-028": {
          "app": "browser",
          "badge": "WEB",
          "title": "Claude Code 下载 - 搜索",
          "url": "https://www.bing.com/search?q=Claude+Code+下载",
          "lines": [
            [
              "out",
              "搜索结果"
            ],
            [
              "ok",
              "Claude Code · 官方文档"
            ],
            [
              "dim",
              "claude.ai/code · 命令行工具"
            ],
            [
              "warn",
              "广告 · Claude_Code_Setup_Free_v2.exe"
            ]
          ]
        },
        "ch1-029a": {
          "app": "browser",
          "badge": "WEB",
          "title": "Claude Code · 官方文档",
          "url": "https://claude.ai/code",
          "lines": [
            [
              "out",
              "Claude Code"
            ],
            [
              "ok",
              "npm install -g @anthropic-ai/claude-code"
            ],
            [
              "dim",
              "Download for Windows · 命令行工具"
            ],
            [
              "dim",
              "（没有螃蟹，也没有工具栏）"
            ]
          ]
        },
        "ch1-031": {
          "app": "desktop",
          "badge": "PC",
          "title": "开始菜单 — 搜索",
          "lines": [
            [
              "out",
              "搜索: Claude"
            ],
            [
              "dim",
              "没有找到应用"
            ],
            [
              "dim",
              "最近搜索: Claude Code 下载"
            ],
            [
              "dim",
              "（桌面也没有图标）"
            ]
          ]
        },
        "ch1-035": {
          "app": "browser",
          "badge": "WEB",
          "title": "Rust 官方文档",
          "url": "https://doc.rust-lang.org/",
          "lines": [
            [
              "out",
              "Rust 程序设计语言"
            ],
            [
              "ok",
              "Windows 用户请先安装 Git for Windows"
            ],
            [
              "dim",
              "下一步：安装 rustup"
            ]
          ]
        },
        "ch1-038": {
          "app": "browser",
          "badge": "WEB",
          "title": "Claude Code 图标 - Google 搜索",
          "url": "https://www.google.com/search?q=Claude+Code+图标",
          "lines": [
            [
              "out",
              "搜索结果"
            ],
            [
              "ok",
              "Claude Code 是命令行工具，请在终端中输入 claude 启动。"
            ],
            [
              "dim",
              "（原来它不需要图标）"
            ]
          ]
        },
        "ch1-039": {
          "app": "desktop",
          "badge": "PC",
          "title": "Windows 桌面 — 右键菜单",
          "lines": [
            [
              "out",
              "查看"
            ],
            [
              "out",
              "排序方式"
            ],
            [
              "out",
              "刷新"
            ],
            [
              "ok",
              "在终端中打开"
            ],
            [
              "dim",
              "Win + R  →  cmd  也可以"
            ]
          ]
        },
        "ch1-040a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>claude"
            ],
            [
              "dim",
              "（窗口一闪而过）"
            ]
          ]
        },
        "ch1-040b": {
          "app": "desktop",
          "badge": "PC",
          "title": "正在重新启动",
          "lines": [
            [
              "out",
              "正在重新启动……"
            ],
            [
              "dim",
              "请不要关闭计算机"
            ],
            [
              "err",
              "开机用时 4 分钟"
            ]
          ]
        },
        "ch1-040c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>Git"
            ],
            [
              "err",
              "'Git' 不是内部或外部命令，也不是可运行的程序"
            ],
            [
              "err",
              "或批处理文件。"
            ],
            [
              "dim",
              "C:\\Users\\you>claude"
            ]
          ]
        },
        "ch1-067": {
          "app": "browser",
          "badge": "WEB",
          "title": "Git 1.8.3 发布日期 - Google 搜索",
          "url": "https://www.google.com/search?q=git+1.8.3+release+date",
          "lines": [
            [
              "out",
              "搜索结果"
            ],
            [
              "ok",
              "Git 1.8.3 — 2013 年 5 月"
            ],
            [
              "dim",
              "（十二年前）"
            ]
          ]
        },
        "ch1-068": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "cmd",
              "> 这个版本太老了，帮我更新。"
            ],
            [
              "ok",
              "好的，我来更新 Git。"
            ],
            [
              "dim",
              "请稍等，这可能需要一点时间。"
            ]
          ]
        },
        "ch1-071": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>git --version"
            ],
            [
              "dim",
              "▊"
            ]
          ]
        }
      },
      "nodes": {
        "ch1-001": {
          "speaker": "narrator",
          "text": "一台全新的电脑。桌面干净得像刚格式化过，空气里飘着“从零开始”的味道。\n你打开 Rust 官方文档，准备大干一场。文档第一页写着：先安装 Git。",
          "next": "ch1-002"
        },
        "ch1-002": {
          "speaker": "you",
          "text": "“装个 Git 而已，能有多难？”",
          "next": "ch1-003"
        },
        "ch1-003": {
          "speaker": "narrator",
          "text": "你打开浏览器，搜索 `Git 下载`。第一个按钮又大又绿，写着 `Download for Linux`。\n你没有犹豫，甚至没有往下看第二行。",
          "next": "ch1-004"
        },
        "ch1-004": {
          "speaker": "narrator",
          "text": "下载完成后，你决定——",
          "choices": [
            {
              "text": "双击安装，看看它到底能不能跑",
              "next": "ch1-005a",
              "correct": true,
              "effects": {
                "sanity": 0,
                "time": 5
              },
              "log": "双击安装了 Git for Linux",
              "why": "先双击，才能看到它到底是什么——结果 Windows 根本不认识 `.run` 文件。"
            },
            {
              "text": "直接拖进 C 盘，主打一个果断",
              "next": "ch1-005c",
              "correct": false,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "把 Linux 版 Git 拖进了 C 盘",
              "why": "把 Linux 版的程序拖进 C 盘并不会让它变成 Windows 程序。它只会安静地躺在那儿，连报错都懒得给你。"
            }
          ]
        },
        "ch1-005a": {
          "speaker": "narrator",
          "text": "安装包解压出一堆文件，其中一个叫 `git`。你双击它，Windows 弹出熟悉的对话框：\n“你要如何打开这个文件？”\n你盯着 `.run` 后缀看了三秒，又看了看屏幕右下角的 Windows 徽标。",
          "next": "ch1-006"
        },
        "ch1-005c": {
          "speaker": "narrator",
          "text": "你把压缩包拖进 C 盘根目录，像把大象塞进冰箱。\n解压出来的 `git` 双击没反应，右键“以管理员身份运行”也没反应。Windows 甚至懒得报错。",
          "next": "ch1-006"
        },
        "ch1-006": {
          "speaker": "you",
          "text": "“……等等。我的系统是 Windows？”",
          "next": "ch1-007"
        },
        "ch1-007": {
          "speaker": "narrator",
          "text": "你决定用命令行解决问题。你打开 PowerShell，深吸一口气，输入了你在网上见过的神秘咒语：\n`aria2 dl git.com/win99999.exe`\n然后自信地按下回车。",
          "next": "ch1-008"
        },
        "ch1-008": {
          "speaker": "narrator",
          "text": "PowerShell 把那行命令读了三遍，然后理直气壮地告诉你：它不认识 `aria2`。",
          "next": "ch1-009"
        },
        "ch1-009": {
          "speaker": "you",
          "text": "“原来如此。我没装 aria2。”",
          "next": "ch1-010"
        },
        "ch1-010": {
          "speaker": "narrator",
          "text": "问题定位得很快。接下来——",
          "choices": [
            {
              "text": "安装 aria2，然后原样再输一遍",
              "next": "ch1-011a",
              "correct": true,
              "effects": {
                "sanity": -3,
                "time": 5
              },
              "log": "安装了 aria2，并原样重试",
              "why": "报错说找不到 `aria2`，那就先把 aria2 装上，再原样重试，才能验证问题到底出在哪。"
            },
            {
              "text": "重启电脑，说不定就好了",
              "next": "ch1-011b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "先重启了电脑，然后才安装 aria2",
              "why": "重启电脑不会凭空装出 aria2。重启完它还是不存在，你只是多花了四分钟。"
            },
            {
              "text": "不装了，我命由我不由天",
              "next": "ch1-011c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "试图用浏览器下载，犹豫半天又关掉了",
              "why": "命令行的报错还没解决就换浏览器，只会把问题从一个坑带到另一个坑——比如那个来路不明的 `win99999.exe`。"
            }
          ]
        },
        "ch1-011a": {
          "speaker": "narrator",
          "text": "你下载了 aria2，解压，配置环境变量，重启终端，一气呵成。\n然后你输入了完全相同的命令：`aria2 dl git.com/win99999.exe`。",
          "next": "ch1-012"
        },
        "ch1-011b": {
          "speaker": "narrator",
          "text": "你重启了电脑。开机花了四分钟，`aria2` 依然不存在。\n你只好老老实实下载 aria2，配置环境变量，然后把原来那条命令又输了一遍：`aria2 dl git.com/win99999.exe`。",
          "next": "ch1-012"
        },
        "ch1-011c": {
          "speaker": "narrator",
          "text": "你打开浏览器，点了下载。浏览器问你要不要保留 `win99999.exe`。\n你犹豫了。这个名字听起来像“赢了九万九千九百九十九次”，又像“Windows 九九九”。\n你关掉浏览器，决定还是相信命令行。",
          "next": "ch1-012"
        },
        "ch1-012": {
          "speaker": "narrator",
          "text": "装是装上了，可这次轮到 `aria2c` 挑刺：它把 `dl` 当成了一个选项，然后礼貌地拒绝执行。",
          "next": "ch1-013"
        },
        "ch1-013": {
          "speaker": "you",
          "text": "“怎么又失败了？我明明已经装了 aria2……哦，是 `aria2c`，不是 `aria2`？”",
          "next": "ch1-014"
        },
        "ch1-014": {
          "speaker": "narrator",
          "text": "你盯着报错，陷入沉思。",
          "choices": [
            {
              "text": "搜索 `dl 下载器`",
              "next": "ch1-015",
              "correct": true,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "搜索“dl 下载器”，发现了 yt-dlp",
              "why": "命令里的 `dl` 在 aria2 里根本不存在，先搞清楚它到底是什么，再往下走。"
            },
            {
              "text": "再原样输一遍，万一这次成了呢",
              "next": "ch1-014b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "又原样输了一遍，报错一字不差",
              "why": "同一条命令、同一个报错，再输一遍不会变成不同的结果。"
            },
            {
              "text": "把 `aria2` 改名成 `aria2c` 试试",
              "next": "ch1-014c",
              "correct": false,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "试图把 aria2 改名成 aria2c",
              "why": "把 `aria2c.exe` 改名成 `dl.exe` 只会让终端认识 `dl`，但参数还是不合法——问题不在名字。"
            }
          ]
        },
        "ch1-014b": {
          "speaker": "narrator",
          "text": "你又输了一遍。报错一字不差。\n你终于决定去搜索 `dl 下载器`。",
          "next": "ch1-015"
        },
        "ch1-014c": {
          "speaker": "narrator",
          "text": "你把 aria2 文件夹里的 `aria2c.exe` 复制了一份，改名成 `aria2.exe`，再改名叫 `dl.exe`。\n终端终于认识了命令，然后告诉你：`dl: 无法识别的选项 'git.com/win99999.exe'`。\n你决定去搜索 `dl 下载器`。",
          "next": "ch1-015"
        },
        "ch1-015": {
          "speaker": "narrator",
          "text": "搜索结果显示，有个项目叫 `yt-dlp`。你盯着名字看了两秒：\n`dl`。Download。下载器。\n“原来你才是真正的下载器。”",
          "next": "ch1-016"
        },
        "ch1-016": {
          "speaker": "narrator",
          "text": "你输入了：`yt-dlp git.com/win99999.exe`\n这一次，终端没有说找不到命令。它认真地想了一会儿，然后报错了。",
          "next": "ch1-017"
        },
        "ch1-017": {
          "speaker": "narrator",
          "text": "终端又认真想了两秒，然后吐出一片红字——它连这个网址都不认。",
          "next": "ch1-018"
        },
        "ch1-018": {
          "speaker": "you",
          "text": "“至少它认识 `https://`。这算进步吧？”",
          "next": "ch1-019"
        },
        "ch1-019": {
          "speaker": "narrator",
          "text": "你决定换个思路。",
          "choices": [
            {
              "text": "搜索“Claude Code 下载”",
              "next": "ch1-020a",
              "correct": true,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "下载了 Claude Code（看起来像真的）",
              "why": "yt-dlp 是用来下视频的，不是下载器。换条路，去搜 Claude Code。"
            },
            {
              "text": "继续和 yt-dlp 死磕，换个地址再试",
              "next": "ch1-019b",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "和 yt-dlp 死磕了三轮，才放弃",
              "why": "`git.com/win99999.exe` 是一个网页，不是可下载的文件。换地址也改变不了这一点。"
            },
            {
              "text": "问问别人",
              "next": "ch1-020c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 5
              },
              "log": "问了别人，别人让你问 Claude",
              "why": "问别人得到的是“你问 Claude 啊”——绕了一圈还是回到搜索。直接搜更快。"
            }
          ]
        },
        "ch1-019b": {
          "speaker": "narrator",
          "text": "你把地址换成 `https://git.com/win99999.exe`，又试了一次。\n`yt-dlp` 依然拒绝下载这个网页。你不信邪，又换了三个地址，得到三个不同的报错。\n你终于放弃了，转而去搜索 Claude Code。",
          "next": "ch1-020a"
        },
        "ch1-020a": {
          "speaker": "narrator",
          "text": "你搜索 `Claude Code 下载`，点开第一个结果。页面顶部写着 `官方下载`，旁边有一个小小的 `广告` 标签。\n你只看见了前四个字。",
          "next": "ch1-021"
        },
        "ch1-020c": {
          "speaker": "narrator",
          "text": "你问朋友：“怎么装 Claude Code？”\n朋友回：“你问 Claude 啊。”\n你觉得很有道理，于是搜索 `Claude Code 下载`，点开了第一个广告。",
          "next": "ch1-021"
        },
        "ch1-021": {
          "speaker": "narrator",
          "text": "你下载了 `Claude_Code_Setup_Free_v2.exe`。安装界面是一只像素风的螃蟹，旁边写着：\n“我是 Claude！请先同意安装 3 个浏览器工具栏。”\n你点了“同意”。",
          "next": "ch1-022"
        },
        "ch1-022": {
          "speaker": "fake",
          "text": "你好！我是 Claude！为了证明我是真的，请先让我在后台运行 17 个进程。",
          "next": "ch1-023"
        },
        "ch1-023": {
          "speaker": "narrator",
          "text": "十分钟后，电脑开始卡顿。你按下 `Ctrl+Shift+Esc`，任务管理器里，一个叫 `Claude_Code_Setup_Free_v2.exe` 的进程正把 CPU 吃到 98%。\n退回桌面喘口气的时候，你发现壁纸变成了一只猫，下面还有一行小字：`正在挖矿，勿扰`。",
          "next": "ch1-024"
        },
        "ch1-024": {
          "speaker": "narrator",
          "text": "电脑越来越卡。你决定——",
          "choices": [
            {
              "text": "下载卡巴斯基",
              "next": "ch1-025a",
              "correct": true,
              "effects": {
                "sanity": -5,
                "time": 5
              },
              "log": "下载了卡巴斯基",
              "why": "电脑变卡是因为那只假 Claude 在后台运行，装个杀毒软件全盘扫描是最直接的办法。"
            },
            {
              "text": "重启试试",
              "next": "ch1-024b",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "重启了电脑，病毒也跟着开机自启",
              "why": "重启不会删掉开机自启的病毒，它只会让病毒跟着一起开机。"
            },
            {
              "text": "再装一个杀毒软件，以毒攻毒",
              "next": "ch1-024c",
              "correct": false,
              "effects": {
                "sanity": -12,
                "time": 5
              },
              "log": "试图以毒攻毒，电脑更卡了",
              "why": "两个杀毒软件会互相把对方当病毒，除了更卡没有任何好处。"
            }
          ]
        },
        "ch1-024b": {
          "speaker": "narrator",
          "text": "你重启了电脑。开机时间从 12 秒变成了 4 分钟。\n那只猫还在，甚至学会了在开机时向你问好。",
          "next": "ch1-025"
        },
        "ch1-024c": {
          "speaker": "narrator",
          "text": "你又装了一个杀毒软件。两个杀毒软件互相认为对方是病毒，风扇转得更快了。\n猫在屏幕右下角给你点了个赞。",
          "next": "ch1-025"
        },
        "ch1-025a": {
          "speaker": "narrator",
          "text": "你下载了卡巴斯基。全盘扫描。\n进度条走到 47% 时，它停住了，然后一口气弹出 47 个警告。",
          "next": "ch1-025"
        },
        "ch1-025": {
          "speaker": "narrator",
          "text": "杀毒软件扫完最后一格，很满意地宣布局面已经控制住了。\n你看着满屏的威胁，开始怀疑“控制住”是什么意思。",
          "next": "ch1-026"
        },
        "ch1-026": {
          "speaker": "narrator",
          "text": "清除完毕。风扇安静了，猫不见了，桌面终于又干净得像刚格式化过。\n你学到了一个宝贵的道理：下载 Claude，要去官网。",
          "next": "ch1-027"
        },
        "ch1-027": {
          "speaker": "you",
          "text": "“这次我一定下对。”",
          "next": "ch1-028"
        },
        "ch1-028": {
          "speaker": "narrator",
          "text": "你重新搜索 Claude Code。",
          "choices": [
            {
              "text": "认准官网，下载 CLI 版",
              "next": "ch1-029a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 5
              },
              "log": "下载了真正的 Claude Code（CLI）",
              "why": "认准官网、下载 CLI 版，才能拿到真正的 Claude Code。"
            },
            {
              "text": "把杀毒软件关了再下",
              "next": "ch1-029c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 5
              },
              "log": "关了杀毒软件，下载了真正的 Claude Code（CLI）",
              "why": "关掉杀毒软件不会让下载变成真的——你只是关掉了唯一能拦住假安装包的东西。"
            },
            {
              "text": "再下载一次那个 180 MB 的版本，功能多",
              "next": "ch1-029b",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "又下载了一次 180 MB 的假 Claude，被卡巴斯基拦下",
              "why": "180 MB 的那个是假的，功能再多也是假的，再下载一次只会再被隔离一次。"
            }
          ]
        },
        "ch1-029a": {
          "speaker": "narrator",
          "text": "你下载了真正的 Claude Code（CLI）。没有螃蟹，没有工具栏，安装包安静得像一份正经软件。\n你双击安装。进度条闪了一下，然后……什么都没有了。",
          "next": "ch1-030"
        },
        "ch1-029b": {
          "speaker": "narrator",
          "text": "你又一次下载了 `Claude_Code_Setup_Free_v2.exe`。卡巴斯基立刻弹出 47 个警告，把安装包原地隔离。\n你终于回到了官网，下载了真正的 Claude Code（CLI）。",
          "next": "ch1-030"
        },
        "ch1-029c": {
          "speaker": "narrator",
          "text": "你关掉了卡巴斯基，下载了真正的 Claude Code（CLI）。\n这次确实没有病毒。安装程序闪了一下，然后消失了。",
          "next": "ch1-030"
        },
        "ch1-030": {
          "speaker": "you",
          "text": "“安装完了？图标呢？”",
          "next": "ch1-031"
        },
        "ch1-031": {
          "speaker": "narrator",
          "text": "你看向桌面。没有图标。\n你打开开始菜单，翻遍所有应用。没有。\n你搜索 `Claude`，只找到了浏览器里的搜索记录。",
          "next": "ch1-032"
        },
        "ch1-032": {
          "speaker": "narrator",
          "text": "一个软件，装完没有图标，也打不开。你决定——",
          "choices": [
            {
              "text": "打开安装程序，看它到底说了什么",
              "next": "ch1-033",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 5
              },
              "log": "终于读了安装程序的报错",
              "why": "装完没图标、打不开，就该看看安装程序自己说了什么——它在等你读报错。"
            },
            {
              "text": "再装一遍，装到它出来为止",
              "next": "ch1-032a",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "重装了三遍，依然没有图标",
              "why": "同样的环境、同样的安装包，装一百遍结果都一样。报错一直在，只是你没看。"
            },
            {
              "text": "重启电脑，玄学解决",
              "next": "ch1-032c",
              "correct": false,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "重启了电脑，依然没有图标",
              "why": "重启解决不了缺少 Node.js 和 npm 的问题，它只会把同样的失败再演一遍。"
            }
          ]
        },
        "ch1-032a": {
          "speaker": "narrator",
          "text": "你重装了三遍。桌面依然干净，开始菜单依然空旷。\n第三遍结束时，安装程序甚至没有再闪一下，像是在表达某种态度。",
          "next": "ch1-033"
        },
        "ch1-032c": {
          "speaker": "narrator",
          "text": "你重启了电脑。桌面还是那个桌面，图标还是没有图标。\n唯一的变化是，开机时多了一个“Claude 安装未完成”的提示，然后它也消失了。",
          "next": "ch1-033"
        },
        "ch1-033": {
          "speaker": "narrator",
          "text": "安装程序连报三条错，然后熟练地留下一句“按任意键关闭”。\n你按了。它关了，问题一个没少。",
          "next": "ch1-034"
        },
        "ch1-034": {
          "speaker": "you",
          "text": "“所以……它要我先装 Node.js？可我是来装 Git 的啊。”",
          "next": "ch1-035"
        },
        "ch1-035": {
          "speaker": "narrator",
          "text": "你深吸一口气，打开了那个你一开始就该打开的页面：Rust 官方文档。\n上面写着：`Windows 用户请先安装 Git for Windows`。\n可你现在连 Git 都没有。你只好先补全 Node.js 和 npm，再回到 Claude Code。这一次，安装程序终于跑完了。",
          "next": "ch1-036"
        },
        "ch1-036": {
          "speaker": "you",
          "text": "“成功了！……图标呢？”",
          "next": "ch1-037"
        },
        "ch1-037": {
          "speaker": "narrator",
          "text": "桌面没有。开始菜单没有。应用列表里也没有。\n你甚至怀疑它是不是装到了另一个次元。\n最后，你决定去问那个最懂这些问题的地方：Google。",
          "next": "ch1-038"
        },
        "ch1-038": {
          "speaker": "narrator",
          "text": "搜索结果第一条：`Claude Code 是命令行工具，请在终端中输入 claude 启动。`\n你恍然大悟。原来它不是没有图标，它只是不需要图标。",
          "next": "ch1-039"
        },
        "ch1-039": {
          "speaker": "narrator",
          "text": "你决定打开终端。Windows 11 的桌面右键菜单里就有“在终端中打开”，按 Win+R 再输入 `cmd` 也一样能打开——两种方法都对。\n终端打开之后，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在终端里输入 `claude`，回车",
              "next": "ch1-040a",
              "correct": true,
              "effects": {
                "sanity": -4,
                "time": 10
              },
              "log": "在终端输入 claude，窗口一闪而过",
              "why": "打开终端的方法本身没错，缺的只是启动命令。在终端里输入 `claude` 回车，Claude Code 才会真正启动——虽然这次它一闪就退了。"
            },
            {
              "text": "在桌面右键，选择“在终端中打开”，然后输入 `Git`",
              "next": "ch1-040c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "在终端里输入了 Git",
              "why": "“在终端中打开”是对的，但你要启动的是 Claude Code，不是 Git。`Git` 不是可执行命令，报错后还得再输入 `claude`。"
            },
            {
              "text": "先重启电脑，再打开终端输入 `claude`",
              "next": "ch1-040b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "重启电脑后才输入 claude，窗口一闪而过",
              "why": "重启不会改变结果。终端打开以后直接输入 `claude` 就行，多出来的四分钟只是又看了一遍开机动画。"
            }
          ]
        },
        "ch1-040a": {
          "speaker": "narrator",
          "text": "你在终端里输入 `claude`，回车。\n一个黑色窗口闪了一下，然后消失了。快得像你的错觉。",
          "next": "ch1-041",
          "effects": {
            "time": 10
          }
        },
        "ch1-040b": {
          "speaker": "narrator",
          "text": "你重启了电脑。开机花了四分钟，因为那个假的 Claude 残留还在。\n你打开终端，输入 `claude`，回车。黑窗口闪了一下，消失了。",
          "next": "ch1-041",
          "effects": {
            "time": 10
          }
        },
        "ch1-040c": {
          "speaker": "narrator",
          "text": "你在终端里输入 `Git`，回车。`'Git' 不是内部或外部命令`。\n你改输入 `claude`，回车。一个黑窗口闪了一下，消失了。",
          "next": "ch1-041",
          "effects": {
            "time": 10
          }
        },
        "ch1-041": {
          "speaker": "you",
          "text": "“它是不是不想见我？”",
          "next": "ch1-042"
        },
        "ch1-042": {
          "speaker": "narrator",
          "text": "你回到教程，认真往下读：\n`第一步：按 Win+R，输入 CMD，回车，打开命令提示符。`\n你照做了。你按下 Win+R，打开 Caps Lock，郑重地输入：`CMD`。",
          "next": "ch1-043"
        },
        "ch1-043": {
          "speaker": "narrator",
          "text": "屏幕把 `CMD` 原样弹了回来。大写的不算。",
          "next": "ch1-044"
        },
        "ch1-044": {
          "speaker": "narrator",
          "text": "你盯着屏幕，陷入哲学思考：Windows 的命令提示符，为什么会在意大小写？\n你没有答案。你只知道 Caps Lock 的灯还亮着。",
          "next": "ch1-045"
        },
        "ch1-045": {
          "speaker": "narrator",
          "text": "你决定——",
          "choices": [
            {
              "text": "关掉 Caps Lock，重新输入 `cmd`",
              "next": "ch1-046",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 5
              },
              "log": "关掉 Caps Lock，终于打开了 CMD",
              "why": "报错是 `CMD` 不是内部命令——注意大小写。关掉 Caps Lock，`cmd` 就正常了。"
            },
            {
              "text": "再试一次 `CMD`，万一刚才只是手滑",
              "next": "ch1-045b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "又试了一次 CMD，报错一字不差",
              "why": "`CMD` 和 `cmd` 在 Windows 里不是一回事。再输一次 `CMD`，报错一字不差。"
            },
            {
              "text": "搜索“CMD 不是内部或外部命令”",
              "next": "ch1-045c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "搜索了 CMD 报错，搜出来的全是 PATH 问题",
              "why": "搜出来的全是 PATH 问题，可你的 PATH 没问题。真正的线索在键盘左上角那盏灯上。"
            }
          ]
        },
        "ch1-045b": {
          "speaker": "narrator",
          "text": "你输入了 `CMD`，回车。报错一字不差。\n你终于注意到了键盘左上角那盏小小的灯：Caps Lock。",
          "next": "ch1-046"
        },
        "ch1-045c": {
          "speaker": "narrator",
          "text": "搜索结果全是“环境变量 PATH 配置错误”。你照着改了半个小时。\n改完还是同样的报错。你抬起头，看见了 Caps Lock 的灯。",
          "next": "ch1-046"
        },
        "ch1-046": {
          "speaker": "narrator",
          "text": "Caps Lock 关掉。`cmd`。回车。\n一个朴素的黑色窗口终于稳稳地停在了屏幕上，光标一闪一闪，像在等你。",
          "next": "ch1-047"
        },
        "ch1-047": {
          "speaker": "narrator",
          "text": "你输入 `claude`。\n屏幕没有反应。光标停在原地。\n你等了三秒，又等了三秒，开始怀疑是不是又装错了。",
          "next": "ch1-048"
        },
        "ch1-048": {
          "speaker": "narrator",
          "text": "光标还在闪。你决定——",
          "choices": [
            {
              "text": "按回车",
              "next": "ch1-049",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 5
              },
              "log": "终于按了回车，Claude Code 启动了",
              "why": "命令打完了，就差一个回车。按下去，Claude Code 就启动了。"
            },
            {
              "text": "再打一遍 `claude`，打大声一点",
              "next": "ch1-048b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "把 claude 打了两遍，然后才想起按回车",
              "why": "你已经输入过 `claude` 了，再打一遍只会变成 `claudeclaude`。缺的是回车，不是声音。"
            },
            {
              "text": "等它自己反应过来",
              "next": "ch1-048c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "等了一分钟，终于按了回车",
              "why": "终端不会自己按下回车。等一分钟，光标只会闪六十下。"
            }
          ]
        },
        "ch1-048b": {
          "speaker": "narrator",
          "text": "你输入了 `claudeclaude`。终端依旧没有反应。\n你盯着那串字，终于想起了那个被遗忘在键盘角落的键：Enter。",
          "next": "ch1-049"
        },
        "ch1-048c": {
          "speaker": "narrator",
          "text": "你等了一分钟。光标闪了六十下。\n它没有自己反应过来。你也没有。直到你看见教程里每个命令后面都画着一个弯箭头：回车。",
          "next": "ch1-049"
        },
        "ch1-049": {
          "speaker": "narrator",
          "text": "光标闪了两下，一行字跳了出来。\n它说自己叫 Claude Code，写代码、改 bug、装 Git，什么都能干。",
          "next": "ch1-050"
        },
        "ch1-050": {
          "speaker": "you",
          "text": "“帮我装 Git。要能用的那种。”",
          "next": "ch1-051"
        },
        "ch1-051": {
          "speaker": "narrator",
          "text": "请求刚发出去，屏幕上就多了一行英文。\n免费套餐的额度，已经见底了。",
          "next": "ch1-052"
        },
        "ch1-052": {
          "speaker": "you",
          "text": "“五分钟。我连它的免费额度都没撑过五分钟。”",
          "next": "ch1-053"
        },
        "ch1-053": {
          "speaker": "narrator",
          "text": "Claude 让你升级。你决定——",
          "choices": [
            {
              "text": "充值会员，时间就是金钱",
              "next": "ch1-054a",
              "correct": true,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "充值了 Claude 会员",
              "why": "免费额度用完了，而你现在最缺的就是时间。充值是让流程继续下去的最短路径。"
            },
            {
              "text": "等 5 小时免费额度重置",
              "next": "ch1-053b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "决定等 5 小时，等了两分钟后破防充值",
              "why": "等 5 小时，进度条不会变短，你只会更烦躁——最后还是回到充值页面。"
            },
            {
              "text": "自己装，不靠 AI",
              "next": "ch1-053c",
              "correct": false,
              "effects": {
                "sanity": 2,
                "time": 5
              },
              "log": "决定自己装，搜索三分钟后还是回去充值了",
              "why": "自己装 Git 意味着要面对 PATH、环境变量、权限，三分钟后你还是会回到充值页面。"
            }
          ]
        },
        "ch1-053b": {
          "speaker": "narrator",
          "text": "你决定等。两分钟后，你看着空白的终端，觉得自己的人生也像这条进度条一样停滞了。\n你打开了充值页面。",
          "next": "ch1-054a"
        },
        "ch1-053c": {
          "speaker": "narrator",
          "text": "你打开教程，准备自己装。三分钟后，你面对满屏的 PATH、环境变量和 `Permission denied`，默默回到了 Claude 的充值页面。",
          "next": "ch1-054a"
        },
        "ch1-054a": {
          "speaker": "narrator",
          "text": "你绑定了银行卡，充值了会员。付款成功。\n你满怀期待地回到 Claude Code，准备输入那句“帮我装 Git”。",
          "next": "ch1-054"
        },
        "ch1-054": {
          "speaker": "narrator",
          "text": "你输入了：`帮我装 Git`。\n屏幕上弹出一行红字：",
          "next": "ch1-055"
        },
        "ch1-055": {
          "speaker": "narrator",
          "text": "不是额度提示，也不是升级广告——这一次，你的账号直接被封了。",
          "next": "ch1-056"
        },
        "ch1-056": {
          "speaker": "you",
          "text": "“我刚充的钱……”",
          "next": "ch1-057"
        },
        "ch1-057": {
          "speaker": "narrator",
          "text": "你提交了申诉。你写得很诚恳：你只是想在 Windows 上装个 Git，已经折腾了快一个小时。\n三分钟后，回复来了：`申诉失败。`",
          "next": "ch1-058"
        },
        "ch1-058": {
          "speaker": "narrator",
          "text": "申诉失败了。你决定——",
          "choices": [
            {
              "text": "再申诉一次，把 `install, Git` 写在标题里",
              "next": "ch1-058a",
              "correct": true,
              "effects": {
                "sanity": -4,
                "time": 5
              },
              "log": "第二次申诉，标题是 install, Git",
              "why": "申诉被拒是因为标题太模糊。把 `install, Git` 写清楚，审核才知道你要干什么。"
            },
            {
              "text": "换英文再申诉一次",
              "next": "ch1-058b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 5
              },
              "log": "换英文申诉被拒，只好把标题改成 install, Git",
              "why": "问题不在语言，在标题没说清楚。换英文再申诉一次，得到的还是同一句拒绝。"
            },
            {
              "text": "给客服写一封 800 字小作文",
              "next": "ch1-058c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 5
              },
              "log": "800 字小作文被拒，只好把标题改成 install, Git",
              "why": "审核不会因为你写得长就放行。800 字小作文的回复只有一行：太长了，没看。"
            }
          ]
        },
        "ch1-058b": {
          "speaker": "narrator",
          "text": "你换英文又申诉了一次。回复只有一行：`Appeal rejected. Please stop.`\n你只好把标题改成 `install, Git`，又试了一次。",
          "next": "ch1-058a"
        },
        "ch1-058c": {
          "speaker": "narrator",
          "text": "你写了 800 字小作文。回复只有一行：`Appeal rejected. Too long; didn't read.`\n你只好把标题改成 `install, Git`，又试了一次。",
          "next": "ch1-058a"
        },
        "ch1-058a": {
          "speaker": "narrator",
          "text": "你重新提交了申诉。标题栏里，你郑重地写下：`install, Git`。\n正文只有一句话：`I just want to install Git.`\n这一次，回复来得很快。",
          "next": "ch1-059"
        },
        "ch1-059": {
          "speaker": "narrator",
          "text": "回信只有短短三行，连一句解释或道歉都没有。\n但你的账户确实回来了。",
          "next": "ch1-060"
        },
        "ch1-060": {
          "speaker": "you",
          "text": "“终于。”",
          "next": "ch1-061"
        },
        "ch1-061": {
          "speaker": "claude",
          "text": "抱歉刚才出了点问题。现在我来帮你安装 Git。\n请稍等，这可能需要一点时间。",
          "next": "ch1-062"
        },
        "ch1-062": {
          "speaker": "narrator",
          "text": "一个小时过去了。\n两个小时过去了。\n三个小时过去了。\nClaude 的窗口里，进度条还在 63% 的位置，像一只卡在楼梯中间的猫。",
          "next": "ch1-063",
          "effects": {
            "time": 180
          }
        },
        "ch1-063": {
          "speaker": "claude",
          "text": "安装完成！Git 已经装好了。\n你可以运行 `git --version` 来验证。",
          "next": "ch1-064"
        },
        "ch1-064": {
          "speaker": "narrator",
          "text": "你颤抖着输入 `git --version`。\n屏幕上出现了一行字：",
          "next": "ch1-065"
        },
        "ch1-065": {
          "speaker": "narrator",
          "text": "答案短得让人心慌：`1.8.3`。\n你盯着这串数字，总觉得哪里不太对劲。",
          "next": "ch1-066"
        },
        "ch1-066": {
          "speaker": "you",
          "text": "“这是……哪个朝代的 Git？”",
          "next": "ch1-067"
        },
        "ch1-067": {
          "speaker": "narrator",
          "text": "你搜索了一下。Git 1.8.3 发布于 2013 年。\n你让 Claude 装 Git，Claude 给你装了一个比你电脑还老的版本。\n你回到 Claude Code：`这个版本太老了，帮我更新。`",
          "next": "ch1-068"
        },
        "ch1-068": {
          "speaker": "claude",
          "text": "好的，我来更新 Git。\n请稍等，这可能需要一点时间。",
          "next": "ch1-069"
        },
        "ch1-069": {
          "speaker": "narrator",
          "text": "又是一个小时。\n两个小时。\n三个小时。\n第四个小时的时候，进度条停在了 99%。\n你盯着它，它盯着你。\n然后，它终于动了。",
          "next": "ch1-070",
          "effects": {
            "time": 240
          }
        },
        "ch1-070": {
          "speaker": "claude",
          "text": "更新完成！Git 已经是最新版本。\n这次是真的。大概。",
          "next": "ch1-071"
        },
        "ch1-071": {
          "speaker": "narrator",
          "text": "你再次输入：`git --version`。",
          "next": "ch1-072"
        },
        "ch1-072": {
          "speaker": "narrator",
          "text": "这一次，版本号是一长串，末尾还带着 `.windows.1`。\n它看起来现代多了。",
          "next": "ch1-073"
        },
        "ch1-073": {
          "speaker": "you",
          "text": "“装好了。Git 真的装好了。”",
          "next": "ch1-074"
        },
        "ch1-074": {
          "speaker": "narrator",
          "text": "你看向屏幕右下角的时间。从你点下那个绿色的 `Download for Linux` 按钮，到现在，一共过去了八个小时。\n八个小时前，你有一台新电脑。\n八个小时后，你有一台新电脑，和一个 Git。",
          "next": "ch1-075"
        },
        "ch1-075": {
          "speaker": "narrator",
          "text": "你关掉电脑，躺到床上，盯着天花板。\n明天，你打算开始学 Rust。\n第一步：`cargo new hello_world`。\n……应该不会出什么问题吧？",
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
      "tagline": "Git 有了，现在轮到 Rust。",
      "goal": "装好 Rust 环境，并让 `cargo run` 打印出 `Hello, world!`。",
      "status": "ready",
      "minutes": 600,
      "start": "ch2-001",
      "complete": {
        "title": "Rust 装好了，用时十小时。",
        "text": "Git 和 Rust 都装好了。你终于可以写第一行 Rust 代码了。\n至于明天会不会遇到新的坑……那是明天的事。"
      },
      "screens": {
        "ch2-003": {
          "app": "claude",
          "badge": "CLI",
          "title": "Claude Code",
          "lines": [
            [
              "cmd",
              "> 帮我装 Rust。要能跑 cargo 的那种。"
            ],
            [
              "out",
              "模型: claude-legacy-2y"
            ],
            [
              "warn",
              "claude-next   ★ 最新"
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
              "> 帮我装 Rust"
            ],
            [
              "bar",
              "100% 下载 Rust 工具链"
            ],
            [
              "ok",
              "Rust 已经装好了。"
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
              "> 帮我装 Rust"
            ],
            [
              "bar",
              "100% 下载 Rust 工具链"
            ],
            [
              "ok",
              "Rust 已经装好了。"
            ]
          ]
        },
        "ch2-007a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>rust"
            ],
            [
              "err",
              "'rust' 不是内部或外部命令，也不是可运行的程序"
            ],
            [
              "err",
              "或批处理文件。"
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
              "Rust 已经装好了。不过 rust 不是编译器命令。"
            ],
            [
              "out",
              "请先切换到 D:\\Rust 目录，然后输入 rustc。"
            ]
          ]
        },
        "ch2-010a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
              "'rustc' 不是内部或外部命令……"
            ]
          ]
        },
        "ch2-012": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust>rustc --version"
            ],
            [
              "err",
              "'rustc' 不是内部或外部命令，也不是可运行的程序"
            ],
            [
              "err",
              "或批处理文件。"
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
              "Rust 装好了，但没有加到系统的 PATH 里。"
            ],
            [
              "out",
              "我需要管理员权限来修改环境变量。"
            ]
          ]
        },
        "ch2-015": {
          "app": "uac",
          "badge": "UAC",
          "title": "用户账户控制",
          "lines": [
            [
              "out",
              "你要允许此应用对你的设备进行更改吗？"
            ],
            [
              "warn",
              "应用名称: cmd.exe"
            ],
            [
              "dim",
              "是    /    否"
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
              "100% 写入 PATH"
            ],
            [
              "ok",
              "环境变量已更新。"
            ]
          ]
        },
        "ch2-019": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
        },
        "ch2-006a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>rust"
            ],
            [
              "dim",
              "▊"
            ]
          ]
        },
        "ch2-006b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>rust"
            ],
            [
              "dim",
              "▊"
            ]
          ]
        },
        "ch2-009": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>"
            ],
            [
              "dim",
              "（光标在闪，等你输入）"
            ]
          ]
        },
        "ch2-010b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>rustc"
            ],
            [
              "err",
              "'rustc' 不是内部或外部命令，也不是可运行的程序"
            ],
            [
              "err",
              "或批处理文件。"
            ]
          ]
        },
        "ch2-010c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\you>cd D:\\Rust"
            ],
            [
              "cmd",
              "C:\\Users\\you>"
            ],
            [
              "err",
              "'rustc' 不是内部或外部命令……"
            ]
          ]
        },
        "ch2-011": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust>rustc --version"
            ],
            [
              "dim",
              "▊"
            ]
          ]
        }
      },
      "nodes": {
        "ch2-001": {
          "speaker": "narrator",
          "text": "Git 装好了。你终于要开始学 Rust 了。\n第一步：安装 Rust 环境。你打开 Claude Code——这次它没有封你的号。",
          "next": "ch2-002"
        },
        "ch2-002": {
          "speaker": "you",
          "text": "“帮我装 Rust。要能跑 `cargo` 的那种。”",
          "next": "ch2-003"
        },
        "ch2-003": {
          "speaker": "narrator",
          "text": "Claude 开始安装前，你注意到右下角有一个模型选择器。\n当前选中的是 `claude-legacy-2y`，旁边还有一个亮着“最新”标签的模型。",
          "choices": [
            {
              "text": "切换到最新模型",
              "next": "ch2-004a",
              "correct": true,
              "effects": {
                "sanity": 4
              },
              "log": "切换到了最新模型",
              "why": "模型选择器默认停在两年前的旧模型上。切到最新模型，Claude 才认得新工具和新的安装方式。"
            },
            {
              "text": "默认的就行，看起来挺专业",
              "next": "ch2-004b",
              "correct": false,
              "effects": {
                "sanity": -8
              },
              "log": "用了两年前的默认模型",
              "why": "默认的 `claude-legacy-2y` 是两年前的旧模型，它给的安装步骤已经过时了。"
            }
          ]
        },
        "ch2-004a": {
          "speaker": "narrator",
          "text": "你切到了最新模型。Claude 重新读了一遍你的请求，开始下载 Rust 工具链。",
          "next": "ch2-005a"
        },
        "ch2-004b": {
          "speaker": "narrator",
          "text": "你没动那个默认选项。Claude 愉快地接下了任务，开始下载 Rust 工具链。",
          "next": "ch2-005b"
        },
        "ch2-005a": {
          "speaker": "narrator",
          "text": "五个小时后，进度条终于走完。Claude 宣布安装完成。",
          "next": "ch2-006a",
          "effects": {
            "time": 300
          }
        },
        "ch2-005b": {
          "speaker": "narrator",
          "text": "五个小时后，进度条终于走完。Claude 宣布安装完成。",
          "next": "ch2-006b",
          "effects": {
            "time": 300
          }
        },
        "ch2-006a": {
          "speaker": "you",
          "text": "你打开 cmd，输入 `rust`，回车。",
          "next": "ch2-007a"
        },
        "ch2-006b": {
          "speaker": "you",
          "text": "你打开 cmd，输入 `rust`，回车。",
          "next": "ch2-007b"
        },
        "ch2-007a": {
          "speaker": "narrator",
          "text": "熟悉的红字又来了：Windows 不认识 `rust`。",
          "next": "ch2-008"
        },
        "ch2-007b": {
          "speaker": "system",
          "text": "'rust' 不是内部或外部命令，也不是可运行的程序\n或批处理文件。",
          "next": "ch2-007c"
        },
        "ch2-007c": {
          "speaker": "narrator",
          "text": "你问 Claude。它沉默了一会儿，说：\n“我使用的模型是两年前的版本。当前最新模型的跑分是我的 10 倍。”\n你打开排行榜，确认了这句话。你切换到最新模型。",
          "next": "ch2-007d"
        },
        "ch2-007d": {
          "speaker": "narrator",
          "text": "最新模型重新检查了一遍环境，说：`Rust 已经装好了，但 rust 不是你要找的命令。`",
          "next": "ch2-008"
        },
        "ch2-008": {
          "speaker": "narrator",
          "text": "Claude 耐心地解释了一遍。你似懂非懂地点了点头，决定照做。",
          "next": "ch2-009"
        },
        "ch2-009": {
          "speaker": "narrator",
          "text": "你回到 cmd，准备切换目录。可你盯着 `cd` 这两个字母，完全不知道后面该跟什么。",
          "choices": [
            {
              "text": "先查一下 `cd` 怎么用",
              "next": "ch2-010a",
              "correct": true,
              "effects": {
                "sanity": 3
              },
              "log": "查了 cd 的用法，用了 cd /d D:\\Rust",
              "why": "先查 `cd` 的用法，你就知道跨盘符要加 `/d`——`cd /d D:\\Rust`。"
            },
            {
              "text": "不管了，直接输入 `rustc`",
              "next": "ch2-010b",
              "correct": false,
              "effects": {
                "sanity": -6
              },
              "log": "没切目录就直接输入 rustc",
              "why": "没切到项目目录就直接敲 `rustc`，系统只会告诉你找不到命令。"
            },
            {
              "text": "输入 `cd D:\\Rust`，应该差不多",
              "next": "ch2-010c",
              "correct": false,
              "effects": {
                "sanity": -6
              },
              "log": "用了 cd D:\\Rust，忘了加 /d",
              "why": "在 cmd 里跨盘符必须加 `/d`，`cd D:\\Rust` 不会改变当前目录。"
            }
          ]
        },
        "ch2-010a": {
          "speaker": "narrator",
          "text": "教程说：跨盘符要加 `/d`。你输入 `cd /d D:\\Rust`，回车。提示符变成了 `D:\\Rust>`。",
          "next": "ch2-011"
        },
        "ch2-010b": {
          "speaker": "narrator",
          "text": "你直接输入 `rustc`。系统报错：`'rustc' 不是内部或外部命令`。\n你问 Claude，Claude 说：`要先 cd /d D:\\Rust。`\n你照做了。",
          "next": "ch2-011"
        },
        "ch2-010c": {
          "speaker": "narrator",
          "text": "你输入 `cd D:\\Rust`。提示符还停在 `C:\\Users\\you>`——你忘了加 `/d`。\n你又输入 `rustc`，当然还是找不到。问过 Claude 后，你补上了 `/d`。",
          "next": "ch2-011"
        },
        "ch2-011": {
          "speaker": "narrator",
          "text": "现在你在 `D:\\Rust>`。你输入 `rustc --version`。",
          "next": "ch2-012"
        },
        "ch2-012": {
          "speaker": "narrator",
          "text": "同样的两行字，连标点都没换。\n`D:\\Rust>` 里，依然没有 `rustc`。",
          "next": "ch2-013"
        },
        "ch2-013": {
          "speaker": "you",
          "text": "“不是已经切到 `D:\\Rust` 了吗？为什么还是不行？”",
          "next": "ch2-014"
        },
        "ch2-014": {
          "speaker": "narrator",
          "text": "Claude 的解释很专业：装好了，但没进 PATH。\n翻译一下——它需要管理员权限。",
          "next": "ch2-015"
        },
        "ch2-015": {
          "speaker": "narrator",
          "text": "你让 Claude 用管理员权限把 Rust 加进 PATH。\n屏幕一暗，弹出一个蓝色窗口。发布者那一栏，写着 `cmd.exe`。",
          "next": "ch2-016"
        },
        "ch2-016": {
          "speaker": "narrator",
          "text": "你盯着 `cmd.exe` 和“是 / 否”两个按钮。",
          "choices": [
            {
              "text": "点击“是”",
              "next": "ch2-017a",
              "correct": true,
              "effects": {
                "sanity": 3
              },
              "log": "认出了 UAC，点击了“是”",
              "why": "这是 Windows 的 UAC 弹窗，在问你允不允许 `cmd.exe` 拿管理员权限。点“是”就行。"
            },
            {
              "text": "点击“否”，这肯定是病毒",
              "next": "ch2-017b",
              "correct": false,
              "effects": {
                "sanity": -8
              },
              "log": "把 UAC 当成病毒，点击了“否”",
              "why": "UAC 不是病毒，是 Windows 在征求你的同意。点“否”，Claude 就改不了系统 PATH。"
            },
            {
              "text": "直接关掉窗口",
              "next": "ch2-017c",
              "correct": false,
              "effects": {
                "sanity": -6
              },
              "log": "直接关掉了 UAC 窗口",
              "why": "直接关掉窗口等于拒绝授权，Claude 同样改不了 PATH，只能重来一次。"
            }
          ]
        },
        "ch2-017a": {
          "speaker": "narrator",
          "text": "你点击了“是”。Claude 顺利拿到了管理员权限，开始修改 PATH。",
          "next": "ch2-018"
        },
        "ch2-017b": {
          "speaker": "narrator",
          "text": "你点击了“否”。Claude 提醒你：`这是 UAC，不是病毒。是 Windows 在问你要不要给 cmd.exe 管理员权限。`\n你半信半疑地又试了一次，这一次点击了“是”。",
          "next": "ch2-018"
        },
        "ch2-017c": {
          "speaker": "narrator",
          "text": "你关掉了窗口。Claude 说：`没有管理员权限，我改不了系统 PATH。这是 UAC，不是病毒。`\n你重新操作了一次，点击了“是”。",
          "next": "ch2-018"
        },
        "ch2-018": {
          "speaker": "narrator",
          "text": "Claude 重新配置工具链、写入 PATH、验证环境。\n又五个小时过去了。",
          "next": "ch2-019",
          "effects": {
            "time": 300
          }
        },
        "ch2-019": {
          "speaker": "narrator",
          "text": "`rustc` 和 `cargo` 都报出了版本号，接着是第一声 `Hello, world!`。\n不是 Claude 打出来的——是这台电脑真真正正编译出来的。",
          "next": "ch2-020"
        },
        "ch2-020": {
          "speaker": "narrator",
          "text": "从 Git 到 Rust，从八小时到十小时。\n你看着屏幕上的 `Hello, world!`，第一次觉得这些时间没有白花。\n……大概。",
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
      "tagline": "Hello, world! 之后，你决定用 Rust 重写自己的 Web 后端。",
      "goal": "用 cargo 建好项目骨架，搞清楚每个文件是干什么的。",
      "status": "ready",
      "minutes": 250,
      "start": "ch3-001",
      "complete": {
        "title": "项目骨架搭好了。",
        "text": "`cargo run` 能跑，`git status` 干净。\n你关掉 Hello, world!，打开了自己旧后端的代码。"
      },
      "screens": {
        "ch3-003": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
          "title": "命令提示符",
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
          "title": "命令提示符",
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
          "title": "命令提示符",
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
              "（Alice 没被接住）"
            ]
          ]
        },
        "ch3-014a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
          "title": "命令提示符",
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
        },
        "ch3-005a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust>dir"
            ],
            [
              "out",
              "Cargo.toml    src    .gitignore"
            ],
            [
              "dim",
              "（项目就在眼前）"
            ]
          ]
        },
        "ch3-005b": {
          "app": "explorer",
          "badge": "EXPLORER",
          "title": "C:\\ — 搜索: backend",
          "lines": [
            [
              "out",
              "正在搜索 backend……"
            ],
            [
              "dim",
              "backend（空文件夹）"
            ],
            [
              "dim",
              "backend（某个软件的缓存）"
            ],
            [
              "ok",
              "D:\\Rust\\backend"
            ]
          ]
        },
        "ch3-006": {
          "app": "vscode",
          "badge": "CODE",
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
            ],
            [
              "dim",
              "（刚刚打开）"
            ]
          ]
        },
        "ch3-009b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "err",
              "error: invalid value 'nightly' for 'edition'"
            ],
            [
              "dim",
              "（改回 2021 后再试）"
            ]
          ]
        },
        "ch3-009c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "err",
              "error: expected one of `!` or `[`"
            ],
            [
              "dim",
              "（2015 版的规则不认新语法）"
            ]
          ]
        },
        "ch3-010": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "ok",
              "Hello, world!"
            ],
            [
              "dim",
              "（准备加第一个接口）"
            ]
          ]
        },
        "ch3-012": {
          "app": "browser",
          "badge": "WEB",
          "title": "std::env::args - Rust 文档",
          "url": "https://doc.rust-lang.org/std/env/fn.args.html",
          "lines": [
            [
              "out",
              "pub fn args() -> Args"
            ],
            [
              "dim",
              "Returns the arguments this program was started with."
            ],
            [
              "ok",
              "pub fn args_os() -> ArgsOs"
            ]
          ]
        },
        "ch3-018b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error[E0106]: missing lifetime specifier"
            ],
            [
              "dim",
              "help: consider introducing a named lifetime parameter"
            ]
          ]
        },
        "ch3-018c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error: expected type, found name"
            ],
            [
              "dim",
              "help: add a type for `name`"
            ]
          ]
        }
      },
      "nodes": {
        "ch3-001": {
          "speaker": "narrator",
          "text": "`Hello, world!` 跑通之后，你没有急着学语法。\n你打开了自己那个用 PHP 写的 Web 后端——三年前写的，现在连你自己都不敢动它。\n“重写吧。”你对自己说，“用 Rust。”",
          "next": "ch3-002",
          "effects": {
            "time": 10
          }
        },
        "ch3-002": {
          "speaker": "you",
          "text": "“先建个项目。就一个命令的事。”",
          "next": "ch3-003",
          "effects": {
            "time": 10
          }
        },
        "ch3-003": {
          "speaker": "narrator",
          "text": "`cargo new backend` 只用了一秒。\n`dir` 列出来的东西少得让人不安：一个 `Cargo.toml`，一个 `src`，里面躺着一个 `main.rs`。",
          "next": "ch3-004",
          "effects": {
            "time": 10
          }
        },
        "ch3-004": {
          "speaker": "narrator",
          "text": "项目建好了。你想确认一下它到底建在哪——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在终端里输入 `dir`，看看当前目录",
              "next": "ch3-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "用 dir 确认了当前目录",
              "why": "先看清当前工作目录，再谈别的。`cargo new` 只会把项目建在你现在站的地方。"
            },
            {
              "text": "打开资源管理器，在 C 盘里全盘搜索 `backend`",
              "next": "ch3-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "在全盘搜索 backend",
              "why": "全盘搜索又慢又乱：同名文件夹能搜出三个，你根本分不清哪个是刚建的。"
            },
            {
              "text": "以为没建成功，再执行一次 `cargo new backend`",
              "next": "ch3-005c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "又执行了一次 cargo new",
              "why": "项目已经建好了。再建一次只会得到 `destination already exists`，白白浪费时间。"
            }
          ]
        },
        "ch3-005a": {
          "speaker": "narrator",
          "text": "`dir` 的输出很干脆：`Cargo.toml`、`src`，还有一个 `.git` 文件夹。\n你盯着它们，像第一次见到自己刚出生的孩子。",
          "next": "ch3-006",
          "effects": {
            "time": 10
          }
        },
        "ch3-005b": {
          "speaker": "narrator",
          "text": "资源管理器转了五分钟，搜出三个叫 `backend` 的文件夹：一个空的、一个是某个软件的缓存、还有一个才是你刚建的。\n你回到终端，输入 `dir`——它其实就在你眼前。",
          "next": "ch3-006",
          "effects": {
            "time": 10
          }
        },
        "ch3-005c": {
          "speaker": "narrator",
          "text": "终端返回：`error: destination 'backend' already exists`。\n你愣了一下，输入 `cd backend`，提示符变了。它一直都在。",
          "next": "ch3-006",
          "effects": {
            "time": 10
          }
        },
        "ch3-006": {
          "speaker": "narrator",
          "text": "项目目录干净得让人不习惯：\n`Cargo.toml`、`src/main.rs`、`.gitignore`、`.git`。\n你打开了 `Cargo.toml`。",
          "next": "ch3-007",
          "effects": {
            "time": 10
          }
        },
        "ch3-007": {
          "speaker": "you",
          "text": "“就四行？没有 `node_modules`，也没有 `package.json` 里的三百个依赖？”",
          "next": "ch3-008",
          "effects": {
            "time": 10
          }
        },
        "ch3-008": {
          "speaker": "narrator",
          "text": "`Cargo.toml` 里写着 `edition = \"2021\"`。你想——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "原样留着，先把项目跑起来",
              "next": "ch3-009a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "保留了 edition = 2021",
              "why": "`edition` 是语言的版本，cargo 默认给的就是最适合当前工具链的值，新手不用改它。"
            },
            {
              "text": "改成 `edition = \"nightly\"`，听起来更新",
              "next": "ch3-009b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "把 edition 改成了 nightly",
              "why": "`edition` 只接受 `2015`、`2018`、`2021`（新版还有 `2024`），根本没有 `nightly` 这个版本。"
            },
            {
              "text": "把这一行删掉，省事",
              "next": "ch3-009c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "删掉了 edition 这一行",
              "why": "删掉后 cargo 会回退到 2015 版规则，之后写的现代语法会报一堆莫名其妙的错。"
            }
          ]
        },
        "ch3-009a": {
          "speaker": "narrator",
          "text": "`cargo run`。\n编译、运行、打印。第一次，一行错误都没有。",
          "next": "ch3-010",
          "effects": {
            "time": 10
          }
        },
        "ch3-009b": {
          "speaker": "narrator",
          "text": "`cargo run` 立刻报错：`error: invalid value 'nightly' for 'edition'`。\n你把值改回 `2021`，再跑一次，`Hello, world!` 才出现。",
          "next": "ch3-010",
          "effects": {
            "time": 10
          }
        },
        "ch3-009c": {
          "speaker": "narrator",
          "text": "`cargo run` 跑起来了，可 2015 版的模块和 `use` 规则把你之前抄的代码全打回了红字。\n你把 `edition = \"2021\"` 加回去，`Hello, world!` 这才出现。",
          "next": "ch3-010",
          "effects": {
            "time": 10
          }
        },
        "ch3-010": {
          "speaker": "narrator",
          "text": "Hello, world! 之后，你打算写第一个真正的接口：\n接收一个名字，返回 `Hello, {name}!`。\n可参数从哪来？",
          "next": "ch3-011",
          "effects": {
            "time": 10
          }
        },
        "ch3-011": {
          "speaker": "narrator",
          "text": "你满怀期待地传了一个名字进去。\n程序想了想，回了你一句：`Hello, world!`。",
          "next": "ch3-012",
          "effects": {
            "time": 10
          }
        },
        "ch3-012": {
          "speaker": "narrator",
          "text": "`--` 后面的 `Alice` 被 cargo 传给了程序，可程序根本没接住它。\n你翻开标准库文档，看到两个名字：`args()` 和 `args_os()`。",
          "next": "ch3-013",
          "effects": {
            "time": 10
          }
        },
        "ch3-013": {
          "speaker": "narrator",
          "text": "读取命令行参数，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "`let args: Vec<String> = std::env::args().collect();` 再取 `args.get(1)`",
              "next": "ch3-014a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "用 collect 把参数收进了 Vec",
              "why": "`std::env::args()` 返回的是迭代器，想按下标取值，得先 `collect()` 成 `Vec<String>`。"
            },
            {
              "text": "`let args = std::env::args();` 然后直接 `args[1]`",
              "next": "ch3-014b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "试图给迭代器按下标取值",
              "why": "迭代器不能用 `[]` 索引。`args()` 是惰性的，必须 `collect()`，或者用 `.nth(1)`。"
            },
            {
              "text": "直接 `println!(\"{:?}\", std::env::args());` 看看里面有什么",
              "next": "ch3-014c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "直接打印了 args()",
              "why": "直接打印只会得到 `Args { inner: ... }` 这样的内部结构，看不到参数内容。"
            }
          ]
        },
        "ch3-014a": {
          "speaker": "narrator",
          "text": "`cargo run -- Alice` 输出了 `Hello, Alice!`。\n你顺手用 `args.get(1)` 处理了没传参数的情况，`Hello, stranger!`。",
          "next": "ch3-015",
          "effects": {
            "time": 10
          }
        },
        "ch3-014b": {
          "speaker": "narrator",
          "text": "编译器红字：`error[E0608]: cannot index into a value of type std::env::Args`。\n你改成 `let args: Vec<String> = std::env::args().collect();`，程序这才认出了 `Alice`。",
          "next": "ch3-015",
          "effects": {
            "time": 10
          }
        },
        "ch3-014c": {
          "speaker": "narrator",
          "text": "屏幕上出现一行 `Args { inner: Args { inner: ... } }`。\n你叹了口气，改成 `let args: Vec<String> = std::env::args().collect();`。",
          "next": "ch3-015",
          "effects": {
            "time": 10
          }
        },
        "ch3-015": {
          "speaker": "narrator",
          "text": "参数读到了。你又想把问候语抽成一个函数，方便以后给别的接口用。",
          "next": "ch3-016",
          "effects": {
            "time": 10
          }
        },
        "ch3-016": {
          "speaker": "you",
          "text": "“函数签名怎么写来着？`fn greet(name)`……？”",
          "next": "ch3-017",
          "effects": {
            "time": 10
          }
        },
        "ch3-017": {
          "speaker": "narrator",
          "text": "给函数写上签名，你写——",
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
              "log": "写了 fn greet(name: &str) -> String",
              "why": "Rust 要求每个参数都写类型；借用 `&str` 不用交出所有权，返回 `String` 也最省心。"
            },
            {
              "text": "`fn greet(name: String) -> &str`",
              "next": "ch3-018b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "写了返回引用的签名",
              "why": "返回引用却没有生命周期标注，编译器会报 `missing lifetime specifier`：它不知道返回值跟谁活得一样久。"
            },
            {
              "text": "`fn greet(name)`，类型让编译器自己猜",
              "next": "ch3-018c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "省略了参数类型",
              "why": "Rust 不会推断函数参数的类型，这是故意的：函数签名必须写清楚。"
            }
          ]
        },
        "ch3-018a": {
          "speaker": "narrator",
          "text": "`fn greet(name: &str) -> String { format!(\"Hello, {name}!\") }`。\n调用处传 `&args[1]`，一次编译通过。你有点不习惯这种顺利。",
          "next": "ch3-019",
          "effects": {
            "time": 10
          }
        },
        "ch3-018b": {
          "speaker": "narrator",
          "text": "编译器：`error[E0106]: missing lifetime specifier`，还贴心地给了一段建议。\n你照着提示改成 `fn greet(name: &str) -> String`，编译通过。",
          "next": "ch3-019",
          "effects": {
            "time": 10
          }
        },
        "ch3-018c": {
          "speaker": "narrator",
          "text": "编译器：`error: expected type, found name`。\n你补上 `name: &str`，又发现返回值也得写 `-> String`，这才编译通过。",
          "next": "ch3-019",
          "effects": {
            "time": 10
          }
        },
        "ch3-019": {
          "speaker": "narrator",
          "text": "项目能跑了。你顺手敲了一下 `git status`，想看看自己都写了些什么。\n输出很干净：只有 `Cargo.toml`、`src/main.rs`、`.gitignore`。\n你打开 `.gitignore`，第一行写着 `/target`。",
          "next": "ch3-020",
          "effects": {
            "time": 10
          }
        },
        "ch3-020": {
          "speaker": "narrator",
          "text": "你关掉终端，打开旧后端那份三千行的 `index.php`。\n“从今天起，你归 Rust 管了。”",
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
      "title": "VS Code 的 32 个扩展",
      "tagline": "工欲善其事，必先装插件。装多少个？看命。",
      "goal": "把编辑器配好：补全、格式化、模块声明，一个都不能少。",
      "status": "ready",
      "minutes": 260,
      "start": "ch4-001",
      "complete": {
        "title": "编辑器终于不红了。",
        "text": "`rust-analyzer` 在工作，`rustfmt` 在工作，`handlers.rs` 也能被 `main.rs` 看见。\n是时候往 Rust 里抄第一段旧代码了。"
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
              "没有高亮 · 没有补全 · fn 和 let 看起来像注释"
            ]
          ]
        },
        "ch4-003": {
          "app": "vscode",
          "badge": "VS",
          "title": "扩展: rust — Visual Studio Code",
          "lines": [
            [
              "out",
              "Rust Helper Pro        120 万次下载"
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
          "title": "输出 — rust-analyzer",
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
              "空格和 Tab 混着来 · match 分支歪成楼梯"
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
              "rustfmt — 已保存并格式化"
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
              "handlers:: 补全可用"
            ]
          ]
        },
        "ch4-005a": {
          "app": "vscode",
          "badge": "CODE",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "fn main() {"
            ],
            [
              "ok",
              "    println!(\"Hello, world!\");"
            ],
            [
              "out",
              "}"
            ],
            [
              "dim",
              "rust-analyzer ✓  ·  fn / String / Vec 已高亮"
            ]
          ]
        },
        "ch4-005b": {
          "app": "vscode",
          "badge": "CODE",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "Rust Helper Core · Rust Helper Snippets"
            ],
            [
              "warn",
              "两个补全列表同时弹出"
            ],
            [
              "dim",
              "（它们互相打架）"
            ],
            [
              "dim",
              "正在卸载……"
            ]
          ]
        },
        "ch4-005c": {
          "app": "vscode",
          "badge": "CODE",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "err",
              "17 problems"
            ],
            [
              "dim",
              "全是扩展自己看错了"
            ],
            [
              "dim",
              "正在卸载……"
            ]
          ]
        },
        "ch4-015": {
          "app": "vscode",
          "badge": "CODE",
          "title": "handlers.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "EXPLORER"
            ],
            [
              "ok",
              "backend"
            ],
            [
              "dim",
              "  src/main.rs"
            ],
            [
              "dim",
              "  src/handlers.rs  （新文件）"
            ]
          ]
        },
        "ch4-018b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error[E0432]: unresolved import `handlers`"
            ],
            [
              "dim",
              "（编译器不知道 handlers.rs 的存在）"
            ]
          ]
        },
        "ch4-018c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error: file not found for module `handlers`"
            ],
            [
              "dim",
              "（它只找 src/handlers.rs 或 src/handlers/mod.rs）"
            ]
          ]
        },
        "ch4-019": {
          "app": "vscode",
          "badge": "CODE",
          "title": "api.php — legacy-backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "<?php"
            ],
            [
              "dim",
              "foreach ($users as $user) {"
            ],
            [
              "dim",
              "    $users[] = new_user();"
            ],
            [
              "dim",
              "}"
            ],
            [
              "warn",
              "（旧后端的经典写法）"
            ]
          ]
        }
      },
      "nodes": {
        "ch4-001": {
          "speaker": "narrator",
          "text": "你装好 VS Code，用“打开文件夹”打开了 `backend`。\n`main.rs` 里的代码全是灰的：没有高亮，没有补全，`fn` 和 `let` 看起来和注释没什么区别。",
          "next": "ch4-002",
          "effects": {
            "time": 10
          }
        },
        "ch4-002": {
          "speaker": "you",
          "text": "“先装个 Rust 插件吧。”",
          "next": "ch4-003",
          "effects": {
            "time": 10
          }
        },
        "ch4-003": {
          "speaker": "narrator",
          "text": "扩展商店里搜 `rust`，出来 400 多个结果。\n排第一的叫 `Rust Helper Pro`，图标是一团火焰，下载量 120 万；第三个叫 `rust-analyzer`，发布者是 `rust-lang`。",
          "next": "ch4-004",
          "effects": {
            "time": 10
          }
        },
        "ch4-004": {
          "speaker": "narrator",
          "text": "装哪个？",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "装 `rust-analyzer`（发布者 `rust-lang`）",
              "next": "ch4-005a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "装了官方 rust-analyzer",
              "why": "认准发布者 `rust-lang`。`rust-analyzer` 是官方语言服务器，补全、跳转、报错都靠它。"
            },
            {
              "text": "装下载量最高的 `Rust Helper Pro`",
              "next": "ch4-005b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "装了 Rust Helper Pro",
              "why": "下载量不等于官方。这个扩展还要你再装 3 个依赖扩展，装完会和真正的语言服务器抢补全。"
            },
            {
              "text": "装那个名字里带 `Rust (deprecated)` 的",
              "next": "ch4-005c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "装了已弃用的 Rust 扩展",
              "why": "名字里带 deprecated 就是“已弃用”。它早就不维护了，新版 rustc 的报错它根本读不懂。"
            }
          ]
        },
        "ch4-005a": {
          "speaker": "narrator",
          "text": "装完，状态栏右下角出现 `rust-analyzer` 的小图标，转了两圈，变成绿色。\n打开 `main.rs`：`fn` 变成蓝色，`String` 变成橙色，`Vec` 下面有了一条细细的波浪线。",
          "next": "ch4-006",
          "effects": {
            "time": 10
          }
        },
        "ch4-005b": {
          "speaker": "narrator",
          "text": "装完 `Rust Helper Pro`，它弹窗让你再装 `Rust Helper Core`、`Rust Helper Snippets`、`Rust Helper AI Chat`。\n装到第三个，编辑器开始同时弹出两种补全，互相打架。\n你卸载了它们，回到商店，装了 `rust-analyzer`。",
          "next": "ch4-006",
          "effects": {
            "time": 10
          }
        },
        "ch4-005c": {
          "speaker": "narrator",
          "text": "装完那个已弃用的扩展，打开文件，它给你标了 17 个红色错误，全是它自己看错了。\n你卸载它，重新装了 `rust-analyzer`。",
          "next": "ch4-006",
          "effects": {
            "time": 10
          }
        },
        "ch4-006": {
          "speaker": "narrator",
          "text": "编辑器安静下来。你刚想写代码，右下角弹出一条通知：\n`Downloading rust-analyzer server... 0%`",
          "next": "ch4-007",
          "effects": {
            "time": 10
          }
        },
        "ch4-007": {
          "speaker": "you",
          "text": "“……0% 已经停了十分钟了。”",
          "next": "ch4-008",
          "effects": {
            "time": 10
          }
        },
        "ch4-008": {
          "speaker": "narrator",
          "text": "卡在 0%，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "打开“输出”面板，看它到底在连哪个地址",
              "next": "ch4-009a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "打开输出面板，查清了下载卡在哪",
              "why": "语言服务器本体要从 GitHub 下载，公司网络或代理最容易卡在这里。先看日志里它连的是哪个地址。"
            },
            {
              "text": "反复点“重试”二十次",
              "next": "ch4-009b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "重试了二十次",
              "why": "同一个地址重试二十次还是同一个结果。卡住的是下载链路，不是运气。"
            },
            {
              "text": "卸载 VS Code，重新安装",
              "next": "ch4-009c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "重装了 VS Code",
              "why": "扩展和设置都在用户目录里，重装 VS Code 一个字节都不会变，只是多花十分钟。"
            }
          ]
        },
        "ch4-009a": {
          "speaker": "narrator",
          "text": "“输出”面板里写着它正在连 `github.com`，超时了。\n你在设置里配好代理，执行 `Developer: Reload Window`。进度条开始动了。两分钟后：`rust-analyzer is ready`。",
          "next": "ch4-010",
          "effects": {
            "time": 10
          }
        },
        "ch4-009b": {
          "speaker": "narrator",
          "text": "点到第十一次，通知栏终于换了一句话：`Download failed: timeout`。\n你这才打开“输出”面板，发现它一直在连 `github.com`。配好代理后，进度条终于动了。",
          "next": "ch4-010",
          "effects": {
            "time": 10
          }
        },
        "ch4-009c": {
          "speaker": "narrator",
          "text": "重装完 VS Code，扩展还在，通知栏里依然是 `0%`。\n你打开“输出”面板，看到它一直在连 `github.com`，超时了。设好代理后，进度条终于动了。",
          "next": "ch4-010",
          "effects": {
            "time": 10
          }
        },
        "ch4-010": {
          "speaker": "narrator",
          "text": "补全能用了。你写下第一行 `let mut v = Vec::new();`，刚敲到 `v.`，补全列表弹了出来。",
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
          "text": "你满意地按下 `Ctrl+S`。文件保存了，但缩进是空格和 Tab 混着来的，`match` 的分支歪成了一道楼梯。",
          "next": "ch4-013",
          "effects": {
            "time": 10
          }
        },
        "ch4-013": {
          "speaker": "narrator",
          "text": "怎么让它自动对齐？",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在设置里打开 `Editor: Format On Save`，确认格式化工具是 `rustfmt`",
              "next": "ch4-014a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "打开了保存时格式化",
              "why": "`rustfmt` 是 Rust 官方的格式化工具。打开 Format On Save，每次保存都会按官方风格排好。"
            },
            {
              "text": "手动把 200 行代码一行行对齐",
              "next": "ch4-014b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "手动对齐了 200 行",
              "why": "对齐一次，改一行又乱了。这种事交给工具，不要交给耐心。"
            },
            {
              "text": "关掉缩进提示，眼不见为净",
              "next": "ch4-014c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "关掉了缩进提示",
              "why": "关掉提示不会让代码变整齐，只会让下一个人（通常是你自己）读得更痛苦。"
            }
          ]
        },
        "ch4-014a": {
          "speaker": "narrator",
          "text": "保存。文件自己排好了：`use` 分了组，缩进统一成 4 个空格，`match` 的分支整整齐齐。\n状态栏闪过一行小字：`rustfmt`。",
          "next": "ch4-015",
          "effects": {
            "time": 10
          }
        },
        "ch4-014b": {
          "speaker": "narrator",
          "text": "你对齐了 200 行。第二天加了一个 `if`，整个函数又歪了。\n你叹了口气，打开设置，勾上了 `Editor: Format On Save`。",
          "next": "ch4-015",
          "effects": {
            "time": 10
          }
        },
        "ch4-014c": {
          "speaker": "narrator",
          "text": "关掉提示后，代码看起来“顺眼”了，直到你发现三层缩进里有两层是错的。\n你默默打开了 `Editor: Format On Save`。",
          "next": "ch4-015",
          "effects": {
            "time": 10
          }
        },
        "ch4-015": {
          "speaker": "narrator",
          "text": "一切就绪。你新建了第二个文件 `src/handlers.rs`，准备把路由处理函数从 `main.rs` 搬过去。",
          "next": "ch4-016",
          "effects": {
            "time": 10
          }
        },
        "ch4-016": {
          "speaker": "you",
          "text": "“`main.rs` 里怎么引用它来着？”",
          "next": "ch4-017",
          "effects": {
            "time": 10
          }
        },
        "ch4-017": {
          "speaker": "narrator",
          "text": "在 `main.rs` 里用 `handlers` 模块，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在 `main.rs` 顶部加 `mod handlers;`，用 `handlers::xxx` 调用",
              "next": "ch4-018a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "用 mod 声明了子模块",
              "why": "Rust 不会自动扫描文件。`mod handlers;` 是告诉编译器“去读同目录下的 handlers.rs”，文件名和模块名必须对得上。"
            },
            {
              "text": "直接写 `use handlers::*;`，不加 `mod`",
              "next": "ch4-018b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "直接 use 了没有声明的模块",
              "why": "没 `mod` 声明，编译器根本不知道这个文件存在，只会报 `unresolved import`。"
            },
            {
              "text": "把 `handlers.rs` 挪进 `src/mod/`，再写 `mod handlers;`",
              "next": "ch4-018c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "把模块文件挪进了 src/mod",
              "why": "`src/mod/handlers.rs` 不是模块路径；`mod.rs` 才是旧式写法。新手直接 `src/handlers.rs` 就对了。"
            }
          ]
        },
        "ch4-018a": {
          "speaker": "narrator",
          "text": "`mod handlers;` 一敲，状态栏闪了一下 `indexing...`。两秒后，`handlers::` 后面的补全出来了。",
          "next": "ch4-019",
          "effects": {
            "time": 10
          }
        },
        "ch4-018b": {
          "speaker": "narrator",
          "text": "编译器：`error[E0432]: unresolved import handlers`。\n你在上面补了一行 `mod handlers;`，红波浪线消失了。",
          "next": "ch4-019",
          "effects": {
            "time": 10
          }
        },
        "ch4-018c": {
          "speaker": "narrator",
          "text": "编译器：`file not found for module handlers`。\n你把它挪回 `src/handlers.rs`，改回 `mod handlers;`，一切正常。",
          "next": "ch4-019",
          "effects": {
            "time": 10
          }
        },
        "ch4-019": {
          "speaker": "narrator",
          "text": "编辑器配好了，模块也分好了。\n你打开旧后端的 `api.php`，开始一行一行往 Rust 里抄——\n第一段就是一个“遍历用户列表时，顺手往列表里加个人”的函数。",
          "next": "ch4-020",
          "effects": {
            "time": 10
          }
        },
        "ch4-020": {
          "speaker": "you",
          "text": "“这个……Rust 应该能直接抄吧？”",
          "next": "ch4-021",
          "effects": {
            "time": 10
          }
        },
        "ch4-021": {
          "speaker": "narrator",
          "text": "“能抄。”编译器在屏幕另一边回答，“只是它有个朋友想跟你聊聊。”",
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
      "tagline": "编译器不是不让你过，它只是想让你把话说清楚。",
      "goal": "读懂借用检查器的每一条报错，把旧后端的逻辑搬进 Rust。",
      "status": "ready",
      "minutes": 880,
      "start": "ch5-001",
      "complete": {
        "title": "编译通过。你第一次觉得红字有点道理。",
        "text": "所有权、借用、生命周期，你在一天里被它们轮流教育了一遍。\n下一站：`Cargo.toml` 里的第一个依赖。"
      },
      "screens": {
        "ch5-002": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
          "title": "命令提示符",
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
          "title": "命令提示符",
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
          "title": "命令提示符",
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
          "title": "命令提示符",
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
        },
        "ch5-005b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
              "help: consider using an index loop"
            ]
          ]
        },
        "ch5-005c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error[E0502]: cannot borrow `users` as mutable..."
            ],
            [
              "dim",
              "note: borrow checker runs even in unsafe code"
            ]
          ]
        },
        "ch5-006": {
          "app": "vscode",
          "badge": "CODE",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "fn pick(a: &str, b: &str) -> &str {"
            ],
            [
              "err",
              "error[E0106]: missing lifetime specifier"
            ],
            [
              "dim",
              "expected named lifetime parameter"
            ]
          ]
        },
        "ch5-008b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo clippy"
            ],
            [
              "warn",
              "warning: you're allocating a String just to return a slice of it"
            ],
            [
              "dim",
              "help: consider returning `&str` with a lifetime"
            ]
          ]
        },
        "ch5-008c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error: lifetime may not live long enough"
            ],
            [
              "dim",
              "`'static` is not satisfied"
            ]
          ]
        },
        "ch5-011b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error[E0499]: cannot borrow `store.users` as mutable more than once at a time"
            ],
            [
              "dim",
              "（first() 现在也需要 `&mut self`）"
            ]
          ]
        },
        "ch5-011c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "err",
              "error: process didn't exit successfully: ... (0xc0000005)"
            ],
            [
              "dim",
              "（悬垂引用）"
            ]
          ]
        },
        "ch5-014b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error[E0499]: cannot borrow `users` as mutable more than once at a time"
            ]
          ]
        },
        "ch5-014c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo check"
            ],
            [
              "err",
              "error[E0382]: borrow of moved value: `users`"
            ],
            [
              "dim",
              "value moved here, in previous function call"
            ]
          ]
        },
        "ch5-017": {
          "app": "vscode",
          "badge": "CODE",
          "title": "Cargo.toml — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "[dependencies]"
            ],
            [
              "ok",
              "axum = \"0.7\""
            ],
            [
              "dim",
              "（第一个真正的依赖）"
            ]
          ]
        }
      },
      "nodes": {
        "ch5-001": {
          "speaker": "narrator",
          "text": "你把那段“边遍历边修改”的逻辑抄了过来：\n`let mut users = vec![\"alice\", \"bob\"];`\n`for u in &users { users.push(\"carol\"); }`",
          "next": "ch5-002",
          "effects": {
            "time": 40
          }
        },
        "ch5-002": {
          "speaker": "narrator",
          "text": "`cargo check` 毫不犹豫地红了。\n编译器指着 `for u in &users`：你一边借着它，一边又想往里塞人。",
          "next": "ch5-003",
          "effects": {
            "time": 40
          }
        },
        "ch5-003": {
          "speaker": "you",
          "text": "“我就想往列表里加个人，它至于吗？”",
          "next": "ch5-004",
          "effects": {
            "time": 40
          }
        },
        "ch5-004": {
          "speaker": "narrator",
          "text": "为什么不能边遍历边 `push`？你决定——",
          "effects": {
            "time": 40
          },
          "choices": [
            {
              "text": "先记下长度，用下标循环 `for i in 0..len { ... }`",
              "next": "ch5-005a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 40
              },
              "log": "改成下标循环",
              "why": "`for u in &users` 在整个循环期间借用了 `users`（不可变），循环里再 `push` 需要可变借用，两者不能同时存在。下标循环不持有借用。"
            },
            {
              "text": "给 `users` 加上 `mut` 就行了",
              "next": "ch5-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 40
              },
              "log": "又给 users 加了一次 mut",
              "why": "`users` 已经是 `let mut` 了。报错不是因为它不够可变，而是因为遍历期间它已经被借走了。"
            },
            {
              "text": "用 `unsafe { ... }` 把 `push` 包起来",
              "next": "ch5-005c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 40
              },
              "log": "试图用 unsafe 绕过借用检查",
              "why": "`unsafe` 不会关闭借用检查器，它只放开少数底层操作。这段代码照样编译不过。"
            }
          ]
        },
        "ch5-005a": {
          "speaker": "narrator",
          "text": "编译通过。但输出里出现了两个 `carol`，你又花十分钟才想明白：`len` 是在循环外面算的。\n至少它按你说的做了。",
          "next": "ch5-006",
          "effects": {
            "time": 40
          }
        },
        "ch5-005b": {
          "speaker": "narrator",
          "text": "你把 `let users` 改成 `let mut users`，编译器：`users` 已经是可变的了。报错一字没变。\n你回到报错下方的 `help:`，发现它建议的是“换个遍历方式”。",
          "next": "ch5-006",
          "effects": {
            "time": 40
          }
        },
        "ch5-005c": {
          "speaker": "narrator",
          "text": "编译器仍然报 `E0502`，还多了一句：`borrow checker runs even in unsafe code`。\n你删掉 `unsafe`，老老实实去看提示。",
          "next": "ch5-006",
          "effects": {
            "time": 40
          }
        },
        "ch5-006": {
          "speaker": "narrator",
          "text": "接着你要写一个“挑出更长的名字”的函数：\n`fn pick(a: &str, b: &str) -> &str { if a.len() > b.len() { a } else { b } }`\n编译器要你给它标生命周期。",
          "next": "ch5-007",
          "effects": {
            "time": 40
          }
        },
        "ch5-007": {
          "speaker": "narrator",
          "text": "给 `pick` 写生命周期，你写——",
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
              "log": "用 'a 标出了生命周期",
              "why": "两个入参都是引用、又返回引用时，编译器无法判断返回值跟谁同寿，必须用 `<'a>` 明确标出来。"
            },
            {
              "text": "把返回值改成 `String`，`a.to_string()` 糊弄过去",
              "next": "ch5-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 40
              },
              "log": "把返回值改成 String",
              "why": "改成 `String` 确实能编译，但每个调用点都会多一次分配和拷贝；你只是借用已有数据，没必要交出所有权。"
            },
            {
              "text": "给返回值加上 `'static`，让它活得最久",
              "next": "ch5-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 40
              },
              "log": "给返回值标了 'static",
              "why": "`'static` 意味着引用要活到程序结束。`a` 和 `b` 都是调用方借来的，编译器不会允许你把它标成 `'static`。"
            }
          ]
        },
        "ch5-008a": {
          "speaker": "narrator",
          "text": "生命周期标上，编译通过。\n你忽然觉得 `<'a>` 没那么神秘——它只是告诉编译器：“返回的东西，和输入活得一样久。”",
          "next": "ch5-009",
          "effects": {
            "time": 40
          }
        },
        "ch5-008b": {
          "speaker": "narrator",
          "text": "编译通过了。但 `clippy` 在屏幕上说了一句：\n`you're allocating a String just to return a slice of it`。\n你把它改回带 `'a` 的版本。",
          "next": "ch5-009",
          "effects": {
            "time": 40
          }
        },
        "ch5-008c": {
          "speaker": "narrator",
          "text": "编译器：`lifetime may not live long enough`。\n你只好老老实实写 `<'a>`，让返回值和输入绑在一起。",
          "next": "ch5-009",
          "effects": {
            "time": 40
          }
        },
        "ch5-009": {
          "speaker": "narrator",
          "text": "下一个：一个存着用户的 `Store` 结构体。\n`let f = store.first(); store.users.push(\"dave\".into()); println!(\"{f}\");`\n又是 `E0502`，这次是 `first()` 和 `push` 撞在了一起。",
          "next": "ch5-010",
          "effects": {
            "time": 40
          }
        },
        "ch5-010": {
          "speaker": "narrator",
          "text": "又报 `E0502` 了，这次你决定——",
          "effects": {
            "time": 40
          },
          "choices": [
            {
              "text": "先把 `f` 打印完，再 `push`",
              "next": "ch5-011a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 40
              },
              "log": "把 println 挪到了 push 前面",
              "why": "`f` 是指向 `store.users` 内部的不可变借用。只要它还活着，就不能可变地动 `store`。缩短借用的寿命就行。"
            },
            {
              "text": "给 `first` 加上 `&mut self`，“可变就能改”",
              "next": "ch5-011b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 40
              },
              "log": "把 first 改成了 &mut self",
              "why": "把 `&self` 改成 `&mut self` 不会解决冲突：一个可变借用也不能和其他借用并存，冲突反而更早发生。"
            },
            {
              "text": "用 `std::mem::transmute` 把 `f` 变出来",
              "next": "ch5-011c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 40
              },
              "log": "想用 transmute 绕过借用检查",
              "why": "`transmute` 会把借用关系从编译器眼前藏起来，悬垂引用就是这么来的。这是 UB，不是解法。"
            }
          ]
        },
        "ch5-011a": {
          "speaker": "narrator",
          "text": "你把 `println!` 挪到 `push` 前面，编译通过。\n你记住了第一句 Rust 格言：**借用越短越好**。",
          "next": "ch5-012",
          "effects": {
            "time": 40
          }
        },
        "ch5-011b": {
          "speaker": "narrator",
          "text": "编译器：`cannot borrow store.users as mutable more than once at a time`，而且现在 `first()` 连调用都要 `let mut store`。\n你把它改回 `&self`，改成先打印再 `push`。",
          "next": "ch5-012",
          "effects": {
            "time": 40
          }
        },
        "ch5-011c": {
          "speaker": "narrator",
          "text": "屏幕跑出一串乱码，程序在 `push` 之后直接崩了——正是悬垂引用。\n你删掉 `transmute`，改成先打印再 `push`。",
          "next": "ch5-012",
          "effects": {
            "time": 40
          }
        },
        "ch5-012": {
          "speaker": "narrator",
          "text": "最后一个：你想把第一个用户的名字也传进 `add_user(&mut users, &users[0])`。\n编译器连标了两个 `mut`，还是不放行。",
          "next": "ch5-013",
          "effects": {
            "time": 40
          }
        },
        "ch5-013": {
          "speaker": "narrator",
          "text": "`&mut users` 和 `&users[0]` 撞车，你决定——",
          "effects": {
            "time": 40
          },
          "choices": [
            {
              "text": "先把名字 `clone()` 成独立变量，再调用",
              "next": "ch5-014a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 40
              },
              "log": "先 clone 了名字再调用",
              "why": "`&mut users` 和 `&users[0]` 是两个同时存在的借用，一个可变一个不可变，不能重叠。先复制一份名字，借用就分开了。"
            },
            {
              "text": "写成 `add_user(&mut users, &mut users[0])`",
              "next": "ch5-014b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 40
              },
              "log": "两个可变借用撞在一起",
              "why": "两个可变借用同时指向同一个 `Vec`，借用检查器无法保证两边不会同时改写同一块内存。"
            },
            {
              "text": "把函数参数改成 `users: Vec<String>`，每次传整个数组",
              "next": "ch5-014c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 40
              },
              "log": "按值传了整个 Vec",
              "why": "按值传会把整个 `Vec` 的所有权交出去，函数返回前你原来的变量就不能用了；每次调用还都要搬一遍整个列表。"
            }
          ]
        },
        "ch5-014a": {
          "speaker": "narrator",
          "text": "复制一份名字，调用通过。\n你有点明白了：借用检查器不是不让你做事，它只是要求你把话说清楚。",
          "next": "ch5-015",
          "effects": {
            "time": 40
          }
        },
        "ch5-014b": {
          "speaker": "narrator",
          "text": "编译器：`cannot borrow users as mutable more than once at a time`。\n你愣了三秒，意识到 `&mut users` 和 `&mut users[0]` 是同一块内存的两次可变借用。",
          "next": "ch5-015",
          "effects": {
            "time": 40
          }
        },
        "ch5-014c": {
          "speaker": "narrator",
          "text": "编译过了，但调用完 `users` 就被函数拿走了，后面那行 `users.len()` 直接报错。\n你只好改回借用，并先 `clone()` 名字。",
          "next": "ch5-015",
          "effects": {
            "time": 40
          }
        },
        "ch5-015": {
          "speaker": "narrator",
          "text": "那天晚上，你第一次觉得编译器的红字没那么烦人。\n它每一条报错都给了你 `help:`，而且几乎每次都是对的。",
          "next": "ch5-016",
          "effects": {
            "time": 40
          }
        },
        "ch5-016": {
          "speaker": "you",
          "text": "“行吧。开始写真正的接口。”",
          "next": "ch5-017",
          "effects": {
            "time": 40
          }
        },
        "ch5-017": {
          "speaker": "narrator",
          "text": "你打开 `Cargo.toml`，准备加第一个依赖：`axum`，一个 Web 框架。",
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
      "title": "依赖地狱",
      "tagline": "crates.io 的进度条，比人生还漫长。",
      "goal": "把 axum 和 serde 拉下来，让第一个 JSON 接口跑起来。",
      "status": "ready",
      "minutes": 345,
      "start": "ch6-001",
      "complete": {
        "title": "JSON 接口上线了——在 localhost 上。",
        "text": "137 个 crate，一个路由，一行 JSON。\n你看着它，觉得旧后端那 400 毫秒的响应，好像也没那么遥远。"
      },
      "screens": {
        "ch6-002": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
              "（已经闪了十分钟）"
            ]
          ]
        },
        "ch6-005a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
              "100% 编译 137 个依赖"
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
          "title": "命令提示符",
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
              "（终端里 cargo run 正在监听）"
            ]
          ]
        },
        "ch6-005b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "err",
              "error: failed to connect to 127.0.0.1:7890"
            ],
            [
              "dim",
              "（代理软件根本没开）"
            ]
          ]
        },
        "ch6-005c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "warn",
              "Updating crates.io index"
            ],
            [
              "dim",
              "（手动塞进 src/ 的 axum 并没有被用到）"
            ]
          ]
        },
        "ch6-006": {
          "app": "vscode",
          "badge": "CODE",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "use axum::{routing::get, Router};"
            ],
            [
              "ok",
              "let app = Router::new().route(\"/\", get(|| async { \"Hello, Rust!\" }));"
            ],
            [
              "dim",
              "0 errors"
            ]
          ]
        },
        "ch6-008": {
          "app": "browser",
          "badge": "WEB",
          "title": "Serde — 文档",
          "url": "https://serde.rs/",
          "lines": [
            [
              "out",
              "Serde: Serialize / Deserialize"
            ],
            [
              "ok",
              "serde = { version = \"1\", features = [\"derive\"] }"
            ],
            [
              "dim",
              "docs.rs/serde"
            ]
          ]
        },
        "ch6-009": {
          "app": "vscode",
          "badge": "CODE",
          "title": "Cargo.toml — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "[dependencies]"
            ],
            [
              "dim",
              "axum = \"0.7\""
            ],
            [
              "out",
              "serde = { version = \"1\" }"
            ],
            [
              "warn",
              "#[derive(Serialize)] 还没有 derive 特性"
            ]
          ]
        },
        "ch6-011b": {
          "app": "vscode",
          "badge": "CODE",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "impl Serialize for User {"
            ],
            [
              "dim",
              "    fn serialize<S>(&self, s: S) -> Result<S::Ok, S::Error> {"
            ],
            [
              "err",
              "// 第 30 个字段还没写完"
            ],
            [
              "dim",
              "（手写太长了）"
            ]
          ]
        },
        "ch6-011c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "err",
              "error: failed to select a version for the requirement `serde_derive`"
            ],
            [
              "dim",
              "（版本和 serde 对不上）"
            ]
          ]
        },
        "ch6-015": {
          "app": "vscode",
          "badge": "CODE",
          "title": "handlers.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "async fn list_users(State(pool): State<PgPool>) -> Json<Vec<User>> {"
            ],
            [
              "dim",
              "    let users = sqlx::query_as!(\"SELECT id, name FROM users\")"
            ],
            [
              "dim",
              "        .fetch_all(&pool).await.unwrap();"
            ],
            [
              "dim",
              "    Json(users)"
            ]
          ]
        },
        "ch6-017": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "dim",
              "（等待启动服务）"
            ]
          ]
        },
        "ch6-018b": {
          "app": "browser",
          "badge": "WEB",
          "title": "src/main.rs - Google 搜索",
          "url": "https://www.google.com/search?q=src/main.rs",
          "lines": [
            [
              "out",
              "搜索结果"
            ],
            [
              "dim",
              "一堆教程：如何用浏览器打开本地文件"
            ],
            [
              "warn",
              "（浏览器打不开你的服务）"
            ]
          ]
        },
        "ch6-018c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "ok",
              "Finished `dev` profile [unoptimized + debuginfo] target(s)"
            ],
            [
              "dim",
              "（只编译，不运行）"
            ]
          ]
        }
      },
      "nodes": {
        "ch6-001": {
          "speaker": "narrator",
          "text": "你打开 `Cargo.toml`，在 `[dependencies]` 下面加了一行：\n`axum = \"0.7\"`",
          "next": "ch6-002",
          "effects": {
            "time": 15
          }
        },
        "ch6-002": {
          "speaker": "narrator",
          "text": "`cargo build` 启动了。\n`Updating crates.io index` 闪了一下，又闪了一下，然后就这么一直闪了下去。",
          "next": "ch6-003",
          "effects": {
            "time": 15
          }
        },
        "ch6-003": {
          "speaker": "you",
          "text": "“`Updating crates.io index` 这行，已经闪了十分钟了。”",
          "next": "ch6-004",
          "effects": {
            "time": 15
          }
        },
        "ch6-004": {
          "speaker": "narrator",
          "text": "下载卡住，你决定——",
          "effects": {
            "time": 15
          },
          "choices": [
            {
              "text": "在 `~/.cargo/config.toml` 里配一个镜像源（如 rsproxy），再 `cargo build`",
              "next": "ch6-005a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 15
              },
              "log": "配置了 crates.io 镜像",
              "why": "crates.io 的索引和包体在国内经常超时。配置镜像源，是最稳定也最快的解法。"
            },
            {
              "text": "把系统代理设成 `127.0.0.1:7890`（虽然没开代理软件）",
              "next": "ch6-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 15
              },
              "log": "设了一个不存在的代理",
              "why": "代理软件没启动，所有请求都会连到一个不存在的端口，比直连还慢。"
            },
            {
              "text": "去网上手动下载 `axum.crate`，解压到 `src/` 里",
              "next": "ch6-005c",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 15
              },
              "log": "把 axum 压缩包解压进了 src",
              "why": "cargo 不会从 `src/` 里找依赖。手动塞进去的源码没有版本记录，也没法传递依赖。"
            }
          ]
        },
        "ch6-005a": {
          "speaker": "narrator",
          "text": "镜像配好，`Updating crates.io index` 两秒就过了。\n然后是下载、编译 137 个依赖——第一次编译，十五分钟。",
          "next": "ch6-006",
          "effects": {
            "time": 15
          }
        },
        "ch6-005b": {
          "speaker": "narrator",
          "text": "终端直接报 `failed to connect to 127.0.0.1:7890`。\n你翻了半天设置，才发现代理软件根本没开。关掉代理、配好镜像，索引两秒就过了。",
          "next": "ch6-006",
          "effects": {
            "time": 15
          }
        },
        "ch6-005c": {
          "speaker": "narrator",
          "text": "你解压了 `axum.crate`，`cargo build` 依然在 `Updating crates.io index` 那里转圈。\n你删掉 `src/axum`，去配了镜像，索引两秒就过了。",
          "next": "ch6-006",
          "effects": {
            "time": 15
          }
        },
        "ch6-006": {
          "speaker": "narrator",
          "text": "编译通过。你写下了第一个路由，然后盯着屏幕看它有没有报错。\n没有。你不太习惯。",
          "next": "ch6-007",
          "effects": {
            "time": 15
          }
        },
        "ch6-007": {
          "speaker": "narrator",
          "text": "就这几行。没有红色波浪线，保存之后，状态栏上是 `0 errors`。",
          "next": "ch6-008",
          "effects": {
            "time": 15
          }
        },
        "ch6-008": {
          "speaker": "narrator",
          "text": "接着你想把 JSON 也做了，于是翻开文档：`serde` + `serde_json`。\n你在 `[dependencies]` 里写下：`serde = { version = \"1\", features = [\"derive\"] }`。",
          "next": "ch6-009",
          "effects": {
            "time": 15
          }
        },
        "ch6-009": {
          "speaker": "you",
          "text": "“等一下，`features = [\"derive\"]` 是什么？直接写 `serde = \"1\"` 不行吗？”",
          "next": "ch6-010",
          "effects": {
            "time": 15
          }
        },
        "ch6-010": {
          "speaker": "narrator",
          "text": "`features = [\"derive\"]` 要不要加？",
          "effects": {
            "time": 15
          },
          "choices": [
            {
              "text": "加上：`#[derive(Serialize, Deserialize)]` 来自 `derive` 特性",
              "next": "ch6-011a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 15
              },
              "log": "给 serde 开了 derive 特性",
              "why": "serde 默认不带 derive 宏。不加这个 feature，`#[derive(Serialize)]` 会报 `cannot find derive macro`。"
            },
            {
              "text": "不加，自己手写 `impl Serialize for User`",
              "next": "ch6-011b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 15
              },
              "log": "决定手写 Serialize 实现",
              "why": "手写 `impl Serialize` 要几十行代码，还要处理字段名、`Option`、嵌套结构。这活本来就是 derive 宏干的。"
            },
            {
              "text": "同时把 `serde_derive` 也写进 `Cargo.toml`",
              "next": "ch6-011c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 15
              },
              "log": "同时写了 serde 和 serde_derive",
              "why": "`serde_derive` 的版本必须和 `serde` 完全对齐，手写两个依赖很容易版本打架；`features = [\"derive\"]` 会自动帮你对齐。"
            }
          ]
        },
        "ch6-011a": {
          "speaker": "narrator",
          "text": "你写下 `#[derive(Serialize, Deserialize)] struct User { id: u32, name: String }`。\n编译器没有意见。",
          "next": "ch6-012",
          "effects": {
            "time": 15
          }
        },
        "ch6-011b": {
          "speaker": "narrator",
          "text": "你写到第三十个字段时放弃了。手写的 `impl` 里 `serialize_map` 的调用还没写对。\n你回到 `Cargo.toml`，加上了 `features = [\"derive\"]`。",
          "next": "ch6-012",
          "effects": {
            "time": 15
          }
        },
        "ch6-011c": {
          "speaker": "narrator",
          "text": "`cargo build` 报 `failed to select a version for serde_derive`：你写的版本和 `serde` 解析出来的版本不兼容。\n你删掉它，改用 `features = [\"derive\"]`。",
          "next": "ch6-012",
          "effects": {
            "time": 15
          }
        },
        "ch6-012": {
          "speaker": "narrator",
          "text": "`cargo build` 通过。你顺手打开 `cargo tree --depth 1`，想看看自己到底引进了多少东西。",
          "next": "ch6-013",
          "effects": {
            "time": 15
          }
        },
        "ch6-013": {
          "speaker": "narrator",
          "text": "树长出来了。`axum` 下面挂着几个耳熟的名字，再往下是一百多个你从没听过的。",
          "next": "ch6-014",
          "effects": {
            "time": 15
          }
        },
        "ch6-014": {
          "speaker": "narrator",
          "text": "137 个 crate。你盯着这个数字，忽然想起旧后端那一行 `npm install` 装出来的 `node_modules`。\n“半斤八两。”你小声说。",
          "next": "ch6-015",
          "effects": {
            "time": 15
          }
        },
        "ch6-015": {
          "speaker": "narrator",
          "text": "你写下第一个真正的接口：`GET /api/users`，返回一个 `Json<Vec<User>>`。",
          "next": "ch6-016",
          "effects": {
            "time": 15
          }
        },
        "ch6-016": {
          "speaker": "you",
          "text": "“编译过了。那……跑起来看看？”",
          "next": "ch6-017",
          "effects": {
            "time": 15
          }
        },
        "ch6-017": {
          "speaker": "narrator",
          "text": "怎么看到接口的返回，你决定——",
          "effects": {
            "time": 15
          },
          "choices": [
            {
              "text": "`cargo run`，然后用浏览器打开 `http://127.0.0.1:3000/api/users`",
              "next": "ch6-018a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 15
              },
              "log": "cargo run 后访问了接口",
              "why": "`Router` 只是描述路由，真正监听端口的是 `axum::serve`。启动后必须实际请求一次，才算跑通。"
            },
            {
              "text": "在浏览器地址栏输入 `src/main.rs`",
              "next": "ch6-018b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 15
              },
              "log": "用浏览器打开了 main.rs",
              "why": "浏览器不会读源码。你的服务需要一个真正在监听端口的 HTTP 服务。"
            },
            {
              "text": "以为 `cargo build` 会顺便把服务启动",
              "next": "ch6-018c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 15
              },
              "log": "以为 build 会启动服务",
              "why": "`cargo build` 只编译，不运行。启动服务要用 `cargo run`，或直接运行编译出的可执行文件。"
            }
          ]
        },
        "ch6-018a": {
          "speaker": "narrator",
          "text": "`cargo run` 之后，终端安静地停住了——它在监听。\n浏览器里出现一行 JSON：`[{\"id\":1,\"name\":\"alice\"}]`。\n这是你写的第一段 Rust 后端代码，它真的在响应。",
          "next": "ch6-019",
          "effects": {
            "time": 15
          }
        },
        "ch6-018b": {
          "speaker": "narrator",
          "text": "你在浏览器地址栏里输入了 `src/main.rs`，浏览器把它当成了搜索词。\n你这才意识到需要一个真正在跑的服务，于是 `cargo run`，再访问 `127.0.0.1:3000`。",
          "next": "ch6-019",
          "effects": {
            "time": 15
          }
        },
        "ch6-018c": {
          "speaker": "narrator",
          "text": "你等了半天没反应。`cargo build` 只编译。\n你改成 `cargo run`，终端开始监听，浏览器里出现了 JSON。",
          "next": "ch6-019",
          "effects": {
            "time": 15
          }
        },
        "ch6-019": {
          "speaker": "narrator",
          "text": "接口通了。你把它发给旧后端的老用户看，对方回了一个字：“哦。”\n你有点不甘心，决定让它连上真正的数据库。",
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
      "title": "link.exe 失踪案",
      "tagline": "编译器没问题，链接器没找到——可你明明装了 Rust。",
      "goal": "装上 MSVC 生成工具，让 `sqlx` 真正链接成一个能跑的程序。",
      "status": "ready",
      "minutes": 510,
      "start": "ch7-001",
      "complete": {
        "title": "链接成功，数据库也连上了。",
        "text": "路由、模型、迁移，全都跑起来了。\n你看着这个项目，第一次觉得它像个真正的后端。"
      },
      "screens": {
        "ch7-002": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
              "使用 C++ 的桌面开发  ☑"
            ],
            [
              "bar",
              "100% 正在准备"
            ],
            [
              "ok",
              "安装完成"
            ]
          ]
        },
        "ch7-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
              "（还是原来那个终端）"
            ]
          ]
        },
        "ch7-010a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
          "title": "命令提示符",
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
        },
        "ch7-005b": {
          "app": "installer",
          "badge": "EXE",
          "title": "Visual Studio Installer",
          "lines": [
            [
              "out",
              "Visual Studio Community"
            ],
            [
              "bar",
              "100% 安装完成"
            ],
            [
              "dim",
              "已用空间: 12 GB"
            ],
            [
              "warn",
              "未勾选: 使用 C++ 的桌面开发"
            ]
          ]
        },
        "ch7-005c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "err",
              "error: linker `gcc` not found"
            ]
          ]
        },
        "ch7-006": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "dim",
              "▊"
            ]
          ]
        },
        "ch7-010b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
              "（重装 Rust 没有用）"
            ]
          ]
        },
        "ch7-010c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\>copy link.exe C:\\Windows\\System32\\"
            ],
            [
              "err",
              "拒绝访问。"
            ],
            [
              "dim",
              "（就算复制过去，也会缺 mspdbcore.dll）"
            ]
          ]
        },
        "ch7-012": {
          "app": "vscode",
          "badge": "CODE",
          "title": "api.php — legacy-backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "async function handleRequest($req) {"
            ],
            [
              "dim",
              "    await fetchUpstream();"
            ],
            [
              "dim",
              "    await fetchUpstream();"
            ],
            [
              "dim",
              "}"
            ]
          ]
        }
      },
      "nodes": {
        "ch7-001": {
          "speaker": "narrator",
          "text": "你决定用 `sqlx` 连数据库，把它加进 `Cargo.toml`，然后 `cargo build`。\n编译一路绿灯，直到最后一步。",
          "next": "ch7-002",
          "effects": {
            "time": 30
          }
        },
        "ch7-002": {
          "speaker": "narrator",
          "text": "你只是想连个数据库，编译器却开始向你要 Visual Studio。",
          "next": "ch7-003",
          "effects": {
            "time": 30
          }
        },
        "ch7-003": {
          "speaker": "you",
          "text": "“我装的是 Rust，不是 Visual Studio 啊？”",
          "next": "ch7-004",
          "effects": {
            "time": 30
          }
        },
        "ch7-004": {
          "speaker": "narrator",
          "text": "`link.exe` 找不到，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "安装 Visual Studio Build Tools，勾上“使用 C++ 的桌面开发”",
              "next": "ch7-005a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "装了 Build Tools 和 C++ 生成工具",
              "why": "MSVC 工具链的 Rust 要靠 `link.exe` 生成 exe，它随 Visual Studio 的 C++ 生成工具一起安装。`rustup` 只装编译器，不带链接器。"
            },
            {
              "text": "安装完整版 Visual Studio Community，一路默认",
              "next": "ch7-005b",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "装了完整版 Visual Studio",
              "why": "完整版 VS 有 10 GB，默认还不勾 C++ 桌面开发，装完一样缺 `link.exe`。你要的只是 Build Tools。"
            },
            {
              "text": "`rustup default stable-gnu`，换个 GNU 工具链",
              "next": "ch7-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "切到了 GNU 工具链",
              "why": "GNU 工具链需要 MinGW 的 `gcc` 和 `ld`，而 MinGW 不在 Rust 里。没装 MinGW 的话，只是把 `link.exe` 换成 `gcc not found`。"
            }
          ]
        },
        "ch7-005a": {
          "speaker": "narrator",
          "text": "安装器在后台跑了四十分钟，进度停在“正在准备”。你泡了杯茶，又泡了一杯。\n最后一行终于变成：`安装完成`。",
          "next": "ch7-006",
          "effects": {
            "time": 30
          }
        },
        "ch7-005b": {
          "speaker": "narrator",
          "text": "Visual Studio 装了一下午，12 GB。\n`cargo build` 依然报 `link.exe` 找不到——默认组件里没有 C++ 生成工具。\n你只好打开安装器，补装 Build Tools。",
          "next": "ch7-006",
          "effects": {
            "time": 30
          }
        },
        "ch7-005c": {
          "speaker": "narrator",
          "text": "编译报错变了：`error: linker gcc not found`。\n你在终端里站了一会儿，把工具链切回 `stable-msvc`，然后去下载 Build Tools。",
          "next": "ch7-006",
          "effects": {
            "time": 30
          }
        },
        "ch7-006": {
          "speaker": "narrator",
          "text": "Build Tools 装完了。你信心满满地打开那个一直开着的终端，`cargo build`。",
          "next": "ch7-007",
          "effects": {
            "time": 30
          }
        },
        "ch7-007": {
          "speaker": "narrator",
          "text": "熟悉的红字又出现了，一字不差。\n你明明刚装完 Build Tools——至少安装器是这么说的。",
          "next": "ch7-008",
          "effects": {
            "time": 30
          }
        },
        "ch7-008": {
          "speaker": "you",
          "text": "“我明明装了啊？！”",
          "next": "ch7-009",
          "effects": {
            "time": 30
          }
        },
        "ch7-009": {
          "speaker": "narrator",
          "text": "装完了还报同一个错，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "重新打开一个终端，再 `cargo build`",
              "next": "ch7-010a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "新开终端后编译通过",
              "why": "Build Tools 把路径写进了系统环境变量，但已经打开的终端不会自动更新 PATH。重开一个终端就行。"
            },
            {
              "text": "重新安装 Rust 工具链",
              "next": "ch7-010b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "重装了 Rust 工具链",
              "why": "Rust 工具链本身没有问题。重装它不会把 Visual Studio 的 `link.exe` 变出来，只会多花半小时。"
            },
            {
              "text": "把 Build Tools 目录里的 `link.exe` 复制到 `C:\\Windows\\System32`",
              "next": "ch7-010c",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "想把 link.exe 复制到 System32",
              "why": "`link.exe` 依赖一堆同目录的 DLL 和库文件，单独复制过去只会报更多找不到。改 PATH 才是正路。"
            }
          ]
        },
        "ch7-010a": {
          "speaker": "narrator",
          "text": "新开的终端里，`cargo build` 通过了。链接器开始工作，屏幕上滚过一长串 `Compiling`。",
          "next": "ch7-011",
          "effects": {
            "time": 30
          }
        },
        "ch7-010b": {
          "speaker": "narrator",
          "text": "重装完 Rust，`cargo build` 还是那句 `link.exe` 找不到。\n你在新开的终端里试了试——它居然过了。",
          "next": "ch7-011",
          "effects": {
            "time": 30
          }
        },
        "ch7-010c": {
          "speaker": "narrator",
          "text": "系统提示 `拒绝访问`（没有管理员权限）。就算复制过去，也只会报缺 `mspdbcore.dll`。\n你放弃了，重新打开一个终端，编译通过。",
          "next": "ch7-011",
          "effects": {
            "time": 30
          }
        },
        "ch7-011": {
          "speaker": "narrator",
          "text": "数据库也连上了。迁移跑完，表建好了，`/api/users` 返回的是数据库里真正的记录。\n你看着自己写的路由、模型、迁移，忽然觉得——这个项目真的像个后端了。",
          "next": "ch7-012",
          "effects": {
            "time": 30
          }
        },
        "ch7-012": {
          "speaker": "narrator",
          "text": "然后你打开旧后端的 `async` 接口，准备把“并发请求”那部分抄过来。",
          "next": "ch7-013",
          "effects": {
            "time": 30
          }
        },
        "ch7-013": {
          "speaker": "you",
          "text": "“Rust 里……应该有 `async` 吧？”",
          "next": "ch7-014",
          "effects": {
            "time": 30
          }
        },
        "ch7-014": {
          "speaker": "narrator",
          "text": "你写下 `async fn main()`，编译器给了你一个你从没见过的报错。",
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
      "title": "异步深渊",
      "tagline": "`async` 只是语法，真正干活的是别人。",
      "goal": "用 Tokio 把并发请求跑起来，并且别让它死锁。",
      "status": "ready",
      "minutes": 660,
      "start": "ch8-001",
      "complete": {
        "title": "并发跑通了，延迟 12 毫秒。",
        "text": "旧后端 400 毫秒的接口，现在是 12 毫秒。\n你把 `cargo build --release` 敲进终端，准备把它真正发布出去。"
      },
      "screens": {
        "ch8-004a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build"
            ],
            [
              "bar",
              "100% 编译 100+ 个 crate"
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
              "GET /api/users  — 卡住了 5 秒"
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
              "定时任务: tokio::time::sleep(5s).await"
            ]
          ]
        },
        "ch8-013": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
          "title": "命令提示符",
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
              "压测 10 分钟：0 死锁，0 panic"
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
              "旧后端: 400ms"
            ]
          ]
        },
        "ch8-004b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo run"
            ],
            [
              "err",
              "thread 'main' panicked: there is no reactor running"
            ],
            [
              "dim",
              "must be called from the context of a Tokio 1.x runtime"
            ]
          ]
        },
        "ch8-004c": {
          "app": "vscode",
          "badge": "CODE",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "let mut fut = Box::pin(fetch_a());"
            ],
            [
              "warn",
              "// 手动 poll 第四十行"
            ],
            [
              "err",
              "Pin<&mut dyn Future> …… 不知道该放哪"
            ]
          ]
        },
        "ch8-008b": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "压测 200 并发"
            ],
            [
              "err",
              "GET /api/users   200   4000ms"
            ],
            [
              "dim",
              "线程池已满"
            ]
          ]
        },
        "ch8-008c": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "fetch_a   等待中"
            ],
            [
              "out",
              "fetch_b   等待中"
            ],
            [
              "err",
              "CPU 占用 100%"
            ],
            [
              "dim",
              "（一个请求都没发出去）"
            ]
          ]
        },
        "ch8-011b": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "定时任务: 睡眠 5 秒"
            ],
            [
              "err",
              "GET /api/users   卡住 5000ms"
            ],
            [
              "dim",
              "（同一线程上的任务全停了）"
            ]
          ]
        },
        "ch8-011c": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "定时任务: loop { spin_loop(); }"
            ],
            [
              "err",
              "CPU 占用 100%"
            ],
            [
              "dim",
              "GET /api/users   超时"
            ]
          ]
        },
        "ch8-016b": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "GET /api/users   200   12ms"
            ],
            [
              "warn",
              "线程 A: 等待锁"
            ],
            [
              "warn",
              "线程 B: 等待锁"
            ],
            [
              "err",
              "deadlock detected"
            ]
          ]
        },
        "ch8-016c": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "GET /api/users   200   12ms"
            ],
            [
              "err",
              "GET /api/users   无响应"
            ],
            [
              "dim",
              "（第二个请求就卡住了）"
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
          "text": "“`main` 不能是 async？那 async 的代码放哪？”",
          "next": "ch8-003",
          "effects": {
            "time": 30
          }
        },
        "ch8-003": {
          "speaker": "narrator",
          "text": "怎么让 async 代码真正跑起来，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "加 `tokio = { version = \"1\", features = [\"full\"] }`，给 `main` 标 `#[tokio::main]`",
              "next": "ch8-004a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "装了 tokio 并用了 #[tokio::main]",
              "why": "async 只是语法，真正调度任务的是运行时。`#[tokio::main]` 会把你的 `main` 包进一个 Tokio 运行时里。"
            },
            {
              "text": "只加 `futures = \"0.3\"`，用 `futures::executor::block_on` 跑",
              "next": "ch8-004b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "用 futures 的 block_on 硬跑",
              "why": "`futures` 的 `block_on` 能跑最简单的 future，但没有定时器、没有 IO 驱动，任何 `tokio::time` 或网络操作都会 panic。"
            },
            {
              "text": "自己写一个 `poll` 循环，手动驱动 future",
              "next": "ch8-004c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 30
              },
              "log": "决定手写 poll 循环",
              "why": "手动 `poll` 需要 `Waker`、`Pin`、状态机，一百行起步，还极容易把 CPU 跑满。运行时就是为这个存在的。"
            }
          ]
        },
        "ch8-004a": {
          "speaker": "narrator",
          "text": "`#[tokio::main]` 一加，编译器安静了。\n`cargo run` 第一次编译出 100 多个 crate，用了八分钟。",
          "next": "ch8-005",
          "effects": {
            "time": 30
          }
        },
        "ch8-004b": {
          "speaker": "narrator",
          "text": "编译过了，可一运行就 panic：\n`there is no reactor running, must be called from the context of a Tokio 1.x runtime`。\n你只好加上 `tokio`，给 `main` 标上 `#[tokio::main]`。",
          "next": "ch8-005",
          "effects": {
            "time": 30
          }
        },
        "ch8-004c": {
          "speaker": "narrator",
          "text": "你写到第四十行时，已经不知道 `Pin` 该放哪了。\n最后你还是加了 `tokio`，删掉自己写的那套东西，`#[tokio::main]` 一行搞定。",
          "next": "ch8-005",
          "effects": {
            "time": 30
          }
        },
        "ch8-005": {
          "speaker": "narrator",
          "text": "现在你可以写并发请求了。第一个接口要同时查三个上游：\n`let a = fetch_a().await; let b = fetch_b().await; let c = fetch_c().await;`\n日志里三条时间戳一前一后，总耗时 900 毫秒。",
          "next": "ch8-006",
          "effects": {
            "time": 30
          }
        },
        "ch8-006": {
          "speaker": "you",
          "text": "“三个请求，怎么还是排队一个个跑？”",
          "next": "ch8-007",
          "effects": {
            "time": 30
          }
        },
        "ch8-007": {
          "speaker": "narrator",
          "text": "让三个请求并发，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "用 `tokio::join!(fetch_a(), fetch_b(), fetch_c())` 同时等待三个 future",
              "next": "ch8-008a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "用 tokio::join! 并发三个请求",
              "why": "`.await` 是一个接一个等。`tokio::join!` 把多个 future 同时推进，总耗时取决于最慢的那个，而不是三者之和。"
            },
            {
              "text": "每个请求里塞一个 `std::thread::spawn`，在线程里 `block_on`",
              "next": "ch8-008b",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "每个请求开了一个系统线程",
              "why": "那样能并发，但每个请求占一个系统线程，几百个请求就把线程池打满；而且阻塞线程会让同一线程上的其他 async 任务全部停摆。"
            },
            {
              "text": "用 `loop {}` 轮询三个 future，等它们完成",
              "next": "ch8-008c",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "用 loop 忙等 future",
              "why": "忙等会把一个 CPU 核心跑满，而且 future 不是这么推进的——不 `.await` 它永远不会前进。"
            }
          ]
        },
        "ch8-008a": {
          "speaker": "narrator",
          "text": "三个请求同时发出，总耗时从 900 毫秒降到了 320 毫秒。\n你在日志里看着三条时间戳，第一次对 async 有了实感。",
          "next": "ch8-009",
          "effects": {
            "time": 30
          }
        },
        "ch8-008b": {
          "speaker": "narrator",
          "text": "并发是有了，但压测一到 200 个请求，延迟飙到 4 秒——线程全被 `block_on` 占住了。\n你换成了 `tokio::join!`，延迟掉回 320 毫秒。",
          "next": "ch8-009",
          "effects": {
            "time": 30
          }
        },
        "ch8-008c": {
          "speaker": "narrator",
          "text": "风扇立刻转了起来，程序却一个请求都没发出去。\n你查了半天才明白 future 必须被 `.await`。改用 `tokio::join!` 后，三个请求同时完成。",
          "next": "ch8-009",
          "effects": {
            "time": 30
          }
        },
        "ch8-009": {
          "speaker": "narrator",
          "text": "接着你写了一个定时刷新缓存的任务，在 `async` 块里用了 `std::thread::sleep`。\n缓存刷新的时候，接口全卡住了。",
          "next": "ch8-010",
          "effects": {
            "time": 30
          }
        },
        "ch8-010": {
          "speaker": "narrator",
          "text": "`std::thread::sleep` 在 async 里，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "换成 `tokio::time::sleep(Duration::from_secs(5)).await`",
              "next": "ch8-011a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "换成了 tokio::time::sleep",
              "why": "`std::thread::sleep` 会阻塞整个工作线程，同一线程上的其他任务全都停住。`tokio::time::sleep` 只挂起当前任务，让出线程。"
            },
            {
              "text": "保持 `std::thread::sleep`，反正“能睡就行”",
              "next": "ch8-011b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "留着阻塞的 sleep",
              "why": "它能睡，但会让整个运行时卡住：刷新任务睡着的时候，所有请求都在排队。"
            },
            {
              "text": "用 `loop { std::hint::spin_loop(); }` 忙等五秒",
              "next": "ch8-011c",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 30
              },
              "log": "用 spin_loop 忙等",
              "why": "忙等占满一个核心，比阻塞更糟：既浪费 CPU，也不让出线程。"
            }
          ]
        },
        "ch8-011a": {
          "speaker": "narrator",
          "text": "定时任务不再拖慢接口了。你故意在它睡眠时发了个请求，响应还是 12 毫秒。",
          "next": "ch8-012",
          "effects": {
            "time": 30
          }
        },
        "ch8-011b": {
          "speaker": "narrator",
          "text": "定时任务一睡，接口全卡住了五秒。\n你翻文档才看到那句“阻塞调用不要在 async 上下文里直接用”，于是换成了 `tokio::time::sleep`。",
          "next": "ch8-012",
          "effects": {
            "time": 30
          }
        },
        "ch8-011c": {
          "speaker": "narrator",
          "text": "CPU 占用 100%，接口全挂。\n你换成 `tokio::time::sleep(...).await`，世界安静了。",
          "next": "ch8-012",
          "effects": {
            "time": 30
          }
        },
        "ch8-012": {
          "speaker": "narrator",
          "text": "最后一块拼图：一个全局缓存。\n你写了 `static CACHE: Mutex<HashMap<String, String>> = ...`，然后在锁里做了一次 `.await`。",
          "next": "ch8-013",
          "effects": {
            "time": 30
          }
        },
        "ch8-013": {
          "speaker": "narrator",
          "text": "又一种没见过的报错。\n`Send`、`MutexGuard`、`threads`——每个词你都认识，连在一起完全看不懂。",
          "next": "ch8-014",
          "effects": {
            "time": 30
          }
        },
        "ch8-014": {
          "speaker": "you",
          "text": "“又是 `Send`……这到底是什么意思？”",
          "next": "ch8-015",
          "effects": {
            "time": 30
          }
        },
        "ch8-015": {
          "speaker": "narrator",
          "text": "持有 `MutexGuard` 跨 `.await`，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "在 `.await` 之前结束锁的作用域；需要跨 await 就换 `tokio::sync::Mutex`",
              "next": "ch8-016a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "在 await 前释放了锁",
              "why": "`std::sync::Mutex` 的守卫不是 `Send`，不能跟着任务在线程间迁移。要么在 await 前释放锁，要么用异步的 `tokio::sync::Mutex`。"
            },
            {
              "text": "写 `unsafe impl Send`，强行让编译器闭嘴",
              "next": "ch8-016b",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 30
              },
              "log": "用 unsafe impl Send 压下了报错",
              "why": "锁守卫跨线程是未定义行为。`unsafe impl Send` 只是把错误从编译期推迟到运行期。"
            },
            {
              "text": "把守卫存进 `static`，让锁一直不释放",
              "next": "ch8-016c",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "把锁存进了 static",
              "why": "锁一直不释放，下一个请求就永远等下去——这是死锁，不是修复。"
            }
          ]
        },
        "ch8-016a": {
          "speaker": "narrator",
          "text": "你把 `.await` 挪到锁外面，编译通过。\n压测跑了十分钟，没有死锁，没有 panic。",
          "next": "ch8-017",
          "effects": {
            "time": 30
          }
        },
        "ch8-016b": {
          "speaker": "narrator",
          "text": "程序在高并发下偶发死锁，日志里两个线程互相等待。\n你删掉 `unsafe impl Send`，改用 `tokio::sync::Mutex`，问题消失。",
          "next": "ch8-017",
          "effects": {
            "time": 30
          }
        },
        "ch8-016c": {
          "speaker": "narrator",
          "text": "第二个请求进来就再也没返回。\n你看着 `static` 里那个永远不释放的锁，终于明白了什么叫死锁。你把锁改回局部作用域。",
          "next": "ch8-017",
          "effects": {
            "time": 30
          }
        },
        "ch8-017": {
          "speaker": "narrator",
          "text": "异步写完了。`cargo run` 之后，接口响应稳定在 12 毫秒，旧后端是 400 毫秒。\n你决定把它真正发布出去。",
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
      "title": "发布",
      "tagline": "在我电脑上能跑。",
      "goal": "编出 release 版，让它能在别人的电脑上跑起来。",
      "status": "ready",
      "minutes": 510,
      "start": "ch9-001",
      "complete": {
        "title": "在别人电脑上跑起来了。",
        "text": "一个 exe，一份说明，一个仓库。\n接下来，是把它放到一台真正的服务器上。"
      },
      "screens": {
        "ch9-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
          "title": "朋友的电脑 — 命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\friend\\Desktop>backend.exe"
            ],
            [
              "err",
              "系统错误：找不到 VCRUNTIME140.dll"
            ]
          ]
        },
        "ch9-009a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
          "title": "命令提示符",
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
        },
        "ch9-004a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend\\target\\release>backend.exe"
            ],
            [
              "ok",
              "listening on 0.0.0.0:3000"
            ],
            [
              "dim",
              "（窗口一闪而过）"
            ]
          ]
        },
        "ch9-004b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>target\\debug\\backend.exe"
            ],
            [
              "warn",
              "GET /api/users   80ms"
            ],
            [
              "dim",
              "（debug 版没有优化）"
            ]
          ]
        },
        "ch9-004c": {
          "app": "explorer",
          "badge": "EXPLORER",
          "title": "target\\release — 文件资源管理器",
          "lines": [
            [
              "out",
              "target"
            ],
            [
              "dim",
              "  debug\\backend.exe"
            ],
            [
              "ok",
              "  release\\backend.exe"
            ],
            [
              "dim",
              "  release\\backend.pdb"
            ]
          ]
        },
        "ch9-009b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\friend\\Desktop>backend.exe"
            ],
            [
              "err",
              "0xc000007b"
            ],
            [
              "dim",
              "（32 位和 64 位 DLL 混在一起了）"
            ]
          ]
        },
        "ch9-009c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "C:\\Users\\friend\\Desktop>backend.exe"
            ],
            [
              "err",
              "系统错误：找不到 VCRUNTIME140.dll"
            ],
            [
              "dim",
              "（杀毒软件没拦它）"
            ]
          ]
        },
        "ch9-010": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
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
              "dim",
              "nothing to commit, working tree clean"
            ],
            [
              "dim",
              "（准备推上 GitHub）"
            ]
          ]
        },
        "ch9-012b": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>git push origin main"
            ],
            [
              "err",
              "remote: error: File target/debug/backend.exe is 34.00 MB"
            ],
            [
              "err",
              "remote: error: GH001: Large files detected."
            ],
            [
              "dim",
              "（推送被拒绝）"
            ]
          ]
        },
        "ch9-012c": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build --locked"
            ],
            [
              "err",
              "error: the lock file Cargo.lock needs to be updated"
            ],
            [
              "dim",
              "（朋友拉下来后依赖升级了）"
            ]
          ]
        }
      },
      "nodes": {
        "ch9-001": {
          "speaker": "narrator",
          "text": "`cargo build --release`。终端滚了两分钟，最后一行：\n`Finished release profile [optimized] target(s) in 1m 48s`",
          "next": "ch9-002",
          "effects": {
            "time": 30
          }
        },
        "ch9-002": {
          "speaker": "you",
          "text": "“好了，exe 在哪？”",
          "next": "ch9-003",
          "effects": {
            "time": 30
          }
        },
        "ch9-003": {
          "speaker": "narrator",
          "text": "找可执行文件，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "去 `target/release/` 下找 `backend.exe`",
              "next": "ch9-004a",
              "correct": true,
              "effects": {
                "sanity": 4,
                "time": 30
              },
              "log": "在 target/release 找到了 exe",
              "why": "`--release` 把产物放在 `target/release/`，调试版在 `target/debug/`。两个目录里的同名文件大小能差十倍。"
            },
            {
              "text": "用 `target/debug/backend.exe`，反正也能跑",
              "next": "ch9-004b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 30
              },
              "log": "用了 debug 版的 exe",
              "why": "debug 版没优化，慢好几倍，还带着调试信息，体积也大。发布就该用 release 产物。"
            },
            {
              "text": "在 `src/` 里找，以为 exe 和源码放一起",
              "next": "ch9-004c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 30
              },
              "log": "在 src 里找 exe",
              "why": "cargo 的产物永远在 `target/` 里，`src/` 只有源码。"
            }
          ]
        },
        "ch9-004a": {
          "speaker": "narrator",
          "text": "`backend.exe`，4.2 MB。你双击它，一个黑色控制台窗口一闪而过——因为它是服务，不是桌面程序。",
          "next": "ch9-005",
          "effects": {
            "time": 30
          }
        },
        "ch9-004b": {
          "speaker": "narrator",
          "text": "你拿着 `debug/backend.exe` 测了一下，响应 80 毫秒，比 release 慢六倍。\n你回到 `target/release/`，找到了真正的那个。",
          "next": "ch9-005",
          "effects": {
            "time": 30
          }
        },
        "ch9-004c": {
          "speaker": "narrator",
          "text": "`src/` 里当然没有 exe。你打开 `target/`，在 `release/` 里找到了 `backend.exe`。",
          "next": "ch9-005",
          "effects": {
            "time": 30
          }
        },
        "ch9-005": {
          "speaker": "narrator",
          "text": "你把它压缩成 zip，发给朋友：\n“帮我试试，我写的后端。”",
          "next": "ch9-006",
          "effects": {
            "time": 30
          }
        },
        "ch9-006": {
          "speaker": "narrator",
          "text": "十分钟后朋友回消息：\n“打不开，说找不到 `VCRUNTIME140.dll`。”",
          "next": "ch9-007",
          "effects": {
            "time": 30
          }
        },
        "ch9-007": {
          "speaker": "you",
          "text": "“DLL？我电脑上明明能跑啊。”",
          "next": "ch9-008",
          "effects": {
            "time": 30
          }
        },
        "ch9-008": {
          "speaker": "narrator",
          "text": "朋友缺 DLL，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "在说明里写清安装 VC++ 运行库，或加 `-C target-feature=+crt-static` 静态链接",
              "next": "ch9-009a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "用 crt-static 静态链接了运行库",
              "why": "MSVC 默认动态链接 VC 运行库，对方电脑没装就会缺 DLL。静态链接 CRT 可以把运行库打进 exe，或者让对方装一次运行库。"
            },
            {
              "text": "把 `C:\\Windows\\System32` 里的 DLL 打包一起发过去",
              "next": "ch9-009b",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "打包了系统目录里的 DLL",
              "why": "系统 DLL 不能这样分发：有许可问题，版本也不一定兼容，还可能把 64 位 DLL 塞进 32 位进程。"
            },
            {
              "text": "让朋友关掉杀毒软件再试",
              "next": "ch9-009c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "让朋友关掉杀毒软件",
              "why": "问题不是杀毒软件，是缺少运行库。关杀毒软件解决不了 DLL 缺失，还会让朋友暴露在风险里。"
            }
          ]
        },
        "ch9-009a": {
          "speaker": "narrator",
          "text": "你在 `.cargo/config.toml` 里加了一行 `rustflags = [\"-C\", \"target-feature=+crt-static\"]`，重新编译。\nexe 变成了 5.8 MB。朋友双击，服务起来了。",
          "next": "ch9-010",
          "effects": {
            "time": 30
          }
        },
        "ch9-009b": {
          "speaker": "narrator",
          "text": "压缩包变成 300 MB，朋友解压后双击——`0xc000007b`，32 位和 64 位的 DLL 混在一起了。\n你删掉压缩包，改成在说明里写清安装 VC++ 运行库。",
          "next": "ch9-010",
          "effects": {
            "time": 30
          }
        },
        "ch9-009c": {
          "speaker": "narrator",
          "text": "朋友关了杀毒软件，程序还是报缺 DLL。他有点不高兴了。\n你这才去查了报错，发现是缺 VC++ 运行库，于是补了一份安装说明。",
          "next": "ch9-010",
          "effects": {
            "time": 30
          }
        },
        "ch9-010": {
          "speaker": "narrator",
          "text": "服务终于能在别人的电脑上跑起来了。你准备把整个项目推上 GitHub。",
          "next": "ch9-011",
          "effects": {
            "time": 30
          }
        },
        "ch9-011": {
          "speaker": "narrator",
          "text": "推送之前，你决定打包哪些东西——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "源码 + `Cargo.toml` + `Cargo.lock` + `README`，不带 `target/`",
              "next": "ch9-012a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "只提交了源码和 Cargo.lock",
              "why": "`target/` 是编译产物，几百 MB，随时能重建。`Cargo.lock` 要保留，它锁定依赖版本，别人编译的结果才和你一致。"
            },
            {
              "text": "把整个 `target/` 一起打包，省得别人编译",
              "next": "ch9-012b",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "把 target 一起提交了",
              "why": "`target/` 有好几个 GB，里面是绝对路径和机器相关的缓存，换台电脑基本不能用。"
            },
            {
              "text": "把 `Cargo.lock` 删掉，觉得锁文件没用",
              "next": "ch9-012c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "删掉了 Cargo.lock",
              "why": "对可执行程序来说，`Cargo.lock` 应该提交：它保证每次构建用的都是同一批依赖版本。删掉之后，别人编译出的行为可能和你不一样。"
            }
          ]
        },
        "ch9-012a": {
          "speaker": "narrator",
          "text": "仓库干净：13 个文件，总共 60 KB。\n你给 README 写下第一行：“用 Rust 重写的个人后端。”",
          "next": "ch9-013",
          "effects": {
            "time": 30
          }
        },
        "ch9-012b": {
          "speaker": "narrator",
          "text": "你上传了一个 3.4 GB 的仓库，推送卡了半小时，最后被 GitHub 拒绝。\n删掉 `target/` 后，推送两秒完成。",
          "next": "ch9-013",
          "effects": {
            "time": 30
          }
        },
        "ch9-012c": {
          "speaker": "narrator",
          "text": "朋友拉下来编译，依赖自动升级到新版本，一个 API 变了，编译失败。\n你把 `Cargo.lock` 加回去，重新提交。",
          "next": "ch9-013",
          "effects": {
            "time": 30
          }
        },
        "ch9-013": {
          "speaker": "narrator",
          "text": "代码发出去了。接下来，是把它放到一台真正的服务器上。",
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
      "title": "上线",
      "tagline": "本地能跑只是开始，外网能访问才算上线。",
      "goal": "把后端部署到服务器，让外网真正访问到它。",
      "status": "ready",
      "minutes": 600,
      "start": "ch10-001",
      "complete": {
        "title": "上线了。访问量：1。",
        "text": "从装 Git 到把后端放上外网，你走完了整条路。\n那个旧后端，终于可以关掉了。"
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
              "100% 编译中（40 分钟）"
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
          "title": "服务器IP:3000/api/users",
          "url": "http://服务器IP:3000/api/users",
          "lines": [
            [
              "err",
              "This site can't be reached"
            ],
            [
              "dim",
              "服务器IP 拒绝了连接请求。"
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
              "安全组: 放行 TCP 3000"
            ]
          ]
        },
        "ch10-015": {
          "app": "browser",
          "badge": "WEB",
          "title": "服务器IP/health",
          "url": "http://服务器IP/health",
          "lines": [
            [
              "out",
              "{\"status\":\"ok\"}"
            ],
            [
              "dim",
              "HTTP 200 OK · 公网可达"
            ]
          ]
        },
        "ch10-016": {
          "app": "bash",
          "badge": "LOG",
          "title": "访问日志 — access.log",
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
              "访问量：1"
            ]
          ]
        },
        "ch10-005b": {
          "app": "bash",
          "badge": "SH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~/backend$ cargo build --release"
            ],
            [
              "err",
              "Killed"
            ],
            [
              "dim",
              "（第四次）"
            ]
          ]
        },
        "ch10-005c": {
          "app": "bash",
          "badge": "SH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~/backend$ cargo build --release"
            ],
            [
              "bar",
              "100% Compiling"
            ],
            [
              "ok",
              "Finished `release` profile in 10m"
            ],
            [
              "dim",
              "实例：16 GB 内存"
            ]
          ]
        },
        "ch10-009b": {
          "app": "bash",
          "badge": "SH",
          "title": "ubuntu@server: ~",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ ls -lh nohup.out"
            ],
            [
              "warn",
              "-rw-r--r-- 1 root root 4.0G nohup.out"
            ],
            [
              "dim",
              "（重启后服务没回来）"
            ]
          ]
        },
        "ch10-009c": {
          "app": "bash",
          "badge": "SH",
          "title": "ubuntu@server: ~",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ ps aux | grep backend"
            ],
            [
              "err",
              "CPU 100%  while true; do ./backend; done"
            ],
            [
              "dim",
              "日志里全是重复的启动失败"
            ]
          ]
        },
        "ch10-014b": {
          "app": "browser",
          "badge": "WEB",
          "title": "服务器IP:3000/api/users",
          "url": "http://服务器IP:3000/api/users",
          "lines": [
            [
              "err",
              "This site can't be reached"
            ],
            [
              "dim",
              "服务器IP 拒绝了连接请求。"
            ],
            [
              "dim",
              "（重写路由之后仍然如此）"
            ]
          ]
        },
        "ch10-014c": {
          "app": "browser",
          "badge": "WEB",
          "title": "localhost:3000",
          "url": "http://localhost:3000",
          "lines": [
            [
              "out",
              "朋友的路由器后台"
            ],
            [
              "dim",
              "（localhost 指的是访问者自己的电脑）"
            ]
          ]
        }
      },
      "nodes": {
        "ch10-001": {
          "speaker": "narrator",
          "text": "你买了一台最便宜的云服务器：2 核 2G，Ubuntu 22.04。\n`ssh` 上去，第一件事：`git clone` 自己的仓库，然后 `cargo build --release`。",
          "next": "ch10-002",
          "effects": {
            "time": 30
          }
        },
        "ch10-002": {
          "speaker": "narrator",
          "text": "编译进行到一半，屏幕卡住了。\n然后只剩一个词：`Killed`。",
          "next": "ch10-003",
          "effects": {
            "time": 30
          }
        },
        "ch10-003": {
          "speaker": "you",
          "text": "“`Killed`？谁杀的？”",
          "next": "ch10-004",
          "effects": {
            "time": 30
          }
        },
        "ch10-004": {
          "speaker": "narrator",
          "text": "服务器上编译被杀，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "加 2 GB swap，用 `cargo build --release -j 1` 重试",
              "next": "ch10-005a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "加了 swap 并降低并发",
              "why": "2 GB 内存编译 axum 会 OOM，内核直接杀进程（SIGKILL）。加 swap、降并发，或者本地编译后上传二进制都行。"
            },
            {
              "text": "反复重试 `cargo build --release`，赌它这次能过",
              "next": "ch10-005b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "反复重试编译",
              "why": "内存不够是确定性的，重试一百次也是同一个结果，只会浪费更多时间。"
            },
            {
              "text": "立刻加钱升级到 16 GB 内存的实例",
              "next": "ch10-005c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 30
              },
              "log": "升级了服务器配置",
              "why": "能解决，但你只是编译一次，不需要为此长期多付十几倍的钱。加 1 GB swap 就够了。"
            }
          ]
        },
        "ch10-005a": {
          "speaker": "narrator",
          "text": "你加了 2 GB swap，`cargo build --release -j 1` 跑了四十分钟，终于 `Finished`。\n`target/release/backend` 躺在那儿。",
          "next": "ch10-006",
          "effects": {
            "time": 30
          }
        },
        "ch10-005b": {
          "speaker": "narrator",
          "text": "你重试了四次，每次都在同一行 `Killed`。\n第五次之前，你终于去搜了那条报错，加了 swap。",
          "next": "ch10-006",
          "effects": {
            "time": 30
          }
        },
        "ch10-005c": {
          "speaker": "narrator",
          "text": "升级到 16 GB 的实例后，编译十分钟就过了。\n你看着账单，想起其实一个 swap 文件就够。",
          "next": "ch10-006",
          "effects": {
            "time": 30
          }
        },
        "ch10-006": {
          "speaker": "narrator",
          "text": "二进制有了。你直接运行它：`./backend`。终端安静地停住了——它在监听 3000 端口。\n你关掉 SSH，服务也跟着停了。",
          "next": "ch10-007",
          "effects": {
            "time": 30
          }
        },
        "ch10-007": {
          "speaker": "you",
          "text": "“得让它在后台跑，还要开机自启。”",
          "next": "ch10-008",
          "effects": {
            "time": 30
          }
        },
        "ch10-008": {
          "speaker": "narrator",
          "text": "让服务常驻，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "写一个 `systemd` 服务单元 `backend.service`，`systemctl enable --now backend`",
              "next": "ch10-009a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "用 systemd 托管了服务",
              "why": "systemd 负责后台运行、开机自启、崩溃重启和日志收集。生产服务都该交给它，而不是挂在 SSH 会话里。"
            },
            {
              "text": "用 `nohup ./backend &` 挂着，日志写到一个文件里",
              "next": "ch10-009b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "用 nohup 挂着服务",
              "why": "`nohup` 能后台跑，但机器重启后不会自动起来，日志没有轮转，崩溃了也没人拉起。"
            },
            {
              "text": "写一个 `while true; do ./backend; done &` 的循环脚本",
              "next": "ch10-009c",
              "correct": false,
              "effects": {
                "sanity": -7,
                "time": 30
              },
              "log": "写了 while true 循环脚本",
              "why": "这个循环既不随系统启动，也没法和系统服务统一管理，出问题只能靠 kill。"
            }
          ]
        },
        "ch10-009a": {
          "speaker": "narrator",
          "text": "`systemctl enable --now backend`。状态：`active (running)`。\n你重启了一次服务器，服务自己回来了。",
          "next": "ch10-010",
          "effects": {
            "time": 30
          }
        },
        "ch10-009b": {
          "speaker": "narrator",
          "text": "`nohup` 跑了三天。某天服务器重启，服务没回来。\n你登上去才发现，日志文件已经涨到了 4 GB。你换成了 systemd。",
          "next": "ch10-010",
          "effects": {
            "time": 30
          }
        },
        "ch10-009c": {
          "speaker": "narrator",
          "text": "循环脚本把 CPU 跑满，日志里全是重复的启动失败。\n你换成了 systemd：`systemctl enable --now backend`。",
          "next": "ch10-010",
          "effects": {
            "time": 30
          }
        },
        "ch10-010": {
          "speaker": "narrator",
          "text": "服务在后台跑着了。你在浏览器里输入 `http://服务器IP:3000/api/users`。",
          "next": "ch10-011",
          "effects": {
            "time": 30
          }
        },
        "ch10-011": {
          "speaker": "narrator",
          "text": "浏览器转了两圈，然后告诉你：这个网站拒绝连接。",
          "next": "ch10-012",
          "effects": {
            "time": 30
          }
        },
        "ch10-012": {
          "speaker": "you",
          "text": "“明明 `systemctl status` 是 active 啊！”",
          "next": "ch10-013",
          "effects": {
            "time": 30
          }
        },
        "ch10-013": {
          "speaker": "narrator",
          "text": "外网连不上，你决定——",
          "effects": {
            "time": 30
          },
          "choices": [
            {
              "text": "看 `journalctl -u backend -n 50`，检查绑定地址和云安全组端口",
              "next": "ch10-014a",
              "correct": true,
              "effects": {
                "sanity": 5,
                "time": 30
              },
              "log": "查了日志和云安全组",
              "why": "常见原因就三个：服务绑在 `127.0.0.1`、防火墙没放行、云平台安全组没开。先从日志和绑定地址查起。"
            },
            {
              "text": "猜是代码 bug，把路由和模型重写一遍",
              "next": "ch10-014b",
              "correct": false,
              "effects": {
                "sanity": -8,
                "time": 30
              },
              "log": "重写了路由和模型",
              "why": "服务在服务器本机能正常监听，问题出在网络层，不在业务代码。重写代码不会让端口自动打开。"
            },
            {
              "text": "让用户直接用 `localhost:3000` 访问",
              "next": "ch10-014c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 30
              },
              "log": "让用户访问 localhost",
              "why": "`localhost` 指的是访问者自己的电脑。别人访问 `localhost:3000` 只会连到他们自己的机器。"
            }
          ]
        },
        "ch10-014a": {
          "speaker": "narrator",
          "text": "`journalctl` 显示 `listening on 0.0.0.0:3000`——绑定没问题。\n你打开云控制台的安全组，把 TCP 3000 放行，刷新浏览器。\nJSON 出现了：`[{\"id\":1,\"name\":\"alice\"}]`",
          "next": "ch10-015",
          "effects": {
            "time": 30
          }
        },
        "ch10-014b": {
          "speaker": "narrator",
          "text": "你重写了两小时路由，重新部署，还是连不上。\n最后打开云控制台，发现安全组里 3000 端口根本没放行。放行之后，JSON 立刻出现了。",
          "next": "ch10-015",
          "effects": {
            "time": 30
          }
        },
        "ch10-014c": {
          "speaker": "narrator",
          "text": "朋友回你：“我访问 `localhost` 看到的是我自己的路由器后台。”\n你终于明白 `localhost` 是每台机器自己的地址，去安全组放行了 3000 端口。",
          "next": "ch10-015",
          "effects": {
            "time": 30
          }
        },
        "ch10-015": {
          "speaker": "narrator",
          "text": "你写了一个 `/health` 接口，返回 `{\"status\":\"ok\"}`。\n第一次，它属于外网。",
          "next": "ch10-016",
          "effects": {
            "time": 30
          }
        },
        "ch10-016": {
          "speaker": "narrator",
          "text": "深夜，关掉电脑前，你又看了一眼访问日志。\n只有你自己。\n但它是你的后端，用 Rust 写的。\n—— 上线只是开始 ——",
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
    },
    {
      "id": "ch11",
      "number": "11",
      "title": "日志与监控",
      "tagline": "上线只是开始。出事的时候，你得知道为什么。",
      "goal": "给后端加上结构化日志和监控，让 500 不再只是一句“我不知道”。",
      "status": "ready",
      "minutes": 170,
      "start": "ch11-001",
      "complete": {
        "title": "日志有了，监控有了，锅也看得见了。",
        "text": "下一次 500 出现时，你终于能在日志里找到它。\n虽然找到之后，还是得修。"
      },
      "screens": {
        "ch11-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "注册 - 500",
          "url": "http://服务器IP:3000/api/register",
          "lines": [
            [
              "err",
              "500 Internal Server Error"
            ],
            [
              "dim",
              "{\"error\":\"internal error\"}"
            ],
            [
              "dim",
              "（第一个真实用户）"
            ]
          ]
        },
        "ch11-002": {
          "app": "bash",
          "badge": "SH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ journalctl -u backend -n 50"
            ],
            [
              "out",
              "Oct 12 09:14:02 ubuntu backend[812]: thread 'main' panicked at src/main.rs:42:30:"
            ],
            [
              "err",
              "index out of bounds: the len is 0 but the index is 0"
            ],
            [
              "dim",
              "（没有请求路径，没有用户，没有时间）"
            ]
          ]
        },
        "ch11-005a": {
          "app": "vscode",
          "badge": "CODE",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "tracing = \"0.1\""
            ],
            [
              "out",
              "tracing-subscriber = { version = \"0.3\", features = [\"env-filter\"] }"
            ],
            [
              "ok",
              "tracing_subscriber::fmt().with_env_filter(EnvFilter::from_default_env()).init();"
            ],
            [
              "dim",
              "RUST_LOG=info"
            ]
          ]
        },
        "ch11-006": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "INFO request{request_id=7f3a method=POST path=/login}: login user_id=42"
            ],
            [
              "warn",
              "DEBUG request{request_id=7f3a}: password=hunter2"
            ],
            [
              "dim",
              "（等等，这行是不是不该出现）"
            ]
          ]
        },
        "ch11-012a": {
          "app": "bash",
          "badge": "SH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ crontab -l"
            ],
            [
              "out",
              "* * * * * curl -fsS http://127.0.0.1:3000/health || echo \"DOWN\" >> /var/log/backend-alert.log"
            ],
            [
              "cmd",
              "ubuntu@server:~$ tail -n 1 /var/log/backend-alert.log"
            ],
            [
              "err",
              "DOWN"
            ],
            [
              "dim",
              "03:12:40"
            ]
          ]
        }
      },
      "nodes": {
        "ch11-001": {
          "speaker": "narrator",
          "text": "上线第二天，第一个真实用户注册了。\n然后接口返回了 `500 Internal Server Error`。",
          "next": "ch11-002",
          "effects": {
            "time": 10
          }
        },
        "ch11-002": {
          "speaker": "narrator",
          "text": "你 ssh 上服务器，敲下 `journalctl -u backend -n 50`。\n日志里只有一行：`thread 'main' panicked at src/main.rs:42:30: index out of bounds: the len is 0 but the index is 0`。\n没有请求路径，没有用户，没有时间。你甚至不知道是哪个接口炸的。",
          "next": "ch11-003",
          "effects": {
            "time": 10
          }
        },
        "ch11-003": {
          "speaker": "you",
          "text": "“这日志……等于什么都没说。”",
          "next": "ch11-004",
          "effects": {
            "time": 10
          }
        },
        "ch11-004": {
          "speaker": "narrator",
          "text": "给后端加日志，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "加 `tracing` + `tracing-subscriber`，用 `RUST_LOG=info` 控制级别",
              "next": "ch11-005a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "决定引入 tracing",
              "why": "`tracing` 是 Rust 生态里最常用的结构化日志库，`tracing-subscriber` 的 `EnvFilter` 能按 `RUST_LOG` 控制级别，生产环境只开 info 以上。"
            },
            {
              "text": "在每个函数里塞满 `println!`",
              "next": "ch11-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "到处加 println!",
              "why": "`println!` 没有级别、没有时间戳、没有字段，也没法和请求关联。服务一忙，输出全是噪音。"
            },
            {
              "text": "把 `dbg!` 留在生产代码里，方便调试",
              "next": "ch11-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "把 dbg! 留在了生产代码里",
              "why": "`dbg!` 会打印到 stderr 并返回表达式的值，适合本地调试；生产环境里它既没法按级别关闭，也可能把敏感值打出来。"
            }
          ]
        },
        "ch11-005a": {
          "speaker": "narrator",
          "text": "你在 `Cargo.toml` 里加了两行：`tracing = \"0.1\"`、`tracing-subscriber = { version = \"0.3\", features = [\"env-filter\"] }`。\n启动时初始化 `tracing_subscriber::fmt().with_env_filter(...).init()`，给请求处理函数套上 `tracing::info_span!(\"request\", method, path)`。\n重启服务，日志里第一次出现了完整的请求行。",
          "next": "ch11-006",
          "effects": {
            "time": 10
          }
        },
        "ch11-005b": {
          "speaker": "narrator",
          "text": "你加了三十多个 `println!`。服务一跑起来，终端里每秒滚过几百行，没有级别、没有时间戳，你也分不清哪行属于哪个请求。\n你删掉大半，还是换成了 `tracing`。",
          "next": "ch11-006",
          "effects": {
            "time": 10
          }
        },
        "ch11-005c": {
          "speaker": "narrator",
          "text": "`dbg!` 的输出和 `println!` 一样混在一起，有一次还顺手把数据库连接串打进了日志。\n你赶紧删掉，换成了 `tracing`，并按级别过滤。",
          "next": "ch11-006",
          "effects": {
            "time": 10
          }
        },
        "ch11-006": {
          "speaker": "narrator",
          "text": "日志有了。你顺手给每个请求加上 `request_id`，然后写下一行 `tracing::info!(user_id, path, \"login\")`。\n这时你发现，登录失败的日志里出现了用户输入的密码。",
          "next": "ch11-007",
          "effects": {
            "time": 10
          }
        },
        "ch11-007": {
          "speaker": "you",
          "text": "“等等，这行是不是不该进日志？”",
          "next": "ch11-008",
          "effects": {
            "time": 10
          }
        },
        "ch11-008": {
          "speaker": "narrator",
          "text": "日志里要不要记密码，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "不记录密码、令牌这类敏感字段，只记录 user_id 和结果",
              "next": "ch11-009a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "日志里不记敏感字段",
              "why": "日志会被收集、转发、备份，任何能看日志的人都能看到。密码、会话令牌、密钥都不应该进日志；需要追踪用户时用 user_id 或 request_id。"
            },
            {
              "text": "把密码记下来，出问题方便排查",
              "next": "ch11-009b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "把密码写进了日志",
              "why": "排查问题不需要明文密码。日志一旦泄露，等于把所有用户的密码一起交出去。"
            },
            {
              "text": "只在 `debug` 级别记录密码，生产不开 debug 就行",
              "next": "ch11-009c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "把密码放进了 debug 级别",
              "why": "级别只是开关，不是保险。哪天有人为了排查临时把日志级别调成 debug，或者日志配置写错，密码照样会落盘。"
            }
          ]
        },
        "ch11-009a": {
          "speaker": "narrator",
          "text": "你给日志字段做了白名单：只留 `user_id`、`path`、`status`、`latency_ms`。\n日志干净了，`grep` 一下就能定位到出错的请求。",
          "next": "ch11-010",
          "effects": {
            "time": 10
          }
        },
        "ch11-009b": {
          "speaker": "narrator",
          "text": "日志里出现了 `password=hunter2`。你盯着它看了三秒，后背有点凉，立刻删掉字段、清理了旧日志，又轮换了日志文件。\n然后给日志字段做了白名单。",
          "next": "ch11-010",
          "effects": {
            "time": 10
          }
        },
        "ch11-009c": {
          "speaker": "narrator",
          "text": "你把密码放进了 `debug` 分支。第二天为了排查超时，你临时把 `RUST_LOG` 调成了 `debug`，密码又写进了 journal。\n你删掉这行，改成白名单字段。",
          "next": "ch11-010",
          "effects": {
            "time": 10
          }
        },
        "ch11-010": {
          "speaker": "narrator",
          "text": "日志有了，可你还是不知道服务现在活着没有。\n用户说“打不开”的时候，你只能自己刷新浏览器。\n你决定给 `/health` 加一个定时监控。",
          "next": "ch11-011",
          "effects": {
            "time": 10
          }
        },
        "ch11-011": {
          "speaker": "narrator",
          "text": "监控 `/health`，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 cron 每 30 秒 `curl -fsS /health`，失败就报警，并检查 `systemctl is-active backend`",
              "next": "ch11-012a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "加了外部健康检查和告警",
              "why": "先有外部探测，才知道服务从外面到底能不能访问。`curl -f` 在非 2xx 时返回非零，配合 cron 和告警就能在用户之前发现问题。"
            },
            {
              "text": "只靠 `systemctl status backend`，看到 active 就放心",
              "next": "ch11-012b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "只看 systemctl status",
              "why": "`active (running)` 只说明进程活着，不代表它能响应请求。端口没开、数据库断了，它照样是 active。"
            },
            {
              "text": "每次用户投诉了再上服务器看",
              "next": "ch11-012c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "等用户投诉才知道挂了",
              "why": "等用户投诉才知道挂了，那叫救火，不叫监控。"
            }
          ]
        },
        "ch11-012a": {
          "speaker": "narrator",
          "text": "你加了一条 crontab：`* * * * * curl -fsS http://127.0.0.1:3000/health || echo \"DOWN\" >> /var/log/backend-alert.log`。\n又把 `systemctl is-active backend` 加进检查。\n第二天凌晨三点，日志里多了一行 `DOWN`——服务真的挂过一次，而你是被报警叫醒的。",
          "next": "ch11-013",
          "effects": {
            "time": 10
          }
        },
        "ch11-012b": {
          "speaker": "narrator",
          "text": "你盯着 `systemctl status backend` 里的 `active (running)`，觉得很安心。\n然后端口没开，用户访问不了，你看着那句 `active` 发了十分钟呆。\n你老老实实加上了外部 `curl` 探测。",
          "next": "ch11-013",
          "effects": {
            "time": 10
          }
        },
        "ch11-012c": {
          "speaker": "narrator",
          "text": "你决定等用户投诉。\n三天后，用户投诉了。你上服务器一看，服务凌晨就挂了。\n你加上了 cron 探测和告警，决定不再等投诉。",
          "next": "ch11-013",
          "effects": {
            "time": 10
          }
        },
        "ch11-013": {
          "speaker": "narrator",
          "text": "凌晨那次，是数据库连接断了，`sqlx` 的查询返回错误，而你的 handler 里写了 `unwrap()`。\n日志清清楚楚地记着：`panicked at src/handlers.rs:88:42: called Result::unwrap() on an Err value`。\n至少现在，日志会告诉你它为什么死。",
          "next": "ch11-end",
          "effects": {
            "time": 10
          }
        },
        "ch11-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch12",
      "number": "12",
      "title": "数据库翻车",
      "tagline": "数据一多，数据库就开始教你做人。",
      "goal": "让数据库连接、查询和事务都别再拖后腿。",
      "status": "ready",
      "minutes": 210,
      "start": "ch12-001",
      "complete": {
        "title": "数据库终于不拖后腿了。",
        "text": "连接池、参数绑定、批量查询、事务，一个都没少。\n用户表终于不再拖垮整个服务。"
      },
      "screens": {
        "ch12-001": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "INFO request{path=/api/register}: user=alice"
            ],
            [
              "err",
              "ERROR pool timed out while waiting for an open connection"
            ],
            [
              "dim",
              "（用户数：1000+）"
            ]
          ]
        },
        "ch12-004a": {
          "app": "vscode",
          "badge": "CODE",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "let pool = PgPoolOptions::new()"
            ],
            [
              "out",
              "    .max_connections(5)"
            ],
            [
              "out",
              "    .connect(&db_url).await?;"
            ],
            [
              "ok",
              "let state = AppState { pool };"
            ]
          ]
        },
        "ch12-005": {
          "app": "vscode",
          "badge": "CODE",
          "title": "handlers.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "let sql = format!(\"SELECT * FROM users WHERE name = '{}'\", name);"
            ],
            [
              "dim",
              "sqlx::query_as::<_, User>(&sql).fetch_all(&pool).await?"
            ],
            [
              "warn",
              "测试输入: ' OR '1'='1"
            ]
          ]
        },
        "ch12-008a": {
          "app": "vscode",
          "badge": "CODE",
          "title": "handlers.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "let users = sqlx::query_as::<_, User>("
            ],
            [
              "dim",
              "    \"SELECT id, name FROM users WHERE name = $1\""
            ],
            [
              "out",
              ").bind(name).fetch_all(&pool).await?;"
            ],
            [
              "ok",
              "参数绑定 ✓"
            ]
          ]
        },
        "ch12-009": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "GET /api/users/with-orders"
            ],
            [
              "dim",
              "SELECT id, name FROM users LIMIT 100"
            ],
            [
              "warn",
              "SELECT ... FROM orders WHERE user_id = ? × 100"
            ],
            [
              "err",
              "101 queries · 1.8s"
            ]
          ]
        },
        "ch12-012a": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "GET /api/users/with-orders"
            ],
            [
              "dim",
              "SELECT ... FROM orders WHERE user_id = ANY($1)"
            ],
            [
              "ok",
              "1 query · 40ms"
            ]
          ]
        },
        "ch12-013": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "POST /api/orders"
            ],
            [
              "dim",
              "INSERT INTO orders ... ✓"
            ],
            [
              "err",
              "UPDATE stock ... failed: not enough stock"
            ],
            [
              "warn",
              "（订单已经写进去了）"
            ]
          ]
        },
        "ch12-016a": {
          "app": "vscode",
          "badge": "CODE",
          "title": "handlers.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "let mut tx = pool.begin().await?;"
            ],
            [
              "dim",
              "sqlx::query(\"INSERT INTO orders ...\").execute(&mut *tx).await?;"
            ],
            [
              "dim",
              "sqlx::query(\"UPDATE stock ...\").execute(&mut *tx).await?;"
            ],
            [
              "ok",
              "tx.commit().await?;"
            ]
          ]
        }
      },
      "nodes": {
        "ch12-001": {
          "speaker": "narrator",
          "text": "凌晨那次之后，你把 `unwrap()` 都换成了 `?`，可数据库连接还是每个请求 `PgConnection::connect(&db_url).await` 新建一次。\n用户数涨到一千以后，注册接口开始随机报错：`pool timed out while waiting for an open connection`。",
          "next": "ch12-002",
          "effects": {
            "time": 10
          }
        },
        "ch12-002": {
          "speaker": "you",
          "text": "“我每次请求都新连一次数据库，能有什么问题？”",
          "next": "ch12-003",
          "effects": {
            "time": 10
          }
        },
        "ch12-003": {
          "speaker": "narrator",
          "text": "数据库连接，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在启动时创建一个 `PgPool`（`PgPoolOptions::new().max_connections(5).connect(&db_url).await?`），全局共享",
              "next": "ch12-004a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "改用共享连接池",
              "why": "`PgPool` 会复用连接并限制上限。每个请求都新建连接既慢，又会很快撞上 PostgreSQL 的 `max_connections`。"
            },
            {
              "text": "把 `max_connections` 改成 1000，让数据库自己扛",
              "next": "ch12-004b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "把 max_connections 调到了 1000",
              "why": "PostgreSQL 默认 `max_connections` 通常只有 100 左右，每个连接还要占内存。盲目调大只会让数据库先撑不住。"
            },
            {
              "text": "每次请求 `connect` 完记得 `close().await`，就不会泄露了",
              "next": "ch12-004c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "每个请求新建再关闭连接",
              "why": "你确实关了连接，但每次都重新握手、认证，延迟全花在连接上；并发一高，瞬时连接数还是会爆。"
            }
          ]
        },
        "ch12-004a": {
          "speaker": "narrator",
          "text": "你在 `AppState` 里放了一个 `PgPool`，启动时创建一次：`PgPoolOptions::new().max_connections(5).connect(&db_url).await?`。\n连接超时的报错消失了。",
          "next": "ch12-005",
          "effects": {
            "time": 10
          }
        },
        "ch12-004b": {
          "speaker": "narrator",
          "text": "你把数据库的 `max_connections` 调到了 1000。连接数上去了，数据库内存也上去了，最后因为 OOM 被系统杀掉。\n你只好把值调回来，改成在应用里共享连接池。",
          "next": "ch12-005",
          "effects": {
            "time": 10
          }
        },
        "ch12-004c": {
          "speaker": "narrator",
          "text": "你每次都 `close().await`，连接数确实没爆，但注册接口的 P99 从 12ms 涨到了 180ms——握手和认证也是要时间的。\n你换成了 `PgPool`。",
          "next": "ch12-005",
          "effects": {
            "time": 10
          }
        },
        "ch12-005": {
          "speaker": "narrator",
          "text": "注册接口恢复以后，你写了一个搜索用户的功能：`/api/users?name=...`。\n代码是这样的：\n`let sql = format!(\"SELECT * FROM users WHERE name = '{}'\", name);`\n测试的时候，你随手搜了一个 `' OR '1'='1`。",
          "next": "ch12-006",
          "effects": {
            "time": 10
          }
        },
        "ch12-006": {
          "speaker": "you",
          "text": "“为什么……它把所有人都返回了？”",
          "next": "ch12-007",
          "effects": {
            "time": 10
          }
        },
        "ch12-007": {
          "speaker": "narrator",
          "text": "拼接 SQL，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `sqlx::query_as::<_, User>(\"SELECT id, name FROM users WHERE name = $1\").bind(name)` 参数绑定",
              "next": "ch12-008a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "改用参数绑定",
              "why": "参数绑定把输入当成数据而不是 SQL 的一部分，`' OR '1'='1` 只会被当成一个普通的字符串去匹配。"
            },
            {
              "text": "手动把输入里的单引号替换成两个单引号，再拼进 SQL",
              "next": "ch12-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "手写 SQL 转义",
              "why": "手写转义很容易漏：编码、注释、反斜杠、不同数据库方言都可能出问题。参数绑定才是根本解法。"
            },
            {
              "text": "在 SQL 前面加 `--` 注释掉危险的部分",
              "next": "ch12-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "在 SQL 前加了注释",
              "why": "`--` 只是把后面的 SQL 注释掉，攻击者换个输入照样能注入；它不能把拼接变成安全。"
            }
          ]
        },
        "ch12-008a": {
          "speaker": "narrator",
          "text": "你改成 `sqlx::query_as::<_, User>(\"SELECT id, name FROM users WHERE name = $1\").bind(name)`。\n再搜 `' OR '1'='1`，结果是一个空列表。\n你松了一口气，顺手把 `SELECT *` 也改成了只查需要的列。",
          "next": "ch12-009",
          "effects": {
            "time": 10
          }
        },
        "ch12-008b": {
          "speaker": "narrator",
          "text": "你写了 `.replace(\"'\", \"''\")`。\n测试里搜 `\\' OR 1=1 --` 又出问题了——转义并不完整。\n你放弃了手写转义，改用 `$1` 参数绑定。",
          "next": "ch12-009",
          "effects": {
            "time": 10
          }
        },
        "ch12-008c": {
          "speaker": "narrator",
          "text": "你在 SQL 前加了 `--`，结果所有查询都变成了空语句，接口直接报错。\n你删掉注释，改用 `sqlx` 的参数绑定。",
          "next": "ch12-009",
          "effects": {
            "time": 10
          }
        },
        "ch12-009": {
          "speaker": "narrator",
          "text": "搜索好了。接下来是列表页：你要返回每个用户和他最新的一个订单。\n你在循环里对每个用户查了一次数据库——100 个用户，101 条 SQL。",
          "next": "ch12-010",
          "effects": {
            "time": 10
          }
        },
        "ch12-010": {
          "speaker": "you",
          "text": "“数据量一大，这接口怕是要睡过去。”",
          "next": "ch12-011",
          "effects": {
            "time": 10
          }
        },
        "ch12-011": {
          "speaker": "narrator",
          "text": "循环里查数据库（N+1），你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用一次 `JOIN` 或 `WHERE user_id = ANY($1)` 批量查询，再在内存里按 `user_id` 分组",
              "next": "ch12-012a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "改成一次批量查询",
              "why": "把 N 次查询合成 1 次，网络往返从 101 次降到 1 次。`ANY($1)` 配合 `sqlx::query` 的数组绑定就很合适。"
            },
            {
              "text": "给循环里的查询加一个 `tokio::time::sleep(10ms)`，错开高峰",
              "next": "ch12-012b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "给循环查询加了 sleep",
              "why": "加 sleep 只会让接口更慢，查询次数还是 101 次。问题不是并发，是 N+1。"
            },
            {
              "text": "把每个用户的订单都 `unwrap_or_default()`，查不到就返回空",
              "next": "ch12-012c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "用 unwrap_or_default 吞掉了错误",
              "why": "这解决不了 N+1：数据库照样要被查询 101 次，只是错误被吞掉了。"
            }
          ]
        },
        "ch12-012a": {
          "speaker": "narrator",
          "text": "你改成一次查询：`SELECT user_id, id, total FROM orders WHERE user_id = ANY($1)`，然后 `HashMap` 分组。\n接口从 1.8 秒降到了 40 毫秒。",
          "next": "ch12-013",
          "effects": {
            "time": 10
          }
        },
        "ch12-012b": {
          "speaker": "narrator",
          "text": "你加了 sleep，接口从 1.8 秒变成了 2.8 秒。\n你这才意识到问题是查询次数，改成了批量查询，耗时回到 40 毫秒。",
          "next": "ch12-013",
          "effects": {
            "time": 10
          }
        },
        "ch12-012c": {
          "speaker": "narrator",
          "text": "空列表确实不报错了，但日志里依旧是一百多条 SQL。\n你把循环删掉，改成一次批量查询，接口这才快了起来。",
          "next": "ch12-013",
          "effects": {
            "time": 10
          }
        },
        "ch12-013": {
          "speaker": "narrator",
          "text": "最后一个：下单接口要同时写 `orders` 和扣 `stock`。\n你写了两条独立的 `sqlx::query(...).execute(&pool)`，结果第二条失败的时候，第一条已经提交了。\n库存没扣，订单却多了一张。",
          "next": "ch12-014",
          "effects": {
            "time": 10
          }
        },
        "ch12-014": {
          "speaker": "you",
          "text": "“这……算谁买了？”",
          "next": "ch12-015",
          "effects": {
            "time": 10
          }
        },
        "ch12-015": {
          "speaker": "narrator",
          "text": "两步写入要么都成功、要么都失败，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `let mut tx = pool.begin().await?;` 包住两条语句，成功后 `tx.commit().await?`，出错自动回滚",
              "next": "ch12-016a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "用事务包住了两条写入",
              "why": "事务保证原子性：两条写入在同一个事务里，任何一步失败都会回滚，不会出现“订单写了、库存没扣”。"
            },
            {
              "text": "先写订单，再写库存，失败了就手动执行一条 `DELETE` 删订单",
              "next": "ch12-016b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "写了手动补偿 DELETE",
              "why": "手动补偿在进程崩溃、网络断开时根本不会执行；并发下也可能删错数据。数据库事务就是为这个场景设计的。"
            },
            {
              "text": "把两条语句放进一个 `for` 循环里，失败就重试到成功",
              "next": "ch12-016c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "循环重试两条独立语句",
              "why": "重试解决不了原子性：第一条已经提交，第二条重试成功之前，数据一直是半成品。"
            }
          ]
        },
        "ch12-016a": {
          "speaker": "narrator",
          "text": "你改成 `let mut tx = pool.begin().await?;`，两条语句都用 `&mut *tx` 执行，最后 `tx.commit().await?`。\n下单失败时，订单和库存一起回滚。\n数据库这门课，你终于勉强及格。",
          "next": "ch12-end",
          "effects": {
            "time": 10
          }
        },
        "ch12-016b": {
          "speaker": "narrator",
          "text": "你在 `Err` 分支里写了 `DELETE FROM orders WHERE id = $1`。\n结果测试时进程正好被重启，补偿语句没跑，数据库里留下了幽灵订单。\n你换成了事务。",
          "next": "ch12-end",
          "effects": {
            "time": 10
          }
        },
        "ch12-016c": {
          "speaker": "narrator",
          "text": "你重试了五次，前四次都因为库存不足失败，但订单已经写进去了五张。\n你终于用上了 `pool.begin()` 和 `commit()`。",
          "next": "ch12-end",
          "effects": {
            "time": 10
          }
        },
        "ch12-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch13",
      "number": "13",
      "title": "登录与安全",
      "tagline": "用户要登录了，而安全通常死在最省事的那一行。",
      "goal": "把密码、密钥和接口响应都收好，别把用户的信息一起交出去。",
      "status": "ready",
      "minutes": 200,
      "start": "ch13-001",
      "complete": {
        "title": "密码不再是明文，密钥也不再在代码里。",
        "text": "注册、登录、令牌、响应模型，你把能想到的坑都填上了。\n安全没有满分，但至少不是零分。"
      },
      "screens": {
        "ch13-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "schema.sql — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "CREATE TABLE users ("
            ],
            [
              "dim",
              "    id BIGSERIAL PRIMARY KEY,"
            ],
            [
              "dim",
              "    name TEXT NOT NULL,"
            ],
            [
              "err",
              "    password TEXT NOT NULL"
            ],
            [
              "dim",
              ");"
            ]
          ]
        },
        "ch13-004a": {
          "app": "vscode",
          "badge": "CODE",
          "title": "auth.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "let salt = SaltString::generate(&mut OsRng);"
            ],
            [
              "out",
              "let hash = Argon2::default().hash_password(password.as_bytes(), &salt)?;"
            ],
            [
              "dim",
              "Argon2::default().verify_password(password.as_bytes(), &parsed_hash)"
            ],
            [
              "ok",
              "$argon2id$v=19$m=19456,t=2,p=1$..."
            ]
          ]
        },
        "ch13-005": {
          "app": "vscode",
          "badge": "CODE",
          "title": "auth.rs — backend — Visual Studio Code",
          "lines": [
            [
              "err",
              "const JWT_SECRET: &str = \"my-secret-123\";"
            ],
            [
              "dim",
              "let token = encode(&Header::default(), &claims, &EncodingKey::from_secret(JWT_SECRET.as_bytes()))?;"
            ],
            [
              "warn",
              "git push origin main"
            ]
          ]
        },
        "ch13-008a": {
          "app": "bash",
          "badge": "SH",
          "title": "ubuntu@server: /etc",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ systemctl cat backend"
            ],
            [
              "out",
              "EnvironmentFile=/etc/backend.env"
            ],
            [
              "cmd",
              "ubuntu@server:~$ sudo chmod 600 /etc/backend.env"
            ],
            [
              "dim",
              "JWT_SECRET=••••••••"
            ],
            [
              "ok",
              "旧密钥已轮换"
            ]
          ]
        },
        "ch13-009": {
          "app": "browser",
          "badge": "WEB",
          "title": "服务器IP:3000/api/users",
          "url": "http://服务器IP:3000/api/users",
          "lines": [
            [
              "out",
              "[{\"id\":1,\"name\":\"alice\",\"password_hash\":\"$argon2id$v=19$m=19456,t=2,p=1$...\"}]"
            ],
            [
              "warn",
              "（响应里多了不该出现的东西）"
            ]
          ]
        },
        "ch13-012a": {
          "app": "browser",
          "badge": "WEB",
          "title": "服务器IP:3000/api/users",
          "url": "http://服务器IP:3000/api/users",
          "lines": [
            [
              "ok",
              "[{\"id\":1,\"name\":\"alice\"},{\"id\":2,\"name\":\"bob\"}]"
            ],
            [
              "dim",
              "HTTP 200 OK · 没有多余字段"
            ]
          ]
        },
        "ch13-015a": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "warn",
              "WARN login failed: user=admin attempts=12"
            ],
            [
              "out",
              "INFO rate_limit: 10.0.0.7 -> 429 Too Many Requests"
            ],
            [
              "dim",
              "（撞库的请求排起了队）"
            ]
          ]
        }
      },
      "nodes": {
        "ch13-001": {
          "speaker": "narrator",
          "text": "用户留言：“能不能加个登录？我不想每次刷新都重新输名字。”\n你打开 `users` 表，发现里面赫然有一列 `password`，存的是明文。",
          "next": "ch13-002",
          "effects": {
            "time": 10
          }
        },
        "ch13-002": {
          "speaker": "you",
          "text": "“等等，这列什么时候加的？”",
          "next": "ch13-003",
          "effects": {
            "time": 10
          }
        },
        "ch13-003": {
          "speaker": "narrator",
          "text": "密码怎么存，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `argon2` 做加盐慢哈希，只存哈希值，校验时用 `Argon2::verify_password`",
              "next": "ch13-004a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "改用 argon2 哈希",
              "why": "`argon2` 是专门给密码设计的慢哈希，自带随机盐，抗彩虹表和暴力破解。数据库泄露了也拿不到原密码。"
            },
            {
              "text": "用 `md5` 算个哈希，反正不可逆",
              "next": "ch13-004b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "用 MD5 存密码",
              "why": "MD5 早已被攻破，速度快得可以每秒试几十亿次，也没有加盐。拿它存密码等于没存。"
            },
            {
              "text": "明文存着，反正数据库有密码保护",
              "next": "ch13-004c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "明文存了密码",
              "why": "数据库一旦泄露，明文密码会连累用户在别的网站上的账号。密码永远不应该以明文落库。"
            }
          ]
        },
        "ch13-004a": {
          "speaker": "narrator",
          "text": "你在 `Cargo.toml` 里加了 `argon2`，用 `SaltString::generate(&mut OsRng)` 生成随机盐，`Argon2::default().hash_password(...)` 存哈希。\n登录时只比对 `verify_password`。\n顺便把旧用户的明文密码全部重置，发邮件让他们重新设置。",
          "next": "ch13-005",
          "effects": {
            "time": 10
          }
        },
        "ch13-004b": {
          "speaker": "narrator",
          "text": "你存了 MD5。某天数据库被拖走，密码哈希被挂上了彩虹表，半天就还原了一半。\n你连夜换成了 `argon2`，加盐，重算所有哈希。",
          "next": "ch13-005",
          "effects": {
            "time": 10
          }
        },
        "ch13-004c": {
          "speaker": "narrator",
          "text": "你保留了明文。一周后数据库备份被人误传到了公开仓库，所有用户的密码一起见光。\n你删掉那列，改成 `argon2` 哈希，并通知用户重置密码。",
          "next": "ch13-005",
          "effects": {
            "time": 10
          }
        },
        "ch13-005": {
          "speaker": "narrator",
          "text": "密码搞定了，你开始写登录接口。签发令牌的时候，你在代码里写了一句：\n`const JWT_SECRET: &str = \"my-secret-123\";`\n然后顺手把代码推到了 GitHub。",
          "next": "ch13-006",
          "effects": {
            "time": 10
          }
        },
        "ch13-006": {
          "speaker": "you",
          "text": "“等一下，这行是不是不该被看见？”",
          "next": "ch13-007",
          "effects": {
            "time": 10
          }
        },
        "ch13-007": {
          "speaker": "narrator",
          "text": "JWT 密钥怎么放，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "从环境变量读取 `JWT_SECRET`（`std::env::var(\"JWT_SECRET\")`），在服务器上单独配置，不进仓库",
              "next": "ch13-008a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "JWT 密钥改从环境变量读取",
              "why": "密钥一旦进了 Git 历史，就算删掉也还在历史里。放进环境变量或密钥管理服务，仓库里只留 `.env.example`。"
            },
            {
              "text": "把密钥改成 `my-secret-1234567890`，加长一点更安全",
              "next": "ch13-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "只是把写死的密钥加长了",
              "why": "更长但仍然写死在代码里，推到 GitHub 上照样所有人可见。问题不在长度，在位置。"
            },
            {
              "text": "把密钥写进 `README.md`，方便自己以后查",
              "next": "ch13-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "把密钥写进了 README",
              "why": "README 和代码一样会被公开。把密钥写进文档，等于把它贴在门口。"
            }
          ]
        },
        "ch13-008a": {
          "speaker": "narrator",
          "text": "你删掉了代码里的常量，改成 `std::env::var(\"JWT_SECRET\")`，启动时缺少它就直接 panic。\n又在服务器上写了一个 `EnvironmentFile=/etc/backend.env`，权限 `600`。\nGit 历史里那个旧密钥……你轮换了它。",
          "next": "ch13-009",
          "effects": {
            "time": 10
          }
        },
        "ch13-008b": {
          "speaker": "narrator",
          "text": "你把密钥加长到了 20 位，然后继续推到了 GitHub。\n第二天，你收到一封邮件：有人在你的仓库里找到了它。\n你删掉常量，改成从环境变量读取，并轮换了密钥。",
          "next": "ch13-009",
          "effects": {
            "time": 10
          }
        },
        "ch13-008c": {
          "speaker": "narrator",
          "text": "你把密钥写进了 README 的“部署说明”里。\n一个陌生人克隆了仓库，用你的密钥签了一个管理员令牌。\n你删掉 README 里的那一行，改成从环境变量读取，并轮换了密钥。",
          "next": "ch13-009",
          "effects": {
            "time": 10
          }
        },
        "ch13-009": {
          "speaker": "narrator",
          "text": "登录接口终于能签令牌了。你顺手让 `GET /api/users` 直接返回 `Json<Vec<User>>`。\n刷新页面的那一刻，你看见响应里有一长串 `$argon2id$...`。",
          "next": "ch13-010",
          "effects": {
            "time": 10
          }
        },
        "ch13-010": {
          "speaker": "you",
          "text": "“怎么连哈希也一起返回了……”",
          "next": "ch13-011",
          "effects": {
            "time": 10
          }
        },
        "ch13-011": {
          "speaker": "narrator",
          "text": "接口响应要不要过滤字段，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "单独定义一个 `UserResponse { id, name }`，从 `User` 转换后再返回；密码哈希永远不进响应",
              "next": "ch13-012a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "用单独的响应结构体",
              "why": "数据库模型和 API 响应不是一回事。用单独的响应结构体，新增字段时也不会不小心把敏感字段带出去。"
            },
            {
              "text": "给 `password_hash` 字段加上 `#[serde(skip_serializing)]`，其他字段照常返回",
              "next": "ch13-012b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "用 skip_serializing 隐藏哈希",
              "why": "`skip_serializing` 确实能藏住哈希，但数据库模型里以后多出的邮箱、手机号、内部字段仍会被自动带出去。单独的响应类型更稳。"
            },
            {
              "text": "把哈希字段改名为 `hidden_password_hash`，别人就不会注意了",
              "next": "ch13-012c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "把哈希字段改了名",
              "why": "改名字不会改变 JSON 里的事实，攻击者不会因为字段名看起来“隐藏”就放过它。"
            }
          ]
        },
        "ch13-012a": {
          "speaker": "narrator",
          "text": "你加了 `UserResponse { id, name }`，`From<User> for UserResponse` 只拷两个字段。\n响应干净了。你顺手把登录失败提示也统一成了“用户名或密码错误”——不告诉对方到底是哪一个错了。",
          "next": "ch13-013",
          "effects": {
            "time": 10
          }
        },
        "ch13-012b": {
          "speaker": "narrator",
          "text": "哈希藏住了，但下周你给 `User` 加了 `email` 和 `phone`，它们又自动出现在了接口里。\n你只好改成单独的 `UserResponse`。",
          "next": "ch13-013",
          "effects": {
            "time": 10
          }
        },
        "ch13-012c": {
          "speaker": "narrator",
          "text": "字段名改了，值还在。你盯着响应里的 `$argon2id$` 看了一会儿，还是换成了 `UserResponse`。",
          "next": "ch13-013",
          "effects": {
            "time": 10
          }
        },
        "ch13-013": {
          "speaker": "narrator",
          "text": "凌晨两点，登录接口开始每秒收到三百次请求，全是同一个用户名。\n有人在撞库。",
          "next": "ch13-014",
          "effects": {
            "time": 10
          }
        },
        "ch13-014": {
          "speaker": "narrator",
          "text": "登录接口被撞库，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "加限流（按 IP / 用户名计数），失败多次后延迟或锁定一段时间，并记录告警日志",
              "next": "ch13-015a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "给登录加了限流和退避",
              "why": "限流和退避能大幅提高撞库成本；按 IP 和用户名双向计数，可以避免单一维度被绕过。"
            },
            {
              "text": "在登录接口里加 `sleep(2s)`，让每次尝试都变慢",
              "next": "ch13-015b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "在登录里加了 sleep(2s)",
              "why": "全局 sleep 2 秒会让正常用户也卡住，而且 300 个并发请求照样能排着队打进来，还会占满工作线程。"
            },
            {
              "text": "把报错改成“用户不存在”，这样攻击者就知道该换用户名了",
              "next": "ch13-015c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "把登录报错改成了“用户不存在”",
              "why": "这反而帮你对手枚举出哪些用户名存在。登录失败应该统一提示，不泄露用户是否存在。"
            }
          ]
        },
        "ch13-015a": {
          "speaker": "narrator",
          "text": "你加了一个基于 `tower_governor` 的限流层，又对失败次数做了指数退避。\n撞库的请求很快变成了清一色的 `429 Too Many Requests`。\n世界安静了。",
          "next": "ch13-end",
          "effects": {
            "time": 10
          }
        },
        "ch13-015b": {
          "speaker": "narrator",
          "text": "你加了 `sleep(2s)`，正常用户登录也卡了两秒，而攻击者用 300 个并发把 tokio 的工作线程全占住了。\n你删掉 sleep，换成了限流和退避。",
          "next": "ch13-end",
          "effects": {
            "time": 10
          }
        },
        "ch13-015c": {
          "speaker": "narrator",
          "text": "你把错误改成了“用户不存在”，第二天攻击者的字典精准了一半。\n你改回统一提示，并加上了限流。",
          "next": "ch13-end",
          "effects": {
            "time": 10
          }
        },
        "ch13-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch14",
      "number": "14",
      "title": "性能瓶颈",
      "tagline": "功能都有了，然后你发现它慢得像在思考人生。",
      "goal": "找到真正的瓶颈：别让阻塞 IO、无谓拷贝和盲目优化浪费时间。",
      "status": "ready",
      "minutes": 160,
      "start": "ch14-001",
      "complete": {
        "title": "P99 回到了 20 毫秒以内。",
        "text": "你没有重写整个后端，只是把阻塞的文件读取和循环里的 `clone` 挪走了。\n性能问题，有时候真的只是几行代码。"
      },
      "screens": {
        "ch14-001": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "INFO request{path=/api/users}: loading config.json"
            ],
            [
              "warn",
              "GET /api/users   200   812ms"
            ],
            [
              "dim",
              "CPU 占用: 5%"
            ]
          ]
        },
        "ch14-004a": {
          "app": "vscode",
          "badge": "CODE",
          "title": "main.rs — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "let raw = tokio::fs::read_to_string(\"config.json\").await?;"
            ],
            [
              "out",
              "let config: Config = serde_json::from_str(&raw)?;"
            ],
            [
              "ok",
              "let state = AppState { pool, config };"
            ]
          ]
        },
        "ch14-005": {
          "app": "vscode",
          "badge": "CODE",
          "title": "handlers.rs — backend — Visual Studio Code",
          "lines": [
            [
              "warn",
              "for user in users.clone() {"
            ],
            [
              "dim",
              "    output.push(render(&user));"
            ],
            [
              "dim",
              "}"
            ],
            [
              "dim",
              "（users: 10,000 条）"
            ]
          ]
        },
        "ch14-008a": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "GET /api/users   200   30ms"
            ],
            [
              "dim",
              "P99: 30ms"
            ]
          ]
        },
        "ch14-009": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "GET /api/users   200   30ms"
            ],
            [
              "dim",
              "P99: 30ms"
            ],
            [
              "warn",
              "（还能再快吗？先别猜）"
            ]
          ]
        },
        "ch14-011a": {
          "app": "bash",
          "badge": "SH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~/backend$ oha -z 30s -c 50 http://127.0.0.1:3000/api/users"
            ],
            [
              "out",
              "Status code distribution: [200] 14982 responses"
            ],
            [
              "warn",
              "flamegraph: serde_json::to_string  38%"
            ],
            [
              "ok",
              "P99 18ms"
            ]
          ]
        },
        "ch14-012": {
          "app": "log",
          "badge": "LOG",
          "title": "server.log",
          "lines": [
            [
              "out",
              "GET /api/users   200   18ms"
            ],
            [
              "dim",
              "P99: 18ms"
            ],
            [
              "dim",
              "（监控面板上的线很平稳）"
            ]
          ]
        }
      },
      "nodes": {
        "ch14-001": {
          "speaker": "narrator",
          "text": "用户涨到一万以后，列表接口的 P99 从 12 毫秒涨到了 800 毫秒。\n奇怪的是，CPU 占用只有 5%。\n你打开日志，发现每个请求都多了一行：`loading config.json`。",
          "next": "ch14-002",
          "effects": {
            "time": 10
          }
        },
        "ch14-002": {
          "speaker": "you",
          "text": "“每个请求都读一次配置文件？”",
          "next": "ch14-003",
          "effects": {
            "time": 10
          }
        },
        "ch14-003": {
          "speaker": "narrator",
          "text": "配置读取，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "启动时用 `tokio::fs::read_to_string(\"config.json\").await` 读一次，存进 `AppState`，请求里只读内存",
              "next": "ch14-004a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "启动时读一次配置并缓存",
              "why": "配置文件在运行期间基本不变，启动时读一次放进共享状态即可，既避免每个请求的磁盘 IO，也避免阻塞运行时线程。"
            },
            {
              "text": "在 async handler 里直接 `std::fs::read_to_string(\"config.json\")`",
              "next": "ch14-004b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "在 async handler 里用了阻塞文件 IO",
              "why": "`std::fs` 是同步阻塞 IO，会卡住整个 tokio 工作线程；并发一高，所有请求都排队。而且每个请求读一次文件本身就是浪费。"
            },
            {
              "text": "把 `config.json` 改成 `include_str!(\"config.json\")`，编进二进制里",
              "next": "ch14-004c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "把配置编进了二进制",
              "why": "`include_str!` 确实不用读磁盘，但配置被编死在二进制里，改配置就得重新编译发布。配置和代码应该分开。"
            }
          ]
        },
        "ch14-004a": {
          "speaker": "narrator",
          "text": "你在启动时读了一次 `config.json`，把解析好的结构体放进 `AppState`。\n日志里那行 `loading config.json` 消失了，P99 从 800 毫秒掉到了 90 毫秒。",
          "next": "ch14-005",
          "effects": {
            "time": 10
          }
        },
        "ch14-004b": {
          "speaker": "narrator",
          "text": "你用 `std::fs::read_to_string` 在每个 handler 里读文件。\n压测一上来，tokio 的工作线程全被阻塞 IO 卡住，接口比之前还慢。\n你改成启动时读一次放进 `AppState`，P99 降到 90 毫秒。",
          "next": "ch14-005",
          "effects": {
            "time": 10
          }
        },
        "ch14-004c": {
          "speaker": "narrator",
          "text": "`include_str!` 让读取变快了，但第二天你要改一个超时配置，不得不重新编译、重新部署。\n你把它改回启动时读取 `config.json`，存进 `AppState`。",
          "next": "ch14-005",
          "effects": {
            "time": 10
          }
        },
        "ch14-005": {
          "speaker": "narrator",
          "text": "90 毫秒还是不够。你盯着 handler 看了一会儿：\n`for user in users.clone() { ... }`\n`users` 里有一万条记录，每个请求都完整拷贝一次。",
          "next": "ch14-006",
          "effects": {
            "time": 10
          }
        },
        "ch14-006": {
          "speaker": "you",
          "text": "“这个 `clone()`……是不是有点眼熟？”",
          "next": "ch14-007",
          "effects": {
            "time": 10
          }
        },
        "ch14-007": {
          "speaker": "narrator",
          "text": "循环里的 `clone()`，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "直接借用 `&users` 或 `for user in &users`，需要所有权的字段单独 `to_owned()`",
              "next": "ch14-008a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "改成借用遍历",
              "why": "只读遍历不需要复制整个 `Vec`。`&users` 借用即可，确实需要独立字符串时再对单个字段 `clone()`。"
            },
            {
              "text": "用 `users.to_vec()` 代替 `users.clone()`，看起来更短",
              "next": "ch14-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "换成了 to_vec()",
              "why": "`to_vec()` 和 `clone()` 一样会完整复制一遍 `Vec` 和里面的每个元素，只是写法不同。"
            },
            {
              "text": "在 `users.clone()` 外面再套一层 `async`，让它在后台拷贝",
              "next": "ch14-008c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "用 async 包住了拷贝",
              "why": "套 `async` 不会让拷贝消失，只会多一次任务调度；而且 `users` 的借用还不能跨 `.await` 存活。"
            }
          ]
        },
        "ch14-008a": {
          "speaker": "narrator",
          "text": "你改成 `for user in &users`，输出时只对需要的字段 `clone()`。\nP99 掉到了 30 毫秒。",
          "next": "ch14-009",
          "effects": {
            "time": 10
          }
        },
        "ch14-008b": {
          "speaker": "narrator",
          "text": "你换成了 `to_vec()`，P99 纹丝不动。\n直到你把整个 `Vec` 的拷贝删掉，改成借用，P99 才降到 30 毫秒。",
          "next": "ch14-009",
          "effects": {
            "time": 10
          }
        },
        "ch14-008c": {
          "speaker": "narrator",
          "text": "你写了个 `async` 包住拷贝，编译器先给了你一个生命周期错误，改完以后 P99 还是 90 毫秒。\n你删掉拷贝，改成借用遍历，P99 降到 30 毫秒。",
          "next": "ch14-009",
          "effects": {
            "time": 10
          }
        },
        "ch14-009": {
          "speaker": "narrator",
          "text": "还剩最后 10 毫秒。你想继续优化，但不知道该从哪儿下手。\n你决定先测一测，别凭感觉改。",
          "next": "ch14-010",
          "effects": {
            "time": 10
          }
        },
        "ch14-010": {
          "speaker": "narrator",
          "text": "找瓶颈，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `oha` 或 `wrk` 压测，再配合 `cargo flamegraph` / `perf` 看火焰图",
              "next": "ch14-011a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "先压测和看火焰图",
              "why": "先测量，再优化。压测工具能给出稳定的延迟分布，火焰图能告诉你 CPU 到底花在哪个函数上。"
            },
            {
              "text": "凭直觉把数据库查询、JSON 序列化和路由全部重写一遍",
              "next": "ch14-011b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "凭直觉重写了查询和路由",
              "why": "没有数据的优化是在赌。你可能花了两天改了一个根本不热的路径，真正的瓶颈还在原地。"
            },
            {
              "text": "把 `Cargo.toml` 的 `opt-level` 改成 `\"z\"`，二进制小就快",
              "next": "ch14-011c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "把 opt-level 改成了 z",
              "why": "`opt-level = \"z\"` 优化的是体积，不是速度；它甚至可能让性能变差。性能问题要看 profiling，而不是改优化等级。"
            }
          ]
        },
        "ch14-011a": {
          "speaker": "narrator",
          "text": "你装了 `oha`，跑 `oha -z 30s -c 50 http://127.0.0.1:3000/api/users`。\n火焰图里，最宽的那一块是 `serde_json::to_string`——你在返回前把整个列表又转成了字符串，然后又让 axum 转了一次。\n你删掉多余的那次序列化，P99 掉到了 18 毫秒。",
          "next": "ch14-012",
          "effects": {
            "time": 10
          }
        },
        "ch14-011b": {
          "speaker": "narrator",
          "text": "你花了两天重写了数据库查询和路由，P99 从 30 毫秒变成了 29 毫秒。\n最后用 `oha` 一测，发现真正的热点是重复的 JSON 序列化。删掉它，P99 到了 18 毫秒。",
          "next": "ch14-012",
          "effects": {
            "time": 10
          }
        },
        "ch14-011c": {
          "speaker": "narrator",
          "text": "你把 `opt-level` 改成了 `\"z\"`，二进制小了 20%，P99 却涨到了 35 毫秒。\n你改回默认，用 `oha` 压测，才发现热点是重复的 JSON 序列化。",
          "next": "ch14-012",
          "effects": {
            "time": 10
          }
        },
        "ch14-012": {
          "speaker": "narrator",
          "text": "P99 18 毫秒。你看着监控面板上那条平稳的线，第一次觉得“优化”这两个字没那么玄。\n但每次发布还要手动 ssh、`git pull`、`cargo build --release`、重启服务……\n下一次，你决定把这套流程也自动化。",
          "next": "ch14-end",
          "effects": {
            "time": 10
          }
        },
        "ch14-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch15",
      "number": "15",
      "title": "自动化发布",
      "tagline": "能手动发布一次，就该让它自动发布一百次。",
      "goal": "用 GitHub Actions、测试和格式化检查，把发布变成一次 `git push`。",
      "status": "ready",
      "minutes": 160,
      "start": "ch15-001",
      "complete": {
        "title": "从 `git push` 到上线，全自动。",
        "text": "CI 跑测试、检查格式、构建产物，部署脚本把新二进制原子替换并重启服务。\n后端 v1.0.0 上线了——这次，你没有手动 ssh。"
      },
      "screens": {
        "ch15-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>git push origin main"
            ],
            [
              "out",
              "To https://github.com/you/backend.git"
            ],
            [
              "dim",
              "   main -> main"
            ]
          ]
        },
        "ch15-002": {
          "app": "bash",
          "badge": "SH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~/backend$ git pull"
            ],
            [
              "cmd",
              "ubuntu@server:~/backend$ cargo build --release"
            ],
            [
              "cmd",
              "ubuntu@server:~/backend$ sudo systemctl restart backend"
            ],
            [
              "dim",
              "（每一步都要你记得敲）"
            ]
          ]
        },
        "ch15-005a": {
          "app": "log",
          "badge": "LOG",
          "title": "GitHub Actions — ci.yml",
          "lines": [
            [
              "out",
              "Run cargo fmt --check"
            ],
            [
              "err",
              "Diff in src/handlers.rs at line 42"
            ],
            [
              "dim",
              "Run cargo clippy --all-targets -- -D warnings"
            ],
            [
              "ok",
              "Run cargo test  ✓ 2 passed"
            ]
          ]
        },
        "ch15-008a": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo test"
            ],
            [
              "out",
              "running 2 tests"
            ],
            [
              "ok",
              "test health_returns_ok ... ok"
            ],
            [
              "ok",
              "test users_returns_json ... ok"
            ],
            [
              "dim",
              "test result: ok. 2 passed; 0 failed"
            ]
          ]
        },
        "ch15-009": {
          "app": "bash",
          "badge": "SH",
          "title": "ubuntu@server: ~/backend",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ scp backend deploy@server:/tmp/backend.new"
            ],
            [
              "cmd",
              "ubuntu@server:~$ sudo mv /tmp/backend.new /opt/backend/backend && sudo systemctl restart backend"
            ],
            [
              "ok",
              "curl -fsS http://127.0.0.1:3000/health -> {\"status\":\"ok\"}"
            ],
            [
              "dim",
              "失败自动回滚到上一版"
            ]
          ]
        },
        "ch15-012": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>git log --oneline"
            ],
            [
              "ok",
              "a1b2c3d release: v1.0.0"
            ],
            [
              "dim",
              "e4f5a6b ci: fmt, clippy, test, deploy"
            ],
            [
              "dim",
              "9c8d7e6 feat: logs, pool, argon2"
            ],
            [
              "dim",
              "0f1e2d3 install, Git"
            ]
          ]
        }
      },
      "nodes": {
        "ch15-001": {
          "speaker": "narrator",
          "text": "每次改一行代码，你都要：`git push` → ssh 上服务器 → `git pull` → `cargo build --release` → `sudo systemctl restart backend`。\n有一次你改完配置忘了重启，线上跑了三天旧版本。\n你决定用 GitHub Actions 自动化。",
          "next": "ch15-002",
          "effects": {
            "time": 10
          }
        },
        "ch15-002": {
          "speaker": "narrator",
          "text": "你打开服务器的 shell 历史，上面整整齐齐躺着：\n`git pull`、`cargo build --release`、`sudo systemctl restart backend`。\n每一步都靠你记得敲。",
          "next": "ch15-003",
          "effects": {
            "time": 10
          }
        },
        "ch15-003": {
          "speaker": "you",
          "text": "“要是有个东西能替我记住这些就好了。”",
          "next": "ch15-004",
          "effects": {
            "time": 10
          }
        },
        "ch15-004": {
          "speaker": "narrator",
          "text": "自动化部署，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "写一个 GitHub Actions workflow：push 到 `main` 时跑 `cargo fmt --check`、`cargo clippy -- -D warnings`、`cargo test`，通过后构建 release 并部署",
              "next": "ch15-005a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "写了带格式、lint、测试的 CI",
              "why": "CI 在每次 push 时自动跑格式、lint 和测试，坏代码在合并前就会被拦下来；构建和部署也变成可重复的步骤，不再依赖记忆。"
            },
            {
              "text": "在服务器上加一个 cron，每分钟 `git pull` 并重启服务",
              "next": "ch15-005b",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "让服务器每分钟拉代码并重启",
              "why": "定时 `git pull` 会把没通过测试的提交直接拉上生产，而且每分钟重启服务会打断正在处理的请求。"
            },
            {
              "text": "写一个脚本，在本地 `scp target/release/backend` 直接覆盖服务器上正在运行的二进制",
              "next": "ch15-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "想直接 scp 覆盖正在运行的二进制",
              "why": "覆盖正在运行的可执行文件在 Linux 上会报 `Text file busy`；就算停掉服务再覆盖，也没有测试和回滚，失败了只能手忙脚乱。"
            }
          ]
        },
        "ch15-005a": {
          "speaker": "narrator",
          "text": "你在 `.github/workflows/ci.yml` 里写了三步：`cargo fmt --check`、`cargo clippy --all-targets -- -D warnings`、`cargo test`。\n第一次跑，`fmt` 就红了：有三个文件没格式化。\n你本地执行 `cargo fmt`，再推一次，全绿。",
          "next": "ch15-006",
          "effects": {
            "time": 10
          }
        },
        "ch15-005b": {
          "speaker": "narrator",
          "text": "cron 每分钟拉一次代码。有一次你推了一个半成品分支，线上服务每分钟重启一次，持续了十分钟。\n你删掉 cron，改成 GitHub Actions，只在 CI 通过后部署。",
          "next": "ch15-006",
          "effects": {
            "time": 10
          }
        },
        "ch15-005c": {
          "speaker": "narrator",
          "text": "`scp` 覆盖正在运行的二进制，服务器回了你一句 `Text file busy`。\n你停掉服务再覆盖，结果新版本启动失败，线上直接断了五分钟。\n你换成了带测试和原子替换的 CI 部署。",
          "next": "ch15-006",
          "effects": {
            "time": 10
          }
        },
        "ch15-006": {
          "speaker": "narrator",
          "text": "CI 跑起来了，但你还没有一个真正的自动化测试。\n每次改完路由，你都靠手动打开浏览器刷新。\n你决定给 `/health` 和 `/api/users` 写测试。",
          "next": "ch15-007",
          "effects": {
            "time": 10
          }
        },
        "ch15-007": {
          "speaker": "narrator",
          "text": "写接口测试，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `tower::ServiceExt::oneshot` 直接调用 `Router`，断言状态码和 JSON 响应",
              "next": "ch15-008a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "用 oneshot 写了进程内测试",
              "why": "`oneshot` 不用真的监听端口，就能把请求送进 `Router` 并拿到响应，测试快、稳定，也适合在 CI 里跑。"
            },
            {
              "text": "在测试里 `std::thread::sleep(1s)` 等服务器启动，再用 `reqwest` 请求 `localhost:3000`",
              "next": "ch15-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "用 sleep + reqwest 写测试",
              "why": "依赖端口和 sleep 的测试又慢又容易互相干扰，CI 上端口冲突就会随机失败。`oneshot` 直接在进程内调用路由更可靠。"
            },
            {
              "text": "不写测试，在 CI 里加一步 `curl http://服务器IP:3000/health`",
              "next": "ch15-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "让 CI 去 curl 线上服务器",
              "why": "CI 访问公网服务器既需要暴露地址，又测不到分支逻辑；线上挂了 CI 才知道，已经太晚了。"
            }
          ]
        },
        "ch15-008a": {
          "speaker": "narrator",
          "text": "你写了 `#[tokio::test] async fn health_returns_ok()`：`let response = app().oneshot(Request::get(\"/health\").body(Body::empty()).unwrap()).await.unwrap();`\n`assert_eq!(response.status(), StatusCode::OK);`\n`cargo test` 两秒跑完，全绿。",
          "next": "ch15-009",
          "effects": {
            "time": 10
          }
        },
        "ch15-008b": {
          "speaker": "narrator",
          "text": "你写了 sleep + reqwest 的测试。CI 上跑了两次，一次端口被占用，一次服务还没起来。\n你改成了 `tower::ServiceExt::oneshot`，两秒跑完。",
          "next": "ch15-009",
          "effects": {
            "time": 10
          }
        },
        "ch15-008c": {
          "speaker": "narrator",
          "text": "CI 里 `curl` 线上服务器，测的是三天前的旧版本，还因为安全组拦了 GitHub 的 IP 直接失败。\n你老老实实用 `oneshot` 写了进程内测试。",
          "next": "ch15-009",
          "effects": {
            "time": 10
          }
        },
        "ch15-009": {
          "speaker": "narrator",
          "text": "测试有了，部署还需要一步：把构建出的 `backend` 放到服务器上，并且别把正在运行的服务搞挂。\n你写部署脚本：先 `scp` 到临时路径，再 `mv` 原子替换，最后 `systemctl restart backend`。\n重启完成后，脚本会 `curl -fsS /health`，失败就回滚到上一版。",
          "next": "ch15-010",
          "effects": {
            "time": 10
          }
        },
        "ch15-010": {
          "speaker": "narrator",
          "text": "最后一次发布前，你决定给版本号一个交代——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "把 `Cargo.toml` 的版本改成 `1.0.0`，打 tag `v1.0.0`，在 README 里写清部署方式",
              "next": "ch15-011a",
              "correct": true,
              "effects": {
                "sanity": 3,
                "time": 10
              },
              "log": "发布 1.0.0 并补全文档",
              "why": "正式版本应该有明确的版本号和 tag，别人（包括半年后的你）才知道线上跑的是哪一版。README 写清部署方式，下次发布才不用重新摸索。"
            },
            {
              "text": "版本号继续用 `0.1.0`，反正能跑就行",
              "next": "ch15-011b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "版本号继续留在 0.1.0",
              "why": "版本号是给人和工具看的约定。一直停在 `0.1.0`，出了问题你都不知道线上是哪次构建。"
            },
            {
              "text": "把 `Cargo.toml` 的 `version` 改成 `nightly`，听起来更新",
              "next": "ch15-011c",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "把 version 改成了 nightly",
              "why": "`version` 必须是 SemVer 格式（`主版本.次版本.修订号`），`nightly` 会让 `cargo` 直接报错。"
            }
          ]
        },
        "ch15-011a": {
          "speaker": "narrator",
          "text": "你把版本改成 `1.0.0`，提交、打 tag、推送。\nGitHub Actions 自动跑完测试、构建、部署。\n你在浏览器里刷新 `http://服务器IP:3000/health`，返回 `{\"status\":\"ok\"}`。\n从装 Git 到现在，你终于把那个后端重写完了。",
          "next": "ch15-012",
          "effects": {
            "time": 10
          }
        },
        "ch15-011b": {
          "speaker": "narrator",
          "text": "你继续用 `0.1.0` 发布。三天后线上出问题，你翻遍 CI 记录也分不清那台服务器跑的是哪一次构建。\n你老老实实改成 `1.0.0`，打了 tag，并补上 README。",
          "next": "ch15-012",
          "effects": {
            "time": 10
          }
        },
        "ch15-011c": {
          "speaker": "narrator",
          "text": "`cargo` 直接报错：`expected a version requirement`，因为 `nightly` 不是合法的版本号。\n你改回 `1.0.0`，打 tag，推送。",
          "next": "ch15-012",
          "effects": {
            "time": 10
          }
        },
        "ch15-012": {
          "speaker": "narrator",
          "text": "你打开 `git log --oneline`，第一行写着 `install, Git`。\n那是很久以前的事了。\n现在，`git push` 之后，测试会跑，二进制会换，服务会重启，健康检查会亮绿灯。\n你关掉电脑，决定明天再写文档。",
          "next": "ch15-end",
          "effects": {
            "time": 10
          }
        },
        "ch15-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    }
  ],
  "endings": {
    "good": {
      "title": "通关：后端上线了！",
      "body": "十五章全部通关。从装 Git 到用 Rust 重写自己的 Web 后端，它真的上线了。\n总耗时：{hours}。你决定明天再写文档。"
    },
    "bad": {
      "title": "坏结局：未通关",
      "body": "代码写完了，服务也跑起来了，后面的章节照样解锁了。\n{reason}\n按规则，坏结局只能解锁后面的章节，不能通关。回到选关，把每一章都打通。"
    }
  }
};
