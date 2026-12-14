import { FC, useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { getLenis } from '../hooks/useLenis';
import { PROFILE } from '../data/profile';
import { track } from '../lib/track';
import styles from './Navbar.module.css';

/**
 * Site navigation: wordmark, five section links with scroll-spy, and the one
 * primary action (book a call). Accessible drawer on mobile: inert when
 * closed, focus trap, Escape, scroll lock and focus restore.
 */

const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
] as const;

const SPY_IDS = [...NAV_LINKS.map(l => l.id), 'contact'];

interface NavigationProps {
  /** On case-study pages, links point back to the homepage sections. */
  variant?: 'home' | 'page';
}

const Navigation: FC<NavigationProps> = ({ variant = 'home' }) => {
  const isHome = variant === 'home';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  /* ── Scrolled state ─────────────────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Scroll spy (home only) ─────────────────────────────────────────── */
  useEffect(() => {
    if (!isHome) return;
    const sections = SPY_IDS.map(id => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  /* ── Navigate ───────────────────────────────────────────────────────── */
  const scrollToId = useCallback((id: string) => {
    if (id === 'top') {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { force: true });
      else window.scrollTo({ top: 0 });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = getLenis();
    const offset = -(parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.5);
    if (lenis) {
      lenis.start();
      lenis.scrollTo(el, { offset, force: true });
    } else {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  /* Drawer links park their target and scroll after the drawer's cleanup has
     restored body scrolling and restarted Lenis (effects run in order). */
  const pendingTarget = useRef<string | null>(null);

  const goTo = useCallback(
    (id: string) => {
      if (menuOpen) {
        pendingTarget.current = id;
        setMenuOpen(false);
        return;
      }
      scrollToId(id);
    },
    [menuOpen, scrollToId]
  );

  /* ── Drawer: scroll lock, Escape, focus trap, focus restore ─────────── */
  useEffect(() => {
    if (!menuOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    getLenis()?.stop();

    const drawer = drawerRef.current;
    drawer?.querySelector<HTMLElement>('a, button')?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !drawer) return;
      const focusables = drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      getLenis()?.start();
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) return;
    const id = pendingTarget.current;
    if (!id) return;
    pendingTarget.current = null;
    scrollToId(id);
  }, [menuOpen, scrollToId]);

  const renderLink = (id: string, label: string, className: string, index?: number) => (
    <a
      href={isHome ? `#${id}` : `/#${id}`}
      className={`${className} ${activeId === id ? styles.active : ''}`}
      aria-current={activeId === id ? 'true' : undefined}
      onClick={e => {
        if (!isHome) {
          if (menuOpen) setMenuOpen(false);
          return;
        }
        e.preventDefault();
        goTo(id);
      }}
    >
      {index !== undefined && (
        <span className={styles.linkIndex} aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      )}
      {className === styles.navLink && activeId === id && (
        <motion.span
          layoutId="nav-active"
          className={styles.indicator}
          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
          aria-hidden="true"
        />
      )}
      <span className={styles.linkText}>{label}</span>
    </a>
  );

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} aria-label="Main">
      <div className={styles.container}>
        <motion.span className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />
        <a
          href={isHome ? '#top' : '/'}
          className={styles.logo}
          aria-label="Hamza Kamran, home"
          onClick={e => {
            if (!isHome) return;
            e.preventDefault();
            goTo('top');
          }}
        >
          <span className={styles.logoMark} aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <path d="M8 23V9M8 16h9M17 9v14" />
              <path d="M17 16l6.2-5.4" />
              <circle cx="24" cy="9" r="2.6" />
            </svg>
          </span>
          <span className={styles.logoName}>Hamza Kamran</span>
        </a>

        <ul className={styles.navLinks}>
          {NAV_LINKS.map(link => (
            <li key={link.id}>{renderLink(link.id, link.label, styles.navLink)}</li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a
            href={PROFILE.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-primary ${styles.navCta}`}
            onClick={() => track('book_call_click', { location: 'nav' })}
          >
            Book a call <span className="arrow" aria-hidden="true">&#8599;</span>
          </a>

          <button
            type="button"
            className={styles.menuToggle}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(open => !open)}
          >
            <span className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && <div className={styles.backdrop} onClick={() => setMenuOpen(false)} aria-hidden="true" />}

      <div
        id="mobile-menu"
        ref={drawerRef}
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}
        inert={!menuOpen}
      >
        <ul className={styles.drawerLinks}>
          {NAV_LINKS.map((link, i) => (
            <li key={link.id}>{renderLink(link.id, link.label, styles.drawerLink, i)}</li>
          ))}
        </ul>
        <a
          href={PROFILE.calendly}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-primary ${styles.drawerCta}`}
          onClick={() => track('book_call_click', { location: 'menu' })}
        >
          Book a 30-min call <span className="arrow" aria-hidden="true">&#8599;</span>
        </a>
        <p className={styles.drawerNote}>{PROFILE.replyTime}</p>
      </div>
    </nav>
  );
};

export default Navigation;
