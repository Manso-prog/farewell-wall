"use client";

import { useEffect, useState } from "react";
import { daysFromToday } from "@/lib/sample-data";

// "Today", "Tomorrow", "In 3 days", "6 days ago"
function countdown(date) {
  const days = daysFromToday(date);

  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days === -1) return "Yesterday";
  if (days > 1) return `In ${days} days`;
  return `${-days} days ago`;
}

// The event date. Save appears only after the date was changed.
export default function EventDate({ savedDate, onSave }) {
  const [date, setDate] = useState(savedDate || "");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setDate(savedDate || "");
  }, [savedDate]);

  const isChanged = date !== (savedDate || "");

  async function save() {
    setBusy(true);
    await onSave(date);
    setBusy(false);
  }

  return (
    <div className="event-date">
      <label htmlFor="event-date">Event date</label>
      <input
        id="event-date"
        type="date"
        value={date}
        onChange={(event) => setDate(event.target.value)}
      />
      {isChanged ? (
        <button type="button" className="btn btn-primary" onClick={save} disabled={busy}>
          {busy ? "Saving…" : "Save"}
        </button>
      ) : (
        <p role="status">{date ? countdown(date) : "Not set yet"}</p>
      )}
    </div>
  );
}
