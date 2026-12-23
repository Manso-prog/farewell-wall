// GET  /api/notes        → messages on the wall (public; hidden ones left out)
// GET  /api/notes?all=1  → every message, including hidden (admin only)
// POST /api/notes        → a signed-out student leaves a message
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import {
  checkNote,
  cleanHand,
  NOTES_PER_PERSON as MAX_NOTES_PER_PERSON,
} from "@/lib/validate";
import { shortName } from "@/lib/sample-data";
import { ok, fail, route, body } from "@/lib/http";

export const dynamic = "force-dynamic";

// The public only gets the short name ("Aminata K."); the admin gets the full one
function toPublic(n, full = false) {
  return {
    id: n._id.toString(),
    from: full ? n.from : shortName(n.from),
    hand: cleanHand(n.hand),
    to: n.to || "",
    text: n.text,
    time: n.time,
    hidden: !!n.hidden,
  };
}

export const GET = route(async (req) => {
  const all = new URL(req.url).searchParams.get("all") === "1";
  if (all && !(await isAdmin())) return fail("Please log in as admin.", 401);

  const db = await getDb();
  const filter = all ? {} : { hidden: { $ne: true } };
  const notes = await db
    .collection("notes")
    .find(filter)
    .sort({ time: -1 })
    .limit(500)
    .toArray();
  return ok(notes.map((n) => toPublic(n, all)));
});

export const POST = route(async (req) => {
  const input = await body(req);
  const { value, errors } = checkNote(input);
  if (Object.keys(errors).length) return fail("Check your message.", 400, errors);

  // Only people who signed out can post, and the name comes from their sign-out
  // (so nobody can post under someone else's name)
  if (!ObjectId.isValid(input.signoutId))
    return fail("Sign out first, then leave a message.", 403);
  const db = await getDb();
  const signout = await db
    .collection("signouts")
    .findOne({ _id: new ObjectId(input.signoutId) });
  if (!signout) return fail("Sign out first, then leave a message.", 403);

  const count = await db.collection("notes").countDocuments({ signoutId: signout._id });
  if (count >= MAX_NOTES_PER_PERSON) {
    return fail(`You can leave up to ${MAX_NOTES_PER_PERSON} messages.`, 429);
  }

  const note = {
    signoutId: signout._id,
    from: signout.name,
    hand: cleanHand(signout.hand),
    ...value,
    time: new Date().toISOString(),
    hidden: false,
  };
  const { insertedId } = await db.collection("notes").insertOne(note);
  return ok(toPublic({ ...note, _id: insertedId }), 201);
});
