/* ==========================================================
   Small helpers shared by the other scripts
   ========================================================== */
window.App = window.App || {};

App.utils = (function () {
  var toneCache = {};

  /* Find a soft background colour and a matching shadow for a picture */
  function tone(src) {
    if (toneCache[src]) return toneCache[src];
    toneCache[src] = new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        try {
          var c = document.createElement('canvas');
          c.width = 24; c.height = 30;
          var ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, 24, 30);
          var d = ctx.getImageData(0, 0, 24, 30).data;
          var r = 0, g = 0, b = 0, n = 0;
          for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
          r /= n; g /= n; b /= n;
          var light = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          var bg = light > 0.72
            ? [r * 0.86, g * 0.86, b * 0.86]
            : [r + (255 - r) * 0.72, g + (255 - g) * 0.72, b + (255 - b) * 0.72];
          resolve({
            bg: 'rgb(' + bg.map(Math.round).join(',') + ')',
            shadow: '0 18px 34px rgba(' + [r * 0.35, g * 0.35, b * 0.35].map(Math.round).join(',') + ',0.45), 0 3px 8px rgba(0,0,0,0.18)'
          });
        } catch (e) { resolve(null); }
      };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
    return toneCache[src];
  }

  /* Stop the page behind a pop-up from scrolling */
  var lockCount = 0;
  function lockScroll(on) {
    lockCount = Math.max(0, lockCount + (on ? 1 : -1));
    var v = lockCount > 0 ? 'hidden' : '';
    document.documentElement.style.overflow = v;
    document.body.style.overflow = v;
    App.state.dialogOpen = lockCount > 0;
  }

  function whatsapp(text) {
    return App.CONTACT.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  function reducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function isLarge() {
    return window.matchMedia('(min-width: 1200px)').matches;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  return { tone: tone, lockScroll: lockScroll, whatsapp: whatsapp, reducedMotion: reducedMotion, isLarge: isLarge, el: el };
})();

App.state = { dialogOpen: false };
