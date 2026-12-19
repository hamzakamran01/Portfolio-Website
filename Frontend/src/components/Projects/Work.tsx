import { getAllProjects } from '../../data/projects';
import SectionHeader from '../ui/SectionHeader';
import Flight from './Flight';
import styles from './Work.module.css';

/**
 * Selected work: every project is a stop on the flight (see Flight), each
 * with its system cover, its own screens, and a HUD that says what it is and
 * how it works.
 */
const Work: React.FC = () => {
  const projects = getAllProjects();

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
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
          intro={`${projects.length} systems in depth: what each one is, how it is built, and what it measurably does.`}
        />
      </div>

      <Flight projects={projects} />
    </section>
  );
};

export default Work;
