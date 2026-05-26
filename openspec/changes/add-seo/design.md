## Context

Vite + React + GH Pages 单页站，无 SSR / SSG。SEO 只能靠静态 `index.html` 的 `<head>`（Google 与多数现代爬虫支持执行 JS，但 OG / Twitter Card 爬虫绝大多数**不执行 JS**，只读静态 HTML）。

GH Pages 部署在 `https://<username>.github.io/my-website/` 这个**子路径**下，意味着：
- canonical / og:url / sitemap loc 都必须是带 `/my-website/` 后缀的绝对 URL
- robots.txt 放在 `public/`，最终到 `dist/`，部署时位于 `https://<username>.github.io/my-website/robots.txt`
- og:image 路径也必须是带子路径的绝对 URL

约束：
- 用户提供的目标 URL 为 `https://chenzhijie.github.io/my-website/`（按用户机器 home 路径推断）。若不准确，本次集中在一个 `siteUrl` 常量／一处 meta 块，**修改成本极低**
- 无第三方依赖
- 不引入 Helmet / vite-plugin-html（SPA 单页足够，直接修 index.html）

## Goals / Non-Goals

**Goals:**
- 一次性把"上线前必备 SEO"补齐：title、description、OG、Twitter Card、robots、sitemap
- 语义化结构 (`<main>` + `<footer>` + `lang="zh-CN"`) 让屏幕阅读器 / 爬虫识别页面骨架
- 维持零 JS 依赖
- 用户后续替换真实 OG 图与 site URL 的成本极低（一处常量 / 一个文件）

**Non-Goals:**
- 不做 SSR / 预渲染（react-snap / vite-plugin-prerender 等）— 当前内容简单，meta 足够
- 不做 JSON-LD 结构化数据（留作后续 change）
- 不做 Google Search Console 配置（用户侧操作）
- 不做 Analytics
- 不做多语言 / hreflang
- 不做真实 OG 图（仅留接口位）

## Decisions

### D1：所有 SEO 元信息硬编码在 `index.html`，不引入 Helmet

**选择：** 直接修改 `index.html` 的 `<head>`，加全部 meta。
**理由：**
- 站点只有一页（SPA + 路由 hash），没有按路由切 meta 的需要
- OG / Twitter Card 爬虫不执行 JS，运行时 Helmet 没用
- 零依赖、零运行时开销
**备选：** `react-helmet-async`。**否决：** 解决的问题在当前架构下不存在。

### D2：站点 URL 硬编码，但集中在 `<head>` 顶端注释中说明

**选择：** 默认 URL 用 `https://chenzhijie.github.io/my-website/`。在 `index.html` 起始的 `<head>` 用一行 HTML 注释 `<!-- SITE URL: ... 修改时全文替换 -->` 提示用户改时全文替换。
**理由：**
- 用户名不确定的"未来的修改痛点"无法在编译期解决（GH Pages 静态部署）
- 集中注释 + 全文替换比抽离到 ts 常量再 inject 简单
**备选：** 写一个 vite 插件在 build 时把环境变量注入 HTML。**否决：** 引入构建复杂度，收益不成正比。

### D3：og:image 留路径占位，不生成真实图

**选择：** meta 引用 `https://<site>/og-image.png`，但**不创建**这个 PNG。design 与 proposal 中明确说明：用户后续放入 1200×630 PNG。
**理由：**
- 生成"看得过去"的真实 PNG 需要图片渲染工具或预设素材，本次范围不值
- 抓取工具拿不到图时不会阻塞索引，只是分享时没卡片图
- 留占位路径让"未来放图"变成"丢文件到 public/"的零代码操作
**备选：** 用 SVG 当 og:image。**否决：** 主流社交平台对 SVG 兼容性差（Facebook / 微信 多数不支持）。

### D4：robots.txt 放在 `public/`，由 Vite 自动复制

