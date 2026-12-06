<script lang="ts" setup>
import { defineOgImage } from '#imports';
import PostList from '@/components/app/post-list/index.vue';
import { useRoute } from 'vue-router';

const route = useRoute();

defineOgImage(
  'Default.takumi',
  {
    title: ()=>`${route.params.id[0]?.toUpperCase()}${route.params.id.slice(1)}`
  }
);


</script>
<template>
  <div class="w-full">
    <post-list :tag="$route.params.id" />
  </div>
</template>

<style scoped></style>
