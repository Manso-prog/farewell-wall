// GET  /api/settings  → event date, open/closed, live counts (public)
// PATCH /api/settings → admin changes the date or opens/closes the register
import { getDb } from "@/lib/db";
import { readSettings } from "@/lib/settings";
import { ok, fail, route, body } from "@/lib/http";

export const dynamic = "force-dynamic"; // always fresh, never cached

export const GET = route(async () => {
  const db = await getDb();
  const [settings, signed, messages] = await Promise.all([
    readSettings(db),
    db.collection("signouts").countDocuments(),
    db.collection("notes").countDocuments({ hidden: { $ne: true } }),
  ]);
  return ok({ ...settings, counts: { signed, messages } });
});

export const PATCH = route(
  async (req) => {
    const input = await body(req);
    const update = {};

    if ("eventDate" in input) {
      // "2026-12-12" or null to clear it
      if (
        input.eventDate !== null &&
        !/^\d{4}-\d{2}-\d{2}$/.test(String(input.eventDate))
      ) {
        return fail("Pick a valid date.", 400, { eventDate: "Pick a valid date." });
      }
      update.eventDate = input.eventDate;
    }
    if ("isOpen" in input) {
      if (typeof input.isOpen !== "boolean") return fail("isOpen must be true or false.");
      update.isOpen = input.isOpen;
    }
    if (!Object.keys(update).length) return fail("Nothing to change.");

    const db = await getDb();
    await db
      .collection("settings")
      .updateOne({ _id: "event" }, { $set: update }, { upsert: true });
    return ok(await readSettings(db));
  },
  { admin: true },
);
