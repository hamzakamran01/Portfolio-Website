// ============================================================================
// PROJECTS DATA — real work only. Every metric here must be one Hamza can
// source if a client asks (most come straight from each repository's own
// evaluation, code or docs). Every project has a system cover in
// /assets/covers/<id>.webp: its technical name, pipeline, core logic, results
// and stack. Real product screens float around it on the Work flight and fill
// the case-study gallery.
// ============================================================================

import { Project } from '../types';

/**
 * All portfolio projects with comprehensive data
 */
export const projects: Project[] = [
  {
    id: 'ai-health-dost',
    client: 'Health-tech product · Pakistan',
    result: 'Reads any lab report, prescription or discharge summary, has a person confirm every value, then answers questions from the patient’s own records with citations.',
    title: 'AI HealthDost',
    subtitle: 'Multimodal Medical-Record Intelligence with Grounded, Cited RAG',
    brief: 'Vision OCR and strict-schema extraction turn photos and PDFs into structured health records, with a human check before anything is saved. Five agents then embed, explain and trend each record, and a pgvector RAG layer answers in Urdu or English with citations.',
    tagline: 'Every test. Every prescription. Every visit. Remembered.',
    description: 'A private health memory for patients in Pakistan: multimodal document ingestion, a human-confirmed structured record, background agents for explanations and trends, and RAG chat grounded only in the patient’s own records.',
    longDescription: 'AI HealthDost is a production Next.js 16 application on Supabase (Postgres, pgvector, Storage, Auth) and OpenAI. It turns fragmented, paper-based medical records into one lifelong, queryable timeline: it reads each document, shows exactly what it found so the patient can correct it, explains it in plain English or Urdu, tracks every marker across reports, and answers questions with numbered citations to the exact record.',
    overview: 'Ingestion runs in two phases with a person in between. Preview stores the original in a pending bucket, deduplicates it by SHA-256, triages it (or rejects non-medical files), extracts text with PDF parsing or gpt-4o vision for photos and scanned pages, and produces strict-schema JSON at temperature 0, without writing a single durable row. Commit runs only after the patient has checked every value beside the original. It promotes the file to the vault, saves the record and its biomarker readings, then fans out to five agents: embedding (text-embedding-3-small, 1536-d), a fact store for conditions, medicines and allergies, a per-record explanation agent, a memory agent that recompiles the patient profile, and a trend agent that is also scheduled nightly for every user. Ask builds its context from the compiled profile, a translated English search query, the five most similar records above a 0.60 cosine threshold and the three newest, treats all document text as untrusted, and streams a cited answer.',
    challenge: 'Pakistan’s clinics and labs work in silos, and a patient’s history lives in paper reports, photos and WhatsApp forwards in mixed formats and languages. Generic chatbots hallucinate on medical data, OCR alone cannot be trusted with a dosage, and anything that stores health records has to be secure by default.',
    solution: 'I made the system deterministic first: status, change direction, alert rules, the patient profile and the daily summary are code, and models only read and write language. Every extraction and classification call uses an OpenAI strict JSON schema at temperature 0; nothing is committed until a person confirms it; the RAG layer may only answer from the patient’s own records and must cite them; red-flag questions trigger an emergency banner before any model runs. Security is layered: middleware guards every /api route and every route authenticates itself again, row-level security is on every table, background agents filter by user explicitly, cron routes check their own secret, and the whole AI budget is held under $0.10 per document and $1 per 100 chat turns.',
    impact: 'Patients get one lifelong, searchable health memory instead of a folder of paper: every report explained in plain words with questions for the doctor, marker trends against each report’s own reference range, calm rule-based alerts, a one-page brief for the next visit, and answers in English, Urdu or Roman Urdu that point to the exact record they came from.',
    role: 'Full-Stack Developer & AI Engineer',
    timeline: '4 months (2025)',

    techStack: ['Next.js 16', 'React 19', 'Supabase', 'PostgreSQL + pgvector', 'Row-Level Security', 'OpenAI gpt-4o', 'text-embedding-3-small', 'TanStack Query', 'Vercel Cron', 'Vitest'],
    category: ['Health AI', 'RAG', 'Multi-agent'],
    tags: ['AI-Powered', 'Health Tech', 'RAG', 'Multimodal', 'Document Intelligence'],

    images: {
      thumbnail: {
        url: '/assets/covers/ai-health-dost.webp',
        alt: 'AI HealthDost: the health dashboard, a cited answer to “What has changed since my last lab report?” and the HbA1c trend',
      },
      hero: {
        url: '/assets/covers/ai-health-dost.webp',
        alt: 'AI HealthDost: the health dashboard, a cited answer to “What has changed since my last lab report?” and the HbA1c trend',
        caption: 'From a photo of a report to a cited answer: every stage, and the rules that keep it safe',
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
      { label: 'Agents run on every saved record', value: '5' },
      { label: 'Values confirmed by a person before saving', value: '100%' },
      { label: 'AI cost budget per document', value: '<$0.10' },
    ],

    features: [
      'Two-Phase Ingestion: Preview, Human Check, Commit',
      'gpt-4o Vision Reading of Photos and Scanned Pages',
      'Strict JSON-Schema Extraction at Temperature 0',
      'Five-Agent Fan-out: Embedding, Facts, Explanation, Memory, Trends',
      'pgvector RAG with Cosine Threshold, Recency and Numbered Citations',
      'Cross-Lingual Retrieval: Urdu Questions, English Search',
      'Rule-Based Trend Alerts and Nightly Re-evaluation',
      'Row-Level Security on Every Table, Double API Authentication',
      'Prompt-Injection Defence: Document Text Treated as Untrusted',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 0,
    createdAt: '2025-01-01',
  },

  {
    id: 'fax-to-fhir',
    client: 'Own product · US specialty clinics and referral intake teams',
    result: 'Faxed referrals, handwriting included, become verified FHIR R4 records with evidence on every field and a named human approving every write: 0 duplicate resources across 200 forced worker crashes.',
    title: 'FaxToFHIR',
    subtitle: 'AI Referral Intake: Faxed Referrals to Verified FHIR R4 Records with Human-Approved, Exactly-Once Writes',
    brief: 'A deterministic pipeline with bounded AI: OCR and a schema-only vision LLM extract every field with its page, box and confidence, deterministic validators check NPI, NPPES and ICD-10-CM, and one idempotent FHIR transaction bundle with Provenance is written only after a coordinator approves.',
    tagline: 'The AI drafts, a person approves, nothing is written twice.',
    description: 'AI referral intake system that reads messy faxed referrals, extracts and validates every field with evidence, matches the patient and drafts a complete FHIR R4 referral that a coordinator approves in one click.',
    longDescription: 'FaxToFHIR turns faxed referral packets (poor scans, handwriting, several documents in one fax) into complete, verified FHIR R4 referrals. A deterministic, stage-per-job pipeline prepares, classifies, OCRs, extracts, validates, matches and routes every page; a review app puts the fax beside the drafted fields with evidence boxes; and an outbox relay writes one idempotent transaction bundle with Provenance to the EHR only after a named human approves.',
    overview: 'A fax arrives through a signed eFax or email webhook (HMAC with a replay window) or an upload, is hashed with SHA-256 so a resend is never processed twice, and enters a Postgres-backed pipeline. Pages are split, rotated, deskewed and quality-scored; each page is classified into nine document types so a packet with two patients becomes two drafts; OCR produces text with coordinates; and a vision LLM returns a strict schema in which every value carries its page, bounding box, raw text and confidence. Deterministic validators then check the NPI check digit and the NPPES registry, ICD-10-CM codes against the CMS code set, dates, phone, ZIP and state, payer names and OCR-versus-model agreement. The patient is matched against the EHR with precision-first scoring, and the document is routed to "ready" or "needs attention" with reason codes, urgency taken only from what the referrer wrote and an SLA clock. Coordinators work a keyboard-first review app (WCAG 2.1 AA) with the fax and its evidence side by side; on approval, one FHIR transaction writes Patient, Coverage, Practitioner, ServiceRequest, DocumentReference, Task and Provenance together. Missing information produces a letter and a FHIR CommunicationRequest, payer determinations are linked into a prior-auth checklist, and an MCP server lets staff use the same tools from Claude or any MCP client.',
    challenge: 'US specialty clinics still receive most referrals as faxed PDFs, often poor scans, sometimes handwritten, mixing a referral form with notes and an insurance card. Coordinators re-type each one into the EHR by hand. Automating it is easy to demo and hard to trust: a model that guesses a member ID, links the wrong patient or writes the same referral twice after a retry creates clinical and billing risk, and "95% accurate" means nothing unless it is measured on held-out data.',
    solution: 'I built it as a deterministic pipeline with bounded AI: models extract and explain, code validates and decides, and no model output can ever trigger a write. Each stage is an idempotent Postgres job (SELECT ... FOR UPDATE SKIP LOCKED, retries with backoff, dead-letter state) keyed by document, stage and stage version, with a tested state machine in which only a human approval reaches WRITING. Extraction uses versioned prompts and schema-only output with no tools, and every value must be grounded in OCR text on a page and box; confidence combines the model score, the validator result and OCR agreement, and it only orders the queue and highlights fields. Approval commits the approved values to a transactional outbox in the same transaction as the state change; a relay leases each row, re-checks a kill switch right before sending, and posts one FHIR transaction bundle in which every entry is a conditional create on a stable identifier and tagged with the approval key, so a replay after any crash creates nothing. Every state change appends to a hash-chained audit log, OpenTelemetry spans leave only through a PHI-masking exporter, and cost per referral is recorded per stage. Medplum and HAPI FHIR sit behind one adapter, OpenAI and Claude on Bedrock behind a provider protocol, and AWS Textract with a local Tesseract fallback behind an OCR port.',
    impact: 'Every number is measured on synthetic data and published as measured. Across 50 forced worker kills against the test target plus three runs of 50 against live Medplum 5.2.18, the write path produced 0 duplicate resources; on HAPI FHIR 8.6.0, six racing replays created nothing and four overlapping first writes left exactly one copy. Patient matching reached 100% precision at the default threshold on 170 generated patients (94% recall). Log and trace canary tests in CI find no PHI, and the kill switch stops new writes within about a second. The eval harness covers 340 documents across five tiers (clean, fax-degraded, handwritten, multi-document packets and phone captures) with a held-out split that code refuses to tune on, and a zero-tolerance replay gate runs on every pull request. Over 600 tests, 23 architecture decision records, a STRIDE threat model and an operations runbook ship with the code.',
    role: 'Product Architect & Lead Engineer',
    timeline: '2026',

    techStack: ['Python 3.12', 'FastAPI', 'Pydantic v2', 'PostgreSQL 16', 'Next.js 16', 'TypeScript', 'FHIR R4 · Medplum · HAPI', 'Model Context Protocol', 'OpenAI · Claude on Bedrock', 'AWS Textract · Tesseract', 'OpenTelemetry', 'Docker · GitHub Actions'],
    category: ['Healthcare AI', 'Interoperability', 'MCP'],
    tags: ['AI Agents', 'FHIR', 'Healthcare', 'Document AI', 'Human in the Loop', 'MCP', 'Evals'],

    images: {
      thumbnail: {
        url: '/assets/covers/fax-to-fhir.webp',
        alt: 'FaxToFHIR: a handwritten referral fax, the review app with evidence boxes on every extracted field, and the idempotent FHIR transaction bundle',
      },
      hero: {
        url: '/assets/covers/fax-to-fhir.webp',
        alt: 'FaxToFHIR: a handwritten referral fax, the review app with evidence boxes on every extracted field, and the idempotent FHIR transaction bundle',
        caption: 'From a handwritten fax to one idempotent FHIR transaction: evidence on every field, a person approving every write',
      },
      screenshots: [
        {
          url: '/assets/fax-to-fhir/review.webp',
          alt: 'Review workspace: the faxed referral beside the extracted fields, the low-confidence member ID highlighted on the page',
          caption: 'Review: every value linked to its box on the fax; the low-confidence member ID is flagged for a human',
        },
        {
          url: '/assets/fax-to-fhir/patient-match.webp',
          alt: 'Patient matching: the existing EHR patient at a match score of 97, a weaker candidate, and the option to create a new patient',
          caption: 'Precision-first patient matching against the EHR, read-only, with a human choosing',
        },
        {
          url: '/assets/fax-to-fhir/queue.webp',
          alt: 'Review queue sorted by priority and SLA, with STAT and urgent referrals first',
          caption: 'Queue by priority and SLA; urgency comes only from what the referrer wrote',
        },
        {
          url: '/assets/fax-to-fhir/written.webp',
          alt: 'Approved referral written to the EHR: seven resources, five new and two already present',
          caption: 'Approved, sent and written: one transaction bundle with Provenance, safe to replay',
        },
        {
          url: '/assets/fax-to-fhir/dashboard.webp',
          alt: 'Operations dashboard with turnaround, auto-draft rate, edit rate and cost per referral',
          caption: 'Operations: turnaround, auto-draft rate, field edit rate and cost per referral by stage',
        },
        {
          url: '/assets/fax-to-fhir/write-operations.webp',
          alt: 'Write operations console with the kill switch and outbox counts',
          caption: 'Write operations: the outbox and a kill switch that stops new EHR writes within a second',
        },
      ],
    },

    links: {
      live: undefined,
      github: 'https://github.com/hamzakamran01/fax-to-fhir',
    },

    stats: [
      { label: 'Duplicate resources in 200 forced crashes', value: '0' },
      { label: 'Patient-match precision (170 patients)', value: '100%' },
      { label: 'Synthetic eval documents, 5 tiers', value: '340' },
      { label: 'Automated tests', value: '600+' },
    ],

    features: [
      'Signed eFax and Email Webhooks (HMAC, Replay Window) with SHA-256 Dedupe',
      'Page Preparation: Split, Rotate, Deskew, Quality Score and "Needs Re-fax" Flags',
      'Page Classification and Packet Splitting into Separate Referrals',
      'Schema-Only Vision LLM Extraction with Page, Box and Confidence on Every Value',
      'Deterministic Validators: NPI Check Digit, NPPES, ICD-10-CM, Dates, Payers, OCR Agreement',
      'Precision-First Patient Matching Against the EHR (Jaro-Winkler, DOB, Member ID)',
      'Keyboard-First Review App with a Side-by-Side Evidence Viewer (WCAG 2.1 AA)',
      'Exactly-Once Write-Back: Transactional Outbox, Conditional Creates, FHIR Provenance',
      'Hash-Chained Audit Log, Kill Switch and PHI-Masked OpenTelemetry Tracing',
      'Missing-Information Outreach as FHIR CommunicationRequest; Prior-Auth Checklists',
      'MCP Server over OAuth with Content-Bound Approval Tokens for the One Write Tool',
      'Eval Harness: 340 Synthetic Documents, Held-Out Split and a Replay Gate in CI',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 1,
    createdAt: '2026-12-05',
  },

  {
    id: 'docsmith',
    client: 'Own product · Software agencies, freelancers & agent-driven teams',
    result: 'Every statement in the handover is checked against a deterministic code graph: 526 of 526 planted errors caught, 281 of 281 call relations verified.',
    title: 'DocSmith',
    subtitle: 'Deterministic Code-Graph Verification Engine for AI-Written Software',
    brief: 'tree-sitter parses Python, JavaScript and TypeScript into a typed code graph with provenance on every call edge. The LLM only writes prose, and every sentence is checked claim by claim against that graph before it reaches a signed, commit-bound report.',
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
    category: ['AI Developer Tools', 'Static Analysis', 'MCP'],
    tags: ['AI Agents', 'MCP', 'Static Analysis', 'Verification', 'Local-First', 'Developer Tools'],

    images: {
      thumbnail: {
        url: '/assets/covers/docsmith.webp',
        alt: 'DocSmith: the evidence matrix of an acceptance report, with a drift-guard test failing and then passing in Claude Code',
      },
      hero: {
        url: '/assets/covers/docsmith.webp',
        alt: 'DocSmith: the evidence matrix of an acceptance report, with a drift-guard test failing and then passing in Claude Code',
        caption: 'The model writes prose; the code graph owns every fact, and every sentence is checked against it',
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
      { label: 'Call-edge precision vs independent oracles', value: '99.4%' },
      { label: 'Public API coverage vs CodeWiki', value: '4.4×' },
      { label: 'Call relations verified', value: '281/281' },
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
    order: 2,
    createdAt: '2026-09-12',
  },

  {
    id: 'digiqms',
    client: 'Multi-branch service operations',
    result: '45% lower average wait time across 5,000+ daily tokens at 99.99% uptime.',
    title: 'DigiQMS',
    subtitle: 'Event-Driven Queue Orchestration with Geofenced Presence and Live Analytics',
    brief: 'A NestJS queue engine issues tokens behind OTP auth and rate limits, then verifies each visitor’s presence with Haversine geofencing on 10–30 second sweeps. Socket.io pushes position and ETA live, while scheduled aggregation drives peak-hour, SLA and abuse-risk analytics.',
    tagline: 'Intelligent queues. Predictive operations. Real-time insight.',
    description: 'Real-time digital queue platform: secure token issuance, geofenced presence checks, live position and wait estimates over WebSockets, and an operations analytics suite for staffing, service levels and abuse.',
    longDescription: 'DigiQMS replaces paper tickets and crowded waiting rooms with a real-time queue: visitors take a token from their phone, watch their position and estimated wait update live, and only need to be nearby when their turn comes. Behind it is a NestJS backend with Prisma on PostgreSQL, Bull jobs on Redis, a Socket.io gateway and a Next.js admin and visitor app.',
    overview: 'The backend is split into NestJS modules for auth, tokens, queue, presence, notifications, abuse, analytics and admin over a ten-model Prisma schema. Token issuance sits behind email or SMS OTP verification, JWT access and refresh tokens, per-service rules (one active token per service, three a day) and layered rate limiting. Scheduled jobs run presence sweeps every 10 and 30 seconds, per-minute housekeeping and nightly aggregation: presence is checked with a Haversine distance against each branch’s geofence radius, and visitors who leave are auto-cancelled and logged. Every change is broadcast to Socket.io rooms per service, so positions, people ahead and ETA update without polling. The analytics service computes overview KPIs, wait-time trends, peak-hour heatmaps, service performance, user behaviour, SLA compliance and status distribution behind a cache that is invalidated per service.',
    challenge: 'Branches ran on paper tickets and guesswork: long, crowded waiting rooms, people holding places they never used, and managers with no data on when demand peaked or which counter was falling behind.',
    solution: 'I designed the system around events. A visitor’s token moves through a state machine whose every transition is a job or a WebSocket broadcast, not a page refresh. Presence is enforced, not trusted: geofenced checks on a schedule, automatic cancellation of absent tokens, and an abuse log that tracks no-shows, location spoofing and rapid cancellations and bans repeat offenders automatically. Operations data is aggregated on a schedule and cached, so the analytics dashboards stay fast at peak load. The whole stack ships in Docker.',
    impact: 'Reduced average wait times by 45%, serves over 5,000 tokens a day across multiple service points at 99.99% uptime, and gives managers peak-hour and per-counter data to plan staffing instead of guessing.',
    role: 'Full-Stack Developer & System Architect',
    timeline: '6 months (2024)',

    techStack: ['NestJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'Bull', 'Socket.io', 'JWT + OTP', 'Docker'],
    category: ['Real-Time Systems', 'Operations Analytics', 'Enterprise'],
    tags: ['Real-time', 'Geofencing', 'Event-Driven', 'Data Analytics', 'Enterprise'],

    images: {
      thumbnail: {
        url: '/assets/covers/digiqms.webp',
        alt: 'DigiQMS: the admin analytics dashboard, a live queue token and the peak-hours heatmap',
      },
      hero: {
        url: '/assets/covers/digiqms.webp',
        alt: 'DigiQMS: the admin analytics dashboard, a live queue token and the peak-hours heatmap',
        caption: 'Every token transition is a job or a broadcast: presence is checked, not trusted',
      },
      screenshots: [
        {
          url: '/assets/digital-queueing-system/banner.webp',
          alt: 'DigiQMS peak-hours analytics on desktop beside a visitor\'s live token on a phone',
          caption: 'Operations analytics for staff, a live place in line for visitors',
        },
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
      'Token State Machine Driven by Jobs and Broadcasts',
      'Haversine Geofence Presence Sweeps Every 10–30 Seconds',
      'Automatic Cancellation of Absent Tokens',
      'Socket.io Rooms per Service for Live Position and ETA',
      'OTP + JWT Auth with Per-Service Rules and Layered Rate Limits',
      'Abuse Detection: No-Shows, Location Spoofing, Rapid Cancellations',
      'Peak-Hour, SLA, Service-Performance and Behaviour Analytics',
      'Scheduled Aggregation with Per-Service Cache Invalidation',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 5,
    createdAt: '2024-08-01',
  },

  {
    id: 'rxpilot',
    client: 'US pharmacy company',
    result: 'Four cooperating agents watch stock, reason over supplier quotes and reorder on their own, and hand anything above the autonomy threshold to a person.',
    title: 'RxPilot',
    host: 'rxpilot.system',
    subtitle: 'Autonomous Multi-Agent Pharmacy Operations with Human Approval Gates',
    brief: 'A monitor agent scans stock and sales velocity every 15 minutes, and a deterministic orchestrator routes each alert to a gpt-4o decision agent that calls typed tools for quotes and past decisions. It reorders on its own below an autonomy threshold and asks a person above it, on top of a full pharmacy commerce platform.',
    tagline: 'Where healthcare meets secure, autonomous commerce.',
    description: 'Compounding-pharmacy platform for a US client: prescription pad forms, e-commerce with Stripe, e-signed provider onboarding, and an agentic operations layer that monitors inventory, decides on reorders and asks for approval when it should.',
    longDescription: 'RxPilot is a full-stack pharmaceutical e-commerce and prescription management system built with Next.js 15, Supabase, Stripe and DocuSeal, with an agentic AI layer for pharmacy operations. Providers sign up, sign their terms electronically and submit prescription pad forms; patients and providers order through a full cart and checkout; and a team of AI agents keeps the shelves stocked.',
    overview: 'The agent layer is built on one reusable loop: system prompt, user message, tool calls, results appended, repeat until a final answer or the iteration cap, with every run logged. A monitor agent runs on a 15-minute cron, reads stock levels and sales velocity and raises alerts. An orchestrator with no LLM in it routes each alert to the decision agent, which uses gpt-4o and seven typed tools (stock levels, sales velocity, supplier quotes, past decisions, reorder execution, availability, alternatives) to decide AUTO_REORDER, NEEDS_APPROVAL or NO_ACTION against a configurable autonomy threshold. Agents share a long-term memory table of past decisions and supplier outcomes, and a customer agent on gpt-4o-mini answers availability questions from live inventory and suggests alternatives. Everything is visible in an agent console.',
    challenge: 'A compounding pharmacy has to sell regulated products to verified providers, keep every record private, and never run out of what patients depend on, while a small team manages forms, signatures, orders and suppliers by hand.',
    solution: 'I split the platform into a commerce core and an agentic operations layer. The core runs on 22 Next.js route handlers over Supabase with row-level security on every table, Stripe checkout, DocuSeal e-signatures whose webhooks are verified with HMAC-SHA256, and transactional email. The agent layer separates cheap and expensive thinking: deterministic code routes events, a fast model handles monitoring and customer questions, and the reasoning model is reserved for financial decisions, which are bounded by an autonomy threshold so a person approves anything that matters.',
    impact: 'Stock problems are caught every 15 minutes instead of when a provider complains, routine reorders happen on their own with a full audit of why, and the pharmacy team only sees the decisions that genuinely need a person.',
    role: 'Full-Stack Developer & AI Engineer',
    timeline: '4 months (2025)',

    techStack: ['Next.js 15', 'TypeScript', 'Supabase', 'PostgreSQL RLS', 'OpenAI gpt-4o', 'Tool Calling', 'Stripe', 'DocuSeal', 'Vercel Cron'],
    category: ['Agentic AI', 'Healthcare Commerce', 'Enterprise'],
    tags: ['Multi-Agent', 'Tool Calling', 'Human-in-the-Loop', 'Healthcare', 'E-Commerce', 'US Client'],

    images: {
      thumbnail: {
        url: '/assets/covers/rxpilot.webp',
        alt: 'RxPilot: the agent console, a $2,340 reorder awaiting approval and the decision’s tool-call trace',
      },
      hero: {
        url: '/assets/covers/rxpilot.webp',
        alt: 'RxPilot: the agent console, a $2,340 reorder awaiting approval and the decision’s tool-call trace',
        caption: 'Deterministic routing, a reasoning model for money decisions, and a person above the autonomy threshold',
      },
      screenshots: [
        {
          url: '/assets/rxpilot/console.webp',
          alt: 'Agent console: decision feed, approval card and autonomy threshold',
          caption: 'Every agent run with its reasoning; orders above the threshold wait for a pharmacist',
        },
        {
          url: '/assets/rxpilot/trace.webp',
          alt: 'Decision trace: monitor alert, four typed tool calls and the gpt-4o decision',
          caption: 'One decision, step by step: the tools the agent called and why it asked for approval',
        },
        {
          url: '/assets/rxpilot/inventory.webp',
          alt: 'Live stock with sales velocity and days of cover',
          caption: 'Stock, velocity and days of cover, re-checked every 15 minutes',
        },
        {
          url: '/assets/rxpilot/prescription.webp',
          alt: 'Prescription order with e-signed provider agreement and Stripe checkout',
          caption: 'Prescription pad for verified providers, paid through Stripe',
        },
      ],
    },

    links: {
      live: 'https://portal.medconnectrx.com/create-account',
      github: undefined,
    },

    stats: [
      { label: 'Cooperating AI agents', value: '4' },
      { label: 'Typed tools the agents can call', value: '7' },
      { label: 'Autonomous stock check cycle', value: '15 min' },
    ],

    features: [
      'Reusable Agent Loop with Tool Calls, Iteration Cap and Full Run Logs',
      'Monitor Agent: Stock Levels and Sales Velocity on a 15-Minute Cron',
      'LLM-Free Orchestrator Routing Alerts to Decisions',
      'gpt-4o Decision Agent: Auto-Reorder, Needs Approval or No Action',
      'Configurable Autonomy Threshold with Human Approval',
      'Long-Term Agent Memory of Decisions and Supplier Outcomes',
      'Customer Agent Answering Availability from Live Inventory',
      'Stripe Commerce, DocuSeal E-Signatures with HMAC-Verified Webhooks',
      'Row-Level Security on Every Table',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 6,
    createdAt: '2025-03-01',
  },

  {
    id: 'cleanpro-crm',
    client: 'US commercial cleaning companies',
    result: '80% less time per proposal and 40% more closed deals, with prices from a rules engine and follow-ups triggered by what each lead actually does.',
    title: 'CleanPro CRM',
    subtitle: 'AI Proposal Engine with Behaviour-Triggered Follow-up Automation',
    brief: 'A rules-based pricing engine prices each facility from square footage, facility type, floor mix and visit frequency, and Claude writes the proposal around those numbers. Tracked PDFs feed four behaviour-triggered follow-up sequences that a cron evaluates every 30 minutes.',
    tagline: 'Win more jobs. Automate follow-ups. Scale your business.',
    description: 'Proposal and follow-up automation for US commercial cleaning companies: guided intake, a cleaning-specific pricing engine, AI-written proposals, tracked delivery and behaviour-triggered follow-up sequences.',
    longDescription: 'CleanPro CRM (CleanProposal AI) turns a cleaning company’s slowest sales work into a pipeline that runs itself: a four-step intake captures the facility, a pricing engine computes the quote from known industry parameters, Claude writes a personalised proposal, and every proposal is tracked so follow-ups go out based on what the prospect actually did.',
    overview: 'Intake captures square footage, facility type, floor composition, restroom count and visit frequency. The pricing engine multiplies square footage by a facility rate per visit and the number of visits, adjusts for floor mix and contract frequency, then adds overhead and target margin, so the price is reproducible and never invented by a model. Claude drafts the narrative and a personalised subject line around those numbers; Puppeteer renders the PDF; Resend delivers it with open tracking, and a public proposal link records views and pricing engagement. A cron runs every 30 minutes and evaluates four sequences: SEQ-A when a proposal is unopened after 48 hours, SEQ-B when it is opened with no reply after 24 hours, SEQ-C (a hot-lead alert) after three or more pricing views, and SEQ-D, a final attempt after seven days of silence. A kanban pipeline, analytics and activity feed sit on top.',
    challenge: 'Cleaning companies quote from spreadsheets and memory, spend hours per proposal, and lose most warm leads because nobody follows up at the right moment.',
    solution: 'I separated what must be exact from what should be persuasive. Pricing lives in a typed rules engine built from industry rate tables; the language model writes copy, never prices. Delivery is instrumented end to end, so follow-ups are triggered by behaviour (opened, viewed pricing, silent) rather than by a fixed calendar, and hot leads reach a person the same day.',
    impact: 'Reduced proposal creation time by 80% and helped cleaning companies close 40% more deals through behaviour-triggered follow-ups and consistent, professional proposals.',
    role: 'Full-Stack Developer & AI Engineer',
    timeline: '5 months (2025)',

    techStack: ['Next.js 14', 'TypeScript', 'Claude API', 'Prisma', 'Supabase PostgreSQL', 'Resend', 'Puppeteer', 'Vercel Cron', 'shadcn/ui'],
    category: ['AI Sales Automation', 'SaaS', 'CRM'],
    tags: ['AI-Powered', 'Automation', 'Rules Engine', 'B2B', 'US Market'],

    images: {
      thumbnail: {
        url: '/assets/covers/cleanpro-crm.webp',
        alt: 'CleanPro CRM: the sales pipeline, an AI-written proposal priced by the rules engine and a hot-lead next step',
      },
      hero: {
        url: '/assets/covers/cleanpro-crm.webp',
        alt: 'CleanPro CRM: the sales pipeline, an AI-written proposal priced by the rules engine and a hot-lead next step',
        caption: 'Prices from rules, copy from Claude, and follow-ups from what the prospect actually does',
      },
      screenshots: [
        {
          url: '/assets/cleanpro-crm/pipeline.webp',
          alt: 'Pipeline kanban with hot-lead and sequence signals on each deal',
          caption: 'The pipeline: every deal shows what the prospect last did',
        },
        {
          url: '/assets/cleanpro-crm/builder.webp',
          alt: 'Proposal builder: facility intake, rules-based pricing engine and the AI-written proposal',
          caption: 'Prices from your rules, copy from the AI, previewed side by side',
        },
        {
          url: '/assets/cleanpro-crm/activity.webp',
          alt: 'Deal activity: opens, pricing views and a hot-lead alert',
          caption: 'Tracked engagement that triggers the right follow-up',
        },
        {
          url: '/assets/cleanpro-crm/sequences.webp',
          alt: 'Four behaviour-triggered follow-up sequences with reply rates',
          caption: 'Four sequences, each triggered by what the prospect does',
        },
      ],
    },

    links: {
      live: undefined,
      github: undefined,
    },

    stats: [
      { label: 'Less time per proposal', value: '−80%' },
      { label: 'More deals closed', value: '+40%' },
      { label: 'Behaviour-triggered follow-up sequences', value: '4' },
    ],

    features: [
      'Four-Step Facility Intake',
      'Cleaning-Specific Pricing Engine: Rate × Facility × Frequency + Overhead + Margin',
      'Claude-Written Proposals Around Rule-Computed Prices',
      'Puppeteer PDF Rendering and Resend Delivery',
      'Open, View and Pricing-Engagement Tracking',
      'Four Behaviour-Triggered Sequences Evaluated Every 30 Minutes',
      'Same-Day Hot-Lead Alerts',
      'Pipeline Kanban, Analytics and Activity Feed',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 7,
    createdAt: '2025-06-01',
  },

  {
    id: 'united-by-art',
    client: 'US founder · Creative marketplace',
    result: '200+ beta users and 50+ communities on an async FastAPI platform built from a founder’s idea.',
    title: 'United by Art',
    subtitle: 'Async Social Graph and Talent Marketplace on FastAPI and Postgres',
    brief: 'An async FastAPI backend on SQLAlchemy 2 and asyncpg serves 136 endpoints with Redis caching and rate limiting. Search runs on concurrently refreshed materialized views, and WebSockets power messaging, all load-tested with Locust behind a Next.js 16 client.',
    tagline: 'Connecting creatives, amplifying talent.',
    description: 'US client MVP: a networking platform and talent marketplace for artists, with communities, portfolios, messaging and search on a performance-tuned async backend.',
    longDescription: 'United by Art is a social network and talent marketplace for creative professionals, built for a US founder. Artists showcase portfolios, form communities, message each other and sell services; behind the feed is an async Python backend tuned for read-heavy social traffic.',
    overview: 'The backend is a FastAPI application factory over SQLAlchemy 2 with asyncpg, organised into routes, services, repositories and schemas across 18 route modules and 136 endpoints. Redis provides response caching and rate limiting, middleware adds CSRF protection, and a WebSocket layer carries real-time messaging. Feed queries eager-load users and images with selectinload and load_only to remove N+1 queries; search runs on materialized views refreshed concurrently every five minutes by a scheduler, so writes never block on reindexing. The connection pool and timeouts are tuned for load, and Locust scenarios exercise the hot paths. The client is Next.js 16 with React 19, Zustand state and Framer Motion.',
    challenge: 'Creative professionals had no single place that combined networking, community and a trusted marketplace, and a social product lives or dies on how fast its feed and search feel once real users arrive.',
    solution: 'I built the backend for read-heavy social traffic from the start: async I/O end to end, eager-loaded feed queries, cached responses, search moved off the write path into concurrently refreshed materialized views, and load tests on the hot endpoints before launch. The frontend keeps state local and predictable with Zustand.',
    impact: 'Onboarded 200+ beta users and 50+ creative communities, and gave the founder a platform that stayed responsive as the community grew.',
    role: 'Full-Stack Engineer',
    timeline: '8 months (2024)',

    techStack: ['Next.js 16', 'React 19', 'FastAPI', 'SQLAlchemy 2', 'asyncpg', 'PostgreSQL', 'Redis', 'WebSockets', 'Supabase', 'Locust'],
    category: ['Marketplace Platform', 'Social Graph', 'Async Backend'],
    tags: ['US Client', 'Social Network', 'Marketplace', 'Performance', 'Enterprise'],

    images: {
      thumbnail: {
        url: '/assets/covers/united-by-art.webp',
        alt: 'United by Art: the landing page, feature overview and onboarding screens',
      },
      hero: {
        url: '/assets/covers/united-by-art.webp',
        alt: 'United by Art: the landing page, feature overview and onboarding screens',
        caption: 'An async backend built for read-heavy social traffic',
      },
      screenshots: [
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231408.png',
          alt: 'Community hub',
          caption: 'Community hubs for creative collaboration',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231421.png',
          alt: 'Artist discovery feed',
          caption: 'Discovery feed, eager-loaded with no N+1 queries',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231441.png',
          alt: 'Portfolio showcase',
          caption: 'Portfolio showcase and galleries',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231453.png',
          alt: 'Talent marketplace',
          caption: 'Talent marketplace for creative services',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231522.png',
          alt: 'Project collaboration',
          caption: 'Collaboration tools for creative projects',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231538.png',
          alt: 'Community engagement',
          caption: 'Posts, reactions and community engagement',
        },
        {
          url: '/assets/united-by-art/Screenshot 2025-12-01 231918.png',
          alt: 'Creative dashboard',
          caption: 'Dashboard for managing creative work',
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
      { label: 'Async API endpoints', value: '136' },
    ],

    features: [
      'Async FastAPI on SQLAlchemy 2 and asyncpg',
      'Search on Concurrently Refreshed Materialized Views',
      'N+1-Free Feeds with Eager Loading',
      'Redis Response Caching and Rate Limiting',
      'WebSocket Real-Time Messaging',
      'Communities, Portfolios and Talent Marketplace',
      'CSRF Protection and Security Middleware',
      'Load-Tested Hot Paths with Locust',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 8,
    createdAt: '2024-06-01',
  },

  {
    id: 'earnsight',
    client: 'Gig-worker income platform',
    result: 'Six services turn a gig worker’s shifts across platforms into one ledger, and flag deduction spikes, income drops and collapsing hourly rates in plain words.',
    title: 'EarnSight',
    subtitle: 'Statistical Anomaly Detection Across Gig-Platform Income Streams',
    brief: 'Six FastAPI and Node.js microservices normalise shift-level earnings from every platform into one ledger. A NumPy anomaly service flags deduction spikes above 2σ, month-on-month drops over 20% and hourly-rate collapse, and explains each flag in plain words.',
    tagline: 'Financial clarity for the invisible workforce.',
    description: 'Income transparency platform for gig workers: multi-platform earnings in one ledger, statistical anomaly detection, advocate analytics and verifiable income certificates, across six microservices.',
    longDescription: 'Drivers, riders and freelancers earn across several platforms with no unified picture, so a quiet commission change or a missing payout goes unnoticed. EarnSight gives them one ledger of what they actually earned, flags what looks wrong with a plain explanation, and produces an income certificate they can use.',
    overview: 'The platform is a monorepo of six services behind a Next.js 15 frontend: an auth service (FastAPI), an earnings service (Node.js) that normalises shift-level records from every platform, an anomaly service (FastAPI with NumPy), a grievance service (Node.js), an analytics service (FastAPI) for advocate dashboards, and a certificate renderer (Node.js), all on Neon PostgreSQL with documented API contracts. The anomaly service runs three detectors: per-platform deduction rates as z-scores against the worker’s own history (medium above 2σ, high above 3σ), month-on-month net income drops above 20% (high above 40%), and collapsing effective hourly rates. Each flag carries a sentence the worker can read, such as which platform, which date and how far it is from their own average.',
    challenge: 'Gig workers cannot see their own earnings across platforms, and nothing tells them when a deduction looks wrong or their real hourly rate is falling.',
    solution: 'I split the problem into services with one job each, so detection can evolve without touching ingestion or rendering. Detection is statistical and explainable rather than a black box: every flag compares the worker against their own history and says why it was raised.',
    impact: 'Workers see one honest picture of their income, with suspicious deductions and drops flagged and explained the moment the data arrives, and advocates get the aggregate view to take grievances further.',
    role: 'Full-Stack Developer & ML Engineer',
    timeline: '2026',

    techStack: ['Next.js 15', 'FastAPI', 'Node.js', 'NumPy', 'Neon PostgreSQL', 'Microservices', 'z-score Anomaly Detection'],
    category: ['Fintech', 'Anomaly Detection', 'Microservices'],
    tags: ['FinTech', 'Anomaly Detection', 'Statistics', 'Microservices', 'Gig Economy'],

    images: {
      thumbnail: {
        url: '/assets/covers/earnsight.webp',
        alt: 'EarnSight: the worker overview, a verifiable income certificate and a deduction spike flagged at 2.6σ',
      },
      hero: {
        url: '/assets/covers/earnsight.webp',
        alt: 'EarnSight: the worker overview, a verifiable income certificate and a deduction spike flagged at 2.6σ',
        caption: 'Six services, three explainable detectors, one ledger',
      },
      screenshots: [
        {
          url: '/assets/earnsight/overview.webp',
          alt: 'Worker overview: net earnings by platform and flagged anomalies',
          caption: 'One ledger across every platform, with anomalies flagged',
        },
        {
          url: '/assets/earnsight/anomaly.webp',
          alt: 'Deduction spike at 2.6σ against the worker’s own history',
          caption: 'Each flag compares the worker against their own history and explains why',
        },
        {
          url: '/assets/earnsight/certificate.webp',
          alt: 'Verifiable income certificate with QR verification',
          caption: 'Income certificates that banks and landlords can verify',
        },
        {
          url: '/assets/earnsight/analytics.webp',
          alt: 'Advocate analytics: commission trends and flags by platform',
          caption: 'Aggregated, anonymised data for workers’ advocates',
        },
      ],
    },

    links: {
      live: undefined,
      github: undefined,
    },

    stats: [
      { label: 'Independent services', value: '6' },
      { label: 'Explainable statistical detectors', value: '3' },
      { label: 'Deduction-spike threshold', value: '2σ' },
    ],

    features: [
      'Six-Service Architecture: Auth, Earnings, Anomaly, Grievance, Analytics, Certificates',
      'Shift-Level Earnings Normalised Across Platforms',
      'Per-Platform Deduction z-Scores (2σ medium, 3σ high)',
      'Month-on-Month Income-Drop Detection',
      'Effective Hourly-Rate Collapse Detection',
      'Plain-Language Explanation for Every Flag',
      'Advocate Analytics Dashboards',
      'Income Certificate Rendering',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 4,
    createdAt: '2026-01-01',
  },

  {
    id: 'career-ai',
    client: 'Career-guidance product',
    result: '85% match accuracy against 900+ O*NET occupation profiles, with every recommendation explained by interest dimension.',
    title: 'CareerPath AI',
    subtitle: 'Hybrid RIASEC Recommender over the O*NET 29.0 Occupational Dataset',
    brief: 'Each user is encoded as a six-dimension RIASEC interest vector. KMeans narrows 900+ O*NET 29.0 occupations to an interest cluster, cosine similarity ranks careers within it, and a FastAPI model API returns explainable matches with skills, pay and growth.',
    tagline: 'Discover your ideal career path with AI.',
    description: 'Career recommendation system combining RIASEC feature engineering, KMeans clustering and cosine-similarity ranking over the O*NET 29.0 occupational dataset, served through a web application.',
    longDescription: 'CareerPath AI helps people find careers that fit them using real occupational data rather than generic quizzes. It encodes a user’s interests, skills and preferences against the O*NET 29.0 dataset of 900+ occupation profiles and recommends best-fit careers with the skills they need, salary ranges and growth outlook.',
    overview: 'The pipeline engineers RIASEC (Realistic, Investigative, Artistic, Social, Enterprising, Conventional) interest features for every O*NET occupation and for each user’s assessment. KMeans groups occupations by interest profile so the search starts in the right region, and cosine similarity ranks occupations within that region against the user’s vector. Results come back through a FastAPI model API to a React interface that shows each match with the interest dimensions that drove it, required skills, salary range and growth potential.',
    challenge: 'Career guidance is usually generic and built on thin data, and a recommender that cannot explain itself is hard for a student or career-changer to trust.',
    solution: 'I used a hybrid model: clustering to narrow the space, similarity to rank within it, both on interpretable RIASEC features, so every recommendation can be explained in terms of the user’s own answers. The data layer is built with Pandas and NumPy on the full O*NET 29.0 release.',
    impact: 'Users get data-driven recommendations from 900+ real occupation profiles, at 85% accuracy in matching interests to suitable career categories, with an explanation they can act on.',
    role: 'Full-Stack Developer & ML Engineer',
    timeline: '4 months (2025)',

    techStack: ['Python', 'scikit-learn', 'KMeans', 'Cosine Similarity', 'Pandas', 'NumPy', 'O*NET 29.0', 'FastAPI', 'React', 'TypeScript'],
    category: ['Machine Learning', 'Recommender Systems', 'Data Science'],
    tags: ['AI/ML', 'Recommender System', 'RIASEC', 'Clustering', 'Data Science'],

    images: {
      thumbnail: {
        url: '/assets/covers/career-ai.webp',
        alt: 'CareerPath AI: ranked career matches with the RIASEC profile, the KMeans career map and a match explanation',
      },
      hero: {
        url: '/assets/covers/career-ai.webp',
        alt: 'CareerPath AI: ranked career matches with the RIASEC profile, the KMeans career map and a match explanation',
        caption: 'Clustering narrows the space, similarity ranks within it',
      },
      screenshots: [
        {
          url: '/assets/career-ai/results.webp',
          alt: 'RIASEC profile and ranked career matches',
          caption: 'Matches ranked by cosine similarity to the user’s interest profile',
        },
        {
          url: '/assets/career-ai/explore.webp',
          alt: 'KMeans career map of 923 O*NET occupations',
          caption: 'KMeans clusters of occupations; the user’s nearest neighbours highlighted',
        },
        {
          url: '/assets/career-ai/career.webp',
          alt: 'Career profile with match explanation, skills, pay and growth',
          caption: 'Every match explained against the user’s own profile',
        },
        {
          url: '/assets/career-ai/assessment.webp',
          alt: 'Interest assessment question with live profile',
          caption: 'The assessment builds the RIASEC vector as the user answers',
        },
      ],
    },

    links: {
      live: undefined,
      github: undefined,
    },

    stats: [
      { label: 'Match accuracy', value: '85%' },
      { label: 'O*NET occupation profiles', value: '900+' },
      { label: 'RIASEC interest dimensions', value: '6' },
    ],

    features: [
      'RIASEC Interest Feature Engineering',
      'KMeans Clustering of Occupations by Interest Profile',
      'Cosine-Similarity Ranking Within Clusters',
      'Full O*NET 29.0 Dataset (900+ Occupations)',
      'Explainable Matches per Interest Dimension',
      'Skills, Salary and Growth for Every Match',
      'FastAPI Model API with a React Interface',
    ],

    isFeatured: true,
    isMajor: true,
    isNDA: false,
    order: 3,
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
  rxflow: 'rxpilot',
  'medconnect-rx': 'rxpilot',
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
