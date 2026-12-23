// POST /api/signouts → a student signs out (public)
// GET  /api/signouts → the full register with Registration IDs (admin only)
import { getDb } from "@/lib/db";
import { readSettings } from "@/lib/settings";
import { checkSignout, cleanHand } from "@/lib/validate";
import { ok, fail, route, body } from "@/lib/http";

export const dynamic = "force-dynamic";

export const POST = route(async (req) => {
  const input = await body(req);
  const { value, errors } = checkSignout(input);
  if (Object.keys(errors).length)
    return fail("Check the highlighted fields.", 400, errors);

  const db = await getDb();
  const settings = await readSettings(db);
  if (!settings.isOpen) return fail("The register is closed. Ask the organiser.", 403);

  const entry = { ...value, hand: cleanHand(input.hand), time: new Date().toISOString() };
  try {
    const { insertedId } = await db.collection("signouts").insertOne(entry);
    const no = await db.collection("signouts").countDocuments();
    return ok(
      {
        id: insertedId.toString(),
        name: entry.name,
        regId: entry.regId,
        hand: entry.hand,
        time: entry.time,
        no,
      },
      201,
    );
  } catch (err) {
    if (err?.code === 11000) {
      // duplicate key: this Registration ID already signed out
      return fail("This Registration ID has already signed out.", 409, {
        regId: "This Registration ID has already signed out.",
      });
    }
    throw err;
  }
});

export const GET = route(
  async () => {
    const db = await getDb();
    const rows = await db.collection("signouts").find().sort({ time: -1 }).toArray();
    const total = rows.length;
    return ok(
      rows.map((r, i) => ({
        id: r._id.toString(),
        name: r.name,
        regId: r.regId,
        hand: cleanHand(r.hand),
        time: r.time,
        no: String(total - i).padStart(3, "0"), // numbered from the FIRST person
      })),
    );
  },
  { admin: true },
);
