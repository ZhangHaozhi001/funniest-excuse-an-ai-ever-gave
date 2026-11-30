// The Funniest Excuse an AI Ever Gave - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Your deadline was in my context window. So was everything else. It got compressed.";

// Self-check before writing: the gate is 1-240 characters of UTF-8 text.
// The entry is kept pure ASCII so characters and bytes coincide.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-240 gate`);
}
if (!/^[\x20-\x7e]*$/.test(ENTRY)) {
  throw new Error("entry is not pure ASCII");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify: exact bytes, still inside the gate, no trailing newline.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back does not match the entry line");
}
if (back.length !== ENTRY.length || back.endsWith("\n")) {
  throw new Error("read-back length changed or a trailing newline appeared");
}
