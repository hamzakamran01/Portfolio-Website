import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import styles from './Marquee.module.css';

/**
 * A slow band of principles that speeds up and leans with scroll velocity.
 */
const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

const Marquee: React.FC<{ items: string[] }> = ({ items }) => {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(velocity, [-2500, 0, 2500], [7, 0, -7]);
  const x = useTransform(baseX, v => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    baseX.set(baseX.get() - dir.current * 1.6 * (delta / 1000) * (1 + Math.abs(f)));
  });

  const row = [...items, ...items];
  return (
    <div className={styles.band} aria-label={items.join(', ')} role="img">
      <motion.div className={styles.track} style={{ x, skewX: reduce ? 0 : skew }} aria-hidden="true">
        {[0, 1].map(copy => (
          <span key={copy} className={styles.group}>
            {row.map((t, i) => (
              <span key={`${copy}-${i}`} className={styles.item}>
                <span className={i % 2 ? styles.outline : styles.solid}>{t}</span>
                <span className={styles.node} />
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
