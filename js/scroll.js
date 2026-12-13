/* ==========================================================
   Smooth scrolling, at normal speed
   - Mouse wheel (desktop): each notch glides smoothly instead of
     jumping, but covers the same distance as normal scrolling.
     Trackpads and phones keep the device's own smooth scrolling.
   - Links to a section (#quote, #faq…): glide there smoothly
     (CSS scroll-behavior: smooth, with room left above each section).
   Turned off for people who ask their device for less motion.
   ========================================================== */
window.App = window.App || {};

App.scroll = (function () {
  // 'instant' so the page's CSS smooth scrolling doesn't slow each small step down
  function jump(y) { window.scrollTo({ top: y, behavior: 'instant' }); }
  function maxY() { return document.documentElement.scrollHeight - window.innerHeight; }
  function clamp(y) { return Math.max(0, Math.min(maxY(), y)); }

  function initWheel() {
    var target = window.scrollY, raf = 0;

    function step() {
      var d = target - window.scrollY;
      if (Math.abs(d) < 0.5) { jump(target); raf = 0; return; }
      jump(window.scrollY + d * 0.18);
      raf = requestAnimationFrame(step);
    }

    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || App.state.dialogOpen) return;               // pinch-zoom and pop-ups scroll normally
      if (e.target.closest && e.target.closest('textarea')) return;
      var dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
      // Trackpads send many small, fractional steps and already scroll smoothly: leave them alone
      if (e.deltaMode === 0 && (Math.abs(dy) < 50 || dy % 1 !== 0)) { target = window.scrollY; return; }
      e.preventDefault();
      if (!raf) target = window.scrollY;
      target = clamp(target + dy);                                  // full, normal distance per notch
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: false });

    // Any other way of scrolling (keys, scrollbar, links) takes over straight away
    ['keydown', 'mousedown', 'touchstart'].forEach(function (type) {
      window.addEventListener(type, function () { if (raf) { cancelAnimationFrame(raf); raf = 0; } }, { passive: true });
    });
  }

  function init() {
    if (App.utils.reducedMotion()) return;
    initWheel();
  }

  return { init: init };
})();
