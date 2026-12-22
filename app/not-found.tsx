import Link from 'next/link'

export default function NotFound() {
  return (
    <section>
      <h1 className="mb-4 text-3xl font-semibold tracking-tight">Page not found</h1>
      <Link href="/blog" className="underline underline-offset-4">
        Browse all posts
      </Link>
    </section>
  )
}
