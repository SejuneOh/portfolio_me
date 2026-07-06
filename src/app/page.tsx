import Link from 'next/link'
import { profile, whatIDo, skills, projects } from '@/lib/site'

export default function Home() {
  const featured = projects.find((p) => p.featured) ?? projects[0]

  return (
    <main className="mx-auto max-w-content px-6">
      {/* Hero */}
      <section className="animate-rise pb-16 pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
          Backend Engineer · Fullstack
        </p>
        <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.95] tracking-tight text-ink sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-3 font-display text-lg italic text-ink-faint">
          {profile.nameEn} — {profile.role}
        </p>
        <p className="mt-6 max-w-2xl font-display text-xl leading-relaxed text-ink-soft sm:text-2xl">
          {profile.tagline}
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-ink-soft">
          <a href={`mailto:${profile.email}`} className="border-b border-rule pb-0.5 hover:border-accent hover:text-accent-deep">
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="border-b border-rule pb-0.5 hover:border-accent hover:text-accent-deep">
            github.com/SejuneOh
          </a>
        </div>
      </section>

      {/* Intro */}
      <section className="border-t border-rule py-12">
        <div className="grid gap-x-9 gap-y-4 md:grid-cols-[150px_1fr]">
          <h2 className="font-display text-xl font-semibold text-ink">
            <span className="mr-3 font-mono text-[11px] tracking-widest text-accent">01</span>About
          </h2>
          <div className="space-y-4 text-[15px] leading-relaxed text-ink-soft">
            {profile.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* What I do */}
      <section className="border-t border-rule py-12">
        <div className="grid gap-x-9 gap-y-6 md:grid-cols-[150px_1fr]">
          <h2 className="font-display text-xl font-semibold text-ink">
            <span className="mr-3 font-mono text-[11px] tracking-widest text-accent">02</span>What I do
          </h2>
          <div className="space-y-6">
            {whatIDo.map((w) => (
              <div key={w.title}>
                <h3 className="text-[15px] font-semibold text-ink">{w.title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-rule py-12">
        <div className="grid gap-x-9 gap-y-4 md:grid-cols-[150px_1fr]">
          <h2 className="font-display text-xl font-semibold text-ink">
            <span className="mr-3 font-mono text-[11px] tracking-widest text-accent">03</span>Stack
          </h2>
          <dl className="divide-y divide-dotted divide-rule">
            {skills.map((s) => (
              <div key={s.group} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[130px_1fr]">
                <dt className="pt-0.5 font-mono text-[11.5px] text-accent-deep">{s.group}</dt>
                <dd className="text-[13.5px] text-ink-soft">{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured project */}
      <section className="border-t border-rule py-12">
        <div className="grid gap-x-9 gap-y-4 md:grid-cols-[150px_1fr]">
          <h2 className="font-display text-xl font-semibold text-ink">
            <span className="mr-3 font-mono text-[11px] tracking-widest text-accent">04</span>Featured
          </h2>
          <Link
            href={`/projects/${featured.slug}`}
            className="group block rounded-lg border border-rule bg-paper2/40 p-6 transition-colors hover:border-accent"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold text-ink group-hover:text-accent-deep">
                {featured.title}
              </h3>
              <span className="whitespace-nowrap font-mono text-[11.5px] text-ink-faint">{featured.period}</span>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{featured.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {featured.stack.map((t) => (
                <span key={t} className="kbd">{t}</span>
              ))}
            </div>
            <span className="mt-5 inline-block font-mono text-[12.5px] text-accent group-hover:text-accent-deep">
              자세히 보기 →
            </span>
          </Link>
        </div>
      </section>
    </main>
  )
}
