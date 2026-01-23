// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  
  // Modules
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@vueuse/nuxt'
  ],

  // TypeScript
  typescript: {
    strict: true,
    typeCheck: true
  },

  // CSS
  css: ['~/assets/css/main.css'],
  
  // App configuration
  app: {
    head: {
      title: 'NursNook - Healthcare Social Platform for Nursing Professionals',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Healthcare-compliant social platform connecting nursing professionals worldwide through digital community and local events.' },
        { name: 'keywords', content: 'nursing, healthcare, social network, professional community, medical, nurses' },
        { name: 'author', content: 'NursNook, Inc.' },
        { property: 'og:title', content: 'NursNook - Healthcare Social Platform' },
        { property: 'og:description', content: 'Connect with nursing professionals worldwide' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  // Runtime config
  runtimeConfig: {
    // Private keys (only available on server-side)
    jwtSecret: process.env.JWT_SECRET,
    databaseUrl: process.env.DATABASE_URL,
    nextAuthSecret: process.env.NEXTAUTH_SECRET,
    
    // Public keys (exposed to client-side)
    public: {
      apiUrl: process.env.API_URL || '/api',
      appName: 'NursNook'
    }
  },

  // Server middleware
  serverMiddleware: [
    '~/server/api/auth/[...nextauth].ts'
  ],

  // Nitro configuration
  nitro: {
    experimental: {
      wasm: true
    }
  },

  // Build configuration
  build: {
    transpile: ['@headlessui/vue']
  },

  // PostCSS (for TailwindCSS)
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  },

  // Compatibility
  compatibility: {
    date: true
  }
})
