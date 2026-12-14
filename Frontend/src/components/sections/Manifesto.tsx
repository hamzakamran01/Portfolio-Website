import SectionBg from '../fx/SectionBg';
import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import Reveal from '../ui/Reveal';
import styles from './Manifesto.module.css';

/**
 * The point of view, read at the pace of the scroll: each word lights up as
 * it passes the reading line. Then the three promises that follow from it.
 */
const TEXT =
  'Most AI features never leave the demo. Not because the model is wrong, but because nobody built what surrounds it: the evals, the guardrails, the cost model and the unglamorous infrastructure.';
const KICKER = 'That part is my job.';

const PROMISES = [
  { n: '01', title: 'Prove it', body: 'An eval harness on your real data before a single feature is built.' },
  { n: '02', title: 'Ship it', body: 'Working software every week, deployed in your cloud from day one.' },
  { n: '03', title: 'Hand it over', body: 'Runbook, monitoring and a walkthrough so your team owns it.' },
];

const Word: React.FC<{ progress: MotionValue<number>; range: [number, number]; accent?: boolean; children: string }> = ({
  progress,
  range,
  accent,
  children,
}) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className={accent ? `${styles.word} em` : styles.word}>
      {children}
    </motion.span>
  );
};

const Manifesto: React.FC = () => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = TEXT.split(' ');
  const kicker = KICKER.split(' ');
  const total = words.length + kicker.length;

  return (
    <section className={styles.section} aria-labelledby="manifesto-heading">
      <SectionBg variant="contours" side="right" />
      <div className="container">
        <p className="eyebrow" id="manifesto-heading">
          Point of view
        </p>
        <p ref={ref} className={styles.text}>
          <span className="visually-hidden">
            {TEXT} {KICKER}
          </span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / total, (i + 1) / total]}>
                {w}
              </Word>
            ))}{' '}
            {kicker.map((w, j) => {
              const i = words.length + j;
              return (
                <Word key={`k${j}`} accent progress={scrollYProgress} range={[i / total, (i + 1) / total]}>
                  {w}
                </Word>
              );
            })}
          </span>
        </p>

        <ul className={styles.promises}>
          {PROMISES.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 0.1} className={`glass ${styles.card}`}>
              <span className={styles.n}>{p.n}</span>
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.body}>{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Manifesto;
