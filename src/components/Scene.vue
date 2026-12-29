<script setup lang="ts">
import {ref,computed,onMounted} from 'vue'
const props=defineProps<{en:boolean}>()
const times=['08:00','12:00','16:00','20:00']
const points=[
 {x:210,y:258,id:'A',zh:'西坡',en:'West slope',mm:[7,14,29,18]},
 {x:356,y:302,id:'B',zh:'河谷',en:'Valley',mm:[18,37,46,27]},
 {x:477,y:219,id:'C',zh:'东岭',en:'East ridge',mm:[9,23,32,16]}]
const selected=ref(1), tick=ref(2)
onMounted(()=>{
 const query=new URLSearchParams(location.search)
 const i=points.findIndex(point=>point.id===query.get('station'))
 const j=times.indexOf(query.get('time')||'')
 if(i>=0)selected.value=i
 if(j>=0)tick.value=j
})
function choose(i:number,j:number){
 selected.value=i
 tick.value=j
 const url=new URL(location.href)
 url.searchParams.set('station',points[i].id)
 url.searchParams.set('time',times[j])
 history.replaceState(history.state,'',url)
 window.dispatchEvent(new Event('observation'))
}
const matches=computed(()=>points.filter(point=>point.mm[tick.value]>30).map(point=>point.id).join(' + ')||(props.en?'None':'无'))
const p=computed(()=>points[selected.value])
const value=computed(()=>p.value.mm[tick.value])
</script>
<template>
<div class="scene">
 <div class="plot"><slot/>
 <button v-for="(point,i) in points" :key="point.id" class="pin" :aria-pressed="selected===i" :aria-label="point.id+' · '+(en?point.en:point.zh)" :style="{left:point.x/6.4+'%',top:point.y/5.5+'%'}" @click="choose(i,tick)"><span>{{point.id}}</span></button>
 </div>
 <div class="data">
 <div aria-live="polite"><b>{{p.id}} · {{en?p.en:p.zh}}</b> &nbsp; {{en?'Hourly rain':'小时降雨量'}} <strong>{{value}} mm</strong></div>
 <div class="times"><button v-for="(time,i) in times" :key="time" :aria-pressed="tick===i" @click="choose(selected,i)">{{time}}</button></div>
 </div>
 <small aria-live="polite">{{times[tick]}} · {{en?'Above 30 mm':'超过 30 mm'}} · <strong>{{matches}}</strong></small>
 <small>{{en?'Simulated observations · Select a station and time':'模拟观测数据 · 点击站点和时间切换观测值'}}</small>
</div>
</template>
