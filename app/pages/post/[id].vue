<script lang="ts" setup>
import { useAsyncData } from '#app';
import { defineArticle, defineOgImage, queryCollection, useSeoMeta } from '#imports';
import { useRoute } from 'vue-router';

const route = useRoute();
const {data} = await useAsyncData(route.path, () => {
  return queryCollection('post')
    .path(route.path)
    .first();
});

useSeoMeta({
  title: () => data.value?.title,
  description: () => data.value?.description,
  ogType: 'article',
  ogTitle: () => data.value?.title,
  ogDescription: () => data.value?.description,
  ogImage: () => data.value?.image,
  articlePublishedTime: () => data.value?.date,
});

defineArticle({
  headline: ()=>data.value?.title,
  description: ()=>data.value?.description,
  datePublished: ()=>data.value?.date,
});

defineOgImage('Post.takumi', {
  title: ()=>data.value?.title ?? '',
  desc: ()=>data.value?.description ?? '',
  image: ()=>data.value?.image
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