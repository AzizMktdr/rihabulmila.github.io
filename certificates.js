(function () {
  var box = document.getElementById('certificateViewport');
  var track = document.getElementById('certificateTrack');
  var dialog = document.getElementById('certificateDialog');
  if (!box || !track || !dialog) return;

  var cards = Array.from(track.children);
  if (!cards.length) return;

  var motion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduceMotion = Boolean(motion && motion.matches);

  // Gandakan kartu agar loop berjalan mulus tanpa putus
  var firstClone = null;
  cards.forEach(function (card, index) {
    var clone = card.cloneNode(true);
    clone.dataset.clone = 'true';
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('tabindex', '-1');
    if (index === 0) firstClone = clone;
    track.appendChild(clone);
  });

  var speed = 34;
  var x = 0, v = -speed, half = 0, frame = 0;
  var hover = false, down = false, dragging = false, onScreen = true;
  var pointerId = null, pointerType = '';
  var startX = 0, startPos = 0, lastX = 0, lastT = 0, vel = 0;
  var last = performance.now();
  var opener = null;

  function measure() {
    if (firstClone) {
      half = firstClone.offsetLeft - track.children[0].offsetLeft;
    } else {
      half = track.scrollWidth / 2;
    }
  }

  function wrap() {
    if (half) {
      x = x % half;
      if (x > 0) x -= half;
    }
  }

  function render() {
    track.style.transform = 'translate3d(' + x + 'px,0,0)';
  }

  if (!reduceMotion) {
    box.classList.add('is-enhanced');
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
      }).observe(box);
    }

    box.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse') hover = true;
    });
    box.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') hover = false;
    });
    box.addEventListener('dragstart', function (e) { e.preventDefault(); });

    box.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true;
      dragging = false;
      pointerId = e.pointerId;
      pointerType = e.pointerType;
      startX = lastX = e.clientX;
      startPos = x;
      lastT = performance.now();
      vel = 0;
    });

    box.addEventListener('pointermove', function (e) {
      if (!down || e.pointerId !== pointerId) return;
      var dx = e.clientX - startX;
      if (!dragging && Math.abs(dx) > 5) {
        dragging = true;
        box.classList.add('is-dragging');
        try { box.setPointerCapture(e.pointerId); } catch (err) {}
      }
      if (dragging) {
        var now = performance.now();
        var dt = Math.max(1, now - lastT);
        vel = vel * 0.6 + ((e.clientX - lastX) / dt * 1000) * 0.4;
        lastX = e.clientX;
        lastT = now;
        x = startPos + dx;
        wrap();
        render();
      }
    });

    function release(e) {
      if (!down || (e && e.pointerId !== pointerId)) return;
      down = false;
      if (dragging) {
        v = Math.max(-2500, Math.min(2500, vel));
      }
      if (pointerId !== null && box.hasPointerCapture && box.hasPointerCapture(pointerId)) {
        try { box.releasePointerCapture(pointerId); } catch (err) {}
      }
      if (pointerType === 'mouse' && e && typeof e.clientX === 'number') {
        var rect = box.getBoundingClientRect();
        hover =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
      }
      pointerId = null;
      box.classList.remove('is-dragging');
      // Setelah digeser, klik yang mengikutinya diabaikan supaya kartu tidak ikut terbuka
      if (dragging) setTimeout(function () { dragging = false; }, 0);
    }

    box.addEventListener('pointerup', release);
    box.addEventListener('pointercancel', release);
    box.addEventListener('click', function (e) {
      if (dragging) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    // Dukungan scroll horizontal trackpad / Shift+wheel
    box.addEventListener('wheel', function (e) {
      var horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      var shiftVertical = e.shiftKey && e.deltaY !== 0;
      if (!horizontal && !shiftVertical) return;
      e.preventDefault();
      var delta = horizontal ? e.deltaX : e.deltaY;
      x -= delta;
      v = 0;
      wrap();
      render();
    }, { passive: false });

    // Dukungan tombol panah kiri/kanan pada keyboard
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        var step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 324;
        v = (e.key === 'ArrowRight' ? -1 : 1) * step * 2.5;
      }
    });

    (function loop(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (onScreen && !document.hidden) {
        if (++frame % 60 === 0) measure();
        if (!down) {
          var target = (hover || dialog.open) ? 0 : -speed;
          v += (target - v) * Math.min(1, dt * 3);
          x += v * dt;
          wrap();
          render();
        }
      }
      requestAnimationFrame(loop);
    })(last);
  }

  // Modal detail sertifikat
  var detailImage = document.getElementById('certDetailImage');
  var imageError = document.getElementById('certImageError');
  detailImage.addEventListener('error', function () {
    detailImage.hidden = true;
    imageError.hidden = false;
  });

  box.addEventListener('click', function (event) {
    if (dragging) {
      event.preventDefault();
      return;
    }
    var card = event.target.closest('.certificate-card');
    if (!card || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (typeof dialog.showModal !== 'function') return;

    event.preventDefault();
    opener = card.dataset.clone
      ? cards.find(function (item) { return item.href === card.href; })
      : card;

    document.getElementById('certDetailTitle').textContent = card.dataset.title;
    document.getElementById('certDetailDate').textContent = card.dataset.date;
    document.getElementById('certDetailIssuer').textContent = card.dataset.issuer;
    document.getElementById('certDetailDescription').textContent = card.dataset.description;
    document.getElementById('certOriginal').href = card.href;

    detailImage.hidden = false;
    imageError.hidden = true;
    detailImage.alt = 'Sertifikat ' + card.dataset.title + ' atas nama Rihabul Mila';
    detailImage.src = card.dataset.preview;

    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('certificate-open');
    document.getElementById('certClose').focus();
  });

  document.getElementById('certClose').addEventListener('click', function () {
    dialog.close();
  });

  dialog.addEventListener('click', function (event) {
    var boxRect = dialog.getBoundingClientRect();
    if (
      event.target === dialog &&
      (event.clientX < boxRect.left || event.clientX > boxRect.right || event.clientY < boxRect.top || event.clientY > boxRect.bottom)
    ) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', function () {
    document.body.classList.remove('certificate-open');
    hover = box.matches(':hover');
    if (opener) opener.focus({ preventScroll: true });
  });
})();
