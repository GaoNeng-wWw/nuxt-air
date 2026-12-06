<script lang="ts" setup>
import { defineOgImage } from '#imports';
import PostList from '@/components/app/post-list/index.vue';

defineOgImage('Default.takumi');
</script>

<template>
  <div class="w-full h-full">
    <post-list />
  </div>
</template>