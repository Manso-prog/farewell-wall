"use client";

import { useState, useEffect } from "react";
import Icon from "@/components/Icon";
import Signature from "@/components/Signature";
import TopBar from "@/components/TopBar";
import { formatTime } from "@/lib/sample-data";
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
    api
      .notes()
      .then((list) => {
        setNotes(list);
        setError("");
      })
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    load();
    setJustPosted(new URLSearchParams(window.location.search).get("posted") === "1");
    const timer = setInterval(load, 30000);
    return () => clearInterval(timer);
  }, []);

  // A message with no name in "to" is for everyone
  function matchesFilter(note) {
    if (filter === "everyone") return !note.to;
    if (filter === "classmate") return Boolean(note.to);
    return true; // "all"
  }

  const shown = (notes ?? []).filter(matchesFilter);

  return (
    <div className="duo">
      <TopBar>
        {notes && `${notes.length} ${notes.length === 1 ? "message" : "messages"}`}
      </TopBar>
      <header className="duo-left wall-head">
        <div className="stack">
          <h1 className="title">Messages from the class.</h1>
          {justPosted && (
            <p className="banner-ok" role="status">
              <Icon name="SealCheck" size={18} />{" "}
              <span>Your message is on the wall. Thank you, and goodbye for now.</span>
            </p>
          )}
          {/* Same look as the tab bar: grey track, white chip on the chosen filter */}
          <div className="seg" role="group" aria-label="Filter messages">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`seg-btn ${filter === f.id ? "on" : ""}`}
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="duo-right wall-list">
        {error && (
          <p className="load-error" role="alert">
            <Icon name="WarningCircle" size={16} /> {error}
            <button type="button" className="btn btn-ghost" onClick={load}>
              Try again
            </button>
          </p>
        )}
        {notes === null && !error && <p className="lead">Loading messages…</p>}
        {notes && shown.length === 0 && (
          <p className="lead">
            {notes.length === 0
              ? "No messages yet. Sign out, then leave the first one."
              : "No messages here yet."}
          </p>
        )}
        <ul className="notes">
          {shown.map((n) => (
            <li key={n.id}>
              {n.to && <p className="note">To {n.to}</p>}
              <p className="note-text">{n.text}</p>
              <div className="note-foot">
                <Signature name={n.from} hand={n.hand} />
                {/* The name again in plain letters, because handwriting can be misread */}
                <span className="note">
                  {n.from.split(" ")[0]}, {formatTime(n.time)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
