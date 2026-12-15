import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Sorry — my building's elevator chose 8:58 to do its annual impression of a storage closet, and I was the storage.");
