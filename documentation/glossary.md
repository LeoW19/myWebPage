# Glossary

Plain-language explanations of terms that came up while building this project.

## React

A JavaScript library for building user interfaces out of reusable components.
It's a library, not a full framework — it only handles rendering UI, not routing,
builds, or servers. Every component in this project (`Navbar`, `Hero`, `AboutPage`, ...)
is a React component, written in JSX/TSX.

## Next.js

A framework built on top of React. It adds the things React itself doesn't provide:
routing (the `app/` folder structure), server-side rendering / static generation,
API routes, and its own CLI/build tooling. This project uses Next.js rather than a
plain React setup — see [SSR](#ssr-server-side-rendering) / [SSG](#ssg-static-site-generation)
below for why.

## Create React App (CRA)

A different, older way of scaffolding a React project (now deprecated by Meta). CRA
gives you a plain client-rendered React SPA with its own CLI conventions —
notably, `npm start` boots a local dev server. **This project is not CRA** — it's
Next.js, whose `npm start` behaves differently (see [README.md](../README.md)).
This is the source of the "why doesn't `npm start` start a dev server" confusion.

## SPA (Single-Page Application)

A web app that loads a single HTML page once, then uses JavaScript to swap out
content as the user navigates, instead of requesting a fresh HTML page from the
server for every click. Classic CRA apps are SPAs.

## CSR (Client-Side Rendering)

The default rendering mode of a plain React SPA. The server sends back a nearly
empty HTML shell (e.g. `<div id="root"></div>`) plus a JavaScript bundle; the
*browser* has to download and execute that JS before any real content appears.
Downside: crawlers or bots that don't execute JS well see an empty page.

## SSR (Server-Side Rendering)

The server runs the React components **per request** and sends back fully-formed
HTML with the actual content already in it. A crawler, a slow connection, or a
link-preview bot (Slack/WhatsApp/LinkedIn) gets real content immediately, without
needing to run any JavaScript first.

## SSG (Static Site Generation)

Like SSR, but done **once at build time** instead of on every request. The result
is plain static HTML files that can be served instantly (e.g. from a CDN) — the
fastest option, and just as SEO-friendly, since the content is already baked in
before anyone visits. Confirmed via `npm run build`: every page in this project is
pre-rendered this way (marked `○ (Static)` or `● (SSG)` in the build output) — see
[`tests/verification.md`](../tests/verification.md).

## SEO (Search Engine Optimization)

Techniques that help search engines (Google, Bing, ...) find, understand, and rank
your pages, so people searching for relevant terms actually land on the site. Content
and keywords are part of it, but a major technical part is simply: *can the crawler
read the page's content at all?* This is exactly what SSR/SSG solve, compared to
CSR.
