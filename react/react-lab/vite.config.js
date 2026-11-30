import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Built into /react-lab in my portfolio repo. I use HashRouter in main.jsx,
// so routes like #/state still work on GitHub Pages (no server rewrites there).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: '../../react-lab',
    emptyOutDir: true,
  },
})
