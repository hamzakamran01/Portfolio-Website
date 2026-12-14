import SectionBg from '../fx/SectionBg';
import { PROFILE } from '../../data/profile';
import { track } from '../../lib/track';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import styles from './FAQ.module.css';

/**
 * The objections a founder has before booking, answered before they ask.
 * Native <details> — accessible, keyboard-friendly, no JS.
 */
const QUESTIONS = [
  {
    q: 'How is pricing decided?',
    a: 'Every engagement is fixed scope and fixed price, agreed in writing before work starts. The audit is a single fixed fee; builds are priced after the scoping call, once the outcome and constraints are clear. No open-ended hourly billing.',
  },
  {
    q: 'Who owns the code and the IP?',
    a: 'You do. Everything is built in your repositories and your cloud accounts from day one, and full ownership transfers on final payment. Nothing is held hostage.',
  },
  {
    q: 'How do we work across time zones?',
    a: `I’m in Lahore (PKT) and work a schedule that overlaps US mornings and the full EU day. Expect a written update every few days, a live demo weekly, and replies within one business day.`,
  },
  {
    q: 'Will you sign an NDA?',
    a: 'Yes, before we discuss anything sensitive. Happy to use yours or send a short mutual NDA.',
  },
  {
    q: 'Do you work with our existing team?',
    a: 'Yes. A setup that works well: I own the AI system and its evals, your engineers own the product around it, and the handover is designed so they can maintain it without me.',
  },
  {
    q: 'What if the model just isn’t good enough?',
    a: 'That is exactly what week one and the eval harness are for. If the numbers say the idea won’t meet the bar, you find out in days, not after a month of building, and I’ll tell you plainly.',
  },
  {
    q: 'Which models and tools do you use?',
    a: 'Whatever fits the constraint: OpenAI, Anthropic Claude and open models, with Postgres + pgvector, Python/FastAPI and TypeScript/Next.js as the default stack. Model choice is priced against latency and cost at design time.',
  },
  {
    q: 'What happens after handover?',
    a: 'You get a runbook, monitoring and a walkthrough so your team owns it. If you want continued improvement, the monthly partner engagement covers it; if not, you’re not locked in.',
  },
];

const FAQ: React.FC = () => (
  <section id="faq" className={styles.section} aria-labelledby="faq-heading">
    <SectionBg variant="horizon" side="left" />
    <div className="container">
      <div className={styles.layout}>
        <div className={styles.aside}>
          <SectionHeader
            id="faq-heading"
            index="06"
            label="FAQ"
            align="stack"
            title={['Questions,', <span className="em">answered.</span>]}
          />
          <Reveal className={`glass ${styles.ask}`} delay={0.1}>
            <p className={styles.askTitle}>Still wondering?</p>
            <p className={styles.askBody}>Ask me directly on a free 30-minute call. No pitch deck needed.</p>
            <a
              href={PROFILE.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onClick={() => track('book_call_click', { location: 'faq' })}
            >
              Book a call <span className="arrow" aria-hidden="true">&#8599;</span>
            </a>
          </Reveal>
        </div>

        <Reveal className={`glass ${styles.list}`}>
          {QUESTIONS.map(item => (
            <details key={item.q} className={styles.item}>
              <summary className={styles.q}>
                <span>{item.q}</span>
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <p className={styles.a}>{item.a}</p>
            </details>
          ))}
          <p className={styles.more}>
            Something else?{' '}
            <a href={`mailto:${PROFILE.email}`}>Email me</a> or bring it to the call.
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);

export default FAQ;
