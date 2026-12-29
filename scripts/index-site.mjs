import {readFileSync,writeFileSync} from 'node:fs'
export function indexSite(dir){
 const read=path=>readFileSync(new URL(path,dir),'utf8')
 const paths=Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g),m=>new URL(m[1]).pathname)
 const base=paths.find(path=>paths.every(other=>other.startsWith(path)))
 if(!base)throw Error('Missing homepage')
 const clean=s=>s.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,' ')
   .replace(/<[^>]*>/g,' ').replaceAll('&amp;','&').replaceAll('&gt;','>').replaceAll('&lt;','<').replace(/\s+/g,' ').trim()
 for(const lang of ['zh','en']){
  const rows=[]
  for(const url of paths){
   const part=url.slice(base.length)
   if(part.startsWith('en/')!==(lang==='en')||part.endsWith('search/'))continue
   const page=read(part+'index.html')
   const title=clean(page.match(/<title>(.*?)<\/title>/s)[1]).replace(' · EonLociDB','')
   const body=clean(page.match(/<main\b[^>]*>(.*?)<\/main>/s)[1])
   rows.push({title,body,url})
  }
  writeFileSync(new URL(lang+'-search.json',dir),JSON.stringify(rows))
 }
}
