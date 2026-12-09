(function () {
  var root = document.documentElement;
  var island = document.getElementById('island');
  var theme = document.getElementById('themeToggle');
  var menu = document.getElementById('menuToggle');
  var nav = document.getElementById('nav');
  function syncTheme() {
    var dark = root.dataset.theme === 'dark';
    theme.setAttribute('aria-pressed', String(dark));
    theme.setAttribute('aria-label', dark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
  }
  syncTheme();
  theme.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('bidan-theme', root.dataset.theme); } catch (e) {}
    syncTheme();
  });
  function closeMenu() {
    island.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Buka menu');
  }
  menu.addEventListener('click', function () {
    var open = island.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  });
  nav.addEventListener('click', function (event) { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && island.classList.contains('is-open')) { closeMenu(); menu.focus(); }
  });
  document.addEventListener('click', function (event) { if (!island.contains(event.target)) closeMenu(); });
  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
  function scrollHeader() { island.classList.toggle('is-compact', window.scrollY > 40); }
  window.addEventListener('scroll', scrollHeader, { passive: true });
  scrollHeader();
  document.getElementById('year').textContent = new Date().getFullYear();

  // Preview foto otomatis pada kartu pengalaman & kegiatan di beranda dari kegiatan.js
  var fotoMap = window.fotoKegiatan || {};
  document.querySelectorAll('.activity-link[data-activity]').forEach(function (card) {
    var key = card.dataset.activity;
    var photos = fotoMap[key];
    var preview = card.querySelector('.preview');
    if (!preview || !Array.isArray(photos) || !photos.length) return;
    var first = photos[0];
    if (!first || typeof first.src !== 'string' || !first.src.startsWith('images/') || first.src.includes('..') || first.src.includes('\\')) return;
    var img = document.createElement('img');
    img.src = first.src;
    img.alt = first.alt || (card.querySelector('h3') ? card.querySelector('h3').textContent : 'Preview kegiatan');
    img.loading = 'lazy';
    img.addEventListener('error', function () { img.remove(); });
    preview.appendChild(img);
  });
})();
