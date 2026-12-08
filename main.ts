import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Pick one small thing you can finish today, and let finishing it be the first proof that starting over works.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
