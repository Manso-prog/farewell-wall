"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import AdminTop from "@/components/admin/AdminTop";
import RegisterTable from "@/components/admin/RegisterTable";
import { useAdminData } from "@/lib/use-admin-data";
import { downloadCsv } from "@/lib/export-csv";
import ConfirmRemove from "@/components/admin/ConfirmRemove";

export default function RegisterPage() {
  const { ready, signouts, isOpen, toggleOpen, messageFor, removeSignout } =
    useAdminData();
  const [query, setQuery] = useState("");
  const [removing, setRemoving] = useState(null); // the row in the dialog
  const [done, setDone] = useState("");
  if (!ready) return null;

  const q = query.trim().toLowerCase();
  const rows = signouts.filter(
    (s) => s.name.toLowerCase().includes(q) || s.regId.toLowerCase().includes(q),
  );

  return (
    <>
      <AdminTop title="Register" isOpen={isOpen} onToggle={toggleOpen} />

      <section className="panel">
        <div className="panel-head">
          <div className="search">
            <Icon name="MagnifyingGlass" size={18} />
            <input
              className="search-input"
              placeholder="Search name or Registration ID"
              aria-label="Search the register"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => downloadCsv(rows, messageFor)}
          >
            <Icon name="DownloadSimple" weight="bold" size={16} /> Export CSV
          </button>
        </div>
        <p className="muted-small">
          {rows.length} of {signouts.length} sign-outs
        </p>
        {done && (
          <p className="banner-ok" role="status">
            <Icon name="SealCheck" weight="duotone" size={18} />
            <span>{done}</span>
          </p>
        )}
        <RegisterTable
          rows={rows}
          messageFor={messageFor}
          onRemove={(r) => {
            setDone("");
            setRemoving(r);
          }}
        />
      </section>

      {removing && (
        <ConfirmRemove
          row={removing}
          onCancel={() => setRemoving(null)}
          onConfirm={async (alsoNotes) => {
            if (await removeSignout(removing.id, alsoNotes)) {
              setDone(`${removing.name} was removed from the register.`);
              setRemoving(null);
            }
          }}
        />
      )}
    </>
  );
}
