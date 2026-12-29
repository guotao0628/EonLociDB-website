<script setup lang="ts">
import {computed,ref,onMounted} from 'vue'
import {points,times} from '../observations'
const props=defineProps<{en:boolean}>()
const t=(z:string,e:string)=>props.en?e:z
const area=ref('all'),hour=ref(2),limit=ref(30)
const locations=computed(()=>points.filter(p=>area.value==='all'||p.id===area.value))
const rows=computed(()=>locations.value.filter(p=>p.mm[hour.value]>limit.value))
function sync(){
 const url=new URL(location.href)
 url.searchParams.set('area',area.value)
 url.searchParams.set('time',times[hour.value])
 url.searchParams.set('mm',String(limit.value))
 history.replaceState(history.state,'',url)
 window.dispatchEvent(new Event('observation'))
}
onMounted(()=>{
 const params=new URLSearchParams(location.search)
 const i=times.indexOf(params.get('time')||'')
 if(i>=0)hour.value=i
 const a=params.get('area')
 if(a&&points.some(p=>p.id===a))area.value=a
 const n=params.get('mm')
 if(n&&Number.isInteger(+n)&&+n>=0&&+n<=60)limit.value=+n
})
function reset(){area.value='all';hour.value=2;limit.value=30;sync()}
</script>
<template>
<section class="lab">
<h2>{{t('查询条件','Filters')}}</h2>
<div class="filters">
<label>{{t('空间范围','Area')}}<select v-model="area" @change="sync"><option value="all">{{t('全流域','Entire basin')}}</option><option v-for="p in points" :key="p.id" :value="p.id">{{p.id}} · {{en?p.en:p.zh}}</option></select></label>
<label>{{t('观测时间','Hour')}}<select v-model="hour" @change="sync"><option v-for="(time,i) in times" :value="i" :key="time">{{time}}</option></select></label>
<label>{{t('严格大于','Above')}} {{limit}} mm<input v-model.number="limit" type="range" min="0" max="60" step="1" @change="sync"></label>
<button @click="reset">{{t('恢复默认','Reset')}}</button>
</div>
<ol class="flow"><li>{{t('区域内','In area')}} · {{locations.length*times.length}}</li><li>{{times[hour]}} · {{locations.length}}</li><li>&gt; {{limit}} mm · {{rows.length}}</li></ol>
<p aria-live="polite">{{t('匹配站点','Matching stations')}} · {{rows.map(p=>p.id).join(' + ')||t('无','None')}}</p>
<table>
<caption>{{t('区域内观测与判定','Observations in scope')}} · {{times[hour]}}</caption>
<thead><tr><th scope="col">{{t('站点','Station')}}</th><th scope="col">{{t('雨量','Rain')}}</th><th scope="col">{{t('判定','Decision')}}</th></tr></thead>
<tbody><tr v-for="p in locations" :key="p.id"><th scope="row">{{p.id}} · {{en?p.en:p.zh}}</th><td>{{p.mm[hour]}} mm</td><td :class="{hit:rows.includes(p)}">{{rows.includes(p)?t('保留','Match'):t('排除','Excluded')}}</td></tr></tbody>
</table>
</section>
</template>
<style scoped>
.lab{padding:clamp(14px,3vw,32px);border:1px solid #346565;border-radius:14px;background:#0a1f31}
.filters,.flow{display:flex;align-items:end;gap:16px;flex-wrap:wrap;margin:22px 0}
label{flex:1;min-width:145px}
select,input,button{display:block;font:inherit;min-height:46px;padding:8px;border-radius:6px}
select,input{width:100%;margin:6px 0 0;background:#081521;color:white;border:1px solid #527887;accent-color:var(--mint)}
button{color:var(--mint);border:1px solid currentColor;padding:8px 18px}
.flow{list-style:none;padding:0;font:15px/1.6 monospace;color:#ffc284}
.flow li+li:before{content:"→ ";color:var(--muted)}
table{width:100%;border-collapse:collapse;text-align:left}
caption{text-align:left;margin:16px 0;color:var(--muted)}
td,th{padding:12px 4px;border-top:1px solid #32505c}
.hit{color:var(--mint)}
@media(max-width:550px){.flow{gap:7px;font-size:13px}table{font-size:14px}.filters{gap:10px}label{min-width:120px}}
</style>
