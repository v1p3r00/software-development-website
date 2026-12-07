# Articles

Each article is a folder with one Markdown file per language:

```
src/content/articles/
  how-long-does-a-web-app-take/   ← the folder name is the URL: /articles/how-long-does-a-web-app-take/
                                    (Hungarian: /hu/articles/how-long-does-a-web-app-take/)
    en.md
    hu.md                         ← optional; readers fall back to the other language
```

Start by copying `_template/` (folders starting with `_` are ignored) and
renaming it. Each file begins with frontmatter:

```
---
title: How long does a custom web app take?
description: One or two sentences, about 150 characters. Used in search results and link previews.
date: 2026-10-15
updated: 2026-11-02
tags: [web apps, planning]
image: /articles/how-long-does-a-web-app-take/share.jpg
draft: true
---
```

- `date` is `YYYY-MM-DD`, optionally with a time (`YYYY-MM-DD HH:MM`); the list is
  sorted newest first, and the time decides the order of articles from the same day
  (an article without a time counts as the start of that day).
- `updated`, `tags` and `image` are optional.
- `image` is the picture shown when the article is shared (Facebook, LinkedIn,
  X, Messenger…): 1200×630 px, saved as `public/articles/<slug>/share.jpg`. Without
  it, the site's general card (`public/og.png`) is used. The Hungarian version can
  have its own (`share-hu.jpg`, set in `hu.md`); if `hu.md` has none, it uses the
  English one.
- `cover` is an optional photo for the site's own pages: the front page, the
  archive and the top of the article. Use a picture with no text in it (the share
  picture has the title printed on it, so it is not shown on the site). Landscape,
  at least 1600 px wide, saved as `public/articles/<slug>/photo.jpg`. Without it,
  the article is listed as text only.
- `draft: true` shows the article in `npm run dev` only. Remove it to publish.

The body is ordinary Markdown: `##` headings, lists, links, **bold**, `code`,
fenced code blocks, quotes, tables and images (put images in
`public/articles/<slug>/` and link them as `/articles/<slug>/picture.jpg`).

On build, every published article gets its own page with the right title,
description and preview tags, and is added to `sitemap.xml`.
