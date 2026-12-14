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
    q: 'What does it cost?',
    a: 'Every stage has a fixed scope and a fixed price, agreed in writing before work starts. The discovery sprint is one fixed fee; the build is quoted once we know exactly what the agent will do. No open-ended hourly billing.',
  },
  {
    q: 'What if the AI gets something wrong?',
    a: 'It is designed for that. The agent checks its own work, and anything risky, costly or unclear goes to a person for approval first. Accuracy is measured on your real cases before launch, so you know how it performs before you rely on it.',
  },
  {
    q: 'Is our data safe?',
    a: 'Your data stays in your own cloud accounts, under your control. I sign an NDA before we discuss anything sensitive, and the agent only gets the access it needs for its job.',
  },
  {
    q: 'Who owns the agent and the code?',
    a: 'You do. Everything is built in your accounts from day one and full ownership transfers on final payment. No lock-in.',
  },
  {
    q: 'How do we work across time zones?',
    a: 'I work hours that overlap US mornings and the full European day. You get a short written update every few days, a live demo every week, and replies within one business day.',
  },
  {
    q: 'Do we need a technical team?',
    a: 'No. I handle the build and keep things in plain language. If you do have engineers, I work alongside them and hand over so they can run it without me.',
  },
  {
    q: 'What happens after launch?',
    a: 'Your team is trained and everything is documented. If you want the agent to keep improving, the monthly plan covers it; if not, you are free to run it yourselves.',
  },
];

const FAQ: React.FC = () => (
  <section id="faq" className={styles.section} aria-labelledby="faq-heading">
    <SectionBg variant="lanes" />
    <div className="container">
      <div className={styles.layout}>
        <div className={styles.aside}>
          <SectionHeader
            id="faq-heading"
            index="09"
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
