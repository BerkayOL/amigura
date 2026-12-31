/**
 * Amigurumirem - Shared by every page: theme, menu, language, cookie notice.
 * The page itself is finished HTML (scripts/build-pages.mjs); this only adds behaviour.
 */
(function (global) {
  "use strict";

  var THEME_KEY = "amigura-theme";
  var CONSENT_KEY = "amigura-consent";
  var THEME_COLORS = { light: "#9ed8c0", dark: "#1f4d42" };

  var root = document.documentElement;
  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("siteNav");
  var navToggle = document.getElementById("navToggle");
  var main = document.getElementById("main");
  var cookieRoot = document.getElementById("cookieRoot");
  var systemDark = global.matchMedia("(prefers-color-scheme: dark)");
  var menuLayout = global.matchMedia("(max-width: 899px)");

  function t(key) {
    return global.Irem.I18n.t(key);
  }

  function load(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Private mode: the choice lasts until the page is closed.
    }
  }

  // ---- theme
  function applyTheme(theme) {
    var dark = theme === "dark";
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLORS[theme]);
    document.querySelectorAll(".theme-toggle").forEach(function (button) {
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", t(dark ? "theme.toLight" : "theme.toDark"));
    });
  }

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function toggleTheme() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    save(THEME_KEY, next);
    applyTheme(next);
  }

  // ---- menu (a panel under the header on small screens)
  function isMenuOpen() {
    return header.classList.contains("is-open");
  }

  function setMenu(open) {
    header.classList.toggle("is-open", open);
    root.classList.toggle("has-open-menu", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", t(open ? "nav.closeMenu" : "nav.openMenu"));
    nav.inert = menuLayout.matches && !open;
    main.inert = open;
  }

  function onKeydown(e) {
    if (e.key !== "Escape" || !isMenuOpen()) return;
    setMenu(false);
    navToggle.focus();
  }

  // ---- cookie notice
  function showCookieNotice() {
    var choice = load(CONSENT_KEY);
    if (choice === "all" || choice === "essential") {
      global.Amigura.Config.applyAnalyticsConsent(choice === "all");
      return;
    }
    cookieRoot.innerHTML =
      '<section class="cookie" aria-labelledby="cookieTitle">' +
      '<h2 id="cookieTitle" class="visually-hidden" data-i18n="cookie.title"></h2>' +
      '<p><span data-i18n="cookie.text"></span> <a href="/kvkk-gizlilik" data-i18n="cookie.link"></a></p>' +
      '<div class="cookie__actions">' +
      '<button type="button" class="btn btn--small btn--line" data-consent="essential" data-i18n="cookie.essential"></button>' +
      '<button type="button" class="btn btn--small btn--ink" data-consent="all" data-i18n="cookie.accept"></button>' +
      "</div></section>";
    global.Irem.I18n.apply(cookieRoot);
    cookieRoot.hidden = false;
  }

  function setConsent(choice) {
    save(CONSENT_KEY, choice);
    global.Amigura.Config.applyAnalyticsConsent(choice === "all");
    cookieRoot.hidden = true;
    cookieRoot.textContent = "";
  }

  // ---- events
  function onClick(e) {
    var target = e.target;

    var langButton = target.closest("[data-lang].lang__btn");
    if (langButton) {
      global.Irem.I18n.setLang(langButton.getAttribute("data-lang"));
      return;
    }
    if (target.closest(".theme-toggle")) {
      toggleTheme();
      return;
    }
    if (target.closest("#navToggle")) {
      setMenu(!isMenuOpen());
      return;
    }
    var consent = target.closest("[data-consent]");
    if (consent) {
      setConsent(consent.getAttribute("data-consent"));
      return;
    }
    // A link in the menu, or a click outside it, closes the menu.
    if (isMenuOpen() && (target.closest("#siteHeader a") || !target.closest("#siteHeader"))) {
      setMenu(false);
    }
  }

  function start() {
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeydown);
    document.addEventListener("amigura:langchange", function () {
      applyTheme(currentTheme());
    });
    systemDark.addEventListener("change", function (e) {
      if (!load(THEME_KEY)) applyTheme(e.matches ? "dark" : "light");
    });
    menuLayout.addEventListener("change", function () {
      setMenu(false);
    });
    // Coming back with the browser's back button must not show an open menu.
    global.addEventListener("pageshow", function (e) {
      if (e.persisted) setMenu(false);
    });

    setMenu(false);
    applyTheme(currentTheme());
    showCookieNotice();
    document.dispatchEvent(new CustomEvent("amigura:ready"));
  }

  // Wait for the page's other scripts too: they listen for "amigura:ready".
  var scriptsReady = new Promise(function (resolve) {
    if (document.readyState === "complete") resolve();
    else document.addEventListener("DOMContentLoaded", resolve, { once: true });
  });
  Promise.all([global.Irem.I18n.whenReady(), scriptsReady]).then(start);
})(window);
