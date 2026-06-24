---
name: the-white-flower-design
description: Use this skill to generate well-branded interfaces and assets for The White Flower – Luxury Eventlocation (a premium wedding & event venue in Dortmund, Germany), either for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, the gold-floral logo, hall imagery, and a full cinematic website + admin UI kit for prototyping. Copy is German, premium and conversion-focused.
user-invocable: true
---

Read the `readme.md` file within this skill first — it holds the brand story,
content fundamentals (German voice, the "Sie" address, no emoji, no fixed prices,
the "3D-inspirierte" rule), the visual foundations (warm ivory + metallic gold +
espresso palette, the Cinzel/Cormorant/Jost/Oswald type system, cinematic motion),
and the iconography notes. Then explore the other files.

Key locations:
- `styles.css` — link this one file to get all tokens, fonts and the base reset.
- `tokens/` — colors, typography, spacing, effects.
- `assets/` — `logo-full.png` / `logo-emblem.png` and `hall/` venue imagery.
- `components/` — React primitives (Icon, Button, Badge, Card, SectionHeading,
  Hotspot, TextField, Select, Checkbox). Each has a `.prompt.md` with usage.
- `guidelines/` — foundation specimen cards.
- `ui_kits/website/` — the full cinematic landing page (`index.html`) and a demo
  admin dashboard (`admin.html`); see its `README.md`.

If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets out
and create static HTML files for the user to view. If working on production code,
copy assets and follow the rules here to design as an expert in this brand.

If the user invokes this skill without other guidance, ask what they want to build
or design, ask a few focused questions, and act as an expert designer who outputs
HTML artifacts or production code — always in the brand's German voice and its
cinematic gold-on-ivory visual world.
