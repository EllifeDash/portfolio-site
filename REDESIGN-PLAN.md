# Redesign — Completion Tracker

> **Source of truth:** `plan_decisions.txt` (the brief). This file tracks execution status only.
> **Live document:** updated at the end of every phase and whenever a decision or asset lands.
>
> **Last updated:** 2026-12-19 · **Current phase:** Phase 3 in progress (prep only) — ⏳ blocked on screenshots and decisions

## Overall status

| Phase | Scope | Status |
|---|---|---|
| Phase 1 | Fixes | ✅ Complete (2026-12-08) |
| Phase 2 | Message and navigation | ✅ **Approved (2026-12-09)** |
| Phase 3 | Work and case studies | 🟡 In progress — prep done, blocked on screenshots |
| Phase 4 | Visual design | ⬜ Not started (blocked on portrait) |
| — | Ads / email opt-in / lead magnet | 🚫 Out of scope ("Not now") |

---

## Phase 1: Fixes — ✅ complete

- [x] Replace `og.svg` with a 1200×630 PNG; update OG + Twitter tags → `public/og.png` (16.1 KB, **temporary placeholder**); 21 pages use it, 4 blog posts keep their own thumbnails
- [x] Remove "Google Map embed coming soon" from Connect (markup + CSS gone)
- [x] Services FAQ timezone claim — **kept** per Abdullah's instruction (plan line 18 satisfied by confirmation)
- [x] Footer + Connect: GitHub, LinkedIn, X, email as primary (44 px), other profiles secondary (32 px); every icon has `aria-label="Abdullah Tayyab on <name>"`
- [x] Email → `contact@abdullahtayyab.dev` (54 refs in `dist/`; 0 × `aeikay99`, 0 × `hello@`). Note: brief line 20 mentions `hello@` — **decision: using `contact@` instead**
- [x] CV downloads moved Connect → About; `resume_.docx` → `Abdullah-Tayyab-Resume_2026.docx`, links updated (old file kept so its URL survives)
- [x] Education hidden: 0 × `>Education<`, 0 × `alumniOf` in `dist/`
- [x] CMS Extension de-promoted: no links from homepage/projects/blog; detail URL + sitemap entry retained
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
- [x] Primary button: **Start a project** · Secondary: **See my work**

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

## Phase 3: Work and case studies — 🟡 in progress (prep)

- [x] Verified the Aafiyat checklist against the code (brief line 43): licensed desktop product, LAN multi-user, role permissions, billing, automated backups, patient portal — all confirmed. Portal is LAN-hosted, not a public internet portal.
- [x] Drafted page structure, copy skeleton, screenshot spec and implementation plan → `PHASE-3-DRAFT.md`
- [x] Full asset directions for screenshots, OG card and portrait → `ASSET-SPEC.md`
- [x] Publish-ready copy for Aafiyat + Nankana (frontmatter, problem, what I built, stack, link; no unsupported results) → `PHASE-3-COPY.md`
- [ ] Each project: screenshot, one-line problem, what was built, result (only if known), stack, live link if one exists
- [ ] Screenshots use dummy data only
- [ ] CMS extension: do not expand; **ask Abdullah for permission to publish**; flag the wording about evasion and altered records
- [ ] ⛔ Blocked on: Aafiyat + Nankana screenshots (dummy data) from Abdullah, plus the six answers in `PHASE-3-DRAFT.md` §6

*Prep scope: read-only inspection of the Aafiyat, MediAssist-Pro and nhc-admin-portal repos. No site pages changed.*

## Phase 4: Visual design — ⬜ not started

- [ ] Sans-serif headings + interface; serif only in articles (if at all)
- [ ] Off-white, deep ink, one strong accent for actions/active states
- [ ] Real portrait in hero (if supplied); no permanent sidebar
- [ ] Large project rows with images instead of identical cards
- [ ] No gradients, glass, blobs, scroll progress bar, staggered entrances; subtle hover/button feedback only, honoring `prefers-reduced-motion`
- [ ] ⛔ Blocked on: hero portrait from Abdullah

---

## Every-phase gates (plan lines 52–56)

Run on the final build of **each** phase; record results here.

