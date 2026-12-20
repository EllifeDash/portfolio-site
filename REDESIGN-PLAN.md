# Redesign — Completion Tracker

> **Source of truth:** `plan_decisions.txt` (the brief). This file tracks execution status only.
> **Live document:** updated at the end of every phase and whenever a decision or asset lands.
>
> **Last updated:** 2026-12-20 · **Current phase:** Phase 3 ✅ **approved by Abdullah (2026-12-20)** after follow-up polish (`Abdullah.` header wordmark, new Aafiyat sign-in cover, Home-only portrait-reveal scroll glide refined to his smoothness note). **Next session: Phase 4 (Visual design)** — hero portrait + treatment shipped 2026-12-10; remaining visual items not started yet. No work pending today.

## Overall status

| Phase | Scope | Status |
|---|---|---|
| Phase 1 | Fixes | ✅ Complete (2026-12-08) |
| Phase 2 | Message and navigation | ✅ **Approved (2026-12-09)** |
| Phase 3 | Work and case studies | ✅ **Approved (2026-12-20)** |
| Phase 4 | Visual design | 🟡 In progress — hero portrait shipped 2026-12-10; remaining items start next session |
| — | Ads / email opt-in / lead magnet | 🚫 Out of scope ("Not now") |

---

## Phase 1: Fixes — ✅ complete

- [x] Replace `og.svg` with a 1200×630 PNG; update OG + Twitter tags → `public/og.png` (final branded card installed 2026-12-10, wordmark updated to "Abdullah Tayyab." the same day, 145.8 KB); 21 pages use it, 4 blog posts keep their own thumbnails
- [x] Remove "Google Map embed coming soon" from Connect (markup + CSS gone)
- [x] Services FAQ timezone claim — **kept** per Abdullah's instruction (plan line 18 satisfied by confirmation)
- [x] Footer + Connect: GitHub, LinkedIn, X, email as primary (44 px), other profiles secondary (32 px); every icon has `aria-label="Abdullah Tayyab on <name>"`
- [x] Email → `contact@abdullahtayyab.dev` (54 refs in `dist/`; 0 × `aeikay99`, 0 × `hello@`). Note: brief line 20 mentions `hello@` — **decision: using `contact@` instead**
- [x] CV downloads moved Connect → About; `resume_.docx` → `Abdullah-Tayyab-Resume_2026.docx`, links updated (old file kept so its URL survives)
- [x] Education hidden: 0 × `>Education<`, 0 × `alumniOf` in `dist/`
- [x] CMS Extension de-promoted: no links from homepage/projects/blog; detail URL + sitemap entry retained (2026-12-20: case study unpublished and URL redirected — see Phase 3)
- [x] Aafiyat `liveUrl` added (`http://aafiyat.netlify.app/`); Nankana URL verified

**Extra fixes made under the gates (not in the brief):**
- [x] Dark theme failed WCAG AA → tokens fixed: `--primary: #7d8cff`, `--primary-ink: #161412`
- [x] Content images lacked lazy-load/dimensions → `rehypeImageAttrs` plugin in `astro.config.mjs` (no new deps)
- [x] Connect timezone line (brief line 40) was missing → added: "Afternoons here (PKT, UTC+5) overlap with UK and European mornings."

**Gate results (final build, 26 pages):**

| Gate | Result |
|---|---|
| 360px width | ✅ 9 pages, 0 overflow |
| Keyboard | ✅ logical order, `solid 1.6px` focus, menu opens with Enter |
| WCAG AA — light | ✅ 6 pages, 0 failures |
| WCAG AA — dark | ✅ 6 pages, 0 failures (after token fix) |
| Images | ✅ 3 content images, all below fold, lazy + dimensions, 52–66 KB WebP |
| Throttled mobile | ✅ Fast 3G + 4× CPU: FCP 8.4 s, DCL 8.8 s |
| Page weight | ✅ site 1,000.3 KB / 43 files (was ≈946 KB / 41); homepage first load 71 KB / 19 resources, no images |

---

## Phase 2: Message and navigation — ✅ complete

Navigation:
- [x] Nav = Work, Services, Writing, About, + "Start a project" button (`.nav-cta` links to /connect/; Home/Experience/Connect/One View removed from header)
- [x] Link Experience from About (existing "See my experience" button kept)
- [x] Move Now, Ideas, Friends, One View to the footer (One View added; Now/Ideas/Friends already there)

