/* ServicesSection — six premium service cards. */
(function () {
  const { Card, Button, Icon, SectionHeading } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { SERVICES } = window.WF;
  const { useReveal, scrollToId } = window.WFUtil;

  function ServicesSection() {
    const ref = useReveal();
    return (
      <section id="services" className="wf-section bg-cream" ref={ref}>
        <div className="wf-container wf-container--wide">
          <div className="reveal" style={{ marginBottom: 'var(--space-8)' }}>
            <SectionHeading align="center"
              eyebrow="Unsere Leistungen"
              title="Für jeden Anlass der passende Rahmen"
              lead="Sechs Eventformate – ein gemeinsamer Anspruch: ein unvergesslicher Abend in exklusivem Ambiente." />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 22 }}>
            {SERVICES.map((s, i) => (
              <div key={s.title} className="reveal" data-rv="scale" data-d={(i % 3) + 1}>
                <Card variant="solid" frame hover style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ width: 56, height: 56, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'rgba(198,161,91,.12)', border: '1px solid var(--border-gold-soft)', color: 'var(--wf-gold-deep)' }}>
                    <Icon name={s.icon} size={26} stroke={1.4} />
                  </span>
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-h4)', color: 'var(--text-strong)', margin: '20px 0 8px' }}>{s.title}</h4>
                  <p style={{ fontSize: 15, color: 'var(--text-body)', margin: 0, lineHeight: 1.62, flex: 1 }}>{s.text}</p>
                  <div style={{ marginTop: 22 }}>
                    <Button variant="ghost" iconRight="arrowRight" onClick={() => scrollToId('booking')}>Anfrage stellen</Button>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  window.WFServices = ServicesSection;
})();
