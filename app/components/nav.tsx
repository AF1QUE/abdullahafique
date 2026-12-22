import Link from 'next/link'

const navItems = [
  { href: '/', label: 'home' },
  { href: '/blog', label: 'blog' },
]

export function Navbar() {
  return (
    <nav aria-label="Main" className="-ml-2 mb-16 flex items-start tracking-tight">
      {navItems.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="m-1 px-2 py-1 transition-colors hover:text-neutral-800 dark:hover:text-neutral-200"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
