# Abdullah Al Afique

Personal website and blog built with Next.js and the [Vercel Portfolio Starter Kit](https://vercel.com/templates/next.js/portfolio-starter-kit).

## Run locally

Use Node.js 20.9 or later and pnpm 9.14.2.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Run `pnpm build` to verify a production build and `pnpm start` to serve it locally.

## Write a post

Add a file such as `app/blog/posts/my-new-post.mdx`. The filename becomes the URL slug, so use lowercase words separated by hyphens. Start the file with these fields, followed by the post body in Markdown or MDX.

```mdx
---
title: "My new post"
publishedAt: "2026-12-22"
summary: "A short description for the blog index and RSS feed."
---

Write the post here. Use level-two headings for sections.
```

Posts are ordered by publication date. To use a custom social preview for a post, add an optional `image` field with an absolute URL or a site-relative path such as `/images/my-post.png`.

## Configure the public URL

Set `SITE_URL` to the site's origin in the production environment before building. This is used for canonical links, social previews, `/rss`, and `/sitemap.xml`. If unset, the site uses Vercel's production hostname when available and `http://localhost:3000` otherwise. Vercel preview pages include a `noindex` directive.
