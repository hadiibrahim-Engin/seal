(function() {
  const { useState, useEffect } = React;
  const App = function() {
    const N = window;
    const [lit, setLit] = useState(false);
    useEffect(() => {
      const t = setTimeout(() => setLit(true), 4200);
      return () => clearTimeout(t);
    }, []);
    return /* @__PURE__ */ React.createElement("div", { className: "wf-site" }, /* @__PURE__ */ React.createElement(N.WFIntro, { onLit: () => setLit(true) }), /* @__PURE__ */ React.createElement(N.WFNavbar, null), /* @__PURE__ */ React.createElement(N.WFHero, { lit }), /* @__PURE__ */ React.createElement(N.WFStory, null), /* @__PURE__ */ React.createElement(N.WFAbout, null), /* @__PURE__ */ React.createElement(N.WFServices, null), /* @__PURE__ */ React.createElement(N.WFView3D, null), /* @__PURE__ */ React.createElement(N.WFGallery, null), /* @__PURE__ */ React.createElement(N.WFPackages, null), /* @__PURE__ */ React.createElement(N.WFBooking, null), /* @__PURE__ */ React.createElement(N.WFContact, null), /* @__PURE__ */ React.createElement(N.WFFooter, null), /* @__PURE__ */ React.createElement(N.WFSticky, null));
  };
  window.WFApp = App;
})();
