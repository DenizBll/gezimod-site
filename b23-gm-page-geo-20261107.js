
(function () {
  var id = (location.pathname.split('/')[1] || '').split('-')[1];
  var arrivals = {
    '16598': [/23[.]01[.]2027 *- *30[.]01[.]2027/g, '23.01.2027 - 31.01.2027'],
    '16680': [/17[.]05[.]2027 *- *20[.]05[.]2027/g, '17.05.2027 - 21.05.2027']
  };
  var arrival = arrivals[id];
  if (!arrival) return;
  function updateDates() {
    document.querySelectorAll('.tour-date, .gm-request-summary').forEach(function (label) {
      Array.from(label.childNodes).forEach(function (node) {
        if (node.nodeType !== 3) return;
        var updated = node.nodeValue.replace(arrival[0], arrival[1]);
        if (node.nodeValue !== updated) node.nodeValue = updated;
      });
    });
  }
  var fields = ['talep_bilgileri', 'tur_adi', 'mesajmetni', 'mesaj'];
  function updatePayload(form) {
    if (!form) return;
    if (!(form instanceof HTMLFormElement)) return;
    if (!form.querySelector('[name="talep_bilgileri"]')) return;
    fields.forEach(function (name) {
      var field = form.elements.namedItem(name);
      if (field instanceof HTMLElement) field.value = field.value.replace(arrival[0], arrival[1]);
    });
  }
  document.addEventListener('click', function (event) {
    var submit = event.target.closest('button[type="submit"], input[type="submit"], .send');
    if (submit) updatePayload(submit.form);
  }, true);
  document.addEventListener('submit', function (event) { updatePayload(event.target); }, true);
  document.addEventListener('formdata', function (event) {
    if (!event.target.querySelector('[name="talep_bilgileri"]')) return;
    fields.forEach(function (name) {
      var value = event.formData.get(name);
      if (typeof value !== 'string') return;
      var updated = value.replace(arrival[0], arrival[1]);
      if (updated !== value) event.formData.set(name, updated);
    });
  }, true);
  function start() {
    updateDates();
    new MutationObserver(updateDates).observe(document.body, {childList:true, subtree:true, characterData:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
}());
