(function () {
  var root = document.documentElement;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  // Texto más grande
  var sizeBtn = document.querySelector('[data-text-size]');
  function setLarge(on) {
    root.classList.toggle('text-large', on);
    if (sizeBtn) {
      sizeBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      sizeBtn.textContent = on ? sizeBtn.dataset.labelLarge : sizeBtn.dataset.labelNormal;
    }
    store('textLarge', on ? '1' : '0');
  }
  if (sizeBtn) {
    if (store('textLarge') === '1') setLarge(true);
    sizeBtn.addEventListener('click', function () { setLarge(!root.classList.contains('text-large')); });
  }

  // Puertas: filtran proyectos
  var es = document.documentElement.lang.indexOf('es') === 0;
  var cards = document.querySelectorAll('.project-card[data-paths]');
  var status = document.querySelector('[data-door-status]');
  var reset = document.querySelector('[data-door-reset]');
  function filter(door) {
    var shown = 0;
    cards.forEach(function (c) {
      var ok = !door || c.dataset.paths.split(' ').indexOf(door) > -1;
      c.hidden = !ok;
      if (ok) shown++;
    });
    if (reset) reset.hidden = !door;
    if (status) status.textContent = door ? (es ? 'Mostrando ' + shown + ' proyectos para aprender.' : 'Showing ' + shown + ' projects to learn from.') : '';
  }
  document.querySelectorAll('[data-door]').forEach(function (a) {
    a.addEventListener('click', function () { filter(a.dataset.door === 'learn' ? 'learn' : null); });
  });
  if (reset) reset.addEventListener('click', function () { filter(null); });

  // Aparecer al hacer scroll (solo si no se pidió reducir movimiento)
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && 'IntersectionObserver' in window) {
    root.classList.add('js');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.section-heading, .project-card, .door, .post-card, .career-item, .skill-card').forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // Reducir movimiento
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('lottie-player').forEach(function (p) { p.removeAttribute('autoplay'); p.removeAttribute('loop'); });
    var art = document.querySelector('.hero-art'); if (art) art.style.display = 'none';
  }
})();
