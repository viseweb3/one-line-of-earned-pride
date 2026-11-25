// One Line of Earned Pride — a quiet, earned moment of pride for someone in a scene.
// Writes the line to /output/entry.txt (1 to 240 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "He practised the toast in the mirror for a month; when the glasses were raised, he stood up, took one breath, and his hands didn't shake.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
