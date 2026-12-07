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

export interface ArchitectureFlowStep {
  label: string;
  detail: string;
}

export interface ArchitecturalCaseStudy {
  id: string;
  index: string;
  domain: string;
  title: string;
  subtitle: string;
  problem: string;
  architectureFlow: ArchitectureFlowStep[];
  outcomes: string[];
  stack: string[];
  recommendedOpportunity: OpportunityType;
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

export const ARCHITECTURAL_CASE_STUDIES: ArchitecturalCaseStudy[] = [
  {
    id: 'ride-dispatch-engine',
    index: 'Case Study 01',
    domain: 'Real-Time Mobility & High-Concurrency Systems',
    title: 'Real-Time Ride-Dispatch & Geospatial Matching Engine',
    subtitle:
      'Sub-second driver matching, atomic race-condition locks, and cost-controlled mapping on Flutter, Next.js, Node.js/TypeScript, Redis, and PostgreSQL/PostGIS.',
    problem:
      'On-demand dispatch MVPs fail due to double-booking race conditions, expensive uncached mapping/distance calls, and brittle location/trip state sync across clients.',
    architectureFlow: [
      {
        label: 'Clients',
        detail:
          'Flutter mobile app (iOS & Android, 3–5s location heartbeats & trip lifecycle), Next.js rider web app, and Next.js dispatch/admin console.',
      },
      {
        label: 'Gateway',
        detail:
          'Node.js + TypeScript REST/GraphQL APIs paired with WebSockets (WSS) for low-latency location streaming and event fan-out.',
      },
      {
        label: 'Hot Matching Layer',
        detail:
          'Redis geospatial indexing (GEOADD / GEORADIUS), atomic SET NX locks for exclusive driver assignment, and Pub/Sub channels.',
      },
      {
        label: 'Durable Store & Integrations',
        detail:
          'PostgreSQL + PostGIS for ACID trip ledgers, surge zones, and geofence polygons; Stripe Connect for split payouts; Google Maps / Mapbox used selectively with caching and batching.',
      },
    ],
    outcomes: [
      'Eliminates concurrent driver double-claims with atomic assignment locks.',
      'Keeps high-frequency GPS churn off primary relational tables.',
      'Protects unit economics with selective, cached mapping calls as trip volume scales.',
    ],
    stack: ['Flutter', 'Next.js', 'Node.js / TypeScript', 'Redis', 'PostgreSQL / PostGIS', 'Stripe Connect'],
    recommendedOpportunity: 'Backend/System Architecture',
  },
  {
    id: 'sartor-operations',
    index: 'Case Study 02',
    domain: 'Multi-Sided Commerce & Operational Workflows',
    title: 'Sartor — Multi-Sided Commerce & Bespoke Operations Platform',
    subtitle:
      'Role-based workflows connecting tailors, designers, and customers with structured measurement profiles, order lifecycles, and operational visibility.',
    problem:
      'Bespoke and custom-order operations break down when measurements, alterations, production stages, and customer updates live in scattered chats or spreadsheets.',
    architectureFlow: [
      {
        label: 'Multi-Role Surfaces',
        detail:
          'Dedicated flows for customers, tailoring/production operators, and catalog/order management built with Flutter and Next.js.',
      },
      {
        label: 'State & Workflow Model',
        detail:
          'Explicit order states (measurement profile → production stage → quality check → fulfillment/delivery) backed by relational PostgreSQL schemas and auditability.',
      },
      {
        label: 'Operational Clarity',
        detail:
          'Clear handoffs between storefront discovery, custom specifications, and order fulfillment without manual guesswork.',
      },
    ],
    outcomes: [
      'Standardizes custom order specifications across customer and atelier touchpoints.',
      'Reduces status-check bottlenecks across cutting, fitting, and fulfillment stages.',
      'Scales cleanly from single-storefront operations to multi-role workflows.',
    ],
    stack: ['Flutter', 'Next.js', 'Node.js / TypeScript', 'PostgreSQL', 'Role-Based Workflows'],
    recommendedOpportunity: 'Web/Mobile MVP',
  },
  {
    id: 'bookos-decision-vault',
    index: 'Case Study 03',
    domain: 'Local-First Knowledge & Applied AI Systems',
    title: 'BookOS — Local-First AI Decision Vault & Reasoning System',
    subtitle:
      'Turning books, mental models, and personal blind spots into structured, local-first decision frameworks without bloated cloud dependencies.',
    problem:
      'Standard note apps and generic chat threads scatter insights across disconnected notes and lose context when making high-stakes decisions.',
    architectureFlow: [
      {
        label: 'Local-First Foundation',
        detail:
          'Prioritizes local-first storage and fast retrieval so personal frameworks and decision logs remain responsive, private, and portable.',
      },
      {
        label: 'Structured Decision Layer',
        detail:
          'Organizes frameworks, trade-offs, and post-decision reviews into reusable schemas rather than flat unstructured text dumps.',
      },
      {
        label: 'AI Synthesis Pipeline',
        detail:
          'Pairs structured retrieval with grounded LLM prompts so recommendations reference explicit principles and blind spots instead of generic fluff.',
      },
    ],
    outcomes: [
      'Bridges reading and synthesis with structured, real-world decision execution.',
      'Keeps user data ownership and privacy front and center via local-first custody.',
      'Demonstrates practical, deterministic AI product engineering without cloud bloat.',
    ],
    stack: ['TypeScript', 'Next.js', 'Local-First Storage', 'Structured AI Synthesis'],
    recommendedOpportunity: 'AI Tool/Workflow',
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

export const SITE_URL = 'https://aglabspk.vercel.app/';
export const CONTACT_EMAIL = 'brandagagency@gmail.com';
export const WHATSAPP_URL = 'https://wa.me/923333231119';

