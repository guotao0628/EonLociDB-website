import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const json=path=>JSON.parse(readFileSync(path,'utf8'))
const release=json('src/release.json')
assert.equal(release.websiteVersion,json('package.json').version,'Site versions differ')
assert.match(release.websiteVersion,/^\d+\.\d+\.\d+$/)
assert.match(release.databaseVersion,/^\d+\.\d+\.\d+-dev\.\d+$/)
assert.match(release.databaseCommit,/^[a-f0-9]{40}$/)
assert.equal(release.stage,'development')
assert.deepEqual(release.packages,[])
if(process.argv.includes('--remote')){
 const response=await fetch('https://raw.githubusercontent.com/guotao0628/EonLociDB/'+release.databaseCommit+'/Cargo.toml',{signal:AbortSignal.timeout(20000)})
 assert(response.ok,'Cannot verify pinned Cargo.toml')
 const workspace=(await response.text()).split('[workspace.package]')[1]?.split(/^\[/m)[0]
 assert.equal(workspace?.match(/^version\s*=\s*"([^"]+)"/m)?.[1],release.databaseVersion,'Database versions differ')
}
console.log('Website',release.websiteVersion,'database baseline',release.databaseVersion,release.databaseCommit.slice(0,7))
