# theme-mode Specification

## Purpose
TBD - created by archiving change add-hero-section. Update Purpose after archive.
## Requirements
### Requirement: 主题状态模型

系统 MUST 维护一个三态的主题选择：`'system' | 'light' | 'dark'`。其中 `'system'` 表示跟随操作系统的 `prefers-color-scheme`。系统 MUST 派生出当前实际生效的主题（`'light' | 'dark'`），并通过在 `<html>` 元素上添加或移除 `class="dark"` 来反映。

#### Scenario: 初次访问，无本地存储

- **GIVEN** 用户首次访问首页，`localStorage` 中无主题配置
- **WHEN** 页面加载
- **THEN** 主题选择默认为 `'system'`
- **AND** 系统根据 `prefers-color-scheme` 派生当前主题
- **AND** `<html>` 上的 `dark` class 与派生结果一致

#### Scenario: 持久化用户选择

- **GIVEN** 用户当前主题选择为 `'system'`
- **WHEN** 用户主动切换到 `'light'` 或 `'dark'`
- **THEN** 选择 MUST 写入 `localStorage`
- **AND** 下次访问页面时，主题选择 MUST 从 `localStorage` 恢复

#### Scenario: 系统偏好运行时变化（边界）

- **GIVEN** 用户当前主题选择为 `'system'`，操作系统为暗色
- **WHEN** 用户在不刷新页面的情况下将操作系统切换为亮色
- **THEN** 系统 MUST 监听 `matchMedia('(prefers-color-scheme: dark)')` 的变化事件
- **AND** `<html>` 上的 `dark` class MUST 实时同步移除

#### Scenario: 损坏的 localStorage 值（边界）

- **GIVEN** `localStorage` 中存储的主题值为非法字符串（例如被外部脚本写坏）
- **WHEN** 页面加载读取该值
- **THEN** 系统 MUST 回退为 `'system'` 默认值
- **AND** 不抛出未捕获异常

---

### Requirement: 防止主题闪烁（FOUC）

系统 MUST 在 React 应用挂载之前确定并应用初始主题 class，确保暗色模式用户在首次加载时不会看到"白色一闪"。

#### Scenario: 暗色用户首次加载

- **GIVEN** 用户操作系统为暗色，或本地存储主题为 `'dark'`
- **WHEN** 浏览器解析到 `<body>` 之前的 `<head>` 内联脚本
- **THEN** 同步内联脚本 MUST 已经在 `<html>` 上添加 `dark` class
- **AND** 首次绘制的颜色与最终生效的暗色主题一致

#### Scenario: 内联脚本失败（边界）

- **GIVEN** 内联脚本由于浏览器不支持某 API（例如禁用 `localStorage`）而抛出异常
- **WHEN** 脚本执行
- **THEN** 异常 MUST 被 try/catch 吞掉，不阻塞页面渲染
- **AND** 页面 MUST 以亮色作为默认渲染（fallback）

---

### Requirement: 为组件提供主题上下文

系统 MUST 暴露一个可在组件树中读取当前主题（`'light' | 'dark'`）与修改主题选择（`'system' | 'light' | 'dark'`）的能力。粒子背景组件 MUST 通过该上下文获取当前主题，以选择正确的粒子配色。

#### Scenario: 粒子组件随主题切换变色

- **GIVEN** Hero Section 正在渲染粒子背景，当前为暗色主题
- **WHEN** 主题选择从 `'dark'` 切换为 `'light'`
- **THEN** 粒子组件 MUST 接收到主题变化通知
- **AND** 在下一帧粒子使用亮色主题的配色绘制
- **AND** 不出现配色错乱（亮色背景配亮色粒子导致不可见等情况）

