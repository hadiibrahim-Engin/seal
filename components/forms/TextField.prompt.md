Labelled input / textarea for the booking form.

```jsx
<TextField label="Vollständiger Name" icon="users" required placeholder="Vor- und Nachname" />
<TextField label="E-Mail-Adresse" type="email" icon="mail" error="Bitte geben Sie eine gültige E-Mail an." />
<TextField label="Zusätzliche Nachricht" as="textarea" placeholder="Erzählen Sie uns von Ihrem Event…" />
```

Props: `label`, `as` (input|textarea), `icon`, `error` (string shows German message), `required`, `tone` (light|dark). Forwards all native input/textarea attrs.
