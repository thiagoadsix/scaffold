import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import electron from 'vite-plugin-electron/simple'

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    !process.env.VITEST &&
      electron({
        main: {
          entry: 'electron/main.ts'
        },
        preload: {
          input: 'electron/preload.ts'
        },
        renderer: command === 'serve' ? undefined : {}
      })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  build: {
    rollupOptions: {
      external: ['electron']
    }
  }
}))
