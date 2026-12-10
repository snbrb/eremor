import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  css: {
    // Material Tailwind v3 beta emits an invalid selector (data-slot=icon);
    // skip it instead of failing the production build.
    lightningcss: { errorRecovery: true },
  },
})
