import type { Metadata } from 'next'
import { BlogPosts } from './components/posts'
import { site } from './site'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': '/rss' },
  },
}

export default function Page() {
  return (
    <section className="pb-8">
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        {site.name}
      </h1>
      <p className="mb-8">
        Hi, I’m Afique, a 27-year-old founder living in Dhaka. Here, I write
        about what I’m building and what I learn along the way.
      </p>
      <BlogPosts limit={3} label="Recent posts" />
    </section>
  )
}
