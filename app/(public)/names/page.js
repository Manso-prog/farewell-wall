"use client";

import Link from "next/link";
import TopBar from "@/components/TopBar";
import Signature from "@/components/Signature";
import { useShirt } from "@/lib/use-shirt";

// Every signature (the shirt on Home only has space for the newest 10)
export default function NamesPage() {
  const { names, error } = useShirt(true);

  return (
    <div className="duo">
      <TopBar>{names ? `${names.length} signed out` : ""}</TopBar>
      <section className="duo-left">
        <div className="stack">
          <h1 className="title">Everyone who signed.</h1>
          <Link href="/" className="quiet-link">
            Back to home
          </Link>
        </div>
      </section>

      <section className="duo-right">
        {error && !names && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        {!names && !error && <p className="lead">Loading names…</p>}
        <ul className="names">
          {(names ?? []).map((n) => (
            <li key={n.id}>
              <div className="name-sign">
                <Signature name={n.name} hand={n.hand} max={21} room={96} />
              </div>
              <span className="note">{n.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
