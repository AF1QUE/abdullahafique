import './global.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Navbar } from './components/nav'
import Footer from './components/footer'
import { site } from './site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: {
    types: { 'application/rss+xml': '/rss' },
  },
  openGraph: {
    siteName: site.name,
    type: 'website',
    images: ['/og'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og'],
  },
  robots: { index: site.indexable, follow: true },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="mx-4 mt-8 flex max-w-xl flex-col px-2 antialiased md:px-0 lg:mx-auto">
        <Navbar />
        <main className="min-w-0">{children}</main>
        <Footer facebookUrl={site.facebookUrl} />
      </body>
    </html>
  )
}
