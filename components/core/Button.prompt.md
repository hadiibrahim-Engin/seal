The brand CTA — pill-shaped, uppercase, wide-tracked. Use `primary` (gold) for the main action, `glass`/`secondary` over imagery, `whatsapp` for the WhatsApp action, `ghost` for inline text links.

```jsx
<Button variant="primary" iconRight="arrowRight">Besichtigung anfragen</Button>
<Button variant="whatsapp" icon="whatsapp" href="https://wa.me/491622853472">Per WhatsApp kontaktieren</Button>
<Button variant="glass" icon="play">Cinematic Tour starten</Button>
<Button variant="ghost" iconRight="chevronRight">Mehr erfahren</Button>
```

Variants: primary · secondary · glass · ghost · dark · whatsapp. Sizes: sm · md · lg. Props: `block`, `disabled`, `href` (renders `<a>`), `icon`/`iconRight` (Icon name or node).
