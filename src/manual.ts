export const guides=[
 ['kernel','数据库内核','Database kernel','从请求到可复查的结果','From request to verified result','跟踪版本、事务、页读取和回执。','Trace versions, transactions, page reads and receipts.'],
 ['storage','存储引擎','Storage engine','一次提交写了什么？','What does a commit write?','从数据页、缓存和日志理解读写与恢复。','Follow pages through the cache, log and recovery path.'],
 ['indexes','时空索引','Spatial and temporal indexes','如何缩小候选集','How indexes narrow the search','用流域降雨数据理解时空裁剪与精确复核。','See how rainfall queries prune candidates before exact checks.'],
 ['plans','查询计划','Query plans','四条路径，同一组结果','Four plans, one result','对照同一版本的全扫描、空间、时间和组合计划。','Compare scan, spatial, temporal and combined plans on a fixed version.'],
 ['sql','SQL 子集','SQL subset','绑定七个查询参数','Bind seven query parameters','用参数化 SELECT 重现 B、C 两站的雨量。','Reproduce station readings for B and C with a parameterized SELECT.'],
 ['cli','命令手册','CLI reference','按任务查找命令','Find a command by task','查看命令参数、预期输出和常见错误。','Check arguments, expected output and failure conditions.'],
 ['import','导入指南','Import guide','准备一批观测数据','Prepare an observation batch','从清单、站点和观测记录开始，添加边界和可选栅格。','Start with a manifest, stations and observations. Add boundaries and an optional raster.'],
 ['tutorial','完整教程','Walkthrough','从空目录到备份恢复','From a new database to a verified restore','使用正式版自带样例，逐步核验每个阶段。','Run the release fixture and verify each stage of the workflow.'],
 ['diagnostics','错误诊断','Troubleshooting','先保留数据，再排查错误','Preserve the data before troubleshooting','操作失败时读取标准错误流并保留原始输入。正常退出码为 0，操作错误为 2。','Keep original inputs and read stderr. Success returns 0 and operational errors return 2.']
]
export const commands=[
 ['example','运行内置样例，输出 B 和 C。无需建库。','Print B and C from the embedded fixture. No database required.','移除多余参数。','Remove extra arguments.'],
 ['init','在空目录初始化数据库。','Initialize an empty database directory.','目录非空时换新路径。','Choose a new path if occupied.'],
 ['migrate','检查或推进目录模式，返回模式版本。','Check or advance the catalog schema and report its version.','先备份。遇到不兼容版本时停止。','Back up first. Stop on incompatible formats.'],
 ['doctor','核验活动页，报告健康状态。','Check active pages and report database health.','校验失败时停止写入。','Stop writes on checksum failure.'],
 ['backup DEST','把库和回执备份到新目录，生成清单。','Copy the database and receipts to a new directory with a manifest.','检查目标目录与空间。','Check destination and free space.'],
 ['restore DEST','以 --db 指向备份，恢复到新目录。','Point --db to a backup and restore into a fresh directory.','清单不符时保留备份并核对来源。','Keep the backup and check its origin on mismatch.'],
 ['import DIR [--dry-run]','读取批次目录，预检或返回暂存版本 ID。','Validate a batch directory or stage it and return a version ID.','检查列名、时间偏移与批次键。','Check headers, time offsets and batch keys.'],
 ['publish VERSION','按版本 ID 发布暂存数据并更新当前指针。','Publish the staged version ID and advance the current pointer.','父版本冲突时重新检查目录。','Check catalog on parent conflicts.'],
 ['switch VERSION','将当前指针切到已发布版本。','Move the current pointer to a published version.','先用 describe 确认目标存在。','Confirm the target with describe.'],
 ['catalog [QUERY]','列出可见资产，可按查询文件过滤。','List visible assets, optionally filtered by a query file.','核对角色、范围和文件路径。','Check role, extent and file path.'],
 ['describe VERSION','读取指定版本的资产元数据。','Read metadata for the given version.','从 catalog 复制可见版本 ID。','Copy a visible ID from catalog.'],
 ['query QUERY [--plan scan|space|time|both] [--csv]','读取 JSON 查询，返回结果与统计，CSV 仅当前页。','Read a JSON request. Return rows and statistics or the current CSV page.','核对计划名、时间窗和页长。','Check plan, time window and page size.'],
 ['next RECEIPT','用回执 ID 读取固定版本的下一页。','Read the next page of a pinned version using a receipt ID.','游标过期或没有下一页时重新查询。','Restart if the cursor expired or no page remains.'],
 ['verify RECEIPT','按回执 ID 重算并核对摘要。','Replay a receipt ID and check its digest.','核对策略修订和原版本。','Check the policy revision and original version.'],
 ['sql SELECT PARAMS_JSON','传入单条语句和 JSON 数组，返回投影行。','Supply one statement and a JSON array for projected rows.','核对七个参数的类型与顺序。','Check all seven argument types and positions.'],
 ['map QUERY FILE.png','从查询文件生成 PNG。','Render a query file to PNG.','检查输出路径、栅格和时间。','Check output path, raster and time.'],
 ['geojson QUERY FILE.geojson','导出查询结果的矢量要素。','Export vector features for a query.','使用新的可写文件路径。','Use a new writable path.'],
 ['sample VERSION LONGITUDE LATITUDE','按版本与经纬度返回像元结果。','Read a pixel by version, longitude and latitude.','检查栅格覆盖和 NoData。','Check grid extent and NoData.'],
 ['reindex VERSION','核验并维护当前版本索引，返回 changed。','Maintain the current index and report changed.','确认当前版本并等待写锁释放。','Check the current version and wait for the writer.'],
 ['revoke DATASET','撤销数据集授权，更新策略修订。','Revoke dataset access and revise policy.','仅限管理员。旧回执会失效。','Admin only. Prior receipts become invalid.'],
 ['grant DATASET','授予数据集访问并更新策略修订。','Grant dataset access and revise policy.','检查管理员角色，重新查询获取回执。','Check admin role and query for a new receipt.'],
 ['drop-version VERSION','移除确认可丢弃的非当前版本。','Remove a disposable non-current version.','当前版本受保护。先备份，确认无回放依赖。','Current versions are protected. Back up and check replay dependencies first.']
]
export const errors=[
 ['DATABASE_BUSY','目录正被占用。等待持有进程退出，切勿手删锁文件。','Another process owns the directory. Wait for it to exit. Never remove locks manually.'],
 ['DIRECTORY_NOT_EMPTY','目标已有内容。保留原目录并换用新路径。','The destination contains files. Preserve them and use a fresh path.'],
 ['INVALID_BBOX','检查经纬度顺序、上下界及 EPSG:4326。','Check longitude before latitude, ordered bounds and EPSG:4326.'],
 ['INVALID_INTERVAL','起止时间无效。使用带偏移的递增时间，最长 366 天。','Use increasing timestamps with offsets and a maximum of 366 days.'],
 ['INVALID_PLAN','计划名无效。只用 scan、time、space 或 both。','Choose scan, time, space or both.'],
 ['VERSION_CONFLICT','版本或父指针冲突。检查 catalog，不要覆盖已发布版本。','Inspect catalog for conflicting versions or parents. Preserve published versions.'],
 ['ACCESS_DENIED','检查数据集授权和本地角色。联系管理员确认访问范围。','Check the local role and dataset policy. Ask the administrator to confirm access.'],
 ['CURSOR_EXPIRED','游标超过 15 分钟。对同一版本重新提交查询。','The 15-minute cursor expired. Repeat the query against the same version.'],
 ['RECEIPT_NOT_FOUND','检查 --db 和回执 ID。只读查询不写回执。','Check --db and the receipt ID. Read-only queries create no receipts.'],
 ['BACKUP_MISMATCH','备份验证失败。保留原件，另选已验证备份恢复至新目录。','Backup verification failed. Preserve the original and restore a verified copy separately.'],
 ['CORRUPT_WAL','日志损坏。停写并保留库和日志，勿清空日志。用可信备份恢复并执行 doctor。','Stop writes and keep the database and log intact. Restore a trusted backup separately and run doctor.']
]
