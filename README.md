# Kshithij Rai K — Portfolio

An original, interactive portfolio built with React, TypeScript, Vite, Three.js
(React Three Fiber) and GSAP. Built as a **new, standalone project** — it does
not touch or replace any existing site.

Design reference: the *quality bar* — 3D-first hero, scroll-driven storytelling,
premium motion — was informed by studying `Rikinshah787/3d-creative-portfolio-AI`
and its live site, but every visual asset, component, the 3D "AI Core" hero
concept, copy, and code here is original to this project.

## Stack

- React 18 + TypeScript + Vite
- Three.js / @react-three/fiber for the hero's 3D "AI Core" scene
- GSAP + ScrollTrigger for scroll-driven reveals and the journey timeline
- Plain CSS with a small custom-property design-token system (no CSS framework)
- react-icons for iconography

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## Before you ship

Two files are intentionally **not** included — placeholders would be worse
than clearly missing files:

1. **Resume PDF** — see `public/resume/README.md`. Drop your PDF at
   `public/resume/Kshithij_Rai_K_Resume.pdf` and the existing Download/View
   buttons will work with no code changes.
2. **Social preview image** — see `public/images/README.md`. Optional; add
   `public/images/og-cover.png` (1200×630) for link previews on socials.

## Build & deploy

```bash
npm run build      # type-checks with tsc -b, then builds to dist/
npm run preview    # serve the production build locally
```

`vite.config.ts` uses `base: './'` (relative asset paths), so the same build
output works unmodified on:

- **GitHub Pages** — build, then publish the `dist/` folder (e.g. via the
  `gh-pages` package or a GitHub Actions workflow) to a project page or a
  custom domain.
- **Vercel** — import the repo; framework preset "Vite", build command
  `npm run build`, output directory `dist`. No extra config needed.
- **Localhost** — `npm run preview` after building.

## Project structure

```
src/
  components/   Section components (Hero, About, Projects, ...) + their CSS
  three/        The 3D "AI Core" hero scene and its lightweight CSS fallback
  data/         profile.ts — single source of truth for all personal content
  hooks/        useScrollReveal (GSAP), useIsCompactViewport
  styles/       global.css — design tokens, resets, shared utility classes
public/
  resume/       Put your resume PDF here (see README.md inside)
  images/       Put og-cover.png here (see README.md inside)
```

To update content later (new project, new role, updated stats), edit
`src/data/profile.ts` — the components read from it directly.

## Performance & accessibility notes

- The 3D hero is lazy-loaded (`React.lazy` + `Suspense`) and swapped for a
  CSS-only fallback on small viewports and when `prefers-reduced-motion` is
  set, so mobile never pays for a WebGL canvas it doesn't need.
- All animations respect `prefers-reduced-motion`.
- Semantic landmarks, visible focus states, and alt/aria labels are used
  throughout; the contact "form" never fakes a success state — it opens a
  real pre-filled email draft.

## A note on this build environment

This project was generated in a sandboxed environment without internet
access, so `npm install` / `npm run build` could not be run here to verify
a clean compile. Please run `npm install && npm run build` locally as your
first step, and treat any TypeScript/build errors that surface as the next
thing to fix — the code has been written carefully but hasn't been
compiler-verified in this session.
