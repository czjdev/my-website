## Why

个人品牌站当前 `<title>` 仍是 Vite 模板默认 "my-website"，`<meta description>` 缺失，`<html lang="en">` 不符合中文内容，没有 OG / Twitter 卡片元信息，分享到微信 / X / Slack 等渠道时没有预览卡。同时缺 `robots.txt` 与 `sitemap.xml`，对 Google 等搜索引擎不够友好。本次做"上线前必备的 SEO 基础"。

## What Changes

- 修改 `<html>`：`lang="en"` → `lang="zh-CN"`
- 修改 `<title>`：默认 "CZJ — 个人品牌站"
- 新增 `<meta>` 标签：`description`、`author`、`viewport`（已有，校对）、`theme-color`、`canonical link`
- 新增 Open Graph 卡片 meta（`og:title` / `og:description` / `og:type` / `og:url` / `og:image` / `og:locale` / `og:site_name`）
- 新增 Twitter Card meta（`twitter:card=summary_large_image` + 与 OG 等价的 title / description / image）
- 新增 `public/robots.txt`：明确允许 Googlebot 与通用爬虫索引
- 新增 `public/sitemap.xml`：单条记录指向站点首页 URL
- 新增 `public/og-image.png` 的接口位（**本次不创建二进制文件**，由用户后续手动放入；meta 中引用此路径）
- 语义化结构补强：
  - 在 `App.tsx` 中用 `<main>` 包裹 `<Hero />` 与 `<ProjectSection />`
  - 新增 `src/components/Footer/Footer.tsx`：简单页脚（版权 + GitHub 链接），渲染在 `<main>` 之后

### Out of Scope（严禁开发）

- 不做 JSON-LD `Person` 结构化数据（后续单独 change）
- 不做 Google Analytics / 统计代码
- 不接入 Search Console（账号 / 验证流程是用户侧操作，超出代码范围）
- 不做多语言 / hreflang
- 不做实际 OG 图的生成（仅留接口位）
- 不修改任何业务组件的视觉（Hero / Projects / Nav 行为不变）

## Capabilities

### New Capabilities

- `seo-metadata`：站点 SEO 元信息能力，含基础 meta、Open Graph、Twitter Card、robots.txt、sitemap.xml
- `site-footer`：站点底部页脚组件，含版权 + 外链

## Impact

- **代码**：
  - 修改 `index.html`：lang 属性、title、meta 块（基础 + OG + Twitter）、canonical link
  - 新增 `public/robots.txt`
  - 新增 `public/sitemap.xml`
  - 新增 `src/components/Footer/Footer.tsx`
  - 修改 `src/App.tsx`：`<main>` 包裹 + 渲染 `<Footer />`
- **依赖**：无新增第三方依赖
- **GitHub Pages base path 影响**：
  - canonical / og:url / sitemap 中的 URL 默认值：`https://chenzhijie.github.io/my-website/`
  - 若实际 GitHub 用户名不同，需用户告知后修改一处常量
- **包体**：仅静态文本变化，几乎无影响
- **可访问性**：`<main>` 与 `<footer>` 提供给屏幕阅读器明确的页面骨架；`lang="zh-CN"` 让屏幕阅读器使用正确语音引擎
- **现有功能**：完全无破坏；视觉上仅多出一个底部 footer
