import SectionBg from '../fx/SectionBg';
import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { PROFILE } from '../../data/profile';
import { track } from '../../lib/track';
import styles from './HowIWork.module.css';

/**
 * How I work.
 *
 * What the client can expect, week by week, in plain language.
 *
 * It also replaces Philosophy, which was written in agency "we/our" voice on a
 * personal portfolio and consisted of three unfalsifiable claims — "Clean
 * Architecture", "Performance First", "Modern Stack". The principles below are
 * positions, not metrics: a technical founder can disagree with them, which is
 * exactly what makes them worth stating.
 *
 * Interaction: the phases are a real tablist — click, or arrow/Home/End keys
 * with a roving tabindex. The rail fills to the selected phase.
 */

interface Phase {
  id: string;
  week: string;
  title: string;
  body: string;
  output: string;
  deliverables: string[];
}

const PHASES: Phase[] = [
  {
    id: 'scope',
    week: 'Week 1',
    title: 'Understand the work',
    body: 'I sit with the people who do the job today and map exactly how it runs. We agree the one result that matters, what the agent may and may not do, and the fixed price.',
    output: 'Clear plan, fixed price',
    deliverables: ['Workflow map', 'Success measures', 'Scope and limits', 'Fixed quote'],
  },
  {
    id: 'build',
    week: 'Weeks 2–4',
    title: 'Build and test on your data',
    body: 'The agent is built against your real documents, emails and tools, and measured on real cases before anyone relies on it. You see it working every week.',
    output: 'A working agent, measured',
    deliverables: ['Weekly demos', 'Accuracy tests', 'Tool connections', 'Approval steps'],
  },
  {
    id: 'ship',
    week: 'Weeks 5–6',
    title: 'Launch and hand over',
    body: 'It goes live in your cloud with monitoring and a simple dashboard. Your team is trained, everything is documented, and you own all of it.',
    output: 'Live agent, owned by you',
    deliverables: ['Go-live', 'Dashboard', 'Team training', 'Full handover'],
  },
];

const PRINCIPLES = [
  {
    n: '01',
    title: 'Tested before trusted',
    body: 'Accuracy is measured on your real cases before the agent touches a customer, and after every change.',
  },
  {
    n: '02',
    title: 'A person stays in charge',
    body: 'Anything risky, costly or unclear waits for a human to approve it. You decide where that line sits.',
  },
  {
    n: '03',
    title: 'Simple, proven tools',
    body: 'Fewer moving parts means lower bills, fewer outages and a system your team can actually maintain.',
  },
  {
    n: '04',
    title: 'Running costs known upfront',
    body: 'You know what each task will cost to run before we build it, not when the first invoice arrives.',
  },
];

const HowIWork: React.FC = () => {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = useCallback((index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  }, []);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const last = PHASES.length - 1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        focusTab(active === last ? 0 : active + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        focusTab(active === 0 ? last : active - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        focusTab(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        focusTab(last);
      }
    },
    [active, focusTab]
  );

  const phase = PHASES[active];
  const progress = (active / (PHASES.length - 1)) * 100;

  return (
    <section id="process" className={styles.section} aria-labelledby="process-heading">
      <SectionBg variant="trace" side="left" />
      <div className="container">
        <SectionHeader
          id="process-heading"
          index="06"
          label="Process"
          title={
            <>
              Scope to deployed, <span className="em">in four weeks.</span>
            </>
          }
          intro="Fixed scope, working software every week, and your team owning the result at the end. Select a phase to see what you get."
        />

        {/* ── Stepper ───────────────────────────────────────────────── */}
        <div className={styles.stepper}>
          {/* Progress is passed as a custom property rather than an inline
              width, so the same value drives a horizontal rail on desktop and
              a vertical one on mobile. */}
          <div
            className={styles.rail}
            aria-hidden="true"
            style={{ '--progress': `${progress}%` } as React.CSSProperties}
          >
            <span className={styles.railFill} />
          </div>

          <div
            className={styles.tabs}
            role="tablist"
            aria-label="Engagement phases"
            onKeyDown={onKeyDown}
          >
            {PHASES.map((p, i) => {
              const isActive = i === active;
              const isDone = i < active;
              return (
                <button
                  key={p.id}
                  ref={el => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`phase-tab-${p.id}`}
                  aria-selected={isActive}
                  aria-controls={`phase-panel-${p.id}`}
                  tabIndex={isActive ? 0 : -1}
                  className={`${styles.tab} ${isActive ? styles.tabActive : ''} ${
                    isDone ? styles.tabDone : ''
                  }`}
                  onClick={() => setActive(i)}
                >
                  <span className={styles.node}>
                    <span className={styles.nodeNum}>{String(i + 1).padStart(2, '0')}</span>
                    {isActive && (
                      <motion.span
                        layoutId="phase-node-ring"
                        className={styles.nodeRing}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </span>
                  <span className={styles.tabText}>
                    <span className={styles.tabWeek}>{p.week}</span>
                    <span className={styles.tabTitle}>{p.title}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Active panel ──────────────────────────────────────────── */}
        <div className={styles.panelWrap}>
          <AnimatePresence mode="wait">
            <motion.div
              key={phase.id}
              id={`phase-panel-${phase.id}`}
              role="tabpanel"
              aria-labelledby={`phase-tab-${phase.id}`}
              className={`glass ${styles.panel}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.panelMain}>
                <span className={styles.panelWeek}>{phase.week}</span>
                <h3 className={styles.panelTitle}>{phase.title}</h3>
                <p className={styles.panelBody}>{phase.body}</p>

                <p className={styles.output}>
                  <span className={styles.outputLabel}>Output</span>
                  <span className={styles.outputValue}>{phase.output}</span>
                </p>
              </div>

              <ul className={styles.deliverables}>
                {phase.deliverables.map((d, i) => (
                  <motion.li
                    key={d}
                    className={styles.deliverable}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.3 }}
                  >
                    <span className={styles.check} aria-hidden="true" />
                    {d}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Principles ────────────────────────────────────────────── */}
        <div className={styles.principles}>
          <h3 className={styles.principlesHeading}>
            <span className="mono">Principles</span>
            How I make the calls
          </h3>

          <motion.ul
            className={styles.principleList}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          >
            {PRINCIPLES.map(p => (
              <motion.li
                key={p.n}
                className={styles.principle}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className={styles.principleNum} aria-hidden="true">
                  {p.n}
                </span>
                <h4 className={styles.principleTitle}>{p.title}</h4>
                <p className={styles.principleBody}>{p.body}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <div className={styles.ctaRow}>
          <a
            href={PROFILE.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={() => track('book_call_click', { location: 'process' })}
          >
            Plan your first agent <span className="arrow" aria-hidden="true">&#8599;</span>
          </a>
          <span className={styles.ctaNote}>A 30-minute call. You leave with a scoped plan either way.</span>
        </div>
      </div>
    </section>
  );
};

export default HowIWork;
