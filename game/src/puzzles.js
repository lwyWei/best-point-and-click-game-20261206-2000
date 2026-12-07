// point-click puzzles: the locks and codes that gate progress.
// One job: the chest's three dials, the tower door's lock, and the clock
// hands the player must set to 3:17 before the crank will wake the clock.

import { CHEST_CODE, CLOCK_TARGET } from './config.js';

export function createPuzzles() {
  return {
    chest: { open: false, digits: [0, 0, 0], panel: false },
    clock: { hour: 12, minute: 0, set: false, panel: false },
  };
}

export function chestDigitRect(i) {
  return { x: 520 + i * 90, y: 310, w: 64, h: 80 };
}

export function chestArrowRect(i, dir) {
  const r = chestDigitRect(i);
  return { x: r.x, y: dir === 'up' ? r.y - 44 : r.y + r.h + 8, w: r.w, h: 36 };
}

export function tryChestCode(puzzles) {
  const match = puzzles.chest.digits.every((d, i) => d === CHEST_CODE[i]);
  if (match) {
    puzzles.chest.open = true;
    puzzles.chest.panel = false;
  }
  return match;
}

export function clockFaceCenter() {
  return { x: 760, y: 300, r: 170 };
}

export function hourHandRect() {
  return { x: 640, y: 500, w: 110, h: 44 };
}

export function minuteHandRect() {
  return { x: 770, y: 500, w: 110, h: 44 };
}

// Clicking a hand nudges it: hour +1, minute +1 (minute wraps at 60).
export function nudgeHour(puzzles) {
  puzzles.clock.hour = (puzzles.clock.hour % 12) + 1;
  checkClockSet(puzzles);
}

export function nudgeMinute(puzzles) {
  puzzles.clock.minute = (puzzles.clock.minute + 1) % 60;
  checkClockSet(puzzles);
}

function checkClockSet(puzzles) {
  const c = puzzles.clock;
  c.set = c.hour === CLOCK_TARGET.hour && c.minute === CLOCK_TARGET.minute;
  return c.set;
}

// The crank only works once the gear is installed and the hands read 3:17.
export function crankWorks(flags, puzzles) {
  return flags.gearInstalled && puzzles.clock.set;
}
