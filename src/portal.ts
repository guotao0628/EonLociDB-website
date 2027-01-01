import {posts} from './resources'
export const modules=[
 ['Connect','导入与校验','Import and validation','将雨量站 CSV、流域 GeoJSON 和可选栅格作为同一批次预检。','Validate station CSV, watershed GeoJSON and an optional raster in one batch.','import fixtures/rain --dry-run','import','确认必填字段和时间偏移，修正错误后再暂存。','Check required fields and time offsets before staging.'],
 ['Catalog','资产目录','Asset catalog','在切换版本前查看数据集和已发布资产。','Inspect datasets and published assets before switching versions.','catalog','model','从目录复制版本 ID，用 describe VERSION 查看覆盖范围。','Copy a version ID and inspect its coverage with describe VERSION.'],
 ['Maps','地图输出','Map rendering','把时空查询结果输出到本地文件，核对流域边界上的站点。','Render local query results and review stations on watershed edges.','map fixtures/rain/query.json data/rain.png','maps','核对 PNG 和 GeoJSON 中的 B、C 站，并单独检查像元。','Check B and C against the PNG and GeoJSON and sample a raster cell separately.'],
 ['Compute','空间计算','Spatial analysis','对固定流域和时窗内的有效观测进行分区统计。','Aggregate valid observations by watershed within a fixed window.','observations + polygon → summary','samples','用 B、C 两站的均值 39 mm 检查统计，并单列缺测数。','Check the 39 mm mean of B and C and report missing values separately.'],
 ['Events','事件订阅','Event subscriptions','对超过阈值的新观测生成通知。','Notify subscribers when new observations exceed a threshold.','observation + rule → event','workbench','重放同一批次，按观测 ID 和规则版本检查是否重复通知。','Replay a batch and check for duplicates by observation ID and rule version.'],
 ['Cube','多时相影像','Imagery time series','沿时间轴比较同一网格的遥感影像。','Compare aligned scenes on the same grid over time.','scenes + interval → time series','samples','核对网格对齐、云掩膜和无数据像元，避免把缺测记为零。','Check alignment and cloud masks and keep missing pixels distinct from zero.'],
 ['Exchange','快照交换','Snapshot exchange','在工作区之间交换固定版本和数据来源信息。','Move a pinned snapshot and its provenance between workspaces.','snapshot + manifest → package','storage','在另一目录核对版本、行数和摘要，保留原始快照。','Check version, row count and digest in another directory while retaining the source.'],
 ['Routing','路网分析','Network routing','根据积水路段评估救援站点到受灾区域的路径。','Assess routes from emergency stations around flooded streets.','network + closures → route','samples','关闭一条道路后重新求解，检查路径是否仍经过封闭路段。','Close a segment and verify that the revised route avoids it.'],
 ['Scene','三维场景','3D scenes','把地形、时间与监测站点放入同一视图。','Combine terrain, timestamps and station observations in one view.','terrain + observations → scene','maps','切换时间并核对站号、高程单位和对应观测记录。','Change time and verify station IDs, elevation units and observation records.']
]
export const samples=[
 ['water','水文','Hydrology','rain_mm','mm',30,29,46,32,50,30],
 ['farm','农业','Agriculture','soil_moisture','%',25,21,31,26,27,25],
 ['habitat','生态','Ecology','canopy_cover','%',65,80,63,70,90,65],
 ['city','城市','Urban','water_depth','cm',15,8,19,11,16,15],
 ['satellite','遥感','Remote sensing','ndvi','1',0.5,0.2,0.63,0.51,0.71,0.5]
] as const
export const records=(i:number)=>[[1,5],[5,5],[10,4],[11,5],[3,8],[4,3],[5,5]].map(([x,y],j)=>({id:'ABCDEFB'[j],x,y,h:j===6?12:16,value:j===5?null:j===6?(i===0?37:samples[i][6]):Number(samples[i][6+j])}))
export const catalog=(en:boolean)=>{
 const t=(z:string,e:string)=>en?e:z
 return Object.fromEntries([
 ['versions',t('版本化文档','Versioned docs'),t('按数据库版本阅读','Choose your database version'),t('查看版本差异、固定源码和迁移检查项。','Compare version changes, pinned sources and migration checks.')],
 ...['0.1.0','0.1.1','0.1.2','0.3.0','0.3.4'].map(v=>['docs-'+v.replaceAll('.',''),'CLI v'+v,t('单机操作指南','Local operations')+' · v'+v,t('按此版本固定查询、存储与恢复行为。','Use the matching query, storage and recovery behavior.')]),
 ['workbench',t('查询工作台','Workbench'),t('从条件到命中站点','Follow a query to its matches'),t('编辑本地 JSON 条件，对照候选行、结果和地图。使用合成网格，无需连接服务器。','Edit local JSON filters and compare candidates, results and the map on a synthetic grid. No server connection required.')],
 ['samples',t('样例数据','Samples'),t('五组时空数据','Five spatial datasets'),t('每组七行，采用同一模拟日的小时与本地平面坐标。每组包含边界点、缺测和另一时刻的记录。','Each seven-row fixture uses local grid coordinates and hours on a synthetic day. Each includes a boundary, a missing reading and a second time.')],
 ['performance',t('性能实验室','Performance lab'),t('比较同一查询的两次发行','Compare two CLI releases'),t('在相同规模、分布与时间窗下比较查询实测值。','Compare measured queries at the same scale, distribution and time window.')],
 ['sdk',t('SDK 文档','SDK guides'),t('从应用调用单机 CLI','Call the CLI from an application'),t('已发布接口为本地命令行。以下示例调用可执行文件，独立 SDK 包尚未发布。','The supported interface is the local CLI. These examples invoke the executable. Standalone SDK packages have not shipped.')],
 ['cases',t('智能体案例','Agent cases'),t('生成可复核的降雨证据','Build verifiable rainfall evidence'),t('在本机把一个限定问题转换为固定查询，再核对回执。当前案例使用确定性工具适配器，MCP 服务尚未发布。','Convert a bounded request to a fixed query and verify the receipt locally. This example uses a deterministic tool adapter. An MCP service has not shipped.')],
 ['teaching',t('教学实验','Teaching lab'),t('边界、索引与证据','Boundaries, indexes and evidence'),t('三项实验使用合成数据。每项都包含任务、可核验结果和提交内容。','Three synthetic labs with tasks, expected results and deliverables.')],
 ['supply',t('软件供应链','Supply chain'),t('核验你下载的程序','Verify your download'),t('核对发行标签、文件摘要、依赖清单和许可。','Inspect the release tag, file digest, dependency inventory and licensing.')],
 ...modules.map(([name,z,e,a,b])=>['module-'+name.toLowerCase(),'EonLoci '+name,'EonLoci '+name+' · '+t(z,e),t(a,b)]),
 ...posts(en).map(([id,title,a])=>['post-'+id,title,title,a])
 ].map(([key,...row])=>[key,row]))
}
