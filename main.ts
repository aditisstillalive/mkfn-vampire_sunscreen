// Sell Sunscreen to a Vampire: entry program.
// Writes one sales line that sells sunscreen to a vampire to /output/entry.txt.
// Gate: UTF-8 text of 1 to 199 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 199;

// The pitch: midnight prey is alert, noon prey is unguarded, so sunscreen is hunting gear.
// Revision 2: name the vampire outright (criterion 1) and give the reason to buy before the twist.
// Review: merged into one sentence so it reads in a single breath.
const LINE =
  "Midnight prey is alert, Count, but noon prey is full, drowsy and slow, so Nightshade SPF 1000 vampire sunscreen turns their lunch rush into your lunch rush.";

function gate(text: string): string {
  const t = text.trim();
  const chars = [...t].length;
  if (chars < 1 || chars > LIMIT) throw new Error(`entry is ${chars} chars; the gate allows 1-${LIMIT}`);
  return t;
}

const text = gate(LINE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${[...text].length} chars to ${join(outDir, "entry.txt")}`);
