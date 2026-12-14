import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/**
 * Counts a figure up once, when it scrolls into view. Keeps any prefix and
 * suffix ("45%", "200+", "-80%") and reserves the final width so the layout
 * never shifts while it counts.
 */
const CountUp: React.FC<{ value: string; className?: string }> = ({ value, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const m = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
  const target = m ? parseFloat(m[2].replace(/,/g, '')) : 0;
  const decimals = m && m[2].includes('.') ? m[2].split('.')[1].length : 0;
  const [n, setN] = useState(reduce || !m ? target : 0);

  useEffect(() => {
    if (!m || reduce || !inView) return;
    const c = animate(0, target, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: v => setN(v) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, target]);

  if (!m) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className} style={{ display: 'inline-grid' }}>
      <span style={{ gridArea: '1 / 1', visibility: 'hidden' }} aria-hidden="true">
        {value}
      </span>
      <span style={{ gridArea: '1 / 1' }} aria-label={value}>
        {m[1]}
        {n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
        {m[3]}
      </span>
    </span>
  );
};

export default CountUp;
