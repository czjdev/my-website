> 规则：按 Phase 分组，每个 Phase 结束后等待用户确认再继续。每个任务粒度 ≤ 30 分钟。

## 1. Phase 1 — 项目基础设施核查（Tailwind v4 + 选项 B：清空 index.css）

- [x] 1.1 重写 `src/index.css`：仅保留 `@import "tailwindcss"`，加入 `@custom-variant dark (&:where(.dark, .dark *));` 启用 class-based 暗色；删除现有模板的 CSS 变量、`#root` 居中盒、h1/h2/code 全局样式
- [x] 1.2 在 `src/index.css` 中加入最小化 reset：`body { margin: 0 }`、`html, body { height: 100% }`（svh/dvh 由组件层使用 Tailwind `min-h-[100svh]` 处理）
- [x] 1.3 本地 `npm run dev` 启动，验证无报错；页面会因为删了模板样式变成"光秃秃"的状态（这是预期的）
- [ ] 1.4 **等待用户确认 Phase 1 完成**

## 2. Phase 2 — theme-mode 能力

- [x] 2.1 新建 `src/theme/constants.ts`：导出 `STORAGE_KEY = 'theme'`、两套色板（粒子色、渐变色、文本色）
- [x] 2.2 新建 `src/theme/ThemeProvider.tsx`：Context 类型 `{ mode, resolved, setMode }`，三态 `'system' | 'light' | 'dark'`
- [x] 2.3 在 `ThemeProvider` 中实现初始化逻辑：读 `localStorage`（带 try/catch 与非法值回退），失败回退 `'system'`
- [x] 2.4 在 `ThemeProvider` 中实现 `resolved` 派生：当 `mode === 'system'` 时读 `matchMedia('(prefers-color-scheme: dark)')`
- [x] 2.5 在 `ThemeProvider` 中监听 `matchMedia` 的 `change` 事件，仅 `mode === 'system'` 时响应
- [x] 2.6 在 `ThemeProvider` 中实现"应用到 DOM"：根据 `resolved` 在 `<html>` 上添加/移除 `dark` class
- [x] 2.7 在 `setMode` 中将新值写入 `localStorage`（try/catch 防隐私模式异常）
- [x] 2.8 新建 `src/theme/useTheme.ts`：导出 `useTheme()` hook，未在 Provider 内使用时抛错
- [x] 2.9 修改 `index.html`：在 `<head>` 内注入同步内联 FOUC 防闪脚本，try/catch 兜底失败回退亮色
- [x] 2.10 临时在 `App.tsx` 中加一个调试按钮调用 `setMode`，手动验证三态切换、刷新持久化、系统切换响应
- [ ] 2.11 **等待用户确认 Phase 2 完成**

## 3. Phase 3 — Hero 静态布局与文本

- [x] 3.1 新建 `src/components/Hero/Hero.types.ts`：定义文本内容常量类型（name/title/tagline）
- [x] 3.2 新建 `src/components/Hero/Hero.tsx` 骨架：`<section>` 容器，使用 `min-h-[100svh]` 与 flex 居中
- [x] 3.3 在 Hero 中渲染三块文本：`<h1>` 姓名、`<p>` 职业、`<p>` 一句话介绍（先用占位文本）
- [x] 3.4 应用 Tailwind 主题样式：亮 / 暗下的文本前景色，验证 WCAG AA 对比度
- [x] 3.5 添加 CSS 渐变底色（用 Tailwind `bg-gradient-*` 或 inline style），分别配置亮 / 暗两套
- [ ] 3.6 在桌面与移动视口（DevTools 切到 iPhone SE 320px）验证布局不溢出、不被地址栏裁切
- [ ] 3.7 **等待用户确认 Phase 3 完成**

## 4. Phase 4 — Canvas 粒子背景

- [x] 4.1 新建 `src/components/Hero/ParticleBackground.tsx` 骨架：`<canvas>` 元素 + `aria-hidden="true"` + `role="presentation"`
- [x] 4.2 实现 canvas 初始化：根据视口宽高与 `devicePixelRatio` 设置物理像素尺寸，CSS 尺寸 100%
- [x] 4.3 实现粒子数据结构（位置、速度、半径、透明度）与初始化（按视口宽度分级：< 768px 用 20 个，否则 60 个）
- [x] 4.4 实现 RAF 渲染循环：每帧清空 + 漂浮位移 + 绘制圆点；超出边界从对侧回环
- [x] 4.5 通过 `useTheme()` 读取 `resolved`，绘制时从色板取对应粒子色
- [x] 4.6 监听 `window.resize`：debounce 后重置 canvas 尺寸 + 重新分布粒子
- [x] 4.7 监听 `document.visibilitychange`：hidden 时 `cancelAnimationFrame`，可见时重启
- [x] 4.8 实现 `prefers-reduced-motion: reduce` 检测：匹配时不启动 RAF，组件返回 `null`
- [x] 4.9 将 `ParticleBackground` 以绝对定位铺满放在 Hero 容器内，z-index 在渐变层之上、文本层之下
- [x] 4.10 在主题切换时给粒子颜色做 ~300ms lerp 过渡（若实现复杂，降级为 canvas CSS opacity 过渡兜底）
- [ ] 4.11 **等待用户确认 Phase 4 完成**

## 5. Phase 5 — 集成与清理

- [x] 5.1 修改 `src/App.tsx`：删除 Vite 模板内容，仅渲染 `<ThemeProvider><Hero /></ThemeProvider>`
- [x] 5.2 移除不再使用的资源：`src/App.css`、`src/assets/react.svg` 等模板遗留资产（核查未被引用后再删）
- [x] 5.3 移除 Phase 2 阶段的临时调试切换按钮
- [ ] 5.4 桌面 Chrome / Safari 实机测试：刷新无 FOUC、首屏 < 2s（Lighthouse 验证）
- [ ] 5.5 移动端 iOS Safari 实机测试：地址栏收起 / 展开布局正常
- [ ] 5.6 系统切换"减少动效"后实测：粒子不渲染、仅渐变背景
- [ ] 5.7 系统切换浅 / 深主题后实测：粒子与文本配色随之变化
- [ ] 5.8 **等待用户确认全部完成**
