(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var role = document.getElementById('heroRole');
  if (!role) return;
  var paused = false;
  var active = true;
  var items = [];
  function prepare(el, loop) {
    var text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    var frame = document.createElement('span'); frame.className = 'type-frame'; frame.setAttribute('aria-hidden', 'true');
    var ghost = document.createElement('span'); ghost.className = 'type-ghost'; ghost.textContent = text;
    var live = document.createElement('span'); live.className = 'type-live'; live.textContent = text;
    frame.append(ghost, live); el.replaceChildren(frame);
    var state = { el: el, text: text, live: live, loop: loop, index: 0, deleting: false, timer: null, started: false };
    items.push(state); return state;
  }
  function tick(item) {
    if (reduce.matches || paused) return;
    if (document.hidden || (item.loop && !active)) { item.timer = setTimeout(function () { tick(item); }, 250); return; }
    item.live.classList.add('is-typing');
    item.index += item.deleting ? -1 : 1;
    item.live.textContent = item.text.slice(0, item.index);
    var delay = item.deleting ? 55 : 95;
    if (item.index === item.text.length) {
      if (!item.loop) { item.live.classList.remove('is-typing'); return; }
      item.deleting = true; delay = 1900;
    } else if (item.index === 0) { item.deleting = false; delay = 450; }
    item.timer = setTimeout(function () { tick(item); }, delay);
  }
  function start(item) { if (item.started) return; item.started = true; if (paused || reduce.matches) { item.live.textContent = item.text; return; } item.index = 0; item.live.textContent = ''; tick(item); }
  var hero = prepare(role, true);
  var headings = Array.from(document.querySelectorAll('.section__title')).map(function (el) { return prepare(el, false); });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { if (entry.isIntersecting && !reduce.matches) { var item = headings.find(function (s) { return s.el === entry.target; }); start(item); observer.unobserve(entry.target); } });
  }, { threshold: .5 });
  headings.forEach(function (item) { observer.observe(item.el); });
  new IntersectionObserver(function (entries) { active = entries[0].isIntersecting; }).observe(role);
  function sync() {
    items.forEach(function (item) { clearTimeout(item.timer); });
    if (reduce.matches || paused) {
      items.forEach(function (item) { item.live.textContent = item.text; item.live.classList.remove('is-typing'); });
    } else {
      hero.started = false; hero.deleting = false; start(hero);
      headings.forEach(function (item) { if (item.started) { item.live.textContent = item.text; item.live.classList.remove('is-typing'); } });
    }
  }
  reduce.addEventListener('change', sync);
  sync();
})();
