const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
// Compare against real file names: GitHub Pages is case-sensitive, Windows is not.
const files = fs.readdirSync(root, { recursive: true }).map((f) => f.split(path.sep).join("/"));
const pages = files.filter((f) => /^[^/]+\.html$/.test(f));
const html = Object.fromEntries(pages.map((p) => [p, fs.readFileSync(path.join(root, p), "utf8")]));

for (const page of pages) {
  test(`${page}: every local link and file exists`, () => {
    for (const [, url] of html[page].matchAll(/\s(?:href|src)="([^"]*)"/g)) {
      if (/^https:/.test(url) || url === "#") continue;
      const [file, id] = url.split("#");
      assert.ok(!file || files.includes(file), `missing file: ${url}`);
      if (id) assert.ok(html[file || page].includes(`id="${id}"`), `missing id: ${url}`);
    }
  });

  test(`${page}: ids are unique`, () => {
    const ids = [...html[page].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.deepStrictEqual(ids.filter((id, i) => ids.indexOf(id) !== i), []);
  });
}
