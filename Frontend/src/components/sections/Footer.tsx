import { PROFILE } from '../../data/profile';
import { useLocalTime } from '../../hooks/useLocalTime';
import { track } from '../../lib/track';
import styles from './Footer.module.css';

const LINKS = [
  { href: '/#work', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/#process', label: 'Process' },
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
              Production AI systems for <span className="em">US &amp; EU</span> startups.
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

        <p className={styles.wordmark} aria-hidden="true">
          Hamza Kamran
        </p>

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
