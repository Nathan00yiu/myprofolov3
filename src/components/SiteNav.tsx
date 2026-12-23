import { IDENTITY } from '../data/portfolio';

export function SiteNav() {
  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <a className="site-nav__brand" href="#top" aria-label={`${IDENTITY.name} — Home`}>
          <span className="site-nav__dot" aria-hidden="true" />
          <span className="site-nav__name">{IDENTITY.name}</span>
          <span className="site-nav__meta">
            {IDENTITY.affiliation} · {IDENTITY.location}
          </span>
        </a>

        <nav className="site-nav__links" aria-label="Primary navigation">
          <a className="site-nav__link" href="#work">
            Featured
          </a>
          <a className="site-nav__link" href="#projects">
            Projects
          </a>
          <a className="site-nav__link" href="#background">
            Background
          </a>
          <a className="site-nav__link" href="#skills">
            Skills
          </a>
          <a
            className="site-nav__link"
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a className="site-nav__cta" href="#contact">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
