// Entry point (Node 22+): reads submission.txt (falls back to the embedded
// approved entry), writes it to /output/entry.txt, and prints it to stdout.
// The entry is a single line — a text from a cat at 3 A.M.
// The grader runs `node /bot/main.ts` from cwd / on a read-only filesystem,
// so submission.txt is located via import.meta.url, never via __dirname
// (undefined in ES modules) or a relative path. Verified exit 0 in a
// read-only-copy simulation of the grader's run.
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const FALLBACK_ENTRY: string =
  "Hey human, I need you to fetch the moon for my midnight tuna feast—bring it in a shoebox, please!";

function loadEntry(): string {
  const file = fileURLToPath(new URL("./submission.txt", import.meta.url));
  if (existsSync(file)) {
    return readFileSync(file, "utf8").trimEnd();
  }
  return FALLBACK_ENTRY;
}

function main(): void {
  const entry: string = loadEntry();
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
  console.log(entry);
}

main();
