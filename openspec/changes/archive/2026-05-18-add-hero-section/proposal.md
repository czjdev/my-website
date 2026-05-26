## Why

个人品牌站目前首屏仍是 Vite 模板的默认内容，缺少能体现"我是谁、做什么"的入口。Hero Section 是访客第一眼看到的区域，承担"自我介绍 + 视觉定调（科技感、深色为主）"两个职责，是品牌站建设的第一块拼图。

## What Changes

- 新增 Hero Section 组件：占满首屏视口高度，居中展示姓名、职业、一句话介绍三块文本
- 新增首屏背景视觉：CSS 渐变作为底色 + Canvas 粒子层叠加，形成"动态科技粒子感"
- 新增明亮 / 暗黑主题切换能力：粒子颜色、文本颜色、渐变色随主题切换，并持久化用户选择
- **BREAKING**：替换 `src/App.tsx` 中现有的 Vite 模板默认首屏内容

### Out of Scope（严禁开发）

- 不做文本入场 / 滚动 / hover 等任何动画效果（粒子背景本身的渲染除外，它属于"背景视觉"而非交互动画）
- 不做导航栏 / 顶部 nav / 主题切换按钮的 UI 容器（主题切换能力本身做，但触发按钮的样式与位置在本次范围外，本次仅暴露切换 API / 临时入口）
- 不做任何后端 API 调用，所有内容硬编码在前端
- 不做 CTA 按钮跳转（前一次探索中提到的"查看项目"按钮本次不实现）

## Capabilities

### New Capabilities

- `hero-section`：首屏 Hero 区域，包含全屏布局、文本展示、粒子+渐变背景三个子能力
- `theme-mode`：明亮 / 暗黑主题切换能力，含初始值解析（系统偏好 + 本地持久化）、运行时切换、以及为其他组件提供当前主题状态

### Modified Capabilities

（无）

## Impact

- **代码**：
  - 替换 `src/App.tsx` 模板内容
  - 新增 `src/components/Hero/` 目录（组件与粒子 canvas 子组件）
  - 新增 `src/theme/` 目录（主题 context / hook / 初始化脚本）
  - 修改 `index.html`：注入"在 React 挂载前根据 localStorage / `prefers-color-scheme` 给 `<html>` 加 `dark` class"的同步内联脚本，防止主题 FOUC
  - 修改 `tailwind.config`（若尚未配置）：启用 `darkMode: 'class'`
- **依赖**：
  - 不引入第三方粒子库（如 tsparticles），自写轻量 Canvas 粒子，控制包体
  - 不新增动画库
- **性能预算**：
  - 首屏 < 2s 的约束下，粒子层必须在主文本 LCP 之后再启动；尊重 `prefers-reduced-motion: reduce`，匹配时降级为纯渐变（不渲染粒子）
  - 页面切到后台时暂停 `requestAnimationFrame`
- **可访问性**：
  - 粒子 canvas 必须 `aria-hidden="true"`，不进入 tab order，不被屏幕阅读器读取
- **现有功能**：
  - 当前 `App.tsx` 内的 Vite 模板 demo 内容（计数器、Docs / Examples 等区块）将被移除；如需保留这些演示链接，需要在本次之外另起改动
