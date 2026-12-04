import { computed, queryCollection, reactive, useI18n } from '#imports';

export type RawTag = {
  id: string;
} & Record<string, string>;
export type Tag = {
  [id: string]: Record<string, string>;
};

const mergeRawTag = (tags: RawTag[]): Tag => {
  return tags
    .map((r) => {
      return {
        [r.id]: r as Record<string, string>,
      };
    })
    .reduce((pre, cur) => {
      return {
        ...pre,
        ...cur,
      };
    }, {});
};

export const useTags = () => {
  const tags: Tag = reactive({});
  const { locale, localeProperties } = useI18n();
  queryCollection('tags')
    .all()
    .then((resp) => resp.flatMap((resp) => resp.meta.body as RawTag[]))
    .then((data) => {
      Object.assign(tags, mergeRawTag(data));
    });
  const i18nTag = computed(() => {
    return Object.entries(tags)
      .map((t) => {
        const [id, map] = t;
        return {
          [id]: map[localeProperties.value.shortCode as string]
        }
      })
      .reduce((pre,cur) => {
        return {
          ...pre,
          ...cur
        }
      }, {});
  })
  return { tags, i18nTag };
};