import { defineConfig } from 'astro/config';
import { rehypeHeadingIds, unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { rehypePost } from './src/lib/rehype-post.mjs';

export default defineConfig({
  site: 'https://heymahdy.github.io',
  markdown: {
    // The design shows code in a single colour.
    syntaxHighlight: false,
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, rehypeHeadingIds, rehypePost],
    }),
  },
});
