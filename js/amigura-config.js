/**
 * Amigura - Site configuration (external links & feature flags).
 */
(function (global) {
  "use strict";

  var INSTAGRAM_PROFILE = "https://www.instagram.com/amigurumi__rem";

  /** @type {Record<string, string>} */
  var instagramLinks = {
    crossbodyPaperBag: "https://www.instagram.com/p/Ceo9fgCqodi/?img_index=1",
    lavenderClutch: "https://www.instagram.com/p/Cfr2VopqtfL/?img_index=1",
    nostalgicPhoneBlue: "https://www.instagram.com/p/CLOnwNThrT9/?img_index=1",
    nostalgicPhonePink: "https://www.instagram.com/p/CLOn7C9BCd2/?img_index=1",
    nostalgicPhoneOrange: "https://www.instagram.com/p/CZRlH1Ct0-h/?img_index=1",
    fruitSet: "https://www.instagram.com/p/CWtVuQ2qNM8/",
    vegetableSet: "https://www.instagram.com/p/CWtVZNmKIJt/?img_index=1",
    trexDinosaur: "https://www.instagram.com/p/CyHY1MotQx0/?img_index=1",
    stegosaurus: "https://www.instagram.com/p/CyHZ76YN-yI/",
    triceratops: "https://www.instagram.com/p/CyHZXqtN8WJ/",
    robotToy: "https://www.instagram.com/p/CrJXyMHNr8z/",
    butterflyToy: "https://www.instagram.com/p/CLOnN6nByCk/",
    deerToy: "https://www.instagram.com/p/CVnkvulKDAs/",
    chickToy: "https://www.instagram.com/p/CBBlNaAhHKD/",
    catToy: "https://www.instagram.com/p/CbIczJrt_Rt/",
    spaceSet: "https://www.instagram.com/p/CXihY6MNKXF/",
    flowerDoll: "https://www.instagram.com/p/DFoe5_xIP1A/",
    braidedDoll: "https://www.instagram.com/p/Cvz2FXCtcco/",
    curlyDoll: "https://www.instagram.com/p/Cvz2hhxNEnU/",
    snowman: "https://www.instagram.com/p/CbIdbi_Np_D/",
    burgerSet: "https://www.instagram.com/p/CWtSHrlqfOW/",
    christmasTree: "https://www.instagram.com/p/CbIdRDxNrty/",
    lighthouse: "https://www.instagram.com/p/CLOnd9zh1Xm/",
    foxPanel: "https://www.instagram.com/p/CMXQpOKhvy4/",
    butterflyPanel: "https://www.instagram.com/p/CTuQYIhq4ei/",
    ladybugKeychain: "https://www.instagram.com/p/Cv0C1ZTNsWc/",
    pencilCase: "https://www.instagram.com/p/Ceoy8Jmq13S/",
    flowerBag: "https://www.instagram.com/p/CyHcBFotnm4/",
    bearBag: "https://www.instagram.com/p/CbIgUT5Nq3p/",
    paperShoulderBag: "https://www.instagram.com/p/Ceo9FOUKMSc/",
    stoneClutch: "https://www.instagram.com/p/Ceo97v0Kaqf/",
    unicornBag: "https://www.instagram.com/p/CfR8gyFKKst/",
  };

  /** @type {AmiguraConfig} */
  var Config = {
    brandEmail: "calanguirem@gmail.com",
    brandEmailParts: ["calanguirem", "gmail", "com"],
    instagramUrl: INSTAGRAM_PROFILE,
    siteOrigin: "https://www.amigurumirem.com.tr",
    instagramLinks: instagramLinks,

    brandPhoneDisplay: "+90\u00a0534\u00a0017\u00a052\u00a072",
    whatsappParts: ["90", "534", "017", "5272"],
    orderRefPrefix: "AMG",

    analytics: {
      enabled: false,
    },
  };

  /**
   * @param {string} slug
   * @returns {string}
   */
  function getInstagramLink(slug) {
    if (Config.instagramLinks && Config.instagramLinks[slug]) {
      return Config.instagramLinks[slug];
    }
    return Config.instagramUrl;
  }

  /**
   * @returns {string}
   */
  function generateOrderRef() {
    return Config.orderRefPrefix + "-" + Date.now().toString(36).toUpperCase().slice(-8);
  }

  /**
   * @param {boolean} allowAnalytics
   */
  function applyAnalyticsConsent(allowAnalytics) {
    global.AmiguraAnalytics = !!(allowAnalytics && Config.analytics.enabled);
  }

  function getPhoneDigits() {
    return Config.whatsappParts && Config.whatsappParts.length
      ? Config.whatsappParts.join("")
      : "";
  }

  function getBrandPhoneTel() {
    var digits = getPhoneDigits();
    return digits ? "+" + digits : "";
  }

  function buildWhatsappLink() {
    var digits = getPhoneDigits();
    return digits ? "https://wa.me/" + digits : "https://wa.me/";
  }

  function getBrandEmail() {
    if (Config.brandEmail) return Config.brandEmail;
    var parts = Config.brandEmailParts || [];
    return parts.length >= 3 ? parts[0] + "@" + parts[1] + "." + parts[2] : "";
  }

  /** E-mail links on every page; the address is only assembled on click. */
  function onEmailLinkClick(e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var link = target.closest('[data-contact-email], [data-contact-type="email"].protected-contact');
    if (!link) return;
    e.preventDefault();
    var address = getBrandEmail();
    if (address) global.location.href = "mailto:" + address;
  }

  if (global.document) global.document.addEventListener("click", onEmailLinkClick, true);

  global.Amigura = global.Amigura || {};
  global.Amigura.Config = Config;
  global.Amigura.Config.getInstagramLink = getInstagramLink;
  global.Amigura.Config.generateOrderRef = generateOrderRef;
  global.Amigura.Config.applyAnalyticsConsent = applyAnalyticsConsent;
  global.Amigura.Config.getBrandPhoneTel = getBrandPhoneTel;
  global.Amigura.Config.buildWhatsappLink = buildWhatsappLink;
})(typeof window !== "undefined" ? window : globalThis);
