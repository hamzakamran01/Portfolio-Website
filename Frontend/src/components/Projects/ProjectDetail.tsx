import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { getAllProjects, getProjectById, projectHref } from '../../data/projects';
import { TESTIMONIALS } from '../../data/testimonials';
import { PROFILE } from '../../data/profile';
import { track } from '../../lib/track';
import SEO from '../seo/SEO';
import Navigation from '../navigation';
import Footer from '../sections/Footer';
import Reveal from '../ui/Reveal';
import ProjectCover from './ProjectCover';
import Backdrop from '../fx/Backdrop';
import { useLenis } from '../../hooks/useLenis';
import styles from './ProjectDetail.module.css';

/**
 * Case study.
 *
 * Previously: no site nav, a stock photo, and a page that ended on a bullet
 * list with no next step. Now: shared nav, a TL;DR a founder can read in ten
 * seconds, the narrative (context → approach → outcome), and a closing CTA.
 *
 * URL: /work/<slug> (Vercel rewrites to this entry). The legacy
 * /project-detail.html?id=<id> form still resolves.
 */
const resolveId = (slug?: string): string | null => {
  if (slug) return slug;
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/work\/([^/]+)\/?$/);
  if (match) return decodeURIComponent(match[1]);
  return new URLSearchParams(window.location.search).get('id');
};

