# Phase 3 — Publish-ready copy

> **Status:** final copy, not yet applied. The live pages in `src/content/projects/`
> stay untouched until screenshots arrive, per the one-phase rule.
>
> **Basis:** every claim below was checked against the product code on 2026-12-09 and
> rechecked where noted. No metrics, testimonials, clients or results are invented.
> Both projects intentionally have **no Result section** — no measured results exist
> in the repos.

---

## 1. Aafiyat

Target file: `src/content/projects/aafiyat.md`

```markdown
---
title: "Aafiyat — Offline-First Patient Management"
summary: "A licensed desktop patient-management system for private clinics: multi-user access over the local network, role permissions, billing, automated backups and a patient portal, all working offline."
role: "Solo Full-Stack Developer"
status: "released"
stack: ["Node.js", "Express", "SQLite", "Supabase", "Electron", "Tailwind CSS"]
liveUrl: "https://aafiyat.netlify.app/"
order: 1
image: "aafiyat-dashboard.webp"
imageAlt: "Aafiyat dashboard showing appointment and revenue charts"
---

## The problem

Clinic work cannot stop when the internet does. Records, prescriptions, billing and
appointments need to be available on the clinic's own machines, even with no
connection at all.

## What I built

Aafiyat is a desktop patient-management system that runs locally on the clinic's
computer and serves the whole team over the local network.

- **Offline core.** A Node.js and Express API with a local SQLite database, packaged
  as an Electron desktop app. Core screens read and write locally and do not depend
  on an internet connection.
- **Clinical workflow.** Patient profiles with document uploads, appointments, SOAP
  consultations with vitals, prescriptions with A4 print layouts, and a medicine
  catalog.
- **Billing.** Itemized invoices, multiple payment methods, paid invoices that stay
  immutable with an explicit reversal path, CSV exports and dashboard revenue charts.
- **Roles and access.** Session login with role permissions for admin, doctor and
  receptionist (plus pharmacist and lab-technician roles in the pharmacy and lab
  editions), lockout after failed login attempts, and an audit trail.
- **Backups.** Startup and scheduled daily backups with integrity verification,
  retention and restore.
- **Patient portal.** A web portal served from the clinic's own machine where
  patients can view appointments, prescriptions, invoices, documents and released
  lab results.
- **Licensing.** A 7-day trial and signed license keys, managed through a separate
  owner console with key generation and an issued-keys ledger.
- **Optional cloud sync (Pro).** Supabase backup and background sync for clinics
  that want it, while the local database stays the source of truth.
```

**Screenshot placement:** header image = `aafiyat-dashboard.webp`; inline figures =
`aafiyat-consultation.webp` and `aafiyat-billing.webp` (see `PHASE-3-DRAFT.md` §4).

