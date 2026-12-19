/**
 * Landing pages for the searches clients actually make.
 *
 * Each page targets one cluster of buyer-intent searches (found from Google
 * autocomplete, December 2026): e.g. "ai agent development services",
 * "ai agents for healthcare", "ai automation for small businesses",
 * "ai consultant for law firms", "rag development services". The keyword sits
 * in the title, H1, intro and FAQ naturally; the body is real, specific and
 * backed by shipped projects, which is what ranks and what converts.
 */
export interface ServiceUseCase {
  title: string;
  body: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServicePage {
  slug: string;
  /** Short label for nav, footer and cross-links. */
  label: string;
  /** <title>, kept under ~60 characters. */
  metaTitle: string;
  /** Meta description, kept under ~155 characters. */
  metaDescription: string;
  eyebrow: string;
  /** H1. Contains the primary keyword. */
  h1: string;
  /** Part of the H1 highlighted in saffron. Must be a substring of h1. */
  h1Em: string;
  lede: string;
  /** schema.org Service.serviceType */
  serviceType: string;
  useCasesTitle: string;
  useCases: ServiceUseCase[];
  /** Project ids from projects.ts that prove this work. */
  proof: string[];
  faqs: ServiceFaq[];
}

const SHARED_FAQ: ServiceFaq[] = [
  {
    q: 'How much does it cost?',
    a: 'Every project has a fixed scope and a fixed price, agreed in writing before work starts. Most clients begin with a one to two week discovery sprint, then a four to six week build. No open-ended hourly billing.',
  },
  {
    q: 'Who owns the code and the data?',
    a: 'You do. Everything is built in your own cloud accounts and repositories from day one, and your data never leaves your control. No lock-in.',
  },
  {
    q: 'Do you work with clients in the US, UK and Europe?',
    a: 'Yes, that is most of my work. I keep hours that overlap US mornings and the full European day, with a live demo every week and replies within one business day.',
  },
];

export const SERVICES: ServicePage[] = [
  {
    slug: 'ai-agent-development',
    label: 'AI agent development',
    metaTitle: 'AI Agent Development Services | Hamza Kamran',
    metaDescription:
      'Custom AI agent development for businesses in the US, UK and Europe. Agents that use your tools, check their work and ask a person before anything risky.',
    eyebrow: 'AI agent development services',
    h1: 'Custom AI agents, built to run your real work',
    h1Em: 'run your real work',
    lede: 'I design, build and run custom AI agents for businesses: software that reads, decides, uses your tools and hands over to a person when it should. Built by a senior AI engineer, tested on your data, owned by you.',
    serviceType: 'AI agent development',
    useCasesTitle: 'What a custom AI agent can take off your team',
    useCases: [
      { title: 'Document processing', body: 'Reads invoices, forms, reports and contracts, pulls out what matters and files it in your systems.' },
      { title: 'Customer support', body: 'Answers questions from your own knowledge base in seconds, and passes anything sensitive to your team.' },
      { title: 'Sales follow-up', body: 'Qualifies leads, drafts proposals with your pricing rules and makes sure no follow-up is missed.' },
      { title: 'Operations and reporting', body: 'Watches your data, flags anything unusual the moment it happens and explains why.' },
      { title: 'Multi-agent workflows', body: 'Several specialised agents working together on one job, with checks between every step.' },
      { title: 'Internal assistants', body: 'A private assistant that knows your processes and documents, for your team only.' },
    ],
    proof: ['medconnect-rx', 'docsmith', 'ai-health-dost'],
    faqs: [
      {
        q: 'What is an AI agent, in plain terms?',
        a: 'Software that completes a whole task rather than answering one message. It reads the request, decides what to do, uses your tools (email, CRM, documents, databases) and hands over to a person when it should.',
      },
      {
        q: 'What if the agent makes a mistake?',
        a: 'Agents are built to check their own work, and anything risky, costly or unclear waits for human approval. Accuracy is measured on your real cases before launch and after every change.',
      },
      {
        q: 'Which AI models and tools do you use?',
        a: 'Whatever fits the job and the budget: OpenAI, Anthropic Claude or open models, with frameworks such as the OpenAI Agents SDK, Claude Agent SDK and LangChain, connected to the tools you already use.',
      },
      ...SHARED_FAQ,
    ],
  },
  {
    slug: 'healthcare-ai-agents',
    label: 'Healthcare AI agents',
    metaTitle: 'AI Agents for Healthcare | Hamza Kamran',
    metaDescription:
      'AI agents for healthcare practices and health-tech teams: medical records, patient intake, scheduling and billing support, with privacy built in and a clinician in charge.',
    eyebrow: 'AI agents for healthcare',
    h1: 'AI agents for healthcare that clinicians can trust',
    h1Em: 'clinicians can trust',
    lede: 'I build AI agents and software for clinics, practices and health-tech companies. They handle the paperwork around care, from records and intake to scheduling and billing, while privacy stays tight and a clinician stays in charge.',
    serviceType: 'Healthcare AI agent development',
    useCasesTitle: 'Where healthcare AI agents save the most time',
    useCases: [
      { title: 'Medical records', body: 'Reads lab reports and paper records, extracts the results and builds one clear, searchable history.' },
      { title: 'Patient intake', body: 'Collects and checks patient details before the visit, so staff are not retyping forms.' },
      { title: 'Scheduling and queues', body: 'Books, reschedules and routes patients, and keeps waiting times down.' },
      { title: 'Billing and claims support', body: 'Prepares billing details and flags missing or inconsistent information before claims go out.' },
      { title: 'Patient questions', body: 'Answers routine questions from your approved information, and passes anything clinical to a person.' },
      { title: 'Pharmacy workflows', body: 'Handles prescriptions and orders with encrypted records and a full audit trail.' },
    ],
    proof: ['ai-health-dost', 'medconnect-rx', 'digiqms'],
    faqs: [
      {
        q: 'Can you build HIPAA-compliant AI systems?',
        a: 'I build to HIPAA-grade practices: encrypted records, access controls, audit trails and data kept in your own environment, as on the MedConnect Rx pharmacy platform. Formal compliance also depends on your organisation’s policies and agreements, which we plan together.',
      },
      {
        q: 'Does the AI make medical decisions?',
        a: 'No. Healthcare agents handle the administrative and information work around care. Anything clinical is surfaced to a qualified person, and every answer can be traced to its source.',
      },
      {
        q: 'Can it work with paper medical records?',
        a: 'Yes. AI HealthDost turns scattered paper medical records into one searchable health history, in Urdu or English.',
      },
      ...SHARED_FAQ,
    ],
  },
  {
    slug: 'ai-automation-small-business',
    label: 'AI for small businesses',
    metaTitle: 'AI Automation & AI Agents for Small Businesses | Hamza Kamran',
    metaDescription:
      'AI automation for small and growing businesses: AI agents that handle quotes, follow-ups, support and admin, at a fixed price, built by a senior AI engineer.',
    eyebrow: 'AI automation for small businesses',
    h1: 'AI agents for small businesses, without the big-company price',
    h1Em: 'without the big-company price',
    lede: 'Small teams lose hours every week to quotes, follow-ups, inboxes and data entry. I build AI agents that take that work over, connected to the tools you already use, at a fixed price and without a long consulting project.',
    serviceType: 'AI automation for small businesses',
    useCasesTitle: 'The AI automations small businesses ask for most',
    useCases: [
      { title: 'Quotes and proposals', body: 'Turns an enquiry into a branded quote with your pricing rules, ready for one click.' },
      { title: 'Lead follow-up', body: 'Follows up every lead on time, so warm leads stop going cold.' },
      { title: 'Inbox and WhatsApp', body: 'Sorts messages, answers the routine ones and flags the ones that need you.' },
      { title: 'Bookings and reminders', body: 'Books calls and appointments and sends reminders automatically.' },
      { title: 'Data entry', body: 'Moves details from emails, forms and PDFs into your CRM or spreadsheets.' },
      { title: 'Payments and numbers', body: 'Watches income and spending and flags missing payments or unusual fees.' },
    ],
    proof: ['cleanpro-crm', 'earnsight', 'united-by-art'],
    faqs: [
      {
        q: 'Is AI automation worth it for a small business?',
        a: 'When it targets work your team repeats every day, usually yes. CleanPro CRM cut the time per sales proposal by 80% for US cleaning companies. The discovery sprint tells you the likely return before you commit to a build.',
      },
      {
        q: 'Do I need technical staff?',
        a: 'No. I handle the build, connect it to your existing tools and keep everything in plain language. Your team just uses it.',
      },
      ...SHARED_FAQ,
    ],
  },
  {
    slug: 'ai-for-law-firms',
    label: 'AI for law firms',
    metaTitle: 'AI Agents for Law Firms & Legal Teams | Hamza Kamran',
    metaDescription:
      'AI agents for law firms and legal teams: client intake, legal research and document drafting, with citations on every claim and a lawyer approving what goes out.',
    eyebrow: 'AI for law firms',
    h1: 'AI agents for law firms, with a lawyer in control',
    h1Em: 'with a lawyer in control',
    lede: 'I build AI agents for law firms and legal-tech teams that take on intake, research and first drafts. Every claim cites its source, and nothing reaches a client until a lawyer has approved it.',
    serviceType: 'Legal AI agent development',
    useCasesTitle: 'Where legal AI agents earn their keep',
    useCases: [
      { title: 'Client intake', body: 'Turns a client’s plain-language problem into a structured case summary.' },
      { title: 'Legal research', body: 'Finds the statutes and rulings that apply, with citations you can check.' },
      { title: 'Document drafting', body: 'Drafts notices, letters and standard documents from approved templates.' },
      { title: 'Contract review', body: 'Highlights unusual clauses and missing terms for a lawyer to review.' },
      { title: 'Knowledge assistant', body: 'Answers questions from your firm’s own precedents and documents.' },
      { title: 'Deadline tracking', body: 'Pulls dates from documents and keeps the team ahead of them.' },
    ],
    proof: ['docsmith', 'ai-health-dost'],
    faqs: [
      {
        q: 'Can legal AI be trusted?',
        a: 'Only with the right design. The agent classifies the issue, retrieves the statutes and rulings that apply and drafts from them with citations, and every claim it makes is checked against its sources, the way DocSmith checks every sentence against the code. A lawyer approves anything before it is used.',
      },
      {
        q: 'Is client information kept confidential?',
        a: 'Yes. Data stays in your own environment, access is limited to what each agent needs, and I sign an NDA before we discuss anything sensitive.',
      },
      ...SHARED_FAQ,
    ],
  },
  {
    slug: 'rag-development',
    label: 'RAG development',
    metaTitle: 'RAG Development Services: AI on Your Own Documents | Hamza Kamran',
    metaDescription:
      'RAG development services: AI assistants that answer accurately from your own documents and data, with sources shown, built and evaluated by a senior AI engineer.',
    eyebrow: 'RAG development services',
    h1: 'AI that answers from your own documents, accurately',
    h1Em: 'accurately',
    lede: 'Retrieval-augmented generation (RAG) lets AI answer from your documents, policies and data instead of guessing. I build RAG systems that show their sources, stay accurate as your content changes, and run at a sensible cost.',
    serviceType: 'Retrieval-augmented generation (RAG) development',
    useCasesTitle: 'What a RAG system can do for you',
    useCases: [
      { title: 'Knowledge-base assistant', body: 'Staff ask questions in plain language and get answers from your own documents, with sources.' },
      { title: 'Customer help centre', body: 'Customers get accurate answers from your approved content, any time of day.' },
      { title: 'Multilingual search', body: 'Search and answer across languages, as AI HealthDost does in Urdu and English.' },
      { title: 'Records and reports', body: 'Turn years of scattered records into something you can actually query.' },
      { title: 'Matching and recommendations', body: 'Match people, products or cases against large catalogues of profiles.' },
      { title: 'Measured accuracy', body: 'Every system ships with tests on real questions, so you know how often it is right.' },
    ],
    proof: ['ai-health-dost', 'docsmith', 'career-ai'],
    faqs: [
      {
        q: 'What is RAG, in plain terms?',
        a: 'Retrieval-augmented generation: before the AI answers, it looks up the relevant passages in your own documents and answers from them, so its answers are grounded and can show their sources.',
      },
      {
        q: 'How do you stop it from making things up?',
        a: 'Answers are grounded in retrieved sources, low-confidence questions are declined or escalated, and accuracy is tested on real questions before launch.',
      },
      ...SHARED_FAQ,
    ],
  },
];

export const getService = (slug: string): ServicePage | undefined => SERVICES.find(s => s.slug === slug);
export const serviceHref = (slug: string): string => `/${slug}`;
