import { useEffect, useMemo, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import styles from './Statement.module.css';

/**
 * The positioning in one line: what a client buys is time, not technology.
 *
 * Behind it, a year ledger: every working day of a year as a cell. Move the
 * sliders and the days an agent would give back light up, so the promise is
 * something the visitor sees for their own team rather than reads.
 */
const WEEKS = 48;
const SHARE = 0.5; // conservative: an agent takes on about half the repetitive work
const CELLS = 240; // working days in a year

/* A fixed, even-looking scatter so lit days spread across the year. */
const ORDER = Array.from({ length: CELLS }, (_, i) => i).sort((a, b) => ((a * 97) % CELLS) - ((b * 97) % CELLS));

const Ticker: React.FC<{ value: number }> = ({ value }) => {
  const spring = useSpring(value, { stiffness: 140, damping: 22 });
  const text = useTransform(spring, v => Math.round(v).toLocaleString('en-US'));
  useEffect(() => spring.set(value), [spring, value]);
  return <motion.span>{text}</motion.span>;
};

const Statement: React.FC = () => {
  const [people, setPeople] = useState(5);
  const [hours, setHours] = useState(8);

  const hoursBack = Math.round(people * hours * SHARE * WEEKS);
  const daysBack = Math.round(hoursBack / 8);
  const weekShare = (hours * SHARE) / 40; // share of each person's week returned
  const lit = useMemo(() => new Set(ORDER.slice(0, Math.round(weekShare * CELLS))), [weekShare]);

  return (
    <section className={styles.section} aria-labelledby="statement-heading">
      <div className={styles.ledger} aria-hidden="true">
        {Array.from({ length: CELLS }, (_, i) => (
          <i key={i} className={lit.has(i) ? styles.on : undefined} style={lit.has(i) ? { transitionDelay: `${(i % 12) * 18}ms` } : undefined} />
        ))}
      </div>

      <div className={`container ${styles.inner}`}>
        <h2 id="statement-heading" className={styles.title}>
          <span className={styles.line1}>
            I don’t sell{' '}
            <span className={styles.struck}>
              AI solutions.
              <motion.span
                className={styles.strike}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
              />
            </span>
          </span>
          <motion.span
            className={styles.line2}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1.1 }}
          >
            I sell your <span className="em">time back to you.</span>
          </motion.span>
        </h2>

        <div className={`glass marks ${styles.panel}`}>
          <div className={styles.controls}>
            <label className={styles.control}>
              <span className={styles.controlHead}>
                <span>People doing repetitive work</span>
                <strong>{people}</strong>
              </span>
              <input type="range" min={1} max={50} value={people} onChange={e => setPeople(+e.target.value)} style={{ '--p': `${((people - 1) / 49) * 100}%` } as React.CSSProperties} />
            </label>
            <label className={styles.control}>
              <span className={styles.controlHead}>
                <span>Hours each spends on it, per week</span>
                <strong>{hours}h</strong>
              </span>
              <input type="range" min={1} max={20} value={hours} onChange={e => setHours(+e.target.value)} style={{ '--p': `${((hours - 1) / 19) * 100}%` } as React.CSSProperties} />
            </label>
          </div>

          <div className={styles.result} aria-live="polite">
            <p className={styles.big}>
              <Ticker value={hoursBack} />
              <span> hours</span>
            </p>
            <p className={styles.caption}>
              back for your team{' '}
              <span className={styles.marker}>
                <motion.span
                  className={styles.markerInk}
                  aria-hidden="true"
                  initial={{ scaleX: 0, rotate: -2.5, skewX: -10 }}
                  whileInView={{ scaleX: 1, rotate: -2.5, skewX: -10 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
                />
                every year
              </span>
              . That is <strong>{daysBack.toLocaleString('en-US')} working days</strong> of
              people doing the work only they can do.
            </p>
          </div>
        </div>
        <p className={styles.note}>Estimate assumes an agent takes on about half of that work, over {WEEKS} working weeks.</p>
      </div>
    </section>
  );
};

export default Statement;
