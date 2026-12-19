import { motion } from 'framer-motion';
import { PROFILE, PROOF_POINTS } from '../../data/profile';
import { track } from '../../lib/track';
import MaskText from '../fx/MaskText';
import AgentConsole from './AgentConsole';
import styles from './Hero.module.css';

/**
 * Hero: one clear promise, then the business with agents running in it.
 */
const EASE = [0.22, 1, 0.36, 1] as const;

const Hero: React.FC = () => {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <motion.p
          className={styles.pill}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="status-dot" aria-hidden="true" />
          {PROFILE.availability}
          <span className={styles.pillSep} aria-hidden="true" />
          <span className={styles.pillSub}>{PROFILE.hours}</span>
        </motion.p>

        <MaskText
          as="h1"
          id="hero-heading"
          className={styles.title}
          onMount
          delay={0.05}
          lines={[
            'AI solutions your business',
            <>
              can <span className="em">actually rely on.</span>
            </>,
          ]}
        />

        <motion.p
          className={styles.lede}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
        >
          <span className="hide-sm">
            I design, build and run AI agents and software for companies in the US, UK and Europe. They take the
            repetitive work off your team, check their own output, and ask a person before anything risky.
          </span>
          <span className="show-sm">
            AI agents and software for companies in the US, UK and Europe. They do the repetitive work and ask a
            person before anything risky.
          </span>
        </motion.p>

        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.42 }}
        >
          <a
            href={PROFILE.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={() => track('book_call_click', { location: 'hero' })}
          >
            Book a 30-min call <span className="arrow" aria-hidden="true">&#8599;</span>
          </a>
          <a href="#agents" className="btn btn-ghost">
            What could an agent do for me? <span className="arrow arrow-right" aria-hidden="true">&rarr;</span>
          </a>
        </motion.div>

        <motion.dl
          className={styles.proof}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
        >
          {PROOF_POINTS.map(pt => (
            <div key={pt.label}>
              <dt>{pt.value}</dt>
              <dd>{pt.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <div className={styles.stage}>
        <div className={styles.halo} aria-hidden="true" />
        <motion.div
          className={styles.frame}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <AgentConsole />
        </motion.div>
        <p className={styles.caption}>
          An illustration of agents running inside a business. Every scenario is based on a system I have shipped.
        </p>
      </div>
    </section>
  );
};

export default Hero;
