// Writes the finished HTML: product pages (urun/*.html), the product grid on the
// home page, the shared head/header/footer of every page and sitemap.xml.
// Texts and prices come from js/locales/tr.js, products from js/products-data.js.
// Runs automatically before "firebase deploy" (see firebase.json > predeploy).
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(path.join(root, file), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");

// ---- site data, loaded from the same files the browser uses
const site = vm.createContext({});
for (const file of ["js/locales/tr.js", "js/amigura-config.js", "js/products-data.js"]) {
  vm.runInContext(read(file), site);
}
const { Irem, Amigura } = vm.runInContext("({ Irem, Amigura })", site);
const Config = Amigura.Config;
const origin = Config.siteOrigin;

function t(key, vars = {}) {
  const value = key.split(".").reduce((node, part) => node && node[part], Irem.locales.tr);
  if (typeof value !== "string") throw new Error("Missing text in js/locales/tr.js: " + key);
  return value.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? vars[name] : match));
}
Irem.I18n = { t };

const esc = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/\u00a0/g, "&nbsp;");
/** Attribute + text pair that i18n.js can translate in the browser. */
const text = (key) => `data-i18n="${key}">${esc(t(key))}`;
const label = (key) => `data-i18n-aria="${key}" aria-label="${esc(t(key))}"`;
const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

const products = Irem.Products.getAll();
const photo = Irem.Products.photoUrl;
/** "1.190 ₺" -> 1190 */
function priceOf(p) {
  return Number(p.price.replace(/[^\d,]/g, "").replace(",", "."));
}
/** The search result text of the home page: always the current number of models and lowest price. */
const facts = {
  count: products.length,
  from: products.reduce((low, p) => (priceOf(p) < priceOf(low) ? p : low)).price,
};
const phone = `<a href="tel:${Config.getBrandPhoneTel()}" class="CLASS">${esc(Config.brandPhoneDisplay)}</a>`;

