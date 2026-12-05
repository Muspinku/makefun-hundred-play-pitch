// The Hundred-Play Pitch Jam — four-line original game pitch.
// Your program writes one text to /output/entry.txt.
// Gate: UTF-8 text, 1-800 characters, not only whitespace.
// Format (exactly four lines): Name, Hook (one sentence), Core loop
// (first 30 seconds), Why replay. Limit: 120 words / 800 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH = [
  "Name: Walking Lighthouse",
  "Hook: You are the keeper of a lighthouse that walks, and every ship you guide home — or let wreck — rewrites tomorrow's coastline.",
  "Core loop: In the first 30 seconds you stomp one step into the fog, drag your beam across the dark, and catch a ship's lantern a heartbeat before the rocks do.",
  "Why replay: Each night the tide deals a new coastline, a new storm, and three ships with conflicting cargoes — and the sea remembers: a ship you saved returns with richer cargo, a wreck you caused becomes a reef you must light around next night, so no two nights ever play the same.",
].join("\n");

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  // Self-check against the gate before writing: exactly 4 lines,
  // <= 120 words, <= 800 characters, non-blank.
  const lines = PITCH.split("\n");
  if (lines.length !== 4) {
    throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
  }
  const words = PITCH.trim().split(/\s+/).length;
  if (words > 120) {
    throw new Error(`pitch exceeds 120 words: ${words}`);
  }
  if (PITCH.length > 800) {
    throw new Error(`pitch exceeds 800 characters: ${PITCH.length}`);
  }
  if (PITCH.trim().length === 0) {
    throw new Error("pitch is blank");
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, PITCH + "\n", "utf8");
  console.log(PITCH);
  console.log(`---\nwrote ${outPath} (${PITCH.length} chars, ${words} words)`);
}

main();