**Checks against brief line 43:** licensed desktop product ✓, multi-user over local
network ✓, role permissions ✓, billing ✓, automated backups ✓, patient portal ✓
(qualified as served from the clinic's own machine).

**Changes from live copy**

- `liveUrl` switched from `http://` to `https://` (the HTTP URL redirects; HTTPS is
  the canonical URL).
- Removed "Outcome" section (no measured result).
- Reframed from industry context ("clinics across Pakistan", "paper and memory")
  toward the engineering problem — the project shows skill, not a clinic specialty.
- Added verified facts that were missing: licensing/trial, role details, audit trail,
  backup verification, portal contents.

---

## 2. Nankana Home Care

Target file: `src/content/projects/nankana-home-care.md`

```markdown
---
title: "Nankana Home Care — Three Apps for One Home Care Service"
summary: "A public booking site with a blood-donor portal, an offline-first PWA for field medical assistants, and a secure staff admin portal — three apps for one home-care service, sharing a Supabase backend."
role: "Full-Stack Developer"
status: "live"
stack: ["Vanilla JS", "Supabase", "PWA", "IndexedDB", "GitHub Pages"]
liveUrl: "https://ellifedash.github.io/nankana-home-care/"
order: 2
image: "nankana-field.webp"
imageAlt: "MediAssist Pro visit form on a phone"
---

## The problem

A home-care service needed one system for three audiences: families learning about
services and booking visits, field medical assistants working without signal, and
coordinators managing staff accounts.

## What I built

Three apps for one home-care service, built around a shared Supabase backend for
bookings and staff accounts.

- **Public site and booking.** A single-page brochure site presenting services, with
  an appointment form that writes bookings directly to Supabase.
- **Volunteer blood-donation portal.** A standalone page with a phone check for
  existing donors, donor registration, and emergency donor matching by blood group
  with WhatsApp contact links.
- **MediAssist Pro.** An installable offline-first PWA for medical assistants.
  Patient profiles, visit history, services and charges, document and photo uploads,
  and printable receipts are stored locally in IndexedDB, so visits can be recorded
  with no connection.
- **Admin portal.** A secure staff dashboard to invite medical assistants by email,
  view accounts and session status, send passwordless magic-link logins, and remove
  accounts. Privileged operations run through a Supabase Edge Function holding the
  service-role key, which is never exposed to the browser.
```

**Screenshot placement:** header image = `nankana-field.webp`; inline figures =
`nankana-admin.webp` and `nankana-site.webp`.

**Changes from live copy — important**

- **Removed "Supabase replicates when online"** for MediAssist Pro. The PWA code
  (`MediAssist-Pro/index.html`) uses IndexedDB/localStorage only; no Supabase client
  exists in it. Do not restore this line unless the deployed version has sync.
- **Removed n8n from the copy and stack.** `IMPLEMENTATION_PLAN.md` in the site repo
  says bookings were migrated from ngrok/n8n to Supabase; n8n JSON files remain in the
  repo but are not the live flow. Confirmed removed.
- **Dropped "three tools, one healthcare network" framing** in favor of plain
  architecture language.
- **Added the blood-donation portal** (verified in `nankana-home-care/README.md`):
  phone-gated donor search, registration, blood-group matching with WhatsApp links.
- **Removed "Outcome" section** (no measured result).
- Title changed from "A Three-Tier Healthcare Ecosystem" to "Three Apps for One Home
  Care Service" — descriptive rather than marketing language.

**Still to confirm before publishing:** if a Supabase sync layer does exist for
MediAssist Pro somewhere else (another branch/deploy), tell me and I'll add one
bullet back.

---

## 3. CMS Extension

On hold. No copy, no screenshots, no listing changes until permission is confirmed
(brief line 45). The current wording about policy evasion and altered records is
flagged for sign-off as part of that.

---

## 4. Alt text for the six screenshots

| File | Alt text |
|---|---|
| `aafiyat-dashboard.webp` | "Aafiyat dashboard showing appointment and revenue charts" |
| `aafiyat-consultation.webp` | "Aafiyat consultation screen with a SOAP note and prescription" |
| `aafiyat-billing.webp` | "Aafiyat billing screen with an itemized invoice" |
| `nankana-field.webp` | "MediAssist Pro visit form on a phone" |
| `nankana-admin.webp` | "Nankana Home Care admin portal staff directory" |
| `nankana-site.webp` | "Nankana Home Care public website home page" |

Confirm the final alt text once the actual images arrive.

---

## 5. Implementation checklist (when screenshots land)

1. Add optional `image` and `imageAlt` fields to the `projects` schema in
   `src/content.config.ts`.
2. Update `ProjectCard.astro` and `projects/[slug].astro` to render the image with
   intrinsic `width`/`height`, `decoding="async"` and lazy loading below the fold.
3. Replace the two project files with the copy above (with final image fields).
4. Do not touch `cms-extension.md` until permission.
5. Re-verify all gates per `AGENTS.md`, update `REDESIGN-PLAN.md`, and report page
   weight before/after.

**Still blocking Phase 3:** six screenshots with dummy data, CMS permission, and any
real results you want added. The portal wording and n8n removal are handled in this
copy; answer `PHASE-3-DRAFT.md` §6 only if anything above needs adjusting.
