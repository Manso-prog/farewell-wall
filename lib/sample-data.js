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
  return name
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// First name + initial of the LAST name: "Manso Brima Marah" -> "Manso M."
// This is the only form of a name the public pages show.
export function shortName(name) {
  const parts = String(name ?? "")
    .trim()
    .split(/\s+/);
  return parts.length > 1 ? `${parts[0]} ${parts.at(-1)[0].toUpperCase()}.` : parts[0];
}

// Same result on the server and in the browser, because the time zone is fixed
export function formatTime(iso) {
  const d = new Date(iso);
  const day = d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "Africa/Freetown",
  });
  const time = d.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Freetown",
  });
  return `${day}, ${time}`;
}

// "2026-12-12" -> "12 Dec 2026" (null -> "To be announced")
export function formatDate(ymd) {
  if (!ymd) return "To be announced";
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Today's date in Freetown as "YYYY-MM-DD"
export function todayFreetown() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Freetown" });
}

// Whole days from today (Freetown) to a "YYYY-MM-DD" date: 0 = today, 1 = tomorrow, -2 = two days ago
export function daysFromToday(ymd) {
  const toUtc = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((toUtc(ymd) - toUtc(todayFreetown())) / 86400000);
}

// "Today", "Yesterday", "6 days ago" for a timestamp
export function daysAgo(iso) {
  const ymd = new Date(iso).toLocaleDateString("en-CA", { timeZone: "Africa/Freetown" });
  const d = -daysFromToday(ymd);
  if (d <= 0) return "Today";
  if (d === 1) return "Yesterday";
  return `${d} days ago`;
}

// "Good morning" / "Good afternoon" / "Good evening" in Freetown time
export function greeting() {
  const hour = Number(
    new Date().toLocaleString("en-GB", {
      hour: "2-digit",
      hourCycle: "h23",
      timeZone: "Africa/Freetown",
    }),
  );
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
