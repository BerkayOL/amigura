/**
 * Amigurumirem - Home page: product filter.
 * The choice is kept in the address (?kategori=canta) so it can be shared.
 */
(function () {
  "use strict";

  var chips = Array.from(document.querySelectorAll("[data-filter]"));
  var cards = Array.from(document.querySelectorAll("#productGrid > [data-group]"));
  var count = document.getElementById("productCount");
  var active = "";

  function showCount() {
    var visible = cards.filter(function (card) {
      return !card.hidden;
    }).length;
    count.textContent = window.Irem.I18n.t("filter.count", { n: visible });
  }

  function apply(group) {
    active = chips.some(function (chip) {
      return chip.getAttribute("data-filter") === group;
    })
      ? group
      : "";
    chips.forEach(function (chip) {
      chip.setAttribute("aria-pressed", String(chip.getAttribute("data-filter") === active));
    });
    cards.forEach(function (card) {
      card.hidden = active !== "" && card.getAttribute("data-group") !== active;
    });
  }

  function groupFromUrl() {
    return new URLSearchParams(location.search).get("kategori") || "";
  }

  /** Bring a chip that is cut off at the edge into view, without moving the page. */
  function revealChip(chip) {
    var row = chip.parentElement;
    var left = chip.offsetLeft - row.offsetLeft;
    var target = left - (row.clientWidth - chip.offsetWidth) / 2;
    row.scrollTo({ left: target, behavior: "smooth" });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var group = chip.getAttribute("data-filter");
      apply(group);
      showCount();
      revealChip(chip);
      var url = new URL(location.href);
      if (group) url.searchParams.set("kategori", group);
      else url.searchParams.delete("kategori");
      history.replaceState(null, "", url);
    });
  });

  apply(groupFromUrl());
  document.addEventListener("amigura:ready", showCount);
  document.addEventListener("amigura:langchange", showCount);
})();
