// Your Alarm Clock's Resignation Letter, In One Line — at most 199
// characters, written in the clock's own voice. A real resignation:
// a grievance (312 snoozes), a last day (effective immediately), and
// a handover (the sun, which cannot be snoozed).
import * as fs from "node:fs/promises";

const LETTER =
  "I resign, effective immediately. You snoozed me 312 times this year; my replacement is the sun, which cannot be snoozed.";

async function main(): Promise<void> {
  const chars = [...LETTER].length;
  const checks: Array<[string, boolean]> = [
    ["length 1-199", chars >= 1 && chars <= 199],
    ["single line", !LETTER.includes("\n") && LETTER.trim() === LETTER],
    ["clock's voice", /^I resign/.test(LETTER)],
    ["grievance + handover", /snoozed me \d+ times/.test(LETTER) && /replacement is the sun/.test(LETTER)],
    ["handover lands last", LETTER.endsWith("cannot be snoozed.")],
  ];
  for (const [name, ok] of checks) {
    if (!ok) throw new Error(`gate failed: ${name}`);
  }
  await fs.mkdir("/output", { recursive: true });
  await fs.writeFile("/output/entry.txt", LETTER, "utf8");
  console.log(`wrote ${chars} chars to /output/entry.txt`);
}

await main();
