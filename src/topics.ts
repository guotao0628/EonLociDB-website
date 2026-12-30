import {guides} from './manual'
type Topic=[string,string,string,...[string,string][]]
export const topics=(en:boolean)=>{
 const t=(z:string,e:string)=>en?e:z
 return {
  ...Object.fromEntries(guides.map(([id,z,e,h,k,d,f])=>[id,[t(z,e),t(h,k),t(d,f)] as Topic])),
  family:[t('产品家族','Products'),t('从数据接入到地图核验','From ingestion to map review'),t('从命令行核对一条降雨记录，再了解这条记录将如何进入地图、桌面和智能体。单机 CLI 可建库、导入和出图。','The local CLI can create a database, import observations and render a map. Desktop and agent tools are planned.')],
  query:[t('交互查询','Query lab'),t('哪些站点超过阈值？','Which stations exceed the threshold?'),t('调整范围、时刻和雨量，查看每一步保留的站点。示例在浏览器中筛选合成数据，不连接数据库。','Choose an area, time and rainfall threshold. Follow the stations through each step. This simulator filters synthetic data in your browser without a database connection.')],
  model:[t('数据模型','Data model'),t('如何描述一条观测','Anatomy of an observation'),t('以 B 站 16:00 的 46 mm 为例。下方查询文件来自正式版，末尾简写用于说明记录关系。','Consider 46 mm at station B at 16:00. The query file comes from the release. Short labels below illustrate relationships.')],
  agents:[t('智能体','Agents'),t('让回答可以回到观测','Trace an answer to its observations'),t('MCP 工具仍在设计中。以“哪些站点超标”为例，模型提出条件，数据库负责授权和执行。','MCP tools are planned. For a question about exceedances, the model proposes filters while the database controls access and execution.')],
  ecosystem:[t('产品生态','Ecosystem'),t('从实验到证据','From experiment to evidence'),t('GeoAgent Studio 与 EonLociDB 独立安装、独立发布。以下为拟议的只读联调流程，尚未完成互操作验证。','GeoAgent Studio and EonLociDB have separate installations and releases. The read-only workflow below is proposed. Interoperability has not been verified.')],
  compare:[t('技术对比','Comparison'),t('按任务选择数据库','Choose by workload'),t('对照运行方式、地理能力与适用任务。EonLociDB 列出的是开发目标和当前限制，未进行跨产品性能测试。','Compare deployment, spatial capabilities and workloads. EonLociDB entries distinguish design goals from current limits. No cross-product benchmarks have been run.')],
  developers:[t('开发者中心','Developers'),t('提交可复现的改进','Contribute a reproducible change'),t('数据库和官网分开维护。先选择仓库，再用最小合成样例说明预期行为。','Choose the database or website repository and describe the expected behavior with a minimal synthetic fixture.')],
  changelog:[t('更新日志','Changelog'),t('官网与数据库进展','Website and database history'),t('官网版本独立发布。数据库版本对应已验证的源码快照。','Website releases are versioned separately. The database version identifies a verified source snapshot.')],
  faq:[t('常见问题','FAQ'),t('开始前的常见问题','Before you start'),t('了解当前可用功能、安装条件、许可和后续计划。','Check availability, setup, licensing and plans.')],
  search:[t('站内搜索','Search'),t('搜索本站','Search the site'),t('搜索当前语言下的页面全文。可输入多个关键词，用空格分隔。','Search full page text in the current language. Separate keywords with spaces.')]
 } satisfies Record<string,Topic>
}
export const entries=(en:boolean)=>{
 const t=(z:string,e:string)=>en?e:z
 return {
 model:[
 ['01 · dataset / version',t('数据集 rain-demo 的一个版本固定站点、坐标参考系与时间语义。重放时指定版本，避免新导入覆盖旧结论。','A rain-demo version fixes the station set, spatial reference and time conventions. Pin it during replay to avoid mixing in new imports.')],
 ['02 · station / region',t('测站 B 的位置与流域面采用同一测试平面。区域含边界，真实场景还需指定边界生效区间。','Station B and the basin use one test plane. The boundary is included. Real datasets also need a validity interval for each boundary.')],
 ['03 · observation',t('B · 16:00 · 46 mm 表示模拟日该小时的累计值。缺测不能填零。阈值采用严格大于，等于 30 mm 时排除。','B · 16:00 · 46 mm is an hourly total on a synthetic day. Missing data stays unknown. Exactly 30 mm fails a strict greater-than-30 filter.')],
 ['04 · receipt',t('查询回执关联请求、数据版本、策略版本及返回行数。按 ID 取回回执仍须检查源数据权限。','A receipt connects a request to dataset and policy versions and the row count. Fetching it by ID requires current source permissions.')]],
 agents:[
 [t('发现可读数据','Discover readable data'),t('datasets_list 枚举获准访问的数据集，dataset_describe 读取字段、单位与覆盖范围。先确认小时累计值和 mm 单位。','datasets_list lists permitted datasets. dataset_describe reads fields, units and coverage. Confirm hourly totals and millimetres first.')],
 [t('执行受限查询','Run a bounded query'),t('observations_query 接收区域、时间和数值条件。计划按身份限制字段、结果数和耗时，禁止模型直接执行任意 SQL。','observations_query takes region, time and value filters. The plan limits fields, rows and runtime per identity and excludes arbitrary model SQL.')],
 [t('追溯证据','Inspect evidence'),t('回答列出 B、C 与观测值。receipt_get 复核请求和版本。撤权后拒绝访问，证据缺失时明确标注未知。','Report B and C with values. receipt_get checks the request and version. Revoked access blocks retrieval. Missing evidence is marked unknown.')],
 [t('保留时空记忆','Retain spatial memory'),t('同一地块的历史异常要同时保存观测时间、入库时间和当时边界。将模型推断与原始观测分开，重放时检查有效期。','Track observation time, ingestion time and historical parcel boundaries. Separate model inferences from observations and check validity on replay.')]],
 ecosystem:[
 [t('实验编排','Design the experiment'),t('由 GeoAgent Studio 组织实验问题、选区和时段，保留本地工作区。用户选择是否配置外部 MCP 服务。','GeoAgent Studio would organize questions, areas and time windows in its local workspace. An external MCP connection would be optional.')],
 [t('只读连接','Read-only connection'),t('先验证 Streamable HTTP 初始化和工具发现，再向 EonLociDB 传递流域和时段。首轮不开放写库或地图发布。','Validate Streamable HTTP initialization and tool discovery, then pass the basin and time range to EonLociDB. Initial tests exclude writes and map publishing.')],
 [t('交叉验收','Cross-check'),t('以同一身份和版本对照 CLI、地图和实验报告中的站号、单位与记录来源。测试撤权、取消与空结果。','Compare station IDs, units and sources across CLI, map and report for one identity and version. Test revocation, cancellation and empty results.')]],
 faq:[
 [t('是否提供生产环境安装程序？','Is there a production installer?'),t('提供 Windows x64 单机便携包和 Rust 源码。暂无生产安装包或托管服务。','A Windows x64 portable CLI and Rust source are available. No production installer or hosted service is offered.')],
 [t('如何离线运行？','How can I run offline?'),t('先安装支持 2024 版次的 Rust 和 Git，按快速开始检出指定提交。下载锁定依赖后可离线编译、测试和运行 example。','Install Git and Rust with edition 2024 support. Check out the pinned quick-start commit. Run cargo fetch --locked first, then build and test offline.')],
 [t('是否兼容 PostGIS 或 PostgreSQL 客户端？','Can I use PostGIS or PostgreSQL clients?'),t('示例无需外部数据库。目前未提供 PostgreSQL 协议、PostGIS 函数或现有数据库文件兼容性。','The example needs no external database. PostgreSQL wire compatibility, PostGIS functions and existing database files are unsupported.')],
 [t('开放源代码采用什么许可？','Which license applies?'),t('两个仓库的自研代码采用 Apache-2.0。分别查阅 LICENSE、NOTICE 和品牌指南，依赖保留各自许可。','Original code in both repositories uses Apache-2.0. Review LICENSE, NOTICE and the brand guide. Dependencies retain their own licenses.')],
 [t('查询会发送我的位置吗？','Does the demo send my location?'),t('演示在本地处理虚构站点，无需定位权限或模型密钥。分享链接会携带你选择的模拟条件。','The demo uses fictional stations locally without geolocation or model keys. Shared URLs include selected simulation parameters.')],
 [t('为什么和命令行结果不同？','Why do results differ from the CLI?'),t('请恢复全流域、16:00、严格大于 30 mm。浏览器允许改条件，CLI 的 example 使用固定条件，query 可指定范围。','Reset to the entire basin, 16:00 and strictly above 30 mm. The browser allows adjustments. The CLI example uses fixed filters. Use query to set your own bounds.')],
 [t('什么时候开放 MCP 和 Studio？','When will MCP and Studio ship?'),t('MCP 列入 P1，桌面核验列入 P2。完成权限与重放验收后再确定发布时间。','MCP is planned for P1 and desktop review for P2. Dates depend on access control and replay tests.')]]
 }
}
