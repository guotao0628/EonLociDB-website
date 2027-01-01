# EonLociDB Website · 中英文官网

EonLociDB 是面向时空智能体的数据库。单机 CLI 支持导入观测、按时空范围查询、核验结果来源和恢复备份。

EonLociDB is a database for spatiotemporal agents. The local CLI imports observations, filters by place and time, verifies results and restores backups.

**官网 / Website v0.4.8 · 数据库 / Database v0.3.4 · EonLoci Studio v0.1.3**

[中文官网](https://guotao0628.github.io/EonLociDB-website/) · [English](https://guotao0628.github.io/EonLociDB-website/en/) · [Windows x64](https://guotao0628.github.io/EonLociDB-website/downloads/) · [Release notes](https://github.com/guotao0628/EonLociDB/releases/tag/v0.3.4) · [Apache-2.0](LICENSE) · [数据库源码 / Database](https://github.com/guotao0628/EonLociDB) · [品牌 / Brand](BRAND.md)

限可信单用户环境和可重建数据。Windows x64 MSI 和 ZIP 未签名，Linux 仅验证了源码构建。请勿用于生产、多用户托管或唯一数据副本。

Use reproducible data in a trusted single-user environment. The Windows x64 MSI and ZIP are unsigned. Linux is source-tested only. Keep original data separately. Production and multi-user hosting are unsupported.

[EonLoci Studio 源码 / Source](https://github.com/guotao0628/EonLoci-Studio) · [Windows x64 下载 / Downloads](https://github.com/guotao0628/EonLoci-Studio/releases/tag/v0.1.3)

本仓库是两款产品共用的中英文官网。数据库与 Studio 独立开发、测试和发行。Studio 内置本地引擎，命令行工具单独下载。

This bilingual site covers both products. Studio includes the local engine. Download the CLI separately for automation.

[技术手册](https://guotao0628.github.io/EonLociDB-website/docs/) · [Walkthrough](https://guotao0628.github.io/EonLociDB-website/en/tutorial/) · [CLI](https://guotao0628.github.io/EonLociDB-website/cli/) · [Benchmarks](https://guotao0628.github.io/EonLociDB-website/en/benchmarks/)

[正式版 MSI 与 ZIP / Stable downloads](https://github.com/guotao0628/EonLociDB/releases/tag/v0.3.4) · [多指标序列 / Time series](https://github.com/guotao0628/EonLociDB/blob/v0.3.4/docs/SERIES.md) · [发布规约 / Release policy](docs/RELEASE_POLICY.md)

## 网站导览 · Site directory

[版本文档](https://guotao0628.github.io/EonLociDB-website/versions/) · [Workbench](https://guotao0628.github.io/EonLociDB-website/en/workbench/) · [样例数据](https://guotao0628.github.io/EonLociDB-website/samples/) · [Performance lab](https://guotao0628.github.io/EonLociDB-website/en/performance/) · [SDK](https://guotao0628.github.io/EonLociDB-website/sdk/) · [Agent case](https://guotao0628.github.io/EonLociDB-website/en/cases/) · [教学](https://guotao0628.github.io/EonLociDB-website/teaching/) · [SBOM](https://guotao0628.github.io/EonLociDB-website/sbom.cdx.json)

[贡献指南 / Contributing](CONTRIBUTING.md) · [行为准则 / Conduct](CODE_OF_CONDUCT.md) · [安全报告 / Security](SECURITY.md)

本版包含 60 组中英文页面。工作台仅模拟候选筛选，实验室保留独立 WASM 基线。The 60 bilingual page pairs distinguish browser simulations, pinned WASM and measured CLI results.

## 发布验证 · Release verification

使用 Node 24 和锁定的 pnpm。Windows 默认调用 Edge，Linux 使用 Chrome 和中文字体。其他环境通过 BROWSER_CHANNEL 指定本地 Chromium 浏览器通道。构建为每页生成 1200 × 630 像素分享图。Use Edge on Windows or Chrome with CJK fonts on Linux. Set BROWSER_CHANNEL when needed. The build creates a share card per route.

~~~sh
pnpm check
pnpm build
pnpm test:browser
~~~

浏览器检查覆盖四种宽度、可访问名称、键盘跳转、双语入口、查询、版本筛选与资源大小。体积预算为每页 HTML 350 kB 和首次载入资源 2.5 MB。Browser smoke tests cover mobile widths, labels, keyboard navigation, locale paths, workbench and search. Size budgets are build checks, not field performance measurements.

## 域名切换演练 · Domain rehearsal

继续使用 GitHub Pages。切换前在本地设置 SITE_URL=https://example.org/，运行构建及浏览器检查，复核 canonical、语言链接、分享图、搜索索引和 RSS。实际切换时先核对域名所有权、DNS、Pages 自定义域名与 HTTPS，再修改 Actions 变量。回退时清空变量，恢复项目路径并重新部署。

The default remains GitHub Pages. Rehearse a root build with SITE_URL set to https://example.org/ and run both build and browser tests. Confirm DNS, ownership, HTTPS and Pages settings before changing the deployment variable. Clear the override and restore the Pages configuration to roll back. Leave PUBLIC_STATS_ENDPOINT unset unless a reviewed counter is available.

## 官网开发 · Website development

Node.js 24 · pnpm 11.25.0 · Astro 7 · Vue 3 · TypeScript

```sh
git clone https://github.com/guotao0628/EonLociDB-website.git
cd EonLociDB-website
pnpm install --frozen-lockfile
pnpm dev
```

开发地址为 [localhost:4321/EonLociDB-website/](http://localhost:4321/EonLociDB-website/)。提交前执行 `pnpm check` 和 `pnpm build`。用 `pnpm preview` 检查静态产物。主分支通过 GitHub Actions 检查并部署到 Pages。

Run `pnpm check` and `pnpm build` before submitting changes. Keep Chinese and English copy in sync. Share a reproducible use case in Issues with synthetic data, expected results and units. Omit private locations and credentials.

构建后可同时检查数据库文档。After building, run `node scripts/check-content.mjs ../database` against the database main checkout.

## 文档与测量维护 · Maintaining guides and measurements

- 在 `src/manual.ts` 维护中英文专题与命令，在 `src/components/Manual.astro` 维护教程和数据展示。Keep both languages in the same guide entry and register new routes in the site verifier.
- `src/release.json` 分别固定数据库与 WASM 实验提交。更新数据库基线时同步 CLI 帮助、安装包链接、字节数和摘要。Pin the release and lab independently. Refresh CLI help, package size and checksums on a release change.
- 在 Windows x64 上使用正式标签对应的干净源码构建，再从官网根目录运行测量脚本。Use a clean tagged checkout on Windows x64 with Python 3.10+ and stable Rust. The script uses fresh temporary databases and replaces the matching version's public evidence files.

按[规约第四节](docs/RELEASE_POLICY.md)创建独立的正式标签工作目录。Use the separate tagged worktree from section 4 of the policy for measurements and the main checkout for community file checks. Adapt both paths to your workspace.

~~~powershell
$Main = "../database"
$Release = "../work/release-v0.3.4"
cargo build --release --locked -p eonloci-cli --manifest-path "$Release/Cargo.toml"
if ($LASTEXITCODE) { throw "Release build failed" }
python scripts/measure.py $Release
if ($LASTEXITCODE) { throw "Measurement failed" }
pnpm check
pnpm build
node scripts/check-content.mjs $Main
~~~

发布前核对 `public/evidence/` 中的 PNG、GeoJSON 和 `src/data/measurements.json` 原始测量。核查命令覆盖、四计划摘要、50 组跨环境筛选、七轮读写与恢复。Review generated files before committing. Compare all plans and verify the WASM station IDs against the CLI. After Pages deployment, check both languages, search indexes and downloads.

## 三种演示路径 · Choose a workflow

| 入口 / Entry | 验证内容 / Scope |
| --- | --- |
| [单机 CLI / Local CLI](https://guotao0628.github.io/EonLociDB-website/quickstart/) | v0.3.4，便携包自检或从源码构建 / Portable self-test or source build |
| [浏览器实验 / WASM](https://guotao0628.github.io/EonLociDB-website/en/lab/) | v0.1.0-dev.1，7 条固定记录，内存筛选 / Seven fixed rows in memory |
| [模拟查询 / Simulator](https://guotao0628.github.io/EonLociDB-website/query/) | 3 站 × 4 时刻，本地交互 / Three stations at four times in JavaScript |

默认 16:00、全流域、雨量严格大于 30 mm，三条路径均返回 B 站 46 mm、C 站 32 mm。只有单机自检验证持久化。At 16:00, B and C exceed 30 mm in the basin. Only the local self-test verifies persistence.

## 数据库路线图 · Database roadmap

| 阶段 / Phase | 状态 / Status | 范围 / Scope |
| --- | --- | --- |
| P0 | 已交付 / Released | 单机存储、版本化查询、受限 SQL、地图输出和恢复 / Local storage, versioned queries, limited SQL, maps and recovery |
| P1 | 规划中 / Planned | 并发事务、向量检索与 MCP / Concurrent transactions, vector retrieval and MCP |
| P2 | 规划中 / Planned | 历史追溯与桌面核验 / Historical replay and desktop review |

Connect、Catalog、Maps 已提供本地导入、目录与地图功能。Compute、Events、Cube、Exchange、Routing、Scene 仍在规划中。MCP 与网络服务尚未发布。

Connect, Catalog and Maps run locally. Compute, Events, Cube, Exchange, Routing and Scene are planned. MCP and network services have not shipped.

[官网路线图](ROADMAP.md) · [Database roadmap](https://github.com/guotao0628/EonLociDB/blob/main/ROADMAP.md) · [Issues](https://github.com/guotao0628/EonLociDB-website/issues)

## 开源协议 · License

官网与数据库自研代码均采用 Apache-2.0。参阅[官网许可](LICENSE)、[NOTICE](NOTICE)、[数据库许可](https://github.com/guotao0628/EonLociDB/blob/main/LICENSE)和[品牌指南](BRAND.md)。

Original website and database code is licensed under Apache-2.0. Third-party components retain their own licenses. Report website issues [here](https://github.com/guotao0628/EonLociDB-website/issues) and database issues [here](https://github.com/guotao0628/EonLociDB/issues).

## 维护者 · Maintainer

[郭涛 · Guo Tao](MAINTAINERS.md) · [guotao3s@163.com](mailto:guotao3s@163.com)

## 官网发布检查 · Website release checks

[快速开始](https://guotao0628.github.io/EonLociDB-website/quickstart/) · [Docs](https://guotao0628.github.io/EonLociDB-website/en/docs/) · [架构](https://guotao0628.github.io/EonLociDB-website/architecture/) · [路线图](https://guotao0628.github.io/EonLociDB-website/roadmap/) · [许可](https://guotao0628.github.io/EonLociDB-website/license/)

官网发版时同步更新 package.json 和 src/release.json 中的官网版本。数据库版本来自已验证提交的 Cargo.toml，独立维护。升级基线时重新运行快速开始并核对输出。运行 pnpm version:check 做本地校验，CI 用 node scripts/version.mjs --remote 复核公开提交。pnpm build 检查双语路由、站点地图、版本、锚点和关键文案。

Keep the website version in package.json and src/release.json in sync. Pin the verified database commit separately and repeat the quick start when changing it. CI checks the public Cargo manifest before deployment. [Release metadata](https://guotao0628.github.io/EonLociDB-website/api/release.json) tracks both versions.

## 查询与搜索 / Query and search

[交互查询](https://guotao0628.github.io/EonLociDB-website/query/) · [产品家族](https://guotao0628.github.io/EonLociDB-website/family/) · [开发者中心](https://guotao0628.github.io/EonLociDB-website/developers/) · [Search](https://guotao0628.github.io/EonLociDB-website/en/search/)

模拟器与首页共用 src/observations.ts，在本地按范围、时刻和严格大于阈值筛选。查询页 URL 可重放条件。构建结束后 scripts/index-site.mjs 从 sitemap 和各页正文生成中英文索引，搜索词在浏览器内匹配。地形资源由 src/pages/terrain.svg.ts 生成。

The simulator shares the homepage observations and stores filter choices in the URL. It uses no database connection. The build generates language-specific search indexes from page bodies, excluding search pages. Verify the output with pnpm build and pnpm preview.

## 浏览器实验 · WASM

[实验 / Lab](https://guotao0628.github.io/EonLociDB-website/lab/) · [地图 / Maps](https://guotao0628.github.io/EonLociDB-website/maps/) · [文件 / Downloads](https://guotao0628.github.io/EonLociDB-website/downloads/) · [社区 / Community](https://github.com/guotao0628/EonLociDB-website/discussions)

普通构建使用已校验的实验文件。更新数据库基线时先在本地检出数据库仓库，确保包含 src/release.json 指定的提交。安装 rustup target add wasm32-unknown-unknown 后运行以下命令。生成脚本只读取固定提交的 Git 对象，提取 CLI 样例、类型签名和 MCP 草案，记录本机复测结果。仅在可信源码上执行。发布前检查生成差异和许可。

Regular builds verify the checked-in assets. To refresh them, use a trusted local checkout containing the pinned commit, install the Rust WASM target, then run the following. The generator also replaces timing samples with local measurements. Review before publishing.

```sh
node scripts/lab.mjs ../database
node scripts/check-lab.mjs
pnpm check
pnpm build
```

### 域名和统计 / Hosting

默认使用现有 Pages 路径。切换前先在 GitHub 验证域名所有权，配置 Pages 自定义域名、DNS 和 HTTPS。在仓库 Actions 变量中将 SITE_URL 设置为带尾斜杠的 HTTPS 根地址。重新部署并核对 canonical、站内搜索、RSS、robots、站点地图和两种语言的资源。将 sitemap.xml 提交给已验证的搜索平台。回退时清除变量、恢复 Pages 设置并重新构建。不要提前写入 CNAME。

The existing Pages URL remains the default. Test a root build with SITE_URL=https://example.org/ before switching DNS. Domain verification, indexing requests and DNS changes are separate deployment steps.

默认不启用访问统计。PUBLIC_STATS_ENDPOINT 仅用于自行管理、允许跨域 POST 的 HTTPS 计数服务。配置后在订阅页由访客主动选择，浏览器启用 DNT 或 GPC 时不发送。请求正文仅含路径，不含查询条件和片段。接收端需关闭原始访问日志、限定来源、聚合计数并说明保存期限。

Page counting is off by default. Configure PUBLIC_STATS_ENDPOINT only for a reviewed HTTPS counter. Visitors can opt in or revoke on Subscribe. Only the pathname is posted. Respect DNT/GPC, disable raw logging, restrict allowed origins and document retention.

Optional counter for a separately managed host: build the site, set COUNTS_FILE to a private writable JSON path outside dist, then run node scripts/count.mjs. The service binds to localhost port 8174. Reverse-proxy POST /count with HTTPS, no access logs and rate limiting. It accepts only known paths from the configured origin and keeps daily totals, pruning older entries on the next counted visit after 30 days. This service is not deployed by Pages.

databaseCommit 固定数据库正式版，labCommit 固定独立实验版本。The release and lab use separate commits.
