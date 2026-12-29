# 技术与开发计划 · Technical roadmap

## 01　官网先行

官网仓库独立部署。Astro 静态输出，Vue 负责站点和时间选择，TypeScript 严格检查，pnpm 锁定依赖。示例不使用数据库、模型密钥或外部地图服务。

## 02　可复现实验

已用 Rust 2024 Cargo workspace 组织产品。领域模型、接口契约、配置、存储、地理数据、查询运行时和应用服务划分为独立 crate。CLI、常驻服务、MCP 与 GPUI 桌面客户端复用应用层。首个里程碑优先实现 Rust 存储引擎和 CLI 建库、写入、重启查询。

- EonLociDB 计划参考 PostgreSQL、PostGIS 和 pgvector 的源码，用 Rust 独立实现关系数据库内核、空间计算和向量检索。运行时无需安装这三个项目。
- 第一个示例以流域和观测站为对象，固定坐标系、时区、时间区间和单位。校验空间边界、阈值相等、缺失值及来源 ID。
- 语义检索先建立精确参考结果，再比较近似检索的召回率与延迟。未发布任何性能结论。

## 03　数据库路线图 · Database roadmap

[数据库源码](https://github.com/guotao0628/EonLociDB) · [完整路线图](https://github.com/guotao0628/EonLociDB/blob/main/ROADMAP.md) · [开发清单](https://github.com/guotao0628/EonLociDB/blob/main/docs/BACKLOG.md)

| 阶段 / Phase | 验收目标 | What to verify |
| --- | --- | --- |
| P0 · 单机内核 | CLI 建库、导入观测，重启后重现时空查询 | Persist observations and reproduce the query after restart |
| P1 · 智能体检索 | 并发快照、权限控制、向量排序，核对 CLI 与 MCP 结果 | Verify isolation, scoped vector search and CLI/MCP parity |
| P2 · 历史追溯 | 按当时边界回查历史记录，在 Studio 核对证据 | Replay historical boundaries and review evidence in Studio |

以上为计划目标，尚未确定发布日期。These are planned milestones without fixed release dates.

## 04　版本发布 · Releases

发行前准备可复现样例、测试、安装与升级说明、许可证清单、已知限制及版本校验值。官网只链接已验证的发布物。若将来链接、修改或捆绑外部组件，应就具体交付方式重新审查许可。

The public Rust workspace runs an offline example. Plans include a native engine, shared application services and CLI, daemon, MCP and GPUI clients. The first persistence test will repeat the watershed query after restart. No performance or release date is promised.

## 许可依据

- [Apache License 2.0](LICENSE) · 官网自有代码及[数据库自研代码](https://github.com/guotao0628/EonLociDB/blob/main/LICENSE)。
- [PostgreSQL License](https://www.postgresql.org/about/licence/) 与 [pgvector LICENSE](https://github.com/pgvector/pgvector/blob/master/LICENSE) · 分别保留原许可。
- [PostGIS GPL FAQ](https://postgis.net/documentation/faq/gpl-license/) · 参考源码和复用代码分别记录，复用前核查许可。官网不包含这些数据库二进制文件。
