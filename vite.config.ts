import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [svelte()],
  // Relative asset URLs, so one build works both at iestin.github.io/stardew-crops/
  // and behind the Cloudflare Worker at iestin.com/p/stardew-crops/.
  base: './',
})
