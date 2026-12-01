import { mount } from 'svelte'
import '@fontsource/jersey-10'
import '@fontsource/vt323'
import './app.css'
import App from './App.svelte'

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
