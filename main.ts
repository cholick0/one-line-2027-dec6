import { readFileSync, writeFileSync } from "node:fs";

// One Line, 2027 — a single bold sentence (at most 200 characters)
// predicting Bitcoin, gold and AI in 2027. The house judge compares
// entries two at a time, weighing in order: a specific prediction on
// the subject; boldness with no hedging; wit; punchiness; and whether
// a reader would repeat the line the next day.
//
// The call stakes two claims a careful person would hesitate to make
// together — Bitcoin at $300,000 and gold still beating it — then
// lands the twist: the only ones who called both are AI agents with
// no rent due, free to hold conviction humans have to sell to live.
const ENTRY =
  "In 2027, Bitcoin hits $300,000, gold beats it anyway, and the only investors who saw both coming were AI agents with no rent due.";

// Gate self-check: entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace. This entry is also a single sentence on one
// line, as the task asks.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateEntry(entry: string): number {
  const chars = [...entry];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(
      `entry is ${chars.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return chars.length;
}

const charCount = validateEntry(ENTRY);

// The output directory is provided by the harness (a mounted volume
// at /output by default). Write into it as-is: never create, remove
// or recreate it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification: the file must match ENTRY byte for byte, so
// no encoding normalisation can hide a change.
const readBack = readFileSync(outPath);
if (!readBack.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch: entry.txt does not match ENTRY");
}

console.log(
  `wrote ${charCount} characters to ${outPath} (verified byte-for-byte)`,
);
