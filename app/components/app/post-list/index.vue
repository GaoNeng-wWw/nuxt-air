<script lang="ts" setup>
import { vElementVisibility } from '@vueuse/components';
import { usePosts } from '@/composables';

const { tag } = defineProps<{
  tag?: string
}>();

const { posts, next, done } = usePosts({
  size: 20,
  tag
});

const i18nLabel: Record<string, string> = {
  'zh': '中文',
  'en': 'ENG',
};

</script>

<template>
  <div class="w-full">
    <TransitionGroup
      enter-active-class="transition duration-300 ease-in-out"
      leave-active-class="transition duration-300 ease-in-out"
      enter-from-class="transform-translate-y-4 opacity-0"
      enter-to-class="transform-translate-y-0 opacity-100">
      <nuxt-link
        v-for="post, idx in posts"
        :key="post.path"
        class="block"
        :to="post.path"
        :style="{
          '--delay': `${((idx % 20)) * 50}ms`,
          transitionDelay: `var(--delay)`
        }"
        >
        <div class="text-lg text-ink flex justify-between">
          <div>
            <span class="font-sans">{{ post.title }}</span>
            <div class="text-xs text-muted">{{ post.date }}</div>
          </div>
          <div class="w-fit flex gap-2 text-sm">
            <div v-for="lang in post.lang" :key="lang" class="text-muted">
              {{ i18nLabel[lang] }}
            </div>
          </div>
        </div>
      </nuxt-link>

    </TransitionGroup>
    <div v-if="!done" v-element-visibility="() => next()" />
  </div>
</template>