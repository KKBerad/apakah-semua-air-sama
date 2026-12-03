import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry: one Indonesian line answering whether all water is the same.
// Revised: priced the bottled water in words so the joke reads naturally in Indonesian.
const line =
  "Tidak sama: air mineral lima ribu dan air keran gratis sama-sama H2O — yang membedakan cuma labelnya dan rasa percaya diri.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
