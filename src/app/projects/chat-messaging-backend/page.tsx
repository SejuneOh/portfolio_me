import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '멀티플랫폼 채팅/메시징 백엔드 — Sejune Oh',
  description:
    'SignalR 이벤트 엔진에서 시작해 WhatsApp·LINE·WeChat 통합을 거쳐 독립 플랫폼(Omni)으로 재구축한 2.5년 백엔드 오너십.',
}

function H({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-4 mt-14 font-display text-2xl font-semibold tracking-tight text-ink">
      <span className="mr-3 font-mono text-[12px] tracking-widest text-accent">{n}</span>
      {children}
    </h2>
  )
}

function Stat({ big, label }: { big: string; label: string }) {
  return (
    <div className="border border-rule bg-paper2/40 p-4">
      <div className="font-mono text-2xl font-bold tracking-tight text-accent-deep">{big}</div>
      <div className="mt-1.5 text-[12px] leading-snug text-ink-soft">{label}</div>
    </div>
  )
}

export default function ChatMessagingBackend() {
  return (
    <main className="mx-auto max-w-content px-6">
      <article className="animate-rise pt-16">
        <Link href="/projects" className="font-mono text-[12px] text-ink-faint hover:text-accent-deep">
          ← Projects
        </Link>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
          2024.09 – 현재 · 백엔드 오너십
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          멀티플랫폼 채팅/메시징 백엔드
        </h1>
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-ink-soft">
          병원 상담원이 WhatsApp·LINE·WeChat 등 외부 채팅 플랫폼의 고객 대화를 하나의 인박스에서
          처리하는 메시징 백엔드입니다. 실시간 이벤트 엔진에서 시작해, 멀티플랫폼 채팅 서브시스템 단독
          오너십을 거쳐, 독립 서비스(Omni)로 재구축하기까지 2.5년간 설계·운영을 주도했습니다.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat big="8" label="프로덕션 병원 테넌트 운영" />
          <Stat big="3" label="통합 채팅 플랫폼 (WhatsApp·LINE·WeChat)" />
          <Stat big="2.5y" label="채팅 백엔드 설계·오너십" />
          <Stat big="−97%" label="핵심 메시지 조회 지연 (147→4ms)" />
        </div>

        <H n="01">문제</H>
        <p className="text-[15px] leading-relaxed text-ink-soft">
          외부 채팅 플랫폼마다 API·웹훅·메시지 모델이 제각각이고, 상담원은 실시간으로 여러 병원의
          대화를 처리해야 했습니다. 초기엔 플랫폼별 로직이 흩어져 있어 한 곳을 고치면 다른 채널이 깨졌고,
          세션·알림 상태가 인메모리에 묶여 배포마다 유실됐습니다. &ldquo;플랫폼이 늘어도 깨지지 않고,
          실시간이며, 상태가 살아남는&rdquo; 백엔드가 필요했습니다.
        </p>

        <H n="02">진행 (2024 → 2026)</H>
        <ul className="space-y-4">
          {[
            {
              y: '2024',
              t: '실시간 이벤트 엔진 & WhatsApp 통합',
              b: 'CloudHospital.MessageBroker를 단독 구축 — SignalR 기반 상담원 입장/퇴장·메시지·핸드오프 이벤트 처리, 알림 인증·스코핑, 연결ID 복구. 이어 WhatsApp Chat API 통합(그룹 Join/Leave·전송, 세션 CRUD, 웹훅, 상담원 이관).',
            },
            {
              y: '2025',
              t: '멀티플랫폼 채팅 서브시스템 단독 오너십',
              b: 'ChatSession 도메인 모델을 플랫폼 비종속으로 재설계(활성/만료 시간 분리), GetChatSessions 쿼리/정렬 CQRS 파이프라인 반복 최적화, 중복 세션 방지, 교차병원 세션 관리. Cosmos DB 클라이언트측 → 서버측 쿼리 마이그레이션으로 효율 개선.',
            },
            {
              y: '2026',
              t: '독립 플랫폼(Omni)으로 재구축',
              b: '.NET 10 · DDD/Clean Architecture/CQRS(MediatR) 기반으로 재플랫폼. MassTransit + RabbitMQ 이벤트 기반, EF Core 10 멀티 스키마 단일 DB, Refit 타입드 클라이언트 + HMAC-SHA256 웹훅. 프로덕션 8개 병원 테넌트 운영.',
            },
          ].map((s) => (
            <li key={s.y} className="grid gap-x-6 gap-y-1 border-l-2 border-accent/30 pl-5 sm:grid-cols-[64px_1fr]">
              <span className="font-mono text-[13px] font-bold text-accent-deep">{s.y}</span>
              <div>
                <h3 className="text-[15px] font-semibold text-ink">{s.t}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{s.b}</p>
              </div>
            </li>
          ))}
        </ul>

        <H n="03">아키텍처</H>
        <p className="mb-4 text-[15px] leading-relaxed text-ink-soft">
          인바운드/아웃바운드 모두 이벤트 기반으로 흐르며, 플랫폼별 차이는 어댑터(Refit 클라이언트)와
          컨슈머에 격리했습니다.
        </p>
        <pre className="overflow-x-auto rounded-lg border border-rule bg-paper2/50 p-5 font-mono text-[12.5px] leading-relaxed text-ink-soft">
{`[외부 플랫폼]  WhatsApp / LINE / WeChat
      │  webhook (HMAC-SHA256 검증)
      ▼
[Ingress] 원시 envelope 저장 → 도메인 이벤트
      │  MassTransit + RabbitMQ
      ▼
[Consumers] 플랫폼별 → 통합 메시지 · ChatSession
      │            │
   Redis 세션    SignalR push
   상태/캐시        ▼
              [상담원 대시보드] 실시간`}
        </pre>

        <H n="04">핵심 의사결정</H>
        <div className="space-y-5">
          {[
            {
              t: '플랫폼 비종속 도메인 모델',
              b: 'WhatsApp 전용 필드를 ChatSession에서 분리하고 채널 어댑터로 밀어냄. 한 채널 로직 변경이 다른 채널을 깨뜨리지 않게 되어, 신규 플랫폼 추가 비용이 크게 줄었습니다.',
            },
            {
              t: 'Redis 세션 상태 + 실패 시 재초기화',
              b: '세션·캐시 상태를 인메모리에서 Redis로 이전해 배포·재시작에도 유실되지 않게 했고, 세션 생성 실패 시 Redis를 재초기화하는 복원력 경로를 추가했습니다.',
            },
            {
              t: '알림은 커밋 이후에만 발행',
              b: '도메인 이벤트를 SavedChanges가 아닌 트랜잭션 커밋 이후에 발행하도록 인터셉터를 재작업해, 커밋 전 발행·스테일 캐시로 인한 유령 알림을 제거했습니다.',
            },
          ].map((d) => (
            <div key={d.t} className="rounded-lg border border-rule bg-paper2/30 p-5">
              <h3 className="text-[15px] font-semibold text-ink">{d.t}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{d.b}</p>
            </div>
          ))}
        </div>

        <H n="05">성과</H>
        <ul className="space-y-2.5 text-[15px] leading-relaxed text-ink-soft">
          <li className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-sm before:bg-accent">
            프로덕션 <b className="text-ink">8개 병원 테넌트</b> 운영, WhatsApp·LINE·WeChat <b className="text-ink">3개 채널</b> 통합
          </li>
          <li className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-sm before:bg-accent">
            메시지 파이프라인 3계층 계측 후 핵심 조회 지연 <span className="kbd">147ms → 4ms (−97%)</span>, 자동번역 병목의 80%가 외부 RAG API임을 규명
          </li>
          <li className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-sm before:bg-accent">
            채팅 서브시스템 단독 오너십 (2025년 관련 PR 대부분) — 도메인 모델·쿼리·인프라·알림 전반
          </li>
        </ul>

        <div className="mt-14 border-t border-rule pt-6">
          <Link href="/blog/ef-core-cartesian-explosion" className="font-mono text-[13px] text-accent hover:text-accent-deep">
            관련 글: EF Core 카테시안 폭발로 91초 걸리던 API를 0.04초로 →
          </Link>
        </div>
      </article>
    </main>
  )
}
