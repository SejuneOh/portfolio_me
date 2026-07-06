import Link from 'next/link'
import { nav, profile } from '@/lib/site'

export default function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-ink transition-colors hover:text-accent-deep"
        >
          Sejune&nbsp;Oh
        </Link>
        <div className="flex items-center gap-5 font-mono text-[13px] text-ink-soft">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="transition-colors hover:text-accent-deep">
              {n.label}
            </Link>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent-deep"
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  )
}
