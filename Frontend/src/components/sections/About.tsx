import SectionBg from '../fx/SectionBg';
import { PROFILE, STACK_LINE } from '../../data/profile';
import { useLocalTime } from '../../hooks/useLocalTime';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import styles from './About.module.css';

/**
 * About — replaces four sections (About, Skills, Zaaric, Recognition) that
 * together took ~5,200px. One portrait, one story, the facts a founder
 * actually checks, and the stack as a single honest line instead of
 * self-rated "Expert" badges.
 */
const FACTS = [
  { label: 'Based in', value: `${PROFILE.location} · ${PROFILE.hours}` },
  { label: 'Studio', value: 'Zaaric', href: PROFILE.studioUrl },
  { label: 'Education', value: 'FCIT, University of the Punjab' },
  { label: 'Recognition', value: 'Harvard HCONF ’27 delegate · Qimam Fellow 2025', href: '#proof' },
];

const About: React.FC = () => {
  const time = useLocalTime(PROFILE.timezone);

  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <SectionBg variant="trace" side="right" />
      <div className="container">
        <SectionHeader
          id="about-heading"
          index="08"
          label="About"
          title={
            <>
              The engineer on the call is the one who <span className="em">builds it.</span>
            </>
          }
        />

        <div className={styles.grid}>
          <Reveal className={styles.portraitWrap}>
            <img
              className={styles.portrait}
              src="/assets/ceo_image.jpeg"
              alt="Hamza Kamran, AI engineer and AI agent developer"
              width={574}
              height={976}
              loading="lazy"
              decoding="async"
            />
            <div className={styles.clock}>
              <span className="status-dot" aria-hidden="true" />
              <span>
                Lahore · <time>{time}</time> PKT
              </span>
            </div>
          </Reveal>

          <Reveal className={styles.story} delay={0.08}>
            <p className={styles.lead}>
              <span className="hide-sm">
                I’m Muhammad Hamza Kamran (Hamza to most people), an AI engineer. I build AI agents and products end to end: assistants that read medical
                records, multi-agent systems that draft legal documents, and the dependable infrastructure that
                keeps them running.
              </span>
              <span className="show-sm">
                I’m Hamza Kamran. I build AI agents and products end to end, and I stay accountable for the result.
              </span>
            </p>
            <p className="hide-sm">
              I founded <a href={PROFILE.studioUrl} target="_blank" rel="noopener noreferrer">Zaaric</a>,
              my studio, so that when a project needs more hands I can bring them in. I stay the engineer
              accountable for the architecture and the result. You won’t be handed off to someone you have
              never met.
            </p>
            <p className="hide-sm">
              Outside the code, I have debated at national level. In practice that means I’m comfortable
              explaining technical trade-offs to the people who have to make the call.
            </p>

            <dl className={styles.facts}>
              {FACTS.map(f => (
                <div key={f.label} className={styles.fact}>
                  <dt>{f.label}</dt>
                  <dd>
                    {f.href ? (
                      <a href={f.href} {...(f.href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                        {f.value} <span aria-hidden="true">{f.href.startsWith('#') ? '\u2193' : '\u2197'}</span>
                      </a>
                    ) : (
                      f.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className={styles.stack}>
              <span className="mono">Stack I ship with</span>
              <p>{STACK_LINE.join('  ·  ')}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
