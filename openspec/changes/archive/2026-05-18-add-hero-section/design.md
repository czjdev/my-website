## Context

个人品牌站当前 `src/App.tsx` 仍是 Vite 模板首屏，需要替换为承载"品牌定调 + 自我介绍"的 Hero Section。

约束：
- 技术栈：React + Vite + TypeScript + Tailwind
- 部署：GitHub Pages，base `/my-website/`，仅有静态资源，无服务端
- 首屏性能预算：< 2s
- 设计：深色为主、支持明亮 / 暗黑切换、科技粒子感

本次涉及两个新能力（`hero-section`、`theme-mode`），存在以下需要"先决策再编码"的复杂点：
- 全屏高度在移动端有 `100vh` 坑
- Canvas 粒子的性能 / 可访问性 / 主题感知
- 主题切换的 FOUC 闪白
- 主题三态模型与 `localStorage` 持久化

## Goals / Non-Goals

**Goals:**
- 一个稳定、可访问、首次绘制不闪烁的 Hero Section
- 一个可被后续其他组件复用的 `theme-mode` 能力
- 不引入第三方动效 / 粒子库，控制首屏体积
- 主题切换、视口尺寸变化、后台切换、减少动效偏好等边界场景全部覆盖

**Non-Goals:**
- 不做导航栏 / 主题切换按钮的视觉与布局（仅暴露切换 API，按钮位置由后续 change 决定）
- 不做文本入场动画、scroll 提示、CTA 按钮跳转
- 不做粒子的物理仿真（连线、引力、鼠标交互等），仅做轻量的"漂浮 + 慢速漂移"
- 不接入任何后端

## Decisions

### D1：全屏高度用 `100svh` + 回退 `100vh`

**选择：** Hero 容器 `min-h-[100svh]`，并在 Tailwind 不支持 svh 单位时通过自定义 utility 或 CSS 变量回退到 `100vh`。
**理由：** `100vh` 在 iOS Safari 包含动态地址栏区域，导致内容被裁切。`svh`（small viewport height）始终是"最小可视高度"，永远不会让 Hero 内容超出视口。
**备选：** 用 `window.innerHeight` + JS 设 CSS 变量。**否决：** 需要监听 resize，可能首屏闪一下。
**兼容性：** Safari < 15.4、旧 Chrome 不支持 `svh`，回退到 `vh`，体验略差但不破。

### D2：粒子用自写 Canvas 2D，不引第三方库

**选择：** 自写 ~80 行的轻量粒子系统（`useRef` 拿 canvas、`requestAnimationFrame` 驱动、20–60 个粒子做漂浮 + 缓慢平移）。
**理由：**
- tsparticles 压缩后 ~50KB+，对"首屏 < 2s"的预算是显著负担
- 自写代码量小，完全可控（颜色、密度、性能降级）
- 不引依赖，避免长期维护链
**备选：** WebGL（`ogl` / `three`）。**否决：** 杀鸡用牛刀，体积更大。
**备选：** 纯 CSS（多层渐变 + `@keyframes`）。**否决：** "科技粒子感"不到位。

### D3：粒子组件订阅主题，主题切换平滑过渡

**选择：** 粒子组件从 `ThemeContext` 读 `resolved`（`'light' | 'dark'`），切换时对粒子颜色做一次性插值（约 300ms），避免颜色瞬变跳变。
**理由：** 主题切换瞬间整个粒子层颜色突变非常突兀；过渡用 lerp 实现，无需引动效库。
**备选：** 让粒子始终用半透明白色，靠 `mix-blend-mode` 适配两套背景。**否决：** 亮色模式下白粒子在亮渐变上看不见，对比度不达标。

### D4：主题三态模型 `'system' | 'light' | 'dark'`

**选择：** 维护两类状态：`mode`（用户选择，三态，写入 `localStorage`）和 `resolved`（实际生效，两态，派生）。
**理由：**
- 三态是行业惯例（VS Code、GitHub、Tailwind 文档站均如此）
- 仅两态的话，用户没法表达"跟随系统"，且系统切换时无法实时跟随
**实现：** Context + `useReducer` / `useState`，监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件以响应运行时系统偏好变化。

