/**
 * Amigurumirem - Requests the main product photo from <head>, before the
 * deferred scripts run. Needs products-data.js to be loaded first.
 */
(function () {
  "use strict";

  var products = window.Irem && window.Irem.Products;
  var id = Number(new URLSearchParams(window.location.search).get("id"));
  var item =
    products &&
    products.catalog.find(function (p) {
      return p.id === id;
    });
  if (!item) return;

  var link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.type = "image/webp";
  link.href = products.galleryPaths(item.folder, 1)[0].webp;
  link.setAttribute("fetchpriority", "high");
  document.head.appendChild(link);
})();
