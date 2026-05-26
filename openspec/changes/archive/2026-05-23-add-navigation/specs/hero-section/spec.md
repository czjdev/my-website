## ADDED Requirements

### Requirement: 锚点目标

Hero Section 的根 `<section>` 元素 MUST 带 `id="home"` 属性，作为站内导航「首页」链接的锚点目标。该属性不改变任何渲染或视觉行为，仅作为锚点跳转的落点。

#### Scenario: 锚点可被定位

- **GIVEN** 页面已渲染完成
- **WHEN** 浏览器执行 `document.getElementById('home')`
- **THEN** 返回 Hero 的根 `<section>` 元素

#### Scenario: 锚点链接跳转命中（边界）

- **GIVEN** 用户处于页面任意滚动位置，点击 `<a href="#home">`
- **WHEN** 浏览器执行锚点跳转
- **THEN** 页面滚动到 Hero section 顶部
- **AND** 滚动落位受 `scroll-padding-top` 影响，不被固定导航栏遮挡
