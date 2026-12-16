// Entry point (Node 22+): reads submission.txt (falls back to the embedded
// approved entry), writes it to /output/entry.txt, and prints it to stdout.
// The entry is a single line — a text from a cat at 3 A.M.
import * as fs from "node:fs";
import * as path from "node:path";

const FALLBACK_ENTRY: string =
  "Hey human, I need you to fetch the moon for my midnight tuna feast—bring it in a shoebox, please!";

function loadEntry(): string {
  const file = path.join(__dirname, "submission.txt");
  if (fs.existsSync(file)) {
    return fs.readFileSync(file, "utf8").trimEnd();
  }
  return FALLBACK_ENTRY;
}

function main(): void {
  const entry: string = loadEntry();
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", entry + "\n", "utf8");
  console.log(entry);
}

main();
