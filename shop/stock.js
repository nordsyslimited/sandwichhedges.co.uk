// Shows the latest price and quantity. If the list is missing or over a day old, it says so instead of showing an old number.
(function () {
  var stock = document.querySelectorAll('[data-stock]'), price = document.querySelectorAll('[data-price]'), ship = document.querySelectorAll('[data-ship]');
  var offer = document.querySelectorAll('[data-offer]'), home = document.getElementById('shop-offers');
  function pounds(n) { return '\u00a3' + (n / 100).toLocaleString('en-GB', {minimumFractionDigits: 2, maximumFractionDigits: 2}); }
  // The earlier price, crossed out, in front of the new one. Screen readers hear "Was"
  function was(n, w) {
    var h = document.createElement('span'), c = document.createElement('s'); h.className = 'hear'; h.textContent = 'Was '; c.textContent = pounds(w[0]);
    n.textContent = ''; n.appendChild(h); n.appendChild(c); n.appendChild(document.createTextNode(' ')); n.hidden = false;
  }
  function ask() {
    document.querySelectorAll('[data-was]').forEach(function (n) { n.hidden = true; });
    document.dispatchEvent(new CustomEvent('shop:list'));
    stock.forEach(function (n) { n.textContent = 'Ask us about stock'; });
    offer.forEach(function (n) { n.hidden = true; });
    document.dispatchEvent(new CustomEvent('shop:updated'));
  }
  // The home page section starts hidden and only shows when there are offers.
  function fill(d) {
    var list = home.querySelector('ul');
    (d.home || []).forEach(function (h) {
      var i = d.items[h.sku], li = document.createElement('li'), a = document.createElement('a'), img = new Image(400, 400);
      if (!i || !i[2] || i[0] <= 0) return;
      a.href = '/shop/' + h.file; img.loading = 'lazy'; img.alt = ''; img.src = h.pic; a.appendChild(img);
      [['n', h.name], ['p', pounds(i[1]) + ((d.ship || {})[h.sku] ? ' + ' + pounds(d.ship[h.sku]) + ' delivery' : '')], ['o', 'Price drop']].forEach(function (t) {
        var s = document.createElement('span'); s.className = t[0]; s.textContent = t[1];
        if (t[0] === 'p' && (d.was || {})[h.sku]) { var w = document.createElement('span'); w.className = 'was'; was(w, d.was[h.sku]); s.insertBefore(w, s.firstChild); }
        a.appendChild(s);
      });
      li.appendChild(a); list.appendChild(li);
    });
    home.hidden = !list.children.length;
  }
  fetch('/shop/stock.json?t=' + Math.floor(Date.now() / 600000)).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
    if (Date.now() / 1000 - d.at > 86400) return ask();
    document.dispatchEvent(new CustomEvent('shop:list', {detail: d}));
    stock.forEach(function (n) {
      var i = d.items[n.dataset.stock], q = i ? i[0] : 0;
      n.textContent = q <= 0 ? 'Out of stock' : q >= 200 ? '200+ in stock' : q + ' in stock';
    });
    ship.forEach(function (n) { var s = (d.ship || {})[n.dataset.ship]; if (s) n.textContent = '+ ' + pounds(s) + ' delivery'; });
    price.forEach(function (n) {
      var i = d.items[n.dataset.price];
      if (i && i[1]) n.textContent = pounds(i[1]);
    });
    offer.forEach(function (n) { var i = d.items[n.dataset.offer]; n.hidden = !(i && i[2] && i[0] > 0); });
    document.querySelectorAll('[data-was]').forEach(function (n) { var i = d.items[n.dataset.was], w = (d.was || {})[n.dataset.was]; if (w && i && i[2] && i[0] > 0) was(n, w); else n.hidden = true; });
    if (home) fill(d);
    document.dispatchEvent(new CustomEvent('shop:updated', {detail: d.at}));
  }).catch(ask);
})();
