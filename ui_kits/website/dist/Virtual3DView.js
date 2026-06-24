(function() {
  const { useState, useRef, useCallback } = React;
  const { Card, Button, Hotspot, Icon, SectionHeading, Badge } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { GALLERY, HOTSPOTS, IMG } = window.WF;
  const { scrollToId } = window.WFUtil;
  const PANELS = GALLERY;
  function Virtual3DView() {
    const [pos, setPos] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [spot, setSpot] = useState(null);
    const drag = useRef({ active: false, startX: 0, startPos: 0, w: 480 });
    const active = Math.round(pos);
    const clamp = (v) => Math.max(0, Math.min(PANELS.length - 1, v));
    const onDown = useCallback((e) => {
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      drag.current = { active: true, startX: x, startPos: pos, w: e.currentTarget.offsetWidth || 480 };
      setDragging(true);
    }, [pos]);
    const onMove = useCallback((e) => {
      if (!drag.current.active) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      const dx = x - drag.current.startX;
      setPos(clamp(drag.current.startPos - dx / (drag.current.w * 0.62)));
    }, []);
    const onUp = useCallback(() => {
      if (!drag.current.active) return;
      drag.current.active = false;
      setDragging(false);
      setPos((p) => clamp(Math.round(p)));
    }, []);
    const go = (d) => {
      setSpot(null);
      setPos((p) => clamp(Math.round(p) + d));
    };
    return /* @__PURE__ */ React.createElement("section", { id: "view3d", className: "wf-section bg-cinematic", style: { overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { className: "wf-container", style: { marginBottom: "var(--space-7)" } }, /* @__PURE__ */ React.createElement(
      SectionHeading,
      {
        align: "center",
        tone: "dark",
        eyebrow: "Interaktive 3D-inspirierte Ansicht",
        title: "Erleben Sie The White Flower interaktiv",
        lead: "Ein virtueller Eindruck der Location, bevor Sie vor Ort besichtigen \u2014 ziehen Sie zum Drehen und entdecken Sie die Highlights."
      }
    )), /* @__PURE__ */ React.createElement(
      "div",
      {
        style: { position: "relative", height: "clamp(360px, 60vh, 600px)", perspective: "1800px", cursor: dragging ? "grabbing" : "grab", touchAction: "pan-y" },
        onMouseDown: onDown,
        onMouseMove: onMove,
        onMouseUp: onUp,
        onMouseLeave: onUp,
        onTouchStart: onDown,
        onTouchMove: onMove,
        onTouchEnd: onUp
      },
      /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, transformStyle: "preserve-3d" } }, PANELS.map((p, i) => {
        const off = i - pos;
        const a = Math.abs(off);
        const transform = `translate(-50%, -50%) translateX(${off * 52}%) translateZ(${-a * 200}px) rotateY(${off * -34}deg)`;
        const isCenter = Math.abs(off) < 0.5;
        return /* @__PURE__ */ React.createElement("div", { key: i, style: {
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "clamp(280px, 44vw, 600px)",
          height: "clamp(300px, 52vh, 520px)",
          transform,
          transition: dragging ? "none" : "transform .7s var(--ease-cinematic), opacity .7s",
          opacity: a > 2.2 ? 0 : 1 - a * 0.18,
          zIndex: 100 - Math.round(a * 10),
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          boxShadow: isCenter ? "var(--shadow-float), var(--glow-gold-soft)" : "var(--shadow-lg)",
          border: "1px solid " + (isCenter ? "var(--border-gold-soft)" : "rgba(231,216,160,.12)")
        } }, /* @__PURE__ */ React.createElement(
          "img",
          {
            src: p.img,
            alt: p.caption,
            draggable: "false",
            style: { width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }
          }
        ), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, background: isCenter ? "linear-gradient(180deg, transparent 55%, rgba(11,9,7,.6))" : "rgba(11,9,7,.4)" } }), isCenter && !dragging && HOTSPOTS.map((h, hi) => /* @__PURE__ */ React.createElement(
          Hotspot,
          {
            key: hi,
            x: h.x,
            y: h.y,
            label: h.label,
            active: spot === hi,
            onClick: (e) => {
              e.stopPropagation();
              setSpot(spot === hi ? null : hi);
            }
          }
        )), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: 18, bottom: 16 } }, isCenter ? /* @__PURE__ */ React.createElement(Badge, { variant: "gold" }, p.caption) : null));
      })),
      /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => go(-1),
          "aria-label": "Zur\xFCck",
          disabled: active === 0,
          style: navBtn("left", active === 0)
        },
        /* @__PURE__ */ React.createElement(Icon, { name: "chevronLeft", size: 22 })
      ),
      /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => go(1),
          "aria-label": "Weiter",
          disabled: active === PANELS.length - 1,
          style: navBtn("right", active === PANELS.length - 1)
        },
        /* @__PURE__ */ React.createElement(Icon, { name: "chevronRight", size: 22 })
      )
    ), /* @__PURE__ */ React.createElement("div", { className: "wf-container", style: { marginTop: "var(--space-6)", minHeight: 150, display: "flex", justifyContent: "center" } }, spot != null ? /* @__PURE__ */ React.createElement(Card, { variant: "glass", frame: true, style: { maxWidth: 540, width: "100%" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 10 } }, /* @__PURE__ */ React.createElement(Icon, { name: "rotate3d", size: 18, color: "var(--wf-gold-light)" }), /* @__PURE__ */ React.createElement("span", { className: "wf-eyebrow", style: { color: "var(--wf-gold-light)" } }, "Highlight")), /* @__PURE__ */ React.createElement("h4", { style: { fontFamily: "var(--font-heading)", fontSize: "var(--fs-h4)", color: "#fff", margin: "0 0 8px" } }, HOTSPOTS[spot].title), /* @__PURE__ */ React.createElement("p", { style: { margin: "0 0 18px", color: "rgba(244,236,220,.84)", lineHeight: 1.6 } }, HOTSPOTS[spot].text), /* @__PURE__ */ React.createElement(Button, { variant: "primary", iconRight: "arrowRight", onClick: () => scrollToId("booking") }, "Besichtigung buchen")) : /* @__PURE__ */ React.createElement("p", { style: { color: "rgba(244,236,220,.55)", fontFamily: "var(--font-heading)", fontStyle: "italic", fontSize: "var(--fs-lead)" } }, "Tippen Sie auf einen goldenen Punkt, um mehr zu entdecken.")));
  }
  function navBtn(side, disabled) {
    return {
      position: "absolute",
      top: "50%",
      [side]: "clamp(12px, 4vw, 60px)",
      transform: "translateY(-50%)",
      width: 52,
      height: 52,
      borderRadius: "50%",
      zIndex: 200,
      display: "grid",
      placeItems: "center",
      background: "var(--surface-glass-dark)",
      WebkitBackdropFilter: "var(--glass-blur)",
      backdropFilter: "var(--glass-blur)",
      border: "1px solid var(--border-on-dark)",
      color: "#f4ecdc",
      cursor: disabled ? "default" : "pointer",
      opacity: disabled ? 0.3 : 1,
      transition: "opacity .3s"
    };
  }
  window.WFView3D = Virtual3DView;
})();
