import { mkdirSync, writeFileSync } from "node:fs";

const entry = "At 1%, I can either load the map or make an exit. I choose drama.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
