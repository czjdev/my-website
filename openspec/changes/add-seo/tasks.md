> 规则：按 Phase 分组。本次用户指定自动跑完，不在 Phase 末停下等待确认。

## 1. Phase 1 — index.html SEO meta 块

- [x] 1.1 修改 `<html lang="en">` → `lang="zh-CN"`
- [x] 1.2 修改 `<title>` → `CZJ — 个人品牌站`
- [x] 1.3 在 `<head>` 顶部加 HTML 注释标记 SITE URL 需要全文替换
- [x] 1.4 加基础 meta：`description`、`author`、`theme-color`
- [x] 1.5 加 `<link rel="canonical">` 指向站点首页绝对 URL
- [x] 1.6 加 7 项 Open Graph meta（`og:title` / `og:description` / `og:type` / `og:url` / `og:image` / `og:locale` / `og:site_name`）
- [x] 1.7 加 4 项 Twitter Card meta（`twitter:card=summary_large_image` + title / description / image）

## 2. Phase 2 — robots.txt + sitemap.xml

- [x] 2.1 新建 `public/robots.txt`：`User-agent: *` + `Allow: /` + `Sitemap:` 行
- [x] 2.2 新建 `public/sitemap.xml`：urlset + 一个 url 节点指向首页

## 3. Phase 3 — 语义化结构 + Footer 组件

- [x] 3.1 新建 `src/components/Footer/Footer.tsx`：`<footer>` + 当前年份 + GitHub 外链
- [x] 3.2 应用 Footer 样式：边框上线、padding、明 / 暗主题文字颜色
- [x] 3.3 修改 `src/App.tsx`：在 `<Hero />` 和 `<ProjectSection />` 外层加 `<main>`；在 `<main>` 后渲染 `<Footer />`

## 4. Phase 4 — 构建与验证

- [x] 4.1 `npm run build` 验证打包通过
- [x] 4.2 验证 `dist/robots.txt` 与 `dist/sitemap.xml` 存在且内容正确
- [x] 4.3 验证 `dist/index.html` 的 `<head>` 含全部目标 meta 标签
- [ ] 4.4 启动 `npm run preview`，访问 `/robots.txt` 与 `/sitemap.xml` 可下载（用户实机验证）
- [x] 4.5 三维验证（完整性 / 正确性 / 一致性）
