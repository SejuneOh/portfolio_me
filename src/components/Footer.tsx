import { profile } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="mx-auto mt-24 max-w-content px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6 font-mono text-xs text-ink-faint">
        <span>© {profile.nameEn} · Backend / Fullstack</span>
        <div className="flex gap-4">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-accent-deep">
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent-deep"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
