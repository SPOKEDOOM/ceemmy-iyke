/* ==========================================================
   Navigation: phone menu, "Copy number", and highlighting the
   section you are in (side menu on large screens, tabs below 1200px)
   ========================================================== */
window.App = window.App || {};

App.navigation = (function () {
  var SECTION_IDS = ['believe', 'work', 'services', 'about', 'quote', 'faq', 'visit', 'location'];

  function initMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var menu = document.getElementById('site-menu');
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    toggle.addEventListener('click', function () { setOpen(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setOpen(false); toggle.focus(); } });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !e.target.closest('.site-header')) setOpen(false);
    });
  }

  function initCopy() {
    document.querySelectorAll('.js-copy-number').forEach(function (btn) {
      var label = btn.textContent;
      btn.addEventListener('click', function () {
        var done = function () {
          btn.textContent = 'Number copied';
          setTimeout(function () { btn.textContent = label; }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(App.CONTACT.phone).then(done, function () { window.location.href = 'tel:' + App.CONTACT.phone; });
        } else {
          window.location.href = 'tel:' + App.CONTACT.phone;
        }
      });
    });
  }

  function initSpy() {
    var links = document.querySelectorAll('.side-nav a, .tabs a');
    var tabs = document.querySelector('.tabs');
    var current = null;

    function update() {
      var line = window.innerHeight * 0.32;
      var cur = SECTION_IDS[0];
      SECTION_IDS.forEach(function (id) {
        var s = document.getElementById(id);
        if (s && s.getBoundingClientRect().top <= line) cur = id;
      });
      if (cur === current) return;
      current = cur;
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + cur;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      // keep the active tab in view on phones
      var tab = tabs && tabs.querySelector('a[href="#' + cur + '"]');
      if (tab && getComputedStyle(tabs).display !== 'none') {
        tabs.scrollTo({ left: tab.offsetLeft - 20, behavior: App.utils.reducedMotion() ? 'auto' : 'smooth' });
      }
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

  function init() { initMenu(); initCopy(); initSpy(); }
  return { init: init };
})();
