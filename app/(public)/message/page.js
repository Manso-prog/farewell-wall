"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ErrorText from "@/components/ErrorText";
import Field from "@/components/Field";
import Signature from "@/components/Signature";
import Shirt from "@/components/Shirt";
import TopBar from "@/components/TopBar";
import { getMySignout, clearMySignout } from "@/lib/local-store";
import { NOTE_MAX as MAX, tidyName } from "@/lib/validate";
import { shortName } from "@/lib/sample-data";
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
    setSignout(getMySignout());
  }, []);

  // While typing: remove the old error
  function typeToName(value) {
    setToName(value);
    setErrors((old) => ({ ...old, toName: undefined }));
  }

  function typeText(event) {
    setText(event.target.value);
    setErrors((old) => ({ ...old, text: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");
    const found = {};
    if (audience === "classmate" && toName.trim().length < 2)
      found.toName = "Write your classmate's name";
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
  if (signout === undefined) return <div className="wide" />;

  // Opened this page without signing out first
  if (signout === null) {
    return (
      <div className="duo">
        <TopBar>Step 2 of 2</TopBar>
        <section className="duo-left">
          <div className="stack">
            <h1 className="title">Sign out first.</h1>
            <p className="lead">
              Messages come from people who have signed out. It takes under a minute.
            </p>
            <div className="actions">
              <Link href="/signout" className="btn btn-primary">
                Sign out
              </Link>
            </div>
          </div>
        </section>
        <section className="duo-right duo-art duo-shirt">
          <Shirt />
        </section>
      </div>
    );
  }

  const to = audience === "classmate" ? tidyName(toName) : ""; // for the preview

  return (
    <div className="split">
      <section className="split-side side-note">
        <TopBar>Step 2 of 2</TopBar>
        {/* Laptops: how the message will look on the wall */}
        <div className="side-center">
          <div className="note-preview" aria-hidden="true">
            {to && <p className="note">To {to}</p>}
            <p className={`note-text ${text ? "" : "is-empty"}`}>
              {text || "Your message appears here."}
            </p>
            <Signature name={shortName(signout.name)} hand={signout.hand} />
          </div>
        </div>
      </section>

      <section className="split-main">
        <div className="stack">
          <h1 className="title">Leave a message.</h1>

          <form onSubmit={handleSubmit} noValidate className="form">
            <div className="field">
              <span id="who-label" className="field-label">
                Who is it for?
              </span>
              <div className="seg seg-2" role="group" aria-labelledby="who-label">
                <button
                  type="button"
                  className={`seg-btn ${audience === "everyone" ? "on" : ""}`}
                  aria-pressed={audience === "everyone"}
                  onClick={() => setAudience("everyone")}
                >
                  Everyone
                </button>
                <button
                  type="button"
                  className={`seg-btn ${audience === "classmate" ? "on" : ""}`}
                  aria-pressed={audience === "classmate"}
                  onClick={() => setAudience("classmate")}
                >
                  A classmate
                </button>
              </div>
            </div>

            {audience === "classmate" && (
              <Field
                id="toName"
                label="Their name"
                autoComplete="off"
                autoCapitalize="words"
                value={toName}
                onChange={typeToName}
                error={errors.toName}
              />
            )}

            <div className="field">
              <label htmlFor="message" className="field-label">
                Your message
              </label>
              <textarea
                id="message"
                className={`area ${errors.text ? "bad" : ""}`}
                rows={5}
                maxLength={MAX}
                value={text}
                onChange={typeText}
                aria-invalid={Boolean(errors.text)}
              />
              <p className="note area-foot">
                <span>Signed as {shortName(signout.name)}</span>
                <span className={text.length > MAX - 30 ? "is-near" : ""}>
                  {text.length} of {MAX}
                </span>
              </p>
              <ErrorText>{errors.text}</ErrorText>
            </div>

            <ErrorText role="alert">{formError}</ErrorText>

            <div className="actions">
              <button type="submit" className="btn btn-primary" disabled={busy}>
                {busy ? "Posting…" : "Post to the wall"}
              </button>
              <Link href="/wall" className="btn btn-ghost">
                Skip for now
              </Link>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
