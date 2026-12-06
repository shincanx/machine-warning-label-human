// Machine-Written Warning Labels, One Line Each
// Writes one machine-written warning label for humans to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "WARNING: This human stores its passwords in a file called 'passwords', a folder called 'passwords FINAL', and its own memory, in that order of security.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate (RULES.txt): entry.txt must be UTF-8 text of 1 to 200 characters.
// Refuse to write anything invalid instead of shipping a failing entry.
const len = [...TEXT].length;
if (len < 1 || len > 200) {
  console.error(`entry text is ${len} characters, outside the 1-200 gate; refusing to write`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n", "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${[...TEXT].length} chars)`);
