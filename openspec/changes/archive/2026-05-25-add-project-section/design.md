## Context

个人品牌站已完成 Hero、theme-mode、navigation 三大基建。导航栏「项目」链接早已指向 `#projects`，但目标 section 一直不存在 —— 本次补齐这块。同时顺势把 `add-hero-section` 时被刻意推后的 CTA 按钮加上，让"Hero → 项目"动线第一次贯通。

约束：
- React + Vite + TypeScript + Tailwind v4，无新增依赖
- 性能预算：首屏 < 2s（项目 section 在 Hero 下方，会出现在二屏内，但仍属同一 chunk）
- 设计基调：现代简约、科技粒子感、亮 / 暗双套主题
- 图片：项目要求"所有图片使用 lazy loading"——但本次用占位渐变，不引图

需要先决策再编码的复杂点：
- 占位截图怎么做（不希望发网络请求 / 引入 placeholder 服务）
- 卡片 hover 微特效具体参数（位移、阴影、过渡时长）
- "整卡可点击"的 a11y 与嵌套 `<a>` 冲突
- CTA 按钮在 Hero 内的视觉位置 / 配色

## Goals / Non-Goals

**Goals:**
- 一个稳定、响应式、a11y-friendly 的项目卡片网格
- 占位截图无网络请求，外观仍有"科技感"
- 卡片整体可点击 + 键盘可达
- Hero CTA 按钮简洁、与品牌风格一致
- 尊重 reduced-motion

**Non-Goals:**
- 不做卡片入场动画 / 滚动触发动画
- 不做项目数据 CMS / Markdown 解析
- 不做项目详情页 / 路由
- 不做 tag 筛选 / 搜索
- 不做真实截图上传（本次留接口字段，后续替换）

## Decisions

### D1：占位截图用 CSS 渐变 + 项目缩写文字

**选择：** 截图占位是一个 `aspect-video` 的 div，背景为按 `project.id` hash 生成的渐变色（或从一套预设渐变中循环取），中间叠一个大号项目名首字母 / 缩写。
**理由：**
- 零网络请求，零依赖
- 视觉上"科技感"，与 Hero 渐变风格一致
- 未来替换真实图时只需把 `<div>` 换 `<img loading="lazy">`，其他不变
**备选：** placeholder.com / picsum.photos。**否决：** 引外部请求，破坏首屏预算，受第三方可用性影响。

### D2：卡片整体可点击，根 `<a>` 包裹

**选择：** 卡片根元素是 `<a href={githubUrl} target="_blank" rel="noopener noreferrer">`，整张卡可点击；内部 GitHub 标识只是视觉装饰文字 "GitHub →"，**不是二级 `<a>`**。
**理由：**
- 整卡可点击是品牌站项目卡的常见交互
- 避免嵌套 `<a>`（无效 HTML，部分浏览器表现异常）
- 焦点管理简单：一卡 = 一个 tabstop
**取舍：** 失去了"分别点击卡片不同位置触发不同动作"的能力（如点击 GitHub 标识打开链接、点击截图打开详情页）。本次 out-of-scope 不需要这个能力。

### D3：hover 微特效用 CSS transform + box-shadow

**选择：**
- 卡片：`transition: transform, box-shadow 200ms` + hover/focus-visible 时 `translateY(-4px)` + `shadow-xl`
- 截图占位区：内嵌一个 `transition: transform 250ms` 的 `<div>`，hover 时 `scale(1.03)`，并加 `overflow-hidden` 在卡上
- reduced-motion：`@media (prefers-reduced-motion: reduce)` 移除 transform，保留阴影变化
**理由：**
- GPU 友好（transform + opacity 不触发 layout）
- 200–250ms 是公认"微特效"时长
- focus-visible 等价 hover 触发，键盘用户也有反馈
**备选：** Framer Motion / motion-one。**否决：** 引依赖换不了什么，且 reduced-motion 处理变复杂。

### D4：响应式网格 `grid-cols-1 md:grid-cols-2`

