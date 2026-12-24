import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.url().or(z.literal('')).nullish();

// Drops drafts while loading. Filtering later would still publish their images.
function withoutDrafts(loader: Loader): Loader {
  return {
    ...loader,
    load: (context) => {
      const { store } = context;
      return loader.load({
        ...context,
        store: {
          ...store,
          set: (entry) => {
            if (!entry.data.draft) return store.set(entry);
            store.delete(entry.id);
            return false;
          },
        },
      });
    },
  };
}

const posts = defineCollection({
  loader: withoutDrafts(glob({ base: './src/content/posts', pattern: '*/index.md' })),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      summary: z.string().min(1),
      type: z.enum(['Hypothesis', 'Finding', 'Negative result', 'Replication', 'Method note']),
      date: z.coerce.date(),
      code: link,
      cover: image().optional(),
      draft: z.boolean().default(false),
    }),
});

const about = defineCollection({
  loader: glob({ base: './src/content', pattern: 'about.md' }),
  schema: z.object({
    email: z.email().or(z.literal('')).nullish(),
    github: link,
    cv: link,
    scholar: link,
  }),
});

export const collections = { posts, about };
