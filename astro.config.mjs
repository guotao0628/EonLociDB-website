import {defineConfig} from 'astro/config';
import vue from '@astrojs/vue';
export default defineConfig({
  site: 'https://guotao0628.github.io',
  base: '/EonLociDB-website/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [vue()]
});
