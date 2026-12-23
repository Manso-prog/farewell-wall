"use client";

import { useState, useEffect } from "react";
import { api } from "./api";
import { onChange } from "./use-settings";

// The signatures on the shirt. Refreshes every 30 seconds, and right after this device signs out.
export function useShirt(all = false) {
  const [names, setNames] = useState(null); // null = loading
  const [error, setError] = useState("");

  useEffect(() => {
    const load = () =>
      api
        .shirt(all)
        .then((list) => {
          setNames(list);
          setError("");
        })
        .catch((err) => setError(err.message));
    load();
    const timer = setInterval(load, 30000);
    const stop = onChange(load);
    return () => {
      clearInterval(timer);
      stop();
    };
  }, [all]);

  return { names, error };
}
