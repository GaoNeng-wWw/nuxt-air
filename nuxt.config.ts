import ref from './app/markdown-plugin/ref.ts';
import SiteSchema from './app/config/site-schema.ts';
import Site from './app/config/site.ts';

export default defineNuxtConfig({
  modules: ['@nuxt/content', '@unocss/nuxt', '@nuxtjs/i18n', '@vueuse/nuxt/module', '@nuxt/eslint', '@nuxt/fonts', '@nuxtjs/robots', '@nuxtjs/sitemap', 'nuxt-schema-org', 'nuxt-seo-utils', 'nuxt-site-config', 'nuxt-og-image'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/reset.css', '~/assets/token.css'],
  app:{
    head:{
      titleTemplate: '%s'
    }
  },
  imports: {
    autoImport: false,
  },
  fonts: {
    families: [
      {
        name: 'Noto Sans SC',
        provider: 'fontsource',
        weights: [400, 500, 700],
        subsets: ['latin', 'chinese-simplified'],
        global: true,
      }
    ]
  },
  i18n: {
    locales: [{
      code: 'zh-CN',
      language: 'zh-CN',
      name: '简',
      shortCode: 'zh'
    }, {
      code: 'en-US',
      language: 'en-US',
      name: 'EN',
      shortCode: 'en'
    }],
    strategy: 'no_prefix'
  },
  content: {
    build: {
      markdown: {
        highlight: {
          theme: 'github-dark',
        },
        remarkPlugins: {
          'remark-math': {},
          remarkRef: {
            instance: ref
          },
        },
        rehypePlugins: {
          'rehype-katex': {},
        },
      }
    },
  },
  vite: {
    ssr: {
      external: ['yaml'],
    },
  },
  schemaOrg: SiteSchema,
  site: Site.site
});