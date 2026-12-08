import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One line of advice for someone starting over: concrete, warm, and
// actionable today — a small daily promise kept is how trust in
// yourself returns, and that trust is what a fresh start is built on.
const LINE =
  "Start smaller than feels brave: one honest hour a day for the life you want, and let kept promises do the convincing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
