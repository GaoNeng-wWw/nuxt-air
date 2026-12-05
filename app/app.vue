<script lang="ts" setup>
import { useColorMode } from '#imports';
import AppNavBar from '@/components/app/nav-bar.vue';

useColorMode();

</script>

<template>
  <div class="w-full min-h-full h-auto flex flex-1 flex-col bg-page px-3">
    <app-nav-bar />
    <div class="w-full h-full pt-16">
      <div class="max-w-2xl w-full mx-auto">
        <nuxt-page />
      </div>
    </div>
  </div>
</template>
