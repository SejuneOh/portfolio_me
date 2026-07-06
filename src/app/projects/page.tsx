import Link from 'next/link'
import type { Metadata } from 'next'
import { projects } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Projects — Sejune Oh',
  description: '대표 프로젝트',
}

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-content px-6">
      <section className="animate-rise pb-8 pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">Projects</p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-ink">대표 프로젝트</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          회사 코드는 비공개라, 라이브 데모 대신 문제 정의·아키텍처·의사결정·성과를 중심으로 정리했습니다.
        </p>
      </section>

      <section className="space-y-5 border-t border-rule pt-10">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="group block rounded-lg border border-rule bg-paper2/40 p-6 transition-colors hover:border-accent"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-ink group-hover:text-accent-deep">
                {p.title}
              </h2>
              <span className="whitespace-nowrap font-mono text-[11.5px] text-ink-faint">{p.period}</span>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <span key={t} className="kbd">{t}</span>
              ))}
            </div>
          </Link>
        ))}
      </section>
    </main>
  )
}
