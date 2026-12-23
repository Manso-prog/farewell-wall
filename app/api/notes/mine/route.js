// GET /api/notes/mine?signoutId=… → how many messages this sign-out has posted
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { NOTES_PER_PERSON } from "@/lib/validate";
import { ok, fail, route } from "@/lib/http";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  const id = new URL(req.url).searchParams.get("signoutId");
  if (!ObjectId.isValid(id)) return fail("Sign-out not found.", 404);
  const db = await getDb();
  const count = await db
    .collection("notes")
    .countDocuments({ signoutId: new ObjectId(id) });
  return ok({ count, max: NOTES_PER_PERSON });
});
