import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-03-24',
  future: {
    compatibilityVersion: 4
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()]
  },
  imports: {
    dirs: [
      'composables',
      'composables/**'    // ← this scans all subfolders
    ]
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:6001/api'
    }
  }
})