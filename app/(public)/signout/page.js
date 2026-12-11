"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import FarewellPass from "@/components/FarewellPass";
import MessageButton from "@/components/MessageButton";
import { getMySignout, setMySignout, clearMySignout } from "@/lib/local-store";
import { checkSignout, tidyName, formatIdDigits } from "@/lib/validate";
import { api } from "@/lib/api";
import { notifyChange, useSettings } from "@/lib/use-settings";

// Registration ID looks like F-22-53416. The "F-" is shown for the student;
// they type only the numbers and the dash after the year is added (formatIdDigits).
export default function SignOutPage() {
  const [name, setName] = useState("");
  const [idDigits, setIdDigits] = useState(""); // "22-53416" (without the "F-")
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(""); // problems not tied to one box
  const [busy, setBusy] = useState(false);
  const [mine, setMine] = useState(undefined); // this device's sign-out (undefined = still checking)
  const { settings } = useSettings(); // is the register open?

  // Already signed out on this device?
  useEffect(() => {
    setMine(getMySignout());
  }, []);

  const regId = `F-${idDigits}`;
  const check = checkSignout({ name, regId }); // the same rules the server uses
  const nameOk = name && !check.errors.name;
  const regIdOk = idDigits && !check.errors.regId;

  // Check one field when the user leaves it (no red while they're still typing)
  function checkOnBlur(field) {
    if (field === "name" && name) setErrors((e) => ({ ...e, name: check.errors.name }));
    if (field === "regId" && idDigits) setErrors((e) => ({ ...e, regId: check.errors.regId }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");
    setErrors(check.errors);
    if (Object.keys(check.errors).length > 0) return;

    setBusy(true);
    try {
      // The server checks everything again, saves it, and records the time
      const saved = await api.signOut(check.value);
      const entry = { ...saved, no: String(saved.no).padStart(3, "0") };
      setMySignout(entry); // remember on this device
      setMine(entry);      // show the success screen
      notifyChange();      // update the counts in the sidebar
    } catch (err) {
      if (Object.keys(err.errors).length) setErrors(err.errors);
      else setFormError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function signOutSomeoneElse() {
    clearMySignout();
    setMine(null);
    setName("");
    setIdDigits("");
    setErrors({});
    setFormError("");
  }

  if (mine === undefined) return <article className="page" />;

  // ---------- Register closed by the admin (and this phone hasn't signed out) ----------
  if (!mine && settings && !settings.isOpen) {
    return (
      <article className="page">
        <span className="closed-icon" aria-hidden="true"><Icon name="Lock" size={24} /></span>
        <header className="page-head">
          <h2 className="page-title">The register is <span className="accent">closed.</span></h2>
        </header>
        <p className="lede">Sign-outs aren&apos;t being taken right now. If you still need to sign out, speak to the organiser.</p>
        <div className="hero-actions">
          <Link href="/wall" className="btn btn-primary"><Icon name="Cards" size={18} /> Read the wall</Link>
          <Link href="/pass" className="btn btn-ghost"><Icon name="Ticket" size={18} /> Find my pass</Link>
        </div>
      </article>
    );
  }

  // ---------- Success: shown right after signing out, and whenever they come back ----------
  if (mine) {
    return (
      <article className="page">
        <div className="progress" aria-hidden="true"><span className="on" /><span /></div>
        <span className="success-badge"><Icon name="Check" weight="bold" size={26} /></span>
        <header className="page-head">
          <h2 className="page-title">You&apos;re signed out, <span className="accent">{mine.name.split(" ")[0]}.</span></h2>
        </header>
        <p className="lede">Thank you for being part of the course. Your entry is in the farewell register.</p>

        <FarewellPass entry={mine} />

        <div className="form-actions">
          <MessageButton signoutId={mine.id} />
          <Link href="/wall" className="btn btn-ghost">Read the wall</Link>
        </div>
        <button type="button" className="text-btn" onClick={signOutSomeoneElse}>Not you? Sign out someone else</button>
      </article>
    );
  }

  // ---------- The form ----------
  return (
    <article className="page">
      <header className="page-head">
        <p className="greeting">Step 1 of 2</p>
        <div className="progress" aria-hidden="true"><span className="on" /><span /></div>
        <h2 className="page-title">Sign <span className="accent">out.</span></h2>
      </header>
      <p className="lede">Add your name to the farewell register. We&apos;ll record the date and time for you.</p>

      {/* noValidate: we show our own messages instead of the browser's */}
      <form onSubmit={handleSubmit} noValidate className="form">
        <div className="field">
          <label htmlFor="name" className="field-label">Full name</label>
          <div className={`box ${errors.name ? "bad" : ""}`}>
            <Icon name="User" size={18} />
            <input
              id="name"
              placeholder="e.g. Aminata Kamara"
              autoComplete="name"
              autoCapitalize="words"
              value={name}
              onChange={(e) => { setName(e.target.value); setErrors((er) => ({ ...er, name: undefined })); }}
              onBlur={() => { setName(tidyName(name)); checkOnBlur("name"); }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby="name-msg"
            />
            {nameOk && <Icon name="Check" weight="bold" size={18} className="box-ok" />}
          </div>
          {errors.name && <p id="name-msg" className="field-error"><Icon name="WarningCircle" size={14} /> {errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="regId" className="field-label">Registration ID</label>
          <div className={`box ${errors.regId ? "bad" : ""}`}>
            <Icon name="IdCard" size={18} />
            <span className="box-prefix" aria-hidden="true">F-</span>
            <input
              id="regId"
              placeholder="22-53416"
              inputMode="numeric"
              autoComplete="off"
              className="tracking"
              value={idDigits}
              onChange={(e) => {
                setIdDigits(formatIdDigits(e.target.value)); // numbers only, dash added
                setErrors((er) => ({ ...er, regId: undefined }));
              }}
              onBlur={() => checkOnBlur("regId")}
              aria-invalid={Boolean(errors.regId)}
              aria-describedby="regid-msg"
            />
            {regIdOk && <Icon name="Check" weight="bold" size={18} className="box-ok" />}
          </div>
          {errors.regId
            ? <p id="regid-msg" className="field-error"><Icon name="WarningCircle" size={14} /> {errors.regId}</p>
            : <p id="regid-msg" className="field-hint">Type the numbers only. The dashes are added for you.</p>}
        </div>

        {formError && <p className="field-error" role="alert"><Icon name="WarningCircle" size={14} /> {formError}</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? "Signing out…" : <>Sign out <Icon name="ArrowRight" size={18} /></>}
          </button>
          <p className="privacy"><Icon name="Lock" size={14} /> Your ID is only seen by the organiser</p>
        </div>
      </form>
    </article>
  );
}
