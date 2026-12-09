import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The built app is written one folder up (week13_2/), so it is live at
// https://zeozila.github.io/web-pro/week13_2/ and this source code stays visible on GitHub.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: '..',
    emptyOutDir: false, // never delete the react-app source folder
  },
})
