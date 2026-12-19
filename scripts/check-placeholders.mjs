// Lists every todo(...) placeholder left in the site's content and in
// index.html, so nothing half-finished goes live by accident.
//   npm run check:placeholders            -> prints the list
//   npm run check:placeholders -- --strict -> also fails if any are left
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const files = ["src/content/profile.js", "index.html"];
const found = [];

for (const file of files) {
  const lines = readFileSync(fileURLToPath(new URL(file, root)), "utf8").split("\n");
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*\*)/.test(line) && !line.includes("TODO(Arun)")) return;
    const call = line.match(/todo\(\s*(["`])((?:(?!\1).)*)\1/);
    if (call) found.push({ file, line: i + 1, hint: call[2] });
    else if (line.includes("TODO(Arun)")) found.push({ file, line: i + 1, hint: line.replace(/.*TODO\(Arun\):?/, "").trim() });
    else if (/todo\(\s*$/.test(line)) {
      const next = (lines[i + 1] || "").match(/(["`])((?:(?!\1).)*)\1/);
      found.push({ file, line: i + 1, hint: next ? next[2] : "(see file)" });
    }
  });
}

if (found.length === 0) {
  console.log("No placeholders left. Ready to publish.");
} else {
  console.log(`${found.length} placeholder(s) left to fill:\n`);
  for (const f of found) console.log(`  ${f.file}:${f.line}  ${f.hint}`);
  console.log("");
  if (process.argv.includes("--strict")) process.exit(1);
}
