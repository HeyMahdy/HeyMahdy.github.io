import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postUrl, SITE_DESCRIPTION, SITE_TITLE } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      link: postUrl(post),
    })),
  });
}
