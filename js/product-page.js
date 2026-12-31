/**
 * Amigurumirem - Product page: photo gallery, WhatsApp message, mobile order bar.
 */
(function () {
  "use strict";

  var base = "products." + document.body.getAttribute("data-product");
  var stage = document.getElementById("galleryStage");
  var thumbs = Array.from(document.querySelectorAll("[data-photo]"));
  var whatsapp = document.getElementById("whatsappOrder");
  var gift = document.getElementById("giftWrap");
  var buybar = document.getElementById("buybar");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var canonical = document.querySelector('link[rel="canonical"]').href;

  function t(key, vars) {
    return window.Irem.I18n.t(key, vars);
  }

  // ---- gallery: the stage is a scrolling row, so swiping works without script
  function markPhoto(index) {
    thumbs.forEach(function (thumb, i) {
      thumb.setAttribute("aria-pressed", String(i === index));
    });
  }

  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener("click", function () {
      stage.scrollTo({ left: i * stage.clientWidth, behavior: calm.matches ? "auto" : "smooth" });
    });
  });

  if (thumbs.length && "IntersectionObserver" in window) {
    var slides = Array.from(stage.children);
    var watcher = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) markPhoto(slides.indexOf(entry.target));
        });
      },
      { root: stage, threshold: 0.6 }
    );
    slides.forEach(function (slide) {
      watcher.observe(slide);
    });
  }

  // ---- WhatsApp message with the product name and link
  function updateWhatsapp() {
    var message = t("pdp.waMessage", { name: t(base + ".name"), url: canonical });
    if (gift.checked) message += " " + t("pdp.waGift");
    whatsapp.href =
      window.Amigura.Config.buildWhatsappLink() + "?text=" + encodeURIComponent(message);
  }
  gift.addEventListener("change", updateWhatsapp);

  // ---- share: the phone's own share menu, or copy the link on computers
  var share = document.getElementById("share");
  var shareText = document.getElementById("shareText");

  function copyLink() {
    navigator.clipboard.writeText(canonical).then(function () {
      shareText.textContent = t("pdp.shareCopied");
      setTimeout(function () {
        shareText.textContent = t("pdp.share");
      }, 3000);
    });
  }

  share.hidden = !navigator.share && !navigator.clipboard;
  share.addEventListener("click", function () {
    if (!navigator.share) {
      copyLink();
      return;
    }
    navigator.share({ title: t(base + ".name"), url: canonical }).catch(function () {
      // The visitor closed the share menu.
    });
  });

  // ---- order bar on phones, once the order buttons are above the screen
  if ("IntersectionObserver" in window) {
    // The area below the screen counts as visible, so only "scrolled past" is left.
    new IntersectionObserver(
      function (entries) {
        var show = !entries[entries.length - 1].isIntersecting;
        buybar.classList.toggle("is-visible", show);
        buybar.inert = !show;
      },
      { rootMargin: "0px 0px 100000px 0px" }
    ).observe(document.getElementById("buy"));
  }

  // ---- texts that contain the product name
  function translate() {
    var name = t(base + ".name");
    if (window.Irem.I18n.getLang() === "en") {
      document.title = name + " | Amigurumirem";
    } else {
      document.title = t(base + ".seoTitle") + " | Amigurumirem";
    }
    document
      .querySelector('meta[name="description"]')
      .setAttribute("content", t(base + ".desc") + " " + t(document.querySelector(".product__note") ? "pdp.metaIndependent" : "pdp.metaSuffix"));
    if (thumbs.length) stage.setAttribute("aria-label", t("pdp.photos", { name: name }));
    stage.querySelectorAll("[data-photo-alt]").forEach(function (img) {
      img.alt = t("pdp.alt", { name: name, n: img.getAttribute("data-photo-alt") });
    });
    thumbs.forEach(function (thumb, i) {
      thumb.setAttribute("aria-label", t("pdp.photo", { n: i + 1 }));
    });
    updateWhatsapp();
  }

  document.addEventListener("amigura:langchange", translate);
  document.addEventListener("amigura:ready", function () {
    if (window.Irem.I18n.getLang() === "en") translate();
    else updateWhatsapp();
  });
})();
