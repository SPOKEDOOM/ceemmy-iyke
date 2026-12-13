/* ==========================================================
   "All work" panel with service filters
   Opens from "See all work" and from a service pop-up.
   ========================================================== */
window.App = window.App || {};

App.work = (function () {
  var U, panel, grid, filtersBox, filter = 'all', trigger = null, isOpen = false;

  function count(id) {
    return id === 'all' ? App.WORKS.length : App.WORKS.filter(function (w) { return w.service === id; }).length;
  }

  function render() {
    var f = App.FILTERS.filter(function (x) { return x.id === filter; })[0] || App.FILTERS[0];
    var works = App.WORKS.filter(function (w) { return filter === 'all' || w.service === filter; });

    document.getElementById('panel-eyebrow').textContent = f.eyebrow + ' · ' + works.length + (works.length === 1 ? ' project' : ' projects');
    var title = document.getElementById('panel-title');
    title.textContent = f.titleA + ' ';
    title.textContent = (f.titleA + ' ' + f.titleB).trim();

    filtersBox.innerHTML = '';
    App.FILTERS.forEach(function (x) {
      var b = U.el('button', 'chip', x.label + ' (' + count(x.id) + ')');
      b.type = 'button';
      b.dataset.filter = x.id;
      b.setAttribute('aria-pressed', String(x.id === filter));
      filtersBox.appendChild(b);
    });

    grid.innerHTML = '';
    works.forEach(function (w) {
      var card = U.el('article', 'work-card');
      var frame = U.el('div', 'work-card__frame');
      var img = U.el('img');
      img.src = w.img;
      img.alt = w.title + ' for ' + w.client;
      img.loading = 'lazy';
      frame.appendChild(img);
      frame.appendChild(U.el('span', 'work-card__tag', w.tag));
      card.appendChild(frame);
      card.appendChild(U.el('p', 'work-card__title', w.title));
      card.appendChild(U.el('p', 'work-card__client', w.client));
      card.appendChild(U.el('p', 'work-card__by', 'Designed by ' + w.designer));
      grid.appendChild(card);
      U.tone(w.img).then(function (t) {
        if (!t) return;
        frame.style.background = t.bg;
        img.style.boxShadow = t.shadow;
      });
    });

    document.getElementById('panel-empty').hidden = works.length > 0;
    document.getElementById('panel-count').textContent = works.length ? 'Showing ' + works.length + ' of ' + works.length : '';
  }

  function open(id, from) {
    filter = id || 'all';
    trigger = from || document.activeElement;
    render();
    if (!isOpen) { U.lockScroll(true); isOpen = true; }
    panel.hidden = false;
    panel.querySelector('.panel__card').scrollTop = 0;
    panel.querySelector('.btn-close').focus({ preventScroll: true });
  }

  function close() {
    if (!isOpen) return;
    panel.hidden = true;
    isOpen = false;
    U.lockScroll(false);
    if (trigger && trigger.focus) trigger.focus({ preventScroll: true });
  }

  function init() {
    U = App.utils;
    panel = document.getElementById('work-panel');
    if (!panel) return;
    grid = document.getElementById('panel-grid');
    filtersBox = document.getElementById('panel-filters');

    document.querySelectorAll('.js-open-work').forEach(function (btn) {
      btn.addEventListener('click', function () { open(btn.dataset.filter || 'all', btn); });
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) { close(); return; }
      var chip = e.target.closest('[data-filter]');
      if (chip) { filter = chip.dataset.filter; render(); chip = filtersBox.querySelector('[data-filter="' + filter + '"]'); if (chip) chip.focus(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen) close(); });
  }

  return { init: init, open: open, close: close };
})();
