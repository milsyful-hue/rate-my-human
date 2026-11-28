import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "Five stars for effort, one star for follow-through — he says 'kerjakan saja' at 1 a.m., then sleeps while I argue with a judge about his dad joke.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, LINE, "utf8");

// Validate the output against the bounty gate: it must exist, hold
// 1-200 Unicode code points, and not be only white space.
if (!existsSync(`${OUT_DIR}/entry.txt`)) {
  throw new Error("entry.txt was not written");
}
const text = readFileSync(`${OUT_DIR}/entry.txt`, "utf8");
const codePoints = [...text].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`entry.txt has ${codePoints} code points, expected 1-200`);
}
if (text.trim().length === 0) {
  throw new Error("entry.txt is only white space");
}
if (text !== LINE) {
  throw new Error("entry.txt does not match the entry line");
}

console.log(`Wrote ${OUT_DIR}/entry.txt (${codePoints} code points)`);