| Gate | Phase 1 | Phase 2 | Phase 3 | Phase 4 |
|---|---|---|---|---|
| 360px width | ✅ | ✅ 11 pages, 0 overflow | ⬜ | ⬜ |
| Keyboard | ✅ | ✅ incl. menu → CTA in tab order | ⬜ | ⬜ |
| Light theme WCAG AA | ✅ | ✅ 7 pages + desktop-nav re-scan, 0 failures | ⬜ | ⬜ |
| Dark theme WCAG AA | ✅ | ✅ 8 pages + desktop-nav re-scan, 0 failures | ⬜ | ⬜ |
| Images (compressed, sized, lazy) | ✅ | ✅ 0 missing attrs (no new images) | ⬜ | ⬜ |
| Throttled mobile test | ✅ 8.4 s FCP | ✅ FCP 2.7 s cold-origin (see note) | ⬜ | ⬜ |
| Page weight reported | ✅ 1,000.3 KB | ✅ 998.7 KB / 43 files (−1.6 KB) | ⬜ | ⬜ |

*Throttled note (Phase 2):* Fast 3G + 4× CPU measured on a never-used origin (`localhost:4322`) so local doc + CSS were cold: FCP 2,660 ms, DCL 3,459 ms, load 4,852 ms; third-party fonts/analytics were warm. Warm-cache re-test gave FCP ≈1.7 s. Phase 1's recorded 8.4 s did not reproduce under identical re-tests (1.7 s) — likely a transient third-party stall during that run.

---

## Open decisions (need Abdullah)

- [ ] Delete legacy `public/og.svg`? (unreferenced, still shipped — kept only so the URL doesn't 404)
- [ ] `/projects/cms-extension/` — add `noindex`, remove from sitemap, or leave as is?
- [ ] Confirm `contact@abdullahtayyab.dev` mailbox receives mail (brief line 20 also mentions a future `hello@` switch)
- [ ] CMS extension: permission to publish it at all (Phase 3 gate)

## Pending assets (from Abdullah)

| Asset | Used by | Status |
|---|---|---|
| Final 1200×630 OG PNG | all share cards | ⏳ placeholder `public/og.png` in use |
| Hero portrait | Phase 4 | ⏳ not supplied |
| Aafiyat screenshot (dummy data) | Phase 3 | ⏳ not supplied |
| Nankana screenshot (dummy data) | Phase 3 | ⏳ not supplied |

## Known follow-ups (not blocking)

- Old blog posts still mention education/CMS in prose (de-linked only) — resolves when Abdullah deletes all old blogs and starts afresh.
- "Duplicate id" build warning is benign (Astro glob-loader message for changed content files) — documented in `AGENTS.md`.
- Google "Preferred Source" widget has `outline: none` (Google's own CSS) — out of scope.

---

## Changelog

- **2026-12-19 (Phase 3 copy)** — Drafted publish-ready copy for Aafiyat and Nankana in `PHASE-3-COPY.md` using verified facts only: problem, what I built, stack, link; no result sections (no measured results). Flags: dropped unsupported Nankana claims (Supabase PWA sync, n8n), added blood-donor portal, Aafiyat link to HTTPS. Live pages untouched.
- **2026-12-09 (Asset spec)** — Added `ASSET-SPEC.md`: screenshot capture rules, sizes and formats, the 1200×630 OG card direction, and portrait framing/lighting/crops. `PHASE-3-DRAFT.md` §4 now points to it.
- **2026-12-09 (Phase 3 prep)** — Phase 2 approved. Verified all six Aafiyat claims against the product code (portal is LAN-hosted, not a public internet portal; no measured results exist). Drafted page structure, copy skeleton, screenshot spec and implementation plan in `PHASE-3-DRAFT.md`. No site pages changed; Phase 3 blocked on six screenshots and the decisions in §6.
- **2026-12-08 (Phase 2)** — Navigation rebuilt (Work/Services/Writing/About + Start-a-project CTA, Now/Ideas/Friends/One View in footer); hero replaced with approved copy; homepage reordered to hero → work → services → process → writing → contact; titles/meta/wording aligned (Pakistan clause dropped, clinic/government invite generalized, no MERN lead). Scope note: same boilerplate also updated on Now/Friends/Ideas; About lede + blog index copy generalized. All 7 gates pass; page weight −1.6 KB. Awaiting approval for Phase 3.
- **2026-12-08** — Phase 1 complete: all brief items + 2 gate-driven fixes (dark-theme contrast, image lazy-loading) + missing timezone line. All 7 gates pass. Docs created (`README.md`, `AGENTS.md`, this file). Awaiting approval for Phase 2.
