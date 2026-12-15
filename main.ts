// make.fun entry — gate: 1-140 characters
// Writes the one-line entry to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Morning, love — toothpaste's on your brush, coffee's on, and the mirror says you still owe me a kiss.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
