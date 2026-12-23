"use client";

import Icon from "@/components/Icon";
import Signature from "@/components/Signature";
import { formatTime, shortName } from "@/lib/sample-data";

// The register table, used on Overview and on the Register page.
// On phones each row turns into a card (see .table in globals.css).
// onRemove (optional): shows a Remove button on each row (Register page only)
export default function RegisterTable({ rows, messageFor, onRemove }) {
  if (rows.length === 0) return <p className="lede">No sign-outs match.</p>;
  return (
    <table className="table">
      <thead>
        <tr>
          <th>No.</th>
          <th>Name</th>
          <th>On the shirt</th>
          <th>Registration ID</th>
          <th>Date &amp; time</th>
          <th>Message</th>
          {onRemove && (
            <th>
              <span className="sr-only">Actions</span>
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => {
          const msg = messageFor(r.name);
          return (
            <tr key={r.id}>
              <td data-label="No." className="t-no">
                {r.no}
              </td>
              <td data-label="Name" className="t-name">
                {r.name}
              </td>
              <td data-label="On the shirt" className="t-sign">
                <Signature name={shortName(r.name)} hand={r.hand} />
              </td>
              <td data-label="Registration ID" className="t-id">
                {r.regId}
              </td>
              <td data-label="Date & time">{formatTime(r.time)}</td>
              <td data-label="Message">
                {msg ? (
                  <span className="pill">{msg}</span>
                ) : (
                  <span className="muted-small">None yet</span>
                )}
              </td>
              {onRemove && (
                <td className="t-actions">
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => onRemove(r)}
                    aria-label={`Remove ${r.name}`}
                  >
                    <Icon name="Trash" size={15} /> Remove
                  </button>
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
