import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { PROFILE, PROOF_POINTS } from '../../data/profile';
import { track } from '../../lib/track';
import MaskText from '../fx/MaskText';
import styles from './Hero.module.css';

/**
 * Hero. A heavy, masked headline that states the outcome; one luminous action;
 * and one object with weight on the right: the mark, rendered in 3D. A glossy
 * frame (the production system) holding a lit core (the model). Two layers
 * move at different depths with the cursor; the object floats and a light
 * sweep crosses its surface.
 */
const EASE = [0.19, 1, 0.22, 1] as const;

const Hero: React.FC = () => {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 90, damping: 20 };
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), spring);
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), spring);
  const coreX = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), spring);
  const coreY = useSpring(useTransform(py, [-0.5, 0.5], [-12, 12]), spring);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse' || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <motion.p
            className={styles.pill}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <span className={styles.pillTag}>Now booking</span>
            <span>{PROFILE.availability.replace(/^Booking /, '').replace(/^new/, 'New')}</span>
          </motion.p>

          <motion.p
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          >
            Hamza Kamran · AI Engineer
          </motion.p>

          <MaskText
            as="h1"
            id="hero-heading"
            className={styles.title}
            onMount
            delay={0.12}
            lines={[
              'AI features, from',
              <>
                demo to <span className="em">production</span>
              </>,
              'in 30 days.',
            ]}
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.45 }}
          >
            <p className={styles.lede}>
              I’m an AI engineer building <strong>agentic workflows</strong>, <strong>RAG systems</strong> and the
              infrastructure behind them for US and EU startups. Built against evals, shipped weekly,{' '}
              <strong>owned by your team</strong>.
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
                See the work <span className="arrow arrow-right" aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          ref={stageRef}
          className={styles.stage}
          role="img"
          aria-label="The Hamza Kamran mark: a model held inside a production system"
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.25 }}
        >
          <div className={styles.glow} aria-hidden="true" />
          <div className={styles.float}>
            <motion.div className={styles.object} style={{ rotateX: rotX, rotateY: rotY }}>
              <img
                className={styles.frame}
                src="/assets/mark/frame.webp"
                alt=""
                width={1400}
                height={1400}
                fetchPriority="high"
                decoding="async"
              />
              <span className={styles.sheen} aria-hidden="true" />
              <motion.img
                className={styles.core}
                src="/assets/mark/core.webp"
                alt=""
                width={1400}
                height={1400}
                decoding="async"
                style={{ x: coreX, y: coreY }}
              />
            </motion.div>
          </div>
          <div className={styles.floor} aria-hidden="true" />
        </motion.div>
      </div>

      <motion.div
        className={styles.bar}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <dl className={styles.proof}>
          {PROOF_POINTS.map(p => (
            <div key={p.label} className={styles.proofItem}>
              <dt>{p.value}</dt>
              <dd>{p.label}</dd>
            </div>
          ))}
        </dl>
        <span className={styles.scroll} aria-hidden="true">
          <span className={styles.mouse} />
          Scroll to explore
        </span>
      </motion.div>
    </section>
  );
};

export default Hero;
