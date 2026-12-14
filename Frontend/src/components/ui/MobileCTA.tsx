import { useEffect, useState } from 'react';
import { PROFILE } from '../../data/profile';
import { track } from '../../lib/track';
import styles from './MobileCTA.module.css';

/**
 * Sticky bottom action on phones, shown once the hero is scrolled past and
 * hidden again at the contact section (where the real CTA already is).
 */
const MobileCTA: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact');
      const pastHero = window.scrollY > window.innerHeight * 0.9;
      const atContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setVisible(pastHero && !atContact);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`${styles.bar} ${visible ? styles.visible : ''}`} inert={!visible}>
      <span className={styles.note}>
        <span className="status-dot" aria-hidden="true" />
        {PROFILE.replyTime}
      </span>
      <a
        href={PROFILE.calendly}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary"
        onClick={() => track('book_call_click', { location: 'mobile_bar' })}
      >
        Book a call <span className="arrow" aria-hidden="true">&#8599;</span>
      </a>
    </div>
  );
};

export default MobileCTA;
