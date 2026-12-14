import { projectHref } from '../../data/projects';
import SectionBg from '../fx/SectionBg';
import CountUp from '../ui/CountUp';
import Reveal from '../ui/Reveal';
import SectionHeader from '../ui/SectionHeader';
import styles from './Proof.module.css';

/**
 * Proof, in the order buyers weigh it: measured results from shipped work
 * first, then independent selections that vouch for the person. Every
 * number links to the project it came from; every selection says exactly
 * what it was, so nothing reads as inflated when a client checks.
 */
const RESULTS = [
  { value: '45%', label: 'shorter average wait for patients', project: 'digiqms', name: 'DigiQMS' },
  { value: '80%', label: 'less time to write a sales proposal', project: 'cleanpro-crm', name: 'CleanPro CRM' },
  { value: '200+', label: 'beta users on a founder’s first product', project: 'united-by-art', name: 'United by Art' },
  { value: '99.99%', label: 'uptime across 5,000+ tokens a day', project: 'digiqms', name: 'DigiQMS' },
];

const SELECTIONS = [
  {
    org: 'Harvard College Project for Asian and International Relations',
    title: 'Harvard Conference, HCONF ’27',
    detail: 'Selected as a delegate to HPAIR’s flagship conference at Harvard University.',
    stat: 'Delegate',
    img: null,
  },
  {
    org: 'Qimam Fellowship',
    title: 'Qimam Fellow, 2025',
    detail: 'One of 38 chosen nationally, with mentorship from 20+ CEOs and corporate immersions.',
    stat: '1 of 38',
    statSub: 'from 11,000+ applicants',
    img: '/assets/qimam/award group.jpg',
  },
  {
    org: 'National Youth Summit, Quetta',
    title: 'Punjab delegate, 2025',
    detail: 'Represented Punjab at the inter-provincial summit and pitched on stage.',
    stat: 'Delegate',
    img: '/assets/NYS_Quetta/award_pic.jpg',
  },
];

const Proof: React.FC = () => (
  <section id="proof" className={styles.section} aria-labelledby="proof-heading">
    <SectionBg variant="grid" side="left" />
    <div className="container">
      <SectionHeader
        id="proof-heading"
        index="03"
        label="Impact and recognition"
        title={['Measured in production.', <span className="em">Vetted by others.</span>]}
        intro="Numbers from systems that are running today, and the selections that vouch for the person building them."
      />

      <Reveal className={styles.results}>
        {RESULTS.map(r => (
          <a key={r.label} href={projectHref(r.project)} className={styles.result}>
            <CountUp value={r.value} className={styles.value} />
            <span className={styles.label}>{r.label}</span>
            <span className={styles.source}>
              {r.name} <span aria-hidden="true">&rarr;</span>
            </span>
          </a>
        ))}
      </Reveal>

      <div className={styles.selections}>
        {SELECTIONS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06} className={`marks ${styles.card}`}>
            {s.img && (
              <>
                <img className={styles.photo} src={s.img} alt="" loading="lazy" decoding="async" />
                <span className={styles.shade} aria-hidden="true" />
              </>
            )}
            <div className={styles.cardBody}>
              <p className={styles.org}>{s.org}</p>
              <div className={styles.stat}>
                <strong>{s.stat}</strong>
                {s.statSub && <span>{s.statSub}</span>}
              </div>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.detail}>{s.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Proof;
