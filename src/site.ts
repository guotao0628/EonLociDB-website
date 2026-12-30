import {catalog} from './portal'
import {resources} from './resources'
import {topics} from './topics'
export const db='https://github.com/guotao0628/EonLociDB'
export const website=db+'-website'
export const sections=[...Object.keys(resources(false)) as (keyof ReturnType<typeof resources>)[],...Object.keys(topics(false)),...Object.keys(catalog(false)),'quickstart','docs','architecture','roadmap','license','scenarios','release','about'] as const
export const phases=(en:boolean)=>{
 const t=(z:string,e:string)=>en?e:z
 return [
  [t('单机时空数据库','Single-node database'),t('用 CLI 建库、导入观测并持久化。重启后按流域边界、观测时刻和雨量阈值复查数据。','Create a local database and persist observations. Repeat the watershed, time and rainfall filters after restart.'),t('核对导入记录数，重启后仍返回 B、C 两站及来源。','Verify row counts and recover B and C with their sources after restart.')],
  [t('并发事务与智能体检索','Transactions and agent access'),t('在一致快照上组合时空筛选与向量排序，限制 MCP 可读字段、行数和执行时间。','Rank filtered observations by vector similarity on a consistent snapshot. Limit MCP fields, rows and execution time.'),t('相同权限下 CLI 与 MCP 返回相同记录，越权取证被拒绝。','Match CLI and MCP records for the same identity and deny access to restricted evidence.')],
  [t('历史追溯与桌面核验','History and desktop review'),t('在 Studio 联动地图、时间轴与证据表，按观测时的地块边界还原历史事件。','Link maps, timelines and evidence in Studio. Reconstruct events with parcel boundaries at observation time.'),t('地块变更后能恢复当时的范围和数据版本，用 CLI 重现桌面查询。','Recover earlier boundaries and dataset versions after parcel changes. Replay desktop queries in the CLI.')]
 ]
}
export const status=(en:boolean)=>en?['Available','In development','Planned']:['已实现','开发中','规划中']
