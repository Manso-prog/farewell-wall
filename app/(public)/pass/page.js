"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import FarewellPass from "@/components/FarewellPass";
import MessageButton from "@/components/MessageButton";
import { getMySignout, setMySignout } from "@/lib/local-store";
import { checkSignout, formatIdDigits } from "@/lib/validate";
import { api } from "@/lib/api";

// "Find my pass": brings a pass back on a new phone (name + Registration ID must both match)
function FindPass({ onFound }) {
  const [name, setName] = useState("");
  const [idDigits, setIdDigits] = useState("");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");
    const check = checkSignout({ name, regId: `F-${idDigits}` });
    setErrors(check.errors);
    if (Object.keys(check.errors).length) return;

    setBusy(true);
    try {
      const found = await api.findPass(check.value);
      const entry = { ...found, no: String(found.no).padStart(3, "0") };
      setMySignout(entry); // remember on this phone from now on
      onFound(entry);
    } catch (err) {
      if (Object.keys(err.errors).length) setErrors(err.errors);
      else setFormError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="form find-pass">
      <div>
        <h3 className="find-title">Find my pass</h3>
        <p className="find-text">Already signed out on another phone, or lost your pass? Enter the same name and Registration ID you signed out with.</p>
      </div>

      <div className="field">
        <label htmlFor="find-name" className="field-label">Full name</label>
        <div className={`box ${errors.name || formError ? "bad" : ""}`}>
          <Icon name="User" size={18} />
          <input
            id="find-name"
            placeholder="e.g. Aminata Kamara"
            autoComplete="name"
            autoCapitalize="words"
            value={name}
            onChange={(e) => { setName(e.target.value); setErrors((er) => ({ ...er, name: undefined })); setFormError(""); }}
            aria-invalid={Boolean(errors.name)}
          />
        </div>
        {errors.name && <p className="field-error"><Icon name="WarningCircle" size={14} /> {errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="find-id" className="field-label">Registration ID</label>
        <div className={`box ${errors.regId || formError ? "bad" : ""}`}>
          <Icon name="IdCard" size={18} />
          <span className="box-prefix" aria-hidden="true">F-</span>
          <input
            id="find-id"
            placeholder="22-53416"
            inputMode="numeric"
            autoComplete="off"
            className="tracking"
            value={idDigits}
            onChange={(e) => { setIdDigits(formatIdDigits(e.target.value)); setErrors((er) => ({ ...er, regId: undefined })); setFormError(""); }}
            aria-invalid={Boolean(errors.regId)}
          />
        </div>
        {errors.regId && <p className="field-error"><Icon name="WarningCircle" size={14} /> {errors.regId}</p>}
      </div>

      {formError && <p className="field-error" role="alert"><Icon name="WarningCircle" size={14} /> {formError}</p>}

      <div className="form-actions">
        <button type="submit" className="btn btn-ghost" disabled={busy}>
          <Icon name="MagnifyingGlass" size={18} /> {busy ? "Searching…" : "Find my pass"}
        </button>
      </div>
    </form>
  );
}

// "My pass" tab: the student's own farewell pass, whenever they want to see it again.
export default function PassPage() {
  const [mine, setMine] = useState(undefined); // undefined = still checking
  const [justFound, setJustFound] = useState(false);

  useEffect(() => {
    setMine(getMySignout());
  }, []);

  if (mine === undefined) return <article className="page" />;

  if (!mine) {
    return (
      <article className="page">
        <header className="page-head">
          <p className="kicker">My pass</p>
          <h2 className="page-title">No pass <span className="accent">yet</span></h2>
        </header>
        <p className="lede">Your farewell pass appears here after you sign out. It takes under a minute.</p>
        <Link href="/signout" className="btn btn-primary btn-cta">
          <Icon name="Signature" size={18} /> Sign out now
        </Link>
        <FindPass onFound={(entry) => { setMine(entry); setJustFound(true); }} />
      </article>
    );
  }

  return (
    <article className="page">
      <header className="page-head">
        <p className="kicker">My pass</p>
        <h2 className="page-title">Your farewell <span className="accent">pass</span></h2>
      </header>
      <p className="lede">Show this to the organiser if they ask whether you signed out.</p>
      {justFound && (
        <p className="banner-ok" role="status">
          <Icon name="SealCheck" weight="duotone" size={18} />
          <span>Pass found and saved on this phone.</span>
        </p>
      )}
      <FarewellPass entry={mine} />
      <div className="form-actions">
        <MessageButton signoutId={mine.id} />
        <Link href="/wall" className="btn btn-ghost">Read the wall</Link>
      </div>
    </article>
  );
}
