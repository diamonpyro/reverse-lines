import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

const dir = mkdtempSync(join(tmpdir(), "reverse-lines-"));
const file = join(dir, "input.txt");

const cases = [
  ["input kosong", "", ""],
  ["satu baris tanpa newline", "halo", "halo\n"],
  ["satu baris dengan newline", "halo\n", "halo\n"],
  ["beberapa baris dengan newline akhir", "satu\ndua\ntiga\n", "tiga\ndua\nsatu\n"],
  ["beberapa baris tanpa newline akhir", "satu\ndua\ntiga", "tiga\ndua\nsatu\n"],
  ["baris kosong di tengah", "satu\n\ntiga\n", "tiga\n\nsatu\n"],
  ["baris kosong di akhir", "satu\n\n", "\nsatu\n"],
  ["satu baris kosong", "\n", "\n"],
  ["spasi dan tab dipertahankan", "  awal\nakhir  \n\t tab\n", "\t tab\nakhir  \n  awal\n"],
  ["unicode utuh", "héllo 🌍\n日本語\n", "日本語\nhéllo 🌍\n"],
  ["carriage return dipertahankan", "satu\r\ndua\r\n", "dua\r\nsatu\r\n"],
];

for (const [name, input, expected] of cases) {
  writeFileSync(file, input, "utf8");
  const actual = execFileSync(process.execPath, ["reverse.mjs", file], {
    cwd: new URL(".", import.meta.url),
    encoding: "utf8",
  });
  assert.equal(actual, expected, name);
  console.log(`PASS ${name}`);
}

console.log(`\n${cases.length}/${cases.length} tes lolos`);
