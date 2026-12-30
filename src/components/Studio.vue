<script setup lang="ts">
import {computed,ref,onMounted,onUnmounted} from 'vue'
import {samples,records} from '../portal'
import earlier from '../data/cli-0.1.1.json'
import latest from '../data/cli-0.1.2.json'
const props=defineProps<{en:boolean;slug:string}>()
const t=(z:string,e:string)=>props.en?e:z
const sample=ref(0),plan=ref('both'),error=ref(''),editor=ref('')
const request=ref({hour:16,east:10,gt:30})
const current=computed(()=>samples[sample.value])
function reset(){
 request.value={hour:16,east:10,gt:current.value[5]}
 editor.value=JSON.stringify(request.value,null,2)
 error.value=''
}
reset()
onMounted(()=>{
 const id=new URLSearchParams(location.search).get('sample')
 sample.value=Math.max(0,samples.findIndex(r=>r[0]===id))
 reset()
})
function run(){
 try{
 const q=JSON.parse(editor.value)
 if(Object.keys(q).sort().join()!=='east,gt,hour'||![12,16].includes(q.hour)||!Number.isFinite(q.gt)||!Number.isFinite(q.east)||q.east<0||q.east>11)throw Error()
 request.value=q
 error.value=''
 }catch{error.value=t('请检查 JSON。hour 只能是 12 或 16，east 取 0–11，gt 必须为数值。下方保留上次成功的结果。','Check JSON. Use hour 12 or 16, east 0–11 and a numeric gt. Previous results remain visible.')}
}
const rows=computed(()=>records(sample.value))
const candidates=computed(()=>rows.value.filter(r=>(!['both','time'].includes(plan.value)||r.h===request.value.hour)&&(!['space','both'].includes(plan.value)||r.x<=request.value.east)))
const hits=computed(()=>candidates.value.filter(r=>r.h===request.value.hour&&r.x<=request.value.east&&r.value!==null&&r.value>request.value.gt))
const pair=ref(1)
const perf=computed(()=>pair.value?latest:earlier)
const group=ref(0),metric=ref(0)
const values=computed(()=>[perf.value.baseline[group.value],perf.value.repeat[group.value]].map(r=>metric.value===0?r.open_query_ms:r.stats.operators[0].pages))
const step=ref(0)
const playing=ref(false)
let timer:number|undefined
function stop(){
 window.clearInterval(timer)
 playing.value=false
}
function play(){
 if(playing.value){stop();return}
 step.value=0
 playing.value=true
 timer=window.setInterval(()=>{if(step.value===3)stop();else step.value++},3500)
}
function jump(i:number){stop();step.value=i}
onUnmounted(stop)
const pipeline=[
 ['CSV','Connect','WAL','Pages'],
 ['Pages','Bounds','R / B+','Index'],
 ['JSON','Index','Filter','B + C'],
 ['Backup','Restore','Doctor','Verify']
]
const flow=computed(()=>[
 t('校验批次，暂存数据页。发布后移动当前版本指针。','Validate inputs and stage pages. Publishing advances the current version.'),
 t('为小版本构建时空树索引，大版本按块保存范围摘要。','Build trees for small versions or block summaries for larger ones.'),
 t('按时间与区域收集候选，再复核边界和雨量，生成结果回执。','Collect candidates by time and area, then verify boundaries and rainfall and issue a receipt.'),
 t('中断后使用兼容程序检查已提交日志。恢复至新目录后核验活动页和回执。','Use a compatible CLI to inspect committed logs after interruption. After restore, verify active pages and receipts.')
])
</script>
<template>
<div class="tool">
<template v-if="slug==='workbench'">
<label>{{t('数据','Dataset')}} <select v-model="sample" @change="reset"><option v-for="(s,i) in samples" :key="s[0]" :value="i">{{s[en?2:1]}}</option></select></label>
<label>{{t('计划','Plan')}} <select v-model="plan"><option v-for="p in ['scan','space','time','both']" :key="p">{{p}}</option></select></label>
<p>{{current[3]}} · {{current[4]}} · {{t('hour 取 12 或 16，east 为东界，gt 为严格下界。浏览器模拟候选筛选顺序，实际内核计划见下方实测。','Use hour 12 or 16, east for the inclusive boundary and gt for the exclusive threshold. This browser simulation illustrates filtering. See measured CLI plans below.')}}</p>
<div class="grid"><div>
<label>JSON<textarea v-model="editor" spellcheck="false" rows="6"/></label>
<button class="primary" @click="run">{{t('执行查询','Run query')}}</button><button @click="reset">{{t('重置','Reset')}}</button>
<p role="alert">{{error}}</p></div>
<svg viewBox="0 0 300 216" role="img" :aria-label="t('筛选范围和站点。加号表示命中','Bounds and stations. A plus indicates a match')">
<rect x="20" y="15" :width="request.east*23" height="180" fill="#153c4d" stroke="#55d4bd" stroke-dasharray="5 3"/>
<g v-for="r in rows.filter(r=>r.h===request.hour)" :key="r.id" :transform="'translate('+(20+r.x*23)+' '+(195-r.y*18)+')'">
<circle r="9" :fill="hits.includes(r)?'#44e8c2':'#607889'"/><text y="-13" text-anchor="middle" fill="white">{{r.id}}</text><text v-if="hits.includes(r)" y="5" text-anchor="middle">+</text></g></svg></div>
<p role="status">{{plan}} · {{t('输入','Input')}} 7 → {{t('候选','Candidates')}} {{candidates.length}} → {{t('命中','Matches')}} {{hits.length}} · {{hits.map(r=>r.id).join(' + ')||'∅'}}</p>
<table><thead><tr><th>ID</th><th>x / y</th><th>{{current[3]}}</th></tr></thead><tbody><tr v-for="r in hits" :key="r.id"><td>{{r.id}}</td><td>{{r.x}} / {{r.y}}</td><td>{{r.value}}</td></tr></tbody></table>
</template>
<template v-else-if="slug==='performance'">
<label>{{t('复测批次','Test pair')}} <select v-model="pair"><option :value="1">v0.1.1 / v0.1.2</option><option :value="0">v0.1.0 / v0.1.1</option></select></label>
<label>{{t('观测分布','Distribution')}} <select v-model="group"><option v-for="(row,i) in perf.records" :key="i" :value="i">{{row.rows}} · {{row.clustered?t('聚集','Clustered'):t('分散','Scattered')}}</option></select></label>
<label>{{t('指标','Metric')}} <select v-model="metric"><option :value="0">{{t('查询耗时','Query')}} ms</option><option :value="1">{{t('数据页读取','Page reads')}}</option></select></label>
<div aria-live="polite"><p v-for="(n,i) in values" :key="i">v0.1.{{i+pair}} · {{n}} {{metric===0?'ms':t('页','pages')}}<span class="bar" :style="{width:100*n/Math.max(...values,1)+'%'}"/></p></div>
<p>{{t('Windows x64，同一 1% 时间窗，每版取一次复测。读页按数据页缓存未命中统计，耗时包括打开数据库。不要跨批次比较。未清空系统缓存，单次结果不可用于性能承诺。','Windows x64, identical 1% time window, one repeat per release. Page reads count cache misses. Timing includes opening the database. Compare within each pair only. OS caches were retained. Single samples do not establish latency guarantees.')}}</p>
</template>
<template v-else>
<h2>{{t('一次写入如何变成查询结果','From write to result')}}</h2>
<svg class="pipeline" viewBox="0 0 460 98" aria-hidden="true">
 <g :key="step"><path d="M50 48H410" stroke="#4c8396" stroke-width="2" stroke-dasharray="3 4"/>
 <circle v-for="n in 3" :key="n" class="packet" :style="{animationDelay:n*0.25+'s'}" cx="52" cy="48" r="5" fill="#ffba6e"/>
 <g v-for="(label,i) in pipeline[step]" :key="label" :transform="'translate('+(50+i*120)+' 48)'">
 <rect x="-43" y="-21" width="86" height="42" rx="8" fill="#113846" stroke="#40d2b1"/>
 <text y="5" text-anchor="middle" fill="#edfaff" font-size="16">{{label}}</text></g></g>
