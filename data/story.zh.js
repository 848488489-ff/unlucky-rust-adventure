/* UNLUCKY RUST — Chinese data.
 * Plain JSON payload wrapped in a single assignment so the game also runs from file://.
 * Edit only the JSON below; both language files must keep the same keys. */
window.UNLUCKY_DATA_ZH = {
  "meta": {
    "title": "倒霉 Rust 历险记",
    "subtitle": "装个 Git，再装个 Rust，然后用 Rust 重写自己的后端。",
    "version": "1.0.0"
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
    "selectSub": "选错会失败，但失败也会解锁下一章。一百章全部通关，游戏才算通关。",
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
    },
    {
      "id": "ch16",
      "number": "16",
      "title": "锁文件之争",
      "tagline": "v1.0.0 上线后你拉了新同事。他 `git pull` 一编译，跑出来的版本和你不一样。",
      "goal": "搞清楚 Cargo.lock 该不该进版本库，别让依赖版本悄悄漂移。",
      "status": "ready",
      "minutes": 140,
      "start": "ch16-001",
      "complete": {
        "title": "锁文件进了仓库，构建终于可复现。",
        "text": "依赖版本锁死了，新同事拉下来的构建和你的一模一样。\nCargo.lock 这次进了版本库——下一章，特性开关。"
      },
      "screens": {
        "ch16-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "git status — backend",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>git status"
            ],
            [
              "warn",
              "Untracked files: Cargo.lock"
            ],
            [
              "dim",
              "（被 .gitignore 忽略了？）"
            ]
          ]
        },
        "ch16-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": ".gitignore — backend — Visual Studio Code",
          "lines": [
            [
              "out",
              "/target"
            ],
            [
              "err",
              "Cargo.lock"
            ],
            [
              "dim",
              "（库项目的规矩，被照搬到了二进制项目）"
            ]
          ]
        },
        "ch16-010": {
          "app": "cmd",
          "badge": "CMD",
          "title": "命令提示符",
          "lines": [
            [
              "cmd",
              "D:\\Rust\\backend>cargo build --release --locked"
            ],
            [
              "err",
              "error: the lock file Cargo.lock needs to be updated but --locked was passed"
            ],
            [
              "dim",
              "（问题在合并前被拦住了）"
            ]
          ]
        }
      },
      "nodes": {
        "ch16-001": {
          "speaker": "narrator",
          "text": "新同事克隆了仓库，`cargo build --release` 跑完，启动就 panic：\n`tokio: version mismatch`。\n你看了下他的 `Cargo.lock`——和你的完全不一样。",
          "next": "ch16-002",
          "effects": {
            "time": 10
          }
        },
        "ch16-002": {
          "speaker": "narrator",
          "text": "你查了 `.gitignore`，里面赫然写着 `Cargo.lock`。\n原来当初 `cargo new` 之后，有人照着“库项目不提交 lock”的老规矩把它忽略了。",
          "next": "ch16-003",
          "effects": {
            "time": 10
          }
        },
        "ch16-003": {
          "speaker": "you",
          "text": "“可这是个要部署的二进制，不是库啊。”",
          "next": "ch16-004",
          "effects": {
            "time": 10
          }
        },
        "ch16-004": {
          "speaker": "narrator",
          "text": "Cargo.lock 要不要提交，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "把 `Cargo.lock` 提交进版本库，并从 `.gitignore` 里删掉它",
              "next": "ch16-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "把 Cargo.lock 提交进了仓库",
              "why": "二进制/应用项目应该提交 `Cargo.lock`，它锁死了每个依赖的确切版本，保证每个人、每次 CI 构建出来的都是同一份代码。只有库项目才需要斟酌。"
            },
            {
              "text": "把 `Cargo.lock` 加进 `.gitignore`，各人本地留一份就行",
              "next": "ch16-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "把 Cargo.lock 留在了本地",
              "why": "本地 lock 不会传给任何人。每个人各自解析“最新兼容版本”，构建结果就会漂移，线上和本地永远对不上。"
            },
            {
              "text": "删掉 `Cargo.lock`，让 Cargo 每次构建自己重新解析",
              "next": "ch16-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "删掉了 Cargo.lock",
              "why": "没有 lock，Cargo 会在每次构建时挑选最新的兼容版本。今天能编译，明天同一份源码可能就换了个依赖小版本。"
            }
          ]
        },
        "ch16-005a": {
          "speaker": "narrator",
          "text": "你从 `.gitignore` 里删掉 `Cargo.lock`，`git add Cargo.lock` 提交。\n新同事重新克隆，`cargo build --release` 出来的版本和你一模一样。",
          "next": "ch16-007",
          "effects": {
            "time": 10
          }
        },
        "ch16-005b": {
          "speaker": "narrator",
          "text": "你把 `Cargo.lock` 留在 `.gitignore` 里。\n第二天新同事拉下来，依赖又变了一批，接口行为也跟着变了。\n你只好删掉忽略规则，把 lock 提交。",
          "next": "ch16-007",
          "effects": {
            "time": 10
          }
        },
        "ch16-005c": {
          "speaker": "narrator",
          "text": "你删掉了 `Cargo.lock`。\n第三次构建时，某个依赖的小版本悄悄升了级，序列化格式变了。\n你这才明白需要把 lock 交进版本库。",
          "next": "ch16-007",
          "effects": {
            "time": 10
          }
        },
        "ch16-007": {
          "speaker": "narrator",
          "text": "有依赖需要升级时，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `cargo update -p tokio --precise 1.40.0` 只升指定的包，跑完测试再提交 lock",
              "next": "ch16-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "只精确升级了 tokio 并跑测试",
              "why": "`--precise` 只动你指定的包，改动范围可控；lock 的变化会体现在 diff 里，测试通过再提交，出问题也知道是谁。"
            },
            {
              "text": "直接 `cargo update` 全部升到最新，锁文件反正会记下来",
              "next": "ch16-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "一把全量 cargo update",
              "why": "全量 `cargo update` 会同时改动几十个包，测试失败时你根本不知道是哪个依赖引入的。lock 记下来的是结果，不是原因。"
            },
            {
              "text": "手动改 `Cargo.toml` 的版本号，然后删掉 `Cargo.lock` 让它重新生成",
              "next": "ch16-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "手改版本号并删了 lock",
              "why": "删掉 lock 会让所有其他依赖一起重新解析，等于把一次小升级变成全量漂移；而且你改 `Cargo.toml` 的版本号只是改了约束，不是锁定。"
            }
          ]
        },
        "ch16-008a": {
          "speaker": "narrator",
          "text": "你执行 `cargo update -p tokio --precise 1.40.0`，`cargo test` 全绿，提交了 `Cargo.lock` 的 diff。\n一次只动一个包，出了问题一眼就能看出来。",
          "next": "ch16-010",
          "effects": {
            "time": 10
          }
        },
        "ch16-008b": {
          "speaker": "narrator",
          "text": "你执行了 `cargo update`，一次升了 47 个包。\n测试红了三条，你花了一下午才定位到是其中一个无关依赖改了默认特性。\n之后你只敢用 `--precise` 逐个升级。",
          "next": "ch16-010",
          "effects": {
            "time": 10
          }
        },
        "ch16-008c": {
          "speaker": "narrator",
          "text": "你删掉 `Cargo.lock` 重新生成，diff 里躺着一百多个包的版本变化。\n代码评审的人看了半天也没看懂这次到底想升什么。\n你退回去，改成只升指定的包。",
          "next": "ch16-010",
          "effects": {
            "time": 10
          }
        },
        "ch16-010": {
          "speaker": "narrator",
          "text": "怎么保证 CI 和线上用的是同一份依赖，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "CI 里用 `cargo build --locked`，lock 和 `Cargo.toml` 对不上就直接失败",
              "next": "ch16-011a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "CI 改成 cargo build --locked",
              "why": "`--locked` 要求 `Cargo.lock` 必须是最新的，如果有人改了依赖却忘了提交 lock，CI 会立刻报错，而不是悄悄替你更新。"
            },
            {
              "text": "CI 里继续用 `cargo build`，让它自己把 lock 更新到最新",
              "next": "ch16-011b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "CI 继续自动更新 lock",
              "why": "CI 自动改 lock，意味着每次构建用的依赖可能都和仓库里记录的不一样；线上跑的东西和你以为的版本不一致。"
            },
            {
              "text": "把 `Cargo.lock` 放进 `.gitignore`，只在 CI 缓存里保留",
              "next": "ch16-011c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "把 lock 只留在了 CI 缓存",
              "why": "CI 缓存随时可能失效或被清空，缓存一丢 lock 就没了；本地开发者更是永远拿不到锁定的版本。"
            }
          ]
        },
        "ch16-011a": {
          "speaker": "narrator",
          "text": "你在 workflow 里把 `cargo build --release` 改成 `cargo build --release --locked`。\n下一次有人忘提交 lock，CI 直接红了，问题在合并前就被拦住。",
          "next": "ch16-013",
          "effects": {
            "time": 10
          }
        },
        "ch16-011b": {
          "speaker": "narrator",
          "text": "CI 每次构建都顺手把 lock 改成最新，构建日志里全是版本漂移。\n直到一次凌晨发布挂了，你才发现 CI 用的依赖早就不是仓库里那份。\n你给构建加上了 `--locked`。",
          "next": "ch16-013",
          "effects": {
            "time": 10
          }
        },
        "ch16-011c": {
          "speaker": "narrator",
          "text": "缓存过期后，CI 重新解析了一版全新的依赖，构建直接挂了。\n你把 `Cargo.lock` 从忽略列表里拿出来，老老实实提交进了仓库。",
          "next": "ch16-013",
          "effects": {
            "time": 10
          }
        },
        "ch16-013": {
          "speaker": "narrator",
          "text": "lock 文件进了仓库，新同事的构建终于和你一致。\n但下一次构建，另一个陷阱已经在前方等着——特性开关。",
          "next": "ch16-end",
          "effects": {
            "time": 10
          }
        },
        "ch16-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch17",
      "number": "17",
      "title": "特性开关",
      "tagline": "同事顺手写了句 `features = ['full']`，二进制一夜之间从 8MB 涨到 40MB。",
      "goal": "搞清默认特性与按需启用，别让依赖悄悄拖进一堆用不上的东西。",
      "status": "ready",
      "minutes": 110,
      "start": "ch17-001",
      "complete": {
        "title": "过关：特性开关",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch17-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "特性开关",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo build --release"
            ],
            [
              "dim",
              "（依赖默认开了 full 特性）"
            ]
          ]
        },
        "ch17-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "特性开关",
          "lines": [
            [
              "out",
              "serde = { version = '1', features = ['derive'] }"
            ],
            [
              "dim",
              "（默认特性还在）"
            ]
          ]
        },
        "ch17-007": {
          "app": "log",
          "badge": "LOG",
          "title": "特性开关",
          "lines": [
            [
              "err",
              "error[E0277]: the trait bound `Value: Serialize` is not satisfied"
            ],
            [
              "dim",
              "（缺一个特性）"
            ]
          ]
        }
      },
      "nodes": {
        "ch17-001": {
          "speaker": "narrator",
          "text": "同事顺手写了句 `features = ['full']`，二进制一夜之间从 8MB 涨到 40MB。\n问题就摆在眼前。",
          "next": "ch17-002",
          "effects": {
            "time": 10
          }
        },
        "ch17-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：搞清默认特性与按需启用，别让依赖悄悄拖进一堆用不上的东西。",
          "next": "ch17-003",
          "effects": {
            "time": 10
          }
        },
        "ch17-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch17-004",
          "effects": {
            "time": 10
          }
        },
        "ch17-004": {
          "speaker": "narrator",
          "text": "一个依赖默认开了你根本用不到的 feature，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "关掉默认特性，只开需要的：`default-features = false, features = ['json']`",
              "next": "ch17-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：关掉默认特性，只开需要的：`default-features = false, features = ['json']`",
              "why": "默认特性常常带着一堆用不上的东西。显式列出需要的特性，依赖树更小、编译更快，行为也更可控。"
            },
            {
              "text": "保留默认特性，反正能跑就行",
              "next": "ch17-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：保留默认特性，反正能跑就行",
              "why": "默认特性可能悄悄引入额外依赖，甚至改变行为；体积和编译时间也会一起涨，升级时更容易踩坑。"
            },
            {
              "text": "把 `features = ['full']` 全开，省得以后缺功能",
              "next": "ch17-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 `features = ['full']` 全开，省得以后缺功能",
              "why": "全开会把所有可选依赖都拖进来，二进制膨胀、攻击面变大，版本升级也更难预测。"
            }
          ]
        },
        "ch17-005a": {
          "speaker": "narrator",
          "text": "你选了：关掉默认特性，只开需要的：`default-features = false, features = ['json']`。\n这一步稳住了。",
          "next": "ch17-007",
          "effects": {
            "time": 10
          }
        },
        "ch17-005b": {
          "speaker": "narrator",
          "text": "你选了：保留默认特性，反正能跑就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch17-007",
          "effects": {
            "time": 10
          }
        },
        "ch17-005c": {
          "speaker": "narrator",
          "text": "你选了：把 `features = ['full']` 全开，省得以后缺功能。\n当时看着挺合理，代价很快就来了。",
          "next": "ch17-007",
          "effects": {
            "time": 10
          }
        },
        "ch17-007": {
          "speaker": "narrator",
          "text": "改完特性后构建报错缺了一个 trait，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "看报错确认缺哪个特性，只把那一个加到 `Cargo.toml`",
              "next": "ch17-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：看报错确认缺哪个特性，只把那一个加到 `Cargo.toml`",
              "why": "按需启用，改动最小；也能顺便搞清楚这个特性到底带来了什么。"
            },
            {
              "text": "把所有依赖都改成 `features = ['full']`",
              "next": "ch17-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把所有依赖都改成 `features = ['full']`",
              "why": "这是用更大的体积换省事，问题被掩盖了，下次还会遇到。"
            },
            {
              "text": "自己照着源码抄一份那个 trait 的实现",
              "next": "ch17-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：自己照着源码抄一份那个 trait 的实现",
              "why": "手抄的实现会和上游版本脱节，升级后行为不一致，还多了维护负担。"
            }
          ]
        },
        "ch17-008a": {
          "speaker": "narrator",
          "text": "你选了：看报错确认缺哪个特性，只把那一个加到 `Cargo.toml`。\n这一步稳住了。",
          "next": "ch17-010",
          "effects": {
            "time": 10
          }
        },
        "ch17-008b": {
          "speaker": "narrator",
          "text": "你选了：把所有依赖都改成 `features = ['full']`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch17-010",
          "effects": {
            "time": 10
          }
        },
        "ch17-008c": {
          "speaker": "narrator",
          "text": "你选了：自己照着源码抄一份那个 trait 的实现。\n当时看着挺合理，代价很快就来了。",
          "next": "ch17-010",
          "effects": {
            "time": 10
          }
        },
        "ch17-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch17-end",
          "effects": {
            "time": 10
          }
        },
        "ch17-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch18",
      "number": "18",
      "title": "工作区",
      "tagline": "你新建了 `shared` crate 想复用模型，结果它依赖了旧版 `axum`，两个版本打了一架。",
      "goal": "用 workspace 统一管理多个 crate 的依赖与版本。",
      "status": "ready",
      "minutes": 110,
      "start": "ch18-001",
      "complete": {
        "title": "过关：工作区",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch18-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "工作区",
          "lines": [
            [
              "out",
              "[workspace]"
            ],
            [
              "out",
              "members = ['backend', 'shared']"
            ],
            [
              "dim",
              "（根 Cargo.toml）"
            ]
          ]
        },
        "ch18-004": {
          "app": "log",
          "badge": "LOG",
          "title": "工作区",
          "lines": [
            [
              "warn",
              "axum v0.7.5"
            ],
            [
              "warn",
              "axum v0.6.20"
            ],
            [
              "dim",
              "（同一个库编译了两份）"
            ]
          ]
        },
        "ch18-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "工作区",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo tree -d"
            ],
            [
              "ok",
              "workspace members share one Cargo.lock"
            ]
          ]
        }
      },
      "nodes": {
        "ch18-001": {
          "speaker": "narrator",
          "text": "你新建了 `shared` crate 想复用模型，结果它依赖了旧版 `axum`，两个版本打了一架。\n问题就摆在眼前。",
          "next": "ch18-002",
          "effects": {
            "time": 10
          }
        },
        "ch18-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用 workspace 统一管理多个 crate 的依赖与版本。",
          "next": "ch18-003",
          "effects": {
            "time": 10
          }
        },
        "ch18-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch18-004",
          "effects": {
            "time": 10
          }
        },
        "ch18-004": {
          "speaker": "narrator",
          "text": "多出来的 `shared` crate 依赖版本和主项目对不上，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "建一个 workspace，在根 `Cargo.toml` 的 `[workspace.dependencies]` 里统一声明版本，成员用 `workspace = true`",
              "next": "ch18-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：建一个 workspace，在根 `Cargo.toml` 的 `[workspace.dependencies]` 里统一声明版本，成员用 `workspace = true`",
              "why": "workspace 让所有成员共用同一份依赖解析和同一个 `Cargo.lock`，版本不会再各装各的。"
            },
            {
              "text": "在每个 crate 里各写各的版本号，反正 Cargo 会自己挑",
              "next": "ch18-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在每个 crate 里各写各的版本号，反正 Cargo 会自己挑",
              "why": "不同成员写不同版本，Cargo 会同时编译多份同库的不同版本，类型不互通，体积和编译时间都翻倍。"
            },
            {
              "text": "把 `shared` 里的依赖复制一份到主项目，删掉 `shared`",
              "next": "ch18-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 `shared` 里的依赖复制一份到主项目，删掉 `shared`",
              "why": "复制代码等于放弃复用，以后每改一次模型就要改两处，迟早不一致。"
            }
          ]
        },
        "ch18-005a": {
          "speaker": "narrator",
          "text": "你选了：建一个 workspace，在根 `Cargo.toml` 的 `[workspace.dependencies]` 里统一声明版本，成员用 `workspace = true`。\n这一步稳住了。",
          "next": "ch18-007",
          "effects": {
            "time": 10
          }
        },
        "ch18-005b": {
          "speaker": "narrator",
          "text": "你选了：在每个 crate 里各写各的版本号，反正 Cargo 会自己挑。\n当时看着挺合理，代价很快就来了。",
          "next": "ch18-007",
          "effects": {
            "time": 10
          }
        },
        "ch18-005c": {
          "speaker": "narrator",
          "text": "你选了：把 `shared` 里的依赖复制一份到主项目，删掉 `shared`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch18-007",
          "effects": {
            "time": 10
          }
        },
        "ch18-007": {
          "speaker": "narrator",
          "text": "workspace 建好后，CI 缓存怎么配，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "缓存 `~/.cargo` 和 `target/`，按 workspace 的 `Cargo.lock` 生成缓存 key",
              "next": "ch18-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：缓存 `~/.cargo` 和 `target/`，按 workspace 的 `Cargo.lock` 生成缓存 key",
              "why": "按 lock 生成 key，依赖没变时直接命中缓存；lock 一变自动失效，不会拿旧缓存凑合。"
            },
            {
              "text": "缓存整个仓库目录，key 固定写死",
              "next": "ch18-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：缓存整个仓库目录，key 固定写死",
              "why": "固定 key 会让旧缓存永远不失效，依赖升级后 CI 用的还是旧的编译产物。"
            },
            {
              "text": "干脆不缓存，每次全量编译",
              "next": "ch18-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：干脆不缓存，每次全量编译",
              "why": "能用，但每次 CI 都要从头编译几十个依赖，反馈时间从两分钟变十分钟。"
            }
          ]
        },
        "ch18-008a": {
          "speaker": "narrator",
          "text": "你选了：缓存 `~/.cargo` 和 `target/`，按 workspace 的 `Cargo.lock` 生成缓存 key。\n这一步稳住了。",
          "next": "ch18-010",
          "effects": {
            "time": 10
          }
        },
        "ch18-008b": {
          "speaker": "narrator",
          "text": "你选了：缓存整个仓库目录，key 固定写死。\n当时看着挺合理，代价很快就来了。",
          "next": "ch18-010",
          "effects": {
            "time": 10
          }
        },
        "ch18-008c": {
          "speaker": "narrator",
          "text": "你选了：干脆不缓存，每次全量编译。\n当时看着挺合理，代价很快就来了。",
          "next": "ch18-010",
          "effects": {
            "time": 10
          }
        },
        "ch18-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch18-end",
          "effects": {
            "time": 10
          }
        },
        "ch18-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch19",
      "number": "19",
      "title": "构建脚本",
      "tagline": "你在 `build.rs` 里读了一个配置文件，改完配置重新编译，发现改动根本没生效。",
      "goal": "理解 `build.rs` 何时重跑，用 `rerun-if-changed` 控制它。",
      "status": "ready",
      "minutes": 110,
      "start": "ch19-001",
      "complete": {
        "title": "过关：构建脚本",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch19-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "构建脚本",
          "lines": [
            [
              "out",
              "fn main() {"
            ],
            [
              "out",
              "    println!(\"cargo:rerun-if-changed=config.toml\");"
            ],
            [
              "dim",
              "}"
            ]
          ]
        },
        "ch19-004": {
          "app": "cmd",
          "badge": "CMD",
          "title": "构建脚本",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo build"
            ],
            [
              "dim",
              "Compiling backend v1.0.0"
            ],
            [
              "dim",
              "（build.rs 没有重跑）"
            ]
          ]
        },
        "ch19-007": {
          "app": "log",
          "badge": "LOG",
          "title": "构建脚本",
          "lines": [
            [
              "warn",
              "debug: reading config.toml"
            ],
            [
              "dim",
              "（不该出现的构建输出）"
            ]
          ]
        }
      },
      "nodes": {
        "ch19-001": {
          "speaker": "narrator",
          "text": "你在 `build.rs` 里读了一个配置文件，改完配置重新编译，发现改动根本没生效。\n问题就摆在眼前。",
          "next": "ch19-002",
          "effects": {
            "time": 10
          }
        },
        "ch19-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：理解 `build.rs` 何时重跑，用 `rerun-if-changed` 控制它。",
          "next": "ch19-003",
          "effects": {
            "time": 10
          }
        },
        "ch19-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch19-004",
          "effects": {
            "time": 10
          }
        },
        "ch19-004": {
          "speaker": "narrator",
          "text": "`build.rs` 读的配置改了却不触发重跑，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在 `build.rs` 里打印 `cargo:rerun-if-changed=config.toml`",
              "next": "ch19-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：在 `build.rs` 里打印 `cargo:rerun-if-changed=config.toml`",
              "why": "Cargo 默认只在 `build.rs` 自身变化时重跑；用 `rerun-if-changed` 明确告诉它还要盯哪些输入文件。"
            },
            {
              "text": "每次手动 `cargo clean` 再编译",
              "next": "ch19-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：每次手动 `cargo clean` 再编译",
              "why": "能生效，但每次清空整个 `target/`，等于全量重编译所有依赖。"
            },
            {
              "text": "把配置内容直接 `include_str!` 进源码，省掉 `build.rs`",
              "next": "ch19-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把配置内容直接 `include_str!` 进源码，省掉 `build.rs`",
              "why": "编译进二进制后改配置就得重新编译发布，运维在服务器上改配置也不会生效。"
            }
          ]
        },
        "ch19-005a": {
          "speaker": "narrator",
          "text": "你选了：在 `build.rs` 里打印 `cargo:rerun-if-changed=config.toml`。\n这一步稳住了。",
          "next": "ch19-007",
          "effects": {
            "time": 10
          }
        },
        "ch19-005b": {
          "speaker": "narrator",
          "text": "你选了：每次手动 `cargo clean` 再编译。\n当时看着挺合理，代价很快就来了。",
          "next": "ch19-007",
          "effects": {
            "time": 10
          }
        },
        "ch19-005c": {
          "speaker": "narrator",
          "text": "你选了：把配置内容直接 `include_str!` 进源码，省掉 `build.rs`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch19-007",
          "effects": {
            "time": 10
          }
        },
        "ch19-007": {
          "speaker": "narrator",
          "text": "`build.rs` 里还有一处 `println!` 调试输出，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "删掉调试输出，只保留 `cargo:` 指令行",
              "next": "ch19-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：删掉调试输出，只保留 `cargo:` 指令行",
              "why": "`build.rs` 的 stdout 会被 Cargo 解析，非 `cargo:` 前缀的杂行会干扰构建输出，甚至让 Cargo 误判。"
            },
            {
              "text": "把调试输出改成 `eprintln!`，反正 stderr 不参与解析",
              "next": "ch19-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把调试输出改成 `eprintln!`，反正 stderr 不参与解析",
              "why": "stderr 不参与解析，但每次构建都会把调试信息刷到终端里，CI 日志很快就没法看了。"
            },
            {
              "text": "加个环境变量开关，默认打开调试输出",
              "next": "ch19-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：加个环境变量开关，默认打开调试输出",
              "why": "默认打开等于没关，团队里每个人的构建日志都被它污染。"
            }
          ]
        },
        "ch19-008a": {
          "speaker": "narrator",
          "text": "你选了：删掉调试输出，只保留 `cargo:` 指令行。\n这一步稳住了。",
          "next": "ch19-010",
          "effects": {
            "time": 10
          }
        },
        "ch19-008b": {
          "speaker": "narrator",
          "text": "你选了：把调试输出改成 `eprintln!`，反正 stderr 不参与解析。\n当时看着挺合理，代价很快就来了。",
          "next": "ch19-010",
          "effects": {
            "time": 10
          }
        },
        "ch19-008c": {
          "speaker": "narrator",
          "text": "你选了：加个环境变量开关，默认打开调试输出。\n当时看着挺合理，代价很快就来了。",
          "next": "ch19-010",
          "effects": {
            "time": 10
          }
        },
        "ch19-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch19-end",
          "effects": {
            "time": 10
          }
        },
        "ch19-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch20",
      "number": "20",
      "title": "交叉编译",
      "tagline": "你想在 Windows 上编一个给 Linux 服务器用的二进制，结果链接器先罢工了。",
      "goal": "选对交叉编译的目标与工具链，别让平台差异坑了发布。",
      "status": "ready",
      "minutes": 110,
      "start": "ch20-001",
      "complete": {
        "title": "过关：交叉编译",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch20-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "交叉编译",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo build --release --target x86_64-unknown-linux-musl"
            ],
            [
              "err",
              "error: linker `cc` not found"
            ]
          ]
        },
        "ch20-004": {
          "app": "bash",
          "badge": "SH",
          "title": "交叉编译",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ ./backend"
            ],
            [
              "err",
              "bash: ./backend: cannot execute binary file: Exec format error"
            ]
          ]
        },
        "ch20-007": {
          "app": "bash",
          "badge": "SH",
          "title": "交叉编译",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ file backend"
            ],
            [
              "ok",
              "ELF 64-bit LSB static-pie linked, x86-64"
            ]
          ]
        }
      },
      "nodes": {
        "ch20-001": {
          "speaker": "narrator",
          "text": "你想在 Windows 上编一个给 Linux 服务器用的二进制，结果链接器先罢工了。\n问题就摆在眼前。",
          "next": "ch20-002",
          "effects": {
            "time": 10
          }
        },
        "ch20-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：选对交叉编译的目标与工具链，别让平台差异坑了发布。",
          "next": "ch20-003",
          "effects": {
            "time": 10
          }
        },
        "ch20-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch20-004",
          "effects": {
            "time": 10
          }
        },
        "ch20-004": {
          "speaker": "narrator",
          "text": "在 Windows 上给 Linux 编后端，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在 CI 的 Linux runner 上构建，或用 `cross build --target x86_64-unknown-linux-musl`",
              "next": "ch20-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：在 CI 的 Linux runner 上构建，或用 `cross build --target x86_64-unknown-linux-musl`",
              "why": "目标平台的工具链和系统库最可靠。用 Linux runner 或 `cross` 容器构建，不用手搓链接器。"
            },
            {
              "text": "直接 `cargo build --release`，把 `.exe` 改成无后缀上传",
              "next": "ch20-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接 `cargo build --release`，把 `.exe` 改成无后缀上传",
              "why": "Windows 的 PE 文件改个名字也不会变成 Linux 的 ELF，服务器只会回你一句 `Exec format error`。"
            },
            {
              "text": "在本地装一个 gcc，把 `linker` 指过去试试",
              "next": "ch20-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：在本地装一个 gcc，把 `linker` 指过去试试",
              "why": "缺目标平台的 libc 和 crt 对象文件，链接必然失败；就算链上了也可能运行时报 glibc 版本不匹配。"
            }
          ]
        },
        "ch20-005a": {
          "speaker": "narrator",
          "text": "你选了：在 CI 的 Linux runner 上构建，或用 `cross build --target x86_64-unknown-linux-musl`。\n这一步稳住了。",
          "next": "ch20-007",
          "effects": {
            "time": 10
          }
        },
        "ch20-005b": {
          "speaker": "narrator",
          "text": "你选了：直接 `cargo build --release`，把 `.exe` 改成无后缀上传。\n当时看着挺合理，代价很快就来了。",
          "next": "ch20-007",
          "effects": {
            "time": 10
          }
        },
        "ch20-005c": {
          "speaker": "narrator",
          "text": "你选了：在本地装一个 gcc，把 `linker` 指过去试试。\n当时看着挺合理，代价很快就来了。",
          "next": "ch20-007",
          "effects": {
            "time": 10
          }
        },
        "ch20-007": {
          "speaker": "narrator",
          "text": "目标选 `musl` 还是 `gnu`，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "要单文件、不依赖服务器 glibc 就选 `x86_64-unknown-linux-musl`",
              "next": "ch20-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：要单文件、不依赖服务器 glibc 就选 `x86_64-unknown-linux-musl`",
              "why": "musl 静态链接，拷到任何 Linux 上都能跑；gnu 动态链接，服务器的 glibc 版本可能和你编的不一致。"
            },
            {
              "text": "随便选 `gnu`，反正都是 Linux",
              "next": "ch20-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：随便选 `gnu`，反正都是 Linux",
              "why": "gnu 目标依赖目标机的 glibc 版本，编它的机器和跑它的服务器版本不一致时，直接报 `GLIBC_2.xx not found`。"
            },
            {
              "text": "编两个目标都上传，让服务器自己挑",
              "next": "ch20-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：编两个目标都上传，让服务器自己挑",
              "why": "发布包体积翻倍，部署脚本还要判断该用哪个，纯属给自己加复杂度。"
            }
          ]
        },
        "ch20-008a": {
          "speaker": "narrator",
          "text": "你选了：要单文件、不依赖服务器 glibc 就选 `x86_64-unknown-linux-musl`。\n这一步稳住了。",
          "next": "ch20-010",
          "effects": {
            "time": 10
          }
        },
        "ch20-008b": {
          "speaker": "narrator",
          "text": "你选了：随便选 `gnu`，反正都是 Linux。\n当时看着挺合理，代价很快就来了。",
          "next": "ch20-010",
          "effects": {
            "time": 10
          }
        },
        "ch20-008c": {
          "speaker": "narrator",
          "text": "你选了：编两个目标都上传，让服务器自己挑。\n当时看着挺合理，代价很快就来了。",
          "next": "ch20-010",
          "effects": {
            "time": 10
          }
        },
        "ch20-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch20-end",
          "effects": {
            "time": 10
          }
        },
        "ch20-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch21",
      "number": "21",
      "title": "版本漂移",
      "tagline": "`Cargo.toml` 里写的是 `serde = '1'`，某天一个依赖小版本升级，JSON 字段名全变了。",
      "goal": "理解语义化版本约束，管住依赖升级带来的漂移。",
      "status": "ready",
      "minutes": 110,
      "start": "ch21-001",
      "complete": {
        "title": "过关：版本漂移",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch21-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "版本漂移",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo update"
            ],
            [
              "warn",
              "Updating tracing-subscriber v0.3.18 -> v0.3.20"
            ]
          ]
        },
        "ch21-004": {
          "app": "log",
          "badge": "LOG",
          "title": "版本漂移",
          "lines": [
            [
              "err",
              "test result: FAILED. 3 passed; 2 failed"
            ],
            [
              "dim",
              "（升级后才出现）"
            ]
          ]
        },
        "ch21-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "版本漂移",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo update -p tracing-subscriber --precise 0.3.18"
            ],
            [
              "ok",
              "test result: ok. 5 passed; 0 failed"
            ]
          ]
        }
      },
      "nodes": {
        "ch21-001": {
          "speaker": "narrator",
          "text": "`Cargo.toml` 里写的是 `serde = '1'`，某天一个依赖小版本升级，JSON 字段名全变了。\n问题就摆在眼前。",
          "next": "ch21-002",
          "effects": {
            "time": 10
          }
        },
        "ch21-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：理解语义化版本约束，管住依赖升级带来的漂移。",
          "next": "ch21-003",
          "effects": {
            "time": 10
          }
        },
        "ch21-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch21-004",
          "effects": {
            "time": 10
          }
        },
        "ch21-004": {
          "speaker": "narrator",
          "text": "依赖版本范围写多宽，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "`Cargo.toml` 用默认的兼容范围，`Cargo.lock` 锁死实际版本，升级走显式 PR",
              "next": "ch21-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：`Cargo.toml` 用默认的兼容范围，`Cargo.lock` 锁死实际版本，升级走显式 PR",
              "why": "`Cargo.toml` 写的是兼容范围，`Cargo.lock` 写的是实际版本。日常构建用 lock，升级单独评审。"
            },
            {
              "text": "把所有依赖都精确锁成 `=1.0.3`",
              "next": "ch21-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把所有依赖都精确锁成 `=1.0.3`",
              "why": "精确锁死会把安全补丁一起挡在门外，想升级得手动改一圈，最后干脆不升。"
            },
            {
              "text": "都写成 `*`，永远用最新",
              "next": "ch21-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：都写成 `*`，永远用最新",
              "why": "`*` 会把破坏性变更直接放进来，今天能编译，明天可能直接不兼容。"
            }
          ]
        },
        "ch21-005a": {
          "speaker": "narrator",
          "text": "你选了：`Cargo.toml` 用默认的兼容范围，`Cargo.lock` 锁死实际版本，升级走显式 PR。\n这一步稳住了。",
          "next": "ch21-007",
          "effects": {
            "time": 10
          }
        },
        "ch21-005b": {
          "speaker": "narrator",
          "text": "你选了：把所有依赖都精确锁成 `=1.0.3`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch21-007",
          "effects": {
            "time": 10
          }
        },
        "ch21-005c": {
          "speaker": "narrator",
          "text": "你选了：都写成 `*`，永远用最新。\n当时看着挺合理，代价很快就来了。",
          "next": "ch21-007",
          "effects": {
            "time": 10
          }
        },
        "ch21-007": {
          "speaker": "narrator",
          "text": "一次 `cargo update` 把日志库从 0.4.20 升到 0.4.22，测试挂了，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先回退到 0.4.20，看 0.4.22 的 changelog，定位具体变更后再升",
              "next": "ch21-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先回退到 0.4.20，看 0.4.22 的 changelog，定位具体变更后再升",
              "why": "小版本也可能有行为变化。回退保证线上稳定，changelog 告诉你改了什么，定位后再升级才不会盲改。"
            },
            {
              "text": "直接改测试去迁就新版本",
              "next": "ch21-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接改测试去迁就新版本",
              "why": "你还没搞清楚测试为什么挂，就先把测试改绿，可能把真实的回归一起掩盖了。"
            },
            {
              "text": "把所有测试删掉，CI 就能过了",
              "next": "ch21-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把所有测试删掉，CI 就能过了",
              "why": "CI 变绿了，线上却可能继续踩同一个坑，问题只是没人再报告。"
            }
          ]
        },
        "ch21-008a": {
          "speaker": "narrator",
          "text": "你选了：先回退到 0.4.20，看 0.4.22 的 changelog，定位具体变更后再升。\n这一步稳住了。",
          "next": "ch21-010",
          "effects": {
            "time": 10
          }
        },
        "ch21-008b": {
          "speaker": "narrator",
          "text": "你选了：直接改测试去迁就新版本。\n当时看着挺合理，代价很快就来了。",
          "next": "ch21-010",
          "effects": {
            "time": 10
          }
        },
        "ch21-008c": {
          "speaker": "narrator",
          "text": "你选了：把所有测试删掉，CI 就能过了。\n当时看着挺合理，代价很快就来了。",
          "next": "ch21-010",
          "effects": {
            "time": 10
          }
        },
        "ch21-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch21-end",
          "effects": {
            "time": 10
          }
        },
        "ch21-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch22",
      "number": "22",
      "title": "测试污染",
      "tagline": "两个测试单独跑都绿，一起跑就红。你发现它们共用了同一个全局配置。",
      "goal": "让测试互相隔离，别让全局状态把测试变成玄学。",
      "status": "ready",
      "minutes": 110,
      "start": "ch22-001",
      "complete": {
        "title": "过关：测试污染",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch22-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "测试污染",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo test"
            ],
            [
              "ok",
              "test_a ... ok"
            ],
            [
              "err",
              "test_b ... FAILED"
            ]
          ]
        },
        "ch22-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "测试污染",
          "lines": [
            [
              "out",
              "static CONFIG: OnceLock<Config> = ..."
            ],
            [
              "dim",
              "（两个测试共用一个全局）"
            ]
          ]
        },
        "ch22-007": {
          "app": "log",
          "badge": "LOG",
          "title": "测试污染",
          "lines": [
            [
              "ok",
              "test_a ... ok"
            ],
            [
              "ok",
              "test_b ... ok"
            ],
            [
              "dim",
              "（各自独立的状态）"
            ]
          ]
        }
      },
      "nodes": {
        "ch22-001": {
          "speaker": "narrator",
          "text": "两个测试单独跑都绿，一起跑就红。你发现它们共用了同一个全局配置。\n问题就摆在眼前。",
          "next": "ch22-002",
          "effects": {
            "time": 10
          }
        },
        "ch22-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：让测试互相隔离，别让全局状态把测试变成玄学。",
          "next": "ch22-003",
          "effects": {
            "time": 10
          }
        },
        "ch22-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch22-004",
          "effects": {
            "time": 10
          }
        },
        "ch22-004": {
          "speaker": "narrator",
          "text": "测试之间互相污染，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "每个测试自己建临时状态或测试专用实例，不依赖共享全局变量",
              "next": "ch22-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：每个测试自己建临时状态或测试专用实例，不依赖共享全局变量",
              "why": "测试并行跑时顺序不确定，共享状态就会互相影响。每个测试自带独立状态，才能单独、并行、重复运行。"
            },
            {
              "text": "在测试里加 `--test-threads=1` 串行跑",
              "next": "ch22-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在测试里加 `--test-threads=1` 串行跑",
              "why": "串行能掩盖问题，但测试变慢，而且 CI 上换个顺序照样可能炸；根因还在。"
            },
            {
              "text": "把失败的测试标成 `#[ignore]`",
              "next": "ch22-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把失败的测试标成 `#[ignore]`",
              "why": "忽略测试等于删掉保障，这个 bug 以后还是会回来，而且再也没人拦它。"
            }
          ]
        },
        "ch22-005a": {
          "speaker": "narrator",
          "text": "你选了：每个测试自己建临时状态或测试专用实例，不依赖共享全局变量。\n这一步稳住了。",
          "next": "ch22-007",
          "effects": {
            "time": 10
          }
        },
        "ch22-005b": {
          "speaker": "narrator",
          "text": "你选了：在测试里加 `--test-threads=1` 串行跑。\n当时看着挺合理，代价很快就来了。",
          "next": "ch22-007",
          "effects": {
            "time": 10
          }
        },
        "ch22-005c": {
          "speaker": "narrator",
          "text": "你选了：把失败的测试标成 `#[ignore]`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch22-007",
          "effects": {
            "time": 10
          }
        },
        "ch22-007": {
          "speaker": "narrator",
          "text": "测试里要读写数据库，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "每个测试用独立的临时 schema 或事务回滚，结束后清理",
              "next": "ch22-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：每个测试用独立的临时 schema 或事务回滚，结束后清理",
              "why": "隔离的数据让测试可重复，也不会把开发库里的真实数据弄乱。"
            },
            {
              "text": "直接连开发库，测试完再手动删数据",
              "next": "ch22-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接连开发库，测试完再手动删数据",
              "why": "手动清理一定会忘，而且测试失败时脏数据留在库里，下一次测试被上一次影响。"
            },
            {
              "text": "用生产库的只读账号跑测试",
              "next": "ch22-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用生产库的只读账号跑测试",
              "why": "读写测试根本跑不起来；而且让测试连生产本身就是在赌命。"
            }
          ]
        },
        "ch22-008a": {
          "speaker": "narrator",
          "text": "你选了：每个测试用独立的临时 schema 或事务回滚，结束后清理。\n这一步稳住了。",
          "next": "ch22-010",
          "effects": {
            "time": 10
          }
        },
        "ch22-008b": {
          "speaker": "narrator",
          "text": "你选了：直接连开发库，测试完再手动删数据。\n当时看着挺合理，代价很快就来了。",
          "next": "ch22-010",
          "effects": {
            "time": 10
          }
        },
        "ch22-008c": {
          "speaker": "narrator",
          "text": "你选了：用生产库的只读账号跑测试。\n当时看着挺合理，代价很快就来了。",
          "next": "ch22-010",
          "effects": {
            "time": 10
          }
        },
        "ch22-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch22-end",
          "effects": {
            "time": 10
          }
        },
        "ch22-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch23",
      "number": "23",
      "title": "开发依赖",
      "tagline": "你在 `[dependencies]` 里加了 `fake`，只为写测试，结果生产镜像多了 12MB。",
      "goal": "分清 `[dependencies]` 与 `[dev-dependencies]`，别让测试工具进生产。",
      "status": "ready",
      "minutes": 110,
      "start": "ch23-001",
      "complete": {
        "title": "过关：开发依赖",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch23-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "开发依赖",
          "lines": [
            [
              "out",
              "[dependencies]"
            ],
            [
              "err",
              "fake = '2.9'"
            ],
            [
              "dim",
              "[dev-dependencies]"
            ]
          ]
        },
        "ch23-004": {
          "app": "cmd",
          "badge": "CMD",
          "title": "开发依赖",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo tree -e normal | findstr fake"
            ],
            [
              "dim",
              "（没有输出 = 生产依赖里没有它）"
            ]
          ]
        },
        "ch23-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "开发依赖",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo build --release"
            ],
            [
              "ok",
              "Finished release profile 9.1 MB"
            ],
            [
              "dim",
              "（之前是 21 MB）"
            ]
          ]
        }
      },
      "nodes": {
        "ch23-001": {
          "speaker": "narrator",
          "text": "你在 `[dependencies]` 里加了 `fake`，只为写测试，结果生产镜像多了 12MB。\n问题就摆在眼前。",
          "next": "ch23-002",
          "effects": {
            "time": 10
          }
        },
        "ch23-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：分清 `[dependencies]` 与 `[dev-dependencies]`，别让测试工具进生产。",
          "next": "ch23-003",
          "effects": {
            "time": 10
          }
        },
        "ch23-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch23-004",
          "effects": {
            "time": 10
          }
        },
        "ch23-004": {
          "speaker": "narrator",
          "text": "测试用的 mock 库被加进了 `[dependencies]`，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "挪到 `[dev-dependencies]`，只给测试和示例使用",
              "next": "ch23-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：挪到 `[dev-dependencies]`，只给测试和示例使用",
              "why": "`[dev-dependencies]` 不参与生产构建，既减体积又减少依赖树里的潜在风险。"
            },
            {
              "text": "留在 `[dependencies]`，反正体积还能接受",
              "next": "ch23-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：留在 `[dependencies]`，反正体积还能接受",
              "why": "今天 12MB，明天再加几个就 30MB；而且它会把自身的依赖一起拖进生产。"
            },
            {
              "text": "在 `Cargo.toml` 里加条件，按操作系统开关这个依赖",
              "next": "ch23-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：在 `Cargo.toml` 里加条件，按操作系统开关这个依赖",
              "why": "按平台开关和“只在测试用”是两件事，生产环境照样会带上它。"
            }
          ]
        },
        "ch23-005a": {
          "speaker": "narrator",
          "text": "你选了：挪到 `[dev-dependencies]`，只给测试和示例使用。\n这一步稳住了。",
          "next": "ch23-007",
          "effects": {
            "time": 10
          }
        },
        "ch23-005b": {
          "speaker": "narrator",
          "text": "你选了：留在 `[dependencies]`，反正体积还能接受。\n当时看着挺合理，代价很快就来了。",
          "next": "ch23-007",
          "effects": {
            "time": 10
          }
        },
        "ch23-005c": {
          "speaker": "narrator",
          "text": "你选了：在 `Cargo.toml` 里加条件，按操作系统开关这个依赖。\n当时看着挺合理，代价很快就来了。",
          "next": "ch23-007",
          "effects": {
            "time": 10
          }
        },
        "ch23-007": {
          "speaker": "narrator",
          "text": "CI 里怎么验证依赖没混进来，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "CI 里跑一次 `cargo tree -e normal`，检查生产依赖树里没有测试库",
              "next": "ch23-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：CI 里跑一次 `cargo tree -e normal`，检查生产依赖树里没有测试库",
              "why": "`-e normal` 只看普通依赖，一眼能看出有没有把测试工具带进生产。"
            },
            {
              "text": "人工 code review 时留意一下 `Cargo.toml`",
              "next": "ch23-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：人工 code review 时留意一下 `Cargo.toml`",
              "why": "几十个依赖混在一起，人眼根本看不过来，漏一次就进生产了。"
            },
            {
              "text": "构建完用 `du -sh` 看看二进制大小",
              "next": "ch23-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：构建完用 `du -sh` 看看二进制大小",
              "why": "体积变化只能提醒你“可能有问题”，不能告诉你具体是哪个依赖混了进来。"
            }
          ]
        },
        "ch23-008a": {
          "speaker": "narrator",
          "text": "你选了：CI 里跑一次 `cargo tree -e normal`，检查生产依赖树里没有测试库。\n这一步稳住了。",
          "next": "ch23-010",
          "effects": {
            "time": 10
          }
        },
        "ch23-008b": {
          "speaker": "narrator",
          "text": "你选了：人工 code review 时留意一下 `Cargo.toml`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch23-010",
          "effects": {
            "time": 10
          }
        },
        "ch23-008c": {
          "speaker": "narrator",
          "text": "你选了：构建完用 `du -sh` 看看二进制大小。\n当时看着挺合理，代价很快就来了。",
          "next": "ch23-010",
          "effects": {
            "time": 10
          }
        },
        "ch23-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch23-end",
          "effects": {
            "time": 10
          }
        },
        "ch23-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch24",
      "number": "24",
      "title": "发布配置",
      "tagline": "你在 `Cargo.toml` 里把 `lto`、`strip`、`panic = 'abort'` 全打开，结果 panic 时日志没了行号。",
      "goal": "权衡 release profile 的优化选项，别为了体积把排错能力也 strip 掉。",
      "status": "ready",
      "minutes": 110,
      "start": "ch24-001",
      "complete": {
        "title": "过关：发布配置",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch24-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "发布配置",
          "lines": [
            [
              "out",
              "[profile.release]"
            ],
            [
              "out",
              "lto = 'thin'"
            ],
            [
              "out",
              "debug = 1"
            ]
          ]
        },
        "ch24-004": {
          "app": "log",
          "badge": "LOG",
          "title": "发布配置",
          "lines": [
            [
              "err",
              "thread 'main' panicked at 0x7f3a..."
            ],
            [
              "dim",
              "（strip 之后只剩地址）"
            ]
          ]
        },
        "ch24-007": {
          "app": "log",
          "badge": "LOG",
          "title": "发布配置",
          "lines": [
            [
              "err",
              "thread 'main' panicked at src/handlers.rs:88:42"
            ],
            [
              "dim",
              "（保留符号后）"
            ]
          ]
        }
      },
      "nodes": {
        "ch24-001": {
          "speaker": "narrator",
          "text": "你在 `Cargo.toml` 里把 `lto`、`strip`、`panic = 'abort'` 全打开，结果 panic 时日志没了行号。\n问题就摆在眼前。",
          "next": "ch24-002",
          "effects": {
            "time": 10
          }
        },
        "ch24-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：权衡 release profile 的优化选项，别为了体积把排错能力也 strip 掉。",
          "next": "ch24-003",
          "effects": {
            "time": 10
          }
        },
        "ch24-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch24-004",
          "effects": {
            "time": 10
          }
        },
        "ch24-004": {
          "speaker": "narrator",
          "text": "release profile 怎么配，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先保留默认 `opt-level = 3` 和 debug 符号，只加 `lto = 'thin'`，上线稳定后再按需 strip",
              "next": "ch24-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先保留默认 `opt-level = 3` 和 debug 符号，只加 `lto = 'thin'`，上线稳定后再按需 strip",
              "why": "默认配置排错信息完整；`thin` LTO 能拿到大部分收益，又不会让编译时间爆炸。"
            },
            {
              "text": "一次性全开：`lto = 'fat'`、`strip = true`、`panic = 'abort'`",
              "next": "ch24-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：一次性全开：`lto = 'fat'`、`strip = true`、`panic = 'abort'`",
              "why": "`fat` LTO 编译慢，`strip` 去掉符号后线上 panic 只剩地址，`abort` 让 unwind 清理也失效。"
            },
            {
              "text": "把 `opt-level` 改成 `0`，保证行为可预测",
              "next": "ch24-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 `opt-level` 改成 `0`，保证行为可预测",
              "why": "debug 优化级别下性能掉一大截，而且某些未定义行为的暴露方式和 release 不同。"
            }
          ]
        },
        "ch24-005a": {
          "speaker": "narrator",
          "text": "你选了：先保留默认 `opt-level = 3` 和 debug 符号，只加 `lto = 'thin'`，上线稳定后再按需 strip。\n这一步稳住了。",
          "next": "ch24-007",
          "effects": {
            "time": 10
          }
        },
        "ch24-005b": {
          "speaker": "narrator",
          "text": "你选了：一次性全开：`lto = 'fat'`、`strip = true`、`panic = 'abort'`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch24-007",
          "effects": {
            "time": 10
          }
        },
        "ch24-005c": {
          "speaker": "narrator",
          "text": "你选了：把 `opt-level` 改成 `0`，保证行为可预测。\n当时看着挺合理，代价很快就来了。",
          "next": "ch24-007",
          "effects": {
            "time": 10
          }
        },
        "ch24-007": {
          "speaker": "narrator",
          "text": "线上 panic 只剩一串地址，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在 release 里保留 `debug = 1` 或单独上传带符号的二进制，用于解析堆栈",
              "next": "ch24-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：在 release 里保留 `debug = 1` 或单独上传带符号的二进制，用于解析堆栈",
              "why": "保留行号信息，panic 时能看到具体文件和行；符号文件不对外分发也不会增加线上包体积。"
            },
            {
              "text": "把 `strip = false` 直接发到生产，顺便当备份",
              "next": "ch24-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把 `strip = false` 直接发到生产，顺便当备份",
              "why": "带完整调试符号的二进制体积大，还暴露内部函数名和路径，没必要一起发出去。"
            },
            {
              "text": "让用户复现后截图报错地址，再手动查",
              "next": "ch24-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：让用户复现后截图报错地址，再手动查",
              "why": "用户不会配合，地址每次不同，排查全靠猜，线上问题拖成悬案。"
            }
          ]
        },
        "ch24-008a": {
          "speaker": "narrator",
          "text": "你选了：在 release 里保留 `debug = 1` 或单独上传带符号的二进制，用于解析堆栈。\n这一步稳住了。",
          "next": "ch24-010",
          "effects": {
            "time": 10
          }
        },
        "ch24-008b": {
          "speaker": "narrator",
          "text": "你选了：把 `strip = false` 直接发到生产，顺便当备份。\n当时看着挺合理，代价很快就来了。",
          "next": "ch24-010",
          "effects": {
            "time": 10
          }
        },
        "ch24-008c": {
          "speaker": "narrator",
          "text": "你选了：让用户复现后截图报错地址，再手动查。\n当时看着挺合理，代价很快就来了。",
          "next": "ch24-010",
          "effects": {
            "time": 10
          }
        },
        "ch24-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch24-end",
          "effects": {
            "time": 10
          }
        },
        "ch24-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch25",
      "number": "25",
      "title": "漏洞依赖",
      "tagline": "你在 GitHub 上看到一个 advisory：你依赖的某个解析库有内存漏洞，影响所有版本。",
      "goal": "用 `cargo audit` 发现已知漏洞依赖，并知道该怎么处理。",
      "status": "ready",
      "minutes": 110,
      "start": "ch25-001",
      "complete": {
        "title": "过关：漏洞依赖",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch25-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "漏洞依赖",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo audit"
            ],
            [
              "err",
              "RUSTSEC-2024-0001: memory corruption in parser"
            ],
            [
              "dim",
              "1 vulnerability found"
            ]
          ]
        },
        "ch25-004": {
          "app": "log",
          "badge": "LOG",
          "title": "漏洞依赖",
          "lines": [
            [
              "warn",
              "advisory: affects versions < 0.9.4"
            ],
            [
              "dim",
              "（当前锁定 0.9.1）"
            ]
          ]
        },
        "ch25-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "漏洞依赖",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo audit"
            ],
            [
              "ok",
              "0 vulnerabilities found"
            ]
          ]
        }
      },
      "nodes": {
        "ch25-001": {
          "speaker": "narrator",
          "text": "你在 GitHub 上看到一个 advisory：你依赖的某个解析库有内存漏洞，影响所有版本。\n问题就摆在眼前。",
          "next": "ch25-002",
          "effects": {
            "time": 10
          }
        },
        "ch25-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用 `cargo audit` 发现已知漏洞依赖，并知道该怎么处理。",
          "next": "ch25-003",
          "effects": {
            "time": 10
          }
        },
        "ch25-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch25-004",
          "effects": {
            "time": 10
          }
        },
        "ch25-004": {
          "speaker": "narrator",
          "text": "扫描依赖漏洞，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在 CI 里加 `cargo audit`，有漏洞就让构建失败",
              "next": "ch25-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：在 CI 里加 `cargo audit`，有漏洞就让构建失败",
              "why": "`cargo audit` 对照 RustSec 数据库检查 `Cargo.lock`，自动、可重复，不会靠人记。"
            },
            {
              "text": "每月手动打开一次 advisory 列表看看",
              "next": "ch25-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：每月手动打开一次 advisory 列表看看",
              "why": "手动检查一定会漏，而且新漏洞随时出现，等月底可能已经被人利用了。"
            },
            {
              "text": "只依赖 GitHub Dependabot 自动提 PR",
              "next": "ch25-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：只依赖 GitHub Dependabot 自动提 PR",
              "why": "Dependabot 提了 PR 不代表有人合并；没有人审核的自动 PR 会一直堆着。"
            }
          ]
        },
        "ch25-005a": {
          "speaker": "narrator",
          "text": "你选了：在 CI 里加 `cargo audit`，有漏洞就让构建失败。\n这一步稳住了。",
          "next": "ch25-007",
          "effects": {
            "time": 10
          }
        },
        "ch25-005b": {
          "speaker": "narrator",
          "text": "你选了：每月手动打开一次 advisory 列表看看。\n当时看着挺合理，代价很快就来了。",
          "next": "ch25-007",
          "effects": {
            "time": 10
          }
        },
        "ch25-005c": {
          "speaker": "narrator",
          "text": "你选了：只依赖 GitHub Dependabot 自动提 PR。\n当时看着挺合理，代价很快就来了。",
          "next": "ch25-007",
          "effects": {
            "time": 10
          }
        },
        "ch25-007": {
          "speaker": "narrator",
          "text": "`cargo audit` 报了一个漏洞，但暂时没有修复版本，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先确认漏洞是否影响你的用法，必要时临时 `deny` 或换库，并记录风险",
              "next": "ch25-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先确认漏洞是否影响你的用法，必要时临时 `deny` 或换库，并记录风险",
              "why": "先评估影响面再决定：不受影响的可以记录后放行，受影响的换库或打补丁，不能装看不见。"
            },
            {
              "text": "把 `cargo audit` 从 CI 里删掉，眼不见为净",
              "next": "ch25-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把 `cargo audit` 从 CI 里删掉，眼不见为净",
              "why": "删掉检查不会修好漏洞，只是让你以后再也收不到任何安全提醒。"
            },
            {
              "text": "在 `Cargo.toml` 里随便改一个版本号试试能不能骗过扫描",
              "next": "ch25-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：在 `Cargo.toml` 里随便改一个版本号试试能不能骗过扫描",
              "why": "扫描读的是 `Cargo.lock` 里实际解析的版本，改约束骗不过它，反而可能引入不兼容版本。"
            }
          ]
        },
        "ch25-008a": {
          "speaker": "narrator",
          "text": "你选了：先确认漏洞是否影响你的用法，必要时临时 `deny` 或换库，并记录风险。\n这一步稳住了。",
          "next": "ch25-010",
          "effects": {
            "time": 10
          }
        },
        "ch25-008b": {
          "speaker": "narrator",
          "text": "你选了：把 `cargo audit` 从 CI 里删掉，眼不见为净。\n当时看着挺合理，代价很快就来了。",
          "next": "ch25-010",
          "effects": {
            "time": 10
          }
        },
        "ch25-008c": {
          "speaker": "narrator",
          "text": "你选了：在 `Cargo.toml` 里随便改一个版本号试试能不能骗过扫描。\n当时看着挺合理，代价很快就来了。",
          "next": "ch25-010",
          "effects": {
            "time": 10
          }
        },
        "ch25-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch25-end",
          "effects": {
            "time": 10
          }
        },
        "ch25-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch26",
      "number": "26",
      "title": "二进制瘦身",
      "tagline": "部署包 40MB，网速慢的服务器每次都要传半天。有人建议你上 UPX。",
      "goal": "用安全的方式减小二进制体积，别拿启动速度和杀毒误报换大小。",
      "status": "ready",
      "minutes": 110,
      "start": "ch26-001",
      "complete": {
        "title": "过关：二进制瘦身",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch26-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "二进制瘦身",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>dir target/release/backend.exe"
            ],
            [
              "warn",
              "40,123,392 bytes"
            ],
            [
              "dim",
              "（部署包太大了）"
            ]
          ]
        },
        "ch26-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "二进制瘦身",
          "lines": [
            [
              "out",
              "[profile.release]"
            ],
            [
              "out",
              "strip = true"
            ],
            [
              "dim",
              "lto = 'thin'"
            ]
          ]
        },
        "ch26-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "二进制瘦身",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>dir target/release/backend.exe"
            ],
            [
              "ok",
              "9,802,240 bytes"
            ]
          ]
        }
      },
      "nodes": {
        "ch26-001": {
          "speaker": "narrator",
          "text": "部署包 40MB，网速慢的服务器每次都要传半天。有人建议你上 UPX。\n问题就摆在眼前。",
          "next": "ch26-002",
          "effects": {
            "time": 10
          }
        },
        "ch26-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用安全的方式减小二进制体积，别拿启动速度和杀毒误报换大小。",
          "next": "ch26-003",
          "effects": {
            "time": 10
          }
        },
        "ch26-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch26-004",
          "effects": {
            "time": 10
          }
        },
        "ch26-004": {
          "speaker": "narrator",
          "text": "想把二进制变小，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先关掉用不到的特性，再加 `strip = true`，最后考虑 `lto` 和 `opt-level = 's'`",
              "next": "ch26-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先关掉用不到的特性，再加 `strip = true`，最后考虑 `lto` 和 `opt-level = 's'`",
              "why": "先砍特性收益最大且无副作用；`strip` 去掉符号表能再小一截；`opt-level = 's'` 是最后的速度换体积。"
            },
            {
              "text": "直接上 UPX 压缩可执行文件",
              "next": "ch26-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接上 UPX 压缩可执行文件",
              "why": "UPX 压缩过的程序运行时要先解压，启动变慢，还常被杀毒软件当成恶意软件。"
            },
            {
              "text": "把 `panic = 'abort'` 和 `strip` 一起开，顺便删掉错误处理",
              "next": "ch26-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 `panic = 'abort'` 和 `strip` 一起开，顺便删掉错误处理",
              "why": "去掉错误处理并不会让程序更稳定，只会让 panic 时连原因都看不到。"
            }
          ]
        },
        "ch26-005a": {
          "speaker": "narrator",
          "text": "你选了：先关掉用不到的特性，再加 `strip = true`，最后考虑 `lto` 和 `opt-level = 's'`。\n这一步稳住了。",
          "next": "ch26-007",
          "effects": {
            "time": 10
          }
        },
        "ch26-005b": {
          "speaker": "narrator",
          "text": "你选了：直接上 UPX 压缩可执行文件。\n当时看着挺合理，代价很快就来了。",
          "next": "ch26-007",
          "effects": {
            "time": 10
          }
        },
        "ch26-005c": {
          "speaker": "narrator",
          "text": "你选了：把 `panic = 'abort'` 和 `strip` 一起开，顺便删掉错误处理。\n当时看着挺合理，代价很快就来了。",
          "next": "ch26-007",
          "effects": {
            "time": 10
          }
        },
        "ch26-007": {
          "speaker": "narrator",
          "text": "瘦身完成后，体积和启动怎么验证，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "记录优化前后的二进制大小和启动耗时，压测确认延迟没变差",
              "next": "ch26-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：记录优化前后的二进制大小和启动耗时，压测确认延迟没变差",
              "why": "体积变小不等于没问题，`opt-level = 's'` 可能拖慢热路径；用数据确认才算数。"
            },
            {
              "text": "只看文件大小，越小越好",
              "next": "ch26-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只看文件大小，越小越好",
              "why": "`opt-level = 'z'` 可能让文件最小但性能最差，线上延迟翻倍没人知道。"
            },
            {
              "text": "压缩后直接上线，用户没反馈就是没问题",
              "next": "ch26-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：压缩后直接上线，用户没反馈就是没问题",
              "why": "启动变慢和杀毒误报都要等用户遇到才会反馈，那时已经晚了。"
            }
          ]
        },
        "ch26-008a": {
          "speaker": "narrator",
          "text": "你选了：记录优化前后的二进制大小和启动耗时，压测确认延迟没变差。\n这一步稳住了。",
          "next": "ch26-010",
          "effects": {
            "time": 10
          }
        },
        "ch26-008b": {
          "speaker": "narrator",
          "text": "你选了：只看文件大小，越小越好。\n当时看着挺合理，代价很快就来了。",
          "next": "ch26-010",
          "effects": {
            "time": 10
          }
        },
        "ch26-008c": {
          "speaker": "narrator",
          "text": "你选了：压缩后直接上线，用户没反馈就是没问题。\n当时看着挺合理，代价很快就来了。",
          "next": "ch26-010",
          "effects": {
            "time": 10
          }
        },
        "ch26-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch26-end",
          "effects": {
            "time": 10
          }
        },
        "ch26-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch27",
      "number": "27",
      "title": "文档注释",
      "tagline": "新同事问你某个函数怎么用，你发现自己写的注释还是 `// TODO: figure this out`。",
      "goal": "写好文档注释并生成 `cargo doc`，让代码能自己解释自己。",
      "status": "ready",
      "minutes": 110,
      "start": "ch27-001",
      "complete": {
        "title": "过关：文档注释",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch27-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "文档注释",
          "lines": [
            [
              "out",
              "/// Finds a user by name."
            ],
            [
              "out",
              "/// Returns `None` when no row matches."
            ],
            [
              "dim",
              "pub async fn find_user(...)"
            ]
          ]
        },
        "ch27-004": {
          "app": "cmd",
          "badge": "CMD",
          "title": "文档注释",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo doc --no-deps"
            ],
            [
              "warn",
              "warning: unresolved link to `User`"
            ]
          ]
        },
        "ch27-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "文档注释",
          "lines": [
            [
              "out",
              "Docs.rs — backend"
            ],
            [
              "ok",
              "find_user: Finds a user by name."
            ]
          ]
        }
      },
      "nodes": {
        "ch27-001": {
          "speaker": "narrator",
          "text": "新同事问你某个函数怎么用，你发现自己写的注释还是 `// TODO: figure this out`。\n问题就摆在眼前。",
          "next": "ch27-002",
          "effects": {
            "time": 10
          }
        },
        "ch27-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：写好文档注释并生成 `cargo doc`，让代码能自己解释自己。",
          "next": "ch27-003",
          "effects": {
            "time": 10
          }
        },
        "ch27-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch27-004",
          "effects": {
            "time": 10
          }
        },
        "ch27-004": {
          "speaker": "narrator",
          "text": "函数的注释怎么写，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `///` 写文档注释，说明用途、参数、错误和示例，再跑 `cargo doc` 检查",
              "next": "ch27-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `///` 写文档注释，说明用途、参数、错误和示例，再跑 `cargo doc` 检查",
              "why": "`///` 会被 `cargo doc` 渲染成 HTML 文档，IDE 悬停也能看到；示例还能当 doctest 跑。"
            },
            {
              "text": "用 `//` 写普通注释，内容和代码逐行重复",
              "next": "ch27-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用 `//` 写普通注释，内容和代码逐行重复",
              "why": "普通注释不会进文档，而且逐行复述代码的注释在改代码后立刻过期，变成误导。"
            },
            {
              "text": "不写注释，靠命名清楚就行",
              "next": "ch27-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：不写注释，靠命名清楚就行",
              "why": "命名能说清“是什么”，说不清边界条件、错误含义和使用示例，接手的人还是要猜。"
            }
          ]
        },
        "ch27-005a": {
          "speaker": "narrator",
          "text": "你选了：用 `///` 写文档注释，说明用途、参数、错误和示例，再跑 `cargo doc` 检查。\n这一步稳住了。",
          "next": "ch27-007",
          "effects": {
            "time": 10
          }
        },
        "ch27-005b": {
          "speaker": "narrator",
          "text": "你选了：用 `//` 写普通注释，内容和代码逐行重复。\n当时看着挺合理，代价很快就来了。",
          "next": "ch27-007",
          "effects": {
            "time": 10
          }
        },
        "ch27-005c": {
          "speaker": "narrator",
          "text": "你选了：不写注释，靠命名清楚就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch27-007",
          "effects": {
            "time": 10
          }
        },
        "ch27-007": {
          "speaker": "narrator",
          "text": "`cargo doc` 生成时出现一堆 broken intra-doc link 警告，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "修好链接路径，并在 CI 里加 `RUSTDOCFLAGS='-D warnings' cargo doc --no-deps`",
              "next": "ch27-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：修好链接路径，并在 CI 里加 `RUSTDOCFLAGS='-D warnings' cargo doc --no-deps`",
              "why": "文档链接和代码一样会失效，把警告当错误才能保证文档长期可用。"
            },
            {
              "text": "在 `lib.rs` 顶部加 `#![allow(rustdoc::broken_intra_doc_links)]` 全部屏蔽",
              "next": "ch27-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在 `lib.rs` 顶部加 `#![allow(rustdoc::broken_intra_doc_links)]` 全部屏蔽",
              "why": "屏蔽警告后文档里会留下大量死链接，读者点进去全是 404。"
            },
            {
              "text": "只在本机生成一次，不放进 CI",
              "next": "ch27-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：只在本机生成一次，不放进 CI",
              "why": "下一次改代码链接就断了，没人知道，文档很快和代码脱节。"
            }
          ]
        },
        "ch27-008a": {
          "speaker": "narrator",
          "text": "你选了：修好链接路径，并在 CI 里加 `RUSTDOCFLAGS='-D warnings' cargo doc --no-deps`。\n这一步稳住了。",
          "next": "ch27-010",
          "effects": {
            "time": 10
          }
        },
        "ch27-008b": {
          "speaker": "narrator",
          "text": "你选了：在 `lib.rs` 顶部加 `#![allow(rustdoc::broken_intra_doc_links)]` 全部屏蔽。\n当时看着挺合理，代价很快就来了。",
          "next": "ch27-010",
          "effects": {
            "time": 10
          }
        },
        "ch27-008c": {
          "speaker": "narrator",
          "text": "你选了：只在本机生成一次，不放进 CI。\n当时看着挺合理，代价很快就来了。",
          "next": "ch27-010",
          "effects": {
            "time": 10
          }
        },
        "ch27-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch27-end",
          "effects": {
            "time": 10
          }
        },
        "ch27-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch28",
      "number": "28",
      "title": "版本号规则",
      "tagline": "你把一个字段从 API 里删掉，版本号从 1.4.2 升到 1.4.3，然后客户端全炸了。",
      "goal": "按 SemVer 正确升版本号，让依赖你的人知道什么时候会坏。",
      "status": "ready",
      "minutes": 110,
      "start": "ch28-001",
      "complete": {
        "title": "过关：版本号规则",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch28-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "版本号规则",
          "lines": [
            [
              "out",
              "version = '1.4.2'"
            ],
            [
              "err",
              "- id, name, nickname"
            ],
            [
              "dim",
              "（删掉了 nickname）"
            ]
          ]
        },
        "ch28-004": {
          "app": "browser",
          "badge": "WEB",
          "title": "版本号规则",
          "lines": [
            [
              "err",
              "TypeError: Cannot read properties of undefined (reading 'nickname')"
            ],
            [
              "dim",
              "（客户端崩了）"
            ]
          ]
        },
        "ch28-007": {
          "app": "log",
          "badge": "LOG",
          "title": "版本号规则",
          "lines": [
            [
              "out",
              "changelog: v2.0.0"
            ],
            [
              "warn",
              "BREAKING: removed nickname field"
            ]
          ]
        }
      },
      "nodes": {
        "ch28-001": {
          "speaker": "narrator",
          "text": "你把一个字段从 API 里删掉，版本号从 1.4.2 升到 1.4.3，然后客户端全炸了。\n问题就摆在眼前。",
          "next": "ch28-002",
          "effects": {
            "time": 10
          }
        },
        "ch28-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：按 SemVer 正确升版本号，让依赖你的人知道什么时候会坏。",
          "next": "ch28-003",
          "effects": {
            "time": 10
          }
        },
        "ch28-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch28-004",
          "effects": {
            "time": 10
          }
        },
        "ch28-004": {
          "speaker": "narrator",
          "text": "删掉了一个公开的响应字段，版本号怎么升，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "升主版本号 `2.0.0`，并在 changelog 和迁移说明里写清楚",
              "next": "ch28-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：升主版本号 `2.0.0`，并在 changelog 和迁移说明里写清楚",
              "why": "删除公开字段是破坏性变更，按 SemVer 必须升主版本，下游才会知道需要适配。"
            },
            {
              "text": "只升修订号 `1.4.3`，改动很小",
              "next": "ch28-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只升修订号 `1.4.3`，改动很小",
              "why": "修订号代表向后兼容的修复。下游按规则自动升级，结果解析失败。"
            },
            {
              "text": "升次版本号 `1.5.0`，算新功能",
              "next": "ch28-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：升次版本号 `1.5.0`，算新功能",
              "why": "次版本号只能加功能不能破坏已有字段，删字段仍然违反兼容承诺。"
            }
          ]
        },
        "ch28-005a": {
          "speaker": "narrator",
          "text": "你选了：升主版本号 `2.0.0`，并在 changelog 和迁移说明里写清楚。\n这一步稳住了。",
          "next": "ch28-007",
          "effects": {
            "time": 10
          }
        },
        "ch28-005b": {
          "speaker": "narrator",
          "text": "你选了：只升修订号 `1.4.3`，改动很小。\n当时看着挺合理，代价很快就来了。",
          "next": "ch28-007",
          "effects": {
            "time": 10
          }
        },
        "ch28-005c": {
          "speaker": "narrator",
          "text": "你选了：升次版本号 `1.5.0`，算新功能。\n当时看着挺合理，代价很快就来了。",
          "next": "ch28-007",
          "effects": {
            "time": 10
          }
        },
        "ch28-007": {
          "speaker": "narrator",
          "text": "需要加一个必填字段给现有接口，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "新字段给默认值或设为可选，先兼容老客户端，下个大版本再收紧",
              "next": "ch28-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：新字段给默认值或设为可选，先兼容老客户端，下个大版本再收紧",
              "why": "老客户端不知道这个字段，立刻变必填会让它们的请求全部失败。渐进式变更才安全。"
            },
            {
              "text": "直接设为必填，让客户端自己升级",
              "next": "ch28-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接设为必填，让客户端自己升级",
              "why": "你控制不了所有客户端，老版本会集体报错，线上立刻出现一片 422。"
            },
            {
              "text": "把字段名改成新名字，顺便统一风格",
              "next": "ch28-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把字段名改成新名字，顺便统一风格",
              "why": "改名字对客户端来说等于删除旧字段，属于破坏性变更。"
            }
          ]
        },
        "ch28-008a": {
          "speaker": "narrator",
          "text": "你选了：新字段给默认值或设为可选，先兼容老客户端，下个大版本再收紧。\n这一步稳住了。",
          "next": "ch28-010",
          "effects": {
            "time": 10
          }
        },
        "ch28-008b": {
          "speaker": "narrator",
          "text": "你选了：直接设为必填，让客户端自己升级。\n当时看着挺合理，代价很快就来了。",
          "next": "ch28-010",
          "effects": {
            "time": 10
          }
        },
        "ch28-008c": {
          "speaker": "narrator",
          "text": "你选了：把字段名改成新名字，顺便统一风格。\n当时看着挺合理，代价很快就来了。",
          "next": "ch28-010",
          "effects": {
            "time": 10
          }
        },
        "ch28-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch28-end",
          "effects": {
            "time": 10
          }
        },
        "ch28-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch29",
      "number": "29",
      "title": "合并冲突",
      "tagline": "你和同事同时改了 `handlers.rs` 的同一段，`git pull` 之后文件里全是 `<<<<<<<`。",
      "goal": "安全解决 Git 冲突，别把别人的代码一起删了。",
      "status": "ready",
      "minutes": 110,
      "start": "ch29-001",
      "complete": {
        "title": "过关：合并冲突",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch29-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "合并冲突",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>git pull origin main"
            ],
            [
              "err",
              "CONFLICT (content): Merge conflict in src/handlers.rs"
            ]
          ]
        },
        "ch29-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "合并冲突",
          "lines": [
            [
              "err",
              "<<<<<<< HEAD"
            ],
            [
              "warn",
              "async fn list_users() { ... }"
            ],
            [
              "dim",
              ">>>>>>> origin/main"
            ]
          ]
        },
        "ch29-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "合并冲突",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo test"
            ],
            [
              "ok",
              "test result: ok. 6 passed; 0 failed"
            ]
          ]
        }
      },
      "nodes": {
        "ch29-001": {
          "speaker": "narrator",
          "text": "你和同事同时改了 `handlers.rs` 的同一段，`git pull` 之后文件里全是 `<<<<<<<`。\n问题就摆在眼前。",
          "next": "ch29-002",
          "effects": {
            "time": 10
          }
        },
        "ch29-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：安全解决 Git 冲突，别把别人的代码一起删了。",
          "next": "ch29-003",
          "effects": {
            "time": 10
          }
        },
        "ch29-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch29-004",
          "effects": {
            "time": 10
          }
        },
        "ch29-004": {
          "speaker": "narrator",
          "text": "拉代码出现冲突，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先看两边改了什么，手动合并保留双方意图，编译测试通过后再提交",
              "next": "ch29-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先看两边改了什么，手动合并保留双方意图，编译测试通过后再提交",
              "why": "冲突标记里是两个人真实的改动，理解两边意图才能合对；编译和测试是提交前的最后一道保险。"
            },
            {
              "text": "直接 `git checkout --ours` 用自己的版本覆盖",
              "next": "ch29-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接 `git checkout --ours` 用自己的版本覆盖",
              "why": "这会悄悄丢掉同事的修改，对方第二天发现代码不见了，排查半天才找到你头上。"
            },
            {
              "text": "在冲突标记里随手删掉一段，能编译就行",
              "next": "ch29-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：在冲突标记里随手删掉一段，能编译就行",
              "why": "编译通过不代表逻辑正确，被删掉的分支可能正是对方要修的问题。"
            }
          ]
        },
        "ch29-005a": {
          "speaker": "narrator",
          "text": "你选了：先看两边改了什么，手动合并保留双方意图，编译测试通过后再提交。\n这一步稳住了。",
          "next": "ch29-007",
          "effects": {
            "time": 10
          }
        },
        "ch29-005b": {
          "speaker": "narrator",
          "text": "你选了：直接 `git checkout --ours` 用自己的版本覆盖。\n当时看着挺合理，代价很快就来了。",
          "next": "ch29-007",
          "effects": {
            "time": 10
          }
        },
        "ch29-005c": {
          "speaker": "narrator",
          "text": "你选了：在冲突标记里随手删掉一段，能编译就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch29-007",
          "effects": {
            "time": 10
          }
        },
        "ch29-007": {
          "speaker": "narrator",
          "text": "冲突解决完，准备提交，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "本地先 `cargo test` 和 `git diff` 复查，再提交并推送到自己的分支",
              "next": "ch29-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：本地先 `cargo test` 和 `git diff` 复查，再提交并推送到自己的分支",
              "why": "冲突合并本身就是一次改动，提交前跑测试能拦住合错的代码；推到自己的分支不影响别人。"
            },
            {
              "text": "直接 `git push --force` 推上主分支",
              "next": "ch29-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接 `git push --force` 推上主分支",
              "why": "强推会覆盖远端历史，别人基于旧提交的工作全部错位，是团队里最招恨的操作之一。"
            },
            {
              "text": "把冲突文件复制到桌面，删掉仓库里的重新 clone",
              "next": "ch29-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把冲突文件复制到桌面，删掉仓库里的重新 clone",
              "why": "重新 clone 只是把问题推迟，你桌面那份手改的文件里可能还带着冲突标记。"
            }
          ]
        },
        "ch29-008a": {
          "speaker": "narrator",
          "text": "你选了：本地先 `cargo test` 和 `git diff` 复查，再提交并推送到自己的分支。\n这一步稳住了。",
          "next": "ch29-010",
          "effects": {
            "time": 10
          }
        },
        "ch29-008b": {
          "speaker": "narrator",
          "text": "你选了：直接 `git push --force` 推上主分支。\n当时看着挺合理，代价很快就来了。",
          "next": "ch29-010",
          "effects": {
            "time": 10
          }
        },
        "ch29-008c": {
          "speaker": "narrator",
          "text": "你选了：把冲突文件复制到桌面，删掉仓库里的重新 clone。\n当时看着挺合理，代价很快就来了。",
          "next": "ch29-010",
          "effects": {
            "time": 10
          }
        },
        "ch29-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch29-end",
          "effects": {
            "time": 10
          }
        },
        "ch29-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch30",
      "number": "30",
      "title": "忽略规则",
      "tagline": "同事不小心把 `.env` 提交了上去，里面是生产数据库密码。",
      "goal": "配好 `.gitignore`，并知道密钥泄露之后该怎么补救。",
      "status": "ready",
      "minutes": 110,
      "start": "ch30-001",
      "complete": {
        "title": "过关：忽略规则",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch30-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "忽略规则",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>git status"
            ],
            [
              "err",
              "modified: .env"
            ],
            [
              "dim",
              "（不该出现在这里）"
            ]
          ]
        },
        "ch30-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "忽略规则",
          "lines": [
            [
              "out",
              ".env"
            ],
            [
              "err",
              "DATABASE_URL=postgres://admin:********"
            ],
            [
              "dim",
              "（被提交进仓库了）"
            ]
          ]
        },
        "ch30-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "忽略规则",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>git rm --cached .env"
            ],
            [
              "ok",
              "rm '.env'"
            ],
            [
              "dim",
              "（文件还在，只是不再跟踪）"
            ]
          ]
        }
      },
      "nodes": {
        "ch30-001": {
          "speaker": "narrator",
          "text": "同事不小心把 `.env` 提交了上去，里面是生产数据库密码。\n问题就摆在眼前。",
          "next": "ch30-002",
          "effects": {
            "time": 10
          }
        },
        "ch30-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：配好 `.gitignore`，并知道密钥泄露之后该怎么补救。",
          "next": "ch30-003",
          "effects": {
            "time": 10
          }
        },
        "ch30-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch30-004",
          "effects": {
            "time": 10
          }
        },
        "ch30-004": {
          "speaker": "narrator",
          "text": "`.env` 被提交进仓库了，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "立刻轮换密码，把 `.env` 加进 `.gitignore`，用 `git rm --cached .env` 移除跟踪，必要时清理历史",
              "next": "ch30-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：立刻轮换密码，把 `.env` 加进 `.gitignore`，用 `git rm --cached .env` 移除跟踪，必要时清理历史",
              "why": "密码一旦进了 Git 历史就永远在里面，删文件不等于删历史。先轮换密钥止损，再处理仓库。"
            },
            {
              "text": "删掉文件再提交一次就行",
              "next": "ch30-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：删掉文件再提交一次就行",
              "why": "历史里仍然能找到那一版 `.env`，`git log -p` 一看就是明文密码。"
            },
            {
              "text": "把 `.env` 改个名字，假装没发生",
              "next": "ch30-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 `.env` 改个名字，假装没发生",
              "why": "文件名变了，内容还在历史里；已经推送过的仓库可能早被人拉走了。"
            }
          ]
        },
        "ch30-005a": {
          "speaker": "narrator",
          "text": "你选了：立刻轮换密码，把 `.env` 加进 `.gitignore`，用 `git rm --cached .env` 移除跟踪，必要时清理历史。\n这一步稳住了。",
          "next": "ch30-007",
          "effects": {
            "time": 10
          }
        },
        "ch30-005b": {
          "speaker": "narrator",
          "text": "你选了：删掉文件再提交一次就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch30-007",
          "effects": {
            "time": 10
          }
        },
        "ch30-005c": {
          "speaker": "narrator",
          "text": "你选了：把 `.env` 改个名字，假装没发生。\n当时看着挺合理，代价很快就来了。",
          "next": "ch30-007",
          "effects": {
            "time": 10
          }
        },
        "ch30-007": {
          "speaker": "narrator",
          "text": "`.gitignore` 怎么补，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "忽略 `.env`、`target/`、日志和本地数据库文件，并提交一份 `.env.example` 做模板",
              "next": "ch30-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：忽略 `.env`、`target/`、日志和本地数据库文件，并提交一份 `.env.example` 做模板",
              "why": "只忽略真正不该进仓库的文件，同时留模板告诉别人需要哪些变量名，新人照着填即可。"
            },
            {
              "text": "把 `.gitignore` 里所有东西都删了，干脆全提交",
              "next": "ch30-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把 `.gitignore` 里所有东西都删了，干脆全提交",
              "why": "`target/` 动辄几百 MB，`git push` 直接超限，历史还会被垃圾文件撑爆。"
            },
            {
              "text": "把 `.env.example` 也填上真实密码方便同事",
              "next": "ch30-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 `.env.example` 也填上真实密码方便同事",
              "why": "模板文件会被所有能看仓库的人看到，等于把密码贴在门口。"
            }
          ]
        },
        "ch30-008a": {
          "speaker": "narrator",
          "text": "你选了：忽略 `.env`、`target/`、日志和本地数据库文件，并提交一份 `.env.example` 做模板。\n这一步稳住了。",
          "next": "ch30-010",
          "effects": {
            "time": 10
          }
        },
        "ch30-008b": {
          "speaker": "narrator",
          "text": "你选了：把 `.gitignore` 里所有东西都删了，干脆全提交。\n当时看着挺合理，代价很快就来了。",
          "next": "ch30-010",
          "effects": {
            "time": 10
          }
        },
        "ch30-008c": {
          "speaker": "narrator",
          "text": "你选了：把 `.env.example` 也填上真实密码方便同事。\n当时看着挺合理，代价很快就来了。",
          "next": "ch30-010",
          "effects": {
            "time": 10
          }
        },
        "ch30-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch30-end",
          "effects": {
            "time": 10
          }
        },
        "ch30-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch31",
      "number": "31",
      "title": "别乱 unwrap",
      "tagline": "凌晨三点服务挂了，日志里只有一行 `called Result::unwrap() on an Err value`。",
      "goal": "生产代码里正确处理 `Result`，别让 `unwrap()` 变成定时炸弹。",
      "status": "ready",
      "minutes": 110,
      "start": "ch31-001",
      "complete": {
        "title": "过关：别乱 unwrap",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch31-001": {
          "app": "log",
          "badge": "LOG",
          "title": "别乱 unwrap",
          "lines": [
            [
              "err",
              "thread 'tokio-runtime-worker' panicked at src/handlers.rs:88:42"
            ],
            [
              "dim",
              "（凌晨 03:12 的日志）"
            ]
          ]
        },
        "ch31-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "别乱 unwrap",
          "lines": [
            [
              "err",
              "let user = row.unwrap();"
            ],
            [
              "dim",
              "（错误直接炸掉进程）"
            ]
          ]
        },
        "ch31-007": {
          "app": "vscode",
          "badge": "CODE",
          "title": "别乱 unwrap",
          "lines": [
            [
              "ok",
              "let user = row.ok_or(AppError::NotFound)?;"
            ],
            [
              "dim",
              "（交给调用方处理）"
            ]
          ]
        }
      },
      "nodes": {
        "ch31-001": {
          "speaker": "narrator",
          "text": "凌晨三点服务挂了，日志里只有一行 `called Result::unwrap() on an Err value`。\n问题就摆在眼前。",
          "next": "ch31-002",
          "effects": {
            "time": 10
          }
        },
        "ch31-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：生产代码里正确处理 `Result`，别让 `unwrap()` 变成定时炸弹。",
          "next": "ch31-003",
          "effects": {
            "time": 10
          }
        },
        "ch31-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch31-004",
          "effects": {
            "time": 10
          }
        },
        "ch31-004": {
          "speaker": "narrator",
          "text": "handler 里大量使用 `unwrap()`，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "返回 `Result<_, AppError>`，用 `?` 传播错误，在统一错误处理里转成 HTTP 响应",
              "next": "ch31-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：返回 `Result<_, AppError>`，用 `?` 传播错误，在统一错误处理里转成 HTTP 响应",
              "why": "`?` 把错误交给调用方处理，不会让整个进程崩溃；集中处理还能保证响应格式一致。"
            },
            {
              "text": "把 `unwrap()` 换成 `expect('failed')`，出错时信息更清楚",
              "next": "ch31-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把 `unwrap()` 换成 `expect('failed')`，出错时信息更清楚",
              "why": "`expect` 只是换了个 panic 文案，进程照样崩溃，用户照样收不到响应。"
            },
            {
              "text": "把整个服务包进 `catch_unwind`，panic 就重启",
              "next": "ch31-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把整个服务包进 `catch_unwind`，panic 就重启",
              "why": "panic 可能发生在已经改动一半的状态上，重启只是掩盖，还可能造成重复写入。"
            }
          ]
        },
        "ch31-005a": {
          "speaker": "narrator",
          "text": "你选了：返回 `Result<_, AppError>`，用 `?` 传播错误，在统一错误处理里转成 HTTP 响应。\n这一步稳住了。",
          "next": "ch31-007",
          "effects": {
            "time": 10
          }
        },
        "ch31-005b": {
          "speaker": "narrator",
          "text": "你选了：把 `unwrap()` 换成 `expect('failed')`，出错时信息更清楚。\n当时看着挺合理，代价很快就来了。",
          "next": "ch31-007",
          "effects": {
            "time": 10
          }
        },
        "ch31-005c": {
          "speaker": "narrator",
          "text": "你选了：把整个服务包进 `catch_unwind`，panic 就重启。\n当时看着挺合理，代价很快就来了。",
          "next": "ch31-007",
          "effects": {
            "time": 10
          }
        },
        "ch31-007": {
          "speaker": "narrator",
          "text": "有些 `unwrap()` 你确认“不可能失败”，比如常量正则，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `OnceLock` 在启动时编译一次，失败就 panic 在启动阶段，并写注释说明为什么安全",
              "next": "ch31-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `OnceLock` 在启动时编译一次，失败就 panic 在启动阶段，并写注释说明为什么安全",
              "why": "启动时失败比请求中途失败好排查得多；注释说明原因，评审的人也知道这是有意的。"
            },
            {
              "text": "留在 handler 里，反正每次都能过",
              "next": "ch31-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：留在 handler 里，反正每次都能过",
              "why": "“不可能失败”的假设一旦被一次输入变化打破，就是线上 panic。"
            },
            {
              "text": "把 `unwrap()` 改成 `.unwrap_or_default()`，永不 panic",
              "next": "ch31-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 `unwrap()` 改成 `.unwrap_or_default()`，永不 panic",
              "why": "失败时悄悄返回默认值，问题被藏起来，数据会悄悄变成空的或错的。"
            }
          ]
        },
        "ch31-008a": {
          "speaker": "narrator",
          "text": "你选了：用 `OnceLock` 在启动时编译一次，失败就 panic 在启动阶段，并写注释说明为什么安全。\n这一步稳住了。",
          "next": "ch31-010",
          "effects": {
            "time": 10
          }
        },
        "ch31-008b": {
          "speaker": "narrator",
          "text": "你选了：留在 handler 里，反正每次都能过。\n当时看着挺合理，代价很快就来了。",
          "next": "ch31-010",
          "effects": {
            "time": 10
          }
        },
        "ch31-008c": {
          "speaker": "narrator",
          "text": "你选了：把 `unwrap()` 改成 `.unwrap_or_default()`，永不 panic。\n当时看着挺合理，代价很快就来了。",
          "next": "ch31-010",
          "effects": {
            "time": 10
          }
        },
        "ch31-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch31-end",
          "effects": {
            "time": 10
          }
        },
        "ch31-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch32",
      "number": "32",
      "title": "错误类型",
      "tagline": "你在库代码里到处返回 `anyhow::Error`，调用方想区分“没找到”和“数据库挂了”却无从下手。",
      "goal": "分清 `anyhow` 和 `thiserror` 的使用场景，让错误既能传播也能被识别。",
      "status": "ready",
      "minutes": 110,
      "start": "ch32-001",
      "complete": {
        "title": "过关：错误类型",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch32-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "错误类型",
          "lines": [
            [
              "out",
              "#[derive(Debug, thiserror::Error)]"
            ],
            [
              "out",
              "pub enum AppError {"
            ],
            [
              "dim",
              "    #[error('user not found')] NotFound,"
            ]
          ]
        },
        "ch32-004": {
          "app": "log",
          "badge": "LOG",
          "title": "错误类型",
          "lines": [
            [
              "err",
              "ERROR internal error"
            ],
            [
              "dim",
              "（原始错误被吞了）"
            ]
          ]
        },
        "ch32-007": {
          "app": "log",
          "badge": "LOG",
          "title": "错误类型",
          "lines": [
            [
              "err",
              "ERROR failed to query user: connection refused"
            ],
            [
              "dim",
              "（上下文 + 根因都在）"
            ]
          ]
        }
      },
      "nodes": {
        "ch32-001": {
          "speaker": "narrator",
          "text": "你在库代码里到处返回 `anyhow::Error`，调用方想区分“没找到”和“数据库挂了”却无从下手。\n问题就摆在眼前。",
          "next": "ch32-002",
          "effects": {
            "time": 10
          }
        },
        "ch32-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：分清 `anyhow` 和 `thiserror` 的使用场景，让错误既能传播也能被识别。",
          "next": "ch32-003",
          "effects": {
            "time": 10
          }
        },
        "ch32-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch32-004",
          "effects": {
            "time": 10
          }
        },
        "ch32-004": {
          "speaker": "narrator",
          "text": "错误类型怎么设计，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "领域层用 `thiserror` 定义具体的 `AppError` 枚举，应用层和 main 用 `anyhow` 加 `context`",
              "next": "ch32-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：领域层用 `thiserror` 定义具体的 `AppError` 枚举，应用层和 main 用 `anyhow` 加 `context`",
              "why": "`thiserror` 适合需要被匹配、转成 HTTP 状态码的错误；`anyhow` 适合顶层快速传播并补充上下文。"
            },
            {
              "text": "全部用 `anyhow::Error`，省事",
              "next": "ch32-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：全部用 `anyhow::Error`，省事",
              "why": "调用方只能拿到一个字符串，没法区分错误类型，也没法给不同错误返回不同状态码。"
            },
            {
              "text": "全部手写 `impl std::error::Error`，不用任何库",
              "next": "ch32-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：全部手写 `impl std::error::Error`，不用任何库",
              "why": "几十个错误类型手写 `Display` 和 `From`，样板代码又长又容易漏。"
            }
          ]
        },
        "ch32-005a": {
          "speaker": "narrator",
          "text": "你选了：领域层用 `thiserror` 定义具体的 `AppError` 枚举，应用层和 main 用 `anyhow` 加 `context`。\n这一步稳住了。",
          "next": "ch32-007",
          "effects": {
            "time": 10
          }
        },
        "ch32-005b": {
          "speaker": "narrator",
          "text": "你选了：全部用 `anyhow::Error`，省事。\n当时看着挺合理，代价很快就来了。",
          "next": "ch32-007",
          "effects": {
            "time": 10
          }
        },
        "ch32-005c": {
          "speaker": "narrator",
          "text": "你选了：全部手写 `impl std::error::Error`，不用任何库。\n当时看着挺合理，代价很快就来了。",
          "next": "ch32-007",
          "effects": {
            "time": 10
          }
        },
        "ch32-007": {
          "speaker": "narrator",
          "text": "`?` 把一个 `sqlx::Error` 直接转成了 `AppError`，日志里看不出是哪个操作失败，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在 `?` 前加 `.context('查询用户失败')`，记录上下文又保留原始错误链",
              "next": "ch32-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：在 `?` 前加 `.context('查询用户失败')`，记录上下文又保留原始错误链",
              "why": "`context` 给错误加一层说明，排查时能知道是哪一步；错误链仍然保留根因。"
            },
            {
              "text": "用 `.map_err(|_| AppError::Internal)` 把原始错误吞掉",
              "next": "ch32-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用 `.map_err(|_| AppError::Internal)` 把原始错误吞掉",
              "why": "原始数据库错误没了，日志里只剩“内部错误”，根本不知道哪里出错。"
            },
            {
              "text": "用 `unwrap()` 让程序直接炸，报错信息最详细",
              "next": "ch32-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 `unwrap()` 让程序直接炸，报错信息最详细",
              "why": "报错详细，但代价是线上进程直接挂掉，所有请求一起失败。"
            }
          ]
        },
        "ch32-008a": {
          "speaker": "narrator",
          "text": "你选了：在 `?` 前加 `.context('查询用户失败')`，记录上下文又保留原始错误链。\n这一步稳住了。",
          "next": "ch32-010",
          "effects": {
            "time": 10
          }
        },
        "ch32-008b": {
          "speaker": "narrator",
          "text": "你选了：用 `.map_err(|_| AppError::Internal)` 把原始错误吞掉。\n当时看着挺合理，代价很快就来了。",
          "next": "ch32-010",
          "effects": {
            "time": 10
          }
        },
        "ch32-008c": {
          "speaker": "narrator",
          "text": "你选了：用 `unwrap()` 让程序直接炸，报错信息最详细。\n当时看着挺合理，代价很快就来了。",
          "next": "ch32-010",
          "effects": {
            "time": 10
          }
        },
        "ch32-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch32-end",
          "effects": {
            "time": 10
          }
        },
        "ch32-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch33",
      "number": "33",
      "title": "问号丢上下文",
      "tagline": "接口突然开始报 `500`，日志里只剩一句 `error: invalid digit found in string`，完全不知道是哪个字段。",
      "goal": "别让 `?` 的自动转换把上下文吞掉，学会给错误加语义。",
      "status": "ready",
      "minutes": 110,
      "start": "ch33-001",
      "complete": {
        "title": "过关：问号丢上下文",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch33-001": {
          "app": "log",
          "badge": "LOG",
          "title": "问号丢上下文",
          "lines": [
            [
              "err",
              "ERROR invalid digit found in string"
            ],
            [
              "dim",
              "（不知道是哪个字段）"
            ]
          ]
        },
        "ch33-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "问号丢上下文",
          "lines": [
            [
              "out",
              "let age = raw.parse::<u32>()"
            ],
            [
              "out",
              "    .map_err(|e| AppError::BadField { field: 'age', source: e })?;"
            ]
          ]
        },
        "ch33-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "问号丢上下文",
          "lines": [
            [
              "warn",
              "400 Bad Request"
            ],
            [
              "out",
              "{\"error\":\"invalid field: age\"}"
            ]
          ]
        }
      },
      "nodes": {
        "ch33-001": {
          "speaker": "narrator",
          "text": "接口突然开始报 `500`，日志里只剩一句 `error: invalid digit found in string`，完全不知道是哪个字段。\n问题就摆在眼前。",
          "next": "ch33-002",
          "effects": {
            "time": 10
          }
        },
        "ch33-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：别让 `?` 的自动转换把上下文吞掉，学会给错误加语义。",
          "next": "ch33-003",
          "effects": {
            "time": 10
          }
        },
        "ch33-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch33-004",
          "effects": {
            "time": 10
          }
        },
        "ch33-004": {
          "speaker": "narrator",
          "text": "解析请求参数时 `?` 丢失了字段信息，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "为参数解析定义带字段名的错误，用 `.map_err` 补上字段信息",
              "next": "ch33-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：为参数解析定义带字段名的错误，用 `.map_err` 补上字段信息",
              "why": "错误信息里带上字段名，排查时一眼知道是哪个输入有问题，客户端也能得到准确的 400。"
            },
            {
              "text": "把整个请求体 `Debug` 打印出来",
              "next": "ch33-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把整个请求体 `Debug` 打印出来",
              "why": "请求体可能包含密码、令牌等敏感数据，打印出来直接写进日志。"
            },
            {
              "text": "所有解析错误统一返回 `500`",
              "next": "ch33-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：所有解析错误统一返回 `500`",
              "why": "客户端输错参数是 400 的错，不是服务器故障；返回 500 还会触发告警，误导排查。"
            }
          ]
        },
        "ch33-005a": {
          "speaker": "narrator",
          "text": "你选了：为参数解析定义带字段名的错误，用 `.map_err` 补上字段信息。\n这一步稳住了。",
          "next": "ch33-007",
          "effects": {
            "time": 10
          }
        },
        "ch33-005b": {
          "speaker": "narrator",
          "text": "你选了：把整个请求体 `Debug` 打印出来。\n当时看着挺合理，代价很快就来了。",
          "next": "ch33-007",
          "effects": {
            "time": 10
          }
        },
        "ch33-005c": {
          "speaker": "narrator",
          "text": "你选了：所有解析错误统一返回 `500`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch33-007",
          "effects": {
            "time": 10
          }
        },
        "ch33-007": {
          "speaker": "narrator",
          "text": "一个 `Option` 转 `Result` 时你总用 `ok_or` 加一句笼统文案，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "写清楚“什么情况下会没有”，比如 `ok_or(AppError::UserNotFound(id))`",
              "next": "ch33-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：写清楚“什么情况下会没有”，比如 `ok_or(AppError::UserNotFound(id))`",
              "why": "错误要回答“发生了什么”，而不只是“失败了”；带上 id 还能在日志里直接定位。"
            },
            {
              "text": "统一用 `ok_or(AppError::Internal)`",
              "next": "ch33-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：统一用 `ok_or(AppError::Internal)`",
              "why": "所有情况长得一样，日志里分不清是数据缺失还是逻辑 bug。"
            },
            {
              "text": "用 `unwrap()` 图方便",
              "next": "ch33-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 `unwrap()` 图方便",
              "why": "输入异常时直接 panic，服务挂掉，用户什么也收不到。"
            }
          ]
        },
        "ch33-008a": {
          "speaker": "narrator",
          "text": "你选了：写清楚“什么情况下会没有”，比如 `ok_or(AppError::UserNotFound(id))`。\n这一步稳住了。",
          "next": "ch33-010",
          "effects": {
            "time": 10
          }
        },
        "ch33-008b": {
          "speaker": "narrator",
          "text": "你选了：统一用 `ok_or(AppError::Internal)`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch33-010",
          "effects": {
            "time": 10
          }
        },
        "ch33-008c": {
          "speaker": "narrator",
          "text": "你选了：用 `unwrap()` 图方便。\n当时看着挺合理，代价很快就来了。",
          "next": "ch33-010",
          "effects": {
            "time": 10
          }
        },
        "ch33-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch33-end",
          "effects": {
            "time": 10
          }
        },
        "ch33-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch34",
      "number": "34",
      "title": "字符串参数",
      "tagline": "同事给你写的工具函数传了 `&String`，调用时被迫到处 `clone()`，代码越写越别扭。",
      "goal": "参数优先用 `&str`，该要所有权时再用 `String`。",
      "status": "ready",
      "minutes": 110,
      "start": "ch34-001",
      "complete": {
        "title": "过关：字符串参数",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch34-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "字符串参数",
          "lines": [
            [
              "out",
              "fn greet(name: &str) -> String {"
            ],
            [
              "ok",
              "    format!('Hello, {name}!')"
            ],
            [
              "dim",
              "}"
            ]
          ]
        },
        "ch34-004": {
          "app": "cmd",
          "badge": "CMD",
          "title": "字符串参数",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo check"
            ],
            [
              "err",
              "error[E0308]: mismatched types expected `&String`, found `&str`"
            ]
          ]
        },
        "ch34-007": {
          "app": "log",
          "badge": "LOG",
          "title": "字符串参数",
          "lines": [
            [
              "ok",
              "greet('Rust') -> Hello, Rust!"
            ],
            [
              "dim",
              "（不用 clone 了）"
            ]
          ]
        }
      },
      "nodes": {
        "ch34-001": {
          "speaker": "narrator",
          "text": "同事给你写的工具函数传了 `&String`，调用时被迫到处 `clone()`，代码越写越别扭。\n问题就摆在眼前。",
          "next": "ch34-002",
          "effects": {
            "time": 10
          }
        },
        "ch34-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：参数优先用 `&str`，该要所有权时再用 `String`。",
          "next": "ch34-003",
          "effects": {
            "time": 10
          }
        },
        "ch34-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch34-004",
          "effects": {
            "time": 10
          }
        },
        "ch34-004": {
          "speaker": "narrator",
          "text": "函数参数该用什么类型，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "只读参数用 `&str`，需要保存或转移所有权时才用 `String`",
              "next": "ch34-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：只读参数用 `&str`，需要保存或转移所有权时才用 `String`",
              "why": "`&str` 能接受 `String`、`&String` 和字面量，调用方不用为了类型匹配而 clone。"
            },
            {
              "text": "参数统一用 `String`，省得写生命周期",
              "next": "ch34-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：参数统一用 `String`，省得写生命周期",
              "why": "调用方每次都得把字符串交出来或 clone 一份，性能白白浪费，API 也变得难用。"
            },
            {
              "text": "参数统一用 `&String`，反正都是字符串",
              "next": "ch34-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：参数统一用 `&String`，反正都是字符串",
              "why": "`&String` 不能直接接字面量，调用方还得写 `&String::from(...)`，比 `&str` 更受限。"
            }
          ]
        },
        "ch34-005a": {
          "speaker": "narrator",
          "text": "你选了：只读参数用 `&str`，需要保存或转移所有权时才用 `String`。\n这一步稳住了。",
          "next": "ch34-007",
          "effects": {
            "time": 10
          }
        },
        "ch34-005b": {
          "speaker": "narrator",
          "text": "你选了：参数统一用 `String`，省得写生命周期。\n当时看着挺合理，代价很快就来了。",
          "next": "ch34-007",
          "effects": {
            "time": 10
          }
        },
        "ch34-005c": {
          "speaker": "narrator",
          "text": "你选了：参数统一用 `&String`，反正都是字符串。\n当时看着挺合理，代价很快就来了。",
          "next": "ch34-007",
          "effects": {
            "time": 10
          }
        },
        "ch34-007": {
          "speaker": "narrator",
          "text": "结构体里该存 `&str` 还是 `String`，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "大多数情况存 `String`，除非生命周期关系简单且明确要借用",
              "next": "ch34-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：大多数情况存 `String`，除非生命周期关系简单且明确要借用",
              "why": "存 `String` 让结构体自己拥有数据，可以自由返回、跨线程传递，不会把生命周期传染给整个调用链。"
            },
            {
              "text": "全部存 `&'a str`，追求零拷贝",
              "next": "ch34-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：全部存 `&'a str`，追求零拷贝",
              "why": "生命周期参数会传染给所有使用这个结构体的函数，稍一改动就编译不过。"
            },
            {
              "text": "全部存 `&'static str`，反正名字不会变",
              "next": "ch34-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：全部存 `&'static str`，反正名字不会变",
              "why": "运行时从数据库或请求里读到的字符串不可能是 `'static`，根本用不了。"
            }
          ]
        },
        "ch34-008a": {
          "speaker": "narrator",
          "text": "你选了：大多数情况存 `String`，除非生命周期关系简单且明确要借用。\n这一步稳住了。",
          "next": "ch34-010",
          "effects": {
            "time": 10
          }
        },
        "ch34-008b": {
          "speaker": "narrator",
          "text": "你选了：全部存 `&'a str`，追求零拷贝。\n当时看着挺合理，代价很快就来了。",
          "next": "ch34-010",
          "effects": {
            "time": 10
          }
        },
        "ch34-008c": {
          "speaker": "narrator",
          "text": "你选了：全部存 `&'static str`，反正名字不会变。\n当时看着挺合理，代价很快就来了。",
          "next": "ch34-010",
          "effects": {
            "time": 10
          }
        },
        "ch34-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch34-end",
          "effects": {
            "time": 10
          }
        },
        "ch34-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch35",
      "number": "35",
      "title": "迭代器与循环",
      "tagline": "你为了“性能”把手写索引循环改成 `for`，结果索引越界 panic 了；又有人说迭代器更慢。",
      "goal": "正确选择迭代器和手写循环，别用错索引也别担心不存在的性能损失。",
      "status": "ready",
      "minutes": 110,
      "start": "ch35-001",
      "complete": {
        "title": "过关：迭代器与循环",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch35-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "迭代器与循环",
          "lines": [
            [
              "out",
              "let names: Vec<_> = users.iter()"
            ],
            [
              "out",
              "    .filter(|u| u.active)"
            ],
            [
              "ok",
              "    .map(|u| u.name.as_str()).collect();"
            ]
          ]
        },
        "ch35-004": {
          "app": "log",
          "badge": "LOG",
          "title": "迭代器与循环",
          "lines": [
            [
              "err",
              "thread 'main' panicked: index out of bounds: the len is 3 but the index is 3"
            ],
            [
              "dim",
              "（手写索引循环）"
            ]
          ]
        },
        "ch35-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "迭代器与循环",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo run --release"
            ],
            [
              "ok",
              "processed 10000 rows in 12ms"
            ]
          ]
        }
      },
      "nodes": {
        "ch35-001": {
          "speaker": "narrator",
          "text": "你为了“性能”把手写索引循环改成 `for`，结果索引越界 panic 了；又有人说迭代器更慢。\n问题就摆在眼前。",
          "next": "ch35-002",
          "effects": {
            "time": 10
          }
        },
        "ch35-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确选择迭代器和手写循环，别用错索引也别担心不存在的性能损失。",
          "next": "ch35-003",
          "effects": {
            "time": 10
          }
        },
        "ch35-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch35-004",
          "effects": {
            "time": 10
          }
        },
        "ch35-004": {
          "speaker": "narrator",
          "text": "遍历集合，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "优先用迭代器（`iter` / `map` / `filter`），需要索引或提前退出时再用 `for (i, x) in xs.iter().enumerate()`",
              "next": "ch35-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：优先用迭代器（`iter` / `map` / `filter`），需要索引或提前退出时再用 `for (i, x) in xs.iter().enumerate()`",
              "why": "迭代器不会越界，链式操作可读性好，优化后和手写循环一样快；需要索引时 `enumerate` 就够了。"
            },
            {
              "text": "手写 `for i in 0..xs.len()` 并用 `xs[i]` 访问",
              "next": "ch35-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：手写 `for i in 0..xs.len()` 并用 `xs[i]` 访问",
              "why": "索引访问要做边界检查，也更容易写错下标；一旦逻辑改动用错变量就直接 panic。"
            },
            {
              "text": "为了性能全部改成 `while` 循环和 `unsafe` 指针",
              "next": "ch35-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：为了性能全部改成 `while` 循环和 `unsafe` 指针",
              "why": "迭代器编译后通常和手写循环一样快，上 `unsafe` 只是给自己增加内存安全风险。"
            }
          ]
        },
        "ch35-005a": {
          "speaker": "narrator",
          "text": "你选了：优先用迭代器（`iter` / `map` / `filter`），需要索引或提前退出时再用 `for (i, x) in xs.iter().enumerate()`。\n这一步稳住了。",
          "next": "ch35-007",
          "effects": {
            "time": 10
          }
        },
        "ch35-005b": {
          "speaker": "narrator",
          "text": "你选了：手写 `for i in 0..xs.len()` 并用 `xs[i]` 访问。\n当时看着挺合理，代价很快就来了。",
          "next": "ch35-007",
          "effects": {
            "time": 10
          }
        },
        "ch35-005c": {
          "speaker": "narrator",
          "text": "你选了：为了性能全部改成 `while` 循环和 `unsafe` 指针。\n当时看着挺合理，代价很快就来了。",
          "next": "ch35-007",
          "effects": {
            "time": 10
          }
        },
        "ch35-007": {
          "speaker": "narrator",
          "text": "循环里要收集处理结果，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `.map(...).collect::<Result<Vec<_>, _>>()` 一次收集，错误自动短路",
              "next": "ch35-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `.map(...).collect::<Result<Vec<_>, _>>()` 一次收集，错误自动短路",
              "why": "`collect` 到 `Result` 遇到第一个错误就返回，代码短、意图清楚，还省掉手动 `match`。"
            },
            {
              "text": "在循环里 `push` 并在每步 `unwrap()`",
              "next": "ch35-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在循环里 `push` 并在每步 `unwrap()`",
              "why": "任何一步失败都会 panic，而不是返回错误给调用方。"
            },
            {
              "text": "用 `filter_map(|x| x.ok())` 悄悄跳过失败项",
              "next": "ch35-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 `filter_map(|x| x.ok())` 悄悄跳过失败项",
              "why": "出错的数据被无声丢弃，结果少了几条也没人知道。"
            }
          ]
        },
        "ch35-008a": {
          "speaker": "narrator",
          "text": "你选了：用 `.map(...).collect::<Result<Vec<_>, _>>()` 一次收集，错误自动短路。\n这一步稳住了。",
          "next": "ch35-010",
          "effects": {
            "time": 10
          }
        },
        "ch35-008b": {
          "speaker": "narrator",
          "text": "你选了：在循环里 `push` 并在每步 `unwrap()`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch35-010",
          "effects": {
            "time": 10
          }
        },
        "ch35-008c": {
          "speaker": "narrator",
          "text": "你选了：用 `filter_map(|x| x.ok())` 悄悄跳过失败项。\n当时看着挺合理，代价很快就来了。",
          "next": "ch35-010",
          "effects": {
            "time": 10
          }
        },
        "ch35-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch35-end",
          "effects": {
            "time": 10
          }
        },
        "ch35-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch36",
      "number": "36",
      "title": "克隆成瘾",
      "tagline": "为了让借用检查器闭嘴，你在每个函数开头都 `.clone()` 一份参数，内存使用一路飙升。",
      "goal": "分清什么时候该 clone，什么时候该借用，别拿性能换省事。",
      "status": "ready",
      "minutes": 110,
      "start": "ch36-001",
      "complete": {
        "title": "过关：克隆成瘾",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch36-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "克隆成瘾",
          "lines": [
            [
              "out",
              "async fn list_users(State(state): State<AppState>) -> Json<Vec<User>> {"
            ],
            [
              "err",
              "    let users = state.users.clone();"
            ],
            [
              "dim",
              "（每次请求都复制一份）"
            ]
          ]
        },
        "ch36-004": {
          "app": "cmd",
          "badge": "CMD",
          "title": "克隆成瘾",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo check"
            ],
            [
              "err",
              "error[E0502]: cannot borrow `state` as mutable because it is also borrowed as immutable"
            ]
          ]
        },
        "ch36-007": {
          "app": "log",
          "badge": "LOG",
          "title": "克隆成瘾",
          "lines": [
            [
              "ok",
              "GET /api/users 200 3ms"
            ],
            [
              "dim",
              "（不再 clone 之后）"
            ]
          ]
        }
      },
      "nodes": {
        "ch36-001": {
          "speaker": "narrator",
          "text": "为了让借用检查器闭嘴，你在每个函数开头都 `.clone()` 一份参数，内存使用一路飙升。\n问题就摆在眼前。",
          "next": "ch36-002",
          "effects": {
            "time": 10
          }
        },
        "ch36-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：分清什么时候该 clone，什么时候该借用，别拿性能换省事。",
          "next": "ch36-003",
          "effects": {
            "time": 10
          }
        },
        "ch36-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch36-004",
          "effects": {
            "time": 10
          }
        },
        "ch36-004": {
          "speaker": "narrator",
          "text": "借用检查器报错，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先理解借用关系，用 `&` 借用或调整变量作用域，确实需要所有权再 clone",
              "next": "ch36-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先理解借用关系，用 `&` 借用或调整变量作用域，确实需要所有权再 clone",
              "why": "大多数借用错误是作用域或可变/不可变借用混用，改结构就能解决；clone 只是掩盖问题还浪费内存。"
            },
            {
              "text": "在参数上直接 `.clone()`，先让代码跑起来",
              "next": "ch36-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在参数上直接 `.clone()`，先让代码跑起来",
              "why": "每个请求都复制整份数据，大对象一多内存和延迟都会涨，而且问题会越积越多。"
            },
            {
              "text": "把变量改成 `Rc<RefCell<...>>` 绕过借用检查",
              "next": "ch36-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把变量改成 `Rc<RefCell<...>>` 绕过借用检查",
              "why": "借用错误是设计问题，用内部可变性绕过去，运行时可能直接 panic 或引入更复杂的借用关系。"
            }
          ]
        },
        "ch36-005a": {
          "speaker": "narrator",
          "text": "你选了：先理解借用关系，用 `&` 借用或调整变量作用域，确实需要所有权再 clone。\n这一步稳住了。",
          "next": "ch36-007",
          "effects": {
            "time": 10
          }
        },
        "ch36-005b": {
          "speaker": "narrator",
          "text": "你选了：在参数上直接 `.clone()`，先让代码跑起来。\n当时看着挺合理，代价很快就来了。",
          "next": "ch36-007",
          "effects": {
            "time": 10
          }
        },
        "ch36-005c": {
          "speaker": "narrator",
          "text": "你选了：把变量改成 `Rc<RefCell<...>>` 绕过借用检查。\n当时看着挺合理，代价很快就来了。",
          "next": "ch36-007",
          "effects": {
            "time": 10
          }
        },
        "ch36-007": {
          "speaker": "narrator",
          "text": "一个热点函数确实需要返回拥有所有权的数据，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "只 clone 必须独立的那部分字段，其余继续借用",
              "next": "ch36-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：只 clone 必须独立的那部分字段，其余继续借用",
              "why": "按需复制，减少不必要的分配；热点路径上的每一次分配都会累加。"
            },
            {
              "text": "整个结构体 clone 一份再改几个字段",
              "next": "ch36-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：整个结构体 clone 一份再改几个字段",
              "why": "结构体里可能有大字符串、大 Vec，为了改两个字段复制全部内容太浪费。"
            },
            {
              "text": "在函数里直接 `mem::take` 把调用方的数据搬走",
              "next": "ch36-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：在函数里直接 `mem::take` 把调用方的数据搬走",
              "why": "调用方的数据被清空，后续再用就是空的，很容易造成难以发现的 bug。"
            }
          ]
        },
        "ch36-008a": {
          "speaker": "narrator",
          "text": "你选了：只 clone 必须独立的那部分字段，其余继续借用。\n这一步稳住了。",
          "next": "ch36-010",
          "effects": {
            "time": 10
          }
        },
        "ch36-008b": {
          "speaker": "narrator",
          "text": "你选了：整个结构体 clone 一份再改几个字段。\n当时看着挺合理，代价很快就来了。",
          "next": "ch36-010",
          "effects": {
            "time": 10
          }
        },
        "ch36-008c": {
          "speaker": "narrator",
          "text": "你选了：在函数里直接 `mem::take` 把调用方的数据搬走。\n当时看着挺合理，代价很快就来了。",
          "next": "ch36-010",
          "effects": {
            "time": 10
          }
        },
        "ch36-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch36-end",
          "effects": {
            "time": 10
          }
        },
        "ch36-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch37",
      "number": "37",
      "title": "共享状态",
      "tagline": "你把计数器放进 `Rc<RefCell>`，单线程测试没问题，换到多线程 handler 直接编译不过。",
      "goal": "选对共享状态的容器：单线程用 `Rc<RefCell>`，跨线程用 `Arc<Mutex>`。",
      "status": "ready",
      "minutes": 110,
      "start": "ch37-001",
      "complete": {
        "title": "过关：共享状态",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch37-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "共享状态",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo check"
            ],
            [
              "err",
              "error[E0277]: `Rc<RefCell<u64>>` cannot be sent between threads safely"
            ]
          ]
        },
        "ch37-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "共享状态",
          "lines": [
            [
              "out",
              "let counter = Arc::new(Mutex::new(0u64));"
            ],
            [
              "ok",
              "let mut n = counter.lock().unwrap(); *n += 1;"
            ]
          ]
        },
        "ch37-007": {
          "app": "log",
          "badge": "LOG",
          "title": "共享状态",
          "lines": [
            [
              "ok",
              "counter=1 requests=1"
            ],
            [
              "dim",
              "（多线程下也安全）"
            ]
          ]
        }
      },
      "nodes": {
        "ch37-001": {
          "speaker": "narrator",
          "text": "你把计数器放进 `Rc<RefCell>`，单线程测试没问题，换到多线程 handler 直接编译不过。\n问题就摆在眼前。",
          "next": "ch37-002",
          "effects": {
            "time": 10
          }
        },
        "ch37-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：选对共享状态的容器：单线程用 `Rc<RefCell>`，跨线程用 `Arc<Mutex>`。",
          "next": "ch37-003",
          "effects": {
            "time": 10
          }
        },
        "ch37-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch37-004",
          "effects": {
            "time": 10
          }
        },
        "ch37-004": {
          "speaker": "narrator",
          "text": "跨线程共享的计数器该用什么，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `Arc<Mutex<T>>`（只读多用 `Arc<RwLock<T>>`），锁住的范围尽量小",
              "next": "ch37-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `Arc<Mutex<T>>`（只读多用 `Arc<RwLock<T>>`），锁住的范围尽量小",
              "why": "`Arc` 让多线程共享所有权，`Mutex` 保证同一时刻只有一个线程能改数据，编译器也会帮你检查 `Send`。"
            },
            {
              "text": "用 `Rc<RefCell<T>>` 然后上 `unsafe impl Send`",
              "next": "ch37-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用 `Rc<RefCell<T>>` 然后上 `unsafe impl Send`",
              "why": "`Rc` 的引用计数不是原子的，多线程同时改会直接导致内存错误，`unsafe` 只是让编译器闭嘴。"
            },
            {
              "text": "用 `static mut` 全局变量，读写都不加锁",
              "next": "ch37-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 `static mut` 全局变量，读写都不加锁",
              "why": "多线程同时读写同一个可变全局变量是数据竞争，属于未定义行为，程序可能随机崩溃或读到坏数据。"
            }
          ]
        },
        "ch37-005a": {
          "speaker": "narrator",
          "text": "你选了：用 `Arc<Mutex<T>>`（只读多用 `Arc<RwLock<T>>`），锁住的范围尽量小。\n这一步稳住了。",
          "next": "ch37-007",
          "effects": {
            "time": 10
          }
        },
        "ch37-005b": {
          "speaker": "narrator",
          "text": "你选了：用 `Rc<RefCell<T>>` 然后上 `unsafe impl Send`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch37-007",
          "effects": {
            "time": 10
          }
        },
        "ch37-005c": {
          "speaker": "narrator",
          "text": "你选了：用 `static mut` 全局变量，读写都不加锁。\n当时看着挺合理，代价很快就来了。",
          "next": "ch37-007",
          "effects": {
            "time": 10
          }
        },
        "ch37-007": {
          "speaker": "narrator",
          "text": "handler 里拿锁时发现要 await 数据库，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "不要跨 `.await` 持有 `std::sync::MutexGuard`，先取数据放锁，或改用 `tokio::sync::Mutex` 并缩小范围",
              "next": "ch37-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：不要跨 `.await` 持有 `std::sync::MutexGuard`，先取数据放锁，或改用 `tokio::sync::Mutex` 并缩小范围",
              "why": "标准库的锁不能跨 await，编译器会报错；就算用 tokio 的锁，长时间持锁也会把并发请求都堵住。"
            },
            {
              "text": "把锁换成 `tokio::sync::Mutex` 然后跨 await 一直持有",
              "next": "ch37-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把锁换成 `tokio::sync::Mutex` 然后跨 await 一直持有",
              "why": "编译能过，但慢查询期间所有请求都排队等这把锁，吞吐直接归零。"
            },
            {
              "text": "在锁里再调一个需要同一把锁的函数",
              "next": "ch37-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：在锁里再调一个需要同一把锁的函数",
              "why": "同一线程重复加锁会直接死锁，请求永远卡在那里。"
            }
          ]
        },
        "ch37-008a": {
          "speaker": "narrator",
          "text": "你选了：不要跨 `.await` 持有 `std::sync::MutexGuard`，先取数据放锁，或改用 `tokio::sync::Mutex` 并缩小范围。\n这一步稳住了。",
          "next": "ch37-010",
          "effects": {
            "time": 10
          }
        },
        "ch37-008b": {
          "speaker": "narrator",
          "text": "你选了：把锁换成 `tokio::sync::Mutex` 然后跨 await 一直持有。\n当时看着挺合理，代价很快就来了。",
          "next": "ch37-010",
          "effects": {
            "time": 10
          }
        },
        "ch37-008c": {
          "speaker": "narrator",
          "text": "你选了：在锁里再调一个需要同一把锁的函数。\n当时看着挺合理，代价很快就来了。",
          "next": "ch37-010",
          "effects": {
            "time": 10
          }
        },
        "ch37-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch37-end",
          "effects": {
            "time": 10
          }
        },
        "ch37-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch38",
      "number": "38",
      "title": "Send 与 Sync",
      "tagline": "你把一个带 `Rc` 的结构体丢进 `tokio::spawn`，编译器甩给你一大段 `future cannot be sent between threads safely`。",
      "goal": "理解 `Send` 与 `Sync`，知道编译器为什么拦你，以及怎么改。",
      "status": "ready",
      "minutes": 110,
      "start": "ch38-001",
      "complete": {
        "title": "过关：Send 与 Sync",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch38-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Send 与 Sync",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo check"
            ],
            [
              "err",
              "error: future cannot be sent between threads safely"
            ],
            [
              "dim",
              "help: `Rc<u64>` cannot be sent between threads safely"
            ]
          ]
        },
        "ch38-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "Send 与 Sync",
          "lines": [
            [
              "err",
              "let rc = Rc::new(1);"
            ],
            [
              "ok",
              "let shared = Arc::new(1);"
            ],
            [
              "dim",
              "tokio::spawn(async move { ... })"
            ]
          ]
        },
        "ch38-007": {
          "app": "cmd",
          "badge": "CMD",
          "title": "Send 与 Sync",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo check"
            ],
            [
              "ok",
              "Finished dev profile"
            ]
          ]
        }
      },
      "nodes": {
        "ch38-001": {
          "speaker": "narrator",
          "text": "你把一个带 `Rc` 的结构体丢进 `tokio::spawn`，编译器甩给你一大段 `future cannot be sent between threads safely`。\n问题就摆在眼前。",
          "next": "ch38-002",
          "effects": {
            "time": 10
          }
        },
        "ch38-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：理解 `Send` 与 `Sync`，知道编译器为什么拦你，以及怎么改。",
          "next": "ch38-003",
          "effects": {
            "time": 10
          }
        },
        "ch38-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch38-004",
          "effects": {
            "time": 10
          }
        },
        "ch38-004": {
          "speaker": "narrator",
          "text": "`tokio::spawn` 报 future 不是 `Send`，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "检查 future 里跨 `.await` 持有了什么：把 `Rc`/`RefCell` 换成 `Arc`/`Mutex`，把锁的作用域缩到 `.await` 之前",
              "next": "ch38-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：检查 future 里跨 `.await` 持有了什么：把 `Rc`/`RefCell` 换成 `Arc`/`Mutex`，把锁的作用域缩到 `.await` 之前",
              "why": "`spawn` 的任务会被调度到任意工作线程，跨 await 持有的值必须 `Send`。找到具体是哪个变量，换成线程安全的类型。"
            },
            {
              "text": "把 `tokio::spawn` 换成 `tokio::task::spawn_local`，绕过 `Send`",
              "next": "ch38-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把 `tokio::spawn` 换成 `tokio::task::spawn_local`，绕过 `Send`",
              "why": "`spawn_local` 只能在 `LocalSet` 里跑，单线程调度，而且不能用在普通的 `main` 上。"
            },
            {
              "text": "给结构体加 `unsafe impl Send` 强行放行",
              "next": "ch38-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：给结构体加 `unsafe impl Send` 强行放行",
              "why": "结构体里真有不安全的东西时，强行标记会让数据竞争在运行时爆发。"
            }
          ]
        },
        "ch38-005a": {
          "speaker": "narrator",
          "text": "你选了：检查 future 里跨 `.await` 持有了什么：把 `Rc`/`RefCell` 换成 `Arc`/`Mutex`，把锁的作用域缩到 `.await` 之前。\n这一步稳住了。",
          "next": "ch38-007",
          "effects": {
            "time": 10
          }
        },
        "ch38-005b": {
          "speaker": "narrator",
          "text": "你选了：把 `tokio::spawn` 换成 `tokio::task::spawn_local`，绕过 `Send`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch38-007",
          "effects": {
            "time": 10
          }
        },
        "ch38-005c": {
          "speaker": "narrator",
          "text": "你选了：给结构体加 `unsafe impl Send` 强行放行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch38-007",
          "effects": {
            "time": 10
          }
        },
        "ch38-007": {
          "speaker": "narrator",
          "text": "一个只读的配置结构体需要在多线程共享，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "放进 `Arc<Config>` 共享，`Config` 只含 `Send + Sync` 的字段，启动后不再修改",
              "next": "ch38-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：放进 `Arc<Config>` 共享，`Config` 只含 `Send + Sync` 的字段，启动后不再修改",
              "why": "`Arc<Config>` 让所有线程廉价地共享同一份只读数据，`Sync` 保证多线程同时读取安全。"
            },
            {
              "text": "每个线程各自 clone 一份 `Config`",
              "next": "ch38-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：每个线程各自 clone 一份 `Config`",
              "why": "能跑但浪费内存，而且各线程看到的是不同的副本，改配置时行为不一致。"
            },
            {
              "text": "用 `Arc<Mutex<Config>>` 让配置随时可变",
              "next": "ch38-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 `Arc<Mutex<Config>>` 让配置随时可变",
              "why": "配置只在启动时读，加锁纯属多余，还会让所有读取都去抢同一把锁。"
            }
          ]
        },
        "ch38-008a": {
          "speaker": "narrator",
          "text": "你选了：放进 `Arc<Config>` 共享，`Config` 只含 `Send + Sync` 的字段，启动后不再修改。\n这一步稳住了。",
          "next": "ch38-010",
          "effects": {
            "time": 10
          }
        },
        "ch38-008b": {
          "speaker": "narrator",
          "text": "你选了：每个线程各自 clone 一份 `Config`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch38-010",
          "effects": {
            "time": 10
          }
        },
        "ch38-008c": {
          "speaker": "narrator",
          "text": "你选了：用 `Arc<Mutex<Config>>` 让配置随时可变。\n当时看着挺合理，代价很快就来了。",
          "next": "ch38-010",
          "effects": {
            "time": 10
          }
        },
        "ch38-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch38-end",
          "effects": {
            "time": 10
          }
        },
        "ch38-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch39",
      "number": "39",
      "title": "动态与泛型",
      "tagline": "你想把不同数据库后端统一存进一个列表，发现 `Vec<impl Database>` 根本写不出来。",
      "goal": "在泛型和 trait object 之间做正确选择。",
      "status": "ready",
      "minutes": 110,
      "start": "ch39-001",
      "complete": {
        "title": "过关：动态与泛型",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch39-001": {
          "app": "cmd",
          "badge": "CMD",
          "title": "动态与泛型",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo check"
            ],
            [
              "err",
              "error[E0782]: trait objects must include the `dyn` keyword"
            ]
          ]
        },
        "ch39-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "动态与泛型",
          "lines": [
            [
              "out",
              "let backends: Vec<Box<dyn Database>> = vec!["
            ],
            [
              "ok",
              "    Box::new(Postgres::new()), Box::new(Sqlite::new()),"
            ],
            [
              "dim",
              "];"
            ]
          ]
        },
        "ch39-007": {
          "app": "log",
          "badge": "LOG",
          "title": "动态与泛型",
          "lines": [
            [
              "ok",
              "backend=postgres ok"
            ],
            [
              "ok",
              "backend=sqlite ok"
            ]
          ]
        }
      },
      "nodes": {
        "ch39-001": {
          "speaker": "narrator",
          "text": "你想把不同数据库后端统一存进一个列表，发现 `Vec<impl Database>` 根本写不出来。\n问题就摆在眼前。",
          "next": "ch39-002",
          "effects": {
            "time": 10
          }
        },
        "ch39-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：在泛型和 trait object 之间做正确选择。",
          "next": "ch39-003",
          "effects": {
            "time": 10
          }
        },
        "ch39-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch39-004",
          "effects": {
            "time": 10
          }
        },
        "ch39-004": {
          "speaker": "narrator",
          "text": "需要在一个容器里放不同实现，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `Box<dyn Trait>` 或 `&dyn Trait` 存 trait object，接受一点动态分发开销",
              "next": "ch39-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `Box<dyn Trait>` 或 `&dyn Trait` 存 trait object，接受一点动态分发开销",
              "why": "不同类型大小不同，不能用泛型放进同一个 `Vec`；trait object 统一了类型，运行时按虚表分发。"
            },
            {
              "text": "用 `Vec<Box<dyn Any>>`，取出来再 `downcast`",
              "next": "ch39-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用 `Vec<Box<dyn Any>>`，取出来再 `downcast`",
              "why": "类型检查被推迟到运行时，取错类型直接 panic，还丢了 trait 的约束。"
            },
            {
              "text": "为每个实现写一个枚举分支，把所有方法都 match 一遍",
              "next": "ch39-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：为每个实现写一个枚举分支，把所有方法都 match 一遍",
              "why": "每加一个实现就要改所有 match，枚举会随实现数量膨胀，扩展性差。"
            }
          ]
        },
        "ch39-005a": {
          "speaker": "narrator",
          "text": "你选了：用 `Box<dyn Trait>` 或 `&dyn Trait` 存 trait object，接受一点动态分发开销。\n这一步稳住了。",
          "next": "ch39-007",
          "effects": {
            "time": 10
          }
        },
        "ch39-005b": {
          "speaker": "narrator",
          "text": "你选了：用 `Vec<Box<dyn Any>>`，取出来再 `downcast`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch39-007",
          "effects": {
            "time": 10
          }
        },
        "ch39-005c": {
          "speaker": "narrator",
          "text": "你选了：为每个实现写一个枚举分支，把所有方法都 match 一遍。\n当时看着挺合理，代价很快就来了。",
          "next": "ch39-007",
          "effects": {
            "time": 10
          }
        },
        "ch39-007": {
          "speaker": "narrator",
          "text": "一个工具函数只在编译期决定类型，不需要动态集合，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用泛型 `fn run<D: Database>(db: &D)`，性能好且单态化后没有额外开销",
              "next": "ch39-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用泛型 `fn run<D: Database>(db: &D)`，性能好且单态化后没有额外开销",
              "why": "泛型在编译期为每个类型生成专用代码，调用没有虚表开销，类型信息也不会丢。"
            },
            {
              "text": "一律用 `&dyn Trait`，代码更简单",
              "next": "ch39-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：一律用 `&dyn Trait`，代码更简单",
              "why": "能用，但热点路径上多一层间接调用，还可能妨碍内联，损失性能。"
            },
            {
              "text": "用宏给每个类型复制一份函数",
              "next": "ch39-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用宏给每个类型复制一份函数",
              "why": "宏复制会让代码膨胀、调试困难，泛型本来就能做到同样的事。"
            }
          ]
        },
        "ch39-008a": {
          "speaker": "narrator",
          "text": "你选了：用泛型 `fn run<D: Database>(db: &D)`，性能好且单态化后没有额外开销。\n这一步稳住了。",
          "next": "ch39-010",
          "effects": {
            "time": 10
          }
        },
        "ch39-008b": {
          "speaker": "narrator",
          "text": "你选了：一律用 `&dyn Trait`，代码更简单。\n当时看着挺合理，代价很快就来了。",
          "next": "ch39-010",
          "effects": {
            "time": 10
          }
        },
        "ch39-008c": {
          "speaker": "narrator",
          "text": "你选了：用宏给每个类型复制一份函数。\n当时看着挺合理，代价很快就来了。",
          "next": "ch39-010",
          "effects": {
            "time": 10
          }
        },
        "ch39-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch39-end",
          "effects": {
            "time": 10
          }
        },
        "ch39-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch40",
      "number": "40",
      "title": "生命周期省略",
      "tagline": "你在结构体里存了一个 `&str`，结果所有用到它的函数都开始要求写 `'a`。",
      "goal": "理解生命周期省略规则，知道什么时候该省略、什么时候该存所有权。",
      "status": "ready",
      "minutes": 110,
      "start": "ch40-001",
      "complete": {
        "title": "过关：生命周期省略",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch40-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "生命周期省略",
          "lines": [
            [
              "out",
              "struct User<'a> { name: &'a str }"
            ],
            [
              "err",
              "fn list_users<'a>(u: &'a User<'a>) -> &'a str"
            ],
            [
              "dim",
              "（生命周期开始传染）"
            ]
          ]
        },
        "ch40-004": {
          "app": "cmd",
          "badge": "CMD",
          "title": "生命周期省略",
          "lines": [
            [
              "cmd",
              "D:/Rust/backend>cargo check"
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
        "ch40-007": {
          "app": "vscode",
          "badge": "CODE",
          "title": "生命周期省略",
          "lines": [
            [
              "ok",
              "struct User { name: String }"
            ],
            [
              "dim",
              "（拥有数据，不再传染）"
            ]
          ]
        }
      },
      "nodes": {
        "ch40-001": {
          "speaker": "narrator",
          "text": "你在结构体里存了一个 `&str`，结果所有用到它的函数都开始要求写 `'a`。\n问题就摆在眼前。",
          "next": "ch40-002",
          "effects": {
            "time": 10
          }
        },
        "ch40-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：理解生命周期省略规则，知道什么时候该省略、什么时候该存所有权。",
          "next": "ch40-003",
          "effects": {
            "time": 10
          }
        },
        "ch40-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch40-004",
          "effects": {
            "time": 10
          }
        },
        "ch40-004": {
          "speaker": "narrator",
          "text": "函数签名里的生命周期要不要全写出来，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先按省略规则写，编译器提示需要区分时再显式标注 `'a`",
              "next": "ch40-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先按省略规则写，编译器提示需要区分时再显式标注 `'a`",
              "why": "单输入引用的函数通常能自动推断；只在返回引用指向哪个输入不明确时，才需要显式标注。"
            },
            {
              "text": "所有函数都加上 `'a`、`'b`，显得严谨",
              "next": "ch40-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：所有函数都加上 `'a`、`'b`，显得严谨",
              "why": "多余的生命周期参数让签名变长、可读性变差，还容易写错关系导致编译错误。"
            },
            {
              "text": "为了避开生命周期，所有参数都改成 `String`",
              "next": "ch40-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：为了避开生命周期，所有参数都改成 `String`",
              "why": "调用方被迫 clone 或交出所有权，接口变难用，性能也受影响。"
            }
          ]
        },
        "ch40-005a": {
          "speaker": "narrator",
          "text": "你选了：先按省略规则写，编译器提示需要区分时再显式标注 `'a`。\n这一步稳住了。",
          "next": "ch40-007",
          "effects": {
            "time": 10
          }
        },
        "ch40-005b": {
          "speaker": "narrator",
          "text": "你选了：所有函数都加上 `'a`、`'b`，显得严谨。\n当时看着挺合理，代价很快就来了。",
          "next": "ch40-007",
          "effects": {
            "time": 10
          }
        },
        "ch40-005c": {
          "speaker": "narrator",
          "text": "你选了：为了避开生命周期，所有参数都改成 `String`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch40-007",
          "effects": {
            "time": 10
          }
        },
        "ch40-007": {
          "speaker": "narrator",
          "text": "结构体里存 `&str` 导致生命周期传染，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "数据来自运行时或需要长期保存时，存 `String` 让结构体拥有数据；只有借用关系简单明确时才存 `&'a str`",
              "next": "ch40-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：数据来自运行时或需要长期保存时，存 `String` 让结构体拥有数据；只有借用关系简单明确时才存 `&'a str`",
              "why": "拥有数据可以自由返回、跨线程传递，不必把生命周期参数带进每个函数签名。"
            },
            {
              "text": "把结构体的生命周期改成 `'static`",
              "next": "ch40-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把结构体的生命周期改成 `'static`",
              "why": "运行时读取的字符串不可能是 `'static`，这只会让代码更编译不过。"
            },
            {
              "text": "给每个用到它的函数都补一个生命周期参数，直到编过",
              "next": "ch40-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：给每个用到它的函数都补一个生命周期参数，直到编过",
              "why": "能编过，但复杂度传染到整个调用链，后续维护成本越来越高。"
            }
          ]
        },
        "ch40-008a": {
          "speaker": "narrator",
          "text": "你选了：数据来自运行时或需要长期保存时，存 `String` 让结构体拥有数据；只有借用关系简单明确时才存 `&'a str`。\n这一步稳住了。",
          "next": "ch40-010",
          "effects": {
            "time": 10
          }
        },
        "ch40-008b": {
          "speaker": "narrator",
          "text": "你选了：把结构体的生命周期改成 `'static`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch40-010",
          "effects": {
            "time": 10
          }
        },
        "ch40-008c": {
          "speaker": "narrator",
          "text": "你选了：给每个用到它的函数都补一个生命周期参数，直到编过。\n当时看着挺合理，代价很快就来了。",
          "next": "ch40-010",
          "effects": {
            "time": 10
          }
        },
        "ch40-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch40-end",
          "effects": {
            "time": 10
          }
        },
        "ch40-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch41",
      "number": "41",
      "title": "整数溢出",
      "tagline": "调试版算库存减法直接 panic，发布版却默默回绕成了一个巨大的数字。",
      "goal": "正确处理整数运算，别让溢出在 release 里悄悄发生。",
      "status": "ready",
      "minutes": 110,
      "start": "ch41-001",
      "complete": {
        "title": "过关：整数溢出",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch41-001": {
          "app": "log",
          "badge": "LOG",
          "title": "整数溢出",
          "lines": [
            [
              "err",
              "thread 'main' panicked: attempt to subtract with overflow"
            ],
            [
              "dim",
              "（debug 构建）"
            ]
          ]
        },
        "ch41-004": {
          "app": "log",
          "badge": "LOG",
          "title": "整数溢出",
          "lines": [
            [
              "warn",
              "stock = 18446744073709551615"
            ],
            [
              "dim",
              "（release 构建悄悄回绕）"
            ]
          ]
        },
        "ch41-007": {
          "app": "vscode",
          "badge": "CODE",
          "title": "整数溢出",
          "lines": [
            [
              "ok",
              "let left = stock.checked_sub(qty).ok_or(AppError::OutOfStock)?;"
            ],
            [
              "dim",
              "（显式处理）"
            ]
          ]
        }
      },
      "nodes": {
        "ch41-001": {
          "speaker": "narrator",
          "text": "调试版算库存减法直接 panic，发布版却默默回绕成了一个巨大的数字。\n问题就摆在眼前。",
          "next": "ch41-002",
          "effects": {
            "time": 10
          }
        },
        "ch41-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确处理整数运算，别让溢出在 release 里悄悄发生。",
          "next": "ch41-003",
          "effects": {
            "time": 10
          }
        },
        "ch41-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch41-004",
          "effects": {
            "time": 10
          }
        },
        "ch41-004": {
          "speaker": "narrator",
          "text": "库存计算可能为负，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `checked_sub` / `saturating_sub` 显式处理，库存不足时返回业务错误",
              "next": "ch41-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `checked_sub` / `saturating_sub` 显式处理，库存不足时返回业务错误",
              "why": "`checked_*` 返回 `None` 让你决定怎么处理，`saturating_*` 会停在 0；两者都不会让值悄悄变成天文数字。"
            },
            {
              "text": "用普通减法 `stock - qty`，相信数据不会错",
              "next": "ch41-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用普通减法 `stock - qty`，相信数据不会错",
              "why": "debug 下 panic，release 下回绕成 `u64::MAX` 之类的值，库存和账目全乱。"
            },
            {
              "text": "把类型换成 `i64`，能存负数就行",
              "next": "ch41-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把类型换成 `i64`，能存负数就行",
              "why": "负数库存本身就是业务错误，允许它出现只会把问题推到后续计算里。"
            }
          ]
        },
        "ch41-005a": {
          "speaker": "narrator",
          "text": "你选了：用 `checked_sub` / `saturating_sub` 显式处理，库存不足时返回业务错误。\n这一步稳住了。",
          "next": "ch41-007",
          "effects": {
            "time": 10
          }
        },
        "ch41-005b": {
          "speaker": "narrator",
          "text": "你选了：用普通减法 `stock - qty`，相信数据不会错。\n当时看着挺合理，代价很快就来了。",
          "next": "ch41-007",
          "effects": {
            "time": 10
          }
        },
        "ch41-005c": {
          "speaker": "narrator",
          "text": "你选了：把类型换成 `i64`，能存负数就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch41-007",
          "effects": {
            "time": 10
          }
        },
        "ch41-007": {
          "speaker": "narrator",
          "text": "一个计数字段用户可能狂点，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `saturating_add` 或先检查上限，超过限制直接返回错误",
              "next": "ch41-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `saturating_add` 或先检查上限，超过限制直接返回错误",
              "why": "显式上限让系统行为可预期，也防止溢出后变成 0 导致逻辑反转。"
            },
            {
              "text": "加 `#[allow(arithmetic_overflow)]` 关掉检查",
              "next": "ch41-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：加 `#[allow(arithmetic_overflow)]` 关掉检查",
              "why": "关闭检查不改变溢出行为，只是不再提醒你，release 照样回绕。"
            },
            {
              "text": "把计数改成 `f64`，范围大得多",
              "next": "ch41-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把计数改成 `f64`，范围大得多",
              "why": "浮点数精度有限，计数到一定值后 `+1` 不再变化，数据悄悄出错。"
            }
          ]
        },
        "ch41-008a": {
          "speaker": "narrator",
          "text": "你选了：用 `saturating_add` 或先检查上限，超过限制直接返回错误。\n这一步稳住了。",
          "next": "ch41-010",
          "effects": {
            "time": 10
          }
        },
        "ch41-008b": {
          "speaker": "narrator",
          "text": "你选了：加 `#[allow(arithmetic_overflow)]` 关掉检查。\n当时看着挺合理，代价很快就来了。",
          "next": "ch41-010",
          "effects": {
            "time": 10
          }
        },
        "ch41-008c": {
          "speaker": "narrator",
          "text": "你选了：把计数改成 `f64`，范围大得多。\n当时看着挺合理，代价很快就来了。",
          "next": "ch41-010",
          "effects": {
            "time": 10
          }
        },
        "ch41-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch41-end",
          "effects": {
            "time": 10
          }
        },
        "ch41-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch42",
      "number": "42",
      "title": "浮点存钱",
      "tagline": "对账时发现 0.1 + 0.2 = 0.30000000000000004，账单差了一分钱。",
      "goal": "用整数分或十进制类型存金额，别用浮点数算钱。",
      "status": "ready",
      "minutes": 110,
      "start": "ch42-001",
      "complete": {
        "title": "过关：浮点存钱",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch42-001": {
          "app": "log",
          "badge": "LOG",
          "title": "浮点存钱",
          "lines": [
            [
              "warn",
              "0.1 + 0.2 = 0.30000000000000004"
            ],
            [
              "dim",
              "（对账差一分）"
            ]
          ]
        },
        "ch42-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "浮点存钱",
          "lines": [
            [
              "ok",
              "let price_cents: i64 = 1999;"
            ],
            [
              "dim",
              "let total = price_cents * qty;"
            ]
          ]
        },
        "ch42-007": {
          "app": "log",
          "badge": "LOG",
          "title": "浮点存钱",
          "lines": [
            [
              "ok",
              "invoice total: 39.98"
            ],
            [
              "dim",
              "（整数分换算）"
            ]
          ]
        }
      },
      "nodes": {
        "ch42-001": {
          "speaker": "narrator",
          "text": "对账时发现 0.1 + 0.2 = 0.30000000000000004，账单差了一分钱。\n问题就摆在眼前。",
          "next": "ch42-002",
          "effects": {
            "time": 10
          }
        },
        "ch42-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用整数分或十进制类型存金额，别用浮点数算钱。",
          "next": "ch42-003",
          "effects": {
            "time": 10
          }
        },
        "ch42-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch42-004",
          "effects": {
            "time": 10
          }
        },
        "ch42-004": {
          "speaker": "narrator",
          "text": "金额字段该用什么类型，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用整数存最小货币单位（分），或者用 `rust_decimal::Decimal`",
              "next": "ch42-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用整数存最小货币单位（分），或者用 `rust_decimal::Decimal`",
              "why": "整数和十进制都能精确表示金额，避免二进制浮点的舍入误差。"
            },
            {
              "text": "用 `f64` 存，最后显示时 `round` 一下就行",
              "next": "ch42-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用 `f64` 存，最后显示时 `round` 一下就行",
              "why": "舍入误差会在多次运算中累积，对账时总差几分钱，越查越乱。"
            },
            {
              "text": "用 `f32` 存，数据库空间更省",
              "next": "ch42-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 `f32` 存，数据库空间更省",
              "why": "`f32` 精度更差，大额金额直接丢位，误差比 `f64` 更大。"
            }
          ]
        },
        "ch42-005a": {
          "speaker": "narrator",
          "text": "你选了：用整数存最小货币单位（分），或者用 `rust_decimal::Decimal`。\n这一步稳住了。",
          "next": "ch42-007",
          "effects": {
            "time": 10
          }
        },
        "ch42-005b": {
          "speaker": "narrator",
          "text": "你选了：用 `f64` 存，最后显示时 `round` 一下就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch42-007",
          "effects": {
            "time": 10
          }
        },
        "ch42-005c": {
          "speaker": "narrator",
          "text": "你选了：用 `f32` 存，数据库空间更省。\n当时看着挺合理，代价很快就来了。",
          "next": "ch42-007",
          "effects": {
            "time": 10
          }
        },
        "ch42-007": {
          "speaker": "narrator",
          "text": "数据库里金额列怎么建，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `BIGINT` 存分，或者 `NUMERIC(12,2)`，代码里统一换算",
              "next": "ch42-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `BIGINT` 存分，或者 `NUMERIC(12,2)`，代码里统一换算",
              "why": "数据库和代码用同一种精确表示，读写和计算都不会引入误差。"
            },
            {
              "text": "用 `DOUBLE PRECISION` 存，浮点数通用",
              "next": "ch42-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用 `DOUBLE PRECISION` 存，浮点数通用",
              "why": "数据库的浮点和 Rust 的 `f64` 一样有舍入问题，存进去就已经不精确了。"
            },
            {
              "text": "用 `REAL` 存，省空间",
              "next": "ch42-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 `REAL` 存，省空间",
              "why": "`REAL` 是单精度，误差比双精度更大，金额这种场景完全不能用。"
            }
          ]
        },
        "ch42-008a": {
          "speaker": "narrator",
          "text": "你选了：用 `BIGINT` 存分，或者 `NUMERIC(12,2)`，代码里统一换算。\n这一步稳住了。",
          "next": "ch42-010",
          "effects": {
            "time": 10
          }
        },
        "ch42-008b": {
          "speaker": "narrator",
          "text": "你选了：用 `DOUBLE PRECISION` 存，浮点数通用。\n当时看着挺合理，代价很快就来了。",
          "next": "ch42-010",
          "effects": {
            "time": 10
          }
        },
        "ch42-008c": {
          "speaker": "narrator",
          "text": "你选了：用 `REAL` 存，省空间。\n当时看着挺合理，代价很快就来了。",
          "next": "ch42-010",
          "effects": {
            "time": 10
          }
        },
        "ch42-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch42-end",
          "effects": {
            "time": 10
          }
        },
        "ch42-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch43",
      "number": "43",
      "title": "时区陷阱",
      "tagline": "用户说“昨天下的单不见了”，你查数据库存的是 UTC，页面却按本地时间过滤。",
      "goal": "统一用 UTC 存储时间，只在展示时转换到用户时区。",
      "status": "ready",
      "minutes": 110,
      "start": "ch43-001",
      "complete": {
        "title": "过关：时区陷阱",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch43-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "时区陷阱",
          "lines": [
            [
              "out",
              "created_at TIMESTAMPTZ NOT NULL DEFAULT now()"
            ],
            [
              "ok",
              "（数据库里统一 UTC）"
            ]
          ]
        },
        "ch43-004": {
          "app": "log",
          "badge": "LOG",
          "title": "时区陷阱",
          "lines": [
            [
              "warn",
              "2026-01-01 00:05:12+08:00"
            ],
            [
              "dim",
              "（本地时间被直接拿来比）"
            ]
          ]
        },
        "ch43-007": {
          "app": "log",
          "badge": "LOG",
          "title": "时区陷阱",
          "lines": [
            [
              "ok",
              "2025-12-31T16:05:12Z"
            ],
            [
              "dim",
              "（UTC 时刻一致）"
            ]
          ]
        }
      },
      "nodes": {
        "ch43-001": {
          "speaker": "narrator",
          "text": "用户说“昨天下的单不见了”，你查数据库存的是 UTC，页面却按本地时间过滤。\n问题就摆在眼前。",
          "next": "ch43-002",
          "effects": {
            "time": 10
          }
        },
        "ch43-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：统一用 UTC 存储时间，只在展示时转换到用户时区。",
          "next": "ch43-003",
          "effects": {
            "time": 10
          }
        },
        "ch43-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch43-004",
          "effects": {
            "time": 10
          }
        },
        "ch43-004": {
          "speaker": "narrator",
          "text": "时间字段怎么存，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "数据库统一存 UTC，用带时区的类型（`TIMESTAMPTZ`），展示时再按用户时区转换",
              "next": "ch43-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：数据库统一存 UTC，用带时区的类型（`TIMESTAMPTZ`），展示时再按用户时区转换",
              "why": "UTC 没有夏令时和地域歧义，排序和比较都正确；展示层转换不会丢失原始时刻。"
            },
            {
              "text": "存服务器本地时间，反正服务器就一台",
              "next": "ch43-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：存服务器本地时间，反正服务器就一台",
              "why": "服务器换机房或改时区后数据就乱了，多台服务器时更对不上。"
            },
            {
              "text": "存不带时区的字符串，前端自己解析",
              "next": "ch43-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：存不带时区的字符串，前端自己解析",
              "why": "字符串没有时区信息，前端会按浏览器时区猜，同一笔订单在不同地区显示不同时间。"
            }
          ]
        },
        "ch43-005a": {
          "speaker": "narrator",
          "text": "你选了：数据库统一存 UTC，用带时区的类型（`TIMESTAMPTZ`），展示时再按用户时区转换。\n这一步稳住了。",
          "next": "ch43-007",
          "effects": {
            "time": 10
          }
        },
        "ch43-005b": {
          "speaker": "narrator",
          "text": "你选了：存服务器本地时间，反正服务器就一台。\n当时看着挺合理，代价很快就来了。",
          "next": "ch43-007",
          "effects": {
            "time": 10
          }
        },
        "ch43-005c": {
          "speaker": "narrator",
          "text": "你选了：存不带时区的字符串，前端自己解析。\n当时看着挺合理，代价很快就来了。",
          "next": "ch43-007",
          "effects": {
            "time": 10
          }
        },
        "ch43-007": {
          "speaker": "narrator",
          "text": "用户查询“今天的订单”，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "把用户时区的“今天”换算成 UTC 时间范围，再在数据库里按范围过滤",
              "next": "ch43-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：把用户时区的“今天”换算成 UTC 时间范围，再在数据库里按范围过滤",
              "why": "“今天”是用户本地概念，换算成 UTC 区间才能准确命中数据库里存的时间。"
            },
            {
              "text": "直接在 SQL 里用 `date(created_at)` 取日期比较",
              "next": "ch43-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接在 SQL 里用 `date(created_at)` 取日期比较",
              "why": "数据库的 `date()` 按数据库时区算日期，和用户所在时区可能差一天。"
            },
            {
              "text": "把服务器时区改成用户所在城市",
              "next": "ch43-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把服务器时区改成用户所在城市",
              "why": "服务全球用户时你没法让服务器同时是所有人的时区，改时区还会影响日志和其他数据。"
            }
          ]
        },
        "ch43-008a": {
          "speaker": "narrator",
          "text": "你选了：把用户时区的“今天”换算成 UTC 时间范围，再在数据库里按范围过滤。\n这一步稳住了。",
          "next": "ch43-010",
          "effects": {
            "time": 10
          }
        },
        "ch43-008b": {
          "speaker": "narrator",
          "text": "你选了：直接在 SQL 里用 `date(created_at)` 取日期比较。\n当时看着挺合理，代价很快就来了。",
          "next": "ch43-010",
          "effects": {
            "time": 10
          }
        },
        "ch43-008c": {
          "speaker": "narrator",
          "text": "你选了：把服务器时区改成用户所在城市。\n当时看着挺合理，代价很快就来了。",
          "next": "ch43-010",
          "effects": {
            "time": 10
          }
        },
        "ch43-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch43-end",
          "effects": {
            "time": 10
          }
        },
        "ch43-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch44",
      "number": "44",
      "title": "字符串切片",
      "tagline": "你按字节截取用户名前 10 个字符，中文用户名直接 panic：`byte index is not a char boundary`。",
      "goal": "正确按字符处理 UTF-8 字符串，别用字节下标乱切。",
      "status": "ready",
      "minutes": 110,
      "start": "ch44-001",
      "complete": {
        "title": "过关：字符串切片",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch44-001": {
          "app": "log",
          "badge": "LOG",
          "title": "字符串切片",
          "lines": [
            [
              "err",
              "thread 'main' panicked: byte index 10 is not a char boundary"
            ],
            [
              "dim",
              "（中文用户名）"
            ]
          ]
        },
        "ch44-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "字符串切片",
          "lines": [
            [
              "ok",
              "let short: String = name.chars().take(10).collect();"
            ],
            [
              "dim",
              "（按字符切）"
            ]
          ]
        },
        "ch44-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "字符串切片",
          "lines": [
            [
              "ok",
              "你好，世界"
            ],
            [
              "dim",
              "（不再 panic）"
            ]
          ]
        }
      },
      "nodes": {
        "ch44-001": {
          "speaker": "narrator",
          "text": "你按字节截取用户名前 10 个字符，中文用户名直接 panic：`byte index is not a char boundary`。\n问题就摆在眼前。",
          "next": "ch44-002",
          "effects": {
            "time": 10
          }
        },
        "ch44-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确按字符处理 UTF-8 字符串，别用字节下标乱切。",
          "next": "ch44-003",
          "effects": {
            "time": 10
          }
        },
        "ch44-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch44-004",
          "effects": {
            "time": 10
          }
        },
        "ch44-004": {
          "speaker": "narrator",
          "text": "要截取字符串前 N 个字符，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `chars().take(n).collect::<String>()`，或按 `char_indices` 找边界",
              "next": "ch44-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `chars().take(n).collect::<String>()`，或按 `char_indices` 找边界",
              "why": "Rust 的 `String` 是 UTF-8 字节序列，一个中文字符占多个字节，必须按字符边界切。"
            },
            {
              "text": "直接 `&s[..n]`，速度快",
              "next": "ch44-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接 `&s[..n]`，速度快",
              "why": "`n` 落在多字节字符中间会直接 panic，服务在中文输入下崩溃。"
            },
            {
              "text": "先转成字节数组再切前 N 个字节",
              "next": "ch44-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：先转成字节数组再切前 N 个字节",
              "why": "切出来的字节可能不是合法 UTF-8，再转回字符串要么失败要么乱码。"
            }
          ]
        },
        "ch44-005a": {
          "speaker": "narrator",
          "text": "你选了：用 `chars().take(n).collect::<String>()`，或按 `char_indices` 找边界。\n这一步稳住了。",
          "next": "ch44-007",
          "effects": {
            "time": 10
          }
        },
        "ch44-005b": {
          "speaker": "narrator",
          "text": "你选了：直接 `&s[..n]`，速度快。\n当时看着挺合理，代价很快就来了。",
          "next": "ch44-007",
          "effects": {
            "time": 10
          }
        },
        "ch44-005c": {
          "speaker": "narrator",
          "text": "你选了：先转成字节数组再切前 N 个字节。\n当时看着挺合理，代价很快就来了。",
          "next": "ch44-007",
          "effects": {
            "time": 10
          }
        },
        "ch44-007": {
          "speaker": "narrator",
          "text": "要判断字符串长度是否超限，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "按业务需求明确是字符数还是字节数，分别用 `chars().count()` 或 `len()` 并写进文档",
              "next": "ch44-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：按业务需求明确是字符数还是字节数，分别用 `chars().count()` 或 `len()` 并写进文档",
              "why": "数据库 `VARCHAR(20)` 通常限制字符数，而 UTF-8 字节长度可能超出，先明确再校验。"
            },
            {
              "text": "统一用 `len()` 字节长度，简单",
              "next": "ch44-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：统一用 `len()` 字节长度，简单",
              "why": "中文用户 10 个字就是 30 字节，按字节限制会把正常名字拦下来。"
            },
            {
              "text": "不做长度校验，靠数据库报错",
              "next": "ch44-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：不做长度校验，靠数据库报错",
              "why": "数据库报错变成 500，用户不知道哪里错了，日志里也只有一句约束冲突。"
            }
          ]
        },
        "ch44-008a": {
          "speaker": "narrator",
          "text": "你选了：按业务需求明确是字符数还是字节数，分别用 `chars().count()` 或 `len()` 并写进文档。\n这一步稳住了。",
          "next": "ch44-010",
          "effects": {
            "time": 10
          }
        },
        "ch44-008b": {
          "speaker": "narrator",
          "text": "你选了：统一用 `len()` 字节长度，简单。\n当时看着挺合理，代价很快就来了。",
          "next": "ch44-010",
          "effects": {
            "time": 10
          }
        },
        "ch44-008c": {
          "speaker": "narrator",
          "text": "你选了：不做长度校验，靠数据库报错。\n当时看着挺合理，代价很快就来了。",
          "next": "ch44-010",
          "effects": {
            "time": 10
          }
        },
        "ch44-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch44-end",
          "effects": {
            "time": 10
          }
        },
        "ch44-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch45",
      "number": "45",
      "title": "正则回溯",
      "tagline": "用户输入了一串嵌套邮箱，验证接口卡了 40 秒，CPU 直接打满。",
      "goal": "写安全的正则和输入校验，别让回溯把服务拖死。",
      "status": "ready",
      "minutes": 110,
      "start": "ch45-001",
      "complete": {
        "title": "过关：正则回溯",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch45-001": {
          "app": "log",
          "badge": "LOG",
          "title": "正则回溯",
          "lines": [
            [
              "err",
              "POST /api/register 200 41230ms"
            ],
            [
              "dim",
              "（CPU 占用 100%）"
            ]
          ]
        },
        "ch45-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "正则回溯",
          "lines": [
            [
              "err",
              "let re = Regex::new('^([a-z]+)+@([a-z]+\\.)+[a-z]+$')"
            ],
            [
              "dim",
              "（嵌套量词）"
            ]
          ]
        },
        "ch45-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "正则回溯",
          "lines": [
            [
              "warn",
              "400 Bad Request"
            ],
            [
              "out",
              "{\"error\":\"invalid email\"}"
            ]
          ]
        }
      },
      "nodes": {
        "ch45-001": {
          "speaker": "narrator",
          "text": "用户输入了一串嵌套邮箱，验证接口卡了 40 秒，CPU 直接打满。\n问题就摆在眼前。",
          "next": "ch45-002",
          "effects": {
            "time": 10
          }
        },
        "ch45-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：写安全的正则和输入校验，别让回溯把服务拖死。",
          "next": "ch45-003",
          "effects": {
            "time": 10
          }
        },
        "ch45-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch45-004",
          "effects": {
            "time": 10
          }
        },
        "ch45-004": {
          "speaker": "narrator",
          "text": "邮箱校验正则跑得很慢，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用简单正则加长度上限，或直接用 `validator` 这类成熟校验库",
              "next": "ch45-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用简单正则加长度上限，或直接用 `validator` 这类成熟校验库",
              "why": "避免嵌套量词导致的灾难性回溯；输入长度上限也能把恶意输入挡在门外。"
            },
            {
              "text": "用一条超复杂的正则覆盖所有 RFC 规则",
              "next": "ch45-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用一条超复杂的正则覆盖所有 RFC 规则",
              "why": "复杂正则嵌套量词多，恶意输入会让回溯次数指数爆炸，CPU 被一个请求打满。"
            },
            {
              "text": "在 `spawn_blocking` 里跑正则，慢慢算",
              "next": "ch45-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：在 `spawn_blocking` 里跑正则，慢慢算",
              "why": "正则回溯是 CPU 密集型，放进线程池只会把线程占满，攻击者并发几次服务就挂了。"
            }
          ]
        },
        "ch45-005a": {
          "speaker": "narrator",
          "text": "你选了：用简单正则加长度上限，或直接用 `validator` 这类成熟校验库。\n这一步稳住了。",
          "next": "ch45-007",
          "effects": {
            "time": 10
          }
        },
        "ch45-005b": {
          "speaker": "narrator",
          "text": "你选了：用一条超复杂的正则覆盖所有 RFC 规则。\n当时看着挺合理，代价很快就来了。",
          "next": "ch45-007",
          "effects": {
            "time": 10
          }
        },
        "ch45-005c": {
          "speaker": "narrator",
          "text": "你选了：在 `spawn_blocking` 里跑正则，慢慢算。\n当时看着挺合理，代价很快就来了。",
          "next": "ch45-007",
          "effects": {
            "time": 10
          }
        },
        "ch45-007": {
          "speaker": "narrator",
          "text": "用户输入里有超长字段，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在解析前限制请求体大小和字段长度，超限直接返回 400",
              "next": "ch45-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：在解析前限制请求体大小和字段长度，超限直接返回 400",
              "why": "尽早拒绝能防止内存和 CPU 被大输入拖垮，也符合 API 契约。"
            },
            {
              "text": "先全部读进内存再判断长度",
              "next": "ch45-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：先全部读进内存再判断长度",
              "why": "一个 500MB 的请求体在读进来之前就把内存吃光了。"
            },
            {
              "text": "交给数据库唯一约束去限制",
              "next": "ch45-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：交给数据库唯一约束去限制",
              "why": "唯一约束管的是重复，不管长度和性能，超大输入照样先被处理一遍。"
            }
          ]
        },
        "ch45-008a": {
          "speaker": "narrator",
          "text": "你选了：在解析前限制请求体大小和字段长度，超限直接返回 400。\n这一步稳住了。",
          "next": "ch45-010",
          "effects": {
            "time": 10
          }
        },
        "ch45-008b": {
          "speaker": "narrator",
          "text": "你选了：先全部读进内存再判断长度。\n当时看着挺合理，代价很快就来了。",
          "next": "ch45-010",
          "effects": {
            "time": 10
          }
        },
        "ch45-008c": {
          "speaker": "narrator",
          "text": "你选了：交给数据库唯一约束去限制。\n当时看着挺合理，代价很快就来了。",
          "next": "ch45-010",
          "effects": {
            "time": 10
          }
        },
        "ch45-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch45-end",
          "effects": {
            "time": 10
          }
        },
        "ch45-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch46",
      "number": "46",
      "title": "请求体上限",
      "tagline": "有人往注册接口 POST 了一个 300MB 的 JSON，服务器内存直接 OOM。",
      "goal": "给请求体加上合理的大小限制，别让大请求拖垮服务。",
      "status": "ready",
      "minutes": 110,
      "start": "ch46-001",
      "complete": {
        "title": "过关：请求体上限",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch46-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "请求体上限",
          "lines": [
            [
              "err",
              "500 Internal Server Error"
            ],
            [
              "dim",
              "（一个 300MB 的 JSON）"
            ]
          ]
        },
        "ch46-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "请求体上限",
          "lines": [
            [
              "ok",
              "Router::new().route('/api/register', post(register))"
            ],
            [
              "ok",
              "    .layer(DefaultBodyLimit::max(64 * 1024));"
            ]
          ]
        },
        "ch46-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "请求体上限",
          "lines": [
            [
              "warn",
              "413 Payload Too Large"
            ],
            [
              "dim",
              "（提前拒绝）"
            ]
          ]
        }
      },
      "nodes": {
        "ch46-001": {
          "speaker": "narrator",
          "text": "有人往注册接口 POST 了一个 300MB 的 JSON，服务器内存直接 OOM。\n问题就摆在眼前。",
          "next": "ch46-002",
          "effects": {
            "time": 10
          }
        },
        "ch46-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：给请求体加上合理的大小限制，别让大请求拖垮服务。",
          "next": "ch46-003",
          "effects": {
            "time": 10
          }
        },
        "ch46-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch46-004",
          "effects": {
            "time": 10
          }
        },
        "ch46-004": {
          "speaker": "narrator",
          "text": "注册接口该不该限制请求体大小，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `DefaultBodyLimit::max(64 * 1024)` 之类的中间件限制大小，超限返回 413",
              "next": "ch46-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `DefaultBodyLimit::max(64 * 1024)` 之类的中间件限制大小，超限返回 413",
              "why": "注册接口的请求体本来就小，提前限制能挡住超大输入，也减少内存和带宽浪费。"
            },
            {
              "text": "不限制，axum 默认会处理",
              "next": "ch46-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：不限制，axum 默认会处理",
              "why": "框架默认的限制很宽松，大请求在解析前就占掉大量内存，几个并发就能把服务拖慢。"
            },
            {
              "text": "把限制设成 1GB，以免误伤上传功能",
              "next": "ch46-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把限制设成 1GB，以免误伤上传功能",
              "why": "注册接口根本不需要 1GB，真需要上传应该走单独接口并做流式处理。"
            }
          ]
        },
        "ch46-005a": {
          "speaker": "narrator",
          "text": "你选了：用 `DefaultBodyLimit::max(64 * 1024)` 之类的中间件限制大小，超限返回 413。\n这一步稳住了。",
          "next": "ch46-007",
          "effects": {
            "time": 10
          }
        },
        "ch46-005b": {
          "speaker": "narrator",
          "text": "你选了：不限制，axum 默认会处理。\n当时看着挺合理，代价很快就来了。",
          "next": "ch46-007",
          "effects": {
            "time": 10
          }
        },
        "ch46-005c": {
          "speaker": "narrator",
          "text": "你选了：把限制设成 1GB，以免误伤上传功能。\n当时看着挺合理，代价很快就来了。",
          "next": "ch46-007",
          "effects": {
            "time": 10
          }
        },
        "ch46-007": {
          "speaker": "narrator",
          "text": "图片上传接口也需要传文件，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "单独设一个较宽松的上限，并且流式写入磁盘或对象存储，不在内存里攒整个文件",
              "next": "ch46-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：单独设一个较宽松的上限，并且流式写入磁盘或对象存储，不在内存里攒整个文件",
              "why": "流式处理让内存占用和文件大小无关，多个并发上传也不会把内存打满。"
            },
            {
              "text": "上传接口也用默认的小限制",
              "next": "ch46-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：上传接口也用默认的小限制",
              "why": "稍微大一点的照片就会被 413 拒绝，功能直接不可用。"
            },
            {
              "text": "允许上传但一次性读进 `Vec<u8>` 再处理",
              "next": "ch46-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：允许上传但一次性读进 `Vec<u8>` 再处理",
              "why": "大文件一次性进内存，几个并发就能把服务 OOM。"
            }
          ]
        },
        "ch46-008a": {
          "speaker": "narrator",
          "text": "你选了：单独设一个较宽松的上限，并且流式写入磁盘或对象存储，不在内存里攒整个文件。\n这一步稳住了。",
          "next": "ch46-010",
          "effects": {
            "time": 10
          }
        },
        "ch46-008b": {
          "speaker": "narrator",
          "text": "你选了：上传接口也用默认的小限制。\n当时看着挺合理，代价很快就来了。",
          "next": "ch46-010",
          "effects": {
            "time": 10
          }
        },
        "ch46-008c": {
          "speaker": "narrator",
          "text": "你选了：允许上传但一次性读进 `Vec<u8>` 再处理。\n当时看着挺合理，代价很快就来了。",
          "next": "ch46-010",
          "effects": {
            "time": 10
          }
        },
        "ch46-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch46-end",
          "effects": {
            "time": 10
          }
        },
        "ch46-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch47",
      "number": "47",
      "title": "反序列化宽松",
      "tagline": "客户端多传了一个 `is_admin: true`，你惊讶地发现用户真的变成了管理员。",
      "goal": "控制反序列化行为，别让多余字段或类型混淆混进业务逻辑。",
      "status": "ready",
      "minutes": 110,
      "start": "ch47-001",
      "complete": {
        "title": "过关：反序列化宽松",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch47-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "反序列化宽松",
          "lines": [
            [
              "out",
              "struct RegisterInput {"
            ],
            [
              "out",
              "    name: String,"
            ],
            [
              "err",
              "    is_admin: Option<bool>,"
            ]
          ]
        },
        "ch47-004": {
          "app": "log",
          "badge": "LOG",
          "title": "反序列化宽松",
          "lines": [
            [
              "warn",
              "user registered: role=admin"
            ],
            [
              "dim",
              "（谁传的 is_admin？）"
            ]
          ]
        },
        "ch47-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "反序列化宽松",
          "lines": [
            [
              "warn",
              "400 Bad Request"
            ],
            [
              "out",
              "{\"error\":\"unknown field: is_admin\"}"
            ]
          ]
        }
      },
      "nodes": {
        "ch47-001": {
          "speaker": "narrator",
          "text": "客户端多传了一个 `is_admin: true`，你惊讶地发现用户真的变成了管理员。\n问题就摆在眼前。",
          "next": "ch47-002",
          "effects": {
            "time": 10
          }
        },
        "ch47-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：控制反序列化行为，别让多余字段或类型混淆混进业务逻辑。",
          "next": "ch47-003",
          "effects": {
            "time": 10
          }
        },
        "ch47-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch47-004",
          "effects": {
            "time": 10
          }
        },
        "ch47-004": {
          "speaker": "narrator",
          "text": "请求体解析出多余的 `is_admin` 字段，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "定义专门的输入结构体只包含允许的字段，敏感字段由服务端决定",
              "next": "ch47-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：定义专门的输入结构体只包含允许的字段，敏感字段由服务端决定",
              "why": "输入结构体就是白名单，没写进去的字段不会进入业务逻辑，权限字段永远不该由客户端决定。"
            },
            {
              "text": "直接复用数据库的 `User` 结构体接请求体",
              "next": "ch47-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接复用数据库的 `User` 结构体接请求体",
              "why": "数据库模型往往包含 `id`、`role`、`password_hash`，客户端能传的字段比你想象的多。"
            },
            {
              "text": "解析后手动把 `is_admin` 设回 false",
              "next": "ch47-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：解析后手动把 `is_admin` 设回 false",
              "why": "逐个字段防漏迟早漏一个，输入白名单结构体才是根本解法。"
            }
          ]
        },
        "ch47-005a": {
          "speaker": "narrator",
          "text": "你选了：定义专门的输入结构体只包含允许的字段，敏感字段由服务端决定。\n这一步稳住了。",
          "next": "ch47-007",
          "effects": {
            "time": 10
          }
        },
        "ch47-005b": {
          "speaker": "narrator",
          "text": "你选了：直接复用数据库的 `User` 结构体接请求体。\n当时看着挺合理，代价很快就来了。",
          "next": "ch47-007",
          "effects": {
            "time": 10
          }
        },
        "ch47-005c": {
          "speaker": "narrator",
          "text": "你选了：解析后手动把 `is_admin` 设回 false。\n当时看着挺合理，代价很快就来了。",
          "next": "ch47-007",
          "effects": {
            "time": 10
          }
        },
        "ch47-007": {
          "speaker": "narrator",
          "text": "`serde` 默认忽略未知字段，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在输入结构体上加 `#[serde(deny_unknown_fields)]`，客户端拼错字段时立即报错",
              "next": "ch47-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：在输入结构体上加 `#[serde(deny_unknown_fields)]`，客户端拼错字段时立即报错",
              "why": "拼错的字段如果被静默忽略，客户端以为设置成功了，排查起来非常费劲。"
            },
            {
              "text": "保持默认忽略，接口更兼容",
              "next": "ch47-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：保持默认忽略，接口更兼容",
              "why": "字段名写错时请求照样 200，用户以为改好了，实际什么都没变。"
            },
            {
              "text": "改成严格模式但只在生产环境开启",
              "next": "ch47-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：改成严格模式但只在生产环境开启",
              "why": "本地测试一路绿灯，上线才炸，正好在最不该出问题的时候出问题。"
            }
          ]
        },
        "ch47-008a": {
          "speaker": "narrator",
          "text": "你选了：在输入结构体上加 `#[serde(deny_unknown_fields)]`，客户端拼错字段时立即报错。\n这一步稳住了。",
          "next": "ch47-010",
          "effects": {
            "time": 10
          }
        },
        "ch47-008b": {
          "speaker": "narrator",
          "text": "你选了：保持默认忽略，接口更兼容。\n当时看着挺合理，代价很快就来了。",
          "next": "ch47-010",
          "effects": {
            "time": 10
          }
        },
        "ch47-008c": {
          "speaker": "narrator",
          "text": "你选了：改成严格模式但只在生产环境开启。\n当时看着挺合理，代价很快就来了。",
          "next": "ch47-010",
          "effects": {
            "time": 10
          }
        },
        "ch47-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch47-end",
          "effects": {
            "time": 10
          }
        },
        "ch47-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch48",
      "number": "48",
      "title": "状态码",
      "tagline": "创建成功你返回了 200，删除成功返回了 200 带空 body，前端分不清到底成没成。",
      "goal": "用对 HTTP 状态码，让接口语义清楚。",
      "status": "ready",
      "minutes": 110,
      "start": "ch48-001",
      "complete": {
        "title": "过关：状态码",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch48-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "状态码",
          "lines": [
            [
              "out",
              "HTTP/1.1 200 OK"
            ],
            [
              "dim",
              "（创建成功却返回 200）"
            ]
          ]
        },
        "ch48-004": {
          "app": "browser",
          "badge": "WEB",
          "title": "状态码",
          "lines": [
            [
              "ok",
              "HTTP/1.1 201 Created"
            ],
            [
              "ok",
              "Location: /api/users/42"
            ]
          ]
        },
        "ch48-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "状态码",
          "lines": [
            [
              "warn",
              "HTTP/1.1 404 Not Found"
            ],
            [
              "out",
              "{\"error\":\"user not found\"}"
            ]
          ]
        }
      },
      "nodes": {
        "ch48-001": {
          "speaker": "narrator",
          "text": "创建成功你返回了 200，删除成功返回了 200 带空 body，前端分不清到底成没成。\n问题就摆在眼前。",
          "next": "ch48-002",
          "effects": {
            "time": 10
          }
        },
        "ch48-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用对 HTTP 状态码，让接口语义清楚。",
          "next": "ch48-003",
          "effects": {
            "time": 10
          }
        },
        "ch48-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch48-004",
          "effects": {
            "time": 10
          }
        },
        "ch48-004": {
          "speaker": "narrator",
          "text": "创建资源成功的响应，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "返回 `201 Created`，并在 `Location` 头里给出新资源地址",
              "next": "ch48-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：返回 `201 Created`，并在 `Location` 头里给出新资源地址",
              "why": "201 明确表示创建成功，`Location` 让客户端知道去哪里找新资源，符合 REST 约定。"
            },
            {
              "text": "返回 `200 OK`，反正成功了",
              "next": "ch48-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：返回 `200 OK`，反正成功了",
              "why": "200 表示“请求成功”但不区分创建还是查询，客户端无法自动处理后续跳转。"
            },
            {
              "text": "返回 `202 Accepted`，以后再说",
              "next": "ch48-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：返回 `202 Accepted`，以后再说",
              "why": "202 表示异步处理还没完成，你的接口明明已经写库了，反而误导客户端轮询。"
            }
          ]
        },
        "ch48-005a": {
          "speaker": "narrator",
          "text": "你选了：返回 `201 Created`，并在 `Location` 头里给出新资源地址。\n这一步稳住了。",
          "next": "ch48-007",
          "effects": {
            "time": 10
          }
        },
        "ch48-005b": {
          "speaker": "narrator",
          "text": "你选了：返回 `200 OK`，反正成功了。\n当时看着挺合理，代价很快就来了。",
          "next": "ch48-007",
          "effects": {
            "time": 10
          }
        },
        "ch48-005c": {
          "speaker": "narrator",
          "text": "你选了：返回 `202 Accepted`，以后再说。\n当时看着挺合理，代价很快就来了。",
          "next": "ch48-007",
          "effects": {
            "time": 10
          }
        },
        "ch48-007": {
          "speaker": "narrator",
          "text": "参数校验失败和资源不存在，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "参数格式错误返回 `400`，字段语义错误返回 `422`，资源不存在返回 `404`",
              "next": "ch48-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：参数格式错误返回 `400`，字段语义错误返回 `422`，资源不存在返回 `404`",
              "why": "不同错误对应不同状态码，客户端和监控才能区分“请求错了”和“没找到”。"
            },
            {
              "text": "全部返回 `500`，反正都是失败",
              "next": "ch48-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：全部返回 `500`，反正都是失败",
              "why": "500 表示服务器故障，会触发告警、误导排查，客户端也不知道该不该重试。"
            },
            {
              "text": "全部返回 `200`，在 body 里放 `success: false`",
              "next": "ch48-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：全部返回 `200`，在 body 里放 `success: false`",
              "why": "HTTP 层看起来一切正常，代理、缓存、监控都以为请求成功，错误被埋进 body。"
            }
          ]
        },
        "ch48-008a": {
          "speaker": "narrator",
          "text": "你选了：参数格式错误返回 `400`，字段语义错误返回 `422`，资源不存在返回 `404`。\n这一步稳住了。",
          "next": "ch48-010",
          "effects": {
            "time": 10
          }
        },
        "ch48-008b": {
          "speaker": "narrator",
          "text": "你选了：全部返回 `500`，反正都是失败。\n当时看着挺合理，代价很快就来了。",
          "next": "ch48-010",
          "effects": {
            "time": 10
          }
        },
        "ch48-008c": {
          "speaker": "narrator",
          "text": "你选了：全部返回 `200`，在 body 里放 `success: false`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch48-010",
          "effects": {
            "time": 10
          }
        },
        "ch48-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch48-end",
          "effects": {
            "time": 10
          }
        },
        "ch48-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch49",
      "number": "49",
      "title": "错误响应",
      "tagline": "接口出错时你把数据库报错原文返回给了客户端，里面带着表名和 SQL 片段。",
      "goal": "统一错误响应格式，对外不泄露内部细节。",
      "status": "ready",
      "minutes": 110,
      "start": "ch49-001",
      "complete": {
        "title": "过关：错误响应",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch49-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "错误响应",
          "lines": [
            [
              "err",
              "relation \"users\" does not exist at character 42"
            ],
            [
              "dim",
              "（表名泄露了）"
            ]
          ]
        },
        "ch49-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "错误响应",
          "lines": [
            [
              "out",
              "#[derive(Serialize)]"
            ],
            [
              "out",
              "struct ErrorBody { code: String, message: String }"
            ]
          ]
        },
        "ch49-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "错误响应",
          "lines": [
            [
              "ok",
              "{\"error\":{\"code\":\"user_not_found\",\"message\":\"user not found\"}}"
            ],
            [
              "dim",
              "（对外只给错误码）"
            ]
          ]
        }
      },
      "nodes": {
        "ch49-001": {
          "speaker": "narrator",
          "text": "接口出错时你把数据库报错原文返回给了客户端，里面带着表名和 SQL 片段。\n问题就摆在眼前。",
          "next": "ch49-002",
          "effects": {
            "time": 10
          }
        },
        "ch49-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：统一错误响应格式，对外不泄露内部细节。",
          "next": "ch49-003",
          "effects": {
            "time": 10
          }
        },
        "ch49-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch49-004",
          "effects": {
            "time": 10
          }
        },
        "ch49-004": {
          "speaker": "narrator",
          "text": "错误响应怎么设计，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "统一 JSON 结构 `{\"error\":{\"code\":\"...\",\"message\":\"...\"}}`，内部细节只写日志",
              "next": "ch49-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：统一 JSON 结构 `{\"error\":{\"code\":\"...\",\"message\":\"...\"}}`，内部细节只写日志",
              "why": "统一结构让客户端好处理；内部细节写日志既方便排查，又不会把表结构、SQL 暴露给攻击者。"
            },
            {
              "text": "直接把 `sqlx::Error` 的 `Display` 返回给客户端",
              "next": "ch49-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接把 `sqlx::Error` 的 `Display` 返回给客户端",
              "why": "错误信息里常有表名、列名、约束名，等于把数据库结构送给攻击者。"
            },
            {
              "text": "把堆栈信息也一起返回，方便调试",
              "next": "ch49-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把堆栈信息也一起返回，方便调试",
              "why": "堆栈暴露代码路径、依赖版本和服务器路径，是攻击者最喜欢的情报。"
            }
          ]
        },
        "ch49-005a": {
          "speaker": "narrator",
          "text": "你选了：统一 JSON 结构 `{\"error\":{\"code\":\"...\",\"message\":\"...\"}}`，内部细节只写日志。\n这一步稳住了。",
          "next": "ch49-007",
          "effects": {
            "time": 10
          }
        },
        "ch49-005b": {
          "speaker": "narrator",
          "text": "你选了：直接把 `sqlx::Error` 的 `Display` 返回给客户端。\n当时看着挺合理，代价很快就来了。",
          "next": "ch49-007",
          "effects": {
            "time": 10
          }
        },
        "ch49-005c": {
          "speaker": "narrator",
          "text": "你选了：把堆栈信息也一起返回，方便调试。\n当时看着挺合理，代价很快就来了。",
          "next": "ch49-007",
          "effects": {
            "time": 10
          }
        },
        "ch49-007": {
          "speaker": "narrator",
          "text": "客户端要能区分错误类型，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在错误体里给稳定的错误码（如 `user_not_found`），文案可读但不依赖它做判断",
              "next": "ch49-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：在错误体里给稳定的错误码（如 `user_not_found`），文案可读但不依赖它做判断",
              "why": "错误码是稳定契约，文案以后改字不会破坏客户端逻辑；人读文案、程序读错误码。"
            },
            {
              "text": "让客户端匹配错误文案字符串",
              "next": "ch49-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：让客户端匹配错误文案字符串",
              "why": "改一个标点就会让客户端判断失效，而且多语言文案根本没法匹配。"
            },
            {
              "text": "用 HTTP 状态码区分所有错误",
              "next": "ch49-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 HTTP 状态码区分所有错误",
              "why": "状态码只有几十个，业务错误有几百种，根本装不下。"
            }
          ]
        },
        "ch49-008a": {
          "speaker": "narrator",
          "text": "你选了：在错误体里给稳定的错误码（如 `user_not_found`），文案可读但不依赖它做判断。\n这一步稳住了。",
          "next": "ch49-010",
          "effects": {
            "time": 10
          }
        },
        "ch49-008b": {
          "speaker": "narrator",
          "text": "你选了：让客户端匹配错误文案字符串。\n当时看着挺合理，代价很快就来了。",
          "next": "ch49-010",
          "effects": {
            "time": 10
          }
        },
        "ch49-008c": {
          "speaker": "narrator",
          "text": "你选了：用 HTTP 状态码区分所有错误。\n当时看着挺合理，代价很快就来了。",
          "next": "ch49-010",
          "effects": {
            "time": 10
          }
        },
        "ch49-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch49-end",
          "effects": {
            "time": 10
          }
        },
        "ch49-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch50",
      "number": "50",
      "title": "跨域配置",
      "tagline": "前端调接口被浏览器拦下，你在 `Access-Control-Allow-Origin` 里随手写了 `*`，Cookie 却带不上。",
      "goal": "正确配置 CORS，别用通配符把安全边界抹平。",
      "status": "ready",
      "minutes": 110,
      "start": "ch50-001",
      "complete": {
        "title": "过关：跨域配置",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch50-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "跨域配置",
          "lines": [
            [
              "err",
              "Access to fetch has been blocked by CORS policy"
            ],
            [
              "dim",
              "（Origin 不匹配）"
            ]
          ]
        },
        "ch50-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "跨域配置",
          "lines": [
            [
              "ok",
              "CorsLayer::new()"
            ],
            [
              "ok",
              "    .allow_origin('https://app.example.com')"
            ],
            [
              "dim",
              "    .allow_credentials(true)"
            ]
          ]
        },
        "ch50-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "跨域配置",
          "lines": [
            [
              "ok",
              "Access-Control-Allow-Origin: https://app.example.com"
            ],
            [
              "dim",
              "（精确匹配）"
            ]
          ]
        }
      },
      "nodes": {
        "ch50-001": {
          "speaker": "narrator",
          "text": "前端调接口被浏览器拦下，你在 `Access-Control-Allow-Origin` 里随手写了 `*`，Cookie 却带不上。\n问题就摆在眼前。",
          "next": "ch50-002",
          "effects": {
            "time": 10
          }
        },
        "ch50-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确配置 CORS，别用通配符把安全边界抹平。",
          "next": "ch50-003",
          "effects": {
            "time": 10
          }
        },
        "ch50-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch50-004",
          "effects": {
            "time": 10
          }
        },
        "ch50-004": {
          "speaker": "narrator",
          "text": "前端域名要访问后端，CORS 怎么配，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "只允许明确列出的前端域名，允许的方法和头也逐个列出",
              "next": "ch50-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：只允许明确列出的前端域名，允许的方法和头也逐个列出",
              "why": "白名单让只有你自己的站点能跨域调用，攻击者从别的域名发请求会被浏览器拦下。"
            },
            {
              "text": "`allow_origin(Any)` 全部放行，开发方便",
              "next": "ch50-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：`allow_origin(Any)` 全部放行，开发方便",
              "why": "任何网站都能带着用户的 Cookie 调用你的接口，等于把 CSRF 的大门敞开。"
            },
            {
              "text": "把前端也部署到后端同一个域名下就省事了",
              "next": "ch50-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把前端也部署到后端同一个域名下就省事了",
              "why": "同源能省掉 CORS，但往往做不到；前端在 CDN、后端在 API 域名是常态。"
            }
          ]
        },
        "ch50-005a": {
          "speaker": "narrator",
          "text": "你选了：只允许明确列出的前端域名，允许的方法和头也逐个列出。\n这一步稳住了。",
          "next": "ch50-007",
          "effects": {
            "time": 10
          }
        },
        "ch50-005b": {
          "speaker": "narrator",
          "text": "你选了：`allow_origin(Any)` 全部放行，开发方便。\n当时看着挺合理，代价很快就来了。",
          "next": "ch50-007",
          "effects": {
            "time": 10
          }
        },
        "ch50-005c": {
          "speaker": "narrator",
          "text": "你选了：把前端也部署到后端同一个域名下就省事了。\n当时看着挺合理，代价很快就来了。",
          "next": "ch50-007",
          "effects": {
            "time": 10
          }
        },
        "ch50-007": {
          "speaker": "narrator",
          "text": "登录态用 Cookie，跨域请求却带不上，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "后端设 `credentials` 为 true 并返回明确的 `Access-Control-Allow-Origin`，前端 `fetch` 带 `credentials: 'include'`",
              "next": "ch50-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：后端设 `credentials` 为 true 并返回明确的 `Access-Control-Allow-Origin`，前端 `fetch` 带 `credentials: 'include'`",
              "why": "浏览器规定带凭证的跨域请求不能用通配符 Origin，必须精确匹配；两端同时声明才会发送 Cookie。"
            },
            {
              "text": "保留 `*` 同时打开 `allow_credentials(true)`，看看能不能过",
              "next": "ch50-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：保留 `*` 同时打开 `allow_credentials(true)`，看看能不能过",
              "why": "浏览器会直接拒绝这种组合，响应头根本不会被接受，调试半天还以为代码错了。"
            },
            {
              "text": "把 Token 放 URL 参数里绕过 Cookie 限制",
              "next": "ch50-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 Token 放 URL 参数里绕过 Cookie 限制",
              "why": "URL 里的令牌会进日志、历史记录和 Referer 头，泄露面比 Cookie 大得多。"
            }
          ]
        },
        "ch50-008a": {
          "speaker": "narrator",
          "text": "你选了：后端设 `credentials` 为 true 并返回明确的 `Access-Control-Allow-Origin`，前端 `fetch` 带 `credentials: 'include'`。\n这一步稳住了。",
          "next": "ch50-010",
          "effects": {
            "time": 10
          }
        },
        "ch50-008b": {
          "speaker": "narrator",
          "text": "你选了：保留 `*` 同时打开 `allow_credentials(true)`，看看能不能过。\n当时看着挺合理，代价很快就来了。",
          "next": "ch50-010",
          "effects": {
            "time": 10
          }
        },
        "ch50-008c": {
          "speaker": "narrator",
          "text": "你选了：把 Token 放 URL 参数里绕过 Cookie 限制。\n当时看着挺合理，代价很快就来了。",
          "next": "ch50-010",
          "effects": {
            "time": 10
          }
        },
        "ch50-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch50-end",
          "effects": {
            "time": 10
          }
        },
        "ch50-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch51",
      "number": "51",
      "title": "Cookie 属性",
      "tagline": "安全扫描提示你的会话 Cookie 少了三个属性，XSS 一打就能把登录态偷走。",
      "goal": "给会话 Cookie 配好 HttpOnly、Secure 和 SameSite。",
      "status": "ready",
      "minutes": 110,
      "start": "ch51-001",
      "complete": {
        "title": "过关：Cookie 属性",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch51-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "Cookie 属性",
          "lines": [
            [
              "warn",
              "Set-Cookie: session=abc123; Path=/"
            ],
            [
              "dim",
              "（少了三个属性）"
            ]
          ]
        },
        "ch51-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "Cookie 属性",
          "lines": [
            [
              "ok",
              "Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Lax; Path=/"
            ],
            [
              "dim",
              "（三个属性都齐了）"
            ]
          ]
        },
        "ch51-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "Cookie 属性",
          "lines": [
            [
              "ok",
              "Set-Cookie: session=; Max-Age=0; HttpOnly; Secure; SameSite=Lax"
            ],
            [
              "dim",
              "（退出时清理）"
            ]
          ]
        }
      },
      "nodes": {
        "ch51-001": {
          "speaker": "narrator",
          "text": "安全扫描提示你的会话 Cookie 少了三个属性，XSS 一打就能把登录态偷走。\n问题就摆在眼前。",
          "next": "ch51-002",
          "effects": {
            "time": 10
          }
        },
        "ch51-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：给会话 Cookie 配好 HttpOnly、Secure 和 SameSite。",
          "next": "ch51-003",
          "effects": {
            "time": 10
          }
        },
        "ch51-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch51-004",
          "effects": {
            "time": 10
          }
        },
        "ch51-004": {
          "speaker": "narrator",
          "text": "会话 Cookie 怎么设，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "设 `HttpOnly; Secure; SameSite=Lax`（或 Strict），Path 限定到需要的范围",
              "next": "ch51-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：设 `HttpOnly; Secure; SameSite=Lax`（或 Strict），Path 限定到需要的范围",
              "why": "HttpOnly 让脚本读不到 Cookie，Secure 只走 HTTPS，SameSite 减少跨站请求携带，三层一起才安全。"
            },
            {
              "text": "只设 `Secure`，其他先不管",
              "next": "ch51-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只设 `Secure`，其他先不管",
              "why": "XSS 仍然能通过 `document.cookie` 读到会话，跨站请求也照样带上它。"
            },
            {
              "text": "把会话数据存进 `localStorage`，用起来更方便",
              "next": "ch51-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把会话数据存进 `localStorage`，用起来更方便",
              "why": "`localStorage` 任何脚本都能读，一次 XSS 就全泄露，而且不会随请求自动过期。"
            }
          ]
        },
        "ch51-005a": {
          "speaker": "narrator",
          "text": "你选了：设 `HttpOnly; Secure; SameSite=Lax`（或 Strict），Path 限定到需要的范围。\n这一步稳住了。",
          "next": "ch51-007",
          "effects": {
            "time": 10
          }
        },
        "ch51-005b": {
          "speaker": "narrator",
          "text": "你选了：只设 `Secure`，其他先不管。\n当时看着挺合理，代价很快就来了。",
          "next": "ch51-007",
          "effects": {
            "time": 10
          }
        },
        "ch51-005c": {
          "speaker": "narrator",
          "text": "你选了：把会话数据存进 `localStorage`，用起来更方便。\n当时看着挺合理，代价很快就来了。",
          "next": "ch51-007",
          "effects": {
            "time": 10
          }
        },
        "ch51-007": {
          "speaker": "narrator",
          "text": "用户点了“退出登录”，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "服务端失效会话，并用同样的属性清掉 Cookie（`Max-Age=0`）",
              "next": "ch51-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：服务端失效会话，并用同样的属性清掉 Cookie（`Max-Age=0`）",
              "why": "只删浏览器里的 Cookie 不够，令牌可能已被复制；服务端失效才是真退出。"
            },
            {
              "text": "前端直接 `localStorage.clear()` 就行",
              "next": "ch51-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：前端直接 `localStorage.clear()` 就行",
              "why": "服务端会话还活着，攻击者手里的令牌仍然有效。"
            },
            {
              "text": "让 Cookie 自然过期，反正有 Max-Age",
              "next": "ch51-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：让 Cookie 自然过期，反正有 Max-Age",
              "why": "用户点了退出却还能用旧令牌访问，共享电脑上尤其危险。"
            }
          ]
        },
        "ch51-008a": {
          "speaker": "narrator",
          "text": "你选了：服务端失效会话，并用同样的属性清掉 Cookie（`Max-Age=0`）。\n这一步稳住了。",
          "next": "ch51-010",
          "effects": {
            "time": 10
          }
        },
        "ch51-008b": {
          "speaker": "narrator",
          "text": "你选了：前端直接 `localStorage.clear()` 就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch51-010",
          "effects": {
            "time": 10
          }
        },
        "ch51-008c": {
          "speaker": "narrator",
          "text": "你选了：让 Cookie 自然过期，反正有 Max-Age。\n当时看着挺合理，代价很快就来了。",
          "next": "ch51-010",
          "effects": {
            "time": 10
          }
        },
        "ch51-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch51-end",
          "effects": {
            "time": 10
          }
        },
        "ch51-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch52",
      "number": "52",
      "title": "跨站请求伪造",
      "tagline": "用户点开一封邮件里的链接，就莫名其妙转走了一笔钱——你的接口只认 Cookie。",
      "goal": "防止跨站请求伪造，别让别人的网页替你发请求。",
      "status": "ready",
      "minutes": 110,
      "start": "ch52-001",
      "complete": {
        "title": "过关：跨站请求伪造",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch52-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "跨站请求伪造",
          "lines": [
            [
              "warn",
              "POST /api/transfer 200"
            ],
            [
              "dim",
              "（来自一个陌生网页）"
            ]
          ]
        },
        "ch52-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "跨站请求伪造",
          "lines": [
            [
              "ok",
              "SameSite=Lax"
            ],
            [
              "ok",
              "X-CSRF-Token: 8f3a..."
            ]
          ]
        },
        "ch52-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "跨站请求伪造",
          "lines": [
            [
              "err",
              "403 Forbidden"
            ],
            [
              "out",
              "{\"error\":\"csrf token missing\"}"
            ]
          ]
        }
      },
      "nodes": {
        "ch52-001": {
          "speaker": "narrator",
          "text": "用户点开一封邮件里的链接，就莫名其妙转走了一笔钱——你的接口只认 Cookie。\n问题就摆在眼前。",
          "next": "ch52-002",
          "effects": {
            "time": 10
          }
        },
        "ch52-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：防止跨站请求伪造，别让别人的网页替你发请求。",
          "next": "ch52-003",
          "effects": {
            "time": 10
          }
        },
        "ch52-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch52-004",
          "effects": {
            "time": 10
          }
        },
        "ch52-004": {
          "speaker": "narrator",
          "text": "Cookie 会话的写接口怎么防 CSRF，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `SameSite=Lax/Strict`，并对写操作校验 CSRF Token 或要求自定义请求头",
              "next": "ch52-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `SameSite=Lax/Strict`，并对写操作校验 CSRF Token 或要求自定义请求头",
              "why": "跨站表单无法携带自定义头和未知 Token，两层校验让伪造请求无法通过。"
            },
            {
              "text": "只检查 `Origin` 头，其他不管",
              "next": "ch52-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只检查 `Origin` 头，其他不管",
              "why": "老浏览器或某些客户端可能不发 Origin，单靠它会有漏网之鱼。"
            },
            {
              "text": "接口只接受 POST 就够了",
              "next": "ch52-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：接口只接受 POST 就够了",
              "why": "跨站表单照样能 POST，方法不是防护。"
            }
          ]
        },
        "ch52-005a": {
          "speaker": "narrator",
          "text": "你选了：用 `SameSite=Lax/Strict`，并对写操作校验 CSRF Token 或要求自定义请求头。\n这一步稳住了。",
          "next": "ch52-007",
          "effects": {
            "time": 10
          }
        },
        "ch52-005b": {
          "speaker": "narrator",
          "text": "你选了：只检查 `Origin` 头，其他不管。\n当时看着挺合理，代价很快就来了。",
          "next": "ch52-007",
          "effects": {
            "time": 10
          }
        },
        "ch52-005c": {
          "speaker": "narrator",
          "text": "你选了：接口只接受 POST 就够了。\n当时看着挺合理，代价很快就来了。",
          "next": "ch52-007",
          "effects": {
            "time": 10
          }
        },
        "ch52-007": {
          "speaker": "narrator",
          "text": "用 Bearer Token 的 API 需要 CSRF 防护吗，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "Token 放 `Authorization` 头，不依赖 Cookie，天然不受 CSRF 影响，但仍要防 XSS",
              "next": "ch52-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：Token 放 `Authorization` 头，不依赖 Cookie，天然不受 CSRF 影响，但仍要防 XSS",
              "why": "CSRF 利用的是浏览器自动携带 Cookie，`Authorization` 头必须由脚本显式设置，跨站页面做不到。"
            },
            {
              "text": "也把 Token 存进 Cookie，方便前后端共用",
              "next": "ch52-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：也把 Token 存进 Cookie，方便前后端共用",
              "why": "存进 Cookie 又把 CSRF 风险带了回来，还失去了 Bearer 的优势。"
            },
            {
              "text": "Token 放在 `localStorage` 里，绝对安全",
              "next": "ch52-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：Token 放在 `localStorage` 里，绝对安全",
              "why": "`localStorage` 不防 XSS，脚本一注入就能把令牌读走。"
            }
          ]
        },
        "ch52-008a": {
          "speaker": "narrator",
          "text": "你选了：Token 放 `Authorization` 头，不依赖 Cookie，天然不受 CSRF 影响，但仍要防 XSS。\n这一步稳住了。",
          "next": "ch52-010",
          "effects": {
            "time": 10
          }
        },
        "ch52-008b": {
          "speaker": "narrator",
          "text": "你选了：也把 Token 存进 Cookie，方便前后端共用。\n当时看着挺合理，代价很快就来了。",
          "next": "ch52-010",
          "effects": {
            "time": 10
          }
        },
        "ch52-008c": {
          "speaker": "narrator",
          "text": "你选了：Token 放在 `localStorage` 里，绝对安全。\n当时看着挺合理，代价很快就来了。",
          "next": "ch52-010",
          "effects": {
            "time": 10
          }
        },
        "ch52-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch52-end",
          "effects": {
            "time": 10
          }
        },
        "ch52-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch53",
      "number": "53",
      "title": "输出转义",
      "tagline": "用户把昵称改成 `<img src=x onerror=alert(1)>`，你的评论页开始弹窗。",
      "goal": "按输出上下文转义，别把用户输入原样拼进 HTML。",
      "status": "ready",
      "minutes": 110,
      "start": "ch53-001",
      "complete": {
        "title": "过关：输出转义",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch53-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "输出转义",
          "lines": [
            [
              "warn",
              "评论: <img src=x onerror=alert(1)>"
            ],
            [
              "dim",
              "（页面开始弹窗）"
            ]
          ]
        },
        "ch53-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "输出转义",
          "lines": [
            [
              "ok",
              "el.textContent = comment;"
            ],
            [
              "dim",
              "（不解析标签）"
            ]
          ]
        },
        "ch53-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "输出转义",
          "lines": [
            [
              "ok",
              "评论: &lt;img src=x onerror=alert(1)&gt;"
            ],
            [
              "dim",
              "（原样显示为文本）"
            ]
          ]
        }
      },
      "nodes": {
        "ch53-001": {
          "speaker": "narrator",
          "text": "用户把昵称改成 `<img src=x onerror=alert(1)>`，你的评论页开始弹窗。\n问题就摆在眼前。",
          "next": "ch53-002",
          "effects": {
            "time": 10
          }
        },
        "ch53-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：按输出上下文转义，别把用户输入原样拼进 HTML。",
          "next": "ch53-003",
          "effects": {
            "time": 10
          }
        },
        "ch53-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch53-004",
          "effects": {
            "time": 10
          }
        },
        "ch53-004": {
          "speaker": "narrator",
          "text": "页面渲染用户输入的内容，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "模板默认开启自动转义，需要富文本时用白名单过滤（如 `ammonia`）",
              "next": "ch53-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：模板默认开启自动转义，需要富文本时用白名单过滤（如 `ammonia`）",
              "why": "不同上下文（HTML、属性、JS）转义规则不同，模板自动转义覆盖大多数场景，富文本再用白名单过滤。"
            },
            {
              "text": "把用户输入用 `|safe` 原样输出，省得显示不对",
              "next": "ch53-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把用户输入用 `|safe` 原样输出，省得显示不对",
              "why": "`|safe` 关掉了转义，用户输入里的脚本会在所有访问者浏览器里执行。"
            },
            {
              "text": "手动把 `<` 和 `>` 替换成实体，其他不管",
              "next": "ch53-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：手动把 `<` 和 `>` 替换成实体，其他不管",
              "why": "属性上下文里的引号、JS 上下文里的闭合标签照样能注入，手动替换很容易漏。"
            }
          ]
        },
        "ch53-005a": {
          "speaker": "narrator",
          "text": "你选了：模板默认开启自动转义，需要富文本时用白名单过滤（如 `ammonia`）。\n这一步稳住了。",
          "next": "ch53-007",
          "effects": {
            "time": 10
          }
        },
        "ch53-005b": {
          "speaker": "narrator",
          "text": "你选了：把用户输入用 `|safe` 原样输出，省得显示不对。\n当时看着挺合理，代价很快就来了。",
          "next": "ch53-007",
          "effects": {
            "time": 10
          }
        },
        "ch53-005c": {
          "speaker": "narrator",
          "text": "你选了：手动把 `<` 和 `>` 替换成实体，其他不管。\n当时看着挺合理，代价很快就来了。",
          "next": "ch53-007",
          "effects": {
            "time": 10
          }
        },
        "ch53-007": {
          "speaker": "narrator",
          "text": "API 返回 JSON 给前端，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "设置 `Content-Type: application/json`，前端用 `textContent` 而不是 `innerHTML` 渲染",
              "next": "ch53-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：设置 `Content-Type: application/json`，前端用 `textContent` 而不是 `innerHTML` 渲染",
              "why": "JSON 响应头防止浏览器把它当 HTML 解析；`textContent` 天然不解析标签。"
            },
            {
              "text": "前端用 `innerHTML` 拼接，方便显示富文本",
              "next": "ch53-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：前端用 `innerHTML` 拼接，方便显示富文本",
              "why": "`innerHTML` 会解析标签和事件属性，用户输入直接变成可执行 HTML。"
            },
            {
              "text": "给 API 加 CORS 允许所有来源，防止出问题",
              "next": "ch53-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：给 API 加 CORS 允许所有来源，防止出问题",
              "why": "CORS 管的是跨域读取，和 XSS 是两回事，放开来源反而扩大风险。"
            }
          ]
        },
        "ch53-008a": {
          "speaker": "narrator",
          "text": "你选了：设置 `Content-Type: application/json`，前端用 `textContent` 而不是 `innerHTML` 渲染。\n这一步稳住了。",
          "next": "ch53-010",
          "effects": {
            "time": 10
          }
        },
        "ch53-008b": {
          "speaker": "narrator",
          "text": "你选了：前端用 `innerHTML` 拼接，方便显示富文本。\n当时看着挺合理，代价很快就来了。",
          "next": "ch53-010",
          "effects": {
            "time": 10
          }
        },
        "ch53-008c": {
          "speaker": "narrator",
          "text": "你选了：给 API 加 CORS 允许所有来源，防止出问题。\n当时看着挺合理，代价很快就来了。",
          "next": "ch53-010",
          "effects": {
            "time": 10
          }
        },
        "ch53-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch53-end",
          "effects": {
            "time": 10
          }
        },
        "ch53-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch54",
      "number": "54",
      "title": "路径穿越",
      "tagline": "下载接口 `/files?name=../../etc/passwd` 居然把系统文件读出来了。",
      "goal": "安全地按文件名提供文件，别让 `../` 跑出目录。",
      "status": "ready",
      "minutes": 110,
      "start": "ch54-001",
      "complete": {
        "title": "过关：路径穿越",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch54-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "路径穿越",
          "lines": [
            [
              "warn",
              "GET /files?name=../../etc/passwd"
            ],
            [
              "err",
              "root:x:0:0:root:/root:/bin/bash"
            ]
          ]
        },
        "ch54-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "路径穿越",
          "lines": [
            [
              "ok",
              "let path = root.join(name);"
            ],
            [
              "ok",
              "if !path.starts_with(&root) { return Err(Forbidden); }"
            ]
          ]
        },
        "ch54-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "路径穿越",
          "lines": [
            [
              "warn",
              "403 Forbidden"
            ],
            [
              "dim",
              "（越界被拦住）"
            ]
          ]
        }
      },
      "nodes": {
        "ch54-001": {
          "speaker": "narrator",
          "text": "下载接口 `/files?name=../../etc/passwd` 居然把系统文件读出来了。\n问题就摆在眼前。",
          "next": "ch54-002",
          "effects": {
            "time": 10
          }
        },
        "ch54-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：安全地按文件名提供文件，别让 `../` 跑出目录。",
          "next": "ch54-003",
          "effects": {
            "time": 10
          }
        },
        "ch54-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch54-004",
          "effects": {
            "time": 10
          }
        },
        "ch54-004": {
          "speaker": "narrator",
          "text": "根据文件名读文件，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "规范化路径后确认仍在允许的根目录内，或者只允许文件名不含路径分隔符",
              "next": "ch54-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：规范化路径后确认仍在允许的根目录内，或者只允许文件名不含路径分隔符",
              "why": "`../` 可以跳出目录，必须解析真实路径再校验前缀；更简单的做法是只接受纯文件名。"
            },
            {
              "text": "用字符串 `replace(\"../\", \"\")` 过滤一下就行",
              "next": "ch54-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用字符串 `replace(\"../\", \"\")` 过滤一下就行",
              "why": "`....//` 之类的变形过滤后又会拼出 `../`，字符串黑名单永远有绕过方法。"
            },
            {
              "text": "直接把用户传的路径拼到根目录后面读",
              "next": "ch54-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：直接把用户传的路径拼到根目录后面读",
              "why": "没有任何校验，任何能构造路径的人都能读服务器上任意文件。"
            }
          ]
        },
        "ch54-005a": {
          "speaker": "narrator",
          "text": "你选了：规范化路径后确认仍在允许的根目录内，或者只允许文件名不含路径分隔符。\n这一步稳住了。",
          "next": "ch54-007",
          "effects": {
            "time": 10
          }
        },
        "ch54-005b": {
          "speaker": "narrator",
          "text": "你选了：用字符串 `replace(\"../\", \"\")` 过滤一下就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch54-007",
          "effects": {
            "time": 10
          }
        },
        "ch54-005c": {
          "speaker": "narrator",
          "text": "你选了：直接把用户传的路径拼到根目录后面读。\n当时看着挺合理，代价很快就来了。",
          "next": "ch54-007",
          "effects": {
            "time": 10
          }
        },
        "ch54-007": {
          "speaker": "narrator",
          "text": "文件下载还要防目录列表，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "把文件存在数据库或对象存储里，用 ID 下载，而不是暴露真实文件系统路径",
              "next": "ch54-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：把文件存在数据库或对象存储里，用 ID 下载，而不是暴露真实文件系统路径",
              "why": "用 ID 查找文件天然不受路径穿越影响，还能做权限校验和访问日志。"
            },
            {
              "text": "在目录里放一个 `.htaccess` 禁止列表",
              "next": "ch54-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在目录里放一个 `.htaccess` 禁止列表",
              "why": "这只防列目录，不防知道文件名的路径穿越，换个框架就失效。"
            },
            {
              "text": "把文件名做 MD5 当真实文件名，用户传啥都不影响",
              "next": "ch54-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把文件名做 MD5 当真实文件名，用户传啥都不影响",
              "why": "如果还是用用户传的原始路径去拼，MD5 根本用不上；而且哈希不解决路径拼接问题。"
            }
          ]
        },
        "ch54-008a": {
          "speaker": "narrator",
          "text": "你选了：把文件存在数据库或对象存储里，用 ID 下载，而不是暴露真实文件系统路径。\n这一步稳住了。",
          "next": "ch54-010",
          "effects": {
            "time": 10
          }
        },
        "ch54-008b": {
          "speaker": "narrator",
          "text": "你选了：在目录里放一个 `.htaccess` 禁止列表。\n当时看着挺合理，代价很快就来了。",
          "next": "ch54-010",
          "effects": {
            "time": 10
          }
        },
        "ch54-008c": {
          "speaker": "narrator",
          "text": "你选了：把文件名做 MD5 当真实文件名，用户传啥都不影响。\n当时看着挺合理，代价很快就来了。",
          "next": "ch54-010",
          "effects": {
            "time": 10
          }
        },
        "ch54-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch54-end",
          "effects": {
            "time": 10
          }
        },
        "ch54-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch55",
      "number": "55",
      "title": "服务端请求伪造",
      "tagline": "你的“导入远程图片”功能，被用户填了 `http://169.254.169.254/latest/meta-data/`，云服务器凭据被读走了。",
      "goal": "限制服务端发起的请求，别让服务器替你访问内网。",
      "status": "ready",
      "minutes": 110,
      "start": "ch55-001",
      "complete": {
        "title": "过关：服务端请求伪造",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch55-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "服务端请求伪造",
          "lines": [
            [
              "warn",
              "POST /api/import {url: 'http://169.254.169.254/...'}"
            ],
            [
              "err",
              "ami-id: i-0a1b2c3d"
            ]
          ]
        },
        "ch55-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "服务端请求伪造",
          "lines": [
            [
              "ok",
              "let addrs = lookup_host(host).await?;"
            ],
            [
              "ok",
              "if addrs.any(is_private) { return Err(Forbidden); }"
            ]
          ]
        },
        "ch55-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "服务端请求伪造",
          "lines": [
            [
              "warn",
              "403 Forbidden"
            ],
            [
              "dim",
              "（内网地址被拒绝）"
            ]
          ]
        }
      },
      "nodes": {
        "ch55-001": {
          "speaker": "narrator",
          "text": "你的“导入远程图片”功能，被用户填了 `http://169.254.169.254/latest/meta-data/`，云服务器凭据被读走了。\n问题就摆在眼前。",
          "next": "ch55-002",
          "effects": {
            "time": 10
          }
        },
        "ch55-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：限制服务端发起的请求，别让服务器替你访问内网。",
          "next": "ch55-003",
          "effects": {
            "time": 10
          }
        },
        "ch55-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch55-004",
          "effects": {
            "time": 10
          }
        },
        "ch55-004": {
          "speaker": "narrator",
          "text": "让服务器去抓取用户给的 URL，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "只允许 `https` 和预置的域名白名单，解析 DNS 后拒绝内网/回环/链路本地地址，并禁止重定向",
              "next": "ch55-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：只允许 `https` 和预置的域名白名单，解析 DNS 后拒绝内网/回环/链路本地地址，并禁止重定向",
              "why": "SSRF 利用服务器能访问内网，协议、域名、IP 和重定向四层限制才能封住常见绕过。"
            },
            {
              "text": "检查 URL 字符串里不含 `127.0.0.1` 就行",
              "next": "ch55-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：检查 URL 字符串里不含 `127.0.0.1` 就行",
              "why": "`0x7f000001`、十进制 IP、DNS 重绑定、302 跳转都能绕过字符串检查。"
            },
            {
              "text": "用内网代理转发，服务器不直接请求",
              "next": "ch55-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用内网代理转发，服务器不直接请求",
              "why": "代理仍在你的内网里，只是多一跳，代理能访问的地址照样能被打。"
            }
          ]
        },
        "ch55-005a": {
          "speaker": "narrator",
          "text": "你选了：只允许 `https` 和预置的域名白名单，解析 DNS 后拒绝内网/回环/链路本地地址，并禁止重定向。\n这一步稳住了。",
          "next": "ch55-007",
          "effects": {
            "time": 10
          }
        },
        "ch55-005b": {
          "speaker": "narrator",
          "text": "你选了：检查 URL 字符串里不含 `127.0.0.1` 就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch55-007",
          "effects": {
            "time": 10
          }
        },
        "ch55-005c": {
          "speaker": "narrator",
          "text": "你选了：用内网代理转发，服务器不直接请求。\n当时看着挺合理，代价很快就来了。",
          "next": "ch55-007",
          "effects": {
            "time": 10
          }
        },
        "ch55-007": {
          "speaker": "narrator",
          "text": "导入功能实际需要下载图片，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "改为先上传到对象存储，再让服务端从受控的存储读取，不在线抓任意 URL",
              "next": "ch55-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：改为先上传到对象存储，再让服务端从受控的存储读取，不在线抓任意 URL",
              "why": "把“服务器去抓外部 URL”改成“用户上传到受控存储”，从源头消除了任意请求能力。"
            },
            {
              "text": "让前端下载好图片再传给后端",
              "next": "ch55-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：让前端下载好图片再传给后端",
              "why": "前端下载受浏览器 CORS 限制，体验差；后端仍要校验上传内容，否则等于把 SSRF 换成文件上传漏洞。"
            },
            {
              "text": "允许 `http` 和 `https` 都行，方便用户",
              "next": "ch55-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：允许 `http` 和 `https` 都行，方便用户",
              "why": "`http` 不加密，内网地址也常是 http，放行等于扩大攻击面。"
            }
          ]
        },
        "ch55-008a": {
          "speaker": "narrator",
          "text": "你选了：改为先上传到对象存储，再让服务端从受控的存储读取，不在线抓任意 URL。\n这一步稳住了。",
          "next": "ch55-010",
          "effects": {
            "time": 10
          }
        },
        "ch55-008b": {
          "speaker": "narrator",
          "text": "你选了：让前端下载好图片再传给后端。\n当时看着挺合理，代价很快就来了。",
          "next": "ch55-010",
          "effects": {
            "time": 10
          }
        },
        "ch55-008c": {
          "speaker": "narrator",
          "text": "你选了：允许 `http` 和 `https` 都行，方便用户。\n当时看着挺合理，代价很快就来了。",
          "next": "ch55-010",
          "effects": {
            "time": 10
          }
        },
        "ch55-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch55-end",
          "effects": {
            "time": 10
          }
        },
        "ch55-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch56",
      "number": "56",
      "title": "开放重定向",
      "tagline": "登录成功跳回 `redirect=https://evil.example.com`，用户在你的域名下被带去了钓鱼站。",
      "goal": "安全处理跳转参数，别让登录页变成钓鱼跳板。",
      "status": "ready",
      "minutes": 110,
      "start": "ch56-001",
      "complete": {
        "title": "过关：开放重定向",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch56-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "开放重定向",
          "lines": [
            [
              "warn",
              "https://yourapp.com/login?redirect=https://evil.example.com"
            ],
            [
              "dim",
              "（登录成功后跳走）"
            ]
          ]
        },
        "ch56-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "开放重定向",
          "lines": [
            [
              "ok",
              "fn is_safe_redirect(p: &str) -> bool {"
            ],
            [
              "ok",
              "    p.starts_with('/') && !p.starts_with(\"//\")"
            ],
            [
              "dim",
              "}"
            ]
          ]
        },
        "ch56-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "开放重定向",
          "lines": [
            [
              "ok",
              "https://yourapp.com/dashboard"
            ],
            [
              "dim",
              "（外部地址被丢弃）"
            ]
          ]
        }
      },
      "nodes": {
        "ch56-001": {
          "speaker": "narrator",
          "text": "登录成功跳回 `redirect=https://evil.example.com`，用户在你的域名下被带去了钓鱼站。\n问题就摆在眼前。",
          "next": "ch56-002",
          "effects": {
            "time": 10
          }
        },
        "ch56-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：安全处理跳转参数，别让登录页变成钓鱼跳板。",
          "next": "ch56-003",
          "effects": {
            "time": 10
          }
        },
        "ch56-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch56-004",
          "effects": {
            "time": 10
          }
        },
        "ch56-004": {
          "speaker": "narrator",
          "text": "登录后要跳回原页面，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "只允许站内相对路径（以 `/` 开头且不以 `//` 开头），或用白名单校验完整 URL",
              "next": "ch56-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：只允许站内相对路径（以 `/` 开头且不以 `//` 开头），或用白名单校验完整 URL",
              "why": "限制跳转目标在站内，攻击者就没法把用户带到外部钓鱼站。"
            },
            {
              "text": "直接 `Redirect::to(&query.redirect)`，用户想跳哪就跳哪",
              "next": "ch56-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接 `Redirect::to(&query.redirect)`，用户想跳哪就跳哪",
              "why": "任何人都能构造带钓鱼地址的登录链接，受害者只看到你域名的登录页，防不胜防。"
            },
            {
              "text": "检查 `redirect` 包含你的域名就行",
              "next": "ch56-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：检查 `redirect` 包含你的域名就行",
              "why": "`https://evil.com/?your-domain.com` 这样的字符串也“包含域名”，用 `starts_with` 前必须完整解析。"
            }
          ]
        },
        "ch56-005a": {
          "speaker": "narrator",
          "text": "你选了：只允许站内相对路径（以 `/` 开头且不以 `//` 开头），或用白名单校验完整 URL。\n这一步稳住了。",
          "next": "ch56-007",
          "effects": {
            "time": 10
          }
        },
        "ch56-005b": {
          "speaker": "narrator",
          "text": "你选了：直接 `Redirect::to(&query.redirect)`，用户想跳哪就跳哪。\n当时看着挺合理，代价很快就来了。",
          "next": "ch56-007",
          "effects": {
            "time": 10
          }
        },
        "ch56-005c": {
          "speaker": "narrator",
          "text": "你选了：检查 `redirect` 包含你的域名就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch56-007",
          "effects": {
            "time": 10
          }
        },
        "ch56-007": {
          "speaker": "narrator",
          "text": "页面有跳转参数但用户已登录，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "直接跳转到默认首页或站内路径，并丢弃可疑的外部参数",
              "next": "ch56-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：直接跳转到默认首页或站内路径，并丢弃可疑的外部参数",
              "why": "已登录时无需跳转，忽略外部参数能消除钓鱼链接的利用点。"
            },
            {
              "text": "照样跳，反正用户已经登录了",
              "next": "ch56-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：照样跳，反正用户已经登录了",
              "why": "登录后跳外部站更容易让人放松警惕，用户刚输完密码就被带去钓鱼页。"
            },
            {
              "text": "弹个确认框问用户要不要离开",
              "next": "ch56-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：弹个确认框问用户要不要离开",
              "why": "用户习惯性点确定，确认框不是安全边界，还影响体验。"
            }
          ]
        },
        "ch56-008a": {
          "speaker": "narrator",
          "text": "你选了：直接跳转到默认首页或站内路径，并丢弃可疑的外部参数。\n这一步稳住了。",
          "next": "ch56-010",
          "effects": {
            "time": 10
          }
        },
        "ch56-008b": {
          "speaker": "narrator",
          "text": "你选了：照样跳，反正用户已经登录了。\n当时看着挺合理，代价很快就来了。",
          "next": "ch56-010",
          "effects": {
            "time": 10
          }
        },
        "ch56-008c": {
          "speaker": "narrator",
          "text": "你选了：弹个确认框问用户要不要离开。\n当时看着挺合理，代价很快就来了。",
          "next": "ch56-010",
          "effects": {
            "time": 10
          }
        },
        "ch56-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch56-end",
          "effects": {
            "time": 10
          }
        },
        "ch56-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch57",
      "number": "57",
      "title": "超时设置",
      "tagline": "上游支付接口偶尔卡住，你的请求跟着挂 60 秒，连接池被占满，整站不可用。",
      "goal": "给每个外部调用设超时，别让慢依赖拖死整个服务。",
      "status": "ready",
      "minutes": 110,
      "start": "ch57-001",
      "complete": {
        "title": "过关：超时设置",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch57-001": {
          "app": "log",
          "badge": "LOG",
          "title": "超时设置",
          "lines": [
            [
              "warn",
              "POST /api/pay waiting 60000ms"
            ],
            [
              "err",
              "pool exhausted"
            ]
          ]
        },
        "ch57-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "超时设置",
          "lines": [
            [
              "ok",
              "let client = reqwest::Client::builder()"
            ],
            [
              "ok",
              "    .timeout(Duration::from_secs(5))"
            ],
            [
              "dim",
              "    .build()?;"
            ]
          ]
        },
        "ch57-007": {
          "app": "log",
          "badge": "LOG",
          "title": "超时设置",
          "lines": [
            [
              "warn",
              "POST /api/pay 504 upstream timeout 5002ms"
            ],
            [
              "dim",
              "（快速失败）"
            ]
          ]
        }
      },
      "nodes": {
        "ch57-001": {
          "speaker": "narrator",
          "text": "上游支付接口偶尔卡住，你的请求跟着挂 60 秒，连接池被占满，整站不可用。\n问题就摆在眼前。",
          "next": "ch57-002",
          "effects": {
            "time": 10
          }
        },
        "ch57-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：给每个外部调用设超时，别让慢依赖拖死整个服务。",
          "next": "ch57-003",
          "effects": {
            "time": 10
          }
        },
        "ch57-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch57-004",
          "effects": {
            "time": 10
          }
        },
        "ch57-004": {
          "speaker": "narrator",
          "text": "调用外部 HTTP 接口，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "给 HTTP 客户端设连接超时和总请求超时，超时后返回明确错误并释放资源",
              "next": "ch57-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：给 HTTP 客户端设连接超时和总请求超时，超时后返回明确错误并释放资源",
              "why": "没有超时的请求可能永远占着连接和任务；显式超时让失败快速发生，调用方可以降级或重试。"
            },
            {
              "text": "用默认客户端配置，等它自己返回",
              "next": "ch57-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用默认客户端配置，等它自己返回",
              "why": "很多客户端默认不设总超时，上游卡住时你的请求也一起卡住。"
            },
            {
              "text": "把超时设成 5 分钟，防止误判慢请求",
              "next": "ch57-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把超时设成 5 分钟，防止误判慢请求",
              "why": "5 分钟足够把连接池和线程占满，少量慢请求就能让整站不可用。"
            }
          ]
        },
        "ch57-005a": {
          "speaker": "narrator",
          "text": "你选了：给 HTTP 客户端设连接超时和总请求超时，超时后返回明确错误并释放资源。\n这一步稳住了。",
          "next": "ch57-007",
          "effects": {
            "time": 10
          }
        },
        "ch57-005b": {
          "speaker": "narrator",
          "text": "你选了：用默认客户端配置，等它自己返回。\n当时看着挺合理，代价很快就来了。",
          "next": "ch57-007",
          "effects": {
            "time": 10
          }
        },
        "ch57-005c": {
          "speaker": "narrator",
          "text": "你选了：把超时设成 5 分钟，防止误判慢请求。\n当时看着挺合理，代价很快就来了。",
          "next": "ch57-007",
          "effects": {
            "time": 10
          }
        },
        "ch57-007": {
          "speaker": "narrator",
          "text": "数据库查询偶尔也很慢，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `statement_timeout` 或 `tokio::time::timeout` 给查询设上限，并记录慢查询日志",
              "next": "ch57-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `statement_timeout` 或 `tokio::time::timeout` 给查询设上限，并记录慢查询日志",
              "why": "查询超时既保护服务，也能通过慢查询日志发现缺失的索引或有问题的 SQL。"
            },
            {
              "text": "交给数据库自己处理，不加超时",
              "next": "ch57-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：交给数据库自己处理，不加超时",
              "why": "一条失控的查询能锁住行、拖慢全表，连带所有请求一起变慢。"
            },
            {
              "text": "给所有查询设 1 秒超时，简单粗暴",
              "next": "ch57-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：给所有查询设 1 秒超时，简单粗暴",
              "why": "报表和批量任务正常就需要更久，一刀切会把合法请求也砍掉。"
            }
          ]
        },
        "ch57-008a": {
          "speaker": "narrator",
          "text": "你选了：用 `statement_timeout` 或 `tokio::time::timeout` 给查询设上限，并记录慢查询日志。\n这一步稳住了。",
          "next": "ch57-010",
          "effects": {
            "time": 10
          }
        },
        "ch57-008b": {
          "speaker": "narrator",
          "text": "你选了：交给数据库自己处理，不加超时。\n当时看着挺合理，代价很快就来了。",
          "next": "ch57-010",
          "effects": {
            "time": 10
          }
        },
        "ch57-008c": {
          "speaker": "narrator",
          "text": "你选了：给所有查询设 1 秒超时，简单粗暴。\n当时看着挺合理，代价很快就来了。",
          "next": "ch57-010",
          "effects": {
            "time": 10
          }
        },
        "ch57-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch57-end",
          "effects": {
            "time": 10
          }
        },
        "ch57-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch58",
      "number": "58",
      "title": "重试与退避",
      "tagline": "上游 500 之后你立刻重试，同一秒打了一万次，把对方服务彻底打挂。",
      "goal": "正确实现重试：只重试可重试错误，带退避和抖动。",
      "status": "ready",
      "minutes": 110,
      "start": "ch58-001",
      "complete": {
        "title": "过关：重试与退避",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch58-001": {
          "app": "log",
          "badge": "LOG",
          "title": "重试与退避",
          "lines": [
            [
              "err",
              "upstream 500"
            ],
            [
              "warn",
              "retry 1/3 after 0ms"
            ],
            [
              "warn",
              "retry 2/3 after 0ms"
            ]
          ]
        },
        "ch58-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "重试与退避",
          "lines": [
            [
              "ok",
              "for attempt in 1..=3 {"
            ],
            [
              "ok",
              "    let delay = base * 2u64.pow(attempt) + jitter();"
            ],
            [
              "dim",
              "}"
            ]
          ]
        },
        "ch58-007": {
          "app": "log",
          "badge": "LOG",
          "title": "重试与退避",
          "lines": [
            [
              "ok",
              "upstream 200 after retry 2 (delay 800ms)"
            ],
            [
              "dim",
              "（退避后恢复）"
            ]
          ]
        }
      },
      "nodes": {
        "ch58-001": {
          "speaker": "narrator",
          "text": "上游 500 之后你立刻重试，同一秒打了一万次，把对方服务彻底打挂。\n问题就摆在眼前。",
          "next": "ch58-002",
          "effects": {
            "time": 10
          }
        },
        "ch58-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确实现重试：只重试可重试错误，带退避和抖动。",
          "next": "ch58-003",
          "effects": {
            "time": 10
          }
        },
        "ch58-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch58-004",
          "effects": {
            "time": 10
          }
        },
        "ch58-004": {
          "speaker": "narrator",
          "text": "上游偶尔超时，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "只对超时、429、5xx 重试，最多几次，每次间隔指数增长并加随机抖动",
              "next": "ch58-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：只对超时、429、5xx 重试，最多几次，每次间隔指数增长并加随机抖动",
              "why": "可重试错误才值得重试；退避给上游恢复时间，抖动避免所有客户端同一时刻一起重试。"
            },
            {
              "text": "任何失败都立刻重试三次",
              "next": "ch58-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：任何失败都立刻重试三次",
              "why": "400 之类的错误重试也没用，立刻重试还会放大故障，雪崩就是这么来的。"
            },
            {
              "text": "失败就无限重试直到成功",
              "next": "ch58-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：失败就无限重试直到成功",
              "why": "上游真挂了，重试会把请求和连接堆在手里，最终把自己也拖垮。"
            }
          ]
        },
        "ch58-005a": {
          "speaker": "narrator",
          "text": "你选了：只对超时、429、5xx 重试，最多几次，每次间隔指数增长并加随机抖动。\n这一步稳住了。",
          "next": "ch58-007",
          "effects": {
            "time": 10
          }
        },
        "ch58-005b": {
          "speaker": "narrator",
          "text": "你选了：任何失败都立刻重试三次。\n当时看着挺合理，代价很快就来了。",
          "next": "ch58-007",
          "effects": {
            "time": 10
          }
        },
        "ch58-005c": {
          "speaker": "narrator",
          "text": "你选了：失败就无限重试直到成功。\n当时看着挺合理，代价很快就来了。",
          "next": "ch58-007",
          "effects": {
            "time": 10
          }
        },
        "ch58-007": {
          "speaker": "narrator",
          "text": "重试一个 POST 请求时，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "只有接口支持幂等键才重试，或者先确认请求确实没被处理",
              "next": "ch58-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：只有接口支持幂等键才重试，或者先确认请求确实没被处理",
              "why": "POST 超时可能是对方已经处理成功只是响应丢了，盲目重试会重复扣款或重复下单。"
            },
            {
              "text": "POST 也照常重试，反正概率很低",
              "next": "ch58-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：POST 也照常重试，反正概率很低",
              "why": "重复扣款一旦发生就是真实损失，概率低不代表不会发生。"
            },
            {
              "text": "先把请求改成 GET 再重试，GET 是幂等的",
              "next": "ch58-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：先把请求改成 GET 再重试，GET 是幂等的",
              "why": "GET 不应该修改数据，改成 GET 只是绕开语义，副作用还在。"
            }
          ]
        },
        "ch58-008a": {
          "speaker": "narrator",
          "text": "你选了：只有接口支持幂等键才重试，或者先确认请求确实没被处理。\n这一步稳住了。",
          "next": "ch58-010",
          "effects": {
            "time": 10
          }
        },
        "ch58-008b": {
          "speaker": "narrator",
          "text": "你选了：POST 也照常重试，反正概率很低。\n当时看着挺合理，代价很快就来了。",
          "next": "ch58-010",
          "effects": {
            "time": 10
          }
        },
        "ch58-008c": {
          "speaker": "narrator",
          "text": "你选了：先把请求改成 GET 再重试，GET 是幂等的。\n当时看着挺合理，代价很快就来了。",
          "next": "ch58-010",
          "effects": {
            "time": 10
          }
        },
        "ch58-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch58-end",
          "effects": {
            "time": 10
          }
        },
        "ch58-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch59",
      "number": "59",
      "title": "幂等性",
      "tagline": "用户手抖点了两次“支付”，订单被扣了两次款。",
      "goal": "让写接口支持幂等，重试和重复点击都不会产生重复副作用。",
      "status": "ready",
      "minutes": 110,
      "start": "ch59-001",
      "complete": {
        "title": "过关：幂等性",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch59-001": {
          "app": "log",
          "badge": "LOG",
          "title": "幂等性",
          "lines": [
            [
              "warn",
              "POST /api/pay key=abc-123"
            ],
            [
              "warn",
              "POST /api/pay key=abc-123"
            ],
            [
              "err",
              "charged twice"
            ]
          ]
        },
        "ch59-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "幂等性",
          "lines": [
            [
              "ok",
              "INSERT INTO idempotency_keys (key, request_hash, status)"
            ],
            [
              "ok",
              "VALUES ($1, $2, 'processing')"
            ]
          ]
        },
        "ch59-007": {
          "app": "log",
          "badge": "LOG",
          "title": "幂等性",
          "lines": [
            [
              "ok",
              "POST /api/pay key=abc-123 200 (replayed)"
            ],
            [
              "dim",
              "（没有重复扣款）"
            ]
          ]
        }
      },
      "nodes": {
        "ch59-001": {
          "speaker": "narrator",
          "text": "用户手抖点了两次“支付”，订单被扣了两次款。\n问题就摆在眼前。",
          "next": "ch59-002",
          "effects": {
            "time": 10
          }
        },
        "ch59-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：让写接口支持幂等，重试和重复点击都不会产生重复副作用。",
          "next": "ch59-003",
          "effects": {
            "time": 10
          }
        },
        "ch59-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch59-004",
          "effects": {
            "time": 10
          }
        },
        "ch59-004": {
          "speaker": "narrator",
          "text": "支付接口可能被重复调用，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "要求客户端带 `Idempotency-Key`，服务端在事务里记录 key 和结果，重复请求直接返回原结果",
              "next": "ch59-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：要求客户端带 `Idempotency-Key`，服务端在事务里记录 key 和结果，重复请求直接返回原结果",
              "why": "幂等键把“同一次操作”绑定起来，重试拿到的仍是第一次的结果，不会重复扣款。"
            },
            {
              "text": "前端把按钮禁用 2 秒，防止连点",
              "next": "ch59-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：前端把按钮禁用 2 秒，防止连点",
              "why": "前端防不了网络重试、用户刷新或直接调接口，后端必须自己保证幂等。"
            },
            {
              "text": "在数据库里靠“订单号唯一”兜底，重复就报错",
              "next": "ch59-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：在数据库里靠“订单号唯一”兜底，重复就报错",
              "why": "能防重复插入，但用户拿到的是报错而不是原来的成功结果，体验差且容易重试风暴。"
            }
          ]
        },
        "ch59-005a": {
          "speaker": "narrator",
          "text": "你选了：要求客户端带 `Idempotency-Key`，服务端在事务里记录 key 和结果，重复请求直接返回原结果。\n这一步稳住了。",
          "next": "ch59-007",
          "effects": {
            "time": 10
          }
        },
        "ch59-005b": {
          "speaker": "narrator",
          "text": "你选了：前端把按钮禁用 2 秒，防止连点。\n当时看着挺合理，代价很快就来了。",
          "next": "ch59-007",
          "effects": {
            "time": 10
          }
        },
        "ch59-005c": {
          "speaker": "narrator",
          "text": "你选了：在数据库里靠“订单号唯一”兜底，重复就报错。\n当时看着挺合理，代价很快就来了。",
          "next": "ch59-007",
          "effects": {
            "time": 10
          }
        },
        "ch59-007": {
          "speaker": "narrator",
          "text": "幂等键的记录怎么存，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "和业务数据放在同一个数据库事务里，保存 key、请求摘要、响应状态和过期时间",
              "next": "ch59-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：和业务数据放在同一个数据库事务里，保存 key、请求摘要、响应状态和过期时间",
              "why": "同一事务保证“扣款成功”和“记录幂等键”要么都成功要么都失败，不会出现扣了款没记 key。"
            },
            {
              "text": "把幂等键放在内存的 `HashMap` 里",
              "next": "ch59-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把幂等键放在内存的 `HashMap` 里",
              "why": "服务重启或多实例部署后内存丢失，重试照样重复扣款。"
            },
            {
              "text": "先扣款，成功后再写幂等记录",
              "next": "ch59-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：先扣款，成功后再写幂等记录",
              "why": "两步之间进程挂掉，钱扣了但没有记录，重试还会再扣一次。"
            }
          ]
        },
        "ch59-008a": {
          "speaker": "narrator",
          "text": "你选了：和业务数据放在同一个数据库事务里，保存 key、请求摘要、响应状态和过期时间。\n这一步稳住了。",
          "next": "ch59-010",
          "effects": {
            "time": 10
          }
        },
        "ch59-008b": {
          "speaker": "narrator",
          "text": "你选了：把幂等键放在内存的 `HashMap` 里。\n当时看着挺合理，代价很快就来了。",
          "next": "ch59-010",
          "effects": {
            "time": 10
          }
        },
        "ch59-008c": {
          "speaker": "narrator",
          "text": "你选了：先扣款，成功后再写幂等记录。\n当时看着挺合理，代价很快就来了。",
          "next": "ch59-010",
          "effects": {
            "time": 10
          }
        },
        "ch59-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch59-end",
          "effects": {
            "time": 10
          }
        },
        "ch59-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch60",
      "number": "60",
      "title": "分页陷阱",
      "tagline": "列表接口第 1000 页开始要等 3 秒，翻页时还有新数据插入导致重复和漏行。",
      "goal": "选对分页方式，深分页和翻页错位都要处理。",
      "status": "ready",
      "minutes": 110,
      "start": "ch60-001",
      "complete": {
        "title": "过关：分页陷阱",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch60-001": {
          "app": "log",
          "badge": "LOG",
          "title": "分页陷阱",
          "lines": [
            [
              "warn",
              "GET /api/orders?page=1000 3120ms"
            ],
            [
              "dim",
              "（OFFSET 十万）"
            ]
          ]
        },
        "ch60-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "分页陷阱",
          "lines": [
            [
              "ok",
              "SELECT id, total FROM orders"
            ],
            [
              "ok",
              "WHERE (created_at, id) < ($1, $2)"
            ],
            [
              "ok",
              "ORDER BY created_at DESC, id DESC LIMIT 20"
            ]
          ]
        },
        "ch60-007": {
          "app": "log",
          "badge": "LOG",
          "title": "分页陷阱",
          "lines": [
            [
              "ok",
              "GET /api/orders?cursor=eyJpZCI6NDJ9 8ms"
            ],
            [
              "dim",
              "（深页也一样快）"
            ]
          ]
        }
      },
      "nodes": {
        "ch60-001": {
          "speaker": "narrator",
          "text": "列表接口第 1000 页开始要等 3 秒，翻页时还有新数据插入导致重复和漏行。\n问题就摆在眼前。",
          "next": "ch60-002",
          "effects": {
            "time": 10
          }
        },
        "ch60-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：选对分页方式，深分页和翻页错位都要处理。",
          "next": "ch60-003",
          "effects": {
            "time": 10
          }
        },
        "ch60-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch60-004",
          "effects": {
            "time": 10
          }
        },
        "ch60-004": {
          "speaker": "narrator",
          "text": "列表数据有几十万行，分页怎么做，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用游标分页（按 `(created_at, id)` 排序，`WHERE (created_at, id) < ($1, $2)`），返回下一页游标",
              "next": "ch60-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用游标分页（按 `(created_at, id)` 排序，`WHERE (created_at, id) < ($1, $2)`），返回下一页游标",
              "why": "游标分页每页都走索引，翻到多深都一样快；排序键稳定，新数据插入也不会让结果错位。"
            },
            {
              "text": "继续用 `LIMIT 20 OFFSET 100000`，简单",
              "next": "ch60-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：继续用 `LIMIT 20 OFFSET 100000`，简单",
              "why": "数据库要先数过前面十万行才能跳过，越翻越慢，深分页还容易把 CPU 打满。"
            },
            {
              "text": "把 `OFFSET` 上限设成 100，用户别翻那么深",
              "next": "ch60-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 `OFFSET` 上限设成 100，用户别翻那么深",
              "why": "用户想看历史数据时直接翻不了，这是用体验换实现，问题还在。"
            }
          ]
        },
        "ch60-005a": {
          "speaker": "narrator",
          "text": "你选了：用游标分页（按 `(created_at, id)` 排序，`WHERE (created_at, id) < ($1, $2)`），返回下一页游标。\n这一步稳住了。",
          "next": "ch60-007",
          "effects": {
            "time": 10
          }
        },
        "ch60-005b": {
          "speaker": "narrator",
          "text": "你选了：继续用 `LIMIT 20 OFFSET 100000`，简单。\n当时看着挺合理，代价很快就来了。",
          "next": "ch60-007",
          "effects": {
            "time": 10
          }
        },
        "ch60-005c": {
          "speaker": "narrator",
          "text": "你选了：把 `OFFSET` 上限设成 100，用户别翻那么深。\n当时看着挺合理，代价很快就来了。",
          "next": "ch60-007",
          "effects": {
            "time": 10
          }
        },
        "ch60-007": {
          "speaker": "narrator",
          "text": "用户翻页时数据还在变化，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "游标里带上排序值和 ID 做稳定的“小于”条件，并明确每页固定排序",
              "next": "ch60-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：游标里带上排序值和 ID 做稳定的“小于”条件，并明确每页固定排序",
              "why": "固定排序加唯一键让分页边界唯一，不会出现同一条记录在相邻页重复或消失。"
            },
            {
              "text": "按 `created_at` 排序但不加 ID，时间相同也不管",
              "next": "ch60-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：按 `created_at` 排序但不加 ID，时间相同也不管",
              "why": "同一时间戳的多条记录顺序不确定，翻页时可能被重复返回或跳过。"
            },
            {
              "text": "每次请求随机排序，避免用户翻到最后一页",
              "next": "ch60-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：每次请求随机排序，避免用户翻到最后一页",
              "why": "用户永远找不到自己要的那条数据，接口结果也没法复现。"
            }
          ]
        },
        "ch60-008a": {
          "speaker": "narrator",
          "text": "你选了：游标里带上排序值和 ID 做稳定的“小于”条件，并明确每页固定排序。\n这一步稳住了。",
          "next": "ch60-010",
          "effects": {
            "time": 10
          }
        },
        "ch60-008b": {
          "speaker": "narrator",
          "text": "你选了：按 `created_at` 排序但不加 ID，时间相同也不管。\n当时看着挺合理，代价很快就来了。",
          "next": "ch60-010",
          "effects": {
            "time": 10
          }
        },
        "ch60-008c": {
          "speaker": "narrator",
          "text": "你选了：每次请求随机排序，避免用户翻到最后一页。\n当时看着挺合理，代价很快就来了。",
          "next": "ch60-010",
          "effects": {
            "time": 10
          }
        },
        "ch60-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch60-end",
          "effects": {
            "time": 10
          }
        },
        "ch60-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch61",
      "number": "61",
      "title": "迁移回滚",
      "tagline": "新迁移删掉了一列，发布后回滚版本，代码又去查那一列——全站报错。",
      "goal": "写可回滚、向前兼容的数据库迁移，发布和回滚都不出事。",
      "status": "ready",
      "minutes": 110,
      "start": "ch61-001",
      "complete": {
        "title": "过关：迁移回滚",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch61-001": {
          "app": "log",
          "badge": "LOG",
          "title": "迁移回滚",
          "lines": [
            [
              "err",
              "ERROR column \"nickname\" does not exist"
            ],
            [
              "dim",
              "（回滚后旧代码）"
            ]
          ]
        },
        "ch61-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "迁移回滚",
          "lines": [
            [
              "ok",
              "-- up"
            ],
            [
              "ok",
              "ALTER TABLE users DROP COLUMN nickname;"
            ],
            [
              "dim",
              "-- down: 需先备份数据"
            ]
          ]
        },
        "ch61-007": {
          "app": "bash",
          "badge": "SH",
          "title": "迁移回滚",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ sqlx migrate run"
            ],
            [
              "ok",
              "applied 20260101_drop_nickname"
            ]
          ]
        }
      },
      "nodes": {
        "ch61-001": {
          "speaker": "narrator",
          "text": "新迁移删掉了一列，发布后回滚版本，代码又去查那一列——全站报错。\n问题就摆在眼前。",
          "next": "ch61-002",
          "effects": {
            "time": 10
          }
        },
        "ch61-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：写可回滚、向前兼容的数据库迁移，发布和回滚都不出事。",
          "next": "ch61-003",
          "effects": {
            "time": 10
          }
        },
        "ch61-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch61-004",
          "effects": {
            "time": 10
          }
        },
        "ch61-004": {
          "speaker": "narrator",
          "text": "要删除一个旧字段，迁移怎么写，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "分两步：先发布不再读写该字段的代码，确认稳定后再单独发一个迁移删除它",
              "next": "ch61-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：分两步：先发布不再读写该字段的代码，确认稳定后再单独发一个迁移删除它",
              "why": "代码和数据库不能同时切换，分步发布让任何一步回滚都有兼容版本可用。"
            },
            {
              "text": "在同一个发布里改代码又删列，一步到位",
              "next": "ch61-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在同一个发布里改代码又删列，一步到位",
              "why": "只要需要回滚代码，旧版本就会查一个不存在的列，服务直接不可用。"
            },
            {
              "text": "先删列，代码以后再改",
              "next": "ch61-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：先删列，代码以后再改",
              "why": "线上代码还在读写这一列，删除后立刻报错。"
            }
          ]
        },
        "ch61-005a": {
          "speaker": "narrator",
          "text": "你选了：分两步：先发布不再读写该字段的代码，确认稳定后再单独发一个迁移删除它。\n这一步稳住了。",
          "next": "ch61-007",
          "effects": {
            "time": 10
          }
        },
        "ch61-005b": {
          "speaker": "narrator",
          "text": "你选了：在同一个发布里改代码又删列，一步到位。\n当时看着挺合理，代价很快就来了。",
          "next": "ch61-007",
          "effects": {
            "time": 10
          }
        },
        "ch61-005c": {
          "speaker": "narrator",
          "text": "你选了：先删列，代码以后再改。\n当时看着挺合理，代价很快就来了。",
          "next": "ch61-007",
          "effects": {
            "time": 10
          }
        },
        "ch61-007": {
          "speaker": "narrator",
          "text": "迁移文件怎么写，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "每个迁移都写 `down`（或保证可逆），并在发布前在备份库上演练一次回滚",
              "next": "ch61-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：每个迁移都写 `down`（或保证可逆），并在发布前在备份库上演练一次回滚",
              "why": "回滚能力是上线前的保险，演练能提前发现约束、数据丢失等不可逆问题。"
            },
            {
              "text": "只写 `up`，反正上线后不会回滚",
              "next": "ch61-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只写 `up`，反正上线后不会回滚",
              "why": "每个上线的人都这么想，真出事时只能手写 SQL 救火，越急越容易错。"
            },
            {
              "text": "迁移里直接 `DROP TABLE` 重建，简单干净",
              "next": "ch61-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：迁移里直接 `DROP TABLE` 重建，简单干净",
              "why": "重建会丢光历史数据，回滚也找不回来。"
            }
          ]
        },
        "ch61-008a": {
          "speaker": "narrator",
          "text": "你选了：每个迁移都写 `down`（或保证可逆），并在发布前在备份库上演练一次回滚。\n这一步稳住了。",
          "next": "ch61-010",
          "effects": {
            "time": 10
          }
        },
        "ch61-008b": {
          "speaker": "narrator",
          "text": "你选了：只写 `up`，反正上线后不会回滚。\n当时看着挺合理，代价很快就来了。",
          "next": "ch61-010",
          "effects": {
            "time": 10
          }
        },
        "ch61-008c": {
          "speaker": "narrator",
          "text": "你选了：迁移里直接 `DROP TABLE` 重建，简单干净。\n当时看着挺合理，代价很快就来了。",
          "next": "ch61-010",
          "effects": {
            "time": 10
          }
        },
        "ch61-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch61-end",
          "effects": {
            "time": 10
          }
        },
        "ch61-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch62",
      "number": "62",
      "title": "索引设计",
      "tagline": "你给 `users` 表的每个字段都建了索引，查询没快多少，写入却越来越慢。",
      "goal": "按查询模式设计索引，别盲目建、也别漏掉联合索引顺序。",
      "status": "ready",
      "minutes": 110,
      "start": "ch62-001",
      "complete": {
        "title": "过关：索引设计",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch62-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "索引设计",
          "lines": [
            [
              "ok",
              "CREATE INDEX idx_users_status_created"
            ],
            [
              "ok",
              "ON users (status, created_at DESC);"
            ]
          ]
        },
        "ch62-004": {
          "app": "bash",
          "badge": "SH",
          "title": "索引设计",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ psql -c \"EXPLAIN ANALYZE SELECT * FROM users WHERE status='active' ORDER BY created_at DESC LIMIT 20\""
            ],
            [
              "ok",
              "Index Scan using idx_users_status_created 0.4ms"
            ]
          ]
        },
        "ch62-007": {
          "app": "bash",
          "badge": "SH",
          "title": "索引设计",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ psql -c \"SELECT indexrelname, idx_scan FROM pg_stat_user_indexes\""
            ],
            [
              "warn",
              "idx_users_email_unused | 0"
            ]
          ]
        }
      },
      "nodes": {
        "ch62-001": {
          "speaker": "narrator",
          "text": "你给 `users` 表的每个字段都建了索引，查询没快多少，写入却越来越慢。\n问题就摆在眼前。",
          "next": "ch62-002",
          "effects": {
            "time": 10
          }
        },
        "ch62-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：按查询模式设计索引，别盲目建、也别漏掉联合索引顺序。",
          "next": "ch62-003",
          "effects": {
            "time": 10
          }
        },
        "ch62-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch62-004",
          "effects": {
            "time": 10
          }
        },
        "ch62-004": {
          "speaker": "narrator",
          "text": "列表查询按 `status` 过滤、按 `created_at` 排序，索引怎么建，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "建联合索引 `(status, created_at)`，等值列在前、排序列在后",
              "next": "ch62-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：建联合索引 `(status, created_at)`，等值列在前、排序列在后",
              "why": "联合索引按最左前缀匹配，等值过滤在前、排序在后，数据库一次索引扫描就能出结果，不用额外排序。"
            },
            {
              "text": "分别建 `(status)` 和 `(created_at)` 两个单列索引",
              "next": "ch62-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：分别建 `(status)` 和 `(created_at)` 两个单列索引",
              "why": "两个索引只能选一个用，或者合并结果再排序，多出来的索引还拖慢写入。"
            },
            {
              "text": "按 `(created_at, status)` 建，顺序无所谓",
              "next": "ch62-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：按 `(created_at, status)` 建，顺序无所谓",
              "why": "顺序很重要：排序字段在前会让等值过滤无法用上最左前缀，效果大打折扣。"
            }
          ]
        },
        "ch62-005a": {
          "speaker": "narrator",
          "text": "你选了：建联合索引 `(status, created_at)`，等值列在前、排序列在后。\n这一步稳住了。",
          "next": "ch62-007",
          "effects": {
            "time": 10
          }
        },
        "ch62-005b": {
          "speaker": "narrator",
          "text": "你选了：分别建 `(status)` 和 `(created_at)` 两个单列索引。\n当时看着挺合理，代价很快就来了。",
          "next": "ch62-007",
          "effects": {
            "time": 10
          }
        },
        "ch62-005c": {
          "speaker": "narrator",
          "text": "你选了：按 `(created_at, status)` 建，顺序无所谓。\n当时看着挺合理，代价很快就来了。",
          "next": "ch62-007",
          "effects": {
            "time": 10
          }
        },
        "ch62-007": {
          "speaker": "narrator",
          "text": "有人说“每个字段都建索引总没错”，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "按实际查询建索引，用 `pg_stat_user_indexes` 找出从未使用的索引并删除",
              "next": "ch62-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：按实际查询建索引，用 `pg_stat_user_indexes` 找出从未使用的索引并删除",
              "why": "每个索引都会让写入和存储付出代价，没被用到的索引纯属负担。"
            },
            {
              "text": "每个字段都建，查询肯定快",
              "next": "ch62-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：每个字段都建，查询肯定快",
              "why": "写入时要维护所有索引，表越大越慢，存储也翻倍，查询优化器反而更难选。"
            },
            {
              "text": "等用户投诉慢的时候再临时加索引",
              "next": "ch62-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：等用户投诉慢的时候再临时加索引",
              "why": "大表上临时建索引会锁表或长时间占资源，而且问题已经影响到用户了。"
            }
          ]
        },
        "ch62-008a": {
          "speaker": "narrator",
          "text": "你选了：按实际查询建索引，用 `pg_stat_user_indexes` 找出从未使用的索引并删除。\n这一步稳住了。",
          "next": "ch62-010",
          "effects": {
            "time": 10
          }
        },
        "ch62-008b": {
          "speaker": "narrator",
          "text": "你选了：每个字段都建，查询肯定快。\n当时看着挺合理，代价很快就来了。",
          "next": "ch62-010",
          "effects": {
            "time": 10
          }
        },
        "ch62-008c": {
          "speaker": "narrator",
          "text": "你选了：等用户投诉慢的时候再临时加索引。\n当时看着挺合理，代价很快就来了。",
          "next": "ch62-010",
          "effects": {
            "time": 10
          }
        },
        "ch62-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch62-end",
          "effects": {
            "time": 10
          }
        },
        "ch62-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch63",
      "number": "63",
      "title": "慢查询分析",
      "tagline": "订单列表越来越慢，你盯着 SQL 猜了半天，改完还是慢。",
      "goal": "用 `EXPLAIN ANALYZE` 找到真正的慢因，别凭感觉改 SQL。",
      "status": "ready",
      "minutes": 110,
      "start": "ch63-001",
      "complete": {
        "title": "过关：慢查询分析",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch63-001": {
          "app": "bash",
          "badge": "SH",
          "title": "慢查询分析",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ psql -c \"EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM orders WHERE user_id=42\""
            ],
            [
              "warn",
              "Seq Scan on orders  (rows=10 width=64) (actual rows=1000000 loops=1)"
            ],
            [
              "err",
              "Planning Time: 0.1ms  Execution Time: 1840ms"
            ]
          ]
        },
        "ch63-004": {
          "app": "bash",
          "badge": "SH",
          "title": "慢查询分析",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ psql -c \"ANALYZE orders\""
            ],
            [
              "ok",
              "ANALYZE"
            ]
          ]
        },
        "ch63-007": {
          "app": "bash",
          "badge": "SH",
          "title": "慢查询分析",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ psql -c \"EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id=42\""
            ],
            [
              "ok",
              "Index Scan using idx_orders_user_id 1.2ms"
            ]
          ]
        }
      },
      "nodes": {
        "ch63-001": {
          "speaker": "narrator",
          "text": "订单列表越来越慢，你盯着 SQL 猜了半天，改完还是慢。\n问题就摆在眼前。",
          "next": "ch63-002",
          "effects": {
            "time": 10
          }
        },
        "ch63-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用 `EXPLAIN ANALYZE` 找到真正的慢因，别凭感觉改 SQL。",
          "next": "ch63-003",
          "effects": {
            "time": 10
          }
        },
        "ch63-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch63-004",
          "effects": {
            "time": 10
          }
        },
        "ch63-004": {
          "speaker": "narrator",
          "text": "一条查询变慢，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "对这条 SQL 跑 `EXPLAIN (ANALYZE, BUFFERS)`，看实际行数、扫描方式和耗时",
              "next": "ch63-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：对这条 SQL 跑 `EXPLAIN (ANALYZE, BUFFERS)`，看实际行数、扫描方式和耗时",
              "why": "`ANALYZE` 给的是真实执行数据，能直接看出是全表扫描、行数估计错误还是排序溢出。"
            },
            {
              "text": "凭经验把 `SELECT *` 改成字段列表试试",
              "next": "ch63-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：凭经验把 `SELECT *` 改成字段列表试试",
              "why": "`SELECT *` 有时确实慢，但慢因可能是缺索引或排序溢出，盲改只能碰运气。"
            },
            {
              "text": "直接给每个 `WHERE` 字段加索引",
              "next": "ch63-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：直接给每个 `WHERE` 字段加索引",
              "why": "不看执行计划就加索引，可能加了用不上的索引，写入成本反而上升。"
            }
          ]
        },
        "ch63-005a": {
          "speaker": "narrator",
          "text": "你选了：对这条 SQL 跑 `EXPLAIN (ANALYZE, BUFFERS)`，看实际行数、扫描方式和耗时。\n这一步稳住了。",
          "next": "ch63-007",
          "effects": {
            "time": 10
          }
        },
        "ch63-005b": {
          "speaker": "narrator",
          "text": "你选了：凭经验把 `SELECT *` 改成字段列表试试。\n当时看着挺合理，代价很快就来了。",
          "next": "ch63-007",
          "effects": {
            "time": 10
          }
        },
        "ch63-005c": {
          "speaker": "narrator",
          "text": "你选了：直接给每个 `WHERE` 字段加索引。\n当时看着挺合理，代价很快就来了。",
          "next": "ch63-007",
          "effects": {
            "time": 10
          }
        },
        "ch63-007": {
          "speaker": "narrator",
          "text": "执行计划显示“估计 10 行，实际 100 万行”，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "更新统计信息 `ANALYZE`，再检查数据类型和条件是否能走索引",
              "next": "ch63-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：更新统计信息 `ANALYZE`，再检查数据类型和条件是否能走索引",
              "why": "行数估计严重偏差通常来自统计信息过期或类型不匹配，导致优化器选错连接方式。"
            },
            {
              "text": "在查询里加 `SET enable_seqscan = off` 强制走索引",
              "next": "ch63-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在查询里加 `SET enable_seqscan = off` 强制走索引",
              "why": "强行禁用顺序扫描可能让优化器选到更差的计划，而且掩盖了统计信息的问题。"
            },
            {
              "text": "把查询拆成多次小查询，绕开优化器",
              "next": "ch63-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把查询拆成多次小查询，绕开优化器",
              "why": "拆成多次往返会引入 N+1 问题，整体只会更慢。"
            }
          ]
        },
        "ch63-008a": {
          "speaker": "narrator",
          "text": "你选了：更新统计信息 `ANALYZE`，再检查数据类型和条件是否能走索引。\n这一步稳住了。",
          "next": "ch63-010",
          "effects": {
            "time": 10
          }
        },
        "ch63-008b": {
          "speaker": "narrator",
          "text": "你选了：在查询里加 `SET enable_seqscan = off` 强制走索引。\n当时看着挺合理，代价很快就来了。",
          "next": "ch63-010",
          "effects": {
            "time": 10
          }
        },
        "ch63-008c": {
          "speaker": "narrator",
          "text": "你选了：把查询拆成多次小查询，绕开优化器。\n当时看着挺合理，代价很快就来了。",
          "next": "ch63-010",
          "effects": {
            "time": 10
          }
        },
        "ch63-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch63-end",
          "effects": {
            "time": 10
          }
        },
        "ch63-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch64",
      "number": "64",
      "title": "连接池容量",
      "tagline": "你把 `max_connections` 从 5 调到 200，压测没快多少，数据库却先报了连接数超限。",
      "goal": "正确设置连接池大小，别把并发压力全转嫁给数据库。",
      "status": "ready",
      "minutes": 110,
      "start": "ch64-001",
      "complete": {
        "title": "过关：连接池容量",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch64-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "连接池容量",
          "lines": [
            [
              "err",
              "PgPoolOptions::new().max_connections(200)"
            ],
            [
              "dim",
              "（数据库上限 100）"
            ]
          ]
        },
        "ch64-004": {
          "app": "log",
          "badge": "LOG",
          "title": "连接池容量",
          "lines": [
            [
              "err",
              "ERROR pool timed out while waiting for an open connection"
            ],
            [
              "dim",
              "（压测 200 并发）"
            ]
          ]
        },
        "ch64-007": {
          "app": "vscode",
          "badge": "CODE",
          "title": "连接池容量",
          "lines": [
            [
              "ok",
              "PgPoolOptions::new().max_connections(20)"
            ],
            [
              "dim",
              "（留出管理余量）"
            ]
          ]
        }
      },
      "nodes": {
        "ch64-001": {
          "speaker": "narrator",
          "text": "你把 `max_connections` 从 5 调到 200，压测没快多少，数据库却先报了连接数超限。\n问题就摆在眼前。",
          "next": "ch64-002",
          "effects": {
            "time": 10
          }
        },
        "ch64-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确设置连接池大小，别把并发压力全转嫁给数据库。",
          "next": "ch64-003",
          "effects": {
            "time": 10
          }
        },
        "ch64-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch64-004",
          "effects": {
            "time": 10
          }
        },
        "ch64-004": {
          "speaker": "narrator",
          "text": "连接池大小怎么定，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "根据数据库最大连接数和 CPU 核数估算（如每核 2-4 个连接），应用池上限留出余量",
              "next": "ch64-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：根据数据库最大连接数和 CPU 核数估算（如每核 2-4 个连接），应用池上限留出余量",
              "why": "连接数不是越多越好，数据库能并行执行的查询受 CPU 限制，多余连接只会排队抢内存。"
            },
            {
              "text": "把池子调到数据库 `max_connections` 上限",
              "next": "ch64-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把池子调到数据库 `max_connections` 上限",
              "why": "应用占满连接后，迁移工具、监控、管理员登录都连不上，数据库彻底失控。"
            },
            {
              "text": "池子越小越省资源，设成 1 就行",
              "next": "ch64-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：池子越小越省资源，设成 1 就行",
              "why": "一个连接串行处理所有请求，并发一高全部排队，接口延迟直接爆表。"
            }
          ]
        },
        "ch64-005a": {
          "speaker": "narrator",
          "text": "你选了：根据数据库最大连接数和 CPU 核数估算（如每核 2-4 个连接），应用池上限留出余量。\n这一步稳住了。",
          "next": "ch64-007",
          "effects": {
            "time": 10
          }
        },
        "ch64-005b": {
          "speaker": "narrator",
          "text": "你选了：把池子调到数据库 `max_connections` 上限。\n当时看着挺合理，代价很快就来了。",
          "next": "ch64-007",
          "effects": {
            "time": 10
          }
        },
        "ch64-005c": {
          "speaker": "narrator",
          "text": "你选了：池子越小越省资源，设成 1 就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch64-007",
          "effects": {
            "time": 10
          }
        },
        "ch64-007": {
          "speaker": "narrator",
          "text": "压测时应用报 `pool timed out while waiting for an open connection`，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "检查是不是有查询占着连接不放（慢查询、缺索引、事务没提交），先优化查询再调池大小",
              "next": "ch64-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：检查是不是有查询占着连接不放（慢查询、缺索引、事务没提交），先优化查询再调池大小",
              "why": "池超时通常是连接被慢查询占满，根因在查询效率，不在池子大小。"
            },
            {
              "text": "直接加大池子，让它慢慢等",
              "next": "ch64-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接加大池子，让它慢慢等",
              "why": "把压力全推给数据库，慢查询更多，连接数更高，形成恶性循环。"
            },
            {
              "text": "把等待超时调成 0，立即失败",
              "next": "ch64-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把等待超时调成 0，立即失败",
              "why": "正常高峰期的排队也会被直接拒绝，用户看到大量 500。"
            }
          ]
        },
        "ch64-008a": {
          "speaker": "narrator",
          "text": "你选了：检查是不是有查询占着连接不放（慢查询、缺索引、事务没提交），先优化查询再调池大小。\n这一步稳住了。",
          "next": "ch64-010",
          "effects": {
            "time": 10
          }
        },
        "ch64-008b": {
          "speaker": "narrator",
          "text": "你选了：直接加大池子，让它慢慢等。\n当时看着挺合理，代价很快就来了。",
          "next": "ch64-010",
          "effects": {
            "time": 10
          }
        },
        "ch64-008c": {
          "speaker": "narrator",
          "text": "你选了：把等待超时调成 0，立即失败。\n当时看着挺合理，代价很快就来了。",
          "next": "ch64-010",
          "effects": {
            "time": 10
          }
        },
        "ch64-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch64-end",
          "effects": {
            "time": 10
          }
        },
        "ch64-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch65",
      "number": "65",
      "title": "循环查库",
      "tagline": "用户列表接口慢得像蜗牛，日志里每请求 101 条 SQL，老毛病又回来了。",
      "goal": "识别并消除 N+1 查询，合并成批量查询。",
      "status": "ready",
      "minutes": 110,
      "start": "ch65-001",
      "complete": {
        "title": "过关：循环查库",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch65-001": {
          "app": "log",
          "badge": "LOG",
          "title": "循环查库",
          "lines": [
            [
              "warn",
              "GET /api/users/with-orders"
            ],
            [
              "err",
              "101 queries · 1.8s"
            ]
          ]
        },
        "ch65-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "循环查库",
          "lines": [
            [
              "ok",
              "SELECT id, user_id, total FROM orders"
            ],
            [
              "ok",
              "WHERE user_id = ANY($1)"
            ]
          ]
        },
        "ch65-007": {
          "app": "log",
          "badge": "LOG",
          "title": "循环查库",
          "lines": [
            [
              "ok",
              "GET /api/users/with-orders 200 40ms"
            ],
            [
              "dim",
              "（2 条查询）"
            ]
          ]
        }
      },
      "nodes": {
        "ch65-001": {
          "speaker": "narrator",
          "text": "用户列表接口慢得像蜗牛，日志里每请求 101 条 SQL，老毛病又回来了。\n问题就摆在眼前。",
          "next": "ch65-002",
          "effects": {
            "time": 10
          }
        },
        "ch65-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：识别并消除 N+1 查询，合并成批量查询。",
          "next": "ch65-003",
          "effects": {
            "time": 10
          }
        },
        "ch65-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch65-004",
          "effects": {
            "time": 10
          }
        },
        "ch65-004": {
          "speaker": "narrator",
          "text": "列表页要显示每个用户的最新订单，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先一次查出当前页的用户，再用 `WHERE user_id = ANY($1)` 一次查出所有订单，内存里按 `user_id` 分组",
              "next": "ch65-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先一次查出当前页的用户，再用 `WHERE user_id = ANY($1)` 一次查出所有订单，内存里按 `user_id` 分组",
              "why": "两次查询代替 N+1 次往返，延迟从秒级降到毫秒级，数据库压力也小得多。"
            },
            {
              "text": "在循环里为每个用户查一次订单，代码最直观",
              "next": "ch65-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在循环里为每个用户查一次订单，代码最直观",
              "why": "100 个用户就是 101 次数据库往返，数据一多接口必然慢。"
            },
            {
              "text": "加个内存缓存，把每个用户的订单结果缓存 10 分钟",
              "next": "ch65-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：加个内存缓存，把每个用户的订单结果缓存 10 分钟",
              "why": "缓存只是把慢推迟到过期那一刻，查询次数没少，还多了一层一致性问题。"
            }
          ]
        },
        "ch65-005a": {
          "speaker": "narrator",
          "text": "你选了：先一次查出当前页的用户，再用 `WHERE user_id = ANY($1)` 一次查出所有订单，内存里按 `user_id` 分组。\n这一步稳住了。",
          "next": "ch65-007",
          "effects": {
            "time": 10
          }
        },
        "ch65-005b": {
          "speaker": "narrator",
          "text": "你选了：在循环里为每个用户查一次订单，代码最直观。\n当时看着挺合理，代价很快就来了。",
          "next": "ch65-007",
          "effects": {
            "time": 10
          }
        },
        "ch65-005c": {
          "speaker": "narrator",
          "text": "你选了：加个内存缓存，把每个用户的订单结果缓存 10 分钟。\n当时看着挺合理，代价很快就来了。",
          "next": "ch65-007",
          "effects": {
            "time": 10
          }
        },
        "ch65-007": {
          "speaker": "narrator",
          "text": "有些关联数据来自另一个微服务，没法 JOIN，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "批量调用对方接口（传一组 ID），或用 `futures::future::join_all` 并发请求并限制并发数",
              "next": "ch65-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：批量调用对方接口（传一组 ID），或用 `futures::future::join_all` 并发请求并限制并发数",
              "why": "一次批量请求把 N 次网络往返降为 1 次；并发请求则能把总耗时压到最慢那个请求。"
            },
            {
              "text": "循环里逐个调用对方接口",
              "next": "ch65-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：循环里逐个调用对方接口",
              "why": "网络往返比数据库还慢，循环调用 100 次就是 100 次延迟叠加。"
            },
            {
              "text": "把所有用户的关联数据全量拉回来再过滤",
              "next": "ch65-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把所有用户的关联数据全量拉回来再过滤",
              "why": "数据量一大就把内存和带宽吃光，延迟反而更高。"
            }
          ]
        },
        "ch65-008a": {
          "speaker": "narrator",
          "text": "你选了：批量调用对方接口（传一组 ID），或用 `futures::future::join_all` 并发请求并限制并发数。\n这一步稳住了。",
          "next": "ch65-010",
          "effects": {
            "time": 10
          }
        },
        "ch65-008b": {
          "speaker": "narrator",
          "text": "你选了：循环里逐个调用对方接口。\n当时看着挺合理，代价很快就来了。",
          "next": "ch65-010",
          "effects": {
            "time": 10
          }
        },
        "ch65-008c": {
          "speaker": "narrator",
          "text": "你选了：把所有用户的关联数据全量拉回来再过滤。\n当时看着挺合理，代价很快就来了。",
          "next": "ch65-010",
          "effects": {
            "time": 10
          }
        },
        "ch65-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch65-end",
          "effects": {
            "time": 10
          }
        },
        "ch65-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch66",
      "number": "66",
      "title": "事务隔离",
      "tagline": "两个用户同时下单，库存明明只剩 1 件，却都买到了。",
      "goal": "理解事务隔离级别和并发读写，别让“先查后改”翻车。",
      "status": "ready",
      "minutes": 110,
      "start": "ch66-001",
      "complete": {
        "title": "过关：事务隔离",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch66-001": {
          "app": "log",
          "badge": "LOG",
          "title": "事务隔离",
          "lines": [
            [
              "warn",
              "tx A: SELECT qty -> 1"
            ],
            [
              "warn",
              "tx B: SELECT qty -> 1"
            ],
            [
              "err",
              "both UPDATE -> qty = 0"
            ]
          ]
        },
        "ch66-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "事务隔离",
          "lines": [
            [
              "ok",
              "UPDATE stock SET qty = qty - $1"
            ],
            [
              "ok",
              "WHERE id = $2 AND qty >= $1"
            ],
            [
              "dim",
              "rows_affected == 1"
            ]
          ]
        },
        "ch66-007": {
          "app": "log",
          "badge": "LOG",
          "title": "事务隔离",
          "lines": [
            [
              "ok",
              "tx A: rows_affected=1"
            ],
            [
              "err",
              "tx B: rows_affected=0 -> 409 out of stock"
            ]
          ]
        }
      },
      "nodes": {
        "ch66-001": {
          "speaker": "narrator",
          "text": "两个用户同时下单，库存明明只剩 1 件，却都买到了。\n问题就摆在眼前。",
          "next": "ch66-002",
          "effects": {
            "time": 10
          }
        },
        "ch66-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：理解事务隔离级别和并发读写，别让“先查后改”翻车。",
          "next": "ch66-003",
          "effects": {
            "time": 10
          }
        },
        "ch66-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch66-004",
          "effects": {
            "time": 10
          }
        },
        "ch66-004": {
          "speaker": "narrator",
          "text": "库存扣减的“先查再减”并发下出错，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在事务里用原子更新 `UPDATE stock SET qty = qty - $1 WHERE id = $2 AND qty >= $1`，检查受影响行数",
              "next": "ch66-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：在事务里用原子更新 `UPDATE stock SET qty = qty - $1 WHERE id = $2 AND qty >= $1`，检查受影响行数",
              "why": "把判断和修改合并成一条带条件的原子语句，数据库的行锁保证不会超卖。"
            },
            {
              "text": "先 `SELECT qty`，在 Rust 里判断够不够，再 `UPDATE`",
              "next": "ch66-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：先 `SELECT qty`，在 Rust 里判断够不够，再 `UPDATE`",
              "why": "查询和更新之间有窗口，两个请求都可能读到 1 然后各自减成 0，超卖。"
            },
            {
              "text": "把隔离级别调成 `SERIALIZABLE`，其他都不改",
              "next": "ch66-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把隔离级别调成 `SERIALIZABLE`，其他都不改",
              "why": "`SERIALIZABLE` 会让并发事务冲突时报错或重试，你的“先查后改”逻辑没处理重试，照样出错。"
            }
          ]
        },
        "ch66-005a": {
          "speaker": "narrator",
          "text": "你选了：在事务里用原子更新 `UPDATE stock SET qty = qty - $1 WHERE id = $2 AND qty >= $1`，检查受影响行数。\n这一步稳住了。",
          "next": "ch66-007",
          "effects": {
            "time": 10
          }
        },
        "ch66-005b": {
          "speaker": "narrator",
          "text": "你选了：先 `SELECT qty`，在 Rust 里判断够不够，再 `UPDATE`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch66-007",
          "effects": {
            "time": 10
          }
        },
        "ch66-005c": {
          "speaker": "narrator",
          "text": "你选了：把隔离级别调成 `SERIALIZABLE`，其他都不改。\n当时看着挺合理，代价很快就来了。",
          "next": "ch66-007",
          "effects": {
            "time": 10
          }
        },
        "ch66-007": {
          "speaker": "narrator",
          "text": "转账操作需要两个账户一起改，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "在同一个事务里完成两条更新，按固定顺序加锁（如先小 ID 后大 ID），失败整体回滚",
              "next": "ch66-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：在同一个事务里完成两条更新，按固定顺序加锁（如先小 ID 后大 ID），失败整体回滚",
              "why": "同一事务保证原子性，固定加锁顺序避免两个转账互相等锁造成死锁。"
            },
            {
              "text": "两条 `UPDATE` 分开执行，失败就再补一条",
              "next": "ch66-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：两条 `UPDATE` 分开执行，失败就再补一条",
              "why": "中间失败时钱已经从一边扣了，补语句也可能失败，账对不上。"
            },
            {
              "text": "按用户 ID 顺序不固定，谁先到先锁谁",
              "next": "ch66-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：按用户 ID 顺序不固定，谁先到先锁谁",
              "why": "两个相反方向的转账各锁一边再等另一边，直接死锁。"
            }
          ]
        },
        "ch66-008a": {
          "speaker": "narrator",
          "text": "你选了：在同一个事务里完成两条更新，按固定顺序加锁（如先小 ID 后大 ID），失败整体回滚。\n这一步稳住了。",
          "next": "ch66-010",
          "effects": {
            "time": 10
          }
        },
        "ch66-008b": {
          "speaker": "narrator",
          "text": "你选了：两条 `UPDATE` 分开执行，失败就再补一条。\n当时看着挺合理，代价很快就来了。",
          "next": "ch66-010",
          "effects": {
            "time": 10
          }
        },
        "ch66-008c": {
          "speaker": "narrator",
          "text": "你选了：按用户 ID 顺序不固定，谁先到先锁谁。\n当时看着挺合理，代价很快就来了。",
          "next": "ch66-010",
          "effects": {
            "time": 10
          }
        },
        "ch66-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch66-end",
          "effects": {
            "time": 10
          }
        },
        "ch66-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch67",
      "number": "67",
      "title": "死锁",
      "tagline": "两个转账请求同时执行，数据库日志里出现 `deadlock detected`，两个请求都挂了。",
      "goal": "避免行锁死锁：固定加锁顺序、缩短事务、处理重试。",
      "status": "ready",
      "minutes": 110,
      "start": "ch67-001",
      "complete": {
        "title": "过关：死锁",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch67-001": {
          "app": "log",
          "badge": "LOG",
          "title": "死锁",
          "lines": [
            [
              "err",
              "ERROR deadlock detected"
            ],
            [
              "dim",
              "（两个转账同时发生）"
            ]
          ]
        },
        "ch67-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "死锁",
          "lines": [
            [
              "ok",
              "UPDATE accounts SET balance = balance - $1 WHERE id = $2"
            ],
            [
              "dim",
              "-- 按 id 升序执行两条 UPDATE"
            ]
          ]
        },
        "ch67-007": {
          "app": "log",
          "badge": "LOG",
          "title": "死锁",
          "lines": [
            [
              "ok",
              "tx committed 12ms"
            ],
            [
              "ok",
              "tx committed 14ms"
            ]
          ]
        }
      },
      "nodes": {
        "ch67-001": {
          "speaker": "narrator",
          "text": "两个转账请求同时执行，数据库日志里出现 `deadlock detected`，两个请求都挂了。\n问题就摆在眼前。",
          "next": "ch67-002",
          "effects": {
            "time": 10
          }
        },
        "ch67-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：避免行锁死锁：固定加锁顺序、缩短事务、处理重试。",
          "next": "ch67-003",
          "effects": {
            "time": 10
          }
        },
        "ch67-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch67-004",
          "effects": {
            "time": 10
          }
        },
        "ch67-004": {
          "speaker": "narrator",
          "text": "两条转账互相死锁，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "统一按主键升序更新两行，让所有事务以相同顺序拿锁，并把死锁错误识别出来重试",
              "next": "ch67-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：统一按主键升序更新两行，让所有事务以相同顺序拿锁，并把死锁错误识别出来重试",
              "why": "所有人按同一顺序拿锁就不会形成环路等待；数据库返回死锁错误时自动重试能提升成功率。"
            },
            {
              "text": "在应用层给每个用户加一把锁，排队执行",
              "next": "ch67-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在应用层给每个用户加一把锁，排队执行",
              "why": "应用层的锁只在单实例有效，多实例部署照样死锁，还降低了并发。"
            },
            {
              "text": "遇到死锁就返回 500，让用户自己重试",
              "next": "ch67-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：遇到死锁就返回 500，让用户自己重试",
              "why": "用户不知道发生了什么，重试时机也不对，还会制造更多冲突。"
            }
          ]
        },
        "ch67-005a": {
          "speaker": "narrator",
          "text": "你选了：统一按主键升序更新两行，让所有事务以相同顺序拿锁，并把死锁错误识别出来重试。\n这一步稳住了。",
          "next": "ch67-007",
          "effects": {
            "time": 10
          }
        },
        "ch67-005b": {
          "speaker": "narrator",
          "text": "你选了：在应用层给每个用户加一把锁，排队执行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch67-007",
          "effects": {
            "time": 10
          }
        },
        "ch67-005c": {
          "speaker": "narrator",
          "text": "你选了：遇到死锁就返回 500，让用户自己重试。\n当时看着挺合理，代价很快就来了。",
          "next": "ch67-007",
          "effects": {
            "time": 10
          }
        },
        "ch67-007": {
          "speaker": "narrator",
          "text": "一个事务里既要查又要更新，还调用了外部接口，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "把外部调用移到事务外，事务里只保留数据库操作并尽快提交",
              "next": "ch67-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：把外部调用移到事务外，事务里只保留数据库操作并尽快提交",
              "why": "事务时间越长，锁持有越久，冲突和死锁概率越高；外部调用还会让事务不可控地变慢。"
            },
            {
              "text": "外部接口慢就慢，反正都在事务里方便回滚",
              "next": "ch67-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：外部接口慢就慢，反正都在事务里方便回滚",
              "why": "外部接口卡 30 秒，锁就占 30 秒，其他请求全堵在这行上。"
            },
            {
              "text": "把整个请求处理都放进一个事务",
              "next": "ch67-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把整个请求处理都放进一个事务",
              "why": "一个事务跨越所有操作，锁范围大、时间长，死锁概率成倍增加。"
            }
          ]
        },
        "ch67-008a": {
          "speaker": "narrator",
          "text": "你选了：把外部调用移到事务外，事务里只保留数据库操作并尽快提交。\n这一步稳住了。",
          "next": "ch67-010",
          "effects": {
            "time": 10
          }
        },
        "ch67-008b": {
          "speaker": "narrator",
          "text": "你选了：外部接口慢就慢，反正都在事务里方便回滚。\n当时看着挺合理，代价很快就来了。",
          "next": "ch67-010",
          "effects": {
            "time": 10
          }
        },
        "ch67-008c": {
          "speaker": "narrator",
          "text": "你选了：把整个请求处理都放进一个事务。\n当时看着挺合理，代价很快就来了。",
          "next": "ch67-010",
          "effects": {
            "time": 10
          }
        },
        "ch67-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch67-end",
          "effects": {
            "time": 10
          }
        },
        "ch67-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch68",
      "number": "68",
      "title": "乐观锁",
      "tagline": "两个管理员同时编辑同一篇文章，后保存的人把前一个人的修改悄悄覆盖了。",
      "goal": "用版本号实现乐观锁，防止并发更新互相覆盖。",
      "status": "ready",
      "minutes": 110,
      "start": "ch68-001",
      "complete": {
        "title": "过关：乐观锁",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch68-001": {
          "app": "log",
          "badge": "LOG",
          "title": "乐观锁",
          "lines": [
            [
              "warn",
              "UPDATE articles SET body=... WHERE id=7"
            ],
            [
              "err",
              "rows_affected=0 (version mismatch)"
            ]
          ]
        },
        "ch68-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "乐观锁",
          "lines": [
            [
              "ok",
              "UPDATE articles SET body=$1, version=version+1"
            ],
            [
              "ok",
              "WHERE id=$2 AND version=$3"
            ]
          ]
        },
        "ch68-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "乐观锁",
          "lines": [
            [
              "warn",
              "409 Conflict"
            ],
            [
              "out",
              "{\"error\":\"content changed, refresh and retry\"}"
            ]
          ]
        }
      },
      "nodes": {
        "ch68-001": {
          "speaker": "narrator",
          "text": "两个管理员同时编辑同一篇文章，后保存的人把前一个人的修改悄悄覆盖了。\n问题就摆在眼前。",
          "next": "ch68-002",
          "effects": {
            "time": 10
          }
        },
        "ch68-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用版本号实现乐观锁，防止并发更新互相覆盖。",
          "next": "ch68-003",
          "effects": {
            "time": 10
          }
        },
        "ch68-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch68-004",
          "effects": {
            "time": 10
          }
        },
        "ch68-004": {
          "speaker": "narrator",
          "text": "防止编辑覆盖，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "表里加 `version` 字段，更新时带 `WHERE id = $1 AND version = $2`，成功后版本 +1，影响 0 行就提示冲突",
              "next": "ch68-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：表里加 `version` 字段，更新时带 `WHERE id = $1 AND version = $2`，成功后版本 +1，影响 0 行就提示冲突",
              "why": "版本号不匹配说明数据已被别人改过，更新会失败，让用户刷新后重新合并，而不是静默覆盖。"
            },
            {
              "text": "更新前先查一次 `updated_at` 比较一下",
              "next": "ch68-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：更新前先查一次 `updated_at` 比较一下",
              "why": "查询和更新之间仍有窗口，而且 `updated_at` 可能精度不够或相同，不能替代原子条件。"
            },
            {
              "text": "用悲观锁 `SELECT ... FOR UPDATE` 把行锁住，编辑时一直持有",
              "next": "ch68-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用悲观锁 `SELECT ... FOR UPDATE` 把行锁住，编辑时一直持有",
              "why": "编辑页可能开十分钟，锁一直占着，其他人只能等或者超时。"
            }
          ]
        },
        "ch68-005a": {
          "speaker": "narrator",
          "text": "你选了：表里加 `version` 字段，更新时带 `WHERE id = $1 AND version = $2`，成功后版本 +1，影响 0 行就提示冲突。\n这一步稳住了。",
          "next": "ch68-007",
          "effects": {
            "time": 10
          }
        },
        "ch68-005b": {
          "speaker": "narrator",
          "text": "你选了：更新前先查一次 `updated_at` 比较一下。\n当时看着挺合理，代价很快就来了。",
          "next": "ch68-007",
          "effects": {
            "time": 10
          }
        },
        "ch68-005c": {
          "speaker": "narrator",
          "text": "你选了：用悲观锁 `SELECT ... FOR UPDATE` 把行锁住，编辑时一直持有。\n当时看着挺合理，代价很快就来了。",
          "next": "ch68-007",
          "effects": {
            "time": 10
          }
        },
        "ch68-007": {
          "speaker": "narrator",
          "text": "更新返回 0 行时，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "返回 `409 Conflict`，让客户端提示“内容已被修改，请刷新后重试”",
              "next": "ch68-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：返回 `409 Conflict`，让客户端提示“内容已被修改，请刷新后重试”",
              "why": "冲突是正常业务状态，明确告诉用户并让其重新加载，避免数据被静默覆盖。"
            },
            {
              "text": "返回 500，说明服务器出错",
              "next": "ch68-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：返回 500，说明服务器出错",
              "why": "这不是服务器故障，返回 500 会触发告警，还让用户以为系统挂了。"
            },
            {
              "text": "直接忽略，返回 200 假装成功",
              "next": "ch68-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：直接忽略，返回 200 假装成功",
              "why": "用户的修改根本没保存，却看到“成功”，数据不一致还查不出来。"
            }
          ]
        },
        "ch68-008a": {
          "speaker": "narrator",
          "text": "你选了：返回 `409 Conflict`，让客户端提示“内容已被修改，请刷新后重试”。\n这一步稳住了。",
          "next": "ch68-010",
          "effects": {
            "time": 10
          }
        },
        "ch68-008b": {
          "speaker": "narrator",
          "text": "你选了：返回 500，说明服务器出错。\n当时看着挺合理，代价很快就来了。",
          "next": "ch68-010",
          "effects": {
            "time": 10
          }
        },
        "ch68-008c": {
          "speaker": "narrator",
          "text": "你选了：直接忽略，返回 200 假装成功。\n当时看着挺合理，代价很快就来了。",
          "next": "ch68-010",
          "effects": {
            "time": 10
          }
        },
        "ch68-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch68-end",
          "effects": {
            "time": 10
          }
        },
        "ch68-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch69",
      "number": "69",
      "title": "软删除",
      "tagline": "删除用户时你只设了 `deleted_at`，结果同一个邮箱还能重复注册，登录也串了。",
      "goal": "正确实现软删除：查询过滤、唯一约束、恢复都要考虑。",
      "status": "ready",
      "minutes": 110,
      "start": "ch69-001",
      "complete": {
        "title": "过关：软删除",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch69-001": {
          "app": "log",
          "badge": "LOG",
          "title": "软删除",
          "lines": [
            [
              "err",
              "duplicate key value violates unique constraint users_email_key"
            ],
            [
              "dim",
              "（软删除的旧行还占着邮箱）"
            ]
          ]
        },
        "ch69-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "软删除",
          "lines": [
            [
              "ok",
              "CREATE UNIQUE INDEX users_email_live"
            ],
            [
              "ok",
              "ON users (email) WHERE deleted_at IS NULL;"
            ]
          ]
        },
        "ch69-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "软删除",
          "lines": [
            [
              "ok",
              "201 Created"
            ],
            [
              "dim",
              "（同一个邮箱重新注册成功）"
            ]
          ]
        }
      },
      "nodes": {
        "ch69-001": {
          "speaker": "narrator",
          "text": "删除用户时你只设了 `deleted_at`，结果同一个邮箱还能重复注册，登录也串了。\n问题就摆在眼前。",
          "next": "ch69-002",
          "effects": {
            "time": 10
          }
        },
        "ch69-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确实现软删除：查询过滤、唯一约束、恢复都要考虑。",
          "next": "ch69-003",
          "effects": {
            "time": 10
          }
        },
        "ch69-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch69-004",
          "effects": {
            "time": 10
          }
        },
        "ch69-004": {
          "speaker": "narrator",
          "text": "软删除后邮箱唯一约束冲突，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "把唯一索引改成部分唯一索引 `WHERE deleted_at IS NULL`，或删除时改写邮箱为带后缀的占位值",
              "next": "ch69-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：把唯一索引改成部分唯一索引 `WHERE deleted_at IS NULL`，或删除时改写邮箱为带后缀的占位值",
              "why": "软删除的行还占着唯一值，部分索引只约束未删除的记录，已删除邮箱就能重新使用。"
            },
            {
              "text": "删除时直接把邮箱改成空字符串",
              "next": "ch69-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：删除时直接把邮箱改成空字符串",
              "why": "多个已删除用户都变成空字符串，唯一约束照样冲突，还丢了原始数据。"
            },
            {
              "text": "干脆不做软删除，直接物理删除",
              "next": "ch69-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：干脆不做软删除，直接物理删除",
              "why": "物理删除丢失审计和恢复能力，用户误删就无法找回。"
            }
          ]
        },
        "ch69-005a": {
          "speaker": "narrator",
          "text": "你选了：把唯一索引改成部分唯一索引 `WHERE deleted_at IS NULL`，或删除时改写邮箱为带后缀的占位值。\n这一步稳住了。",
          "next": "ch69-007",
          "effects": {
            "time": 10
          }
        },
        "ch69-005b": {
          "speaker": "narrator",
          "text": "你选了：删除时直接把邮箱改成空字符串。\n当时看着挺合理，代价很快就来了。",
          "next": "ch69-007",
          "effects": {
            "time": 10
          }
        },
        "ch69-005c": {
          "speaker": "narrator",
          "text": "你选了：干脆不做软删除，直接物理删除。\n当时看着挺合理，代价很快就来了。",
          "next": "ch69-007",
          "effects": {
            "time": 10
          }
        },
        "ch69-007": {
          "speaker": "narrator",
          "text": "查询和登录怎么对待软删除的数据，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "所有查询默认加 `deleted_at IS NULL`，登录也校验未删除，并提供显式的恢复接口",
              "next": "ch69-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：所有查询默认加 `deleted_at IS NULL`，登录也校验未删除，并提供显式的恢复接口",
              "why": "统一过滤才能保证已删除用户不会出现在列表、统计或登录结果里。"
            },
            {
              "text": "只在用户列表接口过滤，其他接口不管",
              "next": "ch69-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只在用户列表接口过滤，其他接口不管",
              "why": "搜索、登录、统计接口照样能查到已删除用户，出现“幽灵账号”。"
            },
            {
              "text": "查询不过滤，靠前端隐藏",
              "next": "ch69-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：查询不过滤，靠前端隐藏",
              "why": "前端隐藏不是安全措施，直接调接口照样能看到已删除用户的数据。"
            }
          ]
        },
        "ch69-008a": {
          "speaker": "narrator",
          "text": "你选了：所有查询默认加 `deleted_at IS NULL`，登录也校验未删除，并提供显式的恢复接口。\n这一步稳住了。",
          "next": "ch69-010",
          "effects": {
            "time": 10
          }
        },
        "ch69-008b": {
          "speaker": "narrator",
          "text": "你选了：只在用户列表接口过滤，其他接口不管。\n当时看着挺合理，代价很快就来了。",
          "next": "ch69-010",
          "effects": {
            "time": 10
          }
        },
        "ch69-008c": {
          "speaker": "narrator",
          "text": "你选了：查询不过滤，靠前端隐藏。\n当时看着挺合理，代价很快就来了。",
          "next": "ch69-010",
          "effects": {
            "time": 10
          }
        },
        "ch69-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch69-end",
          "effects": {
            "time": 10
          }
        },
        "ch69-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch70",
      "number": "70",
      "title": "批量导入",
      "tagline": "导入 10 万行 CSV，你每行单独 INSERT，跑了 40 分钟还没跑完。",
      "goal": "用批量插入和分批事务加速导入，同时保证失败可恢复。",
      "status": "ready",
      "minutes": 110,
      "start": "ch70-001",
      "complete": {
        "title": "过关：批量导入",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch70-001": {
          "app": "bash",
          "badge": "SH",
          "title": "批量导入",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ time ./import.sh users.csv"
            ],
            [
              "err",
              "real 40m12s"
            ],
            [
              "dim",
              "（逐行 INSERT）"
            ]
          ]
        },
        "ch70-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "批量导入",
          "lines": [
            [
              "ok",
              "COPY users (name, email) FROM STDIN"
            ],
            [
              "dim",
              "（1000 行一批）"
            ]
          ]
        },
        "ch70-007": {
          "app": "bash",
          "badge": "SH",
          "title": "批量导入",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ time ./import.sh users.csv"
            ],
            [
              "ok",
              "real 0m14s"
            ],
            [
              "warn",
              "skipped 3 bad rows -> import_errors"
            ]
          ]
        }
      },
      "nodes": {
        "ch70-001": {
          "speaker": "narrator",
          "text": "导入 10 万行 CSV，你每行单独 INSERT，跑了 40 分钟还没跑完。\n问题就摆在眼前。",
          "next": "ch70-002",
          "effects": {
            "time": 10
          }
        },
        "ch70-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用批量插入和分批事务加速导入，同时保证失败可恢复。",
          "next": "ch70-003",
          "effects": {
            "time": 10
          }
        },
        "ch70-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch70-004",
          "effects": {
            "time": 10
          }
        },
        "ch70-004": {
          "speaker": "narrator",
          "text": "导入 10 万行数据，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `COPY` 或批量 `INSERT ... VALUES (...), (...)`，每 1000 行一个事务提交",
              "next": "ch70-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `COPY` 或批量 `INSERT ... VALUES (...), (...)`，每 1000 行一个事务提交",
              "why": "批量写入把往返次数降到千分之一；分批提交避免一个超大事务长时间锁表或回滚全部。"
            },
            {
              "text": "在循环里逐行 `INSERT` 并自动提交",
              "next": "ch70-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在循环里逐行 `INSERT` 并自动提交",
              "why": "每行一次网络往返和一次提交，10 万行就是 10 万次磁盘同步，慢得离谱。"
            },
            {
              "text": "把 10 万行全部塞进一个事务，一次提交",
              "next": "ch70-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 10 万行全部塞进一个事务，一次提交",
              "why": "单个事务太大，中途失败全部回滚，日志和锁压力也很大。"
            }
          ]
        },
        "ch70-005a": {
          "speaker": "narrator",
          "text": "你选了：用 `COPY` 或批量 `INSERT ... VALUES (...), (...)`，每 1000 行一个事务提交。\n这一步稳住了。",
          "next": "ch70-007",
          "effects": {
            "time": 10
          }
        },
        "ch70-005b": {
          "speaker": "narrator",
          "text": "你选了：在循环里逐行 `INSERT` 并自动提交。\n当时看着挺合理，代价很快就来了。",
          "next": "ch70-007",
          "effects": {
            "time": 10
          }
        },
        "ch70-005c": {
          "speaker": "narrator",
          "text": "你选了：把 10 万行全部塞进一个事务，一次提交。\n当时看着挺合理，代价很快就来了。",
          "next": "ch70-007",
          "effects": {
            "time": 10
          }
        },
        "ch70-007": {
          "speaker": "narrator",
          "text": "导入到第 5000 行时有一行格式错误，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "记录错误行号到错误表，跳过继续导入其余数据，最后汇总报告",
              "next": "ch70-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：记录错误行号到错误表，跳过继续导入其余数据，最后汇总报告",
              "why": "部分失败不该让整个导入作废；记录错误行让用户能修正后重试。"
            },
            {
              "text": "整批回滚，告诉用户导入失败",
              "next": "ch70-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：整批回滚，告诉用户导入失败",
              "why": "用户不知道哪一行错了，重试还是失败，永远导不进去。"
            },
            {
              "text": "忽略错误行继续，什么也不记",
              "next": "ch70-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：忽略错误行继续，什么也不记",
              "why": "用户以为全部导入成功，实际少了几百条数据，事后很难发现。"
            }
          ]
        },
        "ch70-008a": {
          "speaker": "narrator",
          "text": "你选了：记录错误行号到错误表，跳过继续导入其余数据，最后汇总报告。\n这一步稳住了。",
          "next": "ch70-010",
          "effects": {
            "time": 10
          }
        },
        "ch70-008b": {
          "speaker": "narrator",
          "text": "你选了：整批回滚，告诉用户导入失败。\n当时看着挺合理，代价很快就来了。",
          "next": "ch70-010",
          "effects": {
            "time": 10
          }
        },
        "ch70-008c": {
          "speaker": "narrator",
          "text": "你选了：忽略错误行继续，什么也不记。\n当时看着挺合理，代价很快就来了。",
          "next": "ch70-010",
          "effects": {
            "time": 10
          }
        },
        "ch70-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch70-end",
          "effects": {
            "time": 10
          }
        },
        "ch70-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch71",
      "number": "71",
      "title": "缓存击穿",
      "tagline": "首页缓存过期的瞬间，5000 个请求同时打到数据库，数据库直接跪了。",
      "goal": "防止缓存击穿：过期瞬间的并发重建要合并。",
      "status": "ready",
      "minutes": 110,
      "start": "ch71-001",
      "complete": {
        "title": "过关：缓存击穿",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch71-001": {
          "app": "log",
          "badge": "LOG",
          "title": "缓存击穿",
          "lines": [
            [
              "warn",
              "cache miss: home:feed"
            ],
            [
              "err",
              "5000 concurrent queries to db"
            ]
          ]
        },
        "ch71-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "缓存击穿",
          "lines": [
            [
              "ok",
              "let cell = cache.entry(key).or_insert_with(OnceCell::new);"
            ],
            [
              "ok",
              "let data = cell.get_or_try_init(|| load_from_db()).await?;"
            ]
          ]
        },
        "ch71-007": {
          "app": "log",
          "badge": "LOG",
          "title": "缓存击穿",
          "lines": [
            [
              "ok",
              "db queries for home:feed = 1"
            ],
            [
              "ok",
              "GET /home 200 12ms"
            ]
          ]
        }
      },
      "nodes": {
        "ch71-001": {
          "speaker": "narrator",
          "text": "首页缓存过期的瞬间，5000 个请求同时打到数据库，数据库直接跪了。\n问题就摆在眼前。",
          "next": "ch71-002",
          "effects": {
            "time": 10
          }
        },
        "ch71-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：防止缓存击穿：过期瞬间的并发重建要合并。",
          "next": "ch71-003",
          "effects": {
            "time": 10
          }
        },
        "ch71-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch71-004",
          "effects": {
            "time": 10
          }
        },
        "ch71-004": {
          "speaker": "narrator",
          "text": "热点数据缓存过期时并发回源，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用互斥锁或 `tokio::sync::OnceCell` 保证同一 key 只有一个请求回源，其余等待结果",
              "next": "ch71-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用互斥锁或 `tokio::sync::OnceCell` 保证同一 key 只有一个请求回源，其余等待结果",
              "why": "只让一个请求查数据库并写回缓存，其他请求等待复用结果，避免瞬间打垮数据库。"
            },
            {
              "text": "把过期时间调成 24 小时，尽量不失效",
              "next": "ch71-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把过期时间调成 24 小时，尽量不失效",
              "why": "过期问题被推迟到 24 小时后，那一刻照样击穿，而且数据陈旧一整天。"
            },
            {
              "text": "每个请求自己查库并写缓存，谁快谁写",
              "next": "ch71-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：每个请求自己查库并写缓存，谁快谁写",
              "why": "并发回源正是击穿本身，数据库承受的正是你本来想避免的流量。"
            }
          ]
        },
        "ch71-005a": {
          "speaker": "narrator",
          "text": "你选了：用互斥锁或 `tokio::sync::OnceCell` 保证同一 key 只有一个请求回源，其余等待结果。\n这一步稳住了。",
          "next": "ch71-007",
          "effects": {
            "time": 10
          }
        },
        "ch71-005b": {
          "speaker": "narrator",
          "text": "你选了：把过期时间调成 24 小时，尽量不失效。\n当时看着挺合理，代价很快就来了。",
          "next": "ch71-007",
          "effects": {
            "time": 10
          }
        },
        "ch71-005c": {
          "speaker": "narrator",
          "text": "你选了：每个请求自己查库并写缓存，谁快谁写。\n当时看着挺合理，代价很快就来了。",
          "next": "ch71-007",
          "effects": {
            "time": 10
          }
        },
        "ch71-007": {
          "speaker": "narrator",
          "text": "缓存 key 过期前想提前刷新，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "后台任务定时刷新热点 key，或使用逻辑过期：先返回旧值，异步刷新",
              "next": "ch71-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：后台任务定时刷新热点 key，或使用逻辑过期：先返回旧值，异步刷新",
              "why": "提前异步刷新让用户永远读到可用数据，回源不再集中爆发。"
            },
            {
              "text": "每次请求都顺便刷新缓存",
              "next": "ch71-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：每次请求都顺便刷新缓存",
              "why": "每个请求都回源，缓存形同虚设，数据库压力反而更大。"
            },
            {
              "text": "干脆不缓存，直接查库最简单",
              "next": "ch71-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：干脆不缓存，直接查库最简单",
              "why": "热点数据每次查库，数据库 CPU 很快打满，延迟也上不去。"
            }
          ]
        },
        "ch71-008a": {
          "speaker": "narrator",
          "text": "你选了：后台任务定时刷新热点 key，或使用逻辑过期：先返回旧值，异步刷新。\n这一步稳住了。",
          "next": "ch71-010",
          "effects": {
            "time": 10
          }
        },
        "ch71-008b": {
          "speaker": "narrator",
          "text": "你选了：每次请求都顺便刷新缓存。\n当时看着挺合理，代价很快就来了。",
          "next": "ch71-010",
          "effects": {
            "time": 10
          }
        },
        "ch71-008c": {
          "speaker": "narrator",
          "text": "你选了：干脆不缓存，直接查库最简单。\n当时看着挺合理，代价很快就来了。",
          "next": "ch71-010",
          "effects": {
            "time": 10
          }
        },
        "ch71-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch71-end",
          "effects": {
            "time": 10
          }
        },
        "ch71-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch72",
      "number": "72",
      "title": "缓存穿透",
      "tagline": "有人用不存在的 ID 狂刷接口，每次缓存都不命中，数据库被不存在的查询打满。",
      "goal": "处理缓存穿透和雪崩：空值缓存、布隆过滤器、过期时间错开。",
      "status": "ready",
      "minutes": 110,
      "start": "ch72-001",
      "complete": {
        "title": "过关：缓存穿透",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch72-001": {
          "app": "log",
          "badge": "LOG",
          "title": "缓存穿透",
          "lines": [
            [
              "warn",
              "GET /api/users/999999 404"
            ],
            [
              "warn",
              "GET /api/users/999998 404"
            ],
            [
              "err",
              "db QPS 4000"
            ]
          ]
        },
        "ch72-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "缓存穿透",
          "lines": [
            [
              "ok",
              "cache.set(key, NULL, 60s + jitter)"
            ],
            [
              "dim",
              "（不存在的 key 也缓存）"
            ]
          ]
        },
        "ch72-007": {
          "app": "log",
          "badge": "LOG",
          "title": "缓存穿透",
          "lines": [
            [
              "ok",
              "cache hit: null"
            ],
            [
              "dim",
              "（数据库 QPS 回落）"
            ]
          ]
        }
      },
      "nodes": {
        "ch72-001": {
          "speaker": "narrator",
          "text": "有人用不存在的 ID 狂刷接口，每次缓存都不命中，数据库被不存在的查询打满。\n问题就摆在眼前。",
          "next": "ch72-002",
          "effects": {
            "time": 10
          }
        },
        "ch72-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：处理缓存穿透和雪崩：空值缓存、布隆过滤器、过期时间错开。",
          "next": "ch72-003",
          "effects": {
            "time": 10
          }
        },
        "ch72-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch72-004",
          "effects": {
            "time": 10
          }
        },
        "ch72-004": {
          "speaker": "narrator",
          "text": "大量查询不存在的 key，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "对不存在的 key 也缓存一个短 TTL 的空值，或前置布隆过滤器挡住非法 ID",
              "next": "ch72-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：对不存在的 key 也缓存一个短 TTL 的空值，或前置布隆过滤器挡住非法 ID",
              "why": "空值缓存让重复的无效查询不再回源；布隆过滤器能在缓存之前就挡掉绝大多数不存在的 key。"
            },
            {
              "text": "不存在的 key 就不缓存，每次回源查库",
              "next": "ch72-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：不存在的 key 就不缓存，每次回源查库",
              "why": "攻击者正好利用这一点，每次无效请求都落到数据库上。"
            },
            {
              "text": "给所有缓存加同样的 1 小时过期，简单",
              "next": "ch72-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：给所有缓存加同样的 1 小时过期，简单",
              "why": "批量写入的缓存会在同一时刻一起过期，形成缓存雪崩，数据库瞬间压力翻倍。"
            }
          ]
        },
        "ch72-005a": {
          "speaker": "narrator",
          "text": "你选了：对不存在的 key 也缓存一个短 TTL 的空值，或前置布隆过滤器挡住非法 ID。\n这一步稳住了。",
          "next": "ch72-007",
          "effects": {
            "time": 10
          }
        },
        "ch72-005b": {
          "speaker": "narrator",
          "text": "你选了：不存在的 key 就不缓存，每次回源查库。\n当时看着挺合理，代价很快就来了。",
          "next": "ch72-007",
          "effects": {
            "time": 10
          }
        },
        "ch72-005c": {
          "speaker": "narrator",
          "text": "你选了：给所有缓存加同样的 1 小时过期，简单。\n当时看着挺合理，代价很快就来了。",
          "next": "ch72-007",
          "effects": {
            "time": 10
          }
        },
        "ch72-007": {
          "speaker": "narrator",
          "text": "缓存过期时间怎么设，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "给 TTL 加随机抖动（如基础值 ±20%），并让热 key 错峰过期",
              "next": "ch72-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：给 TTL 加随机抖动（如基础值 ±20%），并让热 key 错峰过期",
              "why": "抖动把过期时间打散，不会出现大量 key 同时失效的雪崩。"
            },
            {
              "text": "统一固定 60 秒，好计算",
              "next": "ch72-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：统一固定 60 秒，好计算",
              "why": "定时批量刷新会让大量 key 在同一秒集体过期，请求全部回源。"
            },
            {
              "text": "永不过期，靠内存扛着",
              "next": "ch72-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：永不过期，靠内存扛着",
              "why": "内存会被慢慢撑爆，而且数据永远不更新，用户看到过期内容。"
            }
          ]
        },
        "ch72-008a": {
          "speaker": "narrator",
          "text": "你选了：给 TTL 加随机抖动（如基础值 ±20%），并让热 key 错峰过期。\n这一步稳住了。",
          "next": "ch72-010",
          "effects": {
            "time": 10
          }
        },
        "ch72-008b": {
          "speaker": "narrator",
          "text": "你选了：统一固定 60 秒，好计算。\n当时看着挺合理，代价很快就来了。",
          "next": "ch72-010",
          "effects": {
            "time": 10
          }
        },
        "ch72-008c": {
          "speaker": "narrator",
          "text": "你选了：永不过期，靠内存扛着。\n当时看着挺合理，代价很快就来了。",
          "next": "ch72-010",
          "effects": {
            "time": 10
          }
        },
        "ch72-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch72-end",
          "effects": {
            "time": 10
          }
        },
        "ch72-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch73",
      "number": "73",
      "title": "备份与恢复",
      "tagline": "你一直以为每天有备份，直到真需要恢复时才发现备份任务早就失败了。",
      "goal": "备份不是目的，能恢复才是；定期演练恢复流程。",
      "status": "ready",
      "minutes": 110,
      "start": "ch73-001",
      "complete": {
        "title": "过关：备份与恢复",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch73-001": {
          "app": "bash",
          "badge": "SH",
          "title": "备份与恢复",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ systemctl status backup.timer"
            ],
            [
              "err",
              "Active: failed (Result: exit-code) since 2025-11-02"
            ]
          ]
        },
        "ch73-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "备份与恢复",
          "lines": [
            [
              "ok",
              "0 3 * * * pg_dump -Fc app | aws s3 cp - s3://backups/app.dump"
            ],
            [
              "dim",
              "（异地 + 每日）"
            ]
          ]
        },
        "ch73-007": {
          "app": "bash",
          "badge": "SH",
          "title": "备份与恢复",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ pg_restore --list /tmp/app.dump | head -3"
            ],
            [
              "ok",
              "1; 2615 1259 TABLE public users postgres"
            ],
            [
              "ok",
              "restore drill OK in 6m"
            ]
          ]
        }
      },
      "nodes": {
        "ch73-001": {
          "speaker": "narrator",
          "text": "你一直以为每天有备份，直到真需要恢复时才发现备份任务早就失败了。\n问题就摆在眼前。",
          "next": "ch73-002",
          "effects": {
            "time": 10
          }
        },
        "ch73-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：备份不是目的，能恢复才是；定期演练恢复流程。",
          "next": "ch73-003",
          "effects": {
            "time": 10
          }
        },
        "ch73-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch73-004",
          "effects": {
            "time": 10
          }
        },
        "ch73-004": {
          "speaker": "narrator",
          "text": "数据库备份怎么做，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "每天 `pg_dump` 全量备份到异地存储，保留多份，并定期做恢复演练",
              "next": "ch73-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：每天 `pg_dump` 全量备份到异地存储，保留多份，并定期做恢复演练",
              "why": "异地保存防主机损坏，多份保留防误删，恢复演练才能证明备份真的能用。"
            },
            {
              "text": "备份存在同一台服务器上，省得传",
              "next": "ch73-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：备份存在同一台服务器上，省得传",
              "why": "服务器磁盘坏了或被人删库，备份一起没了，等于没备。"
            },
            {
              "text": "只做逻辑备份，从不演练恢复",
              "next": "ch73-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：只做逻辑备份，从不演练恢复",
              "why": "备份文件可能损坏、权限不对或恢复命令不熟，真出事时才发现救不回来。"
            }
          ]
        },
        "ch73-005a": {
          "speaker": "narrator",
          "text": "你选了：每天 `pg_dump` 全量备份到异地存储，保留多份，并定期做恢复演练。\n这一步稳住了。",
          "next": "ch73-007",
          "effects": {
            "time": 10
          }
        },
        "ch73-005b": {
          "speaker": "narrator",
          "text": "你选了：备份存在同一台服务器上，省得传。\n当时看着挺合理，代价很快就来了。",
          "next": "ch73-007",
          "effects": {
            "time": 10
          }
        },
        "ch73-005c": {
          "speaker": "narrator",
          "text": "你选了：只做逻辑备份，从不演练恢复。\n当时看着挺合理，代价很快就来了。",
          "next": "ch73-007",
          "effects": {
            "time": 10
          }
        },
        "ch73-007": {
          "speaker": "narrator",
          "text": "恢复演练时你发现恢复耗时 4 小时，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "记录恢复时间目标，优化备份方式（如 WAL 归档或增量备份），并定期实测",
              "next": "ch73-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：记录恢复时间目标，优化备份方式（如 WAL 归档或增量备份），并定期实测",
              "why": "知道 RTO 才能判断 4 小时是否可接受，优化后把恢复时间压到可承诺的范围。"
            },
            {
              "text": "4 小时就 4 小时，反正备份有就行",
              "next": "ch73-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：4 小时就 4 小时，反正备份有就行",
              "why": "真出事时业务中断 4 小时，用户和收入都在流失，这个成本不能接受。"
            },
            {
              "text": "改成每小时全量备份，越频繁越安全",
              "next": "ch73-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：改成每小时全量备份，越频繁越安全",
              "why": "全量备份很耗 IO 和存储，每小时一次会把数据库和磁盘拖垮。"
            }
          ]
        },
        "ch73-008a": {
          "speaker": "narrator",
          "text": "你选了：记录恢复时间目标，优化备份方式（如 WAL 归档或增量备份），并定期实测。\n这一步稳住了。",
          "next": "ch73-010",
          "effects": {
            "time": 10
          }
        },
        "ch73-008b": {
          "speaker": "narrator",
          "text": "你选了：4 小时就 4 小时，反正备份有就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch73-010",
          "effects": {
            "time": 10
          }
        },
        "ch73-008c": {
          "speaker": "narrator",
          "text": "你选了：改成每小时全量备份，越频繁越安全。\n当时看着挺合理，代价很快就来了。",
          "next": "ch73-010",
          "effects": {
            "time": 10
          }
        },
        "ch73-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch73-end",
          "effects": {
            "time": 10
          }
        },
        "ch73-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch74",
      "number": "74",
      "title": "字段加密",
      "tagline": "数据库里手机号是明文，运维导出表发给同事排查，几千个用户的号码就这么散了出去。",
      "goal": "加密敏感字段和传输，控制谁能看到明文。",
      "status": "ready",
      "minutes": 110,
      "start": "ch74-001",
      "complete": {
        "title": "过关：字段加密",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch74-001": {
          "app": "bash",
          "badge": "SH",
          "title": "字段加密",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ psql -c \"SELECT phone FROM users LIMIT 3\""
            ],
            [
              "err",
              "13800138000"
            ],
            [
              "err",
              "13900139000"
            ]
          ]
        },
        "ch74-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "字段加密",
          "lines": [
            [
              "ok",
              "let ct = aes_gcm.encrypt(phone.as_bytes())?;"
            ],
            [
              "ok",
              "let idx = hmac_sha256(salt, phone);"
            ]
          ]
        },
        "ch74-007": {
          "app": "bash",
          "badge": "SH",
          "title": "字段加密",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ psql -c \"SELECT phone_enc FROM users LIMIT 2\""
            ],
            [
              "ok",
              "\\x9f3a...  \\x71c2..."
            ],
            [
              "dim",
              "（数据库里只有密文）"
            ]
          ]
        }
      },
      "nodes": {
        "ch74-001": {
          "speaker": "narrator",
          "text": "数据库里手机号是明文，运维导出表发给同事排查，几千个用户的号码就这么散了出去。\n问题就摆在眼前。",
          "next": "ch74-002",
          "effects": {
            "time": 10
          }
        },
        "ch74-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：加密敏感字段和传输，控制谁能看到明文。",
          "next": "ch74-003",
          "effects": {
            "time": 10
          }
        },
        "ch74-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch74-004",
          "effects": {
            "time": 10
          }
        },
        "ch74-004": {
          "speaker": "narrator",
          "text": "手机号这类敏感字段怎么存，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用应用层字段级加密（如 `AES-GCM`）存密文，密钥放密钥管理服务，数据库只存密文和不可逆索引",
              "next": "ch74-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用应用层字段级加密（如 `AES-GCM`）存密文，密钥放密钥管理服务，数据库只存密文和不可逆索引",
              "why": "字段级加密让数据库和备份泄露也看不到明文，密钥单独管理，访问可以审计。"
            },
            {
              "text": "只靠数据库账号密码保护，不需要字段加密",
              "next": "ch74-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只靠数据库账号密码保护，不需要字段加密",
              "why": "任何能查库的人（DBA、运维、泄露的备份）都能看到全部明文。"
            },
            {
              "text": "把密钥和密文存在同一张表里，方便解密",
              "next": "ch74-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把密钥和密文存在同一张表里，方便解密",
              "why": "拿到表就拿到密钥，加密等于没做。"
            }
          ]
        },
        "ch74-005a": {
          "speaker": "narrator",
          "text": "你选了：用应用层字段级加密（如 `AES-GCM`）存密文，密钥放密钥管理服务，数据库只存密文和不可逆索引。\n这一步稳住了。",
          "next": "ch74-007",
          "effects": {
            "time": 10
          }
        },
        "ch74-005b": {
          "speaker": "narrator",
          "text": "你选了：只靠数据库账号密码保护，不需要字段加密。\n当时看着挺合理，代价很快就来了。",
          "next": "ch74-007",
          "effects": {
            "time": 10
          }
        },
        "ch74-005c": {
          "speaker": "narrator",
          "text": "你选了：把密钥和密文存在同一张表里，方便解密。\n当时看着挺合理，代价很快就来了。",
          "next": "ch74-007",
          "effects": {
            "time": 10
          }
        },
        "ch74-007": {
          "speaker": "narrator",
          "text": "加密后要按手机号查找用户，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "存一个带盐的 HMAC 索引用于精确查找，明文只在内存中短暂存在",
              "next": "ch74-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：存一个带盐的 HMAC 索引用于精确查找，明文只在内存中短暂存在",
              "why": "HMAC 不可逆且能精确匹配，不需要解密就能定位记录。"
            },
            {
              "text": "解密全表在内存里比对",
              "next": "ch74-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：解密全表在内存里比对",
              "why": "用户一多就要全表解密，慢得不可用，还把明文全拉进内存。"
            },
            {
              "text": "把密文当普通字符串用 `LIKE` 模糊查",
              "next": "ch74-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把密文当普通字符串用 `LIKE` 模糊查",
              "why": "加密后的密文是随机的，模糊查询根本查不到任何东西。"
            }
          ]
        },
        "ch74-008a": {
          "speaker": "narrator",
          "text": "你选了：存一个带盐的 HMAC 索引用于精确查找，明文只在内存中短暂存在。\n这一步稳住了。",
          "next": "ch74-010",
          "effects": {
            "time": 10
          }
        },
        "ch74-008b": {
          "speaker": "narrator",
          "text": "你选了：解密全表在内存里比对。\n当时看着挺合理，代价很快就来了。",
          "next": "ch74-010",
          "effects": {
            "time": 10
          }
        },
        "ch74-008c": {
          "speaker": "narrator",
          "text": "你选了：把密文当普通字符串用 `LIKE` 模糊查。\n当时看着挺合理，代价很快就来了。",
          "next": "ch74-010",
          "effects": {
            "time": 10
          }
        },
        "ch74-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch74-end",
          "effects": {
            "time": 10
          }
        },
        "ch74-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch75",
      "number": "75",
      "title": "数据删除请求",
      "tagline": "用户要求删除账号，你删了 `users` 表那一行，发现日志、备份、订单里到处还留着个人信息。",
      "goal": "正确处理数据删除请求，兼顾合规和业务数据。",
      "status": "ready",
      "minutes": 110,
      "start": "ch75-001",
      "complete": {
        "title": "过关：数据删除请求",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch75-001": {
          "app": "log",
          "badge": "LOG",
          "title": "数据删除请求",
          "lines": [
            [
              "warn",
              "delete request #1024 user=alice"
            ],
            [
              "warn",
              "users row deleted"
            ],
            [
              "err",
              "orders still contain alice@example.com"
            ]
          ]
        },
        "ch75-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "数据删除请求",
          "lines": [
            [
              "ok",
              "UPDATE orders SET email = NULL, name = 'deleted-user'"
            ],
            [
              "ok",
              "WHERE user_id = $1;"
            ]
          ]
        },
        "ch75-007": {
          "app": "log",
          "badge": "LOG",
          "title": "数据删除请求",
          "lines": [
            [
              "ok",
              "request #1024 completed in 2h"
            ],
            [
              "dim",
              "（审计记录已保存）"
            ]
          ]
        }
      },
      "nodes": {
        "ch75-001": {
          "speaker": "narrator",
          "text": "用户要求删除账号，你删了 `users` 表那一行，发现日志、备份、订单里到处还留着个人信息。\n问题就摆在眼前。",
          "next": "ch75-002",
          "effects": {
            "time": 10
          }
        },
        "ch75-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确处理数据删除请求，兼顾合规和业务数据。",
          "next": "ch75-003",
          "effects": {
            "time": 10
          }
        },
        "ch75-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch75-004",
          "effects": {
            "time": 10
          }
        },
        "ch75-004": {
          "speaker": "narrator",
          "text": "用户要求删除个人数据，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "梳理所有存有个人信息的表（用户、日志、审计、备份），按保留期限匿名化或删除，并记录处理结果",
              "next": "ch75-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：梳理所有存有个人信息的表（用户、日志、审计、备份），按保留期限匿名化或删除，并记录处理结果",
              "why": "个人信息散落各处，只删主表不彻底；匿名化保留业务统计又满足删除要求。"
            },
            {
              "text": "只删 `users` 表那一行，其他不管",
              "next": "ch75-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只删 `users` 表那一行，其他不管",
              "why": "订单、日志、审计表里的姓名邮箱还在，数据删除并没有真正完成。"
            },
            {
              "text": "直接物理删除所有相关记录，包括订单",
              "next": "ch75-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：直接物理删除所有相关记录，包括订单",
              "why": "订单删除会破坏财务报表和审计合规，该保留的要匿名化而不是删掉。"
            }
          ]
        },
        "ch75-005a": {
          "speaker": "narrator",
          "text": "你选了：梳理所有存有个人信息的表（用户、日志、审计、备份），按保留期限匿名化或删除，并记录处理结果。\n这一步稳住了。",
          "next": "ch75-007",
          "effects": {
            "time": 10
          }
        },
        "ch75-005b": {
          "speaker": "narrator",
          "text": "你选了：只删 `users` 表那一行，其他不管。\n当时看着挺合理，代价很快就来了。",
          "next": "ch75-007",
          "effects": {
            "time": 10
          }
        },
        "ch75-005c": {
          "speaker": "narrator",
          "text": "你选了：直接物理删除所有相关记录，包括订单。\n当时看着挺合理，代价很快就来了。",
          "next": "ch75-007",
          "effects": {
            "time": 10
          }
        },
        "ch75-007": {
          "speaker": "narrator",
          "text": "删除请求的处理时限怎么保证，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "记录请求工单和处理状态，设定期限提醒，并定期检查遗漏",
              "next": "ch75-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：记录请求工单和处理状态，设定期限提醒，并定期检查遗漏",
              "why": "合规要求有明确时限和可证明的处理记录，靠记忆和邮件迟早会漏。"
            },
            {
              "text": "用户邮件来了就随手删，不做记录",
              "next": "ch75-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用户邮件来了就随手删，不做记录",
              "why": "没人知道哪些处理过、哪些漏了，合规审计时拿不出证据。"
            },
            {
              "text": "等月底集中处理，反正用户会等",
              "next": "ch75-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：等月底集中处理，反正用户会等",
              "why": "可能超过法定期限，而且集中处理容易漏单。"
            }
          ]
        },
        "ch75-008a": {
          "speaker": "narrator",
          "text": "你选了：记录请求工单和处理状态，设定期限提醒，并定期检查遗漏。\n这一步稳住了。",
          "next": "ch75-010",
          "effects": {
            "time": 10
          }
        },
        "ch75-008b": {
          "speaker": "narrator",
          "text": "你选了：用户邮件来了就随手删，不做记录。\n当时看着挺合理，代价很快就来了。",
          "next": "ch75-010",
          "effects": {
            "time": 10
          }
        },
        "ch75-008c": {
          "speaker": "narrator",
          "text": "你选了：等月底集中处理，反正用户会等。\n当时看着挺合理，代价很快就来了。",
          "next": "ch75-010",
          "effects": {
            "time": 10
          }
        },
        "ch75-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch75-end",
          "effects": {
            "time": 10
          }
        },
        "ch75-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch76",
      "number": "76",
      "title": "配置校验",
      "tagline": "服务启动成功，第一笔请求才报错：`DATABASE_URL` 拼错了，因为启动时根本没检查。",
      "goal": "启动时校验配置，配置有问题就立刻失败。",
      "status": "ready",
      "minutes": 110,
      "start": "ch76-001",
      "complete": {
        "title": "过关：配置校验",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch76-001": {
          "app": "bash",
          "badge": "SH",
          "title": "配置校验",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ PORT=abc ./backend"
            ],
            [
              "err",
              "config error: PORT must be a number, got 'abc'"
            ],
            [
              "err",
              "exit code 1"
            ]
          ]
        },
        "ch76-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "配置校验",
          "lines": [
            [
              "ok",
              "#[derive(Deserialize)]"
            ],
            [
              "ok",
              "struct Config { database_url: String, port: u16 }"
            ]
          ]
        },
        "ch76-007": {
          "app": "bash",
          "badge": "SH",
          "title": "配置校验",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ PORT=3000 ./backend"
            ],
            [
              "ok",
              "listening on 0.0.0.0:3000"
            ]
          ]
        }
      },
      "nodes": {
        "ch76-001": {
          "speaker": "narrator",
          "text": "服务启动成功，第一笔请求才报错：`DATABASE_URL` 拼错了，因为启动时根本没检查。\n问题就摆在眼前。",
          "next": "ch76-002",
          "effects": {
            "time": 10
          }
        },
        "ch76-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：启动时校验配置，配置有问题就立刻失败。",
          "next": "ch76-003",
          "effects": {
            "time": 10
          }
        },
        "ch76-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch76-004",
          "effects": {
            "time": 10
          }
        },
        "ch76-004": {
          "speaker": "narrator",
          "text": "读取环境变量配置，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `serde` 结构体集中读取，启动时全部校验，缺失或格式错误直接退出并打印清晰错误",
              "next": "ch76-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `serde` 结构体集中读取，启动时全部校验，缺失或格式错误直接退出并打印清晰错误",
              "why": "启动时失败（fail fast）让部署立刻发现配置错误，而不是等线上请求才炸。"
            },
            {
              "text": "用 `std::env::var().unwrap()` 到处现读现用",
              "next": "ch76-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用 `std::env::var().unwrap()` 到处现读现用",
              "why": "散落在各处的读取无法统一校验，错误出现在请求路径里，进程直接 panic。"
            },
            {
              "text": "给缺失的配置填默认值，先跑起来",
              "next": "ch76-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：给缺失的配置填默认值，先跑起来",
              "why": "默认值可能指向错误的数据库或关闭安全选项，问题被藏到运行时才爆发。"
            }
          ]
        },
        "ch76-005a": {
          "speaker": "narrator",
          "text": "你选了：用 `serde` 结构体集中读取，启动时全部校验，缺失或格式错误直接退出并打印清晰错误。\n这一步稳住了。",
          "next": "ch76-007",
          "effects": {
            "time": 10
          }
        },
        "ch76-005b": {
          "speaker": "narrator",
          "text": "你选了：用 `std::env::var().unwrap()` 到处现读现用。\n当时看着挺合理，代价很快就来了。",
          "next": "ch76-007",
          "effects": {
            "time": 10
          }
        },
        "ch76-005c": {
          "speaker": "narrator",
          "text": "你选了：给缺失的配置填默认值，先跑起来。\n当时看着挺合理，代价很快就来了。",
          "next": "ch76-007",
          "effects": {
            "time": 10
          }
        },
        "ch76-007": {
          "speaker": "narrator",
          "text": "配置里有个 `PORT` 字段，部署时写成了非数字，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `serde` 解析成 `u16`，解析失败时输出变量名和期望格式，退出码非零",
              "next": "ch76-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `serde` 解析成 `u16`，解析失败时输出变量名和期望格式，退出码非零",
              "why": "类型校验在启动阶段完成，错误信息直接告诉运维哪个变量写错了，修起来很快。"
            },
            {
              "text": "`parse().unwrap_or(3000)`，写错就用默认端口",
              "next": "ch76-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：`parse().unwrap_or(3000)`，写错就用默认端口",
              "why": "服务能起来，但监听端口和预期不一致，健康检查打不到，排障反而更难。"
            },
            {
              "text": "改成字符串，运行时再转数字",
              "next": "ch76-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：改成字符串，运行时再转数字",
              "why": "错误被推迟到请求路径里，可能每个请求都失败一次。"
            }
          ]
        },
        "ch76-008a": {
          "speaker": "narrator",
          "text": "你选了：用 `serde` 解析成 `u16`，解析失败时输出变量名和期望格式，退出码非零。\n这一步稳住了。",
          "next": "ch76-010",
          "effects": {
            "time": 10
          }
        },
        "ch76-008b": {
          "speaker": "narrator",
          "text": "你选了：`parse().unwrap_or(3000)`，写错就用默认端口。\n当时看着挺合理，代价很快就来了。",
          "next": "ch76-010",
          "effects": {
            "time": 10
          }
        },
        "ch76-008c": {
          "speaker": "narrator",
          "text": "你选了：改成字符串，运行时再转数字。\n当时看着挺合理，代价很快就来了。",
          "next": "ch76-010",
          "effects": {
            "time": 10
          }
        },
        "ch76-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch76-end",
          "effects": {
            "time": 10
          }
        },
        "ch76-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch77",
      "number": "77",
      "title": "配置分离",
      "tagline": "你在代码里写死了测试环境的数据库地址，上线后忘了改，服务连着测试库跑了三天。",
      "goal": "把配置从代码里彻底分离，按环境注入，绝不在仓库里放密钥。",
      "status": "ready",
      "minutes": 110,
      "start": "ch77-001",
      "complete": {
        "title": "过关：配置分离",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch77-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "配置分离",
          "lines": [
            [
              "err",
              "const DB_URL: &str = 'postgres://localhost:5432/test';"
            ],
            [
              "dim",
              "（写死在代码里）"
            ]
          ]
        },
        "ch77-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "配置分离",
          "lines": [
            [
              "out",
              "DATABASE_URL="
            ],
            [
              "out",
              "JWT_SECRET="
            ],
            [
              "dim",
              "（.env.example 模板）"
            ]
          ]
        },
        "ch77-007": {
          "app": "bash",
          "badge": "SH",
          "title": "配置分离",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ sudo systemctl cat backend | grep Environment"
            ],
            [
              "ok",
              "EnvironmentFile=/etc/backend.env"
            ]
          ]
        }
      },
      "nodes": {
        "ch77-001": {
          "speaker": "narrator",
          "text": "你在代码里写死了测试环境的数据库地址，上线后忘了改，服务连着测试库跑了三天。\n问题就摆在眼前。",
          "next": "ch77-002",
          "effects": {
            "time": 10
          }
        },
        "ch77-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：把配置从代码里彻底分离，按环境注入，绝不在仓库里放密钥。",
          "next": "ch77-003",
          "effects": {
            "time": 10
          }
        },
        "ch77-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch77-004",
          "effects": {
            "time": 10
          }
        },
        "ch77-004": {
          "speaker": "narrator",
          "text": "不同环境的配置怎么管理，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "代码只读环境变量，部署时由 systemd 的 `EnvironmentFile` 或容器配置注入，仓库里只放 `.env.example`",
              "next": "ch77-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：代码只读环境变量，部署时由 systemd 的 `EnvironmentFile` 或容器配置注入，仓库里只放 `.env.example`",
              "why": "同一份构建产物在不同环境用不同配置，不会出现“忘了改地址”的部署事故。"
            },
            {
              "text": "在代码里用 `if cfg!(debug_assertions)` 区分测试和生产地址",
              "next": "ch77-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在代码里用 `if cfg!(debug_assertions)` 区分测试和生产地址",
              "why": "release 构建就是生产，测试和预发没法区分，地址写死还会泄露内部域名。"
            },
            {
              "text": "在仓库里维护 `config.prod.toml` 和 `config.dev.toml` 两个文件",
              "next": "ch77-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：在仓库里维护 `config.prod.toml` 和 `config.dev.toml` 两个文件",
              "why": "生产配置进了仓库，里面的密码和地址对所有能看代码的人可见。"
            }
          ]
        },
        "ch77-005a": {
          "speaker": "narrator",
          "text": "你选了：代码只读环境变量，部署时由 systemd 的 `EnvironmentFile` 或容器配置注入，仓库里只放 `.env.example`。\n这一步稳住了。",
          "next": "ch77-007",
          "effects": {
            "time": 10
          }
        },
        "ch77-005b": {
          "speaker": "narrator",
          "text": "你选了：在代码里用 `if cfg!(debug_assertions)` 区分测试和生产地址。\n当时看着挺合理，代价很快就来了。",
          "next": "ch77-007",
          "effects": {
            "time": 10
          }
        },
        "ch77-005c": {
          "speaker": "narrator",
          "text": "你选了：在仓库里维护 `config.prod.toml` 和 `config.dev.toml` 两个文件。\n当时看着挺合理，代价很快就来了。",
          "next": "ch77-007",
          "effects": {
            "time": 10
          }
        },
        "ch77-007": {
          "speaker": "narrator",
          "text": "本地开发需要连数据库，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "提交 `.env.example` 列出变量名，开发者复制成 `.env` 本地填写，`.env` 被 `.gitignore` 忽略",
              "next": "ch77-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：提交 `.env.example` 列出变量名，开发者复制成 `.env` 本地填写，`.env` 被 `.gitignore` 忽略",
              "why": "新人一眼就知道需要哪些配置，又不会把真实密钥带进仓库。"
            },
            {
              "text": "直接提交一份填好本地密码的 `.env`",
              "next": "ch77-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接提交一份填好本地密码的 `.env`",
              "why": "本地密码经常和线上相似，一旦泄露影响面很大，而且每个人都会被覆盖。"
            },
            {
              "text": "不写示例文件，让新人自己看代码找环境变量",
              "next": "ch77-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：不写示例文件，让新人自己看代码找环境变量",
              "why": "新人漏配一个变量，服务起不来还要猜半天，文档也不一定更新。"
            }
          ]
        },
        "ch77-008a": {
          "speaker": "narrator",
          "text": "你选了：提交 `.env.example` 列出变量名，开发者复制成 `.env` 本地填写，`.env` 被 `.gitignore` 忽略。\n这一步稳住了。",
          "next": "ch77-010",
          "effects": {
            "time": 10
          }
        },
        "ch77-008b": {
          "speaker": "narrator",
          "text": "你选了：直接提交一份填好本地密码的 `.env`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch77-010",
          "effects": {
            "time": 10
          }
        },
        "ch77-008c": {
          "speaker": "narrator",
          "text": "你选了：不写示例文件，让新人自己看代码找环境变量。\n当时看着挺合理，代价很快就来了。",
          "next": "ch77-010",
          "effects": {
            "time": 10
          }
        },
        "ch77-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch77-end",
          "effects": {
            "time": 10
          }
        },
        "ch77-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch78",
      "number": "78",
      "title": "服务托管",
      "tagline": "你用 `nohup ./backend &` 启动服务，机器重启后服务再也没起来，用户投诉了两天才发现。",
      "goal": "用 systemd 托管服务，配好重启策略和日志。",
      "status": "ready",
      "minutes": 110,
      "start": "ch78-001",
      "complete": {
        "title": "过关：服务托管",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch78-001": {
          "app": "bash",
          "badge": "SH",
          "title": "服务托管",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ ps aux | grep backend"
            ],
            [
              "dim",
              "（重启后没有进程）"
            ]
          ]
        },
        "ch78-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "服务托管",
          "lines": [
            [
              "out",
              "[Service]"
            ],
            [
              "out",
              "ExecStart=/opt/backend/backend"
            ],
            [
              "ok",
              "Restart=on-failure"
            ]
          ]
        },
        "ch78-007": {
          "app": "bash",
          "badge": "SH",
          "title": "服务托管",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ systemctl status backend"
            ],
            [
              "ok",
              "Active: active (running)"
            ]
          ]
        }
      },
      "nodes": {
        "ch78-001": {
          "speaker": "narrator",
          "text": "你用 `nohup ./backend &` 启动服务，机器重启后服务再也没起来，用户投诉了两天才发现。\n问题就摆在眼前。",
          "next": "ch78-002",
          "effects": {
            "time": 10
          }
        },
        "ch78-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用 systemd 托管服务，配好重启策略和日志。",
          "next": "ch78-003",
          "effects": {
            "time": 10
          }
        },
        "ch78-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch78-004",
          "effects": {
            "time": 10
          }
        },
        "ch78-004": {
          "speaker": "narrator",
          "text": "后端进程怎么托管，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "写 systemd unit：`Restart=on-failure`、`RestartSec=3`、`WantedBy=multi-user.target`，用 `journalctl` 看日志",
              "next": "ch78-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：写 systemd unit：`Restart=on-failure`、`RestartSec=3`、`WantedBy=multi-user.target`，用 `journalctl` 看日志",
              "why": "systemd 负责开机自启、进程崩溃自动重启和日志收集，比 `nohup` 和 `&` 可靠得多。"
            },
            {
              "text": "继续用 `nohup` 加 `&`，再写个 cron 每分钟检查进程",
              "next": "ch78-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：继续用 `nohup` 加 `&`，再写个 cron 每分钟检查进程",
              "why": "cron 检查有延迟，进程崩了要等一分钟才拉起；机器重启也不会自动启动。"
            },
            {
              "text": "用 `screen` 或 `tmux` 挂着进程",
              "next": "ch78-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 `screen` 或 `tmux` 挂着进程",
              "why": "终端会话崩溃或机器重启后进程就没了，没人知道，也不方便管理。"
            }
          ]
        },
        "ch78-005a": {
          "speaker": "narrator",
          "text": "你选了：写 systemd unit：`Restart=on-failure`、`RestartSec=3`、`WantedBy=multi-user.target`，用 `journalctl` 看日志。\n这一步稳住了。",
          "next": "ch78-007",
          "effects": {
            "time": 10
          }
        },
        "ch78-005b": {
          "speaker": "narrator",
          "text": "你选了：继续用 `nohup` 加 `&`，再写个 cron 每分钟检查进程。\n当时看着挺合理，代价很快就来了。",
          "next": "ch78-007",
          "effects": {
            "time": 10
          }
        },
        "ch78-005c": {
          "speaker": "narrator",
          "text": "你选了：用 `screen` 或 `tmux` 挂着进程。\n当时看着挺合理，代价很快就来了。",
          "next": "ch78-007",
          "effects": {
            "time": 10
          }
        },
        "ch78-007": {
          "speaker": "narrator",
          "text": "systemd 自动重启太频繁，5 分钟重启了 200 次，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "加 `RestartSec` 限制重启频率，必要时用 `StartLimitBurst` 和 `StartLimitIntervalSec` 熔断，先看日志修根因",
              "next": "ch78-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：加 `RestartSec` 限制重启频率，必要时用 `StartLimitBurst` 和 `StartLimitIntervalSec` 熔断，先看日志修根因",
              "why": "频繁重启说明启动就失败，限速能防止刷屏和资源浪费，日志里才有真正原因。"
            },
            {
              "text": "把 `Restart` 改成 `no`，让它别重启了",
              "next": "ch78-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把 `Restart` 改成 `no`，让它别重启了",
              "why": "偶发的崩溃也不会恢复，服务挂了就永久挂着。"
            },
            {
              "text": "重启次数多就把日志关掉，眼不见为净",
              "next": "ch78-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：重启次数多就把日志关掉，眼不见为净",
              "why": "日志正是排查根因的唯一线索，关掉之后只能盲猜。"
            }
          ]
        },
        "ch78-008a": {
          "speaker": "narrator",
          "text": "你选了：加 `RestartSec` 限制重启频率，必要时用 `StartLimitBurst` 和 `StartLimitIntervalSec` 熔断，先看日志修根因。\n这一步稳住了。",
          "next": "ch78-010",
          "effects": {
            "time": 10
          }
        },
        "ch78-008b": {
          "speaker": "narrator",
          "text": "你选了：把 `Restart` 改成 `no`，让它别重启了。\n当时看着挺合理，代价很快就来了。",
          "next": "ch78-010",
          "effects": {
            "time": 10
          }
        },
        "ch78-008c": {
          "speaker": "narrator",
          "text": "你选了：重启次数多就把日志关掉，眼不见为净。\n当时看着挺合理，代价很快就来了。",
          "next": "ch78-010",
          "effects": {
            "time": 10
          }
        },
        "ch78-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch78-end",
          "effects": {
            "time": 10
          }
        },
        "ch78-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch79",
      "number": "79",
      "title": "优雅停机",
      "tagline": "发布时 `systemctl restart backend`，正在处理的 30 个请求全部被硬切断，用户看到 502。",
      "goal": "实现优雅停机：收到 SIGTERM 后停止接新请求，等处理中的请求完成。",
      "status": "ready",
      "minutes": 110,
      "start": "ch79-001",
      "complete": {
        "title": "过关：优雅停机",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch79-001": {
          "app": "log",
          "badge": "LOG",
          "title": "优雅停机",
          "lines": [
            [
              "warn",
              "SIGTERM received"
            ],
            [
              "err",
              "30 requests aborted"
            ]
          ]
        },
        "ch79-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "优雅停机",
          "lines": [
            [
              "ok",
              "axum::serve(listener, app)"
            ],
            [
              "ok",
              "    .with_graceful_shutdown(shutdown_signal())"
            ],
            [
              "dim",
              "    .await?;"
            ]
          ]
        },
        "ch79-007": {
          "app": "log",
          "badge": "LOG",
          "title": "优雅停机",
          "lines": [
            [
              "ok",
              "shutdown: waiting for 2 active requests"
            ],
            [
              "ok",
              "pool closed, bye"
            ]
          ]
        }
      },
      "nodes": {
        "ch79-001": {
          "speaker": "narrator",
          "text": "发布时 `systemctl restart backend`，正在处理的 30 个请求全部被硬切断，用户看到 502。\n问题就摆在眼前。",
          "next": "ch79-002",
          "effects": {
            "time": 10
          }
        },
        "ch79-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：实现优雅停机：收到 SIGTERM 后停止接新请求，等处理中的请求完成。",
          "next": "ch79-003",
          "effects": {
            "time": 10
          }
        },
        "ch79-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch79-004",
          "effects": {
            "time": 10
          }
        },
        "ch79-004": {
          "speaker": "narrator",
          "text": "发布时如何避免请求被切断，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "监听 `SIGTERM`，用 `axum::serve(...).with_graceful_shutdown(signal)` 等现有连接处理完再退出",
              "next": "ch79-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：监听 `SIGTERM`，用 `axum::serve(...).with_graceful_shutdown(signal)` 等现有连接处理完再退出",
              "why": "systemd 先发 SIGTERM，优雅停机让处理中的请求自然结束，新请求由代理转给其他实例或稍后重试。"
            },
            {
              "text": "直接 `kill -9` 或让进程被立即杀死",
              "next": "ch79-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接 `kill -9` 或让进程被立即杀死",
              "why": "连接被硬断开，客户端收不到响应，还可能留下写了一半的数据库状态。"
            },
            {
              "text": "停机时先睡 10 秒再退出，假装优雅",
              "next": "ch79-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：停机时先睡 10 秒再退出，假装优雅",
              "why": "睡眠期间新请求还在进来，10 秒后照样被切断，问题没解决。"
            }
          ]
        },
        "ch79-005a": {
          "speaker": "narrator",
          "text": "你选了：监听 `SIGTERM`，用 `axum::serve(...).with_graceful_shutdown(signal)` 等现有连接处理完再退出。\n这一步稳住了。",
          "next": "ch79-007",
          "effects": {
            "time": 10
          }
        },
        "ch79-005b": {
          "speaker": "narrator",
          "text": "你选了：直接 `kill -9` 或让进程被立即杀死。\n当时看着挺合理，代价很快就来了。",
          "next": "ch79-007",
          "effects": {
            "time": 10
          }
        },
        "ch79-005c": {
          "speaker": "narrator",
          "text": "你选了：停机时先睡 10 秒再退出，假装优雅。\n当时看着挺合理，代价很快就来了。",
          "next": "ch79-007",
          "effects": {
            "time": 10
          }
        },
        "ch79-007": {
          "speaker": "narrator",
          "text": "停机信号发出后，数据库连接和后台任务怎么处理，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "给停机设总超时（如 15 秒），超时后强制退出；关闭前 `pool.close().await` 并等待后台任务结束",
              "next": "ch79-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：给停机设总超时（如 15 秒），超时后强制退出；关闭前 `pool.close().await` 并等待后台任务结束",
              "why": "总超时保证进程最终能退出，`pool.close()` 等待借出的连接归还，后台任务不会被半路杀掉。"
            },
            {
              "text": "收到信号立刻 `process::exit(0)`",
              "next": "ch79-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：收到信号立刻 `process::exit(0)`",
              "why": "所有正在写的操作被强制中断，数据可能只写了一半。"
            },
            {
              "text": "无限等待所有请求结束，不设超时",
              "next": "ch79-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：无限等待所有请求结束，不设超时",
              "why": "一个卡死的连接会让进程永远退不出去，systemd 最后只能强杀。"
            }
          ]
        },
        "ch79-008a": {
          "speaker": "narrator",
          "text": "你选了：给停机设总超时（如 15 秒），超时后强制退出；关闭前 `pool.close().await` 并等待后台任务结束。\n这一步稳住了。",
          "next": "ch79-010",
          "effects": {
            "time": 10
          }
        },
        "ch79-008b": {
          "speaker": "narrator",
          "text": "你选了：收到信号立刻 `process::exit(0)`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch79-010",
          "effects": {
            "time": 10
          }
        },
        "ch79-008c": {
          "speaker": "narrator",
          "text": "你选了：无限等待所有请求结束，不设超时。\n当时看着挺合理，代价很快就来了。",
          "next": "ch79-010",
          "effects": {
            "time": 10
          }
        },
        "ch79-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch79-end",
          "effects": {
            "time": 10
          }
        },
        "ch79-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch80",
      "number": "80",
      "title": "健康检查",
      "tagline": "你的 `/health` 永远返回 200，数据库挂了、依赖全断，负载均衡还是把流量往里送。",
      "goal": "区分 liveness 与 readiness，让健康检查真正反映服务状态。",
      "status": "ready",
      "minutes": 110,
      "start": "ch80-001",
      "complete": {
        "title": "过关：健康检查",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch80-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "健康检查",
          "lines": [
            [
              "ok",
              "GET /health 200 {\"status\":\"ok\"}"
            ],
            [
              "dim",
              "（数据库其实已经挂了）"
            ]
          ]
        },
        "ch80-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "健康检查",
          "lines": [
            [
              "ok",
              "async fn ready(State(state): State<AppState>) -> StatusCode {"
            ],
            [
              "ok",
              "    sqlx::query(\"SELECT 1\").execute(&state.pool).await"
            ],
            [
              "dim",
              "}"
            ]
          ]
        },
        "ch80-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "健康检查",
          "lines": [
            [
              "warn",
              "GET /health/ready 503"
            ],
            [
              "out",
              "{\"status\":\"degraded\"}"
            ]
          ]
        }
      },
      "nodes": {
        "ch80-001": {
          "speaker": "narrator",
          "text": "你的 `/health` 永远返回 200，数据库挂了、依赖全断，负载均衡还是把流量往里送。\n问题就摆在眼前。",
          "next": "ch80-002",
          "effects": {
            "time": 10
          }
        },
        "ch80-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：区分 liveness 与 readiness，让健康检查真正反映服务状态。",
          "next": "ch80-003",
          "effects": {
            "time": 10
          }
        },
        "ch80-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch80-004",
          "effects": {
            "time": 10
          }
        },
        "ch80-004": {
          "speaker": "narrator",
          "text": "`/health` 检查什么，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "拆成 `/health/live`（进程活着就 200）和 `/health/ready`（检查数据库连接、关键依赖可达才 200）",
              "next": "ch80-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：拆成 `/health/live`（进程活着就 200）和 `/health/ready`（检查数据库连接、关键依赖可达才 200）",
              "why": "liveness 用来判断要不要重启进程，readiness 用来判断能不能接流量；混在一起会导致依赖抖动时把正常进程反复重启。"
            },
            {
              "text": "一个 `/health` 里检查所有依赖，任何一项失败都返回 500",
              "next": "ch80-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：一个 `/health` 里检查所有依赖，任何一项失败都返回 500",
              "why": "数据库短暂抖动会让编排系统以为进程挂了而反复重启，雪上加霜。"
            },
            {
              "text": "`/health` 固定返回 200，不做检查",
              "next": "ch80-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：`/health` 固定返回 200，不做检查",
              "why": "负载均衡和监控都被骗过，服务不可用却没人知道。"
            }
          ]
        },
        "ch80-005a": {
          "speaker": "narrator",
          "text": "你选了：拆成 `/health/live`（进程活着就 200）和 `/health/ready`（检查数据库连接、关键依赖可达才 200）。\n这一步稳住了。",
          "next": "ch80-007",
          "effects": {
            "time": 10
          }
        },
        "ch80-005b": {
          "speaker": "narrator",
          "text": "你选了：一个 `/health` 里检查所有依赖，任何一项失败都返回 500。\n当时看着挺合理，代价很快就来了。",
          "next": "ch80-007",
          "effects": {
            "time": 10
          }
        },
        "ch80-005c": {
          "speaker": "narrator",
          "text": "你选了：`/health` 固定返回 200，不做检查。\n当时看着挺合理，代价很快就来了。",
          "next": "ch80-007",
          "effects": {
            "time": 10
          }
        },
        "ch80-007": {
          "speaker": "narrator",
          "text": "readiness 检查数据库时要不要做真实查询，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "做一次带超时的轻量查询（如 `SELECT 1`），缓存结果几秒，避免健康检查本身压垮数据库",
              "next": "ch80-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：做一次带超时的轻量查询（如 `SELECT 1`），缓存结果几秒，避免健康检查本身压垮数据库",
              "why": "真实查询能发现连接断开；缓存几秒防止探测频率太高，健康检查自己变成负载。"
            },
            {
              "text": "只检查连接池句柄是否存在",
              "next": "ch80-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只检查连接池句柄是否存在",
              "why": "连接池对象一直在内存里，数据库挂了它也不会消失，检查毫无意义。"
            },
            {
              "text": "每次探测都跑一条 `SELECT * FROM users` 全表查询",
              "next": "ch80-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：每次探测都跑一条 `SELECT * FROM users` 全表查询",
              "why": "探测本身就成了重查询，高频率下直接把数据库拖慢。"
            }
          ]
        },
        "ch80-008a": {
          "speaker": "narrator",
          "text": "你选了：做一次带超时的轻量查询（如 `SELECT 1`），缓存结果几秒，避免健康检查本身压垮数据库。\n这一步稳住了。",
          "next": "ch80-010",
          "effects": {
            "time": 10
          }
        },
        "ch80-008b": {
          "speaker": "narrator",
          "text": "你选了：只检查连接池句柄是否存在。\n当时看着挺合理，代价很快就来了。",
          "next": "ch80-010",
          "effects": {
            "time": 10
          }
        },
        "ch80-008c": {
          "speaker": "narrator",
          "text": "你选了：每次探测都跑一条 `SELECT * FROM users` 全表查询。\n当时看着挺合理，代价很快就来了。",
          "next": "ch80-010",
          "effects": {
            "time": 10
          }
        },
        "ch80-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch80-end",
          "effects": {
            "time": 10
          }
        },
        "ch80-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch81",
      "number": "81",
      "title": "指标标签",
      "tagline": "你在 Prometheus 指标里把用户 ID 当标签，内存一周涨了 8GB。",
      "goal": "正确使用指标标签，避免高基数把监控系统拖垮。",
      "status": "ready",
      "minutes": 110,
      "start": "ch81-001",
      "complete": {
        "title": "过关：指标标签",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch81-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "指标标签",
          "lines": [
            [
              "err",
              "http_requests_total{user_id='42', request_id='7f3a'}"
            ],
            [
              "dim",
              "（基数爆炸）"
            ]
          ]
        },
        "ch81-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "指标标签",
          "lines": [
            [
              "ok",
              "http_requests_total{method='GET', route='/api/users/:id', status='200'}"
            ],
            [
              "dim",
              "（低基数标签）"
            ]
          ]
        },
        "ch81-007": {
          "app": "log",
          "badge": "LOG",
          "title": "指标标签",
          "lines": [
            [
              "ok",
              "series count: 120"
            ],
            [
              "dim",
              "（之前 40 万）"
            ]
          ]
        }
      },
      "nodes": {
        "ch81-001": {
          "speaker": "narrator",
          "text": "你在 Prometheus 指标里把用户 ID 当标签，内存一周涨了 8GB。\n问题就摆在眼前。",
          "next": "ch81-002",
          "effects": {
            "time": 10
          }
        },
        "ch81-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确使用指标标签，避免高基数把监控系统拖垮。",
          "next": "ch81-003",
          "effects": {
            "time": 10
          }
        },
        "ch81-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch81-004",
          "effects": {
            "time": 10
          }
        },
        "ch81-004": {
          "speaker": "narrator",
          "text": "请求计数指标怎么打标签，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "只打低基数标签：方法、路由模板、状态码，例如 `http_requests_total{method='GET',route='/api/users/:id',status='200'}`",
              "next": "ch81-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：只打低基数标签：方法、路由模板、状态码，例如 `http_requests_total{method='GET',route='/api/users/:id',status='200'}`",
              "why": "每个标签组合都会生成一条时间序列，标签基数低才可控；用户 ID 这类高基数字段会让序列爆炸。"
            },
            {
              "text": "把用户 ID、请求 ID 都作为标签，方便精确排查",
              "next": "ch81-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把用户 ID、请求 ID 都作为标签，方便精确排查",
              "why": "用户有几十万，时间序列数量瞬间爆炸，Prometheus 内存和查询都会崩。"
            },
            {
              "text": "把完整 URL 带查询参数当标签",
              "next": "ch81-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把完整 URL 带查询参数当标签",
              "why": "每个不同的查询参数都算新序列，基数同样失控。"
            }
          ]
        },
        "ch81-005a": {
          "speaker": "narrator",
          "text": "你选了：只打低基数标签：方法、路由模板、状态码，例如 `http_requests_total{method='GET',route='/api/users/:id',status='200'}`。\n这一步稳住了。",
          "next": "ch81-007",
          "effects": {
            "time": 10
          }
        },
        "ch81-005b": {
          "speaker": "narrator",
          "text": "你选了：把用户 ID、请求 ID 都作为标签，方便精确排查。\n当时看着挺合理，代价很快就来了。",
          "next": "ch81-007",
          "effects": {
            "time": 10
          }
        },
        "ch81-005c": {
          "speaker": "narrator",
          "text": "你选了：把完整 URL 带查询参数当标签。\n当时看着挺合理，代价很快就来了。",
          "next": "ch81-007",
          "effects": {
            "time": 10
          }
        },
        "ch81-007": {
          "speaker": "narrator",
          "text": "想按用户排查单次请求，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 `request_id` 和日志 / tracing 链路关联，指标只做聚合统计",
              "next": "ch81-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 `request_id` 和日志 / tracing 链路关联，指标只做聚合统计",
              "why": "日志和链路适合记录个体事件，指标适合聚合趋势，各司其职。"
            },
            {
              "text": "把用户信息写进指标标签里",
              "next": "ch81-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把用户信息写进指标标签里",
              "why": "高基数问题，还会把用户数据暴露在监控系统里。"
            },
            {
              "text": "关掉指标，只靠日志",
              "next": "ch81-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：关掉指标，只靠日志",
              "why": "日志成本高、不适合做趋势和告警，监控面板会变得很慢。"
            }
          ]
        },
        "ch81-008a": {
          "speaker": "narrator",
          "text": "你选了：用 `request_id` 和日志 / tracing 链路关联，指标只做聚合统计。\n这一步稳住了。",
          "next": "ch81-010",
          "effects": {
            "time": 10
          }
        },
        "ch81-008b": {
          "speaker": "narrator",
          "text": "你选了：把用户信息写进指标标签里。\n当时看着挺合理，代价很快就来了。",
          "next": "ch81-010",
          "effects": {
            "time": 10
          }
        },
        "ch81-008c": {
          "speaker": "narrator",
          "text": "你选了：关掉指标，只靠日志。\n当时看着挺合理，代价很快就来了。",
          "next": "ch81-010",
          "effects": {
            "time": 10
          }
        },
        "ch81-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch81-end",
          "effects": {
            "time": 10
          }
        },
        "ch81-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch82",
      "number": "82",
      "title": "日志级别",
      "tagline": "生产环境开着 `RUST_LOG=debug`，一天写了 80GB 日志，磁盘满了服务跟着挂了。",
      "goal": "正确设置日志级别和采样，既看得清问题又不把磁盘写爆。",
      "status": "ready",
      "minutes": 110,
      "start": "ch82-001",
      "complete": {
        "title": "过关：日志级别",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch82-001": {
          "app": "bash",
          "badge": "SH",
          "title": "日志级别",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ df -h /"
            ],
            [
              "err",
              "/dev/vda1 100% /"
            ],
            [
              "dim",
              "（日志写了 80GB）"
            ]
          ]
        },
        "ch82-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "日志级别",
          "lines": [
            [
              "ok",
              "RUST_LOG=info"
            ],
            [
              "dim",
              "（需要时 RUST_LOG=backend=debug）"
            ]
          ]
        },
        "ch82-007": {
          "app": "bash",
          "badge": "SH",
          "title": "日志级别",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ df -h /"
            ],
            [
              "ok",
              "/dev/vda1 42% /"
            ]
          ]
        }
      },
      "nodes": {
        "ch82-001": {
          "speaker": "narrator",
          "text": "生产环境开着 `RUST_LOG=debug`，一天写了 80GB 日志，磁盘满了服务跟着挂了。\n问题就摆在眼前。",
          "next": "ch82-002",
          "effects": {
            "time": 10
          }
        },
        "ch82-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确设置日志级别和采样，既看得清问题又不把磁盘写爆。",
          "next": "ch82-003",
          "effects": {
            "time": 10
          }
        },
        "ch82-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch82-004",
          "effects": {
            "time": 10
          }
        },
        "ch82-004": {
          "speaker": "narrator",
          "text": "生产环境的日志级别怎么设，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "默认 `info`，排查时临时调成 `debug` 或按模块开启，用完调回，并配置日志轮转",
              "next": "ch82-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：默认 `info`，排查时临时调成 `debug` 或按模块开启，用完调回，并配置日志轮转",
              "why": "`info` 记录关键业务和错误，量可控；`debug` 留给排查，日志轮转防止磁盘被写满。"
            },
            {
              "text": "生产一直开 `trace`，出问题时信息最全",
              "next": "ch82-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：生产一直开 `trace`，出问题时信息最全",
              "why": "每个请求几百行日志，磁盘和 IO 很快被写满，真正有用的信息被淹没。"
            },
            {
              "text": "只保留 `error`，其他全部丢掉",
              "next": "ch82-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：只保留 `error`，其他全部丢掉",
              "why": "出问题时看不到请求路径和上下文，只能靠猜，排查效率极低。"
            }
          ]
        },
        "ch82-005a": {
          "speaker": "narrator",
          "text": "你选了：默认 `info`，排查时临时调成 `debug` 或按模块开启，用完调回，并配置日志轮转。\n这一步稳住了。",
          "next": "ch82-007",
          "effects": {
            "time": 10
          }
        },
        "ch82-005b": {
          "speaker": "narrator",
          "text": "你选了：生产一直开 `trace`，出问题时信息最全。\n当时看着挺合理，代价很快就来了。",
          "next": "ch82-007",
          "effects": {
            "time": 10
          }
        },
        "ch82-005c": {
          "speaker": "narrator",
          "text": "你选了：只保留 `error`，其他全部丢掉。\n当时看着挺合理，代价很快就来了。",
          "next": "ch82-007",
          "effects": {
            "time": 10
          }
        },
        "ch82-007": {
          "speaker": "narrator",
          "text": "高频请求日志刷屏，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "对正常请求做采样或只记录慢请求和错误，保留 `request_id` 便于关联",
              "next": "ch82-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：对正常请求做采样或只记录慢请求和错误，保留 `request_id` 便于关联",
              "why": "采样把日志量降下来，慢请求和错误全量保留，不影响排查。"
            },
            {
              "text": "每个请求的完整请求体和响应体都打出来",
              "next": "ch82-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：每个请求的完整请求体和响应体都打出来",
              "why": "日志体积暴涨，还可能把密码、令牌等敏感信息写进日志。"
            },
            {
              "text": "把正常请求的日志全部删掉",
              "next": "ch82-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把正常请求的日志全部删掉",
              "why": "流量突增或异常行为就看不出来了，问题出现时没有基线可对比。"
            }
          ]
        },
        "ch82-008a": {
          "speaker": "narrator",
          "text": "你选了：对正常请求做采样或只记录慢请求和错误，保留 `request_id` 便于关联。\n这一步稳住了。",
          "next": "ch82-010",
          "effects": {
            "time": 10
          }
        },
        "ch82-008b": {
          "speaker": "narrator",
          "text": "你选了：每个请求的完整请求体和响应体都打出来。\n当时看着挺合理，代价很快就来了。",
          "next": "ch82-010",
          "effects": {
            "time": 10
          }
        },
        "ch82-008c": {
          "speaker": "narrator",
          "text": "你选了：把正常请求的日志全部删掉。\n当时看着挺合理，代价很快就来了。",
          "next": "ch82-010",
          "effects": {
            "time": 10
          }
        },
        "ch82-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch82-end",
          "effects": {
            "time": 10
          }
        },
        "ch82-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch83",
      "number": "83",
      "title": "告警阈值",
      "tagline": "你的告警群每天响 300 次，大家早就开了免打扰，真正出事那次没人看。",
      "goal": "设置合理的告警阈值和分级，避免告警疲劳。",
      "status": "ready",
      "minutes": 110,
      "start": "ch83-001",
      "complete": {
        "title": "过关：告警阈值",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch83-001": {
          "app": "log",
          "badge": "LOG",
          "title": "告警阈值",
          "lines": [
            [
              "warn",
              "[ALERT] CPU 51% (daily x280)"
            ],
            [
              "dim",
              "（没人看了）"
            ]
          ]
        },
        "ch83-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "告警阈值",
          "lines": [
            [
              "ok",
              "alert: error_rate > 5% for 5m"
            ],
            [
              "ok",
              "severity: critical"
            ]
          ]
        },
        "ch83-007": {
          "app": "log",
          "badge": "LOG",
          "title": "告警阈值",
          "lines": [
            [
              "err",
              "[CRITICAL] error_rate 12% since 03:12"
            ],
            [
              "ok",
              "runbook: /docs/runbooks/5xx.md"
            ]
          ]
        }
      },
      "nodes": {
        "ch83-001": {
          "speaker": "narrator",
          "text": "你的告警群每天响 300 次，大家早就开了免打扰，真正出事那次没人看。\n问题就摆在眼前。",
          "next": "ch83-002",
          "effects": {
            "time": 10
          }
        },
        "ch83-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：设置合理的告警阈值和分级，避免告警疲劳。",
          "next": "ch83-003",
          "effects": {
            "time": 10
          }
        },
        "ch83-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch83-004",
          "effects": {
            "time": 10
          }
        },
        "ch83-004": {
          "speaker": "narrator",
          "text": "CPU 告警怎么设，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "按“持续一段时间超过阈值”告警（如 5 分钟 CPU > 90%），并结合错误率和延迟等用户体验指标",
              "next": "ch83-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：按“持续一段时间超过阈值”告警（如 5 分钟 CPU > 90%），并结合错误率和延迟等用户体验指标",
              "why": "瞬时尖峰是正常现象，持续超标才说明有问题；用户能感知的错误率和延迟才是关键指标。"
            },
            {
              "text": "CPU 超过 50% 就立刻告警",
              "next": "ch83-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：CPU 超过 50% 就立刻告警",
              "why": "正常流量就能触发，告警天天响，很快就没人看了。"
            },
            {
              "text": "只监控服务器指标，不看业务错误率",
              "next": "ch83-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：只监控服务器指标，不看业务错误率",
              "why": "CPU 正常但接口全返回 500 的情况很常见，只看机器指标会漏掉真正的故障。"
            }
          ]
        },
        "ch83-005a": {
          "speaker": "narrator",
          "text": "你选了：按“持续一段时间超过阈值”告警（如 5 分钟 CPU > 90%），并结合错误率和延迟等用户体验指标。\n这一步稳住了。",
          "next": "ch83-007",
          "effects": {
            "time": 10
          }
        },
        "ch83-005b": {
          "speaker": "narrator",
          "text": "你选了：CPU 超过 50% 就立刻告警。\n当时看着挺合理，代价很快就来了。",
          "next": "ch83-007",
          "effects": {
            "time": 10
          }
        },
        "ch83-005c": {
          "speaker": "narrator",
          "text": "你选了：只监控服务器指标，不看业务错误率。\n当时看着挺合理，代价很快就来了。",
          "next": "ch83-007",
          "effects": {
            "time": 10
          }
        },
        "ch83-007": {
          "speaker": "narrator",
          "text": "告警消息发到哪里，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "按严重程度分级：严重故障电话/短信，一般问题进工单或次日处理，并在告警里附带排查链接和运行手册",
              "next": "ch83-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：按严重程度分级：严重故障电话/短信，一般问题进工单或次日处理，并在告警里附带排查链接和运行手册",
              "why": "分级让紧急问题被立刻看到，非紧急问题不打扰人；排查信息齐全能缩短处理时间。"
            },
            {
              "text": "所有告警都发到同一个群，响铃 + @所有人",
              "next": "ch83-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：所有告警都发到同一个群，响铃 + @所有人",
              "why": "噪音太大，所有人都会习惯性忽略，包括真正的严重告警。"
            },
            {
              "text": "只记录日志不设告警，等用户投诉",
              "next": "ch83-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：只记录日志不设告警，等用户投诉",
              "why": "用户投诉时故障已经影响业务，损失已经发生。"
            }
          ]
        },
        "ch83-008a": {
          "speaker": "narrator",
          "text": "你选了：按严重程度分级：严重故障电话/短信，一般问题进工单或次日处理，并在告警里附带排查链接和运行手册。\n这一步稳住了。",
          "next": "ch83-010",
          "effects": {
            "time": 10
          }
        },
        "ch83-008b": {
          "speaker": "narrator",
          "text": "你选了：所有告警都发到同一个群，响铃 + @所有人。\n当时看着挺合理，代价很快就来了。",
          "next": "ch83-010",
          "effects": {
            "time": 10
          }
        },
        "ch83-008c": {
          "speaker": "narrator",
          "text": "你选了：只记录日志不设告警，等用户投诉。\n当时看着挺合理，代价很快就来了。",
          "next": "ch83-010",
          "effects": {
            "time": 10
          }
        },
        "ch83-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch83-end",
          "effects": {
            "time": 10
          }
        },
        "ch83-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch84",
      "number": "84",
      "title": "灰度发布",
      "tagline": "新版本全量上线 5 分钟，错误率飙升，所有用户同时受影响。",
      "goal": "用灰度发布逐步放量，出问题及时止损。",
      "status": "ready",
      "minutes": 110,
      "start": "ch84-001",
      "complete": {
        "title": "过关：灰度发布",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch84-001": {
          "app": "log",
          "badge": "LOG",
          "title": "灰度发布",
          "lines": [
            [
              "warn",
              "canary 1% -> 10%"
            ],
            [
              "err",
              "p99 latency 30ms -> 210ms"
            ]
          ]
        },
        "ch84-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "灰度发布",
          "lines": [
            [
              "ok",
              "if canary_error_rate > 2% { rollback(); }"
            ],
            [
              "dim",
              "（异常立即回滚）"
            ]
          ]
        },
        "ch84-007": {
          "app": "log",
          "badge": "LOG",
          "title": "灰度发布",
          "lines": [
            [
              "ok",
              "rollback complete: 100% traffic on v1.0.0"
            ],
            [
              "dim",
              "（问题被挡在 1% 用户内）"
            ]
          ]
        }
      },
      "nodes": {
        "ch84-001": {
          "speaker": "narrator",
          "text": "新版本全量上线 5 分钟，错误率飙升，所有用户同时受影响。\n问题就摆在眼前。",
          "next": "ch84-002",
          "effects": {
            "time": 10
          }
        },
        "ch84-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用灰度发布逐步放量，出问题及时止损。",
          "next": "ch84-003",
          "effects": {
            "time": 10
          }
        },
        "ch84-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch84-004",
          "effects": {
            "time": 10
          }
        },
        "ch84-004": {
          "speaker": "narrator",
          "text": "新版本上线怎么放量，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先放 1% 流量观察错误率和延迟，指标正常再逐步加到 10%、50%、100%，异常立即回滚",
              "next": "ch84-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先放 1% 流量观察错误率和延迟，指标正常再逐步加到 10%、50%、100%，异常立即回滚",
              "why": "小流量暴露问题时影响面很小，指标驱动放量比“感觉没问题”可靠得多。"
            },
            {
              "text": "测试通过就直接全量发布",
              "next": "ch84-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：测试通过就直接全量发布",
              "why": "测试覆盖不了真实流量和数据，一旦有问题所有用户一起受影响。"
            },
            {
              "text": "灰度只看有没有用户投诉",
              "next": "ch84-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：灰度只看有没有用户投诉",
              "why": "用户很少主动投诉，等投诉来了错误率可能已经很高了。"
            }
          ]
        },
        "ch84-005a": {
          "speaker": "narrator",
          "text": "你选了：先放 1% 流量观察错误率和延迟，指标正常再逐步加到 10%、50%、100%，异常立即回滚。\n这一步稳住了。",
          "next": "ch84-007",
          "effects": {
            "time": 10
          }
        },
        "ch84-005b": {
          "speaker": "narrator",
          "text": "你选了：测试通过就直接全量发布。\n当时看着挺合理，代价很快就来了。",
          "next": "ch84-007",
          "effects": {
            "time": 10
          }
        },
        "ch84-005c": {
          "speaker": "narrator",
          "text": "你选了：灰度只看有没有用户投诉。\n当时看着挺合理，代价很快就来了。",
          "next": "ch84-007",
          "effects": {
            "time": 10
          }
        },
        "ch84-007": {
          "speaker": "narrator",
          "text": "灰度期间发现新版本延迟升高，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "立刻把流量切回旧版本，保留现场日志和指标，定位原因后再放量",
              "next": "ch84-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：立刻把流量切回旧版本，保留现场日志和指标，定位原因后再放量",
              "why": "止损优先，回滚比现场调试快；保留现场才能找到真正原因。"
            },
            {
              "text": "继续观察一会儿，说不定延迟会自己降下来",
              "next": "ch84-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：继续观察一会儿，说不定延迟会自己降下来",
              "why": "问题通常不会自己消失，继续放量只会让更多用户受影响。"
            },
            {
              "text": "关掉新版本的日志，避免暴露问题",
              "next": "ch84-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：关掉新版本的日志，避免暴露问题",
              "why": "日志正是排查问题的依据，关掉之后回滚了也不知道为什么慢。"
            }
          ]
        },
        "ch84-008a": {
          "speaker": "narrator",
          "text": "你选了：立刻把流量切回旧版本，保留现场日志和指标，定位原因后再放量。\n这一步稳住了。",
          "next": "ch84-010",
          "effects": {
            "time": 10
          }
        },
        "ch84-008b": {
          "speaker": "narrator",
          "text": "你选了：继续观察一会儿，说不定延迟会自己降下来。\n当时看着挺合理，代价很快就来了。",
          "next": "ch84-010",
          "effects": {
            "time": 10
          }
        },
        "ch84-008c": {
          "speaker": "narrator",
          "text": "你选了：关掉新版本的日志，避免暴露问题。\n当时看着挺合理，代价很快就来了。",
          "next": "ch84-010",
          "effects": {
            "time": 10
          }
        },
        "ch84-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch84-end",
          "effects": {
            "time": 10
          }
        },
        "ch84-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch85",
      "number": "85",
      "title": "回滚策略",
      "tagline": "新版本上线出 bug，你想回滚，却发现数据库迁移已经把旧代码依赖的字段删了。",
      "goal": "确保每次发布都能回滚：代码回滚和数据库迁移都要向前兼容。",
      "status": "ready",
      "minutes": 110,
      "start": "ch85-001",
      "complete": {
        "title": "过关：回滚策略",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch85-001": {
          "app": "log",
          "badge": "LOG",
          "title": "回滚策略",
          "lines": [
            [
              "err",
              "rollback failed: column \"nickname\" does not exist"
            ],
            [
              "dim",
              "（迁移已删除旧列）"
            ]
          ]
        },
        "ch85-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "回滚策略",
          "lines": [
            [
              "ok",
              "ALTER TABLE users ADD COLUMN display_name TEXT;"
            ],
            [
              "dim",
              "-- 双写一段时间后再删除旧列"
            ]
          ]
        },
        "ch85-007": {
          "app": "bash",
          "badge": "SH",
          "title": "回滚策略",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ systemctl restart backend"
            ],
            [
              "ok",
              "rollback to v1.0.0 succeeded in 4s"
            ]
          ]
        }
      },
      "nodes": {
        "ch85-001": {
          "speaker": "narrator",
          "text": "新版本上线出 bug，你想回滚，却发现数据库迁移已经把旧代码依赖的字段删了。\n问题就摆在眼前。",
          "next": "ch85-002",
          "effects": {
            "time": 10
          }
        },
        "ch85-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：确保每次发布都能回滚：代码回滚和数据库迁移都要向前兼容。",
          "next": "ch85-003",
          "effects": {
            "time": 10
          }
        },
        "ch85-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch85-004",
          "effects": {
            "time": 10
          }
        },
        "ch85-004": {
          "speaker": "narrator",
          "text": "发布前怎么保证能回滚，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "保留上一版二进制，迁移采用扩展-收缩：先加新列并双写，旧代码仍能工作，确认后再删旧列",
              "next": "ch85-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：保留上一版二进制，迁移采用扩展-收缩：先加新列并双写，旧代码仍能工作，确认后再删旧列",
              "why": "代码回滚只需要换二进制，只要数据库还兼容旧代码，回滚就是几秒钟的事。"
            },
            {
              "text": "迁移里直接改列名、删列，一次到位",
              "next": "ch85-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：迁移里直接改列名、删列，一次到位",
              "why": "旧代码立刻无法工作，回滚旧版本时查询直接报错，恢复时间被拉长。"
            },
            {
              "text": "不做迁移，代码里直接兼容两种表结构",
              "next": "ch85-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：不做迁移，代码里直接兼容两种表结构",
              "why": "代码会越来越乱，而且总有一版表结构和代码不匹配，迟早出问题。"
            }
          ]
        },
        "ch85-005a": {
          "speaker": "narrator",
          "text": "你选了：保留上一版二进制，迁移采用扩展-收缩：先加新列并双写，旧代码仍能工作，确认后再删旧列。\n这一步稳住了。",
          "next": "ch85-007",
          "effects": {
            "time": 10
          }
        },
        "ch85-005b": {
          "speaker": "narrator",
          "text": "你选了：迁移里直接改列名、删列，一次到位。\n当时看着挺合理，代价很快就来了。",
          "next": "ch85-007",
          "effects": {
            "time": 10
          }
        },
        "ch85-005c": {
          "speaker": "narrator",
          "text": "你选了：不做迁移，代码里直接兼容两种表结构。\n当时看着挺合理，代价很快就来了。",
          "next": "ch85-007",
          "effects": {
            "time": 10
          }
        },
        "ch85-007": {
          "speaker": "narrator",
          "text": "回滚之后数据库里已经有新版本写入的数据，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "设计变更时就保证旧代码能读取新数据（新字段可空、有默认值），回滚后不丢数据",
              "next": "ch85-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：设计变更时就保证旧代码能读取新数据（新字段可空、有默认值），回滚后不丢数据",
              "why": "向前兼容的数据格式让新旧代码可以共存，回滚不需要清理数据。"
            },
            {
              "text": "回滚时顺便把新字段的数据全部删掉",
              "next": "ch85-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：回滚时顺便把新字段的数据全部删掉",
              "why": "新版本已经写入了用户数据，删掉就是真实数据丢失，而且不可恢复。"
            },
            {
              "text": "回滚前先手动改库，把新数据迁回旧格式",
              "next": "ch85-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：回滚前先手动改库，把新数据迁回旧格式",
              "why": "紧急情况下手动改库风险极高，容易改错或漏数据。"
            }
          ]
        },
        "ch85-008a": {
          "speaker": "narrator",
          "text": "你选了：设计变更时就保证旧代码能读取新数据（新字段可空、有默认值），回滚后不丢数据。\n这一步稳住了。",
          "next": "ch85-010",
          "effects": {
            "time": 10
          }
        },
        "ch85-008b": {
          "speaker": "narrator",
          "text": "你选了：回滚时顺便把新字段的数据全部删掉。\n当时看着挺合理，代价很快就来了。",
          "next": "ch85-010",
          "effects": {
            "time": 10
          }
        },
        "ch85-008c": {
          "speaker": "narrator",
          "text": "你选了：回滚前先手动改库，把新数据迁回旧格式。\n当时看着挺合理，代价很快就来了。",
          "next": "ch85-010",
          "effects": {
            "time": 10
          }
        },
        "ch85-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch85-end",
          "effects": {
            "time": 10
          }
        },
        "ch85-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch86",
      "number": "86",
      "title": "零停机部署",
      "tagline": "每次发布 `systemctl restart` 都要断 3 秒，用户总能刷到 502。",
      "goal": "用蓝绿或滚动部署实现零停机发布。",
      "status": "ready",
      "minutes": 110,
      "start": "ch86-001",
      "complete": {
        "title": "过关：零停机部署",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch86-001": {
          "app": "log",
          "badge": "LOG",
          "title": "零停机部署",
          "lines": [
            [
              "err",
              "restarting backend: 502 for 3s"
            ],
            [
              "dim",
              "（每次发布都断几秒）"
            ]
          ]
        },
        "ch86-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "零停机部署",
          "lines": [
            [
              "out",
              "upstream backend {"
            ],
            [
              "ok",
              "    server 127.0.0.1:3000;"
            ],
            [
              "dim",
              "    server 127.0.0.1:3001 backup;"
            ]
          ]
        },
        "ch86-007": {
          "app": "bash",
          "badge": "SH",
          "title": "零停机部署",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ nginx -s reload"
            ],
            [
              "ok",
              "new version serving 0 errors"
            ]
          ]
        }
      },
      "nodes": {
        "ch86-001": {
          "speaker": "narrator",
          "text": "每次发布 `systemctl restart` 都要断 3 秒，用户总能刷到 502。\n问题就摆在眼前。",
          "next": "ch86-002",
          "effects": {
            "time": 10
          }
        },
        "ch86-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用蓝绿或滚动部署实现零停机发布。",
          "next": "ch86-003",
          "effects": {
            "time": 10
          }
        },
        "ch86-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch86-004",
          "effects": {
            "time": 10
          }
        },
        "ch86-004": {
          "speaker": "narrator",
          "text": "只有一台服务器，怎么做到零停机发布，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用反向代理切流：旧版本继续服务，新版本在另一个端口启动并通过健康检查后切换 upstream，再停旧版本",
              "next": "ch86-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用反向代理切流：旧版本继续服务，新版本在另一个端口启动并通过健康检查后切换 upstream，再停旧版本",
              "why": "新旧版本并存，代理只在健康检查通过后切流，用户不会碰到连接被拒绝的瞬间。"
            },
            {
              "text": "停掉旧服务，启动新服务，中间几秒断了就断了",
              "next": "ch86-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：停掉旧服务，启动新服务，中间几秒断了就断了",
              "why": "每次发布都产生错误和投诉，频繁发布时用户体感极差。"
            },
            {
              "text": "用 `kill -9` 后再起新进程，快一点",
              "next": "ch86-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 `kill -9` 后再起新进程，快一点",
              "why": "强杀会切断正在处理的请求，还可能留下损坏的数据和文件。"
            }
          ]
        },
        "ch86-005a": {
          "speaker": "narrator",
          "text": "你选了：用反向代理切流：旧版本继续服务，新版本在另一个端口启动并通过健康检查后切换 upstream，再停旧版本。\n这一步稳住了。",
          "next": "ch86-007",
          "effects": {
            "time": 10
          }
        },
        "ch86-005b": {
          "speaker": "narrator",
          "text": "你选了：停掉旧服务，启动新服务，中间几秒断了就断了。\n当时看着挺合理，代价很快就来了。",
          "next": "ch86-007",
          "effects": {
            "time": 10
          }
        },
        "ch86-005c": {
          "speaker": "narrator",
          "text": "你选了：用 `kill -9` 后再起新进程，快一点。\n当时看着挺合理，代价很快就来了。",
          "next": "ch86-007",
          "effects": {
            "time": 10
          }
        },
        "ch86-007": {
          "speaker": "narrator",
          "text": "新版本启动失败了，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "代理保持旧版本 upstream 不变，部署脚本报错退出，旧版本继续服务",
              "next": "ch86-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：代理保持旧版本 upstream 不变，部署脚本报错退出，旧版本继续服务",
              "why": "健康检查没通过就不切流，故障被挡在发布阶段，用户完全无感。"
            },
            {
              "text": "先停旧版本再启动新版本，反正回滚也一样",
              "next": "ch86-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：先停旧版本再启动新版本，反正回滚也一样",
              "why": "新版本起不来时旧版本已经停了，直接变成全站不可用。"
            },
            {
              "text": "新版本启动失败就自动重试 10 次，不管旧版本",
              "next": "ch86-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：新版本启动失败就自动重试 10 次，不管旧版本",
              "why": "重试期间没有服务在跑，用户已经看到错误，问题只会更久。"
            }
          ]
        },
        "ch86-008a": {
          "speaker": "narrator",
          "text": "你选了：代理保持旧版本 upstream 不变，部署脚本报错退出，旧版本继续服务。\n这一步稳住了。",
          "next": "ch86-010",
          "effects": {
            "time": 10
          }
        },
        "ch86-008b": {
          "speaker": "narrator",
          "text": "你选了：先停旧版本再启动新版本，反正回滚也一样。\n当时看着挺合理，代价很快就来了。",
          "next": "ch86-010",
          "effects": {
            "time": 10
          }
        },
        "ch86-008c": {
          "speaker": "narrator",
          "text": "你选了：新版本启动失败就自动重试 10 次，不管旧版本。\n当时看着挺合理，代价很快就来了。",
          "next": "ch86-010",
          "effects": {
            "time": 10
          }
        },
        "ch86-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch86-end",
          "effects": {
            "time": 10
          }
        },
        "ch86-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch87",
      "number": "87",
      "title": "容器构建",
      "tagline": "你的 Dockerfile 把整个源码和 `target/` 一起 COPY 进去，镜像 1.8GB，每次构建还要重新下载依赖。",
      "goal": "用多阶段构建和正确的层顺序减小镜像、加速构建。",
      "status": "ready",
      "minutes": 110,
      "start": "ch87-001",
      "complete": {
        "title": "过关：容器构建",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch87-001": {
          "app": "bash",
          "badge": "SH",
          "title": "容器构建",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ docker images backend"
            ],
            [
              "err",
              "backend latest 1.82GB"
            ]
          ]
        },
        "ch87-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "容器构建",
          "lines": [
            [
              "out",
              "FROM rust:1.80 AS builder"
            ],
            [
              "out",
              "FROM debian:bookworm-slim"
            ],
            [
              "ok",
              "COPY --from=builder /app/target/release/backend /usr/local/bin/backend"
            ]
          ]
        },
        "ch87-007": {
          "app": "bash",
          "badge": "SH",
          "title": "容器构建",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ docker images backend"
            ],
            [
              "ok",
              "backend latest 48MB"
            ]
          ]
        }
      },
      "nodes": {
        "ch87-001": {
          "speaker": "narrator",
          "text": "你的 Dockerfile 把整个源码和 `target/` 一起 COPY 进去，镜像 1.8GB，每次构建还要重新下载依赖。\n问题就摆在眼前。",
          "next": "ch87-002",
          "effects": {
            "time": 10
          }
        },
        "ch87-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用多阶段构建和正确的层顺序减小镜像、加速构建。",
          "next": "ch87-003",
          "effects": {
            "time": 10
          }
        },
        "ch87-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch87-004",
          "effects": {
            "time": 10
          }
        },
        "ch87-004": {
          "speaker": "narrator",
          "text": "Rust 服务的镜像怎么构建，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "多阶段构建：builder 阶段编译，运行时阶段只 COPY 二进制和必要文件，基于精简基础镜像",
              "next": "ch87-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：多阶段构建：builder 阶段编译，运行时阶段只 COPY 二进制和必要文件，基于精简基础镜像",
              "why": "最终镜像不含编译器、源码和缓存，体积从 GB 级降到几十 MB，攻击面也小得多。"
            },
            {
              "text": "直接 `FROM rust:latest` 然后 COPY 整个项目",
              "next": "ch87-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接 `FROM rust:latest` 然后 COPY 整个项目",
              "why": "镜像里带着整个工具链和源码，体积巨大，拉取和部署都慢。"
            },
            {
              "text": "构建完把 `target/` 留在镜像里方便调试",
              "next": "ch87-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：构建完把 `target/` 留在镜像里方便调试",
              "why": "`target/` 动辄几个 GB，镜像传输和启动都会受影响。"
            }
          ]
        },
        "ch87-005a": {
          "speaker": "narrator",
          "text": "你选了：多阶段构建：builder 阶段编译，运行时阶段只 COPY 二进制和必要文件，基于精简基础镜像。\n这一步稳住了。",
          "next": "ch87-007",
          "effects": {
            "time": 10
          }
        },
        "ch87-005b": {
          "speaker": "narrator",
          "text": "你选了：直接 `FROM rust:latest` 然后 COPY 整个项目。\n当时看着挺合理，代价很快就来了。",
          "next": "ch87-007",
          "effects": {
            "time": 10
          }
        },
        "ch87-005c": {
          "speaker": "narrator",
          "text": "你选了：构建完把 `target/` 留在镜像里方便调试。\n当时看着挺合理，代价很快就来了。",
          "next": "ch87-007",
          "effects": {
            "time": 10
          }
        },
        "ch87-007": {
          "speaker": "narrator",
          "text": "每次改一行代码都要重新下载所有依赖，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先 COPY `Cargo.toml` 和 `Cargo.lock` 并构建依赖层，再 COPY 源码，利用层缓存",
              "next": "ch87-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先 COPY `Cargo.toml` 和 `Cargo.lock` 并构建依赖层，再 COPY 源码，利用层缓存",
              "why": "依赖层只在 `Cargo.lock` 变化时重建，日常改代码时大部分构建直接命中缓存。"
            },
            {
              "text": "每次构建前先 `docker build --no-cache` 保证干净",
              "next": "ch87-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：每次构建前先 `docker build --no-cache` 保证干净",
              "why": "每次都从零下载依赖和编译，构建时间从几十秒变成十几分钟。"
            },
            {
              "text": "把所有内容 COPY 成一层，减少层数",
              "next": "ch87-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把所有内容 COPY 成一层，减少层数",
              "why": "任何文件变化都会让整层缓存失效，依赖层每次都重建。"
            }
          ]
        },
        "ch87-008a": {
          "speaker": "narrator",
          "text": "你选了：先 COPY `Cargo.toml` 和 `Cargo.lock` 并构建依赖层，再 COPY 源码，利用层缓存。\n这一步稳住了。",
          "next": "ch87-010",
          "effects": {
            "time": 10
          }
        },
        "ch87-008b": {
          "speaker": "narrator",
          "text": "你选了：每次构建前先 `docker build --no-cache` 保证干净。\n当时看着挺合理，代价很快就来了。",
          "next": "ch87-010",
          "effects": {
            "time": 10
          }
        },
        "ch87-008c": {
          "speaker": "narrator",
          "text": "你选了：把所有内容 COPY 成一层，减少层数。\n当时看着挺合理，代价很快就来了。",
          "next": "ch87-010",
          "effects": {
            "time": 10
          }
        },
        "ch87-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch87-end",
          "effects": {
            "time": 10
          }
        },
        "ch87-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch88",
      "number": "88",
      "title": "容器运行",
      "tagline": "容器里服务以 root 跑，日志时间全是 UTC，`docker stop` 要等 10 秒才退出。",
      "goal": "正确配置容器：非 root、信号处理、时区。",
      "status": "ready",
      "minutes": 110,
      "start": "ch88-001",
      "complete": {
        "title": "过关：容器运行",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch88-001": {
          "app": "bash",
          "badge": "SH",
          "title": "容器运行",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ docker inspect -f '{{.Config.User}}' backend"
            ],
            [
              "err",
              "User = root"
            ],
            [
              "dim",
              "（空 = root）"
            ]
          ]
        },
        "ch88-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "容器运行",
          "lines": [
            [
              "ok",
              "USER app"
            ],
            [
              "ok",
              "ENTRYPOINT ['/usr/local/bin/backend']"
            ]
          ]
        },
        "ch88-007": {
          "app": "bash",
          "badge": "SH",
          "title": "容器运行",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ docker stop backend"
            ],
            [
              "ok",
              "backend (exit 0) in 0.4s"
            ]
          ]
        }
      },
      "nodes": {
        "ch88-001": {
          "speaker": "narrator",
          "text": "容器里服务以 root 跑，日志时间全是 UTC，`docker stop` 要等 10 秒才退出。\n问题就摆在眼前。",
          "next": "ch88-002",
          "effects": {
            "time": 10
          }
        },
        "ch88-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确配置容器：非 root、信号处理、时区。",
          "next": "ch88-003",
          "effects": {
            "time": 10
          }
        },
        "ch88-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch88-004",
          "effects": {
            "time": 10
          }
        },
        "ch88-004": {
          "speaker": "narrator",
          "text": "容器里的进程用什么用户运行，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "创建非 root 用户运行服务，文件权限只给需要的目录",
              "next": "ch88-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：创建非 root 用户运行服务，文件权限只给需要的目录",
              "why": "容器逃逸时非 root 权限受限，攻击者拿到容器也拿不到宿主机 root。"
            },
            {
              "text": "用默认 root 运行，省得配权限",
              "next": "ch88-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用默认 root 运行，省得配权限",
              "why": "容器内的 root 在逃逸或挂载宿主目录时风险极大，安全扫描也会报警。"
            },
            {
              "text": "用宿主机的 root 账号映射进去",
              "next": "ch88-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用宿主机的 root 账号映射进去",
              "why": "这等于把宿主权限直接给了容器，隔离形同虚设。"
            }
          ]
        },
        "ch88-005a": {
          "speaker": "narrator",
          "text": "你选了：创建非 root 用户运行服务，文件权限只给需要的目录。\n这一步稳住了。",
          "next": "ch88-007",
          "effects": {
            "time": 10
          }
        },
        "ch88-005b": {
          "speaker": "narrator",
          "text": "你选了：用默认 root 运行，省得配权限。\n当时看着挺合理，代价很快就来了。",
          "next": "ch88-007",
          "effects": {
            "time": 10
          }
        },
        "ch88-005c": {
          "speaker": "narrator",
          "text": "你选了：用宿主机的 root 账号映射进去。\n当时看着挺合理，代价很快就来了。",
          "next": "ch88-007",
          "effects": {
            "time": 10
          }
        },
        "ch88-007": {
          "speaker": "narrator",
          "text": "`docker stop` 每次都要等 10 秒才退出，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 exec 形式启动二进制（`ENTRYPOINT ['/usr/local/bin/backend']`），让进程能直接收到 SIGTERM 并优雅退出",
              "next": "ch88-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 exec 形式启动二进制（`ENTRYPOINT ['/usr/local/bin/backend']`），让进程能直接收到 SIGTERM 并优雅退出",
              "why": "shell 形式启动会让 PID 1 是 shell，SIGTERM 传不到 Rust 进程，只能等超时被强杀。"
            },
            {
              "text": "把 stop timeout 调到 1 秒，快速退出",
              "next": "ch88-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把 stop timeout 调到 1 秒，快速退出",
              "why": "请求被硬切断，优雅停机逻辑根本没机会执行。"
            },
            {
              "text": "用 `CMD backend` 启动，反正效果一样",
              "next": "ch88-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 `CMD backend` 启动，反正效果一样",
              "why": "`CMD backend` 在镜像里会走 shell 形式，同样收不到 SIGTERM。"
            }
          ]
        },
        "ch88-008a": {
          "speaker": "narrator",
          "text": "你选了：用 exec 形式启动二进制（`ENTRYPOINT ['/usr/local/bin/backend']`），让进程能直接收到 SIGTERM 并优雅退出。\n这一步稳住了。",
          "next": "ch88-010",
          "effects": {
            "time": 10
          }
        },
        "ch88-008b": {
          "speaker": "narrator",
          "text": "你选了：把 stop timeout 调到 1 秒，快速退出。\n当时看着挺合理，代价很快就来了。",
          "next": "ch88-010",
          "effects": {
            "time": 10
          }
        },
        "ch88-008c": {
          "speaker": "narrator",
          "text": "你选了：用 `CMD backend` 启动，反正效果一样。\n当时看着挺合理，代价很快就来了。",
          "next": "ch88-010",
          "effects": {
            "time": 10
          }
        },
        "ch88-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch88-end",
          "effects": {
            "time": 10
          }
        },
        "ch88-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch89",
      "number": "89",
      "title": "真实客户端 IP",
      "tagline": "上线 nginx 之后，日志里所有请求的 IP 都变成了 `127.0.0.1`，限流和封禁全失效了。",
      "goal": "让后端拿到真实客户端 IP，同时别被伪造的头骗了。",
      "status": "ready",
      "minutes": 110,
      "start": "ch89-001",
      "complete": {
        "title": "过关：真实客户端 IP",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch89-001": {
          "app": "log",
          "badge": "LOG",
          "title": "真实客户端 IP",
          "lines": [
            [
              "warn",
              "POST /api/login ip=127.0.0.1"
            ],
            [
              "warn",
              "POST /api/login ip=127.0.0.1"
            ],
            [
              "dim",
              "（真实 IP 全丢了）"
            ]
          ]
        },
        "ch89-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "真实客户端 IP",
          "lines": [
            [
              "ok",
              "proxy_set_header X-Real-IP $remote_addr;"
            ],
            [
              "ok",
              "proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;"
            ]
          ]
        },
        "ch89-007": {
          "app": "log",
          "badge": "LOG",
          "title": "真实客户端 IP",
          "lines": [
            [
              "ok",
              "POST /api/login ip=203.0.113.7"
            ],
            [
              "dim",
              "（来自可信代理的一跳）"
            ]
          ]
        }
      },
      "nodes": {
        "ch89-001": {
          "speaker": "narrator",
          "text": "上线 nginx 之后，日志里所有请求的 IP 都变成了 `127.0.0.1`，限流和封禁全失效了。\n问题就摆在眼前。",
          "next": "ch89-002",
          "effects": {
            "time": 10
          }
        },
        "ch89-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：让后端拿到真实客户端 IP，同时别被伪造的头骗了。",
          "next": "ch89-003",
          "effects": {
            "time": 10
          }
        },
        "ch89-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch89-004",
          "effects": {
            "time": 10
          }
        },
        "ch89-004": {
          "speaker": "narrator",
          "text": "后端拿不到真实客户端 IP，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "nginx 用 `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for` 传递，后端只信任来自本机代理的 `X-Forwarded-For` 最后一跳",
              "next": "ch89-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：nginx 用 `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for` 传递，后端只信任来自本机代理的 `X-Forwarded-For` 最后一跳",
              "why": "代理会追加自己的地址，客户端伪造的 `X-Forwarded-For` 在前面，只取可信代理写入的那一跳才安全。"
            },
            {
              "text": "直接把客户端传来的 `X-Forwarded-For` 整个信了",
              "next": "ch89-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接把客户端传来的 `X-Forwarded-For` 整个信了",
              "why": "任何人都能带一个 `X-Forwarded-For: 1.2.3.4` 来绕过限流和封禁。"
            },
            {
              "text": "后端监听 `0.0.0.0` 并且不走代理，让客户端直连",
              "next": "ch89-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：后端监听 `0.0.0.0` 并且不走代理，让客户端直连",
              "why": "这样确实能看到真实 IP，但失去了 HTTPS、缓存和限流，还暴露了后端端口。"
            }
          ]
        },
        "ch89-005a": {
          "speaker": "narrator",
          "text": "你选了：nginx 用 `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for` 传递，后端只信任来自本机代理的 `X-Forwarded-For` 最后一跳。\n这一步稳住了。",
          "next": "ch89-007",
          "effects": {
            "time": 10
          }
        },
        "ch89-005b": {
          "speaker": "narrator",
          "text": "你选了：直接把客户端传来的 `X-Forwarded-For` 整个信了。\n当时看着挺合理，代价很快就来了。",
          "next": "ch89-007",
          "effects": {
            "time": 10
          }
        },
        "ch89-005c": {
          "speaker": "narrator",
          "text": "你选了：后端监听 `0.0.0.0` 并且不走代理，让客户端直连。\n当时看着挺合理，代价很快就来了。",
          "next": "ch89-007",
          "effects": {
            "time": 10
          }
        },
        "ch89-007": {
          "speaker": "narrator",
          "text": "限流要用真实 IP，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 nginx 的 `$binary_remote_addr` 或后端解析后的可信 IP 做限流键，并在应用里记录同样的值",
              "next": "ch89-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 nginx 的 `$binary_remote_addr` 或后端解析后的可信 IP 做限流键，并在应用里记录同样的值",
              "why": "前后端用同一个 IP 值，限流、封禁和日志才能对得上，排查时不会互相矛盾。"
            },
            {
              "text": "用 `X-Forwarded-For` 整个字符串当限流键",
              "next": "ch89-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用 `X-Forwarded-For` 整个字符串当限流键",
              "why": "攻击者每次换一个伪造值就能换一个限流桶，限流形同虚设。"
            },
            {
              "text": "只靠 IP 限流，不看账号和令牌",
              "next": "ch89-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：只靠 IP 限流，不看账号和令牌",
              "why": "NAT 后面的很多正常用户共用一个 IP 会被误伤，攻击者用代理池又能绕过。"
            }
          ]
        },
        "ch89-008a": {
          "speaker": "narrator",
          "text": "你选了：用 nginx 的 `$binary_remote_addr` 或后端解析后的可信 IP 做限流键，并在应用里记录同样的值。\n这一步稳住了。",
          "next": "ch89-010",
          "effects": {
            "time": 10
          }
        },
        "ch89-008b": {
          "speaker": "narrator",
          "text": "你选了：用 `X-Forwarded-For` 整个字符串当限流键。\n当时看着挺合理，代价很快就来了。",
          "next": "ch89-010",
          "effects": {
            "time": 10
          }
        },
        "ch89-008c": {
          "speaker": "narrator",
          "text": "你选了：只靠 IP 限流，不看账号和令牌。\n当时看着挺合理，代价很快就来了。",
          "next": "ch89-010",
          "effects": {
            "time": 10
          }
        },
        "ch89-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch89-end",
          "effects": {
            "time": 10
          }
        },
        "ch89-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch90",
      "number": "90",
      "title": "证书与 HTTPS",
      "tagline": "周日凌晨 3 点，Let's Encrypt 证书过期，所有浏览器都弹出了红色警告。",
      "goal": "自动续期证书，并让 HTTPS 和 HSTS 配置正确。",
      "status": "ready",
      "minutes": 110,
      "start": "ch90-001",
      "complete": {
        "title": "过关：证书与 HTTPS",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch90-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "证书与 HTTPS",
          "lines": [
            [
              "err",
              "NET::ERR_CERT_DATE_INVALID"
            ],
            [
              "dim",
              "（证书过期）"
            ]
          ]
        },
        "ch90-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "证书与 HTTPS",
          "lines": [
            [
              "ok",
              "return 301 https://$host$request_uri;"
            ],
            [
              "ok",
              "add_header Strict-Transport-Security 'max-age=31536000' always;"
            ]
          ]
        },
        "ch90-007": {
          "app": "bash",
          "badge": "SH",
          "title": "证书与 HTTPS",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ certbot renew --dry-run"
            ],
            [
              "ok",
              "Congratulations, all simulated renewals succeeded"
            ]
          ]
        }
      },
      "nodes": {
        "ch90-001": {
          "speaker": "narrator",
          "text": "周日凌晨 3 点，Let's Encrypt 证书过期，所有浏览器都弹出了红色警告。\n问题就摆在眼前。",
          "next": "ch90-002",
          "effects": {
            "time": 10
          }
        },
        "ch90-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：自动续期证书，并让 HTTPS 和 HSTS 配置正确。",
          "next": "ch90-003",
          "effects": {
            "time": 10
          }
        },
        "ch90-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch90-004",
          "effects": {
            "time": 10
          }
        },
        "ch90-004": {
          "speaker": "narrator",
          "text": "证书怎么续期，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 certbot 或 acme.sh 的定时任务自动续期，续期后自动 reload nginx，并加证书过期监控",
              "next": "ch90-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 certbot 或 acme.sh 的定时任务自动续期，续期后自动 reload nginx，并加证书过期监控",
              "why": "自动续期从根上避免过期；过期监控是第二道保险，防止续期脚本静默失败。"
            },
            {
              "text": "手动买一年证书，到期前在日历上记一笔",
              "next": "ch90-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：手动买一年证书，到期前在日历上记一笔",
              "why": "人总会忘，或者记了但那天在休假，到期当天才发现全站报警。"
            },
            {
              "text": "续期脚本失败也不管，反正证书还没过期",
              "next": "ch90-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：续期脚本失败也不管，反正证书还没过期",
              "why": "脚本可能已经失败了好几天，直到过期那一刻才爆发，那时已经来不及。"
            }
          ]
        },
        "ch90-005a": {
          "speaker": "narrator",
          "text": "你选了：用 certbot 或 acme.sh 的定时任务自动续期，续期后自动 reload nginx，并加证书过期监控。\n这一步稳住了。",
          "next": "ch90-007",
          "effects": {
            "time": 10
          }
        },
        "ch90-005b": {
          "speaker": "narrator",
          "text": "你选了：手动买一年证书，到期前在日历上记一笔。\n当时看着挺合理，代价很快就来了。",
          "next": "ch90-007",
          "effects": {
            "time": 10
          }
        },
        "ch90-005c": {
          "speaker": "narrator",
          "text": "你选了：续期脚本失败也不管，反正证书还没过期。\n当时看着挺合理，代价很快就来了。",
          "next": "ch90-007",
          "effects": {
            "time": 10
          }
        },
        "ch90-007": {
          "speaker": "narrator",
          "text": "HTTP 访问怎么处理，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "80 端口 301 重定向到 HTTPS，并加 `Strict-Transport-Security`（先短 `max-age` 再逐步加长），同时保留 ACME 验证路径",
              "next": "ch90-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：80 端口 301 重定向到 HTTPS，并加 `Strict-Transport-Security`（先短 `max-age` 再逐步加长），同时保留 ACME 验证路径",
              "why": "跳转保证用户始终走加密连接；HSTS 防止被降级攻击；保留验证路径续期才能成功。"
            },
            {
              "text": "HTTP 和 HTTPS 都直接提供内容，不跳转",
              "next": "ch90-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：HTTP 和 HTTPS 都直接提供内容，不跳转",
              "why": "用户可能一直用明文访问，密码和 Cookie 在公共网络上被截获。"
            },
            {
              "text": "一上来就设 `max-age=63072000; includeSubDomains; preload`",
              "next": "ch90-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：一上来就设 `max-age=63072000; includeSubDomains; preload`",
              "why": "一旦配置有误或某个子域还不支持 HTTPS，浏览器会长期拒绝访问，回滚都很难。"
            }
          ]
        },
        "ch90-008a": {
          "speaker": "narrator",
          "text": "你选了：80 端口 301 重定向到 HTTPS，并加 `Strict-Transport-Security`（先短 `max-age` 再逐步加长），同时保留 ACME 验证路径。\n这一步稳住了。",
          "next": "ch90-010",
          "effects": {
            "time": 10
          }
        },
        "ch90-008b": {
          "speaker": "narrator",
          "text": "你选了：HTTP 和 HTTPS 都直接提供内容，不跳转。\n当时看着挺合理，代价很快就来了。",
          "next": "ch90-010",
          "effects": {
            "time": 10
          }
        },
        "ch90-008c": {
          "speaker": "narrator",
          "text": "你选了：一上来就设 `max-age=63072000; includeSubDomains; preload`。\n当时看着挺合理，代价很快就来了。",
          "next": "ch90-010",
          "effects": {
            "time": 10
          }
        },
        "ch90-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch90-end",
          "effects": {
            "time": 10
          }
        },
        "ch90-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch91",
      "number": "91",
      "title": "重置密码令牌",
      "tagline": "你发现重置密码的令牌是 `user_id + 时间戳`，改一下就能重置别人的密码。",
      "goal": "生成安全的重置令牌，并正确使用和失效。",
      "status": "ready",
      "minutes": 110,
      "start": "ch91-001",
      "complete": {
        "title": "过关：重置密码令牌",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch91-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "重置密码令牌",
          "lines": [
            [
              "err",
              "token = format!('{}-{}', user_id, now.timestamp())"
            ],
            [
              "dim",
              "（可预测）"
            ]
          ]
        },
        "ch91-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "重置密码令牌",
          "lines": [
            [
              "ok",
              "let token = rand::rngs::OsRng.gen::<[u8; 32]>();"
            ],
            [
              "ok",
              "store_hash(sha256(token), expires_in = 20 min)"
            ]
          ]
        },
        "ch91-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "重置密码令牌",
          "lines": [
            [
              "ok",
              "密码已重置，所有设备已退出登录"
            ],
            [
              "dim",
              "（令牌已失效）"
            ]
          ]
        }
      },
      "nodes": {
        "ch91-001": {
          "speaker": "narrator",
          "text": "你发现重置密码的令牌是 `user_id + 时间戳`，改一下就能重置别人的密码。\n问题就摆在眼前。",
          "next": "ch91-002",
          "effects": {
            "time": 10
          }
        },
        "ch91-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：生成安全的重置令牌，并正确使用和失效。",
          "next": "ch91-003",
          "effects": {
            "time": 10
          }
        },
        "ch91-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch91-004",
          "effects": {
            "time": 10
          }
        },
        "ch91-004": {
          "speaker": "narrator",
          "text": "重置密码令牌怎么生成，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用 CSPRNG 生成 32 字节随机数，数据库只存它的哈希，有效期 15-30 分钟，用一次即失效",
              "next": "ch91-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用 CSPRNG 生成 32 字节随机数，数据库只存它的哈希，有效期 15-30 分钟，用一次即失效",
              "why": "随机令牌猜不到；只存哈希，数据库泄露也拿不到可用令牌；短有效期和一次性降低被滥用的机会。"
            },
            {
              "text": "用 `user_id + 当前时间戳` 拼成令牌",
              "next": "ch91-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：用 `user_id + 当前时间戳` 拼成令牌",
              "why": "可预测，攻击者试几个时间就能重置任何人的密码。"
            },
            {
              "text": "用 UUID v1 或自增 ID 当令牌",
              "next": "ch91-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：用 UUID v1 或自增 ID 当令牌",
              "why": "UUID v1 带时间和 MAC，可预测；自增 ID 更容易枚举。"
            }
          ]
        },
        "ch91-005a": {
          "speaker": "narrator",
          "text": "你选了：用 CSPRNG 生成 32 字节随机数，数据库只存它的哈希，有效期 15-30 分钟，用一次即失效。\n这一步稳住了。",
          "next": "ch91-007",
          "effects": {
            "time": 10
          }
        },
        "ch91-005b": {
          "speaker": "narrator",
          "text": "你选了：用 `user_id + 当前时间戳` 拼成令牌。\n当时看着挺合理，代价很快就来了。",
          "next": "ch91-007",
          "effects": {
            "time": 10
          }
        },
        "ch91-005c": {
          "speaker": "narrator",
          "text": "你选了：用 UUID v1 或自增 ID 当令牌。\n当时看着挺合理，代价很快就来了。",
          "next": "ch91-007",
          "effects": {
            "time": 10
          }
        },
        "ch91-007": {
          "speaker": "narrator",
          "text": "重置密码成功后，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "把该用户的所有会话失效，通知用户邮箱，并让这个令牌立刻作废",
              "next": "ch91-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：把该用户的所有会话失效，通知用户邮箱，并让这个令牌立刻作废",
              "why": "攻击者如果已经登录，改密码后旧会话仍在；失效所有会话才是真夺回账号。"
            },
            {
              "text": "只改密码，不管已登录的会话",
              "next": "ch91-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只改密码，不管已登录的会话",
              "why": "被冒用的账号改完密码还是被攻击者留着后门。"
            },
            {
              "text": "令牌留 7 天有效，方便用户慢慢改",
              "next": "ch91-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：令牌留 7 天有效，方便用户慢慢改",
              "why": "邮箱被入侵时，攻击者有整整一周时间重置密码。"
            }
          ]
        },
        "ch91-008a": {
          "speaker": "narrator",
          "text": "你选了：把该用户的所有会话失效，通知用户邮箱，并让这个令牌立刻作废。\n这一步稳住了。",
          "next": "ch91-010",
          "effects": {
            "time": 10
          }
        },
        "ch91-008b": {
          "speaker": "narrator",
          "text": "你选了：只改密码，不管已登录的会话。\n当时看着挺合理，代价很快就来了。",
          "next": "ch91-010",
          "effects": {
            "time": 10
          }
        },
        "ch91-008c": {
          "speaker": "narrator",
          "text": "你选了：令牌留 7 天有效，方便用户慢慢改。\n当时看着挺合理，代价很快就来了。",
          "next": "ch91-010",
          "effects": {
            "time": 10
          }
        },
        "ch91-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch91-end",
          "effects": {
            "time": 10
          }
        },
        "ch91-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch92",
      "number": "92",
      "title": "刷新令牌",
      "tagline": "用户改了密码、封了号，手里的 JWT 还能用 24 小时，因为令牌无法撤销。",
      "goal": "用短期访问令牌 + 可撤销的刷新令牌，兼顾安全和体验。",
      "status": "ready",
      "minutes": 110,
      "start": "ch92-001",
      "complete": {
        "title": "过关：刷新令牌",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch92-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "刷新令牌",
          "lines": [
            [
              "ok",
              "access_ttl = 15 min"
            ],
            [
              "ok",
              "refresh_token: stored in db, rotated on use"
            ]
          ]
        },
        "ch92-004": {
          "app": "log",
          "badge": "LOG",
          "title": "刷新令牌",
          "lines": [
            [
              "warn",
              "refresh token reused -> all sessions revoked"
            ],
            [
              "dim",
              "（疑似被盗）"
            ]
          ]
        },
        "ch92-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "刷新令牌",
          "lines": [
            [
              "ok",
              "POST /api/logout 204"
            ],
            [
              "ok",
              "refresh token deleted"
            ]
          ]
        }
      },
      "nodes": {
        "ch92-001": {
          "speaker": "narrator",
          "text": "用户改了密码、封了号，手里的 JWT 还能用 24 小时，因为令牌无法撤销。\n问题就摆在眼前。",
          "next": "ch92-002",
          "effects": {
            "time": 10
          }
        },
        "ch92-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：用短期访问令牌 + 可撤销的刷新令牌，兼顾安全和体验。",
          "next": "ch92-003",
          "effects": {
            "time": 10
          }
        },
        "ch92-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch92-004",
          "effects": {
            "time": 10
          }
        },
        "ch92-004": {
          "speaker": "narrator",
          "text": "登录令牌怎么设计，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "访问令牌短期有效（15 分钟），刷新令牌长期但存数据库、可撤销，刷新时轮换并检测重复使用",
              "next": "ch92-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：访问令牌短期有效（15 分钟），刷新令牌长期但存数据库、可撤销，刷新时轮换并检测重复使用",
              "why": "短访问令牌让泄露窗口小，刷新令牌可撤销让封号、改密立即生效，轮换能发现令牌被盗。"
            },
            {
              "text": "签发 7 天有效的 JWT，不存数据库",
              "next": "ch92-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：签发 7 天有效的 JWT，不存数据库",
              "why": "无状态 JWT 无法撤销，封号或改密后令牌还能用好几天。"
            },
            {
              "text": "刷新令牌永不过期，省得用户重新登录",
              "next": "ch92-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：刷新令牌永不过期，省得用户重新登录",
              "why": "令牌一旦泄露就是永久访问权，而且没有机会在长期不活跃后收回。"
            }
          ]
        },
        "ch92-005a": {
          "speaker": "narrator",
          "text": "你选了：访问令牌短期有效（15 分钟），刷新令牌长期但存数据库、可撤销，刷新时轮换并检测重复使用。\n这一步稳住了。",
          "next": "ch92-007",
          "effects": {
            "time": 10
          }
        },
        "ch92-005b": {
          "speaker": "narrator",
          "text": "你选了：签发 7 天有效的 JWT，不存数据库。\n当时看着挺合理，代价很快就来了。",
          "next": "ch92-007",
          "effects": {
            "time": 10
          }
        },
        "ch92-005c": {
          "speaker": "narrator",
          "text": "你选了：刷新令牌永不过期，省得用户重新登录。\n当时看着挺合理，代价很快就来了。",
          "next": "ch92-007",
          "effects": {
            "time": 10
          }
        },
        "ch92-007": {
          "speaker": "narrator",
          "text": "用户点击退出登录，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "删除服务端的刷新令牌记录，并把当前访问令牌加入短期黑名单直到过期",
              "next": "ch92-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：删除服务端的刷新令牌记录，并把当前访问令牌加入短期黑名单直到过期",
              "why": "刷新令牌删除后无法再换新令牌，访问令牌最多 15 分钟也失效，退出才算完整。"
            },
            {
              "text": "只让前端把令牌从 localStorage 删掉",
              "next": "ch92-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：只让前端把令牌从 localStorage 删掉",
              "why": "服务端不知道用户退出，令牌如果被复制仍然有效。"
            },
            {
              "text": "什么都不做，等令牌自然过期",
              "next": "ch92-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：什么都不做，等令牌自然过期",
              "why": "共享设备上退出后别人仍能用你的账号，直到过期。"
            }
          ]
        },
        "ch92-008a": {
          "speaker": "narrator",
          "text": "你选了：删除服务端的刷新令牌记录，并把当前访问令牌加入短期黑名单直到过期。\n这一步稳住了。",
          "next": "ch92-010",
          "effects": {
            "time": 10
          }
        },
        "ch92-008b": {
          "speaker": "narrator",
          "text": "你选了：只让前端把令牌从 localStorage 删掉。\n当时看着挺合理，代价很快就来了。",
          "next": "ch92-010",
          "effects": {
            "time": 10
          }
        },
        "ch92-008c": {
          "speaker": "narrator",
          "text": "你选了：什么都不做，等令牌自然过期。\n当时看着挺合理，代价很快就来了。",
          "next": "ch92-010",
          "effects": {
            "time": 10
          }
        },
        "ch92-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch92-end",
          "effects": {
            "time": 10
          }
        },
        "ch92-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch93",
      "number": "93",
      "title": "OAuth 回调",
      "tagline": "你在 `state` 参数里直接塞了用户 ID，结果被人用来把别人的账号绑到了自己名下。",
      "goal": "正确实现 OAuth 授权码流程，防 CSRF 和授权码泄露。",
      "status": "ready",
      "minutes": 110,
      "start": "ch93-001",
      "complete": {
        "title": "过关：OAuth 回调",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch93-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "OAuth 回调",
          "lines": [
            [
              "warn",
              "GET /auth/callback?code=abc&state=42"
            ],
            [
              "dim",
              "（state 就是用户 ID）"
            ]
          ]
        },
        "ch93-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "OAuth 回调",
          "lines": [
            [
              "ok",
              "let state = random_token(32);"
            ],
            [
              "ok",
              "cookies.set('oauth_state', state, HttpOnly)"
            ]
          ]
        },
        "ch93-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "OAuth 回调",
          "lines": [
            [
              "err",
              "400 Bad Request: state mismatch"
            ],
            [
              "dim",
              "（被拦住）"
            ]
          ]
        }
      },
      "nodes": {
        "ch93-001": {
          "speaker": "narrator",
          "text": "你在 `state` 参数里直接塞了用户 ID，结果被人用来把别人的账号绑到了自己名下。\n问题就摆在眼前。",
          "next": "ch93-002",
          "effects": {
            "time": 10
          }
        },
        "ch93-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：正确实现 OAuth 授权码流程，防 CSRF 和授权码泄露。",
          "next": "ch93-003",
          "effects": {
            "time": 10
          }
        },
        "ch93-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch93-004",
          "effects": {
            "time": 10
          }
        },
        "ch93-004": {
          "speaker": "narrator",
          "text": "第三方登录的 `state` 参数怎么用，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "生成不可预测的随机 `state`，存进会话 Cookie，回调时比对一致才继续",
              "next": "ch93-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：生成不可预测的随机 `state`，存进会话 Cookie，回调时比对一致才继续",
              "why": "`state` 用来把回调和发起登录的浏览器绑定，防止攻击者诱导你完成他的授权。"
            },
            {
              "text": "`state` 放用户 ID 或固定字符串",
              "next": "ch93-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：`state` 放用户 ID 或固定字符串",
              "why": "可预测或被固定，攻击者能自己构造回调地址，完成 CSRF 式的账号绑定。"
            },
            {
              "text": "不传 `state`，回调直接换 token",
              "next": "ch93-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：不传 `state`，回调直接换 token",
              "why": "回调与发起登录的会话没有绑定，攻击者能用别人的授权码登录你的账号。"
            }
          ]
        },
        "ch93-005a": {
          "speaker": "narrator",
          "text": "你选了：生成不可预测的随机 `state`，存进会话 Cookie，回调时比对一致才继续。\n这一步稳住了。",
          "next": "ch93-007",
          "effects": {
            "time": 10
          }
        },
        "ch93-005b": {
          "speaker": "narrator",
          "text": "你选了：`state` 放用户 ID 或固定字符串。\n当时看着挺合理，代价很快就来了。",
          "next": "ch93-007",
          "effects": {
            "time": 10
          }
        },
        "ch93-005c": {
          "speaker": "narrator",
          "text": "你选了：不传 `state`，回调直接换 token。\n当时看着挺合理，代价很快就来了。",
          "next": "ch93-007",
          "effects": {
            "time": 10
          }
        },
        "ch93-007": {
          "speaker": "narrator",
          "text": "收到授权码后怎么换取令牌，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "服务端用授权码 + `client_secret` 换 token，校验 `state` 和 `redirect_uri`，并校验返回的 `nonce`/ID Token 签名",
              "next": "ch93-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：服务端用授权码 + `client_secret` 换 token，校验 `state` 和 `redirect_uri`，并校验返回的 `nonce`/ID Token 签名",
              "why": "授权码必须在服务端换取；校验 state 和签名能防止授权码注入和伪造身份。"
            },
            {
              "text": "前端拿到授权码后直接用 `client_secret` 换 token",
              "next": "ch93-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：前端拿到授权码后直接用 `client_secret` 换 token",
              "why": "`client_secret` 会被打包进前端代码，任何人打开浏览器都能看到。"
            },
            {
              "text": "拿到 token 后直接信任邮箱字段，不验证签名",
              "next": "ch93-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：拿到 token 后直接信任邮箱字段，不验证签名",
              "why": "任何人都能伪造一个 JWT，把邮箱写成管理员，直接登录后台。"
            }
          ]
        },
        "ch93-008a": {
          "speaker": "narrator",
          "text": "你选了：服务端用授权码 + `client_secret` 换 token，校验 `state` 和 `redirect_uri`，并校验返回的 `nonce`/ID Token 签名。\n这一步稳住了。",
          "next": "ch93-010",
          "effects": {
            "time": 10
          }
        },
        "ch93-008b": {
          "speaker": "narrator",
          "text": "你选了：前端拿到授权码后直接用 `client_secret` 换 token。\n当时看着挺合理，代价很快就来了。",
          "next": "ch93-010",
          "effects": {
            "time": 10
          }
        },
        "ch93-008c": {
          "speaker": "narrator",
          "text": "你选了：拿到 token 后直接信任邮箱字段，不验证签名。\n当时看着挺合理，代价很快就来了。",
          "next": "ch93-010",
          "effects": {
            "time": 10
          }
        },
        "ch93-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch93-end",
          "effects": {
            "time": 10
          }
        },
        "ch93-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch94",
      "number": "94",
      "title": "权限漏检",
      "tagline": "普通用户把 URL 里的 `/users/42/orders` 改成 `/users/43/orders`，看到了别人的订单。",
      "goal": "在服务端做授权检查，别只靠前端隐藏按钮。",
      "status": "ready",
      "minutes": 110,
      "start": "ch94-001",
      "complete": {
        "title": "过关：权限漏检",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch94-001": {
          "app": "browser",
          "badge": "WEB",
          "title": "权限漏检",
          "lines": [
            [
              "warn",
              "GET /api/users/43/orders"
            ],
            [
              "err",
              "200 OK (another user's orders)"
            ]
          ]
        },
        "ch94-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "权限漏检",
          "lines": [
            [
              "ok",
              "SELECT * FROM orders WHERE user_id = $current_user"
            ],
            [
              "dim",
              "（不是 URL 里的 user_id）"
            ]
          ]
        },
        "ch94-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "权限漏检",
          "lines": [
            [
              "err",
              "403 Forbidden"
            ],
            [
              "dim",
              "（越权被拦住）"
            ]
          ]
        }
      },
      "nodes": {
        "ch94-001": {
          "speaker": "narrator",
          "text": "普通用户把 URL 里的 `/users/42/orders` 改成 `/users/43/orders`，看到了别人的订单。\n问题就摆在眼前。",
          "next": "ch94-002",
          "effects": {
            "time": 10
          }
        },
        "ch94-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：在服务端做授权检查，别只靠前端隐藏按钮。",
          "next": "ch94-003",
          "effects": {
            "time": 10
          }
        },
        "ch94-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch94-004",
          "effects": {
            "time": 10
          }
        },
        "ch94-004": {
          "speaker": "narrator",
          "text": "查看订单接口怎么鉴权，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "从登录令牌里取用户身份，和资源所属用户比对，或用 `WHERE user_id = $current_user` 把范围限定在当前用户",
              "next": "ch94-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：从登录令牌里取用户身份，和资源所属用户比对，或用 `WHERE user_id = $current_user` 把范围限定在当前用户",
              "why": "身份必须来自令牌而不是 URL 参数；把用户 ID 写进查询条件，越权访问从根上不可能。"
            },
            {
              "text": "直接按 URL 里的 `user_id` 查订单",
              "next": "ch94-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接按 URL 里的 `user_id` 查订单",
              "why": "任何登录用户改一下 URL 就能看别人的订单，这是典型的 IDOR。"
            },
            {
              "text": "前端页面隐藏入口，后端不检查",
              "next": "ch94-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：前端页面隐藏入口，后端不检查",
              "why": "前端只是展示，攻击者用 curl 直接调接口，照样越权。"
            }
          ]
        },
        "ch94-005a": {
          "speaker": "narrator",
          "text": "你选了：从登录令牌里取用户身份，和资源所属用户比对，或用 `WHERE user_id = $current_user` 把范围限定在当前用户。\n这一步稳住了。",
          "next": "ch94-007",
          "effects": {
            "time": 10
          }
        },
        "ch94-005b": {
          "speaker": "narrator",
          "text": "你选了：直接按 URL 里的 `user_id` 查订单。\n当时看着挺合理，代价很快就来了。",
          "next": "ch94-007",
          "effects": {
            "time": 10
          }
        },
        "ch94-005c": {
          "speaker": "narrator",
          "text": "你选了：前端页面隐藏入口，后端不检查。\n当时看着挺合理，代价很快就来了。",
          "next": "ch94-007",
          "effects": {
            "time": 10
          }
        },
        "ch94-007": {
          "speaker": "narrator",
          "text": "管理员接口怎么保护，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "每个需要权限的路由挂中间件或提取器，统一检查角色，并写越权测试用例",
              "next": "ch94-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：每个需要权限的路由挂中间件或提取器，统一检查角色，并写越权测试用例",
              "why": "集中检查不会漏，测试用例能在新增接口时第一时间发现忘记加权限。"
            },
            {
              "text": "在路由里手写 `if role == 'admin'`，有的接口忘了写",
              "next": "ch94-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：在路由里手写 `if role == 'admin'`，有的接口忘了写",
              "why": "迟早有一个接口漏掉检查，而且没人会注意到。"
            },
            {
              "text": "只在前端路由守卫里判断管理员",
              "next": "ch94-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：只在前端路由守卫里判断管理员",
              "why": "直接请求后端 API 就绕过了前端守卫。"
            }
          ]
        },
        "ch94-008a": {
          "speaker": "narrator",
          "text": "你选了：每个需要权限的路由挂中间件或提取器，统一检查角色，并写越权测试用例。\n这一步稳住了。",
          "next": "ch94-010",
          "effects": {
            "time": 10
          }
        },
        "ch94-008b": {
          "speaker": "narrator",
          "text": "你选了：在路由里手写 `if role == 'admin'`，有的接口忘了写。\n当时看着挺合理，代价很快就来了。",
          "next": "ch94-010",
          "effects": {
            "time": 10
          }
        },
        "ch94-008c": {
          "speaker": "narrator",
          "text": "你选了：只在前端路由守卫里判断管理员。\n当时看着挺合理，代价很快就来了。",
          "next": "ch94-010",
          "effects": {
            "time": 10
          }
        },
        "ch94-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch94-end",
          "effects": {
            "time": 10
          }
        },
        "ch94-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch95",
      "number": "95",
      "title": "审计日志",
      "tagline": "有人删了生产数据，你翻遍应用日志只看到 `DELETE /api/users/42 200`，不知道是谁删的。",
      "goal": "记录可信、不可篡改、能查清的审计日志。",
      "status": "ready",
      "minutes": 110,
      "start": "ch95-001",
      "complete": {
        "title": "过关：审计日志",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch95-001": {
          "app": "log",
          "badge": "LOG",
          "title": "审计日志",
          "lines": [
            [
              "warn",
              "DELETE /api/users/42 200"
            ],
            [
              "dim",
              "（谁删的？不知道）"
            ]
          ]
        },
        "ch95-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "审计日志",
          "lines": [
            [
              "ok",
              "audit: actor=admin@corp, action=user.delete, target=42, ip=203.0.113.7, result=ok"
            ],
            [
              "dim",
              "（谁在何时做了什么）"
            ]
          ]
        },
        "ch95-007": {
          "app": "log",
          "badge": "LOG",
          "title": "审计日志",
          "lines": [
            [
              "ok",
              "audit_log appended (append-only)"
            ],
            [
              "dim",
              "（可查、不可改）"
            ]
          ]
        }
      },
      "nodes": {
        "ch95-001": {
          "speaker": "narrator",
          "text": "有人删了生产数据，你翻遍应用日志只看到 `DELETE /api/users/42 200`，不知道是谁删的。\n问题就摆在眼前。",
          "next": "ch95-002",
          "effects": {
            "time": 10
          }
        },
        "ch95-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：记录可信、不可篡改、能查清的审计日志。",
          "next": "ch95-003",
          "effects": {
            "time": 10
          }
        },
        "ch95-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch95-004",
          "effects": {
            "time": 10
          }
        },
        "ch95-004": {
          "speaker": "narrator",
          "text": "管理操作怎么留痕，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "对敏感操作记录审计日志：操作者、时间、来源 IP、对象、动作、结果和请求 ID，日志只追加不可改",
              "next": "ch95-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：对敏感操作记录审计日志：操作者、时间、来源 IP、对象、动作、结果和请求 ID，日志只追加不可改",
              "why": "审计日志要回答谁在什么时候对什么做了什么；只追加存储能防止事后被删除或修改。"
            },
            {
              "text": "把审计日志和应用日志混在一起，按需打印",
              "next": "ch95-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把审计日志和应用日志混在一起，按需打印",
              "why": "应用日志会轮转删除，出问题时记录可能已经没了，也容易被篡改。"
            },
            {
              "text": "只在操作成功时记录",
              "next": "ch95-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：只在操作成功时记录",
              "why": "失败的尝试和越权请求正是安全事件的关键线索，不能漏。"
            }
          ]
        },
        "ch95-005a": {
          "speaker": "narrator",
          "text": "你选了：对敏感操作记录审计日志：操作者、时间、来源 IP、对象、动作、结果和请求 ID，日志只追加不可改。\n这一步稳住了。",
          "next": "ch95-007",
          "effects": {
            "time": 10
          }
        },
        "ch95-005b": {
          "speaker": "narrator",
          "text": "你选了：把审计日志和应用日志混在一起，按需打印。\n当时看着挺合理，代价很快就来了。",
          "next": "ch95-007",
          "effects": {
            "time": 10
          }
        },
        "ch95-005c": {
          "speaker": "narrator",
          "text": "你选了：只在操作成功时记录。\n当时看着挺合理，代价很快就来了。",
          "next": "ch95-007",
          "effects": {
            "time": 10
          }
        },
        "ch95-007": {
          "speaker": "narrator",
          "text": "审计日志里要不要记录敏感数据，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "不记录密码、令牌、完整身份证号等敏感值，只记录必要的字段和脱敏后的摘要",
              "next": "ch95-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：不记录密码、令牌、完整身份证号等敏感值，只记录必要的字段和脱敏后的摘要",
              "why": "审计日志访问范围广、保存时间长，写入敏感值等于制造新的泄露源。"
            },
            {
              "text": "把整个请求体存进审计日志，方便回放",
              "next": "ch95-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：把整个请求体存进审计日志，方便回放",
              "why": "请求体里有密码、令牌、个人信息，审计日志本身就变成泄密点。"
            },
            {
              "text": "记录用户密码的哈希值",
              "next": "ch95-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：记录用户密码的哈希值",
              "why": "哈希也能被离线破解，尤其弱密码，不应该出现在日志里。"
            }
          ]
        },
        "ch95-008a": {
          "speaker": "narrator",
          "text": "你选了：不记录密码、令牌、完整身份证号等敏感值，只记录必要的字段和脱敏后的摘要。\n这一步稳住了。",
          "next": "ch95-010",
          "effects": {
            "time": 10
          }
        },
        "ch95-008b": {
          "speaker": "narrator",
          "text": "你选了：把整个请求体存进审计日志，方便回放。\n当时看着挺合理，代价很快就来了。",
          "next": "ch95-010",
          "effects": {
            "time": 10
          }
        },
        "ch95-008c": {
          "speaker": "narrator",
          "text": "你选了：记录用户密码的哈希值。\n当时看着挺合理，代价很快就来了。",
          "next": "ch95-010",
          "effects": {
            "time": 10
          }
        },
        "ch95-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch95-end",
          "effects": {
            "time": 10
          }
        },
        "ch95-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch96",
      "number": "96",
      "title": "依赖投毒",
      "tagline": "你为了一个时间格式化函数加了个陌生 crate，结果它把 `Cargo.toml` 里的环境变量都发到了外网。",
      "goal": "管理依赖来源，防范 typosquatting 和恶意包。",
      "status": "ready",
      "minutes": 110,
      "start": "ch96-001",
      "complete": {
        "title": "过关：依赖投毒",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch96-001": {
          "app": "bash",
          "badge": "SH",
          "title": "依赖投毒",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ cargo add time-fmt"
            ],
            [
              "warn",
              "downloading time-fmt v0.1.2 (12 downloads)"
            ],
            [
              "err",
              "build.rs: env vars sent to remote host"
            ]
          ]
        },
        "ch96-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "依赖投毒",
          "lines": [
            [
              "ok",
              "time = '0.3'  # maintained, 50M downloads"
            ],
            [
              "dim",
              "Cargo.lock committed"
            ]
          ]
        },
        "ch96-007": {
          "app": "bash",
          "badge": "SH",
          "title": "依赖投毒",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ cargo audit"
            ],
            [
              "ok",
              "0 vulnerabilities found"
            ]
          ]
        }
      },
      "nodes": {
        "ch96-001": {
          "speaker": "narrator",
          "text": "你为了一个时间格式化函数加了个陌生 crate，结果它把 `Cargo.toml` 里的环境变量都发到了外网。\n问题就摆在眼前。",
          "next": "ch96-002",
          "effects": {
            "time": 10
          }
        },
        "ch96-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：管理依赖来源，防范 typosquatting 和恶意包。",
          "next": "ch96-003",
          "effects": {
            "time": 10
          }
        },
        "ch96-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch96-004",
          "effects": {
            "time": 10
          }
        },
        "ch96-004": {
          "speaker": "narrator",
          "text": "引入新依赖前，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先查下载量、维护者、更新历史和源码，能用标准库或已有依赖解决就不加；用 `cargo audit` 和锁文件固定版本",
              "next": "ch96-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先查下载量、维护者、更新历史和源码，能用标准库或已有依赖解决就不加；用 `cargo audit` 和锁文件固定版本",
              "why": "恶意包常靠名字相近、维护者匿名来骗安装；锁定版本能防止自动拉取被篡改的新版本。"
            },
            {
              "text": "看名字差不多就装，下载量高就行",
              "next": "ch96-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：看名字差不多就装，下载量高就行",
              "why": "typosquatting 包名只差一个字母，下载量也可能是刷出来的。"
            },
            {
              "text": "把 `Cargo.lock` 删掉，让 cargo 每次拉最新版本",
              "next": "ch96-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把 `Cargo.lock` 删掉，让 cargo 每次拉最新版本",
              "why": "每次构建的依赖都可能不同，上游发一个恶意版本就会立刻进入你的生产。"
            }
          ]
        },
        "ch96-005a": {
          "speaker": "narrator",
          "text": "你选了：先查下载量、维护者、更新历史和源码，能用标准库或已有依赖解决就不加；用 `cargo audit` 和锁文件固定版本。\n这一步稳住了。",
          "next": "ch96-007",
          "effects": {
            "time": 10
          }
        },
        "ch96-005b": {
          "speaker": "narrator",
          "text": "你选了：看名字差不多就装，下载量高就行。\n当时看着挺合理，代价很快就来了。",
          "next": "ch96-007",
          "effects": {
            "time": 10
          }
        },
        "ch96-005c": {
          "speaker": "narrator",
          "text": "你选了：把 `Cargo.lock` 删掉，让 cargo 每次拉最新版本。\n当时看着挺合理，代价很快就来了。",
          "next": "ch96-007",
          "effects": {
            "time": 10
          }
        },
        "ch96-007": {
          "speaker": "narrator",
          "text": "CI 构建时发现依赖更新了，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "通过 `cargo update` 生成 PR，人工审阅 diff 和变更日志，合并前跑测试和安全审计",
              "next": "ch96-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：通过 `cargo update` 生成 PR，人工审阅 diff 和变更日志，合并前跑测试和安全审计",
              "why": "依赖升级也是代码变更，必须经过审查和测试，不能悄悄自动合入。"
            },
            {
              "text": "设置自动合并所有依赖更新",
              "next": "ch96-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：设置自动合并所有依赖更新",
              "why": "破坏性变更或恶意版本会直接进主分支，测试也不一定覆盖到。"
            },
            {
              "text": "永远不升级，避免风险",
              "next": "ch96-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：永远不升级，避免风险",
              "why": "已知漏洞一直不修，风险只会越来越大。"
            }
          ]
        },
        "ch96-008a": {
          "speaker": "narrator",
          "text": "你选了：通过 `cargo update` 生成 PR，人工审阅 diff 和变更日志，合并前跑测试和安全审计。\n这一步稳住了。",
          "next": "ch96-010",
          "effects": {
            "time": 10
          }
        },
        "ch96-008b": {
          "speaker": "narrator",
          "text": "你选了：设置自动合并所有依赖更新。\n当时看着挺合理，代价很快就来了。",
          "next": "ch96-010",
          "effects": {
            "time": 10
          }
        },
        "ch96-008c": {
          "speaker": "narrator",
          "text": "你选了：永远不升级，避免风险。\n当时看着挺合理，代价很快就来了。",
          "next": "ch96-010",
          "effects": {
            "time": 10
          }
        },
        "ch96-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch96-end",
          "effects": {
            "time": 10
          }
        },
        "ch96-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch97",
      "number": "97",
      "title": "密钥轮换",
      "tagline": "JWT 签名密钥三年没换过，一个离职员工可能带走了它。",
      "goal": "设计可轮换的密钥机制，泄露时能快速更换而不让所有用户掉线。",
      "status": "ready",
      "minutes": 110,
      "start": "ch97-001",
      "complete": {
        "title": "过关：密钥轮换",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch97-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "密钥轮换",
          "lines": [
            [
              "ok",
              "keys: { kid-2026-01: old, kid-2026-12: new }"
            ],
            [
              "dim",
              "（签发用 new，验证两者都认）"
            ]
          ]
        },
        "ch97-004": {
          "app": "log",
          "badge": "LOG",
          "title": "密钥轮换",
          "lines": [
            [
              "ok",
              "key rotation: kid-2026-12 active"
            ],
            [
              "ok",
              "old key valid until 2026-12-31"
            ]
          ]
        },
        "ch97-007": {
          "app": "browser",
          "badge": "WEB",
          "title": "密钥轮换",
          "lines": [
            [
              "ok",
              "GET /api/me 200"
            ],
            [
              "dim",
              "（用户无感）"
            ]
          ]
        }
      },
      "nodes": {
        "ch97-001": {
          "speaker": "narrator",
          "text": "JWT 签名密钥三年没换过，一个离职员工可能带走了它。\n问题就摆在眼前。",
          "next": "ch97-002",
          "effects": {
            "time": 10
          }
        },
        "ch97-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：设计可轮换的密钥机制，泄露时能快速更换而不让所有用户掉线。",
          "next": "ch97-003",
          "effects": {
            "time": 10
          }
        },
        "ch97-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch97-004",
          "effects": {
            "time": 10
          }
        },
        "ch97-004": {
          "speaker": "narrator",
          "text": "签名密钥怎么管理，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "密钥放密钥管理服务或环境变量，支持多个 `kid`：新令牌用新密钥签，旧令牌用旧密钥验直到过期，定期轮换",
              "next": "ch97-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：密钥放密钥管理服务或环境变量，支持多个 `kid`：新令牌用新密钥签，旧令牌用旧密钥验直到过期，定期轮换",
              "why": "多密钥并存让轮换无感，用户不用重新登录；定期轮换和 KMS 降低长期泄露风险。"
            },
            {
              "text": "密钥写死在代码里，发布新版本时一起换",
              "next": "ch97-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：密钥写死在代码里，发布新版本时一起换",
              "why": "代码仓库里就有密钥，换密钥要发版，旧令牌全部失效，用户集体掉线。"
            },
            {
              "text": "密钥泄露后立刻换掉，不通知任何人",
              "next": "ch97-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：密钥泄露后立刻换掉，不通知任何人",
              "why": "没留旧密钥验证期，所有在线用户被登出；而且不通知安全团队就错过了排查窗口。"
            }
          ]
        },
        "ch97-005a": {
          "speaker": "narrator",
          "text": "你选了：密钥放密钥管理服务或环境变量，支持多个 `kid`：新令牌用新密钥签，旧令牌用旧密钥验直到过期，定期轮换。\n这一步稳住了。",
          "next": "ch97-007",
          "effects": {
            "time": 10
          }
        },
        "ch97-005b": {
          "speaker": "narrator",
          "text": "你选了：密钥写死在代码里，发布新版本时一起换。\n当时看着挺合理，代价很快就来了。",
          "next": "ch97-007",
          "effects": {
            "time": 10
          }
        },
        "ch97-005c": {
          "speaker": "narrator",
          "text": "你选了：密钥泄露后立刻换掉，不通知任何人。\n当时看着挺合理，代价很快就来了。",
          "next": "ch97-007",
          "effects": {
            "time": 10
          }
        },
        "ch97-007": {
          "speaker": "narrator",
          "text": "轮换后旧令牌怎么办，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "保留旧密钥一个令牌有效期用于验证，同时记录轮换日志和密钥版本",
              "next": "ch97-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：保留旧密钥一个令牌有效期用于验证，同时记录轮换日志和密钥版本",
              "why": "旧令牌在剩余有效期内继续可用，平滑过渡；日志让排查时知道哪个版本签的。"
            },
            {
              "text": "旧密钥立刻删除，旧令牌全部拒绝",
              "next": "ch97-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：旧密钥立刻删除，旧令牌全部拒绝",
              "why": "所有用户突然被踢下线，体验极差，还会引发登录接口的流量洪峰。"
            },
            {
              "text": "旧密钥永久保留，反正也不占地方",
              "next": "ch97-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：旧密钥永久保留，反正也不占地方",
              "why": "泄露的旧密钥永远有效，可以一直伪造令牌。"
            }
          ]
        },
        "ch97-008a": {
          "speaker": "narrator",
          "text": "你选了：保留旧密钥一个令牌有效期用于验证，同时记录轮换日志和密钥版本。\n这一步稳住了。",
          "next": "ch97-010",
          "effects": {
            "time": 10
          }
        },
        "ch97-008b": {
          "speaker": "narrator",
          "text": "你选了：旧密钥立刻删除，旧令牌全部拒绝。\n当时看着挺合理，代价很快就来了。",
          "next": "ch97-010",
          "effects": {
            "time": 10
          }
        },
        "ch97-008c": {
          "speaker": "narrator",
          "text": "你选了：旧密钥永久保留，反正也不占地方。\n当时看着挺合理，代价很快就来了。",
          "next": "ch97-010",
          "effects": {
            "time": 10
          }
        },
        "ch97-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch97-end",
          "effects": {
            "time": 10
          }
        },
        "ch97-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch98",
      "number": "98",
      "title": "故障复盘",
      "tagline": "故障恢复了，你写了一句“已修复”，第二天同一个坑又踩了一遍。",
      "goal": "写一份无指责、有行动项的复盘，让同样的问题不再发生。",
      "status": "ready",
      "minutes": 110,
      "start": "ch98-001",
      "complete": {
        "title": "过关：故障复盘",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch98-001": {
          "app": "vscode",
          "badge": "CODE",
          "title": "故障复盘",
          "lines": [
            [
              "out",
              "## Postmortem: 2026-12-30 outage"
            ],
            [
              "out",
              "Root cause: missing index on orders.user_id"
            ],
            [
              "ok",
              "Action: add index, add slow-query alert (owner: lin, due: 01-05)"
            ]
          ]
        },
        "ch98-004": {
          "app": "log",
          "badge": "LOG",
          "title": "故障复盘",
          "lines": [
            [
              "ok",
              "ticket OPS-231 created: slow-query alert"
            ],
            [
              "dim",
              "（有负责人和截止日期）"
            ]
          ]
        },
        "ch98-007": {
          "app": "log",
          "badge": "LOG",
          "title": "故障复盘",
          "lines": [
            [
              "ok",
              "action item verified in next incident: alert fired early"
            ],
            [
              "dim",
              "（措施有效）"
            ]
          ]
        }
      },
      "nodes": {
        "ch98-001": {
          "speaker": "narrator",
          "text": "故障恢复了，你写了一句“已修复”，第二天同一个坑又踩了一遍。\n问题就摆在眼前。",
          "next": "ch98-002",
          "effects": {
            "time": 10
          }
        },
        "ch98-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：写一份无指责、有行动项的复盘，让同样的问题不再发生。",
          "next": "ch98-003",
          "effects": {
            "time": 10
          }
        },
        "ch98-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch98-004",
          "effects": {
            "time": 10
          }
        },
        "ch98-004": {
          "speaker": "narrator",
          "text": "故障之后要写复盘，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "写清时间线、影响范围、根因和触发条件，列可追踪的行动项（负责人和截止日期），并关注流程和系统问题而不是追责个人",
              "next": "ch98-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：写清时间线、影响范围、根因和触发条件，列可追踪的行动项（负责人和截止日期），并关注流程和系统问题而不是追责个人",
              "why": "无指责复盘让人敢说真话，行动项有主有期才能落地，系统问题才真正被修掉。"
            },
            {
              "text": "写“某某操作失误导致”，让当事人写检讨",
              "next": "ch98-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：写“某某操作失误导致”，让当事人写检讨",
              "why": "追责让人隐瞒细节，真正的流程漏洞没人敢提，下次还会发生。"
            },
            {
              "text": "只写一句“已回滚，问题解决”，不列行动项",
              "next": "ch98-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：只写一句“已回滚，问题解决”，不列行动项",
              "why": "没有行动项就没有任何改变，同样的坑迟早再踩。"
            }
          ]
        },
        "ch98-005a": {
          "speaker": "narrator",
          "text": "你选了：写清时间线、影响范围、根因和触发条件，列可追踪的行动项（负责人和截止日期），并关注流程和系统问题而不是追责个人。\n这一步稳住了。",
          "next": "ch98-007",
          "effects": {
            "time": 10
          }
        },
        "ch98-005b": {
          "speaker": "narrator",
          "text": "你选了：写“某某操作失误导致”，让当事人写检讨。\n当时看着挺合理，代价很快就来了。",
          "next": "ch98-007",
          "effects": {
            "time": 10
          }
        },
        "ch98-005c": {
          "speaker": "narrator",
          "text": "你选了：只写一句“已回滚，问题解决”，不列行动项。\n当时看着挺合理，代价很快就来了。",
          "next": "ch98-007",
          "effects": {
            "time": 10
          }
        },
        "ch98-007": {
          "speaker": "narrator",
          "text": "行动项怎么跟进，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "把行动项建成工单纳入迭代，定期检查完成情况，并在下一次故障时回顾是否生效",
              "next": "ch98-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：把行动项建成工单纳入迭代，定期检查完成情况，并在下一次故障时回顾是否生效",
              "why": "不跟进的复盘只是文档，纳入迭代才有真正修复，回顾能验证措施有效。"
            },
            {
              "text": "写在文档里，谁有空谁做",
              "next": "ch98-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：写在文档里，谁有空谁做",
              "why": "没人负责的行动项永远不会做，文档慢慢就没人看了。"
            },
            {
              "text": "把所有行动项都标成“已修复”，早点结案",
              "next": "ch98-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把所有行动项都标成“已修复”，早点结案",
              "why": "问题没真修却显示关闭，监控和流程漏洞继续留着。"
            }
          ]
        },
        "ch98-008a": {
          "speaker": "narrator",
          "text": "你选了：把行动项建成工单纳入迭代，定期检查完成情况，并在下一次故障时回顾是否生效。\n这一步稳住了。",
          "next": "ch98-010",
          "effects": {
            "time": 10
          }
        },
        "ch98-008b": {
          "speaker": "narrator",
          "text": "你选了：写在文档里，谁有空谁做。\n当时看着挺合理，代价很快就来了。",
          "next": "ch98-010",
          "effects": {
            "time": 10
          }
        },
        "ch98-008c": {
          "speaker": "narrator",
          "text": "你选了：把所有行动项都标成“已修复”，早点结案。\n当时看着挺合理，代价很快就来了。",
          "next": "ch98-010",
          "effects": {
            "time": 10
          }
        },
        "ch98-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch98-end",
          "effects": {
            "time": 10
          }
        },
        "ch98-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch99",
      "number": "99",
      "title": "压测与容量",
      "tagline": "活动预告发出去，流量涨了 5 倍，服务在活动开始 10 分钟后挂了。",
      "goal": "通过压测找出瓶颈，按容量规划提前扩容。",
      "status": "ready",
      "minutes": 110,
      "start": "ch99-001",
      "complete": {
        "title": "过关：压测与容量",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch99-001": {
          "app": "log",
          "badge": "LOG",
          "title": "压测与容量",
          "lines": [
            [
              "warn",
              "k6: 500 VUs, p95=120ms, errors=0%"
            ],
            [
              "err",
              "k6: 2000 VUs, db CPU 100%, p95=4.2s"
            ]
          ]
        },
        "ch99-004": {
          "app": "vscode",
          "badge": "CODE",
          "title": "压测与容量",
          "lines": [
            [
              "ok",
              "read replicas + cache for hot queries"
            ],
            [
              "ok",
              "peak capacity target: 3x current"
            ]
          ]
        },
        "ch99-007": {
          "app": "log",
          "badge": "LOG",
          "title": "压测与容量",
          "lines": [
            [
              "ok",
              "k6: 2000 VUs, p95=85ms, errors=0%"
            ],
            [
              "dim",
              "（容量足够）"
            ]
          ]
        }
      },
      "nodes": {
        "ch99-001": {
          "speaker": "narrator",
          "text": "活动预告发出去，流量涨了 5 倍，服务在活动开始 10 分钟后挂了。\n问题就摆在眼前。",
          "next": "ch99-002",
          "effects": {
            "time": 10
          }
        },
        "ch99-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：通过压测找出瓶颈，按容量规划提前扩容。",
          "next": "ch99-003",
          "effects": {
            "time": 10
          }
        },
        "ch99-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch99-004",
          "effects": {
            "time": 10
          }
        },
        "ch99-004": {
          "speaker": "narrator",
          "text": "活动前怎么做容量评估，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "用接近真实的流量做压测，找出数据库连接、CPU、延迟的拐点，按峰值留出 2-3 倍余量并准备降级方案",
              "next": "ch99-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：用接近真实的流量做压测，找出数据库连接、CPU、延迟的拐点，按峰值留出 2-3 倍余量并准备降级方案",
              "why": "压测能在上线前发现瓶颈；留余量和降级方案让突发流量不会直接压垮核心功能。"
            },
            {
              "text": "平时流量稳定，不用压测，直接上",
              "next": "ch99-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：平时流量稳定，不用压测，直接上",
              "why": "活动流量完全不同，没压测根本不知道瓶颈在哪，出事只能临场救火。"
            },
            {
              "text": "压测只测首页，接口不用测",
              "next": "ch99-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：压测只测首页，接口不用测",
              "why": "瓶颈常在写接口和数据库，首页缓存命中率高，测了也发现不了问题。"
            }
          ]
        },
        "ch99-005a": {
          "speaker": "narrator",
          "text": "你选了：用接近真实的流量做压测，找出数据库连接、CPU、延迟的拐点，按峰值留出 2-3 倍余量并准备降级方案。\n这一步稳住了。",
          "next": "ch99-007",
          "effects": {
            "time": 10
          }
        },
        "ch99-005b": {
          "speaker": "narrator",
          "text": "你选了：平时流量稳定，不用压测，直接上。\n当时看着挺合理，代价很快就来了。",
          "next": "ch99-007",
          "effects": {
            "time": 10
          }
        },
        "ch99-005c": {
          "speaker": "narrator",
          "text": "你选了：压测只测首页，接口不用测。\n当时看着挺合理，代价很快就来了。",
          "next": "ch99-007",
          "effects": {
            "time": 10
          }
        },
        "ch99-007": {
          "speaker": "narrator",
          "text": "压测时发现数据库 CPU 先到 100%，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "先优化查询和缓存，读多写少的部分加缓存或只读副本，再考虑升级硬件",
              "next": "ch99-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：先优化查询和缓存，读多写少的部分加缓存或只读副本，再考虑升级硬件",
              "why": "优化和缓存成本低、见效快，把数据库压力降下来再扩容性价比最高。"
            },
            {
              "text": "直接升级到最贵的服务器，一劳永逸",
              "next": "ch99-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接升级到最贵的服务器，一劳永逸",
              "why": "代码里的 N+1 和慢查询不修，再大的机器也会被吃满，成本还翻倍。"
            },
            {
              "text": "把压测并发调小，让结果看起来没问题",
              "next": "ch99-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：把压测并发调小，让结果看起来没问题",
              "why": "这是自欺欺人，真实活动流量不会因为你调小压测而变小。"
            }
          ]
        },
        "ch99-008a": {
          "speaker": "narrator",
          "text": "你选了：先优化查询和缓存，读多写少的部分加缓存或只读副本，再考虑升级硬件。\n这一步稳住了。",
          "next": "ch99-010",
          "effects": {
            "time": 10
          }
        },
        "ch99-008b": {
          "speaker": "narrator",
          "text": "你选了：直接升级到最贵的服务器，一劳永逸。\n当时看着挺合理，代价很快就来了。",
          "next": "ch99-010",
          "effects": {
            "time": 10
          }
        },
        "ch99-008c": {
          "speaker": "narrator",
          "text": "你选了：把压测并发调小，让结果看起来没问题。\n当时看着挺合理，代价很快就来了。",
          "next": "ch99-010",
          "effects": {
            "time": 10
          }
        },
        "ch99-010": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch99-end",
          "effects": {
            "time": 10
          }
        },
        "ch99-end": {
          "type": "chapterEnd",
          "effects": {
            "time": 10
          }
        }
      }
    },
    {
      "id": "ch100",
      "number": "100",
      "title": "终章：v2.0 发布",
      "tagline": "一百章的坑都绕过来了。今天是 v2.0 发布日，你站在发布前最后一道关口。",
      "goal": "把学到的一切用上，稳稳把 v2.0 发出去。",
      "status": "ready",
      "minutes": 140,
      "start": "ch100-001",
      "complete": {
        "title": "过关：终章：v2.0 发布",
        "text": "坑绕过去了，服务继续运行。\n下一章，新的坑已经在路上。"
      },
      "screens": {
        "ch100-001": {
          "app": "bash",
          "badge": "SH",
          "title": "终章：v2.0 发布",
          "lines": [
            [
              "cmd",
              "ubuntu@server:~$ git tag v2.0.0 && git push --tags"
            ],
            [
              "ok",
              "v2.0.0 pushed"
            ]
          ]
        },
        "ch100-004": {
          "app": "log",
          "badge": "LOG",
          "title": "终章：v2.0 发布",
          "lines": [
            [
              "ok",
              "canary 10% -> 100%: error_rate 0.02%"
            ],
            [
              "ok",
              "release v2.0.0 complete"
            ]
          ]
        },
        "ch100-010": {
          "app": "browser",
          "badge": "WEB",
          "title": "终章：v2.0 发布",
          "lines": [
            [
              "ok",
              "v2.0.0 is live"
            ],
            [
              "dim",
              "（100 章全部通关）"
            ]
          ]
        }
      },
      "nodes": {
        "ch100-001": {
          "speaker": "narrator",
          "text": "一百章的坑都绕过来了。今天是 v2.0 发布日，你站在发布前最后一道关口。\n问题就摆在眼前。",
          "next": "ch100-002",
          "effects": {
            "time": 10
          }
        },
        "ch100-002": {
          "speaker": "narrator",
          "text": "这一章的目标很简单：把学到的一切用上，稳稳把 v2.0 发出去。",
          "next": "ch100-003",
          "effects": {
            "time": 10
          }
        },
        "ch100-003": {
          "speaker": "you",
          "text": "“这次又是哪里不对？”",
          "next": "ch100-004",
          "effects": {
            "time": 10
          }
        },
        "ch100-004": {
          "speaker": "narrator",
          "text": "发布前最后检查，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "确认 CI 全绿、迁移向前兼容、回滚方案和监控告警就绪、发布窗口和值班人确认",
              "next": "ch100-005a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：确认 CI 全绿、迁移向前兼容、回滚方案和监控告警就绪、发布窗口和值班人确认",
              "why": "发布不是按下按钮那一刻，而是所有退路都准备好之后的从容一步。"
            },
            {
              "text": "功能都测过了，直接全量推上生产",
              "next": "ch100-005b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：功能都测过了，直接全量推上生产",
              "why": "测试环境没有真实流量和数据，跳过检查和灰度就是在赌运气。"
            },
            {
              "text": "先把新功能全打开，用户反馈不好再说",
              "next": "ch100-005c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：先把新功能全打开，用户反馈不好再说",
              "why": "全量上线出问题时影响所有人，回滚窗口也被压缩到最小。"
            }
          ]
        },
        "ch100-005a": {
          "speaker": "narrator",
          "text": "你选了：确认 CI 全绿、迁移向前兼容、回滚方案和监控告警就绪、发布窗口和值班人确认。\n这一步稳住了。",
          "next": "ch100-007",
          "effects": {
            "time": 10
          }
        },
        "ch100-005b": {
          "speaker": "narrator",
          "text": "你选了：功能都测过了，直接全量推上生产。\n当时看着挺合理，代价很快就来了。",
          "next": "ch100-007",
          "effects": {
            "time": 10
          }
        },
        "ch100-005c": {
          "speaker": "narrator",
          "text": "你选了：先把新功能全打开，用户反馈不好再说。\n当时看着挺合理，代价很快就来了。",
          "next": "ch100-007",
          "effects": {
            "time": 10
          }
        },
        "ch100-007": {
          "speaker": "narrator",
          "text": "v2.0 灰度到 10% 流量时，错误率略微升高，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "停止放量，对比新旧版本指标和日志定位原因，修复后从 1% 重新开始，不行就回滚",
              "next": "ch100-008a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：停止放量，对比新旧版本指标和日志定位原因，修复后从 1% 重新开始，不行就回滚",
              "why": "灰度就是为了在这一刻拦住问题，停下来查清楚比硬着头皮推下去安全得多。"
            },
            {
              "text": "错误率才高了一点，继续放量到 100%",
              "next": "ch100-008b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：错误率才高了一点，继续放量到 100%",
              "why": "错误率随流量放大，等 100% 时已经影响所有用户，回滚也更贵。"
            },
            {
              "text": "先关掉监控告警，避免群里一直响",
              "next": "ch100-008c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：先关掉监控告警，避免群里一直响",
              "why": "关掉告警等于蒙上眼睛，问题会继续恶化到你无法收拾。"
            }
          ]
        },
        "ch100-008a": {
          "speaker": "narrator",
          "text": "你选了：停止放量，对比新旧版本指标和日志定位原因，修复后从 1% 重新开始，不行就回滚。\n这一步稳住了。",
          "next": "ch100-010",
          "effects": {
            "time": 10
          }
        },
        "ch100-008b": {
          "speaker": "narrator",
          "text": "你选了：错误率才高了一点，继续放量到 100%。\n当时看着挺合理，代价很快就来了。",
          "next": "ch100-010",
          "effects": {
            "time": 10
          }
        },
        "ch100-008c": {
          "speaker": "narrator",
          "text": "你选了：先关掉监控告警，避免群里一直响。\n当时看着挺合理，代价很快就来了。",
          "next": "ch100-010",
          "effects": {
            "time": 10
          }
        },
        "ch100-010": {
          "speaker": "narrator",
          "text": "发布完成，v2.0 稳定运行。最后一件事，你决定——",
          "effects": {
            "time": 10
          },
          "choices": [
            {
              "text": "写发布说明和复盘记录，把这次的经验整理成清单留给团队，然后好好睡一觉",
              "next": "ch100-011a",
              "correct": true,
              "effects": {
                "sanity": 2,
                "time": 10
              },
              "log": "你选了：写发布说明和复盘记录，把这次的经验整理成清单留给团队，然后好好睡一觉",
              "why": "把经验变成团队共享的清单，下一个新人才能少踩坑；而你也确实该休息了。"
            },
            {
              "text": "直接开始下一个大重构，趁热打铁",
              "next": "ch100-011b",
              "correct": false,
              "effects": {
                "sanity": -5,
                "time": 10
              },
              "log": "你选了：直接开始下一个大重构，趁热打铁",
              "why": "刚发布完的系统和人都需要缓冲，疲劳状态下做重构最容易引入新坑。"
            },
            {
              "text": "什么都不记录，反正自己记得",
              "next": "ch100-011c",
              "correct": false,
              "effects": {
                "sanity": -6,
                "time": 10
              },
              "log": "你选了：什么都不记录，反正自己记得",
              "why": "人总会忘，团队也会变动，不写下来的经验等于没发生过。"
            }
          ]
        },
        "ch100-011a": {
          "speaker": "narrator",
          "text": "你选了：写发布说明和复盘记录，把这次的经验整理成清单留给团队，然后好好睡一觉。\n这一步稳住了。",
          "next": "ch100-013",
          "effects": {
            "time": 10
          }
        },
        "ch100-011b": {
          "speaker": "narrator",
          "text": "你选了：直接开始下一个大重构，趁热打铁。\n当时看着挺合理，代价很快就来了。",
          "next": "ch100-013",
          "effects": {
            "time": 10
          }
        },
        "ch100-011c": {
          "speaker": "narrator",
          "text": "你选了：什么都不记录，反正自己记得。\n当时看着挺合理，代价很快就来了。",
          "next": "ch100-013",
          "effects": {
            "time": 10
          }
        },
        "ch100-013": {
          "speaker": "narrator",
          "text": "问题暂时压下去了。\n下一章，另一个坑已经在等你。",
          "next": "ch100-end",
          "effects": {
            "time": 10
          }
        },
        "ch100-end": {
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
      "body": "一百章全部通关。从装 Git 到用 Rust 重写自己的 Web 后端，它真的上线了。\n总耗时：{hours}。你决定明天再写文档。"
    },
    "bad": {
      "title": "坏结局：未通关",
      "body": "代码写完了，服务也跑起来了，后面的章节照样解锁了。\n{reason}\n按规则，坏结局只能解锁后面的章节，不能通关。回到选关，把每一章都打通。"
    }
  }
};
