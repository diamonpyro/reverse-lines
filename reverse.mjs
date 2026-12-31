import { readFileSync } from "node:fs";

const input = readFileSync(process.argv[2], "utf8");

if (input.length === 0) {
  process.exit(0);
}

const lines = input.split("\n");

// A trailing newline terminates the last line; it does not add an
// extra empty line after it.
if (input.endsWith("\n")) {
  lines.pop();
}

lines.reverse();
process.stdout.write(lines.join("\n") + "\n");
