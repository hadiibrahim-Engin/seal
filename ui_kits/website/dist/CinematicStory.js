(function() {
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
        es.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio > 0.5) onActive(index);
        });
      }, { threshold: [0.5] });
      io.observe(el);
      return () => io.disconnect();
    }, [index]);
    return /* @__PURE__ */ React.createElement("section", { className: "scene", ref, "data-scene": index }, /* @__PURE__ */ React.createElement("div", { className: "scene__bg", ref: bgRef, style: { backgroundImage: `url(${scene.img})` } }), /* @__PURE__ */ React.createElement("div", { className: "scene__overlay" }), /* @__PURE__ */ React.createElement("div", { className: "scene__inner wf-container wf-container--wide" }, /* @__PURE__ */ React.createElement("div", { className: "reveal" }, /* @__PURE__ */ React.createElement("div", { className: "scene__no" }, String(index + 1).padStart(2, "0"), " / ", String(SCENES.length).padStart(2, "0")), /* @__PURE__ */ React.createElement("h3", { className: "scene__caption" }, scene.caption), /* @__PURE__ */ React.createElement("p", { className: "scene__text" }, scene.text), scene.cta ? /* @__PURE__ */ React.createElement("div", { style: { marginTop: 34 } }, /* @__PURE__ */ React.createElement(Button, { variant: "primary", size: "lg", iconRight: "arrowRight", onClick: () => scrollToId("booking") }, "Besichtigung buchen")) : null)));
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
    return /* @__PURE__ */ React.createElement("div", { id: "story", ref: wrapRef }, /* @__PURE__ */ React.createElement("div", { className: "wf-section bg-cinematic", style: { textAlign: "center", paddingBottom: "var(--space-7)" } }, /* @__PURE__ */ React.createElement("div", { className: "wf-container" }, /* @__PURE__ */ React.createElement(
      SectionHeading,
      {
        align: "center",
        tone: "dark",
        eyebrow: "Cinematic Tour",
        title: "Ein Ort, der Eindruck hinterl\xE4sst",
        lead: "Erleben Sie die Atmosph\xE4re von The White Flower mit einem cineastischen Blick auf Licht, Raum und Eleganz."
      }
    ))), SCENES.map((s, i) => /* @__PURE__ */ React.createElement(Scene, { key: i, scene: s, index: i, onActive: setActive })), /* @__PURE__ */ React.createElement("div", { className: "story-dots" + (dotsOn ? " is-on" : "") }, SCENES.map((s, i) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: i,
        className: "story-dot" + (i === active ? " is-active" : ""),
        "aria-label": "Szene " + (i + 1),
        title: s.caption,
        onClick: () => {
          const el = document.querySelector(`[data-scene="${i}"]`);
          if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
        }
      }
    ))));
  }
  window.WFStory = CinematicStory;
})();
