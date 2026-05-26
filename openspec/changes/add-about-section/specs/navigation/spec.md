## ADDED Requirements

### Requirement: 「关于」导航链接

导航容器右侧链接区 MUST 包含一个指向 `#about` 的链接，文本「关于」，位置在「首页」之后、「项目」之前。该链接 MUST 沿用现有 nav 链接的全部样式（间距、字号、hover、focus-visible 行为）。

#### Scenario: 链接顺序

- **GIVEN** 用户加载首页
- **WHEN** 检查导航栏右侧链接区
- **THEN** 链接依次为「首页 → `#home`」「关于 → `#about`」「项目 → `#projects`」「联系我 → `#contact`」

#### Scenario: 点击跳转

- **GIVEN** 用户点击「关于」链接
- **WHEN** 浏览器执行锚点跳转
- **THEN** 页面平滑滚动到 `#about`
- **AND** 滚动落位不被固定导航栏遮挡

#### Scenario: 极窄视口（边界）

- **GIVEN** 视口宽度为 320px
- **WHEN** 导航栏渲染
- **THEN** 4 个链接 + 品牌区 MUST 仍在同一行内
- **AND** 不发生水平滚动
- **AND** 文字不换行
