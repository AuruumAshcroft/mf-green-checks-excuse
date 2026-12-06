import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "All green: the tests check that the code exists, not that it works.";

// Gate guard: the sealed scorer only accepts 1–140 UTF-8 characters.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1–140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
