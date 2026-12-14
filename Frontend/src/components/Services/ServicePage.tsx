import { MotionConfig } from 'framer-motion';
import { PROFILE, PROOF_POINTS } from '../../data/profile';
import { getProjectById, projectHref } from '../../data/projects';
import { SERVICES, getService, serviceHref, type ServicePage as Service } from '../../data/services';
import { useLenis } from '../../hooks/useLenis';
import { track } from '../../lib/track';
import Backdrop from '../fx/Backdrop';
import SectionBg from '../fx/SectionBg';
import Navigation from '../navigation';
import Footer from '../sections/Footer';
import SEO from '../seo/SEO';
import MobileCTA from '../ui/MobileCTA';
import styles from './ServicePage.module.css';

/**
 * A landing page for one search cluster ("ai agents for healthcare", ...).
 * Content renders fully in the static HTML (no hidden-until-animated text),
 * so search engines and AI crawlers read all of it.
 */
const SITE = 'https://hamzakamran.tech';

const STEPS = [
  { n: '01', title: 'Discovery sprint', time: '1–2 weeks', body: 'We map the work, pick the job with the clearest return and prototype it on your real data.' },
  { n: '02', title: 'Build', time: '4–6 weeks', body: 'The agent is built, connected to your tools and tested on real cases. You see it working every week.' },
  { n: '03', title: 'Run and improve', time: 'Monthly', body: 'It goes live in your cloud with monitoring. I keep it accurate, fast and affordable.' },
];

const WHY = [
  { title: 'A senior engineer, start to finish', body: 'You talk to the person who builds it. No account managers, no hand-offs.' },
  { title: 'Fixed scope, fixed price', body: 'Agreed in writing before work starts. No open-ended hourly billing.' },
  { title: 'A person stays in charge', body: 'Anything risky waits for human approval. Accuracy is measured before launch.' },
  { title: 'You own everything', body: 'Built in your cloud and your repositories, from day one.' },
];

const resolveSlug = (slug?: string): string | undefined => {
  if (slug) return slug;
  if (typeof window === 'undefined') return undefined;
  return window.location.pathname.replace(/^\/|\/$/g, '');
};

