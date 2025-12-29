const nunjucks = require("nunjucks");
const fs = require("fs");
const path = require("path");

nunjucks.configure("src/templates", { autoescape: true });

const pages = ["index", "about", "contact"];

if (!fs.existsSync("dist")) {
  fs.mkdirSync("dist");
}

pages.forEach(page => {
  const html = nunjucks.render(`${page}.njk`);
  fs.writeFileSync(path.join("dist", `${page}.html`), html);
});

console.log("✔ Pages generated");
