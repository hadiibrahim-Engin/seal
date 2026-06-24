Styled native dropdown for the booking form (Eventart, Zeitraum…).

```jsx
<Select label="Eventart" placeholder="Bitte wählen…" required
  options={['Hochzeit','Verlobung','Firmenevent','Weihnachtsfeier','Abitur Gala','Private Feier','Sonstiges']} />
```

Props: `label`, `options` (string[] or {value,label}[]), `placeholder`, `required`, `tone`. Forwards native select attrs (value, onChange…).
