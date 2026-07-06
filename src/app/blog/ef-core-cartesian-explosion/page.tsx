import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'EF Core 카테시안 폭발로 91초 걸리던 API를 0.04초로 — Sejune Oh',
  description:
    'ProjectTo가 있는데도 남아 있던 Include가 만든 1.38억 row의 카테시안 폭발을 AsSplitQuery로 잡고, MD5로 응답 동일성까지 검증한 과정.',
}

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 mt-12 font-display text-2xl font-semibold tracking-tight text-ink">{children}</h2>
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-[15px] leading-[1.75] text-ink-soft">{children}</p>
}

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-5 overflow-x-auto rounded-lg border border-rule bg-paper2/50 p-5 font-mono text-[12.5px] leading-relaxed text-ink-soft">
      {children}
    </pre>
  )
}

export default function Post() {
  return (
    <main className="mx-auto max-w-content px-6">
      <article className="animate-rise pt-16">
        <Link href="/blog" className="font-mono text-[12px] text-ink-faint hover:text-accent-deep">
          ← Blog
        </Link>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.28em] text-accent">2026-07-06 · EF Core · Performance</p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-ink">
          EF Core 카테시안 폭발로 91초 걸리던 API를 0.04초로
        </h1>

        <P>
          병원 목록 API에서 프로덕션 SQL 타임아웃이 반복됐습니다. 특정 상세 엔드포인트 하나가 전체
          장애의 절반을 차지했고, 응답까지 <span className="kbd">91초</span>가 걸렸습니다. 코드를 보면
          AutoMapper <span className="kbd">ProjectTo</span>로 필요한 컬럼만 투영하고 있어 &ldquo;무거울
          이유가 없어&rdquo; 보였는데, 실제 생성 SQL은 전혀 달랐습니다.
        </P>

        <H>증상: 1.38억 row의 카테시안 폭발</H>
        <P>
          문제는 <code>ProjectTo</code>가 커버하는 프로젝션 위에 <code>Include</code> /{' '}
          <code>ThenInclude</code> 체인이 그대로 남아 있었던 것. 여러 컬렉션을 한 번의 쿼리로
          조인하면서 행이 곱셈으로 폭발했습니다. 중간 결과 물질화 행 수를 <code>COUNT_BIG</code>로 재보니
          단일 쿼리가 <span className="kbd">약 1.38억 row</span>를 만들고 있었습니다.
        </P>
        <Code>{`-- STATISTICS IO / COUNT_BIG 로 측정
-- 컬렉션 4개가 한 쿼리에서 곱해지며 중간 행 폭발
SELECT ... FROM Hospitals h
  LEFT JOIN Departments ...
  LEFT JOIN Doctors ...
  LEFT JOIN Translations ...   -- N × M × K × ...
=> 138,523,392 rows materialized`}</Code>

        <H>해결: 불필요한 Include 제거 + 선택적 AsSplitQuery</H>
        <P>
          프로젝션이 이미 커버하는 <code>Include</code>는 제거하고, 깊은 컬렉션을 다루는 핸들러에만{' '}
          <span className="kbd">AsSplitQuery()</span>를 적용해 하나의 카테시안 쿼리를 여러 개의 작은
          쿼리로 분리했습니다. 곱셈이 덧셈으로 바뀌면서 중간 행 수가 수천 단위로 떨어졌습니다.
        </P>
        <Code>{`var query = _db.Hospitals
    .Where(predicate)
    .AsSplitQuery()               // 곱집합 → 분리 쿼리
    .ProjectTo<HospitalDto>(_mapper.ConfigurationProvider);
// Include/ThenInclude 는 ProjectTo 가 커버 → 제거`}</Code>

        <H>검증: MD5로 응답 동일성까지</H>
        <P>
          성능은 좋아졌지만 &ldquo;응답이 그대로인가&rdquo;가 더 중요했습니다. 최적화 전/후 응답 payload를
          엔드포인트 7개 × 언어 5개 조합으로 뽑아 <span className="kbd">MD5</span>가 바이트 단위로
          동일한지 비교했습니다. 전부 일치 — 회귀 0.
        </P>

        <H>결과</H>
        <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-ink-soft">
          {[
            'v1 상세: 91초 → 0.04초',
            'v2 목록: 180초 타임아웃 → 0.26초',
            '중간 물질화 행: 약 1.38억 → 수천 단위',
            '응답 payload: MD5 동일(회귀 0)',
          ].map((t) => (
            <li key={t} className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-sm before:bg-accent">
              {t}
            </li>
          ))}
        </ul>

        <H>배운 점</H>
        <P>
          <code>ProjectTo</code>를 쓴다고 <code>Include</code>가 자동으로 무해해지지 않는다. 그리고
          &ldquo;빨라졌다&rdquo;는 항상 &ldquo;결과가 같다&rdquo;와 함께 증명해야 신뢰할 수 있다 —
          생성 SQL과 payload 해시를 같이 보는 습관이 여기서 결정적이었습니다.
        </P>

        <div className="mt-14 border-t border-rule pt-6">
          <Link href="/projects/chat-messaging-backend" className="font-mono text-[13px] text-accent hover:text-accent-deep">
            관련 프로젝트: 멀티플랫폼 채팅/메시징 백엔드 →
          </Link>
        </div>
      </article>
    </main>
  )
}
