(function() {
  const { useState, useEffect, useCallback } = React;
  const { CONTACT } = window.WF;
  const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function IntroOverlay({ onLit }) {
    const [phase, setPhase] = useState("busy");
    const [lit, setLit] = useState(false);
    const begin = useCallback(() => {
      setPhase((p) => p === "busy" ? "exiting" : p);
    }, []);
    useEffect(() => {
      document.body.classList.add("intro-lock");
      const tLit = setTimeout(() => setLit(true), REDUCED ? 120 : 700);
      const tOpen = setTimeout(begin, REDUCED ? 600 : 2500);
      return () => {
        clearTimeout(tLit);
        clearTimeout(tOpen);
      };
    }, [begin]);
    useEffect(() => {
      if (phase !== "exiting") return;
      if (onLit) onLit();
      const t = setTimeout(() => {
        setPhase("done");
        document.body.classList.remove("intro-lock");
      }, REDUCED ? 360 : 1150);
      return () => clearTimeout(t);
    }, [phase, onLit]);
    if (phase === "done") return null;
    const cls = "intro" + (phase === "busy" ? " is-busy" : "") + (lit ? " is-lit" : "") + (phase === "exiting" ? " is-exiting" : "");
    return /* @__PURE__ */ React.createElement("div", { className: cls, onClick: begin, role: "presentation" }, /* @__PURE__ */ React.createElement("div", { className: "intro__panel intro__panel--top" }), /* @__PURE__ */ React.createElement("div", { className: "intro__panel intro__panel--bot" }), /* @__PURE__ */ React.createElement("div", { className: "intro__core" }, /* @__PURE__ */ React.createElement("img", { className: "intro__mark", src: "../../assets/logo-emblem.png", alt: "" }), /* @__PURE__ */ React.createElement("div", { className: "intro__name" }, "The White Flower"), /* @__PURE__ */ React.createElement("div", { className: "intro__sub" }, "Luxury Eventlocation \xB7 ", CONTACT.city), /* @__PURE__ */ React.createElement("div", { className: "intro__line" })));
  }
  window.WFIntro = IntroOverlay;
})();
