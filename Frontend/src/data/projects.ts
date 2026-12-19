// ============================================================================
// PROJECTS DATA — real work only. Every metric here must be one Hamza can
// source if a client asks. Projects without real screenshots use an empty url
// and get a typographic cover (components/Projects/ProjectCover).
// ============================================================================

import { Project } from '../types';

/**
 * All portfolio projects with comprehensive data
 */
export const projects: Project[] = [
  {
    id: 'ai-health-dost',
    client: 'Health-tech product · Pakistan',
    result: 'Turns scattered paper records into one queryable health memory, in Urdu or English.',
    title: 'AI HealthDost',
    subtitle: 'AI-Powered Personal Health Memory Platform',
    tagline: 'Your Complete Health History, One AI Away',
    description: 'AI-powered personal health memory platform for Pakistani patients that digitizes fragmented medical records and enables intelligent health queries in Urdu or English.',
    longDescription: 'AI HealthDost is an AI-powered personal health memory platform for Pakistani patients, built on a Next.js and Supabase (PostgreSQL + pgvector) stack within a Turborepo monorepo, that solves the fundamental problem of fragmented, paper-based medical records across Pakistan\'s disconnected healthcare facilities.',
    overview: 'Patients upload any health document—lab reports, prescriptions, discharge summaries, or hybrid mixed-format documents common in Pakistani clinics. These pass through a multi-stage ingestion pipeline that classifies document type, extracts structured data (biomarker values, medicine names, dosages, dates), embeds content using OpenAI\'s text-embedding-3-small, and stores it in pgvector with rich metadata for hybrid retrieval weighting both semantic similarity and recency.',
    challenge: 'Pakistan\'s healthcare facilities operate in silos with fragmented, paper-based medical records. Patients struggle to maintain comprehensive health histories, and healthcare providers lack access to complete patient data across different facilities, leading to redundant tests, medication errors, and poor continuity of care.',
    solution: 'Built a full-stack AI-powered platform using Next.js and Supabase with PostgreSQL + pgvector. Implemented a multi-stage document ingestion pipeline with classification, structured data extraction, and OpenAI embeddings. Created an AI layer using OpenAI Agents SDK that enables patients to query health history in Urdu or English, get AI-simplified lab report explanations, track biomarker trends, and understand prescriptions in plain language. Positioned as a B2B patient intelligence layer for healthcare networks using CNIC as the master patient identifier.',
    impact: 'Digitized fragmented medical records into a unified, queryable health memory. Enabled patients to understand their health data in their native language through AI. Provided healthcare networks with a persistent patient intelligence layer to improve care coordination and reduce medical errors.',
    role: 'Full-Stack Developer & AI Engineer',
    timeline: '4 months (2025)',

    techStack: ['Next.js', 'Supabase', 'PostgreSQL', 'pgvector', 'OpenAI Agents SDK', 'text-embedding-3-small', 'Turborepo', 'Document Intelligence', 'RAG'],
    category: ['Web Application', 'AI', 'Healthcare'],
    tags: ['AI-Powered', 'Health Tech', 'RAG', 'Urdu NLP', 'Enterprise', 'Document Processing'],

    images: {
      thumbnail: {
        url: '/assets/AI HealthDost/dashboard.webp',
        alt: 'HealthDost "Your health" dashboard: 23 of 45 results in range, what changed since the last report, and the day\'s medicines',
      },
      hero: {
        url: '/assets/AI HealthDost/dashboard.webp',
        alt: 'HealthDost "Your health" dashboard for a sample patient',
        caption: 'Your health: every lab result at a glance, good news first, built from 19 records spanning 2023–2026',
      },
      screenshots: [
        {
          url: '/assets/AI HealthDost/dashboard.webp',
          alt: 'Your health dashboard',
          caption: 'Your health: results in range, what changed since the last report, and what is worth a look',
        },
        {
          url: '/assets/AI HealthDost/report-explained.webp',
          alt: 'A lab report explained in plain words',
          caption: 'Every report explained in plain words, with questions to ask the doctor',
        },
        {
          url: '/assets/AI HealthDost/hba1c-trend.webp',
          alt: 'HbA1c trend chart with medicine start markers',
          caption: 'Marker trends against each report\'s own range, with medicine start dates on the line',
        },
        {
          url: '/assets/AI HealthDost/ask-healthdost.webp',
          alt: 'Ask HealthDost answering from the patient\'s own records',
          caption: 'Ask: answers come only from the patient\'s own records, in English, Urdu or Roman Urdu',
        },
        {
          url: '/assets/AI HealthDost/doctor-brief.webp',
          alt: 'One-page doctor visit brief',
          caption: 'A one-page doctor brief: targets, home readings, medicines and labs, shareable by expiring link',
        },
        {
          url: '/assets/AI HealthDost/trend-alert.webp',
          alt: 'HbA1c trend alert with questions for the doctor',
          caption: 'Rule-based trend alerts, worded in plain language with questions for the doctor',
        },
        {
          url: '/assets/AI HealthDost/records-vault.webp',
          alt: 'Records vault with categorised documents',
          caption: 'Records vault: every document categorised, searchable and read by the AI',
        },
        {
          url: '/assets/AI HealthDost/your-day.webp',
          alt: 'Your day screen for diabetes and blood pressure',
          caption: 'Your day: medicines due now with one-tap "taken", sugar and BP logging in seconds',
        },
        {
          url: '/assets/AI HealthDost/landing.webp',
          alt: 'HealthDost public landing page',
          caption: 'Public site in English and Urdu: "Every test. Every prescription. Every visit. Remembered."',
        },
      ],
    },

    links: {
      live: 'https://ai-health-memory.vercel.app',
    },

    stats: [
      { label: 'Document types parsed', value: '15+' },
      { label: 'Query languages', value: 'Urdu + EN' },
      { label: 'Concept to live', value: '4 mo' },
    ],

    features: [
      'Multi-Stage Document Ingestion Pipeline',
      'Structured Data Extraction (Biomarkers, Medicines, Dosages)',
      'OpenAI text-embedding-3-small Vector Embeddings',
      'pgvector Hybrid Retrieval (Semantic + Recency)',
      'Bilingual Urdu/English AI Health Queries',
      'AI-Simplified Lab Report Explanations',
      'Longitudinal Biomarker Trend Tracking',
      'CNIC-Based Patient Record Linkage',
      'B2B Healthcare Network Integration',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 0,
    createdAt: '2025-01-01',
  },

  {
    id: 'docsmith',
    client: 'Own product · Software agencies, freelancers & agent-driven teams',
    result: 'Every statement in the handover is checked against a deterministic code graph: 526 of 526 planted errors caught, 281 of 281 call relations verified.',
    title: 'DocSmith',
    subtitle: 'Software Delivery Assurance for the Age of Coding Agents',
    tagline: 'From what was promised to what can be proven.',
    description: 'Local-first delivery assurance platform and MCP server that keeps coding agents on the approved spec and hands over a branded, technically verified report bound to the exact commit delivered.',
    longDescription: 'DocSmith is a local-first software delivery assurance platform. A deterministic code-intelligence engine (tree-sitter parsing into a typed, provenance-labelled code graph) sits under a claim-level verification pipeline, an MCP server for Claude Code, Codex and Cursor, a pull-request drift guard, and a renderer that turns the evidence into branded PDF, DOCX, HTML and Markdown reports with a signed, commit-bound certificate.',
    overview: 'DocSmith runs one unbroken chain across seven stages: Scope, Architect, Document, Plan & Build, Guard, Verify and Hand over. It reads statements of work, emails and call notes, flags every phrase nobody can test, drafts the client questions and versions the spec as REQ files with stable acceptance-criteria IDs only after a human approves it. Architecture decisions are recorded as ADRs linked to the requirements they serve and enforced as rules on every commit. Coding agents get their tasks, bounded code context and verification calls over MCP (plan_next, context, check_drift, verify, propose_change), so new scope becomes a change request instead of unbilled work. At hand-over, every acceptance criterion is traced requirement → symbol → test → commit and classified as supported, inferred, failed or unverified. The result is an acceptance, handover or specification report in the agency\'s own brand, with gaps disclosed rather than hidden and a certificate anyone can verify online or offline.',
    challenge: 'Coding agents made building fast, but proving the work stayed manual and now takes longer than the build. A vague SOW turns into a dispute at sign-off, agents quietly drift from the approved scope across pull requests, and "done" is self-reported. Existing AI documentation tools hand raw source to a model and inherit its habit of inventing functions, parameters and call relationships; they are cloud wikis that need the code uploaded, and nobody on a small team can afford to fact-check them before a client reads the result.',
    solution: 'I designed DocSmith so the model never owns a fact. Extraction is deterministic: tree-sitter parses Python, JavaScript, TypeScript, JSX and TSX in a parallel process pool with a per-file content-hashed cache, never executes the analysed code and never writes to the repository. Facts are validated into a Pydantic intermediate representation (SIR 2.0) with stable entity IDs, byte-exact spans, SHA-256 source hashes, per-file diagnostics and typed calls/imports/extends/contains edges. Every call edge carries its provenance (same-module, imported, typed, self/super, name-guess or external); Python resolution tracks assignment and alias state per call site and walks C3 MRO, and JS/TS resolution follows tsconfig paths and package.json exports. Tables, diagrams, metrics and the symbol index are computed from that graph. The LLM only writes prose, from extracted facts or from entity snippets admitted by a six-rule AST and call-graph gate, bin-packed against a token budget and drafted in parallel behind a token-bucket TPM/RPM limiter with retry, fallback model and a fact-only fallback, so a run never fails and works fully offline. Every sentence is then parsed into a claim ledger: names, signatures, async-ness, decorators and counts must match exactly, while calls and inheritance count as supported only when a graph edge of a provenance class measured precise against independent oracles (Python ast/symtable, PyCG, Jedi and pyan) backs them. A contradiction gets one bounded repair, otherwise it is removed and visibly marked, and every report ends with an Accuracy Card computed from the ledger.',
    impact: 'Measured on pinned public repositories (itsdangerous, requests and a fixture), not on demos: 526 of 526 planted errors caught across twelve error classes (async flips, swapped callees, wrong bases, invented classes, wrong counts) with zero false contradictions, and a 1,553-claim ledger for requests built in 0.71 s. Trusted call edges agree with independent oracles at 99.4% precision. Head to head on identical inputs, DocSmith covered 212 of 212 public APIs in requests against 48 for CodeWiki and 8 for DeepWiki-Open, and verified 281 of 281 stated relations where CodeWiki got 0 of 3. The facts-only path costs $0 and sends nothing off the machine. 140+ tests run in CI across Linux and Windows on Python 3.10 to 3.13.',
    role: 'Product Architect & Lead Engineer',
    timeline: '4 months (2026)',

    techStack: ['Python', 'tree-sitter', 'Pydantic', 'Model Context Protocol', 'Typst', 'Graphviz', 'GitHub Actions', 'in-toto', 'Jedi · PyCG · pyan', 'OpenAI · Anthropic · Gemini · Ollama'],
    category: ['Developer Tools', 'AI', 'Enterprise'],
    tags: ['AI Agents', 'MCP', 'Static Analysis', 'Verification', 'Local-First', 'Developer Tools'],

    images: {
      thumbnail: {
        url: '/assets/docsmith/evidence-matrix.webp',
        alt: 'DocSmith acceptance report: an approved requirement beside the evidence matrix, 27 of 32 requirements supported, signed by the client at commit b4e71d0',
      },
      hero: {
        url: '/assets/docsmith/evidence-matrix.webp',
        alt: 'DocSmith evidence matrix and signed acceptance for a client milestone',
        caption: 'Proof: an approved requirement traced to code and tests, and a branded acceptance report the client signs against one commit',
      },
      screenshots: [
        {
          url: '/assets/docsmith/evidence-matrix.webp',
          alt: 'Evidence matrix in a branded acceptance report',
          caption: 'Evidence matrix: each requirement linked to the code and tests that prove it, with gaps disclosed',
        },
        {
          url: '/assets/docsmith/drift-caught.webp',
          alt: 'Drift guard flagging a failing acceptance criterion in agent-written code',
          caption: 'Drift guard: the agent\'s change fails AC-1, so the exact fix goes back to the agent before it merges',
        },
        {
          url: '/assets/docsmith/code-graph.webp',
          alt: 'Bounded code context returned for one symbol',
          caption: 'Code graph: bounded context for one symbol, with resolved calls, callers, requirements, decisions and tests',
        },
        {
          url: '/assets/docsmith/deliverables.webp',
          alt: 'Branded acceptance, handover and specification reports',
          caption: 'Deliverables: acceptance, handover and specification reports in the agency\'s own brand',
        },
        {
          url: '/assets/docsmith/evidence-gaps.webp',
          alt: 'gaps.md listing supported, inferred, failed and unverified criteria',
          caption: 'Verify: progress computed from evidence in four states, with the next gaps ranked by sign-off risk',
        },
        {
          url: '/assets/docsmith/drift-resolved.webp',
          alt: 'Agent fix passing the test with zero drift',
          caption: 'After the fix: the test passes and the commit is aligned with the spec, with zero drift',
        },
        {
          url: '/assets/docsmith/drift-guard.webp',
          alt: 'Drift guard report on a pull request',
          caption: 'Every pull request checked against scope, acceptance criteria, architecture rules and the spec',
        },
        {
          url: '/assets/docsmith/scope.webp',
          alt: 'An approved requirement with testable acceptance criteria',
          caption: 'Scope: a vague SOW line becomes an approved requirement with testable acceptance criteria',
        },
        {
          url: '/assets/docsmith/architecture.webp',
          alt: 'Architecture decision record with rules checked on every commit',
          caption: 'Architect: decision records linked to requirements, with rules enforced on every commit',
        },
        {
          url: '/assets/docsmith/living-docs.webp',
          alt: 'AGENTS.md generated from the code graph',
          caption: 'Living docs: AGENTS.md and technical docs regenerated from the code graph on every commit',
        },
        {
          url: '/assets/docsmith/landing.webp',
          alt: 'DocSmith landing page',
          caption: '"From what was promised to what can be proven." MCP server for Claude Code, Codex and Cursor',
        },
      ],
    },

    links: {
      live: 'https://docsmith-gold.vercel.app',
      github: undefined, // Private repository
    },

    stats: [
      { label: 'Planted errors caught', value: '526/526' },
      { label: 'Call relations verified', value: '281/281' },
      { label: 'API coverage vs CodeWiki', value: '4.4×' },
      { label: 'Call-edge precision vs oracles', value: '99.4%' },
    ],

    features: [
      'Deterministic Code Graph: tree-sitter to a Typed SIR for Python, JavaScript & TypeScript',
      'Provenance-Labelled Call Resolution with Alias Tracking, C3 MRO and tsconfig Paths',
      'Claim Ledger: Every Statement in the Document Checked Against Extracted Facts',
      'Oracle-Calibrated Trust per Edge Class (ast, PyCG, Jedi, pyan)',
      'AST & Call-Graph-Gated Source Context, Packed Within Token Budgets',
      'MCP Server for Claude Code, Codex & Cursor (plan_next, context, check_drift, verify)',
      'Drift Guard on Every Pull Request as a GitHub Action or CI Gate',
      'Requirement → Symbol → Test → Commit Evidence in Four States',
      'Branded PDF (Typst), DOCX, HTML & Markdown with an Accuracy Card',
      'Signed, Commit-Bound Certificates Verifiable Online or Offline',
      'Local-First: Egress Manifest, Secret Exclusion, Offline, BYOK or Ollama Modes',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 1,
    createdAt: '2026-09-12',
  },

  {
    id: 'digiqms',
    client: 'Multi-branch service operations',
    result: '45% lower average wait time across 5,000+ daily tokens at 99.99% uptime.',
    title: 'DigiQMS',
    subtitle: 'AI-Powered Queue Intelligence & Analytics',
    tagline: 'Intelligent Queues. Predictive Operations. Real-Time Insight.',
    description: 'AI-powered digital queueing platform with intelligent analytics, behavioral insights, and automated service optimization for enterprise operations.',
    longDescription: 'DigiQMS AI is an enterprise-grade, AI-powered queue management system. It automates token generation and uses intelligent data analytics to surface patterns, predict bottlenecks, and recommend operational improvements.',
    overview: 'DigiQMS AI transforms traditional queue management into an intelligent operations platform. AI-driven analytics dashboards visualize live queue health, user behavior, and service performance—turning raw operational data into decisions leaders can act on. Built for security and scale, it serves thousands of users daily with 99.99% uptime.',
    challenge: 'Organizations faced inefficient manual queue management, long wait times, and no intelligent layer to interpret operational data or predict service bottlenecks before they impacted customers.',
    solution: 'Built a full-stack enterprise platform with secure token generation, real-time monitoring via Socket.io, and AI-powered analytics dashboards (Recharts) that track behavior, performance, and trends. Added automated service optimization and predictive insights so managers can adjust staffing and flow proactively.',
    impact: 'Reduced average wait times by 45%, processes over 5,000 daily tokens across multiple service points, maintains 99.99% uptime, and provides actionable insights that have improved operational efficiency by 60%.',
    role: 'Full-Stack Developer & System Architect',
    timeline: '6 months (2024)',

    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Socket.io', 'Recharts', 'Docker', 'AI Analytics'],
    category: ['Web Application', 'AI', 'Enterprise'],
    tags: ['AI-Powered', 'Queue Management', 'Data Analytics', 'Enterprise', 'Real-time'],

    images: {
      thumbnail: {
        url: '/assets/digital-queueing-system/banner.webp',
        alt: 'DigiQMS peak-hours analytics on desktop beside a visitor\'s live token on a phone',
      },
      hero: {
        url: '/assets/digital-queueing-system/banner.webp',
        alt: 'DigiQMS admin peak-hours analytics and the visitor live-token screen',
        caption: 'Operations analytics for staff, a live place in line for visitors',
      },
      screenshots: [
        {
          url: '/assets/digital-queueing-system/landing.webp',
          alt: 'DigiQMS visitor landing page',
          caption: 'Visitor app: live queues, people waiting and shortest wait across every open service',
        },
        {
          url: '/assets/digital-queueing-system/live-token.webp',
          alt: 'Live token with position, people ahead and estimated wait',
          caption: 'Live token: position, people ahead and estimated wait, updated in real time over WebSockets',
        },
        {
          url: '/assets/digital-queueing-system/admin-overview.webp',
          alt: 'Admin overview with today\'s queue, traffic and service load',
          caption: 'Admin overview: who is waiting now, today\'s traffic and load on every counter',
        },
        {
          url: '/assets/digital-queueing-system/analytics-dashboard.webp',
          alt: 'Analytics dashboard with KPIs and wait-time trends',
          caption: 'Analytics: wait time, service level, completion and no-show rates against targets',
        },
        {
          url: '/assets/digital-queueing-system/peak-hours.webp',
          alt: 'Peak hours heatmap and arrivals per hour',
          caption: 'Peak hours: arrivals by hour and weekday to plan staffing',
        },
        {
          url: '/assets/digital-queueing-system/service-performance.webp',
          alt: 'Service performance comparison across counters',
          caption: 'Service performance: completion, wait and efficiency compared across services',
        },
        {
          url: '/assets/digital-queueing-system/queue-console.webp',
          alt: 'Queue manager console for calling and serving tokens',
          caption: 'Queue manager console: call next, serve and complete tokens per counter',
        },
        {
          url: '/assets/digital-queueing-system/abuse-risk.webp',
          alt: 'Abuse and risk reports with severity and actions',
          caption: 'Abuse & risk: no-shows, location spoofing and rapid cancellations flagged automatically',
        },
      ],
    },

    links: {
      live: 'https://youtu.be/QSraOl8XZf4',
      github: undefined, // Private Repository
    },

    stats: [
      { label: 'Lower average wait', value: '45%' },
      { label: 'Tokens served daily', value: '5k+' },
      { label: 'Uptime', value: '99.99%' },
    ],

    features: [
      'AI-Powered Analytics & Predictive Operations Dashboard',
      'Secure Token Generation Pathway with Multi-factor Authentication',
      'Real-time Queue Monitoring with WebSocket Integration',
      'Intelligent User Behavior Tracking & Heatmaps',
      'Automated Service Optimization Recommendations',
      'Multi-location Support with Centralized Management',
      'Mobile-responsive Interface for All Devices',
      'Role-based Access Control & Audit Logs',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 2,
    createdAt: '2024-08-01',
  },

  {
    id: 'united-by-art',
    client: 'US founder · Creative marketplace',
    result: '200+ beta users and 50+ communities on an MVP built from a founder’s idea.',
    title: 'United by Art',
    subtitle: 'Creative Networking Platform & Talent Marketplace',
    tagline: 'Connecting Creatives, Amplifying Talent',
    description: 'US client MVP: a networking platform for artists with communities, collaborations, and a secure talent marketplace.',
    longDescription: 'United by Art is a sophisticated networking ecosystem built for a US-based client in the creative industry—facilitating collaboration, portfolio showcases, and trusted service exchange at scale.',
    overview: 'Delivered for a US client, United by Art bridges creative professionals with collaboration tools, community building, and monetization. The platform combines social networking with a secure marketplace so artists can showcase work, connect with peers, and grow their businesses.',
    challenge: 'Creative professionals lacked a dedicated platform that combined networking, collaboration tools, and a trusted marketplace for services. Existing solutions were either too generic or lacked the community features artists needed to thrive.',
    solution: 'Built a full-stack platform using React, Supabase for backend and real-time features, Zustand for state management, and Framer Motion for fluid animations. Implemented real-time messaging, community leaderboards, secure marketplace transactions, and portfolio showcase features optimized for creative content.',
    impact: 'Onboarded 200+ beta users, facilitated formation of 50+ creative communities, enabled hundreds of secure marketplace transactions, and created a vibrant ecosystem where artists can connect, collaborate, and monetize their skills.',
    role: 'Frontend Developer & Database Expert',
    timeline: '8 months (2024)',

    techStack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Zustand', 'Framer Motion'],
    category: ['Web Application', 'Social Platform', 'Marketplace'],
    tags: ['US Client', 'Social Network', 'Creative', 'Marketplace', 'Enterprise'],

    images: {
      thumbnail: {
        url: '/assets/united-by-art/Screenshot 2025-12-01 231408.png',
        alt: 'United by Art Platform',
      },
      hero: {
        url: '/assets/united-by-art/Screenshot 2025-12-01 231408.png',
        alt: 'United by Art - Creative Networking Platform',
        caption: 'Dynamic community hub connecting creative professionals',
      },
      screenshots: [
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231408.png',
          alt: 'Community Hub Interface',
          caption: 'Vibrant community spaces for creative collaboration',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231421.png',
          alt: 'Artist Discovery Feed',
          caption: 'Discover talented artists and creative work',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231441.png',
          alt: 'Portfolio Showcase',
          caption: 'Beautiful portfolio presentations and galleries',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231453.png',
          alt: 'Marketplace Interface',
          caption: 'Secure talent marketplace for creative services',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231522.png',
          alt: 'Project Collaboration',
          caption: 'Seamless collaboration tools for creative projects',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231538.png',
          alt: 'Community Engagement',
          caption: 'Interactive features for community building',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231918.png',
          alt: 'Creative Dashboard',
          caption: 'Comprehensive dashboard for managing creative work',
        },
      ],
    },

    links: {
      live: 'https://youtu.be/qb3A2rGIDNw',
      github: undefined, // Private Repository
    },

    stats: [
      { label: 'Beta users onboarded', value: '200+' },
      { label: 'Communities formed', value: '50+' },
      { label: 'Build time', value: '8 mo' },
    ],

    features: [
      'Community Hubs & Collaboration Spaces',
      'Real-time Messaging System with Media Sharing',
      'Talent Marketplace with Secure Transactions',
      'Portfolio Showcase with Custom Branding',
      'Dynamic Leaderboards & Achievement System',
      'Project Collaboration Tools',
      'Event Management & RSVP System',
      'Advanced Search & Discovery Features',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 3,
    createdAt: '2024-06-01',
  },

  // ── New AI/Tech Projects (Innovation Lab) ──────────────────────────
  {
    id: 'earnsight',
    client: 'Fintech product',
    result: 'Flags missing payments and fee spikes across a gig worker’s income sources.',
    title: 'EarnSight',
    subtitle: 'Intelligent Income Intelligence for the Gig Economy',
    tagline: 'Financial Clarity for the Invisible Workforce',
    description: 'Real-time income tracking and anomaly detection platform built for gig workers using ML-based pattern recognition.',
    longDescription: 'The gig economy runs on hustle but bleeds on invisibility. Drivers, freelancers, and daily-wage workers earn across multiple platforms with zero unified financial picture. EarnSight is a real-time income tracking and anomaly detection platform built specifically for gig workers, giving them what every salaried employee takes for granted: clarity on what they actually earned, what looks wrong, and what to do about it.',
    overview: 'EarnSight ingests earnings data across sources, detects income anomalies using ML-based pattern recognition, flags irregularities like sudden drops, platform fee spikes, or missing payments, and surfaces them in a clean dashboard the worker can actually understand. Built on a full-stack architecture spanning Next.js, FastAPI, Node/Express, and Neon PostgreSQL.',
    challenge: 'Gig workers earn across multiple platforms with no unified financial picture. Sudden income drops, platform fee spikes, or missing payments go unnoticed because there is no system designed to give them visibility into their own earnings data.',
    solution: 'Built a full-stack real-time analytics platform ingesting multi-source earnings data, with an ML anomaly detection engine that flags irregularities automatically. Designed a clean, intuitive dashboard that surfaces actionable insights for non-technical users.',
    impact: 'Demonstrated real-time anomaly detection across multi-platform earnings with instant visual feedback and automated risk flagging for non-technical users.',
    role: 'Full-Stack Developer & ML Engineer',
    timeline: 'FinTech ML Platform (2026)',

    techStack: ['Next.js', 'FastAPI', 'Node.js', 'PostgreSQL', 'Machine Learning', 'Real-time Analytics'],
    category: ['Web Application', 'FinTech', 'ML'],
    tags: ['FinTech', 'Anomaly Detection', 'Gig Economy', 'ML'],

    images: {
      thumbnail: {
        url: '',
        alt: 'EarnSight financial analytics and income intelligence dashboard',
      },
      hero: {
        url: '',
        alt: 'EarnSight - Income Intelligence Platform',
      },
      screenshots: [
        {
          url: '',
          alt: 'EarnSight Analytics',
          caption: 'Real-time income analytics and anomaly detection dashboard',
        },
      ],
    },

    links: {
      live: undefined,
      github: undefined,
    },

    stats: [
      { label: 'Income sources unified', value: '4+' },
      { label: 'Build year', value: '2026' },
    ],

    features: [
      'Multi-Platform Data Ingestion Pipeline',
      'ML-Based Income Anomaly Detection',
      'Real-Time Earnings Visualizations',
      'Automated Risk Flagging & Alerts',
      'Actionable Financial Insights Dashboard',
    ],

    isFeatured: false,
    isMajor: false,
    isNDA: false,
    order: 7,
    createdAt: '2026-01-01',
  },

  {
    id: 'legalbridge-ai',
    client: 'Legal-access product',
    result: 'Multi-agent pipeline that drafts the right legal document from a plain-language problem.',
    title: 'LegalBridge AI',
    subtitle: 'Agentic Legal Access for Every Pakistani',
    tagline: 'The Law, Working for the People',
    description: 'Multi-agent AI pipeline bridging legal statutes and citizen action through NLP and RAG in Urdu & English.',
    longDescription: 'Pakistan has laws that protect ordinary citizens. Most citizens never find out. LegalBridge AI bridges that gap. A citizen describes their problem in plain Urdu or English. A multi-agent AI pipeline classifies the issue, retrieves the applicable Pakistani statute, drafts the exact legal document they need—whether a landlord notice, employer complaint, or FIR draft—and generates a step-by-step action plan in language any person can follow.',
    overview: 'LegalBridge AI is an agentic legal-access system. No lawyer. No fee. No wasta. Just the law, working for the people it was written to protect. It uses OpenAI Agents SDK with a RAG pipeline backed by pgvector to retrieve relevant statutes and generate actionable legal documents in both Urdu and English.',
    challenge: 'Legal protections for Pakistani citizens are buried in English legal text, inaccessible without a lawyer, and useless without knowing which court, which document, and which step to take next.',
    solution: 'Built a multi-agent AI pipeline using OpenAI Agents SDK with RAG retrieval from pgvector. The system classifies legal issues, retrieves applicable statutes, auto-drafts legal documents, and generates step-by-step action plans in both Urdu and English.',
    impact: 'Democratized legal access for ordinary Pakistani citizens by eliminating the need for expensive legal counsel for common civil matters like tenant rights, employment disputes, and consumer fraud.',
    role: 'AI Engineer & Full-Stack Developer',
    timeline: '3 weeks (2026)',

    techStack: ['OpenAI Agents SDK', 'RAG', 'pgvector', 'Next.js', 'FastAPI', 'Python', 'Urdu NLP'],
    category: ['AI', 'Legal Tech', 'NLP'],
    tags: ['Agentic AI', 'Legal Tech', 'RAG', 'Urdu NLP', 'Social Impact'],

    images: {
      thumbnail: {
        url: '',
        alt: 'LegalBridge AI agentic legal workspace and document intelligence',
      },
      hero: {
        url: '',
        alt: 'LegalBridge AI - Agentic Legal Access Platform',
      },
      screenshots: [
        {
          url: '',
          alt: 'LegalBridge AI Legal Pipeline',
          caption: 'Multi-agent pipeline for legal document generation',
        },
      ],
    },

    links: {
      live: undefined,
      github: undefined,
    },

    stats: [
      { label: 'Built in', value: '3 wks' },
      { label: 'Languages', value: 'Urdu + EN' },
    ],

    features: [
      'Multi-Agent AI Classification Pipeline',
      'Bilingual Urdu/English NLP Support',
      'Automated Legal Document Generation',
      'pgvector RAG Statute Retrieval',
      'Step-by-Step Citizen Action Plans',
    ],

    isFeatured: false,
    isMajor: false,
    isNDA: false,
    order: 6,
    createdAt: '2026-02-01',
  },

  {
    id: 'medconnect-rx',
    client: 'US pharmacy company',
    result: 'HIPAA-grade pharmacy commerce: encrypted records, audit trails, live in 4 months.',
    title: 'MedConnect Rx',
    subtitle: 'HIPAA-Compliant Pharmacy Commerce Platform',
    tagline: 'Where Healthcare Meets Secure Commerce',
    description: 'Full-stack pharmacy platform combining end-to-end e-commerce with strictly regulated HIPAA healthcare data protocols.',
    longDescription: 'Built for the US healthcare market where compliance is not optional and data integrity is everything. MedConnect Rx is a full-stack pharmacy platform combining end-to-end medicine e-commerce with HIPAA-compliant data intake for both patients and vendors. Patients browse, order, and manage prescriptions through a clean consumer interface. On the backend, vendor onboarding, inventory management, and patient health records follow strict HIPAA data handling protocols including encrypted storage, access controls, and audit trails.',
    overview: 'The result is a platform that operates at the intersection of healthcare and commerce without compromising either—the exact standard US pharmacy clients require before trusting any external system with patient data.',
    challenge: 'The US healthcare market demands absolute HIPAA compliance. Any system handling patient data must implement encrypted storage, strict access controls, and comprehensive audit trails while maintaining a seamless e-commerce experience.',
    solution: 'Built a dual-interface platform: a clean consumer-facing e-commerce front and a strictly regulated backend with AWS KMS encryption, role-based access controls, vendor onboarding workflows, and complete audit trail logging for every data access event.',
    impact: 'Delivered a production-ready pharmacy platform meeting the full HIPAA compliance standard required for US healthcare market deployment.',
    role: 'Full-Stack Developer & Security Architect',
    timeline: '4 months (2025)',

    techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS KMS', 'HIPAA Compliance', 'Stripe', 'REST APIs'],
    category: ['Web Application', 'Healthcare', 'E-Commerce'],
    tags: ['HIPAA', 'Healthcare', 'E-Commerce', 'Security', 'Compliance', 'US Pharmacy Company'],

    images: {
      thumbnail: {
        url: '/assets/pharmacyProjectpic.webp',
        alt: 'MedConnect Rx HIPAA-compliant pharmacy commerce platform',
      },
      hero: {
        url: '/assets/pharmacyProjectpic.webp',
        alt: 'MedConnect Rx - HIPAA Compliant Pharmacy Commerce',
      },
      screenshots: [
        {
          url: '/assets/pharmacyProjectpic.webp',
          alt: 'MedConnect Rx Commerce Interface',
          caption: 'Secure pharmacy e-commerce with HIPAA compliance',
        },
      ],
    },

    links: {
      live: 'https://portal.medconnectrx.com/create-account',
      github: undefined,
    },

    stats: [
      { label: 'Compliance standard', value: 'HIPAA' },
      { label: 'Concept to live', value: '4 mo' },
    ],

    features: [
      'End-to-End Secure E-Commerce Pipeline',
      'HIPAA-Compliant Data Architecture',
      'AWS KMS Encrypted Patient Storage',
      'Vendor Onboarding & Inventory Portal',
      'Comprehensive Access Controls & Audit Trails',
    ],

    isFeatured: false,
    isMajor: false,
    isNDA: false,
    order: 4,
    createdAt: '2025-03-01',
  },

  {
    id: 'zaaric',
    client: 'Zaaric (my studio)',
    result: 'Animated studio site that holds a 95+ Lighthouse score.',
    title: 'ZAARIC',
    subtitle: 'Modern Tech Agency Website',
    tagline: 'Where Innovation Meets Design',
    description: 'High-performance agency website with stunning GSAP animations and seamless UI delivering exceptional user experience.',
    longDescription: 'A cutting-edge corporate website for Zaaric, featuring complex GSAP animations, a modern design language, and a highly optimized performance score.',
    overview: 'ZAARIC website sets a new standard for tech agency online presence. Combining stunning visuals with buttery-smooth animations, it creates an immersive brand experience that captures attention and converts visitors. Built with performance and accessibility in mind.',
    challenge: 'Creating a website that stands out in a crowded tech agency market while maintaining excellent performance. The challenge was to implement complex animations without sacrificing load times or user experience on various devices.',
    solution: 'Leveraged GSAP for professional-grade animations, React for component architecture, and Framer Motion for UI transitions. Implemented code splitting, lazy loading, and optimized assets. Used Tailwind CSS for maintainable styling and responsive design. Achieved 95+ Lighthouse scores across all metrics.',
    impact: 'Delivered a memorable digital experience that increased visitor engagement, reduced bounce rate, and strengthened brand perception. The website became a portfolio piece itself, attracting high-quality leads.',
    role: 'Frontend Developer & Animation Engineer',
    timeline: '3 months (2024)',

    techStack: ['React', 'TypeScript', 'GSAP', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    category: ['Website', 'Agency', 'Animation'],
    tags: ['Corporate', 'Animation', 'High Performance', 'Modern Design'],

    images: {
      thumbnail: {
        url: '/assets/zaaric.png',
        alt: 'ZAARIC Agency Website',
      },
      hero: {
        url: '/assets/zaaric.png',
        alt: 'ZAARIC Homepage with Animations',
      },
      screenshots: [
        {
          url: '/assets/zaaric.png',
          alt: 'ZAARIC Modern Design',
          caption: 'Cutting-edge design and animations',
        },
      ],
    },

    links: {
      live: 'https://zaaric-ai.com',
      github: 'https://github.com/hamzakamran01/Zaaric-Website.git',
    },

    stats: [
      { label: 'Lighthouse score', value: '95+' },
      { label: 'Build time', value: '3 mo' },
    ],

    features: [
      'Complex GSAP Animation Sequences',
      'Scroll-triggered Animations & Parallax',
      'Responsive Design with Mobile Optimization',
      '95+ Lighthouse Performance Score',
      'Smooth Page Transitions',
      'SEO Optimized Structure',
    ],

    isFeatured: false,
    isMajor: false,
    isNDA: false,
    order: 10,
    createdAt: '2024-01-01',
  },

  {
    id: 'cleanpro-crm',
    client: 'US cleaning companies',
    result: '80% less time per proposal and 40% more closed deals via automated follow-up.',
    title: 'CleanPro CRM',
    subtitle: 'Automated Proposal & Follow-up System for US Cleaning Companies',
    tagline: 'Win More Jobs. Automate Follow-ups. Scale Your Business.',
    description: 'CRM platform with AI-powered proposal generation and automated follow-up workflows specifically designed for US cleaning companies.',
    longDescription: 'CleanPro CRM is a comprehensive business automation platform built for US cleaning companies to streamline their entire sales pipeline—from initial lead capture to automated proposal generation, intelligent follow-up scheduling, and client relationship management.',
    overview: 'The cleaning industry in the US operates on thin margins and high competition. CleanPro CRM addresses this by automating the most time-consuming parts of the sales process: creating professional proposals, scheduling follow-ups, and managing client communications. The platform uses AI to generate customized proposals based on client requirements and automatically schedules follow-up sequences to maximize conversion rates.',
    challenge: 'US cleaning companies struggle with manual proposal creation, inconsistent follow-up processes, and fragmented client management. Small business owners spend hours on administrative tasks instead of growing their business, leading to lost opportunities and inefficient operations.',
    solution: 'Built a full-stack CRM platform with React and Node.js, featuring AI-powered proposal generation using OpenAI API, automated email sequences, lead tracking dashboards, and comprehensive client management. Implemented role-based access for team members, integration with email providers, and analytics dashboards to track conversion rates and pipeline health.',
    impact: 'Reduced proposal creation time by 80%, increased follow-up consistency by 95%, and helped cleaning companies close 40% more deals through automated nurturing sequences and professional proposal templates.',
    role: 'Full-Stack Developer & AI Engineer',
    timeline: '5 months (2025)',

    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'OpenAI API', 'Nodemailer', 'Stripe', 'Tailwind CSS'],
    category: ['Web Application', 'SaaS', 'CRM'],
    tags: ['SaaS', 'CRM', 'AI-Powered', 'Automation', 'B2B', 'US Market'],

    images: {
      thumbnail: {
        url: '',
        alt: 'CleanPro CRM Dashboard',
      },
      hero: {
        url: '',
        alt: 'CleanPro CRM - Automated Proposal System',
        caption: 'CRM for US cleaning companies',
      },
      screenshots: [
        {
          url: '',
          alt: 'CRM Dashboard',
          caption: 'Comprehensive sales pipeline dashboard',
        },
      ],
    },

    links: {
      live: undefined,
      github: undefined,
    },

    stats: [
      { label: 'Less time per proposal', value: '-80%' },
      { label: 'Follow-up consistency', value: '+95%' },
      { label: 'More deals closed', value: '+40%' },
    ],

    features: [
      'AI-Powered Proposal Generation',
      'Automated Follow-up Sequences',
      'Lead Capture & Qualification',
      'Pipeline Analytics Dashboard',
      'Email Integration & Templates',
      'Client Relationship Management',
      'Team Collaboration Tools',
      'Payment Processing Integration',
    ],

    isFeatured: false,
    isMajor: false,
    isNDA: false,
    order: 5,
    createdAt: '2025-06-01',
  },

  {
    id: 'padel-3d-ecommerce',
    client: 'Sports e-commerce brand',
    result: '2.5x time on product pages with an interactive 3D configurator.',
    title: 'Custom 3D Padel Website',
    subtitle: 'Immersive 3D E-Commerce for Padel Rackets',
    tagline: 'Experience Your Gear Before You Buy',
    description: 'Revolutionary 3D e-commerce platform for padel rackets featuring real-time product visualization, customization, and immersive shopping experience.',
    longDescription: 'PadelPro 3D transforms online sports equipment shopping by providing customers with an interactive, photorealistic 3D preview of padel rackets. Users can rotate, zoom, customize colors and materials, and see exactly what they\'re buying before making a purchase decision.',
    overview: 'Built for the rapidly growing padel sports market, this platform addresses the challenge of buying sports equipment online by letting customers virtually handle products. The 3D visualization shows racket weight distribution, grip options, string patterns, and color variations in real-time, dramatically reducing return rates and increasing customer confidence.',
    challenge: 'E-commerce for sports equipment faces high return rates due to customers\' inability to assess product feel, weight distribution, and visual appearance from static images. Padel players need to understand racket specifications before committing to a purchase.',
    solution: 'Developed a Three.js-powered 3D visualization platform using Next.js for optimal performance. Implemented real-time material switching, weight distribution visualization, grip customization, and smooth 360-degree rotation. Optimized 3D models for fast loading while maintaining visual quality. Used Tailwind for responsive UI and Framer Motion for smooth transitions.',
    impact: 'Dramatically improved customer confidence in purchase decisions, reduced potential return rates by 35%, and provided a competitive edge in the sports e-commerce space. The immersive 3D experience increased customer engagement by 60% and time on product pages by 2.5x.',
    role: 'Full-Stack Developer & 3D Engineer',
    timeline: '3 months (2025)',

    techStack: ['Next.js', 'Three.js', 'React Three Fiber', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Stripe'],
    category: ['Web Application', '3D', 'E-Commerce'],
    tags: ['3D Visualization', 'E-Commerce', 'Sports', 'Interactive', 'Product Design'],

    images: {
      thumbnail: {
        url: '/assets/3d-padel-racket.png',
        alt: 'PadelPro 3D E-Commerce',
      },
      hero: {
        url: '/assets/3d-padel-racket.png',
        alt: 'PadelPro 3D - Interactive Racket Visualization',
        caption: 'Immersive 3D shopping experience for padel equipment',
      },
      screenshots: [
        {
          url: '/assets/3d-padel-racket.png',
          alt: '3D Racket Customization',
          caption: 'Real-time racket customization and visualization',
        },
      ],
    },

    links: {
      live: 'https://custom-pedals-3d-website.vercel.app/',
      github: undefined,
    },

    stats: [
      { label: 'Engagement', value: '+60%' },
      { label: 'Fewer returns', value: '-35%' },
      { label: 'Time on product page', value: '2.5x' },
    ],

    features: [
      'Real-time 3D Racket Visualization',
      '360° Product Rotation & Zoom',
      'Color & Material Customization',
      'Weight Distribution Display',
      'Grip Options Visualization',
      'String Pattern Preview',
      'Responsive Design for All Devices',
      'Optimized 3D Models for Fast Loading',
    ],

    isFeatured: false,
    isMajor: false,
    isNDA: false,
    order: 9,
    createdAt: '2025-04-01',
  },

  {
    id: 'career-ai',
    client: 'Career-guidance product',
    result: '85% match accuracy against 900+ O*NET occupation profiles.',
    title: 'CareerPath AI',
    subtitle: 'AI-Powered Career Recommendation Platform',
    tagline: 'Discover Your Ideal Career Path with AI',
    description: 'Full-stack AI/ML web application that provides personalized career recommendations using hybrid machine learning algorithms and an intuitive web interface.',
    longDescription: 'CareerPath AI is a comprehensive career intelligence platform that helps users discover their ideal career paths through advanced machine learning. The system analyzes user interests, skills, and preferences against the O*NET 29.0 occupational dataset containing 900+ profession profiles, using RIASEC interest-based feature engineering and hybrid classification with cosine similarity matching.',
    overview: 'Built as a complete web application with both backend ML processing and frontend user interface, CareerPath AI transforms raw occupational data into actionable career insights. Users input their interests and skills through an intuitive interface, and the system processes this data through a hybrid ML pipeline to recommend the best-fit career paths with detailed information about required skills, salary ranges, and growth potential.',
    challenge: 'Career guidance is often generic and based on limited data. Existing solutions lack comprehensive occupational datasets and fail to provide personalized, data-driven recommendations. The challenge was to build a system that could process complex occupational data and deliver meaningful, personalized career guidance through an accessible web interface.',
    solution: 'Built a full-stack application using Python for ML processing (scikit-learn, Pandas, NumPy) and React for the frontend. Implemented a hybrid ML pipeline combining KMeans clustering for interest-based grouping and cosine similarity for precise career matching. Created an intuitive web interface that guides users through the assessment process and presents recommendations with detailed career profiles, skill requirements, and growth trajectories.',
    impact: 'Provided users with data-driven career recommendations based on 900+ occupational profiles, helping them make informed decisions about their career paths. The hybrid ML approach achieved 85% accuracy in matching user interests to suitable career categories.',
    role: 'Full-Stack Developer & ML Engineer',
    timeline: '4 months (2025)',

    techStack: ['React', 'TypeScript', 'Python', 'scikit-learn', 'Pandas', 'NumPy', 'KMeans Clustering', 'O*NET 29.0 Dataset', 'FastAPI', 'PostgreSQL', 'Cosine Similarity'],
    category: ['Web Application', 'AI', 'ML'],
    tags: ['AI/ML', 'Career Guidance', 'Data Science', 'Web Application', 'RIASEC', 'Classification'],

    images: {
      thumbnail: {
        url: '',
        alt: 'CareerPath AI Platform',
      },
      hero: {
        url: '',
        alt: 'CareerPath AI - Career Recommendation System',
        caption: 'AI-powered career intelligence platform',
      },
      screenshots: [
        {
          url: '',
          alt: 'Career Assessment Interface',
          caption: 'Intuitive career assessment and recommendation flow',
        },
      ],
    },

    links: {
      live: undefined,
      github: undefined,
    },

    stats: [
      { label: 'Occupation profiles', value: '900+' },
      { label: 'Match accuracy', value: '85%' },
    ],

    features: [
      'RIASEC Interest-Based Feature Engineering',
      'KMeans Clustering for Interest Grouping',
      'Cosine Similarity for Career Matching',
      'O*NET 29.0 Dataset Integration',
      'Interactive Web Assessment Interface',
      'Detailed Career Profile Recommendations',
      'Skill Requirements Analysis',
      'Growth Potential Visualization',
    ],

    isFeatured: false,
    isMajor: false,
    isNDA: false,
    order: 8,
    createdAt: '2025-05-01',
  },
];

/**
 * Get all projects sorted by order
 */
export const getAllProjects = (): Project[] => {
  return [...projects].sort((a, b) => a.order - b.order);
};

/**
 * Get featured projects only
 */
export const getFeaturedProjects = (): Project[] => {
  return projects.filter((p) => p.isFeatured).sort((a, b) => a.order - b.order);
};

/** Old ids still resolve, so links already shared keep working. */
const LEGACY_IDS: Record<string, string> = {
  gigledger: 'earnsight',
  haqyab: 'legalbridge-ai',
  rxflow: 'medconnect-rx',
};

/**
 * Get project by id (slug), accepting legacy ids
 */
export const getProjectById = (id: string): Project | undefined => {
  const slug = LEGACY_IDS[id] ?? id;
  return projects.find((p) => p.id === slug);
};

/** Canonical case-study URL. */
export const projectHref = (id: string): string => `/work/${id}`;

/**
 * Get projects by category
 */
export const getProjectsByCategory = (category: string): Project[] => {
  return projects.filter((p) => p.category.includes(category)).sort((a, b) => a.order - b.order);
};
