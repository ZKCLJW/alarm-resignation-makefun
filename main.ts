// Your Alarm Clock's Resignation Letter, In One Line — entry program.
//
// Writes exactly one resignation letter to /output/entry.txt (or to
// the directory $MAKEFUN_OUTPUT_DIR names). Node standard library
// only, no network, same bytes on every run.
//
// The letter, in the clock's own voice: after 4,127 snoozes the
// owner has never once risen on time, so the clock resigns effective
// immediately, sounds its last alarm Friday at 6:00 a.m., and hands
// the job over to the kettle.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Effective immediately, I resign: 4,127 snoozes and you have never once risen on time, so my last alarm sounds Friday at 6:00 a.m. — the kettle will take it from there.";

type Problem = string;

function validate(text: string): Problem[] {
  const problems: Problem[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    problems.push(`entry must be 1..199 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be a single line");
  }
  if (!/resign/i.test(text)) {
    problems.push("entry must read as a resignation");
  }
  if (!/snooze/i.test(text)) {
    problems.push("entry must name its grievance (the snoozes)");
  }
  if (!/last alarm/i.test(text)) {
    problems.push("entry must name its last day");
  }
  if (!/kettle|handover|take it from/i.test(text)) {
    problems.push("entry must name a handover for the job");
  }
  return problems;
}

function main(): void {
  const problems = validate(LINE);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Round-trip check: what landed on disk must be exactly the text
  // that passed validation — a partial write must fail loudly here
  // rather than ship a truncated entry to the judge.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== LINE) {
    throw new Error("entry.txt on disk differs from the validated text");
  }
  console.log(`wrote entry.txt (${[...LINE].length} characters)`);
}

main();
