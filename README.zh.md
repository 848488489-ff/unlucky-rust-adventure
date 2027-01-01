# UNLUCKY RUST · 倒霉 Rust 历险记

[English](README.md) · **中文**

一个中英双语的浏览器对话游戏：一台新电脑，一个很小的任务（“装个 Git”），以及从那里一路走到用 Rust 重写自己的 Web 后端所花掉的离谱时间。

**一共三百章，非常长。** 标准流程合计 37460 分钟（约 624 小时 20 分），每一章都埋着容易掉进去的陷阱。

前 15 章：装 Git → 装 Rust → `cargo new` → 配编辑器 → 过借用检查器 → 熬依赖地狱 → 找 `link.exe` → 驯服异步 → 发布 → 上线 → 日志与监控 → 数据库翻车 → 登录与安全 → 性能瓶颈 → 自动化发布。之后还有 85 章生产环境踩坑（Cargo、Rust、HTTP、数据库、运维、安全），一路写到 v2.0 发布；再往后 100 章是全量重写、GPL-3.0 许可证惊魂、Claude Code 与 AGENTS.md；最后 100 章是用 Rust 重写 Minecraft Forge 1.8.9 PVP Mod（自动画质 + 材质市场）的完整失败与放弃记录。

**在线游玩：<https://848488489-ff.github.io/unlucky-rust-adventure/>**

不用安装、不用构建、没有依赖。打开上面的在线链接，或者直接打开本地的 `index.html` 就能玩。

---

## 怎么玩

1. 用现代浏览器打开在线游玩链接 <https://848488489-ff.github.io/unlucky-rust-adventure/>，或打开本地的 `index.html`（Chrome、Edge、Firefox、Safari 都可以）。
2. 需要的话先选语言或主题——游戏默认是 **Auto（自动）** 语言、**白色**主题。
3. 在选关界面挑一章开始。打完第一章后第二章就会解锁，就算第一章失败也一样。
4. 读剧情、做选择，尽量把每个选择都选对。

游玩过程中，游戏会用一块 **模拟画面** 显示当前显示器上的内容——PowerShell、命令提示符、VS Code、Chrome 风格的浏览器窗口、Windows 任务管理器、安装程序、杀毒扫描等等。它会一直停留到后面的场景把它换掉，所以终端输出和代码显示在模拟画面里，对白只负责反应和吐槽。

每个界面右上角的齿轮按钮会打开 **设置**：切换语言、切换白色 / 深色主题、跳到选关或重新开始当前冒险（游戏中），以及重置所有进度。

整个游戏只有这些文件：

```text
index.html          页面骨架
css/                tokens.css · base.css · screens.css · responsive.css
data/               story.zh.js · story.en.js（中英两份 JSON 数据）
js/core/            state.js · dom.js · i18n.js · theme.js · storage.js
js/ui/              render.js · sim.js（模拟画面）· settings.js（设置对话框）
js/story.js         把两份数据合并成一个剧情对象
js/flow.js          游戏流程：选项、章节、结局
js/main.js          启动与事件绑定
icon.svg            SVG 应用图标（favicon、品牌标志）
README.md           英文说明
README.zh.md        本文件
LICENSE             The Unlicense
```

所有脚本都是普通的 `<script>`（共享 `window.UR` 命名空间），不需要 ES module，也不需要 `fetch`，所以双击 `index.html` 就能直接运行。

---

## 语言：默认 Auto（自动）

默认语言设置是 **Auto**，会跟随浏览器 / 系统语言：

- 浏览器语言以 `zh` 开头 → 中文
- 其他情况 → 英文

任何时候都可以点 `Auto · Chinese · English` 按钮（开始界面、选关界面、游戏顶栏、结局界面和设置里都有）立刻切换到中文或英文。你的选择会保存在 `localStorage` 里；再点 `Auto` 就会重新跟随浏览器语言。

所有界面文字、剧情文本和模拟画面里的文字都同时提供中文和英文。

---

## 主题：默认白色

