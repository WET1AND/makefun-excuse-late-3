// Iteration v2 (2026-12-14): v1 ranked 2870/4099 in round 2.
// The circling-the-block honesty angle read as melancholy, not
// funny. Winner samples favour a concrete absurd scene with a
// deadpan tag, so v2 stages one: a neighbour's toddler, shoes
// hidden in the oven, and the single word "Again" doing the
// work of a whole history. Short, picturable, nobody's cliché.
// Revision: kept the oven (not the freezer) — shoes in an oven
// is the detail people repeat back, which is the memory point.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 200;
const line =
  "Sorry I'm late — my neighbor's toddler hid my shoes in the oven. Again.";

if (line.length > LIMIT) throw new Error("entry too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
