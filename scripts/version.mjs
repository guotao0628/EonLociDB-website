import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const json=path=>JSON.parse(readFileSync(path,'utf8'))
const release=json('src/release.json')
assert.equal(release.websiteVersion,json('package.json').version,'Site versions differ')
assert.match(release.websiteVersion,/^\d+\.\d+\.\d+$/)
const match=/^\d+\.\d+\.\d+(?:-(alpha|beta|rc)\.[1-9]\d*)?$/.exec(release.databaseVersion)
assert(match,'Unexpected release version')
assert.match(release.databaseCommit,/^[a-f0-9]{40}$/)
assert.equal(release.stage,match[1]??'stable')
assert.equal(release.packages.length,2)
for(const [i,pkg] of release.packages.entries()){
assert.match(pkg.sha256,/^[a-f0-9]{64}$/)
assert.equal(pkg.name,'EonLociDB-v'+release.databaseVersion+'-windows-x86_64.'+(i?'msi':'zip'))
assert.equal(pkg.url,'https://github.com/guotao0628/EonLociDB/releases/download/v'+release.databaseVersion+'/'+pkg.name)
if(process.argv.includes('--remote')){
 const repository='https://api.github.com/repos/guotao0628/EonLociDB'
 const get=async path=>{
  const response=await fetch(repository+path,{redirect:'error',signal:AbortSignal.timeout(30000),headers:process.env.GITHUB_TOKEN?{Authorization:'Bearer '+process.env.GITHUB_TOKEN}:{}})
  assert(response.ok,'GitHub verification failed '+response.status+' '+path)
  return response.json()
 }
 const [published,ref,file]=await Promise.all([get('/releases/tags/v'+release.databaseVersion),get('/git/ref/tags/v'+release.databaseVersion),get('/contents/Cargo.toml?ref='+release.databaseCommit)])
 assert.equal(ref.object.sha,release.databaseCommit)
 const asset=published.assets.find(a=>a.name===pkg.name)
 assert.equal(published.tag_name,'v'+release.databaseVersion)
 assert.equal(published.prerelease,release.stage!=='stable')
 assert(published.assets.some(a=>a.name==='EonLociDB-v'+release.databaseVersion+'-windows-x86_64-SHA256SUMS.txt'&&a.state==='uploaded'&&a.browser_download_url===pkg.checksums))
 assert( !published.draft && asset?.browser_download_url===pkg.url && asset.state==='uploaded')
 assert.equal(asset.digest,'sha256:'+pkg.sha256)
 assert.equal(asset.size,pkg.size)
 const manifest=Buffer.from(file.content,'base64').toString('utf8')
 const workspace=manifest.split('[workspace.package]')[1]?.split(/^\[/m)[0]
 assert.equal(workspace?.match(/^version\s*=\s*"([^"]+)"/m)?.[1],release.databaseVersion,'Database versions differ')
}
}
console.log('Website',release.websiteVersion,'database baseline',release.databaseVersion,release.databaseCommit.slice(0,7))
