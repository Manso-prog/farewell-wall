"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import AdminTop from "@/components/admin/AdminTop";
import { useAdminData } from "@/lib/use-admin-data";
import { formatTime } from "@/lib/sample-data";

export default function MessagesPage() {
  const { ready, notes, hidden, toggleHidden } = useAdminData();
  const [view, setView] = useState("visible");
  if (!ready) return null;

  const shown = notes.filter((n) =>
    view === "visible" ? !hidden.includes(n.id) : hidden.includes(n.id),
  );

  return (
    <>
      <AdminTop title="Messages" />

      <section className="panel">
        <div className="seg seg-2" role="group" aria-label="Show">
          <button
            type="button"
            className={`seg-btn ${view === "visible" ? "on" : ""}`}
            aria-pressed={view === "visible"}
            onClick={() => setView("visible")}
          >
            On the wall ({notes.length - hidden.length})
          </button>
          <button
            type="button"
            className={`seg-btn ${view === "hidden" ? "on" : ""}`}
            aria-pressed={view === "hidden"}
            onClick={() => setView("hidden")}
          >
            Hidden ({hidden.length})
          </button>
        </div>
        <p className="muted-small">
          Hidden messages disappear from the public wall. You can show them again at any
          time.
        </p>

        <ul className="msg-list">
          {shown.map((n) => (
            <li key={n.id} className="msg-row">
              <div>
                <p className="msg-row-text">“{n.text}”</p>
                <p className="muted-small">
                  <span className="rose">{n.from}</span>
                  {n.to && ` → ${n.to}`} · {formatTime(n.time)}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => toggleHidden(n.id)}
              >
                <Icon name={view === "visible" ? "EyeSlash" : "Eye"} size={16} />{" "}
                {view === "visible" ? "Hide" : "Show"}
              </button>
            </li>
          ))}
          {shown.length === 0 && <li className="lede">Nothing here.</li>}
        </ul>
      </section>
    </>
  );
}
