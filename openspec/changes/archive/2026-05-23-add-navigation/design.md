## Context

Hero Section 已完成并合入主规格。当前页面只有 Hero 一个 section，缺少持续可见的导航与品牌存在感。本次新增顶部导航栏组件，并为后续陆续加入的「项目」「联系我」section 预留锚点路由。

约束：
- 技术栈：React + Vite + TypeScript + Tailwind v4（CSS-first）
- 主题切换能力已存在（`theme-mode`），导航需复用而非重新实现
- 性能预算：首屏 < 2s，滚动需要 60fps 流畅
- 部署：GH Pages，base `/my-website/`，仅静态资源

需要先决策再编码的复杂点：
- 「滚动型 frosted glass」如何在不引入 React 状态抖动的前提下高效切换
- 平滑滚动用 CSS 还是 JS
- 固定导航与 Hero 的视觉/物理叠放
- 移动端布局策略（已明确不做汉堡菜单）

## Goals / Non-Goals

**Goals:**
- 一个固定在视口顶部、滚动后呈磨砂玻璃的导航栏
- 三个锚点链接，平滑滚动到对应 section
- 与现有 `theme-mode` 能力无缝协作
- 移动端可用（横向布局 + 缩小间距），不引入折叠菜单
- 不引入第三方库，控制首屏体积

**Non-Goals:**
- 不做移动端汉堡 / 折叠面板
- 不做"当前 section 高亮"（active link tracking）
- 不做搜索 / 登录 / 多级下拉
- 不在本次创建 `#projects` / `#contact` 的 section 内容
- 不做主题切换 UI 按钮（虽然这是导航栏的常见位置，但属于 `theme-mode` 的后续 change）

## Decisions

### D1：平滑滚动用 CSS，不用 JS

**选择：** 在 `<html>` 上设置 `scroll-behavior: smooth`，让 `<a href="#xxx">` 的默认锚点跳转自动平滑。
**理由：**
- 零代码、零运行时开销、零状态
- 浏览器原生实现质量好（缓动、可中断）
- 自动尊重 `prefers-reduced-motion: reduce`（CSS spec 强制要求）
**备选：** JS 监听 click + `element.scrollIntoView({ behavior: 'smooth' })`。**否决：** 需要自己处理 reduced-motion、需要 preventDefault、增加代码量，没有任何额外好处。
**配套：** 必须配合 `scroll-padding-top: <nav-height>` 抵消固定导航的遮挡。

### D2：滚动态用 `useEffect` + `requestAnimationFrame` 节流

**选择：** 维护一个 boolean state `scrolled`，在挂载时监听 `window.scroll`（passive），用 rAF 节流（每帧最多一次 setState），阈值 16px。
**理由：**
- 节流到每帧一次即可，避免高频 setState 抖动
- 16px 阈值带迟滞（hysteresis）效果：用户略微触碰滚动条不会闪烁
**备选：** `IntersectionObserver` 观察一个 sentinel div 在 viewport top 的可见性。**未选：** 更复杂、不够直观，且 sentinel 易被 Hero 内绝对定位元素污染。
**备选：** CSS-only：用 `:has()` / `position: sticky` 配合滚动捕捉。**否决：** 跨浏览器兼容性与可控性不够。

### D3：frosted glass 用 Tailwind `backdrop-blur` 与条件 class

**选择：** 默认 `bg-transparent`；`scrolled === true` 时切换为 `bg-white/70 backdrop-blur-md border-b border-slate-200/50`（暗色版相应替换）。CSS transition 在 nav 元素上设 `transition: background-color, backdrop-filter 200ms`。
**理由：** Tailwind 内置 `backdrop-blur-*` 工具类，无需自写 CSS。背景半透明 + blur 的视觉一致性已被广泛验证。
**降级：** 不支持 `backdrop-filter` 的浏览器（旧 Firefox 等）只会显示半透明背景而不糊化 —— 仍能视觉区分顶部态与滚动态，可接受。

