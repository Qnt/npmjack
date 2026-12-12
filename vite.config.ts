import { defineConfig } from 'vite'
import netlify from '@netlify/vite-plugin-tanstack-start'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const config = defineConfig(({ command }) => ({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [tailwindcss(), tanstackStart(), command === 'build' && netlify(), viteReact()],
}))

export default config
