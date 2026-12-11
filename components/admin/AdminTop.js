"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { greeting } from "@/lib/sample-data";

// Top bar of every admin page: greeting, title (with an optional blue word),
// register status and open/close button
export default function AdminTop({ title, accent, isOpen, onToggle, children }) {
  const [hello, setHello] = useState("Admin");
  useEffect(() => { setHello(greeting()); }, []); // in the browser, so the time is right

  return (
    <header className="admin-top">
      <div>
        <p className="kicker">{hello} · Course farewell 2026</p>
        <h1 className="admin-title">{title}{accent && <> <span className="accent">{accent}</span></>}</h1>
      </div>
      <div className="admin-top-actions">
        {children}
        {onToggle && (
          <>
            <span className={`status ${isOpen ? "on" : "off"}`}><i />{isOpen ? "Register open" : "Register closed"}</span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onToggle}>
              {isOpen ? "Close register" : "Reopen register"}
            </button>
          </>
        )}
      </div>
    </header>
  );
}
