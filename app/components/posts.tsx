import Link from 'next/link'
import { formatDate, getBlogPosts } from '../blog/utils'

export function BlogPosts({
  limit,
  label = 'Blog posts',
}: {
  limit?: number
  label?: string
}) {
  const posts = getBlogPosts().slice(0, limit)

  if (posts.length === 0) {
    return <p>No posts yet.</p>
  }

  return (
    <ul
      aria-label={label}
      className="grid gap-y-4 md:grid-cols-[minmax(100px,max-content)_minmax(0,1fr)] md:gap-x-2"
    >
      {posts.map(({ slug, metadata }) => (
        <li key={slug} className="md:col-span-full md:grid md:grid-cols-subgrid">
          <Link
            className="flex flex-col md:col-span-full md:grid md:grid-cols-subgrid"
            href={`/blog/${slug}`}
          >
            <time
              className="text-neutral-600 tabular-nums dark:text-neutral-400"
              dateTime={metadata.publishedAt}
            >
              {formatDate(metadata.publishedAt)}
            </time>
            <span className="tracking-tight text-neutral-900 dark:text-neutral-100">
              {metadata.title}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
