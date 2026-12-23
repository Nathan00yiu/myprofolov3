import { motion, useReducedMotion } from 'motion/react';
import {
  CAPABILITY_DOMAINS,
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  LANGUAGES,
} from '../data/portfolio';

export function BackgroundAndSkills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Chapter 4A: Bio, Credentials & Experience (Archival Light — zero fake portrait card) */}
      <section
        id="background"
        className="chapter chapter--light chapter--hairline-top"
        aria-labelledby="background-heading"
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
              Background &amp; Credentials
            </p>
            <h2 className="chapter-title chapter-title--light" id="background-heading">
              Research experience and academic training
            </h2>
          </motion.div>

          <div className="background-grid">
            {/* Left Column: Bio + Structured Credentials Plate */}
            <div className="bio-col">
              <div className="bio-paragraphs">
                {IDENTITY.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="credentials-plate">
                <div className="credentials-plate__group">
                  <p className="micro-label micro-label--light">Education</p>
                  <ul className="edu-list">
                    {EDUCATION.map((item) => (
                      <li className="edu-item" key={item.degree}>
                        <p className="edu-item__degree">{item.degree}</p>
                        <p className="edu-item__meta">
                          {item.institution} · {item.status}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="credentials-plate__group credentials-plate__group--split">
                  <div>
                    <p className="micro-label micro-label--light">Languages</p>
                    <dl className="lang-grid">
                      {LANGUAGES.map((lang) => (
                        <div className="lang-item" key={lang.name}>
                          <dt>{lang.name}</dt>
                          <dd>{lang.level}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div>
                    <p className="micro-label micro-label--light">Base</p>
                    <p className="base-value">
                      {IDENTITY.location} · {IDENTITY.timezone}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: HKMU Research Assistant Experience */}
            <div className="exp-col">
              {EXPERIENCE.map((item) => (
                <article className="exp-card" key={item.role} aria-labelledby="exp-hkmu">
                  <p className="exp-card__period">
                    {item.period} · {item.location}
                  </p>
                  <h3 className="exp-card__role" id="exp-hkmu">
                    {item.role}
                  </h3>
                  <p className="exp-card__org">{item.organization}</p>
                  <p className="exp-card__summary">{item.summary}</p>

                  <ul className="outcome-list outcome-list--light">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <ul className="chip-row" aria-label="Role focus areas">
                    {item.focusAreas.map((area) => (
                      <li className="chip chip--light" key={area}>
                        {area}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 4B: Technical Capabilities Matrix (01–05 Hairline Ledger) */}
      <section
        id="skills"
        className="chapter chapter--light chapter--hairline-top"
        aria-labelledby="skills-heading"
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
              Technical Capabilities
            </p>
            <h2 className="chapter-title chapter-title--light" id="skills-heading">
              Five technical domains from vision models to firmware
            </h2>
            <p className="chapter-lead chapter-lead--light">
              The tools and engineering stack I reach for across PyTorch experiments, data
              pipelines, browser apps, and AVR microcontrollers.
            </p>
          </motion.div>

          <ol className="capability-matrix">
            {CAPABILITY_DOMAINS.map((domain) => (
              <li className="capability-row" key={domain.index}>
                <div className="capability-row__intro">
                  <span className="capability-row__index">{domain.index}</span>
                  <h3 className="capability-row__title">{domain.title}</h3>
                  <p className="capability-row__desc">{domain.description}</p>
                </div>
                <ul className="capability-row__skills" aria-label={`${domain.title} skills`}>
                  {domain.skills.map((skill) => (
                    <li className="chip chip--light" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
