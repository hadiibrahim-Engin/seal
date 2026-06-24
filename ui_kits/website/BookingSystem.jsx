/* BookingSystem — 6-step booking request with progress, validation,
   availability check, summary and a premium success state. */
(function () {
  const { useState } = React;
  const DS = window.TheWhiteFlowerDesignSystem_0906f2;
  const { Button, Card, Badge, Icon, TextField, Select, Checkbox, SectionHeading } = DS;
  const { EVENT_TYPES, EXTRAS, CONTACT, waLink, mailLink } = window.WF;
  const { addBooking, newId, statusForDate } = window.WFStore;
  const Calendar = window.WFCalendar;

  const STEPS = ['Persönlich', 'Eventdetails', 'Datum & Zeit', 'Paket', 'Zusatzleistungen', 'Zusammenfassung'];
  const PACKAGE_OPTS = [
    { key: 'Hochzeitspaket', icon: 'ring', text: 'Stilvolle Hochzeiten' },
    { key: 'Business & Gala', icon: 'building', text: 'Firmen & Repräsentation' },
    { key: 'Individuelles Event', icon: 'sparkle', text: 'Private Feiern nach Maß' },
    { key: 'Besichtigungstermin', icon: 'mapPin', text: 'Nur die Location ansehen' },
  ];
  const EMPTY = { fullName: '', phone: '', email: '', eventType: '', guestCount: '', message: '', eventDate: '', startTime: '', endTime: '', timeSlot: 'Abend', packageType: '', extraServices: [] };

  function validate(step, d) {
    const e = {};
    if (step === 0) {
      if (!d.fullName.trim()) e.fullName = 'Bitte geben Sie Ihren Namen an.';
      if (!/[0-9]{6,}/.test(d.phone.replace(/[^0-9]/g, ''))) e.phone = 'Bitte geben Sie eine gültige Telefonnummer an.';
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) e.email = 'Bitte geben Sie eine gültige E-Mail an.';
    }
    if (step === 1) {
      if (!d.eventType) e.eventType = 'Bitte wählen Sie eine Eventart.';
      if (!d.guestCount || Number(d.guestCount) <= 0) e.guestCount = 'Bitte geben Sie eine gültige Gästezahl an.';
    }
    if (step === 2) {
      if (!d.eventDate) e.eventDate = 'Bitte wählen Sie ein Datum.';
      else {
        const st = statusForDate(d.eventDate);
        if (st === 'blocked' || st === 'confirmed') e.eventDate = 'Dieses Datum ist aktuell nicht verfügbar. Bitte wählen Sie ein anderes Datum oder kontaktieren Sie uns direkt.';
        if (new Date(d.eventDate) < new Date(new Date().toDateString())) e.eventDate = 'Bitte wählen Sie ein Datum in der Zukunft.';
      }
    }
    if (step === 3) { if (!d.packageType) e.packageType = 'Bitte wählen Sie ein Paket.'; }
    return e;
  }

  function BookingSystem() {
    const [step, setStep] = useState(0);
    const [d, setD] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [done, setDone] = useState(null);

    const set = (patch) => setD((p) => ({ ...p, ...patch }));
    const toggleExtra = (x) => set({ extraServices: d.extraServices.includes(x) ? d.extraServices.filter((s) => s !== x) : [...d.extraServices, x] });

    const next = () => {
      const e = validate(step, d);
      setErrors(e);
      if (Object.keys(e).length) return;
      if (step < STEPS.length - 1) setStep(step + 1);
    };
    const back = () => { setErrors({}); setStep((s) => Math.max(0, s - 1)); };

    const submit = () => {
      const booking = { id: newId(), ...d, guestCount: Number(d.guestCount), status: 'new', createdAt: new Date().toISOString(), adminNotes: '' };
      addBooking(booking);
      setDone(booking);
    };

    if (done) return <Success booking={done} onReset={() => { setDone(null); setD(EMPTY); setStep(0); }} />;

    return (
      <section id="booking" className="wf-section bg-cream">
        <div className="wf-container" style={{ maxWidth: 920 }}>
          <div style={{ marginBottom: 'var(--space-7)' }}>
            <SectionHeading align="center" eyebrow="Buchungsanfrage"
              title="Sichern Sie sich Ihren Wunschtermin"
              lead="In wenigen Schritten zur unverbindlichen Anfrage — wir bestätigen Verfügbarkeit und Details persönlich." />
          </div>

          <Stepper step={step} />

          <Card variant="solid" style={{ marginTop: 28, padding: 'clamp(22px, 4vw, 44px)' }}>
            {step === 0 && (
              <Grid>
                <TextField label="Vollständiger Name" icon="users" required value={d.fullName} error={errors.fullName}
                  onChange={(e) => set({ fullName: e.target.value })} placeholder="Vor- und Nachname" />
                <TextField label="Telefonnummer" icon="phone" required value={d.phone} error={errors.phone}
                  onChange={(e) => set({ phone: e.target.value })} placeholder="+49 …" />
                <div style={{ gridColumn: '1 / -1' }}>
                  <TextField label="E-Mail-Adresse" type="email" icon="mail" required value={d.email} error={errors.email}
                    onChange={(e) => set({ email: e.target.value })} placeholder="ihre@email.de" />
                </div>
              </Grid>
            )}
            {step === 1 && (
              <Grid>
                <Select label="Eventart" placeholder="Bitte wählen…" required value={d.eventType} error={errors.eventType}
                  options={EVENT_TYPES} onChange={(e) => set({ eventType: e.target.value })} />
                <TextField label="Erwartete Gästezahl" type="number" min="1" icon="users" required value={d.guestCount} error={errors.guestCount}
                  onChange={(e) => set({ guestCount: e.target.value })} placeholder="z. B. 120" />
                <div style={{ gridColumn: '1 / -1' }}>
                  <TextField label="Zusätzliche Nachricht" as="textarea" value={d.message}
                    onChange={(e) => set({ message: e.target.value })} placeholder="Erzählen Sie uns von Ihrem Event…" />
                </div>
                {errors.eventType ? null : null}
              </Grid>
            )}
            {step === 2 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
                <div>
                  <Label>Wunschdatum *</Label>
                  <Calendar value={d.eventDate} onSelect={(ds) => { set({ eventDate: ds }); setErrors((x) => ({ ...x, eventDate: undefined })); }} />
                  {errors.eventDate ? <Err>{errors.eventDate}</Err> : null}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <TextField label="Startzeit" type="time" icon="clock" value={d.startTime} onChange={(e) => set({ startTime: e.target.value })} />
                  <TextField label="Endzeit" type="time" icon="clock" value={d.endTime} onChange={(e) => set({ endTime: e.target.value })} />
                  <div>
                    <Label>Zeitraum</Label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {['Vormittag', 'Abend', 'Ganzer Tag'].map((t) => (
                        <button key={t} onClick={() => set({ timeSlot: t })}
                          style={{ flex: 1, padding: '11px 6px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 12.5, fontWeight: 600, letterSpacing: '.04em',
                            border: '1px solid ' + (d.timeSlot === t ? 'var(--wf-gold)' : 'var(--border-hairline)'),
                            background: d.timeSlot === t ? 'rgba(198,161,91,.14)' : 'var(--wf-white)', color: d.timeSlot === t ? 'var(--wf-gold-deep)' : 'var(--text-body)' }}>{t}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
                  {PACKAGE_OPTS.map((p) => {
                    const sel = d.packageType === p.key;
                    return (
                      <button key={p.key} onClick={() => { set({ packageType: p.key }); setErrors({}); }}
                        style={{ textAlign: 'left', padding: 20, borderRadius: 'var(--radius-md)', cursor: 'pointer',
                          border: '1px solid ' + (sel ? 'var(--wf-gold)' : 'var(--border-hairline)'),
                          background: sel ? 'rgba(198,161,91,.10)' : 'var(--wf-white)', boxShadow: sel ? 'var(--glow-gold)' : 'var(--shadow-xs)', transition: 'all .2s' }}>
                        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Icon name={p.icon} size={24} stroke={1.4} color="var(--wf-gold-deep)" />
                          {sel ? <Icon name="check" size={18} stroke={2.4} color="var(--wf-gold-deep)" /> : null}
                        </span>
                        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: 'var(--text-strong)', marginTop: 12 }}>{p.key}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{p.text}</div>
                      </button>
                    );
                  })}
                </div>
                {errors.packageType ? <Err>{errors.packageType}</Err> : null}
              </div>
            )}
            {step === 4 && (
              <div>
                <Label>Zusatzleistungen (optional)</Label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                  {EXTRAS.map((x) => <Checkbox key={x} label={x} checked={d.extraServices.includes(x)} onChange={() => toggleExtra(x)} />)}
                </div>
              </div>
            )}
            {step === 5 && <Summary d={d} />}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32, gap: 12, flexWrap: 'wrap' }}>
              <Button variant="ghost" icon="chevronLeft" onClick={back} disabled={step === 0}>Zurück</Button>
              {step < STEPS.length - 1
                ? <Button variant="primary" iconRight="arrowRight" onClick={next}>Weiter</Button>
                : <Button variant="primary" iconRight="arrowRight" onClick={submit}>Buchungsanfrage senden</Button>}
            </div>
          </Card>
        </div>
      </section>
    );
  }

  /* --- sub-components --- */
  function Stepper({ step }) {
    return (
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        {STEPS.map((label, i) => {
          const state = i < step ? 'done' : i === step ? 'now' : 'todo';
          return (
            <React.Fragment key={label}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 12.5, fontWeight: 600, fontFamily: 'var(--font-body)',
                  background: state === 'todo' ? 'transparent' : 'var(--grad-gold)', color: state === 'todo' ? 'var(--text-muted)' : 'var(--wf-ink)',
                  border: '1px solid ' + (state === 'todo' ? 'var(--border-hairline)' : 'transparent') }}>
                  {state === 'done' ? <Icon name="check" size={14} stroke={2.6} /> : i + 1}
                </span>
                <span style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: state === 'now' ? 'var(--text-strong)' : 'var(--text-muted)', display: window.innerWidth < 760 ? 'none' : 'inline' }}>{label}</span>
              </div>
              {i < STEPS.length - 1 ? <span style={{ width: 'clamp(10px, 3vw, 40px)', height: 1, background: i < step ? 'var(--wf-gold)' : 'var(--border-hairline)' }} /> : null}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  function Summary({ d }) {
    const rows = [
      ['Name', d.fullName], ['Telefon', d.phone], ['E-Mail', d.email],
      ['Eventart', d.eventType], ['Gästezahl', d.guestCount], ['Datum', d.eventDate],
      ['Uhrzeit', [d.startTime, d.endTime].filter(Boolean).join(' – ')], ['Zeitraum', d.timeSlot],
      ['Paket', d.packageType], ['Zusatzleistungen', d.extraServices.join(', ') || '—'], ['Nachricht', d.message || '—'],
    ];
    return (
      <div>
        <Label>Zusammenfassung</Label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 0, border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {rows.map(([k, v], i) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 12, padding: '13px 18px', background: i % 2 ? 'var(--wf-ivory)' : 'var(--wf-white)' }}>
              <span style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text-muted)', paddingTop: 2 }}>{k}</span>
              <span style={{ fontSize: 15, color: 'var(--text-strong)' }}>{v || '—'}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 14, lineHeight: 1.6 }}>
          Mit dem Absenden stellen Sie eine unverbindliche Anfrage. Wir prüfen die Verfügbarkeit und melden uns persönlich bei Ihnen.
        </p>
      </div>
    );
  }

  function Success({ booking, onReset }) {
    return (
      <section id="booking" className="wf-section bg-cinematic">
        <div className="wf-container" style={{ maxWidth: 700, textAlign: 'center' }}>
          <span style={{ width: 84, height: 84, borderRadius: '50%', display: 'grid', placeItems: 'center', margin: '0 auto 26px', background: 'var(--grad-gold)', color: 'var(--wf-ink)', boxShadow: 'var(--glow-gold)' }}>
            <Icon name="check" size={40} stroke={2.4} />
          </span>
          <Badge variant="gold">Anfrage {booking.id}</Badge>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-h2)', color: '#fff', margin: '18px 0 0' }}>Vielen Dank! Ihre Anfrage wurde erfolgreich übermittelt.</h2>
          <p style={{ color: 'rgba(244,236,220,.82)', fontSize: 'var(--fs-body-lg)', margin: '16px 0 34px', lineHeight: 1.6 }}>
            Wir melden uns zeitnah bei Ihnen, um die Details und Verfügbarkeit zu bestätigen.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button variant="whatsapp" size="lg" icon="whatsapp" href={waLink(booking)} target="_blank" rel="noopener">Weiter über WhatsApp</Button>
            <Button variant="secondary" size="lg" icon="mail" href={mailLink(booking)}>Details per E-Mail senden</Button>
          </div>
          <div style={{ marginTop: 26 }}>
            <Button variant="ghost" onClick={onReset}>Neue Anfrage stellen</Button>
          </div>
        </div>
      </section>
    );
  }

  const Grid = ({ children }) => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>{children}</div>;
  const Label = ({ children }) => <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 14 }}>{children}</div>;
  const Err = ({ children }) => <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--wf-danger)', fontSize: 13, marginTop: 12 }}><Icon name="x" size={14} />{children}</div>;

  window.WFBooking = BookingSystem;
})();
