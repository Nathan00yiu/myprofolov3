import { motion, useReducedMotion } from 'motion/react';
import { FEATURED_PROJECTS } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

export function FeaturedSystems() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="work" className="chapter chapter--dark" aria-labelledby="featured-heading">
      <div className="wrap">
        <motion.div
          className="chapter-head"
          initial={prefersReducedMotion ? false : { y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow eyebrow--dark">
            <span className="eyebrow__dot" aria-hidden="true" />
            Selected Flagships
          </p>
          <h2 className="chapter-title chapter-title--dark" id="featured-heading">
            Featured engineering systems
          </h2>
          <p className="chapter-lead chapter-lead--dark">
            Two flagship builds: a reproducible PyTorch vision fusion pipeline and a static browser
            SQLite dashboard for Hong Kong hiring data.
          </p>
        </motion.div>

        <div className="featured-stack">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              className="dossier"
              aria-labelledby={`featured-${project.id}`}
              initial={prefersReducedMotion ? false : { y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="dossier__rim" aria-hidden="true" />

              <div className="dossier__narrative">
                <div className="dossier__meta">
                  <span className="dossier__index">0{idx + 1}</span>
                  <span className="dossier__cat">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.primaryLanguage}</span>
                </div>

                <h3 className="dossier__title" id={`featured-${project.id}`}>
                  {project.title}
                </h3>
                <p className="dossier__subtitle">{project.subtitle}</p>

                <div className="dossier__block">
                  <p className="micro-label micro-label--dark">Problem</p>
                  <p className="dossier__body">{project.problem}</p>
                </div>

                <div className="dossier__block">
                  <p className="micro-label micro-label--dark">Verified outcomes</p>
                  <ul className="outcome-list outcome-list--dark">
                    {project.outcomes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <ul className="chip-row" aria-label="Technologies used">
                  {project.techStack.map((tech) => (
                    <li className="chip chip--dark" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="dossier__actions">
                  {project.demoUrl ? (
                    <>
                      <a
                        className="pill pill--primary"
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.demoLabel ?? 'Live demo'} ↗
                      </a>
                      <a
                        className="pill pill--outline"
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub repository ↗
                      </a>
                    </>
                  ) : (
                    <a
                      className="pill pill--primary"
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub repository ↗
                    </a>
                  )}
                </div>
              </div>

              <aside className="dossier__plate" aria-label={`${project.title} technical plate`}>
                <ProjectVisual project={project} theme="dark" />

                <div className="plate-figure">
                  <span className="plate-figure__val">{project.keyMetric}</span>
                  <span className="plate-figure__unit">{project.keyMetricUnit}</span>
                </div>

                <dl className="plate-specs">
                  {project.specs.map((row) => (
                    <div className="plate-specs__row" key={row.term}>
                      <dt>{row.term}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div>
                  <p className="micro-label micro-label--dark">System pipeline</p>
                  <ol className="pipeline-strip pipeline-strip--dark">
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
              </aside>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
