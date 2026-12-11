/* ==========================================================
   Calm scrolling
   - Mouse wheel: the page glides to where you scrolled
   - Phones: the page follows your finger at about half speed, then coasts
   - Links to a section (#quote, #faq…): start quick, ease to a stop
   Turned off for people who ask their device for less motion.
   ========================================================== */
window.App = window.App || {};

App.scroll = (function () {
  var WHEEL_SPEED = 0.5;    // 1 = normal speed
  var TOUCH_SPEED = 0.5;    // 1 = normal speed
  var anchorRaf = 0;

  function maxY() { return document.documentElement.scrollHeight - window.innerHeight; }
  function clamp(y) { return Math.max(0, Math.min(maxY(), y)); }

  function stopAnchor() { if (anchorRaf) { cancelAnimationFrame(anchorRaf); anchorRaf = 0; } }

  /* Space to leave above a section when scrolling to it */
  function offset() { return App.utils.isLarge() ? 24 : 72; }

  function to(target) {
    var from = window.scrollY;
    var dest = target === 'top' ? 0 : clamp(from + target.getBoundingClientRect().top - offset());
    if (App.utils.reducedMotion()) { window.scrollTo(0, dest); return; }
    stopAnchor();
    var dur = Math.min(3500, 1200 + Math.abs(dest - from) * 0.6);
    var t0 = performance.now();
    function ease(t) { return 1 - Math.pow(1 - t, 4); }
    function step(now) {
      var t = Math.min(1, (now - t0) / dur);
      window.scrollTo(0, from + (dest - from) * ease(t));
      anchorRaf = t < 1 ? requestAnimationFrame(step) : 0;
    }
    anchorRaf = requestAnimationFrame(step);
  }

  function initAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href').slice(1);
      if (!id) return;
      var target = id === 'top' ? 'top' : document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      to(target);
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    });
    window.addEventListener('wheel', stopAnchor, { passive: true });
    window.addEventListener('touchstart', stopAnchor, { passive: true });
  }

  function initWheel() {
    var target = window.scrollY, glide = 0;
    function step() {
      target = clamp(target);
      var d = target - window.scrollY;
      if (Math.abs(d) < 0.5) { glide = 0; return; }
      window.scrollTo(0, window.scrollY + d * 0.07);
      glide = requestAnimationFrame(step);
    }
    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || App.state.dialogOpen) return;            // pinch-zoom and pop-ups scroll normally
      if (e.target.closest && e.target.closest('textarea')) return;
      e.preventDefault();
      if (!glide) target = window.scrollY;
      var dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      target = clamp(target + Math.max(-120, Math.min(120, dy)) * WHEEL_SPEED);
      if (!glide) glide = requestAnimationFrame(step);
    }, { passive: false });
  }

  function initTouch() {
    var x0, y0, lastY, lastT, mode, v = 0, coast = 0;
    function glide() {
      v *= 0.95;
      if (Math.abs(v) < 0.15) { coast = 0; return; }
      window.scrollTo(0, clamp(window.scrollY + v));
      coast = requestAnimationFrame(glide);
    }
    window.addEventListener('touchstart', function (e) {
      if (coast) { cancelAnimationFrame(coast); coast = 0; }
      var t = e.touches[0];
      x0 = t.clientX; y0 = t.clientY; lastY = t.clientY; lastT = performance.now(); mode = 0; v = 0;
      // let pop-ups, the section tabs, form fields and the card stack handle their own touches
      if (App.state.dialogOpen || (e.target.closest && e.target.closest('.tabs, input, textarea, .stack'))) mode = -1;
    }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      if (mode === -1 || e.touches.length > 1) return;
      var t = e.touches[0];
      if (!mode) {
        var dx = Math.abs(t.clientX - x0), dy = Math.abs(t.clientY - y0);
        if (dx < 4 && dy < 4) return;
        mode = dy >= dx ? 1 : 2;
      }
      if (mode !== 1) return;
      e.preventDefault();
      var now = performance.now();
      var d = (lastY - t.clientY) * TOUCH_SPEED;
      window.scrollTo(0, clamp(window.scrollY + d));
      v = v * 0.6 + (d / Math.max(1, now - lastT) * 16) * 0.4;
      lastY = t.clientY; lastT = now;
    }, { passive: false });
    window.addEventListener('touchend', function () {
      if (mode === 1 && Math.abs(v) > 0.5) { v *= 0.8; coast = requestAnimationFrame(glide); }
      mode = 0;
    }, { passive: true });
  }

  function init() {
    initAnchors();
    if (App.utils.reducedMotion()) return;
    initWheel();
    if ('ontouchstart' in window) initTouch();
  }

  return { init: init, to: to };
})();
