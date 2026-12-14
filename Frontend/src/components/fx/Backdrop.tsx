import styles from './Backdrop.module.css';

/**
 * The fixed colour field behind every page: light pools in the teal world plus
 * the signature motif, signal lines with travelling pulses (data moving
 * through a system). Pure SVG + CSS; pulses stop under reduced motion.
 */
const LINES = Array.from({ length: 9 }, (_, k) => {
  const y = 70 + k * 100;
  return `M-120 ${y} C 380 ${y - 150 + k * 10}, 960 ${y + 190 - k * 14}, 1560 ${y - 70}`;
});
const PULSES = [1, 4, 7];

const Backdrop: React.FC = () => (
  <div className={styles.backdrop} aria-hidden="true">
    <div className={styles.pools} />
    <svg className={styles.lines} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="pulse" x1="0" x2="1">
          <stop offset="0" stopColor="#34e3ac" stopOpacity="0" />
          <stop offset="0.6" stopColor="#7ff5cf" stopOpacity="0.9" />
          <stop offset="1" stopColor="#c9fff0" stopOpacity="0" />
        </linearGradient>
      </defs>
      {LINES.map((d, i) => (
        <path key={i} d={d} className={styles.line} />
      ))}
      {PULSES.map((k, i) => (
        <path
          key={`p${k}`}
          d={LINES[k]}
          className={styles.pulse}
          style={{ animationDelay: `${i * -3.3}s`, animationDuration: `${9 + i * 2}s` }}
        />
      ))}
    </svg>
    <div className={styles.vignette} />
  </div>
);

export default Backdrop;
