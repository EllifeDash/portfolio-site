# AGENTS.md

Instructions for AI agents working in this repository.

## Read first

1. `plan_decisions.txt` — the authoritative redesign brief (goal, rules, phase requirements). Never contradict it.
2. `REDESIGN-PLAN.md` — live completion status. **Update it whenever work completes or a decision changes.**

## Golden rules

- **One phase at a time.** Finish a phase, run every gate, update `REDESIGN-PLAN.md`, present the result, and **wait for Abdullah's approval** before starting the next phase.
- **Never invent facts.** No metrics, testimonials, clients, or experience. If a fact is missing, leave the section out and list it in the report. No visible placeholders.
- **Keep the stack and all existing URLs.** No framework swaps, no route removals. (`resume_.docx` and `og.svg` still exist in `public/` specifically so old URLs don't 404.)
- **Ask before assuming assets.** Final OG image, hero portrait, and project screenshots are pending from Abdullah. Leave placeholders as-is; don't generate stand-ins.
- **Out of scope for now:** ads, email opt-in, lead magnets.

## Commands

```bash
npm run build      # expect "26 page(s) built" + "Complete!"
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
- **Content store resets after an `astro.config.mjs` change** — the next build may transiently report 22 pages instead of 26. Rebuild once more; it recovers.
- **MDX inherits markdown config** (`extendMarkdownConfig: true`), so rehype plugins apply to `.mdx` too.
- **Dark-theme tokens are contrast-tuned.** `--primary: #7d8cff` and `--primary-ink: #161412` in `src/styles/global.css`. The old `#5b6bff` / white failed WCAG AA (4.37:1 and 4.21:1). Do not revert.
- **Education is hidden by decision.** It remains in `src/data/profile.ts` but must not appear on any page or in JSON-LD (`alumniOf` was removed from `Base.astro`).
- **CMS Extension is private.** Filtered out of homepage and project listings, de-linked from blog content; its detail URL `/projects/cms-extension/` is retained (still in the sitemap — open decision on noindex). Do not expand or promote it.
- **Contact email is `contact@abdullahtayyab.dev` everywhere.** Never reintroduce `aeikay99@gmail.com`. (`hello@` is a future switch, only after Abdullah confirms the mailbox works.)
- **Timezone copy:** Abdullah is in Pakistan — `PKT (UTC+5)`. Connect states "Afternoons here (PKT, UTC+5) overlap with UK and European mornings." The Services FAQ keeps its timezone claim.
- **Sitemap** excludes `/admin` and `/one-view` (filter in `astro.config.mjs`).
- **CV links:** only `Abdullah-Tayyab-Resume_2026.pdf/.docx` are linked (on About). The old `resume_.docx` stays on disk so its URL keeps working.
- **`public/og.svg` is unreferenced** but still shipped (open decision on deletion). All OG/Twitter tags point at `/og.png` (temporary 1200×630 placeholder); four blog posts intentionally keep their own thumbnails.
- **Blog posts still mention education/CMS** in prose (de-linked only). Abdullah plans to delete all old blogs and start fresh — don't polish that copy.
- **Third-party caveat:** the Google "Preferred Source" widget is keyboard-focusable with `outline: none` (Google's styling). Out of scope.

## Current phase

Phase 1 (Fixes) ✅ and Phase 2 (Message and navigation) ✅ — **complete, awaiting approval for Phase 3 (Work and case studies, blocked on screenshots from Abdullah).** See `REDESIGN-PLAN.md` for the live checklist and gate results.
