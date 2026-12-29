// Optional local aggregate counter. Expose /count only through a managed HTTPS proxy.
import http from 'node:http'
import {readFileSync, writeFileSync, existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const site=new URL(process.env.SITE_URL||'https://guotao0628.github.io/EonLociDB-website/')
const file=process.env.COUNTS_FILE
assert(file,'Set COUNTS_FILE outside the published directory')
const routes=new Set([...readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname))
const counts=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{}
const server=http.createServer((req,res)=>{
 const stop=code=>{res.writeHead(code);res.end()}
 if(req.method!=='POST'||req.url!=='/count'||req.headers.origin!==site.origin)return stop(403)
 if(req.headers.dnt==='1'||req.headers['sec-gpc']==='1')return stop(204)
 res.setHeader('Access-Control-Allow-Origin',site.origin)
 let body=''
 req.on('data',chunk=>{if(body.length<256)body+=chunk.toString().slice(0,256)})
 req.on('end',()=>{
  if(!routes.has(body))return stop(400)
  const day=new Date().toISOString().slice(0,10)
  const oldest=new Date(Date.now()-29*86400000).toISOString().slice(0,10)
  for(const key of Object.keys(counts))if(key<oldest)delete counts[key]
  counts[day]??={}
  counts[day][body]=(counts[day][body]||0)+1
  try{writeFileSync(file,JSON.stringify(counts),{mode:0o600});stop(204)}catch{stop(500)}
 })
})
server.listen(Number(process.env.PORT||8174),'127.0.0.1')
