import styles from './ReleaseGate.module.css';

/**
 * The hero artifact: a release gate, drawn as an engineering diagram.
 *
 * It depicts the process (every system ships only when its evals pass), not a
 * specific client's numbers, so it carries checks, never invented scores.
 * Pure SVG + CSS; the packet animation is decorative and stops under
 * prefers-reduced-motion.
 */

const STAGES = ['Ingest', 'Retrieve', 'Agent', 'Guard', 'Ship'];

const CHECKS = [
  { name: 'Retrieval recall', detail: 'eval suite · golden set' },
  { name: 'Groundedness', detail: 'answers cite sources' },
  { name: 'Latency budget', detail: 'p95 under target' },
  { name: 'Cost per request', detail: 'routed + cached' },
  { name: 'Failure path', detail: 'fallback → human review' },
];

const ReleaseGate: React.FC = () => (
  <figure className={styles.panel} aria-label="Example release gate: a system ships only when every eval check passes.">
    <div className={styles.head}>
      <span className={styles.dots} aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className={styles.file}>release-gate.yml</span>
      <span className={styles.tag}>example</span>
    </div>

    <div className={styles.pipeline} aria-hidden="true">
      <svg viewBox="0 0 400 64" className={styles.svg} preserveAspectRatio="none">
        <line x1="20" y1="32" x2="380" y2="32" className={styles.track} />
        <line x1="20" y1="32" x2="380" y2="32" className={styles.flow} />
      </svg>
      <ol className={styles.stages}>
        {STAGES.map((s, i) => (
          <li key={s} className={styles.stage} style={{ '--i': i } as React.CSSProperties}>
            <span className={styles.node} />
            <span className={styles.stageLabel}>{s}</span>
          </li>
        ))}
      </ol>
    </div>

    <ul className={styles.checks}>
      {CHECKS.map((c, i) => (
        <li key={c.name} className={styles.check} style={{ '--i': i } as React.CSSProperties}>
          <span className={styles.tick} aria-hidden="true">
            <svg viewBox="0 0 12 12">
              <path d="M2.5 6.2 5 8.6l4.5-5" />
            </svg>
          </span>
          <span className={styles.checkName}>{c.name}</span>
          <span className={styles.checkDetail}>{c.detail}</span>
          <span className={styles.pass}>pass</span>
        </li>
      ))}
    </ul>

    <figcaption className={styles.foot}>
      <span className="status-dot" aria-hidden="true" />
      <span>All checks passing. Ready to ship.</span>
    </figcaption>
  </figure>
);

export default ReleaseGate;
