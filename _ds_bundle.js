/* @ds-bundle: {"format":3,"namespace":"TheWhiteFlowerDesignSystem_0906f2","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Hotspot","sourcePath":"components/core/Hotspot.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"SectionHeading","sourcePath":"components/core/SectionHeading.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"TextField","sourcePath":"components/forms/TextField.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"67bab1cfca95","components/core/Button.jsx":"a2e3f9963ce8","components/core/Card.jsx":"3b35b740bc60","components/core/Hotspot.jsx":"dfb3ecd51e37","components/core/Icon.jsx":"1f6e6001f4ed","components/core/SectionHeading.jsx":"7d5920999985","components/forms/Checkbox.jsx":"5dce2c69c978","components/forms/Select.jsx":"6f96a1e5562c","components/forms/TextField.jsx":"a938c2a550a8","ui_kits/website/AboutSection.jsx":"8bf3eb0178f6","ui_kits/website/AdminDashboard.jsx":"3a7a69dfb99f","ui_kits/website/App.jsx":"f88636568397","ui_kits/website/AvailabilityCalendar.jsx":"05e840ee712c","ui_kits/website/BookingSystem.jsx":"a2e54cf9c94c","ui_kits/website/CinematicStory.jsx":"339364b0aa97","ui_kits/website/Contact.jsx":"cf94982b8b56","ui_kits/website/GallerySection.jsx":"de60dcea8e51","ui_kits/website/HeroSection.jsx":"3e6ef527a33a","ui_kits/website/IntroOverlay.jsx":"302a47a97044","ui_kits/website/Navbar.jsx":"d3998d22b756","ui_kits/website/PackagesSection.jsx":"d54d2bf8798a","ui_kits/website/ServicesSection.jsx":"06a25e27998b","ui_kits/website/Virtual3DView.jsx":"494d5238be04","ui_kits/website/data.js":"c23466d798c9","ui_kits/website/store.js":"1794fa52ebed","ui_kits/website/util.js":"fb406815e26c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TheWhiteFlowerDesignSystem_0906f2 = window.TheWhiteFlowerDesignSystem_0906f2 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-card{position:relative;border-radius:var(--radius-lg);padding:var(--space-6);
    transition:transform var(--dur-base) var(--ease-cinematic),box-shadow var(--dur-base) var(--ease-cinematic);}
  .wf-card--solid{background:var(--surface-card);box-shadow:var(--shadow-md);border:1px solid var(--border-hairline);}
  .wf-card--cream{background:var(--bg-cream);box-shadow:var(--shadow-sm);border:1px solid var(--border-hairline);}
  .wf-card--dark{background:var(--wf-espresso);color:var(--text-on-dark);box-shadow:var(--shadow-lg);border:1px solid rgba(231,216,160,.14);}
  .wf-card--glass{background:var(--glass-bg-dark);color:#f7f1e2;-webkit-backdrop-filter:var(--glass-blur);
    backdrop-filter:var(--glass-blur);border:var(--glass-border);box-shadow:var(--glass-shadow);}
  .wf-card--frame{border-color:var(--border-gold-soft);box-shadow:var(--shadow-md),var(--glow-gold-soft);}
  .wf-card--hover{cursor:pointer;}
  .wf-card--hover:hover{transform:translateY(-6px);box-shadow:var(--shadow-lg),var(--glow-gold-soft);}
  .wf-card--hover.wf-card--frame:hover{box-shadow:var(--shadow-lg),var(--glow-gold);}
  `;
  const el = document.createElement('style');
  el.id = 'wf-card-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Card({
  children,
  variant = 'solid',
  frame = false,
  hover = false,
  className = '',
  style,
  ...rest
}) {
  inject();
  const cls = ['wf-card', `wf-card--${variant}`, frame && 'wf-card--frame', hover && 'wf-card--hover', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    style: style
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Hotspot.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  @keyframes wf-hotspot-pulse{0%{box-shadow:0 0 0 0 rgba(230,207,148,.55);}70%{box-shadow:0 0 0 14px rgba(230,207,148,0);}100%{box-shadow:0 0 0 0 rgba(230,207,148,0);}}
  .wf-hotspot{position:absolute;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:10px;
    background:none;border:none;cursor:pointer;padding:0;font-family:var(--font-body);z-index:3;}
  .wf-hotspot__dot{width:18px;height:18px;border-radius:50%;background:var(--grad-gold);
    border:2px solid rgba(255,255,255,.85);flex:0 0 auto;position:relative;
    animation:wf-hotspot-pulse 2.6s var(--ease-soft) infinite;transition:transform var(--dur-base) var(--ease-soft);}
  .wf-hotspot__label{font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:#fff;
    background:var(--surface-glass-dark);-webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);
    border:1px solid var(--border-on-dark);border-radius:var(--radius-pill);padding:6px 13px;white-space:nowrap;
    opacity:0;transform:translateX(-6px);transition:opacity var(--dur-base) var(--ease-soft),transform var(--dur-base) var(--ease-soft);}
  .wf-hotspot:hover .wf-hotspot__dot,.wf-hotspot[data-active="true"] .wf-hotspot__dot{transform:scale(1.25);animation-play-state:paused;}
  .wf-hotspot:hover .wf-hotspot__label,.wf-hotspot[data-active="true"] .wf-hotspot__label{opacity:1;transform:translateX(0);}
  .wf-hotspot[data-active="true"] .wf-hotspot__dot{box-shadow:0 0 0 6px rgba(230,207,148,.25),var(--glow-gold-soft);}
  @media (prefers-reduced-motion: reduce){.wf-hotspot__dot{animation:none;}}
  `;
  const el = document.createElement('style');
  el.id = 'wf-hotspot-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Hotspot({
  label,
  active = false,
  x,
  y,
  style,
  className = '',
  ...rest
}) {
  inject();
  const pos = x != null || y != null ? {
    left: x,
    top: y
  } : null;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: ['wf-hotspot', className].filter(Boolean).join(' '),
    "data-active": active ? 'true' : 'false',
    "aria-pressed": active,
    style: {
      ...pos,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "wf-hotspot__dot"
  }), label ? /*#__PURE__*/React.createElement("span", {
    className: "wf-hotspot__label"
  }, label) : null);
}
Object.assign(__ds_scope, { Hotspot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Hotspot.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Curated thin-line icon set for The White Flower.
 * Geometric 24px stroke icons (1.5 default) in the Lucide visual style —
 * elegant and uniform. Brand glyphs (whatsapp) use fill.
 */
const PATHS = {
  arrowRight: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 5 19 12 12 19"
  })),
  arrowDown: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "5",
    x2: "12",
    y2: "19"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "5 12 12 19 19 12"
  })),
  chevronRight: /*#__PURE__*/React.createElement("polyline", {
    points: "9 6 15 12 9 18"
  }),
  chevronLeft: /*#__PURE__*/React.createElement("polyline", {
    points: "15 6 9 12 15 18"
  }),
  phone: /*#__PURE__*/React.createElement("path", {
    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"
  }),
  mail: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "4",
    width: "20",
    height: "16",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m22 7-10 6L2 7"
  })),
  mapPin: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  })),
  calendar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "4",
    width: "18",
    height: "18",
    rx: "2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "16",
    y1: "2",
    x2: "16",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "2",
    x2: "8",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "3",
    y1: "10",
    x2: "21",
    y2: "10"
  })),
  clock: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 7 12 12 15 14"
  })),
  users: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "7",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 3.13a4 4 0 0 1 0 7.75"
  })),
  sparkle: /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.9 5.6a2 2 0 0 0 1.3 1.3L21 12l-5.6 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.6a2 2 0 0 0-1.3-1.3L3 12l5.6-1.9a2 2 0 0 0 1.3-1.3L12 3Z"
  }),
  star: /*#__PURE__*/React.createElement("polygon", {
    points: "12 2 15.1 8.6 22 9.3 17 14.1 18.2 21 12 17.6 5.8 21 7 14.1 2 9.3 8.9 8.6"
  }),
  check: /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  }),
  x: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
  })),
  menu: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "3",
    y1: "6",
    x2: "21",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "3",
    y1: "12",
    x2: "21",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "3",
    y1: "18",
    x2: "21",
    y2: "18"
  })),
  rotate3d: /*#__PURE__*/React.createElement("path", {
    d: "M16.5 9.4 7.55 4.24M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"
  }),
  play: /*#__PURE__*/React.createElement("polygon", {
    points: "6 4 20 12 6 20 6 4"
  }),
  ring: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "14",
    r: "6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 7 1.5-3h3L15 7"
  })),
  gift: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "8",
    width: "18",
    height: "4",
    rx: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8a3 3 0 1 0-3-3c0 1.66 1.34 3 3 3Zm0 0a3 3 0 1 1 3-3c0 1.66-1.34 3-3 3Z"
  })),
  building: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "2",
    width: "16",
    height: "20",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 22v-4h6v4M9 6h.01M15 6h.01M9 10h.01M15 10h.01M9 14h.01M15 14h.01"
  }))
};
const FILLED = {
  whatsapp: /*#__PURE__*/React.createElement("path", {
    d: "M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"
  })
};
function Icon({
  name,
  size = 22,
  stroke = 1.6,
  color = 'currentColor',
  style,
  ...rest
}) {
  const isFilled = !!FILLED[name];
  const glyph = FILLED[name] || PATHS[name] || PATHS.sparkle;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: isFilled ? color : 'none',
    stroke: isFilled ? 'none' : color,
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
    style: {
      display: 'block',
      flex: '0 0 auto',
      ...style
    }
  }, rest), glyph);
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-badge{display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 14px;
    border-radius:var(--radius-pill);font-family:var(--font-body);font-weight:600;font-size:10.5px;
    letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;border:1px solid transparent;line-height:1;}
  .wf-badge--sm{height:24px;padding:0 10px;font-size:9.5px;letter-spacing:.12em;}
  .wf-badge .wf-badge__dot{width:6px;height:6px;border-radius:50%;background:currentColor;flex:0 0 auto;}
  .wf-badge--gold{background:var(--grad-gold);color:var(--wf-ink);border-color:transparent;}
  .wf-badge--soft{background:rgba(198,161,91,.14);color:var(--wf-gold-deep);border-color:var(--border-gold-soft);}
  .wf-badge--outline{background:transparent;color:var(--wf-gold-light);border-color:var(--border-on-dark);}
  .wf-badge--neutral{background:var(--wf-cream);color:var(--text-body);border-color:var(--border-hairline);}
  /* booking statuses */
  .wf-badge--new{background:rgba(184,134,47,.16);color:#8a6420;border-color:rgba(184,134,47,.4);}
  .wf-badge--review{background:rgba(125,106,57,.16);color:#6c5a30;border-color:rgba(125,106,57,.4);}
  .wf-badge--confirmed{background:rgba(79,122,74,.16);color:#3f6b3a;border-color:rgba(79,122,74,.45);}
  .wf-badge--declined{background:rgba(155,59,52,.14);color:#9b3b34;border-color:rgba(155,59,52,.4);}
  .wf-badge--blocked{background:rgba(36,31,22,.1);color:#4a4234;border-color:rgba(36,31,22,.25);}
  `;
  const el = document.createElement('style');
  el.id = 'wf-badge-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Badge({
  children,
  variant = 'soft',
  size = 'md',
  icon,
  dot = false,
  className = '',
  ...rest
}) {
  inject();
  const cls = ['wf-badge', `wf-badge--${variant}`, size === 'sm' && 'wf-badge--sm', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    className: "wf-badge__dot"
  }) : null, icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === 'sm' ? 12 : 14
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-btn{--_h:var(--control-h);display:inline-flex;align-items:center;justify-content:center;gap:10px;
    height:var(--_h);padding:0 26px;border:1px solid transparent;border-radius:var(--radius-pill);
    font-family:var(--font-body);font-weight:600;font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;
    text-decoration:none;cursor:pointer;white-space:nowrap;position:relative;overflow:hidden;
    transition:transform var(--dur-fast) var(--ease-soft),box-shadow var(--dur-base) var(--ease-soft),
      background var(--dur-base) var(--ease-soft),color var(--dur-base) var(--ease-soft),border-color var(--dur-base) var(--ease-soft);}
  .wf-btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--wf-ink),0 0 0 4px var(--wf-gold);}
  .wf-btn:active{transform:translateY(1px) scale(.99);}
  .wf-btn[disabled],.wf-btn[aria-disabled="true"]{opacity:.45;pointer-events:none;}
  .wf-btn--sm{--_h:var(--control-h-sm);padding:0 18px;font-size:11px;letter-spacing:.14em;}
  .wf-btn--lg{--_h:var(--control-h-lg);padding:0 34px;font-size:13px;}
  .wf-btn--block{display:flex;width:100%;}
  /* primary: metallic gold */
  .wf-btn--primary{background:var(--grad-gold);color:var(--wf-ink);box-shadow:var(--shadow-sm);}
  .wf-btn--primary:hover{box-shadow:var(--glow-gold);transform:translateY(-1px);}
  /* secondary: gold outline */
  .wf-btn--secondary{background:transparent;color:var(--wf-gold);border-color:var(--border-gold);}
  .wf-btn--secondary:hover{background:rgba(198,161,91,.12);border-color:var(--wf-gold-light);color:var(--wf-gold-light);}
  /* on dark imagery: glass outline */
  .wf-btn--glass{background:var(--surface-glass);color:#f7f1e2;border-color:var(--border-on-dark);
    -webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);}
  .wf-btn--glass:hover{background:rgba(255,255,255,.18);border-color:var(--wf-gold-light);}
  /* ghost: text link */
  .wf-btn--ghost{background:transparent;color:var(--wf-gold);padding-left:8px;padding-right:8px;}
  .wf-btn--ghost:hover{color:var(--wf-gold-light);gap:14px;}
  /* dark fill */
  .wf-btn--dark{background:var(--wf-espresso);color:var(--wf-gold-light);}
  .wf-btn--dark:hover{background:var(--wf-ink);box-shadow:var(--glow-gold-soft);transform:translateY(-1px);}
  /* whatsapp */
  .wf-btn--whatsapp{background:var(--wf-whatsapp);color:#06371b;}
  .wf-btn--whatsapp:hover{filter:brightness(1.06);box-shadow:0 8px 24px -10px rgba(37,211,102,.7);transform:translateY(-1px);}
  `;
  const el = document.createElement('style');
  el.id = 'wf-btn-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  block = false,
  href,
  as,
  type = 'button',
  disabled = false,
  className = '',
  ...rest
}) {
  inject();
  const Tag = as || (href ? 'a' : 'button');
  const cls = ['wf-btn', `wf-btn--${variant}`, size !== 'md' && `wf-btn--${size}`, block && 'wf-btn--block', className].filter(Boolean).join(' ');
  const isStr = v => typeof v === 'string';
  const tagProps = Tag === 'a' ? {
    href: disabled ? undefined : href,
    'aria-disabled': disabled || undefined
  } : {
    type,
    disabled
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, tagProps, rest), icon ? isStr(icon) ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === 'sm' ? 16 : 18
  }) : icon : null, children ? /*#__PURE__*/React.createElement("span", null, children) : null, iconRight ? isStr(iconRight) ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: size === 'sm' ? 16 : 18
  }) : iconRight : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-sh{display:flex;flex-direction:column;gap:var(--space-4);max-width:var(--container-text);}
  .wf-sh--center{align-items:center;text-align:center;margin-inline:auto;}
  .wf-sh__eyebrow{display:inline-flex;align-items:center;gap:12px;font-family:var(--font-display);
    font-size:var(--fs-overline);letter-spacing:var(--ls-eyebrow);text-transform:uppercase;
    color:var(--text-gold);font-weight:500;}
  .wf-sh__eyebrow::before,.wf-sh__eyebrow::after{content:"";width:34px;height:1px;background:var(--grad-gold-line);}
  .wf-sh--left .wf-sh__eyebrow::before{display:none;}
  .wf-sh__title{font-family:var(--font-heading);font-weight:600;line-height:var(--lh-heading);
    font-size:var(--fs-h2);color:var(--text-strong);margin:0;text-wrap:balance;}
  .wf-sh__lead{font-family:var(--font-heading);font-style:italic;font-size:var(--fs-lead);
    line-height:1.45;color:var(--text-body);margin:0;}
  .wf-sh--dark .wf-sh__title{color:#fff;}
  .wf-sh--dark .wf-sh__lead{color:rgba(244,236,220,.82);}
  `;
  const el = document.createElement('style');
  el.id = 'wf-sh-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  tone = 'light',
  className = '',
  children,
  ...rest
}) {
  inject();
  const cls = ['wf-sh', `wf-sh--${align}`, `wf-sh--${tone}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), eyebrow ? /*#__PURE__*/React.createElement("span", {
    className: "wf-sh__eyebrow"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h2", {
    className: "wf-sh__title"
  }, title) : null, lead ? /*#__PURE__*/React.createElement("p", {
    className: "wf-sh__lead"
  }, lead) : null, children);
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-check{display:flex;align-items:center;gap:13px;cursor:pointer;font-family:var(--font-body);
    padding:14px 16px;border:1px solid var(--border-hairline);border-radius:var(--radius-sm);
    background:var(--wf-white);transition:border-color var(--dur-base) var(--ease-soft),background var(--dur-base) var(--ease-soft);user-select:none;}
  .wf-check:hover{border-color:var(--border-gold-soft);background:#fffdf8;}
  .wf-check input{position:absolute;opacity:0;width:0;height:0;}
  .wf-check__box{width:22px;height:22px;flex:0 0 auto;border-radius:6px;border:1.5px solid var(--wf-taupe);
    background:var(--wf-white);display:grid;place-items:center;color:var(--wf-ink);
    transition:all var(--dur-fast) var(--ease-soft);}
  .wf-check__box svg{opacity:0;transform:scale(.6);transition:all var(--dur-fast) var(--ease-soft);}
  .wf-check input:checked + .wf-check__box{background:var(--grad-gold);border-color:var(--wf-gold);}
  .wf-check input:checked + .wf-check__box svg{opacity:1;transform:scale(1);}
  .wf-check input:focus-visible + .wf-check__box{box-shadow:0 0 0 3px rgba(198,161,91,.3);}
  .wf-check__txt{font-size:14.5px;color:var(--text-body);}
  .wf-check[data-checked="true"]{border-color:var(--border-gold-soft);background:#fffdf6;}
  .wf-check[data-checked="true"] .wf-check__txt{color:var(--text-strong);font-weight:500;}
  /* radio rounded */
  .wf-check--radio .wf-check__box{border-radius:50%;}
  /* dark */
  .wf-check--dark{background:rgba(255,255,255,.04);border-color:var(--border-on-dark);}
  .wf-check--dark:hover{background:rgba(255,255,255,.07);}
  .wf-check--dark .wf-check__txt{color:#e9dfc9;}
  `;
  const el = document.createElement('style');
  el.id = 'wf-check-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Checkbox({
  label,
  checked,
  defaultChecked,
  onChange,
  type = 'checkbox',
  tone = 'light',
  className = '',
  ...rest
}) {
  inject();
  const isControlled = checked !== undefined;
  const cls = ['wf-check', type === 'radio' && 'wf-check--radio', tone === 'dark' && 'wf-check--dark', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("label", {
    className: cls,
    "data-checked": checked ? 'true' : undefined
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: type
  }, isControlled ? {
    checked
  } : {
    defaultChecked
  }, {
    onChange: onChange
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "wf-check__box"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    stroke: 2.6
  })), /*#__PURE__*/React.createElement("span", {
    className: "wf-check__txt"
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// reuses .wf-field styles injected by TextField; inject a minimal fallback + select chevron
let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-select{display:flex;flex-direction:column;gap:8px;width:100%;}
  .wf-select__label{font-family:var(--font-body);font-size:11px;font-weight:600;letter-spacing:.16em;
    text-transform:uppercase;color:var(--text-muted);}
  .wf-select__label .req{color:var(--wf-gold-deep);margin-left:3px;}
  .wf-select__wrap{position:relative;display:flex;align-items:center;}
  .wf-select__chev{position:absolute;right:14px;color:var(--text-muted);pointer-events:none;}
  .wf-select__ctl{width:100%;height:var(--control-h);padding:0 44px 0 16px;font-family:var(--font-body);
    font-size:15px;color:var(--text-strong);background:var(--wf-white);border:1px solid var(--border-hairline);
    border-radius:var(--radius-sm);outline:none;-webkit-appearance:none;appearance:none;cursor:pointer;
    transition:border-color var(--dur-base) var(--ease-soft),box-shadow var(--dur-base) var(--ease-soft);}
  .wf-select__ctl:hover{border-color:var(--border-gold-soft);}
  .wf-select__ctl:focus{border-color:var(--wf-gold);box-shadow:0 0 0 3px rgba(198,161,91,.18);}
  .wf-select--dark .wf-select__label{color:rgba(231,216,160,.66);}
  .wf-select--dark .wf-select__ctl{background:rgba(255,255,255,.05);border-color:var(--border-on-dark);color:#f7f1e2;}
  .wf-select--dark .wf-select__ctl option{color:#241f16;}
  `;
  const el = document.createElement('style');
  el.id = 'wf-select-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function Select({
  label,
  id,
  options = [],
  placeholder,
  required = false,
  tone = 'light',
  className = '',
  children,
  ...rest
}) {
  inject();
  const fid = id || (label ? `wf-sel-${String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : undefined);
  const cls = ['wf-select', tone === 'dark' && 'wf-select--dark', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: cls
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "wf-select__label",
    htmlFor: fid
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*") : null) : null, /*#__PURE__*/React.createElement("div", {
    className: "wf-select__wrap"
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    className: "wf-select__ctl",
    required: required,
    defaultValue: placeholder ? '' : undefined
  }, rest), placeholder ? /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder) : null, options.map(o => {
    const opt = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  }), children), /*#__PURE__*/React.createElement("span", {
    className: "wf-select__chev"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevronRight",
    size: 16,
    style: {
      transform: 'rotate(90deg)'
    }
  }))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-field{display:flex;flex-direction:column;gap:8px;width:100%;}
  .wf-field__label{font-family:var(--font-body);font-size:11px;font-weight:600;letter-spacing:.16em;
    text-transform:uppercase;color:var(--text-muted);}
  .wf-field__label .req{color:var(--wf-gold-deep);margin-left:3px;}
  .wf-field__wrap{position:relative;display:flex;align-items:center;}
  .wf-field__wrap .wf-field__icon{position:absolute;left:16px;color:var(--text-muted);pointer-events:none;}
  .wf-field__ctl{width:100%;height:var(--control-h);padding:0 16px;font-family:var(--font-body);
    font-size:15px;color:var(--text-strong);background:var(--wf-white);border:1px solid var(--border-hairline);
    border-radius:var(--radius-sm);transition:border-color var(--dur-base) var(--ease-soft),box-shadow var(--dur-base) var(--ease-soft);
    outline:none;-webkit-appearance:none;appearance:none;}
  .wf-field__ctl::placeholder{color:var(--wf-taupe);}
  .wf-field__wrap--icon .wf-field__ctl{padding-left:46px;}
  textarea.wf-field__ctl{height:auto;min-height:120px;padding-top:14px;line-height:1.55;resize:vertical;}
  .wf-field__ctl:hover{border-color:var(--border-gold-soft);}
  .wf-field__ctl:focus{border-color:var(--wf-gold);box-shadow:0 0 0 3px rgba(198,161,91,.18);}
  .wf-field--error .wf-field__ctl{border-color:var(--wf-danger);}
  .wf-field--error .wf-field__ctl:focus{box-shadow:0 0 0 3px rgba(155,59,52,.16);}
  .wf-field__msg{font-family:var(--font-body);font-size:12.5px;color:var(--wf-danger);display:flex;align-items:center;gap:6px;}
  /* dark surface variant */
  .wf-field--dark .wf-field__label{color:rgba(231,216,160,.66);}
  .wf-field--dark .wf-field__ctl{background:rgba(255,255,255,.05);border-color:var(--border-on-dark);color:#f7f1e2;}
  .wf-field--dark .wf-field__ctl::placeholder{color:rgba(231,216,160,.4);}
  `;
  const el = document.createElement('style');
  el.id = 'wf-field-styles';
  el.textContent = css;
  document.head.appendChild(el);
}
function TextField({
  label,
  id,
  as = 'input',
  icon,
  error,
  required = false,
  tone = 'light',
  className = '',
  ...rest
}) {
  inject();
  const Ctl = as === 'textarea' ? 'textarea' : 'input';
  const fid = id || (label ? `wf-${String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : undefined);
  const cls = ['wf-field', tone === 'dark' && 'wf-field--dark', error && 'wf-field--error', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: cls
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "wf-field__label",
    htmlFor: fid
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*") : null) : null, /*#__PURE__*/React.createElement("div", {
    className: ['wf-field__wrap', icon && 'wf-field__wrap--icon'].filter(Boolean).join(' ')
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "wf-field__icon"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18
  })) : null, /*#__PURE__*/React.createElement(Ctl, _extends({
    id: fid,
    className: "wf-field__ctl",
    "aria-invalid": !!error,
    required: required
  }, rest))), error && typeof error === 'string' ? /*#__PURE__*/React.createElement("span", {
    className: "wf-field__msg"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 13
  }), error) : null);
}
Object.assign(__ds_scope, { TextField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextField.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AboutSection.jsx
try { (() => {
/* AboutSection — two-column: editorial text + framed image. */
(function () {
  const {
    Button,
    Badge
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    IMG
  } = window.WF;
  const {
    useReveal,
    scrollToId
  } = window.WFUtil;
  const POINTS = ['Große Kristall-Kronleuchter', 'Elegante Marmortreppe', 'Helles, weißes Interieur', 'Premium-Dekoration', 'Großzügige Bestuhlung', 'Bühne, Flügel & LED-Wand'];
  function AboutSection() {
    const ref = useReveal();
    return /*#__PURE__*/React.createElement("section", {
      id: "about",
      className: "wf-section",
      ref: ref
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide",
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: 'clamp(36px, 6vw, 88px)',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "reveal"
    }, /*#__PURE__*/React.createElement("span", {
      className: "wf-eyebrow"
    }, "\xDCber The White Flower"), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--fs-h2)',
        color: 'var(--text-strong)',
        margin: '16px 0 0',
        lineHeight: 1.06
      }
    }, "Eine B\xFChne f\xFCr die sch\xF6nsten Momente Ihres Lebens"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 'var(--fs-body-lg)',
        color: 'var(--text-body)',
        margin: '22px 0 0',
        lineHeight: 1.7,
        maxWidth: '52ch'
      }
    }, "Mitten in Dortmund erwartet Sie eine Eventlocation, die luxuri\xF6ses Ambiente mit herzlicher Gastlichkeit verbindet. Helles, wei\xDFes Interieur, glanzvolle Kronleuchter und eine imposante Treppe schaffen den perfekten Rahmen \u2013 f\xFCr Hochzeiten, Verlobungen, Firmenevents, Weihnachtsfeiern, Abitur-Galas und private Feiern."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px 20px',
        margin: '30px 0 34px',
        maxWidth: 480
      }
    }, POINTS.map(p => /*#__PURE__*/React.createElement("div", {
      key: p,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        fontSize: 14.5,
        color: 'var(--text-body)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: 'var(--grad-gold)',
        flex: '0 0 auto'
      }
    }), p))), /*#__PURE__*/React.createElement(Button, {
      variant: "dark",
      iconRight: "arrowRight",
      onClick: () => scrollToId('booking')
    }, "Besichtigung anfragen")), /*#__PURE__*/React.createElement("div", {
      className: "reveal",
      "data-rv": "clip",
      "data-d": "1",
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: '-14px',
        border: '1px solid var(--border-gold-soft)',
        borderRadius: 'var(--radius-xl)',
        pointerEvents: 'none'
      }
    }), /*#__PURE__*/React.createElement("img", {
      src: `${IMG}hall-3.jpeg`,
      alt: "Saal mit Treppe und Kronleuchtern",
      style: {
        width: '100%',
        height: 'clamp(340px, 52vh, 560px)',
        objectFit: 'cover',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-lg)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 24,
        bottom: 24
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      variant: "gold",
      icon: "mapPin"
    }, "Dortmund")))));
  }
  window.WFAbout = AboutSection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AboutSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AdminDashboard.jsx
try { (() => {
/* AdminDashboard — demo booking management (localStorage-backed). */
(function () {
  const {
    useState,
    useMemo
  } = React;
  const {
    Button,
    Card,
    Badge,
    Icon,
    TextField
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const Store = window.WFStore;
  const Calendar = window.WFCalendar;
  const STATUSES = [{
    key: 'new',
    label: 'Neu',
    variant: 'new'
  }, {
    key: 'review',
    label: 'In Prüfung',
    variant: 'review'
  }, {
    key: 'confirmed',
    label: 'Bestätigt',
    variant: 'confirmed'
  }, {
    key: 'declined',
    label: 'Abgelehnt',
    variant: 'declined'
  }, {
    key: 'cancelled',
    label: 'Storniert',
    variant: 'blocked'
  }];
  const stById = k => STATUSES.find(s => s.key === k) || STATUSES[0];
  const fmtDate = iso => iso ? new Date(iso).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: 'short'
  }) : '—';
  function AdminDashboard() {
    const [bookings, setBookings] = useState(Store.getBookings());
    const [filter, setFilter] = useState('all');
    const [selId, setSelId] = useState(bookings[0] ? bookings[0].id : null);
    const [availKey, setAvailKey] = useState(0);
    const refresh = () => setBookings(Store.getBookings());
    const sel = bookings.find(b => b.id === selId) || null;
    const stats = useMemo(() => {
      const count = k => bookings.filter(b => b.status === k).length;
      const types = {};
      bookings.forEach(b => {
        types[b.eventType] = (types[b.eventType] || 0) + 1;
      });
      const top = Object.entries(types).sort((a, b) => b[1] - a[1])[0];
      const blocked = Store.getAvailability().filter(a => a.status === 'blocked').length;
      return {
        neu: count('new'),
        confirmed: count('confirmed'),
        blocked,
        topType: top ? top[0] : '—'
      };
    }, [bookings, availKey]);
    const list = bookings.filter(b => filter === 'all' || b.status === filter);
    const setStatus = (id, status) => {
      Store.updateBooking(id, {
        status
      });
      refresh();
    };
    const setNotes = (id, adminNotes) => {
      Store.updateBooking(id, {
        adminNotes
      });
      setBookings(Store.getBookings());
    };
    const del = id => {
      Store.removeBooking(id);
      const next = Store.getBookings();
      setBookings(next);
      if (selId === id) setSelId(next[0] ? next[0].id : null);
    };
    const toggleBlock = (ds, status) => {
      Store.setDateStatus(ds, status === 'blocked' ? 'available' : 'blocked');
      setAvailKey(k => k + 1);
    };
    const blockedDates = Store.getAvailability().filter(a => a.status === 'blocked');
    return /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: '100vh',
        background: 'var(--wf-ivory)'
      }
    }, /*#__PURE__*/React.createElement("header", {
      style: {
        background: 'var(--wf-ink)',
        color: '#f4ecdc'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide",
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 76
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-emblem.png",
      alt: "",
      style: {
        width: 38,
        height: 38,
        borderRadius: '50%',
        objectFit: 'cover',
        border: '1px solid var(--border-on-dark)'
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        letterSpacing: '.16em',
        fontSize: 15,
        textTransform: 'uppercase'
      }
    }, "The White Flower"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9.5,
        letterSpacing: '.3em',
        textTransform: 'uppercase',
        color: 'var(--wf-gold)'
      }
    }, "Admin \xB7 Demo"))), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      icon: "chevronLeft",
      href: "index.html"
    }, "Zur Website"))), /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide",
      style: {
        paddingBlock: 'var(--space-7)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 16,
        marginBottom: 28
      }
    }, /*#__PURE__*/React.createElement(Stat, {
      icon: "sparkle",
      label: "Neue Anfragen",
      value: stats.neu
    }), /*#__PURE__*/React.createElement(Stat, {
      icon: "check",
      label: "Best\xE4tigte Buchungen",
      value: stats.confirmed
    }), /*#__PURE__*/React.createElement(Stat, {
      icon: "calendar",
      label: "Geblockte Termine",
      value: stats.blocked
    }), /*#__PURE__*/React.createElement(Stat, {
      icon: "star",
      label: "H\xE4ufigste Eventart",
      value: stats.topType,
      small: true
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)',
        gap: 22,
        alignItems: 'start'
      },
      className: "admin-grid"
    }, /*#__PURE__*/React.createElement(Card, {
      variant: "solid",
      style: {
        padding: 0,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6,
        padding: 16,
        borderBottom: '1px solid var(--border-hairline)',
        flexWrap: 'wrap'
      }
    }, [['all', 'Alle'], ...STATUSES.map(s => [s.key, s.label])].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
      key: k,
      onClick: () => setFilter(k),
      style: {
        padding: '7px 13px',
        borderRadius: 'var(--radius-pill)',
        fontSize: 11.5,
        fontWeight: 600,
        letterSpacing: '.04em',
        cursor: 'pointer',
        border: '1px solid ' + (filter === k ? 'var(--wf-gold)' : 'var(--border-hairline)'),
        background: filter === k ? 'rgba(198,161,91,.14)' : 'transparent',
        color: filter === k ? 'var(--wf-gold-deep)' : 'var(--text-muted)'
      }
    }, l))), /*#__PURE__*/React.createElement("div", {
      style: {
        maxHeight: 520,
        overflowY: 'auto'
      }
    }, list.length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 40,
        textAlign: 'center',
        color: 'var(--text-muted)'
      }
    }, "Keine Anfragen in dieser Ansicht.") : null, list.map(b => {
      const st = stById(b.status);
      return /*#__PURE__*/React.createElement("button", {
        key: b.id,
        onClick: () => setSelId(b.id),
        style: {
          width: '100%',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '15px 18px',
          cursor: 'pointer',
          background: selId === b.id ? 'var(--wf-ivory)' : 'transparent',
          border: 'none',
          borderBottom: '1px solid var(--border-hairline)',
          borderLeft: '3px solid ' + (selId === b.id ? 'var(--wf-gold)' : 'transparent')
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: 'var(--font-heading)',
          fontSize: 18,
          color: 'var(--text-strong)'
        }
      }, b.fullName), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12.5,
          color: 'var(--text-muted)',
          marginTop: 2
        }
      }, b.eventType, " \xB7 ", b.guestCount, " G\xE4ste \xB7 ", fmtDate(b.eventDate))), /*#__PURE__*/React.createElement(Badge, {
        variant: st.variant,
        size: "sm",
        dot: true
      }, st.label));
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 22
      }
    }, sel ? /*#__PURE__*/React.createElement(Card, {
      variant: "solid"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Badge, {
      variant: "soft",
      size: "sm"
    }, sel.id), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: 26,
        color: 'var(--text-strong)',
        margin: '10px 0 0'
      }
    }, sel.fullName)), /*#__PURE__*/React.createElement(Badge, {
      variant: stById(sel.status).variant,
      dot: true
    }, stById(sel.status).label)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px 18px',
        margin: '20px 0',
        paddingBlock: 18,
        borderBlock: '1px solid var(--border-hairline)'
      }
    }, [['Telefon', sel.phone], ['E-Mail', sel.email], ['Eventart', sel.eventType], ['Gästezahl', sel.guestCount + ''], ['Datum', sel.eventDate], ['Uhrzeit', [sel.startTime, sel.endTime].filter(Boolean).join('–')], ['Zeitraum', sel.timeSlot], ['Paket', sel.packageType]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
      key: k
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        letterSpacing: '.14em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)'
      }
    }, k), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        color: 'var(--text-strong)',
        marginTop: 3
      }
    }, v || '—')))), sel.extraServices && sel.extraServices.length ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        letterSpacing: '.14em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginBottom: 8
      }
    }, "Zusatzleistungen"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 7
      }
    }, sel.extraServices.map(x => /*#__PURE__*/React.createElement(Badge, {
      key: x,
      variant: "neutral",
      size: "sm"
    }, x)))) : null, sel.message ? /*#__PURE__*/React.createElement("p", {
      style: {
        fontStyle: 'italic',
        color: 'var(--text-body)',
        background: 'var(--wf-ivory)',
        padding: 14,
        borderRadius: 'var(--radius-sm)',
        margin: '0 0 18px'
      }
    }, "\u201E", sel.message, "\u201C") : null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        letterSpacing: '.14em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginBottom: 8
      }
    }, "Status \xE4ndern"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 7,
        marginBottom: 18
      }
    }, STATUSES.map(s => /*#__PURE__*/React.createElement("button", {
      key: s.key,
      onClick: () => setStatus(sel.id, s.key),
      style: {
        padding: '8px 13px',
        borderRadius: 'var(--radius-pill)',
        fontSize: 11.5,
        fontWeight: 600,
        cursor: 'pointer',
        border: '1px solid ' + (sel.status === s.key ? 'var(--wf-gold)' : 'var(--border-hairline)'),
        background: sel.status === s.key ? 'rgba(198,161,91,.14)' : 'transparent',
        color: sel.status === s.key ? 'var(--wf-gold-deep)' : 'var(--text-muted)'
      }
    }, s.label))), /*#__PURE__*/React.createElement(TextField, {
      label: "Admin-Notizen",
      as: "textarea",
      value: sel.adminNotes || '',
      onChange: e => setNotes(sel.id, e.target.value),
      placeholder: "Interne Notiz zur Anfrage\u2026"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'flex-end',
        marginTop: 16
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      icon: "x",
      onClick: () => del(sel.id),
      style: {
        color: 'var(--wf-danger)'
      }
    }, "Anfrage l\xF6schen"))) : /*#__PURE__*/React.createElement(Card, {
      variant: "cream",
      style: {
        textAlign: 'center',
        color: 'var(--text-muted)'
      }
    }, "Keine Anfrage ausgew\xE4hlt."), /*#__PURE__*/React.createElement(Card, {
      variant: "solid"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 20,
      color: "var(--wf-gold-deep)"
    }), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: 22,
        color: 'var(--text-strong)',
        margin: 0
      }
    }, "Verf\xFCgbarkeit verwalten")), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13,
        color: 'var(--text-muted)',
        margin: '0 0 16px'
      }
    }, "Klicken Sie ein Datum, um es zu blocken oder freizugeben."), /*#__PURE__*/React.createElement(Calendar, {
      mode: "admin",
      onSelect: toggleBlock,
      refreshKey: availKey
    }), blockedDates.length ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        letterSpacing: '.14em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginBottom: 8
      }
    }, "Geblockte Termine"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8
      }
    }, blockedDates.map(a => /*#__PURE__*/React.createElement("button", {
      key: a.date,
      onClick: () => toggleBlock(a.date, 'blocked'),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        padding: '6px 12px',
        borderRadius: 'var(--radius-pill)',
        border: '1px solid var(--border-hairline)',
        background: 'var(--wf-cream)',
        cursor: 'pointer',
        fontSize: 12.5,
        color: 'var(--text-body)'
      }
    }, new Date(a.date).toLocaleDateString('de-DE'), " ", /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 13
    }))))) : null)))));
  }
  function Stat({
    icon,
    label,
    value,
    small
  }) {
    return /*#__PURE__*/React.createElement(Card, {
      variant: "solid",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 50,
        height: 50,
        borderRadius: '50%',
        flex: '0 0 auto',
        display: 'grid',
        placeItems: 'center',
        background: 'rgba(198,161,91,.12)',
        border: '1px solid var(--border-gold-soft)',
        color: 'var(--wf-gold-deep)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 22,
      stroke: 1.5
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: small ? 22 : 34,
        lineHeight: 1,
        color: 'var(--text-strong)'
      }
    }, value), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        letterSpacing: '.12em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginTop: 5
      }
    }, label)));
  }
  window.WFAdmin = AdminDashboard;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AdminDashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/App.jsx
try { (() => {
/* App — composes the full cinematic one-page site with a premium intro. */
(function () {
  const {
    useState,
    useEffect
  } = React;
  const App = function () {
    const N = window;
    const [lit, setLit] = useState(false);

    // Safety net: never leave the hero hidden if the intro misbehaves.
    useEffect(() => {
      const t = setTimeout(() => setLit(true), 4200);
      return () => clearTimeout(t);
    }, []);
    return /*#__PURE__*/React.createElement("div", {
      className: "wf-site"
    }, /*#__PURE__*/React.createElement(N.WFIntro, {
      onLit: () => setLit(true)
    }), /*#__PURE__*/React.createElement(N.WFNavbar, null), /*#__PURE__*/React.createElement(N.WFHero, {
      lit: lit
    }), /*#__PURE__*/React.createElement(N.WFStory, null), /*#__PURE__*/React.createElement(N.WFAbout, null), /*#__PURE__*/React.createElement(N.WFServices, null), /*#__PURE__*/React.createElement(N.WFView3D, null), /*#__PURE__*/React.createElement(N.WFGallery, null), /*#__PURE__*/React.createElement(N.WFPackages, null), /*#__PURE__*/React.createElement(N.WFBooking, null), /*#__PURE__*/React.createElement(N.WFContact, null), /*#__PURE__*/React.createElement(N.WFFooter, null), /*#__PURE__*/React.createElement(N.WFSticky, null));
  };
  window.WFApp = App;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AvailabilityCalendar.jsx
try { (() => {
/* AvailabilityCalendar — month grid with availability states.
   mode="select": pick a future, non-blocked/confirmed date.
   mode="admin": click toggles a date's blocked status. */
(function () {
  const {
    useState
  } = React;
  const {
    Icon
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    statusForDate
  } = window.WFStore;
  const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const DOW = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const COLORS = {
    available: {
      bg: 'transparent',
      fg: 'var(--text-body)',
      dot: 'transparent'
    },
    pending: {
      bg: 'rgba(184,134,47,.14)',
      fg: '#8a6420',
      dot: '#b8862f'
    },
    confirmed: {
      bg: 'rgba(79,122,74,.16)',
      fg: '#3f6b3a',
      dot: '#4f7a4a'
    },
    blocked: {
      bg: 'rgba(36,31,22,.10)',
      fg: '#9a8c71',
      dot: '#241f16'
    }
  };
  function iso(y, m, d) {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }
  function AvailabilityCalendar({
    value,
    onSelect,
    mode = 'select',
    tone = 'light',
    refreshKey
  }) {
    const now = new Date();
    const [view, setView] = useState({
      y: now.getFullYear(),
      m: now.getMonth()
    });
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const first = new Date(view.y, view.m, 1);
    const startDow = (first.getDay() + 6) % 7; // Mon=0
    const days = new Date(view.y, view.m + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startDow; i++) cells.push(null);
    for (let d = 1; d <= days; d++) cells.push(d);
    const dark = tone === 'dark';
    const move = delta => setView(v => {
      const m = v.m + delta;
      return {
        y: v.y + Math.floor(m / 12),
        m: (m % 12 + 12) % 12
      };
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: 22,
        color: dark ? '#fff' : 'var(--text-strong)'
      }
    }, MONTHS[view.m], " ", view.y), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => move(-1),
      style: navBtn(dark),
      "aria-label": "Vorheriger Monat"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronLeft",
      size: 16
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => move(1),
      style: navBtn(dark),
      "aria-label": "N\xE4chster Monat"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronRight",
      size: 16
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: 6
      }
    }, DOW.map(d => /*#__PURE__*/React.createElement("div", {
      key: d,
      style: {
        textAlign: 'center',
        fontSize: 10.5,
        letterSpacing: '.1em',
        textTransform: 'uppercase',
        color: dark ? 'rgba(231,216,160,.5)' : 'var(--text-muted)',
        paddingBottom: 4
      }
    }, d)), cells.map((d, i) => {
      if (d == null) return /*#__PURE__*/React.createElement("div", {
        key: i
      });
      const ds = iso(view.y, view.m, d);
      const dateObj = new Date(view.y, view.m, d);
      const past = dateObj < today;
      const status = statusForDate(ds);
      const locked = past || mode === 'select' && (status === 'blocked' || status === 'confirmed');
      const selected = value === ds;
      const c = COLORS[status];
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        disabled: locked && mode === 'select',
        onClick: () => {
          if (mode === 'admin') onSelect && onSelect(ds, status);else if (!locked) onSelect && onSelect(ds, status);
        },
        title: status,
        style: {
          position: 'relative',
          aspectRatio: '1',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid ' + (selected ? 'var(--wf-gold)' : dark ? 'var(--border-on-dark)' : 'var(--border-hairline)'),
          background: selected ? 'var(--grad-gold)' : dark && status === 'available' ? 'rgba(255,255,255,.04)' : c.bg,
          color: selected ? 'var(--wf-ink)' : dark && status === 'available' ? '#e9dfc9' : c.fg,
          fontFamily: 'var(--font-body)',
          fontSize: 13.5,
          fontWeight: selected ? 600 : 400,
          cursor: locked && mode === 'select' ? 'not-allowed' : 'pointer',
          opacity: past ? 0.32 : 1,
          boxShadow: selected ? 'var(--glow-gold-soft)' : 'none',
          transition: 'all .2s'
        }
      }, d, status !== 'available' && !selected ? /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'absolute',
          bottom: 5,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: c.dot
        }
      }) : null);
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        marginTop: 16
      }
    }, [['available', 'Verfügbar'], ['pending', 'Angefragt'], ['confirmed', 'Gebucht'], ['blocked', 'Geblockt']].map(([k, l]) => /*#__PURE__*/React.createElement("span", {
      key: k,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        fontSize: 11.5,
        color: dark ? 'rgba(231,216,160,.66)' : 'var(--text-muted)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 9,
        height: 9,
        borderRadius: '50%',
        background: k === 'available' ? dark ? 'rgba(255,255,255,.25)' : 'var(--wf-taupe)' : COLORS[k].dot,
        border: k === 'available' ? '1px solid var(--border-hairline)' : 'none'
      }
    }), l))));
  }
  function navBtn(dark) {
    return {
      width: 32,
      height: 32,
      borderRadius: '50%',
      display: 'grid',
      placeItems: 'center',
      cursor: 'pointer',
      background: dark ? 'rgba(255,255,255,.06)' : 'var(--wf-cream)',
      border: '1px solid ' + (dark ? 'var(--border-on-dark)' : 'var(--border-hairline)'),
      color: dark ? '#f4ecdc' : 'var(--text-body)'
    };
  }
  window.WFCalendar = AvailabilityCalendar;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AvailabilityCalendar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/BookingSystem.jsx
try { (() => {
/* BookingSystem — 6-step booking request with progress, validation,
   availability check, summary and a premium success state. */
(function () {
  const {
    useState
  } = React;
  const DS = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    Button,
    Card,
    Badge,
    Icon,
    TextField,
    Select,
    Checkbox,
    SectionHeading
  } = DS;
  const {
    EVENT_TYPES,
    EXTRAS,
    CONTACT,
    waLink,
    mailLink
  } = window.WF;
  const {
    addBooking,
    newId,
    statusForDate
  } = window.WFStore;
  const Calendar = window.WFCalendar;
  const STEPS = ['Persönlich', 'Eventdetails', 'Datum & Zeit', 'Paket', 'Zusatzleistungen', 'Zusammenfassung'];
  const PACKAGE_OPTS = [{
    key: 'Hochzeitspaket',
    icon: 'ring',
    text: 'Stilvolle Hochzeiten'
  }, {
    key: 'Business & Gala',
    icon: 'building',
    text: 'Firmen & Repräsentation'
  }, {
    key: 'Individuelles Event',
    icon: 'sparkle',
    text: 'Private Feiern nach Maß'
  }, {
    key: 'Besichtigungstermin',
    icon: 'mapPin',
    text: 'Nur die Location ansehen'
  }];
  const EMPTY = {
    fullName: '',
    phone: '',
    email: '',
    eventType: '',
    guestCount: '',
    message: '',
    eventDate: '',
    startTime: '',
    endTime: '',
    timeSlot: 'Abend',
    packageType: '',
    extraServices: []
  };
  function validate(step, d) {
    const e = {};
    if (step === 0) {
      if (!d.fullName.trim()) e.fullName = 'Bitte geben Sie Ihren Namen an.';
      if (!/[0-9]{6,}/.test(d.phone.replace(/[^0-9]/g, ''))) e.phone = 'Bitte geben Sie eine gültige Telefonnummer an.';
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) e.email = 'Bitte geben Sie eine gültige E-Mail an.';
    }
    if (step === 1) {
      if (!d.eventType) e.eventType = 'Bitte wählen Sie eine Eventart.';
      if (!d.guestCount || Number(d.guestCount) <= 0) e.guestCount = 'Bitte geben Sie eine gültige Gästezahl an.';
    }
    if (step === 2) {
      if (!d.eventDate) e.eventDate = 'Bitte wählen Sie ein Datum.';else {
        const st = statusForDate(d.eventDate);
        if (st === 'blocked' || st === 'confirmed') e.eventDate = 'Dieses Datum ist aktuell nicht verfügbar. Bitte wählen Sie ein anderes Datum oder kontaktieren Sie uns direkt.';
        if (new Date(d.eventDate) < new Date(new Date().toDateString())) e.eventDate = 'Bitte wählen Sie ein Datum in der Zukunft.';
      }
    }
    if (step === 3) {
      if (!d.packageType) e.packageType = 'Bitte wählen Sie ein Paket.';
    }
    return e;
  }
  function BookingSystem() {
    const [step, setStep] = useState(0);
    const [d, setD] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [done, setDone] = useState(null);
    const set = patch => setD(p => ({
      ...p,
      ...patch
    }));
    const toggleExtra = x => set({
      extraServices: d.extraServices.includes(x) ? d.extraServices.filter(s => s !== x) : [...d.extraServices, x]
    });
    const next = () => {
      const e = validate(step, d);
      setErrors(e);
      if (Object.keys(e).length) return;
      if (step < STEPS.length - 1) setStep(step + 1);
    };
    const back = () => {
      setErrors({});
      setStep(s => Math.max(0, s - 1));
    };
    const submit = () => {
      const booking = {
        id: newId(),
        ...d,
        guestCount: Number(d.guestCount),
        status: 'new',
        createdAt: new Date().toISOString(),
        adminNotes: ''
      };
      addBooking(booking);
      setDone(booking);
    };
    if (done) return /*#__PURE__*/React.createElement(Success, {
      booking: done,
      onReset: () => {
        setDone(null);
        setD(EMPTY);
        setStep(0);
      }
    });
    return /*#__PURE__*/React.createElement("section", {
      id: "booking",
      className: "wf-section bg-cream"
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container",
      style: {
        maxWidth: 920
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 'var(--space-7)'
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      align: "center",
      eyebrow: "Buchungsanfrage",
      title: "Sichern Sie sich Ihren Wunschtermin",
      lead: "In wenigen Schritten zur unverbindlichen Anfrage \u2014 wir best\xE4tigen Verf\xFCgbarkeit und Details pers\xF6nlich."
    })), /*#__PURE__*/React.createElement(Stepper, {
      step: step
    }), /*#__PURE__*/React.createElement(Card, {
      variant: "solid",
      style: {
        marginTop: 28,
        padding: 'clamp(22px, 4vw, 44px)'
      }
    }, step === 0 && /*#__PURE__*/React.createElement(Grid, null, /*#__PURE__*/React.createElement(TextField, {
      label: "Vollst\xE4ndiger Name",
      icon: "users",
      required: true,
      value: d.fullName,
      error: errors.fullName,
      onChange: e => set({
        fullName: e.target.value
      }),
      placeholder: "Vor- und Nachname"
    }), /*#__PURE__*/React.createElement(TextField, {
      label: "Telefonnummer",
      icon: "phone",
      required: true,
      value: d.phone,
      error: errors.phone,
      onChange: e => set({
        phone: e.target.value
      }),
      placeholder: "+49 \u2026"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        gridColumn: '1 / -1'
      }
    }, /*#__PURE__*/React.createElement(TextField, {
      label: "E-Mail-Adresse",
      type: "email",
      icon: "mail",
      required: true,
      value: d.email,
      error: errors.email,
      onChange: e => set({
        email: e.target.value
      }),
      placeholder: "ihre@email.de"
    }))), step === 1 && /*#__PURE__*/React.createElement(Grid, null, /*#__PURE__*/React.createElement(Select, {
      label: "Eventart",
      placeholder: "Bitte w\xE4hlen\u2026",
      required: true,
      value: d.eventType,
      error: errors.eventType,
      options: EVENT_TYPES,
      onChange: e => set({
        eventType: e.target.value
      })
    }), /*#__PURE__*/React.createElement(TextField, {
      label: "Erwartete G\xE4stezahl",
      type: "number",
      min: "1",
      icon: "users",
      required: true,
      value: d.guestCount,
      error: errors.guestCount,
      onChange: e => set({
        guestCount: e.target.value
      }),
      placeholder: "z. B. 120"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        gridColumn: '1 / -1'
      }
    }, /*#__PURE__*/React.createElement(TextField, {
      label: "Zus\xE4tzliche Nachricht",
      as: "textarea",
      value: d.message,
      onChange: e => set({
        message: e.target.value
      }),
      placeholder: "Erz\xE4hlen Sie uns von Ihrem Event\u2026"
    })), errors.eventType ? null : null), step === 2 && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 32
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, null, "Wunschdatum *"), /*#__PURE__*/React.createElement(Calendar, {
      value: d.eventDate,
      onSelect: ds => {
        set({
          eventDate: ds
        });
        setErrors(x => ({
          ...x,
          eventDate: undefined
        }));
      }
    }), errors.eventDate ? /*#__PURE__*/React.createElement(Err, null, errors.eventDate) : null), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 18
      }
    }, /*#__PURE__*/React.createElement(TextField, {
      label: "Startzeit",
      type: "time",
      icon: "clock",
      value: d.startTime,
      onChange: e => set({
        startTime: e.target.value
      })
    }), /*#__PURE__*/React.createElement(TextField, {
      label: "Endzeit",
      type: "time",
      icon: "clock",
      value: d.endTime,
      onChange: e => set({
        endTime: e.target.value
      })
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, null, "Zeitraum"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, ['Vormittag', 'Abend', 'Ganzer Tag'].map(t => /*#__PURE__*/React.createElement("button", {
      key: t,
      onClick: () => set({
        timeSlot: t
      }),
      style: {
        flex: 1,
        padding: '11px 6px',
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        fontSize: 12.5,
        fontWeight: 600,
        letterSpacing: '.04em',
        border: '1px solid ' + (d.timeSlot === t ? 'var(--wf-gold)' : 'var(--border-hairline)'),
        background: d.timeSlot === t ? 'rgba(198,161,91,.14)' : 'var(--wf-white)',
        color: d.timeSlot === t ? 'var(--wf-gold-deep)' : 'var(--text-body)'
      }
    }, t)))))), step === 3 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 14
      }
    }, PACKAGE_OPTS.map(p => {
      const sel = d.packageType === p.key;
      return /*#__PURE__*/React.createElement("button", {
        key: p.key,
        onClick: () => {
          set({
            packageType: p.key
          });
          setErrors({});
        },
        style: {
          textAlign: 'left',
          padding: 20,
          borderRadius: 'var(--radius-md)',
          cursor: 'pointer',
          border: '1px solid ' + (sel ? 'var(--wf-gold)' : 'var(--border-hairline)'),
          background: sel ? 'rgba(198,161,91,.10)' : 'var(--wf-white)',
          boxShadow: sel ? 'var(--glow-gold)' : 'var(--shadow-xs)',
          transition: 'all .2s'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: p.icon,
        size: 24,
        stroke: 1.4,
        color: "var(--wf-gold-deep)"
      }), sel ? /*#__PURE__*/React.createElement(Icon, {
        name: "check",
        size: 18,
        stroke: 2.4,
        color: "var(--wf-gold-deep)"
      }) : null), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: 'var(--font-heading)',
          fontSize: 20,
          color: 'var(--text-strong)',
          marginTop: 12
        }
      }, p.key), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13,
          color: 'var(--text-muted)',
          marginTop: 2
        }
      }, p.text));
    })), errors.packageType ? /*#__PURE__*/React.createElement(Err, null, errors.packageType) : null), step === 4 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, null, "Zusatzleistungen (optional)"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 12
      }
    }, EXTRAS.map(x => /*#__PURE__*/React.createElement(Checkbox, {
      key: x,
      label: x,
      checked: d.extraServices.includes(x),
      onChange: () => toggleExtra(x)
    })))), step === 5 && /*#__PURE__*/React.createElement(Summary, {
      d: d
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 32,
        gap: 12,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      icon: "chevronLeft",
      onClick: back,
      disabled: step === 0
    }, "Zur\xFCck"), step < STEPS.length - 1 ? /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      iconRight: "arrowRight",
      onClick: next
    }, "Weiter") : /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      iconRight: "arrowRight",
      onClick: submit
    }, "Buchungsanfrage senden")))));
  }

  /* --- sub-components --- */
  function Stepper({
    step
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6,
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }
    }, STEPS.map((label, i) => {
      const state = i < step ? 'done' : i === step ? 'now' : 'todo';
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: label
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 9
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 30,
          height: 30,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          fontSize: 12.5,
          fontWeight: 600,
          fontFamily: 'var(--font-body)',
          background: state === 'todo' ? 'transparent' : 'var(--grad-gold)',
          color: state === 'todo' ? 'var(--text-muted)' : 'var(--wf-ink)',
          border: '1px solid ' + (state === 'todo' ? 'var(--border-hairline)' : 'transparent')
        }
      }, state === 'done' ? /*#__PURE__*/React.createElement(Icon, {
        name: "check",
        size: 14,
        stroke: 2.6
      }) : i + 1), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11.5,
          fontWeight: 600,
          letterSpacing: '.08em',
          textTransform: 'uppercase',
          color: state === 'now' ? 'var(--text-strong)' : 'var(--text-muted)',
          display: window.innerWidth < 760 ? 'none' : 'inline'
        }
      }, label)), i < STEPS.length - 1 ? /*#__PURE__*/React.createElement("span", {
        style: {
          width: 'clamp(10px, 3vw, 40px)',
          height: 1,
          background: i < step ? 'var(--wf-gold)' : 'var(--border-hairline)'
        }
      }) : null);
    }));
  }
  function Summary({
    d
  }) {
    const rows = [['Name', d.fullName], ['Telefon', d.phone], ['E-Mail', d.email], ['Eventart', d.eventType], ['Gästezahl', d.guestCount], ['Datum', d.eventDate], ['Uhrzeit', [d.startTime, d.endTime].filter(Boolean).join(' – ')], ['Zeitraum', d.timeSlot], ['Paket', d.packageType], ['Zusatzleistungen', d.extraServices.join(', ') || '—'], ['Nachricht', d.message || '—']];
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, null, "Zusammenfassung"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: 0,
        border: '1px solid var(--border-hairline)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden'
      }
    }, rows.map(([k, v], i) => /*#__PURE__*/React.createElement("div", {
      key: k,
      style: {
        display: 'grid',
        gridTemplateColumns: '160px 1fr',
        gap: 12,
        padding: '13px 18px',
        background: i % 2 ? 'var(--wf-ivory)' : 'var(--wf-white)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11.5,
        fontWeight: 600,
        letterSpacing: '.1em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        paddingTop: 2
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        color: 'var(--text-strong)'
      }
    }, v || '—')))), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13,
        color: 'var(--text-muted)',
        marginTop: 14,
        lineHeight: 1.6
      }
    }, "Mit dem Absenden stellen Sie eine unverbindliche Anfrage. Wir pr\xFCfen die Verf\xFCgbarkeit und melden uns pers\xF6nlich bei Ihnen."));
  }
  function Success({
    booking,
    onReset
  }) {
    return /*#__PURE__*/React.createElement("section", {
      id: "booking",
      className: "wf-section bg-cinematic"
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container",
      style: {
        maxWidth: 700,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 84,
        height: 84,
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        margin: '0 auto 26px',
        background: 'var(--grad-gold)',
        color: 'var(--wf-ink)',
        boxShadow: 'var(--glow-gold)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 40,
      stroke: 2.4
    })), /*#__PURE__*/React.createElement(Badge, {
      variant: "gold"
    }, "Anfrage ", booking.id), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--fs-h2)',
        color: '#fff',
        margin: '18px 0 0'
      }
    }, "Vielen Dank! Ihre Anfrage wurde erfolgreich \xFCbermittelt."), /*#__PURE__*/React.createElement("p", {
      style: {
        color: 'rgba(244,236,220,.82)',
        fontSize: 'var(--fs-body-lg)',
        margin: '16px 0 34px',
        lineHeight: 1.6
      }
    }, "Wir melden uns zeitnah bei Ihnen, um die Details und Verf\xFCgbarkeit zu best\xE4tigen."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 14,
        justifyContent: 'center',
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "whatsapp",
      size: "lg",
      icon: "whatsapp",
      href: waLink(booking),
      target: "_blank",
      rel: "noopener"
    }, "Weiter \xFCber WhatsApp"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "lg",
      icon: "mail",
      href: mailLink(booking)
    }, "Details per E-Mail senden")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 26
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: onReset
    }, "Neue Anfrage stellen"))));
  }
  const Grid = ({
    children
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: 20
    }
  }, children);
  const Label = ({
    children
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      fontWeight: 600,
      letterSpacing: '.16em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      marginBottom: 14
    }
  }, children);
  const Err = ({
    children
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      color: 'var(--wf-danger)',
      fontSize: 13,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14
  }), children);
  window.WFBooking = BookingSystem;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/BookingSystem.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CinematicStory.jsx
try { (() => {
/* CinematicStory — scroll-driven storytelling with 5 parallax scenes + dots. */
(function () {
  const {
    useRef,
    useState,
    useEffect
  } = React;
  const {
    Button,
    SectionHeading
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    SCENES
  } = window.WF;
  const {
    scrollToId,
    useParallax
  } = window.WFUtil;
  function Scene({
    scene,
    index,
    onActive
  }) {
    const bgRef = useParallax(0.12);
    const ref = useRef(null);
    useEffect(() => {
      const el = ref.current;
      const io = new IntersectionObserver(es => {
        es.forEach(e => {
          if (e.isIntersecting && e.intersectionRatio > 0.5) onActive(index);
        });
      }, {
        threshold: [0.5]
      });
      io.observe(el);
      return () => io.disconnect();
    }, [index]);
    return /*#__PURE__*/React.createElement("section", {
      className: "scene",
      ref: ref,
      "data-scene": index
    }, /*#__PURE__*/React.createElement("div", {
      className: "scene__bg",
      ref: bgRef,
      style: {
        backgroundImage: `url(${scene.img})`
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "scene__overlay"
    }), /*#__PURE__*/React.createElement("div", {
      className: "scene__inner wf-container wf-container--wide"
    }, /*#__PURE__*/React.createElement("div", {
      className: "reveal"
    }, /*#__PURE__*/React.createElement("div", {
      className: "scene__no"
    }, String(index + 1).padStart(2, '0'), " / ", String(SCENES.length).padStart(2, '0')), /*#__PURE__*/React.createElement("h3", {
      className: "scene__caption"
    }, scene.caption), /*#__PURE__*/React.createElement("p", {
      className: "scene__text"
    }, scene.text), scene.cta ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 34
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg",
      iconRight: "arrowRight",
      onClick: () => scrollToId('booking')
    }, "Besichtigung buchen")) : null)));
  }
  function CinematicStory() {
    const [active, setActive] = useState(0);
    const [dotsOn, setDotsOn] = useState(false);
    const wrapRef = useRef(null);
    useEffect(() => {
      const el = wrapRef.current;
      const io = new IntersectionObserver(es => es.forEach(e => setDotsOn(e.isIntersecting)), {
        threshold: 0.05
      });
      io.observe(el);
      return () => io.disconnect();
    }, []);
    return /*#__PURE__*/React.createElement("div", {
      id: "story",
      ref: wrapRef
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-section bg-cinematic",
      style: {
        textAlign: 'center',
        paddingBottom: 'var(--space-7)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container"
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      align: "center",
      tone: "dark",
      eyebrow: "Cinematic Tour",
      title: "Ein Ort, der Eindruck hinterl\xE4sst",
      lead: "Erleben Sie die Atmosph\xE4re von The White Flower mit einem cineastischen Blick auf Licht, Raum und Eleganz."
    }))), SCENES.map((s, i) => /*#__PURE__*/React.createElement(Scene, {
      key: i,
      scene: s,
      index: i,
      onActive: setActive
    })), /*#__PURE__*/React.createElement("div", {
      className: 'story-dots' + (dotsOn ? ' is-on' : '')
    }, SCENES.map((s, i) => /*#__PURE__*/React.createElement("button", {
      key: i,
      className: 'story-dot' + (i === active ? ' is-active' : ''),
      "aria-label": 'Szene ' + (i + 1),
      title: s.caption,
      onClick: () => {
        const el = document.querySelector(`[data-scene="${i}"]`);
        if (el) window.scrollTo({
          top: el.getBoundingClientRect().top + window.scrollY,
          behavior: 'smooth'
        });
      }
    }))));
  }
  window.WFStory = CinematicStory;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CinematicStory.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contact.jsx
try { (() => {
/* ContactSection, StickyContactButtons, Footer. */
(function () {
  const {
    Button,
    Card,
    Icon,
    SectionHeading
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    CONTACT,
    BADGES,
    waLink,
    mailLink
  } = window.WF;
  const {
    useReveal,
    scrollToId
  } = window.WFUtil;
  function ContactSection() {
    const ref = useReveal();
    const rows = [{
      icon: 'mapPin',
      label: 'Adresse',
      value: CONTACT.address
    }, {
      icon: 'phone',
      label: 'Telefon',
      value: CONTACT.phoneDisplay,
      href: 'tel:' + CONTACT.phoneDial
    }, {
      icon: 'mail',
      label: 'E-Mail',
      value: CONTACT.email,
      href: 'mailto:' + CONTACT.email
    }, {
      icon: 'sparkle',
      label: 'Website',
      value: CONTACT.website,
      href: 'https://' + CONTACT.website
    }];
    return /*#__PURE__*/React.createElement("section", {
      id: "contact",
      className: "wf-section",
      ref: ref
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide",
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: 'clamp(28px, 5vw, 64px)',
        alignItems: 'stretch'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "reveal"
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      eyebrow: "Kontakt",
      title: "Wir freuen uns auf Ihren Besuch",
      lead: "Vereinbaren Sie eine pers\xF6nliche Besichtigung \u2014 wir nehmen uns Zeit f\xFCr Ihre Fragen und Ihr Event."
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        margin: '30px 0 30px'
      }
    }, rows.map(r => /*#__PURE__*/React.createElement("a", {
      key: r.label,
      href: r.href || undefined,
      target: r.href && r.href.startsWith('http') ? '_blank' : undefined,
      rel: "noopener",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '14px 0',
        borderBottom: '1px solid var(--border-hairline)',
        textDecoration: 'none',
        color: 'inherit'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 46,
        height: 46,
        borderRadius: '50%',
        flex: '0 0 auto',
        display: 'grid',
        placeItems: 'center',
        background: 'rgba(198,161,91,.12)',
        border: '1px solid var(--border-gold-soft)',
        color: 'var(--wf-gold-deep)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: r.icon,
      size: 20,
      stroke: 1.5
    })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontSize: 11,
        letterSpacing: '.16em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)'
      }
    }, r.label), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontSize: 16,
        color: 'var(--text-strong)',
        marginTop: 2
      }
    }, r.value))))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "whatsapp",
      icon: "whatsapp",
      href: waLink(),
      target: "_blank",
      rel: "noopener"
    }, "WhatsApp schreiben"), /*#__PURE__*/React.createElement(Button, {
      variant: "dark",
      icon: "phone",
      href: 'tel:' + CONTACT.phoneDial
    }, "Anrufen"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      icon: "mail",
      href: mailLink()
    }, "E-Mail senden"))), /*#__PURE__*/React.createElement("div", {
      className: "reveal",
      "data-d": "1"
    }, /*#__PURE__*/React.createElement(Card, {
      variant: "dark",
      style: {
        height: '100%',
        padding: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        flex: 1,
        minHeight: 280,
        background: 'url(../../assets/hall/hall-2.jpeg) center/cover'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: 'var(--overlay-gold-wash)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 24,
        top: 24
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 14px',
        borderRadius: 'var(--radius-pill)',
        background: 'var(--surface-glass-dark)',
        WebkitBackdropFilter: 'var(--glass-blur)',
        backdropFilter: 'var(--glass-blur)',
        border: '1px solid var(--border-on-dark)',
        color: '#f4ecdc',
        fontSize: 12,
        letterSpacing: '.1em'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mapPin",
      size: 16,
      color: "var(--wf-gold-light)"
    }), " ", CONTACT.city))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 26
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: 24,
        color: '#fff'
      }
    }, "The White Flower"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: 'rgba(244,236,220,.7)',
        marginTop: 6
      }
    }, CONTACT.address), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      block: true,
      style: {
        marginTop: 18
      },
      iconRight: "arrowRight",
      onClick: () => scrollToId('booking')
    }, "Besichtigung anfragen"))))));
  }
  function StickyContactButtons() {
    return /*#__PURE__*/React.createElement("div", {
      className: "sticky-c"
    }, /*#__PURE__*/React.createElement("a", {
      className: "sticky-c__btn sticky-c__btn--wa",
      href: waLink(),
      target: "_blank",
      rel: "noopener",
      "aria-label": "WhatsApp"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "whatsapp",
      size: 24
    })), /*#__PURE__*/React.createElement("a", {
      className: "sticky-c__btn sticky-c__btn--phone",
      href: 'tel:' + CONTACT.phoneDial,
      "aria-label": "Anrufen"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 22
    })), /*#__PURE__*/React.createElement("a", {
      className: "sticky-c__btn sticky-c__btn--mail",
      href: mailLink(),
      "aria-label": "E-Mail"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 22
    })));
  }
  function Footer() {
    return /*#__PURE__*/React.createElement("footer", {
      className: "foot"
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide",
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 40,
        paddingBottom: 'var(--space-7)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 320
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 18,
        letterSpacing: '.18em',
        color: '#f6efde',
        textTransform: 'uppercase'
      }
    }, "The White Flower"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        letterSpacing: '.34em',
        textTransform: 'uppercase',
        color: 'var(--wf-gold)',
        marginTop: 6
      }
    }, "Luxury Eventlocation"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontStyle: 'italic',
        fontSize: 19,
        color: 'rgba(244,236,220,.8)',
        marginTop: 20,
        lineHeight: 1.4
      }
    }, "\u201EExklusive Momente verdienen eine exklusive Location.\u201C")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(FootHead, null, "Kontakt"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '0 0 6px'
      }
    }, CONTACT.address), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '0 0 6px'
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: 'tel:' + CONTACT.phoneDial
    }, CONTACT.phoneDisplay)), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '0 0 6px'
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: 'mailto:' + CONTACT.email
    }, CONTACT.email)), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: 'https://' + CONTACT.website,
      target: "_blank",
      rel: "noopener"
    }, CONTACT.website))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(FootHead, null, "Leistungen"), [...BADGES, 'Private Events'].map(b => /*#__PURE__*/React.createElement("p", {
      key: b,
      style: {
        margin: '0 0 6px'
      }
    }, b))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(FootHead, null, "Social"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        marginTop: 4
      }
    }, ['Instagram', 'Facebook', 'TikTok'].map(s => /*#__PURE__*/React.createElement("span", {
      key: s,
      style: {
        padding: '7px 12px',
        border: '1px solid var(--border-on-dark)',
        borderRadius: 'var(--radius-pill)',
        fontSize: 11,
        letterSpacing: '.06em'
      }
    }, s))), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11,
        color: 'rgba(244,236,220,.4)',
        marginTop: 18
      }
    }, "Social-Media-Profile folgen in K\xFCrze."))), /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide",
      style: {
        borderTop: '1px solid var(--border-on-dark)',
        paddingTop: 22,
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
        fontSize: 12,
        color: 'rgba(244,236,220,.45)'
      }
    }, /*#__PURE__*/React.createElement("span", null, "\xA9 ", new Date().getFullYear(), " The White Flower \xB7 ", CONTACT.city), /*#__PURE__*/React.createElement("span", null, "Impressum \xB7 Datenschutz \xB7 ", /*#__PURE__*/React.createElement("a", {
      href: "admin.html"
    }, "Admin"))));
  }
  const FootHead = ({
    children
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 11,
      letterSpacing: '.26em',
      textTransform: 'uppercase',
      color: 'var(--wf-gold)',
      marginBottom: 16
    }
  }, children);
  window.WFContact = ContactSection;
  window.WFSticky = StickyContactButtons;
  window.WFFooter = Footer;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/GallerySection.jsx
try { (() => {
/* GallerySection — editorial image grid with hover zoom + lightbox. */
(function () {
  const {
    useState,
    useEffect
  } = React;
  const {
    Icon,
    SectionHeading,
    Badge
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    GALLERY
  } = window.WF;
  const {
    useReveal
  } = window.WFUtil;

  // span pattern for a dynamic mosaic (5 images)
  const SPANS = [{
    c: 'span 7',
    r: 'span 2'
  }, {
    c: 'span 5',
    r: 'span 1'
  }, {
    c: 'span 5',
    r: 'span 1'
  }, {
    c: 'span 5',
    r: 'span 1'
  }, {
    c: 'span 7',
    r: 'span 1'
  }];
  function GallerySection() {
    const ref = useReveal();
    const [open, setOpen] = useState(null);
    useEffect(() => {
      const onKey = e => {
        if (e.key === 'Escape') setOpen(null);
        if (open != null && e.key === 'ArrowRight') setOpen(o => (o + 1) % GALLERY.length);
        if (open != null && e.key === 'ArrowLeft') setOpen(o => (o - 1 + GALLERY.length) % GALLERY.length);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [open]);
    return /*#__PURE__*/React.createElement("section", {
      id: "gallery",
      className: "wf-section",
      ref: ref
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide"
    }, /*#__PURE__*/React.createElement("div", {
      className: "reveal",
      style: {
        marginBottom: 'var(--space-7)'
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      align: "center",
      eyebrow: "Galerie",
      title: "Eindr\xFCcke aus unserer Location",
      lead: "Ein erster Blick in die R\xE4ume \u2014 die sch\xF6nsten Details warten auf Ihren Besuch."
    })), /*#__PURE__*/React.createElement("div", {
      className: "reveal wf-gallery-grid",
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gridAutoRows: 'clamp(150px, 22vh, 230px)',
        gap: 16
      }
    }, GALLERY.map((g, i) => /*#__PURE__*/React.createElement("figure", {
      key: i,
      onClick: () => setOpen(i),
      style: {
        position: 'relative',
        margin: 0,
        gridColumn: SPANS[i].c,
        gridRow: SPANS[i].r,
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-md)'
      },
      className: "gal-fig"
    }, /*#__PURE__*/React.createElement("img", {
      src: g.img,
      alt: g.caption,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 1.1s var(--ease-cinematic)'
      }
    }), /*#__PURE__*/React.createElement("figcaption", {
      style: {
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'flex-end',
        padding: 18,
        background: 'linear-gradient(180deg, rgba(87,75,44,.0) 40%, rgba(11,9,7,.78))',
        opacity: 0,
        transition: 'opacity .5s var(--ease-soft)'
      },
      className: "gal-cap"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Badge, {
      variant: "gold",
      size: "sm"
    }, "Ansicht"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: 22,
        color: '#fff',
        marginTop: 8
      }
    }, g.caption))))))), open != null ? /*#__PURE__*/React.createElement("div", {
      onClick: () => setOpen(null),
      style: {
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(11,9,7,.92)',
        display: 'grid',
        placeItems: 'center',
        padding: 'clamp(16px,5vw,72px)',
        cursor: 'zoom-out',
        animation: 'rise .4s var(--ease-soft)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        setOpen(null);
      },
      "aria-label": "Schlie\xDFen",
      style: {
        position: 'absolute',
        top: 22,
        right: 24,
        width: 48,
        height: 48,
        borderRadius: '50%',
        background: 'var(--surface-glass-dark)',
        border: '1px solid var(--border-on-dark)',
        color: '#f4ecdc',
        display: 'grid',
        placeItems: 'center',
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 22
    })), /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        setOpen((open - 1 + GALLERY.length) % GALLERY.length);
      },
      "aria-label": "Zur\xFCck",
      style: lbArrow('left')
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronLeft",
      size: 26
    })), /*#__PURE__*/React.createElement("figure", {
      style: {
        margin: 0,
        maxWidth: 1100,
        width: '100%',
        textAlign: 'center'
      },
      onClick: e => e.stopPropagation()
    }, /*#__PURE__*/React.createElement("img", {
      src: GALLERY[open].img,
      alt: GALLERY[open].caption,
      style: {
        width: '100%',
        maxHeight: '78vh',
        objectFit: 'contain',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-float)'
      }
    }), /*#__PURE__*/React.createElement("figcaption", {
      style: {
        marginTop: 16,
        color: 'var(--wf-gold-light)',
        fontFamily: 'var(--font-display)',
        letterSpacing: '.24em',
        textTransform: 'uppercase',
        fontSize: 12
      }
    }, GALLERY[open].caption, " \xB7 ", open + 1, " / ", GALLERY.length)), /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        setOpen((open + 1) % GALLERY.length);
      },
      "aria-label": "Weiter",
      style: lbArrow('right')
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronRight",
      size: 26
    }))) : null);
  }
  function lbArrow(side) {
    return {
      position: 'absolute',
      top: '50%',
      [side]: 'clamp(12px,3vw,40px)',
      transform: 'translateY(-50%)',
      width: 54,
      height: 54,
      borderRadius: '50%',
      background: 'var(--surface-glass-dark)',
      border: '1px solid var(--border-on-dark)',
      color: '#f4ecdc',
      display: 'grid',
      placeItems: 'center',
      cursor: 'pointer'
    };
  }
  window.WFGallery = GallerySection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/GallerySection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HeroSection.jsx
try { (() => {
/* HeroSection — full-screen cinematic hero with slow zoom + staged reveal. */
(function () {
  const {
    Button,
    Badge,
    Icon
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    CONTACT,
    BADGES,
    IMG,
    waLink
  } = window.WF;
  const {
    scrollToId
  } = window.WFUtil;
  function HeroSection({
    lit
  }) {
    const titleWords = 'Neue exklusive Traumlocation in Dortmund'.split(' ');
    return /*#__PURE__*/React.createElement("header", {
      className: 'hero' + (lit ? ' hero--lit' : ''),
      id: "top"
    }, /*#__PURE__*/React.createElement("div", {
      className: "hero__bg",
      style: {
        backgroundImage: `url(${IMG}hall-1.jpeg)`
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "hero__overlay"
    }), /*#__PURE__*/React.createElement("div", {
      className: "hero__overlay2"
    }), /*#__PURE__*/React.createElement("div", {
      className: "hero__content"
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide"
    }, /*#__PURE__*/React.createElement("div", {
      className: "hero__eyebrow"
    }, /*#__PURE__*/React.createElement("span", {
      className: "wf-eyebrow",
      style: {
        color: 'var(--wf-gold-light)'
      }
    }, "Luxury Eventlocation \xB7 ", CONTACT.city)), /*#__PURE__*/React.createElement("h1", {
      className: "hero__title"
    }, titleWords.map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, /*#__PURE__*/React.createElement("span", {
      className: "w",
      style: {
        '--i': i
      }
    }, w), i < titleWords.length - 1 ? ' ' : ''))), /*#__PURE__*/React.createElement("span", {
      className: "hero__accent"
    }), /*#__PURE__*/React.createElement("p", {
      className: "hero__sub"
    }, "The White Flower verbindet luxuri\xF6ses Ambiente, elegante Details und eine unvergessliche Atmosph\xE4re f\xFCr Hochzeiten, Verlobungen und besondere Events."), /*#__PURE__*/React.createElement("div", {
      className: "hero__cta"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg",
      iconRight: "arrowRight",
      onClick: () => scrollToId('booking')
    }, "Besichtigung anfragen"), /*#__PURE__*/React.createElement(Button, {
      variant: "whatsapp",
      size: "lg",
      icon: "whatsapp",
      href: waLink(),
      target: "_blank",
      rel: "noopener"
    }, "Per WhatsApp kontaktieren"), /*#__PURE__*/React.createElement(Button, {
      variant: "glass",
      size: "lg",
      icon: "play",
      onClick: () => scrollToId('story')
    }, "Cinematic Tour starten")), /*#__PURE__*/React.createElement("div", {
      className: "hero__badges"
    }, BADGES.map(b => /*#__PURE__*/React.createElement(Badge, {
      key: b,
      variant: "outline"
    }, b))))), /*#__PURE__*/React.createElement("div", {
      className: "hero__scroll",
      onClick: () => scrollToId('story'),
      style: {
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("span", null, "Scrollen"), /*#__PURE__*/React.createElement(Icon, {
      name: "arrowDown",
      size: 18
    })));
  }
  window.WFHero = HeroSection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HeroSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/IntroOverlay.jsx
try { (() => {
/* IntroOverlay — premium cinematic page-entry: brand reveal, then the
   curtains part to unveil the site. Locks scroll while busy; skippable. */
(function () {
  const {
    useState,
    useEffect,
    useCallback
  } = React;
  const {
    CONTACT
  } = window.WF;
  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function IntroOverlay({
    onLit
  }) {
    // phase: 'busy' (curtains closed, brand animating) → 'exiting' → 'done'
    const [phase, setPhase] = useState('busy');
    const [lit, setLit] = useState(false);
    const begin = useCallback(() => {
      setPhase(p => p === 'busy' ? 'exiting' : p);
    }, []);
    useEffect(() => {
      document.body.classList.add('intro-lock');
      // light the gold hairlines mid-sequence
      const tLit = setTimeout(() => setLit(true), REDUCED ? 120 : 700);
      // auto-open the curtains
      const tOpen = setTimeout(begin, REDUCED ? 600 : 2500);
      return () => {
        clearTimeout(tLit);
        clearTimeout(tOpen);
      };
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
    return /*#__PURE__*/React.createElement("div", {
      className: cls,
      onClick: begin,
      role: "presentation"
    }, /*#__PURE__*/React.createElement("div", {
      className: "intro__panel intro__panel--top"
    }), /*#__PURE__*/React.createElement("div", {
      className: "intro__panel intro__panel--bot"
    }), /*#__PURE__*/React.createElement("div", {
      className: "intro__core"
    }, /*#__PURE__*/React.createElement("img", {
      className: "intro__mark",
      src: "../../assets/logo-emblem.png",
      alt: ""
    }), /*#__PURE__*/React.createElement("div", {
      className: "intro__name"
    }, "The White Flower"), /*#__PURE__*/React.createElement("div", {
      className: "intro__sub"
    }, "Luxury Eventlocation \xB7 ", CONTACT.city), /*#__PURE__*/React.createElement("div", {
      className: "intro__line"
    })));
  }
  window.WFIntro = IntroOverlay;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/IntroOverlay.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Navbar.jsx
try { (() => {
/* Navbar — fixed, transparent over hero, glass after scroll. + mobile drawer. */
(function () {
  const {
    useState,
    useEffect
  } = React;
  const {
    Button,
    Icon
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    CONTACT,
    waLink
  } = window.WF;
  const {
    scrollToId
  } = window.WFUtil;
  const LINKS = [['Story', 'story'], ['Über uns', 'about'], ['Leistungen', 'services'], ['3D-Ansicht', 'view3d'], ['Galerie', 'gallery'], ['Pakete', 'packages']];
  function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menu, setMenu] = useState(false);
    useEffect(() => {
      const on = () => setScrolled(window.scrollY > 60);
      on();
      window.addEventListener('scroll', on, {
        passive: true
      });
      return () => window.removeEventListener('scroll', on);
    }, []);
    useEffect(() => {
      const onKey = e => {
        if (e.key === 'Escape') setMenu(false);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, []);
    const goto = id => {
      setMenu(false);
      setTimeout(() => scrollToId(id), 180);
    };
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("nav", {
      className: 'nav' + (scrolled ? ' nav--scrolled' : '')
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide nav__inner"
    }, /*#__PURE__*/React.createElement("a", {
      className: "nav__brand",
      href: "#top",
      onClick: e => {
        e.preventDefault();
        goto('top');
      }
    }, /*#__PURE__*/React.createElement("img", {
      className: "nav__mark",
      src: "../../assets/logo-emblem.png",
      alt: ""
    }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("div", {
      className: "nav__name"
    }, "The White Flower"), /*#__PURE__*/React.createElement("div", {
      className: "nav__sub"
    }, "Luxury Eventlocation \xB7 ", CONTACT.city))), /*#__PURE__*/React.createElement("div", {
      className: "nav__links"
    }, LINKS.map(([label, id]) => /*#__PURE__*/React.createElement("a", {
      key: id,
      className: "nav__link",
      href: '#' + id,
      onClick: e => {
        e.preventDefault();
        scrollToId(id);
      }
    }, label))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "nav__cta-desktop"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "sm",
      iconRight: "arrowRight",
      onClick: () => scrollToId('booking')
    }, "Besichtigung")), /*#__PURE__*/React.createElement("button", {
      className: "nav__toggle",
      "aria-label": "Men\xFC \xF6ffnen",
      "aria-expanded": menu,
      onClick: () => setMenu(true)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "menu",
      size: 24
    }))))), /*#__PURE__*/React.createElement("div", {
      className: 'drawer' + (menu ? ' is-open' : ''),
      "aria-hidden": !menu
    }, /*#__PURE__*/React.createElement("div", {
      className: "drawer__scrim",
      onClick: () => setMenu(false)
    }), /*#__PURE__*/React.createElement("aside", {
      className: "drawer__panel",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Navigation"
    }, /*#__PURE__*/React.createElement("div", {
      className: "drawer__head"
    }, /*#__PURE__*/React.createElement("span", {
      className: "drawer__brand"
    }, "The White Flower"), /*#__PURE__*/React.createElement("button", {
      className: "drawer__close",
      "aria-label": "Men\xFC schlie\xDFen",
      onClick: () => setMenu(false)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 22
    }))), LINKS.map(([label, id], i) => /*#__PURE__*/React.createElement("a", {
      key: id,
      className: "drawer__link",
      href: '#' + id,
      style: {
        '--i': i
      },
      onClick: e => {
        e.preventDefault();
        goto(id);
      }
    }, label, /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 20,
      color: "var(--wf-gold)"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "drawer__foot"
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      block: true,
      iconRight: "arrowRight",
      onClick: () => goto('booking')
    }, "Besichtigung anfragen"), /*#__PURE__*/React.createElement(Button, {
      variant: "whatsapp",
      block: true,
      icon: "whatsapp",
      href: waLink(),
      target: "_blank",
      rel: "noopener"
    }, "Per WhatsApp"), /*#__PURE__*/React.createElement("div", {
      className: "drawer__meta"
    }, CONTACT.address, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("a", {
      href: 'tel:' + CONTACT.phoneDial,
      style: {
        color: 'var(--wf-gold-light)'
      }
    }, CONTACT.phoneDisplay))))));
  }
  window.WFNavbar = Navbar;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Navbar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/PackagesSection.jsx
try { (() => {
/* PackagesSection — three offer cards, "Preis auf Anfrage". */
(function () {
  const {
    Card,
    Button,
    Badge,
    Icon,
    SectionHeading
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    PACKAGES
  } = window.WF;
  const {
    useReveal,
    scrollToId
  } = window.WFUtil;
  const ICONS = ['ring', 'building', 'sparkle'];
  function PackagesSection() {
    const ref = useReveal();
    return /*#__PURE__*/React.createElement("section", {
      id: "packages",
      className: "wf-section bg-dark",
      ref: ref
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide"
    }, /*#__PURE__*/React.createElement("div", {
      className: "reveal",
      style: {
        marginBottom: 'var(--space-8)'
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      align: "center",
      tone: "dark",
      eyebrow: "Pakete & Anfrage",
      title: "Ma\xDFgeschneidert f\xFCr Ihren Anlass",
      lead: "Jedes Event ist einzigartig \u2014 w\xE4hlen Sie eine Richtung, den Rest gestalten wir gemeinsam."
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: 22,
        alignItems: 'stretch'
      }
    }, PACKAGES.map((p, i) => /*#__PURE__*/React.createElement("div", {
      key: p.title,
      className: "reveal",
      "data-d": i + 1,
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(Card, {
      variant: p.featured ? 'glass' : 'dark',
      frame: p.featured,
      style: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transform: p.featured ? 'translateY(-10px)' : 'none'
      }
    }, p.featured ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: -13,
        left: '50%',
        transform: 'translateX(-50%)'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      variant: "gold",
      icon: "star"
    }, "Am beliebtesten")) : null, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 54,
        height: 54,
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        background: 'rgba(230,207,148,.12)',
        border: '1px solid var(--border-on-dark)',
        color: 'var(--wf-gold-light)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ICONS[i],
      size: 24,
      stroke: 1.4
    })), /*#__PURE__*/React.createElement("h4", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--fs-h3)',
        color: '#fff',
        margin: '18px 0 6px'
      }
    }, p.title), /*#__PURE__*/React.createElement("p", {
      style: {
        color: 'rgba(244,236,220,.82)',
        lineHeight: 1.62,
        margin: 0,
        flex: 1
      }
    }, p.text), /*#__PURE__*/React.createElement("div", {
      style: {
        margin: '22px 0',
        paddingTop: 18,
        borderTop: '1px solid var(--border-on-dark)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontStyle: 'italic',
        fontSize: 26,
        color: 'var(--wf-gold-light)'
      }
    }, "Preis auf Anfrage"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: 'rgba(244,236,220,.55)',
        marginTop: 4
      }
    }, "abh\xE4ngig von Datum, G\xE4stezahl und Leistungen")), /*#__PURE__*/React.createElement(Button, {
      variant: p.featured ? 'primary' : 'secondary',
      block: true,
      iconRight: "arrowRight",
      onClick: () => scrollToId('booking')
    }, "Angebot anfragen")))))));
  }
  window.WFPackages = PackagesSection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/PackagesSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ServicesSection.jsx
try { (() => {
/* ServicesSection — six premium service cards. */
(function () {
  const {
    Card,
    Button,
    Icon,
    SectionHeading
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    SERVICES
  } = window.WF;
  const {
    useReveal,
    scrollToId
  } = window.WFUtil;
  function ServicesSection() {
    const ref = useReveal();
    return /*#__PURE__*/React.createElement("section", {
      id: "services",
      className: "wf-section bg-cream",
      ref: ref
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container wf-container--wide"
    }, /*#__PURE__*/React.createElement("div", {
      className: "reveal",
      style: {
        marginBottom: 'var(--space-8)'
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      align: "center",
      eyebrow: "Unsere Leistungen",
      title: "F\xFCr jeden Anlass der passende Rahmen",
      lead: "Sechs Eventformate \u2013 ein gemeinsamer Anspruch: ein unvergesslicher Abend in exklusivem Ambiente."
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: 22
      }
    }, SERVICES.map((s, i) => /*#__PURE__*/React.createElement("div", {
      key: s.title,
      className: "reveal",
      "data-rv": "scale",
      "data-d": i % 3 + 1
    }, /*#__PURE__*/React.createElement(Card, {
      variant: "solid",
      frame: true,
      hover: true,
      style: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 56,
        height: 56,
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        background: 'rgba(198,161,91,.12)',
        border: '1px solid var(--border-gold-soft)',
        color: 'var(--wf-gold-deep)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: s.icon,
      size: 26,
      stroke: 1.4
    })), /*#__PURE__*/React.createElement("h4", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--fs-h4)',
        color: 'var(--text-strong)',
        margin: '20px 0 8px'
      }
    }, s.title), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 15,
        color: 'var(--text-body)',
        margin: 0,
        lineHeight: 1.62,
        flex: 1
      }
    }, s.text), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 22
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      iconRight: "arrowRight",
      onClick: () => scrollToId('booking')
    }, "Anfrage stellen"))))))));
  }
  window.WFServices = ServicesSection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ServicesSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Virtual3DView.jsx
try { (() => {
/* Virtual3DView — CSS-perspective coverflow of hall panels with drag-rotate,
   pulsing hotspots and a glassmorphism info card. No WebGL dependency. */
(function () {
  const {
    useState,
    useRef,
    useCallback
  } = React;
  const {
    Card,
    Button,
    Hotspot,
    Icon,
    SectionHeading,
    Badge
  } = window.TheWhiteFlowerDesignSystem_0906f2;
  const {
    GALLERY,
    HOTSPOTS,
    IMG
  } = window.WF;
  const {
    scrollToId
  } = window.WFUtil;
  const PANELS = GALLERY; // reuse the five hall images

  function Virtual3DView() {
    const [pos, setPos] = useState(0); // float carousel position
    const [dragging, setDragging] = useState(false);
    const [spot, setSpot] = useState(null); // selected hotspot index
    const drag = useRef({
      active: false,
      startX: 0,
      startPos: 0,
      w: 480
    });
    const active = Math.round(pos);
    const clamp = v => Math.max(0, Math.min(PANELS.length - 1, v));
    const onDown = useCallback(e => {
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      drag.current = {
        active: true,
        startX: x,
        startPos: pos,
        w: e.currentTarget.offsetWidth || 480
      };
      setDragging(true);
    }, [pos]);
    const onMove = useCallback(e => {
      if (!drag.current.active) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      const dx = x - drag.current.startX;
      setPos(clamp(drag.current.startPos - dx / (drag.current.w * 0.62)));
    }, []);
    const onUp = useCallback(() => {
      if (!drag.current.active) return;
      drag.current.active = false;
      setDragging(false);
      setPos(p => clamp(Math.round(p)));
    }, []);
    const go = d => {
      setSpot(null);
      setPos(p => clamp(Math.round(p) + d));
    };
    return /*#__PURE__*/React.createElement("section", {
      id: "view3d",
      className: "wf-section bg-cinematic",
      style: {
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "wf-container",
      style: {
        marginBottom: 'var(--space-7)'
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      align: "center",
      tone: "dark",
      eyebrow: "Interaktive 3D-inspirierte Ansicht",
      title: "Erleben Sie The White Flower interaktiv",
      lead: "Ein virtueller Eindruck der Location, bevor Sie vor Ort besichtigen \u2014 ziehen Sie zum Drehen und entdecken Sie die Highlights."
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        height: 'clamp(360px, 60vh, 600px)',
        perspective: '1800px',
        cursor: dragging ? 'grabbing' : 'grab',
        touchAction: 'pan-y'
      },
      onMouseDown: onDown,
      onMouseMove: onMove,
      onMouseUp: onUp,
      onMouseLeave: onUp,
      onTouchStart: onDown,
      onTouchMove: onMove,
      onTouchEnd: onUp
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transformStyle: 'preserve-3d'
      }
    }, PANELS.map((p, i) => {
      const off = i - pos;
      const a = Math.abs(off);
      const transform = `translate(-50%, -50%) translateX(${off * 52}%) translateZ(${-a * 200}px) rotateY(${off * -34}deg)`;
      const isCenter = Math.abs(off) < 0.5;
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 'clamp(280px, 44vw, 600px)',
          height: 'clamp(300px, 52vh, 520px)',
          transform,
          transition: dragging ? 'none' : 'transform .7s var(--ease-cinematic), opacity .7s',
          opacity: a > 2.2 ? 0 : 1 - a * 0.18,
          zIndex: 100 - Math.round(a * 10),
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          boxShadow: isCenter ? 'var(--shadow-float), var(--glow-gold-soft)' : 'var(--shadow-lg)',
          border: '1px solid ' + (isCenter ? 'var(--border-gold-soft)' : 'rgba(231,216,160,.12)')
        }
      }, /*#__PURE__*/React.createElement("img", {
        src: p.img,
        alt: p.caption,
        draggable: "false",
        style: {
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none'
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0,
          background: isCenter ? 'linear-gradient(180deg, transparent 55%, rgba(11,9,7,.6))' : 'rgba(11,9,7,.4)'
        }
      }), isCenter && !dragging && HOTSPOTS.map((h, hi) => /*#__PURE__*/React.createElement(Hotspot, {
        key: hi,
        x: h.x,
        y: h.y,
        label: h.label,
        active: spot === hi,
        onClick: e => {
          e.stopPropagation();
          setSpot(spot === hi ? null : hi);
        }
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 18,
          bottom: 16
        }
      }, isCenter ? /*#__PURE__*/React.createElement(Badge, {
        variant: "gold"
      }, p.caption) : null));
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => go(-1),
      "aria-label": "Zur\xFCck",
      disabled: active === 0,
      style: navBtn('left', active === 0)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronLeft",
      size: 22
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => go(1),
      "aria-label": "Weiter",
      disabled: active === PANELS.length - 1,
      style: navBtn('right', active === PANELS.length - 1)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronRight",
      size: 22
    }))), /*#__PURE__*/React.createElement("div", {
      className: "wf-container",
      style: {
        marginTop: 'var(--space-6)',
        minHeight: 150,
        display: 'flex',
        justifyContent: 'center'
      }
    }, spot != null ? /*#__PURE__*/React.createElement(Card, {
      variant: "glass",
      frame: true,
      style: {
        maxWidth: 540,
        width: '100%'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "rotate3d",
      size: 18,
      color: "var(--wf-gold-light)"
    }), /*#__PURE__*/React.createElement("span", {
      className: "wf-eyebrow",
      style: {
        color: 'var(--wf-gold-light)'
      }
    }, "Highlight")), /*#__PURE__*/React.createElement("h4", {
      style: {
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--fs-h4)',
        color: '#fff',
        margin: '0 0 8px'
      }
    }, HOTSPOTS[spot].title), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '0 0 18px',
        color: 'rgba(244,236,220,.84)',
        lineHeight: 1.6
      }
    }, HOTSPOTS[spot].text), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      iconRight: "arrowRight",
      onClick: () => scrollToId('booking')
    }, "Besichtigung buchen")) : /*#__PURE__*/React.createElement("p", {
      style: {
        color: 'rgba(244,236,220,.55)',
        fontFamily: 'var(--font-heading)',
        fontStyle: 'italic',
        fontSize: 'var(--fs-lead)'
      }
    }, "Tippen Sie auf einen goldenen Punkt, um mehr zu entdecken.")));
  }
  function navBtn(side, disabled) {
    return {
      position: 'absolute',
      top: '50%',
      [side]: 'clamp(12px, 4vw, 60px)',
      transform: 'translateY(-50%)',
      width: 52,
      height: 52,
      borderRadius: '50%',
      zIndex: 200,
      display: 'grid',
      placeItems: 'center',
      background: 'var(--surface-glass-dark)',
      WebkitBackdropFilter: 'var(--glass-blur)',
      backdropFilter: 'var(--glass-blur)',
      border: '1px solid var(--border-on-dark)',
      color: '#f4ecdc',
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.3 : 1,
      transition: 'opacity .3s'
    };
  }
  window.WFView3D = Virtual3DView;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Virtual3DView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
/* The White Flower — shared content & helpers for the website UI kit.
   German copy, contact data, and the WhatsApp / mailto builders. */
(function () {
  const IMG = '../../assets/hall/';
  const CONTACT = {
    brand: 'The White Flower',
    tagline: 'Luxury Eventlocation',
    city: 'Dortmund',
    address: 'Hannöverschestr. 18d, 44143 Dortmund',
    phoneDisplay: '+49 (0) 162 285 34 72',
    phoneDial: '+491622853472',
    whatsapp: '491622853472',
    website: 'www.thewhiteflower.de',
    email: 'info@thewhiteflower.de'
  };
  const BADGES = ['Hochzeiten', 'Verlobungen', 'Firmenevents', 'Weihnachtsfeier', 'Abitur Gala'];
  const SERVICES = [{
    icon: 'ring',
    title: 'Hochzeiten',
    text: 'Ihr schönster Tag in einem Ambiente, das jeden Moment unvergesslich macht.'
  }, {
    icon: 'sparkle',
    title: 'Verlobungen',
    text: 'Ein stimmungsvoller Rahmen für das Versprechen, das alles verändert.'
  }, {
    icon: 'building',
    title: 'Firmenevents',
    text: 'Repräsentative Veranstaltungen, die Ihr Unternehmen würdevoll inszenieren.'
  }, {
    icon: 'gift',
    title: 'Weihnachtsfeiern',
    text: 'Festliche Abende mit warmem Licht, feiner Tafel und exklusiver Atmosphäre.'
  }, {
    icon: 'star',
    title: 'Abitur Gala',
    text: 'Der krönende Abschluss – eine Gala-Nacht in glanzvollem Rahmen.'
  }, {
    icon: 'users',
    title: 'Private Events',
    text: 'Geburtstage und besondere Anlässe nach Maß, individuell für Sie gestaltet.'
  }];
  const SCENES = [{
    img: IMG + 'hall-4.jpeg',
    caption: 'Luxuriöse Kronleuchter',
    text: 'Ein Raum, der bereits beim Betreten Eleganz, Helligkeit und Exklusivität ausstrahlt.'
  }, {
    img: IMG + 'hall-3.jpeg',
    caption: 'Eine Bühne für besondere Momente',
    text: 'Die große Treppe schafft einen beeindruckenden Auftritt für Brautpaar, Gäste und besondere Inszenierungen.'
  }, {
    img: IMG + 'hall-1.jpeg',
    caption: 'Eleganz bis ins Detail',
    text: 'Von der Tischanordnung bis zur Beleuchtung entsteht ein Ambiente, das jedem Event einen besonderen Rahmen gibt.'
  }, {
    img: IMG + 'hall-5.jpeg',
    caption: 'Raum für Emotionen',
    text: 'Ob Hochzeit, Verlobung, Gala oder Firmenevent — The White Flower bietet eine Kulisse, die in Erinnerung bleibt.'
  }, {
    img: IMG + 'hall-2.jpeg',
    caption: 'Besichtigung jetzt anfragen',
    text: 'Der beste Eindruck entsteht vor Ort. Fragen Sie jetzt Ihren Wunschtermin an.',
    cta: true
  }];
  const HOTSPOTS = [{
    x: '20%',
    y: '34%',
    label: 'Kronleuchter & Lichtdesign',
    title: 'Kronleuchter & Lichtdesign',
    text: 'Handgefertigte Kristall-Kronleuchter und indirektes Lichtdesign tauchen den Saal in warmes, festliches Licht.'
  }, {
    x: '46%',
    y: '58%',
    label: 'Große Treppe',
    title: 'Große Treppe',
    text: 'Die geschwungene Marmortreppe – die perfekte Bühne für den großen Auftritt des Brautpaars.'
  }, {
    x: '70%',
    y: '48%',
    label: 'Bankettbereich',
    title: 'Bankettbereich',
    text: 'Festlich eingedeckte Tafeln mit Platz für mehrere Hundert Gäste, flexibel arrangierbar.'
  }, {
    x: '34%',
    y: '74%',
    label: 'Fotospots',
    title: 'Fotospots',
    text: 'Florale Arrangements und Marmorflächen schaffen Kulissen für unvergessliche Aufnahmen.'
  }, {
    x: '84%',
    y: '66%',
    label: 'Bühne & Eventfläche',
    title: 'Bühne & Eventfläche',
    text: 'Großzügige Bühne mit Flügel und LED-Wand für Reden, Musik und Inszenierungen.'
  }];
  const GALLERY = [{
    img: IMG + 'hall-1.jpeg',
    caption: 'Festliche Bankettbestuhlung'
  }, {
    img: IMG + 'hall-4.jpeg',
    caption: 'Luxuriöse Kronleuchter'
  }, {
    img: IMG + 'hall-3.jpeg',
    caption: 'Elegante Treppe'
  }, {
    img: IMG + 'hall-5.jpeg',
    caption: 'Helle Eventfläche'
  }, {
    img: IMG + 'hall-2.jpeg',
    caption: 'Premium Dekoration'
  }];
  const PACKAGES = [{
    tag: 'Hochzeiten',
    title: 'Hochzeitspaket',
    text: 'Für stilvolle Hochzeiten mit exklusivem Ambiente, eleganter Atmosphäre und individueller Planung.'
  }, {
    tag: 'Business',
    title: 'Business & Gala',
    text: 'Für Firmenevents, Weihnachtsfeiern und repräsentative Veranstaltungen in einem besonderen Rahmen.',
    featured: true
  }, {
    tag: 'Individuell',
    title: 'Individuelles Event',
    text: 'Für private Feiern, Abitur-Galas und besondere Anlässe nach Maß.'
  }];
  const EVENT_TYPES = ['Hochzeit', 'Verlobung', 'Firmenevent', 'Weihnachtsfeier', 'Abitur Gala', 'Private Feier', 'Sonstiges'];
  const EXTRAS = ['Dekoration', 'Foto & Video', 'Catering / Bewirtung', 'Musik / DJ', 'Komplettorganisation', 'Lichtkonzept', 'VIP-Service', 'Individuelle Beratung'];
  function waLink(b) {
    b = b || {};
    const msg = 'Hallo The White Flower Team, ich interessiere mich für eine Buchung oder Besichtigung.\n\n' + 'Name: ' + (b.fullName || '') + '\n' + 'Telefon: ' + (b.phone || '') + '\n' + 'E-Mail: ' + (b.email || '') + '\n' + 'Eventart: ' + (b.eventType || '') + '\n' + 'Datum: ' + (b.eventDate || '') + '\n' + 'Uhrzeit: ' + [b.startTime, b.endTime].filter(Boolean).join('–') + '\n' + 'Gästezahl: ' + (b.guestCount || '') + '\n' + 'Paket: ' + (b.packageType || '') + '\n' + 'Zusatzleistungen: ' + (b.extraServices || []).join(', ') + '\n' + 'Nachricht: ' + (b.message || '');
    return 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(msg);
  }
  function mailLink(b) {
    b = b || {};
    const body = 'Eine Anfrage über die Website:\n\n' + 'Name: ' + (b.fullName || '') + '\nTelefon: ' + (b.phone || '') + '\nE-Mail: ' + (b.email || '') + '\nEventart: ' + (b.eventType || '') + '\nDatum: ' + (b.eventDate || '') + '\nUhrzeit: ' + [b.startTime, b.endTime].filter(Boolean).join('–') + '\nGästezahl: ' + (b.guestCount || '') + '\nPaket: ' + (b.packageType || '') + '\nZusatzleistungen: ' + (b.extraServices || []).join(', ') + '\nNachricht: ' + (b.message || '');
    return 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Anfrage über die Website') + '&body=' + encodeURIComponent(body);
  }
  window.WF = {
    IMG,
    CONTACT,
    BADGES,
    SERVICES,
    SCENES,
    HOTSPOTS,
    GALLERY,
    PACKAGES,
    EVENT_TYPES,
    EXTRAS,
    waLink,
    mailLink
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

// ui_kits/website/store.js
try { (() => {
/* WFStore — demo persistence layer (localStorage). Structured so it can later
   be swapped for Supabase / Firebase / a REST API: replace the read/write
   functions, keep the shape. */
(function () {
  const K_BOOKINGS = 'wf_bookings_v1';
  const K_AVAIL = 'wf_availability_v1';
  function read(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }
  function write(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  // Seed a little demo data the first time.
  function seed() {
    if (read(K_AVAIL, null) == null) {
      const today = new Date();
      const d = offset => {
        const x = new Date(today);
        x.setDate(x.getDate() + offset);
        return x.toISOString().slice(0, 10);
      };
      write(K_AVAIL, [{
        date: d(9),
        status: 'confirmed'
      }, {
        date: d(16),
        status: 'confirmed'
      }, {
        date: d(23),
        status: 'pending'
      }, {
        date: d(31),
        status: 'blocked'
      }, {
        date: d(44),
        status: 'pending'
      }]);
    }
    if (read(K_BOOKINGS, null) == null) {
      const now = Date.now();
      const iso = off => new Date(now - off).toISOString();
      const fut = n => {
        const x = new Date();
        x.setDate(x.getDate() + n);
        return x.toISOString().slice(0, 10);
      };
      write(K_BOOKINGS, [{
        id: 'WF-1042',
        fullName: 'Lena & Marco Bauer',
        phone: '+49 170 1234567',
        email: 'lena.bauer@example.de',
        eventType: 'Hochzeit',
        guestCount: 180,
        eventDate: fut(9),
        startTime: '16:00',
        endTime: '02:00',
        timeSlot: 'Abend',
        packageType: 'Hochzeitspaket',
        extraServices: ['Dekoration', 'Foto & Video', 'Musik / DJ'],
        message: 'Freie Trauung im Saal gewünscht.',
        status: 'confirmed',
        createdAt: iso(86400000 * 6),
        adminNotes: 'Anzahlung erhalten.'
      }, {
        id: 'WF-1051',
        fullName: 'TechNova GmbH',
        phone: '+49 231 9988776',
        email: 'events@technova.de',
        eventType: 'Firmenevent',
        guestCount: 120,
        eventDate: fut(23),
        startTime: '18:00',
        endTime: '23:00',
        timeSlot: 'Abend',
        packageType: 'Business & Gala',
        extraServices: ['Catering / Bewirtung', 'Lichtkonzept', 'VIP-Service'],
        message: 'Jahresabschluss-Gala.',
        status: 'review',
        createdAt: iso(86400000 * 2),
        adminNotes: ''
      }, {
        id: 'WF-1058',
        fullName: 'Familie Yıldız',
        phone: '+49 162 5544332',
        email: 'yildiz@example.de',
        eventType: 'Verlobung',
        guestCount: 90,
        eventDate: fut(44),
        startTime: '17:00',
        endTime: '00:00',
        timeSlot: 'Abend',
        packageType: 'Individuelles Event',
        extraServices: ['Dekoration', 'Komplettorganisation'],
        message: '',
        status: 'new',
        createdAt: iso(3600000 * 5),
        adminNotes: ''
      }]);
    }
  }
  function getBookings() {
    return read(K_BOOKINGS, []);
  }
  function saveBookings(list) {
    write(K_BOOKINGS, list);
  }
  function addBooking(b) {
    const list = getBookings();
    list.unshift(b);
    saveBookings(list);
    return b;
  }
  function updateBooking(id, patch) {
    const list = getBookings().map(b => b.id === id ? {
      ...b,
      ...patch
    } : b);
    saveBookings(list);
    return list;
  }
  function removeBooking(id) {
    const list = getBookings().filter(b => b.id !== id);
    saveBookings(list);
    return list;
  }
  function getAvailability() {
    return read(K_AVAIL, []);
  }
  function saveAvailability(list) {
    write(K_AVAIL, list);
  }
  function statusForDate(dateStr) {
    const a = getAvailability().find(x => x.date === dateStr);
    return a ? a.status : 'available';
  }
  function setDateStatus(dateStr, status) {
    let list = getAvailability().filter(x => x.date !== dateStr);
    if (status && status !== 'available') list.push({
      date: dateStr,
      status
    });
    saveAvailability(list);
    return list;
  }
  function newId() {
    return 'WF-' + Math.floor(1000 + Math.random() * 9000);
  }
  seed();
  window.WFStore = {
    getBookings,
    saveBookings,
    addBooking,
    updateBooking,
    removeBooking,
    getAvailability,
    saveAvailability,
    statusForDate,
    setDateStatus,
    newId
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/store.js", error: String((e && e.message) || e) }); }

// ui_kits/website/util.js
try { (() => {
/* Small shared hooks/utilities for the website UI kit. */
(function () {
  const {
    useEffect,
    useRef,
    useState
  } = React;

  // Reveal-on-scroll: returns a ref; element fades/slides in when visible.
  function useReveal() {
    const ref = useRef(null);
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      }, {
        threshold: 0.18
      });
      el.querySelectorAll('.reveal').forEach(n => io.observe(el));
      el.querySelectorAll('.reveal').forEach(n => io.observe(n));
      return () => io.disconnect();
    }, []);
    return ref;
  }
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 60,
      behavior: 'smooth'
    });
  }

  // Parallax: translateY based on element's position in viewport.
  function useParallax(strength = 0.18) {
    const ref = useRef(null);
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      let raf = null;
      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = null;
          const r = el.getBoundingClientRect();
          const offset = r.top + r.height / 2 - window.innerHeight / 2;
          el.style.transform = `translateY(${(-offset * strength).toFixed(1)}px) scale(1.16)`;
        });
      };
      onScroll();
      window.addEventListener('scroll', onScroll, {
        passive: true
      });
      return () => window.removeEventListener('scroll', onScroll);
    }, [strength]);
    return ref;
  }
  window.WFUtil = {
    useReveal,
    scrollToId,
    useParallax
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/util.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Hotspot = __ds_scope.Hotspot;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.TextField = __ds_scope.TextField;

})();
