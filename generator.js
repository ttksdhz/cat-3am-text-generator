// Deterministic generator for the 3 A.M. cat text entry.
// Always outputs the exact same one-line submission.
// Determinism note: no randomness, no timestamps, no environment input —
// the output is fixed by the approved entry string below.
const fs = require("node:fs");
const path = require("node:path");

const ENTRY = "Hey human, I need you to fetch the moon for my midnight tuna feast—bring it in a shoebox, please!";

function main() {
  const text = fs.readFileSync(path.join(__dirname, "submission.txt"), "utf8").trimEnd();
  if (text !== ENTRY) {
    throw new Error("submission.txt does not match the approved entry");
  }
  process.stdout.write(text + "\n");
}

main();
