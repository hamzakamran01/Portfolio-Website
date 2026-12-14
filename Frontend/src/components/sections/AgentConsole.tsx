import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './AgentConsole.module.css';

/**
 * The hero's picture: what a business looks like with AI agents running in it.
 * Work arrives from the channels on the left, agents handle it, and results
 * land in the systems on the right, with anything risky routed to a person
 * for approval. Sample data, labelled as such.
 */
const AGENTS = [
  { id: 'Intake', role: 'Reads documents' },
  { id: 'Support', role: 'Answers customers' },
  { id: 'Sales', role: 'Quotes and follow-ups' },
  { id: 'Finance', role: 'Flags anomalies' },
];

type Status = 'done' | 'approval' | 'human';
const EVENTS: { agent: string; text: string; status: Status }[] = [
  { agent: 'Support', text: 'Answered a billing question by email', status: 'done' },
  { agent: 'Intake', text: 'Filed 3 invoices from a supplier PDF', status: 'done' },
  { agent: 'Sales', text: 'Drafted a quote for a 3-floor office', status: 'approval' },
  { agent: 'Finance', text: 'Flagged a duplicate payment of $2,140', status: 'human' },
  { agent: 'Support', text: 'Rescheduled a client call on WhatsApp', status: 'done' },
  { agent: 'Intake', text: 'Extracted 14 results from a lab report', status: 'done' },
  { agent: 'Sales', text: 'Followed up a lead from Tuesday', status: 'done' },
  { agent: 'Support', text: 'Passed a refund request to your team', status: 'human' },
  { agent: 'Intake', text: 'Matched a signed contract to its client', status: 'done' },
  { agent: 'Sales', text: 'Booked a discovery call for Thursday', status: 'done' },
];

const STATUS_LABEL: Record<Status, string> = { done: 'Done', approval: 'Needs approval', human: 'Sent to a person' };

const SOURCES = ['Email', 'WhatsApp', 'Web forms', 'Documents'];
const TARGETS = ['CRM', 'Calendar', 'Your team', 'Database'];
const Y = [52, 124, 196, 268];
const inPath = (y: number) => `M118 ${y} C 190 ${y}, 200 160, 262 160`;
const outPath = (y: number) => `M390 160 C 440 160, 450 ${y}, 522 ${y}`;

interface FeedItem { key: number; agent: string; text: string; status: Status }

