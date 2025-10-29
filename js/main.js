/* --------------------------------------------------------------------------
   Portfolio Starter – JS
   - IntersectionObserver reveals
   - Mobile nav toggle
   - Theme toggler (light/dark/auto)
   - Small niceties (current year, close nav on link)
   -------------------------------------------------------------------------- */
(() => {
  const doc = document.documentElement;

  // ---- Current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-menu');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', String(!open));
      toggle.setAttribute('aria-expanded', String(!open));
    });
    // Close menu on link click
    nav.addEventListener('click', e => {
      const t = e.target;
      if (t && t.matches('a[href^="#"]')) {
        nav.setAttribute('data-open', 'false');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---- Theme toggler
  const themeBtn = document.getElementById('themeToggle');
  const getTheme = () => localStorage.getItem('theme') || 'auto';
  const applyTheme = (t) => {
    if (t === 'light' || t === 'dark') doc.setAttribute('data-theme', t);
    else doc.setAttribute('data-theme', 'auto'); // follows system
    localStorage.setItem('theme', t);
  };
  // Initialize
  applyTheme(getTheme());
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = getTheme();
      const next = current === 'light' ? 'dark' : current === 'dark' ? 'auto' : 'light';
      applyTheme(next);
      themeBtn.setAttribute('aria-label', `Theme: ${next}`);
      themeBtn.textContent = `Theme (${next})`;
    });
    // Set initial button text
    themeBtn.textContent = `Theme (${getTheme()})`;
  }

  // ---- Reveal on scroll (reduced motion safe)
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealables = Array.from(document.querySelectorAll('[data-animate]'));
  if (revealables.length && !reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target;
          // delay via data-delay (ms)
          const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
          if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);
          el.classList.add('is-visible');
          io.unobserve(el);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealables.forEach(el => io.observe(el));
  } else {
    // Fallback: just show everything
    revealables.forEach(el => el.classList.add('is-visible'));
  }
})();
