<script lang="ts" setup>
import { computed } from 'vue';
import siteSchema from '~/config/site-schema';

const props = defineProps<{
  title?: string;
  theme?: 'light' | 'dark';
}>();

const secondLine = computed(() => props.title || siteSchema.identity.jobTitle || siteSchema.identity.description);

</script>

<template>
  <div
    :data-theme="theme"
    class="
      w-full h-full flex flex-col items-center justify-center
      bg-[#0d0d0d] font-sans relative
    "
  >
    <div class="w-full h-full py-16 px-32 flex flex-col justify-center">
      <div class="w-full h-fit flex gap-8">
        <div class="size-40">
          <img :src="siteSchema.identity.image" class="size-full" />
        </div>
        <div class="w-fit h-full flex flex-col justify-between py-5">
          <h1 class="text-white text-5xl">{{ siteSchema.identity.name }}</h1>
          <p class="text-white text-4xl font-sans text-white/80" style="font-stretch: 125%;">
            {{ secondLine }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>