"use client";

import { useState, useEffect } from "react";
import Icon from "@/components/Icon";
import { initials, shortName, formatTime } from "@/lib/sample-data";
import { api } from "@/lib/api";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "everyone", label: "Everyone" },
  { id: "classmate", label: "Classmates" },
];

export default function WallPage() {
  const [notes, setNotes] = useState(null); // null = loading
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [justPosted, setJustPosted] = useState(false);

  // Messages from the database (hidden ones are already left out by the server).
  // Refreshes every 30 seconds, so new messages appear on their own.
  function load() {
    api.notes()
      .then((list) => { setNotes(list); setError(""); })
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    load();
    setJustPosted(new URLSearchParams(window.location.search).get("posted") === "1");
    const timer = setInterval(load, 30000);
    return () => clearInterval(timer);
  }, []);

  if (notes === null) {
    return (
      <article className="page">
        <header className="page-head">
          <h2 className="page-title">The wall<span className="text-gradient">.</span></h2>
        </header>
        {error
          ? <p className="load-error" role="alert"><Icon name="WarningCircle" size={16} /> {error}
              <button type="button" className="btn btn-ghost btn-sm" onClick={load}>Try again</button></p>
          : <p className="lede">Loading messages…</p>}
      </article>
    );
  }

  const shown = notes.filter((n) =>
    filter === "all" ? true : filter === "everyone" ? !n.to : Boolean(n.to)
  );

  return (
    <article className="page">
      <header className="page-head">
        <p className="kicker">{notes.length} {notes.length === 1 ? "message" : "messages"}</p>
        <h2 className="page-title">The wall<span className="text-gradient">.</span></h2>
      </header>

      {justPosted && (
        <p className="banner-ok" role="status">
          <Icon name="SealCheck" weight="duotone" size={18} />
          <span>Your message is on the wall. Thank you, and goodbye for now.</span>
        </p>
      )}

      {/* Same look as the tab bar: grey track, white chip on the chosen filter */}
      <div className="seg" role="group" aria-label="Filter messages">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" className={`seg-btn ${filter === f.id ? "on" : ""}`} onClick={() => setFilter(f.id)} aria-pressed={filter === f.id}>
            {f.label}
          </button>
        ))}
      </div>

      <ul className="wall-grid">
        {shown.map((n, i) => (
          <li key={n.id} className={`wall-note gb ${i === 0 && justPosted ? "is-new" : ""}`}>
            {n.to && <p className="to-tag">To {n.to}</p>}
            <p className="wall-text">{n.text}</p>
            <div className="wall-foot">
              <span className="msg-avatar small gb">{initials(n.from)}</span>
              <div>
                <p className="rose">{shortName(n.from)}</p>
                <p className="muted-small">{formatTime(n.time)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {shown.length === 0 && (
        <p className="lede">{notes.length === 0 ? "No messages yet. Be the first to leave one." : "No messages here yet."}</p>
      )}
    </article>
  );
}
