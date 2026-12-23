// GET /api/notes/mine?signoutId=… → how many messages this sign-out has posted.
// 404 when the organiser has removed the sign-out, so the phone can drop its old pass.
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { NOTES_PER_PERSON } from "@/lib/validate";
import { ok, fail, route } from "@/lib/http";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  const id = new URL(req.url).searchParams.get("signoutId");
  if (!ObjectId.isValid(id)) return fail("Sign-out not found.", 404);
  const signoutId = new ObjectId(id);
  const db = await getDb();
  const signout = await db.collection("signouts").findOne({ _id: signoutId });
  if (!signout) return fail("Sign-out not found.", 404);

  const count = await db.collection("notes").countDocuments({ signoutId });
  return ok({ count, max: NOTES_PER_PERSON });
});
