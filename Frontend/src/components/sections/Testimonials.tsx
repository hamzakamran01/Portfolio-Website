import { useState } from 'react';
import SectionBg from '../fx/SectionBg';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import { TESTIMONIALS } from '../../data/testimonials';
import styles from './Testimonials.module.css';

/**
 * Client words, verbatim, with where they came from. The quote is the
 * heaviest thing on the card; provenance is a quiet mono line, so a visitor
 * can place each quote rather than take it on faith.
 */
const initials = (name: string): string =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('');

const Testimonials: React.FC = () => {
  const items = TESTIMONIALS.filter(t => t.verified);
  const [open, setOpen] = useState<string[]>([]);
  if (items.length === 0) return null;

  return (
    <section id="testimonials" className={styles.section} aria-labelledby="testimonials-heading">
      <SectionBg variant="matrix" side="left" />
      <div className="container">
        <SectionHeader
          id="testimonials-heading"
          index="07"
          label="Clients"
          title={
            <>
              In their <span className="em">own</span> words.
            </>
          }
          intro="Verbatim reviews left on Upwork by clients I have shipped for."
        />

        <div className={styles.grid}>
          {items.map((t, i) => (
            <Reveal as="article" key={t.id} delay={i * 0.08} className={`glass ${styles.card}`}>
              <span className={styles.mark} aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className={`${styles.quote} ${open.includes(t.id) ? styles.quoteOpen : ''}`}>{t.quote}</blockquote>
              {t.quote.length > 180 && !open.includes(t.id) && (
                <button className={styles.more} onClick={() => setOpen(o => [...o, t.id])}>
                  Read full review
                </button>
              )}

              <footer className={styles.footer}>
                {t.avatar ? (
                  <img className={styles.avatar} src={t.avatar} alt="" width={44} height={44} loading="lazy" />
                ) : (
                  <span className={styles.avatar} aria-hidden="true">
                    {initials(t.author)}
                  </span>
                )}
                <span className={styles.who}>
                  <span className={styles.author}>{t.author}</span>
                  <span className={styles.meta}>
                    {t.projectHref ? <a href={t.projectHref}>{t.project}</a> : t.project}
                    {t.location ? ` · ${t.location}` : ''}
                  </span>
                </span>
                {t.source && <span className={styles.source}>via {t.source}</span>}
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
