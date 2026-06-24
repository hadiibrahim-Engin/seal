# The White Flower — Design System

A cinematic luxury design system for **The White Flower – Luxury Eventlocation**,
a premium wedding & event venue in Dortmund, Germany. It captures the brand's
warm-ivory-and-gold visual world and ships the tokens, components, foundation
specimens and a full website UI kit needed to build elegant, conversion-focused,
**German-language** interfaces for the venue.

> The goal of every artifact built from this system: make The White Flower feel
> *exclusive, emotional, trustworthy, and worth visiting* — a luxury movie
> trailer for the location that turns viewers into serious inquiries.

---

## Sources & provenance
This system was built from materials provided by the client:

- **9 venue renders** (uploaded WhatsApp images) — bright neoclassical ballroom
  with crystal chandeliers, marble staircase, banquet seating, grand piano and a
  brand poster carrying the logo. Stored, renamed, in `assets/hall/`
  (`hall-1`…`hall-5.jpeg`, `poster.jpeg`). The gold logo lockup and emblem were
  cropped from the poster into `assets/logo-lockup.png` / `assets/logo-emblem.png`.
- **Brand poster copy** — headline "NEUE EXKLUSIVE TRAUMLOCATION", the
  "THE WHITE FLOWER / LUXURY EVENTLOCATION" wordmark, contact block and service list.