const AgentConsole: React.FC = () => {
  const reduce = useReducedMotion();
  const [feed, setFeed] = useState<FeedItem[]>(() =>
    EVENTS.slice(0, 4).map((e, i) => ({ ...e, key: i })).reverse()
  );
  const [count, setCount] = useState(1284);
  const [human, setHuman] = useState(77);

  useEffect(() => {
    if (reduce) return;
    let n = 4;
    const id = window.setInterval(() => {
      const e = EVENTS[n % EVENTS.length];
      setFeed(f => [{ ...e, key: n }, ...f].slice(0, 5));
      setCount(c => c + 1);
      if (e.status !== 'done') setHuman(h => h + 1);
      n += 1;
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduce]);

  const activeAgent = feed[0]?.agent;
  const share = ((human / count) * 100).toFixed(1);

  return (
    <div className={styles.console}>
      <div className={styles.top}>
        <span className={styles.brand}>
          <span className={styles.mark} aria-hidden="true" />
          Agent operations
        </span>
        <span className={styles.live}>
          <span className="status-dot" aria-hidden="true" /> 4 agents running
        </span>
        <span className={styles.sample}>Sample data</span>
      </div>

      <div className={styles.grid}>
        <aside className={styles.side}>
          <p className={styles.label}>Agents</p>
          <ul>
            {AGENTS.map(a => (
              <li key={a.id} className={a.id === activeAgent ? styles.agentOn : styles.agent}>
                <span className={styles.avatar} aria-hidden="true">
                  {a.id[0]}
                </span>
                <span className={styles.agentText}>
                  <strong>{a.id} agent</strong>
                  <span>{a.role}</span>
                </span>
                <span className={styles.pulse} aria-hidden="true" />
              </li>
            ))}
          </ul>
        </aside>

        <div className={styles.flow}>
          <svg viewBox="0 0 640 320" className={styles.svg} aria-hidden="true">
            <defs>
              <linearGradient id="hub" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1d3270" />
                <stop offset="1" stopColor="#0d1a40" />
              </linearGradient>
            </defs>
            {Y.map(y => (
              <path key={`i${y}`} d={inPath(y)} className={styles.wire} />
            ))}
            {Y.map(y => (
              <path key={`o${y}`} d={outPath(y)} className={styles.wire} />
            ))}
            {!reduce &&
              Y.map((y, i) => (
                <circle key={`pi${y}`} r="3.2" className={styles.packet}>
                  <animateMotion dur={`${2.6 + i * 0.35}s`} begin={`${i * 0.55}s`} repeatCount="indefinite" path={inPath(y)} />
                </circle>
              ))}
            {!reduce &&
              Y.map((y, i) => (
                <circle key={`po${y}`} r="3.2" className={i === 2 ? styles.packetHuman : styles.packetOut}>
                  <animateMotion dur={`${2.4 + i * 0.3}s`} begin={`${1.2 + i * 0.5}s`} repeatCount="indefinite" path={outPath(y)} />
                </circle>
              ))}
            {SOURCES.map((s, i) => (
              <g key={s}>
                <rect x="18" y={Y[i] - 15} width="100" height="30" rx="8" className={styles.node} />
                <text x="68" y={Y[i] + 4} className={styles.nodeText}>
                  {s}
                </text>
              </g>
            ))}
            {TARGETS.map((t, i) => (
              <g key={t}>
                <rect x="522" y={Y[i] - 15} width="100" height="30" rx="8" className={i === 2 ? styles.nodeHuman : styles.node} />
                <text x="572" y={Y[i] + 4} className={i === 2 ? styles.nodeTextHuman : styles.nodeText}>
                  {t}
                </text>
              </g>
            ))}
            <rect x="250" y="104" width="140" height="112" rx="16" fill="url(#hub)" className={styles.hub} />
            <rect x="250" y="104" width="140" height="112" rx="16" className={styles.hubRing} />
            <text x="320" y="152" className={styles.hubTitle}>
              Your agents
            </text>
            <text x="320" y="172" className={styles.hubSub}>
              checks · guardrails
            </text>
            <text x="320" y="188" className={styles.hubSub}>
              human approval
            </text>
          </svg>
          <div className={styles.mflow} aria-hidden="true">
            <div className={styles.mchips}>
              {SOURCES.map(x => (
                <span key={x}>{x}</span>
              ))}
            </div>
            <span className={styles.mwire}>
              <i />
            </span>
            <div className={styles.mhub}>
              <strong>Your agents</strong>
              <span>checks · guardrails · approval</span>
            </div>
            <span className={styles.mwire}>
              <i className={styles.mout} />
            </span>
            <div className={styles.mchips}>
              {TARGETS.map(x => (
                <span key={x} className={x === 'Your team' ? styles.mhuman : undefined}>
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.feed}>
          <p className={styles.label}>Live activity</p>
          <ul aria-live="off">
              {feed.map(item => (
                <motion.li
                  key={item.key}
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={styles.event}
                >
                  <span className={styles.eventAgent}>{item.agent}</span>
                  <span className={styles.eventText}>{item.text}</span>
                  <span className={styles[`st_${item.status}`]}>{STATUS_LABEL[item.status]}</span>
                </motion.li>
              ))}
          </ul>
        </div>
      </div>

      <div className={styles.kpis}>
        <div>
          <span>Tasks handled today</span>
          <strong>{count.toLocaleString('en-US')}</strong>
        </div>
        <div>
          <span>Median response</span>
          <strong>38s</strong>
        </div>
        <div>
          <span>Checked by a person</span>
          <strong>{share}%</strong>
        </div>
        <div>
          <span>Where it runs</span>
          <strong>Your cloud</strong>
        </div>
      </div>
    </div>
  );
};

export default AgentConsole;
