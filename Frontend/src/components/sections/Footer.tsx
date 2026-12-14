import { PROFILE } from '../../data/profile';
import { SERVICES, serviceHref } from '../../data/services';
import { useLocalTime } from '../../hooks/useLocalTime';
import { track } from '../../lib/track';
import styles from './Footer.module.css';

const LINKS = [
  { href: '/#agents', label: 'Agents' },
  { href: '/#work', label: 'Work' },
  { href: '/#why', label: 'Why me' },
  { href: '/#services', label: 'Services' },
  { href: '/#about', label: 'About' },
  { href: '/#faq', label: 'FAQ' },
];

const Footer: React.FC = () => {
  const time = useLocalTime(PROFILE.timezone);
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={styles.tagline}>
              AI agents and software your business can <span className="em">rely on.</span>
            </p>
            <a
              href={PROFILE.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onClick={() => track('book_call_click', { location: 'footer' })}
            >
              Book a 30-min call <span className="arrow" aria-hidden="true">&#8599;</span>
            </a>
          </div>

          <nav className={styles.cols} aria-label="Footer">
            <div>
              <p className="mono">Site</p>
              <ul>
                {LINKS.map(l => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono">Services</p>
              <ul>
                {SERVICES.map(s => (
                  <li key={s.slug}>
                    <a href={serviceHref(s.slug)}>{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono">Elsewhere</p>
              <ul>
                <li><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href={PROFILE.studioUrl} target="_blank" rel="noopener noreferrer">Zaaric</a></li>
                <li>
                  <a href={`mailto:${PROFILE.email}`} onClick={() => track('email_click', { location: 'footer' })}>
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <svg className={styles.wordmark} viewBox="0 0 1200 170" aria-hidden="true">
          <defs>
            <linearGradient id="wm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8ea8ff" stopOpacity="0.22" />
              <stop offset="1" stopColor="#8ea8ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text x="600" y="140" textAnchor="middle" textLength="1190" lengthAdjust="spacingAndGlyphs">
            Hamza Kamran
          </text>
        </svg>

        <div className={styles.bottom}>
          <span>&copy; {new Date().getFullYear()} Hamza Kamran</span>
          <span>
            Lahore · {time} PKT · {PROFILE.hours}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
