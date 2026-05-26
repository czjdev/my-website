> 规则：用户指定自动跑完，不在 Phase 末停下等待确认。

## 1. Phase 1 — About 内容与组件

- [x] 1.1 新建 `src/components/About/About.types.ts`：`AboutContent` 类型 + `aboutContent` 常量（initial / 3 段简介 / brandText）
- [x] 1.2 新建 `src/components/About/Avatar.tsx`：接收 `{ initial, image? }`；无 image 时渲染渐变 + 首字母占位（aria-hidden）；有 image 时渲染 `<img loading="lazy" alt="" aria-hidden>`
- [x] 1.3 新建 `src/components/About/AboutSection.tsx`：`<section id="about">` + `<h2>` 标题 + flex 双栏布局 + 品牌徽章
- [x] 1.4 应用响应式：`flex-col md:flex-row` + `items-center` + `gap-8 md:gap-12`
- [x] 1.5 应用主题：section 背景 `bg-white dark:bg-slate-950`，文本对比度

## 2. Phase 2 — 导航链接更新

- [x] 2.1 修改 `src/components/Navigation/Navigation.types.ts`：navLinks 在「首页」与「项目」之间插入 `{ label: '关于', href: '#about' }`

## 3. Phase 3 — 集成

- [x] 3.1 修改 `src/App.tsx`：`<main>` 内顺序调整为 `<Hero /> <AboutSection /> <ProjectSection />`

## 4. Phase 4 — 构建与验证

- [x] 4.1 `npm run build` 验证打包通过
- [x] 4.2 三维验证（完整性 / 正确性 / 一致性）