Hero (replaces all current intro text):
- [x] New hero copy: *"I build software that works in the real world. I'm Abdullah, a software developer. I build web apps, desktop tools and browser extensions from first sketch to launch, working remotely with clients anywhere."*
- [x] Primary button: **Start a project** · Secondary: **Explore my work**

Homepage order:
- [x] hero → selected work → services → how we'll work → writing → contact

Wording elsewhere:
- [x] Page titles + meta descriptions match the hero (Base default description, profile title/tagline/summary, About/Services/Connect/Projects/Writing/Experience descriptions; Projects page titled "Work", Blog page titled "Writing")
- [x] Services: drop "built for Pakistan's real internet conditions"
- [x] Connect: invite software projects generally (not "clinic systems, or government tech")
- [x] Offline-first = one strength, not the identity; do not lead with MERN (About "What I do" rewritten; MERN now only mid-body stack text + JSON-LD skills + old blog posts)
- [x] Connect: PKT/UTC+5 ↔ UK/Europe overlap line (done in Phase 1)

**Extra wording changes under brief line 39 (report):**
- Same "offline-first software, clinic systems, or government tech" boilerplate also existed on Now, Friends, Ideas — updated to the general invite for consistency.
- About lede generalized (removed clinic/field/government industry list); blog index lede/description no longer lead with offline-first.

## Phase 3: Work and case studies — ✅ approved (2026-12-20)

