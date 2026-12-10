"use client";

import { formatTime } from "@/lib/sample-data";

// The register table, used on Overview and on the Register page.
// On phones each row turns into a card (see .table in globals.css).
export default function RegisterTable({ rows, messageFor }) {
  if (rows.length === 0) return <p className="lede">No sign-outs match.</p>;
  return (
    <table className="table">
      <thead>
        <tr><th>No.</th><th>Name</th><th>Registration ID</th><th>Date &amp; time</th><th>Message</th></tr>
      </thead>
      <tbody>
        {rows.map((r) => {
          const msg = messageFor(r.name);
          return (
            <tr key={r.id}>
              <td data-label="No." className="t-no">{r.no}</td>
              <td data-label="Name" className="t-name">{r.name}</td>
              <td data-label="Registration ID" className="t-id">{r.regId}</td>
              <td data-label="Date & time">{formatTime(r.time)}</td>
              <td data-label="Message">{msg ? <span className="pill">{msg}</span> : <span className="muted-small">None yet</span>}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
