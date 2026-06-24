Card-style checkbox / radio with gold tick — for Zusatzleistungen and option lists.

```jsx
<Checkbox label="Dekoration" defaultChecked />
<Checkbox label="Foto & Video" checked={sel.photo} onChange={e=>setSel({...sel,photo:e.target.checked})} />
<Checkbox type="radio" name="zeit" label="Abend" />
```

Props: `label`, `type` (checkbox|radio), `tone`. Controlled via `checked`+`onChange`, or uncontrolled via `defaultChecked`.
