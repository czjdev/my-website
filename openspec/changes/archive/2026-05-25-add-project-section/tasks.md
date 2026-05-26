> 规则：按 Phase 分组，每个 Phase 结束等用户确认再继续。每个任务粒度 ≤ 30 分钟。

## 1. Phase 1 — 项目数据与 section 骨架

- [x] 1.1 新建 `src/components/Projects/Projects.types.ts`：导出 `Project` 接口（`id` / `name` / `description` / `githubUrl`）与 `projects` 常量数组（4 个占位项目）
- [x] 1.2 新建 `src/components/Projects/ProjectSection.tsx`：`<section id="projects">` + 标题 `<h2>` + grid 容器骨架（先不渲染卡片，只用 placeholder div）
- [x] 1.3 应用响应式网格：`grid grid-cols-1 md:grid-cols-2 gap-6`，容器内层 `max-w-6xl mx-auto px-4 sm:px-6 py-20`
- [x] 1.4 配置亮 / 暗主题下的 section 背景与文字颜色（与 Hero 自然衔接）
- [x] 1.5 修改 `src/App.tsx`：在 `<Hero />` 之后渲染 `<ProjectSection />`
- [ ] 1.6 本地 `npm run dev`，从 Hero 向下滚动可见 section 标题与 grid 容器（4 个占位方块）；导航栏「项目」链接平滑滚到这里
- [ ] 1.7 **等待用户确认 Phase 1 完成**

## 2. Phase 2 — ProjectCard 组件与外链

- [x] 2.1 新建 `src/components/Projects/ProjectCard.tsx`：根元素 `<a href={project.githubUrl} target="_blank" rel="noopener noreferrer">`，接收 `project: Project` 作为 prop
- [x] 2.2 卡片内容布局：截图占位区（`aspect-video`）+ 内容区（`<h3>` 项目名、`<p>` 简介、底部 "GitHub →" 文字标识，**非 `<a>`**）
- [x] 2.3 截图占位：固定一组 4 个预设渐变色板，用 `project.id` 简单 hash（如取 `id.charCodeAt(0) % palettes.length`）取色；中央叠项目名首字母（白色大号字 + 深色蒙层）
- [x] 2.4 在 `ProjectSection.tsx` 中用 `projects.map` 替换 placeholder div 为真实 `<ProjectCard />`
- [x] 2.5 配置卡片基础视觉：圆角、边框（暗色用 slate-800/60，亮色用 slate-200/80）、内边距、阴影
- [ ] 2.6 本地验证：4 个卡片正确显示项目名、简介、占位渐变 + 首字母；点击任一卡片新标签页打开 GitHub
- [ ] 2.7 **等待用户确认 Phase 2 完成**

## 3. Phase 3 — 悬浮微特效 + reduced-motion 降级

- [x] 3.1 给卡片根 `<a>` 加 `transition-[transform,box-shadow] duration-200`
- [x] 3.2 加 hover / focus-visible 触发：`hover:-translate-y-1 hover:shadow-xl focus-visible:-translate-y-1 focus-visible:shadow-xl`
- [x] 3.3 加 focus-visible 焦点环：`focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500`
- [x] 3.4 截图占位外层加 `overflow-hidden`；占位 div 加 `transition-transform duration-300 group-hover:scale-105`，卡片根加 `group` 类
- [x] 3.5 在 `src/index.css` 加 `@media (prefers-reduced-motion: reduce)` 规则：对 `.group:hover *` 之类的 transform 设 `transform: none !important`；或者用 Tailwind 的 `motion-safe:` / `motion-reduce:` 前缀（v4 是否支持需要确认）。**实施时优先用 `motion-safe:` 前缀包住所有 transform 类**
- [ ] 3.6 本地验证：hover 卡片有上浮 + 阴影加深；键盘 Tab 到卡片有可见焦点环且同样触发上浮
- [ ] 3.7 DevTools → Rendering → Emulate `prefers-reduced-motion: reduce`，刷新后 hover 卡片不再位移（阴影变化仍保留）
- [ ] 3.8 **等待用户确认 Phase 3 完成**

## 4. Phase 4 — Hero CTA 按钮

- [x] 4.1 修改 `src/components/Hero/Hero.tsx`：在 tagline `<p>` 下方加 `<a href="#projects">查看项目</a>`，参与内层 flex 居中
- [x] 4.2 应用按钮样式：圆角（`rounded-full` 或 `rounded-lg`）、紫色填充背景、白色文字（亮 / 暗双套）、`px-6 py-2.5` 内边距
- [x] 4.3 加 hover 反馈：背景色加深（如 `hover:bg-violet-700`）；不做位移动效
- [x] 4.4 加 focus-visible 焦点环：与卡片同色系（violet-500）
- [ ] 4.5 本地验证：CTA 显示在 tagline 下方，整个 Hero 文本块视觉仍居中；点击 CTA 平滑滚动到 #projects；键盘 Tab 经 nav 链接 → Hero CTA → 卡片，焦点环全程可见
- [ ] 4.6 **等待用户确认 Phase 4 完成**

## 5. Phase 5 — 收尾与验证

- [x] 5.1 `npm run build`：验证打包通过，包体未明显膨胀
- [ ] 5.2 在 320px、768px、1280px 三个断点目测：网格列数正确、卡片不溢出、CTA 按钮不换行
- [ ] 5.3 用 Chrome DevTools Contrast 工具点卡片标题、简介、CTA 按钮文字（明 / 暗 4 组合）
- [ ] 5.4 检查嵌套 `<a>`：DevTools 在卡片根 `<a>` 内 querySelector('a') 应该是 null
- [ ] 5.5 **等待用户确认全部完成**
