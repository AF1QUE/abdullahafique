'use client'

import { useSelectedLayoutSegments } from 'next/navigation'

export default function Footer({ facebookUrl }: { facebookUrl: string }) {
  const [section, slug] = useSelectedLayoutSegments()
  const showLinks = section !== 'blog' || slug === undefined

  return (
    <footer className="pt-8 pb-16 text-neutral-600 dark:text-neutral-300">
      {showLinks && (
        <a
          className="mb-8 flex w-fit items-center gap-2 transition-colors hover:text-neutral-800 dark:hover:text-neutral-100"
          href={facebookUrl}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M2.071 11.349 1.008 10.241 9.202 1.989H2.838V.455h8.006v8.006H9.46V2.907L2.071 11.349Z"
              fill="currentColor"
            />
          </svg>
          <span className="h-7">facebook</span>
        </a>
      )}
      <p>© 2026 All Rights Reserved</p>
    </footer>
  )
}
