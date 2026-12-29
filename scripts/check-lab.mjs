import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const lab=JSON.parse(readFileSync('src/data/lab.json'))
const cli=JSON.parse(readFileSync('src/data/cli.json'))
assert.equal(cli.commit,JSON.parse(readFileSync('src/release.json')).databaseCommit)
assert(cli.help.includes('verify RECEIPT'))
const read=name=>readFileSync('public/files/'+name)
assert.equal(lab.api.commit,JSON.parse(readFileSync('src/release.json')).labCommit)
assert.deepEqual(lab.api,JSON.parse(read('reference.json')))
assert.equal(lab.bench.medianMs,[...lab.bench.samples].sort((a,b)=>a-b)[5])
assert.deepEqual(JSON.parse(read('results.json')),{...lab.bench,commit:lab.api.commit})
for(const {name,size,sha256} of lab.assets){
 assert.equal(read(name).length,size)
 assert.equal(createHash('sha256').update(read(name)).digest('hex'),sha256)
 assert(read('SHA256SUMS').toString().includes(sha256+'  '+name+'\n'))
}
const {instance}=await WebAssembly.instantiate(read('engine.wasm'))
let checks=0
for(const h of [12,16,24])for(let east=0;east<=11;east++)for(let mm=0;mm<=60;mm++){
 const expected=lab.rows.reduce((mask,[,x,y,hour,rain],i)=>+hour===h&&rain!==null&&+rain>mm&&+x<=east&&+y<=10?mask|(1<<i):mask,0)
 assert.equal(instance.exports.select(h,mm,0,east,0,10),expected)
 checks++
}
console.log(checks,'WASM cases and',lab.assets.length,'file checksums passed')
