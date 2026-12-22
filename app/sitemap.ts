import type { MetadataRoute } from 'next'
import { getBlogPosts } from './blog/utils'
import { site } from './site'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts().map(({ slug, metadata }) => ({
    url: `${site.url}/blog/${slug}`,
    lastModified: metadata.publishedAt,
  }))

  return [
    { url: `${site.url}/` },
    { url: `${site.url}/blog` },
    ...posts,
  ]
}
