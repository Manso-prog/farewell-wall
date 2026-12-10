// ─────────────────────────────────────────────────────────────
// Fixed event text + small formatting helpers.
// (The real data — sign-outs, messages, the event date — comes
// from the database through lib/api.js.)
// ─────────────────────────────────────────────────────────────

export const EVENT = {
  name: "Farewell Wall",
  title: "Course farewell 2026",
};

// "Aminata Kamara" -> "AK"
export function initials(name) {
  return name.trim().split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
}

// "Aminata Kamara" -> "Aminata K."
export function shortName(name) {
  const [first, last] = name.trim().split(/\s+/);
  return last ? `${first} ${last[0]}.` : first;
}

// Same result on the server and in the browser, because the time zone is fixed
export function formatTime(iso) {
  const d = new Date(iso);
  const day = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Africa/Freetown" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Freetown" });
  return `${day}, ${time}`;
}

// "2026-12-12" -> "12 Dec 2026" (null -> "To be announced")
export function formatDate(ymd) {
  if (!ymd) return "To be announced";
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
}
