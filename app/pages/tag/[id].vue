<script lang="ts" setup>
import PostList from '@/components/app/post-list/index.vue';
</script>
<template>
  <div class="w-full">
    <post-list :tag="$route.params.id" />
  </div>
</template>

<style scoped></style>