- **GitHub repo** [`hadiibrahim-Engin/seal`](https://github.com/hadiibrahim-Engin/seal)
  was attached as a reference but is currently **empty (no commits)**, so nothing
  was imported from it. If it is populated later, explore it for additional brand
  assets or code conventions.

**Client facts** — Brand: The White Flower · Luxury Eventlocation ·
Address: Hannöverschestr. 18d, 44143 Dortmund ·
Phone: +49 (0) 162 285 34 72 · WhatsApp: +491622853472 ·
Web: www.thewhiteflower.de · E-Mail: info@thewhiteflower.de ·
Services: Hochzeiten, Verlobungen, Firmenevents, Weihnachtsfeier, Abitur Gala, Private Events.

---

## CONTENT FUNDAMENTALS

**Language.** German only (no Arabic in this version). Copy must read as native,
warm German suited to a high-end wedding & event venue.

**Voice & address.** Formal **Sie** throughout — respectful and personal. The
brand speaks *to* the guest ("Sichern Sie sich Ihren Wunschtermin", "Wir freuen
uns auf Ihren Besuch") and *about* itself in the third person ("The White Flower
verbindet…"). Never casual "du".

**Tone.** Premium, elegant, emotional, trustworthy, conversion-focused. Sentences
are evocative but never flowery to the point of vagueness — every line either
paints atmosphere or moves toward an inquiry. Pace is *slow and cinematic*; avoid
hype, exclamation marks and salesy urgency.

**Casing.**
- Eyebrows / overlines & UI labels: UPPERCASE, wide letter-spacing ("UNSERE LEISTUNGEN", "BESICHTIGUNG ANFRAGEN").
- Headlines: sentence case in the elegant serif ("Ein Ort, der Eindruck hinterlässt").
- The hero impact headline is uppercase condensed ("NEUE EXKLUSIVE TRAUMLOCATION").

**Recurring vocabulary.** *exklusiv, luxuriös, elegant, Ambiente, Atmosphäre,
unvergesslich, Eindruck, Kulisse, Traumlocation, Besichtigung, Anfrage.*

**Pricing.** Never show fixed prices. Use **"Preis auf Anfrage"** and
"abhängig von Datum, Gästezahl und Leistungen".

**The "3D" rule.** Always call the interactive section an
**"interaktive 3D-inspirierte Ansicht"** or **"virtueller Eindruck der Location"**.
Never claim a real 360° scan — the photos are ordinary renders presented cinematically.

**Emoji.** None. The brand never uses emoji. Accent marks come from the gold rules,
the floral logo and the imagery — not from glyphs.

**Examples (use verbatim where relevant).**
- Hero headline: "Neue exklusive Traumlocation in Dortmund"
- Hero sub: "The White Flower verbindet luxuriöses Ambiente, elegante Details und eine unvergessliche Atmosphäre für Hochzeiten, Verlobungen und besondere Events."
- Tagline: „Exklusive Momente verdienen eine exklusive Location."
- Success: "Vielen Dank! Ihre Anfrage wurde erfolgreich übermittelt."
- Date error: "Dieses Datum ist aktuell nicht verfügbar. Bitte wählen Sie ein anderes Datum oder kontaktieren Sie uns direkt."

---

## VISUAL FOUNDATIONS

**Mood.** Warm, bright, neoclassical luxury — ivory walls, champagne light,
metallic gold, crystal, white marble, deep espresso shadow. Never cold or grey.
The aesthetic is a *luxury movie trailer*: full-bleed imagery, slow motion,
dramatic but restrained.

**Color** (`tokens/colors.css`). A warm palette in three families:
- *Neutrals* — White → Ivory `#F8F3EA` (page bg) → Cream → Sand → Taupe → Stone.
- *Gold/champagne* — Champagne `#E7D8A0`, Gold Light `#E6CF94`, **Gold `#C6A15B` (primary)**, Gold Deep, Bronze. The metallic look comes from `--grad-gold` (a multi-stop sweep), used on buttons, rules and clipped text — not from flat fills.
- *Darks* — Olive `#574B2C` (the logo box) → Umber → Espresso `#241F16` (dark sections) → Ink → cinematic Black `#0B0907`.
- *Accent* — Burgundy `#5C1F23` (the red carpet) sparingly; WhatsApp green `#25D366` for the functional channel only. Status colors for bookings.

**Typography** (`tokens/typography.css`). Four families, all on Google Fonts (see font note):
- **Cinzel** — Trajan-like caps; the logo wordmark, eyebrows, small luxury caps. Always uppercase, loosely tracked (0.06–0.42em).
- **Cormorant Garamond** — editorial headings (h1–h4), pull-quotes and italic lead text. The elegant heart of the system.
- **Jost** — body copy, UI, buttons, form labels. Calm geometric sans; labels use 600 weight + 0.16em uppercase.
- **Oswald** — condensed impact headline for the hero, echoing the poster.
Type scale is fluid (`clamp()`); on full-screen sections text is large and airy.

**Backgrounds.** Imagery is the identity — large full-bleed photographs of the
hall, layered with *protection gradients*: `--overlay-cinematic` (top+bottom
darkening), `--overlay-gold-wash` (olive→black diagonal) and `--overlay-readability`
(left-side scrim). Solid sections alternate Ivory, Cream and Espresso/Black; only
1–2 background tones per view. No busy patterns, no purple/blue gradients.

**Spacing & layout** (`tokens/spacing.css`). 8px base rhythm; very generous,
gallery-like whitespace. `--section-y` is `clamp(72px,9vw,160px)`. Content lives in
a 1280/1480px container with fluid gutters. Hero and story scenes are full-viewport.
The navbar is fixed; story scroll-dots are fixed on the right while the story is in view.

**Motion** (`tokens/effects.css`). Slow and cinematic, **no bounce**.
`--ease-cinematic` for reveals, `--dur-zoom` (18s) for the hero's slow zoom-in.
Entrances are fade + 30px rise via the `.reveal` scroll observer; scenes use gentle
parallax. All motion respects `prefers-reduced-motion`.

**Hover / press.** Buttons lift `-1px` and gain a gold glow on hover; press
shrinks to `0.99` + 1px down. Ghost links widen their icon gap. Cards lift `-6px`
with a deeper shadow + gold glow. Gallery images zoom to 1.08 under a dark scrim.
Hotspots pause their pulse and scale up. Transitions are soft and ~200–420ms.

**Borders, radii, shadows.** Corners are soft, never playful: sm 8 / md 14 / lg 22
/ xl 32, plus pill. Borders are hairline (`rgba(86,75,44,.18)`) or **gold**
(`--border-gold` / soft). Shadows are warm-tinted (brown, never grey) from `xs`
to `float`; gold elements add `--glow-gold` / `--glow-gold-soft`.

**Glass & transparency.** Glassmorphism (`--glass-blur` 16px + saturate, dark glass
fill, gold hairline, deep shadow; helper `.wf-glass`) is reserved for elements that
sit *over imagery* — hotspot info cards, the navbar after scroll, the featured
package, lightbox controls. Not used on plain light sections.

**Imagery treatment.** Warm, bright, cream-toned renders. Present them full-bleed
or in framed cards with a gold accent border; crop to hide any social-media UI
from the original screenshots. Cards over imagery always carry a protection gradient.

---

## ICONOGRAPHY

- **System:** a single curated thin-line icon set lives in the `Icon` component
  (`components/core/Icon.jsx`) — geometric 24px stroke icons in the **Lucide visual
  style** (stroke ≈1.5), uniform and elegant. This is a deliberate substitution for
  a bespoke icon set the venue does not yet have; **flagged for review** — swap for
  a licensed/branded set if desired.
- **Names:** arrowRight, arrowDown, chevronLeft/Right, phone, mail, mapPin, calendar,
  clock, users, sparkle, star, check, x, menu, rotate3d, play, ring, gift, building,
  and the **WhatsApp** brand glyph (the only *filled* icon).
- **Usage:** icons are gold or inherit text color, sized 16–26px, paired with
  uppercase labels. Never decorative clutter — one icon per service/stat/contact row.
- **No emoji, no unicode dingbats.** Brand accents are the floral gold logo, gold
  hairline rules and the `sparkle`/`ring`/`star` glyphs.
- **Logo:** `assets/logo-lockup.png` (full lockup on olive) and
  `assets/logo-emblem.png` (gold "W" emblem) — use the emblem as a circular mark in
  navbars; place the lockup on dark or imagery, never on busy light backgrounds.

---

## Index / Manifest

**Root**
- `styles.css` — global entry point (consumers link this only); `@import`s the tokens + base.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `base.css`.
- `assets/` — `hall/` (5 hall images + poster), `logo-lockup.png`, `logo-emblem.png`.
- `guidelines/` — foundation specimen cards (Design System tab): colors, type, spacing, effects, brand.
- `SKILL.md` — Agent-Skill front-matter so this system works as a downloadable skill.

**Components** (`window.TheWhiteFlowerDesignSystem_0906f2`)
- `components/core/` — **Icon, Button, Badge, Card, SectionHeading, Hotspot**
- `components/forms/` — **TextField, Select, Checkbox**
Each has a `.jsx`, a `.d.ts` (props contract) and a `.prompt.md` (usage). Cards in `*.card.html`.

**UI kit**
- `ui_kits/website/` — the full cinematic landing page (`index.html`) + demo
  **admin dashboard** (`admin.html`). See its own `README.md` for the file map.

To reproduce or extend: read this README, then `ui_kits/website/README.md`, then the
component `.prompt.md` files. Build new artifacts from the tokens + components; keep
the German voice and the cinematic, gold-on-ivory visual world.

---

## ⚠️ Font note (needs your input)
The four typefaces (Cinzel, Cormorant Garamond, Jost, Oswald) are loaded from
**Google Fonts via CDN** as the closest match to the poster's lettering — no
licensed font files were provided. They render correctly online but are not
self-hosted. **If you have the venue's actual brand fonts, please share them** and
they'll be self-hosted via `@font-face`. Likewise the **icon set** is a Lucide-style
stand-in — tell me if you'd prefer a different icon style.

---

## Vercel deployment

The project root is ready for a static Vercel deployment:

- `/index.html` serves the public landing page.
- `/admin.html` serves the localStorage-backed demo admin page.
- `/ui_kits/website/dist/` contains precompiled JavaScript used by the root Vercel pages, so the deployed site does not run Babel in the browser.
- `/vendor/react/` contains local React 18.3.1 UMD production assets, so the page does not depend on a runtime React CDN fetch.
- `vercel.json` sets the project to Vercel's "Other" framework preset, disables a build command, enables clean URLs, and adds long-lived caching for files under `/assets`.

Recommended Vercel settings:

- Framework Preset: `Other`
- Build Command: empty
- Output Directory: empty / project root
- Install Command: empty

Local build and run from PowerShell:

```powershell
./build-and-run.ps1
```

Optional:

```powershell
./build-and-run.ps1 -Port 5173 -NoOpen
```
