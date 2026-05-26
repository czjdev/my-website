## Why

个人品牌站当前用户路径是：Hero → 项目。访客看到名字与作品，但不知道"我是谁、为什么做这些"。品牌站缺少一个直接、人格化的「关于我」区域。本次补上 About section，并把它放在 Hero 与 Project 之间（"先认识人，再看作品"），同时在导航栏增加「关于」入口。"赋范空间" 品牌标签同时落地，作为站点的品牌签名。

## What Changes

- 新增 `about-section`：左侧个人照片（占位）+ 右侧 3 段个人简介 + 下方「赋范空间」品牌徽章
- 移动端：照片在上、简介在中、品牌徽章在下，纵向堆叠
- 桌面端：照片 + 简介左右 2 列，品牌徽章在容器底部居中
- 页面顺序调整：Hero → **About** → Project（导航锚点 `#about`）
- 修改 `navigation`：导航链接改为 首页 / **关于** / 项目 / 联系我，「关于」插在「项目」前
- 个人照片用占位（CSS 渐变 + 名字首字母），保留 `public/avatar.jpg` 接口位，用户后续放真图无需改代码

### Out of Scope（严禁开发）

- 不做联系我表单
- 不做技能 / 教育经历 / 时间线等扩展板块（仅 3 段简介）
- 不做真实头像上传 / 裁剪
- 不修改 Hero / Project / Theme / Footer 等已存在能力的行为
- 不引入第三方组件库

## Capabilities

### New Capabilities

- `about-section`：关于我区域，含人像占位、3 段简介文本、品牌徽章

### Modified Capabilities

- `navigation`：导航链接列表增加「关于 → `#about`」，插在「项目」前；属于纯增量需求（不修改既有链接行为），delta 以 `ADDED Requirements` 形式追加

## Impact

- **代码**：
  - 新增 `src/components/About/AboutSection.tsx`（容器 + 左右双栏 + 品牌徽章）
  - 新增 `src/components/About/About.types.ts`（`AboutContent` 类型 + `aboutContent` 常量：name 首字母 / 3 段简介 / brand text）
  - 新增 `src/components/About/Avatar.tsx`（人像占位组件，渐变 + 首字母；保留 `image?` props 用于未来真图）
  - 修改 `src/components/Navigation/Navigation.types.ts`：在 navLinks 中插入「关于」
  - 修改 `src/App.tsx`：`<Hero />` 之后渲染 `<AboutSection />`，再渲染 `<ProjectSection />`
- **依赖**：无新增
- **性能**：
  - 占位人像零网络请求
  - About section 在二屏内出现，纳入同一 chunk，不影响首屏 LCP
- **可访问性**：
  - section 带 `<h2>` 标题
  - 人像占位 `aria-hidden="true"`（仅装饰，不传递信息）
- **现有功能**：
  - 导航栏「关于」链接落地后可平滑滚动到 About 区
  - 「项目」链接顺序后移一位
  - 不破坏锚点 `#home` / `#projects` 既有行为
