(function() {
  const { useState, useMemo } = React;
  const { Button, Card, Badge, Icon, TextField } = window.TheWhiteFlowerDesignSystem_0906f2;
  const Store = window.WFStore;
  const Calendar = window.WFCalendar;
  const STATUSES = [
    { key: "new", label: "Neu", variant: "new" },
    { key: "review", label: "In Pr\xFCfung", variant: "review" },
    { key: "confirmed", label: "Best\xE4tigt", variant: "confirmed" },
    { key: "declined", label: "Abgelehnt", variant: "declined" },
    { key: "cancelled", label: "Storniert", variant: "blocked" }
  ];
  const stById = (k) => STATUSES.find((s) => s.key === k) || STATUSES[0];
  const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString("de-DE", { day: "2-digit", month: "short" }) : "\u2014";
  function AdminDashboard() {
    const [bookings, setBookings] = useState(Store.getBookings());
    const [filter, setFilter] = useState("all");
    const [selId, setSelId] = useState(bookings[0] ? bookings[0].id : null);
    const [availKey, setAvailKey] = useState(0);
    const refresh = () => setBookings(Store.getBookings());
    const sel = bookings.find((b) => b.id === selId) || null;
    const stats = useMemo(() => {
      const count = (k) => bookings.filter((b) => b.status === k).length;
      const types = {};
      bookings.forEach((b) => {
        types[b.eventType] = (types[b.eventType] || 0) + 1;
      });
      const top = Object.entries(types).sort((a, b) => b[1] - a[1])[0];
      const blocked = Store.getAvailability().filter((a) => a.status === "blocked").length;
      return { neu: count("new"), confirmed: count("confirmed"), blocked, topType: top ? top[0] : "\u2014" };
    }, [bookings, availKey]);
    const list = bookings.filter((b) => filter === "all" || b.status === filter);
    const setStatus = (id, status) => {
      Store.updateBooking(id, { status });
      refresh();
    };
    const setNotes = (id, adminNotes) => {
      Store.updateBooking(id, { adminNotes });
      setBookings(Store.getBookings());
    };
    const del = (id) => {
      Store.removeBooking(id);
      const next = Store.getBookings();
      setBookings(next);
      if (selId === id) setSelId(next[0] ? next[0].id : null);
    };
    const toggleBlock = (ds, status) => {
      Store.setDateStatus(ds, status === "blocked" ? "available" : "blocked");
      setAvailKey((k) => k + 1);
    };
    const blockedDates = Store.getAvailability().filter((a) => a.status === "blocked");
    return /* @__PURE__ */ React.createElement("div", { style: { minHeight: "100vh", background: "var(--wf-ivory)" } }, /* @__PURE__ */ React.createElement("header", { style: { background: "var(--wf-ink)", color: "#f4ecdc" } }, /* @__PURE__ */ React.createElement("div", { className: "wf-container wf-container--wide", style: { display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12 } }, /* @__PURE__ */ React.createElement("img", { src: "../../assets/logo-emblem.png", alt: "", style: { width: 38, height: 38, borderRadius: "50%", objectFit: "cover", border: "1px solid var(--border-on-dark)" } }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", letterSpacing: ".16em", fontSize: 15, textTransform: "uppercase" } }, "The White Flower"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 9.5, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--wf-gold)" } }, "Admin \xB7 Demo"))), /* @__PURE__ */ React.createElement(Button, { variant: "ghost", icon: "chevronLeft", href: "index.html" }, "Zur Website"))), /* @__PURE__ */ React.createElement("div", { className: "wf-container wf-container--wide", style: { paddingBlock: "var(--space-7)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 28 } }, /* @__PURE__ */ React.createElement(Stat, { icon: "sparkle", label: "Neue Anfragen", value: stats.neu }), /* @__PURE__ */ React.createElement(Stat, { icon: "check", label: "Best\xE4tigte Buchungen", value: stats.confirmed }), /* @__PURE__ */ React.createElement(Stat, { icon: "calendar", label: "Geblockte Termine", value: stats.blocked }), /* @__PURE__ */ React.createElement(Stat, { icon: "star", label: "H\xE4ufigste Eventart", value: stats.topType, small: true })), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1fr)", gap: 22, alignItems: "start" }, className: "admin-grid" }, /* @__PURE__ */ React.createElement(Card, { variant: "solid", style: { padding: 0, overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, padding: 16, borderBottom: "1px solid var(--border-hairline)", flexWrap: "wrap" } }, [["all", "Alle"], ...STATUSES.map((s) => [s.key, s.label])].map(([k, l]) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: k,
        onClick: () => setFilter(k),
        style: {
          padding: "7px 13px",
          borderRadius: "var(--radius-pill)",
          fontSize: 11.5,
          fontWeight: 600,
          letterSpacing: ".04em",
          cursor: "pointer",
          border: "1px solid " + (filter === k ? "var(--wf-gold)" : "var(--border-hairline)"),
          background: filter === k ? "rgba(198,161,91,.14)" : "transparent",
          color: filter === k ? "var(--wf-gold-deep)" : "var(--text-muted)"
        }
      },
      l
    ))), /* @__PURE__ */ React.createElement("div", { style: { maxHeight: 520, overflowY: "auto" } }, list.length === 0 ? /* @__PURE__ */ React.createElement("div", { style: { padding: 40, textAlign: "center", color: "var(--text-muted)" } }, "Keine Anfragen in dieser Ansicht.") : null, list.map((b) => {
      const st = stById(b.status);
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: b.id,
          onClick: () => setSelId(b.id),
          style: {
            width: "100%",
            textAlign: "left",
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "15px 18px",
            cursor: "pointer",
            background: selId === b.id ? "var(--wf-ivory)" : "transparent",
            border: "none",
            borderBottom: "1px solid var(--border-hairline)",
            borderLeft: "3px solid " + (selId === b.id ? "var(--wf-gold)" : "transparent")
          }
        },
        /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-heading)", fontSize: 18, color: "var(--text-strong)" } }, b.fullName), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: "var(--text-muted)", marginTop: 2 } }, b.eventType, " \xB7 ", b.guestCount, " G\xE4ste \xB7 ", fmtDate(b.eventDate))),
        /* @__PURE__ */ React.createElement(Badge, { variant: st.variant, size: "sm", dot: true }, st.label)
      );
    }))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 22 } }, sel ? /* @__PURE__ */ React.createElement(Card, { variant: "solid" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Badge, { variant: "soft", size: "sm" }, sel.id), /* @__PURE__ */ React.createElement("h3", { style: { fontFamily: "var(--font-heading)", fontSize: 26, color: "var(--text-strong)", margin: "10px 0 0" } }, sel.fullName)), /* @__PURE__ */ React.createElement(Badge, { variant: stById(sel.status).variant, dot: true }, stById(sel.status).label)), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 18px", margin: "20px 0", paddingBlock: 18, borderBlock: "1px solid var(--border-hairline)" } }, [["Telefon", sel.phone], ["E-Mail", sel.email], ["Eventart", sel.eventType], ["G\xE4stezahl", sel.guestCount + ""], ["Datum", sel.eventDate], ["Uhrzeit", [sel.startTime, sel.endTime].filter(Boolean).join("\u2013")], ["Zeitraum", sel.timeSlot], ["Paket", sel.packageType]].map(([k, v]) => /* @__PURE__ */ React.createElement("div", { key: k }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10.5, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-muted)" } }, k), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14.5, color: "var(--text-strong)", marginTop: 3 } }, v || "\u2014")))), sel.extraServices && sel.extraServices.length ? /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10.5, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 8 } }, "Zusatzleistungen"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 7 } }, sel.extraServices.map((x) => /* @__PURE__ */ React.createElement(Badge, { key: x, variant: "neutral", size: "sm" }, x)))) : null, sel.message ? /* @__PURE__ */ React.createElement("p", { style: { fontStyle: "italic", color: "var(--text-body)", background: "var(--wf-ivory)", padding: 14, borderRadius: "var(--radius-sm)", margin: "0 0 18px" } }, "\u201E", sel.message, "\u201C") : null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10.5, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 8 } }, "Status \xE4ndern"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 18 } }, STATUSES.map((s) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: s.key,
        onClick: () => setStatus(sel.id, s.key),
        style: {
          padding: "8px 13px",
          borderRadius: "var(--radius-pill)",
          fontSize: 11.5,
          fontWeight: 600,
          cursor: "pointer",
          border: "1px solid " + (sel.status === s.key ? "var(--wf-gold)" : "var(--border-hairline)"),
          background: sel.status === s.key ? "rgba(198,161,91,.14)" : "transparent",
          color: sel.status === s.key ? "var(--wf-gold-deep)" : "var(--text-muted)"
        }
      },
      s.label
    ))), /* @__PURE__ */ React.createElement(TextField, { label: "Admin-Notizen", as: "textarea", value: sel.adminNotes || "", onChange: (e) => setNotes(sel.id, e.target.value), placeholder: "Interne Notiz zur Anfrage\u2026" }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: 16 } }, /* @__PURE__ */ React.createElement(Button, { variant: "ghost", icon: "x", onClick: () => del(sel.id), style: { color: "var(--wf-danger)" } }, "Anfrage l\xF6schen"))) : /* @__PURE__ */ React.createElement(Card, { variant: "cream", style: { textAlign: "center", color: "var(--text-muted)" } }, "Keine Anfrage ausgew\xE4hlt."), /* @__PURE__ */ React.createElement(Card, { variant: "solid" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 4 } }, /* @__PURE__ */ React.createElement(Icon, { name: "calendar", size: 20, color: "var(--wf-gold-deep)" }), /* @__PURE__ */ React.createElement("h3", { style: { fontFamily: "var(--font-heading)", fontSize: 22, color: "var(--text-strong)", margin: 0 } }, "Verf\xFCgbarkeit verwalten")), /* @__PURE__ */ React.createElement("p", { style: { fontSize: 13, color: "var(--text-muted)", margin: "0 0 16px" } }, "Klicken Sie ein Datum, um es zu blocken oder freizugeben."), /* @__PURE__ */ React.createElement(Calendar, { mode: "admin", onSelect: toggleBlock, refreshKey: availKey }), blockedDates.length ? /* @__PURE__ */ React.createElement("div", { style: { marginTop: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10.5, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 8 } }, "Geblockte Termine"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 } }, blockedDates.map((a) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: a.date,
        onClick: () => toggleBlock(a.date, "blocked"),
        style: { display: "inline-flex", alignItems: "center", gap: 7, padding: "6px 12px", borderRadius: "var(--radius-pill)", border: "1px solid var(--border-hairline)", background: "var(--wf-cream)", cursor: "pointer", fontSize: 12.5, color: "var(--text-body)" }
      },
      new Date(a.date).toLocaleDateString("de-DE"),
      " ",
      /* @__PURE__ */ React.createElement(Icon, { name: "x", size: 13 })
    )))) : null)))));
  }
  function Stat({ icon, label, value, small }) {
    return /* @__PURE__ */ React.createElement(Card, { variant: "solid", style: { display: "flex", alignItems: "center", gap: 16 } }, /* @__PURE__ */ React.createElement("span", { style: { width: 50, height: 50, borderRadius: "50%", flex: "0 0 auto", display: "grid", placeItems: "center", background: "rgba(198,161,91,.12)", border: "1px solid var(--border-gold-soft)", color: "var(--wf-gold-deep)" } }, /* @__PURE__ */ React.createElement(Icon, { name: icon, size: 22, stroke: 1.5 })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-heading)", fontSize: small ? 22 : 34, lineHeight: 1, color: "var(--text-strong)" } }, value), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--text-muted)", marginTop: 5 } }, label)));
  }
  window.WFAdmin = AdminDashboard;
})();
