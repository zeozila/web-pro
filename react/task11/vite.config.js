import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The app lives inside my portfolio repo, so I build it into week11/task11
// and use a relative base so it works on https://zeozila.github.io/web-pro/week11/task11/
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: '../../week11/task11',
    emptyOutDir: true,
  },
})
