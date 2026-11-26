import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Served from https://atharv1414.github.io/ (a user site), so the base path is the root.
export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom', setupFiles: './tests/setup.js', include: ['tests/**/*.test.{js,jsx}'] },
})
