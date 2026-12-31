// @ts-check
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://ivann.net',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
})