const schema = (s: Service) => {
  const url = `${SITE}${serviceHref(s.slug)}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: s.metaTitle.split(' | ')[0],
      serviceType: s.serviceType,
      description: s.metaDescription,
      url,
      provider: { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Hamza Kamran' },
      areaServed: ['United States', 'United Kingdom', 'European Union', 'Worldwide'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: s.label,
        itemListElement: s.useCases.map(u => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: u.title, description: u.body } })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Hamza Kamran', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: s.label, item: url },
      ],
    },
  ];
};

const Headline: React.FC<{ text: string; em: string }> = ({ text, em }) => {
  const i = text.indexOf(em);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="em">{em}</span>
      {text.slice(i + em.length)}
    </>
  );
};

const ServicePage: React.FC<{ slug?: string }> = ({ slug }) => {
  useLenis();
  const s = getService(resolveSlug(slug) ?? '');
  if (!s) {
    return (
      <>
        <SEO title="Page not found | Hamza Kamran" description="This page does not exist." canonical="/" />
        <Navigation variant="page" />
        <main className={styles.notFound}>
          <h1>That page doesn’t exist.</h1>
          <a href="/" className="btn btn-ghost">
            Go to the homepage
          </a>
        </main>
      </>
    );
  }

  const proof = s.proof.map(id => getProjectById(id)).filter(Boolean);
  const others = SERVICES.filter(o => o.slug !== s.slug);
  const book = (where: string) => () => track('book_call_click', { location: `service_${s.slug}_${where}` });

  return (
    <MotionConfig reducedMotion="user">
      <SEO title={s.metaTitle} description={s.metaDescription} canonical={serviceHref(s.slug)} ogType="website" ogImage="/og.png" structuredData={schema(s)} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Backdrop />
      <Navigation variant="page" />

      <main id="main" className={styles.page}>
        {/* ── Hero ── */}
        <section className={styles.hero}>
          <SectionBg variant="lanes" />
          <div className="container">
            <nav className={styles.crumbs} aria-label="Breadcrumb">
              <a href="/">Hamza Kamran</a>
              <span aria-hidden="true">/</span>
              <span>{s.label}</span>
            </nav>
            <p className="eyebrow">{s.eyebrow}</p>
            <h1 className={styles.h1}>
              <Headline text={s.h1} em={s.h1Em} />
            </h1>
            <p className={styles.lede}>{s.lede}</p>
            <div className={styles.ctas}>
              <a href={PROFILE.calendly} target="_blank" rel="noopener noreferrer" className="btn btn-primary" onClick={book('hero')}>
                Book a 30-min call <span className="arrow" aria-hidden="true">&#8599;</span>
              </a>
              <a href="#proof" className="btn btn-ghost">
                See systems I’ve shipped <span className="arrow arrow-right" aria-hidden="true">&rarr;</span>
              </a>
            </div>
            <dl className={styles.points}>
              {PROOF_POINTS.map(p => (
                <div key={p.label}>
                  <dt>{p.value}</dt>
                  <dd>{p.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Use cases ── */}
        <section className={styles.section} aria-labelledby="uses">
          <SectionBg variant="branch" side="right" />
          <div className="container">
            <h2 id="uses" className={styles.h2}>
              {s.useCasesTitle}
            </h2>
            <ul className={styles.uses}>
              {s.useCases.map((u, i) => (
                <li key={u.title} className={`glass marks ${styles.use}`}>
                  <span className={styles.useNum}>{String(i + 1).padStart(2, '0')}</span>
                  <h3>{u.title}</h3>
                  <p>{u.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Proof ── */}
        <section id="proof" className={styles.section} aria-labelledby="proof-h">
          <SectionBg variant="matrix" side="left" />
          <div className="container">
            <h2 id="proof-h" className={styles.h2}>
              Built before, <span className="em">running today</span>
            </h2>
            <div className={styles.proof}>
              {proof.map(p =>
                p ? (
                  <a key={p.id} href={projectHref(p.id)} className={`glass ${styles.project}`}>
                    <span className={styles.client}>{p.client}</span>
                    <h3>{p.title}</h3>
                    <p>{p.result}</p>
                    {p.stats && (
                      <dl>
                        {p.stats.slice(0, 2).map(st => (
                          <div key={st.label}>
                            <dt>{st.value}</dt>
                            <dd>{st.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <span className={styles.read}>
                      Read the case study <span aria-hidden="true">&rarr;</span>
                    </span>
                  </a>
                ) : null
              )}
            </div>
          </div>
        </section>

        {/* ── How it works + why ── */}
        <section className={styles.section} aria-labelledby="how">
          <SectionBg variant="trace" side="left" />
          <div className="container">
            <h2 id="how" className={styles.h2}>
              How we’d <span className="em">work together</span>
            </h2>
            <ol className={styles.steps}>
              {STEPS.map(st => (
                <li key={st.n}>
                  <span className={styles.stepNum}>{st.n}</span>
                  <div>
                    <h3>
                      {st.title} <span>{st.time}</span>
                    </h3>
                    <p>{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className={styles.why}>
              {WHY.map(w => (
                <li key={w.title}>
                  <span className={styles.tick} aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.5 6.2 5 8.6l4.5-5" />
                    </svg>
                  </span>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className={styles.section} aria-labelledby="faq-h">
          <div className={`container ${styles.faqWrap}`}>
            <h2 id="faq-h" className={styles.h2}>
              Questions, <span className="em">answered</span>
            </h2>
            <div className={`glass ${styles.faq}`}>
              {s.faqs.map(f => (
                <details key={f.q} className={styles.qa}>
                  <summary>
                    <h3>{f.q}</h3>
                    <span className={styles.icon} aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className={styles.section}>
          <SectionBg variant={['trace', 'grid']} side="center" />
          <div className="container">
            <div className={`glass ${styles.cta}`}>
              <h2 className={styles.h2}>
                Let’s find the first job <span className="em">for your agent.</span>
              </h2>
              <p>A 30-minute call with me, the engineer who would build it. You leave with a plan either way.</p>
              <a href={PROFILE.calendly} target="_blank" rel="noopener noreferrer" className="btn btn-primary" onClick={book('cta')}>
                Book a 30-min call <span className="arrow" aria-hidden="true">&#8599;</span>
              </a>
            </div>

            <nav className={styles.others} aria-label="Other services">
              <span>Also:</span>
              {others.map(o => (
                <a key={o.slug} href={serviceHref(o.slug)}>
                  {o.label}
                </a>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCTA />
    </MotionConfig>
  );
};

export default ServicePage;
