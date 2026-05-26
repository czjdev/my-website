# seo-metadata Specification

## Purpose
TBD - created by archiving change add-seo. Update Purpose after archive.
## Requirements
### Requirement: 基础 HTML meta 信息

系统 MUST 在 `index.html` 的 `<head>` 中提供完整的 SEO 基础元信息。`<html>` 元素 MUST 带 `lang="zh-CN"`。`<title>` MUST 为非空字符串。`<meta name="description">` MUST 为 30–160 字符的中文描述。MUST 包含 `<meta name="theme-color">`、`<meta name="author">`，以及 `<link rel="canonical">` 指向站点首页绝对 URL。

#### Scenario: 解析 head 元信息

- **GIVEN** 浏览器或抓取工具加载 `index.html`
- **WHEN** 解析 `<head>` 区域
- **THEN** `<html lang>` 属性值为 `"zh-CN"`
- **AND** `<title>` 文本非空
- **AND** `<meta name="description">` 的 `content` 长度在 30–160 字符
- **AND** `<link rel="canonical">` 的 `href` 是绝对 HTTPS URL

#### Scenario: title / description 缺失（边界）

- **GIVEN** 任意 SEO 抓取工具
- **WHEN** 抓取 `<title>` 或 `<meta name="description">`
- **THEN** 两者均存在且 `content` 非空（避免 Google 自动截取页面文本）

---

### Requirement: Open Graph 卡片元信息

系统 MUST 在 `<head>` 中提供 Open Graph 协议元信息，使站点链接被微信 / Slack / Facebook / Telegram 等粘贴时显示富文本卡片预览。

必需的 OG 标签：
- `og:title`
- `og:description`
- `og:type`（建议 `website`）
- `og:url`（站点首页绝对 URL）
- `og:image`（绝对 URL；首版指向 `/og-image.png`）
- `og:locale`（`zh_CN`）
- `og:site_name`

#### Scenario: OG meta 完整性

- **GIVEN** 抓取工具读取 `<head>`
- **WHEN** 查询全部 `<meta property="og:*">` 元素
- **THEN** 上述 7 项 OG meta 全部存在
- **AND** 每个 `content` 非空
- **AND** `og:url` 与 `og:image` 是绝对 HTTPS URL

#### Scenario: og:image 文件暂未提供（边界）

- **GIVEN** 当前部署中 `/og-image.png` 文件尚未由用户放入
- **WHEN** 抓取工具拉取 `og:image`
- **THEN** 抓取工具收到 404，但**不影响**页面本身的渲染与索引
- **AND** meta 中的 URL 路径保持稳定，待用户放入文件后立即生效

---

### Requirement: Twitter Card 卡片元信息

系统 MUST 提供 Twitter Card 元信息（X 平台依然支持该协议）。`twitter:card` MUST 为 `summary_large_image`，title / description / image 与 OG 等价。

#### Scenario: Twitter Card 元信息

- **GIVEN** X / Twitter 爬虫抓取页面
- **WHEN** 读取 `<meta name="twitter:*">`
- **THEN** `twitter:card`、`twitter:title`、`twitter:description`、`twitter:image` 全部存在
- **AND** `twitter:card` 值为 `summary_large_image`

---

### Requirement: robots.txt 允许索引

站点 MUST 在根路径下提供 `robots.txt`，明确允许 Googlebot 与通用爬虫抓取全站，并指向 `sitemap.xml` 位置。

#### Scenario: 爬虫读取 robots

- **GIVEN** Googlebot 请求 `<site>/robots.txt`
- **WHEN** 解析返回内容
- **THEN** 包含 `User-agent: *` 与 `Allow: /` 规则
- **AND** 包含 `Sitemap:` 指令指向 `sitemap.xml` 的绝对 URL

#### Scenario: GH Pages 路径前缀（边界）

- **GIVEN** 站点部署在 `https://<user>.github.io/my-website/` 子路径下
- **WHEN** 爬虫请求 `<root>/robots.txt`（注意 GH Pages 的 robots.txt 在用户站点根，而非项目子路径）
- **THEN** 本次实现 SHALL 把 `robots.txt` 文件放在 Vite `public/` 目录，由 Vite 部署时复制到 `dist/` 根，最终生效路径为 `https://<user>.github.io/my-website/robots.txt`
- **AND** 实现 MUST 在 proposal / design 中说明：GH Pages 项目站点的 robots.txt 仅对该子路径生效；用户若拥有 `<user>.github.io` 用户主站的 robots.txt 控制权，可单独配置

---

### Requirement: sitemap.xml 提交单站点 URL

站点 MUST 在根路径下提供 `sitemap.xml`，符合 sitemaps.org 0.9 协议，至少包含站点首页一条 URL 记录。

#### Scenario: sitemap 单条记录

- **GIVEN** 抓取工具请求 `<site>/sitemap.xml`
- **WHEN** 解析返回内容
- **THEN** 包含一个 `<urlset>` 根元素
- **AND** 含一个 `<url>` 子元素，`<loc>` 指向站点首页绝对 URL

