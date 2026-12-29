import release from '../../release.json'
import {assets} from '../../data/lab.json'
export function GET(){
 const root=import.meta.env.BASE_URL
 return Response.json({...release,labFiles:assets.map(a=>({...a,url:root+'files/'+a.name})),feeds:[root+'rss.xml',root+'en/rss.xml']})
}
