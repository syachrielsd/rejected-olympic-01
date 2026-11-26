// Rejected Olympic Sports — one funny single-line sport the Olympics turned down.
// Writes the entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "100-metre staring contest: no blinking, no flinching, and a photo finish nobody saw.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
