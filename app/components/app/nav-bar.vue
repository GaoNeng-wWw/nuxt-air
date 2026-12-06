<script lang="ts" setup>
import { motion } from 'motion-v';
import { computed, ref, useI18n, useTags } from '#imports';
import { Popover } from 'reka-ui/namespaced';
import { useRoute } from 'vue-router';

const { i18nTag } = useTags();
const router = useRoute();

const route = useRoute();

const { t } = useI18n({ useScope: 'locale' });

const isTagActive = computed(() => route.path.startsWith('/tag/'));
const inPostPage = computed(() => router.path.includes('post'));
const show = ref(false);
let timer: string | number | NodeJS.Timeout | null | undefined = null;

const onMouseEnter = () => {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  show.value = true;
};
const onMouseLeave = () => {
  if (timer) {
    return;
  }
  timer = setTimeout(() => {
    show.value = false;
  }, 200);
};

</script>

<template>
  <motion.div class="w-full sticky top-10 flex items-center z-300">
    <motion.div class="relative max-w-2xl min-w-[200px] w-full flex mx-auto items-center data-[in-post-page=true]:justify-center" :data-in-post-page="inPostPage">
      <motion.div
        v-if="inPostPage"
        class="
          ml-0 w-10 h-8 rounded-full bg-primary/10 font-sans border border-solid border-primary/20 flex items-center justify-center text-ink backdrop-blur-md
          absolute left-0
        "
        :initial="{ scale: 0 }"
        :animate="{ scale: 1 }" 
        @click="$router.back()"
      >
        <div class="i-material-symbols:arrow-back-ios-new size-4" />
      </motion.div>
      <motion.nav
        layout
        :data-in-post-page="inPostPage"
        class="
          w-fit rounded-full px-3 py-2 text-ink bg-primary/10 font-sans gap-5
          border border-solid border-primary/20 flex items-center justify-center shrink-0 grow-0
          mx-auto backdrop-blur-md
        "
      >
        <nuxt-link to="/" class="text-ink/60" active-class="text-ink!">
          {{ t('home') }}
        </nuxt-link>
        <Popover.Root :open="show" class="group">
          <Popover.Trigger as-child @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">
            <button class="border-none bg-transparent transition-colors" :class="isTagActive ? 'text-ink' : 'text-ink/60'">
              {{ t('category') }}
            </button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              class="
                text-ink bg-primary/5 min-w-[var(--reka-popover-trigger-width)] flex justify-center px-3 py-2
                rounded-md border border-primary/20 backdrop-blur-md
              " :side-offset="16" @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">
              <ul>
                <li>
                  <nuxt-link
                    v-for="[id, name] of Object.entries(i18nTag)" :key="id"
                    class="cursor-pointer block w-full text-ink/60 font-bold transition duration-200 ease-in-out hover:text-ink"
                    :to="`/tag/${id}`" active-class="text-ink!">
                    {{ name }}
                  </nuxt-link>
                </li>
              </ul>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </motion.nav>
    </motion.div>
  </motion.div>
</template>

<i18n lang="json">
{
  "en": {
    "home": "Home",
    "category": "Category"
  },
  "zh": {
    "home": "首页",
    "category": "分类"
  }
}
</i18n>