// ---- shared parts
const icon = (body) =>
  `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const instagramIcon = icon('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>');

function head() {
  return `<meta name="theme-color" content="#9ed8c0">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="/favicon-48x48.png" sizes="48x48">
  <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; img-src 'self'; font-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; media-src 'self'; upgrade-insecure-requests">
  <link rel="preload" href="/assets/fonts/dynapuff-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/fonts.css">
  <link rel="stylesheet" href="/css/site.css">
  <script src="/js/theme-init.js"></script>`;
}

function langSwitch() {
  return `<div class="lang" role="group" ${label("lang.label")}>
              <button type="button" class="lang__btn" data-lang="tr" lang="tr" aria-pressed="true">TR</button>
              <button type="button" class="lang__btn" data-lang="en" lang="en" aria-pressed="false">EN</button>
            </div>`;
}

function themeToggle() {
  return `<button type="button" class="icon-btn theme-toggle" aria-pressed="false" ${label("theme.toDark")}>
              ${icon('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>')}
            </button>`;
}

function navLinks(page) {
  const home = page === "home" ? "" : "/";
  return [
    [home + "#products", "nav.collection"],
    ["/ozel-siparis", "nav.custom"],
    [home + "#about", "nav.about"],
    [home + "#contact", "nav.contact"],
  ]
    .map(([href, key]) => {
      const current = page === "ozel" && key === "nav.custom" ? ' aria-current="page"' : "";
      return `<li><a href="${href}"${current} ${text(key)}</a></li>`;
    })
    .join("\n            ");
}

function header(page) {
  return `<header class="site-header" id="siteHeader">
    <div class="site-header__bar">
      <a href="/" class="brand" ${label("nav.home")}>
        <picture>
          <source srcset="/assets/logo.webp" type="image/webp">
          <img src="/assets/logo.png" alt="" width="48" height="48">
        </picture>
        <span class="brand__name">Amigurum<span>İrem</span></span>
      </a>
      <nav class="site-nav" id="siteNav" ${label("nav.menuLabel")}>
        <ul class="site-nav__links">
            ${navLinks(page)}
        </ul>
        <div class="site-nav__tools">
            <a class="icon-btn" href="${Config.instagramUrl}" target="_blank" rel="noopener noreferrer" ${label("nav.instagram")}>${instagramIcon}</a>
            ${langSwitch()}
            ${themeToggle()}
        </div>
      </nav>
      <button type="button" class="icon-btn nav-toggle" id="navToggle" aria-controls="siteNav" aria-expanded="false" ${label("nav.openMenu")}>
        ${icon('<path class="nav-toggle__open" d="M4 7h16M4 12h16M4 17h16"/><path class="nav-toggle__close" d="M6 6l12 12M18 6 6 18"/>')}
      </button>
    </div>
  </header>`;
}

const pageScripts = {
  home: ["home"],
  product: ["product-page"],
  ozel: ["products-data", "wizard-palettes", "wizard"],
};

function footer(page) {
  const current = (name) => (page === name ? ' aria-current="page"' : "");
  const scripts = ["amigura-config", "i18n", "app", ...(pageScripts[page] || []), "delight"];
  return `<footer class="site-footer">
    <div class="wrap site-footer__inner">
      <p class="site-footer__brand">Amigurum<span>İrem</span></p>
      <nav ${label("footer.socialNav")}>
        <ul class="site-footer__links">
          <li><a href="${Config.instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href="${Config.buildWhatsappLink()}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          <li>${phone.replace(' class="CLASS"', "")}</li>
          <li><a href="/#contact" data-contact-email ${text("footer.email")}</a></li>
        </ul>
      </nav>
      <nav ${label("footer.legalNav")}>
        <ul class="site-footer__links">
          <li><a href="/ozel-siparis"${current("ozel")} ${text("nav.custom")}</a></li>
          <li><a href="/kvkk-gizlilik"${current("kvkk")} ${text("footer.kvkk")}</a></li>
          <li><a href="/iade-sartlari"${current("iade")} ${text("footer.returns")}</a></li>
          <li><a href="/hak-sahipleri"${current("haklar")} ${text("footer.rights")}</a></li>
          <li><button type="button" class="sound-toggle" id="soundToggle" aria-pressed="false" ${text("sound.off")}</button></li>
        </ul>
      </nav>
      <p class="site-footer__copy">© <span ${text("footer.copy")}</span></p>
    </div>
  </footer>
  <div id="cookieRoot" hidden></div>

  ${scripts.map((name) => `<script src="/js/${name}.js" defer></script>`).join("\n  ")}`;
}

// ---- products
/**
 * @param {object} p resolved product
 * @param {{ eager?: boolean, heading?: string }} [options]
 */
function card(p, { eager = false, heading = "h3" } = {}) {
  const [w, h] = p.photos[0];
  return `<li class="card" data-group="${p.group}">
          <a href="${p.href}">
            <span class="card__ground g-${p.ground}"><img src="${photo(p, 1, "m")}" alt="" width="${w}" height="${h}" loading="${eager ? "eager" : "lazy"}" decoding="async"></span>
            <${heading} class="card__name" ${text(`products.${p.slug}.name`)}</${heading}>
            <span class="card__price" ${text(`products.${p.slug}.price`)}</span>
          </a>
        </li>`;
}

function filters() {
  const button = (key, name, pressed) =>
    `<button type="button" class="chip" data-filter="${key}" aria-pressed="${pressed}" ${text("filter." + name)}</button>`;
  return [button("", "all", true), ...Irem.Products.groups.map((g) => button(g, g, false))].join("\n          ");
}

/**
 * The toys standing along the bottom of the hero, left to right. No film or game
 * characters here. Phones show only the ones marked `small`.
 */
const LINEUP = [
  { slug: "fruitSet", src: "/assets/img/meyve-armut.webp", size: [661, 536], small: true },
  { slug: "nostalgicPhonePink" },
  { slug: "vegetableSet", src: "/assets/img/sebze-balkabagi.webp", size: [452, 454], small: true },
  { slug: "nostalgicPhoneBlue", small: true },
  { slug: "trexDinosaur", small: true },
  { slug: "fruitSet", src: "/assets/img/meyve-kiraz.webp", size: [394, 446] },
  { slug: "nostalgicPhoneOrange" },
];

function lineup() {
  return LINEUP.map(({ slug, src, size, small }) => {
    const p = products.find((item) => item.slug === slug);
    const [w, h] = size || p.photos[0];
    const medium = Math.round(w * Math.min(480 / w, 600 / h, 1));
    const image = src
      ? `src="${src}"`
      : `src="${photo(p, 1, "m")}" srcset="${photo(p, 1, "m")} ${medium}w, ${photo(p, 1)} ${w}w" sizes="(min-width: 900px) 18vw, 24vw"`;
    return `<li${small ? "" : ' class="lineup__wide"'}><a href="${p.href}"><img ${image} alt="${esc(p.name)}" data-i18n-alt="products.${slug}.name" width="${w}" height="${h}" loading="${small ? "eager" : "lazy"}" decoding="async"></a></li>`;
  }).join("\n          ");
}

function ogImage(name) {
  const file = `assets/og/${name}.jpg`;
  return `${origin}/${existsSync(path.join(root, file)) ? file : "assets/og-cover.jpg"}`;
}

const waLink = (message) => `${Config.buildWhatsappLink()}?text=${encodeURIComponent(message)}`;

function productPage(p) {
  const url = origin + p.href;
  const base = `products.${p.slug}`;
  const title = `${t(base + ".seoTitle")} | Amigurumirem`;
  const description = `${p.description} ${t(p.character ? "pdp.metaIndependent" : "pdp.metaSuffix")}`;
  const og = ogImage(p.url);
  const count = p.photos.length;
  const slides = p.photos
    .map(
      ([w, h], i) =>
        `<li><img src="${photo(p, i + 1)}" srcset="${photo(p, i + 1, "m")} ${Math.round(w * Math.min(480 / w, 600 / h, 1))}w, ${photo(p, i + 1)} ${w}w" sizes="(min-width: 900px) 34vw, 70vw" alt="${esc(t("pdp.alt", { name: p.name, n: i + 1 }))}" data-photo-alt="${i + 1}" width="${w}" height="${h}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></li>`
    )
    .join("\n            ");
  const thumbs =
    count > 1
      ? `
        <div class="gallery__thumbs">
            ${p.photos.map((_, i) => `<button type="button" class="g-${p.ground}" data-photo="${i}" aria-pressed="${i === 0}" aria-label="${esc(t("pdp.photo", { n: i + 1 }))}"><img src="${photo(p, i + 1, "s")}" alt="" width="64" height="64" loading="lazy" decoding="async"></button>`).join("\n            ")}
          </div>`
      : "";
  const fact = (key, valueKey) => `<div><dt ${text("pdp." + key)}</dt><dd ${text(valueKey)}</dd></div>`;
  const whatsapp = waLink(t("pdp.waMessage", { name: p.name, url }));
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      description: p.character ? description : p.description,
      image: [og, ...p.photos.map((_, i) => origin + photo(p, i + 1))],
      sku: p.url,
      brand: { "@type": "Brand", name: "Amigurumirem" },
      offers: {
        "@type": "Offer",
        url,
        price: String(priceOf(p)),
        priceCurrency: "TRY",
        seller: { "@type": "Organization", name: "Amigurumirem" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("pdp.breadcrumb"), item: origin + "/" },
        { "@type": "ListItem", position: 2, name: p.name, item: url },
      ],
    },
  ];

  return `<!DOCTYPE html>
<html lang="tr" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="product">
  <meta property="og:site_name" content="Amigurumirem">
  <meta property="og:locale" content="tr_TR">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${og}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  ${head()}
  ${jsonLd(data)}
</head>
<body data-page="product" data-product="${p.slug}">
  <a class="skip-link" href="#main" ${text("a11y.skip")}</a>
  ${header("product")}

  <main id="main" class="wrap product">
    <nav class="crumbs" ${label("pdp.crumbs")}>
      <ol>
        <li><a href="/#products" ${text("pdp.breadcrumb")}</a></li>
        <li><a href="/?kategori=${p.group}#products" ${text("filter." + p.group)}</a></li>
        <li aria-current="page" ${text(base + ".name")}</li>
      </ol>
    </nav>
    <div class="product__grid">
      <div class="gallery">
        <ul class="gallery__stage g-${p.ground}" id="galleryStage"${count > 1 ? ` tabindex="0" aria-label="${esc(t("pdp.photos", { name: p.name }))}"` : ""}>
            ${slides}
        </ul>${thumbs}
      </div>
      <div class="product__info">
        <h1 ${text(base + ".name")}</h1>
        <p class="product__price" ${text(base + ".price")}</p>
        <p class="product__desc" ${text(base + ".desc")}</p>${p.character ? `
        <p class="product__note"><span ${text("pdp.independent")}</span> <a href="/hak-sahipleri" ${text("pdp.independentLink")}</a></p>` : ""}
        <div class="product__buy" id="buy">
          <a class="btn btn--primary" href="${esc(p.instagramLink)}" target="_blank" rel="noopener noreferrer" ${text("pdp.instagram")}</a>
          <a class="btn btn--line" id="whatsappOrder" href="${esc(whatsapp)}" target="_blank" rel="noopener noreferrer" ${text("pdp.whatsapp")}</a>
          <label class="check"><input type="checkbox" id="giftWrap"> <span ${text("pdp.gift")}</span></label>
        </div>
        <button type="button" class="share" id="share" hidden>${icon('<path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8"/>')}<span id="shareText" role="status" ${text("pdp.share")}</span></button>
        <dl class="facts">
          ${fact("size", "pdp.sizeAsk")}
          ${p.material === "paper" ? fact("material", "pdp.paper") + "\n          " : ""}${fact("washing", base + ".careWash")}
        </dl>
        <p class="product__custom"><span ${text("pdp.customHint")}</span> <a href="/ozel-siparis?figur=${p.url}" ${text("pdp.customLink")}</a></p>
        <details class="product__returns">
          <summary ${text("pdp.returns")}</summary>
          <p ${text("pdp.returnsBody")}</p>
          <p><a href="/iade-sartlari" ${text("pdp.returnsLink")}</a></p>
        </details>
      </div>
    </div>
    <section class="section" aria-labelledby="similar-heading">
      <h2 id="similar-heading" ${text("pdp.similarTitle")}</h2>
      <ul class="grid">
        ${Irem.Products.getSimilar(p.id, 4).map((s) => card(s)).join("\n        ")}
      </ul>
    </section>
  </main>

  <div class="buybar" id="buybar" inert>
    <span class="buybar__name" ${text(base + ".name")}</span>
    <span class="buybar__price" ${text(base + ".price")}</span>
    <a class="btn btn--primary" href="${esc(p.instagramLink)}" target="_blank" rel="noopener noreferrer" ${text("pdp.order")}</a>
  </div>

  ${footer("product")}
</body>
</html>
`;
}

