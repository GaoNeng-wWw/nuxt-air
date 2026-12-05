import { computed, queryCollection, ref, toValue } from '#imports';
import type { MaybeRefOrGetter } from 'vue';

export type UsePostsOptions = {
  tag?: string;
  size: number;
}

export type Post = {
  id: string;
  title: string;
  lang: string[];
  path: string;
  date: string;
}

export const usePosts = (
  options: MaybeRefOrGetter<UsePostsOptions>
) => {
  const page = ref(1);
  const opt = toValue(options);
  const posts = ref<Post[]>([]);
  const loading = ref(false);
  const total = ref(-1);
  const done = computed(() => posts.value.length === total.value);
  const fetch = (page: number = 1) => {
    loading.value = true;
    let handler = queryCollection('post')
      .where('inList', '=', true)
      .skip((page - 1) * opt.size)
      .limit(opt.size);
    if (opt.tag) {
      handler = handler.where('tags', 'LIKE', `%${opt.tag}%`);
    }
    if (total.value === -1) {
      handler.count('*')
      .then((count) => { 
        total.value = count;
      });
    }
    handler.all()
      .then((postItems) => {
        console.log(postItems)
        posts.value.push(
          ...postItems.map((item) => {
            return {
              id: item.key || item.id,
              title: item.title,
              lang: item.lang,
              date: item.date,
              path: item.path
            };
          })
        );
      })
      .finally(() => {
        loading.value = false;
      });
  };
  fetch();
  const next = () => {
    if (loading.value || done.value) {
      return;
    }
    fetch(++page.value);
  };
  return {
    posts: computed(() => posts.value),
    loading: computed(() => loading.value),
    done: computed(() => done.value),
    next
  };
};