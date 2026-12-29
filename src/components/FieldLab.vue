<script setup lang="ts">
import {computed,ref,onMounted,shallowRef} from 'vue'
import {rows} from '../data/lab.json'
const props=defineProps<{en:boolean;map:boolean}>()
const t=(zh:string,en:string)=>props.en?en:zh
const data=rows.map(([id,x,y,h,mm],i)=>({id,x:Number(x),y:Number(y),h:Number(h),mm:mm===null?null:Number(mm),i}))
const hour=ref(16),limit=ref(30),east=ref(10),grid=ref(true),stations=ref(true),bounds=ref(true)
const cell=ref([5,5])
const selected=shallowRef<(...args:number[])=>number>()
const error=ref(false)
const mask=computed(()=>selected.value?.(hour.value,limit.value,0,east.value,0,10)??0)
const visible=computed(()=>data.filter(r=>r.h===hour.value))
const hits=computed(()=>visible.value.filter(r=>mask.value&(1<<r.i)))
function estimate(x:number,y:number){
 let w=0,total=0
 for(const s of visible.value){
  if(s.mm===null)continue
  const d=(s.x-x)**2+(s.y-y)**2
  if(d===0)return s.mm
  w+=1/d;total+=s.mm/d
 }
 return w?Math.round(total/w):null
}
const pixels=computed(()=>Array.from({length:132},(_,i)=>{
 const x=i%12,y=Math.floor(i/12),mm=estimate(x,y)
 return {x,y,mm,color:mm===null?'#152439':mm>43?'#189c94':mm>36?'#137675':mm>30?'#185272':'#273858'}
}))
function sync(){
 const u=new URL(location.href)
 for(const [k,v] of Object.entries({hour:hour.value,limit:limit.value,east:east.value}))u.searchParams.set(k,String(v))
 history.replaceState(history.state,'',u)
 window.dispatchEvent(new Event('observation'))
}
function reset(){
 hour.value=16;limit.value=30;east.value=10
 grid.value=stations.value=bounds.value=true;cell.value=[5,5];sync()
}
function pick(e:MouseEvent){
 const b=(e.currentTarget as SVGSVGElement).getBoundingClientRect()
 const x=Math.floor(((e.clientX-b.left)/b.width*520-20)/40)
 const y=10-Math.floor(((e.clientY-b.top)/b.height*480-20)/40)
 if(x>=0&&x<12&&y>=0&&y<=10)cell.value=[x,y]
}
async function load(){
 error.value=false
 try{
  const res=await fetch(import.meta.env.BASE_URL+'files/engine.wasm')
  if(!res.ok)throw Error()
  const {instance}=await WebAssembly.instantiate(await res.arrayBuffer())
  const fn=instance.exports.select as (...args:number[])=>number
  if(fn(16,30,0,10,0,10)!==6)throw Error()
  selected.value=fn
 }catch{error.value=true}
}
onMounted(()=>{
 const q=new URLSearchParams(location.search)
 if(q.get('hour')==='12')hour.value=12
 for(const [key,value,max] of [['limit',limit,60],['east',east,11]] as const){
  const v=q.get(key)
  if(v&&Number.isInteger(+v)&&+v>=0&&+v<=max)value.value=+v
 }
 load()
})
</script>
<template>
<section class="field">
<div class="terminal"><b>Rust / WASM</b><span role="status">{{error?t('载入失败','Load failed'):selected?t('本地运行中','Running locally'):t('正在加载','Loading')}}</span><button v-if="error" @click="load">{{t('重试','Retry')}}</button></div>
<div class="panel" :class="{mapped:map}">
<div v-if="map">
<div class="switches">
<label><input v-model="grid" type="checkbox">{{t('估算栅格','Estimates')}}</label>
<label><input v-model="stations" type="checkbox">{{t('站点','Stations')}}</label>
<label><input v-model="bounds" type="checkbox">{{t('选区','Extent')}}</label>
</div>
<svg viewBox="0 0 520 480" role="img" :aria-label="t('本地坐标网格，橙色圆代表命中，地图下方可用键盘选择像元。','Local grid. Orange markers show matches. Use the controls below for keyboard inspection.')" @click="pick">
<rect width="520" height="480" rx="12" fill="#071927"/>
<g v-if="grid"><rect v-for="p in pixels" :key="p.y*12+p.x" :x="20+40*p.x" :y="420-40*p.y" width="39" height="39" :fill="p.color"/></g>
<rect v-if="bounds" x="20" y="20" :width="(east+1)*40" height="440" fill="none" stroke="#c5fff8" stroke-width="3" stroke-dasharray="7 5"/>
<rect :x="20+cell[0]*40" :y="420-cell[1]*40" width="39" height="39" fill="none" stroke="white" stroke-width="3"/>
<g v-if="stations"><g v-for="r in visible" :key="r.i" :transform="'translate('+(40+r.x*40)+' '+(440-r.y*40)+')'">
<circle r="16" :fill="hits.includes(r)?'#ffb673':'#cdedff'" stroke="#061322" stroke-width="2"/>
<text y="6" text-anchor="middle" fill="#04142a" font-weight="bold">{{r.id}}</text>
</g></g>
</svg>
<div class="switches">
<label>X <select v-model="cell[0]"><option v-for="n in 12" :key="n" :value="n-1">{{n-1}}</option></select></label>
<label>Y <select v-model="cell[1]"><option v-for="n in 11" :key="n" :value="n-1">{{n-1}}</option></select></label>
<output>{{t('估算','Estimate')}} · {{estimate(cell[0],cell[1])}} mm</output>
</div>
<small>{{t('蓝 → 绿表示雨量递增，橙色为命中。点选像元或调整 X、Y。','Blue to green indicates increasing rainfall. Orange marks matches. Tap a cell or use X and Y.')}}</small>
</div>
<div class="controls">
<h2>{{t('筛选观测','Filter observations')}}</h2>
<label>{{t('时刻','Hour')}} <select v-model="hour" @change="sync"><option :value="12">12:00</option><option :value="16">16:00</option></select></label>
<label>X · 0 … {{east}}　Y · 0 … 10<input type="range" v-model.number="east" min="0" max="11" @change="sync"></label>
<label>{{t('雨量大于','Rain above')}} {{limit}} mm<input type="range" v-model.number="limit" min="0" max="60" @change="sync"></label>
<button @click="reset">{{t('恢复默认','Reset')}}</button>
</div>
<div class="results">
<h2 aria-live="polite">{{t('命中','Matches')}} · {{selected?(hits.map(s=>s.id).join(' + ')||t('无','None')):'—'}}</h2>
<table><thead><tr><th>{{t('站','ID')}}</th><th>X, Y</th><th>mm</th><th>{{t('判定','Result')}}</th></tr></thead>
<tbody><tr v-for="s in visible" :key="s.i"><th scope="row">{{s.id}}</th><td>{{s.x}}, {{s.y}}</td><td>{{s.mm??'—'}}</td><td :class="{hit:hits.includes(s)}">{{!selected?'—':hits.includes(s)?t('命中','Match'):s.mm===null?t('缺测','Missing'):s.x>east?t('区外','Outside'):t('未超过','Too low')}}</td></tr></tbody></table>
</div></div>
</section>
</template>
<style scoped>
.field{background:#0b202d;border:1px solid #29505a;border-radius:16px;overflow:hidden}
.terminal,.switches{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.terminal{background:#123340;padding:14px 22px;color:var(--mint);justify-content:space-between;font:15px monospace}
.panel{display:grid;grid-template-columns:1fr 1fr;gap:28px;padding:clamp(14px,3vw,30px)}
.mapped{grid-template-columns:1.3fr 1fr}.mapped>div:first-child{grid-row:span 2}
.controls label{display:block;margin:16px 0}
svg{width:100%;display:block;cursor:crosshair;margin:8px 0}
input{accent-color:var(--mint)}
input[type=range]{width:100%;display:block;min-height:32px}
select,button{font:inherit;color:#e9fffa;background:#103743;border:1px solid #59858f;border-radius:6px;padding:7px 12px;min-height:44px}
button:hover{border-color:var(--mint)}
table{width:100%;border-collapse:collapse;text-align:left;font-size:15px}
th,td{padding:8px 3px;border-bottom:1px solid #254955}
.hit,output{color:#ffb673}
@media(max-width:800px){.panel{grid-template-columns:minmax(0,1fr)}.mapped>div:first-child{grid-row:auto}.switches{gap:8px}table{font-size:14px}}
</style>
