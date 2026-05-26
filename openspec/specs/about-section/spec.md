# about-section Specification

## Purpose
TBD - created by archiving change add-about-section. Update Purpose after archive.
## Requirements
### Requirement: section 容器与锚点

系统 MUST 在 Hero Section 与 Project Section 之间渲染一个 `<section>` 容器，带 `id="about"` 属性，作为导航「关于」链接的锚点目标。section 内 MUST 有一个 `<h2>` 标题，描述本区域为「关于我」或同义短语。section 容器 MUST 在亮 / 暗主题下都有清晰可读的对比度。

#### Scenario: 锚点跳转命中

- **GIVEN** 用户从导航栏点击「关于」
- **WHEN** 浏览器执行锚点跳转
- **THEN** 页面滚动到该 `<section>` 顶部
- **AND** 滚动落位受 `scroll-padding-top` 影响，不被固定导航栏遮挡

#### Scenario: 区域标题语义

- **GIVEN** About section 渲染完成
- **WHEN** 屏幕阅读器或抓取工具解析
- **THEN** 区域内有 `<h2>` 标题，文本包含「关于」二字

---

### Requirement: 人像 / 简介双栏布局

桌面端（≥ 768px）MUST 使用左右两栏布局：左侧人像占位，右侧 3 段简介文本。两栏 MUST 在垂直方向居中对齐。
移动端（< 768px）MUST 改为单栏纵向：人像在上、简介在下。

人像 MUST 是装饰性视觉元素：
- 由 `<div>` 实现，背景为 CSS 渐变，叠加项目品牌名 / 用户姓名的首字母作为视觉锚点
- 元素带 `aria-hidden="true"`
- 比例固定为正方形（`aspect-square`），最大宽度受限不超过 280px

简介区 MUST 包含 3 段 `<p>` 文本，长度合理（每段 2–4 句），可读性满足正文要求。

#### Scenario: 桌面双栏

- **GIVEN** 视口宽度 ≥ 768px
- **WHEN** About section 渲染
- **THEN** 人像与简介呈左右两栏
- **AND** 两栏垂直居中对齐

#### Scenario: 移动单栏（边界）

- **GIVEN** 视口宽度 = 320px
- **WHEN** About section 渲染
- **THEN** 人像位于顶部、简介位于其下
- **AND** 人像不溢出容器宽度
- **AND** 不出现水平滚动条

#### Scenario: 真实照片接口（边界，未来扩展）

- **GIVEN** 未来用户提供真实头像 `public/avatar.jpg`
- **WHEN** 替换 Avatar 组件的实现（传入 `image` prop）
- **THEN** 该组件 SHALL 渲染 `<img loading="lazy">` 替代占位渐变
- **AND** 不破坏 layout / 比例 / aria 属性

---

### Requirement: 简介内容外置为常量

系统 MUST 把 About section 的全部文本（标题、3 段简介、品牌徽章文字）外置为 TypeScript 常量 `aboutContent`。每段简介 MUST 为非空字符串。

#### Scenario: 内容完整

- **GIVEN** `aboutContent` 加载
- **WHEN** 检查字段
- **THEN** `paragraphs` 数组长度 = 3
- **AND** 每个元素是非空字符串
- **AND** `brandText` 是非空字符串

---

### Requirement: 「赋范空间」品牌徽章

About section 容器底部 MUST 渲染一个品牌徽章，文字「赋范空间」，视觉风格为水平居中、圆角 pill / 边框。徽章 MUST 在明 / 暗主题下都有清晰对比度，不抢主视觉。

#### Scenario: 徽章存在与定位

- **GIVEN** About section 渲染完成
- **WHEN** 检查 DOM
- **THEN** 在简介区下方有一个明确的徽章元素，含文字「赋范空间」
- **AND** 徽章水平居中

#### Scenario: 徽章语义（边界）

- **GIVEN** 屏幕阅读器扫描
- **WHEN** 解析到徽章
- **THEN** 朗读出「赋范空间」文字
- **AND** 不被错误识别为可点击交互元素（除非确实为链接，本次实现不带链接）

