/**
 * Amigurumirem - Product catalog. Names, prices and texts live in js/locales/.
 *
 * url      page address: /urun/<url>
 * group    filter on the home page
 * ground   yarn colour behind the photo (.g-* in css/site.css)
 * photos   [width, height] of /assets/img/<url>-<n>.webp
 *          (-m: 600px card version, -s: thumbnail)
 *
 * character  a film or game character: the page says it is not an official product
 *
 * The order here is the order on the home page.
 * After changing anything here run: npm run build
 */
(function (global) {
  "use strict";

  var catalog = [
    { id: 28, slug: "trexDinosaur", url: "dinozor-amigurumi", group: "oyuncak", ground: "nane", photos: [[604, 1200], [835, 1200], [408, 1200]] },
    { id: 24, slug: "nostalgicPhonePink", url: "nostaljik-telefon-pembe", group: "canta", ground: "limon", photos: [[878, 781]] },
    { id: 21, slug: "crossbodyPaperBag", url: "kagit-ip-capraz-canta", group: "canta", ground: "leylak", photos: [[977, 939], [1000, 741], [1000, 688]], material: "paper" },
    { id: 26, slug: "fruitSet", url: "amigurumi-meyve-seti", group: "oyuncak", ground: "gok", photos: [[960, 797]] },
    { id: 23, slug: "nostalgicPhoneBlue", url: "nostaljik-telefon-mavi", group: "canta", ground: "seftali", photos: [[803, 762]] },
    { id: 22, slug: "lavenderClutch", url: "kagit-ip-kol-cantasi-eflatun", group: "canta", ground: "nane", photos: [[954, 556], [858, 733]], material: "paper" },
    { id: 27, slug: "vegetableSet", url: "amigurumi-sebze-seti", group: "oyuncak", ground: "seftali", photos: [[990, 912]] },
    { id: 25, slug: "nostalgicPhoneOrange", url: "nostaljik-telefon-turuncu", group: "canta", ground: "pembe", photos: [[899, 691]] },
    { id: 1, slug: "barbie", url: "barbie-amigurumi", group: "film", ground: "nane", photos: [[476, 1200], [498, 1200]], character: true },
    { id: 2, slug: "elsa", url: "elsa-amigurumi", group: "film", ground: "pembe", photos: [[653, 1200], [631, 1200], [718, 1200]], character: true },
    { id: 3, slug: "olaf", url: "olaf-amigurumi", group: "film", ground: "gok", photos: [[637, 1200], [643, 1200], [513, 1200]], character: true },
    { id: 4, slug: "moana", url: "moana-amigurumi", group: "film", ground: "limon", photos: [[702, 1200], [686, 1200]], character: true },
    { id: 5, slug: "maui", url: "maui-amigurumi", group: "film", ground: "leylak", photos: [[762, 1053], [840, 994]], character: true },
    { id: 6, slug: "harryPotter", url: "harry-potter-amigurumi", group: "potter", ground: "seftali", photos: [[336, 849]], character: true },
    { id: 7, slug: "hermione", url: "hermione-granger-amigurumi", group: "potter", ground: "nane", photos: [[418, 797]], character: true },
    { id: 8, slug: "malefiz", url: "malefiz-amigurumi", group: "film", ground: "pembe", photos: [[360, 828]], character: true },
    { id: 9, slug: "ronald", url: "ron-weasley-amigurumi", group: "potter", ground: "gok", photos: [[300, 789]], character: true },
    { id: 10, slug: "wednesday", url: "wednesday-amigurumi", group: "wednesday", ground: "limon", photos: [[690, 1200], [643, 1200]], character: true },
    { id: 11, slug: "thing", url: "thing-el-amigurumi", group: "wednesday", ground: "leylak", photos: [[781, 1057], [803, 1176], [821, 1014]], character: true },
    { id: 12, slug: "pugsleyAddams", url: "pugsley-addams-amigurumi", group: "wednesday", ground: "seftali", photos: [[538, 1200], [495, 1200], [435, 1200]], character: true },
    { id: 13, slug: "enidSinclair", url: "enid-sinclair-amigurumi", group: "wednesday", ground: "nane", photos: [[599, 1200], [603, 1200]], character: true },
    { id: 14, slug: "kuromi", url: "kuromi-amigurumi", group: "sanrio", ground: "pembe", photos: [[800, 1200], [608, 1200], [816, 1200]], character: true },
    { id: 15, slug: "myMelody", url: "my-melody-amigurumi", group: "sanrio", ground: "gok", photos: [[563, 1200], [537, 1200], [605, 1200]], character: true },
    { id: 16, slug: "sonicBlue", url: "sonic-amigurumi", group: "sonic", ground: "limon", photos: [[594, 1200], [571, 1200], [627, 1200]], character: true },
    { id: 17, slug: "sonicRed", url: "knuckles-amigurumi", group: "sonic", ground: "leylak", photos: [[732, 1200], [723, 1200], [833, 944]], character: true },
    { id: 18, slug: "sonicBlack", url: "shadow-amigurumi", group: "sonic", ground: "seftali", photos: [[557, 1200], [688, 1200]], character: true },
    { id: 19, slug: "tails", url: "tails-amigurumi", group: "sonic", ground: "gok", photos: [[612, 1200], [477, 1200], [545, 1200], [555, 1200]], character: true },
    { id: 20, slug: "lolSurpriseDoll", url: "lol-bebek-amigurumi", group: "film", ground: "limon", photos: [[507, 1200], [451, 1200], [531, 1200]], character: true },
  ];

  var groups = ["oyuncak", "canta", "film", "potter", "wednesday", "sonic", "sanrio"];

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
      character: item.character === true,
      instagramLink: config ? config.getInstagramLink(item.slug) : "",
      name: t(base + ".name"),
      price: t(base + ".price"),
      description: t(base + ".desc"),
      size: t(base + ".careSize"),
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
