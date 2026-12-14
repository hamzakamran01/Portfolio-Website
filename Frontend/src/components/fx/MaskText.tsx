import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import styles from './MaskText.module.css';

/**
 * Headlines rise into place line by line from behind a mask. `onMount` plays
 * immediately (hero); otherwise it plays when scrolled into view, once.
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
  const Tag = as;
  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={styles.line}>
          <motion.span
            className={styles.inner}
            initial={{ y: '108%' }}
            {...(onMount
              ? { animate: { y: '0%' } }
              : { whileInView: { y: '0%' }, viewport: { once: true, margin: '-40px' } })}
            transition={{ duration: 1.15, ease: EASE, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export default MaskText;
