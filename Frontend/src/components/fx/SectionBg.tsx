import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import styles from './SectionBg.module.css';

/**
 * Reusable section backgrounds, all drawn from the same mark (a rounded frame
 * around a node) so the site reads as one designed world.
 *
 *  contours – concentric frames with a travelling signal pulse, parallax + drift
 *  grid     – perspective engineering floor, lines flowing toward the viewer
 *  horizon  – a lit edge across the top of a section with a falling beam
 *  dots     – a masked dot field, the quiet one
 *
 * Every variant adds a soft light pool on `side`. Decorative only.
 */
export type BgVariant = 'contours' | 'grid' | 'horizon' | 'dots';

interface SectionBgProps {
  variant: BgVariant | BgVariant[];
  side?: 'left' | 'right' | 'center';
}

const RINGS = Array.from({ length: 9 }, (_, k) => {
  const s = 120 + k * 96;
  return { s, r: s * 0.3, o: Math.max(0.05, 0.3 - k * 0.028) };
});

const Contours: React.FC<{ side: string }> = ({ side }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  return (
    <div ref={ref} className={`${styles.contours} ${styles[side]}`}>
      <motion.svg viewBox="-500 -500 1000 1000" style={reduce ? undefined : { y, rotate }}>
        {RINGS.map(({ s, r, o }) => (
          <rect key={s} x={-s / 2} y={-s / 2} width={s} height={s} rx={r} className={styles.ring} style={{ opacity: o }} />
        ))}
        {[2, 5].map((k, i) => {
          const { s, r } = RINGS[k];
          return (
            <rect
              key={`p${k}`}
              x={-s / 2}
              y={-s / 2}
              width={s}
              height={s}
              rx={r}
              pathLength={1000}
              className={styles.ringPulse}
              style={{ animationDuration: `${12 + i * 6}s`, animationDelay: `${-i * 4}s` }}
            />
          );
        })}
        <circle r="7" className={styles.nucleus} />
      </motion.svg>
    </div>
  );
};

const SectionBg: React.FC<SectionBgProps> = ({ variant, side = 'right' }) => {
  const variants = Array.isArray(variant) ? variant : [variant];
  return (
    <div className={styles.bg} aria-hidden="true">
      <div className={`${styles.pool} ${styles[`pool_${side}`]}`} />
      {variants.includes('horizon') && (
        <div className={styles.horizon}>
          <span className={styles.edge} />
          <span className={styles.beam} />
        </div>
      )}
      {variants.includes('dots') && <div className={`${styles.dots} ${styles[side]}`} />}
      {variants.includes('grid') && (
        <div className={styles.gridWrap}>
          <div className={styles.grid} />
        </div>
      )}
      {variants.includes('contours') && <Contours side={side} />}
    </div>
  );
};

export default SectionBg;
