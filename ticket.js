/**
 * Stub Business Model Overview — ticket interactions
 */
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.ticket-stage');
  const heroInner = document.querySelector('.ticket-piece');
  const progress = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.stub-nav a');
  const sections = document.querySelectorAll('.stub-card[id]');

  /* Scroll progress */
  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? window.scrollY / max : 0;
    if (progress) progress.style.height = pct * 100 + '%';
    updateNav();
  }

  function updateNav() {
    let current = '';
    sections.forEach((sec) => {
      const top = sec.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.42) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-here', link.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hero 3D tilt */
  if (hero && heroInner && !reduced) {
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      heroInner.style.transform =
        'rotateX(' + (-y * 5).toFixed(2) + 'deg) rotateY(' + (x * 5).toFixed(2) + 'deg)';
    });
    hero.addEventListener('mouseleave', () => {
      heroInner.style.transform = '';
    });
  }

  /* Reveal cards */
  if (!reduced) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    document.querySelectorAll('.stub-card').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.stub-card').forEach((el) => el.classList.add('is-in'));
  }

  /* Artway map tabs */
  const artwayTabs = document.querySelectorAll('.quad .q[data-artway]');
  const artwayDetail = document.getElementById('artway-detail');
  const artwayPanes = document.querySelectorAll('.artway-detail__pane');

  function setArtwayTab(key) {
    if (!artwayDetail) return;
    artwayTabs.forEach((tab) => {
      const on = tab.dataset.artway === key;
      tab.classList.toggle('is-on', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    artwayPanes.forEach((pane) => {
      const on = pane.dataset.artway === key;
      pane.classList.toggle('is-on', on);
      pane.hidden = !on;
    });
    artwayDetail.className = 'artway-detail is-' + key;
  }

  artwayTabs.forEach((tab) => {
    tab.addEventListener('mouseenter', () => setArtwayTab(tab.dataset.artway));
    tab.addEventListener('focus', () => setArtwayTab(tab.dataset.artway));
    tab.addEventListener('click', () => setArtwayTab(tab.dataset.artway));
  });

  const artwayMap = document.querySelector('.artway-map');
  if (artwayMap) {
    artwayMap.addEventListener('mouseleave', () => setArtwayTab('stub'));
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
  });
})();
