## Context

Hero、Project、Navigation、Footer、SEO 基建已完成。当前页面结构：Nav → Hero → Project → Footer。访客只看见名字 + 4 个项目卡，缺少对"人"的描述与品牌的情感落点。本次 About 是品牌站的灵魂区，放在 Hero 与 Project 之间。

约束：
- React + Vite + TS + Tailwind v4
- 无新增依赖
- 移动端与桌面端布局需双向兼容（图文左右 vs 上下）
- 沿用既有的明 / 暗主题、frosted-glass nav、scroll-padding-top 等基建

需要先决策再编码：
- 4 个 nav 链接在 320px 是否还塞得下（之前 3 个时已经偏紧）
- 人像占位风格：是否复用 ProjectCard 的渐变色板 / 蒙层方案
- 品牌徽章视觉密度：徽章太显眼会抢戏，太弱又看不见
- 真实头像未来如何无缝替换

## Goals / Non-Goals

**Goals:**
- 一个稳定、响应式、a11y 友好的关于我区
- 视觉与 Hero / Project 自然衔接（同色系、同间距节奏）
- 真实头像接口预留，未来零代码替换
- 4 个导航链接在 320px 仍能横排（不引汉堡）
- 「赋范空间」品牌徽章不喧宾夺主

**Non-Goals:**
- 不做联系表单
- 不做技能 / 时间线 / 教育经历等扩展板块
- 不做头像上传 UI
- 不做品牌徽章的链接 / 跳转
- 不引第三方组件库

## Decisions

### D1：页面顺序 Hero → About → Project

**选择：** App.tsx 中 `<main>` 内顺序变更为 `<Hero /> <AboutSection /> <ProjectSection />`。
**理由：** "先认识人，再看作品" 是品牌站的标准动线。
**取舍：** 项目区出现在第三屏，访客需要多滚一屏才能看到作品；本次设计认为人格化优先于作品曝光。

### D2：4 个 nav 链接横排，不引汉堡

**选择：** 沿用 `gap-3 sm:gap-8 text-sm sm:text-base` 现有策略，新增「关于」插在「首页」与「项目」之间。
**验证：** 320px 视口 + brand "CZJ"（3 字符）+ 4 个中文短链接（2-3 字）+ gap-3 + px-4。
- 估算：brand 3 字 ~36px + 4 link * 4 字 ~24px each = 96px + 3 * gap-3(12px) = 36px。总宽度约 36 + 96 + 36 = 168px + padding 32px = 200px，远小于 320px。
- 结论：仍能装得下。
**备选：** 引汉堡菜单。**否决：** 用户在 `add-navigation` proposal 中明确排除"折叠菜单"，且当前实际尺寸有余量。

### D3：人像占位用 Avatar 组件，复用 ProjectCard 风格

**选择：** 新增 `src/components/About/Avatar.tsx`：
- 接收 props `{ initial: string; image?: string }`
- 默认渲染 CSS 渐变方块 + 中央大号首字母 + 黑色 20% 蒙层（与 ProjectCard 占位一致）
- 若 `image` 有值，渲染 `<img loading="lazy" alt="" aria-hidden="true">` 替代渐变
- 形状：圆角 `rounded-2xl` 或 `rounded-full`（圆形更品牌站）；本次取 **`rounded-2xl` 圆角矩形**，与 ProjectCard 一致更协调
- 比例：`aspect-square`，最大 `max-w-[280px]`
**理由：** 复用既有视觉语言；未来真图替换零成本；保持 spec 中提到的"未来扩展"路径。
**备选：** 圆形头像 `rounded-full`。**未选：** 个人站圆形偏个人化，本品牌站走"现代简约"，圆角矩形更克制。

### D4：双栏 + 移动堆叠用 Flexbox

**选择：** 容器 `flex flex-col md:flex-row items-center gap-8 md:gap-12`。Avatar 在前（DOM 顺序），简介在后。`md:flex-row` 时左右排列；移动时纵向。
**理由：** Flexbox 比 Grid 更适合此种 2 元素的双向布局。
**备选：** CSS Grid `md:grid-cols-[280px_1fr]`。**未选：** 元素数量少，Flexbox 更直观。

