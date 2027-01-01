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

const release=JSON.parse(readFileSync('src/release.json'))
const folder='public/evidence/'+release.databaseVersion+'/'
const measured=JSON.parse(readFileSync('src/data/measurements.json'))
assert.equal(measured.commit,release.databaseCommit)
assert.equal(measured.cliVersion,release.databaseVersion)
assert.match(measured.cliSha256,/^[a-f0-9]{64}$/)
assert.equal(measured.rounds.length,7)
for(const round of measured.rounds)for(const key of ['import','publish','query','backup','restore']){
 assert(round[key].peakBytes>0 && round[key].ms>0)
}
assert.equal(measured.cases.length,50)
assert.equal(new Set(measured.cases.map(row=>row.slice(0,3).join())).size,50)
for(const [hour,east,mm,stations] of measured.cases){
 const mask=instance.exports.select(hour,mm,0,east,0,10)
 assert.deepEqual(lab.rows.filter((_,i)=>mask&(1<<i)).map(r=>r[0]).sort(),stations)
}
for(const name of ['scan','space','time','both']){
 const plan=measured.plans[name]
 assert.equal(plan.plan,name)
 assert.equal(plan.digest,measured.plans.scan.digest)
 assert.equal(plan.matched,2)
}
assert.deepEqual(measured.sqlRows,[{station_id:'B',rain_mm:46},{station_id:'C',rain_mm:32}])
assert.deepEqual(JSON.parse(readFileSync(folder+'rain.geojson')).features.map(f=>f.id),measured.rows.map(r=>r.observation_id))
assert.equal(readFileSync(folder+'rain.png').readUInt32BE(16),512)
console.log('50 CLI/WASM cases, SQL, four plans, maps and seven measurement rounds passed')
