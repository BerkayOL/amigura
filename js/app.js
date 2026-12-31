/**
 * Amigura — Theme, home sections, products orchestration
 */
(function () {
  "use strict";

  const STORAGE_KEY = "amigura-theme";
  const THEME_LIGHT = "light";
  const THEME_DARK = "dark";

  const root = document.documentElement;
  const body = document.body;

  const Utils = function () {
    return window.Irem && window.Irem.Utils;
  };

  function t(key, vars) {
    const u = Utils();
    return u ? u.t(key, vars) : key;
  }

  function escapeHtml(str) {
    const u = Utils();
    return u ? u.escapeHtml(str) : String(str);
  }

  function getConfig() {
    return window.Amigura && window.Amigura.Config;
  }

  /** @type {ReturnType<typeof cacheElements>} */
  let els = null;

  let initialized = false;
  let globalHandlersBound = false;
  /** @type {MediaQueryList | null} */
  let mqDark = null;
  /** @type {MediaQueryList | null} */
  let mqDesktop = null;

  function cacheElements() {
    return {
      toggle: document.querySelector(".theme-toggle"),
      productContainer: document.getElementById("product-container"),
      siteHeader: document.getElementById("siteHeader"),
      navToggle: document.getElementById("navToggle"),
      siteNav: document.getElementById("siteNav"),
      navBackdrop: document.getElementById("navBackdrop"),
      main: document.getElementById("main"),
      modalRoot: document.getElementById("irem-modal-root"),
      cookieRoot: document.getElementById("irem-cookie-root"),
    };
  }

  function refreshElements() {
    els = cacheElements();
  }

  function getEls() {
    if (!els) refreshElements();
    return els;
  }

  function initModules() {
    const deps = {
      refreshElements: refreshElements,
      getEls: getEls,
      t: t,
      escapeHtml: escapeHtml,
    };
    if (window.Irem.Nav) window.Irem.Nav.init(deps);
    if (window.Irem.Modal) window.Irem.Modal.init(deps);
    if (window.Irem.Cookie) window.Irem.Cookie.init(deps);
  }

  function updateThemeColorMeta(theme) {
    const color = theme === THEME_DARK ? "#141820" : "#f8f6f3";
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
      meta.setAttribute("content", color);
    });
  }

  function applyTheme(theme) {
    const isDark = theme === THEME_DARK;
    root.setAttribute("data-theme", theme);
    updateThemeColorMeta(theme);
    refreshElements();

    document.querySelectorAll(".theme-toggle").forEach(function (toggle) {
      if (!(toggle instanceof HTMLButtonElement)) return;
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute("aria-label", isDark ? t("theme.toLight") : t("theme.toDark"));
      const label = toggle.querySelector(".theme-toggle__label");
      if (label) label.textContent = isDark ? t("theme.dark") : t("theme.light");
    });
  }

  function getPreferredTheme() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === THEME_LIGHT || stored === THEME_DARK) return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? THEME_DARK : THEME_LIGHT;
  }

  function onThemeToggleClick() {
    const current = root.getAttribute("data-theme") || THEME_LIGHT;
    const next = current === THEME_DARK ? THEME_LIGHT : THEME_DARK;
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  }

  function onSystemThemeChange(e) {
    if (!localStorage.getItem(STORAGE_KEY)) {
      applyTheme(e.matches ? THEME_DARK : THEME_LIGHT);
    }
  }

  function onDesktopBreakpoint(e) {
    if (e.matches && window.Irem.Nav) window.Irem.Nav.setNavOpen(false);
  }

  function renderProducts() {
    refreshElements();
    if (!els.productContainer || !window.Irem.ProductCard) return;
    window.Irem.ProductCard.renderInto(els.productContainer);
  }

  function onLangChange() {
    refreshElements();
    if (window.Irem.I18n) window.Irem.I18n.apply(document);
    applyTheme(root.getAttribute("data-theme") === THEME_DARK ? THEME_DARK : THEME_LIGHT);

    const soundToggle = document.getElementById("soundToggle");
    if (soundToggle) {
      const on = soundToggle.classList.contains("is-sound-on");
      soundToggle.setAttribute("aria-label", t(on ? "sound.on" : "sound.off"));
      soundToggle.setAttribute("title", t(on ? "sound.on" : "sound.off"));
    }

    if (els.productContainer && window.Irem.ProductCard) {
      window.Irem.ProductCard.updateTextsInPlace(els.productContainer);
    }
    const closeBtn = document.querySelector(".modal-panel__close");
    if (closeBtn) closeBtn.setAttribute("aria-label", t("modal.close"));
    if (window.Irem.Cookie) window.Irem.Cookie.ensureCookieBanner();
  }

  function buildWhatsappLink() {
    const cfg = getConfig();
    if (cfg && typeof cfg.buildWhatsappLink === "function") return cfg.buildWhatsappLink();
    const parts = cfg && cfg.whatsappParts ? cfg.whatsappParts : null;
    const digits = parts && parts.length ? parts.join("") : "";
    return digits ? "https://wa.me/" + digits : "https://wa.me/";
  }

  function initProcessTimeline() {
    const track = document.getElementById("process-timeline");
    if (!track) return;
    const steps = track.querySelectorAll("[data-process-step]");
    const lineFill = document.getElementById("process-line-fill");
    const stepCount = steps.length;
    if (!stepCount) return;

    function setLineProgress() {
      let visible = 0;
      for (let i = 0; i < steps.length; i++) {
        if (steps[i].classList.contains("is-visible")) visible++;
      }
      const pct = Math.round((visible / stepCount) * 100);
      if (lineFill instanceof HTMLElement) {
        lineFill.style.setProperty("--line-progress", pct + "%");
      }
      if (visible >= stepCount) track.classList.add("is-complete");
    }

    function revealAll() {
      track.classList.add("is-complete");
      for (let i = 0; i < steps.length; i++) steps[i].classList.add("is-visible");
      if (lineFill instanceof HTMLElement) lineFill.style.setProperty("--line-progress", "100%");
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealAll();
      return;
    }
    if (!("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
        setLineProgress();
      },
      { root: null, rootMargin: "0px 0px -6% 0px", threshold: 0.25 }
    );

    for (let j = 0; j < steps.length; j++) observer.observe(steps[j]);

    requestAnimationFrame(function () {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      for (let k = 0; k < steps.length; k++) {
        const rect = steps[k].getBoundingClientRect();
        if (rect.top < vh * 0.88 && rect.bottom > 0) {
          steps[k].classList.add("is-visible");
          observer.unobserve(steps[k]);
        }
      }
      setLineProgress();
    });
  }

  function ensureStickyConversionBar() {
    if (document.body.dataset.page !== "home") return;
    if (document.querySelector(".sticky-convert")) return;

    const bar = document.createElement("div");
    bar.className = "sticky-convert";
    bar.innerHTML =
      '<div class="sticky-convert__inner glass-surface">' +
      '<a class="sticky-convert__cta btn-primary" href="/ozel-siparis">' +
      '<span data-i18n="sticky_order">Özel Sipariş</span>' +
      "</a>" +
      '<a class="sticky-convert__support" href="' +
      buildWhatsappLink() +
      '" target="_blank" rel="noopener noreferrer" data-i18n-aria="sticky_whatsapp" data-i18n-title="sticky_whatsapp" aria-label="WhatsApp Destek" title="WhatsApp Destek">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">' +
      '<path d="M21 11.5a8.5 8.5 0 1 1-4.1-7.3"/>' +
      '<path d="M22 4 12 14l-3-3"/>' +
      '</svg><span class="visually-hidden" data-i18n="sticky_whatsapp">WhatsApp Destek</span></a>' +
      "</div>";
    document.body.appendChild(bar);
    if (window.Irem && window.Irem.I18n) window.Irem.I18n.apply(bar);

    const hero = document.getElementById("hero");
    if (!hero) return;

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        function (entries) {
          const entry = entries[0];
          const show = !!entry && entry.isIntersecting === false;
          document.body.classList.toggle("is-sticky-convert-visible", show);
        },
        { root: null, threshold: 0, rootMargin: "-12% 0px 0px 0px" }
      );
      io.observe(hero);
      return;
    }

    function onScroll() {
      const rect = hero.getBoundingClientRect();
      const show = rect.bottom < (window.innerHeight || document.documentElement.clientHeight) * 0.88;
      document.body.classList.toggle("is-sticky-convert-visible", show);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function ensureMainVisible() {
    if (window.Irem.Nav && window.Irem.Nav.resetNav) {
      window.Irem.Nav.resetNav();
    } else {
      const main = document.getElementById("main");
      if (main) main.removeAttribute("inert");
      body.classList.remove("is-modal-open", "is-nav-open");
      document.documentElement.classList.remove("is-modal-open", "is-nav-open");
      body.style.overflow = "";
      body.style.removeProperty("overflow");
      document.documentElement.style.overflow = "";
      document.documentElement.style.removeProperty("overflow");
      const header = document.getElementById("siteHeader");
      if (header) header.classList.remove("is-nav-open");
      const backdrop = document.getElementById("navBackdrop");
      if (backdrop) backdrop.hidden = true;
    }
    if (!window.Irem.Nav && window.Irem.Modal && window.Irem.Modal.forceReset) {
      window.Irem.Modal.forceReset();
    } else if (window.Irem.Modal && window.Irem.Modal.isActive && window.Irem.Modal.isActive()) {
      window.Irem.Modal.close();
    }
  }

  function onDocumentClick(e) {
    const target = /** @type {HTMLElement} */ (e.target);

    const langBtn = target.closest(".lang-switch__btn");
    if (langBtn instanceof HTMLButtonElement) {
      const lang = langBtn.getAttribute("data-lang");
      if ((lang === "tr" || lang === "en") && window.Irem.I18n) {
        window.Irem.I18n.setLang(lang);
      }
      return;
    }

    if (target.closest(".theme-toggle")) {
      onThemeToggleClick();
      return;
    }

    if (target.closest("#navToggle")) {
      refreshElements();
      const isOpen = els.siteHeader?.classList.contains("is-nav-open");
      if (window.Irem.Nav) window.Irem.Nav.setNavOpen(!isOpen);
      return;
    }

    if (target.closest("#navBackdrop")) {
      if (window.Irem.Nav) window.Irem.Nav.setNavOpen(false);
      return;
    }

    const navPageLink = target.closest(".glass-nav a[href]");
    if (navPageLink instanceof HTMLAnchorElement) {
      if (window.Irem.Nav) window.Irem.Nav.resetNav();
    }

    if (window.Irem.Cookie && window.Irem.Cookie.handleConsentClick(target)) return;
    if (window.Irem.Modal && window.Irem.Modal.handleClick(target)) {
      e.preventDefault();
      return;
    }

    const careBtn = target.closest(".product-card__care");
    if (careBtn instanceof HTMLElement && window.Irem.Products && window.Irem.Modal) {
      e.preventDefault();
      const card = careBtn.closest(".product-card");
      const id = card?.getAttribute("data-product-id");
      const product = window.Irem.Products.getById(Number(id));
      if (product) window.Irem.Modal.openCare(product, careBtn);
      return;
    }

    const intentBtn = target.closest(".product-card__intent-btn");
    if (intentBtn instanceof HTMLButtonElement && window.Irem.ProductCard) {
      const card = intentBtn.closest(".product-card");
      const intent = intentBtn.getAttribute("data-intent");
      if (card instanceof HTMLElement && (intent === "self" || intent === "gift")) {
        window.Irem.ProductCard.setIntent(card, intent);
      }
      return;
    }
  }

  function onDocumentKeydown(e) {
    refreshElements();
    if (e.key === "Escape") {
      if (window.Irem.Modal && window.Irem.Modal.isActive()) {
        window.Irem.Modal.close();
        return;
      }
      if (els.siteHeader?.classList.contains("is-nav-open")) {
        if (window.Irem.Nav) window.Irem.Nav.setNavOpen(false);
        els.navToggle?.focus();
      }
      return;
    }
    if (window.Irem.Modal && window.Irem.Modal.isActive()) {
      window.Irem.Modal.trapFocus(e);
      return;
    }
    if (window.Irem.Nav) window.Irem.Nav.trapNavFocus(e);
  }

  function bindGlobalHandlers() {
    if (globalHandlersBound) return;
    globalHandlersBound = true;
    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onDocumentKeydown);

    // Outbound performance hint: warm up the handoff origin on intent.
    const warmed = new Set();
    function warmOriginFromLink(el) {
      if (!(el instanceof HTMLAnchorElement)) return;
      const href = el.getAttribute("href");
      if (!href) return;
      try {
        const u = new URL(href, window.location.href);
        if (u.protocol !== "https:") return;
        const origin = u.origin;
        if (warmed.has(origin)) return;
        warmed.add(origin);

        const preconnect = document.createElement("link");
        preconnect.rel = "preconnect";
        preconnect.href = origin;
        preconnect.crossOrigin = "";

        const dns = document.createElement("link");
        dns.rel = "dns-prefetch";
        dns.href = origin;

        document.head && document.head.appendChild(dns);
        document.head && document.head.appendChild(preconnect);
      } catch {
        return;
      }
    }

    document.addEventListener(
      "mouseover",
      function (e) {
        const a = e.target && e.target.closest ? e.target.closest(".product-card__buy") : null;
        if (a instanceof HTMLAnchorElement) warmOriginFromLink(a);
      },
      { passive: true, capture: true }
    );
    document.addEventListener(
      "focusin",
      function (e) {
        const a = e.target && e.target.closest ? e.target.closest(".product-card__buy") : null;
        if (a instanceof HTMLAnchorElement) warmOriginFromLink(a);
      },
      true
    );

    mqDark = window.matchMedia("(prefers-color-scheme: dark)");
    mqDark.addEventListener("change", onSystemThemeChange);
    mqDesktop = window.matchMedia("(min-width: 769px)");
    mqDesktop.addEventListener("change", onDesktopBreakpoint);
    window.addEventListener("pageshow", function () {
      ensureMainVisible();
      if (window.Irem.Modal && window.Irem.Modal.isActive()) window.Irem.Modal.close();
    });
  }

  function init() {
    if (initialized) return;
    initialized = true;
    initModules();
    ensureMainVisible();
    refreshElements();
    bindGlobalHandlers();
    if (window.Irem.I18n) window.Irem.I18n.apply(document);
    applyTheme(getPreferredTheme());
    if (window.Irem.Cookie) window.Irem.Cookie.ensureCookieBanner();
    document.addEventListener("amigura:langchange", onLangChange);

    if (els.productContainer) {
      renderProducts();
      initProcessTimeline();
      ensureStickyConversionBar();
    }
  }

  function boot() {
    document.addEventListener("amigura:ready", init, { once: true });
  }

  boot();
})();
