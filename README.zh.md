# UNLUCKY RUST · 倒霉 Rust 历险记

[English](README.md) · **中文**

一个中英双语的浏览器对话游戏：一台新电脑，一个很小的任务（“装个 Git”），以及从那里一路走到用 Rust 重写自己的 Web 后端所花掉的离谱时间。

共十章：装 Git → 装 Rust → `cargo new` → 配编辑器 → 过借用检查器 → 熬依赖地狱 → 找 `link.exe` → 驯服异步 → 发布 → 上线。

不用安装、不用构建、没有依赖。直接打开 `index.html` 就能玩。

---

## 怎么玩

1. 用现代浏览器打开 `index.html`（Chrome、Edge、Firefox、Safari 都可以）。
2. 需要的话先选语言或主题——游戏默认是 **Auto（自动）** 语言、**白色**主题。
3. 在选关界面挑一章开始。打完第一章后第二章就会解锁，就算第一章失败也一样。
4. 读剧情、做选择，尽量把每个选择都选对。

整个游戏只有这几个文件：

```text
index.html      页面骨架
styles.css      视觉样式（白色主题 + 深色主题）
story.js        全部剧情、选项、正确答案、结局
game.js         运行 story.js 的小引擎
icon.svg        SVG 应用图标（favicon、品牌标志）
README.md       英文说明
README.zh.md    本文件
LICENSE         The Unlicense
```

---

## 语言：默认 Auto（自动）

默认语言设置是 **Auto**，会跟随浏览器 / 系统语言：

- 浏览器语言以 `zh` 开头 → 中文
- 其他情况 → 英文

任何时候都可以点 `Auto · Chinese · EN` 按钮（开始界面、选关界面、游戏顶栏、结局界面都有）立刻切换到中文或英文。你的选择会保存在 `localStorage` 里；再点 `Auto` 就会重新跟随浏览器语言。

所有界面文字和剧情文本都同时提供中文和英文。

---

## 主题：默认白色

游戏打开就是 **纯白** 主题。点语言切换旁边的月亮 / 太阳按钮（每个界面都有）即可切换 **深色** 主题，选择会记在 `localStorage`（`unlucky-rust-theme-v1`）。两套主题共用一份样式表：颜色全部是 CSS 变量，白色在 `:root`，深色在 `[data-theme="dark"]`。

---

## 游戏规则

- 共 **10 个章节**：

  | # | 章节 | 内容 | 标准耗时 |
  |---|------|------|----------|
  | 01 | `install, Git` | 在 Windows 上装 Git | 8 小时 00 分 |
  | 02 | `Hello Rust!` | 装好 Rust，运行 `cargo run` | 10 小时 00 分 |
  | 03 | `cargo new` | 用 Rust 重写后端的项目骨架 | 4 小时 10 分 |
  | 04 | `VS Code 的 32 个扩展` | 编辑器、补全、模块 | 4 小时 20 分 |
  | 05 | `Borrow Checker` | 所有权、借用、生命周期 | 14 小时 40 分 |
  | 06 | `依赖地狱` | crates.io、axum、serde | 5 小时 45 分 |
  | 07 | `link.exe 失踪案` | MSVC 生成工具 | 8 小时 30 分 |
  | 08 | `异步深渊` | Tokio、并发、死锁 | 11 小时 00 分 |
  | 09 | `发布` | release 构建、DLL、git | 8 小时 30 分 |
  | 10 | `上线` | 服务器、systemd、防火墙 | 10 小时 00 分 |

  合计：**5095 分钟 ≈ 85 小时**。
- **选关** 可以随时开始任何已解锁的章节。打完上一章，下一章就会解锁，即使上一章失败也一样。
- 每个选择点只有 **一个正确选项**，其余都是错误选项。
- **选错一个，本章就失败**，这一局里本章再也无法通关。
  - 失败的章节仍然会 **解锁下一章**，所以你可以继续看剧情、走到最后。
  - 本次冒险的结局是 **坏结局**，通关状态为 `未通关`。
