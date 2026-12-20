# Asset spec — screenshots, OG image, portrait

> **Status 2026-12-10:** OG card and portrait delivered and installed (see notes in §2 and §3). The six project screenshots in §1 are still outstanding.

Directions for every image the site needs. Send **originals**; I handle cropping,
compression and WebP conversion. Nothing here needs design software except the OG
image, which can be made in Figma or generated from this spec.

**Brand tokens used below** (from `src/styles/global.css`):

| Token | Value |
|---|---|
| Off-white background | `#f6f4f1` |
| Surface | `#ffffff` |
| Deep ink text | `#161412` |
| Secondary text | `#6f6962` |
| Accent (actions/links) | `#3357a3` |
| Secondary accent (sage) | `#6f8d73` |
| Sans heading face | Satoshi → Inter (use Inter) |
| Mono face | JetBrains Mono |

---

## 1. Screenshots (Phase 3)

### Capture setup

| Item | Setting |
|---|---|
| Theme | Light theme (matches the site's off-white palette) |
| Browser zoom | 100% |
| Desktop viewport | 1440×900 CSS px, device pixel ratio 2 → **2880×1800 master** |
| Mobile viewport | 390×844 CSS px, DPR 3 → **1170×2532 master** |
| Chrome | No tabs, bookmarks bar, OS taskbar or dock — viewport only |
| Cursor / selection | Hidden; no text selected; no focus ring unless the shot is about focus |
| Extensions | Clean profile, no badge counters or password icons |
| State | Charts fully drawn, animations finished, no loading spinners, no toasts unless intentional |

On Windows, use DevTools device emulation (DPR 2) rather than a full-screen grab, so
the output is exactly 2880×1800. On macOS Retina, a normal screenshot is already 2×.

### Composition and styling

- **One screen per image.** No collages, no device mockups, no perspective, no added
  shadows, backgrounds or captions. The site supplies the frame.
- **Keep the app shell.** Show the sidebar and the working area; crop out empty space.
  Do not send full-page scrolling captures — take separate shots instead.
- **Consistent set.** Same viewport, zoom and sidebar state across all shots for one
  project.
- **Realistic dummy data.** Use the demo seeder; consistent names across shots. No
  lorem ipsum, no "test test". Fake emails use `@example.com`; phone numbers must not
  be real.
- **Mask anything real:** clinic name, logo, address, patient identifiers, staff
  emails. If unsure, send it and I will blur before publishing.
- **No annotations.** No arrows, circles, labels or text overlays. If a detail matters,
  send a second, tighter crop.

### Shot list

| # | File name | Screen | Viewport |
|---|---|---|---|
| 1 | `aafiyat-dashboard.png` | Dashboard with revenue + appointment charts | Desktop |
| 2 | `aafiyat-consultation.png` | Consultation/SOAP note or prescription | Desktop |
| 3 | `aafiyat-billing.png` | Billing invoice or patient portal dashboard | Desktop |
| 4 | `nankana-field.png` | MediAssist Pro visit form | Mobile |
| 5 | `nankana-admin.png` | Admin portal staff list (placeholder emails) | Desktop |
| 6 | `nankana-site.png` | Public brochure hero | Desktop |

CMS extension: **no screenshots** until permission is confirmed.

### Delivery format

| Stage | Format | Size |
|---|---|---|
| Master you send | PNG, sRGB, no alpha | 2880×1800 (desktop), 1170×2532 (mobile) |
| Final on site | WebP, quality 80–82 | 1440×900 displayed, **50–70 KB target, 100 KB max** |
| Mobile final | WebP | 780×1688 displayed, 40–70 KB |

Do not send WhatsApp-compressed images, upscaled images, or screenshots of screenshots.

---

## 2. OG image (social share card)

> **Delivered 2026-12-10.** Supplied as `og-abdullah-tayyab.png` (1200×630, RGB, no alpha). Installed as `public/og.png` — currently **145.8 KB**, palette-encoded with dithering (PSNR 46.5 dB vs. source; visually identical at 100% and 600 px). The wordmark was updated from "Abdullah." to **"Abdullah Tayyab."** on 2026-12-10 at Abdullah's request. The supplied card includes the portrait, an eyebrow, three chips and a round badge, so it departs from the "no portrait, three lines" direction below — used as supplied. Master kept at `src/assets/og-abdullah-tayyab.png`.

Replaces the temporary `public/og.png`. The tags in `Base.astro` are already fixed at
**1200×630**, so this exact size is required.

### Technical

| Item | Requirement |
|---|---|
| Dimensions | **1200×630 px exactly** |
| Format | PNG, sRGB, 8-bit, **no transparency** |
| File size | Under 300 KB (target < 200 KB) |
| Path | `public/og.png` (same name; no version suffix) |
| Text | Real text, not a screenshot of text |

### Design

- Background: `#f6f4f1`. Text: `#161412`. Accent: `#3357a3`, used once or twice.
- Layout: left-aligned, **64 px safe margin**; keep all text inside the central
  1080×530 area so no platform crop clips it.
- Type: Inter (or Satoshi if installed). No serif — Phase 4 is sans headings.
- Copy, three lines maximum:
  - **Abdullah Tayyab** — 72–84 px, semibold/bold
  - **I build software that works in the real world.** — 40–44 px, regular
  - **abdullahtayyab.dev** — 26–28 px, JetBrains Mono, secondary color
- Optional: a thin 96×6 px accent rule between name and tagline, or an "AT" monogram
  bottom-right. Nothing else — no portrait, no fake client logos, no badges.
- Minimum text size 26 px at full size; the card must read at **600×315** (the size most
  feeds show). If a line is unreadable there, cut words, don't shrink type.
- Contrast: dark ink on off-white is ~16:1; accent on off-white is ~7:1. Both pass AA.

### Approval test before shipping

1. View at 100%, then at 600×315, then at 300×157.
2. Check the three lines are readable at 600 px wide.
3. Preview on X, LinkedIn and WhatsApp after deploy (LinkedIn caches — share once,
   then use its Post Inspector if needed).

Four blog posts keep their own thumbnails; this card is the site-wide default.

---

## 3. Portrait (Phase 4 hero)

> **Delivered 2026-12-10.** `portrait_hero.png` — 1824×2280 PNG (4:5), transparent studio cutout, arms crossed, upper body, neutral expression. It departs from the brief below: no environmental background and a wider crop than head-and-shoulders. Checked composited on `#f6f4f1` (light) and `#161412` (dark): clean aliasing, no white edge halo. Master: `src/assets/portrait-hero.png`. **Shipped** as `public/assets/portrait-hero-1200.webp` (1200×1500, 109.7 KB) and `portrait-hero-600.webp` (600×750, 42.8 KB) via `srcset`; two-column hero ≥821 px, stacked below.
>
> **Treatment (2026-12-10):** bottom 20% fades out with a CSS mask; a static radial halo tinted from `--primary` sits behind the figure (approved exception to the no-gradients rule); width is fluid — `min(34vw, 440px)` desktop, `min(78vw, 340px)` stacked. `sizes` matches those widths so phones keep the 600w file.

A real photograph of you. **Do not generate or AI-alter a portrait** — the whole point
is trust.

### Technical

| Item | Requirement |
|---|---|
| Master aspect | **4:5** (portrait) — 1200×1500 minimum, 1600×2000 or larger preferred |
| Safe crops | Keep a 3:4 and 1:1 crop possible without losing the face |
| Format | JPEG quality 90+ or PNG original; sRGB |
| Delivery | Originals straight from camera/phone (HEIC is fine — I convert) |
| Final on site | WebP 1200×1500, ~80–120 KB, plus a 600×750 variant |

### Framing

- Head, shoulders and upper chest; **eyes at ~40% from the top**.
- Centered subject with 8–10% headroom. The site crops with CSS, so don't pre-crop tight.
- Face the camera, or turn 10–15° off-axis. Shoulders slightly angled, not square.
- Relaxed, genuine expression — a slight smile is better than a corporate stare.
- Hands out of frame unless they look natural.

### Light and setting

- Soft, directional daylight from a window at roughly 45°, no hard midday sun.
- Background: warm neutral (paper, plaster, muted sage) or a softly blurred outdoor
  scene. Avoid pure white (disappears into `#f6f4f1`), busy rooms, visible clutter,
  strong colored walls or blown-out windows.
- If outdoors: open shade or overcast; avoid dappled light across the face.

### Styling

- Solid, mid-tone clothing: navy, charcoal, olive, rust. No logos, slogans or loud
  patterns.
- One layer is enough; avoid heavy textures and shiny fabrics.
- Natural grooming. Minimal retouching — keep skin texture, remove only temporary
  blemishes.
- No filters, no black-and-white, no heavy vignettes or color grading.

### Camera (phone is fine)

- 50–85 mm equivalent if available (2× or 3× on a phone), not the ultra-wide.
- f/2.8–f/4 if using a camera; eye autofocus; ISO as low as practical.
- Shoot at eye level, not from below or above.
- Take 3 options: neutral background, environmental (desk/workspace), and a tighter
  head-and-shoulders crop. Pick the one where the eyes are sharp.

---

## 4. Delivery checklist

| Asset | Dimensions | Format | Max size | Where it goes |
|---|---|---|---|---|
| 6 project screenshots | 2880×1800 / 1170×2532 | PNG master | — | Phase 3 pages + cards |
| OG card | 1200×630 | PNG | 300 KB | `public/og.png` |
| Portrait | ≥1600×2000, 4:5 | JPEG 90+ / HEIC | — | Phase 4 hero |

Send them in one folder or zip, named as above. I will:
1. Check for real names/identifiers and mask anything sensitive.
2. Crop to the final aspect, convert to WebP, and verify size and dimensions.
3. Add intrinsic `width`/`height`, `loading="lazy"` and `decoding="async"` on content
   images; the hero portrait loads eagerly with `fetchpriority="high"`.
4. Run the image gate: compressed, correctly sized, below the fold at 360 px, no
   layout shift.

**Do not:** pre-compress, upscale, screenshot a screenshot, add device frames, or bake
text into UI screenshots.
