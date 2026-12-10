"use client";

import Icon from "@/components/Icon";

// Top bar of every admin page: title + register status + open/close button
export default function AdminTop({ title, isOpen, onToggle, children }) {
  return (
    <header className="admin-top">
      <div>
        <p className="kicker">Admin · Course farewell 2026</p>
        <h1 className="admin-title">{title}</h1>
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
