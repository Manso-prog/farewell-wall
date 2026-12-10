// Small helpers so every API route answers the same way. SERVER ONLY.
import { NextResponse } from "next/server";
import { isAdmin } from "./auth";

export function ok(data, status = 200) {
  return NextResponse.json(data, { status });
}

// errors: { field: "message" } so the form can show it under the right box
export function fail(message, status = 400, errors) {
  return NextResponse.json({ error: message, ...(errors ? { errors } : {}) }, { status });
}

// Wraps a route: admin check (optional) + one place to catch crashes
export function route(handler, { admin = false } = {}) {
  return async (req, ctx) => {
    try {
      if (admin && !(await isAdmin())) return fail("Please log in as admin.", 401);
      return await handler(req, ctx);
    } catch (err) {
      console.error(err);
      return fail("The server couldn't reach the database. Try again in a moment.", 503);
    }
  };
}

// Reads the JSON body; returns {} instead of crashing on bad JSON
export async function body(req) {
  try {
    return await req.json();
  } catch {
    return {};
  }
}
