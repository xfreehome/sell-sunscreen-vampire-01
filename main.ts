// Sell Sunscreen to a Vampire
// Slug: u-azazex-sell-sunscreen-to-a-vampire-77171bae
// Brief: one line (1-199 characters) that sells sunscreen to a vampire
// — written to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Six centuries dodging daylight, and all it took was SPF 50 — one bottle and you can finally crash the beach party instead of watching it from behind the curtains.";

// Gate checks: non-empty, 1-199 chars, single line (no newline characters)
if (ENTRY.length === 0) {
  throw new Error("ENTRY must not be empty");
}
if (ENTRY.length > 199) {
  throw new Error(`ENTRY is ${ENTRY.length} chars, exceeds the 199-char limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line (no newline characters)");
}

// Write the entry to /output/entry.txt as UTF-8
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
