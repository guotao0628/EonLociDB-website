import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
const db='https://github.com/guotao0628/EonLociDB'
const base=process.env.SITE_URL||'https://guotao0628.github.io/EonLociDB-website/'
const prefix=new URL(base).pathname
const release=JSON.parse(readFileSync('src/release.json','utf8'))
const {labFiles,feeds,...metadata}=JSON.parse(readFileSync('dist/api/release.json','utf8'))
assert.deepEqual(metadata,release)
assert.equal(labFiles.length,10)
for(const f of labFiles)assert(existsSync('dist/'+f.url.slice(prefix.length)))
for(const feed of feeds){
 const rss=readFileSync('dist/'+feed.slice(prefix.length),'utf8')
 assert(rss.includes(base)&&rss.includes('v'+release.websiteVersion)&&rss.split('<item>').length===6)
}
for(const lang of ['zh','en']){
 const image=readFileSync('dist/share-'+lang+'.png')
 assert.equal(image.readUInt32BE(16),1200)
 assert.equal(image.readUInt32BE(20),630)
}
const map=readFileSync('dist/sitemap.xml','utf8')
assert(readFileSync('dist/robots.txt','utf8').includes('Sitemap: '+base+'sitemap.xml'))
const paths=['','about/','scenarios/','release/','quickstart/','docs/','architecture/','license/','roadmap/','family/','query/','model/','agents/','ecosystem/','compare/','developers/','changelog/','faq/','search/','lab/','maps/','benchmarks/','api/','downloads/','blog/','community/','integrations/','subscribe/','kernel/','storage/','indexes/','plans/','sql/','cli/','import/','tutorial/','diagnostics/',...['versions','docs-010','docs-011','docs-012','docs-030','docs-034','workbench','samples','performance','sdk','cases','teaching','supply','module-connect','module-catalog','module-maps','module-compute','module-events','module-cube','module-exchange','module-routing','module-scene','post-filter','post-index','post-evidence'].map(x=>x+'/')]
assert.equal(map.split('<loc>').length-1,paths.length*2)
for(const lang of ['','en/'])for(const part of paths){
 const html=readFileSync('dist/'+lang+part+'index.html','utf8')
 const index=JSON.parse(readFileSync('dist/'+(lang?'en':'zh')+'-search.json','utf8'))
 assert.equal(index.length,paths.length-1)
 if(part!=='search/')assert(index.some(row=>row.url===prefix+lang+part&&row.body.length>50),part)
 const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
 assert.equal(graph.url,base+lang+part)
 const card=readFileSync('dist/'+new URL(graph.image).pathname.slice(prefix.length))
 assert.equal(card.readUInt32BE(16),1200)
 assert.equal(card.readUInt32BE(20),630)
 assert.equal(graph.inLanguage,lang?'en':'zh-CN')
 assert(html.includes('name="keywords"'))
 if(part.startsWith('post-')) assert.equal(graph['@type'],'TechArticle')
 const tokens=['property="og:image"','twitter:card',base+'cards/'+(lang?'en-':'zh-')+(part.slice(0,-1)||'home')+'.png','EonLociDB','href="'+db+'"','href="'+db+'-website"','mailto:guotao3s@163.com',prefix+'mark.svg',
  'v'+release.websiteVersion,'v'+release.databaseVersion,'<html lang="'+(lang?'en':'zh-CN')+'"',
  'rel="canonical" href="'+base+lang+part+'"','hreflang="zh-CN" href="'+base+part+'"',
  'hreflang="en" href="'+base+'en/'+part+'"','hreflang="x-default" href="'+base+part+'"',
  'id="locale" href="'+prefix+(lang?'':'en/')+part+'"']
 assert(map.includes('<loc>'+base+lang+part+'</loc>'))
 if(!part)tokens.push(release.stage.toUpperCase(),lang?'OPEN SOURCE':release.stage==='stable'?'开源正式版':'开源预览版','46 mm','B + C','EonLoci Studio','EonLoci MCP','id="plan"','16:00')
 if(part==='lab/'||part==='maps/')tokens.push('Rust / WASM','rain.csv')
 if(part==='benchmarks/'){
  const raw=JSON.parse(readFileSync('dist/api/cli-0.1.2.json','utf8'))
  assert.deepEqual(raw,JSON.parse(readFileSync('src/data/cli-0.1.2.json','utf8')))
  if(release.databaseVersion==='0.1.2')assert.equal(raw.commit,release.databaseCommit)
  assert.equal(raw.records.length,4)
  assert.equal(raw.capacity.length,2)
  assert.equal(raw.capacity[1].dirty_pages,1)
  for(const [i,item] of raw.records.entries()){
    for(const sample of [raw.baseline[i],raw.repeat[i]]){
      assert.equal(sample.rows,item.rows)
      assert.equal(sample.clustered,item.clustered)
      assert.equal(sample.stats.matched,item.stats.matched)
      assert.equal(sample.digest,item.digest)
    }
    if(item.rows===1000000){assert.equal(item.encoded_pages,1);assert.equal(item.dirty_pages,1);assert.equal(item.publish_wal_bytes,16396)}
  }
  tokens.push('api/cli-0.1.2.json',...raw.records.map(r=>r.stats.operators[0].pages+' / '+r.stats.database_pages))
 }
 if(part==='api/')tokens.push('receipt_get','eonloci-cli example')
 if(part==='downloads/')tokens.push('EonLoci Studio',...release.studio.packages.flatMap(p=>[p.url,p.sha256,p.checksums]),'source.zip','SHA256SUMS',...release.packages.flatMap(p=>[p.url,p.sha256]))
 if(part==='community/')tokens.push('/discussions','case.yml')
 if(part==='agents/')tokens.push('observations_query','receipt_get')
 if(part==='docs/')tokens.push('/v1/query','/v1/datasets','/v1/receipts/')
 if(part==='query/')tokens.push('type="range"','B + C','<table')
 if(part==='family/')tokens.push('EonLoci Maps','EonLoci Studio','EonLoci MCP','EonLoci CLI')
 if(part==='search/')tokens.push('type="search"',(lang?'en':'zh')+'-search.json')
 if(part==='release/')tokens.push(...release.packages.flatMap(p=>[p.url,p.sha256]),'portable-check.ps1')
 if(part==='license/')for(const repo of [db,db+'-website'])for(const name of ['LICENSE','NOTICE'])tokens.push(repo+'/blob/main/'+name)
 if(part==='quickstart/')tokens.push(release.databaseCommit,'cargo build','cargo test','cargo run','B 16:00 46 mm','C 16:00 32 mm')
 if(part==='architecture/')tokens.push('class="layers"', 'ARCHITECTURE.md')
 if(part==='roadmap/')tokens.push('11,098','11,086','8,779','2,319','50520e2','98ba182',...(lang?['Production clusters','1.5–3 million']:['分布式产品化','150 万～300 万']),'P0','P1','P2','BACKLOG.md',...(lang?['Available','Incremental logging and block pruning','Planned']:['已实现','增量日志与数据块筛选','规划中']))
 for(const token of tokens)assert(html.includes(token),lang+part+' missing '+token)
 for(const [,link] of html.matchAll(/(?:href|src|component-url|renderer-url)="([^"]+)"/g)){
  if(link.startsWith('#'))assert(html.includes('id="'+link.slice(1)+'"'),link)
  if(!link.startsWith('/'))continue
  const [raw,hash]=link.split('#')
  const path=raw.split('?')[0]
  assert(path.startsWith(prefix),link)
  const file='dist/'+path.slice(prefix.length)+(path.endsWith('/')?'index.html':'')
  assert(existsSync(file),link)
  if(hash)assert(readFileSync(file,'utf8').includes('id="'+hash+'"'),link)
 }
 const geo='https://guotao0628.github.io/GeoAgent-Studio/'+lang
 const links=[...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]*GeoAgent[^<]*)<\/a>/g)]
 assert.equal(links.length,1,lang+part)
 assert.equal(links[0][1],geo)
 assert.match(links[0][2],/^GeoAgent Studio .*GeoAgentBuddy/)
 if(part!=='ecosystem/')assert(!/GeoAgent/.test(html.replace(links[0][0],'')))
 assert(!/D:\\Workbook|localhost:/.test(html))
}
console.log(paths.length*2,'pages, SEO, versions, status, links, anchors and assets passed.')
