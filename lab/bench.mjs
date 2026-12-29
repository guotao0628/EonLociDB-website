import fs from 'node:fs'
import os from 'node:os'
import {performance} from 'node:perf_hooks'
import assert from 'node:assert/strict'
const {instance}=await WebAssembly.instantiate(fs.readFileSync(new URL('engine.wasm',import.meta.url)))
const {select}=instance.exports
const run=iterations=>{
 let total=0
 for(let i=0;i<iterations;i++)total+=select(16,30,0,10,0,10)
 assert.equal(total,6*iterations) // bits 1 and 2: B + C
}
const iterations=100000
run(10000)
const samples=Array.from({length:11},()=>{
 const start=performance.now()
 run(iterations)
 return +(performance.now()-start).toFixed(3)
})
console.log(JSON.stringify({runtime:process.version,os:os.platform()+' '+os.release()+' '+os.arch(),cpu:os.cpus()[0].model,iterations,warmup:10000,samples,medianMs:[...samples].sort((a,b)=>a-b)[5]},null,2))
