// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from 'node:url';

export default defineNuxtConfig({
  devtools: { enabled: true },

  site: {
    url: 'https://docs.heyform.net',
    name: 'HeyForm Help Center'
  },

  modules: [
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt',
    '@vueuse/nuxt',
    '@nuxt/content',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxtjs/color-mode',
    '@nuxtjs/sitemap',
  ],

  plugins: [
    './plugins/medium-zoom.client.ts',
  ],

  nitro: {
    // Raw Markdown for /llms-full.txt.
    serverAssets: [{ baseName: 'docs', dir: fileURLToPath(new URL('./content', import.meta.url)) }],
    prerender: {
      routes: ['/llms.txt', '/llms-full.txt'],
    },
  },

  image: {
    quality: 100,
    ipx: {
      sharpOptions: {
        limitInputPixels: 0,
      },
    },
  },

  icon: {
    customCollections: [
      {
        prefix: 'docs',
        dir: './assets/icons',
      },
    ],
    clientBundle: {
      includeCustomCollections: true,
    },
  },

  shadcn: {
    /**
     * Prefix for all the imported component
     */
    prefix: 'Ui',
    /**
     * Directory that the component lives in.
     * @default "./components/ui"
     */
    componentDir: './components/ui',
  },

  components: {
    dirs: [
      {
        path: './components',
        ignore: ['**/*.ts'],
      },
    ],
  },

  colorMode: {
    classSuffix: '',
  },

  css: ['@/assets/css/themes.css', '@/assets/css/docs-system.css'],

  content: {
    documentDriven: true,
    highlight: {
      theme: {
        default: 'github-light',
        dark: 'github-dark',
      },
      preload: ['json', 'js', 'ts', 'html', 'css', 'vue', 'diff', 'shell', 'markdown', 'yaml', 'bash', 'ini'],
    },
    navigation: {
      fields: ['icon'],
    },
    experimental: {
      search: {
        indexed: true,
      },
    },
  },

  typescript: {
    tsConfig: {
      compilerOptions: {
        baseUrl: '.',
      },
    },
  },

  compatibilityDate: '2026-12-31',
});