</svg>
<div class="track"><span :style="{transform:'translateX('+step*100+'%)'}"/></div>
<button v-for="(label,i) in (en?['Write','Index','Query','Recover']:['写入','索引','查询','恢复'])" :key="i" :aria-pressed="step===i" @click="jump(i)">{{i+1}} · {{label}}</button>
<p :key="step" class="explain" aria-live="polite">{{flow[step]}}</p>
<button @click="play">{{playing?t('停止动画','Stop animation'):t('播放动画','Play animation')}}</button><button @click="jump((step+1)%4)">{{step===3?t('重新演示','Replay'):t('下一阶段','Next stage')}} →</button>
</template></div>
</template>
<style scoped>
.tool{border:1px solid var(--line);background:#0a202d;padding:clamp(12px,3vw,28px);border-radius:14px;margin:24px 0}
.grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:18px}
textarea,button,select{font:inherit;padding:9px;max-width:100%;color:#e2f5fb;background:#0a1c29;border:1px solid #618090;border-radius:6px;margin:4px 8px 6px 0;min-height:44px}
textarea,svg,table{display:block;width:100%}textarea{font:16px/1.45 monospace}table{overflow:auto}th,td{padding:8px 18px 8px 0;text-align:left}
button{cursor:pointer}button[aria-pressed=true],button.primary{background:var(--mint);color:#042027}
.bar,.track span{display:block;height:12px;border-radius:8px;background:var(--mint);transition:width .45s,transform .6s}
.packet{animation:move 2.5s ease-in-out 1 both}
@keyframes move{from{transform:translateX(0)}to{transform:translateX(356px)}}
.track{background:#27495a;margin:18px 0}.track span{width:25%}
.explain{animation:enter .45s ease-out}@keyframes enter{from{opacity:0;transform:translateY(8px)}}
@media(max-width:680px){.grid{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.bar,.track span{transition:none}.packet,.explain{animation:none}}
</style>
