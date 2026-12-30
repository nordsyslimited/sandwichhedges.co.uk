// Home page: five random products from the shop, a new pick on every visit. In stock only, at today's price.
(function () {
  var box = document.getElementById('shop-row'), list = box.querySelector('ul'), picks, d;
  function pounds(n) { return '\u00a3' + (n / 100).toLocaleString('en-GB', {minimumFractionDigits: 2, maximumFractionDigits: 2}); }
  function add(a, cls, text) { var s = document.createElement('span'); s.className = cls; s.textContent = text; a.appendChild(s); }
  function draw() {
    var i, j, t, used = {}, first = [], rest = [];
    for (i = picks.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = picks[i]; picks[i] = picks[j]; picks[j] = t; }
    picks.forEach(function (p) {
      var s = d.items[p[0]];
      if (!s || s[0] <= 0 || !s[1]) return;
      (used[p[4]] ? rest : first).push(p); used[p[4]] = 1;
    });
    first = first.concat(rest).slice(0, 5);
    box.hidden = first.length < 5;
    list.textContent = ''; list.scrollLeft = 0;
    first.forEach(function (p) {
      var li = document.createElement('li'), a = document.createElement('a'), img = new Image(400, 400), ship = (d.ship || {})[p[0]];
      a.href = '/shop/' + p[2]; img.alt = ''; img.src = p[3]; a.appendChild(img);
      add(a, 'n', p[1]); add(a, 'p', pounds(d.items[p[0]][1])); if (ship) add(a, 'd', '+ ' + pounds(ship) + ' delivery');
      li.appendChild(a); list.appendChild(li);
    });
  }
  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  function load() {
    Promise.all([get('/shop/picks.json?t=' + Math.floor(Date.now() / 3600000)), get('/shop/stock.json?t=' + Math.floor(Date.now() / 600000))]).then(function (r) {
      picks = r[0]; d = r[1];
      if (Date.now() / 1000 - d.at > 86400) throw 0;   // old prices are never shown
      draw();
    }).catch(function () { box.hidden = true; });
  }
  // The lists are only fetched when the visitor gets near the row
  if ('IntersectionObserver' in window) {
    var see = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { see.disconnect(); load(); } }, {rootMargin: '700px'}); see.observe(box);
  } else load();
  // The Back button can bring back the old page as it was: pick again
  window.addEventListener('pageshow', function (e) { if (e.persisted && d) draw(); });
})();
