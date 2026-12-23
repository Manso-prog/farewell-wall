"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import PassScreen from "@/components/PassScreen";
import GhostPass from "@/components/GhostPass";
import TopBar from "@/components/TopBar";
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
        <h2 className="subtitle">Find my pass</h2>
        <p className="lead">Already signed out on another phone, or lost your pass? Enter the same name and Registration ID you signed out with.</p>
      </div>

      <div className="field">
        <label htmlFor="find-name" className="field-label">Full name</label>
        <div className={`box ${errors.name || formError ? "bad" : ""}`}>
          <input
            id="find-name"
            placeholder="Aminata Kamara"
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
          <span className="box-prefix" aria-hidden="true">F-</span>
          <input
            id="find-id"
            placeholder="22-53416"
            inputMode="numeric"
            autoComplete="off"
            value={idDigits}
            onChange={(e) => { setIdDigits(formatIdDigits(e.target.value)); setErrors((er) => ({ ...er, regId: undefined })); setFormError(""); }}
            aria-invalid={Boolean(errors.regId)}
          />
        </div>
        {errors.regId && <p className="field-error"><Icon name="WarningCircle" size={14} /> {errors.regId}</p>}
      </div>

      {formError && <p className="field-error" role="alert"><Icon name="WarningCircle" size={14} /> {formError}</p>}

      <button type="submit" className="btn btn-ghost btn-wide" disabled={busy}>
        {busy ? "Searching…" : "Find my pass"}
      </button>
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

  if (mine === undefined) return <div className="wide" />;

  if (!mine) {
    return (
      <div className="duo">
        <TopBar>My pass</TopBar>
        <section className="duo-left">
          <div className="stack">
            <h1 className="title">No pass yet.</h1>
            <p className="lead">Your farewell pass appears here after you sign out. It takes under a minute.</p>
            <div className="actions"><Link href="/signout" className="btn btn-primary">Sign out</Link></div>
          </div>
          <FindPass onFound={(entry) => { setMine(entry); setJustFound(true); }} />
        </section>
        <section className="duo-right duo-art"><GhostPass /></section>
      </div>
    );
  }

  return (
    <PassScreen
      entry={mine}
      title="Your farewell pass."
      text={justFound ? "Found, and saved on this phone." : "Show this to the organiser if they ask whether you signed out."}
    />
  );
}
