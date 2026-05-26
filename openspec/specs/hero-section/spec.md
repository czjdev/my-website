# hero-section Specification

## Purpose
TBD - created by archiving change add-hero-section. Update Purpose after archive.
## Requirements
### Requirement: 全屏视口布局

Hero Section SHALL 占据浏览器可视区域的完整高度，文本内容（姓名、职业、一句话介绍）MUST 在水平和垂直方向上居中显示。布局 MUST 兼容移动端浏览器地址栏的动态高度变化（即 iOS Safari / Chrome Mobile 在地址栏收起 / 展开时不出现内容被遮挡或留白）。

#### Scenario: 桌面端首次加载

- **GIVEN** 用户在桌面浏览器（视口高度 ≥ 768px）首次打开首页
- **WHEN** 页面渲染完成
- **THEN** Hero Section 占满整个可视高度
- **AND** 姓名、职业、一句话介绍三块文本均在视口几何中心附近居中显示

#### Scenario: 移动端地址栏展开 / 收起切换（边界）

- **GIVEN** 用户在 iOS Safari 中打开首页，地址栏初始为展开状态
- **WHEN** 用户向下滑动触发地址栏收起
- **THEN** Hero Section 高度跟随小视口高度变化，且不出现底部空白或内容被截断
- **AND** 文本仍保持视觉居中

#### Scenario: 极窄视口（边界）

- **GIVEN** 用户视口宽度为 320px（最窄常见移动端宽度）
- **WHEN** 页面加载完成
- **THEN** 三块文本不溢出视口宽度
- **AND** 文本之间垂直间距保持可读

---

### Requirement: 文本内容展示

Hero Section MUST 展示三块文本内容：姓名（H1 语义级标题）、职业、一句话介绍。文本内容 SHALL 在 React 应用挂载后立即以语义化 HTML 标签呈现，作为 LCP 元素与无障碍可读内容。

> 注：本项目为纯 Vite SPA，文本由运行时 JS 插入 DOM。若未来引入 SSG / SSR，则该需求可加强为"在服务端输出的 HTML 中即存在"。

#### Scenario: 文本可被搜索引擎与屏幕阅读器读取

- **GIVEN** 浏览器或抓取工具加载页面并执行 JS
- **WHEN** React 挂载完成
- **THEN** 姓名以 `<h1>` 语义标签呈现
- **AND** 职业与一句话介绍以语义化文本节点呈现，被屏幕阅读器读取

#### Scenario: 文本不被粒子背景遮挡（边界）

- **GIVEN** Hero Section 同时渲染了文本层与粒子背景层
- **WHEN** 任何主题、任何视口尺寸下查看
- **THEN** 文本层 z-index 高于粒子层
- **AND** 文本前景色与所在主题背景色的对比度满足 WCAG AA（≥ 4.5:1）

---

### Requirement: 渐变 + Canvas 粒子背景

Hero Section MUST 使用 CSS 渐变作为静态底色层，并在其上叠加一层 Canvas 粒子渲染层。粒子 canvas MUST 标记为装饰性元素，不进入键盘焦点序列，不被屏幕阅读器读取。

#### Scenario: 正常渲染

- **GIVEN** 用户使用支持 Canvas 2D API 的现代浏览器访问首页
- **WHEN** Hero Section 渲染完成
- **THEN** 视口底层显示 CSS 渐变色
- **AND** 渐变之上叠加 canvas 粒子层
- **AND** canvas 元素带有 `aria-hidden="true"` 和 `role="presentation"`

#### Scenario: 尊重用户的"减少动效"偏好（边界）

- **GIVEN** 用户操作系统启用了"减少动效"（`prefers-reduced-motion: reduce`）
- **WHEN** Hero Section 加载
- **THEN** 系统 SHALL NOT 启动 canvas 粒子动画
- **AND** 仅展示 CSS 渐变底色作为背景
- **AND** 不创建 `requestAnimationFrame` 循环

#### Scenario: 页面切到后台时暂停（边界）

- **GIVEN** Hero Section 的粒子动画正在运行
- **WHEN** 浏览器标签页被切换到后台（`document.visibilityState === 'hidden'`）
- **THEN** 系统 MUST 暂停粒子动画的 `requestAnimationFrame` 循环
- **WHEN** 标签页重新变为可见
- **THEN** 系统 MUST 恢复粒子动画

#### Scenario: 视口尺寸变化时重置画布（边界）

- **GIVEN** 粒子动画正在运行
- **WHEN** 浏览器窗口尺寸发生变化（resize 事件）
- **THEN** canvas 尺寸 MUST 按新的视口宽高与 devicePixelRatio 重新设置
- **AND** 不出现粒子被拉伸或模糊

### Requirement: 锚点目标

Hero Section 的根 `<section>` 元素 MUST 带 `id="home"` 属性，作为站内导航「首页」链接的锚点目标。该属性不改变任何渲染或视觉行为，仅作为锚点跳转的落点。

#### Scenario: 锚点可被定位

- **GIVEN** 页面已渲染完成
- **WHEN** 浏览器执行 `document.getElementById('home')`
- **THEN** 返回 Hero 的根 `<section>` 元素

#### Scenario: 锚点链接跳转命中（边界）

- **GIVEN** 用户处于页面任意滚动位置，点击 `<a href="#home">`
- **WHEN** 浏览器执行锚点跳转
- **THEN** 页面滚动到 Hero section 顶部
- **AND** 滚动落位受 `scroll-padding-top` 影响，不被固定导航栏遮挡

### Requirement: CTA 按钮

Hero Section MUST 在 tagline 文本下方渲染一个 CTA 按钮（视觉上是按钮，DOM 上为 `<a>` 元素），文本为「查看项目」，`href="#projects"`。按钮 MUST 参与现有 flex 居中布局，不破坏姓名 / 职业 / tagline 的视觉居中。

按钮 MUST 在亮 / 暗主题下都具备清晰对比度与可见 focus-visible 焦点环，悬浮时给出微视觉反馈（颜色或阴影变化即可，不要求位移动效）。

#### Scenario: 按钮锚点跳转

- **GIVEN** 用户在 Hero Section 看到 CTA
- **WHEN** 点击「查看项目」按钮
- **THEN** 浏览器执行 `#projects` 锚点跳转
- **AND** 页面平滑滚动到 project section

#### Scenario: 锚点目标不存在（边界）

- **GIVEN** 由于代码错误或部署问题，`#projects` 在 DOM 中不存在
- **WHEN** 用户点击 CTA
- **THEN** 浏览器执行默认行为（不滚动）
- **AND** 不抛 JS 错误（不绑定 JS handler，纯锚点）

#### Scenario: 键盘可访问

- **GIVEN** 用户使用 Tab 键
- **WHEN** 焦点落在 CTA 上
- **THEN** 焦点环 MUST 可见（明 / 暗双套）
- **AND** Enter / Space 触发默认锚点跳转

