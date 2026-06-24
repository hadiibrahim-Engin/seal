/* HeroSection — full-screen cinematic hero with slow zoom + staged reveal. */
(function () {
  const { Button, Badge, Icon } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { CONTACT, BADGES, IMG, waLink } = window.WF;
  const { scrollToId } = window.WFUtil;

  function HeroSection({ lit }) {
    const titleWords = 'Neue exklusive Traumlocation in Dortmund'.split(' ');
    return (
      <header className={'hero' + (lit ? ' hero--lit' : '')} id="top">
        <div className="hero__bg" style={{ backgroundImage: `url(${IMG}hall-1.jpeg)` }} />
        <div className="hero__overlay" />
        <div className="hero__overlay2" />
        <div className="hero__content">
          <div className="wf-container wf-container--wide">
            <div className="hero__eyebrow">
              <span className="wf-eyebrow" style={{ color: 'var(--wf-gold-light)' }}>
                Luxury Eventlocation · {CONTACT.city}
              </span>
            </div>
            <h1 className="hero__title">
              {titleWords.map((w, i) => (
                <React.Fragment key={i}>
                  <span className="w" style={{ '--i': i }}>{w}</span>{i < titleWords.length - 1 ? ' ' : ''}
                </React.Fragment>
              ))}
            </h1>
            <span className="hero__accent" />
            <p className="hero__sub">
              The White Flower verbindet luxuriöses Ambiente, elegante Details und eine
              unvergessliche Atmosphäre für Hochzeiten, Verlobungen und besondere Events.
            </p>
            <div className="hero__cta">
              <Button variant="primary" size="lg" iconRight="arrowRight" onClick={() => scrollToId('booking')}>
                Besichtigung anfragen
              </Button>
              <Button variant="whatsapp" size="lg" icon="whatsapp" href={waLink()} target="_blank" rel="noopener">
                Per WhatsApp kontaktieren
              </Button>
              <Button variant="glass" size="lg" icon="play" onClick={() => scrollToId('story')}>
                Cinematic Tour starten
              </Button>
            </div>
            <div className="hero__badges">
              {BADGES.map((b) => <Badge key={b} variant="outline">{b}</Badge>)}
            </div>
          </div>
        </div>
        <div className="hero__scroll" onClick={() => scrollToId('story')} style={{ cursor: 'pointer' }}>
          <span>Scrollen</span>
          <Icon name="arrowDown" size={18} />
        </div>
      </header>
    );
  }
  window.WFHero = HeroSection;
})();
