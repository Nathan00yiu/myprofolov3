import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { BENCH_TRACKS, HERO_METRICS, IDENTITY } from '../data/portfolio';

const MANUAL_UNLOCK_SCROLL_DELTA = 140;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);
  const benchRef = useRef<HTMLDivElement>(null);

  const [scrollTrackIndex, setScrollTrackIndex] = useState(0);
  const [manualTrackIndex, setManualTrackIndex] = useState<number | null>(null);
  const lockScrollYRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  // Strictly GPU-composited transforms & opacity (zero layout thrash)
  const headerOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.08]);
  const headerY = useTransform(scrollYProgress, [0, 0.5], [0, -42]);
  const headerScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.965]);

  const benchScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.985, 1.005, 1.015]);
  const benchY = useTransform(scrollYProgress, [0, 0.55], [0, -72]);
  const rimOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.58, 1, 0.88]);

  // Map scroll progress cleanly across the 3 independent parallel tracks
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;

    const nextIdx = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    setScrollTrackIndex(nextIdx);

    // Tab vs. Scroll authority: keep manual selection locked until meaningful scroll delta occurs
    if (manualTrackIndex !== null && lockScrollYRef.current !== null) {
      if (Math.abs(window.scrollY - lockScrollYRef.current) > MANUAL_UNLOCK_SCROLL_DELTA) {
        setManualTrackIndex(null);
        lockScrollYRef.current = null;
      }
    }
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      setManualTrackIndex(null);
      lockScrollYRef.current = null;
    }
  }, [prefersReducedMotion]);

  const activeIndex = manualTrackIndex ?? (prefersReducedMotion ? 0 : scrollTrackIndex);
  const activeTrack = BENCH_TRACKS[activeIndex];

  const handleSelectTrack = (index: number) => {
    setManualTrackIndex(index);
    lockScrollYRef.current = window.scrollY;
  };

  const handleSyncToScroll = () => {
    setManualTrackIndex(null);
    lockScrollYRef.current = null;
  };

  const handleInspectBench = () => {
    benchRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
  };

  return (
    <section
      id="top"
      ref={stageRef}
      className={`hero-stage${prefersReducedMotion ? ' hero-stage--static' : ''}`}
      aria-labelledby="hero-heading"
    >
        <div className="hero-sticky">
          <div className="hero-wrap">
            {/* Monumental Header Cluster */}
            <motion.div
              className="hero-header"
              style={
                prefersReducedMotion
                  ? undefined
                  : { opacity: headerOpacity, y: headerY, scale: headerScale }
              }
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="hero-eyebrow">
                <span className="hero-eyebrow__id">
                  <span className="hero-eyebrow__dot" aria-hidden="true" />
                  <span className="hero-eyebrow__name">{IDENTITY.name}</span>
                </span>
                <span className="hero-eyebrow__sep" aria-hidden="true">
                  ·
                </span>
                <span className="hero-eyebrow__role">
                  {IDENTITY.role} · {IDENTITY.affiliation}
                </span>
              </p>

              <h1 className="hero-title" id="hero-heading">
                {IDENTITY.headline}
              </h1>

              <p className="hero-subhead">{IDENTITY.subhead}</p>

              <div className="hero-actions">
                <a className="pill pill--primary" href="#work">
                  Explore 13 projects
                </a>
                <button type="button" className="pill pill--outline" onClick={handleInspectBench}>
                  Inspect Latent Bench
                </button>
                <a
                  className="pill pill--ghost"
                  href={IDENTITY.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/{IDENTITY.githubHandle} ↗
                </a>
              </div>
            </motion.div>

            {/* Rim-Lit Machined "Latent Bench" Instrument Frame */}
            <motion.div
              id="latent-bench"
              ref={benchRef}
              className="bench-shell"
              style={prefersReducedMotion ? undefined : { scale: benchScale, y: benchY }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                className="bench-shell__rim"
                style={prefersReducedMotion ? undefined : { opacity: rimOpacity }}
                aria-hidden="true"
              />

              {/* Docked 4-Metric Verified Proof Strip (Visible Above the Fold) */}
              <dl className="bench-metrics" aria-label="Verified engineering figures">
                {HERO_METRICS.map((item, idx) => (
                  <div className="bench-metric" key={item.id}>
                    <dd
                      className={`bench-metric__value${idx < 2 ? ' bench-metric__value--accent' : ''}`}
                    >
                      {item.value}
                    </dd>
                    <dt className="bench-metric__label">{item.label}</dt>
                    <dd className="bench-metric__detail">{item.detail}</dd>
                  </div>
                ))}
              </dl>

              {/* Parallel Track Controls */}
              <div className="bench-controls">
                <div className="bench-tabs" role="tablist" aria-label="Parallel engineering domains">
                  {BENCH_TRACKS.map((track, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls={`bench-panel-${track.id}`}
                        id={`bench-tab-${track.id}`}
                        className={`bench-tab${isSelected ? ' bench-tab--active' : ''}`}
                        onClick={() => handleSelectTrack(idx)}
                      >
                        <span className="bench-tab__idx">{track.index}</span>
                        <span>{track.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="bench-mode">
                  {manualTrackIndex !== null ? (
                    <>
                      <span>TRACK LOCKED</span>
                      {!prefersReducedMotion && (
                        <button
                          type="button"
                          className="bench-mode__sync"
                          onClick={handleSyncToScroll}
                        >
                          Sync to scroll
                        </button>
                      )}
                    </>
                  ) : (
                    <span>
                      {prefersReducedMotion
                        ? 'PARALLEL SYSTEM TRACKS'
                        : `SCROLL SYNC · 0${activeIndex + 1} / 03`}
                    </span>
                  )}
                </div>
              </div>

              {/* Scroll Choreography Progress Hairline */}
              {!prefersReducedMotion && (
                <div className="bench-progress-track" aria-hidden="true">
                  <motion.div
                    className="bench-progress-fill"
                    style={{ scaleX: scrollYProgress }}
                  />
                </div>
              )}

              {/* Instrument Viewport Interior */}
              <div
                className="bench-body"
                role="tabpanel"
                id={`bench-panel-${activeTrack.id}`}
                aria-labelledby={`bench-tab-${activeTrack.id}`}
              >
                {/* Left: Luminous Vertical Optical Curtain */}
                <div className="optical-pane">
                  <div className="optical-pane__grid" aria-hidden="true" />

                  <div className="optical-pane__header">
                    <span className="optical-pane__badge">
                      <span className="optical-pane__dot" aria-hidden="true" />
                      {activeTrack.domainTag}
                    </span>
                    <span className="optical-pane__repo">{activeTrack.repoLabel}</span>
                  </div>

                  <div className="optical-curtain" aria-hidden="true">
                    {activeTrack.bars.map((heightRatio, barIdx) => {
                      const isPeak = heightRatio >= 0.88;
                      return (
                        <div className="optical-bar-wrap" key={barIdx}>
                          <div className="optical-bar-rail" />
                          <motion.div
                            className={`optical-bar${isPeak ? ' optical-bar--peak' : ''}`}
                            initial={false}
                            animate={{ scaleY: heightRatio }}
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : {
                                    type: 'spring',
                                    stiffness: 220,
                                    damping: 26,
                                    delay: barIdx * 0.014,
                                  }
                            }
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="optical-pane__footer">
                    <span className="optical-pane__figure">{activeTrack.metricValue}</span>
                    <span className="optical-pane__unit">{activeTrack.metricUnit}</span>
                  </div>
                </div>

                {/* Right: Active Track Technical Specification Plate */}
                <div className="spec-pane">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeTrack.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h2 className="spec-pane__title">{activeTrack.title}</h2>
                      <p className="spec-pane__summary">{activeTrack.summary}</p>

                      <dl className="spec-grid">
                        {activeTrack.specs.map((row) => (
                          <div className="spec-row" key={row.term}>
                            <dt className="spec-row__term">{row.term}</dt>
                            <dd className="spec-row__val">{row.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </motion.div>
                  </AnimatePresence>

                  <div className="spec-pane__bottom">
                    <ul className="spec-tags" aria-label="Technologies">
                      {activeTrack.stack.map((tech) => (
                        <li className="spec-tag" key={tech}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <a
                      className="spec-link"
                      href={activeTrack.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {activeTrack.linkLabel} ↗
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Whisper-quiet Scroll Cue */}
            {!prefersReducedMotion && (
              <div className="scroll-hint" aria-hidden="true">
                <span className="scroll-hint__line" />
                <span>SCROLL TO STEP TRACKS</span>
                <span className="scroll-hint__line" />
              </div>
            )}
          </div>
        </div>
      </section>
  );
}
