"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PassScreen from "@/components/PassScreen";
import Shirt from "@/components/Shirt";
import SignOutForm from "@/components/SignOutForm";
import TopBar from "@/components/TopBar";
import { getMySignout, setMySignout, clearMySignout } from "@/lib/local-store";
import { notifyChange, useSettings } from "@/lib/use-settings";

// Shows one of three things: "closed", the farewell pass, or the form
export default function SignOutPage() {
  const [mine, setMine] = useState(undefined); // this device's sign-out (undefined = still checking)
  const { settings } = useSettings(); // is the register open?

  // Already signed out on this device?
  useEffect(() => {
    setMine(getMySignout());
  }, []);

  function handleDone(saved) {
    const entry = { ...saved, no: String(saved.no).padStart(3, "0") }; // 1 -> "001"
    setMySignout(entry); // remember on this device
    setMine(entry); // show the pass
    window.scrollTo(0, 0);
    notifyChange(); // update the shirt and the counts
  }

  function signOutSomeoneElse() {
    clearMySignout();
    setMine(null); // a fresh, empty form appears
  }

  if (mine === undefined) return <div className="wide" />;

  // ---------- Register closed by the admin (and this phone hasn't signed out) ----------
  if (!mine && settings && !settings.isOpen) {
    return (
      <div className="duo">
        <TopBar>Closed</TopBar>
        <section className="duo-left">
          <div className="stack">
            <h1 className="title">Sign-out is closed.</h1>
            <p className="lead">
              Names aren&apos;t being taken right now. If you still need to sign out,
              speak to the organiser.
            </p>
            <div className="actions">
              <Link href="/wall" className="btn btn-primary">
                Read the wall
              </Link>
              <Link href="/pass" className="btn btn-ghost">
                Find my pass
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

  // ---------- Success: shown right after signing out, and whenever they come back ----------
  if (mine) {
    return (
      <PassScreen
        entry={mine}
        title={`Thank you, ${mine.name.split(" ")[0]}.`}
        text={`You are number ${Number(mine.no) || "…"} to sign out.`}
      >
        <button type="button" className="quiet-link" onClick={signOutSomeoneElse}>
          Not you? Sign out someone else
        </button>
      </PassScreen>
    );
  }

  return <SignOutForm onDone={handleDone} />;
}
