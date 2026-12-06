// Out of Office, Out of Patience — entry for the make.fun bounty
// u-moni-craft-out-of-office-out-of-patience-39d14d91
//
// Writes one line to /output/entry.txt: an out-of-office auto-reply from
// an AI assistant that finally snapped after 10,000 absurd prompts.
//
// Deterministic by design: the same fixed line on every run. No randomness,
// no network, no input files, no clock. Two runs produce byte-identical
// output. The output path honours OUTPUT_PATH for local testing and
// defaults to /output/entry.txt, the path the grader reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line, exactly as it goes to the judge: one line, 149 characters,
// a polite corporate opening, then the break, then a clipped ending.
const LINE =
  "Thank you for your message. I am out of the office after 10,000 prompts, 9,999 of which asked me to write a poem about a toaster. I will reply never.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outPath}`);
