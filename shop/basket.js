// Keeps the "Add to basket" button on the latest price. It is off until the price list has been read.
document.addEventListener('shop:list', function (ev) {
  var d = ev.detail, b = document.querySelector('.snipcart-add-item');
  if (!b) return;
  var sku = b.dataset.sku || b.dataset.itemId, i = d && d.items[sku], ok = i && i[0] > 0 && i[1] && (d.ship || {})[sku];
  b.disabled = !ok;
  b.textContent = ok ? 'Add to basket' : i && i[0] <= 0 ? 'Out of stock' : 'Please enquire';
  if (ok) { b.dataset.itemPrice = (i[1] / 100).toFixed(2); b.dataset.itemMaxQuantity = i[0]; }
});
// A tap in the first second after a page opens. Before Snipcart has loaded it is lost, so it is kept and done again when Snipcart is ready.
// Just after, the product is added but the basket does not open, so it is opened here, or people tap again and buy two.
(function () {
  var ready = false, tapped = null;
  function hold(ev) {
    var b = ev.target.closest && ev.target.closest('.snipcart-add-item');
    if (!b || b.disabled) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    tapped = b;
  }
  function open() {
    setTimeout(function () {
      if (!document.querySelector('#snipcart .snipcart-modal__container')) window.Snipcart.api.theme.cart.open();
    }, 400);
  }
  function go() {
    if (ready) return;
    ready = true;
    window.removeEventListener('click', hold, true);
    window.Snipcart.events.on('item.added', open);
    if (tapped) tapped.click();
  }
  window.addEventListener('click', hold, true);
  document.addEventListener('snipcart.ready', go);
  if (window.Snipcart && window.Snipcart.ready) window.Snipcart.ready.then(go);
})();
// Who the customer is buying from, above the Checkout button.
(function () {
  function show() {
    var at = document.querySelector('#snipcart .snipcart-cart__footer-buttons');
    if (!at || at.parentNode.querySelector('.basket-seller')) return;
    var p = document.createElement('p');
    p.className = 'basket-seller';
    var a = document.createElement('a'), own = document.querySelector('footer a[href*="about"]');
    a.href = own ? own.href : '/about.html';
    a.textContent = 'About us';
    p.append('Sold by NordSys Ltd. Company details are on our ', a, ' page.');
    at.parentNode.insertBefore(p, at);
  }
  new MutationObserver(show).observe(document.body, { childList: true, subtree: true });
  show();
})();
