/**
 * Synchronous bootstrap — theme FOUC prevention, language, seasonal hero.
 * Must load in <head> before CSS paint.
 */
(function () {
  var root = document.documentElement;
  var stored = localStorage.getItem("amigura-theme");
  if (
    stored === "dark" ||
    (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    root.setAttribute("data-theme", "dark");
  }

  // Turkish is the default for everyone; English only after the visitor picks it.
  var lang = localStorage.getItem("amigura-lang") === "en" ? "en" : "tr";
  root.lang = lang;
  root.setAttribute("data-lang", lang);

  // Request the language file now instead of after every deferred script has run.
  // The URL must match the one built in i18n.js. Static pages (404) opt out.
  var self = document.currentScript;
  if (self && self.src && !root.hasAttribute("data-static")) {
    var preload = document.createElement("link");
    preload.rel = "preload";
    preload.as = "script";
    preload.href = new URL("locales/" + lang + ".js" + new URL(self.src).search, self.src).href;
    document.head.appendChild(preload);
  }

  var month = new Date().getMonth();
  var season = "winter";
  if (month >= 2 && month <= 4) {
    season = "spring";
  } else if (month >= 5 && month <= 7) {
    season = "summer";
  } else if (month >= 8 && month <= 10) {
    season = "autumn";
  }
  root.setAttribute("data-season", season);
})();
