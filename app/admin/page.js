"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import AdminTop from "@/components/admin/AdminTop";
import Signature from "@/components/Signature";
import CountUp from "@/components/CountUp";
import { downloadCsv } from "@/lib/export-csv";
import { useAdminData } from "@/lib/use-admin-data";
import {
  formatTime,
  shortName,
  formatDate,
  daysFromToday,
  daysAgo,
} from "@/lib/sample-data";

// "In 3 days", "Tomorrow", "Today", "Passed 6 days ago"
function countdown(ymd) {
  const d = daysFromToday(ymd);
  if (d === 0) return { text: "Today", soon: true };
  if (d === 1) return { text: "Tomorrow", soon: true };
  if (d > 1) return { text: `In ${d} days`, soon: true };
  return { text: `Passed ${-d} ${d === -1 ? "day" : "days"} ago`, soon: false };
}

// Event date: the organiser picks it here; students see it at the top of Home
function EventDatePanel({ eventDate, onSave }) {
  const [value, setValue] = useState(eventDate || "");
  const [state, setState] = useState("idle"); // idle | saving | saved

  useEffect(() => {
    setValue(eventDate || "");
  }, [eventDate]);

  const left = value ? countdown(value) : null; // "In 3 days"

  async function save() {
    setState("saving");
    const worked = await onSave(value);
    setState(worked ? "saved" : "idle");
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <h2 className="panel-title">Event date</h2>
        {left && (
          <span className={`countdown ${left.soon ? "is-soon" : "is-past"}`}>
            {left.text}
          </span>
        )}
      </div>
      <div className="date-row">
        <label htmlFor="event-date" className="sr-only">
          Event date
        </label>
        <input
          id="event-date"
          type="date"
          className="date-input"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setState("idle");
          }}
        />
        {/* Save only appears when there is something to save */}
        {value !== (eventDate || "") && (
          <button
            type="button"
            className="btn btn-primary btn-sm save-in"
            onClick={save}
            disabled={state === "saving"}
          >
            <Icon name="Check" size={16} /> {state === "saving" ? "Saving…" : "Save"}
          </button>
        )}
        {state === "saved" && (
          <span className="saved-note" role="status">
            <Icon name="SealCheck" size={15} /> Saved
          </span>
        )}
      </div>
      <p className="muted-small">Students see: {formatDate(eventDate)}</p>
    </section>
  );
}

export default function AdminOverview() {
  const {
    ready,
    error,
    signouts,
    notes,
    hidden,
    isOpen,
    eventDate,
    toggleOpen,
    toggleHidden,
    saveEventDate,
    messageFor,
    reload,
  } = useAdminData();
  if (!ready) return null;

  const withoutMessage = signouts.filter((s) => !messageFor(s.name)).length;
  const last = signouts[0];

  const visible = notes.length - hidden.length;
  const kpis = [
    {
      label: "Signed out",
      value: signouts.length,
      unit: signouts.length === 1 ? "student" : "students",
    },
    { label: "Messages", value: visible, unit: "on the wall" },
    {
      label: "Last sign-out",
      value: last ? formatTime(last.time).split(", ")[1] : "—",
      sub: last
        ? `${formatTime(last.time).split(", ")[0]} · ${daysAgo(last.time)}`
        : "Nobody yet",
    },
    {
      label: "Without a message",
      value: withoutMessage,
      unit: withoutMessage === 1 ? "student" : "students",
    },
  ];

  return (
    <>
      <AdminTop title="Overview" isOpen={isOpen} onToggle={toggleOpen} />

      {error && (
        <p className="load-error" role="alert">
          <Icon name="WarningCircle" size={16} /> {error}
          <button type="button" className="btn btn-ghost btn-sm" onClick={reload}>
            Try again
          </button>
        </p>
      )}

      <ul className="kpis">
        {kpis.map((k) => (
          <li key={k.label} className="kpi">
            <p className="kpi-label">{k.label}</p>
            <p className={`kpi-value ${typeof k.value === "number" ? "" : "is-text"}`}>
              {typeof k.value === "number" ? <CountUp to={k.value} /> : k.value}
              {k.unit && <small>{k.unit}</small>}
            </p>
            {k.sub && <p className="kpi-sub">{k.sub}</p>}
          </li>
        ))}
      </ul>

      <div className="ad-grid">
        <section className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Latest sign-outs</h2>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => downloadCsv(signouts, messageFor)}
            >
              <Icon name="DownloadSimple" size={16} /> Export CSV
            </button>
          </div>
          {/* Latest 5 as compact rows; the full table (with Remove) is on the Register page */}
          <ul className="reg-list">
            {signouts.slice(0, 5).map((r) => {
              const msg = messageFor(r.name);
              return (
                <li key={r.id} className="reg-row">
                  <span className="reg-no">{r.no}</span>
                  <div className="reg-who">
                    <p className="reg-name">{r.name}</p>
                    <p className="reg-meta">
                      {r.regId} · {formatTime(r.time)}
                    </p>
                  </div>
                  <span className="reg-msg">{msg || "No message"}</span>
                  <Signature name={shortName(r.name)} hand={r.hand} />
                </li>
              );
            })}
            {signouts.length === 0 && (
              <li className="lede">Nobody has signed out yet.</li>
            )}
          </ul>
          {signouts.length > 5 && (
            <Link href="/admin/register" className="link">
              See all {signouts.length} <Icon name="ArrowRight" size={14} />
            </Link>
          )}
        </section>

        <div className="ad-side">
          <EventDatePanel eventDate={eventDate} onSave={saveEventDate} />

          <section className="panel">
            <div className="panel-head">
              <h2 className="panel-title">Latest messages</h2>
              <Link href="/admin/messages" className="link">
                Manage all <Icon name="ArrowRight" size={14} />
              </Link>
            </div>
            <ul className="msg-list">
              {notes.slice(0, 3).map((n) => (
                <li
                  key={n.id}
                  className={`msg-row ${hidden.includes(n.id) ? "is-hidden" : ""}`}
                >
                  <div>
                    <p className="msg-row-text">“{n.text}”</p>
                    <p className="muted-small">
                      <span className="rose">{shortName(n.from)}</span>
                      {n.to && ` → ${n.to}`} · {formatTime(n.time)}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => toggleHidden(n.id)}
                  >
                    <Icon name={hidden.includes(n.id) ? "Eye" : "EyeSlash"} size={16} />{" "}
                    {hidden.includes(n.id) ? "Show" : "Hide"}
                  </button>
                </li>
              ))}
              {notes.length === 0 && <li className="lede">No messages yet.</li>}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
