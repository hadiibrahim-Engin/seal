Thin-line icon set (Lucide visual style) plus the WhatsApp brand glyph — use for all UI iconography; never hand-roll inline SVG elsewhere.

```jsx
<Icon name="whatsapp" size={20} color="var(--wf-whatsapp)" />
<Icon name="calendar" size={22} />
<Icon name="arrowRight" stroke={1.4} />
```

Names: arrowRight, arrowDown, chevronRight/Left, phone, mail, mapPin, calendar, clock, users, sparkle, star, check, x, menu, rotate3d, play, ring, gift, building, whatsapp. Line icons inherit `currentColor`; pass `color` to override. The `whatsapp` glyph is filled.
