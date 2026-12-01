import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [svelte()],
  // The app lives at iestin.com/p/stardew-crops/, so asset URLs need this prefix.
  base: '/p/stardew-crops/',
})
