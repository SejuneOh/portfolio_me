import Link from 'next/link'
import type { Metadata } from 'next'
import { posts } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Blog — Sejune Oh',
  description: '백엔드 기술 글',
}

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-content px-6">
      <section className="animate-rise pb-8 pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">Blog</p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-ink">기술 글</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          실무에서 부딪힌 백엔드 문제와 해결 과정을 기록합니다.
        </p>
      </section>

      <section className="border-t border-rule">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block border-b border-rule py-7 transition-colors hover:bg-paper2/40"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-xl font-semibold text-ink group-hover:text-accent-deep">
                {post.title}
              </h2>
              <time className="whitespace-nowrap font-mono text-[11.5px] text-ink-faint">{post.date}</time>
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{post.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="kbd">{t}</span>
              ))}
            </div>
          </Link>
        ))}
      </section>
    </main>
  )
}
