import { Logo } from './Logo'

const links = [
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
]

export function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-neutral-200 py-32">
      <div className="flex items-baseline gap-12">
        <Logo />
        <p className="text-caption text-neutral-400">© 2026</p>
      </div>
      <ul className="flex items-center gap-20">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="rounded-xs text-label text-neutral-500 transition-colors duration-200 ease-apple hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
