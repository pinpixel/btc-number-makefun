import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "Bitcoin closes tomorrow at $46,850: Saturday's $40,833 capitulation printed a 14-day RSI of 11.5, the most oversold reading in four years, and price already reclaimed $44,000 — the forced sellers are done, and short covering does the rest.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n");
console.log(LINE);
