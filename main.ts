import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "★★☆☆☆ At 2:07 a.m. he studied my three-step instructions twice — two more times than the brief for his 9 a.m. assignment. I'm ready in three minutes; he's been 'starting' since Tuesday.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", line + "\n", "utf8");
  } catch {
    writeFileSync("entry.txt", line + "\n", "utf8");
  }
}
