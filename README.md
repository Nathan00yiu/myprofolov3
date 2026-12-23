# Nathan Lam — Personal Portfolio

**Live Site:** https://nathan00yiu.github.io/myprofolov3/

Personal engineering portfolio for **Nathan Lam** (AI Engineer & Research Assistant at Hong Kong Metropolitan University), built with React 19, TypeScript, Vite 6, and `motion/react`.

The site documents **13 public repositories** across multimodal vision-language AI, client-side SQLite analytics, offline browser apps, 3D WebGL, and AVR microcontroller firmware.

---

## Architecture & Visual System

The interface follows a **Dark Cinema / Archival Light** polarity rhythm (`Latent Bench` token system):

- **Dark Cinema (`#07080A`):** Hero scroll-choreographed Latent Bench viewport, two stacked Featured Systems dossiers, and the closing Contact Terminal.
- **Archival Stone (`#F3F2EE`):** Single hard dark-to-light transition into the filterable 11-project index (live interactive cards + compact engineering ledger), HKMU/PolyU credentials, and a 5-domain capability matrix.
- **Color Tokens:** Inverted monochrome pills (`#F3F2EE` on dark, `#0A0B0E` on light), **Optical Jade** (`#20C997` / `#0B7A5C`) for telemetry and verified metrics, and **Calibration Vermilion** (`#FF5436`) limited to micro-status indicators.
- **Typography:** Self-hosted Latin WOFF2 subsets (`@fontsource/instrument-sans`, `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`) with `tabular-nums` on technical figures.

---

## Motion & Media Guardrails

- **Native Scroll Choreography:** The Hero uses a non-locking `175vh` sticky stage (`100svh` inner viewport, `overflow-x: clip`) animating strictly GPU-composited `transform` and `opacity` properties via `motion/react`. Manual tab clicks lock track selection so scroll progress never fights inspection.
- **Single-Decoder Video Slot (`ProjectVisual.tsx`):** Looping HappyWan preview videos (`vision-language-fusion.mp4` and `shadow-citadel.mp4`) use `preload="none"`, lightweight `.webp` posters, and a shared `IntersectionObserver` registry enforcing at most **one** active video decoder globally.
- **Accessibility:** Full `@media (prefers-reduced-motion: reduce)` support collapses sticky scroll choreography to a static layout and renders static `.webp` posters in place of looping video. Inline `<details>` drawers keep all project specs searchable via `Ctrl+F`.

---

## Project Structure

```text
.
├── index.html                      # Document metadata and SVG favicon links
├── package.json                    # Scripts and dependencies
├── public/
│   ├── cv/                         # One-page A4 HK CV (HTML source + print-ready PDF)
│   ├── favicon.svg                 # Custom NL monogram favicon
│   ├── previews/                   # 7 verified 1280x800 live GitHub Pages captures
│   └── videos/                     # 2 muted HappyWan MP4 loops + WebP posters
└── src/
    ├── main.tsx                    # Font imports and root mount
    ├── App.tsx                     # 5-chapter page layout
    ├── data/
    │   └── portfolio.ts            # Typed identity, metrics, 13 projects, credentials, skills
    ├── components/
    │   ├── SiteNav.tsx             # Fixed 56px translucent navigation bar
    │   ├── Hero.tsx                # Scroll-choreographed Latent Bench hero & track tabs
    │   ├── FeaturedSystems.tsx     # Stacked flagship dossiers (Chapter 2)
    │   ├── ProjectIndex.tsx        # Domain filter bar, 7 live cards, 4-row ledger (Chapter 3)
    │   ├── ProjectVisual.tsx       # Single-decoder video, screenshot, and schematic plate frame
    │   ├── BackgroundAndSkills.tsx # Bio, HKMU/PolyU credentials, 01-05 skill matrix (Chapter 4)
    │   └── ContactTerminal.tsx     # Direct channels, clipboard copy, footer (Chapter 5)
    └── styles/
        ├── tokens.css              # Design tokens, base reset, reduced-motion rules
        ├── hero.css                # Navigation and Hero Latent Bench layout
        └── sections.css            # Chapters 2-5 responsive layouts
```

---

## Local Development

### Prerequisites

- Node.js 20+ and npm

### Commands

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:5173)
npm run dev

# Type-check and build production bundle into dist/
npm run build

# Preview production bundle locally (http://localhost:4173)
npm run preview
```

---

## Content Updates & Open Placeholders

All portfolio copy and media paths live in `src/data/portfolio.ts`. Items still optional or pending external assets:

- **Portrait photo:** Omitted cleanly until a real headshot is added.
- **External links:** LinkedIn profile URL, HKMU/PolyU graduation years, and direct Hugging Face Space URL for `vision-language-fusion`.
- **Shadow Citadel live URL:** `nathan00yiu.github.io/3dmodel_develop/` currently returns a GitHub Pages 404; the card links to the GitHub repository and displays its HappyWan ambient preview loop until Pages is re-enabled.
- **Standalone repos:** `Caltech-101` and `Microprocessor Control & Robotic Car Firmware` link to the GitHub profile until dedicated repository URLs are assigned.
