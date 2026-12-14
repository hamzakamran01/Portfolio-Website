import { useState } from 'react';
import SectionBg from '../fx/SectionBg';
import { PROFILE } from '../../data/profile';
import { SERVICES, serviceHref } from '../../data/services';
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
  step: string;
  name: string;
  duration: string;
  forWho: string;
  outcome: string;
  includes: string[];
  highlight?: boolean;
}

const ENGAGEMENTS: Engagement[] = [
  {
    id: 'sprint',
    step: '01',
    name: 'Agent Discovery Sprint',
    duration: '1–2 weeks',
    forWho: 'You know AI could save your team time, but not where to start or what it would really take.',
    outcome: 'A working prototype on your own data, and a fixed-price plan to take it live.',
    includes: [
      'Map the workflows that cost you most',
      'Pick the one with the clearest return',
      'Prototype it on your real data',
      'Fixed-price build plan, yours to keep',
    ],
  },
  {
    id: 'build',
    step: '02',
    name: 'Agent Build',
    duration: '4–6 weeks',
    forWho: 'You know the job you want an agent to do and need it built properly and running in your business.',
    outcome: 'An agent running in your cloud, connected to your tools, with checks and a dashboard.',
    includes: [
      'Fixed scope and price agreed upfront',
      'Tested on your real data before launch',
      'Working software every week',
      'Human approval for anything risky',
    ],
    highlight: true,
  },
  {
    id: 'run',
    step: '03',
    name: 'Run & Improve',
    duration: 'Monthly',
    forWho: 'Your agents are live and you want a senior engineer keeping them fast, accurate and affordable.',
    outcome: 'Agents that keep getting better, with a short monthly report on quality and cost.',
    includes: [
      'Monitoring and fixes',
      'Accuracy and cost tuning',
      'New workflows as you grow',
      'Priority support',
    ],
  },
];

const Services: React.FC = () => {
  const [active, setActive] = useState(1);
  return (
  <section id="services" className={styles.section} aria-labelledby="services-heading">
    <SectionBg variant="branch" side="left" />
    <div className="container">
      <SectionHeader
        id="services-heading"
        index="05"
        label="Services"
        title={['Start small.', <>Scale what <span className="em">works.</span></>]}
        intro="Most clients start with a short sprint, then build. Every stage has a fixed scope and a fixed price, agreed before work begins."
      />

      <div className={styles.picker} role="tablist" aria-label="Engagements">
        {ENGAGEMENTS.map((e, i) => (
          <button
            key={e.id}
            role="tab"
            aria-selected={i === active}
            className={i === active ? styles.pickOn : styles.pick}
            onClick={() => setActive(i)}
          >
            <span>{e.step}</span>
            {e.name.replace('Agent ', '')}
          </button>
        ))}
      </div>

      <ul className={styles.grid}>
        {ENGAGEMENTS.map((e, i) => (
          <Reveal as="li" key={e.id} delay={i * 0.08} className={`glass ${styles.card} ${e.highlight ? styles.highlight : ''} ${i === active ? styles.current : ''}`}>
            <div className={styles.cardHead}>
              <span className={styles.duration}>
                <span className={styles.step}>{e.step}</span> {e.duration}
              </span>
              {e.highlight && <span className={styles.badge}>Most chosen</span>}
            </div>
            <h3 className={styles.name}>{e.name}</h3>
            <p className={`${styles.forWho} hide-sm`}>{e.forWho}</p>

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

      <nav className={styles.specialist} aria-label="Specialist services">
        <span>Specialist work:</span>
        {SERVICES.map(s => (
          <a key={s.slug} href={serviceHref(s.slug)}>
            {s.label} <span aria-hidden="true">&rarr;</span>
          </a>
        ))}
      </nav>
    </div>
  </section>
  );
};

export default Services;
