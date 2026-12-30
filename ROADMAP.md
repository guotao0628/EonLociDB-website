# 官网与数据库路线图 · Website and database roadmap

EonLociDB 是面向智能体与地理应用的时空数据库。单机 CLI 支持导入观测、按时空范围查询、核验结果来源和恢复备份。

EonLociDB is a spatiotemporal database for AI agents and geospatial applications. The local CLI imports observations, filters by place and time, verifies results and restores backups.

| 阶段 / Phase | 状态 / Status | 范围 / Scope |
| --- | --- | --- |
| P0 | 已交付 / Released | 单机存储、版本化查询、受限 SQL、地图输出和恢复 / Local storage, versioned queries, limited SQL, maps and recovery |
| P1 | 规划中 / Planned | 并发事务、向量检索与 MCP / Concurrent transactions, vector retrieval and MCP |
| P2 | 规划中 / Planned | 历史追溯与桌面核验 / Historical replay and desktop review |

Connect、Catalog、Maps 已提供本地导入、目录与地图功能。Compute、Events、Cube、Exchange、Routing、Scene 仍在规划中。MCP、Studio 与网络服务尚未发布。

Connect, Catalog and Maps run locally. Compute, Events, Cube, Exchange, Routing and Scene are planned. MCP, Studio and network services have not shipped.

[正式版说明 / Release](https://github.com/guotao0628/EonLociDB/releases/tag/v0.1.2) · [开发清单 / Backlog](https://github.com/guotao0628/EonLociDB/blob/main/docs/BACKLOG.md)

## 官网维护 · Website maintenance

中英文页面共用发布数据。每次更新核对版本、阶段、下载文件与摘要。数据库演进和浏览器实验分开验证。Both languages share release data. Verify stages, downloads and digests on each release. Test the local CLI and browser lab separately.

官网与数据库自研代码使用 [Apache-2.0](LICENSE)。外部依赖保留原许可和声明。Original code uses Apache-2.0. Dependencies retain their licenses and notices.
