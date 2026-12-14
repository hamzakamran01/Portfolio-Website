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
    org: 'Harvard Project for Asian and International Relations',
    stat: 'Harvard',
    statSub: 'HCONF ’27',
    title: 'Selected for the Harvard Conference',
    detail: 'Chosen to join HPAIR’s flagship gathering of global leaders and founders at Harvard University.',
    short: 'Flagship global leadership conference at Harvard.',
    img: null,
  },
  {
    org: 'Qimam Fellowship 2025',
    stat: 'Top 0.35%',
    statSub: '38 chosen nationwide',
    title: 'Qimam Fellow',
    detail: 'Selected from 11,000+ applicants for mentorship with 20+ CEOs and corporate immersions.',
    short: '38 selected from 11,000+ applicants.',
    img: '/assets/qimam/award group.jpg',
  },
  {
    org: 'National Youth Summit, Quetta 2025',
    stat: 'NYS ’25',
    statSub: 'government-selected delegate',
    title: 'Selected by the Government of Punjab',
    detail: 'Chosen for the province’s official delegation to the National Youth Summit, and pitched on the main stage.',
    short: 'Official provincial delegate; pitched on the main stage.',
    img: '/assets/NYS_Quetta/award_pic.jpg',
  },
];

const Proof: React.FC = () => (
  <section id="proof" className={styles.section} aria-labelledby="proof-heading">
    <SectionBg variant={['grid', 'matrix']} side="right" />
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
              <p className={styles.detail}>
                <span className="hide-sm">{s.detail}</span>
                <span className="show-sm">{s.short}</span>
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Proof;
