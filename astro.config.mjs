import {indexSite} from './scripts/index-site.mjs'
import {defineConfig} from 'astro/config';
import vue from '@astrojs/vue';
const url=new URL(process.env.SITE_URL||'https://guotao0628.github.io/EonLociDB-website/')
if(url.protocol!=='https:'||!url.pathname.endsWith('/')||url.search||url.hash||url.username||url.password)throw Error('Use a clean HTTPS site URL ending with /')
if(process.env.PUBLIC_STATS_ENDPOINT && new URL(process.env.PUBLIC_STATS_ENDPOINT).protocol!=='https:')throw Error('Page counter requires HTTPS')
export default defineConfig({
  site: url.origin,
  base: url.pathname,
  output: 'static',
  trailingSlash: 'always',
  integrations: [vue(),{name:'site-search',hooks:{'astro:build:done':({dir})=>indexSite(dir)}}]
});
