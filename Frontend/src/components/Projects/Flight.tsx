import { useCallback, useEffect, useRef, useState } from 'react';
import type { Project } from '../../types';
import { projectHref } from '../../data/projects';
import { track } from '../../lib/track';
import { thumb } from '../../lib/thumb';
import { getLenis } from '../../hooks/useLenis';
import styles from './Flight.module.css';

/**
 * Selected work as a flight through depth.
 *
 * The stage pins for the length of the section and scrolling moves a camera
 * forward through the projects, which hang in space along a golden-angle
 * spiral. The project in focus sits in the middle of the screen. Its own
 * screens float around it at different depths, so they drift apart as you
 * move, and its numbers are pinned to the card's edges. Projects you have
 * passed fly by the camera; the next ones wait further back in the haze.
 * Light streaks past in proportion to how fast you scroll.
 *
 * Everything is rendered as plain markup first: a two-column list of cards
 * with captions, which is also what crawlers, no-JS visitors and anyone with
 * reduced motion get. The flight switches on after hydration when the browser
 * supports preserve-3d. The frame loop writes styles directly and only runs
 * while the section is on screen; React re-renders only when the project in
 * focus changes.
 */

const GOLDEN = 2.39996;
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const pad = (v: number) => String(v).padStart(2, '0');

/** Where a project's screens hang around its card: offsets and width in card widths, depth in project spacings. */
const SAT_SLOTS = [
  { x: -0.74, y: -0.26, z: 0.22, w: 0.27, r: -4 },
  { x: 0.73, y: 0.3, z: 0.1, w: 0.25, r: 3 },
  { x: 0.64, y: -0.46, z: -0.38, w: 0.22, r: 5 },
  { x: -0.18, y: -0.6, z: -0.55, w: 0.2, r: -3 },
];

/** The address shown in the card's window bar: the live site, unless the live link is only a video. */
const hostOf = (p: Project): string => {
  try {
    const host = p.links.live ? new URL(p.links.live).host.replace(/^www\./, '') : '';
    if (host && !/youtu\.?be|youtube|vimeo|loom/.test(host)) return host;
  } catch {
    /* fall through */
  }
  return `${p.id}.app`;
};

const screensOf = (p: Project) =>
  p.images.screenshots.filter(s => s.url && s.url !== p.images.thumbnail.url).slice(0, SAT_SLOTS.length);

interface FlightProps {
  projects: Project[];
}

