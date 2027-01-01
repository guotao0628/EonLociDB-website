import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {join,dirname} from 'node:path'

const read=file=>readFileSync(file,'utf8')
const release=JSON.parse(read('src/release.json'))
const db='v'+release.databaseVersion, lab='v'+release.labVersion
const names=['面向时空智能体的数据库','database for spatiotemporal agents']
const unsupported=/(?:参考|仿照|重写|复刻|rewrite|reimplement|modelled on|based on).{0,70}(?:postgresql|postgis|pgvector|openlayers)|(?:postgresql|postgis|pgvector|openlayers).{0,70}(?:重写|复刻|源码参考|source code reference|rewrite|reimplementation)/i
function check(file,terms=[]){
 const value=read(file).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')
 assert(!unsupported.test(value),file+' product positioning')
 for(const term of terms)assert(value.includes(term),file+' missing '+term)
 return value
}
function readme(dir,terms){
 const path=join(dir,'README.md')
 const value=check(path,[...names,db,'Apache-2.0','P0 | 已交付 / Released','P1 | 规划中 / Planned','P2 | 规划中 / Planned',...terms])
 assert(!/v\d+\.\d+\.\d+-(?:alpha|preview)|开源预览版|production.ready|支持生产部署/i.test(value),path+' release status')
 for(const [,link] of read(path).matchAll(/\]\(([^):#]+)(?:#[^)]*)?\)/g))
  assert(existsSync(join(dirname(path),link)),path+' missing link '+link)
}
assert.equal(release.stage,'stable')
assert.notEqual(db,lab)
readme('.',['v'+release.websiteVersion,lab,'EonLoci Studio v'+release.studio.version,'https://github.com/guotao0628/EonLoci-Studio'])
check('ROADMAP.md',names)
for(const file of readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('index.html'))) check(join('dist',file))
for(const [i,root] of ['dist','dist/en'].entries()){
 const page=(slug,terms)=>check(join(root,slug,'index.html'),terms)
 page('',[names[i],db,'P0','P1','P2'])
 page('about',[names[i],'WAL','SELECT'])
 page('release',[db,'64 MiB','256 MiB','--role','publisher','reader','doctor','verify','restore','backup',i?'rollback':'回退',i?'no authentication':'不能据此认证'])
 page('docs',[db,lab,'WASM','JavaScript'])
 page('downloads',['EonLoci Studio','v'+release.studio.version,...release.studio.packages.flatMap(p=>[p.name,p.sha256]),release.packages[0].sha256,lab,i?'Lab source ZIP':'实验源码 ZIP',i?'Release source ZIP':'正式版源码 ZIP'])
 const start=page('quickstart',['portable-check.ps1','cargo test',release.databaseCommit])
 assert(start.indexOf('portable-check.ps1')<start.indexOf('cargo test'))
 const planned=i?'Planned':'规划中'
 const roadmap=page('roadmap',['P0','P1','P2'])
 for(const phase of ['P1','P2'])assert(new RegExp(phase+'.{0,90}'+planned).test(roadmap),root+' '+phase)
}
if(process.argv[2]){
 const dir=process.argv[2]
 readme(dir,[release.packages[0].url,'--role','doctor','verify'])
 for(const file of ['ARCHITECTURE.md','ROADMAP.md','docs/TECHNICAL_ROADMAP.md'])check(join(dir,file),[db,'P0','P1','P2'])
}
console.log('Bilingual release, product scope, roadmap and README checks passed.')

const help=JSON.parse(read('src/data/cli.json')).help.split('\n').slice(1).join(' | ').split(' | ')
for(const lang of ['','en/']){
 const page=(key,terms)=>check('dist/'+lang+key+'/index.html',terms)
 page('cli',help)
 page('tutorial',['--dry-run','publish','restore','verify','doctor'])
 page('diagnostics',['DATABASE_BUSY','CORRUPT_WAL','CURSOR_EXPIRED'])
 page('sql',['SELECT','$7','station_id','rain_mm'])
 page('benchmarks',['P50','P95','MiB'])
 page('maps',['110.025','30.075'])
}

assert.deepEqual(JSON.parse(read('dist/api/measurements.json')),JSON.parse(read('src/data/measurements.json')))

const bom=JSON.parse(read('public/sbom.cdx.json'))
const inventory=JSON.parse(read('src/data/components.json'))
assert.equal(bom.metadata.component.version,release.databaseVersion)
assert(bom.metadata.component.externalReferences[0].url.endsWith(release.databaseCommit))
assert.equal(bom.components.length,inventory.length)
for(const [i,c] of inventory.entries()){
 assert(c.license&&c.version&&c.name)
 assert.equal(bom.components[i].licenses[0].expression,c.license.replaceAll('/',' OR '))
 assert.equal(bom.components[i].purl,'pkg:cargo/'+c.name+'@'+c.version)
}
for(const dir of ['.',...process.argv.slice(2)])for(const file of ['SECURITY.md','CONTRIBUTING.md','CODE_OF_CONDUCT.md','.github/ISSUE_TEMPLATE/bug.yml','.github/ISSUE_TEMPLATE/feature.yml'])assert(existsSync(join(dir,file)))
console.log(inventory.length,'components verified against the Windows inventory')