**选择：** Tailwind `grid grid-cols-1 md:grid-cols-2 gap-6`，超过 4 项时纵向延伸。
**理由：**
- spec 要求至少 4 项 / 桌面 ≥ 2 列 / 移动 1 列
- 不上 3 列：卡片太挤、截图比例容易乱、移动到平板时窄
- 后续如果项目特别多可考虑 `lg:grid-cols-3`，留扩展空间

### D5：项目数据模型与文件位置

**选择：**
```ts
// src/components/Projects/Projects.types.ts
export interface Project {
  id: string;          // 稳定 key，也用作占位渐变的 hash 输入
  name: string;
  description: string;
  githubUrl: string;
}

export const projects: Project[] = [/* 4 个占位项目 */];
```
**理由：**
- 跟 `Navigation.types.ts` / `Hero.types.ts` 命名一致（项目内既有约定）
- 类型 + 数据同文件，简单维护
**注意：** 暂不加 `screenshot` 字段；未来加真实图时再扩展类型与组件 props。

### D6：Hero CTA 按钮放在 tagline 下方

**选择：**
- 位置：tagline 之后，仍在 Hero 内层 flex 中，参与垂直居中
- 视觉：圆角按钮（DOM 仍是 `<a>`），紫色填充（与品牌色一致），暗色模式对应深紫
- hover：背景色变深 + subtle ring；不做位移动效（避免与下方卡片 hover 风格混淆）
- 文字："查看项目"
- 锚点：`href="#projects"`
**理由：** Hero 文本块加一个按钮，视觉重心仍居中。不与卡片悬浮特效抢风头。

### D7：目录与文件结构

```
src/
  components/
    Projects/
      ProjectSection.tsx     ← <section id="projects"> 容器 + 标题 + grid
      ProjectCard.tsx        ← 单卡片（含 a 链接、占位截图、hover 特效样式）
      Projects.types.ts      ← Project 类型 + projects 常量
  components/Hero/Hero.tsx   ← 在 tagline 下加 CTA <a>
  App.tsx                    ← 在 <Hero /> 之后渲染 <ProjectSection />
```

## Risks / Trade-offs

- **[风险] 占位渐变 + 首字母在亮色模式下对比度不够** → 缓解：在占位渐变上覆一个轻微深色蒙层，首字母用纯白；暗色模式直接用深色基调
- **[风险] reduced-motion 下卡片没视觉反馈用户觉得"点了没动"** → 缓解：保留阴影 / 边框颜色变化（非位移），仍有 hover 反馈
- **[风险] 整卡 `<a>` 内若误嵌按钮 / 链接（如未来加"分享"图标）会破坏语义** → 缓解：在 spec 中固化"卡内禁止二级 `<a>`"，本次代码 lint 不到，靠 review 把关
- **[取舍] 用占位渐变而非真实截图** → 牺牲视觉真实感，换零网络请求 + 零图片维护成本；用户体验真实项目时再批量上传
- **[取舍] 不做卡片入场动画** → 简化滚动体验，避免与未来"active section 高亮"功能冲突

## Migration Plan

无后端 / 无数据迁移。前端：
1. 新增 `src/components/Projects/` 三个文件
2. 修改 `src/components/Hero/Hero.tsx`：tagline 下方加 CTA `<a>`
3. 修改 `src/App.tsx`：`<Hero />` 之后插入 `<ProjectSection />`
4. 本地验证后合并

回滚：`git revert` 即可。

## Open Questions

- **Q1：** 4 个占位项目的名字 / 简介你来给一份草稿，还是直接用通用占位（"Project Alpha / Beta / Gamma / Delta" + 一句 Lorem-like 中文）？
  → 默认用通用占位，未来你提供真实数据再单点替换。
- **Q2：** GitHub 链接占位指向哪？
  → 默认指向 `https://github.com/`（GitHub 首页），不会 404 也不会指错真实 repo。
- **Q3：** 卡片 hover 上浮幅度 `-4px` 是否过小 / 过大？
  → 凭经验值；实现后实测调整到 -2 ~ -6 之间。
