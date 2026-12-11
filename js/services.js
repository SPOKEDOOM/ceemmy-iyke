/* ==========================================================
   Service pop-up
   Click a service card to open its projects in a stack of cards.
   Swipe (finger or mouse) or use the arrow keys to move through them.
   ========================================================== */
window.App = window.App || {};

App.services = (function () {
  var U, sheet, card, stack, front, frontImg, mid, midImg, back, hint, caption;
  var current = null, index = 0, busy = false, closing = false, trigger = null, hintTimer = 0, drag = null;
  var tones = {};

  function list() { return App.WORKS.filter(function (w) { return w.service === current; }); }
  function toneFor(src) { return tones[src] || { bg: '#e9edf7', shadow: '0 18px 34px rgba(23,33,58,0.3)' }; }

  function render() {
    var s = App.SERVICES[current];
    var works = list();
    var has = works.length > 0;
    var i = Math.min(index, Math.max(0, works.length - 1));
    var w = works[i];

    document.getElementById('sheet-num').textContent = s.num;
    document.getElementById('sheet-title').textContent = s.title;
    document.getElementById('sheet-desc').textContent = s.desc;
    document.getElementById('sheet-items').textContent = s.items;
    document.getElementById('sheet-discuss').href = U.whatsapp('Hello ' + App.CONTACT.business + ', I would like to discuss a ' + s.title.toLowerCase() + ' project.');

    var seeAll = document.getElementById('sheet-see-all');
    seeAll.hidden = !has;
    seeAll.innerHTML = '';
    seeAll.append('See all ' + works.length + (works.length === 1 ? ' project' : ' projects') + ' ');
    seeAll.appendChild(U.el('span', null, '→'));

    stack.classList.toggle('is-empty', !has);
    stack.querySelector('.stack__empty').textContent = 'New ' + s.title.toLowerCase() + ' work is coming soon. Ask us about your project.';
    document.getElementById('sheet-count').textContent = has ? (i + 1) + ' / ' + works.length : '';
    sheet.querySelector('.stack-nav').hidden = works.length < 2;

    if (!has) { front.style.background = '#e9edf7'; return; }
    var t = toneFor(w.img);
    frontImg.src = w.img;
    frontImg.alt = w.title + ' for ' + w.client;
    frontImg.style.boxShadow = t.shadow;
    front.style.background = t.bg;
    caption.querySelector('strong').textContent = w.title;
    caption.querySelector('p').textContent = w.client + ' · Designed by ' + w.designer;

    var next = works[(i + 1) % works.length];
    midImg.src = next.img;
    midImg.style.boxShadow = 'none';
    mid.style.background = toneFor(next.img).bg;
  }

  function showHint(on) {
    clearTimeout(hintTimer);
    hint.classList.remove('is-showing', 'is-gone');
    if (on) {
      void hint.offsetWidth;
      hint.classList.add('is-showing');
      hintTimer = setTimeout(function () { hint.classList.add('is-gone'); }, 4000);
    } else {
      hint.classList.add('is-gone');
    }
  }

  /* Move to the next (d = 1) or previous (d = -1) project:
     the front card flies off and the card behind moves forward */
  function go(d) {
    var works = list();
    var n = works.length;
    if (n < 2 || busy) return;
    busy = true;
    showHint(false);
    var target = works[(index + d + n) % n];
    var t = tones[target.img];
    midImg.src = target.img;
    if (t) { midImg.style.transition = 'box-shadow .4s ease'; midImg.style.boxShadow = t.shadow; mid.style.background = t.bg; }

    var fast = U.reducedMotion();
    front.style.transition = fast ? 'none' : 'transform .34s var(--ease-in), opacity .3s ease';
    front.style.transform = 'translateX(' + (-d * 120) + '%) rotate(' + (-d * 10) + 'deg)';
    front.style.opacity = '0';

    var forward = fast ? 'none' : 'transform .4s var(--ease-out)';
    var sx = front.offsetWidth / Math.max(1, mid.offsetWidth), sy = front.offsetHeight / Math.max(1, mid.offsetHeight);
    mid.style.transition = forward;
    mid.style.transform = 'translateY(14px) scale(' + sx + ',' + sy + ')';
    var bx = mid.offsetWidth / Math.max(1, back.offsetWidth), by = mid.offsetHeight / Math.max(1, back.offsetHeight);
    back.style.transition = forward;
    back.style.transform = 'translateY(9px) scale(' + bx + ',' + by + ') rotate(-3deg)';

    setTimeout(function () {
      index = (index + d + n) % n;
      front.style.transition = 'none';
      frontImg.src = target.img;
      if (t) front.style.background = t.bg;
      var ready = frontImg.decode ? frontImg.decode().catch(function () {}) : Promise.resolve();
      ready.then(function () {
        requestAnimationFrame(function () {
          render();
          front.style.transform = 'none';
          front.style.opacity = '1';
          mid.style.transition = 'none';
          mid.style.transform = '';
          midImg.style.transition = 'none';
          midImg.style.opacity = '0';
          void midImg.offsetWidth;
          midImg.style.transition = 'opacity .35s ease';
          midImg.style.opacity = '1';
          back.style.transition = 'none';
          back.style.opacity = '0';
          back.style.transform = 'rotate(4deg) scale(.94)';
          void back.offsetWidth;
          back.style.transition = 'opacity .35s ease, transform .35s var(--ease-out)';
          back.style.opacity = '1';
          back.style.transform = '';
          busy = false;
        });
      });
    }, fast ? 20 : 400);
  }

  function open(id, from) {
    if (!App.SERVICES[id] || current) return;
    current = id; index = 0; trigger = from || document.activeElement;
    render();
    sheet.hidden = false;
    sheet.classList.remove('is-closing');
    sheet.classList.add('is-opening');
    setTimeout(function () { sheet.classList.remove('is-opening'); }, 520);
    U.lockScroll(true);
    showHint(true);
    sheet.querySelector('.btn-close').focus({ preventScroll: true });
  }

  function hide() {
    sheet.hidden = true;
    sheet.classList.remove('is-closing');
    U.lockScroll(false);
    current = null; closing = false;
  }

  /* Close: the pop-up fades out quickly */
  function close() {
    if (!current || closing) return;
    closing = true;
    showHint(false);
    sheet.classList.add('is-closing');
    setTimeout(function () {
      hide();
      if (trigger && trigger.focus) trigger.focus({ preventScroll: true });
    }, 250);
  }

  function initDrag() {
    stack.addEventListener('pointerdown', function (e) {
      if (busy || (e.button || 0) > 0 || list().length < 2) return;
      drag = { x: e.clientX, y: e.clientY, dx: 0, on: false, id: e.pointerId };
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; }   // vertical: let the sheet scroll
        drag.on = true;
        showHint(false);
        front.style.transition = 'none';
        try { stack.setPointerCapture(drag.id); } catch (err) {}
      }
      drag.dx = dx;
      front.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx * 0.035) + 'deg)';
      var p = Math.min(1, Math.abs(dx) / 220);
      mid.style.transition = 'none';
      mid.style.transform = 'rotate(' + (-3 + 3 * p) + 'deg) scale(' + (1 + 0.03 * p) + ')';
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    function end() {
      var g = drag; drag = null;
      if (!g || !g.on) return;
      var w = front.offsetWidth || 300;
      if (Math.abs(g.dx) > Math.min(70, w * 0.18)) {
        go(g.dx < 0 ? 1 : -1);
      } else {
        front.style.transition = 'transform .3s var(--ease-out)';
        front.style.transform = 'none';
        mid.style.transition = 'transform .3s var(--ease-out)';
        mid.style.transform = '';
      }
    }
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  }

  function initKeys() {
    document.addEventListener('keydown', function (e) {
      if (!current) {
        var tile = e.target.closest && e.target.closest('.service[data-service]');
        if (tile && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(tile.dataset.service, tile); }
        return;
      }
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {
        // keep keyboard focus inside the pop-up
        var f = sheet.querySelectorAll('button:not([hidden]), a[href]');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  function init() {
    U = App.utils;
    sheet = document.getElementById('service-sheet');
    if (!sheet) return;
    card = sheet.querySelector('.sheet__card');
    stack = document.getElementById('sheet-stack');
    front = stack.querySelector('.stack__front');
    frontImg = front.querySelector('img');
    mid = stack.querySelector('.stack__mid');
    midImg = mid.querySelector('img');
    back = stack.querySelector('.stack__back');
    hint = stack.querySelector('.stack__hint');
    caption = front.querySelector('.stack__caption');

    document.querySelectorAll('.service[data-service]').forEach(function (tile) {
      tile.addEventListener('click', function () { open(tile.dataset.service, tile); });
    });
    sheet.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) close();
      var step = e.target.closest('[data-step]');
      if (step) go(Number(step.dataset.step));
    });
    document.getElementById('sheet-see-all').addEventListener('click', function () {
      var id = current;
      hide();
      App.work.open(id);
    });
    initDrag();
    initKeys();

    // work out each picture's background colour in advance
    App.WORKS.forEach(function (w) {
      U.tone(w.img).then(function (t) {
        if (!t) return;
        tones[w.img] = t;
        if (current) render();
      });
    });
  }

  return { init: init, open: open, close: close };
})();
