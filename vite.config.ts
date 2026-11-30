import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [svelte()],
  // GitHub Pages serves project sites from /<repo-name>/, so asset URLs need this prefix.
  base: '/stardew-crops/',
})
