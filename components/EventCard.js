"use client";

import { useState, useEffect } from "react";
import Icon from "./Icon";
import CountUp from "./CountUp";
import { EVENT, formatDate } from "@/lib/sample-data";
import { useSettings } from "@/lib/use-settings";
import QrCode from "./admin/QrCode";

// The card at the top (phone) or on the left (laptop), like the profile card in a portfolio.
export default function EventCard() {
  const [open, setOpen] = useState(false); // details are folded on phones
  // Date, open/closed and live counts come from the database (set by the admin)
  const { settings } = useSettings();

  // The QR points to wherever the site is running (the Vercel link when live)
  const [site, setSite] = useState({ url: "", host: "" });
  useEffect(() => { setSite({ url: window.location.origin, host: window.location.host }); }, []);
  const isOpen = settings ? settings.isOpen : true;
  const loading = "…";

  const facts = [
    { icon: "CalendarBlank", label: "Date", value: settings ? formatDate(settings.eventDate) : loading },
    { icon: "SealCheck", label: "Status", value: isOpen ? "Register open" : "Register closed", ok: isOpen },
    { icon: "UsersThree", label: "Signed out", value: settings ? <><CountUp to={settings.counts.signed} /> {settings.counts.signed === 1 ? "student" : "students"}</> : loading },
    { icon: "ChatsCircle", label: "Messages", value: settings ? <><CountUp to={settings.counts.messages} /> posted</> : loading },
  ];

  return (
    <aside className="event-card gb">
      <div className="event-head">
        <div className="event-avatar gb">
          <span className="text-gradient">FW</span>
        </div>

        <div className="event-id">
          <h1 className="event-name">{EVENT.name}</h1>
          <div className="event-tags">
            <span className="tag">{EVENT.title}</span>
            {isOpen ? <span className="live"><i />Open</span> : <span className="tag">Closed</span>}
          </div>
        </div>

        <button
          type="button"
          className="event-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="event-details"
        >
          <span className="sr-only">Show event details</span>
          <Icon name="CaretDown" size={16} className={open ? "flip" : ""} />
        </button>
      </div>

      <div id="event-details" className={`event-details ${open ? "open" : ""}`}>
        <div className="separator" />
        <ul className="event-facts">
          {facts.map((f) => (
            <li key={f.label}>
              <span className={`icon-box ${f.ok ? "ok" : ""}`}>
                <Icon name={f.icon} weight="duotone" size={18} />
              </span>
              <div>
                <p className="fact-label">{f.label}</p>
                <p className="fact-value">{f.value}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Laptops only: a QR code to this site, so others can scan it from the screen */}
        <div className="qr-slot gb">
          <div className="qr-side">
            <QrCode value={site.url} className="qr-code-side" />
            <p className="qr-side-title">Scan to sign out</p>
            <p className="qr-side-url">{site.host}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
