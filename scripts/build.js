/* TypeStorm · scripts/build.js
   一键打包：将 index.html + css + js 内联为单个可离线分发的 HTML。
   产物输出到 dist/TypeStorm.html。 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf-8");
}

function build() {
  let html = read("index.html");

  const css = read("css/styles.css");
  const wordsJs = read("js/words.js");
  const quotesJs = read("js/quotes.js");
  const appJs = read("js/app.js");
  const logo = read("assets/logo.svg");

  // 内联 CSS
  html = html.replace(
    /<link rel="stylesheet" href="css\/styles\.css" \/>/,
    "<style>\n" + css + "\n</style>"
  );
  // 内联 JS
  html = html.replace(
    /<script src="js\/words\.js"><\/script>\s*<script src="js\/quotes\.js"><\/script>\s*<script src="js\/app\.js"><\/script>/,
    "<script>\n" + wordsJs + "\n" + quotesJs + "\n" + appJs + "\n</script>"
  );
  // 内联 Logo（data URI）
  const logoDataUri = "data:image/svg+xml;base64," + Buffer.from(logo).toString("base64");
  html = html.replace(/assets\/logo\.svg/g, logoDataUri);

  if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });
  const out = path.join(distDir, "TypeStorm.html");
  fs.writeFileSync(out, html, "utf-8");
  console.log("Build OK -> " + out + " (" + (fs.statSync(out).size / 1024).toFixed(1) + " KB)");
}

build();