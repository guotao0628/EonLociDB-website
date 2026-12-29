export function resources(en:boolean){
 const t=(z:string,e:string)=>en?e:z
 return {
 lab:[t('在线实验','Playground'),t('用 Rust 在浏览器查询','Run Rust in your browser'),t('同一份 CLI 样例，七条记录。调整时间、空间边界和阈值，由 WebAssembly 执行公开版 Query::select。数据仅驻留内存。','Seven rows from the CLI fixture. Change time, extent and threshold to execute the public Query::select in WebAssembly. All data stays in memory.')],
 maps:[t('地图实验','Map lab'),t('从像元回到观测站','From pixels to stations'),t('叠加估算栅格、站点矢量与查询范围。切换时刻并移动东界，比较地图和 WASM 返回的站号。本地模拟坐标，无在线地图服务。','Overlay a rainfall surface, vector stations and a query box. Change hour or move the eastern limit and compare with WASM results. This uses a local test grid without a map server.')],
 benchmarks:[t('性能基准','Benchmarks'),t('重复一条查询的成本','Measuring a repeated query'),t('仅测 Node.js 调用 Rust WASM 在七条固定记录上筛选的耗时。排除启动、下载、存储、网络与绘图。这组数字不能用于推算数据库吞吐量。','This measures Node.js calling the Rust WASM filter on seven fixed rows. Startup, download, storage, network and rendering are excluded. It does not measure database throughput.')],
 api:[t('接口参考','API reference'),t('Rust、CLI 与 MCP','Rust, CLI and MCP'),t('从固定提交的 Rust 源码和接口契约生成。Rust 与 CLI 可运行，MCP 名称来自设计草案。','Generated from pinned Rust sources and the interface contract. Rust and CLI run today. MCP entries are proposed names.')],
 downloads:[t('下载中心','Downloads'),t('下载与实验文件','Downloads and lab files'),t('获取 Windows Alpha 便携包或旧版实验材料。尚无官方安装程序、预构建容器镜像或正式发行包。','Get the Windows alpha or the earlier lab fixture. No official installer, prebuilt container image or stable distribution is available yet.')],
 blog:[t('技术博客','Engineering'),t('一条查询背后的设计','Inside a query'),t('从实际筛选代码出发，讨论空间索引与证据管理。后两篇描述设计取舍，尚未通过生产验证。','Start with working filter code, then explore proposed spatial indexing and evidence management. The latter designs are unvalidated in production.')],
 community:[t('社区','Community'),t('分享一个可验证的案例','Share a verifiable case'),t('欢迎讨论数据语义、教学实验和应用需求。请用虚构地点和最少记录重现问题，不要发布密钥或客户数据。','Discuss data semantics, teaching exercises and use cases. Reproduce problems with fictional locations and minimal records. Omit credentials and customer data.')],
 integrations:[t('生态集成','Integrations'),t('在不同工具中核对结果','Cross-check across tools'),t('用同一份 CSV 练习 Python、GIS 和 QGIS 的筛选，再查看智能体计划如何调用查询。数据采用局部网格坐标。','Use one CSV to filter in Python, GIS and QGIS. Then inspect a proposed agent workflow. The fixture uses local grid coordinates.')],
 subscribe:[t('订阅更新','Subscribe'),t('跟踪官网与源码版本','Track website and source versions'),t('将当前语言的 RSS 地址复制到阅读器。自动化工具可读取 JSON，分别检查官网版本、数据库提交与发行附件。','Copy the RSS link for this language into a feed reader. Automation can read JSON and check site version, database commit and release assets separately.')]
 }
}
export function posts(en:boolean){
 const t=(z:string,e:string)=>en?e:z
 return [
 ['filter',t('内核笔记 · 先写清边界','Engine notes · Define the boundary'),
 t('“流域内超过 30 mm”有两种不同的边界。区域采用闭区间，所以 X = 10 的 C 站在内。数值采用严格大于，正好 30 mm 的 E 站不在结果中。F 站缺少雨量，不能解释为零。','A basin query has two kinds of boundary. The spatial interval includes C at X = 10. A strict threshold excludes E at exactly 30 mm. Station F has no reading, which is different from zero.'),
 t('在实验中把东界从 10 调到 9，C 应消失。恢复东界，把阈值调到 29，E 应出现。一次只改一个条件，才能判断错误来自空间谓词还是数值谓词。','Move the east limit from 10 to 9 and C disappears. Reset and reduce the threshold to 29 to include E. Change one predicate at a time to isolate spatial and numeric errors.'),'lab'],
 ['index',t('空间索引 · 候选集不等于命中集','Spatial indexes · Candidates versus matches'),
 t('七条数据直接遍历即可。扩展到不规则流域时，可以先用空间索引找出落在外包矩形内的候选站，再用真实边界精确判断。凹形流域的缺口可能落在矩形内部。','A scan is enough for seven rows. For irregular basins, an index could select candidates within a bounding rectangle before an exact geometry test. A concave basin can leave gaps inside its rectangle.'),
 t('验收时保留全扫描作为参照。分别记录候选行数、精确命中数和耗时。若加索引后边界站点丢失，先修正结果，再讨论加速比。','Keep a full scan as the reference. Record candidate count, exact count and elapsed time. If the index loses boundary stations, fix correctness before measuring speedup.'),'benchmarks'],
 ['evidence',t('智能体数据 · 回执为何需要版本','Agent data · Why receipts need versions'),
 t('地块拆分后，用今天的边界查询去年的事件，可能得到不同名单。仅保存自然语言回答，无法判断差异来自边界更新、迟到观测还是模型推断。','After a parcel split, using today’s boundary on last year’s observations can change the list. An answer alone cannot distinguish a geometry edit, a late reading or a model inference.'),
 t('计划在回执中绑定边界版本、时间窗和数据版本。重放前先重新验证权限，撤权后拒绝取证。教学案例可用两版地块和一条边缘记录检查这两种行为。','The proposed receipt pins geometry, time window and dataset version. Recheck access before replay and deny evidence after revocation. Two parcel versions and one edge observation make a useful teaching case.'),'agents']
 ]
}
