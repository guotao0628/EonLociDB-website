<script setup lang="ts">
import {ref,computed,onMounted} from 'vue'
const props=defineProps<{en:boolean}>()
import {times,points} from '../observations'
const root=import.meta.env.BASE_URL+(props.en?'en/':'')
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
 <div class="plot" role="group" :aria-label="en?'Select a station on the synthetic terrain':'在模拟地形上选择站点'"><slot/>
 <button v-for="(point,i) in points" :key="point.id" class="pin" :aria-pressed="selected===i" :aria-label="point.id+' · '+(en?point.en:point.zh)" :style="{left:point.x/6.4+'%',top:point.y/5.5+'%'}" @click="choose(i,tick)"><span>{{point.id}}</span></button>
 </div>
 <div class="data">
 <div aria-live="polite"><b>{{p.id}} · {{en?p.en:p.zh}}</b> &nbsp; {{en?'Hourly rain':'小时降雨量'}} <strong>{{value}} mm</strong></div>
 <div class="times" role="group" :aria-label="en?'Observation time':'观测时间'"><button v-for="(time,i) in times" :key="time" :aria-pressed="tick===i" @click="choose(selected,i)">{{time}}</button></div>
 </div>
 <small aria-live="polite">{{times[tick]}} · {{en?'Above 30 mm':'超过 30 mm'}} · <strong>{{matches}}</strong></small>
 <small>{{en?'Simulation · 3 stations × 4 times · Select either':'模拟观测 · 3 站 × 4 时刻 · 点击切换'}}</small>
 <a class="try" :href="root+'query/?time='+encodeURIComponent(times[tick])">{{en?'Adjust the rainfall threshold':'调整雨量阈值'}} →</a>
</div>
</template>
