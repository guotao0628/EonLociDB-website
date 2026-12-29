import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
const db='https://github.com/guotao0628/EonLociDB'
const prefix='/EonLociDB-website/'
for(const lang of ['','en/'])for(const part of ['','about/','scenarios/','release/']){
 const html=readFileSync('dist/'+lang+part+'index.html','utf8')
 for(const token of ['EonLociDB', 'href="'+db+'"','href="'+db+'-website"',db+'/blob/main/LICENSE','mailto:guotao3s@163.com',prefix+lang+'#plan',prefix+'mark.svg',...part?[]:[lang?'PRE-RELEASE':'产品尚未发布','Apache-2.0',db+'/blob/main/ROADMAP.md',db+'/blob/main/docs/BACKLOG.md','P0','P1','P2','EonLoci Studio','EonLoci MCP']])assert(html.includes(token),token)
 for(const [,link] of html.matchAll(/(?:href|src|component-url|renderer-url)="([^"]+)"/g)){
  if(link.startsWith('#'))assert(html.includes('id="'+link.slice(1)+'"'),link)
  if(!link.startsWith('/'))continue
  const [path,hash]=link.split('#')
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
 assert(!/GeoAgent/.test(html.replace(links[0][0],'')))
 assert(!/D:\\Workbook|localhost:/.test(html))
}
console.log('Eight bilingual pages, status, links, anchors and assets passed.')
