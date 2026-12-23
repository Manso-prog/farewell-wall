"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import Cloth from "@/components/Cloth";
import PassScreen from "@/components/PassScreen";
import Shirt from "@/components/Shirt";
import TopBar from "@/components/TopBar";
import { getMySignout, setMySignout, clearMySignout } from "@/lib/local-store";
import { checkSignout, tidyName, formatIdDigits } from "@/lib/validate";
import { shortName } from "@/lib/sample-data";
import { HANDS } from "@/lib/signature";
import { api } from "@/lib/api";
import { notifyChange, useSettings } from "@/lib/use-settings";

// Registration ID looks like F-22-53416. The "F-" is shown for the student;
// they type only the numbers and the dash after the year is added (formatIdDigits).
export default function SignOutPage() {
  const [name, setName] = useState("");
  const [idDigits, setIdDigits] = useState(""); // "22-53416" (without the "F-")
  const [hand, setHand] = useState(0); // signature style: 0, 1 or 2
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
      const saved = await api.signOut({ ...check.value, hand });
      const entry = { ...saved, no: String(saved.no).padStart(3, "0") };
      setMySignout(entry); // remember on this device
      setMine(entry);      // show the success screen
      window.scrollTo(0, 0);
      notifyChange();      // update the shirt and the counts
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
    setHand(0);
    setErrors({});
    setFormError("");
  }

  if (mine === undefined) return <div className="wide" />;

  // ---------- Register closed by the admin (and this phone hasn't signed out) ----------
  if (!mine && settings && !settings.isOpen) {
    return (
      <div className="duo">
        <TopBar>Closed</TopBar>
        <section className="duo-left"><div className="stack">
        <h1 className="title">Sign-out is closed.</h1>
        <p className="lead">Names aren&apos;t being taken right now. If you still need to sign out, speak to the organiser.</p>
        <div className="actions">
          <Link href="/wall" className="btn btn-primary">Read the wall</Link>
          <Link href="/pass" className="btn btn-ghost">Find my pass</Link>
        </div>
        </div></section>
        <section className="duo-right duo-art duo-shirt"><Shirt /></section>
      </div>
    );
  }

  // ---------- Success: shown right after signing out, and whenever they come back ----------
  if (mine) {
    return (
      <PassScreen
        entry={mine}
        title={`Thank you, ${mine.name.split(" ")[0]}.`}
        text={`You are number ${Number(mine.no) || "…"} to sign out.`}
      >
        <button type="button" className="quiet-link" onClick={signOutSomeoneElse}>Not you? Sign out someone else</button>
      </PassScreen>
    );
  }

  // ---------- The form ----------
  const typed = tidyName(name);

  return (
    <div className="split">
      {/* The signature appears here while they type */}
      <section className="split-side side-sign">
        <TopBar>Step 1 of 2</TopBar>
        <div className="side-center"><Cloth name={typed && shortName(typed)} hand={hand} /></div>
      </section>

      <section className="split-main">
        <div className="stack">
          <h1 className="title">Sign your name.</h1>

          {/* noValidate: we show our own messages instead of the browser's */}
          <form onSubmit={handleSubmit} noValidate className="form">
            <div className="field">
              <label htmlFor="name" className="field-label">Full name</label>
              <div className={`box ${errors.name ? "bad" : ""}`}>
                <input
                  id="name"
                  placeholder="Aminata Kamara"
                  autoComplete="name"
                  autoCapitalize="words"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setErrors((er) => ({ ...er, name: undefined })); }}
                  onBlur={() => { setName(tidyName(name)); checkOnBlur("name"); }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-msg" : undefined}
                />
                {nameOk && <Icon name="Check" size={18} className="box-ok" />}
              </div>
              {errors.name && <p id="name-msg" className="field-error"><Icon name="WarningCircle" size={14} /> {errors.name}</p>}
            </div>

            <div className="field">
              <span id="style-label" className="field-label">Signature style</span>
              <div className="hands" role="group" aria-labelledby="style-label">
                {HANDS.map((h, i) => (
                  <button
                    key={h.font}
                    type="button"
                    className={`hand hand-${i + 1}`}
                    style={{ fontFamily: h.font }}
                    aria-label={`Signature style ${i + 1}`}
                    aria-pressed={hand === i}
                    onClick={() => setHand(i)}
                  >
                    {(typed.split(" ")[0] || "Name").slice(0, 9)}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label htmlFor="regId" className="field-label">Registration ID</label>
              <div className={`box ${errors.regId ? "bad" : ""}`}>
                <span className="box-prefix" aria-hidden="true">F-</span>
                <input
                  id="regId"
                  placeholder="22-53416"
                  inputMode="numeric"
                  autoComplete="off"
                  value={idDigits}
                  onChange={(e) => {
                    setIdDigits(formatIdDigits(e.target.value)); // numbers only, dash added
                    setErrors((er) => ({ ...er, regId: undefined }));
                  }}
                  onBlur={() => checkOnBlur("regId")}
                  aria-invalid={Boolean(errors.regId)}
                  aria-describedby="regid-msg"
                />
                {regIdOk && <Icon name="Check" size={18} className="box-ok" />}
              </div>
              {errors.regId
                ? <p id="regid-msg" className="field-error"><Icon name="WarningCircle" size={14} /> {errors.regId}</p>
                : <p id="regid-msg" className="note">Your signature shows on the shirt. Only the organiser sees your ID.</p>}
            </div>

            {formError && <p className="field-error" role="alert"><Icon name="WarningCircle" size={14} /> {formError}</p>}

            <button type="submit" className="btn btn-primary btn-wide" disabled={busy}>
              {busy ? "Signing out…" : "Sign out"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
