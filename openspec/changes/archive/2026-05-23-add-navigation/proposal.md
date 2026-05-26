## Why

个人品牌站 Hero Section 已完成，但用户进入后没有任何导航入口，无法快速跳到后续即将搭建的「项目」「联系我」等区域，也缺少站点品牌（logo / 姓名）的持续可见性。顶部导航栏是承担这两个职责的标配组件，且它的视觉风格（frosted glass）也是品牌站「现代简约 / 科技感」定调的延伸。

## What Changes

- 新增顶部固定导航栏：左侧 logo / 姓名，右侧三个锚点链接（首页 / 项目 / 联系我）
- 锚点跳转使用 CSS `scroll-behavior: smooth`，避免引入 JS 动效库
- 滚动型 frosted glass：导航栏在页面顶部时**透明**，向下滚动超过阈值（约 16px）后淡入 `backdrop-blur` 磨砂玻璃 + 半透明背景
- 给现有 `<Hero />` 的根 `<section>` 加 `id="home"`，使「首页」链接生效
- 导航栏支持明 / 暗主题（复用现有 `theme-mode` 能力）
- 导航栏在移动端响应式收缩间距，链接仍保持横向排列（不引入汉堡菜单）

### Out of Scope（严禁开发）

- 不做搜索框 / 搜索功能
- 不做多级下拉菜单
- 不做汉堡菜单 / 移动端折叠面板（移动端保持横向、缩小字号与间距）
- 不做用户登录 / 注册 / 账户菜单
- 不做主题切换按钮的 UI（`theme-mode` 能力已存在，但本次不把切换按钮放进导航栏，待后续 change）
- **不创建「项目」与「联系我」section 的内容**：本次只做导航壳；点击 `#projects` / `#contact` 在目标 section 落地前，浏览器默认行为不变（无效锚点不做特殊处理）
- 不做"当前 section 高亮"（active link highlight），留作后续 change

## Capabilities

### New Capabilities

- `navigation`：顶部固定导航栏，含品牌区、锚点链接、滚动响应式 frosted glass 背景、主题感知

### Modified Capabilities

- `hero-section`：新增「锚点目标」需求（根 `<section>` 带 `id="home"`），属于纯增量需求（不修改既有行为），在 delta 文件中以 `ADDED Requirements` 形式追加

## Impact

- **代码**：
  - 新增 `src/components/Navigation/Navigation.tsx`
  - 新增 `src/components/Navigation/Navigation.types.ts`（链接配置）
  - 修改 `src/components/Hero/Hero.tsx`：根 section 加 `id="home"`
  - 修改 `src/App.tsx`：在 `<ThemeProvider>` 内、`<Hero>` 之前渲染 `<Navigation />`
  - 修改 `src/index.css`：加入 `html { scroll-behavior: smooth; scroll-padding-top: <nav-height> }`，避免锚点目标被固定导航栏遮挡
- **依赖**：无新增第三方依赖（CSS-only smooth scroll + Tailwind backdrop-blur）
- **性能**：
  - 滚动监听需要节流（`requestAnimationFrame` 或 passive listener），避免频繁 setState
  - `backdrop-filter: blur()` 在低端机有性能开销；阈值滚动后再启用，未滚动时不渲染 blur
- **可访问性**：
  - 导航容器使用 `<nav aria-label="Primary">` 语义化
  - 当前页/section 仍可被键盘 Tab 访问，focus ring 可见
- **现有功能**：
  - Hero Section 视觉上会被导航栏覆盖最上方 ~64px，需要 Hero 内文本仍能视觉居中（已用 flex 居中，新增固定 nav 不破坏；如有遮挡用 padding 调整）
  - 主题切换、粒子、FOUC 等行为不变
