/* CinematicStory — scroll-driven storytelling with 5 parallax scenes + dots. */
(function () {
  const { useRef, useState, useEffect } = React;
  const { Button, SectionHeading } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { SCENES } = window.WF;
  const { scrollToId, useParallax } = window.WFUtil;

  function Scene({ scene, index, onActive }) {
    const bgRef = useParallax(0.12);
    const ref = useRef(null);
    useEffect(() => {
      const el = ref.current;
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting && e.intersectionRatio > 0.5) onActive(index); });
      }, { threshold: [0.5] });
      io.observe(el);
      return () => io.disconnect();
    }, [index]);
    return (
      <section className="scene" ref={ref} data-scene={index}>
        <div className="scene__bg" ref={bgRef} style={{ backgroundImage: `url(${scene.img})` }} />
        <div className="scene__overlay" />
        <div className="scene__inner wf-container wf-container--wide">
          <div className="reveal">
            <div className="scene__no">{String(index + 1).padStart(2, '0')} / {String(SCENES.length).padStart(2, '0')}</div>
            <h3 className="scene__caption">{scene.caption}</h3>
            <p className="scene__text">{scene.text}</p>
            {scene.cta ? (
              <div style={{ marginTop: 34 }}>
                <Button variant="primary" size="lg" iconRight="arrowRight" onClick={() => scrollToId('booking')}>
                  Besichtigung buchen
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  function CinematicStory() {
    const [active, setActive] = useState(0);
    const [dotsOn, setDotsOn] = useState(false);
    const wrapRef = useRef(null);
    useEffect(() => {
      const el = wrapRef.current;
      const io = new IntersectionObserver((es) => es.forEach((e) => setDotsOn(e.isIntersecting)), { threshold: 0.05 });
      io.observe(el);
      return () => io.disconnect();
    }, []);
    return (
      <div id="story" ref={wrapRef}>
        <div className="wf-section bg-cinematic" style={{ textAlign: 'center', paddingBottom: 'var(--space-7)' }}>
          <div className="wf-container">
            <SectionHeading align="center" tone="dark"
              eyebrow="Cinematic Tour"
              title="Ein Ort, der Eindruck hinterlässt"
              lead="Erleben Sie die Atmosphäre von The White Flower mit einem cineastischen Blick auf Licht, Raum und Eleganz." />
          </div>
        </div>
        {SCENES.map((s, i) => <Scene key={i} scene={s} index={i} onActive={setActive} />)}
        <div className={'story-dots' + (dotsOn ? ' is-on' : '')}>
          {SCENES.map((s, i) => (
            <button key={i} className={'story-dot' + (i === active ? ' is-active' : '')}
              aria-label={'Szene ' + (i + 1)} title={s.caption}
              onClick={() => { const el = document.querySelector(`[data-scene="${i}"]`); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' }); }} />
          ))}
        </div>
      </div>
    );
  }
  window.WFStory = CinematicStory;
})();
