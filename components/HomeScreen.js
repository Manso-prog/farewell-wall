"use client";

import Link from "next/link";
import Shirt from "./Shirt";
import TopBar from "./TopBar";
import ScanToSign from "./ScanToSign";
import { useSettings } from "@/lib/use-settings";
import { formatDate } from "@/lib/sample-data";
import { SHIRT_SPACES } from "@/lib/signature";

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// Home: the class shirt, one title, two buttons. Laptops also get a QR code to scan.
export default function HomeScreen() {
  const { settings, error } = useSettings(); // settings null = loading
  const signed = settings?.counts.signed ?? 0;
  const messages = settings?.counts.messages ?? 0;
  const closed = settings?.isOpen === false;
  const first = settings && signed === 0 && !closed;

  let line = "\u00a0"; // keeps the space while loading
  if (!settings && error)
    line = error; // e.g. the database can't be reached
  else if (first) line = "Nobody has signed out yet.";
  else if (settings) {
    line = `${count(signed, "classmate has", "classmates have")} signed out.`;
    if (messages) line += ` ${count(messages, "message", "messages")} on the wall.`;
    if (closed) line = `Sign-out is closed. ${line}`;
  }

  let title = "Leave your name before you go.";
  if (first) title = "Be the first to leave your name.";
  if (closed) title = "Thank you for signing.";

  return (
    <div className="split">
      <section className="split-side side-home">
        <TopBar>
          {settings &&
            (settings.eventDate
              ? formatDate(settings.eventDate)
              : "Date to be announced")}
        </TopBar>
        <Shirt />
      </section>

      <section className="split-main">
        <div className="stack">
          <h1 className="title title-xl">{title}</h1>
          <p className="lead" aria-live="polite">
            {line}
          </p>
          <div className="actions">
            {!closed && (
              <Link href="/signout" className="btn btn-primary">
                Sign out
              </Link>
            )}
            <Link href="/wall" className={`btn ${closed ? "btn-primary" : "btn-ghost"}`}>
              Read the wall
            </Link>
          </div>
          {signed > SHIRT_SPACES && (
            <Link href="/names" className="quiet-link">
              See all {signed} names
            </Link>
          )}
        </div>
        <ScanToSign />
      </section>
    </div>
  );
}
