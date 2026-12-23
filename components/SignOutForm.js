"use client";

import { useState } from "react";
import Cloth from "./Cloth";
import ErrorText from "./ErrorText";
import Field from "./Field";
import HandPicker from "./HandPicker";
import TopBar from "./TopBar";
import { api } from "@/lib/api";
import { shortName } from "@/lib/sample-data";
import { checkSignout, formatIdDigits, tidyName } from "@/lib/validate";

// The sign-out form. When the server has saved it, onDone(saved) is called.
export default function SignOutForm({ onDone }) {
  // What the student types
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [idDigits, setIdDigits] = useState(""); // "22-53416" (the "F-" is shown for them)
  const [hand, setHand] = useState(0); // signature style: 0, 1 or 2

  // What the form shows
  const [errors, setErrors] = useState({}); // { name, regId }
  const [formError, setFormError] = useState(""); // problems not tied to one box
  const [busy, setBusy] = useState(false);

  // Two boxes, so the surname can't end up first. Saved as one name: "Manso Brima Marah"
  const first = tidyName(firstName);
  const last = tidyName(surname);
  const hasBothNames = first !== "" && last !== "";
  const fullName = `${first} ${last}`;

  // The same rules the server uses
  const check = checkSignout({ name: fullName, regId: `F-${idDigits}` });

  // What will be written on the shirt: "Manso", then "Manso M."
  const firstWord = first.split(" ")[0];
  const onShirt = hasBothNames ? shortName(fullName) : firstWord;

  function setError(field, message) {
    setErrors((old) => ({ ...old, [field]: message }));
  }

  // ----- While typing: remove the old error -----
  function typeFirstName(text) {
    setFirstName(text);
    setError("name", undefined);
  }

  function typeSurname(text) {
    setSurname(text);
    setError("name", undefined);
  }

  function typeId(text) {
    setIdDigits(formatIdDigits(text)); // numbers only, dash added
    setError("regId", undefined);
  }

  // ----- When they leave a box: tidy it and check it -----
  function leaveName() {
    setFirstName(first);
    setSurname(last);
    if (hasBothNames) setError("name", check.errors.name);
  }

  function leaveId() {
    if (idDigits) setError("regId", check.errors.regId);
  }

  // ----- When they press Sign out -----
  function findErrors() {
    const found = { ...check.errors };
    if (!last) found.name = "Enter your surname.";
    if (!first) found.name = "Enter your first name.";
    return found;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    const found = findErrors();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      // The server checks everything again, saves it, and records the time
      const saved = await api.signOut({ ...check.value, hand });
      onDone(saved);
    } catch (err) {
      const hasFieldErrors = Object.keys(err.errors).length > 0;
      if (hasFieldErrors) setErrors(err.errors);
      else setFormError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="split">
      {/* The signature appears here while they type */}
      <section className="split-side side-sign">
        <TopBar>Step 1 of 2</TopBar>
        <div className="side-center">
          <Cloth name={onShirt} hand={hand} />
        </div>
      </section>

      <section className="split-main">
        <div className="stack">
          <h1 className="title">Sign your name.</h1>

          {/* noValidate: we show our own messages instead of the browser's */}
          <form onSubmit={handleSubmit} noValidate className="form">
            <div className="field">
              <div className="name-pair">
                <Field
                  id="firstName"
                  label="First name"
                  placeholder="Aminata"
                  autoComplete="given-name"
                  autoCapitalize="words"
                  value={firstName}
                  onChange={typeFirstName}
                  onBlur={leaveName}
                  isWrong={errors.name}
                  aria-describedby="name-msg"
                />
                <Field
                  id="surname"
                  label="Surname"
                  placeholder="Kamara"
                  autoComplete="family-name"
                  autoCapitalize="words"
                  value={surname}
                  onChange={typeSurname}
                  onBlur={leaveName}
                  isWrong={errors.name}
                  isOk={hasBothNames && !check.errors.name}
                  aria-describedby="name-msg"
                />
              </div>

              <ErrorText id="name-msg">{errors.name}</ErrorText>
              {!errors.name && (
                <p id="name-msg" className="note">
                  {hasBothNames
                    ? `On the shirt: ${onShirt}`
                    : "The shirt shows your first name and the first letter of your surname."}
                </p>
              )}
            </div>

            <HandPicker sample={firstWord} hand={hand} onPick={setHand} />

            <Field
              id="regId"
              label="Registration ID"
              prefix="F-"
              placeholder="22-53416"
              inputMode="numeric"
              autoComplete="off"
              value={idDigits}
              onChange={typeId}
              onBlur={leaveId}
              isOk={idDigits && !check.errors.regId}
              error={errors.regId}
              note="Only the organiser sees your ID."
            />

            <ErrorText role="alert">{formError}</ErrorText>

            <button type="submit" className="btn btn-primary btn-wide" disabled={busy}>
              {busy ? "Signing out…" : "Sign out"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
