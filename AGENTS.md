# AGENTS.md

Instructions for AI agents working in this repository.

## Read first

1. `plan_decisions.txt` — the authoritative redesign brief (goal, rules, phase requirements). Never contradict it.
2. `REDESIGN-PLAN.md` — live completion status. **Update it whenever work completes or a decision changes.**

## Golden rules

- **One phase at a time.** Finish a phase, run every gate, update `REDESIGN-PLAN.md`, present the result, and **wait for Abdullah's approval** before starting the next phase.
- **Never invent facts.** No metrics, testimonials, clients, or experience. If a fact is missing, leave the section out and list it in the report. No visible placeholders.
- **Keep the stack and all existing URLs.** No framework swaps, no route removals. (`resume_.docx` still exists in `public/assets/` so its old URL doesn't 404; `public/og.svg` was deleted by Abdullah's decision on 2026-12-20, and `/projects/cms-extension/` became a redirect so its URL still resolves.)
- **Ask before assuming assets.** Project screenshots (Aafiyat, Nankana) were supplied and processed on 2026-12-20 (see `public/assets/`). The OG card, hero portrait and Aafiyat cover masters live in `src/assets/` and are only copied into `dist/` in their final web form (`public/og.png`, `public/assets/aafiyat-cover.webp`). Don't generate stand-ins.
- **Out of scope for now:** ads, email opt-in, lead magnets.

## Commands

```bash
npm run build      # expect "25 page(s) built" + "Complete!"
npm run preview    # serves dist/ at http://localhost:4321
npm run dev        # dev server (same port)
```

Only edit sources — never edit `dist/` (build output) or `.astro/` (generated).

## Quality gates (run for every phase)

All checks were established with the Chrome DevTools MCP tools (`emulate`, `navigate_page`, `evaluate_script`, `press_key`, `take_snapshot`):

| Gate | How to verify |
|---|---|
| 360px width | `emulate({viewport:"360x800x2,mobile,touch"})`, then per page: `document.documentElement.scrollWidth > clientWidth` must be false. Check home, about, connect, services, projects, experience, blog, now, aafiyat. |
| Keyboard | Tab through page: logical order, visible focus (`outline: solid 1.6px`). Mobile menu must open with Enter (`aria-expanded="true"`) and expose its links to Tab. |
| WCAG AA contrast | Walk text nodes, compute effective background by compositing ancestor `backgroundColor`, compare luminance ratios. Threshold 4.5 (3 for large text: ≥24px, or ≥18.66px + weight ≥700). Run on **both** themes, ≥6 pages each. Also check `.btn` elements explicitly (text color vs. own background). |
| Images | Content images must have `loading="lazy" decoding="async"` + intrinsic `width`/`height`, be below the fold at 360px, and be compressed (WebP ≈50–70 KB). |
| Throttled mobile | `emulate({networkConditions:"Fast 3G", cpuThrottlingRate:4})`, cold navigation, read FCP/DCL from `performance` entries. |
| Page weight | Sum `dist/` file sizes; also measure homepage first-load transfer. Report before/after per phase. |

After each build, also grep `dist/` for regressions relevant to the current phase (old emails, removed copy, broken links).

## Gotchas

