<script setup lang="ts">
const props = defineProps<{
  title: string;
  desc?: string;
  image?: string;
}>();
</script>

<template>
  <div
    class="
      w-full h-full flex flex-col items-center justify-center bg-page font-sans relative
    "
  >
    <div class="w-full h-full p-16 flex items-end">
      <div class="w-fit h-fit">
        <h1 class="text-white text-5xl">{{ title }}</h1>
        <p class="text-white text-2xl line-clamp-2 max-w-md mt-4">{{ desc }}</p>
      </div>
    </div>
    <div
      class="w-full h-full absolute top-0 -z-1" :style="{
      background: `linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)), url(${props.image}) center / cover`,
      backgroundRepeat: 'no-repeat'
    }" />
  </div>
</template>