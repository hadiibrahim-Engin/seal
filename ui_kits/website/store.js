/* WFStore — demo persistence layer (localStorage). Structured so it can later
   be swapped for Supabase / Firebase / a REST API: replace the read/write
   functions, keep the shape. */
(function () {
  const K_BOOKINGS = 'wf_bookings_v1';
  const K_AVAIL = 'wf_availability_v1';

  function read(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function write(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  // Seed a little demo data the first time.
  function seed() {
    if (read(K_AVAIL, null) == null) {
      const today = new Date();
      const d = (offset) => { const x = new Date(today); x.setDate(x.getDate() + offset); return x.toISOString().slice(0, 10); };
      write(K_AVAIL, [
        { date: d(9), status: 'confirmed' },
        { date: d(16), status: 'confirmed' },
        { date: d(23), status: 'pending' },
        { date: d(31), status: 'blocked' },
        { date: d(44), status: 'pending' },
      ]);
    }
    if (read(K_BOOKINGS, null) == null) {
      const now = Date.now();
      const iso = (off) => new Date(now - off).toISOString();
      const fut = (n) => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
      write(K_BOOKINGS, [
        { id: 'WF-1042', fullName: 'Lena & Marco Bauer', phone: '+49 170 1234567', email: 'lena.bauer@example.de', eventType: 'Hochzeit', guestCount: 180, eventDate: fut(9), startTime: '16:00', endTime: '02:00', timeSlot: 'Abend', packageType: 'Hochzeitspaket', extraServices: ['Dekoration', 'Foto & Video', 'Musik / DJ'], message: 'Freie Trauung im Saal gewünscht.', status: 'confirmed', createdAt: iso(86400000 * 6), adminNotes: 'Anzahlung erhalten.' },
        { id: 'WF-1051', fullName: 'TechNova GmbH', phone: '+49 231 9988776', email: 'events@technova.de', eventType: 'Firmenevent', guestCount: 120, eventDate: fut(23), startTime: '18:00', endTime: '23:00', timeSlot: 'Abend', packageType: 'Business & Gala', extraServices: ['Catering / Bewirtung', 'Lichtkonzept', 'VIP-Service'], message: 'Jahresabschluss-Gala.', status: 'review', createdAt: iso(86400000 * 2), adminNotes: '' },
        { id: 'WF-1058', fullName: 'Familie Yıldız', phone: '+49 162 5544332', email: 'yildiz@example.de', eventType: 'Verlobung', guestCount: 90, eventDate: fut(44), startTime: '17:00', endTime: '00:00', timeSlot: 'Abend', packageType: 'Individuelles Event', extraServices: ['Dekoration', 'Komplettorganisation'], message: '', status: 'new', createdAt: iso(3600000 * 5), adminNotes: '' },
      ]);
    }
  }

  function getBookings() { return read(K_BOOKINGS, []); }
  function saveBookings(list) { write(K_BOOKINGS, list); }
  function addBooking(b) { const list = getBookings(); list.unshift(b); saveBookings(list); return b; }
  function updateBooking(id, patch) { const list = getBookings().map((b) => b.id === id ? { ...b, ...patch } : b); saveBookings(list); return list; }
  function removeBooking(id) { const list = getBookings().filter((b) => b.id !== id); saveBookings(list); return list; }

  function getAvailability() { return read(K_AVAIL, []); }
  function saveAvailability(list) { write(K_AVAIL, list); }
  function statusForDate(dateStr) {
    const a = getAvailability().find((x) => x.date === dateStr);
    return a ? a.status : 'available';
  }
  function setDateStatus(dateStr, status) {
    let list = getAvailability().filter((x) => x.date !== dateStr);
    if (status && status !== 'available') list.push({ date: dateStr, status });
    saveAvailability(list); return list;
  }

  function newId() { return 'WF-' + Math.floor(1000 + Math.random() * 9000); }

  seed();
  window.WFStore = {
    getBookings, saveBookings, addBooking, updateBooking, removeBooking,
    getAvailability, saveAvailability, statusForDate, setDateStatus, newId,
  };
})();
