import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
const prefix='/EonLociDB-website/'
for(const lang of ['','en/'])for(const part of ['','about/','scenarios/','release/']){
 const html=readFileSync('dist/'+lang+part+'index.html','utf8')
 for(const token of ['EonLociDB',prefix+'mark.svg',...part?[]:[lang?'PRE-RELEASE':'产品尚未发布','Apache-2.0','EonLoci Studio','EonLoci MCP']])assert(html.includes(token),token)
 for(const [,link] of html.matchAll(/(?:href|src|component-url|renderer-url)="([^"]+)"/g)){
  if(link.startsWith('#'))assert(html.includes('id="'+link.slice(1)+'"'),link)
  if(!link.startsWith('/'))continue
  const [path,hash]=link.split('#')
  assert(path.startsWith(prefix),link)
  const file='dist/'+path.slice(prefix.length)+(path.endsWith('/')?'index.html':'')
  assert(existsSync(file),link)
  if(hash)assert(readFileSync(file,'utf8').includes('id="'+hash+'"'),link)
 }
 assert(!/GeoAgent|D:\\Workbook|localhost:/.test(html))
}
console.log('Eight bilingual pages, status, links, anchors and assets passed.')
