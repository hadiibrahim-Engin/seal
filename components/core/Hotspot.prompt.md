Pulsing gold hotspot marker over imagery (3D-inspired virtual view). Parent needs `position:relative`.

```jsx
<Hotspot x="38%" y="46%" label="Kronleuchter & Lichtdesign" active={sel===0} onClick={()=>setSel(0)} />
```

Props: `label`, `active`, `x`/`y` (CSS lengths). Pulses by default; pauses + scales on hover/active and reveals the glass label.
