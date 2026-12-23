"use client";

import { useState, useEffect, useCallback } from "react";
import { api } from "./api";

// Event settings + live counts for the public pages.
// Refreshes every 30 seconds, and straight away after this device
// signs out or posts a message (pages call notifyChange()).
const EVENT_NAME = "farewell:changed";

export function notifyChange() {
  window.dispatchEvent(new Event(EVENT_NAME));
}

// Run fn whenever something changed; returns a function that stops listening
export function onChange(fn) {
  window.addEventListener(EVENT_NAME, fn);
  return () => window.removeEventListener(EVENT_NAME, fn);
}

export function useSettings() {
  const [settings, setSettings] = useState(null); // null = loading
  const [error, setError] = useState("");

  const load = useCallback(() => {
    api
      .settings()
      .then((s) => {
        setSettings(s);
        setError("");
      })
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 30000);
    const stop = onChange(load);
    return () => {
      clearInterval(timer);
      stop();
    };
  }, [load]);

  return { settings, error, reload: load };
}
