import SectionBg from '../fx/SectionBg';
import { useState } from 'react';
import { PROFILE } from '../../data/profile';
import { track } from '../../lib/track';
import Reveal from '../ui/Reveal';
import styles from './Contact.module.css';

/**
 * Closing CTA. "Book a call" now actually books a call (Calendly), with a
 * short written alternative for people who prefer to write first. Budget
 * options start where a production AI engagement starts, instead of
 * anchoring at "Under $1k".
 */
interface FormData {
  name: string;
  email: string;
  company: string;
  budget: string;
  source: string;
  message: string;
}

const EMPTY: FormData = { name: '', email: '', company: '', budget: '', source: '', message: '' };

const BUDGETS = ['$5k – $10k', '$10k – $25k', '$25k+', 'Not sure yet'];
const SOURCES = ['LinkedIn', 'Google', 'AI assistant', 'Upwork', 'Referral', 'Other'];

const STEPS = [
  { title: 'Call', body: '30 minutes on what you’re building and what’s in the way.' },
  { title: 'Plan', body: 'After the call: a written scope, architecture sketch and fixed price.' },
  { title: 'Build', body: 'Work starts on an agreed date. Working software from week one.' },
];

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormData>(EMPTY);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  // Honeypot: real people never see or fill this.
  const [trap, setTrap] = useState('');

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (trap) return;
    track('contact_submit');
    setStatus('sending');
    setError('');

    const apiUrl = import.meta.env.VITE_API_URL;
    if (!apiUrl) {
      setStatus('error');
      setError(`The form is unavailable right now. Email ${PROFILE.email} or book a call instead.`);
      return;
    }

    // Backend contract is name / email / subject / message.
    const payload = {
      name: form.name,
      email: form.email,
      subject: `New enquiry${form.company ? ` — ${form.company}` : ''}${form.budget ? ` (${form.budget})` : ''}`,
      message: [
        ...[
          form.company && `Company: ${form.company}`,
          form.budget && `Budget: ${form.budget}`,
          form.source && `Found via: ${form.source}`,
        ].filter(Boolean),
        '',
        form.message,
      ].join('\n'),
    };

    try {
      const res = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Failed to send');
      setStatus('sent');
      setForm(EMPTY);
      track('contact_success', form.budget ? { budget: form.budget } : undefined);
    } catch {
      setStatus('error');
      setError(`Something went wrong sending that. Email ${PROFILE.email} and I’ll pick it up from there.`);
    }
  };

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <SectionBg variant={['contours', 'grid']} side="center" />
      <div className="container">
        <div className={styles.grid}>
          <Reveal className={styles.left}>
            <p className={styles.label}>
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.availability}
            </p>
            <h2 id="contact-heading" className={styles.title}>
              Have an AI feature stuck at the <span className="em">demo stage?</span>
            </h2>
            <p className={styles.intro}>
              Tell me what you’re building and what’s in the way. If it’s a fit, you’ll leave the call with
              a plan. If it isn’t, I’ll tell you that too.
            </p>

            <a
              href={PROFILE.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-primary ${styles.bigCta}`}
              onClick={() => track('book_call_click', { location: 'contact' })}
            >
              Book a 30-min call <span className="arrow" aria-hidden="true">&#8599;</span>
            </a>

            <ol className={styles.steps}>
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <strong>{s.title}.</strong> {s.body}
                  </span>
                </li>
              ))}
            </ol>

            <p className={styles.direct}>
              Prefer email?{' '}
              <a href={`mailto:${PROFILE.email}`} onClick={() => track('email_click', { location: 'contact' })}>
                {PROFILE.email}
              </a>
            </p>
          </Reveal>

          <Reveal className={`glass ${styles.formCard}`} delay={0.08}>
            <div className={styles.formHead}>
              <span className="mono">Or write it down</span>
              <span className="mono">{PROFILE.replyTime}</span>
            </div>

            {status === 'sent' ? (
              <div className={styles.sent} role="status">
                <span className={styles.sentIcon} aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.5 6.2 5 8.6l4.5-5" />
                  </svg>
                </span>
                <h3>Thanks, that came through.</h3>
                <p>I’ll reply within one business day. If it’s urgent, grab a slot on the calendar.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
                <div className={styles.row}>
                  <label className={styles.field}>
                    <span>Name</span>
                    <input name="name" autoComplete="name" value={form.name} onChange={onChange} required />
                  </label>
                  <label className={styles.field}>
                    <span>Work email</span>
                    <input type="email" name="email" autoComplete="email" value={form.email} onChange={onChange} required />
                  </label>
                </div>

                <label className={styles.field}>
                  <span>
                    Company <em>optional</em>
                  </span>
                  <input name="company" autoComplete="organization" value={form.company} onChange={onChange} />
                </label>

                <label className={styles.field}>
                  <span>What are you building, and what’s in the way?</span>
                  <textarea name="message" rows={4} value={form.message} onChange={onChange} required />
                </label>

                <div className={styles.row}>
                  <label className={styles.field}>
                    <span>
                      Budget <em>optional</em>
                    </span>
                    <select name="budget" value={form.budget} onChange={onChange}>
                      <option value="">Select a range</option>
                      {BUDGETS.map(b => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </label>
                  <label className={styles.field}>
                    <span>
                      How did you find me? <em>optional</em>
                    </span>
                    <select name="source" value={form.source} onChange={onChange}>
                      <option value="">Select one</option>
                      {SOURCES.map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className={styles.trap} aria-hidden="true">
                  Leave empty
                  <input tabIndex={-1} autoComplete="off" value={trap} onChange={e => setTrap(e.target.value)} />
                </label>

                <div aria-live="polite" role="status">
                  {status === 'error' && <p className={styles.error}>{error}</p>}
                </div>

                <button type="submit" className={`btn btn-ghost ${styles.submit}`} disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                  <span className="arrow arrow-right" aria-hidden="true">
                    &rarr;
                  </span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
