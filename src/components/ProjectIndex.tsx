import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  LEDGER_PROJECTS,
  LIVE_DEMO_PROJECTS,
  type ProjectCategory,
} from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

type FilterValue = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterValue[] = [
  'All',
  'AI & Vision',
  'Data & Tools',
  'Web Apps',
  'Systems & 3D',
];

export function ProjectIndex() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const allIndexProjects = useMemo(
    () => [...LIVE_DEMO_PROJECTS, ...LEDGER_PROJECTS],
    []
  );

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      All: allIndexProjects.length,
      'AI & Vision': 0,
      'Data & Tools': 0,
      'Web Apps': 0,
      'Systems & 3D': 0,
    };
    allIndexProjects.forEach((p) => {
      map[p.category] += 1;
    });
    return map;
  }, [allIndexProjects]);

  const filteredLive = useMemo(
    () =>
      activeFilter === 'All'
        ? LIVE_DEMO_PROJECTS
        : LIVE_DEMO_PROJECTS.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  const filteredLedger = useMemo(
    () =>
      activeFilter === 'All'
        ? LEDGER_PROJECTS
        : LEDGER_PROJECTS.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  const visibleCount = filteredLive.length + filteredLedger.length;

  return (
    <section
      id="projects"
      className="chapter chapter--light chapter--polarity-cut"
      aria-labelledby="projects-heading"
    >
      <div className="wrap">
        <motion.div
          className="chapter-head"
          initial={prefersReducedMotion ? false : { y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__dot eyebrow__dot--light" aria-hidden="true" />
            Interactive Case Studies &amp; Index
          </p>
          <h2 className="chapter-title chapter-title--light" id="projects-heading">
            Eleven more systems across AI, data, web, and hardware
          </h2>
          <p className="chapter-lead chapter-lead--light">
            Open any live browser app directly, or expand a row inline to read the problem statement
            and architecture notes.
          </p>
        </motion.div>

        {/* Unified Domain Filter Bar */}
        <div className="filter-bar" role="group" aria-label="Filter projects by engineering domain">
          {FILTER_OPTIONS.map((option) => {
            const selected = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                className={`filter-pill${selected ? ' filter-pill--active' : ''}`}
                aria-pressed={selected}
                onClick={() => setActiveFilter(option)}
              >
                <span>{option}</span>
                <span className="filter-pill__count">{counts[option]}</span>
              </button>
            );
          })}
        </div>

        <p className="filter-status" aria-live="polite">
          {activeFilter === 'All'
            ? `Showing ${visibleCount} systems across all domains.`
            : `Showing ${visibleCount} ${visibleCount === 1 ? 'system' : 'systems'} in ${activeFilter}.`}
        </p>

        {/* Tier A: Live Web & 3D Previews (Auto-hidden when 0 matches per Critic 2 guardrail) */}
        {filteredLive.length > 0 && (
          <div className="tier-block">
            <div className="tier-head">
              <h3 className="tier-title">Interactive Builds &amp; Previews</h3>
              <span className="tier-meta">
                {filteredLive.length} {filteredLive.length === 1 ? 'application' : 'applications'}
              </span>
            </div>

            <div className="preview-grid">
              {filteredLive.map((project, idx) => (
                <motion.article
                  key={project.id}
                  className="preview-card"
                  initial={prefersReducedMotion ? false : { y: 14 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.38,
                    delay: (idx % 2) * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <ProjectVisual project={project} theme="light" />

                  <div className="preview-card__body">
                    <div className="preview-card__top">
                      <span className="preview-card__cat">
                        {project.category} · {project.primaryLanguage}
                      </span>
                      <span className="preview-card__metric">{project.keyMetric}</span>
                    </div>

                    <h4 className="preview-card__title">{project.title}</h4>
                    <p className="preview-card__summary">{project.summary}</p>

                    <div className="preview-card__actions">
                      {project.demoUrl && (
                        <a
                          className="pill-sm pill-sm--solid"
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.demoLabel ?? 'Live demo'} ↗
                        </a>
                      )}
                      <a
                        className="pill-sm pill-sm--outline"
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub ↗
                      </a>
                    </div>

                    <details className="inline-drawer">
                      <summary className="inline-drawer__summary">
                        Architecture, specs &amp; pipeline
                      </summary>
                      <div className="inline-drawer__content">
                        <div>
                          <p className="micro-label micro-label--light">Problem</p>
                          <p className="drawer-text">{project.problem}</p>
                        </div>

                        <div>
                          <p className="micro-label micro-label--light">Outcomes</p>
                          <ul className="outcome-list outcome-list--light">
                            {project.outcomes.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="micro-label micro-label--light">Specifications</p>
                          <dl className="light-specs">
                            {project.specs.map((row) => (
                              <div className="light-specs__row" key={row.term}>
                                <dt>{row.term}</dt>
                                <dd>{row.value}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>

                        <div>
                          <p className="micro-label micro-label--light">Pipeline</p>
                          <ol className="pipeline-strip pipeline-strip--light">
                            {project.pipeline.map((step, stepIdx) => (
                              <li key={step} className="pipeline-strip__item">
                                <span>{step}</span>
                                {stepIdx < project.pipeline.length - 1 && (
                                  <span className="pipeline-strip__arrow" aria-hidden="true">
                                    →
                                  </span>
                                )}
                              </li>
                            ))}
                          </ol>
                        </div>

                        <ul className="chip-row" aria-label="Technologies">
                          {project.techStack.map((tech) => (
                            <li className="chip chip--light" key={tech}>
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Tier B: Compact Research, ETL & Firmware Ledger (Auto-hidden when 0 matches) */}
        {filteredLedger.length > 0 && (
          <div className="tier-block">
            <div className="tier-head">
              <h3 className="tier-title">Research, ETL &amp; Firmware Ledger</h3>
              <span className="tier-meta">
                {filteredLedger.length} {filteredLedger.length === 1 ? 'repository' : 'repositories'}
              </span>
            </div>

            <div className="ledger">
              {filteredLedger.map((project) => (
                <article className="ledger-row" key={project.id}>
                  <div className="ledger-row__main">
                    <div className="ledger-row__meta">
                      <span className="ledger-row__cat">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.primaryLanguage}</span>
                      <span className="ledger-row__metric">
                        {project.keyMetric} — {project.keyMetricUnit}
                      </span>
                    </div>

                    <h4 className="ledger-row__title">{project.title}</h4>
                    <p className="ledger-row__summary">{project.summary}</p>
                  </div>

                  <div className="ledger-row__controls">
                    <a
                      className="pill-sm pill-sm--outline"
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.repoIsProfileOnly ? 'GitHub profile ↗' : 'GitHub repository ↗'}
                    </a>
                  </div>

                  <details className="inline-drawer inline-drawer--full">
                    <summary className="inline-drawer__summary">
                      Technical details &amp; pipeline
                    </summary>
                    <div className="inline-drawer__grid">
                      <div className="inline-drawer__col">
                        <div>
                          <p className="micro-label micro-label--light">Problem</p>
                          <p className="drawer-text">{project.problem}</p>
                        </div>
                        <div>
                          <p className="micro-label micro-label--light">Outcomes</p>
                          <ul className="outcome-list outcome-list--light">
                            {project.outcomes.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="inline-drawer__col">
                        <div>
                          <p className="micro-label micro-label--light">Specifications</p>
                          <dl className="light-specs">
                            {project.specs.map((row) => (
                              <div className="light-specs__row" key={row.term}>
                                <dt>{row.term}</dt>
                                <dd>{row.value}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                        <div>
                          <p className="micro-label micro-label--light">Pipeline</p>
                          <ol className="pipeline-strip pipeline-strip--light">
                            {project.pipeline.map((step, stepIdx) => (
                              <li key={step} className="pipeline-strip__item">
                                <span>{step}</span>
                                {stepIdx < project.pipeline.length - 1 && (
                                  <span className="pipeline-strip__arrow" aria-hidden="true">
                                    →
                                  </span>
                                )}
                              </li>
                            ))}
                          </ol>
                        </div>
                        <ul className="chip-row" aria-label="Technologies">
                          {project.techStack.map((tech) => (
                            <li className="chip chip--light" key={tech}>
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </details>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