const ProjectDetail: React.FC<{ slug?: string }> = ({ slug }) => {
  useLenis();
  const id = resolveId(slug);
  const project = id ? getProjectById(id) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <>
        <SEO title="Case study not found | Hamza Kamran" description="This case study does not exist." canonical="/" />
        <Navigation variant="page" />
        <main className={styles.notFound}>
          <p className="mono">404</p>
          <h1>That case study doesn’t exist.</h1>
          <a href="/#work" className="btn btn-ghost">
            See all work <span className="arrow arrow-right" aria-hidden="true">&rarr;</span>
          </a>
        </main>
      </>
    );
  }

  const all = getAllProjects();
  const idx = all.findIndex(p => p.id === project.id);
  const next = all[(idx + 1) % all.length];
  const heroImg = project.images.hero.url || project.images.thumbnail.url;
  const shots = project.images.screenshots.filter(s => s.url && s.url !== heroImg);
  const quote = TESTIMONIALS.find(t => t.verified && t.projectHref === projectHref(project.id));
  const canonical = projectHref(project.id);

  const liveLabel = project.links.live?.includes('youtu') ? 'Watch demo' : 'Visit live product';

  return (
    <MotionConfig reducedMotion="user">
      <SEO
        title={`${project.title}: ${project.subtitle} | Case study by Hamza Kamran`}
        description={project.result ?? project.description}
        canonical={canonical}
        ogImage={heroImg || undefined}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          headline: project.subtitle,
          description: project.result ?? project.description,
          url: `https://hamzakamran.tech${canonical}`,
          keywords: project.techStack.join(', '),
          author: { '@type': 'Person', '@id': 'https://hamzakamran.tech/#person' },
          ...(heroImg ? { image: heroImg.startsWith('http') ? heroImg : 'https://hamzakamran.tech' + encodeURI(heroImg) } : {}),
          dateCreated: project.createdAt,
        }}
      />

      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Backdrop />
      <Navigation variant="page" />

      <main id="main" className={styles.page}>
        {/* ── Header ───────────────────────────────────────────────── */}
        <header className={`container ${styles.header}`}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <a href="/#work">Work</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{project.title}</span>
          </nav>

          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.subtitle}>{project.subtitle}</p>

          {project.result && <p className={styles.result}>{project.result}</p>}
          {project.brief && <p className={styles.brief}>{project.brief}</p>}

          <dl className={styles.tldr}>
            {project.client && (
              <div>
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
            )}
            {project.role && (
              <div>
                <dt>My role</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            <div>
              <dt>Domain</dt>
              <dd>{project.category.join(' · ')}</dd>
            </div>
            <div>
              <dt>Links</dt>
              <dd className={styles.links}>
                {project.links.live ? (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track('live_demo_click', { project: project.id })}
                  >
                    {liveLabel} <span aria-hidden="true">&#8599;</span>
                  </a>
                ) : (
                  <span className={styles.muted}>Demo available on request</span>
                )}
                {project.links.github && (
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                    Source <span aria-hidden="true">&#8599;</span>
                  </a>
                )}
              </dd>
            </div>
          </dl>
        </header>

        {/* ── Hero media ───────────────────────────────────────────── */}
        <Reveal className={`container ${styles.heroMedia}`}>
          <div className={styles.frame}>
            {heroImg ? (
              <img src={heroImg} alt={project.images.hero.alt} />
            ) : (
              <ProjectCover project={project} />
            )}
          </div>
        </Reveal>

        {/* ── Results ──────────────────────────────────────────────── */}
        {project.stats && project.stats.length > 0 && (
          <div className="container">
            <dl className={styles.stats}>
              {project.stats.map(s => (
                <div key={s.label}>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* ── Narrative ────────────────────────────────────────────── */}
        <div className={`container ${styles.body}`}>
          {project.challenge && (
            <Reveal as="article" className={styles.block}>
              <h2>
                <span className="mono">01</span> Context
              </h2>
              <div>
                <p>{project.challenge}</p>
              </div>
            </Reveal>
          )}

          {project.solution && (
            <Reveal as="article" className={styles.block}>
              <h2>
                <span className="mono">02</span> Approach
              </h2>
              <div>
                <p>{project.solution}</p>
                {project.overview && <p>{project.overview}</p>}
              </div>
            </Reveal>
          )}

          {project.features && project.features.length > 0 && (
            <Reveal as="article" className={styles.block}>
              <h2>
                <span className="mono">03</span> What I built
              </h2>
              <ul className={styles.features}>
                {project.features.map(f => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Reveal>
          )}

          {project.impact && (
            <Reveal as="article" className={styles.block}>
              <h2>
                <span className="mono">04</span> Outcome
              </h2>
              <div>
                <p className={styles.impact}>{project.impact}</p>
              </div>
            </Reveal>
          )}

          <Reveal as="article" className={styles.block}>
            <h2>
              <span className="mono">05</span> Stack
            </h2>
            <ul className={styles.stack}>
              {project.techStack.map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ── Client quote ─────────────────────────────────────────── */}
        {quote && (
          <Reveal className="container">
            <figure className={styles.quote}>
              <blockquote>“{quote.quote}”</blockquote>
              <figcaption>
                <strong>{quote.author}</strong>
                {quote.location ? ` · ${quote.location}` : ''}
                {quote.source ? ` · via ${quote.source}` : ''}
              </figcaption>
            </figure>
          </Reveal>
        )}

        {/* ── Gallery ──────────────────────────────────────────────── */}
        {shots.length > 0 && (
          <section className={`container ${styles.gallery}`} aria-label="Screens">
            <p className="mono">Screens</p>
            <div className={styles.galleryGrid}>
              {shots.map(s => (
                <Reveal as="article" key={s.url} className={styles.shot}>
                  <img src={s.url} alt={s.alt} loading="lazy" decoding="async" />
                  {s.caption && <p>{s.caption}</p>}
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* ── Closing CTA + next ───────────────────────────────────── */}
        <section className={`container ${styles.cta}`} aria-labelledby="cta-heading">
          <div className={styles.ctaCard}>
            <div>
              <p className={styles.ctaLabel}>
                <span className="status-dot" aria-hidden="true" />
                {PROFILE.availability}
              </p>
              <h2 id="cta-heading">
                Building something <span className="em">like this?</span>
              </h2>
              <p>30 minutes on what you’re building. You leave with a plan either way.</p>
            </div>
            <a
              href={PROFILE.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onClick={() => track('book_call_click', { location: `case_${project.id}` })}
            >
              Book a 30-min call <span className="arrow" aria-hidden="true">&#8599;</span>
            </a>
          </div>

          <a
            href={projectHref(next.id)}
            className={styles.next}
            onClick={() => track('case_study_open', { project: next.id, from: 'next' })}
          >
            <span className="mono">Next case study</span>
            <span className={styles.nextTitle}>
              {next.title} <span aria-hidden="true">&rarr;</span>
            </span>
            <span className={styles.nextResult}>{next.result}</span>
          </a>
        </section>
      </main>

      <Footer />
      <Analytics />
    </MotionConfig>
  );
};

export default ProjectDetail;
