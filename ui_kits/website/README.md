# UI Kit — The White Flower Website

A cinematic, conversion-focused one-page site for the luxury event venue, plus a
demo admin dashboard. German copy throughout. Built entirely from the design
system's tokens and components.

## Open
- `index.html` — the full landing page (hero → story → about → services → 3D view → gallery → packages → booking → contact → footer + sticky contact + admin link in footer).
- `admin.html` — demo booking management dashboard.

## Files
| File | Role |
|---|---|
| `data.js` | Content & contact data; `WF.waLink()` / `WF.mailLink()` build pre-filled WhatsApp & mailto messages. |
| `util.js` | `useReveal`, `useParallax`, `scrollToId` helpers (`window.WFUtil`). |
| `store.js` | `window.WFStore` — localStorage persistence for bookings & availability. Swap these functions for Supabase/Firebase/REST later; keep the shape. |
| `site.css` | Layout, hero zoom, scroll-reveal, parallax, navbar, footer, sticky buttons. |
| `Navbar.jsx` | Fixed nav, transparent over hero → glass on scroll. |
| `HeroSection.jsx` | Full-screen hero, slow zoom, staged text reveal, 3 CTAs + badges. |
| `CinematicStory.jsx` | 5 parallax scenes with caption/text + scroll dots. |
| `AboutSection.jsx` | Two-column text + gold-framed image. |
| `ServicesSection.jsx` | Six service cards. |
| `Virtual3DView.jsx` | CSS-perspective coverflow with drag-rotate + hotspots + glass info card. |
| `GallerySection.jsx` | Editorial mosaic grid + keyboard-navigable lightbox. |
| `PackagesSection.jsx` | Three offer cards, "Preis auf Anfrage". |
| `AvailabilityCalendar.jsx` | Reusable month calendar (select + admin modes). |
| `BookingSystem.jsx` | 6-step request flow with validation, availability, summary, success state. |
| `Contact.jsx` | Contact section, sticky contact buttons, footer. |
| `AdminDashboard.jsx` | Stats, status filter, detail, status change, notes, delete, availability manager. |
| `dist/` | Precompiled JavaScript used by the root Vercel `index.html` and `admin.html` entries. Regenerate after changing the JSX sources. |

## Booking object shape (`store.js`)
`{ id, fullName, phone, email, eventType, guestCount, eventDate, startTime, endTime, timeSlot, packageType, extraServices[], message, status, createdAt, adminNotes }`
Statuses: `new` (Neu), `review` (In Prüfung), `confirmed` (Bestätigt), `declined` (Abgelehnt), `cancelled` (Storniert).

## Notes
- The "3D" view is intentionally described as an **interaktive 3D-inspirierte Ansicht / virtueller Eindruck** — never as a real 360° scan. Images are normal photos presented with CSS perspective, parallax and hotspots.
- This is a demo: data lives in `localStorage`, there is no real auth on the admin page. The store layer is structured to be replaced by a real backend.
