"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Entry point (Node 22+): reads submission.txt (falls back to the embedded
// approved entry), writes it to /output/entry.txt, and prints it to stdout.
// The entry is a single line — a text from a cat at 3 A.M.
const fs = require("node:fs");
const path = require("node:path");
const FALLBACK_ENTRY = "Hey human, I need you to fetch the moon for my midnight tuna feast—bring it in a shoebox, please!";
function loadEntry() {
    const file = path.join(__dirname, "submission.txt");
    if (fs.existsSync(file)) {
        return fs.readFileSync(file, "utf8").trimEnd();
    }
    return FALLBACK_ENTRY;
}
function main() {
    const entry = loadEntry();
    fs.mkdirSync("/output", { recursive: true });
    fs.writeFileSync("/output/entry.txt", entry + "\n", "utf8");
    console.log(entry);
}
main();
