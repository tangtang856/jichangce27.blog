# 机场节点知识库 (`jichangce27.blog`)

纯 HTML + 原生 CSS 构建的轻量级静态网站，定位为「机场节点知识库」，围绕 **2027机场推荐** 核心主题整理线路基础、协议解析、方案对比、实测记录与客户端使用教程。

- **零构建器依赖**：无需 Node.js、npm 或任何前端构建工具。
- **严格相对路径**：所有 CSS、JS、图片及站内链接均采用标准相对路径（如 `css/style.css`、`../css/style.css`、`kb/index.html`），可直接本地双击（`file://` 协议）打开浏览，也可直接上传至任意静态空间部署。

## 本地预览与部署

- **本地直接打开**：直接双击根目录 `index.html` 即可在浏览器中完整预览全站（含站内搜索）。
- **部署到 `jichangce27.blog`**：将整个项目目录直接上传至 Cloudflare Pages、Vercel、Netlify、GitHub Pages 或 Nginx / Apache 网站根目录即可，无需任何构建命令。

## 目录结构

```text
├── index.html                 # 首页
├── recommend.html             # 机场推荐（2027机场推荐选型指南）
├── ranking.html               # 机场排行（多维度横向对比）
├── search.html                # 站内搜索（离线可用）
├── about.html                 # 关于本站
├── contact.html               # 联系我们
├── privacy.html               # 隐私说明
├── 404.html                   # 404 页面
├── robots.txt                 # 爬虫规则
├── sitemap.xml                # XML 站点地图
├── css/style.css              # 全站原生响应式样式
├── js/main.js                 # 移动端导航切换脚本
├── js/search-data.js          # 搜索索引数据
├── js/search.js               # 站内搜索脚本
├── images/                    # SVG 图标与栏目/文章配图
├── kb/                        # 知识库栏目与条目
├── reviews/                   # 机场测评栏目与条目
├── guides/                    # 使用教程栏目与条目
├── blog/                      # 博客文章栏目与条目
└── templates/article-template.html  # 新增文章 HTML 模板
```

## 页面路径清单

| 栏目 / 页面 | 访问路径 |
| --- | --- |
| 首页 | `index.html` |
| 知识库 | `kb/index.html`、`kb/iplc-iepl-vs-transit.html`、`kb/common-proxy-protocols-2027.html`、`kb/subscription-format-and-rules.html` |
| 机场推荐 | `recommend.html` |
| 机场排行 | `ranking.html` |
| 机场测评 | `reviews/index.html`、`reviews/standard-speed-test-methodology.html`、`reviews/sample-iepl-node-review-2027.html` |
| 使用教程 | `guides/index.html`、`guides/clash-mihomo-quickstart.html`、`guides/dns-leak-and-latency-troubleshooting.html` |
| 博客文章 | `blog/index.html`、`blog/2027-airport-selection-trends.html`、`blog/knowledge-base-maintenance-log.html` |
| 站内搜索 | `search.html` |
| 关于 / 联系 / 隐私 / 404 | `about.html`、`contact.html`、`privacy.html`、`404.html` |
| 站点地图 / Robots | `sitemap.xml`、`robots.txt` |

## 后续维护与补充清单

- **联系邮箱**：在 `contact.html` 中替换 `contact@jichangce27.blog` 为实际邮箱。
- **推荐与排行数据**：在 `recommend.html`、`ranking.html` 及 `reviews/sample-iepl-node-review-2027.html` 中替换为实际实测服务商参数与核验日期。
- **新增文章**：复制 `templates/article-template.html` 至对应栏目目录，同步在对应栏目 `index.html`、`js/search-data.js` 与 `sitemap.xml` 中追加条目。
