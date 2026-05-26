> 规则：按 Phase 分组，每个 Phase 结束等用户确认再继续。每个任务粒度 ≤ 30 分钟。

## 1. Phase 1 — 全局滚动行为与样式基建

- [x] 1.1 修改 `src/index.css`：在 `html` 加 `scroll-behavior: smooth` 与 `scroll-padding-top: 4rem`
- [x] 1.2 修改 `src/components/Hero/Hero.tsx`：根 `<section>` 加 `id="home"`，不动其它样式 / 结构
- [ ] 1.3 本地 `npm run dev`，在浏览器地址栏直接输入 `#home`，验证锚点能命中 Hero、滚动平滑
- [ ] 1.4 **等待用户确认 Phase 1 完成**

## 2. Phase 2 — Navigation 组件骨架与链接

- [x] 2.1 新建 `src/components/Navigation/Navigation.types.ts`：导出 `navLinks: { label: string; href: string }[]` 与 `brandText` 常量
- [x] 2.2 新建 `src/components/Navigation/Navigation.tsx` 骨架：`<nav aria-label="Primary">` + `position: fixed top-0 inset-x-0 z-40 h-16`
- [x] 2.3 在 Navigation 内布局：flex justify-between，左侧品牌区（`<a href="#home">`）+ 右侧链接区（map navLinks）
- [x] 2.4 给链接添加可访问的 focus-visible 样式：`focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500`
- [x] 2.5 给链接添加 hover 文字颜色变化（亮 / 暗双套）
- [x] 2.6 在 `src/App.tsx` 中：`<ThemeProvider>` 内、`<Hero />` 之前渲染 `<Navigation />`
- [ ] 2.7 本地验证：导航固定可见、点击「首页」滚动到 `#home` 平滑、点击「项目」「联系我」不报错（默认行为即可）
- [ ] 2.8 **等待用户确认 Phase 2 完成**

## 3. Phase 3 — 滚动响应式 frosted glass

- [x] 3.1 在 `Navigation.tsx` 中新增本地 state `scrolled`，初始 false
- [x] 3.2 实现 `useEffect` 挂载滚动监听：`window.addEventListener('scroll', handler, { passive: true })`
- [x] 3.3 使用 `requestAnimationFrame` 节流：handler 内若已 schedule 则跳过，rAF 回调内读 `window.scrollY` 并比较阈值 16
- [x] 3.4 卸载时移除监听 + 取消未结束的 rAF
- [x] 3.5 根据 `scrolled` 切换容器 class：`bg-transparent` ↔ `bg-white/70 dark:bg-slate-950/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50`
- [x] 3.6 在容器上加 `transition-[background-color,backdrop-filter,border-color] duration-200`，过渡平滑
- [ ] 3.7 本地验证：页面顶部时 nav 透明（粒子可透出），滚动 > 16px 后渐变为磨砂玻璃
- [ ] 3.8 高速滚动 / 拖滚动条测试：不掉帧 / 不抖动
- [ ] 3.9 暗色主题下重复 3.7 验证
- [ ] 3.10 **等待用户确认 Phase 3 完成**

## 4. Phase 4 — 响应式与可访问性收尾

- [x] 4.1 移动视口（320–640px）：缩小间距与字号（`gap-3 text-sm` 替代桌面 `gap-8 text-base`）
- [ ] 4.2 DevTools 切到 iPhone SE 320px：验证一行排得下、文字不换行、无水平滚动
- [x] 4.3 键盘 Tab：链接焦点环可见，明 / 暗都清晰
- [ ] 4.4 用 Chrome DevTools Contrast 工具点 nav 链接文字（顶部态 + 滚动态 + 暗色态）确认 WCAG AA
- [x] 4.5 模拟"不支持 backdrop-filter"（DevTools 禁用 / 旧浏览器）：滚动态至少应有半透明背景
- [x] 4.6 `npm run build` 验证打包通过，包体未明显膨胀
- [ ] 4.7 **等待用户确认全部完成**
