// The shelf: one folder per year, one file per adventure (newest first).
// To add an adventure: create books/<year>/<month>-<name>.js and list it below.
import reunionWinter from './2026/12-reunion-winter.js';
import sendOffSummer from './2026/08-send-off-summer.js';
import perth from './2026/06-perth-family-trip.js';
import jakarta from './2026/06-jakarta-trip.js';
import jeju from './2025/06-jeju-mountain-climb.js';
import klShopping from './2025/05-kl-shopping-trip.js';

export const YEARS = [
  { year: 2026, books: [reunionWinter, sendOffSummer, perth, jakarta] },
  { year: 2025, books: [jeju, klShopping] }
];
export const SHELF = YEARS.flatMap(y => y.books);
