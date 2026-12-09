# Phase 3 — Work and case studies (prep draft)

> **Status:** prep only. No site pages have been changed. Phase 3 cannot be finished
> until the screenshots and the decisions below land.
>
> **Brief requirements:** `plan_decisions.txt` lines 41–45.
> **Tracker:** `REDESIGN-PLAN.md`.

---

## 1. Facts verified against the code

### Aafiyat — brief line 43 checklist

Source: `F:\Abdullah PSA\VSCode\patient_management_system` (read-only inspection).

| Claim | Evidence | Verdict |
|---|---|---|
| Licensed desktop product | License key generator + ledger + owner console (`docs/OWNER-GUIDE.md`, `docs/licensing-trial-plan.md`); `AALAB` keys; Electron/NSIS installer | ✅ |
| Multi-user access over a local network | README targets 1–10 practitioners; Electron tells the owner "Other devices on your network can access it at `http://<this-computer-ip>:<port>`" (`server/electron.js:127`); Express listens on all interfaces (`server/index.js:878`); session auth per user | ✅ LAN only, not public internet |
| Role permissions | Admin / doctor / receptionist / pharmacist / lab technician; `requireRole(...)` on routes; per-role page matrix (`server/index.js:125`, `server/middleware/`) | ✅ |
| Billing | Itemized invoices, payment modes, paid-record immutability with reversal, CSV export (README feature table) | ✅ |
| Automated backups | Daily cron (`BACKUP_CRON`, default 8 PM), startup backup, integrity verification, 30-backup retention (`server/index.js:738–759`); Pro adds cloud backup | ✅ |
| Customer web portal | `/patient/login` + dashboard, appointments, prescriptions, consultations, invoices, documents, lab results (`server/index.js:357–368`, `public/patient/`) | ✅ But it is a **patient portal hosted by the clinic's app on the LAN**, not a public internet portal |
| Built end to end | Solo full-stack role: UI, Express API, SQLite schema, Electron packaging, docs | ✅ |

**Wording caution:** do not say "customer web portal" without qualification — it could
read as a public SaaS portal. Say "a patient portal served from the clinic's own
machine" or similar.

### Nankana Home Care — spot check

| Claim | Evidence | Verdict |
|---|---|---|
| Public brochure site | Live at the existing GitHub Pages URL (HTTP 200) | ✅ |
| Offline-first PWA for field staff | `MediAssist-Pro` manifest + service worker + IndexedDB | ✅ |
| Secure admin portal with magic links | `nhc-admin-portal` (Supabase Auth, magic-link dispatch, edge function) | ✅ |
| n8n automation for bookings/assignment | n8n workflow JSON exists, but `MediCare_site/IMPLEMENTATION_PLAN.md` says the booking backend moved to Supabase | ⚠️ Confirm before repeating the n8n claim |

### CMS Extension

- Do **not** expand it; keep it out of listings as today.
- Needs your permission before it appears as a case study.
- The current copy includes "policy evasion" and "quietly altered records". If it is
  published, that wording needs your sign-off and no real complaint data in shots.

---

## 2. Page structure (brief line 42)

Each project, in this order:

1. **Screenshot** — one strong image at the top (plus up to two inline).
2. **One-line problem** — a single sentence, no industry padding.
3. **What I built** — 4–6 concrete bullets: what it does, how it works.
4. **Result** — only facts we can stand behind. If there are no measured results,
   omit the section entirely (no "outcome" poetry standing in for evidence).
5. **Stack** — existing chips in the sidebar.
6. **Live link** — existing sidebar/header link, only where one exists.

Current detail pages use Problem → My approach → Workflow → Outcome. That structure is
close, but "Outcome" reads as a result claim without evidence. Phase 3 rewrites it.

---

## 3. Copy skeleton (facts only)

### Aafiyat — Offline-First Patient Management

- **Problem:** Private clinics run on paper and patchy internet, and patient records
  cannot leave the clinic.
- **Built:**
  - Offline-first desktop app; local SQLite is the source of truth; Electron shell with
    a local Express API.
  - Consultations (SOAP), prescriptions, appointments, patient documents, billing.
  - Role-based access for admin, doctor, receptionist, pharmacist and lab technician.
  - Automated daily backups with integrity checks and retention; restore on corruption.
  - Patient portal for appointments, prescriptions, invoices and released lab results,
    served from the clinic's own machine.
  - Pro edition adds optional Supabase sync and cloud backup.
- **Result:** no measured result exists in the repo. Leave the section out unless you
  have real numbers (clinics using it, records handled, time saved).
- **Stack:** Node.js · Express · SQLite · Electron · Tailwind CSS · Supabase (Pro).
- **Live:** `https://aafiyat.netlify.app/` (the current `http://` URL already redirects;
  update it when we touch the file).

### Nankana Home Care — Three-Tier Healthcare Ecosystem

- **Problem:** One website cannot serve families browsing, field staff with no signal,
  and coordinators assigning visits.
- **Built:**
  - Public brochure site for service information and booking.
  - MediAssist Pro PWA: offline visit records in IndexedDB/service worker, sync when
    signal returns.
  - Admin portal: Supabase auth with magic-link onboarding for coordinators.
- **Result:** no measured result. Omit unless you have one.
- **Stack:** Vanilla JS · Supabase · PWA · GitHub Pages.
- **Live:** `https://ellifedash.github.io/nankana-home-care/`.

### CMS Extension

- On hold pending your permission. No copy changes, no screenshots, no listing.

---

## 4. Screenshot spec (what to send)

Full directions — capture setup, composition, sizes, formats, shot list and delivery
checklist — live in **`ASSET-SPEC.md` §1**.

Summary:

- Desktop master 2880×1800 (1440×900 @2×); mobile 1170×2532 (390×844 @3×).
- Light theme, 100% zoom, clean browser viewport, no OS chrome or cursor.
- Dummy data only; mask real clinic names, logos and patient/staff identifiers.
- Send PNG masters; I crop, compress to WebP (50–70 KB) and add dimensions/lazy-load.
- Six shots total: 3 Aafiyat + 3 Nankana. CMS gets none until permission is confirmed.

---

## 5. Implementation plan (after assets arrive)

1. Extend the `projects` schema with `image`, `imageAlt` (and intrinsic dimensions).
2. Add the screenshot to `ProjectCard` (listing) and to the detail page header.
3. Rewrite each project body to the section 2 structure; drop unsupported outcome text.
4. Update the Aafiyat live link to HTTPS.
5. Resolve the CMS decision (publish with permission or leave hidden).
6. Run all seven gates; record results in `REDESIGN-PLAN.md`; report page weight before
   and after (new images will increase it).

Expected weight: 3 Aafiyat + 3 Nankana WebP images at ≈50–70 KB each → +300–420 KB.

---

## 6. Open questions (need answers)

1. **Screenshots:** when can you send the six images? (Aafiyat first is enough to start.)
2. **Aafiyat result:** do you have any real adoption or usage facts? If not, we omit the
   result section — no invented numbers.
3. **Portal wording:** is "patient portal served from the clinic's own machine" accurate
   enough for you?
4. **CMS:** do you have permission to publish it? If yes, is the evasion/altered-records
   wording allowed?
5. **Nankana n8n:** is n8n still part of the live booking flow, or should that claim go?
6. **Demo data:** is the Aafiyat demo seed (realistic Pakistani names) acceptable for
   screenshots?
