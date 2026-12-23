// POST /api/signouts/find { name, regId } → get your pass back on a new phone.
// BOTH must match the sign-out, so knowing someone's ID alone isn't enough.
import { getDb } from "@/lib/db";
import { checkSignout, cleanHand, sameName } from "@/lib/validate";
import { ok, fail, route, body } from "@/lib/http";

export const dynamic = "force-dynamic";
const NOT_FOUND =
  "We couldn't find a sign-out with that name and ID. Check both and try again.";

export const POST = route(async (req) => {
  const { value, errors } = checkSignout(await body(req));
  if (Object.keys(errors).length)
    return fail("Check the highlighted fields.", 400, errors);

  const db = await getDb();
  const found = await db.collection("signouts").findOne({ regId: value.regId });
  const matches = found && sameName(found.name, value.name);

  if (!matches) {
    // Same answer whether the ID or the name was wrong, and a short pause,
    // so nobody can guess IDs one by one.
    await new Promise((r) => setTimeout(r, 700));
    return fail(NOT_FOUND, 404);
  }

  // Entry number = how many people signed out up to and including this one
  const no = await db
    .collection("signouts")
    .countDocuments({ time: { $lte: found.time } });
  return ok({
    id: found._id.toString(),
    name: found.name,
    regId: found.regId,
    hand: cleanHand(found.hand),
    time: found.time,
    no,
  });
});
