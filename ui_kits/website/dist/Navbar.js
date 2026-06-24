(function() {
  const { useState, useEffect } = React;
  const { Button, Icon } = window.TheWhiteFlowerDesignSystem_0906f2;
  const { CONTACT, waLink } = window.WF;
  const { scrollToId } = window.WFUtil;
  const LINKS = [
    ["Story", "story"],
    ["\xDCber uns", "about"],
    ["Leistungen", "services"],
    ["3D-Ansicht", "view3d"],
    ["Galerie", "gallery"],
    ["Pakete", "packages"]
  ];
  function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menu, setMenu] = useState(false);
    useEffect(() => {
      const on = () => setScrolled(window.scrollY > 60);
      on();
      window.addEventListener("scroll", on, { passive: true });
      return () => window.removeEventListener("scroll", on);
    }, []);
    useEffect(() => {
      const onKey = (e) => {
        if (e.key === "Escape") setMenu(false);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, []);
    const goto = (id) => {
      setMenu(false);
      setTimeout(() => scrollToId(id), 180);
    };
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("nav", { className: "nav" + (scrolled ? " nav--scrolled" : "") }, /* @__PURE__ */ React.createElement("div", { className: "wf-container wf-container--wide nav__inner" }, /* @__PURE__ */ React.createElement("a", { className: "nav__brand", href: "#top", onClick: (e) => {
      e.preventDefault();
      goto("top");
    } }, /* @__PURE__ */ React.createElement("img", { className: "nav__mark", src: "../../assets/logo-emblem.png", alt: "" }), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("div", { className: "nav__name" }, "The White Flower"), /* @__PURE__ */ React.createElement("div", { className: "nav__sub" }, "Luxury Eventlocation \xB7 ", CONTACT.city))), /* @__PURE__ */ React.createElement("div", { className: "nav__links" }, LINKS.map(([label, id]) => /* @__PURE__ */ React.createElement(
      "a",
      {
        key: id,
        className: "nav__link",
        href: "#" + id,
        onClick: (e) => {
          e.preventDefault();
          scrollToId(id);
        }
      },
      label
    ))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement("span", { className: "nav__cta-desktop" }, /* @__PURE__ */ React.createElement(
      Button,
      {
        variant: "primary",
        size: "sm",
        iconRight: "arrowRight",
        onClick: () => scrollToId("booking")
      },
      "Besichtigung"
    )), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "nav__toggle",
        "aria-label": "Men\xFC \xF6ffnen",
        "aria-expanded": menu,
        onClick: () => setMenu(true)
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "menu", size: 24 })
    )))), /* @__PURE__ */ React.createElement("div", { className: "drawer" + (menu ? " is-open" : ""), "aria-hidden": !menu }, /* @__PURE__ */ React.createElement("div", { className: "drawer__scrim", onClick: () => setMenu(false) }), /* @__PURE__ */ React.createElement("aside", { className: "drawer__panel", role: "dialog", "aria-modal": "true", "aria-label": "Navigation" }, /* @__PURE__ */ React.createElement("div", { className: "drawer__head" }, /* @__PURE__ */ React.createElement("span", { className: "drawer__brand" }, "The White Flower"), /* @__PURE__ */ React.createElement("button", { className: "drawer__close", "aria-label": "Men\xFC schlie\xDFen", onClick: () => setMenu(false) }, /* @__PURE__ */ React.createElement(Icon, { name: "x", size: 22 }))), LINKS.map(([label, id], i) => /* @__PURE__ */ React.createElement(
      "a",
      {
        key: id,
        className: "drawer__link",
        href: "#" + id,
        style: { "--i": i },
        onClick: (e) => {
          e.preventDefault();
          goto(id);
        }
      },
      label,
      /* @__PURE__ */ React.createElement(Icon, { name: "arrowRight", size: 20, color: "var(--wf-gold)" })
    )), /* @__PURE__ */ React.createElement("div", { className: "drawer__foot" }, /* @__PURE__ */ React.createElement(Button, { variant: "primary", block: true, iconRight: "arrowRight", onClick: () => goto("booking") }, "Besichtigung anfragen"), /* @__PURE__ */ React.createElement(Button, { variant: "whatsapp", block: true, icon: "whatsapp", href: waLink(), target: "_blank", rel: "noopener" }, "Per WhatsApp"), /* @__PURE__ */ React.createElement("div", { className: "drawer__meta" }, CONTACT.address, /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("a", { href: "tel:" + CONTACT.phoneDial, style: { color: "var(--wf-gold-light)" } }, CONTACT.phoneDisplay))))));
  }
  window.WFNavbar = Navbar;
})();
