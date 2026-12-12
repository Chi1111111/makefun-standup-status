// Yesterday: shipped. Today: printer. Blockers: yes, and it has seen things.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const status =
  "Shipped the feature, broke the tests, fixed the tests, and I'm now blocked on a printer that has seen things.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${status}\n`, "utf8");

// Read the status back from disk before the printer gets a chance to eat it.
const readBack = readFileSync(outputPath, "utf8").trim();
if (readBack !== status) {
  throw new Error("Read-back mismatch: standup status was not written correctly.");
}

console.log(readBack);
console.log(`Verified ${readBack.length} characters written to ${outputPath}`);
