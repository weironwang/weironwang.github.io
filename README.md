# Weirong Wang · 王炜荣

[Homepage](https://weironwang.github.io/) · [中文主页](https://weironwang.github.io/?lang=zh) · [Projects](https://weironwang.github.io/#projects) · [Publications](https://weironwang.github.io/#publications)

Personal website for research in surgical robotics and medical AI.

## 内容维护

| 文件 | 用途 |
| --- | --- |
| [index.html](index.html) | 个人简介、代表研究、工作与教育经历、荣誉与学术服务 |
| [_data/papers.json](_data/papers.json) | 论文、DOI、搜索词、BibTeX 与奖项关联 |
| [_data/projects.json](_data/projects.json) | 项目简介及各项目的中英文标题、描述和图标 |
| [_includes/](_includes/) | 论文分组、统计、引文和项目的 HTML 模板 |
| [style.css](style.css) | 字体、排版、主题、手机适配与打印样式 |
| [app.js](app.js) | 语言与主题切换、示意图浏览、论文检索与引用导出 |
| [assets/](assets/) | 照片、图标、研究示意图、字体及其许可证 |

### 更新论文

在 `_data/papers.json` 中复制一条相近的记录，替换各字段。只填 DOI 编号即可自动生成 DOI 链接。可选字段 `url` 用于指定题名的目标页面，例如出版方、PubMed 或 ResearchGate 的对应论文记录。没有 `url` 时题名默认链接到 DOI。更换论文时请同步更新或移除旧的 `url` 和开放全文链接 `open`。

- 作者按署名顺序填写，用英文逗号加空格分隔。第一作者为 Weirong Wang 时自动计入第一作者筛选。
- 年份 `year` 为正式卷期的年份。提前在线发表可填 `online`，列表按首次发表年份倒序排列，同一年按 JSON 中的顺序展示。
- 会议论文将 `conference` 设为 `true`。用 `keywords` 补充中文检索词和缩写。建议为每篇论文指定唯一的 `key` 作为 BibTeX 引用键。
- arXiv 预印本填写 `arxiv` 编号、预印本 DOI 和主学科 `primary_class`。可用 `submitted_to` 标明投稿期刊。预印本单独统计，BibTeX 引用公开版本。正式发表后请在原记录上移除这三个专用字段，更新期刊、年份、卷期、页码或文章号及 DOI，避免重复计数。
- `award` 控制最佳会议论文奖标识。ICMA 2018 条目的 `honor` 值为 `icma2018`，荣誉栏与题名共享该记录的 `url`。
- 首页代表研究按 `key` 读取论文链接，示意图弹窗与论文标题使用同一入口。请保持已有 `key` 唯一且稳定。新增普通论文时无需修改首页模板。

### 更新项目

在 `_data/projects.json` 修改 `intro` 或 `items`。每项同时维护 `en` 与 `zh`，按数组顺序展示。可用图标为 `layers`、`scope`、`video`、`needle`。

### 预览与发布

GitHub Pages 从 `main` 分支的根目录构建。提交后，Jekyll 读取 JSON 和模板，生成完整静态页面。可在 [Actions](https://github.com/weironwang/weironwang.github.io/actions) 查看构建及部署状态。仓库中不需要提交构建产物。

本地已安装 Jekyll 时，在仓库根目录运行 `jekyll serve`，从终端给出的网址预览。直接打开未经构建的模板不会展开项目和论文。请保留首页开头的 YAML 配置和字体授权说明。
