# Introduction

This will be my webpage

## Getting Started

This is a **Next.js** project, not Create React App — `npm start` behaves differently
than the default React docs describe. `npm start` runs a **production** server and
requires a build first; it does *not* start a dev server.

**Local development** (hot-reloading dev server on `http://localhost:3000`):

```bash
npm install
npm run dev
```

**Production build** (what `npm start` actually expects):

```bash
npm install
npm run build
npm start
```

See [`tests/verification.md`](tests/verification.md) for the full set of checks
(type-check, lint, build, and route smoke tests) and how to point them at a live
deployment instead of localhost.

## Documentation

- [`documentation/REQUIREMENTS.md`](documentation/REQUIREMENTS.md) — technical decisions,
  design overview, and architecture for this project.
- [`documentation/glossary.md`](documentation/glossary.md) — plain-language explanations
  of terms used throughout (Next.js vs. React vs. CRA, SSR/SSG/CSR, SEO, ...).
