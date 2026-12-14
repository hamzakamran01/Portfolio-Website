import { PROFILE, PROOF_POINTS } from '../../data/profile';
import { track } from '../../lib/track';
import ReleaseGate from './ReleaseGate';
import styles from './Hero.module.css';

/**
 * Hero.
 *
 * Leads with the outcome a founder is buying, not the name (nobody searches
 * for a name they don't know yet). The headline is visible at first paint:
 * no entrance timeline hides the LCP element any more.
 *
 * The right column shows how the work ships — an eval "release gate" — which
 * is the visual form of the positioning ("evals before features"). It shows
 * checks, not invented scores.
 */
const Hero: React.FC = () => (
  <section id="top" className={styles.hero} aria-labelledby="hero-heading">
    <div className={styles.inner}>
      <div className={styles.copy}>
        <p className={styles.meta}>
          <span className="status-dot" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </p>

        <h1 id="hero-heading" className={styles.title}>
          AI features, from demo to <span className="em">production</span> in&nbsp;30&nbsp;days.
        </h1>

        <p className={styles.lede}>
          I’m Hamza Kamran, an AI engineer. I build agentic workflows, RAG systems and the
          infrastructure behind them for US and EU startups. Built against evals, shipped weekly,
          and owned by your team at the end.
        </p>

        <div className={styles.ctas}>
          <a
            href={PROFILE.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={() => track('book_call_click', { location: 'hero' })}
          >
            Book a 30-min call <span className="arrow" aria-hidden="true">&#8599;</span>
          </a>
          <a href="#work" className="btn btn-ghost">
            See case studies <span className="arrow arrow-right" aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <dl className={styles.proof}>
          {PROOF_POINTS.map(p => (
            <div key={p.label} className={styles.proofItem}>
              <dt className={styles.proofValue}>{p.value}</dt>
              <dd className={styles.proofLabel}>{p.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ReleaseGate />
    </div>
  </section>
);

export default Hero;
