(function () {
  var gallery = document.getElementById('activityGallery');
  var empty = document.getElementById('galleryEmpty');
  if (!gallery || !empty) return;
  var photos = (window.fotoKegiatan || {})[document.body.dataset.activity];
  if (!Array.isArray(photos)) return;
  photos.forEach(function (photo) {
    if (!photo || typeof photo.src !== 'string' || !photo.src.trim()) return;
    var figure = document.createElement('figure');
    var link = document.createElement('a');
    var img = document.createElement('img');
    var caption = document.createElement('figcaption');
    // Batasi sumber ke folder foto lokal agar konfigurasi tidak menjadi tautan eksternal.
    if (!photo.src.startsWith('images/') || photo.src.includes('..') || photo.src.includes('\\')) return;
    var path = '../' + photo.src;
    link.href = path;
    link.setAttribute('aria-label', 'Buka foto: ' + (photo.alt || 'dokumentasi kegiatan'));
    img.alt = photo.alt || 'Dokumentasi kegiatan';
    img.width = 1200;
    img.height = 900;
    img.loading = 'lazy';
    img.addEventListener('error', function () {
      var message = document.createElement('p');
      message.className = 'photo-error';
      message.textContent = 'Foto belum dapat ditampilkan.';
      link.replaceWith(message);
    });
    img.src = path;
    link.appendChild(img);
    figure.appendChild(link);
    if (photo.caption) { caption.textContent = photo.caption; figure.appendChild(caption); }
    gallery.appendChild(figure);
  });
  empty.hidden = gallery.children.length > 0;
})();
