(function () {
  var header = document.querySelector('.header');
  var menu = document.querySelector('.menu');
  var nav = document.getElementById('nav-items');

  // Header: solid after scrolling past the top of the hero
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 40 || nav.classList.contains('open'));
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
    onScroll();
  }
  menu.addEventListener('click', function () {
    setMenu(menu.getAttribute('aria-expanded') !== 'true');
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // Years since 1982 and footer year
  var now = new Date().getFullYear();
  var years = now - 1982;
  document.getElementById('year').textContent = now;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var yearsEl = document.querySelector('[data-years]');

  function countUp(el, to) {
    if (reduce) { el.textContent = to; return; }
    var start = null, dur = 1400;
    function tick(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // Scroll reveal
  var targets = document.querySelectorAll('.reveal, .steps');
  if (!('IntersectionObserver' in window) || reduce) {
    targets.forEach(function (el) { el.classList.add('in'); });
    if (yearsEl) yearsEl.textContent = years;
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      if (yearsEl && entry.target.contains(yearsEl)) countUp(yearsEl, years);
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  targets.forEach(function (el) { io.observe(el); });
})();
