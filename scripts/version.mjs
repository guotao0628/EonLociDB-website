import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const json=path=>JSON.parse(readFileSync(path,'utf8'))
const release=json('src/release.json')
assert.equal(release.websiteVersion,json('package.json').version,'Site versions differ')
assert.match(release.websiteVersion,/^\d+\.\d+\.\d+$/)
assert.match(release.databaseVersion,/^\d+\.\d+\.\d+-alpha\.\d+$/)
assert.match(release.databaseCommit,/^[a-f0-9]{40}$/)
assert.equal(release.stage,'alpha')
assert.equal(release.packages.length,1)
assert.match(release.packages[0].sha256,/^[a-f0-9]{64}$/)
assert(release.packages[0].url.includes('/v'+release.databaseVersion+'/'))
if(process.argv.includes('--remote')){
 const options={signal:AbortSignal.timeout(30000)}
 let manifest
 try{
  const raw='https://raw.githubusercontent.com/guotao0628/EonLociDB/'+release.databaseCommit+'/Cargo.toml'
  const response=await fetch(raw,{signal:AbortSignal.timeout(10000)})
  assert(response.ok,'Cannot retrieve raw Cargo.toml')
  manifest=await response.text()
 }catch{
  console.warn('Raw endpoint unavailable, checking the same commit via GitHub Contents API')
  const response=await fetch('https://api.github.com/repos/guotao0628/EonLociDB/contents/Cargo.toml?ref='+release.databaseCommit,options)
  assert(response.ok,'Cannot retrieve pinned Cargo.toml')
  const file=await response.json()
  assert.equal(file.encoding,'base64')
  manifest=Buffer.from(file.content,'base64').toString('utf8')
 }
 const workspace=manifest.split('[workspace.package]')[1]?.split(/^\[/m)[0]
 assert.equal(workspace?.match(/^version\s*=\s*"([^"]+)"/m)?.[1],release.databaseVersion,'Database versions differ')
}
console.log('Website',release.websiteVersion,'database baseline',release.databaseVersion,release.databaseCommit.slice(0,7))
