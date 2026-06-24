/* AvailabilityCalendar — month grid with availability states.
   mode="select": pick a future, non-blocked/confirmed date.
   mode="admin": click toggles a date's blocked status. */
(function () {
  const { useState } = React;
  const { Icon } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { statusForDate } = window.WFStore;

  const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const DOW = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const COLORS = {
    available: { bg: 'transparent', fg: 'var(--text-body)', dot: 'transparent' },
    pending:   { bg: 'rgba(184,134,47,.14)', fg: '#8a6420', dot: '#b8862f' },
    confirmed: { bg: 'rgba(79,122,74,.16)', fg: '#3f6b3a', dot: '#4f7a4a' },
    blocked:   { bg: 'rgba(36,31,22,.10)', fg: '#9a8c71', dot: '#241f16' },
  };

  function iso(y, m, d) { return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`; }

  function AvailabilityCalendar({ value, onSelect, mode = 'select', tone = 'light', refreshKey }) {
    const now = new Date();
    const [view, setView] = useState({ y: now.getFullYear(), m: now.getMonth() });
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const first = new Date(view.y, view.m, 1);
    const startDow = (first.getDay() + 6) % 7; // Mon=0
    const days = new Date(view.y, view.m + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startDow; i++) cells.push(null);
    for (let d = 1; d <= days; d++) cells.push(d);

    const dark = tone === 'dark';
    const move = (delta) => setView((v) => { const m = v.m + delta; return { y: v.y + Math.floor(m / 12), m: (m % 12 + 12) % 12 }; });

    return (
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: dark ? '#fff' : 'var(--text-strong)' }}>{MONTHS[view.m]} {view.y}</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => move(-1)} style={navBtn(dark)} aria-label="Vorheriger Monat"><Icon name="chevronLeft" size={16} /></button>
            <button onClick={() => move(1)} style={navBtn(dark)} aria-label="Nächster Monat"><Icon name="chevronRight" size={16} /></button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
          {DOW.map((d) => <div key={d} style={{ textAlign: 'center', fontSize: 10.5, letterSpacing: '.1em', textTransform: 'uppercase', color: dark ? 'rgba(231,216,160,.5)' : 'var(--text-muted)', paddingBottom: 4 }}>{d}</div>)}
          {cells.map((d, i) => {
            if (d == null) return <div key={i} />;
            const ds = iso(view.y, view.m, d);
            const dateObj = new Date(view.y, view.m, d);
            const past = dateObj < today;
            const status = statusForDate(ds);
            const locked = past || (mode === 'select' && (status === 'blocked' || status === 'confirmed'));
            const selected = value === ds;
            const c = COLORS[status];
            return (
              <button key={i} disabled={locked && mode === 'select'}
                onClick={() => { if (mode === 'admin') onSelect && onSelect(ds, status); else if (!locked) onSelect && onSelect(ds, status); }}
                title={status}
                style={{
                  position: 'relative', aspectRatio: '1', borderRadius: 'var(--radius-sm)', border: '1px solid ' + (selected ? 'var(--wf-gold)' : (dark ? 'var(--border-on-dark)' : 'var(--border-hairline)')),
                  background: selected ? 'var(--grad-gold)' : (dark && status === 'available' ? 'rgba(255,255,255,.04)' : c.bg),
                  color: selected ? 'var(--wf-ink)' : (dark && status === 'available' ? '#e9dfc9' : c.fg),
                  fontFamily: 'var(--font-body)', fontSize: 13.5, fontWeight: selected ? 600 : 400,
                  cursor: (locked && mode === 'select') ? 'not-allowed' : 'pointer', opacity: past ? 0.32 : 1,
                  boxShadow: selected ? 'var(--glow-gold-soft)' : 'none', transition: 'all .2s',
                }}>
                {d}
                {status !== 'available' && !selected ? <span style={{ position: 'absolute', bottom: 5, left: '50%', transform: 'translateX(-50%)', width: 5, height: 5, borderRadius: '50%', background: c.dot }} /> : null}
              </button>
            );
          })}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 16 }}>
          {[['available', 'Verfügbar'], ['pending', 'Angefragt'], ['confirmed', 'Gebucht'], ['blocked', 'Geblockt']].map(([k, l]) => (
            <span key={k} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 11.5, color: dark ? 'rgba(231,216,160,.66)' : 'var(--text-muted)' }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: k === 'available' ? (dark ? 'rgba(255,255,255,.25)' : 'var(--wf-taupe)') : COLORS[k].dot, border: k === 'available' ? '1px solid var(--border-hairline)' : 'none' }} />{l}
            </span>
          ))}
        </div>
      </div>
    );
  }
  function navBtn(dark) {
    return { width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center', cursor: 'pointer', background: dark ? 'rgba(255,255,255,.06)' : 'var(--wf-cream)', border: '1px solid ' + (dark ? 'var(--border-on-dark)' : 'var(--border-hairline)'), color: dark ? '#f4ecdc' : 'var(--text-body)' };
  }
  window.WFCalendar = AvailabilityCalendar;
})();
