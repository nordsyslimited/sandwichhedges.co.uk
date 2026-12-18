(function () {
  var API = 'https://jobs.nordsys.co.uk/api/feedback';
  var form = document.getElementById('fb-form');
  if (!form) return;
  var msg = document.getElementById('fb-msg');
  var button = form.querySelector('button[type=submit]');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function stars(n) { return '\u2605\u2605\u2605\u2605\u2605'.slice(0, n) + '\u2606\u2606\u2606\u2606\u2606'.slice(0, 5 - n); }

  fetch(API + '?site=' + encodeURIComponent(location.hostname.replace(/^www\./, '')))
    .then(function (r) { return r.json(); })
    .then(function (d) {
      if (!d.success || !d.count) return;
      var list = document.getElementById('fb-list');
      list.appendChild(el('h2', '', 'What customers say'));
      list.appendChild(el('p', '', 'Average ' + d.average + ' out of 5, from ' + d.count + (d.count === 1 ? ' published rating.' : ' published ratings.')));
      d.items.forEach(function (i) {
        var card = el('div', 'fb-item');
        var score = el('div', 'fb-score', stars(i.rating));
        score.setAttribute('aria-label', i.rating + ' out of 5');
        card.appendChild(score);
        if (i.comment) card.appendChild(el('p', '', i.comment));
        card.appendChild(el('p', '', i.name + ', ' + new Date(i.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })));
        if (i.reply) card.appendChild(el('p', 'fb-reply', 'Our reply: ' + i.reply));
        list.appendChild(card);
      });
      list.hidden = false;
    })
    .catch(function () {});

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form);
    if (!f.get('rating')) { msg.textContent = 'Please choose a star rating.'; return; }
    var data = {};
    f.forEach(function (v, k) { data[k] = v; });
    data.page_url = location.href;
    button.disabled = true;
    msg.textContent = 'Sending...';
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.success) throw new Error(d.errors ? Object.keys(d.errors).map(function (k) { return d.errors[k]; }).join('. ') : d.error);
        form.reset();
        form.hidden = true;
        msg.textContent = '';
        document.getElementById('fb-done').hidden = false;
      })
      .catch(function (err) {
        button.disabled = false;
        msg.textContent = (err && err.message && err.name === 'Error' ? err.message + '. ' : 'That did not send. ') + 'Please try again, or contact us instead.';
      });
  });
})();
