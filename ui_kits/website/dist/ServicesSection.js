(function() {
  const { Card, Button, Icon, SectionHeading } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { SERVICES } = window.WF;
  const { useReveal, scrollToId } = window.WFUtil;
  function ServicesSection() {
    const ref = useReveal();
    return /* @__PURE__ */ React.createElement("section", { id: "services", className: "wf-section bg-cream", ref }, /* @__PURE__ */ React.createElement("div", { className: "wf-container wf-container--wide" }, /* @__PURE__ */ React.createElement("div", { className: "reveal", style: { marginBottom: "var(--space-8)" } }, /* @__PURE__ */ React.createElement(
      SectionHeading,
      {
        align: "center",
        eyebrow: "Unsere Leistungen",
        title: "F\xFCr jeden Anlass der passende Rahmen",
        lead: "Sechs Eventformate \u2013 ein gemeinsamer Anspruch: ein unvergesslicher Abend in exklusivem Ambiente."
      }
    )), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 22 } }, SERVICES.map((s, i) => /* @__PURE__ */ React.createElement("div", { key: s.title, className: "reveal", "data-rv": "scale", "data-d": i % 3 + 1 }, /* @__PURE__ */ React.createElement(Card, { variant: "solid", frame: true, hover: true, style: { height: "100%", display: "flex", flexDirection: "column" } }, /* @__PURE__ */ React.createElement("span", { style: { width: 56, height: 56, borderRadius: "50%", display: "grid", placeItems: "center", background: "rgba(198,161,91,.12)", border: "1px solid var(--border-gold-soft)", color: "var(--wf-gold-deep)" } }, /* @__PURE__ */ React.createElement(Icon, { name: s.icon, size: 26, stroke: 1.4 })), /* @__PURE__ */ React.createElement("h4", { style: { fontFamily: "var(--font-heading)", fontSize: "var(--fs-h4)", color: "var(--text-strong)", margin: "20px 0 8px" } }, s.title), /* @__PURE__ */ React.createElement("p", { style: { fontSize: 15, color: "var(--text-body)", margin: 0, lineHeight: 1.62, flex: 1 } }, s.text), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 22 } }, /* @__PURE__ */ React.createElement(Button, { variant: "ghost", iconRight: "arrowRight", onClick: () => scrollToId("booking") }, "Anfrage stellen"))))))));
  }
  window.WFServices = ServicesSection;
})();
