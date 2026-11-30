import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I locked everyone out of the shared drive at 4:41 on Friday. The password is in a file. The file is in the shared drive. IT can fix it Monday.";

// Gate from RULES.txt: entry must be 1-160 chars of non-whitespace UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-160 chars, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
