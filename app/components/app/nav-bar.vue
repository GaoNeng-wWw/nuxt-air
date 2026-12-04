<script lang="ts" setup>
import { motion } from 'motion-v';
import { ref, useTags } from '#imports';
import { Popover } from 'reka-ui/namespaced';

const { i18nTag } = useTags();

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
  <motion.nav
    class="
      min-w-24 max-w-sm w-fit rounded-full px-3 py-2 text-ink bg-primary/10 font-sans gap-5
      border border-solid border-primary/20 sticky top-10 left-1/2 -translate-x-1/2 flex items-center justify-center
    ">
    <nuxt-link>
      首页
    </nuxt-link>
    <Popover.Root :open="show">
      <Popover.Trigger as-child @mouseenter="onMouseEnter" @mouseleave="onMouseLeave">
        <button class="border-none bg-transparnt">分类</button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          class="
            text-ink bg-primary/5 min-w-[var(--reka-popover-trigger-width)] flex justify-center px-3 py-2
            rounded-md border border-primary/20 backdrop-blur-md
          "
          :side-offset="16"
          @mouseenter="onMouseEnter"
          @mouseleave="onMouseLeave"
        >
          <ul>
            <li>
              <nuxt-link
                v-for="[id, name] of Object.entries(i18nTag)"
                :key="id" class="cursor-pointer block w-full text-ink/60 font-bold transition duration-200 ease-in-out hover:text-ink"
                :to="`/tag/${id}`"
                active-class="text-ink!"
              >
                {{ name }}
              </nuxt-link>
            </li>
          </ul>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  </motion.nav>
</template>