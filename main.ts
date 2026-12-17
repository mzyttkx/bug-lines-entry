// Self-Incriminating Bug Lines: The Long Comedy Jam
// One bug-report subject line, 1-200 characters in /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
// Revision 2 (final): tightened to one breath. "I sent" owns the blunder,
// "Friday-off" keeps the concrete errand, and "Love you, Dad" removes any
// doubt about who the reporter thought they were writing to.
const line =
  "Undo won't unsend the Friday-off email I sent my boss, signed 'Love you, Dad'";

const n = [...line].length;
if (n === 0 || n + 1 > LIMIT) throw new Error(`line is ${n} chars + newline (limit ${LIMIT})`);
if (/[\r\n]/.test(line)) throw new Error("one subject line, no line breaks");
if (!line.includes("my boss") || !line.includes("signed")) {
  throw new Error("reporter's blunder must be unmistakable");
}
if (!line.endsWith("Dad'")) throw new Error("turn must land on the last word");

const dir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), line + "\n", "utf8");
}
console.log(line);
