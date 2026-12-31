// Puts one content hash (?v=...) on every css/js link in the HTML pages, so
// returning visitors get new prices and code right after a deploy.
// Runs automatically before "firebase deploy" (see firebase.json > predeploy).
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const assets = ["css", "js", "js/locales"]
  .flatMap((dir) => readdirSync(path.join(root, dir)).map((name) => dir + "/" + name))
  .filter((file) => /\.(css|js)$/.test(file))
  .sort();

const hash = createHash("sha256");
for (const file of assets) {
  // Ignore line endings: Windows and Linux checkouts must give the same version.
  hash.update(file).update(readFileSync(path.join(root, file), "utf8").replace(/\r\n/g, "\n"));
}
const version = hash.digest("hex").slice(0, 10);

const pages = ["", "urun/"].flatMap((dir) => readdirSync(path.join(root, dir)).map((name) => dir + name));
for (const page of pages.filter((name) => name.endsWith(".html"))) {
  const file = path.join(root, page);
  const before = readFileSync(file, "utf8");
  const after = before.replace(
    /((?:href|src)="\/?(?:css|js)\/[^"?]+\.(?:css|js))(?:\?v=[^"]*)?"/g,
    `$1?v=${version}"`
  );
  if (after !== before) writeFileSync(file, after);
}
console.log("Asset version: " + version);
