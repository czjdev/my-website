# navigation Specification

## Purpose
TBD - created by archiving change add-navigation. Update Purpose after archive.
## Requirements
### Requirement: 固定顶部导航容器

系统 MUST 在视口顶部渲染一个 `<nav>` 容器，使用 `position: fixed` 占据视口顶部满宽，z-index 高于 Hero 内所有层（粒子、文本）。容器 MUST 带 `aria-label="Primary"` 语义。导航高度 MUST 在桌面与移动端一致或差异 ≤ 8px，以便用统一的 `scroll-padding-top` 抵消遮挡。

#### Scenario: 容器始终可见

- **GIVEN** 用户在任意滚动位置浏览首页
- **WHEN** 视口尺寸为桌面或移动
- **THEN** 导航容器始终固定在视口顶部，不随页面滚动而消失
- **AND** `<nav>` 元素带 `aria-label="Primary"` 属性

#### Scenario: 不遮挡 Hero 主要文本（边界）

- **GIVEN** Hero Section 文本居中显示
- **WHEN** 视口高度为 ≥ 600px 的常见尺寸
- **THEN** Hero 三段文本仍视觉上接近视口几何中心
- **AND** 文本不被导航栏的固定区域物理遮挡

---

### Requirement: 品牌区与导航链接

导航容器内 MUST 包含两个子区：

- 左侧品牌区：显示 logo 或姓名文本，本身是一个指向 `#home` 的锚点
- 右侧链接区：包含三个锚点链接「首页 → `#home`」「项目 → `#projects`」「联系我 → `#contact`」，按此顺序排列

#### Scenario: 链接为标准锚点

- **GIVEN** 用户加载首页
- **WHEN** 检查导航栏 DOM
- **THEN** 右侧链接区内有 3 个 `<a>` 元素
- **AND** 它们的 `href` 分别为 `#home`、`#projects`、`#contact`

#### Scenario: 点击链接平滑滚动

- **GIVEN** 用户点击「首页」链接
- **WHEN** 浏览器执行锚点跳转
- **THEN** 页面 MUST 使用 `scroll-behavior: smooth` 平滑滚动到 `#home`
- **AND** 滚动落位 MUST 受 `scroll-padding-top` 影响，目标 section 顶部不被导航栏遮挡

#### Scenario: 链接目标不存在（边界）

- **GIVEN** 当前页面尚未实现「项目」与「联系我」section（`#projects` 与 `#contact` 在 DOM 中不存在）
- **WHEN** 用户点击其中一个链接
- **THEN** 浏览器执行默认行为（不滚动 / 滚到底）
- **AND** 不抛 JS 错误
- **AND** 不破坏导航栏自身状态

---

### Requirement: 滚动响应式 frosted glass 背景

导航容器 MUST 根据页面滚动位置切换两种视觉状态：

- **顶部态**（`window.scrollY ≤ 16`）：完全透明背景，无 backdrop-filter，让 Hero 背景透出
- **滚动态**（`window.scrollY > 16`）：半透明背景 + `backdrop-blur` 磨砂玻璃 + 底部一条细分割线

状态切换 SHALL 通过 CSS 过渡完成，时长 150–300ms，自然淡入。

#### Scenario: 顶部时透明

- **GIVEN** 用户在页面顶部（`scrollY = 0`）
- **WHEN** 观察导航栏
- **THEN** 导航容器背景透明
- **AND** 不应用 `backdrop-filter`（不消耗 GPU）

#### Scenario: 滚动后磨砂玻璃

- **GIVEN** 用户向下滚动超过 16px
- **WHEN** 观察导航栏
- **THEN** 导航容器获得半透明背景 + `backdrop-blur`
- **AND** 底部出现细分割线

#### Scenario: 滚动节流（边界）

- **GIVEN** 用户高速滚动页面（如惯性滚动）
- **WHEN** 滚动事件触发频率超过每帧一次
- **THEN** 滚动状态更新 MUST 被 `requestAnimationFrame` 节流（每帧最多一次）
- **AND** 不出现 React 渲染抖动 / 掉帧

#### Scenario: 低端机 / 浏览器不支持 backdrop-filter（边界）

- **GIVEN** 浏览器不支持 `backdrop-filter` 或 GPU 受限
- **WHEN** 进入滚动态
- **THEN** 导航容器至少呈现一个半透明纯色背景（不依赖 blur 也能视觉区分滚动态与顶部态）
- **AND** 不阻塞渲染

---

### Requirement: 主题与响应式适配

导航栏 MUST 在明 / 暗主题下都具有清晰的对比度与可读性，并在移动视口（≤ 640px）下保持横向布局，通过缩小字号与水平间距适配，不引入折叠菜单。

#### Scenario: 暗色主题

- **GIVEN** 用户主题为 dark
- **WHEN** 导航栏进入滚动态
- **THEN** 半透明背景为深色基调
- **AND** 链接文字前景与背景的对比度满足 WCAG AA

#### Scenario: 极窄视口 320px（边界）

- **GIVEN** 视口宽度为 320px
- **WHEN** 导航栏渲染
- **THEN** 左侧品牌文字与右侧三个链接 MUST 仍在同一行内不换行
- **AND** 不发生水平滚动条
- **AND** 文字可读（最小 14px）

#### Scenario: 键盘可访问

- **GIVEN** 用户使用 Tab 键导航
- **WHEN** 焦点落在导航链接上
- **THEN** 焦点环 MUST 可见（无论亮 / 暗主题）

### Requirement: 「关于」导航链接

导航容器右侧链接区 MUST 包含一个指向 `#about` 的链接，文本「关于」，位置在「首页」之后、「项目」之前。该链接 MUST 沿用现有 nav 链接的全部样式（间距、字号、hover、focus-visible 行为）。

#### Scenario: 链接顺序

- **GIVEN** 用户加载首页
- **WHEN** 检查导航栏右侧链接区
- **THEN** 链接依次为「首页 → `#home`」「关于 → `#about`」「项目 → `#projects`」「联系我 → `#contact`」

#### Scenario: 点击跳转

- **GIVEN** 用户点击「关于」链接
- **WHEN** 浏览器执行锚点跳转
- **THEN** 页面平滑滚动到 `#about`
- **AND** 滚动落位不被固定导航栏遮挡

#### Scenario: 极窄视口（边界）

- **GIVEN** 视口宽度为 320px
- **WHEN** 导航栏渲染
- **THEN** 4 个链接 + 品牌区 MUST 仍在同一行内
- **AND** 不发生水平滚动
- **AND** 文字不换行

