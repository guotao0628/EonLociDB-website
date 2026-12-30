import {chromium} from 'playwright-core'
import {readFileSync, mkdirSync,statSync} from 'node:fs'
import {createServer} from 'node:http'
import {extname,resolve,sep} from 'node:path'
import assert from 'node:assert/strict'

const urls=Array.from(readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>([^<]+)/g),m=>new URL(m[1]))
const base=urls[0].pathname
const routes=urls.map(url=>url.pathname.slice(base.length))
const release=JSON.parse(readFileSync('src/release.json'))
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||(process.platform==='win32'?'msedge':'chrome')})
const pathOf=r=>'dist/'+r+'index.html'
async function cards(){
 mkdirSync('dist/cards',{recursive:true})
 const page=await browser.newPage({viewport:{width:1200,height:630}})
 await page.setContent(`<!doctype html><meta charset=utf-8><style>
 body{margin:0;background:radial-gradient(circle at 88% 40%,#135455,#0a2131 41%,#061420 77%);color:#edfdf9;font:600 30px Arial,"Microsoft YaHei","Noto Sans CJK SC",sans-serif}
 main{position:relative;padding:76px 72px;height:478px;display:flex;flex-direction:column;justify-content:space-between;isolation:isolate}
 b{font-size:46px;letter-spacing:-2px}span,footer{color:#55edc5}
 h1{font-size:66px;line-height:1.25;max-width:745px;margin:0;text-wrap:balance}
 svg{position:absolute;inset:0;z-index:-1}small{font-size:22px;letter-spacing:3px}
 </style><main><svg width="1200" height="630"></svg><b>EonLoci<span>DB</span></b><h1></h1><footer></footer></main>`)
 for(const r of routes){
  const html=readFileSync(pathOf(r),'utf8')
  const title=html.match(/<title>(.*?)<\/title>/s)[1].replace(' · EonLociDB','')
  const en=r.startsWith('en/')
  const file='dist/cards/'+(en?'en-':'zh-')+(r.replace(/^en\//,'').slice(0,-1)||'home')+'.png'
  await page.evaluate(({title,en,v})=>{
    const h=document.querySelector('h1')
    h.textContent=new DOMParser().parseFromString(title,'text/html').body.textContent
    h.style.fontSize='66px'
    while(h.offsetHeight>295&&parseInt(h.style.fontSize)>36)h.style.fontSize=parseInt(h.style.fontSize)-3+'px'
    document.querySelector('footer').textContent=(en?'Spatiotemporal database':'时空数据库')+'   /   '+v
    const svg=document.querySelector('svg')
    svg.replaceChildren()
    for(let i=0;i<28;i++){
      const line=document.createElementNS(svg.namespaceURI,'path')
      line.setAttribute('d','M 784 '+(385+i*5)+' C 906 '+(75+i*9)+' 933 '+(566+i*4)+' 1240 '+(92+i*12))
      line.setAttribute('fill','none')
      line.setAttribute('stroke',i===12?'#ffbe75':'#47daba')
      line.setAttribute('stroke-width',i===12?'4':'1.6')
      svg.append(line)
    }
  },{title,en,v:r.endsWith('docs-010/')?'v0.1.0':r.endsWith('docs-011/')?'v0.1.1':'v'+release.databaseVersion})
  await page.screenshot({path:file})
  assert(statSync(file).size<350000)
 }
 await page.close()
 console.log(routes.length,'page-specific PNGs generated')
}
async function regression(){
 const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.wasm':'application/wasm','.png':'image/png'}
 const server=createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost').pathname
  const file=resolve('dist',url.slice(base.length)+(url.endsWith('/')?'index.html':''))
  try{
   assert(url.startsWith(base)&&file.startsWith(resolve('dist')+sep))
   const content=readFileSync(file)
   res.setHeader('Content-Type',types[extname(file)]||'application/octet-stream')
   res.end(content)
  }catch{res.writeHead(404);res.end()}
 })
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
 const root='http://127.0.0.1:'+server.address().port+base
 const p=await browser.newPage({reducedMotion:'reduce'})
 p.setDefaultTimeout(20000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 try{
  for(const r of routes){
   assert(statSync(pathOf(r)).size<350000,r+' HTML budget')
   await p.goto(root+r)
   for(const width of [320,390,768,1366]){
    await p.setViewportSize({width,height:850})
    const issues=await p.evaluate(()=>{
     const issues=[]
     if(document.documentElement.scrollWidth>innerWidth)issues.push('overflow')
     if(document.querySelectorAll('h1').length!==1||!document.querySelector('main#content')||!document.querySelector('.skip'))issues.push('landmarks')
     if(document.querySelector('img:not([alt])'))issues.push('alt')
     for(const x of document.querySelectorAll('a,button,select,input,textarea')){
      if(!x.getAttribute('aria-label')&&!x.labels?.length&&(!x.textContent.trim()||x.matches('input,textarea,select')))issues.push(x.outerHTML.slice(0,95))
     }
     return issues
    })
    if(issues.length)errors.push([r,width,issues])
   }
   assert.equal(new URL(await p.locator('#locale').getAttribute('href'),root).pathname,base+(r.startsWith('en/')?r.slice(3):'en/'+r))
   const bytes=await p.evaluate(()=>performance.getEntriesByType('resource').reduce((n,r)=>n+r.encodedBodySize,0))
   assert(bytes<2500000,r+' transfer budget '+bytes)
  }
  for(const lang of ['','en/']){
   await p.setViewportSize({width:390,height:844})
   await p.goto(root+lang)
   await p.keyboard.press('Tab')
   assert(await p.locator('.skip').evaluate(el=>el===document.activeElement))
   await p.goto(root+lang+'workbench/')
   await p.waitForSelector('astro-island:not([ssr])')
   await p.locator('textarea').fill('{"hour":16,"east":9,"gt":30}')
   await p.locator('.tool button.primary').click()
   assert.equal(await p.locator('.tool tbody tr').count(),1)
   await p.locator('textarea').fill('{')
   await p.locator('.tool button.primary').click()
   assert(await p.locator('.tool [role=alert]').innerText())
   await p.goto(root+lang+'architecture/')
   await p.waitForSelector('.tool .pipeline')
   await p.waitForSelector('astro-island:not([ssr])')
   await p.locator('.tool button').nth(3).click()
   assert((await p.locator('.pipeline').textContent()).includes('Restore'))
   await p.goto(root+lang+'performance/')
   await p.waitForSelector('astro-island:not([ssr])')
   await p.locator('.tool select').first().selectOption('0')
   await p.locator('.tool select').nth(1).selectOption('3')
   assert.equal(await p.locator('.bar').and(p.locator('span')).count(),2)
   await p.goto(root+lang+'search/?q=CLI&version=0.1.0&category=guides')
   await p.waitForSelector('#results mark')
   assert(await p.locator('#results a[href$="/docs-010/"]').count())
   assert.equal(await p.locator('#results a[href$="/docs-011/"]').count(),0)
  }
  console.log(routes.length,'routes × 4 widths, accessibility, performance and bilingual checks',errors.slice(0,6))
  assert.deepEqual(errors,[])
 }finally{server.close()}
}
try{if(process.argv.includes('--cards'))await cards();else await regression()}finally{await browser.close()}
