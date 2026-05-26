# project-section Specification

## Purpose
TBD - created by archiving change add-project-section. Update Purpose after archive.
## Requirements
### Requirement: section 容器与锚点

系统 MUST 在 Hero Section 下方渲染一个 `<section>` 容器，带 `id="projects"` 属性，作为导航「项目」链接与 Hero CTA 按钮的锚点目标。容器 MUST 在亮 / 暗主题下都有清晰可读的背景与文本对比度。

#### Scenario: 锚点跳转命中

- **GIVEN** 用户从导航栏或 Hero CTA 点击「项目」/「查看项目」
- **WHEN** 浏览器执行锚点跳转
- **THEN** 页面滚动到该 `<section>` 顶部
- **AND** 滚动落位受 `scroll-padding-top` 影响，不被固定导航栏遮挡

#### Scenario: 区域标题语义

- **GIVEN** Project section 渲染完成
- **WHEN** 屏幕阅读器或抓取工具解析
- **THEN** 区域内有一个 `<h2>` 文本标题，描述本区域为「项目」

---

### Requirement: 项目数据模型

系统 MUST 把项目元数据外置为 TypeScript 常量数组 `projects`，包含至少 4 项。每项 MUST 具备 `id`、`name`、`description`、`githubUrl` 四个必填字段，可选 `screenshot`（未来扩展）。

#### Scenario: 至少 4 项

- **GIVEN** 项目数据加载
- **WHEN** 检查 `projects` 数组长度
- **THEN** 长度 ≥ 4

#### Scenario: 字段完整性（边界）

- **GIVEN** 任一项目对象
- **WHEN** 检查字段
- **THEN** `name`、`description`、`githubUrl` MUST 为非空字符串
- **AND** `githubUrl` MUST 是合法的 HTTPS URL（以 `https://` 开头）

---

### Requirement: 响应式卡片网格

容器 MUST 用 CSS Grid 布局排布卡片。桌面（≥ 768px）至少 2 列；移动（< 768px）1 列。卡片间距 MUST 在视觉上区分各卡，不出现紧贴。

#### Scenario: 桌面 2 列

- **GIVEN** 视口宽度 ≥ 768px
- **WHEN** 卡片渲染
- **THEN** 网格列数 ≥ 2

#### Scenario: 移动 1 列（边界）

- **GIVEN** 视口宽度 = 320px
- **WHEN** 卡片渲染
- **THEN** 网格列数 = 1
- **AND** 单卡宽度不超过容器宽度（不溢出 / 无水平滚动）

---

### Requirement: 项目卡片结构与外链

每张卡片 MUST 由一个 `<a>` 元素包裹整张可点击区域，落点为该项目的 `githubUrl`。外链 MUST 带 `target="_blank"` 与 `rel="noopener noreferrer"`，避免 tabnabbing 安全风险。卡片内不得嵌套二级 `<a>` 元素。

卡片内容 MUST 包含：

- 截图占位区（CSS 渐变 + 项目名称首字母或缩写文字，作为视觉锚点）
- 项目名称（语义级别 `<h3>`）
- 项目简介文本
- GitHub 标识（图标或文字 "GitHub →"）

#### Scenario: 整卡可点击

- **GIVEN** 用户在卡片任意非交互区域点击
- **WHEN** click 事件触发
- **THEN** 新标签页打开 `githubUrl`
- **AND** 当前标签页不被劫持

#### Scenario: 嵌套 `<a>` 检查（边界）

- **GIVEN** 任一卡片 DOM
- **WHEN** 在卡片根 `<a>` 内 query `a`
- **THEN** 结果为空（卡片内不出现二级 `<a>`，避免无效 HTML）

#### Scenario: 截图占位无障碍（边界）

- **GIVEN** 卡片渲染
- **WHEN** 屏幕阅读器扫描
- **THEN** 截图占位区不发出冗余朗读（`aria-hidden="true"` 或 `role="presentation"`）

---

### Requirement: 悬浮微特效

卡片 MUST 在鼠标悬浮（hover）或键盘聚焦（focus-visible）时呈现微动效。动效 MUST 是 CSS transition 实现，时长 150–250ms，至少包含「轻微上浮 + 阴影加深」两个变化点；截图占位区可附加微缩放（≤ 1.05）。动效 MUST 尊重 `prefers-reduced-motion: reduce`，匹配时不执行 transform 变化。

#### Scenario: 鼠标悬浮

- **GIVEN** 用户鼠标移到卡片上
- **WHEN** hover 状态触发
- **THEN** 卡片有 `translateY(-2px ~ -6px)` 等价的上浮
- **AND** 阴影变深 / 扩散变大

#### Scenario: 键盘聚焦（边界）

- **GIVEN** 用户用 Tab 键聚焦到卡片
- **WHEN** focus-visible 状态触发
- **THEN** 卡片呈现可见焦点环（颜色与 nav 链接同色系）
- **AND** 同样触发 hover 等价的微动效

#### Scenario: reduced-motion 降级（边界）

- **GIVEN** 用户系统启用「减少动效」
- **WHEN** hover 卡片
- **THEN** 不应用 transform（不上浮、不缩放）
- **AND** 阴影 / 边框等无运动的视觉反馈仍可保留

