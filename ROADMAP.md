# 技术与开放计划 · Technical roadmap

## 01　官网先行

官网仓库独立部署。Astro 静态输出，Vue 负责站点和时间选择，TypeScript 严格检查，pnpm 锁定依赖。示例不使用数据库、模型密钥或外部地图服务。

## 02　可复现实验

拟以 Rust 2024 Cargo workspace 组织产品。领域模型、接口契约、配置、存储、地理数据、查询运行时和应用服务划分为独立 crate。CLI、常驻服务、MCP 与 GPUI 桌面客户端复用应用层。首个里程碑优先实现 CLI 和数据库连接。

- PostgreSQL 管理事务和关系数据，PostGIS 处理空间谓词与坐标参考系，pgvector 支持向量检索。
- 第一个示例以流域和观测站为对象，固定坐标系、时区、时间区间和单位。校验空间边界、阈值相等、缺失值及来源 ID。
- 语义检索先建立精确参考结果，再比较近似检索的召回率与延迟。未发布任何性能结论。

## 03　开放产品仓库

公开前准备可复现样例、测试、安装与升级说明、许可证清单、已知限制及版本校验值。官网只链接已验证的发布物。先通过 SQL 连接独立部署的数据库。若将来链接、修改或捆绑外部组件，应就具体交付方式重新审查许可。

The product is planned as a separate Rust workspace with shared application services and CLI, daemon, MCP and GPUI clients. The first target is a reproducible watershed query. No performance or release date is promised.

## 许可依据

- [Apache License 2.0](LICENSE) · 官网自有代码及计划中的自研产品代码。
- [PostgreSQL License](https://www.postgresql.org/about/licence/) 与 [pgvector LICENSE](https://github.com/pgvector/pgvector/blob/master/LICENSE) · 分别保留原许可。
- [PostGIS GPL FAQ](https://postgis.net/documentation/faq/gpl-license/) · 常规数据库查询与组件再分发分别评估。官网不包含这些数据库二进制文件。
