# Mahdy Muzzammil's research blog

Run `npm install` once, then `npm run dev` and open the address it prints.

## Writing a post

Make a folder in `src/content/posts/`. Its name becomes the address:
`src/content/posts/my-post/index.md` is served at `/posts/my-post/`.
Put images in the same folder.

```md
---
title: Post title
summary: One line shown on the home page.
type: Finding        # Hypothesis, Finding, Negative result, Replication, Method note
date: 2026-12-24
code: https://github.com/…   # optional
cover: ./cover.png           # optional
draft: false
---

Inline math $x^2$, and display math between $$ lines.

![This text becomes the figure caption.](./chart.png)
```

Write a literal dollar sign as `\$`.

Keep unfinished posts in `drafts/`, which git ignores. A commit hook also
blocks any post marked `draft: true`, and the site skips it.

## Publishing

Pushing to `main` deploys to https://heymahdy.github.io. In the repo's
Settings, under Pages, set the source to "GitHub Actions".
