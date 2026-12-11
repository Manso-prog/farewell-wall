"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import CountUp from "./CountUp";
import { useSettings } from "@/lib/use-settings";
import { greeting as greetingText } from "@/lib/sample-data";

// Top of the Home page: live greeting, title, live line and two stat cards
export default function HomeIntro() {
  const { settings } = useSettings();
  const [greeting, setGreeting] = useState("");

  // Worked out in the browser (not on the server) so the time is right
  useEffect(() => { setGreeting(`${greetingText()}.`); }, []);

  const signed = settings?.counts.signed ?? 0;
  const messages = settings?.counts.messages ?? 0;

  let live = " "; // keeps the space while loading
  if (settings) {
    live = signed === 0
      ? "Nobody has signed out yet. Be the first."
      : `${signed} ${signed === 1 ? "classmate has" : "classmates have"} signed out · ${messages} ${messages === 1 ? "message" : "messages"} on the wall`;
  }

  return (
    <>
      <header className="page-head">
        <p className="greeting">{greeting || " "}</p>
        <h2 className="page-title hero-title">Sign out and <span className="accent">say goodbye.</span></h2>
      </header>

      <p className="live-line" aria-live="polite">{live}</p>

      <div className="stat-cards">
        <div className="stat-card is-accent">
          <p className="stat-label"><Icon name="UsersThree" size={14} /> Signed out</p>
          <p className="stat-value">{settings ? <CountUp to={signed} /> : "…"}<small>{signed === 1 ? "student" : "students"}</small></p>
        </div>
        <div className="stat-card">
          <p className="stat-label"><Icon name="ChatsCircle" size={14} /> Messages</p>
          <p className="stat-value">{settings ? <CountUp to={messages} /> : "…"}<small>posted</small></p>
        </div>
      </div>
    </>
  );
}
