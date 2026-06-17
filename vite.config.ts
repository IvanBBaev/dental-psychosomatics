import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// `base` is set to the repo name for GitHub Pages (project site) on build only;
// dev keeps serving from root.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/dental-psychosomatics/' : '/',
  plugins: [react()],
}))
