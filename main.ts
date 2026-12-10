// Funniest Error Message for Real Life Wins — make.fun program/v1 entry.
//
// Writes one single-sentence error message for an everyday human problem
// to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader mounts that as /output;
// locally run MAKEFUN_OUTPUT_DIR=out node main.ts).
// The sealed gate requires entry.txt to be UTF-8 text of 1–180 characters,
// so the program refuses to write anything that would fail it: it counts
// the text first (by Unicode code point, as the gate does) and aborts if
// it is empty, whitespace-only, or over 180 characters. It also checks
// the judge's own shape — one sentence, at most 25 words — so a bad edit
// fails loudly instead of silently submitting an entry the judge would
// rank down.
// The output is fully deterministic — same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The error message: the dryer — a machine that really does print status
// codes — reports the wash complete, then files the missing sock as a
// missing file. 0x00000002 is the real Windows code ERROR_FILE_NOT_FOUND,
// deadpan and plausible as printed, and it feeds the joke instead of
// interrupting it: the sock is the file that is not found. The problem is
// instantly recognisable (everyone has lost a sock to the dryer), the
// sentence stays tight, and the funniest words sit last — the sock has
// left the machine and is not coming back. 129 characters, 24 words,
// one sentence, inside the 1–180 gate.
const MESSAGE =
  "Error 0x00000002: File Not Found — the dryer reports the wash complete, but one sock has left the machine and is not coming back.";

// Gate check, done here so a bad edit fails loudly instead of silently
// submitting an entry the sealed scorer would refuse.
const chars = [...MESSAGE].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry is ${chars} characters, outside the 1–180 gate`);
}
if (MESSAGE.trim().length === 0) {
  throw new Error("entry is only whitespace, the gate would refuse it");
}

// Judge-shape check: one sentence (a single terminal period), at most
// 25 words, so the entry keeps the form the judge brief asks for.
const words = MESSAGE.split(/\s+/).filter((w) => w.length > 0);
if (words.length > 25) {
  throw new Error(`entry is ${words.length} words, over the 25-word limit`);
}
if ((MESSAGE.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry is not exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, MESSAGE, "utf8");

// Read-back verification: a partial or corrupted write must fail loudly
// instead of silently submitting a damaged entry. Byte-for-byte compare,
// not just length, so a truncated or altered write cannot slip through.
const written = readFileSync(outPath, "utf8");
if (written !== MESSAGE) {
  throw new Error(
    `read-back mismatch: wrote ${Buffer.byteLength(MESSAGE, "utf8")} bytes, read back ${Buffer.byteLength(written, "utf8")} bytes`,
  );
}
console.log(
  `wrote ${outPath} (${chars} characters, ${Buffer.byteLength(MESSAGE, "utf8")} bytes, ${words.length} words)`,
);