### D5：3 段简介内容外置

**选择：**
```ts
// About.types.ts
export interface AboutContent {
  heading: string;          // "关于我"
  initial: string;          // 用作 Avatar 占位首字母
  paragraphs: [string, string, string];  // 强类型 3 元组
  brandText: string;        // "赋范空间"
}
```
**理由：** 强类型 3 元组确保编译期不会被改成 4 段或 2 段；与现有 `Hero.types.ts` / `Projects.types.ts` 命名一致。
**注意：** paragraphs 用占位文本，用户后续单点替换。

### D6：「赋范空间」品牌徽章视觉

**选择：**
- 容器底部 `mt-12` 与简介拉开
- 徽章是 `<span>`（不是链接），`inline-flex` 居中
- 样式：`rounded-full border border-violet-200 bg-violet-50/50 px-4 py-1.5 text-xs uppercase tracking-widest text-violet-700`
- 暗色：`dark:border-violet-800/40 dark:bg-violet-950/40 dark:text-violet-300`
- 文字 `uppercase tracking-widest` 给品牌名一种"印章感"
**理由：** 紫色与站点品牌色一致；小字号 + 大字距让徽章存在但不喧宾。
**取舍：** 不做点击交互（spec 已禁止）。

### D7：section 容器与节奏

**选择：**
- `<section id="about">` + `bg-white dark:bg-slate-950` 与 Project section 的 `bg-slate-50 dark:bg-[#0a0814]` 交替（白 → 浅灰 → 白这种轻反差让边界明显）
- 内层 `max-w-6xl mx-auto px-4 sm:px-6 py-20`（与 Project section 节奏一致）
- 标题 `<h2 className="mb-12 text-3xl font-semibold tracking-tight sm:text-4xl">关于我</h2>`
**理由：** 视觉节奏一致，访客滚动时感觉是同一栋"站点建筑"的不同房间。

### D8：目录与文件结构

```
src/
  components/
    About/
      AboutSection.tsx     ← <section id="about"> 容器 + 标题 + 双栏 + 徽章
      Avatar.tsx           ← 人像占位组件（支持未来 image prop）
      About.types.ts       ← AboutContent 类型 + aboutContent 常量
  components/Navigation/Navigation.types.ts  ← 修改 navLinks 插入「关于」
  App.tsx                  ← 调整 main 内顺序
```

## Risks / Trade-offs

- **[风险] 320px 横排 4 链接可能字距太挤** → 缓解：gap-3 + text-sm，必要时降到 gap-2；实测验证
- **[风险] 占位人像与 ProjectCard 同色板可能撞色** → 缓解：Avatar 用一个固定的紫色渐变（不参与 ProjectCard 色板轮换），既统一又区隔
- **[风险] 真实头像未来替换时若图片宽高比不是 1:1 会变形** → 缓解：Avatar 内层用 `aspect-square` + `object-cover`，对任意比例图都能裁切到正方形
- **[取舍] 不做圆形头像** → 牺牲一点个人化温度，换品牌一致性
- **[取舍] 品牌徽章不链接** → 没有跳转目标，spec out-of-scope，简单

## Migration Plan

1. 新增 `src/components/About/` 三个文件
2. 修改 `Navigation.types.ts` 的 navLinks
3. 调整 `App.tsx` 的 main 内顺序
4. `npm run build` 验证
5. 实机访问 `#about` 锚点滚动正常

回滚：`git revert`。无持久化状态。

## Open Questions

- **Q1：** 用户姓名首字母用 "C"（CZJ 简写第一字符）还是其他？
  → 默认 "C"，与 ProjectCard 占位风格协调
- **Q2：** 3 段简介的具体文案？
  → 默认通用占位（自我定位 + 技术兴趣 + 个人理念三段式），用户后续替换
- **Q3：** Avatar 圆角矩形 vs 圆形？
  → 已决：圆角矩形 `rounded-2xl`，与 Project 卡片视觉一致
