"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";
import Shirt from "@/components/Shirt";
import TopBar from "@/components/TopBar";
import { api } from "@/lib/api";

// The password is checked on the SERVER (app/api/admin/session).
// It lives in .env.local as ADMIN_PASSWORD and is never sent to the browser.

const LINKS = [
  { href: "/admin", label: "Overview", icon: "SquaresFour" },
  { href: "/admin/register", label: "Register", icon: "ListChecks" },
  { href: "/admin/messages", label: "Messages", icon: "ChatsCircle" },
  { href: "/admin/qr", label: "QR code", icon: "QrCode" },
];

export default function AdminGate({ children }) {
  const [unlocked, setUnlocked] = useState(null); // null = still checking
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const pathname = usePathname();

  // Ask the server: is this browser already logged in? (signed cookie, 8 hours)
  useEffect(() => {
    api
      .session()
      .then((s) => setUnlocked(s.admin))
      .catch(() => setUnlocked(false));
  }, []);

  async function handleUnlock(event) {
    event.preventDefault();
    if (!password) return setError("Enter the admin password.");
    setBusy(true);
    try {
      await api.login(password);
      setUnlocked(true);
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function lock() {
    await api.logout().catch(() => {});
    setUnlocked(false);
    setPassword("");
  }

  if (unlocked === null) return <div className="admin-blank" />;

  // ---------- Login screen ----------
  if (!unlocked) {
    return (
      <div className="fw">
        <div className="duo">
          <TopBar>Organiser</TopBar>
          <section className="duo-left">
            <div className="stack">
              <h1 className="title">Open the register.</h1>
              <p className="lead">
                Enter the admin password to see the full sign-out records.
              </p>

              <form onSubmit={handleUnlock} className="form" noValidate>
                <div className="field">
                  <label htmlFor="pw" className="field-label">
                    Password
                  </label>
                  <div className={`box ${error ? "bad" : ""}`}>
                    <input
                      id="pw"
                      type={show ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "pw-msg" : undefined}
                    />
                    <button
                      type="button"
                      className="eye"
                      onClick={() => setShow(!show)}
                      aria-label={show ? "Hide password" : "Show password"}
                    >
                      <Icon name={show ? "EyeSlash" : "Eye"} size={20} />
                    </button>
                  </div>
                  {error && (
                    <p id="pw-msg" className="field-error" role="alert">
                      <Icon name="WarningCircle" size={14} /> {error}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="btn btn-primary btn-wide"
                  disabled={busy}
                >
                  {busy ? "Checking…" : "Unlock"}
                </button>
              </form>
              <Link href="/" className="quiet-link">
                Back to the Farewell Wall
              </Link>
            </div>
          </section>
          <section className="duo-right duo-art duo-shirt">
            <Shirt />
          </section>
        </div>
      </div>
    );
  }

  // ---------- Dashboard frame ----------
  return (
    <div className="admin ad">
      <aside className="admin-side">
        <div className="admin-brand">
          <p className="admin-brand-name">Farewell Wall</p>
          <p className="admin-brand-role">Admin</p>
        </div>

        <nav className="admin-nav" aria-label="Admin">
          {LINKS.map((l) => {
            const active =
              l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`admin-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
                aria-label={l.label}
              >
                <Icon name={l.icon} weight={active ? "duotone" : "regular"} size={19} />
                <span>{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="admin-side-foot">
          <Link href="/" className="admin-link" aria-label="View the site">
            <Icon name="ArrowSquareOut" size={19} />
            <span>View the site</span>
          </Link>
          <button type="button" className="admin-link" onClick={lock} aria-label="Lock">
            <Icon name="SignOut" size={19} />
            <span>Lock</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">{children}</main>
    </div>
  );
}
