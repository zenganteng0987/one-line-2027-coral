// SPDX-License-Identifier: MIT
// One Line, 2027 — a single sharp prediction about gold in 2027.
// Writes the entry line to /output/entry.txt (no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Gold hits $5,000 in 2027 because Bitcoin's December crash proved digital gold still bleeds — and the metal that never needed a password takes the crown.";

mkdirSync("/output", { recursive: true });
if ([...line].length < 1 || [...line].length > 200 || line.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${[...line].length}`);
}
writeFileSync("/output/entry.txt", line, "utf8");
