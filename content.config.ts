import { defineCollection, defineContentConfig, z } from '@nuxt/content';

export default defineContentConfig({
  collections: {
    post: defineCollection({
      type: 'page',
      source: 'post/**/*.*.md',
    }),
    tags: defineCollection({
      type: 'data',
      source: 'tags.yaml',
      schema: z
        .object({
          id: z.string(),
          zh: z.string(),
          en: z.string(),
        })
        .array(),
    }),
  },
});