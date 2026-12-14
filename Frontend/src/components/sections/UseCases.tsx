import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projectHref } from '../../data/projects';
import SectionBg from '../fx/SectionBg';
import SectionHeader from '../ui/SectionHeader';
import styles from './UseCases.module.css';

/**
 * "Why agents": not an essay. Pick the part of your business that hurts and
 * see the same workflow today and with an agent, what stays human, and where
 * I have already built it.
 */
const CASES = [
  {
    id: 'docs',
    name: 'Documents and data entry',
    today: 'People copy details out of PDFs, emails and forms into your systems, and mistakes slip through.',
    agent: 'The agent reads every document, pulls out the details, files them and flags anything that looks wrong.',
    human: 'Approving the exceptions it flags.',
    built: { id: 'ai-health-dost', name: 'AI HealthDost', what: 'reads medical reports in Urdu and English' },
  },
  {
    id: 'questions',
    name: 'Answering questions',
    today: 'Customers wait hours for answers your team has given a hundred times, or that sit in long documents.',
    agent: 'The agent answers in seconds from your own documents, shows where each answer came from, and drafts the paperwork.',
    human: 'Anything sensitive, unclear or high-stakes.',
    built: { id: 'legalbridge-ai', name: 'LegalBridge AI', what: 'turns a legal problem into the right document' },
  },
  {
    id: 'sales',
    name: 'Sales and follow-up',
    today: 'Quotes take days, follow-ups get forgotten, and warm leads go cold.',
    agent: 'The agent qualifies each lead, writes the proposal with your pricing rules and schedules every follow-up.',
    human: 'The final send and the negotiation.',
    built: { id: 'cleanpro-crm', name: 'CleanPro CRM', what: 'writes proposals and chases follow-ups' },
  },
  {
    id: 'watch',
    name: 'Watching the numbers',
    today: 'Someone checks the dashboards once a week and problems are found late.',
    agent: 'The agent watches every transaction, flags anything unusual the moment it happens and explains why.',
    human: 'Deciding what to do about it.',
    built: { id: 'earnsight', name: 'EarnSight', what: 'flags missing payments and fee spikes' },
  },
];

const UseCases: React.FC = () => {
  const [active, setActive] = useState(0);
  const c = CASES[active];

  return (
    <section id="agents" className={styles.section} aria-labelledby="agents-heading">
      <SectionBg variant="branch" side="right" />
      <div className="container">
        <SectionHeader
          id="agents-heading"
          index="01"
          label="Why AI agents"
          title={['Give the repetitive work', <>to an agent, <span className="em">keep the judgement.</span></>]}
          intro="An agent is software that does a whole task, not just one reply: it reads, decides, uses your tools and hands over to a person when it should. Pick the area that costs you the most time."
        />

        <div className={styles.layout}>
          <div className={styles.list} role="tablist" aria-label="Business areas">
            {CASES.map((x, i) => (
              <button
                key={x.id}
                role="tab"
                id={`uc-tab-${x.id}`}
                aria-selected={i === active}
                aria-controls="uc-panel"
                className={i === active ? styles.itemOn : styles.item}
                onClick={() => setActive(i)}
              >
                <span className={styles.itemName}>{x.name}</span>
                <span className={styles.itemArrow} aria-hidden="true">
                  &rarr;
                </span>
              </button>
            ))}
          </div>

          <div className={`glass marks ${styles.panel}`} id="uc-panel" role="tabpanel" aria-labelledby={`uc-tab-${c.id}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.row}>
                  <span className={styles.tagToday}>Today</span>
                  <p className={styles.today}>{c.today}</p>
                </div>
                <div className={styles.connector} aria-hidden="true">
                  <span />
                </div>
                <div className={styles.row}>
                  <span className={styles.tagAgent}>With an agent</span>
                  <p className={styles.agent}>{c.agent}</p>
                </div>
                <div className={styles.human}>
                  <span>Stays with your team</span>
                  <p>{c.human}</p>
                </div>
                <a className={styles.built} href={projectHref(c.built.id)}>
                  <span>
                    I’ve built this before: <strong>{c.built.name}</strong>, which {c.built.what}.
                  </span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
