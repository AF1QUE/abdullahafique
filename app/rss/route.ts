import { getBlogPosts } from '../blog/utils'
import { site } from '../site'

export const dynamic = 'force-static'

const xmlEntities = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
}

function escapeXml(text: string) {
  return text.replace(/[&<>"']/g, (match) => xmlEntities[match as keyof typeof xmlEntities])
}

export function GET() {
  const items = getBlogPosts()
    .map(({ slug, metadata }) => {
      const url = escapeXml(`${site.url}/blog/${slug}`)
      return `<item>
      <title>${escapeXml(metadata.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(metadata.summary)}</description>
      <pubDate>${new Date(metadata.publishedAt).toUTCString()}</pubDate>
    </item>`
    })
    .join('\n    ')

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)}</title>
    <link>${escapeXml(site.url)}/</link>
    <description>${escapeXml(site.description)}</description>
    <atom:link href="${escapeXml(site.url)}/rss" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`

  return new Response(feed, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
