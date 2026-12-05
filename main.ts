import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const entry = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
