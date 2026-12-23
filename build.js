// Puts each page's styles and scripts into the page, so a browser can never mix an old page with new files.
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const read = (file) => fs.readFileSync(path.join(root, file), "utf8").replaceAll("\r\n", "\n");

function buildPage(page) {
  return read(page)
    .replace(/ *<link rel="stylesheet" href="([^"]+)" \/>\n/g, (tag, file) => "<style>\n" + read(file).replaceAll("../../assets/", "assets/") + "</style>\n")
    // These tags stand at the end of the body, so running them there is the same as "defer".
    .replace(/(?: *<script src="[^"]+" defer><\/script>\n)+/, (tags) => {
      const files = [...tags.matchAll(/src="([^"]+)"/g)].map((match) => read(match[1]));
      return "<script>\n" + files.join("\n") + "</script>\n";
    });
}

if (require.main === module) {
  fs.mkdirSync(path.join(root, "dist"), { recursive: true });
  for (const page of ["index.html", "about.html", "services.html"]) fs.writeFileSync(path.join(root, "dist", page), buildPage(page));
  fs.cpSync(path.join(root, "assets"), path.join(root, "dist", "assets"), { recursive: true });
}

module.exports = { buildPage };
