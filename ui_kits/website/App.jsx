/* App — composes the full cinematic one-page site with a premium intro. */
(function () {
  const { useState, useEffect } = React;

  const App = function () {
    const N = window;
    const [lit, setLit] = useState(false);

    // Safety net: never leave the hero hidden if the intro misbehaves.
    useEffect(() => {
      const t = setTimeout(() => setLit(true), 4200);
      return () => clearTimeout(t);
    }, []);

    return (
      <div className="wf-site">
        <N.WFIntro onLit={() => setLit(true)} />
        <N.WFNavbar />
        <N.WFHero lit={lit} />
        <N.WFStory />
        <N.WFAbout />
        <N.WFServices />
        <N.WFView3D />
        <N.WFGallery />
        <N.WFPackages />
        <N.WFBooking />
        <N.WFContact />
        <N.WFFooter />
        <N.WFSticky />
      </div>
    );
  };
  window.WFApp = App;
})();
