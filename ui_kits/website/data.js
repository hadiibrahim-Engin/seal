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
    email: 'info@thewhiteflower.de',
  };

  const BADGES = ['Hochzeiten', 'Verlobungen', 'Firmenevents', 'Weihnachtsfeier', 'Abitur Gala'];

  const SERVICES = [
    { icon: 'ring',     title: 'Hochzeiten',       text: 'Ihr schönster Tag in einem Ambiente, das jeden Moment unvergesslich macht.' },
    { icon: 'sparkle',  title: 'Verlobungen',      text: 'Ein stimmungsvoller Rahmen für das Versprechen, das alles verändert.' },
    { icon: 'building', title: 'Firmenevents',     text: 'Repräsentative Veranstaltungen, die Ihr Unternehmen würdevoll inszenieren.' },
    { icon: 'gift',     title: 'Weihnachtsfeiern', text: 'Festliche Abende mit warmem Licht, feiner Tafel und exklusiver Atmosphäre.' },
    { icon: 'star',     title: 'Abitur Gala',      text: 'Der krönende Abschluss – eine Gala-Nacht in glanzvollem Rahmen.' },
    { icon: 'users',    title: 'Private Events',   text: 'Geburtstage und besondere Anlässe nach Maß, individuell für Sie gestaltet.' },
  ];

  const SCENES = [
    { img: IMG + 'hall-4.jpeg', caption: 'Luxuriöse Kronleuchter',          text: 'Ein Raum, der bereits beim Betreten Eleganz, Helligkeit und Exklusivität ausstrahlt.' },
    { img: IMG + 'hall-3.jpeg', caption: 'Eine Bühne für besondere Momente', text: 'Die große Treppe schafft einen beeindruckenden Auftritt für Brautpaar, Gäste und besondere Inszenierungen.' },
    { img: IMG + 'hall-1.jpeg', caption: 'Eleganz bis ins Detail',          text: 'Von der Tischanordnung bis zur Beleuchtung entsteht ein Ambiente, das jedem Event einen besonderen Rahmen gibt.' },
    { img: IMG + 'hall-5.jpeg', caption: 'Raum für Emotionen',              text: 'Ob Hochzeit, Verlobung, Gala oder Firmenevent — The White Flower bietet eine Kulisse, die in Erinnerung bleibt.' },
    { img: IMG + 'hall-2.jpeg', caption: 'Besichtigung jetzt anfragen',     text: 'Der beste Eindruck entsteht vor Ort. Fragen Sie jetzt Ihren Wunschtermin an.', cta: true },
  ];

  const HOTSPOTS = [
    { x: '20%', y: '34%', label: 'Kronleuchter & Lichtdesign', title: 'Kronleuchter & Lichtdesign', text: 'Handgefertigte Kristall-Kronleuchter und indirektes Lichtdesign tauchen den Saal in warmes, festliches Licht.' },
    { x: '46%', y: '58%', label: 'Große Treppe',               title: 'Große Treppe',               text: 'Die geschwungene Marmortreppe – die perfekte Bühne für den großen Auftritt des Brautpaars.' },
    { x: '70%', y: '48%', label: 'Bankettbereich',             title: 'Bankettbereich',             text: 'Festlich eingedeckte Tafeln mit Platz für mehrere Hundert Gäste, flexibel arrangierbar.' },
    { x: '34%', y: '74%', label: 'Fotospots',                  title: 'Fotospots',                  text: 'Florale Arrangements und Marmorflächen schaffen Kulissen für unvergessliche Aufnahmen.' },
    { x: '84%', y: '66%', label: 'Bühne & Eventfläche',        title: 'Bühne & Eventfläche',        text: 'Großzügige Bühne mit Flügel und LED-Wand für Reden, Musik und Inszenierungen.' },
  ];

  const GALLERY = [
    { img: IMG + 'hall-1.jpeg', caption: 'Festliche Bankettbestuhlung' },
    { img: IMG + 'hall-4.jpeg', caption: 'Luxuriöse Kronleuchter' },
    { img: IMG + 'hall-3.jpeg', caption: 'Elegante Treppe' },
    { img: IMG + 'hall-5.jpeg', caption: 'Helle Eventfläche' },
    { img: IMG + 'hall-2.jpeg', caption: 'Premium Dekoration' },
  ];

  const PACKAGES = [
    { tag: 'Hochzeiten',     title: 'Hochzeitspaket',    text: 'Für stilvolle Hochzeiten mit exklusivem Ambiente, eleganter Atmosphäre und individueller Planung.' },
    { tag: 'Business',       title: 'Business & Gala',   text: 'Für Firmenevents, Weihnachtsfeiern und repräsentative Veranstaltungen in einem besonderen Rahmen.', featured: true },
    { tag: 'Individuell',    title: 'Individuelles Event', text: 'Für private Feiern, Abitur-Galas und besondere Anlässe nach Maß.' },
  ];

  const EVENT_TYPES = ['Hochzeit', 'Verlobung', 'Firmenevent', 'Weihnachtsfeier', 'Abitur Gala', 'Private Feier', 'Sonstiges'];
  const EXTRAS = ['Dekoration', 'Foto & Video', 'Catering / Bewirtung', 'Musik / DJ', 'Komplettorganisation', 'Lichtkonzept', 'VIP-Service', 'Individuelle Beratung'];

  function waLink(b) {
    b = b || {};
    const msg =
      'Hallo The White Flower Team, ich interessiere mich für eine Buchung oder Besichtigung.\n\n' +
      'Name: ' + (b.fullName || '') + '\n' +
      'Telefon: ' + (b.phone || '') + '\n' +
      'E-Mail: ' + (b.email || '') + '\n' +
      'Eventart: ' + (b.eventType || '') + '\n' +
      'Datum: ' + (b.eventDate || '') + '\n' +
      'Uhrzeit: ' + [b.startTime, b.endTime].filter(Boolean).join('–') + '\n' +
      'Gästezahl: ' + (b.guestCount || '') + '\n' +
      'Paket: ' + (b.packageType || '') + '\n' +
      'Zusatzleistungen: ' + ((b.extraServices || []).join(', ')) + '\n' +
      'Nachricht: ' + (b.message || '');
    return 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(msg);
  }

  function mailLink(b) {
    b = b || {};
    const body =
      'Eine Anfrage über die Website:\n\n' +
      'Name: ' + (b.fullName || '') + '\nTelefon: ' + (b.phone || '') + '\nE-Mail: ' + (b.email || '') +
      '\nEventart: ' + (b.eventType || '') + '\nDatum: ' + (b.eventDate || '') +
      '\nUhrzeit: ' + [b.startTime, b.endTime].filter(Boolean).join('–') +
      '\nGästezahl: ' + (b.guestCount || '') + '\nPaket: ' + (b.packageType || '') +
      '\nZusatzleistungen: ' + ((b.extraServices || []).join(', ')) + '\nNachricht: ' + (b.message || '');
    return 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Anfrage über die Website') + '&body=' + encodeURIComponent(body);
  }

  window.WF = { IMG, CONTACT, BADGES, SERVICES, SCENES, HOTSPOTS, GALLERY, PACKAGES, EVENT_TYPES, EXTRAS, waLink, mailLink };
})();
