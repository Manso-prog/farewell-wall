"use client";

import { useEffect, useRef, useState } from "react";

// "Remove this sign-out?" dialog. Esc or Cancel closes it; focus starts on Cancel
// so pressing Enter by accident never deletes anything.
export default function ConfirmRemove({ row, onCancel, onConfirm }) {
  const [alsoNotes, setAlsoNotes] = useState(true);
  const [busy, setBusy] = useState(false);
  const cancelRef = useRef(null);

  useEffect(() => {
    cancelRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && !busy && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onCancel]);

  async function confirm() {
    setBusy(true);
    await onConfirm(alsoNotes);
    setBusy(false);
  }

  return (
    <div className="modal-backdrop" onClick={() => !busy && onCancel()}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="rm-title" className="modal-title">
          Remove this sign-out?
        </h2>
        <p className="modal-text">
          <strong>{row.name}</strong> ({row.regId}) will be taken off the register. Their
          ID can then be used to sign out again. This can&apos;t be undone.
        </p>
        <label className="modal-check">
          <input
            type="checkbox"
            checked={alsoNotes}
            onChange={(e) => setAlsoNotes(e.target.checked)}
          />
          Also remove their messages from the wall
        </label>
        <div className="modal-actions">
          <button
            type="button"
            ref={cancelRef}
            className="btn btn-ghost btn-sm"
            onClick={onCancel}
            disabled={busy}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={confirm}
            disabled={busy}
          >
            {busy ? "Removing…" : "Remove"}
          </button>
        </div>
      </div>
    </div>
  );
}
