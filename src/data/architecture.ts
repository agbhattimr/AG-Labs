export type OpportunityType =
  | 'Web/Mobile MVP'
  | 'AI Tool/Workflow'
  | 'Backend/System Architecture'
  | 'Other';

export type TargetTimeline =
  | '4–6 Weeks (Sprint)'
  | '8–12 Weeks (Full v1)'
  | 'Ongoing Partnership'
  | 'Architecture Audit';

export interface BuildOffering {
  id: string;
  index: string;
  title: string;
  summary: string;
}

export interface StackCapability {
  id: string;
  name: string;
  domain: string;
  summary: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  recommendedOpportunity: OpportunityType;
}

export interface DispatchLayer {
  index: string;
  title: string;
  stack: string;
  summary: string;
}

export interface OperatingPrinciple {
  index: string;
  title: string;
  summary: string;
}

export const WHAT_WE_BUILD: BuildOffering[] = [
  {
    id: 'custom-mvps',
    index: '01',
    title: 'Custom MVPs',
    summary: 'Production v1 products scoped around core user value, built for rapid launch and clean team hand-off.',
  },
  {
    id: 'web-mobile-apps',
    index: '02',
    title: 'Web & Mobile Apps',
    summary: 'Cross-platform Flutter apps and Next.js web platforms engineered with responsive, unified design systems.',
  },
  {
    id: 'scalable-backends',
    index: '03',
    title: 'Real-Time & Scalable Backends',
    summary: 'Resilient Node.js, Redis, and PostgreSQL architectures built for concurrency, data integrity, and scale.',
  },
  {
    id: 'ai-workflows',
    index: '04',
    title: 'AI Workflows & Automation',
    summary: 'Deterministic LLM pipelines, local-first knowledge tools, and automated operational workflows.',
  },
];

export const CORE_STACK: StackCapability[] = [
  {
    id: 'nextjs',
    name: 'Next.js',
    domain: 'Web Platforms & SaaS Dashboards',
    summary: 'Server-rendered apps, customer portals, and internal operational consoles with strict TypeScript boundaries.',
  },
  {
    id: 'flutter',
    name: 'Flutter',
    domain: 'iOS & Android Mobile Apps',
    summary: 'Single-codebase mobile experiences with smooth native performance, offline resilience, and fast iteration.',
  },
  {
    id: 'nodejs-ts',
    name: 'Node.js / TypeScript',
    domain: 'APIs, Integrations & Real-Time Gateways',
    summary: 'Typed REST, webhook, and WebSocket services tailored for marketplaces, SaaS backends, and event streams.',
  },
  {
    id: 'postgres-postgis',
    name: 'PostgreSQL / PostGIS',
    domain: 'Relational Core, Ledgers & Spatial Data',
    summary: 'ACID-compliant data modeling for multi-tenant SaaS, financial ledgers, and location-aware queries.',
  },
  {
    id: 'redis',
    name: 'Redis',
    domain: 'Caching, Queues & Concurrency Control',
    summary: 'Sub-millisecond caching, background job orchestration, rate limiting, and atomic locks when scale demands it.',
  },
  {
    id: 'ai-llm',
    name: 'Modern AI & LLM Integrations',
    domain: 'Structured Pipelines & Evaluation',
    summary: 'Reliable tool calling, document extraction, local-first synthesis, and guardrailed automation workflows.',
  },
];

export const FEATURED_PORTFOLIO: PortfolioProject[] = [
  {
    id: 'sartor',
    title: 'Sartor',
    category: 'Marketplace & Operations Platform',
    summary:
      'Custom tailoring and multi-sided commerce ecosystem connecting digital measurement workflows, workshop routing, and structured order management.',
    highlights: [
      'Digital measurement profiles versioned across customer orders and ateliers.',
      'Stage-gated order management tracking cutting, fitting, QA, and fulfillment.',
    ],
    stack: ['Next.js', 'Node.js / TypeScript', 'PostgreSQL', 'Multi-Tenant Workflows'],
    recommendedOpportunity: 'Web/Mobile MVP',
  },
  {
    id: 'bookos',
    title: 'BookOS',
    category: 'Local-First AI Decision Vault',
    summary:
      'Local-first AI workspace turning books, mental frameworks, and operational blind spots into structured, searchable action.',
    highlights: [
      'Private local-first storage keeps founder notes and strategic frameworks client-owned.',
      'Structured AI extraction converts raw highlights into repeatable decision playbooks.',
    ],
    stack: ['TypeScript', 'Next.js', 'Local-First Storage', 'Structured AI Pipelines'],
    recommendedOpportunity: 'AI Tool/Workflow',
  },
];

export const DISPATCH_BLUEPRINT_LAYERS: DispatchLayer[] = [
  {
    index: '01',
    title: 'Client Layer',
    stack: 'Flutter Mobile + Next.js Web',
    summary: 'Single-codebase iOS/Android driver apps with throttled GPS heartbeats paired with SSR rider and dispatch consoles.',
  },
  {
    index: '02',
    title: 'Real-Time Gateway',
    stack: 'Node.js + TypeScript WebSockets',
    summary: 'Bi-directional WebSocket fan-out for smooth live map updates and deterministic trip state transitions.',
  },
  {
    index: '03',
    title: 'Matching & Locks',
    stack: 'Redis Geospatial + Atomic Locks',
    summary: 'Sub-second GEOADD/GEORADIUS discovery protected by atomic SET NX locks to prevent double-booking race conditions.',
  },
  {
    index: '04',
    title: 'Spatial Data & Ledger',
    stack: 'PostgreSQL / PostGIS + Stripe Connect',
    summary: 'ACID trip ledgers and geofence pricing paired with automated split payouts and driver onboarding.',
  },
];

export const OPERATING_PRINCIPLES: OperatingPrinciple[] = [
  {
    index: '01',
    title: 'Milestone-Driven Staging Demos',
    summary:
      'Every phase ships weekly working staging builds tied to clear deliverables—so you validate real software early instead of waiting on slide decks.',
  },
  {
    index: '02',
    title: '100% Client IP & Cloud Ownership',
    summary:
      'Repositories, cloud infrastructure, databases, and API keys are provisioned directly under your accounts from day one with zero lock-in.',
  },
  {
    index: '03',
    title: 'Direct Senior Execution',
    summary:
      'Collaborate directly with the engineers architecting and shipping your product—zero middle-management layers, bloated retainers, or profit-sharing traps.',
  },
];

export const CONTACT_EMAIL = 'brandagagency@gmail.com';
export const WHATSAPP_URL = 'https://wa.me/923333231119';