游戏打开就是 **纯白** 主题。点语言切换旁边的月亮 / 太阳按钮（每个界面都有），或者在 **设置** 里选择，即可切换 **深色** 主题，选择会记在 `localStorage`（`unlucky-rust-theme-v1`）。两套主题共用一组样式表：颜色全部是 `css/tokens.css` 里的 CSS 变量，白色在 `:root`，深色在 `[data-theme="dark"]`。

---

## 游戏规则

- 共 **300 个章节**（下面列出 01–15 章；16–299 章每章 1 小时 50 分，第 16、100、300 章为 2 小时 20 分）：

  | # | 章节 | 内容 | 标准耗时 |
  |---|------|------|----------|
  | 01 | `install, Git` | 在 Windows 上装 Git | 8 小时 25 分 |
  | 02 | `Hello Rust!` | 装好 Rust，运行 `cargo run` | 10 小时 00 分 |
  | 03 | `cargo new` | 用 Rust 重写后端的项目骨架 | 4 小时 10 分 |
  | 04 | `VS Code 的 32 个扩展` | 编辑器、补全、模块 | 4 小时 20 分 |
  | 05 | `Borrow Checker` | 所有权、借用、生命周期 | 14 小时 40 分 |
  | 06 | `依赖地狱` | crates.io、axum、serde | 5 小时 45 分 |
  | 07 | `link.exe 失踪案` | MSVC 生成工具 | 8 小时 30 分 |
  | 08 | `异步深渊` | Tokio、并发、死锁 | 11 小时 00 分 |
  | 09 | `发布` | release 构建、DLL、git | 8 小时 30 分 |
  | 10 | `上线` | 服务器、systemd、防火墙 | 10 小时 00 分 |
  | 11 | `日志与监控` | tracing、日志脱敏、健康检查 | 2 小时 50 分 |
  | 12 | `数据库翻车` | 连接池、参数绑定、N+1、事务 | 3 小时 30 分 |
  | 13 | `登录与安全` | argon2、JWT 密钥、响应模型、限流 | 3 小时 20 分 |
  | 14 | `性能瓶颈` | 阻塞 IO、clone、性能剖析 | 2 小时 40 分 |
  | 15 | `自动化发布` | GitHub Actions、测试、原子部署 | 2 小时 40 分 |

  合计：**37460 分钟 ≈ 624 小时 20 分**。
- **选关** 可以随时开始任何已解锁的章节。打完上一章，下一章就会解锁，即使上一章失败也一样。
- 每个选择点只有 **一个正确选项**，其余都是错误选项。
- **选错一个，本章就失败**，这一局里本章再也无法通关。
  - 失败的章节仍然会 **解锁下一章**，所以你可以继续看剧情、走到最后。
  - 本次冒险的结局是 **坏结局**，通关状态为 `未通关`。
- 一章里所有选择都选对，本章才算 **通关**。只有 **三百章全部通关**，才会进入 **好结局**（`已通关`）。
- 三百章全部通关后，开始界面会显示 `已通关` 徽章。
- 错误选项只会增加一些小插曲并改变 **理智值**，不会卡住剧情。
- 进度存在浏览器的 `localStorage` 里：当前冒险（`unlucky-rust-save-v1`）、各章结果与解锁（`unlucky-rust-progress-v1`）、语言偏好（`unlucky-rust-lang-v2`）、主题（`unlucky-rust-theme-v1`）。想重来就用 **从头再来**；想清空解锁、通关记录和当前存档，就用 **设置 → 重置所有进度**（语言和主题设置会保留）。

---

## 为什么会失败？（错误解释）

选错的当下 **不会给任何提示**——剧情直接沿着那条岔路走下去，本章记为失败，本次冒险也就无法通关了。解释在之后给出：

- **章节结束时**，结算卡片会列出本章的每一个失误——你选的、**错在哪**（`why`）和 **正确答案**——并提供 **重玩本章**。
- **结局页** 的“错在哪里”会列出本次冒险的所有失误（章节、你选的、为什么错、正确答案），以及还没通关的章节。

键盘操作：

- `1` `2` `3` —— 选择选项
- `Enter` / `空格` —— 继续、进入章节、推进章节结算
- `Esc` —— 关闭设置

---

## 怎么改剧情

