import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,copyFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {tmpdir} from 'node:os'
import {mkdtempSync} from 'node:fs'
import {join,resolve} from 'node:path'
import assert from 'node:assert/strict'
const release=JSON.parse(readFileSync('src/release.json'))
const sha=release.labCommit
const repo=resolve(process.argv[2]||'../database')
const git=(...args)=>execFileSync('git',['-C',repo,...args])
const source=path=>git('show',sha+':'+path).toString()
const dir=mkdtempSync(join(tmpdir(),'eonloci-lab-'))
const out='public/files/'
mkdirSync(out,{recursive:true})
const alphaCli=git('show',release.databaseCommit+':apps/eonloci-cli/src/main.rs').toString()
const help=alphaCli.match(/println!\("(eonloci-cli \[--db[\s\S]*?)"\);/)[1]
writeFileSync('src/data/cli.json',JSON.stringify({commit:release.databaseCommit,help},null,2)+'\n')
const domain=source('crates/eonloci-domain/src/lib.rs')
const cli=source('apps/eonloci-cli/src/main.rs')
const contract=source('docs/DATA_AND_API.md')
const rows=Array.from(cli.matchAll(/\('([A-Z])', \[(\d+), (\d+)\], (\d+), (?:Some\((\d+)\)|None)\)/g),m=>m.slice(1))
assert.equal(rows.length,7)
writeFileSync(out+'rain.csv','station,x,y,hour,mm\n'+rows.map(r=>r.join(',')).join('\n')+'\n')
writeFileSync(join(dir,'domain.rs'),domain)
copyFileSync('lab/engine.rs',join(dir,'engine.rs'))
writeFileSync(join(dir,'fixture.rs'),"static DATA: [Reading; 7] = [\n"+rows.map(([id,x,y,h,mm])=>
 "Reading { station:'"+id+"', cell:["+x+","+y+"],hour:"+h+",rain_mm:"+(mm?'Some('+mm+')':'None')+" }").join(',\n')+'];')
execFileSync('rustc',['--edition=2024','--crate-type=cdylib','--target=wasm32-unknown-unknown','-O','-C','panic=abort','-C','strip=symbols','--remap-path-prefix',dir+'=lab',join(dir,'engine.rs'),'-o',out+'engine.wasm'])
for(const f of ['bench.mjs','check.py','Dockerfile'])writeFileSync(out+f,readFileSync('lab/'+f,'utf8').replaceAll('\r\n','\n'))
for(const f of ['LICENSE','NOTICE'])writeFileSync(out+f,source(f))
writeFileSync(out+'source.zip',git('archive','--format=zip',sha))
const signatures=Array.from(domain.matchAll(/pub (?:struct \w+ \{[^}]+\}|fn [^{]+)/g),m=>m[0].trim())
const usage=cli.match(/Usage: (.*?)"/)[1]
const tools=contract.split('\n').filter(l=>l.startsWith('| P0 |')).flatMap(l=>{
 const [, , ,http,names,scope]=l.split('|').map(x=>x.trim())
 return names.split('、').filter(n=>/^[a-z_]+$/.test(n)).map((name,i)=>({name,http:http.split('，')[i],scope:scope.split(' ')[0]}))
})
assert.equal(tools.length,4)
assert.equal(signatures.length,3)
const api={commit:sha,compiler:execFileSync('rustc',['-V']).toString().trim(),signatures,usage,plannedMcp:tools}
writeFileSync(out+'reference.json',JSON.stringify(api,null,2)+'\n')
const bench=JSON.parse(execFileSync(process.execPath,[out+'bench.mjs']))
writeFileSync(out+'results.json',JSON.stringify({...bench,commit:sha},null,2)+'\n')
const files=['source.zip','engine.wasm','rain.csv','bench.mjs','results.json','reference.json','Dockerfile','check.py','LICENSE','NOTICE']
const assets=files.map(name=>{
 const bytes=readFileSync(out+name)
 return {name,size:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')}
})
writeFileSync(out+'SHA256SUMS',assets.map(a=>a.sha256+'  '+a.name+'\n').join(''))
writeFileSync('src/data/lab.json',JSON.stringify({api,bench,assets,rows},null,2)+'\n')
console.log(api,bench)