const Flight: React.FC<FlightProps> = ({ projects }) => {
  const n = projects.length;
  const rootRef = useRef<HTMLDivElement>(null);
  const [on3d, setOn3d] = useState(false);
  const [active, setActive] = useState(0);

  // Upgrade to the flight only where it will run well and is wanted.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supports = typeof CSS !== 'undefined' && CSS.supports?.('transform-style', 'preserve-3d');
    if (!reduced && supports && n > 1) setOn3d(true);
  }, [n]);

  /** Scroll position at which project i is in focus. */
  const stopY = useCallback(
    (i: number) => {
      const root = rootRef.current;
      const stage = root?.querySelector<HTMLElement>('[data-stage]');
      if (!root || !stage) return null;
      const travel = root.offsetHeight - stage.clientHeight;
      return root.getBoundingClientRect().top + window.scrollY + (travel * i) / (n - 1);
    },
    [n],
  );

  const jump = useCallback(
    (i: number, instant = false) => {
      const y = stopY(i);
      if (y === null) return;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(y, instant ? { immediate: true } : { duration: 1.1 + Math.abs(i - active) * 0.25 });
      else window.scrollTo({ top: y, behavior: instant ? 'auto' : 'smooth' });
    },
    [stopY, active],
  );

  // The flight engine.
  useEffect(() => {
    if (!on3d) return;
    const root = rootRef.current;
    if (!root) return;
    const q = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T & Element>(sel);
    const stage = q('[data-stage]') as HTMLElement;
    const scene = q('[data-scene]') as HTMLElement;
    const world = q('[data-world]') as HTMLElement;
    const hint = q('[data-hint]') as HTMLElement | null;
    const rail = q('[data-rail]') as HTMLElement | null;
    const cursor = q('[data-cursor]') as HTMLElement | null;
    const canvas = q('[data-field]') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-card]'));
    const links = cards.map(c => c.querySelector<HTMLElement>('[data-link]'));
    const stops = Array.from(root.querySelectorAll<HTMLElement>('[data-stop]'));
    const sats = Array.from(root.querySelectorAll<HTMLElement>('[data-sat]')).map((el, k) => ({
      el,
      owner: Number(el.dataset.owner),
      slot: SAT_SLOTS[Number(el.dataset.slot)],
      phase: k * 1.37,
      w: 0,
      shown: false,
    }));

    const html = document.documentElement;
    const coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (coarse) html.classList.add('flight-snap');

    // Seeded so the field is the same on every visit.
    let seed = 11;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    let W = 0;
    let H = 0;
    let narrow = false;
    let cw = 0;
    let D = 0;
    let E = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const layout = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      narrow = W < 700;
      cw = Math.round(narrow ? Math.min(W * 0.86, 520, H * 0.4 * 1.6) : Math.min(W * 0.54, H * 0.5 * 1.6, 1040));
      D = narrow ? Math.max(560, cw * 1.6) : Math.max(760, cw * 1.35);
      E = narrow ? 1000 : Math.round(clamp(W * 0.85, 800, 1400));
      stage.style.setProperty('--cw', `${cw}px`);
      scene.style.perspective = `${E}px`;
      sats.forEach(s => {
        s.w = Math.round(s.slot.w * cw);
        s.el.style.width = `${s.w}px`;
      });
      const travel = root.offsetHeight - H;
      stops.forEach((el, i) => {
        el.style.top = `${((travel * i) / (n - 1)).toFixed(1)}px`;
      });
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };
    layout();

    const stars = Array.from({ length: W < 700 ? 90 : 220 }, () => ({
      x: rnd() * 2 - 1,
      y: rnd() * 2 - 1,
      z: rnd(),
      b: 0.3 + rnd() * 0.7,
      gold: rnd() < 0.09,
    }));

    /** Camera position in projects: -1.2 (approaching) … n - 1, with a short dwell on each. */
    const target = () => {
      const r = root.getBoundingClientRect();
      if (r.top > 0) return -1.2 * smooth(clamp(r.top / H));
      const travel = Math.max(1, r.height - H);
      const raw = clamp(-r.top / travel) * (n - 1);
      const seg = Math.min(Math.floor(raw), n - 2);
      return seg + smooth(clamp((raw - seg - 0.18) / 0.64));
    };

    let A: number | null = null;
    let V = 0;
    let vel = 0;
    let px = 0;
    let py = 0;
    let mx = 0;
    let my = 0;
    let t = 0;
    let shownIdx = -1;
    let pinned = false;

    const drawField = (dt: number) => {
      if (!ctx) return;
      const cvW = canvas.width;
      const cvH = canvas.height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cvW, cvH);
      const speed = 0.03 + Math.min(Math.abs(vel) * 0.55, 2.4);
      const streak = Math.min(0.01 + Math.abs(vel) * 0.06, 0.18);
      const cx = cvW / 2 - mx * 18 * dpr;
      const cy = cvH * 0.48 - my * 12 * dpr;
      const span = Math.max(cvW, cvH) * 0.55;
      const proj = (z: number) => 1 / (0.12 + (1 - z) * 2.6);
      ctx.lineCap = 'round';
      for (const s of stars) {
        s.z += speed * dt;
        if (s.z >= 1) {
          s.z -= 1;
          s.x = rnd() * 2 - 1;
          s.y = rnd() * 2 - 1;
        }
        const k = proj(s.z);
        const x = cx + s.x * span * k;
        const y = cy + s.y * span * k;
        if (x < -20 || x > cvW + 20 || y < -20 || y > cvH + 20) continue;
        const k0 = proj(Math.max(0, s.z - streak));
        const a = s.b * clamp(s.z * 4) * clamp((1 - s.z) * 5) * 0.85;
        ctx.strokeStyle = s.gold ? `rgba(255,190,96,${a.toFixed(3)})` : `rgba(204,216,255,${a.toFixed(3)})`;
        ctx.lineWidth = Math.min(2.6, 0.55 + k * 0.28) * dpr;
        ctx.beginPath();
        ctx.moveTo(cx + s.x * span * k0, cy + s.y * span * k0);
        ctx.lineTo(x + 0.01, y);
        ctx.stroke();
      }
    };

    const place = (el: HTMLElement, x: number, y: number, z: number, rx: number, ry: number, rz: number) => {
      el.style.transform =
        `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px)` +
        (rx ? ` rotateX(${rx.toFixed(2)}deg)` : '') +
        (ry ? ` rotateY(${ry.toFixed(2)}deg)` : '') +
        (rz ? ` rotateZ(${rz.toFixed(2)}deg)` : '');
    };

    const show = (el: HTMLElement, opacity: number, state: { shown: boolean }) => {
      const visible = opacity > 0.01;
      if (visible !== state.shown) {
        el.style.visibility = visible ? 'visible' : 'hidden';
        state.shown = visible;
      }
      if (visible) el.style.opacity = opacity.toFixed(3);
    };

    const cardState = cards.map(() => ({ shown: false }));

    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
      last = now;
      t += dt;

      const goal = target();
      if (A === null) A = goal;
      const prev = A;
      if (coarse) {
        // A critically damped spring follows the finger and the snap.
        V += (-90 * (A - goal) - 19 * V) * dt;
        A += V * dt;
      } else {
        A += (goal - A) * (1 - Math.exp(-dt * 9));
      }
      if (Math.abs(goal - A) < 1e-4 && Math.abs(V) < 1e-3) {
        A = goal;
        V = 0;
      }
      vel += ((A - prev) / dt - vel) * Math.min(1, dt * 8);
      const ease = 1 - Math.exp(-dt * 4);
      mx += (px - mx) * ease;
      my += (py - my) * ease;

      world.style.transform =
        `rotateX(${(-my * 2.2).toFixed(2)}deg) rotateY(${(mx * 3.2).toFixed(2)}deg)` +
        ` rotateZ(${clamp(vel * 0.9, -1.6, 1.6).toFixed(2)}deg)`;

      const near = Math.min(D * 0.6, E * 0.6);
      const centres: { x: number; y: number }[] = [];

      for (let i = 0; i < n; i++) {
        const el = cards[i];
        const d = A - i;
        const z = d * D;
        const th = i * GOLDEN + 0.6;
        const c = Math.cos(th);
        const s = Math.sin(th);
        const away = Math.min(1, Math.abs(d));
        let x = 0;
        let y = 0;
        let zz = 0;
        let rx = 0;
        let ry = 0;
        let op = 0;
        let fog = 0;

        if (narrow) {
          if (d >= 0) {
            const k = Math.min(d, 1);
            y = -H * 0.07 - k ** 1.15 * H * 0.58;
            zz = -k * 160;
            rx = k * 26;
            op = 1 - smooth(clamp(k / 0.6));
          } else {
            const e = clamp(1 + d);
            y = -H * 0.07 + (1 - e) * H * 0.44;
            zz = -(1 - e) * D * 0.6;
            rx = -(1 - e) * 16;
            op = smooth(clamp(e / 0.55));
            fog = (1 - e) * 0.6;
          }
          centres.push({ x: 0, y: -H * 0.07 });
        } else {
          const spread = 0.02 + 0.1 * away;
          const bob = Math.sin(t * 0.7 + i * 1.7) * 6 * (0.35 + 0.65 * away);
          zz = Math.min(z, near);
          const push = Math.max(0, zz) * 2.3;
          const cx = c * W * spread;
          const cy = s * H * spread * 0.9 - H * 0.05;
          centres.push({ x: cx, y: cy });
          x = cx + c * push;
          y = cy + s * push * 0.7 + bob;
          const ahead = clamp(-d);
          ry = -c * 12 * ahead;
          rx = s * 6 * ahead;
          op = d < 0 ? 1 - smooth(clamp(-z / (D * 2.4))) : 1 - smooth(clamp(z / (near * 0.7)));
          fog = d < 0 ? smooth(clamp(-z / (D * 2))) * 0.75 : 0;
        }

        show(el, op, cardState[i]);
        if (cardState[i].shown) {
          place(el, x, y, zz, rx, ry, 0);
          el.style.setProperty('--f', (1 - smooth(clamp(Math.abs(d) / 0.5))).toFixed(3));
          el.style.setProperty('--fog', fog.toFixed(3));
        }
      }

      for (const sat of sats) {
        if (narrow) {
          show(sat.el, 0, sat);
          continue;
        }
        const d = A - sat.owner;
        const z = d * D + sat.slot.z * D;
        const zs = Math.min(z, E * 0.7);
        const grow = 1 + (Math.max(0, zs) / E) * 1.2;
        const home = centres[sat.owner];
        const x = home.x + sat.slot.x * cw * grow + Math.sin(t * 0.45 + sat.phase) * 10;
        const y = home.y + sat.slot.y * cw * grow + Math.cos(t * 0.38 + sat.phase) * 12;
        const nearFade = z > E * 0.45 ? 1 - smooth(clamp((z - E * 0.45) / (E * 0.3))) : 1;
        const op = 0.92 * (1 - smooth(clamp(Math.abs(d) / 0.9))) * nearFade;
        show(sat.el, op, sat);
        if (sat.shown) {
          place(sat.el, x - sat.w / 2, y - sat.w * 0.3125, zs, 0, 0, sat.slot.r + Math.sin(t * 0.3 + sat.phase) * 1.5);
        }
      }

      const idx = clamp(Math.floor(A + 0.5), 0, n - 1);
      if (idx !== shownIdx) {
        shownIdx = idx;
        setActive(idx);
        cards.forEach((el, i) => el.classList.toggle(styles.current, i === idx));
      }
      if (hint) hint.style.opacity = (1 - smooth(clamp((A - 0.05) / 0.45))).toFixed(3);
      if (rail) rail.style.setProperty('--p', clamp(A / (n - 1)).toFixed(4));

      const r = root.getBoundingClientRect();
      const isPinned = r.top <= 1 && r.bottom >= H - 1;
      if (isPinned !== pinned) {
        pinned = isPinned;
        if (pinned) html.dataset.flight = 'on';
        else delete html.dataset.flight;
      }

      drawField(dt);
      raf = requestAnimationFrame(frame);
    };

    let raf = 0;
    let running = false;
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      if (pinned) {
        pinned = false;
        delete html.dataset.flight;
      }
    };

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      rootMargin: '20% 0px',
    });
    io.observe(root);

    const ro = new ResizeObserver(() => layout());
    ro.observe(stage);

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      px = (e.clientX / window.innerWidth) * 2 - 1;
      py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    // A light that follows the pointer across the card in focus, and a
    // cursor badge that says what a click does.
    const onStageMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const link = (e.target as Element).closest<HTMLElement>('[data-link]');
      const box = stage.getBoundingClientRect();
      if (cursor) {
        cursor.style.transform = `translate3d(${(e.clientX - box.left).toFixed(0)}px,${(e.clientY - box.top).toFixed(0)}px,0)`;
        cursor.classList.toggle(styles.cursorOn, !!link);
      }
      if (link) {
        const b = link.getBoundingClientRect();
        link.style.setProperty('--mx', `${(((e.clientX - b.left) / b.width) * 100).toFixed(1)}%`);
        link.style.setProperty('--my', `${(((e.clientY - b.top) / b.height) * 100).toFixed(1)}%`);
      }
    };
    const onStageLeave = () => cursor?.classList.remove(styles.cursorOn);
    stage.addEventListener('pointermove', onStageMove, { passive: true });
    stage.addEventListener('pointerleave', onStageLeave);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      stage.removeEventListener('pointermove', onStageMove);
      stage.removeEventListener('pointerleave', onStageLeave);
      html.classList.remove('flight-snap');
      delete html.dataset.flight;
      links.forEach(l => l?.style.removeProperty('--mx'));
    };
  }, [on3d, n]);

  const cur = projects[active];
  const open = (p: Project, from: string) => track('case_study_open', { project: p.id, from });

  return (
    <div
      ref={rootRef}
      className={`${styles.flight} ${on3d ? styles.on3d : ''}`}
      style={{ '--n': n } as React.CSSProperties}
    >
      {on3d && projects.map(p => <i key={p.id} className={styles.stop} data-stop aria-hidden="true" />)}

      <div className={styles.stage} data-stage>
        <canvas className={styles.field} data-field aria-hidden="true" />

        <div className={styles.scene} data-scene>
          <div className={styles.world} data-world>
            <ol className={styles.list}>
              {projects.map((p, i) => (
                <li key={p.id} className={styles.card} data-card={i}>
                  <a
                    href={projectHref(p.id)}
                    className={styles.frame}
                    data-link
                    aria-label={`${p.title}: read the case study`}
                    onClick={() => open(p, 'flight')}
                    onFocus={e => {
                      // Keyboard focus brings the project into view; a click is already on it.
                      if (on3d && e.currentTarget.matches(':focus-visible')) jump(i, true);
                    }}
                  >
                    <span className={styles.chrome} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span>{hostOf(p)}</span>
                    </span>
                    <span className={styles.shot}>
                      <img
                        src={thumb(p.images.thumbnail.url, 'lg')}
                        alt={p.images.thumbnail.alt}
                        loading={i < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </span>
                    <span className={styles.sheen} aria-hidden="true" />
                    <span className={styles.fog} aria-hidden="true" />
                  </a>

                  {p.stats?.slice(0, 3).map((s, k) => (
                    <span
                      key={s.label}
                      className={styles.chip}
                      style={{ '--k': k } as React.CSSProperties}
                      aria-hidden="true"
                    >
                      <b>{s.value}</b>
                      <span>{s.label}</span>
                    </span>
                  ))}

                  <div className={styles.cap}>
                    <span className={styles.capNum}>
                      {pad(i + 1)} <span>/ {pad(n)}</span>
                    </span>
                    <h3 className={styles.capTitle}>{p.title}</h3>
                    <p className={styles.capClient}>{p.client}</p>
                    <p className={styles.capResult}>{p.result}</p>
                    {p.stats && p.stats.length > 0 && (
                      <dl className={styles.capStats}>
                        {p.stats.slice(0, 3).map(s => (
                          <div key={s.label}>
                            <dt>{s.value}</dt>
                            <dd>{s.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {on3d &&
              projects.flatMap((p, i) =>
                screensOf(p).map((shot, k) => (
                  <div key={`${p.id}-${k}`} className={styles.sat} data-sat data-owner={i} data-slot={k} aria-hidden="true">
                    <img src={thumb(shot.url, 'sm')} alt="" loading="lazy" decoding="async" />
                  </div>
                )),
              )}
          </div>
        </div>

        {on3d && (
          <div className={styles.hud}>
            <div className={styles.hudTop} data-hint aria-hidden="true">
              <span className={styles.hudLabel}>
                <span className={styles.hudDot} />
                {n} systems in production
              </span>
              <span className={styles.hint}>
                Scroll to fly through
                <i />
              </span>
            </div>

            <div className={styles.hudBot}>
              <div key={cur.id} className={styles.now} aria-hidden="true">
                <span className={styles.nowNum}>
                  {pad(active + 1)}
                  <small>/ {pad(n)}</small>
                </span>
                <span className={styles.nowText}>
                  <span className={styles.nowClient}>{cur.client}</span>
                  <strong className={styles.nowTitle}>{cur.title}</strong>
                  <span className={styles.nowResult}>{cur.result}</span>
                </span>
              </div>

              <div className={styles.controls}>
                <div className={styles.rail} data-rail aria-hidden="true">
                  {projects.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      tabIndex={-1}
                      className={`${styles.tick} ${i === active ? styles.tickOn : ''}`}
                      onClick={() => jump(i)}
                      title={p.title}
                    >
                      <span />
                    </button>
                  ))}
                </div>
                <a
                  href={projectHref(cur.id)}
                  className={`btn btn-primary ${styles.cta}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => open(cur, 'flight_hud')}
                >
                  <span className={styles.ctaLong}>Read case study</span>
                  <span className={styles.ctaShort}>Open</span>
                  <span className="arrow arrow-right" aria-hidden="true">
                    &rarr;
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}

        {on3d && (
          <span className={styles.cursor} data-cursor aria-hidden="true">
            <span>
              View case
              <br />
              study
            </span>
          </span>
        )}
      </div>
    </div>
  );
};

export default Flight;
