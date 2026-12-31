/**
 * Amigura - i18n (TR / EN)
 * Locales: js/locales/tr.js, js/locales/en.js (lazy-loaded)
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "amigura-lang";
  const DEFAULT_LANG = "tr";
  // Same folder and ?v= as this file, so theme-init.js can preload the identical URL.
  const SELF_SRC = document.currentScript ? document.currentScript.src : "";
  const PAGE_META = {
    home: { title: "meta.homeTitle", desc: "meta.homeDesc" },
    ozel: { title: "meta.ozelTitle", desc: "meta.ozelDesc" },
    tesekkur: { title: "meta.thanksTitle", desc: "meta.thanksDesc" },
    kvkk: { title: "meta.kvkkTitle", desc: "meta.kvkkDesc" },
    iade: { title: "meta.iadeTitle", desc: "meta.iadeDesc" },
    haklar: { title: "meta.haklarTitle", desc: "meta.haklarDesc" },
  };

  // The Turkish title and description are written into the page by the build.
  const PAGE_TITLE = document.title;
  const PAGE_DESC = (document.querySelector('meta[name="description"]') || {}).content || "";

  let currentLang = DEFAULT_LANG;
  let applying = false;
  /** @type {Promise<void> | null} */
  let readyPromise = null;
  const loadingLangs = new Set();

  /** Turkish unless the visitor chose English with the language switch. */
  function resolveInitialLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : DEFAULT_LANG;
    } catch {
      return DEFAULT_LANG;
    }
  }

  function localeUrl(lang) {
    if (!SELF_SRC) return "js/locales/" + lang + ".js";
    return new URL("locales/" + lang + ".js" + new URL(SELF_SRC).search, SELF_SRC).href;
  }

  /**
   * @param {"tr" | "en"} lang
   * @returns {Promise<void>}
   */
  function loadLocaleScript(lang) {
    if (global.Irem && global.Irem.locales && global.Irem.locales[lang]) {
      return Promise.resolve();
    }
    if (loadingLangs.has(lang)) {
      return new Promise(function (resolve) {
        const check = function () {
          if (global.Irem && global.Irem.locales && global.Irem.locales[lang]) {
            resolve();
          } else {
            setTimeout(check, 16);
          }
        };
        check();
      });
    }
    loadingLangs.add(lang);
    return new Promise(function (resolve) {
      const script = document.createElement("script");
      script.src = localeUrl(lang);
      script.async = false;
      script.onload = function () {
        loadingLangs.delete(lang);
        resolve();
      };
      script.onerror = function () {
        loadingLangs.delete(lang);
        resolve();
      };
      document.head.appendChild(script);
    });
  }

  function messagesFor(lang) {
    const locales = global.Irem && global.Irem.locales;
    if (!locales) return null;
    return locales[lang] || locales[DEFAULT_LANG] || null;
  }

  function t(key, vars) {
    const parts = key.split(".");
    let node = messagesFor(currentLang);
    for (let i = 0; i < parts.length; i++) {
      if (node && typeof node === "object" && parts[i] in node) {
        node = node[parts[i]];
      } else {
        node = messagesFor(DEFAULT_LANG);
        for (let j = 0; j < parts.length; j++) {
          if (node && typeof node === "object" && parts[j] in node) {
            node = node[parts[j]];
          } else {
            return key;
          }
        }
        break;
      }
    }
    let str = typeof node === "string" ? node : key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]);
      });
    }
    return str;
  }

  function getLang() {
    return currentLang;
  }

  function applyPageMeta() {
    const page = document.body && document.body.dataset.page;
    // Product pages set their own title and description (product-page.js).
    const meta = PAGE_META[page];
    const desc = document.querySelector('meta[name="description"]');
    if (!meta || !desc) return;
    const turkish = currentLang === DEFAULT_LANG;
    document.title = turkish ? PAGE_TITLE : t(meta.title);
    desc.setAttribute("content", turkish ? PAGE_DESC : t(meta.desc));
  }

  /**
   * Lightweight HTML sanitizer for i18n strings (legal pages, rich copy).
   * @param {string} html
   */
  function sanitizeI18nHtml(html) {
    const allowed = {
      p: true,
      h2: true,
      h3: true,
      ul: true,
      ol: true,
      li: true,
      a: true,
      b: true,
      strong: true,
      i: true,
      em: true,
      br: true,
    };

    /**
     * @param {string} href
     */
    function sanitizeHref(href) {
      const h = String(href || "").trim();
      if (!h || h === "#") return "#";
      if (/^javascript:/i.test(h) || /^data:/i.test(h)) return "#";
      if (/^(https?:\/\/|mailto:|tel:)/i.test(h)) return h;
      if (/^[a-z0-9./#?=&_%-]+$/i.test(h)) return h;
      return "#";
    }

    /**
     * @param {HTMLElement} el
     */
    function sanitizeElement(el) {
      const tag = el.tagName.toLowerCase();
      const keep = {};
      if (tag === "a") {
        const href = el.getAttribute("href");
        if (href) keep.href = sanitizeHref(href);
        const cls = el.getAttribute("class");
        if (cls === "protected-contact") keep.class = "protected-contact";
        const contactType = el.getAttribute("data-contact-type");
        if (contactType === "email") keep["data-contact-type"] = "email";
      }
      Array.from(el.attributes).forEach(function (attr) {
        if (!(attr.name in keep)) el.removeAttribute(attr.name);
      });
      Object.keys(keep).forEach(function (name) {
        el.setAttribute(name, keep[name]);
      });
    }

    const tpl = document.createElement("template");
    tpl.innerHTML = String(html || "");

    /** @param {Node} node */
    function walk(node) {
      const children = Array.from(node.childNodes);
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        if (child.nodeType === Node.ELEMENT_NODE) {
          const el = /** @type {HTMLElement} */ (child);
          const tag = el.tagName.toLowerCase();
          if (!allowed[tag]) {
            const text = document.createTextNode(el.textContent || "");
            el.replaceWith(text);
            continue;
          }
          sanitizeElement(el);
          walk(el);
        } else if (child.nodeType === Node.COMMENT_NODE) {
          child.parentNode && child.parentNode.removeChild(child);
        }
      }
    }

    walk(tpl.content);
    return tpl.innerHTML;
  }

  function markLanguage() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll(".lang__btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === currentLang));
    });
  }

  function apply(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    scope.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = sanitizeI18nHtml(t(key));
    });
    scope.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) {
        el.placeholder = t(key);
      }
    });
    scope.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });
    scope.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      if (key && el instanceof HTMLImageElement) el.alt = t(key);
    });
    if (!root || root === document) applyPageMeta();
  }

  function setLang(lang) {
    if (lang !== "tr" && lang !== "en" || lang === currentLang || applying) return;
    applying = true;
    loadLocaleScript(lang).then(function () {
      currentLang = lang;
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Private mode: the choice lasts until the page is closed.
      }
      markLanguage();
      apply(document);
      document.dispatchEvent(
        new CustomEvent("amigura:langchange", { bubbles: true, detail: { lang: lang } })
      );
      applying = false;
    });
  }

  function whenReady() {
    if (!readyPromise) {
      currentLang = resolveInitialLang();
      readyPromise = loadLocaleScript(currentLang).then(function () {
        // The HTML is already Turkish (scripts/build-pages.mjs).
        if (currentLang === DEFAULT_LANG) return;
        markLanguage();
        apply(document);
      });
    }
    return readyPromise;
  }

  global.Irem = global.Irem || {};
  global.Irem.I18n = {
    t: t,
    getLang: getLang,
    setLang: setLang,
    apply: apply,
    whenReady: whenReady,
  };
})(typeof window !== "undefined" ? window : globalThis);
