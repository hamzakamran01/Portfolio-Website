import SectionBg from '../fx/SectionBg';
import { getAllProjects, projectHref } from '../../data/projects';
import { track } from '../../lib/track';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import Flight from './Flight';
import styles from './Work.module.css';

/**
 * Selected work. Every project with real screens is a stop on the flight
 * (see Flight); the rest follow as a compact index.
 */
const Work: React.FC = () => {
  const all = getAllProjects();
  const flown = all.filter(p => p.images.thumbnail.url);
  const rest = all.filter(p => !p.images.thumbnail.url);

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <SectionBg variant="lanes" />
      <div className="container">
        <SectionHeader
          id="work-heading"
          index="02"
          label="Selected work"
          title={[
            'Systems in production,',
            <>
              <span className="em">not</span> demos.
            </>,
          ]}
          intro={`${flown.length} products in depth, then the rest of the index. Each one says who it was for, what I owned and what changed.`}
        />
      </div>

      <Flight projects={flown} />

      <div className="container">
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
