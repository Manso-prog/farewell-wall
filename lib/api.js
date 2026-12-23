// ─────────────────────────────────────────────────────────────
// Browser → server calls. Pages use these instead of localStorage.
// Every function throws an ApiError with .errors (per field) on failure.
// ─────────────────────────────────────────────────────────────
export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors || {};
  }
}

async function call(path, options = {}) {
  let res;
  try {
    res = await fetch(path, {
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      cache: "no-store",
    });
  } catch {
    throw new ApiError("No connection. Check your internet and try again.", 0);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new ApiError(
      data.error || "Something went wrong. Try again.",
      res.status,
      data.errors,
    );
  return data;
}

const send = (method, data) => ({ method, body: JSON.stringify(data) });

export const api = {
  settings: () => call("/api/settings"),
  updateSettings: (data) => call("/api/settings", send("PATCH", data)),

  signOut: (data) => call("/api/signouts", send("POST", data)),
  shirt: (all) => call(`/api/shirt${all ? "?all=1" : ""}`),
  register: () => call("/api/signouts"),
  findPass: (data) => call("/api/signouts/find", send("POST", data)),
  removeSignout: (id, removeNotes) =>
    call(`/api/signouts/${id}${removeNotes ? "?notes=remove" : ""}`, {
      method: "DELETE",
    }),

  notes: () => call("/api/notes"),
  allNotes: () => call("/api/notes?all=1"),
  postNote: (data) => call("/api/notes", send("POST", data)),
  myNoteCount: (signoutId) =>
    call(`/api/notes/mine?signoutId=${encodeURIComponent(signoutId)}`),
  setHidden: (id, hidden) => call(`/api/notes/${id}`, send("PATCH", { hidden })),

  session: () => call("/api/admin/session"),
  login: (password) => call("/api/admin/session", send("POST", { password })),
  logout: () => call("/api/admin/session", { method: "DELETE" }),
};
