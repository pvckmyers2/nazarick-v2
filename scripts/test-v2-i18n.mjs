// Penjaga Bahasa Indonesia Nazarick v2: semua kunci en dan literal t() Mandarin
// di main.ts wajib punya terjemahan Indonesia tanpa sisa aksara Mandarin.
import { readFileSync } from "node:fs";

function parseTable(path) {
  const text = readFileSync(path, "utf8");
  const table = {};
  for (const m of text.matchAll(/^\s*"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"/gm)) {
    table[JSON.parse(`"${m[1]}"`)] = JSON.parse(`"${m[2]}"`);
  }
  return table;
}

const en = parseTable("src/locales/en.ts");
const id = parseTable("src/locales/id.ts");
const main = readFileSync("src/main.ts", "utf8");
const cjk = /[\u4e00-\u9fff]/;
const failures = [];

for (const key of Object.keys(en)) {
  if (!(key in id)) failures.push(`kunci en tanpa terjemahan id: ${key}`);
}
for (const m of main.matchAll(/\bt(?:Html)?\(\s*"((?:[^"\\]|\\.)*)"/g)) {
  const key = JSON.parse(`"${m[1]}"`);
  if (cjk.test(key) && !(key in id)) failures.push(`literal t() tanpa terjemahan id: ${key}`);
}
for (const [key, value] of Object.entries(id)) {
  if (cjk.test(value)) failures.push(`nilai id masih Mandarin: ${key} -> ${value}`);
}
if (main.includes('value="zh-CN"') || !main.includes('value !== "id"')) {
  failures.push("pemilih bahasa masih menawarkan/menolak Bahasa Indonesia");
}
if (!main.includes('value="id" lang="id"')) {
  failures.push("pilihan Bahasa Indonesia tidak ada di pemilih bahasa");
}

if (failures.length) {
  console.error(failures.slice(0, 20).join("\n"));
  process.exit(1);
}
console.log(`test-v2-i18n: semua lolos (${Object.keys(id).length} entri Indonesia)`);
