import { defineCollection, defineContentConfig, z } from '@nuxt/content';

export default defineContentConfig({
  collections: {
    post: defineCollection({
      type: 'page',
      source: '**/*.md',
      schema: z.object({
        key: z.string(),
        tags: z.array(z.string()),
        lang: z.array(z.string()),
        date: z.string(),
        inList: z.boolean(),
        image: z.string(),
        references: z.array(
          z.object({
            id: z.string(),
            title: z.string(),
            doi: z.string(),
          }),
        ),
      })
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
    index: defineCollection({
      type: 'data',
      source: 'index.yaml',
      schema: z.object({
        post: z.object({
          id: z.string(),
          tags: z.string().array(),
          lang: z.string().array()
        }).array()
      })
    })
  },
});