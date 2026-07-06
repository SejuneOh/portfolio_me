export const profile = {
  name: '오세준',
  nameEn: 'Sejune Oh',
  role: '백엔드 개발자 · 풀스택',
  tagline:
    '헬스케어 SaaS의 채팅/메시징 백엔드를 설계·운영하는 C#/.NET 백엔드 개발자',
  email: 'etry0715@gmail.com',
  github: 'https://github.com/SejuneOh',
  blog: 'https://sejuneoh.github.io/devlog/',
  intro: [
    'Java/Spring으로 개발을 시작해, 금융권 이미지 솔루션 SI에서 C#/.NET으로 3년 이상 개발했습니다. 이후 병원 도메인 SaaS에 프론트엔드로 합류했다가 백엔드로 전환했습니다.',
    '최근 2년 이상 멀티플랫폼 채팅/메시징 백엔드를 주도적으로 설계·소유하고 있으며, React 프론트엔드까지 직접 개발합니다. 성능·안정성 문제를 원리부터 이해해 정량적으로 풀어가는 것을 좋아합니다.',
  ],
}

export const whatIDo = [
  {
    title: '실시간 채팅/메시징 백엔드 오너십',
    body: 'SignalR 이벤트 엔진 → WhatsApp·LINE·WeChat 통합 → 독립 플랫폼(Omni) 재구축. 프로덕션 8개 병원 테넌트 운영.',
  },
  {
    title: '대용량 API 성능·안정성 개선',
    body: 'EF Core 쿼리 최적화, HTTP 복원력(Polly), 백그라운드 작업 영속화, Redis 세션 인프라로 장애에 강한 시스템 설계.',
  },
  {
    title: 'DDD · CQRS · 이벤트 기반 아키텍처',
    body: '.NET 10, MassTransit + RabbitMQ 기반 이벤트 아키텍처와 멀티테넌시 도메인 설계.',
  },
]

export const skills: { group: string; items: string }[] = [
  {
    group: 'Backend',
    items: 'C#, ASP.NET Core, .NET 10, EF Core, SignalR, MassTransit + RabbitMQ, Hangfire, Refit, Polly',
  },
  { group: 'Architecture', items: 'DDD, Clean Architecture, CQRS(MediatR), 이벤트 기반, 멀티테넌시' },
  { group: 'Database', items: 'Azure SQL / MSSQL, Cosmos DB, Redis, Azure Cognitive Search' },
  { group: '인증 / 연동', items: 'IdentityServer(OIDC/OAuth2/CIBA), WhatsApp·Meta Graph API, LINE·WeChat API' },
  { group: 'Cloud / DevOps', items: 'Azure Container Apps, .NET Aspire, Bicep, GitHub Actions, Docker' },
  { group: 'Frontend', items: 'React, TypeScript, Next.js, SWR, React-Hook-Form' },
]

export type Project = {
  slug: string
  title: string
  period: string
  summary: string
  stack: string[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'chat-messaging-backend',
    title: '멀티플랫폼 채팅/메시징 백엔드',
    period: '2024.09 – 현재',
    summary:
      '실시간 상담 채팅을 SignalR 이벤트 엔진에서 시작해 WhatsApp·LINE·WeChat 통합을 거쳐 독립 플랫폼(Omni)으로 재구축한 2.5년 백엔드 오너십.',
    stack: ['.NET 10', 'DDD/CQRS', 'SignalR', 'MassTransit', 'Cosmos DB', 'Redis'],
    featured: true,
  },
]

export type Post = {
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
}

export const posts: Post[] = [
  {
    slug: 'ef-core-cartesian-explosion',
    title: 'EF Core 카테시안 폭발로 91초 걸리던 API를 0.04초로',
    date: '2026-07-06',
    summary:
      'ProjectTo가 있는데도 남아 있던 Include가 만든 1.38억 row의 카테시안 폭발을 AsSplitQuery로 잡고, MD5로 응답 동일성까지 검증한 과정.',
    tags: ['EF Core', 'Performance', 'C#'],
  },
]

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
]