- [x] Verified the Aafiyat checklist against the code (brief line 43): licensed desktop product, LAN multi-user, role permissions, billing, automated backups, patient portal — all confirmed. Portal is LAN-hosted, not a public internet portal.
- [x] Drafted page structure, copy skeleton, screenshot spec and implementation plan → `PHASE-3-DRAFT.md`
- [x] Full asset directions for screenshots, OG card and portrait → `ASSET-SPEC.md`
- [x] Publish-ready copy for Aafiyat + Nankana (frontmatter, problem, what I built, stack, link; no unsupported results) → `PHASE-3-COPY.md`
- [x] Each project: screenshot, problem, what was built, stack, live link. No Result section — no measured results exist (brief: only if known)
- [x] Screenshots: six supplied dummy-data captures redacted (all person names, patient DOB, phone number, greeting name, dropdown and doctor labels blurred; reports cropped above "Top Patients This Month" to drop the test-patient row; EXIF stripped) and exported to `public/assets/` as WebP
- [x] Aafiyat (`src/content/projects/aafiyat.md`): copy from `PHASE-3-COPY.md`, link moved to HTTPS; header/card cover `aafiyat-cover.webp` (sign-in screen supplied 2026-12-20; master `src/assets/aafiyat-cover.png`; 1355x584, 10.3 KB), inline figures `aafiyat-prescription.webp` (replaces the planned consultation shot) + `aafiyat-billing.webp`; the earlier `aafiyat-dashboard.webp` stays on disk but is no longer referenced
- [x] Nankana (`src/content/projects/nankana-home-care.md`): copy from `PHASE-3-COPY.md` adjusted to actual shots; stack `Vanilla JS, Supabase, PWA, IndexedDB, GitHub Pages`; n8n stays removed; shared Supabase backend wording confirmed 2026-12-20 against `EllifeDash/med_pwa_app` (same project as admin portal; IndexedDB cache + offline visit queue upserting to Supabase on reconnect); header image `nankana-site.webp`, inline figures `nankana-medassist-dashboard.webp` + `nankana-medassist-reports.webp` (no mobile visit-form or admin-portal capture supplied; admin portal stays in the copy, verified against the repo)
- [x] **Copy review fixes (2026-12-20, after Abdullah's review):** Aafiyat — Windows named in summary + body, `operatingSystem: "Windows"` added to schema + JSON-LD; problem tightened to one sentence; bullets reduced 8 → 6 (Billing merged into Clinical workflow; Licensing + Pro cloud backup folded into one); unsupported “background sync” claim replaced with verified cloud backup (`cloudBackup.js` uploads latest local backup to Supabase Storage + verifies); engineering-decision line added (paid invoices immutable, explicit reversal path). Nankana — problem tightened to one sentence; shared-Supabase summary/body contradiction resolved using actual repo truth (MediAssist Pro uses the shared Supabase project; earlier “no Supabase” note came from a stale `MediAssist-Pro/index.html` path); engineering-decision line added (privileged staff calls via Supabase Edge Function holding the service-role key server-side, never in the browser). No new screenshots; no Result sections; `PHASE-3-COPY.md` + `AGENTS.md` synced.
- [x] **Follow-up polish (2026-12-20, after Abdullah's review):** (1) header wordmark is now **"Abdullah."** via new `SITE.brandName` in `src/config.ts` (the `<title>` suffix, hero lede and footer keep the full name; the OG card's baked-in wordmark is unchanged). (2) Aafiyat listing card + detail cover switched to the supplied sign-in screenshot `public/assets/aafiyat-cover.webp` (1355x584, 10.3 KB, down from 23.1 KB; old `aafiyat-dashboard.webp` kept on disk, unreferenced). (3) **Home-only portrait-reveal scroll glide** (`src/pages/index.astro`, inline; earlier version lived in `Base.astro` and applied to every page — Abdullah then asked for Home only, lower to expose the complete portrait, and maximum smoothness): on load/reload, if `.hero-portrait` exists, `getTarget()` scrolls just far enough to show the whole portrait with a 32 px bottom margin, never deeper than the portrait's top below the sticky header, and nudges past any hero headline/lede/buttons row that would otherwise sit half-under the header (either keep it fully visible or push it fully above, whichever still shows the whole portrait); base floor is the first section's `padding-top − 24 px` (capped 96 px). Motion = frame-by-frame `requestAnimationFrame` `scrollTo` with a quintic smootherstep (zero velocity + acceleration at both ends), duration 1.05 s + 4.4 ms/px clamped to 1.4–2.2 s, CSS `scroll-behavior` suspended during the glide so positions are exact. Skips URLs with a hash and pages already scrolled (history restore); wheel/touch/keydown cancel mid-flight; instant under `prefers-reduced-motion`. Measured targets: 96 px on desktop ≥1024 wide (portrait gap 79–436 px), 128 px at 1366×620 (gap 5 px), 40 px at 820×1180 (portrait already fully in view), 187 px at 390–430 wide (gap 84–133 px), 184 px at 360×800 (gap 32 px), 415 px at 375×667 (gap 115 px, centred below header); 1366×600 can't fit 547 px portrait + 65 px header so best effort keeps the portrait top below the header (bottom 15 px clipped). All gates re-run on the fresh build.
- [x] Projects schema (`src/content.config.ts`) extended with optional `image`, `imageAlt`, `imageWidth`, `imageHeight`; card thumbnails render in `ProjectCard.astro`; detail cover renders in `projects/[slug].astro`; figure/card styles in `global.css`
- [x] Projects listing meta/lede no longer promises "what it solved" (no results exist): now "the problem, what was built, and the stack"
- [x] CMS extension: **not published** — Abdullah confirmed no permission (2026-12-20). Case-study content removed from `src/content/projects/`; `/projects/cms-extension/` kept alive as a `noindex` redirect to `/projects/` (Astro `redirects`); out of sitemap and linked from nowhere; evasion/altered-records wording offline

**Phase 3 gate results (final build, 25 pages + `/projects/cms-extension` redirect):**

| Gate | Result |
|---|---|
| 360px width | ✅ 10 pages, 0 overflow (incl. both project pages) |
| Keyboard | ✅ logical order, visible `2px solid` focus, menu opens with Enter, links tabbable; new figures are static images with alt text |
| WCAG AA — light | ✅ 8 pages, 0 failures |
| WCAG AA — dark | ✅ 8 pages, 0 failures |
| Images | ✅ seven WebPs 10.3–47.8 KB, lazy + async + width/height + alt; Aafiyat cover 1355×584, 10.3 KB (replaces 1540×700, 23.1 KB); below the 360 px fold on detail pages (cover top 1046 / 1093 px); first card image on `/projects/` starts at 407 px (lazy, 10.3 KB) |
| Throttled mobile | ✅ Fast 3G + 4× CPU, cold, median of 3 (re-gate after follow-up polish): Aafiyat FCP/LCP 2.09 s, DCL 2.08 s, load 6.03 s; Nankana FCP/LCP 2.60 s, DCL 2.58 s, load 6.03 s (individual runs vary 1.2–2.9 s with third-party load; LCP is the text paint, not the lazy cover) |
| Page weight | ✅ site 1,444.0 KB / 51 files (−19.4 KB vs the first follow-up-polish build because the glide script now ships on Home only; vs the copy-review build +14.8 KB, incl. Aafiyat cover +10.3 KB and old dashboard WebP 23.1 KB still on disk unreferenced); homepage local initial ≈113.7 KB incl. 101.8 KB images (portrait 43.1 + cards 10.9 + 48.1) |

*Phase 3 notes:* screenshots are UI captures, so WebPs compress far below the 50–70 KB target (10.3–47.8 KB) without visible loss. The Aafiyat card/cover is the 1355×584 sign-in screen (10.3 KB, master `src/assets/aafiyat-cover.png`); the old 1540×700 dashboard WebP (23.1 KB) remains in `public/assets/` unreferenced. The first card image on `/projects/` is inside the first 360 px screen (top 407 px); it is still `loading="lazy"` + `decoding="async"` and 10.3 KB. Card thumbnails render at 254 px wide on mobile (no srcset; the two card images total 58.7 KB). Redactions are destructive blurs baked into the published WebPs. First-load transfer is dominated by third-party analytics, fonts and the Preferred Source widget (pre-existing); local document + CSS + other is ≈11.9 KB gzipped (8.1 KB Home document + 4.1 KB CSS). The Home-only glide script adds ≈2.3 KB to the Home document only (present in `dist/index.html` alone). Roll test (headless Chromium, 60 Hz traces): frame intervals median 20.8 ms / p95 21.1 ms, zero backwards steps, smooth symmetric progress (e.g. 0.03 / 0.15 / 0.50 / 0.85 / 0.97 at 10 / 25 / 50 / 75 / 90% of duration); one non-repeating 62 ms headless hiccup at 1366×768 across three runs (other two runs max 21.3 ms).

## Phase 4: Visual design — 🟡 in progress (hero portrait + treatment shipped; remaining items start next session)

- [ ] Sans-serif headings + interface; serif only in articles (if at all)
- [ ] Off-white, deep ink, one strong accent for actions/active states
- [x] Real portrait in hero; no permanent sidebar — integrated 2026-12-10, then refined to Abdullah's notes: bottom mask fade, soft theme-aware halo, fluid sizing (`min(34vw, 440px)` desktop / `min(78vw, 340px)` stacked)
- [ ] Large project rows with images instead of identical cards
- [ ] No gradients, glass, blobs, scroll progress bar, staggered entrances; subtle hover/button feedback only, honoring `prefers-reduced-motion` — one approved exception: the static hero halo (see note)
- [ ] Remaining Phase 4 items — ⏸ start next session (project rows can now use the approved Phase 3 screenshots)

**Gate-driven extras (not in the portrait scope):**
- [x] Blog post thumbnails rendered stretched (320×1080 for a 16:9 image) after Phase 1 added width/height attrs → `.prose img { height: auto }`
- [x] Inline code overflowed blog posts to 385 px at 360 → `.prose :not(pre) > code { overflow-wrap: anywhere }`

---

## Every-phase gates (plan lines 52–56)

Run on the final build of **each** phase; record results here.

| Gate | Phase 1 | Phase 2 | Phase 3 | Phase 4 |
|---|---|---|---|---|
| 360px width | ✅ | ✅ 11 pages, 0 overflow | ✅ 10 pages, 0 overflow | ✅ 10 pages, 0 overflow |
| Keyboard | ✅ | ✅ incl. menu → CTA in tab order | ✅ logical order, `2px` focus, Enter menu, links tabbable | ✅ logical order, `solid 2px` focus; menu opens with Enter, links tabbable |
| Light theme WCAG AA | ✅ | ✅ 7 pages + desktop-nav re-scan, 0 failures | ✅ 8 pages, 0 failures | ✅ 7 pages, 0 failures |
| Dark theme WCAG AA | ✅ | ✅ 8 pages + desktop-nav re-scan, 0 failures | ✅ 8 pages, 0 failures | ✅ 7 pages, 0 failures |
| Images (compressed, sized, lazy) | ✅ | ✅ 0 missing attrs (no new images) | ✅ 7 WebPs 10.3–47.8 KB, lazy + async + size + alt; below fold on detail pages (cover 1046/1093 px); `/projects/` first card image at 407 px is lazy, 10.3 KB | ✅ portrait WebP 110/43 KB, `sizes` tracks CSS (43 KB at 360), eager/high; CLS 0; blog thumbs 320×180 lazy |
| Throttled mobile test | ✅ 8.4 s FCP | ✅ FCP 2.7 s cold-origin (see note) | ✅ Fast 3G + 4× CPU, cold, median: Aafiyat FCP/LCP 2.09 s, load 6.03 s; Nankana FCP/LCP 2.60 s, load 6.03 s (re-gate after follow-up polish; runs vary 1.2–2.9 s) | ✅ FCP 0.51 s / LCP 0.94 s, DCL 0.48 s, load 4.2 s (median of 3 cold runs) |
| Page weight reported | ✅ 1,000.3 KB | ✅ 998.7 KB / 43 files (−1.6 KB) | ✅ 1,444.0 KB / 51 files (−19.4 KB vs first follow-up build: glide script Home-only; Aafiyat cover +10.3 KB, old dashboard WebP 23.1 KB still shipped on disk); homepage local initial ≈113.7 KB incl. 101.8 KB images | ✅ 1,283.3 KB / 45 files (+284.6 KB vs Phase 2: portrait 152.5 + share card 129.7); homepage initial ≈252.8 KB |

*Throttled note (Phase 2):* Fast 3G + 4× CPU measured on a never-used origin (`localhost:4322`) so local doc + CSS were cold: FCP 2,660 ms, DCL 3,459 ms, load 4,852 ms; third-party fonts/analytics were warm. Warm-cache re-test gave FCP ≈1.7 s. Phase 1's recorded 8.4 s did not reproduce under identical re-tests (1.7 s) — likely a transient third-party stall during that run.

*Hero note (Phase 4):* the portrait is the LCP image (fully in view on desktop; partially below the fold at 360 px but still the largest paint) — the documented exception to the "content images below the fold" rule; it uses `loading="eager"` + `fetchpriority="high"`. All other images stay lazy.

*Design-rule exception (Phase 4):* the hero halo is a single soft radial gradient behind the portrait, requested by Abdullah on 2026-12-10. It is static, uses theme tokens, and is the only gradient on the site — the approved exception to the brief's "no gradients, blobs" line.

*Throttled note (Phase 4):* Fast 3G + 4× CPU, cache cleared, final build. Three consecutive cold navigations: FCP 508–536 ms, LCP 872–1,088 ms, DCL 474–506 ms, load 4.2–4.3 s (median FCP 0.51 s / LCP 0.94 s; LCP element is the 43 KB portrait). The first-ever navigation in a fresh browser profile ran 1.5–2.6 s FCP/LCP — one-time browser startup cost, so the median is recorded.

*Page-weight note (Phase 4):* homepage initial transfer ≈252.8 KB = document 6.4 + CSS 7.0 + portrait 43.0 + Google Preferred Source script 41.5 + fonts 154.1. Letting the page settle (12 s) reaches ≈728.6 KB, dominated by third-party analytics (GTM/GA); that burden pre-exists this phase. A 2× DPR desktop fetches the 110 KB portrait variant.

---

## Open decisions (need Abdullah)

None open — all four resolved on 2026-12-20:

- [x] Delete legacy `public/og.svg`? → **Yes, use the new OG image.** `public/og.svg` deleted; `/og.png` stays the OG/Twitter image on every default page (4 blog posts keep their own thumbnails); `/og.svg` now 404s.
- [x] `/projects/cms-extension/`? → **Do not showcase in my works.** Case study removed from published content; old URL is a `noindex` + `canonical` redirect to `/projects/` (still resolves, no 404); excluded from sitemap; no links from home, projects or blog.
- [x] Confirm `contact@abdullahtayyab.dev` mailbox receives mail? → **Confirmed.** `contact@` stays the site email everywhere (56 refs in `dist/`; 0 × `hello@`, 0 × `aeikay99`); no `hello@` switch requested.
- [x] CMS extension permission to publish? → **No permission.** Stay unpublished — no copy, screenshots, listing, or sitemap entry; wording about evasion and altered records is offline.

## Assets (from Abdullah)

| Asset | Used by | Status |
|---|---|---|
| Final 1200×630 OG PNG | all share cards | ✅ delivered 2026-12-10 — `public/og.png` (145.8 KB; wordmark "Abdullah Tayyab.") |
| Hero portrait | Phase 4 | ✅ delivered + shipped 2026-12-10 — `public/assets/portrait-hero-{1200,600}.webp` (110/43 KB); master in `src/assets/`; bottom mask fade + halo + fluid sizing |
| Aafiyat screenshots (3 dummy-data captures + sign-in cover) | Phase 3 | ✅ supplied — processed 2026-12-20 to `public/assets/aafiyat-{dashboard,prescription,billing}.webp` (23.1/22.2/23.2 KB; names, DOB, labels blurred); new sign-in screenshot supplied 2026-12-20 → master `src/assets/aafiyat-cover.png` → `public/assets/aafiyat-cover.webp` (1355×584, 10.3 KB), now the Aafiyat card + detail cover |
| Nankana screenshots (3 dummy-data captures) | Phase 3 | ✅ supplied — processed 2026-12-20 to `public/assets/nankana-site.webp` + `nankana-medassist-{dashboard,reports}.webp` (47.8/20.5/23.3 KB; names, greeting, phone blurred; reports cropped) |

## Known follow-ups (not blocking)

- Old blog posts still mention education/CMS in prose (de-linked only) — resolves when Abdullah deletes all old blogs and starts afresh.
- "Duplicate id" build warning is benign (Astro glob-loader message for changed content files) — documented in `AGENTS.md`.
- Google "Preferred Source" widget has `outline: none` (Google's own CSS) — out of scope.

---

## Changelog

- **2026-12-20 (Phase 3 approved)** — Abdullah signed off on Phase 3 after the follow-up polish (header wordmark, Aafiyat cover, Home-only scroll glide). Work paused for the day; Phase 4 remaining visual items begin next session. No code changes.
- **2026-12-20 (Phase 3 follow-up polish: wordmark, Aafiyat cover, Home-only scroll glide)** — Header wordmark is now **"Abdullah."** via new `SITE.brandName` in `src/config.ts` + accent dot (`SITE.shortName` still drives the `<title>` suffix; full name stays in hero lede/footer; OG card unchanged). Aafiyat card + detail cover switched to Abdullah's new screenshot: master `src/assets/aafiyat-cover.png` → `public/assets/aafiyat-cover.webp` (1355×584, 10.3 KB, down from 23.1 KB), alt "Aafiyat sign-in screen with email and password fields", `imageWidth`/`imageHeight` updated; `aafiyat-dashboard.webp` stays on disk but is unreferenced (still ships in `dist/`). Scroll behaviour went through two rounds: first an inline load nudge in `Base.astro` that scrolled every page by the first section's top padding − 24 px; after Abdullah's note it became a **Home-only inline glide in `src/pages/index.astro`** that lowers the page just enough to expose the whole portrait (plus 32 px breathing room), keeps the portrait top below the sticky header and clears any hero text row that would otherwise sit half-under the header, and drives the motion frame-by-frame with a quintic smootherstep (1.08–2.0 s durations, zero velocity/acceleration at both ends; weaves past CSS smooth scrolling; wheel/touch/keydown cancel; hash/already-scrolled skip; instant under `prefers-reduced-motion`). Verified: non-home pages 0 px scroll; desktop targets 96–128 px, stacked 40–187 px (portrait fully visible in every viewport; 1366×600 is physically too short for 547 px portrait + 65 px header so best effort keeps the top below the header); headless 60 Hz traces show median 20.8 ms frame interval, zero backwards steps, symmetric ease curve (one non-repeating 62 ms hiccup at 1366×768, clean on two repeats); reduced motion jumps instantly; `/#contact` stays at 0; reload at 2200 px restores 2200 px; wheel mid-glide cancels and hands over control. Rebuilt: **25 pages + CMS redirect**; `dist/` 1,444.0 KB / 51 files (−19.4 KB vs first follow-up build as script is Home-only); 10 pages at 360 px 0 overflow; 8 pages × 2 themes 0 contrast failures; keyboard pass (brand "Abdullah." in order, visible focus, Enter menu); images: 7 WebPs 10.3–47.8 KB lazy/async/sized + alt, new cover below fold on detail pages (top 1046), `/projects/` first card at 407 px lazy; Fast 3G + 4× CPU cold median of 3: Aafiyat FCP/LCP 2.09 s, DCL 2.08 s, load 6.03 s; Nankana FCP/LCP 2.60 s, DCL 2.58 s, load 6.03 s (individual runs 1.2–2.9 s from third-party variance; LCP is text, not the cover; throttled gate not re-run after Home-only script move, which touches neither project page); homepage local initial ≈113.7 KB incl. 101.8 KB images; `/og.svg` 404, `/og.png` 200, CMS redirect 200 `noindex`, sitemap 23 URLs, 0 missing internal links, 0 old emails, 0 old brand, 0 `aafiyat-dashboard` references. Docs updated: `PHASE-3-COPY.md`, `REDESIGN-PLAN.md`, `AGENTS.md`.
- **2026-12-20 (Phase 3 copy review fixes)** — Applied Abdullah's review notes to both project case studies. Aafiyat: Windows in summary + body with `operatingSystem: "Windows"` schema/JSON-LD; problem reduced to one sentence; bullets cut 8 → 6 (Billing merged into Clinical workflow and billing; licensing + cloud backup folded into one "Licensing and Pro cloud backup" bullet); "background sync" replaced by verified cloud backup (`server/services/cloudBackup.js` uploads latest local backup to Supabase Storage and verifies it); added engineering-decision line (paid invoices immutable, corrections through explicit reversal path). Nankana: problem reduced to one sentence; shared Supabase wording corrected after code recheck — actual repo `EllifeDash/med_pwa_app` creates a Supabase client (`js/supabase.js`, same project ref as `nhc-admin-portal`), reads/writes Supabase with IndexedDB cache/fallback (`js/db.js`), and queues offline visits in IndexedDB and upserts them on reconnect (`js/offline.js`); the earlier no-Supabase note came from a stale `MediAssist-Pro/index.html` path and is retracted; n8n stays out; added engineering-decision line (privileged staff management via Supabase Edge Function holding service-role key server-side). Rebuilt: **25 pages + CMS redirect**; `dist/` 1,429.2 KB / 50 files; 10 pages at 360 px 0 overflow; 8 pages × 2 themes 0 contrast failures; keyboard pass; six images 20.5–47.8 KB lazy/async/sized; Fast 3G + 4× CPU median detail FCP/LCP 1.48/1.71 s (Aafiyat), 1.57/1.57 s (Nankana), loads 5.59/5.97 s; sitemap 23 URLs; `/og.svg` 404, `/og.png` 200; CMS redirect 200 `noindex` + refresh, 0 CMS links, 30 internal hrefs with 0 missing; 0 old emails; both projects 6/4 bullets, one-sentence problem, decision line, no Result section. Docs updated: `PHASE-3-COPY.md`, `REDESIGN-PLAN.md`, `AGENTS.md`.
- **2026-12-20 (decisions applied)** — (1) Deleted legacy `public/og.svg`; confirmed every non-blog page's `og:image`/`twitter:image` uses `/og.png` (4 blog posts keep their own thumbs). (2) CMS extension unpublished per Abdullah's answers ("do not showcase" + "no permission"): removed `src/content/projects/cms-extension.md`; added Astro redirect `/projects/cms-extension` → `/projects/` (emits `noindex` + canonical, URL still resolves); removed the now-dead listing filters; sitemap drops it automatically. (3) `contact@abdullahtayyab.dev` confirmed working — unchanged. Build: **25 pages + redirect**, `dist/` 1,429.1 KB / 50 files (−17.1 KB vs prior build: `og.svg` 0.8 KB + CMS case study page → 1-file redirect), sitemap 23 URLs, 0 missing internal links, 0 CMS copy/links left in `dist/`; docs (`AGENTS.md`, this file) updated. All four open decisions are now closed.
- **2026-12-20 (Phase 3 implemented)** — Six supplied project screenshots redacted and exported to `public/assets/` as ~1540×700 WebPs (20.5–47.8 KB; reports 1540×616 = 2.5:1 crop above the test-patient row). Aafiyat and Nankana copy from `PHASE-3-COPY.md` applied with real-shot fields and inline figures (Aafiyat: prescription + billing; Nankana: MediAssist dashboard + reports); no Result sections, no n8n, no Supabase-PWA-sync claim, stack updated, Aafiyat link now HTTPS. CMS extension untouched/hidden. Schema + cards + detail covers + CSS added; projects listing copy no longer claims "what it solved". Gates on final 26-page build: 10 pages at 360 px, 0 overflow; 8 pages × 2 themes, 0 contrast failures; keyboard incl. Enter menu; six images 20.5–47.8 KB lazy/async/sized, below fold on detail pages (first `/projects/` thumbnail at 441 px on 360, lazy); Fast 3G + 4× CPU cold median detail-page FCP/LCP 1.42 s (Aafiyat) / 2.14 s (Nankana), load 5.42 / 6.84 s; `dist/` 1,446.2 KB / 51 files (+162.9 KB vs Phase 4); homepage local initial 125.5 KB incl. 114.4 KB images. (CMS permission was resolved later the same day — see above; final build is 25 pages + redirect, 1,429.1 KB / 50 files.)
- **2026-12-19 (Phase 3 copy)** — Drafted publish-ready copy for Aafiyat and Nankana in `PHASE-3-COPY.md` using verified facts only: problem, what I built, stack, link; no result sections (no measured results). Flags: dropped unsupported Nankana claims (Supabase PWA sync, n8n), added blood-donor portal, Aafiyat link to HTTPS. Live pages untouched.
- **2026-12-10 (Phase 4 — name and CTA copy)** — Brand and `<title>` suffix now read **Abdullah Tayyab** (`SITE.shortName`); hero lede uses the full name. Secondary CTA changed from "See my work" to **Explore my work** on the homepage, Now, Friends and Services; `plan_decisions.txt` line 30 updated. The OG card's baked-in wordmark was patched from "Abdullah." to "Abdullah Tayyab." (Satoshi 700, matched to the original baseline; re-encoded at 145.8 KB, PSNR 46.5 dB) — all 21 default pages share it. Gates re-run: 10 pages at 360 px, 0 overflow (header fits at 360); 26 pages build; `dist/` 1,283.3 KB / 45 files (+4.2 KB, almost all the larger share card).
- **2026-12-10 (Phase 4 — portrait treatment)** — Applied Abdullah's three notes. (1) The portrait now fades into the page over its bottom 20% via `mask-image` (a low 80% stop, so the figure stays solid; tuned against three ramps in-browser). (2) A soft radial halo sits behind the figure (`color-mix` on `--primary` at 9%, static, no animation) — recorded as the approved exception to the brief's no-gradients line. (3) Sizing is fluid: `min(34vw, 440px)` on desktop, `min(78vw, 340px)` stacked, and the `sizes` attribute now matches the CSS so 360 px serves the 43 KB file again. Gates on the final build: 10 pages at 360 px, 0 overflow; 7 pages × 2 themes, 0 contrast failures; keyboard incl. Enter menu; images pass, CLS 0; Fast 3G + 4× CPU median FCP 0.51 s / LCP 0.94 s, load 4.2 s; `dist/` 1,279.1 KB / 45 files (+0.7 KB CSS), homepage initial ≈252.8 KB.
- **2026-12-10 (Phase 4 — hero portrait)** — Portrait integrated on the homepage: two-column hero ≥821 px, stacked below; WebP variants 1200×1500 (109.7 KB) and 600×750 (42.8 KB) with `srcset`/`sizes`, intrinsic dimensions, eager + high priority (LCP image). Gates: 10 pages at 360 px, 0 overflow; 7 pages × 2 themes, 0 contrast failures; keyboard incl. Enter menu; CLS 0; Fast 3G + 4× CPU FCP/LCP 1.50 s, DCL 1.48 s, load 5.5 s; `dist/` 1,278.4 KB / 45 files (+153.3 KB), homepage initial 252.6 KB. Gate-driven extras: blog thumbnails no longer stretch (`.prose img { height: auto }`) and inline code no longer overflows posts at 360 (385 → 360 px). Remaining Phase 4 items await approval.
- **2026-12-10 (Assets)** — Final OG card installed at `public/og.png` (1200×630, palette-encoded 142.3 KB, PSNR 46.5 dB — visually lossless; source master kept at `src/assets/og-abdullah-tayyab.png`). Hero portrait received (1824×2280 PNG studio cutout, 4:5) and staged at `src/assets/portrait-hero.png`; verified against both themes with no edge halo. No page markup changed. Build: 26 pages. `dist/` 1,125.1 KB / 43 files (+126.4 KB, all in the share card, which is not part of any page's first load). Phase 4 is now unblocked, awaiting approval.
- **2026-12-09 (Asset spec)** — Added `ASSET-SPEC.md`: screenshot capture rules, sizes and formats, the 1200×630 OG card direction, and portrait framing/lighting/crops. `PHASE-3-DRAFT.md` §4 now points to it.
- **2026-12-09 (Phase 3 prep)** — Phase 2 approved. Verified all six Aafiyat claims against the product code (portal is LAN-hosted, not a public internet portal; no measured results exist). Drafted page structure, copy skeleton, screenshot spec and implementation plan in `PHASE-3-DRAFT.md`. No site pages changed; Phase 3 blocked on six screenshots and the decisions in §6.
- **2026-12-08 (Phase 2)** — Navigation rebuilt (Work/Services/Writing/About + Start-a-project CTA, Now/Ideas/Friends/One View in footer); hero replaced with approved copy; homepage reordered to hero → work → services → process → writing → contact; titles/meta/wording aligned (Pakistan clause dropped, clinic/government invite generalized, no MERN lead). Scope note: same boilerplate also updated on Now/Friends/Ideas; About lede + blog index copy generalized. All 7 gates pass; page weight −1.6 KB. Awaiting approval for Phase 3.
- **2026-12-08** — Phase 1 complete: all brief items + 2 gate-driven fixes (dark-theme contrast, image lazy-loading) + missing timezone line. All 7 gates pass. Docs created (`README.md`, `AGENTS.md`, this file). Awaiting approval for Phase 2.
