// Funniest excuse for being late, cap 200 chars.
// Judged on funny-fast, specific absurd detail, deadpan surprise, brevity.
// Chosen angle: not traffic, not the alarm clock. The speaker was on time
// and chose lateness after remembering the room, with the concrete image
// of circling the block twice. It is the excuse nobody would dare say out
// loud, delivered flat, and it ends on the small human word "courage".
// Parent review: agreed; circling the block twice is the concrete
// detail that separates it from generic honesty jokes.
import { mkdirSync, writeFileSync } from "node:fs";
const LIMIT = 200;
const line = "I was on time, remembered who I'd be meeting, and circled the block twice for courage.";
if (line.length > LIMIT) throw new Error("entry too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
