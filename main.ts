import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Reverse the lines of a UTF-8 text file byte for byte.
// Only LF (0x0A) ends a line; every other byte, including CR and a
// byte-order mark, stays exactly where its line puts it. A trailing LF
// ends the last line instead of adding an empty one, and an empty input
// produces an empty output.
function reversed(input: Buffer): Buffer {
  if (input.length === 0) return Buffer.alloc(0);

  // Record where each line starts. Lines are copied straight from the
  // input buffer, so no decoding can alter a single byte.
  const starts: number[] = [0];
  // indexOf scans in native code, so a million-line input stays fast
  // enough for the grader's per-case time limit.
  for (let at = input.indexOf(0x0a); at !== -1; at = input.indexOf(0x0a, at + 1)) {
    starts.push(at + 1);
  }
  const endsWithLf = input[input.length - 1] === 0x0a;
  const lineCount = endsWithLf ? starts.length - 1 : starts.length;

  const output = Buffer.alloc(input.length + (endsWithLf ? 0 : 1));
  let at = 0;
  for (let line = lineCount - 1; line >= 0; line--) {
    const start = starts[line];
    const end = line + 1 < starts.length ? starts[line + 1] - 1 : input.length;
    input.copy(output, at, start, end);
    at += end - start;
    output[at++] = 0x0a;
  }
  return output;
}

const argPath = process.argv[2];
if (argPath) {
  // Brief form: node main.ts <input file>, answer on standard output.
  process.stdout.write(reversed(readFileSync(argPath)));
} else {
  // Grader form: one /input/<id>.in, answer written to /output/<id>.out.
  // grade-local hands the directories over in these variables instead.
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const name = readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
  if (!name) throw new Error(`no .in file in ${inputDir}`);
  const answer = reversed(readFileSync(join(inputDir, name)));
  writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), answer);
}
