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

- **Offline core.** A Node.js and Express API with a local SQLite database, packaged
  as an Electron desktop app. Core screens read and write locally and do not depend
  on an internet connection.
- **Clinical workflow and billing.** Patient profiles with document uploads,
  appointments, SOAP consultations with vitals, prescriptions with A4 print layouts,
  and a medicine catalog; itemized invoices with multiple payment methods, CSV
  exports and dashboard revenue charts.
- **Roles and access.** Session login with role permissions for admin, doctor and
  receptionist (plus pharmacist and lab-technician roles in the pharmacy and lab
  editions), lockout after failed login attempts, and an audit trail.
- **Backups.** Startup and scheduled daily backups with integrity verification,
  retention and restore.
- **Patient portal.** A web portal served from the clinic's own machine where
  patients can view appointments, prescriptions, invoices, documents and released
  lab results.
- **Licensing and Pro cloud backup.** A 7-day trial and signed license keys,
  managed through a separate owner console with key generation and an issued-keys
  ledger. Pro adds cloud backup: the latest local backup is uploaded to Supabase
  Storage and verified.

**Engineering decision:** Paid invoices stay immutable; corrections go through an
explicit reversal path.

*Screenshots use demo data; patient names and other identifying details are blurred.*

<figure class="figure project-shot">
  <img src="/assets/aafiyat-prescription.webp" alt="Aafiyat prescription view with a medicine table listing dosage, frequency and duration">
  <figcaption>Prescription view with a printable medicine table.</figcaption>
</figure>

<figure class="figure project-shot">
  <img src="/assets/aafiyat-billing.webp" alt="Aafiyat billing screen with an invoice list, payment statuses and daily revenue totals">
  <figcaption>Billing and invoices with payment status and daily totals.</figcaption>
</figure>
