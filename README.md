<img src="./public/mark.svg" width="64" alt="EonLociDB">

# EonLociDB

**面向智能体的时空数据库 · A spatiotemporal database for AI agents**

[中文官网](https://guotao0628.github.io/EonLociDB-website/) · [English](https://guotao0628.github.io/EonLociDB-website/en/) · [应用场景](https://guotao0628.github.io/EonLociDB-website/scenarios/) · [品牌指南](BRAND.md) · [反馈](https://github.com/guotao0628/EonLociDB-website/issues)

> **当前状态** · 这里发布官网和交互示例的源代码。数据库还在开发中，尚无安装包。下方命令只启动网站。
>
> **Status** · This repository contains the website and interactive example. The database is in development. The commands below run the website only.

## 从一次查询开始

一个流域内，哪些站点在 16:00 的小时降雨量超过 30 mm？打开官网，切换站点和时间。三条模拟记录中，B 站和 C 站分别为 46 和 32 mm，符合条件。A 站为 29 mm。地图和读数均为演示数据，浏览器不连接数据库。

EonLociDB 计划把位置、时间、语义和观测来源放进同一次查询。第一阶段将提供数据、查询与可核验的预期结果。产品源码与版本发布将使用独立仓库，开放后从本页和[发行状态](https://guotao0628.github.io/EonLociDB-website/release/)链接。

## 产品家族 · Planned family

| 名称 | 规划用途 | Purpose |
| --- | --- | --- |
| EonLociDB | 时空查询与可追溯结果 | Spatiotemporal queries with provenance |
| EonLoci Studio | 地图、时间轴和数据核验 | Desktop exploration and verification |
| EonLoci CLI | 导入、检查和批处理 | Imports, checks and batch jobs |
| EonLoci MCP | 限定访问范围的智能体工具 | Scoped tools for agents |

产品计划使用 Rust、PostgreSQL、PostGIS 与 pgvector。详见[技术与开放计划](ROADMAP.md)。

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

## License

官网自有代码采用 [Apache-2.0](LICENSE)。自研产品代码计划采用同一许可。第三方组件按各自许可使用。名称与标识见 [BRAND.md](BRAND.md)。

Original website code is licensed under Apache-2.0. Original database code is planned for separate release under Apache-2.0. Third-party licenses and brand terms apply separately.
