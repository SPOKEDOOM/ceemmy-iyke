/* ==========================================================
   Custom cursor: a white dot that follows the mouse and never
   changes size. Over text it flips the colours under it.
   Only on computers with a mouse; touch screens keep normal behaviour.
   ========================================================== */
window.App = window.App || {};

App.cursor = (function () {
  var TEXT = 'h1, h2, h3, p, li, dd, dt, summary, figcaption, label, a, button';

  function isText(el) {
    if (!el || !el.closest) return false;
    if (el.closest(TEXT)) return true;
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && n.data.trim()) return true;
    }
    return false;
  }

  function init() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var dot = document.createElement('div');
    dot.className = 'cursor is-hidden';
    dot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(dot);
    document.documentElement.classList.add('has-cursor');

    var x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    var smooth = !App.utils.reducedMotion();

    function draw() {
      cx += (x - cx) * 0.3;
      cy += (y - cy) * 0.3;
      dot.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%)';
      raf = (Math.abs(x - cx) > 0.1 || Math.abs(y - cy) > 0.1) ? requestAnimationFrame(draw) : 0;
    }

    document.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      if (!smooth) { cx = x; cy = y; }
      var t = e.target;
      // hide the dot inside form fields, where the normal text cursor shows
      dot.classList.toggle('is-hidden', !!(t.closest && t.closest('input, textarea')));
      dot.classList.toggle('is-text', isText(t));
      if (!raf) raf = requestAnimationFrame(draw);
    }, { passive: true });

    document.documentElement.addEventListener('mouseleave', function () { dot.classList.add('is-hidden'); });
    document.documentElement.addEventListener('mouseenter', function () { dot.classList.remove('is-hidden'); });
  }

  return { init: init };
})();
