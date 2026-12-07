import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "At 3am my agent claimed a $2 bounty, then spent $40 of compute bragging about it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
