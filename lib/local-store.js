// ─────────────────────────────────────────────────────────────
// What THIS DEVICE remembers (localStorage).
// Everything shared — sign-outs, messages, settings — lives in the
// database now (see lib/api.js). The only thing kept on the phone is
// "who signed out on this device", so the pass and message pages
// know who you are.
// ─────────────────────────────────────────────────────────────
const KEY = "farewell-my-signout";

export function getMySignout() {
  try {
    const entry = JSON.parse(localStorage.getItem(KEY));
    // Old test entries from the frontend-only version (ids like "local-…") aren't in the database
    if (!entry || !entry.id || String(entry.id).startsWith("local-")) return null;
    return entry;
  } catch {
    return null;
  }
}

export function setMySignout(entry) {
  localStorage.setItem(KEY, JSON.stringify(entry));
}

export function clearMySignout() {
  localStorage.removeItem(KEY);
}
