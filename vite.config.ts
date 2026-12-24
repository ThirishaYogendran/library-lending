/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site from /library-lending/, so every file path must start with it.
  base: '/library-lending/',
  // Settings for Vitest (the test runner used by "npm test").
  test: {
    environment: 'jsdom', // a pretend browser, so components can be rendered
    setupFiles: './src/test/setup.ts',
    css: false,
  },
})
