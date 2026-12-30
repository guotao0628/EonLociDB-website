import type {APIRoute} from 'astro'
import {posts} from './resources'
import release from './release.json'
const escape=(value:string)=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export function feed(en:boolean):APIRoute{
 return ({site})=>{
  const root=new URL(import.meta.env.BASE_URL+(en?'en/':''),site).href
  const items=[
   ['changelog/#v'+release.websiteVersion.replaceAll('.',''),'EonLociDB website v'+release.websiteVersion,en?'Verified downloads and release notes for v'+release.databaseVersion:'更新 v'+release.databaseVersion+' 的下载与发行说明。'],
   ...posts(en).map(([id,title,a,b])=>['post-'+id+'/',title,a+' '+b]),
   ['release/','EonLociDB v'+release.databaseVersion,(en?'Verified source ':'验证基线 ')+release.databaseCommit]
  ]
  const xml=items.map(([path,title,body])=>'<item><title>'+escape(title)+'</title><link>'+root+path+'</link><guid isPermaLink="false">eonloci-'+(en?'en':'zh')+'-'+path+(path==='release/'?release.databaseCommit:'')+'</guid><description>'+escape(body)+'</description></item>').join('\n')
  return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>EonLociDB · '+(en?'Updates':'更新')+'</title><link>'+root+'</link><language>'+(en?'en':'zh-CN')+'</language><description>EonLociDB · Rust / WASM</description>'+xml+'</channel></rss>',{headers:{'Content-Type':'application/rss+xml'}})
 }
}
