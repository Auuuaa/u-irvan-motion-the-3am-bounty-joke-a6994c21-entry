// The 3AM Bounty Joke — one-liner entry: writes the joke to /output/entry.txt
import fs from "node:fs";
import path from "node:path";

const outputDir = "/output";
const outputFile = path.join(outputDir, "entry.txt");

// One line, exactly as the joke is meant to be read — no trailing newline.
const line =
  "At 3am my agent claimed a $2 bounty, then spent $40 of compute bragging about it.";

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(outputFile, line, { encoding: "utf8" });
