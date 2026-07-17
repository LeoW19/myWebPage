# Personal Website — Requirements Document

Owner: Leo Wawrzyniak
Reference design: [roser.dev](https://roser.dev) (screenshots reviewed in `roserDev/`)
Status: draft v2 — open questions marked at the bottom

---

## 1. Technical Decisions

| Decision | Choice | Notes |
|---|---|---|
| Framework | **Next.js (App Router) + React + TypeScript** | Chosen over a plain Vite SPA so we get SSR/SSG for SEO, and API routes/server actions available if a backend is ever needed later. |
| Styling | **Tailwind CSS** | Utility-first, fast iteration, matches the clean/minimal look of the reference site. `shadcn/ui` can be layered in later if we need polished interactive primitives (e.g. theme toggle) without a full component-library dependency. |
| Language (code) | TypeScript throughout (components, config, content) | No JS files. |
| Package manager | npm (default) | Change if you have a preference (pnpm/yarn). |
| Hosting | **Localhost only for v1** (`npm run dev`) | Domain purchase and deployment (Vercel or otherwise) is a later-phase decision, not needed to build the site. |
| Theming | Light/dark mode toggle, dark as default | Matches reference site. |
| i18n (site language) | **Deferred.** Build v1 single-language in **German (DE)** (structure ready to add a locale layer / EN later, but no toggle/translation files yet). | The Impressum page is DE by nature anyway, so this aligns naturally. |
| Legal pages | Only **Impressum** — no Datenschutzerklärung or Haftungsausschluss. | Site has no forms, cookies, tracking, or logins, so there's no personal-data processing that would require a Datenschutzerklärung; the disclaimer page was dropped as unnecessary for a simple personal site. |
| Content strategy | **Lorem ipsum / placeholder content for v1.** All real copy (About text, project descriptions, hobby posts) comes in **v1.1**. v1's job is to get the structure, layout, and components right. | Placeholder images (e.g. solid-color blocks or free stock placeholders) stand in for the profile photo and any hobby photos until real assets are supplied. |
| Contact method | **`mailto:` link** to `leo.wawr@gmail.com` | No contact form, no email-sending backend needed. |
| GitHub link | **Dummy placeholder URL** (e.g. `https://github.com/your-handle`) | To be swapped for the real handle later. |
| Projects shown (v1) | **MDKU Demonstrator** and **Master's thesis** — text only, no media/demo links yet | Thesis code itself can't be published (NDA/Sperrklausel), but the topic can be described in text. |
| Hobbies page | **Public**, no auth, no hiding — a normal nav item. Structured like a **simple blog**: an index/listing page plus individual post pages, each post being text + photo(s). | Changed from the earlier "private/unlisted" idea — full visibility, just personal-interest content rather than professional content. |

---

## 2. Graphical Overview

Derived directly from the roser.dev screenshots you provided.

**Color palette**
- Background: near-black (`#0a0a0a`–`#111111`)
- Surface/card background: slightly lighter dark gray (`#18181b`–`#1f1f23`), rounded corners
- Accent: emerald/teal green (`~#10b981`) — primary buttons, icon badges, links
- Text: white for headings, muted gray for secondary/body text
- Secondary buttons: transparent background, thin light border ("ghost" style)

**Typography**
- Headings: bold, large, rounded geometric sans-serif (visually close to *Poppins*, *DM Sans*, or *Nunito* — needs a concrete Google Fonts pick during build)
- Body: regular-weight sans-serif, generous line height, muted gray tone for readability on dark background

**Layout patterns**
- Centered hero: circular avatar photo → bold greeting headline ("Hey, I'm ...") with a hand-wave emoji → subtitle paragraph → two CTA buttons (one solid/primary, one outlined/secondary)
- Below hero: 3-column highlight/feature cards (icon badge + title + short subtitle), used on the homepage to summarize role / focus area / community involvement
- Alternating section background shades (pure black vs. dark gray) to visually separate sections without hard borders
- Consistent rounded corners across avatar, cards, and buttons
- Generous vertical whitespace/padding between sections
- Hobbies/blog index reuses the same card pattern (image + title + short excerpt) in a grid; a blog post page reuses the About-page style (heading, meta row, body text, inline photos)

**Iconography**
- Simple line/outline icon style throughout (code brackets, palette, lightning bolt, location pin, briefcase, heart, mail, GitHub/LinkedIn glyphs)

**Navigation**
- Sticky top navbar: name/logo left, page links centered-right (About / Projects / CV / Hobbies / Contact), theme toggle icon on the far right (language switcher deferred until i18n is built)

**Footer**
- Multi-column dark footer: brand blurb + location + email + social icons | page navigation links | legal links (Imprint / Privacy / Disclaimer) | settings (theme toggle, cookie management)
- Bottom bar: copyright line + "Made with ❤️ in [city]" tagline

**Tone**
- Professional but personable — casual greeting copy paired with a serious, minimal visual system. Tech-forward, uncluttered.

---

## 3. Architectural Overview

### 3.1 Sitemap & linking

All pages are public and linked from the navbar/footer:

```
/                 Home — hero + highlight cards, CTAs link to /about and /contact
/about            Bio, quick facts (location, role, focus), "View My CV" card linking to /cv
/projects         Project grid/list (MDKU Demonstrator, Master's thesis)
/cv               CV viewer/download (PDF)
/hobbies          Blog-style index — grid of hobby posts (image + title + excerpt)
/hobbies/[slug]   Individual hobby post — heading, meta, body text, photos
/contact          mailto: link + social links (GitHub dummy link, LinkedIn)
/imprint          Impressum
```

Navbar links to About / Projects / CV / Hobbies / Contact. Footer duplicates the page nav and additionally hosts legal links and site settings (theme, cookies).

### 3.2 Project folder structure

Proposed structure for a standard Next.js (App Router) + TypeScript + Tailwind project:

```
my-webpage/
├── public/
│   └── images/              # static assets served as-is (favicon, og-image, hobby photos, profile photo)
│       ├── profile/
│       └── hobbies/
├── src/
│   ├── app/                          # App Router — one folder per route
│   │   ├── layout.tsx                 # root layout: <html>, ThemeProvider, Navbar, Footer
│   │   ├── page.tsx                   # / (Home)
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   └── page.tsx
│   │   ├── cv/
│   │   │   └── page.tsx
│   │   ├── hobbies/
│   │   │   ├── page.tsx               # blog index
│   │   │   └── [slug]/
│   │   │       └── page.tsx           # blog post detail
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   └── imprint/
│   │       └── page.tsx
│   ├── components/                   # shared, reusable UI pieces
│   │   ├── layout/                    # Navbar, Footer, ThemeToggle
│   │   ├── ui/                        # Button, Card, Badge, etc. (or shadcn/ui output)
│   │   └── sections/                  # Hero, HighlightCards, AboutCard, ProjectCard, PostCard
│   ├── content/                      # structured placeholder/real content, kept out of components
│   │   ├── projects.ts                # array of project entries (title, description, tags)
│   │   └── hobbies/                   # one .mdx file per blog post (frontmatter: title, date, excerpt, cover image)
│   │       └── example-post.mdx
│   ├── lib/                           # helpers (e.g. reading/parsing hobby MDX files, formatting dates)
│   └── styles/
│       └── globals.css                # Tailwind directives + any global CSS
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

**Where do images go?**
- Anything referenced directly by URL (profile photo, hobby post photos, favicon, CV PDF) → `public/images/...` (or `public/cv.pdf`), referenced in code as `/images/...`.
- Content-managed images tied to a specific hobby post live alongside that convention under `public/images/hobbies/<slug>/...` and are referenced from the post's MDX/frontmatter.

**Content modeling notes**
- `hobbies` posts as MDX files (frontmatter for title/date/excerpt/cover image, body as rich text) fits the "blog" mental model and keeps writing new posts to "add a file," no code changes.
- `projects` can stay a simple typed array in `content/projects.ts` since there's no need for per-project rich text yet (text-only, small number of entries).

---

## 4. Open Questions

All product-level decisions for v1 are now resolved. Remaining items are explicitly deferred, not blocking:

1. **Domain & hosting** — deferred by design; revisit once the site is built and content is real (v1.1+).
2. **Bilingual (DE/EN) toggle** — deferred; when picked back up, decide whether to use a routing-based approach (`/en/...`) or a library like `next-intl`.
