// Sell a Comb to a Bald Man in One Line — entry program (program/v1).
//
// Writes a single sales line to /output/entry.txt: one line, at most 199
// characters, selling something absurd to the person who needs it least.
// The pitch names the thing, gives a price, a reason and a nudge, played
// dead straight, with the laugh landing in the last few words.
//
// The line: a hand-knitted sweater sold to a sheep — the sheep grows its own
// wool, so the sweater is its own wool sold back to it. The rating hook
// ("rated 5 stars by the flock") is the vivid device; the closing callback
// ("it was") lands the joke on the fit the pitch just promised.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Hand-knitted sweater, $12, rated 5 stars by the flock — spun from your own wool, sir, it fits like it was made for you, keeps you warm till shearing, and honestly, it was.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
