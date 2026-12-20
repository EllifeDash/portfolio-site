# abdullahtayyab.dev

Personal site and portfolio of Abdullah Tayyab — full-stack developer (web apps, desktop tools, browser extensions). Built to turn visitors into freelance conversations.

**Live:** https://abdullahtayyab.dev

## Stack

| Layer | Choice |
|---|---|
| Framework | [Astro 5](https://astro.build) — static output (`output: "static"`) |
| Content | Astro Content Collections (`src/content.config.ts`): `blog` (md/mdx), `projects` (md), `services` (md) |
| Styling | Single plain-CSS design system: `src/styles/global.css` (light/dark themes via `[data-theme="dark"]` tokens) |
| Fonts | Satoshi (headings), Lora (body/serif, articles), JetBrains Mono (code) |
| CMS | Decap CMS at `/admin` (GitHub backend) — blog editing in the browser |
| Comments | `/api/comments` serverless function (Vercel-style, `api/comments.js`) backed by Upstash Redis, in-memory fallback for local dev |
| SEO | `@astrojs/sitemap`, JSON-LD (`WebSite` + `Person`), OG/Twitter tags in `src/layouts/Base.astro` |

No test suite — quality gates are manual browser checks, documented in `AGENTS.md`.

## Commands

```bash
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static build → dist/  (expect "26 page(s) built")
npm run preview   # serve dist/ at http://localhost:4321
```

## Project structure

```
astro.config.mjs        # sitemap filters, MDX, rehypeImageAttrs (lazy + dimensions)
src/
  config.ts             # site name/domain, nav + footer links
  content.config.ts     # collection schemas
  data/profile.ts       # personal data: email, socials, timezone, experience copy
  layouts/Base.astro    # <head>, OG/Twitter tags, JSON-LD, theme toggle
  pages/                # index, about, services, experience, projects, blog, connect,
                        # now, ideas, friends, one-view, 404
  components/           # SocialLinks, PostCard, ProjectCard, ServiceCard, Reading, Callout, Figure
  styles/global.css     # design tokens + all component styles
  assets/               # unpublished image masters (OG card, hero portrait)
api/comments.js         # comments endpoint (Upstash Redis / memory fallback)
public/
  admin/                # Decap CMS
  og.png                # 1200×630 social card (final branded card)
  assets/               # images, CV (Abdullah-Tayyab-Resume_2026.pdf/.docx), portrait-hero-{1200,600}.webp
```

## Content editing

- **Blog:** `src/content/blog/*.md|mdx` or `/admin` (Decap). Frontmatter schema: `title`, `description`, `pubDate`, `tags`, `draft`, optional `image`, `series`, `part`.
- **Projects:** `src/content/projects/*.md`. Frontmatter: `title`, `summary`, `role`, `status`, `stack`, optional `liveUrl`, `repoUrl`, `order`.
- **Services:** `src/content/services/*.md`.
- **Personal info (email, socials, experience):** `src/data/profile.ts`.

Images referenced in markdown get `loading="lazy" decoding="async"` and `width`/`height` automatically at build time by the `rehypeImageAttrs` plugin in `astro.config.mjs` — no manual attributes needed. `.prose img { height: auto }` must stay in `global.css` so those attributes don't stretch images; long inline code is kept inside the column with `overflow-wrap: anywhere`.

## Deployment

Static build to `dist/`. Two configs exist:

- `netlify.toml` — build command `npm run build`, publish `dist`.
- `vercel.json` — `trailingSlash: true`, redirects `/sitemap.xml` → `/sitemap-index.xml`. The comments API runs as a Vercel function; it needs `KV_REST_API_URL` + `KV_REST_API_TOKEN` (Upstash) in production.

## Redesign in progress

- **Brief (source of truth):** `plan_decisions.txt` — phased plan, rules, and content requirements.
- **Live status:** `REDESIGN-PLAN.md` — completion tracking for each phase, open decisions, and pending assets.

Quality gates that every phase must pass: 360px width, keyboard navigation, light + dark themes, WCAG AA contrast, compressed/lazy images below the fold, throttled-mobile test, page-weight report.
