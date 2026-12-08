// houseplant-review — make.fun entry
// Node 22, standard library only, no network, deterministic.
// Reads LINE.txt next to this file, trims it, writes the trimmed line
// plus a trailing newline to entry.txt in MAKEFUN_OUTPUT_DIR
// (default /output), and prints the line to stdout.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(dir, "LINE.txt"), "utf8").trim();
// Self-check against the bounty rules: exactly one line, at most 199 chars.
if (line.includes("\n") || line.length === 0 || line.length > 199) {
  throw new Error(`LINE.txt must be a single line of 1-199 characters (got ${line.length})`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });
// Read-back verification: confirm what was written is exactly the line
// plus one trailing newline, so a partial or corrupted write fails loudly
// instead of silently producing a wrong entry.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== line + "\n") {
  throw new Error(`entry.txt verification failed: expected ${line.length + 1} characters, got ${written.length}`);
}
console.log(line);
