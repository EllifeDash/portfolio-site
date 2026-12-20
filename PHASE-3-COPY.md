# Phase 3 — Publish-ready copy

> **Status:** applied to the live project pages on 2026-12-20; revised the same day
> after Abdullah's review (Windows platform, shared Supabase backend, cloud backup
> instead of sync, merged bullets, decision lines, one-sentence problems).
>
> **Basis:** every claim below was checked against the product code on 2026-12-09 and
> rechecked on 2026-12-20 against the product sites and repos (`patient_management_system`,
> `med_pwa_app`, `nankana-home-care`, `nhc-admin-portal`). No metrics, testimonials,
> clients or results are invented. Both projects intentionally have **no Result
> section** — no measured results exist in the repos.

---

## 1. Aafiyat

Target file: `src/content/projects/aafiyat.md`

```markdown
---
title: "Aafiyat — Offline-First Patient Management"
summary: "A licensed Windows desktop patient-management system for private clinics: multi-user access over the local network, role permissions, billing, automated backups and a patient portal, all working offline."
role: "Solo Full-Stack Developer"
status: "released"
stack: ["Node.js", "Express", "SQLite", "Supabase", "Electron", "Tailwind CSS"]
liveUrl: "https://aafiyat.netlify.app/"
image: "/assets/aafiyat-cover.webp"
imageAlt: "Aafiyat sign-in screen with email and password fields"
imageWidth: 1355
imageHeight: 584
operatingSystem: "Windows"
order: 1
---

## The problem

Clinic records, prescriptions, billing and appointments must keep working on the clinic's own machines when the internet goes down.

## What I built

Aafiyat is a Windows desktop patient-management system that runs locally on the clinic's computer and serves the whole team over the local network.

- **Offline core.** A Node.js and Express API with a local SQLite database, packaged as an Electron desktop app. Core screens read and write locally and do not depend on an internet connection.
- **Clinical workflow and billing.** Patient profiles with document uploads, appointments, SOAP consultations with vitals, prescriptions with A4 print layouts, and a medicine catalog; itemized invoices with multiple payment methods, CSV exports and dashboard revenue charts.
- **Roles and access.** Session login with role permissions for admin, doctor and receptionist (plus pharmacist and lab-technician roles in the pharmacy and lab editions), lockout after failed login attempts, and an audit trail.
- **Backups.** Startup and scheduled daily backups with integrity verification, retention and restore.
- **Patient portal.** A web portal served from the clinic's own machine where patients can view appointments, prescriptions, invoices, documents and released lab results.
- **Licensing and Pro cloud backup.** A 7-day trial and signed license keys, managed through a separate owner console with key generation and an issued-keys ledger. Pro adds cloud backup: the latest local backup is uploaded to Supabase Storage and verified.

**Engineering decision:** Paid invoices stay immutable; corrections go through an explicit reversal path.
```

**Screenshot placement:** header/card cover = `aafiyat-cover.webp` (the sign-in
screen Abdullah supplied on 2026-12-20; master at `src/assets/aafiyat-cover.png`);
inline figures = `aafiyat-prescription.webp` and `aafiyat-billing.webp` (applied; no
consultation capture was supplied). `aafiyat-dashboard.webp` stays on disk but is no
longer referenced.