所有内容都在两个数据文件里：

- `data/story.zh.js` —— 中文文本（以及 id、`next`、`correct`、`minutes` 这类结构字段）
- `data/story.en.js` —— 同一套键下面的英文文本

每个文件都是 **一段用单条 JavaScript 赋值包起来的纯 JSON 数据**：

```js
window.UNLUCKY_DATA_ZH = { ... };
```

加这层包装是因为浏览器在 `file://` 下会拦截 `fetch()` 和 ES module；`js/story.js` 读取这两个全局变量，把它们合并成一个双语的 `window.UR.story` 对象。改的时候只动两个文件里的 JSON，并且保持键和结构一致——每一个中文文本字段都要在英文文件里同一路径下有一条英文。

普通对话节点：

```json
"ch2-001": {
  "speaker": "narrator",
  "text": "中文文本",
  "next": "ch2-002"
}
```

选择节点：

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

章节结束标记：

```json
"ch2-end": { "type": "chapterEnd" }
```

模拟画面（写在章节的 `screens` 里，键是这个画面出现的节点 id）：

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

- 行的类型：`cmd`、`out`、`ok`、`err`、`warn`、`dim`、`bar`。
- `cmd` 行会在第一个 `>` 或 `$ ` 处拆成提示符和命令；`bar` 行以 `NN% 文字` 开头，渲染成进度条。
- `app` 决定模拟窗口的外观（`powershell`、`cmd`、`bash`、`vscode`、`claude`、`installer`、`uac`、`security`、`explorer`、`log` 等）。`browser` 会渲染成浅色的 Chrome 风格窗口，带标签页和地址栏（使用 `url`）；`taskmgr` 会渲染成 Windows 任务管理器的进程列表。
- 一个画面会一直留在显示器上，直到后面的节点定义了自己的画面；当前画面会随存档一起保存。

几个要点：

- `speaker` 是 `cast` 里的键（`narrator`、`you`、`system`、`claude`、`kaspersky`、`fake`），也可以直接写 `{ "zh", "en", "tone" }`。
- `effects.time` 单位是 **分钟**，进入该节点时只结算一次。
- `effects.sanity` 会被限制在 `0–100`。
- 文本里的行内格式：`` `code` `` 和 `**加粗**`；换行用 `\n`。
- 每个选择节点必须恰好有一个 `correct: true` 的选项。每个选项（正确或错误）都必须带双语的 `why`：它会显示在章节结算和结局页里。下面的检查命令会验证这两点。
- 每一章都调成“所有路线耗时相同”（见该章的 `minutes`）。三百章合计 `37460` 分钟（约 624 小时 20 分）。
- 结局在 `endings.good` 和 `endings.bad`。好结局正文支持 `{hours}`（已通关章节的总耗时）；坏结局正文支持 `{reason}`，会自动填入本局失误次数和 / 或还没通关的章节。

可选的结构检查（需要 Node.js）：

```bash
node -e "const fs=require('fs'),vm=require('vm');const c={window:{}};vm.createContext(c);for(const f of ['data/story.zh.js','data/story.en.js','js/story.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);const s=c.window.UR.story;console.log(s.chapters.length,'chapters',s.chapters.map(x=>Object.keys(x.nodes).length),'nodes');"
```

---

## 说明

- 直接双击 `index.html` 就能运行（`file://`），不需要服务器。如果浏览器限制本地文件的 `localStorage`，游戏仍能玩，只是不会保存进度；清除浏览器站点数据也会重置进度。
- 游戏完全离线：没有外部字体、图片、统计或网络请求。
- 这是一个喜剧。“正确选项”是能让这条倒霉但标准的路线继续走下去的选项；错误选项是看起来很诱人、但会让本次冒险无法通关的岔路——不过后面的章节仍然会解锁，而且每个错误都会告诉你错在哪。
- 页面背景是纯白（或深色），由 CSS 变量控制，没有背景图片。应用图标是 `icon.svg`（favicon 和品牌标志）。没有位图，也没有网络请求。
- 英文说明：[README.md](README.md)

## 许可

[The Unlicense](LICENSE) —— 公有领域，随便拿去用。
