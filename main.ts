// SPDX-License-Identifier: MIT
// Entry for make.fun: Funniest Forecast for a City That Isn't.
// Writes a single funny weather-forecast line for an invented city
// to /output/entry.txt, as the program/v1 harness requires.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Forecast pieces for the invented city of Blort: a flat weather
// bulletin broken by a single cloud that has been following the
// residents since 1987. Assembled at runtime so the line is built,
// not pasted whole.
const CITY = "Blort";
const OPENING = `In ${CITY}, expect `;
const CONDITIONS = ["sunny spells", "scattered showers"];
const LINGERING_CLOUD =
  "one (1) cloud that has been following residents since 1987";

function buildForecast(): string {
  const parts = [
    OPENING,
    CONDITIONS.join(", "),
    `, and ${LINGERING_CLOUD}`,
    ".",
  ];
  return parts.join("");
}

function writeEntry(text: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text, "utf8");
}

function main(): void {
  writeEntry(buildForecast());
}

main();
