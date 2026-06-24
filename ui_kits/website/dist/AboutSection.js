(function() {
  const { Button, Badge } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { IMG } = window.WF;
  const { useReveal, scrollToId } = window.WFUtil;
  const POINTS = ["Gro\xDFe Kristall-Kronleuchter", "Elegante Marmortreppe", "Helles, wei\xDFes Interieur", "Premium-Dekoration", "Gro\xDFz\xFCgige Bestuhlung", "B\xFChne, Fl\xFCgel & LED-Wand"];
  function AboutSection() {
    const ref = useReveal();
    return /* @__PURE__ */ React.createElement("section", { id: "about", className: "wf-section", ref }, /* @__PURE__ */ React.createElement("div", { className: "wf-container wf-container--wide", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "clamp(36px, 6vw, 88px)", alignItems: "center" } }, /* @__PURE__ */ React.createElement("div", { className: "reveal" }, /* @__PURE__ */ React.createElement("span", { className: "wf-eyebrow" }, "\xDCber The White Flower"), /* @__PURE__ */ React.createElement("h2", { style: { fontFamily: "var(--font-heading)", fontSize: "var(--fs-h2)", color: "var(--text-strong)", margin: "16px 0 0", lineHeight: 1.06 } }, "Eine B\xFChne f\xFCr die sch\xF6nsten Momente Ihres Lebens"), /* @__PURE__ */ React.createElement("p", { style: { fontSize: "var(--fs-body-lg)", color: "var(--text-body)", margin: "22px 0 0", lineHeight: 1.7, maxWidth: "52ch" } }, "Mitten in Dortmund erwartet Sie eine Eventlocation, die luxuri\xF6ses Ambiente mit herzlicher Gastlichkeit verbindet. Helles, wei\xDFes Interieur, glanzvolle Kronleuchter und eine imposante Treppe schaffen den perfekten Rahmen \u2013 f\xFCr Hochzeiten, Verlobungen, Firmenevents, Weihnachtsfeiern, Abitur-Galas und private Feiern."), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 20px", margin: "30px 0 34px", maxWidth: 480 } }, POINTS.map((p) => /* @__PURE__ */ React.createElement("div", { key: p, style: { display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, color: "var(--text-body)" } }, /* @__PURE__ */ React.createElement("span", { style: { width: 7, height: 7, borderRadius: "50%", background: "var(--grad-gold)", flex: "0 0 auto" } }), p))), /* @__PURE__ */ React.createElement(Button, { variant: "dark", iconRight: "arrowRight", onClick: () => scrollToId("booking") }, "Besichtigung anfragen")), /* @__PURE__ */ React.createElement("div", { className: "reveal", "data-rv": "clip", "data-d": "1", style: { position: "relative" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: "-14px", border: "1px solid var(--border-gold-soft)", borderRadius: "var(--radius-xl)", pointerEvents: "none" } }), /* @__PURE__ */ React.createElement(
      "img",
      {
        src: `${IMG}hall-3.jpeg`,
        alt: "Saal mit Treppe und Kronleuchtern",
        style: { width: "100%", height: "clamp(340px, 52vh, 560px)", objectFit: "cover", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-lg)" }
      }
    ), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: 24, bottom: 24 } }, /* @__PURE__ */ React.createElement(Badge, { variant: "gold", icon: "mapPin" }, "Dortmund")))));
  }
  window.WFAbout = AboutSection;
})();
