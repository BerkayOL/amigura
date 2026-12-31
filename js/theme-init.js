/**
 * Runs in <head> before the first paint: saved theme and language.
 */
(function () {
  "use strict";

  var root = document.documentElement;

  function read(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  var theme = read("amigura-theme");
  if (theme === "dark" || (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    root.setAttribute("data-theme", "dark");
  }

  // Pages are written in Turkish; English only after the visitor picks it.
  var lang = read("amigura-lang") === "en" ? "en" : "tr";
  root.lang = lang;

  // Request the language file now instead of after every deferred script has run.
  // The URL must match the one built in i18n.js.
  var self = document.currentScript;
  if (self && self.src) {
    var preload = document.createElement("link");
    preload.rel = "preload";
    preload.as = "script";
    preload.href = new URL("locales/" + lang + ".js" + new URL(self.src).search, self.src).href;
    document.head.appendChild(preload);
  }
})();
