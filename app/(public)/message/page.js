"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Icon from "@/components/Icon";
import { getMySignout, clearMySignout } from "@/lib/local-store";
import { NOTE_MAX as MAX } from "@/lib/validate";
import { api } from "@/lib/api";
import { notifyChange } from "@/lib/use-settings";

export default function MessagePage() {
  const router = useRouter();

  const [signout, setSignout] = useState(undefined); // undefined = still checking
  const [audience, setAudience] = useState("everyone"); // "everyone" or "classmate"
  const [toName, setToName] = useState("");
  const [text, setText] = useState("");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  // Step II only makes sense after step I: read the sign-out saved on the previous page
  useEffect(() => {
    const mine = getMySignout();
    setSignout(mine ? { ...mine, signedAt: mine.time } : null);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");
    const found = {};
    if (audience === "classmate" && toName.trim().length < 2) found.toName = "Write your classmate's name";
    if (text.trim().length < 3) found.text = "Write a short message first";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      // The server takes your name from your sign-out, so nobody can post as someone else
      await api.postNote({
        signoutId: signout.id,
        to: audience === "classmate" ? toName.trim() : "",
        text: text.trim(),
      });
      notifyChange();
      router.push("/wall?posted=1");
    } catch (err) {
      if (err.status === 403) {
        // This device's sign-out isn't in the database (e.g. an old test entry)
        clearMySignout();
        setSignout(null);
        return;
      }
      if (err.errors.to) err.errors.toName = err.errors.to;
      if (Object.keys(err.errors).length) setErrors(err.errors);
      else setFormError(err.message);
      setBusy(false);
    }
  }

  // Still reading this device's sign-out
  if (signout === undefined) return <article className="page" />;

  // Opened this page without signing out first
  if (signout === null) {
    return (
      <article className="page">
        <header className="page-head">
          <h2 className="page-title">Sign out first<span className="text-gradient">.</span></h2>
        </header>
        <p className="lede">Messages come from people who have signed out. It takes under a minute.</p>
        <Link href="/signout" className="btn btn-primary btn-cta">
          Sign out now <Icon name="ArrowRight" weight="bold" size={18} />
        </Link>
      </article>
    );
  }

  const signedAt = new Date(signout.signedAt).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Freetown" });

  return (
    <article className="page">
      <header className="page-head">
        <p className="kicker">Step II of II</p>
        <h2 className="page-title">Leave a message<span className="text-gradient">.</span></h2>
        <div className="progress" aria-hidden="true"><span className="on" /><span className="on" /></div>
      </header>

      <p className="banner-ok">
        <Icon name="SealCheck" weight="duotone" size={18} />
        <span><strong>{signout.name}</strong>, you&apos;re signed out at {signedAt}.</span>
      </p>

      <form onSubmit={handleSubmit} noValidate className="form">
        {/* Who is it for? */}
        <fieldset className="field">
          <legend className="label">Who is it for?</legend>
          <div className="chips">
            <button type="button" className={`chip ${audience === "everyone" ? "active" : ""}`} onClick={() => setAudience("everyone")}>
              <Icon name="UsersThree" weight={audience === "everyone" ? "duotone" : "regular"} size={16} /> Everyone
            </button>
            <button type="button" className={`chip ${audience === "classmate" ? "active" : ""}`} onClick={() => setAudience("classmate")}>
              <Icon name="Sparkle" weight={audience === "classmate" ? "duotone" : "regular"} size={16} /> A classmate
            </button>
          </div>
          {audience === "classmate" && (
            <div className="input-wrap" style={{ marginTop: 14 }}>
              <input
                className="input"
                placeholder="Their name"
                aria-label="Classmate's name"
                value={toName}
                onChange={(e) => { setToName(e.target.value); setErrors((er) => ({ ...er, toName: undefined })); }}
                aria-invalid={Boolean(errors.toName)}
              />
            </div>
          )}
          {errors.toName && <p className="field-error"><Icon name="WarningCircle" size={14} /> {errors.toName}</p>}
        </fieldset>

        {/* The message, written on a "note" */}
        <div className="note-editor gb">
          <Icon name="Quotes" weight="fill" size={30} className="msg-quote" />
          <label htmlFor="message" className="sr-only">Your message</label>
          <textarea
            id="message"
            className="note-textarea"
            placeholder="It was a privilege learning beside you all…"
            rows={5}
            maxLength={MAX}
            value={text}
            onChange={(e) => { setText(e.target.value); setErrors((er) => ({ ...er, text: undefined })); }}
            aria-invalid={Boolean(errors.text)}
          />
          <div className="note-foot">
            <span className="rose">— {signout.name}</span>
            <span className={text.length > MAX - 30 ? "rose" : ""}>{text.length} / {MAX}</span>
          </div>
        </div>
        {errors.text && <p className="field-error"><Icon name="WarningCircle" size={14} /> {errors.text}</p>}
        {formError && <p className="field-error" role="alert"><Icon name="WarningCircle" size={14} /> {formError}</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? "Pinning…" : <>Pin to the wall <Icon name="PaperPlaneTilt" weight="bold" size={18} /></>}
          </button>
          <Link href="/wall" className="btn btn-ghost">Skip for now</Link>
        </div>
      </form>
    </article>
  );
}
