<img src="./public/mark.svg" width="64" alt="EonLociDB">

# EonLociDB

**面向智能体的时空数据库 · A spatiotemporal database for AI agents**

[中文官网](https://guotao0628.github.io/EonLociDB-website/) · [English](https://guotao0628.github.io/EonLociDB-website/en/) · [应用场景](https://guotao0628.github.io/EonLociDB-website/scenarios/) · [品牌指南](BRAND.md) · [反馈](https://github.com/guotao0628/EonLociDB-website/issues)

[数据库源码 / Database](https://github.com/guotao0628/EonLociDB) · [开发路线图 / Roadmap](ROADMAP.md) · [Apache-2.0](LICENSE)

> **当前状态** · 这里发布官网和交互示例的源代码。数据库 v0.1.0-alpha.1 已提供未签名 Windows x64 便携预览包。下方命令只启动网站。
>
> **Status** · This repository contains the website and interactive example. The first Windows x64 CLI preview is available. The commands below run the website only.

## 从一次查询开始

一个流域内，哪些站点在 16:00 的小时降雨量超过 30 mm？打开官网，切换站点和时间。三条模拟记录中，B 站和 C 站分别为 46 和 32 mm，符合条件。A 站为 29 mm。地图和读数均为演示数据，浏览器不连接数据库。

用[数据库 README](https://github.com/guotao0628/EonLociDB#readme) 中的 Rust 命令复查结果。参阅[发行状态](https://guotao0628.github.io/EonLociDB-website/release/)。

The browser demo uses synthetic data. At 16:00 stations B and C exceed 30 mm. Reproduce the result offline in the [Rust repository](https://github.com/guotao0628/EonLociDB) or check [release status](https://guotao0628.github.io/EonLociDB-website/en/release/).

## 产品家族 · Planned family

| 名称 | 规划用途 | Purpose |
| --- | --- | --- |
| EonLociDB | 时空查询与可追溯结果 | Spatiotemporal queries with provenance |
| EonLoci Studio | 地图、时间轴和数据核验 | Desktop exploration and verification |
| EonLoci CLI | 导入、检查和批处理 | Imports, checks and batch jobs |
| EonLoci Maps | 矢量与栅格地图服务 | Vector and raster map services |
| EonLoci MCP | 限定访问范围的智能体工具 | Scoped tools for agents |

EonLociDB 计划参考 PostgreSQL、PostGIS 和 pgvector 的源码，用 Rust 独立实现关系数据库内核、空间计算和向量检索。运行时无需安装这三个项目。详见[技术与开发计划](ROADMAP.md)。

## 数据库路线图 · Database roadmap

| 阶段 / Phase | 验收目标 | What to verify |
| --- | --- | --- |
| P0 · 单机内核 | CLI 建库、导入观测，重启后重现时空查询 | Persist observations and reproduce the query after restart |
| P1 · 智能体检索 | 并发快照、权限控制、向量排序，核对 CLI 与 MCP 结果 | Verify isolation, scoped vector search and CLI/MCP parity |
| P2 · 历史追溯 | 按当时边界回查历史记录，在 Studio 核对证据 | Replay historical boundaries and review evidence in Studio |

以上为计划目标，尚未确定发布日期。These are planned milestones without fixed release dates.

[完整路线图 / Full roadmap](https://github.com/guotao0628/EonLociDB/blob/main/ROADMAP.md) · [任务清单 / Backlog](https://github.com/guotao0628/EonLociDB/blob/main/docs/BACKLOG.md)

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

## 开源协议 · License

官网与数据库自研代码均采用 Apache-2.0。参阅[官网许可](LICENSE)、[NOTICE](NOTICE)、[数据库许可](https://github.com/guotao0628/EonLociDB/blob/main/LICENSE)和[品牌指南](BRAND.md)。

Original website and database code is licensed under Apache-2.0. Third-party components retain their own licenses. Report website issues [here](https://github.com/guotao0628/EonLociDB-website/issues) and database issues [here](https://github.com/guotao0628/EonLociDB/issues).

## 维护者 · Maintainer

[郭涛 · Guo Tao](MAINTAINERS.md) · [guotao3s@163.com](mailto:guotao3s@163.com)

## 官网发布检查 · Website release checks

[快速开始](https://guotao0628.github.io/EonLociDB-website/quickstart/) · [Docs](https://guotao0628.github.io/EonLociDB-website/en/docs/) · [架构](https://guotao0628.github.io/EonLociDB-website/architecture/) · [路线图](https://guotao0628.github.io/EonLociDB-website/roadmap/) · [许可](https://guotao0628.github.io/EonLociDB-website/license/)

官网发版时同步更新 package.json 和 src/release.json 中的官网版本。数据库版本来自已验证提交的 Cargo.toml，独立维护。升级基线时重新运行快速开始并核对输出。运行 pnpm version:check 做本地校验，CI 用 node scripts/version.mjs --remote 复核公开提交。pnpm build 检查双语路由、站点地图、版本、锚点和关键文案。

Keep the website version in package.json and src/release.json in sync. Pin the verified database commit separately and repeat the quick start when changing it. CI checks the public Cargo manifest before deployment. [Release metadata](https://guotao0628.github.io/EonLociDB-website/api/release.json) tracks both versions.

## v0.3.0 · 查询与搜索 / Query and search

[交互查询](https://guotao0628.github.io/EonLociDB-website/query/) · [产品家族](https://guotao0628.github.io/EonLociDB-website/family/) · [开发者中心](https://guotao0628.github.io/EonLociDB-website/developers/) · [Search](https://guotao0628.github.io/EonLociDB-website/en/search/)

模拟器与首页共用 src/observations.ts，在本地按范围、时刻和严格大于阈值筛选。查询页 URL 可重放条件。构建结束后 scripts/index-site.mjs 从 sitemap 和各页正文生成中英文索引，搜索词在浏览器内匹配。地形资源由 src/pages/terrain.svg.ts 生成。

The simulator shares the homepage observations and stores filter choices in the URL. It uses no database connection. The build generates language-specific search indexes from page bodies, excluding search pages. Verify the output with pnpm build and pnpm preview.
