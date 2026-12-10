"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import AdminTop from "@/components/admin/AdminTop";
import RegisterTable from "@/components/admin/RegisterTable";
import CountUp from "@/components/CountUp";
import { downloadCsv } from "@/lib/export-csv";
import { useAdminData } from "@/lib/use-admin-data";
import { formatTime, shortName, formatDate } from "@/lib/sample-data";

// Event date: the organiser picks it here; students see it in the sidebar
function EventDatePanel({ eventDate, onSave }) {
  const [value, setValue] = useState(eventDate || "");
  const [state, setState] = useState("idle"); // idle | saving | saved

  useEffect(() => { setValue(eventDate || ""); }, [eventDate]);

  async function save() {
    setState("saving");
    setState((await onSave(value)) ? "saved" : "idle");
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <h2 className="panel-title">Event date</h2>
      </div>
      <div className="date-row">
        <label htmlFor="event-date" className="sr-only">Event date</label>
        <input
          id="event-date"
          type="date"
          className="date-input"
          value={value}
          onChange={(e) => { setValue(e.target.value); setState("idle"); }}
        />
        <button type="button" className="btn btn-primary btn-sm" onClick={save} disabled={state === "saving" || value === (eventDate || "")}>
          <Icon name="Check" size={16} /> {state === "saving" ? "Saving…" : "Save"}
        </button>
        {state === "saved" && <span className="saved-note" role="status"><Icon name="SealCheck" size={15} /> Saved</span>}
      </div>
      <p className="muted-small">Students see: {formatDate(eventDate)}</p>
    </section>
  );
}

export default function AdminOverview() {
  const { ready, error, signouts, notes, hidden, isOpen, eventDate, toggleOpen, toggleHidden, saveEventDate, messageFor, reload } = useAdminData();
  if (!ready) return null;

  const withoutMessage = signouts.filter((s) => !messageFor(s.name)).length;
  const last = signouts[0];

  const kpis = [
    { label: "Signed out", value: signouts.length, icon: "UsersThree" },
    { label: "Messages", value: notes.length - hidden.length, icon: "ChatsCircle" },
    { label: "Last sign-out", value: last ? formatTime(last.time).split(", ")[1] : "—", icon: "Clock" },
    { label: "No message", value: withoutMessage, icon: "EnvelopeSimpleOpen" },
  ];

  return (
    <>
      <AdminTop title="Overview" isOpen={isOpen} onToggle={toggleOpen} />

      {error && (
        <p className="load-error" role="alert"><Icon name="WarningCircle" size={16} /> {error}
          <button type="button" className="btn btn-ghost btn-sm" onClick={reload}>Try again</button></p>
      )}

      <ul className="kpis">
        {kpis.map((k) => (
          <li key={k.label} className="kpi">
            <span className="icon-box"><Icon name={k.icon} weight="duotone" size={20} /></span>
            <div>
              <p className="label">{k.label}</p>
              <p className="kpi-value">{typeof k.value === "number" ? <CountUp to={k.value} /> : k.value}</p>
            </div>
          </li>
        ))}
      </ul>

      <EventDatePanel eventDate={eventDate} onSave={saveEventDate} />

      <section className="panel">
        <div className="panel-head">
          <h2 className="panel-title">Register</h2>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => downloadCsv(signouts, messageFor)}>
            <Icon name="DownloadSimple" size={16} /> Export CSV
          </button>
        </div>
        <RegisterTable rows={signouts.slice(0, 5)} messageFor={messageFor} />
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2 className="panel-title">Latest messages</h2>
          <Link href="/admin/messages" className="link">Manage all <Icon name="ArrowRight" size={14} /></Link>
        </div>
        <ul className="msg-list">
          {notes.slice(0, 3).map((n) => (
            <li key={n.id} className={`msg-row ${hidden.includes(n.id) ? "is-hidden" : ""}`}>
              <div>
                <p className="msg-row-text">“{n.text}”</p>
                <p className="muted-small"><span className="rose">{shortName(n.from)}</span>{n.to && ` → ${n.to}`} · {formatTime(n.time)}</p>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => toggleHidden(n.id)}>
                <Icon name={hidden.includes(n.id) ? "Eye" : "EyeSlash"} size={16} /> {hidden.includes(n.id) ? "Show" : "Hide"}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
