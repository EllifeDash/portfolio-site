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

A home-care service needed one system for three audiences: families booking visits,
field medical assistants working without signal, and coordinators managing staff
accounts.

## What I built

Three apps for one home-care service, all built on the same Supabase backend for
bookings, patients, visits, services and staff accounts.

- **Public site and booking.** A single-page brochure site presenting services, with
  an appointment form that writes bookings directly to Supabase.
- **Volunteer blood-donation portal.** A standalone page with a phone check for
  existing donors, donor registration, and emergency donor matching by blood group
  with WhatsApp contact links.
- **MediAssist Pro.** An installable offline-first PWA for medical assistants.
  Patient profiles, visit history, services and charges, and document and photo
  uploads work offline from IndexedDB, and printable receipts are generated on the
  device. Visits saved without a connection queue locally and sync to Supabase when
  the device reconnects.
- **Admin portal.** A secure staff dashboard to invite medical assistants by email,
  view accounts and session status, send passwordless magic-link logins, and remove
  accounts.

**Engineering decision:** Privileged staff-management calls run through a Supabase
Edge Function that holds the service-role key server-side, never in the browser.

*Screenshots use demo data; patient names and phone numbers are blurred.*

<figure class="figure project-shot">
  <img src="/assets/nankana-medassist-dashboard.webp" alt="MediAssist Pro dashboard with visit and revenue totals and a pending booking">
  <figcaption>MediAssist Pro dashboard for field medical assistants.</figcaption>
</figure>

<figure class="figure project-shot">
  <img src="/assets/nankana-medassist-reports.webp" alt="MediAssist Pro monthly report with revenue, top services and a daily revenue chart">
  <figcaption>Monthly summary with revenue, top services and a daily chart.</figcaption>
</figure>
