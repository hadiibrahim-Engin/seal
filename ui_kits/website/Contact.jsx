/* ContactSection, StickyContactButtons, Footer. */
(function () {
  const { Button, Card, Icon, SectionHeading } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { CONTACT, BADGES, waLink, mailLink } = window.WF;
  const { useReveal, scrollToId } = window.WFUtil;

  function ContactSection() {
    const ref = useReveal();
    const rows = [
      { icon: 'mapPin', label: 'Adresse', value: CONTACT.address },
      { icon: 'phone', label: 'Telefon', value: CONTACT.phoneDisplay, href: 'tel:' + CONTACT.phoneDial },
      { icon: 'mail', label: 'E-Mail', value: CONTACT.email, href: 'mailto:' + CONTACT.email },
      { icon: 'sparkle', label: 'Website', value: CONTACT.website, href: 'https://' + CONTACT.website },
    ];
    return (
      <section id="contact" className="wf-section" ref={ref}>
        <div className="wf-container wf-container--wide" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'clamp(28px, 5vw, 64px)', alignItems: 'stretch' }}>
          <div className="reveal">
            <SectionHeading eyebrow="Kontakt"
              title="Wir freuen uns auf Ihren Besuch"
              lead="Vereinbaren Sie eine persönliche Besichtigung — wir nehmen uns Zeit für Ihre Fragen und Ihr Event." />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '30px 0 30px' }}>
              {rows.map((r) => (
                <a key={r.label} href={r.href || undefined} target={r.href && r.href.startsWith('http') ? '_blank' : undefined} rel="noopener"
                  style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 0', borderBottom: '1px solid var(--border-hairline)', textDecoration: 'none', color: 'inherit' }}>
                  <span style={{ width: 46, height: 46, borderRadius: '50%', flex: '0 0 auto', display: 'grid', placeItems: 'center', background: 'rgba(198,161,91,.12)', border: '1px solid var(--border-gold-soft)', color: 'var(--wf-gold-deep)' }}>
                    <Icon name={r.icon} size={20} stroke={1.5} />
                  </span>
                  <span>
                    <span style={{ display: 'block', fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{r.label}</span>
                    <span style={{ display: 'block', fontSize: 16, color: 'var(--text-strong)', marginTop: 2 }}>{r.value}</span>
                  </span>
                </a>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Button variant="whatsapp" icon="whatsapp" href={waLink()} target="_blank" rel="noopener">WhatsApp schreiben</Button>
              <Button variant="dark" icon="phone" href={'tel:' + CONTACT.phoneDial}>Anrufen</Button>
              <Button variant="secondary" icon="mail" href={mailLink()}>E-Mail senden</Button>
            </div>
          </div>
          <div className="reveal" data-d="1">
            <Card variant="dark" style={{ height: '100%', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'relative', flex: 1, minHeight: 280, background: 'url(../../assets/hall/hall-2.jpeg) center/cover' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'var(--overlay-gold-wash)' }} />
                <div style={{ position: 'absolute', left: 24, top: 24 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 'var(--radius-pill)', background: 'var(--surface-glass-dark)', WebkitBackdropFilter: 'var(--glass-blur)', backdropFilter: 'var(--glass-blur)', border: '1px solid var(--border-on-dark)', color: '#f4ecdc', fontSize: 12, letterSpacing: '.1em' }}>
                    <Icon name="mapPin" size={16} color="var(--wf-gold-light)" /> {CONTACT.city}
                  </span>
                </div>
              </div>
              <div style={{ padding: 26 }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 24, color: '#fff' }}>The White Flower</div>
                <div style={{ color: 'rgba(244,236,220,.7)', marginTop: 6 }}>{CONTACT.address}</div>
                <Button variant="primary" block style={{ marginTop: 18 }} iconRight="arrowRight" onClick={() => scrollToId('booking')}>Besichtigung anfragen</Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  function StickyContactButtons() {
    return (
      <div className="sticky-c">
        <a className="sticky-c__btn sticky-c__btn--wa" href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp"><Icon name="whatsapp" size={24} /></a>
        <a className="sticky-c__btn sticky-c__btn--phone" href={'tel:' + CONTACT.phoneDial} aria-label="Anrufen"><Icon name="phone" size={22} /></a>
        <a className="sticky-c__btn sticky-c__btn--mail" href={mailLink()} aria-label="E-Mail"><Icon name="mail" size={22} /></a>
      </div>
    );
  }

  function Footer() {
    return (
      <footer className="foot">
        <div className="wf-container wf-container--wide" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, paddingBottom: 'var(--space-7)' }}>
          <div style={{ maxWidth: 320 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: '.18em', color: '#f6efde', textTransform: 'uppercase' }}>The White Flower</div>
            <div style={{ fontSize: 10, letterSpacing: '.34em', textTransform: 'uppercase', color: 'var(--wf-gold)', marginTop: 6 }}>Luxury Eventlocation</div>
            <p style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', fontSize: 19, color: 'rgba(244,236,220,.8)', marginTop: 20, lineHeight: 1.4 }}>
              „Exklusive Momente verdienen eine exklusive Location.“
            </p>
          </div>
          <div>
            <FootHead>Kontakt</FootHead>
            <p style={{ margin: '0 0 6px' }}>{CONTACT.address}</p>
            <p style={{ margin: '0 0 6px' }}><a href={'tel:' + CONTACT.phoneDial}>{CONTACT.phoneDisplay}</a></p>
            <p style={{ margin: '0 0 6px' }}><a href={'mailto:' + CONTACT.email}>{CONTACT.email}</a></p>
            <p style={{ margin: 0 }}><a href={'https://' + CONTACT.website} target="_blank" rel="noopener">{CONTACT.website}</a></p>
          </div>
          <div>
            <FootHead>Leistungen</FootHead>
            {[...BADGES, 'Private Events'].map((b) => <p key={b} style={{ margin: '0 0 6px' }}>{b}</p>)}
          </div>
          <div>
            <FootHead>Social</FootHead>
            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
              {['Instagram', 'Facebook', 'TikTok'].map((s) => (
                <span key={s} style={{ padding: '7px 12px', border: '1px solid var(--border-on-dark)', borderRadius: 'var(--radius-pill)', fontSize: 11, letterSpacing: '.06em' }}>{s}</span>
              ))}
            </div>
            <p style={{ fontSize: 11, color: 'rgba(244,236,220,.4)', marginTop: 18 }}>Social-Media-Profile folgen in Kürze.</p>
          </div>
        </div>
        <div className="wf-container wf-container--wide" style={{ borderTop: '1px solid var(--border-on-dark)', paddingTop: 22, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: 12, color: 'rgba(244,236,220,.45)' }}>
          <span>© {new Date().getFullYear()} The White Flower · {CONTACT.city}</span>
          <span>Impressum · Datenschutz · <a href="admin.html">Admin</a></span>
        </div>
      </footer>
    );
  }
  const FootHead = ({ children }) => <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '.26em', textTransform: 'uppercase', color: 'var(--wf-gold)', marginBottom: 16 }}>{children}</div>;

  window.WFContact = ContactSection;
  window.WFSticky = StickyContactButtons;
  window.WFFooter = Footer;
})();
