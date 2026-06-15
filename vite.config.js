import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev
export default defineConfig({
  plugins: [
    react({
      // Explicitly tells Vite to process JSX syntax across both .js and .jsx files
      include: /\.(jsx|js)$/,
    })
  ]
})
