<script lang="ts" setup>
import { useColorMode } from '#imports';
import AppNavBar from '@/components/app/nav-bar.vue';

useColorMode();

</script>

<template>
  <div class="w-full h-full flex flex-1 flex-col bg-page">
    <app-nav-bar />
    <div class="w-full h-full pt-12">
      <div class="max-w-md w-full mx-auto">
        <nuxt-page />
      </div>
    </div>
  </div>
</template>