- 一章里所有选择都选对，本章才算 **通关**。只有 **十章全部通关**，才会进入 **好结局**（`已通关`）。
- 十章全部通关后，开始界面会显示 `已通关` 徽章。
- 错误选项只会增加一些小插曲并改变 **理智值**，不会卡住剧情。
- 进度存在浏览器的 `localStorage` 里：当前冒险（`unlucky-rust-save-v1`）、各章结果与解锁（`unlucky-rust-progress-v1`）、语言偏好（`unlucky-rust-lang-v2`）、主题（`unlucky-rust-theme-v1`）。想重来就用 **从头再来**（或菜单里的“重新开始”）。

---

## 为什么会失败？（错误解释）

选错的当下 **不会给任何提示**——剧情直接沿着那条岔路走下去，本章记为失败，本次冒险也就无法通关了。解释在之后给出：

- **章节结束时**，结算卡片会列出本章的每一个失误——你选的、**错在哪**（`why`）和 **正确答案**——并提供 **重玩本章**。
- **结局页** 的“错在哪里”会列出本次冒险的所有失误（章节、你选的、为什么错、正确答案），以及还没通关的章节。

键盘操作：

- `1` `2` `3` —— 选择选项
- `Enter` / `空格` —— 继续、进入章节、推进章节结算
- `Esc` —— 关闭菜单

---

## 怎么改剧情

所有内容都在 `story.js` 里。加对话、改正确答案都不需要动引擎。

双语辅助函数：

```js
const L = (zh, en) => ({ zh, en });
```

普通对话节点：

```js
"ch2-001": {
  speaker: "narrator",              // 对应 story.cast 里的键
  text: L("中文文本", "English text"),
  next: "ch2-002"
}
```

选择节点：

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

章节结束标记：

```js
"ch2-end": { type: "chapterEnd" }
```

几个要点：

- `speaker` 是 `story.cast` 里的键（`narrator`、`you`、`system`、`claude`、`kaspersky`、`fake`），也可以直接写 `{ zh, en, tone }`。
- `effects.time` 单位是 **分钟**，进入该节点时只结算一次。
- `effects.sanity` 会被限制在 `0–100`。
- 文本里的行内格式：`` `code` `` 和 `**加粗**`；换行用 `\n`。
- 每个选择节点必须恰好有一个 `correct: true` 的选项。每个选项（正确或错误）都必须带双语的 `why`：它会显示在章节结算和结局页里。下面的检查命令会验证这两点。
- 每一章都调成“所有路线耗时相同”（见该章的 `minutes`）。十章合计 `5095` 分钟（约 85 小时）。
- 结局在 `story.endings.good` 和 `story.endings.bad`。好结局正文支持 `{hours}`（已通关章节的总耗时）；坏结局正文支持 `{reason}`，会自动填入本局失误次数和 / 或还没通关的章节。

可选的结构检查（需要 Node.js）：

```bash
node -e "const fs=require('fs'),vm=require('vm');const c={window:{}};vm.createContext(c);vm.runInContext(fs.readFileSync('story.js','utf8'),c);const s=c.window.UNLUCKY_STORY;console.log(s.chapters.length,'chapters',s.chapters.map(x=>Object.keys(x.nodes).length),'nodes');"
```

---

## 说明

- 直接双击 `index.html` 就能运行（`file://`），不需要服务器。如果浏览器限制本地文件的 `localStorage`，游戏仍能玩，只是不会保存进度；清除浏览器站点数据也会重置进度。
- 游戏完全离线：没有外部字体、图片、统计或网络请求。
- 这是一个喜剧。“正确选项”是能让这条倒霉但标准的路线继续走下去的选项；错误选项是看起来很诱人、但会让本次冒险无法通关的岔路——不过后面的章节仍然会解锁，而且每个错误都会告诉你错在哪。
- 所有画面都是 SVG：背景是写在 `index.html` 里的内联 SVG（颜色由 CSS 变量控制），应用图标是 `icon.svg`（同时用作 favicon 和品牌标志）。没有位图，也没有网络请求。
- 英文说明：[README.md](README.md)

## 许可

[The Unlicense](LICENSE) —— 公有领域，随便拿去用。
