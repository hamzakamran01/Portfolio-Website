import type { ReactNode } from 'react';
import Reveal from './Reveal';
import styles from './SectionHeader.module.css';

/**
 * One header pattern for every section: a numbered mono label on a hairline
 * (the "diagram annotation"), a left-aligned headline, and a short intro.
 * Left-aligned editorial headers read as senior; centred pill + gradient
 * title read as template.
 */
interface SectionHeaderProps {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  /** id for aria-labelledby on the parent <section> */
  id: string;
  aside?: ReactNode;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ index, label, title, intro, id, aside }) => (
  <Reveal className={styles.header}>
    <div className={styles.label}>
      <span className={styles.index}>{index}</span>
      <span className={styles.rule} aria-hidden="true" />
      <span>{label}</span>
    </div>
    <div className={styles.body}>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {(intro || aside) && (
        <div className={styles.side}>
          {intro && <p className={styles.intro}>{intro}</p>}
          {aside}
        </div>
      )}
    </div>
  </Reveal>
);

export default SectionHeader;
