import ref from './app/markdown-plugin/ref.ts';
export default defineNuxtConfig({
  modules: ['@nuxt/content', '@unocss/nuxt', '@nuxtjs/i18n', '@vueuse/nuxt/module', '@nuxt/eslint', '@nuxt/fonts'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/reset.css', '~/assets/token.css', '@fontsource/noto-sans-sc', '@fontsource-variable/noto-sans-sc'],
  imports: {
    autoImport: false,
  },
  fonts: {
    families: [
      { name: 'Noto Sans SC Variable', provider: 'fontsource', global: true },
      { name: 'Noto Sans SC', provider: 'fontsource', global: true }
    ]
  },
  i18n:{
    locales:[{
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
  content:{
    build:{
      markdown:{
        highlight:{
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
  }
});