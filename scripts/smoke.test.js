/* TypeStorm · scripts/smoke.test.js
   冒烟测试：校验关键文件存在、构建产物可生成、JS 语法合法。 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

let failed = 0;
function check(name, cond, detail) {
  if (cond) {
    console.log("  ✓ " + name);
  } else {
    failed++;
    console.error("  ✗ " + name + "  " + (detail || ""));
  }
}

console.log("TypeStorm smoke tests");

// 1. 关键源文件存在
["index.html", "css/styles.css", "js/app.js", "js/words.js", "js/quotes.js", "package.json", "LICENSE", "assets/logo.svg"]
  .forEach((f) => check("存在 " + f, fs.existsSync(path.join(root, f))));

// 2. JS 语法检查（node --check）
["js/app.js", "js/words.js", "js/quotes.js", "scripts/serve.js", "scripts/build.js"]
  .forEach((f) => {
    try {
      execFileSync(process.execPath, ["--check", path.join(root, f)], { stdio: "pipe" });
      check("语法合法 " + f, true);
    } catch (e) {
      check("语法合法 " + f, false, String(e.message || e));
    }
  });

// 3. 构建产物可生成
try {
  execFileSync(process.execPath, [path.join(root, "scripts/build.js")], { stdio: "pipe" });
  const out = path.join(root, "dist", "TypeStorm.html");
  check("构建产物 dist/TypeStorm.html", fs.existsSync(out) && fs.statSync(out).size > 20_000);
} catch (e) {
  check("构建产物 dist/TypeStorm.html", false, String(e.message || e));
}

// 4. 内联产物包含关键标记
const bundled = fs.existsSync(path.join(root, "dist", "TypeStorm.html"))
  ? fs.readFileSync(path.join(root, "dist", "TypeStorm.html"), "utf-8")
  : "";
check("产物含 CSS 标记", bundled.includes("TypeStorm · styles.css"));
check("产物含 WPM 逻辑", bundled.includes("liveWpm"));
check("产物含单词库", bundled.includes("TYPESTORM_WORDS"));

console.log(failed === 0 ? "\nAll tests passed ✅" : "\n" + failed + " test(s) failed ❌");
process.exit(failed === 0 ? 0 : 1);