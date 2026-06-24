/* Small shared hooks/utilities for the website UI kit. */
(function () {
  const { useEffect, useRef, useState } = React;

  // Reveal-on-scroll: returns a ref; element fades/slides in when visible.
  function useReveal() {
    const ref = useRef(null);
    useEffect(() => {
      const el = ref.current; if (!el) return;
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
      }, { threshold: 0.18 });
      el.querySelectorAll('.reveal').forEach((n) => io.observe(el));
      el.querySelectorAll('.reveal').forEach((n) => io.observe(n));
      return () => io.disconnect();
    }, []);
    return ref;
  }

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: 'smooth' });
  }

  // Parallax: translateY based on element's position in viewport.
  function useParallax(strength = 0.18) {
    const ref = useRef(null);
    useEffect(() => {
      const el = ref.current; if (!el) return;
      let raf = null;
      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = null;
          const r = el.getBoundingClientRect();
          const offset = (r.top + r.height / 2 - window.innerHeight / 2);
          el.style.transform = `translateY(${(-offset * strength).toFixed(1)}px) scale(1.16)`;
        });
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, [strength]);
    return ref;
  }

  window.WFUtil = { useReveal, scrollToId, useParallax };
})();