**Checks against brief line 43:** licensed Windows desktop product ✓, multi-user over
local network ✓, role permissions ✓, billing ✓, automated backups ✓, patient portal
✓ (qualified as served from the clinic's own machine).

**Changes from live copy**

- `liveUrl` switched from `http://` to `https://` (the HTTP URL redirects; HTTPS is
  the canonical URL).
- Removed "Outcome" section (no measured result).
- Reframed from industry context ("clinics across Pakistan", "paper and memory")
  toward the engineering problem — the project shows skill, not a clinic specialty.
- Added verified facts that were missing: licensing/trial, role details, audit trail,
  backup verification, portal contents.
- **2026-12-20 review fixes:** added Windows to summary/body (product site says
  "Install on one Windows PC"; `electron-builder` targets win x64 NSIS); merged
  Billing into Clinical workflow and folded Licensing + cloud backup into one bullet
  (6 bullets total, brief allows 4-6); replaced "background sync" with verified
  cloud backup (`server/services/cloudBackup.js` uploads the latest local backup to
  Supabase Storage and verifies it; Pro's repositories read/write Supabase directly,
  so the old sync plugin is not the product path); added the paid-invoice
  immutability/reversal decision line; tightened the problem to one sentence.

---

## 2. Nankana Home Care

Target file: `src/content/projects/nankana-home-care.md`

```markdown
---
title: "Nankana Home Care — Three Apps for One Home Care Service"
summary: "A public booking site with a blood-donor portal, an offline-first PWA for field medical assistants, and a secure staff admin portal — three apps sharing one Supabase backend."
role: "Full-Stack Developer"
status: "live"
stack: ["Vanilla JS", "Supabase", "PWA", "IndexedDB", "GitHub Pages"]
liveUrl: "https://ellifedash.github.io/nankana-home-care/"
image: "/assets/nankana-site.webp"
imageAlt: "Nankana Home Care public website hero with the booking call to action"
imageWidth: 1540
imageHeight: 700
operatingSystem: "Web"
order: 2
---

## The problem

A home-care service needed one system for three audiences: families booking visits, field medical assistants working without signal, and coordinators managing staff accounts.

## What I built

Three apps for one home-care service, all built on the same Supabase backend for bookings, patients, visits, services and staff accounts.

- **Public site and booking.** A single-page brochure site presenting services, with an appointment form that writes bookings directly to Supabase.
- **Volunteer blood-donation portal.** A standalone page with a phone check for existing donors, donor registration, and emergency donor matching by blood group with WhatsApp contact links.
- **MediAssist Pro.** An installable offline-first PWA for medical assistants. Patient profiles, visit history, services and charges, and document and photo uploads work offline from IndexedDB, and printable receipts are generated on the device. Visits saved without a connection queue locally and sync to Supabase when the device reconnects.
- **Admin portal.** A secure staff dashboard to invite medical assistants by email, view accounts and session status, send passwordless magic-link logins, and remove accounts.

**Engineering decision:** Privileged staff-management calls run through a Supabase Edge Function that holds the service-role key server-side, never in the browser.
```

**Screenshot placement:** header image = `nankana-site.webp`; inline figures =
`nankana-medassist-dashboard.webp` and `nankana-medassist-reports.webp` (no mobile
visit-form or admin-portal capture supplied; admin portal stays in the copy, verified
against the repo).

**Changes from live copy — important**

- **Shared Supabase backend confirmed (2026-12-20 correction).** The earlier note
  was wrong: it looked at a stale `MediAssist-Pro/index.html` path. The actual
  MediAssist Pro repo (`EllifeDash/med_pwa_app`) uses Supabase directly:
  `js/supabase.js` creates the client, `js/db.js` reads/writes Supabase with an
  IndexedDB cache and offline fallback, and `js/offline.js` queues visits in
  IndexedDB and upserts them to Supabase on reconnect. The `nankana-home-care`
  README says bookings stream into the same Supabase database used by MediAssist Pro
  and the Admin Portal; `nhc-admin-portal` says all tiers share the same Supabase
  project. Copy now states the shared backend in summary + body and describes the
  offline queue sync.
- **Removed n8n from the copy and stack.** `IMPLEMENTATION_PLAN.md` in the site repo
  says bookings were migrated from ngrok/n8n to Supabase; n8n JSON files remain in the
  repo but are not the live flow. Confirmed removed.
- **Dropped "three tools, one healthcare network" framing** in favor of plain
  architecture language.
- **Added the blood-donation portal** (verified in `nankana-home-care/blood.html`):
  phone-gated donor search, registration, blood-group matching with WhatsApp links.
- **Removed "Outcome" section** (no measured result).
- Title changed from "A Three-Tier Healthcare Ecosystem" to "Three Apps for One Home
  Care Service" — descriptive rather than marketing language.
- **2026-12-20 review fixes:** clarified the shared Supabase backend in summary + body
  (including MediAssist Pro's queued sync); tightened the problem to one sentence;
  moved the Edge Function/service-role-key boundary into one engineering-decision
  line.

**Resolved 2026-12-20:** Supabase sync for MediAssist Pro does exist; the earlier
"still to confirm" question is closed.

---

## 3. CMS Extension

Not published — Abdullah confirmed no permission (2026-12-20). Content removed from
the project collection; `/projects/cms-extension/` is kept alive as a `noindex`
redirect to `/projects/`, excluded from the sitemap and linked from nowhere. The
evasion/altered-records wording stays offline.

---

## 4. Alt text for the project screenshots (applied 2026-12-20)

| File | Alt text |
|---|---|
| `aafiyat-cover.webp` (current Aafiyat cover) | "Aafiyat sign-in screen with email and password fields" |
| `aafiyat-dashboard.webp` (no longer referenced) | "Aafiyat dashboard showing today's appointments, revenue and pending bills" |
| `aafiyat-prescription.webp` | "Aafiyat prescription view with a medicine table listing dosage, frequency and duration" |
| `aafiyat-billing.webp` | "Aafiyat billing screen with an invoice list, payment statuses and daily revenue totals" |
| `nankana-site.webp` | "Nankana Home Care public website hero with the booking call to action" |
| `nankana-medassist-dashboard.webp` | "MediAssist Pro dashboard with visit and revenue totals and a pending booking" |
| `nankana-medassist-reports.webp` | "MediAssist Pro monthly report with revenue, top services and a daily revenue chart" |

---

## 5. Implementation checklist (completed 2026-12-20)

1. Add optional `image`, `imageAlt`, `imageWidth`, `imageHeight` and `operatingSystem`
   fields to the `projects` schema in `src/content.config.ts`.
2. Update `ProjectCard.astro` and `projects/[slug].astro` to render the image with
   intrinsic `width`/`height`, `decoding="async"` and lazy loading below the fold;
   JSON-LD `operatingSystem` now uses the project's value (`Windows` / `Web`).
3. Replaced the two project files with the copy above (with final image fields).
4. CMS extension content removed (`noindex` redirect kept at its old URL).
5. Re-verified all gates per `AGENTS.md`, updated `REDESIGN-PLAN.md`, and reported
   page weight before/after.

**Blocking Phase 3:** none — screenshots supplied and processed, CMS permission
resolved (not published), review fixes applied. Awaiting Abdullah's approval.