### D5：FOUC 防闪烁内联脚本放在 `index.html` 的 `<head>` 内

**选择：** 在 `<head>` 中放一段 `<script>`（非 `defer` / 非 `async`），同步读取 `localStorage('theme')` 与 `matchMedia`，在 React 挂载前给 `<html>` 加上 `dark` class。整段用 try/catch 包裹，失败回退亮色。
**理由：** Vite 输出 SPA，React 挂载有 JS 解析 + 执行延迟（~50–300ms），中间存在"白底闪烁"窗口。同步内联脚本是工业标准做法。
**注意：** 该脚本不能依赖任何模块导入，必须是纯字符串。

### D6：性能与可访问性降级

**选择：**
- `prefers-reduced-motion: reduce`：完全不启动粒子，只渲染 CSS 渐变
- `document.visibilityState === 'hidden'`：暂停 RAF
- `window.resize`：重设 canvas 尺寸 + DPR，重新分布粒子
- 粒子数量按视口宽度自适应（移动端 20、桌面 60），避免低端机过载
**理由：** 这些都是 Hero 类组件的常见踩坑点，提前在设计里固定，避免实现时遗漏。

### D7：目录与文件结构

```
src/
  components/
    Hero/
      Hero.tsx                ← 容器 + 文本
      ParticleBackground.tsx  ← canvas 粒子层
      Hero.types.ts           ← 文本内容的类型（个人信息硬编码常量）
  theme/
    ThemeContext.ts           ← createContext 单独成文件（React Fast Refresh 兼容）
    ThemeProvider.tsx         ← Provider + 监听 matchMedia + 应用 DOM class
    useTheme.ts               ← Hook（Provider 外使用抛错）
    constants.ts              ← localStorage key、三态枚举、两套色板
  App.tsx                     ← 仅渲染 <ThemeProvider><Hero/></ThemeProvider>
index.html                    ← 注入 FOUC 防闪脚本
```

## Risks / Trade-offs

- **[风险] 自写粒子在低端 Android 机上仍可能卡顿** → 缓解：粒子数按视口分级 + DPR 上限设为 2 + 后台暂停。
- **[风险] 内联 FOUC 脚本与 CSP 冲突** → 缓解：GH Pages 默认无 CSP，未来若加 CSP 需用 nonce 或 hash 白名单；在 design.md 中标记。
- **[风险] `100svh` 在旧 Safari 回退到 `100vh` 时仍有地址栏问题** → 缓解：内容上下用 padding 而非紧贴底部，地址栏遮挡也不影响阅读。
- **[风险] 粒子主题过渡的 lerp 实现增加复杂度** → 取舍：若实现成本过高，第一版退化为"瞬切 + 整体 canvas 200ms CSS opacity 过渡"作为兜底。
- **[取舍] 不做粒子鼠标交互** → 牺牲一点"哇感"，换更稳的性能与更小的代码量；后续可作为单独 change。
- **[取舍] App.tsx 的 Vite 模板内容被整段删除** → 不保留计数器 / docs 链接 demo；如未来需要参考可从 git 历史找回。

## Migration Plan

无后端 / 无数据迁移。前端层面：
1. 新增 `theme/` 与 `components/Hero/` 文件
2. 修改 `index.html` 注入 FOUC 脚本
3. 替换 `App.tsx`
4. （若未配置）修改 `tailwind.config` 启用 `darkMode: 'class'`
5. 本地 `npm run dev` 验证后合并

回滚策略：`git revert` 即可，无持久化状态遗留（仅 `localStorage('theme')`，对旧版本无害）。

## Open Questions

- **Q1：** 姓名、职业、一句话介绍的具体文案？  
  → 暂以占位文本实现；实现阶段再由用户提供最终文案。
- **Q2：** 是否需要支持中英双语切换？  
  → 本次范围外，先单语（中文）。
- **Q3：** Tailwind 是否已在项目中初始化？  
  → 实现阶段先核查 `tailwind.config`，若未初始化作为第一步处理。
