<script lang="ts" setup>
import { useAsyncData } from '#app';
import { computed, queryCollection } from '#imports';
import { useRoute } from 'vue-router';

const route = useRoute();
const { data } = useAsyncData(async () => await queryCollection('post').path(route.path).first());
const references = computed(() => data.value?.references ?? []);
</script>

<template>
  <div class="w-full">
    <h2 id="references">References</h2>
    <ol>
      <nuxt-link v-for="reference of references" :key="reference.id" :to="reference.doi">
        <li>
          {{ reference.title }}
        </li>
      </nuxt-link>
    </ol>
  </div>
</template>