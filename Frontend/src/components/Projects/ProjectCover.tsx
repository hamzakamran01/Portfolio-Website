import type { Project } from '../../types';
import styles from './ProjectCover.module.css';

/**
 * Typographic cover for projects without real screenshots.
 *
 * Replaces stock photography (which a founder reads as "not real") with an
 * honest, on-brand card: the product name, what it is, and its stack drawn as
 * a small system diagram — the same visual language as the hero.
 */
const ProjectCover: React.FC<{ project: Project; size?: 'lg' | 'sm' }> = ({ project, size = 'lg' }) => {
  const nodes = project.techStack.slice(0, 4);
  return (
    <div className={`${styles.cover} ${size === 'sm' ? styles.sm : ''}`} role="img" aria-label={`${project.title}: ${project.subtitle}`}>
      <span className={styles.kicker}>{project.category.slice(0, 2).join(' · ')}</span>
      <span className={styles.title}>{project.title}</span>
      <ol className={styles.diagram} aria-hidden="true">
        {nodes.map(n => (
          <li key={n}>
            <span className={styles.node} />
            <span className={styles.label}>{n}</span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default ProjectCover;