### D4：导航高度统一 64px，配合 `scroll-padding-top`

**选择：** 导航固定高度 `h-16`（64px），桌面与移动端一致。`<html>` 设置 `scroll-padding-top: 4rem`（= 64px）。
**理由：**
- 高度统一最简单；不需要 JS 测量 nav 高度去同步 scroll-padding
- 64px 是行业常用值，文字 + padding 舒适
**取舍：** 移动端可以更紧凑（如 56px），但每变一档都要同步 `scroll-padding`，复杂度溢出收益。

### D5：移动端不折叠，缩小间距

**选择：** 桌面 `gap-8` + `text-base`，移动 `gap-3` + `text-sm`。品牌区在 ≤ 360px 时简化为缩写或首字母。
**理由：**
- 用户明确 out-of-scope 排除汉堡菜单
- 三个短链接 + 一个品牌字 在 320px 宽下完全装得下（实测每个链接最长 3 中文字符）

### D6：链接配置外置为常量数组

**选择：** `Navigation.types.ts` 导出 `navLinks: { label: string; href: string }[]`，组件用 map 渲染。
**理由：**
- 未来加 / 减链接只改一处
- 测试与编辑更容易
**注意：** `href` 始终是 `#xxx`，不引入 React Router 的复杂度。

### D7：目录与文件结构

```
src/
  components/
    Navigation/
      Navigation.tsx          ← 容器 + 滚动状态 hook + 渲染
      Navigation.types.ts     ← navLinks 数据 + 品牌文字常量
  components/Hero/Hero.tsx    ← 仅加 id="home"
  App.tsx                     ← 在 ThemeProvider 内、Hero 之前渲染 <Navigation />
  index.css                   ← 加入 scroll-behavior + scroll-padding-top
```

## Risks / Trade-offs

- **[风险] 移动端 320px 文字过密** → 缓解：缩字号到 14px，brand 文字降级为姓名首字母或缩写
- **[风险] `backdrop-blur` 在 Hero 粒子层上叠加可能影响 GPU 性能** → 缓解：阈值滚动后才启用 blur，未滚动时完全透明无 filter
- **[风险] `scroll-behavior: smooth` 与某些浏览器扩展冲突，部分用户感觉"卡顿"** → 缓解：信任浏览器原生实现；用户开启 reduced-motion 自动降级
- **[风险] 锚点跳转到不存在的 `#projects` / `#contact`** → 缓解：proposal 明确这是已知现象，不抛错；后续 change 添加目标 section 后自然生效
- **[取舍] 不做 active link 高亮** → 减少 IntersectionObserver 复杂度；后续 change 单独做
- **[取舍] 不做汉堡菜单** → 用户明确排除，且当前只有 3 个短链接，横向布局完全可行

## Migration Plan

无后端 / 无数据迁移。前端层面：
1. 新增 `src/components/Navigation/` 两个文件
2. 修改 `src/components/Hero/Hero.tsx`：根 section 加 `id="home"`
3. 修改 `src/index.css`：加 `scroll-behavior: smooth` + `scroll-padding-top: 4rem`
4. 修改 `src/App.tsx`：在 ThemeProvider 内、Hero 之前插入 `<Navigation />`
5. 本地验证后合并

回滚：`git revert` 即可。无持久化状态。

## Open Questions

- **Q1：** 品牌区显示「文字姓名」还是「Logo 图形」？
  → 本次默认用文字（与 Hero `name` 同步或缩短版）；如未来准备好 logo SVG，单独 change 替换。
- **Q2：** 是否提供 `aria-current="page"` 标识当前 section？
  → 本次不做（需要 active link tracking，已划入 out-of-scope）。
- **Q3：** 滚动阈值 16px 是否合适？
  → 凭经验值；实现后实测视觉手感，必要时调整到 8–32px 之间。
