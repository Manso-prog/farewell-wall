"use client";

import { useEffect, useState } from "react";
import { api } from "./api";
import { clearMySignout, getMySignout } from "./local-store";

// Who signed out on this device: undefined = still checking, null = nobody.
// The phone keeps a copy of the pass, so we also ask the server if the
// sign-out still exists. The organiser may have removed it.
export function useMySignout() {
  const [mine, setMine] = useState(undefined);

  useEffect(() => {
    async function check() {
      const saved = getMySignout();
      setMine(saved);
      if (!saved) return;

      try {
        await api.myNoteCount(saved.id);
      } catch (err) {
        // Only 404 means "removed". With no internet, the pass must stay.
        if (err.status === 404) {
          clearMySignout();
          setMine(null);
        }
      }
    }

    check();
    const timer = setInterval(check, 30000); // again every 30 seconds
    return () => clearInterval(timer);
  }, []);

  return [mine, setMine];
}
