/**
 * Amigurumirem - Product catalog. Names, prices and texts live in js/locales/.
 *
 * url      page address: /urun/<url>
 * group    filter on the home page
 * ground   yarn colour behind the photo (.g-* in css/site.css)
 * photos   [width, height] of /assets/img/<url>-<n>.webp
 *          (-m: 600px card version, -s: thumbnail)
 *
 * The order here is the order on the home page.
 * After changing anything here run: npm run build
 */
(function (global) {
  "use strict";

  var catalog = [
    { id: 28, slug: "trexDinosaur", url: "dinozor-amigurumi", group: "hayvan", ground: "nane", photos: [[604, 1200], [835, 1200], [408, 1200]] },
    { id: 24, slug: "nostalgicPhonePink", url: "nostaljik-telefon-pembe", group: "dekor", ground: "limon", photos: [[878, 781]] },
    { id: 38, slug: "flowerDoll", url: "cicekli-bebek-amigurumi", group: "bebek", ground: "leylak", photos: [[518, 1200]] },
    { id: 41, slug: "snowman", url: "kardan-adam-amigurumi", group: "dekor", ground: "gok", photos: [[1000, 1161]] },
    { id: 53, slug: "unicornBag", url: "unicorn-canta", group: "canta", ground: "seftali", photos: [[831, 1200]] },
    { id: 33, slug: "deerToy", url: "geyik-amigurumi", group: "hayvan", ground: "nane", photos: [[674, 1200]] },
    { id: 29, slug: "stegosaurus", url: "stegosaurus-amigurumi", group: "hayvan", ground: "pembe", photos: [[1000, 530]] },
    { id: 44, slug: "lighthouse", url: "deniz-feneri-amigurumi", group: "dekor", ground: "limon", photos: [[518, 1200]] },
    { id: 26, slug: "fruitSet", url: "amigurumi-meyve-seti", group: "oyuncak", ground: "gok", photos: [[960, 797]] },
    { id: 21, slug: "crossbodyPaperBag", url: "kagit-ip-capraz-canta", group: "canta", ground: "leylak", photos: [[977, 939], [1000, 741], [1000, 688]], material: "paper" },
    { id: 39, slug: "braidedDoll", url: "orgulu-sacli-bebek-amigurumi", group: "bebek", ground: "nane", photos: [[488, 1200]] },
    { id: 31, slug: "robotToy", url: "robot-amigurumi", group: "oyuncak", ground: "limon", photos: [[612, 1028]] },
    { id: 23, slug: "nostalgicPhoneBlue", url: "nostaljik-telefon-mavi", group: "dekor", ground: "seftali", photos: [[803, 762]] },
    { id: 34, slug: "chickToy", url: "civciv-amigurumi", group: "hayvan", ground: "gok", photos: [[753, 1200]] },
    { id: 49, slug: "flowerBag", url: "cicekli-capraz-canta", group: "canta", ground: "pembe", photos: [[676, 925]] },
    { id: 46, slug: "butterflyPanel", url: "kelebek-punch-pano", group: "dekor", ground: "nane", photos: [[1000, 1037]] },
    { id: 36, slug: "bunnyToy", url: "tavsan-amigurumi", group: "hayvan", ground: "leylak", photos: [[655, 1200]] },
    { id: 42, slug: "burgerSet", url: "hamburger-tost-seti-amigurumi", group: "oyuncak", ground: "nane", photos: [[1000, 769]] },
    { id: 45, slug: "foxPanel", url: "tilki-punch-pano", group: "dekor", ground: "seftali", photos: [[1000, 1048]] },
    { id: 30, slug: "triceratops", url: "triceratops-amigurumi", group: "hayvan", ground: "gok", photos: [[939, 544]] },
    { id: 43, slug: "christmasTree", url: "yilbasi-agaci-amigurumi", group: "dekor", ground: "pembe", photos: [[580, 1200]] },
    { id: 32, slug: "butterflyToy", url: "kelebek-amigurumi", group: "hayvan", ground: "limon", photos: [[1000, 1073]] },
    { id: 22, slug: "lavenderClutch", url: "kagit-ip-kol-cantasi-eflatun", group: "canta", ground: "nane", photos: [[954, 556], [858, 733]], material: "paper" },
    { id: 27, slug: "vegetableSet", url: "amigurumi-sebze-seti", group: "oyuncak", ground: "seftali", photos: [[990, 912]] },
    { id: 37, slug: "spaceSet", url: "uzay-seti-amigurumi", group: "oyuncak", ground: "leylak", photos: [[1000, 539]] },
    { id: 50, slug: "bearBag", url: "ayicikli-canta", group: "canta", ground: "gok", photos: [[602, 1200]] },
    { id: 40, slug: "curlyDoll", url: "kivircik-sacli-bebek-amigurumi", group: "bebek", ground: "limon", photos: [[447, 1200]] },
    { id: 25, slug: "nostalgicPhoneOrange", url: "nostaljik-telefon-turuncu", group: "dekor", ground: "pembe", photos: [[899, 691]] },
    { id: 35, slug: "catToy", url: "kedi-amigurumi", group: "hayvan", ground: "seftali", photos: [[478, 1200]] },
    { id: 48, slug: "pencilCase", url: "kalem-seklinde-kalemlik", group: "dekor", ground: "nane", photos: [[1000, 520]] },
    { id: 51, slug: "paperShoulderBag", url: "kagit-ip-buyuk-kol-cantasi", group: "canta", ground: "leylak", photos: [[1000, 762]], material: "paper" },
    { id: 47, slug: "ladybugKeychain", url: "ugur-bocegi-anahtarlik", group: "dekor", ground: "gok", photos: [[1000, 733]] },
    { id: 52, slug: "stoneClutch", url: "tasli-kagit-ip-portfoy-canta", group: "canta", ground: "pembe", photos: [[1000, 683]], material: "paper" },
  ];

  var groups = ["hayvan", "bebek", "oyuncak", "canta", "dekor"];

  function t(key) {
    return global.Irem && global.Irem.I18n ? global.Irem.I18n.t(key) : key;
  }

  /**
   * @param {{ url: string }} item
   * @param {number} n photo number, from 1
   * @param {"" | "m" | "s"} [size]
   */
  function photoUrl(item, n, size) {
    return "/assets/img/" + item.url + "-" + n + (size ? "-" + size : "") + ".webp";
  }

  /**
   * @param {typeof catalog[0]} item
   */
  function resolve(item) {
    var base = "products." + item.slug;
    var config = global.Amigura && global.Amigura.Config;
    return {
      id: item.id,
      slug: item.slug,
      url: item.url,
      href: "/urun/" + item.url,
      group: item.group,
      ground: item.ground,
      photos: item.photos,
      material: item.material || "",
      instagramLink: config ? config.getInstagramLink(item.slug) : "",
      name: t(base + ".name"),
      price: t(base + ".price"),
      description: t(base + ".desc"),
      washing: t(base + ".careWash"),
    };
  }

  function getAll() {
    return catalog.map(resolve);
  }

  /**
   * @param {number} id
   */
  function getById(id) {
    var item = catalog.find(function (p) {
      return p.id === id;
    });
    return item ? resolve(item) : null;
  }

  /**
   * Same group first, then the products that follow in the catalog.
   * @param {number} id
   * @param {number} limit
   */
  function getSimilar(id, limit) {
    var at = catalog.findIndex(function (p) {
      return p.id === id;
    });
    if (at < 0) return [];
    var rest = catalog.slice(at + 1).concat(catalog.slice(0, at));
    var same = rest.filter(function (p) {
      return p.group === catalog[at].group;
    });
    var others = rest.filter(function (p) {
      return p.group !== catalog[at].group;
    });
    return same.concat(others).slice(0, limit).map(resolve);
  }

  function getFigureSlugs() {
    return catalog.map(function (p) {
      return p.slug;
    });
  }

  global.Irem = global.Irem || {};
  global.Irem.Products = {
    catalog: catalog,
    groups: groups,
    photoUrl: photoUrl,
    getAll: getAll,
    getById: getById,
    getSimilar: getSimilar,
    getFigureSlugs: getFigureSlugs,
  };
})(typeof window !== "undefined" ? window : globalThis);
