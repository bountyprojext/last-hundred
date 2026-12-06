// Last $100, spent as a receipt: three buys that add up to exactly $100,
// and the third one is the confession the first two are hiding.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Beat 1 — the arrival: showing up uninvited is the act, not a feeling.
const arrival = "I'd show up uninvited at my brother's";

// Beats 2-4 — the receipt. Three buys, priced to the dollar, and the
// folding chair is the turn: his table has no seat left for the narrator.
const ticket = "$41 for a bus ticket to his town";
const groceries = "$37 for Mom's Sunday roast chicken and potatoes";
const chair = "$22 for a folding chair";

// The receipt has to spend the whole hundred, no more and no less.
const spent = 41 + 37 + 22;
if (spent !== 100) throw new Error(`receipt must total $100, got $${spent}`);

// Beat 5 — the confession: three years of silence since the funeral.
const silence =
  "we haven't spoken since Dad's funeral 3 years ago, his table seats three";

// Beat 6 — the reframe: the chair makes "my seat" literal and figurative.
const reframe = "I'm not buying dinner, I'm buying back my seat";

const line = `${arrival}: ${ticket}, ${groceries}, ${chair} — ${silence}, and ${reframe}.`;

if (line.includes("\n") || line.length < 1 || line.length > 280) {
  throw new Error(`entry must be one line of 1-280 characters, got ${line.length}`);
}

const candidates = ["/output/entry.txt", "./output/entry.txt"];
let written = false;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line, "utf8");
    written = true;
    break;
  } catch {
    // fall through to the local fallback path
  }
}
if (!written) throw new Error("could not write entry.txt anywhere");

console.log(line);
