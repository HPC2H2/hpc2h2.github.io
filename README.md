# HPC2H2 博客

个人技术博客，使用 Astro 构建并通过 GitHub Pages 发布。正文同时支持 Markdown 和独立 HTML，栏目与文章目录由配置文件统一生成。

在线访问：[HPC2H2 博客](https://hpc2h2.github.io/)。

## 目录

```text
src/
  data/catalog.json       栏目与文章目录配置
  pages/*.md              Markdown 正文，包括月刊、Altium 翻译等
  layouts/Article.astro    文章公共模板
public/
  *.html                  手工维护的 HTML 正文，以及自动生成的目录页
  style.css               公共样式
  site.js                 导航渲染
  site-data.js            自动生成的导航数据
  images/                 按文章分组的图片
  downloads/              源码、下载包及对应许可证
  vendor/                 Prism 等第三方静态文件
scripts/
  build-catalog.mjs        生成首页、栏目和分类目录
  relative-image-paths.mjs 成品图片路径处理
.github/workflows/
  pages.yml               构建并发布 dist 的工作流
astro.config.mjs           Astro 配置
package.json              依赖和命令
package-lock.json         锁定依赖版本
dist/                    自动生成的网站，不提交、不手动修改
```

## 本地使用

使用 **Node.js 24 系列**及随附的 npm，与 GitHub Actions 的构建环境一致。`package.json` 和锁文件中的项目环境声明均为 `24.x`。

首次安装或依赖锁文件更新后，在仓库根目录执行：

```sh
npm ci
```

启动开发预览，然后打开终端显示的本地地址：

```sh
npm run dev
```

**目录配置不会持续自动生成。** `npm run dev` 只在启动前运行一次目录生成脚本。修改 `src/data/catalog.json` 后，需要在另一个终端运行以下命令并刷新页面，或重启 `npm run dev`：

```sh
node scripts/build-catalog.mjs
```

生成完整网站并检查构建结果：

```sh
npm run build
npm run preview
```

`npm run preview` 展示已有的 `dist/`，修改文章后需要重新构建。构建依次生成 `public/` 中的目录页与导航数据、生成 `dist/` 网站，并处理 Markdown 成品中的图片路径。

`dist/`、`node_modules/` 和 `.astro/` 已被 Git 忽略。构建生成的 `public/index.html`、栏目及分类目录页、`public/site-data.js` 则由 Git 跟踪，应随目录配置修改一并提交。

也可以在构建后直接打开 `dist/index.html`。通过 `file://` 打开引用了公共脚本的 `public/*.html` 时，会自动跳转到 `dist/` 同名页面；查询参数和锚点会保留。不要把尚未重新构建的本地成品当作最新内容。

## 写文章

### Markdown 正文

在 `src/pages/` 下创建 `.md` 文件，输出地址为同名 `.html`。当前模板和图片路径脚本按页面位于这一层目录设计。

- 月刊可参考 `src/pages/monthly-2026-10.md`。
- 带分类的技术文章可参考 `src/pages/altium-education-pcb-design-steps.md`。
- 文件开头的 frontmatter 指定 `layout: ../layouts/Article.astro`，以及 `title`、`date`、`collection`、`collectionUrl`、`collectionId`。
- 文章有子分类时，补充 `category` 和 `categoryUrl`；可选字段包括 `updated`、`authorRole`。
- 当前文章模板中的 `date`、`updated` 使用带引号的 `YYYY-MM-DD` 格式。

### HTML 正文

独立 HTML 文章在 `public/` 中直接维护，包括迁入的知乎、微信公众号和 CSDN 文章。可参考 `public/mathbuddy-gui-archive.html` 的页面结构、目录链接和资源引用。

正文 HTML 可以手工编辑；首页、栏目页和分类目录页由生成脚本覆盖，应修改配置或脚本。把 HTML 正文迁移到 Markdown 时，删除 `public/` 中对应的同名正文文件，避免输出地址冲突。

### 登记栏目与文章

无论正文使用哪种格式，都需要在 `src/data/catalog.json` 的 `posts` 中登记，正文的 frontmatter 不会自动加入目录。

- `href`：最终的 `.html` 地址。
- `title`、`summary`：目录展示的标题和摘要。
- `section`：所属栏目的 ID，如 `collection-3`。
- `category`：子分类的页面地址，如 `handcrafted-code-archive.html`。
- `date`：用于排序的原始发表日期，可采用 `YYYY-MM-DD` 或带时区的 ISO 日期时间；`dateLabel` 用于完整日期提示。

新增子分类时，先在所属 `sections[].items` 中添加 `label` 和 `href`，可用 `description` 补充分类介绍。随后登记文章并重新生成目录。

首页和文章列表按 `date` 倒序排列。旧文迁入时保留原始发表日期，因此不会因刚上传而自动置顶；修改正文里的补记日期也不会改变目录排序。“每月好事情”的下拉入口由对应文章生成，月刊文件名沿用 `monthly-YYYY-MM.html`，以便按月份排序。

原来的文章地址继续保留，`other-notes.html` 仍作为旧目录入口。现有占位“示例文章”保留原文件，但不计入正式目录。

## 图片、代码与下载附件

图片放在 `public/images/<文章目录>/` 中。Markdown 中使用不含 `public` 的根路径，例如：

```markdown
[![图片说明](/images/monthly-2026-10/blog.png)](/images/monthly-2026-10/blog.png)
```

构建后的 Markdown 页面会把 `/images/` 转为相对的 `images/`，以支持本地文件预览。独立 HTML 正文直接使用相对路径，如 `images/mathbuddy-gui-archive/image-01.jpg`。图片说明是替代文本，需要展示图注时使用 `figcaption`。

源码、下载包和对应许可证放在 `public/downloads/<项目目录>/` 中，正文使用 `downloads/<项目目录>/<文件名>` 链接。可参考 `public/downloads/mathbuddy-gui/`。存档源码保留原文件内容，并在文章中说明对应版本、日期及作者补注；保留源码随附的许可证。

HTML 文章的代码高亮资源位于 `public/vendor/prism/`，按语言加载所需组件，使用方法见该目录的 `README.md`。嵌入 HTML 的代码需要转义 `<` 和 `&`，以免被浏览器当作页面标记。

## 发布

首次配置时，在 GitHub 仓库的 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。

发布前先检查构建：

```sh
npm run build
```

检查 Git 改动，提交正文、图片、附件、目录配置及对应生成文件，再推送到 `main`。`.github/workflows/pages.yml` 会安装锁定依赖、构建网站并发布 `dist/`；也可以在 Actions 页面手动运行工作流。

本地构建不会发布网站，推送完成也不代表部署已经结束。到 [Build and deploy blog 工作流](https://github.com/HPC2H2/hpc2h2.github.io/actions/workflows/pages.yml)确认对应提交的构建和部署均成功，再访问线上页面。

### 推送后看不到更新

1. 确认修改已提交到远端 `main`，且最新工作流对应这次提交。
2. 若工作流仍在运行，等待部署完成；若失败，查看失败步骤的日志。
3. 部署成功后按 **Ctrl + F5** 强制刷新，或用无痕窗口检查。浏览器及静态资源缓存可能暂时显示旧内容。
4. 直接打开文章地址或所属分类页。保留历史日期的文章可能排在首页下方。
5. 正文可访问但目录找不到时，检查 `catalog.json` 是否登记了正确的 `href`、`section` 和 `category`。

## 外观

当前采用“克制冰蓝”主题，公共样式为 `public/style.css`。`--content-opacity` 控制阅读区域底色，`--nav-opacity` 控制导航底色；正文使用深色、日期使用灰色，冰蓝玻璃质感集中在页面外框和导航。首页简介在 `scripts/build-catalog.mjs` 的 `home-intro` 中修改。

现有月刊的个别样式：2026 年 10 月的聊天截图宽度在 `src/layouts/Article.astro` 中设为 360px；双图并排使用 Markdown 内嵌 HTML 的 `photo-pair` 容器。新文章按需复用，不必沿用这些特例。
