/**
 * Color palettes for the bespoke order wizard.
 */
(function (global) {
  "use strict";

  /** @type {{ hex: string, nameKey: string }[]} */
  var DEFAULT_PALETTE = [
    { hex: "#E8B89A", nameKey: "palette.peach" },
    { hex: "#9BB89A", nameKey: "palette.sage" },
    { hex: "#C9A227", nameKey: "palette.gold" },
    { hex: "#F5E6D3", nameKey: "palette.cream" },
    { hex: "#8B9DC3", nameKey: "palette.blue" },
    { hex: "#D4A5A5", nameKey: "palette.rose" },
    { hex: "#3D4450", nameKey: "palette.charcoal" },
    { hex: "#FFFFFF", nameKey: "palette.white" },
  ];

  /** @type {Record<string, { hex: string, nameKey: string }[]>} */
  var FIGURE_PALETTES = {
    crossbodyPaperBag: [
      { hex: "#C4A77D", nameKey: "palette.fig.crossbodyPaperBag.kraft" },
      { hex: "#F5E6D3", nameKey: "palette.fig.crossbodyPaperBag.cream" },
      { hex: "#6D4C41", nameKey: "palette.fig.crossbodyPaperBag.strap" },
      { hex: "#1A1A1A", nameKey: "palette.fig.crossbodyPaperBag.black" },
    ],
    lavenderClutch: [
      { hex: "#B39DDB", nameKey: "palette.fig.lavenderClutch.lavender" },
      { hex: "#CE93D8", nameKey: "palette.fig.lavenderClutch.lilac" },
      { hex: "#B0BEC5", nameKey: "palette.fig.lavenderClutch.silver" },
      { hex: "#FFF8E7", nameKey: "palette.fig.lavenderClutch.cream" },
    ],
    nostalgicPhoneBlue: [
      { hex: "#4A6FA5", nameKey: "palette.fig.nostalgicPhoneBlue.body" },
      { hex: "#F5F0DC", nameKey: "palette.fig.nostalgicPhoneBlue.dial" },
      { hex: "#C62828", nameKey: "palette.fig.nostalgicPhoneBlue.accent" },
      { hex: "#1A1A1A", nameKey: "palette.fig.nostalgicPhoneBlue.black" },
    ],
    nostalgicPhonePink: [
      { hex: "#F48FB1", nameKey: "palette.fig.nostalgicPhonePink.body" },
      { hex: "#F5F0DC", nameKey: "palette.fig.nostalgicPhonePink.dial" },
      { hex: "#C62828", nameKey: "palette.fig.nostalgicPhonePink.accent" },
      { hex: "#FFFFFF", nameKey: "palette.fig.nostalgicPhonePink.white" },
    ],
    nostalgicPhoneOrange: [
      { hex: "#FF9800", nameKey: "palette.fig.nostalgicPhoneOrange.body" },
      { hex: "#F5F0DC", nameKey: "palette.fig.nostalgicPhoneOrange.dial" },
      { hex: "#6D4C41", nameKey: "palette.fig.nostalgicPhoneOrange.brown" },
      { hex: "#1A1A1A", nameKey: "palette.fig.nostalgicPhoneOrange.black" },
    ],
    fruitSet: [
      { hex: "#D32F2F", nameKey: "palette.fig.fruitSet.apple" },
      { hex: "#FFEB3B", nameKey: "palette.fig.fruitSet.banana" },
      { hex: "#7B1FA2", nameKey: "palette.fig.fruitSet.grape" },
      { hex: "#43A047", nameKey: "palette.fig.fruitSet.leaf" },
      { hex: "#FF9800", nameKey: "palette.fig.fruitSet.orange" },
    ],
    vegetableSet: [
      { hex: "#E53935", nameKey: "palette.fig.vegetableSet.tomato" },
      { hex: "#FB8C00", nameKey: "palette.fig.vegetableSet.carrot" },
      { hex: "#558B2F", nameKey: "palette.fig.vegetableSet.broccoli" },
      { hex: "#4A148C", nameKey: "palette.fig.vegetableSet.eggplant" },
      { hex: "#FDD835", nameKey: "palette.fig.vegetableSet.corn" },
    ],
    trexDinosaur: [
      { hex: "#2E7D32", nameKey: "palette.fig.trexDinosaur.green" },
      { hex: "#A5D6A7", nameKey: "palette.fig.trexDinosaur.belly" },
      { hex: "#FFFFFF", nameKey: "palette.fig.trexDinosaur.teeth" },
      { hex: "#1A1A1A", nameKey: "palette.fig.trexDinosaur.eyes" },
      { hex: "#E53935", nameKey: "palette.fig.trexDinosaur.tongue" },
    ],
    stegosaurus: [
      { hex: "#A9C23F", nameKey: "palette.fig.stegosaurus.body" },
      { hex: "#3E8E1E", nameKey: "palette.fig.stegosaurus.plates" },
      { hex: "#1A1A1A", nameKey: "palette.fig.stegosaurus.eyes" },
    ],
    triceratops: [
      { hex: "#CDB78F", nameKey: "palette.fig.triceratops.body" },
      { hex: "#D3603A", nameKey: "palette.fig.triceratops.frill" },
      { hex: "#FFFFFF", nameKey: "palette.fig.triceratops.horns" },
      { hex: "#1A1A1A", nameKey: "palette.fig.triceratops.eyes" },
    ],
    robotToy: [
      { hex: "#6F7480", nameKey: "palette.fig.robotToy.body" },
      { hex: "#1F3FA8", nameKey: "palette.fig.robotToy.hands" },
      { hex: "#B5DE5B", nameKey: "palette.fig.robotToy.stripes" },
      { hex: "#E0A800", nameKey: "palette.fig.robotToy.legs" },
      { hex: "#A5DDE2", nameKey: "palette.fig.robotToy.antenna" },
    ],
    butterflyToy: [
      { hex: "#6A35A8", nameKey: "palette.fig.butterflyToy.wings" },
      { hex: "#D81B7A", nameKey: "palette.fig.butterflyToy.lower" },
      { hex: "#E9E3D8", nameKey: "palette.fig.butterflyToy.body" },
      { hex: "#6B7391", nameKey: "palette.fig.butterflyToy.stripes" },
    ],
    deerToy: [
      { hex: "#E3D3AE", nameKey: "palette.fig.deerToy.body" },
      { hex: "#7A4A30", nameKey: "palette.fig.deerToy.antlers" },
      { hex: "#E02020", nameKey: "palette.fig.deerToy.scarf" },
    ],
    chickToy: [
      { hex: "#F3B04A", nameKey: "palette.fig.chickToy.body" },
      { hex: "#E8614F", nameKey: "palette.fig.chickToy.feet" },
      { hex: "#B9D3E8", nameKey: "palette.fig.chickToy.ribbon" },
    ],
    catToy: [
      { hex: "#DDD3C3", nameKey: "palette.fig.catToy.body" },
      { hex: "#5FB8B8", nameKey: "palette.fig.catToy.collar" },
      { hex: "#C9A21A", nameKey: "palette.fig.catToy.tag" },
      { hex: "#1A1A1A", nameKey: "palette.fig.catToy.face" },
    ],
    bunnyToy: [
      { hex: "#F4F2EC", nameKey: "palette.fig.bunnyToy.body" },
      { hex: "#F0B5B5", nameKey: "palette.fig.bunnyToy.overalls" },
      { hex: "#5F7885", nameKey: "palette.fig.bunnyToy.flower" },
    ],
    spaceSet: [
      { hex: "#EE6F63", nameKey: "palette.fig.spaceSet.rocket" },
      { hex: "#56BFC9", nameKey: "palette.fig.spaceSet.ship" },
      { hex: "#8C8C84", nameKey: "palette.fig.spaceSet.grey" },
      { hex: "#F2CB45", nameKey: "palette.fig.spaceSet.legs" },
      { hex: "#FFFFFF", nameKey: "palette.fig.spaceSet.suit" },
    ],
    flowerDoll: [
      { hex: "#F0E08A", nameKey: "palette.fig.flowerDoll.hair" },
      { hex: "#EB6A1E", nameKey: "palette.fig.flowerDoll.petals" },
      { hex: "#2AA79B", nameKey: "palette.fig.flowerDoll.skirt" },
      { hex: "#7A5442", nameKey: "palette.fig.flowerDoll.top" },
    ],
    braidedDoll: [
      { hex: "#8A5230", nameKey: "palette.fig.braidedDoll.hair" },
      { hex: "#CF2F82", nameKey: "palette.fig.braidedDoll.top" },
      { hex: "#EFEBD9", nameKey: "palette.fig.braidedDoll.hat" },
      { hex: "#7D808C", nameKey: "palette.fig.braidedDoll.skirt" },
    ],
    curlyDoll: [
      { hex: "#8A5530", nameKey: "palette.fig.curlyDoll.hair" },
      { hex: "#2459D6", nameKey: "palette.fig.curlyDoll.overalls" },
      { hex: "#DCE6E6", nameKey: "palette.fig.curlyDoll.jumper" },
      { hex: "#7A5442", nameKey: "palette.fig.curlyDoll.shoes" },
    ],
    snowman: [
      { hex: "#F4F1EA", nameKey: "palette.fig.snowman.body" },
      { hex: "#D51F1F", nameKey: "palette.fig.snowman.hat" },
      { hex: "#E58A1F", nameKey: "palette.fig.snowman.nose" },
      { hex: "#7A5442", nameKey: "palette.fig.snowman.arms" },
    ],
    burgerSet: [
      { hex: "#C98A1E", nameKey: "palette.fig.burgerSet.bun" },
      { hex: "#F2B705", nameKey: "palette.fig.burgerSet.cheese" },
      { hex: "#5F4334", nameKey: "palette.fig.burgerSet.patty" },
      { hex: "#A8DB82", nameKey: "palette.fig.burgerSet.lettuce" },
      { hex: "#C22032", nameKey: "palette.fig.burgerSet.tomato" },
    ],
    christmasTree: [
      { hex: "#4C9A24", nameKey: "palette.fig.christmasTree.tree" },
      { hex: "#FFFFFF", nameKey: "palette.fig.christmasTree.snow" },
      { hex: "#F5E08A", nameKey: "palette.fig.christmasTree.star" },
      { hex: "#7A5442", nameKey: "palette.fig.christmasTree.trunk" },
    ],
    lighthouse: [
      { hex: "#C01C28", nameKey: "palette.fig.lighthouse.red" },
      { hex: "#FFFFFF", nameKey: "palette.fig.lighthouse.white" },
      { hex: "#35B5BD", nameKey: "palette.fig.lighthouse.sea" },
      { hex: "#8A929A", nameKey: "palette.fig.lighthouse.rock" },
      { hex: "#C9A227", nameKey: "palette.fig.lighthouse.light" },
    ],
    foxPanel: [
      { hex: "#A8431F", nameKey: "palette.fig.foxPanel.fox" },
      { hex: "#8F8FC9", nameKey: "palette.fig.foxPanel.ground" },
      { hex: "#F1E3C0", nameKey: "palette.fig.foxPanel.cheeks" },
      { hex: "#1A1A1A", nameKey: "palette.fig.foxPanel.black" },
    ],
    butterflyPanel: [
      { hex: "#F2C6B4", nameKey: "palette.fig.butterflyPanel.ground" },
      { hex: "#2FC0B5", nameKey: "palette.fig.butterflyPanel.teal" },
      { hex: "#EE6A35", nameKey: "palette.fig.butterflyPanel.orange" },
      { hex: "#A9B95A", nameKey: "palette.fig.butterflyPanel.green" },
      { hex: "#2B2A3C", nameKey: "palette.fig.butterflyPanel.navy" },
    ],
    ladybugKeychain: [
      { hex: "#CF2020", nameKey: "palette.fig.ladybugKeychain.body" },
      { hex: "#1A1A1A", nameKey: "palette.fig.ladybugKeychain.spots" },
    ],
    pencilCase: [
      { hex: "#4DB5C8", nameKey: "palette.fig.pencilCase.blue" },
      { hex: "#F2B6CC", nameKey: "palette.fig.pencilCase.pink" },
      { hex: "#F3E35C", nameKey: "palette.fig.pencilCase.yellow" },
    ],
    flowerBag: [
      { hex: "#E4DFD3", nameKey: "palette.fig.flowerBag.body" },
      { hex: "#D0408A", nameKey: "palette.fig.flowerBag.rose" },
      { hex: "#EFC91F", nameKey: "palette.fig.flowerBag.yellow" },
      { hex: "#6F4BB0", nameKey: "palette.fig.flowerBag.purple" },
      { hex: "#3C8F2B", nameKey: "palette.fig.flowerBag.leaf" },
    ],
    bearBag: [
      { hex: "#C9A878", nameKey: "palette.fig.bearBag.body" },
      { hex: "#F0A6C4", nameKey: "palette.fig.bearBag.bow" },
      { hex: "#EADCC0", nameKey: "palette.fig.bearBag.muzzle" },
      { hex: "#7A4A30", nameKey: "palette.fig.bearBag.nose" },
    ],
    paperShoulderBag: [
      { hex: "#C8A96E", nameKey: "palette.fig.paperShoulderBag.kraft" },
      { hex: "#C4623F", nameKey: "palette.fig.paperShoulderBag.lining" },
    ],
    stoneClutch: [
      { hex: "#C2A269", nameKey: "palette.fig.stoneClutch.kraft" },
      { hex: "#D9B23A", nameKey: "palette.fig.stoneClutch.stone" },
    ],
    unicornBag: [
      { hex: "#F1EEE6", nameKey: "palette.fig.unicornBag.body" },
      { hex: "#EDB41C", nameKey: "palette.fig.unicornBag.horn" },
      { hex: "#D42A78", nameKey: "palette.fig.unicornBag.rose" },
      { hex: "#B49BD6", nameKey: "palette.fig.unicornBag.lilac" },
      { hex: "#C9D62B", nameKey: "palette.fig.unicornBag.lime" },
    ],
  };

  /**
   * @param {string | null} figureKey
   * @returns {{ hex: string, nameKey: string }[]}
   */
  function getPaletteForFigure(figureKey) {
    if (figureKey && FIGURE_PALETTES[figureKey]) {
      return FIGURE_PALETTES[figureKey];
    }
    return DEFAULT_PALETTE;
  }

  /**
   * @param {string | null} figureKey
   * @returns {boolean}
   */
  function hasCharacterPalette(figureKey) {
    return !!(figureKey && FIGURE_PALETTES[figureKey]);
  }

  global.Irem = global.Irem || {};
  global.Irem.WizardPalettes = {
    default: DEFAULT_PALETTE,
    figures: FIGURE_PALETTES,
    getForFigure: getPaletteForFigure,
    hasCharacterPalette: hasCharacterPalette,
  };
})(typeof window !== "undefined" ? window : globalThis);
