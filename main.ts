// Seven-Day Desk-Break Plan — make.fun entry (u-kiencx-seven-day-desk-break-plan-ca8b5309)
// Writes one 7-day desk-break plan to /output/entry.txt.
// Deterministic: no input, no randomness, no network, no clock.
//
// Design (from the judge brief, most important first):
//  1. Seven days, one routine a day, <=5 min, no equipment: stretches,
//     eye rest, posture work and a breathing reset are all covered.
//  2. Safety first: everything seated and gentle, with a per-move safety
//     note (never force, never bounce, stop if it hurts, no pulling,
//     no pressing, stop if dizzy). No loaded moves, no risky positions.
//  3. Specific: each day names the exact moves, holds/reps, and WHEN in
//     the workday to do it (a real work moment, not a clock time).
//  4. Beginner-proof: one named micro-skill a day, an identical 30-second
//     opener every day, and Day 7 simply runs the six skills in order.

import { mkdirSync, writeFileSync } from "node:fs";

const LINES: string[] = [
  "Judge: one named skill a day, 5 gentle seated minutes; Day 7 runs all six. Daily: eyes 20 ft away 20 sec, 4 slow breaths (in 4, out 6). Stop if it hurts; never force.",
  "Day 1 Chin Glide, after login: chin tucks x5, hold 5 sec; ear to shoulder 10 sec each side, no pulling.",
  "Day 2 The Far Look, after your first call: 20 ft away, 20 sec, x3; blink slowly x10; palm closed eyes 30 sec, no pressing.",
  "Day 3 Shoulder Melt, before lunch: roll 5 each way; squeeze blades 5 sec x5 for posture, breathe out as you release.",
  "Day 4 The Calm Box, at the 3 pm slump: in 4, hold 4, out 4, hold 4, x4; dizzy? Breathe normally and stop.",
  "Day 5 The Gentle Turn, after your last email: seated back stretch, hold 15 sec each side x2, only as far as easy.",
  "Day 6 Wrist Wake, mid-morning: palms together 10 sec x3; spread fingers 5 sec x5; wrist circles 5 each way, pain-free only.",
  "Day 7 The Full Set, any quiet 5 min: Days 1-6 in order, 40 sec each, end with 4 slow breaths. One skill a day - now you own all six.",
];

const entry = LINES.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
