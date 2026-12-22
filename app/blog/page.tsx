import type { Metadata } from 'next'
import { BlogPosts } from '../components/posts'
import { site } from '../site'

export const metadata: Metadata = {
  title: 'Blog',
  description: `Browse articles and notes by ${site.name}.`,
  alternates: {
    canonical: '/blog',
    types: { 'application/rss+xml': '/rss' },
  },
}

export default function Page() {
  return (
    <section className="pb-4">
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        My Blog
      </h1>
      <BlogPosts />
    </section>
  )
}
