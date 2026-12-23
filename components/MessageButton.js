"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

// "Leave a message" button that knows how many messages this person has posted.
// 0 → "Leave a message"; 1–4 → "Leave another message"; 5 → no button.
export default function MessageButton({ signoutId }) {
  const [used, setUsed] = useState(null); // null = still checking
  const [max, setMax] = useState(5);

  useEffect(() => {
    api
      .myNoteCount(signoutId)
      .then((r) => {
        setUsed(r.count);
        setMax(r.max);
      })
      .catch(() => setUsed(0)); // if the check fails, just show the normal button
  }, [signoutId]);

  if (used === null) return null;

  if (used >= max) {
    return <p className="note-quota">You&apos;ve used all {max} messages.</p>;
  }

  return (
    <div className="msg-btn">
      <Link href="/message" className="btn btn-primary">
        {used === 0 ? "Leave a message" : "Leave another message"}
      </Link>
      {used > 0 && (
        <p className="note-quota">
          You&apos;ve posted {used} of {max} messages.
        </p>
      )}
    </div>
  );
}
