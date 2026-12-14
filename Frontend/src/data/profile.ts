/**
 * Single source of truth for every fact, link and number that appears in
 * more than one place. Counts used to drift between sections (the hero said
 * "10 projects", About said "15+ enterprise solutions"); now they cannot.
 */
export const PROFILE = {
  name: 'Hamza Kamran',
  role: 'AI Engineer',
  studio: 'Zaaric',
  studioUrl: 'https://zaaric-ai.com',
  location: 'Lahore, Pakistan',
  timezone: 'Asia/Karachi',
  hours: 'Working US & EU hours',

  email: 'hamzakamran843@gmail.com',
  calendly: 'https://calendly.com/hamzakamran843/30min',
  linkedin: 'https://www.linkedin.com/in/hamza-kamran-7b1a85294/',
  github: 'https://github.com/hamzakamran01',

  /** Edit this line when availability changes. Shown in the hero and contact. */
  availability: 'Booking new builds for Q1 2027',
  replyTime: 'Replies within one business day',
} as const;

/** Proof shown directly under the hero CTAs. Every item is checkable. */
export const PROOF_POINTS = [
  { value: '10', label: 'Production projects shipped' },
  { value: 'US', label: 'Healthcare, creative & SaaS clients' },
  { value: '1 of 38', label: 'Qimam Fellow, from 11,000+' },
] as const;

/** One honest line instead of a self-rated skills grid. */
export const STACK_LINE = [
  'OpenAI Agents SDK',
  'Claude Agent SDK',
  'LangChain',
  'RAG + pgvector',
  'Python / FastAPI',
  'TypeScript / Next.js',
  'Node.js',
  'PostgreSQL',
  'AWS',
  'Docker',
  'n8n',
] as const;