// ---- write
/** Fills <!-- name --> ... <!-- /name --> blocks and every data-i18n text in a page. */
function fill(html, blocks) {
  for (const [name, content] of Object.entries(blocks)) {
    const pattern = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`);
    if (!pattern.test(html)) throw new Error("Block not found: " + name);
    html = html.replace(pattern, (_, open, close) => `${open}\n  ${content}\n  ${close}`);
  }
  html = html.replace(/(<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)[^<]*/g, (_, tag, name, key) => tag + esc(t(key)));
  html = html.replace(
    /(<(\w+)\b[^>]*\sdata-i18n-html="([^"]+)"[^>]*>)[\s\S]*?(<!-- \/html --><\/\2>)/g,
    (_, tag, name, key, close) => `${tag}${t(key).replace(/ class="legal-content__notice"/g, "").replace(/\+90 534 017 52 72/g, "+90&nbsp;534&nbsp;017&nbsp;52&nbsp;72")}${close}`
  );
  const attribute = (source, target) => {
    html = html.replace(new RegExp(`<[^>]*\\s${source}="([^"]+)"[^>]*>`, "g"), (tag, key) => {
      const value = `${target}="${esc(t(key))}"`;
      const existing = new RegExp(`\\s${target}="[^"]*"`);
      return existing.test(tag) ? tag.replace(existing, () => " " + value) : tag.replace(/>$/, () => ` ${value}>`);
    });
  };
  attribute("data-i18n-aria", "aria-label");
  attribute("data-i18n-alt", "alt");
  attribute("data-i18n-placeholder", "placeholder");
  return html;
}

