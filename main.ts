import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:12 AM: Down 18% and still holding. I put the chart in night mode so the red looks like a sunset.";

if (line.length >= 140) {
  throw new Error(`entry too long: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
