import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { IDENTITY } from '../data/portfolio';

export function ContactTerminal() {
  const prefersReducedMotion = useReducedMotion();
  const [copyStatus, setCopyStatus] = useState('');

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(IDENTITY.email).then(
        () => setCopyStatus(`Copied ${IDENTITY.email} to clipboard.`),
        () => setCopyStatus(`Copy unavailable — email: ${IDENTITY.email}`)
      );
    } else {
      setCopyStatus(`Email: ${IDENTITY.email}`);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="chapter chapter--dark chapter--terminal"
        aria-labelledby="contact-heading"
      >
        <div className="wrap">
          <motion.div
            className="contact-grid"
            initial={prefersReducedMotion ? false : { y: 14 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <p className="eyebrow eyebrow--dark">
                <span className="eyebrow__dot" aria-hidden="true" />
                Contact · {IDENTITY.location}
              </p>
              <h2 className="chapter-title chapter-title--dark" id="contact-heading">
                Open to AI engineering and research roles
              </h2>
              <p className="chapter-lead chapter-lead--dark">
                I work in {IDENTITY.location} ({IDENTITY.timezone}) as a Research Assistant in Data
                Science &amp; AI. Email me directly, give me a call, or browse my repositories on
                GitHub.
              </p>

              <div className="contact-actions">
                <a className="pill pill--primary" href={`mailto:${IDENTITY.email}`}>
                  Email Nathan
                </a>
                <button type="button" className="pill pill--outline" onClick={handleCopyEmail}>
                  Copy email address
                </button>
              </div>
              <p className="copy-status" aria-live="polite">
                {copyStatus}
              </p>
            </div>

            <dl className="contact-facts" aria-label="Direct contact channels">
              <div className="contact-facts__row">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${IDENTITY.email}`}>{IDENTITY.email}</a>
                </dd>
              </div>
              <div className="contact-facts__row">
                <dt>Phone</dt>
                <dd>
                  <a href={IDENTITY.phoneHref}>{IDENTITY.phone}</a>
                </dd>
              </div>
              <div className="contact-facts__row">
                <dt>GitHub</dt>
                <dd>
                  <a href={IDENTITY.githubUrl} target="_blank" rel="noopener noreferrer">
                    github.com/{IDENTITY.githubHandle} ↗
                  </a>
                </dd>
              </div>
              <div className="contact-facts__row">
                <dt>Location</dt>
                <dd className="contact-facts__static">
                  {IDENTITY.location} · {IDENTITY.timezone}
                </dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap site-footer__inner">
          <p className="site-footer__copy">
            {IDENTITY.name} · {IDENTITY.role} · {IDENTITY.location} ({IDENTITY.timezone})
          </p>
          <div className="site-footer__links">
            <a href={IDENTITY.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
