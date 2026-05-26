# site-footer Specification

## Purpose
TBD - created by archiving change add-seo. Update Purpose after archive.
## Requirements
### Requirement: 页脚容器与语义

系统 MUST 在主内容之后渲染一个 `<footer>` 元素，包含版权文本与至少一个外链（GitHub）。`<footer>` MUST 是 `<main>` 的兄弟节点，不嵌套在任何 `<section>` 内。

#### Scenario: footer 语义

- **GIVEN** 用户加载页面
- **WHEN** 检查 DOM 结构
- **THEN** 存在唯一 `<footer>` 元素
- **AND** 在 `<main>` 之后
- **AND** 内容包含当前年份版权信息与一个外链 `<a>`

#### Scenario: 外链安全（边界）

- **GIVEN** footer 内的外链 `<a target="_blank">`
- **WHEN** 检查属性
- **THEN** 必须带 `rel="noopener noreferrer"`
- **AND** 不出现嵌套 `<a>`

---

### Requirement: 主题与对比度

`<footer>` MUST 支持明 / 暗主题。版权文字与背景的对比度 MUST 满足 WCAG AA（≥ 4.5:1）。

#### Scenario: 暗色主题对比度

- **GIVEN** 用户主题为 dark
- **WHEN** 渲染 footer
- **THEN** 版权文本前景为浅灰系（slate-400 或更亮）
- **AND** 背景与文字对比度 ≥ 4.5:1

