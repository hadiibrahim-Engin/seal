var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
(function() {
  const { useState } = React;
  const DS = window.TheWhiteFlowerDesignSystem_0906f2;
  const { Button, Card, Badge, Icon, TextField, Select, Checkbox, SectionHeading } = DS;
  const { EVENT_TYPES, EXTRAS, CONTACT, waLink, mailLink } = window.WF;
  const { addBooking, newId, statusForDate } = window.WFStore;
  const Calendar = window.WFCalendar;
  const STEPS = ["Pers\xF6nlich", "Eventdetails", "Datum & Zeit", "Paket", "Zusatzleistungen", "Zusammenfassung"];
  const PACKAGE_OPTS = [
    { key: "Hochzeitspaket", icon: "ring", text: "Stilvolle Hochzeiten" },
    { key: "Business & Gala", icon: "building", text: "Firmen & Repr\xE4sentation" },
    { key: "Individuelles Event", icon: "sparkle", text: "Private Feiern nach Ma\xDF" },
    { key: "Besichtigungstermin", icon: "mapPin", text: "Nur die Location ansehen" }
  ];
  const EMPTY = { fullName: "", phone: "", email: "", eventType: "", guestCount: "", message: "", eventDate: "", startTime: "", endTime: "", timeSlot: "Abend", packageType: "", extraServices: [] };
  function validate(step, d) {
    const e = {};
    if (step === 0) {
      if (!d.fullName.trim()) e.fullName = "Bitte geben Sie Ihren Namen an.";
      if (!/[0-9]{6,}/.test(d.phone.replace(/[^0-9]/g, ""))) e.phone = "Bitte geben Sie eine g\xFCltige Telefonnummer an.";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) e.email = "Bitte geben Sie eine g\xFCltige E-Mail an.";
    }
    if (step === 1) {
      if (!d.eventType) e.eventType = "Bitte w\xE4hlen Sie eine Eventart.";
      if (!d.guestCount || Number(d.guestCount) <= 0) e.guestCount = "Bitte geben Sie eine g\xFCltige G\xE4stezahl an.";
    }
    if (step === 2) {
      if (!d.eventDate) e.eventDate = "Bitte w\xE4hlen Sie ein Datum.";
      else {
        const st = statusForDate(d.eventDate);
        if (st === "blocked" || st === "confirmed") e.eventDate = "Dieses Datum ist aktuell nicht verf\xFCgbar. Bitte w\xE4hlen Sie ein anderes Datum oder kontaktieren Sie uns direkt.";
        if (new Date(d.eventDate) < new Date((/* @__PURE__ */ new Date()).toDateString())) e.eventDate = "Bitte w\xE4hlen Sie ein Datum in der Zukunft.";
      }
    }
    if (step === 3) {
      if (!d.packageType) e.packageType = "Bitte w\xE4hlen Sie ein Paket.";
    }
    return e;
  }
  function BookingSystem() {
    const [step, setStep] = useState(0);
    const [d, setD] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [done, setDone] = useState(null);
    const set = (patch) => setD((p) => __spreadValues(__spreadValues({}, p), patch));
    const toggleExtra = (x) => set({ extraServices: d.extraServices.includes(x) ? d.extraServices.filter((s) => s !== x) : [...d.extraServices, x] });
    const next = () => {
      const e = validate(step, d);
      setErrors(e);
      if (Object.keys(e).length) return;
      if (step < STEPS.length - 1) setStep(step + 1);
    };
    const back = () => {
      setErrors({});
      setStep((s) => Math.max(0, s - 1));
    };
    const submit = () => {
      const booking = __spreadProps(__spreadValues({ id: newId() }, d), { guestCount: Number(d.guestCount), status: "new", createdAt: (/* @__PURE__ */ new Date()).toISOString(), adminNotes: "" });
      addBooking(booking);
      setDone(booking);
    };
    if (done) return /* @__PURE__ */ React.createElement(Success, { booking: done, onReset: () => {
      setDone(null);
      setD(EMPTY);
      setStep(0);
    } });
    return /* @__PURE__ */ React.createElement("section", { id: "booking", className: "wf-section bg-cream" }, /* @__PURE__ */ React.createElement("div", { className: "wf-container", style: { maxWidth: 920 } }, /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "var(--space-7)" } }, /* @__PURE__ */ React.createElement(
      SectionHeading,
      {
        align: "center",
        eyebrow: "Buchungsanfrage",
        title: "Sichern Sie sich Ihren Wunschtermin",
        lead: "In wenigen Schritten zur unverbindlichen Anfrage \u2014 wir best\xE4tigen Verf\xFCgbarkeit und Details pers\xF6nlich."
      }
    )), /* @__PURE__ */ React.createElement(Stepper, { step }), /* @__PURE__ */ React.createElement(Card, { variant: "solid", style: { marginTop: 28, padding: "clamp(22px, 4vw, 44px)" } }, step === 0 && /* @__PURE__ */ React.createElement(Grid, null, /* @__PURE__ */ React.createElement(
      TextField,
      {
        label: "Vollst\xE4ndiger Name",
        icon: "users",
        required: true,
        value: d.fullName,
        error: errors.fullName,
        onChange: (e) => set({ fullName: e.target.value }),
        placeholder: "Vor- und Nachname"
      }
    ), /* @__PURE__ */ React.createElement(
      TextField,
      {
        label: "Telefonnummer",
        icon: "phone",
        required: true,
        value: d.phone,
        error: errors.phone,
        onChange: (e) => set({ phone: e.target.value }),
        placeholder: "+49 \u2026"
      }
    ), /* @__PURE__ */ React.createElement("div", { style: { gridColumn: "1 / -1" } }, /* @__PURE__ */ React.createElement(
      TextField,
      {
        label: "E-Mail-Adresse",
        type: "email",
        icon: "mail",
        required: true,
        value: d.email,
        error: errors.email,
        onChange: (e) => set({ email: e.target.value }),
        placeholder: "ihre@email.de"
      }
    ))), step === 1 && /* @__PURE__ */ React.createElement(Grid, null, /* @__PURE__ */ React.createElement(
      Select,
      {
        label: "Eventart",
        placeholder: "Bitte w\xE4hlen\u2026",
        required: true,
        value: d.eventType,
        error: errors.eventType,
        options: EVENT_TYPES,
        onChange: (e) => set({ eventType: e.target.value })
      }
    ), /* @__PURE__ */ React.createElement(
      TextField,
      {
        label: "Erwartete G\xE4stezahl",
        type: "number",
        min: "1",
        icon: "users",
        required: true,
        value: d.guestCount,
        error: errors.guestCount,
        onChange: (e) => set({ guestCount: e.target.value }),
        placeholder: "z. B. 120"
      }
    ), /* @__PURE__ */ React.createElement("div", { style: { gridColumn: "1 / -1" } }, /* @__PURE__ */ React.createElement(
      TextField,
      {
        label: "Zus\xE4tzliche Nachricht",
        as: "textarea",
        value: d.message,
        onChange: (e) => set({ message: e.target.value }),
        placeholder: "Erz\xE4hlen Sie uns von Ihrem Event\u2026"
      }
    )), errors.eventType ? null : null), step === 2 && /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Label, null, "Wunschdatum *"), /* @__PURE__ */ React.createElement(Calendar, { value: d.eventDate, onSelect: (ds) => {
      set({ eventDate: ds });
      setErrors((x) => __spreadProps(__spreadValues({}, x), { eventDate: void 0 }));
    } }), errors.eventDate ? /* @__PURE__ */ React.createElement(Err, null, errors.eventDate) : null), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 18 } }, /* @__PURE__ */ React.createElement(TextField, { label: "Startzeit", type: "time", icon: "clock", value: d.startTime, onChange: (e) => set({ startTime: e.target.value }) }), /* @__PURE__ */ React.createElement(TextField, { label: "Endzeit", type: "time", icon: "clock", value: d.endTime, onChange: (e) => set({ endTime: e.target.value }) }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Label, null, "Zeitraum"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, ["Vormittag", "Abend", "Ganzer Tag"].map((t) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: t,
        onClick: () => set({ timeSlot: t }),
        style: {
          flex: 1,
          padding: "11px 6px",
          borderRadius: "var(--radius-sm)",
          cursor: "pointer",
          fontFamily: "var(--font-body)",
          fontSize: 12.5,
          fontWeight: 600,
          letterSpacing: ".04em",
          border: "1px solid " + (d.timeSlot === t ? "var(--wf-gold)" : "var(--border-hairline)"),
          background: d.timeSlot === t ? "rgba(198,161,91,.14)" : "var(--wf-white)",
          color: d.timeSlot === t ? "var(--wf-gold-deep)" : "var(--text-body)"
        }
      },
      t
    )))))), step === 3 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 } }, PACKAGE_OPTS.map((p) => {
      const sel = d.packageType === p.key;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: p.key,
          onClick: () => {
            set({ packageType: p.key });
            setErrors({});
          },
          style: {
            textAlign: "left",
            padding: 20,
            borderRadius: "var(--radius-md)",
            cursor: "pointer",
            border: "1px solid " + (sel ? "var(--wf-gold)" : "var(--border-hairline)"),
            background: sel ? "rgba(198,161,91,.10)" : "var(--wf-white)",
            boxShadow: sel ? "var(--glow-gold)" : "var(--shadow-xs)",
            transition: "all .2s"
          }
        },
        /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement(Icon, { name: p.icon, size: 24, stroke: 1.4, color: "var(--wf-gold-deep)" }), sel ? /* @__PURE__ */ React.createElement(Icon, { name: "check", size: 18, stroke: 2.4, color: "var(--wf-gold-deep)" }) : null),
        /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-heading)", fontSize: 20, color: "var(--text-strong)", marginTop: 12 } }, p.key),
        /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--text-muted)", marginTop: 2 } }, p.text)
      );
    })), errors.packageType ? /* @__PURE__ */ React.createElement(Err, null, errors.packageType) : null), step === 4 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Label, null, "Zusatzleistungen (optional)"), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 } }, EXTRAS.map((x) => /* @__PURE__ */ React.createElement(Checkbox, { key: x, label: x, checked: d.extraServices.includes(x), onChange: () => toggleExtra(x) })))), step === 5 && /* @__PURE__ */ React.createElement(Summary, { d }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 32, gap: 12, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(Button, { variant: "ghost", icon: "chevronLeft", onClick: back, disabled: step === 0 }, "Zur\xFCck"), step < STEPS.length - 1 ? /* @__PURE__ */ React.createElement(Button, { variant: "primary", iconRight: "arrowRight", onClick: next }, "Weiter") : /* @__PURE__ */ React.createElement(Button, { variant: "primary", iconRight: "arrowRight", onClick: submit }, "Buchungsanfrage senden")))));
  }
  function Stepper({ step }) {
    return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", justifyContent: "center" } }, STEPS.map((label, i) => {
      const state = i < step ? "done" : i === step ? "now" : "todo";
      return /* @__PURE__ */ React.createElement(React.Fragment, { key: label }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 9 } }, /* @__PURE__ */ React.createElement("span", { style: {
        width: 30,
        height: 30,
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        fontSize: 12.5,
        fontWeight: 600,
        fontFamily: "var(--font-body)",
        background: state === "todo" ? "transparent" : "var(--grad-gold)",
        color: state === "todo" ? "var(--text-muted)" : "var(--wf-ink)",
        border: "1px solid " + (state === "todo" ? "var(--border-hairline)" : "transparent")
      } }, state === "done" ? /* @__PURE__ */ React.createElement(Icon, { name: "check", size: 14, stroke: 2.6 }) : i + 1), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11.5, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", color: state === "now" ? "var(--text-strong)" : "var(--text-muted)", display: window.innerWidth < 760 ? "none" : "inline" } }, label)), i < STEPS.length - 1 ? /* @__PURE__ */ React.createElement("span", { style: { width: "clamp(10px, 3vw, 40px)", height: 1, background: i < step ? "var(--wf-gold)" : "var(--border-hairline)" } }) : null);
    }));
  }
  function Summary({ d }) {
    const rows = [
      ["Name", d.fullName],
      ["Telefon", d.phone],
      ["E-Mail", d.email],
      ["Eventart", d.eventType],
      ["G\xE4stezahl", d.guestCount],
      ["Datum", d.eventDate],
      ["Uhrzeit", [d.startTime, d.endTime].filter(Boolean).join(" \u2013 ")],
      ["Zeitraum", d.timeSlot],
      ["Paket", d.packageType],
      ["Zusatzleistungen", d.extraServices.join(", ") || "\u2014"],
      ["Nachricht", d.message || "\u2014"]
    ];
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Label, null, "Zusammenfassung"), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr", gap: 0, border: "1px solid var(--border-hairline)", borderRadius: "var(--radius-md)", overflow: "hidden" } }, rows.map(([k, v], i) => /* @__PURE__ */ React.createElement("div", { key: k, style: { display: "grid", gridTemplateColumns: "160px 1fr", gap: 12, padding: "13px 18px", background: i % 2 ? "var(--wf-ivory)" : "var(--wf-white)" } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11.5, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-muted)", paddingTop: 2 } }, k), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 15, color: "var(--text-strong)" } }, v || "\u2014")))), /* @__PURE__ */ React.createElement("p", { style: { fontSize: 13, color: "var(--text-muted)", marginTop: 14, lineHeight: 1.6 } }, "Mit dem Absenden stellen Sie eine unverbindliche Anfrage. Wir pr\xFCfen die Verf\xFCgbarkeit und melden uns pers\xF6nlich bei Ihnen."));
  }
  function Success({ booking, onReset }) {
    return /* @__PURE__ */ React.createElement("section", { id: "booking", className: "wf-section bg-cinematic" }, /* @__PURE__ */ React.createElement("div", { className: "wf-container", style: { maxWidth: 700, textAlign: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { width: 84, height: 84, borderRadius: "50%", display: "grid", placeItems: "center", margin: "0 auto 26px", background: "var(--grad-gold)", color: "var(--wf-ink)", boxShadow: "var(--glow-gold)" } }, /* @__PURE__ */ React.createElement(Icon, { name: "check", size: 40, stroke: 2.4 })), /* @__PURE__ */ React.createElement(Badge, { variant: "gold" }, "Anfrage ", booking.id), /* @__PURE__ */ React.createElement("h2", { style: { fontFamily: "var(--font-heading)", fontSize: "var(--fs-h2)", color: "#fff", margin: "18px 0 0" } }, "Vielen Dank! Ihre Anfrage wurde erfolgreich \xFCbermittelt."), /* @__PURE__ */ React.createElement("p", { style: { color: "rgba(244,236,220,.82)", fontSize: "var(--fs-body-lg)", margin: "16px 0 34px", lineHeight: 1.6 } }, "Wir melden uns zeitnah bei Ihnen, um die Details und Verf\xFCgbarkeit zu best\xE4tigen."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(Button, { variant: "whatsapp", size: "lg", icon: "whatsapp", href: waLink(booking), target: "_blank", rel: "noopener" }, "Weiter \xFCber WhatsApp"), /* @__PURE__ */ React.createElement(Button, { variant: "secondary", size: "lg", icon: "mail", href: mailLink(booking) }, "Details per E-Mail senden")), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 26 } }, /* @__PURE__ */ React.createElement(Button, { variant: "ghost", onClick: onReset }, "Neue Anfrage stellen"))));
  }
  const Grid = ({ children }) => /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 } }, children);
  const Label = ({ children }) => /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, fontWeight: 600, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 14 } }, children);
  const Err = ({ children }) => /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, color: "var(--wf-danger)", fontSize: 13, marginTop: 12 } }, /* @__PURE__ */ React.createElement(Icon, { name: "x", size: 14 }), children);
  window.WFBooking = BookingSystem;
})();
