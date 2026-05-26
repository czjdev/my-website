## Why

个人品牌站目前只有 Hero Section 和导航壳；导航栏「项目」链接虽指向 `#projects`，但目标 section 尚不存在，点击后无落点。项目展示区是品牌站的核心承载区域（让访客快速看到你做了什么），是 Hero 之后的第一信息节点；同时这次顺便补上 Hero 缺失的 CTA 按钮，让"Hero → 项目"的访问路径首次形成闭环。

## What Changes

- 新增 `project-section`：在 Hero 下方新增一个 `<section id="projects">`，卡片网格布局展示项目
- 每个项目卡片包含：截图（占位渐变）、项目名称、简介、GitHub 链接
- 至少 4 个占位项目，数据集中在常量数组，未来可单点维护
- 鼠标悬浮微特效：卡片轻微上浮 + 阴影加深 + 截图微缩放
- 响应式网格：桌面 2 列 / 移动 1 列
- **Hero Section 新增 CTA 按钮**：放在 tagline 下方，文字「查看项目」，锚点 `#projects`
- 卡片整体可点击（整张卡都是 `<a>` 落在 GitHub），但卡片内不再嵌套 GitHub 链接以避免嵌套 `<a>`

### Out of Scope（严禁开发）

- 不做项目详情页（卡片仅外链到 GitHub）
- 不做项目搜索 / 筛选 / 分类 tag
- 不做项目数据后端 / CMS（项目元数据硬编码常量数组）
- 不做卡片入场动画（仅 hover 微特效；尊重 `prefers-reduced-motion`）
- 不上传真实项目截图（本次全部用占位渐变 + 文字标签）
- 不修改导航栏 / 主题逻辑（沿用现有能力）

## Capabilities

### New Capabilities

- `project-section`：项目展示区，含响应式卡片网格、卡片悬浮特效、占位截图、外链跳转

### Modified Capabilities

- `hero-section`：新增 CTA 按钮需求（位于 tagline 下方的「查看项目」按钮，锚点 `#projects`）。属于纯增量需求，delta 中以 `ADDED Requirements` 形式追加；不改既有"全屏视口布局"等需求的行为

## Impact

- **代码**：
  - 新增 `src/components/Projects/ProjectSection.tsx`（容器 + 标题 + 网格）
  - 新增 `src/components/Projects/ProjectCard.tsx`（单卡片组件）
  - 新增 `src/components/Projects/Projects.types.ts`（`Project` 类型 + `projects` 常量数组，至少 4 项）
  - 修改 `src/components/Hero/Hero.tsx`：在 tagline 下方加 CTA 按钮 `<a href="#projects">`
  - 修改 `src/App.tsx`：在 `<Hero />` 之后渲染 `<ProjectSection />`
- **依赖**：无新增第三方依赖
- **性能**：
  - 占位截图用 CSS 渐变 + 内联 SVG 文字，不发额外网络请求
  - 未来替换真实图片时 MUST `loading="lazy"`（项目约束）
  - hover 特效用 CSS `transition` 与 `transform`，GPU 友好
- **可访问性**：
  - 卡片整体 `<a>` 链接 → 外链加 `rel="noopener noreferrer"` 与 `target="_blank"`
  - 卡片需有可见 focus-visible 焦点环（与 nav 链接同色系）
  - 截图占位区 `role="presentation"` / `aria-hidden="true"`
- **现有功能**：
  - 导航栏「项目」链接 `#projects` 在本次落地后**首次有效**（之前点击无落点）
  - Hero 视觉将多出一个 CTA 按钮；不影响居中布局逻辑（按钮放在内层 flex 内，参与垂直居中）
  - 主题切换、粒子、frosted glass 行为不变
