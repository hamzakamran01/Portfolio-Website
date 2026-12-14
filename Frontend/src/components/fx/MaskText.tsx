import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import styles from './MaskText.module.css';

/**
 * Headlines rise into place line by line from behind a mask. `onMount` plays
 * immediately (hero); otherwise it plays once the heading scrolls into view.
 * The heading itself is observed, not each masked line: a line hidden behind
 * its own mask never intersects, so it would never reveal.
 */
interface MaskTextProps {
  lines: ReactNode[];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  id?: string;
  className?: string;
  delay?: number;
  onMount?: boolean;
}

const EASE = [0.19, 1, 0.22, 1] as const;

const MaskText: React.FC<MaskTextProps> = ({ lines, as = 'h2', id, className, delay = 0, onMount }) => {
  const Tag = motion[as];
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      {...(onMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.2 } })}
    >
      {lines.map((line, i) => (
        <span key={i} className={styles.line}>
          <motion.span
            className={styles.inner}
            variants={{
              hidden: { y: '108%' },
              show: { y: '0%', transition: { duration: 1.15, ease: EASE, delay: delay + i * 0.09 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export default MaskText;
