import type {APIRoute} from 'astro'
import {sections} from '../site'
export const GET:APIRoute=({site})=>{
 const urls=['','en/'].flatMap(lang=>['',...sections.map(s=>s+'/')].map(path=>
  '<url><loc>'+new URL(import.meta.env.BASE_URL+lang+path,site).href+'</loc></url>'))
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.join('\n')+'\n</urlset>',{headers:{'Content-Type':'application/xml'}})
}
