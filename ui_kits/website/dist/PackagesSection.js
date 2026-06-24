(function() {
  const { Card, Button, Badge, Icon, SectionHeading } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { PACKAGES } = window.WF;
  const { useReveal, scrollToId } = window.WFUtil;
  const ICONS = ["ring", "building", "sparkle"];
  function PackagesSection() {
    const ref = useReveal();
    return /* @__PURE__ */ React.createElement("section", { id: "packages", className: "wf-section bg-dark", ref }, /* @__PURE__ */ React.createElement("div", { className: "wf-container wf-container--wide" }, /* @__PURE__ */ React.createElement("div", { className: "reveal", style: { marginBottom: "var(--space-8)" } }, /* @__PURE__ */ React.createElement(
      SectionHeading,
      {
        align: "center",
        tone: "dark",
        eyebrow: "Pakete & Anfrage",
        title: "Ma\xDFgeschneidert f\xFCr Ihren Anlass",
        lead: "Jedes Event ist einzigartig \u2014 w\xE4hlen Sie eine Richtung, den Rest gestalten wir gemeinsam."
      }
    )), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 22, alignItems: "stretch" } }, PACKAGES.map((p, i) => /* @__PURE__ */ React.createElement("div", { key: p.title, className: "reveal", "data-d": i + 1, style: { position: "relative" } }, /* @__PURE__ */ React.createElement(
      Card,
      {
        variant: p.featured ? "glass" : "dark",
        frame: p.featured,
        style: { height: "100%", display: "flex", flexDirection: "column", transform: p.featured ? "translateY(-10px)" : "none" }
      },
      p.featured ? /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)" } }, /* @__PURE__ */ React.createElement(Badge, { variant: "gold", icon: "star" }, "Am beliebtesten")) : null,
      /* @__PURE__ */ React.createElement("span", { style: { width: 54, height: 54, borderRadius: "50%", display: "grid", placeItems: "center", background: "rgba(230,207,148,.12)", border: "1px solid var(--border-on-dark)", color: "var(--wf-gold-light)" } }, /* @__PURE__ */ React.createElement(Icon, { name: ICONS[i], size: 24, stroke: 1.4 })),
      /* @__PURE__ */ React.createElement("h4", { style: { fontFamily: "var(--font-heading)", fontSize: "var(--fs-h3)", color: "#fff", margin: "18px 0 6px" } }, p.title),
      /* @__PURE__ */ React.createElement("p", { style: { color: "rgba(244,236,220,.82)", lineHeight: 1.62, margin: 0, flex: 1 } }, p.text),
      /* @__PURE__ */ React.createElement("div", { style: { margin: "22px 0", paddingTop: 18, borderTop: "1px solid var(--border-on-dark)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-heading)", fontStyle: "italic", fontSize: 26, color: "var(--wf-gold-light)" } }, "Preis auf Anfrage"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "rgba(244,236,220,.55)", marginTop: 4 } }, "abh\xE4ngig von Datum, G\xE4stezahl und Leistungen")),
      /* @__PURE__ */ React.createElement(Button, { variant: p.featured ? "primary" : "secondary", block: true, iconRight: "arrowRight", onClick: () => scrollToId("booking") }, "Angebot anfragen")
    ))))));
  }
  window.WFPackages = PackagesSection;
})();
