// ─────────────────────────────────────────────────────────────
// The three signature styles (pen fonts), used everywhere a name
// is "signed": the shirt, the sign-out form, the pass and the wall.
// ─────────────────────────────────────────────────────────────
export const SHIRT_SPACES = 10; // names that fit neatly on the shirt

// font  = CSS variable set in app/(public)/layout.js
// width = how wide one letter is, compared with the font size
export const HANDS = [
  { font: "var(--pen-1)", width: 0.36 },
  { font: "var(--pen-2)", width: 0.39 },
  { font: "var(--pen-3)", width: 0.43 },
];

// The biggest size that still fits: long names get smaller instead of spilling out.
// max and room are in "cqw" (1cqw = 1% of the width of the box around the signature).
export function fitSize(text, hand, max, room) {
  const { width } = HANDS[hand] ?? HANDS[0];
  return Math.min(max, room / (Math.max(text.length, 4) * width));
}
