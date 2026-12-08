import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sentence = readFileSync(join(here, "entry.txt"), "utf8");

// The sealed scorer accepts a single sentence of 1–180 UTF-8 characters.
// Count code points (not UTF-16 units or bytes) so any non-ASCII stays honest,
// and fail loudly instead of silently submitting an out-of-range entry.
const trimmed = sentence.trim();
const length = [...trimmed].length;
if (length < 1 || length > 180) {
  console.error(
    `error: entry must be 1-180 characters, got ${length}: ${JSON.stringify(trimmed)}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