function setMeta(html, title, description) {
  return html
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/((?:name="description"|property="og:description") content=")[^"]*/g, (_, start) => start + esc(description))
    .replace(/(property="og:title" content=")[^"]*/g, (_, start) => start + esc(title));
}

const pages = {
  "index.html": { page: "home", meta: "home" },
  "ozel-siparis.html": { page: "ozel", meta: "ozel" },
  "kvkk-gizlilik.html": { page: "kvkk", meta: "kvkk" },
  "iade-sartlari.html": { page: "iade", meta: "iade" },
  "hak-sahipleri.html": { page: "haklar", meta: "haklar" },
  "tesekkur.html": { page: "tesekkur", meta: "thanks" },
  "urun.html": { page: "missing" },
  "404.html": { page: "missing" },
};

for (const [file, { page, meta }] of Object.entries(pages)) {
  const blocks = { head: head(), header: header(page), footer: footer(page) };
  if (page === "home") {
    blocks.lineup = lineup();
    blocks.filters = filters();
    blocks.products = products.map((p) => card(p)).join("\n        ");
    blocks.schema = jsonLd([
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Amigurumirem",
        url: origin + "/",
        logo: origin + "/apple-touch-icon.png",
        description: t("hero.subtitle"),
        telephone: Config.getBrandPhoneTel(),
        email: Config.brandEmail,
        sameAs: [Config.instagramUrl],
      },
      {
        // Google shows this name above the search result instead of the domain.
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Amigurumirem",
        alternateName: ["Amigurumi İrem", "amigurumirem.com.tr"],
        url: origin + "/",
        inLanguage: "tr",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: t("meta.homeTitle"),
        url: origin + "/",
        primaryImageOfPage: origin + "/assets/og-cover.jpg",
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: origin + p.href })),
      },
    ]);
  }
  let html = fill(read(file), blocks);
  if (meta) html = setMeta(html, t(`meta.${meta}Title`), t(`meta.${meta}Desc`, facts));
  writeFileSync(path.join(root, file), html);
}

const outDir = path.join(root, "urun");
mkdirSync(outDir, { recursive: true });
const wanted = new Set(products.map((p) => p.url + ".html"));
for (const name of readdirSync(outDir)) {
  if (name.endsWith(".html") && !wanted.has(name)) rmSync(path.join(outDir, name));
}
for (const p of products) writeFileSync(path.join(outDir, p.url + ".html"), productPage(p));

const urls = [
  { loc: "/", images: [] },
  { loc: "/ozel-siparis", images: [] },
  ...products.map((p) => ({ loc: p.href, images: p.photos.map((_, i) => photo(p, i + 1)) })),
  { loc: "/kvkk-gizlilik", images: [] },
  { loc: "/iade-sartlari", images: [] },
  { loc: "/hak-sahipleri", images: [] },
];
writeFileSync(
  path.join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map(
    ({ loc, images }) =>
      `  <url>\n    <loc>${origin}${loc}</loc>\n${images.map((src) => `    <image:image><image:loc>${origin}${src}</image:loc></image:image>\n`).join("")}  </url>`
  )
  .join("\n")}
</urlset>
`
);
console.log(`Built ${products.length} product pages, ${Object.keys(pages).length} site pages and sitemap.xml`);
