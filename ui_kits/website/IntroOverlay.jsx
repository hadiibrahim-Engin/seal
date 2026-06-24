/* IntroOverlay — premium cinematic page-entry: brand reveal, then the
   curtains part to unveil the site. Locks scroll while busy; skippable. */
(function () {
  const { useState, useEffect, useCallback } = React;
  const { CONTACT } = window.WF;

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function IntroOverlay({ onLit }) {
    // phase: 'busy' (curtains closed, brand animating) → 'exiting' → 'done'
    const [phase, setPhase] = useState('busy');
    const [lit, setLit] = useState(false);

    const begin = useCallback(() => {
      setPhase((p) => (p === 'busy' ? 'exiting' : p));
    }, []);

    useEffect(() => {
      document.body.classList.add('intro-lock');
      // light the gold hairlines mid-sequence
      const tLit = setTimeout(() => setLit(true), REDUCED ? 120 : 700);
      // auto-open the curtains
      const tOpen = setTimeout(begin, REDUCED ? 600 : 2500);
      return () => { clearTimeout(tLit); clearTimeout(tOpen); };
    }, [begin]);

    useEffect(() => {
      if (phase !== 'exiting') return;
      // trigger the page's own entrance animations as curtains part
      if (onLit) onLit();
      const t = setTimeout(() => {
        setPhase('done');
        document.body.classList.remove('intro-lock');
      }, REDUCED ? 360 : 1150);
      return () => clearTimeout(t);
    }, [phase, onLit]);

    if (phase === 'done') return null;

    const cls = 'intro' + (phase === 'busy' ? ' is-busy' : '') + (lit ? ' is-lit' : '') + (phase === 'exiting' ? ' is-exiting' : '');
    return (
      <div className={cls} onClick={begin} role="presentation">
        <div className="intro__panel intro__panel--top" />
        <div className="intro__panel intro__panel--bot" />
        <div className="intro__core">
          <img className="intro__mark" src="../../assets/logo-emblem.png" alt="" />
          <div className="intro__name">The White Flower</div>
          <div className="intro__sub">Luxury Eventlocation · {CONTACT.city}</div>
          <div className="intro__line" />
        </div>
      </div>
    );
  }

  window.WFIntro = IntroOverlay;
})();
