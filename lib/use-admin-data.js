"use client";

import { useState, useEffect, useCallback } from "react";
import { api } from "./api";

// One hook that gives every admin page the same data, from the database.
export function useAdminData() {
  const [signouts, setSignouts] = useState([]);
  const [notes, setNotes] = useState([]); // includes hidden ones (n.hidden)
  const [settings, setSettings] = useState({ isOpen: true, eventDate: null });
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  // If the 8-hour login ran out, reload so the login screen appears
  const handle = useCallback((err) => {
    if (err.status === 401) window.location.reload();
    else setError(err.message);
  }, []);

  const load = useCallback(async () => {
    try {
      const [rows, all, s] = await Promise.all([
        api.register(),
        api.allNotes(),
        api.settings(),
      ]);
      setSignouts(rows);
      setNotes(all);
      setSettings(s);
      setError("");
    } catch (err) {
      handle(err);
    } finally {
      setReady(true);
    }
  }, [handle]);

  useEffect(() => {
    load();
    const timer = setInterval(load, 30000); // new sign-outs appear without refreshing
    return () => clearInterval(timer);
  }, [load]);

  const hidden = notes.filter((n) => n.hidden).map((n) => n.id);

  // Change the screen first, then tell the server (undo if it fails)
  async function toggleHidden(id) {
    const now = !hidden.includes(id);
    setNotes((ns) => ns.map((n) => (n.id === id ? { ...n, hidden: now } : n)));
    try {
      await api.setHidden(id, now);
    } catch (err) {
      setNotes((ns) => ns.map((n) => (n.id === id ? { ...n, hidden: !now } : n)));
      handle(err);
    }
  }

  async function toggleOpen() {
    const next = !settings.isOpen;
    setSettings((s) => ({ ...s, isOpen: next }));
    try {
      await api.updateSettings({ isOpen: next });
    } catch (err) {
      setSettings((s) => ({ ...s, isOpen: !next }));
      handle(err);
    }
  }

  // Returns true when saved (the page shows "Saved")
  async function saveEventDate(eventDate) {
    try {
      const s = await api.updateSettings({ eventDate: eventDate || null });
      setSettings((old) => ({ ...old, ...s }));
      return true;
    } catch (err) {
      handle(err);
      return false;
    }
  }

  // Remove a sign-out (and optionally their messages), then reload the lists.
  // Returns true when it worked.
  async function removeSignout(id, removeNotes) {
    try {
      await api.removeSignout(id, removeNotes);
      await load();
      return true;
    } catch (err) {
      handle(err);
      return false;
    }
  }

  // Who each person wrote to ("To everyone", "To Fatu", or null = no message yet)
  function messageFor(name) {
    const note = notes.find((n) => n.from === name);
    if (!note) return null;
    return note.to ? `To ${note.to}` : "To everyone";
  }

  return {
    ready,
    error,
    signouts,
    notes,
    hidden,
    isOpen: settings.isOpen,
    eventDate: settings.eventDate,
    toggleHidden,
    toggleOpen,
    saveEventDate,
    removeSignout,
    messageFor,
    reload: load,
  };
}
