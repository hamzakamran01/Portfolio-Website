import { getAllProjects, projectHref } from '../../data/projects';
import { track } from '../../lib/track';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import ProjectCover from './ProjectCover';
import styles from './Work.module.css';

/**
 * Selected work.
 *
 * Previously: ten equal cards in a 4,000px grid with filters that sorted
 * nothing ("Web Applications 9/10"). Now: three flagship case studies given
 * real space, each led by its outcome, then a compact index of everything
 * else — the pattern founders scan fastest.
 */
const Work: React.FC = () => {
  const all = getAllProjects();
  const featured = all.filter(p => p.isFeatured);
  const rest = all.filter(p => !p.isFeatured);

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className="container">
        <SectionHeader
          id="work-heading"
          index="01"
          label="Selected work"
          title={
            <>
              Systems in production, <span className="em">not</span> demos.
            </>
          }
          intro="Three case studies in depth, then the rest of the index. Each one lists who it was for, what I owned, and what changed."
        />

        <div className={styles.featured}>
          {featured.map((p, i) => {
            const img = p.images.thumbnail.url;
            return (
              <Reveal as="article" key={p.id} className={styles.feature}>
                <a
                  href={projectHref(p.id)}
                  className={styles.media}
                  onClick={() => track('case_study_open', { project: p.id, from: 'featured' })}
                  aria-label={`Read the ${p.title} case study`}
                >
                  {img ? (
                    <img src={img} alt={p.images.thumbnail.alt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
                  ) : (
                    <ProjectCover project={p} />
                  )}
                </a>

                <div className={styles.featureBody}>
                  <div className={styles.featureMeta}>
                    <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                    <span>{p.client}</span>
                  </div>

                  <h3 className={styles.featureTitle}>
                    <a href={projectHref(p.id)} onClick={() => track('case_study_open', { project: p.id, from: 'featured' })}>
                      {p.title}
                    </a>
                  </h3>
                  <p className={styles.featureSub}>{p.subtitle}</p>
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

                  <div className={styles.featureFoot}>
                    <span className={styles.stack}>{p.techStack.slice(0, 4).join(' · ')}</span>
                    <a
                      href={projectHref(p.id)}
                      className={styles.readMore}
                      onClick={() => track('case_study_open', { project: p.id, from: 'featured' })}
                    >
                      Read case study <span aria-hidden="true">&rarr;</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className={styles.indexWrap}>
          <div className={styles.indexHead}>
            <span className="mono">More work</span>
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
                    &rarr;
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
