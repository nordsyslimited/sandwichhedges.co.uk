// Category pages: sort, in stock only, menu on phones. Shop page: search. Everything also shows without this script.
(function () {
  var $ = function (id) { return document.getElementById(id); }, menu = $('shop-menu'), nav = $('shop-cats'), list = $('shop-list'), out = $('shop-found');
  var old = location.hash.slice(1), page = old && nav && !$(old) && nav.querySelector('a[href="/shop/' + encodeURIComponent(old) + '.html"]');
  if (page) location.replace(page.href);   // links to the old one-page shop: /shop/#bike-storage
  if (menu) {
    menu.hidden = false; nav.classList.add('folds');
    menu.addEventListener('click', function () { menu.setAttribute('aria-expanded', nav.classList.toggle('open')); });
  }
  if (list) {
    var rows = [].slice.call(list.children), only = $('shop-only'), sort = $('shop-by');
    var show = function () {
      var n = 0;
      rows.forEach(function (r) { r.hidden = only.checked && r.querySelector('[data-stock]').textContent === 'Out of stock'; if (!r.hidden) n++; });
      $('shop-count').textContent = n + (n === 1 ? ' product' : ' products');
      var cost = function (r) { return +r.querySelector('[data-price]').textContent.replace(/[^\d.]/g, ''); }, way = sort.value;
      rows.slice().sort(function (a, b) { return way ? (cost(a) - cost(b)) * way : rows.indexOf(a) - rows.indexOf(b); }).forEach(function (r) { list.appendChild(r); });
    };
    $('shop-tools').hidden = false; only.addEventListener('change', show); sort.addEventListener('change', show); show();
    document.addEventListener('shop:updated', function (ev) {
      if (ev.detail) $('shop-when').textContent = 'Prices and stock updated ' + new Date(ev.detail * 1000).toLocaleString('en-GB', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London'});
      show();
    });
  }
  var words = (new URLSearchParams(location.search).get('q') || '').trim();
  if (!out || !words) return;
  document.querySelector('.shop-find input').value = words;
  var live = null, all = null, max = 24;
  function pounds(n) { return '£' + (n / 100).toLocaleString('en-GB', {minimumFractionDigits: 2, maximumFractionDigits: 2}); }
  function part(c, t) { var s = document.createElement('span'); s.className = c; s.textContent = t; return s; }
  function find() {
    if (!all) return;
    var want = words.toLowerCase().split(/\s+/).map(function (w) { return w.length > 3 ? w.replace(/s$/, '') : w; });
    var hits = all.filter(function (p) { var t = (p[1] + ' ' + p[4] + ' ' + p[0]).toLowerCase(); return want.every(function (w) { return t.indexOf(w) >= 0; }); });
    if (live) hits = hits.filter(function (p) { var i = live.items[p[0]]; return i && i[0] > 0; });
    // a word in the name counts for more than one in the details
    var score = function (p) { var n = p[1].toLowerCase(); return want.filter(function (w) { return n.indexOf(w) >= 0; }).length; };
    hits.sort(function (a, b) { return score(b) - score(a); });
    var ul = out.querySelector('ul'); ul.textContent = '';
    hits.slice(0, max).forEach(function (p) {
      var li = document.createElement('li'), a = document.createElement('a'), img = new Image(400, 400), i = live && live.items[p[0]];
      a.href = '/shop/' + p[2]; img.alt = ''; img.loading = 'lazy'; img.src = p[3]; a.appendChild(img); a.appendChild(part('n', p[1]));
      if (i) { a.appendChild(part('p', pounds(i[1]))); a.appendChild(part('d', '+ ' + pounds((live.ship || {})[p[0]]) + ' delivery')); a.appendChild(part('q', i[0] >= 200 ? '200+ in stock' : i[0] + ' in stock')); }
      li.appendChild(a); ul.appendChild(li);
    });
    $('shop-hits').textContent = hits.length ? hits.length + (hits.length === 1 ? ' product' : ' products') + ' for "' + words + '"' : 'Nothing found for "' + words + '". Try fewer words, or choose a category below.';
    out.querySelector('.shop-more').hidden = hits.length <= max;
    out.hidden = false;
  }
  out.querySelector('.shop-more button').addEventListener('click', function () { max += 24; find(); });
  document.addEventListener('shop:list', function (ev) { live = ev.detail; find(); });
  fetch('/shop/search.json?v=' + out.dataset.v).then(function (r) { return r.json(); }).then(function (d) { all = d; find(); });
})();