**选择：** 在 `public/robots.txt` 写：
```
User-agent: *
Allow: /

Sitemap: https://chenzhijie.github.io/my-website/sitemap.xml
```
**理由：** Vite 的 `public/` 目录原样复制到 `dist/`，无需配置。
**注意：** 这个 robots.txt 仅对 `/my-website/` 路径下的资源生效；爬虫请求 `https://chenzhijie.github.io/robots.txt`（用户主站根）时获取的是用户拥有的主站 robots 配置（如果用户没主站则默认允许）。**这点对单 GH Pages 项目站不致命，但 design 内必须说清楚**。

### D5：sitemap.xml 单条记录

**选择：** `public/sitemap.xml` 写一个 `<urlset>` + 一个 `<url>`，`<loc>` 为站点首页绝对 URL。`<changefreq>` 设 `monthly`，`<priority>` 设 `1.0`。
**理由：** 单页站，sitemap 几乎是仪式性的，但确实能帮助 Google 更快索引首页。
**备选：** 不写 sitemap。**未选：** robots.txt 中的 `Sitemap:` 指令指向一个不存在的文件，反而不专业。

### D6：`<main>` 包裹业务区，新增 `<footer>` 组件

**选择：**
```
<ThemeProvider>
  <Navigation />
  <main>
    <Hero />
    <ProjectSection />
  </main>
  <Footer />
</ThemeProvider>
```
**理由：**
- `<main>` 是页面唯一的主内容地标，屏幕阅读器有"跳到主内容"快捷键
- `<footer>` 是地标元素，与 `<nav>` 互为页面边界
- Navigation 是站点导航，放在 main 外是正确的做法

### D7：Footer 内容最简化

**选择：**
```html
<footer>
  © {year} CZJ · <a href="https://github.com/..." target="_blank" rel="noopener noreferrer">GitHub</a>
</footer>
```
- 当前年份用 `new Date().getFullYear()` 客户端计算
- 暗色主题文字用 `text-slate-500` / `dark:text-slate-400`
- 容器加 border-t 与 padding，与 Project section 自然衔接

### D8：目录与文件结构

```
public/
  robots.txt            ← 新增
  sitemap.xml           ← 新增
  og-image.png          ← 占位接口（本次不创建）
src/
  components/
    Footer/
      Footer.tsx        ← 新增（简单版权 + GitHub 链接）
  App.tsx               ← 加 <main> 与 <Footer />
index.html              ← 大改：lang + title + meta 块（基础 + OG + Twitter）+ canonical
```

## Risks / Trade-offs

- **[风险] 用户 GitHub 用户名实际不是 `chenzhijie`** → 缓解：在 index.html 顶部加注释标记需要全文替换的字符串；site URL 出现在 4 处（canonical / og:url / twitter image / sitemap），全文替换一次搞定
- **[风险] og-image.png 文件不存在导致分享卡无预览图** → 接受：在 design / proposal 中已明确这是已知现象；用户后续 30 秒就能放入
- **[风险] GH Pages 项目站的 robots.txt 不在用户主站根** → 缓解：design 中说清；多数爬虫对子路径 robots 的支持仍 OK
- **[取舍] 不引 react-helmet** → 牺牲未来"多路由切 meta"的能力；当前 SPA 无路由，无需要
- **[取舍] og:image 不生成** → 牺牲分享卡片完整体验；换零素材依赖

## Migration Plan

1. 在 `index.html` 改 lang、title、加 meta 块、加 canonical link
2. 新建 `public/robots.txt`、`public/sitemap.xml`
3. 新建 `src/components/Footer/Footer.tsx`
4. 修改 `src/App.tsx`：`<main>` 包裹 + 渲染 `<Footer />`
5. `npm run build` 验证 dist/ 下含 robots.txt + sitemap.xml
6. 实机访问 `/robots.txt` 与 `/sitemap.xml` 可下载

回滚：`git revert` 即可。

## Open Questions

- **Q1：** GitHub 用户名是 `chenzhijie` 吗？
  → 默认按此假设；若不准确，全文替换一次即可
- **Q2：** 真实的 OG 图（1200×630 PNG）何时提供？
  → 本次不阻塞；用户在任何时候把 PNG 放进 `public/og-image.png` 即生效
- **Q3：** Footer 是否要展示真实的 GitHub repo / 主页链接？
  → 默认指向 `https://github.com/chenzhijie`（与上面同理）；用户后续可改
