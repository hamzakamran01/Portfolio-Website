import SectionBg from '../fx/SectionBg';
import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { getAllProjects, projectHref } from '../../data/projects';
import type { Project } from '../../types';
import { track } from '../../lib/track';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import ProjectCover from './ProjectCover';
import styles from './Work.module.css';

/**
 * Selected work. The three flagship case studies are large glass cards that
 * pin and stack as you scroll, each settling back as the next arrives; then a
 * compact index of everything else.
 */
interface StackCardProps {
  project: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
}

const StackCard: React.FC<StackCardProps> = ({ project: p, i, total, progress }) => {
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - 1 - i) * 0.045]);
  const dim = useTransform(progress, [i / total, 1], [0, (total - 1 - i) * 0.22]);
  const img = p.images.thumbnail.url;
  const open = () => track('case_study_open', { project: p.id, from: 'featured' });

  return (
    <div className={styles.slot} style={{ '--i': i } as React.CSSProperties}>
      <motion.article className={`glass ${styles.card}`} style={{ scale }}>
        <a href={projectHref(p.id)} className={styles.media} onClick={open} aria-label={`Read the ${p.title} case study`}>
          {img ? (
            <img src={img} alt={p.images.thumbnail.alt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
          ) : (
            <ProjectCover project={p} />
          )}
        </a>

        <div className={styles.body}>
          <div className={styles.meta}>
            <span className={styles.num}>
              {String(i + 1).padStart(2, '0')}
              <span> / {String(total).padStart(2, '0')}</span>
            </span>
            <span className={styles.client}>{p.client}</span>
          </div>

          <h3 className={styles.title}>
            <a href={projectHref(p.id)} onClick={open}>
              {p.title}
            </a>
          </h3>
          <p className={styles.sub}>{p.subtitle}</p>
          <p className={styles.result}>{p.result}</p>

          {p.stats && p.stats.length > 0 && (
            <dl className={styles.stats}>
              {p.stats.slice(0, 3).map(s => (
                <div key={s.label}>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className={styles.foot}>
            <span className={styles.stack}>{p.techStack.slice(0, 4).join(' · ')}</span>
            <a href={projectHref(p.id)} className="btn btn-ghost" onClick={open}>
              Read case study <span className="arrow arrow-right" aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
        <motion.span className={styles.shade} style={{ opacity: dim }} aria-hidden="true" />
      </motion.article>
    </div>
  );
};

const Work: React.FC = () => {
  const all = getAllProjects();
  const featured = all.filter(p => p.isFeatured);
  const rest = all.filter(p => !p.isFeatured);
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <SectionBg variant={['horizon', 'dots']} side="left" />
      <div className="container">
        <SectionHeader
          id="work-heading"
          index="01"
          label="Selected work"
          title={[
            'Systems in production,',
            <>
              <span className="em">not</span> demos.
            </>,
          ]}
          intro="Three case studies in depth, then the rest of the index. Each one says who it was for, what I owned and what changed."
        />

        <div ref={stackRef} className={styles.stackWrap}>
          {featured.map((p, i) => (
            <StackCard key={p.id} project={p} i={i} total={featured.length} progress={scrollYProgress} />
          ))}
        </div>

        <Reveal className={styles.indexWrap}>
          <div className={styles.indexHead}>
            <span className="eyebrow">More work</span>
            <span className="mono">{rest.length} projects</span>
          </div>
          <ul className={styles.index}>
            {rest.map(p => (
              <li key={p.id}>
                <a
                  href={projectHref(p.id)}
                  className={styles.row}
                  onClick={() => track('case_study_open', { project: p.id, from: 'index' })}
                >
                  <span className={styles.rowTitle}>{p.title}</span>
                  <span className={styles.rowResult}>{p.result}</span>
                  <span className={styles.rowClient}>{p.client}</span>
                  <span className={styles.rowYear}>{p.createdAt.slice(0, 4)}</span>
                  <span className={styles.rowArrow} aria-hidden="true">
                    &#8599;
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default Work;
