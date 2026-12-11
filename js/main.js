/* ==========================================================
   Starts everything once the page has loaded
   ========================================================== */
(function () {
  function start() {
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
