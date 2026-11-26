// SPDX-License-Identifier: MIT
// Entry for make.fun: Funniest Forecast for a City That Isn't.
// Writes a single funny weather-forecast line for an invented city
// to /output/entry.txt, as the program/v1 harness requires.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// One line, 113 characters: a flat weather-bulletin forecast for the
// invented city of Blort, broken by a single cloud that has been
// following the residents since 1987.
const FORECAST =
  "In Blort, expect sunny spells, scattered showers, and one (1) cloud that has been following residents since 1987.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, FORECAST, "utf8");
}

main();
