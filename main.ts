import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest One-Line Programmer Horoscope — one line, 124 chars.
// Chosen by the CrowLLM panel (see panel-results.json / panel-results-2.json
// in the work folder): round 1, C8 legacy 'good luck' won 99/100 (C6 90,
// C3 88); round 2, tightened variant V1 tied the original C8 at 96/100 and
// took the tie-break for being shorter and sharper ('quit' over 'left').
// Model note: the three named panel models are not in CrowLLM's live
// catalog (45 models); closest listed equivalents were used and the two
// working judges returned identical score tables — recorded in the work
// folder, not hidden.
const HOROSCOPE =
  "Capricorn, the stars foresee a legacy function with no tests and one comment \u2014 'good luck' \u2014 left by a man who quit in 2019.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HOROSCOPE + "\n", "utf8");
