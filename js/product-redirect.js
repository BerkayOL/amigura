/**
 * Old product links (/urun?id=5) go to the product's own page.
 * Runs in <head>; the page stays hidden while the browser moves on.
 */
(function () {
  "use strict";

  var id = Number(new URLSearchParams(location.search).get("id"));
  var product = id ? window.Irem.Products.getById(id) : null;
  if (product) {
    document.documentElement.hidden = true;
    location.replace(product.href);
  }
})();
