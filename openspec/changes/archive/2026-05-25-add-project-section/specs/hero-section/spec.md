## ADDED Requirements

### Requirement: CTA 按钮

Hero Section MUST 在 tagline 文本下方渲染一个 CTA 按钮（视觉上是按钮，DOM 上为 `<a>` 元素），文本为「查看项目」，`href="#projects"`。按钮 MUST 参与现有 flex 居中布局，不破坏姓名 / 职业 / tagline 的视觉居中。

按钮 MUST 在亮 / 暗主题下都具备清晰对比度与可见 focus-visible 焦点环，悬浮时给出微视觉反馈（颜色或阴影变化即可，不要求位移动效）。

#### Scenario: 按钮锚点跳转

- **GIVEN** 用户在 Hero Section 看到 CTA
- **WHEN** 点击「查看项目」按钮
- **THEN** 浏览器执行 `#projects` 锚点跳转
- **AND** 页面平滑滚动到 project section

#### Scenario: 锚点目标不存在（边界）

- **GIVEN** 由于代码错误或部署问题，`#projects` 在 DOM 中不存在
- **WHEN** 用户点击 CTA
- **THEN** 浏览器执行默认行为（不滚动）
- **AND** 不抛 JS 错误（不绑定 JS handler，纯锚点）

#### Scenario: 键盘可访问

- **GIVEN** 用户使用 Tab 键
- **WHEN** 焦点落在 CTA 上
- **THEN** 焦点环 MUST 可见（明 / 暗双套）
- **AND** Enter / Space 触发默认锚点跳转
