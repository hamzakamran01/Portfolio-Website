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
 *  lanes – parallel data lanes across the band above a heading, with packets
 *          moving at different speeds (requests flowing through a system)
 *  branch – a routing spine in the margin; signals run down it and turn off
 *          into branches (an agent deciding where work goes)
 *  matrix – a field of cells in one corner that light up in sequence (work
 *          being completed)
 *
 * Decorative only.
 */
export type BgVariant = 'trace' | 'marks' | 'grid' | 'lanes' | 'branch' | 'matrix';

interface SectionBgProps {
  variant: BgVariant | BgVariant[];
  side?: 'left' | 'right' | 'center';
}

// Routes keep to the margins (or the band above a section's heading) so they
// never run through content.
const ROUTES = {
  right: 'M1440 110 H1392 a14 14 0 0 0 -14 14 V430 a14 14 0 0 1 -14 14 H1350 a14 14 0 0 0 -14 14 V860',
  left: 'M0 150 H48 a14 14 0 0 1 14 14 V470 a14 14 0 0 0 14 14 H90 a14 14 0 0 1 14 14 V860',
  center: 'M0 60 H520 a14 14 0 0 1 14 14 V96 a14 14 0 0 0 14 14 H892 a14 14 0 0 0 14 -14 V74 a14 14 0 0 1 14 -14 H1440',
};
const NODES = {
  right: [[1378, 124], [1378, 430], [1336, 458], [1336, 860]],
  left: [[62, 164], [62, 470], [104, 498], [104, 860]],
  center: [[534, 74], [548, 110], [906, 96], [920, 60]],
};
const ALIGN = { right: 'xMaxYMin meet', left: 'xMinYMin meet', center: 'xMidYMin meet' } as const;

const Trace: React.FC<{ side: 'left' | 'right' | 'center' }> = ({ side }) => {
  const reduce = useReducedMotion();
  const d = ROUTES[side];
  return (
    <svg className={styles.trace} viewBox="0 0 1440 900" preserveAspectRatio={ALIGN[side]}>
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

const Lanes: React.FC = () => (
  <div className={styles.lanes}>
    {[0, 1, 2].map(i => (
      <motion.span
        key={i}
        className={styles.lane}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: i * 0.15 }}
      >
        <i />
        <i />
      </motion.span>
    ))}
  </div>
);

const SPINE = 'M60 0 V900';
const BRANCHES = [
  { d: 'M60 180 H110 a12 12 0 0 1 12 12 V230', end: [122, 230] },
  { d: 'M60 420 H150', end: [150, 420] },
  { d: 'M60 640 H96 a12 12 0 0 0 12 -12 V600', end: [108, 600] },
];

const Branch: React.FC<{ side: 'left' | 'right' | 'center' }> = ({ side }) => (
  <svg
    className={`${styles.branch} ${side === 'left' ? styles.branchLeft : styles.branchRight}`}
    viewBox="0 0 200 900"
    preserveAspectRatio="xMidYMin meet"
  >
    <motion.path
      d={SPINE}
      className={styles.route}
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
    />
    <path d={SPINE} pathLength={1000} className={styles.spineSignal} />
    {BRANCHES.map((b, i) => (
      <g key={i}>
        <motion.path
          d={b.d}
          className={styles.route}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1], delay: 0.8 + i * 0.35 }}
        />
        <path d={b.d} pathLength={100} className={styles.branchSignal} style={{ animationDelay: `${1.2 + i * 2}s` }} />
        <rect x={b.end[0] - 4} y={b.end[1] - 4} width={8} height={8} className={styles.leaf} style={{ animationDelay: `${1.2 + i * 2}s` }} />
      </g>
    ))}
  </svg>
);

/* A fixed pattern, so it reads as a pulse of real activity rather than noise. */
const MATRIX = Array.from({ length: 84 }, (_, i) => ((i * 37) % 23 === 0 ? 2 : (i * 17) % 11 === 0 ? 1 : 0));

const Matrix: React.FC<{ side: 'left' | 'right' | 'center' }> = ({ side }) => (
  <div className={`${styles.matrix} ${styles['m_' + side]}`}>
    {MATRIX.map((v, i) => (
      <i
        key={i}
        className={v === 2 ? styles.cellHot : v === 1 ? styles.cellOn : undefined}
        style={v ? { animationDelay: `${(i * 0.37) % 6}s` } : undefined}
      />
    ))}
  </div>
);

const SectionBg: React.FC<SectionBgProps> = ({ variant, side = 'right' }) => {
  const v = Array.isArray(variant) ? variant : [variant];
  return (
    <div className={styles.bg} aria-hidden="true">
      {v.includes('grid') && <div className={`${styles.grid} ${styles[side]}`} />}
      {v.includes('trace') && <Trace side={side} />}
      {v.includes('lanes') && <Lanes />}
      {v.includes('branch') && <Branch side={side} />}
      {v.includes('matrix') && <Matrix side={side} />}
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
