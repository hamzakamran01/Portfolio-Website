import { motion, useReducedMotion } from 'framer-motion';
import styles from './SectionBg.module.css';

/**
 * Reusable section backgrounds in the drawing-office language.
 *
 *  trace – a workflow trace: an orthogonal route with step nodes that draws
 *          itself in when the section arrives, then a redline signal travels it
 *          (work moving through a business, which is what an agent does)
 *  marks – registration crosshairs at the corners of the content, plus a ruled
 *          top edge with ticks: the section as an inspected drawing
 *  grid  – a denser drawing grid fading out from one side
 *
 * Decorative only.
 */
export type BgVariant = 'trace' | 'marks' | 'grid';

interface SectionBgProps {
  variant: BgVariant | BgVariant[];
  side?: 'left' | 'right' | 'center';
}

const ROUTES = {
  right: 'M1440 120 H1180 a16 16 0 0 0 -16 16 V420 a16 16 0 0 1 -16 16 H1000 a16 16 0 0 0 -16 16 V780',
  left: 'M0 160 H220 a16 16 0 0 1 16 16 V460 a16 16 0 0 0 16 16 H420 a16 16 0 0 1 16 16 V820',
  center: 'M0 640 H420 a16 16 0 0 0 16 -16 V420 a16 16 0 0 1 16 -16 H988 a16 16 0 0 1 16 16 V624 a16 16 0 0 0 16 16 H1440',
};
const NODES = {
  right: [[1164, 136], [1164, 420], [984, 452], [984, 780]],
  left: [[236, 176], [236, 460], [436, 492], [436, 820]],
  center: [[436, 624], [452, 404], [1004, 420], [1020, 640]],
};

const Trace: React.FC<{ side: 'left' | 'right' | 'center' }> = ({ side }) => {
  const reduce = useReducedMotion();
  const d = ROUTES[side];
  return (
    <svg className={styles.trace} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      <motion.path
        d={d}
        className={styles.route}
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
      />
      <path d={d} pathLength={1000} className={styles.signal} />
      {NODES[side].map(([x, y], i) => (
        <motion.rect
          key={i}
          x={x - 5}
          y={y - 5}
          width={10}
          height={10}
          className={i === NODES[side].length - 1 ? styles.nodeOn : styles.node}
          initial={reduce ? false : { opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.6, ease: [0.34, 1.4, 0.64, 1], delay: 0.4 + i * 0.45 }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      ))}
    </svg>
  );
};

const SectionBg: React.FC<SectionBgProps> = ({ variant, side = 'right' }) => {
  const v = Array.isArray(variant) ? variant : [variant];
  return (
    <div className={styles.bg} aria-hidden="true">
      {v.includes('grid') && <div className={`${styles.grid} ${styles[side]}`} />}
      {v.includes('trace') && <Trace side={side} />}
      {v.includes('marks') && (
        <div className={styles.marks}>
          <span className={styles.ruler} />
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
    </div>
  );
};

export default SectionBg;
