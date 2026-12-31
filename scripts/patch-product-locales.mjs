/**
 * Patch tr.js / en.js with generated product catalog locales
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const generated = JSON.parse(
  fs.readFileSync(path.join(__dirname, "product-locales.generated.json"), "utf8")
);



function patchFile(filename, productsBlock, wizardBlock) {
  let src = fs.readFileSync(path.join(ROOT, "js", "locales", filename), "utf8");

  src = src.replace(/  "products": \{[\s\S]*?\n  \},\n  "product":/, productsBlock + ',\n  "product":');


  src = src.replace(
    /"figureGroup": "Figr tipi",\n    "harryPotter":[\s\S]*?"ronald": "[^"]*"/,
    `"figureGroup": "Figr tipi",\n${wizardBlock}`
  );

  if (filename === "en.js") {
    src = src.replace(/"figureGroup": "Figure type",\n    "harryPotter":[\s\S]*?"ronald": "[^"]*"/, 
      `"figureGroup": "Figure type",\n${wizardBlock}`);
  }

  fs.writeFileSync(path.join(ROOT, "js", "locales", filename), src, "utf8");
  console.log("Patched", filename);
}

const productsTr = `  "products": {\n    "sectionLabel": "rn koleksiyonu",\n    "eyebrow": "Koleksiyon",\n    "title": "zenle rlen Paralar",\n    "lead": ${JSON.stringify(REVIEWS_TR.lead)},\n${generated.productsTr}\n  }`;

const productsEn = `  "products": {\n    "sectionLabel": "Product collection",\n    "eyebrow": "Collection",\n    "title": "Carefully Crocheted Pieces",\n    "lead": ${JSON.stringify(REVIEWS_EN.lead)},\n${generated.productsEn}\n  }`;

patchFile("tr.js", productsTr, generated.wizardTr);
patchFile("en.js", productsEn, generated.wizardEn);
