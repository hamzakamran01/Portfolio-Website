import SectionBg from '../fx/SectionBg';
import { PROFILE } from '../../data/profile';
import { track } from '../../lib/track';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import styles from './Services.module.css';

/**
 * Engagements. The site previously sold "available for projects" with no
 * named offer. Three productised ways to work together make the next step
 * obvious and let a founder self-select before the call. No public prices
 * (Hamza's call); scope and price are fixed before work starts.
 */
interface Engagement {
  id: string;
  name: string;
  duration: string;
  forWho: string;
  outcome: string;
  includes: string[];
  highlight?: boolean;
}

const ENGAGEMENTS: Engagement[] = [
  {
    id: 'audit',
    name: 'AI Production Audit',
    duration: '1 week',
    forWho: 'You have an AI feature or prototype and need to know what it takes to ship it safely.',
    outcome: 'A written go / no-go plan you can execute with or without me.',
    includes: [
      'Architecture and data-flow review',
      'Eval baseline on your real data',
      'Cost-per-request and latency model',
      'Prioritised fix list with effort estimates',
    ],
  },
  {
    id: 'build',
    name: '30-Day Build',
    duration: '4 weeks',
    forWho: 'You know the outcome you need and want it built, evaluated and deployed in one month.',
    outcome: 'A production system in your cloud, with evals, monitoring and a runbook.',
    includes: [
      'Fixed scope agreed in week one',
      'Eval harness before features',
      'Working software every week',
      'Deployment, observability and handover',
    ],
    highlight: true,
  },
  {
    id: 'partner',
    name: 'Ongoing AI Partner',
    duration: 'Monthly',
    forWho: 'You have AI in production and need a senior engineer to keep improving it.',
    outcome: 'Steady improvement in quality, cost and reliability, measured against evals.',
    includes: [
      'Reserved monthly capacity',
      'Eval-driven iteration on prompts and models',
      'Cost and latency tuning',
      'Architecture input for your team',
    ],
  },
];

const Services: React.FC = () => (
  <section id="services" className={styles.section} aria-labelledby="services-heading">
    <SectionBg variant={['horizon', 'grid']} side="center" />
    <div className="container">
      <SectionHeader
        id="services-heading"
        index="02"
        label="Services"
        title={[
          'Three ways to',
          <>
            <span className="em">work</span> together.
          </>,
        ]}
        intro="Every engagement starts with a fixed scope and a fixed price, agreed before any work begins. No open-ended hourly billing."
      />

      <ul className={styles.grid}>
        {ENGAGEMENTS.map((e, i) => (
          <Reveal as="li" key={e.id} delay={i * 0.08} className={`glass ${styles.card} ${e.highlight ? styles.highlight : ''}`}>
            <div className={styles.cardHead}>
              <span className={styles.duration}>{e.duration}</span>
              {e.highlight && <span className={styles.badge}>Core offer</span>}
            </div>
            <h3 className={styles.name}>{e.name}</h3>
            <p className={styles.forWho}>{e.forWho}</p>

            <ul className={styles.includes}>
              {e.includes.map(item => (
                <li key={item}>
                  <span className={styles.check} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className={styles.outcome}>
              <span className="mono">You leave with</span>
              <p>{e.outcome}</p>
            </div>

            <a
              href={PROFILE.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn ${e.highlight ? 'btn-primary' : 'btn-ghost'} ${styles.cta}`}
              onClick={() => track('book_call_click', { location: `services_${e.id}` })}
            >
              Discuss this <span className="arrow" aria-hidden="true">&#8599;</span>
            </a>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
