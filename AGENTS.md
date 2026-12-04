# kaleidscoper.github.io

个人 Hexo 博客，使用 hexo-theme-ayeria 主题，通过 GitHub Actions 自动部署到 GitHub Pages。

## 仓库沿革

本仓库于 2026-11-21 重建，Git 历史已清零：

- `main` 只有一个根提交（`chore: rebuild from main@7a5dd39`），内容快照自旧仓库的 `main@7a5dd39`。
- 旧仓库已改名为 `KaleidScoper/kaleidscoper.github.io.old` 并设为私有，仅作归档；本地副本在 `../kaleidscoper.github.io.old`。
- 因此 `git log` 里看不到 2026-11-21 之前的提交，这是预期行为，不代表仓库损坏。不要尝试恢复旧历史，也不要改写当前根提交。
- 需要追溯旧内容时，只读访问本地归档目录或私有旧仓库。

## 技术栈

- **框架**：Hexo 8.1.1
- **主题**：hexo-theme-ayeria（自研主题，源码在 `themes/ayeria/`，同步维护于 `../hexo-theme-ayeria`）
- **渲染器**：hexo-renderer-markdown-it（数学公式由 KaTeX 在构建时排版）、EJS、Stylus
- **搜索**：hexo-generator-searchdb
- **CI/CD**：GitHub Actions（`.github/workflows/pages.yml`）

## 常用命令

```bash
# 安装依赖
npm install

# 本地预览（默认 http://localhost:4000）
npm run server   # hexo server

# 构建静态文件
npm run build    # hexo generate

# 清理缓存
npm run clean    # hexo clean

# 部署（通过 GitHub Actions 自动触发，无需手动执行）
# npm run deploy
```

## 内容目录

```
source/_posts/      博客文章（Markdown）
source/             其他页面（about、tags、categories 等）
scaffolds/          文章模板
themes/ayeria/      自研主题源码（直接修改此处）
```

## 工作流

1. 在 `source/_posts/` 写文章（Markdown）
2. `npm run server` 本地预览
3. `git push` 触发 GitHub Actions 自动构建并部署

**注意**：`public/` 目录（本地生成的静态文件）不提交到 git，由 CI 构建。

## 内容规范

文章格式与脚注规范见 [doc/blog-post-format-standard.md](doc/blog-post-format-standard.md)：解释性/补充性括号改写为脚注；脚注文本不加句号，让注文在视觉上区别于正文（只是排版选择，不是内容禁忌）；语气、节奏、对译、缩写、读音、规格等不宜作脚注的括号保留。

## 笔记仓库（NotesHub）

- 另有一个私有的 NotesHub 笔记仓库，其本地克隆一般默认放在本仓库同级目录（`../NotesHub-NoteBook`）；本地找不到时先询问用户，不要自行创建，也不要在公开内容中暴露其远端地址。
- 需要读取或编辑笔记、看板，或在博客与笔记之间搬运内容时，先读 [.agents/skills/noteshub/SKILL.md](.agents/skills/noteshub/SKILL.md)（NotesHub 官方 skill，MIT；来源与许可见同目录的 `SOURCE.md` 和 `LICENSE`）。
- 该笔记仓库根目录的 `README.md` 是分类逻辑、看板结构、同步和隐私准则的权威文档；它的 `AGENTS.md`（如存在），只是指向 README 的入口。
- 本仓库是公开仓库，笔记仓库是私有仓库：不得把笔记原文、个人信息或凭据写入本仓库或公开文章；如果写入了，应告知用户。

## 主题开发

`themes/ayeria/` 是自研主题 hexo-theme-ayeria 的工作副本，需要修改主题外观或功能时**直接修改 `themes/ayeria/` 下的代码**。`_config.ayeria.yml` 仅用于配置项覆盖（颜色、菜单、插件开关等），不能替代代码层面的改动。

主题的独立仓库位于 `../hexo-theme-ayeria`，两处保持同步。发布新版主题时在那边打 npm 包。

设计语言规范见 [.agents/skills/ayeria-aesthetic/SKILL.md](.agents/skills/ayeria-aesthetic/SKILL.md)（双层美学体系、配色、组件、交互行为等硬约束）。涉及博客前端视觉或交互的任务时，必须以该文档为基准。

## 表述规范

此规范适用于回复和注释。

1. 表述不应该：
    1. 使用多义词。不得不使用时，附解释；
    2. 混用数个同义词；不得不混用时，将第一个出现的词附注到所有同义词后；
    3. 使用未经解释的概念；
2. 表述应该：
    1. 易懂。可能有多种技巧来做到这一点，比如在每个“代码中的概念”第一次出现时附上释义，比如遵守中文语法规范，等等；
    2. 准确。
    3. 可证伪，比如给出附带理由的判断。

示例：

> 坏：Value1 只有在 Value2 = 3 时才重新计算
> 原因：默认用户知道变量的语义。这在变量名本身是语义化的时候也不被接受，因为其实际功能只有在代码中才能得知
> 好：定义苹果质量的变量 Value1 只有在小明发起的动作 Value2 是进食，即取 Value2 = 3 时，才会重新计算

> 坏：目前不能直接认为 Opinion1，原因还需要核实
> 原因：安全、防御性但信息量接近于 0 的汉弗莱式表述。用户不会因为你说错话就弹劾你，实际上他们更可能因为你的话不可证伪才不满意
> 好：我目前缺少关于 Info1 的信息，但根据现有信息，可能的解释是 Opinion1、Opinion2、Opinion3，并且各自的理由是......

> 坏：口径
> 原因：多义词带来歧义。部分词可对应多个释义，或者相反的情况（多个词本质上是同一个含义）。比如 baseline（基线）可能在不同语境下指 文字下划线 / 最后一个能跑的版本 / 对照组 / 数学期望，等等；
> 好：标准、说法；

> 坏：上游；下游
> 原因：没有表述清楚是什么东西正担任上下游
> 好：数据源/A接口调用方/VPS-A；前端/B接口调用方/VPS-B

> 坏：后续实施还需落实 X、Y、Z。
> 原因：语义不清，让人无法区分这是必要的步骤还是可选的补充
> 好：为实现需求，以下额外的实现不是必须的，但如果选择 X 可以带来如下好处：A。

> 坏：代码里可能有此颜色值
> 原因：信息量为 0
> 好：代码里有此颜色值 / -（即不写这句话） / 代码里没有此颜色值

> 坏：...我们的仓库就拉取到了 VPS 内，这样一来编辑和预览都可以在本地完成。
> 原因：“本地”和“VPS”指代同一个环境。
> 好：...我们的仓库就拉取到了 VPS 内，这样一来编辑和预览都可以在本地（VPS）完成。
