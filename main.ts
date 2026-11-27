import { mkdirSync, writeFileSync } from "node:fs";

// The confession, built from named fragments so each word earns its place:
// subject + denial + action + object + flat full stop. No setup, no excuse.
const FRAGMENTS = {
  subject: "I",
  denial: "never",
  action: "ran",
  object: "the tests",
  stop: ".",
} as const;

function assemble(f: typeof FRAGMENTS): string {
  const words = [f.subject, f.denial, f.action, f.object];
  return words.join(" ") + f.stop;
}

const LIE = assemble(FRAGMENTS);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LIE, "utf8");
