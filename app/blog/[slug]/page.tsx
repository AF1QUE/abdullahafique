import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CustomMDX } from '../../components/mdx'
import { site } from '../../site'
import { formatDate, getBlogPosts } from '../utils'

type BlogPageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }))
}

async function getPost(params: BlogPageProps['params']) {
  const { slug } = await params
  const post = getBlogPosts().find((entry) => entry.slug === slug)
  if (!post) notFound()
  return post
}

function getPostImage(title: string, image?: string) {
  return new URL(image || `/og?title=${encodeURIComponent(title)}`, site.url).href
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug, metadata } = await getPost(params)
  const { title, summary: description, publishedAt: publishedTime, image } = metadata
  const url = `/blog/${slug}`
  const socialImage = getPostImage(title, image)

  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: { 'application/rss+xml': '/rss' },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      siteName: site.name,
      publishedTime,
      url,
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage],
    },
  }
}

export default async function Blog({ params }: BlogPageProps) {
  const { slug, metadata, content } = await getPost(params)
  const { title, summary, publishedAt, image } = metadata
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    datePublished: publishedAt,
    description: summary,
    image: getPostImage(title, image),
    url: `${site.url}/blog/${slug}`,
    author: { '@type': 'Person', name: site.name },
  }

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <header className="mb-8">
        <h1 className="title text-2xl font-semibold tracking-tighter">{title}</h1>
        <time
          className="mt-2 block text-sm text-neutral-600 dark:text-neutral-400"
          dateTime={publishedAt}
        >
          {formatDate(publishedAt)}
        </time>
      </header>
      <div className="prose flow-root">
        <CustomMDX source={content} />
      </div>
    </article>
  )
}
