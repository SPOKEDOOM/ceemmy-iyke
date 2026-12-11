/* ==========================================================
   Starts everything once the page has loaded
   ========================================================== */
(function () {
  function start() {
    // remember whether the visitor is using a mouse/touch or the keyboard,
    // so focus rings only show for keyboard users
    var root = document.documentElement;
    document.addEventListener('pointerdown', function () { root.classList.add('using-mouse'); }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Tab') root.classList.remove('using-mouse'); }, true);

    App.scroll.init();
    App.navigation.init();
    App.belief.init();
    App.reveal.init();
    App.services.init();
    App.work.init();
    App.quote.init();
    App.cursor.init();

    var year = document.querySelector('.js-year');
    if (year) year.textContent = new Date().getFullYear();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
