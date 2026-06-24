/* GallerySection — editorial image grid with hover zoom + lightbox. */
(function () {
  const { useState, useEffect } = React;
  const { Icon, SectionHeading, Badge } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { GALLERY } = window.WF;
  const { useReveal } = window.WFUtil;

  // span pattern for a dynamic mosaic (5 images)
  const SPANS = [
    { c: 'span 7', r: 'span 2' },
    { c: 'span 5', r: 'span 1' },
    { c: 'span 5', r: 'span 1' },
    { c: 'span 5', r: 'span 1' },
    { c: 'span 7', r: 'span 1' },
  ];

  function GallerySection() {
    const ref = useReveal();
    const [open, setOpen] = useState(null);
    useEffect(() => {
      const onKey = (e) => { if (e.key === 'Escape') setOpen(null); if (open != null && e.key === 'ArrowRight') setOpen((o) => (o + 1) % GALLERY.length); if (open != null && e.key === 'ArrowLeft') setOpen((o) => (o - 1 + GALLERY.length) % GALLERY.length); };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    return (
      <section id="gallery" className="wf-section" ref={ref}>
        <div className="wf-container wf-container--wide">
          <div className="reveal" style={{ marginBottom: 'var(--space-7)' }}>
            <SectionHeading align="center" eyebrow="Galerie"
              title="Eindrücke aus unserer Location"
              lead="Ein erster Blick in die Räume — die schönsten Details warten auf Ihren Besuch." />
          </div>
          <div className="reveal wf-gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gridAutoRows: 'clamp(150px, 22vh, 230px)', gap: 16 }}>
            {GALLERY.map((g, i) => (
              <figure key={i} onClick={() => setOpen(i)}
                style={{ position: 'relative', margin: 0, gridColumn: SPANS[i].c, gridRow: SPANS[i].r, borderRadius: 'var(--radius-md)', overflow: 'hidden', cursor: 'pointer', boxShadow: 'var(--shadow-md)' }}
                className="gal-fig">
                <img src={g.img} alt={g.caption}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 1.1s var(--ease-cinematic)' }} />
                <figcaption style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', padding: 18, background: 'linear-gradient(180deg, rgba(87,75,44,.0) 40%, rgba(11,9,7,.78))', opacity: 0, transition: 'opacity .5s var(--ease-soft)' }} className="gal-cap">
                  <div>
                    <Badge variant="gold" size="sm">Ansicht</Badge>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: '#fff', marginTop: 8 }}>{g.caption}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {open != null ? (
          <div onClick={() => setOpen(null)}
            style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(11,9,7,.92)', display: 'grid', placeItems: 'center', padding: 'clamp(16px,5vw,72px)', cursor: 'zoom-out', animation: 'rise .4s var(--ease-soft)' }}>
            <button onClick={(e) => { e.stopPropagation(); setOpen(null); }} aria-label="Schließen"
              style={{ position: 'absolute', top: 22, right: 24, width: 48, height: 48, borderRadius: '50%', background: 'var(--surface-glass-dark)', border: '1px solid var(--border-on-dark)', color: '#f4ecdc', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
              <Icon name="x" size={22} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + GALLERY.length) % GALLERY.length); }} aria-label="Zurück"
              style={lbArrow('left')}><Icon name="chevronLeft" size={26} /></button>
            <figure style={{ margin: 0, maxWidth: 1100, width: '100%', textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
              <img src={GALLERY[open].img} alt={GALLERY[open].caption}
                style={{ width: '100%', maxHeight: '78vh', objectFit: 'contain', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-float)' }} />
              <figcaption style={{ marginTop: 16, color: 'var(--wf-gold-light)', fontFamily: 'var(--font-display)', letterSpacing: '.24em', textTransform: 'uppercase', fontSize: 12 }}>
                {GALLERY[open].caption} · {open + 1} / {GALLERY.length}
              </figcaption>
            </figure>
            <button onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % GALLERY.length); }} aria-label="Weiter"
              style={lbArrow('right')}><Icon name="chevronRight" size={26} /></button>
          </div>
        ) : null}
      </section>
    );
  }

  function lbArrow(side) {
    return { position: 'absolute', top: '50%', [side]: 'clamp(12px,3vw,40px)', transform: 'translateY(-50%)', width: 54, height: 54, borderRadius: '50%', background: 'var(--surface-glass-dark)', border: '1px solid var(--border-on-dark)', color: '#f4ecdc', display: 'grid', placeItems: 'center', cursor: 'pointer' };
  }
  window.WFGallery = GallerySection;
})();
