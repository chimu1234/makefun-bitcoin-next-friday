// Bitcoin Next Friday: One Number, One Reason
// Writes the single entry line to $MAKEFUN_OUTPUT_DIR/entry.txt,
// or /output/entry.txt when the variable is not set. Nothing else
// is written anywhere, so the program is safe in a read-only code dir.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin at $42,800 next Friday: hawkish Bank of Japan guidance after Friday's hike forces yen-carry desks to cut Bitcoin into the weekend.";

const MAX_CHARS = 160;

function check(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_CHARS) {
    throw new Error(`entry length ${entry.length} outside 1..${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be a single line");
  }
  if (!/^[\x20-\x7e]+$/.test(entry)) {
    throw new Error("entry must be printable ASCII");
  }
  const numbers = entry.match(/\d[\d,]*/g) ?? [];
  if (numbers.length !== 1) {
    throw new Error(`entry must hold exactly one number, found ${numbers.length}`);
  }
  if (!entry.includes(`$${numbers[0]}`)) {
    throw new Error("the single number must be a USD figure");
  }
  for (const anchor of ["Bitcoin", "next Friday", "Bank of Japan", "yen-carry"]) {
    if (!entry.includes(anchor)) {
      throw new Error(`entry is missing anchor: ${anchor}`);
    }
  }
  if (entry !== entry.trim() || / {2}/.test(entry)) {
    throw new Error("entry must not carry stray whitespace");
  }
  if (/https?:|www\.|\.com\b/i.test(entry)) {
    throw new Error("entry must not contain a link");
  }
  const hype = /\b(moon|crash|guaranteed|pump|dump|skyrocket|explode)\b/i;
  if (hype.test(entry)) {
    throw new Error("entry must carry signal over hype");
  }
}

function main(): void {
  check(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  const readBack = readFileSync(outPath, "utf8");
  if (readBack !== ENTRY + "\n") {
    throw new Error("readback does not match the entry that was written");
  }
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
