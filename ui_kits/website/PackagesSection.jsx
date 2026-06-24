/* PackagesSection — three offer cards, "Preis auf Anfrage". */
(function () {
  const { Card, Button, Badge, Icon, SectionHeading } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { PACKAGES } = window.WF;
  const { useReveal, scrollToId } = window.WFUtil;

  const ICONS = ['ring', 'building', 'sparkle'];

  function PackagesSection() {
    const ref = useReveal();
    return (
      <section id="packages" className="wf-section bg-dark" ref={ref}>
        <div className="wf-container wf-container--wide">
          <div className="reveal" style={{ marginBottom: 'var(--space-8)' }}>
            <SectionHeading align="center" tone="dark"
              eyebrow="Pakete & Anfrage"
              title="Maßgeschneidert für Ihren Anlass"
              lead="Jedes Event ist einzigartig — wählen Sie eine Richtung, den Rest gestalten wir gemeinsam." />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 22, alignItems: 'stretch' }}>
            {PACKAGES.map((p, i) => (
              <div key={p.title} className="reveal" data-d={i + 1} style={{ position: 'relative' }}>
                <Card variant={p.featured ? 'glass' : 'dark'} frame={p.featured}
                  style={{ height: '100%', display: 'flex', flexDirection: 'column', transform: p.featured ? 'translateY(-10px)' : 'none' }}>
                  {p.featured ? (
                    <div style={{ position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)' }}>
                      <Badge variant="gold" icon="star">Am beliebtesten</Badge>
                    </div>
                  ) : null}
                  <span style={{ width: 54, height: 54, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'rgba(230,207,148,.12)', border: '1px solid var(--border-on-dark)', color: 'var(--wf-gold-light)' }}>
                    <Icon name={ICONS[i]} size={24} stroke={1.4} />
                  </span>
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-h3)', color: '#fff', margin: '18px 0 6px' }}>{p.title}</h4>
                  <p style={{ color: 'rgba(244,236,220,.82)', lineHeight: 1.62, margin: 0, flex: 1 }}>{p.text}</p>
                  <div style={{ margin: '22px 0', paddingTop: 18, borderTop: '1px solid var(--border-on-dark)' }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', fontSize: 26, color: 'var(--wf-gold-light)' }}>Preis auf Anfrage</div>
                    <div style={{ fontSize: 12.5, color: 'rgba(244,236,220,.55)', marginTop: 4 }}>abhängig von Datum, Gästezahl und Leistungen</div>
                  </div>
                  <Button variant={p.featured ? 'primary' : 'secondary'} block iconRight="arrowRight" onClick={() => scrollToId('booking')}>
                    Angebot anfragen
                  </Button>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  window.WFPackages = PackagesSection;
})();
