/* ==========================================================
   Quote requests
   The form writes the request out as a WhatsApp message.
   Nothing is sent until the customer presses send in WhatsApp.
   ========================================================== */
window.App = window.App || {};

App.quote = (function () {
  var U, form, send;

  function value(name) {
    var el = form.querySelector('[name="' + name + '"]');
    return el ? el.value.trim() : '';
  }

  function picked(group) {
    var b = form.querySelector('.chip[data-group="' + group + '"][aria-pressed="true"]');
    return b ? b.textContent.trim() : '';
  }

  function message() {
    var date = value('date');
    if (date) {
      var d = new Date(date + 'T12:00:00');
      if (!isNaN(d)) date = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    }
    var rows = [
      ['Service', picked('service')],
      ['Job', value('job')],
      ['Quantity', value('qty')],
      ['Size', value('size')],
      ['Needed by', date],
      ['Design', picked('design')],
      ['Details', value('details')]
    ].filter(function (r) { return r[1]; });
    var name = value('name');
    return 'Hello ' + App.CONTACT.business + ', I would like a quote.\n\n' +
      rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') +
      (name ? '\n\nName: ' + name : '');
  }

  function refresh() { send.href = U.whatsapp(message()); }

  function initForm() {
    form = document.getElementById('quote-form');
    send = document.getElementById('quote-send');
    if (!form || !send) return;

    // service and design buttons: pick one, tap again to clear
    form.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      var wasOn = chip.getAttribute('aria-pressed') === 'true';
      form.querySelectorAll('.chip[data-group="' + chip.dataset.group + '"]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      if (!wasOn) chip.setAttribute('aria-pressed', 'true');
      refresh();
    });

    form.addEventListener('input', function (e) {
      if (e.target.name === 'job' && e.target.value.trim()) form.classList.remove('is-invalid');
      refresh();
    });

    // only "What do you need?" is required
    send.addEventListener('click', function (e) {
      var job = form.querySelector('[name="job"]');
      if (!job.value.trim()) {
        e.preventDefault();
        form.classList.add('is-invalid');
        job.focus();
        return;
      }
      form.classList.remove('is-invalid');
      refresh();
    });

    // pressing Enter in a box sends the request too
    form.addEventListener('submit', function (e) { e.preventDefault(); send.click(); });
  }

  /* The small box in the hero */
  function initQuick() {
    var input = document.getElementById('need');
    var link = document.getElementById('quick-send');
    if (!input || !link) return;
    function update() {
      var v = input.value.trim();
      link.href = U.whatsapp(v ? 'Hello ' + App.CONTACT.business + ', I need: ' + v : '');
    }
    input.addEventListener('input', update);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { update(); link.click(); } });
  }

  function init() { U = App.utils; initForm(); initQuick(); }
  return { init: init, message: function () { return message(); } };
})();
