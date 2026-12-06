<script lang="ts" setup>
import { useColorMode, useI18n } from '#imports';
import AppNavBar from '@/components/app/nav-bar.vue';
import siteSchema from './config/site-schema';

useColorMode();

const { t } = useI18n({ useScope: 'local' });
</script>

<template>
  <div class="w-full h-100dvh flex flex-1 flex-col bg-page px-3 overflow-auto scrollbar-gutter-both">
    <app-nav-bar />
    <div class="w-full pt-16 flex flex-col flex-1">
      <div class="max-w-2xl w-full mx-auto flex-1">
        <nuxt-page />
      </div>
      <footer class="text-ink/60 max-w-2xl mx-auto py-4">
        <p class="flex flex-wrap items-center gap-x-1 text-sm leading-relaxed">
          <span>{{ t('copyright', { name: siteSchema.identity.name }) }}</span>
          <a
            class="whitespace-nowrap underline decoration-1 underline-offset-2 decoration-ink/30 transition-colors hover:decoration-ink"
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans"
            rel="license noopener noreferrer"
            target="_blank">CC BY-NC-SA 4.0</a>
        </p>
      </footer>
    </div>
  </div>
</template>

<i18n lang="json">
{
  "en": {
    "copyright": "© 2026 {name} Content on this site is licensed under"
  },
  "zh": {
    "copyright": "© 2026 {name} 本站内容采用"
  }
}
</i18n>