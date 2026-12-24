import { getCollection, type CollectionEntry } from 'astro:content';

export const AUTHOR = { first: 'Mahdy', last: 'Muzzammil' };
export const SITE_TITLE = `${AUTHOR.first} ${AUTHOR.last}`;
export const SITE_DESCRIPTION = 'Research notes on mechanistic interpretability.';

/** Published posts, newest first. Drafts are never included. */
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id),
  );
}

export const postUrl = (post: CollectionEntry<'posts'>) => `/posts/${post.id}/`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

export const readingMinutes = (body = '') =>
  Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));

/** BibTeX entry shown under "Cite this post". */
export function citation(post: CollectionEntry<'posts'>) {
  const year = post.data.date.getUTCFullYear();
  const skip = new Set(['a', 'an', 'the', 'my', 'what', 'which', 'how', 'why', 'on', 'in', 'of']);
  const words = post.id.split('-');
  const word = words.find((w) => !skip.has(w)) ?? words[0];
  const lines = [''];
  for (const w of post.data.title.replace(/[&%#_$]/g, '\\$&').split(/\s+/)) {
    const line = lines[lines.length - 1];
    if (line && line.length + w.length + 1 > 40) lines.push(w);
    else lines[lines.length - 1] = line ? `${line} ${w}` : w;
  }
  return `@misc{${AUTHOR.last.toLowerCase()}${year}${word},
  author = {${AUTHOR.last}, ${AUTHOR.first}},
  title  = {${lines.join('\n            ')}},
  year   = {${year}}
}`;
}
