import { site } from '../site'

const links = [
  { href: site.facebookUrl, label: 'facebook' },
]

export default function Footer() {
  return (
    <footer className="pt-8 pb-16 text-neutral-600 dark:text-neutral-300">
      <ul className="flex flex-col gap-2 md:flex-row md:gap-4">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a
              className="flex items-center gap-2 transition-colors hover:text-neutral-800 dark:hover:text-neutral-100"
              href={href}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M2.071 11.349 1.008 10.241 9.202 1.989H2.838V.455h8.006v8.006H9.46V2.907L2.071 11.349Z"
                  fill="currentColor"
                />
              </svg>
              <span className="h-7">{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8">© 2026 All Rights Reserved</p>
    </footer>
  )
}
