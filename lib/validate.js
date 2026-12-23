// ─────────────────────────────────────────────────────────────
// Input rules, shared by the forms (browser) and the API (server).
// The server ALWAYS checks again: the browser can't be trusted.
// ─────────────────────────────────────────────────────────────

// FBC Registration ID, e.g. F-22-53416 (22 = year of enrolment)
export const REG_ID_PATTERN = /^F-\d{2}-\d{4,6}$/;
export const NAME_MAX = 60;
export const NOTE_MAX = 300;
export const TO_MAX = 40;
export const NOTES_PER_PERSON = 5; // stops one person flooding the wall

// "  aminata   KAMARA " -> "Aminata Kamara"
export function tidyName(raw) {
  return String(raw ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase()
    .replace(/(^|[\s'-])(\p{L})/gu, (m, sep, ch) => sep + ch.toUpperCase());
}

// What the student types after "F-": "2253416" -> "22-53416" (numbers only, dash added)
export function formatIdDigits(raw) {
  const d = String(raw ?? "")
    .replace(/\D/g, "")
    .slice(0, 8);
  return d.length > 2 ? `${d.slice(0, 2)}-${d.slice(2)}` : d;
}

// " f-22-53416 " -> "F-22-53416"
export function cleanRegId(raw) {
  return String(raw ?? "")
    .replace(/\s+/g, "")
    .toUpperCase();
}

// Which of the 3 signature styles (0, 1 or 2). Anything else becomes 0.
export function cleanHand(raw) {
  return raw === 1 || raw === 2 ? raw : 0;
}

// Returns { value, errors } — errors is {} when everything is fine
export function checkSignout(input) {
  const name = tidyName(input?.name);
  const regId = cleanRegId(input?.regId);
  const errors = {};

  if (!name) errors.name = "Enter your full name.";
  else if (name.split(" ").length < 2) errors.name = "Enter your first and last name.";
  else if (name.length > NAME_MAX)
    errors.name = `Keep your name under ${NAME_MAX} characters.`;
  else if (!/^[\p{L}][\p{L} '.-]*$/u.test(name))
    errors.name = "Use letters only in your name.";

  if (!regId) errors.regId = "Enter your Registration ID.";
  else if (!REG_ID_PATTERN.test(regId)) errors.regId = "Use the format F-22-53416.";

  return { value: { name, regId }, errors };
}

export function checkNote(input) {
  const text = String(input?.text ?? "").trim();
  const to = tidyName(input?.to);
  const errors = {};

  if (!text) errors.text = "Write a message first.";
  else if (text.length > NOTE_MAX) errors.text = `Keep it under ${NOTE_MAX} characters.`;
  if (to.length > TO_MAX) errors.to = `Keep the name under ${TO_MAX} characters.`;

  return { value: { text, to }, errors };
}

// Same person whichever order the names were typed: "Marah Manso Brima" = "Manso Brima Marah"
export function sameName(a, b) {
  const words = (n) => tidyName(n).split(" ").sort().join(" ");
  return words(a) === words(b);
}
