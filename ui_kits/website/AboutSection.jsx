/* AboutSection — two-column: editorial text + framed image. */
(function () {
  const { Button, Badge } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { IMG } = window.WF;
  const { useReveal, scrollToId } = window.WFUtil;

  const POINTS = ['Große Kristall-Kronleuchter', 'Elegante Marmortreppe', 'Helles, weißes Interieur', 'Premium-Dekoration', 'Großzügige Bestuhlung', 'Bühne, Flügel & LED-Wand'];

  function AboutSection() {
    const ref = useReveal();
    return (
      <section id="about" className="wf-section" ref={ref}>
        <div className="wf-container wf-container--wide" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'clamp(36px, 6vw, 88px)', alignItems: 'center' }}>
          <div className="reveal">
            <span className="wf-eyebrow">Über The White Flower</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-h2)', color: 'var(--text-strong)', margin: '16px 0 0', lineHeight: 1.06 }}>
              Eine Bühne für die schönsten Momente Ihres Lebens
            </h2>
            <p style={{ fontSize: 'var(--fs-body-lg)', color: 'var(--text-body)', margin: '22px 0 0', lineHeight: 1.7, maxWidth: '52ch' }}>
              Mitten in Dortmund erwartet Sie eine Eventlocation, die luxuriöses Ambiente mit
              herzlicher Gastlichkeit verbindet. Helles, weißes Interieur, glanzvolle Kronleuchter
              und eine imposante Treppe schaffen den perfekten Rahmen – für Hochzeiten, Verlobungen,
              Firmenevents, Weihnachtsfeiern, Abitur-Galas und private Feiern.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 20px', margin: '30px 0 34px', maxWidth: 480 }}>
              {POINTS.map((p) => (
                <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, color: 'var(--text-body)' }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--grad-gold)', flex: '0 0 auto' }} />{p}
                </div>
              ))}
            </div>
            <Button variant="dark" iconRight="arrowRight" onClick={() => scrollToId('booking')}>Besichtigung anfragen</Button>
          </div>
          <div className="reveal" data-rv="clip" data-d="1" style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', inset: '-14px', border: '1px solid var(--border-gold-soft)', borderRadius: 'var(--radius-xl)', pointerEvents: 'none' }} />
            <img src={`${IMG}hall-3.jpeg`} alt="Saal mit Treppe und Kronleuchtern"
              style={{ width: '100%', height: 'clamp(340px, 52vh, 560px)', objectFit: 'cover', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }} />
            <div style={{ position: 'absolute', left: 24, bottom: 24 }}>
              <Badge variant="gold" icon="mapPin">Dortmund</Badge>
            </div>
          </div>
        </div>
      </section>
    );
  }
  window.WFAbout = AboutSection;
})();
