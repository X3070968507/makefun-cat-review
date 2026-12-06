import { mkdirSync, writeFileSync } from "node:fs";

// One line only: your cat's honest review of you.
const LINE =
  "Food service: acceptable. Laptop bed: warm. But you locked the bathroom door, and I have questions about the singing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
