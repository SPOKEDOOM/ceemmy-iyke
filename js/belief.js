/* ==========================================================
   "What we believe": the text stays pinned while you scroll,
   and the words darken one by one with your scroll position
   ========================================================== */
window.App = window.App || {};

App.belief = (function () {
  function init() {
    var section = document.getElementById('believe');
    var pin = section && section.querySelector('.believe__pin');
    var text = document.getElementById('belief-text');
    if (!section || !pin || !text) return;

    // wrap each word in a span so it can change colour on its own
    var words = text.textContent.trim().split(/\s+/);
    text.textContent = '';
    var spans = words.map(function (w) {
      var s = document.createElement('span');
      s.className = 'word';
      s.textContent = w + ' ';
      text.appendChild(s);
      return s;
    });

    var shown = -1;
    function update() {
      var top = parseFloat(getComputedStyle(pin).top) || 0;
      var lead = window.innerHeight * 0.15;
      var travel = Math.max(1, section.offsetHeight - pin.offsetHeight - top);
      var p = (top + lead - section.getBoundingClientRect().top) / (travel + lead);
      var n = Math.round(Math.min(1, Math.max(0, p)) * spans.length);
      if (n === shown) return;
      shown = n;
      spans.forEach(function (s, i) { s.classList.toggle('is-on', i < n); });
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }
  return { init: init };
})();