- **"Duplicate id" build warning is benign.** Astro's glob loader emits it when a content file's digest changed since the last build ("later items overwrite earlier ones"). The store persists at `node_modules/.astro/data-store.json` (gitignored with `node_modules`). A clean rebuild with no file changes produces no warning. Don't chase it.
- **`rehypeImageAttrs` must be passed uninvoked** in `astro.config.mjs` (`rehypePlugins: [rehypeRaw, rehypeImageAttrs]`). unified calls it as an attacher; `rehypeImageAttrs()` crashes the build with `Cannot read properties of undefined (reading 'type')`.
- **Content store resets after an `astro.config.mjs` change** — the next build may transiently report fewer pages. Rebuild once more; it recovers.
- **MDX inherits markdown config** (`extendMarkdownConfig: true`), so rehype plugins apply to `.mdx` too.
- **Dark-theme tokens are contrast-tuned.** `--primary: #7d8cff` and `--primary-ink: #161412` in `src/styles/global.css`. The old `#5b6bff` / white failed WCAG AA (4.37:1 and 4.21:1). Do not revert.
- **Education is hidden by decision.** It remains in `src/data/profile.ts` but must not appear on any page or in JSON-LD (`alumniOf` was removed from `Base.astro`).
- **CMS Extension is unpublished by Abdullah's decision (2026-12-20).** No permission to publish: its content file was removed from `src/content/projects/`, and `/projects/cms-extension/` is kept alive as a `noindex` redirect to `/projects/` (Astro `redirects` in `astro.config.mjs`), excluded from the sitemap and linked from nowhere. Do not restore, expand, or re-publish it; the evasion/altered-records wording stays offline.
- **Contact email is `contact@abdullahtayyab.dev` everywhere** (mailbox confirmed working by Abdullah, 2026-12-20). Never reintroduce `aeikay99@gmail.com`; no `hello@` switch was requested.
- **Timezone copy:** Abdullah is in Pakistan — `PKT (UTC+5)`. Connect states "Afternoons here (PKT, UTC+5) overlap with UK and European mornings." The Services FAQ keeps its timezone claim.
- **Sitemap** excludes `/admin` and `/one-view` (filter in `astro.config.mjs`).
- **CV links:** only `Abdullah-Tayyab-Resume_2026.pdf/.docx` are linked (on About). The old `resume_.docx` stays on disk so its URL keeps working.
- **`public/og.svg` is gone (deleted 2026-12-20 by decision); `/og.svg` now 404s.** All OG/Twitter tags point at `/og.png` — the **final branded card** (1200×630, 145.8 KB, palette-encoded; wordmark "Abdullah Tayyab."). Four blog posts intentionally keep their own thumbnails.
- **Name and CTA copy.** `SITE.shortName` in `src/config.ts` drives the `<title>` suffix - currently "Abdullah Tayyab"; the hero lede and footer keep the full name. The header wordmark uses `SITE.brandName` ("Abdullah") plus the accent dot - **"Abdullah."**, requested by Abdullah on 2026-12-20 (the OG card's baked-in "Abdullah Tayyab." wordmark is unchanged). The secondary CTA is "Explore my work" on Home, Now, Friends and Services; `plan_decisions.txt` line 30 matches.
- **Aafiyat cover is the sign-in screen (supplied 2026-12-20).** The listing card and detail cover both use `public/assets/aafiyat-cover.webp` (1355x584, 10.3 KB; master at `src/assets/aafiyat-cover.png`), alt "Aafiyat sign-in screen with email and password fields". `public/assets/aafiyat-dashboard.webp` is still on disk but no longer referenced by any page; don't re-point the cover without Abdullah.
- **Home load scroll glide is deliberate (2026-12-20).** Inline script at the end of `src/pages/index.astro` (Home only — do not move it back to `Base.astro`; Abdullah explicitly asked for Home where the portrait lives). On load/reload it lowers the page so the **complete `.hero-portrait`** is visible: target ≥ portrait bottom + 32 px, capped so the portrait top stays below the sticky header and so no headline/lede/actions row is parked half-under the header (kept fully visible or pushed fully above, whichever still shows the whole portrait); floor is the first section's `padding-top − 24 px` capped at 96 px. It animates frame-by-frame with rAF + quintic smootherstep (1.08–2.0 s), temporarily sets `documentElement.style.scrollBehavior = "auto"` so CSS smooth scroll doesn't fight it, and returns to `""` when done. Skips URLs with a hash and pages already scrolled; wheel/touch/keydown cancel mid-flight; instant under `prefers-reduced-motion`. Headless measured targets (re-checked 2026-12-25 after the Phase 4 type scale): 96 px desktop ≥1024 wide, 128 px at 1366×620, 40 px at 820×1180 and 430×932, 191 px at 360×800 and 390×844, 364 px at 375×667; non-home pages stay at 0. Requested by Abdullah; don't remove or re-apply globally.
- **Image masters live in `src/assets/`** (`og-abdullah-tayyab.png`, `portrait-hero.png`, `aafiyat-cover.png`) so they are not published. Web copies live in `public/` - `og.png` for share tags, `assets/portrait-hero-{1200,600}.webp` for the hero, `assets/aafiyat-cover.webp` for the Aafiyat cover. Never point tags at the masters or at a versioned OG filename (social caches key off the URL).
- **Hero portrait treatment is deliberate.** The image fades into the page over its bottom 20% (`mask-image` linear ramp, solid to 80%), with a static radial halo behind it (`::before`, `color-mix` on `--primary` at 9%). The halo is an explicit, user-approved exception to the brief's no-gradients rule — don't remove it, and don't add other gradients. Widths are fluid: `min(34vw, 440px)` desktop / `min(78vw, 340px)` stacked; keep the `sizes` attribute in `src/pages/index.astro` in sync with those numbers or mobile will over-fetch the 1200w file.
- **Project copy facts are code-verified (2026-12-20 review).** Aafiyat: Windows desktop (summary/body + `operatingSystem: "Windows"`); claims cloud backup, not background sync — `server/services/cloudBackup.js` uploads the latest local backup to Supabase Storage and verifies it (Pro repositories read/write Supabase directly; the legacy sync plugin isn't the product path). Paid invoices are immutable with an explicit reversal path; keep the one engineering-decision line. Nankana: all three apps share one Supabase project — the public site (`nankana-home-care`) posts bookings and donor data, the admin portal (`nhc-admin-portal`) invokes the `admin-staff` Edge Function (service-role key server-side, never in the browser), and **MediAssist Pro (`EllifeDash/med_pwa_app`) does use Supabase** (`js/supabase.js`, `js/db.js`) with an IndexedDB cache and an offline visit queue that upserts on reconnect (`js/offline.js`). The old "MediAssist Pro is IndexedDB-only" note came from a stale `MediAssist-Pro/index.html` path and was wrong — don't restore it. n8n stays out of the Nankana copy. Both projects: max 6 bullets (Aafiyat 6, Nankana 4), one-sentence problem, one engineering-decision line, no Result sections; no new screenshots without Abdullah.
- **Phase 4 design system is deliberate (2026-12-25).** Sans-serif everywhere in the interface: Satoshi (`--font-heading` + `--font-body`, Fontshare weights 400/500/700/900 — there is no 600, use 700) is the only UI/body face; JetBrains Mono is for code/meta only, Dancing Script only for the footer signature. **Lora serif is article-only**: the Google Fonts Lora stylesheet is emitted only when `Base`/`Reading` gets `article` (blog `[slug].astro`), and `--font-serif` is applied only via `.article-prose` in blog post bodies — headings in articles stay sans. Don't re-add Lora to the global font link or to non-article prose. Accent `--primary` is reserved for actions and active states (primary buttons, nav CTA, links, current-page nav underline, hover/focus); eyebrows, labels, step numbers and timeline markers use `--text-secondary`. No glass/backdrop-filter (header is solid `--bg` + divider), no `--shadow`/`box-shadow` cards, no translateY lifts, no gradient other than the approved hero halo + portrait mask fades (built CSS should contain exactly those `gradient` occurrences). Hover feedback = border/title colour + 3 px arrow nudge (arrow nudge disabled under `prefers-reduced-motion`). Project listings use `ProjectRow.astro` (alternating large image + copy rows; `ProjectCard.astro` is gone); "How we'll work" uses shared `ProcessSteps.astro`; Services FAQ is a flat `.faq-list`. `--secondary` and `--shadow` tokens were removed — don't reintroduce them. `one-view` uses system sans.
- **Content images need `height: auto`.** `rehypeImageAttrs` adds `width`/`height` attributes; without `.prose img { height: auto }` the browser uses the height attribute literally and stretches thumbnails. Inline code also needs `overflow-wrap: anywhere` (`.prose :not(pre) > code`) or long tokens widen posts past 360 px.
- **Blog posts still mention education/CMS** in prose (de-linked only). Abdullah plans to delete all old blogs and start fresh — don't polish that copy.
- **Third-party caveat:** the Google "Preferred Source" widget is keyboard-focusable with `outline: none` (Google's styling). Out of scope.

## Current phase

Phase 1 (Fixes) ✅, Phase 2 (Message and navigation) ✅, Phase 3 (Work and case studies) ✅ approved 2026-12-20, and **Phase 4 (Visual design) ✅ approved 2026-12-25, committed & pushed to `origin/main` 2026-12-25**. All four phases of the brief are complete; nothing in-scope remains. Out of scope ("Not now"): ads, email opt-in, lead magnets. Open optional work lives in `REDESIGN-PLAN.md` → Known follow-ups (old blog rewrite by Abdullah, deploy of Phase 4, review notes for the separate `portfolio.abdullahtayyab.dev` site). **Next session (2026-12-26): website Content Strategy** — Abdullah asked to build it next session using the claude-blog suite (`/blog strategy`, v2.4.1 installed globally for OpenCode on 2026-12-25: skills in `~/.claude/skills`, `/blog` command, `blog-*` subagents, presentation extras). Don't start it or other optional work without Abdullah's go-ahead. See `REDESIGN-PLAN.md` for the live checklist and gate results.
