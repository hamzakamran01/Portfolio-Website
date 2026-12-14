import type { ReactNode } from 'react';
import MaskText from '../fx/MaskText';
import Reveal from './Reveal';
import styles from './SectionHeader.module.css';

/**
 * One header pattern for every section: a node eyebrow with its index, a
 * heavy headline that rises line by line from a mask, and a short intro.
 * Pass `title` as an array to control the line breaks.
 */
interface SectionHeaderProps {
  index: string;
  label: string;
  title: ReactNode | ReactNode[];
  intro?: ReactNode;
  /** id for aria-labelledby on the parent <section> */
  id: string;
  aside?: ReactNode;
  align?: 'split' | 'stack' | 'center';
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ index, label, title, intro, id, aside, align = 'split' }) => (
  <div className={`${styles.header} ${styles[align]}`}>
    <Reveal>
      <p className="eyebrow">
        <span className={styles.index}>{index}</span>
        {label}
      </p>
    </Reveal>
    <div className={styles.body}>
      <MaskText id={id} className={styles.title} lines={Array.isArray(title) ? title : [title]} />
      {(intro || aside) && (
        <Reveal className={styles.side} delay={0.15}>
          {intro && <p className={styles.intro}>{intro}</p>}
          {aside}
        </Reveal>
      )}
    </div>
  </div>
);

export default SectionHeader;
