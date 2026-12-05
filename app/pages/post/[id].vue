<script lang="ts" setup>
import { useAsyncData } from '#app';
import { queryCollection } from '#imports';
import { useRoute } from 'vue-router';

const route = useRoute();
const {data} = await useAsyncData(route.path, () => {
  return queryCollection('post')
    .path(route.path)
    .first();
});

</script>

<template>
  <div class="w-full">
    <content-renderer
      v-if="data"
      :value="data.body"
      :data="data"
      class="max-w-full! prose prose-headings:no-underline prose-a:no-underline dark:prose-invert"
    />
  </div>
</template>