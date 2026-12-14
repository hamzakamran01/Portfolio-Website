import { PROFILE } from '../../data/profile';
import { track } from '../../lib/track';
import SectionBg from '../fx/SectionBg';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import styles from './WhyMe.module.css';

/**
 * "Why me", answered by comparison rather than adjectives: the usual
 * outsourcing experience next to how working with Hamza actually runs.
 */
const ROWS = [
  { topic: 'Who you talk to', usual: 'An account manager. Juniors write the code.', me: 'The engineer who builds it, on every call.' },
  { topic: 'Price', usual: 'Hourly and open-ended.', me: 'Fixed scope and fixed price, agreed before work starts.' },
  { topic: 'Progress', usual: 'A big reveal at the end.', me: 'Working software every week, deployed in your cloud.' },
  { topic: 'Quality', usual: 'Looks right in the demo.', me: 'Tested on your real data before new features are added.' },
  { topic: 'When the AI is wrong', usual: 'You hear about it from customers.', me: 'Checks, fallbacks and a person in the loop for anything risky.' },
  { topic: 'Ownership', usual: 'Their accounts, their code.', me: 'Your repositories and cloud from day one. You own everything.' },
  { topic: 'Time zones', usual: 'Replies tomorrow.', me: 'Overlaps US mornings and the full European day.' },
];

const WhyMe: React.FC = () => (
  <section id="why" className={styles.section} aria-labelledby="why-heading">
    <SectionBg variant="marks" side="center" />
    <div className="container">
      <SectionHeader
        id="why-heading"
        index="03"
        label="Why work with me"
        title={['Senior work, without', <>the <span className="em">agency overhead.</span></>]}
        intro="Most AI projects that fail, fail on the same few things. This is how each one is handled."
      />

      <Reveal className={styles.table} role="table" aria-label="Typical outsourcing compared with working with me">
        <div className={styles.head} role="row">
          <span role="columnheader" />
          <span role="columnheader">Typical outsourcing</span>
          <span role="columnheader" className={styles.meHead}>
            Working with me
          </span>
        </div>
        {ROWS.map(r => (
          <div key={r.topic} className={styles.row} role="row">
            <span role="rowheader" className={styles.topic}>
              {r.topic}
            </span>
            <span role="cell" className={styles.usual}>
              <span className={styles.x} aria-hidden="true" />
              {r.usual}
            </span>
            <span role="cell" className={styles.me}>
              <span className={styles.tick} aria-hidden="true">
                <svg viewBox="0 0 12 12">
                  <path d="M2.5 6.2 5 8.6l4.5-5" />
                </svg>
              </span>
              {r.me}
            </span>
          </div>
        ))}
      </Reveal>

      <Reveal className={styles.foot}>
        <p>Want to check any of this? Ask my past clients, or ask me on a call.</p>
        <a
          href={PROFILE.calendly}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          onClick={() => track('book_call_click', { location: 'why_me' })}
        >
          Book a 30-min call <span className="arrow" aria-hidden="true">&#8599;</span>
        </a>
      </Reveal>
    </div>
  </section>
);

export default WhyMe;
